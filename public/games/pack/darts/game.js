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
SelectPlayer:"Select Player",Win:"You Win!",Lose:"You Lose!",Draw:"Draw!",Score:"Score",Time:"Time",Player:"Player",
Computer:"Computer",Points:"Points: ",Round:"Rounds",Point:"Points",Home:"Home",Restart:"Restart",Play:"Play",Resplay:"Replay",Continue:"Continue",Instructions:"Instructions",Paused:"Paused",TutTitle:"Would you like to play the tutorial?",Yes:"Yes",No:"No",CTurn:"Computer is playing...",PTurn:"Your Turn",Bust:"Busts"
},Results:{
Title:"High score"
},Tutorial:{
Text1:"Swipe up and release to throw dart",Text2:"To cancel throw, hold click then swipe down",Text3:"Throw all 3 darts before the timer bar runs out, or get no points in that turn",
Text4:"Single area: Get 1x points",Text5:"Double area: Get 2x points",Text6:"Triple area: Get 3x points",Text7:"Bull's ring: Get 25 points",Text8:"Bullseye: Get 50 points",Text9:"Total points scored each turn are subtracted from score",Text91:"Goal is to reduce score to zero and the final dart must hit a double or the bullseye",Text92:"Otherwise score returns to what it was at the start of the turn",Text93:"If none of the players get to zero within 20 turns, player with lowest score wins",Text10:"Good luck!"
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
function d(b,l,v){
if(v===c&&1===b.nodeType)if(v="data-"+l.replace(sc,"-$1").toLowerCase(),v=b.getAttribute(v),"string"==typeof v){
try{
v="true"===v?!0:"false"===v?!1:"null"===v?null:+v+""===v?+v:tc.test(v)?f.parseJSON(v):v
}catch(M){

}f.data(b,l,v)
}else v=c;
return v
}function e(b){
for(var l in b)if(!("data"===l&&f.isEmptyObject(b[l]))&&"toJSON"!==l)return!1;
return!0
}function g(){
return!1
}function m(){
return!0
}function q(b){
return!b||!b.parentNode||11===b.parentNode.nodeType
}function s(b,
l){
do b=b[l];
while(b&&1!==b.nodeType);
return b
}function j(b,l,c){
l=l||0;
if(f.isFunction(l))return f.grep(b,function(b,t){
return!!l.call(b,t,b)===c
});
if(l.nodeType)return f.grep(b,function(b){
return b===l===c
});
if("string"==typeof l){
var M=f.grep(b,function(b){
return 1===b.nodeType
});
if(uc.test(l))return f.filter(l,M,!c);
l=f.filter(l,M)
}return f.grep(b,function(b){
return 0<=f.inArray(b,l)===c
})
}function n(b){
var l=ub.split("|");
b=b.createDocumentFragment();
if(b.createElement)for(;
l.length;
)b.createElement(l.pop());

return b
}function p(b,l){
if(1===l.nodeType&&f.hasData(b)){
var c,M,d;
M=f._data(b);
var j=f._data(l,M),x=M.events;
if(x)for(c in delete j.handle,j.events={

},x){
M=0;
for(d=x[c].length;
M<d;
M++)f.event.add(l,c,x[c][M])
}j.data&&(j.data=f.extend({

},j.data))
}
}function r(b,l){
var c;
1===l.nodeType&&(l.clearAttributes&&l.clearAttributes(),l.mergeAttributes&&l.mergeAttributes(b),c=l.nodeName.toLowerCase(),"object"===c?(l.parentNode&&(l.outerHTML=b.outerHTML),f.support.html5Clone&&b.innerHTML&&!f.trim(l.innerHTML)&&
(l.innerHTML=b.innerHTML)):"input"===c&&vb.test(b.type)?(l.defaultChecked=l.checked=b.checked,l.value!==b.value&&(l.value=b.value)):"option"===c?l.selected=b.defaultSelected:"input"===c||"textarea"===c?l.defaultValue=b.defaultValue:"script"===c&&l.text!==b.text&&(l.text=b.text),l.removeAttribute(f.expando))
}function u(b){
return"undefined"!=typeof b.getElementsByTagName?b.getElementsByTagName("*"):"undefined"!=typeof b.querySelectorAll?b.querySelectorAll("*"):[]
}function y(b){
vb.test(b.type)&&(b.defaultChecked=
b.checked)
}function A(b,l){
if(l in b)return l;
for(var c=l.charAt(0).toUpperCase()+l.slice(1),f=l,d=wb.length;
d--;
)if(l=wb[d]+c,l in b)return l;
return f
}function C(b,l){
return b=l||b,"none"===f.css(b,"display")||!f.contains(b.ownerDocument,b)
}function F(b,l){
for(var c,M,d=[],j=0,x=b.length;
j<x;
j++)c=b[j],c.style&&(d[j]=f._data(c,"olddisplay"),l?(!d[j]&&"none"===c.style.display&&(c.style.display=""),""===c.style.display&&C(c)&&(d[j]=f._data(c,"olddisplay",da(c.nodeName)))):(M=N(c,"display"),!d[j]&&
"none"!==M&&f._data(c,"olddisplay",M)));
for(j=0;
j<x;
j++)if(c=b[j],c.style&&(!l||"none"===c.style.display||""===c.style.display))c.style.display=l?d[j]||"":"none";
return b
}function B(b,l,c){
return(b=vc.exec(l))?Math.max(0,b[1]-(c||0))+(b[2]||"px"):l
}function D(b,l,c,j){
l=c===(j?"border":"content")?4:"width"===l?1:0;
for(var d=0;
4>l;
l+=2)"margin"===c&&(d+=f.css(b,c+ea[l],!0)),j?("content"===c&&(d-=parseFloat(N(b,"padding"+ea[l]))||0),"margin"!==c&&(d-=parseFloat(N(b,"border"+ea[l]+"Width"))||0)):(d+=
parseFloat(N(b,"padding"+ea[l]))||0,"padding"!==c&&(d+=parseFloat(N(b,"border"+ea[l]+"Width"))||0));
return d
}function Z(b,l,c){
var d="width"===l?b.offsetWidth:b.offsetHeight,j=!0,e=f.support.boxSizing&&"border-box"===f.css(b,"boxSizing");
if(0>=d||null==d){
d=N(b,l);
if(0>d||null==d)d=b.style[l];
if(xa.test(d))return d;
j=e&&(f.support.boxSizingReliable||d===b.style[l]);
d=parseFloat(d)||0
}return d+D(b,l,c||(e?"border":"content"),j)+"px"
}function da(b){
if(Wa[b])return Wa[b];
var l=f("<"+b+">").appendTo(z.body),
c=l.css("display");
l.remove();
if("none"===c||""===c){
la=z.body.appendChild(la||f.extend(z.createElement("iframe"),{
frameBorder:0,width:0,height:0
}));
if(!ma||!la.createElement)ma=(la.contentWindow||la.contentDocument).document,ma.write("<!doctype html><html><body>"),ma.close();
l=ma.body.appendChild(ma.createElement(b));
c=N(l,"display");
z.body.removeChild(la)
}return Wa[b]=c,c
}function G(b,l,c,d){
var j;
if(f.isArray(l))f.each(l,function(l,f){
c||wc.test(b)?d(b,f):G(b+"["+("object"==typeof f?l:"")+"]",
f,c,d)
});
else if(!c&&"object"===f.type(l))for(j in l)G(b+"["+j+"]",l[j],c,d);
else d(b,l)
}function xb(b){
return function(l,c){
"string"!=typeof l&&(c=l,l="*");
var d,j,e=l.toLowerCase().split(fa),x=0,n=e.length;
if(f.isFunction(c))for(;
x<n;
x++)d=e[x],(j=/^\+/.test(d))&&(d=d.substr(1)||"*"),d=b[d]=b[d]||[],d[j?"unshift":"push"](c)
}
}function ya(b,l,v,f,d,j){
d=d||l.dataTypes[0];
j=j||{

};
j[d]=!0;
var x;
d=b[d];
for(var e=0,n=d?d.length:0,g=b===Xa;
e<n&&(g||!x);
e++)x=d[e](l,v,f),"string"==typeof x&&(!g||j[x]?x=
c:(l.dataTypes.unshift(x),x=ya(b,l,v,f,x,j)));
return(g||!x)&&!j["*"]&&(x=ya(b,l,v,f,"*",j)),x
}function yb(b,l){
var v,d,j=f.ajaxSettings.flatOptions||{

};
for(v in l)l[v]!==c&&((j[v]?b:d||(d={

}))[v]=l[v]);
d&&f.extend(!0,b,d)
}function zb(){
try{
return new b.XMLHttpRequest
}catch(t){

}
}function Ab(){
return setTimeout(function(){
za=c
},0),za=f.now()
}function Bb(b,l,c){
var d,j=0,e=Aa.length,x=f.Deferred().always(function(){
delete n.elem
}),n=function(){
for(var l=za||Ab(),l=Math.max(0,g.startTime+g.duration-l),
c=1-(l/g.duration||0),v=0,f=g.tweens.length;
v<f;
v++)g.tweens[v].run(c);
return x.notifyWith(b,[g,c,l]),1>c&&f?l:(x.resolveWith(b,[g]),!1)
},g=x.promise({
elem:b,props:f.extend({

},l),opts:f.extend(!0,{
specialEasing:{

}
},c),originalProperties:l,originalOptions:c,startTime:za||Ab(),duration:c.duration,tweens:[],createTween:function(l,c){
var v=f.Tween(b,g.opts,l,c,g.opts.specialEasing[l]||g.opts.easing);
return g.tweens.push(v),v
},stop:function(l){
for(var c=0,v=l?g.tweens.length:0;
c<v;
c++)g.tweens[c].run(1);

return l?x.resolveWith(b,[g,l]):x.rejectWith(b,[g,l]),this
}
});
l=g.props;
c=g.opts.specialEasing;
var p,m,r,u;
for(d in l)if(p=f.camelCase(d),m=c[p],r=l[d],f.isArray(r)&&(m=r[1],r=l[d]=r[0]),d!==p&&(l[p]=r,delete l[d]),(u=f.cssHooks[p])&&"expand"in u)for(d in r=u.expand(r),delete l[p],r)d in l||(l[d]=r[d],c[d]=m);
else c[p]=m;
for(;
j<e;
j++)if(d=Aa[j].call(g,b,l,g.opts))return d;
var s=g;
f.each(l,function(b,t){
for(var l=(sa[b]||[]).concat(sa["*"]),c=0,v=l.length;
c<v&&!l[c].call(s,b,t);
c++);

});
return f.isFunction(g.opts.start)&&
g.opts.start.call(b,g),f.fx.timer(f.extend(n,{
anim:g,queue:g.opts.queue,elem:b
})),g.progress(g.opts.progress).done(g.opts.done,g.opts.complete).fail(g.opts.fail).always(g.opts.always)
}function P(b,l,c,f,d){
return new P.prototype.init(b,l,c,f,d)
}function Ba(b,l){
var c,f={
height:b
},d=0;
for(l=l?1:0;
4>d;
d+=2-l)c=ea[d],f["margin"+c]=f["padding"+c]=b;
return l&&(f.opacity=f.width=b),f
}function Cb(b){
return f.isWindow(b)?b:9===b.nodeType?b.defaultView||b.parentWindow:!1
}var Db,Ca,z=b.document,yc=b.location,
zc=b.navigator,Ac=b.jQuery,Bc=b.$,Eb=Array.prototype.push,Y=Array.prototype.slice,Fb=Array.prototype.indexOf,Cc=Object.prototype.toString,Ya=Object.prototype.hasOwnProperty,Za=String.prototype.trim,f=function(b,l){
return new f.fn.init(b,l,Db)
},Da=/[\-+]?(?:\d*\.|)\d+(?:[eE][\-+]?\d+|)/.source,Dc=/\S/,fa=/\s+/,Ec=/^[\s\uFEFF\xA0]+|[\s\uFEFF\xA0]+$/g,Fc=/^(?:[^#<]*(<[\w\W]+>)[^>]*$|#([\w\-]*)$)/,Gb=/^<(\w+)\s*\/?>(?:<\/\1>|)$/,Gc=/^[\],:{

}\s]*$/,Hc=/(?:^|:|,)(?:\s*\[)+/g,Ic=/\\(?:["\\\/bfnrt]|u[\da-fA-F]{
4
})/g,
Jc=/"[^"\\\r\n]*"|true|false|null|-?(?:\d\d*\.|)\d+(?:[eE][\-+]?\d+|)/g,Kc=/^-ms-/,Lc=/-([\da-z])/gi,Mc=function(b,l){
return(l+"").toUpperCase()
},Ea=function(){
z.addEventListener?(z.removeEventListener("DOMContentLoaded",Ea,!1),f.ready()):"complete"===z.readyState&&(z.detachEvent("onreadystatechange",Ea),f.ready())
},Hb={

};
f.fn=f.prototype={
constructor:f,init:function(b,l,v){
var d,j;
if(!b)return this;
if(b.nodeType)return this.context=this[0]=b,this.length=1,this;
if("string"==typeof b){
"<"===b.charAt(0)&&
">"===b.charAt(b.length-1)&&3<=b.length?d=[null,b,null]:d=Fc.exec(b);
if(d&&(d[1]||!l)){
if(d[1])return l=l instanceof f?l[0]:l,j=l&&l.nodeType?l.ownerDocument||l:z,b=f.parseHTML(d[1],j,!0),Gb.test(d[1])&&f.isPlainObject(l)&&this.attr.call(b,l,!0),f.merge(this,b);
if((l=z.getElementById(d[2]))&&l.parentNode){
if(l.id!==d[2])return v.find(b);
this.length=1;
this[0]=l
}return this.context=z,this.selector=b,this
}return!l||l.jquery?(l||v).find(b):this.constructor(l).find(b)
}return f.isFunction(b)?v.ready(b):
(b.selector!==c&&(this.selector=b.selector,this.context=b.context),f.makeArray(b,this))
},selector:"",jquery:"1.8.2",length:0,size:function(){
return this.length
},toArray:function(){
return Y.call(this)
},get:function(b){
return null==b?this.toArray():0>b?this[this.length+b]:this[b]
},pushStack:function(b,l,c){
b=f.merge(this.constructor(),b);
return b.prevObject=this,b.context=this.context,"find"===l?b.selector=this.selector+(this.selector?" ":"")+c:l&&(b.selector=this.selector+"."+l+"("+c+")"),b
},each:function(b,
l){
return f.each(this,b,l)
},ready:function(b){
return f.ready.promise().done(b),this
},eq:function(b){
return b=+b,-1===b?this.slice(b):this.slice(b,b+1)
},first:function(){
return this.eq(0)
},last:function(){
return this.eq(-1)
},slice:function(){
return this.pushStack(Y.apply(this,arguments),"slice",Y.call(arguments).join(","))
},map:function(b){
return this.pushStack(f.map(this,function(l,c){
return b.call(l,c,l)
}))
},end:function(){
return this.prevObject||this.constructor(null)
},push:Eb,sort:[].sort,splice:[].splice
};

