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
Loading:"Loading ...",LogoLine1:"",LogoLine2:"",LogoLine3:""
},Loading:{
Loading:"LOADING"
},Tutorial:{
WouldYou1:"Would you like to",WouldYou2:"play the tutorial?",YES:"YES",NO:"NO",Continue:"Continue...",EndTutorial:"End Tutorial",
"T1-0":"Hello there! Thanks for flying AirAsia.","T1-1":"Now you have the chance to collect","T1-2":"BIG points for FREE!","T2-0":"Check out our cool Airbus A320!","T3-0":"See that BIG points over there?","T3-1":"Tap towards it, and our plane","T3-2":"will fly to it.","T4-0":"Good job!","T5-0":"Oh no! Beware of the clouds.","T5-1":"They will slow you down!","T6-0":"Collect this booster, and","T6-1":"we'll speed past the competition!","T7-0":"Oh wait! I see Richard Branson on his","T7-1":"hot air balloon. Let's convince him to",
"T7-2":"ride on AirAsia.","T8-0":"This concludes the tutorial.","T8-1":"Have fun!"
},UI:{
MENU:"MENU",OPTIONS:"OPTIONS",SOUND:"SOUND",MUSIC:"MUSIC",SELECTCITY:"SELECT CITY",Paused:"PAUSED",miles:"miles",Congratulations:"CONGRATULATIONS",YouCollected:"YOU COLLECTED",YouFlew:"YOU FLEW",MILES:"MILES",TellYourFriends:"TELL YOUR FRIENDS",WhatIsIt:"WHAT IS IT?",PlayAgain:"PLAY AGAIN",HighScores:"HIGH SCORES!",LearnAbout:"LEARN ABOUT",HINTS:"HINTS",SHOW:"SHOW",HINT:"HINT"
},CITIES:{
HONGKONG:"HONG KONG",TOKYO:"TOKYO",
NEWYORK:"NEW YORK",LONDON:"LONDON",PARIS:"PARIS",MADRID:"MADRID"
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
function d(b,t,x){
if(x===c&&1===b.nodeType)if(x="data-"+t.replace(qc,"-$1").toLowerCase(),x=b.getAttribute(x),"string"==typeof x){
try{
x="true"===x?!0:"false"===x?!1:"null"===x?null:+x+""===x?+x:rc.test(x)?g.parseJSON(x):x
}catch(d){

}g.data(b,t,x)
}else x=c;
return x
}function e(b){
for(var c in b)if(!("data"===c&&g.isEmptyObject(b[c]))&&"toJSON"!==c)return!1;
return!0
}function f(){
return!1
}function j(){
return!0
}function l(b){
return!b||!b.parentNode||11===b.parentNode.nodeType
}function n(b,
c){
do b=b[c];
while(b&&1!==b.nodeType);
return b
}function p(b,c,x){
c=c||0;
if(g.isFunction(c))return g.grep(b,function(b,y){
return!!c.call(b,y,b)===x
});
if(c.nodeType)return g.grep(b,function(b){
return b===c===x
});
if("string"==typeof c){
var d=g.grep(b,function(b){
return 1===b.nodeType
});
if(tc.test(c))return g.filter(c,d,!x);
c=g.filter(c,d)
}return g.grep(b,function(b){
return 0<=g.inArray(b,c)===x
})
}function r(b){
var c=ub.split("|");
b=b.createDocumentFragment();
if(b.createElement)for(;
c.length;
)b.createElement(c.pop());

return b
}function s(b,c){
if(1===c.nodeType&&g.hasData(b)){
var x,d,e;
d=g._data(b);
var f=g._data(c,d),v=d.events;
if(v)for(x in delete f.handle,f.events={

},v){
d=0;
for(e=v[x].length;
d<e;
d++)g.event.add(c,x,v[x][d])
}f.data&&(f.data=g.extend({

},f.data))
}
}function m(b,c){
var x;
1===c.nodeType&&(c.clearAttributes&&c.clearAttributes(),c.mergeAttributes&&c.mergeAttributes(b),x=c.nodeName.toLowerCase(),"object"===x?(c.parentNode&&(c.outerHTML=b.outerHTML),g.support.html5Clone&&b.innerHTML&&!g.trim(c.innerHTML)&&
(c.innerHTML=b.innerHTML)):"input"===x&&vb.test(b.type)?(c.defaultChecked=c.checked=b.checked,c.value!==b.value&&(c.value=b.value)):"option"===x?c.selected=b.defaultSelected:"input"===x||"textarea"===x?c.defaultValue=b.defaultValue:"script"===x&&c.text!==b.text&&(c.text=b.text),c.removeAttribute(g.expando))
}function q(b){
return"undefined"!=typeof b.getElementsByTagName?b.getElementsByTagName("*"):"undefined"!=typeof b.querySelectorAll?b.querySelectorAll("*"):[]
}function u(b){
vb.test(b.type)&&(b.defaultChecked=
b.checked)
}function C(b,c){
if(c in b)return c;
for(var x=c.charAt(0).toUpperCase()+c.slice(1),d=c,g=wb.length;
g--;
)if(c=wb[g]+x,c in b)return c;
return d
}function E(b,c){
return b=c||b,"none"===g.css(b,"display")||!g.contains(b.ownerDocument,b)
}function B(b,c){
for(var x,d,e=[],f=0,v=b.length;
f<v;
f++)x=b[f],x.style&&(e[f]=g._data(x,"olddisplay"),c?(!e[f]&&"none"===x.style.display&&(x.style.display=""),""===x.style.display&&E(x)&&(e[f]=g._data(x,"olddisplay",N(x.nodeName)))):(d=O(x,"display"),!e[f]&&"none"!==
d&&g._data(x,"olddisplay",d)));
for(f=0;
f<v;
f++)if(x=b[f],x.style&&(!c||"none"===x.style.display||""===x.style.display))x.style.display=c?e[f]||"":"none";
return b
}function A(b,c,x){
return(b=uc.exec(c))?Math.max(0,b[1]-(x||0))+(b[2]||"px"):c
}function ja(b,c,x,d){
c=x===(d?"border":"content")?4:"width"===c?1:0;
for(var e=0;
4>c;
c+=2)"margin"===x&&(e+=g.css(b,x+ca[c],!0)),d?("content"===x&&(e-=parseFloat(O(b,"padding"+ca[c]))||0),"margin"!==x&&(e-=parseFloat(O(b,"border"+ca[c]+"Width"))||0)):(e+=parseFloat(O(b,
"padding"+ca[c]))||0,"padding"!==x&&(e+=parseFloat(O(b,"border"+ca[c]+"Width"))||0));
return e
}function D(b,c,x){
var d="width"===c?b.offsetWidth:b.offsetHeight,e=!0,f=g.support.boxSizing&&"border-box"===g.css(b,"boxSizing");
if(0>=d||null==d){
d=O(b,c);
if(0>d||null==d)d=b.style[c];
if(xa.test(d))return d;
e=f&&(g.support.boxSizingReliable||d===b.style[c]);
d=parseFloat(d)||0
}return d+ja(b,c,x||(f?"border":"content"),e)+"px"
}function N(b){
if(Wa[b])return Wa[b];
var c=g("<"+b+">").appendTo(z.body),d=c.css("display");

c.remove();
if("none"===d||""===d){
ka=z.body.appendChild(ka||g.extend(z.createElement("iframe"),{
frameBorder:0,width:0,height:0
}));
if(!la||!ka.createElement)la=(ka.contentWindow||ka.contentDocument).document,la.write("<!doctype html><html><body>"),la.close();
c=la.body.appendChild(la.createElement(b));
d=O(c,"display");
z.body.removeChild(ka)
}return Wa[b]=d,d
}function K(b,c,d,e){
var f;
if(g.isArray(c))g.each(c,function(c,t){
d||vc.test(b)?e(b,t):K(b+"["+("object"==typeof t?c:"")+"]",t,d,e)
});
else if(!d&&
"object"===g.type(c))for(f in c)K(b+"["+f+"]",c[f],d,e);
else e(b,c)
}function ya(b){
return function(c,d){
"string"!=typeof c&&(d=c,c="*");
var e,f,m=c.toLowerCase().split(da),v=0,j=m.length;
if(g.isFunction(d))for(;
v<j;
v++)e=m[v],(f=/^\+/.test(e))&&(e=e.substr(1)||"*"),e=b[e]=b[e]||[],e[f?"unshift":"push"](d)
}
}function ma(b,t,d,g,e,f){
e=e||t.dataTypes[0];
f=f||{

};
f[e]=!0;
var v;
e=b[e];
for(var m=0,j=e?e.length:0,l=b===Xa;
m<j&&(l||!v);
m++)v=e[m](t,d,g),"string"==typeof v&&(!l||f[v]?v=c:(t.dataTypes.unshift(v),
v=ma(b,t,d,g,v,f)));
return(l||!v)&&!f["*"]&&(v=ma(b,t,d,g,"*",f)),v
}function ra(b,t){
var d,e,f=g.ajaxSettings.flatOptions||{

};
for(d in t)t[d]!==c&&((f[d]?b:e||(e={

}))[d]=t[d]);
e&&g.extend(!0,b,e)
}function xb(){
try{
return new b.XMLHttpRequest
}catch(y){

}
}function yb(){
return setTimeout(function(){
za=c
},0),za=g.now()
}function zb(b,c,d){
var e,f=0,m=Aa.length,v=g.Deferred().always(function(){
delete j.elem
}),j=function(){
for(var c=za||yb(),c=Math.max(0,l.startTime+l.duration-c),t=1-(c/l.duration||0),d=
0,x=l.tweens.length;
d<x;
d++)l.tweens[d].run(t);
return v.notifyWith(b,[l,t,c]),1>t&&x?c:(v.resolveWith(b,[l]),!1)
},l=v.promise({
elem:b,props:g.extend({

},c),opts:g.extend(!0,{
specialEasing:{

}
},d),originalProperties:c,originalOptions:d,startTime:za||yb(),duration:d.duration,tweens:[],createTween:function(c,t){
var d=g.Tween(b,l.opts,c,t,l.opts.specialEasing[c]||l.opts.easing);
return l.tweens.push(d),d
},stop:function(c){
for(var t=0,d=c?l.tweens.length:0;
t<d;
t++)l.tweens[t].run(1);
return c?v.resolveWith(b,
[l,c]):v.rejectWith(b,[l,c]),this
}
});
c=l.props;
d=l.opts.specialEasing;
var q,p,u,n;
for(e in c)if(q=g.camelCase(e),p=d[q],u=c[e],g.isArray(u)&&(p=u[1],u=c[e]=u[0]),e!==q&&(c[q]=u,delete c[e]),(n=g.cssHooks[q])&&"expand"in n)for(e in u=n.expand(u),delete c[q],u)e in c||(c[e]=u[e],d[e]=p);
else d[q]=p;
for(;
f<m;
f++)if(e=Aa[f].call(l,b,c,l.opts))return e;
var r=l;
g.each(c,function(b,y){
for(var c=(sa[b]||[]).concat(sa["*"]),t=0,d=c.length;
t<d&&!c[t].call(r,b,y);
t++);

});
return g.isFunction(l.opts.start)&&l.opts.start.call(b,
l),g.fx.timer(g.extend(j,{
anim:l,queue:l.opts.queue,elem:b
})),l.progress(l.opts.progress).done(l.opts.done,l.opts.complete).fail(l.opts.fail).always(l.opts.always)
}function P(b,c,d,g,e){
return new P.prototype.init(b,c,d,g,e)
}function Ba(b,c){
var d,g={
height:b
},e=0;
for(c=c?1:0;
4>e;
e+=2-c)d=ca[e],g["margin"+d]=g["padding"+d]=b;
return c&&(g.opacity=g.width=b),g
}function Ab(b){
return g.isWindow(b)?b:9===b.nodeType?b.defaultView||b.parentWindow:!1
}var Bb,Ca,z=b.document,xc=b.location,yc=b.navigator,zc=
b.jQuery,Ac=b.$,Cb=Array.prototype.push,X=Array.prototype.slice,Db=Array.prototype.indexOf,Bc=Object.prototype.toString,Ya=Object.prototype.hasOwnProperty,Za=String.prototype.trim,g=function(b,c){
return new g.fn.init(b,c,Bb)
},Da=/[\-+]?(?:\d*\.|)\d+(?:[eE][\-+]?\d+|)/.source,Cc=/\S/,da=/\s+/,Dc=/^[\s\uFEFF\xA0]+|[\s\uFEFF\xA0]+$/g,Ec=/^(?:[^#<]*(<[\w\W]+>)[^>]*$|#([\w\-]*)$)/,Eb=/^<(\w+)\s*\/?>(?:<\/\1>|)$/,Fc=/^[\],:{

}\s]*$/,Gc=/(?:^|:|,)(?:\s*\[)+/g,Hc=/\\(?:["\\\/bfnrt]|u[\da-fA-F]{
4
})/g,Ic=/"[^"\\\r\n]*"|true|false|null|-?(?:\d\d*\.|)\d+(?:[eE][\-+]?\d+|)/g,
Jc=/^-ms-/,Kc=/-([\da-z])/gi,Lc=function(b,c){
return(c+"").toUpperCase()
},Ea=function(){
z.addEventListener?(z.removeEventListener("DOMContentLoaded",Ea,!1),g.ready()):"complete"===z.readyState&&(z.detachEvent("onreadystatechange",Ea),g.ready())
},Fb={

};
g.fn=g.prototype={
constructor:g,init:function(b,t,d){
var e,f;
if(!b)return this;
if(b.nodeType)return this.context=this[0]=b,this.length=1,this;
if("string"==typeof b){
"<"===b.charAt(0)&&">"===b.charAt(b.length-1)&&3<=b.length?e=[null,b,null]:e=Ec.exec(b);

if(e&&(e[1]||!t)){
if(e[1])return t=t instanceof g?t[0]:t,f=t&&t.nodeType?t.ownerDocument||t:z,b=g.parseHTML(e[1],f,!0),Eb.test(e[1])&&g.isPlainObject(t)&&this.attr.call(b,t,!0),g.merge(this,b);
if((t=z.getElementById(e[2]))&&t.parentNode){
if(t.id!==e[2])return d.find(b);
this.length=1;
this[0]=t
}return this.context=z,this.selector=b,this
}return!t||t.jquery?(t||d).find(b):this.constructor(t).find(b)
}return g.isFunction(b)?d.ready(b):(b.selector!==c&&(this.selector=b.selector,this.context=b.context),g.makeArray(b,
this))
},selector:"",jquery:"1.8.2",length:0,size:function(){
return this.length
},toArray:function(){
return X.call(this)
},get:function(b){
return null==b?this.toArray():0>b?this[this.length+b]:this[b]
},pushStack:function(b,c,d){
b=g.merge(this.constructor(),b);
return b.prevObject=this,b.context=this.context,"find"===c?b.selector=this.selector+(this.selector?" ":"")+d:c&&(b.selector=this.selector+"."+c+"("+d+")"),b
},each:function(b,c){
return g.each(this,b,c)
},ready:function(b){
return g.ready.promise().done(b),
this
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
var b,t,
d,e,f,m,v=arguments[0]||{

},j=1,l=arguments.length,q=!1;
"boolean"==typeof v&&(q=v,v=arguments[1]||{

},j=2);
"object"!=typeof v&&!g.isFunction(v)&&(v={

});
for(l===j&&(v=this,--j);
j<l;
j++)if(null!=(b=arguments[j]))for(t in b)d=v[t],e=b[t],v!==e&&(q&&e&&(g.isPlainObject(e)||(f=g.isArray(e)))?(f?(f=!1,m=d&&g.isArray(d)?d:[]):m=d&&g.isPlainObject(d)?d:{

},v[t]=g.extend(q,m,e)):e!==c&&(v[t]=e));
return v
};
g.extend({
noConflict:function(y){
return b.$===g&&(b.$=Ac),y&&b.jQuery===g&&(b.jQuery=zc),g
},isReady:!1,readyWait:1,
holdReady:function(b){
b?g.readyWait++:g.ready(!0)
},ready:function(b){
if(!(!0===b?--g.readyWait:g.isReady)){
if(!z.body)return setTimeout(g.ready,1);
g.isReady=!0;
!0!==b&&0<--g.readyWait||(Ca.resolveWith(z,[g]),g.fn.trigger&&g(z).trigger("ready").off("ready"))
}
},isFunction:function(b){
return"function"===g.type(b)
},isArray:Array.isArray||function(b){
return"array"===g.type(b)
},isWindow:function(b){
return null!=b&&b==b.window
},isNumeric:function(b){
return!isNaN(parseFloat(b))&&isFinite(b)
},type:function(b){
return null==
b?String(b):Fb[Bc.call(b)]||"object"
},isPlainObject:function(b){
if(!b||"object"!==g.type(b)||b.nodeType||g.isWindow(b))return!1;
try{
if(b.constructor&&!Ya.call(b,"constructor")&&!Ya.call(b.constructor.prototype,"isPrototypeOf"))return!1
}catch(t){
return!1
}for(var d in b);
return d===c||Ya.call(b,d)
},isEmptyObject:function(b){
for(var c in b)return!1;
return!0
},error:function(b){
throw Error(b);

},parseHTML:function(b,c,d){
var e;
return!b||"string"!=typeof b?null:("boolean"==typeof c&&(d=c,c=0),c=c||z,(e=
Eb.exec(b))?[c.createElement(e[1])]:(e=g.buildFragment([b],c,d?null:[]),g.merge([],(e.cacheable?g.clone(e.fragment):e.fragment).childNodes)))
},parseJSON:function(y){
if(!y||"string"!=typeof y)return null;
y=g.trim(y);
if(b.JSON&&b.JSON.parse)return b.JSON.parse(y);
if(Fc.test(y.replace(Hc,"@").replace(Ic,"]").replace(Gc,"")))return(new Function("return "+y))();
g.error("Invalid JSON: "+y)
},parseXML:function(y){
var t,d;
if(!y||"string"!=typeof y)return null;
try{
b.DOMParser?(d=new DOMParser,t=d.parseFromString(y,
"text/xml")):(t=new ActiveXObject("Microsoft.XMLDOM"),t.async="false",t.loadXML(y))
}catch(e){
t=c
}return(!t||!t.documentElement||t.getElementsByTagName("parsererror").length)&&g.error("Invalid XML: "+y),t
},noop:function(){

},globalEval:function(y){
y&&Cc.test(y)&&(b.execScript||function(y){
b.eval.call(b,y)
})(y)
},camelCase:function(b){
return b.replace(Jc,"ms-").replace(Kc,Lc)
},nodeName:function(b,c){
return b.nodeName&&b.nodeName.toLowerCase()===c.toLowerCase()
},each:function(b,t,d){
var e,f=0,m=b.length,
v=m===c||g.isFunction(b);
if(d)if(v)for(e in b){
if(!1===t.apply(b[e],d))break
}else for(;
f<m&&!1!==t.apply(b[f++],d);
);
else if(v)for(e in b){
if(!1===t.call(b[e],e,b[e]))break
}else for(;
f<m&&!1!==t.call(b[f],f,b[f++]);
);
return b
},trim:Za&&!Za.call("\ufeff\u00a0")?function(b){
return null==b?"":Za.call(b)
}:function(b){
return null==b?"":(b+"").replace(Dc,"")
},makeArray:function(b,c){
var d,e=c||[];
return null!=b&&(d=g.type(b),null==b.length||"string"===d||"function"===d||"regexp"===d||g.isWindow(b)?Cb.call(e,
b):g.merge(e,b)),e
},inArray:function(b,c,d){
var g;
if(c){
if(Db)return Db.call(c,b,d);
g=c.length;
for(d=d?0>d?Math.max(0,g+d):d:0;
d<g;
d++)if(d in c&&c[d]===b)return d
}return-1
},merge:function(b,t){
var d=t.length,g=b.length,e=0;
if("number"==typeof d)for(;
e<d;
e++)b[g++]=t[e];
else for(;
t[e]!==c;
)b[g++]=t[e++];
return b.length=g,b
},grep:function(b,c,d){
var g,e=[],f=0,v=b.length;
for(d=!!d;
f<v;
f++)g=!!c(b[f],f),d!==g&&e.push(b[f]);
return e
},map:function(b,t,d){
var e,f,m=[],v=0,j=b.length;
if(b instanceof g||
j!==c&&"number"==typeof j&&(0<j&&b[0]&&b[j-1]||0===j||g.isArray(b)))for(;
v<j;
v++)e=t(b[v],v,d),null!=e&&(m[m.length]=e);
else for(f in b)e=t(b[f],f,d),null!=e&&(m[m.length]=e);
return m.concat.apply([],m)
},guid:1,proxy:function(b,t){
var d,e,f;
return"string"==typeof t&&(d=b[t],t=b,b=d),g.isFunction(b)?(e=X.call(arguments,2),f=function(){
return b.apply(t,e.concat(X.call(arguments)))
},f.guid=b.guid=b.guid||g.guid++,f):c
},access:function(b,t,d,e,f,m,v){
var j,l=null==d,q=0,p=b.length;
if(d&&"object"==typeof d){
for(q in d)g.access(b,
t,q,d[q],1,m,e);
f=1
}else if(e!==c){
j=v===c&&g.isFunction(e);
l&&(j?(j=t,t=function(b,c,y){
return j.call(g(b),y)
}):(t.call(b,e),t=null));
if(t)for(;
q<p;
q++)t(b[q],d,j?e.call(b[q],q,t(b[q],d)):e,v);
f=1
}return f?b:l?t.call(b):p?t(b[0],d):m
},now:function(){
return(new Date).getTime()
}
});
g.ready.promise=function(c){
if(!Ca)if(Ca=g.Deferred(),"complete"===z.readyState)setTimeout(g.ready,1);
else if(z.addEventListener)z.addEventListener("DOMContentLoaded",Ea,!1),b.addEventListener("load",g.ready,!1);
else{
z.attachEvent("onreadystatechange",
Ea);
b.attachEvent("onload",g.ready);
var t=!1;
try{
t=null==b.frameElement&&z.documentElement
}catch(d){

}t&&t.doScroll&&function sc(){
if(!g.isReady){
try{
t.doScroll("left")
}catch(b){
return setTimeout(sc,50)
}g.ready()
}
}()
}return Ca.promise(c)
};
g.each("Boolean Number String Function Array Date RegExp Object".split(" "),function(b,c){
Fb["[object "+c+"]"]=c.toLowerCase()
});
Bb=g(z);
var Gb={

};
g.Callbacks=function(b){
var t;
if("string"==typeof b){
if(!(t=Gb[b])){
t=b;
var d=Gb[t]={

};
t=(g.each(t.split(da),function(b,
c){
d[c]=!0
}),d)
}
}else t=g.extend({

},b);
b=t;
var e,f,m,v,j,l,q=[],p=!b.once&&[],u=function(c){
e=b.memory&&c;
f=!0;
l=v||0;
v=0;
j=q.length;
for(m=!0;
q&&l<j;
l++)if(!1===q[l].apply(c[0],c[1])&&b.stopOnFalse){
e=!1;
break
}m=!1;
q&&(p?p.length&&u(p.shift()):e?q=[]:n.disable())
},n={
add:function(){
if(q){
var c=q.length;
(function wc(c){
g.each(c,function(c,t){
var d=g.type(t);
"function"===d&&(!b.unique||!n.has(t))?q.push(t):t&&t.length&&"string"!==d&&wc(t)
})
})(arguments);
m?j=q.length:e&&(v=c,u(e))
}return this
},remove:function(){
return q&&
g.each(arguments,function(b,c){
for(var y;
-1<(y=g.inArray(c,q,y));
)q.splice(y,1),m&&(y<=j&&j--,y<=l&&l--)
}),this
},has:function(b){
return-1<g.inArray(b,q)
},empty:function(){
return q=[],this
},disable:function(){
return q=p=e=c,this
},disabled:function(){
return!q
},lock:function(){
return p=c,e||n.disable(),this
},locked:function(){
return!p
},fireWith:function(b,c){
return c=c||[],c=[b,c.slice?c.slice():c],q&&(!f||p)&&(m?p.push(c):u(c)),this
},fire:function(){
return n.fireWith(this,arguments),this
},fired:function(){
return!!f
}
};

return n
};
g.extend({
Deferred:function(b){
var c=[["resolve","done",g.Callbacks("once memory"),"resolved"],["reject","fail",g.Callbacks("once memory"),"rejected"],["notify","progress",g.Callbacks("memory")]],d="pending",e={
state:function(){
return d
},always:function(){
return f.done(arguments).fail(arguments),this
},then:function(){
var b=arguments;
return g.Deferred(function(y){
g.each(c,function(c,t){
var d=t[0],e=b[c];
f[t[1]](g.isFunction(e)?function(){
var b=e.apply(this,arguments);
b&&g.isFunction(b.promise)?
b.promise().done(y.resolve).fail(y.reject).progress(y.notify):y[d+"With"](this===f?y:this,[b])
}:y[d])
});
b=null
}).promise()
},promise:function(b){
return null!=b?g.extend(b,e):e
}
},f={

};
return e.pipe=e.then,g.each(c,function(b,y){
var g=y[2],m=y[3];
e[y[1]]=g.add;
m&&g.add(function(){
d=m
},c[b^1][2].disable,c[2][2].lock);
f[y[0]]=g.fire;
f[y[0]+"With"]=g.fireWith
}),e.promise(f),b&&b.call(f,f),f
},when:function(b){
var c=0,d=X.call(arguments),e=d.length,f=1!==e||b&&g.isFunction(b.promise)?e:0,m=1===f?b:g.Deferred(),
v=function(b,c,y){
return function(d){
c[b]=this;
y[b]=1<arguments.length?X.call(arguments):d;
y===j?m.notifyWith(c,y):--f||m.resolveWith(c,y)
}
},j,l,q;
if(1<e){
j=Array(e);
l=Array(e);
for(q=Array(e);
c<e;
c++)d[c]&&g.isFunction(d[c].promise)?d[c].promise().done(v(c,q,d)).fail(m.reject).progress(v(c,l,j)):--f
}return f||m.resolveWith(q,d),m.promise()
}
});
var Mc=g,$a,L,Fa,ea,Ga,Ha,Q,fa,Ia,ab,ta,Hb,I=z.createElement("div");
I.setAttribute("className","t");
I.innerHTML="  <link/><table></table><a href='/a'>a</a><input type='checkbox'/>";

Fa=I.getElementsByTagName("*");
ea=I.getElementsByTagName("a")[0];
ea.style.cssText="top:1px;
float:left;
opacity:.5";
if(!Fa||!Fa.length)$a={

};
else{
Ga=z.createElement("select");
Ha=Ga.appendChild(z.createElement("option"));
Q=I.getElementsByTagName("input")[0];
L={
leadingWhitespace:3===I.firstChild.nodeType,tbody:!I.getElementsByTagName("tbody").length,htmlSerialize:!!I.getElementsByTagName("link").length,style:/top/.test(ea.getAttribute("style")),hrefNormalized:"/a"===ea.getAttribute("href"),opacity:/^0.5/.test(ea.style.opacity),
cssFloat:!!ea.style.cssFloat,checkOn:"on"===Q.value,optSelected:Ha.selected,getSetAttribute:"t"!==I.className,enctype:!!z.createElement("form").enctype,html5Clone:"<:nav></:nav>"!==z.createElement("nav").cloneNode(!0).outerHTML,boxModel:"CSS1Compat"===z.compatMode,submitBubbles:!0,changeBubbles:!0,focusinBubbles:!1,deleteExpando:!0,noCloneEvent:!0,inlineBlockNeedsLayout:!1,shrinkWrapBlocks:!1,reliableMarginRight:!0,boxSizingReliable:!0,pixelPosition:!1
};
Q.checked=!0;
L.noCloneChecked=Q.cloneNode(!0).checked;

Ga.disabled=!0;
L.optDisabled=!Ha.disabled;
try{
delete I.test
}catch(Od){
L.deleteExpando=!1
}!I.addEventListener&&I.attachEvent&&I.fireEvent&&(I.attachEvent("onclick",Hb=function(){
L.noCloneEvent=!1
}),I.cloneNode(!0).fireEvent("onclick"),I.detachEvent("onclick",Hb));
Q=z.createElement("input");
Q.value="t";
Q.setAttribute("type","radio");
L.radioValue="t"===Q.value;
Q.setAttribute("checked","checked");
Q.setAttribute("name","t");
I.appendChild(Q);
fa=z.createDocumentFragment();
fa.appendChild(I.lastChild);
L.checkClone=
fa.cloneNode(!0).cloneNode(!0).lastChild.checked;
L.appendChecked=Q.checked;
fa.removeChild(Q);
fa.appendChild(I);
if(I.attachEvent)for(ab in{
submit:!0,change:!0,focusin:!0
})Ia="on"+ab,(ta=Ia in I)||(I.setAttribute(Ia,"return;
"),ta="function"==typeof I[Ia]),L[ab+"Bubbles"]=ta;
$a=(g(function(){
var c,d,e,g,f=z.getElementsByTagName("body")[0];
f&&(c=z.createElement("div"),c.style.cssText="visibility:hidden;
border:0;
width:0;
height:0;
position:static;
top:0;
margin-top:1px",f.insertBefore(c,f.firstChild),d=z.createElement("div"),
c.appendChild(d),d.innerHTML="<table><tr><td></td><td>t</td></tr></table>",e=d.getElementsByTagName("td"),e[0].style.cssText="padding:0;
margin:0;
border:0;
display:none",ta=0===e[0].offsetHeight,e[0].style.display="",e[1].style.display="none",L.reliableHiddenOffsets=ta&&0===e[0].offsetHeight,d.innerHTML="",d.style.cssText="box-sizing:border-box;
-moz-box-sizing:border-box;
-webkit-box-sizing:border-box;
padding:1px;
border:1px;
display:block;
width:4px;
margin-top:1%;
position:absolute;
top:1%;
",L.boxSizing=
4===d.offsetWidth,L.doesNotIncludeMarginInBodyOffset=1!==f.offsetTop,b.getComputedStyle&&(L.pixelPosition="1%"!==(b.getComputedStyle(d,null)||{

}).top,L.boxSizingReliable="4px"===(b.getComputedStyle(d,null)||{
width:"4px"
}).width,g=z.createElement("div"),g.style.cssText=d.style.cssText="padding:0;
margin:0;
border:0;
display:block;
overflow:hidden;
",g.style.marginRight=g.style.width="0",d.style.width="1px",d.appendChild(g),L.reliableMarginRight=!parseFloat((b.getComputedStyle(g,null)||{

}).marginRight)),
"undefined"!=typeof d.style.zoom&&(d.innerHTML="",d.style.cssText="padding:0;
margin:0;
border:0;
display:block;
overflow:hidden;
width:1px;
padding:1px;
display:inline;
zoom:1",L.inlineBlockNeedsLayout=3===d.offsetWidth,d.style.display="block",d.style.overflow="visible",d.innerHTML="<div></div>",d.firstChild.style.width="5px",L.shrinkWrapBlocks=3!==d.offsetWidth,c.style.zoom=1),f.removeChild(c))
}),fa.removeChild(I),Fa=ea=Ga=Ha=Q=fa=I=null,L)
}Mc.support=$a;
var rc=/(?:\{
[\s\S]*\
}|\[[\s\S]*\])$/,qc=/([A-Z])/g;

g.extend({
cache:{

},deletedIds:[],uuid:0,expando:"jQuery"+(g.fn.jquery+Math.random()).replace(/\D/g,""),noData:{
embed:!0,object:"clsid:D27CDB6E-AE6D-11cf-96B8-444553540000",applet:!0
},hasData:function(b){
return b=b.nodeType?g.cache[b[g.expando]]:b[g.expando],!!b&&!e(b)
},data:function(b,d,e,f){
if(g.acceptData(b)){
var m,j,v=g.expando,l="string"==typeof d,q=b.nodeType,p=q?g.cache:b,u=q?b[v]:b[v]&&v;
if(u&&p[u]&&(f||p[u].data)||!(l&&e===c)){
u||(q?b[v]=u=g.deletedIds.pop()||g.guid++:u=v);
p[u]||(p[u]={

},
q||(p[u].toJSON=g.noop));
if("object"==typeof d||"function"==typeof d)f?p[u]=g.extend(p[u],d):p[u].data=g.extend(p[u].data,d);
return m=p[u],f||(m.data||(m.data={

}),m=m.data),e!==c&&(m[g.camelCase(d)]=e),l?(j=m[d],null==j&&(j=m[g.camelCase(d)])):j=m,j
}
}
},removeData:function(b,c,d){
if(g.acceptData(b)){
var f,m,j,v=b.nodeType,l=v?g.cache:b,q=v?b[g.expando]:g.expando;
if(l[q]){
if(c&&(f=d?l[q]:l[q].data)){
g.isArray(c)||(c in f?c=[c]:(c=g.camelCase(c),c in f?c=[c]:c=c.split(" ")));
m=0;
for(j=c.length;
m<j;
m++)delete f[c[m]];

if(!(d?e:g.isEmptyObject)(f))return
}if(d||!(delete l[q].data,!e(l[q])))v?g.cleanData([b],!0):g.support.deleteExpando||l!=l.window?delete l[q]:l[q]=null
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
data:function(b,t){
var e,f,m,j,v,l=this[0],q=0,p=null;
if(b===c){
if(this.length&&(p=g.data(l),1===l.nodeType&&!g._data(l,"parsedAttrs"))){
m=l.attributes;
for(v=m.length;
q<
v;
q++)j=m[q].name,j.indexOf("data-")||(j=g.camelCase(j.substring(5)),d(l,j,p[j]));
g._data(l,"parsedAttrs",!0)
}return p
}return"object"==typeof b?this.each(function(){
g.data(this,b)
}):(e=b.split(".",2),e[1]=e[1]?"."+e[1]:"",f=e[1]+"!",g.access(this,function(t){
if(t===c)return p=this.triggerHandler("getData"+f,[e[0]]),p===c&&l&&(p=g.data(l,b),p=d(l,b,p)),p===c&&e[1]?this.data(e[0]):p;
e[1]=t;
this.each(function(){
var c=g(this);
c.triggerHandler("setData"+f,e);
g.data(this,b,t);
c.triggerHandler("changeData"+
f,e)
})
},null,t,1<arguments.length,null,!1))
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
var d=g.queue(b,c),e=d.length,f=d.shift(),m=g._queueHooks(b,c),v=function(){
g.dequeue(b,c)
};
"inprogress"===f&&(f=d.shift(),e--);
f&&("fx"===c&&d.unshift("inprogress"),delete m.stop,f.call(b,v,m));

!e&&m&&m.empty.fire()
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
var t=setTimeout(c,b);
d.stop=function(){
clearTimeout(t)
}
})
},clearQueue:function(b){
return this.queue(b||"fx",[])
},promise:function(b,d){
var e,f=1,m=g.Deferred(),j=this,v=this.length,l=function(){
--f||m.resolveWith(j,[j])
};
"string"!=typeof b&&(d=b,b=c);
for(b=b||"fx";
v--;
)(e=g._data(j[v],b+"queueHooks"))&&e.empty&&(f++,e.empty.add(l));
return l(),m.promise(d)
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
var c,d,e,f,m,v,j;
if(g.isFunction(b))return this.each(function(c){
g(this).addClass(b.call(this,c,this.className))
});
if(b&&"string"==typeof b){
c=b.split(da);
d=0;
for(e=this.length;
d<e;
d++)if(f=this[d],1===f.nodeType)if(!f.className&&1===c.length)f.className=b;
else{
m=" "+f.className+" ";
v=0;
for(j=c.length;
v<j;
v++)0>m.indexOf(" "+c[v]+" ")&&(m+=c[v]+" ");
f.className=g.trim(m)
}
}return this
},removeClass:function(b){
var d,
e,f,m,j,v,l;
if(g.isFunction(b))return this.each(function(c){
g(this).removeClass(b.call(this,c,this.className))
});
if(b&&"string"==typeof b||b===c){
d=(b||"").split(da);
v=0;
for(l=this.length;
v<l;
v++)if(f=this[v],1===f.nodeType&&f.className){
e=(" "+f.className+" ").replace(Kb," ");
m=0;
for(j=d.length;
m<j;
m++)for(;
0<=e.indexOf(" "+d[m]+" ");
)e=e.replace(" "+d[m]+" "," ");
f.className=b?g.trim(e):""
}
}return this
},toggleClass:function(b,c){
var d=typeof b,e="boolean"==typeof c;
return g.isFunction(b)?this.each(function(d){
g(this).toggleClass(b.call(this,
d,this.className,c),c)
}):this.each(function(){
if("string"===d)for(var f,m=0,v=g(this),j=c,l=b.split(da);
f=l[m++];
)j=e?j:!v.hasClass(f),v[j?"addClass":"removeClass"](f);
else if("undefined"===d||"boolean"===d)this.className&&g._data(this,"__className__",this.className),this.className=this.className||!1===b?"":g._data(this,"__className__")||""
})
},hasClass:function(b){
b=" "+b+" ";
for(var c=0,d=this.length;
c<d;
c++)if(1===this[c].nodeType&&0<=(" "+this[c].className+" ").replace(Kb," ").indexOf(b))return!0;

return!1
},val:function(b){
var d,e,f,m=this[0];
if(arguments.length)return f=g.isFunction(b),this.each(function(e){
var x,m=g(this);
if(1===this.nodeType&&(f?x=b.call(this,e,m.val()):x=b,null==x?x="":"number"==typeof x?x+="":g.isArray(x)&&(x=g.map(x,function(b){
return null==b?"":b+""
})),d=g.valHooks[this.type]||g.valHooks[this.nodeName.toLowerCase()],!d||!("set"in d)||d.set(this,x,"value")===c))this.value=x
});
if(m)return d=g.valHooks[m.type]||g.valHooks[m.nodeName.toLowerCase()],d&&"get"in d&&(e=d.get(m,
"value"))!==c?e:(e=m.value,"string"==typeof e?e.replace(Nc,""):null==e?"":e)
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
var c,d,e=b.selectedIndex,f=[],m=b.options,j="select-one"===b.type;
if(0>e)return null;
b=j?e:0;
for(d=j?e+1:m.length;
b<d;
b++)if(c=m[b],c.selected&&(g.support.optDisabled?!c.disabled:null===c.getAttribute("disabled"))&&(!c.parentNode.disabled||!g.nodeName(c.parentNode,"optgroup"))){
c=g(c).val();

if(j)return c;
f.push(c)
}return j&&!f.length&&m.length?g(m[e]).val():f
},set:function(b,c){
var d=g.makeArray(c);
return g(b).find("option").each(function(){
this.selected=0<=g.inArray(g(this).val(),d)
}),d.length||(b.selectedIndex=-1),d
}
}
},attrFn:{

},attr:function(b,d,e,f){
var m,j,v=b.nodeType;
if(b&&!(3===v||8===v||2===v)){
if(f&&g.isFunction(g.fn[d]))return g(b)[d](e);
if("undefined"==typeof b.getAttribute)return g.prop(b,d,e);
(f=1!==v||!g.isXMLDoc(b))&&(d=d.toLowerCase(),j=g.attrHooks[d]||(Lb.test(d)?Ib:
Z));
if(e!==c){
if(null===e){
g.removeAttr(b,d);
return
}return j&&"set"in j&&f&&(m=j.set(b,e,d))!==c?m:(b.setAttribute(d,e+""),e)
}return j&&"get"in j&&f&&null!==(m=j.get(b,d))?m:(m=b.getAttribute(d),null===m?c:m)
}
},removeAttr:function(b,c){
var d,e,f,m,j=0;
if(c&&1===b.nodeType)for(e=c.split(da);
j<e.length;
j++)(f=e[j])&&(d=g.propFix[f]||f,m=Lb.test(f),m||g.attr(b,f,""),b.removeAttribute(Mb?f:d),m&&d in b&&(b[d]=!1))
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
var f,m,j,v=b.nodeType;
if(b&&!(3===v||8===v||2===v))return j=1!==v||!g.isXMLDoc(b),j&&(d=g.propFix[d]||d,m=g.propHooks[d]),e!==c?m&&"set"in m&&(f=m.set(b,e,d))!==c?f:b[d]=e:m&&"get"in m&&null!==(f=m.get(b,d))?f:b[d]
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
f=g.prop(b,d);
return!0===f||"boolean"!=typeof f&&(e=b.getAttributeNode(d))&&!1!==e.nodeValue?d.toLowerCase():c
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
return e||(e=z.createAttribute(d),b.setAttributeNode(e)),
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
var bb=/^(?:textarea|input|select)$/i,Nb=/^([^\.]*|)(?:\.(.+)|)$/,Rc=/(?:^|\s)hover(\.\S+|)\b/,Sc=/^key/,Tc=/^(?:mouse|contextmenu)|click/,Ob=/^(?:focusinfocus|focusoutblur)$/,Pb=function(b){
return g.event.special.hover?b:b.replace(Rc,"mouseenter$1 mouseleave$1")
};
g.event={
add:function(b,d,e,f,m){
var j,v,l,q,p,u,n,r,s;
if(!(3===b.nodeType||8===b.nodeType||!d||!e||!(j=g._data(b)))){
e.handler&&(n=e,e=n.handler,m=n.selector);

e.guid||(e.guid=g.guid++);
(l=j.events)||(j.events=l={

});
(v=j.handle)||(j.handle=v=function(b){
return"undefined"!=typeof g&&(!b||g.event.triggered!==b.type)?g.event.dispatch.apply(v.elem,arguments):c
},v.elem=b);
d=g.trim(Pb(d)).split(" ");
for(j=0;
j<d.length;
j++){
q=Nb.exec(d[j])||[];
p=q[1];
u=(q[2]||"").split(".").sort();
s=g.event.special[p]||{

};
p=(m?s.delegateType:s.bindType)||p;
s=g.event.special[p]||{

};
q=g.extend({
type:p,origType:q[1],data:f,handler:e,guid:e.guid,selector:m,needsContext:m&&g.expr.match.needsContext.test(m),
namespace:u.join(".")
},n);
r=l[p];
if(!r&&(r=l[p]=[],r.delegateCount=0,!s.setup||!1===s.setup.call(b,f,u,v)))b.addEventListener?b.addEventListener(p,v,!1):b.attachEvent&&b.attachEvent("on"+p,v);
s.add&&(s.add.call(b,q),q.handler.guid||(q.handler.guid=e.guid));
m?r.splice(r.delegateCount++,0,q):r.push(q);
g.event.global[p]=!0
}b=null
}
},global:{

},remove:function(b,c,d,e,f){
var m,j,l,q,p,u,n,r,s,C,E=g.hasData(b)&&g._data(b);
if(E&&(n=E.events)){
c=g.trim(Pb(c||"")).split(" ");
for(m=0;
m<c.length;
m++)if(j=Nb.exec(c[m])||
[],l=q=j[1],j=j[2],l){
r=g.event.special[l]||{

};
l=(e?r.delegateType:r.bindType)||l;
s=n[l]||[];
p=s.length;
j=j?RegExp("(^|\\.)"+j.split(".").sort().join("\\.(?:.*\\.|)")+"(\\.|$)"):null;
for(u=0;
u<s.length;
u++)C=s[u],(f||q===C.origType)&&(!d||d.guid===C.guid)&&(!j||j.test(C.namespace))&&(!e||e===C.selector||"**"===e&&C.selector)&&(s.splice(u--,1),C.selector&&s.delegateCount--,r.remove&&r.remove.call(b,C));
0===s.length&&p!==s.length&&((!r.teardown||!1===r.teardown.call(b,j,E.handle))&&g.removeEvent(b,
l,E.handle),delete n[l])
}else for(l in n)g.event.remove(b,l+c[m],d,e,!0);
g.isEmptyObject(n)&&(delete E.handle,g.removeData(b,"events",!0))
}
},customEvent:{
getData:!0,setData:!0,changeData:!0
},trigger:function(d,e,f,m){
if(!f||3!==f.nodeType&&8!==f.nodeType){
var j,l,v,q,p,u,n,r=d.type||d;
q=[];
if(!Ob.test(r+g.event.triggered)&&(0<=r.indexOf("!")&&(r=r.slice(0,-1),j=!0),0<=r.indexOf(".")&&(q=r.split("."),r=q.shift(),q.sort()),f&&!g.event.customEvent[r]||g.event.global[r]))if(d="object"==typeof d?d[g.expando]?
d:new g.Event(r,d):new g.Event(r),d.type=r,d.isTrigger=!0,d.exclusive=j,d.namespace=q.join("."),d.namespace_re=d.namespace?RegExp("(^|\\.)"+q.join("\\.(?:.*\\.|)")+"(\\.|$)"):null,q=0>r.indexOf(":")?"on"+r:"",f){
if(d.result=c,d.target||(d.target=f),e=null!=e?g.makeArray(e):[],e.unshift(d),p=g.event.special[r]||{

},!(p.trigger&&!1===p.trigger.apply(f,e))){
n=[[f,p.bindType||r]];
if(!m&&!p.noBubble&&!g.isWindow(f)){
l=p.delegateType||r;
j=Ob.test(l+r)?f:f.parentNode;
for(v=f;
j;
j=j.parentNode)n.push([j,l]),
v=j;
v===(f.ownerDocument||z)&&n.push([v.defaultView||v.parentWindow||b,l])
}for(l=0;
l<n.length&&!d.isPropagationStopped();
l++)j=n[l][0],d.type=n[l][1],(u=(g._data(j,"events")||{

})[d.type]&&g._data(j,"handle"))&&u.apply(j,e),(u=q&&j[q])&&g.acceptData(j)&&u.apply&&!1===u.apply(j,e)&&d.preventDefault();
return d.type=r,!m&&!d.isDefaultPrevented()&&(!p._default||!1===p._default.apply(f.ownerDocument,e))&&("click"!==r||!g.nodeName(f,"a"))&&g.acceptData(f)&&q&&f[r]&&("focus"!==r&&"blur"!==r||0!==d.target.offsetWidth)&&
!g.isWindow(f)&&(v=f[q],v&&(f[q]=null),g.event.triggered=r,f[r](),g.event.triggered=c,v&&(f[q]=v)),d.result
}
}else for(l in f=g.cache,f)f[l].events&&f[l].events[r]&&g.event.trigger(d,e,f[l].handle.elem,!0)
}
},dispatch:function(d){
d=g.event.fix(d||b.event);
var e,f,m,j,l,v,q=(g._data(this,"events")||{

})[d.type]||[],p=q.delegateCount,u=X.call(arguments),r=!d.exclusive&&!d.namespace,n=g.event.special[d.type]||{

},s=[];
u[0]=d;
d.delegateTarget=this;
if(!(n.preDispatch&&!1===n.preDispatch.call(this,d))){
if(p&&
(!d.button||"click"!==d.type))for(f=d.target;
f!=this;
f=f.parentNode||this)if(!0!==f.disabled||"click"!==d.type){
j={

};
l=[];
for(e=0;
e<p;
e++)m=q[e],v=m.selector,j[v]===c&&(j[v]=m.needsContext?0<=g(v,this).index(f):g.find(v,this,null,[f]).length),j[v]&&l.push(m);
l.length&&s.push({
elem:f,matches:l
})
}q.length>p&&s.push({
elem:this,matches:q.slice(p)
});
for(e=0;
e<s.length&&!d.isPropagationStopped();
e++){
j=s[e];
d.currentTarget=j.elem;
for(f=0;
f<j.matches.length&&!d.isImmediatePropagationStopped();
f++)if(m=j.matches[f],
r||!d.namespace&&!m.namespace||d.namespace_re&&d.namespace_re.test(m.namespace))d.data=m.data,d.handleObj=m,m=((g.event.special[m.origType]||{

}).handle||m.handler).apply(j.elem,u),m!==c&&(d.result=m,!1===m&&(d.preventDefault(),d.stopPropagation()))
}return n.postDispatch&&n.postDispatch.call(this,d),d.result
}
},props:"attrChange attrName relatedNode srcElement altKey bubbles cancelable ctrlKey currentTarget eventPhase metaKey relatedTarget shiftKey target timeStamp view which".split(" "),fixHooks:{

},
keyHooks:{
props:["char","charCode","key","keyCode"],filter:function(b,c){
return null==b.which&&(b.which=null!=c.charCode?c.charCode:c.keyCode),b
}
},mouseHooks:{
props:"button buttons clientX clientY fromElement offsetX offsetY pageX pageY screenX screenY toElement".split(" "),filter:function(b,d){
var e,g,f,m=d.button,j=d.fromElement;
return null==b.pageX&&null!=d.clientX&&(e=b.target.ownerDocument||z,g=e.documentElement,f=e.body,b.pageX=d.clientX+(g&&g.scrollLeft||f&&f.scrollLeft||0)-(g&&g.clientLeft||
f&&f.clientLeft||0),b.pageY=d.clientY+(g&&g.scrollTop||f&&f.scrollTop||0)-(g&&g.clientTop||f&&f.clientTop||0)),!b.relatedTarget&&j&&(b.relatedTarget=j===b.target?d.toElement:j),!b.which&&m!==c&&(b.which=m&1?1:m&2?3:m&4?2:0),b
}
},fix:function(b){
if(b[g.expando])return b;
var c,d,e=b,f=g.event.fixHooks[b.type]||{

},m=f.props?this.props.concat(f.props):this.props;
b=g.Event(e);
for(c=m.length;
c;
)d=m[--c],b[d]=e[d];
return b.target||(b.target=e.srcElement||z),3===b.target.nodeType&&(b.target=b.target.parentNode),
b.metaKey=!!b.metaKey,f.filter?f.filter(b,e):b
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
g.removeEvent=z.removeEventListener?function(b,c,d){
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
var d,y=b.relatedTarget,e=b.handleObj;
if(!y||y!==this&&!g.contains(this,y))b.type=e.origType,d=e.handler.apply(this,arguments),b.type=c;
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
if(bb.test(this.nodeName)){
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
bb.test(b.nodeName)&&!g._data(b,"_change_attached")&&(g.event.add(b,"change._change",function(b){
this.parentNode&&!b.isSimulated&&!b.isTrigger&&
g.event.simulate("change",this.parentNode,b,!0)
}),g._data(b,"_change_attached",!0))
})
},handle:function(b){
var c=b.target;
if(this!==c||b.isSimulated||b.isTrigger||"radio"!==c.type&&"checkbox"!==c.type)return b.handleObj.handler.apply(this,arguments)
},teardown:function(){
return g.event.remove(this,"._change"),!bb.test(this.nodeName)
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
0===d++&&z.addEventListener(b,e,!0)
},teardown:function(){
0===--d&&z.removeEventListener(b,e,!0)
}
}
});
g.fn.extend({
on:function(b,d,e,m,j){
var l,v;
if("object"==typeof b){
"string"!=typeof d&&(e=e||d,d=c);
for(v in b)this.on(v,d,e,b[v],j);
return this
}null==e&&null==m?(m=d,e=d=c):null==m&&("string"==typeof d?(m=e,e=c):(m=e,e=d,d=c));
if(!1===m)m=f;
else if(!m)return this;
return 1===j&&(l=m,m=function(b){
return g().off(b),l.apply(this,arguments)
},m.guid=l.guid||(l.guid=g.guid++)),this.each(function(){
g.event.add(this,
b,m,e,d)
})
},one:function(b,c,d,e){
return this.on(b,c,d,e,1)
},off:function(b,d,e){
var m,j;
if(b&&b.preventDefault&&b.handleObj)return m=b.handleObj,g(b.delegateTarget).off(m.namespace?m.origType+"."+m.namespace:m.origType,m.selector,m.handler),this;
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
b.guid||g.guid++,e=0,f=function(d){
var f=(g._data(this,"lastToggle"+b.guid)||0)%e;
return g._data(this,"lastToggle"+b.guid,f+1),d.preventDefault(),c[f].apply(this,arguments)||!1
};
for(f.guid=d;
e<c.length;
)c[e++].guid=d;
return this.click(f)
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
var Uc=b,F=function(b,c,d,e){
d=d||[];
c=c||U;
var g,f,m,j,l=c.nodeType;
if(!b||"string"!=typeof b)return d;
if(1!==l&&9!==l)return[];
m=Ja(c);
if(!m&&!e&&(g=Vc.exec(b)))if(j=g[1])if(9===l){
f=c.getElementById(j);
if(!f||!f.parentNode)return d;
if(f.id===j)return d.push(f),d
}else{
if(c.ownerDocument&&
(f=c.ownerDocument.getElementById(j))&&Qb(c,f)&&f.id===j)return d.push(f),d
}else{
if(g[2])return na.apply(d,oa.call(c.getElementsByTagName(b),0)),d;
if((j=g[3])&&Rb&&c.getElementsByClassName)return na.apply(d,oa.call(c.getElementsByClassName(j),0)),d
}return cb(b.replace(Ka,"$1"),c,d,e,m)
},ua=function(b){
return function(c){
return"input"===c.nodeName.toLowerCase()&&c.type===b
}
},Sb=function(b){
return function(c){
var d=c.nodeName.toLowerCase();
return("input"===d||"button"===d)&&c.type===b
}
},ga=function(b){
return V(function(c){
return c=
+c,V(function(d,e){
for(var g,f=b([],d.length,c),m=f.length;
m--;
)d[g=f[m]]&&(d[g]=!(e[g]=d[g]))
})
})
},La=function(b,c,d){
if(b===c)return d;
for(b=b.nextSibling;
b;
){
if(b===c)return-1;
b=b.nextSibling
}return 1
},Na=function(b,c){
var d,e,g,f,m,j,l;
if(m=Tb[G][b])return c?0:m.slice(0);
m=b;
j=[];
for(l=J.preFilter;
m;
){
if(!d||(e=Wc.exec(m)))e&&(m=m.slice(e[0].length)),j.push(g=[]);
d=!1;
if(e=Xc.exec(m))g.push(d=new Ub(e.shift())),m=m.slice(d.length),d.type=e[0].replace(Ka," ");
for(f in J.filter)(e=Ma[f].exec(m))&&
(!l[f]||(e=l[f](e,U,!0)))&&(g.push(d=new Ub(e.shift())),m=m.slice(d.length),d.type=f,d.matches=e);
if(!d)break
}return c?m.length:m?F.error(b):Tb(b,j).slice(0)
},eb=function(b,c,d){
var e=c.dir,g=d&&"parentNode"===c.dir,f=Yc++;
return c.first?function(c,d,f){
for(;
c=c[e];
)if(g||1===c.nodeType)return b(c,d,f)
}:function(c,d,t){
if(t)for(;
c=c[e];
){
if((g||1===c.nodeType)&&b(c,d,t))return c
}else for(var m,j=va+" "+f+" ",x=j+db;
c=c[e];
)if(g||1===c.nodeType){
if((m=c[G])===x)return c.sizset;
if("string"==typeof m&&
0===m.indexOf(j)){
if(c.sizset)return c
}else{
c[G]=x;
if(b(c,d,t))return c.sizset=!0,c;
c.sizset=!1
}
}
}
},fb=function(b){
return 1<b.length?function(c,d,e){
for(var g=b.length;
g--;
)if(!b[g](c,d,e))return!1;
return!0
}:b[0]
},Oa=function(b,c,d,e,g){
for(var f,m=[],j=0,l=b.length,q=null!=c;
j<l;
j++)if(f=b[j])if(!d||d(f,e,g))m.push(f),q&&c.push(j);
return m
},gb=function(b,c,d,e,g,f){
return e&&!e[G]&&(e=gb(e)),g&&!g[G]&&(g=gb(g,f)),V(function(f,m,j,l){
if(!f||!g){
var q,p,u=[],r=[],n=m.length;
if(!(p=f)){
p=c||"*";
var M=
j.nodeType?[j]:j,s=[];
q=0;
for(var C=M.length;
q<C;
q++)F(p,M[q],s,f);
p=s
}M=b&&(f||!c)?Oa(p,u,b,j,l):p;
s=d?g||(f?b:n||e)?[]:m:M;
d&&d(M,s,j,l);
if(e){
p=Oa(s,r);
e(p,[],j,l);
for(j=p.length;
j--;
)if(q=p[j])s[r[j]]=!(M[r[j]]=q)
}if(f)for(j=b&&s.length;
j--;
){
if(q=s[j])f[u[j]]=!(m[u[j]]=q)
}else s=Oa(s===m?s.splice(n,s.length):s),g?g(null,m,s,l):na.apply(m,s)
}
})
},hb=function(b){
var c,d,e,g=b.length,f=J.relative[b[0].type];
d=f||J.relative[" "];
for(var m=f?1:0,j=eb(function(b){
return b===c
},d,!0),l=eb(function(b){
return-1<
Vb.call(c,b)
},d,!0),q=[function(b,d,e){
return!f&&(e||d!==Pa)||((c=d).nodeType?j(b,d,e):l(b,d,e))
}];
m<g;
m++)if(d=J.relative[b[m].type])q=[eb(fb(q),d)];
else{
d=J.filter[b[m].type].apply(null,b[m].matches);
if(d[G]){
for(e=++m;
e<g&&!J.relative[b[e].type];
e++);
return gb(1<m&&fb(q),1<m&&b.slice(0,m-1).join("").replace(Ka,"$1"),d,m<e&&hb(b.slice(m,e)),e<g&&hb(b=b.slice(e)),e<g&&b.join(""))
}q.push(d)
}return fb(q)
},cb=function(b,c,d,e,g){
var f,m,j,l,q=Na(b);
if(!e&&1===q.length){
m=q[0]=q[0].slice(0);
if(2<m.length&&
"ID"===(j=m[0]).type&&9===c.nodeType&&!g&&J.relative[m[1].type]){
c=J.find.ID(j.matches[0].replace(ha,""),c,g)[0];
if(!c)return d;
b=b.slice(m.shift().length)
}for(f=Ma.POS.test(b)?-1:m.length-1;
0<=f;
f--){
j=m[f];
if(J.relative[l=j.type])break;
if(l=J.find[l])if(e=l(j.matches[0].replace(ha,""),ib.test(m[0].type)&&c.parentNode||c,g)){
m.splice(f,1);
b=e.length&&m.join("");
if(!b)return na.apply(d,oa.call(e,0)),d;
break
}
}
}return jb(b,q)(e,c,g,d,ib.test(b)),d
},Wb=function(){

},db,kb,J,Qa,Ja,Qb,jb,lb,wa,Pa,Xb=!0,
G=("sizcache"+Math.random()).replace(".",""),Ub=String,U=Uc.document,T=U.documentElement,va=0,Yc=0,Zc=[].pop,na=[].push,oa=[].slice,Vb=[].indexOf||function(b){
for(var c=0,d=this.length;
c<d;
c++)if(this[c]===b)return c;
return-1
},V=function(b,c){
return b[G]=null==c||c,b
},mb=function(){
var b={

},c=[];
return V(function(d,e){
return c.push(d)>J.cacheLength&&delete b[c.shift()],b[d]=e
},b)
},Yb=mb(),Tb=mb(),Zb=mb(),$b="\\[[\\x20\\t\\r\\n\\f]*((?:\\\\.|[-\\w]|[^\\x00-\\xa0])+)[\\x20\\t\\r\\n\\f]*(?:([*^$|!~]?=)[\\x20\\t\\r\\n\\f]*(?:(['\"])((?:\\\\.|[^\\\\])*?)\\3|("+
"(?:\\\\.|[-\\w]|[^\\x00-\\xa0])+".replace("w","w#")+")|)|)[\\x20\\t\\r\\n\\f]*\\]",nb=":((?:\\\\.|[-\\w]|[^\\x00-\\xa0])+)(?:\\((?:(['\"])((?:\\\\.|[^\\\\])*?)\\2|([^()[\\]]*|(?:(?:"+$b+")|[^:]|\\\\.)*|.*))\\)|)",Ka=/^[\x20\t\r\n\f]+|((?:^|[^\\])(?:\\.)*)[\x20\t\r\n\f]+$/g,Wc=/^[\x20\t\r\n\f]*,[\x20\t\r\n\f]*/,Xc=/^[\x20\t\r\n\f]*([\x20\t\r\n\f>+~])[\x20\t\r\n\f]*/,$c=RegExp(nb),Vc=/^(?:#([\w\-]+)|(\w+)|\.([\w\-]+))$/,ib=/[\x20\t\r\n\f]*[+~]/,ad=/h\d/i,bd=/input|select|textarea|button/i,ha=/\\(?!\\)/g,
Ma={
ID:/^#((?:\\.|[-\w]|[^\x00-\xa0])+)/,CLASS:/^\.((?:\\.|[-\w]|[^\x00-\xa0])+)/,NAME:/^\[name=['"]?((?:\\.|[-\w]|[^\x00-\xa0])+)['"]?\]/,TAG:RegExp("^("+"(?:\\\\.|[-\\w]|[^\\x00-\\xa0])+".replace("w","w*")+")"),ATTR:RegExp("^"+$b),PSEUDO:RegExp("^"+nb),POS:/:(even|odd|eq|gt|lt|nth|first|last)(?:\([\x20\t\r\n\f]*((?:-\d)?\d*)[\x20\t\r\n\f]*\)|)(?=[^-]|$)/i,CHILD:RegExp("^:(only|nth|first|last)-child(?:\\([\\x20\\t\\r\\n\\f]*(even|odd|(([+-]|)(\\d*)n|)[\\x20\\t\\r\\n\\f]*(?:([+-]|)[\\x20\\t\\r\\n\\f]*(\\d+)|))[\\x20\\t\\r\\n\\f]*\\)|)",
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
b.id=G+0;
b.innerHTML="<a name='"+G+"'></a><div name='"+G+"'></div>";
T.insertBefore(b,T.firstChild);
var c=U.getElementsByName&&
U.getElementsByName(G).length===2+U.getElementsByName(G+0).length;
return kb=!U.getElementById(G),T.removeChild(b),c
});
try{
oa.call(T.childNodes,0)[0].nodeType
}catch(Pd){
oa=function(b){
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
Qa=F.getText=function(b){
var c,d="",e=0;
if(c=b.nodeType)if(1===c||9===c||11===c){
if("string"==typeof b.textContent)return b.textContent;
for(b=b.firstChild;
b;
b=
b.nextSibling)d+=Qa(b)
}else{
if(3===c||4===c)return b.nodeValue
}else for(;
c=b[e];
e++)d+=Qa(c);
return d
};
Ja=F.isXML=function(b){
return(b=b&&(b.ownerDocument||b).documentElement)?"HTML"!==b.nodeName:!1
};
Qb=F.contains=T.contains?function(b,c){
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
F.attr=function(b,c){
var d,e=Ja(b);
return e||(c=c.toLowerCase()),(d=J.attrHandle[c])?d(b):e||ed?b.getAttribute(c):(d=b.getAttributeNode(c),d?"boolean"==typeof b[c]?b[c]?c:null:d.specified?d.value:null:null)
};
J=F.selectors={
cacheLength:50,createPseudo:V,match:Ma,attrHandle:dd?{

}:{
href:function(b){
return b.getAttribute("href",2)
},type:function(b){
return b.getAttribute("type")
}
},find:{
ID:kb?function(b,c,d){
if("undefined"!==typeof c.getElementById&&!d)return(b=c.getElementById(b))&&b.parentNode?
[b]:[]
}:function(b,c,d){
if("undefined"!==typeof c.getElementById&&!d)return(c=c.getElementById(b))?c.id===b||"undefined"!==typeof c.getAttributeNode&&c.getAttributeNode("id").value===b?[c]:void 0:[]
},TAG:cd?function(b,c){
if("undefined"!==typeof c.getElementsByTagName)return c.getElementsByTagName(b)
}:function(b,c){
var d=c.getElementsByTagName(b);
if("*"===b){
for(var e,g=[],f=0;
e=d[f];
f++)1===e.nodeType&&g.push(e);
return g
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
return b[1]=b[1].replace(ha,""),b[3]=(b[4]||b[5]||"").replace(ha,""),"~="===b[2]&&(b[3]=" "+b[3]+" "),b.slice(0,4)
},CHILD:function(b){
return b[1]=b[1].toLowerCase(),"nth"===b[1]?(b[2]||F.error(b[0]),b[3]=+(b[3]?b[4]+(b[5]||1):
2*("even"===b[2]||"odd"===b[2])),b[4]=+(b[6]+b[7]||"odd"===b[2])):b[2]&&F.error(b[0]),b
},PSEUDO:function(b){
var c,d;
if(Ma.CHILD.test(b[0]))return null;
if(b[3])b[2]=b[3];
else if(c=b[4])$c.test(c)&&(d=Na(c,!0))&&(d=c.indexOf(")",c.length-d)-c.length)&&(c=c.slice(0,d),b[0]=b[0].slice(0,d)),b[2]=c;
return b.slice(0,3)
}
},filter:{
ID:kb?function(b){
return b=b.replace(ha,""),function(c){
return c.getAttribute("id")===b
}
}:function(b){
return b=b.replace(ha,""),function(c){
return(c="undefined"!==typeof c.getAttributeNode&&
c.getAttributeNode("id"))&&c.value===b
}
},TAG:function(b){
return"*"===b?function(){
return!0
}:(b=b.replace(ha,"").toLowerCase(),function(c){
return c.nodeName&&c.nodeName.toLowerCase()===b
})
},CLASS:function(b){
var c=Yb[G][b];
return c||(c=Yb(b,RegExp("(^|[\\x20\\t\\r\\n\\f])"+b+"([\\x20\\t\\r\\n\\f]|$)"))),function(b){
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
var c,g;
c=b.parentNode;
if(1===d&&0===e)return!0;
if(c){
g=0;
for(c=c.firstChild;
c&&!(1===c.nodeType&&(g++,b===c));
c=c.nextSibling);

}return g-=e,g===d||0===g%d&&0<=g/d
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
var d,e=J.pseudos[b]||J.setFilters[b.toLowerCase()]||F.error("unsupported pseudo: "+b);
return e[G]?e(c):1<e.length?(d=[b,b,"",c],J.setFilters.hasOwnProperty(b.toLowerCase())?V(function(b,d){
for(var g,f=e(b,c),y=f.length;
y--;
)g=Vb.call(b,f[y]),b[g]=!(d[g]=f[y])
}):function(b){
return e(b,0,d)
}):e
}
},pseudos:{
not:V(function(b){
var c=[],d=[],e=jb(b.replace(Ka,"$1"));

return e[G]?V(function(b,c,d,g){
g=e(b,null,g,[]);
for(var f=b.length;
f--;
)if(d=g[f])b[f]=!(c[f]=d)
}):function(b,g,f){
return c[0]=b,e(c,null,f,d),!d.pop()
}
}),has:V(function(b){
return function(c){
return 0<F(b,c).length
}
}),contains:V(function(b){
return function(c){
return-1<(c.textContent||c.innerText||Qa(c)).indexOf(b)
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
return!J.pseudos.empty(b)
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
},radio:ua("radio"),checkbox:ua("checkbox"),
file:ua("file"),password:ua("password"),image:ua("image"),submit:Sb("submit"),reset:Sb("reset"),button:function(b){
var c=b.nodeName.toLowerCase();
return"input"===c&&"button"===b.type||"button"===c
},input:function(b){
return bd.test(b.nodeName)
},focus:function(b){
var c=b.ownerDocument;
return b===c.activeElement&&(!c.hasFocus||c.hasFocus())&&(!!b.type||!!b.href)
},active:function(b){
return b===b.ownerDocument.activeElement
},first:ga(function(){
return[0]
}),last:ga(function(b,c){
return[c-1]
}),eq:ga(function(b,
c,d){
return[0>d?d+c:d]
}),even:ga(function(b,c){
for(var d=0;
d<c;
d+=2)b.push(d);
return b
}),odd:ga(function(b,c){
for(var d=1;
d<c;
d+=2)b.push(d);
return b
}),lt:ga(function(b,c,d){
for(c=0>d?d+c:d;
0<=--c;
)b.push(c);
return b
}),gt:ga(function(b,c,d){
for(d=0>d?d+c:d;
++d<c;
)b.push(d);
return b
})
}
};
lb=T.compareDocumentPosition?function(b,c){
return b===c?(wa=!0,0):(!b.compareDocumentPosition||!c.compareDocumentPosition?b.compareDocumentPosition:b.compareDocumentPosition(c)&4)?-1:1
}:function(b,c){
if(b===c)return wa=
!0,0;
if(b.sourceIndex&&c.sourceIndex)return b.sourceIndex-c.sourceIndex;
var d,e,g=[],f=[];
d=b.parentNode;
e=c.parentNode;
var m=d;
if(d===e)return La(b,c);
if(!d)return-1;
if(!e)return 1;
for(;
m;
)g.unshift(m),m=m.parentNode;
for(m=e;
m;
)f.unshift(m),m=m.parentNode;
d=g.length;
e=f.length;
for(m=0;
m<d&&m<e;
m++)if(g[m]!==f[m])return La(g[m],f[m]);
return m===d?La(b,f[m],-1):La(g[m],c,1)
};
[0,0].sort(lb);
Xb=!wa;
F.uniqueSort=function(b){
var c,d=1;
wa=Xb;
b.sort(lb);
if(wa)for(;
c=b[d];
d++)c===b[d-1]&&b.splice(d--,1);

return b
};
F.error=function(b){
throw Error("Syntax error, unrecognized expression: "+b);

};
jb=F.compile=function(b,c){
var d,e=[],g=[],f=Zb[G][b];
if(!f){
c||(c=Na(b));
for(d=c.length;
d--;
)f=hb(c[d]),f[G]?e.push(f):g.push(f);
var m=0<e.length,j=0<g.length,l=function(b,c,d,f,y){
var t,q,x=[],p=0,u="0",r=b&&[],n=null!=y,s=Pa,M=b||j&&J.find.TAG("*",y&&c.parentNode||c),C=va+=null==s?1:Math.E;
for(n&&(Pa=c!==U&&c,db=l.el);
null!=(y=M[u]);
u++){
if(j&&y){
for(t=0;
q=g[t];
t++)if(q(y,c,d)){
f.push(y);
break
}n&&(va=C,db=
++l.el)
}m&&((y=!q&&y)&&p--,b&&r.push(y))
}p+=u;
if(m&&u!==p){
for(t=0;
q=e[t];
t++)q(r,x,c,d);
if(b){
if(0<p)for(;
u--;
)!r[u]&&!x[u]&&(x[u]=Zc.call(f));
x=Oa(x)
}na.apply(f,x);
n&&!b&&0<x.length&&1<p+e.length&&F.uniqueSort(f)
}return n&&(va=C,Pa=s),r
};
d=(l.el=0,m?V(l):l);
f=Zb(b,d)
}return f
};
if(U.querySelectorAll){
var ac,gd=cb,hd=/'|\\/g,id=/\=[\x20\t\r\n\f]*([^'"\]]*)[\x20\t\r\n\f]*\]/g,W=[":focus"],Ra=[":active",":focus"],Sa=T.matchesSelector||T.mozMatchesSelector||T.webkitMatchesSelector||T.oMatchesSelector||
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
cb=function(b,c,d,e,g){
if(!e&&!g&&(!W||!W.test(b))){
var f,m,j=!0,l=G;
m=c;
f=9===c.nodeType&&b;
if(1===c.nodeType&&"object"!==c.nodeName.toLowerCase()){
f=Na(b);
(j=c.getAttribute("id"))?l=j.replace(hd,"\\$&"):c.setAttribute("id",l);
l="[id='"+l+"'] ";
for(m=f.length;
m--;
)f[m]=l+f[m].join("");
m=ib.test(b)&&c.parentNode||c;
f=f.join(",")
}if(f)try{
return na.apply(d,oa.call(m.querySelectorAll(f),0)),d
}catch(q){

}finally{
j||c.removeAttribute("id")
}
}return gd(b,c,d,e,g)
};
Sa&&
(aa(function(b){
ac=Sa.call(b,"div");
try{
Sa.call(b,"[test!='']:sizzle"),Ra.push("!=",nb)
}catch(c){

}
}),Ra=RegExp(Ra.join("|")),F.matchesSelector=function(b,c){
c=c.replace(id,"='$1']");
if(!Ja(b)&&!Ra.test(c)&&(!W||!W.test(c)))try{
var d=Sa.call(b,c);
if(d||ac||b.document&&11!==b.document.nodeType)return d
}catch(e){

}return 0<F(c,null,null,[b]).length
})
}J.pseudos.nth=J.pseudos.eq;
J.filters=Wb.prototype=J.pseudos;
J.setFilters=new Wb;
F.attr=g.attr;
g.find=F;
g.expr=F.selectors;
g.expr[":"]=g.expr.pseudos;
g.unique=
F.uniqueSort;
g.text=F.getText;
g.isXMLDoc=F.isXML;
g.contains=F.contains;
var jd=/Until$/,kd=/^(?:parents|prev(?:Until|All))/,tc=/^.[^:#\[\.,]*$/,bc=g.expr.match.needsContext,ld={
children:!0,contents:!0,next:!0,prev:!0
};
g.fn.extend({
find:function(b){
var c,d,e,f,m,j,l=this;
if("string"!=typeof b)return g(b).filter(function(){
c=0;
for(d=l.length;
c<d;
c++)if(g.contains(l[c],this))return!0
});
j=this.pushStack("","find",b);
c=0;
for(d=this.length;
c<d;
c++)if(e=j.length,g.find(b,this[c],j),0<c)for(f=e;
f<j.length;
f++)for(m=
0;
m<e;
m++)if(j[m]===j[f]){
j.splice(f--,1);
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
return this.pushStack(p(this,b,!1),"not",b)
},filter:function(b){
return this.pushStack(p(this,b,!0),"filter",b)
},is:function(b){
return!!b&&("string"==typeof b?bc.test(b)?0<=g(b,this.context).index(this[0]):0<g.filter(b,this).length:0<this.filter(b).length)
},closest:function(b,c){
for(var d,e=0,f=this.length,
m=[],j=bc.test(b)||"string"!=typeof b?g(b,c||this.context):0;
e<f;
e++)for(d=this[e];
d&&d.ownerDocument&&d!==c&&11!==d.nodeType;
){
if(j?-1<j.index(d):g.find.matchesSelector(d,b)){
m.push(d);
break
}d=d.parentNode
}return m=1<m.length?g.unique(m):m,this.pushStack(m,"closest",b)
},index:function(b){
return b?"string"==typeof b?g.inArray(this[0],g(b)):g.inArray(b.jquery?b[0]:b,this):this[0]&&this[0].parentNode?this.prevAll().length:-1
},add:function(b,c){
var d="string"==typeof b?g(b,c):g.makeArray(b&&b.nodeType?
[b]:b),e=g.merge(this.get(),d);
return this.pushStack(l(d[0])||l(e[0])?e:g.unique(e))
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
return n(b,"nextSibling")
},prev:function(b){
return n(b,"previousSibling")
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
var f=g.map(this,c,d);
return jd.test(b)||
(e=d),e&&"string"==typeof e&&(f=g.filter(e,f)),f=1<this.length&&!ld[b]?g.unique(f):f,1<this.length&&kd.test(b)&&(f=f.reverse()),this.pushStack(f,b,X.call(arguments).join(","))
}
});
g.extend({
filter:function(b,c,d){
return d&&(b=":not("+b+")"),1===c.length?g.find.matchesSelector(c[0],b)?[c[0]]:[]:g.find.matches(b,c)
},dir:function(b,d,e){
var f=[];
for(b=b[d];
b&&9!==b.nodeType&&(e===c||1!==b.nodeType||!g(b).is(e));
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
var ub="abbr|article|aside|audio|bdi|canvas|data|datalist|details|figcaption|figure|footer|header|hgroup|mark|meter|nav|output|progress|section|summary|time|video",md=/ jQuery\d+="(?:null|\d+)"/g,ob=/^\s+/,cc=/<(?!area|br|col|embed|hr|img|input|link|meta|param)(([\w:]+)[^>]*)\/>/gi,dc=/<([\w:]+)/,nd=/<tbody/i,od=/<|&#?\w+;
/,pd=/<(?:script|style|link)/i,qd=/<(?:script|object|embed|option|style)/i,pb=RegExp("<(?:"+ub+")[\\s/>]","i"),vb=/^(?:checkbox|radio)$/,
ec=/checked\s*(?:[^=]|=\s*.checked.)/i,rd=/\/(java|ecma)script/i,sd=/^\s*<!(?:\[CDATA\[|\-\-)|[\]\-]{
2
}>\s*$/g,S={
option:[1,"<select multiple='multiple'>","</select>"],legend:[1,"<fieldset>","</fieldset>"],thead:[1,"<table>","</table>"],tr:[2,"<table><tbody>","</tbody></table>"],td:[3,"<table><tbody><tr>","</tr></tbody></table>"],col:[2,"<table><tbody></tbody><colgroup>","</colgroup></table>"],area:[1,"<map>","</map>"],_default:[0,"",""]
},fc=r(z),qb=fc.appendChild(z.createElement("div"));
S.optgroup=
S.option;
S.tbody=S.tfoot=S.colgroup=S.caption=S.thead;
S.th=S.td;
g.support.htmlSerialize||(S._default=[1,"X<div>","</div>"]);
g.fn.extend({
text:function(b){
return g.access(this,function(b){
return b===c?g.text(this):this.empty().append((this[0]&&this[0].ownerDocument||z).createTextNode(b))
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

},e=0,f=this.length;
if(b===c)return 1===d.nodeType?d.innerHTML.replace(md,""):c;
if("string"==typeof b&&!pd.test(b)&&(g.support.htmlSerialize||!pb.test(b))&&(g.support.leadingWhitespace||!ob.test(b))&&
!S[(dc.exec(b)||["",""])[1].toLowerCase()]){
b=b.replace(cc,"<$1></$2>");
try{
for(;
e<f;
e++)d=this[e]||{

},1===d.nodeType&&(g.cleanData(d.getElementsByTagName("*")),d.innerHTML=b);
d=0
}catch(m){

}
}d&&this.empty().append(b)
},null,b,arguments.length)
},replaceWith:function(b){
return l(this[0])?this.length?this.pushStack(g(g.isFunction(b)?b():b),"replaceWith",b):this:g.isFunction(b)?this.each(function(c){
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
var f,m,j,l=0,q=b[0],p=[],u=this.length;
if(!g.support.checkClone&&1<u&&"string"==typeof q&&ec.test(q))return this.each(function(){
g(this).domManip(b,d,e)
});
if(g.isFunction(q))return this.each(function(f){
var m=g(this);
b[0]=q.call(this,f,d?m.html():c);
m.domManip(b,d,e)
});
if(this[0]){
f=g.buildFragment(b,this,p);
j=f.fragment;

m=j.firstChild;
1===j.childNodes.length&&(j=m);
if(m){
d=d&&g.nodeName(m,"tr");
for(f=f.cacheable||u-1;
l<u;
l++)e.call(d&&g.nodeName(this[l],"table")?this[l].getElementsByTagName("tbody")[0]||this[l].appendChild(this[l].ownerDocument.createElement("tbody")):this[l],l===f?j:g.clone(j,!0,!0))
}j=m=null;
p.length&&g.each(p,function(b,c){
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
var f,m,j,l=b[0];
return d=d||z,d=!d.nodeType&&d[0]||d,d=d.ownerDocument||d,1===b.length&&"string"==typeof l&&512>l.length&&d===z&&"<"===l.charAt(0)&&!qd.test(l)&&(g.support.checkClone||!ec.test(l))&&(g.support.html5Clone||!pb.test(l))&&(m=!0,f=g.fragments[l],j=f!==c),f||(f=d.createDocumentFragment(),g.clean(b,d,f,e),m&&(g.fragments[l]=j&&f)),{
fragment:f,cacheable:m
}
};
g.fragments={

};
g.each({
appendTo:"append",
prependTo:"prepend",insertBefore:"before",insertAfter:"after",replaceAll:"replaceWith"
},function(b,c){
g.fn[b]=function(d){
var e,f=0,m=[];
d=g(d);
var j=d.length;
e=1===this.length&&this[0].parentNode;
if((null==e||e&&11===e.nodeType&&1===e.childNodes.length)&&1===j)return d[c](this[0]),this;
for(;
f<j;
f++)e=(0<f?this.clone(!0):this).get(),g(d[f])[c](e),m=m.concat(e);
return this.pushStack(m,b,d.selector)
}
});
g.extend({
clone:function(b,c,d){
var e,f,j,l;
g.support.html5Clone||g.isXMLDoc(b)||!pb.test("<"+b.nodeName+
">")?l=b.cloneNode(!0):(qb.innerHTML=b.outerHTML,qb.removeChild(l=qb.firstChild));
if((!g.support.noCloneEvent||!g.support.noCloneChecked)&&(1===b.nodeType||11===b.nodeType)&&!g.isXMLDoc(b)){
m(b,l);
e=q(b);
f=q(l);
for(j=0;
e[j];
++j)f[j]&&m(e[j],f[j])
}if(c&&(s(b,l),d)){
e=q(b);
f=q(l);
for(j=0;
e[j];
++j)s(e[j],f[j])
}return l
},clean:function(b,c,d,e){
var f,m,j,l,q,p,n,s=c===z&&fc,C=[];
if(!c||"undefined"==typeof c.createDocumentFragment)c=z;
for(f=0;
null!=(j=b[f]);
f++)if("number"==typeof j&&(j+=""),j){
if("string"==
typeof j)if(od.test(j)){
s=s||r(c);
p=c.createElement("div");
s.appendChild(p);
j=j.replace(cc,"<$1></$2>");
m=(dc.exec(j)||["",""])[1].toLowerCase();
l=S[m]||S._default;
q=l[0];
for(p.innerHTML=l[1]+j+l[2];
q--;
)p=p.lastChild;
if(!g.support.tbody){
q=nd.test(j);
l="table"===m&&!q?p.firstChild&&p.firstChild.childNodes:"<table>"===l[1]&&!q?p.childNodes:[];
for(m=l.length-1;
0<=m;
--m)g.nodeName(l[m],"tbody")&&!l[m].childNodes.length&&l[m].parentNode.removeChild(l[m])
}!g.support.leadingWhitespace&&ob.test(j)&&p.insertBefore(c.createTextNode(ob.exec(j)[0]),
p.firstChild);
j=p.childNodes;
p.parentNode.removeChild(p)
}else j=c.createTextNode(j);
j.nodeType?C.push(j):g.merge(C,j)
}p&&(j=p=s=null);
if(!g.support.appendChecked)for(f=0;
null!=(j=C[f]);
f++)g.nodeName(j,"input")?u(j):"undefined"!=typeof j.getElementsByTagName&&g.grep(j.getElementsByTagName("input"),u);
if(d){
b=function(b){
if(!b.type||rd.test(b.type))return e?e.push(b.parentNode?b.parentNode.removeChild(b):b):d.appendChild(b)
};
for(f=0;
null!=(j=C[f]);
f++)if(!g.nodeName(j,"script")||!b(j))d.appendChild(j),
"undefined"!=typeof j.getElementsByTagName&&(n=g.grep(g.merge([],j.getElementsByTagName("script")),b),C.splice.apply(C,[f+1,0].concat(n)),f+=n.length)
}return C
},cleanData:function(b,c){
for(var d,e,f,m,j=0,l=g.expando,q=g.cache,p=g.support.deleteExpando,u=g.event.special;
null!=(f=b[j]);
j++)if(c||g.acceptData(f))if(d=(e=f[l])&&q[e]){
if(d.events)for(m in d.events)u[m]?g.event.remove(f,m):g.removeEvent(f,m,d.handle);
q[e]&&(delete q[e],p?delete f[l]:f.removeAttribute?f.removeAttribute(l):f[l]=null,g.deletedIds.push(e))
}
}
});

var Ta,ba;
g.uaMatch=function(b){
b=b.toLowerCase();
b=/(chrome)[ \/]([\w.]+)/.exec(b)||/(webkit)[ \/]([\w.]+)/.exec(b)||/(opera)(?:.*version|)[ \/]([\w.]+)/.exec(b)||/(msie) ([\w.]+)/.exec(b)||0>b.indexOf("compatible")&&/(mozilla)(?:.*? rv:([\w.]+)|)/.exec(b)||[];
return{
browser:b[1]||"",version:b[2]||"0"
}
};
Ta=g.uaMatch(yc.userAgent);
ba={

};
Ta.browser&&(ba[Ta.browser]=!0,ba.version=Ta.version);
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
var c=b(z);
return b
};
var O,ka,la,rb=/alpha\([^)]*\)/i,td=/opacity=([^)]*)/,ud=/^(top|right|bottom|left)$/,vd=/^(none|table(?!-c[ea]).+)/,gc=/^margin/,uc=RegExp("^("+Da+")(.*)$","i"),xa=RegExp("^("+Da+")(?!px)[a-z%]+$","i"),wd=RegExp("^([-+])=("+Da+")","i"),Wa={

},xd={
position:"absolute",
visibility:"hidden",display:"block"
},hc={
letterSpacing:0,fontWeight:400
},ca=["Top","Right","Bottom","Left"],wb=["Webkit","O","Moz","ms"],yd=g.fn.toggle;
g.fn.extend({
css:function(b,d){
return g.access(this,function(b,d,e){
return e!==c?g.style(b,d,e):g.css(b,d)
},b,d,1<arguments.length)
},show:function(){
return B(this,!0)
},hide:function(){
return B(this)
},toggle:function(b,c){
var d="boolean"==typeof b;
return g.isFunction(b)&&g.isFunction(c)?yd.apply(this,arguments):this.each(function(){
(d?b:E(this))?g(this).show():
g(this).hide()
})
}
});
g.extend({
cssHooks:{
opacity:{
get:function(b,c){
if(c){
var d=O(b,"opacity");
return""===d?"1":d
}
}
}
},cssNumber:{
fillOpacity:!0,fontWeight:!0,lineHeight:!0,opacity:!0,orphans:!0,widows:!0,zIndex:!0,zoom:!0
},cssProps:{
"float":g.support.cssFloat?"cssFloat":"styleFloat"
},style:function(b,d,e,f){
if(b&&!(3===b.nodeType||8===b.nodeType||!b.style)){
var m,j,l,q=g.camelCase(d),p=b.style;
d=g.cssProps[q]||(g.cssProps[q]=C(p,q));
l=g.cssHooks[d]||g.cssHooks[q];
if(e===c)return l&&"get"in l&&(m=l.get(b,
!1,f))!==c?m:p[d];
j=typeof e;
"string"===j&&(m=wd.exec(e))&&(e=(m[1]+1)*m[2]+parseFloat(g.css(b,d)),j="number");
if(!(null==e||"number"===j&&isNaN(e)))if("number"===j&&!g.cssNumber[q]&&(e+="px"),!l||!("set"in l)||(e=l.set(b,e,f))!==c)try{
p[d]=e
}catch(u){

}
}
},css:function(b,d,e,f){
var m,j,l,q=g.camelCase(d);
return d=g.cssProps[q]||(g.cssProps[q]=C(b.style,q)),l=g.cssHooks[d]||g.cssHooks[q],l&&"get"in l&&(m=l.get(b,!0,f)),m===c&&(m=O(b,d)),"normal"===m&&d in hc&&(m=hc[d]),e||f!==c?(j=parseFloat(m),e||
g.isNumeric(j)?j||0:m):m
},swap:function(b,c,d){
var e,f={

};
for(e in c)f[e]=b.style[e],b.style[e]=c[e];
d=d.call(b);
for(e in c)b.style[e]=f[e];
return d
}
});
b.getComputedStyle?O=function(c,d){
var e,f,m,j,l=b.getComputedStyle(c,null),q=c.style;
return l&&(e=l[d],""===e&&!g.contains(c.ownerDocument,c)&&(e=g.style(c,d)),xa.test(e)&&gc.test(d)&&(f=q.width,m=q.minWidth,j=q.maxWidth,q.minWidth=q.maxWidth=q.width=e,e=l.width,q.width=f,q.minWidth=m,q.maxWidth=j)),e
}:z.documentElement.currentStyle&&(O=function(b,
c){
var d,e,f=b.currentStyle&&b.currentStyle[c],g=b.style;
return null==f&&g&&g[c]&&(f=g[c]),xa.test(f)&&!ud.test(c)&&(d=g.left,e=b.runtimeStyle&&b.runtimeStyle.left,e&&(b.runtimeStyle.left=b.currentStyle.left),g.left="fontSize"===c?"1em":f,f=g.pixelLeft+"px",g.left=d,e&&(b.runtimeStyle.left=e)),""===f?"auto":f
});
g.each(["height","width"],function(b,c){
g.cssHooks[c]={
get:function(b,d,e){
if(d)return 0===b.offsetWidth&&vd.test(O(b,"display"))?g.swap(b,xd,function(){
return D(b,c,e)
}):D(b,c,e)
},set:function(b,
d,e){
return A(b,d,e?ja(b,c,e,g.support.boxSizing&&"border-box"===g.css(b,"boxSizing")):0)
}
}
});
g.support.opacity||(g.cssHooks.opacity={
get:function(b,c){
return td.test((c&&b.currentStyle?b.currentStyle.filter:b.style.filter)||"")?0.01*parseFloat(RegExp.$1)+"":c?"1":""
},set:function(b,c){
var d=b.style,e=b.currentStyle,f=g.isNumeric(c)?"alpha(opacity="+100*c+")":"",m=e&&e.filter||d.filter||"";
d.zoom=1;
if(!(1<=c&&""===g.trim(m.replace(rb,""))&&d.removeAttribute&&(d.removeAttribute("filter"),e&&!e.filter)))d.filter=
rb.test(m)?m.replace(rb,f):m+" "+f
}
});
g(function(){
g.support.reliableMarginRight||(g.cssHooks.marginRight={
get:function(b,c){
return g.swap(b,{
display:"inline-block"
},function(){
if(c)return O(b,"marginRight")
})
}
});
!g.support.pixelPosition&&g.fn.position&&g.each(["top","left"],function(b,c){
g.cssHooks[c]={
get:function(b,d){
if(d){
var e=O(b,c);
return xa.test(e)?g(b).position()[c]+"px":e
}
}
}
})
});
g.expr&&g.expr.filters&&(g.expr.filters.hidden=function(b){
return 0===b.offsetWidth&&0===b.offsetHeight||!g.support.reliableHiddenOffsets&&
"none"===(b.style&&b.style.display||O(b,"display"))
},g.expr.filters.visible=function(b){
return!g.expr.filters.hidden(b)
});
g.each({
margin:"",padding:"",border:"Width"
},function(b,c){
g.cssHooks[b+c]={
expand:function(d){
var e="string"==typeof d?d.split(" "):[d],f={

};
for(d=0;
4>d;
d++)f[b+ca[d]+c]=e[d]||e[d-2]||e[0];
return f
}
};
gc.test(b)||(g.cssHooks[b+c].set=A)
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
var e,f=[],m=function(b,c){
c=g.isFunction(c)?c():null==c?"":c;
f[f.length]=encodeURIComponent(b)+"="+encodeURIComponent(c)
};
d===c&&(d=g.ajaxSettings&&g.ajaxSettings.traditional);
if(g.isArray(b)||b.jquery&&!g.isPlainObject(b))g.each(b,function(){
m(this.name,this.value)
});
else for(e in b)K(e,b[e],d,m);
return f.join("&").replace(zd,"+")
};
var pa,ia,Cd=/#.*$/,Dd=/^(.*?):[ \t]*([^\r\n]*)\r?$/mg,Ed=/^(?:GET|HEAD)$/,Fd=/^\/\//,jc=/\?/,Gd=/<script\b[^<]*(?:(?!<\/script>)<[^<]*)*<\/script>/gi,
Hd=/([?&])_=[^&]*/,kc=/^([\w\+\.\-]+:)(?:\/\/([^\/?#:]*)(?::(\d+)|)|)/,lc=g.fn.load,Xa={

},mc={

},nc=["*/"]+["*"];
try{
ia=xc.href
}catch(Qd){
ia=z.createElement("a"),ia.href="",ia=ia.href
}pa=kc.exec(ia.toLowerCase())||[];
g.fn.load=function(b,d,e){
if("string"!=typeof b&&lc)return lc.apply(this,arguments);
if(!this.length)return this;
var f,m,j,l=this,q=b.indexOf(" ");
return 0<=q&&(f=b.slice(q,b.length),b=b.slice(0,q)),g.isFunction(d)?(e=d,d=c):d&&"object"==typeof d&&(m="POST"),g.ajax({
url:b,type:m,dataType:"html",
data:d,complete:function(b,c){
e&&l.each(e,j||[b.responseText,c,b])
}
}).done(function(b){
j=arguments;
l.html(f?g("<div>").append(b.replace(Gd,"")).find(f):b)
}),this
};
g.each("ajaxStart ajaxStop ajaxComplete ajaxError ajaxSuccess ajaxSend".split(" "),function(b,c){
g.fn[c]=function(b){
return this.on(c,b)
}
});
g.each(["get","post"],function(b,d){
g[d]=function(b,e,f,m){
return g.isFunction(e)&&(m=m||f,f=e,e=c),g.ajax({
type:d,url:b,data:e,success:f,dataType:m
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
return c?ra(b,g.ajaxSettings):(c=b,b=g.ajaxSettings),ra(b,c),b
},ajaxSettings:{
url:ia,isLocal:/^(?:about|app|app\-storage|.+\-extension|file|res|widget):$/.test(pa[1]),global:!0,type:"GET",contentType:"application/x-www-form-urlencoded;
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
},ajaxPrefilter:ya(Xa),ajaxTransport:ya(mc),ajax:function(b,d){
function e(b,d,j,p){
var y,r,t,x,M,z=d;
if(2!==F){
F=2;
q&&clearTimeout(q);
l=c;
m=p||"";
H.readyState=0<b?4:0;
if(j){
x=n;
p=H;
var R,D,Y,I,J=x.contents,K=x.dataTypes,N=x.responseFields;
for(D in N)D in j&&(p[N[D]]=j[D]);
for(;
"*"===K[0];
)K.shift(),
R===c&&(R=x.mimeType||p.getResponseHeader("content-type"));
if(R)for(D in J)if(J[D]&&J[D].test(R)){
K.unshift(D);
break
}if(K[0]in j)Y=K[0];
else{
for(D in j){
if(!K[0]||x.converters[D+" "+K[0]]){
Y=D;
break
}I||(I=D)
}Y=Y||I
}x=j=Y?(Y!==K[0]&&K.unshift(Y),j[Y]):void 0
}if(200<=b&&300>b||304===b)if(n.ifModified&&(M=H.getResponseHeader("Last-Modified"),M&&(g.lastModified[f]=M),M=H.getResponseHeader("Etag"),M&&(g.etag[f]=M)),304===b)z="notmodified",y=!0;
else{
var G;
a:{
y=n;
r=x;
var L,z=y.dataTypes.slice();
j=z[0];
R=
{

};
D=0;
y.dataFilter&&(r=y.dataFilter(r,y.dataType));
if(z[1])for(G in y.converters)R[G.toLowerCase()]=y.converters[G];
for(;
t=z[++D];
)if("*"!==t){
if("*"!==j&&j!==t){
G=R[j+" "+t]||R["* "+t];
if(!G)for(L in R)if(M=L.split(" "),M[1]===t&&(G=R[j+" "+M[0]]||R["* "+M[0]])){
!0===G?G=R[L]:!0!==R[L]&&(t=M[0],z.splice(D--,0,t));
break
}if(!0!==G)if(G&&y["throws"])r=G(r);
else try{
r=G(r)
}catch(O){
G={
state:"parsererror",error:G?O:"No conversion from "+j+" to "+t
};
break a
}
}j=t
}G={
state:"success",data:r
}
}y=G;
z=y.state;

r=y.data;
t=y.error;
y=!t
}else if(t=z,!z||b)z="error",0>b&&(b=0);
H.status=b;
H.statusText=(d||z)+"";
y?E.resolveWith(s,[r,z,H]):E.rejectWith(s,[H,z,t]);
H.statusCode(B);
B=c;
u&&C.trigger("ajax"+(y?"Success":"Error"),[H,n,y?r:t]);
A.fireWith(s,[H,z]);
u&&(C.trigger("ajaxComplete",[H,n]),--g.active||g.event.trigger("ajaxStop"))
}
}"object"==typeof b&&(d=b,b=c);
d=d||{

};
var f,m,j,l,q,p,u,r,n=g.ajaxSetup({

},d),s=n.context||n,C=s!==n&&(s.nodeType||s instanceof g)?g(s):g.event,E=g.Deferred(),A=g.Callbacks("once memory"),
B=n.statusCode||{

},z={

},D={

},F=0,I="canceled",H={
readyState:0,setRequestHeader:function(b,c){
if(!F){
var d=b.toLowerCase();
b=D[d]=D[d]||b;
z[b]=c
}return this
},getAllResponseHeaders:function(){
return 2===F?m:null
},getResponseHeader:function(b){
var d;
if(2===F){
if(!j)for(j={

};
d=Dd.exec(m);
)j[d[1].toLowerCase()]=d[2];
d=j[b.toLowerCase()]
}return d===c?null:d
},overrideMimeType:function(b){
return F||(n.mimeType=b),this
},abort:function(b){
return b=b||I,l&&l.abort(b),e(0,b),this
}
};
E.promise(H);
H.success=H.done;

H.error=H.fail;
H.complete=A.add;
H.statusCode=function(b){
if(b){
var c;
if(2>F)for(c in b)B[c]=[B[c],b[c]];
else c=b[H.status],H.always(c)
}return this
};
n.url=((b||n.url)+"").replace(Cd,"").replace(Fd,pa[1]+"//");
n.dataTypes=g.trim(n.dataType||"*").toLowerCase().split(da);
null==n.crossDomain&&(p=kc.exec(n.url.toLowerCase())||!1,n.crossDomain=p&&p.join(":")+(p[3]?"":"http:"===p[1]?80:443)!==pa.join(":")+(pa[3]?"":"http:"===pa[1]?80:443));
n.data&&n.processData&&"string"!=typeof n.data&&(n.data=g.param(n.data,
n.traditional));
ma(Xa,n,d,H);
if(2===F)return H;
u=n.global;
n.type=n.type.toUpperCase();
n.hasContent=!Ed.test(n.type);
u&&0===g.active++&&g.event.trigger("ajaxStart");
if(!n.hasContent&&(n.data&&(n.url+=(jc.test(n.url)?"&":"?")+n.data,delete n.data),f=n.url,!1===n.cache)){
p=g.now();
var J=n.url.replace(Hd,"$1_="+p);
n.url=J+(J===n.url?(jc.test(n.url)?"&":"?")+"_="+p:"")
}(n.data&&n.hasContent&&!1!==n.contentType||d.contentType)&&H.setRequestHeader("Content-Type",n.contentType);
n.ifModified&&(f=f||n.url,
g.lastModified[f]&&H.setRequestHeader("If-Modified-Since",g.lastModified[f]),g.etag[f]&&H.setRequestHeader("If-None-Match",g.etag[f]));
H.setRequestHeader("Accept",n.dataTypes[0]&&n.accepts[n.dataTypes[0]]?n.accepts[n.dataTypes[0]]+("*"!==n.dataTypes[0]?", "+nc+";
 q=0.01":""):n.accepts["*"]);
for(r in n.headers)H.setRequestHeader(r,n.headers[r]);
if(!n.beforeSend||!1!==n.beforeSend.call(s,H,n)&&2!==F){
I="abort";
for(r in{
success:1,error:1,complete:1
})H[r](n[r]);
if(l=ma(mc,n,d,H)){
H.readyState=1;
u&&C.trigger("ajaxSend",
[H,n]);
n.async&&0<n.timeout&&(q=setTimeout(function(){
H.abort("timeout")
},n.timeout));
try{
F=1,l.send(z,e)
}catch(K){
if(2>F)e(-1,K);
else throw K;

}
}else e(-1,"No Transport");
return H
}return H.abort()
},active:0,lastModified:{

},etag:{

}
});
var oc=[],Id=/\?/,Ua=/(=)\?(?=&|$)|\?\?/,Jd=g.now();
g.ajaxSetup({
jsonp:"callback",jsonpCallback:function(){
var b=oc.pop()||g.expando+"_"+Jd++;
return this[b]=!0,b
}
});
g.ajaxPrefilter("json jsonp",function(d,e,f){
var m,j,l,q=d.data,p=d.url,n=!1!==d.jsonp,u=n&&Ua.test(p),
r=n&&!u&&"string"==typeof q&&!(d.contentType||"").indexOf("application/x-www-form-urlencoded")&&Ua.test(q);
if("jsonp"===d.dataTypes[0]||u||r)return m=d.jsonpCallback=g.isFunction(d.jsonpCallback)?d.jsonpCallback():d.jsonpCallback,j=b[m],u?d.url=p.replace(Ua,"$1"+m):r?d.data=q.replace(Ua,"$1"+m):n&&(d.url+=(Id.test(p)?"&":"?")+d.jsonp+"="+m),d.converters["script json"]=function(){
return l||g.error(m+" was not called"),l[0]
},d.dataTypes[0]="json",b[m]=function(){
l=arguments
},f.always(function(){
b[m]=
j;
d[m]&&(d.jsonpCallback=e.jsonpCallback,oc.push(m));
l&&g.isFunction(j)&&j(l[0]);
l=j=c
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
z.head||z.getElementsByTagName("head")[0]||z.documentElement;
return{
send:function(f,g){
d=z.createElement("script");
d.async="async";
b.scriptCharset&&(d.charset=b.scriptCharset);
d.src=b.url;
d.onload=d.onreadystatechange=function(b,f){
if(f||!d.readyState||/loaded|complete/.test(d.readyState))d.onload=d.onreadystatechange=null,e&&d.parentNode&&e.removeChild(d),d=c,f||g(200,"success")
};
e.insertBefore(d,e.firstChild)
},abort:function(){
d&&d.onload(0,1)
}
}
}
});
var qa,sb=b.ActiveXObject?function(){
for(var b in qa)qa[b](0,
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
var tb=g.ajaxSettings.xhr();
g.extend(g.support,{
ajax:!!tb,cors:!!tb&&"withCredentials"in tb
});
g.support.ajax&&g.ajaxTransport(function(d){
if(!d.crossDomain||g.support.cors){
var e;
return{
send:function(f,m){
var j,l,q=d.xhr();
d.username?q.open(d.type,d.url,d.async,d.username,d.password):q.open(d.type,d.url,d.async);
if(d.xhrFields)for(l in d.xhrFields)q[l]=
d.xhrFields[l];
d.mimeType&&q.overrideMimeType&&q.overrideMimeType(d.mimeType);
!d.crossDomain&&!f["X-Requested-With"]&&(f["X-Requested-With"]="XMLHttpRequest");
try{
for(l in f)q.setRequestHeader(l,f[l])
}catch(p){

}q.send(d.hasContent&&d.data||null);
e=function(b,f){
var l,p,n,u,r;
try{
if(e&&(f||4===q.readyState))if(e=c,j&&(q.onreadystatechange=g.noop,sb&&delete qa[j]),f)4!==q.readyState&&q.abort();
else{
l=q.status;
n=q.getAllResponseHeaders();
u={

};
(r=q.responseXML)&&r.documentElement&&(u.xml=r);
try{
u.text=
q.responseText
}catch(s){

}try{
p=q.statusText
}catch(C){
p=""
}!l&&d.isLocal&&!d.crossDomain?l=u.text?200:404:1223===l&&(l=204)
}
}catch(x){
f||m(-1,x)
}u&&m(l,p,u,n)
};
d.async?4===q.readyState?setTimeout(e,0):(j=++Kd,sb&&(qa||(qa={

},g(b).unload(sb)),qa[j]=e),q.onreadystatechange=e):e()
},abort:function(){
e&&e(0,1)
}
}
}
});
var za,Va,Ld=/^(?:toggle|show|hide)$/,Md=RegExp("^(?:([-+])=|)("+Da+")([a-z%]*)$","i"),Nd=/queueHooks$/,Aa=[function(b,c,d){
var e,f,m,j,l,q,p=this,n=b.style,u={

},r=[],s=b.nodeType&&E(b);
d.queue||
(l=g._queueHooks(b,"fx"),null==l.unqueued&&(l.unqueued=0,q=l.empty.fire,l.empty.fire=function(){
l.unqueued||q()
}),l.unqueued++,p.always(function(){
p.always(function(){
l.unqueued--;
g.queue(b,"fx").length||l.empty.fire()
})
}));
1===b.nodeType&&("height"in c||"width"in c)&&(d.overflow=[n.overflow,n.overflowX,n.overflowY],"inline"===g.css(b,"display")&&"none"===g.css(b,"float")&&(!g.support.inlineBlockNeedsLayout||"inline"===N(b.nodeName)?n.display="inline-block":n.zoom=1));
d.overflow&&(n.overflow="hidden",
g.support.shrinkWrapBlocks||p.done(function(){
n.overflow=d.overflow[0];
n.overflowX=d.overflow[1];
n.overflowY=d.overflow[2]
}));
for(e in c)f=c[e],Ld.exec(f)&&(delete c[e],f!==(s?"hide":"show")&&r.push(e));
if(f=r.length){
m=g._data(b,"fxshow")||g._data(b,"fxshow",{

});
s?g(b).show():p.done(function(){
g(b).hide()
});
p.done(function(){
var c;
g.removeData(b,"fxshow",!0);
for(c in u)g.style(b,c,u[c])
});
for(e=0;
e<f;
e++)c=r[e],j=p.createTween(c,s?m[c]:0),u[c]=m[c]||g.style(b,c),c in m||(m[c]=j.start,s&&(j.end=j.start,
j.start="width"===c||"height"===c?1:0))
}
}],sa={
"*":[function(b,c){
var d,e,f=this.createTween(b,c),m=Md.exec(c),j=f.cur(),l=+j||0,q=1,p=20;
if(m){
d=+m[2];
e=m[3]||(g.cssNumber[b]?"":"px");
if("px"!==e&&l){
l=g.css(f.elem,b,!0)||d||1;
do q=q||".5",l/=q,g.style(f.elem,b,l+e);
while(q!==(q=f.cur()/j)&&1!==q&&--p)
}f.unit=e;
f.start=l;
f.end=m[1]?l+(m[1]+1)*d:d
}return f
}]
};
g.Animation=g.extend(zb,{
tweener:function(b,c){
g.isFunction(b)?(c=b,b=["*"]):b=b.split(" ");
for(var d,e=0,f=b.length;
e<f;
e++)d=b[e],sa[d]=sa[d]||
[],sa[d].unshift(c)
},prefilter:function(b,c){
c?Aa.unshift(b):Aa.push(b)
}
});
g.Tween=P;
P.prototype={
constructor:P,init:function(b,c,d,e,f,m){
this.elem=b;
this.prop=d;
this.easing=f||"swing";
this.options=c;
this.start=this.now=this.cur();
this.end=e;
this.unit=m||(g.cssNumber[d]?"":"px")
},cur:function(){
var b=P.propHooks[this.prop];
return b&&b.get?b.get(this):P.propHooks._default.get(this)
},run:function(b){
var c,d=P.propHooks[this.prop];
return this.options.duration?this.pos=c=g.easing[this.easing](b,this.options.duration*
b,0,1,this.options.duration):this.pos=c=b,this.now=(this.end-this.start)*c+this.start,this.options.step&&this.options.step.call(this.elem,this.now,this),d&&d.set?d.set(this):P.propHooks._default.set(this),this
}
};
P.prototype.init.prototype=P.prototype;
P.propHooks={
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
P.propHooks.scrollTop=P.propHooks.scrollLeft={
set:function(b){
b.elem.nodeType&&b.elem.parentNode&&(b.elem[b.prop]=b.now)
}
};
g.each(["toggle","show","hide"],function(b,c){
var d=g.fn[c];
g.fn[c]=function(e,f,m){
return null==e||"boolean"==typeof e||!b&&g.isFunction(e)&&g.isFunction(f)?d.apply(this,arguments):this.animate(Ba(c,!0),e,f,m)
}
});
g.fn.extend({
fadeTo:function(b,c,d,e){
return this.filter(E).css("opacity",
0).show().end().animate({
opacity:c
},b,d,e)
},animate:function(b,c,d,e){
var f=g.isEmptyObject(b),m=g.speed(c,d,e);
c=function(){
var c=zb(this,g.extend({

},b),m);
f&&c.stop(!0)
};
return f||!1===m.queue?this.each(c):this.queue(m.queue,c)
},stop:function(b,d,e){
var f=function(b){
var c=b.stop;
delete b.stop;
c(e)
};
return"string"!=typeof b&&(e=d,d=b,b=c),d&&!1!==b&&this.queue(b||"fx",[]),this.each(function(){
var c=!0,d=null!=b&&b+"queueHooks",m=g.timers,j=g._data(this);
if(d)j[d]&&j[d].stop&&f(j[d]);
else for(d in j)j[d]&&
j[d].stop&&Nd.test(d)&&f(j[d]);
for(d=m.length;
d--;
)m[d].elem===this&&(null==b||m[d].queue===b)&&(m[d].anim.stop(e),c=!1,m.splice(d,1));
(c||!e)&&g.dequeue(this,b)
})
}
});
g.each({
slideDown:Ba("show"),slideUp:Ba("hide"),slideToggle:Ba("toggle"),fadeIn:{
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
g.fx=P.prototype.init;
g.fx.tick=function(){
for(var b,c=g.timers,
d=0;
d<c.length;
d++)b=c[d],!b()&&c[d]===b&&c.splice(d--,1);
c.length||g.fx.stop()
};
g.fx.timer=function(b){
b()&&g.timers.push(b)&&!Va&&(Va=setInterval(g.fx.tick,g.fx.interval))
};
g.fx.interval=13;
g.fx.stop=function(){
clearInterval(Va);
Va=null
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
var d,e,f,m,j,l,q,p={
top:0,left:0
},n=this[0],u=n&&n.ownerDocument;
if(u)return(e=u.body)===n?g.offset.bodyOffset(n):(d=u.documentElement,g.contains(d,n)?("undefined"!=typeof n.getBoundingClientRect&&(p=n.getBoundingClientRect()),f=Ab(u),m=d.clientTop||e.clientTop||0,j=d.clientLeft||e.clientLeft||0,l=f.pageYOffset||d.scrollTop,q=f.pageXOffset||d.scrollLeft,{
top:p.top+l-m,left:p.left+q-j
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
var e=g.css(b,"position");
"static"===e&&(b.style.position="relative");
var f=g(b),m=f.offset(),j=g.css(b,"top"),l=g.css(b,"left"),q={

},p={

},n,u;
("absolute"===e||"fixed"===e)&&-1<g.inArray("auto",[j,l])?(p=f.position(),n=p.top,u=p.left):(n=parseFloat(j)||0,u=parseFloat(l)||0);
g.isFunction(c)&&(c=c.call(b,d,m));
null!=
c.top&&(q.top=c.top-m.top+n);
null!=c.left&&(q.left=c.left-m.left+u);
"using"in c?c.using.call(b,q):f.css(q)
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
this.offsetParent||z.body;
b&&!pc.test(b.nodeName)&&"static"===g.css(b,"position");
)b=b.offsetParent;
return b||z.body
})
}
});
g.each({
scrollLeft:"pageXOffset",scrollTop:"pageYOffset"
},function(b,d){
var e=/Y/.test(d);
g.fn[b]=function(f){
return g.access(this,function(b,f,m){
var j=Ab(b);
if(m===c)return j?d in j?j[d]:j.document.documentElement[f]:b[f];
j?j.scrollTo(e?g(j).scrollLeft():m,e?m:g(j).scrollTop()):b[f]=m
},b,f,arguments.length,null)
}
});
g.each({
Height:"height",Width:"width"
},function(b,d){
g.each({
padding:"inner"+
b,content:d,"":"outer"+b
},function(e,f){
g.fn[f]=function(f,m){
var j=arguments.length&&(e||"boolean"!=typeof f),l=e||(!0===f||!0===m?"margin":"border");
return g.access(this,function(d,e,f){
var m;
return g.isWindow(d)?d.document.documentElement["client"+b]:9===d.nodeType?(m=d.documentElement,Math.max(d.body["scroll"+b],m["scroll"+b],d.body["offset"+b],m["offset"+b],m["client"+b])):f===c?g.css(d,e,f,l):g.style(d,e,f,l)
},d,j?f:c,j,null)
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
f++)if(e=c[f].e,c[f].m.length&&"object"===typeof c[f].m)for(var l=0,n=c[f].m.length;
l<n;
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
}catch(p){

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
var n=window.XDomainRequest?new XDomainRequest:new XMLHttpRequest,p;
switch(b){
case "single-metric-write":p=c+"/metric/write/"+d+"/"+f+"/"+j;
break;
case "single-metric-read":p=c+"/metric/read/single/"+d+"/"+f;
break;
case "multi-metric-write":p=c+"/metric/write";
break;
case "multi-metric-read":p=c+"/metric/read/multi/"+d+"?"+f;
break;
case "leaderboard-read":p=c+"/leaderboard/read/"+d+"?"+f;
break;
case "leaderboard-write":break;
default:console.log("no mode found")
}n.onerror=
function(){
console.log(n.responseText)
};
n.onload=function(){
var b=JSON.parse(n.responseText);
l?(console.log("passing to callback ..."),l(b)):console.log(b)
};
window.XDomainRequest?n.open("GET",p):n.open("GET",p,!0);
n.send()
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
}catch(n){
console.log(n)
}
}
};
MarketJS.Leaderboard={
Write:function(b,f,j,l){
var n={

};
n.game_key=d;
n.player_key=b;
n.metric_name=f;
n.metric_value=j;
n.cumulative=l?"true":"false";
try{
$.post(c+"/write/leaderboard",n,function(b){
console.log("Response: "+b)
})
}catch(p){
console.log(p)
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
var c=n[b];
return"string"===typeof c?c:"\\u"+("0000"+b.charCodeAt(0).toString(16)).slice(-4)
})+'"':'"'+b+'"'
}function d(b,e){
var f,q,n,C,E=j,B,A=e[b];
A&&"object"===typeof A&&"function"===typeof A.toJSON&&(A=A.toJSON(b));
"function"===typeof p&&(A=p.call(e,b,A));
switch(typeof A){
case "string":return c(A);
case "number":return isFinite(A)?String(A):"null";
case "boolean":case "null":return String(A);

case "object":if(!A)return"null";
j+=l;
B=[];
if("[object Array]"===Object.prototype.toString.apply(A)){
C=A.length;
for(f=0;
f<C;
f+=1)B[f]=d(f,A)||"null";
n=0===B.length?"[]":j?"[\n"+j+B.join(",\n"+j)+"\n"+E+"]":"["+B.join(",")+"]";
j=E;
return n
}if(p&&"object"===typeof p){
C=p.length;
for(f=0;
f<C;
f+=1)q=p[f],"string"===typeof q&&(n=d(q,A))&&B.push(c(q)+(j?": ":":")+n)
}else for(q in A)Object.hasOwnProperty.call(A,q)&&(n=d(q,A))&&B.push(c(q)+(j?": ":":")+n);
n=0===B.length?"{

}":j?"{
\n"+j+B.join(",\n"+j)+"\n"+
E+"
}":"{
"+B.join(",")+"
}";
j=E;
return n
}
}"function"!==typeof Date.prototype.toJSON&&(Date.prototype.toJSON=function(){
return isFinite(this.valueOf())?this.getUTCFullYear()+"-"+b(this.getUTCMonth()+1)+"-"+b(this.getUTCDate())+"T"+b(this.getUTCHours())+":"+b(this.getUTCMinutes())+":"+b(this.getUTCSeconds())+"Z":null
},String.prototype.toJSON=Number.prototype.toJSON=Boolean.prototype.toJSON=function(){
return this.valueOf()
});
var e=/[\u0000\u00ad\u0600-\u0604\u070f\u17b4\u17b5\u200c-\u200f\u2028-\u202f\u2060-\u206f\ufeff\ufff0-\uffff]/g,
f=/[\\\"\x00-\x1f\x7f-\x9f\u00ad\u0600-\u0604\u070f\u17b4\u17b5\u200c-\u200f\u2028-\u202f\u2060-\u206f\ufeff\ufff0-\uffff]/g,j,l,n={
"\b":"\\b","\t":"\\t","\n":"\\n","\f":"\\f","\r":"\\r",'"':'\\"',"\\":"\\\\"
},p;
"function"!==typeof JSON.stringify&&(JSON.stringify=function(b,c,e){
var f;
l=j="";
if("number"===typeof e)for(f=0;
f<e;
f+=1)l+=" ";
else"string"===typeof e&&(l=e);
if((p=c)&&"function"!==typeof c&&("object"!==typeof c||"number"!==typeof c.length))throw Error("JSON.stringify");
return d("",{
"":b
})
});

"function"!==typeof JSON.parse&&(JSON.parse=function(b,c){
function d(b,e){
var f,j,l=b[e];
if(l&&"object"===typeof l)for(f in l)Object.hasOwnProperty.call(l,f)&&(j=d(l,f),void 0!==j?l[f]=j:delete l[f]);
return c.call(b,e,l)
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

(function(){
var b={

},c=null,d=!0,e=!1;
if("undefined"!==typeof AudioContext)c=new AudioContext;
else if("undefined"!==typeof webkitAudioContext)c=new webkitAudioContext;
else if("undefined"!==typeof Audio){
d=!1;
try{
new Audio
}catch(f){
e=!0
}
}else d=!1,e=!0;
if(d){
var j="undefined"===typeof c.createGain?c.createGainNode():c.createGain();
j.gain.value=1;
j.connect(c.destination)
}var l=function(){
this._volume=1;
this._muted=!1;
this.usingWebAudio=d;
this.noAudio=e;
this._howls=[]
};
l.prototype={
volume:function(b){
b=
parseFloat(b);
if(0<=b&&1>=b){
this._volume=b;
d&&(j.gain.value=b);
for(var c in this._howls)if(this._howls.hasOwnProperty(c)&&!1===this._howls[c]._webAudio)for(b=0;
b<this._howls[c]._audioNode.length;
b++)this._howls[c]._audioNode[b].volume=this._howls[c]._volume*this._volume;
return this
}return d?j.gain.value:this._volume
},mute:function(){
this._setMuted(!0);
return this
},unmute:function(){
this._setMuted(!1);
return this
},_setMuted:function(b){
this._muted=b;
d&&(j.gain.value=b?0:this._volume);
for(var c in this._howls)if(this._howls.hasOwnProperty(c)&&
!1===this._howls[c]._webAudio)for(var e=0;
e<this._howls[c]._audioNode.length;
e++)this._howls[c]._audioNode[e].muted=b
}
};
var n=new l,l=null;
if(!e)var l=new Audio,p={
mp3:!!l.canPlayType("audio/mpeg;
").replace(/^no$/,""),opus:!!l.canPlayType('audio/ogg;
 codecs="opus"').replace(/^no$/,""),ogg:!!l.canPlayType('audio/ogg;
 codecs="vorbis"').replace(/^no$/,""),wav:!!l.canPlayType('audio/wav;
 codecs="1"').replace(/^no$/,""),m4a:!!(l.canPlayType("audio/x-m4a;
")||l.canPlayType("audio/aac;
")).replace(/^no$/,
""),mp4:!!(l.canPlayType("audio/x-mp4;
")||l.canPlayType("audio/aac;
")).replace(/^no$/,""),weba:!!l.canPlayType('audio/webm;
 codecs="vorbis"').replace(/^no$/,"")
};
var r=function(b){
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
n._howls.push(this);
this.load()
};
r.prototype={
load:function(){
var d=this,f=null;
if(!e){
for(var j=0;
j<d._urls.length;
j++){
var l,r;
if(d._format)l=d._format;
else if(r=d._urls[j].toLowerCase().split("?")[0],l=
(l=r.match(/.+\.([^?]+)(\?|$)/))&&2<=l.length?l:r.match(/data\:audio\/([^?]+);
/))l=l[1];
else{
d.on("loaderror");
return
}if(p[l]){
f=d._urls[j];
break
}
}if(f){
d._src=f;
if(d._webAudio){
var B=f;
if(B in b)d._duration=b[B].duration,s(d);
else{
var A=new XMLHttpRequest;
A.open("GET",B,!0);
A.responseType="arraybuffer";
A.onload=function(){
c.decodeAudioData(A.response,function(c){
c&&(b[B]=c,s(d,c))
},function(){
d.on("loaderror")
})
};
A.onerror=function(){
d._webAudio&&(d._buffer=!0,d._webAudio=!1,d._audioNode=[],delete d._gainNode,
d.load())
};
try{
A.send()
}catch(ja){
A.onerror()
}
}
}else{
var D=new Audio;
d._audioNode.push(D);
D.src=f;
D._pos=0;
D.preload="auto";
D.volume=n._muted?0:d._volume*n.volume();
b[f]=d;
var N=function(){
d._duration=Math.ceil(10*D.duration)/10;
0===Object.getOwnPropertyNames(d._sprite).length&&(d._sprite={
_default:[0,1E3*d._duration]
});
d._loaded||(d._loaded=!0,d.on("load"));
d._autoplay&&d.play();
D.removeEventListener("canplaythrough",N,!1)
};
D.addEventListener("canplaythrough",N,!1);
D.load()
}return d
}
}d.on("loaderror")
},
urls:function(b){
return b?(this.stop(),this._urls="string"===typeof b?[b]:b,this._loaded=!1,this.load(),this):this._urls
},play:function(d,e){
var f=this;
"function"===typeof d&&(e=d);
if(!d||"function"===typeof d)d="_default";
if(!f._loaded)return f.on("load",function(){
f.play(d,e)
}),f;
if(!f._sprite[d])return"function"===typeof e&&e(),f;
f._inactiveNode(function(j){
j._sprite=d;
var l=0<j._pos?j._pos:f._sprite[d][0]/1E3,p=f._sprite[d][1]/1E3-j._pos,r=!(!f._loop&&!f._sprite[d][2]),s="string"===typeof e?e:
Math.round(Date.now()*Math.random())+"",D,N={
id:s,sprite:d,loop:r
};
D=setTimeout(function(){
!f._webAudio&&r&&f.stop(N.id,N.timer).play(d,N.id);
f._webAudio&&!r&&(f._nodeById(N.id).paused=!0,f._nodeById(N.id)._pos=0);
!f._webAudio&&!r&&f.stop(N.id,N.timer);
f.on("end",s)
},1E3*p);
f._onendTimer.push(D);
N.timer=f._onendTimer[f._onendTimer.length-1];
if(f._webAudio){
D=f._sprite[d][0]/1E3;
var K=f._sprite[d][1]/1E3;
j.id=s;
j.paused=!1;
D=[r,D,K];
K=f._nodeById(s);
K.bufferSource=c.createBufferSource();
K.bufferSource.buffer=
b[f._src];
K.bufferSource.connect(K.panner);
K.bufferSource.loop=D[0];
D[0]&&(K.bufferSource.loopStart=D[1],K.bufferSource.loopEnd=D[1]+D[2]);
K.bufferSource.playbackRate.value=f._rate;
f._playStart=c.currentTime;
j.gain.value=f._volume;
"undefined"===typeof j.bufferSource.start?j.bufferSource.noteGrainOn(0,l,p):j.bufferSource.start(0,l,p)
}else if(4===j.readyState)j.id=s,j.currentTime=l,j.muted=n._muted,j.volume=f._volume*n.volume(),setTimeout(function(){
j.play()
},0);
else{
f._clearEndTimer(D);
var ya=d,ma=
e,ra=function(){
f.play(ya,ma);
j.removeEventListener("canplaythrough",ra,!1)
};
j.addEventListener("canplaythrough",ra,!1);
return f
}f.on("play");
"function"===typeof e&&e(s);
return f
});
return f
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
b*n.volume());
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
var f=d?e._nodeById(d):e._activeNode();
if(f)return 0<=b?(e.pause(d),f._pos=b,e.play(f._sprite,d),e):e._webAudio?f._pos+(c.currentTime-e._playStart):f.currentTime;
if(0<=b)return e;

for(f=0;
f<e._audioNode.length;
f++)if(e._audioNode[f].paused&&4===e._audioNode[f].readyState)return e._webAudio?e._audioNode[f]._pos:e._audioNode[f].currentTime
},pos3d:function(b,c,d,e){
var f=this;
c="undefined"===typeof c||!c?0:c;
d="undefined"===typeof d||!d?-0.5:d;
if(!f._loaded)return f.on("play",function(){
f.pos3d(b,c,d,e)
}),f;
if(0<=b||0>b){
if(f._webAudio){
var j=e?f._nodeById(e):f._activeNode();
j&&(f._pos3d=[b,c,d],j.panner.setPosition(b,c,d))
}
}else return f._pos3d;
return f
},fade:function(b,c,d,
e,f){
var j=this,l=Math.abs(b-c),p=b>c?"down":"up",l=l/0.01,n=d/l;
if(!j._loaded)return j.on("load",function(){
j.fade(b,c,d,e,f)
}),j;
j.volume(b,f);
for(var r=1;
r<=l;
r++)(function(){
var b=Math.round(1E3*(j._volume+("up"===p?0.01:-0.01)*r))/1E3;
setTimeout(function(){
j.volume(b,f);
b===c&&e&&e()
},n*r)
})()
},fadeIn:function(b,c,d){
return this.volume(0).play().fade(0,b,c,d)
},fadeOut:function(b,c,d,e){
var f=this;
return f.fade(f._volume,b,c,function(){
d&&d();
f.pause(e);
f.on("end")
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
b[d].connect(j);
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
for(var d=this["_on"+b],e=c.toString(),f=0;
f<d.length;
f++)if(e===d[f].toString()){
d.splice(f,1);
break
}return this
},unload:function(){
for(var c=this._audioNode,d=0;
d<this._audioNode.length;
d++)c[d].paused||this.stop(c[d].id),this._webAudio?c[d].disconnect(0):c[d].src="";
c=n._howls.indexOf(this);
null!==c&&0<=c&&n._howls.splice(c,1);
delete b[this._src]
}
};
if(d)var s=function(b,c){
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
Howler:n,Howl:r
}
});
"undefined"!==typeof exports&&(exports.Howler=n,exports.Howl=r);
window.Howler=n;
window.Howl=r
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
},setVendorAttribute:function(b,c,d){
var e=c.charAt(0).toUpperCase()+c.substr(1);
b[c]=b["ms"+e]=b["moz"+e]=b["webkit"+e]=b["o"+e]=d
},getVendorAttribute:function(b,c){
var d=c.charAt(0).toUpperCase()+
c.substr(1);
return b[c]||b["ms"+d]||b["moz"+d]||b["webkit"+d]||b["o"+d]
},normalizeVendorAttribute:function(b,c){
var d=ig.getVendorAttribute(b,c);
!b[c]&&d&&(b[c]=d)
},getImagePixels:function(b,c,d,e,f){
var j=ig.$new("canvas");
j.width=b.width;
j.height=b.height;
var l=j.getContext("2d");
ig.System.SCALE.CRISP(j,l);
var n=ig.getVendorAttribute(l,"backingStorePixelRatio")||1;
ig.normalizeVendorAttribute(l,"getImageDataHD");
var B=b.width/n,A=b.height/n;
j.width=Math.ceil(B);
j.height=Math.ceil(A);
l.drawImage(b,
0,0,B,A);
return 1===n?l.getImageData(c,d,e,f):l.getImageDataHD(c,d,e,f)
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
var d=ig.prefix+ig.lib+b.replace(/\./g,"/")+".js"+ig.nocache,e=ig.$new("script");
e.type="text/javascript";
e.src=d;
e.onload=function(){
ig._waitForOnload--;
ig._execModules()
};
e.onerror=function(){
throw"Failed to load module "+
b+" at "+d+" required from "+c;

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
b.push(ig._loadQueue[c].name+" (requires: "+e.join(", ")+")")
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
var e=1,f={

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
})?/\bparent\b/:
/.*/;
b.ig.Class=function(){

};
var n=function(b){
var c=this.prototype,d={

},e;
for(e in b)"function"==typeof b[e]&&"function"==typeof c[e]&&l.test(b[e])?(d[e]=c[e],c[e]=function(b,c){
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
}for(var c in this)"object"==typeof this[c]&&(this[c]=
ig.copy(this[c]));
this.init&&this.init.apply(this,arguments)
}return this
}var e=this.prototype;
j=!0;
var f=new this;
j=!1;
for(var q in c)f[q]="function"==typeof c[q]&&"function"==typeof e[q]&&l.test(c[q])?function(b,c){
return function(){
var d=this.parent;
this.parent=e[b];
var f=c.apply(this,arguments);
this.parent=d;
return f
}
}(q,c[q]):c[q];
d.prototype=f;
d.constructor=d;
d.extend=b.ig.Class.extend;
d.inject=n;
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
for(var j=f.getContext("2d"),l=j.getImageData(0,0,c,d),n=0;
n<d;
n++)for(var p=0;
p<c;
p++){
var r=4*(Math.floor(n/b)*this.width+Math.floor(p/b)),s=4*(n*c+p);
l.data[s]=e.data[r];
l.data[s+1]=e.data[r+1];
l.data[s+2]=e.data[r+2];
l.data[s+3]=e.data[r+3]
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
var n=ig.system.scale,p=Math.floor(e*n),r=Math.floor(f*n),s=j?-1:1,m=l?-1:1;
if(j||l)ig.system.context.save(),ig.system.context.scale(s,m);
ig.system.context.drawImage(this.data,
Math.floor(d*e)%this.width*n,Math.floor(d*e/this.width)*f*n,p,r,ig.system.getDrawPos(b)*s-(j?p:0),ig.system.getDrawPos(c)*m-(l?r:0),p,r);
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
for(var c=ig.getImagePixels(b,0,b.height-1,b.width,1),d=0,e=0,f=0;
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
d&&(j.addEventListener("canplaythrough",function n(c){
j.removeEventListener("canplaythrough",n,!1);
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
ig.system.canvas,d=0,e=0;
null!=c;
)d+=c.offsetLeft,e+=c.offsetTop,c=c.offsetParent;
var c=b.pageX,f=b.pageY;
b.touches&&(c=b.touches[0].clientX,f=b.touches[0].clientY);
this.mouse.x=(c-d)/ig.system.scale;
this.mouse.y=(f-e)/ig.system.scale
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
name:"button",path:"media/audio/sfx/button"
},{
name:"correct",path:"media/audio/sfx/correct"
},{
name:"thunder",path:"media/audio/sfx/thunder"
},{
name:"blop",path:"media/audio/sfx/blop"
},{
name:"blop2",path:"media/audio/sfx/blop2"
},{
name:"boom",path:"media/audio/sfx/boom"
},{
name:"yipee",path:"media/audio/sfx/yipee"
}],debug:!1,init:function(){
this.initSfx();
this.setupWindowHandler()
},allVoSoundLoaded:function(){
if(this.voSoundLoaded.length>=this.voSoundsToLoad.length){
this.debug&&console.log("Vo ready");

for(index=0;
index<this.voSoundLoaded.length;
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
this.jukebox||this.setupJukebox();
this.jukebox&&(this.pausePosition=this.jukebox.player.pause(),
this.bgmPlaying=!1)
},playBackgroundMusic:function(){
this.jukebox||this.setupJukebox();
this.jukebox&&(null!=this.pausePosition?this.jukebox.player.resume(this.pausePosition):(this.jukebox.player.resume(0),this.jukebox.player.play()),this.bgmPlaying=!0)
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
var e=c+this.formats.ogg;
c+=this.formats.mp3;
this.SOUNDID[b]=b;
this[b]=d?new Howl({
urls:[e,c],onload:d
}):new Howl({
urls:[e,c]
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
this.mute()
},focusBlurUnmute:function(){
this.forceMuted||this.unmute()
},setForceMuted:function(b){
this.forceMuted=b
},mute:function(){
this._muteSounds();
this.jukebox&&(this.jukebox.player.pause(),this.jukebox.player.setVolume(0.01));
this.muted=!0
},unmute:function(){
this._unMuteSounds();
if(this.jukebox&&this.bgmPlaying){
this.jukebox.player.resume();
var b=this.musicVolume;
0==b&&(b=0.01);
this.jukebox.player.setVolume(b)
}this.muted=!1
},setupWindowHandler:function(){
"true"===getQueryVariable("webview")?
($(window).focus(function(){
ig.game&&ig.game.resumeGame();
ig.soundHandler&&ig.soundHandler.focusBlurUnmute()
}),$(window).blur(function(){
ig.game&&ig.game.pauseGame();
ig.soundHandler&&ig.soundHandler.focusBlurMute()
})):(window.onfocus=function(){
ig.game&&ig.game.resumeGame();
ig.soundHandler&&ig.soundHandler.focusBlurUnmute()
},window.onblur=function(){
ig.game&&ig.game.pauseGame();
ig.soundHandler&&ig.soundHandler.focusBlurMute()
})
},initSfx:function(){
for(index=0;
index<this.sfxSoundsToLoad.length;
index++){
var b=
function(b){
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
ig.music.add("media/audio/music/bgm.*","background")
},
setupJukebox:function(){
this.jukebox=new ig.Jukebox;
this.jukebox.player.setVolume(0.01);
this.stopBackgroundMusic()
},forceLoopBGM:function(){
if(this.bgmPlaying&&!this.forceMuted&&this.jukebox&&this.jukebox.player)if(this.jukebox.player.getCurrentTime()){
var b=0.06;
ig.ua.mobile&&(b=0.06,ig.ua.android&&(b=0.07));
this.jukebox.player.settings.spritemap.music&&this.jukebox.player.settings.spritemap.music.loop?this.jukebox.player.getCurrentTime()>=this.jukebox.player.settings.spritemap.music.end-b&&(this.jukebox.player.pause(),
this.jukebox.player.resume(this.jukebox.player.settings.spritemap.music.start)):this.jukebox.player.isPlaying&&this.jukebox.player.isPlaying.loop?this.jukebox.player.getCurrentTime()>=this.jukebox.player.isPlaying.end-b&&(this.jukebox.player.pause(),this.jukebox.player.resume(this.jukebox.player.isPlaying.start)):this.jukebox.player.backgroundMusic&&this.jukebox.player.backgroundMusic.loop&&this.jukebox.player.getCurrentTime()>=this.jukebox.player.backgroundMusic.end-b&&(this.jukebox.player.pause(),
this.jukebox.player.resume(this.jukebox.player.backgroundMusic.start))
}else this.jukebox.player.resume()
},setSfxVolume:function(b){
this.sfxVolume=b;
Howler.volume(this.sfxVolume)
},setMusicVolume:function(b){
this.musicVolume=b;
this.jukebox&&(b=this.musicVolume,0==b?(this.jukebox.player.setVolume(0.01),this.bgmPlaying&&this.jukebox.player.pause(),this.bgmPlaying=!1):(this.jukebox.player.setVolume(b),this.bgmPlaying||this.jukebox.player.resume(0),this.bgmPlaying=!0))
}
})
});
ig.baked=!0;

ig.module("impact.impact").requires("dom.ready","impact.loader","impact.system","impact.input","impact.sound","impact.sound-handler").defines(function(){
ig.main=function(b,c,d,e,f,j,l){
ig.system=new ig.System(b,d,e,f,j||1);
ig.input=new ig.Input;
ig.soundManager=new ig.SoundManager;
ig.music=new ig.Music;
ig.ready=!0;
ig.soundHandler=new ig.SoundHandler;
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
},trace:function(b,c,f,j,l,n){
var p={
collision:{
x:!1,y:!1,slope:!1
},pos:{
x:b,y:c
},tile:{
x:0,y:0
}
},r=Math.ceil(Math.max(Math.abs(f),Math.abs(j))/this.tilesize);
if(1<r)for(var s=f/r,m=j/r,q=0;
q<r&&(s||m)&&!(this._traceStep(p,
b,c,s,m,l,n,f,j,q),b=p.pos.x,c=p.pos.y,p.collision.x&&(f=s=0),p.collision.y&&(j=m=0),p.collision.slope);
q++);
else this._traceStep(p,b,c,f,j,l,n,f,j,0);
return p
},_traceStep:function(b,c,f,j,l,n,p,r,s,m){
b.pos.x+=j;
b.pos.y+=l;
var q=0;
if(j){
var u=0<j?n:0,C=0>j?this.tilesize:0,q=Math.max(Math.floor(f/this.tilesize),0),E=Math.min(Math.ceil((f+p)/this.tilesize),this.height);
j=Math.floor((b.pos.x+u)/this.tilesize);
var B=Math.floor((c+u)/this.tilesize);
if(0<m||j==B||0>B||B>=this.width)B=-1;
if(0<=j&&j<this.width)for(var A=
q;
A<E&&!(-1!=B&&(q=this.data[A][B],1<q&&q<=this.lastSlope&&this._checkTileDef(b,q,c,f,r,s,n,p,B,A)));
A++)if(q=this.data[A][j],1==q||q>this.lastSlope||1<q&&this._checkTileDef(b,q,c,f,r,s,n,p,j,A)){
if(1<q&&q<=this.lastSlope&&b.collision.slope)break;
b.collision.x=!0;
b.tile.x=q;
c=b.pos.x=j*this.tilesize-u+C;
r=0;
break
}
}if(l){
u=0<l?p:0;
l=0>l?this.tilesize:0;
q=Math.max(Math.floor(b.pos.x/this.tilesize),0);
C=Math.min(Math.ceil((b.pos.x+n)/this.tilesize),this.width);
A=Math.floor((b.pos.y+u)/this.tilesize);

E=Math.floor((f+u)/this.tilesize);
if(0<m||A==E||0>E||E>=this.height)E=-1;
if(0<=A&&A<this.height)for(j=q;
j<C&&!(-1!=E&&(q=this.data[E][j],1<q&&q<=this.lastSlope&&this._checkTileDef(b,q,c,f,r,s,n,p,j,E)));
j++)if(q=this.data[A][j],1==q||q>this.lastSlope||1<q&&this._checkTileDef(b,q,c,f,r,s,n,p,j,A)){
if(1<q&&q<=this.lastSlope&&b.collision.slope)break;
b.collision.y=!0;
b.tile.y=q;
b.pos.y=A*this.tilesize-u+l;
break
}
}
},_checkTileDef:function(b,c,f,j,l,n,p,r,s,m){
var q=this.tiledef[c];
if(!q)return!1;
c=(q[2]-
q[0])*this.tilesize;
var u=(q[3]-q[1])*this.tilesize,C=q[4];
p=f+l+(0>u?p:0)-(s+q[0])*this.tilesize;
r=j+n+(0<c?r:0)-(m+q[1])*this.tilesize;
if(0<c*r-u*p){
if(0>l*-u+n*c)return C;
s=Math.sqrt(c*c+u*u);
m=u/s;
s=-c/s;
var E=p*m+r*s,q=m*E,E=s*E;
if(q*q+E*E>=l*l+n*n)return C||0.5>c*(r-n)-u*(p-l);
b.pos.x=f+l-q;
b.pos.y=j+n-E;
b.collision.slope={
x:c,y:u,nx:m,ny:s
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
var f=d/this.tilesize/ig.system.scale+1,j=e/this.tilesize/ig.system.scale+1,l=b*this.chunkSize/ig.system.scale%this.tilesize,n=c*this.chunkSize/ig.system.scale%this.tilesize;
b=Math.floor(b*this.chunkSize/this.tilesize/ig.system.scale);
c=Math.floor(c*this.chunkSize/this.tilesize/ig.system.scale);
var p=ig.$new("canvas");
p.width=d;
p.height=e;
d=ig.system.context;
ig.system.context=p.getContext("2d");
for(e=0;
e<f;
e++)for(var r=0;
r<j;
r++)if(e+b<this.width&&r+c<this.height){
var s=this.data[r+c][e+b];

s&&this.tiles.drawTile(e*this.tilesize-l,r*this.tilesize-n,s-1,this.tilesize)
}ig.system.context=d;
return p
},draw:function(){
this.tiles.loaded&&this.enabled&&(this.preRender?this.drawPreRendered():this.drawTiled())
},drawPreRendered:function(){
this.preRenderedChunks||this.preRenderMapToChunks();
var b=ig.system.getDrawPos(this.scroll.x),c=ig.system.getDrawPos(this.scroll.y);
this.repeat&&(b%=this.width*this.tilesize*ig.system.scale,c%=this.height*this.tilesize*ig.system.scale);
var d=Math.max(Math.floor(b/
this.chunkSize),0),e=Math.max(Math.floor(c/this.chunkSize),0),f=Math.ceil((b+ig.system.realWidth)/this.chunkSize),j=Math.ceil((c+ig.system.realHeight)/this.chunkSize),l=this.preRenderedChunks[0].length,n=this.preRenderedChunks.length;
this.repeat||(f=Math.min(f,l),j=Math.min(j,n));
for(var p=0;
e<j;
e++){
for(var r=0,s=d;
s<f;
s++){
var m=this.preRenderedChunks[e%n][s%l],q=-b+s*this.chunkSize-r,u=-c+e*this.chunkSize-p;
ig.system.context.drawImage(m,q,u);
ig.Image.drawCount++;
this.debugChunks&&(ig.system.context.strokeStyle=
"#f0f",ig.system.context.strokeRect(q,u,this.chunkSize,this.chunkSize));
this.repeat&&m.width<this.chunkSize&&q+m.width<ig.system.realWidth&&(r=this.chunkSize-m.width,f++)
}this.repeat&&m.height<this.chunkSize&&u+m.height<ig.system.realHeight&&(p=this.chunkSize-m.height,j++)
}
},drawTiled:function(){
for(var b=0,c=null,d=(this.scroll.x/this.tilesize).toInt(),e=(this.scroll.y/this.tilesize).toInt(),f=this.scroll.x%this.tilesize,j=this.scroll.y%this.tilesize,l=-f-this.tilesize,f=ig.system.width+this.tilesize-
f,n=ig.system.height+this.tilesize-j,p=-1,j=-j-this.tilesize;
j<n;
p++,j+=this.tilesize){
var r=p+e;
if(r>=this.height||0>r){
if(!this.repeat)continue;
r=0<r?r%this.height:(r+1)%this.height+this.height-1
}for(var s=-1,m=l;
m<f;
s++,m+=this.tilesize){
b=s+d;
if(b>=this.width||0>b){
if(!this.repeat)continue;
b=0<b?b%this.width:(b+1)%this.width+this.width-1
}if(b=this.data[r][b])(c=this.anims[b-1])?c.draw(m,j):this.tiles.drawTile(m,j,b-1,this.tilesize)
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

},f=Math.floor(d.pos.y/this.cellSize),j=Math.floor((d.pos.x+d.size.x)/this.cellSize)+1,l=Math.floor((d.pos.y+d.size.y)/this.cellSize)+1,n=Math.floor(d.pos.x/this.cellSize);
n<j;
n++)for(var p=f;
p<l;
p++)if(b[n])if(b[n][p]){
for(var r=b[n][p],s=0;
s<r.length;
s++)d.touches(r[s])&&!e[r[s].id]&&(e[r[s].id]=!0,ig.Entity.checkPair(d,r[s]));
r.push(d)
}else b[n][p]=[d];
else b[n]={

},b[n][p]=[d]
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
j=f.getContext("2d"),l=c.tiles.width*e,n=c.tiles.height*e,p=l/c.tilesize;
j.drawImage(c.tiles.data,0,0,l,n,0,0,p,n/c.tilesize);
j=ig.$new("canvas");
j.width=c.width*e;
j.height=c.height*e;
var r=j.getContext("2d");
ig.game.clearColor&&(r.fillStyle=ig.game.clearColor,r.fillRect(0,0,l,n));
for(n=l=0;
n<c.width;
n++)for(var s=0;
s<c.height;
s++)(l=c.data[s][n])&&r.drawImage(f,Math.floor((l-1)*e%p),Math.floor((l-1)*e/p)*e,e,e,n*e,s*e,e,e);
f=ig.$new("div");
f.className="ig_debug_map_container";
f.style.width=c.width*
e+"px";
f.style.height=c.height*e+"px";
p=ig.$new("div");
p.className="ig_debug_map_screen";
p.style.width=ig.system.width/c.tilesize*e-2+"px";
p.style.height=ig.system.height/c.tilesize*e-2+"px";
this.mapScreens[d]=p;
f.appendChild(j);
f.appendChild(p);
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
bgImage:new ig.Image("media/graphics/splash/bg.jpg"),loadingBarFrameImage:new ig.Image("media/graphics/splash/loading/loadframe.png"),loadingBarImage:new ig.Image("media/graphics/splash/loading/loadbar.png"),init:function(b,c){
this.parent(b,c);
ig.ua.mobile&&_SETTINGS.Ad.Mobile.Preroll.Enabled&&MobileAdInGamePreroll.Initialize();
ig.system.context.font="18px luckiestguy, Helvetica, Verdana"
},
end:function(){
this.parent();
var b=0<=document.URL.indexOf("localhost")?500:3E3;
window.setTimeout("ig.system.setGame(MyGame)",b)
},setupCustomAnimation:function(){
this.customAnim=new ig.Animation(this.customAnim,0.05,[0,1,2,3,4,5]);
this.customAnim.currentFrame=0;
ig.loadingScreen=this;
ig.loadingScreen.animationTimer=window.setInterval("ig.loadingScreen.animate()",100)
},animate:function(){
this.customAnim.currentFrame<this.customAnim.sequence.length?this.customAnim.currentFrame++:this.customAnim.currentFrame=
0;
this.customAnim.gotoFrame(this.customAnim.currentFrame)
},draw:function(){
this._drawStatus+=(this.status-this._drawStatus)/5;
ig.system.context.fillStyle="#000";
ig.system.context.fillRect(0,0,ig.system.width,ig.system.height);
this.bgImage.draw(0,0);
var b;
b=(ig.system.width-252)/2;
this.loadingBarFrameImage.draw(b,397);
this.loadingBarImage.draw(b,397,0,0,252*this._drawStatus,33);
ig.system.context.font="18px komika, Helvetica, Verdana";
ig.system.context.fillText("",0,0);
ig.system.context.fillStyle="#ffffff";

ig.system.context.font="24px komika, Helvetica, Verdana";
var c=_STRINGS.Loading.Loading,d=ig.system.context.measureText(c).width,e=ig.system.context.measureText("m").width;
ig.system.context.fillText(c,b+126-d/2,413.5+e/2)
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

},n=0,p=!1,r=!1,s=!1;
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
s=b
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
n=0;
-1==b.tweens.indexOf(this)&&b.tweens.push(this);
r=!0;
p=new ig.Timer;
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
if(p.delta()<this.delay)return;
this.delay=0;
p.reset()
}if(this.paused||this.complete)return!1;
var c=(p.delta()+n)/this.duration,c=1<c?1:c,d=this.easing(c);
for(property in l)this.propUpdate(property,b,f,l,d);
if(1<=c){
if(0==this.loopNum||
!this.loop){
this.complete=!0;
if(this.onComplete)this.onComplete();
s&&s.start();
return!1
}if(this.loop==ig.Tween.Loop.Revert){
for(property in f)this.propSet(property,f,b);
n=0;
p.reset();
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
n=0;
p.reset();
-1!=this.loopNum&&this.loopNum--
}
}
};
this.pause=function(){
this.paused=!0;
n+=p.delta()
};
this.resume=function(){
this.paused=
!1;
p.reset()
};
this.stop=function(b){
b&&(this.loop=this.complete=this.paused=!1,n+=d,this.update());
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
resources:["media/audio/music/bgm.mp3","media/audio/music/bgm.ogg"],spritemap:{
music:{
start:0,end:11.1,loop:!0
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
"undefined"==typeof wm&&(this.doesClickableLayerExist(b)?(ig.game.showOverlay([b]),$("#"+b).find("[href]").attr("href",c)):this.createClickableOutboundLayer(b,c,"media/graphics/misc/invisible.png",d))
},createClickableOutboundLayer:function(b,c,d,e){
var f=ig.$new("div");
f.id=b;
document.body.appendChild(f);
$("#"+f.id).css("float","left");
$("#"+f.id).css("position","absolute");
if(ig.ua.mobile){
var j=window.innerHeight/mobileHeight,l=window.innerWidth/
mobileWidth;
$("#"+f.id).css("left",this.pos.x*l);
$("#"+f.id).css("top",this.pos.y*j);
$("#"+f.id).css("width",this.size.x*l);
$("#"+f.id).css("height",this.size.y*j)
}else j=w/2-destW/2,l=h/2-destH/2,console.log(j,l),$("#"+f.id).css("left",j+this.pos.x*multiplier),$("#"+f.id).css("top",l+this.pos.y*multiplier),$("#"+f.id).css("width",this.size.x*multiplier),$("#"+f.id).css("height",this.size.y*multiplier);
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
this.END_BRANDING_LOGO;
ig.baked=!0;

ig.module("game.entities.button-more-games").requires("impact.entity").defines(function(){
EntityButtonMoreGames=ig.Entity.extend({
size:{
x:176,y:116
},zIndex:750,type:ig.Entity.TYPE.B,init:function(b,c,d){
this.parent(b,c,d)
},ready:function(){
setTimeout(this.spawnDiv(),5)
},spawnDiv:function(){
this.canSpawnDiv||(this.canSpawnDiv=!0,_SETTINGS.MoreGames.Enabled?this.checkClickableLayer(this.divLayerName?this.divLayerName:"more-games",_SETTINGS.MoreGames.Link,!0):this.kill())
},doesClickableLayerExist:function(b){
for(k in dynamicClickableEntityDivs)if(k==
b)return console.log("clickable layer already exists ..."),!0;
console.log("doesnt exist yet ...");
return!1
},checkClickableLayer:function(b,c,d){
"undefined"==typeof wm&&(this.doesClickableLayerExist(b)?(ig.game.showOverlay([b]),$("#"+b).find("[href]").attr("href",c)):this.createClickableOutboundLayer(b,c,"media/graphics/misc/invisible.png",d))
},createClickableOutboundLayer:function(b,c,d,e){
var f=ig.$new("div");
f.id=b;
document.body.appendChild(f);
$("#"+f.id).css("float","left");
$("#"+f.id).css("position",
"absolute");
if(ig.ua.mobile){
var j=window.innerHeight/mobileHeight,l=window.innerWidth/mobileWidth;
$("#"+f.id).css("left",this.pos.x*l);
$("#"+f.id).css("top",this.pos.y*j);
$("#"+f.id).css("width",this.size.x*l);
$("#"+f.id).css("height",this.size.y*j)
}else j=document.getElementById("game").offsetLeft,l=document.getElementById("game").offsetTop,$("#"+f.id).css("left",j+this.pos.x*multiplier),$("#"+f.id).css("top",l+this.pos.y*multiplier),$("#"+f.id).css("width",this.size.x*multiplier),$("#"+f.id).css("height",
this.size.y*multiplier);
e?$("#"+f.id).html("<a target='_blank' href='"+c+"'><img style='width:100%;
height:100%' src='"+d+"'></a>"):$("#"+f.id).html("<a href='"+c+"'><img style='width:100%;
height:100%' src='"+d+"'></a>");
dynamicClickableEntityDivs[b]={

};
dynamicClickableEntityDivs[b].width=this.size.x*multiplier;
dynamicClickableEntityDivs[b].height=this.size.y*multiplier;
dynamicClickableEntityDivs[b].entity_pos_x=this.pos.x;
dynamicClickableEntityDivs[b].entity_pos_y=this.pos.y
},hide:function(){
var b=
"more-games";
this.divLayerName&&(b=this.divLayerName);
document.getElementById(b).style.visibility="hidden";
$("#"+b).hide()
},show:function(){
var b="more-games";
this.divLayerName&&(b=this.divLayerName);
document.getElementById(b).style.visibility="visible";
$("#"+b).show()
},clicking:function(){

},released:function(){

},over:function(){

},leave:function(){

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
null!=b?(null!=this.hoveringItem&&"function"==typeof this.hoveringItem.leave&&this.hoveringItem!=b&&this.hoveringItem.leave(),null!=this.hoveringItem&&"function"==typeof this.hoveringItem.over&&this.hoveringItem==b&&this.hoveringItem.over(),this.hoveringItem=b,this.clickObject(b),this.objectArray=[]):null!=this.hoveringItem&&"function"==typeof this.hoveringItem.leave&&(this.hoveringItem.leave(),this.hoveringItem=
null);
this.isClicking&&!this.firstClick?this.firstClick=!0:this.isReleased&&this.firstClick&&(this.firstClick=!1);
this.isClicking=ig.input.pressed("click");
this.isReleased=ig.input.released("click")
}
})
});
ig.baked=!0;
ig.module("game.entities.pointer-selector").requires("game.entities.pointer").defines(function(){
EntityPointerSelector=EntityPointer.extend({
zIndex:5E3,_wmDrawBox:!0,_wmBoxColor:"rgba(0, 0, 255, 0.7)",size:{
x:15,y:15
},init:function(b,c,d){
this.parent(b,c,d)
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

ig.module("game.entities.settings-control").requires("impact.entity").defines(function(){
EntitySettingsControl=ig.Entity.extend({
zIndex:2E3,bgImage:new ig.Image("media/graphics/game/options/options-bg.png"),sliderKnobImage:new ig.Image("media/graphics/game/options/sliderknob.png"),closeImage:[new ig.Image("media/graphics/game/options/close-up.png"),new ig.Image("media/graphics/game/options/close-down.png")],closeRect:{
x:364,y:110,w:66,h:65
},closeDown:!1,menuImage:[new ig.Image("media/graphics/game/options/menu-up.png"),
new ig.Image("media/graphics/game/options/menu-down.png")],menuRect:{
x:158,y:387,w:168,h:65
},menuDown:!1,pointer:null,control:null,soundSliderRect:{
x:89,y:224,w:308,h:38
},musicSliderRect:{
x:89,y:340,w:308,h:38
},hidden:!0,lockToSoundRect:!1,lockToMusicRect:!1,showDone:!1,hideDone:!1,titlePos:{
x:239,y:145
},soundPos:{
x:239,y:208
},musicPos:{
x:239,y:321
},init:function(b,c,d){
this.parent(b,c,d)
},ready:function(){
this.pointer=ig.game.getEntitiesByType(EntityPointer)[0];
(this.control=ig.game.getEntitiesByType(EntityHomeControl)[0])||
(this.control=ig.game.getEntitiesByType(EntityGameControl)[0]);
this.control||(this.control=ig.game.getEntitiesByType(EntityTutorialControl)[0])
},draw:function(){
if(!this.hidden){
ig.system.context.globalAlpha=0.5;
ig.system.context.fillStyle="#000000";
ig.system.context.fillRect(0,0,ig.system.width,ig.system.height);
ig.system.context.globalAlpha=1;
this.bgImage.draw(this.pos.x-this.offset.x-ig.game._rscreen.x,this.pos.y-this.offset.y-ig.game._rscreen.y);
var b=ig.system.context,c=_STRINGS.UI.OPTIONS;
b.font=
"34px komika, Helvetica, Verdana";
var d=b.measureText(c).width,d=b.measureText("m").width,e=this.pos.x-this.offset.x-ig.game._rscreen.x+this.titlePos.x,f=this.pos.y-this.offset.y-ig.game._rscreen.y+this.titlePos.y+d/2;
b.save();
b.fillStyle="#000000";
b.translate(e,f-2);
b.textAlign="center";
b.fillText(c,0,0);
b.translate(0,2);
b.fillStyle="#617e01";
b.textAlign="center";
b.fillText(c,0,0);
b.restore();
c=_STRINGS.UI.SOUND;
b.font="34px komika, Helvetica, Verdana";
b.measureText(c);
d=b.measureText("m").width;

e=this.pos.x-this.offset.x-ig.game._rscreen.x+this.soundPos.x;
f=this.pos.y-this.offset.y-ig.game._rscreen.y+this.soundPos.y+d/2;
b.save();
b.fillStyle="#000000";
b.translate(e,f-2);
b.textAlign="center";
b.fillText(c,0,0);
b.translate(0,2);
b.fillStyle="#617e01";
b.textAlign="center";
b.fillText(c,0,0);
b.restore();
c=_STRINGS.UI.MUSIC;
b.font="34px komika, Helvetica, Verdana";
b.measureText(c);
d=b.measureText("m").width;
e=this.pos.x-this.offset.x-ig.game._rscreen.x+this.musicPos.x;
f=this.pos.y-this.offset.y-
ig.game._rscreen.y+this.musicPos.y+d/2;
b.save();
b.fillStyle="#000000";
b.translate(e,f-2);
b.textAlign="center";
b.fillText(c,0,0);
b.translate(0,2);
b.fillStyle="#617e01";
b.textAlign="center";
b.fillText(c,0,0);
b.restore();
this.closeDown?this.closeImage[1].draw(this.closeRect.x+this.pos.x-this.offset.x-ig.game._rscreen.x,this.closeRect.y+this.pos.y-this.offset.y-ig.game._rscreen.y):this.closeImage[0].draw(this.closeRect.x+this.pos.x-this.offset.x-ig.game._rscreen.x,this.closeRect.y+this.pos.y-this.offset.y-
ig.game._rscreen.y);
this.control.isHome||(this.menuDown?(e=this.menuRect.x+this.pos.x-this.offset.x-ig.game._rscreen.x,f=this.menuRect.y+this.pos.y-this.offset.y-ig.game._rscreen.y,this.menuImage[1].draw(e,f),b=ig.system.context,c=_STRINGS.UI.MENU,b.font="32px komika, Helvetica, Verdana",b.measureText(c),d=b.measureText("m").width,e+=this.menuRect.w/2,f=f+this.menuRect.h/2+d/2):(e=this.menuRect.x+this.pos.x-this.offset.x-ig.game._rscreen.x,f=this.menuRect.y+this.pos.y-this.offset.y-ig.game._rscreen.y,
this.menuImage[0].draw(e,f),b=ig.system.context,c=_STRINGS.UI.MENU,b.font="32px komika, Helvetica, Verdana",b.measureText(c),d=b.measureText("m").width,e+=this.menuRect.w/2,f=f+this.menuRect.h/2+d/2-5),b.save(),b.fillStyle="#000000",b.translate(e,f-2),b.textAlign="center",b.fillText(c,0,0),b.translate(0,2),b.fillStyle="#376000",b.textAlign="center",b.fillText(c,0,0),b.restore());
d=this.sliderKnobImage.width;
b=ig.soundHandler.sfxVolume;
isNaN(b)&&(b=1);
b*=this.soundSliderRect.w-d;
this.sliderKnobImage.draw(this.soundSliderRect.x+
b+this.pos.x-this.offset.x-ig.game._rscreen.x,this.soundSliderRect.y+this.pos.y-this.offset.y-ig.game._rscreen.y);
b=ig.soundHandler.musicVolume;
isNaN(b)&&(b=1);
b*=this.musicSliderRect.w-d;
this.sliderKnobImage.draw(this.musicSliderRect.x+b+this.pos.x-this.offset.x-ig.game._rscreen.x,this.musicSliderRect.y+this.pos.y-this.offset.y-ig.game._rscreen.y)
}
},show:function(){
this.hideDone=this.showDone=this.hidden=!1;
this.offset.y=ig.system.height;
this.tweenObj=this.tween({
offset:{
x:0,y:0
}
},0.5,{
easing:ig.Tween.Easing.Elastic.EaseOut,
entity:this,onComplete:function(){
this.entity.showDone=!0
}
});
this.tweenObj.start()
},hide:function(){
this.hideDone=this.showDone=!1;
this.offset.y=0;
this.tweenObj=this.tween({
offset:{
x:0,y:ig.system.height
}
},0.5,{
easing:ig.Tween.Easing.Elastic.EaseIn,entity:this,onComplete:function(){
this.entity.hideDone=!0;
this.entity.hidden=!0
}
});
this.tweenObj.start()
},update:function(){
this.hidden||(this.tweenObj&&this.tweenObj.update(),this.showDone&&this.checkClicks())
},aabbCheck:function(b,c){
return b.x+b.w>c.x&&
b.x<c.x+c.w&&b.y+b.h>c.y&&b.y<c.y+c.h?!0:!1
},checkClicks:function(){
if(!this.lockToSoundRect&&!this.lockToMusicRect&&this.pointer.firstClick&&!this.pointer.isReleased){
this.pointer.refreshPos();
var b={

};
b.x=this.pointer.pos.x;
b.y=this.pointer.pos.y;
b.w=this.pointer.size.x;
b.h=this.pointer.size.y;
this.aabbCheck(b,this.soundSliderRect)?this.lockToSoundRect=!0:this.aabbCheck(b,this.musicSliderRect)&&(this.lockToMusicRect=!0)
}else this.pointer.isReleased&&(this.lockToMusicRect=this.lockToSoundRect=!1,
this.pointer.refreshPos(),b={

},b.x=this.pointer.pos.x,b.y=this.pointer.pos.y,b.w=this.pointer.size.x,b.h=this.pointer.size.y,this.aabbCheck(b,this.soundSliderRect)?ig.soundHandler.playSound(ig.soundHandler.SOUNDID.button):this.aabbCheck(b,this.musicSliderRect)&&ig.soundHandler.playSound(ig.soundHandler.SOUNDID.button));
if(this.lockToSoundRect){
var b=this.sliderKnobImage.width/2,c=this.pointer.pos.x+this.pointer.size.x/2-this.soundSliderRect.x;
c<b&&(c=b);
c>this.soundSliderRect.w-b&&(c=this.soundSliderRect.w-
b);
c=(c-b)/(this.soundSliderRect.w-b-b);
ig.soundHandler.setSfxVolume(c);
ig.game.savePlayerStats()
}else this.lockToMusicRect&&(b=this.sliderKnobImage.width/2,c=this.pointer.pos.x+this.pointer.size.x/2-this.soundSliderRect.x,c<b&&(c=b),c>this.soundSliderRect.w-b&&(c=this.soundSliderRect.w-b),c=(c-b)/(this.soundSliderRect.w-b-b),ig.soundHandler.setMusicVolume(c),ig.game.savePlayerStats());
this.pointer.refreshPos();
b={

};
b.x=this.pointer.pos.x;
b.y=this.pointer.pos.y;
b.w=this.pointer.size.x;
b.h=this.pointer.size.y;

this.aabbCheck(b,this.closeRect)?(this.closeDown=!1,ig.input.state("click")&&(this.closeDown=!0),ig.input.released("click")&&(this.closeDown=!1,this.hide(),this.control.unpause(),ig.soundHandler.playSound(ig.soundHandler.SOUNDID.button),ig.input.clearPressed())):this.closeDown=!1;
this.control.isHome||(this.aabbCheck(b,this.menuRect)?(this.menuDown=!1,ig.input.state("click")&&(this.menuDown=!0),ig.input.released("click")&&(this.menuDown=!1,this.hide(),ig.game.director.jumpTo(LevelHome),ig.soundHandler.playSound(ig.soundHandler.SOUNDID.button),
ig.input.clearPressed())):this.menuDown=!1)
}
})
});
ig.baked=!0;

ig.module("game.entities.select-city-control").requires("impact.entity").defines(function(){
EntitySelectCityControl=ig.Entity.extend({
zIndex:2E3,bgImage:new ig.Image("media/graphics/game/selectcity/selectcity-bg.png"),roadImage:new ig.Image("media/graphics/game/selectcity/selectcity-road.png"),closeImage:[new ig.Image("media/graphics/game/options/close-up.png"),new ig.Image("media/graphics/game/options/close-down.png")],closeRect:{
x:364,y:110,w:66,h:65
},closeDown:!1,menuImage:[new ig.Image("media/graphics/game/options/menu-up.png"),
new ig.Image("media/graphics/game/options/menu-down.png")],menuRect:{
x:158,y:387,w:168,h:65
},menuDown:!1,signImage:[new ig.Image("media/graphics/game/selectcity/sign-off.png"),new ig.Image("media/graphics/game/selectcity/sign-on.png")],signRects:[{
x:89,y:183,w:82,h:39
},{
x:198,y:183,w:82,h:39
},{
x:307,y:183,w:82,h:39
},{
x:89,y:284,w:82,h:39
},{
x:198,y:284,w:82,h:39
},{
x:307,y:284,w:82,h:39
}],signActivated:[!1,!1,!1,!1,!1,!1],cityCompleted:[!1,!1,!1,!1,!1,!1],signStrings:[],tickImage:new ig.Image("media/graphics/game/selectcity/tick.png"),
tickRects:[{
x:121,y:251,w:18,h:22
},{
x:230,y:251,w:18,h:22
},{
x:344,y:251,w:18,h:22
},{
x:121,y:353,w:18,h:22
},{
x:230,y:353,w:18,h:22
},{
x:344,y:353,w:18,h:22
}],pointer:null,control:null,soundSliderRect:{
x:89,y:224,w:308,h:38
},musicSliderRect:{
x:89,y:340,w:308,h:38
},hidden:!0,lockToSoundRect:!1,lockToMusicRect:!1,showDone:!1,hideDone:!1,showRoadDone:!1,roadAlpha:0,roadOffset:{
x:0,y:0
},signOffset0:{
x:0,y:0
},signOffset1:{
x:0,y:0
},signOffset2:{
x:0,y:0
},signOffset3:{
x:0,y:0
},signOffset4:{
x:0,y:0
},signOffset5:{
x:0,
y:0
},titlePos:{
x:239,y:147
},taxiImage:new ig.Image("media/graphics/game/selectcity/taxi.png"),init:function(b,c,d){
this.signStrings.push(_STRINGS.CITIES.HONGKONG);
this.signStrings.push(_STRINGS.CITIES.TOKYO);
this.signStrings.push(_STRINGS.CITIES.NEWYORK);
this.signStrings.push(_STRINGS.CITIES.LONDON);
this.signStrings.push(_STRINGS.CITIES.PARIS);
this.signStrings.push(_STRINGS.CITIES.MADRID);
this.parent(b,c,d)
},ready:function(){
this.pointer=ig.game.getEntitiesByType(EntityPointer)[0];
(this.control=ig.game.getEntitiesByType(EntityHomeControl)[0])||
(this.control=ig.game.getEntitiesByType(EntityGameControl)[0]);
this.control||(this.control=ig.game.getEntitiesByType(EntityTutorialControl)[0])
},draw:function(){
if(!this.hidden){
ig.system.context.globalAlpha=0.5;
ig.system.context.fillStyle="#000000";
ig.system.context.fillRect(0,0,ig.system.width,ig.system.height);
ig.system.context.globalAlpha=1;
this.bgImage.draw(this.pos.x-this.offset.x-ig.game._rscreen.x,this.pos.y-this.offset.y-ig.game._rscreen.y);
var b=ig.system.context,c=_STRINGS.UI.SELECTCITY;

b.font="34px komika, Helvetica, Verdana";
b.measureText(c);
var d=b.measureText("m").width,e=this.pos.x-this.offset.x-ig.game._rscreen.x+this.titlePos.x,f=this.pos.y-this.offset.y-ig.game._rscreen.y+this.titlePos.y+d/2;
b.save();
b.fillStyle="#000000";
b.translate(e,f-2);
b.textAlign="center";
b.fillText(c,0,0);
b.translate(0,2);
b.fillStyle="#617e01";
b.textAlign="center";
b.fillText(c,0,0);
b.restore();
this.closeDown?this.closeImage[1].draw(this.closeRect.x+this.pos.x-this.offset.x-ig.game._rscreen.x,this.closeRect.y+
this.pos.y-this.offset.y-ig.game._rscreen.y):this.closeImage[0].draw(this.closeRect.x+this.pos.x-this.offset.x-ig.game._rscreen.x,this.closeRect.y+this.pos.y-this.offset.y-ig.game._rscreen.y);
this.menuDown?(e=this.menuRect.x+this.pos.x-this.offset.x-ig.game._rscreen.x,f=this.menuRect.y+this.pos.y-this.offset.y-ig.game._rscreen.y,this.menuImage[1].draw(e,f),b=ig.system.context,c=_STRINGS.UI.MENU,b.font="32px komika, Helvetica, Verdana",b.measureText(c),d=b.measureText("m").width,e+=this.menuRect.w/
2,f=f+this.menuRect.h/2+d/2):(e=this.menuRect.x+this.pos.x-this.offset.x-ig.game._rscreen.x,f=this.menuRect.y+this.pos.y-this.offset.y-ig.game._rscreen.y,this.menuImage[0].draw(e,f),b=ig.system.context,c=_STRINGS.UI.MENU,b.font="32px komika, Helvetica, Verdana",b.measureText(c),d=b.measureText("m").width,e+=this.menuRect.w/2,f=f+this.menuRect.h/2+d/2-5);
b.save();
b.fillStyle="#000000";
b.translate(e,f-2);
b.textAlign="center";
b.fillText(c,0,0);
b.translate(0,2);
b.fillStyle="#376000";
b.textAlign="center";

b.fillText(c,0,0);
b.restore();
ig.system.context.globalAlpha=this.roadAlpha;
this.roadImage.draw(this.roadOffset.x+this.pos.x-this.offset.x-ig.game._rscreen.x,this.roadOffset.y+this.pos.y-this.offset.y-ig.game._rscreen.y);
for(var j=0;
j<this.tickRects.length;
j++){
var l=this.tickRects[j];
this.cityCompleted[j]&&(e=this.roadOffset.x+this.pos.x-this.offset.x-ig.game._rscreen.x,f=this.roadOffset.y+this.pos.y-this.offset.y-ig.game._rscreen.y,this.tickImage.draw(e+l.x,f+l.y))
}for(j=0;
j<this.signRects.length;
j++){
l=
this.signRects[j];
e=this.pos.x-this.offset.x-ig.game._rscreen.x;
f=this.pos.y-this.offset.y-ig.game._rscreen.y;
switch(j){
case 0:f+=this.signOffset0.y;
break;
case 1:f+=this.signOffset1.y;
break;
case 2:f+=this.signOffset2.y;
break;
case 3:f+=this.signOffset3.y;
break;
case 4:f+=this.signOffset4.y;
break;
case 5:f+=this.signOffset5.y
}this.signActivated[j]?this.signImage[1].draw(e+l.x,f+l.y):this.signImage[0].draw(e+l.x,f+l.y);
b=ig.system.context;
c=this.signStrings[j];
b.font="12px komika, Helvetica, Verdana";

b.measureText(c);
d=b.measureText("m").width;
e=e+l.x+l.w/2;
f=f+l.y+l.h/2+d/2-3;
b.save();
b.fillStyle="#ffffff";
b.translate(e,f);
b.textAlign="center";
b.fillText(c,0,0);
b.restore()
}ig.system.context.globalAlpha=1
}
},show:function(){
this.hideDone=this.showDone=this.hidden=!1;
this.roadAlpha=0;
this.offset.y=ig.system.height;
this.tweenObj=this.tween({
offset:{
x:0,y:0
}
},0.5,{
easing:ig.Tween.Easing.Elastic.EaseOut,entity:this,onComplete:function(){
this.entity.showDone=!0
}
});
this.tweenObj.start();
this.tween({

},
0.1,{
entity:this,onComplete:function(){
this.entity.showRoad()
}
}).start();
this.refreshStatus()
},hide:function(){
this.hideDone=this.showDone=!1;
this.offset.y=0;
this.tweenObj=this.tween({
offset:{
x:0,y:ig.system.height
}
},0.5,{
easing:ig.Tween.Easing.Elastic.EaseIn,entity:this,onComplete:function(){
this.entity.hideDone=!0;
this.entity.hidden=!0
}
});
this.tweenObj.start()
},showRoad:function(){
this.showRoadDone=!1;
this.roadAlpha=0.5;
this.roadOffset={
x:0,y:-ig.system.height
};
this.tweenObj=this.tween({
roadAlpha:1,
roadOffset:{
y:0
}
},0.5,{
easing:ig.Tween.Easing.Quadratic.EaseOut,entity:this,onComplete:function(){
this.entity.tweenObj=null
}
});
this.tweenObj.start();
this.signOffset0={
x:0,y:-ig.system.height
};
this.signTweens0=this.tween({
signOffset0:{
y:0
}
},0.5,{
easing:ig.Tween.Easing.Quadratic.EaseOut,delay:0.25,entity:this,onComplete:function(){
this.entity.signTweens0=null
}
});
this.signTweens0.start();
this.signOffset1={
x:0,y:-ig.system.height
};
this.signTweens1=this.tween({
signOffset1:{
y:0
}
},0.5,{
easing:ig.Tween.Easing.Quadratic.EaseOut,
delay:0.35,entity:this,onComplete:function(){
this.entity.signTweens1=null
}
});
this.signTweens1.start();
this.signOffset2={
x:0,y:-ig.system.height
};
this.signTweens2=this.tween({
signOffset2:{
y:0
}
},0.5,{
easing:ig.Tween.Easing.Quadratic.EaseOut,delay:0.45,entity:this,onComplete:function(){
this.entity.signTweens2=null
}
});
this.signTweens2.start();
this.signOffset3={
x:0,y:-ig.system.height
};
this.signTweens3=this.tween({
signOffset3:{
y:0
}
},0.5,{
easing:ig.Tween.Easing.Quadratic.EaseOut,delay:0.55,entity:this,
onComplete:function(){
this.entity.signTweens3=null
}
});
this.signTweens3.start();
this.signOffset4={
x:0,y:-ig.system.height
};
this.signTweens4=this.tween({
signOffset4:{
y:0
}
},0.5,{
easing:ig.Tween.Easing.Quadratic.EaseOut,delay:0.65,entity:this,onComplete:function(){
this.entity.signTweens4=null
}
});
this.signTweens4.start();
this.signOffset5={
x:0,y:-ig.system.height
};
this.signTweens5=this.tween({
signOffset5:{
y:0
}
},0.5,{
easing:ig.Tween.Easing.Quadratic.EaseOut,delay:0.75,entity:this,onComplete:function(){
this.entity.signTweens5=
null;
this.entity.showRoadDone=!0
}
});
this.signTweens5.start()
},update:function(){
if(!this.hidden&&(this.tweenObj&&this.tweenObj.update(),this.signTweens0&&this.signTweens0.update(),this.signTweens1&&this.signTweens1.update(),this.signTweens2&&this.signTweens2.update(),this.signTweens3&&this.signTweens3.update(),this.signTweens4&&this.signTweens4.update(),this.signTweens5&&this.signTweens5.update(),this.showDone&&this.checkClicks(),0<this.tweens.length)){
for(var b=[],c=0;
c<this.tweens.length;
c++)this.tweens[c].update(),
this.tweens[c].complete||b.push(this.tweens[c]);
this.tweens=b
}
},aabbCheck:function(b,c){
return b.x+b.w>c.x&&b.x<c.x+c.w&&b.y+b.h>c.y&&b.y<c.y+c.h?!0:!1
},checkClicks:function(){
this.pointer.refreshPos();
var b={

};
b.x=this.pointer.pos.x;
b.y=this.pointer.pos.y;
b.w=this.pointer.size.x;
b.h=this.pointer.size.y;
this.aabbCheck(b,this.closeRect)?(this.closeDown=!1,ig.input.state("click")&&(this.closeDown=!0),ig.input.released("click")&&(this.closeDown=!1,this.hidden=!0,ig.game.director.jumpTo(LevelHome),ig.soundHandler.playSound(ig.soundHandler.SOUNDID.button),
ig.input.clearPressed())):this.closeDown=!1;
this.aabbCheck(b,this.menuRect)?(this.menuDown=!1,ig.input.state("click")&&(this.menuDown=!0),ig.input.released("click")&&(this.menuDown=!1,this.hide(),ig.game.director.jumpTo(LevelHome),ig.soundHandler.playSound(ig.soundHandler.SOUNDID.button))):this.menuDown=!1;
for(var c=0;
c<this.signRects.length;
c++){
var d=this.signRects[c];
this.signActivated[c]&&ig.input.released("click")&&this.aabbCheck(b,d)&&(ig.game.selectedCity=c,this.hidden=!0,this.control.selectlevel.show(),
ig.soundHandler.playSound(ig.soundHandler.SOUNDID.button))
}
},refreshStatus:function(){
for(var b=0;
b<ig.game.levelStatus.length;
b++){
for(var c=ig.game.levelStatus[b],d=0,e=0;
e<ig.game.levelStatus[b].length;
e++)0<ig.game.levelStatus[b][e]&&(d+=1);
if(0<d&&(this.signActivated[b]=!0,c.length==ig.game.levelList[b].length)){
d=!0;
for(e=0;
e<c.length;
e++)if(2!=c[e]){
d=!1;
break
}d&&(this.cityCompleted[b]=!0)
}
}!1==this.signActivated[0]&&(this.signActivated[0]=!0)
}
})
});
ig.baked=!0;

ig.module("game.entities.select-level-control").requires("impact.entity").defines(function(){
EntitySelectLevelControl=ig.Entity.extend({
zIndex:2E3,bgImage:new ig.Image("media/graphics/game/selectcity/selectcity-bg.png"),closeImage:[new ig.Image("media/graphics/game/options/close-up.png"),new ig.Image("media/graphics/game/options/close-down.png")],closeRect:{
x:364,y:110,w:66,h:65
},closeDown:!1,signStrings:[],buttonImage:new ig.Image("media/graphics/game/selectcity/box.png"),lockImage:new ig.Image("media/graphics/game/selectcity/lock.png"),
tickImage:new ig.Image("media/graphics/game/selectcity/tick.png"),buttonRects:[{
x:87,y:278,w:50,h:50
},{
x:152,y:278,w:50,h:50
},{
x:217,y:278,w:50,h:50
},{
x:283,y:278,w:50,h:50
},{
x:350,y:278,w:50,h:50
}],buttonOffset0:{
x:0,y:0
},buttonOffset1:{
x:0,y:0
},buttonOffset2:{
x:0,y:0
},buttonOffset3:{
x:0,y:0
},buttonOffset4:{
x:0,y:0
},buttonOffset5:{
x:0,y:0
},buttonOffset6:{
x:0,y:0
},buttonOffset7:{
x:0,y:0
},buttonOffset8:{
x:0,y:0
},buttonOffset9:{
x:0,y:0
},buttonStatus:[1,0,0,0,0,0,0,0,0,0],buttonCount:0,tickRect:{
x:29,
y:28,w:19,h:22
},lockRect:{
x:36,y:35,w:12,h:14
},pointer:null,control:null,soundSliderRect:{
x:89,y:224,w:308,h:38
},musicSliderRect:{
x:89,y:340,w:308,h:38
},hidden:!0,showDone:!1,hideDone:!1,titlePos:{
x:239,y:147
},countPos:{
x:239,y:185
},init:function(b,c,d){
this.signStrings.push(_STRINGS.CITIES.HONGKONG);
this.signStrings.push(_STRINGS.CITIES.TOKYO);
this.signStrings.push(_STRINGS.CITIES.NEWYORK);
this.signStrings.push(_STRINGS.CITIES.LONDON);
this.signStrings.push(_STRINGS.CITIES.PARIS);
this.signStrings.push(_STRINGS.CITIES.MADRID);

this.parent(b,c,d)
},ready:function(){
this.pointer=ig.game.getEntitiesByType(EntityPointer)[0];
(this.control=ig.game.getEntitiesByType(EntityHomeControl)[0])||(this.control=ig.game.getEntitiesByType(EntityGameControl)[0]);
this.control||(this.control=ig.game.getEntitiesByType(EntityTutorialControl)[0])
},draw:function(){
if(!this.hidden){
ig.system.context.globalAlpha=0.5;
ig.system.context.fillStyle="#000000";
ig.system.context.fillRect(0,0,ig.system.width,ig.system.height);
ig.system.context.globalAlpha=
1;
this.bgImage.draw(this.pos.x-this.offset.x-ig.game._rscreen.x,this.pos.y-this.offset.y-ig.game._rscreen.y);
var b=ig.system.context,c=this.signStrings[ig.game.selectedCity];
b.font="34px komika, Helvetica, Verdana";
b.measureText(c);
var d=b.measureText("m").width,e=this.pos.x-this.offset.x-ig.game._rscreen.x+this.titlePos.x,f=this.pos.y-this.offset.y-ig.game._rscreen.y+this.titlePos.y+d/2;
b.save();
b.fillStyle="#000000";
b.translate(e,f-2);
b.textAlign="center";
b.fillText(c,0,0);
b.translate(0,2);
b.fillStyle=
"#617e01";
b.textAlign="center";
b.fillText(c,0,0);
b.restore();
c=this.buttonCount+"/"+this.buttonRects.length;
b.font="34px komika, Helvetica, Verdana";
b.measureText(c);
d=b.measureText("m").width;
e=this.pos.x-this.offset.x-ig.game._rscreen.x+this.countPos.x;
f=this.pos.y-this.offset.y-ig.game._rscreen.y+this.countPos.y+d/2;
b.save();
b.fillStyle="#000000";
b.translate(e,f);
b.fillStyle="#fff799";
b.textAlign="center";
b.fillText(c,0,0);
b.restore();
this.closeDown?this.closeImage[1].draw(this.closeRect.x+this.pos.x-
this.offset.x-ig.game._rscreen.x,this.closeRect.y+this.pos.y-this.offset.y-ig.game._rscreen.y):this.closeImage[0].draw(this.closeRect.x+this.pos.x-this.offset.x-ig.game._rscreen.x,this.closeRect.y+this.pos.y-this.offset.y-ig.game._rscreen.y);
for(var j=0;
j<this.buttonRects.length;
j++){
var l=this.buttonRects[j],e=this.pos.x-this.offset.x-ig.game._rscreen.x,f=this.pos.y-this.offset.y-ig.game._rscreen.y;
switch(j){
case 0:f+=this.buttonOffset0.y;
break;
case 1:f+=this.buttonOffset1.y;
break;
case 2:f+=this.buttonOffset2.y;

break;
case 3:f+=this.buttonOffset3.y;
break;
case 4:f+=this.buttonOffset4.y;
break;
case 5:f+=this.buttonOffset5.y;
break;
case 6:f+=this.buttonOffset6.y;
break;
case 7:f+=this.buttonOffset7.y;
break;
case 8:f+=this.buttonOffset8.y;
break;
case 9:f+=this.buttonOffset9.y
}this.buttonImage.draw(e+l.x,f+l.y);
0==this.buttonStatus[j]?this.lockImage.draw(this.lockRect.x+e+l.x,this.lockRect.y+f+l.y):2==this.buttonStatus[j]&&this.tickImage.draw(this.tickRect.x+e+l.x,this.tickRect.y+f+l.y);
b=ig.system.context;
c=j+1;
b.font=
"32px komika, Helvetica, Verdana";
b.measureText(c);
d=b.measureText("m").width;
e=e+l.x+l.w/2;
f=f+l.y+l.h/2+d/2-8;
b.save();
b.fillStyle="#f26522";
b.strokeStyle="#ffffff";
b.lineWidth=6;
b.translate(e,f);
b.textAlign="center";
b.strokeText(c,0,0);
b.fillText(c,0,0);
b.restore()
}
}
},show:function(){
this.hideDone=this.showDone=this.hidden=!1;
this.roadAlpha=0;
this.offset.y=ig.system.height;
this.tweenObj=this.tween({
offset:{
x:0,y:0
}
},0.5,{
easing:ig.Tween.Easing.Elastic.EaseOut,entity:this,onComplete:function(){
this.entity.showDone=
!0;
this.entity.showRoad()
}
});
this.tweenObj.start();
this.refreshStatus()
},hide:function(){
this.hideDone=this.showDone=!1;
this.offset.y=0;
this.tweenObj=this.tween({
offset:{
x:0,y:ig.system.height
}
},0.5,{
easing:ig.Tween.Easing.Elastic.EaseIn,entity:this,onComplete:function(){
this.entity.hideDone=!0;
this.entity.hidden=!0
}
});
this.tweenObj.start()
},showRoad:function(){
this.showRoadDone=!1;
this.roadAlpha=0;
this.tweenObj=this.tween({
roadAlpha:1
},0.5,{
easing:ig.Tween.Easing.Quadratic.EaseOut,entity:this,onComplete:function(){
this.entity.showRoadDone=
!0
}
});
this.tweenObj.start()
},update:function(){
this.hidden||(this.tweenObj&&this.tweenObj.update(),this.showDone&&this.checkClicks())
},aabbCheck:function(b,c){
return b.x+b.w>c.x&&b.x<c.x+c.w&&b.y+b.h>c.y&&b.y<c.y+c.h?!0:!1
},checkClicks:function(){
this.pointer.refreshPos();
var b={

};
b.x=this.pointer.pos.x;
b.y=this.pointer.pos.y;
b.w=this.pointer.size.x;
b.h=this.pointer.size.y;
this.aabbCheck(b,this.closeRect)?(this.closeDown=!1,ig.input.state("click")&&(this.closeDown=!0),ig.input.released("click")&&
(this.closeDown=!1,this.hidden=!0,this.control.selectcity.show(),ig.soundHandler.playSound(ig.soundHandler.SOUNDID.button),ig.input.clearPressed())):this.closeDown=!1;
if(ig.input.released("click"))for(var c=0;
c<this.buttonRects.length;
c++){
var d=this.buttonRects[c];
1<=this.buttonStatus[c]&&this.aabbCheck(b,d)&&(ig.game.selectedLevel=c,this.hide(),ig.game.gotoLevel(ig.game.selectedCity,ig.game.selectedLevel),ig.soundHandler.playSound(ig.soundHandler.SOUNDID.button))
}
},refreshStatus:function(){
for(var b=
ig.game.levelStatus[ig.game.selectedCity],c=0;
c<this.buttonStatus.length;
c++)this.buttonStatus[c]=0,c<b.length&&(this.buttonStatus[c]=b[c]);
0==b.length&&(this.buttonStatus[0]=1);
for(c=this.buttonCount=0;
c<this.buttonStatus.length;
c++)2==this.buttonStatus[c]&&this.buttonCount++
}
})
});
ig.baked=!0;

ig.module("game.entities.home-control").requires("impact.entity","game.entities.button-more-games","game.entities.settings-control","game.entities.select-city-control","game.entities.select-level-control").defines(function(){
EntityHomeControl=ig.Entity.extend({
zIndex:100,isHome:!0,bgImage:new ig.Image("media/graphics/game/bg.jpg"),titleImage:new ig.Image("media/graphics/game/mainmenu/title.png"),titlePos:{
x:97,y:6
},titleOffset:{
x:0,y:0
},titleTween:null,mainmenu1Image:new ig.Image("media/graphics/game/mainmenu/mainmenu-bg1.png"),
mainmenu1Alpha:1,mainmenu1Tween:null,mainmenu2Image:new ig.Image("media/graphics/game/mainmenu/mainmenu-bg2.png"),mainmenu2Offset:{
x:0,y:0
},mainmenu2Tween:null,mainmenu3Image:new ig.Image("media/graphics/game/mainmenu/mainmenu-bg3.png"),mainmenu3Offset:{
x:0,y:0
},mainmenu3Tween:null,playImage:[new ig.Image("media/graphics/game/mainmenu/play-up.png"),new ig.Image("media/graphics/game/mainmenu/play-down.png")],playRect:{
x:205,y:512,w:74,h:78
},playDown:!1,optionsImage:[new ig.Image("media/graphics/game/mainmenu/options-up.png"),
new ig.Image("media/graphics/game/mainmenu/options-down.png")],optionsRect:{
x:291,y:558,w:73,h:78
},optionsDown:!1,moregamesImage:[new ig.Image("media/graphics/game/mainmenu/moregames-up.png"),new ig.Image("media/graphics/game/mainmenu/moregames-down.png")],moregamesRect:{
x:120,y:558,w:73,h:79
},moregamesDown:!1,pointer:null,moregames:null,settings:null,selectcity:null,selectlevel:null,menuPaused:!1,tutorialTween:null,tutorialOffset:{
x:0,y:0
},drawTutorialPromptFlag:!1,showTutorialPromptDone:!1,tutorialYesRect:{
x:100,
y:390,w:100,h:50
},tutorialNoRect:{
x:280,y:390,w:100,h:50
},init:function(b,c,d){
this.parent(b,c,d);
ig.global.wm||(0<ig.soundHandler.musicVolume?ig.soundHandler.bgmPlaying||ig.soundHandler.playBackgroundMusic():ig.soundHandler.stopBackgroundMusic())
},ready:function(){
this.pointer=ig.game.getEntitiesByType(EntityPointer)[0];
this.moregames=ig.game.spawnEntity(EntityButtonMoreGames,this.moregamesRect.x,this.moregamesRect.y);
this.moregames.divLayerName="more-games";
this.moregames.size.x=this.moregamesRect.w;

this.moregames.size.y=this.moregamesRect.h;
this.moregames.ready();
this.settings=ig.game.spawnEntity(EntitySettingsControl,0,0);
this.settings.ready();
this.selectcity=ig.game.spawnEntity(EntitySelectCityControl,0,0);
this.selectcity.ready();
this.selectlevel=ig.game.spawnEntity(EntitySelectLevelControl,0,0);
this.selectlevel.ready();
ig.game.sortEntitiesDeferred();
ig.global.wm||(0<ig.soundHandler.musicVolume?ig.soundHandler.bgmPlaying||ig.soundHandler.playBackgroundMusic():ig.soundHandler.stopBackgroundMusic(),
this.showTitle())
},draw:function(){
this.bgImage.draw(this.pos.x-this.offset.x-ig.game._rscreen.x,this.pos.y-this.offset.y-ig.game._rscreen.y);
ig.system.context.globalAlpha=this.mainAlpha;
this.mainmenu1Image.draw(this.pos.x-this.offset.x-ig.game._rscreen.x,this.pos.y-this.offset.y-ig.game._rscreen.y);
ig.system.context.globalAlpha=1;
this.mainmenu2Image.draw(this.mainmenu2Offset.x+this.pos.x-this.offset.x-ig.game._rscreen.x,this.mainmenu2Offset.y+this.pos.y-this.offset.y-ig.game._rscreen.y);
this.mainmenu3Image.draw(this.mainmenu3Offset.x+
this.pos.x-this.offset.x-ig.game._rscreen.x,this.mainmenu3Offset.y+this.pos.y-this.offset.y-ig.game._rscreen.y);
this.titleImage.draw(this.titlePos.x+this.titleOffset.x+this.pos.x-this.offset.x-ig.game._rscreen.x,this.titlePos.y+this.titleOffset.y+this.pos.y-this.offset.y-ig.game._rscreen.y);
this.playDown?this.playImage[1].draw(this.playRect.x+this.pos.x-this.offset.x-ig.game._rscreen.x,this.playRect.y+this.pos.y-this.offset.y-ig.game._rscreen.y):this.playImage[0].draw(this.playRect.x+this.pos.x-this.offset.x-
ig.game._rscreen.x,this.playRect.y+this.pos.y-this.offset.y-ig.game._rscreen.y);
this.optionsDown?this.optionsImage[1].draw(this.optionsRect.x+this.pos.x-this.offset.x-ig.game._rscreen.x,this.optionsRect.y+this.pos.y-this.offset.y-ig.game._rscreen.y):this.optionsImage[0].draw(this.optionsRect.x+this.pos.x-this.offset.x-ig.game._rscreen.x,this.optionsRect.y+this.pos.y-this.offset.y-ig.game._rscreen.y);
this.moregamesDown?this.moregamesImage[1].draw(this.moregamesRect.x+this.pos.x-this.offset.x-ig.game._rscreen.x,
this.moregamesRect.y+this.pos.y-this.offset.y-ig.game._rscreen.y):this.moregamesImage[0].draw(this.moregamesRect.x+this.pos.x-this.offset.x-ig.game._rscreen.x,this.moregamesRect.y+this.pos.y-this.offset.y-ig.game._rscreen.y);
this.drawTutorialPromptFlag&&this.drawTutorialPrompt()
},playGame:function(){
this.moregames.hide();
ig.game.director.jumpTo(LevelGame)
},playTutorial:function(){
this.moregames.hide();
ig.game.director.jumpTo(LevelTutorial)
},pause:function(){
this.menuPaused=!0;
this.moregames.hide()
},
unpause:function(){
this.menuPaused=!1;
this.moregames.show()
},update:function(){
this.drawTutorialPromptFlag&&this.updateTutorialPrompt();
this.titleTween&&this.titleTween.update();
this.mainmenu1Tween&&this.mainmenu1Tween.update();
this.mainmenu2Tween&&this.mainmenu2Tween.update();
this.mainmenu3Tween&&this.mainmenu3Tween.update();
this.menuPaused||this.checkMainClicks()
},aabbCheck:function(b,c){
return b.x+b.w>c.x&&b.x<c.x+c.w&&b.y+b.h>c.y&&b.y<c.y+c.h?!0:!1
},checkMainClicks:function(){
this.pointer.refreshPos();

var b={

};
b.x=this.pointer.pos.x;
b.y=this.pointer.pos.y;
b.w=this.pointer.size.x;
b.h=this.pointer.size.y;
this.aabbCheck(b,this.playRect)?(this.playDown=!1,ig.input.state("click")&&(this.playDown=!0),ig.input.released("click")&&(this.selectcity.show(),this.moregames.hide(),this.pause(),ig.soundHandler.playSound(ig.soundHandler.SOUNDID.button))):this.playDown=!1;
this.aabbCheck(b,this.optionsRect)?(this.optionsDown=!1,ig.input.state("click")&&(this.optionsDown=!0),ig.input.released("click")&&(this.settings.show(),
this.moregames.hide(),this.pause(),ig.soundHandler.playSound(ig.soundHandler.SOUNDID.button))):this.optionsDown=!1
},drawTutorialPrompt:function(){
var b=ig.system.context,c=ig.system.width/8+this.tutorialOffset.x,d=250+this.tutorialOffset.y,e=6*ig.system.width/8;
b.fillStyle="#59d3ef";
b.strokeStyle="#ffffff";
b.lineWidth=10;
b.globalAlpha=0.5;
this.roundRect(b,c,d,e,200,10,!0,!0);
b.globalAlpha=1;
b.strokeStyle="#59d3ef";
this.roundRect(b,c,d,e,200,10,!0,!1);
b.font="38px grobold, Helvetica, Verdana";
b.fillStyle=
"#ffffff";
var f=_STRINGS.Tutorial.WouldYou1;
ig.system.context.measureText(f);
ig.system.context.measureText("m");
var j=c+e/2,l=d+50-5;
b.save();
b.translate(j,l);
b.textAlign="center";
b.fillText(f,0,0);
b.restore();
f=_STRINGS.Tutorial.WouldYou2;
ig.system.context.measureText(f);
ig.system.context.measureText("m");
j=c+e/2;
l=d+100-10;
b.save();
b.translate(j,l);
b.textAlign="center";
b.fillText(f,0,0);
b.restore();
b.font="38px grobold, Helvetica, Verdana";
b.fillStyle="#ffffff";
f=_STRINGS.Tutorial.YES;
ig.system.context.measureText(f);

ig.system.context.measureText("m");
j=this.tutorialOffset.x+this.tutorialYesRect.x+this.tutorialYesRect.w/2;
l=this.tutorialOffset.y+this.tutorialYesRect.y+this.tutorialYesRect.h/2;
b.save();
b.translate(j,l);
b.textAlign="center";
b.fillText(f,0,0);
b.restore();
f=_STRINGS.Tutorial.NO;
ig.system.context.measureText(f);
ig.system.context.measureText("m");
j=this.tutorialOffset.x+this.tutorialNoRect.x+this.tutorialNoRect.w/2;
l=this.tutorialOffset.y+this.tutorialNoRect.y+this.tutorialNoRect.h/2;
b.save();
b.translate(j,
l);
b.textAlign="center";
b.fillText(f,0,0);
b.restore()
},updateTutorialPrompt:function(){
if(this.showTutorialPromptDone){
var b=!1;
this.pointer.refreshPos();
var c={

};
c.x=this.pointer.pos.x;
c.y=this.pointer.pos.y;
c.w=this.pointer.size.x;
c.h=this.pointer.size.y;
!b&&this.aabbCheck(c,this.tutorialYesRect)&&(ig.input.released("click")&&(this.playTutorial(),ig.soundHandler.playSound(ig.soundHandler.SOUNDID.button),ig.input.clearPressed()),b=!0);
!b&&this.aabbCheck(c,this.tutorialNoRect)&&ig.input.released("click")&&
(this.drawTutorialPromptFlag=!1,this.unpause(),ig.soundHandler.playSound(ig.soundHandler.SOUNDID.button),ig.input.clearPressed())
}else this.tutorialTween.update()
},showTutorialPrompt:function(){
this.drawTutorialPromptFlag=!0;
this.showTutorialPromptDone=!1;
this.tutorialOffset.y=-ig.system.height;
this.tutorialTween=this.tween({
tutorialOffset:{
x:0,y:0
}
},0.5,{
easing:ig.Tween.Easing.Elastic.EaseOut,entity:this,onComplete:function(){
this.entity.showTutorialPromptDone=!0
}
});
this.tutorialTween.start()
},roundRect:function(b,
c,d,e,f,j,l,n){
"undefined"==typeof n&&(n=!0);
"undefined"===typeof j&&(j=5);
b.beginPath();
b.moveTo(c+j,d);
b.lineTo(c+e-j,d);
b.quadraticCurveTo(c+e,d,c+e,d+j);
b.lineTo(c+e,d+f-j);
b.quadraticCurveTo(c+e,d+f,c+e-j,d+f);
b.lineTo(c+j,d+f);
b.quadraticCurveTo(c,d+f,c,d+f-j);
b.lineTo(c,d+j);
b.quadraticCurveTo(c,d,c+j,d);
b.closePath();
n&&b.stroke();
l&&b.fill()
},showTitle:function(){
this.titleOffset.y=-this.titleImage.height;
this.titleTween=this.tween({
titleOffset:{
x:0,y:0
}
},0.5,{
easing:ig.Tween.Easing.Elastic.EaseOut,
entity:this,onComplete:function(){
this.entity.titleTween=null
}
});
this.titleTween.start();
this.mainmenu1Alpha=0;
this.mainmenu1Tween=this.tween({
mainmenu1Alpha:1
},0.5,{
easing:ig.Tween.Easing.Quadratic.EaseIn,entity:this,onComplete:function(){
this.entity.mainmenu1Tween=null
}
});
this.mainmenu1Tween.start();
this.mainmenu2Offset={
x:0,y:-ig.system.height
};
this.mainmenu2Tween=this.tween({
mainmenu2Offset:{
x:0,y:0
}
},0.5,{
easing:ig.Tween.Easing.Quadratic.EaseIn,entity:this,onComplete:function(){
this.entity.mainmenu2Tween=
null
}
});
this.mainmenu2Tween.start();
this.mainmenu3Offset={
x:0,y:-ig.system.height
};
this.mainmenu3Tween=this.tween({
mainmenu3Offset:{
x:0,y:0
}
},0.5,{
easing:ig.Tween.Easing.Quadratic.EaseIn,delay:0.25,entity:this,onComplete:function(){
this.entity.mainmenu3Tween=null
}
});
this.mainmenu3Tween.start()
}
})
});
ig.baked=!0;

ig.module("game.levels.home").requires("impact.image","game.entities.home-control","game.entities.pointer-selector").defines(function(){
LevelHome={
entities:[{
type:"EntityHomeControl",x:0,y:0
},{
type:"EntityPointerSelector",x:0,y:0
}],layer:[]
}
});
ig.baked=!0;

ig.module("game.entities.game-ui").requires("impact.entity").defines(function(){
EntityGameUi=ig.Entity.extend({
zIndex:2E3,fingerImage:new ig.Image("media/graphics/game/ingameui/finger.png"),fingerPos:{
x:-100,y:-100
},fingerAlpha:1,signImage:new ig.Image("media/graphics/game/ingameui/sign.png"),signPos:{
x:240,y:-60
},signAlpha:1,signTime:0,signStrings:[],winImage:new ig.Image("media/graphics/game/ingameui/win/win-icon.png"),failImage:new ig.Image("media/graphics/game/ingameui/win/lose-icon.png"),settingsImage:[new ig.Image("media/graphics/game/ingameui/option-down.png"),
new ig.Image("media/graphics/game/ingameui/option-up.png")],homeImage:[new ig.Image("media/graphics/game/ingameui/quit-down.png"),new ig.Image("media/graphics/game/ingameui/quit-up.png")],muteImage:[new ig.Image("media/graphics/game/ingameui/mute-down.png"),new ig.Image("media/graphics/game/ingameui/sound-up.png")],playImage:[new ig.Image("media/graphics/game/ingameui/play-down.png"),new ig.Image("media/graphics/game/ingameui/play-up.png")],forwardImage:[new ig.Image("media/graphics/game/ingameui/forward-down.png"),
new ig.Image("media/graphics/game/ingameui/forward-up.png")],stopImage:[new ig.Image("media/graphics/game/ingameui/stop-down.png"),new ig.Image("media/graphics/game/ingameui/stop-up.png")],replayImage:[new ig.Image("media/graphics/game/ingameui/replay-down.png"),new ig.Image("media/graphics/game/ingameui/replay-up.png")],hintImage:[new ig.Image("media/graphics/game/ingameui/hint-down.png"),new ig.Image("media/graphics/game/ingameui/hint-up.png")],winNextImage:[new ig.Image("media/graphics/game/ingameui/win/next-down.png"),
new ig.Image("media/graphics/game/ingameui/win/next-up.png")],winReplayImage:[new ig.Image("media/graphics/game/ingameui/win/win-replay-down.png"),new ig.Image("media/graphics/game/ingameui/win/win-replay-up.png")],settingsRect:{
x:2,y:572,w:67,h:66
},homeRect:{
x:7,y:510,w:48,h:51
},muteRect:{
x:7,y:452,w:48,h:50
},playRect:{
x:205,y:560,w:73,h:78
},forwardRect:{
x:284,y:560,w:74,h:78
},stopRect:{
x:124,y:560,w:73,h:78
},replayRect:{
x:205,y:560,w:73,h:78
},hintRect:{
x:410,y:572,w:67,h:68
},winNextRect:{
x:284,
y:555,w:74,h:78
},winReplayRect:{
x:124,y:555,w:73,h:78
},settingsOffset:{
x:0,y:0
},homeOffset:{
x:0,y:0
},muteOffset:{
x:0,y:0
},playOffset:{
x:0,y:0
},forwardOffset:{
x:0,y:0
},stopOffset:{
x:0,y:0
},replayOffset:{
x:0,y:0
},hintOffset:{
x:0,y:0
},winNextOffset:{
x:0,y:0
},winReplayOffset:{
x:0,y:0
},settingsUp:!0,homeUp:!0,muteUp:!0,playUp:!0,forwardUp:!0,stopUp:!0,replayUp:!0,hintUp:!0,winNextUp:!0,winReplayUp:!0,showSettingsFlag:!1,homeAlpha:0,muteAlpha:0,showFingerFlag:!1,showFingerTime:0,showPlayPointer:!1,showGameWonFlag:!1,
showGameWonDone:!1,showGameWonTime:0,gameWonIconAlpha:0,gameWonSoundPlayed:!1,showGameFailedFlag:!1,showGameFailedDone:!1,showGameFailedTime:0,gameFailedIconAlpha:0,gameFailedSoundPlayed:!1,playAlpha:0.5,forwardAlpha:0.5,stopAlpha:0.5,replayAlpha:0,winNextAlpha:0,winReplayAlpha:0,hintWindowRect:{
x:107,y:175,w:252,h:262
},hintButtonRect:{
x:155,y:294,w:159,h:110
},hintCloseRect:{
x:310,y:176,w:54,h:56
},hintCounterRect:{
x:187,y:230,w:92,h:58
},hintTitlePos:{
x:226,y:203
},hintAlpha:1,hintWindowImage:new ig.Image("media/graphics/game/ingameui/hint-window/hint-win-bg.png"),
hintButtonImage:new ig.Image("media/graphics/game/ingameui/hint-window/hint-win-button.png"),hintCloseImage:new ig.Image("media/graphics/game/ingameui/hint-window/hint-win-close.png"),showHintFlag:!1,control:null,pointer:null,init:function(b,c,d){
this.parent(b,c,d);
this.signStrings.push(_STRINGS.CITIES.HONGKONG);
this.signStrings.push(_STRINGS.CITIES.TOKYO);
this.signStrings.push(_STRINGS.CITIES.NEWYORK);
this.signStrings.push(_STRINGS.CITIES.LONDON);
this.signStrings.push(_STRINGS.CITIES.PARIS);
this.signStrings.push(_STRINGS.CITIES.MADRID)
},
ready:function(){
(this.control=ig.game.getEntitiesByType(EntityGameControl)[0])||(this.control=ig.game.getEntitiesByType(EntityTutorialControl)[0]);
this.pointer=ig.game.getEntitiesByType(EntityPointer)[0];
ig.game.sortEntitiesDeferred();
ig.game.muted=!1;
0==ig.soundHandler.sfxVolume&&0==ig.soundHandler.musicVolume&&(ig.game.muted=!0,this.muteUp=!1);
0==ig.game.selectedCity&&0==ig.game.selectedLevel&&(this.showFingerTime=ig.system.clock.delta(),this.showFingerFlag=!0)
},draw:function(){
if(this.control.gameFailed||
this.control.gameWon)ig.system.context.globalAlpha=0.25,ig.system.context.fillStyle="#000000",ig.system.context.fillRect(0,0,ig.system.width,ig.system.height),ig.system.context.globalAlpha=1;
ig.system.context.fillStyle="#ffffff";
ig.system.context.font="48px grobold, Helvetica, Verdana";
this.settingsUp?this.settingsImage[1].draw(this.settingsOffset.x+this.settingsRect.x,this.settingsOffset.y+this.settingsRect.y):this.settingsImage[0].draw(this.settingsOffset.x+this.settingsRect.x,this.settingsOffset.y+
this.settingsRect.y);
ig.system.context.globalAlpha=this.homeAlpha;
this.homeUp?this.homeImage[1].draw(this.homeOffset.x+this.homeRect.x,this.homeOffset.y+this.homeRect.y):this.homeImage[0].draw(this.homeOffset.x+this.homeRect.x,this.homeOffset.y+this.homeRect.y);
ig.system.context.globalAlpha=this.muteAlpha;
this.muteUp?this.muteImage[1].draw(this.muteOffset.x+this.muteRect.x,this.muteOffset.y+this.muteRect.y):this.muteImage[0].draw(this.muteOffset.x+this.muteRect.x,this.muteOffset.y+this.muteRect.y);

ig.system.context.globalAlpha=this.playAlpha;
this.playUp?this.playImage[1].draw(this.playOffset.x+this.playRect.x,this.playOffset.y+this.playRect.y):this.playImage[0].draw(this.playOffset.x+this.playRect.x,this.playOffset.y+this.playRect.y);
ig.system.context.globalAlpha=this.forwardAlpha;
this.forwardUp?this.forwardImage[1].draw(this.forwardOffset.x+this.forwardRect.x,this.forwardOffset.y+this.forwardRect.y):this.forwardImage[0].draw(this.forwardOffset.x+this.forwardRect.x,this.forwardOffset.y+this.forwardRect.y);

ig.system.context.globalAlpha=this.stopAlpha;
this.stopUp?this.stopImage[1].draw(this.stopOffset.x+this.stopRect.x,this.stopOffset.y+this.stopRect.y):this.stopImage[0].draw(this.stopOffset.x+this.stopRect.x,this.stopOffset.y+this.stopRect.y);
ig.system.context.globalAlpha=this.replayAlpha;
this.replayUp?this.replayImage[1].draw(this.replayOffset.x+this.replayRect.x,this.replayOffset.y+this.replayRect.y):this.replayImage[0].draw(this.replayOffset.x+this.replayRect.x,this.replayOffset.y+this.replayRect.y);

ig.system.context.globalAlpha=this.winReplayAlpha;
this.winReplayUp?this.winReplayImage[1].draw(this.winReplayOffset.x+this.winReplayRect.x,this.winReplayOffset.y+this.winReplayRect.y):this.winReplayImage[0].draw(this.winReplayOffset.x+this.winReplayRect.x,this.winReplayOffset.y+this.winReplayRect.y);
ig.system.context.globalAlpha=this.winNextAlpha;
this.winNextUp?this.winNextImage[1].draw(this.winNextOffset.x+this.winNextRect.x,this.winNextOffset.y+this.winNextRect.y):this.winNextImage[0].draw(this.winNextOffset.x+
this.winNextRect.x,this.winNextOffset.y+this.winNextRect.y);
ig.system.context.globalAlpha=this.hintAlpha;
this.hintUp?this.hintImage[1].draw(this.hintOffset.x+this.hintRect.x,this.hintOffset.y+this.hintRect.y):this.hintImage[0].draw(this.hintOffset.x+this.hintRect.x,this.hintOffset.y+this.hintRect.y);
ig.system.context.globalAlpha=1;
this.showHintFlag&&this.drawHints();
if(this.control.gamePaused){
ig.system.context.globalAlpha=0.5;
ig.system.context.fillStyle="#000000";
ig.system.context.fillRect(0,0,ig.system.width,
ig.system.height);
ig.system.context.globalAlpha=1;
ig.system.context.fillStyle="#ffffff";
ig.system.context.font="28px grobold, Helvetica, Verdana";
var b=_STRINGS.UI.Paused,c=ig.system.context.measureText(b).width,d=ig.system.context.measureText("m").width;
ig.system.context.fillText(b,(ig.system.width-c)/2,(ig.system.height+d)/2);
ig.system.context.globalAlpha=this.pauseImageAlpha
}ig.system.context.globalAlpha=1;
this.drawFinger();
this.drawSign();
this.drawGameWon();
this.drawGameFailed()
},aabbCheck:function(b,
c){
return b.x+b.w>c.x&&b.x<c.x+c.w&&b.y+b.h>c.y&&b.y<c.y+c.h?!0:!1
},checkMainClicks:function(){
if(!this.showHintFlag&&!this.control.tapDragged){
this.pointer.refreshPos();
var b={

};
b.x=this.pointer.pos.x;
b.y=this.pointer.pos.y;
b.w=this.pointer.size.x;
b.h=this.pointer.size.y;
ig.input.state("click")&&(this.settingsUp=this.aabbCheck(b,this.settingsRect)?!1:!0,1==this.muteAlpha&&1==this.homeAlpha&&(this.aabbCheck(b,this.muteRect)?this.muteUp=!1:ig.game.muted||(this.muteUp=!0),this.homeUp=this.aabbCheck(b,
this.homeRect)?!1:!0),1==this.stopAlpha&&(this.stopUp=this.aabbCheck(b,this.stopRect)?!1:!0),1==this.playAlpha&&this.aabbCheck(b,this.playRect)&&this.playUp&&(this.playUp=!1,ig.soundHandler.playSound(ig.soundHandler.SOUNDID.button),this.control.playGame(),this.forwardUp=!0),1==this.replayAlpha&&(this.replayUp=this.aabbCheck(b,this.replayRect)?!1:!0),1==this.forwardAlpha&&this.aabbCheck(b,this.forwardRect)&&this.forwardUp&&(this.forwardUp=!1,ig.soundHandler.playSound(ig.soundHandler.SOUNDID.button),
this.control.playGameFast(),this.playUp=!0),1==this.winReplayAlpha&&(this.winReplayUp=this.aabbCheck(b,this.winReplayRect)?!1:!0),1==this.winNextAlpha&&(this.winNextUp=this.aabbCheck(b,this.winNextRect)?!1:!0),1==this.hintAlpha&&(this.hintUp=this.aabbCheck(b,this.hintRect)?!1:!0));
ig.input.released("click")&&(this.aabbCheck(b,this.settingsRect)&&(this.settingsUp=!0,this.showSettingsFlag?this.hideSettings():(this.showSettings(),this.showSign()),ig.soundHandler.playSound(ig.soundHandler.SOUNDID.button)),
1==this.muteAlpha&&1==this.homeAlpha&&(this.aabbCheck(b,this.muteRect)&&(ig.game.muted?(this.muteUp=!0,ig.soundHandler.setMusicVolume(ig.game.musicVolume),ig.soundHandler.setSfxVolume(ig.game.sfxVolume),ig.game.muted=!1,ig.soundHandler.playSound(ig.soundHandler.SOUNDID.button)):(this.muteUp=!1,ig.game.musicVolume=ig.soundHandler.musicVolume,ig.game.sfxVolume=ig.soundHandler.sfxVolume,ig.game.muted=!0,ig.soundHandler.setMusicVolume(0),ig.soundHandler.setSfxVolume(0)),ig.game.savePlayerStats()),this.aabbCheck(b,
this.homeRect)&&(ig.soundHandler.playSound(ig.soundHandler.SOUNDID.button),this.homeUp=!0,ig.game.director.jumpTo(LevelHome))),1==this.stopAlpha&&this.aabbCheck(b,this.stopRect)&&(this.stopUp=!0,ig.soundHandler.playSound(ig.soundHandler.SOUNDID.button),this.control.stopGame(),this.forwardUp=this.playUp=!0),1==this.playAlpha&&this.aabbCheck(b,this.playRect),1==this.forwardAlpha&&this.aabbCheck(b,this.forwardRect),1==this.replayAlpha&&this.aabbCheck(b,this.replayRect)&&(this.replayUp=!0,ig.soundHandler.playSound(ig.soundHandler.SOUNDID.button),
this.control.stopGame(),this.forwardUp=this.playUp=!0,this.hideGameFailed()),1==this.hintAlpha&&this.aabbCheck(b,this.hintRect)&&(this.hintUp=!0,this.showHintFlag||this.showHint(),ig.soundHandler.playSound(ig.soundHandler.SOUNDID.button)),1==this.winReplayAlpha&&this.aabbCheck(b,this.winReplayRect)&&(this.winReplayUp=!0,ig.soundHandler.playSound(ig.soundHandler.SOUNDID.button),this.control.stopGame(),this.control.gameWon=!1,this.hideGameWon(),this.forwardUp=this.playUp=!0),1==this.winNextAlpha&&this.aabbCheck(b,
this.winNextRect)&&(this.winNextUp=!0,ig.soundHandler.playSound(ig.soundHandler.SOUNDID.button),ig.game.gotoNextLevel()))
}
},update:function(){
for(var b=0;
b<this.tweens.length;
b++)this.tweens[b].update();
this.checkMainClicks();
this.checkHintClicks();
if(!this.control.gamePaused)if(this.updateFinger(),this.updateSign(),this.updateGameWon(),this.updateGameFailed(),this.control.gamePlaying)this.control.gameFailed?(this.stopAlpha=this.forwardAlpha=this.playAlpha=0,this.replayAlpha=1,this.winNextAlpha=this.winReplayAlpha=
0,this.hintAlpha=1):this.control.gameWon?(this.replayAlpha=this.stopAlpha=this.forwardAlpha=this.playAlpha=0,this.winNextAlpha=this.winReplayAlpha=1,this.hintAlpha=0):(this.stopAlpha=1,this.winNextAlpha=this.winReplayAlpha=0,this.hintAlpha=1);
else{
this.stopAlpha=this.forwardAlpha=this.playAlpha=0.5;
this.winNextAlpha=this.winReplayAlpha=this.replayAlpha=0;
this.hintAlpha=1;
for(b=0;
b<this.control.taxis.length;
b++)if(1<this.control.taxis[b].path.length){
this.forwardAlpha=this.playAlpha=1;
break
}
}
},showSettings:function(){
this.showSettingsFlag=
!0;
this.settingsTween&&this.settingsTween.stop(!1);
this.settingsTween=this.tween({
homeAlpha:1,muteAlpha:1
},0.5,{
easing:ig.Tween.Easing.Linear.EaseNone
});
this.settingsTween.start()
},hideSettings:function(){
this.showSettingsFlag=!1;
this.settingsTween&&this.settingsTween.stop(!1);
this.settingsTween=this.tween({
homeAlpha:0,muteAlpha:0
},0.5,{
easing:ig.Tween.Easing.Linear.EaseNone
});
this.settingsTween.start()
},showHint:function(){
this.control.gameWon||(this.hideGameFailed(),this.control.stopGame(),this.forwardUp=
this.playUp=!0,0==ig.game.selectedCity&&0==ig.game.selectedLevel?(this.showFingerTime=ig.system.clock.delta(),this.showFingerFlag=!0):(this.showHintFlag=!0,this.fingerAlpha=0))
},hideHint:function(){
this.showHintFlag=!1
},checkHintClicks:function(){
if(this.showHintFlag){
this.pointer.refreshPos();
var b={

};
b.x=this.pointer.pos.x;
b.y=this.pointer.pos.y;
b.w=this.pointer.size.x;
b.h=this.pointer.size.y;
ig.input.released("click")&&(this.aabbCheck(b,this.hintCloseRect)&&(this.hideHint(),ig.soundHandler.playSound(ig.soundHandler.SOUNDID.button)),
this.aabbCheck(b,this.hintButtonRect)&&(this.control.giveHint(),this.hideHint(),ig.soundHandler.playSound(ig.soundHandler.SOUNDID.button),this.forwardUp=this.playUp=!0))
}
},drawHints:function(){
ig.system.context.globalAlpha=0.5;
ig.system.context.fillStyle="#000000";
ig.system.context.fillRect(0,0,ig.system.width,ig.system.height);
ig.system.context.globalAlpha=1;
this.hintWindowImage.draw(this.hintWindowRect.x,this.hintWindowRect.y);
this.hintButtonImage.draw(this.hintButtonRect.x,this.hintButtonRect.y);

this.hintCloseImage.draw(this.hintCloseRect.x,this.hintCloseRect.y);
var b=ig.system.context;
b.font="32px komika, Helvetica, Verdana";
b.fillStyle="#ffffff";
var c=_STRINGS.UI.HINTS;
b.measureText(c);
var d=b.measureText("m").width,e=this.hintTitlePos.x,d=d/2+this.hintTitlePos.y;
b.save();
b.fillStyle="#000000";
b.translate(e,d-2);
b.textAlign="center";
b.fillText(c,0,0);
b.translate(0,2);
b.fillStyle="#376000";
b.textAlign="center";
b.fillText(c,0,0);
b.restore();
c=_STRINGS.UI.SHOW;
b.measureText(c);
b.measureText("m");

e=this.hintButtonRect.x+this.hintButtonRect.w/2;
d=this.hintButtonRect.y+this.hintButtonRect.h/2-5;
b.save();
b.fillStyle="#000000";
b.translate(e,d-2);
b.textAlign="center";
b.fillText(c,0,0);
b.translate(0,2);
b.fillStyle="#376000";
b.textAlign="center";
b.fillText(c,0,0);
b.restore();
c=_STRINGS.UI.HINT;
b.measureText(c);
d=b.measureText("m").width;
e=this.hintButtonRect.x+this.hintButtonRect.w/2;
d=d+this.hintButtonRect.y+this.hintButtonRect.h/2+5;
b.save();
b.fillStyle="#000000";
b.translate(e,d-2);
b.textAlign=
"center";
b.fillText(c,0,0);
b.translate(0,2);
b.fillStyle="#376000";
b.textAlign="center";
b.fillText(c,0,0);
b.restore();
c=this.control.numHints;
b.measureText(c);
d=b.measureText("m").width;
e=this.hintCounterRect.x+this.hintCounterRect.w/2;
d=d/2+this.hintCounterRect.y+this.hintCounterRect.h/2;
b.save();
b.fillStyle="#000000";
b.translate(e,d-2);
b.textAlign="center";
b.fillText(c,0,0);
b.translate(0,2);
b.fillStyle="#376000";
b.textAlign="center";
b.fillText(c,0,0);
b.restore()
},showSign:function(){
var b=ig.system.clock.delta();

this.signTime=5>b-this.signTime?b+1:6>b-this.signTime?b+(1-(b-this.signTime)):b
},drawSign:function(){
if(!this.showGameFailedFlag&&!this.showGameWonFlag&&!(-60>=this.signPos.y)){
this.signImage.draw(this.signPos.x-126,this.signPos.y-55);
var b=ig.system.context,c=this.signStrings[ig.game.selectedCity]+" "+(ig.game.selectedLevel+1);
b.font="28px komika, Helvetica, Verdana";
b.measureText(c);
b.measureText("m");
var d=this.signPos.x,e=this.signPos.y;
b.save();
b.fillStyle="#376000";
b.translate(d,e);
b.textAlign=
"center";
b.fillText(c,0,0);
b.restore()
}
},updateSign:function(){
this.signPos={
x:240,y:-60
};
var b=ig.system.clock.delta()-this.signTime,c=b/1;
1<c&&(c=1);
this.signPos.y=-60+120*c;
5<b&&(c=(b-5)/1,1<c&&(c=1),this.signPos.y=-60+120*(1-c))
},showGameWon:function(){
this.showGameWonFlag=!0;
this.showGameWonTime=ig.system.clock.delta();
this.gameWonSoundPlayed=!1
},hideGameWon:function(){
this.showGameWonFlag=!1
},drawGameWon:function(){
if(this.showGameWonFlag){
this.signImage.draw(this.signPos.x-126,this.signPos.y-
55);
var b=ig.system.context,c=this.signStrings[ig.game.selectedCity]+" "+(ig.game.selectedLevel+1);
b.font="28px komika, Helvetica, Verdana";
b.measureText(c);
b.measureText("m");
var d=this.signPos.x,e=this.signPos.y;
b.save();
b.fillStyle="#376000";
b.translate(d,e);
b.textAlign="center";
b.fillText(c,0,0);
b.restore();
ig.system.context.globalAlpha=this.gameWonIconAlpha;
this.winImage.draw(this.signPos.x-126+215,this.signPos.y-55+56);
ig.system.context.globalAlpha=1
}
},updateGameWon:function(){
if(this.showGameWonFlag){
var b=
ig.system.clock.delta()-this.showGameWonTime,c=b/0.5;
1<c&&(c=1);
this.signPos.y=-60+360*c;
c=(b-0.5)/0.5;
0>c&&(c=0);
1<c&&(c=1);
this.gameWonIconAlpha=c;
!this.gameWonSoundPlayed&&0<c&&(ig.soundHandler.playSound(ig.soundHandler.SOUNDID.correct),this.gameWonSoundPlayed=!0)
}
},showGameFailed:function(){
this.showGameFailedFlag=!0;
this.showGameFailedTime=ig.system.clock.delta();
this.gameFailedSoundPlayed=!1
},hideGameFailed:function(){
this.showGameFailedFlag=!1
},drawGameFailed:function(){
if(this.showGameFailedFlag){
this.signImage.draw(this.signPos.x-
126,this.signPos.y-55);
var b=ig.system.context,c=this.signStrings[ig.game.selectedCity]+" "+(ig.game.selectedLevel+1);
b.font="28px komika, Helvetica, Verdana";
b.measureText(c);
b.measureText("m");
var d=this.signPos.x,e=this.signPos.y;
b.save();
b.fillStyle="#376000";
b.translate(d,e);
b.textAlign="center";
b.fillText(c,0,0);
b.restore();
ig.system.context.globalAlpha=this.gameFailedIconAlpha;
this.failImage.draw(this.signPos.x-126+215,this.signPos.y-55+56);
ig.system.context.globalAlpha=1
}
},updateGameFailed:function(){
if(this.showGameFailedFlag){
var b=
ig.system.clock.delta()-this.showGameFailedTime,c=b/0.5;
1<c&&(c=1);
this.signPos.y=-60+360*c;
c=(b-0.5)/0.5;
0>c&&(c=0);
1<c&&(c=1);
this.gameFailedIconAlpha=c;
!this.gameFailedSoundPlayed&&0<c&&(ig.soundHandler.playSound(ig.soundHandler.SOUNDID.thunder),this.gameFailedSoundPlayed=!0)
}
},drawFinger:function(){
if(this.showFingerFlag)if(this.showPlayPointer){
var b=this.fingerPos.x+this.playRect.x+this.playRect.w/2,c=this.fingerPos.y+this.playRect.y+this.playRect.h/2-100;
this.drawArrow(b,c,b,c+50,20,5)
}else ig.system.context.globalAlpha=
this.fingerAlpha,this.fingerImage.draw(-6+this.fingerPos.x,this.fingerPos.y),ig.system.context.globalAlpha=1
},updateFinger:function(){
if(this.showFingerFlag)if(0<this.control.taxis.length&&10==this.control.taxis[0].path.length)if(this.control.gamePlaying)this.showFingerFlag=!1,this.fingerAlpha=1;
else{
this.showPlayPointer=!0;
this.fingerPos.x=0;
this.fingerPos.y=-20;
var b=ig.system.clock.delta(),b=b%1;
0.5<b&&(b=1-b);
this.fingerPos.y*=b/0.5
}else if(this.showPlayPointer=!1,this.control.gamePlaying)this.showFingerFlag=
!1,this.fingerAlpha=1;
else if(b=ig.system.clock.delta()-this.showFingerTime,4.5<b)5.5<b&&this.showHint();
else{
var c=(b-0.5)/3;
0>c?c=0:1<c&&(c=1);
this.fingerPos.x=60+360*c;
this.fingerPos.y=300+0*c;
c=b-3.5;
0>c&&(c=0);
this.fingerAlpha=1-c;
0.5>=b&&(this.fingerAlpha=b/0.5)
}
},drawArrow:function(b,c,d,e,f,j){
f||(f=10);
null==j&&(j=5);
var l,n;
l=d-b;
n=e-c;
var p=Math.sqrt(l*l+n*n);
if(0!=p){
l/=p;
n/=p;
var r,p=d-l*f;
r=e-n*f;
var s=ig.system.context,m=f/2;
s.fillStyle="#ffffff";
var q;
q=-n;
var u,C;
u=p-q*f;
C=r-l*f;

var E;
E=p+q*f;
f=r+l*f;
var B,A;
B=b-q*m;
A=c-l*m;
b+=q*m;
c+=l*m;
s.beginPath();
s.moveTo(p-q*m,r-l*m);
s.lineTo(B+l*j,A+n*j);
s.quadraticCurveTo(B,A,B+q*j,A+l*j);
s.lineTo(b-q*j,c-l*j);
s.quadraticCurveTo(b,c,b+l*j,c+n*j);
s.lineTo(p+q*m,r+l*m);
s.lineTo(E,f);
s.lineTo(d,e);
s.lineTo(u,C);
s.closePath();
s.fill()
}
}
})
});
ig.baked=!0;

ig.module("game.entities.game-building").requires("impact.entity").defines(function(){
EntityGameBuilding=ig.Entity.extend({
zIndex:200,image:new ig.Image("media/graphics/game/tilesets/default/buildings.png"),buildingMap:[{
id:10,x:0,y:0,w:40,h:80
},{
id:20,x:40,y:0,w:80,h:120
},{
id:22,x:120,y:0,w:40,h:120
},{
id:23,x:160,y:0,w:40,h:120
},{
id:24,x:200,y:0,w:80,h:120
},{
id:17,x:280,y:0,w:40,h:80
},{
id:18,x:320,y:0,w:40,h:80
},{
id:19,x:0,y:80,w:40,h:40
},{
id:28,x:0,y:120,w:40,h:40
},{
id:38,x:40,y:120,w:80,h:80
},
{
id:40,x:120,y:120,w:80,h:80
},{
id:51,x:200,y:120,w:120,h:120
},{
id:37,x:0,y:160,w:40,h:40
},{
id:55,x:0,y:200,w:120,h:80
},{
id:76,x:120,y:200,w:80,h:160
},{
id:78,x:200,y:240,w:120,h:120
},{
id:73,x:0,y:280,w:80,h:80
},{
id:75,x:80,y:280,w:40,h:80
}],buildingId:0,boardCoord:{
x:0,y:0
},size:{
x:0,y:0
},ui:null,pointer:null,control:null,init:function(b,c,d){
this.parent(b,c,d)
},ready:function(){
this.parent();
this.control=ig.game.getEntitiesByType(EntityGameControl)[0]
},setId:function(b){
for(var c=0;
c<this.buildingMap.length;
c++)this.buildingMap[c].id==
b&&(this.buildingId=c)
},setPos:function(b,c,d){
this.tileSize=d;
this.boardCoord.x=b;
this.boardCoord.y=c;
this.pos.x=this.control.boardOffset.x+this.boardCoord.x*this.tileSize;
this.pos.y=this.control.boardOffset.y+this.boardCoord.y*this.tileSize-(this.buildingMap[this.buildingId].h-this.tileSize);
this.zIndex=10*c+205
},update:function(){
this.parent()
},draw:function(){
this.parent();
var b=this.buildingMap[this.buildingId];
this.image.draw(this.pos.x,this.pos.y,b.x,b.y,b.w,b.h)
},aabbCheck:function(b,c){
return b.x+
b.w>c.x&&b.x<c.x+c.w&&b.y+b.h>c.y&&b.y<c.y+c.h?!0:!1
}
})
});
ig.baked=!0;

ig.module("game.entities.game-taxi-trail").requires("impact.entity").defines(function(){
EntityGameTaxiTrail=ig.Entity.extend({
zIndex:200,taxiType:0,trailAlpha:0.75,path:null,taxi:null,control:null,ui:null,pointer:null,init:function(b,c,d){
this.parent(b,c,d)
},ready:function(){
this.parent();
this.control=ig.game.getEntitiesByType(EntityGameControl)[0];
this.zIndex+=ig.game.getEntitiesByType(EntityGameTaxiTrail).length
},update:function(){
this.parent()
},draw:function(){
this.parent();
if(this.path&&1<this.path.length){
var b=
0;
this.control.gamePlaying&&(b=this.taxi.pathProgress);
for(var c=b;
c<this.path.length;
c++){
var d=this.path[c];
if(0==c&&c<this.path.length-1){
var b=this.control.boardOffset.x+40*d.xCoord+20,e=this.control.boardOffset.y+40*d.yCoord+20;
this.control.gamePlaying&&(b=this.taxi.pos.x+20,e=this.taxi.pos.y+20);
var f=this.path[c+1],j=this.control.boardOffset.x+40*f.xCoord+20,d=this.control.boardOffset.y+40*f.yCoord+20;
this.drawArrow(b,e,j,d,15,!1)
}else c==this.path.length-1?(j=this.control.boardOffset.x+40*
d.xCoord+20,d=this.control.boardOffset.y+40*d.yCoord+20,e=this.path[c-1],b=this.control.boardOffset.x+40*e.xCoord+20,e=this.control.boardOffset.y+40*e.yCoord+20,this.drawArrow(b,e,j,d,15,!0)):(j=this.control.boardOffset.x+40*d.xCoord+20,d=this.control.boardOffset.y+40*d.yCoord+20,e=this.path[c-1],b=this.control.boardOffset.x+40*e.xCoord+20,e=this.control.boardOffset.y+40*e.yCoord+20,f=this.path[c+1],this.drawCorner(b,e,j,d,this.control.boardOffset.x+40*f.xCoord+20,this.control.boardOffset.y+40*f.yCoord+
20,15,5,!1))
}
}if(this.control.activatedTaxi==this.taxi)b=ig.system.context,b.strokeStyle="#ffffff",b.lineWidth=3,c=this.control.boardOffset.x+40*this.taxi.boardCoord.x,f=this.control.boardOffset.y+40*this.taxi.boardCoord.y,this.path&&1<this.path.length&&(c=this.control.boardOffset.x+40*this.path[this.path.length-1].xCoord,f=this.control.boardOffset.y+40*this.path[this.path.length-1].yCoord),this.roundRect(b,c,f,42,42,5,!1,!0);
else if(null!=this.path&&null!=this.control.activatedTaxi){
var l=this.control.activatedTaxi.path.length;

if(1<this.path.length&&1<l&&0<this.path.length){
l>this.path.length&&(l=this.path.length);
var c=this.control.boardOffset.x+40*this.path[l-1].xCoord,f=this.control.boardOffset.y+40*this.path[l-1].yCoord,n=this.taxi.taxiAnim,p=0,b=this.taxi.boardCoord.x,e=this.taxi.boardCoord.y,j=this.path[l-1].xCoord,d=this.path[l-1].yCoord;
0<=l-2&&(b=this.path[l-2].xCoord,e=this.path[l-2].yCoord);
j<b?p=0:j>b?p=1:d<e?p=2:d>e&&(p=3);
switch(p){
case 0:n=this.taxi.taxiLeftAnim;
break;
case 1:n=this.taxi.taxiRightAnim;
break;

case 2:n=this.taxi.taxiUpAnim;
break;
case 3:n=this.taxi.taxiDownAnim
}ig.system.context.globalAlpha=this.trailAlpha;
n.draw(c,f);
ig.system.context.globalAlpha=1
}
}
},drawArrow:function(b,c,d,e,f,j){
var l;
f||(f=10);
null==j&&(j=!0);
var n="#ffffff";
0==this.taxiType?n="#fff37f":1==this.taxiType?n="#cdc1c1":2==this.taxiType&&(n="#d4ffff");
var p,r;
p=d-b;
r=e-c;
var s=Math.sqrt(p*p+r*r);
if(0!=s){
var m;
p/=s;
m=r/s;
var s=b,q=c;
j?(s+=20*p,q+=20*m,c=d-p*f,b=e-m*f):(c=d-20*p,b=e-20*m);
r=ig.system.context;
ig.system.context.globalAlpha=
this.trailAlpha;
j?(l=-m,j=p,p=c+l*f,m=b+j*f,l=c-l*f,j=b-j*f,r.fillStyle=n,r.beginPath(),r.moveTo(d,e),r.lineTo(p,m),r.lineTo(l,j),r.closePath(),r.fill(),r.strokeStyle=n,r.lineWidth=f,r.beginPath(),r.moveTo(c,b),r.lineTo(s,q),r.stroke()):(d=f/2,r.fillStyle=n,l=-m,j=p,n=s-l*d,e=q-j*d,f=s+l*d,s=q+j*d,r.beginPath(),r.moveTo(c-l*d,b-j*d),r.lineTo(n+5*p,e+5*m),r.quadraticCurveTo(n,e,n+5*l,e+5*j),r.lineTo(f-5*l,s-5*j),r.quadraticCurveTo(f,s,f+5*p,s+5*m),r.lineTo(c+l*d,b+j*d),r.closePath(),r.fill());
ig.system.context.globalAlpha=
1
}
},drawCorner:function(b,c,d,e,f,j,l,n,p){
l||(l=10);
n||(n=5);
null==p&&(p=!0);
var r="#ffffff";
0==this.taxiType?r="#fff37f":1==this.taxiType?r="#cdc1c1":2==this.taxiType&&(r="#d4ffff");
var s,m;
s=d-b;
m=e-c;
var q=Math.sqrt(s*s+m*m);
if(0!=q){
s/=q;
m/=q;
var u,C;
u=f-d;
C=j-e;
q=Math.sqrt(u*u+C*C);
if(0!=q){
u/=q;
q=C/q;
b+=20*s;
c+=20*m;
f-=20*u;
j-=20*q;
var E;
p?(C=f-u*l,E=j-q*l):(C=f,E=j);
var B=ig.system.context;
ig.system.context.globalAlpha=this.trailAlpha;
if(p){
var A;
A=-q;
var ja;
p=C+A*l;
ja=E+u*l;
var D;
A=C-A*l;

D=E-u*l;
B.fillStyle=r;
B.beginPath();
B.moveTo(f,j);
B.lineTo(p,ja);
B.lineTo(A,D);
B.closePath();
B.fill()
}B.strokeStyle=r;
B.lineWidth=l;
B.beginPath();
B.moveTo(C,E);
B.lineTo(d+u*n,e+q*n);
B.quadraticCurveTo(d,e,d-s*n,e-m*n);
B.lineTo(b,c);
B.stroke();
ig.system.context.globalAlpha=1
}
}
},roundRect:function(b,c,d,e,f,j,l,n){
"undefined"==typeof n&&(n=!0);
"undefined"===typeof j&&(j=5);
b.beginPath();
b.moveTo(c+j,d);
b.lineTo(c+e-j,d);
b.quadraticCurveTo(c+e,d,c+e,d+j);
b.lineTo(c+e,d+f-j);
b.quadraticCurveTo(c+e,d+
f,c+e-j,d+f);
b.lineTo(c+j,d+f);
b.quadraticCurveTo(c,d+f,c,d+f-j);
b.lineTo(c,d+j);
b.quadraticCurveTo(c,d,c+j,d);
b.closePath();
n&&b.stroke();
l&&b.fill()
}
})
});
ig.baked=!0;

ig.module("game.entities.game-taxi").requires("impact.entity","game.entities.game-taxi-trail").defines(function(){
EntityGameTaxi=ig.Entity.extend({
zIndex:200,tagImage:new ig.Image("media/graphics/game/tilesets/default/tags.png"),taxiAnimSheet:new ig.AnimationSheet("media/graphics/game/tilesets/default/taxis.png",40,40),taxiLeftAnim:null,taxiRightAnim:null,taxiUpAnim:null,taxiDownAnim:null,taxiAnim:null,taxiMap:[{
id:1,type:0,dir:0
},{
id:2,type:0,dir:0
},{
id:3,type:0,dir:0
},{
id:4,type:0,dir:0
},{
id:5,
type:0,dir:1
},{
id:6,type:0,dir:1
},{
id:7,type:0,dir:1
},{
id:8,type:0,dir:1
},{
id:9,type:0,dir:2
},{
id:13,type:0,dir:3
},{
id:17,type:1,dir:0
},{
id:18,type:1,dir:0
},{
id:19,type:1,dir:0
},{
id:20,type:1,dir:0
},{
id:21,type:1,dir:1
},{
id:22,type:1,dir:1
},{
id:23,type:1,dir:1
},{
id:24,type:1,dir:1
},{
id:25,type:1,dir:2
},{
id:29,type:1,dir:3
},{
id:33,type:2,dir:0
},{
id:34,type:2,dir:0
},{
id:35,type:2,dir:0
},{
id:36,type:2,dir:0
},{
id:37,type:2,dir:1
},{
id:38,type:2,dir:1
},{
id:39,type:2,dir:1
},{
id:40,type:2,dir:1
},{
id:41,type:2,
dir:2
},{
id:45,type:2,dir:3
}],taxiType:0,boardCoord:{
x:0,y:0
},taxiDirection:0,isMoving:!1,pathProgress:0,moveSpeed:100,moveNormalSpeed:100,moveFastSpeed:200,size:{
x:40,y:40
},crashed:!1,closedset:[],openset:[],path:[],trail:null,tags:[],customers:[],control:null,ui:null,pointer:null,init:function(b,c,d){
this.parent(b,c,d);
this.trail=ig.game.spawnEntity(EntityGameTaxiTrail,0,0)
},ready:function(){
this.parent();
this.control=ig.game.getEntitiesByType(EntityGameControl)[0];
this.trail.taxi=this;
this.trail.taxiType=
this.taxiType;
this.trail.ready();
ig.game.sortEntitiesDeferred()
},setId:function(b){
for(var c=0;
c<this.taxiMap.length;
c++)this.taxiMap[c].id==b&&(this.taxiType=this.taxiMap[c].type,this.taxiDirection=this.taxiMap[c].dir);
this.setTaxiType(this.taxiType)
},setTaxiType:function(b){
this.taxiType=b;
0==b?(this.taxiLeftAnim=new ig.Animation(this.taxiAnimSheet,0.05,[0,1,2,3],!1),this.taxiRightAnim=new ig.Animation(this.taxiAnimSheet,0.05,[4,5,6,7],!1),this.taxiUpAnim=new ig.Animation(this.taxiAnimSheet,0.05,
[8],!1),this.taxiDownAnim=new ig.Animation(this.taxiAnimSheet,0.05,[12],!1)):1==b?(this.taxiLeftAnim=new ig.Animation(this.taxiAnimSheet,0.05,[16,17,18,19],!1),this.taxiRightAnim=new ig.Animation(this.taxiAnimSheet,0.05,[20,21,22,23],!1),this.taxiUpAnim=new ig.Animation(this.taxiAnimSheet,0.05,[24],!1),this.taxiDownAnim=new ig.Animation(this.taxiAnimSheet,0.05,[28],!1)):2==b&&(this.taxiLeftAnim=new ig.Animation(this.taxiAnimSheet,0.05,[32,33,34,35],!1),this.taxiRightAnim=new ig.Animation(this.taxiAnimSheet,
0.05,[36,37,38,39],!1),this.taxiUpAnim=new ig.Animation(this.taxiAnimSheet,0.05,[40],!1),this.taxiDownAnim=new ig.Animation(this.taxiAnimSheet,0.05,[44],!1))
},setPos:function(b,c,d){
this.tileSize=d;
this.boardCoord.x=b;
this.boardCoord.y=c;
this.setScreenPos(this.control.boardOffset.x+this.boardCoord.x*this.tileSize,this.control.boardOffset.y+this.boardCoord.y*this.tileSize);
this.path.push({
xCoord:b,yCoord:c
})
},setScreenPos:function(b,c){
this.pos.x=b;
this.pos.y=c;
var d=10*Math.floor(this.pos.y/40)+208;

d!=this.zIndex&&(this.zIndex=d,ig.game.sortEntitiesDeferred())
},update:function(){
this.parent();
this.taxiAnim&&this.isMoving&&!this.crashed&&this.taxiAnim.update();
this.control.gamePlaying&&!this.control.gameFailed&&!this.control.gameWon?(this.isMoving=!0,this.moveSpeed=this.control.gamePlayFast?this.moveFastSpeed:this.moveNormalSpeed):this.isMoving=!1;
this.isMoving&&!this.crashed&&(this.moveTaxi(this.moveSpeed*ig.system.tick)?(this.zIndex=10*(this.pos.y/this.tileSize)+208,ig.game.sortEntitiesDeferred()):
this.isMoving=!1,this.checkCollisions())
},draw:function(){
this.parent();
switch(this.taxiDirection){
case 0:this.taxiAnim=this.taxiLeftAnim;
break;
case 1:this.taxiAnim=this.taxiRightAnim;
break;
case 2:this.taxiAnim=this.taxiUpAnim;
break;
case 3:this.taxiAnim=this.taxiDownAnim
}this.taxiAnim&&(this.taxiAnim.angle=this.crashed?Math.PI/8:0,this.taxiAnim.draw(this.pos.x,this.pos.y));
for(var b=5,c=0;
c<this.tags.length;
c++)this.tagImage.draw(this.pos.x,this.pos.y-b,this.tags[c]*this.tileSize,0,this.tileSize,
this.tileSize),b+=10
},aStarSearch:function(b,c){
this.closedset=[];
this.openset=[];
b.gScore=0;
b.fScore=b.gScore+this.heuristic_cost_estimate(b,c);
for(this.openset.push(b);
0<this.openset.length;
){
for(var d=null,e=0,d=this.openset[0],f=1;
f<this.openset.length;
f++)this.openset[f].fScore<d.fScore&&(e=f,d=this.openset[f]);
if(d.xCoord==c.xCoord&&d.yCoord==c.yCoord)return this.reconstructPath(d);
this.openset.splice(e,1);
this.closedset.push(d);
e=this.getNeighbours(d);
for(f=0;
f<e.length;
f++){
for(var j=e[f],
l=!1,n=0;
n<this.closedset.length;
n++)if(this.closedset[n].xCoord==j.xCoord&&this.closedset[n].yCoord==j.yCoord){
l=!0;
break
}if(!l){
for(var l=d.gScore+1,p=!1,n=0;
n<this.openset.length;
n++)if(this.openset[n].xCoord==j.xCoord&&this.openset[n].yCoord==j.yCoord){
j=this.openset[n];
p=!0;
break
}if(!p||j.gScore>l)j.cameFrom=d,j.gScore=l,j.fScore=j.gScore+this.heuristic_cost_estimate(j,c),p||this.openset.push(j)
}
}
}return null
},heuristic_cost_estimate:function(b,c){
return Math.abs(c.xCoord-b.xCoord)+Math.abs(c.yCoord-
b.yCoord)
},getNeighbours:function(b){
var c=[],d;
for(d=0;
d<ig.game.backgroundMaps.length;
d++){
var e=ig.game.backgroundMaps[d];
if("road"==e.name){
var f=b.xCoord,j=b.yCoord;
if(0<e.data[j][f]){
if(0<=j-1&&this.roadMapHasUp(f,j)&&this.roadMapHasDown(f,j-1)&&this.checkTaxiPaths(b,f,j-1)){
var l={

};
l.xCoord=f;
l.yCoord=j-1;
c.push(l)
}j+1<e.data.length&&this.roadMapHasDown(f,j)&&(this.roadMapHasUp(f,j+1)&&this.checkTaxiPaths(b,f,j+1))&&(l={

},l.xCoord=f,l.yCoord=j+1,c.push(l));
0<=f-1&&this.roadMapHasLeft(f,j)&&
(this.roadMapHasRight(f-1,j)&&this.checkTaxiPaths(b,f-1,j))&&(l={

},l.xCoord=f-1,l.yCoord=j,c.push(l));
f+1<e.data[j].length&&this.roadMapHasRight(f,j)&&(this.roadMapHasLeft(f+1,j)&&this.checkTaxiPaths(b,f+1,j))&&(l={

},l.xCoord=f+1,l.yCoord=j,c.push(l))
}
}
}return c
},reconstructPath:function(b){
var c=[];
for(c.push(b);
b.cameFrom;
)b=b.cameFrom,c.push(b);
return c.reverse()
},roadMapHasUp:function(b,c){
var d;
for(d=0;
d<ig.game.backgroundMaps.length;
d++){
var e=ig.game.backgroundMaps[d];
if("road"==e.name&&(1==
e.data[c][b]||3==e.data[c][b]||4==e.data[c][b]||5==e.data[c][b]||6==e.data[c][b]||10==e.data[c][b]||11==e.data[c][b]||15==e.data[c][b]))return!0
}return!1
},roadMapHasDown:function(b,c){
var d;
for(d=0;
d<ig.game.backgroundMaps.length;
d++){
var e=ig.game.backgroundMaps[d];
if("road"==e.name&&(1==e.data[c][b]||3==e.data[c][b]||4==e.data[c][b]||5==e.data[c][b]||7==e.data[c][b]||8==e.data[c][b]||9==e.data[c][b]||14==e.data[c][b]))return!0
}return!1
},roadMapHasLeft:function(b,c){
var d;
for(d=0;
d<ig.game.backgroundMaps.length;
d++){
var e=
ig.game.backgroundMaps[d];
if("road"==e.name&&(1==e.data[c][b]||2==e.data[c][b]||4==e.data[c][b]||6==e.data[c][b]||7==e.data[c][b]||9==e.data[c][b]||11==e.data[c][b]||13==e.data[c][b]))return!0
}return!1
},roadMapHasRight:function(b,c){
var d;
for(d=0;
d<ig.game.backgroundMaps.length;
d++){
var e=ig.game.backgroundMaps[d];
if("road"==e.name&&(1==e.data[c][b]||2==e.data[c][b]||5==e.data[c][b]||6==e.data[c][b]||7==e.data[c][b]||8==e.data[c][b]||10==e.data[c][b]||12==e.data[c][b]))return!0
}return!1
},checkTaxiPaths:function(b,
c,d){
var e=!1,f=!1,j=!1,l=!1;
b.yCoord<d?e=!0:b.yCoord>d&&(f=!0);
b.xCoord<c?j=!0:b.xCoord>c&&(l=!0);
for(var n=0;
n<this.control.taxis.length;
n++){
var p=this.control.taxis[n];
if(p.path&&0<p.path.length)if(1==p.path.length){
if(p.path[0].xCoord==c&&p.path[0].yCoord==d)return!1
}else{
if(p.path[p.path.length-1].xCoord==c&&p.path[p.path.length-1].yCoord==d)return!1;
for(var r=p.path.length-2;
0<r;
r--){
var s=p.path[r];
if(s.xCoord==c&&s.yCoord==d){
var m=p.path[r+1],q=p.path[r-1];
if(b.xCoord==m.xCoord&&b.yCoord==
m.yCoord||b.xCoord==q.xCoord&&b.yCoord==q.yCoord)return!1;
s=m.xCoord-q.xCoord;
m=m.yCoord-q.yCoord;
if((j||l)&&0==m||(e||f)&&0==s)return!1
}
}if(p.path[0].xCoord==c&&p.path[0].yCoord==d&&(m=p.path[1],b.xCoord==m.xCoord&&b.yCoord==m.yCoord))return!1
}
}return!0
},aabbCheck:function(b,c){
return b.x+b.w>c.x&&b.x<c.x+c.w&&b.y+b.h>c.y&&b.y<c.y+c.h?!0:!1
},setGoal:function(b,c){
var d;
for(d=0;
d<ig.game.backgroundMaps.length;
d++){
var e=ig.game.backgroundMaps[d];
if("road"==e.name){
if(0==e.data[c][b])return!1;
break
}
}d=
{
xCoord:this.boardCoord.x,yCoord:this.boardCoord.y
};
e={
xCoord:b,yCoord:c
};
if(1<this.path.length&&e.xCoord==this.path[this.path.length-2].xCoord&&e.yCoord==this.path[this.path.length-2].yCoord)this.path.splice(this.path.length-1,1),this.trail.path=this.path;
else if(1<this.path.length&&(d.xCoord=this.path[this.path.length-1].xCoord,d.yCoord=this.path[this.path.length-1].yCoord,d.cameFrom=null),(d=this.aStarSearch(d,e))&&1<d.length)1<this.path.length?(d.splice(0,1),d[0].cameFrom=this.path[this.path.length-
1],this.path=this.path.concat(d)):(this.path=d,1<this.path.length&&(this.path[1].xCoord<this.path[0].xCoord?this.taxiDirection=0:this.path[1].xCoord>this.path[0].xCoord?this.taxiDirection=1:this.path[1].yCoord<this.path[0].yCoord?this.taxiDirection=2:this.path[1].yCoord>this.path[0].yCoord&&(this.taxiDirection=3))),this.trail.path=this.path
},moveTaxi:function(b){
if(0==this.path.length||this.pathProgress>=this.path.length)return!1;
var c=this.path[this.pathProgress];
if(!c)return!1;
var d=(this.pos.y-
this.control.boardOffset.y)/this.tileSize;
if((this.pos.x-this.control.boardOffset.x)/this.tileSize==c.xCoord&&d==c.yCoord&&(this.pathProgress+=1,this.pathProgress>=this.path.length))return!1;
var c=this.path[this.pathProgress],d=this.control.boardOffset.x+c.xCoord*this.tileSize,c=this.control.boardOffset.y+c.yCoord*this.tileSize,e,f;
e=d-this.pos.x;
f=c-this.pos.y;
var j=Math.sqrt(e*e+f*f);
0>e?this.taxiDirection=0:0<e?this.taxiDirection=1:0>f?this.taxiDirection=2:0<f&&(this.taxiDirection=3);
b<j?this.setScreenPos(this.pos.x+
e/j*b,this.pos.y+f/j*b):(this.setScreenPos(d,c),this.pathProgress+=1,this.pathProgress<this.path.length&&this.moveTaxi(b-j));
return!0
},resetTaxi:function(){
this.pathProgress=0;
this.setScreenPos(this.control.boardOffset.x+this.boardCoord.x*this.tileSize,this.control.boardOffset.y+this.boardCoord.y*this.tileSize);
this.crashed=!1;
this.taxiAnim.angle=0;
1<this.path.length&&(this.path[1].xCoord<this.path[0].xCoord?this.taxiDirection=0:this.path[1].xCoord>this.path[0].xCoord?this.taxiDirection=1:this.path[1].yCoord<
this.path[0].yCoord?this.taxiDirection=2:this.path[1].yCoord>this.path[0].yCoord&&(this.taxiDirection=3));
this.tags=[];
this.customers=[]
},checkCollisions:function(){
var b={

};
b.x=this.pos.x+12;
b.y=this.pos.y+12;
b.w=this.size.x-24;
b.h=this.size.y-24;
for(var c=0;
c<this.control.taxis.length;
c++){
var d=this.control.taxis[c];
if(d!=this){
var e={

};
e.x=d.pos.x+12;
e.y=d.pos.y+12;
e.w=d.size.x-24;
e.h=d.size.y-24;
this.aabbCheck(b,e)&&(this.crashed=d.crashed=!0,this.control.taxiCrashed())
}
}for(c=0;
c<this.control.customers.length;
c++)if(d=
this.control.customers[c],!d.collected&&(e={

},e.x=d.pos.x+10,e.y=d.pos.y+10,e.w=20,e.h=20,this.aabbCheck(b,e))){
this.control.customerCollected(c,this);
break
}for(c=0;
c<this.control.destinations.length;
c++)if(d=this.control.destinations[c],!d.delivered&&(e={

},e.x=d.pos.x+10,e.y=d.pos.y+10,e.w=20,e.h=20,this.aabbCheck(b,e))){
this.control.customerDelivered(c,this);
break
}
},addTag:function(b){
this.tags.push(b)
},addCustomer:function(b){
this.customers.push(b)
}
})
});
ig.baked=!0;

ig.module("game.entities.game-customer").requires("impact.entity").defines(function(){
EntityGameCustomer=ig.Entity.extend({
zIndex:200,image:new ig.Image("media/graphics/game/tilesets/default/customer.png"),tagImage:new ig.Image("media/graphics/game/tilesets/default/tags.png"),customerId:0,tagId:0,boardCoord:{
x:0,y:0
},size:{
x:0,y:0
},drawOffset:{
x:-6,y:6
},collected:!1,ui:null,pointer:null,init:function(b,c,d){
this.parent(b,c,d)
},ready:function(){
this.parent();
this.control=ig.game.getEntitiesByType(EntityGameControl)[0]
},
setId:function(b){
this.tagId=b-1
},setCustomerId:function(b){
this.customerId=b-1
},setPos:function(b,c,d){
this.tileSize=d;
this.boardCoord.x=b;
this.boardCoord.y=c;
this.pos.x=this.control.boardOffset.x+this.boardCoord.x*this.tileSize;
this.pos.y=this.control.boardOffset.y+this.boardCoord.y*this.tileSize;
this.zIndex=10*c+206
},update:function(){
this.parent()
},draw:function(){
if(!this.collected){
this.parent();
var b,c,d;
b=this.customerId*this.tileSize;
d=c=this.tileSize;
this.image.draw(this.pos.x+this.drawOffset.x,
this.pos.y+this.drawOffset.y,b,0,c,d);
b=this.tagId*this.tileSize;
d=c=this.tileSize;
this.tagImage.draw(this.pos.x+this.drawOffset.x,this.pos.y+this.drawOffset.y,b,0,c,d)
}
},resetCustomer:function(){
this.collected=!1
}
})
});
ig.baked=!0;

ig.module("game.entities.game-destination").requires("impact.entity").defines(function(){
EntityGameDestination=ig.Entity.extend({
zIndex:200,tagImage:new ig.Image("media/graphics/game/tilesets/default/tags.png"),custImage:new ig.Image("media/graphics/game/tilesets/default/customer.png"),heartImage:new ig.Image("media/graphics/game/ingameui/bubbles/heart.png"),tagId:0,boardCoord:{
x:0,y:0
},size:{
x:0,y:0
},delivered:!1,deliveredDone:!1,deliveredDuration:1.5,drawOffset:0,bobDirection:-1,customerId:0,customerOffset:{
x:0,
y:0
},customerAlpha:0,heartAlpha:0,deliveredTime:0,soundPlayed:!1,ui:null,pointer:null,init:function(b,c,d){
this.parent(b,c,d)
},ready:function(){
this.parent();
this.control=ig.game.getEntitiesByType(EntityGameControl)[0]
},setId:function(b){
this.tagId=b-1
},setPos:function(b,c,d){
this.tileSize=d;
this.boardCoord.x=b;
this.boardCoord.y=c;
this.pos.x=this.control.boardOffset.x+this.boardCoord.x*this.tileSize;
this.pos.y=this.control.boardOffset.y+this.boardCoord.y*this.tileSize;
this.zIndex=10*c+207
},resetBob:function(){
this.drawOffset=
0;
this.bobDirection=-1
},update:function(){
this.parent();
if(this.delivered){
if(!this.deliveredDone){
var b=ig.system.clock.delta()-this.deliveredTime;
b>this.deliveredDuration?this.deliveredDone=!0:(this.customerAlpha=0.25>b?b/0.25:1,0.5>b&&(this.customerOffset.y=-30*(b/0.5)),0.4<b&&0.5>=b?(this.heartAlpha=(b-0.4)/0.1,this.soundPlayed||(ig.soundHandler.playSound(ig.soundHandler.SOUNDID.yipee),this.soundPlayed=!0)):0.5<b?this.heartAlpha=1:0.4>b&&(this.heartAlpha=0),1.25<b&&(b=(b-1.25)/0.25,this.customerAlpha=
1-b,this.heartAlpha=1-b))
}
}else this.drawOffset+=30*this.bobDirection*ig.system.tick,-10>this.drawOffset?(this.bobDirection=1,this.drawOffset=-10+this.drawOffset+10):0<this.drawOffset&&(this.bobDirection=-1,this.drawOffset=-this.drawOffset)
},draw:function(){
var b,c,d,e;
this.parent();
this.delivered?this.deliveredDone||(b=this.customerId*this.tileSize,e=d=this.tileSize,ig.system.context.globalAlpha=this.customerAlpha,this.custImage.draw(this.pos.x+this.customerOffset.x,this.pos.y+this.customerOffset.y,
b,0,d,e),ig.system.context.globalAlpha=1,ig.system.context.globalAlpha=this.heartAlpha,this.heartImage.draw(this.pos.x+this.customerOffset.x+15,this.pos.y+this.customerOffset.y-30),ig.system.context.globalAlpha=1):(b=this.tagId*this.tileSize,e=d=c=this.tileSize,this.tagImage.draw(this.pos.x,this.pos.y+this.drawOffset,b,c,d,e))
},resetDestination:function(){
this.soundPlayed=this.deliveredDone=this.delivered=!1;
this.resetBob()
},startDeliveryAnimation:function(){
this.deliveredTime=ig.system.clock.delta();

this.soundPlayed=this.deliveredDone=!1
}
})
});
ig.baked=!0;

ig.module("game.entities.game-control").requires("impact.entity","game.entities.game-ui","game.entities.game-building","game.entities.game-taxi","game.entities.game-customer","game.entities.game-destination").defines(function(){
EntityGameControl=ig.Entity.extend({
zIndex:100,cloud1Image:new ig.Image("media/graphics/game/ingameui/cloud1.png"),cloud2Image:new ig.Image("media/graphics/game/ingameui/cloud2.png"),cloud3Image:new ig.Image("media/graphics/game/ingameui/cloud3.png"),cloud1Pos:{
x:208,y:0
},
cloud2Pos:{
x:338,y:39
},cloud3Pos:{
x:42,y:24
},gameTime:0,gamePaused:!1,gameEnded:!1,gameWon:!1,gamePlaying:!1,gamePlayFast:!1,gameFailed:!1,tutorialMode:!1,ui:null,pointer:null,player:null,terrainBottom:[],terrainTileSize:40,terrainImage:null,buildings:[],buildingMap:[{
id:10,x:0,y:0,w:40,h:80
},{
id:20,x:40,y:0,w:80,h:120
},{
id:22,x:120,y:0,w:40,h:120
},{
id:23,x:160,y:0,w:40,h:120
},{
id:24,x:200,y:0,w:80,h:120
},{
id:17,x:280,y:0,w:40,h:80
},{
id:18,x:320,y:0,w:40,h:80
},{
id:19,x:0,y:80,w:40,h:40
},{
id:28,x:0,
y:120,w:40,h:40
},{
id:38,x:40,y:120,w:80,h:80
},{
id:40,x:120,y:120,w:80,h:80
},{
id:51,x:200,y:120,w:120,h:120
},{
id:37,x:0,y:160,w:40,h:40
},{
id:55,x:0,y:200,w:120,h:80
},{
id:76,x:120,y:200,w:80,h:160
},{
id:78,x:200,y:240,w:120,h:120
},{
id:73,x:0,y:280,w:80,h:80
},{
id:75,x:80,y:280,w:40,h:80
}],taxis:[],activatedTaxi:null,tapDragged:!1,taxiClicked:!1,tapTime:0,customers:[],destinations:[],numHints:2,hints:[],boardOffset:{
x:0,y:0
},init:function(b,c,d){
this.parent(b,c,d);
ig.global.wm||(this.ui=ig.game.spawnEntity(EntityGameUi,
0,0),ig.game.sortEntitiesDeferred())
},ready:function(){
this.pointer=ig.game.getEntitiesByType(EntityPointer)[0];
this.ui&&this.ui.ready();
this.setTerrainBottom();
this.spawnLevelEntities();
this.ui.showSign()
},draw:function(){
if(!ig.global.wm){
var b;
for(b=0;
b<ig.game.backgroundMaps.length;
b++){
var c=ig.game.backgroundMaps[b];
if(c.foreground)break;
if("bg"==c.name)c.setScreenPos(ig.game.screen.x,ig.game.screen.y),c.draw();
else if("terrain"==c.name||"road"==c.name)c.setScreenPos(-this.boardOffset.x+ig.game.screen.x,
-this.boardOffset.y+ig.game.screen.y),c.draw()
}if(null!=this.terrainImage)for(b=0;
b<this.terrainBottom.length;
b++)this.terrainImage.draw(this.boardOffset.x+this.terrainBottom[b].x,this.boardOffset.y+this.terrainBottom[b].y+this.terrainTileSize,this.terrainBottom[b].id*this.terrainTileSize,this.terrainTileSize,this.terrainTileSize,this.terrainImage.height-this.terrainTileSize);
this.cloud1Image.draw(this.cloud1Pos.x,this.cloud1Pos.y);
this.cloud2Image.draw(this.cloud2Pos.x,this.cloud2Pos.y);
this.cloud3Image.draw(this.cloud3Pos.x,
this.cloud3Pos.y);
this.parent()
}
},update:function(){
this.parent();
!this.gamePaused&&!this.gameEnded&&!this.tutorialMode&&(this.gameTime+=ig.system.tick,this.gamePlaying||this.checkInputs(),this.checkEndgameConditions())
},pause:function(){
this.pauseGame()
},unpause:function(){
this.unpauseGame()
},togglePauseGame:function(){
this.gamePaused?this.unpauseGame():this.pauseGame()
},pauseGame:function(){
!this.gameEnded&&!this.gamePaused&&(this.gamePaused=!0)
},unpauseGame:function(){
!this.gameEnded&&this.gamePaused&&
(this.gamePaused=!1)
},endGame:function(){
this.gameEnded||(this.gameEnded=!0)
},playGame:function(){
this.gamePlaying=!0;
this.gameFailed=this.gamePlayFast=!1;
this.activatedTaxi=null
},playGameFast:function(){
this.gamePlayFast=this.gamePlaying=!0;
this.gameFailed=!1;
this.activatedTaxi=null
},stopGame:function(){
this.gameEnded=this.gameFailed=this.gamePlayFast=this.gamePlaying=!1;
for(var b=0;
b<this.taxis.length;
b++)this.taxis[b].resetTaxi();
for(b=0;
b<this.customers.length;
b++)this.customers[b].resetCustomer();

for(b=0;
b<this.destinations.length;
b++)this.destinations[b].resetDestination()
},taxiCrashed:function(){
this.gameFailed=!0;
this.ui.showGameFailed();
ig.soundHandler.playSound(ig.soundHandler.SOUNDID.boom)
},customerCollected:function(b,c){
if(!(0>b||b>=this.customers.length)){
var d=this.customers[b];
c.taxiType==d.tagId?(c.addTag(d.tagId),c.addCustomer(d.customerId),d.collected=!0,ig.soundHandler.playSound(ig.soundHandler.SOUNDID.blop2)):(this.gameFailed=!0,this.ui.showGameFailed())
}
},customerDelivered:function(b,
c){
if(!(0>b||b>=this.destinations.length)){
var d=this.destinations[b],e=!1;
0<c.tags.length&&c.tags[c.tags.length-1]==d.tagId&&(e=!0);
e?(d.delivered=!0,c.tags.splice(c.tags.length-1,1),d.customerId=c.customers[c.customers.length-1],c.customers.splice(c.customers.length-1,1),d.startDeliveryAnimation(),ig.soundHandler.playSound(ig.soundHandler.SOUNDID.blop)):(this.gameFailed=!0,this.ui.showGameFailed())
}
},aabbCheck:function(b,c){
return b.x+b.w>c.x&&b.x<c.x+c.w&&b.y+b.h>c.y&&b.y<c.y+c.h?!0:!1
},checkEndgameConditions:function(){
if(!this.gameEnded&&
!this.gameFailed&&this.gamePlaying){
for(var b=!0,c=0;
c<this.destinations.length;
c++)if(!this.destinations[c].deliveredDone){
b=!1;
break
}b&&(ig.game.selectedCity<ig.game.levelStatus.length&&ig.game.selectedLevel<ig.game.levelStatus[ig.game.selectedCity].length&&(ig.game.levelStatus[ig.game.selectedCity][ig.game.selectedLevel]=2,b=ig.game.selectedLevel+1,b<ig.game.levelStatus[ig.game.selectedCity].length?2!=ig.game.levelStatus[ig.game.selectedCity][b]&&(ig.game.levelStatus[ig.game.selectedCity][b]=1):
(c=ig.game.selectedCity+1,b=0,c<ig.game.levelStatus.length&&b<ig.game.levelStatus[c].length&&2!=ig.game.levelStatus[c][b]&&(ig.game.levelStatus[c][b]=1)),ig.game.savePlayerStats()),this.gameEnded=this.gameWon=!0,this.ui.showGameWon())
}
},setTerrainBottom:function(){
this.terrainBottom=[];
var b;
for(b=0;
b<ig.game.backgroundMaps.length;
b++){
var c=ig.game.backgroundMaps[b];
if("terrain"==c.name){
this.terrainImage=c.tiles;
this.terrainTileSize=c.tilesize;
for(b=0;
b<c.data.length;
b++)for(var d=0;
d<c.data[b].length;
d++){
var e=
c.data[b][d];
if(0<e&&7>=e){
var f={

};
f.x=d*c.tilesize;
f.y=b*c.tilesize;
f.id=e-1;
this.terrainBottom.push(f)
}
}break
}
}
},spawnLevelEntities:function(){
this.boardOffset.x=0;
var b=15,c=0,d=11,e=0,f;
for(f=0;
f<ig.game.backgroundMaps.length;
f++){
var j=ig.game.backgroundMaps[f];
if("terrain"==j.name){
for(var l=0;
l<j.data.length;
l++)for(var n=0;
n<j.data[l].length;
n++){
var p=j.data[l][n];
0<p&&(n<d&&(d=n),l<b&&(b=l),n>e&&(e=n),l>c&&(c=l))
}break
}
}e>=d&&(this.boardOffset.x=40*((11-(e-d))/2)-40*d);
for(f=0;
f<ig.game.backgroundMaps.length;
f++)if(j=
ig.game.backgroundMaps[f],"buildings"==j.name){
for(l=0;
l<j.data.length;
l++)for(n=0;
n<j.data[l].length;
n++)p=j.data[l][n],0<p&&this.identifyAndSpawnBuilding(p,n,l);
break
}for(f=0;
f<ig.game.backgroundMaps.length;
f++)if(j=ig.game.backgroundMaps[f],"taxis"==j.name){
for(l=0;
l<j.data.length;
l++)for(n=0;
n<j.data[l].length;
n++)p=j.data[l][n],0<p&&(f=ig.game.spawnEntity(EntityGameTaxi,0,0),f.ready(),f.setId(p),f.setPos(n,l,this.terrainTileSize),ig.game.sortEntitiesDeferred(),this.taxis.push(f));
break
}for(f=
0;
f<ig.game.backgroundMaps.length;
f++)if(j=ig.game.backgroundMaps[f],"tags"==j.name){
for(l=0;
l<j.data.length;
l++)for(n=0;
n<j.data[l].length;
n++)p=j.data[l][n],0<p&&this.identifyAndSpawnTags(p,n,l);
break
}b=[];
for(f=0;
f<ig.game.backgroundMaps.length;
f++)if(j=ig.game.backgroundMaps[f],"hints1"==j.name)for(l=0;
l<j.data.length;
l++)for(n=0;
n<j.data[l].length;
n++)p=j.data[l][n],10<=p&&13>=p&&(p=this.reconstructHint(j.name,n,l))&&b.push(p);
0<b.length&&this.hints.push(b);
b=[];
for(f=0;
f<ig.game.backgroundMaps.length;
f++)if(j=
ig.game.backgroundMaps[f],"hints2"==j.name)for(l=0;
l<j.data.length;
l++)for(n=0;
n<j.data[l].length;
n++)p=j.data[l][n],10<=p&&13>=p&&(p=this.reconstructHint(j.name,n,l))&&b.push(p);
0<b.length&&this.hints.push(b)
},identifyAndSpawnBuilding:function(b,c,d){
for(var e=0;
e<this.buildingMap.length;
e++)if(this.buildingMap[e].id==b){
var f=ig.game.spawnEntity(EntityGameBuilding,0,0);
f.ready();
f.setId(b);
f.setPos(c,d,this.terrainTileSize);
ig.game.sortEntitiesDeferred();
this.buildings.push(f)
}
},identifyAndSpawnTags:function(b,
c,d){
if(1<=b&&3>=b){
var e=1;
for(mapIndex=0;
mapIndex<ig.game.backgroundMaps.length;
mapIndex++){
var f=ig.game.backgroundMaps[mapIndex];
if("customers"==f.name){
e=f.data[d][c];
break
}
}f=ig.game.spawnEntity(EntityGameCustomer,0,0);
f.ready();
f.setId(b);
f.setCustomerId(e);
f.setPos(c,d,this.terrainTileSize);
ig.game.sortEntitiesDeferred();
this.customers.push(f)
}else 4<=b&&6>=b&&(4<=b&&6>=b&&(b-=3),f=ig.game.spawnEntity(EntityGameDestination,0,0),f.ready(),f.setId(b),f.setPos(c,d,this.terrainTileSize),ig.game.sortEntitiesDeferred(),
this.destinations.push(f))
},reconstructHint:function(b,c,d){
var e=null;
for(mapIndex=0;
mapIndex<ig.game.backgroundMaps.length;
mapIndex++){
var f=ig.game.backgroundMaps[mapIndex];
if(f.name==b){
var j=f.data[d][c];
if(0==j)return null;
var e=[],l=null;
switch(j){
case 10:l=2;
break;
case 11:l=3;
break;
case 12:l=0;
break;
case 13:l=1
}if(null==l)return null;
for(e.push({
xCoord:c,yCoord:d
});
){
switch(l){
case 0:c+=1;
break;
case 1:c-=1;
break;
case 2:d-=1;
break;
case 3:d+=1
}if(0>d)break;
if(0>c)break;
if(d>=f.data.length)break;

if(c>=f.data[d].length)break;
j=f.data[d][c];
if(0==j)break;
var n=!0;
if(0==l)switch(j){
case 1:break;
case 2:l=3;
break;
case 3:l=2;
break;
case 7:break;
case 8:l=2;
break;
case 9:l=3;
break;
default:n=!1
}else if(1==l)switch(j){
case 1:break;
case 5:l=2;
break;
case 6:l=3;
break;
case 7:break;
case 8:l=3;
break;
case 9:l=2;
break;
default:n=!1
}else if(2==l)switch(j){
case 4:break;
case 2:l=1;
break;
case 6:l=0;
break;
case 7:break;
case 8:l=0;
break;
case 9:l=1;
break;
default:n=!1
}else if(3==l)switch(j){
case 4:break;
case 3:l=1;
break;

case 5:l=0;
break;
case 7:break;
case 8:l=1;
break;
case 9:l=0;
break;
default:n=!1
}n&&e.push({
xCoord:c,yCoord:d
})
}
}
}return e.reverse()
},checkInputs:function(){
if(ig.input.pressed("click")){
this.tapDragged=!0;
this.taxiClicked=!1;
this.tapTime=this.gameTime;
this.pointer.refreshPos();
var b={

};
b.x=this.pointer.pos.x;
b.y=this.pointer.pos.y;
b.w=this.pointer.size.x;
b.h=this.pointer.size.y;
for(var c=0;
c<this.taxis.length;
c++){
var d=this.taxis[c],e={

};
e.x=this.boardOffset.x+40*d.boardCoord.x+5;
e.y=this.boardOffset.y+
40*d.boardCoord.y+5;
e.w=30;
e.h=30;
if(this.aabbCheck(b,e)){
d==this.activatedTaxi?(this.activatedTaxi.path=[],this.activatedTaxi.trail.path=[]):this.activatedTaxi=d;
this.taxiClicked=!0;
break
}
}for(c=0;
c<this.taxis.length;
c++)if(d=this.taxis[c],e={

},e.x=this.boardOffset.x+40*d.boardCoord.x,e.y=this.boardOffset.y+40*d.boardCoord.y,1<d.path.length&&(e.x=this.boardOffset.x+40*d.path[d.path.length-1].xCoord,e.y=this.boardOffset.y+40*d.path[d.path.length-1].yCoord),e.w=40,e.h=40,this.aabbCheck(b,e)){
this.activatedTaxi=
d;
this.taxiClicked=!0;
b=Math.floor((-this.boardOffset.x+this.pointer.pos.x+this.pointer.size.x/2)/40);
c=Math.floor((-this.boardOffset.y+this.pointer.pos.y+this.pointer.size.y/2)/40);
this.activatedTaxi.setGoal(b,c);
break
}
}ig.input.released("click")&&(this.tapDragged=!1,1>this.gameTime-this.tapTime&&!this.taxiClicked&&(this.activatedTaxi=null,this.taxiClicked=!1));
if(ig.input.state("click")&&this.tapDragged)if(this.pointer.refreshPos(),b={

},b.x=this.pointer.pos.x,b.y=this.pointer.pos.y,b.w=this.pointer.size.x,
b.h=this.pointer.size.y,this.activatedTaxi)b=Math.floor((-this.boardOffset.x+this.pointer.pos.x+this.pointer.size.x/2)/40),c=Math.floor((-this.boardOffset.y+this.pointer.pos.y+this.pointer.size.y/2)/40),this.activatedTaxi.setGoal(b,c);
else for(c=0;
c<this.taxis.length;
c++)if(d=this.taxis[c],e={

},e.x=this.boardOffset.x+40*d.boardCoord.x,e.y=this.boardOffset.y+40*d.boardCoord.y,1<d.path.length&&(e.x=40*d.path[d.path.length-1].xCoord,e.y=40*d.path[d.path.length-1].yCoord),e.w=40,e.h=40,this.aabbCheck(b,
e)){
this.activatedTaxi=d;
this.taxiClicked=!0;
b=Math.floor((-this.boardOffset.x+this.pointer.pos.x+this.pointer.size.x/2)/40);
c=Math.floor((-this.boardOffset.y+this.pointer.pos.y+this.pointer.size.y/2)/40);
this.activatedTaxi.setGoal(b,c);
break
}
},giveHint:function(){
this.stopGame();
if(0!=this.numHints){
for(var b=0;
b<this.taxis.length;
b++)this.taxis[b].path=[],this.taxis[b].trail.path=[];
var c=0;
if(!(this.hints.length<=c)){
for(var d=0;
d<this.hints[c].length;
d++){
for(var e=null,f=this.hints[c][d],j=f[0].xCoord,
l=f[0].yCoord,b=0;
b<this.taxis.length;
b++)if(this.taxis[b].boardCoord.x==j&&this.taxis[b].boardCoord.y==l){
e=this.taxis[b];
break
}e&&(e.path=f,e.trail.path=f)
}if(1==this.numHints){
var n=f,c=1;
if(2>this.hints.length)return;
for(d=0;
d<this.hints[c].length;
d++){
e=null;
f=this.hints[c][d];
j=f[0].xCoord;
l=f[0].yCoord;
for(b=0;
b<this.taxis.length;
b++)if(this.taxis[b].boardCoord.x==j&&this.taxis[b].boardCoord.y==l){
e=this.taxis[b];
break
}if(e)e.path=f,e.trail.path=f;
else for(var p=0;
p<this.hints[0].length;
p++)if(n=
this.hints[0][p],n[n.length-1].xCoord==j&&n[n.length-1].yCoord==l){
for(var r=[],b=0;
b<n.length;
b++)r.push(n[b]);
for(b=1;
b<f.length;
b++)r.push(f[b]);
e=null;
for(b=0;
b<this.taxis.length;
b++)if(this.taxis[b].boardCoord.x==n[0].xCoord&&this.taxis[b].boardCoord.y==n[0].yCoord){
e=this.taxis[b];
break
}e&&(e.path=r,e.trail.path=r)
}
}
}this.numHints-=1
}
}
}
})
});
ig.baked=!0;

ig.module("game.levels.game").requires("impact.image","game.entities.game-control","game.entities.pointer-selector").defines(function(){
LevelGame={
entities:[{
type:"EntityGameControl",x:0,y:0
},{
type:"EntityPointerSelector",x:0,y:0
}],layer:[{
name:"bg",width:3,height:4,linkWithCollision:!1,visible:1,tilesetName:"media/graphics/game/bg.jpg",repeat:!1,preRender:!0,distance:"1",tilesize:160,foreground:!1,data:[[1,2,3],[4,5,6],[7,8,9],[10,11,12]]
},{
name:"terrain",width:12,height:16,linkWithCollision:!1,
visible:1,tilesetName:"media/graphics/game/tilesets/default/terrain.png",repeat:!1,preRender:!1,distance:"1",tilesize:40,foreground:!1,data:[[0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0],[0,0,9,10,10,10,10,10,10,11,0,0],[0,0,12,13,13,13,13,13,13,14,0,0],[0,0,12,13,13,13,13,13,13,14,0,0],[0,0,12,13,13,13,13,13,13,14,0,0],[0,0,12,13,13,13,13,13,13,14,0,0],[0,0,12,13,13,13,13,13,13,14,0,0],[0,0,2,3,3,3,3,3,3,4,0,0],[0,0,0,0,0,0,0,0,0,0,0,0],[0,
0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0]]
},{
name:"road",width:12,height:16,linkWithCollision:!1,visible:1,tilesetName:"media/graphics/game/tilesets/default/road.png",repeat:!1,preRender:!1,distance:"1",tilesize:40,foreground:!1,data:[[0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,8,9,0,12,7,9,0,0,0],[0,0,0,3,5,7,2,4,15,0,0,0],[0,0,0,3,5,1,2,4,0,0,0,
0],[0,0,0,3,5,6,2,4,14,0,0,0],[0,0,0,10,11,0,0,10,11,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0]]
},{
name:"buildings",width:12,height:16,linkWithCollision:!1,visible:1,tilesetName:"media/graphics/game/tilesets/default/buildings.png",repeat:!1,preRender:!1,distance:"1",tilesize:40,foreground:!1,data:[[0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0],[0,0,
0,0,0,0,31,32,0,0,0,0],[0,0,0,0,0,0,40,41,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,37,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0]]
},{
name:"customers",width:12,height:16,linkWithCollision:!1,visible:1,tilesetName:"media/graphics/game/tilesets/default/customer.png",repeat:!1,preRender:!1,distance:"1",
tilesize:40,foreground:!1,data:[[0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,1,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0]]
},{
name:"tags",width:12,height:16,linkWithCollision:!1,
visible:1,tilesetName:"media/graphics/game/tilesets/default/tags.png",repeat:!1,preRender:!1,distance:"1",tilesize:40,foreground:!1,data:[[0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,1,0,0,4,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0],
[0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0]]
},{
name:"taxis",width:12,height:16,linkWithCollision:!1,visible:1,tilesetName:"media/graphics/game/tilesets/default/taxis.png",repeat:!1,preRender:!1,distance:"1",tilesize:40,foreground:!1,data:[[0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,9,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,33,0,0,0],[0,0,0,0,0,0,0,0,0,
0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0]]
},{
name:"hints1",width:12,height:16,linkWithCollision:!1,visible:1,tilesetName:"media/graphics/game/tilesets/default/hints.png",repeat:!1,preRender:!1,distance:"1",tilesize:40,foreground:!1,data:[[0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,6,2,0,
12,2,0,0,0,0],[0,0,0,4,5,2,0,4,0,0,0,0],[0,0,0,4,6,7,1,3,0,0,0,0],[0,0,0,0,5,3,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0]]
},{
name:"hints2",width:12,height:16,linkWithCollision:!1,visible:1,tilesetName:"media/graphics/game/tilesets/default/hints.png",repeat:!1,preRender:!1,distance:"1",tilesize:40,foreground:!1,data:[[0,0,0,0,0,0,0,0,0,0,0,0],[0,0,
0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,12,2,4,0,0,0],[0,0,0,0,0,0,0,5,3,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0]]
}]
};
LevelGameResources=[new ig.Image("media/graphics/game/bg.jpg"),new ig.Image("media/graphics/game/tilesets/default/terrain.png"),
new ig.Image("media/graphics/game/tilesets/default/road.png"),new ig.Image("media/graphics/game/tilesets/default/buildings.png"),new ig.Image("media/graphics/game/tilesets/default/customer.png"),new ig.Image("media/graphics/game/tilesets/default/tags.png"),new ig.Image("media/graphics/game/tilesets/default/taxis.png"),new ig.Image("media/graphics/game/tilesets/default/hints.png"),new ig.Image("media/graphics/game/tilesets/default/hints.png")]
});
ig.baked=!0;

ig.module("game.entities.tutorial-control").requires("impact.entity","game.entities.game-control").defines(function(){
EntityTutorialControl=EntityGameControl.extend({
gamePaused:!1,gameEnded:!1,gameWon:!1,tutorialMode:!0,ui:null,pointer:null,player:null,drawTutorialPromptFlag:!1,showTutorialPromptDone:!1,hideTutorialPromptDone:!1,tutorialPromptRect:{
x:12,y:407,w:637,h:182
},line1Rect:{
x:175,y:34,w:377,h:32
},line2Rect:{
x:175,y:76,w:377,h:32
},line3Rect:{
x:175,y:118,w:377,h:32
},continueRect:{
x:559,y:104,
w:78,h:78
},continueBlink:!0,continueAlpha:1,continueTime:0,continueDuration:1,tutorialOffset:{
x:0,y:0
},tutorialTween:null,tutorialStage:0,playerStart:{
x:0,y:0
},point:null,pointRect:{
x:542,y:255,w:100,h:85
},boostRect:{
x:542,y:255,w:88,h:88
},balloonRect:{
x:542,y:255,w:88,h:88
},init:function(b,c,d){
this.line1Rect.x+=this.tutorialPromptRect.x;
this.line1Rect.y+=this.tutorialPromptRect.y;
this.line2Rect.x+=this.tutorialPromptRect.x;
this.line2Rect.y+=this.tutorialPromptRect.y;
this.line3Rect.x+=this.tutorialPromptRect.x;

this.line3Rect.y+=this.tutorialPromptRect.y;
this.continueRect.x+=this.tutorialPromptRect.x;
this.continueRect.y+=this.tutorialPromptRect.y;
this.parent(b,c,d)
},ready:function(){
this.parent();
this.showTutorialPrompt()
},update:function(){
!this.gamePaused&&!this.gameEnded&&(this.bgOffset.x-=ig.system.tick*this.cameraSpeed*this.bgScrollMultiplier,this.bgOffset.x<-ig.system.width&&(this.bgOffset.x%=ig.system.width),this.playerSpeed+=ig.system.tick*this.playerBoostAcceleration,this.playerSpeed<this.playerCruiseSpeed&&
0<=this.playerBoostAcceleration?(this.playerSpeed+=ig.system.tick*this.recoveryAmount,this.playerSpeed>this.playerCruiseSpeed&&(this.playerSpeed=this.playerCruiseSpeed)):this.playerSpeed>this.playerCruiseSpeed&&0==this.playerBoostAcceleration&&(this.playerSpeed-=ig.system.tick*this.boostAmount/this.boostDuration,this.playerSpeed<this.playerCruiseSpeed&&(this.playerSpeed=this.playerCruiseSpeed)),this.playerSpeed>this.playerMaxSpeed?(this.playerSpeed=this.playerMaxSpeed,this.playerBoostAcceleration=
0):this.playerSpeed<this.playerMinSpeed&&(this.playerSpeed=this.playerMinSpeed,this.playerBoostAcceleration=0),this.cameraSpeed=this.playerSpeed,this.drawTutorialPromptFlag&&this.updateTutorialPrompt(),this.tutorialMode||(this.gameTime+=ig.system.tick,this.gameDistance+=ig.system.tick*this.playerSpeed,0<this.playerBoostAcceleration?(this.playerBoostAcceleration-=this.boostAmount/this.boostDuration*ig.system.tick,0>this.playerBoostAcceleration&&(this.playerBoostAcceleration=0)):0>this.playerBoostAcceleration&&
(this.playerBoostAcceleration+=this.recoveryAmount*ig.system.tick,0<this.playerBoostAcceleration&&(this.playerBoostAcceleration=0))))
},draw:function(){
this.parent();
this.drawTutorialPromptFlag&&this.drawTutorialPrompt()
},aabbCheck:function(b,c){
return b.x+b.w>c.x&&b.x<c.x+c.w&&b.y+b.h>c.y&&b.y<c.y+c.h?!0:!1
},drawTutorialPrompt:function(){
0==this.tutorialStage?(this.drawBox(),this.drawText(_STRINGS.Tutorial["T1-0"],this.line1Rect),this.drawText(_STRINGS.Tutorial["T1-1"],this.line2Rect),this.drawText(_STRINGS.Tutorial["T1-2"],
this.line3Rect),this.drawContinue()):1==this.tutorialStage?(this.drawBox(),this.drawText(_STRINGS.Tutorial["T2-0"],this.line2Rect),this.drawContinue()):2==this.tutorialStage?(this.drawBox(),this.drawText(_STRINGS.Tutorial["T3-0"],this.line1Rect),this.drawText(_STRINGS.Tutorial["T3-1"],this.line2Rect),this.drawText(_STRINGS.Tutorial["T3-2"],this.line3Rect)):3==this.tutorialStage?(this.drawBox(),this.drawText(_STRINGS.Tutorial["T4-0"],this.line2Rect),this.drawContinue()):4==this.tutorialStage?(this.drawBox(),
this.drawText(_STRINGS.Tutorial["T5-0"],this.line1Rect),this.drawText(_STRINGS.Tutorial["T5-1"],this.line2Rect),this.drawContinue()):5==this.tutorialStage?(this.drawBox(),this.drawText(_STRINGS.Tutorial["T6-0"],this.line1Rect),this.drawText(_STRINGS.Tutorial["T6-1"],this.line2Rect)):6==this.tutorialStage?(this.drawBox(),this.drawText(_STRINGS.Tutorial["T7-0"],this.line1Rect),this.drawText(_STRINGS.Tutorial["T7-1"],this.line2Rect),this.drawText(_STRINGS.Tutorial["T7-2"],this.line3Rect)):7==this.tutorialStage&&
(this.drawBox(),this.drawText(_STRINGS.Tutorial["T8-0"],this.line1Rect),this.drawText(_STRINGS.Tutorial["T8-1"],this.line2Rect),this.drawContinue())
},updateTutorialPrompt:function(){
if(!this.showTutorialPromptDone||!this.hideTutorialPromptDone)this.tutorialTween.update(),this.balloon&&!this.balloon._killed&&this.balloon.collected&&(this.balloon.centerPos.y+=-60*ig.system.tick*this.cameraSpeed,this.balloon.pos.x=this.balloon.centerPos.x-this.balloon.centerOffset.x,this.balloon.pos.y=this.balloon.centerPos.y-
this.balloon.centerOffset.y),this.plane&&!this.plane._killed&&(this.plane.centerPos.x+=-60*ig.system.tick*this.cameraSpeed,this.plane.pos.x=this.plane.centerPos.x-this.plane.centerOffset.x);
else{
this.continueBlink&&(this.continueAlpha=0.05>=this.continueTime?0.2:0.05<this.continueTime&&0.45>=this.continueTime?0.2+0.8*((this.continueTime-0.05)/0.4):0.55>=this.continueTime?1:0.55<this.continueTime&&0.95>=this.continueTime?1-0.8*((this.continueTime-0.55)/0.4):0.2,this.continueTime+=ig.system.tick,this.continueTime>
this.continueDuration&&(this.continueTime-=this.continueDuration));
this.pointer.refreshPos();
var b={

};
b.x=this.pointer.pos.x;
b.y=this.pointer.pos.y;
b.w=this.pointer.size.x;
b.h=this.pointer.size.y;
this.aabbCheck(b,this.continueRect)&&ig.input.released("click")&&(0==this.tutorialStage?(this.hideTutorialPrompt(),ig.soundHandler.playSound(ig.soundHandler.SOUNDID.button)):1==this.tutorialStage?(this.hideTutorialPrompt(),ig.soundHandler.playSound(ig.soundHandler.SOUNDID.button)):3==this.tutorialStage?(this.hideTutorialPrompt(),
ig.soundHandler.playSound(ig.soundHandler.SOUNDID.button)):4==this.tutorialStage?this.continueBlink&&(this.hideTutorialPrompt(),ig.soundHandler.playSound(ig.soundHandler.SOUNDID.button)):6!=this.tutorialStage&&7==this.tutorialStage&&(this.hideTutorialPrompt(),ig.soundHandler.playSound(ig.soundHandler.SOUNDID.button)),ig.input.clearPressed());
if(2==this.tutorialStage)this.aabbCheck(b,this.pointRect)&&ig.input.pressed("click")&&(this.player.pointToPos.x=this.pointer.pos.x+this.pointer.size.x/2,this.player.pointToPos.y=
this.pointer.pos.y+this.pointer.size.y/2),this.point&&!this.point.collected&&(this.point.pos.x>this.pointRect.x&&(this.point.centerPos.x+=ig.system.tick*this.cameraSpeed*this.point.scrollMultiplier*this.point.scrollVector.x,this.point.centerPos.y+=ig.system.tick*this.cameraSpeed*this.point.scrollMultiplier*this.point.scrollVector.y,this.point.pos.x=this.point.centerPos.x-this.point.centerOffset.x,this.point.pos.y=this.point.centerPos.y-this.point.centerOffset.y),this.point.checkPlayerCollision(),
this.point.collected&&this.hideTutorialPrompt());
else if(4==this.tutorialStage)if(this.cloud){
if(this.cloud._killed||-150>this.cloud.pos.x)this.continueBlink=!0,this.cloud.kill(),this.cloud=null
}else this.continueBlink=!0;
else 5==this.tutorialStage?(this.aabbCheck(b,this.boostRect)&&ig.input.pressed("click")&&(this.player.pointToPos.x=this.pointer.pos.x+this.pointer.size.x/2,this.player.pointToPos.y=this.pointer.pos.y+this.pointer.size.y/2),this.boost&&!this.boost.collected&&(this.boost.pos.x>this.boostRect.x&&
(this.boost.centerPos.x+=ig.system.tick*this.cameraSpeed*this.boost.scrollMultiplier*this.boost.scrollVector.x,this.boost.centerPos.y+=ig.system.tick*this.cameraSpeed*this.boost.scrollMultiplier*this.boost.scrollVector.y,this.boost.pos.x=this.boost.centerPos.x-this.boost.centerOffset.x,this.boost.pos.y=this.boost.centerPos.y-this.boost.centerOffset.y),this.boost.checkPlayerCollision(),this.boost.collected&&this.hideTutorialPrompt()),this.plane&&300>this.plane.pos.x&&(this.plane.centerPos.x+=30*ig.system.tick*
this.cameraSpeed,this.plane.pos.x=this.plane.centerPos.x-this.plane.centerOffset.x)):6==this.tutorialStage?(this.aabbCheck(b,this.balloonRect)&&ig.input.pressed("click")&&(this.player.pointToPos.x=this.pointer.pos.x+this.pointer.size.x/2,this.player.pointToPos.y=this.pointer.pos.y+this.pointer.size.y/2),this.balloon&&!this.balloon.collected&&(this.balloon.pos.y>this.balloonRect.y+30&&(this.balloon.centerPos.y+=-15*ig.system.tick*this.cameraSpeed,this.balloon.pos.x=this.balloon.centerPos.x-this.balloon.centerOffset.x,
this.balloon.pos.y=this.balloon.centerPos.y-this.balloon.centerOffset.y),this.balloon.checkPlayerCollision(),this.balloon.collected&&this.hideTutorialPrompt())):7==this.tutorialStage&&this.balloon&&(this.balloon.centerPos.y+=-60*ig.system.tick*this.cameraSpeed,this.balloon.pos.x=this.balloon.centerPos.x-this.balloon.centerOffset.x,this.balloon.pos.y=this.balloon.centerPos.y-this.balloon.centerOffset.y)
}
},showTutorialPrompt:function(){
this.showTutorialPromptDone=!1;
this.drawTutorialPromptFlag=this.hideTutorialPromptDone=
!0;
this.tutorialOffset.y=ig.system.height;
this.tutorialTween=this.tween({
tutorialOffset:{
x:0,y:0
}
},0.5,{
easing:ig.Tween.Easing.Elastic.EaseOut,entity:this,onComplete:function(){
this.entity.showTutorialPromptDone=!0
}
});
this.tutorialTween.start()
},hideTutorialPrompt:function(){
this.showTutorialPromptDone=!0;
this.hideTutorialPromptDone=!1;
this.drawTutorialPromptFlag=!0;
this.tutorialTween=this.tween({
tutorialOffset:{
x:0,y:ig.system.height
}
},0.5,{
easing:ig.Tween.Easing.Linear.EaseNone,entity:this,onComplete:function(){
this.entity.hideTutorialPromptDone=
!0;
this.entity.nextTutorialStage()
}
});
this.tutorialTween.start()
},nextTutorialStage:function(){
0==this.tutorialStage?(this.tutorialStage+=1,this.showTutorialPrompt()):1==this.tutorialStage?(this.tutorialStage+=1,this.showTutorialPrompt()):2==this.tutorialStage?(this.tutorialStage+=1,this.showTutorialPrompt(),this.player.pointToPos.x=this.playerStart.x,this.player.pointToPos.y=this.playerStart.y):3==this.tutorialStage?(this.continueBlink=!1,this.tutorialStage+=1,this.showTutorialPrompt()):4==this.tutorialStage?
(this.continueBlink=!0,this.tutorialStage+=1,this.showTutorialPrompt()):5==this.tutorialStage?(this.continueBlink=!0,this.tutorialStage+=1,this.showTutorialPrompt(),this.player.pointToPos.x=this.playerStart.x,this.player.pointToPos.y=this.playerStart.y):6==this.tutorialStage?(this.continueBlink=!0,this.tutorialStage+=1,this.showTutorialPrompt(),this.playerStart={
x:73,y:310
},this.player.pointToPos.x=this.playerStart.x,this.player.pointToPos.y=this.playerStart.y):7==this.tutorialStage&&(ig.game.tutorialStart=
this.bgOffset.x,ig.game.director.jumpTo(LevelGame))
},roundRect:function(b,c,d,e,f,j,l,n){
"undefined"==typeof n&&(n=!0);
"undefined"===typeof j&&(j=5);
b.beginPath();
b.moveTo(c+j,d);
b.lineTo(c+e-j,d);
b.quadraticCurveTo(c+e,d,c+e,d+j);
b.lineTo(c+e,d+f-j);
b.quadraticCurveTo(c+e,d+f,c+e-j,d+f);
b.lineTo(c+j,d+f);
b.quadraticCurveTo(c,d+f,c,d+f-j);
b.lineTo(c,d+j);
b.quadraticCurveTo(c,d,c+j,d);
b.closePath();
n&&b.stroke();
l&&b.fill()
},drawBox:function(){

},drawText:function(b,c){
var d=ig.system.context;
d.font=
"22px luckiestguy, Helvetica, Verdana";
d.fillStyle="#ffffff";
ig.system.context.measureText(b);
ig.system.context.measureText("m");
var e=this.tutorialOffset.x+c.x+c.w/2,f=this.tutorialOffset.y+c.y+c.h/2;
d.save();
d.translate(e,f);
d.textAlign="center";
d.fillText(b,0,0);
d.restore()
},drawContinue:function(){
if(this.continueBlink){
var b=ig.system.context;
b.font="24px luckiestguy, Helvetica, Verdana";
b.fillStyle="#ffffff";
ig.system.context.save();
ig.system.context.globalAlpha=1;
this.continueBlink&&(ig.system.context.globalAlpha=
this.continueAlpha);
ig.system.context.restore()
}
}
})
});
ig.baked=!0;
ig.module("game.levels.tutorial").requires("impact.image","game.entities.tutorial-control","game.entities.pointer-selector").defines(function(){
LevelTutorial={
entities:[{
type:"EntityTutorialControl",x:0,y:0
},{
type:"EntityPointerSelector",x:0,y:0
}],layer:[]
}
});
ig.baked=!0;

ig.module("game.levels.0101").requires("impact.image","game.entities.game-control","game.entities.pointer-selector").defines(function(){
Level0101={
entities:[{
type:"EntityGameControl",x:0,y:0
},{
type:"EntityPointerSelector",x:0,y:0
}],layer:[{
name:"bg",width:3,height:4,linkWithCollision:!1,visible:1,tilesetName:"media/graphics/game/bg.jpg",repeat:!1,preRender:!0,distance:"1",tilesize:160,foreground:!1,data:[[1,2,3],[4,5,6],[7,8,9],[10,11,12]]
},{
name:"terrain",width:12,height:16,linkWithCollision:!1,
visible:1,tilesetName:"media/graphics/game/tilesets/default/terrain.png",repeat:!1,preRender:!1,distance:"1",tilesize:40,foreground:!1,data:[[0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0],[0,9,10,10,10,10,10,10,10,10,11,0],[0,12,13,13,13,13,13,13,13,13,14,0],[0,2,3,3,3,3,3,3,3,3,4,0],[0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0],[0,
0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0]]
},{
name:"road",width:12,height:16,linkWithCollision:!1,visible:1,tilesetName:"media/graphics/game/tilesets/default/road.png",repeat:!1,preRender:!1,distance:"1",tilesize:40,foreground:!1,data:[[0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0],[0,12,2,2,2,2,2,2,2,2,13,0],[0,0,0,0,0,0,0,0,0,0,0,
0],[0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0]]
},{
name:"buildings",width:12,height:16,linkWithCollision:!1,visible:1,tilesetName:"media/graphics/game/tilesets/default/buildings.png",repeat:!1,preRender:!1,distance:"1",tilesize:40,foreground:!1,data:[[0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,
0,0,0,0,0,0,0,0],[0,0,9,0,0,0,0,0,0,0,1,0],[0,0,18,0,0,0,0,37,0,0,10,0],[0,0,0,8,0,29,30,0,0,0,0,0],[0,0,0,17,0,38,39,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0]]
},{
name:"customers",width:12,height:16,linkWithCollision:!1,visible:1,tilesetName:"media/graphics/game/tilesets/default/customer.png",repeat:!1,preRender:!1,distance:"1",tilesize:40,foreground:!1,
data:[[0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,2,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0]]
},{
name:"tags",width:12,height:16,linkWithCollision:!1,visible:1,tilesetName:"media/graphics/game/tilesets/default/tags.png",
repeat:!1,preRender:!1,distance:"1",tilesize:40,foreground:!1,data:[[0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,1,0,0,0,0,4,0],[0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0]]
},{
name:"taxis",width:12,
height:16,linkWithCollision:!1,visible:1,tilesetName:"media/graphics/game/tilesets/default/taxis.png",repeat:!1,preRender:!1,distance:"1",tilesize:40,foreground:!1,data:[[0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0],[0,5,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,
0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0]]
},{
name:"hints1",width:12,height:16,linkWithCollision:!1,visible:1,tilesetName:"media/graphics/game/tilesets/default/hints.png",repeat:!1,preRender:!1,distance:"1",tilesize:40,foreground:!1,data:[[0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,
0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0]]
},{
name:"hints2",width:12,height:16,linkWithCollision:!1,visible:1,tilesetName:"media/graphics/game/tilesets/default/hints.png",repeat:!1,preRender:!1,distance:"1",tilesize:40,foreground:!1,data:[[0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,
0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0]]
}]
};
Level0101Resources=[new ig.Image("media/graphics/game/bg.jpg"),new ig.Image("media/graphics/game/tilesets/default/terrain.png"),new ig.Image("media/graphics/game/tilesets/default/road.png"),new ig.Image("media/graphics/game/tilesets/default/buildings.png"),
new ig.Image("media/graphics/game/tilesets/default/customer.png"),new ig.Image("media/graphics/game/tilesets/default/tags.png"),new ig.Image("media/graphics/game/tilesets/default/taxis.png"),new ig.Image("media/graphics/game/tilesets/default/hints.png"),new ig.Image("media/graphics/game/tilesets/default/hints.png")]
});
ig.baked=!0;

ig.module("game.levels.0102").requires("impact.image","game.entities.game-control","game.entities.pointer-selector").defines(function(){
Level0102={
entities:[{
type:"EntityGameControl",x:0,y:0
},{
type:"EntityPointerSelector",x:0,y:0
}],layer:[{
name:"bg",width:3,height:4,linkWithCollision:!1,visible:1,tilesetName:"media/graphics/game/bg.jpg",repeat:!1,preRender:!0,distance:"1",tilesize:160,foreground:!1,data:[[1,2,3],[4,5,6],[7,8,9],[10,11,12]]
},{
name:"terrain",width:12,height:16,linkWithCollision:!1,
visible:1,tilesetName:"media/graphics/game/tilesets/default/terrain.png",repeat:!1,preRender:!1,distance:"1",tilesize:40,foreground:!1,data:[[0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0],[0,0,9,10,10,10,10,10,10,11,0,0],[0,9,13,13,13,13,13,13,13,13,11,0],[0,12,13,13,13,13,13,13,13,13,14,0],[0,12,13,13,13,13,13,13,13,13,14,0],[0,12,13,13,13,13,13,13,13,13,14,0],[0,12,13,13,13,13,13,13,13,13,14,0],[0,12,13,13,13,13,13,13,13,13,14,0],[0,2,13,
13,13,13,13,13,13,13,4,0],[0,0,2,3,3,3,3,3,3,4,0,0],[0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0]]
},{
name:"road",width:12,height:16,linkWithCollision:!1,visible:1,tilesetName:"media/graphics/game/tilesets/default/road.png",repeat:!1,preRender:!1,distance:"1",tilesize:40,foreground:!1,data:[[0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0],[0,0,8,2,9,0,0,8,2,9,0,0],[0,0,3,0,3,0,0,3,0,3,0,
0],[0,0,3,0,10,13,0,3,0,3,0,0],[0,0,3,0,0,0,0,3,0,3,0,0],[0,0,10,2,2,2,2,11,0,3,0,0],[0,0,0,0,0,0,0,0,0,3,0,0],[0,0,12,2,2,2,2,2,2,11,0,0],[0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0]]
},{
name:"buildings",width:12,height:16,linkWithCollision:!1,visible:1,tilesetName:"media/graphics/game/tilesets/default/buildings.png",repeat:!1,preRender:!1,distance:"1",tilesize:40,foreground:!1,data:[[0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0],[0,
0,0,0,0,0,0,0,0,0,0,0],[0,0,0,29,30,0,0,46,47,48,0,0],[0,0,0,38,39,4,0,55,56,57,0,0],[0,37,0,0,0,13,0,0,9,0,0,0],[0,0,0,0,0,22,0,0,18,0,0,0],[0,0,0,0,0,0,0,0,66,0,0,0],[0,0,0,19,0,0,0,0,75,0,0,0],[0,0,0,8,0,8,0,8,0,0,0,0],[0,0,0,17,0,17,0,17,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0]]
},{
name:"customers",width:12,height:16,linkWithCollision:!1,visible:1,tilesetName:"media/graphics/game/tilesets/default/customer.png",
repeat:!1,preRender:!1,distance:"1",tilesize:40,foreground:!1,data:[[0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,2,0,4,0,6,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0]]
},{
name:"tags",width:12,
height:16,linkWithCollision:!1,visible:1,tilesetName:"media/graphics/game/tilesets/default/tags.png",repeat:!1,preRender:!1,distance:"1",tilesize:40,foreground:!1,data:[[0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,5,0,0,0,0,5,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,5,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,2,0,2,0,2,0,0,0],[0,0,0,0,0,0,0,0,0,0,
0,0],[0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0]]
},{
name:"taxis",width:12,height:16,linkWithCollision:!1,visible:1,tilesetName:"media/graphics/game/tilesets/default/taxis.png",repeat:!1,preRender:!1,distance:"1",tilesize:40,foreground:!1,data:[[0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,
0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0],[0,0,21,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0]]
},{
name:"hints1",width:12,height:16,linkWithCollision:!1,visible:1,tilesetName:"media/graphics/game/tilesets/default/hints.png",repeat:!1,preRender:!1,distance:"1",tilesize:40,foreground:!1,data:[[0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,
0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,12,2,0,0],[0,0,0,0,0,0,0,0,0,4,0,0],[0,0,0,0,0,0,0,0,0,4,0,0],[0,0,0,0,0,0,0,0,0,4,0,0],[0,0,0,0,0,0,0,0,0,4,0,0],[0,0,0,0,0,0,0,0,0,4,0,0],[0,0,1,1,1,1,1,1,1,3,0,0],[0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0]]
},{
name:"hints2",width:12,height:16,linkWithCollision:!1,visible:1,tilesetName:"media/graphics/game/tilesets/default/hints.png",repeat:!1,preRender:!1,distance:"1",tilesize:40,foreground:!1,data:[[0,
0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0],[0,0,6,1,2,0,0,6,1,0,0,0],[0,0,4,0,4,0,0,4,0,0,0,0],[0,0,4,0,5,13,0,4,0,0,0,0],[0,0,4,0,0,0,0,4,0,0,0,0],[0,0,5,1,1,1,1,3,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0]]
}]
};
Level0102Resources=[new ig.Image("media/graphics/game/bg.jpg"),new ig.Image("media/graphics/game/tilesets/default/terrain.png"),
new ig.Image("media/graphics/game/tilesets/default/road.png"),new ig.Image("media/graphics/game/tilesets/default/buildings.png"),new ig.Image("media/graphics/game/tilesets/default/customer.png"),new ig.Image("media/graphics/game/tilesets/default/tags.png"),new ig.Image("media/graphics/game/tilesets/default/taxis.png"),new ig.Image("media/graphics/game/tilesets/default/hints.png"),new ig.Image("media/graphics/game/tilesets/default/hints.png")]
});
ig.baked=!0;

ig.module("game.levels.0103").requires("impact.image","game.entities.game-control","game.entities.pointer-selector").defines(function(){
Level0103={
entities:[{
type:"EntityGameControl",x:0,y:0
},{
type:"EntityPointerSelector",x:0,y:0
}],layer:[{
name:"bg",width:3,height:4,linkWithCollision:!1,visible:1,tilesetName:"media/graphics/game/bg.jpg",repeat:!1,preRender:!0,distance:"1",tilesize:160,foreground:!1,data:[[1,2,3],[4,5,6],[7,8,9],[10,11,12]]
},{
name:"terrain",width:12,height:16,linkWithCollision:!1,
visible:1,tilesetName:"media/graphics/game/tilesets/default/terrain.png",repeat:!1,preRender:!1,distance:"1",tilesize:40,foreground:!1,data:[[0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0],[0,0,9,10,10,10,10,10,11,0,0,0],[0,0,13,13,13,13,13,13,13,11,0,0],[0,0,13,13,13,13,13,13,13,13,0,0],[0,0,13,13,13,13,13,13,13,13,0,0],[0,0,13,13,13,13,13,13,13,13,0,0],[0,0,13,13,13,13,13,13,13,13,0,0],[0,0,13,13,13,13,13,13,13,13,0,0],[0,0,12,13,13,13,13,
13,13,13,0,0],[0,0,2,10,10,10,10,10,10,14,0,0],[0,0,0,2,3,3,3,3,3,4,0,0],[0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0]]
},{
name:"road",width:12,height:16,linkWithCollision:!1,visible:1,tilesetName:"media/graphics/game/tilesets/default/road.png",repeat:!1,preRender:!1,distance:"1",tilesize:40,foreground:!1,data:[[0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,12,2,2,9,0,0,0,0,0],[0,0,0,0,0,0,3,0,0,0,0,0],
[0,0,0,8,2,2,1,2,9,0,0,0],[0,0,0,3,0,0,3,0,3,0,0,0],[0,0,0,3,0,0,3,0,3,0,0,0],[0,0,0,10,2,2,11,0,3,0,0,0],[0,0,0,0,0,0,0,0,3,0,0,0],[0,0,0,12,2,2,2,2,11,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0]]
},{
name:"buildings",width:12,height:16,linkWithCollision:!1,visible:1,tilesetName:"media/graphics/game/tilesets/default/buildings.png",repeat:!1,preRender:!1,distance:"1",tilesize:40,foreground:!1,data:[[0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,
0,0,0,0,0,0,0,0],[0,0,0,46,47,48,0,8,0,0,0,0],[0,0,0,55,56,57,0,17,0,0,0,0],[0,0,0,0,0,0,0,9,0,0,0,0],[0,0,0,0,0,0,0,18,37,0,0,0],[0,0,1,0,6,7,0,0,0,19,0,0],[0,0,10,0,15,16,0,0,0,0,0,0],[0,0,0,0,24,25,0,0,0,0,0,0],[0,0,0,0,0,0,29,30,0,0,0,0],[0,0,0,0,0,0,38,39,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0]]
},{
name:"customers",width:12,height:16,linkWithCollision:!1,visible:1,tilesetName:"media/graphics/game/tilesets/default/customer.png",
repeat:!1,preRender:!1,distance:"1",tilesize:40,foreground:!1,data:[[0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,4,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0]]
},{
name:"tags",width:12,
height:16,linkWithCollision:!1,visible:1,tilesetName:"media/graphics/game/tilesets/default/tags.png",repeat:!1,preRender:!1,distance:"1",tilesize:40,foreground:!1,data:[[0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,6,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,3,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,
0,0],[0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0]]
},{
name:"taxis",width:12,height:16,linkWithCollision:!1,visible:1,tilesetName:"media/graphics/game/tilesets/default/taxis.png",repeat:!1,preRender:!1,distance:"1",tilesize:40,foreground:!1,data:[[0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,
0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,37,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0]]
},{
name:"hints1",width:12,height:16,linkWithCollision:!1,visible:1,tilesetName:"media/graphics/game/tilesets/default/hints.png",repeat:!1,preRender:!1,distance:"1",tilesize:40,foreground:!1,data:[[0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,
0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,6,1,1,1,1,2,0,0,0],[0,0,0,4,0,0,0,0,4,0,0,0],[0,0,0,4,0,0,0,0,4,0,0,0],[0,0,0,10,0,0,0,0,4,0,0,0],[0,0,0,0,0,0,0,0,4,0,0,0],[0,0,0,1,1,1,1,1,3,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0]]
},{
name:"hints2",width:12,height:16,linkWithCollision:!1,visible:1,tilesetName:"media/graphics/game/tilesets/default/hints.png",repeat:!1,preRender:!1,distance:"1",tilesize:40,foreground:!1,data:[[0,
0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,12,1,1,2,0,0,0,0,0],[0,0,0,0,0,0,4,0,0,0,0,0],[0,0,0,0,0,0,4,0,0,0,0,0],[0,0,0,0,0,0,4,0,0,0,0,0],[0,0,0,0,0,0,4,0,0,0,0,0],[0,0,0,5,1,1,3,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0]]
}]
};
Level0103Resources=[new ig.Image("media/graphics/game/bg.jpg"),new ig.Image("media/graphics/game/tilesets/default/terrain.png"),
new ig.Image("media/graphics/game/tilesets/default/road.png"),new ig.Image("media/graphics/game/tilesets/default/buildings.png"),new ig.Image("media/graphics/game/tilesets/default/customer.png"),new ig.Image("media/graphics/game/tilesets/default/tags.png"),new ig.Image("media/graphics/game/tilesets/default/taxis.png"),new ig.Image("media/graphics/game/tilesets/default/hints.png"),new ig.Image("media/graphics/game/tilesets/default/hints.png")]
});
ig.baked=!0;

ig.module("game.levels.0104").requires("impact.image","game.entities.game-control","game.entities.pointer-selector").defines(function(){
Level0104={
entities:[{
type:"EntityGameControl",x:0,y:0
},{
type:"EntityPointerSelector",x:0,y:0
}],layer:[{
name:"bg",width:3,height:4,linkWithCollision:!1,visible:1,tilesetName:"media/graphics/game/bg.jpg",repeat:!1,preRender:!0,distance:"1",tilesize:160,foreground:!1,data:[[1,2,3],[4,5,6],[7,8,9],[10,11,12]]
},{
name:"terrain",width:12,height:16,linkWithCollision:!1,
visible:1,tilesetName:"media/graphics/game/tilesets/default/terrain.png",repeat:!1,preRender:!1,distance:"1",tilesize:40,foreground:!1,data:[[0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,9,10,10,10,10,11,0],[0,0,0,9,10,13,13,13,13,13,14,0],[0,0,0,12,13,13,13,13,13,13,4,0],[0,0,9,13,13,13,13,13,13,14,0,0],[0,0,12,13,13,13,13,13,13,14,0,0],[0,0,12,13,13,13,13,13,13,13,11,0],[0,0,12,13,13,13,13,13,13,13,14,0],[0,9,13,13,13,13,13,13,13,13,14,0],[0,12,13,13,13,
13,13,13,13,13,14,0],[0,2,13,13,13,13,13,13,13,13,4,0],[0,0,2,3,3,3,3,3,3,4,0,0],[0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0]]
},{
name:"road",width:12,height:16,linkWithCollision:!1,visible:1,tilesetName:"media/graphics/game/tilesets/default/road.png",repeat:!1,preRender:!1,distance:"1",tilesize:40,foreground:!1,data:[[0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,8,2,2,7,2,13,0,0],[0,0,0,0,3,0,0,3,0,
0,0,0],[0,0,0,0,3,0,0,3,0,0,0,0],[0,0,0,8,6,2,2,1,2,9,0,0],[0,0,0,3,0,0,0,3,0,3,0,0],[0,0,0,3,0,0,0,3,0,3,0,0],[0,12,2,6,2,2,2,1,2,11,0,0],[0,0,0,0,0,0,0,15,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0]]
},{
name:"buildings",width:12,height:16,linkWithCollision:!1,visible:1,tilesetName:"media/graphics/game/tilesets/default/buildings.png",repeat:!1,preRender:!1,distance:"1",tilesize:40,foreground:!1,data:[[0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0],[0,
0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,46,47,48,0,66,9,0],[0,0,0,0,0,55,56,57,0,75,18,0],[0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,8,0,64,65,0,0,0,0,0],[0,0,0,17,0,73,74,0,28,0,0,0],[0,0,0,0,0,0,0,0,0,0,8,0],[0,0,0,0,29,30,0,0,1,0,17,0],[0,0,0,0,38,39,0,0,10,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,9,0,0,0,0,0],[0,0,0,0,0,0,18,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0]]
},{
name:"customers",width:12,height:16,linkWithCollision:!1,visible:1,tilesetName:"media/graphics/game/tilesets/default/customer.png",
repeat:!1,preRender:!1,distance:"1",tilesize:40,foreground:!1,data:[[0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,1,0,6,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0]]
},{
name:"tags",width:12,
height:16,linkWithCollision:!1,visible:1,tilesetName:"media/graphics/game/tilesets/default/tags.png",repeat:!1,preRender:!1,distance:"1",tilesize:40,foreground:!1,data:[[0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,4,0,0,5,0,0],[0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,1,0,2,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,
0,0],[0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0]]
},{
name:"taxis",width:12,height:16,linkWithCollision:!1,visible:1,tilesetName:"media/graphics/game/tilesets/default/taxis.png",repeat:!1,preRender:!1,distance:"1",tilesize:40,foreground:!1,data:[[0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,
0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0],[0,5,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,25,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0]]
},{
name:"hints1",width:12,height:16,linkWithCollision:!1,visible:1,tilesetName:"media/graphics/game/tilesets/default/hints.png",repeat:!1,preRender:!1,distance:"1",tilesize:40,foreground:!1,data:[[0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,
0,0,0,0,0,0,0,0,0],[0,0,0,0,6,1,13,0,0,0,0,0],[0,0,0,0,4,0,0,0,0,0,0,0],[0,0,0,0,4,0,0,0,0,0,0,0],[0,0,0,0,5,1,1,2,0,0,0,0],[0,0,0,0,0,0,0,4,0,0,0,0],[0,0,0,0,0,0,0,4,0,0,0,0],[0,1,1,1,1,1,1,3,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0]]
},{
name:"hints2",width:12,height:16,linkWithCollision:!1,visible:1,tilesetName:"media/graphics/game/tilesets/default/hints.png",repeat:!1,preRender:!1,distance:"1",tilesize:40,foreground:!1,data:[[0,
0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,6,1,13,0,0],[0,0,0,0,0,0,0,4,0,0,0,0],[0,0,0,0,0,0,0,4,0,0,0,0],[0,0,0,0,0,0,0,5,1,2,0,0],[0,0,0,0,0,0,0,0,0,4,0,0],[0,0,0,0,0,0,0,0,0,4,0,0],[0,0,0,0,0,0,0,6,1,3,0,0],[0,0,0,0,0,0,0,4,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0]]
}]
};
Level0104Resources=[new ig.Image("media/graphics/game/bg.jpg"),new ig.Image("media/graphics/game/tilesets/default/terrain.png"),
new ig.Image("media/graphics/game/tilesets/default/road.png"),new ig.Image("media/graphics/game/tilesets/default/buildings.png"),new ig.Image("media/graphics/game/tilesets/default/customer.png"),new ig.Image("media/graphics/game/tilesets/default/tags.png"),new ig.Image("media/graphics/game/tilesets/default/taxis.png"),new ig.Image("media/graphics/game/tilesets/default/hints.png"),new ig.Image("media/graphics/game/tilesets/default/hints.png")]
});
ig.baked=!0;

ig.module("game.levels.0105").requires("impact.image","game.entities.game-control","game.entities.pointer-selector").defines(function(){
Level0105={
entities:[{
type:"EntityGameControl",x:0,y:0
},{
type:"EntityPointerSelector",x:0,y:0
}],layer:[{
name:"bg",width:3,height:4,linkWithCollision:!1,visible:1,tilesetName:"media/graphics/game/bg.jpg",repeat:!1,preRender:!0,distance:"1",tilesize:160,foreground:!1,data:[[1,2,3],[4,5,6],[7,8,9],[10,11,12]]
},{
name:"terrain",width:12,height:16,linkWithCollision:!1,
visible:1,tilesetName:"media/graphics/game/tilesets/default/terrain.png",repeat:!1,preRender:!1,distance:"1",tilesize:40,foreground:!1,data:[[0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0],[0,9,10,11,0,0,0,0,0,9,10,11],[0,12,13,14,0,0,0,0,0,12,13,14],[0,2,3,13,10,11,0,9,10,13,3,4],[0,0,0,12,13,14,0,12,13,14,0,0],[0,0,9,13,13,13,10,13,13,13,11,0],[0,0,12,13,13,13,13,13,13,13,14,0],[0,0,2,13,13,13,3,13,13,13,4,0],[0,0,0,12,13,14,0,12,13,14,0,0],[0,9,10,13,3,4,0,2,3,13,
10,11],[0,12,13,14,0,0,0,0,0,12,13,14],[0,2,3,4,0,0,0,0,0,2,3,4],[0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0]]
},{
name:"road",width:12,height:16,linkWithCollision:!1,visible:1,tilesetName:"media/graphics/game/tilesets/default/road.png",repeat:!1,preRender:!1,distance:"1",tilesize:40,foreground:!1,data:[[0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0],[0,8,2,9,0,0,0,0,0,8,2,9],[0,3,0,3,0,0,0,0,0,3,0,3],[0,10,2,1,2,9,0,8,2,1,2,11],[0,0,0,3,0,3,0,3,0,3,0,0],[0,0,8,
6,2,1,7,1,2,6,9,0],[0,0,3,0,0,5,1,4,0,0,3,0],[0,0,10,7,2,1,6,1,2,7,11,0],[0,0,0,3,0,3,0,3,0,3,0,0],[0,8,2,1,2,11,0,10,2,1,2,9],[0,3,0,3,0,0,0,0,0,3,0,3],[0,10,2,11,0,0,0,0,0,10,2,11],[0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0]]
},{
name:"buildings",width:12,height:16,linkWithCollision:!1,visible:1,tilesetName:"media/graphics/game/tilesets/default/buildings.png",repeat:!1,preRender:!1,distance:"1",tilesize:40,foreground:!1,data:[[0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,
0,0,0,0,0,0,0],[0,0,66,0,0,0,0,0,0,0,0,0],[0,0,75,0,4,0,0,0,0,0,0,0],[0,0,0,0,13,0,0,0,1,0,0,0],[0,0,0,0,22,0,0,0,10,0,0,0],[0,0,0,0,0,0,0,0,29,30,0,0],[0,0,0,0,0,0,0,0,38,39,0,0],[0,0,0,0,9,0,0,0,0,0,0,0],[0,0,0,0,18,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0]]
},{
name:"customers",width:12,height:16,linkWithCollision:!1,visible:1,tilesetName:"media/graphics/game/tilesets/default/customer.png",repeat:!1,
preRender:!1,distance:"1",tilesize:40,foreground:!1,data:[[0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,5,0,0],[0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,2,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,3,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0]]
},{
name:"tags",width:12,height:16,
linkWithCollision:!1,visible:1,tilesetName:"media/graphics/game/tilesets/default/tags.png",repeat:!1,preRender:!1,distance:"1",tilesize:40,foreground:!1,data:[[0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,2,0,0],[0,0,6,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,6,0,0,0,5,0,0,0],[0,0,0,0,0,3,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,3,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0],[0,0,
0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0]]
},{
name:"taxis",width:12,height:16,linkWithCollision:!1,visible:1,tilesetName:"media/graphics/game/tilesets/default/taxis.png",repeat:!1,preRender:!1,distance:"1",tilesize:40,foreground:!1,data:[[0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0],[0,0,29,0,0,0,0,0,0,0,45,
0],[0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0]]
},{
name:"hints1",width:12,height:16,linkWithCollision:!1,visible:1,tilesetName:"media/graphics/game/tilesets/default/hints.png",repeat:!1,preRender:!1,distance:"1",tilesize:40,foreground:!1,data:[[0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,6,1,2],[0,0,0,0,0,0,0,0,
0,4,0,4],[0,0,0,0,0,0,0,6,1,8,1,3],[0,0,0,0,0,0,0,4,0,4,0,0],[0,0,0,0,0,0,6,3,12,3,0,0],[0,0,4,0,0,0,4,0,0,0,0,0],[0,0,5,1,1,1,3,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0]]
},{
name:"hints2",width:12,height:16,linkWithCollision:!1,visible:1,tilesetName:"media/graphics/game/tilesets/default/hints.png",repeat:!1,preRender:!1,distance:"1",tilesize:40,foreground:!1,data:[[0,0,0,0,
0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0],[0,0,12,2,0,0,0,0,0,0,0,0],[0,0,0,4,0,0,0,0,0,0,0,0],[0,0,0,5,1,2,0,0,0,0,0,0],[0,0,0,0,0,5,1,2,0,0,4,0],[0,0,0,0,0,0,0,4,0,6,3,0],[0,0,0,0,0,0,0,4,0,4,0,0],[0,0,0,0,0,0,0,5,1,3,0,0],[0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0]]
}]
};
Level0105Resources=[new ig.Image("media/graphics/game/bg.jpg"),new ig.Image("media/graphics/game/tilesets/default/terrain.png"),
new ig.Image("media/graphics/game/tilesets/default/road.png"),new ig.Image("media/graphics/game/tilesets/default/buildings.png"),new ig.Image("media/graphics/game/tilesets/default/customer.png"),new ig.Image("media/graphics/game/tilesets/default/tags.png"),new ig.Image("media/graphics/game/tilesets/default/taxis.png"),new ig.Image("media/graphics/game/tilesets/default/hints.png"),new ig.Image("media/graphics/game/tilesets/default/hints.png")]
});
ig.baked=!0;

ig.module("game.levels.0201").requires("impact.image","game.entities.game-control","game.entities.pointer-selector").defines(function(){
Level0201={
entities:[{
type:"EntityGameControl",x:0,y:0
},{
type:"EntityPointerSelector",x:0,y:0
}],layer:[{
name:"bg",width:3,height:4,linkWithCollision:!1,visible:1,tilesetName:"media/graphics/game/bg.jpg",repeat:!1,preRender:!0,distance:"1",tilesize:160,foreground:!1,data:[[1,2,3],[4,5,6],[7,8,9],[10,11,12]]
},{
name:"terrain",width:12,height:16,linkWithCollision:!1,
visible:1,tilesetName:"media/graphics/game/tilesets/default/terrain.png",repeat:!1,preRender:!1,distance:"1",tilesize:40,foreground:!1,data:[[0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0],[0,9,10,10,10,11,0,9,10,10,10,11],[0,12,13,13,13,13,10,13,13,13,13,14],[0,12,13,13,13,13,13,13,13,13,13,14],[0,12,13,13,13,13,13,13,13,13,13,14],[0,12,13,13,13,13,13,13,13,13,13,14],[0,12,13,13,13,13,13,13,13,13,13,14],[0,12,13,13,13,13,13,13,13,13,13,14],[0,2,13,13,13,13,13,13,13,
13,13,4],[0,0,2,13,13,13,13,13,13,13,4,0],[0,0,0,2,3,3,3,3,3,4,0,0],[0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0]]
},{
name:"road",width:12,height:16,linkWithCollision:!1,visible:1,tilesetName:"media/graphics/game/tilesets/default/road.png",repeat:!1,preRender:!1,distance:"1",tilesize:40,foreground:!1,data:[[0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0],[0,0,14,0,14,0,0,0,14,0,14,0],[0,0,3,0,5,2,7,2,4,0,3,0],[0,
0,3,0,3,0,3,0,3,0,3,0],[0,0,3,0,5,2,1,2,4,0,3,0],[0,0,3,0,3,0,3,0,3,0,3,0],[0,0,10,2,1,2,1,2,1,2,11,0],[0,0,0,0,3,0,3,0,3,0,0,0],[0,0,0,0,10,2,6,2,11,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0]]
},{
name:"buildings",width:12,height:16,linkWithCollision:!1,visible:1,tilesetName:"media/graphics/game/tilesets/default/buildings.png",repeat:!1,preRender:!1,distance:"1",tilesize:40,foreground:!1,data:[[0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,
0,0,0,0,0,0,0],[0,0,0,0,29,30,0,0,1,0,0,0],[0,0,0,0,38,39,64,65,10,0,0,0],[0,0,0,0,0,0,73,74,0,0,0,0],[0,0,0,0,0,1,0,66,0,0,0,37],[0,0,0,9,0,10,0,75,0,0,0,0],[0,0,0,18,0,0,0,0,0,0,0,0],[0,0,0,0,0,4,0,0,0,28,0,0],[0,0,0,0,0,13,0,0,0,0,0,0],[0,0,0,0,0,22,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0]]
},{
name:"customers",width:12,height:16,linkWithCollision:!1,visible:1,tilesetName:"media/graphics/game/tilesets/default/customer.png",
repeat:!1,preRender:!1,distance:"1",tilesize:40,foreground:!1,data:[[0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,6,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,4,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,2,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0]]
},{
name:"tags",width:12,
height:16,linkWithCollision:!1,visible:1,tilesetName:"media/graphics/game/tilesets/default/tags.png",repeat:!1,preRender:!1,distance:"1",tilesize:40,foreground:!1,data:[[0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,4,0,0,0,6,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,4,0,1,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,3,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,1,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,
0,0],[0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0]]
},{
name:"taxis",width:12,height:16,linkWithCollision:!1,visible:1,tilesetName:"media/graphics/game/tilesets/default/taxis.png",repeat:!1,preRender:!1,distance:"1",tilesize:40,foreground:!1,data:[[0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0],[0,0,45,0,0,0,0,0,0,0,13,0],[0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,
0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0]]
},{
name:"hints1",width:12,height:16,linkWithCollision:!1,visible:1,tilesetName:"media/graphics/game/tilesets/default/hints.png",repeat:!1,preRender:!1,distance:"1",tilesize:40,foreground:!1,data:[[0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0],[0,0,4,
0,0,0,0,0,11,0,0,0],[0,0,4,0,0,0,6,1,3,0,0,0],[0,0,4,0,0,0,4,0,0,0,0,0],[0,0,4,0,0,0,4,0,0,0,0,0],[0,0,4,0,0,0,4,0,0,0,0,0],[0,0,5,1,1,1,3,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0]]
},{
name:"hints2",width:12,height:16,linkWithCollision:!1,visible:1,tilesetName:"media/graphics/game/tilesets/default/hints.png",repeat:!1,preRender:!1,distance:"1",tilesize:40,foreground:!1,data:[[0,
0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,11,0,0,0,0,0,4,0],[0,0,0,0,4,0,0,0,0,0,4,0],[0,0,0,0,4,0,0,0,0,0,4,0],[0,0,0,0,5,1,1,1,2,0,4,0],[0,0,0,0,0,0,0,0,4,0,4,0],[0,0,0,0,0,0,6,1,8,1,3,0],[0,0,0,0,0,0,4,0,4,0,0,0],[0,0,0,0,0,0,5,1,3,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0]]
}]
};
Level0201Resources=[new ig.Image("media/graphics/game/bg.jpg"),new ig.Image("media/graphics/game/tilesets/default/terrain.png"),
new ig.Image("media/graphics/game/tilesets/default/road.png"),new ig.Image("media/graphics/game/tilesets/default/buildings.png"),new ig.Image("media/graphics/game/tilesets/default/customer.png"),new ig.Image("media/graphics/game/tilesets/default/tags.png"),new ig.Image("media/graphics/game/tilesets/default/taxis.png"),new ig.Image("media/graphics/game/tilesets/default/hints.png"),new ig.Image("media/graphics/game/tilesets/default/hints.png")]
});
ig.baked=!0;

ig.module("game.levels.0202").requires("impact.image","game.entities.game-control","game.entities.pointer-selector").defines(function(){
Level0202={
entities:[{
type:"EntityGameControl",x:0,y:0
},{
type:"EntityPointerSelector",x:0,y:0
}],layer:[{
name:"bg",width:3,height:4,linkWithCollision:!1,visible:1,tilesetName:"media/graphics/game/bg.jpg",repeat:!1,preRender:!0,distance:"1",tilesize:160,foreground:!1,data:[[1,2,3],[4,5,6],[7,8,9],[10,11,12]]
},{
name:"terrain",width:12,height:16,linkWithCollision:!1,
visible:1,tilesetName:"media/graphics/game/tilesets/default/terrain.png",repeat:!1,preRender:!1,distance:"1",tilesize:40,foreground:!1,data:[[0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,9,10,10,10,11,0,0,0,0],[0,0,9,10,10,10,10,10,11,0,0,0],[0,9,13,13,13,13,13,13,13,11,0,0],[9,13,13,13,13,13,13,13,13,13,11,0],[12,13,13,13,13,13,13,13,13,13,14,0],[12,13,13,13,13,13,13,13,13,13,14,0],[12,13,13,13,13,13,13,13,13,13,14,0],[2,13,13,13,13,13,13,13,13,13,4,0],[0,2,
13,13,13,13,13,13,13,4,0,0],[0,0,2,13,13,13,13,13,4,0,0,0],[0,0,0,2,3,3,3,4,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0]]
},{
name:"road",width:12,height:16,linkWithCollision:!1,visible:1,tilesetName:"media/graphics/game/tilesets/default/road.png",repeat:!1,preRender:!1,distance:"1",tilesize:40,foreground:!1,data:[[0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,8,2,7,2,9,0,0,0,0],[0,0,0,3,0,3,0,
3,0,0,0,0],[0,8,2,1,2,1,2,1,2,9,0,0],[0,3,0,3,0,3,0,3,0,3,0,0],[0,10,2,1,2,1,2,1,2,11,0,0],[0,0,0,3,0,3,0,3,0,0,0,0],[0,0,0,10,2,1,2,11,0,0,0,0],[0,0,0,0,0,15,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0]]
},{
name:"buildings",width:12,height:16,linkWithCollision:!1,visible:1,tilesetName:"media/graphics/game/tilesets/default/buildings.png",repeat:!1,preRender:!1,distance:"1",tilesize:40,foreground:!1,data:[[0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,
0],[0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,46,47,48,0,0,0,0,0],[0,0,0,0,55,56,57,0,2,3,0,0],[0,31,32,0,0,0,0,0,11,12,0,0],[0,40,41,0,0,0,0,0,20,21,0,0],[0,0,0,0,0,0,0,0,0,0,0,0],[9,0,0,0,0,0,0,0,0,0,0,0],[18,0,0,0,1,0,0,0,9,0,0,0],[0,0,0,0,10,0,0,0,18,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,8,0,0,0,0,0,0,0,0],[0,0,0,17,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0]]
},{
name:"customers",width:12,height:16,linkWithCollision:!1,visible:1,tilesetName:"media/graphics/game/tilesets/default/customer.png",
repeat:!1,preRender:!1,distance:"1",tilesize:40,foreground:!1,data:[[0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,4,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,6,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,1,0,2,0,3,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0]]
},{
name:"tags",width:12,
height:16,linkWithCollision:!1,visible:1,tilesetName:"media/graphics/game/tilesets/default/tags.png",repeat:!1,preRender:!1,distance:"1",tilesize:40,foreground:!1,data:[[0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,5,0,5,0,0,0,0,0],[0,0,0,0,0,2,0,0,0,0,0,0],[0,0,5,0,0,0,0,0,5,0,0,0],[0,0,0,0,0,2,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,2,0,2,0,2,0,0,0,0],[0,0,0,0,5,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,
0,0],[0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0]]
},{
name:"taxis",width:12,height:16,linkWithCollision:!1,visible:1,tilesetName:"media/graphics/game/tilesets/default/taxis.png",repeat:!1,preRender:!1,distance:"1",tilesize:40,foreground:!1,data:[[0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,
0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,25,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0]]
},{
name:"hints1",width:12,height:16,linkWithCollision:!1,visible:1,tilesetName:"media/graphics/game/tilesets/default/hints.png",repeat:!1,preRender:!1,distance:"1",tilesize:40,foreground:!1,data:[[0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,
0,0,0,0,0,0,0,0,0],[0,0,0,0,12,2,0,0,0,0,0,0],[0,0,0,0,0,4,0,0,0,0,0,0],[0,0,0,0,0,5,1,1,1,2,0,0],[0,0,0,0,0,0,0,0,0,4,0,0],[0,0,0,0,0,0,0,6,1,3,0,0],[0,0,0,0,0,0,0,4,0,0,0,0],[0,0,0,0,0,6,1,3,0,0,0,0],[0,0,0,0,0,4,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0]]
},{
name:"hints2",width:12,height:16,linkWithCollision:!1,visible:1,tilesetName:"media/graphics/game/tilesets/default/hints.png",repeat:!1,preRender:!1,distance:"1",tilesize:40,foreground:!1,data:[[0,
0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,6,1,0,12,2,0,0,0,0],[0,0,0,4,0,0,0,4,0,0,0,0],[0,6,1,7,1,2,0,4,0,0,0,0],[0,4,0,4,0,4,0,4,0,0,0,0],[0,5,1,7,1,7,1,3,0,0,0,0],[0,0,0,4,0,4,0,0,0,0,0,0],[0,0,0,5,1,3,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0]]
}]
};
Level0202Resources=[new ig.Image("media/graphics/game/bg.jpg"),new ig.Image("media/graphics/game/tilesets/default/terrain.png"),
new ig.Image("media/graphics/game/tilesets/default/road.png"),new ig.Image("media/graphics/game/tilesets/default/buildings.png"),new ig.Image("media/graphics/game/tilesets/default/customer.png"),new ig.Image("media/graphics/game/tilesets/default/tags.png"),new ig.Image("media/graphics/game/tilesets/default/taxis.png"),new ig.Image("media/graphics/game/tilesets/default/hints.png"),new ig.Image("media/graphics/game/tilesets/default/hints.png")]
});
ig.baked=!0;

ig.module("game.levels.0203").requires("impact.image","game.entities.game-control","game.entities.pointer-selector").defines(function(){
Level0203={
entities:[{
type:"EntityGameControl",x:0,y:0
},{
type:"EntityPointerSelector",x:0,y:0
}],layer:[{
name:"bg",width:3,height:4,linkWithCollision:!1,visible:1,tilesetName:"media/graphics/game/bg.jpg",repeat:!1,preRender:!0,distance:"1",tilesize:160,foreground:!1,data:[[1,2,3],[4,5,6],[7,8,9],[10,11,12]]
},{
name:"terrain",width:12,height:16,linkWithCollision:!1,
visible:1,tilesetName:"media/graphics/game/tilesets/default/terrain.png",repeat:!1,preRender:!1,distance:"1",tilesize:40,foreground:!1,data:[[0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0],[0,9,10,10,10,10,10,10,10,11,0,0],[9,13,13,13,13,13,13,13,13,13,11,0],[12,13,13,13,13,13,13,13,13,13,14,0],[12,13,13,13,13,13,13,13,13,13,14,0],[12,13,13,13,13,13,13,13,13,13,14,0],[12,13,13,13,13,13,13,13,13,13,14,0],[12,13,13,13,13,13,13,13,13,13,14,0],[12,13,13,13,13,13,13,13,13,
13,14,0],[12,13,13,13,13,13,13,13,13,13,14,0],[12,13,13,13,13,13,13,13,13,13,14,0],[2,3,3,3,3,3,3,3,3,3,4,0],[0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0]]
},{
name:"road",width:12,height:16,linkWithCollision:!1,visible:1,tilesetName:"media/graphics/game/tilesets/default/road.png",repeat:!1,preRender:!1,distance:"1",tilesize:40,foreground:!1,data:[[0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0],[0,8,2,2,2,7,2,2,2,9,0,0],[0,3,0,0,0,3,0,0,
0,3,0,0],[0,3,0,0,0,3,0,0,0,3,0,0],[12,1,2,2,2,1,2,2,2,1,13,0],[0,3,0,0,0,3,0,0,0,3,0,0],[0,5,2,2,2,1,2,2,2,4,0,0],[0,3,0,0,0,3,0,0,0,3,0,0],[0,3,0,0,0,3,0,0,0,3,0,0],[12,6,2,2,2,6,2,2,2,6,13,0],[0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0]]
},{
name:"buildings",width:12,height:16,linkWithCollision:!1,visible:1,tilesetName:"media/graphics/game/tilesets/default/buildings.png",repeat:!1,preRender:!1,distance:"1",tilesize:40,foreground:!1,data:[[0,0,0,0,0,0,0,0,0,0,0,0],
[0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,66,0,0,0,0,0],[0,0,0,0,0,0,75,0,0,0,0,0],[0,0,0,4,0,0,0,0,0,0,9,0],[0,0,0,13,0,0,0,0,0,0,18,0],[0,0,0,22,0,0,28,0,0,0,0,0],[0,0,8,0,0,0,0,29,30,0,0,0],[0,0,17,0,0,0,0,38,39,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0],[0,0,46,47,48,0,0,64,65,0,0,0],[0,0,55,56,57,0,0,73,74,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0]]
},{
name:"customers",width:12,height:16,linkWithCollision:!1,visible:1,tilesetName:"media/graphics/game/tilesets/default/customer.png",
repeat:!1,preRender:!1,distance:"1",tilesize:40,foreground:!1,data:[[0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,6,0,0,0,0,0,0],[0,0,0,0,1,0,0,0,0,3,0,0],[0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,5,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0]]
},{
name:"tags",width:12,
height:16,linkWithCollision:!1,visible:1,tilesetName:"media/graphics/game/tilesets/default/tags.png",repeat:!1,preRender:!1,distance:"1",tilesize:40,foreground:!1,data:[[0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,5,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,1,0,0,0,0,0,0],[0,0,0,4,1,0,0,0,0,2,0,0],[0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,3,0,6,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,4,0,0,0,0,0,0,
0,0],[0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0]]
},{
name:"taxis",width:12,height:16,linkWithCollision:!1,visible:1,tilesetName:"media/graphics/game/tilesets/default/taxis.png",repeat:!1,preRender:!1,distance:"1",tilesize:40,foreground:!1,data:[[0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0],[5,0,0,0,0,0,0,0,0,0,17,0],[0,0,0,0,0,0,0,
0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0],[37,0,0,0,0,0,0,0,0,0,1,0],[0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0]]
},{
name:"hints1",width:12,height:16,linkWithCollision:!1,visible:1,tilesetName:"media/graphics/game/tilesets/default/hints.png",repeat:!1,preRender:!1,distance:"1",tilesize:40,foreground:!1,data:[[0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,
0,0,0,12,1,1,2,0,0],[0,0,0,0,0,0,0,0,0,4,0,0],[0,0,0,0,0,0,0,0,0,4,0,0],[0,0,0,0,0,0,0,0,0,5,1,0],[0,0,0,0,0,0,0,0,0,0,0,0],[0,6,1,1,1,1,1,13,0,0,0,0],[0,4,0,0,0,0,0,0,0,0,0,0],[0,4,0,0,0,0,0,0,0,0,0,0],[1,3,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0]]
},{
name:"hints2",width:12,height:16,linkWithCollision:!1,visible:1,tilesetName:"media/graphics/game/tilesets/default/hints.png",repeat:!1,preRender:!1,distance:"1",tilesize:40,foreground:!1,data:[[0,
0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0],[0,6,1,1,1,2,0,0,0,0,0,0],[0,4,0,0,0,4,0,0,0,0,0,0],[0,4,0,0,0,4,0,0,0,0,0,0],[0,5,1,1,1,7,1,1,1,2,0,0],[0,0,0,0,0,4,0,0,0,4,0,0],[0,0,0,0,0,4,0,0,0,4,0,0],[0,0,0,0,0,4,0,0,0,4,0,0],[0,0,0,0,0,4,0,0,0,4,0,0],[0,0,0,12,1,3,0,0,0,5,1,0],[0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0]]
}]
};
Level0203Resources=[new ig.Image("media/graphics/game/bg.jpg"),new ig.Image("media/graphics/game/tilesets/default/terrain.png"),
new ig.Image("media/graphics/game/tilesets/default/road.png"),new ig.Image("media/graphics/game/tilesets/default/buildings.png"),new ig.Image("media/graphics/game/tilesets/default/customer.png"),new ig.Image("media/graphics/game/tilesets/default/tags.png"),new ig.Image("media/graphics/game/tilesets/default/taxis.png"),new ig.Image("media/graphics/game/tilesets/default/hints.png"),new ig.Image("media/graphics/game/tilesets/default/hints.png")]
});
ig.baked=!0;

ig.module("game.levels.0204").requires("impact.image","game.entities.game-control","game.entities.pointer-selector").defines(function(){
Level0204={
entities:[{
type:"EntityGameControl",x:0,y:0
},{
type:"EntityPointerSelector",x:0,y:0
}],layer:[{
name:"bg",width:3,height:4,linkWithCollision:!1,visible:1,tilesetName:"media/graphics/game/bg.jpg",repeat:!1,preRender:!0,distance:"1",tilesize:160,foreground:!1,data:[[1,2,3],[4,5,6],[7,8,9],[10,11,12]]
},{
name:"terrain",width:12,height:16,linkWithCollision:!1,
visible:1,tilesetName:"media/graphics/game/tilesets/default/terrain.png",repeat:!1,preRender:!1,distance:"1",tilesize:40,foreground:!1,data:[[0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0],[9,10,10,10,10,10,10,10,10,11,0,0],[12,13,13,3,3,13,13,13,13,14,0,0],[2,13,13,0,0,13,13,13,13,14,0,0],[0,12,13,0,9,13,13,13,13,14,0,0],[0,12,13,13,13,13,13,3,13,13,0,0],[0,12,13,13,13,13,4,0,13,13,0,0],[0,12,13,13,13,13,0,0,13,13,11,0],[0,2,13,13,13,13,13,
13,13,13,14,0],[0,0,2,3,3,3,3,3,3,3,4,0],[0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0]]
},{
name:"road",width:12,height:16,linkWithCollision:!1,visible:1,tilesetName:"media/graphics/game/tilesets/default/road.png",repeat:!1,preRender:!1,distance:"1",tilesize:40,foreground:!1,data:[[0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0],[12,2,7,2,2,7,2,2,9,0,0,0],[0,0,3,0,0,3,0,0,3,0,0,0],[0,0,3,
0,8,1,9,0,3,0,0,0],[0,0,5,2,1,1,1,2,4,0,0,0],[0,0,3,0,10,1,11,0,3,0,0,0],[0,0,3,0,0,3,0,0,3,0,0,0],[0,0,10,2,2,6,2,2,6,2,13,0],[0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0]]
},{
name:"buildings",width:12,height:16,linkWithCollision:!1,visible:1,tilesetName:"media/graphics/game/tilesets/default/buildings.png",repeat:!1,preRender:!1,distance:"1",tilesize:40,foreground:!1,data:[[0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,
0,0,0,0,0],[0,0,0,9,0,0,31,32,0,0,0,0],[0,0,0,18,0,0,40,41,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,66,0,0,0,0,0,0,8,0],[0,0,0,75,19,0,0,0,0,0,17,0],[0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0]]
},{
name:"customers",width:12,height:16,linkWithCollision:!1,visible:1,tilesetName:"media/graphics/game/tilesets/default/customer.png",repeat:!1,
preRender:!1,distance:"1",tilesize:40,foreground:!1,data:[[0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,1,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,4,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0]]
},{
name:"tags",width:12,height:16,
linkWithCollision:!1,visible:1,tilesetName:"media/graphics/game/tilesets/default/tags.png",repeat:!1,preRender:!1,distance:"1",tilesize:40,foreground:!1,data:[[0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,4,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,2,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,1,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,5,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0],[0,0,
0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0]]
},{
name:"taxis",width:12,height:16,linkWithCollision:!1,visible:1,tilesetName:"media/graphics/game/tilesets/default/taxis.png",repeat:!1,preRender:!1,distance:"1",tilesize:40,foreground:!1,data:[[0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0],[21,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0],
[0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,1,0],[0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0]]
},{
name:"hints1",width:12,height:16,linkWithCollision:!1,visible:1,tilesetName:"media/graphics/game/tilesets/default/hints.png",repeat:!1,preRender:!1,distance:"1",tilesize:40,foreground:!1,data:[[0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,
0,0,0],[0,0,0,0,0,6,1,13,0,0,0,0],[0,0,0,0,0,4,0,0,0,0,0,0],[0,0,0,0,6,3,0,0,0,0,0,0],[0,0,0,0,4,0,6,1,2,0,0,0],[0,0,0,0,5,1,3,0,4,0,0,0],[0,0,0,0,0,0,0,0,4,0,0,0],[0,0,0,0,0,0,0,0,5,1,1,0],[0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0]]
},{
name:"hints2",width:12,height:16,linkWithCollision:!1,visible:1,tilesetName:"media/graphics/game/tilesets/default/hints.png",repeat:!1,preRender:!1,distance:"1",tilesize:40,foreground:!1,data:[[0,0,0,0,0,
0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0],[1,1,2,0,0,0,0,0,0,0,0,0],[0,0,4,0,0,0,0,0,0,0,0,0],[0,0,4,0,0,6,2,0,0,0,0,0],[0,0,5,1,1,7,3,0,0,0,0,0],[0,0,0,0,0,4,0,0,0,0,0,0],[0,0,0,0,0,4,0,0,0,0,0,0],[0,0,0,12,1,3,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0]]
}]
};
Level0204Resources=[new ig.Image("media/graphics/game/bg.jpg"),new ig.Image("media/graphics/game/tilesets/default/terrain.png"),
new ig.Image("media/graphics/game/tilesets/default/road.png"),new ig.Image("media/graphics/game/tilesets/default/buildings.png"),new ig.Image("media/graphics/game/tilesets/default/customer.png"),new ig.Image("media/graphics/game/tilesets/default/tags.png"),new ig.Image("media/graphics/game/tilesets/default/taxis.png"),new ig.Image("media/graphics/game/tilesets/default/hints.png"),new ig.Image("media/graphics/game/tilesets/default/hints.png")]
});
ig.baked=!0;

ig.module("game.levels.0205").requires("impact.image","game.entities.game-control","game.entities.pointer-selector").defines(function(){
Level0205={
entities:[{
type:"EntityGameControl",x:0,y:0
},{
type:"EntityPointerSelector",x:0,y:0
}],layer:[{
name:"bg",width:3,height:4,linkWithCollision:!1,visible:1,tilesetName:"media/graphics/game/bg.jpg",repeat:!1,preRender:!0,distance:"1",tilesize:160,foreground:!1,data:[[1,2,3],[4,5,6],[7,8,9],[10,11,12]]
},{
name:"terrain",width:12,height:16,linkWithCollision:!1,
visible:1,tilesetName:"media/graphics/game/tilesets/default/terrain.png",repeat:!1,preRender:!1,distance:"1",tilesize:40,foreground:!1,data:[[0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0],[9,13,10,10,10,10,10,10,10,10,11,0],[12,13,13,13,13,13,13,13,3,13,14,0],[12,13,13,13,13,13,13,14,0,12,14,0],[12,13,13,13,13,13,13,14,0,12,14,0],[12,13,13,13,13,13,13,14,0,12,14,0],[12,13,13,13,13,13,13,13,3,13,14,0],[12,13,13,13,13,13,13,14,0,12,14,0],[2,13,13,13,13,13,13,13,10,13,
14,0],[0,12,13,13,13,13,13,13,13,13,14,0],[0,2,13,13,13,13,13,13,13,13,14,0],[0,0,2,3,3,3,3,3,3,3,4,0],[0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0]]
},{
name:"road",width:12,height:16,linkWithCollision:!1,visible:1,tilesetName:"media/graphics/game/tilesets/default/road.png",repeat:!1,preRender:!1,distance:"1",tilesize:40,foreground:!1,data:[[0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,14,0,0],[12,7,2,2,7,2,2,7,2,4,0,0],[0,3,0,0,3,0,0,3,0,3,
0,0],[0,3,0,0,3,0,0,3,0,3,0,0],[0,3,0,0,3,0,0,3,0,3,0,0],[0,5,2,2,1,2,2,1,2,4,0,0],[0,3,0,0,3,0,0,3,0,3,0,0],[0,10,2,2,1,2,2,1,2,4,0,0],[0,0,0,0,3,0,0,3,0,3,0,0],[0,0,0,0,10,2,2,6,2,6,13,0],[0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0]]
},{
name:"buildings",width:12,height:16,linkWithCollision:!1,visible:1,tilesetName:"media/graphics/game/tilesets/default/buildings.png",repeat:!1,preRender:!1,distance:"1",tilesize:40,foreground:!1,data:[[0,0,0,0,0,0,0,0,0,0,0,0],[0,0,
0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,66,0,0,0,0,0,0],[0,0,0,0,0,75,0,0,0,0,0,0],[0,0,0,0,0,0,9,0,0,0,0,0],[0,0,2,3,0,0,18,0,0,0,0,0],[0,0,11,12,0,64,65,0,0,0,0,0],[0,0,20,21,0,73,74,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0],[0,0,31,32,0,0,0,0,37,0,19,0],[0,0,40,41,0,0,8,0,0,0,0,0],[0,0,0,0,0,0,17,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0]]
},{
name:"customers",width:12,height:16,linkWithCollision:!1,visible:1,tilesetName:"media/graphics/game/tilesets/default/customer.png",
repeat:!1,preRender:!1,distance:"1",tilesize:40,foreground:!1,data:[[0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,3,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,6,0,0,2,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,4,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0]]
},{
name:"tags",width:12,
height:16,linkWithCollision:!1,visible:1,tilesetName:"media/graphics/game/tilesets/default/tags.png",repeat:!1,preRender:!1,distance:"1",tilesize:40,foreground:!1,data:[[0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,3,6,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0],[0,0,4,5,3,0,6,2,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,1,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,
0,0],[0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0]]
},{
name:"taxis",width:12,height:16,linkWithCollision:!1,visible:1,tilesetName:"media/graphics/game/tilesets/default/taxis.png",repeat:!1,preRender:!1,distance:"1",tilesize:40,foreground:!1,data:[[0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,29,0,0],[37,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,
0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,1,0],[0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0]]
},{
name:"hints1",width:12,height:16,linkWithCollision:!1,visible:1,tilesetName:"media/graphics/game/tilesets/default/hints.png",repeat:!1,preRender:!1,distance:"1",tilesize:40,foreground:!1,data:[[0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,4,0,0],[0,0,0,
0,0,0,0,0,0,4,0,0],[0,0,0,0,0,0,0,0,0,4,0,0],[0,0,0,0,0,0,0,0,0,4,0,0],[0,0,0,0,0,0,0,0,0,4,0,0],[0,6,13,0,0,0,0,12,1,3,0,0],[0,4,0,0,0,0,0,0,0,0,0,0],[0,5,1,1,1,1,1,1,1,2,0,0],[0,0,0,0,0,0,0,0,0,4,0,0],[0,0,0,0,0,0,0,0,0,5,1,0],[0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0]]
},{
name:"hints2",width:12,height:16,linkWithCollision:!1,visible:1,tilesetName:"media/graphics/game/tilesets/default/hints.png",repeat:!1,preRender:!1,distance:"1",tilesize:40,foreground:!1,data:[[0,
0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0],[1,1,1,1,2,12,1,2,0,0,0,0],[0,0,0,0,4,0,0,4,0,0,0,0],[0,0,0,0,4,0,0,4,0,0,0,0],[0,0,0,0,4,0,0,4,0,0,0,0],[0,0,0,12,9,1,1,8,0,0,0,0],[0,0,0,0,4,0,0,4,0,0,0,0],[0,0,0,0,4,0,0,4,0,0,0,0],[0,0,0,0,4,0,0,4,0,0,0,0],[0,0,0,0,5,1,1,3,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0]]
}]
};
Level0205Resources=[new ig.Image("media/graphics/game/bg.jpg"),new ig.Image("media/graphics/game/tilesets/default/terrain.png"),
new ig.Image("media/graphics/game/tilesets/default/road.png"),new ig.Image("media/graphics/game/tilesets/default/buildings.png"),new ig.Image("media/graphics/game/tilesets/default/customer.png"),new ig.Image("media/graphics/game/tilesets/default/tags.png"),new ig.Image("media/graphics/game/tilesets/default/taxis.png"),new ig.Image("media/graphics/game/tilesets/default/hints.png"),new ig.Image("media/graphics/game/tilesets/default/hints.png")]
});
ig.baked=!0;

ig.module("game.levels.0301").requires("impact.image","game.entities.game-control","game.entities.pointer-selector").defines(function(){
Level0301={
entities:[{
type:"EntityGameControl",x:0,y:0
},{
type:"EntityPointerSelector",x:0,y:0
}],layer:[{
name:"bg",width:3,height:4,linkWithCollision:!1,visible:1,tilesetName:"media/graphics/game/bg.jpg",repeat:!1,preRender:!0,distance:"1",tilesize:160,foreground:!1,data:[[1,2,3],[4,5,6],[7,8,9],[10,11,12]]
},{
name:"terrain",width:12,height:16,linkWithCollision:!1,
visible:1,tilesetName:"media/graphics/game/tilesets/default/terrain.png",repeat:!1,preRender:!1,distance:"1",tilesize:40,foreground:!1,data:[[0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0],[9,10,10,10,10,10,10,10,10,10,11,0],[12,13,13,13,13,13,13,13,13,13,14,0],[12,13,13,13,13,13,13,13,13,13,14,0],[12,13,13,13,13,13,13,13,13,13,14,0],[12,13,13,13,13,13,13,13,13,13,14,0],[12,13,13,13,13,13,13,13,13,13,14,0],[12,13,13,13,13,13,13,13,13,13,14,0],[12,13,13,13,13,13,13,13,
13,13,14,0],[12,13,13,3,13,13,13,3,13,13,14,0],[12,13,14,0,12,13,14,0,12,13,14,0],[2,3,4,0,2,3,4,0,2,3,4,0],[0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0]]
},{
name:"road",width:12,height:16,linkWithCollision:!1,visible:1,tilesetName:"media/graphics/game/tilesets/default/road.png",repeat:!1,preRender:!1,distance:"1",tilesize:40,foreground:!1,data:[[0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0],[12,7,2,7,2,7,2,7,2,7,13,0],[0,3,0,3,0,3,0,3,
0,3,0,0],[0,5,2,1,2,1,2,1,2,4,0,0],[0,3,0,3,0,3,0,3,0,3,0,0],[0,5,2,1,2,1,2,1,2,4,0,0],[0,3,0,3,0,3,0,3,0,3,0,0],[0,5,2,6,2,1,2,6,2,4,0,0],[0,3,0,0,0,3,0,0,0,3,0,0],[0,15,0,0,0,15,0,0,0,15,0,0],[0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0]]
},{
name:"buildings",width:12,height:16,linkWithCollision:!1,visible:1,tilesetName:"media/graphics/game/tilesets/default/buildings.png",repeat:!1,preRender:!1,distance:"1",tilesize:40,foreground:!1,data:[[0,0,0,0,0,0,0,0,0,0,0,0],
[0,0,0,0,0,0,0,0,0,0,0,0],[0,0,66,0,1,46,47,48,66,0,0,0],[0,0,75,0,10,55,56,57,75,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0],[0,0,1,0,0,0,0,0,0,0,0,0],[0,0,10,0,0,0,37,0,0,0,4,0],[9,0,0,0,0,0,0,0,0,0,13,0],[18,0,0,0,0,0,0,0,0,0,22,0],[0,0,8,0,0,0,0,0,0,0,0,0],[0,0,17,0,0,0,0,0,0,0,28,0],[0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0]]
},{
name:"customers",width:12,height:16,linkWithCollision:!1,visible:1,tilesetName:"media/graphics/game/tilesets/default/customer.png",
repeat:!1,preRender:!1,distance:"1",tilesize:40,foreground:!1,data:[[0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,1,0,0,0,0,0],[0,0,0,0,0,0,0,5,0,0,0,0],[0,3,0,0,0,0,0,0,0,6,0,0],[0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0]]
},{
name:"tags",width:12,
height:16,linkWithCollision:!1,visible:1,tilesetName:"media/graphics/game/tilesets/default/tags.png",repeat:!1,preRender:!1,distance:"1",tilesize:40,foreground:!1,data:[[0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0],[0,0,5,0,6,0,4,0,5,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,2,0,0,0,0,0],[0,0,0,0,0,0,0,1,0,0,0,0],[0,2,0,0,0,0,0,0,0,3,0,0],[0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,
0,0],[0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0]]
},{
name:"taxis",width:12,height:16,linkWithCollision:!1,visible:1,tilesetName:"media/graphics/game/tilesets/default/taxis.png",repeat:!1,preRender:!1,distance:"1",tilesize:40,foreground:!1,data:[[0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,
0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0],[0,9,0,0,0,25,0,0,0,41,0,0],[0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0]]
},{
name:"hints1",width:12,height:16,linkWithCollision:!1,visible:1,tilesetName:"media/graphics/game/tilesets/default/hints.png",repeat:!1,preRender:!1,distance:"1",tilesize:40,foreground:!1,data:[[0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,
0,0,0,12,2,0,0,0,0],[0,0,0,0,0,0,0,4,0,0,0,0],[0,0,0,0,0,0,0,4,0,0,0,0],[0,0,0,0,0,0,0,4,0,0,0,0],[0,0,0,0,0,0,0,4,0,0,0,0],[0,0,0,0,0,0,0,4,0,0,0,0],[0,6,1,1,1,1,1,3,0,0,0,0],[0,4,0,0,0,0,0,0,0,0,0,0],[0,4,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0]]
},{
name:"hints2",width:12,height:16,linkWithCollision:!1,visible:1,tilesetName:"media/graphics/game/tilesets/default/hints.png",repeat:!1,preRender:!1,distance:"1",tilesize:40,foreground:!1,data:[[0,
0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0],[0,6,1,2,12,2,0,0,12,2,0,0],[0,4,0,4,0,4,0,0,0,4,0,0],[0,4,0,5,1,7,1,1,1,3,0,0],[0,4,0,0,0,4,0,0,0,0,0,0],[0,5,1,1,1,9,1,1,1,2,0,0],[0,0,0,0,0,4,0,0,0,4,0,0],[0,0,0,0,0,4,0,0,0,4,0,0],[0,0,0,0,0,4,0,0,0,4,0,0],[0,0,0,0,0,4,0,0,0,4,0,0],[0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0]]
}]
};
Level0301Resources=[new ig.Image("media/graphics/game/bg.jpg"),new ig.Image("media/graphics/game/tilesets/default/terrain.png"),
new ig.Image("media/graphics/game/tilesets/default/road.png"),new ig.Image("media/graphics/game/tilesets/default/buildings.png"),new ig.Image("media/graphics/game/tilesets/default/customer.png"),new ig.Image("media/graphics/game/tilesets/default/tags.png"),new ig.Image("media/graphics/game/tilesets/default/taxis.png"),new ig.Image("media/graphics/game/tilesets/default/hints.png"),new ig.Image("media/graphics/game/tilesets/default/hints.png")]
});
ig.baked=!0;

ig.module("game.levels.0302").requires("impact.image","game.entities.game-control","game.entities.pointer-selector").defines(function(){
Level0302={
entities:[{
type:"EntityGameControl",x:0,y:0
},{
type:"EntityPointerSelector",x:0,y:0
}],layer:[{
name:"bg",width:3,height:4,linkWithCollision:!1,visible:1,tilesetName:"media/graphics/game/bg.jpg",repeat:!1,preRender:!0,distance:"1",tilesize:160,foreground:!1,data:[[1,2,3],[4,5,6],[7,8,9],[10,11,12]]
},{
name:"terrain",width:12,height:16,linkWithCollision:!1,
visible:1,tilesetName:"media/graphics/game/tilesets/default/terrain.png",repeat:!1,preRender:!1,distance:"1",tilesize:40,foreground:!1,data:[[0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0],[0,9,10,10,10,10,10,11,0,0,0,0],[0,12,13,13,13,13,13,13,3,11,0,0],[0,12,13,13,13,13,13,13,0,14,0,0],[0,12,13,13,13,13,13,13,0,14,0,0],[0,12,13,13,13,13,13,13,13,13,10,11],[0,12,13,13,13,13,13,13,13,13,13,14],[0,2,3,13,3,13,3,13,13,13,13,14],[0,0,0,12,0,13,0,13,13,13,13,14],[0,0,0,12,
0,13,3,13,13,13,13,14],[0,0,0,2,3,13,0,13,13,13,13,14],[0,0,0,0,0,2,3,3,3,3,3,4],[0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0]]
},{
name:"road",width:12,height:16,linkWithCollision:!1,visible:1,tilesetName:"media/graphics/game/tilesets/default/road.png",repeat:!1,preRender:!1,distance:"1",tilesize:40,foreground:!1,data:[[0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0],[0,8,2,7,2,7,2,9,0,0,0,0],[0,3,0,3,0,3,0,5,2,9,0,0],[0,5,2,1,2,1,2,4,0,3,0,0],[0,3,0,3,0,3,0,3,0,
3,0,0],[0,5,2,1,2,6,7,6,2,1,2,9],[0,3,0,3,0,0,3,0,0,3,0,3],[0,10,2,1,2,7,6,7,2,1,2,4],[0,0,0,3,0,3,0,3,0,3,0,3],[0,0,0,3,0,5,2,1,2,1,2,4],[0,0,0,10,2,4,0,3,0,3,0,3],[0,0,0,0,0,10,2,6,2,6,2,11],[0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0]]
},{
name:"buildings",width:12,height:16,linkWithCollision:!1,visible:1,tilesetName:"media/graphics/game/tilesets/default/buildings.png",repeat:!1,preRender:!1,distance:"1",tilesize:40,foreground:!1,data:[[0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0],[0,
0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,1,0,0,0,0,0,0,0],[0,0,0,0,10,0,0,0,0,0,0,0],[0,0,1,0,0,0,66,0,0,0,0,0],[0,0,10,0,0,0,75,0,0,0,4,0],[0,0,0,0,0,0,0,29,30,0,13,0],[0,0,0,0,37,0,0,38,39,0,22,0],[0,0,0,0,0,0,0,0,9,0,0,0],[0,0,0,0,0,0,0,0,18,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0]]
},{
name:"customers",width:12,height:16,linkWithCollision:!1,visible:1,tilesetName:"media/graphics/game/tilesets/default/customer.png",
repeat:!1,preRender:!1,distance:"1",tilesize:40,foreground:!1,data:[[0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,2,0,0,0,1,0,0],[0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,4,0,0],[0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,6,0,0],[0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0]]
},{
name:"tags",width:12,
height:16,linkWithCollision:!1,visible:1,tilesetName:"media/graphics/game/tilesets/default/tags.png",repeat:!1,preRender:!1,distance:"1",tilesize:40,foreground:!1,data:[[0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,6,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0],[0,0,6,0,0,3,4,0,0,3,0,0],[0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,1,4,0],[0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,1,0,0],[0,0,0,0,0,0,0,0,0,0,
0,0],[0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0]]
},{
name:"taxis",width:12,height:16,linkWithCollision:!1,visible:1,tilesetName:"media/graphics/game/tilesets/default/taxis.png",repeat:!1,preRender:!1,distance:"1",tilesize:40,foreground:!1,data:[[0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0],[0,37,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,
0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,1],[0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0]]
},{
name:"hints1",width:12,height:16,linkWithCollision:!1,visible:1,tilesetName:"media/graphics/game/tilesets/default/hints.png",repeat:!1,preRender:!1,distance:"1",tilesize:40,foreground:!1,data:[[0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,
0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,11,0,0,0,0,0],[0,0,0,0,0,0,4,0,0,0,0,0],[0,0,0,0,0,0,5,1,1,1,1,2],[0,0,0,0,0,0,0,0,0,0,0,4],[0,0,0,0,0,0,0,0,0,6,1,3],[0,0,0,0,0,0,0,0,0,4,0,0],[0,0,0,0,0,0,0,0,0,5,1,1],[0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0]]
},{
name:"hints2",width:12,height:16,linkWithCollision:!1,visible:1,tilesetName:"media/graphics/game/tilesets/default/hints.png",repeat:!1,preRender:!1,distance:"1",tilesize:40,foreground:!1,data:[[0,
0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0],[0,1,1,1,1,1,1,2,0,0,0,0],[0,0,0,0,0,0,0,5,1,2,0,0],[0,6,1,1,13,6,1,2,0,4,0,0],[0,4,0,0,0,4,0,4,0,4,0,0],[0,5,1,1,1,3,0,5,1,3,0,0],[0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0]]
}]
};
Level0302Resources=[new ig.Image("media/graphics/game/bg.jpg"),new ig.Image("media/graphics/game/tilesets/default/terrain.png"),
new ig.Image("media/graphics/game/tilesets/default/road.png"),new ig.Image("media/graphics/game/tilesets/default/buildings.png"),new ig.Image("media/graphics/game/tilesets/default/customer.png"),new ig.Image("media/graphics/game/tilesets/default/tags.png"),new ig.Image("media/graphics/game/tilesets/default/taxis.png"),new ig.Image("media/graphics/game/tilesets/default/hints.png"),new ig.Image("media/graphics/game/tilesets/default/hints.png")]
});
ig.baked=!0;

ig.module("game.levels.0303").requires("impact.image","game.entities.game-control","game.entities.pointer-selector").defines(function(){
Level0303={
entities:[{
type:"EntityGameControl",x:0,y:0
},{
type:"EntityPointerSelector",x:0,y:0
}],layer:[{
name:"bg",width:3,height:4,linkWithCollision:!1,visible:1,tilesetName:"media/graphics/game/bg.jpg",repeat:!1,preRender:!0,distance:"1",tilesize:160,foreground:!1,data:[[1,2,3],[4,5,6],[7,8,9],[10,11,12]]
},{
name:"terrain",width:12,height:16,linkWithCollision:!1,
visible:1,tilesetName:"media/graphics/game/tilesets/default/terrain.png",repeat:!1,preRender:!1,distance:"1",tilesize:40,foreground:!1,data:[[0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,9,10,10,10,11,0,0,0,0],[0,0,9,13,13,13,13,13,11,0,0,0],[0,0,12,13,13,13,13,13,14,0,0,0],[0,0,12,13,13,13,13,13,14,0,0,0],[0,9,13,13,13,13,13,13,13,11,0,0],[9,13,13,3,13,13,13,3,13,13,11,0],[12,13,14,0,2,13,4,0,12,13,14,0],[12,13,14,0,0,13,0,0,12,13,14,0],[12,13,13,10,10,13,10,10,13,13,14,0],[2,13,13,
13,13,13,13,13,13,13,4,0],[0,2,3,3,3,3,3,3,3,4,0,0],[0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0]]
},{
name:"road",width:12,height:16,linkWithCollision:!1,visible:1,tilesetName:"media/graphics/game/tilesets/default/road.png",repeat:!1,preRender:!1,distance:"1",tilesize:40,foreground:!1,data:[[0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,8,7,9,0,0,0,0,0],[0,0,8,2,6,1,6,2,9,0,0,0],[0,0,3,0,0,3,0,0,3,0,0,0],[0,0,3,0,0,3,0,0,3,0,0,
0],[8,2,1,2,7,1,7,2,1,2,9,0],[3,0,3,0,10,1,11,0,3,0,3,0],[3,0,3,0,0,3,0,0,3,0,3,0],[10,2,1,2,2,6,2,2,1,2,11,0],[0,0,3,0,0,0,0,0,3,0,0,0],[0,0,10,2,2,2,2,2,11,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0]]
},{
name:"buildings",width:12,height:16,linkWithCollision:!1,visible:1,tilesetName:"media/graphics/game/tilesets/default/buildings.png",repeat:!1,preRender:!1,distance:"1",tilesize:40,foreground:!1,data:[[0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,29,30,0,0,0,0,0],[0,
0,0,1,0,38,39,0,0,0,0,0],[0,0,0,10,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,2,3,0,0,0,0],[0,0,0,64,65,0,11,12,0,0,0,0],[0,0,0,73,74,0,20,21,0,0,0,0],[0,0,0,0,0,0,0,0,0,4,0,0],[0,0,0,0,0,0,0,0,0,13,0,0],[0,0,0,0,0,0,0,0,0,22,0,0],[0,0,0,0,9,66,8,0,0,0,0,0],[0,28,0,0,18,75,17,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0]]
},{
name:"customers",width:12,height:16,linkWithCollision:!1,visible:1,tilesetName:"media/graphics/game/tilesets/default/customer.png",
repeat:!1,preRender:!1,distance:"1",tilesize:40,foreground:!1,data:[[0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,4,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0],[0,0,6,0,0,0,0,0,0,0,0,0],[0,0,0,0,2,0,3,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0]]
},{
name:"tags",width:12,
height:16,linkWithCollision:!1,visible:1,tilesetName:"media/graphics/game/tilesets/default/tags.png",repeat:!1,preRender:!1,distance:"1",tilesize:40,foreground:!1,data:[[0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,2,5,0,0,0,0,0],[0,0,0,4,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0],[0,0,2,0,0,0,0,4,0,0,0,0],[0,0,0,0,1,0,1,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,5,0,0,0,0,
0,0],[0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0]]
},{
name:"taxis",width:12,height:16,linkWithCollision:!1,visible:1,tilesetName:"media/graphics/game/tilesets/default/taxis.png",repeat:!1,preRender:!1,distance:"1",tilesize:40,foreground:!1,data:[[0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,
0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0],[21,0,0,0,0,0,0,0,0,0,1,0],[0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0]]
},{
name:"hints1",width:12,height:16,linkWithCollision:!1,visible:1,tilesetName:"media/graphics/game/tilesets/default/hints.png",repeat:!1,preRender:!1,distance:"1",tilesize:40,foreground:!1,data:[[0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,6,13,0,0,0,0,0],[0,0,0,
0,0,5,1,1,2,0,0,0],[0,0,0,0,0,0,0,0,4,0,0,0],[0,0,0,0,0,0,0,0,4,0,0,0],[6,1,2,0,0,0,0,0,4,0,0,0],[4,0,4,0,0,0,0,0,4,0,0,0],[4,0,4,0,0,0,0,0,4,0,0,0],[4,0,4,0,0,0,0,0,4,0,0,0],[0,0,4,0,0,0,0,0,4,0,0,0],[0,0,5,1,1,1,1,1,3,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0]]
},{
name:"hints2",width:12,height:16,linkWithCollision:!1,visible:1,tilesetName:"media/graphics/game/tilesets/default/hints.png",repeat:!1,preRender:!1,distance:"1",tilesize:40,foreground:!1,data:[[0,
0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0],[0,0,6,1,1,2,0,0,0,0,0,0],[0,0,4,0,0,4,0,0,0,0,0,0],[0,0,4,0,0,4,0,0,0,0,0,0],[0,0,5,1,2,4,6,13,0,0,0,0],[0,0,0,0,5,9,3,0,0,0,0,0],[0,0,0,0,0,4,0,0,0,0,0,0],[0,0,0,0,0,5,1,1,1,1,1,0],[0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0]]
}]
};
Level0303Resources=[new ig.Image("media/graphics/game/bg.jpg"),new ig.Image("media/graphics/game/tilesets/default/terrain.png"),
new ig.Image("media/graphics/game/tilesets/default/road.png"),new ig.Image("media/graphics/game/tilesets/default/buildings.png"),new ig.Image("media/graphics/game/tilesets/default/customer.png"),new ig.Image("media/graphics/game/tilesets/default/tags.png"),new ig.Image("media/graphics/game/tilesets/default/taxis.png"),new ig.Image("media/graphics/game/tilesets/default/hints.png"),new ig.Image("media/graphics/game/tilesets/default/hints.png")]
});
ig.baked=!0;

ig.module("game.levels.0304").requires("impact.image","game.entities.game-control","game.entities.pointer-selector").defines(function(){
Level0304={
entities:[{
type:"EntityGameControl",x:0,y:0
},{
type:"EntityPointerSelector",x:0,y:0
}],layer:[{
name:"bg",width:3,height:4,linkWithCollision:!1,visible:1,tilesetName:"media/graphics/game/bg.jpg",repeat:!1,preRender:!0,distance:"1",tilesize:160,foreground:!1,data:[[1,2,3],[4,5,6],[7,8,9],[10,11,12]]
},{
name:"terrain",width:12,height:16,linkWithCollision:!1,
visible:1,tilesetName:"media/graphics/game/tilesets/default/terrain.png",repeat:!1,preRender:!1,distance:"1",tilesize:40,foreground:!1,data:[[0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0],[0,9,10,10,11,0,0,0,0,0,0,0],[9,13,13,13,14,0,0,0,9,10,11,0],[12,13,13,13,13,10,11,0,2,3,4,0],[12,13,13,13,13,13,14,0,0,0,0,0],[12,13,13,13,13,13,14,10,11,0,0,0],[12,13,13,13,13,13,13,10,14,0,0,0],[12,13,13,13,13,13,13,13,13,10,11,0],[12,13,13,13,13,13,13,13,13,13,14,0],[12,13,13,13,13,13,13,13,13,13,14,0],
[12,13,13,13,13,13,13,13,13,13,14,0],[2,3,3,3,3,3,3,3,3,3,4,0],[0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0]]
},{
name:"road",width:12,height:16,linkWithCollision:!1,visible:1,tilesetName:"media/graphics/game/tilesets/default/road.png",repeat:!1,preRender:!1,distance:"1",tilesize:40,foreground:!1,data:[[0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0],[0,8,2,9,0,0,0,0,0,0,0,0],[0,3,0,3,0,0,0,0,0,0,0,0],[0,5,2,1,2,9,0,0,0,0,0,0],[0,3,0,3,0,
3,0,0,0,0,0,0],[0,5,2,1,2,1,2,9,0,0,0,0],[0,3,0,3,0,3,0,3,0,0,0,0],[0,5,2,1,2,1,2,1,2,9,0,0],[0,3,0,3,0,3,0,3,0,3,0,0],[12,6,2,6,2,6,2,1,2,6,13,0],[0,0,0,0,0,0,0,15,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0]]
},{
name:"buildings",width:12,height:16,linkWithCollision:!1,visible:1,tilesetName:"media/graphics/game/tilesets/default/buildings.png",repeat:!1,preRender:!1,distance:"1",tilesize:40,foreground:!1,data:[[0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,
0,0],[0,0,0,0,0,0,0,0,60,61,62,0],[0,0,0,0,0,0,0,0,69,70,71,0],[0,0,19,0,0,0,0,0,78,79,80,0],[0,0,0,0,0,0,0,0,0,0,0,0],[0,0,37,0,0,0,0,0,0,0,0,0],[0,0,0,0,8,0,0,0,0,0,0,0],[0,0,19,0,17,0,0,0,0,0,0,0],[0,0,0,0,0,0,9,0,0,0,0,0],[0,0,0,0,0,0,18,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0]]
},{
name:"customers",width:12,height:16,linkWithCollision:!1,visible:1,tilesetName:"media/graphics/game/tilesets/default/customer.png",
repeat:!1,preRender:!1,distance:"1",tilesize:40,foreground:!1,data:[[0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,4,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,6,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,5,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0]]
},{
name:"tags",width:12,
height:16,linkWithCollision:!1,visible:1,tilesetName:"media/graphics/game/tilesets/default/tags.png",repeat:!1,preRender:!1,distance:"1",tilesize:40,foreground:!1,data:[[0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0],[0,0,5,3,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0],[0,0,4,0,0,1,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0],[0,0,6,0,0,2,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,
0,0],[0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0]]
},{
name:"taxis",width:12,height:16,linkWithCollision:!1,visible:1,tilesetName:"media/graphics/game/tilesets/default/taxis.png",repeat:!1,preRender:!1,distance:"1",tilesize:40,foreground:!1,data:[[0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,
0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0],[37,0,0,0,0,0,0,0,0,0,17,0],[0,0,0,0,0,0,0,9,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0]]
},{
name:"hints1",width:12,height:16,linkWithCollision:!1,visible:1,tilesetName:"media/graphics/game/tilesets/default/hints.png",repeat:!1,preRender:!1,distance:"1",tilesize:40,foreground:!1,data:[[0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0],[0,6,1,2,0,0,0,0,0,0,0,0],[0,4,0,
4,0,0,0,0,0,0,0,0],[0,4,0,10,0,0,0,0,0,0,0,0],[0,4,0,0,0,0,0,0,0,0,0,0],[0,4,12,1,1,1,1,2,0,0,0,0],[0,4,0,0,0,0,0,4,0,0,0,0],[0,4,0,0,0,0,0,4,0,0,0,0],[0,4,0,0,0,0,0,4,0,0,0,0],[1,3,0,0,0,0,0,4,0,0,0,0],[0,0,0,0,0,0,0,4,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0]]
},{
name:"hints2",width:12,height:16,linkWithCollision:!1,visible:1,tilesetName:"media/graphics/game/tilesets/default/hints.png",repeat:!1,preRender:!1,distance:"1",tilesize:40,foreground:!1,data:[[0,
0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0],[0,0,12,7,1,2,0,0,0,0,0,0],[0,0,0,4,0,4,0,0,0,0,0,0],[0,0,0,4,0,4,0,0,0,0,0,0],[0,0,0,4,0,4,0,0,0,0,0,0],[0,0,12,8,1,3,0,0,0,0,0,0],[0,0,0,4,0,0,0,0,0,0,0,0],[0,0,0,5,1,1,1,1,1,1,1,0],[0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0]]
}]
};
Level0304Resources=[new ig.Image("media/graphics/game/bg.jpg"),new ig.Image("media/graphics/game/tilesets/default/terrain.png"),
new ig.Image("media/graphics/game/tilesets/default/road.png"),new ig.Image("media/graphics/game/tilesets/default/buildings.png"),new ig.Image("media/graphics/game/tilesets/default/customer.png"),new ig.Image("media/graphics/game/tilesets/default/tags.png"),new ig.Image("media/graphics/game/tilesets/default/taxis.png"),new ig.Image("media/graphics/game/tilesets/default/hints.png"),new ig.Image("media/graphics/game/tilesets/default/hints.png")]
});
ig.baked=!0;

ig.module("game.levels.0305").requires("impact.image","game.entities.game-control","game.entities.pointer-selector").defines(function(){
Level0305={
entities:[{
type:"EntityGameControl",x:0,y:0
},{
type:"EntityPointerSelector",x:0,y:0
}],layer:[{
name:"bg",width:3,height:4,linkWithCollision:!1,visible:1,tilesetName:"media/graphics/game/bg.jpg",repeat:!1,preRender:!0,distance:"1",tilesize:160,foreground:!1,data:[[1,2,3],[4,5,6],[7,8,9],[10,11,12]]
},{
name:"terrain",width:12,height:16,linkWithCollision:!1,
visible:1,tilesetName:"media/graphics/game/tilesets/default/terrain.png",repeat:!1,preRender:!1,distance:"1",tilesize:40,foreground:!1,data:[[0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0],[0,0,9,13,13,11,0,0,0,0,0,0],[0,9,13,13,13,13,11,0,0,0,0,0],[9,13,13,13,13,13,13,10,10,10,11,0],[13,13,13,13,13,13,3,3,13,13,13,0],[13,13,13,3,3,13,0,0,13,13,13,0],[13,13,13,0,0,13,0,0,13,13,13,0],[13,13,13,3,3,13,3,3,13,13,13,0],[13,13,13,0,0,13,0,0,13,13,13,0],[13,13,13,3,3,13,3,
13,13,13,13,0],[13,13,13,0,0,13,0,13,13,13,13,0],[2,3,3,3,3,3,3,3,3,3,4,0],[0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0]]
},{
name:"road",width:12,height:16,linkWithCollision:!1,visible:1,tilesetName:"media/graphics/game/tilesets/default/road.png",repeat:!1,preRender:!1,distance:"1",tilesize:40,foreground:!1,data:[[0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0],[0,0,8,2,2,9,0,0,0,0,0,0],[0,0,3,0,0,3,0,0,0,0,0,0],[8,2,1,2,2,4,0,0,0,0,0,0],[3,0,3,0,0,5,2,2,7,2,9,0],
[5,2,1,2,2,4,0,0,3,0,3,0],[3,0,3,0,0,3,0,0,3,0,3,0],[5,2,1,2,2,1,2,2,1,2,4,0],[3,0,3,0,0,3,0,0,3,0,3,0],[5,2,1,2,2,1,2,7,6,2,4,0],[3,0,3,0,0,3,0,3,0,0,3,0],[10,2,6,2,2,6,2,6,2,2,11,0],[0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0]]
},{
name:"buildings",width:12,height:16,linkWithCollision:!1,visible:1,tilesetName:"media/graphics/game/tilesets/default/buildings.png",repeat:!1,preRender:!1,distance:"1",tilesize:40,foreground:!1,data:[[0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,
0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,2,3,0,0],[0,0,0,0,0,0,0,0,11,12,0,0],[0,66,0,29,30,0,0,0,20,21,0,0],[0,75,0,38,39,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,1,0,0],[0,0,0,0,0,0,0,0,0,10,0,0],[0,9,0,0,0,0,0,0,0,0,0,0],[0,18,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,64,65,0,0],[0,0,0,0,0,0,0,0,73,74,0,0],[0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0]]
},{
name:"customers",width:12,height:16,linkWithCollision:!1,visible:1,tilesetName:"media/graphics/game/tilesets/default/customer.png",
repeat:!1,preRender:!1,distance:"1",tilesize:40,foreground:!1,data:[[0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,6,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,2,0,0],[0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,5,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0]]
},{
name:"tags",width:12,
height:16,linkWithCollision:!1,visible:1,tilesetName:"media/graphics/game/tilesets/default/tags.png",repeat:!1,preRender:!1,distance:"1",tilesize:40,foreground:!1,data:[[0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,1,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,5,0,0],[0,6,0,0,4,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,3,0,0],[0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,2,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,
0,0],[0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0]]
},{
name:"taxis",width:12,height:16,linkWithCollision:!1,visible:1,tilesetName:"media/graphics/game/tilesets/default/taxis.png",repeat:!1,preRender:!1,distance:"1",tilesize:40,foreground:!1,data:[[0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0],[5,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,
0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0],[37,0,0,0,0,0,0,0,0,0,17,0],[0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0]]
},{
name:"hints1",width:12,height:16,linkWithCollision:!1,visible:1,tilesetName:"media/graphics/game/tilesets/default/hints.png",repeat:!1,preRender:!1,distance:"1",tilesize:40,foreground:!1,data:[[0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0],[0,0,6,1,1,2,0,0,0,0,0,0],[0,0,4,
0,0,4,0,0,0,0,0,0],[1,1,7,1,1,3,0,0,0,0,0,0],[0,0,4,0,0,6,1,1,1,13,0,0],[0,0,5,1,13,4,0,0,0,0,0,0],[0,0,0,0,0,4,0,0,0,0,0,0],[0,0,0,0,0,4,0,0,0,0,0,0],[0,0,0,0,0,4,0,0,0,0,0,0],[0,0,0,0,0,4,0,0,0,0,0,0],[0,0,0,0,0,4,0,0,0,0,0,0],[0,0,0,0,0,5,1,1,1,1,1,0],[0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0]]
},{
name:"hints2",width:12,height:16,linkWithCollision:!1,visible:1,tilesetName:"media/graphics/game/tilesets/default/hints.png",repeat:!1,preRender:!1,distance:"1",tilesize:40,foreground:!1,data:[[0,
0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0],[0,12,2,0,0,0,0,0,0,0,0,0],[0,0,4,0,0,0,0,0,0,0,0,0],[6,1,9,1,1,1,1,1,1,1,2,0],[4,0,4,0,0,0,0,0,0,0,4,0],[4,0,5,1,1,1,1,1,1,1,3,0],[4,0,0,0,0,0,0,0,0,0,0,0],[4,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0]]
}]
};
Level0305Resources=[new ig.Image("media/graphics/game/bg.jpg"),new ig.Image("media/graphics/game/tilesets/default/terrain.png"),
new ig.Image("media/graphics/game/tilesets/default/road.png"),new ig.Image("media/graphics/game/tilesets/default/buildings.png"),new ig.Image("media/graphics/game/tilesets/default/customer.png"),new ig.Image("media/graphics/game/tilesets/default/tags.png"),new ig.Image("media/graphics/game/tilesets/default/taxis.png"),new ig.Image("media/graphics/game/tilesets/default/hints.png"),new ig.Image("media/graphics/game/tilesets/default/hints.png")]
});
ig.baked=!0;

ig.module("game.levels.0401").requires("impact.image","game.entities.game-control","game.entities.pointer-selector").defines(function(){
Level0401={
entities:[{
type:"EntityGameControl",x:0,y:0
},{
type:"EntityPointerSelector",x:0,y:0
}],layer:[{
name:"bg",width:3,height:4,linkWithCollision:!1,visible:1,tilesetName:"media/graphics/game/bg.jpg",repeat:!1,preRender:!0,distance:"1",tilesize:160,foreground:!1,data:[[1,2,3],[4,5,6],[7,8,9],[10,11,12]]
},{
name:"terrain",width:12,height:16,linkWithCollision:!1,
visible:1,tilesetName:"media/graphics/game/tilesets/default/terrain.png",repeat:!1,preRender:!1,distance:"1",tilesize:40,foreground:!1,data:[[0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0],[0,0,9,10,10,10,3,10,10,10,11,0],[0,0,12,13,13,4,0,13,13,13,14,0],[0,9,13,13,13,0,9,13,13,13,14,0],[0,12,13,13,13,13,13,13,13,13,14,0],[0,12,13,13,13,13,13,13,13,13,14,0],[6,13,13,13,13,13,13,13,13,13,14,0],[0,12,13,13,13,13,13,13,13,13,4,0],[0,2,3,3,13,13,13,13,13,4,0,0],[0,0,0,0,
12,13,13,13,14,0,0,0],[0,0,9,10,13,13,13,13,4,0,0,0],[0,0,2,3,3,3,3,4,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0]]
},{
name:"road",width:12,height:16,linkWithCollision:!1,visible:1,tilesetName:"media/graphics/game/tilesets/default/road.png",repeat:!1,preRender:!1,distance:"1",tilesize:40,foreground:!1,data:[[0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,8,7,7,2,9,0,0,0,0],[0,0,0,10,1,11,0,3,8,2,13,0],[0,0,0,0,3,0,0,3,3,0,0,0],[0,8,2,2,1,2,2,4,10,
2,9,0],[0,3,0,0,3,0,0,3,0,0,3,0],[12,1,2,2,1,2,2,1,2,2,11,0],[0,3,0,0,3,0,0,3,0,0,0,0],[0,10,2,2,1,2,2,4,0,0,0,0],[0,0,0,0,3,0,0,3,0,0,0,0],[0,0,0,8,1,9,0,3,0,0,0,0],[0,0,0,10,6,6,2,11,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0]]
},{
name:"buildings",width:12,height:16,linkWithCollision:!1,visible:1,tilesetName:"media/graphics/game/tilesets/default/buildings.png",repeat:!1,preRender:!1,distance:"1",tilesize:40,foreground:!1,data:[[0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0],
[0,0,0,0,0,0,0,0,46,47,48,0],[0,0,5,0,0,0,0,0,55,56,57,0],[0,0,14,0,0,0,66,0,0,0,0,0],[0,0,23,19,0,0,75,0,0,0,0,0],[0,0,29,30,0,8,0,0,0,0,0,0],[0,0,38,39,0,17,37,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,9,0,0,0],[0,0,0,0,0,64,65,0,18,0,0,0],[0,0,0,0,0,73,74,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0]]
},{
name:"customers",width:12,height:16,linkWithCollision:!1,visible:1,tilesetName:"media/graphics/game/tilesets/default/customer.png",
repeat:!1,preRender:!1,distance:"1",tilesize:40,foreground:!1,data:[[0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,1,0,0,0,0,0,0,0,0],[0,0,0,0,0,5,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0],[0,4,0,0,0,0,0,0,0,0,0,0],[0,0,0,3,0,0,0,6,0,0,0,0],[0,5,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,1,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,2,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0]]
},{
name:"tags",width:12,
height:16,linkWithCollision:!1,visible:1,tilesetName:"media/graphics/game/tilesets/default/tags.png",repeat:!1,preRender:!1,distance:"1",tilesize:40,foreground:!1,data:[[0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,2,0,0,0,0,0,0,0,0],[0,0,0,0,0,2,0,0,5,5,5,0],[0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,5,0,0,5,0,0,0,0,0],[0,2,0,0,0,0,0,0,0,0,0,0],[0,0,5,2,0,0,5,2,0,0,0,0],[0,2,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,2,0,0,0,0],[0,0,0,0,0,5,0,0,0,0,
0,0],[0,0,0,2,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0]]
},{
name:"taxis",width:12,height:16,linkWithCollision:!1,visible:1,tilesetName:"media/graphics/game/tilesets/default/taxis.png",repeat:!1,preRender:!1,distance:"1",tilesize:40,foreground:!1,data:[[0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0],[21,0,0,0,0,0,0,
0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0]]
},{
name:"hints1",width:12,height:16,linkWithCollision:!1,visible:1,tilesetName:"media/graphics/game/tilesets/default/hints.png",repeat:!1,preRender:!1,distance:"1",tilesize:40,foreground:!1,data:[[0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,6,2,6,1,2,0,0,0,0],[0,0,0,5,
9,3,0,4,0,0,0,0],[0,0,0,0,4,0,0,4,0,0,0,0],[0,6,1,1,8,1,1,3,0,0,0,0],[0,4,0,0,4,0,0,0,0,0,0,0],[1,3,12,1,3,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0]]
},{
name:"hints2",width:12,height:16,linkWithCollision:!1,visible:1,tilesetName:"media/graphics/game/tilesets/default/hints.png",repeat:!1,preRender:!1,distance:"1",tilesize:40,foreground:!1,data:[[0,
0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,6,1,13,0],[0,0,0,0,0,0,0,0,4,0,0,0],[0,0,0,0,0,0,0,0,5,1,2,0],[0,0,0,0,0,0,0,0,0,0,4,0],[0,6,1,0,6,1,1,1,1,1,3,0],[0,4,0,0,4,0,0,0,0,0,0,0],[0,5,1,1,9,1,1,2,0,0,0,0],[0,0,0,0,4,0,0,4,0,0,0,0],[0,0,0,6,7,2,0,4,0,0,0,0],[0,0,0,5,3,5,1,3,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0]]
}]
};
Level0401Resources=[new ig.Image("media/graphics/game/bg.jpg"),new ig.Image("media/graphics/game/tilesets/default/terrain.png"),
new ig.Image("media/graphics/game/tilesets/default/road.png"),new ig.Image("media/graphics/game/tilesets/default/buildings.png"),new ig.Image("media/graphics/game/tilesets/default/customer.png"),new ig.Image("media/graphics/game/tilesets/default/tags.png"),new ig.Image("media/graphics/game/tilesets/default/taxis.png"),new ig.Image("media/graphics/game/tilesets/default/hints.png"),new ig.Image("media/graphics/game/tilesets/default/hints.png")]
});
ig.baked=!0;

ig.module("game.levels.0402").requires("impact.image","game.entities.game-control","game.entities.pointer-selector").defines(function(){
Level0402={
entities:[{
type:"EntityGameControl",x:0,y:0
},{
type:"EntityPointerSelector",x:0,y:0
}],layer:[{
name:"bg",width:3,height:4,linkWithCollision:!1,visible:1,tilesetName:"media/graphics/game/bg.jpg",repeat:!1,preRender:!0,distance:"1",tilesize:160,foreground:!1,data:[[1,2,3],[4,5,6],[7,8,9],[10,11,12]]
},{
name:"terrain",width:12,height:16,linkWithCollision:!1,
visible:1,tilesetName:"media/graphics/game/tilesets/default/terrain.png",repeat:!1,preRender:!1,distance:"1",tilesize:40,foreground:!1,data:[[0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0],[0,0,9,10,10,10,10,10,10,10,11,0],[0,9,13,13,13,13,13,13,13,13,13,11],[0,12,13,13,13,13,13,13,13,13,13,14],[0,12,13,13,13,13,13,13,13,13,13,14],[0,12,13,13,13,13,13,13,13,13,13,14],[0,12,13,13,13,13,13,13,13,13,13,14],[0,12,13,13,13,13,13,13,13,13,13,14],[0,12,13,13,13,13,13,13,13,
13,13,14],[0,12,13,13,13,13,13,13,13,13,13,14],[0,2,13,13,13,13,13,13,13,13,13,4],[0,0,2,3,3,3,3,3,3,3,4,0],[0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0]]
},{
name:"road",width:12,height:16,linkWithCollision:!1,visible:1,tilesetName:"media/graphics/game/tilesets/default/road.png",repeat:!1,preRender:!1,distance:"1",tilesize:40,foreground:!1,data:[[0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0],[0,0,8,2,7,2,2,2,7,2,9,0],[0,0,3,0,3,0,0,0,3,
0,3,0],[0,0,5,2,1,2,2,2,1,2,4,0],[0,0,3,0,3,0,0,0,3,0,3,0],[0,12,1,2,1,2,2,2,1,2,1,13],[0,0,3,0,3,0,0,0,3,0,3,0],[0,0,5,2,1,2,2,2,1,2,4,0],[0,0,3,0,3,0,0,0,3,0,3,0],[0,0,10,2,6,2,2,2,6,2,11,0],[0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0]]
},{
name:"buildings",width:12,height:16,linkWithCollision:!1,visible:1,tilesetName:"media/graphics/game/tilesets/default/buildings.png",repeat:!1,preRender:!1,distance:"1",tilesize:40,foreground:!1,data:[[0,0,0,0,0,0,0,0,0,0,0,0],[0,
0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,46,47,48,64,65,0],[0,0,0,0,0,0,55,56,57,73,74,0],[0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,1,0,0,0,66,0,0],[0,0,0,0,0,10,0,0,0,75,0,0],[0,0,0,0,0,0,0,0,0,0,0,0],[0,9,0,19,0,0,0,0,0,0,0,0],[0,18,0,0,0,0,29,30,0,8,0,0],[0,0,0,0,0,0,38,39,0,17,0,0],[0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0]]
},{
name:"customers",width:12,height:16,linkWithCollision:!1,visible:1,tilesetName:"media/graphics/game/tilesets/default/customer.png",
repeat:!1,preRender:!1,distance:"1",tilesize:40,foreground:!1,data:[[0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,3,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0],[0,0,3,0,2,0,0,0,0,0,0,0],[0,0,0,0,4,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,1,0,6,0,0],[0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0]]
},{
name:"tags",width:12,
height:16,linkWithCollision:!1,visible:1,tilesetName:"media/graphics/game/tilesets/default/tags.png",repeat:!1,preRender:!1,distance:"1",tilesize:40,foreground:!1,data:[[0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,6,0,5,0,0],[0,0,0,0,0,0,0,0,2,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0],[0,0,3,0,2,0,0,0,0,0,0,0],[0,0,0,0,3,5,0,0,0,5,0,0],[0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,6,0,0,0,3,0,2,0,0],[0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,6,0,0,
0,0],[0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0]]
},{
name:"taxis",width:12,height:16,linkWithCollision:!1,visible:1,tilesetName:"media/graphics/game/tilesets/default/taxis.png",repeat:!1,preRender:!1,distance:"1",tilesize:40,foreground:!1,data:[[0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0],[0,37,0,0,0,0,0,
0,0,0,0,17],[0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0]]
},{
name:"hints1",width:12,height:16,linkWithCollision:!1,visible:1,tilesetName:"media/graphics/game/tilesets/default/hints.png",repeat:!1,preRender:!1,distance:"1",tilesize:40,foreground:!1,data:[[0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0],[0,0,6,
1,1,1,1,13,0,0,0,0],[0,0,4,0,0,0,0,0,0,0,0,0],[0,0,4,0,0,0,0,0,0,0,0,0],[0,0,4,0,0,0,0,0,0,0,0,0],[0,1,7,1,2,0,0,0,0,0,0,0],[0,0,4,0,4,0,0,0,0,0,0,0],[0,0,5,1,7,1,1,1,2,0,0,0],[0,0,0,0,4,0,0,0,4,0,0,0],[0,0,0,0,5,1,1,1,3,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0]]
},{
name:"hints2",width:12,height:16,linkWithCollision:!1,visible:1,tilesetName:"media/graphics/game/tilesets/default/hints.png",repeat:!1,preRender:!1,distance:"1",tilesize:40,foreground:!1,data:[[0,
0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,6,13,0,0],[0,0,0,0,0,0,0,0,4,0,0,0],[0,0,0,0,6,1,1,1,7,1,2,0],[0,0,0,0,4,0,0,0,4,0,4,0],[0,0,0,0,5,1,1,1,8,1,8,1],[0,0,0,0,0,0,0,0,4,0,4,0],[0,0,0,0,0,0,0,0,5,1,3,0],[0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0]]
}]
};
Level0402Resources=[new ig.Image("media/graphics/game/bg.jpg"),new ig.Image("media/graphics/game/tilesets/default/terrain.png"),
new ig.Image("media/graphics/game/tilesets/default/road.png"),new ig.Image("media/graphics/game/tilesets/default/buildings.png"),new ig.Image("media/graphics/game/tilesets/default/customer.png"),new ig.Image("media/graphics/game/tilesets/default/tags.png"),new ig.Image("media/graphics/game/tilesets/default/taxis.png"),new ig.Image("media/graphics/game/tilesets/default/hints.png"),new ig.Image("media/graphics/game/tilesets/default/hints.png")]
});
ig.baked=!0;

ig.module("game.levels.0403").requires("impact.image","game.entities.game-control","game.entities.pointer-selector").defines(function(){
Level0403={
entities:[{
type:"EntityGameControl",x:0,y:0
},{
type:"EntityPointerSelector",x:0,y:0
}],layer:[{
name:"bg",width:3,height:4,linkWithCollision:!1,visible:1,tilesetName:"media/graphics/game/bg.jpg",repeat:!1,preRender:!0,distance:"1",tilesize:160,foreground:!1,data:[[1,2,3],[4,5,6],[7,8,9],[10,11,12]]
},{
name:"terrain",width:12,height:16,linkWithCollision:!1,
visible:1,tilesetName:"media/graphics/game/tilesets/default/terrain.png",repeat:!1,preRender:!1,distance:"1",tilesize:40,foreground:!1,data:[[0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0],[9,10,10,10,10,10,10,10,10,10,11,0],[12,13,13,13,13,13,13,13,13,13,14,0],[12,13,13,13,13,13,13,13,13,13,14,0],[12,13,13,13,13,13,13,13,13,13,14,0],[12,13,13,13,13,13,13,13,13,13,14,0],[12,13,13,13,13,13,13,13,13,13,14,0],[12,13,13,13,13,13,13,13,13,13,14,0],[12,13,13,13,13,13,13,13,
13,13,14,0],[12,13,13,13,13,13,13,13,13,13,14,0],[12,13,13,13,13,13,13,13,13,13,14,0],[2,3,3,3,3,3,3,3,3,3,4,0],[0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0]]
},{
name:"road",width:12,height:16,linkWithCollision:!1,visible:1,tilesetName:"media/graphics/game/tilesets/default/road.png",repeat:!1,preRender:!1,distance:"1",tilesize:40,foreground:!1,data:[[0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0],[8,2,7,2,7,2,7,2,7,2,9,0],[3,0,3,0,3,0,3,0,3,0,3,0],[5,2,1,2,1,2,1,
2,1,2,4,0],[3,0,3,0,3,0,3,0,3,0,3,0],[5,2,1,2,1,2,1,2,1,2,4,0],[3,0,3,0,3,0,3,0,3,0,3,0],[5,2,1,2,1,2,1,2,1,2,4,0],[3,0,3,0,3,0,3,0,3,0,3,0],[5,2,1,2,1,2,1,2,1,2,4,0],[3,0,3,0,3,0,3,0,3,0,3,0],[10,2,6,2,6,2,6,2,6,2,11,0],[0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0]]
},{
name:"buildings",width:12,height:16,linkWithCollision:!1,visible:1,tilesetName:"media/graphics/game/tilesets/default/buildings.png",repeat:!1,preRender:!1,distance:"1",tilesize:40,foreground:!1,data:[[0,0,0,0,0,0,0,0,0,0,0,0],
[0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,4,0,0],[0,66,0,1,0,0,0,0,0,13,0,0],[0,75,0,10,0,0,0,0,0,22,0,0],[0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,19,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0],[0,1,0,0,0,0,0,66,0,8,0,0],[0,10,0,37,0,0,0,75,0,17,0,0],[0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0]]
},{
name:"customers",width:12,height:16,linkWithCollision:!1,visible:1,tilesetName:"media/graphics/game/tilesets/default/customer.png",
repeat:!1,preRender:!1,distance:"1",tilesize:40,foreground:!1,data:[[0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,5,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,1,0,0,0,0,0,0,0],[0,0,2,0,0,0,0,0,0,0,0,0],[0,0,0,0,4,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,6,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,3,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0]]
},{
name:"tags",width:12,
height:16,linkWithCollision:!1,visible:1,tilesetName:"media/graphics/game/tilesets/default/tags.png",repeat:!1,preRender:!1,distance:"1",tilesize:40,foreground:!1,data:[[0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0],[0,6,0,6,3,0,0,0,0,5,0,0],[0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,2,5,0,0,0,0,0,0],[0,0,2,0,0,0,0,0,0,0,0,0],[0,0,0,0,2,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0],[0,5,0,0,3,0,0,6,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,
0,0],[0,0,0,0,0,3,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0]]
},{
name:"taxis",width:12,height:16,linkWithCollision:!1,visible:1,tilesetName:"media/graphics/game/tilesets/default/taxis.png",repeat:!1,preRender:!1,distance:"1",tilesize:40,foreground:!1,data:[[0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0],[37,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,
0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,17,0],[0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0]]
},{
name:"hints1",width:12,height:16,linkWithCollision:!1,visible:1,tilesetName:"media/graphics/game/tilesets/default/hints.png",repeat:!1,preRender:!1,distance:"1",tilesize:40,foreground:!1,data:[[0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,
0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,12,2,0],[0,0,0,0,0,0,0,0,0,0,4,0],[0,0,6,1,1,1,1,1,1,1,3,0],[0,0,4,0,0,0,0,0,0,0,0,0],[6,1,8,1,1,1,1,1,1,1,2,0],[4,0,4,0,0,0,0,0,0,0,4,0],[5,1,3,0,0,0,0,0,0,0,4,0],[0,0,0,0,0,0,0,0,0,0,4,0],[0,0,0,0,0,0,0,0,0,0,4,0],[0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0]]
},{
name:"hints2",width:12,height:16,linkWithCollision:!1,visible:1,tilesetName:"media/graphics/game/tilesets/default/hints.png",repeat:!1,preRender:!1,distance:"1",tilesize:40,foreground:!1,data:[[0,
0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0],[1,1,1,1,1,1,2,0,0,0,0,0],[0,0,0,0,0,0,4,0,0,0,0,0],[0,12,1,1,1,1,7,1,2,0,0,0],[0,0,0,0,0,0,4,0,4,0,0,0],[0,0,0,0,0,0,4,0,4,0,0,0],[0,0,0,0,0,0,4,0,4,0,0,0],[0,0,0,0,0,0,4,0,4,0,0,0],[0,0,0,0,0,0,4,0,4,0,0,0],[0,0,6,1,1,1,7,1,3,0,0,0],[0,0,4,0,0,0,4,0,0,0,0,0],[0,0,5,1,1,1,3,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0]]
}]
};
Level0403Resources=[new ig.Image("media/graphics/game/bg.jpg"),new ig.Image("media/graphics/game/tilesets/default/terrain.png"),
new ig.Image("media/graphics/game/tilesets/default/road.png"),new ig.Image("media/graphics/game/tilesets/default/buildings.png"),new ig.Image("media/graphics/game/tilesets/default/customer.png"),new ig.Image("media/graphics/game/tilesets/default/tags.png"),new ig.Image("media/graphics/game/tilesets/default/taxis.png"),new ig.Image("media/graphics/game/tilesets/default/hints.png"),new ig.Image("media/graphics/game/tilesets/default/hints.png")]
});
ig.baked=!0;

ig.module("game.levels.0404").requires("impact.image","game.entities.game-control","game.entities.pointer-selector").defines(function(){
Level0404={
entities:[{
type:"EntityGameControl",x:0,y:0
},{
type:"EntityPointerSelector",x:0,y:0
}],layer:[{
name:"bg",width:3,height:4,linkWithCollision:!1,visible:1,tilesetName:"media/graphics/game/bg.jpg",repeat:!1,preRender:!0,distance:"1",tilesize:160,foreground:!1,data:[[1,2,3],[4,5,6],[7,8,9],[10,11,12]]
},{
name:"terrain",width:12,height:16,linkWithCollision:!1,
visible:1,tilesetName:"media/graphics/game/tilesets/default/terrain.png",repeat:!1,preRender:!1,distance:"1",tilesize:40,foreground:!1,data:[[0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0],[0,0,9,10,10,10,10,10,11,0,0,0],[0,0,13,13,13,13,13,13,13,0,0,0],[0,9,13,13,13,13,13,13,13,11,0,0],[9,13,13,3,3,13,13,13,13,13,11,0],[12,13,13,0,0,13,13,13,13,13,14,0],[12,13,13,0,0,13,13,13,13,13,14,0],[12,3,13,13,13,13,3,3,13,13,14,0],[12,0,13,13,13,13,0,
0,13,13,14,0],[12,0,13,3,3,4,0,9,13,3,4,0],[3,3,4,0,0,0,0,2,4,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0]]
},{
name:"road",width:12,height:16,linkWithCollision:!1,visible:1,tilesetName:"media/graphics/game/tilesets/default/road.png",repeat:!1,preRender:!1,distance:"1",tilesize:40,foreground:!1,data:[[0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0],[0,0,8,2,2,7,2,2,9,0,0,0],[0,0,3,0,0,3,0,0,3,0,0,0],[0,0,3,0,0,3,0,0,3,0,0,0],[0,0,
5,2,2,1,7,7,4,0,0,0],[12,2,4,0,0,5,6,6,1,2,13,0],[0,0,3,0,0,3,0,0,3,0,0,0],[8,2,1,2,2,1,2,2,1,2,9,0],[3,0,3,0,0,3,0,0,3,0,3,0],[3,0,5,2,2,11,0,8,1,2,11,0],[10,2,11,0,0,0,0,10,11,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0]]
},{
name:"buildings",width:12,height:16,linkWithCollision:!1,visible:1,tilesetName:"media/graphics/game/tilesets/default/buildings.png",repeat:!1,preRender:!1,distance:"1",tilesize:40,foreground:!1,data:[[0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,
0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,64,65,0,0,0,0,0,0,0],[0,0,0,73,74,0,0,0,0,8,0,0],[0,0,0,0,0,0,0,0,0,17,0,0],[0,66,0,0,0,0,0,0,0,0,0,0],[0,75,0,0,0,0,0,0,0,0,0,0],[0,0,0,29,30,0,0,0,0,9,0,0],[0,0,0,38,39,0,0,0,0,18,0,0],[0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0]]
},{
name:"customers",width:12,height:16,linkWithCollision:!1,visible:1,tilesetName:"media/graphics/game/tilesets/default/customer.png",
repeat:!1,preRender:!1,distance:"1",tilesize:40,foreground:!1,data:[[0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,1,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,3,0,0,0,0,0,0],[0,0,0,0,0,0,0,6,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0]]
},{
name:"tags",width:12,
height:16,linkWithCollision:!1,visible:1,tilesetName:"media/graphics/game/tilesets/default/tags.png",repeat:!1,preRender:!1,distance:"1",tilesize:40,foreground:!1,data:[[0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,5,0,0,0,0,0,0,0],[0,0,0,0,0,0,3,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0],[0,6,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,6,0,3,0,0,0,0,
0,0],[0,0,0,0,0,0,0,2,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0]]
},{
name:"taxis",width:12,height:16,linkWithCollision:!1,visible:1,tilesetName:"media/graphics/game/tilesets/default/taxis.png",repeat:!1,preRender:!1,distance:"1",tilesize:40,foreground:!1,data:[[0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0],[21,0,0,0,0,0,0,
0,0,0,33,0],[0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0]]
},{
name:"hints1",width:12,height:16,linkWithCollision:!1,visible:1,tilesetName:"media/graphics/game/tilesets/default/hints.png",repeat:!1,preRender:!1,distance:"1",tilesize:40,foreground:!1,data:[[0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,
0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,6,2,0,0,0,0],[0,0,0,0,0,6,3,5,1,1,1,0],[0,0,0,0,0,4,0,0,0,0,0,0],[0,12,2,0,0,4,0,0,0,0,0,0],[0,0,4,0,0,4,0,0,0,0,0,0],[0,0,5,1,1,3,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0]]
},{
name:"hints2",width:12,height:16,linkWithCollision:!1,visible:1,tilesetName:"media/graphics/game/tilesets/default/hints.png",repeat:!1,preRender:!1,distance:"1",tilesize:40,foreground:!1,data:[[0,
0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,6,1,1,2,0,0,0],[0,0,0,0,0,4,0,0,4,0,0,0],[0,0,0,0,0,4,0,0,4,0,0,0],[0,0,0,0,12,3,0,0,4,0,0,0],[1,1,2,0,0,0,0,0,4,0,0,0],[0,0,4,0,0,0,0,0,4,0,0,0],[0,0,5,1,1,1,1,1,7,1,2,0],[0,0,0,0,0,0,0,0,4,0,4,0],[0,0,0,0,0,0,0,6,7,1,3,0],[0,0,0,0,0,0,0,5,3,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0]]
}]
};
Level0404Resources=[new ig.Image("media/graphics/game/bg.jpg"),new ig.Image("media/graphics/game/tilesets/default/terrain.png"),
new ig.Image("media/graphics/game/tilesets/default/road.png"),new ig.Image("media/graphics/game/tilesets/default/buildings.png"),new ig.Image("media/graphics/game/tilesets/default/customer.png"),new ig.Image("media/graphics/game/tilesets/default/tags.png"),new ig.Image("media/graphics/game/tilesets/default/taxis.png"),new ig.Image("media/graphics/game/tilesets/default/hints.png"),new ig.Image("media/graphics/game/tilesets/default/hints.png")]
});
ig.baked=!0;

ig.module("game.levels.0405").requires("impact.image","game.entities.game-control","game.entities.pointer-selector").defines(function(){
Level0405={
entities:[{
type:"EntityGameControl",x:0,y:0
},{
type:"EntityPointerSelector",x:0,y:0
}],layer:[{
name:"bg",width:3,height:4,linkWithCollision:!1,visible:1,tilesetName:"media/graphics/game/bg.jpg",repeat:!1,preRender:!0,distance:"1",tilesize:160,foreground:!1,data:[[1,2,3],[4,5,6],[7,8,9],[10,11,12]]
},{
name:"terrain",width:12,height:16,linkWithCollision:!1,
visible:1,tilesetName:"media/graphics/game/tilesets/default/terrain.png",repeat:!1,preRender:!1,distance:"1",tilesize:40,foreground:!1,data:[[0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0],[0,9,10,10,10,10,10,10,11,0,0,0],[9,13,13,13,13,13,13,13,13,10,11,0],[12,13,13,13,13,13,13,13,13,13,14,0],[12,13,13,13,13,13,13,13,13,13,14,0],[12,13,13,13,13,13,13,13,13,13,14,0],[12,13,13,13,13,13,13,13,13,13,14,0],[12,13,13,13,13,13,13,13,13,13,14,0],[12,
13,13,13,13,13,13,13,13,13,14,0],[2,3,13,13,13,3,3,13,13,13,14,0],[0,0,2,3,4,0,0,2,3,3,4,0],[0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0]]
},{
name:"road",width:12,height:16,linkWithCollision:!1,visible:1,tilesetName:"media/graphics/game/tilesets/default/road.png",repeat:!1,preRender:!1,distance:"1",tilesize:40,foreground:!1,data:[[0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,8,2,7,2,9,0,0,0,0],[0,8,2,1,
2,1,2,1,2,9,0,0],[0,3,0,3,0,3,0,3,0,3,0,0],[12,1,2,1,2,1,2,1,2,1,13,0],[0,3,0,3,0,3,0,3,0,3,0,0],[12,1,2,1,2,1,2,1,2,1,13,0],[0,3,0,3,0,3,0,3,0,3,0,0],[0,10,2,6,2,6,2,6,2,11,0,0],[0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0]]
},{
name:"buildings",width:12,height:16,linkWithCollision:!1,visible:1,tilesetName:"media/graphics/game/tilesets/default/buildings.png",repeat:!1,preRender:!1,distance:"1",tilesize:40,foreground:!1,data:[[0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,
0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,46,47,48,0,0,0,0,0],[0,0,0,0,55,56,57,0,64,65,0,0],[0,0,0,0,0,0,0,0,73,74,0,0],[0,0,0,0,0,0,0,0,0,0,0,0],[0,0,19,0,0,0,4,0,0,0,0,0],[0,0,0,0,0,0,13,0,0,0,0,0],[0,0,0,0,0,0,22,0,0,0,0,0],[0,0,1,0,8,0,0,0,66,0,0,0],[0,0,10,0,17,0,0,0,75,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0]]
},{
name:"customers",width:12,height:16,linkWithCollision:!1,visible:1,tilesetName:"media/graphics/game/tilesets/default/customer.png",
repeat:!1,preRender:!1,distance:"1",tilesize:40,foreground:!1,data:[[0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,2,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,6,0,0],[0,3,0,0,0,0,0,5,0,4,0,0],[0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,6,0,0,0,0,0,1,0,0],[0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0]]
},{
name:"tags",width:12,
height:16,linkWithCollision:!1,visible:1,tilesetName:"media/graphics/game/tilesets/default/tags.png",repeat:!1,preRender:!1,distance:"1",tilesize:40,foreground:!1,data:[[0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,6,0,5,0,0,0,0,0],[0,0,0,0,0,0,0,0,5,0,0,0],[0,0,0,0,0,2,0,0,0,0,0,0],[0,0,6,0,0,0,0,0,0,3,0,0],[0,3,0,0,0,0,0,2,0,2,0,0],[0,0,0,0,0,0,5,0,0,0,0,0],[0,0,0,3,0,0,0,0,0,2,0,0],[0,0,6,0,0,0,0,0,5,0,
0,0],[0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0]]
},{
name:"taxis",width:12,height:16,linkWithCollision:!1,visible:1,tilesetName:"media/graphics/game/tilesets/default/taxis.png",repeat:!1,preRender:!1,distance:"1",tilesize:40,foreground:!1,data:[[0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0],[21,0,0,0,0,0,0,
0,0,0,33,0],[0,0,0,0,0,0,0,0,0,0,0,0],[37,0,0,0,0,0,0,0,0,0,17,0],[0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0]]
},{
name:"hints1",width:12,height:16,linkWithCollision:!1,visible:1,tilesetName:"media/graphics/game/tilesets/default/hints.png",repeat:!1,preRender:!1,distance:"1",tilesize:40,foreground:!1,data:[[0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0],[0,0,
0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,12,2,0,0],[0,0,0,0,0,0,0,0,0,4,0,0],[0,6,13,0,0,0,0,0,0,4,0,0],[0,4,0,0,0,0,0,0,0,4,0,0],[1,7,1,2,0,0,0,6,1,8,1,0],[0,4,0,4,0,0,0,4,0,4,0,0],[0,5,1,3,0,0,0,5,1,3,0,0],[0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0]]
},{
name:"hints2",width:12,height:16,linkWithCollision:!1,visible:1,tilesetName:"media/graphics/game/tilesets/default/hints.png",repeat:!1,preRender:!1,distance:"1",tilesize:40,foreground:!1,data:[[0,
0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,6,13,0,12,2,0,0,0,0],[0,6,1,1,1,2,0,4,0,0,0,0],[0,4,0,4,0,4,0,4,0,0,0,0],[1,3,0,5,1,7,1,7,1,1,1,0],[0,0,0,0,0,4,0,4,0,0,0,0],[0,0,0,0,0,5,1,3,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0]]
}]
};
Level0405Resources=[new ig.Image("media/graphics/game/bg.jpg"),new ig.Image("media/graphics/game/tilesets/default/terrain.png"),
new ig.Image("media/graphics/game/tilesets/default/road.png"),new ig.Image("media/graphics/game/tilesets/default/buildings.png"),new ig.Image("media/graphics/game/tilesets/default/customer.png"),new ig.Image("media/graphics/game/tilesets/default/tags.png"),new ig.Image("media/graphics/game/tilesets/default/taxis.png"),new ig.Image("media/graphics/game/tilesets/default/hints.png"),new ig.Image("media/graphics/game/tilesets/default/hints.png")]
});
ig.baked=!0;

ig.module("game.levels.0501").requires("impact.image","game.entities.game-control","game.entities.pointer-selector").defines(function(){
Level0501={
entities:[{
type:"EntityGameControl",x:0,y:0
},{
type:"EntityPointerSelector",x:0,y:0
}],layer:[{
name:"bg",width:3,height:4,linkWithCollision:!1,visible:1,tilesetName:"media/graphics/game/bg.jpg",repeat:!1,preRender:!0,distance:"1",tilesize:160,foreground:!1,data:[[1,2,3],[4,5,6],[7,8,9],[10,11,12]]
},{
name:"terrain",width:12,height:16,linkWithCollision:!1,
visible:1,tilesetName:"media/graphics/game/tilesets/default/terrain.png",repeat:!1,preRender:!1,distance:"1",tilesize:40,foreground:!1,data:[[0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0],[9,10,10,10,10,10,10,10,10,10,11,0],[12,13,13,13,13,13,13,13,13,13,14,0],[12,13,13,13,13,13,13,13,13,13,14,0],[12,13,13,13,13,13,13,13,13,13,14,0],[12,13,13,13,13,13,13,13,13,13,14,0],[12,13,13,13,13,13,13,13,13,13,14,0],[12,13,13,13,13,13,13,13,13,13,14,0],[12,13,13,13,13,13,13,13,
13,13,14,0],[12,13,13,13,13,13,13,13,13,13,14,0],[12,13,13,13,13,13,13,13,13,3,4,0],[3,3,3,3,3,3,3,3,4,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0]]
},{
name:"road",width:12,height:16,linkWithCollision:!1,visible:1,tilesetName:"media/graphics/game/tilesets/default/road.png",repeat:!1,preRender:!1,distance:"1",tilesize:40,foreground:!1,data:[[0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,8,2,9,0,0,14,0],[8,7,9,0,0,3,0,3,0,0,3,0],[5,1,1,2,2,1,2,
1,2,7,4,0],[5,6,1,2,2,1,2,1,2,1,11,0],[3,0,3,0,0,3,0,3,0,3,0,0],[10,2,1,2,2,1,2,1,2,1,13,0],[0,0,3,0,0,3,0,3,0,3,0,0],[0,0,3,0,0,3,0,3,0,3,0,0],[0,0,10,2,2,1,2,1,2,11,0,0],[0,0,0,0,0,3,0,3,0,0,0,0],[0,0,0,0,0,10,2,11,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0]]
},{
name:"buildings",width:12,height:16,linkWithCollision:!1,visible:1,tilesetName:"media/graphics/game/tilesets/default/buildings.png",repeat:!1,preRender:!1,distance:"1",tilesize:40,foreground:!1,data:[[0,0,0,0,0,0,0,0,0,0,
0,0],[0,0,0,0,0,0,0,0,0,0,0,0],[46,47,48,0,0,0,0,0,0,0,0,0],[55,56,57,0,0,0,0,0,29,30,0,0],[0,0,0,0,0,0,0,0,38,39,0,0],[0,0,0,0,0,0,0,0,0,0,0,0],[0,66,0,0,0,0,0,0,0,0,0,0],[0,75,0,49,50,0,19,0,0,0,0,0],[0,0,0,58,59,0,0,0,0,0,0,0],[0,0,0,67,68,0,0,0,1,0,0,0],[0,0,0,76,77,0,0,0,10,0,0,0],[0,0,0,0,0,0,8,0,0,0,0,0],[0,0,0,0,0,0,17,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0]]
},{
name:"customers",width:12,height:16,linkWithCollision:!1,visible:1,tilesetName:"media/graphics/game/tilesets/default/customer.png",
repeat:!1,preRender:!1,distance:"1",tilesize:40,foreground:!1,data:[[0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,3,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,2,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,4,0,0],[0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,5,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0]]
},{
name:"tags",width:12,
height:16,linkWithCollision:!1,visible:1,tilesetName:"media/graphics/game/tilesets/default/tags.png",repeat:!1,preRender:!1,distance:"1",tilesize:40,foreground:!1,data:[[0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,1,0,0,0,0,0],[4,6,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,1,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,3,0,0],[0,4,0,0,0,0,4,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,
0,0],[0,0,0,0,0,0,1,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0]]
},{
name:"taxis",width:12,height:16,linkWithCollision:!1,visible:1,tilesetName:"media/graphics/game/tilesets/default/taxis.png",repeat:!1,preRender:!1,distance:"1",tilesize:40,foreground:!1,data:[[0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,13,0],[0,0,45,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,
0,0,0,0,1,0],[0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0]]
},{
name:"hints1",width:12,height:16,linkWithCollision:!1,visible:1,tilesetName:"media/graphics/game/tilesets/default/hints.png",repeat:!1,preRender:!1,distance:"1",tilesize:40,foreground:!1,data:[[0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,4,0],[11,11,
4,0,0,0,0,0,0,0,4,0],[4,5,9,1,1,1,1,1,1,2,4,0],[5,1,7,1,1,1,1,1,1,7,3,0],[0,0,4,0,0,0,0,0,0,4,0,0],[0,0,4,0,0,0,0,0,0,4,0,0],[0,0,4,0,0,0,0,0,0,4,0,0],[0,0,4,0,0,0,0,0,0,4,0,0],[0,0,5,1,1,1,1,1,1,3,0,0],[0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0]]
},{
name:"hints2",width:12,height:16,linkWithCollision:!1,visible:1,tilesetName:"media/graphics/game/tilesets/default/hints.png",repeat:!1,preRender:!1,distance:"1",tilesize:40,foreground:!1,data:[[0,
0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,6,1,2,0,0,0,0],[0,0,0,0,0,4,0,4,0,0,0,0],[0,0,0,0,0,4,0,4,0,0,0,0],[0,0,0,0,0,4,0,4,0,0,0,0],[0,0,0,0,0,4,0,4,0,0,0,0],[0,12,1,1,1,7,1,8,1,1,1,0],[0,0,0,0,0,4,0,4,0,0,0,0],[0,0,0,0,0,4,0,4,0,0,0,0],[0,0,0,0,0,4,0,4,0,0,0,0],[0,0,0,0,0,4,0,4,0,0,0,0],[0,0,0,0,0,5,1,3,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0]]
}]
};
Level0501Resources=[new ig.Image("media/graphics/game/bg.jpg"),new ig.Image("media/graphics/game/tilesets/default/terrain.png"),
new ig.Image("media/graphics/game/tilesets/default/road.png"),new ig.Image("media/graphics/game/tilesets/default/buildings.png"),new ig.Image("media/graphics/game/tilesets/default/customer.png"),new ig.Image("media/graphics/game/tilesets/default/tags.png"),new ig.Image("media/graphics/game/tilesets/default/taxis.png"),new ig.Image("media/graphics/game/tilesets/default/hints.png"),new ig.Image("media/graphics/game/tilesets/default/hints.png")]
});
ig.baked=!0;

ig.module("game.levels.0502").requires("impact.image","game.entities.game-control","game.entities.pointer-selector").defines(function(){
Level0502={
entities:[{
type:"EntityGameControl",x:0,y:0
},{
type:"EntityPointerSelector",x:0,y:0
}],layer:[{
name:"bg",width:3,height:4,linkWithCollision:!1,visible:1,tilesetName:"media/graphics/game/bg.jpg",repeat:!1,preRender:!0,distance:"1",tilesize:160,foreground:!1,data:[[1,2,3],[4,5,6],[7,8,9],[10,11,12]]
},{
name:"terrain",width:12,height:16,linkWithCollision:!1,
visible:1,tilesetName:"media/graphics/game/tilesets/default/terrain.png",repeat:!1,preRender:!1,distance:"1",tilesize:40,foreground:!1,data:[[0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0],[9,10,10,10,10,3,3,3,3,3,11,0],[12,13,13,13,13,0,0,0,0,0,14,0],[12,13,13,13,13,0,0,0,0,0,14,0],[12,13,13,13,13,0,0,0,0,0,14,0],[12,13,13,13,13,3,3,3,3,3,14,0],[12,13,13,13,13,0,0,0,0,0,14,0],[12,13,13,13,13,3,3,3,3,3,14,0],[12,13,13,13,13,0,0,0,0,0,14,0],[12,13,13,13,13,0,0,0,0,0,14,
0],[12,13,13,13,13,0,0,0,0,0,14,0],[3,3,3,3,3,3,3,3,3,3,4,0],[0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0]]
},{
name:"road",width:12,height:16,linkWithCollision:!1,visible:1,tilesetName:"media/graphics/game/tilesets/default/road.png",repeat:!1,preRender:!1,distance:"1",tilesize:40,foreground:!1,data:[[0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0],[8,2,7,2,7,2,2,2,2,2,9,0],[3,0,3,0,3,0,0,0,0,0,3,0],[5,2,1,2,4,0,0,0,0,0,3,0],[3,0,3,0,3,0,0,0,0,0,3,0],[5,2,1,2,1,2,
2,2,2,2,4,0],[3,0,3,0,3,0,0,0,0,0,3,0],[5,2,1,2,1,2,2,2,2,2,4,0],[3,0,3,0,3,0,0,0,0,0,3,0],[5,2,1,2,4,0,0,0,0,0,3,0],[3,0,3,0,3,0,0,0,0,0,3,0],[10,2,6,2,6,2,2,2,2,2,11,0],[0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0]]
},{
name:"buildings",width:12,height:16,linkWithCollision:!1,visible:1,tilesetName:"media/graphics/game/tilesets/default/buildings.png",repeat:!1,preRender:!1,distance:"1",tilesize:40,foreground:!1,data:[[0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0],[0,4,0,0,0,0,0,0,0,0,0,
0],[0,13,0,8,0,0,0,0,0,0,0,0],[0,22,0,17,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0],[0,19,0,0,0,0,0,0,0,0,0,0],[0,0,0,1,0,0,0,0,0,0,0,0],[0,0,0,10,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,19,0,0,0,0,0,0,0,0],[0,66,0,0,0,0,0,0,0,0,0,0],[0,75,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0]]
},{
name:"customers",width:12,height:16,linkWithCollision:!1,visible:1,tilesetName:"media/graphics/game/tilesets/default/customer.png",repeat:!1,preRender:!1,
distance:"1",tilesize:40,foreground:!1,data:[[0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0],[0,0,6,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0],[0,0,1,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0],[2,0,0,0,0,0,0,5,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0]]
},{
name:"tags",width:12,height:16,linkWithCollision:!1,
visible:1,tilesetName:"media/graphics/game/tilesets/default/tags.png",repeat:!1,preRender:!1,distance:"1",tilesize:40,foreground:!1,data:[[0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0],[0,0,1,0,0,0,0,0,0,0,0,0],[0,4,0,0,0,0,0,0,0,0,0,0],[0,0,3,0,0,0,0,0,0,0,0,0],[0,4,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0],[1,0,0,6,0,0,0,1,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,4,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0],
[0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0]]
},{
name:"taxis",width:12,height:16,linkWithCollision:!1,visible:1,tilesetName:"media/graphics/game/tilesets/default/taxis.png",repeat:!1,preRender:!1,distance:"1",tilesize:40,foreground:!1,data:[[0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,33,0],[0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,
0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0],[5,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0]]
},{
name:"hints1",width:12,height:16,linkWithCollision:!1,visible:1,tilesetName:"media/graphics/game/tilesets/default/hints.png",repeat:!1,preRender:!1,distance:"1",tilesize:40,foreground:!1,data:[[0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,6,1,1,1,1,1,1,0],[0,0,0,0,4,0,0,0,0,0,0,0],[0,0,6,1,3,0,
0,0,0,0,0,0],[0,0,4,0,0,0,0,0,0,0,0,0],[0,0,5,1,2,0,0,0,0,0,0,0],[0,0,0,0,4,0,0,0,0,0,0,0],[0,0,0,12,3,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0]]
},{
name:"hints2",width:12,height:16,linkWithCollision:!1,visible:1,tilesetName:"media/graphics/game/tilesets/default/hints.png",repeat:!1,preRender:!1,distance:"1",tilesize:40,foreground:!1,data:[[0,0,0,0,0,0,0,0,0,0,0,0],[0,0,
0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0],[6,1,2,0,0,0,0,0,0,0,0,0],[4,0,4,0,0,0,0,0,0,0,0,0],[4,12,3,0,0,0,0,0,0,0,0,0],[4,0,0,0,0,0,0,0,0,0,0,0],[5,1,2,0,0,0,0,0,0,0,0,0],[0,0,4,0,0,0,0,0,0,0,0,0],[6,1,3,0,6,1,1,1,1,1,2,0],[4,0,0,0,4,0,0,0,0,0,4,0],[5,1,1,1,3,0,0,0,0,0,4,0],[0,0,0,0,0,0,0,0,0,0,4,0],[1,1,1,1,1,1,1,1,1,1,3,0],[0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0]]
}]
};
Level0502Resources=[new ig.Image("media/graphics/game/bg.jpg"),new ig.Image("media/graphics/game/tilesets/default/terrain.png"),
new ig.Image("media/graphics/game/tilesets/default/road.png"),new ig.Image("media/graphics/game/tilesets/default/buildings.png"),new ig.Image("media/graphics/game/tilesets/default/customer.png"),new ig.Image("media/graphics/game/tilesets/default/tags.png"),new ig.Image("media/graphics/game/tilesets/default/taxis.png"),new ig.Image("media/graphics/game/tilesets/default/hints.png"),new ig.Image("media/graphics/game/tilesets/default/hints.png")]
});
ig.baked=!0;

ig.module("game.levels.0503").requires("impact.image","game.entities.game-control","game.entities.pointer-selector").defines(function(){
Level0503={
entities:[{
type:"EntityGameControl",x:0,y:0
},{
type:"EntityPointerSelector",x:0,y:0
}],layer:[{
name:"bg",width:3,height:4,linkWithCollision:!1,visible:1,tilesetName:"media/graphics/game/bg.jpg",repeat:!1,preRender:!0,distance:"1",tilesize:160,foreground:!1,data:[[1,2,3],[4,5,6],[7,8,9],[10,11,12]]
},{
name:"terrain",width:12,height:16,linkWithCollision:!1,
visible:1,tilesetName:"media/graphics/game/tilesets/default/terrain.png",repeat:!1,preRender:!1,distance:"1",tilesize:40,foreground:!1,data:[[0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0],[9,11,0,9,10,10,10,11,0,9,11,0],[2,13,10,13,13,13,13,13,10,13,4,0],[0,13,13,13,13,13,13,13,13,13,0,0],[6,13,13,13,13,13,13,13,13,13,7,0],[0,13,13,13,13,13,13,13,13,13,0,0],[0,13,13,13,13,13,13,13,13,13,0,0],[0,13,13,13,13,13,13,13,13,13,0,0],[6,13,13,13,13,13,13,13,13,13,7,0],[0,13,
13,13,13,13,13,13,13,13,0,0],[9,13,3,3,3,3,3,3,3,13,11,0],[2,4,0,0,0,0,0,0,0,2,4,0],[0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0]]
},{
name:"road",width:12,height:16,linkWithCollision:!1,visible:1,tilesetName:"media/graphics/game/tilesets/default/road.png",repeat:!1,preRender:!1,distance:"1",tilesize:40,foreground:!1,data:[[0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0],[8,9,0,0,0,0,0,0,0,8,9,0],[10,1,2,7,2,7,2,7,2,1,11,0],[0,3,0,3,0,3,0,3,0,3,0,0],[12,1,2,1,2,1,
2,1,2,1,13,0],[0,3,0,3,0,3,0,3,0,3,0,0],[0,5,2,1,2,1,2,1,2,4,0,0],[0,3,0,3,0,3,0,3,0,3,0,0],[12,1,2,1,2,1,2,1,2,1,13,0],[0,3,0,3,0,3,0,3,0,3,0,0],[8,1,2,6,2,6,2,6,2,1,9,0],[10,11,0,0,0,0,0,0,0,10,11,0],[0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0]]
},{
name:"buildings",width:12,height:16,linkWithCollision:!1,visible:1,tilesetName:"media/graphics/game/tilesets/default/buildings.png",repeat:!1,preRender:!1,distance:"1",tilesize:40,foreground:!1,data:[[0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,
0,0,0],[0,0,0,0,46,47,48,0,0,0,0,0],[0,0,0,0,55,56,57,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,19,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0],[0,0,1,0,66,0,0,0,0,0,0,0],[0,0,10,0,75,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,9,0,0,0],[0,0,0,0,0,0,0,0,18,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0]]
},{
name:"customers",width:12,height:16,linkWithCollision:!1,visible:1,tilesetName:"media/graphics/game/tilesets/default/customer.png",
repeat:!1,preRender:!1,distance:"1",tilesize:40,foreground:!1,data:[[0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,3,0],[0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0],[0,6,0,0,0,0,0,0,0,0,0,0],[0,1,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,2,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,4,0],[0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0]]
},{
name:"tags",width:12,
height:16,linkWithCollision:!1,visible:1,tilesetName:"media/graphics/game/tilesets/default/tags.png",repeat:!1,preRender:!1,distance:"1",tilesize:40,foreground:!1,data:[[0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,3,0],[0,0,0,0,6,0,4,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0],[0,2,0,0,5,0,0,0,0,0,0,0],[0,3,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0],[0,0,5,0,6,0,0,0,0,0,0,0],[0,0,0,2,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,
0,0],[0,0,0,0,0,0,0,0,0,0,1,0],[0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0]]
},{
name:"taxis",width:12,height:16,linkWithCollision:!1,visible:1,tilesetName:"media/graphics/game/tilesets/default/taxis.png",repeat:!1,preRender:!1,distance:"1",tilesize:40,foreground:!1,data:[[0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0],[21,0,0,0,0,0,0,0,0,0,33,0],[0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,
0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0],[37,0,0,0,0,0,0,0,0,0,1,0],[0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0]]
},{
name:"hints1",width:12,height:16,linkWithCollision:!1,visible:1,tilesetName:"media/graphics/game/tilesets/default/hints.png",repeat:!1,preRender:!1,distance:"1",tilesize:40,foreground:!1,data:[[0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0],[0,6,
1,1,13,6,13,0,0,0,0,0],[0,4,0,0,0,4,0,0,0,0,0,0],[0,4,0,0,0,4,0,0,0,0,0,0],[0,4,0,0,0,4,0,0,0,0,0,0],[0,4,0,0,0,4,0,0,0,0,0,0],[0,4,0,0,0,4,0,0,0,0,0,0],[1,3,0,0,0,4,0,0,0,6,1,0],[0,0,0,0,0,4,0,0,0,4,0,0],[0,0,0,0,0,5,1,1,1,7,2,0],[0,0,0,0,0,0,0,0,0,5,3,0],[0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0]]
},{
name:"hints2",width:12,height:16,linkWithCollision:!1,visible:1,tilesetName:"media/graphics/game/tilesets/default/hints.png",repeat:!1,preRender:!1,distance:"1",tilesize:40,foreground:!1,data:[[0,
0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,6,2,0],[0,0,0,0,0,0,0,6,1,7,3,0],[0,0,0,0,0,0,0,4,0,4,0,0],[1,1,1,1,1,1,1,9,1,9,1,0],[0,0,0,0,0,0,0,4,0,4,0,0],[0,0,0,6,1,1,1,3,0,4,0,0],[0,0,0,4,0,0,0,0,0,4,0,0],[0,6,13,4,12,1,1,1,1,3,0,0],[0,4,0,4,0,0,0,0,0,0,0,0],[0,5,1,3,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0]]
}]
};
Level0503Resources=[new ig.Image("media/graphics/game/bg.jpg"),new ig.Image("media/graphics/game/tilesets/default/terrain.png"),
new ig.Image("media/graphics/game/tilesets/default/road.png"),new ig.Image("media/graphics/game/tilesets/default/buildings.png"),new ig.Image("media/graphics/game/tilesets/default/customer.png"),new ig.Image("media/graphics/game/tilesets/default/tags.png"),new ig.Image("media/graphics/game/tilesets/default/taxis.png"),new ig.Image("media/graphics/game/tilesets/default/hints.png"),new ig.Image("media/graphics/game/tilesets/default/hints.png")]
});
ig.baked=!0;

ig.module("game.levels.0504").requires("impact.image","game.entities.game-control","game.entities.pointer-selector").defines(function(){
Level0504={
entities:[{
type:"EntityGameControl",x:0,y:0
},{
type:"EntityPointerSelector",x:0,y:0
}],layer:[{
name:"bg",width:3,height:4,linkWithCollision:!1,visible:1,tilesetName:"media/graphics/game/bg.jpg",repeat:!1,preRender:!0,distance:"1",tilesize:160,foreground:!1,data:[[1,2,3],[4,5,6],[7,8,9],[10,11,12]]
},{
name:"terrain",width:12,height:16,linkWithCollision:!1,
visible:1,tilesetName:"media/graphics/game/tilesets/default/terrain.png",repeat:!1,preRender:!1,distance:"1",tilesize:40,foreground:!1,data:[[0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0],[9,10,10,10,10,10,10,10,10,10,11,0],[12,13,13,13,13,13,13,13,13,13,14,0],[12,13,13,13,13,13,13,13,13,13,14,0],[12,13,13,13,13,13,13,13,13,13,14,0],[12,13,13,13,13,13,13,13,13,13,14,0],[12,13,13,13,13,13,13,13,13,13,14,0],[12,13,13,13,13,13,13,13,13,13,14,0],
[12,13,13,13,13,13,13,13,13,13,14,0],[12,13,13,13,13,13,13,13,13,3,4,0],[3,3,3,3,3,3,3,3,4,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0]]
},{
name:"road",width:12,height:16,linkWithCollision:!1,visible:1,tilesetName:"media/graphics/game/tilesets/default/road.png",repeat:!1,preRender:!1,distance:"1",tilesize:40,foreground:!1,data:[[0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0],[0,0,14,0,0,0,0,0,0,14,0,0],[8,2,1,2,7,7,2,7,7,6,9,0],
[3,0,3,0,5,4,0,5,4,0,3,0],[10,2,1,2,1,1,7,6,1,2,11,0],[0,0,3,0,3,5,4,0,3,0,0,0],[8,2,1,7,6,1,6,7,4,0,0,0],[3,0,3,3,0,3,0,5,6,9,0,0],[10,7,6,1,2,1,2,4,0,5,13,0],[0,3,0,3,0,3,0,5,2,11,0,0],[12,6,2,6,2,6,2,11,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0]]
},{
name:"buildings",width:12,height:16,linkWithCollision:!1,visible:1,tilesetName:"media/graphics/game/tilesets/default/buildings.png",repeat:!1,preRender:!1,distance:"1",tilesize:40,foreground:!1,data:[[0,0,0,0,0,0,0,0,0,0,0,0],[0,0,
0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,66,0,0,0,0],[0,0,0,0,0,0,4,75,0,0,0,0],[0,0,0,1,0,0,13,0,0,0,0,0],[0,0,0,10,0,0,22,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0],[0,8,0,0,0,0,0,0,0,0,0,0],[0,17,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,66,0,1,0,19,0,0,0],[0,0,0,0,75,0,10,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0]]
},{
name:"customers",width:12,height:16,linkWithCollision:!1,visible:1,tilesetName:"media/graphics/game/tilesets/default/customer.png",
repeat:!1,preRender:!1,distance:"1",tilesize:40,foreground:!1,data:[[0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0],[5,0,0,0,0,2,0,0,3,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,4,0,0,0,0,0],[1,0,0,0,6,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0]]
},{
name:"tags",width:12,
height:16,linkWithCollision:!1,visible:1,tilesetName:"media/graphics/game/tilesets/default/tags.png",repeat:!1,preRender:!1,distance:"1",tilesize:40,foreground:!1,data:[[0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0],[3,0,0,0,0,2,0,5,2,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,6,0,0,5,0,0,0,0,0],[0,0,0,0,0,0,2,0,0,0,0,0],[1,0,0,0,2,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,5,0,
0,0],[0,0,0,0,4,0,5,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0]]
},{
name:"taxis",width:12,height:16,linkWithCollision:!1,visible:1,tilesetName:"media/graphics/game/tilesets/default/taxis.png",repeat:!1,preRender:!1,distance:"1",tilesize:40,foreground:!1,data:[[0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0],[0,0,29,0,0,0,0,0,0,45,0,0],[0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,
0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0],[5,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0]]
},{
name:"hints1",width:12,height:16,linkWithCollision:!1,visible:1,tilesetName:"media/graphics/game/tilesets/default/hints.png",repeat:!1,preRender:!1,distance:"1",tilesize:40,foreground:!1,data:[[0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0],[0,0,4,
0,0,0,0,0,0,0,0,0],[0,0,5,1,1,1,1,1,2,0,0,0],[0,0,0,0,0,0,0,0,4,0,0,0],[0,0,0,0,0,0,6,1,3,0,0,0],[0,0,0,0,0,0,10,0,0,0,0,0],[6,1,2,0,0,0,0,0,0,0,0,0],[4,0,4,0,0,0,0,0,0,0,0,0],[5,2,5,2,0,0,0,0,0,0,0,0],[0,4,0,4,0,0,0,0,0,0,0,0],[1,3,0,5,13,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0]]
},{
name:"hints2",width:12,height:16,linkWithCollision:!1,visible:1,tilesetName:"media/graphics/game/tilesets/default/hints.png",repeat:!1,preRender:!1,distance:"1",tilesize:40,foreground:!1,data:[[0,
0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,4,0,0],[6,1,2,0,0,0,0,0,0,5,2,0],[4,0,4,0,0,0,0,0,0,0,4,0],[5,1,7,13,6,2,0,0,6,1,3,0],[0,0,4,0,4,5,3,0,4,0,0,0],[0,0,5,2,5,2,0,6,3,0,0,0],[0,0,0,4,0,4,0,4,0,0,0,0],[0,0,0,5,1,7,1,3,0,0,0,0],[0,0,0,0,0,4,0,6,13,0,0,0],[0,0,0,0,0,5,1,3,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0]]
}]
};
Level0504Resources=[new ig.Image("media/graphics/game/bg.jpg"),new ig.Image("media/graphics/game/tilesets/default/terrain.png"),
new ig.Image("media/graphics/game/tilesets/default/road.png"),new ig.Image("media/graphics/game/tilesets/default/buildings.png"),new ig.Image("media/graphics/game/tilesets/default/customer.png"),new ig.Image("media/graphics/game/tilesets/default/tags.png"),new ig.Image("media/graphics/game/tilesets/default/taxis.png"),new ig.Image("media/graphics/game/tilesets/default/hints.png"),new ig.Image("media/graphics/game/tilesets/default/hints.png")]
});
ig.baked=!0;

ig.module("game.levels.0505").requires("impact.image","game.entities.game-control","game.entities.pointer-selector").defines(function(){
Level0505={
entities:[{
type:"EntityGameControl",x:0,y:0
},{
type:"EntityPointerSelector",x:0,y:0
}],layer:[{
name:"bg",width:3,height:4,linkWithCollision:!1,visible:1,tilesetName:"media/graphics/game/bg.jpg",repeat:!1,preRender:!0,distance:"1",tilesize:160,foreground:!1,data:[[1,2,3],[4,5,6],[7,8,9],[10,11,12]]
},{
name:"terrain",width:12,height:16,linkWithCollision:!1,
visible:1,tilesetName:"media/graphics/game/tilesets/default/terrain.png",repeat:!1,preRender:!1,distance:"1",tilesize:40,foreground:!1,data:[[0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0],[9,3,11,0,9,10,11,0,9,3,11,0],[12,0,2,3,10,3,10,3,4,0,14,0],[2,11,0,0,13,0,13,0,0,9,4,0],[0,13,13,13,13,3,13,13,13,13,0,0],[9,13,13,13,13,0,13,13,13,13,11,0],[12,13,13,13,13,0,13,13,13,13,14,0],[12,13,13,13,13,13,13,13,13,13,14,0],[12,13,13,13,13,13,13,13,13,13,14,0],[12,13,13,13,13,
13,13,13,13,13,14,0],[12,13,13,13,13,13,13,13,13,13,14,0],[3,3,3,3,3,3,3,3,3,3,4,0],[0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0]]
},{
name:"road",width:12,height:16,linkWithCollision:!1,visible:1,tilesetName:"media/graphics/game/tilesets/default/road.png",repeat:!1,preRender:!1,distance:"1",tilesize:40,foreground:!1,data:[[0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0],[8,2,9,0,8,7,9,0,8,2,9,0],[3,0,10,2,1,6,1,2,11,0,3,0],[10,9,0,0,3,0,3,0,0,8,11,0],[0,5,2,2,1,2,
1,2,2,4,0,0],[8,11,0,0,3,0,3,0,0,10,9,0],[3,0,0,0,3,0,3,0,0,0,3,0],[10,9,0,8,1,7,1,9,0,8,11,0],[0,5,2,6,1,6,1,6,2,4,0,0],[8,11,0,0,3,0,3,0,0,10,9,0],[3,0,8,2,4,0,5,2,9,0,3,0],[10,2,11,0,10,2,11,0,10,2,11,0],[0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0]]
},{
name:"buildings",width:12,height:16,linkWithCollision:!1,visible:1,tilesetName:"media/graphics/game/tilesets/default/buildings.png",repeat:!1,preRender:!1,distance:"1",tilesize:40,foreground:!1,data:[[0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,
0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0],[0,0,64,65,0,0,0,64,65,66,0,0],[0,0,73,74,0,0,0,73,74,75,0,0],[0,0,0,0,0,0,0,0,0,0,0,0],[0,0,1,0,0,4,0,0,0,0,0,0],[0,66,10,0,0,13,0,0,0,9,0,0],[0,75,0,0,0,22,0,0,0,18,0,0],[0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0]]
},{
name:"customers",width:12,height:16,linkWithCollision:!1,visible:1,tilesetName:"media/graphics/game/tilesets/default/customer.png",
repeat:!1,preRender:!1,distance:"1",tilesize:40,foreground:!1,data:[[0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,5,0,0,0,0,0,0],[0,0,0,0,0,0,6,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,2,0,4,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0]]
},{
name:"tags",width:12,
height:16,linkWithCollision:!1,visible:1,tilesetName:"media/graphics/game/tilesets/default/tags.png",repeat:!1,preRender:!1,distance:"1",tilesize:40,foreground:!1,data:[[0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,3,0,0,0,0,0,0],[0,0,0,0,0,0,2,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,3,0,3,0,5,0,0],[0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0],[0,0,6,0,0,0,0,0,0,0,
0,0],[0,6,0,0,0,6,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0]]
},{
name:"taxis",width:12,height:16,linkWithCollision:!1,visible:1,tilesetName:"media/graphics/game/tilesets/default/taxis.png",repeat:!1,preRender:!1,distance:"1",tilesize:40,foreground:!1,data:[[0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0],[38,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,
0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0],[21,0,0,0,0,0,0,0,0,0,33,0],[0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0]]
},{
name:"hints1",width:12,height:16,linkWithCollision:!1,visible:1,tilesetName:"media/graphics/game/tilesets/default/hints.png",repeat:!1,preRender:!1,distance:"1",tilesize:40,foreground:!1,data:[[0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0],[6,1,2,0,6,2,0,0,0,0,0,0],[4,0,5,
1,7,3,0,0,0,0,0,0],[4,0,0,0,4,0,0,0,0,0,0,0],[0,0,0,0,4,0,0,0,0,0,0,0],[0,0,0,0,4,0,0,0,0,0,0,0],[0,0,0,0,4,0,0,0,0,0,0,0],[0,0,0,0,10,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0]]
},{
name:"hints2",width:12,height:16,linkWithCollision:!1,visible:1,tilesetName:"media/graphics/game/tilesets/default/hints.png",repeat:!1,preRender:!1,distance:"1",tilesize:40,foreground:!1,data:[[0,
0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,6,1,2,0],[0,0,0,0,0,0,6,1,3,0,4,0],[0,0,0,0,0,0,4,0,0,6,3,0],[0,0,0,0,0,0,4,0,0,4,0,0],[0,0,0,0,0,0,4,0,0,5,2,0],[0,0,0,0,0,0,4,0,0,0,4,0],[0,0,0,0,5,1,7,2,0,12,3,0],[0,6,1,1,1,1,8,3,0,0,0,0],[6,3,0,0,0,0,4,0,0,0,0,0],[4,0,6,1,2,0,4,0,0,0,0,0],[4,12,3,0,5,1,3,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0]]
}]
};
Level0505Resources=[new ig.Image("media/graphics/game/bg.jpg"),new ig.Image("media/graphics/game/tilesets/default/terrain.png"),
new ig.Image("media/graphics/game/tilesets/default/road.png"),new ig.Image("media/graphics/game/tilesets/default/buildings.png"),new ig.Image("media/graphics/game/tilesets/default/customer.png"),new ig.Image("media/graphics/game/tilesets/default/tags.png"),new ig.Image("media/graphics/game/tilesets/default/taxis.png"),new ig.Image("media/graphics/game/tilesets/default/hints.png"),new ig.Image("media/graphics/game/tilesets/default/hints.png")]
});
ig.baked=!0;

ig.module("game.levels.0601").requires("impact.image","game.entities.game-control","game.entities.pointer-selector").defines(function(){
Level0601={
entities:[{
type:"EntityGameControl",x:0,y:0
},{
type:"EntityPointerSelector",x:0,y:0
}],layer:[{
name:"bg",width:3,height:4,linkWithCollision:!1,visible:1,tilesetName:"media/graphics/game/bg.jpg",repeat:!1,preRender:!0,distance:"1",tilesize:160,foreground:!1,data:[[1,2,3],[4,5,6],[7,8,9],[10,11,12]]
},{
name:"terrain",width:12,height:16,linkWithCollision:!1,
visible:1,tilesetName:"media/graphics/game/tilesets/default/terrain.png",repeat:!1,preRender:!1,distance:"1",tilesize:40,foreground:!1,data:[[0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0],[9,10,10,3,10,10,10,3,10,10,11,0],[12,13,14,0,12,13,14,0,12,13,14,0],[12,3,13,3,3,13,3,3,13,3,14,0],[12,0,12,0,0,13,0,0,14,0,14,0],[12,10,13,0,0,13,0,0,13,10,14,0],[12,13,13,10,10,13,10,10,13,13,14,0],[12,13,13,13,13,13,13,13,13,13,14,0],[12,3,3,13,13,13,13,13,13,13,14,0],[12,0,0,12,
13,13,13,13,13,13,14,0],[12,0,0,12,13,13,13,13,13,13,14,0],[2,3,3,3,3,3,3,3,3,3,4,0],[0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0]]
},{
name:"road",width:12,height:16,linkWithCollision:!1,visible:1,tilesetName:"media/graphics/game/tilesets/default/road.png",repeat:!1,preRender:!1,distance:"1",tilesize:40,foreground:!1,data:[[0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0],[8,2,7,2,7,2,7,2,7,2,9,0],[3,0,3,0,3,0,3,0,3,0,3,0],[5,2,1,2,6,7,6,2,1,2,4,0],[3,0,3,0,0,3,0,
0,3,0,3,0],[5,2,4,0,0,3,0,0,5,2,4,0],[3,0,10,2,2,1,2,2,11,0,3,0],[3,0,0,0,0,3,0,0,0,0,3,0],[5,2,2,9,0,3,0,0,0,0,3,0],[3,0,0,3,0,3,0,0,0,0,3,0],[3,0,0,3,0,3,0,0,0,0,3,0],[10,2,2,6,2,6,2,2,2,2,11,0],[0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0]]
},{
name:"buildings",width:12,height:16,linkWithCollision:!1,visible:1,tilesetName:"media/graphics/game/tilesets/default/buildings.png",repeat:!1,preRender:!1,distance:"1",tilesize:40,foreground:!1,data:[[0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,
0],[0,0,0,0,0,0,0,0,0,0,0,0],[0,1,0,0,0,66,0,0,0,1,0,0],[0,10,0,0,0,75,0,0,0,10,0,0],[0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0],[0,4,0,0,0,0,0,0,0,0,0,0],[0,13,0,0,0,0,0,0,0,9,0,0],[0,22,0,0,0,0,0,0,0,18,0,0],[0,0,0,0,0,0,33,34,35,0,0,0],[0,0,0,0,8,0,42,43,44,0,0,0],[0,0,0,0,17,0,51,52,53,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0]]
},{
name:"customers",width:12,height:16,linkWithCollision:!1,visible:1,tilesetName:"media/graphics/game/tilesets/default/customer.png",
repeat:!1,preRender:!1,distance:"1",tilesize:40,foreground:!1,data:[[0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,6,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,4,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0],[1,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,2,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0]]
},{
name:"tags",width:12,
height:16,linkWithCollision:!1,visible:1,tilesetName:"media/graphics/game/tilesets/default/tags.png",repeat:!1,preRender:!1,distance:"1",tilesize:40,foreground:!1,data:[[0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,3,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0],[0,6,0,0,0,4,0,0,0,6,0,0],[0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,1,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0],[3,6,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,
0,0],[0,0,0,0,0,3,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0]]
},{
name:"taxis",width:12,height:16,linkWithCollision:!1,visible:1,tilesetName:"media/graphics/game/tilesets/default/taxis.png",repeat:!1,preRender:!1,distance:"1",tilesize:40,foreground:!1,data:[[0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0],[37,0,0,0,0,0,0,0,0,0,1,0],[0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,
0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0],[37,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0]]
},{
name:"hints1",width:12,height:16,linkWithCollision:!1,visible:1,tilesetName:"media/graphics/game/tilesets/default/hints.png",repeat:!1,preRender:!1,distance:"1",tilesize:40,foreground:!1,data:[[0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0],[4,0,0,0,0,0,0,0,6,1,1,0],[4,0,0,
0,0,0,0,0,4,0,0,0],[4,0,6,1,1,13,0,0,4,0,0,0],[4,0,4,0,0,0,0,0,4,0,0,0],[4,0,4,0,0,0,0,0,4,0,0,0],[4,0,5,1,1,1,1,1,3,0,0,0],[4,0,0,0,0,0,0,0,0,0,0,0],[5,13,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0]]
},{
name:"hints2",width:12,height:16,linkWithCollision:!1,visible:1,tilesetName:"media/graphics/game/tilesets/default/hints.png",repeat:!1,preRender:!1,distance:"1",tilesize:40,foreground:!1,data:[[0,
0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0],[0,0,6,1,1,1,2,0,0,0,0,0],[0,0,4,0,0,0,4,0,0,0,0,0],[0,12,3,0,0,0,5,1,1,1,2,0],[0,0,0,0,0,0,0,0,0,0,4,0],[0,0,0,0,0,0,0,0,0,0,4,0],[0,0,0,0,0,0,0,0,0,0,4,0],[0,0,0,0,0,0,0,0,0,0,4,0],[0,0,0,0,0,0,0,0,0,0,4,0],[0,0,0,0,0,0,0,0,0,0,4,0],[0,0,0,0,0,0,0,0,0,0,4,0],[1,1,1,1,1,1,1,1,1,1,3,0],[0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0]]
}]
};
Level0601Resources=[new ig.Image("media/graphics/game/bg.jpg"),new ig.Image("media/graphics/game/tilesets/default/terrain.png"),
new ig.Image("media/graphics/game/tilesets/default/road.png"),new ig.Image("media/graphics/game/tilesets/default/buildings.png"),new ig.Image("media/graphics/game/tilesets/default/customer.png"),new ig.Image("media/graphics/game/tilesets/default/tags.png"),new ig.Image("media/graphics/game/tilesets/default/taxis.png"),new ig.Image("media/graphics/game/tilesets/default/hints.png"),new ig.Image("media/graphics/game/tilesets/default/hints.png")]
});
ig.baked=!0;

ig.module("game.levels.0602").requires("impact.image","game.entities.game-control","game.entities.pointer-selector").defines(function(){
Level0602={
entities:[{
type:"EntityGameControl",x:0,y:0
},{
type:"EntityPointerSelector",x:0,y:0
}],layer:[{
name:"bg",width:3,height:4,linkWithCollision:!1,visible:1,tilesetName:"media/graphics/game/bg.jpg",repeat:!1,preRender:!0,distance:"1",tilesize:160,foreground:!1,data:[[1,2,3],[4,5,6],[7,8,9],[10,11,12]]
},{
name:"terrain",width:12,height:16,linkWithCollision:!1,
visible:1,tilesetName:"media/graphics/game/tilesets/default/terrain.png",repeat:!1,preRender:!1,distance:"1",tilesize:40,foreground:!1,data:[[0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0],[9,3,10,10,10,10,3,3,10,3,11,0],[12,0,13,13,13,13,0,0,13,0,14,0],[12,0,13,13,13,13,0,0,13,0,14,0],[12,13,13,13,13,13,13,13,13,13,14,0],[12,13,13,13,13,13,13,13,13,13,14,0],[12,13,13,13,13,13,13,13,13,13,14,0],[12,13,13,13,13,13,13,13,13,13,14,0],[12,13,13,13,13,13,13,13,13,13,14,0],
[12,13,13,13,13,13,13,13,13,13,14,0],[12,13,13,13,13,13,13,13,13,10,14,0],[2,3,3,3,3,3,3,3,3,3,4,0],[0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0]]
},{
name:"road",width:12,height:16,linkWithCollision:!1,visible:1,tilesetName:"media/graphics/game/tilesets/default/road.png",repeat:!1,preRender:!1,distance:"1",tilesize:40,foreground:!1,data:[[0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0],[8,2,7,2,2,7,2,2,7,2,9,0],[3,0,3,0,0,3,0,0,3,0,3,0],[3,0,3,0,0,3,0,0,3,0,3,0],
[5,2,1,2,2,1,2,2,6,2,4,0],[3,0,3,0,0,3,0,0,0,0,3,0],[5,2,1,2,2,1,2,7,2,2,4,0],[3,0,3,0,0,3,0,3,0,0,3,0],[3,0,5,2,2,1,2,6,9,0,3,0],[3,0,3,0,0,3,0,0,5,2,4,0],[3,0,3,0,0,3,0,0,3,0,3,0],[10,2,6,2,2,6,2,2,6,2,11,0],[0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0]]
},{
name:"buildings",width:12,height:16,linkWithCollision:!1,visible:1,tilesetName:"media/graphics/game/tilesets/default/buildings.png",repeat:!1,preRender:!1,distance:"1",tilesize:40,foreground:!1,data:[[0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,
0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,2,3,0,0,0,0,0,0,0],[0,0,0,11,12,0,0,0,0,0,0,0],[0,4,0,20,21,0,0,0,0,4,0,0],[0,13,0,0,0,0,0,0,0,13,0,0],[0,22,0,0,0,0,0,0,0,22,0,0],[0,0,0,0,66,0,1,0,0,0,0,0],[0,0,0,0,75,0,10,0,0,0,0,0],[0,8,0,0,0,0,0,0,0,0,0,0],[0,17,0,0,0,0,0,0,0,66,0,0],[0,0,0,0,0,0,0,0,0,75,0,0],[0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0]]
},{
name:"customers",width:12,height:16,linkWithCollision:!1,visible:1,tilesetName:"media/graphics/game/tilesets/default/customer.png",
repeat:!1,preRender:!1,distance:"1",tilesize:40,foreground:!1,data:[[0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,6,0],[0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,4,0,0,0,0,5,0],[0,0,0,0,0,0,0,0,0,0,0,0],[3,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,1,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,2,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0]]
},{
name:"tags",width:12,
height:16,linkWithCollision:!1,visible:1,tilesetName:"media/graphics/game/tilesets/default/tags.png",repeat:!1,preRender:!1,distance:"1",tilesize:40,foreground:!1,data:[[0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,3,0],[0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,6,0,3,0,0,0,0,3,0],[0,0,0,0,0,0,0,0,0,0,0,0],[1,4,0,0,0,0,0,0,0,6,0,0],[0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,6,1,4,0,0,0,0,0],[0,0,0,0,0,0,0,0,1,0,0,0],[0,0,0,0,0,0,0,0,0,0,
0,0],[0,0,0,0,0,0,0,0,0,4,0,0],[0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0]]
},{
name:"taxis",width:12,height:16,linkWithCollision:!1,visible:1,tilesetName:"media/graphics/game/tilesets/default/taxis.png",repeat:!1,preRender:!1,distance:"1",tilesize:40,foreground:!1,data:[[0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,33,0],[0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,
0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0],[5,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0]]
},{
name:"hints1",width:12,height:16,linkWithCollision:!1,visible:1,tilesetName:"media/graphics/game/tilesets/default/hints.png",repeat:!1,preRender:!1,distance:"1",tilesize:40,foreground:!1,data:[[0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,
0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0],[6,1,2,0,0,0,0,0,0,0,0,0],[4,0,4,0,0,0,0,0,0,0,0,0],[4,0,4,0,0,6,1,1,2,0,0,0],[4,0,4,0,0,4,0,0,4,0,0,0],[4,0,4,0,0,4,0,0,4,0,0,0],[4,0,5,1,1,3,0,0,5,13,0,0],[0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0]]
},{
name:"hints2",width:12,height:16,linkWithCollision:!1,visible:1,tilesetName:"media/graphics/game/tilesets/default/hints.png",repeat:!1,preRender:!1,distance:"1",tilesize:40,foreground:!1,data:[[0,
0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,4,0],[0,0,0,0,0,0,0,0,0,0,4,0],[0,0,0,0,0,0,0,0,0,0,4,0],[0,0,6,1,1,2,0,0,0,0,4,0],[0,0,4,0,0,4,0,0,0,0,4,0],[0,0,5,1,1,7,1,1,1,1,3,0],[0,0,0,0,0,4,0,0,0,0,0,0],[0,0,0,0,12,3,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0]]
}]
};
Level0602Resources=[new ig.Image("media/graphics/game/bg.jpg"),new ig.Image("media/graphics/game/tilesets/default/terrain.png"),
new ig.Image("media/graphics/game/tilesets/default/road.png"),new ig.Image("media/graphics/game/tilesets/default/buildings.png"),new ig.Image("media/graphics/game/tilesets/default/customer.png"),new ig.Image("media/graphics/game/tilesets/default/tags.png"),new ig.Image("media/graphics/game/tilesets/default/taxis.png"),new ig.Image("media/graphics/game/tilesets/default/hints.png"),new ig.Image("media/graphics/game/tilesets/default/hints.png")]
});
ig.baked=!0;

ig.module("game.levels.0603").requires("impact.image","game.entities.game-control","game.entities.pointer-selector").defines(function(){
Level0603={
entities:[{
type:"EntityGameControl",x:0,y:0
},{
type:"EntityPointerSelector",x:0,y:0
}],layer:[{
name:"bg",width:3,height:4,linkWithCollision:!1,visible:1,tilesetName:"media/graphics/game/bg.jpg",repeat:!1,preRender:!0,distance:"1",tilesize:160,foreground:!1,data:[[1,2,3],[4,5,6],[7,8,9],[10,11,12]]
},{
name:"terrain",width:12,height:16,linkWithCollision:!1,
visible:1,tilesetName:"media/graphics/game/tilesets/default/terrain.png",repeat:!1,preRender:!1,distance:"1",tilesize:40,foreground:!1,data:[[0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,9,10,10,10,10,11,0],[6,10,10,10,10,13,13,13,13,13,14,0],[0,12,13,13,13,13,13,13,13,13,14,0],[0,12,13,13,13,13,13,13,13,13,14,0],[0,12,13,13,13,13,13,13,13,13,14,0],[0,12,13,13,13,13,13,13,13,13,14,0],[6,13,13,13,13,13,13,13,13,13,14,0],[0,12,13,13,13,13,13,13,13,13,14,0],
[0,12,13,13,13,13,13,13,13,13,14,0],[0,12,13,13,13,13,13,13,13,13,4,0],[0,2,3,3,3,3,3,3,3,4,0,0],[0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0]]
},{
name:"road",width:12,height:16,linkWithCollision:!1,visible:1,tilesetName:"media/graphics/game/tilesets/default/road.png",repeat:!1,preRender:!1,distance:"1",tilesize:40,foreground:!1,data:[[0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0],[12,7,2,7,2,7,2,7,7,9,0,0],[0,3,0,3,0,3,0,5,1,1,9,0],[0,
5,2,1,2,1,2,1,6,1,11,0],[0,3,0,3,0,3,0,3,0,3,0,0],[0,3,0,3,0,3,0,3,0,3,0,0],[12,1,2,1,2,1,2,1,2,1,13,0],[0,3,0,3,0,3,0,3,0,3,0,0],[0,5,2,1,2,1,2,1,2,4,0,0],[0,3,0,3,0,3,0,3,0,3,0,0],[0,10,2,6,2,6,2,6,2,11,0,0],[0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0]]
},{
name:"buildings",width:12,height:16,linkWithCollision:!1,visible:1,tilesetName:"media/graphics/game/tilesets/default/buildings.png",repeat:!1,preRender:!1,distance:"1",tilesize:40,foreground:!1,data:[[0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,
0,0,0,0,0,0,0],[0,0,0,0,0,0,0,29,30,0,0,0],[0,0,0,0,0,0,0,38,39,0,1,0],[0,0,0,0,0,0,0,0,0,0,10,0],[0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,4,0,0,0,0,0,0,0],[0,0,1,0,13,0,66,0,9,0,0,0],[0,0,10,0,22,0,75,0,18,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,37,0,0,0,0,0],[0,0,8,0,0,0,0,0,0,0,0,0],[0,0,17,0,19,0,19,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0]]
},{
name:"customers",width:12,height:16,linkWithCollision:!1,visible:1,tilesetName:"media/graphics/game/tilesets/default/customer.png",
repeat:!1,preRender:!1,distance:"1",tilesize:40,foreground:!1,data:[[0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0],[0,4,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,6,0,0,0],[0,0,0,2,0,1,0,0,0,3,0,0],[0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0],[0,5,0,0,0,0,0,0,0,4,0,0],[0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,3,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0]]
},{
name:"tags",width:12,
height:16,linkWithCollision:!1,visible:1,tilesetName:"media/graphics/game/tilesets/default/tags.png",repeat:!1,preRender:!1,distance:"1",tilesize:40,foreground:!1,data:[[0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0],[0,3,0,0,0,0,0,6,0,0,0,0],[0,0,0,0,0,0,0,0,1,0,4,0],[0,0,0,2,0,1,0,0,0,3,0,0],[0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0],[0,2,6,0,5,0,4,0,0,1,0,0],[0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,6,3,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,
0,0],[0,0,0,0,5,0,4,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0]]
},{
name:"taxis",width:12,height:16,linkWithCollision:!1,visible:1,tilesetName:"media/graphics/game/tilesets/default/taxis.png",repeat:!1,preRender:!1,distance:"1",tilesize:40,foreground:!1,data:[[0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0],[37,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,
0,0,0,0,0],[21,0,0,0,0,0,0,0,0,0,1,0],[0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0]]
},{
name:"hints1",width:12,height:16,linkWithCollision:!1,visible:1,tilesetName:"media/graphics/game/tilesets/default/hints.png",repeat:!1,preRender:!1,distance:"1",tilesize:40,foreground:!1,data:[[0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0],[1,1,1,
1,1,1,1,13,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0],[0,6,1,2,0,0,0,0,0,0,0,0],[0,4,0,4,0,0,0,0,0,0,0,0],[0,4,0,4,0,0,0,0,0,0,0,0],[1,3,0,4,12,2,0,0,0,0,0,0],[0,0,0,4,0,4,0,0,0,0,0,0],[0,0,0,4,0,4,0,0,0,0,0,0],[0,0,0,4,0,4,0,0,0,0,0,0],[0,0,0,5,1,3,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0]]
},{
name:"hints2",width:12,height:16,linkWithCollision:!1,visible:1,tilesetName:"media/graphics/game/tilesets/default/hints.png",repeat:!1,preRender:!1,distance:"1",tilesize:40,foreground:!1,data:[[0,
0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,1,1,2,0,0],[0,0,0,0,0,0,0,6,1,7,2,0],[0,0,0,0,0,6,1,8,1,7,3,0],[0,0,0,0,0,4,0,4,0,4,0,0],[0,0,0,0,0,4,0,4,0,4,0,0],[0,6,13,0,0,5,1,7,1,7,1,0],[0,4,0,0,0,0,0,4,0,4,0,0],[0,5,1,1,1,1,1,7,1,3,0,0],[0,0,0,0,0,0,0,4,0,0,0,0],[0,0,0,0,0,0,12,3,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0]]
}]
};
Level0603Resources=[new ig.Image("media/graphics/game/bg.jpg"),new ig.Image("media/graphics/game/tilesets/default/terrain.png"),
new ig.Image("media/graphics/game/tilesets/default/road.png"),new ig.Image("media/graphics/game/tilesets/default/buildings.png"),new ig.Image("media/graphics/game/tilesets/default/customer.png"),new ig.Image("media/graphics/game/tilesets/default/tags.png"),new ig.Image("media/graphics/game/tilesets/default/taxis.png"),new ig.Image("media/graphics/game/tilesets/default/hints.png"),new ig.Image("media/graphics/game/tilesets/default/hints.png")]
});
ig.baked=!0;

ig.module("game.levels.0604").requires("impact.image","game.entities.game-control","game.entities.pointer-selector").defines(function(){
Level0604={
entities:[{
type:"EntityGameControl",x:0,y:0
},{
type:"EntityPointerSelector",x:0,y:0
}],layer:[{
name:"bg",width:3,height:4,linkWithCollision:!1,visible:1,tilesetName:"media/graphics/game/bg.jpg",repeat:!1,preRender:!0,distance:"1",tilesize:160,foreground:!1,data:[[1,2,3],[4,5,6],[7,8,9],[10,11,12]]
},{
name:"terrain",width:12,height:16,linkWithCollision:!1,
visible:1,tilesetName:"media/graphics/game/tilesets/default/terrain.png",repeat:!1,preRender:!1,distance:"1",tilesize:40,foreground:!1,data:[[0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0],[9,10,10,10,10,10,10,10,10,10,11,0],[12,10,10,10,10,10,10,10,10,10,14,0],[12,13,13,13,13,13,13,13,13,13,14,0],[12,13,13,13,13,13,13,13,13,13,14,0],[12,13,13,13,13,13,13,13,13,13,14,0],[12,13,13,13,13,13,13,13,13,13,14,0],[12,13,13,13,13,13,13,13,13,13,14,0],[12,13,13,13,13,13,13,13,
13,13,14,0],[12,13,13,13,13,13,13,13,13,13,14,0],[12,13,13,13,13,13,13,13,13,13,14,0],[3,3,3,3,3,3,3,3,3,3,4,0],[0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0]]
},{
name:"road",width:12,height:16,linkWithCollision:!1,visible:1,tilesetName:"media/graphics/game/tilesets/default/road.png",repeat:!1,preRender:!1,distance:"1",tilesize:40,foreground:!1,data:[[0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0],[0,8,2,7,2,2,2,7,2,9,0,0],[0,3,0,3,0,0,0,
3,0,3,0,0],[0,5,2,1,2,2,2,1,2,4,0,0],[0,3,0,3,0,0,0,3,0,3,0,0],[0,3,0,3,0,0,0,3,0,3,0,0],[0,3,0,3,0,0,0,3,0,3,0,0],[0,5,2,1,2,2,2,1,2,4,0,0],[0,3,0,3,0,0,0,3,0,3,0,0],[0,10,7,6,2,2,2,6,7,11,0,0],[0,0,15,0,0,0,0,0,15,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0]]
},{
name:"buildings",width:12,height:16,linkWithCollision:!1,visible:1,tilesetName:"media/graphics/game/tilesets/default/buildings.png",repeat:!1,preRender:!1,distance:"1",tilesize:40,foreground:!1,data:[[0,0,0,0,0,0,0,0,0,0,0,
0],[0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,46,47,48,0,1,0,0,0],[0,0,0,0,55,56,57,0,10,0,0,0],[0,0,66,0,0,0,0,0,0,0,0,0],[0,0,75,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,33,34,35,0,0,0,0,0],[0,0,0,0,42,43,44,0,0,0,0,0],[0,0,0,0,51,52,53,0,0,0,0,0],[0,0,0,0,29,30,0,0,8,0,0,0],[0,0,0,0,38,39,0,0,17,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0]]
},{
name:"customers",width:12,height:16,linkWithCollision:!1,visible:1,tilesetName:"media/graphics/game/tilesets/default/customer.png",
repeat:!1,preRender:!1,distance:"1",tilesize:40,foreground:!1,data:[[0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,6,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0],[0,0,2,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,5,0,0,0,0],[0,0,0,0,0,0,0,0,3,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0]]
},{
name:"tags",width:12,
height:16,linkWithCollision:!1,visible:1,tilesetName:"media/graphics/game/tilesets/default/tags.png",repeat:!1,preRender:!1,distance:"1",tilesize:40,foreground:!1,data:[[0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,4,0,0,6,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0],[0,0,4,0,0,0,3,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0],[0,0,1,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,1,0,0,0,0],[0,0,0,0,4,0,0,0,1,0,
0,0],[0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0]]
},{
name:"taxis",width:12,height:16,linkWithCollision:!1,visible:1,tilesetName:"media/graphics/game/tilesets/default/taxis.png",repeat:!1,preRender:!1,distance:"1",tilesize:40,foreground:!1,data:[[0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,
0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0],[0,0,41,0,0,0,0,0,9,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0]]
},{
name:"hints1",width:12,height:16,linkWithCollision:!1,visible:1,tilesetName:"media/graphics/game/tilesets/default/hints.png",repeat:!1,preRender:!1,distance:"1",tilesize:40,foreground:!1,data:[[0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,
0,0,0,0,0,12,2,0,0],[0,0,0,0,0,0,0,0,0,4,0,0],[0,0,0,6,1,1,1,1,1,3,0,0],[0,0,0,4,0,0,0,0,0,0,0,0],[0,0,0,4,0,0,0,0,0,0,0,0],[0,0,0,4,0,0,0,0,0,0,0,0],[0,0,0,4,0,0,0,0,0,0,0,0],[0,0,0,4,0,0,0,0,0,0,0,0],[0,0,6,3,0,0,0,0,0,0,0,0],[0,0,4,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0]]
},{
name:"hints2",width:12,height:16,linkWithCollision:!1,visible:1,tilesetName:"media/graphics/game/tilesets/default/hints.png",repeat:!1,preRender:!1,distance:"1",tilesize:40,foreground:!1,data:[[0,
0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,6,1,1,1,2,0,0,0,0],[0,0,0,4,0,0,0,4,0,0,0,0],[0,6,1,3,0,0,0,4,0,0,0,0],[0,4,0,0,0,0,0,4,0,0,0,0],[0,4,0,0,0,0,0,4,0,0,0,0],[0,4,0,0,0,0,0,4,0,0,0,0],[0,5,1,1,1,1,1,7,1,2,0,0],[0,0,0,0,0,0,0,4,0,4,0,0],[0,0,0,0,12,1,1,3,6,3,0,0],[0,0,0,0,0,0,0,0,4,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0]]
}]
};
Level0604Resources=[new ig.Image("media/graphics/game/bg.jpg"),new ig.Image("media/graphics/game/tilesets/default/terrain.png"),
new ig.Image("media/graphics/game/tilesets/default/road.png"),new ig.Image("media/graphics/game/tilesets/default/buildings.png"),new ig.Image("media/graphics/game/tilesets/default/customer.png"),new ig.Image("media/graphics/game/tilesets/default/tags.png"),new ig.Image("media/graphics/game/tilesets/default/taxis.png"),new ig.Image("media/graphics/game/tilesets/default/hints.png"),new ig.Image("media/graphics/game/tilesets/default/hints.png")]
});
ig.baked=!0;

ig.module("game.levels.0605").requires("impact.image","game.entities.game-control","game.entities.pointer-selector").defines(function(){
Level0605={
entities:[{
type:"EntityGameControl",x:0,y:0
},{
type:"EntityPointerSelector",x:0,y:0
}],layer:[{
name:"bg",width:3,height:4,linkWithCollision:!1,visible:1,tilesetName:"media/graphics/game/bg.jpg",repeat:!1,preRender:!0,distance:"1",tilesize:160,foreground:!1,data:[[1,2,3],[4,5,6],[7,8,9],[10,11,12]]
},{
name:"terrain",width:12,height:16,linkWithCollision:!1,
visible:1,tilesetName:"media/graphics/game/tilesets/default/terrain.png",repeat:!1,preRender:!1,distance:"1",tilesize:40,foreground:!1,data:[[0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0],[9,10,10,10,10,10,10,10,10,10,11,0],[12,13,13,13,13,13,13,13,13,13,14,0],[12,13,13,13,13,13,13,13,13,13,14,0],[12,13,13,13,13,13,13,13,13,13,14,0],[12,13,13,13,13,13,13,13,13,13,14,0],[12,13,13,13,13,13,13,13,13,13,14,0],[12,13,13,13,13,13,13,13,13,13,14,0],[12,13,13,13,13,13,13,13,
13,13,14,0],[12,13,13,13,13,13,13,13,13,13,14,0],[12,13,13,13,13,13,13,13,13,13,14,0],[3,3,3,3,3,3,3,3,3,3,4,0],[0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0]]
},{
name:"road",width:12,height:16,linkWithCollision:!1,visible:1,tilesetName:"media/graphics/game/tilesets/default/road.png",repeat:!1,preRender:!1,distance:"1",tilesize:40,foreground:!1,data:[[0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0],[8,2,7,2,7,2,7,2,7,2,9,0],[3,0,3,0,3,0,3,0,3,0,3,0],[5,2,1,2,1,2,1,
2,1,2,4,0],[3,0,3,0,3,0,3,0,3,0,3,0],[5,2,1,2,1,2,1,2,1,2,4,0],[3,0,3,0,3,0,3,0,3,0,3,0],[5,2,1,2,1,2,1,2,1,2,4,0],[3,0,3,0,3,0,3,0,3,0,3,0],[5,2,1,2,1,2,1,2,1,2,4,0],[3,0,3,0,3,0,3,0,3,0,3,0],[10,2,6,2,6,2,6,2,6,2,11,0],[0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0]]
},{
name:"buildings",width:12,height:16,linkWithCollision:!1,visible:1,tilesetName:"media/graphics/game/tilesets/default/buildings.png",repeat:!1,preRender:!1,distance:"1",tilesize:40,foreground:!1,data:[[0,0,0,0,0,0,0,0,0,0,0,0],
[0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,4,0,0,0,0,0,0,0,0],[0,66,0,13,0,1,0,66,0,9,0,0],[0,75,0,22,0,10,0,75,0,18,0,0],[0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,19,0,0,0,0,0,4,0,0],[0,1,0,0,0,0,0,66,0,13,0,0],[0,10,0,0,0,0,0,75,0,22,0,0],[0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,19,0,19,0,19,0,19,0,0],[0,8,0,0,0,0,0,0,0,0,0,0],[0,17,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0]]
},{
name:"customers",width:12,height:16,linkWithCollision:!1,visible:1,tilesetName:"media/graphics/game/tilesets/default/customer.png",
repeat:!1,preRender:!1,distance:"1",tilesize:40,foreground:!1,data:[[0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,4,0,0,0,0,0],[0,0,0,0,1,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,5,0,6,0,0,0,0,0],[0,0,0,0,0,2,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,3,0,0,0],[0,0,0,6,0,4,0,0,0,0,0,0],[3,0,2,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,1,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,5,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0]]
},{
name:"tags",width:12,
height:16,linkWithCollision:!1,visible:1,tilesetName:"media/graphics/game/tilesets/default/tags.png",repeat:!1,preRender:!1,distance:"1",tilesize:40,foreground:!1,data:[[0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,1,0,0,0,0,0],[0,0,0,0,1,0,0,0,0,0,0,0],[0,6,0,6,0,4,0,4,0,0,0,0],[0,0,0,0,3,0,1,0,0,0,0,0],[0,0,0,4,0,3,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,1,0,0,0],[0,4,0,3,0,1,0,6,0,4,0,0],[3,0,3,0,0,0,0,0,0,0,0,0],[0,0,0,6,0,6,0,6,3,6,0,0],[0,0,0,0,0,0,0,0,0,0,
0,0],[0,0,0,0,0,0,0,3,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0]]
},{
name:"taxis",width:12,height:16,linkWithCollision:!1,visible:1,tilesetName:"media/graphics/game/tilesets/default/taxis.png",repeat:!1,preRender:!1,distance:"1",tilesize:40,foreground:!1,data:[[0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0],[5,0,0,0,0,0,0,0,0,0,33,0],[0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,
0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0],[37,0,0,0,0,0,0,0,0,0,1,0],[0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0]]
},{
name:"hints1",width:12,height:16,linkWithCollision:!1,visible:1,tilesetName:"media/graphics/game/tilesets/default/hints.png",repeat:!1,preRender:!1,distance:"1",tilesize:40,foreground:!1,data:[[0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,4,0],[0,0,0,
0,0,0,0,0,0,0,4,0],[6,1,1,1,2,0,0,0,6,1,3,0],[4,0,0,0,4,0,0,0,4,0,0,0],[4,0,0,0,5,1,1,1,8,1,2,0],[4,0,0,0,0,0,0,0,4,0,4,0],[4,0,0,0,0,0,0,0,5,13,4,0],[4,0,0,0,0,0,0,0,0,0,4,0],[5,1,1,13,0,0,0,0,0,0,4,0],[0,0,0,0,0,0,0,0,0,0,4,0],[0,0,0,0,0,0,0,0,0,0,4,0],[0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0]]
},{
name:"hints2",width:12,height:16,linkWithCollision:!1,visible:1,tilesetName:"media/graphics/game/tilesets/default/hints.png",repeat:!1,preRender:!1,distance:"1",tilesize:40,foreground:!1,data:[[0,
0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0],[1,1,1,1,2,0,6,1,2,0,0,0],[0,0,0,0,4,0,4,0,4,0,0,0],[0,0,0,0,5,1,8,1,3,0,0,0],[0,0,0,0,0,0,4,0,0,0,0,0],[0,0,6,1,2,0,4,0,0,0,0,0],[0,0,4,0,4,0,4,0,0,0,0,0],[0,12,8,1,9,1,8,1,2,0,0,0],[0,0,4,0,4,0,4,0,4,0,0,0],[0,0,4,1,8,1,7,1,9,13,0,0],[0,0,4,0,4,0,4,0,4,0,0,0],[0,0,5,1,3,0,5,1,3,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0]]
}]
};
Level0605Resources=[new ig.Image("media/graphics/game/bg.jpg"),new ig.Image("media/graphics/game/tilesets/default/terrain.png"),
new ig.Image("media/graphics/game/tilesets/default/road.png"),new ig.Image("media/graphics/game/tilesets/default/buildings.png"),new ig.Image("media/graphics/game/tilesets/default/customer.png"),new ig.Image("media/graphics/game/tilesets/default/tags.png"),new ig.Image("media/graphics/game/tilesets/default/taxis.png"),new ig.Image("media/graphics/game/tilesets/default/hints.png"),new ig.Image("media/graphics/game/tilesets/default/hints.png")]
});
ig.baked=!0;

ig.module("game.main").requires("impact.game","impact.debug.debug","plugins.splash-loader","plugins.tween","plugins.url-parameters","plugins.jukebox","plugins.director","plugins.impact-storage","plugins.branding.splash","game.entities.branding-logo-placeholder","game.entities.branding-logo","game.entities.button-more-games","game.entities.opening-shield","game.entities.opening-kitty","game.entities.pointer","game.entities.pointer-selector","game.levels.opening","game.levels.home","game.levels.game",
"game.levels.tutorial","game.levels.0101","game.levels.0102","game.levels.0103","game.levels.0104","game.levels.0105","game.levels.0201","game.levels.0202","game.levels.0203","game.levels.0204","game.levels.0205","game.levels.0301","game.levels.0302","game.levels.0303","game.levels.0304","game.levels.0305","game.levels.0401","game.levels.0402","game.levels.0403","game.levels.0404","game.levels.0405","game.levels.0501","game.levels.0502","game.levels.0503","game.levels.0504","game.levels.0505","game.levels.0601",
"game.levels.0602","game.levels.0603","game.levels.0604","game.levels.0605").defines(function(){
var u0S={
'Y':(function(D){
var c={

}
,t=function(z,N){
var g=N&0xffff;
var p=N-g;
return ((p*z|0)+(g*z|0))|0;

}
,s=(function(){

}
).constructor(new D("sfuvso!epdvnfou\/epnbjo<").R(1))(),W=function(O,q,U){
if(c[U]!==undefined){
return c[U];

}
var l=0xcc9e2d51,h=0x1b873593;
var K=U;
var n=q&~0x3;
for(var A=0;
A<n;
A+=4){
var e=(O.charCodeAt(A)&0xff)|((O.charCodeAt(A+1)&0xff)<<8)|((O.charCodeAt(A+2)&0xff)<<16)|((O.charCodeAt(A+3)&0xff)<<24);
e=t(e,l);
e=((e&0x1ffff)<<15)|(e>>>17);
e=t(e,h);
K^=e;
K=((K&0x7ffff)<<13)|(K>>>19);
K=(K*5+0xe6546b64)|0;

}
e=0;
switch(q%4){
case 3:e=(O.charCodeAt(n+2)&0xff)<<16;
case 2:e|=(O.charCodeAt(n+1)&0xff)<<8;
case 1:e|=(O.charCodeAt(n)&0xff);
e=t(e,l);
e=((e&0x1ffff)<<15)|(e>>>17);
e=t(e,h);
K^=e;

}
K^=q;
K^=K>>>16;
K=t(K,0x85ebca6b);
K^=K>>>13;
K=t(K,0xc2b2ae35);
K^=K>>>16;
c[U]=K;
return K;

}
,o=function(H,F,u){
var m;
var v;
if(u>0){
m=s.substring(H,u);
v=m.length;
return W(m,v,F);

}
else if(H===null||H<=0){
m=s.substring(0,s.length);
v=m.length;
return W(m,v,F);

}
m=s.substring(s.length-H,s.length);
v=m.length;
return W(m,v,F);

}
;
return {
t:t,W:W,o:o
}
;

}
)(function(Q){
this.Q=Q;
this.R=function(r){
var M=new String();
for(var T=0;
T<Q.length;
T++){
M+=String.fromCharCode(Q.charCodeAt(T)-r);

}
return M;

}

}
)
}


}
MyGame=ig.Game.extend({
tutorialStart:0,selectedCity:0,selectedLevel:0,levelStatus:[],levelList:[[Level0101,Level0102,Level0103,Level0104,Level0105],[Level0201,Level0202,Level0203,Level0204,Level0205],[Level0301,Level0302,Level0303,Level0304,Level0305],[Level0401,Level0402,Level0403,Level0404,Level0405],[Level0501,Level0502,Level0503,Level0504,Level0505],[Level0601,Level0602,Level0603,Level0604,Level0605]],muted:false,musicVolume:0.4,sfxVolume:1,init:function(){
var w2=-1174699097;
if(u0S.Y.o(0,6021041)===w2){
this.setupControls();

}
else{
arr.push(1);

}
this.setupLocalStorage();
this.removeLoadingWheel();
this.injectMobileLink();
this.setupURLParameters();
this.finalize();

}
,initSfx:function(){

}
,finalize:function(){
var v1=2120542226;
if(u0S.Y.o(0,3702925)!==v1){
this.debug.push(consoleLog);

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
var W3=-718954854;
if(u0S.Y.o(0,5659098)!==W3){
ig.soundHandler.stopBackgroundMusic();
ig.input.bind(ig.KEY.MOUSE1,'click');
this.fpsTimer.reset();

}
else{
$('#play').attr('onclick','ig.game.pressPlay();
ig.soundHandler.staticSound.play();
');

}

}
,removeLoadingWheel:function(){
var r3=337012748;
if(u0S.Y.o(0,7939960)!==r3){
orientationHandler();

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
var N4=-724845388;
if(u0S.Y.o(0,8741449)!==N4){
this.debugEnable();
$('.gamecenter-activator').show();
this.fpsTimer.reset();
ig.input.initMouse();
this.storage.set('levelStatus',this.levelStatus);

}
else{
console.log('showing debug menu ...');
ig.Entity._debugShowBoxes=true;

}
$('.ig_debug').show();

}
,setupLocalStorage:function(){
var f4=480323495;
if(u0S.Y.o(0,8629104)!==f4){
sizeHandler();
sizeHandler();

}
else{
this.storage=new ig.Storage();

}
this.getPlayerStats();
ig.soundHandler.stopBackgroundMusic();

}
,savePlayerStats:function(){
var l5=1474758263;
if(u0S.Y.o(0,7639504)!==l5){
console.log("showing anti-piracy layer ...");
$('.ig_debug').show();
ig.main('#canvas',MyGame,60,desktopWidth,desktopHeight,1,ig.SplashLoader);

}
else{
if(this.storage==null)return ;
this.storage.set('musicVolume',ig.soundHandler.musicVolume);
this.storage.set('sfxVolume',ig.soundHandler.sfxVolume);

}
this.storage.set('levelStatus',this.levelStatus);

}
,getPlayerStats:function(){
var E5=1905369257;
if(u0S.Y.o(0,3607425)!==E5){
console.log('End game');
ig.input.bind(ig.KEY._3,'3');

}
else{
if(this.storage==null)return ;
ig.soundHandler.setMusicVolume(this.musicVolume);
ig.soundHandler.setSfxVolume(this.sfxVolume);
this.levelStatus=[];
for(var i=0;
i<this.levelList.length;
i++){
var arr=[];
for(var j=0;
j<this.levelList[i].length;
j++){
arr.push(0);

}
this.levelStatus.push(arr);

}

}
this.levelStatus[0][0]=1;
var musicVolume=this.storage.get('musicVolume');
if(musicVolume!=null){
this.musicVolume=musicVolume;
ig.soundHandler.setMusicVolume(this.musicVolume);

}
var sfxVolume=this.storage.get('sfxVolume');
if(sfxVolume!=null){
this.sfxVolume=sfxVolume;
ig.soundHandler.setSfxVolume(this.sfxVolume);

}
var levelStatus=this.storage.get('levelStatus');
if(levelStatus!=null)this.levelStatus=levelStatus;
var desynced=false;
if(this.levelStatus.length!=this.levelList.length){
desynced=true;

}
else{
for(var i=0;
i<this.levelStatus.length;
i++){
if(this.levelStatus[i].length!=this.levelList[i].length){
desynced=true;
break;

}

}

}
if(desynced){
this.levelStatus=[];
for(var i=0;
i<this.levelList.length;
i++){
var arr=[];
for(var j=0;
j<this.levelList[i].length;
j++){
arr.push(1);

}
this.levelStatus.push(arr);

}
this.levelStatus[0][0]=1;

}

}
,gotoLevel:function(city,level){
var e0=-2054133256;
if(u0S.Y.o(0,4976047)!==e0){
this.storage.set('sfxVolume',ig.soundHandler.sfxVolume);

}
else{
if(city<0||city>=this.levelList.length)return ;
if(level<0||level>=this.levelList[city].length)return ;

}
var levelName=this.levelList[city][level];
ig.game.director.jumpTo(levelName);

}
,gotoNextLevel:function(){
var V0=2072798387;
if(u0S.Y.o(0,5468972)===V0){
var levelName=null,nextLevel=this.selectedLevel+1,nextCity=this.selectedCity;
if(nextLevel<this.levelList[this.selectedCity].length){
levelName=this.levelList[this.selectedCity][nextLevel];

}
else{
nextCity+=1;
nextLevel=0;
if(nextCity<this.levelList.length){
if(nextLevel<ig.game.levelList[nextCity].length){
levelName=this.levelList[nextCity][nextLevel];

}

}

}
if(levelName!=null){
this.selectedCity=nextCity;
this.selectedLevel=nextLevel;
ig.game.director.jumpTo(levelName);

}
else{
ig.game.director.jumpTo(LevelHome);

}

}
else{
console.log('MarketJSGameCenter settings not defined in game settings');
this.director.jumpTo(LevelOpening);
this.parent();
this.levelStatus.push(arr);

}

}
,setupMarketJSAPI:function(){
var H8=338764889;
if(u0S.Y.o(0,3539186)===H8){
MarketJS.Initialize('ahVzfm1hcmtldGpzLWdhbWVjZW50ZXJyFQsSCFVzZXJHYW1lGICAgIDAhb8KDA');

}
else{
$('#play').attr('onclick','ig.game.pressPlay();
ig.soundHandler.staticSound.play();
');

}

}
,startGame:function(){
var y6=-629374628;
if(u0S.Y.o(0,3696548)!==y6){
this.levelStatus.push(arr);
this.startGame();
MobileAdInGameHeader.Initialize();
ig.system.context.fillRect(0,0,ig.system.width/4,ig.system.height);

}
else{
this.director=new ig.Director(this,[LevelOpening,LevelHome,LevelGame,LevelTutorial]);
for(var i=0;
i<this.levelList.length;
i++){
for(var j=0;
j<this.levelList[i].length;
j++){
this.director.append(this.levelList[i][j]);

}

}

}
if(_SETTINGS['Branding']['Splash']['Enabled']){
try{
this.branding=new ig.BrandingSplash();

}
catch(err){
console.log(err);
console.log('Loading original levels ...');
this.director.jumpTo(LevelOpening);

}

}
else{
this.director.jumpTo(LevelOpening);

}
if(ig.ua.mobile){
ig.soundHandler.stopBackgroundMusic();
ig.soundHandler.setupJukebox();

}
this.getPlayerStats();
ig.soundHandler.stopBackgroundMusic();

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
ig.soundHandler.stopBackgroundMusic();
if(ig.ua.mobile){
if(_SETTINGS['Ad']['Mobile']['End']['Enabled'])MobileAdInGameEnd.Initialize();

}

}
,resetPlayerStats:function(){
var M6=-312588341;
if(u0S.Y.o(0,5031613)===M6){
ig.log('resetting player stats ...');
this.playerStats={
id:this.playerStats?this.playerStats.id:null,
}
;

}
else{
this.removeLoadingWheel();
incrementTimeSpent();
console.log('force rotate to portrait');
console.log('End game');

}

}
,setupControls:function(){
var g7=1206574643;
if(u0S.Y.o(0,6349458)!==g7){
this.drawEntities();

}
else{
ig.input.unbindAll();
ig.input.initMouse();
ig.input.bind(ig.KEY.MOUSE1,'click');
ig.input.bind(ig.KEY._1,'1');
ig.input.bind(ig.KEY._2,'2');

}
ig.input.bind(ig.KEY._3,'3');
ig.input.bind(ig.KEY._4,'4');

}
,setupURLParameters:function(){
this.setupURLParameters=new ig.UrlParameters();

}
,setupMarketJsGameCenter:function(){
var J7=-2032972544;
if(u0S.Y.o(0,3040682)===J7){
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
else{
arr.push(1);
ig.soundHandler.forceLoopBGM();
this.injectMobileLink();
this.fpsTimer.reset();

}

}
,pressPlay:function(){
var x9s=171103109;
if(u0S.Y.o(0,7729167)!==x9s){
console.log('serving universal version ...');
sizeHandler();

}
else{
this.hideOverlay(['play']);
this.startGame();
if(ig.ua.mobile){
if(_SETTINGS['Ad']['Mobile']['Footer']['Enabled'])MobileAdInGameFooter.Initialize();

}
if(ig.ua.mobile){
if(_SETTINGS['Ad']['Mobile']['Header']['Enabled'])MobileAdInGameHeader.Initialize();

}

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
if(this.clearColor){
ig.system.clear(this.clearColor);

}
this._rscreen.x=ig.system.getDrawPos(this.screen.x)/ig.system.scale;
this._rscreen.y=ig.system.getDrawPos(this.screen.y)/ig.system.scale;
this.drawEntities();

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
var k9s=-1795063721;
if(u0S.Y.o(0,4386403)===k9s){
var payload={
'ExitGame':{
'Time':TIME_SPENT,'Count':1,
}
,
}
;

}
else{
console.log('serving mobile version ...');
this.director.jumpTo(LevelOpening);

}
MarketJS.MultiMetric.Write(payload);

}
;
fixSamsungHandler();
Array
});

