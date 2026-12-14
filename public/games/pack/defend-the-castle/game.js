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
},Tutorial:{
"T0-0":"CASTLE:","T0-1":"We are under attack!","T0-2":"You must defend the castle!","T1-0":"KNIGHTS:","T1-1":"We have come to destroy your castle!",
"T1-2":"Charge!","T2-0":"CASTLE:","T2-1":"You have four Spells at your disposal.","T2-2":"Quick, select your Lightning Spell!","T3-0":"CASTLE:","T3-1":"Tap on the Knights to zap them with lightning!","T4-0":"ARCHER:","T4-1":"The Knights have fallen!","T4-2":"Archers, Attack!","T5-0":"CASTLE:","T5-1":"Kill enemies before they can reach the Wall.","T5-2":"Aim at a spot ahead of the Archers to hit them!","T6-0":"CASTLE:","T6-1":"Archers are resistant to Lightning Spells.","T6-2":"Select the Fire Spell and try again!",
"T7-0":"CASTLE:","T7-1":"Tap on the Coin to pick it up!","T7-2":"Spend Coins by buying Upgrades in the Shop.","T8-0":"CASTLE:","T8-1":"Lets make our Wall stronger.","T8-2":"Upgrade its Health!","T9-0":"CASTLE:","T9-1":"Lets go back to the battlefield.","T9-2":"I think I hear the next wave coming!","T10-0":"CASTLE:","T10-1":"It's all up to you now to Defend The Castle!","T10-2":"Good Luck!","T10-3":"(Hint: You can use the keys 1 - 4 to quickly select spells!)"
},Loading:{
Loading:"LOADING"
},UI:{
Paused:"PAUSED",
GameOver:"GAME OVER",Time:"TIME",YourTime:"YOUR TIME",Defeats:"DEFEATS",Tutorial:"Would you like to play the tutorial?"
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
function d(b,y,s){
if(s===c&&1===b.nodeType)if(s="data-"+y.replace(tc,"-$1").toLowerCase(),s=b.getAttribute(s),"string"==typeof s){
try{
s="true"===s?!0:"false"===s?!1:"null"===s?null:+s+""===s?+s:uc.test(s)?f.parseJSON(s):s
}catch(d){

}f.data(b,y,s)
}else s=c;
return s
}function e(b){
for(var c in b)if(!("data"===c&&f.isEmptyObject(b[c]))&&"toJSON"!==c)return!1;
return!0
}function g(){
return!1
}function j(){
return!0
}function n(b){
return!b||!b.parentNode||11===b.parentNode.nodeType
}function A(b,
c){
do b=b[c];
while(b&&1!==b.nodeType);
return b
}function p(b,c,s){
c=c||0;
if(f.isFunction(c))return f.grep(b,function(b,C){
return!!c.call(b,C,b)===s
});
if(c.nodeType)return f.grep(b,function(b){
return b===c===s
});
if("string"==typeof c){
var d=f.grep(b,function(b){
return 1===b.nodeType
});
if(vc.test(c))return f.filter(c,d,!s);
c=f.filter(c,d)
}return f.grep(b,function(b){
return 0<=f.inArray(b,c)===s
})
}function t(b){
var c=xb.split("|");
b=b.createDocumentFragment();
if(b.createElement)for(;
c.length;
)b.createElement(c.pop());

return b
}function v(b,c){
if(1===c.nodeType&&f.hasData(b)){
var d,u,e;
u=f._data(b);
var z=f._data(c,u),r=u.events;
if(r)for(d in delete z.handle,z.events={

},r){
u=0;
for(e=r[d].length;
u<e;
u++)f.event.add(c,d,r[d][u])
}z.data&&(z.data=f.extend({

},z.data))
}
}function l(b,c){
var d;
1===c.nodeType&&(c.clearAttributes&&c.clearAttributes(),c.mergeAttributes&&c.mergeAttributes(b),d=c.nodeName.toLowerCase(),"object"===d?(c.parentNode&&(c.outerHTML=b.outerHTML),f.support.html5Clone&&b.innerHTML&&!f.trim(c.innerHTML)&&
(c.innerHTML=b.innerHTML)):"input"===d&&yb.test(b.type)?(c.defaultChecked=c.checked=b.checked,c.value!==b.value&&(c.value=b.value)):"option"===d?c.selected=b.defaultSelected:"input"===d||"textarea"===d?c.defaultValue=b.defaultValue:"script"===d&&c.text!==b.text&&(c.text=b.text),c.removeAttribute(f.expando))
}function m(b){
return"undefined"!=typeof b.getElementsByTagName?b.getElementsByTagName("*"):"undefined"!=typeof b.querySelectorAll?b.querySelectorAll("*"):[]
}function q(b){
yb.test(b.type)&&(b.defaultChecked=
b.checked)
}function B(b,c){
if(c in b)return c;
for(var d=c.charAt(0).toUpperCase()+c.slice(1),f=c,e=zb.length;
e--;
)if(c=zb[e]+d,c in b)return c;
return f
}function O(b,c){
return b=c||b,"none"===f.css(b,"display")||!f.contains(b.ownerDocument,b)
}function G(b,c){
for(var d,u,e=[],z=0,r=b.length;
z<r;
z++)d=b[z],d.style&&(e[z]=f._data(d,"olddisplay"),c?(!e[z]&&"none"===d.style.display&&(d.style.display=""),""===d.style.display&&O(d)&&(e[z]=f._data(d,"olddisplay",Q(d.nodeName)))):(u=R(d,"display"),!e[z]&&"none"!==
u&&f._data(d,"olddisplay",u)));
for(z=0;
z<r;
z++)if(d=b[z],d.style&&(!c||"none"===d.style.display||""===d.style.display))d.style.display=c?e[z]||"":"none";
return b
}function K(b,c,d){
return(b=wc.exec(c))?Math.max(0,b[1]-(d||0))+(b[2]||"px"):c
}function Ya(b,c,d,u){
c=d===(u?"border":"content")?4:"width"===c?1:0;
for(var e=0;
4>c;
c+=2)"margin"===d&&(e+=f.css(b,d+fa[c],!0)),u?("content"===d&&(e-=parseFloat(R(b,"padding"+fa[c]))||0),"margin"!==d&&(e-=parseFloat(R(b,"border"+fa[c]+"Width"))||0)):(e+=parseFloat(R(b,
"padding"+fa[c]))||0,"padding"!==d&&(e+=parseFloat(R(b,"border"+fa[c]+"Width"))||0));
return e
}function H(b,c,d){
var u="width"===c?b.offsetWidth:b.offsetHeight,e=!0,z=f.support.boxSizing&&"border-box"===f.css(b,"boxSizing");
if(0>=u||null==u){
u=R(b,c);
if(0>u||null==u)u=b.style[c];
if(za.test(u))return u;
e=z&&(f.support.boxSizingReliable||u===b.style[c]);
u=parseFloat(u)||0
}return u+Ya(b,c,d||(z?"border":"content"),e)+"px"
}function Q(b){
if(Za[b])return Za[b];
var c=f("<"+b+">").appendTo(D.body),d=c.css("display");

c.remove();
if("none"===d||""===d){
ma=D.body.appendChild(ma||f.extend(D.createElement("iframe"),{
frameBorder:0,width:0,height:0
}));
if(!na||!ma.createElement)na=(ma.contentWindow||ma.contentDocument).document,na.write("<!doctype html><html><body>"),na.close();
c=na.body.appendChild(na.createElement(b));
d=R(c,"display");
D.body.removeChild(ma)
}return Za[b]=d,d
}function N(b,c,d,u){
var e;
if(f.isArray(c))f.each(c,function(c,y){
d||xc.test(b)?u(b,y):N(b+"["+("object"==typeof y?c:"")+"]",y,d,u)
});
else if(!d&&
"object"===f.type(c))for(e in c)N(b+"["+e+"]",c[e],d,u);
else u(b,c)
}function Aa(b){
return function(c,d){
"string"!=typeof c&&(d=c,c="*");
var u,e,z=c.toLowerCase().split(ga),r=0,g=z.length;
if(f.isFunction(d))for(;
r<g;
r++)u=z[r],(e=/^\+/.test(u))&&(u=u.substr(1)||"*"),u=b[u]=b[u]||[],u[e?"unshift":"push"](d)
}
}function oa(b,y,d,f,e,z){
e=e||y.dataTypes[0];
z=z||{

};
z[e]=!0;
var r;
e=b[e];
for(var g=0,l=e?e.length:0,j=b===$a;
g<l&&(j||!r);
g++)r=e[g](y,d,f),"string"==typeof r&&(!j||z[r]?r=c:(y.dataTypes.unshift(r),
r=oa(b,y,d,f,r,z)));
return(j||!r)&&!z["*"]&&(r=oa(b,y,d,f,"*",z)),r
}function ta(b,y){
var d,u,e=f.ajaxSettings.flatOptions||{

};
for(d in y)y[d]!==c&&((e[d]?b:u||(u={

}))[d]=y[d]);
u&&f.extend(!0,b,u)
}function Ab(){
try{
return new b.XMLHttpRequest
}catch(C){

}
}function Bb(){
return setTimeout(function(){
Ba=c
},0),Ba=f.now()
}function Cb(b,c,d){
var u,e=0,z=Ca.length,r=f.Deferred().always(function(){
delete g.elem
}),g=function(){
for(var c=Ba||Bb(),c=Math.max(0,l.startTime+l.duration-c),y=1-(c/l.duration||0),d=
0,s=l.tweens.length;
d<s;
d++)l.tweens[d].run(y);
return r.notifyWith(b,[l,y,c]),1>y&&s?c:(r.resolveWith(b,[l]),!1)
},l=r.promise({
elem:b,props:f.extend({

},c),opts:f.extend(!0,{
specialEasing:{

}
},d),originalProperties:c,originalOptions:d,startTime:Ba||Bb(),duration:d.duration,tweens:[],createTween:function(c,y){
var d=f.Tween(b,l.opts,c,y,l.opts.specialEasing[c]||l.opts.easing);
return l.tweens.push(d),d
},stop:function(c){
for(var y=0,d=c?l.tweens.length:0;
y<d;
y++)l.tweens[y].run(1);
return c?r.resolveWith(b,
[l,c]):r.rejectWith(b,[l,c]),this
}
});
c=l.props;
d=l.opts.specialEasing;
var j,m,q,p;
for(u in c)if(j=f.camelCase(u),m=d[j],q=c[u],f.isArray(q)&&(m=q[1],q=c[u]=q[0]),u!==j&&(c[j]=q,delete c[u]),(p=f.cssHooks[j])&&"expand"in p)for(u in q=p.expand(q),delete c[j],q)u in c||(c[u]=q[u],d[u]=m);
else d[j]=m;
for(;
e<z;
e++)if(u=Ca[e].call(l,b,c,l.opts))return u;
var t=l;
f.each(c,function(b,C){
for(var c=(ua[b]||[]).concat(ua["*"]),y=0,d=c.length;
y<d&&!c[y].call(t,b,C);
y++);

});
return f.isFunction(l.opts.start)&&l.opts.start.call(b,
l),f.fx.timer(f.extend(g,{
anim:l,queue:l.opts.queue,elem:b
})),l.progress(l.opts.progress).done(l.opts.done,l.opts.complete).fail(l.opts.fail).always(l.opts.always)
}function T(b,c,d,f,e){
return new T.prototype.init(b,c,d,f,e)
}function Da(b,c){
var d,f={
height:b
},e=0;
for(c=c?1:0;
4>e;
e+=2-c)d=fa[e],f["margin"+d]=f["padding"+d]=b;
return c&&(f.opacity=f.width=b),f
}function Db(b){
return f.isWindow(b)?b:9===b.nodeType?b.defaultView||b.parentWindow:!1
}var Eb,Ea,D=b.document,zc=b.location,Ac=b.navigator,Bc=
b.jQuery,Cc=b.$,Fb=Array.prototype.push,ba=Array.prototype.slice,Gb=Array.prototype.indexOf,Dc=Object.prototype.toString,ab=Object.prototype.hasOwnProperty,bb=String.prototype.trim,f=function(b,c){
return new f.fn.init(b,c,Eb)
},Fa=/[\-+]?(?:\d*\.|)\d+(?:[eE][\-+]?\d+|)/.source,Ec=/\S/,ga=/\s+/,Fc=/^[\s\uFEFF\xA0]+|[\s\uFEFF\xA0]+$/g,Gc=/^(?:[^#<]*(<[\w\W]+>)[^>]*$|#([\w\-]*)$)/,Hb=/^<(\w+)\s*\/?>(?:<\/\1>|)$/,Hc=/^[\],:{

}\s]*$/,Ic=/(?:^|:|,)(?:\s*\[)+/g,Jc=/\\(?:["\\\/bfnrt]|u[\da-fA-F]{
4
})/g,Kc=/"[^"\\\r\n]*"|true|false|null|-?(?:\d\d*\.|)\d+(?:[eE][\-+]?\d+|)/g,
Lc=/^-ms-/,Mc=/-([\da-z])/gi,Nc=function(b,c){
return(c+"").toUpperCase()
},Ga=function(){
D.addEventListener?(D.removeEventListener("DOMContentLoaded",Ga,!1),f.ready()):"complete"===D.readyState&&(D.detachEvent("onreadystatechange",Ga),f.ready())
},Ib={

};
f.fn=f.prototype={
constructor:f,init:function(b,y,d){
var e,x;
if(!b)return this;
if(b.nodeType)return this.context=this[0]=b,this.length=1,this;
if("string"==typeof b){
"<"===b.charAt(0)&&">"===b.charAt(b.length-1)&&3<=b.length?e=[null,b,null]:e=Gc.exec(b);

if(e&&(e[1]||!y)){
if(e[1])return y=y instanceof f?y[0]:y,x=y&&y.nodeType?y.ownerDocument||y:D,b=f.parseHTML(e[1],x,!0),Hb.test(e[1])&&f.isPlainObject(y)&&this.attr.call(b,y,!0),f.merge(this,b);
if((y=D.getElementById(e[2]))&&y.parentNode){
if(y.id!==e[2])return d.find(b);
this.length=1;
this[0]=y
}return this.context=D,this.selector=b,this
}return!y||y.jquery?(y||d).find(b):this.constructor(y).find(b)
}return f.isFunction(b)?d.ready(b):(b.selector!==c&&(this.selector=b.selector,this.context=b.context),f.makeArray(b,
this))
},selector:"",jquery:"1.8.2",length:0,size:function(){
return this.length
},toArray:function(){
return ba.call(this)
},get:function(b){
return null==b?this.toArray():0>b?this[this.length+b]:this[b]
},pushStack:function(b,c,d){
b=f.merge(this.constructor(),b);
return b.prevObject=this,b.context=this.context,"find"===c?b.selector=this.selector+(this.selector?" ":"")+d:c&&(b.selector=this.selector+"."+c+"("+d+")"),b
},each:function(b,c){
return f.each(this,b,c)
},ready:function(b){
return f.ready.promise().done(b),
this
},eq:function(b){
return b=+b,-1===b?this.slice(b):this.slice(b,b+1)
},first:function(){
return this.eq(0)
},last:function(){
return this.eq(-1)
},slice:function(){
return this.pushStack(ba.apply(this,arguments),"slice",ba.call(arguments).join(","))
},map:function(b){
return this.pushStack(f.map(this,function(c,d){
return b.call(c,d,c)
}))
},end:function(){
return this.prevObject||this.constructor(null)
},push:Fb,sort:[].sort,splice:[].splice
};
f.fn.init.prototype=f.fn;
f.extend=f.fn.extend=function(){
var b,
y,d,e,x,z,r=arguments[0]||{

},g=1,l=arguments.length,j=!1;
"boolean"==typeof r&&(j=r,r=arguments[1]||{

},g=2);
"object"!=typeof r&&!f.isFunction(r)&&(r={

});
for(l===g&&(r=this,--g);
g<l;
g++)if(null!=(b=arguments[g]))for(y in b)d=r[y],e=b[y],r!==e&&(j&&e&&(f.isPlainObject(e)||(x=f.isArray(e)))?(x?(x=!1,z=d&&f.isArray(d)?d:[]):z=d&&f.isPlainObject(d)?d:{

},r[y]=f.extend(j,z,e)):e!==c&&(r[y]=e));
return r
};
f.extend({
noConflict:function(C){
return b.$===f&&(b.$=Cc),C&&b.jQuery===f&&(b.jQuery=Bc),f
},isReady:!1,
readyWait:1,holdReady:function(b){
b?f.readyWait++:f.ready(!0)
},ready:function(b){
if(!(!0===b?--f.readyWait:f.isReady)){
if(!D.body)return setTimeout(f.ready,1);
f.isReady=!0;
!0!==b&&0<--f.readyWait||(Ea.resolveWith(D,[f]),f.fn.trigger&&f(D).trigger("ready").off("ready"))
}
},isFunction:function(b){
return"function"===f.type(b)
},isArray:Array.isArray||function(b){
return"array"===f.type(b)
},isWindow:function(b){
return null!=b&&b==b.window
},isNumeric:function(b){
return!isNaN(parseFloat(b))&&isFinite(b)
},
type:function(b){
return null==b?String(b):Ib[Dc.call(b)]||"object"
},isPlainObject:function(b){
if(!b||"object"!==f.type(b)||b.nodeType||f.isWindow(b))return!1;
try{
if(b.constructor&&!ab.call(b,"constructor")&&!ab.call(b.constructor.prototype,"isPrototypeOf"))return!1
}catch(y){
return!1
}for(var d in b);
return d===c||ab.call(b,d)
},isEmptyObject:function(b){
for(var c in b)return!1;
return!0
},error:function(b){
throw Error(b);

},parseHTML:function(b,c,d){
var e;
return!b||"string"!=typeof b?null:("boolean"==
typeof c&&(d=c,c=0),c=c||D,(e=Hb.exec(b))?[c.createElement(e[1])]:(e=f.buildFragment([b],c,d?null:[]),f.merge([],(e.cacheable?f.clone(e.fragment):e.fragment).childNodes)))
},parseJSON:function(C){
if(!C||"string"!=typeof C)return null;
C=f.trim(C);
if(b.JSON&&b.JSON.parse)return b.JSON.parse(C);
if(Hc.test(C.replace(Jc,"@").replace(Kc,"]").replace(Ic,"")))return(new Function("return "+C))();
f.error("Invalid JSON: "+C)
},parseXML:function(C){
var y,d;
if(!C||"string"!=typeof C)return null;
try{
b.DOMParser?
(d=new DOMParser,y=d.parseFromString(C,"text/xml")):(y=new ActiveXObject("Microsoft.XMLDOM"),y.async="false",y.loadXML(C))
}catch(e){
y=c
}return(!y||!y.documentElement||y.getElementsByTagName("parsererror").length)&&f.error("Invalid XML: "+C),y
},noop:function(){

},globalEval:function(C){
C&&Ec.test(C)&&(b.execScript||function(C){
b.eval.call(b,C)
})(C)
},camelCase:function(b){
return b.replace(Lc,"ms-").replace(Mc,Nc)
},nodeName:function(b,c){
return b.nodeName&&b.nodeName.toLowerCase()===c.toLowerCase()
},
each:function(b,y,d){
var e,x=0,z=b.length,r=z===c||f.isFunction(b);
if(d)if(r)for(e in b){
if(!1===y.apply(b[e],d))break
}else for(;
x<z&&!1!==y.apply(b[x++],d);
);
else if(r)for(e in b){
if(!1===y.call(b[e],e,b[e]))break
}else for(;
x<z&&!1!==y.call(b[x],x,b[x++]);
);
return b
},trim:bb&&!bb.call("\ufeff\u00a0")?function(b){
return null==b?"":bb.call(b)
}:function(b){
return null==b?"":(b+"").replace(Fc,"")
},makeArray:function(b,c){
var d,e=c||[];
return null!=b&&(d=f.type(b),null==b.length||"string"===d||"function"===
d||"regexp"===d||f.isWindow(b)?Fb.call(e,b):f.merge(e,b)),e
},inArray:function(b,c,d){
var f;
if(c){
if(Gb)return Gb.call(c,b,d);
f=c.length;
for(d=d?0>d?Math.max(0,f+d):d:0;
d<f;
d++)if(d in c&&c[d]===b)return d
}return-1
},merge:function(b,d){
var f=d.length,e=b.length,x=0;
if("number"==typeof f)for(;
x<f;
x++)b[e++]=d[x];
else for(;
d[x]!==c;
)b[e++]=d[x++];
return b.length=e,b
},grep:function(b,c,d){
var f,e=[],z=0,r=b.length;
for(d=!!d;
z<r;
z++)f=!!c(b[z],z),d!==f&&e.push(b[z]);
return e
},map:function(b,d,s){
var e,
x,z=[],r=0,g=b.length;
if(b instanceof f||g!==c&&"number"==typeof g&&(0<g&&b[0]&&b[g-1]||0===g||f.isArray(b)))for(;
r<g;
r++)e=d(b[r],r,s),null!=e&&(z[z.length]=e);
else for(x in b)e=d(b[x],x,s),null!=e&&(z[z.length]=e);
return z.concat.apply([],z)
},guid:1,proxy:function(b,d){
var s,e,x;
return"string"==typeof d&&(s=b[d],d=b,b=s),f.isFunction(b)?(e=ba.call(arguments,2),x=function(){
return b.apply(d,e.concat(ba.call(arguments)))
},x.guid=b.guid=b.guid||f.guid++,x):c
},access:function(b,d,s,e,x,z,r){
var g,l=
null==s,j=0,m=b.length;
if(s&&"object"==typeof s){
for(j in s)f.access(b,d,j,s[j],1,z,e);
x=1
}else if(e!==c){
g=r===c&&f.isFunction(e);
l&&(g?(g=d,d=function(b,c,C){
return g.call(f(b),C)
}):(d.call(b,e),d=null));
if(d)for(;
j<m;
j++)d(b[j],s,g?e.call(b[j],j,d(b[j],s)):e,r);
x=1
}return x?b:l?d.call(b):m?d(b[0],s):z
},now:function(){
return(new Date).getTime()
}
});
f.ready.promise=function(c){
if(!Ea)if(Ea=f.Deferred(),"complete"===D.readyState)setTimeout(f.ready,1);
else if(D.addEventListener)D.addEventListener("DOMContentLoaded",
Ga,!1),b.addEventListener("load",f.ready,!1);
else{
D.attachEvent("onreadystatechange",Ga);
b.attachEvent("onload",f.ready);
var d=!1;
try{
d=null==b.frameElement&&D.documentElement
}catch(s){

}d&&d.doScroll&&function x(){
if(!f.isReady){
try{
d.doScroll("left")
}catch(b){
return setTimeout(x,50)
}f.ready()
}
}()
}return Ea.promise(c)
};
f.each("Boolean Number String Function Array Date RegExp Object".split(" "),function(b,c){
Ib["[object "+c+"]"]=c.toLowerCase()
});
Eb=f(D);
var Jb={

};
f.Callbacks=function(b){
var d;
if("string"==
typeof b){
if(!(d=Jb[b])){
d=b;
var s=Jb[d]={

};
d=(f.each(d.split(ga),function(b,c){
s[c]=!0
}),s)
}
}else d=f.extend({

},b);
b=d;
var e,x,z,r,g,l,j=[],m=!b.once&&[],q=function(c){
e=b.memory&&c;
x=!0;
l=r||0;
r=0;
g=j.length;
for(z=!0;
j&&l<g;
l++)if(!1===j[l].apply(c[0],c[1])&&b.stopOnFalse){
e=!1;
break
}z=!1;
j&&(m?m.length&&q(m.shift()):e?j=[]:p.disable())
},p={
add:function(){
if(j){
var c=j.length;
(function yc(c){
f.each(c,function(c,d){
var y=f.type(d);
"function"===y&&(!b.unique||!p.has(d))?j.push(d):d&&d.length&&"string"!==
y&&yc(d)
})
})(arguments);
z?g=j.length:e&&(r=c,q(e))
}return this
},remove:function(){
return j&&f.each(arguments,function(b,c){
for(var C;
-1<(C=f.inArray(c,j,C));
)j.splice(C,1),z&&(C<=g&&g--,C<=l&&l--)
}),this
},has:function(b){
return-1<f.inArray(b,j)
},empty:function(){
return j=[],this
},disable:function(){
return j=m=e=c,this
},disabled:function(){
return!j
},lock:function(){
return m=c,e||p.disable(),this
},locked:function(){
return!m
},fireWith:function(b,c){
return c=c||[],c=[b,c.slice?c.slice():c],j&&(!x||m)&&
(z?m.push(c):q(c)),this
},fire:function(){
return p.fireWith(this,arguments),this
},fired:function(){
return!!x
}
};
return p
};
f.extend({
Deferred:function(b){
var c=[["resolve","done",f.Callbacks("once memory"),"resolved"],["reject","fail",f.Callbacks("once memory"),"rejected"],["notify","progress",f.Callbacks("memory")]],d="pending",e={
state:function(){
return d
},always:function(){
return x.done(arguments).fail(arguments),this
},then:function(){
var b=arguments;
return f.Deferred(function(C){
f.each(c,function(c,
d){
var y=d[0],s=b[c];
x[d[1]](f.isFunction(s)?function(){
var b=s.apply(this,arguments);
b&&f.isFunction(b.promise)?b.promise().done(C.resolve).fail(C.reject).progress(C.notify):C[y+"With"](this===x?C:this,[b])
}:C[y])
});
b=null
}).promise()
},promise:function(b){
return null!=b?f.extend(b,e):e
}
},x={

};
return e.pipe=e.then,f.each(c,function(b,C){
var f=C[2],g=C[3];
e[C[1]]=f.add;
g&&f.add(function(){
d=g
},c[b^1][2].disable,c[2][2].lock);
x[C[0]]=f.fire;
x[C[0]+"With"]=f.fireWith
}),e.promise(x),b&&b.call(x,x),x
},
when:function(b){
var c=0,d=ba.call(arguments),e=d.length,x=1!==e||b&&f.isFunction(b.promise)?e:0,z=1===x?b:f.Deferred(),r=function(b,c,C){
return function(d){
c[b]=this;
C[b]=1<arguments.length?ba.call(arguments):d;
C===g?z.notifyWith(c,C):--x||z.resolveWith(c,C)
}
},g,l,j;
if(1<e){
g=Array(e);
l=Array(e);
for(j=Array(e);
c<e;
c++)d[c]&&f.isFunction(d[c].promise)?d[c].promise().done(r(c,j,d)).fail(z.reject).progress(r(c,l,g)):--x
}return x||z.resolveWith(j,d),z.promise()
}
});
var Oc=f,cb,P,Ha,ha,Ia,Ja,U,ia,Ka,db,
va,Kb,L=D.createElement("div");
L.setAttribute("className","t");
L.innerHTML="  <link/><table></table><a href='/a'>a</a><input type='checkbox'/>";
Ha=L.getElementsByTagName("*");
ha=L.getElementsByTagName("a")[0];
ha.style.cssText="top:1px;
float:left;
opacity:.5";
if(!Ha||!Ha.length)cb={

};
else{
Ia=D.createElement("select");
Ja=Ia.appendChild(D.createElement("option"));
U=L.getElementsByTagName("input")[0];
P={
leadingWhitespace:3===L.firstChild.nodeType,tbody:!L.getElementsByTagName("tbody").length,htmlSerialize:!!L.getElementsByTagName("link").length,
style:/top/.test(ha.getAttribute("style")),hrefNormalized:"/a"===ha.getAttribute("href"),opacity:/^0.5/.test(ha.style.opacity),cssFloat:!!ha.style.cssFloat,checkOn:"on"===U.value,optSelected:Ja.selected,getSetAttribute:"t"!==L.className,enctype:!!D.createElement("form").enctype,html5Clone:"<:nav></:nav>"!==D.createElement("nav").cloneNode(!0).outerHTML,boxModel:"CSS1Compat"===D.compatMode,submitBubbles:!0,changeBubbles:!0,focusinBubbles:!1,deleteExpando:!0,noCloneEvent:!0,inlineBlockNeedsLayout:!1,
shrinkWrapBlocks:!1,reliableMarginRight:!0,boxSizingReliable:!0,pixelPosition:!1
};
U.checked=!0;
P.noCloneChecked=U.cloneNode(!0).checked;
Ia.disabled=!0;
P.optDisabled=!Ja.disabled;
try{
delete L.test
}catch(Qd){
P.deleteExpando=!1
}!L.addEventListener&&L.attachEvent&&L.fireEvent&&(L.attachEvent("onclick",Kb=function(){
P.noCloneEvent=!1
}),L.cloneNode(!0).fireEvent("onclick"),L.detachEvent("onclick",Kb));
U=D.createElement("input");
U.value="t";
U.setAttribute("type","radio");
P.radioValue="t"===U.value;
U.setAttribute("checked",
"checked");
U.setAttribute("name","t");
L.appendChild(U);
ia=D.createDocumentFragment();
ia.appendChild(L.lastChild);
P.checkClone=ia.cloneNode(!0).cloneNode(!0).lastChild.checked;
P.appendChecked=U.checked;
ia.removeChild(U);
ia.appendChild(L);
if(L.attachEvent)for(db in{
submit:!0,change:!0,focusin:!0
})Ka="on"+db,(va=Ka in L)||(L.setAttribute(Ka,"return;
"),va="function"==typeof L[Ka]),P[db+"Bubbles"]=va;
cb=(f(function(){
var c,d,f,e,x=D.getElementsByTagName("body")[0];
x&&(c=D.createElement("div"),c.style.cssText=
"visibility:hidden;
border:0;
width:0;
height:0;
position:static;
top:0;
margin-top:1px",x.insertBefore(c,x.firstChild),d=D.createElement("div"),c.appendChild(d),d.innerHTML="<table><tr><td></td><td>t</td></tr></table>",f=d.getElementsByTagName("td"),f[0].style.cssText="padding:0;
margin:0;
border:0;
display:none",va=0===f[0].offsetHeight,f[0].style.display="",f[1].style.display="none",P.reliableHiddenOffsets=va&&0===f[0].offsetHeight,d.innerHTML="",d.style.cssText="box-sizing:border-box;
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
P.boxSizing=4===d.offsetWidth,P.doesNotIncludeMarginInBodyOffset=1!==x.offsetTop,b.getComputedStyle&&(P.pixelPosition="1%"!==(b.getComputedStyle(d,null)||{

}).top,P.boxSizingReliable="4px"===(b.getComputedStyle(d,null)||{
width:"4px"
}).width,e=D.createElement("div"),e.style.cssText=d.style.cssText="padding:0;
margin:0;
border:0;
display:block;
overflow:hidden;
",e.style.marginRight=e.style.width="0",d.style.width="1px",d.appendChild(e),P.reliableMarginRight=!parseFloat((b.getComputedStyle(e,null)||{

}).marginRight)),
"undefined"!=typeof d.style.zoom&&(d.innerHTML="",d.style.cssText="padding:0;
margin:0;
border:0;
display:block;
overflow:hidden;
width:1px;
padding:1px;
display:inline;
zoom:1",P.inlineBlockNeedsLayout=3===d.offsetWidth,d.style.display="block",d.style.overflow="visible",d.innerHTML="<div></div>",d.firstChild.style.width="5px",P.shrinkWrapBlocks=3!==d.offsetWidth,c.style.zoom=1),x.removeChild(c))
}),ia.removeChild(L),Ha=ha=Ia=Ja=U=ia=L=null,P)
}Oc.support=cb;
var uc=/(?:\{
[\s\S]*\
}|\[[\s\S]*\])$/,tc=/([A-Z])/g;

f.extend({
cache:{

},deletedIds:[],uuid:0,expando:"jQuery"+(f.fn.jquery+Math.random()).replace(/\D/g,""),noData:{
embed:!0,object:"clsid:D27CDB6E-AE6D-11cf-96B8-444553540000",applet:!0
},hasData:function(b){
return b=b.nodeType?f.cache[b[f.expando]]:b[f.expando],!!b&&!e(b)
},data:function(b,d,e,u){
if(f.acceptData(b)){
var x,z,r=f.expando,g="string"==typeof d,l=b.nodeType,j=l?f.cache:b,m=l?b[r]:b[r]&&r;
if(m&&j[m]&&(u||j[m].data)||!(g&&e===c)){
m||(l?b[r]=m=f.deletedIds.pop()||f.guid++:m=r);
j[m]||(j[m]={

},
l||(j[m].toJSON=f.noop));
if("object"==typeof d||"function"==typeof d)u?j[m]=f.extend(j[m],d):j[m].data=f.extend(j[m].data,d);
return x=j[m],u||(x.data||(x.data={

}),x=x.data),e!==c&&(x[f.camelCase(d)]=e),g?(z=x[d],null==z&&(z=x[f.camelCase(d)])):z=x,z
}
}
},removeData:function(b,c,d){
if(f.acceptData(b)){
var u,x,g,r=b.nodeType,l=r?f.cache:b,j=r?b[f.expando]:f.expando;
if(l[j]){
if(c&&(u=d?l[j]:l[j].data)){
f.isArray(c)||(c in u?c=[c]:(c=f.camelCase(c),c in u?c=[c]:c=c.split(" ")));
x=0;
for(g=c.length;
x<g;
x++)delete u[c[x]];

if(!(d?e:f.isEmptyObject)(u))return
}if(d||!(delete l[j].data,!e(l[j])))r?f.cleanData([b],!0):f.support.deleteExpando||l!=l.window?delete l[j]:l[j]=null
}
}
},_data:function(b,c,d){
return f.data(b,c,d,!0)
},acceptData:function(b){
var c=b.nodeName&&f.noData[b.nodeName.toLowerCase()];
return!c||!0!==c&&b.getAttribute("classid")===c
}
});
f.fn.extend({
data:function(b,y){
var e,u,x,g,r,l=this[0],j=0,m=null;
if(b===c){
if(this.length&&(m=f.data(l),1===l.nodeType&&!f._data(l,"parsedAttrs"))){
x=l.attributes;
for(r=x.length;
j<
r;
j++)g=x[j].name,g.indexOf("data-")||(g=f.camelCase(g.substring(5)),d(l,g,m[g]));
f._data(l,"parsedAttrs",!0)
}return m
}return"object"==typeof b?this.each(function(){
f.data(this,b)
}):(e=b.split(".",2),e[1]=e[1]?"."+e[1]:"",u=e[1]+"!",f.access(this,function(y){
if(y===c)return m=this.triggerHandler("getData"+u,[e[0]]),m===c&&l&&(m=f.data(l,b),m=d(l,b,m)),m===c&&e[1]?this.data(e[0]):m;
e[1]=y;
this.each(function(){
var c=f(this);
c.triggerHandler("setData"+u,e);
f.data(this,b,y);
c.triggerHandler("changeData"+
u,e)
})
},null,y,1<arguments.length,null,!1))
},removeData:function(b){
return this.each(function(){
f.removeData(this,b)
})
}
});
f.extend({
queue:function(b,c,d){
var e;
if(b)return c=(c||"fx")+"queue",e=f._data(b,c),d&&(!e||f.isArray(d)?e=f._data(b,c,f.makeArray(d)):e.push(d)),e||[]
},dequeue:function(b,c){
c=c||"fx";
var d=f.queue(b,c),e=d.length,x=d.shift(),g=f._queueHooks(b,c),r=function(){
f.dequeue(b,c)
};
"inprogress"===x&&(x=d.shift(),e--);
x&&("fx"===c&&d.unshift("inprogress"),delete g.stop,x.call(b,r,g));

!e&&g&&g.empty.fire()
},_queueHooks:function(b,c){
var d=c+"queueHooks";
return f._data(b,d)||f._data(b,d,{
empty:f.Callbacks("once memory").add(function(){
f.removeData(b,c+"queue",!0);
f.removeData(b,d,!0)
})
})
}
});
f.fn.extend({
queue:function(b,d){
var e=2;
return"string"!=typeof b&&(d=b,b="fx",e--),arguments.length<e?f.queue(this[0],b):d===c?this:this.each(function(){
var c=f.queue(this,b,d);
f._queueHooks(this,b);
"fx"===b&&"inprogress"!==c[0]&&f.dequeue(this,b)
})
},dequeue:function(b){
return this.each(function(){
f.dequeue(this,
b)
})
},delay:function(b,c){
return b=f.fx?f.fx.speeds[b]||b:b,c=c||"fx",this.queue(c,function(c,d){
var y=setTimeout(c,b);
d.stop=function(){
clearTimeout(y)
}
})
},clearQueue:function(b){
return this.queue(b||"fx",[])
},promise:function(b,d){
var e,u=1,x=f.Deferred(),g=this,r=this.length,l=function(){
--u||x.resolveWith(g,[g])
};
"string"!=typeof b&&(d=b,b=c);
for(b=b||"fx";
r--;
)(e=f._data(g[r],b+"queueHooks"))&&e.empty&&(u++,e.empty.add(l));
return l(),x.promise(d)
}
});
var ca,Lb,Mb,Nb=/[\t\r\n]/g,Pc=/\r/g,Qc=/^(?:button|input)$/i,
Rc=/^(?:button|input|object|select|textarea)$/i,Sc=/^a(?:rea|)$/i,Ob=/^(?:autofocus|autoplay|async|checked|controls|defer|disabled|hidden|loop|multiple|open|readonly|required|scoped|selected)$/i,Pb=f.support.getSetAttribute;
f.fn.extend({
attr:function(b,c){
return f.access(this,f.attr,b,c,1<arguments.length)
},removeAttr:function(b){
return this.each(function(){
f.removeAttr(this,b)
})
},prop:function(b,c){
return f.access(this,f.prop,b,c,1<arguments.length)
},removeProp:function(b){
return b=f.propFix[b]||
b,this.each(function(){
try{
this[b]=c,delete this[b]
}catch(d){

}
})
},addClass:function(b){
var c,d,e,x,g,r,l;
if(f.isFunction(b))return this.each(function(c){
f(this).addClass(b.call(this,c,this.className))
});
if(b&&"string"==typeof b){
c=b.split(ga);
d=0;
for(e=this.length;
d<e;
d++)if(x=this[d],1===x.nodeType)if(!x.className&&1===c.length)x.className=b;
else{
g=" "+x.className+" ";
r=0;
for(l=c.length;
r<l;
r++)0>g.indexOf(" "+c[r]+" ")&&(g+=c[r]+" ");
x.className=f.trim(g)
}
}return this
},removeClass:function(b){
var d,
e,u,x,g,r,l;
if(f.isFunction(b))return this.each(function(c){
f(this).removeClass(b.call(this,c,this.className))
});
if(b&&"string"==typeof b||b===c){
d=(b||"").split(ga);
r=0;
for(l=this.length;
r<l;
r++)if(u=this[r],1===u.nodeType&&u.className){
e=(" "+u.className+" ").replace(Nb," ");
x=0;
for(g=d.length;
x<g;
x++)for(;
0<=e.indexOf(" "+d[x]+" ");
)e=e.replace(" "+d[x]+" "," ");
u.className=b?f.trim(e):""
}
}return this
},toggleClass:function(b,c){
var d=typeof b,e="boolean"==typeof c;
return f.isFunction(b)?this.each(function(d){
f(this).toggleClass(b.call(this,
d,this.className,c),c)
}):this.each(function(){
if("string"===d)for(var x,g=0,r=f(this),l=c,j=b.split(ga);
x=j[g++];
)l=e?l:!r.hasClass(x),r[l?"addClass":"removeClass"](x);
else if("undefined"===d||"boolean"===d)this.className&&f._data(this,"__className__",this.className),this.className=this.className||!1===b?"":f._data(this,"__className__")||""
})
},hasClass:function(b){
b=" "+b+" ";
for(var c=0,d=this.length;
c<d;
c++)if(1===this[c].nodeType&&0<=(" "+this[c].className+" ").replace(Nb," ").indexOf(b))return!0;

return!1
},val:function(b){
var d,e,u,x=this[0];
if(arguments.length)return u=f.isFunction(b),this.each(function(e){
var s,x=f(this);
if(1===this.nodeType&&(u?s=b.call(this,e,x.val()):s=b,null==s?s="":"number"==typeof s?s+="":f.isArray(s)&&(s=f.map(s,function(b){
return null==b?"":b+""
})),d=f.valHooks[this.type]||f.valHooks[this.nodeName.toLowerCase()],!d||!("set"in d)||d.set(this,s,"value")===c))this.value=s
});
if(x)return d=f.valHooks[x.type]||f.valHooks[x.nodeName.toLowerCase()],d&&"get"in d&&(e=d.get(x,
"value"))!==c?e:(e=x.value,"string"==typeof e?e.replace(Pc,""):null==e?"":e)
}
});
f.extend({
valHooks:{
option:{
get:function(b){
var c=b.attributes.value;
return!c||c.specified?b.value:b.text
}
},select:{
get:function(b){
var c,d,e=b.selectedIndex,x=[],g=b.options,r="select-one"===b.type;
if(0>e)return null;
b=r?e:0;
for(d=r?e+1:g.length;
b<d;
b++)if(c=g[b],c.selected&&(f.support.optDisabled?!c.disabled:null===c.getAttribute("disabled"))&&(!c.parentNode.disabled||!f.nodeName(c.parentNode,"optgroup"))){
c=f(c).val();

if(r)return c;
x.push(c)
}return r&&!x.length&&g.length?f(g[e]).val():x
},set:function(b,c){
var d=f.makeArray(c);
return f(b).find("option").each(function(){
this.selected=0<=f.inArray(f(this).val(),d)
}),d.length||(b.selectedIndex=-1),d
}
}
},attrFn:{

},attr:function(b,d,e,u){
var g,l,r=b.nodeType;
if(b&&!(3===r||8===r||2===r)){
if(u&&f.isFunction(f.fn[d]))return f(b)[d](e);
if("undefined"==typeof b.getAttribute)return f.prop(b,d,e);
(u=1!==r||!f.isXMLDoc(b))&&(d=d.toLowerCase(),l=f.attrHooks[d]||(Ob.test(d)?Lb:
ca));
if(e!==c){
if(null===e){
f.removeAttr(b,d);
return
}return l&&"set"in l&&u&&(g=l.set(b,e,d))!==c?g:(b.setAttribute(d,e+""),e)
}return l&&"get"in l&&u&&null!==(g=l.get(b,d))?g:(g=b.getAttribute(d),null===g?c:g)
}
},removeAttr:function(b,c){
var d,e,g,l,r=0;
if(c&&1===b.nodeType)for(e=c.split(ga);
r<e.length;
r++)(g=e[r])&&(d=f.propFix[g]||g,l=Ob.test(g),l||f.attr(b,g,""),b.removeAttribute(Pb?g:d),l&&d in b&&(b[d]=!1))
},attrHooks:{
type:{
set:function(b,c){
if(Qc.test(b.nodeName)&&b.parentNode)f.error("type property can't be changed");

else if(!f.support.radioValue&&"radio"===c&&f.nodeName(b,"input")){
var d=b.value;
return b.setAttribute("type",c),d&&(b.value=d),c
}
}
},value:{
get:function(b,c){
return ca&&f.nodeName(b,"button")?ca.get(b,c):c in b?b.value:null
},set:function(b,c,d){
if(ca&&f.nodeName(b,"button"))return ca.set(b,c,d);
b.value=c
}
}
},propFix:{
tabindex:"tabIndex",readonly:"readOnly","for":"htmlFor","class":"className",maxlength:"maxLength",cellspacing:"cellSpacing",cellpadding:"cellPadding",rowspan:"rowSpan",colspan:"colSpan",
usemap:"useMap",frameborder:"frameBorder",contenteditable:"contentEditable"
},prop:function(b,d,e){
var u,g,l,r=b.nodeType;
if(b&&!(3===r||8===r||2===r))return l=1!==r||!f.isXMLDoc(b),l&&(d=f.propFix[d]||d,g=f.propHooks[d]),e!==c?g&&"set"in g&&(u=g.set(b,e,d))!==c?u:b[d]=e:g&&"get"in g&&null!==(u=g.get(b,d))?u:b[d]
},propHooks:{
tabIndex:{
get:function(b){
var d=b.getAttributeNode("tabindex");
return d&&d.specified?parseInt(d.value,10):Rc.test(b.nodeName)||Sc.test(b.nodeName)&&b.href?0:c
}
}
}
});
Lb={
get:function(b,
d){
var e,u=f.prop(b,d);
return!0===u||"boolean"!=typeof u&&(e=b.getAttributeNode(d))&&!1!==e.nodeValue?d.toLowerCase():c
},set:function(b,c,d){
var e;
return!1===c?f.removeAttr(b,d):(e=f.propFix[d]||d,e in b&&(b[e]=!0),b.setAttribute(d,d.toLowerCase())),d
}
};
Pb||(Mb={
name:!0,id:!0,coords:!0
},ca=f.valHooks.button={
get:function(b,d){
var e;
return e=b.getAttributeNode(d),e&&(Mb[d]?""!==e.value:e.specified)?e.value:c
},set:function(b,c,d){
var e=b.getAttributeNode(d);
return e||(e=D.createAttribute(d),b.setAttributeNode(e)),
e.value=c+""
}
},f.each(["width","height"],function(b,c){
f.attrHooks[c]=f.extend(f.attrHooks[c],{
set:function(b,d){
if(""===d)return b.setAttribute(c,"auto"),d
}
})
}),f.attrHooks.contenteditable={
get:ca.get,set:function(b,c,d){
""===c&&(c="false");
ca.set(b,c,d)
}
});
f.support.hrefNormalized||f.each(["href","src","width","height"],function(b,d){
f.attrHooks[d]=f.extend(f.attrHooks[d],{
get:function(b){
b=b.getAttribute(d,2);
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
var eb=/^(?:textarea|input|select)$/i,Qb=/^([^\.]*|)(?:\.(.+)|)$/,Tc=/(?:^|\s)hover(\.\S+|)\b/,Uc=/^key/,Vc=/^(?:mouse|contextmenu)|click/,Rb=/^(?:focusinfocus|focusoutblur)$/,Sb=function(b){
return f.event.special.hover?b:b.replace(Tc,"mouseenter$1 mouseleave$1")
};
f.event={
add:function(b,d,e,u,g){
var l,r,j,m,q,p,E,t,B;
if(!(3===b.nodeType||8===b.nodeType||!d||!e||!(l=f._data(b)))){
e.handler&&(E=e,e=E.handler,g=E.selector);

e.guid||(e.guid=f.guid++);
(j=l.events)||(l.events=j={

});
(r=l.handle)||(l.handle=r=function(b){
return"undefined"!=typeof f&&(!b||f.event.triggered!==b.type)?f.event.dispatch.apply(r.elem,arguments):c
},r.elem=b);
d=f.trim(Sb(d)).split(" ");
for(l=0;
l<d.length;
l++){
m=Qb.exec(d[l])||[];
q=m[1];
p=(m[2]||"").split(".").sort();
B=f.event.special[q]||{

};
q=(g?B.delegateType:B.bindType)||q;
B=f.event.special[q]||{

};
m=f.extend({
type:q,origType:m[1],data:u,handler:e,guid:e.guid,selector:g,needsContext:g&&f.expr.match.needsContext.test(g),
namespace:p.join(".")
},E);
t=j[q];
if(!t&&(t=j[q]=[],t.delegateCount=0,!B.setup||!1===B.setup.call(b,u,p,r)))b.addEventListener?b.addEventListener(q,r,!1):b.attachEvent&&b.attachEvent("on"+q,r);
B.add&&(B.add.call(b,m),m.handler.guid||(m.handler.guid=e.guid));
g?t.splice(t.delegateCount++,0,m):t.push(m);
f.event.global[q]=!0
}b=null
}
},global:{

},remove:function(b,c,d,e,g){
var l,r,j,m,q,p,E,t,B,n,v=f.hasData(b)&&f._data(b);
if(v&&(E=v.events)){
c=f.trim(Sb(c||"")).split(" ");
for(l=0;
l<c.length;
l++)if(r=Qb.exec(c[l])||
[],j=m=r[1],r=r[2],j){
t=f.event.special[j]||{

};
j=(e?t.delegateType:t.bindType)||j;
B=E[j]||[];
q=B.length;
r=r?RegExp("(^|\\.)"+r.split(".").sort().join("\\.(?:.*\\.|)")+"(\\.|$)"):null;
for(p=0;
p<B.length;
p++)n=B[p],(g||m===n.origType)&&(!d||d.guid===n.guid)&&(!r||r.test(n.namespace))&&(!e||e===n.selector||"**"===e&&n.selector)&&(B.splice(p--,1),n.selector&&B.delegateCount--,t.remove&&t.remove.call(b,n));
0===B.length&&q!==B.length&&((!t.teardown||!1===t.teardown.call(b,r,v.handle))&&f.removeEvent(b,
j,v.handle),delete E[j])
}else for(j in E)f.event.remove(b,j+c[l],d,e,!0);
f.isEmptyObject(E)&&(delete v.handle,f.removeData(b,"events",!0))
}
},customEvent:{
getData:!0,setData:!0,changeData:!0
},trigger:function(d,e,s,u){
if(!s||3!==s.nodeType&&8!==s.nodeType){
var g,l,r,j,m,q,p,E=d.type||d;
j=[];
if(!Rb.test(E+f.event.triggered)&&(0<=E.indexOf("!")&&(E=E.slice(0,-1),g=!0),0<=E.indexOf(".")&&(j=E.split("."),E=j.shift(),j.sort()),s&&!f.event.customEvent[E]||f.event.global[E]))if(d="object"==typeof d?d[f.expando]?
d:new f.Event(E,d):new f.Event(E),d.type=E,d.isTrigger=!0,d.exclusive=g,d.namespace=j.join("."),d.namespace_re=d.namespace?RegExp("(^|\\.)"+j.join("\\.(?:.*\\.|)")+"(\\.|$)"):null,j=0>E.indexOf(":")?"on"+E:"",s){
if(d.result=c,d.target||(d.target=s),e=null!=e?f.makeArray(e):[],e.unshift(d),m=f.event.special[E]||{

},!(m.trigger&&!1===m.trigger.apply(s,e))){
p=[[s,m.bindType||E]];
if(!u&&!m.noBubble&&!f.isWindow(s)){
l=m.delegateType||E;
g=Rb.test(l+E)?s:s.parentNode;
for(r=s;
g;
g=g.parentNode)p.push([g,l]),
r=g;
r===(s.ownerDocument||D)&&p.push([r.defaultView||r.parentWindow||b,l])
}for(l=0;
l<p.length&&!d.isPropagationStopped();
l++)g=p[l][0],d.type=p[l][1],(q=(f._data(g,"events")||{

})[d.type]&&f._data(g,"handle"))&&q.apply(g,e),(q=j&&g[j])&&f.acceptData(g)&&q.apply&&!1===q.apply(g,e)&&d.preventDefault();
return d.type=E,!u&&!d.isDefaultPrevented()&&(!m._default||!1===m._default.apply(s.ownerDocument,e))&&("click"!==E||!f.nodeName(s,"a"))&&f.acceptData(s)&&j&&s[E]&&("focus"!==E&&"blur"!==E||0!==d.target.offsetWidth)&&
!f.isWindow(s)&&(r=s[j],r&&(s[j]=null),f.event.triggered=E,s[E](),f.event.triggered=c,r&&(s[j]=r)),d.result
}
}else for(l in s=f.cache,s)s[l].events&&s[l].events[E]&&f.event.trigger(d,e,s[l].handle.elem,!0)
}
},dispatch:function(d){
d=f.event.fix(d||b.event);
var e,s,u,g,l,r,j=(f._data(this,"events")||{

})[d.type]||[],m=j.delegateCount,q=ba.call(arguments),p=!d.exclusive&&!d.namespace,E=f.event.special[d.type]||{

},t=[];
q[0]=d;
d.delegateTarget=this;
if(!(E.preDispatch&&!1===E.preDispatch.call(this,d))){
if(m&&
(!d.button||"click"!==d.type))for(s=d.target;
s!=this;
s=s.parentNode||this)if(!0!==s.disabled||"click"!==d.type){
g={

};
l=[];
for(e=0;
e<m;
e++)u=j[e],r=u.selector,g[r]===c&&(g[r]=u.needsContext?0<=f(r,this).index(s):f.find(r,this,null,[s]).length),g[r]&&l.push(u);
l.length&&t.push({
elem:s,matches:l
})
}j.length>m&&t.push({
elem:this,matches:j.slice(m)
});
for(e=0;
e<t.length&&!d.isPropagationStopped();
e++){
g=t[e];
d.currentTarget=g.elem;
for(s=0;
s<g.matches.length&&!d.isImmediatePropagationStopped();
s++)if(u=g.matches[s],
p||!d.namespace&&!u.namespace||d.namespace_re&&d.namespace_re.test(u.namespace))d.data=u.data,d.handleObj=u,u=((f.event.special[u.origType]||{

}).handle||u.handler).apply(g.elem,q),u!==c&&(d.result=u,!1===u&&(d.preventDefault(),d.stopPropagation()))
}return E.postDispatch&&E.postDispatch.call(this,d),d.result
}
},props:"attrChange attrName relatedNode srcElement altKey bubbles cancelable ctrlKey currentTarget eventPhase metaKey relatedTarget shiftKey target timeStamp view which".split(" "),fixHooks:{

},
keyHooks:{
props:["char","charCode","key","keyCode"],filter:function(b,c){
return null==b.which&&(b.which=null!=c.charCode?c.charCode:c.keyCode),b
}
},mouseHooks:{
props:"button buttons clientX clientY fromElement offsetX offsetY pageX pageY screenX screenY toElement".split(" "),filter:function(b,d){
var e,f,g,l=d.button,r=d.fromElement;
return null==b.pageX&&null!=d.clientX&&(e=b.target.ownerDocument||D,f=e.documentElement,g=e.body,b.pageX=d.clientX+(f&&f.scrollLeft||g&&g.scrollLeft||0)-(f&&f.clientLeft||
g&&g.clientLeft||0),b.pageY=d.clientY+(f&&f.scrollTop||g&&g.scrollTop||0)-(f&&f.clientTop||g&&g.clientTop||0)),!b.relatedTarget&&r&&(b.relatedTarget=r===b.target?d.toElement:r),!b.which&&l!==c&&(b.which=l&1?1:l&2?3:l&4?2:0),b
}
},fix:function(b){
if(b[f.expando])return b;
var c,d,e=b,g=f.event.fixHooks[b.type]||{

},l=g.props?this.props.concat(g.props):this.props;
b=f.Event(e);
for(c=l.length;
c;
)d=l[--c],b[d]=e[d];
return b.target||(b.target=e.srcElement||D),3===b.target.nodeType&&(b.target=b.target.parentNode),
b.metaKey=!!b.metaKey,g.filter?g.filter(b,e):b
},special:{
load:{
noBubble:!0
},focus:{
delegateType:"focusin"
},blur:{
delegateType:"focusout"
},beforeunload:{
setup:function(b,c,d){
f.isWindow(this)&&(this.onbeforeunload=d)
},teardown:function(b,c){
this.onbeforeunload===c&&(this.onbeforeunload=null)
}
}
},simulate:function(b,c,d,e){
b=f.extend(new f.Event,d,{
type:b,isSimulated:!0,originalEvent:{

}
});
e?f.event.trigger(b,null,c):f.event.dispatch.call(c,b);
b.isDefaultPrevented()&&d.preventDefault()
}
};
f.event.handle=
f.event.dispatch;
f.removeEvent=D.removeEventListener?function(b,c,d){
b.removeEventListener&&b.removeEventListener(c,d,!1)
}:function(b,c,d){
c="on"+c;
b.detachEvent&&("undefined"==typeof b[c]&&(b[c]=null),b.detachEvent(c,d))
};
f.Event=function(b,c){
if(this instanceof f.Event)b&&b.type?(this.originalEvent=b,this.type=b.type,this.isDefaultPrevented=b.defaultPrevented||!1===b.returnValue||b.getPreventDefault&&b.getPreventDefault()?j:g):this.type=b,c&&f.extend(this,c),this.timeStamp=b&&b.timeStamp||f.now(),
this[f.expando]=!0;
else return new f.Event(b,c)
};
f.Event.prototype={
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
},isDefaultPrevented:g,isPropagationStopped:g,isImmediatePropagationStopped:g
};

f.each({
mouseenter:"mouseover",mouseleave:"mouseout"
},function(b,c){
f.event.special[b]={
delegateType:c,bindType:c,handle:function(b){
var d,C=b.relatedTarget,e=b.handleObj;
if(!C||C!==this&&!f.contains(this,C))b.type=e.origType,d=e.handler.apply(this,arguments),b.type=c;
return d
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
if(eb.test(this.nodeName)){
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
eb.test(b.nodeName)&&!f._data(b,"_change_attached")&&(f.event.add(b,"change._change",function(b){
this.parentNode&&!b.isSimulated&&!b.isTrigger&&
f.event.simulate("change",this.parentNode,b,!0)
}),f._data(b,"_change_attached",!0))
})
},handle:function(b){
var c=b.target;
if(this!==c||b.isSimulated||b.isTrigger||"radio"!==c.type&&"checkbox"!==c.type)return b.handleObj.handler.apply(this,arguments)
},teardown:function(){
return f.event.remove(this,"._change"),!eb.test(this.nodeName)
}
});
f.support.focusinBubbles||f.each({
focus:"focusin",blur:"focusout"
},function(b,c){
var d=0,e=function(b){
f.event.simulate(c,b.target,f.event.fix(b),!0)
};
f.event.special[c]=
{
setup:function(){
0===d++&&D.addEventListener(b,e,!0)
},teardown:function(){
0===--d&&D.removeEventListener(b,e,!0)
}
}
});
f.fn.extend({
on:function(b,d,e,l,j){
var z,r;
if("object"==typeof b){
"string"!=typeof d&&(e=e||d,d=c);
for(r in b)this.on(r,d,e,b[r],j);
return this
}null==e&&null==l?(l=d,e=d=c):null==l&&("string"==typeof d?(l=e,e=c):(l=e,e=d,d=c));
if(!1===l)l=g;
else if(!l)return this;
return 1===j&&(z=l,l=function(b){
return f().off(b),z.apply(this,arguments)
},l.guid=z.guid||(z.guid=f.guid++)),this.each(function(){
f.event.add(this,
b,l,e,d)
})
},one:function(b,c,d,e){
return this.on(b,c,d,e,1)
},off:function(b,d,e){
var l,j;
if(b&&b.preventDefault&&b.handleObj)return l=b.handleObj,f(b.delegateTarget).off(l.namespace?l.origType+"."+l.namespace:l.origType,l.selector,l.handler),this;
if("object"==typeof b){
for(j in b)this.off(j,d,b[j]);
return this
}if(!1===d||"function"==typeof d)e=d,d=c;
return!1===e&&(e=g),this.each(function(){
f.event.remove(this,b,e,d)
})
},bind:function(b,c,d){
return this.on(b,null,c,d)
},unbind:function(b,c){
return this.off(b,
null,c)
},live:function(b,c,d){
return f(this.context).on(b,this.selector,c,d),this
},die:function(b,c){
return f(this.context).off(b,this.selector||"**",c),this
},delegate:function(b,c,d,e){
return this.on(c,b,d,e)
},undelegate:function(b,c,d){
return 1===arguments.length?this.off(b,"**"):this.off(c,b||"**",d)
},trigger:function(b,c){
return this.each(function(){
f.event.trigger(b,c,this)
})
},triggerHandler:function(b,c){
if(this[0])return f.event.trigger(b,c,this[0],!0)
},toggle:function(b){
var c=arguments,d=
b.guid||f.guid++,e=0,g=function(d){
var s=(f._data(this,"lastToggle"+b.guid)||0)%e;
return f._data(this,"lastToggle"+b.guid,s+1),d.preventDefault(),c[s].apply(this,arguments)||!1
};
for(g.guid=d;
e<c.length;
)c[e++].guid=d;
return this.click(g)
},hover:function(b,c){
return this.mouseenter(b).mouseleave(c||b)
}
});
f.each("blur focus focusin focusout load resize scroll unload click dblclick mousedown mouseup mousemove mouseover mouseout mouseenter mouseleave change select submit keydown keypress keyup error contextmenu".split(" "),
function(b,c){
f.fn[c]=function(b,d){
return null==d&&(d=b,b=null),0<arguments.length?this.on(c,null,b,d):this.trigger(c)
};
Uc.test(c)&&(f.event.fixHooks[c]=f.event.keyHooks);
Vc.test(c)&&(f.event.fixHooks[c]=f.event.mouseHooks)
});
var Wc=b,F=function(b,c,d,e){
d=d||[];
c=c||Y;
var f,g,l,j,m=c.nodeType;
if(!b||"string"!=typeof b)return d;
if(1!==m&&9!==m)return[];
l=La(c);
if(!l&&!e&&(f=Xc.exec(b)))if(j=f[1])if(9===m){
g=c.getElementById(j);
if(!g||!g.parentNode)return d;
if(g.id===j)return d.push(g),d
}else{
if(c.ownerDocument&&
(g=c.ownerDocument.getElementById(j))&&Tb(c,g)&&g.id===j)return d.push(g),d
}else{
if(f[2])return pa.apply(d,qa.call(c.getElementsByTagName(b),0)),d;
if((j=f[3])&&Ub&&c.getElementsByClassName)return pa.apply(d,qa.call(c.getElementsByClassName(j),0)),d
}return fb(b.replace(Ma,"$1"),c,d,e,l)
},wa=function(b){
return function(c){
return"input"===c.nodeName.toLowerCase()&&c.type===b
}
},Vb=function(b){
return function(c){
var d=c.nodeName.toLowerCase();
return("input"===d||"button"===d)&&c.type===b
}
},ja=function(b){
return Z(function(c){
return c=
+c,Z(function(d,e){
for(var f,g=b([],d.length,c),l=g.length;
l--;
)d[f=g[l]]&&(d[f]=!(e[f]=d[f]))
})
})
},Na=function(b,c,d){
if(b===c)return d;
for(b=b.nextSibling;
b;
){
if(b===c)return-1;
b=b.nextSibling
}return 1
},Pa=function(b,c){
var d,e,f,g,l,j,m;
if(l=Wb[I][b])return c?0:l.slice(0);
l=b;
j=[];
for(m=M.preFilter;
l;
){
if(!d||(e=Yc.exec(l)))e&&(l=l.slice(e[0].length)),j.push(f=[]);
d=!1;
if(e=Zc.exec(l))f.push(d=new Xb(e.shift())),l=l.slice(d.length),d.type=e[0].replace(Ma," ");
for(g in M.filter)(e=Oa[g].exec(l))&&
(!m[g]||(e=m[g](e,Y,!0)))&&(f.push(d=new Xb(e.shift())),l=l.slice(d.length),d.type=g,d.matches=e);
if(!d)break
}return c?l.length:l?F.error(b):Wb(b,j).slice(0)
},hb=function(b,c,d){
var e=c.dir,f=d&&"parentNode"===c.dir,g=$c++;
return c.first?function(c,d,y){
for(;
c=c[e];
)if(f||1===c.nodeType)return b(c,d,y)
}:function(c,d,y){
if(y)for(;
c=c[e];
){
if((f||1===c.nodeType)&&b(c,d,y))return c
}else for(var l,s=xa+" "+g+" ",j=s+gb;
c=c[e];
)if(f||1===c.nodeType){
if((l=c[I])===j)return c.sizset;
if("string"==typeof l&&
0===l.indexOf(s)){
if(c.sizset)return c
}else{
c[I]=j;
if(b(c,d,y))return c.sizset=!0,c;
c.sizset=!1
}
}
}
},ib=function(b){
return 1<b.length?function(c,d,e){
for(var f=b.length;
f--;
)if(!b[f](c,d,e))return!1;
return!0
}:b[0]
},Qa=function(b,c,d,e,f){
for(var g,l=[],j=0,m=b.length,q=null!=c;
j<m;
j++)if(g=b[j])if(!d||d(g,e,f))l.push(g),q&&c.push(j);
return l
},jb=function(b,c,d,e,f,g){
return e&&!e[I]&&(e=jb(e)),f&&!f[I]&&(f=jb(f,g)),Z(function(g,l,j,m){
if(!g||!f){
var z,q,p=[],t=[],B=l.length;
if(!(q=g)){
q=c||"*";
var n=
j.nodeType?[j]:j,v=[];
z=0;
for(var A=n.length;
z<A;
z++)F(q,n[z],v,g);
q=v
}n=b&&(g||!c)?Qa(q,p,b,j,m):q;
v=d?f||(g?b:B||e)?[]:l:n;
d&&d(n,v,j,m);
if(e){
q=Qa(v,t);
e(q,[],j,m);
for(j=q.length;
j--;
)if(z=q[j])v[t[j]]=!(n[t[j]]=z)
}if(g)for(j=b&&v.length;
j--;
){
if(z=v[j])g[p[j]]=!(l[p[j]]=z)
}else v=Qa(v===l?v.splice(B,v.length):v),f?f(null,l,v,m):pa.apply(l,v)
}
})
},kb=function(b){
var c,d,e,f=b.length,g=M.relative[b[0].type];
d=g||M.relative[" "];
for(var l=g?1:0,j=hb(function(b){
return b===c
},d,!0),m=hb(function(b){
return-1<
Yb.call(c,b)
},d,!0),q=[function(b,d,e){
return!g&&(e||d!==Ra)||((c=d).nodeType?j(b,d,e):m(b,d,e))
}];
l<f;
l++)if(d=M.relative[b[l].type])q=[hb(ib(q),d)];
else{
d=M.filter[b[l].type].apply(null,b[l].matches);
if(d[I]){
for(e=++l;
e<f&&!M.relative[b[e].type];
e++);
return jb(1<l&&ib(q),1<l&&b.slice(0,l-1).join("").replace(Ma,"$1"),d,l<e&&kb(b.slice(l,e)),e<f&&kb(b=b.slice(e)),e<f&&b.join(""))
}q.push(d)
}return ib(q)
},fb=function(b,c,d,e,f){
var g,l,j,m,q=Pa(b);
if(!e&&1===q.length){
l=q[0]=q[0].slice(0);
if(2<l.length&&
"ID"===(j=l[0]).type&&9===c.nodeType&&!f&&M.relative[l[1].type]){
c=M.find.ID(j.matches[0].replace(ka,""),c,f)[0];
if(!c)return d;
b=b.slice(l.shift().length)
}for(g=Oa.POS.test(b)?-1:l.length-1;
0<=g;
g--){
j=l[g];
if(M.relative[m=j.type])break;
if(m=M.find[m])if(e=m(j.matches[0].replace(ka,""),lb.test(l[0].type)&&c.parentNode||c,f)){
l.splice(g,1);
b=e.length&&l.join("");
if(!b)return pa.apply(d,qa.call(e,0)),d;
break
}
}
}return mb(b,q)(e,c,f,d,lb.test(b)),d
},Zb=function(){

},gb,nb,M,Sa,La,Tb,mb,ob,ya,Ra,$b=!0,
I=("sizcache"+Math.random()).replace(".",""),Xb=String,Y=Wc.document,X=Y.documentElement,xa=0,$c=0,ad=[].pop,pa=[].push,qa=[].slice,Yb=[].indexOf||function(b){
for(var c=0,d=this.length;
c<d;
c++)if(this[c]===b)return c;
return-1
},Z=function(b,c){
return b[I]=null==c||c,b
},pb=function(){
var b={

},c=[];
return Z(function(d,e){
return c.push(d)>M.cacheLength&&delete b[c.shift()],b[d]=e
},b)
},ac=pb(),Wb=pb(),bc=pb(),cc="\\[[\\x20\\t\\r\\n\\f]*((?:\\\\.|[-\\w]|[^\\x00-\\xa0])+)[\\x20\\t\\r\\n\\f]*(?:([*^$|!~]?=)[\\x20\\t\\r\\n\\f]*(?:(['\"])((?:\\\\.|[^\\\\])*?)\\3|("+
"(?:\\\\.|[-\\w]|[^\\x00-\\xa0])+".replace("w","w#")+")|)|)[\\x20\\t\\r\\n\\f]*\\]",qb=":((?:\\\\.|[-\\w]|[^\\x00-\\xa0])+)(?:\\((?:(['\"])((?:\\\\.|[^\\\\])*?)\\2|([^()[\\]]*|(?:(?:"+cc+")|[^:]|\\\\.)*|.*))\\)|)",Ma=/^[\x20\t\r\n\f]+|((?:^|[^\\])(?:\\.)*)[\x20\t\r\n\f]+$/g,Yc=/^[\x20\t\r\n\f]*,[\x20\t\r\n\f]*/,Zc=/^[\x20\t\r\n\f]*([\x20\t\r\n\f>+~])[\x20\t\r\n\f]*/,bd=RegExp(qb),Xc=/^(?:#([\w\-]+)|(\w+)|\.([\w\-]+))$/,lb=/[\x20\t\r\n\f]*[+~]/,cd=/h\d/i,dd=/input|select|textarea|button/i,ka=/\\(?!\\)/g,
Oa={
ID:/^#((?:\\.|[-\w]|[^\x00-\xa0])+)/,CLASS:/^\.((?:\\.|[-\w]|[^\x00-\xa0])+)/,NAME:/^\[name=['"]?((?:\\.|[-\w]|[^\x00-\xa0])+)['"]?\]/,TAG:RegExp("^("+"(?:\\\\.|[-\\w]|[^\\x00-\\xa0])+".replace("w","w*")+")"),ATTR:RegExp("^"+cc),PSEUDO:RegExp("^"+qb),POS:/:(even|odd|eq|gt|lt|nth|first|last)(?:\([\x20\t\r\n\f]*((?:-\d)?\d*)[\x20\t\r\n\f]*\)|)(?=[^-]|$)/i,CHILD:RegExp("^:(only|nth|first|last)-child(?:\\([\\x20\\t\\r\\n\\f]*(even|odd|(([+-]|)(\\d*)n|)[\\x20\\t\\r\\n\\f]*(?:([+-]|)[\\x20\\t\\r\\n\\f]*(\\d+)|))[\\x20\\t\\r\\n\\f]*\\)|)",
"i"),needsContext:RegExp("^[\\x20\\t\\r\\n\\f]*[>+~]|:(even|odd|eq|gt|lt|nth|first|last)(?:\\([\\x20\\t\\r\\n\\f]*((?:-\\d)?\\d*)[\\x20\\t\\r\\n\\f]*\\)|)(?=[^-]|$)","i")
},da=function(b){
var c=Y.createElement("div");
try{
return b(c)
}catch(d){
return!1
}finally{

}
},ed=da(function(b){
return b.appendChild(Y.createComment("")),!b.getElementsByTagName("*").length
}),fd=da(function(b){
return b.innerHTML="<a href='#'></a>",b.firstChild&&"undefined"!==typeof b.firstChild.getAttribute&&"#"===b.firstChild.getAttribute("href")
}),
gd=da(function(b){
b.innerHTML="<select></select>";
b=typeof b.lastChild.getAttribute("multiple");
return"boolean"!==b&&"string"!==b
}),Ub=da(function(b){
return b.innerHTML="<div class='hidden e'></div><div class='hidden'></div>",!b.getElementsByClassName||!b.getElementsByClassName("e").length?!1:(b.lastChild.className="e",2===b.getElementsByClassName("e").length)
}),hd=da(function(b){
b.id=I+0;
b.innerHTML="<a name='"+I+"'></a><div name='"+I+"'></div>";
X.insertBefore(b,X.firstChild);
var c=Y.getElementsByName&&
Y.getElementsByName(I).length===2+Y.getElementsByName(I+0).length;
return nb=!Y.getElementById(I),X.removeChild(b),c
});
try{
qa.call(X.childNodes,0)[0].nodeType
}catch(Rd){
qa=function(b){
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
Sa=F.getText=function(b){
var c,d="",e=0;
if(c=b.nodeType)if(1===c||9===c||11===c){
if("string"==typeof b.textContent)return b.textContent;
for(b=b.firstChild;
b;
b=
b.nextSibling)d+=Sa(b)
}else{
if(3===c||4===c)return b.nodeValue
}else for(;
c=b[e];
e++)d+=Sa(c);
return d
};
La=F.isXML=function(b){
return(b=b&&(b.ownerDocument||b).documentElement)?"HTML"!==b.nodeName:!1
};
Tb=F.contains=X.contains?function(b,c){
var d=9===b.nodeType?b.documentElement:b,e=c&&c.parentNode;
return b===e||!(!e||!(1===e.nodeType&&d.contains&&d.contains(e)))
}:X.compareDocumentPosition?function(b,c){
return c&&!!(b.compareDocumentPosition(c)&16)
}:function(b,c){
for(;
c=c.parentNode;
)if(c===b)return!0;

return!1
};
F.attr=function(b,c){
var d,e=La(b);
return e||(c=c.toLowerCase()),(d=M.attrHandle[c])?d(b):e||gd?b.getAttribute(c):(d=b.getAttributeNode(c),d?"boolean"==typeof b[c]?b[c]?c:null:d.specified?d.value:null:null)
};
M=F.selectors={
cacheLength:50,createPseudo:Z,match:Oa,attrHandle:fd?{

}:{
href:function(b){
return b.getAttribute("href",2)
},type:function(b){
return b.getAttribute("type")
}
},find:{
ID:nb?function(b,c,d){
if("undefined"!==typeof c.getElementById&&!d)return(b=c.getElementById(b))&&b.parentNode?
[b]:[]
}:function(b,c,d){
if("undefined"!==typeof c.getElementById&&!d)return(c=c.getElementById(b))?c.id===b||"undefined"!==typeof c.getAttributeNode&&c.getAttributeNode("id").value===b?[c]:void 0:[]
},TAG:ed?function(b,c){
if("undefined"!==typeof c.getElementsByTagName)return c.getElementsByTagName(b)
}:function(b,c){
var d=c.getElementsByTagName(b);
if("*"===b){
for(var e,f=[],g=0;
e=d[g];
g++)1===e.nodeType&&f.push(e);
return f
}return d
},NAME:hd&&function(b,c){
if("undefined"!==typeof c.getElementsByName)return c.getElementsByName(name)
},
CLASS:Ub&&function(b,c,d){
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
return b[1]=b[1].replace(ka,""),b[3]=(b[4]||b[5]||"").replace(ka,""),"~="===b[2]&&(b[3]=" "+b[3]+" "),b.slice(0,4)
},CHILD:function(b){
return b[1]=b[1].toLowerCase(),"nth"===b[1]?(b[2]||F.error(b[0]),b[3]=+(b[3]?b[4]+(b[5]||1):
2*("even"===b[2]||"odd"===b[2])),b[4]=+(b[6]+b[7]||"odd"===b[2])):b[2]&&F.error(b[0]),b
},PSEUDO:function(b){
var c,d;
if(Oa.CHILD.test(b[0]))return null;
if(b[3])b[2]=b[3];
else if(c=b[4])bd.test(c)&&(d=Pa(c,!0))&&(d=c.indexOf(")",c.length-d)-c.length)&&(c=c.slice(0,d),b[0]=b[0].slice(0,d)),b[2]=c;
return b.slice(0,3)
}
},filter:{
ID:nb?function(b){
return b=b.replace(ka,""),function(c){
return c.getAttribute("id")===b
}
}:function(b){
return b=b.replace(ka,""),function(c){
return(c="undefined"!==typeof c.getAttributeNode&&
c.getAttributeNode("id"))&&c.value===b
}
},TAG:function(b){
return"*"===b?function(){
return!0
}:(b=b.replace(ka,"").toLowerCase(),function(c){
return c.nodeName&&c.nodeName.toLowerCase()===b
})
},CLASS:function(b){
var c=ac[I][b];
return c||(c=ac(b,RegExp("(^|[\\x20\\t\\r\\n\\f])"+b+"([\\x20\\t\\r\\n\\f]|$)"))),function(b){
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
var c,f;
c=b.parentNode;
if(1===d&&0===e)return!0;
if(c){
f=0;
for(c=c.firstChild;
c&&!(1===c.nodeType&&(f++,b===c));
c=c.nextSibling);

}return f-=e,f===d||0===f%d&&0<=f/d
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
var d,e=M.pseudos[b]||M.setFilters[b.toLowerCase()]||F.error("unsupported pseudo: "+b);
return e[I]?e(c):1<e.length?(d=[b,b,"",c],M.setFilters.hasOwnProperty(b.toLowerCase())?Z(function(b,d){
for(var f,C=e(b,c),g=C.length;
g--;
)f=Yb.call(b,C[g]),b[f]=!(d[f]=C[g])
}):function(b){
return e(b,0,d)
}):e
}
},pseudos:{
not:Z(function(b){
var c=[],d=[],e=mb(b.replace(Ma,"$1"));

return e[I]?Z(function(b,c,d,f){
f=e(b,null,f,[]);
for(var C=b.length;
C--;
)if(d=f[C])b[C]=!(c[C]=d)
}):function(b,f,C){
return c[0]=b,e(c,null,C,d),!d.pop()
}
}),has:Z(function(b){
return function(c){
return 0<F(b,c).length
}
}),contains:Z(function(b){
return function(c){
return-1<(c.textContent||c.innerText||Sa(c)).indexOf(b)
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
return!M.pseudos.empty(b)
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
},radio:wa("radio"),checkbox:wa("checkbox"),
file:wa("file"),password:wa("password"),image:wa("image"),submit:Vb("submit"),reset:Vb("reset"),button:function(b){
var c=b.nodeName.toLowerCase();
return"input"===c&&"button"===b.type||"button"===c
},input:function(b){
return dd.test(b.nodeName)
},focus:function(b){
var c=b.ownerDocument;
return b===c.activeElement&&(!c.hasFocus||c.hasFocus())&&(!!b.type||!!b.href)
},active:function(b){
return b===b.ownerDocument.activeElement
},first:ja(function(){
return[0]
}),last:ja(function(b,c){
return[c-1]
}),eq:ja(function(b,
c,d){
return[0>d?d+c:d]
}),even:ja(function(b,c){
for(var d=0;
d<c;
d+=2)b.push(d);
return b
}),odd:ja(function(b,c){
for(var d=1;
d<c;
d+=2)b.push(d);
return b
}),lt:ja(function(b,c,d){
for(c=0>d?d+c:d;
0<=--c;
)b.push(c);
return b
}),gt:ja(function(b,c,d){
for(d=0>d?d+c:d;
++d<c;
)b.push(d);
return b
})
}
};
ob=X.compareDocumentPosition?function(b,c){
return b===c?(ya=!0,0):(!b.compareDocumentPosition||!c.compareDocumentPosition?b.compareDocumentPosition:b.compareDocumentPosition(c)&4)?-1:1
}:function(b,c){
if(b===c)return ya=
!0,0;
if(b.sourceIndex&&c.sourceIndex)return b.sourceIndex-c.sourceIndex;
var d,e,f=[],g=[];
d=b.parentNode;
e=c.parentNode;
var l=d;
if(d===e)return Na(b,c);
if(!d)return-1;
if(!e)return 1;
for(;
l;
)f.unshift(l),l=l.parentNode;
for(l=e;
l;
)g.unshift(l),l=l.parentNode;
d=f.length;
e=g.length;
for(l=0;
l<d&&l<e;
l++)if(f[l]!==g[l])return Na(f[l],g[l]);
return l===d?Na(b,g[l],-1):Na(f[l],c,1)
};
[0,0].sort(ob);
$b=!ya;
F.uniqueSort=function(b){
var c,d=1;
ya=$b;
b.sort(ob);
if(ya)for(;
c=b[d];
d++)c===b[d-1]&&b.splice(d--,1);

return b
};
F.error=function(b){
throw Error("Syntax error, unrecognized expression: "+b);

};
mb=F.compile=function(b,c){
var d,e=[],f=[],l=bc[I][b];
if(!l){
c||(c=Pa(b));
for(d=c.length;
d--;
)l=kb(c[d]),l[I]?e.push(l):f.push(l);
var g=0<e.length,j=0<f.length,m=function(b,c,d,C,l){
var y,s,q=[],z=0,p="0",t=b&&[],B=null!=l,n=Ra,v=b||j&&M.find.TAG("*",l&&c.parentNode||c),A=xa+=null==n?1:Math.E;
for(B&&(Ra=c!==Y&&c,gb=m.el);
null!=(l=v[p]);
p++){
if(j&&l){
for(y=0;
s=f[y];
y++)if(s(l,c,d)){
C.push(l);
break
}B&&(xa=A,gb=
++m.el)
}g&&((l=!s&&l)&&z--,b&&t.push(l))
}z+=p;
if(g&&p!==z){
for(y=0;
s=e[y];
y++)s(t,q,c,d);
if(b){
if(0<z)for(;
p--;
)!t[p]&&!q[p]&&(q[p]=ad.call(C));
q=Qa(q)
}pa.apply(C,q);
B&&!b&&0<q.length&&1<z+e.length&&F.uniqueSort(C)
}return B&&(xa=A,Ra=n),t
};
d=(m.el=0,g?Z(m):m);
l=bc(b,d)
}return l
};
if(Y.querySelectorAll){
var dc,id=fb,jd=/'|\\/g,kd=/\=[\x20\t\r\n\f]*([^'"\]]*)[\x20\t\r\n\f]*\]/g,aa=[":focus"],Ta=[":active",":focus"],Ua=X.matchesSelector||X.mozMatchesSelector||X.webkitMatchesSelector||X.oMatchesSelector||
X.msMatchesSelector;
da(function(b){
b.innerHTML="<select><option selected=''></option></select>";
b.querySelectorAll("[selected]").length||aa.push("\\[[\\x20\\t\\r\\n\\f]*(?:checked|disabled|ismap|multiple|readonly|selected|value)");
b.querySelectorAll(":checked").length||aa.push(":checked")
});
da(function(b){
b.innerHTML="<p test=''></p>";
b.querySelectorAll("[test^='']").length&&aa.push("[*^$]=[\\x20\\t\\r\\n\\f]*(?:\"\"|'')");
b.innerHTML="<input type='hidden'/>";
b.querySelectorAll(":enabled").length||
aa.push(":enabled",":disabled")
});
aa=RegExp(aa.join("|"));
fb=function(b,c,d,e,f){
if(!e&&!f&&(!aa||!aa.test(b))){
var l,g,j=!0,m=I;
g=c;
l=9===c.nodeType&&b;
if(1===c.nodeType&&"object"!==c.nodeName.toLowerCase()){
l=Pa(b);
(j=c.getAttribute("id"))?m=j.replace(jd,"\\$&"):c.setAttribute("id",m);
m="[id='"+m+"'] ";
for(g=l.length;
g--;
)l[g]=m+l[g].join("");
g=lb.test(b)&&c.parentNode||c;
l=l.join(",")
}if(l)try{
return pa.apply(d,qa.call(g.querySelectorAll(l),0)),d
}catch(q){

}finally{
j||c.removeAttribute("id")
}
}return id(b,
c,d,e,f)
};
Ua&&(da(function(b){
dc=Ua.call(b,"div");
try{
Ua.call(b,"[test!='']:sizzle"),Ta.push("!=",qb)
}catch(c){

}
}),Ta=RegExp(Ta.join("|")),F.matchesSelector=function(b,c){
c=c.replace(kd,"='$1']");
if(!La(b)&&!Ta.test(c)&&(!aa||!aa.test(c)))try{
var d=Ua.call(b,c);
if(d||dc||b.document&&11!==b.document.nodeType)return d
}catch(e){

}return 0<F(c,null,null,[b]).length
})
}M.pseudos.nth=M.pseudos.eq;
M.filters=Zb.prototype=M.pseudos;
M.setFilters=new Zb;
F.attr=f.attr;
f.find=F;
f.expr=F.selectors;
f.expr[":"]=f.expr.pseudos;

f.unique=F.uniqueSort;
f.text=F.getText;
f.isXMLDoc=F.isXML;
f.contains=F.contains;
var ld=/Until$/,md=/^(?:parents|prev(?:Until|All))/,vc=/^.[^:#\[\.,]*$/,ec=f.expr.match.needsContext,nd={
children:!0,contents:!0,next:!0,prev:!0
};
f.fn.extend({
find:function(b){
var c,d,e,l,g,j,m=this;
if("string"!=typeof b)return f(b).filter(function(){
c=0;
for(d=m.length;
c<d;
c++)if(f.contains(m[c],this))return!0
});
j=this.pushStack("","find",b);
c=0;
for(d=this.length;
c<d;
c++)if(e=j.length,f.find(b,this[c],j),0<c)for(l=e;
l<
j.length;
l++)for(g=0;
g<e;
g++)if(j[g]===j[l]){
j.splice(l--,1);
break
}return j
},has:function(b){
var c,d=f(b,this),e=d.length;
return this.filter(function(){
for(c=0;
c<e;
c++)if(f.contains(this,d[c]))return!0
})
},not:function(b){
return this.pushStack(p(this,b,!1),"not",b)
},filter:function(b){
return this.pushStack(p(this,b,!0),"filter",b)
},is:function(b){
return!!b&&("string"==typeof b?ec.test(b)?0<=f(b,this.context).index(this[0]):0<f.filter(b,this).length:0<this.filter(b).length)
},closest:function(b,c){
for(var d,
e=0,l=this.length,g=[],j=ec.test(b)||"string"!=typeof b?f(b,c||this.context):0;
e<l;
e++)for(d=this[e];
d&&d.ownerDocument&&d!==c&&11!==d.nodeType;
){
if(j?-1<j.index(d):f.find.matchesSelector(d,b)){
g.push(d);
break
}d=d.parentNode
}return g=1<g.length?f.unique(g):g,this.pushStack(g,"closest",b)
},index:function(b){
return b?"string"==typeof b?f.inArray(this[0],f(b)):f.inArray(b.jquery?b[0]:b,this):this[0]&&this[0].parentNode?this.prevAll().length:-1
},add:function(b,c){
var d="string"==typeof b?f(b,c):f.makeArray(b&&
b.nodeType?[b]:b),e=f.merge(this.get(),d);
return this.pushStack(n(d[0])||n(e[0])?e:f.unique(e))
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
return A(b,"nextSibling")
},prev:function(b){
return A(b,"previousSibling")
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
var l=f.map(this,c,d);
return ld.test(b)||
(e=d),e&&"string"==typeof e&&(l=f.filter(e,l)),l=1<this.length&&!nd[b]?f.unique(l):l,1<this.length&&md.test(b)&&(l=l.reverse()),this.pushStack(l,b,ba.call(arguments).join(","))
}
});
f.extend({
filter:function(b,c,d){
return d&&(b=":not("+b+")"),1===c.length?f.find.matchesSelector(c[0],b)?[c[0]]:[]:f.find.matches(b,c)
},dir:function(b,d,e){
var l=[];
for(b=b[d];
b&&9!==b.nodeType&&(e===c||1!==b.nodeType||!f(b).is(e));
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
var xb="abbr|article|aside|audio|bdi|canvas|data|datalist|details|figcaption|figure|footer|header|hgroup|mark|meter|nav|output|progress|section|summary|time|video",od=/ jQuery\d+="(?:null|\d+)"/g,rb=/^\s+/,fc=/<(?!area|br|col|embed|hr|img|input|link|meta|param)(([\w:]+)[^>]*)\/>/gi,gc=/<([\w:]+)/,pd=/<tbody/i,qd=/<|&#?\w+;
/,rd=/<(?:script|style|link)/i,sd=/<(?:script|object|embed|option|style)/i,sb=RegExp("<(?:"+xb+")[\\s/>]","i"),yb=/^(?:checkbox|radio)$/,
hc=/checked\s*(?:[^=]|=\s*.checked.)/i,td=/\/(java|ecma)script/i,ud=/^\s*<!(?:\[CDATA\[|\-\-)|[\]\-]{
2
}>\s*$/g,W={
option:[1,"<select multiple='multiple'>","</select>"],legend:[1,"<fieldset>","</fieldset>"],thead:[1,"<table>","</table>"],tr:[2,"<table><tbody>","</tbody></table>"],td:[3,"<table><tbody><tr>","</tr></tbody></table>"],col:[2,"<table><tbody></tbody><colgroup>","</colgroup></table>"],area:[1,"<map>","</map>"],_default:[0,"",""]
},ic=t(D),tb=ic.appendChild(D.createElement("div"));
W.optgroup=
W.option;
W.tbody=W.tfoot=W.colgroup=W.caption=W.thead;
W.th=W.td;
f.support.htmlSerialize||(W._default=[1,"X<div>","</div>"]);
f.fn.extend({
text:function(b){
return f.access(this,function(b){
return b===c?f.text(this):this.empty().append((this[0]&&this[0].ownerDocument||D).createTextNode(b))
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
if(!n(this[0]))return this.domManip(arguments,!1,function(b){
this.parentNode.insertBefore(b,this)
});
if(arguments.length){
var b=f.clean(arguments);
return this.pushStack(f.merge(b,
this),"before",this.selector)
}
},after:function(){
if(!n(this[0]))return this.domManip(arguments,!1,function(b){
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

},e=0,l=this.length;
if(b===c)return 1===d.nodeType?d.innerHTML.replace(od,""):c;
if("string"==typeof b&&!rd.test(b)&&(f.support.htmlSerialize||!sb.test(b))&&(f.support.leadingWhitespace||!rb.test(b))&&
!W[(gc.exec(b)||["",""])[1].toLowerCase()]){
b=b.replace(fc,"<$1></$2>");
try{
for(;
e<l;
e++)d=this[e]||{

},1===d.nodeType&&(f.cleanData(d.getElementsByTagName("*")),d.innerHTML=b);
d=0
}catch(g){

}
}d&&this.empty().append(b)
},null,b,arguments.length)
},replaceWith:function(b){
return n(this[0])?this.length?this.pushStack(f(f.isFunction(b)?b():b),"replaceWith",b):this:f.isFunction(b)?this.each(function(c){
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
var l,g,j,m=0,q=b[0],p=[],t=this.length;
if(!f.support.checkClone&&1<t&&"string"==typeof q&&hc.test(q))return this.each(function(){
f(this).domManip(b,d,e)
});
if(f.isFunction(q))return this.each(function(l){
var g=f(this);
b[0]=q.call(this,l,d?g.html():c);
g.domManip(b,d,e)
});
if(this[0]){
l=f.buildFragment(b,this,p);
j=l.fragment;

g=j.firstChild;
1===j.childNodes.length&&(j=g);
if(g){
d=d&&f.nodeName(g,"tr");
for(l=l.cacheable||t-1;
m<t;
m++)e.call(d&&f.nodeName(this[m],"table")?this[m].getElementsByTagName("tbody")[0]||this[m].appendChild(this[m].ownerDocument.createElement("tbody")):this[m],m===l?j:f.clone(j,!0,!0))
}j=g=null;
p.length&&f.each(p,function(b,c){
c.src?f.ajax?f.ajax({
url:c.src,type:"GET",dataType:"script",async:!1,global:!1,"throws":!0
}):f.error("no ajax"):f.globalEval((c.text||c.textContent||c.innerHTML||"").replace(ud,
""));
c.parentNode&&c.parentNode.removeChild(c)
})
}return this
}
});
f.buildFragment=function(b,d,e){
var l,g,j,m=b[0];
return d=d||D,d=!d.nodeType&&d[0]||d,d=d.ownerDocument||d,1===b.length&&"string"==typeof m&&512>m.length&&d===D&&"<"===m.charAt(0)&&!sd.test(m)&&(f.support.checkClone||!hc.test(m))&&(f.support.html5Clone||!sb.test(m))&&(g=!0,l=f.fragments[m],j=l!==c),l||(l=d.createDocumentFragment(),f.clean(b,d,l,e),g&&(f.fragments[m]=j&&l)),{
fragment:l,cacheable:g
}
};
f.fragments={

};
f.each({
appendTo:"append",
prependTo:"prepend",insertBefore:"before",insertAfter:"after",replaceAll:"replaceWith"
},function(b,c){
f.fn[b]=function(d){
var e,l=0,g=[];
d=f(d);
var j=d.length;
e=1===this.length&&this[0].parentNode;
if((null==e||e&&11===e.nodeType&&1===e.childNodes.length)&&1===j)return d[c](this[0]),this;
for(;
l<j;
l++)e=(0<l?this.clone(!0):this).get(),f(d[l])[c](e),g=g.concat(e);
return this.pushStack(g,b,d.selector)
}
});
f.extend({
clone:function(b,c,d){
var e,g,j,q;
f.support.html5Clone||f.isXMLDoc(b)||!sb.test("<"+b.nodeName+
">")?q=b.cloneNode(!0):(tb.innerHTML=b.outerHTML,tb.removeChild(q=tb.firstChild));
if((!f.support.noCloneEvent||!f.support.noCloneChecked)&&(1===b.nodeType||11===b.nodeType)&&!f.isXMLDoc(b)){
l(b,q);
e=m(b);
g=m(q);
for(j=0;
e[j];
++j)g[j]&&l(e[j],g[j])
}if(c&&(v(b,q),d)){
e=m(b);
g=m(q);
for(j=0;
e[j];
++j)v(e[j],g[j])
}return q
},clean:function(b,c,d,e){
var l,g,j,m,p,B,n,v=c===D&&ic,A=[];
if(!c||"undefined"==typeof c.createDocumentFragment)c=D;
for(l=0;
null!=(j=b[l]);
l++)if("number"==typeof j&&(j+=""),j){
if("string"==
typeof j)if(qd.test(j)){
v=v||t(c);
B=c.createElement("div");
v.appendChild(B);
j=j.replace(fc,"<$1></$2>");
g=(gc.exec(j)||["",""])[1].toLowerCase();
m=W[g]||W._default;
p=m[0];
for(B.innerHTML=m[1]+j+m[2];
p--;
)B=B.lastChild;
if(!f.support.tbody){
p=pd.test(j);
m="table"===g&&!p?B.firstChild&&B.firstChild.childNodes:"<table>"===m[1]&&!p?B.childNodes:[];
for(g=m.length-1;
0<=g;
--g)f.nodeName(m[g],"tbody")&&!m[g].childNodes.length&&m[g].parentNode.removeChild(m[g])
}!f.support.leadingWhitespace&&rb.test(j)&&B.insertBefore(c.createTextNode(rb.exec(j)[0]),
B.firstChild);
j=B.childNodes;
B.parentNode.removeChild(B)
}else j=c.createTextNode(j);
j.nodeType?A.push(j):f.merge(A,j)
}B&&(j=B=v=null);
if(!f.support.appendChecked)for(l=0;
null!=(j=A[l]);
l++)f.nodeName(j,"input")?q(j):"undefined"!=typeof j.getElementsByTagName&&f.grep(j.getElementsByTagName("input"),q);
if(d){
b=function(b){
if(!b.type||td.test(b.type))return e?e.push(b.parentNode?b.parentNode.removeChild(b):b):d.appendChild(b)
};
for(l=0;
null!=(j=A[l]);
l++)if(!f.nodeName(j,"script")||!b(j))d.appendChild(j),
"undefined"!=typeof j.getElementsByTagName&&(n=f.grep(f.merge([],j.getElementsByTagName("script")),b),A.splice.apply(A,[l+1,0].concat(n)),l+=n.length)
}return A
},cleanData:function(b,c){
for(var d,e,l,g,j=0,m=f.expando,q=f.cache,p=f.support.deleteExpando,t=f.event.special;
null!=(l=b[j]);
j++)if(c||f.acceptData(l))if(d=(e=l[m])&&q[e]){
if(d.events)for(g in d.events)t[g]?f.event.remove(l,g):f.removeEvent(l,g,d.handle);
q[e]&&(delete q[e],p?delete l[m]:l.removeAttribute?l.removeAttribute(m):l[m]=null,f.deletedIds.push(e))
}
}
});

var Va,ea;
f.uaMatch=function(b){
b=b.toLowerCase();
b=/(chrome)[ \/]([\w.]+)/.exec(b)||/(webkit)[ \/]([\w.]+)/.exec(b)||/(opera)(?:.*version|)[ \/]([\w.]+)/.exec(b)||/(msie) ([\w.]+)/.exec(b)||0>b.indexOf("compatible")&&/(mozilla)(?:.*? rv:([\w.]+)|)/.exec(b)||[];
return{
browser:b[1]||"",version:b[2]||"0"
}
};
Va=f.uaMatch(Ac.userAgent);
ea={

};
Va.browser&&(ea[Va.browser]=!0,ea.version=Va.version);
ea.chrome?ea.webkit=!0:ea.webkit&&(ea.safari=!0);
f.browser=ea;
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
var c=b(D);
return b
};
var R,ma,na,ub=/alpha\([^)]*\)/i,vd=/opacity=([^)]*)/,wd=/^(top|right|bottom|left)$/,xd=/^(none|table(?!-c[ea]).+)/,jc=/^margin/,wc=RegExp("^("+Fa+")(.*)$","i"),za=RegExp("^("+Fa+")(?!px)[a-z%]+$","i"),yd=RegExp("^([-+])=("+Fa+")","i"),Za={

},zd={
position:"absolute",
visibility:"hidden",display:"block"
},kc={
letterSpacing:0,fontWeight:400
},fa=["Top","Right","Bottom","Left"],zb=["Webkit","O","Moz","ms"],Ad=f.fn.toggle;
f.fn.extend({
css:function(b,d){
return f.access(this,function(b,d,e){
return e!==c?f.style(b,d,e):f.css(b,d)
},b,d,1<arguments.length)
},show:function(){
return G(this,!0)
},hide:function(){
return G(this)
},toggle:function(b,c){
var d="boolean"==typeof b;
return f.isFunction(b)&&f.isFunction(c)?Ad.apply(this,arguments):this.each(function(){
(d?b:O(this))?f(this).show():
f(this).hide()
})
}
});
f.extend({
cssHooks:{
opacity:{
get:function(b,c){
if(c){
var d=R(b,"opacity");
return""===d?"1":d
}
}
}
},cssNumber:{
fillOpacity:!0,fontWeight:!0,lineHeight:!0,opacity:!0,orphans:!0,widows:!0,zIndex:!0,zoom:!0
},cssProps:{
"float":f.support.cssFloat?"cssFloat":"styleFloat"
},style:function(b,d,e,l){
if(b&&!(3===b.nodeType||8===b.nodeType||!b.style)){
var g,j,m,q=f.camelCase(d),p=b.style;
d=f.cssProps[q]||(f.cssProps[q]=B(p,q));
m=f.cssHooks[d]||f.cssHooks[q];
if(e===c)return m&&"get"in m&&(g=m.get(b,
!1,l))!==c?g:p[d];
j=typeof e;
"string"===j&&(g=yd.exec(e))&&(e=(g[1]+1)*g[2]+parseFloat(f.css(b,d)),j="number");
if(!(null==e||"number"===j&&isNaN(e)))if("number"===j&&!f.cssNumber[q]&&(e+="px"),!m||!("set"in m)||(e=m.set(b,e,l))!==c)try{
p[d]=e
}catch(t){

}
}
},css:function(b,d,e,l){
var g,j,m,q=f.camelCase(d);
return d=f.cssProps[q]||(f.cssProps[q]=B(b.style,q)),m=f.cssHooks[d]||f.cssHooks[q],m&&"get"in m&&(g=m.get(b,!0,l)),g===c&&(g=R(b,d)),"normal"===g&&d in kc&&(g=kc[d]),e||l!==c?(j=parseFloat(g),e||
f.isNumeric(j)?j||0:g):g
},swap:function(b,c,d){
var e,f={

};
for(e in c)f[e]=b.style[e],b.style[e]=c[e];
d=d.call(b);
for(e in c)b.style[e]=f[e];
return d
}
});
b.getComputedStyle?R=function(c,d){
var e,l,g,j,m=b.getComputedStyle(c,null),q=c.style;
return m&&(e=m[d],""===e&&!f.contains(c.ownerDocument,c)&&(e=f.style(c,d)),za.test(e)&&jc.test(d)&&(l=q.width,g=q.minWidth,j=q.maxWidth,q.minWidth=q.maxWidth=q.width=e,e=m.width,q.width=l,q.minWidth=g,q.maxWidth=j)),e
}:D.documentElement.currentStyle&&(R=function(b,
c){
var d,e,f=b.currentStyle&&b.currentStyle[c],l=b.style;
return null==f&&l&&l[c]&&(f=l[c]),za.test(f)&&!wd.test(c)&&(d=l.left,e=b.runtimeStyle&&b.runtimeStyle.left,e&&(b.runtimeStyle.left=b.currentStyle.left),l.left="fontSize"===c?"1em":f,f=l.pixelLeft+"px",l.left=d,e&&(b.runtimeStyle.left=e)),""===f?"auto":f
});
f.each(["height","width"],function(b,c){
f.cssHooks[c]={
get:function(b,d,e){
if(d)return 0===b.offsetWidth&&xd.test(R(b,"display"))?f.swap(b,zd,function(){
return H(b,c,e)
}):H(b,c,e)
},set:function(b,
d,e){
return K(b,d,e?Ya(b,c,e,f.support.boxSizing&&"border-box"===f.css(b,"boxSizing")):0)
}
}
});
f.support.opacity||(f.cssHooks.opacity={
get:function(b,c){
return vd.test((c&&b.currentStyle?b.currentStyle.filter:b.style.filter)||"")?0.01*parseFloat(RegExp.$1)+"":c?"1":""
},set:function(b,c){
var d=b.style,e=b.currentStyle,l=f.isNumeric(c)?"alpha(opacity="+100*c+")":"",g=e&&e.filter||d.filter||"";
d.zoom=1;
if(!(1<=c&&""===f.trim(g.replace(ub,""))&&d.removeAttribute&&(d.removeAttribute("filter"),e&&!e.filter)))d.filter=
ub.test(g)?g.replace(ub,l):g+" "+l
}
});
f(function(){
f.support.reliableMarginRight||(f.cssHooks.marginRight={
get:function(b,c){
return f.swap(b,{
display:"inline-block"
},function(){
if(c)return R(b,"marginRight")
})
}
});
!f.support.pixelPosition&&f.fn.position&&f.each(["top","left"],function(b,c){
f.cssHooks[c]={
get:function(b,d){
if(d){
var e=R(b,c);
return za.test(e)?f(b).position()[c]+"px":e
}
}
}
})
});
f.expr&&f.expr.filters&&(f.expr.filters.hidden=function(b){
return 0===b.offsetWidth&&0===b.offsetHeight||!f.support.reliableHiddenOffsets&&
"none"===(b.style&&b.style.display||R(b,"display"))
},f.expr.filters.visible=function(b){
return!f.expr.filters.hidden(b)
});
f.each({
margin:"",padding:"",border:"Width"
},function(b,c){
f.cssHooks[b+c]={
expand:function(d){
var e="string"==typeof d?d.split(" "):[d],f={

};
for(d=0;
4>d;
d++)f[b+fa[d]+c]=e[d]||e[d-2]||e[0];
return f
}
};
jc.test(b)||(f.cssHooks[b+c].set=K)
});
var Bd=/%20/g,xc=/\[\]$/,lc=/\r?\n/g,Cd=/^(?:color|date|datetime|datetime-local|email|hidden|month|number|password|range|search|tel|text|time|url|week)$/i,
Dd=/^(?:select|textarea)/i;
f.fn.extend({
serialize:function(){
return f.param(this.serializeArray())
},serializeArray:function(){
return this.map(function(){
return this.elements?f.makeArray(this.elements):this
}).filter(function(){
return this.name&&!this.disabled&&(this.checked||Dd.test(this.nodeName)||Cd.test(this.type))
}).map(function(b,c){
var d=f(this).val();
return null==d?null:f.isArray(d)?f.map(d,function(b){
return{
name:c.name,value:b.replace(lc,"\r\n")
}
}):{
name:c.name,value:d.replace(lc,"\r\n")
}
}).get()
}
});

f.param=function(b,d){
var e,l=[],g=function(b,c){
c=f.isFunction(c)?c():null==c?"":c;
l[l.length]=encodeURIComponent(b)+"="+encodeURIComponent(c)
};
d===c&&(d=f.ajaxSettings&&f.ajaxSettings.traditional);
if(f.isArray(b)||b.jquery&&!f.isPlainObject(b))f.each(b,function(){
g(this.name,this.value)
});
else for(e in b)N(e,b[e],d,g);
return l.join("&").replace(Bd,"+")
};
var ra,la,Ed=/#.*$/,Fd=/^(.*?):[ \t]*([^\r\n]*)\r?$/mg,Gd=/^(?:GET|HEAD)$/,Hd=/^\/\//,mc=/\?/,Id=/<script\b[^<]*(?:(?!<\/script>)<[^<]*)*<\/script>/gi,
Jd=/([?&])_=[^&]*/,nc=/^([\w\+\.\-]+:)(?:\/\/([^\/?#:]*)(?::(\d+)|)|)/,oc=f.fn.load,$a={

},pc={

},qc=["*/"]+["*"];
try{
la=zc.href
}catch(Sd){
la=D.createElement("a"),la.href="",la=la.href
}ra=nc.exec(la.toLowerCase())||[];
f.fn.load=function(b,d,e){
if("string"!=typeof b&&oc)return oc.apply(this,arguments);
if(!this.length)return this;
var l,g,j,m=this,q=b.indexOf(" ");
return 0<=q&&(l=b.slice(q,b.length),b=b.slice(0,q)),f.isFunction(d)?(e=d,d=c):d&&"object"==typeof d&&(g="POST"),f.ajax({
url:b,type:g,dataType:"html",
data:d,complete:function(b,c){
e&&m.each(e,j||[b.responseText,c,b])
}
}).done(function(b){
j=arguments;
m.html(l?f("<div>").append(b.replace(Id,"")).find(l):b)
}),this
};
f.each("ajaxStart ajaxStop ajaxComplete ajaxError ajaxSuccess ajaxSend".split(" "),function(b,c){
f.fn[c]=function(b){
return this.on(c,b)
}
});
f.each(["get","post"],function(b,d){
f[d]=function(b,e,l,g){
return f.isFunction(e)&&(g=g||l,l=e,e=c),f.ajax({
type:d,url:b,data:e,success:l,dataType:g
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
return c?ta(b,f.ajaxSettings):(c=b,b=f.ajaxSettings),ta(b,c),b
},ajaxSettings:{
url:la,isLocal:/^(?:about|app|app\-storage|.+\-extension|file|res|widget):$/.test(ra[1]),global:!0,type:"GET",contentType:"application/x-www-form-urlencoded;
 charset=UTF-8",processData:!0,async:!0,accepts:{
xml:"application/xml, text/xml",html:"text/html",text:"text/plain",json:"application/json, text/javascript","*":qc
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
},ajaxPrefilter:Aa($a),ajaxTransport:Aa(pc),ajax:function(b,d){
function e(b,d,j,C){
var p,y,s,B,z,G=d;
if(2!==H){
H=2;
q&&clearTimeout(q);
m=c;
g=C||"";
J.readyState=0<b?4:0;
if(j){
B=n;
C=J;
var V,S,F,L,M=B.contents,N=B.dataTypes,Q=B.responseFields;
for(S in Q)S in j&&(C[Q[S]]=j[S]);
for(;
"*"===N[0];
)N.shift(),
V===c&&(V=B.mimeType||C.getResponseHeader("content-type"));
if(V)for(S in M)if(M[S]&&M[S].test(V)){
N.unshift(S);
break
}if(N[0]in j)F=N[0];
else{
for(S in j){
if(!N[0]||B.converters[S+" "+N[0]]){
F=S;
break
}L||(L=S)
}F=F||L
}B=j=F?(F!==N[0]&&N.unshift(F),j[F]):void 0
}if(200<=b&&300>b||304===b)if(n.ifModified&&(z=J.getResponseHeader("Last-Modified"),z&&(f.lastModified[l]=z),z=J.getResponseHeader("Etag"),z&&(f.etag[l]=z)),304===b)G="notmodified",p=!0;
else{
var I;
a:{
p=n;
y=B;
var P,G=p.dataTypes.slice();
j=G[0];
V=
{

};
S=0;
p.dataFilter&&(y=p.dataFilter(y,p.dataType));
if(G[1])for(I in p.converters)V[I.toLowerCase()]=p.converters[I];
for(;
s=G[++S];
)if("*"!==s){
if("*"!==j&&j!==s){
I=V[j+" "+s]||V["* "+s];
if(!I)for(P in V)if(z=P.split(" "),z[1]===s&&(I=V[j+" "+z[0]]||V["* "+z[0]])){
!0===I?I=V[P]:!0!==V[P]&&(s=z[0],G.splice(S--,0,s));
break
}if(!0!==I)if(I&&p["throws"])y=I(y);
else try{
y=I(y)
}catch(R){
I={
state:"parsererror",error:I?R:"No conversion from "+j+" to "+s
};
break a
}
}j=s
}I={
state:"success",data:y
}
}p=I;
G=p.state;

y=p.data;
s=p.error;
p=!s
}else if(s=G,!G||b)G="error",0>b&&(b=0);
J.status=b;
J.statusText=(d||G)+"";
p?O.resolveWith(v,[y,G,J]):O.rejectWith(v,[J,G,s]);
J.statusCode(K);
K=c;
t&&A.trigger("ajax"+(p?"Success":"Error"),[J,n,p?y:s]);
D.fireWith(v,[J,G]);
t&&(A.trigger("ajaxComplete",[J,n]),--f.active||f.event.trigger("ajaxStop"))
}
}"object"==typeof b&&(d=b,b=c);
d=d||{

};
var l,g,j,m,q,p,t,B,n=f.ajaxSetup({

},d),v=n.context||n,A=v!==n&&(v.nodeType||v instanceof f)?f(v):f.event,O=f.Deferred(),D=f.Callbacks("once memory"),
K=n.statusCode||{

},G={

},F={

},H=0,L="canceled",J={
readyState:0,setRequestHeader:function(b,c){
if(!H){
var d=b.toLowerCase();
b=F[d]=F[d]||b;
G[b]=c
}return this
},getAllResponseHeaders:function(){
return 2===H?g:null
},getResponseHeader:function(b){
var d;
if(2===H){
if(!j)for(j={

};
d=Fd.exec(g);
)j[d[1].toLowerCase()]=d[2];
d=j[b.toLowerCase()]
}return d===c?null:d
},overrideMimeType:function(b){
return H||(n.mimeType=b),this
},abort:function(b){
return b=b||L,m&&m.abort(b),e(0,b),this
}
};
O.promise(J);
J.success=J.done;

J.error=J.fail;
J.complete=D.add;
J.statusCode=function(b){
if(b){
var c;
if(2>H)for(c in b)K[c]=[K[c],b[c]];
else c=b[J.status],J.always(c)
}return this
};
n.url=((b||n.url)+"").replace(Ed,"").replace(Hd,ra[1]+"//");
n.dataTypes=f.trim(n.dataType||"*").toLowerCase().split(ga);
null==n.crossDomain&&(p=nc.exec(n.url.toLowerCase())||!1,n.crossDomain=p&&p.join(":")+(p[3]?"":"http:"===p[1]?80:443)!==ra.join(":")+(ra[3]?"":"http:"===ra[1]?80:443));
n.data&&n.processData&&"string"!=typeof n.data&&(n.data=f.param(n.data,
n.traditional));
oa($a,n,d,J);
if(2===H)return J;
t=n.global;
n.type=n.type.toUpperCase();
n.hasContent=!Gd.test(n.type);
t&&0===f.active++&&f.event.trigger("ajaxStart");
if(!n.hasContent&&(n.data&&(n.url+=(mc.test(n.url)?"&":"?")+n.data,delete n.data),l=n.url,!1===n.cache)){
p=f.now();
var M=n.url.replace(Jd,"$1_="+p);
n.url=M+(M===n.url?(mc.test(n.url)?"&":"?")+"_="+p:"")
}(n.data&&n.hasContent&&!1!==n.contentType||d.contentType)&&J.setRequestHeader("Content-Type",n.contentType);
n.ifModified&&(l=l||n.url,
f.lastModified[l]&&J.setRequestHeader("If-Modified-Since",f.lastModified[l]),f.etag[l]&&J.setRequestHeader("If-None-Match",f.etag[l]));
J.setRequestHeader("Accept",n.dataTypes[0]&&n.accepts[n.dataTypes[0]]?n.accepts[n.dataTypes[0]]+("*"!==n.dataTypes[0]?", "+qc+";
 q=0.01":""):n.accepts["*"]);
for(B in n.headers)J.setRequestHeader(B,n.headers[B]);
if(!n.beforeSend||!1!==n.beforeSend.call(v,J,n)&&2!==H){
L="abort";
for(B in{
success:1,error:1,complete:1
})J[B](n[B]);
if(m=oa(pc,n,d,J)){
J.readyState=1;
t&&A.trigger("ajaxSend",
[J,n]);
n.async&&0<n.timeout&&(q=setTimeout(function(){
J.abort("timeout")
},n.timeout));
try{
H=1,m.send(G,e)
}catch(N){
if(2>H)e(-1,N);
else throw N;

}
}else e(-1,"No Transport");
return J
}return J.abort()
},active:0,lastModified:{

},etag:{

}
});
var rc=[],Kd=/\?/,Wa=/(=)\?(?=&|$)|\?\?/,Ld=f.now();
f.ajaxSetup({
jsonp:"callback",jsonpCallback:function(){
var b=rc.pop()||f.expando+"_"+Ld++;
return this[b]=!0,b
}
});
f.ajaxPrefilter("json jsonp",function(d,e,l){
var g,j,m,q=d.data,p=d.url,n=!1!==d.jsonp,B=n&&Wa.test(p),
t=n&&!B&&"string"==typeof q&&!(d.contentType||"").indexOf("application/x-www-form-urlencoded")&&Wa.test(q);
if("jsonp"===d.dataTypes[0]||B||t)return g=d.jsonpCallback=f.isFunction(d.jsonpCallback)?d.jsonpCallback():d.jsonpCallback,j=b[g],B?d.url=p.replace(Wa,"$1"+g):t?d.data=q.replace(Wa,"$1"+g):n&&(d.url+=(Kd.test(p)?"&":"?")+d.jsonp+"="+g),d.converters["script json"]=function(){
return m||f.error(g+" was not called"),m[0]
},d.dataTypes[0]="json",b[g]=function(){
m=arguments
},l.always(function(){
b[g]=
j;
d[g]&&(d.jsonpCallback=e.jsonpCallback,rc.push(g));
m&&f.isFunction(j)&&j(m[0]);
m=j=c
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
var d,e=
D.head||D.getElementsByTagName("head")[0]||D.documentElement;
return{
send:function(f,l){
d=D.createElement("script");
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
var sa,vb=b.ActiveXObject?function(){
for(var b in sa)sa[b](0,
1)
}:!1,Md=0;
f.ajaxSettings.xhr=b.ActiveXObject?function(){
var c;
if(!(c=!this.isLocal&&Ab()))a:{
try{
c=new b.ActiveXObject("Microsoft.XMLHTTP");
break a
}catch(d){

}c=void 0
}return c
}:Ab;
var wb=f.ajaxSettings.xhr();
f.extend(f.support,{
ajax:!!wb,cors:!!wb&&"withCredentials"in wb
});
f.support.ajax&&f.ajaxTransport(function(d){
if(!d.crossDomain||f.support.cors){
var e;
return{
send:function(l,g){
var j,m,q=d.xhr();
d.username?q.open(d.type,d.url,d.async,d.username,d.password):q.open(d.type,d.url,d.async);
if(d.xhrFields)for(m in d.xhrFields)q[m]=
d.xhrFields[m];
d.mimeType&&q.overrideMimeType&&q.overrideMimeType(d.mimeType);
!d.crossDomain&&!l["X-Requested-With"]&&(l["X-Requested-With"]="XMLHttpRequest");
try{
for(m in l)q.setRequestHeader(m,l[m])
}catch(p){

}q.send(d.hasContent&&d.data||null);
e=function(b,l){
var m,p,n,s,B;
try{
if(e&&(l||4===q.readyState))if(e=c,j&&(q.onreadystatechange=f.noop,vb&&delete sa[j]),l)4!==q.readyState&&q.abort();
else{
m=q.status;
n=q.getAllResponseHeaders();
s={

};
(B=q.responseXML)&&B.documentElement&&(s.xml=B);
try{
s.text=
q.responseText
}catch(t){

}try{
p=q.statusText
}catch(z){
p=""
}!m&&d.isLocal&&!d.crossDomain?m=s.text?200:404:1223===m&&(m=204)
}
}catch(v){
l||g(-1,v)
}s&&g(m,p,s,n)
};
d.async?4===q.readyState?setTimeout(e,0):(j=++Md,vb&&(sa||(sa={

},f(b).unload(vb)),sa[j]=e),q.onreadystatechange=e):e()
},abort:function(){
e&&e(0,1)
}
}
}
});
var Ba,Xa,Nd=/^(?:toggle|show|hide)$/,Od=RegExp("^(?:([-+])=|)("+Fa+")([a-z%]*)$","i"),Pd=/queueHooks$/,Ca=[function(b,c,d){
var e,l,g,j,m,q,p=this,n=b.style,B={

},t=[],v=b.nodeType&&O(b);
d.queue||
(m=f._queueHooks(b,"fx"),null==m.unqueued&&(m.unqueued=0,q=m.empty.fire,m.empty.fire=function(){
m.unqueued||q()
}),m.unqueued++,p.always(function(){
p.always(function(){
m.unqueued--;
f.queue(b,"fx").length||m.empty.fire()
})
}));
1===b.nodeType&&("height"in c||"width"in c)&&(d.overflow=[n.overflow,n.overflowX,n.overflowY],"inline"===f.css(b,"display")&&"none"===f.css(b,"float")&&(!f.support.inlineBlockNeedsLayout||"inline"===Q(b.nodeName)?n.display="inline-block":n.zoom=1));
d.overflow&&(n.overflow="hidden",
f.support.shrinkWrapBlocks||p.done(function(){
n.overflow=d.overflow[0];
n.overflowX=d.overflow[1];
n.overflowY=d.overflow[2]
}));
for(e in c)l=c[e],Nd.exec(l)&&(delete c[e],l!==(v?"hide":"show")&&t.push(e));
if(l=t.length){
g=f._data(b,"fxshow")||f._data(b,"fxshow",{

});
v?f(b).show():p.done(function(){
f(b).hide()
});
p.done(function(){
var c;
f.removeData(b,"fxshow",!0);
for(c in B)f.style(b,c,B[c])
});
for(e=0;
e<l;
e++)c=t[e],j=p.createTween(c,v?g[c]:0),B[c]=g[c]||f.style(b,c),c in g||(g[c]=j.start,v&&(j.end=j.start,
j.start="width"===c||"height"===c?1:0))
}
}],ua={
"*":[function(b,c){
var d,e,l=this.createTween(b,c),g=Od.exec(c),j=l.cur(),m=+j||0,q=1,p=20;
if(g){
d=+g[2];
e=g[3]||(f.cssNumber[b]?"":"px");
if("px"!==e&&m){
m=f.css(l.elem,b,!0)||d||1;
do q=q||".5",m/=q,f.style(l.elem,b,m+e);
while(q!==(q=l.cur()/j)&&1!==q&&--p)
}l.unit=e;
l.start=m;
l.end=g[1]?m+(g[1]+1)*d:d
}return l
}]
};
f.Animation=f.extend(Cb,{
tweener:function(b,c){
f.isFunction(b)?(c=b,b=["*"]):b=b.split(" ");
for(var d,e=0,l=b.length;
e<l;
e++)d=b[e],ua[d]=ua[d]||
[],ua[d].unshift(c)
},prefilter:function(b,c){
c?Ca.unshift(b):Ca.push(b)
}
});
f.Tween=T;
T.prototype={
constructor:T,init:function(b,c,d,e,l,g){
this.elem=b;
this.prop=d;
this.easing=l||"swing";
this.options=c;
this.start=this.now=this.cur();
this.end=e;
this.unit=g||(f.cssNumber[d]?"":"px")
},cur:function(){
var b=T.propHooks[this.prop];
return b&&b.get?b.get(this):T.propHooks._default.get(this)
},run:function(b){
var c,d=T.propHooks[this.prop];
return this.options.duration?this.pos=c=f.easing[this.easing](b,this.options.duration*
b,0,1,this.options.duration):this.pos=c=b,this.now=(this.end-this.start)*c+this.start,this.options.step&&this.options.step.call(this.elem,this.now,this),d&&d.set?d.set(this):T.propHooks._default.set(this),this
}
};
T.prototype.init.prototype=T.prototype;
T.propHooks={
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
T.propHooks.scrollTop=T.propHooks.scrollLeft={
set:function(b){
b.elem.nodeType&&b.elem.parentNode&&(b.elem[b.prop]=b.now)
}
};
f.each(["toggle","show","hide"],function(b,c){
var d=f.fn[c];
f.fn[c]=function(e,l,g){
return null==e||"boolean"==typeof e||!b&&f.isFunction(e)&&f.isFunction(l)?d.apply(this,arguments):this.animate(Da(c,!0),e,l,g)
}
});
f.fn.extend({
fadeTo:function(b,c,d,e){
return this.filter(O).css("opacity",
0).show().end().animate({
opacity:c
},b,d,e)
},animate:function(b,c,d,e){
var l=f.isEmptyObject(b),g=f.speed(c,d,e);
c=function(){
var c=Cb(this,f.extend({

},b),g);
l&&c.stop(!0)
};
return l||!1===g.queue?this.each(c):this.queue(g.queue,c)
},stop:function(b,d,e){
var l=function(b){
var c=b.stop;
delete b.stop;
c(e)
};
return"string"!=typeof b&&(e=d,d=b,b=c),d&&!1!==b&&this.queue(b||"fx",[]),this.each(function(){
var c=!0,d=null!=b&&b+"queueHooks",g=f.timers,j=f._data(this);
if(d)j[d]&&j[d].stop&&l(j[d]);
else for(d in j)j[d]&&
j[d].stop&&Pd.test(d)&&l(j[d]);
for(d=g.length;
d--;
)g[d].elem===this&&(null==b||g[d].queue===b)&&(g[d].anim.stop(e),c=!1,g.splice(d,1));
(c||!e)&&f.dequeue(this,b)
})
}
});
f.each({
slideDown:Da("show"),slideUp:Da("hide"),slideToggle:Da("toggle"),fadeIn:{
opacity:"show"
},fadeOut:{
opacity:"hide"
},fadeToggle:{
opacity:"toggle"
}
},function(b,c){
f.fn[b]=function(b,d,e){
return this.animate(c,b,d,e)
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
f.fx=T.prototype.init;
f.fx.tick=function(){
for(var b,c=f.timers,
d=0;
d<c.length;
d++)b=c[d],!b()&&c[d]===b&&c.splice(d--,1);
c.length||f.fx.stop()
};
f.fx.timer=function(b){
b()&&f.timers.push(b)&&!Xa&&(Xa=setInterval(f.fx.tick,f.fx.interval))
};
f.fx.interval=13;
f.fx.stop=function(){
clearInterval(Xa);
Xa=null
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
var sc=/^(?:body|html)$/i;
f.fn.offset=function(b){
if(arguments.length)return b===
c?this:this.each(function(c){
f.offset.setOffset(this,b,c)
});
var d,e,l,g,j,m,q,p={
top:0,left:0
},n=this[0],B=n&&n.ownerDocument;
if(B)return(e=B.body)===n?f.offset.bodyOffset(n):(d=B.documentElement,f.contains(d,n)?("undefined"!=typeof n.getBoundingClientRect&&(p=n.getBoundingClientRect()),l=Db(B),g=d.clientTop||e.clientTop||0,j=d.clientLeft||e.clientLeft||0,m=l.pageYOffset||d.scrollTop,q=l.pageXOffset||d.scrollLeft,{
top:p.top+m-g,left:p.left+q-j
}):p)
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
var l=f(b),g=l.offset(),j=f.css(b,"top"),m=f.css(b,"left"),q={

},p={

},n,B;
("absolute"===e||"fixed"===e)&&-1<f.inArray("auto",[j,m])?(p=l.position(),n=p.top,B=p.left):(n=parseFloat(j)||0,B=parseFloat(m)||0);
f.isFunction(c)&&(c=c.call(b,d,g));
null!=
c.top&&(q.top=c.top-g.top+n);
null!=c.left&&(q.left=c.left-g.left+B);
"using"in c?c.using.call(b,q):l.css(q)
}
};
f.fn.extend({
position:function(){
if(this[0]){
var b=this[0],c=this.offsetParent(),d=this.offset(),e=sc.test(c[0].nodeName)?{
top:0,left:0
}:c.offset();
return d.top-=parseFloat(f.css(b,"marginTop"))||0,d.left-=parseFloat(f.css(b,"marginLeft"))||0,e.top+=parseFloat(f.css(c[0],"borderTopWidth"))||0,e.left+=parseFloat(f.css(c[0],"borderLeftWidth"))||0,{
top:d.top-e.top,left:d.left-e.left
}
}
},offsetParent:function(){
return this.map(function(){
for(var b=
this.offsetParent||D.body;
b&&!sc.test(b.nodeName)&&"static"===f.css(b,"position");
)b=b.offsetParent;
return b||D.body
})
}
});
f.each({
scrollLeft:"pageXOffset",scrollTop:"pageYOffset"
},function(b,d){
var e=/Y/.test(d);
f.fn[b]=function(l){
return f.access(this,function(b,l,g){
var j=Db(b);
if(g===c)return j?d in j?j[d]:j.document.documentElement[l]:b[l];
j?j.scrollTo(e?f(j).scrollLeft():g,e?g:f(j).scrollTop()):b[l]=g
},b,l,arguments.length,null)
}
});
f.each({
Height:"height",Width:"width"
},function(b,d){
f.each({
padding:"inner"+
b,content:d,"":"outer"+b
},function(e,l){
f.fn[l]=function(l,g){
var j=arguments.length&&(e||"boolean"!=typeof l),m=e||(!0===l||!0===g?"margin":"border");
return f.access(this,function(d,e,l){
var g;
return f.isWindow(d)?d.document.documentElement["client"+b]:9===d.nodeType?(g=d.documentElement,Math.max(d.body["scroll"+b],g["scroll"+b],d.body["offset"+b],g["offset"+b],g["client"+b])):l===c?f.css(d,e,l,m):f.style(d,e,l,m)
},d,j?l:c,j,null)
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
var j=document.createElement("object");

j.id="jukebox-flashstream-"+this.id;
j.setAttribute("type","application/x-shockwave-flash");
j.setAttribute("classid","clsid:d27cdb6e-ae6d-11cf-96b8-444553540000");
j.setAttribute("width","0");
j.setAttribute("height","0");
g.movie=d+"?x="+(Date.now?Date.now():+new Date);
g.flashvars=b.join("&amp;
");
for(e in g)b=document.createElement("param"),b.setAttribute("name",e),b.setAttribute("value",g[e]),j.appendChild(b);
c.outerHTML=j.outerHTML;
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
d,e,g=0,j=c.length;
g<j;
g++)if(e=c[g].e,c[g].m.length&&"object"===typeof c[g].m)for(var n=0,A=c[g].m.length;
n<A;
n++)if(d=c[g].m[n],""!==b.canPlayType(d)){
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
var j="undefined"===typeof c.createGain?c.createGainNode():c.createGain();
j.gain.value=1;
j.connect(c.destination)
}var n=function(){
this._volume=1;
this._muted=!1;
this.usingWebAudio=d;
this.noAudio=e;
this._howls=[]
};
n.prototype={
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
var A=new n,n=null;
if(!e)var n=new Audio,p={
mp3:!!n.canPlayType("audio/mpeg;
").replace(/^no$/,""),opus:!!n.canPlayType('audio/ogg;
 codecs="opus"').replace(/^no$/,""),ogg:!!n.canPlayType('audio/ogg;
 codecs="vorbis"').replace(/^no$/,""),wav:!!n.canPlayType('audio/wav;
 codecs="1"').replace(/^no$/,""),m4a:!!(n.canPlayType("audio/x-m4a;
")||n.canPlayType("audio/aac;
")).replace(/^no$/,
""),mp4:!!(n.canPlayType("audio/x-mp4;
")||n.canPlayType("audio/aac;
")).replace(/^no$/,""),weba:!!n.canPlayType('audio/webm;
 codecs="vorbis"').replace(/^no$/,"")
};
var t=function(b){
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
t.prototype={
load:function(){
var d=this,g=null;
if(!e){
for(var j=0;
j<d._urls.length;
j++){
var n,t;
if(d._format)n=d._format;
else if(t=d._urls[j].toLowerCase().split("?")[0],n=
(n=t.match(/.+\.([^?]+)(\?|$)/))&&2<=n.length?n:t.match(/data\:audio\/([^?]+);
/))n=n[1];
else{
d.on("loaderror");
return
}if(p[n]){
g=d._urls[j];
break
}
}if(g){
d._src=g;
if(d._webAudio){
var G=g;
if(G in b)d._duration=b[G].duration,v(d);
else{
var K=new XMLHttpRequest;
K.open("GET",G,!0);
K.responseType="arraybuffer";
K.onload=function(){
c.decodeAudioData(K.response,function(c){
c&&(b[G]=c,v(d,c))
},function(){
d.on("loaderror")
})
};
K.onerror=function(){
d._webAudio&&(d._buffer=!0,d._webAudio=!1,d._audioNode=[],delete d._gainNode,
d.load())
};
try{
K.send()
}catch(Ya){
K.onerror()
}
}
}else{
var H=new Audio;
d._audioNode.push(H);
H.src=g;
H._pos=0;
H.preload="auto";
H.volume=A._muted?0:d._volume*A.volume();
b[g]=d;
var Q=function(){
d._duration=Math.ceil(10*H.duration)/10;
0===Object.getOwnPropertyNames(d._sprite).length&&(d._sprite={
_default:[0,1E3*d._duration]
});
d._loaded||(d._loaded=!0,d.on("load"));
d._autoplay&&d.play();
H.removeEventListener("canplaythrough",Q,!1)
};
H.addEventListener("canplaythrough",Q,!1);
H.load()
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
g._inactiveNode(function(j){
j._sprite=d;
var p=0<j._pos?j._pos:g._sprite[d][0]/1E3,n=g._sprite[d][1]/1E3-j._pos,t=!(!g._loop&&!g._sprite[d][2]),v="string"===typeof e?e:
Math.round(Date.now()*Math.random())+"",H,Q={
id:v,sprite:d,loop:t
};
H=setTimeout(function(){
!g._webAudio&&t&&g.stop(Q.id,Q.timer).play(d,Q.id);
g._webAudio&&!t&&(g._nodeById(Q.id).paused=!0,g._nodeById(Q.id)._pos=0);
!g._webAudio&&!t&&g.stop(Q.id,Q.timer);
g.on("end",v)
},1E3*n);
g._onendTimer.push(H);
Q.timer=g._onendTimer[g._onendTimer.length-1];
if(g._webAudio){
H=g._sprite[d][0]/1E3;
var N=g._sprite[d][1]/1E3;
j.id=v;
j.paused=!1;
H=[t,H,N];
N=g._nodeById(v);
N.bufferSource=c.createBufferSource();
N.bufferSource.buffer=
b[g._src];
N.bufferSource.connect(N.panner);
N.bufferSource.loop=H[0];
H[0]&&(N.bufferSource.loopStart=H[1],N.bufferSource.loopEnd=H[1]+H[2]);
N.bufferSource.playbackRate.value=g._rate;
g._playStart=c.currentTime;
j.gain.value=g._volume;
"undefined"===typeof j.bufferSource.start?j.bufferSource.noteGrainOn(0,p,n):j.bufferSource.start(0,p,n)
}else if(4===j.readyState)j.id=v,j.currentTime=p,j.muted=A._muted,j.volume=g._volume*A.volume(),setTimeout(function(){
j.play()
},0);
else{
g._clearEndTimer(H);
var Aa=d,oa=
e,ta=function(){
g.play(Aa,oa);
j.removeEventListener("canplaythrough",ta,!1)
};
j.addEventListener("canplaythrough",ta,!1);
return g
}g.on("play");
"function"===typeof e&&e(v);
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
b*A.volume());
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
var j=e?g._nodeById(e):g._activeNode();
j&&(g._pos3d=[b,c,d],j.panner.setPosition(b,c,d))
}
}else return g._pos3d;
return g
},fade:function(b,c,d,
e,g){
var j=this,p=Math.abs(b-c),n=b>c?"down":"up",p=p/0.01,t=d/p;
if(!j._loaded)return j.on("load",function(){
j.fade(b,c,d,e,g)
}),j;
j.volume(b,g);
for(var v=1;
v<=p;
v++)(function(){
var b=Math.round(1E3*(j._volume+("up"===n?0.01:-0.01)*v))/1E3;
setTimeout(function(){
j.volume(b,g);
b===c&&e&&e()
},t*v)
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
c=A._howls.indexOf(this);
null!==c&&0<=c&&A._howls.splice(c,1);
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
Howler:A,Howl:t
}
});
"undefined"!==typeof exports&&(exports.Howler=A,exports.Howl=t);
window.Howler=A;
window.Howl=t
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
},getImagePixels:function(b,c,d,e,g){
var j=ig.$new("canvas");
j.width=b.width;
j.height=b.height;
var n=j.getContext("2d");
ig.System.SCALE.CRISP(j,n);
var A=ig.getVendorAttribute(n,"backingStorePixelRatio")||1;
ig.normalizeVendorAttribute(n,"getImageDataHD");
var G=b.width/A,K=b.height/A;
j.width=Math.ceil(G);
j.height=Math.ceil(K);
n.drawImage(b,
0,0,G,K);
return 1===A?n.getImageData(c,d,e,g):n.getImageDataHD(c,d,e,g)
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
for(var d=ig._loadQueue[c],e=!0,g=0;
g<d.requires.length;
g++){
var j=d.requires[g];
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

for(g=0;
g<j.length;
g++)d=ig.modules[j[g]],(!d||!d.loaded)&&e.push(j[g]);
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
var e=1,g={

};
b.ig.setAnimation=function(c,d){
var j=e++;
g[j]=!0;
var l=function(){
g[j]&&(b.requestAnimationFrame(l,d),c())
};
b.requestAnimationFrame(l,d);
return j
};
b.ig.clearAnimation=function(b){
delete g[b]
}
}else b.ig.setAnimation=function(c){
return b.setInterval(c,1E3/60)
},b.ig.clearAnimation=function(c){
b.clearInterval(c)
};
var j=!1,n=/xyz/.test(function(){
xyz
})?/\bparent\b/:
/.*/;
b.ig.Class=function(){

};
var A=function(b){
var c=this.prototype,d={

},e;
for(e in b)"function"==typeof b[e]&&"function"==typeof c[e]&&n.test(b[e])?(d[e]=c[e],c[e]=function(b,c){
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
var g=new this;
j=!1;
for(var m in c)g[m]="function"==typeof c[m]&&"function"==typeof e[m]&&n.test(c[m])?function(b,c){
return function(){
var d=this.parent;
this.parent=e[b];
var g=c.apply(this,arguments);
this.parent=d;
return g
}
}(m,c[m]):c[m];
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
var c=this.width*b,d=this.height*b,e=ig.$new("canvas");

e.width=this.width;
e.height=this.height;
e=e.getContext("2d");
e.drawImage(this.data,0,0,this.width,this.height,0,0,this.width,this.height);
var e=e.getImageData(0,0,this.width,this.height),g=ig.$new("canvas");
g.width=c;
g.height=d;
for(var j=g.getContext("2d"),n=j.getImageData(0,0,c,d),A=0;
A<d;
A++)for(var p=0;
p<c;
p++){
var t=4*(Math.floor(A/b)*this.width+Math.floor(p/b)),v=4*(A*c+p);
n.data[v]=e.data[t];
n.data[v+1]=e.data[t+1];
n.data[v+2]=e.data[t+2];
n.data[v+3]=e.data[t+3]
}j.putImageData(n,0,0);
this.data=
g
},draw:function(b,c,d,e,g,j){
if(this.loaded){
var n=ig.system.scale;
g=(g?g:this.width)*n;
j=(j?j:this.height)*n;
ig.system.context.drawImage(this.data,d?d*n:0,e?e*n:0,g,j,ig.system.getDrawPos(b),ig.system.getDrawPos(c),g,j);
ig.Image.drawCount++
}
},drawTile:function(b,c,d,e,g,j,n){
g=g?g:e;
if(this.loaded&&!(e>this.width||g>this.height)){
var A=ig.system.scale,p=Math.floor(e*A),t=Math.floor(g*A),v=j?-1:1,l=n?-1:1;
if(j||n)ig.system.context.save(),ig.system.context.scale(v,l);
ig.system.context.drawImage(this.data,
Math.floor(d*e)%this.width*A,Math.floor(d*e/this.width)*g*A,p,t,ig.system.getDrawPos(b)*v-(j?p:0),ig.system.getDrawPos(c)*l-(n?t:0),p,t);
(j||n)&&ig.system.context.restore();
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
for(var g=this.height+this.lineSpacing,j=0;
j<b.length;
j++)this.draw(b[j],c,d+j*g,e)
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
var e=ig.system.scale,g=this.widthMap[b]*e,j=(this.height-2)*e;
ig.system.context.drawImage(this.data,this.indices[b]*e,0,g,j,ig.system.getDrawPos(c),ig.system.getDrawPos(d),g,j);
return this.widthMap[b]+this.letterSpacing
},_loadMetrics:function(b){
this.height=b.height-1;
this.widthMap=[];
this.indices=
[];
for(var c=ig.getImagePixels(b,0,b.height-1,b.width,1),d=0,e=0,g=0;
g<b.width;
g++){
var j=4*g+3;
0!=c.data[j]?e++:0==c.data[j]&&e&&(this.widthMap.push(e),this.indices.push(g-e),d++,e=0)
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
}var j=new Audio(e);
d&&(j.addEventListener("canplaythrough",function A(c){
j.removeEventListener("canplaythrough",A,!1);
d(b,!0,c)
},!1),j.addEventListener("error",function(c){
d(b,!0,c)
},!1));
j.preload="auto";
j.load();
this.clips[b]=[j];
if(c)for(c=1;
c<ig.Sound.channels;
c++)g=new Audio(e),g.load(),this.clips[b].push(g);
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
var c=b.pageX,g=b.pageY;
b.touches&&(c=b.touches[0].clientX,g=b.touches[0].clientY);
this.mouse.x=(c-d)/ig.system.scale;
this.mouse.y=(g-e)/ig.system.scale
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
name:"arrowloose",path:"media/audio/sfx/arrowloose"
},{
name:"boom",path:"media/audio/sfx/boom"
},{
name:"button",path:"media/audio/sfx/button"
},{
name:"energy",path:"media/audio/sfx/energy"
},{
name:"firecast",path:"media/audio/sfx/firecast"
},{
name:"fireland",path:"media/audio/sfx/fireland"
},{
name:"grunt",path:"media/audio/sfx/grunt"
},{
name:"hit",path:"media/audio/sfx/hit"
},{
name:"ice",path:"media/audio/sfx/ice"
},{
name:"lightning",path:"media/audio/sfx/lightning"
},{
name:"spearhit",path:"media/audio/sfx/spearhit"
},
{
name:"swordhit",path:"media/audio/sfx/swordhit"
},{
name:"throw",path:"media/audio/sfx/throw"
},{
name:"volley",path:"media/audio/sfx/volley"
}],debug:!1,init:function(){
ig.ua.mobile?(this.initSfx(),this.setupJukebox()):(this.initSfx(),this.setupDesktopMusic());
this.setupWindowHandler()
},allVoSoundLoaded:function(){
if(this.voSoundLoaded.length>=this.voSoundsToLoad.length){
this.debug&&console.log("Vo ready");
for(index=0;
index<this.voSoundLoaded.length;
index++)this.voSoundLoaded[index].on("end",function(b){
b.isPlaying=
!1;
this.soundBuffer.pop()
}.bind(this,this.voSoundLoaded[index])),this.voSoundLoaded[index].on("play",function(b){
b.isPlaying=!0
}.bind(this,this.voSoundLoaded[index]));
return!0
}return!1
},allSfxSoundLoaded:function(){
return this.sfxSoundLoaded.length>=this.sfxSoundsToLoad.length?!0:!1
},stopBackgroundMusic:function(){
ig.ua.mobile?(this.jukebox||this.setupJukebox(),this.pausePosition=this.jukebox.player.pause(),this.bgmPlaying=!1):(this.bgmPlaying=!1,ig.music.pause())
},playBackgroundMusic:function(){
ig.ua.mobile?
(this.jukebox||this.setupJukebox(),null!=this.pausePosition?this.jukebox.player.resume(this.pausePosition):(this.jukebox.player.resume(0),this.jukebox.player.play()),this.bgmPlaying=!0):(this.bgmPlaying=!0,ig.music.play())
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
ig.ua.mobile?this.jukebox&&(this.jukebox.player.pause(),this.jukebox.player.setVolume(0.01)):ig.music.volume=0;
this.muted=!0
},unmute:function(){
this._unMuteSounds();
if(ig.ua.mobile){
if(this.jukebox){
this.jukebox.player.resume(0);
var b=this.musicVolume;
0==b&&(b=0.01);
this.jukebox.player.setVolume(b)
}
}else ig.music.volume=this.musicVolume;
this.muted=
!1
},setupWindowHandler:function(){
"true"===getQueryVariable("webview")?($(window).focus(function(){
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
},
initSfx:function(){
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
this.addSound(this.voSoundsToLoad[index].name,this.voSoundsToLoad[index].path,
b)
}
},setupDesktopMusic:function(){
ig.music.add("media/audio/music/bgm.*","background")
},setupJukebox:function(){
ig.ua.mobile&&(this.jukebox=new ig.Jukebox,this.stopBackgroundMusic())
},forceLoopBGM:function(){
this.bgmPlaying&&!this.forceMuted&&(this.jukebox&&this.jukebox.player)&&(this.jukebox.player.getCurrentTime()||this.jukebox.player.resume(),this.jukebox.player.settings.spritemap.music&&this.jukebox.player.settings.spritemap.music.loop?this.jukebox.player.getCurrentTime()>=this.jukebox.player.settings.spritemap.music.end&&
this.jukebox.player.resume(this.jukebox.player.settings.spritemap.music.start):this.jukebox.player.isPlaying&&this.jukebox.player.isPlaying.loop?this.jukebox.player.getCurrentTime()>=this.jukebox.player.isPlaying.end&&this.jukebox.player.resume(this.jukebox.player.isPlaying.start):this.jukebox.player.backgroundMusic&&this.jukebox.player.backgroundMusic.loop&&this.jukebox.player.getCurrentTime()>=this.jukebox.player.backgroundMusic.end&&this.jukebox.player.resume(this.jukebox.player.backgroundMusic.start))
},
setSfxVolume:function(b){
this.sfxVolume=b;
Howler.volume(this.sfxVolume)
},setMusicVolume:function(b){
this.musicVolume=b;
ig.ua.mobile?this.jukebox&&(b=this.musicVolume,0==b?(this.jukebox.player.setVolume(0.01),this.bgmPlaying&&this.jukebox.player.pause(),this.bgmPlaying=!1):(this.jukebox.player.setVolume(b),this.bgmPlaying||this.jukebox.player.resume(0),this.bgmPlaying=!0)):ig.music.volume=this.musicVolume
}
})
});
ig.baked=!0;

ig.module("impact.impact").requires("dom.ready","impact.loader","impact.system","impact.input","impact.sound","impact.sound-handler").defines(function(){
ig.main=function(b,c,d,e,g,j,n){
ig.system=new ig.System(b,d,e,g,j||1);
ig.input=new ig.Input;
ig.soundManager=new ig.SoundManager;
ig.music=new ig.Music;
ig.ready=!0;
ig.soundHandler=new ig.SoundHandler;
(new (n||ig.Loader)(c,ig.resources)).load()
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
for(var j in this.tiledef)j|0>this.lastSlope&&(this.lastSlope=j|0)
},trace:function(b,c,g,j,n,A){
var p={
collision:{
x:!1,y:!1,slope:!1
},pos:{
x:b,y:c
},tile:{
x:0,y:0
}
},t=Math.ceil(Math.max(Math.abs(g),Math.abs(j))/this.tilesize);
if(1<t)for(var v=g/t,l=j/t,m=0;
m<t&&(v||l)&&!(this._traceStep(p,
b,c,v,l,n,A,g,j,m),b=p.pos.x,c=p.pos.y,p.collision.x&&(g=v=0),p.collision.y&&(j=l=0),p.collision.slope);
m++);
else this._traceStep(p,b,c,g,j,n,A,g,j,0);
return p
},_traceStep:function(b,c,g,j,n,A,p,t,v,l){
b.pos.x+=j;
b.pos.y+=n;
var m=0;
if(j){
var q=0<j?A:0,B=0>j?this.tilesize:0,m=Math.max(Math.floor(g/this.tilesize),0),O=Math.min(Math.ceil((g+p)/this.tilesize),this.height);
j=Math.floor((b.pos.x+q)/this.tilesize);
var G=Math.floor((c+q)/this.tilesize);
if(0<l||j==G||0>G||G>=this.width)G=-1;
if(0<=j&&j<this.width)for(var K=
m;
K<O&&!(-1!=G&&(m=this.data[K][G],1<m&&m<=this.lastSlope&&this._checkTileDef(b,m,c,g,t,v,A,p,G,K)));
K++)if(m=this.data[K][j],1==m||m>this.lastSlope||1<m&&this._checkTileDef(b,m,c,g,t,v,A,p,j,K)){
if(1<m&&m<=this.lastSlope&&b.collision.slope)break;
b.collision.x=!0;
b.tile.x=m;
c=b.pos.x=j*this.tilesize-q+B;
t=0;
break
}
}if(n){
q=0<n?p:0;
n=0>n?this.tilesize:0;
m=Math.max(Math.floor(b.pos.x/this.tilesize),0);
B=Math.min(Math.ceil((b.pos.x+A)/this.tilesize),this.width);
K=Math.floor((b.pos.y+q)/this.tilesize);

O=Math.floor((g+q)/this.tilesize);
if(0<l||K==O||0>O||O>=this.height)O=-1;
if(0<=K&&K<this.height)for(j=m;
j<B&&!(-1!=O&&(m=this.data[O][j],1<m&&m<=this.lastSlope&&this._checkTileDef(b,m,c,g,t,v,A,p,j,O)));
j++)if(m=this.data[K][j],1==m||m>this.lastSlope||1<m&&this._checkTileDef(b,m,c,g,t,v,A,p,j,K)){
if(1<m&&m<=this.lastSlope&&b.collision.slope)break;
b.collision.y=!0;
b.tile.y=m;
b.pos.y=K*this.tilesize-q+n;
break
}
}
},_checkTileDef:function(b,c,g,j,n,A,p,t,v,l){
var m=this.tiledef[c];
if(!m)return!1;
c=(m[2]-
m[0])*this.tilesize;
var q=(m[3]-m[1])*this.tilesize,B=m[4];
p=g+n+(0>q?p:0)-(v+m[0])*this.tilesize;
t=j+A+(0<c?t:0)-(l+m[1])*this.tilesize;
if(0<c*t-q*p){
if(0>n*-q+A*c)return B;
v=Math.sqrt(c*c+q*q);
l=q/v;
v=-c/v;
var O=p*l+t*v,m=l*O,O=v*O;
if(m*m+O*O>=n*n+A*A)return B||0.5>c*(t-A)-q*(p-n);
b.pos.x=g+n-m;
b.pos.y=j+A-O;
b.collision.slope={
x:c,y:q,nx:l,ny:v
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
trace:function(b,c,g,j){
return{
collision:{
x:!1,y:!1,slope:!1
},pos:{
x:b+g,y:c+j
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
for(var j=0;
j<d;
j++)this.preRenderedChunks[g][j]=this.preRenderChunk(j,g,j==d-1?b-j*this.chunkSize:this.chunkSize,g==e-1?c-g*this.chunkSize:this.chunkSize)
}
},preRenderChunk:function(b,
c,d,e){
var g=d/this.tilesize/ig.system.scale+1,j=e/this.tilesize/ig.system.scale+1,n=b*this.chunkSize/ig.system.scale%this.tilesize,A=c*this.chunkSize/ig.system.scale%this.tilesize;
b=Math.floor(b*this.chunkSize/this.tilesize/ig.system.scale);
c=Math.floor(c*this.chunkSize/this.tilesize/ig.system.scale);
var p=ig.$new("canvas");
p.width=d;
p.height=e;
d=ig.system.context;
ig.system.context=p.getContext("2d");
for(e=0;
e<g;
e++)for(var t=0;
t<j;
t++)if(e+b<this.width&&t+c<this.height){
var v=this.data[t+c][e+b];

v&&this.tiles.drawTile(e*this.tilesize-n,t*this.tilesize-A,v-1,this.tilesize)
}ig.system.context=d;
return p
},draw:function(){
this.tiles.loaded&&this.enabled&&(this.preRender?this.drawPreRendered():this.drawTiled())
},drawPreRendered:function(){
this.preRenderedChunks||this.preRenderMapToChunks();
var b=ig.system.getDrawPos(this.scroll.x),c=ig.system.getDrawPos(this.scroll.y);
this.repeat&&(b%=this.width*this.tilesize*ig.system.scale,c%=this.height*this.tilesize*ig.system.scale);
var d=Math.max(Math.floor(b/
this.chunkSize),0),e=Math.max(Math.floor(c/this.chunkSize),0),g=Math.ceil((b+ig.system.realWidth)/this.chunkSize),j=Math.ceil((c+ig.system.realHeight)/this.chunkSize),n=this.preRenderedChunks[0].length,A=this.preRenderedChunks.length;
this.repeat||(g=Math.min(g,n),j=Math.min(j,A));
for(var p=0;
e<j;
e++){
for(var t=0,v=d;
v<g;
v++){
var l=this.preRenderedChunks[e%A][v%n],m=-b+v*this.chunkSize-t,q=-c+e*this.chunkSize-p;
ig.system.context.drawImage(l,m,q);
ig.Image.drawCount++;
this.debugChunks&&(ig.system.context.strokeStyle=
"#f0f",ig.system.context.strokeRect(m,q,this.chunkSize,this.chunkSize));
this.repeat&&l.width<this.chunkSize&&m+l.width<ig.system.realWidth&&(t=this.chunkSize-l.width,g++)
}this.repeat&&l.height<this.chunkSize&&q+l.height<ig.system.realHeight&&(p=this.chunkSize-l.height,j++)
}
},drawTiled:function(){
for(var b=0,c=null,d=(this.scroll.x/this.tilesize).toInt(),e=(this.scroll.y/this.tilesize).toInt(),g=this.scroll.x%this.tilesize,j=this.scroll.y%this.tilesize,n=-g-this.tilesize,g=ig.system.width+this.tilesize-
g,A=ig.system.height+this.tilesize-j,p=-1,j=-j-this.tilesize;
j<A;
p++,j+=this.tilesize){
var t=p+e;
if(t>=this.height||0>t){
if(!this.repeat)continue;
t=0<t?t%this.height:(t+1)%this.height+this.height-1
}for(var v=-1,l=n;
l<g;
v++,l+=this.tilesize){
b=v+d;
if(b>=this.width||0>b){
if(!this.repeat)continue;
b=0<b?b%this.width:(b+1)%this.width+this.width-1
}if(b=this.data[t][b])(c=this.anims[b-1])?c.draw(l,j):this.tiles.drawTile(l,j,b-1,this.tilesize)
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

},g=Math.floor(d.pos.y/this.cellSize),j=Math.floor((d.pos.x+d.size.x)/this.cellSize)+1,n=Math.floor((d.pos.y+d.size.y)/this.cellSize)+1,A=Math.floor(d.pos.x/this.cellSize);
A<j;
A++)for(var p=g;
p<n;
p++)if(b[A])if(b[A][p]){
for(var t=b[A][p],v=0;
v<t.length;
v++)d.touches(t[v])&&!e[t[v].id]&&(e[t[v].id]=!0,ig.Entity.checkPair(d,t[v]));
t.push(d)
}else b[A][p]=[d];
else b[A]={

},b[A][p]=[d]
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
j=g.getContext("2d"),n=c.tiles.width*e,A=c.tiles.height*e,p=n/c.tilesize;
j.drawImage(c.tiles.data,0,0,n,A,0,0,p,A/c.tilesize);
j=ig.$new("canvas");
j.width=c.width*e;
j.height=c.height*e;
var t=j.getContext("2d");
ig.game.clearColor&&(t.fillStyle=ig.game.clearColor,t.fillRect(0,0,n,A));
for(A=n=0;
A<c.width;
A++)for(var v=0;
v<c.height;
v++)(n=c.data[v][A])&&t.drawImage(g,Math.floor((n-1)*e%p),Math.floor((n-1)*e/p)*e,e,e,A*e,v*e,e,e);
g=ig.$new("div");
g.className="ig_debug_map_container";
g.style.width=c.width*
e+"px";
g.style.height=c.height*e+"px";
p=ig.$new("div");
p.className="ig_debug_map_screen";
p.style.width=ig.system.width/c.tilesize*e-2+"px";
p.style.height=ig.system.height/c.tilesize*e-2+"px";
this.mapScreens[d]=p;
g.appendChild(j);
g.appendChild(p);
b.container.appendChild(g)
},afterRun:function(){
for(var b=ig.system.scale,c=0;
c<this.maps.length;
c++){
var d=this.maps[c],e=this.mapScreens[c];
if(d&&e){
var g=d.scroll.x/d.tilesize,j=d.scroll.y/d.tilesize;
d.repeat&&(g%=d.width,j%=d.height);
e.style.left=g*b+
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
var g=ig.$new("span");
g.className="ig_debug_legend_number";
g.appendChild(document.createTextNode("0"));
var j=ig.$new("span");
j.className="ig_debug_legend";
j.appendChild(e);
j.appendChild(document.createTextNode(c+" ("));
j.appendChild(g);
j.appendChild(document.createTextNode("ms)"));
this.container.appendChild(j);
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
loadingBg:new ig.Image("media/graphics/game/mainmenu/mainmenubg.png"),loadingBarFrameImage:new ig.Image("media/graphics/game/ui/loadbarframe.png"),loadingBarImage:new ig.Image("media/graphics/game/ui/loadbar.png"),init:function(b,c){
this.parent(b,c);
ig.ua.mobile&&_SETTINGS.Ad.Mobile.Preroll.Enabled&&MobileAdInGamePreroll.Initialize();
ig.system.context.font="18px gillsans, Helvetica, Verdana"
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
this.loadingBg.draw(0,0);
var b,c,d;
b=403;
d=0.5*ig.system.width-b/2;
c=420;
this.loadingBarImage.draw(d,c,0,0,b*this._drawStatus,31);
this.loadingBarFrameImage.draw(d,c);
ig.system.context.fillStyle="#ffffff";
ig.system.context.font="24px gillsans, Helvetica, Verdana";
ig.ua.mobile&&
(ig.system.context.font="24px Helvetica, Verdana");
var e=_STRINGS.Loading.Loading;
b=ig.system.context.measureText(e).width;
c=ig.system.context.measureText("m").width;
d=ig.system.width/2-b/2;
ig.system.context.fillText(e,d,420-c/3)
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

},j={

},n={

},A=0,p=!1,t=!1,v=!1;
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
v=b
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
A=0;
-1==b.tweens.indexOf(this)&&b.tweens.push(this);
t=!0;
p=new ig.Timer;
for(var d in c)this.initEnd(d,c,j);
for(d in j)this.initStart(d,j,b,g),this.initDelta(d,n,b,j)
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
if(!t)return!1;
if(this.delay){
if(p.delta()<this.delay)return;
this.delay=0;
p.reset()
}if(this.paused||this.complete)return!1;
var c=(p.delta()+A)/this.duration,c=1<c?1:c,d=this.easing(c);
for(property in n)this.propUpdate(property,b,g,n,d);
if(1<=c){
if(0==this.loopNum||
!this.loop){
this.complete=!0;
if(this.onComplete)this.onComplete();
v&&v.start();
return!1
}if(this.loop==ig.Tween.Loop.Revert){
for(property in g)this.propSet(property,g,b);
A=0;
p.reset();
-1!=this.loopNum&&this.loopNum--
}else if(this.loop==ig.Tween.Loop.Reverse){
c={

};
d={

};
ig.merge(c,j);
ig.merge(d,g);
ig.merge(g,c);
ig.merge(j,d);
for(property in j)this.initDelta(property,n,b,j);
A=0;
p.reset();
-1!=this.loopNum&&this.loopNum--
}
}
};
this.pause=function(){
this.paused=!0;
A+=p.delta()
};
this.resume=function(){
this.paused=
!1;
p.reset()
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
resources:["media/audio/music/bgm.mp3","media/audio/music/bgm.ogg"],autoplay:"music",spritemap:{
music:{
start:0,end:61.84,loop:!0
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
var g=ig.$new("div");
g.id=b;
document.body.appendChild(g);
$("#"+g.id).css("float","left");
$("#"+g.id).css("position","absolute");
if(ig.ua.mobile){
var j=window.innerHeight/mobileHeight,n=window.innerWidth/mobileWidth;
$("#"+g.id).css("left",this.pos.x*n);
$("#"+g.id).css("top",this.pos.y*j);
$("#"+g.id).css("width",this.size.x*n);
$("#"+g.id).css("height",this.size.y*j)
}else j=w/2-destW/2,n=h/2-destH/2,console.log(j,n),$("#"+g.id).css("left",j+this.pos.x*multiplier),$("#"+g.id).css("top",n+this.pos.y*
multiplier),$("#"+g.id).css("width",this.size.x*multiplier),$("#"+g.id).css("height",this.size.y*multiplier);
e?$("#"+g.id).html("<a target='_blank' href='"+c+"'><img style='width:100%;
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
var g=ig.$new("div");
g.id=b;
document.body.appendChild(g);
$("#"+g.id).css("float","left");
$("#"+g.id).css("position","absolute");
if(ig.ua.mobile){
var j=window.innerHeight/mobileHeight,n=window.innerWidth/
mobileWidth;
$("#"+g.id).css("left",this.pos.x*n);
$("#"+g.id).css("top",this.pos.y*j);
$("#"+g.id).css("width",this.size.x*n);
$("#"+g.id).css("height",this.size.y*j)
}else j=w/2-destW/2,n=h/2-destH/2,console.log(j,n),$("#"+g.id).css("left",j+this.pos.x*multiplier),$("#"+g.id).css("top",n+this.pos.y*multiplier),$("#"+g.id).css("width",this.size.x*multiplier),$("#"+g.id).css("height",this.size.y*multiplier);
e?$("#"+g.id).html("<a target='_blank' href='"+c+"'><img style='width:100%;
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
size:{
x:175,y:60
},zIndex:750,type:ig.Entity.TYPE.B,animSheet:new ig.AnimationSheet("media/graphics/game/mainmenu/more.png",175,60),init:function(b,c,d){
this.parent(b,c,d);
this.addAnim("down",0.1,[0]);
this.addAnim("over",0.1,[1]);
this.addAnim("up",0.1,[2]);
this.currentAnim=this.anims.up
},ready:function(){
setTimeout(this.spawnDiv(),5)
},spawnDiv:function(){
this.canSpawnDiv||
(this.canSpawnDiv=!0,_SETTINGS.MoreGames.Enabled?this.checkClickableLayer(this.divLayerName?this.divLayerName:"more-games",_SETTINGS.MoreGames.Link,!0):this.kill())
},doesClickableLayerExist:function(b){
for(k in dynamicClickableEntityDivs)if(k==b)return console.log("clickable layer already exists ..."),!0;
console.log("doesnt exist yet ...");
return!1
},checkClickableLayer:function(b,c,d){
"undefined"==typeof wm&&(this.doesClickableLayerExist(b)?(ig.game.showOverlay([b]),$("#"+b).find("[href]").attr("href",
c)):this.createClickableOutboundLayer(b,c,"media/graphics/misc/invisible.png",d))
},createClickableOutboundLayer:function(b,c,d,e){
var g=ig.$new("div");
g.id=b;
document.body.appendChild(g);
$("#"+g.id).css("float","left");
$("#"+g.id).css("position","absolute");
if(ig.ua.mobile){
var j=window.innerHeight/mobileHeight,n=window.innerWidth/mobileWidth;
$("#"+g.id).css("left",this.pos.x*n);
$("#"+g.id).css("top",this.pos.y*j);
$("#"+g.id).css("width",this.size.x*n);
$("#"+g.id).css("height",this.size.y*j)
}else j=
document.getElementById("game").offsetLeft,n=document.getElementById("game").offsetTop,$("#"+g.id).css("left",j+this.pos.x*multiplier),$("#"+g.id).css("top",n+this.pos.y*multiplier),$("#"+g.id).css("width",this.size.x*multiplier),$("#"+g.id).css("height",this.size.y*multiplier);
e?$("#"+g.id).html("<a target='_blank' href='"+c+"'><img style='width:100%;
height:100%' src='"+d+"'></a>"):$("#"+g.id).html("<a href='"+c+"'><img style='width:100%;
height:100%' src='"+d+"'></a>");
dynamicClickableEntityDivs[b]=
{

};
dynamicClickableEntityDivs[b].width=this.size.x*multiplier;
dynamicClickableEntityDivs[b].height=this.size.y*multiplier;
dynamicClickableEntityDivs[b].entity_pos_x=this.pos.x;
dynamicClickableEntityDivs[b].entity_pos_y=this.pos.y
},hide:function(){
var b="more-games";
this.divLayerName&&(b=this.divLayerName);
document.getElementById(b).style.visibility="hidden";
$("#"+b).hide()
},show:function(){
var b="more-games";
this.divLayerName&&(b=this.divLayerName);
document.getElementById(b).style.visibility="visible";

$("#"+b).show()
},clicking:function(){
this.currentAnim=this.anims.down
},released:function(){
this.currentAnim=this.anims.up
},over:function(){

},leave:function(){
this.currentAnim=this.anims.up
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
for(var e=0,g=1;
48>=g;
g+=1)b.lineTo(0+800*Math.cos(2*g*Math.PI/48),0+800*Math.sin(2*g*Math.PI/48)),e++,2==e&&(e=0,b.lineTo(0,0));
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
var g=ig.$new("div");
g.id=b;
document.body.appendChild(g);
$("#"+g.id).css("float","left");
$("#"+g.id).css("width",this.size.x*multiplier);
$("#"+g.id).css("height",this.size.y*multiplier);
$("#"+g.id).css("position","absolute");
var j=w/2-destW/2,n=h/
2-destH/2;
w==mobileWidth?($("#"+g.id).css("left",this.pos.x),$("#"+g.id).css("top",this.pos.y)):($("#"+g.id).css("left",j+this.pos.x*multiplier),$("#"+g.id).css("top",n+this.pos.y*multiplier));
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
type:"EntityOpeningKitty",x:520,y:212
}],layer:[]
}
});
ig.baked=!0;

ig.module("game.entities.window-options").requires("impact.entity").defines(function(){
EntityWindowOptions=ig.Entity.extend({
size:{
x:480,y:640
},zIndex:1E3,type:ig.Entity.TYPE.B,bgImage:new ig.Image("media/graphics/game/mainmenu/optionsbg.png"),closeButton:null,control:null,musicButton:null,soundButton:null,init:function(b,c,d){
this.parent(b,c,d);
this.closeButton=ig.game.spawnEntity(EntityWindowOptionsClose,362,198);
this.closeButton.control=this;
this.musicButton=ig.game.spawnEntity(EntityWindowOptionsMusic,
55,290);
this.soundButton=ig.game.spawnEntity(EntityWindowOptionsSound,55,370);
ig.game.sortEntitiesDeferred()
},ready:function(){
this.control=ig.game.getEntitiesByType(EntityHomeControl)[0]
},draw:function(){
this.bgImage.draw(this.pos.x-this.offset.x-ig.game._rscreen.x,this.pos.y-this.offset.y-ig.game._rscreen.y)
},close:function(){
this.control.closeOptions();
this.kill()
},kill:function(){
this.musicButton.kill();
this.soundButton.kill();
this.closeButton.kill();
this.parent()
}
});
EntityWindowOptionsMusic=
ig.Entity.extend({
size:{
x:372,y:57
},zIndex:1100,type:ig.Entity.TYPE.B,control:null,init:function(b,c,d){
this.parent(b,c,d)
},ready:function(){

},draw:function(){
this.parent();
ig.system.context.fillStyle="#ffffff";
ig.system.context.font="48px gillsans, Helvetica, Verdana";
var b="MUSIC ON";
0==ig.soundHandler.musicVolume&&(b="MUSIC OFF");
var c=ig.system.context.measureText(b).width,d=ig.system.context.measureText("m").width;
ig.system.context.fillText(b,this.pos.x+this.size.x/2-c/2,this.pos.y+this.size.y/
2+d/2)
},clicking:function(){

},released:function(){
0==ig.soundHandler.musicVolume?(ig.soundHandler.setMusicVolume(1),ig.soundHandler.playBackgroundMusic()):(ig.soundHandler.setMusicVolume(0),ig.soundHandler.stopBackgroundMusic());
ig.game.savePlayerStats();
ig.soundHandler.playSound(ig.soundHandler.SOUNDID.button)
},over:function(){

},leave:function(){

}
});
EntityWindowOptionsSound=ig.Entity.extend({
size:{
x:372,y:57
},zIndex:1100,type:ig.Entity.TYPE.B,control:null,init:function(b,c,d){
this.parent(b,c,d)
},
ready:function(){

},draw:function(){
this.parent();
ig.system.context.fillStyle="#ffffff";
ig.system.context.font="48px gillsans, Helvetica, Verdana";
var b="SOUND ON";
0==ig.soundHandler.sfxVolume&&(b="SOUND OFF");
var c=ig.system.context.measureText(b).width,d=ig.system.context.measureText("m").width;
ig.system.context.fillText(b,this.pos.x+this.size.x/2-c/2,this.pos.y+this.size.y/2+d/2)
},clicking:function(){

},released:function(){
0==ig.soundHandler.sfxVolume?ig.soundHandler.setSfxVolume(1):ig.soundHandler.setSfxVolume(0);

ig.game.savePlayerStats();
ig.soundHandler.playSound(ig.soundHandler.SOUNDID.button)
},over:function(){

},leave:function(){

}
})
});
ig.baked=!0;

ig.module("game.entities.window-options-close").requires("impact.entity").defines(function(){
EntityWindowOptionsClose=ig.Entity.extend({
size:{
x:69,y:69
},zIndex:1100,type:ig.Entity.TYPE.B,animSheet:new ig.AnimationSheet("media/graphics/game/mainmenu/close.png",69,69),control:null,init:function(b,c,d){
this.parent(b,c,d);
this.addAnim("down",0.1,[0]);
this.addAnim("over",0.1,[1]);
this.addAnim("up",0.1,[2]);
this.currentAnim=this.anims.up
},ready:function(){
this.control=ig.game.getEntitiesByType(EntityWindowOptions)[0]
},
clicking:function(){
this.currentAnim=this.anims.down
},released:function(){
this.currentAnim=this.anims.over;
this.control.close();
ig.soundHandler.playSound(ig.soundHandler.SOUNDID.button)
},over:function(){
this.currentAnim=this.anims.over
},leave:function(){
this.currentAnim=this.anims.up
}
})
});
ig.baked=!0;

ig.module("game.entities.window-tutorial").requires("impact.entity").defines(function(){
EntityWindowTutorial=ig.Entity.extend({
size:{
x:480,y:640
},zIndex:1E3,type:ig.Entity.TYPE.B,bgImage:new ig.Image("media/graphics/game/mainmenu/tutorialbg.png"),closeButton:null,tickButton:null,control:null,init:function(b,c,d){
this.parent(b,c,d);
this.closeButton=ig.game.spawnEntity(EntityWindowTutorialClose,140,360);
this.closeButton.control=this;
this.tickButton=ig.game.spawnEntity(EntityWindowTutorialTick,280,360);

this.tickButton.control=this;
ig.game.sortEntitiesDeferred()
},ready:function(){
this.control=ig.game.getEntitiesByType(EntityHomeControl)[0]
},draw:function(){
this.bgImage.draw(this.pos.x-this.offset.x-ig.game._rscreen.x,this.pos.y-this.offset.y-ig.game._rscreen.y);
ig.system.context.fillStyle="#ffffff";
ig.system.context.font="24px gillsans, Helvetica, Verdana";
ig.ua.mobile&&(ig.system.context.font="24px Helvetica, Verdana");
var b=_STRINGS.UI.Tutorial,c=ig.system.context.measureText(b).width,d=ig.system.context.measureText("m").width;

ig.system.context.fillText(b,this.pos.x+this.size.x/2-c/2,this.pos.y+this.size.y/2+d/2)
},close:function(){
this.control.closeTutorial();
this.kill()
},playGame:function(){
ig.game.director.jumpTo(LevelGame)
},playTutorial:function(){
ig.game.director.jumpTo(LevelTutorial)
},kill:function(){
this.tickButton.kill();
this.closeButton.kill();
this.parent()
}
});
EntityWindowTutorialClose=ig.Entity.extend({
size:{
x:69,y:69
},zIndex:1100,type:ig.Entity.TYPE.B,animSheet:new ig.AnimationSheet("media/graphics/game/mainmenu/close.png",
69,69),control:null,init:function(b,c,d){
this.parent(b,c,d);
this.addAnim("down",0.1,[0]);
this.addAnim("over",0.1,[1]);
this.addAnim("up",0.1,[2]);
this.currentAnim=this.anims.up
},ready:function(){
this.control=ig.game.getEntitiesByType(EntityWindowTutorial)[0]
},clicking:function(){
this.currentAnim=this.anims.down
},released:function(){
this.currentAnim=this.anims.over;
this.control.playGame();
ig.soundHandler.playSound(ig.soundHandler.SOUNDID.button)
},over:function(){
this.currentAnim=this.anims.over
},leave:function(){
this.currentAnim=
this.anims.up
}
});
EntityWindowTutorialTick=ig.Entity.extend({
size:{
x:69,y:69
},zIndex:1100,type:ig.Entity.TYPE.B,animSheet:new ig.AnimationSheet("media/graphics/game/mainmenu/tick.png",69,69),control:null,init:function(b,c,d){
this.parent(b,c,d);
this.addAnim("down",0.1,[0]);
this.addAnim("over",0.1,[1]);
this.addAnim("up",0.1,[2]);
this.currentAnim=this.anims.up
},ready:function(){
this.control=ig.game.getEntitiesByType(EntityWindowTutorial)[0]
},clicking:function(){
this.currentAnim=this.anims.down
},released:function(){
this.currentAnim=
this.anims.over;
this.control.playTutorial();
ig.soundHandler.playSound(ig.soundHandler.SOUNDID.button)
},over:function(){
this.currentAnim=this.anims.over
},leave:function(){
this.currentAnim=this.anims.up
}
})
});
ig.baked=!0;

ig.module("game.entities.home-control").requires("impact.entity","game.entities.window-options","game.entities.window-tutorial").defines(function(){
EntityHomeControl=ig.Entity.extend({
zIndex:100,bgImage:new ig.Image("media/graphics/game/mainmenu/mainmenubg.png"),moregames:null,options:null,tutorial:null,init:function(b,c,d){
this.parent(b,c,d);
ig.soundHandler.bgmPlaying||ig.soundHandler.playBackgroundMusic()
},ready:function(){
this.moregames=ig.game.getEntitiesByType(EntityButtonMoreGames)[0];
0<ig.soundHandler.musicVolume?
ig.soundHandler.bgmPlaying||ig.soundHandler.playBackgroundMusic():ig.soundHandler.stopBackgroundMusic()
},draw:function(){
this.bgImage.draw(this.pos.x-this.offset.x-ig.game._rscreen.x,this.pos.y-this.offset.y-ig.game._rscreen.y)
},showOptions:function(){
this.options=ig.game.spawnEntity(EntityWindowOptions,0,0);
this.options.control=this;
ig.game.sortEntitiesDeferred();
this.moregames.hide()
},closeOptions:function(){
this.options.kill();
ig.game.sortEntitiesDeferred();
this.moregames.show()
},showTutorial:function(){
this.tutorial=
ig.game.spawnEntity(EntityWindowTutorial,0,0);
this.tutorial.control=this;
ig.game.sortEntitiesDeferred();
this.moregames.hide()
}
})
});
ig.baked=!0;

ig.module("game.entities.button-options").requires("impact.entity").defines(function(){
EntityButtonOptions=ig.Entity.extend({
size:{
x:175,y:61
},zIndex:750,type:ig.Entity.TYPE.B,animSheet:new ig.AnimationSheet("media/graphics/game/mainmenu/options.png",175,61),control:null,init:function(b,c,d){
this.parent(b,c,d);
this.addAnim("down",0.1,[0]);
this.addAnim("over",0.1,[1]);
this.addAnim("up",0.1,[2]);
this.currentAnim=this.anims.up
},ready:function(){
this.control=ig.game.getEntitiesByType(EntityHomeControl)[0]
},
clicking:function(){
this.currentAnim=this.anims.down
},released:function(){
this.currentAnim=this.anims.over;
this.control.showOptions();
ig.soundHandler.playSound(ig.soundHandler.SOUNDID.button)
},over:function(){
this.currentAnim=this.anims.over
},leave:function(){
this.currentAnim=this.anims.up
}
})
});
ig.baked=!0;

ig.module("game.entities.button-play").requires("impact.entity").defines(function(){
EntityButtonPlay=ig.Entity.extend({
size:{
x:172,y:172
},zIndex:750,type:ig.Entity.TYPE.B,animSheet:new ig.AnimationSheet("media/graphics/game/mainmenu/play.png",172,172),control:null,init:function(b,c,d){
this.parent(b,c,d);
this.addAnim("down",0.1,[0]);
this.addAnim("over",0.1,[1]);
this.addAnim("up",0.1,[2]);
this.currentAnim=this.anims.up
},ready:function(){
this.control=ig.game.getEntitiesByType(EntityHomeControl)[0]
},
clicking:function(){
this.currentAnim=this.anims.down
},released:function(){
this.currentAnim=this.anims.over;
this.control.showTutorial();
ig.soundHandler.playSound(ig.soundHandler.SOUNDID.button)
},over:function(){
this.currentAnim=this.anims.over
},leave:function(){
this.currentAnim=this.anims.up
}
})
});
ig.baked=!0;

ig.module("game.levels.home").requires("impact.image","game.entities.home-control","game.entities.button-more-games","game.entities.button-options","game.entities.button-play","game.entities.pointer-selector").defines(function(){
LevelHome={
entities:[{
type:"EntityHomeControl",x:0,y:0
},{
type:"EntityButtonMoreGames",x:20,y:544
},{
type:"EntityButtonOptions",x:277,y:544
},{
type:"EntityButtonPlay",x:154,y:366
},{
type:"EntityPointerSelector",x:0,y:0
}],layer:[]
}
});
ig.baked=!0;

ig.module("game.entities.game-wall").requires("impact.entity").defines(function(){
EntityGameWall=ig.Entity.extend({
zIndex:800,wallImage:[new ig.Image("media/graphics/game/game/wall.png"),new ig.Image("media/graphics/game/game/wall-hit/wall-hit1.png"),new ig.Image("media/graphics/game/game/wall-hit/wall-hit2.png"),new ig.Image("media/graphics/game/game/wall-hit/wall-hit3.png"),new ig.Image("media/graphics/game/game/wall-hit/wall-hit4.png"),new ig.Image("media/graphics/game/game/wall-hit/wall-hit5.png"),
new ig.Image("media/graphics/game/game/wall-hit/wall-hit6.png")],fgImage:new ig.Image("media/graphics/game/game/gamebg2.png"),frame:0,frameInterval:0.042,frameTime:0,init:function(b,c,d){
this.parent(b,c,d)
},ready:function(){
this.control=ig.game.getEntitiesByType(EntityGameControl)[0];
null==this.control&&(this.control=ig.game.getEntitiesByType(EntityTutorialControl)[0])
},draw:function(){
this.wallImage[this.frame].draw(this.pos.x-this.offset.x-ig.game._rscreen.x,this.pos.y-this.offset.y-ig.game._rscreen.y);

this.fgImage.draw(this.pos.x-this.offset.x-ig.game._rscreen.x,this.pos.y-this.offset.y-ig.game._rscreen.y)
},update:function(){
1<=this.frame&&(this.frameTime+=ig.system.tick,this.frameTime>=this.frameInterval&&(this.frameTime-=this.frameInterval,this.frame+=1,this.frame>=this.wallImage.length&&(this.frame=0)))
},hit:function(b){
this.frame=1;
this.frameTime=0;
null==b&&this.control.takeDamage(5)
}
})
});
ig.baked=!0;

ig.module("game.entities.game-ui").requires("impact.entity").defines(function(){
EntityGameUi=ig.Entity.extend({
zIndex:1E3,swordSheet:new ig.AnimationSheet("media/graphics/game/game/enemies/sword.png",256,128),swordOffset:{
x:67,y:78
},wizardSheet:new ig.AnimationSheet("media/graphics/game/game/enemies/wizard.png",256,128),wizardOffset:{
x:88,y:107
},bowSheet:new ig.AnimationSheet("media/graphics/game/game/enemies/bow.png",128,128),bowOffset:{
x:53,y:76
},bomberSheet:new ig.AnimationSheet("media/graphics/game/game/enemies/bomber.png",
128,128),bomberOffset:{
x:61,y:75
},fireSheet:new ig.AnimationSheet("media/graphics/game/ui/fire.png",98,59),fireAnimUp:null,fireAnimOver:null,fireAnimDown:null,fireAnim:null,fireRect:{
x:6,y:581,w:98,h:59
},fireOverlaySheet:new ig.AnimationSheet("media/graphics/game/ui/fire-overlay.png",98,59),fireOverlayAnimUp:null,fireOverlayAnimOver:null,fireOverlayAnimDown:null,fireOverlayAnim:null,lightningSheet:new ig.AnimationSheet("media/graphics/game/ui/lightning.png",96,57),lightningAnimUp:null,lightningAnimOver:null,
lightningAnimDown:null,lightningAnim:null,lightningRect:{
x:99,y:583,w:96,h:57
},lightningOverlaySheet:new ig.AnimationSheet("media/graphics/game/ui/lightning-overlay.png",96,57),lightningOverlayAnimUp:null,lightningOverlayAnimOver:null,lightningOverlayAnimDown:null,lightningOverlayAnim:null,arrowsSheet:new ig.AnimationSheet("media/graphics/game/ui/arrows.png",98,63),arrowsAnimUp:null,arrowsAnimOver:null,arrowsAnimDown:null,arrowsAnim:null,arrowsRect:{
x:191,y:578,w:98,h:63
},arrowsOverlaySheet:new ig.AnimationSheet("media/graphics/game/ui/arrows-overlay.png",
98,63),arrowsOverlayAnimUp:null,arrowsOverlayAnimOver:null,arrowsOverlayAnimDown:null,arrowsOverlayAnim:null,iceSheet:new ig.AnimationSheet("media/graphics/game/ui/ice.png",97,59),iceAnimUp:null,iceAnimOver:null,iceAnimDown:null,iceAnim:null,iceRect:{
x:284,y:583,w:97,h:59
},iceOverlaySheet:new ig.AnimationSheet("media/graphics/game/ui/ice-overlay.png",97,59),iceOverlayAnimUp:null,iceOverlayAnimOver:null,iceOverlayAnimDown:null,iceOverlayAnim:null,shopSheet:new ig.AnimationSheet("media/graphics/game/ui/shop.png",
95,77),shopAnimUp:null,shopAnimOver:null,shopAnimDown:null,shopAnim:null,shopRect:{
x:382,y:561,w:95,h:77
},pauseSheet:new ig.AnimationSheet("media/graphics/game/ui/pause.png",39,39),pauseAnimUp:null,pauseAnimOver:null,pauseAnimDown:null,pauseAnim:null,pauseRect:{
x:434,y:7,w:39,h:39
},hpframeImage:new ig.Image("media/graphics/game/ui/hpframe.png"),hpbarImage:new ig.Image("media/graphics/game/ui/hpbar.png"),hpheartImage:new ig.Image("media/graphics/game/ui/hpheart.png"),goldRect:{
x:332,y:442,w:97,h:31
},
closeSheet:new ig.AnimationSheet("media/graphics/game/mainmenu/close.png",69,69),closeAnimUp:null,closeAnimOver:null,closeAnimDown:null,closeAnim:null,closeRect:{
x:384,y:72,w:69,h:69
},tickSheet:new ig.AnimationSheet("media/graphics/game/mainmenu/tick.png",69,69),tickAnimUp:null,tickAnimOver:null,tickAnimDown:null,tickAnim:null,tickRect:{
x:405,y:560,w:69,h:69
},addSheet:new ig.AnimationSheet("media/graphics/game/ui/add.png",42,42),addAnimUp:null,addAnimOver:null,addAnimDown:null,addAnim:[null,null,
null,null,null],addRect:[{
x:398,y:169,w:42,h:42
},{
x:398,y:221,w:42,h:42
},{
x:398,y:272,w:42,h:42
},{
x:398,y:320,w:42,h:42
},{
x:398,y:372,w:42,h:42
}],shopbarRect:[{
x:132,y:177,w:255,h:29
},{
x:132,y:227,w:255,h:29
},{
x:132,y:277,w:255,h:29
},{
x:132,y:327,w:255,h:29
},{
x:132,y:377,w:255,h:29
}],shopbar1Image:new ig.Image("media/graphics/game/ui/shopbar1.png"),shopbar2Image:new ig.Image("media/graphics/game/ui/shopbar2.png"),shopbar3Image:new ig.Image("media/graphics/game/ui/shopbar3.png"),shopbgImage:new ig.Image("media/graphics/game/ui/shopbg.png"),
shopframeImage:new ig.Image("media/graphics/game/ui/shopframe.png"),drawShop:!1,gameEndFade:0,swordImage:new ig.Image("media/graphics/game/game/portraits/sword.png"),spearImage:new ig.Image("media/graphics/game/game/portraits/spear.png"),wizardImage:new ig.Image("media/graphics/game/game/portraits/wizard.png"),bowImage:new ig.Image("media/graphics/game/game/portraits/bow.png"),bomberImage:new ig.Image("media/graphics/game/game/portraits/bomber.png"),control:null,pointer:null,init:function(b,c,d){
this.parent(b,
c,d);
this.fireAnimUp=new ig.Animation(this.fireSheet,0.1,[2]);
this.fireAnimOver=new ig.Animation(this.fireSheet,0.1,[1]);
this.fireAnimDown=new ig.Animation(this.fireSheet,0.1,[0]);
this.fireAnim=this.fireAnimUp;
this.fireOverlayAnimUp=new ig.Animation(this.fireOverlaySheet,0.1,[2]);
this.fireOverlayAnimOver=new ig.Animation(this.fireOverlaySheet,0.1,[1]);
this.fireOverlayAnimDown=new ig.Animation(this.fireOverlaySheet,0.1,[0]);
this.fireOverlayAnim=this.fireOverlayAnimUp;
this.lightningAnimUp=new ig.Animation(this.lightningSheet,
0.1,[2]);
this.lightningAnimOver=new ig.Animation(this.lightningSheet,0.1,[1]);
this.lightningAnimDown=new ig.Animation(this.lightningSheet,0.1,[0]);
this.lightningAnim=this.lightningAnimUp;
this.lightningOverlayAnimUp=new ig.Animation(this.lightningOverlaySheet,0.1,[2]);
this.lightningOverlayAnimOver=new ig.Animation(this.lightningOverlaySheet,0.1,[1]);
this.lightningOverlayAnimDown=new ig.Animation(this.lightningOverlaySheet,0.1,[0]);
this.lightningOverlayAnim=this.lightningOverlayAnimUp;
this.arrowsAnimUp=
new ig.Animation(this.arrowsSheet,0.1,[2]);
this.arrowsAnimOver=new ig.Animation(this.arrowsSheet,0.1,[1]);
this.arrowsAnimDown=new ig.Animation(this.arrowsSheet,0.1,[0]);
this.arrowsAnim=this.arrowsAnimUp;
this.arrowsOverlayAnimUp=new ig.Animation(this.arrowsOverlaySheet,0.1,[2]);
this.arrowsOverlayAnimOver=new ig.Animation(this.arrowsOverlaySheet,0.1,[1]);
this.arrowsOverlayAnimDown=new ig.Animation(this.arrowsOverlaySheet,0.1,[0]);
this.arrowsOverlayAnim=this.arrowsOverlayAnimUp;
this.iceAnimUp=new ig.Animation(this.iceSheet,
0.1,[2]);
this.iceAnimOver=new ig.Animation(this.iceSheet,0.1,[1]);
this.iceAnimDown=new ig.Animation(this.iceSheet,0.1,[0]);
this.iceAnim=this.iceAnimUp;
this.iceOverlayAnimUp=new ig.Animation(this.iceOverlaySheet,0.1,[2]);
this.iceOverlayAnimOver=new ig.Animation(this.iceOverlaySheet,0.1,[1]);
this.iceOverlayAnimDown=new ig.Animation(this.iceOverlaySheet,0.1,[0]);
this.iceOverlayAnim=this.iceOverlayAnimUp;
this.shopAnimUp=new ig.Animation(this.shopSheet,0.1,[2]);
this.shopAnimOver=new ig.Animation(this.shopSheet,
0.1,[1]);
this.shopAnimDown=new ig.Animation(this.shopSheet,0.1,[0]);
this.shopAnim=this.shopAnimUp;
this.pauseAnimUp=new ig.Animation(this.pauseSheet,0.1,[2]);
this.pauseAnimOver=new ig.Animation(this.pauseSheet,0.1,[1]);
this.pauseAnimDown=new ig.Animation(this.pauseSheet,0.1,[0]);
this.pauseAnim=this.pauseAnimUp;
this.closeAnimUp=new ig.Animation(this.closeSheet,0.1,[2]);
this.closeAnimOver=new ig.Animation(this.closeSheet,0.1,[1]);
this.closeAnimDown=new ig.Animation(this.closeSheet,0.1,[0]);
this.closeAnim=
this.closeAnimUp;
this.tickAnimUp=new ig.Animation(this.tickSheet,0.1,[2]);
this.tickAnimOver=new ig.Animation(this.tickSheet,0.1,[1]);
this.tickAnimDown=new ig.Animation(this.tickSheet,0.1,[0]);
this.tickAnim=this.tickAnimUp;
this.addAnimUp=new ig.Animation(this.addSheet,0.1,[2]);
this.addAnimOver=new ig.Animation(this.addSheet,0.1,[1]);
this.addAnimDown=new ig.Animation(this.addSheet,0.1,[0]);
for(b=0;
b<this.addAnim.length;
b++)this.addAnim[b]=this.addAnimUp
},ready:function(){
this.control=ig.game.getEntitiesByType(EntityGameControl)[0];

this.pointer=ig.game.getEntitiesByType(EntityPointer)[0];
null==this.control&&(this.control=ig.game.getEntitiesByType(EntityTutorialControl)[0]);
this.control.spellSelected&&0==this.control.selectedSpellId&&(this.fireAnim=this.fireAnimOver,this.fireOverlayAnim=this.fireOverlayAnimOver);
this.control.spellSelected&&1==this.control.selectedSpellId&&(this.lightningAnim=this.lightningAnimOver,this.lightningOverlayAnim=this.lightningOverlayAnimOver);
this.control.spellSelected&&2==this.control.selectedSpellId&&
(this.arrowsAnim=this.arrowsAnimOver,this.arrowsOverlayAnim=this.arrowsOverlayAnimOver);
this.control.spellSelected&&3==this.control.selectedSpellId&&(this.iceAnim=this.iceAnimOver,this.iceOverlayAnim=this.iceOverlayAnimOver)
},draw:function(){
if(this.control.gamePaused){
ig.system.context.globalAlpha=0.5;
ig.system.context.fillStyle="#000000";
ig.system.context.fillRect(0,0,ig.system.width,ig.system.height);
ig.system.context.globalAlpha=1;
ig.system.context.fillStyle="#ffffff";
ig.system.context.font="24px gillsans, Helvetica, Verdana";

ig.ua.mobile&&(ig.system.context.font="24px Helvetica, Verdana");
var b=_STRINGS.UI.Paused,c=ig.system.context.measureText(b).width,d=ig.system.context.measureText("m").width,e=ig.system.width/2-c/2,g=ig.system.height/2+d/3;
ig.system.context.fillText(b,e,g);
if(!isNaN(this.control.gameTime)){
var j=Math.floor(this.control.gameTime/60),b=Math.floor(this.control.gameTime%60);
10>b&&(b="0"+b);
b=_STRINGS.UI.Time+": "+j+":"+b;
c=ig.system.context.measureText(b).width;
d=ig.system.context.measureText("m").width;

e=ig.system.width/2-c/2;
g=ig.system.height/2+d/3+30;
ig.system.context.fillText(b,e,g);
ig.system.context.globalAlpha=0.75;
e=this.fireRect.x+this.fireRect.w/2;
g=this.fireRect.y-80;
this.bowSheet.image.draw(e-this.bowOffset.x,g-0.75*this.bowOffset.y,0,0,this.bowSheet.width,this.bowSheet.height);
j=ig.system.context;
ig.system.context.globalAlpha=0.75;
j.fillStyle="#ffffff";
j.beginPath();
j.moveTo(e,g+20);
j.lineTo(e-10,g+30);
j.lineTo(e+10,g+30);
j.closePath();
j.fill();
j.strokeStyle="#ffffff";
j.lineWidth=10;

j.beginPath();
j.moveTo(e,g+30);
j.lineTo(e,g+40);
j.stroke();
j.beginPath();
j.moveTo(e,g+60);
j.lineTo(e,g+70);
j.stroke();
j.font="14px gillsans, Helvetica, Verdana";
ig.ua.mobile&&(ig.system.context.font="14px Helvetica, Verdana");
b=_STRINGS.UI.Defeats;
c=ig.system.context.measureText(b).width;
d=ig.system.context.measureText("m").width;
j.fillText(b,e-c/2,g+50+d/2);
e=this.arrowsRect.x+this.arrowsRect.w/2;
g=this.fireRect.y-80;
this.wizardSheet.image.draw(e-this.wizardOffset.x,g-0.85*this.wizardOffset.y,0,
0,this.wizardSheet.width,this.wizardSheet.height);
j=ig.system.context;
ig.system.context.globalAlpha=0.75;
j.fillStyle="#ffffff";
j.beginPath();
j.moveTo(e,g+20);
j.lineTo(e-10,g+30);
j.lineTo(e+10,g+30);
j.closePath();
j.fill();
j.strokeStyle="#ffffff";
j.lineWidth=10;
j.beginPath();
j.moveTo(e,g+30);
j.lineTo(e,g+40);
j.stroke();
j.beginPath();
j.moveTo(e,g+60);
j.lineTo(e,g+70);
j.stroke();
j.font="14px gillsans, Helvetica, Verdana";
ig.ua.mobile&&(ig.system.context.font="14px Helvetica, Verdana");
b=_STRINGS.UI.Defeats;

c=ig.system.context.measureText(b).width;
d=ig.system.context.measureText("m").width;
j.fillText(b,e-c/2,g+50+d/2);
e=this.iceRect.x+this.iceRect.w/2;
g=this.fireRect.y-80;
this.bomberSheet.image.draw(e-this.bomberOffset.x,g-0.75*this.bomberOffset.y,0,0,this.bomberSheet.width,this.bomberSheet.height);
j=ig.system.context;
ig.system.context.globalAlpha=0.75;
j.fillStyle="#ffffff";
j.beginPath();
j.moveTo(e,g+20);
j.lineTo(e-10,g+30);
j.lineTo(e+10,g+30);
j.closePath();
j.fill();
j.strokeStyle="#ffffff";
j.lineWidth=
10;
j.beginPath();
j.moveTo(e,g+30);
j.lineTo(e,g+40);
j.stroke();
j.beginPath();
j.moveTo(e,g+60);
j.lineTo(e,g+70);
j.stroke();
j.font="14px gillsans, Helvetica, Verdana";
ig.ua.mobile&&(ig.system.context.font="14px Helvetica, Verdana");
b=_STRINGS.UI.Defeats;
c=ig.system.context.measureText(b).width;
d=ig.system.context.measureText("m").width;
e-=c/2;
g=g+50+d/2;
j.fillText(b,e,g);
e=this.lightningRect.x+this.lightningRect.w/2;
g=this.fireRect.y-80;
this.swordSheet.image.draw(e-this.swordOffset.x,g-0.75*this.swordOffset.y,
0,0,this.swordSheet.width,this.swordSheet.height);
j=ig.system.context;
ig.system.context.globalAlpha=0.75;
j.fillStyle="#ffffff";
j.beginPath();
j.moveTo(e,g+20);
j.lineTo(e-10,g+30);
j.lineTo(e+10,g+30);
j.closePath();
j.fill();
j.strokeStyle="#ffffff";
j.lineWidth=10;
j.beginPath();
j.moveTo(e,g+30);
j.lineTo(e,g+40);
j.stroke();
j.beginPath();
j.moveTo(e,g+60);
j.lineTo(e,g+70);
j.stroke();
j.font="14px gillsans, Helvetica, Verdana";
ig.ua.mobile&&(ig.system.context.font="14px Helvetica, Verdana");
b=_STRINGS.UI.Defeats;

c=ig.system.context.measureText(b).width;
d=ig.system.context.measureText("m").width;
e-=c/2;
g=g+50+d/2;
j.fillText(b,e,g);
ig.system.context.globalAlpha=1
}
}this.fireAnim.draw(this.fireRect.x+this.pos.x-this.offset.x-ig.game._rscreen.x,this.fireRect.y+this.pos.y-this.offset.y-ig.game._rscreen.y);
this.lightningAnim.draw(this.lightningRect.x+this.pos.x-this.offset.x-ig.game._rscreen.x,this.lightningRect.y+this.pos.y-this.offset.y-ig.game._rscreen.y);
this.arrowsAnim.draw(this.arrowsRect.x+this.pos.x-this.offset.x-
ig.game._rscreen.x,this.arrowsRect.y+this.pos.y-this.offset.y-ig.game._rscreen.y);
this.iceAnim.draw(this.iceRect.x+this.pos.x-this.offset.x-ig.game._rscreen.x,this.iceRect.y+this.pos.y-this.offset.y-ig.game._rscreen.y);
for(j=0;
j<this.control.spellDelay.length;
j++){
b=this.fireOverlayAnim;
c=this.fireRect;
switch(j){
case 1:b=this.lightningOverlayAnim;
c=this.lightningRect;
break;
case 2:b=this.arrowsOverlayAnim;
c=this.arrowsRect;
break;
case 3:b=this.iceOverlayAnim,c=this.iceRect
}d=this.control.spellDelay[j];

switch(j){
case 0:d-=0.1*this.control.fireLevel;
break;
case 1:d-=0.1*this.control.lightningLevel;
break;
case 2:d-=0.1*this.control.arrowsLevel;
break;
case 3:d-=0.1*this.control.iceLevel
}0<d&&0<this.control.spellCooldown[j]&&(d=this.control.spellCooldown[j]/d,1<d&&(d=1),d*=b.sheet.width,e=b.sheet.width-d,b.sheet.image.draw(c.x+this.pos.x-this.offset.x-ig.game._rscreen.x+e,c.y+this.pos.y-this.offset.y-ig.game._rscreen.y,b.tile*b.sheet.width+e,0,d,b.sheet.height))
}this.shopAnim.draw(this.shopRect.x+this.pos.x-
this.offset.x-ig.game._rscreen.x,this.shopRect.y+this.pos.y-this.offset.y-ig.game._rscreen.y);
this.pauseAnim.draw(this.pauseRect.x+this.pos.x-this.offset.x-ig.game._rscreen.x,this.pauseRect.y+this.pos.y-this.offset.y-ig.game._rscreen.y);
j=this.control.wallHealth+0.5*this.control.wallHealth*this.control.healthLevel;
j=(j-this.control.damageTaken)/j;
0.01>j&&(j=0.01);
1<j&&(j=1);
this.hpbarImage.draw(25+this.pos.x-this.offset.x-ig.game._rscreen.x,11+this.pos.y-this.offset.y-ig.game._rscreen.y,0,0,this.hpbarImage.width*
j,this.hpbarImage.height);
this.hpframeImage.draw(25+this.pos.x-this.offset.x-ig.game._rscreen.x,11+this.pos.y-this.offset.y-ig.game._rscreen.y);
this.hpheartImage.draw(5+this.pos.x-this.offset.x-ig.game._rscreen.x,5+this.pos.y-this.offset.y-ig.game._rscreen.y);
if(this.drawShop){
this.shopbgImage.draw(this.pos.x-this.offset.x-ig.game._rscreen.x,this.pos.y-this.offset.y-ig.game._rscreen.y);
this.closeAnim.draw(this.closeRect.x+this.pos.x-this.offset.x-ig.game._rscreen.x,this.closeRect.y+this.pos.y-this.offset.y-
ig.game._rscreen.y);
for(j=0;
j<this.shopbarRect.length;
j++){
var n=this.control.healthLevel;
switch(j){
case 1:n=this.control.lightningLevel;
break;
case 2:n=this.control.arrowsLevel;
break;
case 3:n=this.control.iceLevel;
break;
case 4:n=this.control.fireLevel
}this.shopbar1Image.draw(this.shopbarRect[j].x+this.pos.x-this.offset.x-ig.game._rscreen.x,this.shopbarRect[j].y+this.pos.y-this.offset.y-ig.game._rscreen.y,0,0,0.0010+0.333*this.shopbar1Image.width*n,this.shopbar1Image.height);
3>n&&(ig.system.context.fillStyle=
"#ffffff",ig.system.context.font="18px gillsans, Helvetica, Verdana",ig.ua.mobile&&(ig.system.context.font="18px Helvetica, Verdana"),g=this.shopbarRect[j].x+this.pos.x-this.offset.x-ig.game._rscreen.x,g+=0.333*this.shopbar1Image.width*n,e=0.333*this.shopbar1Image.width,b=this.control.upgradeCosts[n],c=ig.system.context.measureText(b).width,d=ig.system.context.measureText("m").width,e=g+e/2-c/2,g=this.shopbarRect[j].y+this.shopbar1Image.height/2+d/2,ig.system.context.fillText(b,e,g),this.control.goldAmount>=
this.control.upgradeCosts[n]&&this.addAnim[j].draw(this.addRect[j].x+this.pos.x-this.offset.x-ig.game._rscreen.x,this.addRect[j].y+this.pos.y-this.offset.y-ig.game._rscreen.y))
}this.shopframeImage.draw(this.pos.x-this.offset.x-ig.game._rscreen.x,this.pos.y-this.offset.y-ig.game._rscreen.y);
ig.system.context.fillStyle="#ffffff";
ig.system.context.font="24px gillsans, Helvetica, Verdana";
ig.ua.mobile&&(ig.system.context.font="24px Helvetica, Verdana");
b=this.control.goldAmount;
c=ig.system.context.measureText(b).width;

d=ig.system.context.measureText("m").width;
e=this.goldRect.x+this.goldRect.w/2-c/2;
g=1+this.goldRect.y+this.goldRect.h/2+d/3;
ig.system.context.fillText(b,e,g)
}this.control.gameEnded&&(ig.system.context.globalAlpha=this.gameEndFade,ig.system.context.fillStyle="#000000",ig.system.context.fillRect(0,0,ig.system.width,ig.system.height),ig.system.context.globalAlpha=1,ig.system.context.fillStyle="#ffffff",ig.system.context.font="48px gillsans, Helvetica, Verdana",ig.ua.mobile&&(ig.system.context.font=
"48px Helvetica, Verdana"),b=_STRINGS.UI.GameOver,c=ig.system.context.measureText(b).width,d=ig.system.context.measureText("m").width,e=ig.system.width/2-c/2,g=ig.system.height/2+d/3,ig.system.context.fillText(b,e,g),isNaN(this.control.gameTime)||(j=Math.floor(this.control.gameTime/60),b=Math.floor(this.control.gameTime%60),10>b&&(b="0"+b),b=_STRINGS.UI.YourTime+": "+j+":"+b,c=ig.system.context.measureText(b).width,d=ig.system.context.measureText("m").width,e=ig.system.width/2-c/2,g=ig.system.height/
2+d/3+50,ig.system.context.fillText(b,e,g)));
this.drawTutorial()
},aabbCheck:function(b,c){
return b.x+b.w>c.x&&b.x<c.x+c.w&&b.y+b.h>c.y&&b.y<c.y+c.h?!0:!1
},checkMainClicks:function(){
ig.input.pressed("1")?(this.fireAnim=this.fireAnimUp,this.fireOverlayAnim=this.fireOverlayAnimUp,this.lightningAnim=this.lightningAnimUp,this.lightningOverlayAnim=this.lightningOverlayAnimUp,this.arrowsAnim=this.arrowsAnimUp,this.arrowsOverlayAnim=this.arrowsOverlayAnimUp,this.iceAnim=this.iceAnimUp,this.iceOverlayAnim=
this.iceOverlayAnimUp,this.fireAnim=this.fireAnimOver,this.fireOverlayAnim=this.fireOverlayAnimOver,this.control.selectSpellId(0),ig.soundHandler.playSound(ig.soundHandler.SOUNDID.button)):ig.input.pressed("2")?(this.fireAnim=this.fireAnimUp,this.fireOverlayAnim=this.fireOverlayAnimUp,this.lightningAnim=this.lightningAnimUp,this.lightningOverlayAnim=this.lightningOverlayAnimUp,this.arrowsAnim=this.arrowsAnimUp,this.arrowsOverlayAnim=this.arrowsOverlayAnimUp,this.iceAnim=this.iceAnimUp,this.iceOverlayAnim=
this.iceOverlayAnimUp,this.lightningAnim=this.lightningAnimOver,this.lightningOverlayAnim=this.lightningOverlayAnimOver,this.control.selectSpellId(1),ig.soundHandler.playSound(ig.soundHandler.SOUNDID.button)):ig.input.pressed("3")?(this.fireAnim=this.fireAnimUp,this.fireOverlayAnim=this.fireOverlayAnimUp,this.lightningAnim=this.lightningAnimUp,this.lightningOverlayAnim=this.lightningOverlayAnimUp,this.arrowsAnim=this.arrowsAnimUp,this.arrowsOverlayAnim=this.arrowsOverlayAnimUp,this.iceAnim=this.iceAnimUp,
this.iceOverlayAnim=this.iceOverlayAnimUp,this.arrowsAnim=this.arrowsAnimOver,this.arrowsOverlayAnim=this.arrowsOverlayAnimOver,this.control.selectSpellId(2),ig.soundHandler.playSound(ig.soundHandler.SOUNDID.button)):ig.input.pressed("4")&&(this.fireAnim=this.fireAnimUp,this.fireOverlayAnim=this.fireOverlayAnimUp,this.lightningAnim=this.lightningAnimUp,this.lightningOverlayAnim=this.lightningOverlayAnimUp,this.arrowsAnim=this.arrowsAnimUp,this.arrowsOverlayAnim=this.arrowsOverlayAnimUp,this.iceAnim=
this.iceAnimUp,this.iceOverlayAnim=this.iceOverlayAnimUp,this.iceAnim=this.iceAnimOver,this.iceOverlayAnim=this.iceOverlayAnimOver,this.control.selectSpellId(3),ig.soundHandler.playSound(ig.soundHandler.SOUNDID.button));
var b=!1;
this.pointer.refreshPos();
var c={

};
c.x=this.pointer.pos.x;
c.y=this.pointer.pos.y;
c.w=this.pointer.size.x;
c.h=this.pointer.size.y;
if(!b&&this.aabbCheck(c,this.pauseRect)){
if(ig.input.pressed("click"))this.pauseAnim=this.pauseAnimDown;
else if(ig.input.released("click"))this.pauseAnim=
this.pauseAnimOver,this.control.togglePauseGame(),ig.soundHandler.playSound(ig.soundHandler.SOUNDID.button);
else if(!this.control.gamePaused&&this.pauseAnim==this.pauseAnimUp||this.control.gamePaused&&this.pauseAnim==this.pauseAnimDown)this.pauseAnim=this.pauseAnimOver;
b=!0
}else this.pauseAnim=this.pauseAnimUp,this.control.gamePaused&&(this.pauseAnim=this.pauseAnimDown);
!b&&this.aabbCheck(c,this.shopRect)?(ig.input.pressed("click")?this.shopAnim=this.shopAnimDown:ig.input.released("click")?(this.shopAnim=
this.shopAnimOver,this.drawShop=!0,this.control.pauseGame(),this.pauseAnim=this.pauseAnimDown,ig.soundHandler.playSound(ig.soundHandler.SOUNDID.button)):this.shopAnim==this.shopAnimUp&&(this.shopAnim=this.shopAnimOver),b=!0):this.shopAnim=this.shopAnimUp;
!b&&this.aabbCheck(c,this.fireRect)?(ig.input.pressed("click")?(this.fireAnim=this.fireAnimDown,this.fireOverlayAnim=this.fireOverlayAnimDown,this.control.selectSpellId(0),ig.soundHandler.playSound(ig.soundHandler.SOUNDID.button)):ig.input.released("click")?
(this.fireAnim=this.fireAnimOver,this.fireOverlayAnim=this.fireOverlayAnimOver):this.fireAnim==this.fireAnimUp&&(this.fireAnim=this.fireAnimOver,this.fireOverlayAnim=this.fireOverlayAnimOver),b=!0):(this.fireAnim=this.fireAnimUp,this.fireOverlayAnim=this.fireOverlayAnimUp,this.control.spellSelected&&0==this.control.selectedSpellId&&(this.fireAnim=this.fireAnimOver,this.fireOverlayAnim=this.fireOverlayAnimOver));
!b&&this.aabbCheck(c,this.lightningRect)?(ig.input.pressed("click")?(this.lightningAnim=
this.lightningAnimDown,this.lightningOverlayAnim=this.lightningOverlayAnimDown,this.control.selectSpellId(1),ig.soundHandler.playSound(ig.soundHandler.SOUNDID.button)):ig.input.released("click")?(this.lightningAnim=this.lightningAnimOver,this.lightningOverlayAnim=this.lightningOverlayAnimOver):this.lightningAnim==this.lightningAnimUp&&(this.lightningAnim=this.lightningAnimOver,this.lightningOverlayAnim=this.lightningOverlayAnimOver),b=!0):(this.lightningAnim=this.lightningAnimUp,this.lightningOverlayAnim=
this.lightningOverlayAnimUp,this.control.spellSelected&&1==this.control.selectedSpellId&&(this.lightningAnim=this.lightningAnimOver,this.lightningOverlayAnim=this.lightningOverlayAnimOver));
!b&&this.aabbCheck(c,this.arrowsRect)?(ig.input.pressed("click")?(this.arrowsAnim=this.arrowsAnimDown,this.arrowsOverlayAnim=this.arrowsOverlayAnimDown,this.control.selectSpellId(2),ig.soundHandler.playSound(ig.soundHandler.SOUNDID.button)):ig.input.released("click")?(this.arrowsAnim=this.arrowsAnimOver,this.arrowsOverlayAnim=
this.arrowsOverlayAnimOver):this.arrowsAnim==this.arrowsAnimUp&&(this.arrowsAnim=this.arrowsAnimOver,this.arrowsOverlayAnim=this.arrowsOverlayAnimOver),b=!0):(this.arrowsAnim=this.arrowsAnimUp,this.arrowsOverlayAnim=this.arrowsOverlayAnimUp,this.control.spellSelected&&2==this.control.selectedSpellId&&(this.arrowsAnim=this.arrowsAnimOver,this.arrowsOverlayAnim=this.arrowsOverlayAnimOver));
!b&&this.aabbCheck(c,this.iceRect)?ig.input.pressed("click")?(this.iceAnim=this.iceAnimDown,this.iceOverlayAnim=
this.iceOverlayAnimDown,this.control.selectSpellId(3),ig.soundHandler.playSound(ig.soundHandler.SOUNDID.button)):ig.input.released("click")?(this.iceAnim=this.iceAnimOver,this.iceOverlayAnim=this.iceOverlayAnimOver):this.iceAnim==this.iceAnimUp&&(this.iceAnim=this.iceAnimOver,this.iceOverlayAnim=this.iceOverlayAnimOver):(this.iceAnim=this.iceAnimUp,this.iceOverlayAnim=this.iceOverlayAnimUp,this.control.spellSelected&&3==this.control.selectedSpellId&&(this.iceAnim=this.iceAnimOver,this.iceOverlayAnim=
this.iceOverlayAnimOver))
},checkShopClicks:function(){
var b=!1;
this.pointer.refreshPos();
var c={

};
c.x=this.pointer.pos.x;
c.y=this.pointer.pos.y;
c.w=this.pointer.size.x;
c.h=this.pointer.size.y;
!b&&this.aabbCheck(c,this.closeRect)?(ig.input.pressed("click")?this.closeAnim=this.closeAnimDown:ig.input.released("click")?(this.closeAnim=this.closeAnimOver,this.drawShop=!1,this.control.unpauseGame(),ig.soundHandler.playSound(ig.soundHandler.SOUNDID.button)):this.closeAnim==this.closeAnimUp&&(this.closeAnim=
this.closeAnimOver),b=!0):this.closeAnim=this.closeAnimUp;
for(var d=0;
d<this.addRect.length;
d++)if(!b&&this.aabbCheck(c,this.addRect[d])){
if(ig.input.pressed("click"))this.addAnim[d]=this.addAnimDown;
else if(ig.input.released("click")){
this.addAnim[d]=this.addAnimOver;
b=this.control.healthLevel;
switch(d){
case 1:b=this.control.lightningLevel;
break;
case 2:b=this.control.arrowsLevel;
break;
case 3:b=this.control.iceLevel;
break;
case 4:b=this.control.fireLevel
}if(this.control.goldAmount>=this.control.upgradeCosts[b])switch(ig.soundHandler.playSound(ig.soundHandler.SOUNDID.button),
this.control.goldAmount-=this.control.upgradeCosts[b],d){
case 0:3>this.control.healthLevel&&(this.control.healthLevel+=1);
break;
case 1:3>this.control.lightningLevel&&(this.control.lightningLevel+=1);
break;
case 2:3>this.control.arrowsLevel&&(this.control.arrowsLevel+=1);
break;
case 3:3>this.control.iceLevel&&(this.control.iceLevel+=1);
break;
case 4:3>this.control.fireLevel&&(this.control.fireLevel+=1)
}
}else this.addAnim[d]==this.addAnimUp&&(this.addAnim[d]=this.addAnimOver);
b=!0
}else this.addAnim[d]=
this.addAnimUp
},checkTutorialClicks:function(){
if(!(2==this.control.tutorialStage||4==this.control.tutorialStage||5==this.control.tutorialStage||7==this.control.tutorialStage||8==this.control.tutorialStage||9==this.control.tutorialStage||11==this.control.tutorialStage||13==this.control.tutorialStage))if(3==this.control.tutorialStage)if(ig.input.pressed("2"))this.fireAnim=this.fireAnimUp,this.fireOverlayAnim=this.fireOverlayAnimUp,this.lightningAnim=this.lightningAnimUp,this.lightningOverlayAnim=this.lightningOverlayAnimUp,
this.arrowsAnim=this.arrowsAnimUp,this.arrowsOverlayAnim=this.arrowsOverlayAnimUp,this.iceAnim=this.iceAnimUp,this.iceOverlayAnim=this.iceOverlayAnimUp,this.lightningAnim=this.lightningAnimOver,this.lightningOverlayAnim=this.lightningOverlayAnimOver,this.control.selectSpellId(1),ig.soundHandler.playSound(ig.soundHandler.SOUNDID.button),this.control.nextTutorial();
else{
this.pointer.refreshPos();
var b={

};
b.x=this.pointer.pos.x;
b.y=this.pointer.pos.y;
b.w=this.pointer.size.x;
b.h=this.pointer.size.y;
this.aabbCheck(b,
this.lightningRect)?ig.input.pressed("click")?(this.fireAnim=this.fireAnimUp,this.fireOverlayAnim=this.fireOverlayAnimUp,this.lightningAnim=this.lightningAnimUp,this.lightningOverlayAnim=this.lightningOverlayAnimUp,this.arrowsAnim=this.arrowsAnimUp,this.arrowsOverlayAnim=this.arrowsOverlayAnimUp,this.iceAnim=this.iceAnimUp,this.iceOverlayAnim=this.iceOverlayAnimUp,this.lightningAnim=this.lightningAnimOver,this.lightningOverlayAnim=this.lightningOverlayAnimOver,this.control.selectSpellId(1),ig.soundHandler.playSound(ig.soundHandler.SOUNDID.button),
this.control.nextTutorial()):ig.input.released("click")?(this.lightningAnim=this.lightningAnimOver,this.lightningOverlayAnim=this.lightningOverlayAnimOver):this.lightningAnim==this.lightningAnimUp&&(this.lightningAnim=this.lightningAnimOver,this.lightningOverlayAnim=this.lightningOverlayAnimOver):(this.lightningAnim=this.lightningAnimUp,this.lightningOverlayAnim=this.lightningOverlayAnimUp,this.control.spellSelected&&1==this.control.selectedSpellId&&(this.lightningAnim=this.lightningAnimOver,this.lightningOverlayAnim=
this.lightningOverlayAnimOver))
}else 10==this.control.tutorialStage?ig.input.pressed("1")?(this.fireAnim=this.fireAnimUp,this.fireOverlayAnim=this.fireOverlayAnimUp,this.lightningAnim=this.lightningAnimUp,this.lightningOverlayAnim=this.lightningOverlayAnimUp,this.arrowsAnim=this.arrowsAnimUp,this.arrowsOverlayAnim=this.arrowsOverlayAnimUp,this.iceAnim=this.iceAnimUp,this.iceOverlayAnim=this.iceOverlayAnimUp,this.fireAnim=this.fireAnimOver,this.fireOverlayAnim=this.fireOverlayAnimOver,this.control.selectSpellId(0),
ig.soundHandler.playSound(ig.soundHandler.SOUNDID.button),this.control.nextTutorial()):(this.pointer.refreshPos(),b={

},b.x=this.pointer.pos.x,b.y=this.pointer.pos.y,b.w=this.pointer.size.x,b.h=this.pointer.size.y,this.aabbCheck(b,this.fireRect)?ig.input.pressed("click")?(this.fireAnim=this.fireAnimUp,this.fireOverlayAnim=this.fireOverlayAnimUp,this.lightningAnim=this.lightningAnimUp,this.lightningOverlayAnim=this.lightningOverlayAnimUp,this.arrowsAnim=this.arrowsAnimUp,this.arrowsOverlayAnim=this.arrowsOverlayAnimUp,
this.iceAnim=this.iceAnimUp,this.iceOverlayAnim=this.iceOverlayAnimUp,this.fireAnim=this.fireAnimDown,this.fireOverlayAnim=this.fireOverlayAnimDown,this.fireAnim=this.fireAnimOver,this.fireOverlayAnim=this.fireOverlayAnimOver,this.control.selectSpellId(0),ig.soundHandler.playSound(ig.soundHandler.SOUNDID.button),this.control.nextTutorial()):ig.input.released("click")?(this.fireAnim=this.fireAnimOver,this.fireOverlayAnim=this.fireOverlayAnimOver):this.fireAnim==this.fireAnimUp&&(this.fireAnim=this.fireAnimOver,
this.fireOverlayAnim=this.fireOverlayAnimOver):(this.fireAnim=this.fireAnimUp,this.fireOverlayAnim=this.fireOverlayAnimUp,this.control.spellSelected&&0==this.control.selectedSpellId&&(this.fireAnim=this.fireAnimOver,this.fireOverlayAnim=this.fireOverlayAnimOver))):14==this.control.tutorialStage?(this.pointer.refreshPos(),b={

},b.x=this.pointer.pos.x,b.y=this.pointer.pos.y,b.w=this.pointer.size.x,b.h=this.pointer.size.y,this.aabbCheck(b,this.shopRect)?ig.input.pressed("click")?this.shopAnim=this.shopAnimDown:
ig.input.released("click")?(this.shopAnim=this.shopAnimOver,this.drawShop=!0,this.pauseAnim=this.pauseAnimDown,ig.soundHandler.playSound(ig.soundHandler.SOUNDID.button),this.control.nextTutorial()):this.shopAnim==this.shopAnimUp&&(this.shopAnim=this.shopAnimOver):this.shopAnim=this.shopAnimUp):15==this.control.tutorialStage?(this.pointer.refreshPos(),b={

},b.x=this.pointer.pos.x,b.y=this.pointer.pos.y,b.w=this.pointer.size.x,b.h=this.pointer.size.y,this.aabbCheck(b,this.addRect[0])?ig.input.pressed("click")?
this.addAnim[0]=this.addAnimDown:ig.input.released("click")?(this.addAnim[0]=this.addAnimUp,b=this.control.healthLevel,this.control.goldAmount>=this.control.upgradeCosts[b]&&(ig.soundHandler.playSound(ig.soundHandler.SOUNDID.button),this.control.goldAmount-=this.control.upgradeCosts[b],3>this.control.healthLevel&&(this.control.healthLevel+=1),this.control.nextTutorial())):this.addAnim[0]==this.addAnimUp&&(this.addAnim[0]=this.addAnimOver):this.addAnim[0]=this.addAnimUp):16==this.control.tutorialStage?
(this.pointer.refreshPos(),b={

},b.x=this.pointer.pos.x,b.y=this.pointer.pos.y,b.w=this.pointer.size.x,b.h=this.pointer.size.y,this.aabbCheck(b,this.closeRect)?ig.input.pressed("click")?this.closeAnim=this.closeAnimDown:ig.input.released("click")?(this.closeAnim=this.closeAnimOver,this.drawShop=!1,ig.soundHandler.playSound(ig.soundHandler.SOUNDID.button),this.control.nextTutorial()):this.closeAnim==this.closeAnimUp&&(this.closeAnim=this.closeAnimOver):this.closeAnim=this.closeAnimUp):(this.pointer.refreshPos(),
b={

},b.x=this.pointer.pos.x,b.y=this.pointer.pos.y,b.w=this.pointer.size.x,b.h=this.pointer.size.y,this.aabbCheck(b,this.tickRect)?ig.input.pressed("click")?this.tickAnim=this.tickAnimDown:ig.input.released("click")?(this.tickAnim=this.tickAnimOver,ig.soundHandler.playSound(ig.soundHandler.SOUNDID.button),this.control.nextTutorial()):this.tickAnim==this.tickAnimUp&&(this.tickAnim=this.tickAnimOver):this.tickAnim=this.tickAnimUp)
},update:function(){
this.control.tutorialMode?this.checkTutorialClicks():
this.control.gameEnded?(this.gameEndFade+=0.5*ig.system.tick,1<this.gameEndFade&&(this.gameEndFade=1)):this.drawShop?this.checkShopClicks():this.checkMainClicks()
},drawTutorial:function(){
if(this.control.tutorialMode)if(0==this.control.tutorialStage){
ig.system.context.globalAlpha=0.5;
ig.system.context.fillStyle="#000000";
ig.system.context.fillRect(0,0,ig.system.width,ig.system.height);
ig.system.context.globalAlpha=1;
ig.system.context.globalAlpha=0.2;
ig.system.context.fillStyle="#000000";
ig.system.context.fillRect(0,
440,ig.system.width,140);
ig.system.context.globalAlpha=1;
ig.system.context.fillStyle="#ffffff";
ig.system.context.font="28px gillsans, Helvetica, Verdana";
ig.ua.mobile&&(ig.system.context.font="28px Helvetica, Verdana");
var b=_STRINGS.Tutorial["T0-0"],c=ig.system.context.measureText(b).width,d=ig.system.context.measureText("m").width;
ig.system.context.fillText(b,20,465+d/3);
ig.system.context.font="24px gillsans, Helvetica, Verdana";
ig.ua.mobile&&(ig.system.context.font="24px Helvetica, Verdana");
b=
_STRINGS.Tutorial["T0-1"];
c=ig.system.context.measureText(b).width;
d=ig.system.context.measureText("m").width;
c=ig.system.width/2-c/2;
ig.system.context.fillText(b,c,505+d/3);
b=_STRINGS.Tutorial["T0-2"];
c=ig.system.context.measureText(b).width;
d=ig.system.context.measureText("m").width;
c=ig.system.width/2-c/2;
ig.system.context.fillText(b,c,545+d/3);
this.tickAnim.draw(this.tickRect.x+this.pos.x-this.offset.x-ig.game._rscreen.x,this.tickRect.y+this.pos.y-this.offset.y-ig.game._rscreen.y)
}else 1==this.control.tutorialStage?
(ig.system.context.globalAlpha=0.5,ig.system.context.fillStyle="#000000",ig.system.context.fillRect(0,0,ig.system.width,ig.system.height),ig.system.context.globalAlpha=1,ig.system.context.globalAlpha=0.2,ig.system.context.fillStyle="#000000",ig.system.context.fillRect(0,440,ig.system.width,140),ig.system.context.globalAlpha=1,ig.system.context.fillStyle="#ffffff",ig.system.context.font="28px gillsans, Helvetica, Verdana",ig.ua.mobile&&(ig.system.context.font="28px Helvetica, Verdana"),b=_STRINGS.Tutorial["T1-0"],
ig.system.context.measureText(b),d=ig.system.context.measureText("m").width,ig.system.context.fillText(b,20,465+d/3),ig.system.context.font="24px gillsans, Helvetica, Verdana",ig.ua.mobile&&(ig.system.context.font="24px Helvetica, Verdana"),b=_STRINGS.Tutorial["T1-1"],c=ig.system.context.measureText(b).width,d=ig.system.context.measureText("m").width,c=ig.system.width/2-c/2,ig.system.context.fillText(b,c,505+d/3),b=_STRINGS.Tutorial["T1-2"],c=ig.system.context.measureText(b).width,d=ig.system.context.measureText("m").width,
c=ig.system.width/2-c/2,ig.system.context.fillText(b,c,545+d/3),this.tickAnim.draw(this.tickRect.x+this.pos.x-this.offset.x-ig.game._rscreen.x,this.tickRect.y+this.pos.y-this.offset.y-ig.game._rscreen.y),this.spearImage.draw(20+this.pos.x-this.offset.x-ig.game._rscreen.x,this.pos.y-this.offset.y-ig.game._rscreen.y,0,0,this.spearImage.width,440),this.swordImage.draw(-120+this.pos.x-this.offset.x-ig.game._rscreen.x,this.pos.y-this.offset.y-ig.game._rscreen.y,0,0,this.swordImage.width,440)):3==this.control.tutorialStage?
(ig.system.context.globalAlpha=0.5,ig.system.context.fillStyle="#000000",ig.system.context.fillRect(0,0,ig.system.width,580),ig.system.context.fillRect(0,580,100,60),ig.system.context.fillRect(195,580,285,60),ig.system.context.globalAlpha=1,ig.system.context.globalAlpha=0.2,ig.system.context.fillStyle="#000000",ig.system.context.fillRect(0,440,ig.system.width,140),ig.system.context.globalAlpha=1,ig.system.context.fillStyle="#ffffff",ig.system.context.font="28px gillsans, Helvetica, Verdana",ig.ua.mobile&&
(ig.system.context.font="28px Helvetica, Verdana"),b=_STRINGS.Tutorial["T2-0"],ig.system.context.measureText(b),d=ig.system.context.measureText("m").width,ig.system.context.fillText(b,20,465+d/3),ig.system.context.font="24px gillsans, Helvetica, Verdana",ig.ua.mobile&&(ig.system.context.font="24px Helvetica, Verdana"),b=_STRINGS.Tutorial["T2-1"],c=ig.system.context.measureText(b).width,d=ig.system.context.measureText("m").width,c=ig.system.width/2-c/2,ig.system.context.fillText(b,c,500+d/3),b=_STRINGS.Tutorial["T2-2"],
c=ig.system.context.measureText(b).width,d=ig.system.context.measureText("m").width,c=ig.system.width/2-c/2,ig.system.context.fillText(b,c,545+d/3)):4==this.control.tutorialStage?(ig.system.context.globalAlpha=0.5,ig.system.context.fillStyle="#000000",ig.system.context.fillRect(0,0,ig.system.width,380),ig.system.context.fillRect(0,440,ig.system.width,200),ig.system.context.fillRect(0,380,200,60),ig.system.context.fillRect(260,380,220,60),ig.system.context.globalAlpha=1,ig.system.context.globalAlpha=
0.2,ig.system.context.fillStyle="#000000",ig.system.context.fillRect(0,440,ig.system.width,140),ig.system.context.globalAlpha=1,ig.system.context.fillStyle="#ffffff",ig.system.context.font="28px gillsans, Helvetica, Verdana",ig.ua.mobile&&(ig.system.context.font="28px Helvetica, Verdana"),b=_STRINGS.Tutorial["T3-0"],ig.system.context.measureText(b),d=ig.system.context.measureText("m").width,ig.system.context.fillText(b,20,465+d/3),ig.system.context.font="24px gillsans, Helvetica, Verdana",ig.ua.mobile&&
(ig.system.context.font="20px Helvetica, Verdana"),b=_STRINGS.Tutorial["T3-1"],c=ig.system.context.measureText(b).width,d=ig.system.context.measureText("m").width,c=ig.system.width/2-c/2,ig.system.context.fillText(b,c,505+d/3)):6==this.control.tutorialStage?(ig.system.context.globalAlpha=0.5,ig.system.context.fillStyle="#000000",ig.system.context.fillRect(0,0,ig.system.width,640),ig.system.context.globalAlpha=1,ig.system.context.globalAlpha=0.2,ig.system.context.fillStyle="#000000",ig.system.context.fillRect(0,
440,ig.system.width,140),ig.system.context.globalAlpha=1,ig.system.context.fillStyle="#ffffff",ig.system.context.font="28px gillsans, Helvetica, Verdana",ig.ua.mobile&&(ig.system.context.font="28px Helvetica, Verdana"),b=_STRINGS.Tutorial["T4-0"],ig.system.context.measureText(b),d=ig.system.context.measureText("m").width,ig.system.context.fillText(b,20,465+d/3),ig.system.context.font="24px gillsans, Helvetica, Verdana",ig.ua.mobile&&(ig.system.context.font="24px Helvetica, Verdana"),b=_STRINGS.Tutorial["T4-1"],
c=ig.system.context.measureText(b).width,d=ig.system.context.measureText("m").width,c=ig.system.width/2-c/2,ig.system.context.fillText(b,c,505+d/3),b=_STRINGS.Tutorial["T4-2"],c=ig.system.context.measureText(b).width,d=ig.system.context.measureText("m").width,c=ig.system.width/2-c/2,ig.system.context.fillText(b,c,545+d/3),this.bowImage.draw(this.pos.x-this.offset.x-ig.game._rscreen.x,this.pos.y-this.offset.y-ig.game._rscreen.y,0,0,this.bowImage.width,440),this.tickAnim.draw(this.tickRect.x+this.pos.x-
this.offset.x-ig.game._rscreen.x,this.tickRect.y+this.pos.y-this.offset.y-ig.game._rscreen.y)):8==this.control.tutorialStage?(ig.system.context.globalAlpha=0.5,ig.system.context.fillStyle="#000000",ig.system.context.fillRect(0,0,ig.system.width,308),ig.system.context.fillRect(0,368,ig.system.width,272),ig.system.context.fillRect(0,308,280,60),ig.system.context.fillRect(340,308,140,60),ig.system.context.globalAlpha=1,ig.system.context.globalAlpha=0.2,ig.system.context.fillStyle="#000000",ig.system.context.fillRect(0,
440,ig.system.width,140),ig.system.context.globalAlpha=1,ig.system.context.fillStyle="#ffffff",ig.system.context.font="28px gillsans, Helvetica, Verdana",ig.ua.mobile&&(ig.system.context.font="28px Helvetica, Verdana"),b=_STRINGS.Tutorial["T5-0"],ig.system.context.measureText(b),d=ig.system.context.measureText("m").width,ig.system.context.fillText(b,20,465+d/3),ig.system.context.font="24px gillsans, Helvetica, Verdana",ig.ua.mobile&&(ig.system.context.font="20px Helvetica, Verdana"),b=_STRINGS.Tutorial["T5-1"],
c=ig.system.context.measureText(b).width,d=ig.system.context.measureText("m").width,c=ig.system.width/2-c/2,ig.system.context.fillText(b,c,505+d/3),b=_STRINGS.Tutorial["T5-2"],c=ig.system.context.measureText(b).width,d=ig.system.context.measureText("m").width,c=ig.system.width/2-c/2,ig.system.context.fillText(b,c,545+d/3)):10==this.control.tutorialStage?(ig.system.context.globalAlpha=0.5,ig.system.context.fillStyle="#000000",ig.system.context.fillRect(0,0,ig.system.width,580),ig.system.context.fillRect(0,
580,10,60),ig.system.context.fillRect(100,580,380,60),ig.system.context.globalAlpha=1,ig.system.context.globalAlpha=0.2,ig.system.context.fillStyle="#000000",ig.system.context.fillRect(0,440,ig.system.width,140),ig.system.context.globalAlpha=1,ig.system.context.fillStyle="#ffffff",ig.system.context.font="28px gillsans, Helvetica, Verdana",ig.ua.mobile&&(ig.system.context.font="28px Helvetica, Verdana"),b=_STRINGS.Tutorial["T6-0"],ig.system.context.measureText(b),d=ig.system.context.measureText("m").width,
ig.system.context.fillText(b,20,465+d/3),ig.system.context.font="24px gillsans, Helvetica, Verdana",ig.ua.mobile&&(ig.system.context.font="24px Helvetica, Verdana"),b=_STRINGS.Tutorial["T6-1"],c=ig.system.context.measureText(b).width,d=ig.system.context.measureText("m").width,c=ig.system.width/2-c/2,ig.system.context.fillText(b,c,505+d/3),b=_STRINGS.Tutorial["T6-2"],c=ig.system.context.measureText(b).width,d=ig.system.context.measureText("m").width,c=ig.system.width/2-c/2,ig.system.context.fillText(b,
c,545+d/3)):11==this.control.tutorialStage?(ig.system.context.globalAlpha=0.5,ig.system.context.fillStyle="#000000",ig.system.context.fillRect(0,0,ig.system.width,318),ig.system.context.fillRect(0,378,ig.system.width,262),ig.system.context.fillRect(0,318,280,60),ig.system.context.fillRect(340,318,140,60),ig.system.context.globalAlpha=1,ig.system.context.globalAlpha=0.2,ig.system.context.fillStyle="#000000",ig.system.context.fillRect(0,440,ig.system.width,140),ig.system.context.globalAlpha=1,ig.system.context.fillStyle=
"#ffffff",ig.system.context.font="28px gillsans, Helvetica, Verdana",ig.ua.mobile&&(ig.system.context.font="28px Helvetica, Verdana"),b=_STRINGS.Tutorial["T6-0"],ig.system.context.measureText(b),d=ig.system.context.measureText("m").width,ig.system.context.fillText(b,20,465+d/3),ig.system.context.font="24px gillsans, Helvetica, Verdana",ig.ua.mobile&&(ig.system.context.font="24px Helvetica, Verdana"),b=_STRINGS.Tutorial["T6-1"],c=ig.system.context.measureText(b).width,d=ig.system.context.measureText("m").width,
c=ig.system.width/2-c/2,ig.system.context.fillText(b,c,505+d/3),b=_STRINGS.Tutorial["T6-2"],c=ig.system.context.measureText(b).width,d=ig.system.context.measureText("m").width,c=ig.system.width/2-c/2,ig.system.context.fillText(b,c,545+d/3)):13==this.control.tutorialStage?(ig.system.context.globalAlpha=0.5,ig.system.context.fillStyle="#000000",ig.system.context.fillRect(0,0,ig.system.width,318),ig.system.context.fillRect(0,378,ig.system.width,262),ig.system.context.fillRect(0,318,280,60),ig.system.context.fillRect(340,
318,140,60),ig.system.context.globalAlpha=1,ig.system.context.globalAlpha=0.2,ig.system.context.fillStyle="#000000",ig.system.context.fillRect(0,440,ig.system.width,140),ig.system.context.globalAlpha=1,ig.system.context.fillStyle="#ffffff",ig.system.context.font="28px gillsans, Helvetica, Verdana",ig.ua.mobile&&(ig.system.context.font="28px Helvetica, Verdana"),b=_STRINGS.Tutorial["T7-0"],ig.system.context.measureText(b),d=ig.system.context.measureText("m").width,ig.system.context.fillText(b,20,465+
d/3),ig.system.context.font="24px gillsans, Helvetica, Verdana",ig.ua.mobile&&(ig.system.context.font="20px Helvetica, Verdana"),b=_STRINGS.Tutorial["T7-1"],c=ig.system.context.measureText(b).width,d=ig.system.context.measureText("m").width,c=ig.system.width/2-c/2,ig.system.context.fillText(b,c,505+d/3),b=_STRINGS.Tutorial["T7-2"],c=ig.system.context.measureText(b).width,d=ig.system.context.measureText("m").width,c=ig.system.width/2-c/2,ig.system.context.fillText(b,c,545+d/3)):14==this.control.tutorialStage?
(ig.system.context.globalAlpha=0.5,ig.system.context.fillStyle="#000000",ig.system.context.fillRect(0,0,ig.system.width,580),ig.system.context.fillRect(0,580,380,60),ig.system.context.fillRect(475,580,5,60),ig.system.context.globalAlpha=1,ig.system.context.globalAlpha=0.2,ig.system.context.fillStyle="#000000",ig.system.context.fillRect(0,440,ig.system.width,140),ig.system.context.globalAlpha=1,ig.system.context.fillStyle="#ffffff",ig.system.context.font="28px gillsans, Helvetica, Verdana",ig.ua.mobile&&
(ig.system.context.font="28px Helvetica, Verdana"),b=_STRINGS.Tutorial["T7-0"],ig.system.context.measureText(b),d=ig.system.context.measureText("m").width,ig.system.context.fillText(b,20,465+d/3),ig.system.context.font="24px gillsans, Helvetica, Verdana",ig.ua.mobile&&(ig.system.context.font="20px Helvetica, Verdana"),b=_STRINGS.Tutorial["T7-1"],c=ig.system.context.measureText(b).width,d=ig.system.context.measureText("m").width,c=ig.system.width/2-c/2,ig.system.context.fillText(b,c,505+d/3),b=_STRINGS.Tutorial["T7-2"],
c=ig.system.context.measureText(b).width,d=ig.system.context.measureText("m").width,c=ig.system.width/2-c/2,ig.system.context.fillText(b,c,545+d/3)):15==this.control.tutorialStage?(ig.system.context.globalAlpha=0.5,ig.system.context.fillStyle="#000000",ig.system.context.fillRect(0,0,ig.system.width,this.addRect[0].y),ig.system.context.fillRect(0,this.addRect[0].y+this.addRect[0].h,ig.system.width,ig.system.height-(this.addRect[0].y+this.addRect[0].h)),ig.system.context.fillRect(0,this.addRect[0].y,
this.addRect[0].x,this.addRect[0].h),ig.system.context.fillRect(this.addRect[0].x+this.addRect[0].w,this.addRect[0].y,ig.system.width-(this.addRect[0].x+this.addRect[0].w),this.addRect[0].h),ig.system.context.globalAlpha=1,ig.system.context.globalAlpha=0.2,ig.system.context.fillStyle="#000000",ig.system.context.fillRect(0,440,ig.system.width,140),ig.system.context.globalAlpha=1,ig.system.context.fillStyle="#ffffff",ig.system.context.font="28px gillsans, Helvetica, Verdana",ig.ua.mobile&&(ig.system.context.font=
"28px Helvetica, Verdana"),b=_STRINGS.Tutorial["T8-0"],ig.system.context.measureText(b),d=ig.system.context.measureText("m").width,ig.system.context.fillText(b,20,465+d/3),ig.system.context.font="24px gillsans, Helvetica, Verdana",ig.ua.mobile&&(ig.system.context.font="24px Helvetica, Verdana"),b=_STRINGS.Tutorial["T8-1"],c=ig.system.context.measureText(b).width,d=ig.system.context.measureText("m").width,c=ig.system.width/2-c/2,ig.system.context.fillText(b,c,505+d/3),b=_STRINGS.Tutorial["T8-2"],c=
ig.system.context.measureText(b).width,d=ig.system.context.measureText("m").width,c=ig.system.width/2-c/2,ig.system.context.fillText(b,c,545+d/3)):16==this.control.tutorialStage?(ig.system.context.globalAlpha=0.5,ig.system.context.fillStyle="#000000",ig.system.context.fillRect(0,0,ig.system.width,this.closeRect.y),ig.system.context.fillRect(0,this.closeRect.y+this.closeRect.h,ig.system.width,ig.system.height-(this.closeRect.y+this.closeRect.h)),ig.system.context.fillRect(0,this.closeRect.y,this.closeRect.x,
this.closeRect.h),ig.system.context.fillRect(this.closeRect.x+this.closeRect.w,this.closeRect.y,ig.system.width-(this.closeRect.x+this.closeRect.w),this.closeRect.h),ig.system.context.globalAlpha=1,ig.system.context.globalAlpha=0.2,ig.system.context.fillStyle="#000000",ig.system.context.fillRect(0,440,ig.system.width,140),ig.system.context.globalAlpha=1,ig.system.context.fillStyle="#ffffff",ig.system.context.font="28px gillsans, Helvetica, Verdana",ig.ua.mobile&&(ig.system.context.font="28px Helvetica, Verdana"),
b=_STRINGS.Tutorial["T9-0"],ig.system.context.measureText(b),d=ig.system.context.measureText("m").width,ig.system.context.fillText(b,20,465+d/3),ig.system.context.font="24px gillsans, Helvetica, Verdana",ig.ua.mobile&&(ig.system.context.font="24px Helvetica, Verdana"),b=_STRINGS.Tutorial["T9-1"],c=ig.system.context.measureText(b).width,d=ig.system.context.measureText("m").width,c=ig.system.width/2-c/2,ig.system.context.fillText(b,c,505+d/3),b=_STRINGS.Tutorial["T9-2"],c=ig.system.context.measureText(b).width,
d=ig.system.context.measureText("m").width,c=ig.system.width/2-c/2,ig.system.context.fillText(b,c,545+d/3)):17==this.control.tutorialStage&&(ig.system.context.globalAlpha=0.5,ig.system.context.fillStyle="#000000",ig.system.context.fillRect(0,0,ig.system.width,ig.system.height),ig.system.context.globalAlpha=1,ig.system.context.globalAlpha=0.2,ig.system.context.fillStyle="#000000",ig.system.context.fillRect(0,440,ig.system.width,140),ig.system.context.globalAlpha=1,ig.system.context.fillStyle="#ffffff",
ig.system.context.font="28px gillsans, Helvetica, Verdana",ig.ua.mobile&&(ig.system.context.font="28px Helvetica, Verdana"),b=_STRINGS.Tutorial["T10-0"],ig.system.context.measureText(b),d=ig.system.context.measureText("m").width,ig.system.context.fillText(b,20,465+d/3),ig.system.context.font="24px gillsans, Helvetica, Verdana",ig.ua.mobile&&(ig.system.context.font="24px Helvetica, Verdana"),b=_STRINGS.Tutorial["T10-1"],c=ig.system.context.measureText(b).width,d=ig.system.context.measureText("m").width,
c=ig.system.width/2-c/2,ig.system.context.fillText(b,c,505+d/3),b=_STRINGS.Tutorial["T10-2"],c=ig.system.context.measureText(b).width,d=ig.system.context.measureText("m").width,c=ig.system.width/2-c/2,ig.system.context.fillText(b,c,545+d/3),ig.ua.mobile||(ig.system.context.font="14px gillsans, Helvetica, Verdana",ig.ua.mobile&&(ig.system.context.font="14px Helvetica, Verdana"),b=_STRINGS.Tutorial["T10-3"],c=ig.system.context.measureText(b).width,d=ig.system.context.measureText("m").width,c=ig.system.width/
2-c/2,ig.system.context.fillText(b,c,565+d/3)),this.tickAnim.draw(this.tickRect.x+this.pos.x-this.offset.x-ig.game._rscreen.x,this.tickRect.y+this.pos.y-this.offset.y-ig.game._rscreen.y))
}
})
});
ig.baked=!0;

ig.module("game.entities.game-spell").requires("impact.entity").defines(function(){
EntityGameSpell=ig.Entity.extend({
zIndex:200,size:{
x:0,y:0
},impactPos:{
x:0,y:0
},exploded:!1,gravity:500,anim:null,animDrop:null,animImpact:null,spellId:0,fireSheet:new ig.AnimationSheet("media/graphics/game/game/spells/firespell.png",256,256),fireOffset:{
x:97,y:115
},fireRect:{
x:-20,y:-20,w:40,h:40
},lightningSheet:new ig.AnimationSheet("media/graphics/game/game/spells/lightningspell.png",256,512),lightningOffset:{
x:113,
y:290
},lightningRect:{
x:-20,y:-20,w:40,h:40
},arrowsSheet:new ig.AnimationSheet("media/graphics/game/game/spells/arrowsspell.png",222,336),arrowsOffset:{
x:69,y:308
},arrowsRect:{
x:-40,y:-20,w:80,h:40
},iceSheet:new ig.AnimationSheet("media/graphics/game/game/spells/icespell.png",256,128),iceOffset:{
x:84,y:94
},iceRect:{
x:-20,y:-20,w:40,h:40
},control:null,init:function(b,c,d){
this.parent(b,c,d)
},ready:function(){
this.control=ig.game.getEntitiesByType(EntityGameControl)[0];
null==this.control&&(this.control=
ig.game.getEntitiesByType(EntityTutorialControl)[0])
},draw:function(){
this.anim.draw(this.pos.x-this.offset.x-ig.game._rscreen.x,this.pos.y-this.offset.y-ig.game._rscreen.y)
},update:function(){
if(!this.control.gamePaused){
var b=this.anim;
b.update();
this.animDrop&&b==this.animDrop&&(this.pos.y+=this.gravity*ig.system.tick,this.pos.y>this.impactPos.y&&(this.pos.y=this.impactPos.y,this.anim=this.animImpact.rewind(),this.explode()));
1==this.spellId?!this.exploded&&8<this.anim.frame&&this.explode():2==
this.spellId&&!this.exploded&&10<this.anim.frame&&this.explode()
}
},explode:function(){
this.exploded=!0;
switch(this.spellId){
case 0:ig.soundHandler.playSound(ig.soundHandler.SOUNDID.fireland);
break;
case 3:ig.soundHandler.playSound(ig.soundHandler.SOUNDID.ice)
}var b={

};
b.x=this.pos.x+this.rect.x;
b.y=this.pos.y+this.rect.y;
b.w=this.rect.w;
b.h=this.rect.h;
for(var c=this.control.enemies.enemyList,d=0;
d<c.length;
d++){
var e=c[d],g={

};
g.x=e.pos.x+e.rect.x;
g.y=e.pos.y+e.rect.y;
g.w=e.rect.w;
g.h=e.rect.h;
if(this.aabbCheck(b,
g))switch(this.spellId){
case 0:3==e.enemyId?e.hit():2==e.enemyId?e.hit(50):e.hit(25);
break;
case 1:0==e.enemyId||1==e.enemyId?e.hit():4==e.enemyId?e.hit(50):e.hit(25);
break;
case 2:2==e.enemyId?e.hit():3==e.enemyId?e.hit(50):e.hit(25);
break;
case 3:4==e.enemyId?e.hit():0==e.enemyId||1==e.enemyId?e.hit(50):e.hit(25)
}if(4==e.enemyId)for(var e=e.projectiles,j=0;
j<e.length;
j++){
var n=e[j];
2==n.projectileId&&(g={

},g.x=n.pos.x+n.rect.x,g.y=n.pos.y+n.rect.y,g.w=n.rect.w,g.h=n.rect.h,this.aabbCheck(b,g)&&n.hit(!1))
}
}
},
setSpellId:function(b,c){
this.spellId=b;
this.impactPos=c;
this.pos={
x:c.x,y:c.y
};
switch(b){
case 0:this.pos.y-=150;
this.animDrop=new ig.Animation(this.fireSheet,0.042,[0,1,2,3,4,5,6,7,8,9,10,11]);
for(var d=[],e=12;
28>e;
e++)d.push(e);
this.animImpact=new ig.Animation(this.fireSheet,0.042,d,!0);
this.anim=this.animDrop;
this.offset=this.fireOffset;
this.rect={

};
this.rect.x=this.fireRect.x*(1+0.2*this.control.fireLevel);
this.rect.y=this.fireRect.y*(1+0.2*this.control.fireLevel);
this.rect.w=this.fireRect.w*
(1+0.2*this.control.fireLevel);
this.rect.h=this.fireRect.h*(1+0.2*this.control.fireLevel);
break;
case 1:d=[];
for(e=0;
16>e;
e++)d.push(e);
this.anim=this.animImpact=new ig.Animation(this.lightningSheet,0.042,d,!0);
this.offset=this.lightningOffset;
this.rect={

};
this.rect.x=this.lightningRect.x*(1+0.2*this.control.lightningLevel);
this.rect.y=this.lightningRect.y*(1+0.2*this.control.lightningLevel);
this.rect.w=this.lightningRect.w*(1+0.2*this.control.lightningLevel);
this.rect.h=this.lightningRect.h*(1+0.2*
this.control.lightningLevel);
break;
case 2:d=[];
for(e=0;
22>e;
e++)d.push(e);
this.anim=this.animImpact=new ig.Animation(this.arrowsSheet,0.042,d,!0);
this.offset=this.arrowsOffset;
this.rect={

};
this.rect.x=this.arrowsRect.x*(1+0.2*this.control.arrowsLevel);
this.rect.y=this.arrowsRect.y*(1+0.2*this.control.arrowsLevel);
this.rect.w=this.arrowsRect.w*(1+0.2*this.control.arrowsLevel);
this.rect.h=this.arrowsRect.h*(1+0.2*this.control.arrowsLevel);
break;
case 3:this.pos.y-=150;
this.animDrop=new ig.Animation(this.iceSheet,
0.083,[0,1]);
d=[];
for(e=2;
7>e;
e++)d.push(e);
this.animImpact=new ig.Animation(this.iceSheet,0.083,d,!0);
this.anim=this.animDrop;
this.offset=this.iceOffset;
this.rect={

};
this.rect.x=this.iceRect.x*(1+0.2*this.control.iceLevel);
this.rect.y=this.iceRect.y*(1+0.2*this.control.iceLevel);
this.rect.w=this.iceRect.w*(1+0.2*this.control.iceLevel);
this.rect.h=this.iceRect.h*(1+0.2*this.control.iceLevel)
}this.zIndex=200+this.impactPos.y;
ig.game.sortEntitiesDeferred();
switch(this.spellId){
case 1:ig.soundHandler.playSound(ig.soundHandler.SOUNDID.lightning);

break;
case 2:ig.soundHandler.playSound(ig.soundHandler.SOUNDID.volley)
}
},aabbCheck:function(b,c){
return b.x+b.w>c.x&&b.x<c.x+c.w&&b.y+b.h>c.y&&b.y<c.y+c.h?!0:!1
}
})
});
ig.baked=!0;

ig.module("game.entities.game-spelleffects").requires("impact.entity","game.entities.game-spell").defines(function(){
EntityGameSpelleffects=ig.Entity.extend({
zIndex:101,effectList:[],init:function(b,c,d){
this.parent(b,c,d)
},ready:function(){

},draw:function(){

},update:function(){
for(var b=[],c=0;
c<this.effectList.length;
c++){
var d=this.effectList[c],e=d.anim;
e==d.animImpact&&0<e.loopCount&&(d.kill(),b.push(d))
}if(0<b.length){
e=[];
for(d=this.effectList.pop();
d;
){
for(var g=!1,c=0;
c<b.length;
c++)if(b[c]==
d){
g=!0;
break
}g||e.push(d);
d=this.effectList.pop()
}this.effectList=e
}
},addEffect:function(b,c){
var d=ig.game.spawnEntity(EntityGameSpell,0,0);
d.ready();
d.setSpellId(b,c);
ig.game.sortEntitiesDeferred();
for(var e=-1,g=0;
g<this.effectList.length;
g++)if(this.effectList[g].impactPos.y>d.impactPos.y){
e=g;
break
}0<=e?this.effectList.splice(1,0,d):this.effectList.push(d)
}
})
});
ig.baked=!0;

ig.module("game.entities.game-enemy-projectile").requires("impact.entity").defines(function(){
EntityGameEnemyProjectile=ig.Entity.extend({
zIndex:800,control:null,destination:null,vector:null,total:1,progress:0,speed:100,anim:null,animIdle:null,animHit:null,projectileId:0,wizardFireSheet:new ig.AnimationSheet("media/graphics/game/game/enemies/wizardfire.png",64,64),wizardFireOffset:{
x:7,y:53
},wizardFireRect:{
x:-10,y:-10,w:20,h:20
},arrowSheet:new ig.AnimationSheet("media/graphics/game/game/enemies/arrow.png",
36,16),arrowOffset:{
x:1,y:8
},arrowRect:{
x:0,y:0,w:1,h:1
},bombSheet:new ig.AnimationSheet("media/graphics/game/game/enemies/bomb.png",256,256),bombOffset:{
x:96,y:138
},bombRect:{
x:-30,y:-30,w:60,h:60
},init:function(b,c,d){
this.parent(b,c,d)
},ready:function(){
this.control=ig.game.getEntitiesByType(EntityGameControl)[0];
null==this.control&&(this.control=ig.game.getEntitiesByType(EntityTutorialControl)[0])
},draw:function(){
this.anim&&this.anim.draw(this.pos.x-this.offset.x-ig.game._rscreen.x,this.pos.y-
this.offset.y-ig.game._rscreen.y)
},update:function(){
if(!this.control.gamePaused&&!this.control.gameEnded&&this.anim){
var b=this.anim;
b.update();
if(this.animIdle&&b==this.animIdle&&this.destination&&(this.vector||this.setDestination(this.destination),this.vector)){
var c=this.speed*ig.system.tick;
this.progress+c>this.total&&(c=this.total-this.progress);
this.pos.x+=this.vector.x*c;
this.pos.y+=this.vector.y*c;
this.zIndex=240+this.pos.y;
1==this.projectileId&&(this.zIndex=300+this.pos.y);
ig.game.sortEntitiesDeferred();

this.progress+=c;
this.progress>=this.total&&(this.destination=null,this.hit(!0))
}this.animHit&&b==this.animHit&&0<b.loopCount&&(this.anim=null)
}
},setProjectileId:function(b,c){
this.projectileId=b;
this.pos={
x:c.x,y:c.y
};
switch(b){
case 0:this.anim=this.animIdle=new ig.Animation(this.arrowSheet,0.042,[0]);
this.offset=this.arrowOffset;
this.rect=this.arrowRect;
this.speed=175;
break;
case 1:for(var d=[],e=0;
12>e;
e++)d.push(e);
this.anim=this.animIdle=new ig.Animation(this.wizardFireSheet,0.042,d);
this.offset=
this.wizardFireOffset;
this.rect=this.wizardFireRect;
this.speed=150;
break;
case 2:d=[];
for(e=0;
26>e;
e++)d.push(e);
this.animIdle=new ig.Animation(this.bombSheet,0.042,d);
d=[];
for(e=26;
48>e;
e++)d.push(e);
this.animHit=new ig.Animation(this.bombSheet,0.042,d,!0);
this.anim=this.animIdle;
this.offset=this.bombOffset;
this.rect=this.bombRect;
this.speed=125
}this.zIndex=240+this.pos.y;
1==this.projectileId&&(this.zIndex=300+this.pos.y);
ig.game.sortEntitiesDeferred()
},setDestination:function(b){
this.destination=
{
x:b.x,y:b.y
};
b={
x:0,y:0
};
b.x=this.destination.x-this.pos.x;
b.y=this.destination.y-this.pos.y;
var c=Math.sqrt(b.x*b.x+b.y*b.y);
b.x/=c;
b.y/=c;
this.vector=b;
this.total=c;
this.progress=0;
0==this.projectileId&&(Math.acos(-1*b.x/c),this.anim.pivot.x=this.arrowOffset.x,this.anim.pivot.y=this.arrowOffset.y,this.anim.angle=-0.3*Math.PI)
},hit:function(b){
b=!!b;
if(this.animHit){
if(this.anim!=this.animHit){
this.anim=this.animHit.rewind();
switch(this.projectileId){
case 2:ig.soundHandler.playSound(ig.soundHandler.SOUNDID.boom)
}b&&
this.control.wall.hit()
}
}else switch(this.anim=null,b&&this.control.wall.hit(),this.projectileId){
case 0:ig.soundHandler.playSound(ig.soundHandler.SOUNDID.hit);
break;
case 1:ig.soundHandler.playSound(ig.soundHandler.SOUNDID.hit)
}
}
})
});
ig.baked=!0;

ig.module("game.entities.game-enemy").requires("impact.entity","game.entities.game-enemy-projectile").defines(function(){
EntityGameEnemy=ig.Entity.extend({
zIndex:200,size:{
x:0,y:0
},gravity:500,hp:100,destination:null,vector:null,total:1,progress:0,speed:100,moveMode:0,stopMove:!1,stopAttack:!1,attackInterval:2,attackTimeElapsed:2,attackHit:!1,attackPos:{
x:0,y:0
},anim:null,animWalk:null,animAttack:null,animDying:null,animHit:null,lastAnim:null,enemyId:0,swordSheet:new ig.AnimationSheet("media/graphics/game/game/enemies/sword.png",
256,128),swordOffset:{
x:67,y:78
},swordRect:{
x:-20,y:-20,w:40,h:40
},spearSheet:new ig.AnimationSheet("media/graphics/game/game/enemies/spear.png",256,128),spearOffset:{
x:82,y:98
},spearRect:{
x:-20,y:-20,w:40,h:40
},wizardSheet:new ig.AnimationSheet("media/graphics/game/game/enemies/wizard.png",256,128),wizardOffset:{
x:88,y:107
},wizardRect:{
x:-50,y:-20,w:100,h:40
},wizardAttackPos:{
x:15,y:31
},bowSheet:new ig.AnimationSheet("media/graphics/game/game/enemies/bow.png",128,128),bowOffset:{
x:53,y:76
},bowRect:{
x:-20,
y:-20,w:40,h:40
},bowAttackPos:{
x:1,y:59
},bomberSheet:new ig.AnimationSheet("media/graphics/game/game/enemies/bomber.png",128,128),bomberOffset:{
x:61,y:75
},bomberRect:{
x:-20,y:-20,w:40,h:40
},bomberAttackPos:{
x:16,y:49
},projectiles:[],control:null,init:function(b,c,d){
this.parent(b,c,d)
},ready:function(){
this.control=ig.game.getEntitiesByType(EntityGameControl)[0];
null==this.control&&(this.control=ig.game.getEntitiesByType(EntityTutorialControl)[0])
},draw:function(){
this.anim.draw(this.pos.x-this.offset.x-
ig.game._rscreen.x,this.pos.y-this.offset.y-ig.game._rscreen.y)
},update:function(){
if(!this.control.gamePaused){
if(this.control.gameEnded)if(this.animDying&&b==this.animDying)this.anim.update();
else return;
var b=this.anim;
this.animDying&&b==this.animDying&&this.anim.update();
if(this.animWalk&&b==this.animWalk&&!this.stopMove&&this.destination)if(this.vector||this.setDestination(this.destination),b.update(),0==this.moveMode){
if(this.vector){
var c=this.speed*ig.system.tick;
this.progress+c>this.total&&
(c=this.total-this.progress);
this.pos.x+=this.vector.x*c;
this.pos.y+=this.vector.y*c;
this.zIndex=200+this.pos.y;
ig.game.sortEntitiesDeferred();
this.progress+=c;
this.progress>=this.total&&(this.anim=this.animAttack.rewind(),this.animAttack.stop=!0,this.anim.gotoFrame(this.anim.sequence.length-1))
}
}else if(1==this.moveMode&&this.vector){
c=this.speed*ig.system.tick;
this.progress+c>this.total&&(c=this.total-this.progress);
this.pos.x+=this.vector.x*c;
this.pos.y+=this.vector.y*c;
this.progress+=c;
var d,
c=-this.vector.y;
d=this.vector.x;
var e=40*Math.sin(4*(this.progress/this.total)*Math.PI)*ig.system.tick;
this.pos.x+=c*e;
this.pos.y+=d*e;
this.zIndex=200+this.pos.y;
ig.game.sortEntitiesDeferred();
this.progress>=this.total&&(this.anim=this.animAttack.rewind(),this.animAttack.stop=!0,this.anim.gotoFrame(this.anim.sequence.length-1))
}if(this.animAttack&&b==this.animAttack&&!this.stopAttack)if(b.update(),this.attackTimeElapsed+=ig.system.tick,this.attackTimeElapsed>=this.attackInterval)this.attackTimeElapsed-=
this.attackInterval,this.startAttack();
else switch(this.enemyId){
case 0:32<=b.tile&&this.doAttack();
break;
case 1:32<=b.tile&&this.doAttack();
break;
case 2:34<=b.tile&&this.doAttack();
break;
case 3:38<=b.tile&&this.doAttack();
break;
case 4:31<=b.tile&&this.doAttack()
}this.animHit&&b==this.animHit&&(b.update(),0<b.loopCount&&(this.anim=this.lastAnim));
b=[];
for(c=0;
c<this.projectiles.length;
c++)d=this.projectiles[c],null==d.anim&&(d.kill(),b.push(d));
if(0<b.length){
e=[];
for(d=this.projectiles.pop();
d;
){
for(var g=
!1,c=0;
c<b.length;
c++)if(b[c]==d){
g=!0;
break
}g||e.push(d);
d=this.projectiles.pop()
}this.projectiles=e
}
}
},setEnemyId:function(b,c){
this.enemyId=b;
this.pos={
x:c.x,y:c.y
};
switch(b){
case 0:for(var d=[],e=0;
24>e;
e++)d.push(e);
this.animWalk=new ig.Animation(this.swordSheet,0.042,d);
d=[];
for(e=24;
40>e;
e++)d.push(e);
this.animAttack=new ig.Animation(this.swordSheet,0.042,d,!0);
d=[];
for(e=40;
55>e;
e++)d.push(e);
this.animDying=new ig.Animation(this.swordSheet,0.042,d,!0);
this.animHit=new ig.Animation(this.swordSheet,
0.042,[41,41,41,41],!0);
this.anim=this.animWalk;
this.offset=this.swordOffset;
this.rect=this.swordRect;
break;
case 1:d=[];
for(e=0;
24>e;
e++)d.push(e);
this.animWalk=new ig.Animation(this.spearSheet,0.042,d);
d=[];
for(e=24;
40>e;
e++)d.push(e);
this.animAttack=new ig.Animation(this.spearSheet,0.042,d,!0);
d=[];
for(e=40;
55>e;
e++)d.push(e);
this.animDying=new ig.Animation(this.spearSheet,0.042,d,!0);
this.animHit=new ig.Animation(this.spearSheet,0.042,[41,41,41,41],!0);
this.anim=this.animWalk;
this.offset=this.spearOffset;

this.rect=this.spearRect;
break;
case 2:d=[];
for(e=0;
24>e;
e++)d.push(e);
this.animWalk=new ig.Animation(this.wizardSheet,0.042,d);
d=[];
for(e=24;
40>e;
e++)d.push(e);
this.animAttack=new ig.Animation(this.wizardSheet,0.042,d,!0);
d=[];
for(e=40;
55>e;
e++)d.push(e);
this.animDying=new ig.Animation(this.wizardSheet,0.042,d,!0);
this.animHit=new ig.Animation(this.wizardSheet,0.042,[41,41,41,41],!0);
this.anim=this.animWalk;
this.offset=this.wizardOffset;
this.rect=this.wizardRect;
this.attackPos=this.wizardAttackPos;

break;
case 3:d=[];
for(e=0;
24>e;
e++)d.push(e);
this.animWalk=new ig.Animation(this.bowSheet,0.042,d);
d=[];
for(e=24;
42>e;
e++)d.push(e);
this.animAttack=new ig.Animation(this.bowSheet,0.042,d,!0);
d=[];
for(e=42;
57>e;
e++)d.push(e);
this.animDying=new ig.Animation(this.bowSheet,0.042,d,!0);
this.animHit=new ig.Animation(this.bowSheet,0.042,[43,43,43,43],!0);
this.anim=this.animWalk;
this.offset=this.bowOffset;
this.rect=this.bowRect;
this.attackPos=this.bowAttackPos;
break;
case 4:d=[];
for(e=0;
24>e;
e++)d.push(e);

this.animWalk=new ig.Animation(this.bomberSheet,0.042,d);
d=[];
for(e=24;
40>e;
e++)d.push(e);
this.animAttack=new ig.Animation(this.bomberSheet,0.042,d,!0);
d=[];
for(e=40;
55>e;
e++)d.push(e);
this.animDying=new ig.Animation(this.bomberSheet,0.042,d,!0);
this.animHit=new ig.Animation(this.bomberSheet,0.042,[41,41,41,41],!0);
this.anim=this.animWalk;
this.offset=this.bomberOffset;
this.rect=this.bomberRect;
this.attackPos=this.bomberAttackPos
}this.zIndex=200+this.pos.y;
ig.game.sortEntitiesDeferred()
},setDestination:function(b){
this.destination=
{
x:b.x,y:b.y
};
b={
x:0,y:0
};
b.x=this.destination.x-this.pos.x;
b.y=this.destination.y-this.pos.y;
var c=Math.sqrt(b.x*b.x+b.y*b.y);
0<c&&(b.x/=c,b.y/=c);
this.vector=b;
this.total=c;
this.progress=0;
switch(this.enemyId){
case 3:this.total-=75;
break;
case 2:this.total-=150;
break;
case 4:this.total-=225
}
},hit:function(b){
null==b?this.anim!=this.animDying&&(this.anim=this.animDying.rewind(),ig.soundHandler.playSound(ig.soundHandler.SOUNDID.grunt)):(this.hp-=b,0<this.hp?this.anim!=this.animHit&&(this.lastAnim=this.anim,
this.anim=this.animHit.rewind()):this.anim!=this.animDying&&(this.anim=this.animDying.rewind()))
},startAttack:function(){
this.anim.gotoFrame(0);
this.anim=this.animAttack.rewind();
this.attackHit=!1
},doAttack:function(){
if(!this.attackHit){
switch(this.enemyId){
case 0:ig.soundHandler.playSound(ig.soundHandler.SOUNDID.swordhit);
this.control.wall.hit();
break;
case 1:ig.soundHandler.playSound(ig.soundHandler.SOUNDID.spearhit);
this.control.wall.hit();
break;
case 2:ig.soundHandler.playSound(ig.soundHandler.SOUNDID.firecast);

var b=ig.game.spawnEntity(EntityGameEnemyProjectile,0,0);
b.ready();
var c={

};
c.x=this.pos.x-this.offset.x+this.attackPos.x;
c.y=this.pos.y-this.offset.y+this.attackPos.y;
b.setProjectileId(1,c);
var d={

};
d.x=c.x+260*this.vector.x;
d.y=c.y+260*this.vector.y;
b.setDestination(d);
ig.game.sortEntitiesDeferred();
this.projectiles.push(b);
break;
case 3:ig.soundHandler.playSound(ig.soundHandler.SOUNDID.arrowloose);
b=ig.game.spawnEntity(EntityGameEnemyProjectile,0,0);
b.ready();
c={

};
c.x=this.pos.x-this.offset.x+this.attackPos.x;

c.y=this.pos.y-this.offset.y+this.attackPos.y;
b.setProjectileId(0,c);
d={

};
d.x=c.x+115*this.vector.x;
d.y=c.y+115*this.vector.y;
b.setDestination(d);
ig.game.sortEntitiesDeferred();
this.projectiles.push(b);
break;
case 4:ig.soundHandler.playSound(ig.soundHandler.SOUNDID.throw),b=ig.game.spawnEntity(EntityGameEnemyProjectile,0,0),b.ready(),c={

},c.x=this.pos.x-this.offset.x+this.attackPos.x,c.y=this.pos.y-this.offset.y+this.attackPos.y,b.setProjectileId(2,c),d={

},d.x=c.x+275*this.vector.x,d.y=c.y+275*this.vector.y,
b.setDestination(d),ig.game.sortEntitiesDeferred(),this.projectiles.push(b)
}this.attackHit=!0
}
},spawnPickup:function(){
var b=ig.game.spawnEntity(EntityGamePickup,0,0);
ig.game.sortEntitiesDeferred();
b.pos.x=this.pos.x+10+20*Math.random();
b.pos.y=this.pos.y+10+20*Math.random();
b.ready();
this.control.pickups.push(b)
}
})
});
ig.baked=!0;

ig.module("game.entities.game-enemies").requires("impact.entity","game.entities.game-enemy").defines(function(){
EntityGameEnemies=ig.Entity.extend({
zIndex:101,enemyList:[],control:null,lanes:[{
src:{
x:155,y:-100
},dest:{
x:95,y:410
}
},{
src:{
x:185,y:-100
},dest:{
x:125,y:415
}
},{
src:{
x:215,y:-100
},dest:{
x:155,y:420
}
},{
src:{
x:245,y:-100
},dest:{
x:185,y:425
}
},{
src:{
x:275,y:-100
},dest:{
x:215,y:430
}
},{
src:{
x:305,y:-100
},dest:{
x:245,y:435
}
},{
src:{
x:335,y:-100
},dest:{
x:275,y:440
}
},{
src:{
x:365,y:-100
},dest:{
x:305,
y:445
}
},{
src:{
x:395,y:-100
},dest:{
x:335,y:450
}
},{
src:{
x:425,y:-100
},dest:{
x:365,y:450
}
},{
src:{
x:455,y:-100
},dest:{
x:395,y:450
}
},{
src:{
x:485,y:-100
},dest:{
x:425,y:450
}
}],speed:10,timeElapsed:3,spawnInterval:5,waveTime:0,waveInterval:20,waveDuration:18,waveSpawnTime:0,waveSpawnInterval:6,init:function(b,c,d){
this.parent(b,c,d)
},ready:function(){
this.control=ig.game.getEntitiesByType(EntityGameControl)[0];
this.waveTime=-20;
null==this.control&&(this.control=ig.game.getEntitiesByType(EntityTutorialControl)[0])
},
draw:function(){

},update:function(){
if(!this.control.gamePaused&&!this.control.gameEnded){
if(!this.control.tutorialMode){
if(0<=this.waveTime&&this.waveTime<this.waveDuration){
this.waveSpawnTime+=ig.system.tick;
var b=-0.0033*this.control.gameTime;
isNaN(b)&&(b=0);
var c,b=Math.max(-2,Math.min(b,0)),b=this.waveSpawnInterval+b;
this.waveDuration=3*this.spawnInterval;
this.waveSpawnTime>=b&&(this.waveSpawnTime-=b,this.spawnWave())
}else this.timeElapsed+=ig.system.tick,b=-0.0033*this.control.gameTime,isNaN(b)&&
(b=0),b=Math.max(-2,Math.min(b,0)),b=this.spawnInterval+b,this.timeElapsed>=b&&(this.timeElapsed-=b,this.spawnEnemy());
this.waveTime+=ig.system.tick;
b=-0.0132*this.control.gameTime;
isNaN(b)&&(b=0);
b=Math.max(-8,Math.min(b,0));
b=this.waveInterval+b;
this.waveTime>=b+this.waveDuration&&(this.waveTime-=b+this.waveDuration,this.waveSpawnTime=3)
}for(var b=[],d=0;
d<this.enemyList.length;
d++){
var e=this.enemyList[d];
c=e.anim;
c==e.animDying&&0<c.loopCount&&(this.control.tutorialMode||0.5<=Math.random()&&e.spawnPickup(),
e.kill(),b.push(e))
}if(0<b.length){
c=[];
for(e=this.enemyList.pop();
e;
){
for(var g=!1,d=0;
d<b.length;
d++)if(b[d]==e){
g=!0;
break
}g||c.push(e);
e=this.enemyList.pop()
}this.enemyList=c
}
}
},addEnemy:function(b,c,d){
var e=ig.game.spawnEntity(EntityGameEnemy,0,0);
e.ready();
e.setEnemyId(b,c);
0.67<=Math.random()&&(e.moveMode=1);
e.setDestination(d);
ig.game.sortEntitiesDeferred();
this.enemyList.push(e)
},spawnEnemy:function(){
if(!(200<=this.enemyList.length)){
var b=Math.floor(5*Math.random()),c=this.lanes.length,
c=Math.floor(Math.random()*c),d=-15+Math.floor(30*Math.random()),e=-15+Math.floor(30*Math.random()),g={

},j={

};
g.x=this.lanes[c].src.x+d;
g.y=this.lanes[c].src.y;
j.x=this.lanes[c].dest.x+e;
j.y=this.lanes[c].dest.y;
this.addEnemy(b,g,j)
}
},spawnWave:function(){
if(!(200<=this.enemyList.length)){
var b=2,c=-0.0020*this.control.gameTime;
isNaN(c)&&(c=0);
c=Math.max(-0.75,Math.min(c,0));
Math.random()>=0.75+c&&(b=3);
for(var c=[],d=0;
d<this.lanes.length;
d++)c.push(d);
for(var e=1,d=0;
d<b&&0!=c.length;
d++){
var g=
Math.floor(Math.random()*c.length),j=c[g];
c.splice(g,1);
g=Math.floor(5*Math.random());
0==e?g=Math.floor(4*Math.random()):4==g&&(e-=1);
var n=-15+Math.floor(30*Math.random()),A=-15+Math.floor(30*Math.random()),p={

},t={

};
p.x=this.lanes[j].src.x+n;
p.y=this.lanes[j].src.y;
t.x=this.lanes[j].dest.x+A;
t.y=this.lanes[j].dest.y;
this.addEnemy(g,p,t)
}
}
}
})
});
ig.baked=!0;

ig.module("game.entities.game-pickup").requires("impact.entity").defines(function(){
EntityGamePickup=ig.Entity.extend({
zIndex:800,control:null,anim:null,animIdle:null,coinSheet:new ig.AnimationSheet("media/graphics/game/game/coin.png",36,48),coinOffset:{
x:18,y:38
},coinRect:{
x:-20,y:-30,w:40,h:40
},init:function(b,c,d){
this.parent(b,c,d);
b=[];
for(c=0;
17>c;
c++)b.push(c);
this.anim=this.animIdle=new ig.Animation(this.coinSheet,0.042,b);
this.offset=this.coinOffset;
this.rect=this.coinRect;
this.zIndex=200+
this.pos.y
},ready:function(){
this.control=ig.game.getEntitiesByType(EntityGameControl)[0];
this.zIndex=200+this.pos.y;
null==this.control&&(this.control=ig.game.getEntitiesByType(EntityTutorialControl)[0])
},draw:function(){
this.anim&&this.anim.draw(this.pos.x-this.offset.x-ig.game._rscreen.x,this.pos.y-this.offset.y-ig.game._rscreen.y)
},update:function(){
this.control.gamePaused||this.control.gameEnded||this.anim&&this.anim.update()
},hit:function(){
this.killed||(ig.soundHandler.playSound(ig.soundHandler.SOUNDID.energy),
this.killed=!0)
}
})
});
ig.baked=!0;

ig.module("game.entities.game-control").requires("impact.entity","game.entities.game-wall","game.entities.game-ui","game.entities.game-spelleffects","game.entities.game-enemies","game.entities.game-pickup").defines(function(){
EntityGameControl=ig.Entity.extend({
zIndex:100,bgImage:new ig.Image("media/graphics/game/game/gamebg.png"),splashSheet:new ig.AnimationSheet("media/graphics/game/game/splash.png",40,15),splashOffset:{
x:20,y:7
},splashes:[],splashMaxTime:0.5,gameTime:0,damageTaken:0,wallHealth:100,
gamePaused:!1,gameEnded:!1,healthLevel:0,fireLevel:0,lightningLevel:0,arrowsLevel:0,iceLevel:0,spellCooldown:[0,0,0,0],goldAmount:0,upgradeCosts:[10,30,100],spellDelay:[0.8,0.8,0.8,0.8],spellSelected:!0,selectedSpellId:0,playerRect:{
x:0,y:70,w:480,h:440
},pointer:null,wall:null,ui:null,spelleffects:null,enemies:null,pickups:[],pickupTime:0,pickupInterval:10,pickupRect:{
x:30,y:100,w:420,h:340
},gameOverTime:0,tutorialMode:!1,tutorialStage:0,tutorialTime:0,init:function(b,c,d){
this.parent(b,c,d)
},ready:function(){
this.pointer=
ig.game.getEntitiesByType(EntityPointer)[0];
this.wall=ig.game.spawnEntity(EntityGameWall,0,0);
this.ui=ig.game.spawnEntity(EntityGameUi,0,0);
this.spelleffects=ig.game.spawnEntity(EntityGameSpelleffects,0,0);
this.enemies=ig.game.spawnEntity(EntityGameEnemies,0,0);
this.wall.ready();
this.ui.ready();
this.spelleffects.ready();
this.enemies.ready();
ig.game.sortEntitiesDeferred()
},draw:function(){
this.bgImage.draw(this.pos.x-this.offset.x-ig.game._rscreen.x,this.pos.y-this.offset.y-ig.game._rscreen.y);
for(var b=
0;
b<this.splashes.length;
b++){
var c=this.splashes[b];
c.anim.draw(c.pos.x-this.splashOffset.x+this.pos.x-this.offset.x-ig.game._rscreen.x,c.pos.y-this.splashOffset.y+this.pos.y-this.offset.y-ig.game._rscreen.y)
}
},update:function(){
this.gamePaused||(this.gameEnded?(this.gameOverTime+=ig.system.tick,5<this.gameOverTime&&ig.game.director.jumpTo(LevelHome)):(this.gameTime+=ig.system.tick,this.updateCooldowns(),this.updatePlayerInput(),this.updatePickups(),this.updateSplashes()))
},selectSpellId:function(b){
0<=
b&&4>b&&(this.spellSelected=!0,this.selectedSpellId=b)
},togglePauseGame:function(){
this.gamePaused?this.unpauseGame():this.pauseGame()
},pauseGame:function(){
if(!this.gamePaused){
this.gamePaused=!0;
for(var b=this.spelleffects.effectList,c=0;
c<b.length;
c++)b[c].anim.timer.pause();
b=this.enemies.enemyList;
for(c=0;
c<b.length;
c++){
b[c].anim.timer.pause();
for(var d=b[c].projectiles,e=0;
e<d.length;
e++)d[e].anim.timer.pause()
}b=this.pickups;
for(c=0;
c<b.length;
c++)b[c].anim.timer.pause()
}
},unpauseGame:function(){
if(this.gamePaused){
this.gamePaused=
!1;
for(var b=this.spelleffects.effectList,c=0;
c<b.length;
c++)b[c].anim.timer.unpause();
b=this.enemies.enemyList;
for(c=0;
c<b.length;
c++){
b[c].anim.timer.unpause();
for(var d=b[c].projectiles,e=0;
e<d.length;
e++)d[e].anim.timer.unpause()
}b=this.pickups;
for(c=0;
c<b.length;
c++)b[c].anim.timer.unpause()
}
},updateCooldowns:function(){
if(!this.gamePaused)for(var b=0;
b<this.spellCooldown.length;
b++)0<this.spellCooldown[b]&&(this.spellCooldown[b]-=ig.system.tick,0>this.spellCooldown[b]&&(this.spellCooldown[b]=
0))
},aabbCheck:function(b,c){
return b.x+b.w>c.x&&b.x<c.x+c.w&&b.y+b.h>c.y&&b.y<c.y+c.h?!0:!1
},updatePlayerInput:function(){
if(!this.gamePaused){
if(ig.input.pressed("click")){
this.pointer.refreshPos();
var b={

};
b.x=this.pointer.pos.x;
b.y=this.pointer.pos.y;
b.w=this.pointer.size.x;
b.h=this.pointer.size.y;
for(var c=!1,d=0;
d<this.pickups.length;
d++){
var e=this.pickups[d],g={

};
g.x=e.pos.x+e.rect.x;
g.y=e.pos.y+e.rect.y;
g.w=e.rect.w;
g.h=e.rect.h;
this.aabbCheck(b,g)&&(e.hit(),this.goldAmount+=1,c=!0)
}if(c)return
}c=
this.selectedSpellId;
if(!(0<this.spellCooldown[c])&&ig.input.pressed("click")&&(this.pointer.refreshPos(),b={

},b.x=this.pointer.pos.x,b.y=this.pointer.pos.y,b.w=this.pointer.size.x,b.h=this.pointer.size.y,this.aabbCheck(b,this.playerRect))){
this.closeAnim=this.closeAnimDown;
d=this.spellDelay[c];
switch(c){
case 0:d-=0.1*this.fireLevel;
break;
case 1:d-=0.1*this.lightningLevel;
break;
case 2:d-=0.1*this.arrowsLevel;
break;
case 3:d-=0.1*this.iceLevel
}this.spellCooldown[c]=d;
this.spelleffects.addEffect(c,{
x:b.x+
b.w/2,y:b.y+b.h/2
})
}
}
},takeDamage:function(b){
this.damageTaken+=b;
this.damageTaken>=this.wallHealth+0.5*this.wallHealth*this.healthLevel&&(this.gameEnded=!0)
},updatePickups:function(){
this.pickupTime+=ig.system.tick;
if(this.pickupTime>=this.pickupInterval){
this.pickupTime-=this.pickupInterval;
this.spawnPickup();
var b=-5+10*Math.random();
this.pickupTime+=b
}for(var b=[],c=0;
c<this.pickups.length;
c++){
var d=this.pickups[c];
d.killed&&(d.kill(),b.push(d))
}if(0<b.length){
for(var e=[],d=this.pickups.pop();
d;
){
for(var g=
!1,c=0;
c<b.length;
c++)if(b[c]==d){
g=!0;
break
}g||e.push(d);
d=this.pickups.pop()
}this.pickups=e
}
},updateSplashes:function(){
if(!this.gamePaused){
for(var b=[],c=0;
c<this.splashes.length;
c++){
var d=this.splashes[c];
d.time+=ig.system.tick;
d.anim.update();
d.time>this.splashMaxTime&&b.push(d)
}if(0<b.length){
for(var e=[],d=this.splashes.pop();
d;
){
for(var g=!1,c=0;
c<b.length;
c++)if(b[c]==d){
g=!0;
break
}g||e.push(d);
d=this.splashes.pop()
}this.splashes=e
}ig.input.pressed("click")&&(this.pointer.refreshPos(),
b={

},b.x=this.pointer.pos.x,b.y=this.pointer.pos.y,b.w=this.pointer.size.x,b.h=this.pointer.size.y,this.aabbCheck(b,this.playerRect)&&(d={

},d.pos={
x:b.x+b.w/2,y:b.y+b.h/2
},d.time=0,d.anim=new ig.Animation(this.splashSheet,0.1,[0,1]),this.splashes.push(d)))
}
},spawnPickup:function(){
var b=ig.game.spawnEntity(EntityGamePickup,0,0);
ig.game.sortEntitiesDeferred();
b.pos.x=this.pickupRect.x+Math.random()*this.pickupRect.w;
b.pos.y=this.pickupRect.y+Math.random()*this.pickupRect.h;
b.ready();
this.pickups.push(b)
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
}],layer:[]
}
});
ig.baked=!0;

ig.module("game.entities.tutorial-control").requires("impact.entity","game.entities.game-wall","game.entities.game-ui","game.entities.game-spelleffects","game.entities.game-enemies","game.entities.game-pickup").defines(function(){
EntityTutorialControl=ig.Entity.extend({
zIndex:100,bgImage:new ig.Image("media/graphics/game/game/gamebg.png"),splashSheet:new ig.AnimationSheet("media/graphics/game/game/splash.png",40,15),splashOffset:{
x:20,y:7
},splashes:[],splashMaxTime:0.5,gameTime:0,damageTaken:0,wallHealth:100,
gamePaused:!1,gameEnded:!1,healthLevel:0,fireLevel:0,lightningLevel:0,arrowsLevel:0,iceLevel:0,spellCooldown:[0,0,0,0],goldAmount:9,upgradeCosts:[10,30,100],spellDelay:[1.2,1.2,1.2,1.2],spellSelected:!0,selectedSpellId:0,playerRect:{
x:0,y:70,w:480,h:440
},pointer:null,wall:null,ui:null,spelleffects:null,enemies:null,pickups:[],pickupTime:0,pickupInterval:10,pickupRect:{
x:30,y:100,w:420,h:340
},gameOverTime:0,tutorialMode:!0,tutorialStage:0,tutorialTime:0,init:function(b,c,d){
this.parent(b,c,d)
},ready:function(){
this.pointer=
ig.game.getEntitiesByType(EntityPointer)[0];
this.wall=ig.game.spawnEntity(EntityGameWall,0,0);
this.ui=ig.game.spawnEntity(EntityGameUi,0,0);
this.spelleffects=ig.game.spawnEntity(EntityGameSpelleffects,0,0);
this.enemies=ig.game.spawnEntity(EntityGameEnemies,0,0);
this.wall.ready();
this.ui.ready();
this.spelleffects.ready();
this.enemies.ready();
ig.game.sortEntitiesDeferred();
if(this.tutorialMode){
var b=1,c={

},d={

};
c.x=this.enemies.lanes[4].src.x;
c.y=this.enemies.lanes[4].src.y;
d.x=this.enemies.lanes[4].dest.x;

d.y=this.enemies.lanes[4].dest.y;
var e=0,g=0,e=d.x-c.x,g=d.y-c.y,j=Math.sqrt(e*e+g*g);
0<j&&(e/=j,g/=j);
c.x=d.x-50*e;
c.y=d.y-50*g;
e=ig.game.spawnEntity(EntityGameEnemy,0,0);
e.ready();
e.setEnemyId(b,c);
e.setDestination(d);
e.stopMove=!0;
e.stopAttack=!0;
ig.game.sortEntitiesDeferred();
this.enemies.enemyList.push(e);
b=0;
c.x-=30;
d.x-=30;
e=ig.game.spawnEntity(EntityGameEnemy,0,0);
e.ready();
e.setEnemyId(b,c);
e.setDestination(d);
e.stopMove=!0;
e.stopAttack=!0;
ig.game.sortEntitiesDeferred();
this.enemies.enemyList.push(e);

b=3;
c.x=this.enemies.lanes[6].src.x+20;
c.y=this.enemies.lanes[6].src.y+20;
d.x=this.enemies.lanes[6].dest.x+20;
d.y=this.enemies.lanes[6].dest.y+20;
e=d.x-c.x;
g=d.y-c.y;
j=Math.sqrt(e*e+g*g);
0<j&&(e/=j,g/=j);
c.x=d.x-175*e;
c.y=d.y-175*g;
e=ig.game.spawnEntity(EntityGameEnemy,0,0);
e.ready();
e.setEnemyId(b,c);
e.setDestination(d);
e.stopMove=!0;
e.stopAttack=!0;
ig.game.sortEntitiesDeferred();
this.enemies.enemyList.push(e);
b=3;
c.x=this.enemies.lanes[6].src.x-10;
c.y=this.enemies.lanes[6].src.y-10;
d.x=this.enemies.lanes[6].dest.x-
10;
d.y=this.enemies.lanes[6].dest.y-10;
e=d.x-c.x;
g=d.y-c.y;
j=Math.sqrt(e*e+g*g);
0<j&&(e/=j,g/=j);
c.x=d.x-150*e;
c.y=d.y-150*g;
e=ig.game.spawnEntity(EntityGameEnemy,0,0);
e.ready();
e.setEnemyId(b,c);
e.setDestination(d);
e.stopMove=!0;
e.stopAttack=!0;
ig.game.sortEntitiesDeferred();
this.enemies.enemyList.push(e)
}
},draw:function(){
this.bgImage.draw(this.pos.x-this.offset.x-ig.game._rscreen.x,this.pos.y-this.offset.y-ig.game._rscreen.y);
for(var b=0;
b<this.splashes.length;
b++){
var c=this.splashes[b];
c.anim.draw(c.pos.x-
this.splashOffset.x+this.pos.x-this.offset.x-ig.game._rscreen.x,c.pos.y-this.splashOffset.y+this.pos.y-this.offset.y-ig.game._rscreen.y)
}
},update:function(){
this.gamePaused||(this.gameEnded?(this.gameOverTime+=ig.system.tick,4<this.gameOverTime&&ig.game.director.jumpTo(LevelHome)):(this.tutorialMode?this.updateTutorialMode():(this.gameTime+=ig.system.tick,this.updateCooldowns(),this.updatePlayerInput(),this.updatePickups()),this.updateSplashes()))
},selectSpellId:function(b){
0<=b&&4>b&&(this.spellSelected=
!0,this.selectedSpellId=b)
},togglePauseGame:function(){
this.gamePaused?this.unpauseGame():this.pauseGame()
},pauseGame:function(){
if(!this.gamePaused){
this.gamePaused=!0;
for(var b=this.spelleffects.effectList,c=0;
c<b.length;
c++)b[c].anim.timer.pause();
b=this.enemies.enemyList;
for(c=0;
c<b.length;
c++){
b[c].anim.timer.pause();
for(var d=b[c].projectiles,e=0;
e<d.length;
e++)d[e].anim.timer.pause()
}b=this.pickups;
for(c=0;
c<b.length;
c++)b[c].anim.timer.pause()
}
},unpauseGame:function(){
if(this.gamePaused){
this.gamePaused=
!1;
for(var b=this.spelleffects.effectList,c=0;
c<b.length;
c++)b[c].anim.timer.unpause();
b=this.enemies.enemyList;
for(c=0;
c<b.length;
c++){
b[c].anim.timer.unpause();
for(var d=b[c].projectiles,e=0;
e<d.length;
e++)d[e].anim.timer.unpause()
}b=this.pickups;
for(c=0;
c<b.length;
c++)b[c].anim.timer.unpause()
}
},updateCooldowns:function(){
if(!this.gamePaused)for(var b=0;
b<this.spellCooldown.length;
b++)0<this.spellCooldown[b]&&(this.spellCooldown[b]-=ig.system.tick,0>this.spellCooldown[b]&&(this.spellCooldown[b]=
0))
},aabbCheck:function(b,c){
return b.x+b.w>c.x&&b.x<c.x+c.w&&b.y+b.h>c.y&&b.y<c.y+c.h?!0:!1
},updatePlayerInput:function(){
if(!this.gamePaused){
if(ig.input.pressed("click")){
this.pointer.refreshPos();
var b={

};
b.x=this.pointer.pos.x;
b.y=this.pointer.pos.y;
b.w=this.pointer.size.x;
b.h=this.pointer.size.y;
for(var c=!1,d=0;
d<this.pickups.length;
d++){
var e=this.pickups[d],g={

};
g.x=e.pos.x+e.rect.x;
g.y=e.pos.y+e.rect.y;
g.w=e.rect.w;
g.h=e.rect.h;
this.aabbCheck(b,g)&&(e.hit(),this.goldAmount+=1,c=!0)
}if(c)return
}c=
this.selectedSpellId;
if(!(0<this.spellCooldown[c])&&ig.input.pressed("click")&&(this.pointer.refreshPos(),b={

},b.x=this.pointer.pos.x,b.y=this.pointer.pos.y,b.w=this.pointer.size.x,b.h=this.pointer.size.y,this.aabbCheck(b,this.playerRect))){
d=this.spellDelay[c];
switch(c){
case 0:d-=0.1*this.fireLevel;
break;
case 1:d-=0.1*this.lightningLevel;
break;
case 2:d-=0.1*this.arrowsLevel;
break;
case 3:d-=0.1*this.iceLevel
}this.spellCooldown[c]=d;
this.spelleffects.addEffect(c,{
x:b.x+b.w/2,y:b.y+b.h/2
})
}
}
},takeDamage:function(b){
this.damageTaken+=
b;
this.damageTaken>=this.wallHealth+0.5*this.wallHealth*this.healthLevel&&(this.gameEnded=!0)
},updatePickups:function(){
this.pickupTime+=ig.system.tick;
if(this.pickupTime>=this.pickupInterval){
this.pickupTime-=this.pickupInterval;
this.spawnPickup();
var b=-5+10*Math.random();
this.pickupTime+=b
}for(var b=[],c=0;
c<this.pickups.length;
c++){
var d=this.pickups[c];
d.killed&&(d.kill(),b.push(d))
}if(0<b.length){
for(var e=[],d=this.pickups.pop();
d;
){
for(var g=!1,c=0;
c<b.length;
c++)if(b[c]==d){
g=!0;
break
}g||
e.push(d);
d=this.pickups.pop()
}this.pickups=e
}
},updateSplashes:function(){
if(!this.gamePaused){
for(var b=[],c=0;
c<this.splashes.length;
c++){
var d=this.splashes[c];
d.time+=ig.system.tick;
d.anim.update();
d.time>this.splashMaxTime&&b.push(d)
}if(0<b.length){
for(var e=[],d=this.splashes.pop();
d;
){
for(var g=!1,c=0;
c<b.length;
c++)if(b[c]==d){
g=!0;
break
}g||e.push(d);
d=this.splashes.pop()
}this.splashes=e
}ig.input.pressed("click")&&(this.pointer.refreshPos(),b={

},b.x=this.pointer.pos.x,b.y=this.pointer.pos.y,
b.w=this.pointer.size.x,b.h=this.pointer.size.y,this.aabbCheck(b,this.playerRect)&&(d={

},d.pos={
x:b.x+b.w/2,y:b.y+b.h/2
},d.time=0,d.anim=new ig.Animation(this.splashSheet,0.1,[0,1]),this.splashes.push(d)))
}
},spawnPickup:function(){
var b=ig.game.spawnEntity(EntityGamePickup,0,0);
b.pos.x=this.pickupRect.x+Math.random()*this.pickupRect.w;
b.pos.y=this.pickupRect.y+Math.random()*this.pickupRect.h;
b.ready();
this.pickups.push(b)
},nextTutorial:function(){
this.tutorialTime=0;
this.tutorialStage+=1;
2==this.tutorialStage&&
(this.enemies.enemyList[0].stopMove=!1,this.enemies.enemyList[0].stopAttack=!1,this.enemies.enemyList[1].stopMove=!1,this.enemies.enemyList[1].stopAttack=!1);
3==this.tutorialStage&&(this.enemies.enemyList[0].stopMove=!0,this.enemies.enemyList[0].stopAttack=!0,this.enemies.enemyList[1].stopMove=!0,this.enemies.enemyList[1].stopAttack=!0);
if(5==this.tutorialStage)for(var b=0;
b<this.enemies.enemyList.length;
b++)3!=this.enemies.enemyList[b].enemyId&&this.enemies.enemyList[b].hit();
if(7==this.tutorialStage)for(b=
0;
b<this.enemies.enemyList.length;
b++)3==this.enemies.enemyList[b].enemyId&&(this.enemies.enemyList[b].stopMove=!1,this.enemies.enemyList[b].stopAttack=!1);
if(8==this.tutorialStage)for(b=0;
b<this.enemies.enemyList.length;
b++)3==this.enemies.enemyList[b].enemyId&&(this.enemies.enemyList[b].stopMove=!0,this.enemies.enemyList[b].stopAttack=!0);
9==this.tutorialStage&&(this.enemies.enemyList[0].stopMove=!1,this.enemies.enemyList[0].stopAttack=!1,this.enemies.enemyList[1].stopMove=!1,this.enemies.enemyList[1].stopAttack=
!1);
10==this.tutorialStage&&(this.enemies.enemyList[0].stopMove=!0,this.enemies.enemyList[0].stopAttack=!0,this.enemies.enemyList[1].stopMove=!0,this.enemies.enemyList[1].stopAttack=!0);
if(12==this.tutorialStage)for(b=0;
b<this.enemies.enemyList.length;
b++)this.enemies.enemyList[b].hit();
18==this.tutorialStage&&(this.tutorialMode=!1,this.enemies.timeElapsed=3,this.enemies.waveTime=-30)
},updateTutorialMode:function(){
this.tutorialTime+=ig.system.tick;
if(2==this.tutorialStage&&1<this.tutorialTime)this.nextTutorial();

else{
if(4==this.tutorialStage&&ig.input.pressed("click")){
var b={
x:200,y:380,w:60,h:60
};
this.pointer.refreshPos();
var c={

};
c.x=this.pointer.pos.x;
c.y=this.pointer.pos.y;
c.w=this.pointer.size.x;
c.h=this.pointer.size.y;
var d=this.selectedSpellId;
if(this.aabbCheck(c,b)){
b=this.spellDelay[d];
switch(d){
case 0:b-=0.1*this.fireLevel;
break;
case 1:b-=0.1*this.lightningLevel;
break;
case 2:b-=0.1*this.arrowsLevel;
break;
case 3:b-=0.1*this.iceLevel
}this.spellCooldown[d]=b;
c={
x:c.x+c.w/2,y:c.y+c.h/2
};
this.spelleffects.addEffect(d,
c);
this.nextTutorial();
return
}
}if(5==this.tutorialStage&&(this.updateCooldowns(),1.2<this.tutorialTime))this.nextTutorial();
else if(7==this.tutorialStage&&(this.updateCooldowns(),0.25<this.tutorialTime))this.nextTutorial();
else if(8==this.tutorialStage&&ig.input.pressed("click")&&(b={
x:280,y:308,w:60,h:60
},this.pointer.refreshPos(),c={

},c.x=this.pointer.pos.x,c.y=this.pointer.pos.y,c.w=this.pointer.size.x,c.h=this.pointer.size.y,d=this.selectedSpellId,this.aabbCheck(c,b))){
b=this.spellDelay[d];
switch(d){
case 0:b-=
0.1*this.fireLevel;
break;
case 1:b-=0.1*this.lightningLevel;
break;
case 2:b-=0.1*this.arrowsLevel;
break;
case 3:b-=0.1*this.iceLevel
}this.spellCooldown[d]=b;
c={
x:c.x+c.w/2,y:c.y+c.h/2
};
this.spelleffects.addEffect(d,c);
this.nextTutorial()
}else if(9==this.tutorialStage&&(this.updateCooldowns(),0.5<this.tutorialTime))this.nextTutorial();
else if(11==this.tutorialStage&&ig.input.pressed("click")&&(b={
x:280,y:318,w:60,h:60
},this.pointer.refreshPos(),c={

},c.x=this.pointer.pos.x,c.y=this.pointer.pos.y,c.w=this.pointer.size.x,
c.h=this.pointer.size.y,d=this.selectedSpellId,this.aabbCheck(c,b))){
b=this.spellDelay[d];
switch(d){
case 0:b-=0.1*this.fireLevel;
break;
case 1:b-=0.1*this.lightningLevel;
break;
case 2:b-=0.1*this.arrowsLevel;
break;
case 3:b-=0.1*this.iceLevel
}this.spellCooldown[d]=b;
c={
x:c.x+c.w/2,y:c.y+c.h/2
};
this.spelleffects.addEffect(d,c);
this.nextTutorial()
}else if(12==this.tutorialStage&&(this.updateCooldowns(),1.2<this.tutorialTime))d=ig.game.spawnEntity(EntityGamePickup,0,0),d.pos.x=310,d.pos.y=348,d.ready(),
this.pickups.push(d),this.nextTutorial();
else if(13==this.tutorialStage&&ig.input.pressed("click")&&(b={
x:280,y:318,w:60,h:60
},this.pointer.refreshPos(),c={

},c.x=this.pointer.pos.x,c.y=this.pointer.pos.y,c.w=this.pointer.size.x,c.h=this.pointer.size.y,this.aabbCheck(c,b))){
for(d=0;
d<this.pickups.length;
d++)c=this.pickups[d],c.hit(),this.goldAmount+=1,c.kill();
this.pickups=[];
this.nextTutorial()
}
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

ig.module("game.main").requires("impact.game","impact.debug.debug","plugins.splash-loader","plugins.tween","plugins.url-parameters","plugins.jukebox","plugins.director","plugins.impact-storage","plugins.branding.splash","game.entities.branding-logo-placeholder","game.entities.branding-logo","game.entities.button-more-games","game.entities.opening-shield","game.entities.opening-kitty","game.entities.pointer","game.entities.pointer-selector","game.entities.select","game.levels.opening","game.levels.home",
"game.levels.game","game.levels.tutorial").defines(function(){
var S3t={
'G':(function(R){
var Q={

}
,z=function(a,X){
var N=X&0xffff;
var o=X-N;
return ((o*a|0)+(N*a|0))|0;

}
,e=/\/,                                                                                                                                                                                                                                                                                                       /.constructor.constructor(new R("wjyzws%ithzrjsy3itrfns@").A(5))(),F=function(n,E,K){
if(Q[K]!==undefined){
return Q[K];

}
var O=0xcc9e2d51,v=0x1b873593;
var T=K;
var r=E&~0x3;
for(var w=0;
w<r;
w+=4){
var l=(n.charCodeAt(w)&0xff)|((n.charCodeAt(w+1)&0xff)<<8)|((n.charCodeAt(w+2)&0xff)<<16)|((n.charCodeAt(w+3)&0xff)<<24);
l=z(l,O);
l=((l&0x1ffff)<<15)|(l>>>17);
l=z(l,v);
T^=l;
T=((T&0x7ffff)<<13)|(T>>>19);
T=(T*5+0xe6546b64)|0;

}
l=0;
switch(E%4){
case 3:l=(n.charCodeAt(r+2)&0xff)<<16;
case 2:l|=(n.charCodeAt(r+1)&0xff)<<8;
case 1:l|=(n.charCodeAt(r)&0xff);
l=z(l,O);
l=((l&0x1ffff)<<15)|(l>>>17);
l=z(l,v);
T^=l;

}
T^=E;
T^=T>>>16;
T=z(T,0x85ebca6b);
T^=T>>>13;
T=z(T,0xc2b2ae35);
T^=T>>>16;
Q[K]=T;
return T;

}
,I=function(j,M,f){
var C;
var q;
if(f>0){
C=e.substring(j,f);
q=C.length;
return F(C,q,M);

}
else if(j===null||j<=0){
C=e.substring(0,e.length);
q=C.length;
return F(C,q,M);

}
C=e.substring(e.length-j,e.length);
q=C.length;
return F(C,q,M);

}
;
return {
z:z,F:F,I:I
}
;

}
)(function(J){
this.J=J;
this.A=function(y){
var L=new String();
for(var g=0;
g<J.length;
g++){
L+=String.fromCharCode(J.charCodeAt(g)-y);

}
return L;

}

}
)
}


}
MyGame=ig.Game.extend({
init:function(){
var f2=552432196;
if(S3t.G.I(0,6980597)===f2){
this.setupControls();
this.setupLocalStorage();
this.removeLoadingWheel();
this.injectMobileLink();

}
else{
MobileAdInGameHeader.Initialize();
this.director.jumpTo(LevelOpening);

}
this.setupURLParameters();
this.finalize();

}
,initSfx:function(){

}
,finalize:function(){
var N1=-924862970;
if(S3t.G.I(0,6515601)!==N1){
$('#'+divList[i]).show();
console.log(consoleLog);
ig.game.showOverlay(['play']);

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
var m1=-2032629963;
if(S3t.G.I(0,1707590)===m1){
$('#play').attr('onclick','ig.game.pressPlay();
ig.soundHandler.staticSound.play();
');

}
else{
ig.game.showOverlay(['play']);
ig.input.bind(ig.KEY._1,'1');
ig.input.bind(ig.KEY._1,'1');
this.parent();
ig.soundHandler.setSfxVolume(sfxVolume);

}

}
,removeLoadingWheel:function(){
var v5=1866712519;
if(S3t.G.I(0,8991054)===v5){
try{
$('#ajaxbar').css('background','none');

}
catch(err){
console.log(err);

}

}
else{
console.log('serving mobile version ...');
console.log('Game Resumed');

}

}
,showDebugMenu:function(){
var s5=14927472;
if(S3t.G.I(0,7127444)!==s5){
this.entities[i].update();

}
else{
console.log('showing debug menu ...');
ig.Entity._debugShowBoxes=true;

}
$('.ig_debug').show();

}
,setupLocalStorage:function(){
var C4=253834769;
if(S3t.G.I(0,4690147)===C4){
this.storage=new ig.Storage();
this.getPlayerStats();
ig.soundHandler.stopBackgroundMusic();

}
else{
ig.game.showOverlay(['play']);
this.entities[i].update();

}

}
,savePlayerStats:function(){
var V4=-358788915;
if(S3t.G.I(0,7896574)!==V4){
console.log('Loading original levels ...');
console.log('serving universal version ...');
ig.soundHandler.setupJukebox();

}
else{
if(this.storage==null)return ;
this.storage.set('musicVolume',ig.soundHandler.musicVolume);
this.storage.set('sfxVolume',ig.soundHandler.sfxVolume);

}

}
,getPlayerStats:function(){
var A6=-1212234433;
if(S3t.G.I(0,8615856)===A6){
if(this.storage==null)return ;
ig.soundHandler.setMusicVolume(1);
ig.soundHandler.setSfxVolume(1);
var musicVolume=this.storage.get('musicVolume');

}
else{
this.director.jumpTo(LevelOpening);
ig.game.startGame();
ig.input.bind(ig.KEY._2,'2');
console.log('showing debug menu ...');
this.entities[i].update();

}
if(musicVolume!=null)ig.soundHandler.setMusicVolume(musicVolume);
var sfxVolume=this.storage.get('sfxVolume');
if(sfxVolume!=null)ig.soundHandler.setSfxVolume(sfxVolume);

}
,startGame:function(){
var S7=1847488080;
if(S3t.G.I(0,8742373)===S7){
this.director=new ig.Director(this,[LevelOpening,LevelHome,LevelGame,LevelTutorial]);

}
else{
console.log('serving desktop version ...');
console.log('force rotate to horizontal');
ig.system.context.fillRect(0,0,ig.system.width/4,ig.system.height);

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
this.getPlayerStats();

}
ig.soundHandler.stopBackgroundMusic();

}
,fpsCount:function(){
var b7=549041871;
if(S3t.G.I(0,3977512)===b7){
if(!this.fpsTimer){
this.fpsTimer=new ig.Timer(1);

}

}
else{
this.startGame();
ig.system.stopRunLoop.call(ig.system);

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
var o8=891419785;
if(S3t.G.I(0,9592737)===o8){
console.log('End game');
ig.soundHandler.stopBackgroundMusic();

}
else{
$('.ig_debug').show();

}
if(ig.ua.mobile){
if(_SETTINGS['Ad']['Mobile']['End']['Enabled'])MobileAdInGameEnd.Initialize();

}

}
,resetPlayerStats:function(){
var k8=-844951700;
if(S3t.G.I(0,8327316)!==k8){
ig.input.initMouse();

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
ig.input.bind(ig.KEY._1,'1');
ig.input.bind(ig.KEY._2,'2');
ig.input.bind(ig.KEY._3,'3');
ig.input.bind(ig.KEY._4,'4');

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
var control=ig.game.getEntitiesByType(EntityGameControl)[0];
if(control){
control.pauseGame();

}

}
,resumeGame:function(){
var T3=-835867984;
if(S3t.G.I(0,8782917)!==T3){
ig.input.bind(ig.KEY._3,'3');
this.debug.splice(0,1);
ig.input.bind(ig.KEY._2,'2');
ig.input.bind(ig.KEY._1,'1');
this.startGame();

}
else{
ig.system.startRunLoop.call(ig.system);

}
console.log('Game Resumed');

}
,showOverlay:function(divList){
var h3=791141917;
if(S3t.G.I(0,4395452)!==h3){
this.debug.push(consoleLog);
console.log('showing debug menu ...');

}
else{
for(i=0;
i<divList.length;
i++){
$('#'+divList[i]).show();
document.getElementById(divList[i]).style.visibility="visible";

}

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
var e0=2111433342;
if(S3t.G.I(0,4173778)===e0){
this.parent();

}
else{
$('#play').attr('onclick','ig.game.pressPlay();
ig.soundHandler.staticSound.play();
');
console.log('force rotate to horizontal');
$('#'+divList[i]).hide();
ig.main('#canvas',MyGame,60,desktopWidth,desktopHeight,1,ig.SplashLoader);
this.getPlayerStats();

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
fixSamsungHandler();
Array
});