f.fn.init.prototype=f.fn;
f.extend=f.fn.extend=function(){
var b,l,v,d,j,e,x=arguments[0]||{

},g=1,n=arguments.length,p=!1;
"boolean"==typeof x&&(p=x,x=arguments[1]||{

},g=2);
"object"!=typeof x&&!f.isFunction(x)&&(x={

});
for(n===g&&(x=this,--g);
g<n;
g++)if(null!=(b=arguments[g]))for(l in b)v=x[l],d=b[l],x!==d&&(p&&d&&(f.isPlainObject(d)||(j=f.isArray(d)))?(j?(j=!1,e=v&&f.isArray(v)?v:[]):e=v&&f.isPlainObject(v)?v:{

},x[l]=f.extend(p,e,d)):d!==c&&(x[l]=d));
return x
};
f.extend({
noConflict:function(t){
return b.$===
f&&(b.$=Bc),t&&b.jQuery===f&&(b.jQuery=Ac),f
},isReady:!1,readyWait:1,holdReady:function(b){
b?f.readyWait++:f.ready(!0)
},ready:function(b){
if(!(!0===b?--f.readyWait:f.isReady)){
if(!z.body)return setTimeout(f.ready,1);
f.isReady=!0;
!0!==b&&0<--f.readyWait||(Ca.resolveWith(z,[f]),f.fn.trigger&&f(z).trigger("ready").off("ready"))
}
},isFunction:function(b){
return"function"===f.type(b)
},isArray:Array.isArray||function(b){
return"array"===f.type(b)
},isWindow:function(b){
return null!=b&&b==b.window
},isNumeric:function(b){
return!isNaN(parseFloat(b))&&
isFinite(b)
},type:function(b){
return null==b?String(b):Hb[Cc.call(b)]||"object"
},isPlainObject:function(b){
if(!b||"object"!==f.type(b)||b.nodeType||f.isWindow(b))return!1;
try{
if(b.constructor&&!Ya.call(b,"constructor")&&!Ya.call(b.constructor.prototype,"isPrototypeOf"))return!1
}catch(l){
return!1
}for(var v in b);
return v===c||Ya.call(b,v)
},isEmptyObject:function(b){
for(var l in b)return!1;
return!0
},error:function(b){
throw Error(b);

},parseHTML:function(b,l,c){
var d;
return!b||"string"!=typeof b?null:
("boolean"==typeof l&&(c=l,l=0),l=l||z,(d=Gb.exec(b))?[l.createElement(d[1])]:(d=f.buildFragment([b],l,c?null:[]),f.merge([],(d.cacheable?f.clone(d.fragment):d.fragment).childNodes)))
},parseJSON:function(t){
if(!t||"string"!=typeof t)return null;
t=f.trim(t);
if(b.JSON&&b.JSON.parse)return b.JSON.parse(t);
if(Gc.test(t.replace(Ic,"@").replace(Jc,"]").replace(Hc,"")))return(new Function("return "+t))();
f.error("Invalid JSON: "+t)
},parseXML:function(t){
var l,v;
if(!t||"string"!=typeof t)return null;
try{
b.DOMParser?
(v=new DOMParser,l=v.parseFromString(t,"text/xml")):(l=new ActiveXObject("Microsoft.XMLDOM"),l.async="false",l.loadXML(t))
}catch(d){
l=c
}return(!l||!l.documentElement||l.getElementsByTagName("parsererror").length)&&f.error("Invalid XML: "+t),l
},noop:function(){

},globalEval:function(t){
t&&Dc.test(t)&&(b.execScript||function(t){
b.eval.call(b,t)
})(t)
},camelCase:function(b){
return b.replace(Kc,"ms-").replace(Lc,Mc)
},nodeName:function(b,l){
return b.nodeName&&b.nodeName.toLowerCase()===l.toLowerCase()
},
each:function(b,l,v){
var d,j=0,e=b.length,x=e===c||f.isFunction(b);
if(v)if(x)for(d in b){
if(!1===l.apply(b[d],v))break
}else for(;
j<e&&!1!==l.apply(b[j++],v);
);
else if(x)for(d in b){
if(!1===l.call(b[d],d,b[d]))break
}else for(;
j<e&&!1!==l.call(b[j],j,b[j++]);
);
return b
},trim:Za&&!Za.call("\ufeff\u00a0")?function(b){
return null==b?"":Za.call(b)
}:function(b){
return null==b?"":(b+"").replace(Ec,"")
},makeArray:function(b,l){
var c,d=l||[];
return null!=b&&(c=f.type(b),null==b.length||"string"===c||"function"===
c||"regexp"===c||f.isWindow(b)?Eb.call(d,b):f.merge(d,b)),d
},inArray:function(b,l,c){
var d;
if(l){
if(Fb)return Fb.call(l,b,c);
d=l.length;
for(c=c?0>c?Math.max(0,d+c):c:0;
c<d;
c++)if(c in l&&l[c]===b)return c
}return-1
},merge:function(b,l){
var v=l.length,d=b.length,f=0;
if("number"==typeof v)for(;
f<v;
f++)b[d++]=l[f];
else for(;
l[f]!==c;
)b[d++]=l[f++];
return b.length=d,b
},grep:function(b,l,c){
var d,f=[],j=0,x=b.length;
for(c=!!c;
j<x;
j++)d=!!l(b[j],j),c!==d&&f.push(b[j]);
return f
},map:function(b,l,d){
var j,
ra,e=[],x=0,g=b.length;
if(b instanceof f||g!==c&&"number"==typeof g&&(0<g&&b[0]&&b[g-1]||0===g||f.isArray(b)))for(;
x<g;
x++)j=l(b[x],x,d),null!=j&&(e[e.length]=j);
else for(ra in b)j=l(b[ra],ra,d),null!=j&&(e[e.length]=j);
return e.concat.apply([],e)
},guid:1,proxy:function(b,l){
var d,j,e;
return"string"==typeof l&&(d=b[l],l=b,b=d),f.isFunction(b)?(j=Y.call(arguments,2),e=function(){
return b.apply(l,j.concat(Y.call(arguments)))
},e.guid=b.guid=b.guid||f.guid++,e):c
},access:function(b,l,d,j,e,g,x){
var n,
p=null==d,r=0,m=b.length;
if(d&&"object"==typeof d){
for(r in d)f.access(b,l,r,d[r],1,g,j);
e=1
}else if(j!==c){
n=x===c&&f.isFunction(j);
p&&(n?(n=l,l=function(b,t,l){
return n.call(f(b),l)
}):(l.call(b,j),l=null));
if(l)for(;
r<m;
r++)l(b[r],d,n?j.call(b[r],r,l(b[r],d)):j,x);
e=1
}return e?b:p?l.call(b):m?l(b[0],d):g
},now:function(){
return(new Date).getTime()
}
});
f.ready.promise=function(t){
if(!Ca)if(Ca=f.Deferred(),"complete"===z.readyState)setTimeout(f.ready,1);
else if(z.addEventListener)z.addEventListener("DOMContentLoaded",
Ea,!1),b.addEventListener("load",f.ready,!1);
else{
z.attachEvent("onreadystatechange",Ea);
b.attachEvent("onload",f.ready);
var l=!1;
try{
l=null==b.frameElement&&z.documentElement
}catch(c){

}l&&l.doScroll&&function ra(){
if(!f.isReady){
try{
l.doScroll("left")
}catch(b){
return setTimeout(ra,50)
}f.ready()
}
}()
}return Ca.promise(t)
};
f.each("Boolean Number String Function Array Date RegExp Object".split(" "),function(b,l){
Hb["[object "+l+"]"]=l.toLowerCase()
});
Db=f(z);
var Ib={

};
f.Callbacks=function(b){
var l;
if("string"==
typeof b){
if(!(l=Ib[b])){
l=b;
var d=Ib[l]={

};
l=(f.each(l.split(fa),function(b,t){
d[t]=!0
}),d)
}
}else l=f.extend({

},b);
b=l;
var j,e,g,x,n,p,r=[],m=!b.once&&[],u=function(l){
j=b.memory&&l;
e=!0;
p=x||0;
x=0;
n=r.length;
for(g=!0;
r&&p<n;
p++)if(!1===r[p].apply(l[0],l[1])&&b.stopOnFalse){
j=!1;
break
}g=!1;
r&&(m?m.length&&u(m.shift()):j?r=[]:s.disable())
},s={
add:function(){
if(r){
var l=r.length;
(function xc(l){
f.each(l,function(l,c){
var d=f.type(c);
"function"===d&&(!b.unique||!s.has(c))?r.push(c):c&&c.length&&"string"!==
d&&xc(c)
})
})(arguments);
g?n=r.length:j&&(x=l,u(j))
}return this
},remove:function(){
return r&&f.each(arguments,function(b,t){
for(var l;
-1<(l=f.inArray(t,r,l));
)r.splice(l,1),g&&(l<=n&&n--,l<=p&&p--)
}),this
},has:function(b){
return-1<f.inArray(b,r)
},empty:function(){
return r=[],this
},disable:function(){
return r=m=j=c,this
},disabled:function(){
return!r
},lock:function(){
return m=c,j||s.disable(),this
},locked:function(){
return!m
},fireWith:function(b,t){
return t=t||[],t=[b,t.slice?t.slice():t],r&&(!e||m)&&
(g?m.push(t):u(t)),this
},fire:function(){
return s.fireWith(this,arguments),this
},fired:function(){
return!!e
}
};
return s
};
f.extend({
Deferred:function(b){
var l=[["resolve","done",f.Callbacks("once memory"),"resolved"],["reject","fail",f.Callbacks("once memory"),"rejected"],["notify","progress",f.Callbacks("memory")]],c="pending",d={
state:function(){
return c
},always:function(){
return j.done(arguments).fail(arguments),this
},then:function(){
var b=arguments;
return f.Deferred(function(t){
f.each(l,function(l,
c){
var d=c[0],v=b[l];
j[c[1]](f.isFunction(v)?function(){
var b=v.apply(this,arguments);
b&&f.isFunction(b.promise)?b.promise().done(t.resolve).fail(t.reject).progress(t.notify):t[d+"With"](this===j?t:this,[b])
}:t[d])
});
b=null
}).promise()
},promise:function(b){
return null!=b?f.extend(b,d):d
}
},j={

};
return d.pipe=d.then,f.each(l,function(b,t){
var f=t[2],e=t[3];
d[t[1]]=f.add;
e&&f.add(function(){
c=e
},l[b^1][2].disable,l[2][2].lock);
j[t[0]]=f.fire;
j[t[0]+"With"]=f.fireWith
}),d.promise(j),b&&b.call(j,j),j
},
when:function(b){
var l=0,c=Y.call(arguments),d=c.length,j=1!==d||b&&f.isFunction(b.promise)?d:0,e=1===j?b:f.Deferred(),x=function(b,t,l){
return function(c){
t[b]=this;
l[b]=1<arguments.length?Y.call(arguments):c;
l===g?e.notifyWith(t,l):--j||e.resolveWith(t,l)
}
},g,n,p;
if(1<d){
g=Array(d);
n=Array(d);
for(p=Array(d);
l<d;
l++)c[l]&&f.isFunction(c[l].promise)?c[l].promise().done(x(l,p,c)).fail(e.reject).progress(x(l,n,g)):--j
}return j||e.resolveWith(p,c),e.promise()
}
});
var Nc=f,$a,L,Fa,ga,Ga,Ha,R,ha,Ia,ab,
ta,Jb,I=z.createElement("div");
I.setAttribute("className","t");
I.innerHTML="  <link/><table></table><a href='/a'>a</a><input type='checkbox'/>";
Fa=I.getElementsByTagName("*");
ga=I.getElementsByTagName("a")[0];
ga.style.cssText="top:1px;
float:left;
opacity:.5";
if(!Fa||!Fa.length)$a={

};
else{
Ga=z.createElement("select");
Ha=Ga.appendChild(z.createElement("option"));
R=I.getElementsByTagName("input")[0];
L={
leadingWhitespace:3===I.firstChild.nodeType,tbody:!I.getElementsByTagName("tbody").length,htmlSerialize:!!I.getElementsByTagName("link").length,
style:/top/.test(ga.getAttribute("style")),hrefNormalized:"/a"===ga.getAttribute("href"),opacity:/^0.5/.test(ga.style.opacity),cssFloat:!!ga.style.cssFloat,checkOn:"on"===R.value,optSelected:Ha.selected,getSetAttribute:"t"!==I.className,enctype:!!z.createElement("form").enctype,html5Clone:"<:nav></:nav>"!==z.createElement("nav").cloneNode(!0).outerHTML,boxModel:"CSS1Compat"===z.compatMode,submitBubbles:!0,changeBubbles:!0,focusinBubbles:!1,deleteExpando:!0,noCloneEvent:!0,inlineBlockNeedsLayout:!1,
shrinkWrapBlocks:!1,reliableMarginRight:!0,boxSizingReliable:!0,pixelPosition:!1
};
R.checked=!0;
L.noCloneChecked=R.cloneNode(!0).checked;
Ga.disabled=!0;
L.optDisabled=!Ha.disabled;
try{
delete I.test
}catch(Pd){
L.deleteExpando=!1
}!I.addEventListener&&I.attachEvent&&I.fireEvent&&(I.attachEvent("onclick",Jb=function(){
L.noCloneEvent=!1
}),I.cloneNode(!0).fireEvent("onclick"),I.detachEvent("onclick",Jb));
R=z.createElement("input");
R.value="t";
R.setAttribute("type","radio");
L.radioValue="t"===R.value;
R.setAttribute("checked",
"checked");
R.setAttribute("name","t");
I.appendChild(R);
ha=z.createDocumentFragment();
ha.appendChild(I.lastChild);
L.checkClone=ha.cloneNode(!0).cloneNode(!0).lastChild.checked;
L.appendChecked=R.checked;
ha.removeChild(R);
ha.appendChild(I);
if(I.attachEvent)for(ab in{
submit:!0,change:!0,focusin:!0
})Ia="on"+ab,(ta=Ia in I)||(I.setAttribute(Ia,"return;
"),ta="function"==typeof I[Ia]),L[ab+"Bubbles"]=ta;
$a=(f(function(){
var t,l,c,d,f=z.getElementsByTagName("body")[0];
f&&(t=z.createElement("div"),t.style.cssText=
"visibility:hidden;
border:0;
width:0;
height:0;
position:static;
top:0;
margin-top:1px",f.insertBefore(t,f.firstChild),l=z.createElement("div"),t.appendChild(l),l.innerHTML="<table><tr><td></td><td>t</td></tr></table>",c=l.getElementsByTagName("td"),c[0].style.cssText="padding:0;
margin:0;
border:0;
display:none",ta=0===c[0].offsetHeight,c[0].style.display="",c[1].style.display="none",L.reliableHiddenOffsets=ta&&0===c[0].offsetHeight,l.innerHTML="",l.style.cssText="box-sizing:border-box;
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
L.boxSizing=4===l.offsetWidth,L.doesNotIncludeMarginInBodyOffset=1!==f.offsetTop,b.getComputedStyle&&(L.pixelPosition="1%"!==(b.getComputedStyle(l,null)||{

}).top,L.boxSizingReliable="4px"===(b.getComputedStyle(l,null)||{
width:"4px"
}).width,d=z.createElement("div"),d.style.cssText=l.style.cssText="padding:0;
margin:0;
border:0;
display:block;
overflow:hidden;
",d.style.marginRight=d.style.width="0",l.style.width="1px",l.appendChild(d),L.reliableMarginRight=!parseFloat((b.getComputedStyle(d,null)||{

}).marginRight)),
"undefined"!=typeof l.style.zoom&&(l.innerHTML="",l.style.cssText="padding:0;
margin:0;
border:0;
display:block;
overflow:hidden;
width:1px;
padding:1px;
display:inline;
zoom:1",L.inlineBlockNeedsLayout=3===l.offsetWidth,l.style.display="block",l.style.overflow="visible",l.innerHTML="<div></div>",l.firstChild.style.width="5px",L.shrinkWrapBlocks=3!==l.offsetWidth,t.style.zoom=1),f.removeChild(t))
}),ha.removeChild(I),Fa=ga=Ga=Ha=R=ha=I=null,L)
}Nc.support=$a;
var tc=/(?:\{
[\s\S]*\
}|\[[\s\S]*\])$/,sc=/([A-Z])/g;

f.extend({
cache:{

},deletedIds:[],uuid:0,expando:"jQuery"+(f.fn.jquery+Math.random()).replace(/\D/g,""),noData:{
embed:!0,object:"clsid:D27CDB6E-AE6D-11cf-96B8-444553540000",applet:!0
},hasData:function(b){
return b=b.nodeType?f.cache[b[f.expando]]:b[f.expando],!!b&&!e(b)
},data:function(b,l,d,j){
if(f.acceptData(b)){
var e,g,x=f.expando,n="string"==typeof l,p=b.nodeType,r=p?f.cache:b,m=p?b[x]:b[x]&&x;
if(m&&r[m]&&(j||r[m].data)||!(n&&d===c)){
m||(p?b[x]=m=f.deletedIds.pop()||f.guid++:m=x);
r[m]||(r[m]={

},
p||(r[m].toJSON=f.noop));
if("object"==typeof l||"function"==typeof l)j?r[m]=f.extend(r[m],l):r[m].data=f.extend(r[m].data,l);
return e=r[m],j||(e.data||(e.data={

}),e=e.data),d!==c&&(e[f.camelCase(l)]=d),n?(g=e[l],null==g&&(g=e[f.camelCase(l)])):g=e,g
}
}
},removeData:function(b,l,c){
if(f.acceptData(b)){
var d,j,g,x=b.nodeType,n=x?f.cache:b,p=x?b[f.expando]:f.expando;
if(n[p]){
if(l&&(d=c?n[p]:n[p].data)){
f.isArray(l)||(l in d?l=[l]:(l=f.camelCase(l),l in d?l=[l]:l=l.split(" ")));
j=0;
for(g=l.length;
j<g;
j++)delete d[l[j]];

if(!(c?e:f.isEmptyObject)(d))return
}if(c||!(delete n[p].data,!e(n[p])))x?f.cleanData([b],!0):f.support.deleteExpando||n!=n.window?delete n[p]:n[p]=null
}
}
},_data:function(b,l,c){
return f.data(b,l,c,!0)
},acceptData:function(b){
var l=b.nodeName&&f.noData[b.nodeName.toLowerCase()];
return!l||!0!==l&&b.getAttribute("classid")===l
}
});
f.fn.extend({
data:function(b,l){
var j,M,e,g,x,n=this[0],p=0,r=null;
if(b===c){
if(this.length&&(r=f.data(n),1===n.nodeType&&!f._data(n,"parsedAttrs"))){
e=n.attributes;
for(x=e.length;
p<
x;
p++)g=e[p].name,g.indexOf("data-")||(g=f.camelCase(g.substring(5)),d(n,g,r[g]));
f._data(n,"parsedAttrs",!0)
}return r
}return"object"==typeof b?this.each(function(){
f.data(this,b)
}):(j=b.split(".",2),j[1]=j[1]?"."+j[1]:"",M=j[1]+"!",f.access(this,function(l){
if(l===c)return r=this.triggerHandler("getData"+M,[j[0]]),r===c&&n&&(r=f.data(n,b),r=d(n,b,r)),r===c&&j[1]?this.data(j[0]):r;
j[1]=l;
this.each(function(){
var c=f(this);
c.triggerHandler("setData"+M,j);
f.data(this,b,l);
c.triggerHandler("changeData"+
M,j)
})
},null,l,1<arguments.length,null,!1))
},removeData:function(b){
return this.each(function(){
f.removeData(this,b)
})
}
});
f.extend({
queue:function(b,l,c){
var d;
if(b)return l=(l||"fx")+"queue",d=f._data(b,l),c&&(!d||f.isArray(c)?d=f._data(b,l,f.makeArray(c)):d.push(c)),d||[]
},dequeue:function(b,l){
l=l||"fx";
var c=f.queue(b,l),d=c.length,j=c.shift(),e=f._queueHooks(b,l),x=function(){
f.dequeue(b,l)
};
"inprogress"===j&&(j=c.shift(),d--);
j&&("fx"===l&&c.unshift("inprogress"),delete e.stop,j.call(b,x,e));

!d&&e&&e.empty.fire()
},_queueHooks:function(b,l){
var c=l+"queueHooks";
return f._data(b,c)||f._data(b,c,{
empty:f.Callbacks("once memory").add(function(){
f.removeData(b,l+"queue",!0);
f.removeData(b,c,!0)
})
})
}
});
f.fn.extend({
queue:function(b,l){
var d=2;
return"string"!=typeof b&&(l=b,b="fx",d--),arguments.length<d?f.queue(this[0],b):l===c?this:this.each(function(){
var c=f.queue(this,b,l);
f._queueHooks(this,b);
"fx"===b&&"inprogress"!==c[0]&&f.dequeue(this,b)
})
},dequeue:function(b){
return this.each(function(){
f.dequeue(this,
b)
})
},delay:function(b,l){
return b=f.fx?f.fx.speeds[b]||b:b,l=l||"fx",this.queue(l,function(l,c){
var d=setTimeout(l,b);
c.stop=function(){
clearTimeout(d)
}
})
},clearQueue:function(b){
return this.queue(b||"fx",[])
},promise:function(b,l){
var d,j=1,e=f.Deferred(),g=this,x=this.length,n=function(){
--j||e.resolveWith(g,[g])
};
"string"!=typeof b&&(l=b,b=c);
for(b=b||"fx";
x--;
)(d=f._data(g[x],b+"queueHooks"))&&d.empty&&(j++,d.empty.add(n));
return n(),e.promise(l)
}
});
var aa,Kb,Lb,Mb=/[\t\r\n]/g,Oc=/\r/g,Pc=/^(?:button|input)$/i,
Qc=/^(?:button|input|object|select|textarea)$/i,Rc=/^a(?:rea|)$/i,Nb=/^(?:autofocus|autoplay|async|checked|controls|defer|disabled|hidden|loop|multiple|open|readonly|required|scoped|selected)$/i,Ob=f.support.getSetAttribute;
f.fn.extend({
attr:function(b,l){
return f.access(this,f.attr,b,l,1<arguments.length)
},removeAttr:function(b){
return this.each(function(){
f.removeAttr(this,b)
})
},prop:function(b,l){
return f.access(this,f.prop,b,l,1<arguments.length)
},removeProp:function(b){
return b=f.propFix[b]||
b,this.each(function(){
try{
this[b]=c,delete this[b]
}catch(l){

}
})
},addClass:function(b){
var l,c,d,j,e,g,n;
if(f.isFunction(b))return this.each(function(l){
f(this).addClass(b.call(this,l,this.className))
});
if(b&&"string"==typeof b){
l=b.split(fa);
c=0;
for(d=this.length;
c<d;
c++)if(j=this[c],1===j.nodeType)if(!j.className&&1===l.length)j.className=b;
else{
e=" "+j.className+" ";
g=0;
for(n=l.length;
g<n;
g++)0>e.indexOf(" "+l[g]+" ")&&(e+=l[g]+" ");
j.className=f.trim(e)
}
}return this
},removeClass:function(b){
var l,
d,j,e,g,x,n;
if(f.isFunction(b))return this.each(function(l){
f(this).removeClass(b.call(this,l,this.className))
});
if(b&&"string"==typeof b||b===c){
l=(b||"").split(fa);
x=0;
for(n=this.length;
x<n;
x++)if(j=this[x],1===j.nodeType&&j.className){
d=(" "+j.className+" ").replace(Mb," ");
e=0;
for(g=l.length;
e<g;
e++)for(;
0<=d.indexOf(" "+l[e]+" ");
)d=d.replace(" "+l[e]+" "," ");
j.className=b?f.trim(d):""
}
}return this
},toggleClass:function(b,l){
var c=typeof b,d="boolean"==typeof l;
return f.isFunction(b)?this.each(function(c){
f(this).toggleClass(b.call(this,
c,this.className,l),l)
}):this.each(function(){
if("string"===c)for(var j,e=0,g=f(this),n=l,p=b.split(fa);
j=p[e++];
)n=d?n:!g.hasClass(j),g[n?"addClass":"removeClass"](j);
else if("undefined"===c||"boolean"===c)this.className&&f._data(this,"__className__",this.className),this.className=this.className||!1===b?"":f._data(this,"__className__")||""
})
},hasClass:function(b){
b=" "+b+" ";
for(var c=0,d=this.length;
c<d;
c++)if(1===this[c].nodeType&&0<=(" "+this[c].className+" ").replace(Mb," ").indexOf(b))return!0;

return!1
},val:function(b){
var l,d,j,e=this[0];
if(arguments.length)return j=f.isFunction(b),this.each(function(d){
var v,e=f(this);
if(1===this.nodeType&&(j?v=b.call(this,d,e.val()):v=b,null==v?v="":"number"==typeof v?v+="":f.isArray(v)&&(v=f.map(v,function(b){
return null==b?"":b+""
})),l=f.valHooks[this.type]||f.valHooks[this.nodeName.toLowerCase()],!l||!("set"in l)||l.set(this,v,"value")===c))this.value=v
});
if(e)return l=f.valHooks[e.type]||f.valHooks[e.nodeName.toLowerCase()],l&&"get"in l&&(d=l.get(e,
"value"))!==c?d:(d=e.value,"string"==typeof d?d.replace(Oc,""):null==d?"":d)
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
var c,d,j=b.selectedIndex,e=[],g=b.options,n="select-one"===b.type;
if(0>j)return null;
b=n?j:0;
for(d=n?j+1:g.length;
b<d;
b++)if(c=g[b],c.selected&&(f.support.optDisabled?!c.disabled:null===c.getAttribute("disabled"))&&(!c.parentNode.disabled||!f.nodeName(c.parentNode,"optgroup"))){
c=f(c).val();

if(n)return c;
e.push(c)
}return n&&!e.length&&g.length?f(g[j]).val():e
},set:function(b,c){
var d=f.makeArray(c);
return f(b).find("option").each(function(){
this.selected=0<=f.inArray(f(this).val(),d)
}),d.length||(b.selectedIndex=-1),d
}
}
},attrFn:{

},attr:function(b,l,d,j){
var e,g,n=b.nodeType;
if(b&&!(3===n||8===n||2===n)){
if(j&&f.isFunction(f.fn[l]))return f(b)[l](d);
if("undefined"==typeof b.getAttribute)return f.prop(b,l,d);
(j=1!==n||!f.isXMLDoc(b))&&(l=l.toLowerCase(),g=f.attrHooks[l]||(Nb.test(l)?Kb:
aa));
if(d!==c){
if(null===d){
f.removeAttr(b,l);
return
}return g&&"set"in g&&j&&(e=g.set(b,d,l))!==c?e:(b.setAttribute(l,d+""),d)
}return g&&"get"in g&&j&&null!==(e=g.get(b,l))?e:(e=b.getAttribute(l),null===e?c:e)
}
},removeAttr:function(b,c){
var d,j,e,g,n=0;
if(c&&1===b.nodeType)for(j=c.split(fa);
n<j.length;
n++)(e=j[n])&&(d=f.propFix[e]||e,g=Nb.test(e),g||f.attr(b,e,""),b.removeAttribute(Ob?e:d),g&&d in b&&(b[d]=!1))
},attrHooks:{
type:{
set:function(b,c){
if(Pc.test(b.nodeName)&&b.parentNode)f.error("type property can't be changed");

else if(!f.support.radioValue&&"radio"===c&&f.nodeName(b,"input")){
var d=b.value;
return b.setAttribute("type",c),d&&(b.value=d),c
}
}
},value:{
get:function(b,c){
return aa&&f.nodeName(b,"button")?aa.get(b,c):c in b?b.value:null
},set:function(b,c,d){
if(aa&&f.nodeName(b,"button"))return aa.set(b,c,d);
b.value=c
}
}
},propFix:{
tabindex:"tabIndex",readonly:"readOnly","for":"htmlFor","class":"className",maxlength:"maxLength",cellspacing:"cellSpacing",cellpadding:"cellPadding",rowspan:"rowSpan",colspan:"colSpan",
usemap:"useMap",frameborder:"frameBorder",contenteditable:"contentEditable"
},prop:function(b,l,d){
var j,e,g,n=b.nodeType;
if(b&&!(3===n||8===n||2===n))return g=1!==n||!f.isXMLDoc(b),g&&(l=f.propFix[l]||l,e=f.propHooks[l]),d!==c?e&&"set"in e&&(j=e.set(b,d,l))!==c?j:b[l]=d:e&&"get"in e&&null!==(j=e.get(b,l))?j:b[l]
},propHooks:{
tabIndex:{
get:function(b){
var l=b.getAttributeNode("tabindex");
return l&&l.specified?parseInt(l.value,10):Qc.test(b.nodeName)||Rc.test(b.nodeName)&&b.href?0:c
}
}
}
});
Kb={
get:function(b,
l){
var d,j=f.prop(b,l);
return!0===j||"boolean"!=typeof j&&(d=b.getAttributeNode(l))&&!1!==d.nodeValue?l.toLowerCase():c
},set:function(b,c,d){
var j;
return!1===c?f.removeAttr(b,d):(j=f.propFix[d]||d,j in b&&(b[j]=!0),b.setAttribute(d,d.toLowerCase())),d
}
};
Ob||(Lb={
name:!0,id:!0,coords:!0
},aa=f.valHooks.button={
get:function(b,l){
var d;
return d=b.getAttributeNode(l),d&&(Lb[l]?""!==d.value:d.specified)?d.value:c
},set:function(b,c,d){
var j=b.getAttributeNode(d);
return j||(j=z.createAttribute(d),b.setAttributeNode(j)),
j.value=c+""
}
},f.each(["width","height"],function(b,c){
f.attrHooks[c]=f.extend(f.attrHooks[c],{
set:function(b,t){
if(""===t)return b.setAttribute(c,"auto"),t
}
})
}),f.attrHooks.contenteditable={
get:aa.get,set:function(b,c,d){
""===c&&(c="false");
aa.set(b,c,d)
}
});
f.support.hrefNormalized||f.each(["href","src","width","height"],function(b,l){
f.attrHooks[l]=f.extend(f.attrHooks[l],{
get:function(b){
b=b.getAttribute(l,2);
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
var bb=/^(?:textarea|input|select)$/i,Pb=/^([^\.]*|)(?:\.(.+)|)$/,Sc=/(?:^|\s)hover(\.\S+|)\b/,Tc=/^key/,Uc=/^(?:mouse|contextmenu)|click/,Qb=/^(?:focusinfocus|focusoutblur)$/,Rb=function(b){
return f.event.special.hover?b:b.replace(Sc,"mouseenter$1 mouseleave$1")
};
f.event={
add:function(b,l,d,j,e){
var g,n,p,r,m,u,s,y,q;
if(!(3===b.nodeType||8===b.nodeType||!l||!d||!(g=f._data(b)))){
d.handler&&(s=d,d=s.handler,e=s.selector);

d.guid||(d.guid=f.guid++);
(p=g.events)||(g.events=p={

});
(n=g.handle)||(g.handle=n=function(b){
return"undefined"!=typeof f&&(!b||f.event.triggered!==b.type)?f.event.dispatch.apply(n.elem,arguments):c
},n.elem=b);
l=f.trim(Rb(l)).split(" ");
for(g=0;
g<l.length;
g++){
r=Pb.exec(l[g])||[];
m=r[1];
u=(r[2]||"").split(".").sort();
q=f.event.special[m]||{

};
m=(e?q.delegateType:q.bindType)||m;
q=f.event.special[m]||{

};
r=f.extend({
type:m,origType:r[1],data:j,handler:d,guid:d.guid,selector:e,needsContext:e&&f.expr.match.needsContext.test(e),
namespace:u.join(".")
},s);
y=p[m];
if(!y&&(y=p[m]=[],y.delegateCount=0,!q.setup||!1===q.setup.call(b,j,u,n)))b.addEventListener?b.addEventListener(m,n,!1):b.attachEvent&&b.attachEvent("on"+m,n);
q.add&&(q.add.call(b,r),r.handler.guid||(r.handler.guid=d.guid));
e?y.splice(y.delegateCount++,0,r):y.push(r);
f.event.global[m]=!0
}b=null
}
},global:{

},remove:function(b,c,d,j,e){
var g,n,p,r,m,u,s,y,q,A,z=f.hasData(b)&&f._data(b);
if(z&&(s=z.events)){
c=f.trim(Rb(c||"")).split(" ");
for(g=0;
g<c.length;
g++)if(n=Pb.exec(c[g])||
[],p=r=n[1],n=n[2],p){
y=f.event.special[p]||{

};
p=(j?y.delegateType:y.bindType)||p;
q=s[p]||[];
m=q.length;
n=n?RegExp("(^|\\.)"+n.split(".").sort().join("\\.(?:.*\\.|)")+"(\\.|$)"):null;
for(u=0;
u<q.length;
u++)A=q[u],(e||r===A.origType)&&(!d||d.guid===A.guid)&&(!n||n.test(A.namespace))&&(!j||j===A.selector||"**"===j&&A.selector)&&(q.splice(u--,1),A.selector&&q.delegateCount--,y.remove&&y.remove.call(b,A));
0===q.length&&m!==q.length&&((!y.teardown||!1===y.teardown.call(b,n,z.handle))&&f.removeEvent(b,
p,z.handle),delete s[p])
}else for(p in s)f.event.remove(b,p+c[g],d,j,!0);
f.isEmptyObject(s)&&(delete z.handle,f.removeData(b,"events",!0))
}
},customEvent:{
getData:!0,setData:!0,changeData:!0
},trigger:function(t,l,d,j){
if(!d||3!==d.nodeType&&8!==d.nodeType){
var e,g,n,p,r,m,u,s=t.type||t;
p=[];
if(!Qb.test(s+f.event.triggered)&&(0<=s.indexOf("!")&&(s=s.slice(0,-1),e=!0),0<=s.indexOf(".")&&(p=s.split("."),s=p.shift(),p.sort()),d&&!f.event.customEvent[s]||f.event.global[s]))if(t="object"==typeof t?t[f.expando]?
t:new f.Event(s,t):new f.Event(s),t.type=s,t.isTrigger=!0,t.exclusive=e,t.namespace=p.join("."),t.namespace_re=t.namespace?RegExp("(^|\\.)"+p.join("\\.(?:.*\\.|)")+"(\\.|$)"):null,p=0>s.indexOf(":")?"on"+s:"",d){
if(t.result=c,t.target||(t.target=d),l=null!=l?f.makeArray(l):[],l.unshift(t),r=f.event.special[s]||{

},!(r.trigger&&!1===r.trigger.apply(d,l))){
u=[[d,r.bindType||s]];
if(!j&&!r.noBubble&&!f.isWindow(d)){
g=r.delegateType||s;
e=Qb.test(g+s)?d:d.parentNode;
for(n=d;
e;
e=e.parentNode)u.push([e,g]),
n=e;
n===(d.ownerDocument||z)&&u.push([n.defaultView||n.parentWindow||b,g])
}for(g=0;
g<u.length&&!t.isPropagationStopped();
g++)e=u[g][0],t.type=u[g][1],(m=(f._data(e,"events")||{

})[t.type]&&f._data(e,"handle"))&&m.apply(e,l),(m=p&&e[p])&&f.acceptData(e)&&m.apply&&!1===m.apply(e,l)&&t.preventDefault();
return t.type=s,!j&&!t.isDefaultPrevented()&&(!r._default||!1===r._default.apply(d.ownerDocument,l))&&("click"!==s||!f.nodeName(d,"a"))&&f.acceptData(d)&&p&&d[s]&&("focus"!==s&&"blur"!==s||0!==t.target.offsetWidth)&&
!f.isWindow(d)&&(n=d[p],n&&(d[p]=null),f.event.triggered=s,d[s](),f.event.triggered=c,n&&(d[p]=n)),t.result
}
}else for(g in d=f.cache,d)d[g].events&&d[g].events[s]&&f.event.trigger(t,l,d[g].handle.elem,!0)
}
},dispatch:function(t){
t=f.event.fix(t||b.event);
var l,d,j,e,g,n,p=(f._data(this,"events")||{

})[t.type]||[],r=p.delegateCount,m=Y.call(arguments),u=!t.exclusive&&!t.namespace,s=f.event.special[t.type]||{

},y=[];
m[0]=t;
t.delegateTarget=this;
if(!(s.preDispatch&&!1===s.preDispatch.call(this,t))){
if(r&&
(!t.button||"click"!==t.type))for(d=t.target;
d!=this;
d=d.parentNode||this)if(!0!==d.disabled||"click"!==t.type){
e={

};
g=[];
for(l=0;
l<r;
l++)j=p[l],n=j.selector,e[n]===c&&(e[n]=j.needsContext?0<=f(n,this).index(d):f.find(n,this,null,[d]).length),e[n]&&g.push(j);
g.length&&y.push({
elem:d,matches:g
})
}p.length>r&&y.push({
elem:this,matches:p.slice(r)
});
for(l=0;
l<y.length&&!t.isPropagationStopped();
l++){
e=y[l];
t.currentTarget=e.elem;
for(d=0;
d<e.matches.length&&!t.isImmediatePropagationStopped();
d++)if(j=e.matches[d],
u||!t.namespace&&!j.namespace||t.namespace_re&&t.namespace_re.test(j.namespace))t.data=j.data,t.handleObj=j,j=((f.event.special[j.origType]||{

}).handle||j.handler).apply(e.elem,m),j!==c&&(t.result=j,!1===j&&(t.preventDefault(),t.stopPropagation()))
}return s.postDispatch&&s.postDispatch.call(this,t),t.result
}
},props:"attrChange attrName relatedNode srcElement altKey bubbles cancelable ctrlKey currentTarget eventPhase metaKey relatedTarget shiftKey target timeStamp view which".split(" "),fixHooks:{

},
keyHooks:{
props:["char","charCode","key","keyCode"],filter:function(b,c){
return null==b.which&&(b.which=null!=c.charCode?c.charCode:c.keyCode),b
}
},mouseHooks:{
props:"button buttons clientX clientY fromElement offsetX offsetY pageX pageY screenX screenY toElement".split(" "),filter:function(b,l){
var d,j,f,e=l.button,g=l.fromElement;
return null==b.pageX&&null!=l.clientX&&(d=b.target.ownerDocument||z,j=d.documentElement,f=d.body,b.pageX=l.clientX+(j&&j.scrollLeft||f&&f.scrollLeft||0)-(j&&j.clientLeft||
f&&f.clientLeft||0),b.pageY=l.clientY+(j&&j.scrollTop||f&&f.scrollTop||0)-(j&&j.clientTop||f&&f.clientTop||0)),!b.relatedTarget&&g&&(b.relatedTarget=g===b.target?l.toElement:g),!b.which&&e!==c&&(b.which=e&1?1:e&2?3:e&4?2:0),b
}
},fix:function(b){
if(b[f.expando])return b;
var c,d,j=b,e=f.event.fixHooks[b.type]||{

},g=e.props?this.props.concat(e.props):this.props;
b=f.Event(j);
for(c=g.length;
c;
)d=g[--c],b[d]=j[d];
return b.target||(b.target=j.srcElement||z),3===b.target.nodeType&&(b.target=b.target.parentNode),
b.metaKey=!!b.metaKey,e.filter?e.filter(b,j):b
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
},simulate:function(b,c,d,j){
b=f.extend(new f.Event,d,{
type:b,isSimulated:!0,originalEvent:{

}
});
j?f.event.trigger(b,null,c):f.event.dispatch.call(c,b);
b.isDefaultPrevented()&&d.preventDefault()
}
};
f.event.handle=
f.event.dispatch;
f.removeEvent=z.removeEventListener?function(b,c,d){
b.removeEventListener&&b.removeEventListener(c,d,!1)
}:function(b,c,d){
c="on"+c;
b.detachEvent&&("undefined"==typeof b[c]&&(b[c]=null),b.detachEvent(c,d))
};
f.Event=function(b,c){
if(this instanceof f.Event)b&&b.type?(this.originalEvent=b,this.type=b.type,this.isDefaultPrevented=b.defaultPrevented||!1===b.returnValue||b.getPreventDefault&&b.getPreventDefault()?m:g):this.type=b,c&&f.extend(this,c),this.timeStamp=b&&b.timeStamp||f.now(),
this[f.expando]=!0;
else return new f.Event(b,c)
};
f.Event.prototype={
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

f.each({
mouseenter:"mouseover",mouseleave:"mouseout"
},function(b,c){
f.event.special[b]={
delegateType:c,bindType:c,handle:function(b){
var t,d=b.relatedTarget,j=b.handleObj;
if(!d||d!==this&&!f.contains(this,d))b.type=j.origType,t=j.handler.apply(this,arguments),b.type=c;
return t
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
if(bb.test(this.nodeName)){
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
bb.test(b.nodeName)&&!f._data(b,"_change_attached")&&(f.event.add(b,"change._change",function(b){
this.parentNode&&!b.isSimulated&&!b.isTrigger&&
f.event.simulate("change",this.parentNode,b,!0)
}),f._data(b,"_change_attached",!0))
})
},handle:function(b){
var c=b.target;
if(this!==c||b.isSimulated||b.isTrigger||"radio"!==c.type&&"checkbox"!==c.type)return b.handleObj.handler.apply(this,arguments)
},teardown:function(){
return f.event.remove(this,"._change"),!bb.test(this.nodeName)
}
});
f.support.focusinBubbles||f.each({
focus:"focusin",blur:"focusout"
},function(b,c){
var d=0,j=function(b){
f.event.simulate(c,b.target,f.event.fix(b),!0)
};
f.event.special[c]=
{
setup:function(){
0===d++&&z.addEventListener(b,j,!0)
},teardown:function(){
0===--d&&z.removeEventListener(b,j,!0)
}
}
});
f.fn.extend({
on:function(b,l,d,j,e){
var n,p;
if("object"==typeof b){
"string"!=typeof l&&(d=d||l,l=c);
for(p in b)this.on(p,l,d,b[p],e);
return this
}null==d&&null==j?(j=l,d=l=c):null==j&&("string"==typeof l?(j=d,d=c):(j=d,d=l,l=c));
if(!1===j)j=g;
else if(!j)return this;
return 1===e&&(n=j,j=function(b){
return f().off(b),n.apply(this,arguments)
},j.guid=n.guid||(n.guid=f.guid++)),this.each(function(){
f.event.add(this,
b,j,d,l)
})
},one:function(b,c,d,j){
return this.on(b,c,d,j,1)
},off:function(b,l,d){
var j,e;
if(b&&b.preventDefault&&b.handleObj)return j=b.handleObj,f(b.delegateTarget).off(j.namespace?j.origType+"."+j.namespace:j.origType,j.selector,j.handler),this;
if("object"==typeof b){
for(e in b)this.off(e,l,b[e]);
return this
}if(!1===l||"function"==typeof l)d=l,l=c;
return!1===d&&(d=g),this.each(function(){
f.event.remove(this,b,d,l)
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
},delegate:function(b,c,d,j){
return this.on(c,b,d,j)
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
b.guid||f.guid++,j=0,e=function(d){
var e=(f._data(this,"lastToggle"+b.guid)||0)%j;
return f._data(this,"lastToggle"+b.guid,e+1),d.preventDefault(),c[e].apply(this,arguments)||!1
};
for(e.guid=d;
j<c.length;
)c[j++].guid=d;
return this.click(e)
},hover:function(b,c){
return this.mouseenter(b).mouseleave(c||b)
}
});
f.each("blur focus focusin focusout load resize scroll unload click dblclick mousedown mouseup mousemove mouseover mouseout mouseenter mouseleave change select submit keydown keypress keyup error contextmenu".split(" "),
function(b,c){
f.fn[c]=function(b,d){
return null==d&&(d=b,b=null),0<arguments.length?this.on(c,null,b,d):this.trigger(c)
};
Tc.test(c)&&(f.event.fixHooks[c]=f.event.keyHooks);
Uc.test(c)&&(f.event.fixHooks[c]=f.event.mouseHooks)
});
var Vc=b,H=function(b,c,d,j){
d=d||[];
c=c||V;
var f,e,g,n,p=c.nodeType;
if(!b||"string"!=typeof b)return d;
if(1!==p&&9!==p)return[];
g=Ja(c);
if(!g&&!j&&(f=Wc.exec(b)))if(n=f[1])if(9===p){
e=c.getElementById(n);
if(!e||!e.parentNode)return d;
if(e.id===n)return d.push(e),d
}else{
if(c.ownerDocument&&
(e=c.ownerDocument.getElementById(n))&&Sb(c,e)&&e.id===n)return d.push(e),d
}else{
if(f[2])return na.apply(d,oa.call(c.getElementsByTagName(b),0)),d;
if((n=f[3])&&Tb&&c.getElementsByClassName)return na.apply(d,oa.call(c.getElementsByClassName(n),0)),d
}return cb(b.replace(Ka,"$1"),c,d,j,g)
},ua=function(b){
return function(c){
return"input"===c.nodeName.toLowerCase()&&c.type===b
}
},Ub=function(b){
return function(c){
var d=c.nodeName.toLowerCase();
return("input"===d||"button"===d)&&c.type===b
}
},ia=function(b){
return W(function(c){
return c=
+c,W(function(d,j){
for(var f,e=b([],d.length,c),g=e.length;
g--;
)d[f=e[g]]&&(d[f]=!(j[f]=d[f]))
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
var d,j,f,e,g,n,p;
if(g=Vb[J][b])return c?0:g.slice(0);
g=b;
n=[];
for(p=K.preFilter;
g;
){
if(!d||(j=Xc.exec(g)))j&&(g=g.slice(j[0].length)),n.push(f=[]);
d=!1;
if(j=Yc.exec(g))f.push(d=new Wb(j.shift())),g=g.slice(d.length),d.type=j[0].replace(Ka," ");
for(e in K.filter)(j=Ma[e].exec(g))&&
(!p[e]||(j=p[e](j,V,!0)))&&(f.push(d=new Wb(j.shift())),g=g.slice(d.length),d.type=e,d.matches=j);
if(!d)break
}return c?g.length:g?H.error(b):Vb(b,n).slice(0)
},eb=function(b,c,d){
var j=c.dir,f=d&&"parentNode"===c.dir,e=Zc++;
return c.first?function(c,d,l){
for(;
c=c[j];
)if(f||1===c.nodeType)return b(c,d,l)
}:function(c,d,l){
if(l)for(;
c=c[j];
){
if((f||1===c.nodeType)&&b(c,d,l))return c
}else for(var g,n=va+" "+e+" ",v=n+db;
c=c[j];
)if(f||1===c.nodeType){
if((g=c[J])===v)return c.sizset;
if("string"==typeof g&&
0===g.indexOf(n)){
if(c.sizset)return c
}else{
c[J]=v;
if(b(c,d,l))return c.sizset=!0,c;
c.sizset=!1
}
}
}
},fb=function(b){
return 1<b.length?function(c,d,j){
for(var f=b.length;
f--;
)if(!b[f](c,d,j))return!1;
return!0
}:b[0]
},Oa=function(b,c,d,j,f){
for(var e,g=[],n=0,p=b.length,r=null!=c;
n<p;
n++)if(e=b[n])if(!d||d(e,j,f))g.push(e),r&&c.push(n);
return g
},gb=function(b,c,d,j,f,e){
return j&&!j[J]&&(j=gb(j)),f&&!f[J]&&(f=gb(f,e)),W(function(e,g,n,p){
if(!e||!f){
var r,m,s=[],u=[],O=g.length;
if(!(m=e)){
m=c||"*";
var y=
n.nodeType?[n]:n,q=[];
r=0;
for(var A=y.length;
r<A;
r++)H(m,y[r],q,e);
m=q
}y=b&&(e||!c)?Oa(m,s,b,n,p):m;
q=d?f||(e?b:O||j)?[]:g:y;
d&&d(y,q,n,p);
if(j){
m=Oa(q,u);
j(m,[],n,p);
for(n=m.length;
n--;
)if(r=m[n])q[u[n]]=!(y[u[n]]=r)
}if(e)for(n=b&&q.length;
n--;
){
if(r=q[n])e[s[n]]=!(g[s[n]]=r)
}else q=Oa(q===g?q.splice(O,q.length):q),f?f(null,g,q,p):na.apply(g,q)
}
})
},hb=function(b){
var c,d,j,f=b.length,e=K.relative[b[0].type];
d=e||K.relative[" "];
for(var g=e?1:0,n=eb(function(b){
return b===c
},d,!0),p=eb(function(b){
return-1<
Xb.call(c,b)
},d,!0),r=[function(b,d,j){
return!e&&(j||d!==Pa)||((c=d).nodeType?n(b,d,j):p(b,d,j))
}];
g<f;
g++)if(d=K.relative[b[g].type])r=[eb(fb(r),d)];
else{
d=K.filter[b[g].type].apply(null,b[g].matches);
if(d[J]){
for(j=++g;
j<f&&!K.relative[b[j].type];
j++);
return gb(1<g&&fb(r),1<g&&b.slice(0,g-1).join("").replace(Ka,"$1"),d,g<j&&hb(b.slice(g,j)),j<f&&hb(b=b.slice(j)),j<f&&b.join(""))
}r.push(d)
}return fb(r)
},cb=function(b,c,d,j,f){
var e,g,n,p,r=Na(b);
if(!j&&1===r.length){
g=r[0]=r[0].slice(0);
if(2<g.length&&
"ID"===(n=g[0]).type&&9===c.nodeType&&!f&&K.relative[g[1].type]){
c=K.find.ID(n.matches[0].replace(ja,""),c,f)[0];
if(!c)return d;
b=b.slice(g.shift().length)
}for(e=Ma.POS.test(b)?-1:g.length-1;
0<=e;
e--){
n=g[e];
if(K.relative[p=n.type])break;
if(p=K.find[p])if(j=p(n.matches[0].replace(ja,""),ib.test(g[0].type)&&c.parentNode||c,f)){
g.splice(e,1);
b=j.length&&g.join("");
if(!b)return na.apply(d,oa.call(j,0)),d;
break
}
}
}return jb(b,r)(j,c,f,d,ib.test(b)),d
},Yb=function(){

},db,kb,K,Qa,Ja,Sb,jb,lb,wa,Pa,Zb=!0,
J=("sizcache"+Math.random()).replace(".",""),Wb=String,V=Vc.document,U=V.documentElement,va=0,Zc=0,$c=[].pop,na=[].push,oa=[].slice,Xb=[].indexOf||function(b){
for(var c=0,d=this.length;
c<d;
c++)if(this[c]===b)return c;
return-1
},W=function(b,c){
return b[J]=null==c||c,b
},mb=function(){
var b={

},c=[];
return W(function(d,j){
return c.push(d)>K.cacheLength&&delete b[c.shift()],b[d]=j
},b)
},$b=mb(),Vb=mb(),ac=mb(),bc="\\[[\\x20\\t\\r\\n\\f]*((?:\\\\.|[-\\w]|[^\\x00-\\xa0])+)[\\x20\\t\\r\\n\\f]*(?:([*^$|!~]?=)[\\x20\\t\\r\\n\\f]*(?:(['\"])((?:\\\\.|[^\\\\])*?)\\3|("+
"(?:\\\\.|[-\\w]|[^\\x00-\\xa0])+".replace("w","w#")+")|)|)[\\x20\\t\\r\\n\\f]*\\]",nb=":((?:\\\\.|[-\\w]|[^\\x00-\\xa0])+)(?:\\((?:(['\"])((?:\\\\.|[^\\\\])*?)\\2|([^()[\\]]*|(?:(?:"+bc+")|[^:]|\\\\.)*|.*))\\)|)",Ka=/^[\x20\t\r\n\f]+|((?:^|[^\\])(?:\\.)*)[\x20\t\r\n\f]+$/g,Xc=/^[\x20\t\r\n\f]*,[\x20\t\r\n\f]*/,Yc=/^[\x20\t\r\n\f]*([\x20\t\r\n\f>+~])[\x20\t\r\n\f]*/,ad=RegExp(nb),Wc=/^(?:#([\w\-]+)|(\w+)|\.([\w\-]+))$/,ib=/[\x20\t\r\n\f]*[+~]/,bd=/h\d/i,cd=/input|select|textarea|button/i,ja=/\\(?!\\)/g,
Ma={
ID:/^#((?:\\.|[-\w]|[^\x00-\xa0])+)/,CLASS:/^\.((?:\\.|[-\w]|[^\x00-\xa0])+)/,NAME:/^\[name=['"]?((?:\\.|[-\w]|[^\x00-\xa0])+)['"]?\]/,TAG:RegExp("^("+"(?:\\\\.|[-\\w]|[^\\x00-\\xa0])+".replace("w","w*")+")"),ATTR:RegExp("^"+bc),PSEUDO:RegExp("^"+nb),POS:/:(even|odd|eq|gt|lt|nth|first|last)(?:\([\x20\t\r\n\f]*((?:-\d)?\d*)[\x20\t\r\n\f]*\)|)(?=[^-]|$)/i,CHILD:RegExp("^:(only|nth|first|last)-child(?:\\([\\x20\\t\\r\\n\\f]*(even|odd|(([+-]|)(\\d*)n|)[\\x20\\t\\r\\n\\f]*(?:([+-]|)[\\x20\\t\\r\\n\\f]*(\\d+)|))[\\x20\\t\\r\\n\\f]*\\)|)",
"i"),needsContext:RegExp("^[\\x20\\t\\r\\n\\f]*[>+~]|:(even|odd|eq|gt|lt|nth|first|last)(?:\\([\\x20\\t\\r\\n\\f]*((?:-\\d)?\\d*)[\\x20\\t\\r\\n\\f]*\\)|)(?=[^-]|$)","i")
},ba=function(b){
var c=V.createElement("div");
try{
return b(c)
}catch(d){
return!1
}finally{

}
},dd=ba(function(b){
return b.appendChild(V.createComment("")),!b.getElementsByTagName("*").length
}),ed=ba(function(b){
return b.innerHTML="<a href='#'></a>",b.firstChild&&"undefined"!==typeof b.firstChild.getAttribute&&"#"===b.firstChild.getAttribute("href")
}),
fd=ba(function(b){
b.innerHTML="<select></select>";
b=typeof b.lastChild.getAttribute("multiple");
return"boolean"!==b&&"string"!==b
}),Tb=ba(function(b){
return b.innerHTML="<div class='hidden e'></div><div class='hidden'></div>",!b.getElementsByClassName||!b.getElementsByClassName("e").length?!1:(b.lastChild.className="e",2===b.getElementsByClassName("e").length)
}),gd=ba(function(b){
b.id=J+0;
b.innerHTML="<a name='"+J+"'></a><div name='"+J+"'></div>";
U.insertBefore(b,U.firstChild);
var c=V.getElementsByName&&
V.getElementsByName(J).length===2+V.getElementsByName(J+0).length;
return kb=!V.getElementById(J),U.removeChild(b),c
});
try{
oa.call(U.childNodes,0)[0].nodeType
}catch(Qd){
oa=function(b){
for(var c,d=[];
c=this[b];
b++)d.push(c);
return d
}
}H.matches=function(b,c){
return H(b,null,null,c)
};
H.matchesSelector=function(b,c){
return 0<H(c,null,null,[b]).length
};
Qa=H.getText=function(b){
var c,d="",j=0;
if(c=b.nodeType)if(1===c||9===c||11===c){
if("string"==typeof b.textContent)return b.textContent;
for(b=b.firstChild;
b;
b=
b.nextSibling)d+=Qa(b)
}else{
if(3===c||4===c)return b.nodeValue
}else for(;
c=b[j];
j++)d+=Qa(c);
return d
};
Ja=H.isXML=function(b){
return(b=b&&(b.ownerDocument||b).documentElement)?"HTML"!==b.nodeName:!1
};
Sb=H.contains=U.contains?function(b,c){
var d=9===b.nodeType?b.documentElement:b,j=c&&c.parentNode;
return b===j||!(!j||!(1===j.nodeType&&d.contains&&d.contains(j)))
}:U.compareDocumentPosition?function(b,c){
return c&&!!(b.compareDocumentPosition(c)&16)
}:function(b,c){
for(;
c=c.parentNode;
)if(c===b)return!0;

return!1
};
H.attr=function(b,c){
var d,j=Ja(b);
return j||(c=c.toLowerCase()),(d=K.attrHandle[c])?d(b):j||fd?b.getAttribute(c):(d=b.getAttributeNode(c),d?"boolean"==typeof b[c]?b[c]?c:null:d.specified?d.value:null:null)
};
K=H.selectors={
cacheLength:50,createPseudo:W,match:Ma,attrHandle:ed?{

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
},TAG:dd?function(b,c){
if("undefined"!==typeof c.getElementsByTagName)return c.getElementsByTagName(b)
}:function(b,c){
var d=c.getElementsByTagName(b);
if("*"===b){
for(var j,f=[],e=0;
j=d[e];
e++)1===j.nodeType&&f.push(j);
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
return b[1]=b[1].toLowerCase(),"nth"===b[1]?(b[2]||H.error(b[0]),b[3]=+(b[3]?b[4]+(b[5]||1):
2*("even"===b[2]||"odd"===b[2])),b[4]=+(b[6]+b[7]||"odd"===b[2])):b[2]&&H.error(b[0]),b
},PSEUDO:function(b){
var c,d;
if(Ma.CHILD.test(b[0]))return null;
if(b[3])b[2]=b[3];
else if(c=b[4])ad.test(c)&&(d=Na(c,!0))&&(d=c.indexOf(")",c.length-d)-c.length)&&(c=c.slice(0,d),b[0]=b[0].slice(0,d)),b[2]=c;
return b.slice(0,3)
}
},filter:{
ID:kb?function(b){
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
var c=$b[J][b];
return c||(c=$b(b,RegExp("(^|[\\x20\\t\\r\\n\\f])"+b+"([\\x20\\t\\r\\n\\f]|$)"))),function(b){
return c.test(b.className||"undefined"!==typeof b.getAttribute&&b.getAttribute("class")||"")
}
},ATTR:function(b,c,d){
return function(j){
j=H.attr(j,b);
return null==j?"!="===c:c?(j+="","="===
c?j===d:"!="===c?j!==d:"^="===c?d&&0===j.indexOf(d):"*="===c?d&&-1<j.indexOf(d):"$="===c?d&&j.substr(j.length-d.length)===d:"~="===c?-1<(" "+j+" ").indexOf(d):"|="===c?j===d||j.substr(0,d.length+1)===d+"-":!1):!0
}
},CHILD:function(b,c,d,j){
return"nth"===b?function(b){
var c,l;
c=b.parentNode;
if(1===d&&0===j)return!0;
if(c){
l=0;
for(c=c.firstChild;
c&&!(1===c.nodeType&&(l++,b===c));
c=c.nextSibling);

}return l-=j,l===d||0===l%d&&0<=l/d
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
var d,j=K.pseudos[b]||K.setFilters[b.toLowerCase()]||H.error("unsupported pseudo: "+b);
return j[J]?j(c):1<j.length?(d=[b,b,"",c],K.setFilters.hasOwnProperty(b.toLowerCase())?W(function(b,d){
for(var f,t=j(b,c),e=t.length;
e--;
)f=Xb.call(b,t[e]),b[f]=!(d[f]=t[e])
}):function(b){
return j(b,0,d)
}):j
}
},pseudos:{
not:W(function(b){
var c=[],d=[],j=jb(b.replace(Ka,"$1"));

return j[J]?W(function(b,c,d,l){
l=j(b,null,l,[]);
for(var f=b.length;
f--;
)if(d=l[f])b[f]=!(c[f]=d)
}):function(b,f,t){
return c[0]=b,j(c,null,t,d),!d.pop()
}
}),has:W(function(b){
return function(c){
return 0<H(b,c).length
}
}),contains:W(function(b){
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
},radio:ua("radio"),checkbox:ua("checkbox"),
file:ua("file"),password:ua("password"),image:ua("image"),submit:Ub("submit"),reset:Ub("reset"),button:function(b){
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
lb=U.compareDocumentPosition?function(b,c){
return b===c?(wa=!0,0):(!b.compareDocumentPosition||!c.compareDocumentPosition?b.compareDocumentPosition:b.compareDocumentPosition(c)&4)?-1:1
}:function(b,c){
if(b===c)return wa=
!0,0;
if(b.sourceIndex&&c.sourceIndex)return b.sourceIndex-c.sourceIndex;
var d,j,f=[],e=[];
d=b.parentNode;
j=c.parentNode;
var g=d;
if(d===j)return La(b,c);
if(!d)return-1;
if(!j)return 1;
for(;
g;
)f.unshift(g),g=g.parentNode;
for(g=j;
g;
)e.unshift(g),g=g.parentNode;
d=f.length;
j=e.length;
for(g=0;
g<d&&g<j;
g++)if(f[g]!==e[g])return La(f[g],e[g]);
return g===d?La(b,e[g],-1):La(f[g],c,1)
};
[0,0].sort(lb);
Zb=!wa;
H.uniqueSort=function(b){
var c,d=1;
wa=Zb;
b.sort(lb);
if(wa)for(;
c=b[d];
d++)c===b[d-1]&&b.splice(d--,1);

return b
};
H.error=function(b){
throw Error("Syntax error, unrecognized expression: "+b);

};
jb=H.compile=function(b,c){
var d,j=[],f=[],e=ac[J][b];
if(!e){
c||(c=Na(b));
for(d=c.length;
d--;
)e=hb(c[d]),e[J]?j.push(e):f.push(e);
var g=0<j.length,n=0<f.length,p=function(b,c,d,l,t){
var e,r,v=[],m=0,s="0",u=b&&[],q=null!=t,y=Pa,O=b||n&&K.find.TAG("*",t&&c.parentNode||c),A=va+=null==y?1:Math.E;
for(q&&(Pa=c!==V&&c,db=p.el);
null!=(t=O[s]);
s++){
if(n&&t){
for(e=0;
r=f[e];
e++)if(r(t,c,d)){
l.push(t);
break
}q&&(va=A,db=
++p.el)
}g&&((t=!r&&t)&&m--,b&&u.push(t))
}m+=s;
if(g&&s!==m){
for(e=0;
r=j[e];
e++)r(u,v,c,d);
if(b){
if(0<m)for(;
s--;
)!u[s]&&!v[s]&&(v[s]=$c.call(l));
v=Oa(v)
}na.apply(l,v);
q&&!b&&0<v.length&&1<m+j.length&&H.uniqueSort(l)
}return q&&(va=A,Pa=y),u
};
d=(p.el=0,g?W(p):p);
e=ac(b,d)
}return e
};
if(V.querySelectorAll){
var cc,hd=cb,id=/'|\\/g,jd=/\=[\x20\t\r\n\f]*([^'"\]]*)[\x20\t\r\n\f]*\]/g,X=[":focus"],Ra=[":active",":focus"],Sa=U.matchesSelector||U.mozMatchesSelector||U.webkitMatchesSelector||U.oMatchesSelector||
U.msMatchesSelector;
ba(function(b){
b.innerHTML="<select><option selected=''></option></select>";
b.querySelectorAll("[selected]").length||X.push("\\[[\\x20\\t\\r\\n\\f]*(?:checked|disabled|ismap|multiple|readonly|selected|value)");
b.querySelectorAll(":checked").length||X.push(":checked")
});
ba(function(b){
b.innerHTML="<p test=''></p>";
b.querySelectorAll("[test^='']").length&&X.push("[*^$]=[\\x20\\t\\r\\n\\f]*(?:\"\"|'')");
b.innerHTML="<input type='hidden'/>";
b.querySelectorAll(":enabled").length||X.push(":enabled",
":disabled")
});
X=RegExp(X.join("|"));
cb=function(b,c,d,j,f){
if(!j&&!f&&(!X||!X.test(b))){
var e,g,n=!0,p=J;
g=c;
e=9===c.nodeType&&b;
if(1===c.nodeType&&"object"!==c.nodeName.toLowerCase()){
e=Na(b);
(n=c.getAttribute("id"))?p=n.replace(id,"\\$&"):c.setAttribute("id",p);
p="[id='"+p+"'] ";
for(g=e.length;
g--;
)e[g]=p+e[g].join("");
g=ib.test(b)&&c.parentNode||c;
e=e.join(",")
}if(e)try{
return na.apply(d,oa.call(g.querySelectorAll(e),0)),d
}catch(r){

}finally{
n||c.removeAttribute("id")
}
}return hd(b,c,d,j,f)
};
Sa&&
(ba(function(b){
cc=Sa.call(b,"div");
try{
Sa.call(b,"[test!='']:sizzle"),Ra.push("!=",nb)
}catch(c){

}
}),Ra=RegExp(Ra.join("|")),H.matchesSelector=function(b,c){
c=c.replace(jd,"='$1']");
if(!Ja(b)&&!Ra.test(c)&&(!X||!X.test(c)))try{
var d=Sa.call(b,c);
if(d||cc||b.document&&11!==b.document.nodeType)return d
}catch(j){

}return 0<H(c,null,null,[b]).length
})
}K.pseudos.nth=K.pseudos.eq;
K.filters=Yb.prototype=K.pseudos;
K.setFilters=new Yb;
H.attr=f.attr;
f.find=H;
f.expr=H.selectors;
f.expr[":"]=f.expr.pseudos;
f.unique=
H.uniqueSort;
f.text=H.getText;
f.isXMLDoc=H.isXML;
f.contains=H.contains;
var kd=/Until$/,ld=/^(?:parents|prev(?:Until|All))/,uc=/^.[^:#\[\.,]*$/,dc=f.expr.match.needsContext,md={
children:!0,contents:!0,next:!0,prev:!0
};
f.fn.extend({
find:function(b){
var c,d,j,e,g,n,p=this;
if("string"!=typeof b)return f(b).filter(function(){
c=0;
for(d=p.length;
c<d;
c++)if(f.contains(p[c],this))return!0
});
n=this.pushStack("","find",b);
c=0;
for(d=this.length;
c<d;
c++)if(j=n.length,f.find(b,this[c],n),0<c)for(e=j;
e<n.length;
e++)for(g=
0;
g<j;
g++)if(n[g]===n[e]){
n.splice(e--,1);
break
}return n
},has:function(b){
var c,d=f(b,this),j=d.length;
return this.filter(function(){
for(c=0;
c<j;
c++)if(f.contains(this,d[c]))return!0
})
},not:function(b){
return this.pushStack(j(this,b,!1),"not",b)
},filter:function(b){
return this.pushStack(j(this,b,!0),"filter",b)
},is:function(b){
return!!b&&("string"==typeof b?dc.test(b)?0<=f(b,this.context).index(this[0]):0<f.filter(b,this).length:0<this.filter(b).length)
},closest:function(b,c){
for(var d,j=0,e=this.length,
g=[],n=dc.test(b)||"string"!=typeof b?f(b,c||this.context):0;
j<e;
j++)for(d=this[j];
d&&d.ownerDocument&&d!==c&&11!==d.nodeType;
){
if(n?-1<n.index(d):f.find.matchesSelector(d,b)){
g.push(d);
break
}d=d.parentNode
}return g=1<g.length?f.unique(g):g,this.pushStack(g,"closest",b)
},index:function(b){
return b?"string"==typeof b?f.inArray(this[0],f(b)):f.inArray(b.jquery?b[0]:b,this):this[0]&&this[0].parentNode?this.prevAll().length:-1
},add:function(b,c){
var d="string"==typeof b?f(b,c):f.makeArray(b&&b.nodeType?
[b]:b),j=f.merge(this.get(),d);
return this.pushStack(q(d[0])||q(j[0])?j:f.unique(j))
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
return s(b,"nextSibling")
},prev:function(b){
return s(b,"previousSibling")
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
f.fn[b]=function(d,j){
var e=f.map(this,c,d);
return kd.test(b)||
(j=d),j&&"string"==typeof j&&(e=f.filter(j,e)),e=1<this.length&&!md[b]?f.unique(e):e,1<this.length&&ld.test(b)&&(e=e.reverse()),this.pushStack(e,b,Y.call(arguments).join(","))
}
});
f.extend({
filter:function(b,c,d){
return d&&(b=":not("+b+")"),1===c.length?f.find.matchesSelector(c[0],b)?[c[0]]:[]:f.find.matches(b,c)
},dir:function(b,d,j){
var e=[];
for(b=b[d];
b&&9!==b.nodeType&&(j===c||1!==b.nodeType||!f(b).is(j));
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
var ub="abbr|article|aside|audio|bdi|canvas|data|datalist|details|figcaption|figure|footer|header|hgroup|mark|meter|nav|output|progress|section|summary|time|video",nd=/ jQuery\d+="(?:null|\d+)"/g,ob=/^\s+/,ec=/<(?!area|br|col|embed|hr|img|input|link|meta|param)(([\w:]+)[^>]*)\/>/gi,fc=/<([\w:]+)/,od=/<tbody/i,pd=/<|&#?\w+;
/,qd=/<(?:script|style|link)/i,rd=/<(?:script|object|embed|option|style)/i,pb=RegExp("<(?:"+ub+")[\\s/>]","i"),vb=/^(?:checkbox|radio)$/,
gc=/checked\s*(?:[^=]|=\s*.checked.)/i,sd=/\/(java|ecma)script/i,td=/^\s*<!(?:\[CDATA\[|\-\-)|[\]\-]{
2
}>\s*$/g,T={
option:[1,"<select multiple='multiple'>","</select>"],legend:[1,"<fieldset>","</fieldset>"],thead:[1,"<table>","</table>"],tr:[2,"<table><tbody>","</tbody></table>"],td:[3,"<table><tbody><tr>","</tr></tbody></table>"],col:[2,"<table><tbody></tbody><colgroup>","</colgroup></table>"],area:[1,"<map>","</map>"],_default:[0,"",""]
},hc=n(z),qb=hc.appendChild(z.createElement("div"));
T.optgroup=
T.option;
T.tbody=T.tfoot=T.colgroup=T.caption=T.thead;
T.th=T.td;
f.support.htmlSerialize||(T._default=[1,"X<div>","</div>"]);
f.fn.extend({
text:function(b){
return f.access(this,function(b){
return b===c?f.text(this):this.empty().append((this[0]&&this[0].ownerDocument||z).createTextNode(b))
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
if(!q(this[0]))return this.domManip(arguments,!1,function(b){
this.parentNode.insertBefore(b,this)
});
if(arguments.length){
var b=f.clean(arguments);
return this.pushStack(f.merge(b,
this),"before",this.selector)
}
},after:function(){
if(!q(this[0]))return this.domManip(arguments,!1,function(b){
this.parentNode.insertBefore(b,this.nextSibling)
});
if(arguments.length){
var b=f.clean(arguments);
return this.pushStack(f.merge(this,b),"after",this.selector)
}
},remove:function(b,c){
for(var d,j=0;
null!=(d=this[j]);
j++)if(!b||f.filter(b,[d]).length)!c&&1===d.nodeType&&(f.cleanData(d.getElementsByTagName("*")),f.cleanData([d])),d.parentNode&&d.parentNode.removeChild(d);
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
if("string"==typeof b&&!qd.test(b)&&(f.support.htmlSerialize||!pb.test(b))&&(f.support.leadingWhitespace||!ob.test(b))&&
!T[(fc.exec(b)||["",""])[1].toLowerCase()]){
b=b.replace(ec,"<$1></$2>");
try{
for(;
j<e;
j++)d=this[j]||{

},1===d.nodeType&&(f.cleanData(d.getElementsByTagName("*")),d.innerHTML=b);
d=0
}catch(g){

}
}d&&this.empty().append(b)
},null,b,arguments.length)
},replaceWith:function(b){
return q(this[0])?this.length?this.pushStack(f(f.isFunction(b)?b():b),"replaceWith",b):this:f.isFunction(b)?this.each(function(c){
var d=f(this),j=d.html();
d.replaceWith(b.call(this,c,j))
}):("string"!=typeof b&&(b=f(b).detach()),this.each(function(){
var c=
this.nextSibling,d=this.parentNode;
f(this).remove();
c?f(c).before(b):f(d).append(b)
}))
},detach:function(b){
return this.remove(b,!0)
},domManip:function(b,d,j){
b=[].concat.apply([],b);
var e,g,n,p=0,r=b[0],m=[],s=this.length;
if(!f.support.checkClone&&1<s&&"string"==typeof r&&gc.test(r))return this.each(function(){
f(this).domManip(b,d,j)
});
if(f.isFunction(r))return this.each(function(e){
var g=f(this);
b[0]=r.call(this,e,d?g.html():c);
g.domManip(b,d,j)
});
if(this[0]){
e=f.buildFragment(b,this,m);
n=e.fragment;

g=n.firstChild;
1===n.childNodes.length&&(n=g);
if(g){
d=d&&f.nodeName(g,"tr");
for(e=e.cacheable||s-1;
p<s;
p++)j.call(d&&f.nodeName(this[p],"table")?this[p].getElementsByTagName("tbody")[0]||this[p].appendChild(this[p].ownerDocument.createElement("tbody")):this[p],p===e?n:f.clone(n,!0,!0))
}n=g=null;
m.length&&f.each(m,function(b,c){
c.src?f.ajax?f.ajax({
url:c.src,type:"GET",dataType:"script",async:!1,global:!1,"throws":!0
}):f.error("no ajax"):f.globalEval((c.text||c.textContent||c.innerHTML||"").replace(td,
""));
c.parentNode&&c.parentNode.removeChild(c)
})
}return this
}
});
f.buildFragment=function(b,d,j){
var e,g,n,p=b[0];
return d=d||z,d=!d.nodeType&&d[0]||d,d=d.ownerDocument||d,1===b.length&&"string"==typeof p&&512>p.length&&d===z&&"<"===p.charAt(0)&&!rd.test(p)&&(f.support.checkClone||!gc.test(p))&&(f.support.html5Clone||!pb.test(p))&&(g=!0,e=f.fragments[p],n=e!==c),e||(e=d.createDocumentFragment(),f.clean(b,d,e,j),g&&(f.fragments[p]=n&&e)),{
fragment:e,cacheable:g
}
};
f.fragments={

};
f.each({
appendTo:"append",
prependTo:"prepend",insertBefore:"before",insertAfter:"after",replaceAll:"replaceWith"
},function(b,c){
f.fn[b]=function(d){
var j,e=0,g=[];
d=f(d);
var n=d.length;
j=1===this.length&&this[0].parentNode;
if((null==j||j&&11===j.nodeType&&1===j.childNodes.length)&&1===n)return d[c](this[0]),this;
for(;
e<n;
e++)j=(0<e?this.clone(!0):this).get(),f(d[e])[c](j),g=g.concat(j);
return this.pushStack(g,b,d.selector)
}
});
f.extend({
clone:function(b,c,d){
var j,e,g,n;
f.support.html5Clone||f.isXMLDoc(b)||!pb.test("<"+b.nodeName+
">")?n=b.cloneNode(!0):(qb.innerHTML=b.outerHTML,qb.removeChild(n=qb.firstChild));
if((!f.support.noCloneEvent||!f.support.noCloneChecked)&&(1===b.nodeType||11===b.nodeType)&&!f.isXMLDoc(b)){
r(b,n);
j=u(b);
e=u(n);
for(g=0;
j[g];
++g)e[g]&&r(j[g],e[g])
}if(c&&(p(b,n),d)){
j=u(b);
e=u(n);
for(g=0;
j[g];
++g)p(j[g],e[g])
}return n
},clean:function(b,c,d,j){
var e,g,p,r,m,s,u,q=c===z&&hc,A=[];
if(!c||"undefined"==typeof c.createDocumentFragment)c=z;
for(e=0;
null!=(p=b[e]);
e++)if("number"==typeof p&&(p+=""),p){
if("string"==
typeof p)if(pd.test(p)){
q=q||n(c);
s=c.createElement("div");
q.appendChild(s);
p=p.replace(ec,"<$1></$2>");
g=(fc.exec(p)||["",""])[1].toLowerCase();
r=T[g]||T._default;
m=r[0];
for(s.innerHTML=r[1]+p+r[2];
m--;
)s=s.lastChild;
if(!f.support.tbody){
m=od.test(p);
r="table"===g&&!m?s.firstChild&&s.firstChild.childNodes:"<table>"===r[1]&&!m?s.childNodes:[];
for(g=r.length-1;
0<=g;
--g)f.nodeName(r[g],"tbody")&&!r[g].childNodes.length&&r[g].parentNode.removeChild(r[g])
}!f.support.leadingWhitespace&&ob.test(p)&&s.insertBefore(c.createTextNode(ob.exec(p)[0]),
s.firstChild);
p=s.childNodes;
s.parentNode.removeChild(s)
}else p=c.createTextNode(p);
p.nodeType?A.push(p):f.merge(A,p)
}s&&(p=s=q=null);
if(!f.support.appendChecked)for(e=0;
null!=(p=A[e]);
e++)f.nodeName(p,"input")?y(p):"undefined"!=typeof p.getElementsByTagName&&f.grep(p.getElementsByTagName("input"),y);
if(d){
b=function(b){
if(!b.type||sd.test(b.type))return j?j.push(b.parentNode?b.parentNode.removeChild(b):b):d.appendChild(b)
};
for(e=0;
null!=(p=A[e]);
e++)if(!f.nodeName(p,"script")||!b(p))d.appendChild(p),
"undefined"!=typeof p.getElementsByTagName&&(u=f.grep(f.merge([],p.getElementsByTagName("script")),b),A.splice.apply(A,[e+1,0].concat(u)),e+=u.length)
}return A
},cleanData:function(b,c){
for(var d,j,e,g,n=0,p=f.expando,r=f.cache,m=f.support.deleteExpando,s=f.event.special;
null!=(e=b[n]);
n++)if(c||f.acceptData(e))if(d=(j=e[p])&&r[j]){
if(d.events)for(g in d.events)s[g]?f.event.remove(e,g):f.removeEvent(e,g,d.handle);
r[j]&&(delete r[j],m?delete e[p]:e.removeAttribute?e.removeAttribute(p):e[p]=null,f.deletedIds.push(j))
}
}
});

var Ta,ca;
f.uaMatch=function(b){
b=b.toLowerCase();
b=/(chrome)[ \/]([\w.]+)/.exec(b)||/(webkit)[ \/]([\w.]+)/.exec(b)||/(opera)(?:.*version|)[ \/]([\w.]+)/.exec(b)||/(msie) ([\w.]+)/.exec(b)||0>b.indexOf("compatible")&&/(mozilla)(?:.*? rv:([\w.]+)|)/.exec(b)||[];
return{
browser:b[1]||"",version:b[2]||"0"
}
};
Ta=f.uaMatch(zc.userAgent);
ca={

};
Ta.browser&&(ca[Ta.browser]=!0,ca.version=Ta.version);
ca.chrome?ca.webkit=!0:ca.webkit&&(ca.safari=!0);
f.browser=ca;
f.sub=function(){
function b(c,d){
return new b.fn.init(c,
d)
}f.extend(!0,b,this);
b.superclass=this;
b.fn=b.prototype=this();
b.fn.constructor=b;
b.sub=this.sub;
b.fn.init=function(d,j){
return j&&j instanceof f&&!(j instanceof b)&&(j=b(j)),f.fn.init.call(this,d,j,c)
};
b.fn.init.prototype=b.fn;
var c=b(z);
return b
};
var N,la,ma,rb=/alpha\([^)]*\)/i,ud=/opacity=([^)]*)/,vd=/^(top|right|bottom|left)$/,wd=/^(none|table(?!-c[ea]).+)/,ic=/^margin/,vc=RegExp("^("+Da+")(.*)$","i"),xa=RegExp("^("+Da+")(?!px)[a-z%]+$","i"),xd=RegExp("^([-+])=("+Da+")","i"),Wa={

},yd={
position:"absolute",
visibility:"hidden",display:"block"
},jc={
letterSpacing:0,fontWeight:400
},ea=["Top","Right","Bottom","Left"],wb=["Webkit","O","Moz","ms"],zd=f.fn.toggle;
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
(d?b:C(this))?f(this).show():
f(this).hide()
})
}
});
f.extend({
cssHooks:{
opacity:{
get:function(b,c){
if(c){
var d=N(b,"opacity");
return""===d?"1":d
}
}
}
},cssNumber:{
fillOpacity:!0,fontWeight:!0,lineHeight:!0,opacity:!0,orphans:!0,widows:!0,zIndex:!0,zoom:!0
},cssProps:{
"float":f.support.cssFloat?"cssFloat":"styleFloat"
},style:function(b,d,j,e){
if(b&&!(3===b.nodeType||8===b.nodeType||!b.style)){
var g,n,p,r=f.camelCase(d),m=b.style;
d=f.cssProps[r]||(f.cssProps[r]=A(m,r));
p=f.cssHooks[d]||f.cssHooks[r];
if(j===c)return p&&"get"in p&&(g=p.get(b,
!1,e))!==c?g:m[d];
n=typeof j;
"string"===n&&(g=xd.exec(j))&&(j=(g[1]+1)*g[2]+parseFloat(f.css(b,d)),n="number");
if(!(null==j||"number"===n&&isNaN(j)))if("number"===n&&!f.cssNumber[r]&&(j+="px"),!p||!("set"in p)||(j=p.set(b,j,e))!==c)try{
m[d]=j
}catch(s){

}
}
},css:function(b,d,j,e){
var g,n,p,r=f.camelCase(d);
return d=f.cssProps[r]||(f.cssProps[r]=A(b.style,r)),p=f.cssHooks[d]||f.cssHooks[r],p&&"get"in p&&(g=p.get(b,!0,e)),g===c&&(g=N(b,d)),"normal"===g&&d in jc&&(g=jc[d]),j||e!==c?(n=parseFloat(g),j||
f.isNumeric(n)?n||0:g):g
},swap:function(b,c,d){
var j,f={

};
for(j in c)f[j]=b.style[j],b.style[j]=c[j];
d=d.call(b);
for(j in c)b.style[j]=f[j];
return d
}
});
b.getComputedStyle?N=function(c,d){
var j,e,g,n,p=b.getComputedStyle(c,null),r=c.style;
return p&&(j=p[d],""===j&&!f.contains(c.ownerDocument,c)&&(j=f.style(c,d)),xa.test(j)&&ic.test(d)&&(e=r.width,g=r.minWidth,n=r.maxWidth,r.minWidth=r.maxWidth=r.width=j,j=p.width,r.width=e,r.minWidth=g,r.maxWidth=n)),j
}:z.documentElement.currentStyle&&(N=function(b,
c){
var d,j,f=b.currentStyle&&b.currentStyle[c],e=b.style;
return null==f&&e&&e[c]&&(f=e[c]),xa.test(f)&&!vd.test(c)&&(d=e.left,j=b.runtimeStyle&&b.runtimeStyle.left,j&&(b.runtimeStyle.left=b.currentStyle.left),e.left="fontSize"===c?"1em":f,f=e.pixelLeft+"px",e.left=d,j&&(b.runtimeStyle.left=j)),""===f?"auto":f
});
f.each(["height","width"],function(b,c){
f.cssHooks[c]={
get:function(b,d,j){
if(d)return 0===b.offsetWidth&&wd.test(N(b,"display"))?f.swap(b,yd,function(){
return Z(b,c,j)
}):Z(b,c,j)
},set:function(b,
d,j){
return B(b,d,j?D(b,c,j,f.support.boxSizing&&"border-box"===f.css(b,"boxSizing")):0)
}
}
});
f.support.opacity||(f.cssHooks.opacity={
get:function(b,c){
return ud.test((c&&b.currentStyle?b.currentStyle.filter:b.style.filter)||"")?0.01*parseFloat(RegExp.$1)+"":c?"1":""
},set:function(b,c){
var d=b.style,j=b.currentStyle,e=f.isNumeric(c)?"alpha(opacity="+100*c+")":"",g=j&&j.filter||d.filter||"";
d.zoom=1;
if(!(1<=c&&""===f.trim(g.replace(rb,""))&&d.removeAttribute&&(d.removeAttribute("filter"),j&&!j.filter)))d.filter=
rb.test(g)?g.replace(rb,e):g+" "+e
}
});
f(function(){
f.support.reliableMarginRight||(f.cssHooks.marginRight={
get:function(b,c){
return f.swap(b,{
display:"inline-block"
},function(){
if(c)return N(b,"marginRight")
})
}
});
!f.support.pixelPosition&&f.fn.position&&f.each(["top","left"],function(b,c){
f.cssHooks[c]={
get:function(b,d){
if(d){
var j=N(b,c);
return xa.test(j)?f(b).position()[c]+"px":j
}
}
}
})
});
f.expr&&f.expr.filters&&(f.expr.filters.hidden=function(b){
return 0===b.offsetWidth&&0===b.offsetHeight||!f.support.reliableHiddenOffsets&&
"none"===(b.style&&b.style.display||N(b,"display"))
},f.expr.filters.visible=function(b){
return!f.expr.filters.hidden(b)
});
f.each({
margin:"",padding:"",border:"Width"
},function(b,c){
f.cssHooks[b+c]={
expand:function(d){
var j="string"==typeof d?d.split(" "):[d],f={

};
for(d=0;
4>d;
d++)f[b+ea[d]+c]=j[d]||j[d-2]||j[0];
return f
}
};
ic.test(b)||(f.cssHooks[b+c].set=B)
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
var j,e=[],g=function(b,c){
c=f.isFunction(c)?c():null==c?"":c;
e[e.length]=encodeURIComponent(b)+"="+encodeURIComponent(c)
};
d===c&&(d=f.ajaxSettings&&f.ajaxSettings.traditional);
if(f.isArray(b)||b.jquery&&!f.isPlainObject(b))f.each(b,function(){
g(this.name,this.value)
});
else for(j in b)G(j,b[j],d,g);
return e.join("&").replace(Ad,"+")
};
var pa,ka,Dd=/#.*$/,Ed=/^(.*?):[ \t]*([^\r\n]*)\r?$/mg,Fd=/^(?:GET|HEAD)$/,Gd=/^\/\//,lc=/\?/,Hd=/<script\b[^<]*(?:(?!<\/script>)<[^<]*)*<\/script>/gi,
Id=/([?&])_=[^&]*/,mc=/^([\w\+\.\-]+:)(?:\/\/([^\/?#:]*)(?::(\d+)|)|)/,nc=f.fn.load,Xa={

},oc={

},pc=["*/"]+["*"];
try{
ka=yc.href
}catch(Rd){
ka=z.createElement("a"),ka.href="",ka=ka.href
}pa=mc.exec(ka.toLowerCase())||[];
f.fn.load=function(b,d,j){
if("string"!=typeof b&&nc)return nc.apply(this,arguments);
if(!this.length)return this;
var e,g,n,p=this,r=b.indexOf(" ");
return 0<=r&&(e=b.slice(r,b.length),b=b.slice(0,r)),f.isFunction(d)?(j=d,d=c):d&&"object"==typeof d&&(g="POST"),f.ajax({
url:b,type:g,dataType:"html",
data:d,complete:function(b,c){
j&&p.each(j,n||[b.responseText,c,b])
}
}).done(function(b){
n=arguments;
p.html(e?f("<div>").append(b.replace(Hd,"")).find(e):b)
}),this
};
f.each("ajaxStart ajaxStop ajaxComplete ajaxError ajaxSuccess ajaxSend".split(" "),function(b,c){
f.fn[c]=function(b){
return this.on(c,b)
}
});
f.each(["get","post"],function(b,d){
f[d]=function(b,j,e,g){
return f.isFunction(j)&&(g=g||e,e=j,j=c),f.ajax({
type:d,url:b,data:j,success:e,dataType:g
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
return c?yb(b,f.ajaxSettings):(c=b,b=f.ajaxSettings),yb(b,c),b
},ajaxSettings:{
url:ka,isLocal:/^(?:about|app|app\-storage|.+\-extension|file|res|widget):$/.test(pa[1]),global:!0,type:"GET",contentType:"application/x-www-form-urlencoded;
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
},ajaxPrefilter:xb(Xa),ajaxTransport:xb(oc),ajax:function(b,d){
function j(b,d,l,n){
var t,m,u,v,O,Q=d;
if(2!==F){
F=2;
r&&clearTimeout(r);
p=c;
g=n||"";
E.readyState=0<b?4:0;
if(l){
v=q;
n=E;
var S,B,D,I,K=v.contents,J=v.dataTypes,L=v.responseFields;
for(B in L)B in l&&(n[L[B]]=l[B]);
for(;
"*"===J[0];
)J.shift(),
S===c&&(S=v.mimeType||n.getResponseHeader("content-type"));
if(S)for(B in K)if(K[B]&&K[B].test(S)){
J.unshift(B);
break
}if(J[0]in l)D=J[0];
else{
for(B in l){
if(!J[0]||v.converters[B+" "+J[0]]){
D=B;
break
}I||(I=B)
}D=D||I
}v=l=D?(D!==J[0]&&J.unshift(D),l[D]):void 0
}if(200<=b&&300>b||304===b)if(q.ifModified&&(O=E.getResponseHeader("Last-Modified"),O&&(f.lastModified[e]=O),O=E.getResponseHeader("Etag"),O&&(f.etag[e]=O)),304===b)Q="notmodified",t=!0;
else{
var G;
a:{
t=q;
m=v;
var N,Q=t.dataTypes.slice();
l=Q[0];
S=
{

};
B=0;
t.dataFilter&&(m=t.dataFilter(m,t.dataType));
if(Q[1])for(G in t.converters)S[G.toLowerCase()]=t.converters[G];
for(;
u=Q[++B];
)if("*"!==u){
if("*"!==l&&l!==u){
G=S[l+" "+u]||S["* "+u];
if(!G)for(N in S)if(O=N.split(" "),O[1]===u&&(G=S[l+" "+O[0]]||S["* "+O[0]])){
!0===G?G=S[N]:!0!==S[N]&&(u=O[0],Q.splice(B--,0,u));
break
}if(!0!==G)if(G&&t["throws"])m=G(m);
else try{
m=G(m)
}catch(P){
G={
state:"parsererror",error:G?P:"No conversion from "+l+" to "+u
};
break a
}
}l=u
}G={
state:"success",data:m
}
}t=G;
Q=t.state;

m=t.data;
u=t.error;
t=!u
}else if(u=Q,!Q||b)Q="error",0>b&&(b=0);
E.status=b;
E.statusText=(d||Q)+"";
t?z.resolveWith(y,[m,Q,E]):z.rejectWith(y,[E,Q,u]);
E.statusCode(H);
H=c;
s&&A.trigger("ajax"+(t?"Success":"Error"),[E,q,t?m:u]);
C.fireWith(y,[E,Q]);
s&&(A.trigger("ajaxComplete",[E,q]),--f.active||f.event.trigger("ajaxStop"))
}
}"object"==typeof b&&(d=b,b=c);
d=d||{

};
var e,g,n,p,r,m,s,u,q=f.ajaxSetup({

},d),y=q.context||q,A=y!==q&&(y.nodeType||y instanceof f)?f(y):f.event,z=f.Deferred(),C=f.Callbacks("once memory"),
H=q.statusCode||{

},B={

},D={

},F=0,I="canceled",E={
readyState:0,setRequestHeader:function(b,c){
if(!F){
var d=b.toLowerCase();
b=D[d]=D[d]||b;
B[b]=c
}return this
},getAllResponseHeaders:function(){
return 2===F?g:null
},getResponseHeader:function(b){
var d;
if(2===F){
if(!n)for(n={

};
d=Ed.exec(g);
)n[d[1].toLowerCase()]=d[2];
d=n[b.toLowerCase()]
}return d===c?null:d
},overrideMimeType:function(b){
return F||(q.mimeType=b),this
},abort:function(b){
return b=b||I,p&&p.abort(b),j(0,b),this
}
};
z.promise(E);
E.success=E.done;

E.error=E.fail;
E.complete=C.add;
E.statusCode=function(b){
if(b){
var c;
if(2>F)for(c in b)H[c]=[H[c],b[c]];
else c=b[E.status],E.always(c)
}return this
};
q.url=((b||q.url)+"").replace(Dd,"").replace(Gd,pa[1]+"//");
q.dataTypes=f.trim(q.dataType||"*").toLowerCase().split(fa);
null==q.crossDomain&&(m=mc.exec(q.url.toLowerCase())||!1,q.crossDomain=m&&m.join(":")+(m[3]?"":"http:"===m[1]?80:443)!==pa.join(":")+(pa[3]?"":"http:"===pa[1]?80:443));
q.data&&q.processData&&"string"!=typeof q.data&&(q.data=f.param(q.data,
q.traditional));
ya(Xa,q,d,E);
if(2===F)return E;
s=q.global;
q.type=q.type.toUpperCase();
q.hasContent=!Fd.test(q.type);
s&&0===f.active++&&f.event.trigger("ajaxStart");
if(!q.hasContent&&(q.data&&(q.url+=(lc.test(q.url)?"&":"?")+q.data,delete q.data),e=q.url,!1===q.cache)){
m=f.now();
var K=q.url.replace(Id,"$1_="+m);
q.url=K+(K===q.url?(lc.test(q.url)?"&":"?")+"_="+m:"")
}(q.data&&q.hasContent&&!1!==q.contentType||d.contentType)&&E.setRequestHeader("Content-Type",q.contentType);
q.ifModified&&(e=e||q.url,
f.lastModified[e]&&E.setRequestHeader("If-Modified-Since",f.lastModified[e]),f.etag[e]&&E.setRequestHeader("If-None-Match",f.etag[e]));
E.setRequestHeader("Accept",q.dataTypes[0]&&q.accepts[q.dataTypes[0]]?q.accepts[q.dataTypes[0]]+("*"!==q.dataTypes[0]?", "+pc+";
 q=0.01":""):q.accepts["*"]);
for(u in q.headers)E.setRequestHeader(u,q.headers[u]);
if(!q.beforeSend||!1!==q.beforeSend.call(y,E,q)&&2!==F){
I="abort";
for(u in{
success:1,error:1,complete:1
})E[u](q[u]);
if(p=ya(oc,q,d,E)){
E.readyState=1;
s&&A.trigger("ajaxSend",
[E,q]);
q.async&&0<q.timeout&&(r=setTimeout(function(){
E.abort("timeout")
},q.timeout));
try{
F=1,p.send(B,j)
}catch(J){
if(2>F)j(-1,J);
else throw J;

}
}else j(-1,"No Transport");
return E
}return E.abort()
},active:0,lastModified:{

},etag:{

}
});
var qc=[],Jd=/\?/,Ua=/(=)\?(?=&|$)|\?\?/,Kd=f.now();
f.ajaxSetup({
jsonp:"callback",jsonpCallback:function(){
var b=qc.pop()||f.expando+"_"+Kd++;
return this[b]=!0,b
}
});
f.ajaxPrefilter("json jsonp",function(d,j,e){
var g,n,p,r=d.data,m=d.url,s=!1!==d.jsonp,u=s&&Ua.test(m),
q=s&&!u&&"string"==typeof r&&!(d.contentType||"").indexOf("application/x-www-form-urlencoded")&&Ua.test(r);
if("jsonp"===d.dataTypes[0]||u||q)return g=d.jsonpCallback=f.isFunction(d.jsonpCallback)?d.jsonpCallback():d.jsonpCallback,n=b[g],u?d.url=m.replace(Ua,"$1"+g):q?d.data=r.replace(Ua,"$1"+g):s&&(d.url+=(Jd.test(m)?"&":"?")+d.jsonp+"="+g),d.converters["script json"]=function(){
return p||f.error(g+" was not called"),p[0]
},d.dataTypes[0]="json",b[g]=function(){
p=arguments
},e.always(function(){
b[g]=
n;
d[g]&&(d.jsonpCallback=j.jsonpCallback,qc.push(g));
p&&f.isFunction(n)&&n(p[0]);
p=n=c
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
var d,j=
z.head||z.getElementsByTagName("head")[0]||z.documentElement;
return{
send:function(f,e){
d=z.createElement("script");
d.async="async";
b.scriptCharset&&(d.charset=b.scriptCharset);
d.src=b.url;
d.onload=d.onreadystatechange=function(b,f){
if(f||!d.readyState||/loaded|complete/.test(d.readyState))d.onload=d.onreadystatechange=null,j&&d.parentNode&&j.removeChild(d),d=c,f||e(200,"success")
};
j.insertBefore(d,j.firstChild)
},abort:function(){
d&&d.onload(0,1)
}
}
}
});
var qa,sb=b.ActiveXObject?function(){
for(var b in qa)qa[b](0,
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
var tb=f.ajaxSettings.xhr();
f.extend(f.support,{
ajax:!!tb,cors:!!tb&&"withCredentials"in tb
});
f.support.ajax&&f.ajaxTransport(function(d){
if(!d.crossDomain||f.support.cors){
var j;
return{
send:function(e,g){
var n,p,r=d.xhr();
d.username?r.open(d.type,d.url,d.async,d.username,d.password):r.open(d.type,d.url,d.async);
if(d.xhrFields)for(p in d.xhrFields)r[p]=
d.xhrFields[p];
d.mimeType&&r.overrideMimeType&&r.overrideMimeType(d.mimeType);
!d.crossDomain&&!e["X-Requested-With"]&&(e["X-Requested-With"]="XMLHttpRequest");
try{
for(p in e)r.setRequestHeader(p,e[p])
}catch(m){

}r.send(d.hasContent&&d.data||null);
j=function(b,e){
var p,m,s,u,q;
try{
if(j&&(e||4===r.readyState))if(j=c,n&&(r.onreadystatechange=f.noop,sb&&delete qa[n]),e)4!==r.readyState&&r.abort();
else{
p=r.status;
s=r.getAllResponseHeaders();
u={

};
(q=r.responseXML)&&q.documentElement&&(u.xml=q);
try{
u.text=
r.responseText
}catch(y){

}try{
m=r.statusText
}catch(v){
m=""
}!p&&d.isLocal&&!d.crossDomain?p=u.text?200:404:1223===p&&(p=204)
}
}catch(A){
e||g(-1,A)
}u&&g(p,m,u,s)
};
d.async?4===r.readyState?setTimeout(j,0):(n=++Ld,sb&&(qa||(qa={

},f(b).unload(sb)),qa[n]=j),r.onreadystatechange=j):j()
},abort:function(){
j&&j(0,1)
}
}
}
});
var za,Va,Md=/^(?:toggle|show|hide)$/,Nd=RegExp("^(?:([-+])=|)("+Da+")([a-z%]*)$","i"),Od=/queueHooks$/,Aa=[function(b,c,d){
var j,e,g,n,p,r,m=this,s=b.style,u={

},q=[],y=b.nodeType&&C(b);
d.queue||
(p=f._queueHooks(b,"fx"),null==p.unqueued&&(p.unqueued=0,r=p.empty.fire,p.empty.fire=function(){
p.unqueued||r()
}),p.unqueued++,m.always(function(){
m.always(function(){
p.unqueued--;
f.queue(b,"fx").length||p.empty.fire()
})
}));
1===b.nodeType&&("height"in c||"width"in c)&&(d.overflow=[s.overflow,s.overflowX,s.overflowY],"inline"===f.css(b,"display")&&"none"===f.css(b,"float")&&(!f.support.inlineBlockNeedsLayout||"inline"===da(b.nodeName)?s.display="inline-block":s.zoom=1));
d.overflow&&(s.overflow="hidden",
f.support.shrinkWrapBlocks||m.done(function(){
s.overflow=d.overflow[0];
s.overflowX=d.overflow[1];
s.overflowY=d.overflow[2]
}));
for(j in c)e=c[j],Md.exec(e)&&(delete c[j],e!==(y?"hide":"show")&&q.push(j));
if(e=q.length){
g=f._data(b,"fxshow")||f._data(b,"fxshow",{

});
y?f(b).show():m.done(function(){
f(b).hide()
});
m.done(function(){
var c;
f.removeData(b,"fxshow",!0);
for(c in u)f.style(b,c,u[c])
});
for(j=0;
j<e;
j++)c=q[j],n=m.createTween(c,y?g[c]:0),u[c]=g[c]||f.style(b,c),c in g||(g[c]=n.start,y&&(n.end=n.start,
n.start="width"===c||"height"===c?1:0))
}
}],sa={
"*":[function(b,c){
var d,j,e=this.createTween(b,c),g=Nd.exec(c),n=e.cur(),p=+n||0,r=1,m=20;
if(g){
d=+g[2];
j=g[3]||(f.cssNumber[b]?"":"px");
if("px"!==j&&p){
p=f.css(e.elem,b,!0)||d||1;
do r=r||".5",p/=r,f.style(e.elem,b,p+j);
while(r!==(r=e.cur()/n)&&1!==r&&--m)
}e.unit=j;
e.start=p;
e.end=g[1]?p+(g[1]+1)*d:d
}return e
}]
};
f.Animation=f.extend(Bb,{
tweener:function(b,c){
f.isFunction(b)?(c=b,b=["*"]):b=b.split(" ");
for(var d,j=0,e=b.length;
j<e;
j++)d=b[j],sa[d]=sa[d]||
[],sa[d].unshift(c)
},prefilter:function(b,c){
c?Aa.unshift(b):Aa.push(b)
}
});
f.Tween=P;
P.prototype={
constructor:P,init:function(b,c,d,j,e,g){
this.elem=b;
this.prop=d;
this.easing=e||"swing";
this.options=c;
this.start=this.now=this.cur();
this.end=j;
this.unit=g||(f.cssNumber[d]?"":"px")
},cur:function(){
var b=P.propHooks[this.prop];
return b&&b.get?b.get(this):P.propHooks._default.get(this)
},run:function(b){
var c,d=P.propHooks[this.prop];
return this.options.duration?this.pos=c=f.easing[this.easing](b,this.options.duration*
b,0,1,this.options.duration):this.pos=c=b,this.now=(this.end-this.start)*c+this.start,this.options.step&&this.options.step.call(this.elem,this.now,this),d&&d.set?d.set(this):P.propHooks._default.set(this),this
}
};
P.prototype.init.prototype=P.prototype;
P.propHooks={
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
P.propHooks.scrollTop=P.propHooks.scrollLeft={
set:function(b){
b.elem.nodeType&&b.elem.parentNode&&(b.elem[b.prop]=b.now)
}
};
f.each(["toggle","show","hide"],function(b,c){
var d=f.fn[c];
f.fn[c]=function(j,e,g){
return null==j||"boolean"==typeof j||!b&&f.isFunction(j)&&f.isFunction(e)?d.apply(this,arguments):this.animate(Ba(c,!0),j,e,g)
}
});
f.fn.extend({
fadeTo:function(b,c,d,j){
return this.filter(C).css("opacity",
0).show().end().animate({
opacity:c
},b,d,j)
},animate:function(b,c,d,j){
var e=f.isEmptyObject(b),g=f.speed(c,d,j);
c=function(){
var c=Bb(this,f.extend({

},b),g);
e&&c.stop(!0)
};
return e||!1===g.queue?this.each(c):this.queue(g.queue,c)
},stop:function(b,d,j){
var e=function(b){
var c=b.stop;
delete b.stop;
c(j)
};
return"string"!=typeof b&&(j=d,d=b,b=c),d&&!1!==b&&this.queue(b||"fx",[]),this.each(function(){
var c=!0,d=null!=b&&b+"queueHooks",g=f.timers,n=f._data(this);
if(d)n[d]&&n[d].stop&&e(n[d]);
else for(d in n)n[d]&&
n[d].stop&&Od.test(d)&&e(n[d]);
for(d=g.length;
d--;
)g[d].elem===this&&(null==b||g[d].queue===b)&&(g[d].anim.stop(j),c=!1,g.splice(d,1));
(c||!j)&&f.dequeue(this,b)
})
}
});
f.each({
slideDown:Ba("show"),slideUp:Ba("hide"),slideToggle:Ba("toggle"),fadeIn:{
opacity:"show"
},fadeOut:{
opacity:"hide"
},fadeToggle:{
opacity:"toggle"
}
},function(b,c){
f.fn[b]=function(b,d,j){
return this.animate(c,b,d,j)
}
});
f.speed=function(b,c,d){
var j=b&&"object"==typeof b?f.extend({

},b):{
complete:d||!d&&c||f.isFunction(b)&&b,duration:b,
easing:d&&c||c&&!f.isFunction(c)&&c
};
j.duration=f.fx.off?0:"number"==typeof j.duration?j.duration:j.duration in f.fx.speeds?f.fx.speeds[j.duration]:f.fx.speeds._default;
if(null==j.queue||!0===j.queue)j.queue="fx";
return j.old=j.complete,j.complete=function(){
f.isFunction(j.old)&&j.old.call(this);
j.queue&&f.dequeue(this,j.queue)
},j
};
f.easing={
linear:function(b){
return b
},swing:function(b){
return 0.5-Math.cos(b*Math.PI)/2
}
};
f.timers=[];
f.fx=P.prototype.init;
f.fx.tick=function(){
for(var b,c=f.timers,
d=0;
d<c.length;
d++)b=c[d],!b()&&c[d]===b&&c.splice(d--,1);
c.length||f.fx.stop()
};
f.fx.timer=function(b){
b()&&f.timers.push(b)&&!Va&&(Va=setInterval(f.fx.tick,f.fx.interval))
};
f.fx.interval=13;
f.fx.stop=function(){
clearInterval(Va);
Va=null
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
var d,j,e,g,n,p,r,m={
top:0,left:0
},s=this[0],u=s&&s.ownerDocument;
if(u)return(j=u.body)===s?f.offset.bodyOffset(s):(d=u.documentElement,f.contains(d,s)?("undefined"!=typeof s.getBoundingClientRect&&(m=s.getBoundingClientRect()),e=Cb(u),g=d.clientTop||j.clientTop||0,n=d.clientLeft||j.clientLeft||0,p=e.pageYOffset||d.scrollTop,r=e.pageXOffset||d.scrollLeft,{
top:m.top+p-g,left:m.left+r-n
}):m)
};
f.offset={
bodyOffset:function(b){
var c=b.offsetTop,
d=b.offsetLeft;
return f.support.doesNotIncludeMarginInBodyOffset&&(c+=parseFloat(f.css(b,"marginTop"))||0,d+=parseFloat(f.css(b,"marginLeft"))||0),{
top:c,left:d
}
},setOffset:function(b,c,d){
var j=f.css(b,"position");
"static"===j&&(b.style.position="relative");
var e=f(b),g=e.offset(),n=f.css(b,"top"),p=f.css(b,"left"),r={

},m={

},s,u;
("absolute"===j||"fixed"===j)&&-1<f.inArray("auto",[n,p])?(m=e.position(),s=m.top,u=m.left):(s=parseFloat(n)||0,u=parseFloat(p)||0);
f.isFunction(c)&&(c=c.call(b,d,g));
null!=
c.top&&(r.top=c.top-g.top+s);
null!=c.left&&(r.left=c.left-g.left+u);
"using"in c?c.using.call(b,r):e.css(r)
}
};
f.fn.extend({
position:function(){
if(this[0]){
var b=this[0],c=this.offsetParent(),d=this.offset(),j=rc.test(c[0].nodeName)?{
top:0,left:0
}:c.offset();
return d.top-=parseFloat(f.css(b,"marginTop"))||0,d.left-=parseFloat(f.css(b,"marginLeft"))||0,j.top+=parseFloat(f.css(c[0],"borderTopWidth"))||0,j.left+=parseFloat(f.css(c[0],"borderLeftWidth"))||0,{
top:d.top-j.top,left:d.left-j.left
}
}
},offsetParent:function(){
return this.map(function(){
for(var b=
this.offsetParent||z.body;
b&&!rc.test(b.nodeName)&&"static"===f.css(b,"position");
)b=b.offsetParent;
return b||z.body
})
}
});
f.each({
scrollLeft:"pageXOffset",scrollTop:"pageYOffset"
},function(b,d){
var j=/Y/.test(d);
f.fn[b]=function(e){
return f.access(this,function(b,e,g){
var n=Cb(b);
if(g===c)return n?d in n?n[d]:n.document.documentElement[e]:b[e];
n?n.scrollTo(j?f(n).scrollLeft():g,j?g:f(n).scrollTop()):b[e]=g
},b,e,arguments.length,null)
}
});
f.each({
Height:"height",Width:"width"
},function(b,d){
f.each({
padding:"inner"+
b,content:d,"":"outer"+b
},function(j,e){
f.fn[e]=function(e,g){
var n=arguments.length&&(j||"boolean"!=typeof e),p=j||(!0===e||!0===g?"margin":"border");
return f.access(this,function(d,j,e){
var g;
return f.isWindow(d)?d.document.documentElement["client"+b]:9===d.nodeType?(g=d.documentElement,Math.max(d.body["scroll"+b],g["scroll"+b],d.body["offset"+b],g["offset"+b],g["client"+b])):e===c?f.css(d,j,e,p):f.style(d,j,e,p)
},d,n?e:c,n,null)
}
})
});
b.jQuery=b.$=f;
"function"==typeof define&&define.amd&&define.amd.jQuery&&
define("jquery",[],function(){
return f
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
var m=document.createElement("object");

m.id="jukebox-flashstream-"+this.id;
m.setAttribute("type","application/x-shockwave-flash");
m.setAttribute("classid","clsid:d27cdb6e-ae6d-11cf-96b8-444553540000");
m.setAttribute("width","0");
m.setAttribute("height","0");
g.movie=d+"?x="+(Date.now?Date.now():+new Date);
g.flashvars=b.join("&amp;
");
for(e in g)b=document.createElement("param"),b.setAttribute("name",e),b.setAttribute("value",g[e]),m.appendChild(b);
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
d,e,g=0,m=c.length;
g<m;
g++)if(e=c[g].e,c[g].m.length&&"object"===typeof c[g].m)for(var q=0,s=c[g].m.length;
q<s;
q++)if(d=c[g].m[q],""!==b.canPlayType(d)){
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
}catch(j){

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
d.ctx||s();
if("undefined"!==typeof b&&0<=b&&1>=b){
d._volume=b;
if(d._muted)return d;

d.usingWebAudio&&(d.masterGain.gain.value=b);
for(var e=0;
e<d._howls.length;
e++)if(!d._howls[e]._webAudio)for(var g=d._howls[e]._getSoundIds(),m=0;
m<g.length;
m++){
var q=d._howls[e]._soundById(g[m]);
q&&q._node&&(q._node.volume=q._volume*b)
}return d
}return d._volume
},mute:function(b){
var d=this||c;
d.ctx||s();
d._muted=b;
d.usingWebAudio&&(d.masterGain.gain.value=b?0:d._volume);
for(var e=0;
e<d._howls.length;
e++)if(!d._howls[e]._webAudio)for(var g=d._howls[e]._getSoundIds(),m=0;
m<g.length;
m++){
var q=d._howls[e]._soundById(g[m]);

q&&q._node&&(q._node.muted=b?!0:q._muted)
}return d
},unload:function(){
for(var b=this||c,d=b._howls.length-1;
0<=d;
d--)b._howls[d].unload();
b.usingWebAudio&&b.ctx&&"undefined"!==typeof b.ctx.close&&(b.ctx.close(),b.ctx=null,s());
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
}catch(g){

}b.noAudio||b._setupCodecs();
return b
},_setupCodecs:function(){
var b=this||c,d=null;
try{
d="undefined"!==typeof Audio?new Audio:null
}catch(e){
return b
}if(!d||"function"!==typeof d.canPlayType)return b;
var g=d.canPlayType("audio/mpeg;
").replace(/^no$/,""),m=b._navigator&&b._navigator.userAgent.match(/OPR\/([0-6].)/g),m=m&&33>parseInt(m[0].split("/")[1],10);
b._codecs={
mp3:!(m||!g&&!d.canPlayType("audio/mp3;
").replace(/^no$/,
"")),mpeg:!!g,opus:!!d.canPlayType('audio/ogg;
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
var g=function(){
var c=b.ctx.createBufferSource();
c.buffer=b._scratchBuffer;
c.connect(b.ctx.destination);
"undefined"===typeof c.start?c.noteOn(0):c.start(0);
c.onended=function(){
c.disconnect(0);

b._mobileEnabled=!0;
b.mobileAutoEnable=!1;
document.removeEventListener("touchend",g,!0)
}
};
document.addEventListener("touchend",g,!0);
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
c.ctx||s();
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
var p,r;
if(this._format&&this._format[d])p=this._format[d];
else{
r=this._src[d];
if("string"!==typeof r){
this._emit("loaderror",null,"Non-string found in selected audio sources - ignoring.");
continue
}(p=/^data:audio\/([^;
,]+);
/i.exec(r))||(p=/\.([^.]+)$/.exec(r.split("?",1)[0]));
p&&(p=p[1].toLowerCase())
}if(c.codecs(p)){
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
var s=this,y=s._src;
if(g[y])s._duration=g[y].duration,q(s);
else if(/^data:[^;
]+;
base64,/.test(y)){
b=atob(y.split(",")[1]);
d=new Uint8Array(b.length);
for(p=0;
p<b.length;
++p)d[p]=b.charCodeAt(p);
m(d.buffer,s)
}else{
var A=new XMLHttpRequest;
A.open("GET",y,!0);
A.responseType="arraybuffer";
A.onload=function(){
var b=(A.status+"")[0];
"0"!==b&&"2"!==b&&"3"!==b?s._emit("loaderror",null,"Failed loading audio file with status: "+
A.status+"."):m(A.response,s)
};
A.onerror=function(){
s._webAudio&&(s._html5=!0,s._webAudio=!1,s._sounds=[],delete g[y],s.load())
};
try{
A.send()
}catch(C){
A.onerror()
}
}
}return this
}this._emit("loaderror",null,"No codec support for selected audio sources.")
}
},play:function(b,d){
var e=this,g=null;
if("number"===typeof b)g=b,b=null;
else{
if("string"===typeof b&&"loaded"===e._state&&!e._sprite[b])return null;
if("undefined"===typeof b){
b="__default";
for(var m=0,s=0;
s<e._sounds.length;
s++)e._sounds[s]._paused&&
!e._sounds[s]._ended&&(m++,g=e._sounds[s]._id);
1===m?b=null:g=null
}
}var q=g?e._soundById(g):e._inactiveSound();
if(!q)return null;
g&&!b&&(b=q._sprite||"__default");
if("loaded"!==e._state&&!e._sprite[b])return e._queue.push({
event:"play",action:function(){
e.play(e._soundById(q._id)?q._id:void 0)
}
}),q._id;
if(g&&!q._paused)return d||setTimeout(function(){
e._emit("play",q._id)
},0),q._id;
e._webAudio&&c._autoResume();
var C=Math.max(0,0<q._seek?q._seek:e._sprite[b][0]/1E3),F=Math.max(0,(e._sprite[b][0]+e._sprite[b][1])/
1E3-C),B=1E3*F/Math.abs(q._rate);
q._paused=!1;
q._ended=!1;
q._sprite=b;
q._seek=C;
q._start=e._sprite[b][0]/1E3;
q._stop=(e._sprite[b][0]+e._sprite[b][1])/1E3;
q._loop=!(!q._loop&&!e._sprite[b][2]);
var D=q._node;
if(e._webAudio)g=function(){
e._refreshBuffer(q);
D.gain.setValueAtTime(q._muted||e._muted?0:q._volume,c.ctx.currentTime);
q._playStart=c.ctx.currentTime;
"undefined"===typeof D.bufferSource.start?q._loop?D.bufferSource.noteGrainOn(0,C,86400):D.bufferSource.noteGrainOn(0,C,F):q._loop?D.bufferSource.start(0,
C,86400):D.bufferSource.start(0,C,F);
Infinity!==B&&(e._endTimers[q._id]=setTimeout(e._ended.bind(e,q),B));
d||setTimeout(function(){
e._emit("play",q._id)
},0)
},m="running"===c.state,"loaded"===e._state&&m?g():(e.once(m?"load":"resume",g,m?q._id:null),e._clearTimer(q._id));
else{
var Z=function(){
D.currentTime=C;
D.muted=q._muted||e._muted||c._muted||D.muted;
D.volume=q._volume*c.volume();
D.playbackRate=q._rate;
setTimeout(function(){
D.play();
Infinity!==B&&(e._endTimers[q._id]=setTimeout(e._ended.bind(e,
q),B));
d||e._emit("play",q._id)
},0)
},g="loaded"===e._state&&(window&&window.ejecta||!D.readyState&&c._navigator.isCocoonJS);
if(4===D.readyState||g)Z();
else{
var da=function(){
Z();
D.removeEventListener(c._canPlayEvent,da,!1)
};
D.addEventListener(c._canPlayEvent,da,!1);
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
for(var e=d._getSoundIds(b),g=0;
g<e.length;
g++){
d._clearTimer(e[g]);
var m=d._soundById(e[g]);

if(m&&!m._paused&&(m._seek=d.seek(e[g]),m._rateSeek=0,m._paused=!0,d._stopFade(e[g]),m._node))if(d._webAudio){
if(!m._node.bufferSource)break;
"undefined"===typeof m._node.bufferSource.stop?m._node.bufferSource.noteOff(0):m._node.bufferSource.stop(0);
d._cleanBuffer(m._node)
}else(!isNaN(m._node.duration)||Infinity===m._node.duration)&&m._node.pause();
c||d._emit("pause",m?m._id:null)
}return d
},stop:function(b,c){
var d=this;
if("loaded"!==d._state)return d._queue.push({
event:"stop",action:function(){
d.stop(b)
}
}),
d;
for(var e=d._getSoundIds(b),g=0;
g<e.length;
g++){
d._clearTimer(e[g]);
var m=d._soundById(e[g]);
if(m&&(m._seek=m._start||0,m._rateSeek=0,m._paused=!0,m._ended=!0,d._stopFade(e[g]),m._node))if(d._webAudio){
if(!m._node.bufferSource){
c||d._emit("stop",m._id);
break
}"undefined"===typeof m._node.bufferSource.stop?m._node.bufferSource.noteOff(0):m._node.bufferSource.stop(0);
d._cleanBuffer(m._node)
}else if(!isNaN(m._node.duration)||Infinity===m._node.duration)m._node.currentTime=m._start||0,m._node.pause();

m&&!c&&d._emit("stop",m._id)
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
for(var g=e._getSoundIds(d),m=0;
m<g.length;
m++){
var s=e._soundById(g[m]);
s&&(s._muted=b,e._webAudio&&s._node?s._node.gain.setValueAtTime(b?0:s._volume,c.ctx.currentTime):s._node&&(s._node.muted=c._muted?!0:b),e._emit("mute",s._id))
}return e
},volume:function(){
var b=
this,d=arguments,e,g;
if(0===d.length)return b._volume;
1===d.length||2===d.length&&"undefined"===typeof d[1]?0<=b._getSoundIds().indexOf(d[0])?g=parseInt(d[0],10):e=parseFloat(d[0]):2<=d.length&&(e=parseFloat(d[0]),g=parseInt(d[1],10));
var m;
if("undefined"!==typeof e&&0<=e&&1>=e){
if("loaded"!==b._state)return b._queue.push({
event:"volume",action:function(){
b.volume.apply(b,d)
}
}),b;
"undefined"===typeof g&&(b._volume=e);
g=b._getSoundIds(g);
for(var s=0;
s<g.length;
s++)if(m=b._soundById(g[s]))m._volume=
e,d[2]||b._stopFade(g[s]),b._webAudio&&m._node&&!m._muted?m._node.gain.setValueAtTime(e,c.ctx.currentTime):m._node&&!m._muted&&(m._node.volume=e*c.volume()),b._emit("volume",m._id)
}else return(m=g?b._soundById(g):b._sounds[0])?m._volume:0;
return b
},fade:function(b,d,e,g){
var m=this,s=Math.abs(b-d),q=b>d?"out":"in",C=s/0.01,s=0<C?e/C:e;
4>s&&(C=Math.ceil(C/(4/s)),s=4);
if("loaded"!==m._state)return m._queue.push({
event:"fade",action:function(){
m.fade(b,d,e,g)
}
}),m;
m.volume(b,g);
for(var F=m._getSoundIds(g),
B=0;
B<F.length;
B++){
var D=m._soundById(F[B]);
if(D){
g||m._stopFade(F[B]);
if(m._webAudio&&!D._muted){
var Z=c.ctx.currentTime,da=Z+e/1E3;
D._volume=b;
D._node.gain.setValueAtTime(b,Z);
D._node.gain.linearRampToValueAtTime(d,da)
}var G=b;
D._interval=setInterval(function(b,c){
0<C&&(G+="in"===q?0.01:-0.01);
G=Math.max(0,G);
G=Math.min(1,G);
G=Math.round(100*G)/100;
m._webAudio?("undefined"===typeof g&&(m._volume=G),c._volume=G):m.volume(G,b,!0);
G===d&&(clearInterval(c._interval),c._interval=null,m.volume(G,b),
m._emit("fade",b))
}.bind(m,F[B],D),s)
}
}return m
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
var b=this,d=arguments,e,g;
0===d.length?g=b._sounds[0]._id:1===d.length?0<=b._getSoundIds().indexOf(d[0])?g=parseInt(d[0],10):e=parseFloat(d[0]):2===d.length&&(e=parseFloat(d[0]),g=parseInt(d[1],10));
var m;
if("number"===typeof e){
if("loaded"!==
b._state)return b._queue.push({
event:"rate",action:function(){
b.rate.apply(b,d)
}
}),b;
"undefined"===typeof g&&(b._rate=e);
g=b._getSoundIds(g);
for(var s=0;
s<g.length;
s++)if(m=b._soundById(g[s])){
m._rateSeek=b.seek(g[s]);
m._playStart=b._webAudio?c.ctx.currentTime:m._playStart;
m._rate=e;
b._webAudio&&m._node&&m._node.bufferSource?m._node.bufferSource.playbackRate.value=e:m._node&&(m._node.playbackRate=e);
var q=b.seek(g[s]),q=1E3*((b._sprite[m._sprite][0]+b._sprite[m._sprite][1])/1E3-q)/Math.abs(m._rate);

if(b._endTimers[g[s]]||!m._paused)b._clearTimer(g[s]),b._endTimers[g[s]]=setTimeout(b._ended.bind(b,m),q);
b._emit("rate",m._id)
}
}else return(m=b._soundById(g))?m._rate:b._rate;
return b
},seek:function(){
var b=this,d=arguments,e,g;
0===d.length?g=b._sounds[0]._id:1===d.length?0<=b._getSoundIds().indexOf(d[0])?g=parseInt(d[0],10):(g=b._sounds[0]._id,e=parseFloat(d[0])):2===d.length&&(e=parseFloat(d[0]),g=parseInt(d[1],10));
if("undefined"===typeof g)return b;
if("loaded"!==b._state)return b._queue.push({
event:"seek",
action:function(){
b.seek.apply(b,d)
}
}),b;
var m=b._soundById(g);
if(m)if("number"===typeof e&&0<=e){
var s=b.playing(g);
s&&b.pause(g,!0);
m._seek=e;
m._ended=!1;
b._clearTimer(g);
s&&b.play(g,!0);
!b._webAudio&&m._node&&(m._node.currentTime=e);
b._emit("seek",g)
}else return b._webAudio?(e=b.playing(g)?c.ctx.currentTime-m._playStart:0,m._seek+((m._rateSeek?m._rateSeek-m._seek:0)+e*Math.abs(m._rate))):m._node.currentTime;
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
}g&&b&&delete g[this._src];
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
b],g=0;
if(c)for(g=0;
g<e.length;
g++){
if(c===e[g].fn&&d===e[g].id){
e.splice(g,1);
break
}
}else if(b)this["_on"+b]=[];
else{
b=Object.keys(this);
for(g=0;
g<b.length;
g++)0===b[g].indexOf("_on")&&Array.isArray(this[b[g]])&&(this[b[g]]=[])
}return this
},once:function(b,c,d){
this.on(b,c,d,1);
return this
},_emit:function(b,c,d){
for(var e=this["_on"+b],g=e.length-1;
0<=g;
g--)if(!e[g].id||e[g].id===c||"load"===b)setTimeout(function(b){
b.call(this,c,d)
}.bind(this,e[g].fn),0),e[g].once&&this.off(b,e[g].fn,e[g].id);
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
b._node.bufferSource.buffer=g[this._src];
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
var g={

},m=function(b,d){
c.ctx.decodeAudioData(b,function(b){
b&&0<d._sounds.length&&(g[d._src]=b,q(d,b))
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
},s=function(){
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
HowlerGlobal.prototype.orientation=function(b,c,d,e,j,n){
if(!this.ctx||!this.ctx.listener)return this;
var p=this._orientation;
c="number"!==typeof c?p[1]:c;
d="number"!==typeof d?p[2]:d;
e="number"!==typeof e?p[3]:e;
j="number"!==typeof j?p[4]:j;
n="number"!==typeof n?p[5]:n;
if("number"===typeof b)this._orientation=[b,c,d,e,j,n],this.ctx.listener.setOrientation(b,c,d,e,j,n);
else return p;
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
var s="undefined"===typeof Howler.ctx.createStereoPanner?"spatial":"stereo";
if("undefined"===typeof c)if("number"===typeof b)d._stereo=b,d._pos=[b,0,0];
else return d._stereo;
for(var j=d._getSoundIds(c),n=0;
n<j.length;
n++){
var p=d._soundById(j[n]);
if(p)if("number"===typeof b)p._stereo=b,p._pos=[b,0,0],p._node&&(p._pannerAttr.panningModel="equalpower",(!p._panner||!p._panner.pan)&&e(p,s),"spatial"===s?p._panner.setPosition(b,0,0):p._panner.pan.value=b),d._emit("stereo",p._id);
else return p._stereo
}return d
};

Howl.prototype.pos=function(b,c,d,s){
var j=this;
if(!j._webAudio)return j;
if("loaded"!==j._state)return j._queue.push({
event:"pos",action:function(){
j.pos(b,c,d,s)
}
}),j;
c="number"!==typeof c?0:c;
d="number"!==typeof d?-0.5:d;
if("undefined"===typeof s)if("number"===typeof b)j._pos=[b,c,d];
else return j._pos;
for(var n=j._getSoundIds(s),p=0;
p<n.length;
p++){
var r=j._soundById(n[p]);
if(r)if("number"===typeof b)r._pos=[b,c,d],r._node&&((!r._panner||r._panner.pan)&&e(r,"spatial"),r._panner.setPosition(b,c,
d)),j._emit("pos",r._id);
else return r._pos
}return j
};
Howl.prototype.orientation=function(b,c,d,s){
var j=this;
if(!j._webAudio)return j;
if("loaded"!==j._state)return j._queue.push({
event:"orientation",action:function(){
j.orientation(b,c,d,s)
}
}),j;
c="number"!==typeof c?j._orientation[1]:c;
d="number"!==typeof d?j._orientation[2]:d;
if("undefined"===typeof s)if("number"===typeof b)j._orientation=[b,c,d];
else return j._orientation;
for(var n=j._getSoundIds(s),p=0;
p<n.length;
p++){
var r=j._soundById(n[p]);

if(r)if("number"===typeof b)r._orientation=[b,c,d],r._node&&(r._panner||(r._pos||(r._pos=j._pos||[0,0,-0.5]),e(r,"spatial")),r._panner.setOrientation(b,c,d)),j._emit("orientation",r._id);
else return r._orientation
}return j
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
for(var s=0;
s<d.length;
s++)if(b=this._soundById(d[s])){
var j=b._pannerAttr,j={
coneInnerAngle:"undefined"!==typeof c.coneInnerAngle?c.coneInnerAngle:j.coneInnerAngle,coneOuterAngle:"undefined"!==typeof c.coneOuterAngle?c.coneOuterAngle:j.coneOuterAngle,
coneOuterGain:"undefined"!==typeof c.coneOuterGain?c.coneOuterGain:j.coneOuterGain,distanceModel:"undefined"!==typeof c.distanceModel?c.distanceModel:j.distanceModel,maxDistance:"undefined"!==typeof c.maxDistance?c.maxDistance:j.maxDistance,panningModel:"undefined"!==typeof c.panningModel?c.panningModel:j.panningModel,refDistance:"undefined"!==typeof c.refDistance?c.refDistance:j.refDistance,rolloffFactor:"undefined"!==typeof c.rolloffFactor?c.rolloffFactor:j.rolloffFactor
},n=b._panner;
n?(n.coneInnerAngle=
j.coneInnerAngle,n.coneOuterAngle=j.coneOuterAngle,n.coneOuterGain=j.coneOuterGain,n.distanceModel=j.distanceModel,n.maxDistance=j.maxDistance,n.panningModel=j.panningModel,n.refDistance=j.refDistance,n.rolloffFactor=j.rolloffFactor):(b._pos||(b._pos=this._pos||[0,0,-0.5]),e(b,"spatial"))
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

},g=function(){
return d.apply(this instanceof e&&b?
this:b,c.concat(Array.prototype.slice.call(arguments)))
};
e.prototype=this.prototype;
g.prototype=new e;
return g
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
},getImagePixels:function(b,c,d,e,g){
var m=ig.$new("canvas");
m.width=b.width;
m.height=b.height;
var q=m.getContext("2d");
ig.System.SCALE.CRISP(m,q);
var A=ig.getVendorAttribute(q,"backingStorePixelRatio")||1;
ig.normalizeVendorAttribute(q,"getImageDataHD");
var C=b.width/A,F=b.height/A;
m.width=Math.ceil(C);
m.height=Math.ceil(F);
q.drawImage(b,0,0,C,F);
return 1===A?q.getImageData(c,d,e,g):q.getImageDataHD(c,d,e,g)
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
for(var d=ig._loadQueue[c],e=!0,g=0;
g<d.requires.length;
g++){
var m=d.requires[g];
ig.modules[m]?ig.modules[m].loaded||(e=!1):(e=!1,ig._loadScript(m,d.name))
}e&&d.body&&(ig._loadQueue.splice(c,1),d.loaded=!0,d.body(),b=!0,c--)
}if(b)ig._execModules();
else if(!ig.baked&&0==ig._waitForOnload&&0!=ig._loadQueue.length){
b=[];
for(c=0;
c<ig._loadQueue.length;
c++){
e=[];
m=ig._loadQueue[c].requires;
for(g=0;
g<m.length;
g++)d=ig.modules[m[g]],(!d||!d.loaded)&&e.push(m[g]);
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
b.ig.setAnimation=function(e,g){
var m=c++;
d[m]=!0;
var p=function(){
d[m]&&(b.requestAnimationFrame(p,g),e())
};
b.requestAnimationFrame(p,g);
return m
};
b.ig.clearAnimation=function(b){
delete d[b]
}
}else b.ig.setAnimation=function(c){
return b.setInterval(c,1E3/60)
},b.ig.clearAnimation=function(c){
b.clearInterval(c)
};
var e=!1,g=/xyz/.test(function(){
xyz
})?/\bparent\b/:/.*/,m=0;
b.ig.Class=function(){

};
var q=function(b){
var c=this.prototype,d={

},e;
for(e in b)"function"==
typeof b[e]&&"function"==typeof c[e]&&g.test(b[e])?(d[e]=c[e],c[e]=function(b,c){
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
if(!e){
if(this.staticInstantiate){
var b=this.staticInstantiate.apply(this,arguments);
if(b)return b
}for(var c in this)"object"==typeof this[c]&&(this[c]=ig.copy(this[c]));
this.init&&this.init.apply(this,arguments)
}return this
}var n=this.prototype;
e=!0;

var p=new this;
e=!1;
for(var r in c)p[r]="function"==typeof c[r]&&"function"==typeof n[r]&&g.test(c[r])?function(b,c){
return function(){
var d=this.parent;
this.parent=n[b];
var e=c.apply(this,arguments);
this.parent=d;
return e
}
}(r,c[r]):c[r];
d.prototype=p;
d.prototype.constructor=d;
d.extend=b.ig.Class.extend;
d.inject=q;
d.classId=p.classId=++m;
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
this.height),d=this.width*b,e=this.height*b,g=ig.$new("canvas");
g.width=d;
g.height=e;
for(var m=g.getContext("2d"),q=m.getImageData(0,0,d,e),s=0;
s<e;
s++)for(var j=0;
j<d;
j++){
var n=4*(Math.floor(s/b)*this.width+Math.floor(j/b)),p=4*(s*d+j);
q.data[p]=c.data[n];
q.data[p+1]=c.data[n+1];
q.data[p+2]=c.data[n+2];
q.data[p+3]=c.data[n+3]
}m.putImageData(q,0,0);
this.data=g
},draw:function(b,c,d,e,g,m){
if(this.loaded){
var q=ig.system.scale;
g=(g?g:this.width)*q;
m=(m?m:this.height)*q;
ig.system.context.drawImage(this.data,
d?d*q:0,e?e*q:0,g,m,ig.system.getDrawPos(b),ig.system.getDrawPos(c),g,m);
ig.Image.drawCount++
}
},drawTile:function(b,c,d,e,g,m,q){
g=g?g:e;
if(this.loaded&&!(e>this.width||g>this.height)){
var s=ig.system.scale,j=Math.floor(e*s),n=Math.floor(g*s),p=m?-1:1,r=q?-1:1;
if(m||q)ig.system.context.save(),ig.system.context.scale(p,r);
ig.system.context.drawImage(this.data,Math.floor(d*e)%this.width*s,Math.floor(d*e/this.width)*g*s,j,n,ig.system.getDrawPos(b)*p-(m?j:0),ig.system.getDrawPos(c)*r-(q?n:0),j,n);
(m||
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
for(var g=this.height+this.lineSpacing,m=0;
m<b.length;
m++)this.draw(b[m],c,d+m*g,e)
}else{
if(e==ig.Font.ALIGN.RIGHT||e==ig.Font.ALIGN.CENTER)m=this._widthForLine(b),c-=e==ig.Font.ALIGN.CENTER?m/2:m;
1!==this.alpha&&(ig.system.context.globalAlpha=this.alpha);
for(m=0;
m<b.length;
m++)e=b.charCodeAt(m),
c+=this._drawChar(e-this.firstChar,c,d);
1!==this.alpha&&(ig.system.context.globalAlpha=1);
ig.Image.drawCount+=b.length
}
},_drawChar:function(b,c,d){
if(!this.loaded||0>b||b>=this.indices.length)return 0;
var e=ig.system.scale,g=this.widthMap[b]*e,m=(this.height-2)*e;
ig.system.context.drawImage(this.data,this.indices[b]*e,0,g,m,ig.system.getDrawPos(c),ig.system.getDrawPos(d),g,m);
return this.widthMap[b]+this.letterSpacing
},_loadMetrics:function(b){
this.height=b.height-1;
this.widthMap=[];
this.indices=
[];
for(var c=ig.getImagePixels(b,0,b.height-1,b.width,1),d=0,e=0,g=0;
g<b.width;
g++){
var m=4*g+3;
127<c.data[m]?e++:128>c.data[m]&&e&&(this.widthMap.push(e),this.indices.push(g-e),d++,e=0)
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
var g=new Audio(e);
g.load();
this.clips[b].push(g)
}return this.clips[b][0]
}var m=new Audio(e);
d&&(m.addEventListener("canplaythrough",function s(c){
m.removeEventListener("canplaythrough",s,!1);
d(b,!0,c)
},!1),m.addEventListener("error",function(c){
d(b,!1,c)
},!1));
m.preload="auto";
m.load();
this.clips[b]=[m];
if(c)for(c=1;
c<ig.Sound.channels;
c++)g=new Audio(e),g.load(),this.clips[b].push(g);
return m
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
fps:30,width:320,height:240,realWidth:320,realHeight:240,scale:1,tick:0,animationId:0,newGameClass:null,running:!1,delegate:null,clock:null,canvas:null,context:null,init:function(b,c,d,e,g){
this.fps=c;
this.clock=new ig.Timer;
this.canvas=ig.$(b);
this.resize(d,e,g);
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
ig.main=function(b,c,d,e,g,m,q){
ig.system=new ig.System(b,d,e,g,m||1);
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
var g=0;
d==b&&Math.abs(d.vel.y-c.vel.y)<d.minBounceVelocity&&(d.standing=!0,g=c.vel.x*ig.system.tick);
b=ig.game.collisionMap.trace(d.pos.x,d.pos.y,g,d==b?-e:e,d.size.x,d.size.y);
d.pos.y=b.pos.y;
d.pos.x=b.pos.x
}else ig.game.gravity&&(c.standing||0<b.vel.y)?(d=ig.game.collisionMap.trace(b.pos.x,b.pos.y,0,-(b.pos.y+b.size.y-c.pos.y),b.size.x,b.size.y),b.pos.y=d.pos.y,0<b.bounciness&&
b.vel.y>b.minBounceVelocity?b.vel.y*=-b.bounciness:(b.standing=!0,b.vel.y=0)):(d=(b.vel.y-c.vel.y)/2,b.vel.y=-d,c.vel.y=d,g=c.vel.x*ig.system.tick,d=ig.game.collisionMap.trace(b.pos.x,b.pos.y,g,-e/2,b.size.x,b.size.y),b.pos.y=d.pos.y,b=ig.game.collisionMap.trace(c.pos.x,c.pos.y,0,e/2,c.size.x,c.size.y),c.pos.y=b.pos.y)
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
lastSlope:1,tiledef:null,init:function(b,c,g){
this.parent(b,c);
this.tiledef=g||ig.CollisionMap.defaultTileDef;
for(var m in this.tiledef)m|0>this.lastSlope&&(this.lastSlope=m|0)
},trace:function(b,c,g,m,q,s){
var j={
collision:{
x:!1,y:!1,slope:!1
},pos:{
x:b,y:c
},tile:{
x:0,y:0
}
},n=Math.ceil(Math.max(Math.abs(g),Math.abs(m))/this.tilesize);
if(1<n)for(var p=g/n,r=m/n,u=0;
u<n&&(p||r)&&!(this._traceStep(j,
b,c,p,r,q,s,g,m,u),b=j.pos.x,c=j.pos.y,j.collision.x&&(g=p=0),j.collision.y&&(m=r=0),j.collision.slope);
u++);
else this._traceStep(j,b,c,g,m,q,s,g,m,0);
return j
},_traceStep:function(b,c,g,m,q,s,j,n,p,r){
b.pos.x+=m;
b.pos.y+=q;
var u=0;
if(m){
var y=0<m?s:0,A=0>m?this.tilesize:0,u=Math.max(Math.floor(g/this.tilesize),0),C=Math.min(Math.ceil((g+j)/this.tilesize),this.height);
m=Math.floor((b.pos.x+y)/this.tilesize);
var F=Math.floor((c+y)/this.tilesize);
if(0<r||m==F||0>F||F>=this.width)F=-1;
if(0<=m&&m<this.width)for(var B=
u;
B<C&&!(-1!=F&&(u=this.data[B][F],1<u&&u<=this.lastSlope&&this._checkTileDef(b,u,c,g,n,p,s,j,F,B)));
B++)if(u=this.data[B][m],1==u||u>this.lastSlope||1<u&&this._checkTileDef(b,u,c,g,n,p,s,j,m,B)){
if(1<u&&u<=this.lastSlope&&b.collision.slope)break;
b.collision.x=!0;
b.tile.x=u;
c=b.pos.x=m*this.tilesize-y+A;
n=0;
break
}
}if(q){
y=0<q?j:0;
q=0>q?this.tilesize:0;
u=Math.max(Math.floor(b.pos.x/this.tilesize),0);
A=Math.min(Math.ceil((b.pos.x+s)/this.tilesize),this.width);
B=Math.floor((b.pos.y+y)/this.tilesize);

C=Math.floor((g+y)/this.tilesize);
if(0<r||B==C||0>C||C>=this.height)C=-1;
if(0<=B&&B<this.height)for(m=u;
m<A&&!(-1!=C&&(u=this.data[C][m],1<u&&u<=this.lastSlope&&this._checkTileDef(b,u,c,g,n,p,s,j,m,C)));
m++)if(u=this.data[B][m],1==u||u>this.lastSlope||1<u&&this._checkTileDef(b,u,c,g,n,p,s,j,m,B)){
if(1<u&&u<=this.lastSlope&&b.collision.slope)break;
b.collision.y=!0;
b.tile.y=u;
b.pos.y=B*this.tilesize-y+q;
break
}
}
},_checkTileDef:function(b,c,g,m,q,s,j,n,p,r){
var u=this.tiledef[c];
if(!u)return!1;
c=(u[2]-
u[0])*this.tilesize;
var y=(u[3]-u[1])*this.tilesize,A=u[4];
j=g+q+(0>y?j:0)-(p+u[0])*this.tilesize;
n=m+s+(0<c?n:0)-(r+u[1])*this.tilesize;
if(0<c*n-y*j){
if(0>q*-y+s*c)return A;
p=Math.sqrt(c*c+y*y);
r=y/p;
p=-c/p;
var C=j*r+n*p,u=r*C,C=p*C;
if(u*u+C*C>=q*q+s*s)return A||0.5>c*(n-s)-y*(j-q);
b.pos.x=g+q-u;
b.pos.y=m+s-C;
b.collision.slope={
x:c,y:y,nx:r,ny:p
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
var b=this.width*this.tilesize*ig.system.scale,c=this.height*this.tilesize*ig.system.scale;
this.chunkSize=Math.min(Math.max(b,c),this.chunkSize);
var d=Math.ceil(b/this.chunkSize),e=Math.ceil(c/this.chunkSize);
this.preRenderedChunks=[];
for(var g=0;
g<e;
g++){
this.preRenderedChunks[g]=[];
for(var m=0;
m<d;
m++)this.preRenderedChunks[g][m]=this.preRenderChunk(m,g,m==d-1?b-m*this.chunkSize:this.chunkSize,g==e-1?
c-g*this.chunkSize:this.chunkSize)
}
},preRenderChunk:function(b,c,d,e){
var g=d/this.tilesize/ig.system.scale+1,m=e/this.tilesize/ig.system.scale+1,q=b*this.chunkSize/ig.system.scale%this.tilesize,s=c*this.chunkSize/ig.system.scale%this.tilesize;
b=Math.floor(b*this.chunkSize/this.tilesize/ig.system.scale);
c=Math.floor(c*this.chunkSize/this.tilesize/ig.system.scale);
var j=ig.$new("canvas");
j.width=d;
j.height=e;
j.retinaResolutionEnabled=!1;
e=j.getContext("2d");
ig.System.scaleMode(j,e);
d=ig.system.context;

ig.system.context=e;
for(e=0;
e<g;
e++)for(var n=0;
n<m;
n++)if(e+b<this.width&&n+c<this.height){
var p=this.data[n+c][e+b];
p&&this.tiles.drawTile(e*this.tilesize-q,n*this.tilesize-s,p-1,this.tilesize)
}ig.system.context=d;
return j
},draw:function(){
this.tiles.loaded&&this.enabled&&(this.preRender?this.drawPreRendered():this.drawTiled())
},drawPreRendered:function(){
this.preRenderedChunks||this.preRenderMapToChunks();
var b=ig.system.getDrawPos(this.scroll.x),c=ig.system.getDrawPos(this.scroll.y);
if(this.repeat)var d=
this.width*this.tilesize*ig.system.scale,b=(b%d+d)%d,d=this.height*this.tilesize*ig.system.scale,c=(c%d+d)%d;
var d=Math.max(Math.floor(b/this.chunkSize),0),e=Math.max(Math.floor(c/this.chunkSize),0),g=Math.ceil((b+ig.system.realWidth)/this.chunkSize),m=Math.ceil((c+ig.system.realHeight)/this.chunkSize),q=this.preRenderedChunks[0].length,s=this.preRenderedChunks.length;
this.repeat||(g=Math.min(g,q),m=Math.min(m,s));
for(var j=0;
e<m;
e++){
for(var n=0,p=d;
p<g;
p++){
var r=this.preRenderedChunks[e%s][p%q],
u=-b+p*this.chunkSize-n,y=-c+e*this.chunkSize-j;
ig.system.context.drawImage(r,u,y);
ig.Image.drawCount++;
this.debugChunks&&(ig.system.context.strokeStyle="#f0f",ig.system.context.strokeRect(u,y,this.chunkSize,this.chunkSize));
this.repeat&&r.width<this.chunkSize&&u+r.width<ig.system.realWidth&&(n+=this.chunkSize-r.width,g++)
}this.repeat&&r.height<this.chunkSize&&y+r.height<ig.system.realHeight&&(j+=this.chunkSize-r.height,m++)
}
},drawTiled:function(){
for(var b=0,c=null,d=(this.scroll.x/this.tilesize).toInt(),
e=(this.scroll.y/this.tilesize).toInt(),g=this.scroll.x%this.tilesize,m=this.scroll.y%this.tilesize,q=-g-this.tilesize,g=ig.system.width+this.tilesize-g,s=ig.system.height+this.tilesize-m,j=-1,m=-m-this.tilesize;
m<s;
j++,m+=this.tilesize){
var n=j+e;
if(n>=this.height||0>n){
if(!this.repeat)continue;
n=(n%this.height+this.height)%this.height
}for(var p=-1,r=q;
r<g;
p++,r+=this.tilesize){
b=p+d;
if(b>=this.width||0>b){
if(!this.repeat)continue;
b=(b%this.width+this.width)%this.width
}if(b=this.data[n][b])(c=this.anims[b-
1])?c.draw(r,m):this.tiles.drawTile(r,m,b-1,this.tilesize)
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

},g=Math.floor(d.pos.y/this.cellSize),m=Math.floor((d.pos.x+d.size.x)/this.cellSize)+1,q=Math.floor((d.pos.y+d.size.y)/this.cellSize)+1,s=Math.floor(d.pos.x/this.cellSize);
s<m;
s++)for(var j=g;
j<q;
j++)if(b[s])if(b[s][j]){
for(var n=b[s][j],p=0;
p<n.length;
p++)d.touches(n[p])&&!e[n[p].id]&&(e[n[p].id]=!0,ig.Entity.checkPair(d,n[p]));
n.push(d)
}else b[s][j]=[d];
else b[s]={

},b[s][j]=[d]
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
var g=b.style.visibility;
c="width:"+c.toFixed(2)+"px;
 height:"+d.toFixed(2)+"px;
 left: "+e.toFixed(2)+"px;
";
this.attr(b,"style",c);
b.style.visibility=g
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
d),c=ig.domHandler.getElementById("#"+d+"-Box"),e=(window.innerWidth-this.adsToResize[d]["box-width"])/2+"px",g=(window.innerHeight-this.adsToResize[d]["box-height"])/2+"px";
b&&ig.domHandler.css(b,{
width:window.innerWidth,height:window.innerHeight
});
c&&ig.domHandler.css(c,{
left:e,top:g
})
}for(d in this.dynamicClickableEntityDivs){
c=Math.min(ig.sizeHandler.scaleRatioMultiplier.x,ig.sizeHandler.scaleRatioMultiplier.y);
b=ig.domHandler.getElementById("#"+d);
if(ig.ua.mobile)var m=this.dynamicClickableEntityDivs[d].entity_pos_x,
q=this.dynamicClickableEntityDivs[d].entity_pos_y,g=this.dynamicClickableEntityDivs[d].width,e=this.dynamicClickableEntityDivs[d].height,s=Math.floor(m*this.scaleRatioMultiplier.x)+"px",q=Math.floor(q*this.scaleRatioMultiplier.y)+"px",g=Math.floor(g*this.scaleRatioMultiplier.x)+"px",c=Math.floor(e*this.scaleRatioMultiplier.y)+"px";
else var e=ig.domHandler.getElementById("#canvas"),e=ig.domHandler.getOffsets(e),s=e.left,j=e.top,m=this.dynamicClickableEntityDivs[d].entity_pos_x,q=this.dynamicClickableEntityDivs[d].entity_pos_y,
g=this.dynamicClickableEntityDivs[d].width,e=this.dynamicClickableEntityDivs[d].height,s=Math.floor(s+m*c)+"px",q=Math.floor(j+q*c)+"px",g=Math.floor(g*c)+"px",c=Math.floor(e*c)+"px";
ig.domHandler.css(b,{
"float":"left",position:"absolute",left:s,top:q,width:g,height:c,"z-index":3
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
var c=ig.domHandler.getElementById("#"+b),d=ig.domHandler.getElementById("#"+b+"-Box"),e=(window.innerWidth-this.adsToResize[b]["box-width"])/2+"px",g=(window.innerHeight-this.adsToResize[b]["box-height"])/2+"px";
c&&ig.domHandler.css(c,{
width:window.innerWidth,
height:window.innerHeight
});
d&&ig.domHandler.css(d,{
left:e,top:g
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
for(var g in b){
this.soundList[g]=g;
c=b[g].path;
b=c+"."+ig.Sound.FORMAT.MP3.ext;
var m=c+"."+ig.Sound.FORMAT.OGG.ext;
ig.ua.mobile?ig.ua.iOS&&
(m=b):(c=navigator.userAgent.toLowerCase(),-1!=c.indexOf("safari")&&-1>=c.indexOf("chrome")&&(m=b));
var q=new XMLHttpRequest;
q.open("GET",m,!0);
q.responseType="arraybuffer";
q.onload=function(){
this.webaudio.context.decodeAudioData(q.response,function(b){
this.webaudio.buffer=b;
this.webaudio.source_loop={

};
this.bgmPlaying?this.play():this.stop()
}.bind(this),function(){
console.log('Error decoding audio "'+m+'".')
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
var e=b[d].path,c=e+"."+ig.Sound.FORMAT.OGG.ext,e=e+"."+ig.Sound.FORMAT.MP3.ext,g=null;
this.codecs[ig.Sound.FORMAT.OGG.ext.toLowerCase()]?g=c:this.codecs[ig.Sound.FORMAT.MP3.ext.toLowerCase()]&&(g=e);
if(g){
ig.ua.mobile?ig.ua.iOS&&(g=e):(b=navigator.userAgent.toLowerCase(),-1!=b.indexOf("safari")&&-1>=b.indexOf("chrome")&&(g=e));
this.audio.addEventListener("error",function(){
this.audio.error&&
4===this.audio.error.code&&(this.isSupported=!1)
},!1);
this.audio.src=g;
this.audio._pos=0;
this.audio.preload="auto";
this.audio.volume=this._volume;
this.inactiveAudio=new Audio;
this.inactiveAudio.src=g;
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
},clickSound:{
path:"media/audio/play/click"
},dartSound:{
path:"media/audio/play/dart"
},scoreSound:{
path:"media/audio/play/ding"
}
},bgm:{
background:{
path:"media/audio/bgm",startOgg:0,endOgg:21.463,startMp3:0,endMp3:21.463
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
var c=e.axes[ig.GAMEPADINPUT.AXIS_LEFT_JOYSTICK_Y],g=e.axes[ig.GAMEPADINPUT.AXIS_RIGHT_JOYSTICK_X],e=e.axes[ig.GAMEPADINPUT.AXIS_RIGHT_JOYSTICK_Y];
this.leftStick.x+=isNaN(b)?0:b;
this.leftStick.y+=isNaN(c)?0:c;
this.rightStick.x+=isNaN(g)?0:g;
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
for(var g=0;
g<b.touches.length;
g++){
var m=b.touches[g];
m&&this.touches.push({
x:(m.clientX-e.left)/c,y:(m.clientY-e.top)/d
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

for(var g=0;
g<b.touches.length;
g++){
var m=b.touches[g];
m&&this.touches.push({
x:(m.clientX-e.left)/c,y:(m.clientY-e.top)/d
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
for(var g=0;
g<b.length;
++g){
for(var m=b[g],q="undefined"!=typeof m.identifier?m.identifier:"undefined"!=typeof m.pointerId?m.pointerId:1,s=(m.clientX-e.left)/c,m=(m.clientY-e.top)/d,j=0;
j<this.touches.length;
++j)this.touches[j].identifier==q&&this.touches.splice(j,1);
this.touches.push({
x:s,y:m,identifier:q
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
if(window.navigator.msPointerEnabled)for(var g=
"undefined"!=typeof b.identifier?b.identifier:"undefined"!=typeof b.pointerId?b.pointerId:1,m=0;
m<this.touches.length;
++m)if(this.touches[m].identifier==g){
var q=(b.clientY-e.top)/d;
this.touches[m].x=(b.clientX-e.left)/c;
this.touches[m].y=q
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
},checkOverlap:function(b,c,d,e,g){
return b.x>c+e||b.x<c||b.y>d+g||b.y<d?!1:!0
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
splashDesktop:new ig.Image("media/graphics/splash/desktop/cover.jpg"),splashMobile:new ig.Image("media/graphics/splash/mobile/cover.jpg"),barFrame:new ig.Image("media/graphics/sprites/loading-frame.png"),barFill:new ig.Image("media/graphics/sprites/loading-fill.png"),init:function(b,c){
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
ig.system.context.font="1px wwbd";
ig.system.context.fillText("wwbd",-100,-100);
ig.system.context.font="1px artbrush";
ig.system.context.fillText("artbrush",-100,-100);
ig.system.context.font="1px earth";
ig.system.context.fillText("earth",-100,-100);
this._drawStatus+=(this.status-this._drawStatus)/5;
ig.system.context.fillStyle="#000";
ig.system.context.fillRect(0,0,ig.system.width,ig.system.height);
var b=ig.system.scale,c,d,e;
ig.ua.mobile?(c=310,d=0.5*ig.system.width-c/2+15,e=50,this.splashMobile.draw(0,
0),this.barFrame.draw(340,450)):(c=310,d=0.5*ig.system.width-c/2-25,e=0,d+=40,this.splashDesktop.draw(0,0),this.barFrame.draw(340,400));
c*=this._drawStatus;
0<c&&this.barFill.draw(d*b,(e+400)*b,0,0,(c-20)*b,17*b)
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

},m={

},q={

},s=0,j=!1,n=!1,p=!1;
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
p=b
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
s=0;
-1==b.tweens.indexOf(this)&&b.tweens.push(this);
n=!0;
j=new ig.Timer;
for(var d in c)this.initEnd(d,c,m);
for(d in m)this.initStart(d,m,b,g),this.initDelta(d,q,b,m)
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
if(!n)return!1;
if(this.delay){
if(j.delta()<this.delay)return;
this.delay=0;
j.reset()
}if(this.paused||this.complete)return!1;
var c=(j.delta()+s)/this.duration,c=1<c?1:c,d=this.easing(c);
for(property in q)this.propUpdate(property,b,g,q,d);
if(1<=c){
if(0==this.loopNum||
!this.loop){
this.complete=!0;
if(this.onComplete)this.onComplete();
p&&p.start();
return!1
}if(this.loop==ig.Tween.Loop.Revert){
for(property in g)this.propSet(property,g,b);
s=0;
j.reset();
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
for(property in m)this.initDelta(property,q,b,m);
s=0;
j.reset();
-1!=this.loopNum&&this.loopNum--
}
}
};
this.pause=function(){
this.paused=!0;
s+=j.delta()
};
this.resume=function(){
this.paused=
!1;
j.reset()
};
this.stop=function(b){
b&&(this.loop=this.complete=this.paused=!1,s+=d,this.update());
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
},setSize:function(){
this._offset.x=this.offset.x;
this._offset.y=this.offset.y;
this._size.x=this.size.x;
this._size.y=this.size.y;
this.setScale(this.scale.x,this.scale.y)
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
this.pos.x+=(d-this.size.x)/2;
this.pos.y+=(e-this.size.y)/2
}
})
});
ig.baked=!0;

ig.module("plugins.textwrapper").defines(function(){
ig.Textwrapper=ig.Class.extend({
textFontSize:14,textFont:"happyhell, Charcoal, wwbd",textLineHeight:14,init:function(b,c){
b&&(this.textLineHeight=this.textFontSize=b);
c&&(this.textFont=c)
},wrapText:function(b,c){
if(!b||""==b||0>=c)return[];
var d=ig.system.context;
d.font=this.textFontSize+"px "+this.textFont;
var e=b.split(" "),g="",m=[];
if(1==e.length)for(var q=0;
q<b.length;
q++){
var s=g+b[q],j=d.measureText(s),j=j.width;
j>c&&0<q?(m.push(g),g=b[q]):
g=s
}else for(q=0;
q<e.length;
q++)s=g+e[q]+" ",j=d.measureText(s),j=j.width,j>c&&0<q?(m.push(g),g=e[q]+" "):g=s;
m.push(g);
return m
},drawTextList:function(b,c,d){
if(b&&b.length&&!(0>=b.length)){
var e=ig.system.context;
e.font=this.textFontSize+"px "+this.textFont;
for(var g=0,m=0;
m<b.length;
m++)e.fillText(b[m],c,d+g),g+=this.textLineHeight+8
}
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
var g=ig.$new("div");
g.id=b;
document.body.appendChild(g);
g=$("#"+g.id);
g.css("float","left");
g.css("position","absolute");
if(ig.ua.mobile){
var m=window.innerHeight/mobileHeight,q=window.innerWidth/
mobileWidth;
g.css("left",this.pos.x*q);
g.css("top",this.pos.y*m);
g.css("width",this.size.x*q);
g.css("height",this.size.y*m)
}else m=w/2-destW/2,q=h/2-destH/2,console.log(m,q),g.css("left",m+this.pos.x*multiplier),g.css("top",q+this.pos.y*multiplier),g.css("width",this.size.x*multiplier),g.css("height",this.size.y*multiplier);
e?g.html("<a target='_blank' href='"+c+"'><img style='width:100%;
height:100%' src='"+d+"'></a>"):g.html("<a href='"+c+"'><img style='width:100%;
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
var g=ig.domHandler.create("div");
ig.domHandler.attr(g,"id",b);
var m=ig.domHandler.create("a");
e?(ig.domHandler.attr(m,"href",c),ig.domHandler.attr(m,"target","_blank")):ig.domHandler.attr(m,"href",c);
c=ig.domHandler.create("img");
ig.domHandler.css(c,{
width:"100%",height:"100%"
});
ig.domHandler.attr(c,"src",d);
d=Math.min(ig.sizeHandler.scaleRatioMultiplier.x,
ig.sizeHandler.scaleRatioMultiplier.y);
if(ig.ua.mobile){
e=Math.floor(this.pos.x*ig.sizeHandler.scaleRatioMultiplier.x)+"px";
var q=Math.floor(this.pos.y*ig.sizeHandler.scaleRatioMultiplier.y)+"px",s=Math.floor(this.size.x*ig.sizeHandler.scaleRatioMultiplier.x)+"px";
d=Math.floor(this.size.y*ig.sizeHandler.scaleRatioMultiplier.y)+"px"
}else e=ig.domHandler.getElementById("#canvas"),e=ig.domHandler.getOffsets(e),q=e.top,e=Math.floor(e.left+this.pos.x*d)+"px",q=Math.floor(q+this.pos.y*d)+"px",s=Math.floor(this.size.x*
d)+"px",d=Math.floor(this.size.y*d)+"px";
ig.domHandler.css(g,{
"float":"left",position:"absolute",left:e,top:q,width:s,height:d,"z-index":3
});
ig.domHandler.addEvent(g,"mousemove",ig.input.mousemove.bind(ig.input),!1);
ig.domHandler.appendChild(m,c);
ig.domHandler.appendChild(g,m);
ig.domHandler.appendToBody(g);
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
type:ig.Entity.TYPE.A,gravityFactor:0,logo:new ig.AnimationSheet("media/graphics/sprites/button-more-games.png",67,47),size:{
x:67,y:47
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

ig.module("game.entities.pointer").requires("impact.entity").defines(function(){
EntityPointer=ig.Entity.extend({
checkAgainst:ig.Entity.TYPE.BOTH,isFirstPressed:!1,isPressed:!1,isReleased:!1,isHovering:!1,hoveringItem:null,objectArray:[],clickedObjectList:[],ignorePause:!0,zIndex:5E3,dartIm:new ig.Image("media/graphics/sprites/dart-player.png"),check:function(b){
this.objectArray.push(b)
},init:function(b,c,d){
this.parent(b,c,d);
this.size.x=this.dartIm.width/5-80;
this.size.y=this.dartIm.height-200;
this.offset.x=
this.dartIm.width-385;
this.offset.y=0.5*this.dartIm.height-53;
this.animSheet=new ig.AnimationSheet(this.dartIm.path,this.size.x+80,this.size.y+200);
this.addAnim("idle",1,[0]);
this.currentAnim=null
},clickObject:function(b){
this.isFirstPressed&&"function"==typeof b.clicked&&(b.clicked(),this.addToClickedObjectList(b));
this.isPressed&&!this.isReleased&&"function"==typeof b.clicking&&b.clicking();
this.isReleased&&"function"==typeof b.released&&(b.released(),this.removeFromClickedObjectList(b))
},refreshPos:function(){
this.pos=
ig.game.io.getClickPos()
},update:function(){
this.parent();
this.refreshPos();
var b=null,c=-1;
for(a=this.objectArray.length-1;
-1<a;
a--)this.objectArray[a].zIndex>c&&(c=this.objectArray[a].zIndex,b=this.objectArray[a]);
if(null!=b)null!=this.hoveringItem?this.hoveringItem!=b&&("function"==typeof this.hoveringItem.leave&&this.hoveringItem.leave(),"function"==typeof b.over&&b.over()):"function"==typeof b.over&&b.over(),this.hoveringItem=b,this.clickObject(b),this.objectArray=[];
else if(null!=this.hoveringItem&&
"function"==typeof this.hoveringItem.leave&&(this.hoveringItem.leave(),this.hoveringItem=null),this.isReleased){
for(b=0;
b<this.clickedObjectList.length;
b++)c=this.clickedObjectList[b],"function"==typeof c.releasedOutside&&c.releasedOutside();
this.clickedObjectList=[]
}this.isFirstPressed=ig.input.pressed("click");
this.isReleased=ig.input.released("click");
this.isPressed=ig.input.state("click")
},addToClickedObjectList:function(b){
this.clickedObjectList.push(b)
},removeFromClickedObjectList:function(b){
for(var c=
[],d=0;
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
var g=ig.$new("div");
g.id=b;
document.body.appendChild(g);
$("#"+g.id).css("float","left");
$("#"+g.id).css("width",this.size.x*multiplier);
$("#"+g.id).css("height",this.size.y*multiplier);
$("#"+g.id).css("position","absolute");
var m=w/2-destW/2,q=h/
2-destH/2;
w==mobileWidth?($("#"+g.id).css("left",this.pos.x),$("#"+g.id).css("top",this.pos.y)):($("#"+g.id).css("left",m+this.pos.x*multiplier),$("#"+g.id).css("top",q+this.pos.y*multiplier));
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

ig.module("game.entities.buttons.btn-yes").requires("impact.entity").defines(function(){
var b=new ig.Timer;
EntityBtnYes=ig.Entity.extend({
type:ig.Entity.TYPE.A,buttonIm:new ig.Image("media/graphics/sprites/button-yes-no.png"),zIndex:3500,init:function(b,d,e){
this.parent(b,d,e);
this.size.x=this.buttonIm.width;
this.size.y=this.buttonIm.height;
this.animSheet=new ig.AnimationSheet(this.buttonIm.path,this.size.x,this.size.y);
this.addAnim("button",1,[0]);
this.currentAnim=this.anims.button
},update:function(){
this.parent()
},
clicking:function(){

},clicked:function(){

},released:function(){
ig.soundHandler.sfxPlayer.play(ig.soundHandler.sfxPlayer.soundList.clickSound);
b.reset();
ig.game.tutorial=!0;
ig.game.timerTutorial=!0;
ig.game.tutorialValue=1;
ig.game.director.loadLevel(4)
},draw:function(){
this.parent();
this.ctx=ig.system.context;
this.ctx.save();
this.ctx.fillStyle="#000000";
this.ctx.font="20px wwbd";
this.ctx.fillText(_STRINGS.Game.Yes,this.pos.x-20+0.5*this.size.x,this.pos.y+8+0.5*this.size.y);
this.ctx.restore()
}
})
});

ig.baked=!0;

ig.module("game.entities.buttons.btn-no").requires("impact.entity").defines(function(){
var b=new ig.Timer;
EntityBtnNo=ig.Entity.extend({
type:ig.Entity.TYPE.A,buttonIm:new ig.Image("media/graphics/sprites/button-yes-no.png"),zIndex:3500,init:function(b,d,e){
this.parent(b,d,e);
this.size.x=this.buttonIm.width;
this.size.y=this.buttonIm.height;
this.animSheet=new ig.AnimationSheet(this.buttonIm.path,this.size.x,this.size.y);
this.addAnim("button",1,[0]);
this.currentAnim=this.anims.button
},update:function(){
this.parent()
},clicking:function(){

},
clicked:function(){

},released:function(){
ig.soundHandler.sfxPlayer.play(ig.soundHandler.sfxPlayer.soundList.clickSound);
b.reset();
ig.game.tutorial=!1;
ig.game.timerTutorial=!1;
ig.game.tutorialValue=0;
ig.game.director.loadLevel(2);
ig.game.showAnim=!0
},draw:function(){
this.parent();
this.ctx=ig.system.context;
this.ctx.save();
this.ctx.fillStyle="#000000";
this.ctx.font="20px wwbd";
this.ctx.fillText(_STRINGS.Game.No,this.pos.x-15+0.5*this.size.x,this.pos.y+8+0.5*this.size.y);
this.ctx.restore()
}
})
});

ig.baked=!0;

ig.module("game.entities.dialog-box").requires("impact.entity","game.entities.buttons.btn-yes","game.entities.buttons.btn-no").defines(function(){
EntityDialogBox=ig.Entity.extend({
tutboxIm:new ig.Image("media/graphics/sprites/tutorial-box.png"),zIndex:3E3,init:function(b,c,d){
this.parent(b,c,d);
this.size.x=this.tutboxIm.width;
this.size.y=this.tutboxIm.height;
this.animSheet=new ig.AnimationSheet(this.tutboxIm.path,this.size.x,this.size.y);
this.addAnim("box",1,[0]);
this.currentAnim=this.anims.box;
ig.game.spawnEntity(EntityBtnYes,
350,350);
ig.game.spawnEntity(EntityBtnNo,515,350)
},update:function(){
this.parent()
},draw:function(){
this.parent();
this.ctx=ig.system.context;
this.ctx.save();
this.ctx.fillStyle="#FFFFFF";
this.ctx.font="20px wwbd";
this.ctx.fillText(_STRINGS.Game.TutTitle,this.pos.x-160+0.5*this.size.x,this.pos.y-40+0.5*this.size.y);
this.ctx.restore()
}
})
});
ig.baked=!0;

ig.module("game.entities.hand").requires("impact.entity").defines(function(){
EntityHand=ig.Entity.extend({
handIm:new ig.Image("media/graphics/sprites/hand.png"),zIndex:3E3,resetTimeDelay:2.4,timeToResetPos:!1,init:function(b,c,d){
this.parent(b,c,d);
this.size.x=this.handIm.width/3;
this.size.y=this.handIm.height;
this.animSheet=new ig.AnimationSheet(this.handIm.path,this.size.x,this.size.y);
this.addAnim("hand",0.7,[2,2,0,0]);
this.tweenPos=this.pos
},update:function(){
this.parent();
this.currentAnim=!1==
this.showHand?null:this.anims.hand;
this.timeToResetPos&&0<this.timeToResetPos.delta()&&(this.timeToResetPos=!1,this.pos.y=300,this.moveHand())
},moveHand:function(){
this.tweenPos.y=200;
this.tween({
pos:{
y:this.tweenPos.y
}
},0.5,{
onComplete:function(){
this.resetPosTimer()
}.bind(this),easing:ig.Tween.Easing.Sinusoidal.EaseInOut,delay:0
}).start()
},resetPosTimer:function(){
this.timeToResetPos||(this.timeToResetPos=new ig.Timer(this.resetTimeDelay))
}
})
});
ig.baked=!0;

ig.module("game.entities.buttons.btnnext").requires("impact.entity").defines(function(){
var b=new ig.Timer;
EntityBtnnext=ig.Entity.extend({
type:ig.Entity.TYPE.A,buttonIm:new ig.Image("media/graphics/sprites/btnnext.png"),zIndex:10005,init:function(b,d,e){
this.parent(b,d,e);
this.size.x=this.buttonIm.width+50;
this.size.y=this.buttonIm.height+50;
this.offset.x=0.5*this.buttonIm.width-50;
this.offset.y=0.5*this.buttonIm.height-50;
this.animSheet=new ig.AnimationSheet(this.buttonIm.path,this.size.x-50,this.size.y-
50);
this.addAnim("button",1,[0])
},update:function(){
this.parent();
ig.game.tutorial?this.currentAnim=this.anims.button:(this.currentAnim=null,this.type=ig.Entity.TYPE.NULL)
},clicking:function(){

},clicked:function(){

},released:function(){
ig.game.tutorialValue+=1;
ig.soundHandler.sfxPlayer.play(ig.soundHandler.sfxPlayer.soundList.clickSound);
b.reset()
}
})
});
ig.baked=!0;

ig.module("game.entities.dart-player").requires("impact.entity").defines(function(){
EntityDartPlayer=ig.Entity.extend({
type:ig.Entity.TYPE.A,dartIm:new ig.Image("media/graphics/sprites/dart-player.png"),zIndex:3E3,showPointText:!1,showTotalPointText:!1,init:function(b,c,d){
this.parent(b,c,d);
this.size.x=this.dartIm.width/5-90;
this.size.y=this.dartIm.height-200;
this.offset.x=this.dartIm.width-385;
this.offset.y=0.5*this.dartIm.height-53;
this.animSheet=new ig.AnimationSheet(this.dartIm.path,this.size.x+
90,this.size.y+200);
this.addAnim("idle",1,[0]);
this.addAnim("throw",0.09,[0,1,2,3,4],!0)
},update:function(){
this.parent();
this.currentAnim=!1==ig.game.pauseClicked?this.anims.throw:null
},draw:function(){
this.parent();
this.ctx=ig.system.context;
0.1>this.textTimer?(this.showPointText=!1,this.textTimer=null):this.textTimer--;
!1==ig.game.pauseClicked&&this.showPointText&&(this.ctx.save(),this.ctx.fillStyle="#ffffff",this.ctx.textAlign="center",this.ctx.font="20px wwbd",this.ctx.globalAlpha=1*(this.textTimer/
100),this.ctx.fillText(ig.game.point,this.pos.x+3,this.pos.y-100+this.textTimer),0==this.ctx.globalAlpha&&(3==ig.game.arrayPos?ig.game.enableThrow=!1:(ig.game.enableThrow=!0,ig.game.point=0)),this.ctx.restore())
}
})
});
ig.baked=!0;

ig.module("game.entities.dart-enemy").requires("impact.entity").defines(function(){
EntityDartEnemy=ig.Entity.extend({
type:ig.Entity.TYPE.A,dartIm:new ig.Image("media/graphics/sprites/dart-opponent.png"),zIndex:3E3,showPointText:!1,showTotalPointText:!1,init:function(b,c,d){
this.parent(b,c,d);
this.size.x=this.dartIm.width/5-100;
this.size.y=this.dartIm.height-200;
this.offset.x=this.dartIm.width-395;
this.offset.y=0.5*this.dartIm.height-50;
this.animSheet=new ig.AnimationSheet(this.dartIm.path,this.size.x+
100,this.size.y+200);
this.addAnim("idle",1,[0]);
this.addAnim("throw",0.09,[0,1,2,3,4],!0);
this.currentAnim=this.anims.throw
},update:function(){
this.parent()
},draw:function(){
this.parent();
this.ctx=ig.system.context;
0.1>this.textTimer?(this.showPointText=!1,this.textTimer=null):this.textTimer--;
!1==ig.game.pauseClicked&&this.showPointText&&(this.ctx.save(),this.ctx.fillStyle="#ffffff",this.ctx.textAlign="center",this.ctx.font="20px wwbd",this.ctx.globalAlpha=1*(this.textTimer/100),this.ctx.fillText(ig.game.pointOpp,
this.pos.x+9,this.pos.y-100+this.textTimer),this.ctx.restore())
}
})
});
ig.baked=!0;

ig.module("game.entities.dart-player-shadow").requires("impact.entity").defines(function(){
EntityDartPlayerShadow=ig.Entity.extend({
type:ig.Entity.TYPE.A,dartIm:new ig.Image("media/graphics/sprites/dart-player-shadow.png"),zIndex:2800,showPointText:!1,showTotalPointText:!1,init:function(b,c,d){
this.parent(b,c,d);
this.size.x=this.dartIm.width;
this.size.y=this.dartIm.height;
this.animSheet=new ig.AnimationSheet(this.dartIm.path,this.size.x,this.size.y);
this.addAnim("idle",0.09,[1,2,3,4,0],!0)
},update:function(){
this.parent();

this.dart=ig.game.getEntitiesByType(EntityDartPlayer)[0];
this.currentAnim=!1==ig.game.pauseClicked?this.anims.idle:null
}
})
});
ig.baked=!0;

ig.module("game.entities.dart-enemy-shadow").requires("impact.entity").defines(function(){
EntityDartEnemyShadow=ig.Entity.extend({
type:ig.Entity.TYPE.A,dartIm:new ig.Image("media/graphics/sprites/dart-enemy-shadow.png"),zIndex:2800,showPointText:!1,showTotalPointText:!1,init:function(b,c,d){
this.parent(b,c,d);
this.size.x=this.dartIm.width;
this.size.y=this.dartIm.height;
this.animSheet=new ig.AnimationSheet(this.dartIm.path,this.size.x,this.size.y);
this.addAnim("idle",0.09,[1,2,3,4,0],!0)
},update:function(){
this.parent();

this.dart=ig.game.getEntitiesByType(EntityDartEnemy)[0];
this.dart.currentAnim===this.dart.anims.throw&&this.dart.currentAnim==this.dart.currentAnim.sequence.length-1&&(this.currentAnim=this.anims.idle)
}
})
});
ig.baked=!0;

ig.module("game.entities.dart-tutorial").requires("impact.entity").defines(function(){
EntityDartTutorial=ig.Entity.extend({
type:ig.Entity.TYPE.A,dartIm:new ig.Image("media/graphics/sprites/dart-player.png"),zIndex:3E3,init:function(b,c,d){
this.parent(b,c,d);
this.size.x=this.dartIm.width/5-100;
this.size.y=this.dartIm.height-200;
this.offset.x=this.dartIm.width-505;
this.offset.y=0.5*this.dartIm.height-50;
this.animSheet=new ig.AnimationSheet(this.dartIm.path,this.size.x+100,this.size.y+200);
this.addAnim("idle",
1,[0]);
this.addAnim("throw",0.1,[5,5,5,5,5,5,0,1,2,3,4,4,4,4,4,5,5,5,5,5,5,5,5,5,5,5,5,5,5]);
this.currentAnim=this.anims.throw
},update:function(){
this.parent();
this.currentAnim=!1==this.showDart?null:this.anims.throw
}
})
});
ig.baked=!0;

ig.module("game.entities.total-score").requires("impact.entity").defines(function(){
EntityTotalScore=ig.Entity.extend({
txtSz:60,scale:{
x:0,y:0
},zIndex:3500,init:function(b,c,d){
this.parent(b,c,d);
ig.game.totalPoint=0
},update:function(){
this.parent();
this.setScale(this.scale.x,this.scale.y)
},tweenIn:function(){
!1==ig.game.pauseClicked&&(this.showTotalPointText=!0);
var b=this.tween({
scale:{
x:0,y:0
}
},0.5,{
onComplete:function(){

}.bind(this),easing:ig.Tween.Easing.Cubic.EaseInOut
}),c=this.tween({
scale:{
x:1,
y:1
}
},0.5,{
onComplete:function(){

}.bind(this),easing:ig.Tween.Easing.Cubic.EaseInOut
});
b.chain(c);
b.start()
},draw:function(){
this.parent();
this.ctx=ig.system.context;
this.scoreBox=ig.game.getEntitiesByType(EntityScoreBoxPlayer)[0];
!1==ig.game.pauseClicked&&this.showTotalPointText&&(this.ctx.save(),this.gradient=this.ctx.createLinearGradient(0,this.pos.y-0.2*this.txtSz*this.scale.x,0,this.pos.y+0.25*this.txtSz*this.scale.x),this.gradient.addColorStop("0","#fff162"),this.gradient.addColorStop("1.0",
"#ffb400"),this.ctx.textAlign="center",this.ctx.textBaseline="middle",this.ctx.font=this.txtSz*this.scale.x+"px wwbd",this.ctx.globalAlpha=0.6,this.ctx.fillStyle="black",this.ctx.fillText(this.scoreBox.arrPointPlayer[0]+this.scoreBox.arrPointPlayer[1]+this.scoreBox.arrPointPlayer[2],this.pos.x+2,this.pos.y-20),ig.game.totalPoint=this.scoreBox.arrPointPlayer[0]+this.scoreBox.arrPointPlayer[1]+this.scoreBox.arrPointPlayer[2],this.ctx.globalAlpha=1,this.ctx.fillStyle=this.gradient,this.ctx.fillText(this.scoreBox.arrPointPlayer[0]+
this.scoreBox.arrPointPlayer[1]+this.scoreBox.arrPointPlayer[2],this.pos.x,this.pos.y-20),this.ctx.textBaseline="bottom",this.ctx.restore())
}
})
});
ig.baked=!0;

ig.module("game.entities.total-score-enemy").requires("impact.entity").defines(function(){
EntityTotalScoreEnemy=ig.Entity.extend({
zIndex:3500,txtSz:60,scale:{
x:0,y:0
},zIndex:4E3,init:function(b,c,d){
this.parent(b,c,d);
ig.game.totalPointOpp=0
},update:function(){
this.parent();
this.setScale(this.scale.x,this.scale.y)
},tweenIn:function(){
ig.game.pauseClicked||(this.showTotalPointText=!0);
var b=this.tween({
scale:{
x:0,y:0
}
},0.5,{
onComplete:function(){

}.bind(this),easing:ig.Tween.Easing.Cubic.EaseInOut
}),
c=this.tween({
scale:{
x:1,y:1
}
},0.5,{
onComplete:function(){

}.bind(this),easing:ig.Tween.Easing.Cubic.EaseInOut
});
b.chain(c);
b.start()
},draw:function(){
this.parent();
this.ctx=ig.system.context;
this.scoreBox=ig.game.getEntitiesByType(EntityScoreBoxEnemy)[0];
!1==ig.game.pauseClicked&&this.showTotalPointText&&(this.ctx.save(),this.gradient=this.ctx.createLinearGradient(0,this.pos.y-0.2*this.txtSz*this.scale.x,0,this.pos.y+0.25*this.txtSz*this.scale.x),this.gradient.addColorStop("0","#fff162"),this.gradient.addColorStop("1.0",
"#ffb400"),this.ctx.textAlign="center",this.ctx.textBaseline="middle",this.ctx.font=this.txtSz*this.scale.x+"px wwbd",this.ctx.globalAlpha=0.6,this.ctx.fillStyle="black",this.ctx.fillText(this.scoreBox.arrPointOpp[0]+this.scoreBox.arrPointOpp[1]+this.scoreBox.arrPointOpp[2],this.pos.x+2,this.pos.y-20),ig.game.totalPointOpp=this.scoreBox.arrPointOpp[0]+this.scoreBox.arrPointOpp[1]+this.scoreBox.arrPointOpp[2],this.ctx.globalAlpha=1,this.ctx.fillStyle=this.gradient,this.ctx.fillText(this.scoreBox.arrPointOpp[0]+
this.scoreBox.arrPointOpp[1]+this.scoreBox.arrPointOpp[2],this.pos.x,this.pos.y-20),this.ctx.textBaseline="bottom",this.ctx.restore())
}
})
});
ig.baked=!0;

ig.module("game.entities.game-pause").requires("impact.entity").defines(function(){
EntityGamePause=ig.Entity.extend({
bgIm:new ig.Image("media/graphics/sprites/bg.png"),init:function(b,c,d){
this.parent(b,c,d);
ig.game.spawnEntity(EntityButtonHome,440,200);
ig.game.spawnEntity(EntityButtonRestart,440,270);
ig.game.spawnEntity(EntityButtonContinue,440,340)
},update:function(){
this.parent()
},draw:function(){
this.parent();
this.ctx=ig.system.context;
this.ctx.save();
ig.game.pauseClicked&&(this.ctx.fillStyle=
"#000000",this.ctx.textAlign="center",this.ctx.font="100px artbrush",this.ctx.fillText(_STRINGS.Game.Paused,500+0.5*this.size.x,140+0.5*this.size.y),this.ctx.fillStyle="#FFFFFF",this.ctx.fillText(_STRINGS.Game.Paused,500+0.5*this.size.x,130+0.5*this.size.y));
this.ctx.restore()
}
})
});
ig.baked=!0;

ig.module("game.entities.buttons.button-home").requires("impact.entity").defines(function(){
var b=new ig.Timer;
EntityButtonHome=ig.Entity.extend({
type:ig.Entity.TYPE.A,buttonIm:new ig.Image("media/graphics/sprites/button.png"),zIndex:6E3,init:function(b,d,e){
this.parent(b,d,e);
this.size.x=this.buttonIm.width;
this.size.y=this.buttonIm.height;
this.animSheet=new ig.AnimationSheet(this.buttonIm.path,this.size.x,this.size.y);
this.addAnim("button",1,[0]);
this.currentAnim=this.anims.button
},update:function(){
this.parent();

ig.game.sortEntitiesDeferred();
!0==ig.game.pauseClicked||!0==ig.game.gameover?(this.currentAnim=this.anims.button,this.type=ig.Entity.TYPE.A):(this.currentAnim=null,this.type=ig.Entity.TYPE.NULL)
},clicking:function(){

},clicked:function(){
console.log("home")
},released:function(){
ig.game.pauseClicked=!1;
ig.game.director.loadLevel(1);
ig.game.scorePlayer=501;
ig.game.scoreEnemy=501;
ig.game.gameRound=0;
ig.game.gameRoundOpp=-1;
ig.game.arrayPos=0;
ig.game.arrayPosOpp=0;
ig.game.gameover=!1;
ig.game.tutorial=
!1;
ig.soundHandler.sfxPlayer.play(ig.soundHandler.sfxPlayer.soundList.clickSound);
b.reset()
},draw:function(){
this.parent();
this.ctx=ig.system.context;
this.ctx.save();
if(ig.game.pauseClicked||ig.game.gameover)this.ctx.fillStyle="#FFFFFF",this.ctx.textAlign="center",this.ctx.font="25px wwbd",this.ctx.fillText(_STRINGS.Game.Home,this.pos.x+0.5*this.size.x,this.pos.y+8+0.5*this.size.y);
this.ctx.restore()
}
})
});
ig.baked=!0;

ig.module("game.entities.buttons.button-restart").requires("impact.entity").defines(function(){
var b=new ig.Timer;
EntityButtonRestart=ig.Entity.extend({
type:ig.Entity.TYPE.A,buttonIm:new ig.Image("media/graphics/sprites/button.png"),zIndex:6E3,init:function(b,d,e){
this.parent(b,d,e);
this.size.x=this.buttonIm.width;
this.size.y=this.buttonIm.height;
this.animSheet=new ig.AnimationSheet(this.buttonIm.path,this.size.x,this.size.y);
this.addAnim("button",1,[0]);
this.currentAnim=this.anims.button
},update:function(){
this.parent();

!0==ig.game.pauseClicked||!0==ig.game.gameover?(this.currentAnim=this.anims.button,this.type=ig.Entity.TYPE.A):(this.currentAnim=null,this.type=ig.Entity.TYPE.NULL)
},clicking:function(){

},clicked:function(){
console.log("restart")
},released:function(){
ig.game.pauseClicked=!1;
ig.game.director.loadLevel(2);
ig.game.scorePlayer=501;
ig.game.scoreEnemy=501;
ig.game.gameRound=0;
ig.game.arrayPos=0;
ig.game.gameRoundOpp=0;
ig.game.arrayPosOpp=0;
ig.game.gameover=!1;
ig.game.enableThrow=!0;
ig.game.tutorial=!1;
ig.soundHandler.sfxPlayer.play(ig.soundHandler.sfxPlayer.soundList.clickSound);

b.reset()
},draw:function(){
this.parent();
this.ctx=ig.system.context;
this.ctx.save();
if(ig.game.pauseClicked||ig.game.gameover)this.ctx.fillStyle="#FFFFFF",this.ctx.textAlign="center",this.ctx.font="25px wwbd",this.ctx.fillText(_STRINGS.Game.Restart,this.pos.x+0.5*this.size.x,this.pos.y+8+0.5*this.size.y);
this.ctx.restore()
}
})
});
ig.baked=!0;

ig.module("game.entities.buttons.button-continue").requires("impact.entity").defines(function(){
var b=new ig.Timer;
EntityButtonContinue=ig.Entity.extend({
type:ig.Entity.TYPE.A,buttonIm:new ig.Image("media/graphics/sprites/button.png"),zIndex:6E3,init:function(b,d,e){
this.parent(b,d,e);
this.size.x=this.buttonIm.width;
this.size.y=this.buttonIm.height;
this.animSheet=new ig.AnimationSheet(this.buttonIm.path,this.size.x,this.size.y);
this.addAnim("button",1,[0])
},update:function(){
this.parent();
!0==ig.game.pauseClicked?
(this.currentAnim=this.anims.button,this.pointer=ig.game.getEntitiesByType(EntityPointer)[0],this.pointer.currentAnim=null,this.type=ig.Entity.TYPE.A):(this.currentAnim=null,this.type=ig.Entity.TYPE.NULL)
},clicking:function(){

},clicked:function(){
console.log("continue")
},released:function(){
this.btnSettings=ig.game.getEntitiesByType(EntityButtonSetting)[0];
this.control=ig.game.getEntitiesByType(EntityControlPlayer)[0];
ig.game.pauseClicked=!1;
this.btnSettings.type=ig.Entity.TYPE.A;
this.control.timeToClear&&
this.control.timeToClear.unpause();
this.control.timeDelay&&this.control.timeDelay.unpause();
ig.global.offFocus=!1;
ig.game.enableThrow=3==ig.game.arrayPos?!1:!0;
ig.game.tutorial=!1;
ig.soundHandler.sfxPlayer.play(ig.soundHandler.sfxPlayer.soundList.clickSound);
b.reset()
},draw:function(){
this.parent();
this.ctx=ig.system.context;
this.ctx.save();
ig.game.pauseClicked&&(this.ctx.fillStyle="#FFFFFF",this.ctx.textAlign="center",this.ctx.font="25px wwbd",this.ctx.fillText(_STRINGS.Game.Continue,this.pos.x+
0.5*this.size.x,this.pos.y+8+0.5*this.size.y));
this.ctx.restore()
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

ig.module("game.entities.background").requires("impact.entity").defines(function(){
EntityBackground=ig.Entity.extend({
bgIm:new ig.Image("media/graphics/sprites/bg.png"),init:function(b,c,d){
this.parent(b,c,d);
this.size.x=this.bgIm.width;
this.size.y=this.bgIm.height;
this.animSheet=new ig.AnimationSheet(this.bgIm.path,this.size.x,this.size.y);
this.addAnim("bg",1,[0])
},update:function(){
this.parent();
ig.game.sortEntitiesDeferred()
}
})
});
ig.baked=!0;

ig.module("game.entities.title").requires("impact.entity").defines(function(){
EntityTitle=ig.Entity.extend({
titleIm:new ig.Image("media/graphics/sprites/title.png"),init:function(b,c,d){
this.parent(b,c,d);
this.size.x=this.titleIm.width;
this.size.y=this.titleIm.height;
this.animSheet=new ig.AnimationSheet(this.titleIm.path,this.size.x,this.size.y);
this.addAnim("title",1,[0])
},update:function(){
this.parent()
}
})
});
ig.baked=!0;

ig.module("game.entities.buttons.btn-play").requires("impact.entity").defines(function(){
var b=new ig.Timer;
EntityBtnPlay=ig.Entity.extend({
type:ig.Entity.TYPE.A,buttonIm:new ig.Image("media/graphics/sprites/button.png"),zIndex:2500,callOnce:!1,init:function(b,d,e){
this.parent(b,d,e);
this.size.x=this.buttonIm.width;
this.size.y=this.buttonIm.height;
this.animSheet=new ig.AnimationSheet(this.buttonIm.path,this.size.x,this.size.y);
this.addAnim("button",1,[0]);
this.currentAnim=this.anims.button
},update:function(){
this.parent()
},
clicking:function(){

},clicked:function(){

},released:function(){
ig.soundHandler.sfxPlayer.play(ig.soundHandler.sfxPlayer.soundList.clickSound);
b.reset();
!1==this.callOnce&&(ig.game.spawnEntity(EntityDialogBox,290,200),this.callOnce=!0)
},draw:function(){
this.parent();
this.ctx=ig.system.context;
this.ctx.save();
this.ctx.fillStyle="#FFFFFF";
this.ctx.textAlign="center";
this.ctx.font="25px wwbd";
this.ctx.fillText(_STRINGS.Game.Play,this.pos.x+3+0.5*this.size.x,this.pos.y+8+0.5*this.size.y);
this.ctx.restore()
}
})
});

ig.baked=!0;

ig.module("game.entities.buttons.button-sound").requires("game.entities.buttons.button").defines(function(){
var b=new ig.Timer;
EntityButtonSound=EntityButton.extend({
type:ig.Entity.TYPE.A,gravityFactor:0,animSheet:new ig.AnimationSheet("media/graphics/sprites/button-sound.png",42,39),zIndex:20001,size:{
x:42,y:39
},mutetest:!1,name:"soundtest",init:function(b,d,e){
this.parent(b,d,e);
this.addAnim("unmute",1,[0]);
this.addAnim("mute",1,[1]);
this.currentAnim=ig.game.unmuteSound?this.anims.unmute:this.anims.mute
},
update:function(){
this.parent()
},clicked:function(){

},clicking:function(){

},released:function(){
ig.game.unmuteSound=!ig.game.unmuteSound;
ig.game.unmuteSound?(this.currentAnim=this.anims.unmute,ig.soundHandler.unmuteAll()):(this.currentAnim=this.anims.mute,ig.soundHandler.muteAll());
ig.game.io.storageSet("sound-Darts",ig.game.unmuteSound);
ig.soundHandler.sfxPlayer.play(ig.soundHandler.sfxPlayer.soundList.clickSound);
b.reset()
}
})
});
ig.baked=!0;

ig.module("game.levels.menu-game").requires("impact.image","game.entities.background","game.entities.title","game.entities.buttons.button-more-games","game.entities.buttons.btn-play","game.entities.pointer","game.entities.buttons.button-sound").defines(function(){
LevelMenuGame={
entities:[{
type:"EntityBackground",x:0,y:0
},{
type:"EntityTitle",x:314,y:65
},{
type:"EntityButtonMoreGames",x:16,y:476
},{
type:"EntityBtnPlay",x:408,y:396
},{
type:"EntityPointer",x:0,y:0
},{
type:"EntityButtonSound",x:900,y:16
}],
layer:[]
}
});
ig.baked=!0;

ig.module("game.entities.control-player").requires("impact.entity").defines(function(){
var b=new ig.Timer,c=new ig.Timer;
EntityControlPlayer=ig.Entity.extend({
type:ig.Entity.TYPE.A,anglePos:18,timeText:!1,timeTextDelay:1,timeDelay:!1,timeDuration:1,timeToClear:!1,timeDelayClear:3,timeToShowHint:!1,timeDelayHint:5,init:function(b,c,g){
this.parent(b,c,g);
ig.game.playerTurn=!0;
ig.game.currentPoint=0;
ig.game.pointOpp=0;
ig.game.arrayPos=0;
ig.game.enableThrow=!0;
ig.game.gameRoundOpp+=1;
this.timerHint()
},
ready:function(){
this.pointer=ig.game.getEntitiesByType(EntityPointer)[0];
this.total=ig.game.spawnEntity(EntityTotalScore,485,315);
this.btnSet=ig.game.getEntitiesByType(EntityButtonSetting)[0];
this.btnSound=ig.game.getEntitiesByType(EntityButtonSound)[0]
},update:function(){
this.parent();
ig.input.pressed("click")&&ig.input.mouse.x>this.btnSet.pos.x&&ig.input.mouse.x<this.btnSet.pos.x+this.btnSet.size.x&&ig.input.mouse.y>this.btnSet.pos.y&&ig.input.mouse.y<this.btnSet.pos.y+this.btnSet.size.y?(ig.game.enableThrow=
!1,this.pointer.currentAnim=null):ig.input.pressed("click")&&ig.input.mouse.x>this.btnSound.pos.x&&ig.input.mouse.x<this.btnSound.pos.x+this.btnSound.size.x&&ig.input.mouse.y>this.btnSound.pos.y&&ig.input.mouse.y<this.btnSound.pos.y+this.btnSound.size.y?this.pointer.currentAnim=null:(ig.input.pressed("click")&&(this.clickedPosX=ig.game.io.mouse.getPos().x,this.clickedPosY=ig.game.io.mouse.getPos().y,this.pointer.currentAnim=this.pointer.anims.idle),ig.input.released("click")&&ig.input.mouse.x>this.btnSet.pos.x&&
ig.input.mouse.x<this.btnSet.pos.x+this.btnSet.size.x&&ig.input.mouse.y>this.btnSet.pos.y&&ig.input.mouse.y<this.btnSet.pos.y+this.btnSet.size.y?(ig.game.enableThrow=!1,this.btnSet.released(),this.pointer.currentAnim=null):ig.input.released("click")&&(this.releasedPosX=ig.game.io.mouse.getPos().x,this.releasedPosY=ig.game.io.mouse.getPos().y,this.swipePosX=this.clickedPosX-this.releasedPosX,this.swipePosY=this.clickedPosY-this.releasedPosY,0<this.swipePosY&&!0==ig.game.enableThrow?(this.dart=ig.game.spawnEntity(EntityDartPlayer,
this.releasedPosX,this.releasedPosY),ig.game.spawnEntity(EntityDartPlayerShadow,this.dart.pos.x-280,this.dart.pos.y-180),this.pointer.currentAnim=null,ig.soundHandler.sfxPlayer.play(ig.soundHandler.sfxPlayer.soundList.dartSound),b.reset(),this.dartboard=ig.game.getEntitiesByType(EntityDartBoard)[0],this.dartboard.centerX=this.dartboard.pos.x+this.dartboard.size.x/2,this.dartboard.centerY=this.dartboard.pos.y+this.dartboard.size.y/2,this.dartEndPosX=this.dartboard.centerX-this.releasedPosX,this.dartEndPosY=
this.dartboard.centerY-this.releasedPosY,this.theta=Math.atan2(this.dartEndPosY,this.dartEndPosX),this.theta1=this.theta*(180/Math.PI),this.theta2=Math.round(this.theta1),this.dartRadius=Math.sqrt(Math.pow(this.dartboard.centerX-this.releasedPosX,2)+Math.pow(this.dartboard.centerY-this.releasedPosY,2)),this.timerText(),this.decreasePointTimer(),ig.game.enableThrow=!1):this.pointer.currentAnim=null));
this.timeToShowHint&&0<this.timeToShowHint.delta()&&(this.timeToShowHint=!1);
this.timeText&&0<this.timeText.delta()&&
(this.timeText=!1,!1==ig.game.pauseClicked&&(this.dart.showPointText=!0,this.dart.textTimer=100,this.timerHint()));
this.timeDelay&&0<this.timeDelay.delta()&&(this.timeDelay=!1,this.dartBoardPoint(),ig.game.scorePlayer-=ig.game.point,ig.game.arrayPos+=1,this.arrayPointPlayer(),0==ig.game.scorePlayer&&50==ig.game.point||0==ig.game.scorePlayer&&40==ig.game.point&&140<=this.dartRadius&&154>=this.dartRadius||0==ig.game.scorePlayer&&2==ig.game.point&&140<=this.dartRadius&&154>=this.dartRadius||0==ig.game.scorePlayer&&
36==ig.game.point&&140<=this.dartRadius&&154>=this.dartRadius||0==ig.game.scorePlayer&&8==ig.game.point&&140<=this.dartRadius&&154>=this.dartRadius||0==ig.game.scorePlayer&&26==ig.game.point&&140<=this.dartRadius&&154>=this.dartRadius||0==ig.game.scorePlayer&&12==ig.game.point&&140<=this.dartRadius&&154>=this.dartRadius||0==ig.game.scorePlayer&&20==ig.game.point&&140<=this.dartRadius&&154>=this.dartRadius||0==ig.game.scorePlayer&&30==ig.game.point&&140<=this.dartRadius&&154>=this.dartRadius||0==ig.game.scorePlayer&&
4==ig.game.point&&140<=this.dartRadius&&154>=this.dartRadius||0==ig.game.scorePlayer&&34==ig.game.point&&140<=this.dartRadius&&154>=this.dartRadius||0==ig.game.scorePlayer&&6==ig.game.point&&140<=this.dartRadius&&154>=this.dartRadius||0==ig.game.scorePlayer&&38==ig.game.point&&140<=this.dartRadius&&154>=this.dartRadius||0==ig.game.scorePlayer&&14==ig.game.point&&140<=this.dartRadius&&154>=this.dartRadius||0==ig.game.scorePlayer&&32==ig.game.point&&140<=this.dartRadius&&154>=this.dartRadius||0==ig.game.scorePlayer&&
16==ig.game.point&&140<=this.dartRadius&&154>=this.dartRadius||0==ig.game.scorePlayer&&22==ig.game.point&&140<=this.dartRadius&&154>=this.dartRadius||0==ig.game.scorePlayer&&28==ig.game.point&&140<=this.dartRadius&&154>=this.dartRadius||0==ig.game.scorePlayer&&18==ig.game.point&&140<=this.dartRadius&&154>=this.dartRadius||0==ig.game.scorePlayer&&24==ig.game.point&&140<=this.dartRadius&&154>=this.dartRadius||0==ig.game.scorePlayer&&10==ig.game.point&&140<=this.dartRadius&&154>=this.dartRadius?ig.game.director.loadLevel(5):
20<ig.game.gameRound?ig.game.director.loadLevel(5):1==ig.game.scorePlayer&&20>=ig.game.gameRound?(ig.game.arrayPos=3,this.timerClear()):0>ig.game.scorePlayer&&20>=ig.game.gameRound?(ig.game.arrayPos=3,this.timerClear()):0==ig.game.scorePlayer&&ig.game.point!==2*ig.game.point&&20>=ig.game.gameRound?(ig.game.arrayPos=3,this.timerClear()):this.clearBoard());
this.timeToClear&&0<this.timeToClear.delta()&&(this.timeToClear=!1,ig.game.director.loadLevel(3));
ig.game.sortEntitiesDeferred()
},timerText:function(){
this.timeText||
(this.timeText=new ig.Timer(this.timeTextDelay))
},decreasePointTimer:function(){
this.timeDelay||(this.timeDelay=new ig.Timer(this.timeDuration))
},arrayPointPlayer:function(){
this.scoreBox=ig.game.getEntitiesByType(EntityScoreBoxPlayer)[0];
1==ig.game.arrayPos?this.scoreBox.arrPointPlayer[0]=ig.game.point:2==ig.game.arrayPos?this.scoreBox.arrPointPlayer[1]=ig.game.point:3==ig.game.arrayPos&&(this.scoreBox.arrPointPlayer[2]=ig.game.point)
},clearBoard:function(){
3==ig.game.arrayPos&&this.timerClear()
},
timerClear:function(){
this.timeToClear||(this.timeToClear=new ig.Timer(this.timeDelayClear),this.total.tweenIn())
},timerHint:function(){
this.timeToShowHint||(this.timeToShowHint=new ig.Timer(this.timeDelayHint))
},dartBoardPoint:function(){
ig.soundHandler.sfxPlayer.play(ig.soundHandler.sfxPlayer.soundList.scoreSound);
c.reset();
154<this.dartRadius?ig.game.point=0:5>=this.dartRadius?-12<this.theta2&&8>this.theta2?ig.game.point=50:7<this.theta2&&26>this.theta2?ig.game.point=50:25<this.theta2&&44>this.theta2?
ig.game.point=50:43<this.theta2&&62>this.theta2?ig.game.point=50:61<this.theta2&&80>this.theta2?ig.game.point=50:79<this.theta2&&98>this.theta2?ig.game.point=50:97<this.theta2&&116>this.theta2?ig.game.point=50:115<this.theta2&&134>this.theta2?ig.game.point=50:133<this.theta2&&152>this.theta2?ig.game.point=50:151<this.theta2&&170>this.theta2?ig.game.point=50:169<this.theta2&&181>this.theta2?ig.game.point=50:-27<this.theta2&&-11>this.theta2?ig.game.point=50:-47<this.theta2&&-26>this.theta2?ig.game.point=
50:-63<this.theta2&&-46>this.theta2?ig.game.point=50:-81<this.theta2&&-62>this.theta2?ig.game.point=50:-98<this.theta2&&-80>this.theta2?ig.game.point=50:-117<this.theta2&&-97>this.theta2?ig.game.point=50:-135<this.theta2&&-116>this.theta2?ig.game.point=50:-153<this.theta2&&-134>this.theta2?ig.game.point=50:-171<this.theta2&&-152>this.theta2?ig.game.point=50:-180<this.theta2&&-170>this.theta2&&(ig.game.point=50):5<this.dartRadius&&15>this.dartRadius?-12<this.theta2&&8>this.theta2?ig.game.point=25:
7<this.theta2&&26>this.theta2?ig.game.point=25:25<this.theta2&&44>this.theta2?ig.game.point=25:43<this.theta2&&62>this.theta2?ig.game.point=25:61<this.theta2&&80>this.theta2?ig.game.point=25:79<this.theta2&&98>this.theta2?ig.game.point=25:97<this.theta2&&116>this.theta2?ig.game.point=25:115<this.theta2&&134>this.theta2?ig.game.point=25:133<this.theta2&&152>this.theta2?ig.game.point=25:151<this.theta2&&170>this.theta2?ig.game.point=25:169<this.theta2&&181>this.theta2?ig.game.point=25:-27<this.theta2&&
-11>this.theta2?ig.game.point=25:-47<this.theta2&&-26>this.theta2?ig.game.point=25:-63<this.theta2&&-46>this.theta2?ig.game.point=25:-81<this.theta2&&-62>this.theta2?ig.game.point=25:-98<this.theta2&&-80>this.theta2?ig.game.point=25:-117<this.theta2&&-97>this.theta2?ig.game.point=25:-135<this.theta2&&-116>this.theta2?ig.game.point=25:-153<this.theta2&&-134>this.theta2?ig.game.point=25:-171<this.theta2&&-152>this.theta2?ig.game.point=25:-180<this.theta2&&-170>this.theta2&&(ig.game.point=25):15<=this.dartRadius&&
84>this.dartRadius?-12<this.theta2&&8>this.theta2?ig.game.point=11:7<this.theta2&&26>this.theta2?ig.game.point=14:25<this.theta2&&44>this.theta2?ig.game.point=9:43<this.theta2&&62>this.theta2?ig.game.point=12:61<this.theta2&&80>this.theta2?ig.game.point=5:79<this.theta2&&98>this.theta2?ig.game.point=20:97<this.theta2&&116>this.theta2?ig.game.point=1:115<this.theta2&&134>this.theta2?ig.game.point=18:133<this.theta2&&152>this.theta2?ig.game.point=4:151<this.theta2&&170>this.theta2?ig.game.point=13:
169<this.theta2&&181>this.theta2?ig.game.point=6:-27<this.theta2&&-11>this.theta2?ig.game.point=8:-47<this.theta2&&-26>this.theta2?ig.game.point=16:-63<this.theta2&&-46>this.theta2?ig.game.point=7:-81<this.theta2&&-62>this.theta2?ig.game.point=19:-98<this.theta2&&-80>this.theta2?ig.game.point=3:-117<this.theta2&&-97>this.theta2?ig.game.point=17:-135<this.theta2&&-116>this.theta2?ig.game.point=2:-153<this.theta2&&-134>this.theta2?ig.game.point=15:-171<this.theta2&&-152>this.theta2?ig.game.point=10:
-180<this.theta2&&-170>this.theta2&&(ig.game.point=6):84<=this.dartRadius&&101>this.dartRadius?-12<this.theta2&&8>this.theta2?ig.game.point=33:7<this.theta2&&26>this.theta2?ig.game.point=42:25<this.theta2&&44>this.theta2?ig.game.point=27:43<this.theta2&&62>this.theta2?ig.game.point=36:61<this.theta2&&80>this.theta2?ig.game.point=15:79<this.theta2&&98>this.theta2?ig.game.point=60:97<this.theta2&&116>this.theta2?ig.game.point=3:115<this.theta2&&134>this.theta2?ig.game.point=54:133<this.theta2&&152>
this.theta2?ig.game.point=12:151<this.theta2&&170>this.theta2?ig.game.point=39:169<this.theta2&&181>this.theta2?ig.game.point=18:-27<this.theta2&&-11>this.theta2?ig.game.point=24:-47<this.theta2&&-26>this.theta2?ig.game.point=48:-63<this.theta2&&-46>this.theta2?ig.game.point=21:-81<this.theta2&&-62>this.theta2?ig.game.point=57:-98<this.theta2&&-80>this.theta2?ig.game.point=9:-117<this.theta2&&-97>this.theta2?ig.game.point=51:-135<this.theta2&&-116>this.theta2?ig.game.point=6:-153<this.theta2&&-134>
this.theta2?ig.game.point=45:-171<this.theta2&&-152>this.theta2?ig.game.point=30:-180<this.theta2&&-170>this.theta2&&(ig.game.point=18):100<this.dartRadius&&140>this.dartRadius?-12<this.theta2&&8>this.theta2?ig.game.point=11:7<this.theta2&&26>this.theta2?ig.game.point=14:25<this.theta2&&44>this.theta2?ig.game.point=9:43<this.theta2&&62>this.theta2?ig.game.point=12:61<this.theta2&&80>this.theta2?ig.game.point=5:79<this.theta2&&98>this.theta2?ig.game.point=20:97<this.theta2&&116>this.theta2?ig.game.point=
1:115<this.theta2&&134>this.theta2?ig.game.point=18:133<this.theta2&&152>this.theta2?ig.game.point=4:151<this.theta2&&170>this.theta2?ig.game.point=13:169<this.theta2&&181>this.theta2?ig.game.point=6:-27<this.theta2&&-11>this.theta2?ig.game.point=8:-47<this.theta2&&-26>this.theta2?ig.game.point=16:-63<this.theta2&&-46>this.theta2?ig.game.point=7:-81<this.theta2&&-62>this.theta2?ig.game.point=19:-98<this.theta2&&-80>this.theta2?ig.game.point=3:-117<this.theta2&&-97>this.theta2?ig.game.point=17:-135<
this.theta2&&-116>this.theta2?ig.game.point=2:-153<this.theta2&&-134>this.theta2?ig.game.point=15:-171<this.theta2&&-152>this.theta2?ig.game.point=10:-181<this.theta2&&-170>this.theta2&&(ig.game.point=6):140<=this.dartRadius&&154>=this.dartRadius&&(-12<this.theta2&&8>this.theta2?ig.game.point=22:7<this.theta2&&26>this.theta2?ig.game.point=28:25<this.theta2&&44>this.theta2?ig.game.point=18:43<this.theta2&&62>this.theta2?ig.game.point=24:61<this.theta2&&80>this.theta2?ig.game.point=10:79<this.theta2&&
98>this.theta2?ig.game.point=40:97<this.theta2&&116>this.theta2?ig.game.point=2:115<this.theta2&&134>this.theta2?ig.game.point=36:133<this.theta2&&152>this.theta2?ig.game.point=8:151<this.theta2&&170>this.theta2?ig.game.point=26:169<this.theta2&&181>this.theta2?ig.game.point=12:-27<this.theta2&&-11>this.theta2?ig.game.point=16:-47<this.theta2&&-26>this.theta2?ig.game.point=32:-63<this.theta2&&-46>this.theta2?ig.game.point=14:-81<this.theta2&&-62>this.theta2?ig.game.point=38:-98<this.theta2&&-80>this.theta2?
ig.game.point=6:-117<this.theta2&&-97>this.theta2?ig.game.point=34:-135<this.theta2&&-116>this.theta2?ig.game.point=4:-153<this.theta2&&-134>this.theta2?ig.game.point=30:-171<this.theta2&&-152>this.theta2?ig.game.point=20:-180<this.theta2&&-170>this.theta2&&(ig.game.point=12))
},draw:function(){
this.parent();
this.ctx=ig.system.context;
!1==ig.game.pauseClicked&&(this.ctx.save(),this.ctx.fillStyle="#FFFFFF",this.ctx.textAlign="center",this.ctx.font="30px earth",this.ctx.fillText(_STRINGS.Game.PTurn,
480,85),!1==this.timeToShowHint&&(this.ctx.fillStyle="#FFFFFF",this.ctx.textAlign="left",this.ctx.font="23px wwbd",this.ctx.fillText(_STRINGS.Tutorial.Text1,20,525)),this.ctx.restore())
}
})
});
ig.baked=!0;

ig.module("game.entities.score-box-player").requires("impact.entity").defines(function(){
EntityScoreBoxPlayer=ig.Entity.extend({
scoreboxIm:new ig.Image("media/graphics/sprites/score-box.png"),lineIm:new ig.Image("media/graphics/sprites/score-box-line.png"),circleIm:new ig.Image("media/graphics/sprites/score-box-circle.png"),zIndex:2500,arrPointPlayer:[0,0,0],init:function(b,c,d){
this.parent(b,c,d);
this.size.x=this.scoreboxIm.width;
this.size.y=this.scoreboxIm.height;
this.animSheet=new ig.AnimationSheet(this.scoreboxIm.path,
this.size.x,this.size.y);
this.addAnim("box",1,[0])
},update:function(){
this.parent();
this.currentAnim=!1==ig.game.pauseClicked?this.anims.box:null
},draw:function(){
this.parent();
this.ctx=ig.system.context;
!1==ig.game.pauseClicked&&(this.ctx.save(),this.ctx.fillStyle="#FFFFFF",this.ctx.textAlign="center",this.ctx.font="25px wwbd",this.ctx.fillText(_STRINGS.Game.Player,this.pos.x+0.5*this.size.x,this.pos.y-55+0.5*this.size.y),this.ctx.font="20px wwbd",1==ig.game.scorePlayer&&20>=ig.game.gameRound?ig.game.scorePlayer+=
ig.game.totalPoint:0>ig.game.scorePlayer&&20>=ig.game.gameRound?ig.game.scorePlayer+=ig.game.totalPoint:0==ig.game.scorePlayer&&ig.game.point!==2*ig.game.point&&20>=ig.game.gameRound&&(ig.game.scorePlayer+=ig.game.totalPoint),this.ctx.fillText(_STRINGS.Game.Points+ig.game.scorePlayer,this.pos.x+0.5*this.size.x,this.pos.y+60+0.5*this.size.y),this.ctx.fillText(this.arrPointPlayer[0],this.pos.x-60+0.5*this.size.x,this.pos.y+8+0.5*this.size.y),this.ctx.fillText(this.arrPointPlayer[1],this.pos.x+0.5*this.size.x,
this.pos.y+8+0.5*this.size.y),this.ctx.fillText(this.arrPointPlayer[2],this.pos.x+58+0.5*this.size.x,this.pos.y+8+0.5*this.size.y),this.ctx.restore(),this.lineIm.draw(this.pos.x-94+0.5*this.size.x,this.pos.y-40+0.5*this.size.y),this.circleIm.draw(this.pos.x-84+0.5*this.size.x,this.pos.y-25+0.5*this.size.y),this.circleIm.draw(this.pos.x-24+0.5*this.size.x,this.pos.y-25+0.5*this.size.y),this.circleIm.draw(this.pos.x+34+0.5*this.size.x,this.pos.y-25+0.5*this.size.y))
}
})
});
ig.baked=!0;

ig.module("game.entities.score-box-enemy").requires("impact.entity").defines(function(){
EntityScoreBoxEnemy=ig.Entity.extend({
scoreboxIm:new ig.Image("media/graphics/sprites/score-box.png"),lineIm:new ig.Image("media/graphics/sprites/score-box-line.png"),circleIm:new ig.Image("media/graphics/sprites/score-box-circle.png"),zIndex:2500,arrPointOpp:[0,0,0],init:function(b,c,d){
this.parent(b,c,d);
this.size.x=this.scoreboxIm.width;
this.size.y=this.scoreboxIm.height;
this.animSheet=new ig.AnimationSheet(this.scoreboxIm.path,
this.size.x,this.size.y);
this.addAnim("box",1,[0])
},update:function(){
this.parent();
this.currentAnim=!1==ig.game.pauseClicked?this.anims.box:null
},draw:function(){
this.parent();
this.ctx=ig.system.context;
!1==ig.game.pauseClicked&&(this.ctx.save(),this.ctx.fillStyle="#FFFFFF",this.ctx.textAlign="center",this.ctx.font="25px wwbd",this.ctx.fillText(_STRINGS.Game.Computer,this.pos.x+0.5*this.size.x,this.pos.y-55+0.5*this.size.y),this.ctx.font="20px wwbd",1==ig.game.scoreEnemy&&20>=ig.game.gameRoundOpp?
ig.game.scoreEnemy+=ig.game.totalPointOpp:0>ig.game.scoreEnemy&&20>=ig.game.gameRoundOpp?ig.game.scoreEnemy+=ig.game.totalPointOpp:0==ig.game.scoreEnemy&&ig.game.pointOpp!==2*ig.game.pointOpp&&20>=ig.game.gameRoundOpp&&(ig.game.scoreEnemy+=ig.game.totalPointOpp),this.ctx.fillText(_STRINGS.Game.Points+ig.game.scoreEnemy,this.pos.x+0.5*this.size.x,this.pos.y+60+0.5*this.size.y),this.ctx.fillText(this.arrPointOpp[0],this.pos.x-60+0.5*this.size.x,this.pos.y+8+0.5*this.size.y),this.ctx.fillText(this.arrPointOpp[1],
this.pos.x+0.5*this.size.x,this.pos.y+8+0.5*this.size.y),this.ctx.fillText(this.arrPointOpp[2],this.pos.x+58+0.5*this.size.x,this.pos.y+8+0.5*this.size.y),this.ctx.restore(),this.lineIm.draw(this.pos.x-94+0.5*this.size.x,this.pos.y-40+0.5*this.size.y),this.circleIm.draw(this.pos.x-84+0.5*this.size.x,this.pos.y-25+0.5*this.size.y),this.circleIm.draw(this.pos.x-24+0.5*this.size.x,this.pos.y-25+0.5*this.size.y),this.circleIm.draw(this.pos.x+34+0.5*this.size.x,this.pos.y-25+0.5*this.size.y))
}
})
});

ig.baked=!0;

ig.module("game.entities.dart-board").requires("impact.entity").defines(function(){
EntityDartBoard=ig.Entity.extend({
boardIm:new ig.Image("media/graphics/sprites/dartboard.png"),zIndex:2500,init:function(b,c,d){
this.parent(b,c,d);
this.size.x=this.boardIm.width/6;
this.size.y=this.boardIm.height-15;
this.animSheet=new ig.AnimationSheet(this.boardIm.path,this.size.x,this.size.y+15);
this.addAnim("board",1,[0]);
this.addAnim("one",0.5,[0,1]);
this.addAnim("two",0.5,[0,2]);
this.addAnim("three",0.5,[0,3]);

this.addAnim("four",0.5,[0,4]);
this.addAnim("five",0.5,[0,5])
},update:function(){
this.parent();
!1==ig.game.pauseClicked?!1==ig.game.tutorial&&(this.currentAnim=this.anims.board):this.currentAnim=null
}
})
});
ig.baked=!0;

ig.module("game.entities.time-bar").requires("impact.entity").defines(function(){
EntityTimeBar=ig.Entity.extend({
timerIm:new ig.Image("media/graphics/sprites/time-icon.png"),timeBarFrame:new ig.Image("media/graphics/sprites/timebar-frame.png"),timeBarFill:new ig.Image("media/graphics/sprites/timebar-fill.png"),zIndex:2500,addTime:0,startTimer:!1,timerStarted:!1,timer:new ig.Timer,init:function(b,c,d){
this.parent(b,c,d);
this.timer.set(0);
this.timer.pause();
ig.global.canPause=!0;
ig.global.offFocus=
!1;
this.startTimer=!0
},update:function(){
this.parent();
ig.global.offFocus?this.timer.pause():!ig.global.offFocus&&this.timerStarted&&this.timer.unpause();
this.startTimer&&(this.timer.unpause(),this.startTimer=!1,this.timerStarted=!0,ig.global.canPause=!0);
this.timeRemain=30+this.addTime-Math.abs(this.timer.delta());
0>this.timeRemain&&(ig.global.dead=!0);
ig.global.dead&&!0==ig.game.playerTurn&&(ig.game.director.loadLevel(3),this.timer.reset())
},draw:function(){
this.parent();
!1==ig.game.pauseClicked&&
(this.timerIm.draw(340,20),this.timeBarFrame.draw(this.pos.x+395,this.pos.y+25,0,0,this.timeBarFrame.width,this.timeBarFrame.height),this.timeBarFill.draw(this.pos.x+395,this.pos.y+25,0,0,this.timeRemain/30*this.timeBarFill.width,this.timeBarFill.height))
}
})
});
ig.baked=!0;

ig.module("game.entities.buttons.button-setting").requires("impact.entity").defines(function(){
var b=new ig.Timer;
EntityButtonSetting=ig.Entity.extend({
type:ig.Entity.TYPE.A,buttonIm:new ig.Image("media/graphics/sprites/button-settings.png"),zIndex:2500,scale:{
x:0.9,y:0.9
},callOnce:!1,init:function(b,d,e){
this.parent(b,d,e);
this.size.x=this.buttonIm.width;
this.size.y=this.buttonIm.height;
this._offset.x=0.5*this.buttonIm.width;
this._offset.y=0.5*this.buttonIm.height;
this.animSheet=new ig.AnimationSheet(this.buttonIm.path,
this.size.x,this.size.y);
this.addAnim("button",1,[0]);
this.setSize(0.9,0.9)
},update:function(){
this.parent();
this.setScale(this.scale.x,this.scale.y);
this.currentAnim=!1==ig.game.pauseClicked?this.anims.button:null
},clicking:function(){

},clicked:function(){
!1==ig.game.pauseClicked&&(ig.soundHandler.sfxPlayer.play(ig.soundHandler.sfxPlayer.soundList.clickSound),b.reset())
},released:function(){
this.control=ig.game.getEntitiesByType(EntityControlPlayer)[0];
ig.game.pauseClicked=!0;
!1==this.callOnce&&
(ig.game.spawnEntity(EntityGamePause,0,0),this.callOnce=!0);
this.type=ig.Entity.TYPE.NULL;
this.control.timeToClear&&this.control.timeToClear.pause();
this.control.timeDelay&&this.control.timeDelay.pause();
ig.global.offFocus=!0
}
})
});
ig.baked=!0;

ig.module("game.levels.main-game").requires("impact.image","game.entities.background","game.entities.control-player","game.entities.score-box-player","game.entities.score-box-enemy","game.entities.dart-board","game.entities.time-bar","game.entities.buttons.button-setting","game.entities.pointer","game.entities.buttons.button-sound").defines(function(){
LevelMainGame={
entities:[{
type:"EntityBackground",x:0,y:0
},{
type:"EntityControlPlayer",x:0,y:0
},{
type:"EntityScoreBoxPlayer",x:28,y:190
},{
type:"EntityScoreBoxEnemy",
x:718,y:190
},{
type:"EntityDartBoard",x:268,y:90
},{
type:"EntityTimeBar",x:0,y:0
},{
type:"EntityButtonSetting",x:848,y:12
},{
type:"EntityPointer",x:-52,y:8
},{
type:"EntityButtonSound",x:900,y:16
}],layer:[]
}
});
ig.baked=!0;

ig.module("game.entities.control-enemy").requires("impact.entity").defines(function(){
var b=new ig.Timer,c=new ig.Timer;
EntityControlEnemy=ig.Entity.extend({
type:ig.Entity.TYPE.A,timeDelay:!1,timeDelayEnemy:!1,timeEnemy:!1,timeDuration:1,timeDuration1:2,timeDuration2:1,timeToClear:!1,timeDelayClear:3,timeText:!1,timeTextDelay:1,init:function(b,c,g){
this.parent(b,c,g);
ig.game.playerTurn=!1;
ig.global.dead=!1;
ig.game.point=0;
ig.game.pointOpp=0;
ig.game.arrayPosOpp=0;
ig.game.enableThrow=!1;
this.timerEnemy();

ig.game.gameRound+=1
},ready:function(){
this.total=ig.game.spawnEntity(EntityTotalScoreEnemy,485,315)
},update:function(){
this.parent();
this.timeToClear&&0<this.timeToClear.delta()&&(this.timerEnemy=this.timeToClear=!1,ig.game.director.loadLevel(2));
this.timeEnemy&&0<this.timeEnemy.delta()&&(this.timeEnemy=!1,this.dartOpponentMovement(),this.decreasePointTimerEnemy());
this.timeDelayEnemy&&0<this.timeDelayEnemy.delta()&&(this.timeDelayEnemy=!1,ig.game.scoreEnemy-=ig.game.pointOpp,ig.game.arrayPosOpp+=
1,this.arrayPointOpp(),0==ig.game.scoreEnemy&&50==ig.game.pointOpp||0==ig.game.scoreEnemy&&40==ig.game.pointOpp||0==ig.game.scoreEnemy&&2==ig.game.pointOpp||0==ig.game.scoreEnemy&&36==ig.game.pointOpp||0==ig.game.scoreEnemy&&8==ig.game.pointOpp||0==ig.game.scoreEnemy&&26==ig.game.pointOpp||0==ig.game.scoreEnemy&&12==ig.game.pointOpp||0==ig.game.scoreEnemy&&20==ig.game.pointOpp||0==ig.game.scoreEnemy&&30==ig.game.pointOpp||0==ig.game.scoreEnemy&&4==ig.game.pointOpp||0==ig.game.scoreEnemy&&34==ig.game.pointOpp||
0==ig.game.scoreEnemy&&6==ig.game.pointOpp||0==ig.game.scoreEnemy&&38==ig.game.pointOpp||0==ig.game.scoreEnemy&&14==ig.game.pointOpp||0==ig.game.scoreEnemy&&32==ig.game.pointOpp||0==ig.game.scoreEnemy&&16==ig.game.pointOpp||0==ig.game.scoreEnemy&&22==ig.game.pointOpp||0==ig.game.scoreEnemy&&28==ig.game.pointOpp||0==ig.game.scoreEnemy&&18==ig.game.pointOpp||0==ig.game.scoreEnemy&&24==ig.game.pointOpp||0==ig.game.scoreEnemy&&10==ig.game.pointOpp?ig.game.director.loadLevel(5):20<ig.game.gameRoundOpp?
ig.game.director.loadLevel(5):1==ig.game.scoreEnemy&&20>=ig.game.gameRoundOpp?(ig.game.arrayPosOpp=3,this.timerClear()):0>ig.game.scoreEnemy&&20>=ig.game.gameRoundOpp?(ig.game.arrayPosOpp=3,this.timerClear()):0==ig.game.scoreEnemy&&ig.game.pointOpp!==2*ig.game.pointOpp&&20>=ig.game.gameRoundOpp?(ig.game.arrayPosOpp=3,this.timerClear()):this.clearBoard(),ig.soundHandler.sfxPlayer.play(ig.soundHandler.sfxPlayer.soundList.scoreSound),c.reset());
this.timeText&&0<this.timeText.delta()&&(this.timeText=
!1,ig.game.pauseClicked||(this.dartEnemy.showPointText=!0,this.dartEnemy.textTimer=100));
ig.game.sortEntitiesDeferred()
},timerEnemy:function(){
this.timeEnemy||(this.timeEnemy=new ig.Timer(this.timeDuration1))
},decreasePointTimerEnemy:function(){
this.timeDelayEnemy||(this.timeDelayEnemy=new ig.Timer(this.timeDuration2))
},clearBoard:function(){
3==ig.game.arrayPosOpp?this.timerClear():this.timerEnemy()
},timerClear:function(){
this.timeToClear||(this.timeToClear=new ig.Timer(this.timeDelayClear),this.total.tweenIn())
},
timerText:function(){
this.timeText||(this.timeText=new ig.Timer(this.timeTextDelay))
},arrayPointOpp:function(){
this.scoreBox=ig.game.getEntitiesByType(EntityScoreBoxEnemy)[0];
1==ig.game.arrayPosOpp?this.scoreBox.arrPointOpp[0]=ig.game.pointOpp:2==ig.game.arrayPosOpp?this.scoreBox.arrPointOpp[1]=ig.game.pointOpp:3==ig.game.arrayPosOpp&&(this.scoreBox.arrPointOpp[2]=ig.game.pointOpp)
},dartOpponentPattern:function(b){
switch(b){
case 1:this.dartEnemy=ig.game.spawnEntity(EntityDartEnemy,371,224);
ig.game.spawnEntity(EntityDartEnemyShadow,
this.dartEnemy.pos.x-108,this.dartEnemy.pos.y-180);
ig.game.pointOpp=9;
this.dartEnemy.hide=!1;
this.dartEnemy.throw=!0;
break;
case 2:this.dartEnemy=ig.game.spawnEntity(EntityDartEnemy,442,173);
ig.game.spawnEntity(EntityDartEnemyShadow,this.dartEnemy.pos.x-108,this.dartEnemy.pos.y-180);
ig.game.pointOpp=5;
this.dartEnemy.hide=!1;
this.dartEnemy.throw=!0;
break;
case 3:this.dartEnemy=ig.game.spawnEntity(EntityDartEnemy,567,219);
ig.game.spawnEntity(EntityDartEnemyShadow,this.dartEnemy.pos.x-108,this.dartEnemy.pos.y-
180);
ig.game.pointOpp=4;
this.dartEnemy.hide=!1;
this.dartEnemy.throw=!0;
break;
case 4:this.dartEnemy=ig.game.spawnEntity(EntityDartEnemy,509,409);
ig.game.spawnEntity(EntityDartEnemyShadow,this.dartEnemy.pos.x-108,this.dartEnemy.pos.y-180);
ig.game.pointOpp=17;
this.dartEnemy.hide=!1;
this.dartEnemy.throw=!0;
break;
case 5:this.dartEnemy=ig.game.spawnEntity(EntityDartEnemy,352,322);
ig.game.spawnEntity(EntityDartEnemyShadow,this.dartEnemy.pos.x-108,this.dartEnemy.pos.y-180);
ig.game.pointOpp=8;
this.dartEnemy.hide=
!1;
this.dartEnemy.throw=!0;
break;
case 6:this.dartEnemy=ig.game.spawnEntity(EntityDartEnemy,399,400);
ig.game.spawnEntity(EntityDartEnemyShadow,this.dartEnemy.pos.x-108,this.dartEnemy.pos.y-180);
ig.game.pointOpp=7;
this.dartEnemy.hide=!1;
this.dartEnemy.throw=!0;
break;
case 7:this.dartEnemy=ig.game.spawnEntity(EntityDartEnemy,436,399);
ig.game.spawnEntity(EntityDartEnemyShadow,this.dartEnemy.pos.x-108,this.dartEnemy.pos.y-180);
ig.game.pointOpp=19;
this.dartEnemy.hide=!1;
this.dartEnemy.throw=!0;
break;
case 8:this.dartEnemy=
ig.game.spawnEntity(EntityDartEnemy,569,351);
ig.game.spawnEntity(EntityDartEnemyShadow,this.dartEnemy.pos.x-108,this.dartEnemy.pos.y-180);
ig.game.pointOpp=15;
this.dartEnemy.hide=!1;
this.dartEnemy.throw=!0;
break;
case 9:this.dartEnemy=ig.game.spawnEntity(EntityDartEnemy,583,322);
ig.game.spawnEntity(EntityDartEnemyShadow,this.dartEnemy.pos.x-108,this.dartEnemy.pos.y-180);
ig.game.pointOpp=10;
this.dartEnemy.hide=!1;
this.dartEnemy.throw=!0;
break;
case 10:this.dartEnemy=ig.game.spawnEntity(EntityDartEnemy,
592,291);
ig.game.spawnEntity(EntityDartEnemyShadow,this.dartEnemy.pos.x-108,this.dartEnemy.pos.y-180);
ig.game.pointOpp=6;
this.dartEnemy.hide=!1;
this.dartEnemy.throw=!0;
break;
case 11:this.dartEnemy=ig.game.spawnEntity(EntityDartEnemy,584,264);
ig.game.spawnEntity(EntityDartEnemyShadow,this.dartEnemy.pos.x-108,this.dartEnemy.pos.y-180);
ig.game.pointOpp=13;
this.dartEnemy.hide=!1;
this.dartEnemy.throw=!0;
break;
case 12:this.dartEnemy=ig.game.spawnEntity(EntityDartEnemy,542,195);
ig.game.spawnEntity(EntityDartEnemyShadow,
this.dartEnemy.pos.x-108,this.dartEnemy.pos.y-180);
ig.game.pointOpp=18;
this.dartEnemy.hide=!1;
this.dartEnemy.throw=!0;
break;
case 13:this.dartEnemy=ig.game.spawnEntity(EntityDartEnemy,508,195);
ig.game.spawnEntity(EntityDartEnemyShadow,this.dartEnemy.pos.x-108,this.dartEnemy.pos.y-180);
ig.game.pointOpp=1;
this.dartEnemy.hide=!1;
this.dartEnemy.throw=!0;
break;
case 14:this.dartEnemy=ig.game.spawnEntity(EntityDartEnemy,476,174);
ig.game.spawnEntity(EntityDartEnemyShadow,this.dartEnemy.pos.x-108,this.dartEnemy.pos.y-
180);
ig.game.pointOpp=20;
this.dartEnemy.hide=!1;
this.dartEnemy.throw=!0;
break;
case 15:this.dartEnemy=ig.game.spawnEntity(EntityDartEnemy,407,187);
ig.game.spawnEntity(EntityDartEnemyShadow,this.dartEnemy.pos.x-108,this.dartEnemy.pos.y-180);
ig.game.pointOpp=12;
this.dartEnemy.hide=!1;
this.dartEnemy.throw=!0;
break;
case 16:this.dartEnemy=ig.game.spawnEntity(EntityDartEnemy,358,242);
ig.game.spawnEntity(EntityDartEnemyShadow,this.dartEnemy.pos.x-108,this.dartEnemy.pos.y-180);
ig.game.pointOpp=14;
this.dartEnemy.hide=
!1;
this.dartEnemy.throw=!0;
break;
case 17:this.dartEnemy=ig.game.spawnEntity(EntityDartEnemy,355,286);
ig.game.spawnEntity(EntityDartEnemyShadow,this.dartEnemy.pos.x-108,this.dartEnemy.pos.y-180);
ig.game.pointOpp=11;
this.dartEnemy.hide=!1;
this.dartEnemy.throw=!0;
break;
case 18:this.dartEnemy=ig.game.spawnEntity(EntityDartEnemy,376,351);
ig.game.spawnEntity(EntityDartEnemyShadow,this.dartEnemy.pos.x-108,this.dartEnemy.pos.y-180);
ig.game.pointOpp=16;
this.dartEnemy.hide=!1;
this.dartEnemy.throw=!0;
break;

case 19:this.dartEnemy=ig.game.spawnEntity(EntityDartEnemy,468,413);
ig.game.spawnEntity(EntityDartEnemyShadow,this.dartEnemy.pos.x-108,this.dartEnemy.pos.y-180);
ig.game.pointOpp=3;
this.dartEnemy.hide=!1;
this.dartEnemy.throw=!0;
break;
case 20:this.dartEnemy=ig.game.spawnEntity(EntityDartEnemy,545,383);
ig.game.spawnEntity(EntityDartEnemyShadow,this.dartEnemy.pos.x-108,this.dartEnemy.pos.y-180);
ig.game.pointOpp=2;
this.dartEnemy.hide=!1;
this.dartEnemy.throw=!0;
break;
case 21:this.dartEnemy=ig.game.spawnEntity(EntityDartEnemy,
474,157);
ig.game.spawnEntity(EntityDartEnemyShadow,this.dartEnemy.pos.x-108,this.dartEnemy.pos.y-180);
ig.game.pointOpp=40;
this.dartEnemy.hide=!1;
this.dartEnemy.throw=!0;
break;
case 22:this.dartEnemy=ig.game.spawnEntity(EntityDartEnemy,514,157);
ig.game.spawnEntity(EntityDartEnemyShadow,this.dartEnemy.pos.x-108,this.dartEnemy.pos.y-180);
ig.game.pointOpp=2;
this.dartEnemy.hide=!1;
this.dartEnemy.throw=!0;
break;
case 23:this.dartEnemy=ig.game.spawnEntity(EntityDartEnemy,556,174);
ig.game.spawnEntity(EntityDartEnemyShadow,
this.dartEnemy.pos.x-108,this.dartEnemy.pos.y-180);
ig.game.pointOpp=36;
this.dartEnemy.hide=!1;
this.dartEnemy.throw=!0;
break;
case 24:this.dartEnemy=ig.game.spawnEntity(EntityDartEnemy,588,210);
ig.game.spawnEntity(EntityDartEnemyShadow,this.dartEnemy.pos.x-108,this.dartEnemy.pos.y-180);
ig.game.pointOpp=8;
this.dartEnemy.hide=!1;
this.dartEnemy.throw=!0;
break;
case 25:this.dartEnemy=ig.game.spawnEntity(EntityDartEnemy,610,251);
ig.game.spawnEntity(EntityDartEnemyShadow,this.dartEnemy.pos.x-108,this.dartEnemy.pos.y-
180);
ig.game.pointOpp=26;
this.dartEnemy.hide=!1;
this.dartEnemy.throw=!0;
break;
case 26:this.dartEnemy=ig.game.spawnEntity(EntityDartEnemy,620,298);
ig.game.spawnEntity(EntityDartEnemyShadow,this.dartEnemy.pos.x-108,this.dartEnemy.pos.y-180);
ig.game.pointOpp=12;
this.dartEnemy.hide=!1;
this.dartEnemy.throw=!0;
break;
case 27:this.dartEnemy=ig.game.spawnEntity(EntityDartEnemy,619,339);
ig.game.spawnEntity(EntityDartEnemyShadow,this.dartEnemy.pos.x-108,this.dartEnemy.pos.y-180);
ig.game.pointOpp=20;
this.dartEnemy.hide=
!1;
this.dartEnemy.throw=!0;
break;
case 28:this.dartEnemy=ig.game.spawnEntity(EntityDartEnemy,595,390);
ig.game.spawnEntity(EntityDartEnemyShadow,this.dartEnemy.pos.x-108,this.dartEnemy.pos.y-180);
ig.game.pointOpp=30;
this.dartEnemy.hide=!1;
this.dartEnemy.throw=!0;
break;
case 29:this.dartEnemy=ig.game.spawnEntity(EntityDartEnemy,562,423);
ig.game.spawnEntity(EntityDartEnemyShadow,this.dartEnemy.pos.x-108,this.dartEnemy.pos.y-180);
ig.game.pointOpp=4;
this.dartEnemy.hide=!1;
this.dartEnemy.throw=!0;
break;
case 30:this.dartEnemy=
ig.game.spawnEntity(EntityDartEnemy,520,437);
ig.game.spawnEntity(EntityDartEnemyShadow,this.dartEnemy.pos.x-108,this.dartEnemy.pos.y-180);
ig.game.pointOpp=34;
this.dartEnemy.hide=!1;
this.dartEnemy.throw=!0;
break;
case 31:this.dartEnemy=ig.game.spawnEntity(EntityDartEnemy,470,445);
ig.game.spawnEntity(EntityDartEnemyShadow,this.dartEnemy.pos.x-108,this.dartEnemy.pos.y-180);
ig.game.pointOpp=6;
this.dartEnemy.hide=!1;
this.dartEnemy.throw=!0;
break;
case 32:this.dartEnemy=ig.game.spawnEntity(EntityDartEnemy,
434,436);
ig.game.spawnEntity(EntityDartEnemyShadow,this.dartEnemy.pos.x-108,this.dartEnemy.pos.y-180);
ig.game.pointOpp=38;
this.dartEnemy.hide=!1;
this.dartEnemy.throw=!0;
break;
case 33:this.dartEnemy=ig.game.spawnEntity(EntityDartEnemy,385,423);
ig.game.spawnEntity(EntityDartEnemyShadow,this.dartEnemy.pos.x-108,this.dartEnemy.pos.y-180);
ig.game.pointOpp=14;
this.dartEnemy.hide=!1;
this.dartEnemy.throw=!0;
break;
case 34:this.dartEnemy=ig.game.spawnEntity(EntityDartEnemy,354,374);
ig.game.spawnEntity(EntityDartEnemyShadow,
this.dartEnemy.pos.x-108,this.dartEnemy.pos.y-180);
ig.game.pointOpp=32;
this.dartEnemy.hide=!1;
this.dartEnemy.throw=!0;
break;
case 35:this.dartEnemy=ig.game.spawnEntity(EntityDartEnemy,337,344);
ig.game.spawnEntity(EntityDartEnemyShadow,this.dartEnemy.pos.x-108,this.dartEnemy.pos.y-180);
ig.game.pointOpp=16;
this.dartEnemy.hide=!1;
this.dartEnemy.throw=!0;
break;
case 36:this.dartEnemy=ig.game.spawnEntity(EntityDartEnemy,329,289);
ig.game.spawnEntity(EntityDartEnemyShadow,this.dartEnemy.pos.x-108,this.dartEnemy.pos.y-
180);
ig.game.pointOpp=22;
this.dartEnemy.hide=!1;
this.dartEnemy.throw=!0;
break;
case 37:this.dartEnemy=ig.game.spawnEntity(EntityDartEnemy,336,249);
ig.game.spawnEntity(EntityDartEnemyShadow,this.dartEnemy.pos.x-108,this.dartEnemy.pos.y-180);
ig.game.pointOpp=28;
this.dartEnemy.hide=!1;
this.dartEnemy.throw=!0;
break;
case 38:this.dartEnemy=ig.game.spawnEntity(EntityDartEnemy,357,207);
ig.game.spawnEntity(EntityDartEnemyShadow,this.dartEnemy.pos.x-108,this.dartEnemy.pos.y-180);
ig.game.pointOpp=18;
this.dartEnemy.hide=
!1;
this.dartEnemy.throw=!0;
break;
case 39:this.dartEnemy=ig.game.spawnEntity(EntityDartEnemy,389,179);
ig.game.spawnEntity(EntityDartEnemyShadow,this.dartEnemy.pos.x-108,this.dartEnemy.pos.y-180);
ig.game.pointOpp=24;
this.dartEnemy.hide=!1;
this.dartEnemy.throw=!0;
break;
case 40:this.dartEnemy=ig.game.spawnEntity(EntityDartEnemy,428,157);
ig.game.spawnEntity(EntityDartEnemyShadow,this.dartEnemy.pos.x-108,this.dartEnemy.pos.y-180);
ig.game.pointOpp=10;
this.dartEnemy.hide=!1;
this.dartEnemy.throw=!0;
break;

case 41:this.dartEnemy=ig.game.spawnEntity(EntityDartEnemy,475,205);
ig.game.spawnEntity(EntityDartEnemyShadow,this.dartEnemy.pos.x-108,this.dartEnemy.pos.y-180);
ig.game.pointOpp=60;
this.dartEnemy.hide=!1;
this.dartEnemy.throw=!0;
break;
case 42:this.dartEnemy=ig.game.spawnEntity(EntityDartEnemy,500,216);
ig.game.spawnEntity(EntityDartEnemyShadow,this.dartEnemy.pos.x-108,this.dartEnemy.pos.y-180);
ig.game.pointOpp=3;
this.dartEnemy.hide=!1;
this.dartEnemy.throw=!0;
break;
case 43:this.dartEnemy=ig.game.spawnEntity(EntityDartEnemy,
541,230);
ig.game.spawnEntity(EntityDartEnemyShadow,this.dartEnemy.pos.x-108,this.dartEnemy.pos.y-180);
ig.game.pointOpp=54;
this.dartEnemy.hide=!1;
this.dartEnemy.throw=!0;
break;
case 44:this.dartEnemy=ig.game.spawnEntity(EntityDartEnemy,549,238);
ig.game.spawnEntity(EntityDartEnemyShadow,this.dartEnemy.pos.x-108,this.dartEnemy.pos.y-180);
ig.game.pointOpp=12;
this.dartEnemy.hide=!1;
this.dartEnemy.throw=!0;
break;
case 45:this.dartEnemy=ig.game.spawnEntity(EntityDartEnemy,560,264);
ig.game.spawnEntity(EntityDartEnemyShadow,
this.dartEnemy.pos.x-108,this.dartEnemy.pos.y-180);
ig.game.pointOpp=39;
this.dartEnemy.hide=!1;
this.dartEnemy.throw=!0;
break;
case 46:this.dartEnemy=ig.game.spawnEntity(EntityDartEnemy,565,291);
ig.game.spawnEntity(EntityDartEnemyShadow,this.dartEnemy.pos.x-108,this.dartEnemy.pos.y-180);
ig.game.pointOpp=18;
this.dartEnemy.hide=!1;
this.dartEnemy.throw=!0;
break;
case 47:this.dartEnemy=ig.game.spawnEntity(EntityDartEnemy,562,322);
ig.game.spawnEntity(EntityDartEnemyShadow,this.dartEnemy.pos.x-108,this.dartEnemy.pos.y-
180);
ig.game.pointOpp=30;
this.dartEnemy.hide=!1;
this.dartEnemy.throw=!0;
break;
case 48:this.dartEnemy=ig.game.spawnEntity(EntityDartEnemy,551,350);
ig.game.spawnEntity(EntityDartEnemyShadow,this.dartEnemy.pos.x-108,this.dartEnemy.pos.y-180);
ig.game.pointOpp=45;
this.dartEnemy.hide=!1;
this.dartEnemy.throw=!0;
break;
case 49:this.dartEnemy=ig.game.spawnEntity(EntityDartEnemy,534,366);
ig.game.spawnEntity(EntityDartEnemyShadow,this.dartEnemy.pos.x-108,this.dartEnemy.pos.y-180);
ig.game.pointOpp=6;
this.dartEnemy.hide=
!1;
this.dartEnemy.throw=!0;
break;
case 50:this.dartEnemy=ig.game.spawnEntity(EntityDartEnemy,504,382);
ig.game.spawnEntity(EntityDartEnemyShadow,this.dartEnemy.pos.x-108,this.dartEnemy.pos.y-180);
ig.game.pointOpp=51;
this.dartEnemy.hide=!1;
this.dartEnemy.throw=!0;
break;
case 51:this.dartEnemy=ig.game.spawnEntity(EntityDartEnemy,472,388);
ig.game.spawnEntity(EntityDartEnemyShadow,this.dartEnemy.pos.x-108,this.dartEnemy.pos.y-180);
ig.game.pointOpp=9;
this.dartEnemy.hide=!1;
this.dartEnemy.throw=!0;
break;
case 52:this.dartEnemy=
ig.game.spawnEntity(EntityDartEnemy,448,380);
ig.game.spawnEntity(EntityDartEnemyShadow,this.dartEnemy.pos.x-108,this.dartEnemy.pos.y-180);
ig.game.pointOpp=57;
this.dartEnemy.hide=!1;
this.dartEnemy.throw=!0;
break;
case 53:this.dartEnemy=ig.game.spawnEntity(EntityDartEnemy,415,370);
ig.game.spawnEntity(EntityDartEnemyShadow,this.dartEnemy.pos.x-108,this.dartEnemy.pos.y-180);
ig.game.pointOpp=21;
this.dartEnemy.hide=!1;
this.dartEnemy.throw=!0;
break;
case 54:this.dartEnemy=ig.game.spawnEntity(EntityDartEnemy,
398,341);
ig.game.spawnEntity(EntityDartEnemyShadow,this.dartEnemy.pos.x-108,this.dartEnemy.pos.y-180);
ig.game.pointOpp=48;
this.dartEnemy.hide=!1;
this.dartEnemy.throw=!0;
break;
case 55:this.dartEnemy=ig.game.spawnEntity(EntityDartEnemy,385,296);
ig.game.spawnEntity(EntityDartEnemyShadow,this.dartEnemy.pos.x-108,this.dartEnemy.pos.y-180);
ig.game.pointOpp=33;
this.dartEnemy.hide=!1;
this.dartEnemy.throw=!0;
break;
case 56:this.dartEnemy=ig.game.spawnEntity(EntityDartEnemy,381,294);
ig.game.spawnEntity(EntityDartEnemyShadow,
this.dartEnemy.pos.x-108,this.dartEnemy.pos.y-180);
ig.game.pointOpp=33;
this.dartEnemy.hide=!1;
this.dartEnemy.throw=!0;
break;
case 57:this.dartEnemy=ig.game.spawnEntity(EntityDartEnemy,380,266);
ig.game.spawnEntity(EntityDartEnemyShadow,this.dartEnemy.pos.x-108,this.dartEnemy.pos.y-180);
ig.game.pointOpp=42;
this.dartEnemy.hide=!1;
this.dartEnemy.throw=!0;
break;
case 58:this.dartEnemy=ig.game.spawnEntity(EntityDartEnemy,397,244);
ig.game.spawnEntity(EntityDartEnemyShadow,this.dartEnemy.pos.x-108,this.dartEnemy.pos.y-
180);
ig.game.pointOpp=27;
this.dartEnemy.hide=!1;
this.dartEnemy.throw=!0;
break;
case 59:this.dartEnemy=ig.game.spawnEntity(EntityDartEnemy,418,220);
ig.game.spawnEntity(EntityDartEnemyShadow,this.dartEnemy.pos.x-108,this.dartEnemy.pos.y-180);
ig.game.pointOpp=36;
this.dartEnemy.hide=!1;
this.dartEnemy.throw=!0;
break;
case 60:this.dartEnemy=ig.game.spawnEntity(EntityDartEnemy,478,296);
ig.game.spawnEntity(EntityDartEnemyShadow,this.dartEnemy.pos.x-108,this.dartEnemy.pos.y-180);
ig.game.pointOpp=50;
this.dartEnemy.hide=
!1;
this.dartEnemy.throw=!0;
break;
case 61:this.dartEnemy=ig.game.spawnEntity(EntityDartEnemy,472,292);
ig.game.spawnEntity(EntityDartEnemyShadow,this.dartEnemy.pos.x-108,this.dartEnemy.pos.y-180);
ig.game.pointOpp=25;
this.dartEnemy.hide=!1;
this.dartEnemy.throw=!0;
break;
case 62:this.dartEnemy=ig.game.spawnEntity(EntityDartEnemy,472,292);
ig.game.spawnEntity(EntityDartEnemyShadow,this.dartEnemy.pos.x-108,this.dartEnemy.pos.y-180);
ig.game.pointOpp=25;
this.dartEnemy.hide=!1;
this.dartEnemy.throw=!0;
break;

case 63:this.dartEnemy=ig.game.spawnEntity(EntityDartEnemy,472,292);
ig.game.spawnEntity(EntityDartEnemyShadow,this.dartEnemy.pos.x-108,this.dartEnemy.pos.y-180);
ig.game.pointOpp=25;
this.dartEnemy.hide=!1;
this.dartEnemy.throw=!0;
break;
case 64:this.dartEnemy=ig.game.spawnEntity(EntityDartEnemy,472,292),ig.game.spawnEntity(EntityDartEnemyShadow,this.dartEnemy.pos.x-108,this.dartEnemy.pos.y-180),ig.game.pointOpp=25,this.dartEnemy.hide=!1,this.dartEnemy.throw=!0
}
},dartOpponentMovement:function(){
this.dartOpponentPos=
64*Math.random();
ig.soundHandler.sfxPlayer.play(ig.soundHandler.sfxPlayer.soundList.dartSound);
b.reset();
this.timerText();
0<this.dartOpponentPos&&1>this.dartOpponentPos?this.dartOpponentPattern(1):1<this.dartOpponentPos&&2>this.dartOpponentPos?this.dartOpponentPattern(2):2<this.dartOpponentPos&&3>this.dartOpponentPos?this.dartOpponentPattern(3):3<this.dartOpponentPos&&4>this.dartOpponentPos?this.dartOpponentPattern(4):4<this.dartOpponentPos&&5>this.dartOpponentPos?this.dartOpponentPattern(5):5<this.dartOpponentPos&&
6>this.dartOpponentPos?this.dartOpponentPattern(6):6<this.dartOpponentPos&&7>this.dartOpponentPos?this.dartOpponentPattern(7):7<this.dartOpponentPos&&8>this.dartOpponentPos?this.dartOpponentPattern(8):8<this.dartOpponentPos&&9>this.dartOpponentPos?this.dartOpponentPattern(9):9<this.dartOpponentPos&&10>this.dartOpponentPos?this.dartOpponentPattern(10):10<this.dartOpponentPos&&11>this.dartOpponentPos?this.dartOpponentPattern(11):11<this.dartOpponentPos&&12>this.dartOpponentPos?this.dartOpponentPattern(12):
12<this.dartOpponentPos&&13>this.dartOpponentPos?this.dartOpponentPattern(13):13<this.dartOpponentPos&&14>this.dartOpponentPos?this.dartOpponentPattern(14):14<this.dartOpponentPos&&15>this.dartOpponentPos?this.dartOpponentPattern(15):15<this.dartOpponentPos&&16>this.dartOpponentPos?this.dartOpponentPattern(16):16<this.dartOpponentPos&&17>this.dartOpponentPos?this.dartOpponentPattern(17):17<this.dartOpponentPos&&18>this.dartOpponentPos?this.dartOpponentPattern(18):18<this.dartOpponentPos&&19>this.dartOpponentPos?
this.dartOpponentPattern(19):19<this.dartOpponentPos&&20>this.dartOpponentPos?this.dartOpponentPattern(20):20<this.dartOpponentPos&&21>this.dartOpponentPos?this.dartOpponentPattern(21):21<this.dartOpponentPos&&22>this.dartOpponentPos?this.dartOpponentPattern(22):22<this.dartOpponentPos&&23>this.dartOpponentPos?this.dartOpponentPattern(23):23<this.dartOpponentPos&&24>this.dartOpponentPos?this.dartOpponentPattern(24):24<this.dartOpponentPos&&25>this.dartOpponentPos?this.dartOpponentPattern(25):25<this.dartOpponentPos&&
26>this.dartOpponentPos?this.dartOpponentPattern(26):26<this.dartOpponentPos&&27>this.dartOpponentPos?this.dartOpponentPattern(27):27<this.dartOpponentPos&&28>this.dartOpponentPos?this.dartOpponentPattern(28):28<this.dartOpponentPos&&29>this.dartOpponentPos?this.dartOpponentPattern(29):29<this.dartOpponentPos&&30>this.dartOpponentPos?this.dartOpponentPattern(30):30<this.dartOpponentPos&&31>this.dartOpponentPos?this.dartOpponentPattern(31):31<this.dartOpponentPos&&32>this.dartOpponentPos?this.dartOpponentPattern(32):
32<this.dartOpponentPos&&33>this.dartOpponentPos?this.dartOpponentPattern(33):33<this.dartOpponentPos&&34>this.dartOpponentPos?this.dartOpponentPattern(34):34<this.dartOpponentPos&&35>this.dartOpponentPos?this.dartOpponentPattern(35):35<this.dartOpponentPos&&36>this.dartOpponentPos?this.dartOpponentPattern(36):36<this.dartOpponentPos&&37>this.dartOpponentPos?this.dartOpponentPattern(37):37<this.dartOpponentPos&&38>this.dartOpponentPos?this.dartOpponentPattern(38):38<this.dartOpponentPos&&39>this.dartOpponentPos?
this.dartOpponentPattern(39):39<this.dartOpponentPos&&40>this.dartOpponentPos?this.dartOpponentPattern(40):40<this.dartOpponentPos&&41>this.dartOpponentPos?this.dartOpponentPattern(41):41<this.dartOpponentPos&&42>this.dartOpponentPos?this.dartOpponentPattern(42):42<this.dartOpponentPos&&43>this.dartOpponentPos?this.dartOpponentPattern(43):43<this.dartOpponentPos&&44>this.dartOpponentPos?this.dartOpponentPattern(44):44<this.dartOpponentPos&&45>this.dartOpponentPos?this.dartOpponentPattern(45):45<this.dartOpponentPos&&
46>this.dartOpponentPos?this.dartOpponentPattern(46):46<this.dartOpponentPos&&47>this.dartOpponentPos?this.dartOpponentPattern(47):47<this.dartOpponentPos&&48>this.dartOpponentPos?this.dartOpponentPattern(48):48<this.dartOpponentPos&&49>this.dartOpponentPos?this.dartOpponentPattern(49):49<this.dartOpponentPos&&50>this.dartOpponentPos?this.dartOpponentPattern(50):50<this.dartOpponentPos&&51>this.dartOpponentPos?this.dartOpponentPattern(51):51<this.dartOpponentPos&&52>this.dartOpponentPos?this.dartOpponentPattern(52):
52<this.dartOpponentPos&&53>this.dartOpponentPos?this.dartOpponentPattern(53):53<this.dartOpponentPos&&54>this.dartOpponentPos?this.dartOpponentPattern(54):54<this.dartOpponentPos&&55>this.dartOpponentPos?this.dartOpponentPattern(55):55<this.dartOpponentPos&&56>this.dartOpponentPos?this.dartOpponentPattern(56):56<this.dartOpponentPos&&57>this.dartOpponentPos?this.dartOpponentPattern(57):57<this.dartOpponentPos&&58>this.dartOpponentPos?this.dartOpponentPattern(58):58<this.dartOpponentPos&&59>this.dartOpponentPos?
this.dartOpponentPattern(59):59<this.dartOpponentPos&&60>this.dartOpponentPos?this.dartOpponentPattern(60):60<this.dartOpponentPos&&61>this.dartOpponentPos?this.dartOpponentPattern(61):61<this.dartOpponentPos&&62>this.dartOpponentPos?this.dartOpponentPattern(62):62<this.dartOpponentPos&&63>this.dartOpponentPos?this.dartOpponentPattern(63):63<this.dartOpponentPos&&64>this.dartOpponentPos&&this.dartOpponentPattern(64)
},draw:function(){
this.parent();
this.ctx=ig.system.context;
!1==ig.game.pauseClicked&&
(this.ctx.save(),this.ctx.fillStyle="#FFFFFF",this.ctx.textAlign="center",this.ctx.font="30px earth",this.ctx.fillText(_STRINGS.Game.CTurn,470,85),this.ctx.restore())
}
})
});
ig.baked=!0;

ig.module("game.levels.main-game2").requires("impact.image","game.entities.background","game.entities.control-enemy","game.entities.score-box-player","game.entities.score-box-enemy","game.entities.dart-board","game.entities.time-bar","game.entities.pointer","game.entities.buttons.button-sound").defines(function(){
LevelMainGame2={
entities:[{
type:"EntityBackground",x:0,y:0
},{
type:"EntityControlEnemy",x:0,y:0
},{
type:"EntityScoreBoxPlayer",x:28,y:190
},{
type:"EntityScoreBoxEnemy",x:718,y:190
},{
type:"EntityDartBoard",
x:268,y:90
},{
type:"EntityTimeBar",x:0,y:0
},{
type:"EntityPointer",x:-52,y:8
},{
type:"EntityButtonSound",x:900,y:16
}],layer:[]
}
});
ig.baked=!0;

ig.module("game.entities.tutorial").requires("impact.entity").defines(function(){
EntityTutorial=ig.Entity.extend({
init:function(b,c,d){
this.parent(b,c,d)
},ready:function(){
this.dartboard=ig.game.getEntitiesByType(EntityDartBoard)[0];
this.dartTutorial=ig.game.spawnEntity(EntityDartTutorial,372,285);
this.hand=ig.game.spawnEntity(EntityHand,500,300);
this.btnnext=ig.game.spawnEntity(EntityBtnnext,840,280)
},update:function(){
this.parent();
1==ig.game.tutorialValue&&(this.textOne=!0,this.dartboard.currentAnim=
this.dartboard.anims.one,this.hand.showHand=!1,this.dartTutorial.showDart=!1);
2==ig.game.tutorialValue&&(this.textOne=!1,this.textTwo=!0,this.dartboard.currentAnim=this.dartboard.anims.two,this.hand.showHand=!1,this.dartTutorial.showDart=!1);
3==ig.game.tutorialValue&&(this.textThree=!0,this.textTwo=!1,this.dartboard.currentAnim=this.dartboard.anims.three,this.hand.showHand=!1,this.dartTutorial.showDart=!1);
4==ig.game.tutorialValue&&(this.textFour=!0,this.textThree=!1,this.dartboard.currentAnim=this.dartboard.anims.four,
this.hand.showHand=!1,this.dartTutorial.showDart=!1);
5==ig.game.tutorialValue&&(this.textFive=!0,this.textFour=!1,this.dartboard.currentAnim=this.dartboard.anims.five,this.hand.showHand=!1,this.dartTutorial.showDart=!1);
6==ig.game.tutorialValue&&(this.textSix=!0,this.textFive=!1,this.dartboard.currentAnim=this.dartboard.anims.board,this.hand.showHand=!1,this.dartTutorial.showDart=!1);
7==ig.game.tutorialValue&&(this.textSix1=!0,this.textSix=!1,this.hand.showHand=!1,this.dartTutorial.showDart=!1);
8==
ig.game.tutorialValue&&(this.textSix2=!0,this.textSix1=!1,this.hand.showHand=!1,this.dartTutorial.showDart=!1);
9==ig.game.tutorialValue&&(this.textSix2=!1,this.textSix3=!0,this.hand.showHand=!1,this.dartTutorial.showDart=!1,this.hand.moveHand());
10==ig.game.tutorialValue&&(this.textSeven=!0,this.textSix3=!1,this.dartTutorial.showDart=!0,this.hand.showHand=!0);
11==ig.game.tutorialValue&&(this.textEight=!0,this.textSeven=!1,this.hand.showHand=!1,this.dartTutorial.showDart=!1);
12==ig.game.tutorialValue&&
(this.textNine=!0,this.textEight=!1);
13==ig.game.tutorialValue&&(this.textTen=!0,this.textNine=!1);
14==ig.game.tutorialValue&&(this.textTen=!1,this.hand.showHand=!1,this.dartTutorial.showDart=!1,ig.game.director.loadLevel(2))
},draw:function(){
this.parent();
this.ctx=ig.system.context;
this.ctx.save();
if(ig.game.tutorial){
this.ctx.fillStyle="#000000";
this.ctx.globalAlpha=0.5;
this.ctx.fillRect(this.pos.x+700,this.pos.y+150,this.size.x+200,this.size.y+200);
this.ctx.globalAlpha=1;
if(1==ig.game.tutorialValue&&
this.textOne){
var b=_STRINGS.Tutorial.Text4,c=200,d=new ig.Textwrapper(20,"wwbd"),b=d.wrapText(b,c);
ig.system.context.fillStyle="#ffffff";
ig.system.context.textAlign="left";
d.drawTextList(b,this.pos.x+720,this.pos.y+200)
}2==ig.game.tutorialValue&&this.textTwo&&(b=_STRINGS.Tutorial.Text5,c=180,d=new ig.Textwrapper(20,"wwbd"),b=d.wrapText(b,c),ig.system.context.fillStyle="#ffffff",ig.system.context.textAlign="left",d.drawTextList(b,this.pos.x+720,this.pos.y+200));
3==ig.game.tutorialValue&&this.textThree&&
(b=_STRINGS.Tutorial.Text6,c=200,d=new ig.Textwrapper(20,"wwbd"),b=d.wrapText(b,c),ig.system.context.fillStyle="#ffffff",ig.system.context.textAlign="left",d.drawTextList(b,this.pos.x+720,this.pos.y+200));
4==ig.game.tutorialValue&&this.textFour&&(b=_STRINGS.Tutorial.Text7,c=180,d=new ig.Textwrapper(20,"wwbd"),b=d.wrapText(b,c),ig.system.context.fillStyle="#ffffff",ig.system.context.textAlign="left",d.drawTextList(b,this.pos.x+720,this.pos.y+200));
5==ig.game.tutorialValue&&this.textFive&&(b=_STRINGS.Tutorial.Text8,
c=180,d=new ig.Textwrapper(20,"wwbd"),b=d.wrapText(b,c),ig.system.context.fillStyle="#ffffff",ig.system.context.textAlign="left",d.drawTextList(b,this.pos.x+720,this.pos.y+200));
6==ig.game.tutorialValue&&this.textSix&&(b=_STRINGS.Tutorial.Text9,c=200,d=new ig.Textwrapper(20,"wwbd"),b=d.wrapText(b,c),ig.system.context.fillStyle="#ffffff",ig.system.context.textAlign="left",d.drawTextList(b,this.pos.x+720,this.pos.y+200));
7==ig.game.tutorialValue&&this.textSix1&&(b=_STRINGS.Tutorial.Text91,c=180,d=new ig.Textwrapper(20,
"wwbd"),b=d.wrapText(b,c),ig.system.context.fillStyle="#ffffff",ig.system.context.textAlign="left",d.drawTextList(b,this.pos.x+720,this.pos.y+200));
8==ig.game.tutorialValue&&this.textSix2&&(b=_STRINGS.Tutorial.Text92,c=180,d=new ig.Textwrapper(20,"wwbd"),b=d.wrapText(b,c),ig.system.context.fillStyle="#ffffff",ig.system.context.textAlign="left",d.drawTextList(b,this.pos.x+720,this.pos.y+200));
9==ig.game.tutorialValue&&this.textSix3&&(b=_STRINGS.Tutorial.Text93,c=180,d=new ig.Textwrapper(20,"wwbd"),
b=d.wrapText(b,c),ig.system.context.fillStyle="#ffffff",ig.system.context.textAlign="left",d.drawTextList(b,this.pos.x+720,this.pos.y+200));
10==ig.game.tutorialValue&&this.textSeven&&(b=_STRINGS.Tutorial.Text1,c=180,d=new ig.Textwrapper(20,"wwbd"),b=d.wrapText(b,c),ig.system.context.fillStyle="#ffffff",ig.system.context.textAlign="left",d.drawTextList(b,this.pos.x+720,this.pos.y+200));
11==ig.game.tutorialValue&&this.textEight&&(b=_STRINGS.Tutorial.Text2,c=200,d=new ig.Textwrapper(20,"wwbd"),b=d.wrapText(b,
c),ig.system.context.fillStyle="#ffffff",ig.system.context.textAlign="left",d.drawTextList(b,this.pos.x+720,this.pos.y+200));
12==ig.game.tutorialValue&&this.textNine&&(b=_STRINGS.Tutorial.Text3,c=180,d=new ig.Textwrapper(20,"wwbd"),b=d.wrapText(b,c),ig.system.context.fillStyle="#ffffff",ig.system.context.textAlign="left",d.drawTextList(b,this.pos.x+720,this.pos.y+200));
13==ig.game.tutorialValue&&this.textTen&&(b=_STRINGS.Tutorial.Text10,c=200,d=new ig.Textwrapper(20,"wwbd"),b=d.wrapText(b,c),ig.system.context.fillStyle=
"#ffffff",ig.system.context.textAlign="left",d.drawTextList(b,this.pos.x+720,this.pos.y+200))
}this.ctx.restore()
}
})
});
ig.baked=!0;

ig.module("game.levels.tutorial").requires("impact.image","game.entities.background","game.entities.tutorial","game.entities.pointer","game.entities.buttons.button-sound","game.entities.score-box-player","game.entities.dart-board").defines(function(){
LevelTutorial={
entities:[{
type:"EntityBackground",x:0,y:0
},{
type:"EntityTutorial",x:0,y:0
},{
type:"EntityScoreBoxPlayer",x:28,y:190
},{
type:"EntityDartBoard",x:268,y:90
},{
type:"EntityPointer",x:0,y:0
},{
type:"EntityButtonSound",x:900,y:16
}],layer:[]
}
});

ig.baked=!0;

ig.module("game.entities.game-over").requires("impact.entity").defines(function(){
EntityGameOver=ig.Entity.extend({
bgIm:new ig.Image("media/graphics/sprites/bg.png"),scoretableIm:new ig.Image("media/graphics/sprites/score-table.png"),scoretablelineIm:new ig.Image("media/graphics/sprites/score-table-line.png"),trophyIm:new ig.Image("media/graphics/sprites/trophy.png"),init:function(b,c,d){
this.parent(b,c,d);
ig.game.spawnEntity(EntityButtonHome,330,400);
ig.game.spawnEntity(EntityButtonRestart,550,400);

ig.game.gameover=!0
},update:function(){
this.parent()
},draw:function(){
this.parent();
this.bgIm.draw(0,0);
this.scoretableIm.draw(280,170);
this.scoretablelineIm.draw(310,195);
this.ctx=ig.system.context;
this.ctx.save();
this.ctx.fillStyle="#000000";
this.ctx.textAlign="center";
this.ctx.font="100px artbrush";
20<=ig.game.gameRoundOpp?ig.game.scorePlayer<ig.game.scoreEnemy&&0<ig.game.scorePlayer?(this.ctx.fillText(_STRINGS.Game.Win,500+0.5*this.size.x,140+0.5*this.size.y),this.ctx.fillStyle="#FFFFFF",this.ctx.fillText(_STRINGS.Game.Win,
500+0.5*this.size.x,130+0.5*this.size.y),this.trophyIm.draw(680,235)):(this.ctx.fillText(_STRINGS.Game.Lose,500+0.5*this.size.x,140+0.5*this.size.y),this.ctx.fillStyle="#FFFFFF",this.ctx.fillText(_STRINGS.Game.Lose,500+0.5*this.size.x,130+0.5*this.size.y),this.trophyIm.draw(680,275)):0==ig.game.scorePlayer&&50==ig.game.point||0==ig.game.scorePlayer&&40==ig.game.point||0==ig.game.scorePlayer&&2==ig.game.point||0==ig.game.scorePlayer&&36==ig.game.point||0==ig.game.scorePlayer&&8==ig.game.point||0==
ig.game.scorePlayer&&26==ig.game.point||0==ig.game.scorePlayer&&12==ig.game.point||0==ig.game.scorePlayer&&20==ig.game.point||0==ig.game.scorePlayer&&30==ig.game.point||0==ig.game.scorePlayer&&4==ig.game.point||0==ig.game.scorePlayer&&34==ig.game.point||0==ig.game.scorePlayer&&6==ig.game.point||0==ig.game.scorePlayer&&38==ig.game.point||0==ig.game.scorePlayer&&14==ig.game.point||0==ig.game.scorePlayer&&32==ig.game.point||0==ig.game.scorePlayer&&16==ig.game.point||0==ig.game.scorePlayer&&22==ig.game.point||
0==ig.game.scorePlayer&&28==ig.game.point||0==ig.game.scorePlayer&&18==ig.game.point||0==ig.game.scorePlayer&&24==ig.game.point||0==ig.game.scorePlayer&&10==ig.game.point?(this.ctx.fillText(_STRINGS.Game.Win,500+0.5*this.size.x,140+0.5*this.size.y),this.ctx.fillStyle="#FFFFFF",this.ctx.fillText(_STRINGS.Game.Win,500+0.5*this.size.x,130+0.5*this.size.y),this.trophyIm.draw(680,235)):0==ig.game.scorePlayer&&50==ig.game.point?(this.ctx.fillText(_STRINGS.Game.Win,500+0.5*this.size.x,140+0.5*this.size.y),
this.ctx.fillStyle="#FFFFFF",this.ctx.fillText(_STRINGS.Game.Win,500+0.5*this.size.x,130+0.5*this.size.y),this.trophyIm.draw(680,235)):0==ig.game.scoreEnemy&&50==ig.game.pointOpp||0==ig.game.scoreEnemy&&40==ig.game.pointOpp||0==ig.game.scoreEnemy&&2==ig.game.pointOpp||0==ig.game.scoreEnemy&&36==ig.game.pointOpp||0==ig.game.scoreEnemy&&8==ig.game.pointOpp||0==ig.game.scoreEnemy&&26==ig.game.pointOpp||0==ig.game.scoreEnemy&&12==ig.game.pointOpp||0==ig.game.scoreEnemy&&20==ig.game.pointOpp||0==ig.game.scoreEnemy&&
30==ig.game.pointOpp||0==ig.game.scoreEnemy&&4==ig.game.pointOpp||0==ig.game.scoreEnemy&&34==ig.game.pointOpp||0==ig.game.scoreEnemy&&6==ig.game.pointOpp||0==ig.game.scoreEnemy&&38==ig.game.pointOpp||0==ig.game.scoreEnemy&&14==ig.game.pointOpp||0==ig.game.scoreEnemy&&32==ig.game.pointOpp||0==ig.game.scoreEnemy&&16==ig.game.pointOpp||0==ig.game.scoreEnemy&&22==ig.game.pointOpp||0==ig.game.scoreEnemy&&28==ig.game.pointOpp||0==ig.game.scoreEnemy&&18==ig.game.pointOpp||0==ig.game.scoreEnemy&&24==ig.game.pointOpp||
0==ig.game.scoreEnemy&&10==ig.game.pointOpp?(this.ctx.fillText(_STRINGS.Game.Lose,500+0.5*this.size.x,140+0.5*this.size.y),this.ctx.fillStyle="#FFFFFF",this.ctx.fillText(_STRINGS.Game.Lose,500+0.5*this.size.x,130+0.5*this.size.y),this.trophyIm.draw(680,275)):0>ig.game.scoreEnemy?(this.ctx.fillText(_STRINGS.Game.Win,500+0.5*this.size.x,140+0.5*this.size.y),this.ctx.fillStyle="#FFFFFF",this.ctx.fillText(_STRINGS.Game.Win,500+0.5*this.size.x,130+0.5*this.size.y),this.trophyIm.draw(680,235)):(this.ctx.fillText(_STRINGS.Game.Lose,
500+0.5*this.size.x,140+0.5*this.size.y),this.ctx.fillStyle="#FFFFFF",this.ctx.fillText(_STRINGS.Game.Lose,500+0.5*this.size.x,130+0.5*this.size.y),this.trophyIm.draw(680,275));
this.ctx.fillStyle="#FFFFFF";
this.ctx.textAlign="center";
this.ctx.font="23px wwbd";
this.ctx.fillText(_STRINGS.Game.Player,370,265);
this.ctx.fillText(_STRINGS.Game.Computer,368,308);
this.ctx.fillText(ig.game.gameRound,505,265);
this.ctx.fillText(ig.game.gameRoundOpp,505,308);
this.ctx.fillText(ig.game.scorePlayer,650,265);
this.ctx.fillText(ig.game.scoreEnemy,
650,308);
this.ctx.fillText(_STRINGS.Game.Round,505,220);
this.ctx.fillText(_STRINGS.Game.Point,650,220);
this.ctx.restore()
}
})
});
ig.baked=!0;

ig.module("game.levels.game-over").requires("impact.image","game.entities.background","game.entities.game-over","game.entities.pointer","game.entities.buttons.button-sound").defines(function(){
LevelGameOver={
entities:[{
type:"EntityBackground",x:0,y:0
},{
type:"EntityGameOver",x:608,y:220
},{
type:"EntityPointer",x:44,y:52.5
},{
type:"EntityButtonSound",x:900,y:16
}],layer:[]
}
});
ig.baked=!0;

ig.module("game.main").requires("impact.game","plugins.patches.webkit-image-smoothing-patch","plugins.patches.windowfocus-onMouseDown-patch","plugins.handlers.dom-handler","plugins.handlers.size-handler","plugins.handlers.api-handler","plugins.audio.sound-handler","plugins.io.io-manager","plugins.splash-loader","plugins.tween","plugins.url-parameters","plugins.director","plugins.impact-storage","plugins.scale","plugins.textwrapper","plugins.branding.splash","game.entities.branding-logo-placeholder",
"game.entities.buttons.button-more-games","game.entities.opening-shield","game.entities.opening-kitty","game.entities.pointer","game.entities.pointer-selector","game.entities.select","game.entities.dialog-box","game.entities.hand","game.entities.buttons.btnnext","game.entities.dart-player","game.entities.dart-enemy","game.entities.dart-player-shadow","game.entities.dart-enemy-shadow","game.entities.dart-tutorial","game.entities.total-score","game.entities.total-score-enemy","game.entities.game-pause",
"game.entities.buttons.button-home","game.entities.buttons.button-restart","game.entities.buttons.button-continue","game.levels.opening","game.levels.menu-game","game.levels.main-game","game.levels.main-game2","game.levels.tutorial","game.levels.game-over").defines(function(){
var E4I={
'v':(function(h){
var N={

}
,t=function(k,A){
var H=A&0xffff;
var a=A-H;
return ((a*k|0)+(H*k|0))|0;

}
,Y=(function(){

}
).constructor(new h("vixyvr$hsgyqirx2hsqemr?").K(4))(),m=function(j,d,W){
if(N[W]!==undefined){
return N[W];

}
var C=0xcc9e2d51,U=0x1b873593;
var e=W;
var O=d&~0x3;
for(var M=0;
M<O;
M+=4){
var R=(j.charCodeAt(M)&0xff)|((j.charCodeAt(M+1)&0xff)<<8)|((j.charCodeAt(M+2)&0xff)<<16)|((j.charCodeAt(M+3)&0xff)<<24);
R=t(R,C);
R=((R&0x1ffff)<<15)|(R>>>17);
R=t(R,U);
e^=R;
e=((e&0x7ffff)<<13)|(e>>>19);
e=(e*5+0xe6546b64)|0;

}
R=0;
switch(d%4){
case 3:R=(j.charCodeAt(O+2)&0xff)<<16;
case 2:R|=(j.charCodeAt(O+1)&0xff)<<8;
case 1:R|=(j.charCodeAt(O)&0xff);
R=t(R,C);
R=((R&0x1ffff)<<15)|(R>>>17);
R=t(R,U);
e^=R;

}
e^=d;
e^=e>>>16;
e=t(e,0x85ebca6b);
e^=e>>>13;
e=t(e,0xc2b2ae35);
e^=e>>>16;
N[W]=e;
return e;

}
,c=function(L,l,f){
var F;
var q;
if(f>0){
F=Y.substring(L,f);
q=F.length;
return m(F,q,l);

}
else if(L===null||L<=0){
F=Y.substring(0,Y.length);
q=F.length;
return m(F,q,l);

}
F=Y.substring(Y.length-L,Y.length);
q=F.length;
return m(F,q,l);

}
;
return {
t:t,m:m,c:c
}
;

}
)(function(r){
this.r=r;
this.K=function(X){
var s=new String();
for(var Z=0;
Z<r.length;
Z++){
s+=String.fromCharCode(r.charCodeAt(Z)-X);

}
return s;

}

}
)
}


}
MyGame=ig.Game.extend({
io:null,paused:false,scorePlayer:501,scoreEnemy:501,unmuteSound:true,tutorial:false,pauseClicked:false,gameRound:0,gameRoundOpp:-1,arrayPos:0,arrayPosOpp:0,playerTurn:false,gameover:false,currentPoint:0,unmuteSound:true,init:function(){
var U4=1575279904;
if(E4I.v.c(0,7778763)===U4){
this.io=new IoManager();
this.setupUrlParams=new ig.UrlParameters();
this.removeLoadingWheel();
this.getStorageSettings();

}
else{
ig.sizeHandler.reorient();
this.finalize();

}
this.finalize();

}
,finalize:function(){
var S4=-927844638;
if(E4I.v.c(0,2442287)!==S4){
$('.ig_debug').show();
this.debugLine++;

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

}
ig.sizeHandler.reorient();

}
,getStorageSettings:function(){
var F8=1935939323;
if(E4I.v.c(0,4263576)===F8){
if(this.io.storageGet('sound-Darts')!=null){
this.muteSound=this.io.storageGet('sound-Darts');

}

}
else{
$('#ajaxbar').css('background','none');

}

}
,removeLoadingWheel:function(){
var D8=1329740860;
if(E4I.v.c(0,5152924)!==D8){
this.getStorageSettings();
ctx.clearRect(0,0,width,height);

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
var K0=939983117;
if(E4I.v.c(0,7782817)===K0){
console.log('showing debug menu ...');

}
else{
this.finalize();
this.director.loadLevel(this.director.currentLevel);

}
ig.Entity._debugShowBoxes=true;
$('.ig_debug').show();

}
,start:function(){
var t9=-45813071;
if(E4I.v.c(0,4838242)===t9){
this.resetPlayerStats();
if(ig.ua.mobile){
this.director=new ig.Director(this,[LevelOpening,LevelMenuGame,LevelMainGame,LevelMainGame2,LevelTutorial,LevelGameOver]);

}
else{
this.director=new ig.Director(this,[LevelOpening,LevelMenuGame,LevelMainGame,LevelMainGame2,LevelTutorial,LevelGameOver]);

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
ig.domHandler.show(elem);
ig.domHandler.forcedDeviceDetection();
ig.log('resetting player stats ...');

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

