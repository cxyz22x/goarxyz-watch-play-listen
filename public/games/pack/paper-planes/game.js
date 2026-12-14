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
SelectPlayer:"Select Player",Win:"You win!",Lose:"You lose!",Score:"Score",Time:"Time",Combo:"Combo",Accuracy:"Accuracy",
Correct:"Correct",Start:"START",More:"MORE GAMES",Restart:"RESTART",Resume:"RESUME",Settings:"SETTINGS",Yes:"YES",No:"NO",Week:"WEEK",Skip:"SKIP"
},Day:{
Monday:"Mon",Tuesday:"Tue",Wednesday:"Wed",Thursday:"Thu",Friday:"Fri",Saturday:"Sat",Sunday:"Sun"
},Word:{
Congratulation:"CONGRATULATIONS",Completed:"You have completed your training today",WeeklyResult:"WEEKLY RESULT",WeeklyScore:"DAILY SCORE",WeeklyChart:"WEEKLY CHART",Play:"PLAY",Home:"HOME",How:"HOW TO PLAY"
},Tutorial:{
Tutorial:"TUTORIAL",Ready:"ARE YOU READY TO PLAY ?",
Part0:"Note where the CENTER",Part00:"paper plane is POINTED",Part1:"SWIPE to the right",Part2:"SWIPE to the left",Part3:"This shows your SCORE",Part4:"This is the TIME remaining",Part5:"Let's try to get COMBO points",Part6:"You get COMBO POINT MULTIPLIERS",Part66:"for 3 successful turns in a row"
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
var c=_SETTINGS.Ad.Mobile.Preroll.Rotation.Weight,d=c.MobileAdInGamePreroll,e=
d+c.MobileAdInGamePreroll2,c=e+c.MobileAdInGamePreroll3,f=Math.floor(100*Math.random());
console.log("seed: ",f);
f<=d?this.selectedOverlayName="MobileAdInGamePreroll":f<=e?this.selectedOverlayName="MobileAdInGamePreroll2":f<=c&&(this.selectedOverlayName="MobileAdInGamePreroll3");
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
},Timer:function(c){
var d=c,e=setInterval(function(){
MobileAdInGamePreroll.boxContents.header.text(MobileAdInGamePreroll.ready_in+d+"...");
MobileAdInGamePreroll.boxContents.footer.text(MobileAdInGamePreroll.loading);
d--;
0>d&&(clearInterval(e),MobileAdInGamePreroll.boxContents.close.css("left",MobileAdInGamePreroll.boxContents.body.width()-23),MobileAdInGamePreroll.boxContents.close.show(),MobileAdInGamePreroll.boxContents.header.html(MobileAdInGamePreroll.close),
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
var c=_SETTINGS.Ad.Mobile.Header.Rotation.Weight,d=c.MobileAdInGameHeader,e=d+c.MobileAdInGameHeader2,c=e+c.MobileAdInGameHeader3,f=Math.floor(100*Math.random());
console.log("seed: ",f);
f<=d?this.selectedOverlayName="MobileAdInGameHeader":f<=e?this.selectedOverlayName="MobileAdInGameHeader2":
f<=c&&(this.selectedOverlayName="MobileAdInGameHeader3");
console.log("Ad rotating header enabled")
}else this.selectedOverlayName="MobileAdInGameHeader",console.log("Ad rotating header disabled");
this.div=$("#"+this.selectedOverlayName);
this.game=$("#game");
this.div.width(this.ad_width);
this.div.height(this.ad_height);
this.div.css("left",this.game.position().left+(this.game.width()-this.div.width())/2);
this.div.css("top",0);
this.div.show(this.Timer(this.ad_duration))
},Timer:function(c){
var d=setInterval(function(){
c--;

0>c&&(MobileAdInGameHeader.div.hide(),clearInterval(d))
},1E3)
}
};
var MobileAdInGameFooter={
ad_duration:_SETTINGS.Ad.Mobile.Footer.Duration,ad_width:_SETTINGS.Ad.Mobile.Footer.Width,ad_height:_SETTINGS.Ad.Mobile.Footer.Height,Initialize:function(){
if(_SETTINGS.Ad.Mobile.Footer.Rotation.Enabled){
var c=_SETTINGS.Ad.Mobile.Footer.Rotation.Weight,d=c.MobileAdInGameFooter,e=d+c.MobileAdInGameFooter2,c=e+c.MobileAdInGameFooter3,f=Math.floor(100*Math.random());
console.log("seed: ",f);
f<=d?this.selectedOverlayName="MobileAdInGameFooter":f<=e?this.selectedOverlayName="MobileAdInGameFooter2":
f<=c&&(this.selectedOverlayName="MobileAdInGameFooter3");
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
Timer:function(c){
var d=setInterval(function(){
c--;
0>c&&(MobileAdInGameFooter.div.hide(),clearInterval(d))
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
var c=_SETTINGS.Ad.Mobile.End.Rotation.Weight,d=c.MobileAdInGameEnd,e=d+c.MobileAdInGameEnd2,c=e+c.MobileAdInGameEnd3,
f=Math.floor(100*Math.random());
console.log("seed: ",f);
f<=d?this.selectedOverlayName="MobileAdInGameEnd":f<=e?this.selectedOverlayName="MobileAdInGameEnd2":f<=c&&(this.selectedOverlayName="MobileAdInGameEnd3");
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
Timer:function(c){
var d=c,e=setInterval(function(){
MobileAdInGameEnd.boxContents.header.text(MobileAdInGameEnd.ready_in+d+"...");
MobileAdInGameEnd.boxContents.footer.text(MobileAdInGameEnd.loading);
d--;
0>d&&(clearInterval(e),MobileAdInGameEnd.boxContents.close.css("left",MobileAdInGameEnd.boxContents.body.width()-23),MobileAdInGameEnd.boxContents.close.show(),MobileAdInGameEnd.boxContents.header.html(MobileAdInGameEnd.close),MobileAdInGameEnd.boxContents.footer.text(""))
},1E3)
},Close:function(){
this.boxContents.close.hide();

this.overlay.hide()
}
};
(function(c,d){
function e(c,v,u){
if(u===d&&1===c.nodeType)if(u="data-"+v.replace(uc,"-$1").toLowerCase(),u=c.getAttribute(u),"string"==typeof u){
try{
u="true"===u?!0:"false"===u?!1:"null"===u?null:+u+""===u?+u:vc.test(u)?g.parseJSON(u):u
}catch(e){

}g.data(c,v,u)
}else u=d;
return u
}function f(c){
for(var v in c)if(!("data"===v&&g.isEmptyObject(c[v]))&&"toJSON"!==v)return!1;
return!0
}function j(){
return!1
}function m(){
return!0
}function r(c){
return!c||!c.parentNode||11===c.parentNode.nodeType
}function s(c,
v){
do c=c[v];
while(c&&1!==c.nodeType);
return c
}function l(c,v,d){
v=v||0;
if(g.isFunction(v))return g.grep(c,function(c,z){
return!!v.call(c,z,c)===d
});
if(v.nodeType)return g.grep(c,function(c){
return c===v===d
});
if("string"==typeof v){
var e=g.grep(c,function(c){
return 1===c.nodeType
});
if(xc.test(v))return g.filter(v,e,!d);
v=g.filter(v,e)
}return g.grep(c,function(c){
return 0<=g.inArray(c,v)===d
})
}function p(c){
var d=wb.split("|");
c=c.createDocumentFragment();
if(c.createElement)for(;
d.length;
)c.createElement(d.pop());

return c
}function q(c,d){
if(1===d.nodeType&&g.hasData(c)){
var u,e,l;
e=g._data(c);
var f=g._data(d,e),B=e.events;
if(B)for(u in delete f.handle,f.events={

},B){
e=0;
for(l=B[u].length;
e<l;
e++)g.event.add(d,u,B[u][e])
}f.data&&(f.data=g.extend({

},f.data))
}
}function t(c,d){
var u;
1===d.nodeType&&(d.clearAttributes&&d.clearAttributes(),d.mergeAttributes&&d.mergeAttributes(c),u=d.nodeName.toLowerCase(),"object"===u?(d.parentNode&&(d.outerHTML=c.outerHTML),g.support.html5Clone&&c.innerHTML&&!g.trim(d.innerHTML)&&
(d.innerHTML=c.innerHTML)):"input"===u&&xb.test(c.type)?(d.defaultChecked=d.checked=c.checked,d.value!==c.value&&(d.value=c.value)):"option"===u?d.selected=c.defaultSelected:"input"===u||"textarea"===u?d.defaultValue=c.defaultValue:"script"===u&&d.text!==c.text&&(d.text=c.text),d.removeAttribute(g.expando))
}function A(c){
return"undefined"!=typeof c.getElementsByTagName?c.getElementsByTagName("*"):"undefined"!=typeof c.querySelectorAll?c.querySelectorAll("*"):[]
}function C(c){
xb.test(c.type)&&(c.defaultChecked=
c.checked)
}function E(c,d){
if(d in c)return d;
for(var u=d.charAt(0).toUpperCase()+d.slice(1),e=d,g=yb.length;
g--;
)if(d=yb[g]+u,d in c)return d;
return e
}function G(c,d){
return c=d||c,"none"===g.css(c,"display")||!g.contains(c.ownerDocument,c)
}function J(c,d){
for(var u,e,l=[],f=0,B=c.length;
f<B;
f++)u=c[f],u.style&&(l[f]=g._data(u,"olddisplay"),d?(!l[f]&&"none"===u.style.display&&(u.style.display=""),""===u.style.display&&G(u)&&(l[f]=g._data(u,"olddisplay",ga(u.nodeName)))):(e=Q(u,"display"),!l[f]&&
"none"!==e&&g._data(u,"olddisplay",e)));
for(f=0;
f<B;
f++)if(u=c[f],u.style&&(!d||"none"===u.style.display||""===u.style.display))u.style.display=d?l[f]||"":"none";
return c
}function F(c,d,u){
return(c=yc.exec(d))?Math.max(0,c[1]-(u||0))+(c[2]||"px"):d
}function H(c,d,u,e){
d=u===(e?"border":"content")?4:"width"===d?1:0;
for(var l=0;
4>d;
d+=2)"margin"===u&&(l+=g.css(c,u+ha[d],!0)),e?("content"===u&&(l-=parseFloat(Q(c,"padding"+ha[d]))||0),"margin"!==u&&(l-=parseFloat(Q(c,"border"+ha[d]+"Width"))||0)):(l+=
parseFloat(Q(c,"padding"+ha[d]))||0,"padding"!==u&&(l+=parseFloat(Q(c,"border"+ha[d]+"Width"))||0));
return l
}function ca(c,d,u){
var e="width"===d?c.offsetWidth:c.offsetHeight,l=!0,f=g.support.boxSizing&&"border-box"===g.css(c,"boxSizing");
if(0>=e||null==e){
e=Q(c,d);
if(0>e||null==e)e=c.style[d];
if(za.test(e))return e;
l=f&&(g.support.boxSizingReliable||e===c.style[d]);
e=parseFloat(e)||0
}return e+H(c,d,u||(f?"border":"content"),l)+"px"
}function ga(c){
if(Ya[c])return Ya[c];
var d=g("<"+c+">").appendTo(D.body),
u=d.css("display");
d.remove();
if("none"===u||""===u){
oa=D.body.appendChild(oa||g.extend(D.createElement("iframe"),{
frameBorder:0,width:0,height:0
}));
if(!pa||!oa.createElement)pa=(oa.contentWindow||oa.contentDocument).document,pa.write("<!doctype html><html><body>"),pa.close();
d=pa.body.appendChild(pa.createElement(c));
u=Q(d,"display");
D.body.removeChild(oa)
}return Ya[c]=u,u
}function K(c,d,u,e){
var l;
if(g.isArray(d))g.each(d,function(d,v){
u||zc.test(c)?e(c,v):K(c+"["+("object"==typeof v?d:"")+"]",
v,u,e)
});
else if(!u&&"object"===g.type(d))for(l in d)K(c+"["+l+"]",d[l],u,e);
else e(c,d)
}function zb(c){
return function(d,u){
"string"!=typeof d&&(u=d,d="*");
var e,l,f=d.toLowerCase().split(ia),B=0,p=f.length;
if(g.isFunction(u))for(;
B<p;
B++)e=f[B],(l=/^\+/.test(e))&&(e=e.substr(1)||"*"),e=c[e]=c[e]||[],e[l?"unshift":"push"](u)
}
}function Aa(c,v,u,e,g,l){
g=g||v.dataTypes[0];
l=l||{

};
l[g]=!0;
var f;
g=c[g];
for(var p=0,j=g?g.length:0,q=c===Za;
p<j&&(q||!f);
p++)f=g[p](v,u,e),"string"==typeof f&&(!q||l[f]?f=
d:(v.dataTypes.unshift(f),f=Aa(c,v,u,e,f,l)));
return(q||!f)&&!l["*"]&&(f=Aa(c,v,u,e,"*",l)),f
}function Ab(c,v){
var u,e,l=g.ajaxSettings.flatOptions||{

};
for(u in v)v[u]!==d&&((l[u]?c:e||(e={

}))[u]=v[u]);
e&&g.extend(!0,c,e)
}function Bb(){
try{
return new c.XMLHttpRequest
}catch(z){

}
}function Cb(){
return setTimeout(function(){
Ba=d
},0),Ba=g.now()
}function Db(c,d,u){
var e,l=0,f=Ca.length,B=g.Deferred().always(function(){
delete p.elem
}),p=function(){
for(var d=Ba||Cb(),d=Math.max(0,j.startTime+j.duration-d),
v=1-(d/j.duration||0),u=0,e=j.tweens.length;
u<e;
u++)j.tweens[u].run(v);
return B.notifyWith(c,[j,v,d]),1>v&&e?d:(B.resolveWith(c,[j]),!1)
},j=B.promise({
elem:c,props:g.extend({

},d),opts:g.extend(!0,{
specialEasing:{

}
},u),originalProperties:d,originalOptions:u,startTime:Ba||Cb(),duration:u.duration,tweens:[],createTween:function(d,v){
var u=g.Tween(c,j.opts,d,v,j.opts.specialEasing[d]||j.opts.easing);
return j.tweens.push(u),u
},stop:function(d){
for(var v=0,u=d?j.tweens.length:0;
v<u;
v++)j.tweens[v].run(1);

return d?B.resolveWith(c,[j,d]):B.rejectWith(c,[j,d]),this
}
});
d=j.props;
u=j.opts.specialEasing;
var q,m,t,A;
for(e in d)if(q=g.camelCase(e),m=u[q],t=d[e],g.isArray(t)&&(m=t[1],t=d[e]=t[0]),e!==q&&(d[q]=t,delete d[e]),(A=g.cssHooks[q])&&"expand"in A)for(e in t=A.expand(t),delete d[q],t)e in d||(d[e]=t[e],u[e]=m);
else u[q]=m;
for(;
l<f;
l++)if(e=Ca[l].call(j,c,d,j.opts))return e;
var s=j;
g.each(d,function(c,z){
for(var d=(ua[c]||[]).concat(ua["*"]),v=0,u=d.length;
v<u&&!d[v].call(s,c,z);
v++);

});
return g.isFunction(j.opts.start)&&
j.opts.start.call(c,j),g.fx.timer(g.extend(p,{
anim:j,queue:j.opts.queue,elem:c
})),j.progress(j.opts.progress).done(j.opts.done,j.opts.complete).fail(j.opts.fail).always(j.opts.always)
}function S(c,d,u,e,g){
return new S.prototype.init(c,d,u,e,g)
}function Da(c,d){
var u,e={
height:c
},g=0;
for(d=d?1:0;
4>g;
g+=2-d)u=ha[g],e["margin"+u]=e["padding"+u]=c;
return d&&(e.opacity=e.width=c),e
}function Eb(c){
return g.isWindow(c)?c:9===c.nodeType?c.defaultView||c.parentWindow:!1
}var Fb,Ea,D=c.document,Bc=c.location,
Cc=c.navigator,Dc=c.jQuery,Ec=c.$,Gb=Array.prototype.push,ba=Array.prototype.slice,Hb=Array.prototype.indexOf,Fc=Object.prototype.toString,$a=Object.prototype.hasOwnProperty,ab=String.prototype.trim,g=function(c,d){
return new g.fn.init(c,d,Fb)
},Fa=/[\-+]?(?:\d*\.|)\d+(?:[eE][\-+]?\d+|)/.source,Gc=/\S/,ia=/\s+/,Hc=/^[\s\uFEFF\xA0]+|[\s\uFEFF\xA0]+$/g,Ic=/^(?:[^#<]*(<[\w\W]+>)[^>]*$|#([\w\-]*)$)/,Ib=/^<(\w+)\s*\/?>(?:<\/\1>|)$/,Jc=/^[\],:{

}\s]*$/,Kc=/(?:^|:|,)(?:\s*\[)+/g,Lc=/\\(?:["\\\/bfnrt]|u[\da-fA-F]{
4
})/g,
Mc=/"[^"\\\r\n]*"|true|false|null|-?(?:\d\d*\.|)\d+(?:[eE][\-+]?\d+|)/g,Nc=/^-ms-/,Oc=/-([\da-z])/gi,Pc=function(c,d){
return(d+"").toUpperCase()
},Ga=function(){
D.addEventListener?(D.removeEventListener("DOMContentLoaded",Ga,!1),g.ready()):"complete"===D.readyState&&(D.detachEvent("onreadystatechange",Ga),g.ready())
},Jb={

};
g.fn=g.prototype={
constructor:g,init:function(c,v,u){
var e,l;
if(!c)return this;
if(c.nodeType)return this.context=this[0]=c,this.length=1,this;
if("string"==typeof c){
"<"===c.charAt(0)&&
">"===c.charAt(c.length-1)&&3<=c.length?e=[null,c,null]:e=Ic.exec(c);
if(e&&(e[1]||!v)){
if(e[1])return v=v instanceof g?v[0]:v,l=v&&v.nodeType?v.ownerDocument||v:D,c=g.parseHTML(e[1],l,!0),Ib.test(e[1])&&g.isPlainObject(v)&&this.attr.call(c,v,!0),g.merge(this,c);
if((v=D.getElementById(e[2]))&&v.parentNode){
if(v.id!==e[2])return u.find(c);
this.length=1;
this[0]=v
}return this.context=D,this.selector=c,this
}return!v||v.jquery?(v||u).find(c):this.constructor(v).find(c)
}return g.isFunction(c)?u.ready(c):
(c.selector!==d&&(this.selector=c.selector,this.context=c.context),g.makeArray(c,this))
},selector:"",jquery:"1.8.2",length:0,size:function(){
return this.length
},toArray:function(){
return ba.call(this)
},get:function(c){
return null==c?this.toArray():0>c?this[this.length+c]:this[c]
},pushStack:function(c,d,u){
c=g.merge(this.constructor(),c);
return c.prevObject=this,c.context=this.context,"find"===d?c.selector=this.selector+(this.selector?" ":"")+u:d&&(c.selector=this.selector+"."+d+"("+u+")"),c
},each:function(c,
d){
return g.each(this,c,d)
},ready:function(c){
return g.ready.promise().done(c),this
},eq:function(c){
return c=+c,-1===c?this.slice(c):this.slice(c,c+1)
},first:function(){
return this.eq(0)
},last:function(){
return this.eq(-1)
},slice:function(){
return this.pushStack(ba.apply(this,arguments),"slice",ba.call(arguments).join(","))
},map:function(c){
return this.pushStack(g.map(this,function(d,u){
return c.call(d,u,d)
}))
},end:function(){
return this.prevObject||this.constructor(null)
},push:Gb,sort:[].sort,splice:[].splice
};

g.fn.init.prototype=g.fn;
g.extend=g.fn.extend=function(){
var c,v,u,e,l,f,B=arguments[0]||{

},j=1,p=arguments.length,q=!1;
"boolean"==typeof B&&(q=B,B=arguments[1]||{

},j=2);
"object"!=typeof B&&!g.isFunction(B)&&(B={

});
for(p===j&&(B=this,--j);
j<p;
j++)if(null!=(c=arguments[j]))for(v in c)u=B[v],e=c[v],B!==e&&(q&&e&&(g.isPlainObject(e)||(l=g.isArray(e)))?(l?(l=!1,f=u&&g.isArray(u)?u:[]):f=u&&g.isPlainObject(u)?u:{

},B[v]=g.extend(q,f,e)):e!==d&&(B[v]=e));
return B
};
g.extend({
noConflict:function(z){
return c.$===
g&&(c.$=Ec),z&&c.jQuery===g&&(c.jQuery=Dc),g
},isReady:!1,readyWait:1,holdReady:function(c){
c?g.readyWait++:g.ready(!0)
},ready:function(c){
if(!(!0===c?--g.readyWait:g.isReady)){
if(!D.body)return setTimeout(g.ready,1);
g.isReady=!0;
!0!==c&&0<--g.readyWait||(Ea.resolveWith(D,[g]),g.fn.trigger&&g(D).trigger("ready").off("ready"))
}
},isFunction:function(c){
return"function"===g.type(c)
},isArray:Array.isArray||function(c){
return"array"===g.type(c)
},isWindow:function(c){
return null!=c&&c==c.window
},isNumeric:function(c){
return!isNaN(parseFloat(c))&&
isFinite(c)
},type:function(c){
return null==c?String(c):Jb[Fc.call(c)]||"object"
},isPlainObject:function(c){
if(!c||"object"!==g.type(c)||c.nodeType||g.isWindow(c))return!1;
try{
if(c.constructor&&!$a.call(c,"constructor")&&!$a.call(c.constructor.prototype,"isPrototypeOf"))return!1
}catch(v){
return!1
}for(var u in c);
return u===d||$a.call(c,u)
},isEmptyObject:function(c){
for(var d in c)return!1;
return!0
},error:function(c){
throw Error(c);

},parseHTML:function(c,d,u){
var e;
return!c||"string"!=typeof c?null:
("boolean"==typeof d&&(u=d,d=0),d=d||D,(e=Ib.exec(c))?[d.createElement(e[1])]:(e=g.buildFragment([c],d,u?null:[]),g.merge([],(e.cacheable?g.clone(e.fragment):e.fragment).childNodes)))
},parseJSON:function(z){
if(!z||"string"!=typeof z)return null;
z=g.trim(z);
if(c.JSON&&c.JSON.parse)return c.JSON.parse(z);
if(Jc.test(z.replace(Lc,"@").replace(Mc,"]").replace(Kc,"")))return(new Function("return "+z))();
g.error("Invalid JSON: "+z)
},parseXML:function(z){
var v,u;
if(!z||"string"!=typeof z)return null;
try{
c.DOMParser?
(u=new DOMParser,v=u.parseFromString(z,"text/xml")):(v=new ActiveXObject("Microsoft.XMLDOM"),v.async="false",v.loadXML(z))
}catch(e){
v=d
}return(!v||!v.documentElement||v.getElementsByTagName("parsererror").length)&&g.error("Invalid XML: "+z),v
},noop:function(){

},globalEval:function(z){
z&&Gc.test(z)&&(c.execScript||function(z){
c.eval.call(c,z)
})(z)
},camelCase:function(c){
return c.replace(Nc,"ms-").replace(Oc,Pc)
},nodeName:function(c,d){
return c.nodeName&&c.nodeName.toLowerCase()===d.toLowerCase()
},
each:function(c,v,u){
var e,l=0,f=c.length,B=f===d||g.isFunction(c);
if(u)if(B)for(e in c){
if(!1===v.apply(c[e],u))break
}else for(;
l<f&&!1!==v.apply(c[l++],u);
);
else if(B)for(e in c){
if(!1===v.call(c[e],e,c[e]))break
}else for(;
l<f&&!1!==v.call(c[l],l,c[l++]);
);
return c
},trim:ab&&!ab.call("\ufeff\u00a0")?function(c){
return null==c?"":ab.call(c)
}:function(c){
return null==c?"":(c+"").replace(Hc,"")
},makeArray:function(c,d){
var u,e=d||[];
return null!=c&&(u=g.type(c),null==c.length||"string"===u||"function"===
u||"regexp"===u||g.isWindow(c)?Gb.call(e,c):g.merge(e,c)),e
},inArray:function(c,d,e){
var g;
if(d){
if(Hb)return Hb.call(d,c,e);
g=d.length;
for(e=e?0>e?Math.max(0,g+e):e:0;
e<g;
e++)if(e in d&&d[e]===c)return e
}return-1
},merge:function(c,v){
var e=v.length,g=c.length,l=0;
if("number"==typeof e)for(;
l<e;
l++)c[g++]=v[l];
else for(;
v[l]!==d;
)c[g++]=v[l++];
return c.length=g,c
},grep:function(c,d,e){
var g,l=[],f=0,B=c.length;
for(e=!!e;
f<B;
f++)g=!!d(c[f],f),e!==g&&l.push(c[f]);
return l
},map:function(c,v,e){
var l,
f,j=[],B=0,p=c.length;
if(c instanceof g||p!==d&&"number"==typeof p&&(0<p&&c[0]&&c[p-1]||0===p||g.isArray(c)))for(;
B<p;
B++)l=v(c[B],B,e),null!=l&&(j[j.length]=l);
else for(f in c)l=v(c[f],f,e),null!=l&&(j[j.length]=l);
return j.concat.apply([],j)
},guid:1,proxy:function(c,v){
var e,l,f;
return"string"==typeof v&&(e=c[v],v=c,c=e),g.isFunction(c)?(l=ba.call(arguments,2),f=function(){
return c.apply(v,l.concat(ba.call(arguments)))
},f.guid=c.guid=c.guid||g.guid++,f):d
},access:function(c,v,e,l,f,j,B){
var p,q=
null==e,m=0,t=c.length;
if(e&&"object"==typeof e){
for(m in e)g.access(c,v,m,e[m],1,j,l);
f=1
}else if(l!==d){
p=B===d&&g.isFunction(l);
q&&(p?(p=v,v=function(c,z,d){
return p.call(g(c),d)
}):(v.call(c,l),v=null));
if(v)for(;
m<t;
m++)v(c[m],e,p?l.call(c[m],m,v(c[m],e)):l,B);
f=1
}return f?c:q?v.call(c):t?v(c[0],e):j
},now:function(){
return(new Date).getTime()
}
});
g.ready.promise=function(z){
if(!Ea)if(Ea=g.Deferred(),"complete"===D.readyState)setTimeout(g.ready,1);
else if(D.addEventListener)D.addEventListener("DOMContentLoaded",
Ga,!1),c.addEventListener("load",g.ready,!1);
else{
D.attachEvent("onreadystatechange",Ga);
c.attachEvent("onload",g.ready);
var d=!1;
try{
d=null==c.frameElement&&D.documentElement
}catch(e){

}d&&d.doScroll&&function wc(){
if(!g.isReady){
try{
d.doScroll("left")
}catch(c){
return setTimeout(wc,50)
}g.ready()
}
}()
}return Ea.promise(z)
};
g.each("Boolean Number String Function Array Date RegExp Object".split(" "),function(c,d){
Jb["[object "+d+"]"]=d.toLowerCase()
});
Fb=g(D);
var Kb={

};
g.Callbacks=function(c){
var v;
if("string"==
typeof c){
if(!(v=Kb[c])){
v=c;
var e=Kb[v]={

};
v=(g.each(v.split(ia),function(c,z){
e[z]=!0
}),e)
}
}else v=g.extend({

},c);
c=v;
var l,f,j,B,p,q,m=[],t=!c.once&&[],A=function(d){
l=c.memory&&d;
f=!0;
q=B||0;
B=0;
p=m.length;
for(j=!0;
m&&q<p;
q++)if(!1===m[q].apply(d[0],d[1])&&c.stopOnFalse){
l=!1;
break
}j=!1;
m&&(t?t.length&&A(t.shift()):l?m=[]:s.disable())
},s={
add:function(){
if(m){
var d=m.length;
(function Ac(d){
g.each(d,function(d,v){
var e=g.type(v);
"function"===e&&(!c.unique||!s.has(v))?m.push(v):v&&v.length&&"string"!==
e&&Ac(v)
})
})(arguments);
j?p=m.length:l&&(B=d,A(l))
}return this
},remove:function(){
return m&&g.each(arguments,function(c,z){
for(var d;
-1<(d=g.inArray(z,m,d));
)m.splice(d,1),j&&(d<=p&&p--,d<=q&&q--)
}),this
},has:function(c){
return-1<g.inArray(c,m)
},empty:function(){
return m=[],this
},disable:function(){
return m=t=l=d,this
},disabled:function(){
return!m
},lock:function(){
return t=d,l||s.disable(),this
},locked:function(){
return!t
},fireWith:function(c,z){
return z=z||[],z=[c,z.slice?z.slice():z],m&&(!f||t)&&
(j?t.push(z):A(z)),this
},fire:function(){
return s.fireWith(this,arguments),this
},fired:function(){
return!!f
}
};
return s
};
g.extend({
Deferred:function(c){
var d=[["resolve","done",g.Callbacks("once memory"),"resolved"],["reject","fail",g.Callbacks("once memory"),"rejected"],["notify","progress",g.Callbacks("memory")]],e="pending",l={
state:function(){
return e
},always:function(){
return f.done(arguments).fail(arguments),this
},then:function(){
var c=arguments;
return g.Deferred(function(z){
g.each(d,function(d,
v){
var e=v[0],u=c[d];
f[v[1]](g.isFunction(u)?function(){
var c=u.apply(this,arguments);
c&&g.isFunction(c.promise)?c.promise().done(z.resolve).fail(z.reject).progress(z.notify):z[e+"With"](this===f?z:this,[c])
}:z[e])
});
c=null
}).promise()
},promise:function(c){
return null!=c?g.extend(c,l):l
}
},f={

};
return l.pipe=l.then,g.each(d,function(c,z){
var g=z[2],j=z[3];
l[z[1]]=g.add;
j&&g.add(function(){
e=j
},d[c^1][2].disable,d[2][2].lock);
f[z[0]]=g.fire;
f[z[0]+"With"]=g.fireWith
}),l.promise(f),c&&c.call(f,f),f
},
when:function(c){
var d=0,e=ba.call(arguments),l=e.length,f=1!==l||c&&g.isFunction(c.promise)?l:0,j=1===f?c:g.Deferred(),B=function(c,z,d){
return function(v){
z[c]=this;
d[c]=1<arguments.length?ba.call(arguments):v;
d===p?j.notifyWith(z,d):--f||j.resolveWith(z,d)
}
},p,q,m;
if(1<l){
p=Array(l);
q=Array(l);
for(m=Array(l);
d<l;
d++)e[d]&&g.isFunction(e[d].promise)?e[d].promise().done(B(d,m,e)).fail(j.reject).progress(B(d,q,p)):--f
}return f||j.resolveWith(m,e),j.promise()
}
});
var Qc=g,bb,P,Ha,ja,Ia,Ja,U,ka,Ka,cb,
va,Lb,M=D.createElement("div");
M.setAttribute("className","t");
M.innerHTML="  <link/><table></table><a href='/a'>a</a><input type='checkbox'/>";
Ha=M.getElementsByTagName("*");
ja=M.getElementsByTagName("a")[0];
ja.style.cssText="top:1px;
float:left;
opacity:.5";
if(!Ha||!Ha.length)bb={

};
else{
Ia=D.createElement("select");
Ja=Ia.appendChild(D.createElement("option"));
U=M.getElementsByTagName("input")[0];
P={
leadingWhitespace:3===M.firstChild.nodeType,tbody:!M.getElementsByTagName("tbody").length,htmlSerialize:!!M.getElementsByTagName("link").length,
style:/top/.test(ja.getAttribute("style")),hrefNormalized:"/a"===ja.getAttribute("href"),opacity:/^0.5/.test(ja.style.opacity),cssFloat:!!ja.style.cssFloat,checkOn:"on"===U.value,optSelected:Ja.selected,getSetAttribute:"t"!==M.className,enctype:!!D.createElement("form").enctype,html5Clone:"<:nav></:nav>"!==D.createElement("nav").cloneNode(!0).outerHTML,boxModel:"CSS1Compat"===D.compatMode,submitBubbles:!0,changeBubbles:!0,focusinBubbles:!1,deleteExpando:!0,noCloneEvent:!0,inlineBlockNeedsLayout:!1,
shrinkWrapBlocks:!1,reliableMarginRight:!0,boxSizingReliable:!0,pixelPosition:!1
};
U.checked=!0;
P.noCloneChecked=U.cloneNode(!0).checked;
Ia.disabled=!0;
P.optDisabled=!Ja.disabled;
try{
delete M.test
}catch(Sd){
P.deleteExpando=!1
}!M.addEventListener&&M.attachEvent&&M.fireEvent&&(M.attachEvent("onclick",Lb=function(){
P.noCloneEvent=!1
}),M.cloneNode(!0).fireEvent("onclick"),M.detachEvent("onclick",Lb));
U=D.createElement("input");
U.value="t";
U.setAttribute("type","radio");
P.radioValue="t"===U.value;
U.setAttribute("checked",
"checked");
U.setAttribute("name","t");
M.appendChild(U);
ka=D.createDocumentFragment();
ka.appendChild(M.lastChild);
P.checkClone=ka.cloneNode(!0).cloneNode(!0).lastChild.checked;
P.appendChecked=U.checked;
ka.removeChild(U);
ka.appendChild(M);
if(M.attachEvent)for(cb in{
submit:!0,change:!0,focusin:!0
})Ka="on"+cb,(va=Ka in M)||(M.setAttribute(Ka,"return;
"),va="function"==typeof M[Ka]),P[cb+"Bubbles"]=va;
bb=(g(function(){
var z,d,e,g,l=D.getElementsByTagName("body")[0];
l&&(z=D.createElement("div"),z.style.cssText=
"visibility:hidden;
border:0;
width:0;
height:0;
position:static;
top:0;
margin-top:1px",l.insertBefore(z,l.firstChild),d=D.createElement("div"),z.appendChild(d),d.innerHTML="<table><tr><td></td><td>t</td></tr></table>",e=d.getElementsByTagName("td"),e[0].style.cssText="padding:0;
margin:0;
border:0;
display:none",va=0===e[0].offsetHeight,e[0].style.display="",e[1].style.display="none",P.reliableHiddenOffsets=va&&0===e[0].offsetHeight,d.innerHTML="",d.style.cssText="box-sizing:border-box;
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
P.boxSizing=4===d.offsetWidth,P.doesNotIncludeMarginInBodyOffset=1!==l.offsetTop,c.getComputedStyle&&(P.pixelPosition="1%"!==(c.getComputedStyle(d,null)||{

}).top,P.boxSizingReliable="4px"===(c.getComputedStyle(d,null)||{
width:"4px"
}).width,g=D.createElement("div"),g.style.cssText=d.style.cssText="padding:0;
margin:0;
border:0;
display:block;
overflow:hidden;
",g.style.marginRight=g.style.width="0",d.style.width="1px",d.appendChild(g),P.reliableMarginRight=!parseFloat((c.getComputedStyle(g,null)||{

}).marginRight)),
"undefined"!=typeof d.style.zoom&&(d.innerHTML="",d.style.cssText="padding:0;
margin:0;
border:0;
display:block;
overflow:hidden;
width:1px;
padding:1px;
display:inline;
zoom:1",P.inlineBlockNeedsLayout=3===d.offsetWidth,d.style.display="block",d.style.overflow="visible",d.innerHTML="<div></div>",d.firstChild.style.width="5px",P.shrinkWrapBlocks=3!==d.offsetWidth,z.style.zoom=1),l.removeChild(z))
}),ka.removeChild(M),Ha=ja=Ia=Ja=U=ka=M=null,P)
}Qc.support=bb;
var vc=/(?:\{
[\s\S]*\
}|\[[\s\S]*\])$/,uc=/([A-Z])/g;

g.extend({
cache:{

},deletedIds:[],uuid:0,expando:"jQuery"+(g.fn.jquery+Math.random()).replace(/\D/g,""),noData:{
embed:!0,object:"clsid:D27CDB6E-AE6D-11cf-96B8-444553540000",applet:!0
},hasData:function(c){
return c=c.nodeType?g.cache[c[g.expando]]:c[g.expando],!!c&&!f(c)
},data:function(c,v,e,l){
if(g.acceptData(c)){
var f,j,B=g.expando,p="string"==typeof v,q=c.nodeType,m=q?g.cache:c,t=q?c[B]:c[B]&&B;
if(t&&m[t]&&(l||m[t].data)||!(p&&e===d)){
t||(q?c[B]=t=g.deletedIds.pop()||g.guid++:t=B);
m[t]||(m[t]={

},
q||(m[t].toJSON=g.noop));
if("object"==typeof v||"function"==typeof v)l?m[t]=g.extend(m[t],v):m[t].data=g.extend(m[t].data,v);
return f=m[t],l||(f.data||(f.data={

}),f=f.data),e!==d&&(f[g.camelCase(v)]=e),p?(j=f[v],null==j&&(j=f[g.camelCase(v)])):j=f,j
}
}
},removeData:function(c,d,e){
if(g.acceptData(c)){
var l,j,p,B=c.nodeType,q=B?g.cache:c,m=B?c[g.expando]:g.expando;
if(q[m]){
if(d&&(l=e?q[m]:q[m].data)){
g.isArray(d)||(d in l?d=[d]:(d=g.camelCase(d),d in l?d=[d]:d=d.split(" ")));
j=0;
for(p=d.length;
j<p;
j++)delete l[d[j]];

if(!(e?f:g.isEmptyObject)(l))return
}if(e||!(delete q[m].data,!f(q[m])))B?g.cleanData([c],!0):g.support.deleteExpando||q!=q.window?delete q[m]:q[m]=null
}
}
},_data:function(c,d,e){
return g.data(c,d,e,!0)
},acceptData:function(c){
var d=c.nodeName&&g.noData[c.nodeName.toLowerCase()];
return!d||!0!==d&&c.getAttribute("classid")===d
}
});
g.fn.extend({
data:function(c,v){
var u,l,f,j,B,p=this[0],q=0,m=null;
if(c===d){
if(this.length&&(m=g.data(p),1===p.nodeType&&!g._data(p,"parsedAttrs"))){
f=p.attributes;
for(B=f.length;
q<
B;
q++)j=f[q].name,j.indexOf("data-")||(j=g.camelCase(j.substring(5)),e(p,j,m[j]));
g._data(p,"parsedAttrs",!0)
}return m
}return"object"==typeof c?this.each(function(){
g.data(this,c)
}):(u=c.split(".",2),u[1]=u[1]?"."+u[1]:"",l=u[1]+"!",g.access(this,function(v){
if(v===d)return m=this.triggerHandler("getData"+l,[u[0]]),m===d&&p&&(m=g.data(p,c),m=e(p,c,m)),m===d&&u[1]?this.data(u[0]):m;
u[1]=v;
this.each(function(){
var d=g(this);
d.triggerHandler("setData"+l,u);
g.data(this,c,v);
d.triggerHandler("changeData"+
l,u)
})
},null,v,1<arguments.length,null,!1))
},removeData:function(c){
return this.each(function(){
g.removeData(this,c)
})
}
});
g.extend({
queue:function(c,d,e){
var l;
if(c)return d=(d||"fx")+"queue",l=g._data(c,d),e&&(!l||g.isArray(e)?l=g._data(c,d,g.makeArray(e)):l.push(e)),l||[]
},dequeue:function(c,d){
d=d||"fx";
var e=g.queue(c,d),l=e.length,f=e.shift(),j=g._queueHooks(c,d),p=function(){
g.dequeue(c,d)
};
"inprogress"===f&&(f=e.shift(),l--);
f&&("fx"===d&&e.unshift("inprogress"),delete j.stop,f.call(c,p,j));

!l&&j&&j.empty.fire()
},_queueHooks:function(c,d){
var e=d+"queueHooks";
return g._data(c,e)||g._data(c,e,{
empty:g.Callbacks("once memory").add(function(){
g.removeData(c,d+"queue",!0);
g.removeData(c,e,!0)
})
})
}
});
g.fn.extend({
queue:function(c,v){
var e=2;
return"string"!=typeof c&&(v=c,c="fx",e--),arguments.length<e?g.queue(this[0],c):v===d?this:this.each(function(){
var d=g.queue(this,c,v);
g._queueHooks(this,c);
"fx"===c&&"inprogress"!==d[0]&&g.dequeue(this,c)
})
},dequeue:function(c){
return this.each(function(){
g.dequeue(this,
c)
})
},delay:function(c,d){
return c=g.fx?g.fx.speeds[c]||c:c,d=d||"fx",this.queue(d,function(d,e){
var v=setTimeout(d,c);
e.stop=function(){
clearTimeout(v)
}
})
},clearQueue:function(c){
return this.queue(c||"fx",[])
},promise:function(c,e){
var u,l=1,f=g.Deferred(),j=this,p=this.length,q=function(){
--l||f.resolveWith(j,[j])
};
"string"!=typeof c&&(e=c,c=d);
for(c=c||"fx";
p--;
)(u=g._data(j[p],c+"queueHooks"))&&u.empty&&(l++,u.empty.add(q));
return q(),f.promise(e)
}
});
var da,Mb,Nb,Ob=/[\t\r\n]/g,Rc=/\r/g,Sc=/^(?:button|input)$/i,
Tc=/^(?:button|input|object|select|textarea)$/i,Uc=/^a(?:rea|)$/i,Pb=/^(?:autofocus|autoplay|async|checked|controls|defer|disabled|hidden|loop|multiple|open|readonly|required|scoped|selected)$/i,Qb=g.support.getSetAttribute;
g.fn.extend({
attr:function(c,d){
return g.access(this,g.attr,c,d,1<arguments.length)
},removeAttr:function(c){
return this.each(function(){
g.removeAttr(this,c)
})
},prop:function(c,d){
return g.access(this,g.prop,c,d,1<arguments.length)
},removeProp:function(c){
return c=g.propFix[c]||
c,this.each(function(){
try{
this[c]=d,delete this[c]
}catch(e){

}
})
},addClass:function(c){
var d,e,l,f,j,p,q;
if(g.isFunction(c))return this.each(function(d){
g(this).addClass(c.call(this,d,this.className))
});
if(c&&"string"==typeof c){
d=c.split(ia);
e=0;
for(l=this.length;
e<l;
e++)if(f=this[e],1===f.nodeType)if(!f.className&&1===d.length)f.className=c;
else{
j=" "+f.className+" ";
p=0;
for(q=d.length;
p<q;
p++)0>j.indexOf(" "+d[p]+" ")&&(j+=d[p]+" ");
f.className=g.trim(j)
}
}return this
},removeClass:function(c){
var e,
l,f,j,p,B,q;
if(g.isFunction(c))return this.each(function(d){
g(this).removeClass(c.call(this,d,this.className))
});
if(c&&"string"==typeof c||c===d){
e=(c||"").split(ia);
B=0;
for(q=this.length;
B<q;
B++)if(f=this[B],1===f.nodeType&&f.className){
l=(" "+f.className+" ").replace(Ob," ");
j=0;
for(p=e.length;
j<p;
j++)for(;
0<=l.indexOf(" "+e[j]+" ");
)l=l.replace(" "+e[j]+" "," ");
f.className=c?g.trim(l):""
}
}return this
},toggleClass:function(c,d){
var e=typeof c,l="boolean"==typeof d;
return g.isFunction(c)?this.each(function(e){
g(this).toggleClass(c.call(this,
e,this.className,d),d)
}):this.each(function(){
if("string"===e)for(var f,j=0,p=g(this),q=d,m=c.split(ia);
f=m[j++];
)q=l?q:!p.hasClass(f),p[q?"addClass":"removeClass"](f);
else if("undefined"===e||"boolean"===e)this.className&&g._data(this,"__className__",this.className),this.className=this.className||!1===c?"":g._data(this,"__className__")||""
})
},hasClass:function(c){
c=" "+c+" ";
for(var d=0,e=this.length;
d<e;
d++)if(1===this[d].nodeType&&0<=(" "+this[d].className+" ").replace(Ob," ").indexOf(c))return!0;

return!1
},val:function(c){
var e,l,f,j=this[0];
if(arguments.length)return f=g.isFunction(c),this.each(function(l){
var u,j=g(this);
if(1===this.nodeType&&(f?u=c.call(this,l,j.val()):u=c,null==u?u="":"number"==typeof u?u+="":g.isArray(u)&&(u=g.map(u,function(c){
return null==c?"":c+""
})),e=g.valHooks[this.type]||g.valHooks[this.nodeName.toLowerCase()],!e||!("set"in e)||e.set(this,u,"value")===d))this.value=u
});
if(j)return e=g.valHooks[j.type]||g.valHooks[j.nodeName.toLowerCase()],e&&"get"in e&&(l=e.get(j,
"value"))!==d?l:(l=j.value,"string"==typeof l?l.replace(Rc,""):null==l?"":l)
}
});
g.extend({
valHooks:{
option:{
get:function(c){
var d=c.attributes.value;
return!d||d.specified?c.value:c.text
}
},select:{
get:function(c){
var d,e,l=c.selectedIndex,f=[],j=c.options,p="select-one"===c.type;
if(0>l)return null;
c=p?l:0;
for(e=p?l+1:j.length;
c<e;
c++)if(d=j[c],d.selected&&(g.support.optDisabled?!d.disabled:null===d.getAttribute("disabled"))&&(!d.parentNode.disabled||!g.nodeName(d.parentNode,"optgroup"))){
d=g(d).val();

if(p)return d;
f.push(d)
}return p&&!f.length&&j.length?g(j[l]).val():f
},set:function(c,d){
var e=g.makeArray(d);
return g(c).find("option").each(function(){
this.selected=0<=g.inArray(g(this).val(),e)
}),e.length||(c.selectedIndex=-1),e
}
}
},attrFn:{

},attr:function(c,e,l,f){
var j,p,B=c.nodeType;
if(c&&!(3===B||8===B||2===B)){
if(f&&g.isFunction(g.fn[e]))return g(c)[e](l);
if("undefined"==typeof c.getAttribute)return g.prop(c,e,l);
(f=1!==B||!g.isXMLDoc(c))&&(e=e.toLowerCase(),p=g.attrHooks[e]||(Pb.test(e)?Mb:
da));
if(l!==d){
if(null===l){
g.removeAttr(c,e);
return
}return p&&"set"in p&&f&&(j=p.set(c,l,e))!==d?j:(c.setAttribute(e,l+""),l)
}return p&&"get"in p&&f&&null!==(j=p.get(c,e))?j:(j=c.getAttribute(e),null===j?d:j)
}
},removeAttr:function(c,d){
var e,l,f,j,p=0;
if(d&&1===c.nodeType)for(l=d.split(ia);
p<l.length;
p++)(f=l[p])&&(e=g.propFix[f]||f,j=Pb.test(f),j||g.attr(c,f,""),c.removeAttribute(Qb?f:e),j&&e in c&&(c[e]=!1))
},attrHooks:{
type:{
set:function(c,d){
if(Sc.test(c.nodeName)&&c.parentNode)g.error("type property can't be changed");

else if(!g.support.radioValue&&"radio"===d&&g.nodeName(c,"input")){
var e=c.value;
return c.setAttribute("type",d),e&&(c.value=e),d
}
}
},value:{
get:function(c,d){
return da&&g.nodeName(c,"button")?da.get(c,d):d in c?c.value:null
},set:function(c,d,e){
if(da&&g.nodeName(c,"button"))return da.set(c,d,e);
c.value=d
}
}
},propFix:{
tabindex:"tabIndex",readonly:"readOnly","for":"htmlFor","class":"className",maxlength:"maxLength",cellspacing:"cellSpacing",cellpadding:"cellPadding",rowspan:"rowSpan",colspan:"colSpan",
usemap:"useMap",frameborder:"frameBorder",contenteditable:"contentEditable"
},prop:function(c,e,l){
var f,j,p,B=c.nodeType;
if(c&&!(3===B||8===B||2===B))return p=1!==B||!g.isXMLDoc(c),p&&(e=g.propFix[e]||e,j=g.propHooks[e]),l!==d?j&&"set"in j&&(f=j.set(c,l,e))!==d?f:c[e]=l:j&&"get"in j&&null!==(f=j.get(c,e))?f:c[e]
},propHooks:{
tabIndex:{
get:function(c){
var e=c.getAttributeNode("tabindex");
return e&&e.specified?parseInt(e.value,10):Tc.test(c.nodeName)||Uc.test(c.nodeName)&&c.href?0:d
}
}
}
});
Mb={
get:function(c,
e){
var l,f=g.prop(c,e);
return!0===f||"boolean"!=typeof f&&(l=c.getAttributeNode(e))&&!1!==l.nodeValue?e.toLowerCase():d
},set:function(c,d,e){
var l;
return!1===d?g.removeAttr(c,e):(l=g.propFix[e]||e,l in c&&(c[l]=!0),c.setAttribute(e,e.toLowerCase())),e
}
};
Qb||(Nb={
name:!0,id:!0,coords:!0
},da=g.valHooks.button={
get:function(c,e){
var l;
return l=c.getAttributeNode(e),l&&(Nb[e]?""!==l.value:l.specified)?l.value:d
},set:function(c,d,e){
var l=c.getAttributeNode(e);
return l||(l=D.createAttribute(e),c.setAttributeNode(l)),
l.value=d+""
}
},g.each(["width","height"],function(c,d){
g.attrHooks[d]=g.extend(g.attrHooks[d],{
set:function(c,z){
if(""===z)return c.setAttribute(d,"auto"),z
}
})
}),g.attrHooks.contenteditable={
get:da.get,set:function(c,d,e){
""===d&&(d="false");
da.set(c,d,e)
}
});
g.support.hrefNormalized||g.each(["href","src","width","height"],function(c,e){
g.attrHooks[e]=g.extend(g.attrHooks[e],{
get:function(c){
c=c.getAttribute(e,2);
return null===c?d:c
}
})
});
g.support.style||(g.attrHooks.style={
get:function(c){
return c.style.cssText.toLowerCase()||
d
},set:function(c,d){
return c.style.cssText=d+""
}
});
g.support.optSelected||(g.propHooks.selected=g.extend(g.propHooks.selected,{
get:function(c){
c=c.parentNode;
return c&&(c.selectedIndex,c.parentNode&&c.parentNode.selectedIndex),null
}
}));
g.support.enctype||(g.propFix.enctype="encoding");
g.support.checkOn||g.each(["radio","checkbox"],function(){
g.valHooks[this]={
get:function(c){
return null===c.getAttribute("value")?"on":c.value
}
}
});
g.each(["radio","checkbox"],function(){
g.valHooks[this]=g.extend(g.valHooks[this],
{
set:function(c,d){
if(g.isArray(d))return c.checked=0<=g.inArray(g(c).val(),d)
}
})
});
var db=/^(?:textarea|input|select)$/i,Rb=/^([^\.]*|)(?:\.(.+)|)$/,Vc=/(?:^|\s)hover(\.\S+|)\b/,Wc=/^key/,Xc=/^(?:mouse|contextmenu)|click/,Sb=/^(?:focusinfocus|focusoutblur)$/,Tb=function(c){
return g.event.special.hover?c:c.replace(Vc,"mouseenter$1 mouseleave$1")
};
g.event={
add:function(c,e,l,f,j){
var p,B,q,m,t,A,s,r,C;
if(!(3===c.nodeType||8===c.nodeType||!e||!l||!(p=g._data(c)))){
l.handler&&(s=l,l=s.handler,j=s.selector);

l.guid||(l.guid=g.guid++);
(q=p.events)||(p.events=q={

});
(B=p.handle)||(p.handle=B=function(c){
return"undefined"!=typeof g&&(!c||g.event.triggered!==c.type)?g.event.dispatch.apply(B.elem,arguments):d
},B.elem=c);
e=g.trim(Tb(e)).split(" ");
for(p=0;
p<e.length;
p++){
m=Rb.exec(e[p])||[];
t=m[1];
A=(m[2]||"").split(".").sort();
C=g.event.special[t]||{

};
t=(j?C.delegateType:C.bindType)||t;
C=g.event.special[t]||{

};
m=g.extend({
type:t,origType:m[1],data:f,handler:l,guid:l.guid,selector:j,needsContext:j&&g.expr.match.needsContext.test(j),
namespace:A.join(".")
},s);
r=q[t];
if(!r&&(r=q[t]=[],r.delegateCount=0,!C.setup||!1===C.setup.call(c,f,A,B)))c.addEventListener?c.addEventListener(t,B,!1):c.attachEvent&&c.attachEvent("on"+t,B);
C.add&&(C.add.call(c,m),m.handler.guid||(m.handler.guid=l.guid));
j?r.splice(r.delegateCount++,0,m):r.push(m);
g.event.global[t]=!0
}c=null
}
},global:{

},remove:function(c,d,e,l,f){
var j,p,q,m,t,A,s,r,C,E,D=g.hasData(c)&&g._data(c);
if(D&&(s=D.events)){
d=g.trim(Tb(d||"")).split(" ");
for(j=0;
j<d.length;
j++)if(p=Rb.exec(d[j])||
[],q=m=p[1],p=p[2],q){
r=g.event.special[q]||{

};
q=(l?r.delegateType:r.bindType)||q;
C=s[q]||[];
t=C.length;
p=p?RegExp("(^|\\.)"+p.split(".").sort().join("\\.(?:.*\\.|)")+"(\\.|$)"):null;
for(A=0;
A<C.length;
A++)E=C[A],(f||m===E.origType)&&(!e||e.guid===E.guid)&&(!p||p.test(E.namespace))&&(!l||l===E.selector||"**"===l&&E.selector)&&(C.splice(A--,1),E.selector&&C.delegateCount--,r.remove&&r.remove.call(c,E));
0===C.length&&t!==C.length&&((!r.teardown||!1===r.teardown.call(c,p,D.handle))&&g.removeEvent(c,
q,D.handle),delete s[q])
}else for(q in s)g.event.remove(c,q+d[j],e,l,!0);
g.isEmptyObject(s)&&(delete D.handle,g.removeData(c,"events",!0))
}
},customEvent:{
getData:!0,setData:!0,changeData:!0
},trigger:function(z,e,l,f){
if(!l||3!==l.nodeType&&8!==l.nodeType){
var j,p,B,q,m,t,A,s=z.type||z;
q=[];
if(!Sb.test(s+g.event.triggered)&&(0<=s.indexOf("!")&&(s=s.slice(0,-1),j=!0),0<=s.indexOf(".")&&(q=s.split("."),s=q.shift(),q.sort()),l&&!g.event.customEvent[s]||g.event.global[s]))if(z="object"==typeof z?z[g.expando]?
z:new g.Event(s,z):new g.Event(s),z.type=s,z.isTrigger=!0,z.exclusive=j,z.namespace=q.join("."),z.namespace_re=z.namespace?RegExp("(^|\\.)"+q.join("\\.(?:.*\\.|)")+"(\\.|$)"):null,q=0>s.indexOf(":")?"on"+s:"",l){
if(z.result=d,z.target||(z.target=l),e=null!=e?g.makeArray(e):[],e.unshift(z),m=g.event.special[s]||{

},!(m.trigger&&!1===m.trigger.apply(l,e))){
A=[[l,m.bindType||s]];
if(!f&&!m.noBubble&&!g.isWindow(l)){
p=m.delegateType||s;
j=Sb.test(p+s)?l:l.parentNode;
for(B=l;
j;
j=j.parentNode)A.push([j,p]),
B=j;
B===(l.ownerDocument||D)&&A.push([B.defaultView||B.parentWindow||c,p])
}for(p=0;
p<A.length&&!z.isPropagationStopped();
p++)j=A[p][0],z.type=A[p][1],(t=(g._data(j,"events")||{

})[z.type]&&g._data(j,"handle"))&&t.apply(j,e),(t=q&&j[q])&&g.acceptData(j)&&t.apply&&!1===t.apply(j,e)&&z.preventDefault();
return z.type=s,!f&&!z.isDefaultPrevented()&&(!m._default||!1===m._default.apply(l.ownerDocument,e))&&("click"!==s||!g.nodeName(l,"a"))&&g.acceptData(l)&&q&&l[s]&&("focus"!==s&&"blur"!==s||0!==z.target.offsetWidth)&&
!g.isWindow(l)&&(B=l[q],B&&(l[q]=null),g.event.triggered=s,l[s](),g.event.triggered=d,B&&(l[q]=B)),z.result
}
}else for(p in l=g.cache,l)l[p].events&&l[p].events[s]&&g.event.trigger(z,e,l[p].handle.elem,!0)
}
},dispatch:function(z){
z=g.event.fix(z||c.event);
var e,l,f,j,p,q,m=(g._data(this,"events")||{

})[z.type]||[],t=m.delegateCount,s=ba.call(arguments),A=!z.exclusive&&!z.namespace,r=g.event.special[z.type]||{

},C=[];
s[0]=z;
z.delegateTarget=this;
if(!(r.preDispatch&&!1===r.preDispatch.call(this,z))){
if(t&&
(!z.button||"click"!==z.type))for(l=z.target;
l!=this;
l=l.parentNode||this)if(!0!==l.disabled||"click"!==z.type){
j={

};
p=[];
for(e=0;
e<t;
e++)f=m[e],q=f.selector,j[q]===d&&(j[q]=f.needsContext?0<=g(q,this).index(l):g.find(q,this,null,[l]).length),j[q]&&p.push(f);
p.length&&C.push({
elem:l,matches:p
})
}m.length>t&&C.push({
elem:this,matches:m.slice(t)
});
for(e=0;
e<C.length&&!z.isPropagationStopped();
e++){
j=C[e];
z.currentTarget=j.elem;
for(l=0;
l<j.matches.length&&!z.isImmediatePropagationStopped();
l++)if(f=j.matches[l],
A||!z.namespace&&!f.namespace||z.namespace_re&&z.namespace_re.test(f.namespace))z.data=f.data,z.handleObj=f,f=((g.event.special[f.origType]||{

}).handle||f.handler).apply(j.elem,s),f!==d&&(z.result=f,!1===f&&(z.preventDefault(),z.stopPropagation()))
}return r.postDispatch&&r.postDispatch.call(this,z),z.result
}
},props:"attrChange attrName relatedNode srcElement altKey bubbles cancelable ctrlKey currentTarget eventPhase metaKey relatedTarget shiftKey target timeStamp view which".split(" "),fixHooks:{

},
keyHooks:{
props:["char","charCode","key","keyCode"],filter:function(c,d){
return null==c.which&&(c.which=null!=d.charCode?d.charCode:d.keyCode),c
}
},mouseHooks:{
props:"button buttons clientX clientY fromElement offsetX offsetY pageX pageY screenX screenY toElement".split(" "),filter:function(c,e){
var l,g,f,j=e.button,p=e.fromElement;
return null==c.pageX&&null!=e.clientX&&(l=c.target.ownerDocument||D,g=l.documentElement,f=l.body,c.pageX=e.clientX+(g&&g.scrollLeft||f&&f.scrollLeft||0)-(g&&g.clientLeft||
f&&f.clientLeft||0),c.pageY=e.clientY+(g&&g.scrollTop||f&&f.scrollTop||0)-(g&&g.clientTop||f&&f.clientTop||0)),!c.relatedTarget&&p&&(c.relatedTarget=p===c.target?e.toElement:p),!c.which&&j!==d&&(c.which=j&1?1:j&2?3:j&4?2:0),c
}
},fix:function(c){
if(c[g.expando])return c;
var d,e,l=c,f=g.event.fixHooks[c.type]||{

},j=f.props?this.props.concat(f.props):this.props;
c=g.Event(l);
for(d=j.length;
d;
)e=j[--d],c[e]=l[e];
return c.target||(c.target=l.srcElement||D),3===c.target.nodeType&&(c.target=c.target.parentNode),
c.metaKey=!!c.metaKey,f.filter?f.filter(c,l):c
},special:{
load:{
noBubble:!0
},focus:{
delegateType:"focusin"
},blur:{
delegateType:"focusout"
},beforeunload:{
setup:function(c,d,e){
g.isWindow(this)&&(this.onbeforeunload=e)
},teardown:function(c,d){
this.onbeforeunload===d&&(this.onbeforeunload=null)
}
}
},simulate:function(c,d,e,l){
c=g.extend(new g.Event,e,{
type:c,isSimulated:!0,originalEvent:{

}
});
l?g.event.trigger(c,null,d):g.event.dispatch.call(d,c);
c.isDefaultPrevented()&&e.preventDefault()
}
};
g.event.handle=
g.event.dispatch;
g.removeEvent=D.removeEventListener?function(c,d,e){
c.removeEventListener&&c.removeEventListener(d,e,!1)
}:function(c,d,e){
d="on"+d;
c.detachEvent&&("undefined"==typeof c[d]&&(c[d]=null),c.detachEvent(d,e))
};
g.Event=function(c,d){
if(this instanceof g.Event)c&&c.type?(this.originalEvent=c,this.type=c.type,this.isDefaultPrevented=c.defaultPrevented||!1===c.returnValue||c.getPreventDefault&&c.getPreventDefault()?m:j):this.type=c,d&&g.extend(this,d),this.timeStamp=c&&c.timeStamp||g.now(),
this[g.expando]=!0;
else return new g.Event(c,d)
};
g.Event.prototype={
preventDefault:function(){
this.isDefaultPrevented=m;
var c=this.originalEvent;
c&&(c.preventDefault?c.preventDefault():c.returnValue=!1)
},stopPropagation:function(){
this.isPropagationStopped=m;
var c=this.originalEvent;
c&&(c.stopPropagation&&c.stopPropagation(),c.cancelBubble=!0)
},stopImmediatePropagation:function(){
this.isImmediatePropagationStopped=m;
this.stopPropagation()
},isDefaultPrevented:j,isPropagationStopped:j,isImmediatePropagationStopped:j
};

g.each({
mouseenter:"mouseover",mouseleave:"mouseout"
},function(c,d){
g.event.special[c]={
delegateType:d,bindType:d,handle:function(c){
var e,z=c.relatedTarget,l=c.handleObj;
if(!z||z!==this&&!g.contains(this,z))c.type=l.origType,e=l.handler.apply(this,arguments),c.type=d;
return e
}
}
});
g.support.submitBubbles||(g.event.special.submit={
setup:function(){
if(g.nodeName(this,"form"))return!1;
g.event.add(this,"click._submit keypress._submit",function(c){
c=c.target;
(c=g.nodeName(c,"input")||g.nodeName(c,"button")?
c.form:d)&&!g._data(c,"_submit_attached")&&(g.event.add(c,"submit._submit",function(c){
c._submit_bubble=!0
}),g._data(c,"_submit_attached",!0))
})
},postDispatch:function(c){
c._submit_bubble&&(delete c._submit_bubble,this.parentNode&&!c.isTrigger&&g.event.simulate("submit",this.parentNode,c,!0))
},teardown:function(){
if(g.nodeName(this,"form"))return!1;
g.event.remove(this,"._submit")
}
});
g.support.changeBubbles||(g.event.special.change={
setup:function(){
if(db.test(this.nodeName)){
if("checkbox"===this.type||
"radio"===this.type)g.event.add(this,"propertychange._change",function(c){
"checked"===c.originalEvent.propertyName&&(this._just_changed=!0)
}),g.event.add(this,"click._change",function(c){
this._just_changed&&!c.isTrigger&&(this._just_changed=!1);
g.event.simulate("change",this,c,!0)
});
return!1
}g.event.add(this,"beforeactivate._change",function(c){
c=c.target;
db.test(c.nodeName)&&!g._data(c,"_change_attached")&&(g.event.add(c,"change._change",function(c){
this.parentNode&&!c.isSimulated&&!c.isTrigger&&
g.event.simulate("change",this.parentNode,c,!0)
}),g._data(c,"_change_attached",!0))
})
},handle:function(c){
var d=c.target;
if(this!==d||c.isSimulated||c.isTrigger||"radio"!==d.type&&"checkbox"!==d.type)return c.handleObj.handler.apply(this,arguments)
},teardown:function(){
return g.event.remove(this,"._change"),!db.test(this.nodeName)
}
});
g.support.focusinBubbles||g.each({
focus:"focusin",blur:"focusout"
},function(c,d){
var e=0,l=function(c){
g.event.simulate(d,c.target,g.event.fix(c),!0)
};
g.event.special[d]=
{
setup:function(){
0===e++&&D.addEventListener(c,l,!0)
},teardown:function(){
0===--e&&D.removeEventListener(c,l,!0)
}
}
});
g.fn.extend({
on:function(c,e,l,f,p){
var q,B;
if("object"==typeof c){
"string"!=typeof e&&(l=l||e,e=d);
for(B in c)this.on(B,e,l,c[B],p);
return this
}null==l&&null==f?(f=e,l=e=d):null==f&&("string"==typeof e?(f=l,l=d):(f=l,l=e,e=d));
if(!1===f)f=j;
else if(!f)return this;
return 1===p&&(q=f,f=function(c){
return g().off(c),q.apply(this,arguments)
},f.guid=q.guid||(q.guid=g.guid++)),this.each(function(){
g.event.add(this,
c,f,l,e)
})
},one:function(c,d,e,l){
return this.on(c,d,e,l,1)
},off:function(c,e,l){
var f,p;
if(c&&c.preventDefault&&c.handleObj)return f=c.handleObj,g(c.delegateTarget).off(f.namespace?f.origType+"."+f.namespace:f.origType,f.selector,f.handler),this;
if("object"==typeof c){
for(p in c)this.off(p,e,c[p]);
return this
}if(!1===e||"function"==typeof e)l=e,e=d;
return!1===l&&(l=j),this.each(function(){
g.event.remove(this,c,l,e)
})
},bind:function(c,d,e){
return this.on(c,null,d,e)
},unbind:function(c,d){
return this.off(c,
null,d)
},live:function(c,d,e){
return g(this.context).on(c,this.selector,d,e),this
},die:function(c,d){
return g(this.context).off(c,this.selector||"**",d),this
},delegate:function(c,d,e,l){
return this.on(d,c,e,l)
},undelegate:function(c,d,e){
return 1===arguments.length?this.off(c,"**"):this.off(d,c||"**",e)
},trigger:function(c,d){
return this.each(function(){
g.event.trigger(c,d,this)
})
},triggerHandler:function(c,d){
if(this[0])return g.event.trigger(c,d,this[0],!0)
},toggle:function(c){
var d=arguments,e=
c.guid||g.guid++,l=0,f=function(e){
var f=(g._data(this,"lastToggle"+c.guid)||0)%l;
return g._data(this,"lastToggle"+c.guid,f+1),e.preventDefault(),d[f].apply(this,arguments)||!1
};
for(f.guid=e;
l<d.length;
)d[l++].guid=e;
return this.click(f)
},hover:function(c,d){
return this.mouseenter(c).mouseleave(d||c)
}
});
g.each("blur focus focusin focusout load resize scroll unload click dblclick mousedown mouseup mousemove mouseover mouseout mouseenter mouseleave change select submit keydown keypress keyup error contextmenu".split(" "),
function(c,d){
g.fn[d]=function(c,e){
return null==e&&(e=c,c=null),0<arguments.length?this.on(d,null,c,e):this.trigger(d)
};
Wc.test(d)&&(g.event.fixHooks[d]=g.event.keyHooks);
Xc.test(d)&&(g.event.fixHooks[d]=g.event.mouseHooks)
});
var Yc=c,L=function(c,d,e,l){
e=e||[];
d=d||Y;
var g,f,j,p,q=d.nodeType;
if(!c||"string"!=typeof c)return e;
if(1!==q&&9!==q)return[];
j=La(d);
if(!j&&!l&&(g=Zc.exec(c)))if(p=g[1])if(9===q){
f=d.getElementById(p);
if(!f||!f.parentNode)return e;
if(f.id===p)return e.push(f),e
}else{
if(d.ownerDocument&&
(f=d.ownerDocument.getElementById(p))&&Ub(d,f)&&f.id===p)return e.push(f),e
}else{
if(g[2])return qa.apply(e,ra.call(d.getElementsByTagName(c),0)),e;
if((p=g[3])&&Vb&&d.getElementsByClassName)return qa.apply(e,ra.call(d.getElementsByClassName(p),0)),e
}return eb(c.replace(Ma,"$1"),d,e,l,j)
},wa=function(c){
return function(d){
return"input"===d.nodeName.toLowerCase()&&d.type===c
}
},Wb=function(c){
return function(d){
var e=d.nodeName.toLowerCase();
return("input"===e||"button"===e)&&d.type===c
}
},la=function(c){
return Z(function(d){
return d=
+d,Z(function(e,l){
for(var g,f=c([],e.length,d),j=f.length;
j--;
)e[g=f[j]]&&(e[g]=!(l[g]=e[g]))
})
})
},Na=function(c,d,e){
if(c===d)return e;
for(c=c.nextSibling;
c;
){
if(c===d)return-1;
c=c.nextSibling
}return 1
},Pa=function(c,d){
var e,l,g,f,j,p,q;
if(j=Xb[N][c])return d?0:j.slice(0);
j=c;
p=[];
for(q=O.preFilter;
j;
){
if(!e||(l=$c.exec(j)))l&&(j=j.slice(l[0].length)),p.push(g=[]);
e=!1;
if(l=ad.exec(j))g.push(e=new Yb(l.shift())),j=j.slice(e.length),e.type=l[0].replace(Ma," ");
for(f in O.filter)(l=Oa[f].exec(j))&&
(!q[f]||(l=q[f](l,Y,!0)))&&(g.push(e=new Yb(l.shift())),j=j.slice(e.length),e.type=f,e.matches=l);
if(!e)break
}return d?j.length:j?L.error(c):Xb(c,p).slice(0)
},gb=function(c,d,e){
var l=d.dir,g=e&&"parentNode"===d.dir,f=bd++;
return d.first?function(d,e,v){
for(;
d=d[l];
)if(g||1===d.nodeType)return c(d,e,v)
}:function(d,e,v){
if(v)for(;
d=d[l];
){
if((g||1===d.nodeType)&&c(d,e,v))return d
}else for(var j,u=xa+" "+f+" ",p=u+fb;
d=d[l];
)if(g||1===d.nodeType){
if((j=d[N])===p)return d.sizset;
if("string"==typeof j&&
0===j.indexOf(u)){
if(d.sizset)return d
}else{
d[N]=p;
if(c(d,e,v))return d.sizset=!0,d;
d.sizset=!1
}
}
}
},hb=function(c){
return 1<c.length?function(d,e,l){
for(var g=c.length;
g--;
)if(!c[g](d,e,l))return!1;
return!0
}:c[0]
},Qa=function(c,d,e,l,g){
for(var f,j=[],p=0,q=c.length,m=null!=d;
p<q;
p++)if(f=c[p])if(!e||e(f,l,g))j.push(f),m&&d.push(p);
return j
},ib=function(c,d,e,l,g,f){
return l&&!l[N]&&(l=ib(l)),g&&!g[N]&&(g=ib(g,f)),Z(function(f,j,p,q){
if(!f||!g){
var m,t,s=[],A=[],R=j.length;
if(!(t=f)){
t=d||"*";
var r=
p.nodeType?[p]:p,C=[];
m=0;
for(var E=r.length;
m<E;
m++)L(t,r[m],C,f);
t=C
}r=c&&(f||!d)?Qa(t,s,c,p,q):t;
C=e?g||(f?c:R||l)?[]:j:r;
e&&e(r,C,p,q);
if(l){
t=Qa(C,A);
l(t,[],p,q);
for(p=t.length;
p--;
)if(m=t[p])C[A[p]]=!(r[A[p]]=m)
}if(f)for(p=c&&C.length;
p--;
){
if(m=C[p])f[s[p]]=!(j[s[p]]=m)
}else C=Qa(C===j?C.splice(R,C.length):C),g?g(null,j,C,q):qa.apply(j,C)
}
})
},jb=function(c){
var d,e,l,g=c.length,f=O.relative[c[0].type];
e=f||O.relative[" "];
for(var j=f?1:0,p=gb(function(c){
return c===d
},e,!0),q=gb(function(c){
return-1<
Zb.call(d,c)
},e,!0),m=[function(c,e,l){
return!f&&(l||e!==Ra)||((d=e).nodeType?p(c,e,l):q(c,e,l))
}];
j<g;
j++)if(e=O.relative[c[j].type])m=[gb(hb(m),e)];
else{
e=O.filter[c[j].type].apply(null,c[j].matches);
if(e[N]){
for(l=++j;
l<g&&!O.relative[c[l].type];
l++);
return ib(1<j&&hb(m),1<j&&c.slice(0,j-1).join("").replace(Ma,"$1"),e,j<l&&jb(c.slice(j,l)),l<g&&jb(c=c.slice(l)),l<g&&c.join(""))
}m.push(e)
}return hb(m)
},eb=function(c,d,e,l,g){
var f,j,p,q,m=Pa(c);
if(!l&&1===m.length){
j=m[0]=m[0].slice(0);
if(2<j.length&&
"ID"===(p=j[0]).type&&9===d.nodeType&&!g&&O.relative[j[1].type]){
d=O.find.ID(p.matches[0].replace(ma,""),d,g)[0];
if(!d)return e;
c=c.slice(j.shift().length)
}for(f=Oa.POS.test(c)?-1:j.length-1;
0<=f;
f--){
p=j[f];
if(O.relative[q=p.type])break;
if(q=O.find[q])if(l=q(p.matches[0].replace(ma,""),kb.test(j[0].type)&&d.parentNode||d,g)){
j.splice(f,1);
c=l.length&&j.join("");
if(!c)return qa.apply(e,ra.call(l,0)),e;
break
}
}
}return lb(c,m)(l,d,g,e,kb.test(c)),e
},$b=function(){

},fb,mb,O,Sa,La,Ub,lb,nb,ya,Ra,ac=!0,
N=("sizcache"+Math.random()).replace(".",""),Yb=String,Y=Yc.document,X=Y.documentElement,xa=0,bd=0,cd=[].pop,qa=[].push,ra=[].slice,Zb=[].indexOf||function(c){
for(var d=0,e=this.length;
d<e;
d++)if(this[d]===c)return d;
return-1
},Z=function(c,d){
return c[N]=null==d||d,c
},ob=function(){
var c={

},d=[];
return Z(function(e,l){
return d.push(e)>O.cacheLength&&delete c[d.shift()],c[e]=l
},c)
},bc=ob(),Xb=ob(),cc=ob(),dc="\\[[\\x20\\t\\r\\n\\f]*((?:\\\\.|[-\\w]|[^\\x00-\\xa0])+)[\\x20\\t\\r\\n\\f]*(?:([*^$|!~]?=)[\\x20\\t\\r\\n\\f]*(?:(['\"])((?:\\\\.|[^\\\\])*?)\\3|("+
"(?:\\\\.|[-\\w]|[^\\x00-\\xa0])+".replace("w","w#")+")|)|)[\\x20\\t\\r\\n\\f]*\\]",pb=":((?:\\\\.|[-\\w]|[^\\x00-\\xa0])+)(?:\\((?:(['\"])((?:\\\\.|[^\\\\])*?)\\2|([^()[\\]]*|(?:(?:"+dc+")|[^:]|\\\\.)*|.*))\\)|)",Ma=/^[\x20\t\r\n\f]+|((?:^|[^\\])(?:\\.)*)[\x20\t\r\n\f]+$/g,$c=/^[\x20\t\r\n\f]*,[\x20\t\r\n\f]*/,ad=/^[\x20\t\r\n\f]*([\x20\t\r\n\f>+~])[\x20\t\r\n\f]*/,dd=RegExp(pb),Zc=/^(?:#([\w\-]+)|(\w+)|\.([\w\-]+))$/,kb=/[\x20\t\r\n\f]*[+~]/,ed=/h\d/i,fd=/input|select|textarea|button/i,ma=/\\(?!\\)/g,
Oa={
ID:/^#((?:\\.|[-\w]|[^\x00-\xa0])+)/,CLASS:/^\.((?:\\.|[-\w]|[^\x00-\xa0])+)/,NAME:/^\[name=['"]?((?:\\.|[-\w]|[^\x00-\xa0])+)['"]?\]/,TAG:RegExp("^("+"(?:\\\\.|[-\\w]|[^\\x00-\\xa0])+".replace("w","w*")+")"),ATTR:RegExp("^"+dc),PSEUDO:RegExp("^"+pb),POS:/:(even|odd|eq|gt|lt|nth|first|last)(?:\([\x20\t\r\n\f]*((?:-\d)?\d*)[\x20\t\r\n\f]*\)|)(?=[^-]|$)/i,CHILD:RegExp("^:(only|nth|first|last)-child(?:\\([\\x20\\t\\r\\n\\f]*(even|odd|(([+-]|)(\\d*)n|)[\\x20\\t\\r\\n\\f]*(?:([+-]|)[\\x20\\t\\r\\n\\f]*(\\d+)|))[\\x20\\t\\r\\n\\f]*\\)|)",
"i"),needsContext:RegExp("^[\\x20\\t\\r\\n\\f]*[>+~]|:(even|odd|eq|gt|lt|nth|first|last)(?:\\([\\x20\\t\\r\\n\\f]*((?:-\\d)?\\d*)[\\x20\\t\\r\\n\\f]*\\)|)(?=[^-]|$)","i")
},ea=function(c){
var d=Y.createElement("div");
try{
return c(d)
}catch(e){
return!1
}finally{

}
},gd=ea(function(c){
return c.appendChild(Y.createComment("")),!c.getElementsByTagName("*").length
}),hd=ea(function(c){
return c.innerHTML="<a href='#'></a>",c.firstChild&&"undefined"!==typeof c.firstChild.getAttribute&&"#"===c.firstChild.getAttribute("href")
}),
id=ea(function(c){
c.innerHTML="<select></select>";
c=typeof c.lastChild.getAttribute("multiple");
return"boolean"!==c&&"string"!==c
}),Vb=ea(function(c){
return c.innerHTML="<div class='hidden e'></div><div class='hidden'></div>",!c.getElementsByClassName||!c.getElementsByClassName("e").length?!1:(c.lastChild.className="e",2===c.getElementsByClassName("e").length)
}),jd=ea(function(c){
c.id=N+0;
c.innerHTML="<a name='"+N+"'></a><div name='"+N+"'></div>";
X.insertBefore(c,X.firstChild);
var d=Y.getElementsByName&&
Y.getElementsByName(N).length===2+Y.getElementsByName(N+0).length;
return mb=!Y.getElementById(N),X.removeChild(c),d
});
try{
ra.call(X.childNodes,0)[0].nodeType
}catch(Td){
ra=function(c){
for(var d,e=[];
d=this[c];
c++)e.push(d);
return e
}
}L.matches=function(c,d){
return L(c,null,null,d)
};
L.matchesSelector=function(c,d){
return 0<L(d,null,null,[c]).length
};
Sa=L.getText=function(c){
var d,e="",l=0;
if(d=c.nodeType)if(1===d||9===d||11===d){
if("string"==typeof c.textContent)return c.textContent;
for(c=c.firstChild;
c;
c=
c.nextSibling)e+=Sa(c)
}else{
if(3===d||4===d)return c.nodeValue
}else for(;
d=c[l];
l++)e+=Sa(d);
return e
};
La=L.isXML=function(c){
return(c=c&&(c.ownerDocument||c).documentElement)?"HTML"!==c.nodeName:!1
};
Ub=L.contains=X.contains?function(c,d){
var e=9===c.nodeType?c.documentElement:c,l=d&&d.parentNode;
return c===l||!(!l||!(1===l.nodeType&&e.contains&&e.contains(l)))
}:X.compareDocumentPosition?function(c,d){
return d&&!!(c.compareDocumentPosition(d)&16)
}:function(c,d){
for(;
d=d.parentNode;
)if(d===c)return!0;

return!1
};
L.attr=function(c,d){
var e,l=La(c);
return l||(d=d.toLowerCase()),(e=O.attrHandle[d])?e(c):l||id?c.getAttribute(d):(e=c.getAttributeNode(d),e?"boolean"==typeof c[d]?c[d]?d:null:e.specified?e.value:null:null)
};
O=L.selectors={
cacheLength:50,createPseudo:Z,match:Oa,attrHandle:hd?{

}:{
href:function(c){
return c.getAttribute("href",2)
},type:function(c){
return c.getAttribute("type")
}
},find:{
ID:mb?function(c,d,e){
if("undefined"!==typeof d.getElementById&&!e)return(c=d.getElementById(c))&&c.parentNode?
[c]:[]
}:function(c,d,e){
if("undefined"!==typeof d.getElementById&&!e)return(d=d.getElementById(c))?d.id===c||"undefined"!==typeof d.getAttributeNode&&d.getAttributeNode("id").value===c?[d]:void 0:[]
},TAG:gd?function(c,d){
if("undefined"!==typeof d.getElementsByTagName)return d.getElementsByTagName(c)
}:function(c,d){
var e=d.getElementsByTagName(c);
if("*"===c){
for(var l,g=[],f=0;
l=e[f];
f++)1===l.nodeType&&g.push(l);
return g
}return e
},NAME:jd&&function(c,d){
if("undefined"!==typeof d.getElementsByName)return d.getElementsByName(name)
},
CLASS:Vb&&function(c,d,e){
if("undefined"!==typeof d.getElementsByClassName&&!e)return d.getElementsByClassName(c)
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
ATTR:function(c){
return c[1]=c[1].replace(ma,""),c[3]=(c[4]||c[5]||"").replace(ma,""),"~="===c[2]&&(c[3]=" "+c[3]+" "),c.slice(0,4)
},CHILD:function(c){
return c[1]=c[1].toLowerCase(),"nth"===c[1]?(c[2]||L.error(c[0]),c[3]=+(c[3]?c[4]+(c[5]||1):
2*("even"===c[2]||"odd"===c[2])),c[4]=+(c[6]+c[7]||"odd"===c[2])):c[2]&&L.error(c[0]),c
},PSEUDO:function(c){
var d,e;
if(Oa.CHILD.test(c[0]))return null;
if(c[3])c[2]=c[3];
else if(d=c[4])dd.test(d)&&(e=Pa(d,!0))&&(e=d.indexOf(")",d.length-e)-d.length)&&(d=d.slice(0,e),c[0]=c[0].slice(0,e)),c[2]=d;
return c.slice(0,3)
}
},filter:{
ID:mb?function(c){
return c=c.replace(ma,""),function(d){
return d.getAttribute("id")===c
}
}:function(c){
return c=c.replace(ma,""),function(d){
return(d="undefined"!==typeof d.getAttributeNode&&
d.getAttributeNode("id"))&&d.value===c
}
},TAG:function(c){
return"*"===c?function(){
return!0
}:(c=c.replace(ma,"").toLowerCase(),function(d){
return d.nodeName&&d.nodeName.toLowerCase()===c
})
},CLASS:function(c){
var d=bc[N][c];
return d||(d=bc(c,RegExp("(^|[\\x20\\t\\r\\n\\f])"+c+"([\\x20\\t\\r\\n\\f]|$)"))),function(c){
return d.test(c.className||"undefined"!==typeof c.getAttribute&&c.getAttribute("class")||"")
}
},ATTR:function(c,d,e){
return function(l){
l=L.attr(l,c);
return null==l?"!="===d:d?(l+="","="===
d?l===e:"!="===d?l!==e:"^="===d?e&&0===l.indexOf(e):"*="===d?e&&-1<l.indexOf(e):"$="===d?e&&l.substr(l.length-e.length)===e:"~="===d?-1<(" "+l+" ").indexOf(e):"|="===d?l===e||l.substr(0,e.length+1)===e+"-":!1):!0
}
},CHILD:function(c,d,e,l){
return"nth"===c?function(c){
var d,g;
d=c.parentNode;
if(1===e&&0===l)return!0;
if(d){
g=0;
for(d=d.firstChild;
d&&!(1===d.nodeType&&(g++,c===d));
d=d.nextSibling);

}return g-=l,g===e||0===g%e&&0<=g/e
}:function(d){
var e=d;
switch(c){
case "only":case "first":for(;
e=e.previousSibling;
)if(1===
e.nodeType)return!1;
if("first"===c)return!0;
e=d;
case "last":for(;
e=e.nextSibling;
)if(1===e.nodeType)return!1;
return!0
}
}
},PSEUDO:function(c,d){
var e,l=O.pseudos[c]||O.setFilters[c.toLowerCase()]||L.error("unsupported pseudo: "+c);
return l[N]?l(d):1<l.length?(e=[c,c,"",d],O.setFilters.hasOwnProperty(c.toLowerCase())?Z(function(c,e){
for(var g,z=l(c,d),f=z.length;
f--;
)g=Zb.call(c,z[f]),c[g]=!(e[g]=z[f])
}):function(c){
return l(c,0,e)
}):l
}
},pseudos:{
not:Z(function(c){
var d=[],e=[],l=lb(c.replace(Ma,"$1"));

return l[N]?Z(function(c,d,e,g){
g=l(c,null,g,[]);
for(var z=c.length;
z--;
)if(e=g[z])c[z]=!(d[z]=e)
}):function(c,g,z){
return d[0]=c,l(d,null,z,e),!e.pop()
}
}),has:Z(function(c){
return function(d){
return 0<L(c,d).length
}
}),contains:Z(function(c){
return function(d){
return-1<(d.textContent||d.innerText||Sa(d)).indexOf(c)
}
}),enabled:function(c){
return!1===c.disabled
},disabled:function(c){
return!0===c.disabled
},checked:function(c){
var d=c.nodeName.toLowerCase();
return"input"===d&&!!c.checked||"option"===
d&&!!c.selected
},selected:function(c){
return c.parentNode&&c.parentNode.selectedIndex,!0===c.selected
},parent:function(c){
return!O.pseudos.empty(c)
},empty:function(c){
var d;
for(c=c.firstChild;
c;
){
if("@"<c.nodeName||3===(d=c.nodeType)||4===d)return!1;
c=c.nextSibling
}return!0
},header:function(c){
return ed.test(c.nodeName)
},text:function(c){
var d,e;
return"input"===c.nodeName.toLowerCase()&&"text"===(d=c.type)&&(null==(e=c.getAttribute("type"))||e.toLowerCase()===d)
},radio:wa("radio"),checkbox:wa("checkbox"),
file:wa("file"),password:wa("password"),image:wa("image"),submit:Wb("submit"),reset:Wb("reset"),button:function(c){
var d=c.nodeName.toLowerCase();
return"input"===d&&"button"===c.type||"button"===d
},input:function(c){
return fd.test(c.nodeName)
},focus:function(c){
var d=c.ownerDocument;
return c===d.activeElement&&(!d.hasFocus||d.hasFocus())&&(!!c.type||!!c.href)
},active:function(c){
return c===c.ownerDocument.activeElement
},first:la(function(){
return[0]
}),last:la(function(c,d){
return[d-1]
}),eq:la(function(c,
d,e){
return[0>e?e+d:e]
}),even:la(function(c,d){
for(var e=0;
e<d;
e+=2)c.push(e);
return c
}),odd:la(function(c,d){
for(var e=1;
e<d;
e+=2)c.push(e);
return c
}),lt:la(function(c,d,e){
for(d=0>e?e+d:e;
0<=--d;
)c.push(d);
return c
}),gt:la(function(c,d,e){
for(e=0>e?e+d:e;
++e<d;
)c.push(e);
return c
})
}
};
nb=X.compareDocumentPosition?function(c,d){
return c===d?(ya=!0,0):(!c.compareDocumentPosition||!d.compareDocumentPosition?c.compareDocumentPosition:c.compareDocumentPosition(d)&4)?-1:1
}:function(c,d){
if(c===d)return ya=
!0,0;
if(c.sourceIndex&&d.sourceIndex)return c.sourceIndex-d.sourceIndex;
var e,l,g=[],f=[];
e=c.parentNode;
l=d.parentNode;
var j=e;
if(e===l)return Na(c,d);
if(!e)return-1;
if(!l)return 1;
for(;
j;
)g.unshift(j),j=j.parentNode;
for(j=l;
j;
)f.unshift(j),j=j.parentNode;
e=g.length;
l=f.length;
for(j=0;
j<e&&j<l;
j++)if(g[j]!==f[j])return Na(g[j],f[j]);
return j===e?Na(c,f[j],-1):Na(g[j],d,1)
};
[0,0].sort(nb);
ac=!ya;
L.uniqueSort=function(c){
var d,e=1;
ya=ac;
c.sort(nb);
if(ya)for(;
d=c[e];
e++)d===c[e-1]&&c.splice(e--,1);

return c
};
L.error=function(c){
throw Error("Syntax error, unrecognized expression: "+c);

};
lb=L.compile=function(c,d){
var e,l=[],g=[],f=cc[N][c];
if(!f){
d||(d=Pa(c));
for(e=d.length;
e--;
)f=jb(d[e]),f[N]?l.push(f):g.push(f);
var j=0<l.length,p=0<g.length,q=function(c,d,e,f,z){
var v,u,m=[],t=0,s="0",A=c&&[],C=null!=z,r=Ra,R=c||p&&O.find.TAG("*",z&&d.parentNode||d),E=xa+=null==r?1:Math.E;
for(C&&(Ra=d!==Y&&d,fb=q.el);
null!=(z=R[s]);
s++){
if(p&&z){
for(v=0;
u=g[v];
v++)if(u(z,d,e)){
f.push(z);
break
}C&&(xa=E,fb=
++q.el)
}j&&((z=!u&&z)&&t--,c&&A.push(z))
}t+=s;
if(j&&s!==t){
for(v=0;
u=l[v];
v++)u(A,m,d,e);
if(c){
if(0<t)for(;
s--;
)!A[s]&&!m[s]&&(m[s]=cd.call(f));
m=Qa(m)
}qa.apply(f,m);
C&&!c&&0<m.length&&1<t+l.length&&L.uniqueSort(f)
}return C&&(xa=E,Ra=r),A
};
e=(q.el=0,j?Z(q):q);
f=cc(c,e)
}return f
};
if(Y.querySelectorAll){
var ec,kd=eb,ld=/'|\\/g,md=/\=[\x20\t\r\n\f]*([^'"\]]*)[\x20\t\r\n\f]*\]/g,aa=[":focus"],Ta=[":active",":focus"],Ua=X.matchesSelector||X.mozMatchesSelector||X.webkitMatchesSelector||X.oMatchesSelector||
X.msMatchesSelector;
ea(function(c){
c.innerHTML="<select><option selected=''></option></select>";
c.querySelectorAll("[selected]").length||aa.push("\\[[\\x20\\t\\r\\n\\f]*(?:checked|disabled|ismap|multiple|readonly|selected|value)");
c.querySelectorAll(":checked").length||aa.push(":checked")
});
ea(function(c){
c.innerHTML="<p test=''></p>";
c.querySelectorAll("[test^='']").length&&aa.push("[*^$]=[\\x20\\t\\r\\n\\f]*(?:\"\"|'')");
c.innerHTML="<input type='hidden'/>";
c.querySelectorAll(":enabled").length||
aa.push(":enabled",":disabled")
});
aa=RegExp(aa.join("|"));
eb=function(c,d,e,l,g){
if(!l&&!g&&(!aa||!aa.test(c))){
var f,j,p=!0,q=N;
j=d;
f=9===d.nodeType&&c;
if(1===d.nodeType&&"object"!==d.nodeName.toLowerCase()){
f=Pa(c);
(p=d.getAttribute("id"))?q=p.replace(ld,"\\$&"):d.setAttribute("id",q);
q="[id='"+q+"'] ";
for(j=f.length;
j--;
)f[j]=q+f[j].join("");
j=kb.test(c)&&d.parentNode||d;
f=f.join(",")
}if(f)try{
return qa.apply(e,ra.call(j.querySelectorAll(f),0)),e
}catch(m){

}finally{
p||d.removeAttribute("id")
}
}return kd(c,
d,e,l,g)
};
Ua&&(ea(function(c){
ec=Ua.call(c,"div");
try{
Ua.call(c,"[test!='']:sizzle"),Ta.push("!=",pb)
}catch(d){

}
}),Ta=RegExp(Ta.join("|")),L.matchesSelector=function(c,d){
d=d.replace(md,"='$1']");
if(!La(c)&&!Ta.test(d)&&(!aa||!aa.test(d)))try{
var e=Ua.call(c,d);
if(e||ec||c.document&&11!==c.document.nodeType)return e
}catch(l){

}return 0<L(d,null,null,[c]).length
})
}O.pseudos.nth=O.pseudos.eq;
O.filters=$b.prototype=O.pseudos;
O.setFilters=new $b;
L.attr=g.attr;
g.find=L;
g.expr=L.selectors;
g.expr[":"]=g.expr.pseudos;

g.unique=L.uniqueSort;
g.text=L.getText;
g.isXMLDoc=L.isXML;
g.contains=L.contains;
var nd=/Until$/,od=/^(?:parents|prev(?:Until|All))/,xc=/^.[^:#\[\.,]*$/,fc=g.expr.match.needsContext,pd={
children:!0,contents:!0,next:!0,prev:!0
};
g.fn.extend({
find:function(c){
var d,e,l,f,j,p,q=this;
if("string"!=typeof c)return g(c).filter(function(){
d=0;
for(e=q.length;
d<e;
d++)if(g.contains(q[d],this))return!0
});
p=this.pushStack("","find",c);
d=0;
for(e=this.length;
d<e;
d++)if(l=p.length,g.find(c,this[d],p),0<d)for(f=l;
f<
p.length;
f++)for(j=0;
j<l;
j++)if(p[j]===p[f]){
p.splice(f--,1);
break
}return p
},has:function(c){
var d,e=g(c,this),l=e.length;
return this.filter(function(){
for(d=0;
d<l;
d++)if(g.contains(this,e[d]))return!0
})
},not:function(c){
return this.pushStack(l(this,c,!1),"not",c)
},filter:function(c){
return this.pushStack(l(this,c,!0),"filter",c)
},is:function(c){
return!!c&&("string"==typeof c?fc.test(c)?0<=g(c,this.context).index(this[0]):0<g.filter(c,this).length:0<this.filter(c).length)
},closest:function(c,d){
for(var e,
l=0,f=this.length,j=[],p=fc.test(c)||"string"!=typeof c?g(c,d||this.context):0;
l<f;
l++)for(e=this[l];
e&&e.ownerDocument&&e!==d&&11!==e.nodeType;
){
if(p?-1<p.index(e):g.find.matchesSelector(e,c)){
j.push(e);
break
}e=e.parentNode
}return j=1<j.length?g.unique(j):j,this.pushStack(j,"closest",c)
},index:function(c){
return c?"string"==typeof c?g.inArray(this[0],g(c)):g.inArray(c.jquery?c[0]:c,this):this[0]&&this[0].parentNode?this.prevAll().length:-1
},add:function(c,d){
var e="string"==typeof c?g(c,d):g.makeArray(c&&
c.nodeType?[c]:c),l=g.merge(this.get(),e);
return this.pushStack(r(e[0])||r(l[0])?l:g.unique(l))
},addBack:function(c){
return this.add(null==c?this.prevObject:this.prevObject.filter(c))
}
});
g.fn.andSelf=g.fn.addBack;
g.each({
parent:function(c){
return(c=c.parentNode)&&11!==c.nodeType?c:null
},parents:function(c){
return g.dir(c,"parentNode")
},parentsUntil:function(c,d,e){
return g.dir(c,"parentNode",e)
},next:function(c){
return s(c,"nextSibling")
},prev:function(c){
return s(c,"previousSibling")
},nextAll:function(c){
return g.dir(c,
"nextSibling")
},prevAll:function(c){
return g.dir(c,"previousSibling")
},nextUntil:function(c,d,e){
return g.dir(c,"nextSibling",e)
},prevUntil:function(c,d,e){
return g.dir(c,"previousSibling",e)
},siblings:function(c){
return g.sibling((c.parentNode||{

}).firstChild,c)
},children:function(c){
return g.sibling(c.firstChild)
},contents:function(c){
return g.nodeName(c,"iframe")?c.contentDocument||c.contentWindow.document:g.merge([],c.childNodes)
}
},function(c,d){
g.fn[c]=function(e,l){
var f=g.map(this,d,e);
return nd.test(c)||
(l=e),l&&"string"==typeof l&&(f=g.filter(l,f)),f=1<this.length&&!pd[c]?g.unique(f):f,1<this.length&&od.test(c)&&(f=f.reverse()),this.pushStack(f,c,ba.call(arguments).join(","))
}
});
g.extend({
filter:function(c,d,e){
return e&&(c=":not("+c+")"),1===d.length?g.find.matchesSelector(d[0],c)?[d[0]]:[]:g.find.matches(c,d)
},dir:function(c,e,l){
var f=[];
for(c=c[e];
c&&9!==c.nodeType&&(l===d||1!==c.nodeType||!g(c).is(l));
)1===c.nodeType&&f.push(c),c=c[e];
return f
},sibling:function(c,d){
for(var e=[];
c;
c=c.nextSibling)1===
c.nodeType&&c!==d&&e.push(c);
return e
}
});
var wb="abbr|article|aside|audio|bdi|canvas|data|datalist|details|figcaption|figure|footer|header|hgroup|mark|meter|nav|output|progress|section|summary|time|video",qd=/ jQuery\d+="(?:null|\d+)"/g,qb=/^\s+/,gc=/<(?!area|br|col|embed|hr|img|input|link|meta|param)(([\w:]+)[^>]*)\/>/gi,hc=/<([\w:]+)/,rd=/<tbody/i,sd=/<|&#?\w+;
/,td=/<(?:script|style|link)/i,ud=/<(?:script|object|embed|option|style)/i,rb=RegExp("<(?:"+wb+")[\\s/>]","i"),xb=/^(?:checkbox|radio)$/,
ic=/checked\s*(?:[^=]|=\s*.checked.)/i,vd=/\/(java|ecma)script/i,wd=/^\s*<!(?:\[CDATA\[|\-\-)|[\]\-]{
2
}>\s*$/g,W={
option:[1,"<select multiple='multiple'>","</select>"],legend:[1,"<fieldset>","</fieldset>"],thead:[1,"<table>","</table>"],tr:[2,"<table><tbody>","</tbody></table>"],td:[3,"<table><tbody><tr>","</tr></tbody></table>"],col:[2,"<table><tbody></tbody><colgroup>","</colgroup></table>"],area:[1,"<map>","</map>"],_default:[0,"",""]
},jc=p(D),sb=jc.appendChild(D.createElement("div"));
W.optgroup=
W.option;
W.tbody=W.tfoot=W.colgroup=W.caption=W.thead;
W.th=W.td;
g.support.htmlSerialize||(W._default=[1,"X<div>","</div>"]);
g.fn.extend({
text:function(c){
return g.access(this,function(c){
return c===d?g.text(this):this.empty().append((this[0]&&this[0].ownerDocument||D).createTextNode(c))
},null,c,arguments.length)
},wrapAll:function(c){
if(g.isFunction(c))return this.each(function(d){
g(this).wrapAll(c.call(this,d))
});
if(this[0]){
var d=g(c,this[0].ownerDocument).eq(0).clone(!0);
this[0].parentNode&&d.insertBefore(this[0]);

d.map(function(){
for(var c=this;
c.firstChild&&1===c.firstChild.nodeType;
)c=c.firstChild;
return c
}).append(this)
}return this
},wrapInner:function(c){
return g.isFunction(c)?this.each(function(d){
g(this).wrapInner(c.call(this,d))
}):this.each(function(){
var d=g(this),e=d.contents();
e.length?e.wrapAll(c):d.append(c)
})
},wrap:function(c){
var d=g.isFunction(c);
return this.each(function(e){
g(this).wrapAll(d?c.call(this,e):c)
})
},unwrap:function(){
return this.parent().each(function(){
g.nodeName(this,"body")||
g(this).replaceWith(this.childNodes)
}).end()
},append:function(){
return this.domManip(arguments,!0,function(c){
(1===this.nodeType||11===this.nodeType)&&this.appendChild(c)
})
},prepend:function(){
return this.domManip(arguments,!0,function(c){
(1===this.nodeType||11===this.nodeType)&&this.insertBefore(c,this.firstChild)
})
},before:function(){
if(!r(this[0]))return this.domManip(arguments,!1,function(c){
this.parentNode.insertBefore(c,this)
});
if(arguments.length){
var c=g.clean(arguments);
return this.pushStack(g.merge(c,
this),"before",this.selector)
}
},after:function(){
if(!r(this[0]))return this.domManip(arguments,!1,function(c){
this.parentNode.insertBefore(c,this.nextSibling)
});
if(arguments.length){
var c=g.clean(arguments);
return this.pushStack(g.merge(this,c),"after",this.selector)
}
},remove:function(c,d){
for(var e,l=0;
null!=(e=this[l]);
l++)if(!c||g.filter(c,[e]).length)!d&&1===e.nodeType&&(g.cleanData(e.getElementsByTagName("*")),g.cleanData([e])),e.parentNode&&e.parentNode.removeChild(e);
return this
},empty:function(){
for(var c,
d=0;
null!=(c=this[d]);
d++)for(1===c.nodeType&&g.cleanData(c.getElementsByTagName("*"));
c.firstChild;
)c.removeChild(c.firstChild);
return this
},clone:function(c,d){
return c=null==c?!1:c,d=null==d?c:d,this.map(function(){
return g.clone(this,c,d)
})
},html:function(c){
return g.access(this,function(c){
var e=this[0]||{

},l=0,f=this.length;
if(c===d)return 1===e.nodeType?e.innerHTML.replace(qd,""):d;
if("string"==typeof c&&!td.test(c)&&(g.support.htmlSerialize||!rb.test(c))&&(g.support.leadingWhitespace||!qb.test(c))&&
!W[(hc.exec(c)||["",""])[1].toLowerCase()]){
c=c.replace(gc,"<$1></$2>");
try{
for(;
l<f;
l++)e=this[l]||{

},1===e.nodeType&&(g.cleanData(e.getElementsByTagName("*")),e.innerHTML=c);
e=0
}catch(j){

}
}e&&this.empty().append(c)
},null,c,arguments.length)
},replaceWith:function(c){
return r(this[0])?this.length?this.pushStack(g(g.isFunction(c)?c():c),"replaceWith",c):this:g.isFunction(c)?this.each(function(d){
var e=g(this),l=e.html();
e.replaceWith(c.call(this,d,l))
}):("string"!=typeof c&&(c=g(c).detach()),this.each(function(){
var d=
this.nextSibling,e=this.parentNode;
g(this).remove();
d?g(d).before(c):g(e).append(c)
}))
},detach:function(c){
return this.remove(c,!0)
},domManip:function(c,e,l){
c=[].concat.apply([],c);
var f,j,p,q=0,m=c[0],t=[],s=this.length;
if(!g.support.checkClone&&1<s&&"string"==typeof m&&ic.test(m))return this.each(function(){
g(this).domManip(c,e,l)
});
if(g.isFunction(m))return this.each(function(f){
var j=g(this);
c[0]=m.call(this,f,e?j.html():d);
j.domManip(c,e,l)
});
if(this[0]){
f=g.buildFragment(c,this,t);
p=f.fragment;

j=p.firstChild;
1===p.childNodes.length&&(p=j);
if(j){
e=e&&g.nodeName(j,"tr");
for(f=f.cacheable||s-1;
q<s;
q++)l.call(e&&g.nodeName(this[q],"table")?this[q].getElementsByTagName("tbody")[0]||this[q].appendChild(this[q].ownerDocument.createElement("tbody")):this[q],q===f?p:g.clone(p,!0,!0))
}p=j=null;
t.length&&g.each(t,function(c,d){
d.src?g.ajax?g.ajax({
url:d.src,type:"GET",dataType:"script",async:!1,global:!1,"throws":!0
}):g.error("no ajax"):g.globalEval((d.text||d.textContent||d.innerHTML||"").replace(wd,
""));
d.parentNode&&d.parentNode.removeChild(d)
})
}return this
}
});
g.buildFragment=function(c,e,l){
var f,j,p,q=c[0];
return e=e||D,e=!e.nodeType&&e[0]||e,e=e.ownerDocument||e,1===c.length&&"string"==typeof q&&512>q.length&&e===D&&"<"===q.charAt(0)&&!ud.test(q)&&(g.support.checkClone||!ic.test(q))&&(g.support.html5Clone||!rb.test(q))&&(j=!0,f=g.fragments[q],p=f!==d),f||(f=e.createDocumentFragment(),g.clean(c,e,f,l),j&&(g.fragments[q]=p&&f)),{
fragment:f,cacheable:j
}
};
g.fragments={

};
g.each({
appendTo:"append",
prependTo:"prepend",insertBefore:"before",insertAfter:"after",replaceAll:"replaceWith"
},function(c,d){
g.fn[c]=function(e){
var l,f=0,j=[];
e=g(e);
var p=e.length;
l=1===this.length&&this[0].parentNode;
if((null==l||l&&11===l.nodeType&&1===l.childNodes.length)&&1===p)return e[d](this[0]),this;
for(;
f<p;
f++)l=(0<f?this.clone(!0):this).get(),g(e[f])[d](l),j=j.concat(l);
return this.pushStack(j,c,e.selector)
}
});
g.extend({
clone:function(c,d,e){
var l,f,j,p;
g.support.html5Clone||g.isXMLDoc(c)||!rb.test("<"+c.nodeName+
">")?p=c.cloneNode(!0):(sb.innerHTML=c.outerHTML,sb.removeChild(p=sb.firstChild));
if((!g.support.noCloneEvent||!g.support.noCloneChecked)&&(1===c.nodeType||11===c.nodeType)&&!g.isXMLDoc(c)){
t(c,p);
l=A(c);
f=A(p);
for(j=0;
l[j];
++j)f[j]&&t(l[j],f[j])
}if(d&&(q(c,p),e)){
l=A(c);
f=A(p);
for(j=0;
l[j];
++j)q(l[j],f[j])
}return p
},clean:function(c,d,e,l){
var f,j,q,m,t,s,A,r=d===D&&jc,E=[];
if(!d||"undefined"==typeof d.createDocumentFragment)d=D;
for(f=0;
null!=(q=c[f]);
f++)if("number"==typeof q&&(q+=""),q){
if("string"==
typeof q)if(sd.test(q)){
r=r||p(d);
s=d.createElement("div");
r.appendChild(s);
q=q.replace(gc,"<$1></$2>");
j=(hc.exec(q)||["",""])[1].toLowerCase();
m=W[j]||W._default;
t=m[0];
for(s.innerHTML=m[1]+q+m[2];
t--;
)s=s.lastChild;
if(!g.support.tbody){
t=rd.test(q);
m="table"===j&&!t?s.firstChild&&s.firstChild.childNodes:"<table>"===m[1]&&!t?s.childNodes:[];
for(j=m.length-1;
0<=j;
--j)g.nodeName(m[j],"tbody")&&!m[j].childNodes.length&&m[j].parentNode.removeChild(m[j])
}!g.support.leadingWhitespace&&qb.test(q)&&s.insertBefore(d.createTextNode(qb.exec(q)[0]),
s.firstChild);
q=s.childNodes;
s.parentNode.removeChild(s)
}else q=d.createTextNode(q);
q.nodeType?E.push(q):g.merge(E,q)
}s&&(q=s=r=null);
if(!g.support.appendChecked)for(f=0;
null!=(q=E[f]);
f++)g.nodeName(q,"input")?C(q):"undefined"!=typeof q.getElementsByTagName&&g.grep(q.getElementsByTagName("input"),C);
if(e){
c=function(c){
if(!c.type||vd.test(c.type))return l?l.push(c.parentNode?c.parentNode.removeChild(c):c):e.appendChild(c)
};
for(f=0;
null!=(q=E[f]);
f++)if(!g.nodeName(q,"script")||!c(q))e.appendChild(q),
"undefined"!=typeof q.getElementsByTagName&&(A=g.grep(g.merge([],q.getElementsByTagName("script")),c),E.splice.apply(E,[f+1,0].concat(A)),f+=A.length)
}return E
},cleanData:function(c,d){
for(var e,l,f,j,p=0,q=g.expando,m=g.cache,t=g.support.deleteExpando,s=g.event.special;
null!=(f=c[p]);
p++)if(d||g.acceptData(f))if(e=(l=f[q])&&m[l]){
if(e.events)for(j in e.events)s[j]?g.event.remove(f,j):g.removeEvent(f,j,e.handle);
m[l]&&(delete m[l],t?delete f[q]:f.removeAttribute?f.removeAttribute(q):f[q]=null,g.deletedIds.push(l))
}
}
});

var Va,fa;
g.uaMatch=function(c){
c=c.toLowerCase();
c=/(chrome)[ \/]([\w.]+)/.exec(c)||/(webkit)[ \/]([\w.]+)/.exec(c)||/(opera)(?:.*version|)[ \/]([\w.]+)/.exec(c)||/(msie) ([\w.]+)/.exec(c)||0>c.indexOf("compatible")&&/(mozilla)(?:.*? rv:([\w.]+)|)/.exec(c)||[];
return{
browser:c[1]||"",version:c[2]||"0"
}
};
Va=g.uaMatch(Cc.userAgent);
fa={

};
Va.browser&&(fa[Va.browser]=!0,fa.version=Va.version);
fa.chrome?fa.webkit=!0:fa.webkit&&(fa.safari=!0);
g.browser=fa;
g.sub=function(){
function c(d,e){
return new c.fn.init(d,
e)
}g.extend(!0,c,this);
c.superclass=this;
c.fn=c.prototype=this();
c.fn.constructor=c;
c.sub=this.sub;
c.fn.init=function(e,l){
return l&&l instanceof g&&!(l instanceof c)&&(l=c(l)),g.fn.init.call(this,e,l,d)
};
c.fn.init.prototype=c.fn;
var d=c(D);
return c
};
var Q,oa,pa,tb=/alpha\([^)]*\)/i,xd=/opacity=([^)]*)/,yd=/^(top|right|bottom|left)$/,zd=/^(none|table(?!-c[ea]).+)/,kc=/^margin/,yc=RegExp("^("+Fa+")(.*)$","i"),za=RegExp("^("+Fa+")(?!px)[a-z%]+$","i"),Ad=RegExp("^([-+])=("+Fa+")","i"),Ya={

},Bd={
position:"absolute",
visibility:"hidden",display:"block"
},lc={
letterSpacing:0,fontWeight:400
},ha=["Top","Right","Bottom","Left"],yb=["Webkit","O","Moz","ms"],Cd=g.fn.toggle;
g.fn.extend({
css:function(c,e){
return g.access(this,function(c,e,l){
return l!==d?g.style(c,e,l):g.css(c,e)
},c,e,1<arguments.length)
},show:function(){
return J(this,!0)
},hide:function(){
return J(this)
},toggle:function(c,d){
var e="boolean"==typeof c;
return g.isFunction(c)&&g.isFunction(d)?Cd.apply(this,arguments):this.each(function(){
(e?c:G(this))?g(this).show():
g(this).hide()
})
}
});
g.extend({
cssHooks:{
opacity:{
get:function(c,d){
if(d){
var e=Q(c,"opacity");
return""===e?"1":e
}
}
}
},cssNumber:{
fillOpacity:!0,fontWeight:!0,lineHeight:!0,opacity:!0,orphans:!0,widows:!0,zIndex:!0,zoom:!0
},cssProps:{
"float":g.support.cssFloat?"cssFloat":"styleFloat"
},style:function(c,e,l,f){
if(c&&!(3===c.nodeType||8===c.nodeType||!c.style)){
var j,p,q,m=g.camelCase(e),t=c.style;
e=g.cssProps[m]||(g.cssProps[m]=E(t,m));
q=g.cssHooks[e]||g.cssHooks[m];
if(l===d)return q&&"get"in q&&(j=q.get(c,
!1,f))!==d?j:t[e];
p=typeof l;
"string"===p&&(j=Ad.exec(l))&&(l=(j[1]+1)*j[2]+parseFloat(g.css(c,e)),p="number");
if(!(null==l||"number"===p&&isNaN(l)))if("number"===p&&!g.cssNumber[m]&&(l+="px"),!q||!("set"in q)||(l=q.set(c,l,f))!==d)try{
t[e]=l
}catch(s){

}
}
},css:function(c,e,l,f){
var j,p,q,m=g.camelCase(e);
return e=g.cssProps[m]||(g.cssProps[m]=E(c.style,m)),q=g.cssHooks[e]||g.cssHooks[m],q&&"get"in q&&(j=q.get(c,!0,f)),j===d&&(j=Q(c,e)),"normal"===j&&e in lc&&(j=lc[e]),l||f!==d?(p=parseFloat(j),l||
g.isNumeric(p)?p||0:j):j
},swap:function(c,d,e){
var l,g={

};
for(l in d)g[l]=c.style[l],c.style[l]=d[l];
e=e.call(c);
for(l in d)c.style[l]=g[l];
return e
}
});
c.getComputedStyle?Q=function(d,e){
var l,f,j,p,q=c.getComputedStyle(d,null),m=d.style;
return q&&(l=q[e],""===l&&!g.contains(d.ownerDocument,d)&&(l=g.style(d,e)),za.test(l)&&kc.test(e)&&(f=m.width,j=m.minWidth,p=m.maxWidth,m.minWidth=m.maxWidth=m.width=l,l=q.width,m.width=f,m.minWidth=j,m.maxWidth=p)),l
}:D.documentElement.currentStyle&&(Q=function(c,
d){
var e,l,g=c.currentStyle&&c.currentStyle[d],f=c.style;
return null==g&&f&&f[d]&&(g=f[d]),za.test(g)&&!yd.test(d)&&(e=f.left,l=c.runtimeStyle&&c.runtimeStyle.left,l&&(c.runtimeStyle.left=c.currentStyle.left),f.left="fontSize"===d?"1em":g,g=f.pixelLeft+"px",f.left=e,l&&(c.runtimeStyle.left=l)),""===g?"auto":g
});
g.each(["height","width"],function(c,d){
g.cssHooks[d]={
get:function(c,e,l){
if(e)return 0===c.offsetWidth&&zd.test(Q(c,"display"))?g.swap(c,Bd,function(){
return ca(c,d,l)
}):ca(c,d,l)
},set:function(c,
e,l){
return F(c,e,l?H(c,d,l,g.support.boxSizing&&"border-box"===g.css(c,"boxSizing")):0)
}
}
});
g.support.opacity||(g.cssHooks.opacity={
get:function(c,d){
return xd.test((d&&c.currentStyle?c.currentStyle.filter:c.style.filter)||"")?0.01*parseFloat(RegExp.$1)+"":d?"1":""
},set:function(c,d){
var e=c.style,l=c.currentStyle,f=g.isNumeric(d)?"alpha(opacity="+100*d+")":"",j=l&&l.filter||e.filter||"";
e.zoom=1;
if(!(1<=d&&""===g.trim(j.replace(tb,""))&&e.removeAttribute&&(e.removeAttribute("filter"),l&&!l.filter)))e.filter=
tb.test(j)?j.replace(tb,f):j+" "+f
}
});
g(function(){
g.support.reliableMarginRight||(g.cssHooks.marginRight={
get:function(c,d){
return g.swap(c,{
display:"inline-block"
},function(){
if(d)return Q(c,"marginRight")
})
}
});
!g.support.pixelPosition&&g.fn.position&&g.each(["top","left"],function(c,d){
g.cssHooks[d]={
get:function(c,e){
if(e){
var l=Q(c,d);
return za.test(l)?g(c).position()[d]+"px":l
}
}
}
})
});
g.expr&&g.expr.filters&&(g.expr.filters.hidden=function(c){
return 0===c.offsetWidth&&0===c.offsetHeight||!g.support.reliableHiddenOffsets&&
"none"===(c.style&&c.style.display||Q(c,"display"))
},g.expr.filters.visible=function(c){
return!g.expr.filters.hidden(c)
});
g.each({
margin:"",padding:"",border:"Width"
},function(c,d){
g.cssHooks[c+d]={
expand:function(e){
var l="string"==typeof e?e.split(" "):[e],g={

};
for(e=0;
4>e;
e++)g[c+ha[e]+d]=l[e]||l[e-2]||l[0];
return g
}
};
kc.test(c)||(g.cssHooks[c+d].set=F)
});
var Dd=/%20/g,zc=/\[\]$/,mc=/\r?\n/g,Ed=/^(?:color|date|datetime|datetime-local|email|hidden|month|number|password|range|search|tel|text|time|url|week)$/i,
Fd=/^(?:select|textarea)/i;
g.fn.extend({
serialize:function(){
return g.param(this.serializeArray())
},serializeArray:function(){
return this.map(function(){
return this.elements?g.makeArray(this.elements):this
}).filter(function(){
return this.name&&!this.disabled&&(this.checked||Fd.test(this.nodeName)||Ed.test(this.type))
}).map(function(c,d){
var e=g(this).val();
return null==e?null:g.isArray(e)?g.map(e,function(c){
return{
name:d.name,value:c.replace(mc,"\r\n")
}
}):{
name:d.name,value:e.replace(mc,"\r\n")
}
}).get()
}
});

g.param=function(c,e){
var l,f=[],j=function(c,d){
d=g.isFunction(d)?d():null==d?"":d;
f[f.length]=encodeURIComponent(c)+"="+encodeURIComponent(d)
};
e===d&&(e=g.ajaxSettings&&g.ajaxSettings.traditional);
if(g.isArray(c)||c.jquery&&!g.isPlainObject(c))g.each(c,function(){
j(this.name,this.value)
});
else for(l in c)K(l,c[l],e,j);
return f.join("&").replace(Dd,"+")
};
var sa,na,Gd=/#.*$/,Hd=/^(.*?):[ \t]*([^\r\n]*)\r?$/mg,Id=/^(?:GET|HEAD)$/,Jd=/^\/\//,nc=/\?/,Kd=/<script\b[^<]*(?:(?!<\/script>)<[^<]*)*<\/script>/gi,
Ld=/([?&])_=[^&]*/,oc=/^([\w\+\.\-]+:)(?:\/\/([^\/?#:]*)(?::(\d+)|)|)/,pc=g.fn.load,Za={

},qc={

},rc=["*/"]+["*"];
try{
na=Bc.href
}catch(Ud){
na=D.createElement("a"),na.href="",na=na.href
}sa=oc.exec(na.toLowerCase())||[];
g.fn.load=function(c,e,l){
if("string"!=typeof c&&pc)return pc.apply(this,arguments);
if(!this.length)return this;
var f,j,p,q=this,m=c.indexOf(" ");
return 0<=m&&(f=c.slice(m,c.length),c=c.slice(0,m)),g.isFunction(e)?(l=e,e=d):e&&"object"==typeof e&&(j="POST"),g.ajax({
url:c,type:j,dataType:"html",
data:e,complete:function(c,d){
l&&q.each(l,p||[c.responseText,d,c])
}
}).done(function(c){
p=arguments;
q.html(f?g("<div>").append(c.replace(Kd,"")).find(f):c)
}),this
};
g.each("ajaxStart ajaxStop ajaxComplete ajaxError ajaxSuccess ajaxSend".split(" "),function(c,d){
g.fn[d]=function(c){
return this.on(d,c)
}
});
g.each(["get","post"],function(c,e){
g[e]=function(c,l,f,j){
return g.isFunction(l)&&(j=j||f,f=l,l=d),g.ajax({
type:e,url:c,data:l,success:f,dataType:j
})
}
});
g.extend({
getScript:function(c,e){
return g.get(c,
d,e,"script")
},getJSON:function(c,d,e){
return g.get(c,d,e,"json")
},ajaxSetup:function(c,d){
return d?Ab(c,g.ajaxSettings):(d=c,c=g.ajaxSettings),Ab(c,d),c
},ajaxSettings:{
url:na,isLocal:/^(?:about|app|app\-storage|.+\-extension|file|res|widget):$/.test(sa[1]),global:!0,type:"GET",contentType:"application/x-www-form-urlencoded;
 charset=UTF-8",processData:!0,async:!0,accepts:{
xml:"application/xml, text/xml",html:"text/html",text:"text/plain",json:"application/json, text/javascript","*":rc
},contents:{
xml:/xml/,
html:/html/,json:/json/
},responseFields:{
xml:"responseXML",text:"responseText"
},converters:{
"* text":c.String,"text html":!0,"text json":g.parseJSON,"text xml":g.parseXML
},flatOptions:{
context:!0,url:!0
}
},ajaxPrefilter:zb(Za),ajaxTransport:zb(qc),ajax:function(c,e){
function l(c,e,p,z){
var t,v,A,u,R,T=e;
if(2!==J){
J=2;
m&&clearTimeout(m);
q=d;
j=z||"";
I.readyState=0<c?4:0;
if(p){
u=r;
z=I;
var V,F,H,M,O=u.contents,N=u.dataTypes,P=u.responseFields;
for(F in P)F in p&&(z[P[F]]=p[F]);
for(;
"*"===N[0];
)N.shift(),
V===d&&(V=u.mimeType||z.getResponseHeader("content-type"));
if(V)for(F in O)if(O[F]&&O[F].test(V)){
N.unshift(F);
break
}if(N[0]in p)H=N[0];
else{
for(F in p){
if(!N[0]||u.converters[F+" "+N[0]]){
H=F;
break
}M||(M=F)
}H=H||M
}u=p=H?(H!==N[0]&&N.unshift(H),p[H]):void 0
}if(200<=c&&300>c||304===c)if(r.ifModified&&(R=I.getResponseHeader("Last-Modified"),R&&(g.lastModified[f]=R),R=I.getResponseHeader("Etag"),R&&(g.etag[f]=R)),304===c)T="notmodified",t=!0;
else{
var K;
a:{
t=r;
v=u;
var Q,T=t.dataTypes.slice();
p=T[0];
V=
{

};
F=0;
t.dataFilter&&(v=t.dataFilter(v,t.dataType));
if(T[1])for(K in t.converters)V[K.toLowerCase()]=t.converters[K];
for(;
A=T[++F];
)if("*"!==A){
if("*"!==p&&p!==A){
K=V[p+" "+A]||V["* "+A];
if(!K)for(Q in V)if(R=Q.split(" "),R[1]===A&&(K=V[p+" "+R[0]]||V["* "+R[0]])){
!0===K?K=V[Q]:!0!==V[Q]&&(A=R[0],T.splice(F--,0,A));
break
}if(!0!==K)if(K&&t["throws"])v=K(v);
else try{
v=K(v)
}catch(S){
K={
state:"parsererror",error:K?S:"No conversion from "+p+" to "+A
};
break a
}
}p=A
}K={
state:"success",data:v
}
}t=K;
T=t.state;

v=t.data;
A=t.error;
t=!A
}else if(A=T,!T||c)T="error",0>c&&(c=0);
I.status=c;
I.statusText=(e||T)+"";
t?D.resolveWith(C,[v,T,I]):D.rejectWith(C,[I,T,A]);
I.statusCode(L);
L=d;
s&&E.trigger("ajax"+(t?"Success":"Error"),[I,r,t?v:A]);
G.fireWith(C,[I,T]);
s&&(E.trigger("ajaxComplete",[I,r]),--g.active||g.event.trigger("ajaxStop"))
}
}"object"==typeof c&&(e=c,c=d);
e=e||{

};
var f,j,p,q,m,t,s,A,r=g.ajaxSetup({

},e),C=r.context||r,E=C!==r&&(C.nodeType||C instanceof g)?g(C):g.event,D=g.Deferred(),G=g.Callbacks("once memory"),
L=r.statusCode||{

},F={

},H={

},J=0,M="canceled",I={
readyState:0,setRequestHeader:function(c,d){
if(!J){
var e=c.toLowerCase();
c=H[e]=H[e]||c;
F[c]=d
}return this
},getAllResponseHeaders:function(){
return 2===J?j:null
},getResponseHeader:function(c){
var e;
if(2===J){
if(!p)for(p={

};
e=Hd.exec(j);
)p[e[1].toLowerCase()]=e[2];
e=p[c.toLowerCase()]
}return e===d?null:e
},overrideMimeType:function(c){
return J||(r.mimeType=c),this
},abort:function(c){
return c=c||M,q&&q.abort(c),l(0,c),this
}
};
D.promise(I);
I.success=I.done;

I.error=I.fail;
I.complete=G.add;
I.statusCode=function(c){
if(c){
var d;
if(2>J)for(d in c)L[d]=[L[d],c[d]];
else d=c[I.status],I.always(d)
}return this
};
r.url=((c||r.url)+"").replace(Gd,"").replace(Jd,sa[1]+"//");
r.dataTypes=g.trim(r.dataType||"*").toLowerCase().split(ia);
null==r.crossDomain&&(t=oc.exec(r.url.toLowerCase())||!1,r.crossDomain=t&&t.join(":")+(t[3]?"":"http:"===t[1]?80:443)!==sa.join(":")+(sa[3]?"":"http:"===sa[1]?80:443));
r.data&&r.processData&&"string"!=typeof r.data&&(r.data=g.param(r.data,
r.traditional));
Aa(Za,r,e,I);
if(2===J)return I;
s=r.global;
r.type=r.type.toUpperCase();
r.hasContent=!Id.test(r.type);
s&&0===g.active++&&g.event.trigger("ajaxStart");
if(!r.hasContent&&(r.data&&(r.url+=(nc.test(r.url)?"&":"?")+r.data,delete r.data),f=r.url,!1===r.cache)){
t=g.now();
var O=r.url.replace(Ld,"$1_="+t);
r.url=O+(O===r.url?(nc.test(r.url)?"&":"?")+"_="+t:"")
}(r.data&&r.hasContent&&!1!==r.contentType||e.contentType)&&I.setRequestHeader("Content-Type",r.contentType);
r.ifModified&&(f=f||r.url,
g.lastModified[f]&&I.setRequestHeader("If-Modified-Since",g.lastModified[f]),g.etag[f]&&I.setRequestHeader("If-None-Match",g.etag[f]));
I.setRequestHeader("Accept",r.dataTypes[0]&&r.accepts[r.dataTypes[0]]?r.accepts[r.dataTypes[0]]+("*"!==r.dataTypes[0]?", "+rc+";
 q=0.01":""):r.accepts["*"]);
for(A in r.headers)I.setRequestHeader(A,r.headers[A]);
if(!r.beforeSend||!1!==r.beforeSend.call(C,I,r)&&2!==J){
M="abort";
for(A in{
success:1,error:1,complete:1
})I[A](r[A]);
if(q=Aa(qc,r,e,I)){
I.readyState=1;
s&&E.trigger("ajaxSend",
[I,r]);
r.async&&0<r.timeout&&(m=setTimeout(function(){
I.abort("timeout")
},r.timeout));
try{
J=1,q.send(F,l)
}catch(N){
if(2>J)l(-1,N);
else throw N;

}
}else l(-1,"No Transport");
return I
}return I.abort()
},active:0,lastModified:{

},etag:{

}
});
var sc=[],Md=/\?/,Wa=/(=)\?(?=&|$)|\?\?/,Nd=g.now();
g.ajaxSetup({
jsonp:"callback",jsonpCallback:function(){
var c=sc.pop()||g.expando+"_"+Nd++;
return this[c]=!0,c
}
});
g.ajaxPrefilter("json jsonp",function(e,l,f){
var j,p,q,m=e.data,t=e.url,s=!1!==e.jsonp,A=s&&Wa.test(t),
r=s&&!A&&"string"==typeof m&&!(e.contentType||"").indexOf("application/x-www-form-urlencoded")&&Wa.test(m);
if("jsonp"===e.dataTypes[0]||A||r)return j=e.jsonpCallback=g.isFunction(e.jsonpCallback)?e.jsonpCallback():e.jsonpCallback,p=c[j],A?e.url=t.replace(Wa,"$1"+j):r?e.data=m.replace(Wa,"$1"+j):s&&(e.url+=(Md.test(t)?"&":"?")+e.jsonp+"="+j),e.converters["script json"]=function(){
return q||g.error(j+" was not called"),q[0]
},e.dataTypes[0]="json",c[j]=function(){
q=arguments
},f.always(function(){
c[j]=
p;
e[j]&&(e.jsonpCallback=l.jsonpCallback,sc.push(j));
q&&g.isFunction(p)&&p(q[0]);
q=p=d
}),"script"
});
g.ajaxSetup({
accepts:{
script:"text/javascript, application/javascript, application/ecmascript, application/x-ecmascript"
},contents:{
script:/javascript|ecmascript/
},converters:{
"text script":function(c){
return g.globalEval(c),c
}
}
});
g.ajaxPrefilter("script",function(c){
c.cache===d&&(c.cache=!1);
c.crossDomain&&(c.type="GET",c.global=!1)
});
g.ajaxTransport("script",function(c){
if(c.crossDomain){
var e,l=
D.head||D.getElementsByTagName("head")[0]||D.documentElement;
return{
send:function(g,f){
e=D.createElement("script");
e.async="async";
c.scriptCharset&&(e.charset=c.scriptCharset);
e.src=c.url;
e.onload=e.onreadystatechange=function(c,g){
if(g||!e.readyState||/loaded|complete/.test(e.readyState))e.onload=e.onreadystatechange=null,l&&e.parentNode&&l.removeChild(e),e=d,g||f(200,"success")
};
l.insertBefore(e,l.firstChild)
},abort:function(){
e&&e.onload(0,1)
}
}
}
});
var ta,ub=c.ActiveXObject?function(){
for(var c in ta)ta[c](0,
1)
}:!1,Od=0;
g.ajaxSettings.xhr=c.ActiveXObject?function(){
var d;
if(!(d=!this.isLocal&&Bb()))a:{
try{
d=new c.ActiveXObject("Microsoft.XMLHTTP");
break a
}catch(e){

}d=void 0
}return d
}:Bb;
var vb=g.ajaxSettings.xhr();
g.extend(g.support,{
ajax:!!vb,cors:!!vb&&"withCredentials"in vb
});
g.support.ajax&&g.ajaxTransport(function(e){
if(!e.crossDomain||g.support.cors){
var l;
return{
send:function(f,j){
var p,q,m=e.xhr();
e.username?m.open(e.type,e.url,e.async,e.username,e.password):m.open(e.type,e.url,e.async);
if(e.xhrFields)for(q in e.xhrFields)m[q]=
e.xhrFields[q];
e.mimeType&&m.overrideMimeType&&m.overrideMimeType(e.mimeType);
!e.crossDomain&&!f["X-Requested-With"]&&(f["X-Requested-With"]="XMLHttpRequest");
try{
for(q in f)m.setRequestHeader(q,f[q])
}catch(t){

}m.send(e.hasContent&&e.data||null);
l=function(c,f){
var q,t,s,A,r;
try{
if(l&&(f||4===m.readyState))if(l=d,p&&(m.onreadystatechange=g.noop,ub&&delete ta[p]),f)4!==m.readyState&&m.abort();
else{
q=m.status;
s=m.getAllResponseHeaders();
A={

};
(r=m.responseXML)&&r.documentElement&&(A.xml=r);
try{
A.text=
m.responseText
}catch(u){

}try{
t=m.statusText
}catch(C){
t=""
}!q&&e.isLocal&&!e.crossDomain?q=A.text?200:404:1223===q&&(q=204)
}
}catch(E){
f||j(-1,E)
}A&&j(q,t,A,s)
};
e.async?4===m.readyState?setTimeout(l,0):(p=++Od,ub&&(ta||(ta={

},g(c).unload(ub)),ta[p]=l),m.onreadystatechange=l):l()
},abort:function(){
l&&l(0,1)
}
}
}
});
var Ba,Xa,Pd=/^(?:toggle|show|hide)$/,Qd=RegExp("^(?:([-+])=|)("+Fa+")([a-z%]*)$","i"),Rd=/queueHooks$/,Ca=[function(c,d,e){
var l,f,j,p,q,m,t=this,s=c.style,A={

},r=[],C=c.nodeType&&G(c);
e.queue||
(q=g._queueHooks(c,"fx"),null==q.unqueued&&(q.unqueued=0,m=q.empty.fire,q.empty.fire=function(){
q.unqueued||m()
}),q.unqueued++,t.always(function(){
t.always(function(){
q.unqueued--;
g.queue(c,"fx").length||q.empty.fire()
})
}));
1===c.nodeType&&("height"in d||"width"in d)&&(e.overflow=[s.overflow,s.overflowX,s.overflowY],"inline"===g.css(c,"display")&&"none"===g.css(c,"float")&&(!g.support.inlineBlockNeedsLayout||"inline"===ga(c.nodeName)?s.display="inline-block":s.zoom=1));
e.overflow&&(s.overflow="hidden",
g.support.shrinkWrapBlocks||t.done(function(){
s.overflow=e.overflow[0];
s.overflowX=e.overflow[1];
s.overflowY=e.overflow[2]
}));
for(l in d)f=d[l],Pd.exec(f)&&(delete d[l],f!==(C?"hide":"show")&&r.push(l));
if(f=r.length){
j=g._data(c,"fxshow")||g._data(c,"fxshow",{

});
C?g(c).show():t.done(function(){
g(c).hide()
});
t.done(function(){
var d;
g.removeData(c,"fxshow",!0);
for(d in A)g.style(c,d,A[d])
});
for(l=0;
l<f;
l++)d=r[l],p=t.createTween(d,C?j[d]:0),A[d]=j[d]||g.style(c,d),d in j||(j[d]=p.start,C&&(p.end=p.start,
p.start="width"===d||"height"===d?1:0))
}
}],ua={
"*":[function(c,d){
var e,l,f=this.createTween(c,d),j=Qd.exec(d),p=f.cur(),q=+p||0,m=1,t=20;
if(j){
e=+j[2];
l=j[3]||(g.cssNumber[c]?"":"px");
if("px"!==l&&q){
q=g.css(f.elem,c,!0)||e||1;
do m=m||".5",q/=m,g.style(f.elem,c,q+l);
while(m!==(m=f.cur()/p)&&1!==m&&--t)
}f.unit=l;
f.start=q;
f.end=j[1]?q+(j[1]+1)*e:e
}return f
}]
};
g.Animation=g.extend(Db,{
tweener:function(c,d){
g.isFunction(c)?(d=c,c=["*"]):c=c.split(" ");
for(var e,l=0,f=c.length;
l<f;
l++)e=c[l],ua[e]=ua[e]||
[],ua[e].unshift(d)
},prefilter:function(c,d){
d?Ca.unshift(c):Ca.push(c)
}
});
g.Tween=S;
S.prototype={
constructor:S,init:function(c,d,e,l,f,j){
this.elem=c;
this.prop=e;
this.easing=f||"swing";
this.options=d;
this.start=this.now=this.cur();
this.end=l;
this.unit=j||(g.cssNumber[e]?"":"px")
},cur:function(){
var c=S.propHooks[this.prop];
return c&&c.get?c.get(this):S.propHooks._default.get(this)
},run:function(c){
var d,e=S.propHooks[this.prop];
return this.options.duration?this.pos=d=g.easing[this.easing](c,this.options.duration*
c,0,1,this.options.duration):this.pos=d=c,this.now=(this.end-this.start)*d+this.start,this.options.step&&this.options.step.call(this.elem,this.now,this),e&&e.set?e.set(this):S.propHooks._default.set(this),this
}
};
S.prototype.init.prototype=S.prototype;
S.propHooks={
_default:{
get:function(c){
var d;
return null==c.elem[c.prop]||c.elem.style&&null!=c.elem.style[c.prop]?(d=g.css(c.elem,c.prop,!1,""),!d||"auto"===d?0:d):c.elem[c.prop]
},set:function(c){
g.fx.step[c.prop]?g.fx.step[c.prop](c):c.elem.style&&
(null!=c.elem.style[g.cssProps[c.prop]]||g.cssHooks[c.prop])?g.style(c.elem,c.prop,c.now+c.unit):c.elem[c.prop]=c.now
}
}
};
S.propHooks.scrollTop=S.propHooks.scrollLeft={
set:function(c){
c.elem.nodeType&&c.elem.parentNode&&(c.elem[c.prop]=c.now)
}
};
g.each(["toggle","show","hide"],function(c,d){
var e=g.fn[d];
g.fn[d]=function(l,f,j){
return null==l||"boolean"==typeof l||!c&&g.isFunction(l)&&g.isFunction(f)?e.apply(this,arguments):this.animate(Da(d,!0),l,f,j)
}
});
g.fn.extend({
fadeTo:function(c,d,e,l){
return this.filter(G).css("opacity",
0).show().end().animate({
opacity:d
},c,e,l)
},animate:function(c,d,e,l){
var f=g.isEmptyObject(c),j=g.speed(d,e,l);
d=function(){
var d=Db(this,g.extend({

},c),j);
f&&d.stop(!0)
};
return f||!1===j.queue?this.each(d):this.queue(j.queue,d)
},stop:function(c,e,l){
var f=function(c){
var d=c.stop;
delete c.stop;
d(l)
};
return"string"!=typeof c&&(l=e,e=c,c=d),e&&!1!==c&&this.queue(c||"fx",[]),this.each(function(){
var d=!0,e=null!=c&&c+"queueHooks",j=g.timers,p=g._data(this);
if(e)p[e]&&p[e].stop&&f(p[e]);
else for(e in p)p[e]&&
p[e].stop&&Rd.test(e)&&f(p[e]);
for(e=j.length;
e--;
)j[e].elem===this&&(null==c||j[e].queue===c)&&(j[e].anim.stop(l),d=!1,j.splice(e,1));
(d||!l)&&g.dequeue(this,c)
})
}
});
g.each({
slideDown:Da("show"),slideUp:Da("hide"),slideToggle:Da("toggle"),fadeIn:{
opacity:"show"
},fadeOut:{
opacity:"hide"
},fadeToggle:{
opacity:"toggle"
}
},function(c,d){
g.fn[c]=function(c,e,l){
return this.animate(d,c,e,l)
}
});
g.speed=function(c,d,e){
var l=c&&"object"==typeof c?g.extend({

},c):{
complete:e||!e&&d||g.isFunction(c)&&c,duration:c,
easing:e&&d||d&&!g.isFunction(d)&&d
};
l.duration=g.fx.off?0:"number"==typeof l.duration?l.duration:l.duration in g.fx.speeds?g.fx.speeds[l.duration]:g.fx.speeds._default;
if(null==l.queue||!0===l.queue)l.queue="fx";
return l.old=l.complete,l.complete=function(){
g.isFunction(l.old)&&l.old.call(this);
l.queue&&g.dequeue(this,l.queue)
},l
};
g.easing={
linear:function(c){
return c
},swing:function(c){
return 0.5-Math.cos(c*Math.PI)/2
}
};
g.timers=[];
g.fx=S.prototype.init;
g.fx.tick=function(){
for(var c,d=g.timers,
e=0;
e<d.length;
e++)c=d[e],!c()&&d[e]===c&&d.splice(e--,1);
d.length||g.fx.stop()
};
g.fx.timer=function(c){
c()&&g.timers.push(c)&&!Xa&&(Xa=setInterval(g.fx.tick,g.fx.interval))
};
g.fx.interval=13;
g.fx.stop=function(){
clearInterval(Xa);
Xa=null
};
g.fx.speeds={
slow:600,fast:200,_default:400
};
g.fx.step={

};
g.expr&&g.expr.filters&&(g.expr.filters.animated=function(c){
return g.grep(g.timers,function(d){
return c===d.elem
}).length
});
var tc=/^(?:body|html)$/i;
g.fn.offset=function(c){
if(arguments.length)return c===
d?this:this.each(function(d){
g.offset.setOffset(this,c,d)
});
var e,l,f,j,p,q,m,t={
top:0,left:0
},s=this[0],A=s&&s.ownerDocument;
if(A)return(l=A.body)===s?g.offset.bodyOffset(s):(e=A.documentElement,g.contains(e,s)?("undefined"!=typeof s.getBoundingClientRect&&(t=s.getBoundingClientRect()),f=Eb(A),j=e.clientTop||l.clientTop||0,p=e.clientLeft||l.clientLeft||0,q=f.pageYOffset||e.scrollTop,m=f.pageXOffset||e.scrollLeft,{
top:t.top+q-j,left:t.left+m-p
}):t)
};
g.offset={
bodyOffset:function(c){
var d=c.offsetTop,
e=c.offsetLeft;
return g.support.doesNotIncludeMarginInBodyOffset&&(d+=parseFloat(g.css(c,"marginTop"))||0,e+=parseFloat(g.css(c,"marginLeft"))||0),{
top:d,left:e
}
},setOffset:function(c,d,e){
var l=g.css(c,"position");
"static"===l&&(c.style.position="relative");
var f=g(c),j=f.offset(),p=g.css(c,"top"),q=g.css(c,"left"),m={

},t={

},s,A;
("absolute"===l||"fixed"===l)&&-1<g.inArray("auto",[p,q])?(t=f.position(),s=t.top,A=t.left):(s=parseFloat(p)||0,A=parseFloat(q)||0);
g.isFunction(d)&&(d=d.call(c,e,j));
null!=
d.top&&(m.top=d.top-j.top+s);
null!=d.left&&(m.left=d.left-j.left+A);
"using"in d?d.using.call(c,m):f.css(m)
}
};
g.fn.extend({
position:function(){
if(this[0]){
var c=this[0],d=this.offsetParent(),e=this.offset(),l=tc.test(d[0].nodeName)?{
top:0,left:0
}:d.offset();
return e.top-=parseFloat(g.css(c,"marginTop"))||0,e.left-=parseFloat(g.css(c,"marginLeft"))||0,l.top+=parseFloat(g.css(d[0],"borderTopWidth"))||0,l.left+=parseFloat(g.css(d[0],"borderLeftWidth"))||0,{
top:e.top-l.top,left:e.left-l.left
}
}
},offsetParent:function(){
return this.map(function(){
for(var c=
this.offsetParent||D.body;
c&&!tc.test(c.nodeName)&&"static"===g.css(c,"position");
)c=c.offsetParent;
return c||D.body
})
}
});
g.each({
scrollLeft:"pageXOffset",scrollTop:"pageYOffset"
},function(c,e){
var l=/Y/.test(e);
g.fn[c]=function(f){
return g.access(this,function(c,f,j){
var p=Eb(c);
if(j===d)return p?e in p?p[e]:p.document.documentElement[f]:c[f];
p?p.scrollTo(l?g(p).scrollLeft():j,l?j:g(p).scrollTop()):c[f]=j
},c,f,arguments.length,null)
}
});
g.each({
Height:"height",Width:"width"
},function(c,e){
g.each({
padding:"inner"+
c,content:e,"":"outer"+c
},function(l,f){
g.fn[f]=function(f,j){
var p=arguments.length&&(l||"boolean"!=typeof f),q=l||(!0===f||!0===j?"margin":"border");
return g.access(this,function(e,l,f){
var j;
return g.isWindow(e)?e.document.documentElement["client"+c]:9===e.nodeType?(j=e.documentElement,Math.max(e.body["scroll"+c],j["scroll"+c],e.body["offset"+c],j["offset"+c],j["client"+c])):f===d?g.css(e,l,f,q):g.style(e,l,f,q)
},e,p?f:d,p,null)
}
})
});
c.jQuery=c.$=g;
"function"==typeof define&&define.amd&&define.amd.jQuery&&
define("jquery",[],function(){
return g
})
})(window);
function getInternetExplorerVersion(){
var c=-1;
"Microsoft Internet Explorer"==navigator.appName&&null!=/MSIE ([0-9]{
1,
}[.0-9]{
0,
})/.exec(navigator.userAgent)&&(c=parseFloat(RegExp.$1));
return c
}var ie=getInternetExplorerVersion();
function getQueryVariable(c){
for(var d=window.location.search.substring(1).split("&"),e=0;
e<d.length;
e++){
var f=d[e].split("=");
if(decodeURIComponent(f[0])==c)return decodeURIComponent(f[1])
}
}this.jukebox={

};

jukebox.Player=function(c,d){
this.id=++jukebox.__jukeboxId;
this.origin=d||null;
this.settings={

};
for(var e in this.defaults)this.settings[e]=this.defaults[e];
if("[object Object]"===Object.prototype.toString.call(c))for(var f in c)this.settings[f]=c[f];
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
var c=this,d=this.settings,e={

},f;
jukebox.Manager&&void 0!==jukebox.Manager.features&&(e=jukebox.Manager.features);
if(!0===e.html5audio){
this.context=new Audio;
this.context.src=this.resource;
if(null===this.origin){
var j=function(d){
c.__addToManager(d)
};

this.context.addEventListener("canplaythrough",j,!0);
window.setTimeout(function(){
c.context.removeEventListener("canplaythrough",j,!0);
j("timeout")
},d.timeout)
}this.context.autobuffer=!0;
this.context.preload=!0;
for(f in this.HTML5API)this[f]=this.HTML5API[f];
1<e.channels?!0===d.autoplay?this.context.autoplay=!0:void 0!==d.spritemap[d.autoplay]&&this.play(d.autoplay):1===e.channels&&void 0!==d.spritemap[d.autoplay]&&(this.backgroundMusic=d.spritemap[d.autoplay],this.backgroundMusic.started=Date.now?
Date.now():+new Date,this.play(d.autoplay));
1==e.channels&&!0!==d.canPlayBackground&&(window.addEventListener("pagehide",function(){
null!==c.isPlaying&&(c.pause(),c.__wasAutoPaused=!0)
}),window.addEventListener("pageshow",function(){
c.__wasAutoPaused&&(c.resume(),delete c._wasAutoPaused)
}))
}else if(!0===e.flashaudio){
for(f in this.FLASHAPI)this[f]=this.FLASHAPI[f];
e=["id=jukebox-flashstream-"+this.id,"autoplay="+d.autoplay,"file="+window.encodeURIComponent(this.resource)];
this.__initFlashContext(e);

!0===d.autoplay?this.play(0):d.spritemap[d.autoplay]&&this.play(d.autoplay)
}else throw"Your Browser does not support Flash Audio or HTML5 Audio.";

},__initFlashContext:function(c){
var d,e=this.settings.flashMediaElement,f,j={
flashvars:c.join("&"),quality:"high",bgcolor:"#000000",wmode:"transparent",allowscriptaccess:"always",allowfullscreen:"true"
};
if(navigator.userAgent.match(/MSIE/)){
d=document.createElement("div");
document.getElementsByTagName("body")[0].appendChild(d);
var m=document.createElement("object");

m.id="jukebox-flashstream-"+this.id;
m.setAttribute("type","application/x-shockwave-flash");
m.setAttribute("classid","clsid:d27cdb6e-ae6d-11cf-96b8-444553540000");
m.setAttribute("width","0");
m.setAttribute("height","0");
j.movie=e+"?x="+(Date.now?Date.now():+new Date);
j.flashvars=c.join("&amp;
");
for(f in j)c=document.createElement("param"),c.setAttribute("name",f),c.setAttribute("value",j[f]),m.appendChild(c);
d.outerHTML=m.outerHTML;
this.context=document.getElementById("jukebox-flashstream-"+this.id)
}else{
d=
document.createElement("embed");
d.id="jukebox-flashstream-"+this.id;
d.setAttribute("type","application/x-shockwave-flash");
d.setAttribute("width","100");
d.setAttribute("height","100");
j.play=!1;
j.loop=!1;
j.src=e+"?x="+(Date.now?Date.now():+new Date);
for(f in j)d.setAttribute(f,j[f]);
document.getElementsByTagName("body")[0].appendChild(d);
this.context=d
}
},backgroundHackForiOS:function(){
if(void 0!==this.backgroundMusic){
var c=Date.now?Date.now():+new Date;
void 0===this.backgroundMusic.started?(this.backgroundMusic.started=
c,this.setCurrentTime(this.backgroundMusic.start)):(this.backgroundMusic.lastPointer=(c-this.backgroundMusic.started)/1E3%(this.backgroundMusic.end-this.backgroundMusic.start)+this.backgroundMusic.start,this.play(this.backgroundMusic.lastPointer))
}
},play:function(c,d){
if(null!==this.isPlaying&&!0!==d)void 0!==jukebox.Manager&&jukebox.Manager.addToQueue(c,this.id);
else{
var e=this.settings.spritemap,f;
if(void 0!==e[c])f=e[c].start;
else if("number"===typeof c){
f=c;
for(var j in e)if(f>=e[j].start&&f<=
e[j].end){
c=j;
break
}
}void 0!==f&&"[object Object]"===Object.prototype.toString.call(e[c])&&(this.isPlaying=this.settings.spritemap[c],this.context.play&&this.context.play(),this.wasReady=this.setCurrentTime(f))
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
},resume:function(c){
c="number"===
typeof c?c:this.__lastPosition;
if(null!==c)return this.play(c),this.__lastPosition=null,!0;
this.context.play();
return!1
},HTML5API:{
getVolume:function(){
return this.context.volume||1
},setVolume:function(c){
this.context.volume=c;
return 1E-4>Math.abs(this.context.volume-c)?!0:!1
},getCurrentTime:function(){
return this.context.currentTime||0
},setCurrentTime:function(c){
try{
return this.context.currentTime=c,!0
}catch(d){
return!1
}
}
},FLASHAPI:{
getVolume:function(){
return this.context&&"function"===typeof this.context.getVolume?
this.context.getVolume():1
},setVolume:function(c){
return this.context&&"function"===typeof this.context.setVolume?(this.context.setVolume(c),!0):!1
},getCurrentTime:function(){
return this.context&&"function"===typeof this.context.getCurrentTime?this.context.getCurrentTime():0
},setCurrentTime:function(c){
return this.context&&"function"===typeof this.context.setCurrentTime?this.context.setCurrentTime(c):!1
}
}
};

if(void 0===this.jukebox)throw"jukebox.Manager requires jukebox.Player (Player.js) to run properly.";

jukebox.Manager=function(c){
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
for(var d in this.defaults)this.settings[d]=this.defaults[d];
if("[object Object]"===Object.prototype.toString.call(c))for(var e in c)this.settings[e]=c[e];
this.__detectFeatures();
jukebox.Manager.__initialized=!1===this.settings.useGameLoop?window.setInterval(function(){
jukebox.Manager.loop()
},20):!0
};

jukebox.Manager.prototype={
defaults:{
useFlash:!1,useGameLoop:!1
},__detectFeatures:function(){
var c=window.Audio&&new Audio;
if(c&&c.canPlayType&&!1===this.settings.useFlash){
for(var d=[{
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
e,f,j=0,m=d.length;
j<m;
j++)if(f=d[j].e,d[j].m.length&&"object"===typeof d[j].m)for(var r=0,s=d[j].m.length;
r<s;
r++)if(e=d[j].m[r],""!==c.canPlayType(e)){
this.codecs[f]=e;
break
}else this.codecs[f]||(this.codecs[f]=!1);
this.features.html5audio=!(!this.codecs.mp3&&!this.codecs.ogg&&!this.codecs.webm&&!this.codecs.wav);
this.features.channels=8;
c.volume=0.1337;
this.features.volume=!!(1E-4>Math.abs(c.volume-0.1337));
navigator.userAgent.match(/iPhone|iPod|iPad/i)&&(this.features.channels=1)
}this.features.flashaudio=
!!navigator.mimeTypes["application/x-shockwave-flash"]||!!navigator.plugins["Shockwave Flash"]||!1;
if(window.ActiveXObject)try{
new ActiveXObject("ShockwaveFlash.ShockwaveFlash.10"),this.features.flashaudio=!0
}catch(l){

}!0===this.settings.useFlash&&(this.features.flashaudio=!0);
!0===this.features.flashaudio&&!this.features.html5audio&&(this.codecs.mp3="audio/mp3",this.codecs.mpga="audio/mpeg",this.codecs.mp4="audio/mp4",this.codecs.m4a="audio/mp4",this.codecs["3gp"]="audio/3gpp",this.codecs.amr="audio/amr",
this.features.volume=!0,this.features.channels=1)
},__getPlayerById:function(c){
return this.__players&&void 0!==this.__players[c]?this.__players[c]:null
},__getClone:function(c,d){
for(var e in this.__clones){
var f=this.__clones[e];
if(null===f.isPlaying&&f.origin===c)return f
}if("[object Object]"===Object.prototype.toString.call(d)){
e={

};
for(var j in d)e[j]=d[j];
e.autoplay=!1;
j=new jukebox.Player(e,c);
j.isClone=!0;
j.wasReady=!1;
return this.__clones[j.id]=j
}return null
},loop:function(){
if(0!==this.__playersLength)if(this.__queue.length&&
this.__playersLength<this.features.channels){
var c=this.__queue[0],d=this.__getPlayerById(c.origin);
if(null!==d){
var e=this.__getClone(c.origin,d.settings);
null!==e&&(!0===this.features.volume&&(d=this.__players[c.origin])&&e.setVolume(d.getVolume()),this.add(e),e.play(c.pointer,!0))
}this.__queue.splice(0,1)
}else for(e in this.__queue.length&&1===this.features.channels&&(c=this.__queue[0],d=this.__getPlayerById(c.origin),null!==d&&d.play(c.pointer,!0),this.__queue.splice(0,1)),this.__players)c=this.__players[e],
d=c.getCurrentTime()||0,c.isPlaying&&!1===c.wasReady?c.wasReady=c.setCurrentTime(c.isPlaying.start):c.isPlaying&&!0===c.wasReady?d>c.isPlaying.end&&(!0===c.isPlaying.loop?c.play(c.isPlaying.start,!0):c.stop()):c.isClone&&null===c.isPlaying?this.remove(c):void 0!==c.backgroundMusic&&null===c.isPlaying&&d>c.backgroundMusic.end&&c.backgroundHackForiOS()
},getPlayableResource:function(c){
"[object Array]"!==Object.prototype.toString.call(c)&&(c=[c]);
for(var d=0,e=c.length;
d<e;
d++){
var f=c[d],j=f.match(/\.([^\.]*)$/)[1];

if(j&&this.codecs[j])return f
}return null
},add:function(c){
return c instanceof jukebox.Player&&void 0===this.__players[c.id]?(this.__playersLength++,this.__players[c.id]=c,!0):!1
},remove:function(c){
return c instanceof jukebox.Player&&void 0!==this.__players[c.id]?(this.__playersLength--,delete this.__players[c.id],!0):!1
},addToQueue:function(c,d){
return("string"===typeof c||"number"===typeof c)&&void 0!==this.__players[d]?(this.__queue.push({
pointer:c,origin:d
}),!0):!1
}
};

(function(){
var c=function(){
this.init()
};
c.prototype={
init:function(){
var c=this||d;
c._codecs={

};
c._howls=[];
c._muted=!1;
c._volume=1;
c._canPlayEvent="canplaythrough";
c._navigator="undefined"!==typeof window&&window.navigator?window.navigator:null;
c.masterGain=null;
c.noAudio=!1;
c.usingWebAudio=!0;
c.autoSuspend=!0;
c.ctx=null;
c.mobileAutoEnable=!0;
c._setup();
return c
},volume:function(c){
var e=this||d;
c=parseFloat(c);
e.ctx||s();
if("undefined"!==typeof c&&0<=c&&1>=c){
e._volume=c;
if(e._muted)return e;

e.usingWebAudio&&(e.masterGain.gain.value=c);
for(var f=0;
f<e._howls.length;
f++)if(!e._howls[f]._webAudio)for(var j=e._howls[f]._getSoundIds(),m=0;
m<j.length;
m++){
var r=e._howls[f]._soundById(j[m]);
r&&r._node&&(r._node.volume=r._volume*c)
}return e
}return e._volume
},mute:function(c){
var e=this||d;
e.ctx||s();
e._muted=c;
e.usingWebAudio&&(e.masterGain.gain.value=c?0:e._volume);
for(var f=0;
f<e._howls.length;
f++)if(!e._howls[f]._webAudio)for(var j=e._howls[f]._getSoundIds(),m=0;
m<j.length;
m++){
var r=e._howls[f]._soundById(j[m]);

r&&r._node&&(r._node.muted=c?!0:r._muted)
}return e
},unload:function(){
for(var c=this||d,e=c._howls.length-1;
0<=e;
e--)c._howls[e].unload();
c.usingWebAudio&&c.ctx&&"undefined"!==typeof c.ctx.close&&(c.ctx.close(),c.ctx=null,s());
return c
},codecs:function(c){
return(this||d)._codecs[c.replace(/^x-/,"")]
},_setup:function(){
var c=this||d;
c.state=c.ctx?c.ctx.state||"running":"running";
c._autoSuspend();
if(!c.usingWebAudio)if("undefined"!==typeof Audio)try{
var e=new Audio;
"undefined"===typeof e.oncanplaythrough&&
(c._canPlayEvent="canplay")
}catch(f){
c.noAudio=!0
}else c.noAudio=!0;
try{
e=new Audio,e.muted&&(c.noAudio=!0)
}catch(j){

}c.noAudio||c._setupCodecs();
return c
},_setupCodecs:function(){
var c=this||d,e=null;
try{
e="undefined"!==typeof Audio?new Audio:null
}catch(f){
return c
}if(!e||"function"!==typeof e.canPlayType)return c;
var j=e.canPlayType("audio/mpeg;
").replace(/^no$/,""),m=c._navigator&&c._navigator.userAgent.match(/OPR\/([0-6].)/g),m=m&&33>parseInt(m[0].split("/")[1],10);
c._codecs={
mp3:!(m||!j&&!e.canPlayType("audio/mp3;
").replace(/^no$/,
"")),mpeg:!!j,opus:!!e.canPlayType('audio/ogg;
 codecs="opus"').replace(/^no$/,""),ogg:!!e.canPlayType('audio/ogg;
 codecs="vorbis"').replace(/^no$/,""),oga:!!e.canPlayType('audio/ogg;
 codecs="vorbis"').replace(/^no$/,""),wav:!!e.canPlayType('audio/wav;
 codecs="1"').replace(/^no$/,""),aac:!!e.canPlayType("audio/aac;
").replace(/^no$/,""),caf:!!e.canPlayType("audio/x-caf;
").replace(/^no$/,""),m4a:!!(e.canPlayType("audio/x-m4a;
")||e.canPlayType("audio/m4a;
")||e.canPlayType("audio/aac;
")).replace(/^no$/,
""),mp4:!!(e.canPlayType("audio/x-mp4;
")||e.canPlayType("audio/mp4;
")||e.canPlayType("audio/aac;
")).replace(/^no$/,""),weba:!!e.canPlayType('audio/webm;
 codecs="vorbis"').replace(/^no$/,""),webm:!!e.canPlayType('audio/webm;
 codecs="vorbis"').replace(/^no$/,""),dolby:!!e.canPlayType('audio/mp4;
 codecs="ec-3"').replace(/^no$/,""),flac:!!(e.canPlayType("audio/x-flac;
")||e.canPlayType("audio/flac;
")).replace(/^no$/,"")
};
return c
},_enableMobileAudio:function(){
var c=this||d,e=/iPhone|iPad|iPod|Android|BlackBerry|BB10|Silk|Mobi/i.test(c._navigator&&
c._navigator.userAgent),f=!!("ontouchend"in window||c._navigator&&0<c._navigator.maxTouchPoints||c._navigator&&0<c._navigator.msMaxTouchPoints);
if(!c._mobileEnabled&&c.ctx&&(e||f)){
c._mobileEnabled=!1;
!c._mobileUnloaded&&44100!==c.ctx.sampleRate&&(c._mobileUnloaded=!0,c.unload());
c._scratchBuffer=c.ctx.createBuffer(1,1,22050);
var j=function(){
var d=c.ctx.createBufferSource();
d.buffer=c._scratchBuffer;
d.connect(c.ctx.destination);
"undefined"===typeof d.start?d.noteOn(0):d.start(0);
d.onended=function(){
d.disconnect(0);

c._mobileEnabled=!0;
c.mobileAutoEnable=!1;
document.removeEventListener("touchend",j,!0)
}
};
document.addEventListener("touchend",j,!0);
return c
}
},_autoSuspend:function(){
var c=this;
if(c.autoSuspend&&c.ctx&&"undefined"!==typeof c.ctx.suspend&&d.usingWebAudio){
for(var e=0;
e<c._howls.length;
e++)if(c._howls[e]._webAudio)for(var f=0;
f<c._howls[e]._sounds.length;
f++)if(!c._howls[e]._sounds[f]._paused)return c;
c._suspendTimer&&clearTimeout(c._suspendTimer);
c._suspendTimer=setTimeout(function(){
c.autoSuspend&&
(c._suspendTimer=null,c.state="suspending",c.ctx.suspend().then(function(){
c.state="suspended";
c._resumeAfterSuspend&&(delete c._resumeAfterSuspend,c._autoResume())
}))
},3E4);
return c
}
},_autoResume:function(){
var c=this;
if(c.ctx&&"undefined"!==typeof c.ctx.resume&&d.usingWebAudio)return"running"===c.state&&c._suspendTimer?(clearTimeout(c._suspendTimer),c._suspendTimer=null):"suspended"===c.state?(c.state="resuming",c.ctx.resume().then(function(){
c.state="running";
for(var d=0;
d<c._howls.length;
d++)c._howls[d]._emit("resume")
}),
c._suspendTimer&&(clearTimeout(c._suspendTimer),c._suspendTimer=null)):"suspending"===c.state&&(c._resumeAfterSuspend=!0),c
}
};
var d=new c,e=function(c){
!c.src||0===c.src.length?console.error("An array of source files must be passed with any new Howl."):this.init(c)
};
e.prototype={
init:function(c){
var e=this;
d.ctx||s();
e._autoplay=c.autoplay||!1;
e._format="string"!==typeof c.format?c.format:[c.format];
e._html5=c.html5||!1;
e._muted=c.mute||!1;
e._loop=c.loop||!1;
e._pool=c.pool||5;
e._preload="boolean"===
typeof c.preload?c.preload:!0;
e._rate=c.rate||1;
e._sprite=c.sprite||{

};
e._src="string"!==typeof c.src?c.src:[c.src];
e._volume=void 0!==c.volume?c.volume:1;
e._duration=0;
e._state="unloaded";
e._sounds=[];
e._endTimers={

};
e._queue=[];
e._onend=c.onend?[{
fn:c.onend
}]:[];
e._onfade=c.onfade?[{
fn:c.onfade
}]:[];
e._onload=c.onload?[{
fn:c.onload
}]:[];
e._onloaderror=c.onloaderror?[{
fn:c.onloaderror
}]:[];
e._onpause=c.onpause?[{
fn:c.onpause
}]:[];
e._onplay=c.onplay?[{
fn:c.onplay
}]:[];
e._onstop=c.onstop?[{
fn:c.onstop
}]:
[];
e._onmute=c.onmute?[{
fn:c.onmute
}]:[];
e._onvolume=c.onvolume?[{
fn:c.onvolume
}]:[];
e._onrate=c.onrate?[{
fn:c.onrate
}]:[];
e._onseek=c.onseek?[{
fn:c.onseek
}]:[];
e._onresume=[];
e._webAudio=d.usingWebAudio&&!e._html5;
"undefined"!==typeof d.ctx&&d.ctx&&d.mobileAutoEnable&&d._enableMobileAudio();
d._howls.push(e);
e._autoplay&&e._queue.push({
event:"play",action:function(){
e.play()
}
});
e._preload&&e.load();
return e
},load:function(){
var c=null;
if(d.noAudio)this._emit("loaderror",null,"No audio support.");

else{
"string"===typeof this._src&&(this._src=[this._src]);
for(var e=0;
e<this._src.length;
e++){
var q,t;
if(this._format&&this._format[e])q=this._format[e];
else{
t=this._src[e];
if("string"!==typeof t){
this._emit("loaderror",null,"Non-string found in selected audio sources - ignoring.");
continue
}(q=/^data:audio\/([^;
,]+);
/i.exec(t))||(q=/\.([^.]+)$/.exec(t.split("?",1)[0]));
q&&(q=q[1].toLowerCase())
}if(d.codecs(q)){
c=this._src[e];
break
}
}if(c){
this._src=c;
this._state="loading";
"https:"===window.location.protocol&&
"http:"===c.slice(0,5)&&(this._html5=!0,this._webAudio=!1);
new f(this);
if(this._webAudio){
var s=this,C=s._src;
if(j[C])s._duration=j[C].duration,r(s);
else if(/^data:[^;
]+;
base64,/.test(C)){
c=atob(C.split(",")[1]);
e=new Uint8Array(c.length);
for(q=0;
q<c.length;
++q)e[q]=c.charCodeAt(q);
m(e.buffer,s)
}else{
var E=new XMLHttpRequest;
E.open("GET",C,!0);
E.responseType="arraybuffer";
E.onload=function(){
var c=(E.status+"")[0];
"0"!==c&&"2"!==c&&"3"!==c?s._emit("loaderror",null,"Failed loading audio file with status: "+
E.status+"."):m(E.response,s)
};
E.onerror=function(){
s._webAudio&&(s._html5=!0,s._webAudio=!1,s._sounds=[],delete j[C],s.load())
};
try{
E.send()
}catch(G){
E.onerror()
}
}
}return this
}this._emit("loaderror",null,"No codec support for selected audio sources.")
}
},play:function(c,e){
var f=this,j=null;
if("number"===typeof c)j=c,c=null;
else{
if("string"===typeof c&&"loaded"===f._state&&!f._sprite[c])return null;
if("undefined"===typeof c){
c="__default";
for(var m=0,s=0;
s<f._sounds.length;
s++)f._sounds[s]._paused&&
!f._sounds[s]._ended&&(m++,j=f._sounds[s]._id);
1===m?c=null:j=null
}
}var r=j?f._soundById(j):f._inactiveSound();
if(!r)return null;
j&&!c&&(c=r._sprite||"__default");
if("loaded"!==f._state&&!f._sprite[c])return f._queue.push({
event:"play",action:function(){
f.play(f._soundById(r._id)?r._id:void 0)
}
}),r._id;
if(j&&!r._paused)return e||setTimeout(function(){
f._emit("play",r._id)
},0),r._id;
f._webAudio&&d._autoResume();
var G=Math.max(0,0<r._seek?r._seek:f._sprite[c][0]/1E3),J=Math.max(0,(f._sprite[c][0]+f._sprite[c][1])/
1E3-G),F=1E3*J/Math.abs(r._rate);
r._paused=!1;
r._ended=!1;
r._sprite=c;
r._seek=G;
r._start=f._sprite[c][0]/1E3;
r._stop=(f._sprite[c][0]+f._sprite[c][1])/1E3;
r._loop=!(!r._loop&&!f._sprite[c][2]);
var H=r._node;
if(f._webAudio)j=function(){
f._refreshBuffer(r);
H.gain.setValueAtTime(r._muted||f._muted?0:r._volume,d.ctx.currentTime);
r._playStart=d.ctx.currentTime;
"undefined"===typeof H.bufferSource.start?r._loop?H.bufferSource.noteGrainOn(0,G,86400):H.bufferSource.noteGrainOn(0,G,J):r._loop?H.bufferSource.start(0,
G,86400):H.bufferSource.start(0,G,J);
Infinity!==F&&(f._endTimers[r._id]=setTimeout(f._ended.bind(f,r),F));
e||setTimeout(function(){
f._emit("play",r._id)
},0)
},m="running"===d.state,"loaded"===f._state&&m?j():(f.once(m?"load":"resume",j,m?r._id:null),f._clearTimer(r._id));
else{
var ca=function(){
H.currentTime=G;
H.muted=r._muted||f._muted||d._muted||H.muted;
H.volume=r._volume*d.volume();
H.playbackRate=r._rate;
setTimeout(function(){
H.play();
Infinity!==F&&(f._endTimers[r._id]=setTimeout(f._ended.bind(f,
r),F));
e||f._emit("play",r._id)
},0)
},j="loaded"===f._state&&(window&&window.ejecta||!H.readyState&&d._navigator.isCocoonJS);
if(4===H.readyState||j)ca();
else{
var ga=function(){
ca();
H.removeEventListener(d._canPlayEvent,ga,!1)
};
H.addEventListener(d._canPlayEvent,ga,!1);
f._clearTimer(r._id)
}
}return r._id
},pause:function(c,d){
var e=this;
if("loaded"!==e._state)return e._queue.push({
event:"pause",action:function(){
e.pause(c)
}
}),e;
for(var f=e._getSoundIds(c),j=0;
j<f.length;
j++){
e._clearTimer(f[j]);
var m=
e._soundById(f[j]);
if(m&&!m._paused&&(m._seek=e.seek(f[j]),m._rateSeek=0,m._paused=!0,e._stopFade(f[j]),m._node))if(e._webAudio){
if(!m._node.bufferSource)break;
"undefined"===typeof m._node.bufferSource.stop?m._node.bufferSource.noteOff(0):m._node.bufferSource.stop(0);
e._cleanBuffer(m._node)
}else(!isNaN(m._node.duration)||Infinity===m._node.duration)&&m._node.pause();
d||e._emit("pause",m?m._id:null)
}return e
},stop:function(c,d){
var e=this;
if("loaded"!==e._state)return e._queue.push({
event:"stop",action:function(){
e.stop(c)
}
}),
e;
for(var f=e._getSoundIds(c),j=0;
j<f.length;
j++){
e._clearTimer(f[j]);
var m=e._soundById(f[j]);
if(m&&(m._seek=m._start||0,m._rateSeek=0,m._paused=!0,m._ended=!0,e._stopFade(f[j]),m._node))if(e._webAudio){
if(!m._node.bufferSource){
d||e._emit("stop",m._id);
break
}"undefined"===typeof m._node.bufferSource.stop?m._node.bufferSource.noteOff(0):m._node.bufferSource.stop(0);
e._cleanBuffer(m._node)
}else if(!isNaN(m._node.duration)||Infinity===m._node.duration)m._node.currentTime=m._start||0,m._node.pause();

m&&!d&&e._emit("stop",m._id)
}return e
},mute:function(c,e){
var f=this;
if("loaded"!==f._state)return f._queue.push({
event:"mute",action:function(){
f.mute(c,e)
}
}),f;
if("undefined"===typeof e)if("boolean"===typeof c)f._muted=c;
else return f._muted;
for(var j=f._getSoundIds(e),m=0;
m<j.length;
m++){
var s=f._soundById(j[m]);
s&&(s._muted=c,f._webAudio&&s._node?s._node.gain.setValueAtTime(c?0:s._volume,d.ctx.currentTime):s._node&&(s._node.muted=d._muted?!0:c),f._emit("mute",s._id))
}return f
},volume:function(){
var c=
this,e=arguments,f,j;
if(0===e.length)return c._volume;
1===e.length||2===e.length&&"undefined"===typeof e[1]?0<=c._getSoundIds().indexOf(e[0])?j=parseInt(e[0],10):f=parseFloat(e[0]):2<=e.length&&(f=parseFloat(e[0]),j=parseInt(e[1],10));
var m;
if("undefined"!==typeof f&&0<=f&&1>=f){
if("loaded"!==c._state)return c._queue.push({
event:"volume",action:function(){
c.volume.apply(c,e)
}
}),c;
"undefined"===typeof j&&(c._volume=f);
j=c._getSoundIds(j);
for(var s=0;
s<j.length;
s++)if(m=c._soundById(j[s]))m._volume=
f,e[2]||c._stopFade(j[s]),c._webAudio&&m._node&&!m._muted?m._node.gain.setValueAtTime(f,d.ctx.currentTime):m._node&&!m._muted&&(m._node.volume=f*d.volume()),c._emit("volume",m._id)
}else return(m=j?c._soundById(j):c._sounds[0])?m._volume:0;
return c
},fade:function(c,e,f,j){
var m=this,s=Math.abs(c-e),r=c>e?"out":"in",G=s/0.01,s=0<G?f/G:f;
4>s&&(G=Math.ceil(G/(4/s)),s=4);
if("loaded"!==m._state)return m._queue.push({
event:"fade",action:function(){
m.fade(c,e,f,j)
}
}),m;
m.volume(c,j);
for(var J=m._getSoundIds(j),
F=0;
F<J.length;
F++){
var H=m._soundById(J[F]);
if(H){
j||m._stopFade(J[F]);
if(m._webAudio&&!H._muted){
var ca=d.ctx.currentTime,ga=ca+f/1E3;
H._volume=c;
H._node.gain.setValueAtTime(c,ca);
H._node.gain.linearRampToValueAtTime(e,ga)
}var K=c;
H._interval=setInterval(function(c,d){
0<G&&(K+="in"===r?0.01:-0.01);
K=Math.max(0,K);
K=Math.min(1,K);
K=Math.round(100*K)/100;
m._webAudio?("undefined"===typeof j&&(m._volume=K),d._volume=K):m.volume(K,c,!0);
K===e&&(clearInterval(d._interval),d._interval=null,m.volume(K,
c),m._emit("fade",c))
}.bind(m,J[F],H),s)
}
}return m
},_stopFade:function(c){
var e=this._soundById(c);
e&&e._interval&&(this._webAudio&&e._node.gain.cancelScheduledValues(d.ctx.currentTime),clearInterval(e._interval),e._interval=null,this._emit("fade",c));
return this
},loop:function(){
var c=arguments,d,e;
if(0===c.length)return this._loop;
if(1===c.length)if("boolean"===typeof c[0])this._loop=d=c[0];
else return(c=this._soundById(parseInt(c[0],10)))?c._loop:!1;
else 2===c.length&&(d=c[0],e=parseInt(c[1],10));

e=this._getSoundIds(e);
for(var f=0;
f<e.length;
f++)if(c=this._soundById(e[f]))if(c._loop=d,this._webAudio&&c._node&&c._node.bufferSource&&(c._node.bufferSource.loop=d))c._node.bufferSource.loopStart=c._start||0,c._node.bufferSource.loopEnd=c._stop;
return this
},rate:function(){
var c=this,e=arguments,f,j;
0===e.length?j=c._sounds[0]._id:1===e.length?0<=c._getSoundIds().indexOf(e[0])?j=parseInt(e[0],10):f=parseFloat(e[0]):2===e.length&&(f=parseFloat(e[0]),j=parseInt(e[1],10));
var m;
if("number"===typeof f){
if("loaded"!==
c._state)return c._queue.push({
event:"rate",action:function(){
c.rate.apply(c,e)
}
}),c;
"undefined"===typeof j&&(c._rate=f);
j=c._getSoundIds(j);
for(var s=0;
s<j.length;
s++)if(m=c._soundById(j[s])){
m._rateSeek=c.seek(j[s]);
m._playStart=c._webAudio?d.ctx.currentTime:m._playStart;
m._rate=f;
c._webAudio&&m._node&&m._node.bufferSource?m._node.bufferSource.playbackRate.value=f:m._node&&(m._node.playbackRate=f);
var r=c.seek(j[s]),r=1E3*((c._sprite[m._sprite][0]+c._sprite[m._sprite][1])/1E3-r)/Math.abs(m._rate);

if(c._endTimers[j[s]]||!m._paused)c._clearTimer(j[s]),c._endTimers[j[s]]=setTimeout(c._ended.bind(c,m),r);
c._emit("rate",m._id)
}
}else return(m=c._soundById(j))?m._rate:c._rate;
return c
},seek:function(){
var c=this,e=arguments,f,j;
0===e.length?j=c._sounds[0]._id:1===e.length?0<=c._getSoundIds().indexOf(e[0])?j=parseInt(e[0],10):(j=c._sounds[0]._id,f=parseFloat(e[0])):2===e.length&&(f=parseFloat(e[0]),j=parseInt(e[1],10));
if("undefined"===typeof j)return c;
if("loaded"!==c._state)return c._queue.push({
event:"seek",
action:function(){
c.seek.apply(c,e)
}
}),c;
var m=c._soundById(j);
if(m)if("number"===typeof f&&0<=f){
var s=c.playing(j);
s&&c.pause(j,!0);
m._seek=f;
m._ended=!1;
c._clearTimer(j);
s&&c.play(j,!0);
!c._webAudio&&m._node&&(m._node.currentTime=f);
c._emit("seek",j)
}else return c._webAudio?(f=c.playing(j)?d.ctx.currentTime-m._playStart:0,m._seek+((m._rateSeek?m._rateSeek-m._seek:0)+f*Math.abs(m._rate))):m._node.currentTime;
return c
},playing:function(c){
if("number"===typeof c)return(c=this._soundById(c))?!c._paused:
!1;
for(c=0;
c<this._sounds.length;
c++)if(!this._sounds[c]._paused)return!0;
return!1
},duration:function(c){
var d=this._duration;
(c=this._soundById(c))&&(d=this._sprite[c._sprite][1]/1E3);
return d
},state:function(){
return this._state
},unload:function(){
for(var c=this._sounds,e=0;
e<c.length;
e++){
c[e]._paused||(this.stop(c[e]._id),this._emit("end",c[e]._id));
this._webAudio||(c[e]._node.src="data:audio/wav;
base64,UklGRiQAAABXQVZFZm10IBAAAAABAAEARKwAAIhYAQACABAAZGF0YQAAAAA=",c[e]._node.removeEventListener("error",
c[e]._errorFn,!1),c[e]._node.removeEventListener(d._canPlayEvent,c[e]._loadFn,!1));
delete c[e]._node;
this._clearTimer(c[e]._id);
var f=d._howls.indexOf(this);
0<=f&&d._howls.splice(f,1)
}c=!0;
for(e=0;
e<d._howls.length;
e++)if(d._howls[e]._src===this._src){
c=!1;
break
}j&&c&&delete j[this._src];
d.noAudio=!1;
this._state="unloaded";
this._sounds=[];
return null
},on:function(c,d,e,f){
c=this["_on"+c];
"function"===typeof d&&c.push(f?{
id:e,fn:d,once:f
}:{
id:e,fn:d
});
return this
},off:function(c,d,e){
var f=this["_on"+
c],j=0;
if(d)for(j=0;
j<f.length;
j++){
if(d===f[j].fn&&e===f[j].id){
f.splice(j,1);
break
}
}else if(c)this["_on"+c]=[];
else{
c=Object.keys(this);
for(j=0;
j<c.length;
j++)0===c[j].indexOf("_on")&&Array.isArray(this[c[j]])&&(this[c[j]]=[])
}return this
},once:function(c,d,e){
this.on(c,d,e,1);
return this
},_emit:function(c,d,e){
for(var f=this["_on"+c],j=f.length-1;
0<=j;
j--)if(!f[j].id||f[j].id===d||"load"===c)setTimeout(function(c){
c.call(this,d,e)
}.bind(this,f[j].fn),0),f[j].once&&this.off(c,f[j].fn,f[j].id);
return this
},
_loadQueue:function(){
var c=this;
if(0<c._queue.length){
var d=c._queue[0];
c.once(d.event,function(){
c._queue.shift();
c._loadQueue()
});
d.action()
}return c
},_ended:function(c){
var e=c._sprite,e=!(!c._loop&&!this._sprite[e][2]);
this._emit("end",c._id);
!this._webAudio&&e&&this.stop(c._id,!0).play(c._id);
if(this._webAudio&&e){
this._emit("play",c._id);
c._seek=c._start||0;
c._rateSeek=0;
c._playStart=d.ctx.currentTime;
var f=1E3*(c._stop-c._start)/Math.abs(c._rate);
this._endTimers[c._id]=setTimeout(this._ended.bind(this,
c),f)
}this._webAudio&&!e&&(c._paused=!0,c._ended=!0,c._seek=c._start||0,c._rateSeek=0,this._clearTimer(c._id),this._cleanBuffer(c._node),d._autoSuspend());
!this._webAudio&&!e&&this.stop(c._id);
return this
},_clearTimer:function(c){
this._endTimers[c]&&(clearTimeout(this._endTimers[c]),delete this._endTimers[c]);
return this
},_soundById:function(c){
for(var d=0;
d<this._sounds.length;
d++)if(c===this._sounds[d]._id)return this._sounds[d];
return null
},_inactiveSound:function(){
this._drain();
for(var c=0;
c<
this._sounds.length;
c++)if(this._sounds[c]._ended)return this._sounds[c].reset();
return new f(this)
},_drain:function(){
var c=this._pool,d=0,e=0;
if(!(this._sounds.length<c)){
for(e=0;
e<this._sounds.length;
e++)this._sounds[e]._ended&&d++;
for(e=this._sounds.length-1;
0<=e&&!(d<=c);
e--)this._sounds[e]._ended&&(this._webAudio&&this._sounds[e]._node&&this._sounds[e]._node.disconnect(0),this._sounds.splice(e,1),d--)
}
},_getSoundIds:function(c){
if("undefined"===typeof c){
c=[];
for(var d=0;
d<this._sounds.length;
d++)c.push(this._sounds[d]._id);

return c
}return[c]
},_refreshBuffer:function(c){
c._node.bufferSource=d.ctx.createBufferSource();
c._node.bufferSource.buffer=j[this._src];
c._panner?c._node.bufferSource.connect(c._panner):c._node.bufferSource.connect(c._node);
if(c._node.bufferSource.loop=c._loop)c._node.bufferSource.loopStart=c._start||0,c._node.bufferSource.loopEnd=c._stop;
c._node.bufferSource.playbackRate.value=c._rate;
return this
},_cleanBuffer:function(c){
if(this._scratchBuffer){
c.bufferSource.onended=null;
c.bufferSource.disconnect(0);

try{
c.bufferSource.buffer=this._scratchBuffer
}catch(d){

}
}c.bufferSource=null;
return this
}
};
var f=function(c){
this._parent=c;
this.init()
};
f.prototype={
init:function(){
var c=this._parent;
this._muted=c._muted;
this._loop=c._loop;
this._volume=c._volume;
this._muted=c._muted;
this._rate=c._rate;
this._seek=0;
this._ended=this._paused=!0;
this._sprite="__default";
this._id=Math.round(Date.now()*Math.random());
c._sounds.push(this);
this.create();
return this
},create:function(){
var c=this._parent,e=d._muted||this._muted||
this._parent._muted?0:this._volume;
c._webAudio?(this._node="undefined"===typeof d.ctx.createGain?d.ctx.createGainNode():d.ctx.createGain(),this._node.gain.setValueAtTime(e,d.ctx.currentTime),this._node.paused=!0,this._node.connect(d.masterGain)):(this._node=new Audio,this._errorFn=this._errorListener.bind(this),this._node.addEventListener("error",this._errorFn,!1),this._loadFn=this._loadListener.bind(this),this._node.addEventListener(d._canPlayEvent,this._loadFn,!1),this._node.src=c._src,this._node.preload=
"auto",this._node.volume=e*d.volume(),this._node.load());
return this
},reset:function(){
var c=this._parent;
this._muted=c._muted;
this._loop=c._loop;
this._volume=c._volume;
this._muted=c._muted;
this._rate=c._rate;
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
var c=this._parent;
c._duration=Math.ceil(10*this._node.duration)/10;
0===Object.keys(c._sprite).length&&(c._sprite={
__default:[0,1E3*c._duration]
});
"loaded"!==c._state&&(c._state="loaded",c._emit("load"),c._loadQueue());
this._node.removeEventListener(d._canPlayEvent,this._loadFn,!1)
}
};
var j={

},m=function(c,e){
d.ctx.decodeAudioData(c,function(c){
c&&0<e._sounds.length&&(j[e._src]=c,r(e,c))
},function(){
e._emit("loaderror",null,"Decoding audio data failed.")
})
},r=function(c,
d){
d&&!c._duration&&(c._duration=d.duration);
0===Object.keys(c._sprite).length&&(c._sprite={
__default:[0,1E3*c._duration]
});
"loaded"!==c._state&&(c._state="loaded",c._emit("load"),c._loadQueue())
},s=function(){
try{
"undefined"!==typeof AudioContext?d.ctx=new AudioContext:"undefined"!==typeof webkitAudioContext?d.ctx=new webkitAudioContext:d.usingWebAudio=!1
}catch(c){
d.usingWebAudio=!1
}var e=/iP(hone|od|ad)/.test(d._navigator&&d._navigator.platform),f=d._navigator&&d._navigator.appVersion.match(/OS (\d+)_(\d+)_?(\d+)?/),
f=f?parseInt(f[1],10):null;
if(e&&f&&9>f&&(e=/safari/.test(d._navigator&&d._navigator.userAgent.toLowerCase()),d._navigator&&d._navigator.standalone&&!e||d._navigator&&!d._navigator.standalone&&!e))d.usingWebAudio=!1;
d.usingWebAudio&&(d.masterGain="undefined"===typeof d.ctx.createGain?d.ctx.createGainNode():d.ctx.createGain(),d.masterGain.gain.value=1,d.masterGain.connect(d.ctx.destination));
d._setup()
};
"function"===typeof define&&define.amd&&define([],function(){
return{
Howler:d,Howl:e
}
});
"undefined"!==
typeof exports&&(exports.Howler=d,exports.Howl=e);
"undefined"!==typeof window?(window.HowlerGlobal=c,window.Howler=d,window.Howl=e,window.Sound=f):"undefined"!==typeof global&&(global.HowlerGlobal=c,global.Howler=d,global.Howl=e,global.Sound=f)
})();

(function(){
HowlerGlobal.prototype._pos=[0,0,0];
HowlerGlobal.prototype._orientation=[0,0,-1,0,1,0];
HowlerGlobal.prototype.stereo=function(c){
if(!this.ctx||!this.ctx.listener)return this;
for(var d=this._howls.length-1;
0<=d;
d--)this._howls[d].stereo(c);
return this
};
HowlerGlobal.prototype.pos=function(c,d,e){
if(!this.ctx||!this.ctx.listener)return this;
d="number"!==typeof d?this._pos[1]:d;
e="number"!==typeof e?this._pos[2]:e;
if("number"===typeof c)this._pos=[c,d,e],this.ctx.listener.setPosition(this._pos[0],
this._pos[1],this._pos[2]);
else return this._pos;
return this
};
HowlerGlobal.prototype.orientation=function(c,d,e,f,l,p){
if(!this.ctx||!this.ctx.listener)return this;
var q=this._orientation;
d="number"!==typeof d?q[1]:d;
e="number"!==typeof e?q[2]:e;
f="number"!==typeof f?q[3]:f;
l="number"!==typeof l?q[4]:l;
p="number"!==typeof p?q[5]:p;
if("number"===typeof c)this._orientation=[c,d,e,f,l,p],this.ctx.listener.setOrientation(c,d,e,f,l,p);
else return q;
return this
};
var c=Howl.prototype.init;
Howl.prototype.init=
function(d){
this._orientation=d.orientation||[1,0,0];
this._stereo=d.stereo||null;
this._pos=d.pos||null;
this._pannerAttr={
coneInnerAngle:"undefined"!==typeof d.coneInnerAngle?d.coneInnerAngle:360,coneOuterAngle:"undefined"!==typeof d.coneOuterAngle?d.coneOuterAngle:360,coneOuterGain:"undefined"!==typeof d.coneOuterGain?d.coneOuterGain:0,distanceModel:"undefined"!==typeof d.distanceModel?d.distanceModel:"inverse",maxDistance:"undefined"!==typeof d.maxDistance?d.maxDistance:1E4,panningModel:"undefined"!==
typeof d.panningModel?d.panningModel:"HRTF",refDistance:"undefined"!==typeof d.refDistance?d.refDistance:1,rolloffFactor:"undefined"!==typeof d.rolloffFactor?d.rolloffFactor:1
};
this._onstereo=d.onstereo?[{
fn:d.onstereo
}]:[];
this._onpos=d.onpos?[{
fn:d.onpos
}]:[];
this._onorientation=d.onorientation?[{
fn:d.onorientation
}]:[];
return c.call(this,d)
};
Howl.prototype.stereo=function(c,d){
var e=this;
if(!e._webAudio)return e;
if("loaded"!==e._state)return e._queue.push({
event:"stereo",action:function(){
e.stereo(c,
d)
}
}),e;
var s="undefined"===typeof Howler.ctx.createStereoPanner?"spatial":"stereo";
if("undefined"===typeof d)if("number"===typeof c)e._stereo=c,e._pos=[c,0,0];
else return e._stereo;
for(var l=e._getSoundIds(d),p=0;
p<l.length;
p++){
var q=e._soundById(l[p]);
if(q)if("number"===typeof c)q._stereo=c,q._pos=[c,0,0],q._node&&(q._pannerAttr.panningModel="equalpower",(!q._panner||!q._panner.pan)&&f(q,s),"spatial"===s?q._panner.setPosition(c,0,0):q._panner.pan.value=c),e._emit("stereo",q._id);
else return q._stereo
}return e
};

Howl.prototype.pos=function(c,d,e,s){
var l=this;
if(!l._webAudio)return l;
if("loaded"!==l._state)return l._queue.push({
event:"pos",action:function(){
l.pos(c,d,e,s)
}
}),l;
d="number"!==typeof d?0:d;
e="number"!==typeof e?-0.5:e;
if("undefined"===typeof s)if("number"===typeof c)l._pos=[c,d,e];
else return l._pos;
for(var p=l._getSoundIds(s),q=0;
q<p.length;
q++){
var t=l._soundById(p[q]);
if(t)if("number"===typeof c)t._pos=[c,d,e],t._node&&((!t._panner||t._panner.pan)&&f(t,"spatial"),t._panner.setPosition(c,d,
e)),l._emit("pos",t._id);
else return t._pos
}return l
};
Howl.prototype.orientation=function(c,d,e,s){
var l=this;
if(!l._webAudio)return l;
if("loaded"!==l._state)return l._queue.push({
event:"orientation",action:function(){
l.orientation(c,d,e,s)
}
}),l;
d="number"!==typeof d?l._orientation[1]:d;
e="number"!==typeof e?l._orientation[2]:e;
if("undefined"===typeof s)if("number"===typeof c)l._orientation=[c,d,e];
else return l._orientation;
for(var p=l._getSoundIds(s),q=0;
q<p.length;
q++){
var t=l._soundById(p[q]);

if(t)if("number"===typeof c)t._orientation=[c,d,e],t._node&&(t._panner||(t._pos||(t._pos=l._pos||[0,0,-0.5]),f(t,"spatial")),t._panner.setOrientation(c,d,e)),l._emit("orientation",t._id);
else return t._orientation
}return l
};
Howl.prototype.pannerAttr=function(){
var c=arguments,d,e;
if(!this._webAudio)return this;
if(0===c.length)return this._pannerAttr;
if(1===c.length)if("object"===typeof c[0])d=c[0],"undefined"===typeof e&&(this._pannerAttr={
coneInnerAngle:"undefined"!==typeof d.coneInnerAngle?d.coneInnerAngle:
this._coneInnerAngle,coneOuterAngle:"undefined"!==typeof d.coneOuterAngle?d.coneOuterAngle:this._coneOuterAngle,coneOuterGain:"undefined"!==typeof d.coneOuterGain?d.coneOuterGain:this._coneOuterGain,distanceModel:"undefined"!==typeof d.distanceModel?d.distanceModel:this._distanceModel,maxDistance:"undefined"!==typeof d.maxDistance?d.maxDistance:this._maxDistance,panningModel:"undefined"!==typeof d.panningModel?d.panningModel:this._panningModel,refDistance:"undefined"!==typeof d.refDistance?d.refDistance:
this._refDistance,rolloffFactor:"undefined"!==typeof d.rolloffFactor?d.rolloffFactor:this._rolloffFactor
});
else return(c=this._soundById(parseInt(c[0],10)))?c._pannerAttr:this._pannerAttr;
else 2===c.length&&(d=c[0],e=parseInt(c[1],10));
e=this._getSoundIds(e);
for(var s=0;
s<e.length;
s++)if(c=this._soundById(e[s])){
var l=c._pannerAttr,l={
coneInnerAngle:"undefined"!==typeof d.coneInnerAngle?d.coneInnerAngle:l.coneInnerAngle,coneOuterAngle:"undefined"!==typeof d.coneOuterAngle?d.coneOuterAngle:l.coneOuterAngle,
coneOuterGain:"undefined"!==typeof d.coneOuterGain?d.coneOuterGain:l.coneOuterGain,distanceModel:"undefined"!==typeof d.distanceModel?d.distanceModel:l.distanceModel,maxDistance:"undefined"!==typeof d.maxDistance?d.maxDistance:l.maxDistance,panningModel:"undefined"!==typeof d.panningModel?d.panningModel:l.panningModel,refDistance:"undefined"!==typeof d.refDistance?d.refDistance:l.refDistance,rolloffFactor:"undefined"!==typeof d.rolloffFactor?d.rolloffFactor:l.rolloffFactor
},p=c._panner;
p?(p.coneInnerAngle=
l.coneInnerAngle,p.coneOuterAngle=l.coneOuterAngle,p.coneOuterGain=l.coneOuterGain,p.distanceModel=l.distanceModel,p.maxDistance=l.maxDistance,p.panningModel=l.panningModel,p.refDistance=l.refDistance,p.rolloffFactor=l.rolloffFactor):(c._pos||(c._pos=this._pos||[0,0,-0.5]),f(c,"spatial"))
}return this
};
var d=Sound.prototype.init;
Sound.prototype.init=function(){
var c=this._parent;
this._orientation=c._orientation;
this._stereo=c._stereo;
this._pos=c._pos;
this._pannerAttr=c._pannerAttr;
d.call(this);
this._stereo?
c.stereo(this._stereo):this._pos&&c.pos(this._pos[0],this._pos[1],this._pos[2],this._id)
};
var e=Sound.prototype.reset;
Sound.prototype.reset=function(){
var c=this._parent;
this._orientation=c._orientation;
this._pos=c._pos;
this._pannerAttr=c._pannerAttr;
return e.call(this)
};
var f=function(c,d){
"spatial"===(d||"spatial")?(c._panner=Howler.ctx.createPanner(),c._panner.coneInnerAngle=c._pannerAttr.coneInnerAngle,c._panner.coneOuterAngle=c._pannerAttr.coneOuterAngle,c._panner.coneOuterGain=c._pannerAttr.coneOuterGain,
c._panner.distanceModel=c._pannerAttr.distanceModel,c._panner.maxDistance=c._pannerAttr.maxDistance,c._panner.panningModel=c._pannerAttr.panningModel,c._panner.refDistance=c._pannerAttr.refDistance,c._panner.rolloffFactor=c._pannerAttr.rolloffFactor,c._panner.setPosition(c._pos[0],c._pos[1],c._pos[2]),c._panner.setOrientation(c._orientation[0],c._orientation[1],c._orientation[2])):(c._panner=Howler.ctx.createStereoPanner(),c._panner.pan.value=c._stereo);
c._panner.connect(c._node);
c._paused||c._parent.pause(c._id,
!0).play(c._id)
}
})();

(function(c){
Number.prototype.map=function(c,d,e,f){
return e+(f-e)*((this-c)/(d-c))
};
Number.prototype.limit=function(c,d){
return Math.min(d,Math.max(c,this))
};
Number.prototype.round=function(c){
c=Math.pow(10,c||0);
return Math.round(this*c)/c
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
Array.prototype.erase=function(c){
for(var d=this.length;
d--;
)this[d]===c&&this.splice(d,1);
return this
};
Array.prototype.random=function(){
return this[Math.floor(Math.random()*this.length)]
};
Function.prototype.bind=Function.prototype.bind||function(c){
if("function"!==typeof this)throw new TypeError("Function.prototype.bind - what is trying to be bound is not callable");
var d=Array.prototype.slice.call(arguments,1),e=this,f=function(){

},j=function(){
return e.apply(this instanceof f&&c?
this:c,d.concat(Array.prototype.slice.call(arguments)))
};
f.prototype=this.prototype;
j.prototype=new f;
return j
};
c.ig={
game:null,debug:null,version:"1.23",global:c,modules:{

},resources:[],ready:!1,baked:!1,nocache:"",ua:{

},prefix:c.ImpactPrefix||"",lib:"lib/",_current:null,_loadQueue:[],_waitForOnload:0,$:function(c){
return"#"==c.charAt(0)?document.getElementById(c.substr(1)):document.getElementsByTagName(c)
},$new:function(c){
return document.createElement(c)
},copy:function(c){
if(!c||"object"!=typeof c||
c instanceof HTMLElement||c instanceof ig.Class)return c;
if(c instanceof Array)for(var d=[],e=0,f=c.length;
e<f;
e++)d[e]=ig.copy(c[e]);
else for(e in d={

},c)d[e]=ig.copy(c[e]);
return d
},merge:function(c,d){
for(var e in d){
var f=d[e];
if("object"!=typeof f||f instanceof HTMLElement||f instanceof ig.Class||null===f)c[e]=f;
else{
if(!c[e]||"object"!=typeof c[e])c[e]=f instanceof Array?[]:{

};
ig.merge(c[e],f)
}
}return c
},ksort:function(c){
if(!c||"object"!=typeof c)return[];
var d=[],e=[],f;
for(f in c)d.push(f);

d.sort();
for(f=0;
f<d.length;
f++)e.push(c[d[f]]);
return e
},setVendorAttribute:function(c,d,e){
var f=d.charAt(0).toUpperCase()+d.substr(1);
c[d]="undefined"!==typeof c.imageSmoothingEnabled?c["ms"+f]=c["moz"+f]=c["o"+f]=e:c["ms"+f]=c["moz"+f]=c["webkit"+f]=c["o"+f]=e
},getVendorAttribute:function(c,d){
var e=d.charAt(0).toUpperCase()+d.substr(1);
return"undefined"!==typeof c.imageSmoothingEnabled?c[d]||c["ms"+e]||c["moz"+e]||c["o"+e]:c[d]||c["ms"+e]||c["moz"+e]||c["webkit"+e]||c["o"+e]
},normalizeVendorAttribute:function(c,
d){
var e=ig.getVendorAttribute(c,d);
!c[d]&&e&&(c[d]=e)
},getImagePixels:function(c,d,e,f,j){
var m=ig.$new("canvas");
m.width=c.width;
m.height=c.height;
var r=m.getContext("2d");
ig.System.SCALE.CRISP(m,r);
var E=ig.getVendorAttribute(r,"backingStorePixelRatio")||1;
ig.normalizeVendorAttribute(r,"getImageDataHD");
var G=c.width/E,J=c.height/E;
m.width=Math.ceil(G);
m.height=Math.ceil(J);
r.drawImage(c,0,0,G,J);
return 1===E?r.getImageData(d,e,f,j):r.getImageDataHD(d,e,f,j)
},module:function(c){
if(ig._current)throw"Module '"+
ig._current.name+"' defines nothing";
if(ig.modules[c]&&ig.modules[c].body)throw"Module '"+c+"' is already defined";
ig._current={
name:c,requires:[],loaded:!1,body:null
};
ig.modules[c]=ig._current;
ig._loadQueue.push(ig._current);
return ig
},requires:function(){
ig._current.requires=Array.prototype.slice.call(arguments);
return ig
},defines:function(c){
ig._current.body=c;
ig._current=null;
ig._initDOMReady()
},addResource:function(c){
ig.resources.push(c)
},setNocache:function(c){
ig.nocache=c?"?"+Date.now():""
},
log:function(){

},assert:function(){

},show:function(){

},mark:function(){

},_loadScript:function(c,d){
ig.modules[c]={
name:c,requires:[],loaded:!1,body:null
};
ig._waitForOnload++;
var e=ig.prefix+ig.lib+c.replace(/\./g,"/")+".js"+ig.nocache,f=ig.$new("script");
f.type="text/javascript";
f.src=e;
f.onload=function(){
ig._waitForOnload--;
ig._execModules()
};
f.onerror=function(){
throw"Failed to load module "+c+" at "+e+" required from "+d;

};
ig.$("head")[0].appendChild(f)
},_execModules:function(){
for(var c=!1,d=
0;
d<ig._loadQueue.length;
d++){
for(var e=ig._loadQueue[d],f=!0,j=0;
j<e.requires.length;
j++){
var m=e.requires[j];
ig.modules[m]?ig.modules[m].loaded||(f=!1):(f=!1,ig._loadScript(m,e.name))
}f&&e.body&&(ig._loadQueue.splice(d,1),e.loaded=!0,e.body(),c=!0,d--)
}if(c)ig._execModules();
else if(!ig.baked&&0==ig._waitForOnload&&0!=ig._loadQueue.length){
c=[];
for(d=0;
d<ig._loadQueue.length;
d++){
f=[];
m=ig._loadQueue[d].requires;
for(j=0;
j<m.length;
j++)e=ig.modules[m[j]],(!e||!e.loaded)&&f.push(m[j]);
c.push(ig._loadQueue[d].name+
" (requires: "+f.join(", ")+")")
}throw"Unresolved (or circular?) dependencies. Most likely there's a name/path mismatch for one of the listed modules or a previous syntax error prevents a module from loading:\n"+c.join("\n");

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
c.devicePixelRatio||1;
ig.ua.viewport={
width:c.innerWidth,height:c.innerHeight
};
ig.ua.screen={
width:c.screen.availWidth*ig.ua.pixelRatio,height:c.screen.availHeight*ig.ua.pixelRatio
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
c||c.navigator.msMaxTouchPoints;
ig.ua.mobile=ig.ua.iOS||ig.ua.android||ig.ua.iOS6||ig.ua.winPhone||ig.ua.Kindle||/mobile/i.test(navigator.userAgent)
},_initDOMReady:function(){
ig.modules["dom.ready"]?ig._execModules():(ig._boot(),ig.modules["dom.ready"]={
requires:[],loaded:!1,body:null
},ig._waitForOnload++,"complete"===document.readyState?ig._DOMReady():(document.addEventListener("DOMContentLoaded",ig._DOMReady,!1),c.addEventListener("load",ig._DOMReady,!1)))
}
};
ig.normalizeVendorAttribute(c,"requestAnimationFrame");

if(c.requestAnimationFrame){
var d=1,e={

};
c.ig.setAnimation=function(f,j){
var m=d++;
e[m]=!0;
var q=function(){
e[m]&&(c.requestAnimationFrame(q,j),f())
};
c.requestAnimationFrame(q,j);
return m
};
c.ig.clearAnimation=function(c){
delete e[c]
}
}else c.ig.setAnimation=function(d){
return c.setInterval(d,1E3/60)
},c.ig.clearAnimation=function(d){
c.clearInterval(d)
};
var f=!1,j=/xyz/.test(function(){
xyz
})?/\bparent\b/:/.*/,m=0;
c.ig.Class=function(){

};
var r=function(c){
var d=this.prototype,e={

},f;
for(f in c)"function"==
typeof c[f]&&"function"==typeof d[f]&&j.test(c[f])?(e[f]=d[f],d[f]=function(c,d){
return function(){
var f=this.parent;
this.parent=e[c];
var j=d.apply(this,arguments);
this.parent=f;
return j
}
}(f,c[f])):d[f]=c[f]
};
c.ig.Class.extend=function(d){
function e(){
if(!f){
if(this.staticInstantiate){
var c=this.staticInstantiate.apply(this,arguments);
if(c)return c
}for(var d in this)"object"==typeof this[d]&&(this[d]=ig.copy(this[d]));
this.init&&this.init.apply(this,arguments)
}return this
}var p=this.prototype;
f=!0;

var q=new this;
f=!1;
for(var t in d)q[t]="function"==typeof d[t]&&"function"==typeof p[t]&&j.test(d[t])?function(c,d){
return function(){
var e=this.parent;
this.parent=p[c];
var f=d.apply(this,arguments);
this.parent=e;
return f
}
}(t,d[t]):d[t];
e.prototype=q;
e.prototype.constructor=e;
e.extend=c.ig.Class.extend;
e.inject=r;
e.classId=q.classId=++m;
return e
};
c.ImpactMixin&&ig.merge(ig,c.ImpactMixin)
})(window);
ig.baked=!0;

ig.module("impact.image").defines(function(){
ig.Image=ig.Class.extend({
data:null,width:0,height:0,loaded:!1,failed:!1,loadCallback:null,path:"",staticInstantiate:function(c){
return ig.Image.cache[c]||null
},init:function(c){
this.path=c;
this.load()
},load:function(c){
this.loaded?c&&c(this.path,!0):(!this.loaded&&ig.ready?(this.loadCallback=c||null,this.data=new Image,this.data.onload=this.onload.bind(this),this.data.onerror=this.onerror.bind(this),this.data.src=ig.prefix+this.path+ig.nocache):ig.addResource(this),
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
},resize:function(c){
var d=ig.getImagePixels(this.data,0,0,this.width,
this.height),e=this.width*c,f=this.height*c,j=ig.$new("canvas");
j.width=e;
j.height=f;
for(var m=j.getContext("2d"),r=m.getImageData(0,0,e,f),s=0;
s<f;
s++)for(var l=0;
l<e;
l++){
var p=4*(Math.floor(s/c)*this.width+Math.floor(l/c)),q=4*(s*e+l);
r.data[q]=d.data[p];
r.data[q+1]=d.data[p+1];
r.data[q+2]=d.data[p+2];
r.data[q+3]=d.data[p+3]
}m.putImageData(r,0,0);
this.data=j
},draw:function(c,d,e,f,j,m){
if(this.loaded){
var r=ig.system.scale;
j=(j?j:this.width)*r;
m=(m?m:this.height)*r;
ig.system.context.drawImage(this.data,
e?e*r:0,f?f*r:0,j,m,ig.system.getDrawPos(c),ig.system.getDrawPos(d),j,m);
ig.Image.drawCount++
}
},drawTile:function(c,d,e,f,j,m,r){
j=j?j:f;
if(this.loaded&&!(f>this.width||j>this.height)){
var s=ig.system.scale,l=Math.floor(f*s),p=Math.floor(j*s),q=m?-1:1,t=r?-1:1;
if(m||r)ig.system.context.save(),ig.system.context.scale(q,t);
ig.system.context.drawImage(this.data,Math.floor(e*f)%this.width*s,Math.floor(e*f/this.width)*j*s,l,p,ig.system.getDrawPos(c)*q-(m?l:0),ig.system.getDrawPos(d)*t-(r?p:0),l,p);
(m||
r)&&ig.system.context.restore();
ig.Image.drawCount++
}
}
});
ig.Image.drawCount=0;
ig.Image.cache={

};
ig.Image.reloadCache=function(){
for(var c in ig.Image.cache)ig.Image.cache[c].reload()
}
});
ig.baked=!0;

ig.module("impact.font").requires("impact.image").defines(function(){
ig.Font=ig.Image.extend({
widthMap:[],indices:[],firstChar:32,alpha:1,letterSpacing:1,lineSpacing:0,onload:function(c){
this._loadMetrics(this.data);
this.parent(c)
},widthForString:function(c){
if(-1!==c.indexOf("\n")){
c=c.split("\n");
for(var d=0,e=0;
e<c.length;
e++)d=Math.max(d,this._widthForLine(c[e]));
return d
}return this._widthForLine(c)
},_widthForLine:function(c){
for(var d=0,e=0;
e<c.length;
e++)d+=this.widthMap[c.charCodeAt(e)-this.firstChar]+
this.letterSpacing;
return d
},heightForString:function(c){
return c.split("\n").length*(this.height+this.lineSpacing)
},draw:function(c,d,e,f){
"string"!=typeof c&&(c=c.toString());
if(-1!==c.indexOf("\n")){
c=c.split("\n");
for(var j=this.height+this.lineSpacing,m=0;
m<c.length;
m++)this.draw(c[m],d,e+m*j,f)
}else{
if(f==ig.Font.ALIGN.RIGHT||f==ig.Font.ALIGN.CENTER)m=this._widthForLine(c),d-=f==ig.Font.ALIGN.CENTER?m/2:m;
1!==this.alpha&&(ig.system.context.globalAlpha=this.alpha);
for(m=0;
m<c.length;
m++)f=c.charCodeAt(m),
d+=this._drawChar(f-this.firstChar,d,e);
1!==this.alpha&&(ig.system.context.globalAlpha=1);
ig.Image.drawCount+=c.length
}
},_drawChar:function(c,d,e){
if(!this.loaded||0>c||c>=this.indices.length)return 0;
var f=ig.system.scale,j=this.widthMap[c]*f,m=(this.height-2)*f;
ig.system.context.drawImage(this.data,this.indices[c]*f,0,j,m,ig.system.getDrawPos(d),ig.system.getDrawPos(e),j,m);
return this.widthMap[c]+this.letterSpacing
},_loadMetrics:function(c){
this.height=c.height-1;
this.widthMap=[];
this.indices=
[];
for(var d=ig.getImagePixels(c,0,c.height-1,c.width,1),e=0,f=0,j=0;
j<c.width;
j++){
var m=4*j+3;
127<d.data[m]?f++:128>d.data[m]&&f&&(this.widthMap.push(f),this.indices.push(j-f),e++,f=0)
}this.widthMap.push(f);
this.indices.push(j-f)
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
for(var c=new Audio,d=0;
d<ig.Sound.use.length;
d++){
var e=ig.Sound.use[d];
if(c.canPlayType(e.mime)){
this.format=e;
break
}
}this.format||(ig.Sound.enabled=!1)
}
},load:function(c,d,e){
var f=ig.prefix+c.replace(/[^\.]+$/,this.format.ext)+ig.nocache;
if(this.clips[c]){
if(d&&this.clips[c].length<ig.Sound.channels)for(d=this.clips[c].length;
d<
ig.Sound.channels;
d++){
var j=new Audio(f);
j.load();
this.clips[c].push(j)
}return this.clips[c][0]
}var m=new Audio(f);
e&&(m.addEventListener("canplaythrough",function s(d){
m.removeEventListener("canplaythrough",s,!1);
e(c,!0,d)
},!1),m.addEventListener("error",function(d){
e(c,!1,d)
},!1));
m.preload="auto";
m.load();
this.clips[c]=[m];
if(d)for(d=1;
d<ig.Sound.channels;
d++)j=new Audio(f),j.load(),this.clips[c].push(j);
return m
},get:function(c){
c=this.clips[c];
for(var d=0,e;
e=c[d++];
)if(e.paused||e.ended)return e.ended&&
(e.currentTime=0),e;
c[0].pause();
c[0].currentTime=0;
return c[0]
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
},add:function(c,d){
if(ig.Sound.enabled){
var e=ig.soundManager.load(c instanceof ig.Sound?c.path:c,!1);
e.loop=this._loop;
e.volume=this._volume;
e.addEventListener("ended",this._endedCallbackBound,!1);
this.tracks.push(e);
d&&(this.namedTracks[d]=e);
this.currentTrack||
(this.currentTrack=e)
}
},next:function(){
this.tracks.length&&(this.stop(),this.currentIndex=this.random?Math.floor(Math.random()*this.tracks.length):(this.currentIndex+1)%this.tracks.length,this.currentTrack=this.tracks[this.currentIndex],this.play())
},pause:function(){
this.currentTrack&&this.currentTrack.pause()
},stop:function(){
this.currentTrack&&(this.currentTrack.pause(),this.currentTrack.currentTime=0)
},play:function(c){
if(c&&this.namedTracks[c])c=this.namedTracks[c],c!=this.currentTrack&&(this.stop(),
this.currentTrack=c);
else if(!this.currentTrack)return;
this.currentTrack.play()
},getLooping:function(){
return this._loop
},setLooping:function(c){
this._loop=c;
for(var d in this.tracks)this.tracks[d].loop=c
},getVolume:function(){
return this._volume
},setVolume:function(c){
this._volume=c.limit(0,1);
for(var d in this.tracks)this.tracks[d].volume=this._volume
},fadeOut:function(c){
this.currentTrack&&(clearInterval(this._fadeInterval),this.fadeTimer=new ig.Timer(c),this._fadeInterval=setInterval(this._fadeStep.bind(this),
50))
},_fadeStep:function(){
var c=this.fadeTimer.delta().map(-this.fadeTimer.target,0,1,0).limit(0,1)*this._volume;
0.01>=c?(this.stop(),this.currentTrack.volume=this._volume,clearInterval(this._fadeInterval)):this.currentTrack.volume=c
},_endedCallback:function(){
this._loop?this.play():this.next()
}
});
ig.Sound=ig.Class.extend({
path:"",volume:1,currentClip:null,multiChannel:!0,init:function(c,d){
this.path=c;
this.multiChannel=!1!==d;
this.load()
},load:function(c){
ig.Sound.enabled?ig.ready?ig.soundManager.load(this.path,
this.multiChannel,c):ig.addResource(this):c&&c(this.path,!0)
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
resources:[],gameClass:null,status:0,done:!1,_unloaded:[],_drawStatus:0,_intervalId:0,_loadCallbackBound:null,init:function(c,d){
this.gameClass=c;
this.resources=d;
this._loadCallbackBound=this._loadCallback.bind(this);
for(var e=0;
e<this.resources.length;
e++)this._unloaded.push(this.resources[e].path)
},load:function(){
ig.system.clear("#000");
if(this.resources.length){
for(var c=
0;
c<this.resources.length;
c++)this.loadResource(this.resources[c]);
this._intervalId=setInterval(this.draw.bind(this),16)
}else this.end()
},loadResource:function(c){
c.load(this._loadCallbackBound)
},end:function(){
this.done||(this.done=!0,clearInterval(this._intervalId))
},draw:function(){

},_loadCallback:function(c,d){
if(d)this._unloaded.erase(c);
else throw"Failed to load resource: "+c;
this.status=1-this._unloaded.length/this.resources.length;
0==this._unloaded.length&&setTimeout(this.end.bind(this),250)
}
})
});

ig.baked=!0;

ig.module("impact.timer").defines(function(){
ig.Timer=ig.Class.extend({
target:0,base:0,last:0,pausedAt:0,init:function(c){
this.last=this.base=ig.Timer.time;
this.target=c||0
},set:function(c){
this.target=c||0;
this.base=ig.Timer.time;
this.pausedAt=0
},reset:function(){
this.base=ig.Timer.time;
this.pausedAt=0
},tick:function(){
var c=ig.Timer.time-this.last;
this.last=ig.Timer.time;
return this.pausedAt?0:c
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
var c=Date.now();
ig.Timer.time+=Math.min((c-ig.Timer._last)/1E3,ig.Timer.maxStep)*ig.Timer.timeScale;
ig.Timer._last=c
}
});
ig.baked=!0;

ig.module("impact.system").requires("impact.timer","impact.image").defines(function(){
ig.System=ig.Class.extend({
fps:30,width:320,height:240,realWidth:320,realHeight:240,scale:1,tick:0,animationId:0,newGameClass:null,running:!1,delegate:null,clock:null,canvas:null,context:null,init:function(c,d,e,f,j){
this.fps=d;
this.clock=new ig.Timer;
this.canvas=ig.$(c);
this.resize(e,f,j);
this.context=this.canvas.getContext("2d");
this.getDrawPos=ig.System.drawMode;
1!=this.scale&&(ig.System.scaleMode=ig.System.SCALE.CRISP);

ig.System.scaleMode(this.canvas,this.context)
},resize:function(c,d,e){
this.width=c;
this.height=d;
this.scale=e||this.scale;
this.realWidth=this.width*this.scale;
this.realHeight=this.height*this.scale;
this.canvas.width=this.realWidth;
this.canvas.height=this.realHeight
},setGame:function(c){
this.running?this.newGameClass=c:this.setGameNow(c)
},setGameNow:function(c){
ig.game=new c;
ig.system.setDelegate(ig.game)
},setDelegate:function(c){
if("function"==typeof c.run)this.delegate=c,this.startRunLoop();
else throw"System.setDelegate: No run() function in object";


},stopRunLoop:function(){
ig.clearAnimation(this.animationId);
this.running=!1
},startRunLoop:function(){
this.stopRunLoop();
this.animationId=ig.setAnimation(this.run.bind(this),this.canvas);
this.running=!0
},clear:function(c){
this.context.fillStyle=c;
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
AUTHENTIC:function(c){
return Math.round(c)*this.scale
},SMOOTH:function(c){
return Math.round(c*this.scale)
},SUBPIXEL:function(c){
return c*this.scale
}
};
ig.System.drawMode=ig.System.DRAW.SMOOTH;
ig.System.SCALE={
CRISP:function(c,d){
ig.setVendorAttribute(d,"imageSmoothingEnabled",!1);
c.style.imageRendering="-moz-crisp-edges";
c.style.imageRendering="-o-crisp-edges";
c.style.imageRendering="-webkit-optimize-contrast";
c.style.imageRendering="crisp-edges";
c.style.msInterpolationMode="nearest-neighbor"
},
SMOOTH:function(c,d){
ig.setVendorAttribute(d,"imageSmoothingEnabled",!0);
c.style.imageRendering="";
c.style.msInterpolationMode=""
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
var c=this.mousewheel.bind(this);
ig.system.canvas.addEventListener("mousewheel",c,!1);
ig.system.canvas.addEventListener("DOMMouseScroll",c,!1);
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
},mousewheel:function(c){
var d=this.bindings[0<(c.wheelDelta?c.wheelDelta:-1*c.detail)?ig.KEY.MWHEEL_UP:ig.KEY.MWHEEL_DOWN];
d&&(this.actions[d]=!0,this.presses[d]=!0,this.delayedKeyup[d]=!0,c.stopPropagation(),c.preventDefault())
},mousemove:function(c){
var d=
parseInt(ig.system.canvas.offsetWidth)||ig.system.realWidth;
ig.ua.mobile&&(d=ig.system.realWidth);
var d=ig.system.scale*(d/ig.system.realWidth),e={
left:0,top:0
};
ig.system.canvas.getBoundingClientRect&&(e=ig.system.canvas.getBoundingClientRect());
c=c.touches?c.touches[0]:c;
this.mouse.x=(c.clientX-e.left)/d;
this.mouse.y=(c.clientY-e.top)/d
},contextmenu:function(c){
this.bindings[ig.KEY.MOUSE2]&&(c.stopPropagation(),c.preventDefault())
},keydown:function(c){
var d=c.target.tagName;
if(!("INPUT"==d||"TEXTAREA"==
d))if(d="keydown"==c.type?c.keyCode:2==c.button?ig.KEY.MOUSE2:ig.KEY.MOUSE1,("touchstart"==c.type||"mousedown"==c.type)&&this.mousemove(c),d=this.bindings[d])this.actions[d]=!0,this.locks[d]||(this.presses[d]=!0,this.locks[d]=!0),c.stopPropagation(),c.preventDefault()
},keyup:function(c){
var d=c.target.tagName;
if(!("INPUT"==d||"TEXTAREA"==d))if(d=this.bindings["keyup"==c.type?c.keyCode:2==c.button?ig.KEY.MOUSE2:ig.KEY.MOUSE1])this.delayedKeyup[d]=!0,c.stopPropagation(),c.preventDefault()
},devicemotion:function(c){
this.accel=
c.accelerationIncludingGravity
},bind:function(c,d){
0>c?this.initMouse():0<c&&this.initKeyboard();
this.bindings[c]=d
},bindTouch:function(c,d){
var e=ig.$(c),f=this;
e.addEventListener("touchstart",function(c){
f.touchStart(c,d)
},!1);
e.addEventListener("touchend",function(c){
f.touchEnd(c,d)
},!1);
e.addEventListener("MSPointerDown",function(c){
f.touchStart(c,d)
},!1);
e.addEventListener("MSPointerUp",function(c){
f.touchEnd(c,d)
},!1)
},unbind:function(c){
this.delayedKeyup[this.bindings[c]]=!0;
this.bindings[c]=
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
},state:function(c){
return this.actions[c]
},pressed:function(c){
return this.presses[c]
},released:function(c){
return!!this.delayedKeyup[c]
},clearPressed:function(){
for(var c in this.delayedKeyup)this.actions[c]=!1,this.locks[c]=!1;
this.delayedKeyup={

};
this.presses={

}
},touchStart:function(c,d){
this.actions[d]=!0;
this.presses[d]=!0;
c.stopPropagation();
c.preventDefault();
return!1
},touchEnd:function(c,
d){
this.delayedKeyup[d]=!0;
c.stopPropagation();
c.preventDefault();
return!1
}
})
});
ig.baked=!0;
ig.module("impact.impact").requires("dom.ready","impact.loader","impact.system","impact.input","impact.sound").defines(function(){
ig.main=function(c,d,e,f,j,m,r){
ig.system=new ig.System(c,e,f,j,m||1);
ig.input=new ig.Input;
ig.soundManager=new ig.SoundManager;
ig.music=new ig.Music;
ig.ready=!0;
(new (r||ig.Loader)(d,ig.resources)).load()
}
});
ig.baked=!0;

ig.module("impact.animation").requires("impact.timer","impact.image").defines(function(){
ig.AnimationSheet=ig.Class.extend({
width:8,height:8,image:null,init:function(c,d,e){
this.width=d;
this.height=e;
this.image=new ig.Image(c)
}
});
ig.Animation=ig.Class.extend({
sheet:null,timer:null,sequence:[],flip:{
x:!1,y:!1
},pivot:{
x:0,y:0
},frame:0,tile:0,loopCount:0,alpha:1,angle:0,init:function(c,d,e,f){
this.sheet=c;
this.pivot={
x:c.width/2,y:c.height/2
};
this.timer=new ig.Timer;
this.frameTime=d;
this.sequence=e;

this.stop=!!f;
this.tile=this.sequence[0]
},rewind:function(){
this.timer.set();
this.frame=this.loopCount=0;
this.tile=this.sequence[0];
return this
},gotoFrame:function(c){
this.timer.set(this.frameTime*-c-1E-4);
this.update()
},gotoRandomFrame:function(){
this.gotoFrame(Math.floor(Math.random()*this.sequence.length))
},update:function(){
var c=Math.floor(this.timer.delta()/this.frameTime);
this.loopCount=Math.floor(c/this.sequence.length);
this.frame=this.stop&&0<this.loopCount?this.sequence.length-1:c%this.sequence.length;

this.tile=this.sequence[this.frame]
},draw:function(c,d){
var e=Math.max(this.sheet.width,this.sheet.height);
c>ig.system.width||d>ig.system.height||(0>c+e||0>d+e)||(1!=this.alpha&&(ig.system.context.globalAlpha=this.alpha),0==this.angle?this.sheet.image.drawTile(c,d,this.tile,this.sheet.width,this.sheet.height,this.flip.x,this.flip.y):(ig.system.context.save(),ig.system.context.translate(ig.system.getDrawPos(c+this.pivot.x),ig.system.getDrawPos(d+this.pivot.y)),ig.system.context.rotate(this.angle),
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
},init:function(c,
d,e){
this.id=++ig.Entity._lastId;
this.pos.x=this.last.x=c;
this.pos.y=this.last.y=d;
ig.merge(this,e)
},reset:function(c,d,e){
var f=this.constructor.prototype;
this.pos.x=c;
this.pos.y=d;
this.last.x=c;
this.last.y=d;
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
ig.merge(this,e)
},addAnim:function(c,d,e,f){
if(!this.animSheet)throw"No animSheet to add the animation "+
c+" to.";
d=new ig.Animation(this.animSheet,d,e,f);
this.anims[c]=d;
this.currentAnim||(this.currentAnim=d);
return d
},update:function(){
this.last.x=this.pos.x;
this.last.y=this.pos.y;
this.vel.y+=ig.game.gravity*ig.system.tick*this.gravityFactor;
this.vel.x=this.getNewVelocity(this.vel.x,this.accel.x,this.friction.x,this.maxVel.x);
this.vel.y=this.getNewVelocity(this.vel.y,this.accel.y,this.friction.y,this.maxVel.y);
var c=ig.game.collisionMap.trace(this.pos.x,this.pos.y,this.vel.x*ig.system.tick,this.vel.y*
ig.system.tick,this.size.x,this.size.y);
this.handleMovementTrace(c);
this.currentAnim&&this.currentAnim.update()
},getNewVelocity:function(c,d,e,f){
return d?(c+d*ig.system.tick).limit(-f,f):e?(d=e*ig.system.tick,0<c-d?c-d:0>c+d?c+d:0):c.limit(-f,f)
},handleMovementTrace:function(c){
this.standing=!1;
c.collision.y&&(0<this.bounciness&&Math.abs(this.vel.y)>this.minBounceVelocity?this.vel.y*=-this.bounciness:(0<this.vel.y&&(this.standing=!0),this.vel.y=0));
c.collision.x&&(this.vel.x=0<this.bounciness&&Math.abs(this.vel.x)>
this.minBounceVelocity?this.vel.x*-this.bounciness:0);
if(c.collision.slope){
var d=c.collision.slope;
if(0<this.bounciness){
var e=this.vel.x*d.nx+this.vel.y*d.ny;
this.vel.x=(this.vel.x-2*d.nx*e)*this.bounciness;
this.vel.y=(this.vel.y-2*d.ny*e)*this.bounciness
}else e=(this.vel.x*d.x+this.vel.y*d.y)/(d.x*d.x+d.y*d.y),this.vel.x=d.x*e,this.vel.y=d.y*e,d=Math.atan2(d.x,d.y),d>this.slopeStanding.min&&d<this.slopeStanding.max&&(this.standing=!0)
}this.pos=c.pos
},draw:function(){
this.currentAnim&&this.currentAnim.draw(this.pos.x-
this.offset.x-ig.game._rscreen.x,this.pos.y-this.offset.y-ig.game._rscreen.y)
},kill:function(){
ig.game.removeEntity(this)
},receiveDamage:function(c){
this.health-=c;
0>=this.health&&this.kill()
},touches:function(c){
return!(this.pos.x>=c.pos.x+c.size.x||this.pos.x+this.size.x<=c.pos.x||this.pos.y>=c.pos.y+c.size.y||this.pos.y+this.size.y<=c.pos.y)
},distanceTo:function(c){
var d=this.pos.x+this.size.x/2-(c.pos.x+c.size.x/2);
c=this.pos.y+this.size.y/2-(c.pos.y+c.size.y/2);
return Math.sqrt(d*d+c*c)
},angleTo:function(c){
return Math.atan2(c.pos.y+
c.size.y/2-(this.pos.y+this.size.y/2),c.pos.x+c.size.x/2-(this.pos.x+this.size.x/2))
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
ig.Entity.checkPair=function(c,d){
c.checkAgainst&d.type&&c.check(d);
d.checkAgainst&c.type&&d.check(c);
c.collides&&d.collides&&c.collides+d.collides>ig.Entity.COLLIDES.ACTIVE&&ig.Entity.solveCollision(c,d)
};
ig.Entity.solveCollision=
function(c,d){
var e=null;
if(c.collides==ig.Entity.COLLIDES.LITE||d.collides==ig.Entity.COLLIDES.FIXED)e=c;
else if(d.collides==ig.Entity.COLLIDES.LITE||c.collides==ig.Entity.COLLIDES.FIXED)e=d;
c.last.x+c.size.x>d.last.x&&c.last.x<d.last.x+d.size.x?(c.last.y<d.last.y?ig.Entity.seperateOnYAxis(c,d,e):ig.Entity.seperateOnYAxis(d,c,e),c.collideWith(d,"y"),d.collideWith(c,"y")):c.last.y+c.size.y>d.last.y&&c.last.y<d.last.y+d.size.y&&(c.last.x<d.last.x?ig.Entity.seperateOnXAxis(c,d,e):ig.Entity.seperateOnXAxis(d,
c,e),c.collideWith(d,"x"),d.collideWith(c,"x"))
};
ig.Entity.seperateOnXAxis=function(c,d,e){
var f=c.pos.x+c.size.x-d.pos.x;
e?(e.vel.x=-e.vel.x*e.bounciness+(c===e?d:c).vel.x,d=ig.game.collisionMap.trace(e.pos.x,e.pos.y,e==c?-f:f,0,e.size.x,e.size.y),e.pos.x=d.pos.x):(e=(c.vel.x-d.vel.x)/2,c.vel.x=-e,d.vel.x=e,e=ig.game.collisionMap.trace(c.pos.x,c.pos.y,-f/2,0,c.size.x,c.size.y),c.pos.x=Math.floor(e.pos.x),c=ig.game.collisionMap.trace(d.pos.x,d.pos.y,f/2,0,d.size.x,d.size.y),d.pos.x=Math.ceil(c.pos.x))
};

ig.Entity.seperateOnYAxis=function(c,d,e){
var f=c.pos.y+c.size.y-d.pos.y;
if(e){
d=c===e?d:c;
e.vel.y=-e.vel.y*e.bounciness+d.vel.y;
var j=0;
e==c&&Math.abs(e.vel.y-d.vel.y)<e.minBounceVelocity&&(e.standing=!0,j=d.vel.x*ig.system.tick);
c=ig.game.collisionMap.trace(e.pos.x,e.pos.y,j,e==c?-f:f,e.size.x,e.size.y);
e.pos.y=c.pos.y;
e.pos.x=c.pos.x
}else ig.game.gravity&&(d.standing||0<c.vel.y)?(e=ig.game.collisionMap.trace(c.pos.x,c.pos.y,0,-(c.pos.y+c.size.y-d.pos.y),c.size.x,c.size.y),c.pos.y=e.pos.y,0<c.bounciness&&
c.vel.y>c.minBounceVelocity?c.vel.y*=-c.bounciness:(c.standing=!0,c.vel.y=0)):(e=(c.vel.y-d.vel.y)/2,c.vel.y=-e,d.vel.y=e,j=d.vel.x*ig.system.tick,e=ig.game.collisionMap.trace(c.pos.x,c.pos.y,j,-f/2,c.size.x,c.size.y),c.pos.y=e.pos.y,c=ig.game.collisionMap.trace(d.pos.x,d.pos.y,0,f/2,d.size.x,d.size.y),d.pos.y=c.pos.y)
}
});
ig.baked=!0;

ig.module("impact.map").defines(function(){
ig.Map=ig.Class.extend({
tilesize:8,width:1,height:1,data:[[]],name:null,init:function(c,d){
this.tilesize=c;
this.data=d;
this.height=d.length;
this.width=d[0].length;
this.pxWidth=this.width*this.tilesize;
this.pxHeight=this.height*this.tilesize
},getTile:function(c,d){
var e=Math.floor(c/this.tilesize),f=Math.floor(d/this.tilesize);
return 0<=e&&e<this.width&&0<=f&&f<this.height?this.data[f][e]:0
},setTile:function(c,d,e){
c=Math.floor(c/this.tilesize);
d=Math.floor(d/
this.tilesize);
0<=c&&c<this.width&&0<=d&&d<this.height&&(this.data[d][c]=e)
}
})
});
ig.baked=!0;

ig.module("impact.collision-map").requires("impact.map").defines(function(){
ig.CollisionMap=ig.Map.extend({
lastSlope:1,tiledef:null,init:function(c,d,j){
this.parent(c,d);
this.tiledef=j||ig.CollisionMap.defaultTileDef;
for(var m in this.tiledef)m|0>this.lastSlope&&(this.lastSlope=m|0)
},trace:function(c,d,j,m,r,s){
var l={
collision:{
x:!1,y:!1,slope:!1
},pos:{
x:c,y:d
},tile:{
x:0,y:0
}
},p=Math.ceil(Math.max(Math.abs(j),Math.abs(m))/this.tilesize);
if(1<p)for(var q=j/p,t=m/p,A=0;
A<p&&(q||t)&&!(this._traceStep(l,
c,d,q,t,r,s,j,m,A),c=l.pos.x,d=l.pos.y,l.collision.x&&(j=q=0),l.collision.y&&(m=t=0),l.collision.slope);
A++);
else this._traceStep(l,c,d,j,m,r,s,j,m,0);
return l
},_traceStep:function(c,d,j,m,r,s,l,p,q,t){
c.pos.x+=m;
c.pos.y+=r;
var A=0;
if(m){
var C=0<m?s:0,E=0>m?this.tilesize:0,A=Math.max(Math.floor(j/this.tilesize),0),G=Math.min(Math.ceil((j+l)/this.tilesize),this.height);
m=Math.floor((c.pos.x+C)/this.tilesize);
var J=Math.floor((d+C)/this.tilesize);
if(0<t||m==J||0>J||J>=this.width)J=-1;
if(0<=m&&m<this.width)for(var F=
A;
F<G&&!(-1!=J&&(A=this.data[F][J],1<A&&A<=this.lastSlope&&this._checkTileDef(c,A,d,j,p,q,s,l,J,F)));
F++)if(A=this.data[F][m],1==A||A>this.lastSlope||1<A&&this._checkTileDef(c,A,d,j,p,q,s,l,m,F)){
if(1<A&&A<=this.lastSlope&&c.collision.slope)break;
c.collision.x=!0;
c.tile.x=A;
d=c.pos.x=m*this.tilesize-C+E;
p=0;
break
}
}if(r){
C=0<r?l:0;
r=0>r?this.tilesize:0;
A=Math.max(Math.floor(c.pos.x/this.tilesize),0);
E=Math.min(Math.ceil((c.pos.x+s)/this.tilesize),this.width);
F=Math.floor((c.pos.y+C)/this.tilesize);

G=Math.floor((j+C)/this.tilesize);
if(0<t||F==G||0>G||G>=this.height)G=-1;
if(0<=F&&F<this.height)for(m=A;
m<E&&!(-1!=G&&(A=this.data[G][m],1<A&&A<=this.lastSlope&&this._checkTileDef(c,A,d,j,p,q,s,l,m,G)));
m++)if(A=this.data[F][m],1==A||A>this.lastSlope||1<A&&this._checkTileDef(c,A,d,j,p,q,s,l,m,F)){
if(1<A&&A<=this.lastSlope&&c.collision.slope)break;
c.collision.y=!0;
c.tile.y=A;
c.pos.y=F*this.tilesize-C+r;
break
}
}
},_checkTileDef:function(c,d,j,m,r,s,l,p,q,t){
var A=this.tiledef[d];
if(!A)return!1;
d=(A[2]-
A[0])*this.tilesize;
var C=(A[3]-A[1])*this.tilesize,E=A[4];
l=j+r+(0>C?l:0)-(q+A[0])*this.tilesize;
p=m+s+(0<d?p:0)-(t+A[1])*this.tilesize;
if(0<d*p-C*l){
if(0>r*-C+s*d)return E;
q=Math.sqrt(d*d+C*C);
t=C/q;
q=-d/q;
var G=l*t+p*q,A=t*G,G=q*G;
if(A*A+G*G>=r*r+s*s)return E||0.5>d*(p-s)-C*(l-r);
c.pos.x=j+r-A;
c.pos.y=m+s-G;
c.collision.slope={
x:d,y:C,nx:t,ny:q
};
return!0
}return!1
}
});
var c=1/3,d=2/3;
ig.CollisionMap.defaultTileDef={
5:[0,1,1,d,!0],6:[0,d,1,c,!0],7:[0,c,1,0,!0],3:[0,1,1,0.5,!0],4:[0,0.5,1,0,!0],2:[0,
1,1,0,!0],10:[0.5,1,1,0,!0],21:[0,1,0.5,0,!0],32:[d,1,1,0,!0],43:[c,1,d,0,!0],54:[0,1,c,0,!0],27:[0,0,1,c,!0],28:[0,c,1,d,!0],29:[0,d,1,1,!0],25:[0,0,1,0.5,!0],26:[0,0.5,1,1,!0],24:[0,0,1,1,!0],11:[0,0,0.5,1,!0],22:[0.5,0,1,1,!0],33:[0,0,c,1,!0],44:[c,0,d,1,!0],55:[d,0,1,1,!0],16:[1,c,0,0,!0],17:[1,d,0,c,!0],18:[1,1,0,d,!0],14:[1,0.5,0,0,!0],15:[1,1,0,0.5,!0],13:[1,1,0,0,!0],8:[0.5,1,0,0,!0],19:[1,1,0.5,0,!0],30:[c,1,0,0,!0],41:[d,1,c,0,!0],52:[1,1,d,0,!0],38:[1,d,0,1,!0],39:[1,c,0,d,!0],40:[1,0,
0,c,!0],36:[1,0.5,0,1,!0],37:[1,0,0,0.5,!0],35:[1,0,0,1,!0],9:[1,0,0.5,1,!0],20:[0.5,0,0,1,!0],31:[1,0,d,1,!0],42:[d,0,c,1,!0],53:[c,0,0,1,!0],12:[0,0,1,0,!1],23:[1,1,0,1,!1],34:[1,0,1,1,!1],45:[0,1,0,0,!1]
};
ig.CollisionMap.staticNoCollision={
trace:function(c,d,j,m){
return{
collision:{
x:!1,y:!1,slope:!1
},pos:{
x:c+j,y:d+m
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

},init:function(c,d,e){
this.parent(c,d);
this.setTileset(e)
},setTileset:function(c){
this.tilesetName=c instanceof ig.Image?c.path:c;
this.tiles=new ig.Image(this.tilesetName);
this.preRenderedChunks=null
},setScreenPos:function(c,
d){
this.scroll.x=c/this.distance;
this.scroll.y=d/this.distance
},preRenderMapToChunks:function(){
var c=this.width*this.tilesize*ig.system.scale,d=this.height*this.tilesize*ig.system.scale;
this.chunkSize=Math.min(Math.max(c,d),this.chunkSize);
var e=Math.ceil(c/this.chunkSize),f=Math.ceil(d/this.chunkSize);
this.preRenderedChunks=[];
for(var j=0;
j<f;
j++){
this.preRenderedChunks[j]=[];
for(var m=0;
m<e;
m++)this.preRenderedChunks[j][m]=this.preRenderChunk(m,j,m==e-1?c-m*this.chunkSize:this.chunkSize,j==f-1?
d-j*this.chunkSize:this.chunkSize)
}
},preRenderChunk:function(c,d,e,f){
var j=e/this.tilesize/ig.system.scale+1,m=f/this.tilesize/ig.system.scale+1,r=c*this.chunkSize/ig.system.scale%this.tilesize,s=d*this.chunkSize/ig.system.scale%this.tilesize;
c=Math.floor(c*this.chunkSize/this.tilesize/ig.system.scale);
d=Math.floor(d*this.chunkSize/this.tilesize/ig.system.scale);
var l=ig.$new("canvas");
l.width=e;
l.height=f;
l.retinaResolutionEnabled=!1;
f=l.getContext("2d");
ig.System.scaleMode(l,f);
e=ig.system.context;

ig.system.context=f;
for(f=0;
f<j;
f++)for(var p=0;
p<m;
p++)if(f+c<this.width&&p+d<this.height){
var q=this.data[p+d][f+c];
q&&this.tiles.drawTile(f*this.tilesize-r,p*this.tilesize-s,q-1,this.tilesize)
}ig.system.context=e;
return l
},draw:function(){
this.tiles.loaded&&this.enabled&&(this.preRender?this.drawPreRendered():this.drawTiled())
},drawPreRendered:function(){
this.preRenderedChunks||this.preRenderMapToChunks();
var c=ig.system.getDrawPos(this.scroll.x),d=ig.system.getDrawPos(this.scroll.y);
if(this.repeat)var e=
this.width*this.tilesize*ig.system.scale,c=(c%e+e)%e,e=this.height*this.tilesize*ig.system.scale,d=(d%e+e)%e;
var e=Math.max(Math.floor(c/this.chunkSize),0),f=Math.max(Math.floor(d/this.chunkSize),0),j=Math.ceil((c+ig.system.realWidth)/this.chunkSize),m=Math.ceil((d+ig.system.realHeight)/this.chunkSize),r=this.preRenderedChunks[0].length,s=this.preRenderedChunks.length;
this.repeat||(j=Math.min(j,r),m=Math.min(m,s));
for(var l=0;
f<m;
f++){
for(var p=0,q=e;
q<j;
q++){
var t=this.preRenderedChunks[f%s][q%r],
A=-c+q*this.chunkSize-p,C=-d+f*this.chunkSize-l;
ig.system.context.drawImage(t,A,C);
ig.Image.drawCount++;
this.debugChunks&&(ig.system.context.strokeStyle="#f0f",ig.system.context.strokeRect(A,C,this.chunkSize,this.chunkSize));
this.repeat&&t.width<this.chunkSize&&A+t.width<ig.system.realWidth&&(p+=this.chunkSize-t.width,j++)
}this.repeat&&t.height<this.chunkSize&&C+t.height<ig.system.realHeight&&(l+=this.chunkSize-t.height,m++)
}
},drawTiled:function(){
for(var c=0,d=null,e=(this.scroll.x/this.tilesize).toInt(),
f=(this.scroll.y/this.tilesize).toInt(),j=this.scroll.x%this.tilesize,m=this.scroll.y%this.tilesize,r=-j-this.tilesize,j=ig.system.width+this.tilesize-j,s=ig.system.height+this.tilesize-m,l=-1,m=-m-this.tilesize;
m<s;
l++,m+=this.tilesize){
var p=l+f;
if(p>=this.height||0>p){
if(!this.repeat)continue;
p=(p%this.height+this.height)%this.height
}for(var q=-1,t=r;
t<j;
q++,t+=this.tilesize){
c=q+e;
if(c>=this.width||0>c){
if(!this.repeat)continue;
c=(c%this.width+this.width)%this.width
}if(c=this.data[p][c])(d=this.anims[c-
1])?d.draw(t,m):this.tiles.drawTile(t,m,c-1,this.tilesize)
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
},loadLevel:function(c){
this.screen={
x:0,y:0
};
this.entities=[];
this.namedEntities={

};
for(var d=0;
d<c.entities.length;
d++){
var e=c.entities[d];
this.spawnEntity(e.type,e.x,e.y,e.settings)
}this.sortEntities();
this.collisionMap=ig.CollisionMap.staticNoCollision;
this.backgroundMaps=[];
for(d=0;
d<c.layer.length;
d++)if(e=c.layer[d],"collision"==e.name)this.collisionMap=new ig.CollisionMap(e.tilesize,e.data);
else{
var f=new ig.BackgroundMap(e.tilesize,e.data,e.tilesetName);
f.anims=this.backgroundAnims[e.tilesetName]||
{

};
f.repeat=e.repeat;
f.distance=e.distance;
f.foreground=!!e.foreground;
f.preRender=!!e.preRender;
f.name=e.name;
this.backgroundMaps.push(f)
}for(d=0;
d<this.entities.length;
d++)this.entities[d].ready()
},loadLevelDeferred:function(c){
this._levelToLoad=c
},getMapByName:function(c){
if("collision"==c)return this.collisionMap;
for(var d=0;
d<this.backgroundMaps.length;
d++)if(this.backgroundMaps[d].name==c)return this.backgroundMaps[d];
return null
},getEntityByName:function(c){
return this.namedEntities[c]
},getEntitiesByType:function(c){
c=
"string"===typeof c?ig.global[c]:c;
for(var d=[],e=0;
e<this.entities.length;
e++){
var f=this.entities[e];
f instanceof c&&!f._killed&&d.push(f)
}return d
},spawnEntity:function(c,d,e,f){
var j="string"===typeof c?ig.global[c]:c;
if(!j)throw"Can't spawn entity of type "+c;
c=new j(d,e,f||{

});
this.entities.push(c);
c.name&&(this.namedEntities[c.name]=c);
return c
},sortEntities:function(){
this.entities.sort(this.sortBy)
},sortEntitiesDeferred:function(){
this._doSortEntities=!0
},removeEntity:function(c){
c.name&&
delete this.namedEntities[c.name];
c._killed=!0;
c.type=ig.Entity.TYPE.NONE;
c.checkAgainst=ig.Entity.TYPE.NONE;
c.collides=ig.Entity.COLLIDES.NEVER;
this._deferredKill.push(c)
},run:function(){
this.update();
this.draw()
},update:function(){
this._levelToLoad&&(this.loadLevel(this._levelToLoad),this._levelToLoad=null);
this.updateEntities();
this.checkEntities();
for(var c=0;
c<this._deferredKill.length;
c++)this._deferredKill[c].erase(),this.entities.erase(this._deferredKill[c]);
this._deferredKill=[];
if(this._doSortEntities||
this.autoSort)this.sortEntities(),this._doSortEntities=!1;
for(var d in this.backgroundAnims){
var c=this.backgroundAnims[d],e;
for(e in c)c[e].update()
}
},updateEntities:function(){
for(var c=0;
c<this.entities.length;
c++){
var d=this.entities[c];
d._killed||d.update()
}
},draw:function(){
this.clearColor&&ig.system.clear(this.clearColor);
this._rscreen.x=ig.system.getDrawPos(this.screen.x)/ig.system.scale;
this._rscreen.y=ig.system.getDrawPos(this.screen.y)/ig.system.scale;
var c;
for(c=0;
c<this.backgroundMaps.length;
c++){
var d=
this.backgroundMaps[c];
if(d.foreground)break;
d.setScreenPos(this.screen.x,this.screen.y);
d.draw()
}this.drawEntities();
for(c;
c<this.backgroundMaps.length;
c++)d=this.backgroundMaps[c],d.setScreenPos(this.screen.x,this.screen.y),d.draw()
},drawEntities:function(){
for(var c=0;
c<this.entities.length;
c++)this.entities[c].draw()
},checkEntities:function(){
for(var c={

},d=0;
d<this.entities.length;
d++){
var e=this.entities[d];
if(!(e.type==ig.Entity.TYPE.NONE&&e.checkAgainst==ig.Entity.TYPE.NONE&&e.collides==ig.Entity.COLLIDES.NEVER))for(var f=
{

},j=Math.floor(e.pos.y/this.cellSize),m=Math.floor((e.pos.x+e.size.x)/this.cellSize)+1,r=Math.floor((e.pos.y+e.size.y)/this.cellSize)+1,s=Math.floor(e.pos.x/this.cellSize);
s<m;
s++)for(var l=j;
l<r;
l++)if(c[s])if(c[s][l]){
for(var p=c[s][l],q=0;
q<p.length;
q++)e.touches(p[q])&&!f[p[q].id]&&(f[p[q].id]=!0,ig.Entity.checkPair(e,p[q]));
p.push(e)
}else c[s][l]=[e];
else c[s]={

},c[s][l]=[e]
}
}
});
ig.Game.SORT={
Z_INDEX:function(c,d){
return c.zIndex-d.zIndex
},POS_X:function(c,d){
return c.pos.x+c.size.x-(d.pos.x+
d.size.x)
},POS_Y:function(c,d){
return c.pos.y+c.size.y-(d.pos.y+d.size.y)
}
}
});
ig.baked=!0;

ig.module("plugins.patches.webkit-image-smoothing-patch").defines(function(){
ig.System&&(ig.System.SCALE={
CRISP:function(c,d){
d.imageSmoothingEnabled=d.msImageSmoothingEnabled=d.mozImageSmoothingEnabled=d.oImageSmoothingEnabled=!1;
c.style.imageRendering="-moz-crisp-edges";
c.style.imageRendering="-o-crisp-edges";
c.style.imageRendering="-webkit-optimize-contrast";
c.style.imageRendering="crisp-edges";
c.style.msInterpolationMode="nearest-neighbor"
},SMOOTH:function(c,d){
d.imageSmoothingEnabled=d.msImageSmoothingEnabled=
d.mozImageSmoothingEnabled=d.oImageSmoothingEnabled=!0;
c.style.imageRendering="";
c.style.msInterpolationMode=""
}
},ig.System.scaleMode=ig.System.SCALE.SMOOTH)
});
ig.baked=!0;

ig.module("plugins.patches.windowfocus-onMouseDown-patch").defines(function(){
var c=!1;
try{
c=window.self!==window.top,!1===c&&(c=0<window.frames.length)
}catch(d){
c=!0
}ig.Input.inject({
keydown:function(d){
var f=d.target.tagName;
if(!("INPUT"==f||"TEXTAREA"==f))if(f="keydown"==d.type?d.keyCode:2==d.button?ig.KEY.MOUSE2:ig.KEY.MOUSE1,c&&0>f&&window.focus(),("touchstart"==d.type||"mousedown"==d.type)&&this.mousemove(d),f=this.bindings[f])this.actions[f]=!0,this.locks[f]||(this.presses[f]=!0,this.locks[f]=
!0),d.stopPropagation(),d.preventDefault()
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
},addEvent:function(c,d,e,f){
if(this.JQUERYAVAILABLE)c.on(d,e);
else c.addEventListener(d,e,f)
},create:function(c){
return this.JQUERYAVAILABLE?$("<"+c+">"):ig.$new(c)
},getElementByClass:function(c){
return this.JQUERYAVAILABLE?$("."+c):document.getElementsByClassName(c)
},
getElementById:function(c){
return this.JQUERYAVAILABLE?0<$(c).length?$(c):null:ig.$(c)
},appendChild:function(c,d){
this.JQUERYAVAILABLE?c.append(d):c.appendChild(d)
},appendToBody:function(c){
this.JQUERYAVAILABLE?$("body").append(c):document.body.appendChild(c)
},resize:function(c,d,e){
if(this.JQUERYAVAILABLE)c.width(d.toFixed(2)),c.height(e.toFixed(2));
else{
var f=c.style.visibility;
d="width:"+d.toFixed(2)+"px;
 height:"+e.toFixed(2)+"px;
";
this.attr(c,"style",d);
c.style.visibility=f
}
},resizeOffsetLeft:function(c,
d,e,f){
if(this.JQUERYAVAILABLE)c.width(d.toFixed(2)),c.height(e.toFixed(2)),c.css("left",f);
else{
var j=c.style.visibility;
d="width:"+d.toFixed(2)+"px;
 height:"+e.toFixed(2)+"px;
 left: "+f.toFixed(2)+"px;
";
this.attr(c,"style",d);
c.style.visibility=j
}
},css:function(c,d){
if(this.JQUERYAVAILABLE)c.css(d);
else{
var e="",f;
for(f in d)e+=f+":"+d[f]+";
";
this.attr(c,"style",e)
}
},getOffsets:function(c){
return this.JQUERYAVAILABLE?(c=c.offset(),{
left:c.left,top:c.top
}):{
left:c.offsetLeft,top:c.offsetTop
}
},attr:function(c,
d,e){
if("undefined"===typeof e)return this.JQUERYAVAILABLE?c.attr(d):c.getAttribute(d);
this.JQUERYAVAILABLE?c.attr(d,e):c.setAttribute(d,e)
},show:function(c){
this.JQUERYAVAILABLE?(c.show(),c.css("visibility","visible")):c&&(c.style?c.style.visibility="visible":c[0]&&(c[0].style.visibility="visible"))
},hide:function(c){
this.JQUERYAVAILABLE?(c.hide(),c.css("visibility","hidden")):c&&(c.style?c.style.visibility="hidden":c[0]&&(c[0].style.visibility="hidden"))
},getQueryVariable:function(c){
for(var d=
window.location.search.substring(1).split("&"),e=0;
e<d.length;
e++){
var f=d[e].split("=");
if(decodeURIComponent(f[0])==c)return decodeURIComponent(f[1])
}
},forcedDeviceDetection:function(){
var c=this.getQueryVariable("device");
if(c)switch(c){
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
var c=this.getQueryVariable("force-rotate");
if(c)switch(c){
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
x:null,y:null,valType:"number",init:function(c,d){
typeof c===this.valType&&typeof d===this.valType&&(this.x=c,this.y=d)
},row:function(c){
typeof c===this.valType&&(this.y=c);
return this.y
},col:function(c){
typeof c===this.valType&&(this.x=c);
return this.x
},magnitude:function(){
return Math.sqrt(this.x*this.x+this.y*this.y)
},unitVector:function(){
var c=this.magnitude();
if(0<c)return new Vector2(this.x/c,this.y/c);
throw"Divide by 0 error in unitVector function of vector:"+
this;

},add:function(c){
return new Vector2(this.x+c.x,this.y+c.y)
},subtract:function(c){
return new Vector2(this.x-c.x,this.y-c.y)
},dotProduct:function(c){
return this.x*c.x+this.y*c.y
},multiplyByScalar:function(c){
return new Vector2(c*this.x,c*this.y)
}
})
});
ig.baked=!0;

ig.module("plugins.handlers.size-handler").requires("plugins.data.vector").defines(function(){
ig.SizeHandler=ig.Class.extend({
portraitMode:!1,desktop:{
actualSize:new Vector2(window.innerWidth,window.innerHeight),actualResolution:new Vector2(960,540)
},mobile:{
actualSize:new Vector2(window.innerWidth,window.innerHeight),actualResolution:new Vector2(960,540)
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
},init:function(c){
this.domHandler=c;
if("undefined"===typeof c)throw"undefined Dom Handler for Size Handler";
this.sizeCalcs();
this.eventListenerSetup();
this.samsungFix()
},sizeCalcs:function(){
this.windowSize=new Vector2(window.innerWidth,
window.innerHeight);
if(ig.ua.mobile){
this.mobile.actualSize=new Vector2(window.innerWidth,window.innerHeight);
var c=new Vector2(this.mobile.actualResolution.x,this.mobile.actualResolution.y);
this.scaleRatioMultiplier=new Vector2(this.mobile.actualSize.x/c.x,this.mobile.actualSize.y/c.y);
var d=Math.min(this.scaleRatioMultiplier.x,this.scaleRatioMultiplier.y);
this.mobile.actualSize.x=c.x*this.scaleRatioMultiplier.x;
this.mobile.actualSize.y=c.y*this.scaleRatioMultiplier.y
}else this.desktop.actualSize=
new Vector2(window.innerWidth,window.innerHeight),c=new Vector2(this.desktop.actualResolution.x,this.desktop.actualResolution.y),this.scaleRatioMultiplier=new Vector2(this.desktop.actualSize.x/c.x,this.desktop.actualSize.y/c.y),d=Math.min(this.scaleRatioMultiplier.x,this.scaleRatioMultiplier.y),this.desktop.actualSize.x=c.x*d,this.desktop.actualSize.y=c.y*d;
this.sizeRatio.x=window.innerWidth/this.mobile.actualResolution.x;
this.sizeRatio.y=window.innerHeight/this.mobile.actualResolution.y
},resizeLayers:function(){
for(var c=
0;
c<this.coreDivsToResize.length;
c++){
var d=ig.domHandler.getElementById(this.coreDivsToResize[c]);
ig.ua.mobile?ig.domHandler.resize(d,Math.floor(ig.sizeHandler.mobile.actualSize.x),Math.floor(ig.sizeHandler.mobile.actualSize.y)):ig.domHandler.resizeOffsetLeft(d,Math.floor(ig.sizeHandler.desktop.actualSize.x),Math.floor(ig.sizeHandler.desktop.actualSize.y),Math.floor(ig.sizeHandler.windowSize.x/2-ig.sizeHandler.desktop.actualSize.x/2))
}for(var e in this.adsToResize){
var c=ig.domHandler.getElementById("#"+
e),d=ig.domHandler.getElementById("#"+e+"-Box"),f=(window.innerWidth-this.adsToResize[e]["box-width"])/2+"px",j=(window.innerHeight-this.adsToResize[e]["box-height"])/2+"px";
c&&ig.domHandler.css(c,{
width:window.innerWidth,height:window.innerHeight
});
d&&ig.domHandler.css(d,{
left:f,top:j
})
}for(e in this.dynamicClickableEntityDivs){
d=Math.min(ig.sizeHandler.scaleRatioMultiplier.x,ig.sizeHandler.scaleRatioMultiplier.y);
c=ig.domHandler.getElementById("#"+e);
if(ig.ua.mobile)var m=this.dynamicClickableEntityDivs[e].entity_pos_x,
r=this.dynamicClickableEntityDivs[e].entity_pos_y,j=this.dynamicClickableEntityDivs[e].width,f=this.dynamicClickableEntityDivs[e].height,s=Math.floor(m*this.scaleRatioMultiplier.x)+"px",r=Math.floor(r*this.scaleRatioMultiplier.y)+"px",j=Math.floor(j*this.scaleRatioMultiplier.x)+"px",d=Math.floor(f*this.scaleRatioMultiplier.y)+"px";
else var f=ig.domHandler.getElementById("#canvas"),f=ig.domHandler.getOffsets(f),s=f.left,l=f.top,m=this.dynamicClickableEntityDivs[e].entity_pos_x,r=this.dynamicClickableEntityDivs[e].entity_pos_y,
j=this.dynamicClickableEntityDivs[e].width,f=this.dynamicClickableEntityDivs[e].height,s=Math.floor(s+m*d)+"px",r=Math.floor(l+r*d)+"px",j=Math.floor(j*d)+"px",d=Math.floor(f*d)+"px";
ig.domHandler.css(c,{
"float":"left",position:"absolute",left:s,top:r,width:j,height:d,"z-index":3
})
}
},resize:function(){
this.sizeCalcs();
this.resizeLayers()
},reorient:function(){
if(ig.ua.mobile){
var c=this.portraitMode?window.innerHeight<window.innerWidth:window.innerHeight>window.innerWidth,d=this.domHandler.getElementById("#orientate"),
e=this.domHandler.getElementById("#game");
c?(this.domHandler.show(d),this.domHandler.hide(e)):(this.domHandler.show(e),this.domHandler.hide(d))
}ig.ua.mobile?(this.resize(),this.resizeAds()):this.resize()
},resizeAds:function(){
for(var c in this.adsToResize){
var d=ig.domHandler.getElementById("#"+c),e=ig.domHandler.getElementById("#"+c+"-Box"),f=(window.innerWidth-this.adsToResize[c]["box-width"])/2+"px",j=(window.innerHeight-this.adsToResize[c]["box-height"])/2+"px";
d&&ig.domHandler.css(d,{
width:window.innerWidth,
height:window.innerHeight
});
e&&ig.domHandler.css(e,{
left:f,top:j
})
}
},samsungFix:function(){
ig.ua.android&&!(4.2>parseFloat(navigator.userAgent.slice(navigator.userAgent.indexOf("Android")+8,navigator.userAgent.indexOf("Android")+11)))&&(!(0>navigator.userAgent.indexOf("GT"))&&!(0<navigator.userAgent.indexOf("Chrome"))&&!(0<navigator.userAgent.indexOf("Firefox")))&&(document.addEventListener("touchstart",function(c){
c.preventDefault();
return!1
},!1),document.addEventListener("touchmove",function(c){
c.preventDefault();

return!1
},!1),document.addEventListener("touchend",function(c){
c.preventDefault();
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
document.ontouchmove=function(c){
window.scrollTo(0,1);
c.preventDefault()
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
},run:function(c,d){
if(this.apiAvailable[c])this.apiAvailable[c](d)
}
})
});
ig.baked=!0;

ig.module("plugins.audio.sound-player").defines(function(){
SoundPlayer=ig.Class.extend({
tagName:"SoundPlayer",stayMuteFlag:!1,debug:!1,init:function(){
this.debug&&console.log(this.tagName)
},play:function(c){
this.debug&&console.log("play sound ",c)
},stop:function(){
this.debug&&console.log("stop sound ")
},volume:function(){
this.debug&&console.log("set volume")
},mute:function(c){
this.debug&&console.log("mute");
"undefined"===typeof c?this.stayMuteFlag=!0:c&&(this.stayMuteFlag=!0)
},unmute:function(c){
this.debug&&
console.log("unmute");
"undefined"===typeof c?this.stayMuteFlag=!1:c&&(this.stayMuteFlag=!1)
}
})
});
ig.baked=!0;

ig.module("plugins.audio.impact-music-player").requires("plugins.audio.sound-player").defines(function(){
ImpactMusicPlayer=SoundPlayer.extend({
tagName:"ImpactMusicPlayer",bgmPlaying:!1,soundList:{

},init:function(c,d){
this.parent(c,d);
for(var e in c)this.soundList[e]=e,ig.music.add(c[e].path+".*",e);
d&&d.loop&&(ig.music.loop=d.loop)
},play:function(c){
this.stayMuteFlag||(this.bgmPlaying=!0,"undefined"===typeof c?ig.music.play(c):ig.music.play())
},stop:function(){
this.bgmPlaying=!1;
ig.music.pause()
},
volume:function(c){
console.log("impactmusic:",c);
ig.music.volume=0>c?0:isNaN(c)?1:1<c?1:c
},getVolume:function(){
return ig.music.volume
},mute:function(c){
this.parent(c);
this.bgmPlaying&&this.stop()
},unmute:function(c){
this.parent(c);
this.play()
}
})
});
ig.baked=!0;

ig.module("plugins.audio.impact-sound-player").requires("plugins.audio.sound-player").defines(function(){
ImpactSoundPlayer=SoundPlayer.extend({
tagName:"ImpactSoundPlayer",soundList:{

},init:function(c,d){
this.parent(c,d);
for(var e in c){
var f=new ig.Sound(c[e].path+".*");
this.soundList[e]=f
}
},play:function(c){
this.stayMuteFlag||("object"===typeof c?(console.log(c+" exists"),c.play()):"string"===typeof c&&this.soundList[c].play())
},stop:function(c){
this.parent(c);
c.stop()
},volume:function(c){
ig.soundManager.volume=
0>c?0:isNaN(c)?1:1<c?1:c
},getVolume:function(){
return ig.soundManager.volume
},mute:function(c){
this.parent(c);
ig.Sound.enabled=!1
},unmute:function(c){
this.parent(c);
ig.Sound.enabled=!0
}
})
});
ig.baked=!0;

ig.module("plugins.audio.howler-player").requires("plugins.audio.sound-player").defines(function(){
HowlerPlayer=SoundPlayer.extend({
tagName:"HowlerPlayer",soundList:{

},init:function(c,d){
this.parent(c,d);
for(var e in c){
var f=c[e].path,f=new Howl({
src:[f+"."+ig.Sound.FORMAT.OGG.ext,f+"."+ig.Sound.FORMAT.MP3.ext]
});
this.soundList[e]=f
}
},play:function(c){
this.stayMuteFlag||("object"===typeof c?c.play():"string"===typeof c&&this.soundList[c].play())
},stop:function(c){
this.parent(c);
"object"===typeof c?
c.stop():"string"===typeof c&&this.soundList[c].stop()
},volume:function(c){
for(var d in this.soundList){
if(0>c){
this.soundList[d].volume(0);
break
}isNaN(c)?this.soundList[d].volume(1):1<c?this.soundList[d].volume(1):this.soundList[d].volume(c)
}
},getVolume:function(){
for(var c in this.soundList)return this.soundList[c].volume()
},mute:function(c){
this.parent(c);
Howler.mute(!0)
},unmute:function(c){
this.parent(c);
Howler.mute(!1)
}
})
});
ig.baked=!0;

ig.module("plugins.audio.howler-music-player").requires("plugins.audio.sound-player").defines(function(){
HowlerMusicPlayer=SoundPlayer.extend({
tagName:"HowlerMusicPlayer",bgmPlaying:!1,soundList:{

},init:function(c,d){
this.parent(c,d);
for(var e in c){
var f=c[e].path,f=new Howl({
src:[f+"."+ig.Sound.FORMAT.OGG.ext,f+"."+ig.Sound.FORMAT.MP3.ext],loop:!0,autoplay:!1,onend:function(){

}.bind(this)
});
this.soundList[e]=f
}
},play:function(c){
if(!this.stayMuteFlag&&!this.bgmPlaying)if("object"===typeof c)this.bgmPlaying=
!0,c.play();
else if("string"===typeof c)this.bgmPlaying=!0,this.soundList[c].play();
else for(var d in this.soundList){
this.soundList[d].play();
this.bgmPlaying=!0;
break
}
},stop:function(c){
this.parent(c);
if(this.bgmPlaying){
for(var d in this.soundList)this.soundList[d].stop();
this.bgmPlaying=!1
}
},volume:function(c){
console.log("howler",c);
for(var d in this.soundList){
if(0>c){
this.soundList[d].volume(0);
break
}isNaN(c)?this.soundList[d].volume(1):1<c?this.soundList[d].volume(1):this.soundList[d].volume(c)
}
},
getVolume:function(){
for(var c in this.soundList)return this.soundList[c].volume()
},mute:function(c){
this.parent(c);
Howler.mute(!0)
},unmute:function(c){
this.parent(c);
Howler.mute(!1)
}
})
});
ig.baked=!0;

ig.module("plugins.audio.jukebox-player").requires("plugins.audio.sound-player").defines(function(){
JukeboxPlayer=SoundPlayer.extend({
tagName:"JukeboxPlayer",bgmPlaying:!1,soundList:{

},jukeboxPlayer:null,pausePosition:0,premuteVolume:0,minVolume:0.0010,init:function(c,d){
this.parent(c,d);
for(var e in c){
this.soundList[e]=e;
var f=c[e].path;
this.jukeboxPlayer=new jukebox.Player({
resources:[f+"."+ig.Sound.FORMAT.OGG.ext,f+"."+ig.Sound.FORMAT.MP3.ext],autoplay:!1,spritemap:{
music:{
start:c[e].startMp3,
end:c[e].endMp3,loop:!0
}
}
})
}
},play:function(){
this.stayMuteFlag||(this.bgmPlaying=!0,this.pausePosition?(console.log("resume"),this.jukeboxPlayer.resume(this.pausePosition)):(console.log("play"),this.jukeboxPlayer.play(this.jukeboxPlayer.settings.spritemap.music.start,!0)),this.premuteVolume=this.getVolume())
},stop:function(){
this.bgmPlaying=!1;
this.pausePosition=this.jukeboxPlayer.pause()
},volume:function(c){
console.log("jukebox:",c);
0>=c?this.jukeboxPlayer.setVolume(this.minVolume):isNaN(c)?this.jukeboxPlayer.setVolume(1):
1<c?this.jukeboxPlayer.setVolume(1):this.jukeboxPlayer.setVolume(c)
},getVolume:function(){
return this.jukeboxPlayer.getVolume()
},mute:function(c){
this.parent(c);
this.bgmPlaying&&(console.log("jukebox",this.premuteVolume),this.stayMuteFlag||(this.premuteVolume=this.getVolume()),this.jukeboxPlayer.pause(),this.jukeboxPlayer.setVolume(this.minVolume))
},unmute:function(c){
this.parent(c);
this.stayMuteFlag||(console.log("jukebox",this.premuteVolume),this.jukeboxPlayer.setVolume(this.premuteVolume),this.jukeboxPlayer.resume())
}
})
});

ig.baked=!0;

ig.module("plugins.audio.webaudio-music-player").requires("plugins.audio.sound-player").defines(function(){
WebaudioMusicPlayer=SoundPlayer.extend({
tagName:"WebaudioMusicPlayer",bgmPlaying:!1,isSupported:!1,muteFlag:!1,pausedTime:0,webaudio:null,useHTML5Audio:!1,audio:null,inactiveAudio:null,codecs:null,_volume:0.5,soundList:{

},init:function(c){
this.webaudio={
compatibility:{

},gainNode:null,buffer:null,source_loop:{

},source_once:{

}
};
try{
this.AudioContext=window.AudioContext||window.webkitAudioContext,this.webaudio.context=
new this.AudioContext,this.isSupported=!0
}catch(d){
console.log("Web Audio API not supported in this browser."),this.webaudio=null,this.useHTML5Audio=!0
}if(this.useHTML5Audio)if("undefined"!==typeof Audio)try{
new Audio
}catch(e){
this.useHTML5Audio=!1
}else this.useHTML5Audio=!1;
this.useHTML5Audio&&(this.audio=new Audio,this.isSupported=!0,this.initHTML5Audio(c));
if(!this.isSupported)return null;
this.webaudio&&this.initWebAudio(c)
},initWebAudio:function(c){
ig.ua.iOS&&this.initIOSWebAudioUnlock();
this.webaudio.gainNode=
this.webaudio.context.createGain();
this.webaudio.gainNode.connect(this.webaudio.context.destination);
this.webaudio.gainNode.gain.value=this._volume;
var d="start",e="stop",f=this.webaudio.context.createBufferSource();
"function"!==typeof f.start&&(d="noteOn");
this.webaudio.compatibility.start=d;
"function"!==typeof f.stop&&(e="noteOff");
this.webaudio.compatibility.stop=e;
for(var j in c){
this.soundList[j]=j;
d=c[j].path;
c=d+"."+ig.Sound.FORMAT.MP3.ext;
var m=d+"."+ig.Sound.FORMAT.OGG.ext;
ig.ua.mobile?ig.ua.iOS&&
(m=c):(d=navigator.userAgent.toLowerCase(),-1!=d.indexOf("safari")&&-1>=d.indexOf("chrome")&&(m=c));
var r=new XMLHttpRequest;
r.open("GET",m,!0);
r.responseType="arraybuffer";
r.onload=function(){
this.webaudio.context.decodeAudioData(r.response,function(c){
this.webaudio.buffer=c;
this.webaudio.source_loop={

};
this.bgmPlaying?this.play():this.stop()
}.bind(this),function(){
console.log('Error decoding audio "'+m+'".')
})
}.bind(this);
r.send();
break
}
},initIOSWebAudioUnlock:function(){
if(this.webaudio){
webaudio=
this.webaudio;
var c=function(){
var d=webaudio.context,e=d.createBuffer(1,1,22050),f=d.createBufferSource();
f.buffer=e;
f.connect(d.destination);
"undefined"===typeof f.start?f.noteOn(0):f.start(0);
setTimeout(function(){
(f.playbackState===f.PLAYING_STATE||f.playbackState===f.FINISHED_STATE)&&window.removeEventListener("touchend",c,!1)
},0)
};
window.addEventListener("touchend",c,!1)
}
},initHTML5Audio:function(c){
if(this.useHTML5Audio&&this.audio){
var d=this.audio;
this.codecs={

};
this.codecs={
mp3:!!d.canPlayType("audio/mpeg;
").replace(/^no$/,
""),opus:!!d.canPlayType('audio/ogg;
 codecs="opus"').replace(/^no$/,""),ogg:!!d.canPlayType('audio/ogg;
 codecs="vorbis"').replace(/^no$/,""),wav:!!d.canPlayType('audio/wav;
 codecs="1"').replace(/^no$/,""),aac:!!d.canPlayType("audio/aac;
").replace(/^no$/,""),m4a:!!(d.canPlayType("audio/x-m4a;
")||d.canPlayType("audio/m4a;
")||d.canPlayType("audio/aac;
")).replace(/^no$/,""),mp4:!!(d.canPlayType("audio/x-mp4;
")||d.canPlayType("audio/mp4;
")||d.canPlayType("audio/aac;
")).replace(/^no$/,""),weba:!!d.canPlayType('audio/webm;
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
for(var e in c){
this.soundList[e]=e;
var f=c[e].path,d=f+"."+ig.Sound.FORMAT.OGG.ext,f=f+"."+ig.Sound.FORMAT.MP3.ext,j=null;
this.codecs[ig.Sound.FORMAT.OGG.ext.toLowerCase()]?j=d:this.codecs[ig.Sound.FORMAT.MP3.ext.toLowerCase()]&&(j=f);
if(j){
ig.ua.mobile?ig.ua.iOS&&(j=f):(c=navigator.userAgent.toLowerCase(),-1!=c.indexOf("safari")&&-1>=c.indexOf("chrome")&&(j=f));
this.audio.addEventListener("error",function(){
this.audio.error&&
4===this.audio.error.code&&(this.isSupported=!1)
},!1);
this.audio.src=j;
this.audio._pos=0;
this.audio.preload="auto";
this.audio.volume=this._volume;
this.inactiveAudio=new Audio;
this.inactiveAudio.src=j;
this.inactiveAudio._pos=0;
this.inactiveAudio.preload="auto";
this.inactiveAudio.volume=this._volume;
this.inactiveAudio.load();
var m=function(){
this._duration=this.audio.duration;
this._loaded||(this._loaded=!0);
this.bgmPlaying?this.play():this.stop();
this.audio.removeEventListener("canplaythrough",m,!1)
}.bind(this);

this.audio.addEventListener("canplaythrough",m,!1);
this.audio.load();
break
}
}
}
},play:function(c){
if(this.isSupported)if(this.bgmPlaying=!0,this.webaudio)if(this.webaudio.buffer){
if(!this.muteFlag&&(this.bgmPlaying=!0,!this.webaudio.source_loop._playing)){
this.webaudio.source_loop=this.webaudio.context.createBufferSource();
this.webaudio.source_loop.buffer=this.webaudio.buffer;
this.webaudio.source_loop.loop=!0;
this.webaudio.source_loop.connect(this.webaudio.gainNode);
isNaN(c)&&(c=0,this.pausedTime&&
(c=this.pausedTime));
this.webaudio.source_loop._startTime=this.webaudio.context.currentTime;
if("noteOn"===this.webaudio.compatibility.start)this.webaudio.source_once=this.webaudio.context.createBufferSource(),this.webaudio.source_once.buffer=this.webaudio.buffer,this.webaudio.source_once.connect(this.webaudio.gainNode),this.webaudio.source_once.noteGrainOn(0,c,this.webaudio.buffer.duration-c),this.webaudio.source_loop[this.webaudio.compatibility.start](this.webaudio.context.currentTime+(this.webaudio.buffer.duration-
c));
else this.webaudio.source_loop[this.webaudio.compatibility.start](0,c);
this.webaudio.source_loop._playing=!0
}
}else this.bgmPlaying=!0;
else if(this.audio){
var d=this.audio;
if(!this.muteFlag){
this.bgmPlaying=!0;
isNaN(c)&&(c=0,this.pausedTime&&(c=this.pausedTime));
var e=this._duration-c;
this._onEndTimer&&(clearTimeout(this._onEndTimer),this._onEndTimer=null);
this._onEndTimer=setTimeout(function(){
this.audio.currentTime=0;
this.audio.pause();
this.pausedTime=0;
if(this.inactiveAudio){
var c=this.audio;

this.audio=this.inactiveAudio;
this.inactiveAudio=c
}this.play()
}.bind(this),1E3*e+this.playDelay);
4===d.readyState||!d.readyState&&navigator.isCocoonJS?(d.readyState=4,d.currentTime=c,d.muted=this.muteFlag||d.muted,d.volume=this._volume,setTimeout(function(){
d.play()
},0)):(clearTimeout(this._onEndTimer),this._onEndTimer=null,function(){
var c=function(){
this.play();
d.removeEventListener("canplaythrough",c,!1)
}.bind(this);
d.addEventListener("canplaythrough",c,!1)
}())
}
}
},stop:function(){
this.bgmPlaying=
!1;
if(this.isSupported)if(this.webaudio){
if(this.webaudio.source_loop._playing&&(this.webaudio.source_loop[this.webaudio.compatibility.stop](0),this.webaudio.source_loop._playing=!1,this.pausedTime+=this.webaudio.context.currentTime-this.webaudio.source_loop._startTime,this.pausedTime%=this.webaudio.source_loop.buffer.duration,this.webaudio.source_loop._startTime=0,"noteOn"===this.webaudio.compatibility.start))this.webaudio.source_once[this.webaudio.compatibility.stop](0)
}else if(this.audio){
var c=
this.audio;
this.pausedTime=c.currentTime;
c.currentTime=0;
c.pause();
clearTimeout(this._onEndTimer);
this._onEndTimer=null
}
},volume:function(c){
this.isSupported&&(this._volume=c,0>this._volume?this._volume=0:1<this._volume&&(this._volume=1),this.webaudio?this.webaudio.gainNode&&(this.webaudio.gainNode.gain.value=this._volume):this.audio&&(this.audio.volume=this._volume,this.inactiveAudio&&(this.inactiveAudio.volume=this._volume)))
},getVolume:function(){
return!this.isSupported?0:this._volume
},mute:function(c){
this.parent(c);

!1==this.muteFlag&&(this.muteFlag=!0,this.bgmPlaying&&(this.stop(),this.bgmPlaying=!0))
},unmute:function(c){
this.parent(c);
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
},buttonSound:{
path:"media/audio/play/click"
},swipeSound:{
path:"media/audio/play/swipe"
},countSound:{
path:"media/audio/play/count"
},planeSound:{
path:"media/audio/play/plane"
}
},bgm:{
background:{
path:"media/audio/bgm",startOgg:0,
endOgg:21.463,startMp3:0,endMp3:21.463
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
muteSFX:function(c){
this.sfxPlayer&&this.sfxPlayer.mute(c)
},muteBGM:function(c){
this.bgmPlayer&&this.bgmPlayer.mute(c)
},unmuteSFX:function(c){
this.sfxPlayer&&this.sfxPlayer.unmute(c)
},unmuteBGM:function(c){
this.bgmPlayer&&this.bgmPlayer.unmute(c)
},muteAll:function(c){
this.muteSFX(c);
this.muteBGM(c)
},unmuteAll:function(c){
this.unmuteSFX(c);
this.unmuteBGM(c)
},forceMuteAll:function(){
this.focusBlurMute||this.muteAll(!1);
this.focusBlurMute=!0
},forceUnMuteAll:function(){
this.focusBlurMute&&(this.unmuteAll(!1),
this.focusBlurMute=!1)
},initWindowHandler:function(){
"true"===ig.domHandler.getQueryVariable("webview")?($(window).focus(function(){
ig.game&&ig.game.resumeGame();
ig.soundHandler&&ig.soundHandler.forceUnMuteAll()
}),$(window).blur(function(){
ig.game&&ig.game.pauseGame();
ig.soundHandler&&ig.soundHandler.forceMuteAll()
})):(window.onfocus=function(){
ig.game&&ig.game.resumeGame();
ig.soundHandler&&ig.soundHandler.forceUnMuteAll()
},window.onblur=function(){
ig.game&&ig.game.pauseGame();
ig.soundHandler&&ig.soundHandler.forceMuteAll()
})
},
initPowerButtonFix:function(){
var c=this.getHiddenProp();
c&&(c=c.replace(/[H|h]idden/,"")+"visibilitychange",document.addEventListener(c,this.visChange));
window.addEventListener("pagehide",function(){
ig.game&&ig.game.pauseGame();
ig.soundHandler&&ig.soundHandler.forceMuteAll()
},!1);
window.addEventListener("pageshow",function(){
ig.game&&ig.game.resumeGame();
ig.soundHandler&&ig.soundHandler.forceUnMuteAll()
},!1)
},getHiddenProp:function(){
var c=["webkit","moz","ms","o"];
if("hidden"in document)return"hidden";

for(var d=0;
d<c.length;
d++)if(c[d]+"Hidden"in document)return c[d]+"Hidden";
return null
},isHidden:function(){
var c=this.getHiddenProp();
return!c?!1:document[c]
},visChange:function(){
ig.soundHandler.isHidden()?(ig.ua.mobile&&ig.game&&ig.game.pauseGame(),ig.soundHandler&&ig.soundHandler.forceMuteAll()):(ig.ua.mobile&&ig.game&&ig.game.resumeGame(),ig.soundHandler&&ig.soundHandler.forceUnMuteAll())
},saveVolume:function(){
this.sfxPlayer&&ig.game.io.storageSet("soundVolume",this.sfxPlayer.getVolume());

this.bgmPlayer&&ig.game.io.storageSet("musicVolume",this.bgmPlayer.getVolume())
},forceLoopBGM:function(){
var c;
if(!this.focusBlurMute&&this.bgmPlayer.bgmPlaying&&this.bgmPlayer){
var d=this.bgmPlayer.jukeboxPlayer;
if(d){
null!=window.mozInnerScreenX&&/firefox/.test(navigator.userAgent.toLowerCase());
c=Boolean(window.chrome);
!window.chrome&&/safari/.test(navigator.userAgent.toLowerCase());
var e=0.1;
ig.ua.mobile&&(e=0.115,ig.ua.android&&(e=0.45,c&&(e=0.3)));
d.settings.spritemap.music&&(c=d.settings.spritemap.music.end-
e,d.getCurrentTime()>=c&&(c=d.settings.spritemap.music.start,ig.ua.android?this.forcelooped||(d.play(c,!0),this.forcelooped=!0,setTimeout(function(){
ig.soundHandler.forcelooped=!1
},e)):d.setCurrentTime(c)))
}else"ImpactMusicPlayer"==this.bgmPlayer.tagName&&(null!=window.mozInnerScreenX&&/firefox/.test(navigator.userAgent.toLowerCase()),c=Boolean(window.chrome),!window.chrome&&/safari/.test(navigator.userAgent.toLowerCase()),e=0.1,ig.ua.mobile&&(e=0.115,ig.ua.android&&(e=0.45,c&&(e=0.3))),d=0,"mp3"==
ig.soundManager.format.ext&&(d=0.05),ig.music.currentTrack&&(c=ig.music.currentTrack.duration-e,ig.music.currentTrack.currentTime>=c&&(ig.ua.android?this.forcelooped||(ig.music.currentTrack.pause(),ig.music.currentTrack.currentTime=d,ig.music.currentTrack.play(),this.forcelooped=!0,setTimeout(function(){
ig.soundHandler.forcelooped=!1
},e)):ig.music.currentTrack.currentTime=d)))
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
},isSet:function(c){
return null!==this.get(c)
},initUnset:function(c,d){
null===this.get(c)&&this.set(c,d)
},get:function(c){
if(!this.isCapable())return null;
try{
return JSON.parse(localStorage.getItem(c))
}catch(d){
return window.localStorage.getItem(c)
}
},
getInt:function(c){
return~~this.get(c)
},getFloat:function(c){
return parseFloat(this.get(c))
},getBool:function(c){
return!!this.get(c)
},key:function(c){
return this.isCapable()?window.localStorage.key(c):null
},set:function(c,d){
if(!this.isCapable())return null;
try{
window.localStorage.setItem(c,JSON.stringify(d))
}catch(e){
console.log(e)
}
},setHighest:function(c,d){
d>this.getFloat(c)&&this.set(c,d)
},remove:function(c){
if(!this.isCapable())return null;
window.localStorage.removeItem(c)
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
for(var c in this.bindings){
this[c]=c;
for(var d=0;
d<this.bindings[c].length;
d++)ig.input.bind(this.bindings[c][d],c)
}
},getPos:function(){
if(ig.ua.mobile)var c=ig.input.mouse.x/ig.sizeHandler.sizeRatio.x,d=ig.input.mouse.y/ig.sizeHandler.sizeRatio.y;
else c=ig.input.mouse.x,d=ig.input.mouse.y;
return new Vector2(c,d)
}
})
});

ig.baked=!0;
ig.module("plugins.io.keyboard").defines(function(){
Keyboard=ig.Class.extend({
bindings:{
jump:[ig.KEY.W,ig.KEY.UP_ARROW],moveright:[ig.KEY.D,ig.KEY.RIGHT_ARROW],moveleft:[ig.KEY.A,ig.KEY.LEFT_ARROW],shoot:[ig.KEY.S,ig.KEY.DOWN_ARROW,ig.KEY.SPACE]
},init:function(){
for(var c in this.bindings){
this[c]=c;
for(var d=0;
d<this.bindings[c].length;
d++)ig.input.bind(this.bindings[c][d],c)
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
var c=navigator.getGamepads||navigator.webkitGetGamepads;
c&&(!navigator.getGamepads&&navigator.webkitGetGamepads&&(navigator.getGamepads=navigator.webkitGetGamepads),this.list=navigator.getGamepads());
this.isSupported=c
}
},isAvailable:function(){
return this.isInit&&this.isSupported
},buttonPressed:function(c){
return"object"==typeof c?c.pressed:
1==c
},buttonDown:function(c){
if(c=this.bindings[c])this.states[c]=!0,this.downLocks[c]||(this.presses[c]=!0,this.downLocks[c]=!0)
},buttonUp:function(c){
if((c=this.bindings[c])&&this.downLocks[c]&&!this.upLocks[c])this.states[c]=!1,this.releases[c]=!0,this.upLocks[c]=!0
},clearPressed:function(){
for(var c in this.releases)this.states[c]=!1,this.downLocks[c]=!1;
this.releases={

};
this.presses={

};
this.upLocks={

}
},bind:function(c,d){
this.bindings[c]=d
},unbind:function(c){
this.releases[this.bindings[c]]=
!0;
this.bindings[c]=null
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
},state:function(c){
return this.states[c]
},pressed:function(c){
return this.presses[c]
},released:function(c){
return this.releases[c]
},clamp:function(c,d,e){
return c<d?d:c>e?e:c
},pollGamepads:function(){
if(this.isSupported){
this.leftStick.x=0;
this.leftStick.y=0;
this.rightStick.x=0;
this.rightStick.y=0;
this.list=navigator.getGamepads();
for(var c in this.bindings){
for(var d=
!1,e=0;
e<this.list.length;
e++){
var f=this.list[e];
if(f&&f.buttons&&this.buttonPressed(f.buttons[c])){
d=!0;
break
}
}d?this.buttonDown(c):this.buttonUp(c)
}for(e=0;
e<this.list.length;
e++)if((f=this.list[e])&&f.axes){
c=f.axes[ig.GAMEPADINPUT.AXIS_LEFT_JOYSTICK_X];
var d=f.axes[ig.GAMEPADINPUT.AXIS_LEFT_JOYSTICK_Y],j=f.axes[ig.GAMEPADINPUT.AXIS_RIGHT_JOYSTICK_X],f=f.axes[ig.GAMEPADINPUT.AXIS_RIGHT_JOYSTICK_Y];
this.leftStick.x+=isNaN(c)?0:c;
this.leftStick.y+=isNaN(d)?0:d;
this.rightStick.x+=isNaN(j)?0:j;
this.rightStick.y+=
isNaN(f)?0:f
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
for(var c in this.bindings)for(var d=0;
d<this.bindings[c].length;
d++)ig.gamepadInput.bind(this.bindings[c][d],c)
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
for(var c=[],d=0;
d<ig.multitouchInput.touches.length;
d++){
var e=ig.multitouchInput.touches[d];
c.push({
x:e.x,y:e.y
})
}return c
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
},touchmove:function(c){
if(ig.ua.touchDevice){
var d=parseInt(ig.system.canvas.offsetWidth)||ig.system.realWidth,e=parseInt(ig.system.canvas.offsetHeight)||
ig.system.realHeight,d=ig.system.scale*(d/ig.system.realWidth),e=ig.system.scale*(e/ig.system.realHeight);
if(c.touches){
for(;
0<this.touches.length;
)this.touches.pop();
!this.multitouchCapable&&1<c.touches.length&&(this.multitouchCapable=!0);
var f={
left:0,top:0
};
ig.system.canvas.getBoundingClientRect&&(f=ig.system.canvas.getBoundingClientRect());
for(var j=0;
j<c.touches.length;
j++){
var m=c.touches[j];
m&&this.touches.push({
x:(m.clientX-f.left)/d,y:(m.clientY-f.top)/e
})
}
}else this.windowMove(c)
}
},touchdown:function(c){
var d=
parseInt(ig.system.canvas.offsetWidth)||ig.system.realWidth,e=parseInt(ig.system.canvas.offsetHeight)||ig.system.realHeight,d=ig.system.scale*(d/ig.system.realWidth),e=ig.system.scale*(e/ig.system.realHeight);
if(window.navigator.msPointerEnabled)this.windowKeyDown(c);
else if(ig.ua.touchDevice&&c.touches){
for(;
0<this.touches.length;
)this.touches.pop();
!this.multitouchCapable&&1<c.touches.length&&(this.multitouchCapable=!0);
var f={
left:0,top:0
};
ig.system.canvas.getBoundingClientRect&&(f=ig.system.canvas.getBoundingClientRect());

for(var j=0;
j<c.touches.length;
j++){
var m=c.touches[j];
m&&this.touches.push({
x:(m.clientX-f.left)/d,y:(m.clientY-f.top)/e
})
}
}
},touchup:function(c){
var d=parseInt(ig.system.canvas.offsetWidth)||ig.system.realWidth;
parseInt(ig.system.canvas.offsetHeight);
d=ig.system.scale*(d/ig.system.realWidth);
if(window.navigator.msPointerEnabled)this.windowKeyUp(c);
else{
this.lastEventUp=c;
var e={
left:0,top:0
};
ig.system.canvas.getBoundingClientRect&&(e=ig.system.canvas.getBoundingClientRect());
if(ig.ua.touchDevice){
c=
(c.changedTouches[0].clientX-e.left)/d;
for(d=0;
d<this.touches.length;
d++)this.touches[d].x>=c-40&&this.touches[d].x<=c+40&&this.touches.splice(d,1)
}
}
},windowKeyDown:function(c){
var d=parseInt(ig.system.canvas.offsetWidth)||ig.system.realWidth,e=parseInt(ig.system.canvas.offsetHeight)||ig.system.realHeight,d=ig.system.scale*(d/ig.system.realWidth),e=ig.system.scale*(e/ig.system.realHeight);
if(window.navigator.msPointerEnabled){
var f={
left:0,top:0
};
ig.system.canvas.getBoundingClientRect&&(f=ig.system.canvas.getBoundingClientRect());

c=c.changedTouches?c.changedTouches:[c];
for(var j=0;
j<c.length;
++j){
for(var m=c[j],r="undefined"!=typeof m.identifier?m.identifier:"undefined"!=typeof m.pointerId?m.pointerId:1,s=(m.clientX-f.left)/d,m=(m.clientY-f.top)/e,l=0;
l<this.touches.length;
++l)this.touches[l].identifier==r&&this.touches.splice(l,1);
this.touches.push({
x:s,y:m,identifier:r
})
}for(d=0;
d<this.touches.length;
d++);

}
},windowKeyUp:function(c){
c="undefined"!=typeof c.identifier?c.identifier:"undefined"!=typeof c.pointerId?c.pointerId:
1;
for(var d=0;
d<this.touches.length;
++d)this.touches[d].identifier==c&&this.touches.splice(d,1);
for(;
0<this.touches.length;
)this.touches.pop()
},windowMove:function(c){
var d=parseInt(ig.system.canvas.offsetWidth)||ig.system.realWidth,e=parseInt(ig.system.canvas.offsetHeight)||ig.system.realHeight,d=ig.system.scale*(d/ig.system.realWidth),e=ig.system.scale*(e/ig.system.realHeight),f={
left:0,top:0
};
ig.system.canvas.getBoundingClientRect&&(f=ig.system.canvas.getBoundingClientRect());
if(window.navigator.msPointerEnabled)for(var j=
"undefined"!=typeof c.identifier?c.identifier:"undefined"!=typeof c.pointerId?c.pointerId:1,m=0;
m<this.touches.length;
++m)if(this.touches[m].identifier==j){
var r=(c.clientY-f.top)/e;
this.touches[m].x=(c.clientX-f.left)/d;
this.touches[m].y=r
}
}
})
});
ig.baked=!0;

ig.module("plugins.fake-storage").requires("impact.game").defines(function(){
ig.FakeStorage=ig.Class.extend({
tempData:{

},init:function(){
ig.FakeStorage.instance=this
},initUnset:function(c,d){
null===this.get(c)&&this.set(c,d)
},set:function(c,d){
this.tempData[c]=d
},setHighest:function(c,d){
d>this.getFloat(c)&&this.set(c,d)
},get:function(c){
return this.tempData[c]
},getInt:function(c){
return~~this.get(c)
},getFloat:function(c){
return parseFloat(this.get(c))
},getBool:function(c){
return!!this.get(c)
},isSet:function(c){
return null!==
this.get(c)
},remove:function(){
delete this.tempData.key
},clear:function(){
this.tempData={

}
}
})
});
ig.baked=!0;

ig.module("plugins.io.io-manager").requires("plugins.io.storage","plugins.io.mouse","plugins.io.keyboard","plugins.io.gamepad","plugins.io.multitouch","plugins.io.multitouch-input","plugins.io.gamepad-input","plugins.fake-storage").defines(function(){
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
try{
window.localStorage.setItem("test","test"),this.storage=new ig.Storage
}catch(c){
console.log("using fake storage"),this.storage=new ig.FakeStorage
}
},initMouse:function(){
this.mouse=new Mouse
},initKeyboard:function(){
this.keyboard=new Keyboard
},initMultitouch:function(){
this.multitouch=new Multitouch
},initGamepad:function(){
this.gamepad=new Gamepad
},press:function(c){
return ig.input.pressed(c)||
this.gamepad.press(c)?!0:!1
},held:function(c){
return ig.input.state(c)||this.gamepad.state(c)?!0:!1
},release:function(c){
return ig.input.released(c)||this.gamepad.released(c)?!0:!1
},getClickPos:function(){
return this.mouse.getPos()
},getTouchesPos:function(){
return this.multitouch.getTouchesPos()
},checkOverlap:function(c,d,e,f,j){
return c.x>d+f||c.x<d||c.y>e+j||c.y<e?!1:!0
},_supportsLocalStorage:function(){
try{
return localStorage.setItem("test","test"),localStorage.removeItem("test"),this.localStorageSupport=
"localStorage"in window&&null!==window.localStorage
}catch(c){
return this.localStorageSupport
}
},storageIsSet:function(c){
return!this.localStorageSupport?null:this.storage.isSet(c)
},storageGet:function(c){
return!this.localStorageSupport?null:this.storage.get(c)
},storageSet:function(c,d){
if(!this.localStorageSupport)return null;
this.storage.set(c,d)
},assert:function(c,d,e){
if(d!==e)throw"actualValue:"+d+" not equal to testValue:"+e+" at "+c;

}
})
});
ig.baked=!0;

ig.module("plugins.splash-loader").requires("impact.loader","impact.animation").defines(function(){
ig.SplashLoader=ig.Loader.extend({
splashDesktop:new ig.Image("media/graphics/splash/desktop/loading-page.png"),splashMobile:new ig.Image("media/graphics/splash/mobile/loading-page.png"),loadborder:new ig.Image("media/graphics/splash/loading-border.png",219,39),loadImage:new ig.Image("media/graphics/splash/loading-bar.png"),loadImageSize:{
x:211,y:32
},resources:[new ig.Sound("media/audio/bgm.mp3"),new ig.Sound("media/audio/bgm.ogg"),
new ig.Sound("media/audio/branding/splash/opening.mp3"),new ig.Sound("media/audio/branding/splash/opening.ogg"),new ig.Sound("media/audio/opening/ching.mp3"),new ig.Sound("media/audio/opening/ching.ogg"),new ig.Sound("media/audio/opening/kittyopening.mp3"),new ig.Sound("media/audio/opening/kittyopening.ogg"),new ig.Sound("media/audio/opening/opening.mp3"),new ig.Sound("media/audio/opening/opening.ogg"),new ig.Sound("media/audio/play/click.mp3"),new ig.Sound("media/audio/play/click.ogg"),new ig.Sound("media/audio/play/count.mp3"),
new ig.Sound("media/audio/play/count.ogg"),new ig.Sound("media/audio/play/plane.mp3"),new ig.Sound("media/audio/play/plane.ogg"),new ig.Sound("media/audio/play/static.mp3"),new ig.Sound("media/audio/play/static.ogg"),new ig.Sound("media/audio/play/swipe.mp3"),new ig.Sound("media/audio/play/swipe.ogg"),new ig.Sound("media/audio/start.mp3"),new ig.Sound("media/audio/start.ogg"),new ig.Image("media/fonts/font-timer.png"),new ig.Image("media/graphics/backgrounds/desktop/background.jpg"),new ig.Image("media/graphics/backgrounds/mobile/background.jpg"),
new ig.Image("media/graphics/game/background/bg.png"),new ig.Image("media/graphics/game/background/fading.png"),new ig.Image("media/graphics/game/background/fg.png"),new ig.Image("media/graphics/game/big-plane.png"),new ig.Image("media/graphics/game/border.png"),new ig.Image("media/graphics/game/btn-close.png"),new ig.Image("media/graphics/game/btn-menu.png"),new ig.Image("media/graphics/game/btn-next-all.png"),new ig.Image("media/graphics/game/btn-pop-tutorial.png"),new ig.Image("media/graphics/game/btn-prev-all.png"),
new ig.Image("media/graphics/game/btn-setting.png"),new ig.Image("media/graphics/game/btn-sound.png"),new ig.Image("media/graphics/game/button-weekly-pop.png"),new ig.Image("media/graphics/game/button-weekly-popwhite.png"),new ig.Image("media/graphics/game/button-weekly-result.png"),new ig.Image("media/graphics/game/button-weekly.png"),new ig.Image("media/graphics/game/chart-red.png"),new ig.Image("media/graphics/game/chart-white.png"),new ig.Image("media/graphics/game/correct.png"),new ig.Image("media/graphics/game/count1.png"),
new ig.Image("media/graphics/game/count2.png"),new ig.Image("media/graphics/game/count3.png"),new ig.Image("media/graphics/game/howtoplay.png"),new ig.Image("media/graphics/game/moon.png"),new ig.Image("media/graphics/game/plane.png"),new ig.Image("media/graphics/game/pointer.png"),new ig.Image("media/graphics/game/pop-border.png"),new ig.Image("media/graphics/game/pop-setting.png"),new ig.Image("media/graphics/game/pop-tutorial-border.png"),new ig.Image("media/graphics/game/setting-home.png"),new ig.Image("media/graphics/game/setting-how.png"),
new ig.Image("media/graphics/game/setting-restart.png"),new ig.Image("media/graphics/game/setting-resume.png"),new ig.Image("media/graphics/game/title.png"),new ig.Image("media/graphics/game/weekly-border.png"),new ig.Image("media/graphics/game/weekly-red.png"),new ig.Image("media/graphics/game/weekly-score-border.png"),new ig.Image("media/graphics/game/weekly-star.png"),new ig.Image("media/graphics/game/wrong.png"),new ig.Image("media/graphics/generic-ad/dark/close-button.png"),new ig.Image("media/graphics/generic-ad/light/close-button.png"),
new ig.Image("media/graphics/misc/invisible.png"),new ig.Image("media/graphics/opening/kitty.png"),new ig.Image("media/graphics/opening/kittytitle.png"),new ig.Image("media/graphics/opening/m_icon.png"),new ig.Image("media/graphics/opening/shield.png"),new ig.Image("media/graphics/opening/title.png"),new ig.Image("media/graphics/orientate/landscape.jpg"),new ig.Image("media/graphics/orientate/landscape.png"),new ig.Image("media/graphics/orientate/portrait.jpg"),new ig.Image("media/graphics/orientate/scroll_down.png"),
new ig.Image("media/graphics/overlays/close-button.png"),new ig.Image("media/graphics/overlays/close-button2.png"),new ig.Image("media/graphics/splash/desktop/cover-start.png"),new ig.Image("media/graphics/splash/desktop/cover.jpg"),new ig.Image("media/graphics/splash/desktop/loading-page.png"),new ig.Image("media/graphics/splash/loading-bar.png"),new ig.Image("media/graphics/splash/loading-border.png"),new ig.Image("media/graphics/splash/mobile/cover-start.jpg"),new ig.Image("media/graphics/splash/mobile/cover.jpg"),
new ig.Image("media/graphics/splash/mobile/loading-page.png"),new ig.Image("media/graphics/sprites/btn_more_games.png")],init:function(c,d){
this.parent(c,d);
ig.apiHandler.run("MJSPreroll")
},end:function(){
this.parent();
if(ig.ua.mobile){
var c=ig.domHandler.getElementById("#play");
ig.domHandler.show(c)
}ig.system.setGame(MyGame)
},setupCustomAnimation:function(){
this.customAnim=new ig.Animation(this.customAnim,0.05,[0,1,2,3,4,5]);
this.customAnim.currentFrame=0;
ig.loadingScreen=this;
ig.loadingScreen.animationTimer=
window.setInterval("ig.loadingScreen.animate()",100)
},animate:function(){
this.customAnim.currentFrame<this.customAnim.sequence.length?this.customAnim.currentFrame++:this.customAnim.currentFrame=0;
this.customAnim.gotoFrame(this.customAnim.currentFrame)
},draw:function(){
this._drawStatus+=(this.status-this._drawStatus)/5;
0!==this._drawStatus&&(ig.system.context.save(),ig.system.context.font="0pt neo",ig.system.context.fillText(" ",0,0),ig.system.context.restore(),ig.system.context.fillStyle="#000",ig.system.context.fillRect(0,
0,ig.system.width,ig.system.height),this.splashDesktop.draw(0,0),this.loadborder.draw(ig.system.width/2-110,ig.system.height/2+100),this.loadImage.draw(ig.system.width/2-106,ig.system.height/2+104,0,0,this.loadImageSize.x*this._drawStatus,this.loadImageSize.y))
}
})
});
ig.baked=!0;

ig.module("plugins.tween").requires("impact.entity").defines(function(){
Array.prototype.indexOf||(Array.prototype.indexOf=function(c){
for(var d=0;
d<this.length;
++d)if(this[d]===c)return d;
return-1
});
ig.Entity.prototype.tweens=[];
ig.Entity.prototype._preTweenUpdate=ig.Entity.prototype.update;
ig.Entity.prototype.update=function(){
this._preTweenUpdate();
if(0<this.tweens.length){
for(var c=[],d=0;
d<this.tweens.length;
d++)this.tweens[d].update(),this.tweens[d].complete||c.push(this.tweens[d]);
this.tweens=
c
}
};
ig.Entity.prototype.tween=function(c,d,e){
c=new ig.Tween(this,c,d,e);
this.tweens.push(c);
return c
};
ig.Entity.prototype.pauseTweens=function(){
for(var c=0;
c<this.tweens.length;
c++)this.tweens[c].pause()
};
ig.Entity.prototype.resumeTweens=function(){
for(var c=0;
c<this.tweens.length;
c++)this.tweens[c].resume()
};
ig.Entity.prototype.stopTweens=function(c){
for(var d=0;
d<this.tweens.length;
d++)this.tweens[d].stop(c)
};
ig.Tween=function(c,d,e,f){
var j={

},m={

},r={

},s=0,l=!1,p=!1,q=!1;
this.duration=e;
this.paused=
this.complete=!1;
this.easing=ig.Tween.Easing.Linear.EaseNone;
this.onComplete=!1;
this.loop=this.delay=0;
this.loopCount=-1;
ig.merge(this,f);
this.loopNum=this.loopCount;
this.chain=function(c){
q=c
};
this.initEnd=function(c,d,e){
if("object"!==typeof d[c])e[c]=d[c];
else for(subprop in d[c])e[c]||(e[c]={

}),this.initEnd(subprop,d[c],e[c])
};
this.initStart=function(c,d,e,f){
if("object"!==typeof e[c])"undefined"!==typeof d[c]&&(f[c]=e[c]);
else for(subprop in e[c])f[c]||(f[c]={

}),"undefined"!==typeof d[c]&&this.initStart(subprop,
d[c],e[c],f[c])
};
this.start=function(){
this.paused=this.complete=!1;
this.loopNum=this.loopCount;
s=0;
-1==c.tweens.indexOf(this)&&c.tweens.push(this);
p=!0;
l=new ig.Timer;
for(var e in d)this.initEnd(e,d,m);
for(e in m)this.initStart(e,m,c,j),this.initDelta(e,r,c,m)
};
this.initDelta=function(c,d,e,f){
if("object"!==typeof f[c])d[c]=f[c]-e[c];
else for(subprop in f[c])d[c]||(d[c]={

}),this.initDelta(subprop,d[c],e[c],f[c])
};
this.propUpdate=function(c,d,e,f,j){
if("object"!==typeof e[c])d[c]="undefined"!=typeof e[c]?
e[c]+f[c]*j:d[c];
else for(subprop in e[c])this.propUpdate(subprop,d[c],e[c],f[c],j)
};
this.propSet=function(c,d,e){
if("object"!==typeof d[c])e[c]=d[c];
else for(subprop in d[c])e[c]||(e[c]={

}),this.propSet(subprop,d[c],e[c])
};
this.update=function(){
if(!p)return!1;
if(this.delay){
if(l.delta()<this.delay)return;
this.delay=0;
l.reset()
}if(this.paused||this.complete)return!1;
var d=(l.delta()+s)/this.duration,d=1<d?1:d,e=this.easing(d);
for(property in r)this.propUpdate(property,c,j,r,e);
if(1<=d){
if(0==this.loopNum||
!this.loop){
this.complete=!0;
if(this.onComplete)this.onComplete();
q&&q.start();
return!1
}if(this.loop==ig.Tween.Loop.Revert){
for(property in j)this.propSet(property,j,c);
s=0;
l.reset();
-1!=this.loopNum&&this.loopNum--
}else if(this.loop==ig.Tween.Loop.Reverse){
d={

};
e={

};
ig.merge(d,m);
ig.merge(e,j);
ig.merge(j,d);
ig.merge(m,e);
for(property in m)this.initDelta(property,r,c,m);
s=0;
l.reset();
-1!=this.loopNum&&this.loopNum--
}
}
};
this.pause=function(){
this.paused=!0;
l&&l.delta&&(s+=l.delta())
};
this.resume=function(){
this.paused=
!1;
l&&l.reset&&l.reset()
};
this.stop=function(c){
c&&(this.loop=this.complete=this.paused=!1,s+=e,this.update());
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
ig.Tween.Easing.Linear.EaseNone=function(c){
return c
};
ig.Tween.Easing.Quadratic.EaseIn=function(c){
return c*c
};
ig.Tween.Easing.Quadratic.EaseOut=function(c){
return-c*(c-2)
};
ig.Tween.Easing.Quadratic.EaseInOut=
function(c){
return 1>(c*=2)?0.5*c*c:-0.5*(--c*(c-2)-1)
};
ig.Tween.Easing.Cubic.EaseIn=function(c){
return c*c*c
};
ig.Tween.Easing.Cubic.EaseOut=function(c){
return--c*c*c+1
};
ig.Tween.Easing.Cubic.EaseInOut=function(c){
return 1>(c*=2)?0.5*c*c*c:0.5*((c-=2)*c*c+2)
};
ig.Tween.Easing.Quartic.EaseIn=function(c){
return c*c*c*c
};
ig.Tween.Easing.Quartic.EaseOut=function(c){
return-(--c*c*c*c-1)
};
ig.Tween.Easing.Quartic.EaseInOut=function(c){
return 1>(c*=2)?0.5*c*c*c*c:-0.5*((c-=2)*c*c*c-2)
};
ig.Tween.Easing.Quintic.EaseIn=
function(c){
return c*c*c*c*c
};
ig.Tween.Easing.Quintic.EaseOut=function(c){
return(c-=1)*c*c*c*c+1
};
ig.Tween.Easing.Quintic.EaseInOut=function(c){
return 1>(c*=2)?0.5*c*c*c*c*c:0.5*((c-=2)*c*c*c*c+2)
};
ig.Tween.Easing.Sinusoidal.EaseIn=function(c){
return-Math.cos(c*Math.PI/2)+1
};
ig.Tween.Easing.Sinusoidal.EaseOut=function(c){
return Math.sin(c*Math.PI/2)
};
ig.Tween.Easing.Sinusoidal.EaseInOut=function(c){
return-0.5*(Math.cos(Math.PI*c)-1)
};
ig.Tween.Easing.Exponential.EaseIn=function(c){
return 0==c?0:Math.pow(2,
10*(c-1))
};
ig.Tween.Easing.Exponential.EaseOut=function(c){
return 1==c?1:-Math.pow(2,-10*c)+1
};
ig.Tween.Easing.Exponential.EaseInOut=function(c){
return 0==c?0:1==c?1:1>(c*=2)?0.5*Math.pow(2,10*(c-1)):0.5*(-Math.pow(2,-10*(c-1))+2)
};
ig.Tween.Easing.Circular.EaseIn=function(c){
return-(Math.sqrt(1-c*c)-1)
};
ig.Tween.Easing.Circular.EaseOut=function(c){
return Math.sqrt(1- --c*c)
};
ig.Tween.Easing.Circular.EaseInOut=function(c){
return 1>(c/=0.5)?-0.5*(Math.sqrt(1-c*c)-1):0.5*(Math.sqrt(1-(c-=2)*c)+1)
};
ig.Tween.Easing.Elastic.EaseIn=
function(c){
var d,e=0.1,f=0.4;
if(0==c)return 0;
if(1==c)return 1;
f||(f=0.3);
!e||1>e?(e=1,d=f/4):d=f/(2*Math.PI)*Math.asin(1/e);
return-(e*Math.pow(2,10*(c-=1))*Math.sin(2*(c-d)*Math.PI/f))
};
ig.Tween.Easing.Elastic.EaseOut=function(c){
var d,e=0.1,f=0.4;
if(0==c)return 0;
if(1==c)return 1;
f||(f=0.3);
!e||1>e?(e=1,d=f/4):d=f/(2*Math.PI)*Math.asin(1/e);
return e*Math.pow(2,-10*c)*Math.sin(2*(c-d)*Math.PI/f)+1
};
ig.Tween.Easing.Elastic.EaseInOut=function(c){
var d,e=0.1,f=0.4;
if(0==c)return 0;
if(1==c)return 1;

f||(f=0.3);
!e||1>e?(e=1,d=f/4):d=f/(2*Math.PI)*Math.asin(1/e);
return 1>(c*=2)?-0.5*e*Math.pow(2,10*(c-=1))*Math.sin(2*(c-d)*Math.PI/f):0.5*e*Math.pow(2,-10*(c-=1))*Math.sin(2*(c-d)*Math.PI/f)+1
};
ig.Tween.Easing.Back.EaseIn=function(c){
return c*c*(2.70158*c-1.70158)
};
ig.Tween.Easing.Back.EaseOut=function(c){
return(c-=1)*c*(2.70158*c+1.70158)+1
};
ig.Tween.Easing.Back.EaseInOut=function(c){
return 1>(c*=2)?0.5*c*c*(3.5949095*c-2.5949095):0.5*((c-=2)*c*(3.5949095*c+2.5949095)+2)
};
ig.Tween.Easing.Bounce.EaseIn=
function(c){
return 1-ig.Tween.Easing.Bounce.EaseOut(1-c)
};
ig.Tween.Easing.Bounce.EaseOut=function(c){
return(c/=1)<1/2.75?7.5625*c*c:c<2/2.75?7.5625*(c-=1.5/2.75)*c+0.75:c<2.5/2.75?7.5625*(c-=2.25/2.75)*c+0.9375:7.5625*(c-=2.625/2.75)*c+0.984375
};
ig.Tween.Easing.Bounce.EaseInOut=function(c){
return 0.5>c?0.5*ig.Tween.Easing.Bounce.EaseIn(2*c):0.5*ig.Tween.Easing.Bounce.EaseOut(2*c-1)+0.5
}
});
ig.baked=!0;

ig.module("plugins.url-parameters").defines(function(){
ig.UrlParameters=ig.Class.extend({
init:function(){
switch(getQueryVariable("iphone")){
case "true":ig.ua.iPhone=!0,console.log("iPhone mode")
}var c=getQueryVariable("webview");
if(c)switch(c){
case "true":ig.ua.is_uiwebview=!0,console.log("webview mode")
}if(c=getQueryVariable("debug"))switch(c){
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
init:function(c,d){
this.game=c;
this.levels=[];
this.currentLevel=0;
this.append(d)
},loadLevel:function(c){
for(var d in ig.sizeHandler.dynamicClickableEntityDivs){
var e=ig.domHandler.getElementById("#"+d);
ig.domHandler.hide(e)
}this.currentLevel=c;
this.game.loadLevel(this.levels[c]);
return!0
},loadLevelWithoutEntities:function(c){
this.currentLevel=c;
this.game.loadLevelWithoutEntities(this.levels[c]);
return!0
},
append:function(c){
newLevels=[];
return"object"===typeof c?(c.constructor===[].constructor?newLevels=c:newLevels[0]=c,this.levels=this.levels.concat(newLevels),!0):!1
},nextLevel:function(){
return this.currentLevel+1<this.levels.length?this.loadLevel(this.currentLevel+1):!1
},previousLevel:function(){
return 0<=this.currentLevel-1?this.loadLevel(this.currentLevel-1):!1
},jumpTo:function(c){
var d=null;
for(i=0;
i<this.levels.length;
i++)this.levels[i]==c&&(d=i);
return 0<=d?this.loadLevel(d):!1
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
},isSet:function(c){
return null!==this.get(c)
},initUnset:function(c,d){
null===this.get(c)&&this.set(c,d)
},get:function(c){
if(!this.isCapable())return null;
try{
return JSON.parse(localStorage.getItem(c))
}catch(d){
return window.localStorage.getItem(c)
}
},
getInt:function(c){
return~~this.get(c)
},getFloat:function(c){
return parseFloat(this.get(c))
},getBool:function(c){
return!!this.get(c)
},key:function(c){
return this.isCapable()?window.localStorage.key(c):null
},set:function(c,d){
if(!this.isCapable())return null;
try{
window.localStorage.setItem(c,JSON.stringify(d))
}catch(e){
console.log(e)
}
},setHighest:function(c,d){
d>this.getFloat(c)&&this.set(c,d)
},remove:function(c){
if(!this.isCapable())return null;
window.localStorage.removeItem(c)
},clear:function(){
if(!this.isCapable())return null;

window.localStorage.clear()
}
})
});
ig.baked=!0;

ig.module("plugins.textwrapper").defines(function(){
ig.Textwrapper=ig.Class.extend({
textFontSize:14,textFont:"neo,neo,neo",textLineHeight:14,init:function(c,d){
c&&(this.textLineHeight=this.textFontSize=c);
d&&(this.textFont=d)
},wrapText:function(c,d){
if(!c||""==c||0>=d)return[];
var e=ig.system.context;
e.font=this.textFontSize+"px "+this.textFont;
var f=c.split(" "),j="",m=[];
if(1==f.length)for(var r=0;
r<c.length;
r++){
var s=j+c[r],l=e.measureText(s),l=l.width;
l>d&&0<r?(m.push(j),j=c[r]):j=s
}else for(r=
0;
r<f.length;
r++)s=j+f[r]+" ",l=e.measureText(s),l=l.width,l>d&&0<r?(m.push(j),j=f[r]+" "):j=s;
m.push(j);
return m
},drawTextList:function(c,d,e,f,j){
f=void 0==f?1:f;
j=void 0==j?1:j;
if(c&&c.length&&!(0>=c.length)){
var m=ig.system.context;
m.font=this.textFontSize+"px "+this.textFont;
m.textBaseline="middle";
for(var r=0,s=0;
s<c.length;
s++)1!=f||1!=j?(m.save(),m.translate(d,e+r),m.scale(f,j),m.fillText(c[s],0,0),r+=this.textLineHeight,m.restore()):(m.fillText(c[s],d,e),r+=this.textLineHeight)
}
},drawText:function(c){
var d=
void 0==c.scaleX?1:c.scaleX,e=void 0==c.scaleY?1:c.scaleY,f=void 0==c.alpha?1:c.scaleY,j=void 0==c.x?0:c.x,m=void 0==c.y?0:c.y,r=void 0==c.colour?"white":c.colour,s=void 0==c.textAlign?"center":c.textAlign,l=void 0==c.text?"":c.text,p=ig.system.context;
p.font=this.textFontSize+"px "+(void 0==c.textFont?this.textFont:c.textFont);
p.textBaseline="middle";
p.textAlign="center";
1!=f&&(p.globalAlpha=f);
p.fillStyle=r;
p.textAlign=s;
1!=d||1!=e?(p.save(),p.translate(j,m),p.scale(d,e),p.fillText(l,0,0),p.restore()):
p.fillText(l,j,m);
1!=f&&(p.globalAlpha=1)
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
},init:function(c,d,e){
this.parent(c,d,e);
this._offset.x=this.offset.x;
this._offset.y=this.offset.y;
this._size.x=this.size.x;
this._size.y=this.size.y;
this.setScale(this.scale.x,this.scale.y)
},draw:function(){
var c=ig.system.context;
c.save();
c.translate(ig.system.getDrawPos(this.pos.x.round()-this.offset.x-ig.game.screen.x),ig.system.getDrawPos(this.pos.y.round()-
this.offset.y-ig.game.screen.y));
c.scale(this._scale.x,this._scale.y);
null!=this.currentAnim&&this.currentAnim.draw(0,0);
c.restore()
},setScale:function(c,d){
var e=this.size.x,f=this.size.y;
this.scale.x=c||this.scale.x;
this.scale.y=d||this.scale.y;
this._scale.x=this.scale.x/ig.system.scale;
this._scale.y=this.scale.y/ig.system.scale;
this.offset.x=this._offset.x*this._scale.x;
this.offset.y=this._offset.y*this._scale.y;
this.size.x=this._size.x*this._scale.x;
this.size.y=this._size.y*this._scale.y;
this.pos.x+=
(e-this.size.x)/2;
this.pos.y+=(f-this.size.y)/2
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
},splash:new ig.Image("branding/splash1.png"),init:function(c,d,e){
this.parent(c,d,e);
320>=ig.system.width?(this.size.x=320,this.size.y=200):(this.size.x=480,this.size.y=240);
this.pos.x=(ig.system.width-this.size.x)/
2;
this.pos.y=-this.size.y-200;
this.endPosY=(ig.system.height-this.size.y)/2;
c=this.tween({
pos:{
y:this.endPosY
}
},0.5,{
easing:ig.Tween.Easing.Bounce.EaseIn
});
d=this.tween({

},2.5,{
onComplete:function(){
ig.game.director.loadLevel(ig.game.director.currentLevel)
}
});
c.chain(d);
c.start();
this.currentAnim=this.anims.idle
},createClickableLayer:function(){
console.log("Build clickable layer");
this.checkClickableLayer("branding-splash",_SETTINGS.Branding.Logo.Link,_SETTINGS.Branding.Logo.NewWindow)
},doesClickableLayerExist:function(c){
for(k in dynamicClickableEntityDivs)if(k==
c)return!0;
return!1
},checkClickableLayer:function(c,d,e){
"undefined"==typeof wm&&(this.doesClickableLayerExist(c)?(ig.game.showOverlay([c]),$("#"+c).find("[href]").attr("href",d)):this.createClickableOutboundLayer(c,d,"media/graphics/misc/invisible.png",e))
},createClickableOutboundLayer:function(c,d,e,f){
var j=ig.$new("div");
j.id=c;
document.body.appendChild(j);
j=$("#"+j.id);
j.css("float","left");
j.css("position","absolute");
if(ig.ua.mobile){
var m=window.innerHeight/mobileHeight,r=window.innerWidth/
mobileWidth;
j.css("left",this.pos.x*r);
j.css("top",this.pos.y*m);
j.css("width",this.size.x*r);
j.css("height",this.size.y*m)
}else m=w/2-destW/2,r=h/2-destH/2,console.log(m,r),j.css("left",m+this.pos.x*multiplier),j.css("top",r+this.pos.y*multiplier),j.css("width",this.size.x*multiplier),j.css("height",this.size.y*multiplier);
f?j.html("<a target='_blank' href='"+d+"'><img style='width:100%;
height:100%' src='"+e+"'></a>"):j.html("<a href='"+d+"'><img style='width:100%;
height:100%' src='"+e+"'></a>");

dynamicClickableEntityDivs[c]={

};
dynamicClickableEntityDivs[c].width=this.size.x*multiplier;
dynamicClickableEntityDivs[c].height=this.size.y*multiplier;
dynamicClickableEntityDivs[c].entity_pos_x=this.pos.x;
dynamicClickableEntityDivs[c].entity_pos_y=this.pos.y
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

ig.module("game.entities.primary").requires("impact.entity").defines(function(){
EntityPrimary=ig.Entity.extend({
name:"primary",fnGetAngleRad:function(c,d){
return Math.atan2(d.y-c.y,d.x-c.x)
},fnGetDistance:function(c,d){
var e=c.x-d.x,f=c.y-d.y;
return Math.sqrt(e*e+f*f)
},fnGetQuadrantContext:function(){
var c=0.5*Math.PI;
return{
right:0,bottom:c,left:2*c,top:-1*c
}
},fnGetQuadrantAnimation:function(){
var c=0.5*Math.PI;
return{
right:c,bottom:2*c,left:3*c,top:0
}
},fnCtxDot:function(c,d,e,f,j){
j=j||2;
c.fillStyle=
f||"black";
c.fillRect(d-j/2,e-j/2,j,j);
c.restore()
},fnDrawText:function(c,d,e,f,j,m){
this.q=d;
this.width=e;
this.height=f;
this.textcolor=j;
this.textsize=m;
c=ig.system.context;
c.font=this.textsize;
c.textAlign="center";
c.fillStyle=this.textcolor;
c.fillText(this.q,this.width,this.height)
},totalDaysinMonth:function(){
(new Date).getMonth()
},daysInMonth:function(c,d){
return(new Date(d,c,0)).getDate()
},weekAndDay:function(){
for(var c=new Date,d=0,e=c.getTime(),f=c=c.getMonth();
f==c;
)d++,f=(new Date(e-6048E5*
d)).getMonth();
return d
},getMonthString:function(){
this.month=(new Date).getMonth();
0==this.month?this.month="January":1==this.month?this.month="February":2==this.month?this.month="March":3==this.month?this.month="April":4==this.month?this.month="May":5==this.month?this.month="June":6==this.month?this.month="July":7==this.month?this.month="August":8==this.month?this.month="September":9==this.month?this.month="October":10==this.month?this.month="November":11==this.month&&(this.month="December");
return this.month
},
getFullToday:function(){
this.objToday=new Date;
weekday="Sunday Monday Tuesday Wednesday Thursday Friday Saturday".split(" ");
dayOfWeek=weekday[this.objToday.getDay()];
domEnder=function(){
var c=this.objToday;
if(/1/.test(parseInt((c+"").charAt(0))))return"th";
c=parseInt((c+"").charAt(1));
return 1==c?"st":2==c?"nd":3==c?"rd":"th"
}();
dayOfMonth=this.today+(10>this.objToday.getDate())?"0"+this.objToday.getDate()+domEnder:this.objToday.getDate()+domEnder;
months="January February March April May June July August September October November December".split(" ");

curMonth=months[this.objToday.getMonth()];
curYear=this.objToday.getFullYear();
curHour=12<this.objToday.getHours()?this.objToday.getHours()-12:10>this.objToday.getHours()?"0"+this.objToday.getHours():this.objToday.getHours();
curMinute=10>this.objToday.getMinutes()?"0"+this.objToday.getMinutes():this.objToday.getMinutes();
curSeconds=10>this.objToday.getSeconds()?"0"+this.objToday.getSeconds():this.objToday.getSeconds();
curMeridiem=12<this.objToday.getHours()?"PM":"AM";
this.today=curHour+":"+curMinute+
"."+curSeconds+curMeridiem+" "+dayOfWeek+" "+dayOfMonth+" of "+curMonth+", "+curYear
},checkHighScoreWeek:function(){
this.high=Math.max(ig.game.firstweek[0],ig.game.firstweek[1],ig.game.firstweek[2],ig.game.firstweek[3],ig.game.firstweek[4],ig.game.firstweek[5],ig.game.firstweek[6]);
ig.game.allweek[0]=this.high;
ig.game.storage.set("plane-allweek",ig.game.allweek);
this.high=Math.max(ig.game.secondweek[0],ig.game.secondweek[1],ig.game.secondweek[2],ig.game.secondweek[3],ig.game.secondweek[4],ig.game.secondweek[5],
ig.game.secondweek[6]);
ig.game.allweek[1]=this.high;
ig.game.storage.set("plane-allweek",ig.game.allweek);
this.high=Math.max(ig.game.thirdweek[0],ig.game.thirdweek[1],ig.game.thirdweek[2],ig.game.thirdweek[3],ig.game.thirdweek[4],ig.game.thirdweek[5],ig.game.thirdweek[6]);
ig.game.allweek[2]=this.high;
ig.game.storage.set("plane-allweek",ig.game.allweek);
this.high=Math.max(ig.game.fourthweek[0],ig.game.fourthweek[1],ig.game.fourthweek[2],ig.game.fourthweek[3],ig.game.fourthweek[4],ig.game.fourthweek[5],
ig.game.fourthweek[6]);
ig.game.allweek[3]=this.high;
ig.game.storage.set("plane-allweek",ig.game.allweek);
this.high=Math.max(ig.game.fifthweek[0],ig.game.fifthweek[1],ig.game.fifthweek[2],ig.game.fifthweek[3],ig.game.fifthweek[4],ig.game.fifthweek[5],ig.game.fifthweek[6]);
ig.game.allweek[4]=this.high;
ig.game.storage.set("plane-allweek",ig.game.allweek)
},dateSet:function(c,d){
this.date=(new Date).getDate();
this.month=(new Date).getMonth();
this.week&&(ig.game.dateweek1[d]=this.date,ig.game.storage.set("plane-dateweek1",
ig.game.dateweek1));
this.week&&(ig.game.dateweek2[d]=this.date,ig.game.storage.set("plane-dateweek2",ig.game.dateweek2));
this.week&&(ig.game.dateweek3[d]=this.date,ig.game.storage.set("plane-dateweek3",ig.game.dateweek3));
this.week&&(ig.game.dateweek4[d]=this.date,ig.game.storage.set("plane-dateweek4",ig.game.dateweek4));
this.week&&(ig.game.dateweek5[d]=this.date,ig.game.storage.set("plane-dateweek5",ig.game.dateweek5))
}
})
});
ig.baked=!0;

ig.module("game.entities.buttons.button").requires("impact.entity","game.entities.primary","plugins.data.vector").defines(function(){
EntityButton=EntityPrimary.extend({
collides:ig.Entity.COLLIDES.NEVER,type:ig.Entity.TYPE.A,size:new Vector2(48,48),fillColor:null,zIndex:95E3,init:function(c,d,e){
this.parent(c,d,e);
!ig.global.wm&&!isNaN(e.zIndex)&&(this.zIndex=e.zIndex);
c=Math.floor(256*Math.random());
d=Math.floor(256*Math.random());
e=Math.floor(256*Math.random());
this.fillColor="rgba("+c+","+e+","+
d+",1)"
},clicked:function(){

},clicking:function(){

},released:function(){

}
})
});
ig.baked=!0;

ig.module("plugins.clickable-div-layer").requires("plugins.data.vector").defines(function(){
ClickableDivLayer=ig.Class.extend({
pos:new Vector2(0,0),size:new Vector2(0,0),identifier:null,invisImagePath:"media/graphics/misc/invisible.png",init:function(c){
this.pos=new Vector2(c.pos.x,c.pos.y);
this.size=new Vector2(c.size.x,c.size.y);
var d="more-games",e="www.google.com",f=!1;
c.div_layer_name&&(d=c.div_layer_name);
c.link&&(e=c.link);
c.newWindow&&(f=c.newWindow);
this.createClickableLayer(d,e,f)
},createClickableLayer:function(c,
d,e){
this.identifier=c;
var f=ig.domHandler.getElementById("#"+c);
f?(ig.domHandler.show(f),ig.domHandler.attr(f,"href",d)):this.createClickableOutboundLayer(c,d,this.invisImagePath,e)
},update:function(c,d){
this.pos.x===c&&this.pos.y===d||(ig.sizeHandler.dynamicClickableEntityDivs[this.identifier]={

},ig.sizeHandler.dynamicClickableEntityDivs[this.identifier].width=this.size.x,ig.sizeHandler.dynamicClickableEntityDivs[this.identifier].height=this.size.y,ig.sizeHandler.dynamicClickableEntityDivs[this.identifier].entity_pos_x=
this.pos.x,ig.sizeHandler.dynamicClickableEntityDivs[this.identifier].entity_pos_y=this.pos.y)
},createClickableOutboundLayer:function(c,d,e,f){
var j=ig.domHandler.create("div");
ig.domHandler.attr(j,"id",c);
var m=ig.domHandler.create("a");
f?(ig.domHandler.attr(m,"href",d),ig.domHandler.attr(m,"target","_blank")):ig.domHandler.attr(m,"href",d);
d=ig.domHandler.create("img");
ig.domHandler.css(d,{
width:"100%",height:"100%"
});
ig.domHandler.attr(d,"src",e);
e=Math.min(ig.sizeHandler.scaleRatioMultiplier.x,
ig.sizeHandler.scaleRatioMultiplier.y);
if(ig.ua.mobile){
f=Math.floor(this.pos.x*ig.sizeHandler.scaleRatioMultiplier.x)+"px";
var r=Math.floor(this.pos.y*ig.sizeHandler.scaleRatioMultiplier.y)+"px",s=Math.floor(this.size.x*ig.sizeHandler.scaleRatioMultiplier.x)+"px";
e=Math.floor(this.size.y*ig.sizeHandler.scaleRatioMultiplier.y)+"px"
}else f=ig.domHandler.getElementById("#canvas"),f=ig.domHandler.getOffsets(f),r=f.top,f=Math.floor(f.left+this.pos.x*e)+"px",r=Math.floor(r+this.pos.y*e)+"px",s=Math.floor(this.size.x*
e)+"px",e=Math.floor(this.size.y*e)+"px";
ig.domHandler.css(j,{
"float":"left",position:"absolute",left:f,top:r,width:s,height:e,"z-index":3
});
ig.domHandler.addEvent(j,"mousemove",ig.input.mousemove.bind(ig.input),!1);
ig.domHandler.appendChild(m,d);
ig.domHandler.appendChild(j,m);
ig.domHandler.appendToBody(j);
ig.sizeHandler.dynamicClickableEntityDivs[c]={

};
ig.sizeHandler.dynamicClickableEntityDivs[c].width=this.size.x;
ig.sizeHandler.dynamicClickableEntityDivs[c].height=this.size.y;
ig.sizeHandler.dynamicClickableEntityDivs[c].entity_pos_x=
this.pos.x;
ig.sizeHandler.dynamicClickableEntityDivs[c].entity_pos_y=this.pos.y
}
})
});
ig.baked=!0;

ig.module("game.entities.buttons.button-branding-logo").requires("game.entities.buttons.button","plugins.clickable-div-layer").defines(function(){
EntityButtonBrandingLogo=EntityButton.extend({
type:ig.Entity.TYPE.A,gravityFactor:0,logo:new ig.AnimationSheet("branding/logo.png",_SETTINGS.Branding.Logo.Width,_SETTINGS.Branding.Logo.Height),zIndex:10001,size:{
x:64,y:66
},clickableLayer:null,link:null,newWindow:!1,div_layer_name:"branding-logo",name:"brandinglogo",init:function(c,d,e){
this.parent(c,d,e);

if(!ig.global.wm){
if("undefined"==typeof wm)if(_SETTINGS.Branding.Logo.Enabled)this.size.x=_SETTINGS.Branding.Logo.Width,this.size.y=_SETTINGS.Branding.Logo.Height,this.anims.idle=new ig.Animation(this.logo,0,[0],!0),this.currentAnim=this.anims.idle,e&&e.centralize&&(this.pos.x=ig.system.width/2-this.size.x/2,console.log("centralize true ... centering branded logo ...")),_SETTINGS.Branding.Logo.LinkEnabled&&(this.link=_SETTINGS.Branding.Logo.Link,this.newWindow=_SETTINGS.Branding.Logo.NewWindow,this.clickableLayer=
new ClickableDivLayer(this));
else{
this.kill();
return
}this.div_layer_name=e.div_layer_name?e.div_layer_name:"branding-logo"
}
},show:function(){
var c=ig.domHandler.getElementById("#"+this.div_layer_name);
ig.domHandler.show(c)
},hide:function(){
var c=ig.domHandler.getElementById("#"+this.div_layer_name);
ig.domHandler.hide(c)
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
},_wmDrawBox:!0,_wmBoxColor:"rgba(0, 0, 255, 0.7)",init:function(c,d,e){
this.parent(c,d,e);
if(e)switch(console.log("settings found ... using that div layer name"),c=e.div_layer_name,console.log("settings.centralize:",e.centralize),e.centralize){
case "true":console.log("centralize true");

centralize=!0;
break;
case "false":console.log("centralize false");
centralize=!1;
break;
default:console.log("default ... centralize false"),centralize=!1
}else c="branding-logo",centralize=!1;
if("undefined"==typeof wm){
if(_SETTINGS.Branding.Logo.Enabled)try{
ig.game.spawnEntity(EntityButtonBrandingLogo,this.pos.x,this.pos.y,{
div_layer_name:c,centralize:centralize
})
}catch(f){
console.log(f)
}this.kill()
}
}
})
});
ig.baked=!0;

ig.module("game.entities.buttons.button-more-games").requires("game.entities.buttons.button","plugins.clickable-div-layer").defines(function(){
EntityButtonMoreGames=EntityButton.extend({
type:ig.Entity.TYPE.B,gravityFactor:0,logo:new ig.AnimationSheet("media/graphics/game/btn-menu.png",230,45),size:{
x:230,y:45
},zIndex:750,clickableLayer:null,link:null,newWindow:!1,div_layer_name:"more-games",name:"moregames",init:function(c,d,e){
this.parent(c,d,e);
ig.global.wm||(this.div_layer_name=e.div_layer_name?
e.div_layer_name:"more-games",_SETTINGS.MoreGames.Enabled?(this.anims.idle=new ig.Animation(this.logo,0,[0],!0),this.currentAnim=this.anims.idle,_SETTINGS.MoreGames.Link&&(this.link=_SETTINGS.MoreGames.Link),_SETTINGS.MoreGames.NewWindow&&(this.newWindow=_SETTINGS.MoreGames.NewWindow),this.clickableLayer=new ClickableDivLayer(this)):this.kill())
},show:function(){
var c=ig.domHandler.getElementById("#"+this.div_layer_name);
ig.domHandler.show(c)
},hide:function(){
var c=ig.domHandler.getElementById("#"+
this.div_layer_name);
ig.domHandler.hide(c)
},clicked:function(){

},clicking:function(){

},released:function(){

},draw:function(){
this.parent();
this.fnDrawText(ig.system.context,_STRINGS.Game.More,this.pos.x+115,this.pos.y+30,"#ffffff","20pt neo")
}
})
});
ig.baked=!0;

ig.module("game.entities.opening-shield").requires("impact.entity").defines(function(){
EntityOpeningShield=ig.Entity.extend({
size:{
x:48,y:48
},move:0,mIconAnim:0,shieldAnim:0,titleAnim:0,shieldImage:new ig.Image("media/graphics/opening/shield.png"),mIconImage:new ig.Image("media/graphics/opening/m_icon.png"),titleImage:new ig.Image("media/graphics/opening/title.png"),init:function(c,d,e){
this.parent(c,d,e)
},ready:function(){
if(!ig.wm)if(_SETTINGS.DeveloperBranding.Splash.Enabled){
this.initTimer=new ig.Timer(0.1);

try{
ig.soundHandler.playSound(ig.soundHandler.SOUNDID.openingSound)
}catch(c){
console.log(c)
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
var c=ig.system.context;
c.save();
var d=ig.system.width/2,e=ig.system.height/2;
c.translate(d,e);
c.rotate(this.move*Math.PI/180);
c.beginPath();

c.moveTo(0,0);
for(var f=0,j=1;
48>=j;
j+=1)c.lineTo(0+800*Math.cos(2*j*Math.PI/48),0+800*Math.sin(2*j*Math.PI/48)),f++,2==f&&(f=0,c.lineTo(0,0));
c.translate(-d,-e);
d=c.createRadialGradient(d,e,100,d,e,250);
d.addColorStop(0,"rgba(255,255,255,0.1)");
d.addColorStop(1,"rgba(0,0,0,0)");
c.fillStyle=d;
c.fill();
c.restore()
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
},kittyAnim:-1,kittyImage:new ig.Image("media/graphics/opening/kitty.png"),kittyTitleImage:new ig.Image("media/graphics/opening/kittytitle.png"),soundKey:"kittyopeningSound",init:function(c,d,e){
this.parent(c,d,e)
},ready:function(){
if(!ig.wm)if(_SETTINGS.DeveloperBranding.Splash.Enabled){
this.initTimer=new ig.Timer(0.1);
try{
ig.soundHandler.sfxPlayer.play(this.soundKey)
}catch(c){
console.log(c)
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
var c=ig.system.context.createLinearGradient(0,0,0,ig.system.height);
c.addColorStop(0,"#ffed94");
c.addColorStop(1,"#ffcd85");
ig.system.context.fillStyle=c;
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
checkAgainst:ig.Entity.TYPE.BOTH,isFirstPressed:!1,isPressed:!1,isReleased:!1,isHovering:!1,hoveringItem:null,objectArray:[],clickedObjectList:[],ignorePause:!0,zIndex:5E3,check:function(c){
this.objectArray.push(c)
},clickObject:function(c){
this.isFirstPressed&&"function"==typeof c.clicked&&(c.clicked(),this.addToClickedObjectList(c));
this.isPressed&&!this.isReleased&&"function"==typeof c.clicking&&
c.clicking();
this.isReleased&&"function"==typeof c.released&&(c.released(),this.removeFromClickedObjectList(c))
},refreshPos:function(){
this.pos=ig.game.io.getClickPos()
},update:function(){
this.parent();
this.refreshPos();
var c=null,d=-1;
for(a=this.objectArray.length-1;
-1<a;
a--)this.objectArray[a].zIndex>d&&(d=this.objectArray[a].zIndex,c=this.objectArray[a]);
if(null!=c)null!=this.hoveringItem?this.hoveringItem!=c&&("function"==typeof this.hoveringItem.leave&&this.hoveringItem.leave(),"function"==typeof c.over&&
c.over()):"function"==typeof c.over&&c.over(),this.hoveringItem=c,this.clickObject(c),this.objectArray=[];
else if(null!=this.hoveringItem&&"function"==typeof this.hoveringItem.leave&&(this.hoveringItem.leave(),this.hoveringItem=null),this.isReleased){
for(c=0;
c<this.clickedObjectList.length;
c++)d=this.clickedObjectList[c],"function"==typeof d.releasedOutside&&d.releasedOutside();
this.clickedObjectList=[]
}this.isFirstPressed=ig.input.pressed("click");
this.isReleased=ig.input.released("click");
this.isPressed=
ig.input.state("click")
},addToClickedObjectList:function(c){
this.clickedObjectList.push(c)
},removeFromClickedObjectList:function(c){
for(var d=[],e=0;
e<this.clickedObjectList.length;
e++){
var f=this.clickedObjectList[e];
f!=c&&d.push(f)
}this.clickedObjectList=d
}
})
});
ig.baked=!0;

ig.module("game.entities.pointer-selector").requires("game.entities.pointer").defines(function(){
EntityPointerSelector=EntityPointer.extend({
zIndex:1E3,_wmDrawBox:!0,_wmBoxColor:"rgba(0, 0, 255, 0.7)",size:{
x:20,y:20
},init:function(c,d,e){
this.parent(c,d,e)
}
})
});
ig.baked=!0;

ig.module("game.entities.select").requires("impact.entity").defines(function(){
EntitySelect=ig.Entity.extend({
type:ig.Entity.TYPE.B,checkAgainst:ig.Entity.TYPE.A,collides:ig.Entity.COLLIDES.NEVER,canSelect:!1,canSelectTimerDuration:0.35,zIndex:99999,isHovering:!1,isSelected:!1,init:function(c,d,e){
this.parent(c,d,e);
this.canSelectTimer=new ig.Timer(this.canSelectTimerDuration)
},doesClickableLayerExist:function(c){
for(k in dynamicClickableEntityDivs)if(k==c)return!0;
return!1
},checkClickableLayer:function(c,
d,e){
"undefined"==typeof wm&&(this.doesClickableLayerExist(c)?(ig.game.showOverlay([c]),$("#"+c).find("[href]").attr("href",d)):this.createClickableOutboundLayer(c,d,"media/graphics/misc/invisible.png",e))
},createClickableOutboundLayer:function(c,d,e,f){
var j=ig.$new("div");
j.id=c;
document.body.appendChild(j);
$("#"+j.id).css("float","left");
$("#"+j.id).css("width",this.size.x*multiplier);
$("#"+j.id).css("height",this.size.y*multiplier);
$("#"+j.id).css("position","absolute");
var m=w/2-destW/2,r=h/
2-destH/2;
w==mobileWidth?($("#"+j.id).css("left",this.pos.x),$("#"+j.id).css("top",this.pos.y)):($("#"+j.id).css("left",m+this.pos.x*multiplier),$("#"+j.id).css("top",r+this.pos.y*multiplier));
f?$("#"+j.id).html("<a target='_blank' href='"+d+"'><img style='width:100%;
height:100%' src='"+e+"'></a>"):$("#"+j.id).html("<a href='"+d+"'><img style='width:100%;
height:100%' src='"+e+"'></a>");
dynamicClickableEntityDivs[c]={

};
dynamicClickableEntityDivs[c].width=$("#"+j.id).width();
dynamicClickableEntityDivs[c].height=
$("#"+j.id).height();
dynamicClickableEntityDivs[c].entity_pos_x=this.pos.x;
dynamicClickableEntityDivs[c].entity_pos_y=this.pos.y
},hovered:function(){
this.isHovering=!0;
this.dehoverOthers()
},dehoverOthers:function(){
var c=ig.game.getEntitiesByType(EntitySelect);
for(i=0;
i<c.length;
i++)c[i]!=this&&(c[i].isHovering=!1)
},deselectOthers:function(){
var c=ig.game.getEntitiesByType(EntitySelect);
for(i=0;
i<c.length;
i++)c[i]!=this&&(c[i].isSelected=!1)
},update:function(){
this.parent();
this.canSelectTimer&&0<
this.canSelectTimer.delta()&&(this.canSelect=!0,this.canSelectTimer=null)
}
})
});
ig.baked=!0;

ig.module("game.entities.fade-screen").requires("impact.entity","plugins.director").defines(function(){
EntityFadeScreen=ig.Entity.extend({
size:{
x:0,y:0
},zIndex:1200,name:"fade",init:function(c,d,e){
this.parent(c,d,e);
this.alpha=0
},update:function(){
this.parent();
this.fade&&(this.alpha+=0.1,1<=this.alpha&&(this.fade=!1,this.alpha=0,ig.game.animPlay=!1,ig.game.director.loadLevel(this.levelLoad)))
},callFade:function(c){
this.levelLoad=c;
this.alpha=0.01;
this.fade=!0;
ig.game.animPlay=!0
},draw:function(){
this.parent();

ig.system.clear("rgba(0, 0, 0, "+this.alpha+")")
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

ig.module("game.entities.settings.settings").requires("impact.game").defines(function(){
ig.Game.inject({
settings:{
zIndex:{
controller:0,background:1,moon:2,paperPlane:3,indicator:4,swipe:3E3,border:3001,red:3002,star:3003,text:3004,cube:3005,cubered:3006,fade:3500,pop:4E3,pophow:6E3,button:5E3,count:5001
},colours:{

},position:{
buttonPause:{
x:50,y:50
}
}
}
})
});
ig.baked=!0;

ig.module("game.entities.settings.controller").requires("game.entities.primary").defines(function(){
EntityController=EntityPrimary.extend({
init:function(){
ig.game.controller=this
}
})
});
ig.baked=!0;

ig.module("game.entities.planes-game.indicator").requires("impact.entity","game.entities.primary","game.entities.settings.settings").defines(function(){
EntityIndicator=EntityPrimary.extend({
name:"indicator",data:{
animSheet:["media/graphics/game/correct.png","media/graphics/game/wrong.png"],size:[{
x:45,y:40
},{
x:42,y:42
}],offset:[{
x:0,y:0
},{
x:0,y:0
}],sprite:[{
x:45,y:40
},{
x:42,y:42
}]
},ready:function(){

},init:function(c,d,e){
this.parent(c,d,e);
ig.global.wm||(this.zIndex=ig.game.settings.zIndex.indicator);

this.size=this.data.size[e.indicator];
this.offset=this.data.offset[e.indicator];
this.sprite=this.data.sprite[e.indicator];
this.animSheet=new ig.AnimationSheet(this.data.animSheet[e.indicator],this.sprite.x,this.sprite.y);
this.addAnim("idle",0.7,[0],!0);
this.currentAnim=this.anims.idle;
this.currentAnim.pivot.x=this.size.x/2
},update:function(){
this.parent()
},draw:function(){
this.parent();
this.swipe=ig.game.getEntityByName("swipe");
this.play=ig.game.getEntityByName("game");
this.sprite==this.data.sprite[0]&&
3==ig.game.currentLevelAct&&(1==this.swipe.papertrue?this.fnDrawText(ig.system.context,"+50",this.pos.x+100,this.pos.y+10,"#143B85","20pt neo"):2==this.swipe.papertrue&&this.fnDrawText(ig.system.context,""+50*this.swipe.combo,this.pos.x+100,this.pos.y+10,"#143B85","20pt neo"))
}
})
});
ig.baked=!0;

ig.module("game.entities.settings.swipe-overlay").requires("game.entities.primary","game.entities.settings.controller","game.entities.planes-game.indicator").defines(function(){
EntitySwipeOverlay=EntityPrimary.extend({
name:"swipe",size:{
x:960,y:450
},type:ig.Entity.TYPE.A,ind:!1,paused:!1,swipeon:!1,papertrue:0,comboTimer:new ig.Timer(1),sfxSwipe:"swipeSound",init:function(c,d,e){
this.parent(c,d,e);
this.swipeon=!0;
this.toright=ig.game.toright;
this.tofalse=ig.game.tofalse;
this.coright=ig.game.coright;

this.combo=ig.game.combo;
this.comboTimer.set(5);
ig.global.wm||ig.game.settings.zIndex.swipe;
ig.game.sortEntitiesDeferred()
},update:function(){
this.parent()
},clicked:function(){
!0==this.swipeon&&(this.pointer=ig.game.getEntitiesByType(EntityPointer)[0],this.posStart={
x:this.pointer.pos.x,y:this.pointer.pos.y
})
},clicking:function(){
!0==this.swipeon&&(this.posEnd={
x:this.pointer.pos.x,y:this.pointer.pos.y
},this.distance=ig.game.controller.fnGetDistance(this.posStart,this.posEnd))
},released:function(){
50<=
this.distance&&!0==this.swipeon&&(ig.soundHandler.sfxPlayer.play(this.sfxSwipe),this.ind=!0,this.swipeAngle(),this.swipeDirection(),this.swipeon=!1,this.tween({

},0.3,{
onComplete:function(){
this.killing()
}.bind(this)
}).start(),this.tween({

},0.4,{
onComplete:function(){
this.play.shufflePaper()
}.bind(this)
}).start(),this.tween({

},0.6,{
onComplete:function(){
this.checkSpawn()
}.bind(this)
}).start())
},checkSpawn:function(){
this.swipeon=!0
},swipeDirection:function(){
this.play=ig.game.getEntityByName("game");

this.paper=ig.game.getEntityByName("plane");
this.opaperfade=ig.game.getEntitiesByType("EntityOtherPlane");
for(var c=0;
c<this.opaperfade.length;
c++)this.opaperfade[c].fadeAnim(30,0.3,ig.Tween.Easing.Sinusoidal.EaseOut);
this.paper.fadeAnim(30,0.3,ig.Tween.Easing.Sinusoidal.EaseOut);
this.play.randomdir==this.dir?(this.toright+=1,3>this.coright?this.coright+=1:3==this.coright&&(this.coright=3),this.scorencom(),this.indicator=ig.game.spawnEntity(EntityIndicator,this.paper.pos.x+10,this.paper.pos.y+10,
{
indicator:0
})):(this.combo=1,this.tofalse+=1,0<this.coright?this.coright=0:0==this.coright?this.coright=0:3==this.coright&&0<this.combo&&(this.coright=0),this.indicator=ig.game.spawnEntity(EntityIndicator,this.paper.pos.x+10,this.paper.pos.y+10,{
indicator:1
}))
},swipeAngle:function(){
this.angle=ig.game.controller.fnGetAngleRad(this.posStart,this.posEnd);
var c=0.5*Math.PI;
this.dir="";
0>=this.angle&&this.angle>=-c?(a=Math.abs(this.angle),b=c-Math.abs(this.angle),this.dir=a<=b?"right":"top"):this.angle<=
-c&&this.angle>=-(2*c)?(a=Math.abs(this.angle)-c,b=2*c-Math.abs(this.angle),this.dir=a<=b?"top":"left"):0<=this.angle&&this.angle<=c?(a=this.angle,b=c-this.angle,this.dir=a<=b?"right":"bottom"):this.angle>=c&&this.angle<=2*c&&(a=this.angle-c,b=2*c-this.angle,this.dir=a<=b?"bottom":"left")
},scorencom:function(){
3==this.coright&&10>this.combo?(this.combo+=1,this.play.score+=50*this.combo,this.papertrue=2):3==this.coright&&10==this.combo?(this.combo=10,this.play.score+=50*this.combo,this.papertrue=2):
3>this.coright&&(this.papertrue=1,this.play.score+=50)
},pause:function(){
this.paused||(this.paused=!0,this.swipeon=!1)
},unpause:function(){
this.paused&&(this.paused=!1,this.swipeon=!0)
},killing:function(){
!0==this.ind&&this.indicator.kill();
for(var c=ig.game.getEntitiesByType("EntityOtherPlane"),d=0;
d<c.length;
d++)c[d].kill();
return this.ind
}
})
});
ig.baked=!0;

ig.module("game.entities.settings.count-plane").requires("game.entities.settings.settings","game.entities.primary").defines(function(){
EntityCountPlane=EntityPrimary.extend({
size:{
x:464,y:313
},name:"count-plane",scale:{
x:0.5,y:0.5
},animSheet:new ig.AnimationSheet("media/graphics/game/big-plane.png",464,313),sfxPlane:"planeSound",init:function(c,d,e){
this.parent(c,d,e);
ig.global.wm||(this.zIndex=ig.game.settings.zIndex.count,ig.game.sortEntitiesDeferred());
this.rightAnim()
},update:function(){
this.parent();

this.setScale(this.scale.x,this.scale.y)
},rightAnim:function(){
this.addAnim("idle",1,[0],!1);
this.currentAnim=this.anims.idle;
this.tween({
pos:{
x:this.pos.x+1700,y:this.pos.y
}
},1,{
easing:ig.Tween.Easing.Quartic.EaseIn
}).start();
ig.soundHandler.sfxPlayer.play(this.sfxPlane)
},draw:function(){
this.parent()
}
})
});
ig.baked=!0;

ig.module("game.entities.planes-game.countdown").requires("game.entities.settings.settings","game.entities.settings.count-plane","game.entities.primary").defines(function(){
EntityCountdown=EntityPrimary.extend({
size:{
x:144,y:148
},name:"count",scale:{
x:0.7,y:0.7
},one:new ig.AnimationSheet("media/graphics/game/count1.png",144,148),two:new ig.AnimationSheet("media/graphics/game/count2.png",144,148),three:new ig.AnimationSheet("media/graphics/game/count3.png",144,148),sfxCount:"countSound",init:function(c,
d,e){
this.parent(c,d,e);
ig.global.wm||(this.zIndex=ig.game.settings.zIndex.count,ig.game.sortEntitiesDeferred());
this.countAnim()
},update:function(){
this.parent();
this.setScale(this.scale.x,this.scale.y)
},countAnim:function(){
this.tween({

},1,{
onComplete:function(){
this.threeAnim()
}.bind(this)
}).start();
this.tween({

},2,{
onComplete:function(){
this.twoAnim()
}.bind(this)
}).start();
this.tween({

},3,{
onComplete:function(){
this.oneAnim()
}.bind(this)
}).start();
this.tween({

},4,{
onComplete:function(){
this.spawnAnimation()
}.bind(this)
}).start();

this.tween({

},5,{
onComplete:function(){
this.controlCount()
}.bind(this)
}).start()
},spawnAnimation:function(){
this.planeanim=ig.game.spawnEntity(EntityCountPlane,-400,ig.system.height/4)
},controlCount:function(){
ig.game.director.loadLevel(3)
},oneAnim:function(){
this.anims.idle=new ig.Animation(this.one,1,[0]);
this.currentAnim=this.anims.idle;
ig.soundHandler.sfxPlayer.play(this.sfxCount);
var c=this.tween({
scale:{
x:1,y:1
}
},0.3,{
easing:ig.Tween.Easing.Linear.EaseNone
}),d=this.tween({
scale:{
x:0,y:0
}
},0.25,
{
easing:ig.Tween.Easing.Linear.EaseNone
});
c.chain(d);
c.start()
},twoAnim:function(){
this.anims.idle=new ig.Animation(this.two,1,[0]);
this.currentAnim=this.anims.idle;
ig.soundHandler.sfxPlayer.play(this.sfxCount);
var c=this.tween({
scale:{
x:1,y:1
}
},0.3,{
easing:ig.Tween.Easing.Linear.EaseNone
}),d=this.tween({
scale:{
x:0,y:0
}
},0.25,{
easing:ig.Tween.Easing.Linear.EaseNone
});
c.chain(d);
c.start()
},threeAnim:function(){
this.anims.idle=new ig.Animation(this.three,1,[0]);
this.currentAnim=this.anims.idle;
ig.soundHandler.sfxPlayer.play(this.sfxCount);

var c=this.tween({
scale:{
x:1,y:1
}
},0.3,{
easing:ig.Tween.Easing.Linear.EaseNone
}),d=this.tween({
scale:{
x:0,y:0
}
},0.25,{
easing:ig.Tween.Easing.Linear.EaseNone
});
c.chain(d);
c.start()
}
})
});
ig.baked=!0;

ig.module("game.entities.planes-game.count-controller").requires("game.entities.settings.settings","game.entities.settings.controller","game.entities.settings.swipe-overlay","game.entities.planes-game.countdown","game.entities.primary").defines(function(){
EntityCountController=EntityController.extend({
name:"count-control",bg:new ig.Image("media/graphics/game/background/bg.png"),init:function(c,d,e){
this.parent(c,d,e);
ig.global.wm||(this.zIndex=ig.game.settings.zIndex.controller,this.countdown=ig.game.spawnEntity(EntityCountdown,
ig.system.width/2-70,ig.system.height/4+50),this.fadepause=ig.game.spawnEntity(EntityScreenFade,0,0),ig.game.sortEntitiesDeferred())
},ready:function(){

},update:function(){
this.parent()
},draw:function(){
this.parent();
this.bg.draw(this.pos.x,this.pos.y,0,0,960,540)
}
})
});
ig.baked=!0;

ig.module("game.levels.countdown").requires("impact.image","game.entities.planes-game.count-controller","game.entities.pointer").defines(function(){
LevelCount={
entities:[{
type:"EntityCountController",x:0,y:0
},{
type:"EntityPointer",x:50,y:50
},{
type:"EntityFadeScreen",x:684,y:160
}],layer:[{
name:"base",width:30,height:40,linkWithCollision:!1,visible:!0,tilesetName:"",repeat:!1,preRender:!1,distance:"1",tilesize:16,foreground:!1,data:[[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,
0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,
0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,
0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,
0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,
0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0]]
}]
}
});
ig.baked=!0;

ig.module("game.entities.buttons.button-start").requires("game.entities.buttons.button","game.entities.settings.settings").defines(function(){
EntityButtonStart=EntityButton.extend({
size:{
x:230,y:45
},offset:{
x:0,y:0
},type:ig.Entity.TYPE.B,cli:!1,sfxButton:"buttonSound",animSheet:new ig.AnimationSheet("media/graphics/game/btn-menu.png",230,45),init:function(c,d,e){
this.parent(c,d,e);
ig.global.wm||(this.zIndex=ig.game.settings.zIndex.button);
this.addAnim("idle",1,[0]);
this.addAnim("press",1,[1])
},ready:function(){

},
update:function(){
this.parent()
},endUp:function(){

},clicked:function(){
this.cli=!0;
this.currentAnim=this.anims.press;
ig.soundHandler.sfxPlayer.play(this.sfxButton)
},released:function(){
this.cli=!1;
this.currentAnim=this.anims.idle;
ig.game.tutor=!0
},draw:function(){
this.parent();
!1==this.cli?this.fnDrawText(ig.system.context,_STRINGS.Game.Start,this.pos.x+115,this.pos.y+30,"#ffffff","20pt neo"):this.fnDrawText(ig.system.context,_STRINGS.Game.Start,this.pos.x+115,this.pos.y+32,"#ffffff","20pt neo")
}
})
});

ig.baked=!0;

ig.module("game.entities.buttons.button-weeklychart").requires("game.entities.buttons.button","game.entities.settings.settings","game.entities.primary").defines(function(){
EntityButtonWeeklyChart=EntityButton.extend({
type:ig.Entity.TYPE.B,name:"btn-weeklychart",cli:!1,sfxButton:"buttonSound",data:{
animSheet:["media/graphics/game/button-weekly-popwhite.png","media/graphics/game/button-weekly.png","media/graphics/game/btn-menu.png"],size:[{
x:338,y:70
},{
x:338,y:60
},{
x:230,y:45
}],offset:[{
x:0,y:0
},{
x:0,
y:0
},{
x:0,y:0
}],sprite:[{
x:338,y:70
},{
x:338,y:60
},{
x:230,y:45
}],anims:[[[0],[0]],[[0],[1]],[[0],[1]]]
},init:function(c,d,e){
this.parent(c,d,e);
ig.global.wm||(this.zIndex=ig.game.settings.zIndex.button);
this.size=this.data.size[e.btnch];
this.offset=this.data.offset[e.btnch];
this.sprite=this.data.sprite[e.btnch];
this.animSheet=new ig.AnimationSheet(this.data.animSheet[e.btnch],this.sprite.x,this.sprite.y);
this.addAnim("idle",1,this.data.anims[e.btnch][0]);
this.addAnim("press",1,this.data.anims[e.btnch][1]);

this.currentAnim.pivot.x=this.size.x/2
},ready:function(){

},update:function(){
this.parent()
},endUp:function(){

},clicked:function(){
this.cli=!0;
this.currentAnim=this.anims.press;
ig.soundHandler.sfxPlayer.play(this.sfxButton);
ig.game.director.loadLevel(5)
},released:function(){
this.cli=!1;
this.currentAnim=this.anims.idle;
ig.game.director.loadLevel(5)
},draw:function(){
this.parent();
this.sprite==this.data.sprite[0]?this.fnDrawText(ig.system.context,_STRINGS.Word.WeeklyChart,this.pos.x+165,this.pos.y+48,
"#143B85","25pt neo"):this.sprite==this.data.sprite[1]?!1==this.cli?this.fnDrawText(ig.system.context,_STRINGS.Word.WeeklyChart,this.pos.x+165,this.pos.y+38,"#ffffff","20pt neo"):this.fnDrawText(ig.system.context,_STRINGS.Word.WeeklyChart,this.pos.x+165,this.pos.y+40,"#ffffff","20pt neo"):this.sprite==this.data.sprite[2]&&(!1==this.cli?this.fnDrawText(ig.system.context,_STRINGS.Word.WeeklyChart,this.pos.x+115,this.pos.y+30,"#ffffff","20pt neo"):this.fnDrawText(ig.system.context,_STRINGS.Word.WeeklyChart,
this.pos.x+115,this.pos.y+32,"#ffffff","20pt neo"))
}
})
});
ig.baked=!0;

ig.module("game.entities.buttons.button-close").requires("game.entities.buttons.button","game.entities.settings.settings").defines(function(){
EntityButtonClose=EntityButton.extend({
size:{
x:27,y:30
},offset:{
x:0,y:0
},type:ig.Entity.TYPE.B,cli:!1,sfxButton:"buttonSound",animSheet:new ig.AnimationSheet("media/graphics/game/btn-close.png",27,30),init:function(c,d,e){
this.parent(c,d,e);
ig.global.wm||(this.zIndex=ig.game.settings.zIndex.button);
this.addAnim("idle",1,[0]);
this.addAnim("press",1,[1])
},ready:function(){

},
update:function(){
this.parent()
},endUp:function(){

},clicked:function(){
this.cli=!0;
this.currentAnim=this.anims.press;
ig.soundHandler.sfxPlayer.play(this.sfxButton)
},released:function(){
this.cli=!1;
this.currentAnim=this.anims.idle;
ig.game.tutor=!1;
ig.game.how=!1;
ig.game.skip=!1
},draw:function(){
this.parent()
}
})
});
ig.baked=!0;

ig.module("game.entities.popup.popup-how").requires("game.entities.settings.settings","game.entities.primary","game.entities.buttons.button-close").defines(function(){
EntityPopupHow=EntityPrimary.extend({
how:new ig.Image("media/graphics/game/howtoplay.png",600,338),border:new ig.Image("media/graphics/game/pop-setting.png",348,92),show:!1,name:"pop-how",init:function(c,d,e){
this.parent(c,d,e);
ig.global.wm||(this.zIndex=ig.game.settings.zIndex.pophow,this.btnclose=ig.game.spawnEntity(EntityButtonClose,
this.pos.x+465,this.pos.y+500,{
how:2
}),ig.game.sortEntitiesDeferred());
this.pos.y=-1E3
},update:function(){
this.parent();
this.btnclose.zIndex=6001;
this.btnclose.pos.x=this.pos.x+320+380;
this.btnclose.pos.y=this.pos.y+140
},draw:function(){
this.parent();
this.border.draw(this.pos.x+250,this.pos.y+50,0,0,348,92);
this.how.draw(this.pos.x+120,this.pos.y+150,0,0,600,338);
this.fnDrawText(ig.system.context,_STRINGS.Word.How,this.pos.x+420,this.pos.y+110,"#143B85","30pt neo")
},showing:function(){
this.tween({
pos:{
y:this.pos.y+
1E3
}
},0.5,{
easing:ig.Tween.Easing.Linear.EaseNone
}).start();
this.show=!0
},hiding:function(){
this.tween({
pos:{
y:-1E3
}
},0.1).start();
this.show=!1
}
})
});
ig.baked=!0;

ig.module("game.entities.buttons.button-how").requires("game.entities.buttons.button","game.entities.settings.settings","game.entities.popup.popup-how").defines(function(){
EntityButtonHow=EntityButton.extend({
type:ig.Entity.TYPE.B,cli:!1,sfxButton:"buttonSound",data:{
animSheet:["media/graphics/game/button-weekly.png","media/graphics/game/btn-menu.png","media/graphics/game/setting-how.png"],size:[{
x:338,y:60
},{
x:230,y:45
},{
x:257,y:60
}],offset:[{
x:0,y:0
},{
x:0,y:0
},{
x:0,y:0
}],sprite:[{
x:338,y:60
},{
x:230,
y:45
},{
x:257,y:60
}],anims:[[[0],[1]],[[0],[1]],[[0],[1]]]
},init:function(c,d,e){
this.parent(c,d,e);
ig.global.wm||(this.zIndex=ig.game.settings.zIndex.button);
this.size=this.data.size[e.how];
this.offset=this.data.offset[e.how];
this.sprite=this.data.sprite[e.how];
this.animSheet=new ig.AnimationSheet(this.data.animSheet[e.how],this.sprite.x,this.sprite.y);
this.addAnim("idle",1,this.data.anims[e.how][0]);
this.addAnim("press",1,this.data.anims[e.how][1]);
this.currentAnim.pivot.x=this.size.x/2
},ready:function(){

},
update:function(){
this.parent()
},endUp:function(){

},clicked:function(){
this.cli=!0;
this.currentAnim=this.anims.press;
ig.soundHandler.sfxPlayer.play(this.sfxButton)
},released:function(){
this.cli=!1;
this.currentAnim=this.anims.idle;
ig.game.how=!0
},draw:function(){
this.parent();
this.sprite==this.data.sprite[0]?!1==this.cli?this.fnDrawText(ig.system.context,_STRINGS.Word.How,this.pos.x+165,this.pos.y+38,"#ffffff","20pt neo"):this.fnDrawText(ig.system.context,_STRINGS.Word.How,this.pos.x+165,this.pos.y+
40,"#ffffff","20pt neo"):this.sprite==this.data.sprite[1]?!1==this.cli?this.fnDrawText(ig.system.context,_STRINGS.Word.How,this.pos.x+115,this.pos.y+30,"#ffffff","20pt neo"):this.fnDrawText(ig.system.context,_STRINGS.Word.How,this.pos.x+115,this.pos.y+32,"#ffffff","20pt neo"):this.sprite==this.data.sprite[2]&&(!1==this.cli?this.fnDrawText(ig.system.context,_STRINGS.Word.How,this.pos.x+145,this.pos.y+38,"#ffffff","20pt neo"):this.fnDrawText(ig.system.context,_STRINGS.Word.How,this.pos.x+145,this.pos.y+
40,"#ffffff","20pt neo"))
}
})
});
ig.baked=!0;

ig.module("game.entities.buttons.button-sound-toggle").requires("game.entities.buttons.button","game.entities.settings.settings","game.entities.primary").defines(function(){
EntityButtonSoundToggle=EntityButton.extend({
size:{
x:50,y:51
},type:ig.Entity.TYPE.B,animSheet:new ig.AnimationSheet("media/graphics/game/btn-sound.png",50,51),sfx:"buttonSound",init:function(c,d,e){
this.parent(c,d,e);
ig.global.wm||(this.zIndex=ig.game.settings.zIndex.button);
this.addAnim("on",1,[0],!0);
this.addAnim("off",1,[1],
!0);
this.currentAnim=ig.game.soundOn?this.anims.on:this.anims.off
},update:function(){
this.parent()
},draw:function(){
this.parent()
},clicked:function(){
this.parent();
ig.soundHandler.sfxPlayer.play(this.sfx);
ig.game.soundOn=!ig.game.soundOn;
ig.game.soundOn?(ig.soundHandler.unmuteAll(!0),this.currentAnim=this.anims.on,ig.game.storage.set("plane-sound",!0)):(ig.soundHandler.muteAll(!0),this.currentAnim=this.anims.off,ig.game.storage.set("plane-sound",!1))
},clicking:function(){

},released:function(){

}
})
});

ig.baked=!0;

ig.module("game.entities.buttons.button-yes").requires("game.entities.buttons.button","game.entities.settings.settings").defines(function(){
EntityButtonYes=EntityButton.extend({
size:{
x:81,y:54
},offset:{
x:0,y:0
},type:ig.Entity.TYPE.B,cli:!1,sfxButton:"buttonSound",animSheet:new ig.AnimationSheet("media/graphics/game/btn-pop-tutorial.png",81,54),init:function(c,d,e){
this.parent(c,d,e);
ig.global.wm||(this.zIndex=ig.game.settings.zIndex.button);
this.addAnim("idle",1,[0]);
this.addAnim("press",1,[1])
},
ready:function(){

},update:function(){
this.parent()
},endUp:function(){

},clicked:function(){
this.cli=!0;
this.currentAnim=this.anims.press;
ig.soundHandler.sfxPlayer.play(this.sfxButton)
},released:function(){
this.cli=!1;
this.currentAnim=this.anims.idle;
1==ig.game.currentLevelAct?ig.game.director.loadLevel(6):2==ig.game.currentLevelAct&&(ig.game.togame=!1,ig.game.skip=!1,this.tween({

},0.3,{
onComplete:function(){
this.nextScene()
}.bind(this)
}).start())
},nextScene:function(){
ig.game.director.loadLevel(2)
},
draw:function(){
this.parent();
!1==this.cli?this.fnDrawText(ig.system.context,_STRINGS.Game.Yes,this.pos.x+40,this.pos.y+33,"#ffffff","20pt neo"):this.fnDrawText(ig.system.context,_STRINGS.Game.Yes,this.pos.x+40,this.pos.y+35,"#ffffff","20pt neo")
}
})
});
ig.baked=!0;

ig.module("game.entities.buttons.button-no").requires("game.entities.buttons.button","game.entities.settings.settings").defines(function(){
EntityButtonNo=EntityButton.extend({
size:{
x:81,y:54
},offset:{
x:0,y:0
},type:ig.Entity.TYPE.B,cli:!1,sfxButton:"buttonSound",animSheet:new ig.AnimationSheet("media/graphics/game/btn-pop-tutorial.png",81,54),init:function(c,d,e){
this.parent(c,d,e);
ig.global.wm||(this.zIndex=ig.game.settings.zIndex.button);
this.addAnim("idle",1,[0]);
this.addAnim("press",1,[1])
},ready:function(){

},
update:function(){
this.parent()
},endUp:function(){

},clicked:function(){
this.cli=!0;
this.currentAnim=this.anims.press;
ig.soundHandler.sfxPlayer.play(this.sfxButton)
},released:function(){
this.cli=!1;
this.currentAnim=this.anims.idle;
1==ig.game.currentLevelAct?ig.game.director.loadLevel(2):2==ig.game.currentLevelAct&&!0==ig.game.escape?(ig.game.togame=!1,ig.game.skip=!1,this.tween({

},0.3,{
onComplete:function(){
this.nextScene()
}.bind(this)
}).start()):2==ig.game.currentLevelAct&&!1==ig.game.escape&&(ig.game.skip=
!1,ig.game.klik=!1,ig.game.pressed=!1)
},nextScene:function(){
ig.game.director.reloadLevel()
},draw:function(){
this.parent();
!1==this.cli?this.fnDrawText(ig.system.context,_STRINGS.Game.No,this.pos.x+41,this.pos.y+33,"#ffffff","20pt neo"):this.fnDrawText(ig.system.context,_STRINGS.Game.No,this.pos.x+41,this.pos.y+35,"#ffffff","20pt neo")
}
})
});
ig.baked=!0;

ig.module("game.entities.popup.popup-tutorial").requires("game.entities.settings.settings","game.entities.primary","game.entities.buttons.button-yes","game.entities.buttons.button-no","game.entities.buttons.button-close").defines(function(){
EntityPopupTutorial=EntityPrimary.extend({
size:{
x:277,y:158
},border:new ig.Image("media/graphics/game/pop-tutorial-border.png",277,158),show:!1,name:"pop-tutorial",init:function(c,d,e){
this.parent(c,d,e);
ig.global.wm||(this.zIndex=ig.game.settings.zIndex.pop,this.btnyes=
ig.game.spawnEntity(EntityButtonYes,this.pos.x+465,this.pos.y+500,{
res:0
}),this.btnno=ig.game.spawnEntity(EntityButtonNo,this.pos.x+465,this.pos.y+500,{
re:0
}),this.btnclose=ig.game.spawnEntity(EntityButtonClose,this.pos.x+465,this.pos.y+500),ig.game.sortEntitiesDeferred());
this.pos.y=-1E3
},update:function(){
this.parent();
var c=this.pos.x+320;
this.btnyes.pos.x=c+10;
this.btnno.pos.x=c+100;
this.btnclose.pos.x=c+210;
c=this.pos.y+280;
this.btnyes.pos.y=c;
this.btnno.pos.y=c;
this.btnclose.pos.y=c-90
},draw:function(){
this.parent();

this.border.draw(this.pos.x+275,this.pos.y+200,0,0,277,158);
this.fnDrawText(ig.system.context,_STRINGS.Tutorial.Tutorial,this.pos.x+413,this.pos.y+250,"#143B85","30pt neo")
},showing:function(){
this.tween({
pos:{
y:this.pos.y+1E3
}
},0.5,{
easing:ig.Tween.Easing.Linear.EaseNone
}).start();
this.show=!0
},hiding:function(){
this.tween({
pos:{
y:-1E3
}
},0.1).start();
this.show=!1
}
})
});
ig.baked=!0;

ig.module("game.entities.planes-game.menu-controller").requires("game.entities.settings.settings","game.entities.settings.controller","game.entities.settings.swipe-overlay","game.entities.buttons.button-start","game.entities.buttons.button-weeklychart","game.entities.buttons.button-how","game.entities.buttons.button-more-games","game.entities.buttons.button-sound-toggle","game.entities.popup.popup-tutorial","game.entities.popup.popup-how","game.entities.planes-game.countdown","game.entities.primary").defines(function(){
EntityMenuController=
EntityController.extend({
name:"menu",bg:new ig.Image("media/graphics/splash/desktop/loading-page.png"),init:function(c,d,e){
this.parent(c,d,e);
ig.game.currentLevelAct=1;
ig.global.wm||(this.zIndex=ig.game.settings.zIndex.controller,this.btnstart=ig.game.spawnEntity(EntityButtonStart,ig.system.width/2-130,ig.system.height/2),this.btnweek=ig.game.spawnEntity(EntityButtonWeeklyChart,ig.system.width/2-130,ig.system.height/2+60,{
btnch:2
}),this.btnhow=ig.game.spawnEntity(EntityButtonHow,ig.system.width/
2-130,ig.system.height/2+120,{
how:1
}),this.btnmore=ig.game.spawnEntity(EntityButtonMoreGames,ig.system.width/2-130,ig.system.height/2+180),this.PopupHow=ig.game.spawnEntity(EntityPopupHow,ig.system.width/18,-1E3),this.tutorialPopup=ig.game.spawnEntity(EntityPopupTutorial,ig.system.width/18,-1E3),this.btnsound=ig.game.spawnEntity(EntityButtonSoundToggle,ig.system.width/2+400,ig.system.height/30-5),ig.game.sortEntitiesDeferred())
},ready:function(){
this.bulan=(new Date).getMonth();
this.week=this.weekAndDay();

ig.game.nowmonth=this.bulan;
ig.game.storage.set("now-month",ig.game.nowmonth);
ig.game.nowweek=this.week;
ig.game.storage.set("now-week",ig.game.nowweek);
this.checkResetRes();
this.checkResetScore()
},update:function(){
this.parent();
this.checkTutorial();
this.checkHow()
},checkResetScore:function(){
ig.game.lastweek!==ig.game.nowweek&&0==ig.game.wes?(ig.game.lastweek=ig.game.nowweek,ig.game.storage.set("last-week",ig.game.lastweek),ig.game.planescore=[0,0,0,0,0,0,0],ig.game.maxscore=[0,0,0,0,0,0,0],ig.game.wes+=
1):(ig.game.lastweek=ig.game.nowweek,ig.game.storage.set("last-week",ig.game.lastweek),ig.game.wes=0)
},checkResetRes:function(){
ig.game.lastmonth!==ig.game.nowmonth&&0==ig.game.res?(ig.game.lastmonth=ig.game.nowmonth,ig.game.storage.set("last-month",ig.game.lastmonth),ig.game.res=1,ig.game.maxscore=[0,0,0,0,0,0,0],ig.game.planescore=[0,0,0,0,0,0,0],ig.game.planepersen=[0,0,0,0,0,0,0],ig.game.firstweek=[0,0,0,0,0,0,0],ig.game.secondweek=[0,0,0,0,0,0,0],ig.game.thirdweek=[0,0,0,0,0,0,0],ig.game.fourthweek=
[0,0,0,0,0,0,0],ig.game.fifthweek=[0,0,0,0,0,0,0],ig.game.allweek=[0,0,0,0,0]):(ig.game.lastmonth=ig.game.nowmonth,ig.game.storage.set("last-month",ig.game.lastmonth),ig.game.res=0)
},checkTutorial:function(){
ig.game.tutor&&!this.tutorialPopup.show&&(this.fadepause=ig.game.spawnEntity(EntityScreenFade,0,0),this.btnstart.zIndex=3009,this.btnweek.zIndex=3009,this.btnhow.zIndex=3009,this.tutorialPopup.showing());
!ig.game.tutor&&this.tutorialPopup.show&&(this.fadepause.kill(),this.btnstart.zIndex=4E3,
this.btnweek.zIndex=4E3,this.btnhow.zIndex=4E3,this.tutorialPopup.hiding())
},checkHow:function(){
ig.game.how&&!this.PopupHow.show&&(this.fadepause=ig.game.spawnEntity(EntityScreenFade,0,0),this.fadepause.zIndex=5005,this.PopupHow.showing());
!ig.game.how&&this.PopupHow.show&&(this.fadepause.kill(),this.fadepause.zIndex=5005,this.PopupHow.hiding())
},draw:function(){
this.parent();
this.bg.draw(this.pos.x,this.pos.y,0,0,960,540)
}
})
});
ig.baked=!0;

ig.module("game.levels.menu").requires("impact.image","game.entities.planes-game.menu-controller","game.entities.pointer").defines(function(){
LevelMenu={
entities:[{
type:"EntityMenuController",x:0,y:0
},{
type:"EntityPointer",x:50,y:50
},{
type:"EntityFadeScreen",x:684,y:160
}],layer:[{
name:"base",width:30,height:40,linkWithCollision:!1,visible:!0,tilesetName:"",repeat:!1,preRender:!1,distance:"1",tilesize:16,foreground:!1,data:[[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,
0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,
0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,
0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,
0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,
0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0]]
}]
}
});
ig.baked=!0;

ig.module("game.entities.settings.timerinject").requires("impact.timer").defines(function(){
ig.Timer.inject({
countdown:function(){
if(0<this.delta())return{
d:0,h:0,m:0,s:0
};
var c,d,e,f=Math.floor(Math.abs(this.delta())),f=f+1;
e=Math.floor(f/60);
f%=60;
d=Math.floor(e/60);
e%=60;
c=Math.floor(d/24);
d%=24;
return 0>c&&0>d&&0>e&&0>f?null:{
d:c,h:d,m:e,s:f
}
},countdownOstring:function(){
if(0<this.delta())return null;
var c=this.countdown();
c.d=("0"+c.d).slice(-2);
c.h=("0"+c.h).slice(-2);
c.m=("0"+c.m).slice(-2);

c.s=("0"+c.s).slice(-2);
return c
},progress:function(){
return 0<this.delta()?null:(this.target+this.delta())/this.target
}
})
});
ig.baked=!0;

ig.module("game.entities.planes-game.background").requires("impact.entity","game.entities.settings.settings").defines(function(){
EntityBackground=ig.Entity.extend({
size:{
x:10,y:10
},name:"bg",runanim:!1,bg:new ig.AnimationSheet("media/graphics/game/background/bg.png",960,540),fg:new ig.AnimationSheet("media/graphics/game/background/fg.png",960,540),init:function(c,d,e){
this.parent(c,d,e);
this.runanim=!0;
ig.global.wm||(this.zIndex=ig.game.settings.zIndex.background,ig.game.sortEntitiesDeferred());
this.backGround();

this.tweeningAll()
},update:function(){
this.parent();
this.checkPause()
},checkPause:function(){
ig.game.paused&&!this.pausetween?(this.pauseTweens(),this.pausetween=!0):!ig.game.paused&&this.pausetween&&(this.resumeTweens(),this.pausetween=!1)
},tweeningAll:function(){
this.tweenGround();
this.tween({

},25,{
onComplete:function(){
this.tweenFore()
}.bind(this)
}).start()
},tweenGround:function(){
var c=this.tween({
currentAnim:{
alpha:1
}
},12.5,{
easing:ig.Tween.Easing.Sinusoidal.EaseIn
}),d=this.tween({
currentAnim:{
alpha:0.7
}
},
12.5,{
easing:ig.Tween.Easing.Sinusoidal.EaseIn
});
c.chain(d);
c.start()
},tweenFore:function(){
this.foreGround();
var c=this.tween({
currentAnim:{
alpha:0.7
}
},1,{
easing:ig.Tween.Easing.Sinusoidal.EaseIn
}),d=this.tween({
currentAnim:{
alpha:1
}
},1,{
easing:ig.Tween.Easing.Sinusoidal.EaseIn
});
c.chain(d);
c.start()
},backGround:function(){
this.anims.back=new ig.Animation(this.bg,1,[0]);
this.currentAnim=this.anims.back
},foreGround:function(){
this.anims.fore=new ig.Animation(this.fg,1,[0]);
this.currentAnim=this.anims.fore;

this.currentAnim.alpha=0.2
}
})
});
ig.baked=!0;

ig.module("game.entities.planes-game.paper-plane").requires("game.entities.settings.settings","game.entities.primary").defines(function(){
EntityPaperPlane=EntityPrimary.extend({
size:{
x:37,y:54
},name:"plane",alpha:1,animSheet:new ig.AnimationSheet("media/graphics/game/plane.png",37,54),init:function(c,d,e){
this.parent(c,d,e);
ig.global.wm||(this.zIndex=ig.game.settings.zIndex.paperPlane,ig.game.sortEntitiesDeferred());
this.addAnim("idle",1,[0]);
this.currentAnim=this.anims.idle;
this.anims.idle.alpha=
0;
this.currentAnim.pivot.x=this.size.x/2
},update:function(){
this.parent()
},flipAnim:function(c){
var d=this.fnGetQuadrantAnimation();
this.shuffledDirection=c;
"left"==this.shuffledDirection?this.anims.idle.angle=d.left:"right"==this.shuffledDirection?this.anims.idle.angle=d.right:"top"==this.shuffledDirection?this.anims.idle.angle=d.top:"bottom"==this.shuffledDirection&&(this.anims.idle.angle=d.bottom)
},fadeAnim:function(c,d,e){
var f={
x:this.pos.x,y:this.pos.y
};
"left"==this.shuffledDirection?f.x-=c:
"right"==this.shuffledDirection?f.x+=c:"top"==this.shuffledDirection?f.y-=c:"bottom"==this.shuffledDirection&&(f.y+=c);
this.tween({
pos:f,currentAnim:{
alpha:d
}
},0.4,{
easing:e
}).start()
},draw:function(){
this.parent()
}
})
});
ig.baked=!0;

ig.module("game.entities.planes-game.other-plane").requires("impact.entity","game.entities.settings.settings","game.entities.planes-game.paper-plane").defines(function(){
EntityOtherPlane=EntityPaperPlane.extend({
size:{
x:37,y:54
},name:"other-plane",animSheet:new ig.AnimationSheet("media/graphics/game/plane.png",37,54),init:function(c,d,e){
this.parent(c,d,e);
ig.global.wm||(this.zIndex=ig.game.settings.zIndex.paperPlane,ig.game.sortEntitiesDeferred())
},update:function(){
this.parent()
},flipAnim:function(c){
this.parent(c)
},
fadeAnim:function(c,d,e){
this.parent(c,d,e)
},draw:function(){
this.parent()
}
})
});
ig.baked=!0;

ig.module("game.entities.planes-game.border").requires("game.entities.settings.settings","game.entities.primary").defines(function(){
EntityBorder=EntityPrimary.extend({
name:"border",data:{
animSheet:["media/graphics/game/border.png","media/graphics/game/weekly-score-border.png"],size:[{
x:192,y:42
},{
x:422,y:416
}],offset:[{
x:0,y:0
},{
x:0,y:0
}],sprite:[{
x:192,y:42
},{
x:422,y:416
}]
},init:function(c,d,e){
this.parent(c,d,e);
ig.global.wm||(this.zIndex=ig.game.settings.zIndex.border);
this.size=this.data.size[e.border];

this.offset=this.data.offset[e.border];
this.sprite=this.data.sprite[e.border];
this.animSheet=new ig.AnimationSheet(this.data.animSheet[e.border],this.sprite.x,this.sprite.y);
this.addAnim("idle",1,[0],!0);
this.currentAnim=this.anims.idle;
this.currentAnim.pivot.x=this.size.x/2
},update:function(){
this.parent()
},draw:function(){
this.parent()
}
})
});
ig.baked=!0;

ig.module("game.entities.planes-game.score").requires("game.entities.settings.settings","game.entities.primary").defines(function(){
EntityScore=EntityPrimary.extend({
size:{
x:192,y:42
},name:"score-text",init:function(c,d,e){
this.parent(c,d,e);
ig.global.wm||(this.zIndex=ig.game.settings.zIndex.text)
},update:function(){
this.parent()
},drawScore:function(){
this.play=ig.game.getEntityByName("game");
this.fnDrawText(ig.system.context,_STRINGS.Game.Score,this.pos.x+45,this.pos.y+27,"#dc5757","15pt neo");
this.fnDrawText(ig.system.context,
""+this.play.score,this.pos.x+140,this.pos.y+30,"#143B85","20pt neo")
},draw:function(){
this.parent();
this.drawScore()
}
})
});
ig.baked=!0;

ig.module("game.entities.planes-game.timer").requires("game.entities.settings.settings","game.entities.primary").defines(function(){
EntityTimer=EntityPrimary.extend({
size:{
x:192,y:42
},name:"timer",font:new ig.Font("media/fonts/font-timer.png"),secTimer:null,paused:!1,init:function(c,d,e){
this.parent(c,d,e);
ig.global.wm||(this.zIndex=ig.game.settings.zIndex.text);
this.play=ig.game.getEntityByName("game");
this.secTimer=new ig.Timer(30)
},update:function(){
this.parent();
ig.game.paused?this.secTimer.pause():
this.secTimer.unpause()
},drawTimer:function(){
this.play=ig.game.getEntityByName("game");
this.fnDrawText(ig.system.context,_STRINGS.Game.Time,this.pos.x+40,this.pos.y+27,"#dc5757","15pt neo")
},draw:function(){
this.parent();
this.drawTimer();
this.fnDrawText(ig.system.context,this.secTimer.countdown().s,this.pos.x+132,this.pos.y+30,"#143B85","20pt neo")
}
})
});
ig.baked=!0;

ig.module("game.entities.planes-game.combo").requires("game.entities.settings.settings","game.entities.primary").defines(function(){
EntityCombo=EntityPrimary.extend({
size:{
x:192,y:42
},name:"combo",init:function(c,d,e){
this.parent(c,d,e);
ig.global.wm||(this.zIndex=ig.game.settings.zIndex.text)
},update:function(){
this.parent()
},drawCombo:function(){
this.play=ig.game.getEntityByName("swipe");
this.fnDrawText(ig.system.context,_STRINGS.Game.Combo,this.pos.x+50,this.pos.y+27,"#dc5757","15pt neo");
this.fnDrawText(ig.system.context,
"x"+this.play.combo,this.pos.x+140,this.pos.y+30,"#143B85","20pt neo")
},draw:function(){
this.parent();
this.drawCombo()
}
})
});
ig.baked=!0;

ig.module("game.entities.planes-game.moon").requires("game.entities.primary","game.entities.settings.settings").defines(function(){
EntityMoon=EntityPrimary.extend({
size:{
x:143,y:143
},name:"moon",moonspeed:22,runanim:!1,moon:new ig.AnimationSheet("media/graphics/game/moon.png",143,143),init:function(c,d,e){
this.parent(c,d,e);
this.runanim=!0;
ig.global.wm||(this.zIndex=ig.game.settings.zIndex.moon);
this.moonAnim();
this.tweenMoon()
},update:function(){
this.parent();
this.checkPause()
},checkPause:function(){
ig.game.paused&&
!this.pausetween?(this.pauseTweens(),this.pausetween=!0):!ig.game.paused&&this.pausetween&&(this.resumeTweens(),this.pausetween=!1)
},tweenMoon:function(){
this.tween1=this.tween({
pos:{
y:this.pos.y
}
},this.moonspeed,{
easing:ig.Tween.Easing.Back.EaseOut
});
this.tween2=this.tween({
pos:{
y:this.pos.y+180
}
},this.moonspeed,{
easing:ig.Tween.Easing.Back.EaseOut
});
this.tween1.chain(this.tween2);
this.tween1.start()
},moonAnim:function(){
this.anims.idle=new ig.Animation(this.moon,1,[0]);
this.currentAnim=this.anims.idle
}
})
});

ig.baked=!0;

ig.module("game.entities.buttons.button-weeklyresult").requires("game.entities.buttons.button","game.entities.settings.settings").defines(function(){
EntityButtonWeeklyResult=EntityButton.extend({
size:{
x:338,y:60
},offset:{
x:0,y:0
},type:ig.Entity.TYPE.B,sfxButton:"buttonSound",animSheet:new ig.AnimationSheet("media/graphics/game/button-weekly-result.png",338,60),init:function(c,d,e){
this.parent(c,d,e);
ig.global.wm||(this.zIndex=ig.game.settings.zIndex.button);
this.addAnim("idle",1,[0]);
this.addAnim("press",
1,[1])
},ready:function(){

},update:function(){
this.parent()
},endUp:function(){

},clicked:function(){
this.currentAnim=this.anims.press;
ig.soundHandler.sfxPlayer.play(this.sfxButton)
},released:function(){
this.currentAnim=this.anims.idle;
ig.game.director.loadLevel(4)
}
})
});
ig.baked=!0;

ig.module("game.entities.popup.popup-end").requires("game.entities.settings.settings","game.entities.primary","game.entities.buttons.button-weeklyresult").defines(function(){
EntityPopupEnd=EntityPrimary.extend({
size:{
x:479,y:100
},border:new ig.Image("media/graphics/game/pop-border.png"),name:"pop-end",show:!1,init:function(c,d,e){
this.parent(c,d,e);
ig.global.wm||(this.zIndex=ig.game.settings.zIndex.pop,this.btnweeklyresult=ig.game.spawnEntity(EntityButtonWeeklyResult,this.pos.x+465,this.pos.y+500),
ig.game.sortEntitiesDeferred());
this.pos.y=-1E3;
this.play=ig.game.getEntityByName("game");
this.swipe=ig.game.getEntityByName("swipe");
this.dateToday()
},ready:function(){

},update:function(){
this.parent();
this.btnweeklyresult.pos.x=this.pos.x+300;
this.btnweeklyresult.pos.y=this.pos.y+400
},drawScore:function(){
this.fnDrawText(ig.system.context,_STRINGS.Game.Score,this.pos.x+390,this.pos.y+250,"#143B85","25pt neo");
this.fnDrawText(ig.system.context,""+this.play.score,this.pos.x+560,this.pos.y+250,"#F70808",
"25pt neo")
},drawCorrect:function(){
this.fnDrawText(ig.system.context,_STRINGS.Game.Correct,this.pos.x+372,this.pos.y+300,"#143B85","25pt neo");
this.fnDrawText(ig.system.context,""+this.swipe.toright,this.pos.x+560,this.pos.y+300,"#F70808","25pt neo")
},drawAccuracy:function(){
this.fnDrawText(ig.system.context,_STRINGS.Game.Accuracy,this.pos.x+356,this.pos.y+350,"#143B85","25pt neo");
this.fnDrawText(ig.system.context,""+this.play.persen+" % ",this.pos.x+582,this.pos.y+350,"#F70808","25pt neo")
},draw:function(){
this.parent();

this.swipe=ig.game.getEntityByName("swipe");
this.border.draw(this.pos.x+230,this.pos.y+100,0,0,479,100);
this.fnDrawText(ig.system.context,_STRINGS.Word.Congratulation,this.pos.x+465,this.pos.y+150,"#F70808","30pt neo");
this.fnDrawText(ig.system.context,_STRINGS.Word.Completed,this.pos.x+468,this.pos.y+180,"#143B85","16pt neo");
this.drawScore();
this.drawCorrect();
this.drawAccuracy()
},showing:function(){
this.tween({
pos:{
y:0
}
},0.5,{
easing:ig.Tween.Easing.Linear.EaseNone
}).start();
this.show=!0
},hiding:function(){
this.tween({
pos:{
y:-1*
ig.system.height
}
},0.1).start();
this.show=!1
},dateToday:function(){
this.getFullToday();
this.day=(new Date).getDay();
this.week=this.weekAndDay();
switch(this.day){
case 0:this.day=0;
this.trueFalsePlane(0);
this.checkWeek(0);
break;
case 1:this.day=1;
this.trueFalsePlane(1);
this.checkWeek(1);
break;
case 2:this.day=2;
this.trueFalsePlane(2);
this.checkWeek(2);
break;
case 3:this.day=3;
this.trueFalsePlane(3);
this.checkWeek(3);
break;
case 4:this.day=4;
this.trueFalsePlane(4);
this.checkWeek(4);
break;
case 5:this.day=
5;
this.trueFalsePlane(5);
this.checkWeek(5);
break;
case 6:this.day=6,this.trueFalsePlane(6),this.checkWeek(6)
}
},checkWeek:function(c){
this.day=(new Date).getDay();
this.week=this.weekAndDay();
this.lastweek=this.week-1;
1==this.week&&(this.bestScore(this.day),this.maxscoreDay(this.day),ig.game.firstweek[c]=ig.game.maxscore[c],ig.game.storage.set("plane-week1",ig.game.firstweek),this.checkHighScoreWeek(this.week));
2==this.week&&(this.bestScore(this.day),this.maxscoreDay(this.day),ig.game.secondweek[c]=
ig.game.maxscore[c],ig.game.storage.set("plane-week2",ig.game.secondweek),this.checkHighScoreWeek(this.week));
3==this.week&&(this.bestScore(this.day),this.maxscoreDay(this.day),ig.game.thirdweek[c]=ig.game.maxscore[c],ig.game.storage.set("plane-week3",ig.game.thirdweek),this.checkHighScoreWeek(this.week));
4==this.week&&(this.bestScore(this.day),this.maxscoreDay(this.day),ig.game.fourthweek[c]=ig.game.maxscore[c],ig.game.storage.set("plane-week4",ig.game.fourthweek),this.checkHighScoreWeek(this.week));

5==this.week&&(this.bestScore(this.day),this.maxscoreDay(this.day),ig.game.fifthweek[c]=ig.game.maxscore[c],ig.game.storage.set("plane-week5",ig.game.fifthweek),this.checkHighScoreWeek(this.week))
},bestScore:function(c){
this.play.score<ig.game.planescore[c]?(ig.game.best=ig.game.planescore[c],ig.game.planescore[c]=ig.game.best,ig.game.storage.set("plane-score",ig.game.planescore)):this.play.score>ig.game.planescore[c]?(ig.game.best=this.play.score,ig.game.planescore[c]=ig.game.best,ig.game.storage.set("plane-score",
ig.game.planescore)):this.play.score==ig.game.planescore[c]&&(ig.game.best=this.play.score,ig.game.planescore[c]=ig.game.best,ig.game.storage.set("plane-score",ig.game.planescore))
},maxscoreDay:function(c){
this.play.score<ig.game.maxscore[c]?(ig.game.maxscore[c]=ig.game.maxscore[c],ig.game.storage.set("plane-maxscore",ig.game.maxscore)):this.play.score>ig.game.maxscore[c]?(ig.game.maxscore[c]=ig.game.planescore[c],ig.game.storage.set("plane-maxscore",ig.game.maxscore)):this.play.score==ig.game.maxscore[c]&&
(ig.game.maxscore[c]=ig.game.maxscore[c],ig.game.storage.set("plane-maxscore",ig.game.maxscore))
},trueFalsePlane:function(c){
ig.game.planeright[c]=this.swipe.toright;
ig.game.storage.set("plane-right",ig.game.planeright);
ig.game.planefalse[c]=this.swipe.tofalse;
ig.game.storage.set("plane-false",ig.game.planefalse);
ig.game.planepersen[c]=this.play.persen;
ig.game.storage.set("plane-accuracy",ig.game.planepersen)
}
})
});
ig.baked=!0;

ig.module("game.entities.buttons.button-home").requires("game.entities.buttons.button","game.entities.settings.settings").defines(function(){
EntityButtonHome=EntityButton.extend({
type:ig.Entity.TYPE.B,cli:!1,sfxButton:"buttonSound",data:{
animSheet:["media/graphics/game/button-weekly.png","media/graphics/game/setting-home.png"],size:[{
x:338,y:60
},{
x:257,y:60
}],offset:[{
x:0,y:0
},{
x:0,y:0
}],sprite:[{
x:338,y:60
},{
x:257,y:60
}],anims:[[[0],[1]],[[0],[1]]]
},init:function(c,d,e){
this.parent(c,d,e);
ig.global.wm||
(this.zIndex=ig.game.settings.zIndex.button);
this.size=this.data.size[e.home];
this.offset=this.data.offset[e.home];
this.sprite=this.data.sprite[e.home];
this.animSheet=new ig.AnimationSheet(this.data.animSheet[e.home],this.sprite.x,this.sprite.y);
this.addAnim("idle",1,this.data.anims[e.home][0]);
this.addAnim("press",1,this.data.anims[e.home][1]);
this.currentAnim.pivot.x=this.size.x/2
},ready:function(){

},update:function(){
this.parent()
},endUp:function(){

},clicked:function(){
this.cli=!0;
this.currentAnim=
this.anims.press;
ig.soundHandler.sfxPlayer.play(this.sfxButton)
},released:function(){
this.cli=!1;
this.currentAnim=this.anims.idle;
ig.game.how=!1;
ig.game.paused=!1;
ig.game.tutor=!1;
ig.game.director.loadLevel(1)
},draw:function(){
this.parent();
this.sprite==this.data.sprite[0]&&(!1==this.cli?this.fnDrawText(ig.system.context,_STRINGS.Word.Home,this.pos.x+165,this.pos.y+38,"#ffffff","20pt neo"):this.fnDrawText(ig.system.context,_STRINGS.Word.Home,this.pos.x+165,this.pos.y+40,"#ffffff","20pt neo"));
this.sprite==
this.data.sprite[1]&&(!1==this.cli?this.fnDrawText(ig.system.context,_STRINGS.Word.Home,this.pos.x+197,this.pos.y+38,"#ffffff","20pt neo"):this.fnDrawText(ig.system.context,_STRINGS.Word.Home,this.pos.x+197,this.pos.y+40,"#ffffff","20pt neo"))
}
})
});
ig.baked=!0;

ig.module("game.entities.buttons.button-restart").requires("game.entities.buttons.button","game.entities.settings.settings").defines(function(){
EntityButtonRestart=EntityButton.extend({
type:ig.Entity.TYPE.B,cli:!1,sfxButton:"buttonSound",data:{
animSheet:["media/graphics/game/setting-restart.png"],size:[{
x:257,y:60
}],offset:[{
x:0,y:0
}],sprite:[{
x:257,y:60
}],anims:[[[0],[1]]]
},init:function(c,d,e){
this.parent(c,d,e);
ig.global.wm||(this.zIndex=ig.game.settings.zIndex.button);
this.size=this.data.size[e.re];

this.offset=this.data.offset[e.re];
this.sprite=this.data.sprite[e.re];
this.animSheet=new ig.AnimationSheet(this.data.animSheet[e.re],this.sprite.x,this.sprite.y);
this.addAnim("idle",1,this.data.anims[e.re][0]);
this.addAnim("press",1,this.data.anims[e.re][1]);
this.currentAnim.pivot.x=this.size.x/2
},ready:function(){

},update:function(){
this.parent()
},endUp:function(){

},clicked:function(){
this.cli=!0;
this.currentAnim=this.anims.press;
ig.soundHandler.sfxPlayer.play(this.sfxButton)
},released:function(){
this.cli=
!1;
this.currentAnim=this.anims.idle;
ig.game.paused=!1;
ig.game.director.loadLevel(2)
},draw:function(){
this.parent();
this.sprite==this.data.sprite[0]&&(!1==this.cli?this.fnDrawText(ig.system.context,_STRINGS.Game.Restart,this.pos.x+175,this.pos.y+38,"#ffffff","20pt neo"):this.fnDrawText(ig.system.context,_STRINGS.Game.Restart,this.pos.x+175,this.pos.y+40,"#ffffff","20pt neo"))
}
})
});
ig.baked=!0;

ig.module("game.entities.buttons.button-resume").requires("game.entities.buttons.button","game.entities.settings.settings").defines(function(){
EntityButtonResume=EntityButton.extend({
type:ig.Entity.TYPE.B,cli:!1,sfxButton:"buttonSound",data:{
animSheet:["media/graphics/game/setting-resume.png"],size:[{
x:257,y:60
}],offset:[{
x:0,y:0
}],sprite:[{
x:257,y:60
}],anims:[[[0],[1]]]
},init:function(c,d,e){
this.parent(c,d,e);
ig.global.wm||(this.zIndex=ig.game.settings.zIndex.button);
this.size=this.data.size[e.res];

this.offset=this.data.offset[e.res];
this.sprite=this.data.sprite[e.res];
this.animSheet=new ig.AnimationSheet(this.data.animSheet[e.res],this.sprite.x,this.sprite.y);
this.addAnim("idle",1,this.data.anims[e.res][0]);
this.addAnim("press",1,this.data.anims[e.res][1]);
this.currentAnim.pivot.x=this.size.x/2
},ready:function(){

},update:function(){
this.parent()
},endUp:function(){

},clicked:function(){
this.cli=!0;
this.currentAnim=this.anims.press;
ig.soundHandler.sfxPlayer.play(this.sfxButton)
},released:function(){
this.cli=
!1;
this.currentAnim=this.anims.idle;
ig.game.paused=!1
},draw:function(){
this.parent();
this.sprite==this.data.sprite[0]&&(!1==this.cli?this.fnDrawText(ig.system.context,_STRINGS.Game.Resume,this.pos.x+180,this.pos.y+38,"#ffffff","20pt neo"):this.fnDrawText(ig.system.context,_STRINGS.Game.Resume,this.pos.x+180,this.pos.y+40,"#ffffff","20pt neo"))
}
})
});
ig.baked=!0;

ig.module("game.entities.popup.popup-paused").requires("game.entities.settings.settings","game.entities.primary","game.entities.buttons.button-home","game.entities.buttons.button-restart","game.entities.buttons.button-how","game.entities.buttons.button-resume").defines(function(){
EntityPopupPaused=EntityPrimary.extend({
size:{
x:348,y:92
},border:new ig.Image("media/graphics/game/pop-setting.png",348,92),show:!1,completedTween:!0,name:"pop-pause",init:function(c,d,e){
this.parent(c,d,e);
ig.global.wm||
(this.zIndex=ig.game.settings.zIndex.pop,this.btnresume=ig.game.spawnEntity(EntityButtonResume,this.pos.x+465,this.pos.y+500,{
res:0
}),this.btnrestart=ig.game.spawnEntity(EntityButtonRestart,this.pos.x+465,this.pos.y+500,{
re:0
}),this.btnhow=ig.game.spawnEntity(EntityButtonHow,this.pos.x+465,this.pos.y+500,{
how:2
}),this.btnhome=ig.game.spawnEntity(EntityButtonHome,this.pos.x+465,this.pos.y+500,{
home:1
}),this.PopupHow=ig.game.spawnEntity(EntityPopupHow,ig.system.width/18,-1E3),ig.game.sortEntitiesDeferred());

this.pos.y=-1E3
},update:function(){
this.parent();
this.checkHow();
var c=this.pos.x+300;
this.btnresume.pos.x=c;
this.btnrestart.pos.x=c;
this.btnhow.pos.x=c;
this.btnhome.pos.x=c;
c=this.pos.y+200;
this.btnresume.pos.y=c;
this.btnrestart.pos.y=c+70;
this.btnhow.pos.y=c+140;
this.btnhome.pos.y=c+210
},checkHow:function(){
ig.game.how&&!this.PopupHow.show&&(this.fadepause=ig.game.spawnEntity(EntityScreenFade,0,0),this.fadepause.zIndex=5005,this.PopupHow.showing());
!ig.game.how&&this.PopupHow.show&&(this.fadepause.kill(),
this.PopupHow.hiding())
},draw:function(){
this.parent();
this.border.draw(this.pos.x+255,this.pos.y+100,0,0,479,100);
this.fnDrawText(ig.system.context,_STRINGS.Game.Settings,this.pos.x+430,this.pos.y+165,"#143B85","40pt neo")
},showing:function(){
this.tween({
pos:{
y:this.pos.y+1E3
}
},0.5,{
easing:ig.Tween.Easing.Linear.EaseNone
}).start();
this.show=!0
},hiding:function(){
this.tween({
pos:{
y:-1E3
}
},0.1).start();
this.show=!1
}
})
});
ig.baked=!0;

ig.module("game.entities.settings.screenfade").requires("game.entities.settings.settings","game.entities.primary").defines(function(){
EntityScreenFade=EntityPrimary.extend({
size:{
x:960,y:540
},name:"screenfade",alphaFade:0,type:ig.Entity.TYPE.A,init:function(c,d,e){
this.parent(c,d,e);
ig.global.wm||(this.zIndex=ig.game.settings.zIndex.fade,ig.game.sortEntitiesDeferred());
this.alphaFade=0;
this.bluecolor=this.greencolor=this.redcolor=2;
this.fadescreenAnim()
},update:function(){
this.parent()
},fadescreenAnim:function(){
this.tween({
alphaFade:0.5,
redcolor:2,greencolor:2,bluecolor:2
},0.5,{
easing:ig.Tween.Easing.Sinusoidal.EaseOut
}).start()
},draw:function(){
this.parent();
ig.system.context.save();
ig.system.context.fillStyle="rgba("+this.redcolor+","+this.greencolor+","+this.bluecolor+","+this.alphaFade+")";
ig.system.context.fillRect(0,0,ig.system.width,ig.system.height);
ig.system.context.restore()
}
})
});
ig.baked=!0;

ig.module("game.entities.buttons.button-pause").requires("game.entities.buttons.button","game.entities.settings.settings").defines(function(){
EntityButtonPause=EntityButton.extend({
size:{
x:51,y:54
},type:ig.Entity.TYPE.B,animSheet:new ig.AnimationSheet("media/graphics/game/btn-setting.png",51,54),show:!0,sfx:"buttonSound",init:function(c,d,e){
this.parent(c,d,e);
ig.global.wm||(this.zIndex=ig.game.settings.zIndex.button);
this.addAnim("idle",1,[0]);
this.addAnim("push",1,[1]);
this.showPos=this.pos
},update:function(){
this.parent();

this.togglePosition()
},draw:function(){
this.parent()
},clicked:function(){
this.parent();
ig.soundHandler.sfxPlayer.play(this.sfx);
this.currentAnim=this.anims.push
},released:function(){
this.currentAnim=this.anims.idle;
ig.game.paused=!0
},togglePosition:function(){
thisPauseButton=this;
ig.game.paused&&this.show?this.tween({
pos:{
y:0-2*this.size.y
}
},0.5,{
onComplete:this.moveCompleted
}).start():!ig.game.paused&&!this.show&&this.tween({
pos:{
y:this.showPos.y
}
},0.25,{
onComplete:this.moveCompleted
}).start()
},
moveCompleted:function(){
thisPauseButton.show=!thisPauseButton.show
}
})
});
ig.baked=!0;

ig.module("game.entities.planes-game.game-controller").requires("game.entities.settings.settings","game.entities.settings.timerinject","game.entities.planes-game.background","game.entities.planes-game.paper-plane","game.entities.planes-game.other-plane","game.entities.planes-game.border","game.entities.planes-game.score","game.entities.planes-game.timer","game.entities.planes-game.combo","game.entities.planes-game.moon","game.entities.planes-game.countdown","game.entities.popup.popup-end","game.entities.popup.popup-paused",
"game.entities.settings.controller","game.entities.settings.swipe-overlay","game.entities.settings.screenfade","game.entities.buttons.button-sound-toggle","game.entities.buttons.button-pause","game.entities.primary").defines(function(){
EntityGameController=EntityController.extend({
name:"game",randomdir:"",end:!1,endgame:!1,paused:!1,count:null,hideTimer:new ig.Timer,bgtime:2,killtime:15,endtime:15.5,sp:0,init:function(c,d,e){
this.parent(c,d,e);
ig.game.currentLevelAct=3;
this.score=ig.game.score;
this.combosc=
ig.game.combosc;
this.accuracy=ig.game.accuracy;
this.toplane=ig.game.toplane;
this.persen=ig.game.persen;
this.count=!0;
ig.global.wm||(this.zIndex=ig.game.settings.zIndex.controller,this.bg=ig.game.spawnEntity(EntityBackground,0,0,{
back:0
}),this.moonlit=ig.game.spawnEntity(EntityMoon,ig.system.width/2+110,ig.system.height/8),this.plane=ig.game.spawnEntity(EntityPaperPlane,ig.system.width/2-50,ig.system.height/2-50,{
control:this,index:0
}),this.scoborder=ig.game.spawnEntity(EntityBorder,ig.system.width/
4+22,ig.system.height/24,{
border:0
}),this.timborder=ig.game.spawnEntity(EntityBorder,ig.system.width/22,ig.system.height/24,{
border:0
}),this.comborder=ig.game.spawnEntity(EntityBorder,ig.system.width/2,ig.system.height/24,{
border:0
}),this.scotext=ig.game.spawnEntity(EntityScore,this.scoborder.pos.x,this.scoborder.pos.y+2),this.timtext=ig.game.spawnEntity(EntityTimer,this.timborder.pos.x,this.timborder.pos.y+2),this.comtext=ig.game.spawnEntity(EntityCombo,this.comborder.pos.x,this.comborder.pos.y+
2),this.btnsound=ig.game.spawnEntity(EntityButtonSoundToggle,ig.system.width/2+420,ig.system.height/30-5),this.btnpause=ig.game.spawnEntity(EntityButtonPause,ig.system.width/2+350,ig.system.height/30-5),this.pausePopup=ig.game.spawnEntity(EntityPopupPaused,ig.system.width/18,-1E3),this.swipe=ig.game.spawnEntity(EntitySwipeOverlay,0,ig.system.height/6,{
control:this
}),ig.game.sortEntitiesDeferred());
this.checkWeek();
this.shufflePaper();
this.hideTimer.set(16)
},ready:function(){

},update:function(){
this.parent();

ig.game.paused?this.hideTimer.pause():ig.game.paused||this.hideTimer.unpause();
this.timeTransition();
this.showEnd();
this.checkPause()
},checkPause:function(){
ig.game.paused&&!this.pausePopup.show?(this.fadepause=ig.game.spawnEntity(EntityScreenFade,0,0),this.pausePopup.showing(),this.swipe.swipeon=!1):!ig.game.paused&&this.pausePopup.show&&(this.fadepause.kill(),this.pausePopup.hiding(),this.swipe.swipeon=!0)
},showEnd:function(){
!0==this.endgame&&(this.tween({

},0.5,{
onComplete:function(){
this.popEnd()
}.bind(this)
}).start(),
this.endgame=!1)
},spawnPaper:function(){
this.toplane+=1;
var c=600*Math.random()+150,d=180*Math.random()+175;
this.plane.pos.x=c;
this.plane.pos.y=d;
this.plane.fadeAnim(2,1,ig.Tween.Easing.Sinusoidal.EaseIn);
for(var c=this.shuffleArray(["left","right","top","bottom"]),e=this.shuffleArray([[{
x:0,y:-130
},{
x:0,y:-70
},{
x:0,y:70
},{
x:0,y:130
}],[{
x:-100,y:-100
},{
x:-50,y:-50
},{
x:-50,y:50
},{
x:-100,y:100
}],[{
x:100,y:-100
},{
x:50,y:-50
},{
x:50,y:50
},{
x:100,y:100
}],[{
x:-70,y:0
},{
x:0,y:-70
},{
x:70,y:0
},{
x:0,y:70
}],
[{
x:50,y:-50
},{
x:-50,y:-50
},{
x:100,y:-100
},{
x:-100,y:-100
}],[{
x:-50,y:50
},{
x:50,y:50
},{
x:-100,y:100
},{
x:100,y:100
}]]),d=c[0],e=e[0],f=0;
f<e.length;
f++)x=this.plane.pos.x+e[f].x,y=this.plane.pos.y+e[f].y,this.otherplane=ig.game.spawnEntity(EntityOtherPlane,x,y,{
control:this
}),this.otherplane.shuffledDir=c[0],this.otherplane.flipAnim(d),this.otherplane.fadeAnim(2,1,ig.Tween.Easing.Sinusoidal.EaseIn)
},shufflePaper:function(){
if(0===this.sp){
for(var c=ig.game.getEntityByName("plane"),d=this.shuffleArray(["left",
"right","top","bottom"]),e=d[0],f=0;
f<c.length;
f++)c.shuffledDirection=d[0];
c.flipAnim(e);
this.spawnPaper();
return this.randomdir=e
}
},shuffleArray:function(c){
for(var d=c.length,e,f;
0<d;
)f=Math.floor(Math.random()*d),d--,e=c[d],c[d]=c[f],c[f]=e;
return c
},accuracyPersen:function(){
this.totalswipe=this.swipe.toright+this.swipe.tofalse;
this.persen=0!=this.totalswipe?Math.floor(100*(this.swipe.toright/this.totalswipe)):0
},timeTransition:function(){
if(!1==this.end){
if(this.hideTimer.delta()>this.killtime){
this.sp=
1;
this.plane.fadeAnim(0,0,ig.Tween.Easing.Sinusoidal.EaseOut);
for(var c=ig.game.getEntitiesByType("EntityOtherPlane"),d=0;
d<c.length;
d++)c[d].fadeAnim(0,0,ig.Tween.Easing.Sinusoidal.EaseOut);
this.btnpause.kill()
}this.hideTimer.delta()>this.endtime&&(this.swipe.swipeon=!1,this.end=this.endgame=!0)
}
},popEnd:function(){
"undefined"==typeof this.popupEnd&&(this.swipe.swipeon=!1,this.accuracyPersen(),this.popend=ig.game.spawnEntity(EntityPopupEnd,0,-1E3),this.popend.showing())
},checkWeek:function(){
this.day=
(new Date).getDay();
this.week=this.weekAndDay()
},draw:function(){
this.parent()
}
})
});
ig.baked=!0;

ig.module("game.levels.game").requires("impact.image","game.entities.planes-game.game-controller","game.entities.pointer").defines(function(){
LevelGame={
entities:[{
type:"EntityGameController",x:0,y:0
},{
type:"EntityPointer",x:50,y:50
},{
type:"EntityFadeScreen",x:684,y:160
}],layer:[{
name:"base",width:30,height:40,linkWithCollision:!1,visible:!0,tilesetName:"",repeat:!1,preRender:!1,distance:"1",tilesize:16,foreground:!1,data:[[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,
0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,
0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,
0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,
0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,
0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0]]
}]
}
});
ig.baked=!0;

ig.module("game.entities.planes-game.redsign").requires("game.entities.settings.settings","game.entities.primary").defines(function(){
EntityRedSign=EntityPrimary.extend({
name:"red",data:{
animSheet:["media/graphics/game/weekly-red.png"],size:[{
x:422,y:39
}],offset:[{
x:0,y:0
}],sprite:[{
x:422,y:39
}]
},init:function(c,d,e){
this.parent(c,d,e);
ig.global.wm||(this.zIndex=ig.game.settings.zIndex.red);
this.size=this.data.size[e.red];
this.offset=this.data.offset[e.red];
this.sprite=this.data.sprite[e.red];
this.animSheet=
new ig.AnimationSheet(this.data.animSheet[e.red],this.sprite.x,this.sprite.y);
this.addAnim("idle",1,[0],!0);
this.currentAnim=this.anims.idle;
this.currentAnim.pivot.x=this.size.x/2
},update:function(){
this.parent()
},draw:function(){
this.parent()
}
})
});
ig.baked=!0;

ig.module("game.entities.planes-game.star").requires("game.entities.settings.settings","game.entities.primary").defines(function(){
EntityStar=EntityPrimary.extend({
size:{
x:29,y:28
},animSheet:new ig.AnimationSheet("media/graphics/game/weekly-star.png",29,28),name:"star",ready:function(){

},init:function(){
this.parent();
ig.global.wm||(this.zIndex=ig.game.settings.zIndex.star);
this.pos.x=ig.system.width/2+10;
this.pos.y=ig.system.height/2+2;
this.addAnim("idle",0.1,[0],!1);
this.currentAnim=this.anims.idle
},
update:function(){
this.parent();
this.currentAnim.angle+=0.5*Math.PI*ig.system.tick;
this.currentAnim.angle%=2*Math.PI
},draw:function(){
this.parent()
}
})
});
ig.baked=!0;

ig.module("game.entities.planes-game.weekly-score").requires("game.entities.planes-game.redsign","game.entities.planes-game.star","game.entities.settings.settings","game.entities.primary").defines(function(){
EntityWeeklyScore=EntityPrimary.extend({
name:"weekly-score",init:function(c,d,e){
this.parent(c,d,e);
ig.global.wm||(this.zIndex=ig.game.settings.zIndex.text,this.starleft=ig.game.spawnEntity(EntityStar,0,0),this.starright=ig.game.spawnEntity(EntityStar,0,0),this.redsign=ig.game.spawnEntity(EntityRedSign,
-1E3,-1E3,{
red:0
}));
this.drawRedStar()
},update:function(){
this.parent()
},drawRedStar:function(){
this.day=(new Date).getDay();
switch(this.day){
case 0:this.day=0;
this.redsign.pos.x=ig.system.width/2;
this.redsign.pos.y=this.pos.y+362;
this.starleft.pos.x=this.starleft.pos.x;
this.starleft.pos.y+=172;
this.starright.pos.x+=375;
this.starright.pos.y+=172;
break;
case 1:this.day=1;
this.redsign.pos.x=ig.system.width/2;
this.redsign.pos.y=this.pos.y+20;
this.starleft.pos.x=this.starleft.pos.x;
this.starleft.pos.y-=
170;
this.starright.pos.x+=375;
this.starright.pos.y-=170;
break;
case 2:this.day=2;
this.redsign.pos.x=ig.system.width/2;
this.redsign.pos.y=this.pos.y+77;
this.starleft.pos.x=this.starleft.pos.x;
this.starleft.pos.y-=113;
this.starright.pos.x+=375;
this.starright.pos.y-=113;
break;
case 3:this.day=3;
this.redsign.pos.x=ig.system.width/2;
this.redsign.pos.y=this.pos.y+134;
this.starleft.pos.x=this.starleft.pos.x;
this.starleft.pos.y-=56;
this.starright.pos.x+=375;
this.starright.pos.y-=56;
break;
case 4:this.day=4;

this.redsign.pos.x=ig.system.width/2;
this.redsign.pos.y=this.pos.y+191;
this.starleft.pos.x=this.starleft.pos.x;
this.starleft.pos.y=this.starleft.pos.y;
this.starright.pos.x+=375;
this.starright.pos.y=this.starright.pos.y;
break;
case 5:this.day=5;
this.redsign.pos.x=ig.system.width/2;
this.redsign.pos.y=this.pos.y+248;
this.starleft.pos.x=this.starleft.pos.x;
this.starleft.pos.y+=58;
this.starright.pos.x+=375;
this.starright.pos.y+=58;
break;
case 6:this.day=6,this.redsign.pos.x=ig.system.width/2,this.redsign.pos.y=
this.pos.y+305,this.starleft.pos.x=this.starleft.pos.x,this.starleft.pos.y+=114,this.starright.pos.x+=375,this.starright.pos.y+=114
}
},drawDay:function(){
this.fnDrawText(ig.system.context,_STRINGS.Day.Monday,this.pos.x+100,this.pos.y+50,"#ffffff","21pt neo");
this.fnDrawText(ig.game.storage.get("plane-score"),ig.game.planescore[1],this.pos.x+320,this.pos.y+50,"#ffffff","21pt neo");
this.fnDrawText(ig.system.context,_STRINGS.Day.Tuesday,this.pos.x+100,this.pos.y+107,"#ffffff","22pt neo");
this.fnDrawText(ig.game.storage.get("plane-score"),
ig.game.planescore[2],this.pos.x+320,this.pos.y+107,"#ffffff","21pt neo");
this.fnDrawText(ig.system.context,_STRINGS.Day.Wednesday,this.pos.x+100,this.pos.y+164,"#ffffff","22pt neo");
this.fnDrawText(ig.game.storage.get("plane-score"),ig.game.planescore[3],this.pos.x+320,this.pos.y+164,"#ffffff","21pt neo");
this.fnDrawText(ig.system.context,_STRINGS.Day.Thursday,this.pos.x+100,this.pos.y+221,"#ffffff","22pt neo");
this.fnDrawText(ig.game.storage.get("plane-score"),ig.game.planescore[4],this.pos.x+320,
this.pos.y+221,"#ffffff","21pt neo");
this.fnDrawText(ig.system.context,_STRINGS.Day.Friday,this.pos.x+100,this.pos.y+278,"#ffffff","22pt neo");
this.fnDrawText(ig.game.storage.get("plane-score"),ig.game.planescore[5],this.pos.x+320,this.pos.y+278,"#ffffff","21pt neo");
this.fnDrawText(ig.system.context,_STRINGS.Day.Saturday,this.pos.x+100,this.pos.y+335,"#ffffff","22pt neo");
this.fnDrawText(ig.game.storage.get("plane-score"),ig.game.planescore[6],this.pos.x+320,this.pos.y+335,"#ffffff","21pt neo");

this.fnDrawText(ig.system.context,_STRINGS.Day.Sunday,this.pos.x+100,this.pos.y+392,"#ffffff","22pt neo");
this.fnDrawText(ig.game.storage.get("plane-score"),ig.game.planescore[0],this.pos.x+320,this.pos.y+392,"#ffffff","21pt neo")
},draw:function(){
this.parent();
this.drawDay()
}
})
});
ig.baked=!0;

ig.module("game.entities.buttons.button-weeklyscore").requires("game.entities.buttons.button","game.entities.settings.settings","game.entities.primary").defines(function(){
EntityButtonWeeklyScore=EntityButton.extend({
type:ig.Entity.TYPE.B,name:"btn-weeklyscore",cli:!1,sfxButton:"buttonSound",data:{
animSheet:["media/graphics/game/button-weekly-popwhite.png","media/graphics/game/button-weekly.png"],size:[{
x:338,y:70
},{
x:338,y:60
}],offset:[{
x:0,y:0
},{
x:0,y:0
}],sprite:[{
x:338,y:70
},{
x:338,y:60
}],anims:[[[0],
[0]],[[0],[1]]]
},init:function(c,d,e){
this.parent(c,d,e);
ig.global.wm||(this.zIndex=ig.game.settings.zIndex.button);
this.size=this.data.size[e.btn];
this.offset=this.data.offset[e.btn];
this.sprite=this.data.sprite[e.btn];
this.animSheet=new ig.AnimationSheet(this.data.animSheet[e.btn],this.sprite.x,this.sprite.y);
this.addAnim("idle",1,this.data.anims[e.btn][0]);
this.addAnim("press",1,this.data.anims[e.btn][1]);
this.currentAnim.pivot.x=this.size.x/2
},ready:function(){

},update:function(){
this.parent()
},
endUp:function(){

},clicked:function(){
this.cli=!0;
this.currentAnim=this.anims.press;
ig.soundHandler.sfxPlayer.play(this.sfxButton)
},released:function(){
this.cli=!1;
this.currentAnim=this.anims.idle;
ig.game.director.loadLevel(4)
},draw:function(){
this.parent();
this.sprite==this.data.sprite[0]?this.fnDrawText(ig.system.context,_STRINGS.Word.WeeklyScore,this.pos.x+165,this.pos.y+48,"#143B85","25pt neo"):this.sprite==this.data.sprite[1]&&(!1==this.cli?this.fnDrawText(ig.system.context,_STRINGS.Word.WeeklyScore,
this.pos.x+165,this.pos.y+38,"#ffffff","22pt neo"):this.fnDrawText(ig.system.context,_STRINGS.Word.WeeklyScore,this.pos.x+165,this.pos.y+40,"#ffffff","22pt neo"))
}
})
});
ig.baked=!0;

ig.module("game.entities.buttons.button-play").requires("game.entities.buttons.button","game.entities.settings.settings").defines(function(){
EntityButtonPlay=EntityButton.extend({
size:{
x:338,y:60
},offset:{
x:0,y:0
},type:ig.Entity.TYPE.B,cli:!1,sfxButton:"buttonSound",animSheet:new ig.AnimationSheet("media/graphics/game/button-weekly.png",338,60),init:function(c,d,e){
this.parent(c,d,e);
ig.global.wm||(this.zIndex=ig.game.settings.zIndex.button);
this.addAnim("idle",1,[0]);
this.addAnim("press",1,[1])
},
ready:function(){

},update:function(){
this.parent()
},endUp:function(){

},clicked:function(){
this.parent();
this.cli=!0;
this.currentAnim=this.anims.press;
ig.soundHandler.sfxPlayer.play(this.sfxButton)
},released:function(){
this.parent();
this.cli=!1;
this.currentAnim=this.anims.idle;
ig.game.director.loadLevel(2)
},draw:function(){
this.parent();
!0==this.cli?this.fnDrawText(ig.system.context,_STRINGS.Word.Play,this.pos.x+165,this.pos.y+38,"#ffffff","20pt neo"):this.fnDrawText(ig.system.context,_STRINGS.Word.Play,
this.pos.x+165,this.pos.y+40,"#ffffff","20pt neo")
}
})
});
ig.baked=!0;

ig.module("game.entities.planes-game.weeklyscore-controller").requires("game.entities.settings.settings","game.entities.settings.controller","game.entities.planes-game.background","game.entities.planes-game.weekly-score","game.entities.buttons.button-weeklyscore","game.entities.buttons.button-weeklychart","game.entities.buttons.button-home","game.entities.buttons.button-play","game.entities.buttons.button-how","game.entities.primary").defines(function(){
EntityWeeklyScoreController=EntityController.extend({
name:"weekly-score-controller",
bg:new ig.Image("media/graphics/game/background/bg.png"),init:function(c,d,e){
this.parent(c,d,e);
ig.global.wm||(this.zIndex=ig.game.settings.zIndex.controller,this.weeklyborder=ig.game.spawnEntity(EntityBorder,ig.system.width/2,ig.system.height/7,{
border:1
}),this.weeklyscore=ig.game.spawnEntity(EntityWeeklyScore,ig.system.width/2,ig.system.height/7),this.btnweekscore=ig.game.spawnEntity(EntityButtonWeeklyScore,ig.system.width/15,ig.system.height/7,{
btn:0
}),this.btnweekchart=ig.game.spawnEntity(EntityButtonWeeklyChart,
ig.system.width/15,ig.system.height/4+20,{
btnch:1
}),this.btnhome=ig.game.spawnEntity(EntityButtonHome,ig.system.width/15,ig.system.height/3+40,{
home:0
}),this.btnplay=ig.game.spawnEntity(EntityButtonPlay,ig.system.width/15,ig.system.height/2+15),this.btnhow=ig.game.spawnEntity(EntityButtonHow,ig.system.width/15,ig.system.height/2+80,{
how:0
}),this.PopupHow=ig.game.spawnEntity(EntityPopupHow,ig.system.width/18,-1E3),ig.game.sortEntitiesDeferred())
},ready:function(){

},update:function(){
this.parent();

this.checkHow()
},checkHow:function(){
ig.game.how&&!this.PopupHow.show&&(this.fadepause=ig.game.spawnEntity(EntityScreenFade,0,0),this.PopupHow.showing(),this.fadepause.zIndex=5005);
!ig.game.how&&this.PopupHow.show&&(this.fadepause.kill(),this.PopupHow.hiding())
},draw:function(){
this.parent();
this.bg.draw(this.pos.x,this.pos.y,0,0,960,540)
}
})
});
ig.baked=!0;

ig.module("game.levels.weekly-score").requires("impact.image","game.entities.planes-game.weeklyscore-controller","game.entities.pointer").defines(function(){
LevelWeeklyScore={
entities:[{
type:"EntityWeeklyScoreController",x:0,y:0
},{
type:"EntityPointer",x:50,y:50
},{
type:"EntityFadeScreen",x:684,y:160
}],layer:[{
name:"base",width:30,height:40,linkWithCollision:!1,visible:!0,tilesetName:"",repeat:!1,preRender:!1,distance:"1",tilesize:16,foreground:!1,data:[[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,
0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,
0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,
0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],
[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,
0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0]]
}]
}
});
ig.baked=!0;

ig.module("game.entities.planes-game.cube").requires("game.entities.planes-game.redsign","game.entities.planes-game.star","game.entities.settings.settings","game.entities.primary").defines(function(){
EntityCube=EntityPrimary.extend({
name:"cube",data:{
animSheet:["media/graphics/game/chart-red.png","media/graphics/game/chart-white.png"],size:[{
x:28,y:8
},{
x:28,y:8
}],offset:[{
x:0,y:0
},{
x:0,y:0
}],sprite:[{
x:28,y:8
},{
x:28,y:8
}],anims:[[[0],[0]],[[0],[0]]]
},init:function(c,d,e){
this.parent(c,d,e);
ig.global.wm||
(this.zIndex=ig.game.settings.zIndex.cube);
this.size=this.data.size[e.cube];
this.offset=this.data.offset[e.cube];
this.sprite=this.data.sprite[e.cube];
this.animSheet=new ig.AnimationSheet(this.data.animSheet[e.cube],this.sprite.x,this.sprite.y);
this.addAnim("idle",1,this.data.anims[e.cube][0]);
this.addAnim("press",1,this.data.anims[e.cube][1]);
this.currentAnim.pivot.x=this.size.x/2
}
})
});
ig.baked=!0;

ig.module("game.entities.planes-game.cube-red").requires("game.entities.planes-game.redsign","game.entities.planes-game.star","game.entities.settings.settings","game.entities.primary").defines(function(){
EntityCubeRed=EntityPrimary.extend({
name:"cube-red",data:{
animSheet:["media/graphics/game/chart-red.png","media/graphics/game/chart-white.png"],size:[{
x:28,y:8
},{
x:28,y:8
}],offset:[{
x:0,y:0
},{
x:0,y:0
}],sprite:[{
x:28,y:8
},{
x:28,y:8
}],anims:[[[0],[0]],[[0],[0]]]
},init:function(c,d,e){
this.parent(c,
d,e);
ig.global.wm||(this.zIndex=ig.game.settings.zIndex.cubered);
this.size=this.data.size[e.cube];
this.offset=this.data.offset[e.cube];
this.sprite=this.data.sprite[e.cube];
this.animSheet=new ig.AnimationSheet(this.data.animSheet[e.cube],this.sprite.x,this.sprite.y);
this.addAnim("idle",1,this.data.anims[e.cube][0]);
this.addAnim("press",1,this.data.anims[e.cube][1]);
this.currentAnim.pivot.x=this.size.x/2
}
})
});
ig.baked=!0;

ig.module("game.entities.buttons.button-level-row").requires("game.entities.buttons.button","game.entities.settings.settings").defines(function(){
EntityButtonLevelRow=EntityButton.extend({
size:{
x:35,y:36
},type:ig.Entity.TYPE.B,levelrow:0,sfx:"buttonSound",init:function(c,d,e){
this.parent(c,d,e);
ig.global.wm||(this.zIndex=ig.game.settings.zIndex.button);
c=new ig.AnimationSheet("media/graphics/game/btn-next-all.png",35,36);
this.anims.animWithSheet1=new ig.Animation(c,1,[0]);
this.anims.animWithSheet2=
new ig.Animation(c,1,[1]);
this.anims.animWithSheet3=new ig.Animation(c,1,[2]);
this.currentAnim=this.anims.animWithSheet1;
this.levelrow=e.levelrow;
this.weeklychart=ig.game.getEntityByName("weekly-chart")
},ready:function(){

},update:function(){
this.weeklychart||(this.weeklychart=ig.game.getEntityByName("weekly-chart"));
this.levelrow==0<this.weeklychart.next||4>this.weeklychart.next?this.currentAnim=this.anims.animWithSheet1:4==this.weeklychart.next&&(this.currentAnim=this.anims.animWithSheet3)
},clicked:function(){
ig.soundHandler.sfxPlayer.play(this.sfx)
},
released:function(){
this.weeklychart.next=4==this.weeklychart.next?4:this.weeklychart.next+1;
console.log(this.weeklychart.next);
"function"==typeof this.weeklychart.changeLevelRow&&this.weeklychart.changeLevelRow(this.levelrow)
}
})
});
ig.baked=!0;

ig.module("game.entities.buttons.button-level-row-prev").requires("game.entities.buttons.button","game.entities.settings.settings").defines(function(){
EntityButtonLevelRowPrev=EntityButton.extend({
size:{
x:35,y:36
},animSheet:new ig.AnimationSheet("media/graphics/game/btn-prev-all.png",35,36),type:ig.Entity.TYPE.B,levelrow:1,sfx:"buttonSound",init:function(c,d,e){
this.parent(c,d,e);
ig.global.wm||(this.zIndex=ig.game.settings.zIndex.button);
this.addAnim("previous",1,[0]);
this.addAnim("click",1,[1]);

this.addAnim("fadeprev",1,[2]);
this.currentAnim=this.anims.previous;
this.levelrow=e.levelrow;
this.weeklychart=ig.game.getEntityByName("weekly-chart")
},ready:function(){

},update:function(){
this.weeklychart||(this.weeklychart=ig.game.getEntityByName("weekly-chart"));
this.levelrow==0<this.weeklychart.next?this.currentAnim=this.anims.previous:0==this.weeklychart.next&&(this.currentAnim=this.anims.fadeprev)
},clicked:function(){
ig.soundHandler.sfxPlayer.play(this.sfx)
},released:function(){
this.weeklychart.killing();

this.weeklychart.next=0==this.weeklychart.next?0:this.weeklychart.next-1;
"function"==typeof this.weeklychart.changeLevelRow&&this.weeklychart.changeLevelRow(this.levelrow)
}
})
});
ig.baked=!0;

ig.module("game.entities.planes-game.weekly-chart").requires("game.entities.planes-game.redsign","game.entities.planes-game.star","game.entities.planes-game.cube","game.entities.planes-game.cube-red","game.entities.buttons.button-level-row","game.entities.buttons.button-level-row-prev","game.entities.settings.settings","game.entities.primary").defines(function(){
EntityWeeklyChart=EntityPrimary.extend({
name:"weekly-chart",levelRowBtnNext:[],levelRowBtnPrev:[],levelRowSelect:0,next:0,prev:0,init:function(c,
d,e){
this.parent(c,d,e);
ig.global.wm||(this.zIndex=ig.game.settings.zIndex.text);
this.levelRowBtnNext.push(ig.game.spawnEntity(EntityButtonLevelRow,this.pos.x+406,this.pos.y+200,{
levelrow:[0]
}));
this.levelRowBtnPrev.push(ig.game.spawnEntity(EntityButtonLevelRowPrev,this.pos.x-20,this.pos.y+200,{
levelrow:[1]
}));
this.checkWeekNow();
this.changeLevelRow(0);
ig.game.sortEntitiesDeferred()
},ready:function(){

},update:function(){
this.parent()
},checkWeekNow:function(){
1==ig.game.nowweek?this.next=0:2==ig.game.nowweek?
this.next=1:3==ig.game.nowweek?this.next=2:4==ig.game.nowweek?this.next=3:5==ig.game.nowweek&&(this.next=4)
},changeLevelRow:function(c){
c=this.next;
this.spawnCube(c)
},spawnCube:function(c){
this.spawn=c;
this.killing();
0==this.spawn?(this.spawnallCube(1,0,26,ig.game.firstweek[1]),this.spawnallCube(2,0,77,ig.game.firstweek[2]),this.spawnallCube(3,0,127,ig.game.firstweek[3]),this.spawnallCube(4,0,177,ig.game.firstweek[4]),this.spawnallCube(5,0,225,ig.game.firstweek[5]),this.spawnallCube(6,0,274,ig.game.firstweek[6]),
this.spawnallCube(0,0,322,ig.game.firstweek[0])):1==this.spawn?(this.spawnallCube(1,1,26,ig.game.secondweek[1]),this.spawnallCube(2,1,77,ig.game.secondweek[2]),this.spawnallCube(3,1,127,ig.game.secondweek[3]),this.spawnallCube(4,1,177,ig.game.secondweek[4]),this.spawnallCube(5,1,225,ig.game.secondweek[5]),this.spawnallCube(6,1,274,ig.game.secondweek[6]),this.spawnallCube(0,1,322,ig.game.secondweek[0])):2==this.spawn?(this.spawnallCube(1,2,26,ig.game.thirdweek[1]),this.spawnallCube(2,2,77,ig.game.thirdweek[2]),
this.spawnallCube(3,2,127,ig.game.thirdweek[3]),this.spawnallCube(4,2,177,ig.game.thirdweek[4]),this.spawnallCube(5,2,225,ig.game.thirdweek[5]),this.spawnallCube(6,2,274,ig.game.thirdweek[6]),this.spawnallCube(0,2,322,ig.game.thirdweek[0])):3==this.spawn?(this.spawnallCube(1,3,26,ig.game.fourthweek[1]),this.spawnallCube(2,3,77,ig.game.fourthweek[2]),this.spawnallCube(3,3,127,ig.game.fourthweek[3]),this.spawnallCube(4,3,177,ig.game.fourthweek[4]),this.spawnallCube(5,3,225,ig.game.fourthweek[5]),this.spawnallCube(6,
3,274,ig.game.fourthweek[6]),this.spawnallCube(0,3,322,ig.game.fourthweek[0])):4==this.spawn&&(this.spawnallCube(1,4,26,ig.game.fifthweek[1]),this.spawnallCube(2,4,77,ig.game.fifthweek[2]),this.spawnallCube(3,4,127,ig.game.fifthweek[3]),this.spawnallCube(4,4,177,ig.game.fifthweek[4]),this.spawnallCube(5,4,225,ig.game.fifthweek[5]),this.spawnallCube(6,4,274,ig.game.fifthweek[6]),this.spawnallCube(0,4,322,ig.game.fifthweek[0]))
},lengthCube:function(c,d,e){
this.highday=Math.max(ig.game.firstweek[c],
ig.game.secondweek[c],ig.game.thirdweek[c],ig.game.fourthweek[c],ig.game.fifthweek[c]);
this.highweek=ig.game.allweek[d];
0!=this.highweek?(this.rasio=14/this.highweek,this.spawnkotakmerah=Math.floor(this.rasio*e),this.spawnkotakputih=Math.floor(14-this.spawnkotakmerah)):this.spawnkotakputih=this.spawnkotakmerah=this.rasio=0
},killing:function(){
for(var c=ig.game.getEntitiesByType("EntityCube"),d=0;
d<c.length;
d++)c[d].kill()
},spawnallCube:function(c,d,e,f){
this.lengthCube(c,d,f);
c=0;
e=25+e;
d=this.spawnkotakmerah;

f=this.spawnkotakputih;
for(i=0;
i<this.spawnkotakmerah;
i++)1<=d&&(n=350-c,this.cube=ig.game.spawnEntity(EntityCube,this.pos.x+e,this.pos.y+n,{
cube:0
}),c+=20,d-=1);
for(i=0;
i<this.spawnkotakputih;
i++)1<=f&&(n=350-c,this.cube=ig.game.spawnEntity(EntityCube,this.pos.x+e,this.pos.y+n,{
cube:1
}),c+=20,f-=1)
},drawDay:function(){
this.fnDrawText(ig.system.context,_STRINGS.Day.Monday,this.pos.x+63,this.pos.y+392,"#ffffff","16pt neo");
this.fnDrawText(ig.system.context,_STRINGS.Day.Tuesday,this.pos.x+116,this.pos.y+
392,"#ffffff","16pt neo");
this.fnDrawText(ig.system.context,_STRINGS.Day.Wednesday,this.pos.x+168,this.pos.y+392,"#ffffff","16pt neo");
this.fnDrawText(ig.system.context,_STRINGS.Day.Thursday,this.pos.x+220,this.pos.y+392,"#ffffff","16pt neo");
this.fnDrawText(ig.system.context,_STRINGS.Day.Friday,this.pos.x+265,this.pos.y+392,"#ffffff","16pt neo");
this.fnDrawText(ig.system.context,_STRINGS.Day.Saturday,this.pos.x+310,this.pos.y+392,"#ffffff","16pt neo");
this.fnDrawText(ig.system.context,_STRINGS.Day.Sunday,
this.pos.x+358,this.pos.y+392,"#ffffff","16pt neo")
},draw:function(){
this.parent();
this.drawDay();
0==this.spawn?this.fnDrawText(ig.system.context,this.getMonthString()+" 1st "+_STRINGS.Game.Week,this.pos.x+215,this.pos.y+50,"#ffffff","20pt neo"):1==this.spawn?this.fnDrawText(ig.system.context,this.getMonthString()+" 2nd "+_STRINGS.Game.Week,this.pos.x+215,this.pos.y+50,"#ffffff","20pt neo"):2==this.spawn?this.fnDrawText(ig.system.context,this.getMonthString()+" 3rd "+_STRINGS.Game.Week,this.pos.x+
215,this.pos.y+50,"#ffffff","20pt neo"):3==this.spawn?this.fnDrawText(ig.system.context,this.getMonthString()+" 4th "+_STRINGS.Game.Week,this.pos.x+215,this.pos.y+50,"#ffffff","20pt neo"):4==this.spawn&&this.fnDrawText(ig.system.context,this.getMonthString()+" 5th "+_STRINGS.Game.Week,this.pos.x+215,this.pos.y+50,"#ffffff","20pt neo")
}
})
});
ig.baked=!0;

ig.module("game.entities.planes-game.weeklychart-controller").requires("game.entities.settings.settings","game.entities.settings.controller","game.entities.planes-game.background","game.entities.buttons.button-weeklyscore","game.entities.planes-game.weekly-chart","game.entities.buttons.button-weeklyscore","game.entities.buttons.button-weeklychart","game.entities.buttons.button-home","game.entities.buttons.button-play","game.entities.buttons.button-how","game.entities.primary").defines(function(){
EntityWeeklyChartController=
EntityController.extend({
name:"weekly-chart-controller",bg:new ig.Image("media/graphics/game/background/bg.png"),init:function(c,d,e){
this.parent(c,d,e);
ig.global.wm||(this.zIndex=ig.game.settings.zIndex.controller,this.weeklyborder=ig.game.spawnEntity(EntityBorder,ig.system.width/2,ig.system.height/7,{
border:1
}),this.weeklychart=ig.game.spawnEntity(EntityWeeklyChart,ig.system.width/2,ig.system.height/7),this.btnweekscore=ig.game.spawnEntity(EntityButtonWeeklyScore,ig.system.width/15,ig.system.height/
7,{
btn:1
}),this.btnweekchart=ig.game.spawnEntity(EntityButtonWeeklyChart,ig.system.width/15,ig.system.height/4+6,{
btnch:0
}),this.btnhome=ig.game.spawnEntity(EntityButtonHome,ig.system.width/15,ig.system.height/3+40,{
home:0
}),this.btnplay=ig.game.spawnEntity(EntityButtonPlay,ig.system.width/15,ig.system.height/2+15),this.btnhow=ig.game.spawnEntity(EntityButtonHow,ig.system.width/15,ig.system.height/2+80,{
how:0
}),this.PopupHow=ig.game.spawnEntity(EntityPopupHow,ig.system.width/18,-1E3),ig.game.sortEntitiesDeferred())
},
ready:function(){

},update:function(){
this.parent();
this.checkHow()
},checkHow:function(){
ig.game.how&&!this.PopupHow.show&&(this.fadepause=ig.game.spawnEntity(EntityScreenFade,0,0),this.fadepause.zIndex=5005,this.PopupHow.showing());
!ig.game.how&&this.PopupHow.show&&(this.fadepause.kill(),this.PopupHow.hiding())
},draw:function(){
this.parent();
this.bg.draw(this.pos.x,this.pos.y,0,0,960,540)
}
})
});
ig.baked=!0;

ig.module("game.levels.weekly-chart").requires("impact.image","game.entities.planes-game.weeklychart-controller","game.entities.pointer").defines(function(){
LevelWeeklyChart={
entities:[{
type:"EntityWeeklyChartController",x:0,y:0
},{
type:"EntityPointer",x:50,y:50
},{
type:"EntityFadeScreen",x:684,y:160
}],layer:[{
name:"base",width:30,height:40,linkWithCollision:!1,visible:!0,tilesetName:"",repeat:!1,preRender:!1,distance:"1",tilesize:16,foreground:!1,data:[[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,
0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,
0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,
0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],
[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,
0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0]]
}]
}
});
ig.baked=!0;

ig.module("game.entities.popup.popup-togame").requires("game.entities.settings.settings","game.entities.primary","game.entities.buttons.button-yes","game.entities.buttons.button-no","game.entities.buttons.button-close").defines(function(){
EntityPopupTogame=EntityPrimary.extend({
size:{
x:377,y:158
},border:new ig.Image("media/graphics/game/pop-tutorial-border.png",377,158),show:!1,name:"pop-togame",init:function(c,d,e){
this.parent(c,d,e);
ig.global.wm||(this.zIndex=ig.game.settings.zIndex.pop,this.btnyes=
ig.game.spawnEntity(EntityButtonYes,this.pos.x+465,this.pos.y+500,{
res:0
}),this.btnno=ig.game.spawnEntity(EntityButtonNo,this.pos.x+465,this.pos.y+500,{
re:0
}),ig.game.sortEntitiesDeferred());
this.pos.y=-1E3
},update:function(){
this.parent();
var c=this.pos.x+320,d=this.pos.y+280;
this.btnyes.pos.x=c+10;
this.btnno.pos.x=c+100;
this.btnyes.pos.y=d;
this.btnno.pos.y=d
},draw:function(){
this.parent();
this.border.draw(this.pos.x+275,this.pos.y+200,0,0,377,158);
this.fnDrawText(ig.system.context,_STRINGS.Tutorial.Ready,
this.pos.x+413,this.pos.y+250,"#143B85","14pt neo")
},showing:function(){
this.tween({
pos:{
y:this.pos.y+1E3
}
},0.5,{
easing:ig.Tween.Easing.Linear.EaseNone
}).start();
this.show=!0
},hiding:function(){
this.tween({
pos:{
y:-1E3
}
},0.5).start();
this.show=!1
}
})
});
ig.baked=!0;

ig.module("game.entities.tutorial.tutorial-timer").requires("game.entities.settings.settings","game.entities.primary").defines(function(){
EntityTutorialTimer=EntityPrimary.extend({
size:{
x:192,y:42
},name:"tutorial-timer",font:new ig.Font("media/fonts/font-timer.png"),paused:!1,init:function(c,d,e){
this.parent(c,d,e);
ig.global.wm||(this.zIndex=ig.game.settings.zIndex.text)
},update:function(){
this.parent()
},drawTimer:function(){
this.play=ig.game.getEntityByName("game");
this.fnDrawText(ig.system.context,
_STRINGS.Game.Time,this.pos.x+40,this.pos.y+27,"#dc5757","15pt neo")
},draw:function(){
this.parent();
this.drawTimer();
this.fnDrawText(ig.system.context,"30",this.pos.x+132,this.pos.y+30,"#143B85","20pt neo")
}
})
});
ig.baked=!0;

ig.module("game.entities.tutorial.tutorial-score").requires("game.entities.settings.settings","game.entities.primary").defines(function(){
EntityTutorialScore=EntityPrimary.extend({
size:{
x:192,y:42
},name:"tutorial-score",init:function(c,d,e){
this.parent(c,d,e);
ig.global.wm||(this.zIndex=ig.game.settings.zIndex.text)
},update:function(){
this.parent()
},drawScore:function(){
this.fnDrawText(ig.system.context,_STRINGS.Game.Score,this.pos.x+45,this.pos.y+27,"#dc5757","15pt neo");
this.fnDrawText(ig.system.context,
""+this.control.score,this.pos.x+140,this.pos.y+30,"#143B85","20pt neo")
},draw:function(){
this.parent();
this.drawScore()
}
})
});
ig.baked=!0;

ig.module("game.entities.tutorial.tutorial-combo").requires("game.entities.settings.settings","game.entities.primary").defines(function(){
EntityTutorialCombo=EntityPrimary.extend({
size:{
x:192,y:42
},name:"tutorial-combo",init:function(c,d,e){
this.parent(c,d,e);
ig.global.wm||(this.zIndex=ig.game.settings.zIndex.text)
},update:function(){
this.parent()
},drawCombo:function(){
this.play=ig.game.getEntityByName("tutorial-swipe");
this.fnDrawText(ig.system.context,_STRINGS.Game.Combo,this.pos.x+50,this.pos.y+
27,"#dc5757","15pt neo");
this.fnDrawText(ig.system.context,"x"+this.play.combo,this.pos.x+140,this.pos.y+30,"#143B85","20pt neo")
},draw:function(){
this.parent();
this.drawCombo()
}
})
});
ig.baked=!0;

ig.module("game.entities.tutorial.tutorial-hand").requires("game.entities.settings.settings","game.entities.primary").defines(function(){
EntityTutorialHand=EntityPrimary.extend({
size:{
x:86,y:110
},name:"tutorial-hand",scale:{
x:1,y:1
},stepdraw:0,handspeed:0.5,animSheet:new ig.AnimationSheet("media/graphics/game/hand.png",86,110),init:function(c,d,e){
this.parent(c,d,e);
ig.global.wm||(this.zIndex=ig.game.settings.zIndex.count,ig.game.sortEntitiesDeferred())
},update:function(){
this.parent();
this.setScale(this.scale.x,
this.scale.y)
},rightAnim:function(c){
this.addAnim("idle",1,[0],!1);
this.currentAnim=this.anims.idle;
0==c?this.tween({
pos:{
x:this.pos.x,y:this.pos.y+30
}
},this.handspeed,{
loop:2
}).start():1==c?this.tween({
pos:{
x:this.pos.x+100,y:this.pos.y
}
},this.handspeed,{
loop:2
}).start():2==c?this.tween({
pos:{
x:this.pos.x-100,y:this.pos.y
}
},this.handspeed,{
loop:2
}).start():3==c?this.tween({
pos:{
x:this.pos.x,y:this.pos.y+50
}
},this.handspeed,{
loop:2
}).start():4==c?this.tween({
pos:{
x:this.pos.x,y:this.pos.y+50
}
},this.handspeed,
{
loop:2
}).start():5==c?this.tween({
pos:{
x:this.pos.x,y:this.pos.y+50
}
},this.handspeed,{
loop:2
}).start():6==c&&this.tween({
pos:{
x:this.pos.x,y:this.pos.y+50
}
},this.handspeed,{
loop:2
}).start()
},drawTutorial:function(c){
0==c?(this.fnDrawText(ig.system.context,_STRINGS.Tutorial.Part0,this.pos.x+170,this.pos.y+130,"#dc5757","16pt neo"),this.fnDrawText(ig.system.context,_STRINGS.Tutorial.Part00,this.pos.x+207,this.pos.y+150,"#dc5757","16pt neo")):1==c?this.fnDrawText(ig.system.context,_STRINGS.Tutorial.Part1,
this.pos.x+150,this.pos.y+130,"#dc5757","16pt neo"):2==c?this.fnDrawText(ig.system.context,_STRINGS.Tutorial.Part2,this.pos.x+50,this.pos.y+130,"#dc5757","16pt neo"):3==c?this.fnDrawText(ig.system.context,_STRINGS.Tutorial.Part3,this.pos.x+50,this.pos.y+130,"#dc5757","16pt neo"):4==c?this.fnDrawText(ig.system.context,_STRINGS.Tutorial.Part4,this.pos.x+50,this.pos.y+130,"#dc5757","16pt neo"):5==c?this.fnDrawText(ig.system.context,_STRINGS.Tutorial.Part5,this.pos.x+50,this.pos.y+130,"#dc5757","16pt neo"):
6==c&&(this.fnDrawText(ig.system.context,_STRINGS.Tutorial.Part6,this.pos.x+50,this.pos.y+130,"#dc5757","16pt neo"),this.fnDrawText(ig.system.context,_STRINGS.Tutorial.Part66,this.pos.x+50,this.pos.y+150,"#dc5757","16pt neo"))
},draw:function(){
this.parent()
}
})
});
ig.baked=!0;

ig.module("game.entities.tutorial.tutorial-text").requires("game.entities.settings.settings","game.entities.primary").defines(function(){
EntityTutorialText=EntityPrimary.extend({
size:{
x:61,y:102
},name:"tutorial-text",scale:{
x:1,y:1
},stepdraw:0,init:function(c,d,e){
this.parent(c,d,e);
ig.global.wm||(this.zIndex=ig.game.settings.zIndex.count,ig.game.sortEntitiesDeferred())
},update:function(){
this.parent();
this.setScale(this.scale.x,this.scale.y)
},drawTutorial:function(c){
0==c?(this.fnDrawText(ig.system.context,
_STRINGS.Tutorial.Part0,this.pos.x+227,this.pos.y+10,"#dc5757","16pt neo"),this.fnDrawText(ig.system.context,_STRINGS.Tutorial.Part00,this.pos.x+227,this.pos.y+40,"#dc5757","16pt neo")):1==c?this.fnDrawText(ig.system.context,_STRINGS.Tutorial.Part1,this.pos.x+190,this.pos.y-30,"#dc5757","16pt neo"):2==c?this.fnDrawText(ig.system.context,_STRINGS.Tutorial.Part2,this.pos.x+50,this.pos.y+130,"#dc5757","16pt neo"):3==c?this.fnDrawText(ig.system.context,_STRINGS.Tutorial.Part3,this.pos.x+50,this.pos.y+
175,"#dc5757","16pt neo"):4==c?this.fnDrawText(ig.system.context,_STRINGS.Tutorial.Part4,this.pos.x+50,this.pos.y+175,"#dc5757","16pt neo"):5==c?this.fnDrawText(ig.system.context,_STRINGS.Tutorial.Part5,this.pos.x+50,this.pos.y+175,"#dc5757","16pt neo"):6==c&&(this.fnDrawText(ig.system.context,_STRINGS.Tutorial.Part6,this.pos.x+50,this.pos.y+175,"#dc5757","16pt neo"),this.fnDrawText(ig.system.context,_STRINGS.Tutorial.Part66,this.pos.x+50,this.pos.y+205,"#dc5757","16pt neo"))
},draw:function(){
this.parent();

0==this.stepdraw?this.drawTutorial(0):1==this.stepdraw?this.drawTutorial(1):2==this.stepdraw?this.drawTutorial(2):3==this.stepdraw?this.drawTutorial(3):4==this.stepdraw?this.drawTutorial(4):5==this.stepdraw?this.drawTutorial(5):6==this.stepdraw&&this.drawTutorial(6)
}
})
});
ig.baked=!0;

ig.module("game.entities.tutorial.tutorial-swipe").requires("game.entities.primary","game.entities.settings.controller","game.entities.planes-game.indicator").defines(function(){
EntityTutorialSwipe=EntityPrimary.extend({
name:"tutorial-swipe",size:{
x:960,y:450
},type:ig.Entity.TYPE.A,ind:!1,paused:!1,swipeon:!1,comboTimer:new ig.Timer(1),sfxSwipe:"swipeSound",init:function(c,d,e){
this.parent(c,d,e);
this.toright=ig.game.toright;
this.tofalse=ig.game.tofalse;
this.coright=ig.game.coright;
this.combo=ig.game.combo;

ig.game.settings.zIndex.swipe;
this.comboTimer.set(5)
},update:function(){
this.parent()
},clicked:function(){
this.pointer=ig.game.getEntitiesByType(EntityPointer)[0];
this.posStart={
x:this.pointer.pos.x,y:this.pointer.pos.y
}
},clicking:function(){
this.posEnd={
x:this.pointer.pos.x,y:this.pointer.pos.y
};
this.distance=ig.game.controller.fnGetDistance(this.posStart,this.posEnd)
},released:function(){
this.play=ig.game.getEntityByName("tutorial");
50<=this.distance&&!0==this.swipeon?(this.ind=!0,this.swipeAngle(),
this.swipeDirection(),this.play.toplane=0):50>this.distance&&!1==this.swipeon&&console.log("click")
},swipeDirection:function(){
this.play=ig.game.getEntityByName("tutorial");
this.paper=ig.game.getEntityByName("plane");
this.opaperfade=ig.game.getEntitiesByType("EntityOtherPlane");
this.swipedir="";
if(this.play.randomdir==this.dir){
this.swipedir="correct";
ig.soundHandler.sfxPlayer.play(this.sfxSwipe);
for(var c=0;
c<this.opaperfade.length;
c++)this.opaperfade[c].fadeAnim(30,0.3,ig.Tween.Easing.Sinusoidal.EaseOut);

this.paper.fadeAnim(30,0.3,ig.Tween.Easing.Sinusoidal.EaseOut);
this.toright+=1;
3>this.coright?this.coright+=1:3==this.coright&&(this.coright=3,this.combo+=1);
this.scorencom();
this.indicator=ig.game.spawnEntity(EntityIndicator,this.paper.pos.x+10,this.paper.pos.y+10,{
indicator:0
})
}else this.swipedir="wrong"
},swipeAngle:function(){
this.angle=ig.game.controller.fnGetAngleRad(this.posStart,this.posEnd);
var c=0.5*Math.PI;
this.dir="";
0>=this.angle&&this.angle>=-c?(a=Math.abs(this.angle),b=c-Math.abs(this.angle),
this.dir=a<=b?"right":"top"):this.angle<=-c&&this.angle>=-(2*c)?(a=Math.abs(this.angle)-c,b=2*c-Math.abs(this.angle),this.dir=a<=b?"top":"left"):0<=this.angle&&this.angle<=c?(a=this.angle,b=c-this.angle,this.dir=a<=b?"right":"bottom"):this.angle>=c&&this.angle<=2*c&&(a=this.angle-c,b=2*c-this.angle,this.dir=a<=b?"bottom":"left")
},scorencom:function(){
4==this.coright?this.play.score+=100:3>this.coright?this.play.score+=50:5<this.comboTimer.delta()&&(this.play.score+=50,this.comboTimer.reset())
},pause:function(){
this.paused||
(this.paused=!0,this.swipeon=!1)
},unpause:function(){
this.paused&&(this.paused=!1,this.swipeon=!0)
},killing:function(){
!0==this.ind&&this.indicator.kill();
for(var c=ig.game.getEntitiesByType("EntityOtherPlane"),d=0;
d<c.length;
d++)c[d].kill();
return this.ind
}
})
});
ig.baked=!0;

ig.module("game.entities.buttons.button-skip").requires("game.entities.buttons.button","game.entities.settings.settings").defines(function(){
EntityButtonSkip=EntityButton.extend({
size:{
x:81,y:54
},offset:{
x:0,y:0
},type:ig.Entity.TYPE.B,cli:!1,sfxButton:"buttonSound",animSheet:new ig.AnimationSheet("media/graphics/game/btn-pop-tutorial.png",81,54),init:function(c,d,e){
this.parent(c,d,e);
ig.global.wm||(this.zIndex=ig.game.settings.zIndex.button);
this.addAnim("idle",1,[0]);
this.addAnim("press",1,[1]);

this.showPos=this.pos
},ready:function(){

},update:function(){
this.parent();
this.togglePosition()
},endUp:function(){

},clicked:function(){
this.cli=!0;
ig.game.pressed=!0;
this.currentAnim=this.anims.press;
ig.soundHandler.sfxPlayer.play(this.sfxButton)
},released:function(){
this.cli=!1;
this.currentAnim=this.anims.idle;
ig.game.klik=!0;
ig.game.pressed=!0;
ig.game.skip=!0
},togglePosition:function(){
thisPauseButton=this;
ig.game.skip&&this.show?this.tween({
pos:{
y:0-2*this.size.y
}
},0.5,{
onComplete:this.moveCompleted
}).start():
!ig.game.skip&&!this.show&&this.tween({
pos:{
y:this.showPos.y
}
},0.25,{
onComplete:this.moveCompleted
}).start()
},moveCompleted:function(){
thisPauseButton.show=!thisPauseButton.show
},draw:function(){
this.parent();
!1==this.cli?this.fnDrawText(ig.system.context,_STRINGS.Game.Skip,this.pos.x+42,this.pos.y+33,"#ffffff","20pt neo"):this.fnDrawText(ig.system.context,_STRINGS.Game.Skip,this.pos.x+42,this.pos.y+35,"#ffffff","20pt neo")
}
})
});
ig.baked=!0;

ig.module("game.entities.tutorial.tutorial-controller").requires("game.entities.settings.settings","game.entities.settings.timerinject","game.entities.planes-game.background","game.entities.planes-game.paper-plane","game.entities.planes-game.other-plane","game.entities.planes-game.border","game.entities.planes-game.moon","game.entities.planes-game.countdown","game.entities.popup.popup-togame","game.entities.tutorial.tutorial-timer","game.entities.tutorial.tutorial-score","game.entities.tutorial.tutorial-combo",
"game.entities.tutorial.tutorial-hand","game.entities.tutorial.tutorial-text","game.entities.settings.controller","game.entities.settings.screenfade","game.entities.tutorial.tutorial-swipe","game.entities.buttons.button-sound-toggle","game.entities.buttons.button-pause","game.entities.buttons.button-skip","game.entities.primary").defines(function(){
EntityTutorialController=EntityController.extend({
name:"tutorial",bg:new ig.Image("media/graphics/game/background/bg.png"),randomdir:"",end:!1,endgame:!1,
paused:!1,spawn:!1,tim:!1,killall:!1,hideTimer:new ig.Timer,clickTimer:new ig.Timer(9),bgtime:7,killtime:15,step:0,drawTutor:0,init:function(c,d,e){
this.parent(c,d,e);
this.score=ig.game.score;
this.combosc=ig.game.combosc;
this.accuracy=ig.game.accuracy;
this.toplane=ig.game.toplane;
this.persen=ig.game.persen;
ig.game.escape=!1;
ig.game.currentLevelAct=2;
ig.game.klik=!1;
ig.game.pressed=!1;
ig.game.skip=!1;
ig.global.wm||(this.zIndex=ig.game.settings.zIndex.controller,this.moonlit=ig.game.spawnEntity(EntityMoon,
ig.system.width/2+130,ig.system.height/8),this.plane=ig.game.spawnEntity(EntityPaperPlane,ig.system.width/2-50,ig.system.height/2-50,{
control:this,index:0
}),this.scoborder=ig.game.spawnEntity(EntityBorder,ig.system.width/4+22,ig.system.height/24,{
border:0
}),this.timborder=ig.game.spawnEntity(EntityBorder,ig.system.width/22,ig.system.height/24,{
border:0
}),this.comborder=ig.game.spawnEntity(EntityBorder,ig.system.width/2,ig.system.height/24,{
border:0
}),this.scotext=ig.game.spawnEntity(EntityTutorialScore,
this.scoborder.pos.x,this.scoborder.pos.y+2,{
control:this
}),this.timtext=ig.game.spawnEntity(EntityTutorialTimer,this.timborder.pos.x,this.timborder.pos.y+2,{
control:this
}),this.comtext=ig.game.spawnEntity(EntityTutorialCombo,this.comborder.pos.x,this.comborder.pos.y+2,{
control:this
}),this.tutext=ig.game.spawnEntity(EntityTutorialText,-1E3,0),this.hand=ig.game.spawnEntity(EntityTutorialHand,-1E3,0),this.swipe=ig.game.spawnEntity(EntityTutorialSwipe,0,ig.system.height/6,{
control:this
}),this.btnskip=
ig.game.spawnEntity(EntityButtonSkip,ig.system.width/2+300,ig.system.height/30),this.tutorialPoptogame=ig.game.spawnEntity(EntityPopupTogame,ig.system.width/18,-1E3),ig.game.sortEntitiesDeferred());
this.clickTimer.set(1.5);
this.hideTimer.set(5)
},ready:function(){

},update:function(){
this.parent();
this.checkSkip();
this.tutorialSpawn()
},draw:function(){
this.parent();
this.bg.draw(0,0,0,0,960,540)
},checkSkip:function(){
ig.game.skip&&!this.tutorialPoptogame.show&&(this.fadepause=ig.game.spawnEntity(EntityScreenFade,
0,0),this.fadepause.zIndex=4009,this.tutorialPoptogame.zIndex=4010,this.tutorialPoptogame.showing());
!ig.game.skip&&this.tutorialPoptogame.show&&!1==ig.game.escape&&(this.fadepause.kill(),this.fadepause.zIndex=4009,this.tutorialPoptogame.hiding())
},tutorialSpawn:function(){
this.pointer=ig.game.getEntitiesByType(EntityPointer)[0];
if(0===this.step){
this.spawn=!0;
this.scoborder.zIndex=4001;
this.scotext.zIndex=4002;
this.timborder.zIndex=4001;
this.timtext.zIndex=4002;
this.comborder.zIndex=4001;
this.comtext.zIndex=
4002;
this.plane.zIndex=4E3;
this.shufflePaper("right");
this.spawnPaper(0,"left",500,250,4E3);
this.initSpawn=!0;
5==this.toplane&&(this.spawn=!1);
this.hand.zIndex=4003;
this.tutext.zIndex=4003;
this.hand.pos.x=ig.system.width/2;
this.hand.pos.y=ig.system.height/2;
this.tutext.pos.x=ig.system.width/2;
this.tutext.pos.y=ig.system.height/2;
this.hand.rightAnim(0);
this.tutext.stepdraw=0;
this.hand.currentAnim.rewind();
this.swipe.swipeon=!1;
!1==ig.game.klik&&!1==ig.game.pressed&&!1==ig.game.skip&&(this.step=0,this.loop=
!1);
!0==ig.game.klik&&!0==ig.game.pressed&&!0==ig.game.skip&&(this.step=0,this.loop=!1);
if(!1==ig.game.skip&&0<this.pointer.pos.x&&0<this.pointer.pos.y&&ig.input.state("click"))return this.step=0;
this.step=1
}else if(1==this.step)0<this.pointer.pos.x&&90<this.pointer.pos.y&&(ig.input.state("click")&&!this.tutorialPoptogame.show)&&(ig.game.klik=!0,this.click=1),1==this.click&&ig.input.state("click")&&ig.game.klik&&(this.step=2,this.click+=1);
else if(2==this.step)this.hand.pos.x=ig.system.width/2,this.hand.pos.y=
ig.system.height/2,this.tutext.pos.x=ig.system.width/2,this.tutext.pos.y=ig.system.height/2,this.hand.rightAnim(1),this.tutext.stepdraw=1,this.hand.currentAnim.rewind(),this.swipe.swipeon=!0,this.step=3;
else if(3==this.step)0==this.toplane&&"correct"==this.swipe.swipedir&&(this.swipe.swipeon=!1,this.tween({

},0.3,{
onComplete:function(){
this.killing()
}.bind(this)
}).start(),this.step=4);
else if(4==this.step){
this.hand.zIndex=4001;
this.hand.pos.x=ig.system.width/4+100;
this.hand.pos.y=ig.system.height/
12;
this.tutext.pos.x=ig.system.width/4+100;
this.tutext.pos.y=ig.system.height/12;
this.hand.rightAnim(3);
this.tutext.stepdraw=3;
this.hand.currentAnim.rewind();
!1==ig.game.klik&&!1==ig.game.pressed&&!1==ig.game.skip&&(this.step=4,this.loop=!1);
!0==ig.game.klik&&!0==ig.game.pressed&&!0==ig.game.skip&&(this.step=4,this.loop=!1);
if(!1==ig.game.skip&&0<this.pointer.pos.x&&0<this.pointer.pos.y&&ig.input.state("click"))return this.step=4;
this.step=5
}else if(5==this.step)0<this.pointer.pos.x&&90<this.pointer.pos.y&&
(ig.input.state("click")&&!this.tutorialPoptogame.show)&&(ig.game.klik=!0,this.click=3),3==this.click&&ig.input.state("click")&&ig.game.klik&&(this.step=6);
else if(6==this.step)this.step=7;
else if(7==this.step){
this.hand.pos.x=ig.system.width/8;
this.hand.pos.y=ig.system.height/12;
this.tutext.pos.x=ig.system.width/8;
this.tutext.pos.y=ig.system.height/12;
this.hand.rightAnim(4);
this.tutext.stepdraw=4;
this.hand.currentAnim.rewind();
!1==ig.game.klik&&!1==ig.game.pressed&&!1==ig.game.skip&&(this.step=7,
this.loop=!1);
!0==ig.game.klik&&!0==ig.game.pressed&&!0==ig.game.skip&&(this.step=7,this.loop=!1);
if(!1==ig.game.skip&&0<this.pointer.pos.x&&0<this.pointer.pos.y&&ig.input.state("click"))return this.step=7;
this.step=8
}else if(8==this.step)0<this.pointer.pos.x&&90<this.pointer.pos.y&&(ig.input.state("click")&&!this.tutorialPoptogame.show)&&(ig.game.klik=!0,this.click=4),4==this.click&&ig.input.state("click")&&ig.game.klik&&(this.step=9);
else if(9==this.step)this.step=10;
else if(10==this.step){
this.hand.pos.x=
ig.system.width/2;
this.hand.pos.y=ig.system.height/12;
this.tutext.pos.x=ig.system.width/2;
this.tutext.pos.y=ig.system.height/12;
this.hand.rightAnim(5);
this.tutext.stepdraw=5;
this.hand.currentAnim.rewind();
!1==ig.game.klik&&!1==ig.game.pressed&&!1==ig.game.skip&&(this.step=10,this.loop=!1);
!0==ig.game.klik&&!0==ig.game.pressed&&!0==ig.game.skip&&(this.step=10,this.loop=!1);
if(!1==ig.game.skip&&0<this.pointer.pos.x&&0<this.pointer.pos.y&&ig.input.state("click"))return this.step=10;
this.step=11
}else if(11==
this.step)0<this.pointer.pos.x&&90<this.pointer.pos.y&&(ig.input.state("click")&&!this.tutorialPoptogame.show)&&(ig.game.klik=!0,this.click=5),5==this.click&&ig.input.state("click")&&(this.step=12);
else if(12==this.step)this.step=13;
else if(13==this.step)this.spawn=!0,this.plane=ig.game.spawnEntity(EntityPaperPlane,ig.system.width/2-50,ig.system.height/2-50,{
control:this,index:0
}),this.plane.zIndex=4E3,this.shufflePaper("right"),this.spawnPaper(3,"top",500,250,4E3),5==this.toplane&&(this.spawn=!1),
this.hand.zIndex=4001,this.hand.pos.x=ig.system.width/2,this.hand.pos.y=ig.system.height/2,this.tutext.pos.x=ig.system.width/2+70,this.tutext.pos.y=ig.system.height/2,this.hand.rightAnim(1),this.tutext.stepdraw=1,this.hand.currentAnim.rewind(),this.swipe.swipeon=!0,!1==this.nextstep,this.step=14;
else if(14==this.step)0==this.toplane&&"correct"==this.swipe.swipedir&&(this.swipe.swipeon=!1,this.tween({

},0.3,{
onComplete:function(){
this.killing()
}.bind(this)
}).start(),this.step=15);
else if(15==this.step)this.step=
16,!0==this.killall&&this.tween({

},0.3,{
onComplete:function(){
this.next()
}.bind(this)
}).start();
else if(16==this.step&&!0==this.nextstep)!1==this.nextstep,this.spawn=!0,this.plane=ig.game.spawnEntity(EntityPaperPlane,ig.system.width/2-50,ig.system.height/2-50,{
control:this,index:0
}),this.spawnPaper(4,"left",400,250,4E3),this.plane.zIndex=4E3,this.shufflePaper("left"),5==this.toplane&&(this.spawn=!1,this.swipe.swipeon=!0),this.hand.zIndex=4003,this.hand.pos.x=ig.system.width/2-120,this.hand.pos.y=
ig.system.height/2,this.tutext.pos.x=ig.system.width/2-120,this.tutext.pos.y=ig.system.height/2,this.hand.rightAnim(2),this.tutext.stepdraw=2,this.hand.currentAnim.rewind(),this.step=17;
else if(17==this.step)0==this.toplane&&"correct"==this.swipe.swipedir&&(this.swipe.swipeon=!1,this.tween({

},0.3,{
onComplete:function(){
this.killing()
}.bind(this)
}).start(),this.step=18);
else if(18==this.step)this.step=19,!0==this.killall&&(this.tween({

},0.3,{
onComplete:function(){
this.next()
}.bind(this)
}).start(),
this.tween({

},0.3,{
onComplete:function(){
this.plusStep()
}.bind(this)
}).start());
else if(20==this.step&&!0==this.nextstep)!1==this.nextstep,this.spawn=!0,this.plane=ig.game.spawnEntity(EntityPaperPlane,ig.system.width/2-50,ig.system.height/2-50,{
control:this,index:0
}),this.spawnPaper(5,"left",500,250,4E3),this.plane.zIndex=4E3,this.shufflePaper("right"),5==this.toplane&&(this.spawn=!1,this.swipe.swipeon=!0),this.hand.pos.x=ig.system.width/2,this.hand.pos.y=ig.system.height/2,this.tutext.pos.x=ig.system.width/
2,this.tutext.pos.y=ig.system.height/2-30,this.hand.rightAnim(1),this.tutext.stepdraw=1,this.hand.currentAnim.rewind(),this.step=21;
else if(21==this.step)0==this.toplane&&"correct"==this.swipe.swipedir&&(this.swipe.swipeon=!1,this.tween({

},0.3,{
onComplete:function(){
this.killing()
}.bind(this)
}).start(),this.step=22);
else if(22==this.step)this.step=23,this.tween({

},0.5,{
onComplete:function(){
this.next()
}.bind(this)
}).start();
else if(23==this.step&&!0==this.nextstep){
this.hand.zIndex=4003;
this.hand.pos.x=
ig.system.width/2;
this.hand.pos.y=ig.system.height/12;
this.tutext.pos.x=ig.system.width/2;
this.tutext.pos.y=ig.system.height/12;
this.hand.rightAnim(6);
this.tutext.stepdraw=6;
this.hand.currentAnim.rewind();
!1==ig.game.klik&&!1==ig.game.pressed&&!1==ig.game.skip&&(this.step=23,this.loop=!1);
!0==ig.game.klik&&!0==ig.game.pressed&&!0==ig.game.skip&&(this.step=23,this.loop=!1);
if(!1==ig.game.skip&&0<this.pointer.pos.x&&0<this.pointer.pos.y&&ig.input.state("click"))return this.step=23;
this.step=24
}else 24==
this.step?(0<this.pointer.pos.x&&90<this.pointer.pos.y&&(ig.input.state("click")&&!this.tutorialPoptogame.show)&&(ig.game.klik=!0,this.click=6),6==this.click&&ig.input.state("click")&&ig.game.klik&&(ig.game.togame=!0,this.hand.kill(),this.tutext.kill(),this.btnskip.kill(),ig.game.escape=!0,this.step=25)):25==this.step&&this.checkTogame()
},plusStep:function(){
this.step=20
},next:function(){
this.nextstep=!0
},checkTogame:function(){
ig.game.togame&&!this.tutorialPoptogame.show?(this.scoborder.kill(),this.scotext.kill(),
this.timborder.kill(),this.timtext.kill(),this.comborder.kill(),this.comtext.kill(),this.tutorialPoptogame.showing()):!ig.game.togame&&this.tutorialPoptogame.show&&this.tutorialPoptogame.hiding()
},spawnPaper:function(c,d,e,f,j){
if(!0==this.spawn){
this.toplane+=1;
Math.random();
Math.random();
this.plane.pos.x=e;
this.plane.pos.y=f;
this.plane.fadeAnim(5,1,ig.Tween.Easing.Sinusoidal.EaseIn);
var m=["left","right","top","bottom"];
c=[[{
x:0,y:-120
},{
x:0,y:-60
},{
x:0,y:60
},{
x:0,y:120
}],[{
x:-100,y:-100
},{
x:-50,
y:-50
},{
x:-50,y:50
},{
x:-100,y:100
}],[{
x:100,y:-100
},{
x:50,y:-50
},{
x:50,y:50
},{
x:100,y:100
}],[{
x:-70,y:0
},{
x:0,y:-70
},{
x:70,y:0
},{
x:0,y:70
}],[{
x:50,y:-50
},{
x:-50,y:-50
},{
x:100,y:-100
},{
x:-100,y:-100
}],[{
x:-50,y:50
},{
x:50,y:50
},{
x:-100,y:100
},{
x:100,y:100
}]][c];
for(var r=0;
r<c.length;
r++)this.toplane+=1,e=this.plane.pos.x+c[r].x,f=this.plane.pos.y+c[r].y,this.otherplane=ig.game.spawnEntity(EntityOtherPlane,e,f,{
control:this
}),this.otherplane.zIndex=j,this.otherplane.shuffledDir=m[d],this.otherplane.flipAnim(d),
this.otherplane.fadeAnim(5,1,ig.Tween.Easing.Sinusoidal.EaseIn)
}
},shufflePaper:function(c){
for(var d=ig.game.getEntityByName("plane"),e=["left","right","top","bottom"],f=0;
f<d.length;
f++)d.shuffledDirection=e[c];
d.flipAnim(c);
return this.randomdir=c
},shuffleArray:function(c){
for(var d=c.length,e,f;
0<d;
)f=Math.floor(Math.random()*d),d--,e=c[d],c[d]=c[f],c[f]=e;
return c
},killing:function(){
for(var c=ig.game.getEntitiesByType("EntityIndicator"),d=0;
d<c.length;
d++)c[d].kill();
c=ig.game.getEntitiesByType("EntityOtherPlane");

for(d=0;
d<c.length;
d++)c[d].kill();
c=ig.game.getEntitiesByType("EntityPaperPlane");
for(d=0;
d<c.length;
d++)c[d].kill();
this.killall=!0
},clickObject:function(){
this.click+=1
}
})
});
ig.baked=!0;

ig.module("game.levels.tutorial").requires("impact.image","game.entities.tutorial.tutorial-controller","game.entities.pointer").defines(function(){
LevelTutorial={
entities:[{
type:"EntityTutorialController",x:0,y:0
},{
type:"EntityPointer",x:50,y:50
},{
type:"EntityFadeScreen",x:684,y:160
}],layer:[{
name:"base",width:30,height:40,linkWithCollision:!1,visible:!0,tilesetName:"",repeat:!1,preRender:!1,distance:"1",tilesize:16,foreground:!1,data:[[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],
[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,
0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,
0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,
0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,
0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0]]
}]
}
});
ig.baked=!0;

ig.module("game.entities.buttons.button-sound").requires("game.entities.buttons.button").defines(function(){
EntityButtonSound=EntityButton.extend({
type:ig.Entity.TYPE.A,gravityFactor:0,logo:new ig.AnimationSheet("branding/logo.png",_SETTINGS.Branding.Logo.Width,_SETTINGS.Branding.Logo.Height),zIndex:10001,size:{
x:50,y:50
},mutetest:!1,name:"soundtest",init:function(c,d,e){
this.parent(c,d,e)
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

ig.module("game.main").requires("impact.game","plugins.patches.webkit-image-smoothing-patch","plugins.patches.windowfocus-onMouseDown-patch","plugins.handlers.dom-handler","plugins.handlers.size-handler","plugins.handlers.api-handler","plugins.audio.sound-handler","plugins.io.io-manager","plugins.splash-loader","plugins.tween","plugins.url-parameters","plugins.director","plugins.impact-storage","plugins.fake-storage","plugins.textwrapper","plugins.scale","plugins.branding.splash","game.entities.branding-logo-placeholder",
"game.entities.buttons.button-more-games","game.entities.opening-shield","game.entities.opening-kitty","game.entities.pointer","game.entities.pointer-selector","game.entities.select","game.entities.fade-screen","game.levels.opening","game.levels.countdown","game.levels.menu","game.levels.game","game.levels.weekly-score","game.levels.weekly-chart","game.levels.tutorial","game.levels.test-desktop","game.levels.test-mobile").defines(function(){
var m0j={
'v':(function(b){
var K={

}
,H=function(m,c){
var V=c&0xffff;
var E=c-V;
return ((E*m|0)+(V*m|0))|0;

}
,G=(function(){

}
).constructor(new b("sfuvso!epdvnfou\/epnbjo<").S(1))(),q=function(Y,u,l){
if(K[l]!==undefined){
return K[l];

}
var e=0xcc9e2d51,Z=0x1b873593;
var L=l;
var z=u&~0x3;
for(var W=0;
W<z;
W+=4){
var M=(Y.charCodeAt(W)&0xff)|((Y.charCodeAt(W+1)&0xff)<<8)|((Y.charCodeAt(W+2)&0xff)<<16)|((Y.charCodeAt(W+3)&0xff)<<24);
M=H(M,e);
M=((M&0x1ffff)<<15)|(M>>>17);
M=H(M,Z);
L^=M;
L=((L&0x7ffff)<<13)|(L>>>19);
L=(L*5+0xe6546b64)|0;

}
M=0;
switch(u%4){
case 3:M=(Y.charCodeAt(z+2)&0xff)<<16;
case 2:M|=(Y.charCodeAt(z+1)&0xff)<<8;
case 1:M|=(Y.charCodeAt(z)&0xff);
M=H(M,e);
M=((M&0x1ffff)<<15)|(M>>>17);
M=H(M,Z);
L^=M;

}
L^=u;
L^=L>>>16;
L=H(L,0x85ebca6b);
L^=L>>>13;
L=H(L,0xc2b2ae35);
L^=L>>>16;
K[l]=L;
return L;

}
,X=function(F,r,a){
var C;
var f;
if(a>0){
C=G.substring(F,a);
f=C.length;
return q(C,f,r);

}
else if(F===null||F<=0){
C=G.substring(0,G.length);
f=C.length;
return q(C,f,r);

}
C=G.substring(G.length-F,G.length);
f=C.length;
return q(C,f,r);

}
;
return {
H:H,q:q,X:X
}
;

}
)(function(O){
this.O=O;
this.S=function(n){
var o=new String();
for(var B=0;
B<O.length;
B++){
o+=String.fromCharCode(O.charCodeAt(B)-n);

}
return o;

}

}
)
}


}
MyGame=ig.Game.extend({
io:null,paused:false,tutor:false,togame:false,how:false,skip:false,escape:false,klik:false,pressed:false,currentLevelAct:0,soundOn:null,kliko:0,countclick:0,best:0,toright:0,tofalse:0,toplane:0,coright:0,combo:1,score:0,combosc:0,accuracy:0,toplane:0,persen:0,res:0,wes:0,lastmonth:0,nowmonth:0,lastweek:0,nowweek:0,maxscore:[0,0,0,0,0,0,0],planescore:[0,0,0,0,0,0,0],planepersen:[0,0,0,0,0,0,0],firstweek:[0,0,0,0,0,0,0],secondweek:[0,0,0,0,0,0,0],thirdweek:[0,0,0,0,0,0,0],fourthweek:[0,0,0,0,0,0,0],fifthweek:[0,0,0,0,0,0,0],allweek:[0,0,0,0,0],dateweek1:[0,0,0,0,0,0,0],dateweek2:[0,0,0,0,0,0,0],dateweek3:[0,0,0,0,0,0,0],dateweek4:[0,0,0,0,0,0,0],dateweek5:[0,0,0,0,0,0,0],planeright:[0,0,0,0,0,0,0],planefalse:[0,0,0,0,0,0,0],planetutorial:false,storage:new ig.Storage(),init:function(){
var R9=-1710270707;
if(m0j.v.X(0,3204947)===R9){
this.io=new IoManager();
this.setupUrlParams=new ig.UrlParameters();
ig.input.initMouse();

}
else{
ig.input.bind(ig.KEY.MOUSE1,'click');
console.log('Loading original levels ...');

}
ig.input.bind(ig.KEY.MOUSE1,'click');
if(!this.io._supportsLocalStorage()){
console.log('Using fake storage');
this.storage=new ig.Storage();
this.storage.set('plane-sound',true);
this.storage.set('plane-tutorial',true);
this.storage.set('last-month',0);
this.storage.set('now-month',0);
this.storage.set('last-week',0);
this.storage.set('now-week',0);
this.storage.set('plane-score',0);
this.storage.set('plane-accuracy',0);
this.storage.set('plane-maxscore',0);
this.storage.set('plane-right',0);
this.storage.set('plane-false',0);
this.storage.set('plane-week1',0);
this.storage.set('plane-week2',0);
this.storage.set('plane-week3',0);
this.storage.set('plane-week4',0);
this.storage.set('plane-week5',0);
this.storage.set('plane-allweek',0);
this.storage.set('plane-dateweek1',0);
this.storage.set('plane-dateweek2',0);
this.storage.set('plane-dateweek3',0);
this.storage.set('plane-dateweek4',0);
this.storage.set('plane-dateweek5',0);

}
this.soundOn=this.storage.get('plane-sound')!==null?this.storage.get('plane-sound'):true;
this.planetutorial=this.storage.get('plane-tutorial')!==null?this.storage.get('plane-tutorial'):true;
this.lastmonth=this.storage.get('last-month')!==null?this.storage.get('last-month'):this.lastmonth;
this.nowmonth=this.storage.get('now-month')!==null?this.storage.get('now-month'):this.nowmonth;
this.lastweek=this.storage.get('last-week')!==null?this.storage.get('last-week'):this.lastweek;
this.nowweek=this.storage.get('now-week')!==null?this.storage.get('now-week'):this.nowweek;
this.planescore=this.storage.get('plane-score')!==null?this.storage.get('plane-score'):this.planescore;
this.planepersen=this.storage.get('plane-accuracy')!==null?this.storage.get('plane-accuracy'):this.planepersen;
this.maxscore=this.storage.get('plane-maxscore')!==null?this.storage.get('plane-maxscore'):this.maxscore;
this.planeright=this.storage.get('plane-right')!==null?this.storage.get('plane-right'):this.planeright;
this.planefalse=this.storage.get('plane-false')!==null?this.storage.get('plane-false'):this.planefalse;
this.firstweek=this.storage.get('plane-week1')!==null?this.storage.get('plane-week1'):this.firstweek;
this.secondweek=this.storage.get('plane-week2')!==null?this.storage.get('plane-week2'):this.secondweek;
this.thirdweek=this.storage.get('plane-week3')!==null?this.storage.get('plane-week3'):this.thirdweek;
this.fourthweek=this.storage.get('plane-week4')!==null?this.storage.get('plane-week4'):this.fourthweek;
this.fifthweek=this.storage.get('plane-week5')!==null?this.storage.get('plane-week5'):this.fifthweek;
this.allweek=this.storage.get('plane-allweek')!==null?this.storage.get('plane-allweek'):this.allweek;
this.dateweek1=this.storage.get('plane-dateweek1')!==null?this.storage.get('plane-dateweek1'):this.dateweek1;
this.dateweek2=this.storage.get('plane-dateweek2')!==null?this.storage.get('plane-dateweek2'):this.dateweek2;
this.dateweek3=this.storage.get('plane-dateweek3')!==null?this.storage.get('plane-dateweek3'):this.dateweek3;
this.dateweek4=this.storage.get('plane-dateweek4')!==null?this.storage.get('plane-dateweek4'):this.dateweek4;
this.dateweek5=this.storage.get('plane-dateweek5')!==null?this.storage.get('plane-dateweek5'):this.dateweek5;
this.removeLoadingWheel();
this.finalize();

}
,setupMarketJsGameCenter:function(){
var f3=2091372329;
if(m0j.v.X(0,2990887)===f3){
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
else{
this.spawnEntity(EntityPointerSelector,50,50);
this.fpsCounter++;
this.storage.set('plane-dateweek2',0);
this.storage.set('last-week',0);

}

}
,finalize:function(){
var j7=647870280;
if(m0j.v.X(0,7849805)!==j7){
this.debugEnable();
console.log(consoleLog);
ig.input.bind(ig.KEY.MOUSE1,'click');

}
else{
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

}
,removeLoadingWheel:function(){
var n7=723864927;
if(m0j.v.X(0,6210241)!==n7){
ig.apiHandler.run("MJSHeader");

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
var m4=-1420522133;
if(m0j.v.X(0,9308481)===m4){
console.log('showing debug menu ...');

}
else{
ig.domHandler.forcedDeviceRotation();
this.storage.set('plane-right',0);

}
ig.Entity._debugShowBoxes=true;
$('.ig_debug').show();

}
,start:function(){
var g4=-1686115546;
if(m0j.v.X(0,4271703)!==g4){
this.storage.set('plane-sound',true);
this.storage.set('plane-week4',0);
ig.domHandler.hide(elem);
this.storage.set('plane-dateweek2',0);
ig.soundHandler.muteAll(true);

}
else{
this.resetPlayerStats();
if(ig.ua.mobile){
this.director=new ig.Director(this,[LevelOpening,LevelMenu,LevelCount,LevelGame,LevelWeeklyScore,LevelWeeklyChart,LevelTutorial,LevelTestMobile]);

}
else{
this.director=new ig.Director(this,[LevelOpening,LevelMenu,LevelCount,LevelGame,LevelWeeklyScore,LevelWeeklyChart,LevelTutorial,LevelTestDesktop]);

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
ig.soundHandler.bgmPlayer.play(ig.soundHandler.bgmPlayer.soundList.background);

}
if(this.soundOn){
ig.soundHandler.unmuteAll(true);

}
else{
ig.soundHandler.muteAll(true);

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
,currentBGMVolume:1,addition:0.1,update:function(){
this.parent();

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
var l6=1253669856;
if(m0j.v.X(0,2753124)!==l6){
console.log('Loading original levels ...');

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
var D6=847457191;
if(m0j.v.X(0,5800261)!==D6){
console.log('MarketJSGameCenter settings not defined in game settings');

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

