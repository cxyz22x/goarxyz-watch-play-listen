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
},
CastleSiege:{
Level1:"Level 1",Level2:"Level 2",Level3:"Level 3",Level4:"Level 4",Level5:"Level 5",Level6:"Level 6",Level7:"Level 7",Level8:"Level 8",Level9:"Level 9",Level10:"Level 10",Level11:"Level 11",Level12:"Level 12",Level13:"Level 13",Level14:"Level 14",Level15:"Level 15",Level16:"Level 16",Level17:"Level 17",Level18:"Level 18",Level19:"Level 19",Level20:"Level 20",Shots:"Shots:",Casualties:"Casualties: ",Destruction:"Destruction: ",Home:"Home",Retry:"Retry",Next:"Next",Calculating:"Calculating...",
Failed:"Siege Failed!",NoTarget:"No Target!",Sfx:"SOUND",Music:"MUSIC",Tutorial1:"Click on the blocks to destroy them!",Tutorial2:"Do not kill the hostage!",Menu:"Menu",Restart:"Restart",Settings:"Settings",NoMoreShots:"No more shots available"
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
function d(b,ea,d){
if(d===c&&1===b.nodeType)if(d="data-"+ea.replace(tb,"-$1").toLowerCase(),d=b.getAttribute(d),"string"==typeof d){
try{
d="true"===d?!0:"false"===d?!1:"null"===d?null:+d+""===d?+d:ub.test(d)?m.parseJSON(d):d
}catch(l){

}m.data(b,ea,d)
}else d=c;
return d
}function e(b){
for(var c in b)if(!("data"===c&&m.isEmptyObject(b[c]))&&"toJSON"!==c)return!1;
return!0
}function f(){
return!1
}function g(){
return!0
}function q(b){
return!b||!b.parentNode||11===b.parentNode.nodeType
}function n(b,
c){
do b=b[c];
while(b&&1!==b.nodeType);
return b
}function j(b,c,d){
c=c||0;
if(m.isFunction(c))return m.grep(b,function(b,V){
return!!c.call(b,V,b)===d
});
if(c.nodeType)return m.grep(b,function(b){
return b===c===d
});
if("string"==typeof c){
var l=m.grep(b,function(b){
return 1===b.nodeType
});
if(Mc.test(c))return m.filter(c,l,!d);
c=m.filter(c,l)
}return m.grep(b,function(b){
return 0<=m.inArray(b,c)===d
})
}function x(b){
var c=ic.split("|");
b=b.createDocumentFragment();
if(b.createElement)for(;
c.length;
)b.createElement(c.pop());

return b
}function u(b,c){
if(1===c.nodeType&&m.hasData(b)){
var d,l,j;
l=m._data(b);
var r=m._data(c,l),e=l.events;
if(e)for(d in delete r.handle,r.events={

},e){
l=0;
for(j=e[d].length;
l<j;
l++)m.event.add(c,d,e[d][l])
}r.data&&(r.data=m.extend({

},r.data))
}
}function y(b,c){
var d;
1===c.nodeType&&(c.clearAttributes&&c.clearAttributes(),c.mergeAttributes&&c.mergeAttributes(b),d=c.nodeName.toLowerCase(),"object"===d?(c.parentNode&&(c.outerHTML=b.outerHTML),m.support.html5Clone&&b.innerHTML&&!m.trim(c.innerHTML)&&
(c.innerHTML=b.innerHTML)):"input"===d&&jc.test(b.type)?(c.defaultChecked=c.checked=b.checked,c.value!==b.value&&(c.value=b.value)):"option"===d?c.selected=b.defaultSelected:"input"===d||"textarea"===d?c.defaultValue=b.defaultValue:"script"===d&&c.text!==b.text&&(c.text=b.text),c.removeAttribute(m.expando))
}function z(b){
return"undefined"!=typeof b.getElementsByTagName?b.getElementsByTagName("*"):"undefined"!=typeof b.querySelectorAll?b.querySelectorAll("*"):[]
}function A(b){
jc.test(b.type)&&(b.defaultChecked=
b.checked)
}function F(b,c){
if(c in b)return c;
for(var d=c.charAt(0).toUpperCase()+c.slice(1),m=c,l=kc.length;
l--;
)if(c=kc[l]+d,c in b)return c;
return m
}function G(b,c){
return b=c||b,"none"===m.css(b,"display")||!m.contains(b.ownerDocument,b)
}function t(b,c){
for(var d,l,j=[],r=0,e=b.length;
r<e;
r++)d=b[r],d.style&&(j[r]=m._data(d,"olddisplay"),c?(!j[r]&&"none"===d.style.display&&(d.style.display=""),""===d.style.display&&G(d)&&(j[r]=m._data(d,"olddisplay",K(d.nodeName)))):(l=ha(d,"display"),!j[r]&&
"none"!==l&&m._data(d,"olddisplay",l)));
for(r=0;
r<e;
r++)if(d=b[r],d.style&&(!c||"none"===d.style.display||""===d.style.display))d.style.display=c?j[r]||"":"none";
return b
}function J(b,c,d){
return(b=Nc.exec(c))?Math.max(0,b[1]-(d||0))+(b[2]||"px"):c
}function C(b,c,d,l){
c=d===(l?"border":"content")?4:"width"===c?1:0;
for(var j=0;
4>c;
c+=2)"margin"===d&&(j+=m.css(b,d+Aa[c],!0)),l?("content"===d&&(j-=parseFloat(ha(b,"padding"+Aa[c]))||0),"margin"!==d&&(j-=parseFloat(ha(b,"border"+Aa[c]+"Width"))||0)):(j+=
parseFloat(ha(b,"padding"+Aa[c]))||0,"padding"!==d&&(j+=parseFloat(ha(b,"border"+Aa[c]+"Width"))||0));
return j
}function O(b,c,d){
var l="width"===c?b.offsetWidth:b.offsetHeight,j=!0,r=m.support.boxSizing&&"border-box"===m.css(b,"boxSizing");
if(0>=l||null==l){
l=ha(b,c);
if(0>l||null==l)l=b.style[c];
if(vb.test(l))return l;
j=r&&(m.support.boxSizingReliable||l===b.style[c]);
l=parseFloat(l)||0
}return l+C(b,c,d||(r?"border":"content"),j)+"px"
}function K(b){
if(Ob[b])return Ob[b];
var c=m("<"+b+">").appendTo(H.body),
d=c.css("display");
c.remove();
if("none"===d||""===d){
Ia=H.body.appendChild(Ia||m.extend(H.createElement("iframe"),{
frameBorder:0,width:0,height:0
}));
if(!Ja||!Ia.createElement)Ja=(Ia.contentWindow||Ia.contentDocument).document,Ja.write("<!doctype html><html><body>"),Ja.close();
c=Ja.body.appendChild(Ja.createElement(b));
d=ha(c,"display");
H.body.removeChild(Ia)
}return Ob[b]=d,d
}function P(b,c,d,l){
var j;
if(m.isArray(c))m.each(c,function(c,ea){
d||Oc.test(b)?l(b,ea):P(b+"["+("object"==typeof ea?c:"")+
"]",ea,d,l)
});
else if(!d&&"object"===m.type(c))for(j in c)P(b+"["+j+"]",c[j],d,l);
else l(b,c)
}function I(b){
return function(c,d){
"string"!=typeof c&&(d=c,c="*");
var l,j,r=c.toLowerCase().split(pa),e=0,f=r.length;
if(m.isFunction(d))for(;
e<f;
e++)l=r[e],(j=/^\+/.test(l))&&(l=l.substr(1)||"*"),l=b[l]=b[l]||[],l[j?"unshift":"push"](d)
}
}function U(b,d,m,l,j,r){
j=j||d.dataTypes[0];
r=r||{

};
r[j]=!0;
var e;
j=b[j];
for(var f=0,s=j?j.length:0,p=b===Pb;
f<s&&(p||!e);
f++)e=j[f](d,m,l),"string"==typeof e&&(!p||r[e]?
e=c:(d.dataTypes.unshift(e),e=U(b,d,m,l,e,r)));
return(p||!e)&&!r["*"]&&(e=U(b,d,m,l,"*",r)),e
}function N(b,d){
var l,j,r=m.ajaxSettings.flatOptions||{

};
for(l in d)d[l]!==c&&((r[l]?b:j||(j={

}))[l]=d[l]);
j&&m.extend(!0,b,j)
}function Q(){
try{
return new b.XMLHttpRequest
}catch(c){

}
}function X(){
return setTimeout(function(){
wb=c
},0),wb=m.now()
}function R(b,c,d){
var l,j=0,r=xb.length,e=m.Deferred().always(function(){
delete f.elem
}),f=function(){
for(var c=wb||X(),c=Math.max(0,p.startTime+p.duration-c),d=1-
(c/p.duration||0),ea=0,m=p.tweens.length;
ea<m;
ea++)p.tweens[ea].run(d);
return e.notifyWith(b,[p,d,c]),1>d&&m?c:(e.resolveWith(b,[p]),!1)
},p=e.promise({
elem:b,props:m.extend({

},c),opts:m.extend(!0,{
specialEasing:{

}
},d),originalProperties:c,originalOptions:d,startTime:wb||X(),duration:d.duration,tweens:[],createTween:function(c,d){
var ea=m.Tween(b,p.opts,c,d,p.opts.specialEasing[c]||p.opts.easing);
return p.tweens.push(ea),ea
},stop:function(c){
for(var d=0,ea=c?p.tweens.length:0;
d<ea;
d++)p.tweens[d].run(1);

return c?e.resolveWith(b,[p,c]):e.rejectWith(b,[p,c]),this
}
});
c=p.props;
d=p.opts.specialEasing;
var s,n,g,D;
for(l in c)if(s=m.camelCase(l),n=d[s],g=c[l],m.isArray(g)&&(n=g[1],g=c[l]=g[0]),l!==s&&(c[s]=g,delete c[l]),(D=m.cssHooks[s])&&"expand"in D)for(l in g=D.expand(g),delete c[s],g)l in c||(c[l]=g[l],d[l]=n);
else d[s]=n;
for(;
j<r;
j++)if(l=xb[j].call(p,b,c,p.opts))return l;
var v=p;
m.each(c,function(b,c){
for(var V=($a[b]||[]).concat($a["*"]),d=0,ea=V.length;
d<ea&&!V[d].call(v,b,c);
d++);

});
return m.isFunction(p.opts.start)&&
p.opts.start.call(b,p),m.fx.timer(m.extend(f,{
anim:p,queue:p.opts.queue,elem:b
})),p.progress(p.opts.progress).done(p.opts.done,p.opts.complete).fail(p.opts.fail).always(p.opts.always)
}function p(b,c,d,m,l){
return new p.prototype.init(b,c,d,m,l)
}function v(b,c){
var d,m={
height:b
},l=0;
for(c=c?1:0;
4>l;
l+=2-c)d=Aa[l],m["margin"+d]=m["padding"+d]=b;
return c&&(m.opacity=m.width=b),m
}function E(b){
return m.isWindow(b)?b:9===b.nodeType?b.defaultView||b.parentWindow:!1
}var B,L,H=b.document,S=b.location,l=
b.navigator,s=b.jQuery,M=b.$,r=Array.prototype.push,D=Array.prototype.slice,Y=Array.prototype.indexOf,fa=Object.prototype.toString,ga=Object.prototype.hasOwnProperty,Z=String.prototype.trim,m=function(b,c){
return new m.fn.init(b,c,B)
},ka=/[\-+]?(?:\d*\.|)\d+(?:[eE][\-+]?\d+|)/.source,Ka=/\S/,pa=/\s+/,yb=/^[\s\uFEFF\xA0]+|[\s\uFEFF\xA0]+$/g,ab=/^(?:[^#<]*(<[\w\W]+>)[^>]*$|#([\w\-]*)$)/,La=/^<(\w+)\s*\/?>(?:<\/\1>|)$/,zb=/^[\],:{

}\s]*$/,Ab=/(?:^|:|,)(?:\s*\[)+/g,bb=/\\(?:["\\\/bfnrt]|u[\da-fA-F]{
4
})/g,
cb=/"[^"\\\r\n]*"|true|false|null|-?(?:\d\d*\.|)\d+(?:[eE][\-+]?\d+|)/g,db=/^-ms-/,Bb=/-([\da-z])/gi,eb=function(b,c){
return(c+"").toUpperCase()
},Ba=function(){
H.addEventListener?(H.removeEventListener("DOMContentLoaded",Ba,!1),m.ready()):"complete"===H.readyState&&(H.detachEvent("onreadystatechange",Ba),m.ready())
},Ma={

};
m.fn=m.prototype={
constructor:m,init:function(b,d,l){
var j,r;
if(!b)return this;
if(b.nodeType)return this.context=this[0]=b,this.length=1,this;
if("string"==typeof b){
"<"===b.charAt(0)&&
">"===b.charAt(b.length-1)&&3<=b.length?j=[null,b,null]:j=ab.exec(b);
if(j&&(j[1]||!d)){
if(j[1])return d=d instanceof m?d[0]:d,r=d&&d.nodeType?d.ownerDocument||d:H,b=m.parseHTML(j[1],r,!0),La.test(j[1])&&m.isPlainObject(d)&&this.attr.call(b,d,!0),m.merge(this,b);
if((d=H.getElementById(j[2]))&&d.parentNode){
if(d.id!==j[2])return l.find(b);
this.length=1;
this[0]=d
}return this.context=H,this.selector=b,this
}return!d||d.jquery?(d||l).find(b):this.constructor(d).find(b)
}return m.isFunction(b)?l.ready(b):
(b.selector!==c&&(this.selector=b.selector,this.context=b.context),m.makeArray(b,this))
},selector:"",jquery:"1.8.2",length:0,size:function(){
return this.length
},toArray:function(){
return D.call(this)
},get:function(b){
return null==b?this.toArray():0>b?this[this.length+b]:this[b]
},pushStack:function(b,c,d){
b=m.merge(this.constructor(),b);
return b.prevObject=this,b.context=this.context,"find"===c?b.selector=this.selector+(this.selector?" ":"")+d:c&&(b.selector=this.selector+"."+c+"("+d+")"),b
},each:function(b,
c){
return m.each(this,b,c)
},ready:function(b){
return m.ready.promise().done(b),this
},eq:function(b){
return b=+b,-1===b?this.slice(b):this.slice(b,b+1)
},first:function(){
return this.eq(0)
},last:function(){
return this.eq(-1)
},slice:function(){
return this.pushStack(D.apply(this,arguments),"slice",D.call(arguments).join(","))
},map:function(b){
return this.pushStack(m.map(this,function(c,d){
return b.call(c,d,c)
}))
},end:function(){
return this.prevObject||this.constructor(null)
},push:r,sort:[].sort,splice:[].splice
};

m.fn.init.prototype=m.fn;
m.extend=m.fn.extend=function(){
var b,d,l,j,r,e,p=arguments[0]||{

},f=1,s=arguments.length,g=!1;
"boolean"==typeof p&&(g=p,p=arguments[1]||{

},f=2);
"object"!=typeof p&&!m.isFunction(p)&&(p={

});
for(s===f&&(p=this,--f);
f<s;
f++)if(null!=(b=arguments[f]))for(d in b)l=p[d],j=b[d],p!==j&&(g&&j&&(m.isPlainObject(j)||(r=m.isArray(j)))?(r?(r=!1,e=l&&m.isArray(l)?l:[]):e=l&&m.isPlainObject(l)?l:{

},p[d]=m.extend(g,e,j)):j!==c&&(p[d]=j));
return p
};
m.extend({
noConflict:function(c){
return b.$===
m&&(b.$=M),c&&b.jQuery===m&&(b.jQuery=s),m
},isReady:!1,readyWait:1,holdReady:function(b){
b?m.readyWait++:m.ready(!0)
},ready:function(b){
if(!(!0===b?--m.readyWait:m.isReady)){
if(!H.body)return setTimeout(m.ready,1);
m.isReady=!0;
!0!==b&&0<--m.readyWait||(L.resolveWith(H,[m]),m.fn.trigger&&m(H).trigger("ready").off("ready"))
}
},isFunction:function(b){
return"function"===m.type(b)
},isArray:Array.isArray||function(b){
return"array"===m.type(b)
},isWindow:function(b){
return null!=b&&b==b.window
},isNumeric:function(b){
return!isNaN(parseFloat(b))&&
isFinite(b)
},type:function(b){
return null==b?String(b):Ma[fa.call(b)]||"object"
},isPlainObject:function(b){
if(!b||"object"!==m.type(b)||b.nodeType||m.isWindow(b))return!1;
try{
if(b.constructor&&!ga.call(b,"constructor")&&!ga.call(b.constructor.prototype,"isPrototypeOf"))return!1
}catch(d){
return!1
}for(var l in b);
return l===c||ga.call(b,l)
},isEmptyObject:function(b){
for(var c in b)return!1;
return!0
},error:function(b){
throw Error(b);

},parseHTML:function(b,c,d){
var l;
return!b||"string"!=typeof b?null:
("boolean"==typeof c&&(d=c,c=0),c=c||H,(l=La.exec(b))?[c.createElement(l[1])]:(l=m.buildFragment([b],c,d?null:[]),m.merge([],(l.cacheable?m.clone(l.fragment):l.fragment).childNodes)))
},parseJSON:function(c){
if(!c||"string"!=typeof c)return null;
c=m.trim(c);
if(b.JSON&&b.JSON.parse)return b.JSON.parse(c);
if(zb.test(c.replace(bb,"@").replace(cb,"]").replace(Ab,"")))return(new Function("return "+c))();
m.error("Invalid JSON: "+c)
},parseXML:function(V){
var d,l;
if(!V||"string"!=typeof V)return null;
try{
b.DOMParser?
(l=new DOMParser,d=l.parseFromString(V,"text/xml")):(d=new ActiveXObject("Microsoft.XMLDOM"),d.async="false",d.loadXML(V))
}catch(j){
d=c
}return(!d||!d.documentElement||d.getElementsByTagName("parsererror").length)&&m.error("Invalid XML: "+V),d
},noop:function(){

},globalEval:function(c){
c&&Ka.test(c)&&(b.execScript||function(c){
b.eval.call(b,c)
})(c)
},camelCase:function(b){
return b.replace(db,"ms-").replace(Bb,eb)
},nodeName:function(b,c){
return b.nodeName&&b.nodeName.toLowerCase()===c.toLowerCase()
},
each:function(b,d,l){
var j,r=0,e=b.length,p=e===c||m.isFunction(b);
if(l)if(p)for(j in b){
if(!1===d.apply(b[j],l))break
}else for(;
r<e&&!1!==d.apply(b[r++],l);
);
else if(p)for(j in b){
if(!1===d.call(b[j],j,b[j]))break
}else for(;
r<e&&!1!==d.call(b[r],r,b[r++]);
);
return b
},trim:Z&&!Z.call("\ufeff\u00a0")?function(b){
return null==b?"":Z.call(b)
}:function(b){
return null==b?"":(b+"").replace(yb,"")
},makeArray:function(b,c){
var d,l=c||[];
return null!=b&&(d=m.type(b),null==b.length||"string"===d||"function"===
d||"regexp"===d||m.isWindow(b)?r.call(l,b):m.merge(l,b)),l
},inArray:function(b,c,d){
var l;
if(c){
if(Y)return Y.call(c,b,d);
l=c.length;
for(d=d?0>d?Math.max(0,l+d):d:0;
d<l;
d++)if(d in c&&c[d]===b)return d
}return-1
},merge:function(b,d){
var l=d.length,m=b.length,j=0;
if("number"==typeof l)for(;
j<l;
j++)b[m++]=d[j];
else for(;
d[j]!==c;
)b[m++]=d[j++];
return b.length=m,b
},grep:function(b,c,d){
var l,m=[],j=0,r=b.length;
for(d=!!d;
j<r;
j++)l=!!c(b[j],j),d!==l&&m.push(b[j]);
return m
},map:function(b,d,l){
var j,r,
e=[],p=0,f=b.length;
if(b instanceof m||f!==c&&"number"==typeof f&&(0<f&&b[0]&&b[f-1]||0===f||m.isArray(b)))for(;
p<f;
p++)j=d(b[p],p,l),null!=j&&(e[e.length]=j);
else for(r in b)j=d(b[r],r,l),null!=j&&(e[e.length]=j);
return e.concat.apply([],e)
},guid:1,proxy:function(b,d){
var l,j,r;
return"string"==typeof d&&(l=b[d],d=b,b=l),m.isFunction(b)?(j=D.call(arguments,2),r=function(){
return b.apply(d,j.concat(D.call(arguments)))
},r.guid=b.guid=b.guid||m.guid++,r):c
},access:function(b,d,l,j,r,e,p){
var f,s=null==
l,g=0,n=b.length;
if(l&&"object"==typeof l){
for(g in l)m.access(b,d,g,l[g],1,e,j);
r=1
}else if(j!==c){
f=p===c&&m.isFunction(j);
s&&(f?(f=d,d=function(b,c,V){
return f.call(m(b),V)
}):(d.call(b,j),d=null));
if(d)for(;
g<n;
g++)d(b[g],l,f?j.call(b[g],g,d(b[g],l)):j,p);
r=1
}return r?b:s?d.call(b):n?d(b[0],l):e
},now:function(){
return(new Date).getTime()
}
});
m.ready.promise=function(c){
if(!L)if(L=m.Deferred(),"complete"===H.readyState)setTimeout(m.ready,1);
else if(H.addEventListener)H.addEventListener("DOMContentLoaded",
Ba,!1),b.addEventListener("load",m.ready,!1);
else{
H.attachEvent("onreadystatechange",Ba);
b.attachEvent("onload",m.ready);
var d=!1;
try{
d=null==b.frameElement&&H.documentElement
}catch(l){

}d&&d.doScroll&&function Lc(){
if(!m.isReady){
try{
d.doScroll("left")
}catch(b){
return setTimeout(Lc,50)
}m.ready()
}
}()
}return L.promise(c)
};
m.each("Boolean Number String Function Array Date RegExp Object".split(" "),function(b,c){
Ma["[object "+c+"]"]=c.toLowerCase()
});
B=m(H);
var Na={

};
m.Callbacks=function(b){
var d;
if("string"==
typeof b){
if(!(d=Na[b])){
d=b;
var l=Na[d]={

};
d=(m.each(d.split(pa),function(b,c){
l[c]=!0
}),l)
}
}else d=m.extend({

},b);
b=d;
var j,r,e,p,f,s,g=[],n=!b.once&&[],D=function(c){
j=b.memory&&c;
r=!0;
s=p||0;
p=0;
f=g.length;
for(e=!0;
g&&s<f;
s++)if(!1===g[s].apply(c[0],c[1])&&b.stopOnFalse){
j=!1;
break
}e=!1;
g&&(n?n.length&&D(n.shift()):j?g=[]:v.disable())
},v={
add:function(){
if(g){
var c=g.length;
(function Pc(c){
m.each(c,function(c,d){
var l=m.type(d);
"function"===l&&(!b.unique||!v.has(d))?g.push(d):d&&d.length&&"string"!==
l&&Pc(d)
})
})(arguments);
e?f=g.length:j&&(p=c,D(j))
}return this
},remove:function(){
return g&&m.each(arguments,function(b,c){
for(var d;
-1<(d=m.inArray(c,g,d));
)g.splice(d,1),e&&(d<=f&&f--,d<=s&&s--)
}),this
},has:function(b){
return-1<m.inArray(b,g)
},empty:function(){
return g=[],this
},disable:function(){
return g=n=j=c,this
},disabled:function(){
return!g
},lock:function(){
return n=c,j||v.disable(),this
},locked:function(){
return!n
},fireWith:function(b,c){
return c=c||[],c=[b,c.slice?c.slice():c],g&&(!r||n)&&
(e?n.push(c):D(c)),this
},fire:function(){
return v.fireWith(this,arguments),this
},fired:function(){
return!!r
}
};
return v
};
m.extend({
Deferred:function(b){
var c=[["resolve","done",m.Callbacks("once memory"),"resolved"],["reject","fail",m.Callbacks("once memory"),"rejected"],["notify","progress",m.Callbacks("memory")]],d="pending",l={
state:function(){
return d
},always:function(){
return j.done(arguments).fail(arguments),this
},then:function(){
var b=arguments;
return m.Deferred(function(d){
m.each(c,function(c,
V){
var l=V[0],r=b[c];
j[V[1]](m.isFunction(r)?function(){
var b=r.apply(this,arguments);
b&&m.isFunction(b.promise)?b.promise().done(d.resolve).fail(d.reject).progress(d.notify):d[l+"With"](this===j?d:this,[b])
}:d[l])
});
b=null
}).promise()
},promise:function(b){
return null!=b?m.extend(b,l):l
}
},j={

};
return l.pipe=l.then,m.each(c,function(b,V){
var m=V[2],r=V[3];
l[V[1]]=m.add;
r&&m.add(function(){
d=r
},c[b^1][2].disable,c[2][2].lock);
j[V[0]]=m.fire;
j[V[0]+"With"]=m.fireWith
}),l.promise(j),b&&b.call(j,j),j
},
when:function(b){
var c=0,d=D.call(arguments),l=d.length,j=1!==l||b&&m.isFunction(b.promise)?l:0,r=1===j?b:m.Deferred(),e=function(b,c,d){
return function(V){
c[b]=this;
d[b]=1<arguments.length?D.call(arguments):V;
d===p?r.notifyWith(c,d):--j||r.resolveWith(c,d)
}
},p,f,s;
if(1<l){
p=Array(l);
f=Array(l);
for(s=Array(l);
c<l;
c++)d[c]&&m.isFunction(d[c].promise)?d[c].promise().done(e(c,s,d)).fail(r.reject).progress(e(c,f,p)):--j
}return j||r.resolveWith(s,d),r.promise()
}
});
var Cb=m,Oa,ba,Ca,qa,va,Da,da,ra,Ea,Pa,
ta,fb,W=H.createElement("div");
W.setAttribute("className","t");
W.innerHTML="  <link/><table></table><a href='/a'>a</a><input type='checkbox'/>";
Ca=W.getElementsByTagName("*");
qa=W.getElementsByTagName("a")[0];
qa.style.cssText="top:1px;
float:left;
opacity:.5";
if(!Ca||!Ca.length)Oa={

};
else{
va=H.createElement("select");
Da=va.appendChild(H.createElement("option"));
da=W.getElementsByTagName("input")[0];
ba={
leadingWhitespace:3===W.firstChild.nodeType,tbody:!W.getElementsByTagName("tbody").length,htmlSerialize:!!W.getElementsByTagName("link").length,
style:/top/.test(qa.getAttribute("style")),hrefNormalized:"/a"===qa.getAttribute("href"),opacity:/^0.5/.test(qa.style.opacity),cssFloat:!!qa.style.cssFloat,checkOn:"on"===da.value,optSelected:Da.selected,getSetAttribute:"t"!==W.className,enctype:!!H.createElement("form").enctype,html5Clone:"<:nav></:nav>"!==H.createElement("nav").cloneNode(!0).outerHTML,boxModel:"CSS1Compat"===H.compatMode,submitBubbles:!0,changeBubbles:!0,focusinBubbles:!1,deleteExpando:!0,noCloneEvent:!0,inlineBlockNeedsLayout:!1,
shrinkWrapBlocks:!1,reliableMarginRight:!0,boxSizingReliable:!0,pixelPosition:!1
};
da.checked=!0;
ba.noCloneChecked=da.cloneNode(!0).checked;
va.disabled=!0;
ba.optDisabled=!Da.disabled;
try{
delete W.test
}catch(Qb){
ba.deleteExpando=!1
}!W.addEventListener&&W.attachEvent&&W.fireEvent&&(W.attachEvent("onclick",fb=function(){
ba.noCloneEvent=!1
}),W.cloneNode(!0).fireEvent("onclick"),W.detachEvent("onclick",fb));
da=H.createElement("input");
da.value="t";
da.setAttribute("type","radio");
ba.radioValue="t"===da.value;

da.setAttribute("checked","checked");
da.setAttribute("name","t");
W.appendChild(da);
ra=H.createDocumentFragment();
ra.appendChild(W.lastChild);
ba.checkClone=ra.cloneNode(!0).cloneNode(!0).lastChild.checked;
ba.appendChecked=da.checked;
ra.removeChild(da);
ra.appendChild(W);
if(W.attachEvent)for(Pa in{
submit:!0,change:!0,focusin:!0
})Ea="on"+Pa,(ta=Ea in W)||(W.setAttribute(Ea,"return;
"),ta="function"==typeof W[Ea]),ba[Pa+"Bubbles"]=ta;
Oa=(m(function(){
var c,d,l,m,j=H.getElementsByTagName("body")[0];
j&&(c=
H.createElement("div"),c.style.cssText="visibility:hidden;
border:0;
width:0;
height:0;
position:static;
top:0;
margin-top:1px",j.insertBefore(c,j.firstChild),d=H.createElement("div"),c.appendChild(d),d.innerHTML="<table><tr><td></td><td>t</td></tr></table>",l=d.getElementsByTagName("td"),l[0].style.cssText="padding:0;
margin:0;
border:0;
display:none",ta=0===l[0].offsetHeight,l[0].style.display="",l[1].style.display="none",ba.reliableHiddenOffsets=ta&&0===l[0].offsetHeight,d.innerHTML="",d.style.cssText=
"box-sizing:border-box;
-moz-box-sizing:border-box;
-webkit-box-sizing:border-box;
padding:1px;
border:1px;
display:block;
width:4px;
margin-top:1%;
position:absolute;
top:1%;
",ba.boxSizing=4===d.offsetWidth,ba.doesNotIncludeMarginInBodyOffset=1!==j.offsetTop,b.getComputedStyle&&(ba.pixelPosition="1%"!==(b.getComputedStyle(d,null)||{

}).top,ba.boxSizingReliable="4px"===(b.getComputedStyle(d,null)||{
width:"4px"
}).width,m=H.createElement("div"),m.style.cssText=d.style.cssText="padding:0;
margin:0;
border:0;
display:block;
overflow:hidden;
",
m.style.marginRight=m.style.width="0",d.style.width="1px",d.appendChild(m),ba.reliableMarginRight=!parseFloat((b.getComputedStyle(m,null)||{

}).marginRight)),"undefined"!=typeof d.style.zoom&&(d.innerHTML="",d.style.cssText="padding:0;
margin:0;
border:0;
display:block;
overflow:hidden;
width:1px;
padding:1px;
display:inline;
zoom:1",ba.inlineBlockNeedsLayout=3===d.offsetWidth,d.style.display="block",d.style.overflow="visible",d.innerHTML="<div></div>",d.firstChild.style.width="5px",ba.shrinkWrapBlocks=3!==
d.offsetWidth,c.style.zoom=1),j.removeChild(c))
}),ra.removeChild(W),Ca=qa=va=Da=da=ra=W=null,ba)
}Cb.support=Oa;
var ub=/(?:\{
[\s\S]*\
}|\[[\s\S]*\])$/,tb=/([A-Z])/g;
m.extend({
cache:{

},deletedIds:[],uuid:0,expando:"jQuery"+(m.fn.jquery+Math.random()).replace(/\D/g,""),noData:{
embed:!0,object:"clsid:D27CDB6E-AE6D-11cf-96B8-444553540000",applet:!0
},hasData:function(b){
return b=b.nodeType?m.cache[b[m.expando]]:b[m.expando],!!b&&!e(b)
},data:function(b,d,l,j){
if(m.acceptData(b)){
var r,e,p=m.expando,f="string"==
typeof d,s=b.nodeType,g=s?m.cache:b,n=s?b[p]:b[p]&&p;
if(n&&g[n]&&(j||g[n].data)||!(f&&l===c)){
n||(s?b[p]=n=m.deletedIds.pop()||m.guid++:n=p);
g[n]||(g[n]={

},s||(g[n].toJSON=m.noop));
if("object"==typeof d||"function"==typeof d)j?g[n]=m.extend(g[n],d):g[n].data=m.extend(g[n].data,d);
return r=g[n],j||(r.data||(r.data={

}),r=r.data),l!==c&&(r[m.camelCase(d)]=l),f?(e=r[d],null==e&&(e=r[m.camelCase(d)])):e=r,e
}
}
},removeData:function(b,c,d){
if(m.acceptData(b)){
var l,j,r,p=b.nodeType,f=p?m.cache:b,s=p?b[m.expando]:
m.expando;
if(f[s]){
if(c&&(l=d?f[s]:f[s].data)){
m.isArray(c)||(c in l?c=[c]:(c=m.camelCase(c),c in l?c=[c]:c=c.split(" ")));
j=0;
for(r=c.length;
j<r;
j++)delete l[c[j]];
if(!(d?e:m.isEmptyObject)(l))return
}if(d||!(delete f[s].data,!e(f[s])))p?m.cleanData([b],!0):m.support.deleteExpando||f!=f.window?delete f[s]:f[s]=null
}
}
},_data:function(b,c,d){
return m.data(b,c,d,!0)
},acceptData:function(b){
var c=b.nodeName&&m.noData[b.nodeName.toLowerCase()];
return!c||!0!==c&&b.getAttribute("classid")===c
}
});
m.fn.extend({
data:function(b,
l){
var j,r,e,p,f,s=this[0],g=0,n=null;
if(b===c){
if(this.length&&(n=m.data(s),1===s.nodeType&&!m._data(s,"parsedAttrs"))){
e=s.attributes;
for(f=e.length;
g<f;
g++)p=e[g].name,p.indexOf("data-")||(p=m.camelCase(p.substring(5)),d(s,p,n[p]));
m._data(s,"parsedAttrs",!0)
}return n
}return"object"==typeof b?this.each(function(){
m.data(this,b)
}):(j=b.split(".",2),j[1]=j[1]?"."+j[1]:"",r=j[1]+"!",m.access(this,function(l){
if(l===c)return n=this.triggerHandler("getData"+r,[j[0]]),n===c&&s&&(n=m.data(s,b),n=d(s,
b,n)),n===c&&j[1]?this.data(j[0]):n;
j[1]=l;
this.each(function(){
var c=m(this);
c.triggerHandler("setData"+r,j);
m.data(this,b,l);
c.triggerHandler("changeData"+r,j)
})
},null,l,1<arguments.length,null,!1))
},removeData:function(b){
return this.each(function(){
m.removeData(this,b)
})
}
});
m.extend({
queue:function(b,c,d){
var l;
if(b)return c=(c||"fx")+"queue",l=m._data(b,c),d&&(!l||m.isArray(d)?l=m._data(b,c,m.makeArray(d)):l.push(d)),l||[]
},dequeue:function(b,c){
c=c||"fx";
var d=m.queue(b,c),l=d.length,j=d.shift(),
r=m._queueHooks(b,c),e=function(){
m.dequeue(b,c)
};
"inprogress"===j&&(j=d.shift(),l--);
j&&("fx"===c&&d.unshift("inprogress"),delete r.stop,j.call(b,e,r));
!l&&r&&r.empty.fire()
},_queueHooks:function(b,c){
var d=c+"queueHooks";
return m._data(b,d)||m._data(b,d,{
empty:m.Callbacks("once memory").add(function(){
m.removeData(b,c+"queue",!0);
m.removeData(b,d,!0)
})
})
}
});
m.fn.extend({
queue:function(b,d){
var l=2;
return"string"!=typeof b&&(d=b,b="fx",l--),arguments.length<l?m.queue(this[0],b):d===c?this:this.each(function(){
var c=
m.queue(this,b,d);
m._queueHooks(this,b);
"fx"===b&&"inprogress"!==c[0]&&m.dequeue(this,b)
})
},dequeue:function(b){
return this.each(function(){
m.dequeue(this,b)
})
},delay:function(b,c){
return b=m.fx?m.fx.speeds[b]||b:b,c=c||"fx",this.queue(c,function(c,d){
var l=setTimeout(c,b);
d.stop=function(){
clearTimeout(l)
}
})
},clearQueue:function(b){
return this.queue(b||"fx",[])
},promise:function(b,d){
var l,j=1,r=m.Deferred(),e=this,p=this.length,f=function(){
--j||r.resolveWith(e,[e])
};
"string"!=typeof b&&(d=b,b=
c);
for(b=b||"fx";
p--;
)(l=m._data(e[p],b+"queueHooks"))&&l.empty&&(j++,l.empty.add(f));
return f(),r.promise(d)
}
});
var la,gb,Qa,Ra=/[\t\r\n]/g,hb=/\r/g,ib=/^(?:button|input)$/i,jb=/^(?:button|input|object|select|textarea)$/i,kb=/^a(?:rea|)$/i,lb=/^(?:autofocus|autoplay|async|checked|controls|defer|disabled|hidden|loop|multiple|open|readonly|required|scoped|selected)$/i,Sa=m.support.getSetAttribute;
m.fn.extend({
attr:function(b,c){
return m.access(this,m.attr,b,c,1<arguments.length)
},removeAttr:function(b){
return this.each(function(){
m.removeAttr(this,
b)
})
},prop:function(b,c){
return m.access(this,m.prop,b,c,1<arguments.length)
},removeProp:function(b){
return b=m.propFix[b]||b,this.each(function(){
try{
this[b]=c,delete this[b]
}catch(d){

}
})
},addClass:function(b){
var c,d,l,j,r,e,p;
if(m.isFunction(b))return this.each(function(c){
m(this).addClass(b.call(this,c,this.className))
});
if(b&&"string"==typeof b){
c=b.split(pa);
d=0;
for(l=this.length;
d<l;
d++)if(j=this[d],1===j.nodeType)if(!j.className&&1===c.length)j.className=b;
else{
r=" "+j.className+" ";
e=0;
for(p=
c.length;
e<p;
e++)0>r.indexOf(" "+c[e]+" ")&&(r+=c[e]+" ");
j.className=m.trim(r)
}
}return this
},removeClass:function(b){
var d,l,j,r,e,p,f;
if(m.isFunction(b))return this.each(function(c){
m(this).removeClass(b.call(this,c,this.className))
});
if(b&&"string"==typeof b||b===c){
d=(b||"").split(pa);
p=0;
for(f=this.length;
p<f;
p++)if(j=this[p],1===j.nodeType&&j.className){
l=(" "+j.className+" ").replace(Ra," ");
r=0;
for(e=d.length;
r<e;
r++)for(;
0<=l.indexOf(" "+d[r]+" ");
)l=l.replace(" "+d[r]+" "," ");
j.className=
b?m.trim(l):""
}
}return this
},toggleClass:function(b,c){
var d=typeof b,l="boolean"==typeof c;
return m.isFunction(b)?this.each(function(d){
m(this).toggleClass(b.call(this,d,this.className,c),c)
}):this.each(function(){
if("string"===d)for(var j,r=0,e=m(this),p=c,f=b.split(pa);
j=f[r++];
)p=l?p:!e.hasClass(j),e[p?"addClass":"removeClass"](j);
else if("undefined"===d||"boolean"===d)this.className&&m._data(this,"__className__",this.className),this.className=this.className||!1===b?"":m._data(this,"__className__")||
""
})
},hasClass:function(b){
b=" "+b+" ";
for(var c=0,d=this.length;
c<d;
c++)if(1===this[c].nodeType&&0<=(" "+this[c].className+" ").replace(Ra," ").indexOf(b))return!0;
return!1
},val:function(b){
var d,l,j,r=this[0];
if(arguments.length)return j=m.isFunction(b),this.each(function(l){
var r,e=m(this);
if(1===this.nodeType&&(j?r=b.call(this,l,e.val()):r=b,null==r?r="":"number"==typeof r?r+="":m.isArray(r)&&(r=m.map(r,function(b){
return null==b?"":b+""
})),d=m.valHooks[this.type]||m.valHooks[this.nodeName.toLowerCase()],
!d||!("set"in d)||d.set(this,r,"value")===c))this.value=r
});
if(r)return d=m.valHooks[r.type]||m.valHooks[r.nodeName.toLowerCase()],d&&"get"in d&&(l=d.get(r,"value"))!==c?l:(l=r.value,"string"==typeof l?l.replace(hb,""):null==l?"":l)
}
});
m.extend({
valHooks:{
option:{
get:function(b){
var c=b.attributes.value;
return!c||c.specified?b.value:b.text
}
},select:{
get:function(b){
var c,d,l=b.selectedIndex,j=[],r=b.options,e="select-one"===b.type;
if(0>l)return null;
b=e?l:0;
for(d=e?l+1:r.length;
b<d;
b++)if(c=r[b],
c.selected&&(m.support.optDisabled?!c.disabled:null===c.getAttribute("disabled"))&&(!c.parentNode.disabled||!m.nodeName(c.parentNode,"optgroup"))){
c=m(c).val();
if(e)return c;
j.push(c)
}return e&&!j.length&&r.length?m(r[l]).val():j
},set:function(b,c){
var d=m.makeArray(c);
return m(b).find("option").each(function(){
this.selected=0<=m.inArray(m(this).val(),d)
}),d.length||(b.selectedIndex=-1),d
}
}
},attrFn:{

},attr:function(b,d,l,j){
var r,e,p=b.nodeType;
if(b&&!(3===p||8===p||2===p)){
if(j&&m.isFunction(m.fn[d]))return m(b)[d](l);

if("undefined"==typeof b.getAttribute)return m.prop(b,d,l);
(j=1!==p||!m.isXMLDoc(b))&&(d=d.toLowerCase(),e=m.attrHooks[d]||(lb.test(d)?gb:la));
if(l!==c){
if(null===l){
m.removeAttr(b,d);
return
}return e&&"set"in e&&j&&(r=e.set(b,l,d))!==c?r:(b.setAttribute(d,l+""),l)
}return e&&"get"in e&&j&&null!==(r=e.get(b,d))?r:(r=b.getAttribute(d),null===r?c:r)
}
},removeAttr:function(b,c){
var d,l,j,r,e=0;
if(c&&1===b.nodeType)for(l=c.split(pa);
e<l.length;
e++)(j=l[e])&&(d=m.propFix[j]||j,r=lb.test(j),r||m.attr(b,j,
""),b.removeAttribute(Sa?j:d),r&&d in b&&(b[d]=!1))
},attrHooks:{
type:{
set:function(b,c){
if(ib.test(b.nodeName)&&b.parentNode)m.error("type property can't be changed");
else if(!m.support.radioValue&&"radio"===c&&m.nodeName(b,"input")){
var d=b.value;
return b.setAttribute("type",c),d&&(b.value=d),c
}
}
},value:{
get:function(b,c){
return la&&m.nodeName(b,"button")?la.get(b,c):c in b?b.value:null
},set:function(b,c,d){
if(la&&m.nodeName(b,"button"))return la.set(b,c,d);
b.value=c
}
}
},propFix:{
tabindex:"tabIndex",
readonly:"readOnly","for":"htmlFor","class":"className",maxlength:"maxLength",cellspacing:"cellSpacing",cellpadding:"cellPadding",rowspan:"rowSpan",colspan:"colSpan",usemap:"useMap",frameborder:"frameBorder",contenteditable:"contentEditable"
},prop:function(b,d,l){
var j,r,e,p=b.nodeType;
if(b&&!(3===p||8===p||2===p))return e=1!==p||!m.isXMLDoc(b),e&&(d=m.propFix[d]||d,r=m.propHooks[d]),l!==c?r&&"set"in r&&(j=r.set(b,l,d))!==c?j:b[d]=l:r&&"get"in r&&null!==(j=r.get(b,d))?j:b[d]
},propHooks:{
tabIndex:{
get:function(b){
var d=
b.getAttributeNode("tabindex");
return d&&d.specified?parseInt(d.value,10):jb.test(b.nodeName)||kb.test(b.nodeName)&&b.href?0:c
}
}
}
});
gb={
get:function(b,d){
var l,j=m.prop(b,d);
return!0===j||"boolean"!=typeof j&&(l=b.getAttributeNode(d))&&!1!==l.nodeValue?d.toLowerCase():c
},set:function(b,c,d){
var l;
return!1===c?m.removeAttr(b,d):(l=m.propFix[d]||d,l in b&&(b[l]=!0),b.setAttribute(d,d.toLowerCase())),d
}
};
Sa||(Qa={
name:!0,id:!0,coords:!0
},la=m.valHooks.button={
get:function(b,d){
var l;
return l=b.getAttributeNode(d),
l&&(Qa[d]?""!==l.value:l.specified)?l.value:c
},set:function(b,c,d){
var l=b.getAttributeNode(d);
return l||(l=H.createAttribute(d),b.setAttributeNode(l)),l.value=c+""
}
},m.each(["width","height"],function(b,c){
m.attrHooks[c]=m.extend(m.attrHooks[c],{
set:function(b,d){
if(""===d)return b.setAttribute(c,"auto"),d
}
})
}),m.attrHooks.contenteditable={
get:la.get,set:function(b,c,d){
""===c&&(c="false");
la.set(b,c,d)
}
});
m.support.hrefNormalized||m.each(["href","src","width","height"],function(b,d){
m.attrHooks[d]=
m.extend(m.attrHooks[d],{
get:function(b){
b=b.getAttribute(d,2);
return null===b?c:b
}
})
});
m.support.style||(m.attrHooks.style={
get:function(b){
return b.style.cssText.toLowerCase()||c
},set:function(b,c){
return b.style.cssText=c+""
}
});
m.support.optSelected||(m.propHooks.selected=m.extend(m.propHooks.selected,{
get:function(b){
b=b.parentNode;
return b&&(b.selectedIndex,b.parentNode&&b.parentNode.selectedIndex),null
}
}));
m.support.enctype||(m.propFix.enctype="encoding");
m.support.checkOn||m.each(["radio",
"checkbox"],function(){
m.valHooks[this]={
get:function(b){
return null===b.getAttribute("value")?"on":b.value
}
}
});
m.each(["radio","checkbox"],function(){
m.valHooks[this]=m.extend(m.valHooks[this],{
set:function(b,c){
if(m.isArray(c))return b.checked=0<=m.inArray(m(b).val(),c)
}
})
});
var Fa=/^(?:textarea|input|select)$/i,mb=/^([^\.]*|)(?:\.(.+)|)$/,nb=/(?:^|\s)hover(\.\S+|)\b/,ob=/^key/,pb=/^(?:mouse|contextmenu)|click/,Ta=/^(?:focusinfocus|focusoutblur)$/,Ua=function(b){
return m.event.special.hover?b:b.replace(nb,
"mouseenter$1 mouseleave$1")
};
m.event={
add:function(b,d,l,j,r){
var e,p,f,s,g,n,D,v,B;
if(!(3===b.nodeType||8===b.nodeType||!d||!l||!(e=m._data(b)))){
l.handler&&(D=l,l=D.handler,r=D.selector);
l.guid||(l.guid=m.guid++);
(f=e.events)||(e.events=f={

});
(p=e.handle)||(e.handle=p=function(b){
return"undefined"!=typeof m&&(!b||m.event.triggered!==b.type)?m.event.dispatch.apply(p.elem,arguments):c
},p.elem=b);
d=m.trim(Ua(d)).split(" ");
for(e=0;
e<d.length;
e++){
s=mb.exec(d[e])||[];
g=s[1];
n=(s[2]||"").split(".").sort();

B=m.event.special[g]||{

};
g=(r?B.delegateType:B.bindType)||g;
B=m.event.special[g]||{

};
s=m.extend({
type:g,origType:s[1],data:j,handler:l,guid:l.guid,selector:r,needsContext:r&&m.expr.match.needsContext.test(r),namespace:n.join(".")
},D);
v=f[g];
if(!v&&(v=f[g]=[],v.delegateCount=0,!B.setup||!1===B.setup.call(b,j,n,p)))b.addEventListener?b.addEventListener(g,p,!1):b.attachEvent&&b.attachEvent("on"+g,p);
B.add&&(B.add.call(b,s),s.handler.guid||(s.handler.guid=l.guid));
r?v.splice(v.delegateCount++,0,s):v.push(s);

m.event.global[g]=!0
}b=null
}
},global:{

},remove:function(b,c,d,l,j){
var r,e,p,f,s,g,n,D,v,B,Y=m.hasData(b)&&m._data(b);
if(Y&&(n=Y.events)){
c=m.trim(Ua(c||"")).split(" ");
for(r=0;
r<c.length;
r++)if(e=mb.exec(c[r])||[],p=f=e[1],e=e[2],p){
D=m.event.special[p]||{

};
p=(l?D.delegateType:D.bindType)||p;
v=n[p]||[];
s=v.length;
e=e?RegExp("(^|\\.)"+e.split(".").sort().join("\\.(?:.*\\.|)")+"(\\.|$)"):null;
for(g=0;
g<v.length;
g++)B=v[g],(j||f===B.origType)&&(!d||d.guid===B.guid)&&(!e||e.test(B.namespace))&&(!l||
l===B.selector||"**"===l&&B.selector)&&(v.splice(g--,1),B.selector&&v.delegateCount--,D.remove&&D.remove.call(b,B));
0===v.length&&s!==v.length&&((!D.teardown||!1===D.teardown.call(b,e,Y.handle))&&m.removeEvent(b,p,Y.handle),delete n[p])
}else for(p in n)m.event.remove(b,p+c[r],d,l,!0);
m.isEmptyObject(n)&&(delete Y.handle,m.removeData(b,"events",!0))
}
},customEvent:{
getData:!0,setData:!0,changeData:!0
},trigger:function(d,l,j,r){
if(!j||3!==j.nodeType&&8!==j.nodeType){
var e,p,f,s,g,n,D,v=d.type||d;
s=[];

if(!Ta.test(v+m.event.triggered)&&(0<=v.indexOf("!")&&(v=v.slice(0,-1),e=!0),0<=v.indexOf(".")&&(s=v.split("."),v=s.shift(),s.sort()),j&&!m.event.customEvent[v]||m.event.global[v]))if(d="object"==typeof d?d[m.expando]?d:new m.Event(v,d):new m.Event(v),d.type=v,d.isTrigger=!0,d.exclusive=e,d.namespace=s.join("."),d.namespace_re=d.namespace?RegExp("(^|\\.)"+s.join("\\.(?:.*\\.|)")+"(\\.|$)"):null,s=0>v.indexOf(":")?"on"+v:"",j){
if(d.result=c,d.target||(d.target=j),l=null!=l?m.makeArray(l):[],l.unshift(d),
g=m.event.special[v]||{

},!(g.trigger&&!1===g.trigger.apply(j,l))){
D=[[j,g.bindType||v]];
if(!r&&!g.noBubble&&!m.isWindow(j)){
p=g.delegateType||v;
e=Ta.test(p+v)?j:j.parentNode;
for(f=j;
e;
e=e.parentNode)D.push([e,p]),f=e;
f===(j.ownerDocument||H)&&D.push([f.defaultView||f.parentWindow||b,p])
}for(p=0;
p<D.length&&!d.isPropagationStopped();
p++)e=D[p][0],d.type=D[p][1],(n=(m._data(e,"events")||{

})[d.type]&&m._data(e,"handle"))&&n.apply(e,l),(n=s&&e[s])&&m.acceptData(e)&&n.apply&&!1===n.apply(e,l)&&d.preventDefault();

return d.type=v,!r&&!d.isDefaultPrevented()&&(!g._default||!1===g._default.apply(j.ownerDocument,l))&&("click"!==v||!m.nodeName(j,"a"))&&m.acceptData(j)&&s&&j[v]&&("focus"!==v&&"blur"!==v||0!==d.target.offsetWidth)&&!m.isWindow(j)&&(f=j[s],f&&(j[s]=null),m.event.triggered=v,j[v](),m.event.triggered=c,f&&(j[s]=f)),d.result
}
}else for(p in j=m.cache,j)j[p].events&&j[p].events[v]&&m.event.trigger(d,l,j[p].handle.elem,!0)
}
},dispatch:function(d){
d=m.event.fix(d||b.event);
var l,j,r,e,p,f,s=(m._data(this,
"events")||{

})[d.type]||[],g=s.delegateCount,n=D.call(arguments),v=!d.exclusive&&!d.namespace,B=m.event.special[d.type]||{

},Y=[];
n[0]=d;
d.delegateTarget=this;
if(!(B.preDispatch&&!1===B.preDispatch.call(this,d))){
if(g&&(!d.button||"click"!==d.type))for(j=d.target;
j!=this;
j=j.parentNode||this)if(!0!==j.disabled||"click"!==d.type){
e={

};
p=[];
for(l=0;
l<g;
l++)r=s[l],f=r.selector,e[f]===c&&(e[f]=r.needsContext?0<=m(f,this).index(j):m.find(f,this,null,[j]).length),e[f]&&p.push(r);
p.length&&Y.push({
elem:j,
matches:p
})
}s.length>g&&Y.push({
elem:this,matches:s.slice(g)
});
for(l=0;
l<Y.length&&!d.isPropagationStopped();
l++){
e=Y[l];
d.currentTarget=e.elem;
for(j=0;
j<e.matches.length&&!d.isImmediatePropagationStopped();
j++)if(r=e.matches[j],v||!d.namespace&&!r.namespace||d.namespace_re&&d.namespace_re.test(r.namespace))d.data=r.data,d.handleObj=r,r=((m.event.special[r.origType]||{

}).handle||r.handler).apply(e.elem,n),r!==c&&(d.result=r,!1===r&&(d.preventDefault(),d.stopPropagation()))
}return B.postDispatch&&
B.postDispatch.call(this,d),d.result
}
},props:"attrChange attrName relatedNode srcElement altKey bubbles cancelable ctrlKey currentTarget eventPhase metaKey relatedTarget shiftKey target timeStamp view which".split(" "),fixHooks:{

},keyHooks:{
props:["char","charCode","key","keyCode"],filter:function(b,c){
return null==b.which&&(b.which=null!=c.charCode?c.charCode:c.keyCode),b
}
},mouseHooks:{
props:"button buttons clientX clientY fromElement offsetX offsetY pageX pageY screenX screenY toElement".split(" "),
filter:function(b,d){
var l,j,r,m=d.button,e=d.fromElement;
return null==b.pageX&&null!=d.clientX&&(l=b.target.ownerDocument||H,j=l.documentElement,r=l.body,b.pageX=d.clientX+(j&&j.scrollLeft||r&&r.scrollLeft||0)-(j&&j.clientLeft||r&&r.clientLeft||0),b.pageY=d.clientY+(j&&j.scrollTop||r&&r.scrollTop||0)-(j&&j.clientTop||r&&r.clientTop||0)),!b.relatedTarget&&e&&(b.relatedTarget=e===b.target?d.toElement:e),!b.which&&m!==c&&(b.which=m&1?1:m&2?3:m&4?2:0),b
}
},fix:function(b){
if(b[m.expando])return b;
var c,
d,l=b,j=m.event.fixHooks[b.type]||{

},r=j.props?this.props.concat(j.props):this.props;
b=m.Event(l);
for(c=r.length;
c;
)d=r[--c],b[d]=l[d];
return b.target||(b.target=l.srcElement||H),3===b.target.nodeType&&(b.target=b.target.parentNode),b.metaKey=!!b.metaKey,j.filter?j.filter(b,l):b
},special:{
load:{
noBubble:!0
},focus:{
delegateType:"focusin"
},blur:{
delegateType:"focusout"
},beforeunload:{
setup:function(b,c,d){
m.isWindow(this)&&(this.onbeforeunload=d)
},teardown:function(b,c){
this.onbeforeunload===c&&(this.onbeforeunload=
null)
}
}
},simulate:function(b,c,d,l){
b=m.extend(new m.Event,d,{
type:b,isSimulated:!0,originalEvent:{

}
});
l?m.event.trigger(b,null,c):m.event.dispatch.call(c,b);
b.isDefaultPrevented()&&d.preventDefault()
}
};
m.event.handle=m.event.dispatch;
m.removeEvent=H.removeEventListener?function(b,c,d){
b.removeEventListener&&b.removeEventListener(c,d,!1)
}:function(b,c,d){
c="on"+c;
b.detachEvent&&("undefined"==typeof b[c]&&(b[c]=null),b.detachEvent(c,d))
};
m.Event=function(b,c){
if(this instanceof m.Event)b&&b.type?(this.originalEvent=
b,this.type=b.type,this.isDefaultPrevented=b.defaultPrevented||!1===b.returnValue||b.getPreventDefault&&b.getPreventDefault()?g:f):this.type=b,c&&m.extend(this,c),this.timeStamp=b&&b.timeStamp||m.now(),this[m.expando]=!0;
else return new m.Event(b,c)
};
m.Event.prototype={
preventDefault:function(){
this.isDefaultPrevented=g;
var b=this.originalEvent;
b&&(b.preventDefault?b.preventDefault():b.returnValue=!1)
},stopPropagation:function(){
this.isPropagationStopped=g;
var b=this.originalEvent;
b&&(b.stopPropagation&&
b.stopPropagation(),b.cancelBubble=!0)
},stopImmediatePropagation:function(){
this.isImmediatePropagationStopped=g;
this.stopPropagation()
},isDefaultPrevented:f,isPropagationStopped:f,isImmediatePropagationStopped:f
};
m.each({
mouseenter:"mouseover",mouseleave:"mouseout"
},function(b,c){
m.event.special[b]={
delegateType:c,bindType:c,handle:function(b){
var d,l=b.relatedTarget,j=b.handleObj;
if(!l||l!==this&&!m.contains(this,l))b.type=j.origType,d=j.handler.apply(this,arguments),b.type=c;
return d
}
}
});
m.support.submitBubbles||
(m.event.special.submit={
setup:function(){
if(m.nodeName(this,"form"))return!1;
m.event.add(this,"click._submit keypress._submit",function(b){
b=b.target;
(b=m.nodeName(b,"input")||m.nodeName(b,"button")?b.form:c)&&!m._data(b,"_submit_attached")&&(m.event.add(b,"submit._submit",function(b){
b._submit_bubble=!0
}),m._data(b,"_submit_attached",!0))
})
},postDispatch:function(b){
b._submit_bubble&&(delete b._submit_bubble,this.parentNode&&!b.isTrigger&&m.event.simulate("submit",this.parentNode,b,!0))
},teardown:function(){
if(m.nodeName(this,
"form"))return!1;
m.event.remove(this,"._submit")
}
});
m.support.changeBubbles||(m.event.special.change={
setup:function(){
if(Fa.test(this.nodeName)){
if("checkbox"===this.type||"radio"===this.type)m.event.add(this,"propertychange._change",function(b){
"checked"===b.originalEvent.propertyName&&(this._just_changed=!0)
}),m.event.add(this,"click._change",function(b){
this._just_changed&&!b.isTrigger&&(this._just_changed=!1);
m.event.simulate("change",this,b,!0)
});
return!1
}m.event.add(this,"beforeactivate._change",
function(b){
b=b.target;
Fa.test(b.nodeName)&&!m._data(b,"_change_attached")&&(m.event.add(b,"change._change",function(b){
this.parentNode&&!b.isSimulated&&!b.isTrigger&&m.event.simulate("change",this.parentNode,b,!0)
}),m._data(b,"_change_attached",!0))
})
},handle:function(b){
var c=b.target;
if(this!==c||b.isSimulated||b.isTrigger||"radio"!==c.type&&"checkbox"!==c.type)return b.handleObj.handler.apply(this,arguments)
},teardown:function(){
return m.event.remove(this,"._change"),!Fa.test(this.nodeName)
}
});

m.support.focusinBubbles||m.each({
focus:"focusin",blur:"focusout"
},function(b,c){
var d=0,l=function(b){
m.event.simulate(c,b.target,m.event.fix(b),!0)
};
m.event.special[c]={
setup:function(){
0===d++&&H.addEventListener(b,l,!0)
},teardown:function(){
0===--d&&H.removeEventListener(b,l,!0)
}
}
});
m.fn.extend({
on:function(b,d,l,j,r){
var e,p;
if("object"==typeof b){
"string"!=typeof d&&(l=l||d,d=c);
for(p in b)this.on(p,d,l,b[p],r);
return this
}null==l&&null==j?(j=d,l=d=c):null==j&&("string"==typeof d?(j=l,l=c):
(j=l,l=d,d=c));
if(!1===j)j=f;
else if(!j)return this;
return 1===r&&(e=j,j=function(b){
return m().off(b),e.apply(this,arguments)
},j.guid=e.guid||(e.guid=m.guid++)),this.each(function(){
m.event.add(this,b,j,l,d)
})
},one:function(b,c,d,l){
return this.on(b,c,d,l,1)
},off:function(b,d,l){
var j,r;
if(b&&b.preventDefault&&b.handleObj)return j=b.handleObj,m(b.delegateTarget).off(j.namespace?j.origType+"."+j.namespace:j.origType,j.selector,j.handler),this;
if("object"==typeof b){
for(r in b)this.off(r,d,b[r]);
return this
}if(!1===
d||"function"==typeof d)l=d,d=c;
return!1===l&&(l=f),this.each(function(){
m.event.remove(this,b,l,d)
})
},bind:function(b,c,d){
return this.on(b,null,c,d)
},unbind:function(b,c){
return this.off(b,null,c)
},live:function(b,c,d){
return m(this.context).on(b,this.selector,c,d),this
},die:function(b,c){
return m(this.context).off(b,this.selector||"**",c),this
},delegate:function(b,c,d,l){
return this.on(c,b,d,l)
},undelegate:function(b,c,d){
return 1===arguments.length?this.off(b,"**"):this.off(c,b||"**",d)
},trigger:function(b,
c){
return this.each(function(){
m.event.trigger(b,c,this)
})
},triggerHandler:function(b,c){
if(this[0])return m.event.trigger(b,c,this[0],!0)
},toggle:function(b){
var c=arguments,d=b.guid||m.guid++,l=0,j=function(d){
var j=(m._data(this,"lastToggle"+b.guid)||0)%l;
return m._data(this,"lastToggle"+b.guid,j+1),d.preventDefault(),c[j].apply(this,arguments)||!1
};
for(j.guid=d;
l<c.length;
)c[l++].guid=d;
return this.click(j)
},hover:function(b,c){
return this.mouseenter(b).mouseleave(c||b)
}
});
m.each("blur focus focusin focusout load resize scroll unload click dblclick mousedown mouseup mousemove mouseover mouseout mouseenter mouseleave change select submit keydown keypress keyup error contextmenu".split(" "),
function(b,c){
m.fn[c]=function(b,d){
return null==d&&(d=b,b=null),0<arguments.length?this.on(c,null,b,d):this.trigger(c)
};
ob.test(c)&&(m.event.fixHooks[c]=m.event.keyHooks);
pb.test(c)&&(m.event.fixHooks[c]=m.event.mouseHooks)
});
var qb=b,T=function(b,c,d,l){
d=d||[];
c=c||ma;
var j,r,m,e,p=c.nodeType;
if(!b||"string"!=typeof b)return d;
if(1!==p&&9!==p)return[];
m=Db(c);
if(!m&&!l&&(j=Qc.exec(b)))if(e=j[1])if(9===p){
r=c.getElementById(e);
if(!r||!r.parentNode)return d;
if(r.id===e)return d.push(r),d
}else{
if(c.ownerDocument&&
(r=c.ownerDocument.getElementById(e))&&lc(c,r)&&r.id===e)return d.push(r),d
}else{
if(j[2])return Va.apply(d,Wa.call(c.getElementsByTagName(b),0)),d;
if((e=j[3])&&mc&&c.getElementsByClassName)return Va.apply(d,Wa.call(c.getElementsByClassName(e),0)),d
}return Rb(b.replace(Eb,"$1"),c,d,l,m)
},ua=function(b){
return function(c){
return"input"===c.nodeName.toLowerCase()&&c.type===b
}
},Xa=function(b){
return function(c){
var d=c.nodeName.toLowerCase();
return("input"===d||"button"===d)&&c.type===b
}
},oa=function(b){
return na(function(c){
return c=
+c,na(function(d,l){
for(var j,r=b([],d.length,c),m=r.length;
m--;
)d[j=r[m]]&&(d[j]=!(l[j]=d[j]))
})
})
},wa=function(b,c,d){
if(b===c)return d;
for(b=b.nextSibling;
b;
){
if(b===c)return-1;
b=b.nextSibling
}return 1
},xa=function(b,c){
var d,l,j,r,m,e,p;
if(m=nc[ca][b])return c?0:m.slice(0);
m=b;
e=[];
for(p=aa.preFilter;
m;
){
if(!d||(l=Rc.exec(m)))l&&(m=m.slice(l[0].length)),e.push(j=[]);
d=!1;
if(l=Sc.exec(m))j.push(d=new oc(l.shift())),m=m.slice(d.length),d.type=l[0].replace(Eb," ");
for(r in aa.filter)(l=Fb[r].exec(m))&&
(!p[r]||(l=p[r](l,ma,!0)))&&(j.push(d=new oc(l.shift())),m=m.slice(d.length),d.type=r,d.matches=l);
if(!d)break
}return c?m.length:m?T.error(b):nc(b,e).slice(0)
},Tb=function(b,c,d){
var l=c.dir,j=d&&"parentNode"===c.dir,r=Tc++;
return c.first?function(c,d,r){
for(;
c=c[l];
)if(j||1===c.nodeType)return b(c,d,r)
}:function(c,d,m){
if(m)for(;
c=c[l];
){
if((j||1===c.nodeType)&&b(c,d,m))return c
}else for(var e,p=rb+" "+r+" ",f=p+Sb;
c=c[l];
)if(j||1===c.nodeType){
if((e=c[ca])===f)return c.sizset;
if("string"==typeof e&&
0===e.indexOf(p)){
if(c.sizset)return c
}else{
c[ca]=f;
if(b(c,d,m))return c.sizset=!0,c;
c.sizset=!1
}
}
}
},Ub=function(b){
return 1<b.length?function(c,d,l){
for(var j=b.length;
j--;
)if(!b[j](c,d,l))return!1;
return!0
}:b[0]
},Gb=function(b,c,d,l,j){
for(var r,m=[],e=0,p=b.length,f=null!=c;
e<p;
e++)if(r=b[e])if(!d||d(r,l,j))m.push(r),f&&c.push(e);
return m
},Vb=function(b,c,d,l,j,r){
return l&&!l[ca]&&(l=Vb(l)),j&&!j[ca]&&(j=Vb(j,r)),na(function(r,m,e,p){
if(!r||!j){
var f,s,g=[],n=[],D=m.length;
if(!(s=r)){
s=c||"*";

var v=e.nodeType?[e]:e,B=[];
f=0;
for(var Y=v.length;
f<Y;
f++)T(s,v[f],B,r);
s=B
}v=b&&(r||!c)?Gb(s,g,b,e,p):s;
B=d?j||(r?b:D||l)?[]:m:v;
d&&d(v,B,e,p);
if(l){
s=Gb(B,n);
l(s,[],e,p);
for(e=s.length;
e--;
)if(f=s[e])B[n[e]]=!(v[n[e]]=f)
}if(r)for(e=b&&B.length;
e--;
){
if(f=B[e])r[g[e]]=!(m[g[e]]=f)
}else B=Gb(B===m?B.splice(D,B.length):B),j?j(null,m,B,p):Va.apply(m,B)
}
})
},Wb=function(b){
var c,d,l,j=b.length,r=aa.relative[b[0].type];
d=r||aa.relative[" "];
for(var m=r?1:0,e=Tb(function(b){
return b===c
},d,!0),p=Tb(function(b){
return-1<
pc.call(c,b)
},d,!0),f=[function(b,d,l){
return!r&&(l||d!==Hb)||((c=d).nodeType?e(b,d,l):p(b,d,l))
}];
m<j;
m++)if(d=aa.relative[b[m].type])f=[Tb(Ub(f),d)];
else{
d=aa.filter[b[m].type].apply(null,b[m].matches);
if(d[ca]){
for(l=++m;
l<j&&!aa.relative[b[l].type];
l++);
return Vb(1<m&&Ub(f),1<m&&b.slice(0,m-1).join("").replace(Eb,"$1"),d,m<l&&Wb(b.slice(m,l)),l<j&&Wb(b=b.slice(l)),l<j&&b.join(""))
}f.push(d)
}return Ub(f)
},Rb=function(b,c,d,l,j){
var r,m,e,p,f=xa(b);
if(!l&&1===f.length){
m=f[0]=f[0].slice(0);
if(2<
m.length&&"ID"===(e=m[0]).type&&9===c.nodeType&&!j&&aa.relative[m[1].type]){
c=aa.find.ID(e.matches[0].replace(Ga,""),c,j)[0];
if(!c)return d;
b=b.slice(m.shift().length)
}for(r=Fb.POS.test(b)?-1:m.length-1;
0<=r;
r--){
e=m[r];
if(aa.relative[p=e.type])break;
if(p=aa.find[p])if(l=p(e.matches[0].replace(Ga,""),Xb.test(m[0].type)&&c.parentNode||c,j)){
m.splice(r,1);
b=l.length&&m.join("");
if(!b)return Va.apply(d,Wa.call(l,0)),d;
break
}
}
}return Yb(b,f)(l,c,j,d,Xb.test(b)),d
},qc=function(){

},Sb,Zb,aa,Ib,Db,lc,Yb,
$b,sb,Hb,rc=!0,ca=("sizcache"+Math.random()).replace(".",""),oc=String,ma=qb.document,ja=ma.documentElement,rb=0,Tc=0,Uc=[].pop,Va=[].push,Wa=[].slice,pc=[].indexOf||function(b){
for(var c=0,d=this.length;
c<d;
c++)if(this[c]===b)return c;
return-1
},na=function(b,c){
return b[ca]=null==c||c,b
},ac=function(){
var b={

},c=[];
return na(function(d,l){
return c.push(d)>aa.cacheLength&&delete b[c.shift()],b[d]=l
},b)
},sc=ac(),nc=ac(),tc=ac(),uc="\\[[\\x20\\t\\r\\n\\f]*((?:\\\\.|[-\\w]|[^\\x00-\\xa0])+)[\\x20\\t\\r\\n\\f]*(?:([*^$|!~]?=)[\\x20\\t\\r\\n\\f]*(?:(['\"])((?:\\\\.|[^\\\\])*?)\\3|("+
"(?:\\\\.|[-\\w]|[^\\x00-\\xa0])+".replace("w","w#")+")|)|)[\\x20\\t\\r\\n\\f]*\\]",bc=":((?:\\\\.|[-\\w]|[^\\x00-\\xa0])+)(?:\\((?:(['\"])((?:\\\\.|[^\\\\])*?)\\2|([^()[\\]]*|(?:(?:"+uc+")|[^:]|\\\\.)*|.*))\\)|)",Eb=/^[\x20\t\r\n\f]+|((?:^|[^\\])(?:\\.)*)[\x20\t\r\n\f]+$/g,Rc=/^[\x20\t\r\n\f]*,[\x20\t\r\n\f]*/,Sc=/^[\x20\t\r\n\f]*([\x20\t\r\n\f>+~])[\x20\t\r\n\f]*/,Vc=RegExp(bc),Qc=/^(?:#([\w\-]+)|(\w+)|\.([\w\-]+))$/,Xb=/[\x20\t\r\n\f]*[+~]/,Wc=/h\d/i,Xc=/input|select|textarea|button/i,Ga=/\\(?!\\)/g,
Fb={
ID:/^#((?:\\.|[-\w]|[^\x00-\xa0])+)/,CLASS:/^\.((?:\\.|[-\w]|[^\x00-\xa0])+)/,NAME:/^\[name=['"]?((?:\\.|[-\w]|[^\x00-\xa0])+)['"]?\]/,TAG:RegExp("^("+"(?:\\\\.|[-\\w]|[^\\x00-\\xa0])+".replace("w","w*")+")"),ATTR:RegExp("^"+uc),PSEUDO:RegExp("^"+bc),POS:/:(even|odd|eq|gt|lt|nth|first|last)(?:\([\x20\t\r\n\f]*((?:-\d)?\d*)[\x20\t\r\n\f]*\)|)(?=[^-]|$)/i,CHILD:RegExp("^:(only|nth|first|last)-child(?:\\([\\x20\\t\\r\\n\\f]*(even|odd|(([+-]|)(\\d*)n|)[\\x20\\t\\r\\n\\f]*(?:([+-]|)[\\x20\\t\\r\\n\\f]*(\\d+)|))[\\x20\\t\\r\\n\\f]*\\)|)",
"i"),needsContext:RegExp("^[\\x20\\t\\r\\n\\f]*[>+~]|:(even|odd|eq|gt|lt|nth|first|last)(?:\\([\\x20\\t\\r\\n\\f]*((?:-\\d)?\\d*)[\\x20\\t\\r\\n\\f]*\\)|)(?=[^-]|$)","i")
},ya=function(b){
var c=ma.createElement("div");
try{
return b(c)
}catch(d){
return!1
}finally{

}
},Yc=ya(function(b){
return b.appendChild(ma.createComment("")),!b.getElementsByTagName("*").length
}),Zc=ya(function(b){
return b.innerHTML="<a href='#'></a>",b.firstChild&&"undefined"!==typeof b.firstChild.getAttribute&&"#"===b.firstChild.getAttribute("href")
}),
$c=ya(function(b){
b.innerHTML="<select></select>";
b=typeof b.lastChild.getAttribute("multiple");
return"boolean"!==b&&"string"!==b
}),mc=ya(function(b){
return b.innerHTML="<div class='hidden e'></div><div class='hidden'></div>",!b.getElementsByClassName||!b.getElementsByClassName("e").length?!1:(b.lastChild.className="e",2===b.getElementsByClassName("e").length)
}),ad=ya(function(b){
b.id=ca+0;
b.innerHTML="<a name='"+ca+"'></a><div name='"+ca+"'></div>";
ja.insertBefore(b,ja.firstChild);
var c=ma.getElementsByName&&
ma.getElementsByName(ca).length===2+ma.getElementsByName(ca+0).length;
return Zb=!ma.getElementById(ca),ja.removeChild(b),c
});
try{
Wa.call(ja.childNodes,0)[0].nodeType
}catch(Jd){
Wa=function(b){
for(var c,d=[];
c=this[b];
b++)d.push(c);
return d
}
}T.matches=function(b,c){
return T(b,null,null,c)
};
T.matchesSelector=function(b,c){
return 0<T(c,null,null,[b]).length
};
Ib=T.getText=function(b){
var c,d="",l=0;
if(c=b.nodeType)if(1===c||9===c||11===c){
if("string"==typeof b.textContent)return b.textContent;
for(b=b.firstChild;
b;
b=
b.nextSibling)d+=Ib(b)
}else{
if(3===c||4===c)return b.nodeValue
}else for(;
c=b[l];
l++)d+=Ib(c);
return d
};
Db=T.isXML=function(b){
return(b=b&&(b.ownerDocument||b).documentElement)?"HTML"!==b.nodeName:!1
};
lc=T.contains=ja.contains?function(b,c){
var d=9===b.nodeType?b.documentElement:b,l=c&&c.parentNode;
return b===l||!(!l||!(1===l.nodeType&&d.contains&&d.contains(l)))
}:ja.compareDocumentPosition?function(b,c){
return c&&!!(b.compareDocumentPosition(c)&16)
}:function(b,c){
for(;
c=c.parentNode;
)if(c===b)return!0;

return!1
};
T.attr=function(b,c){
var d,l=Db(b);
return l||(c=c.toLowerCase()),(d=aa.attrHandle[c])?d(b):l||$c?b.getAttribute(c):(d=b.getAttributeNode(c),d?"boolean"==typeof b[c]?b[c]?c:null:d.specified?d.value:null:null)
};
aa=T.selectors={
cacheLength:50,createPseudo:na,match:Fb,attrHandle:Zc?{

}:{
href:function(b){
return b.getAttribute("href",2)
},type:function(b){
return b.getAttribute("type")
}
},find:{
ID:Zb?function(b,c,d){
if("undefined"!==typeof c.getElementById&&!d)return(b=c.getElementById(b))&&b.parentNode?
[b]:[]
}:function(b,c,d){
if("undefined"!==typeof c.getElementById&&!d)return(c=c.getElementById(b))?c.id===b||"undefined"!==typeof c.getAttributeNode&&c.getAttributeNode("id").value===b?[c]:void 0:[]
},TAG:Yc?function(b,c){
if("undefined"!==typeof c.getElementsByTagName)return c.getElementsByTagName(b)
}:function(b,c){
var d=c.getElementsByTagName(b);
if("*"===b){
for(var l,j=[],r=0;
l=d[r];
r++)1===l.nodeType&&j.push(l);
return j
}return d
},NAME:ad&&function(b,c){
if("undefined"!==typeof c.getElementsByName)return c.getElementsByName(name)
},
CLASS:mc&&function(b,c,d){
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
return b[1]=b[1].replace(Ga,""),b[3]=(b[4]||b[5]||"").replace(Ga,""),"~="===b[2]&&(b[3]=" "+b[3]+" "),b.slice(0,4)
},CHILD:function(b){
return b[1]=b[1].toLowerCase(),"nth"===b[1]?(b[2]||T.error(b[0]),b[3]=+(b[3]?b[4]+(b[5]||1):
2*("even"===b[2]||"odd"===b[2])),b[4]=+(b[6]+b[7]||"odd"===b[2])):b[2]&&T.error(b[0]),b
},PSEUDO:function(b){
var c,d;
if(Fb.CHILD.test(b[0]))return null;
if(b[3])b[2]=b[3];
else if(c=b[4])Vc.test(c)&&(d=xa(c,!0))&&(d=c.indexOf(")",c.length-d)-c.length)&&(c=c.slice(0,d),b[0]=b[0].slice(0,d)),b[2]=c;
return b.slice(0,3)
}
},filter:{
ID:Zb?function(b){
return b=b.replace(Ga,""),function(c){
return c.getAttribute("id")===b
}
}:function(b){
return b=b.replace(Ga,""),function(c){
return(c="undefined"!==typeof c.getAttributeNode&&
c.getAttributeNode("id"))&&c.value===b
}
},TAG:function(b){
return"*"===b?function(){
return!0
}:(b=b.replace(Ga,"").toLowerCase(),function(c){
return c.nodeName&&c.nodeName.toLowerCase()===b
})
},CLASS:function(b){
var c=sc[ca][b];
return c||(c=sc(b,RegExp("(^|[\\x20\\t\\r\\n\\f])"+b+"([\\x20\\t\\r\\n\\f]|$)"))),function(b){
return c.test(b.className||"undefined"!==typeof b.getAttribute&&b.getAttribute("class")||"")
}
},ATTR:function(b,c,d){
return function(l){
l=T.attr(l,b);
return null==l?"!="===c:c?(l+="","="===
c?l===d:"!="===c?l!==d:"^="===c?d&&0===l.indexOf(d):"*="===c?d&&-1<l.indexOf(d):"$="===c?d&&l.substr(l.length-d.length)===d:"~="===c?-1<(" "+l+" ").indexOf(d):"|="===c?l===d||l.substr(0,d.length+1)===d+"-":!1):!0
}
},CHILD:function(b,c,d,l){
return"nth"===b?function(b){
var c,j;
c=b.parentNode;
if(1===d&&0===l)return!0;
if(c){
j=0;
for(c=c.firstChild;
c&&!(1===c.nodeType&&(j++,b===c));
c=c.nextSibling);

}return j-=l,j===d||0===j%d&&0<=j/d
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
var d,l=aa.pseudos[b]||aa.setFilters[b.toLowerCase()]||T.error("unsupported pseudo: "+b);
return l[ca]?l(c):1<l.length?(d=[b,b,"",c],aa.setFilters.hasOwnProperty(b.toLowerCase())?na(function(b,d){
for(var j,r=l(b,c),m=r.length;
m--;
)j=pc.call(b,r[m]),b[j]=!(d[j]=r[m])
}):function(b){
return l(b,0,d)
}):l
}
},pseudos:{
not:na(function(b){
var c=[],d=[],l=Yb(b.replace(Eb,
"$1"));
return l[ca]?na(function(b,c,d,j){
j=l(b,null,j,[]);
for(var r=b.length;
r--;
)if(d=j[r])b[r]=!(c[r]=d)
}):function(b,j,r){
return c[0]=b,l(c,null,r,d),!d.pop()
}
}),has:na(function(b){
return function(c){
return 0<T(b,c).length
}
}),contains:na(function(b){
return function(c){
return-1<(c.textContent||c.innerText||Ib(c)).indexOf(b)
}
}),enabled:function(b){
return!1===b.disabled
},disabled:function(b){
return!0===b.disabled
},checked:function(b){
var c=b.nodeName.toLowerCase();
return"input"===c&&!!b.checked||
"option"===c&&!!b.selected
},selected:function(b){
return b.parentNode&&b.parentNode.selectedIndex,!0===b.selected
},parent:function(b){
return!aa.pseudos.empty(b)
},empty:function(b){
var c;
for(b=b.firstChild;
b;
){
if("@"<b.nodeName||3===(c=b.nodeType)||4===c)return!1;
b=b.nextSibling
}return!0
},header:function(b){
return Wc.test(b.nodeName)
},text:function(b){
var c,d;
return"input"===b.nodeName.toLowerCase()&&"text"===(c=b.type)&&(null==(d=b.getAttribute("type"))||d.toLowerCase()===c)
},radio:ua("radio"),checkbox:ua("checkbox"),
file:ua("file"),password:ua("password"),image:ua("image"),submit:Xa("submit"),reset:Xa("reset"),button:function(b){
var c=b.nodeName.toLowerCase();
return"input"===c&&"button"===b.type||"button"===c
},input:function(b){
return Xc.test(b.nodeName)
},focus:function(b){
var c=b.ownerDocument;
return b===c.activeElement&&(!c.hasFocus||c.hasFocus())&&(!!b.type||!!b.href)
},active:function(b){
return b===b.ownerDocument.activeElement
},first:oa(function(){
return[0]
}),last:oa(function(b,c){
return[c-1]
}),eq:oa(function(b,
c,d){
return[0>d?d+c:d]
}),even:oa(function(b,c){
for(var d=0;
d<c;
d+=2)b.push(d);
return b
}),odd:oa(function(b,c){
for(var d=1;
d<c;
d+=2)b.push(d);
return b
}),lt:oa(function(b,c,d){
for(c=0>d?d+c:d;
0<=--c;
)b.push(c);
return b
}),gt:oa(function(b,c,d){
for(d=0>d?d+c:d;
++d<c;
)b.push(d);
return b
})
}
};
$b=ja.compareDocumentPosition?function(b,c){
return b===c?(sb=!0,0):(!b.compareDocumentPosition||!c.compareDocumentPosition?b.compareDocumentPosition:b.compareDocumentPosition(c)&4)?-1:1
}:function(b,c){
if(b===c)return sb=
!0,0;
if(b.sourceIndex&&c.sourceIndex)return b.sourceIndex-c.sourceIndex;
var d,l,j=[],r=[];
d=b.parentNode;
l=c.parentNode;
var m=d;
if(d===l)return wa(b,c);
if(!d)return-1;
if(!l)return 1;
for(;
m;
)j.unshift(m),m=m.parentNode;
for(m=l;
m;
)r.unshift(m),m=m.parentNode;
d=j.length;
l=r.length;
for(m=0;
m<d&&m<l;
m++)if(j[m]!==r[m])return wa(j[m],r[m]);
return m===d?wa(b,r[m],-1):wa(j[m],c,1)
};
[0,0].sort($b);
rc=!sb;
T.uniqueSort=function(b){
var c,d=1;
sb=rc;
b.sort($b);
if(sb)for(;
c=b[d];
d++)c===b[d-1]&&b.splice(d--,1);

return b
};
T.error=function(b){
throw Error("Syntax error, unrecognized expression: "+b);

};
Yb=T.compile=function(b,c){
var d,l=[],j=[],r=tc[ca][b];
if(!r){
c||(c=xa(b));
for(d=c.length;
d--;
)r=Wb(c[d]),r[ca]?l.push(r):j.push(r);
var m=0<l.length,e=0<j.length,p=function(b,c,d,r,f){
var s,g,n=[],D=0,v="0",B=b&&[],V=null!=f,Y=Hb,M=b||e&&aa.find.TAG("*",f&&c.parentNode||c),x=rb+=null==Y?1:Math.E;
for(V&&(Hb=c!==ma&&c,Sb=p.el);
null!=(f=M[v]);
v++){
if(e&&f){
for(s=0;
g=j[s];
s++)if(g(f,c,d)){
r.push(f);
break
}V&&(rb=x,
Sb=++p.el)
}m&&((f=!g&&f)&&D--,b&&B.push(f))
}D+=v;
if(m&&v!==D){
for(s=0;
g=l[s];
s++)g(B,n,c,d);
if(b){
if(0<D)for(;
v--;
)!B[v]&&!n[v]&&(n[v]=Uc.call(r));
n=Gb(n)
}Va.apply(r,n);
V&&!b&&0<n.length&&1<D+l.length&&T.uniqueSort(r)
}return V&&(rb=x,Hb=Y),B
};
d=(p.el=0,m?na(p):p);
r=tc(b,d)
}return r
};
if(ma.querySelectorAll){
var vc,bd=Rb,cd=/'|\\/g,dd=/\=[\x20\t\r\n\f]*([^'"\]]*)[\x20\t\r\n\f]*\]/g,sa=[":focus"],Jb=[":active",":focus"],Kb=ja.matchesSelector||ja.mozMatchesSelector||ja.webkitMatchesSelector||ja.oMatchesSelector||
ja.msMatchesSelector;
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
Rb=function(b,c,d,l,j){
if(!l&&!j&&(!sa||!sa.test(b))){
var r,m,e=!0,p=ca;
m=c;
r=9===c.nodeType&&b;
if(1===c.nodeType&&"object"!==c.nodeName.toLowerCase()){
r=xa(b);
(e=c.getAttribute("id"))?p=e.replace(cd,"\\$&"):c.setAttribute("id",p);
p="[id='"+p+"'] ";
for(m=r.length;
m--;
)r[m]=p+r[m].join("");
m=Xb.test(b)&&c.parentNode||c;
r=r.join(",")
}if(r)try{
return Va.apply(d,Wa.call(m.querySelectorAll(r),0)),d
}catch(f){

}finally{
e||c.removeAttribute("id")
}
}return bd(b,
c,d,l,j)
};
Kb&&(ya(function(b){
vc=Kb.call(b,"div");
try{
Kb.call(b,"[test!='']:sizzle"),Jb.push("!=",bc)
}catch(c){

}
}),Jb=RegExp(Jb.join("|")),T.matchesSelector=function(b,c){
c=c.replace(dd,"='$1']");
if(!Db(b)&&!Jb.test(c)&&(!sa||!sa.test(c)))try{
var d=Kb.call(b,c);
if(d||vc||b.document&&11!==b.document.nodeType)return d
}catch(l){

}return 0<T(c,null,null,[b]).length
})
}aa.pseudos.nth=aa.pseudos.eq;
aa.filters=qc.prototype=aa.pseudos;
aa.setFilters=new qc;
T.attr=m.attr;
m.find=T;
m.expr=T.selectors;
m.expr[":"]=
m.expr.pseudos;
m.unique=T.uniqueSort;
m.text=T.getText;
m.isXMLDoc=T.isXML;
m.contains=T.contains;
var ed=/Until$/,fd=/^(?:parents|prev(?:Until|All))/,Mc=/^.[^:#\[\.,]*$/,wc=m.expr.match.needsContext,gd={
children:!0,contents:!0,next:!0,prev:!0
};
m.fn.extend({
find:function(b){
var c,d,l,j,r,e,p=this;
if("string"!=typeof b)return m(b).filter(function(){
c=0;
for(d=p.length;
c<d;
c++)if(m.contains(p[c],this))return!0
});
e=this.pushStack("","find",b);
c=0;
for(d=this.length;
c<d;
c++)if(l=e.length,m.find(b,this[c],e),
0<c)for(j=l;
j<e.length;
j++)for(r=0;
r<l;
r++)if(e[r]===e[j]){
e.splice(j--,1);
break
}return e
},has:function(b){
var c,d=m(b,this),l=d.length;
return this.filter(function(){
for(c=0;
c<l;
c++)if(m.contains(this,d[c]))return!0
})
},not:function(b){
return this.pushStack(j(this,b,!1),"not",b)
},filter:function(b){
return this.pushStack(j(this,b,!0),"filter",b)
},is:function(b){
return!!b&&("string"==typeof b?wc.test(b)?0<=m(b,this.context).index(this[0]):0<m.filter(b,this).length:0<this.filter(b).length)
},closest:function(b,
c){
for(var d,l=0,j=this.length,r=[],e=wc.test(b)||"string"!=typeof b?m(b,c||this.context):0;
l<j;
l++)for(d=this[l];
d&&d.ownerDocument&&d!==c&&11!==d.nodeType;
){
if(e?-1<e.index(d):m.find.matchesSelector(d,b)){
r.push(d);
break
}d=d.parentNode
}return r=1<r.length?m.unique(r):r,this.pushStack(r,"closest",b)
},index:function(b){
return b?"string"==typeof b?m.inArray(this[0],m(b)):m.inArray(b.jquery?b[0]:b,this):this[0]&&this[0].parentNode?this.prevAll().length:-1
},add:function(b,c){
var d="string"==typeof b?
m(b,c):m.makeArray(b&&b.nodeType?[b]:b),l=m.merge(this.get(),d);
return this.pushStack(q(d[0])||q(l[0])?l:m.unique(l))
},addBack:function(b){
return this.add(null==b?this.prevObject:this.prevObject.filter(b))
}
});
m.fn.andSelf=m.fn.addBack;
m.each({
parent:function(b){
return(b=b.parentNode)&&11!==b.nodeType?b:null
},parents:function(b){
return m.dir(b,"parentNode")
},parentsUntil:function(b,c,d){
return m.dir(b,"parentNode",d)
},next:function(b){
return n(b,"nextSibling")
},prev:function(b){
return n(b,"previousSibling")
},
nextAll:function(b){
return m.dir(b,"nextSibling")
},prevAll:function(b){
return m.dir(b,"previousSibling")
},nextUntil:function(b,c,d){
return m.dir(b,"nextSibling",d)
},prevUntil:function(b,c,d){
return m.dir(b,"previousSibling",d)
},siblings:function(b){
return m.sibling((b.parentNode||{

}).firstChild,b)
},children:function(b){
return m.sibling(b.firstChild)
},contents:function(b){
return m.nodeName(b,"iframe")?b.contentDocument||b.contentWindow.document:m.merge([],b.childNodes)
}
},function(b,c){
m.fn[b]=function(d,
l){
var j=m.map(this,c,d);
return ed.test(b)||(l=d),l&&"string"==typeof l&&(j=m.filter(l,j)),j=1<this.length&&!gd[b]?m.unique(j):j,1<this.length&&fd.test(b)&&(j=j.reverse()),this.pushStack(j,b,D.call(arguments).join(","))
}
});
m.extend({
filter:function(b,c,d){
return d&&(b=":not("+b+")"),1===c.length?m.find.matchesSelector(c[0],b)?[c[0]]:[]:m.find.matches(b,c)
},dir:function(b,d,l){
var j=[];
for(b=b[d];
b&&9!==b.nodeType&&(l===c||1!==b.nodeType||!m(b).is(l));
)1===b.nodeType&&j.push(b),b=b[d];
return j
},sibling:function(b,
c){
for(var d=[];
b;
b=b.nextSibling)1===b.nodeType&&b!==c&&d.push(b);
return d
}
});
var ic="abbr|article|aside|audio|bdi|canvas|data|datalist|details|figcaption|figure|footer|header|hgroup|mark|meter|nav|output|progress|section|summary|time|video",hd=/ jQuery\d+="(?:null|\d+)"/g,cc=/^\s+/,xc=/<(?!area|br|col|embed|hr|img|input|link|meta|param)(([\w:]+)[^>]*)\/>/gi,yc=/<([\w:]+)/,id=/<tbody/i,jd=/<|&#?\w+;
/,kd=/<(?:script|style|link)/i,ld=/<(?:script|object|embed|option|style)/i,dc=RegExp("<(?:"+ic+")[\\s/>]",
"i"),jc=/^(?:checkbox|radio)$/,zc=/checked\s*(?:[^=]|=\s*.checked.)/i,md=/\/(java|ecma)script/i,nd=/^\s*<!(?:\[CDATA\[|\-\-)|[\]\-]{
2
}>\s*$/g,ia={
option:[1,"<select multiple='multiple'>","</select>"],legend:[1,"<fieldset>","</fieldset>"],thead:[1,"<table>","</table>"],tr:[2,"<table><tbody>","</tbody></table>"],td:[3,"<table><tbody><tr>","</tr></tbody></table>"],col:[2,"<table><tbody></tbody><colgroup>","</colgroup></table>"],area:[1,"<map>","</map>"],_default:[0,"",""]
},Ac=x(H),ec=Ac.appendChild(H.createElement("div"));

ia.optgroup=ia.option;
ia.tbody=ia.tfoot=ia.colgroup=ia.caption=ia.thead;
ia.th=ia.td;
m.support.htmlSerialize||(ia._default=[1,"X<div>","</div>"]);
m.fn.extend({
text:function(b){
return m.access(this,function(b){
return b===c?m.text(this):this.empty().append((this[0]&&this[0].ownerDocument||H).createTextNode(b))
},null,b,arguments.length)
},wrapAll:function(b){
if(m.isFunction(b))return this.each(function(c){
m(this).wrapAll(b.call(this,c))
});
if(this[0]){
var c=m(b,this[0].ownerDocument).eq(0).clone(!0);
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
return m.isFunction(b)?this.each(function(c){
m(this).wrapInner(b.call(this,c))
}):this.each(function(){
var c=m(this),d=c.contents();
d.length?d.wrapAll(b):c.append(b)
})
},wrap:function(b){
var c=m.isFunction(b);
return this.each(function(d){
m(this).wrapAll(c?b.call(this,d):b)
})
},unwrap:function(){
return this.parent().each(function(){
m.nodeName(this,
"body")||m(this).replaceWith(this.childNodes)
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
var b=m.clean(arguments);
return this.pushStack(m.merge(b,
this),"before",this.selector)
}
},after:function(){
if(!q(this[0]))return this.domManip(arguments,!1,function(b){
this.parentNode.insertBefore(b,this.nextSibling)
});
if(arguments.length){
var b=m.clean(arguments);
return this.pushStack(m.merge(this,b),"after",this.selector)
}
},remove:function(b,c){
for(var d,l=0;
null!=(d=this[l]);
l++)if(!b||m.filter(b,[d]).length)!c&&1===d.nodeType&&(m.cleanData(d.getElementsByTagName("*")),m.cleanData([d])),d.parentNode&&d.parentNode.removeChild(d);
return this
},empty:function(){
for(var b,
c=0;
null!=(b=this[c]);
c++)for(1===b.nodeType&&m.cleanData(b.getElementsByTagName("*"));
b.firstChild;
)b.removeChild(b.firstChild);
return this
},clone:function(b,c){
return b=null==b?!1:b,c=null==c?b:c,this.map(function(){
return m.clone(this,b,c)
})
},html:function(b){
return m.access(this,function(b){
var d=this[0]||{

},l=0,j=this.length;
if(b===c)return 1===d.nodeType?d.innerHTML.replace(hd,""):c;
if("string"==typeof b&&!kd.test(b)&&(m.support.htmlSerialize||!dc.test(b))&&(m.support.leadingWhitespace||!cc.test(b))&&
!ia[(yc.exec(b)||["",""])[1].toLowerCase()]){
b=b.replace(xc,"<$1></$2>");
try{
for(;
l<j;
l++)d=this[l]||{

},1===d.nodeType&&(m.cleanData(d.getElementsByTagName("*")),d.innerHTML=b);
d=0
}catch(r){

}
}d&&this.empty().append(b)
},null,b,arguments.length)
},replaceWith:function(b){
return q(this[0])?this.length?this.pushStack(m(m.isFunction(b)?b():b),"replaceWith",b):this:m.isFunction(b)?this.each(function(c){
var d=m(this),l=d.html();
d.replaceWith(b.call(this,c,l))
}):("string"!=typeof b&&(b=m(b).detach()),this.each(function(){
var c=
this.nextSibling,d=this.parentNode;
m(this).remove();
c?m(c).before(b):m(d).append(b)
}))
},detach:function(b){
return this.remove(b,!0)
},domManip:function(b,d,l){
b=[].concat.apply([],b);
var j,r,e,p=0,f=b[0],s=[],g=this.length;
if(!m.support.checkClone&&1<g&&"string"==typeof f&&zc.test(f))return this.each(function(){
m(this).domManip(b,d,l)
});
if(m.isFunction(f))return this.each(function(j){
var r=m(this);
b[0]=f.call(this,j,d?r.html():c);
r.domManip(b,d,l)
});
if(this[0]){
j=m.buildFragment(b,this,s);
e=j.fragment;

r=e.firstChild;
1===e.childNodes.length&&(e=r);
if(r){
d=d&&m.nodeName(r,"tr");
for(j=j.cacheable||g-1;
p<g;
p++)l.call(d&&m.nodeName(this[p],"table")?this[p].getElementsByTagName("tbody")[0]||this[p].appendChild(this[p].ownerDocument.createElement("tbody")):this[p],p===j?e:m.clone(e,!0,!0))
}e=r=null;
s.length&&m.each(s,function(b,c){
c.src?m.ajax?m.ajax({
url:c.src,type:"GET",dataType:"script",async:!1,global:!1,"throws":!0
}):m.error("no ajax"):m.globalEval((c.text||c.textContent||c.innerHTML||"").replace(nd,
""));
c.parentNode&&c.parentNode.removeChild(c)
})
}return this
}
});
m.buildFragment=function(b,d,l){
var j,r,e,p=b[0];
return d=d||H,d=!d.nodeType&&d[0]||d,d=d.ownerDocument||d,1===b.length&&"string"==typeof p&&512>p.length&&d===H&&"<"===p.charAt(0)&&!ld.test(p)&&(m.support.checkClone||!zc.test(p))&&(m.support.html5Clone||!dc.test(p))&&(r=!0,j=m.fragments[p],e=j!==c),j||(j=d.createDocumentFragment(),m.clean(b,d,j,l),r&&(m.fragments[p]=e&&j)),{
fragment:j,cacheable:r
}
};
m.fragments={

};
m.each({
appendTo:"append",
prependTo:"prepend",insertBefore:"before",insertAfter:"after",replaceAll:"replaceWith"
},function(b,c){
m.fn[b]=function(d){
var l,j=0,r=[];
d=m(d);
var e=d.length;
l=1===this.length&&this[0].parentNode;
if((null==l||l&&11===l.nodeType&&1===l.childNodes.length)&&1===e)return d[c](this[0]),this;
for(;
j<e;
j++)l=(0<j?this.clone(!0):this).get(),m(d[j])[c](l),r=r.concat(l);
return this.pushStack(r,b,d.selector)
}
});
m.extend({
clone:function(b,c,d){
var l,j,r,e;
m.support.html5Clone||m.isXMLDoc(b)||!dc.test("<"+b.nodeName+
">")?e=b.cloneNode(!0):(ec.innerHTML=b.outerHTML,ec.removeChild(e=ec.firstChild));
if((!m.support.noCloneEvent||!m.support.noCloneChecked)&&(1===b.nodeType||11===b.nodeType)&&!m.isXMLDoc(b)){
y(b,e);
l=z(b);
j=z(e);
for(r=0;
l[r];
++r)j[r]&&y(l[r],j[r])
}if(c&&(u(b,e),d)){
l=z(b);
j=z(e);
for(r=0;
l[r];
++r)u(l[r],j[r])
}return e
},clean:function(b,c,d,l){
var j,r,e,p,f,s,g,n=c===H&&Ac,D=[];
if(!c||"undefined"==typeof c.createDocumentFragment)c=H;
for(j=0;
null!=(e=b[j]);
j++)if("number"==typeof e&&(e+=""),e){
if("string"==
typeof e)if(jd.test(e)){
n=n||x(c);
s=c.createElement("div");
n.appendChild(s);
e=e.replace(xc,"<$1></$2>");
r=(yc.exec(e)||["",""])[1].toLowerCase();
p=ia[r]||ia._default;
f=p[0];
for(s.innerHTML=p[1]+e+p[2];
f--;
)s=s.lastChild;
if(!m.support.tbody){
f=id.test(e);
p="table"===r&&!f?s.firstChild&&s.firstChild.childNodes:"<table>"===p[1]&&!f?s.childNodes:[];
for(r=p.length-1;
0<=r;
--r)m.nodeName(p[r],"tbody")&&!p[r].childNodes.length&&p[r].parentNode.removeChild(p[r])
}!m.support.leadingWhitespace&&cc.test(e)&&s.insertBefore(c.createTextNode(cc.exec(e)[0]),
s.firstChild);
e=s.childNodes;
s.parentNode.removeChild(s)
}else e=c.createTextNode(e);
e.nodeType?D.push(e):m.merge(D,e)
}s&&(e=s=n=null);
if(!m.support.appendChecked)for(j=0;
null!=(e=D[j]);
j++)m.nodeName(e,"input")?A(e):"undefined"!=typeof e.getElementsByTagName&&m.grep(e.getElementsByTagName("input"),A);
if(d){
b=function(b){
if(!b.type||md.test(b.type))return l?l.push(b.parentNode?b.parentNode.removeChild(b):b):d.appendChild(b)
};
for(j=0;
null!=(e=D[j]);
j++)if(!m.nodeName(e,"script")||!b(e))d.appendChild(e),
"undefined"!=typeof e.getElementsByTagName&&(g=m.grep(m.merge([],e.getElementsByTagName("script")),b),D.splice.apply(D,[j+1,0].concat(g)),j+=g.length)
}return D
},cleanData:function(b,c){
for(var d,l,j,r,e=0,p=m.expando,f=m.cache,s=m.support.deleteExpando,g=m.event.special;
null!=(j=b[e]);
e++)if(c||m.acceptData(j))if(d=(l=j[p])&&f[l]){
if(d.events)for(r in d.events)g[r]?m.event.remove(j,r):m.removeEvent(j,r,d.handle);
f[l]&&(delete f[l],s?delete j[p]:j.removeAttribute?j.removeAttribute(p):j[p]=null,m.deletedIds.push(l))
}
}
});

var Lb,za;
m.uaMatch=function(b){
b=b.toLowerCase();
b=/(chrome)[ \/]([\w.]+)/.exec(b)||/(webkit)[ \/]([\w.]+)/.exec(b)||/(opera)(?:.*version|)[ \/]([\w.]+)/.exec(b)||/(msie) ([\w.]+)/.exec(b)||0>b.indexOf("compatible")&&/(mozilla)(?:.*? rv:([\w.]+)|)/.exec(b)||[];
return{
browser:b[1]||"",version:b[2]||"0"
}
};
Lb=m.uaMatch(l.userAgent);
za={

};
Lb.browser&&(za[Lb.browser]=!0,za.version=Lb.version);
za.chrome?za.webkit=!0:za.webkit&&(za.safari=!0);
m.browser=za;
m.sub=function(){
function b(c,d){
return new b.fn.init(c,
d)
}m.extend(!0,b,this);
b.superclass=this;
b.fn=b.prototype=this();
b.fn.constructor=b;
b.sub=this.sub;
b.fn.init=function(d,l){
return l&&l instanceof m&&!(l instanceof b)&&(l=b(l)),m.fn.init.call(this,d,l,c)
};
b.fn.init.prototype=b.fn;
var c=b(H);
return b
};
var ha,Ia,Ja,fc=/alpha\([^)]*\)/i,od=/opacity=([^)]*)/,pd=/^(top|right|bottom|left)$/,qd=/^(none|table(?!-c[ea]).+)/,Bc=/^margin/,Nc=RegExp("^("+ka+")(.*)$","i"),vb=RegExp("^("+ka+")(?!px)[a-z%]+$","i"),rd=RegExp("^([-+])=("+ka+")","i"),Ob={

},sd={
position:"absolute",
visibility:"hidden",display:"block"
},Cc={
letterSpacing:0,fontWeight:400
},Aa=["Top","Right","Bottom","Left"],kc=["Webkit","O","Moz","ms"],td=m.fn.toggle;
m.fn.extend({
css:function(b,d){
return m.access(this,function(b,d,l){
return l!==c?m.style(b,d,l):m.css(b,d)
},b,d,1<arguments.length)
},show:function(){
return t(this,!0)
},hide:function(){
return t(this)
},toggle:function(b,c){
var d="boolean"==typeof b;
return m.isFunction(b)&&m.isFunction(c)?td.apply(this,arguments):this.each(function(){
(d?b:G(this))?m(this).show():
m(this).hide()
})
}
});
m.extend({
cssHooks:{
opacity:{
get:function(b,c){
if(c){
var d=ha(b,"opacity");
return""===d?"1":d
}
}
}
},cssNumber:{
fillOpacity:!0,fontWeight:!0,lineHeight:!0,opacity:!0,orphans:!0,widows:!0,zIndex:!0,zoom:!0
},cssProps:{
"float":m.support.cssFloat?"cssFloat":"styleFloat"
},style:function(b,d,l,j){
if(b&&!(3===b.nodeType||8===b.nodeType||!b.style)){
var r,e,p,f=m.camelCase(d),s=b.style;
d=m.cssProps[f]||(m.cssProps[f]=F(s,f));
p=m.cssHooks[d]||m.cssHooks[f];
if(l===c)return p&&"get"in p&&(r=
p.get(b,!1,j))!==c?r:s[d];
e=typeof l;
"string"===e&&(r=rd.exec(l))&&(l=(r[1]+1)*r[2]+parseFloat(m.css(b,d)),e="number");
if(!(null==l||"number"===e&&isNaN(l)))if("number"===e&&!m.cssNumber[f]&&(l+="px"),!p||!("set"in p)||(l=p.set(b,l,j))!==c)try{
s[d]=l
}catch(g){

}
}
},css:function(b,d,l,j){
var r,e,p,f=m.camelCase(d);
return d=m.cssProps[f]||(m.cssProps[f]=F(b.style,f)),p=m.cssHooks[d]||m.cssHooks[f],p&&"get"in p&&(r=p.get(b,!0,j)),r===c&&(r=ha(b,d)),"normal"===r&&d in Cc&&(r=Cc[d]),l||j!==c?(e=parseFloat(r),
l||m.isNumeric(e)?e||0:r):r
},swap:function(b,c,d){
var l,j={

};
for(l in c)j[l]=b.style[l],b.style[l]=c[l];
d=d.call(b);
for(l in c)b.style[l]=j[l];
return d
}
});
b.getComputedStyle?ha=function(c,d){
var l,j,r,e,p=b.getComputedStyle(c,null),f=c.style;
return p&&(l=p[d],""===l&&!m.contains(c.ownerDocument,c)&&(l=m.style(c,d)),vb.test(l)&&Bc.test(d)&&(j=f.width,r=f.minWidth,e=f.maxWidth,f.minWidth=f.maxWidth=f.width=l,l=p.width,f.width=j,f.minWidth=r,f.maxWidth=e)),l
}:H.documentElement.currentStyle&&(ha=function(b,
c){
var d,l,j=b.currentStyle&&b.currentStyle[c],r=b.style;
return null==j&&r&&r[c]&&(j=r[c]),vb.test(j)&&!pd.test(c)&&(d=r.left,l=b.runtimeStyle&&b.runtimeStyle.left,l&&(b.runtimeStyle.left=b.currentStyle.left),r.left="fontSize"===c?"1em":j,j=r.pixelLeft+"px",r.left=d,l&&(b.runtimeStyle.left=l)),""===j?"auto":j
});
m.each(["height","width"],function(b,c){
m.cssHooks[c]={
get:function(b,d,l){
if(d)return 0===b.offsetWidth&&qd.test(ha(b,"display"))?m.swap(b,sd,function(){
return O(b,c,l)
}):O(b,c,l)
},set:function(b,
d,l){
return J(b,d,l?C(b,c,l,m.support.boxSizing&&"border-box"===m.css(b,"boxSizing")):0)
}
}
});
m.support.opacity||(m.cssHooks.opacity={
get:function(b,c){
return od.test((c&&b.currentStyle?b.currentStyle.filter:b.style.filter)||"")?0.01*parseFloat(RegExp.$1)+"":c?"1":""
},set:function(b,c){
var d=b.style,l=b.currentStyle,j=m.isNumeric(c)?"alpha(opacity="+100*c+")":"",r=l&&l.filter||d.filter||"";
d.zoom=1;
if(!(1<=c&&""===m.trim(r.replace(fc,""))&&d.removeAttribute&&(d.removeAttribute("filter"),l&&!l.filter)))d.filter=
fc.test(r)?r.replace(fc,j):r+" "+j
}
});
m(function(){
m.support.reliableMarginRight||(m.cssHooks.marginRight={
get:function(b,c){
return m.swap(b,{
display:"inline-block"
},function(){
if(c)return ha(b,"marginRight")
})
}
});
!m.support.pixelPosition&&m.fn.position&&m.each(["top","left"],function(b,c){
m.cssHooks[c]={
get:function(b,d){
if(d){
var l=ha(b,c);
return vb.test(l)?m(b).position()[c]+"px":l
}
}
}
})
});
m.expr&&m.expr.filters&&(m.expr.filters.hidden=function(b){
return 0===b.offsetWidth&&0===b.offsetHeight||!m.support.reliableHiddenOffsets&&
"none"===(b.style&&b.style.display||ha(b,"display"))
},m.expr.filters.visible=function(b){
return!m.expr.filters.hidden(b)
});
m.each({
margin:"",padding:"",border:"Width"
},function(b,c){
m.cssHooks[b+c]={
expand:function(d){
var l="string"==typeof d?d.split(" "):[d],j={

};
for(d=0;
4>d;
d++)j[b+Aa[d]+c]=l[d]||l[d-2]||l[0];
return j
}
};
Bc.test(b)||(m.cssHooks[b+c].set=J)
});
var ud=/%20/g,Oc=/\[\]$/,Dc=/\r?\n/g,vd=/^(?:color|date|datetime|datetime-local|email|hidden|month|number|password|range|search|tel|text|time|url|week)$/i,
wd=/^(?:select|textarea)/i;
m.fn.extend({
serialize:function(){
return m.param(this.serializeArray())
},serializeArray:function(){
return this.map(function(){
return this.elements?m.makeArray(this.elements):this
}).filter(function(){
return this.name&&!this.disabled&&(this.checked||wd.test(this.nodeName)||vd.test(this.type))
}).map(function(b,c){
var d=m(this).val();
return null==d?null:m.isArray(d)?m.map(d,function(b){
return{
name:c.name,value:b.replace(Dc,"\r\n")
}
}):{
name:c.name,value:d.replace(Dc,"\r\n")
}
}).get()
}
});

m.param=function(b,d){
var l,j=[],r=function(b,c){
c=m.isFunction(c)?c():null==c?"":c;
j[j.length]=encodeURIComponent(b)+"="+encodeURIComponent(c)
};
d===c&&(d=m.ajaxSettings&&m.ajaxSettings.traditional);
if(m.isArray(b)||b.jquery&&!m.isPlainObject(b))m.each(b,function(){
r(this.name,this.value)
});
else for(l in b)P(l,b[l],d,r);
return j.join("&").replace(ud,"+")
};
var Ya,Ha,xd=/#.*$/,yd=/^(.*?):[ \t]*([^\r\n]*)\r?$/mg,zd=/^(?:GET|HEAD)$/,Ad=/^\/\//,Ec=/\?/,Bd=/<script\b[^<]*(?:(?!<\/script>)<[^<]*)*<\/script>/gi,
Cd=/([?&])_=[^&]*/,Fc=/^([\w\+\.\-]+:)(?:\/\/([^\/?#:]*)(?::(\d+)|)|)/,Gc=m.fn.load,Pb={

},Hc={

},Ic=["*/"]+["*"];
try{
Ha=S.href
}catch(Kd){
Ha=H.createElement("a"),Ha.href="",Ha=Ha.href
}Ya=Fc.exec(Ha.toLowerCase())||[];
m.fn.load=function(b,d,l){
if("string"!=typeof b&&Gc)return Gc.apply(this,arguments);
if(!this.length)return this;
var j,r,e,p=this,f=b.indexOf(" ");
return 0<=f&&(j=b.slice(f,b.length),b=b.slice(0,f)),m.isFunction(d)?(l=d,d=c):d&&"object"==typeof d&&(r="POST"),m.ajax({
url:b,type:r,dataType:"html",
data:d,complete:function(b,c){
l&&p.each(l,e||[b.responseText,c,b])
}
}).done(function(b){
e=arguments;
p.html(j?m("<div>").append(b.replace(Bd,"")).find(j):b)
}),this
};
m.each("ajaxStart ajaxStop ajaxComplete ajaxError ajaxSuccess ajaxSend".split(" "),function(b,c){
m.fn[c]=function(b){
return this.on(c,b)
}
});
m.each(["get","post"],function(b,d){
m[d]=function(b,l,j,r){
return m.isFunction(l)&&(r=r||j,j=l,l=c),m.ajax({
type:d,url:b,data:l,success:j,dataType:r
})
}
});
m.extend({
getScript:function(b,d){
return m.get(b,
c,d,"script")
},getJSON:function(b,c,d){
return m.get(b,c,d,"json")
},ajaxSetup:function(b,c){
return c?N(b,m.ajaxSettings):(c=b,b=m.ajaxSettings),N(b,c),b
},ajaxSettings:{
url:Ha,isLocal:/^(?:about|app|app\-storage|.+\-extension|file|res|widget):$/.test(Ya[1]),global:!0,type:"GET",contentType:"application/x-www-form-urlencoded;
 charset=UTF-8",processData:!0,async:!0,accepts:{
xml:"application/xml, text/xml",html:"text/html",text:"text/plain",json:"application/json, text/javascript","*":Ic
},contents:{
xml:/xml/,
html:/html/,json:/json/
},responseFields:{
xml:"responseXML",text:"responseText"
},converters:{
"* text":b.String,"text html":!0,"text json":m.parseJSON,"text xml":m.parseXML
},flatOptions:{
context:!0,url:!0
}
},ajaxPrefilter:I(Pb),ajaxTransport:I(Hc),ajax:function(b,d){
function l(b,d,e,s){
var n,t,E,fa,S,H=d;
if(2!==L){
L=2;
f&&clearTimeout(f);
p=c;
r=s||"";
u.readyState=0<b?4:0;
if(e){
fa=D;
s=u;
var y,z,ga,q,A=fa.contents,C=fa.dataTypes,ka=fa.responseFields;
for(z in ka)z in e&&(s[ka[z]]=e[z]);
for(;
"*"===C[0];
)C.shift(),
y===c&&(y=fa.mimeType||s.getResponseHeader("content-type"));
if(y)for(z in A)if(A[z]&&A[z].test(y)){
C.unshift(z);
break
}if(C[0]in e)ga=C[0];
else{
for(z in e){
if(!C[0]||fa.converters[z+" "+C[0]]){
ga=z;
break
}q||(q=z)
}ga=ga||q
}fa=e=ga?(ga!==C[0]&&C.unshift(ga),e[ga]):void 0
}if(200<=b&&300>b||304===b)if(D.ifModified&&(S=u.getResponseHeader("Last-Modified"),S&&(m.lastModified[j]=S),S=u.getResponseHeader("Etag"),S&&(m.etag[j]=S)),304===b)H="notmodified",n=!0;
else{
var Z;
a:{
n=D;
t=fa;
var J,H=n.dataTypes.slice();

e=H[0];
y={

};
z=0;
n.dataFilter&&(t=n.dataFilter(t,n.dataType));
if(H[1])for(Z in n.converters)y[Z.toLowerCase()]=n.converters[Z];
for(;
E=H[++z];
)if("*"!==E){
if("*"!==e&&e!==E){
Z=y[e+" "+E]||y["* "+E];
if(!Z)for(J in y)if(S=J.split(" "),S[1]===E&&(Z=y[e+" "+S[0]]||y["* "+S[0]])){
!0===Z?Z=y[J]:!0!==y[J]&&(E=S[0],H.splice(z--,0,E));
break
}if(!0!==Z)if(Z&&n["throws"])t=Z(t);
else try{
t=Z(t)
}catch(Ka){
Z={
state:"parsererror",error:Z?Ka:"No conversion from "+e+" to "+E
};
break a
}
}e=E
}Z={
state:"success",data:t
}
}n=
Z;
H=n.state;
t=n.data;
E=n.error;
n=!E
}else if(E=H,!H||b)H="error",0>b&&(b=0);
u.status=b;
u.statusText=(d||H)+"";
n?Y.resolveWith(v,[t,H,u]):Y.rejectWith(v,[u,H,E]);
u.statusCode(M);
M=c;
g&&B.trigger("ajax"+(n?"Success":"Error"),[u,D,n?t:E]);
x.fireWith(v,[u,H]);
g&&(B.trigger("ajaxComplete",[u,D]),--m.active||m.event.trigger("ajaxStop"))
}
}"object"==typeof b&&(d=b,b=c);
d=d||{

};
var j,r,e,p,f,s,g,n,D=m.ajaxSetup({

},d),v=D.context||D,B=v!==D&&(v.nodeType||v instanceof m)?m(v):m.event,Y=m.Deferred(),x=m.Callbacks("once memory"),
M=D.statusCode||{

},t={

},E={

},L=0,fa="canceled",u={
readyState:0,setRequestHeader:function(b,c){
if(!L){
var d=b.toLowerCase();
b=E[d]=E[d]||b;
t[b]=c
}return this
},getAllResponseHeaders:function(){
return 2===L?r:null
},getResponseHeader:function(b){
var d;
if(2===L){
if(!e)for(e={

};
d=yd.exec(r);
)e[d[1].toLowerCase()]=d[2];
d=e[b.toLowerCase()]
}return d===c?null:d
},overrideMimeType:function(b){
return L||(D.mimeType=b),this
},abort:function(b){
return b=b||fa,p&&p.abort(b),l(0,b),this
}
};
Y.promise(u);
u.success=u.done;

u.error=u.fail;
u.complete=x.add;
u.statusCode=function(b){
if(b){
var c;
if(2>L)for(c in b)M[c]=[M[c],b[c]];
else c=b[u.status],u.always(c)
}return this
};
D.url=((b||D.url)+"").replace(xd,"").replace(Ad,Ya[1]+"//");
D.dataTypes=m.trim(D.dataType||"*").toLowerCase().split(pa);
null==D.crossDomain&&(s=Fc.exec(D.url.toLowerCase())||!1,D.crossDomain=s&&s.join(":")+(s[3]?"":"http:"===s[1]?80:443)!==Ya.join(":")+(Ya[3]?"":"http:"===Ya[1]?80:443));
D.data&&D.processData&&"string"!=typeof D.data&&(D.data=m.param(D.data,
D.traditional));
U(Pb,D,d,u);
if(2===L)return u;
g=D.global;
D.type=D.type.toUpperCase();
D.hasContent=!zd.test(D.type);
g&&0===m.active++&&m.event.trigger("ajaxStart");
if(!D.hasContent&&(D.data&&(D.url+=(Ec.test(D.url)?"&":"?")+D.data,delete D.data),j=D.url,!1===D.cache)){
s=m.now();
var S=D.url.replace(Cd,"$1_="+s);
D.url=S+(S===D.url?(Ec.test(D.url)?"&":"?")+"_="+s:"")
}(D.data&&D.hasContent&&!1!==D.contentType||d.contentType)&&u.setRequestHeader("Content-Type",D.contentType);
D.ifModified&&(j=j||D.url,m.lastModified[j]&&
u.setRequestHeader("If-Modified-Since",m.lastModified[j]),m.etag[j]&&u.setRequestHeader("If-None-Match",m.etag[j]));
u.setRequestHeader("Accept",D.dataTypes[0]&&D.accepts[D.dataTypes[0]]?D.accepts[D.dataTypes[0]]+("*"!==D.dataTypes[0]?", "+Ic+";
 q=0.01":""):D.accepts["*"]);
for(n in D.headers)u.setRequestHeader(n,D.headers[n]);
if(!D.beforeSend||!1!==D.beforeSend.call(v,u,D)&&2!==L){
fa="abort";
for(n in{
success:1,error:1,complete:1
})u[n](D[n]);
if(p=U(Hc,D,d,u)){
u.readyState=1;
g&&B.trigger("ajaxSend",
[u,D]);
D.async&&0<D.timeout&&(f=setTimeout(function(){
u.abort("timeout")
},D.timeout));
try{
L=1,p.send(t,l)
}catch(H){
if(2>L)l(-1,H);
else throw H;

}
}else l(-1,"No Transport");
return u
}return u.abort()
},active:0,lastModified:{

},etag:{

}
});
var Jc=[],Dd=/\?/,Mb=/(=)\?(?=&|$)|\?\?/,Ed=m.now();
m.ajaxSetup({
jsonp:"callback",jsonpCallback:function(){
var b=Jc.pop()||m.expando+"_"+Ed++;
return this[b]=!0,b
}
});
m.ajaxPrefilter("json jsonp",function(d,l,j){
var r,e,p,f=d.data,s=d.url,g=!1!==d.jsonp,n=g&&Mb.test(s),
D=g&&!n&&"string"==typeof f&&!(d.contentType||"").indexOf("application/x-www-form-urlencoded")&&Mb.test(f);
if("jsonp"===d.dataTypes[0]||n||D)return r=d.jsonpCallback=m.isFunction(d.jsonpCallback)?d.jsonpCallback():d.jsonpCallback,e=b[r],n?d.url=s.replace(Mb,"$1"+r):D?d.data=f.replace(Mb,"$1"+r):g&&(d.url+=(Dd.test(s)?"&":"?")+d.jsonp+"="+r),d.converters["script json"]=function(){
return p||m.error(r+" was not called"),p[0]
},d.dataTypes[0]="json",b[r]=function(){
p=arguments
},j.always(function(){
b[r]=
e;
d[r]&&(d.jsonpCallback=l.jsonpCallback,Jc.push(r));
p&&m.isFunction(e)&&e(p[0]);
p=e=c
}),"script"
});
m.ajaxSetup({
accepts:{
script:"text/javascript, application/javascript, application/ecmascript, application/x-ecmascript"
},contents:{
script:/javascript|ecmascript/
},converters:{
"text script":function(b){
return m.globalEval(b),b
}
}
});
m.ajaxPrefilter("script",function(b){
b.cache===c&&(b.cache=!1);
b.crossDomain&&(b.type="GET",b.global=!1)
});
m.ajaxTransport("script",function(b){
if(b.crossDomain){
var d,l=
H.head||H.getElementsByTagName("head")[0]||H.documentElement;
return{
send:function(j,r){
d=H.createElement("script");
d.async="async";
b.scriptCharset&&(d.charset=b.scriptCharset);
d.src=b.url;
d.onload=d.onreadystatechange=function(b,j){
if(j||!d.readyState||/loaded|complete/.test(d.readyState))d.onload=d.onreadystatechange=null,l&&d.parentNode&&l.removeChild(d),d=c,j||r(200,"success")
};
l.insertBefore(d,l.firstChild)
},abort:function(){
d&&d.onload(0,1)
}
}
}
});
var Za,gc=b.ActiveXObject?function(){
for(var b in Za)Za[b](0,
1)
}:!1,Fd=0;
m.ajaxSettings.xhr=b.ActiveXObject?function(){
var c;
if(!(c=!this.isLocal&&Q()))a:{
try{
c=new b.ActiveXObject("Microsoft.XMLHTTP");
break a
}catch(d){

}c=void 0
}return c
}:Q;
var hc=m.ajaxSettings.xhr();
m.extend(m.support,{
ajax:!!hc,cors:!!hc&&"withCredentials"in hc
});
m.support.ajax&&m.ajaxTransport(function(d){
if(!d.crossDomain||m.support.cors){
var l;
return{
send:function(j,r){
var e,p,f=d.xhr();
d.username?f.open(d.type,d.url,d.async,d.username,d.password):f.open(d.type,d.url,d.async);
if(d.xhrFields)for(p in d.xhrFields)f[p]=
d.xhrFields[p];
d.mimeType&&f.overrideMimeType&&f.overrideMimeType(d.mimeType);
!d.crossDomain&&!j["X-Requested-With"]&&(j["X-Requested-With"]="XMLHttpRequest");
try{
for(p in j)f.setRequestHeader(p,j[p])
}catch(s){

}f.send(d.hasContent&&d.data||null);
l=function(b,j){
var p,s,g,n,D;
try{
if(l&&(j||4===f.readyState))if(l=c,e&&(f.onreadystatechange=m.noop,gc&&delete Za[e]),j)4!==f.readyState&&f.abort();
else{
p=f.status;
g=f.getAllResponseHeaders();
n={

};
(D=f.responseXML)&&D.documentElement&&(n.xml=D);
try{
n.text=
f.responseText
}catch(v){

}try{
s=f.statusText
}catch(B){
s=""
}!p&&d.isLocal&&!d.crossDomain?p=n.text?200:404:1223===p&&(p=204)
}
}catch(Y){
j||r(-1,Y)
}n&&r(p,s,n,g)
};
d.async?4===f.readyState?setTimeout(l,0):(e=++Fd,gc&&(Za||(Za={

},m(b).unload(gc)),Za[e]=l),f.onreadystatechange=l):l()
},abort:function(){
l&&l(0,1)
}
}
}
});
var wb,Nb,Gd=/^(?:toggle|show|hide)$/,Hd=RegExp("^(?:([-+])=|)("+ka+")([a-z%]*)$","i"),Id=/queueHooks$/,xb=[function(b,c,d){
var l,j,r,e,p,f,s=this,g=b.style,n={

},D=[],v=b.nodeType&&G(b);
d.queue||
(p=m._queueHooks(b,"fx"),null==p.unqueued&&(p.unqueued=0,f=p.empty.fire,p.empty.fire=function(){
p.unqueued||f()
}),p.unqueued++,s.always(function(){
s.always(function(){
p.unqueued--;
m.queue(b,"fx").length||p.empty.fire()
})
}));
1===b.nodeType&&("height"in c||"width"in c)&&(d.overflow=[g.overflow,g.overflowX,g.overflowY],"inline"===m.css(b,"display")&&"none"===m.css(b,"float")&&(!m.support.inlineBlockNeedsLayout||"inline"===K(b.nodeName)?g.display="inline-block":g.zoom=1));
d.overflow&&(g.overflow="hidden",
m.support.shrinkWrapBlocks||s.done(function(){
g.overflow=d.overflow[0];
g.overflowX=d.overflow[1];
g.overflowY=d.overflow[2]
}));
for(l in c)j=c[l],Gd.exec(j)&&(delete c[l],j!==(v?"hide":"show")&&D.push(l));
if(j=D.length){
r=m._data(b,"fxshow")||m._data(b,"fxshow",{

});
v?m(b).show():s.done(function(){
m(b).hide()
});
s.done(function(){
var c;
m.removeData(b,"fxshow",!0);
for(c in n)m.style(b,c,n[c])
});
for(l=0;
l<j;
l++)c=D[l],e=s.createTween(c,v?r[c]:0),n[c]=r[c]||m.style(b,c),c in r||(r[c]=e.start,v&&(e.end=e.start,
e.start="width"===c||"height"===c?1:0))
}
}],$a={
"*":[function(b,c){
var d,l,j=this.createTween(b,c),r=Hd.exec(c),e=j.cur(),p=+e||0,f=1,s=20;
if(r){
d=+r[2];
l=r[3]||(m.cssNumber[b]?"":"px");
if("px"!==l&&p){
p=m.css(j.elem,b,!0)||d||1;
do f=f||".5",p/=f,m.style(j.elem,b,p+l);
while(f!==(f=j.cur()/e)&&1!==f&&--s)
}j.unit=l;
j.start=p;
j.end=r[1]?p+(r[1]+1)*d:d
}return j
}]
};
m.Animation=m.extend(R,{
tweener:function(b,c){
m.isFunction(b)?(c=b,b=["*"]):b=b.split(" ");
for(var d,l=0,j=b.length;
l<j;
l++)d=b[l],$a[d]=$a[d]||
[],$a[d].unshift(c)
},prefilter:function(b,c){
c?xb.unshift(b):xb.push(b)
}
});
m.Tween=p;
p.prototype={
constructor:p,init:function(b,c,d,l,j,r){
this.elem=b;
this.prop=d;
this.easing=j||"swing";
this.options=c;
this.start=this.now=this.cur();
this.end=l;
this.unit=r||(m.cssNumber[d]?"":"px")
},cur:function(){
var b=p.propHooks[this.prop];
return b&&b.get?b.get(this):p.propHooks._default.get(this)
},run:function(b){
var c,d=p.propHooks[this.prop];
return this.options.duration?this.pos=c=m.easing[this.easing](b,this.options.duration*
b,0,1,this.options.duration):this.pos=c=b,this.now=(this.end-this.start)*c+this.start,this.options.step&&this.options.step.call(this.elem,this.now,this),d&&d.set?d.set(this):p.propHooks._default.set(this),this
}
};
p.prototype.init.prototype=p.prototype;
p.propHooks={
_default:{
get:function(b){
var c;
return null==b.elem[b.prop]||b.elem.style&&null!=b.elem.style[b.prop]?(c=m.css(b.elem,b.prop,!1,""),!c||"auto"===c?0:c):b.elem[b.prop]
},set:function(b){
m.fx.step[b.prop]?m.fx.step[b.prop](b):b.elem.style&&
(null!=b.elem.style[m.cssProps[b.prop]]||m.cssHooks[b.prop])?m.style(b.elem,b.prop,b.now+b.unit):b.elem[b.prop]=b.now
}
}
};
p.propHooks.scrollTop=p.propHooks.scrollLeft={
set:function(b){
b.elem.nodeType&&b.elem.parentNode&&(b.elem[b.prop]=b.now)
}
};
m.each(["toggle","show","hide"],function(b,c){
var d=m.fn[c];
m.fn[c]=function(l,j,r){
return null==l||"boolean"==typeof l||!b&&m.isFunction(l)&&m.isFunction(j)?d.apply(this,arguments):this.animate(v(c,!0),l,j,r)
}
});
m.fn.extend({
fadeTo:function(b,c,d,l){
return this.filter(G).css("opacity",
0).show().end().animate({
opacity:c
},b,d,l)
},animate:function(b,c,d,l){
var j=m.isEmptyObject(b),r=m.speed(c,d,l);
c=function(){
var c=R(this,m.extend({

},b),r);
j&&c.stop(!0)
};
return j||!1===r.queue?this.each(c):this.queue(r.queue,c)
},stop:function(b,d,l){
var j=function(b){
var c=b.stop;
delete b.stop;
c(l)
};
return"string"!=typeof b&&(l=d,d=b,b=c),d&&!1!==b&&this.queue(b||"fx",[]),this.each(function(){
var c=!0,d=null!=b&&b+"queueHooks",r=m.timers,e=m._data(this);
if(d)e[d]&&e[d].stop&&j(e[d]);
else for(d in e)e[d]&&
e[d].stop&&Id.test(d)&&j(e[d]);
for(d=r.length;
d--;
)r[d].elem===this&&(null==b||r[d].queue===b)&&(r[d].anim.stop(l),c=!1,r.splice(d,1));
(c||!l)&&m.dequeue(this,b)
})
}
});
m.each({
slideDown:v("show"),slideUp:v("hide"),slideToggle:v("toggle"),fadeIn:{
opacity:"show"
},fadeOut:{
opacity:"hide"
},fadeToggle:{
opacity:"toggle"
}
},function(b,c){
m.fn[b]=function(b,d,l){
return this.animate(c,b,d,l)
}
});
m.speed=function(b,c,d){
var l=b&&"object"==typeof b?m.extend({

},b):{
complete:d||!d&&c||m.isFunction(b)&&b,duration:b,
easing:d&&c||c&&!m.isFunction(c)&&c
};
l.duration=m.fx.off?0:"number"==typeof l.duration?l.duration:l.duration in m.fx.speeds?m.fx.speeds[l.duration]:m.fx.speeds._default;
if(null==l.queue||!0===l.queue)l.queue="fx";
return l.old=l.complete,l.complete=function(){
m.isFunction(l.old)&&l.old.call(this);
l.queue&&m.dequeue(this,l.queue)
},l
};
m.easing={
linear:function(b){
return b
},swing:function(b){
return 0.5-Math.cos(b*Math.PI)/2
}
};
m.timers=[];
m.fx=p.prototype.init;
m.fx.tick=function(){
for(var b,c=m.timers,
d=0;
d<c.length;
d++)b=c[d],!b()&&c[d]===b&&c.splice(d--,1);
c.length||m.fx.stop()
};
m.fx.timer=function(b){
b()&&m.timers.push(b)&&!Nb&&(Nb=setInterval(m.fx.tick,m.fx.interval))
};
m.fx.interval=13;
m.fx.stop=function(){
clearInterval(Nb);
Nb=null
};
m.fx.speeds={
slow:600,fast:200,_default:400
};
m.fx.step={

};
m.expr&&m.expr.filters&&(m.expr.filters.animated=function(b){
return m.grep(m.timers,function(c){
return b===c.elem
}).length
});
var Kc=/^(?:body|html)$/i;
m.fn.offset=function(b){
if(arguments.length)return b===
c?this:this.each(function(c){
m.offset.setOffset(this,b,c)
});
var d,l,j,r,e,p,f,s={
top:0,left:0
},g=this[0],n=g&&g.ownerDocument;
if(n)return(l=n.body)===g?m.offset.bodyOffset(g):(d=n.documentElement,m.contains(d,g)?("undefined"!=typeof g.getBoundingClientRect&&(s=g.getBoundingClientRect()),j=E(n),r=d.clientTop||l.clientTop||0,e=d.clientLeft||l.clientLeft||0,p=j.pageYOffset||d.scrollTop,f=j.pageXOffset||d.scrollLeft,{
top:s.top+p-r,left:s.left+f-e
}):s)
};
m.offset={
bodyOffset:function(b){
var c=b.offsetTop,
d=b.offsetLeft;
return m.support.doesNotIncludeMarginInBodyOffset&&(c+=parseFloat(m.css(b,"marginTop"))||0,d+=parseFloat(m.css(b,"marginLeft"))||0),{
top:c,left:d
}
},setOffset:function(b,c,d){
var l=m.css(b,"position");
"static"===l&&(b.style.position="relative");
var j=m(b),r=j.offset(),e=m.css(b,"top"),p=m.css(b,"left"),f={

},s={

},g,n;
("absolute"===l||"fixed"===l)&&-1<m.inArray("auto",[e,p])?(s=j.position(),g=s.top,n=s.left):(g=parseFloat(e)||0,n=parseFloat(p)||0);
m.isFunction(c)&&(c=c.call(b,d,r));
null!=
c.top&&(f.top=c.top-r.top+g);
null!=c.left&&(f.left=c.left-r.left+n);
"using"in c?c.using.call(b,f):j.css(f)
}
};
m.fn.extend({
position:function(){
if(this[0]){
var b=this[0],c=this.offsetParent(),d=this.offset(),l=Kc.test(c[0].nodeName)?{
top:0,left:0
}:c.offset();
return d.top-=parseFloat(m.css(b,"marginTop"))||0,d.left-=parseFloat(m.css(b,"marginLeft"))||0,l.top+=parseFloat(m.css(c[0],"borderTopWidth"))||0,l.left+=parseFloat(m.css(c[0],"borderLeftWidth"))||0,{
top:d.top-l.top,left:d.left-l.left
}
}
},offsetParent:function(){
return this.map(function(){
for(var b=
this.offsetParent||H.body;
b&&!Kc.test(b.nodeName)&&"static"===m.css(b,"position");
)b=b.offsetParent;
return b||H.body
})
}
});
m.each({
scrollLeft:"pageXOffset",scrollTop:"pageYOffset"
},function(b,d){
var l=/Y/.test(d);
m.fn[b]=function(j){
return m.access(this,function(b,j,r){
var e=E(b);
if(r===c)return e?d in e?e[d]:e.document.documentElement[j]:b[j];
e?e.scrollTo(l?m(e).scrollLeft():r,l?r:m(e).scrollTop()):b[j]=r
},b,j,arguments.length,null)
}
});
m.each({
Height:"height",Width:"width"
},function(b,d){
m.each({
padding:"inner"+
b,content:d,"":"outer"+b
},function(l,j){
m.fn[j]=function(j,r){
var e=arguments.length&&(l||"boolean"!=typeof j),p=l||(!0===j||!0===r?"margin":"border");
return m.access(this,function(d,l,j){
var r;
return m.isWindow(d)?d.document.documentElement["client"+b]:9===d.nodeType?(r=d.documentElement,Math.max(d.body["scroll"+b],r["scroll"+b],d.body["offset"+b],r["offset"+b],r["client"+b])):j===c?m.css(d,l,j,p):m.style(d,l,j,p)
},d,e?j:c,e,null)
}
})
});
b.jQuery=b.$=m;
"function"==typeof define&&define.amd&&define.amd.jQuery&&
define("jquery",[],function(){
return m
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
var g=document.createElement("object");

g.id="jukebox-flashstream-"+this.id;
g.setAttribute("type","application/x-shockwave-flash");
g.setAttribute("classid","clsid:d27cdb6e-ae6d-11cf-96b8-444553540000");
g.setAttribute("width","0");
g.setAttribute("height","0");
f.movie=d+"?x="+(Date.now?Date.now():+new Date);
f.flashvars=b.join("&amp;
");
for(e in f)b=document.createElement("param"),b.setAttribute("name",e),b.setAttribute("value",f[e]),g.appendChild(b);
c.outerHTML=g.outerHTML;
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
d,e,f=0,g=c.length;
f<g;
f++)if(e=c[f].e,c[f].m.length&&"object"===typeof c[f].m)for(var q=0,n=c[f].m.length;
q<n;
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
d,e,f=0,g=c.length;
f<g;
f++)if(e=c[f].e,c[f].m.length&&"object"===typeof c[f].m)for(var q=0,n=c[f].m.length;
q<n;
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
d.ctx||n();
if("undefined"!==typeof b&&0<=b&&1>=b){
d._volume=b;
if(d._muted)return d;

d.usingWebAudio&&(d.masterGain.gain.value=b);
for(var e=0;
e<d._howls.length;
e++)if(!d._howls[e]._webAudio)for(var f=d._howls[e]._getSoundIds(),g=0;
g<f.length;
g++){
var q=d._howls[e]._soundById(f[g]);
q&&q._node&&(q._node.volume=q._volume*b)
}return d
}return d._volume
},mute:function(b){
var d=this||c;
d.ctx||n();
d._muted=b;
d.usingWebAudio&&(d.masterGain.gain.value=b?0:d._volume);
for(var e=0;
e<d._howls.length;
e++)if(!d._howls[e]._webAudio)for(var f=d._howls[e]._getSoundIds(),g=0;
g<f.length;
g++){
var q=d._howls[e]._soundById(f[g]);

q&&q._node&&(q._node.muted=b?!0:q._muted)
}return d
},unload:function(){
for(var b=this||c,d=b._howls.length-1;
0<=d;
d--)b._howls[d].unload();
b.usingWebAudio&&b.ctx&&"undefined"!==typeof b.ctx.close&&(b.ctx.close(),b.ctx=null,n());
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
").replace(/^no$/,""),g=b._navigator&&b._navigator.userAgent.match(/OPR\/([0-6].)/g),g=g&&33>parseInt(g[0].split("/")[1],10);
b._codecs={
mp3:!(g||!f&&!d.canPlayType("audio/mp3;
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
c.ctx||n();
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
var n,y;
if(this._format&&this._format[d])n=this._format[d];
else{
y=this._src[d];
if("string"!==typeof y){
this._emit("loaderror",null,"Non-string found in selected audio sources - ignoring.");
continue
}(n=/^data:audio\/([^;
,]+);
/i.exec(y))||(n=/\.([^.]+)$/.exec(y.split("?",1)[0]));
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
var z=this,A=z._src;
if(f[A])z._duration=f[A].duration,q(z);
else if(/^data:[^;
]+;
base64,/.test(A)){
b=atob(A.split(",")[1]);
d=new Uint8Array(b.length);
for(n=0;
n<b.length;
++n)d[n]=b.charCodeAt(n);
g(d.buffer,z)
}else{
var F=new XMLHttpRequest;
F.open("GET",A,!0);
F.responseType="arraybuffer";
F.onload=function(){
var b=(F.status+"")[0];
"0"!==b&&"2"!==b&&"3"!==b?z._emit("loaderror",null,"Failed loading audio file with status: "+
F.status+"."):g(F.response,z)
};
F.onerror=function(){
z._webAudio&&(z._html5=!0,z._webAudio=!1,z._sounds=[],delete f[A],z.load())
};
try{
F.send()
}catch(G){
F.onerror()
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
for(var g=0,n=0;
n<e._sounds.length;
n++)e._sounds[n]._paused&&
!e._sounds[n]._ended&&(g++,f=e._sounds[n]._id);
1===g?b=null:f=null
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
var G=Math.max(0,0<q._seek?q._seek:e._sprite[b][0]/1E3),t=Math.max(0,(e._sprite[b][0]+e._sprite[b][1])/
1E3-G),J=1E3*t/Math.abs(q._rate);
q._paused=!1;
q._ended=!1;
q._sprite=b;
q._seek=G;
q._start=e._sprite[b][0]/1E3;
q._stop=(e._sprite[b][0]+e._sprite[b][1])/1E3;
q._loop=!(!q._loop&&!e._sprite[b][2]);
var C=q._node;
if(e._webAudio)f=function(){
e._refreshBuffer(q);
C.gain.setValueAtTime(q._muted||e._muted?0:q._volume,c.ctx.currentTime);
q._playStart=c.ctx.currentTime;
"undefined"===typeof C.bufferSource.start?q._loop?C.bufferSource.noteGrainOn(0,G,86400):C.bufferSource.noteGrainOn(0,G,t):q._loop?C.bufferSource.start(0,
G,86400):C.bufferSource.start(0,G,t);
Infinity!==J&&(e._endTimers[q._id]=setTimeout(e._ended.bind(e,q),J));
d||setTimeout(function(){
e._emit("play",q._id)
},0)
},g="running"===c.state,"loaded"===e._state&&g?f():(e.once(g?"load":"resume",f,g?q._id:null),e._clearTimer(q._id));
else{
var O=function(){
C.currentTime=G;
C.muted=q._muted||e._muted||c._muted||C.muted;
C.volume=q._volume*c.volume();
C.playbackRate=q._rate;
setTimeout(function(){
C.play();
Infinity!==J&&(e._endTimers[q._id]=setTimeout(e._ended.bind(e,
q),J));
d||e._emit("play",q._id)
},0)
},f="loaded"===e._state&&(window&&window.ejecta||!C.readyState&&c._navigator.isCocoonJS);
if(4===C.readyState||f)O();
else{
var K=function(){
O();
C.removeEventListener(c._canPlayEvent,K,!1)
};
C.addEventListener(c._canPlayEvent,K,!1);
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
var g=d._soundById(e[f]);

if(g&&!g._paused&&(g._seek=d.seek(e[f]),g._rateSeek=0,g._paused=!0,d._stopFade(e[f]),g._node))if(d._webAudio){
if(!g._node.bufferSource)break;
"undefined"===typeof g._node.bufferSource.stop?g._node.bufferSource.noteOff(0):g._node.bufferSource.stop(0);
d._cleanBuffer(g._node)
}else(!isNaN(g._node.duration)||Infinity===g._node.duration)&&g._node.pause();
c||d._emit("pause",g?g._id:null)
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
var g=d._soundById(e[f]);
if(g&&(g._seek=g._start||0,g._rateSeek=0,g._paused=!0,g._ended=!0,d._stopFade(e[f]),g._node))if(d._webAudio){
if(!g._node.bufferSource){
c||d._emit("stop",g._id);
break
}"undefined"===typeof g._node.bufferSource.stop?g._node.bufferSource.noteOff(0):g._node.bufferSource.stop(0);
d._cleanBuffer(g._node)
}else if(!isNaN(g._node.duration)||Infinity===g._node.duration)g._node.currentTime=g._start||0,g._node.pause();

g&&!c&&d._emit("stop",g._id)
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
for(var f=e._getSoundIds(d),g=0;
g<f.length;
g++){
var n=e._soundById(f[g]);
n&&(n._muted=b,e._webAudio&&n._node?n._node.gain.setValueAtTime(b?0:n._volume,c.ctx.currentTime):n._node&&(n._node.muted=c._muted?!0:b),e._emit("mute",n._id))
}return e
},volume:function(){
var b=
this,d=arguments,e,f;
if(0===d.length)return b._volume;
1===d.length||2===d.length&&"undefined"===typeof d[1]?0<=b._getSoundIds().indexOf(d[0])?f=parseInt(d[0],10):e=parseFloat(d[0]):2<=d.length&&(e=parseFloat(d[0]),f=parseInt(d[1],10));
var g;
if("undefined"!==typeof e&&0<=e&&1>=e){
if("loaded"!==b._state)return b._queue.push({
event:"volume",action:function(){
b.volume.apply(b,d)
}
}),b;
"undefined"===typeof f&&(b._volume=e);
f=b._getSoundIds(f);
for(var n=0;
n<f.length;
n++)if(g=b._soundById(f[n]))g._volume=
e,d[2]||b._stopFade(f[n]),b._webAudio&&g._node&&!g._muted?g._node.gain.setValueAtTime(e,c.ctx.currentTime):g._node&&!g._muted&&(g._node.volume=e*c.volume()),b._emit("volume",g._id)
}else return(g=f?b._soundById(f):b._sounds[0])?g._volume:0;
return b
},fade:function(b,d,e,f){
var g=this,n=Math.abs(b-d),q=b>d?"out":"in",G=n/0.01,n=0<G?e/G:e;
4>n&&(G=Math.ceil(G/(4/n)),n=4);
if("loaded"!==g._state)return g._queue.push({
event:"fade",action:function(){
g.fade(b,d,e,f)
}
}),g;
g.volume(b,f);
for(var t=g._getSoundIds(f),
J=0;
J<t.length;
J++){
var C=g._soundById(t[J]);
if(C){
f||g._stopFade(t[J]);
if(g._webAudio&&!C._muted){
var O=c.ctx.currentTime,K=O+e/1E3;
C._volume=b;
C._node.gain.setValueAtTime(b,O);
C._node.gain.linearRampToValueAtTime(d,K)
}var P=b;
C._interval=setInterval(function(b,c){
0<G&&(P+="in"===q?0.01:-0.01);
P=Math.max(0,P);
P=Math.min(1,P);
P=Math.round(100*P)/100;
g._webAudio?("undefined"===typeof f&&(g._volume=P),c._volume=P):g.volume(P,b,!0);
P===d&&(clearInterval(c._interval),c._interval=null,g.volume(P,b),g._emit("fade",
b))
}.bind(g,t[J],C),n)
}
}return g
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
var g;
if("number"===typeof e){
if("loaded"!==b._state)return b._queue.push({
event:"rate",
action:function(){
b.rate.apply(b,d)
}
}),b;
"undefined"===typeof f&&(b._rate=e);
f=b._getSoundIds(f);
for(var n=0;
n<f.length;
n++)if(g=b._soundById(f[n])){
g._rateSeek=b.seek(f[n]);
g._playStart=b._webAudio?c.ctx.currentTime:g._playStart;
g._rate=e;
b._webAudio&&g._node&&g._node.bufferSource?g._node.bufferSource.playbackRate.value=e:g._node&&(g._node.playbackRate=e);
var q=b.seek(f[n]),q=1E3*((b._sprite[g._sprite][0]+b._sprite[g._sprite][1])/1E3-q)/Math.abs(g._rate);
if(b._endTimers[f[n]]||!g._paused)b._clearTimer(f[n]),
b._endTimers[f[n]]=setTimeout(b._ended.bind(b,g),q);
b._emit("rate",g._id)
}
}else return(g=b._soundById(f))?g._rate:b._rate;
return b
},seek:function(){
var b=this,d=arguments,e,f;
0===d.length?f=b._sounds[0]._id:1===d.length?0<=b._getSoundIds().indexOf(d[0])?f=parseInt(d[0],10):(f=b._sounds[0]._id,e=parseFloat(d[0])):2===d.length&&(e=parseFloat(d[0]),f=parseInt(d[1],10));
if("undefined"===typeof f)return b;
if("loaded"!==b._state)return b._queue.push({
event:"seek",action:function(){
b.seek.apply(b,d)
}
}),
b;
var g=b._soundById(f);
if(g)if("number"===typeof e&&0<=e){
var n=b.playing(f);
n&&b.pause(f,!0);
g._seek=e;
g._ended=!1;
b._clearTimer(f);
n&&b.play(f,!0);
!b._webAudio&&g._node&&(g._node.currentTime=e);
b._emit("seek",f)
}else return b._webAudio?(e=b.playing(f)?c.ctx.currentTime-g._playStart:0,g._seek+((g._rateSeek?g._rateSeek-g._seek:0)+e*Math.abs(g._rate))):g._node.currentTime;
return b
},playing:function(b){
if("number"===typeof b)return(b=this._soundById(b))?!b._paused:!1;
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
base64,UklGRiQAAABXQVZFZm10IBAAAAABAAEARKwAAIhYAQACABAAZGF0YQAAAAA=",b[d]._node.removeEventListener("error",b[d]._errorFn,!1),b[d]._node.removeEventListener(c._canPlayEvent,
b[d]._loadFn,!1));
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
var e=this["_on"+b],f=0;
if(c)for(f=0;
f<e.length;
f++){
if(c===e[f].fn&&d===e[f].id){
e.splice(f,
1);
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
},_loadQueue:function(){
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
this._endTimers[b._id]=setTimeout(this._ended.bind(this,b),e)
}this._webAudio&&!d&&(b._paused=!0,b._ended=!0,b._seek=
b._start||0,b._rateSeek=0,this._clearTimer(b._id),this._cleanBuffer(b._node),c._autoSuspend());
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
b<this._sounds.length;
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
b._node.bufferSource=
c.ctx.createBufferSource();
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
}b.bufferSource=
null;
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
var b=this._parent,d=c._muted||this._muted||this._parent._muted?0:this._volume;
b._webAudio?(this._node="undefined"===
typeof c.ctx.createGain?c.ctx.createGainNode():c.ctx.createGain(),this._node.gain.setValueAtTime(d,c.ctx.currentTime),this._node.paused=!0,this._node.connect(c.masterGain)):(this._node=new Audio,this._errorFn=this._errorListener.bind(this),this._node.addEventListener("error",this._errorFn,!1),this._loadFn=this._loadListener.bind(this),this._node.addEventListener(c._canPlayEvent,this._loadFn,!1),this._node.src=b._src,this._node.preload="auto",this._node.volume=d*c.volume(),this._node.load());
return this
},
reset:function(){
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
this._node.removeEventListener("error",this._errorListener,!1)
},_loadListener:function(){
var b=this._parent;
b._duration=
Math.ceil(10*this._node.duration)/10;
0===Object.keys(b._sprite).length&&(b._sprite={
__default:[0,1E3*b._duration]
});
"loaded"!==b._state&&(b._state="loaded",b._emit("load"),b._loadQueue());
this._node.removeEventListener(c._canPlayEvent,this._loadFn,!1)
}
};
var f={

},g=function(b,d){
c.ctx.decodeAudioData(b,function(b){
b&&0<d._sounds.length&&(f[d._src]=b,q(d,b))
},function(){
d._emit("loaderror",null,"Decoding audio data failed.")
})
},q=function(b,c){
c&&!b._duration&&(b._duration=c.duration);
0===Object.keys(b._sprite).length&&
(b._sprite={
__default:[0,1E3*b._duration]
});
"loaded"!==b._state&&(b._state="loaded",b._emit("load"),b._loadQueue())
},n=function(){
try{
"undefined"!==typeof AudioContext?c.ctx=new AudioContext:"undefined"!==typeof webkitAudioContext?c.ctx=new webkitAudioContext:c.usingWebAudio=!1
}catch(b){
c.usingWebAudio=!1
}var d=/iP(hone|od|ad)/.test(c._navigator&&c._navigator.platform),e=c._navigator&&c._navigator.appVersion.match(/OS (\d+)_(\d+)_?(\d+)?/),e=e?parseInt(e[1],10):null;
if(d&&e&&9>e&&(d=/safari/.test(c._navigator&&
c._navigator.userAgent.toLowerCase()),c._navigator&&c._navigator.standalone&&!d||c._navigator&&!c._navigator.standalone&&!d))c.usingWebAudio=!1;
c.usingWebAudio&&(c.masterGain="undefined"===typeof c.ctx.createGain?c.ctx.createGainNode():c.ctx.createGain(),c.masterGain.gain.value=1,c.masterGain.connect(c.ctx.destination));
c._setup()
};
"function"===typeof define&&define.amd&&define([],function(){
return{
Howler:c,Howl:d
}
});
"undefined"!==typeof exports&&(exports.Howler=c,exports.Howl=d);
"undefined"!==typeof window?
(window.HowlerGlobal=b,window.Howler=c,window.Howl=d,window.Sound=e):"undefined"!==typeof global&&(global.HowlerGlobal=b,global.Howler=c,global.Howl=d,global.Sound=e)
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
HowlerGlobal.prototype.orientation=function(b,c,d,e,j,x){
if(!this.ctx||!this.ctx.listener)return this;
var u=this._orientation;
c="number"!==typeof c?u[1]:c;
d="number"!==typeof d?u[2]:d;
e="number"!==typeof e?u[3]:e;
j="number"!==typeof j?u[4]:j;
x="number"!==typeof x?u[5]:x;
if("number"===typeof b)this._orientation=[b,c,d,e,j,x],this.ctx.listener.setOrientation(b,c,d,e,j,x);
else return u;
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
var n="undefined"===typeof Howler.ctx.createStereoPanner?"spatial":"stereo";
if("undefined"===typeof c)if("number"===typeof b)d._stereo=b,d._pos=[b,0,0];
else return d._stereo;
for(var j=d._getSoundIds(c),x=0;
x<j.length;
x++){
var u=d._soundById(j[x]);
if(u)if("number"===typeof b)u._stereo=b,u._pos=[b,0,0],u._node&&(u._pannerAttr.panningModel="equalpower",(!u._panner||!u._panner.pan)&&e(u,n),"spatial"===n?u._panner.setPosition(b,0,0):u._panner.pan.value=b),d._emit("stereo",u._id);
else return u._stereo
}return d
};

Howl.prototype.pos=function(b,c,d,n){
var j=this;
if(!j._webAudio)return j;
if("loaded"!==j._state)return j._queue.push({
event:"pos",action:function(){
j.pos(b,c,d,n)
}
}),j;
c="number"!==typeof c?0:c;
d="number"!==typeof d?-0.5:d;
if("undefined"===typeof n)if("number"===typeof b)j._pos=[b,c,d];
else return j._pos;
for(var x=j._getSoundIds(n),u=0;
u<x.length;
u++){
var y=j._soundById(x[u]);
if(y)if("number"===typeof b)y._pos=[b,c,d],y._node&&((!y._panner||y._panner.pan)&&e(y,"spatial"),y._panner.setPosition(b,c,
d)),j._emit("pos",y._id);
else return y._pos
}return j
};
Howl.prototype.orientation=function(b,c,d,n){
var j=this;
if(!j._webAudio)return j;
if("loaded"!==j._state)return j._queue.push({
event:"orientation",action:function(){
j.orientation(b,c,d,n)
}
}),j;
c="number"!==typeof c?j._orientation[1]:c;
d="number"!==typeof d?j._orientation[2]:d;
if("undefined"===typeof n)if("number"===typeof b)j._orientation=[b,c,d];
else return j._orientation;
for(var x=j._getSoundIds(n),u=0;
u<x.length;
u++){
var y=j._soundById(x[u]);

if(y)if("number"===typeof b)y._orientation=[b,c,d],y._node&&(y._panner||(y._pos||(y._pos=j._pos||[0,0,-0.5]),e(y,"spatial")),y._panner.setOrientation(b,c,d)),j._emit("orientation",y._id);
else return y._orientation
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
for(var n=0;
n<d.length;
n++)if(b=this._soundById(d[n])){
var j=b._pannerAttr,j={
coneInnerAngle:"undefined"!==typeof c.coneInnerAngle?c.coneInnerAngle:j.coneInnerAngle,coneOuterAngle:"undefined"!==typeof c.coneOuterAngle?c.coneOuterAngle:j.coneOuterAngle,
coneOuterGain:"undefined"!==typeof c.coneOuterGain?c.coneOuterGain:j.coneOuterGain,distanceModel:"undefined"!==typeof c.distanceModel?c.distanceModel:j.distanceModel,maxDistance:"undefined"!==typeof c.maxDistance?c.maxDistance:j.maxDistance,panningModel:"undefined"!==typeof c.panningModel?c.panningModel:j.panningModel,refDistance:"undefined"!==typeof c.refDistance?c.refDistance:j.refDistance,rolloffFactor:"undefined"!==typeof c.rolloffFactor?c.rolloffFactor:j.rolloffFactor
},x=b._panner;
x?(x.coneInnerAngle=
j.coneInnerAngle,x.coneOuterAngle=j.coneOuterAngle,x.coneOuterGain=j.coneOuterGain,x.distanceModel=j.distanceModel,x.maxDistance=j.maxDistance,x.panningModel=j.panningModel,x.refDistance=j.refDistance,x.rolloffFactor=j.rolloffFactor):(b._pos||(b._pos=this._pos||[0,0,-0.5]),e(b,"spatial"))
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
var g=ig.$new("canvas");
g.width=b.width;
g.height=b.height;
var q=g.getContext("2d");
ig.System.SCALE.CRISP(g,q);
var F=ig.getVendorAttribute(q,"backingStorePixelRatio")||1;
ig.normalizeVendorAttribute(q,"getImageDataHD");
var G=b.width/F,t=b.height/F;
g.width=Math.ceil(G);
g.height=Math.ceil(t);
q.drawImage(b,0,0,G,t);
return 1===F?q.getImageData(c,d,e,f):q.getImageDataHD(c,d,e,f)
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
var g=d.requires[f];
ig.modules[g]?ig.modules[g].loaded||(e=!1):(e=!1,ig._loadScript(g,d.name))
}e&&d.body&&(ig._loadQueue.splice(c,1),d.loaded=!0,d.body(),b=!0,c--)
}if(b)ig._execModules();
else if(!ig.baked&&0==ig._waitForOnload&&0!=ig._loadQueue.length){
b=[];
for(c=0;
c<ig._loadQueue.length;
c++){
e=[];
g=ig._loadQueue[c].requires;
for(f=0;
f<g.length;
f++)d=ig.modules[g[f]],(!d||!d.loaded)&&e.push(g[f]);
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
b.ig.setAnimation=function(e,j){
var f=c++;
d[f]=!0;
var g=function(){
d[f]&&(b.requestAnimationFrame(g,j),e())
};
b.requestAnimationFrame(g,j);
return f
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
})?/\bparent\b/:/.*/,g=0;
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
}var x=this.prototype;
e=!0;

var u=new this;
e=!1;
for(var y in c)u[y]="function"==typeof c[y]&&"function"==typeof x[y]&&f.test(c[y])?function(b,c){
return function(){
var d=this.parent;
this.parent=x[b];
var e=c.apply(this,arguments);
this.parent=d;
return e
}
}(y,c[y]):c[y];
d.prototype=u;
d.prototype.constructor=d;
d.extend=b.ig.Class.extend;
d.inject=q;
d.classId=u.classId=++g;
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
for(var g=f.getContext("2d"),q=g.getImageData(0,0,d,e),n=0;
n<e;
n++)for(var j=0;
j<d;
j++){
var x=4*(Math.floor(n/b)*this.width+Math.floor(j/b)),u=4*(n*d+j);
q.data[u]=c.data[x];
q.data[u+1]=c.data[x+1];
q.data[u+2]=c.data[x+2];
q.data[u+3]=c.data[x+3]
}g.putImageData(q,0,0);
this.data=f
},draw:function(b,c,d,e,f,g){
if(this.loaded){
var q=ig.system.scale;
f=(f?f:this.width)*q;
g=(g?g:this.height)*q;
ig.system.context.drawImage(this.data,
d?d*q:0,e?e*q:0,f,g,ig.system.getDrawPos(b),ig.system.getDrawPos(c),f,g);
ig.Image.drawCount++
}
},drawTile:function(b,c,d,e,f,g,q){
f=f?f:e;
if(this.loaded&&!(e>this.width||f>this.height)){
var n=ig.system.scale,j=Math.floor(e*n),x=Math.floor(f*n),u=g?-1:1,y=q?-1:1;
if(g||q)ig.system.context.save(),ig.system.context.scale(u,y);
ig.system.context.drawImage(this.data,Math.floor(d*e)%this.width*n,Math.floor(d*e/this.width)*f*n,j,x,ig.system.getDrawPos(b)*u-(g?j:0),ig.system.getDrawPos(c)*y-(q?x:0),j,x);
(g||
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
for(var f=this.height+this.lineSpacing,g=0;
g<b.length;
g++)this.draw(b[g],c,d+g*f,e)
}else{
if(e==ig.Font.ALIGN.RIGHT||e==ig.Font.ALIGN.CENTER)g=this._widthForLine(b),c-=e==ig.Font.ALIGN.CENTER?g/2:g;
1!==this.alpha&&(ig.system.context.globalAlpha=this.alpha);
for(g=0;
g<b.length;
g++)e=b.charCodeAt(g),
c+=this._drawChar(e-this.firstChar,c,d);
1!==this.alpha&&(ig.system.context.globalAlpha=1);
ig.Image.drawCount+=b.length
}
},_drawChar:function(b,c,d){
if(!this.loaded||0>b||b>=this.indices.length)return 0;
var e=ig.system.scale,f=this.widthMap[b]*e,g=(this.height-2)*e;
ig.system.context.drawImage(this.data,this.indices[b]*e,0,f,g,ig.system.getDrawPos(c),ig.system.getDrawPos(d),f,g);
return this.widthMap[b]+this.letterSpacing
},_loadMetrics:function(b){
this.height=b.height-1;
this.widthMap=[];
this.indices=
[];
for(var c=ig.getImagePixels(b,0,b.height-1,b.width,1),d=0,e=0,f=0;
f<b.width;
f++){
var g=4*f+3;
127<c.data[g]?e++:128>c.data[g]&&e&&(this.widthMap.push(e),this.indices.push(f-e),d++,e=0)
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
}var g=new Audio(e);
d&&(g.addEventListener("canplaythrough",function n(c){
g.removeEventListener("canplaythrough",n,!1);
d(b,!0,c)
},!1),g.addEventListener("error",function(c){
d(b,!1,c)
},!1));
g.preload="auto";
g.load();
this.clips[b]=[g];
if(c)for(c=1;
c<ig.Sound.channels;
c++)f=new Audio(e),f.load(),this.clips[b].push(f);
return g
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
ig.main=function(b,c,d,e,f,g,q){
ig.system=new ig.System(b,d,e,f,g||1);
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
for(var g in this.tiledef)g|0>this.lastSlope&&(this.lastSlope=g|0)
},trace:function(b,c,f,g,q,n){
var j={
collision:{
x:!1,y:!1,slope:!1
},pos:{
x:b,y:c
},tile:{
x:0,y:0
}
},x=Math.ceil(Math.max(Math.abs(f),Math.abs(g))/this.tilesize);
if(1<x)for(var u=f/x,y=g/x,z=0;
z<x&&(u||y)&&!(this._traceStep(j,
b,c,u,y,q,n,f,g,z),b=j.pos.x,c=j.pos.y,j.collision.x&&(f=u=0),j.collision.y&&(g=y=0),j.collision.slope);
z++);
else this._traceStep(j,b,c,f,g,q,n,f,g,0);
return j
},_traceStep:function(b,c,f,g,q,n,j,x,u,y){
b.pos.x+=g;
b.pos.y+=q;
var z=0;
if(g){
var A=0<g?n:0,F=0>g?this.tilesize:0,z=Math.max(Math.floor(f/this.tilesize),0),G=Math.min(Math.ceil((f+j)/this.tilesize),this.height);
g=Math.floor((b.pos.x+A)/this.tilesize);
var t=Math.floor((c+A)/this.tilesize);
if(0<y||g==t||0>t||t>=this.width)t=-1;
if(0<=g&&g<this.width)for(var J=
z;
J<G&&!(-1!=t&&(z=this.data[J][t],1<z&&z<=this.lastSlope&&this._checkTileDef(b,z,c,f,x,u,n,j,t,J)));
J++)if(z=this.data[J][g],1==z||z>this.lastSlope||1<z&&this._checkTileDef(b,z,c,f,x,u,n,j,g,J)){
if(1<z&&z<=this.lastSlope&&b.collision.slope)break;
b.collision.x=!0;
b.tile.x=z;
c=b.pos.x=g*this.tilesize-A+F;
x=0;
break
}
}if(q){
A=0<q?j:0;
q=0>q?this.tilesize:0;
z=Math.max(Math.floor(b.pos.x/this.tilesize),0);
F=Math.min(Math.ceil((b.pos.x+n)/this.tilesize),this.width);
J=Math.floor((b.pos.y+A)/this.tilesize);

G=Math.floor((f+A)/this.tilesize);
if(0<y||J==G||0>G||G>=this.height)G=-1;
if(0<=J&&J<this.height)for(g=z;
g<F&&!(-1!=G&&(z=this.data[G][g],1<z&&z<=this.lastSlope&&this._checkTileDef(b,z,c,f,x,u,n,j,g,G)));
g++)if(z=this.data[J][g],1==z||z>this.lastSlope||1<z&&this._checkTileDef(b,z,c,f,x,u,n,j,g,J)){
if(1<z&&z<=this.lastSlope&&b.collision.slope)break;
b.collision.y=!0;
b.tile.y=z;
b.pos.y=J*this.tilesize-A+q;
break
}
}
},_checkTileDef:function(b,c,f,g,q,n,j,x,u,y){
var z=this.tiledef[c];
if(!z)return!1;
c=(z[2]-
z[0])*this.tilesize;
var A=(z[3]-z[1])*this.tilesize,F=z[4];
j=f+q+(0>A?j:0)-(u+z[0])*this.tilesize;
x=g+n+(0<c?x:0)-(y+z[1])*this.tilesize;
if(0<c*x-A*j){
if(0>q*-A+n*c)return F;
u=Math.sqrt(c*c+A*A);
y=A/u;
u=-c/u;
var G=j*y+x*u,z=y*G,G=u*G;
if(z*z+G*G>=q*q+n*n)return F||0.5>c*(x-n)-A*(j-q);
b.pos.x=f+q-z;
b.pos.y=g+n-G;
b.collision.slope={
x:c,y:A,nx:y,ny:u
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
trace:function(b,c,f,g){
return{
collision:{
x:!1,y:!1,slope:!1
},pos:{
x:b+f,y:c+g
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
for(var g=0;
g<d;
g++)this.preRenderedChunks[f][g]=this.preRenderChunk(g,f,g==d-1?b-g*this.chunkSize:this.chunkSize,f==e-1?
c-f*this.chunkSize:this.chunkSize)
}
},preRenderChunk:function(b,c,d,e){
var f=d/this.tilesize/ig.system.scale+1,g=e/this.tilesize/ig.system.scale+1,q=b*this.chunkSize/ig.system.scale%this.tilesize,n=c*this.chunkSize/ig.system.scale%this.tilesize;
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
e<f;
e++)for(var x=0;
x<g;
x++)if(e+b<this.width&&x+c<this.height){
var u=this.data[x+c][e+b];
u&&this.tiles.drawTile(e*this.tilesize-q,x*this.tilesize-n,u-1,this.tilesize)
}ig.system.context=d;
return j
},draw:function(){
this.tiles.loaded&&this.enabled&&(this.preRender?this.drawPreRendered():this.drawTiled())
},drawPreRendered:function(){
this.preRenderedChunks||this.preRenderMapToChunks();
var b=ig.system.getDrawPos(this.scroll.x),c=ig.system.getDrawPos(this.scroll.y);
if(this.repeat)var d=
this.width*this.tilesize*ig.system.scale,b=(b%d+d)%d,d=this.height*this.tilesize*ig.system.scale,c=(c%d+d)%d;
var d=Math.max(Math.floor(b/this.chunkSize),0),e=Math.max(Math.floor(c/this.chunkSize),0),f=Math.ceil((b+ig.system.realWidth)/this.chunkSize),g=Math.ceil((c+ig.system.realHeight)/this.chunkSize),q=this.preRenderedChunks[0].length,n=this.preRenderedChunks.length;
this.repeat||(f=Math.min(f,q),g=Math.min(g,n));
for(var j=0;
e<g;
e++){
for(var x=0,u=d;
u<f;
u++){
var y=this.preRenderedChunks[e%n][u%q],
z=-b+u*this.chunkSize-x,A=-c+e*this.chunkSize-j;
ig.system.context.drawImage(y,z,A);
ig.Image.drawCount++;
this.debugChunks&&(ig.system.context.strokeStyle="#f0f",ig.system.context.strokeRect(z,A,this.chunkSize,this.chunkSize));
this.repeat&&y.width<this.chunkSize&&z+y.width<ig.system.realWidth&&(x+=this.chunkSize-y.width,f++)
}this.repeat&&y.height<this.chunkSize&&A+y.height<ig.system.realHeight&&(j+=this.chunkSize-y.height,g++)
}
},drawTiled:function(){
for(var b=0,c=null,d=(this.scroll.x/this.tilesize).toInt(),
e=(this.scroll.y/this.tilesize).toInt(),f=this.scroll.x%this.tilesize,g=this.scroll.y%this.tilesize,q=-f-this.tilesize,f=ig.system.width+this.tilesize-f,n=ig.system.height+this.tilesize-g,j=-1,g=-g-this.tilesize;
g<n;
j++,g+=this.tilesize){
var x=j+e;
if(x>=this.height||0>x){
if(!this.repeat)continue;
x=(x%this.height+this.height)%this.height
}for(var u=-1,y=q;
y<f;
u++,y+=this.tilesize){
b=u+d;
if(b>=this.width||0>b){
if(!this.repeat)continue;
b=(b%this.width+this.width)%this.width
}if(b=this.data[x][b])(c=this.anims[b-
1])?c.draw(y,g):this.tiles.drawTile(y,g,b-1,this.tilesize)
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

},f=Math.floor(d.pos.y/this.cellSize),g=Math.floor((d.pos.x+d.size.x)/this.cellSize)+1,q=Math.floor((d.pos.y+d.size.y)/this.cellSize)+1,n=Math.floor(d.pos.x/this.cellSize);
n<g;
n++)for(var j=f;
j<q;
j++)if(b[n])if(b[n][j]){
for(var x=b[n][j],u=0;
u<x.length;
u++)d.touches(x[u])&&!e[x[u].id]&&(e[x[u].id]=!0,ig.Entity.checkPair(d,x[u]));
x.push(d)
}else b[n][j]=[d];
else b[n]={

},b[n][j]=[d]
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
if(ig.ua.mobile)var g=this.dynamicClickableEntityDivs[d].entity_pos_x,
q=this.dynamicClickableEntityDivs[d].entity_pos_y,f=this.dynamicClickableEntityDivs[d].width,e=this.dynamicClickableEntityDivs[d].height,n=Math.floor(g*this.scaleRatioMultiplier.x)+"px",q=Math.floor(q*this.scaleRatioMultiplier.y)+"px",f=Math.floor(f*this.scaleRatioMultiplier.x)+"px",c=Math.floor(e*this.scaleRatioMultiplier.y)+"px";
else var e=ig.domHandler.getElementById("#canvas"),e=ig.domHandler.getOffsets(e),n=e.left,j=e.top,g=this.dynamicClickableEntityDivs[d].entity_pos_x,q=this.dynamicClickableEntityDivs[d].entity_pos_y,
f=this.dynamicClickableEntityDivs[d].width,e=this.dynamicClickableEntityDivs[d].height,n=Math.floor(n+g*c)+"px",q=Math.floor(j+q*c)+"px",f=Math.floor(f*c)+"px",c=Math.floor(e*c)+"px";
ig.domHandler.css(b,{
"float":"left",position:"absolute",left:n,top:q,width:f,height:c,"z-index":3
})
}
},resize:function(){
this.sizeCalcs();
this.resizeLayers()
},reorient:function(){
console.log("changing orientation ...");
if(ig.ua.mobile){
var b=this.portraitMode?window.innerHeight<window.innerWidth:window.innerHeight>window.innerWidth,
c=this.domHandler.getElementById("#orientate"),d=this.domHandler.getElementById("#game");
b?(this.domHandler.show(c),this.domHandler.hide(d),console.log("portrait"+window.innerWidth+","+window.innerHeight)):(this.domHandler.show(d),this.domHandler.hide(c))
}ig.ua.mobile?(this.resize(),this.resizeAds()):this.resize()
},resizeAds:function(){
for(var b in this.adsToResize){
var c=ig.domHandler.getElementById("#"+b),d=ig.domHandler.getElementById("#"+b+"-Box"),e=(window.innerWidth-this.adsToResize[b]["box-width"])/
2+"px",f=(window.innerHeight-this.adsToResize[b]["box-height"])/2+"px";
c&&ig.domHandler.css(c,{
width:window.innerWidth,height:window.innerHeight
});
d&&ig.domHandler.css(d,{
left:e,top:f
})
}
},samsungFix:function(){
ig.ua.android&&!(4.2>parseFloat(navigator.userAgent.slice(navigator.userAgent.indexOf("Android")+8,navigator.userAgent.indexOf("Android")+11)))&&(!(0>navigator.userAgent.indexOf("GT"))&&!(0<navigator.userAgent.indexOf("Chrome"))&&!(0<navigator.userAgent.indexOf("Firefox")))&&(document.addEventListener("touchstart",
function(b){
b.preventDefault();
return!1
},!1),document.addEventListener("touchmove",function(b){
b.preventDefault();
return!1
},!1),document.addEventListener("touchend",function(b){
b.preventDefault();
return!1
},!1))
},orientationInterval:null,orientationTimeout:null,orientationHandler:function(){
this.reorient();
window.scrollTo(0,1)
},orientationDelayHandler:function(){
null==this.orientationInterval&&(this.orientationInterval=window.setInterval(this.orientationHandler.bind(this),100));
null==this.orientationTimeout&&
(this.orientationTimeout=window.setTimeout(function(){
this.clearAllIntervals()
}.bind(this),2E3))
},clearAllIntervals:function(){
window.clearInterval(this.orientationInterval);
this.orientationInterval=null;
window.clearTimeout(this.orientationTimeout);
this.orientationTimeout=null
},eventListenerSetup:function(){
ig.ua.iOS?(window.addEventListener("orientationchange",this.orientationDelayHandler.bind(this)),window.addEventListener("resize",this.orientationDelayHandler.bind(this))):(window.addEventListener("orientationchange",
this.orientationHandler.bind(this)),window.addEventListener("resize",this.orientationHandler.bind(this)));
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
bgmPlaying:!1,isSupported:!1,muteFlag:!1,pausedTime:0,webaudio:null,useHTML5Audio:!1,audio:null,inactiveAudio:null,codecs:null,_volume:1,soundList:{

},init:function(b){
this.webaudio={
compatibility:{

},gainNode:null,buffer:null,source_loop:{

},source_once:{

}
};
try{
this.AudioContext=window.AudioContext||window.webkitAudioContext,this.webaudio.context=new this.AudioContext,
this.isSupported=!0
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
this.webaudio.gainNode=this.webaudio.context.createGain();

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
var g=c+"."+ig.Sound.FORMAT.OGG.ext;
ig.ua.mobile?ig.ua.iOS&&(g=b):(c=navigator.userAgent.toLowerCase(),
-1!=c.indexOf("safari")&&-1>=c.indexOf("chrome")&&(g=b));
var q=new XMLHttpRequest;
q.open("GET",g,!0);
q.responseType="arraybuffer";
q.onload=function(){
this.webaudio.context.decodeAudioData(q.response,function(b){
this.webaudio.buffer=b;
this.webaudio.source_loop={

};
this.bgmPlaying?this.play():this.stop()
}.bind(this),function(){
console.log('Error decoding audio "'+g+'".')
})
}.bind(this);
q.send();
break
}
},initIOSWebAudioUnlock:function(){
if(this.webaudio){
webaudio=this.webaudio;
var b=function(){
var c=webaudio.context,
d=c.createBuffer(1,1,22050),e=c.createBufferSource();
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
").replace(/^no$/,""),opus:!!c.canPlayType('audio/ogg;
 codecs="opus"').replace(/^no$/,
""),ogg:!!c.canPlayType('audio/ogg;
 codecs="vorbis"').replace(/^no$/,""),wav:!!c.canPlayType('audio/wav;
 codecs="1"').replace(/^no$/,""),aac:!!c.canPlayType("audio/aac;
").replace(/^no$/,""),m4a:!!(c.canPlayType("audio/x-m4a;
")||c.canPlayType("audio/m4a;
")||c.canPlayType("audio/aac;
")).replace(/^no$/,""),mp4:!!(c.canPlayType("audio/x-mp4;
")||c.canPlayType("audio/mp4;
")||c.canPlayType("audio/aac;
")).replace(/^no$/,""),weba:!!c.canPlayType('audio/webm;
 codecs="vorbis"').replace(/^no$/,"")
};
this.is={
ff:Boolean(null!=
window.mozInnerScreenX&&/firefox/.test(navigator.userAgent.toLowerCase())),ie:Boolean(document.all&&!window.opera),opera:Boolean(window.opera),chrome:Boolean(window.chrome),safari:Boolean(!window.chrome&&/safari/.test(navigator.userAgent.toLowerCase())&&window.getComputedStyle&&!window.globalStorage&&!window.opera)
};
this.playDelay=-60;
this.stopDelay=30;
this.is.chrome&&(this.playDelay=-25);
this.is.chrome&&(this.stopDelay=25);
this.is.ff&&(this.playDelay=-25);
this.is.ff&&(this.stopDelay=85);
this.is.opera&&
(this.playDelay=5);
this.is.opera&&(this.stopDelay=0);
for(var d in b){
this.soundList[d]=d;
var e=b[d].path,c=e+"."+ig.Sound.FORMAT.OGG.ext,e=e+"."+ig.Sound.FORMAT.MP3.ext,f=null;
this.codecs[ig.Sound.FORMAT.OGG.ext.toLowerCase()]?f=c:this.codecs[ig.Sound.FORMAT.MP3.ext.toLowerCase()]&&(f=e);
if(f){
ig.ua.mobile?ig.ua.iOS&&(f=e):(b=navigator.userAgent.toLowerCase(),-1!=b.indexOf("safari")&&-1>=b.indexOf("chrome")&&(f=e));
this.audio.addEventListener("error",function(){
this.audio.error&&4===this.audio.error.code&&
(this.isSupported=!1)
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
var g=function(){
this._duration=this.audio.duration;
this._loaded||(this._loaded=!0);
this.bgmPlaying?this.play():this.stop();
this.audio.removeEventListener("canplaythrough",g,!1)
}.bind(this);
this.audio.addEventListener("canplaythrough",
g,!1);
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
isNaN(b)&&(b=0,this.pausedTime&&(b=this.pausedTime));
this.webaudio.source_loop._startTime=
this.webaudio.context.currentTime;
if("noteOn"===this.webaudio.compatibility.start)this.webaudio.source_once=this.webaudio.context.createBufferSource(),this.webaudio.source_once.buffer=this.webaudio.buffer,this.webaudio.source_once.connect(this.webaudio.gainNode),this.webaudio.source_once.noteGrainOn(0,b,this.webaudio.buffer.duration-b),this.webaudio.source_loop[this.webaudio.compatibility.start](this.webaudio.context.currentTime+(this.webaudio.buffer.duration-b));
else this.webaudio.source_loop[this.webaudio.compatibility.start](0,
b);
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
}.bind(this),
1E3*d+this.playDelay);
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
this.bgmPlaying=!1;
if(this.isSupported)if(this.webaudio){
if(this.webaudio.source_loop._playing&&
(this.webaudio.source_loop[this.webaudio.compatibility.stop](0),this.webaudio.source_loop._playing=!1,this.pausedTime+=this.webaudio.context.currentTime-this.webaudio.source_loop._startTime,this.pausedTime%=this.webaudio.source_loop.buffer.duration,this.webaudio.source_loop._startTime=0,"noteOn"===this.webaudio.compatibility.start))this.webaudio.source_once[this.webaudio.compatibility.stop](0)
}else if(this.audio){
var b=this.audio;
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
!1==this.muteFlag&&(this.muteFlag=!0,this.bgmPlaying&&(this.stop(),this.bgmPlaying=
!0))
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
},button:{
path:"media/audio/button"
},bullet:{
path:"media/audio/bullet"
},smash:{
path:"media/audio/smash"
},coin:{
path:"media/audio/coin"
},hurt:{
path:"media/audio/hurt"
},hurt1:{
path:"media/audio/hurt1"
},hurt2:{
path:"media/audio/hurt2"
},
hurt3:{
path:"media/audio/hurt3"
},hurtf:{
path:"media/audio/hurtf"
},whoosh:{
path:"media/audio/whoosh"
},crown1:{
path:"media/audio/crown1"
},crown2:{
path:"media/audio/crown2"
},crown3:{
path:"media/audio/crown3"
},win:{
path:"media/audio/win"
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
var g=b.touches[f];
g&&this.touches.push({
x:(g.clientX-e.left)/c,y:(g.clientY-e.top)/d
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
var g=b.touches[f];
g&&this.touches.push({
x:(g.clientX-e.left)/c,y:(g.clientY-e.top)/d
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
for(var g=b[f],q="undefined"!=typeof g.identifier?g.identifier:"undefined"!=typeof g.pointerId?g.pointerId:1,n=(g.clientX-e.left)/c,g=(g.clientY-e.top)/d,j=0;
j<this.touches.length;
++j)this.touches[j].identifier==q&&this.touches.splice(j,1);
this.touches.push({
x:n,y:g,identifier:q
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
"undefined"!=typeof b.identifier?b.identifier:"undefined"!=typeof b.pointerId?b.pointerId:1,g=0;
g<this.touches.length;
++g)if(this.touches[g].identifier==f){
var q=(b.clientY-e.top)/d;
this.touches[g].x=(b.clientX-e.left)/c;
this.touches[g].y=q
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
splashDesktop:new ig.Image("media/graphics/game/home/loadingbg.png"),splashMobile:new ig.Image("media/graphics/game/home/loadingbg.png"),loadingBarImage:new ig.Image("media/graphics/game/home/loadingbar.png"),loadingBarSize:{
x:385,y:16
},init:function(b,c){
this.parent(b,c);
ig.apiHandler.run("MJSPreroll")
},end:function(){
this.parent();
if(ig.ua.mobile){
var b=ig.domHandler.getElementById("#play");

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
},draw:function(){
this._drawStatus+=
(this.status-this._drawStatus)/5;
ig.system.context.font="15px Vincentio";
ig.system.context.fillText("Vincentio",-100,-100);
ig.system.context.fillStyle="#000";
ig.system.context.fillRect(0,0,ig.system.width,ig.system.height);
var b=ig.system.scale;
ig.system.context.fillStyle="#fff";
ig.system.context.fillRect(NaN*b,NaN*b,NaN*b,NaN*b);
ig.system.context.fillStyle="#000";
ig.system.context.fillRect(NaN*b+b,NaN*b+b,NaN*b-b-b,NaN*b-b-b);
ig.system.context.fillStyle="#A00A2D";
ig.system.context.fillRect(NaN*b,
NaN*b,NaN*b*this._drawStatus,NaN*b);
ig.system.context.fillStyle="#ffffff";
ig.system.context.font="16px Arial";
var c=_STRINGS.Splash.Loading,d;
d=ig.system.width/2-ig.system.context.measureText(c).width/2;
b=NaN*b+18;
ig.system.context.fillText(c,d,b);
ig.system.context.font="bold 14px Arial";
ig.system.context.fillStyle="#000000";
c=_STRINGS.Splash.LogoLine1;
ig.ua.mobile?(d=ig.system.width/2-ig.system.context.measureText(c).width/2,b=380):(d=ig.system.width/2-ig.system.context.measureText(c).width/2,b=
325);
ig.system.context.font="bold 12px Arial";
ig.system.context.fillText(c,d,b);
c=_STRINGS.Splash.LogoLine2;
ig.ua.mobile?(d=ig.system.width/2-ig.system.context.measureText(c).width/2,b=395):(d=ig.system.width/2-ig.system.context.measureText(c).width/2,b=340);
ig.system.context.font="bold 12px Arial";
ig.system.context.fillText(c,d,b);
this.splashDesktop.draw(0,0);
this.loadingBarImage.draw(126,410,0,0,this.loadingBarSize.x*this._drawStatus,this.loadingBarSize.y)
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

},g={

},q={

},n=0,j=!1,x=!1,u=!1;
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
u=b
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
x=!0;
j=new ig.Timer;
for(var d in c)this.initEnd(d,c,g);
for(d in g)this.initStart(d,g,b,f),this.initDelta(d,q,b,g)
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
if(!x)return!1;
if(this.delay){
if(j.delta()<this.delay)return;
this.delay=0;
j.reset()
}if(this.paused||this.complete)return!1;
var c=(j.delta()+n)/this.duration,c=1<c?1:c,d=this.easing(c);
for(property in q)this.propUpdate(property,b,f,q,d);
if(1<=c){
if(0==this.loopNum||
!this.loop){
this.complete=!0;
if(this.onComplete)this.onComplete();
u&&u.start();
return!1
}if(this.loop==ig.Tween.Loop.Revert){
for(property in f)this.propSet(property,f,b);
n=0;
j.reset();
-1!=this.loopNum&&this.loopNum--
}else if(this.loop==ig.Tween.Loop.Reverse){
c={

};
d={

};
ig.merge(c,g);
ig.merge(d,f);
ig.merge(f,c);
ig.merge(g,d);
for(property in g)this.initDelta(property,q,b,g);
n=0;
j.reset();
-1!=this.loopNum&&this.loopNum--
}
}
};
this.pause=function(){
this.paused=!0;
j&&j.delta&&(n+=j.delta())
};
this.resume=function(){
this.paused=
!1;
j&&j.reset&&j.reset()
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
var Box2D={
SCALE:0.1
};

(function(b,c){
function d(){

}!(Object.prototype.defineProperty instanceof Function)&&Object.prototype.__defineGetter__ instanceof Function&&Object.prototype.__defineSetter__ instanceof Function&&(Object.defineProperty=function(b,c,d){
d.get instanceof Function&&b.__defineGetter__(c,d.get);
d.set instanceof Function&&b.__defineSetter__(c,d.set)
});
b.inherit=function(b,c){
d.prototype=c.prototype;
b.prototype=new d;
b.prototype.constructor=b
};
b.generateCallback=function(b,c){
return function(){
c.apply(b,arguments)
}
};

b.NVector=function(b){
b===c&&(b=0);
for(var d=Array(b||0),g=0;
g<b;
++g)d[g]=0;
return d
};
b.is=function(b,d){
return null===b?!1:d instanceof Function&&b instanceof d||b.constructor.__implements!=c&&b.constructor.__implements[d]?!0:!1
};
b.parseUInt=function(b){
return Math.abs(parseInt(b))
}
})(Box2D);
var Vector=Array,Vector_a2j_Number=Box2D.NVector;
"undefined"===typeof Box2D&&(Box2D={

});
"undefined"===typeof Box2D.Collision&&(Box2D.Collision={

});

"undefined"===typeof Box2D.Collision.Shapes&&(Box2D.Collision.Shapes={

});
"undefined"===typeof Box2D.Common&&(Box2D.Common={

});
"undefined"===typeof Box2D.Common.Math&&(Box2D.Common.Math={

});
"undefined"===typeof Box2D.Dynamics&&(Box2D.Dynamics={

});
"undefined"===typeof Box2D.Dynamics.Contacts&&(Box2D.Dynamics.Contacts={

});
"undefined"===typeof Box2D.Dynamics.Controllers&&(Box2D.Dynamics.Controllers={

});
"undefined"===typeof Box2D.Dynamics.Joints&&(Box2D.Dynamics.Joints={

});

(function(){
function b(){
b.b2AABB.apply(this,arguments)
}function c(){
c.b2Bound.apply(this,arguments)
}function d(){
d.b2BoundValues.apply(this,arguments);
this.constructor===d&&this.b2BoundValues.apply(this,arguments)
}function e(){
e.b2Collision.apply(this,arguments)
}function f(){
f.b2ContactID.apply(this,arguments);
this.constructor===f&&this.b2ContactID.apply(this,arguments)
}function g(){
g.b2ContactPoint.apply(this,arguments)
}function q(){
q.b2Distance.apply(this,arguments)
}function n(){
n.b2DistanceInput.apply(this,
arguments)
}function j(){
j.b2DistanceOutput.apply(this,arguments)
}function x(){
x.b2DistanceProxy.apply(this,arguments)
}function u(){
u.b2DynamicTree.apply(this,arguments);
this.constructor===u&&this.b2DynamicTree.apply(this,arguments)
}function y(){
y.b2DynamicTreeBroadPhase.apply(this,arguments)
}function z(){
z.b2DynamicTreeNode.apply(this,arguments)
}function A(){
A.b2DynamicTreePair.apply(this,arguments)
}function F(){
F.b2Manifold.apply(this,arguments);
this.constructor===F&&this.b2Manifold.apply(this,arguments)
}
function G(){
G.b2ManifoldPoint.apply(this,arguments);
this.constructor===G&&this.b2ManifoldPoint.apply(this,arguments)
}function t(){
t.b2Point.apply(this,arguments)
}function J(){
J.b2RayCastInput.apply(this,arguments);
this.constructor===J&&this.b2RayCastInput.apply(this,arguments)
}function C(){
C.b2RayCastOutput.apply(this,arguments)
}function O(){
O.b2Segment.apply(this,arguments)
}function K(){
K.b2SeparationFunction.apply(this,arguments)
}function P(){
P.b2Simplex.apply(this,arguments);
this.constructor===
P&&this.b2Simplex.apply(this,arguments)
}function I(){
I.b2SimplexCache.apply(this,arguments)
}function U(){
U.b2SimplexVertex.apply(this,arguments)
}function N(){
N.b2TimeOfImpact.apply(this,arguments)
}function Q(){
Q.b2TOIInput.apply(this,arguments)
}function X(){
X.b2WorldManifold.apply(this,arguments);
this.constructor===X&&this.b2WorldManifold.apply(this,arguments)
}function R(){
R.ClipVertex.apply(this,arguments)
}function p(){
p.Features.apply(this,arguments)
}function v(){
v.b2CircleShape.apply(this,arguments);

this.constructor===v&&this.b2CircleShape.apply(this,arguments)
}function E(){
E.b2EdgeChainDef.apply(this,arguments);
this.constructor===E&&this.b2EdgeChainDef.apply(this,arguments)
}function B(){
B.b2EdgeShape.apply(this,arguments);
this.constructor===B&&this.b2EdgeShape.apply(this,arguments)
}function L(){
L.b2MassData.apply(this,arguments)
}function H(){
H.b2PolygonShape.apply(this,arguments);
this.constructor===H&&this.b2PolygonShape.apply(this,arguments)
}function S(){
S.b2Shape.apply(this,arguments);
this.constructor===
S&&this.b2Shape.apply(this,arguments)
}function l(){
l.b2Color.apply(this,arguments);
this.constructor===l&&this.b2Color.apply(this,arguments)
}function s(){
s.b2Settings.apply(this,arguments)
}function M(){
M.b2Mat22.apply(this,arguments);
this.constructor===M&&this.b2Mat22.apply(this,arguments)
}function r(){
r.b2Mat33.apply(this,arguments);
this.constructor===r&&this.b2Mat33.apply(this,arguments)
}function D(){
D.b2Math.apply(this,arguments)
}function Y(){
Y.b2Sweep.apply(this,arguments)
}function fa(){
fa.b2Transform.apply(this,
arguments);
this.constructor===fa&&this.b2Transform.apply(this,arguments)
}function ga(){
ga.b2Vec2.apply(this,arguments);
this.constructor===ga&&this.b2Vec2.apply(this,arguments)
}function Z(){
Z.b2Vec3.apply(this,arguments);
this.constructor===Z&&this.b2Vec3.apply(this,arguments)
}function m(){
m.b2Body.apply(this,arguments);
this.constructor===m&&this.b2Body.apply(this,arguments)
}function ka(){
ka.b2BodyDef.apply(this,arguments);
this.constructor===ka&&this.b2BodyDef.apply(this,arguments)
}function Ka(){
Ka.b2ContactFilter.apply(this,
arguments)
}function pa(){
pa.b2ContactImpulse.apply(this,arguments)
}function yb(){
yb.b2ContactListener.apply(this,arguments)
}function ab(){
ab.b2ContactManager.apply(this,arguments);
this.constructor===ab&&this.b2ContactManager.apply(this,arguments)
}function La(){
La.b2DebugDraw.apply(this,arguments);
this.constructor===La&&this.b2DebugDraw.apply(this,arguments)
}function zb(){
zb.b2DestructionListener.apply(this,arguments)
}function Ab(){
Ab.b2FilterData.apply(this,arguments)
}function bb(){
bb.b2Fixture.apply(this,
arguments);
this.constructor===bb&&this.b2Fixture.apply(this,arguments)
}function cb(){
cb.b2FixtureDef.apply(this,arguments);
this.constructor===cb&&this.b2FixtureDef.apply(this,arguments)
}function db(){
db.b2Island.apply(this,arguments);
this.constructor===db&&this.b2Island.apply(this,arguments)
}function Bb(){
Bb.b2TimeStep.apply(this,arguments)
}function eb(){
eb.b2World.apply(this,arguments);
this.constructor===eb&&this.b2World.apply(this,arguments)
}function Ba(){
Ba.b2CircleContact.apply(this,arguments)
}
function Ma(){
Ma.b2Contact.apply(this,arguments);
this.constructor===Ma&&this.b2Contact.apply(this,arguments)
}function Na(){
Na.b2ContactConstraint.apply(this,arguments);
this.constructor===Na&&this.b2ContactConstraint.apply(this,arguments)
}function Cb(){
Cb.b2ContactConstraintPoint.apply(this,arguments)
}function Oa(){
Oa.b2ContactEdge.apply(this,arguments)
}function ba(){
ba.b2ContactFactory.apply(this,arguments);
this.constructor===ba&&this.b2ContactFactory.apply(this,arguments)
}function Ca(){
Ca.b2ContactRegister.apply(this,
arguments)
}function qa(){
qa.b2ContactResult.apply(this,arguments)
}function va(){
va.b2ContactSolver.apply(this,arguments);
this.constructor===va&&this.b2ContactSolver.apply(this,arguments)
}function Da(){
Da.b2EdgeAndCircleContact.apply(this,arguments)
}function da(){
da.b2NullContact.apply(this,arguments);
this.constructor===da&&this.b2NullContact.apply(this,arguments)
}function ra(){
ra.b2PolyAndCircleContact.apply(this,arguments)
}function Ea(){
Ea.b2PolyAndEdgeContact.apply(this,arguments)
}function Pa(){
Pa.b2PolygonContact.apply(this,
arguments)
}function ta(){
ta.b2PositionSolverManifold.apply(this,arguments);
this.constructor===ta&&this.b2PositionSolverManifold.apply(this,arguments)
}function fb(){
fb.b2BuoyancyController.apply(this,arguments)
}function W(){
W.b2ConstantAccelController.apply(this,arguments)
}function Qb(){
Qb.b2ConstantForceController.apply(this,arguments)
}function ub(){
ub.b2Controller.apply(this,arguments)
}function tb(){
tb.b2ControllerEdge.apply(this,arguments)
}function la(){
la.b2GravityController.apply(this,arguments)
}
function gb(){
gb.b2TensorDampingController.apply(this,arguments)
}function Qa(){
Qa.b2DistanceJoint.apply(this,arguments);
this.constructor===Qa&&this.b2DistanceJoint.apply(this,arguments)
}function Ra(){
Ra.b2DistanceJointDef.apply(this,arguments);
this.constructor===Ra&&this.b2DistanceJointDef.apply(this,arguments)
}function hb(){
hb.b2FrictionJoint.apply(this,arguments);
this.constructor===hb&&this.b2FrictionJoint.apply(this,arguments)
}function ib(){
ib.b2FrictionJointDef.apply(this,arguments);
this.constructor===
ib&&this.b2FrictionJointDef.apply(this,arguments)
}function jb(){
jb.b2GearJoint.apply(this,arguments);
this.constructor===jb&&this.b2GearJoint.apply(this,arguments)
}function kb(){
kb.b2GearJointDef.apply(this,arguments);
this.constructor===kb&&this.b2GearJointDef.apply(this,arguments)
}function lb(){
lb.b2Jacobian.apply(this,arguments)
}function Sa(){
Sa.b2Joint.apply(this,arguments);
this.constructor===Sa&&this.b2Joint.apply(this,arguments)
}function Fa(){
Fa.b2JointDef.apply(this,arguments);
this.constructor===
Fa&&this.b2JointDef.apply(this,arguments)
}function mb(){
mb.b2JointEdge.apply(this,arguments)
}function nb(){
nb.b2LineJoint.apply(this,arguments);
this.constructor===nb&&this.b2LineJoint.apply(this,arguments)
}function ob(){
ob.b2LineJointDef.apply(this,arguments);
this.constructor===ob&&this.b2LineJointDef.apply(this,arguments)
}function pb(){
pb.b2MouseJoint.apply(this,arguments);
this.constructor===pb&&this.b2MouseJoint.apply(this,arguments)
}function Ta(){
Ta.b2MouseJointDef.apply(this,arguments);
this.constructor===
Ta&&this.b2MouseJointDef.apply(this,arguments)
}function Ua(){
Ua.b2PrismaticJoint.apply(this,arguments);
this.constructor===Ua&&this.b2PrismaticJoint.apply(this,arguments)
}function qb(){
qb.b2PrismaticJointDef.apply(this,arguments);
this.constructor===qb&&this.b2PrismaticJointDef.apply(this,arguments)
}function T(){
T.b2PulleyJoint.apply(this,arguments);
this.constructor===T&&this.b2PulleyJoint.apply(this,arguments)
}function ua(){
ua.b2PulleyJointDef.apply(this,arguments);
this.constructor===ua&&this.b2PulleyJointDef.apply(this,
arguments)
}function Xa(){
Xa.b2RevoluteJoint.apply(this,arguments);
this.constructor===Xa&&this.b2RevoluteJoint.apply(this,arguments)
}function oa(){
oa.b2RevoluteJointDef.apply(this,arguments);
this.constructor===oa&&this.b2RevoluteJointDef.apply(this,arguments)
}function wa(){
wa.b2WeldJoint.apply(this,arguments);
this.constructor===wa&&this.b2WeldJoint.apply(this,arguments)
}function xa(){
xa.b2WeldJointDef.apply(this,arguments);
this.constructor===xa&&this.b2WeldJointDef.apply(this,arguments)
}Box2D.Collision.IBroadPhase=
"Box2D.Collision.IBroadPhase";
Box2D.Collision.b2AABB=b;
Box2D.Collision.b2Bound=c;
Box2D.Collision.b2BoundValues=d;
Box2D.Collision.b2Collision=e;
Box2D.Collision.b2ContactID=f;
Box2D.Collision.b2ContactPoint=g;
Box2D.Collision.b2Distance=q;
Box2D.Collision.b2DistanceInput=n;
Box2D.Collision.b2DistanceOutput=j;
Box2D.Collision.b2DistanceProxy=x;
Box2D.Collision.b2DynamicTree=u;
Box2D.Collision.b2DynamicTreeBroadPhase=y;
Box2D.Collision.b2DynamicTreeNode=z;
Box2D.Collision.b2DynamicTreePair=A;
Box2D.Collision.b2Manifold=
F;
Box2D.Collision.b2ManifoldPoint=G;
Box2D.Collision.b2Point=t;
Box2D.Collision.b2RayCastInput=J;
Box2D.Collision.b2RayCastOutput=C;
Box2D.Collision.b2Segment=O;
Box2D.Collision.b2SeparationFunction=K;
Box2D.Collision.b2Simplex=P;
Box2D.Collision.b2SimplexCache=I;
Box2D.Collision.b2SimplexVertex=U;
Box2D.Collision.b2TimeOfImpact=N;
Box2D.Collision.b2TOIInput=Q;
Box2D.Collision.b2WorldManifold=X;
Box2D.Collision.ClipVertex=R;
Box2D.Collision.Features=p;
Box2D.Collision.Shapes.b2CircleShape=v;
Box2D.Collision.Shapes.b2EdgeChainDef=
E;
Box2D.Collision.Shapes.b2EdgeShape=B;
Box2D.Collision.Shapes.b2MassData=L;
Box2D.Collision.Shapes.b2PolygonShape=H;
Box2D.Collision.Shapes.b2Shape=S;
Box2D.Common.b2internal="Box2D.Common.b2internal";
Box2D.Common.b2Color=l;
Box2D.Common.b2Settings=s;
Box2D.Common.Math.b2Mat22=M;
Box2D.Common.Math.b2Mat33=r;
Box2D.Common.Math.b2Math=D;
Box2D.Common.Math.b2Sweep=Y;
Box2D.Common.Math.b2Transform=fa;
Box2D.Common.Math.b2Vec2=ga;
Box2D.Common.Math.b2Vec3=Z;
Box2D.Dynamics.b2Body=m;
Box2D.Dynamics.b2BodyDef=ka;
Box2D.Dynamics.b2ContactFilter=
Ka;
Box2D.Dynamics.b2ContactImpulse=pa;
Box2D.Dynamics.b2ContactListener=yb;
Box2D.Dynamics.b2ContactManager=ab;
Box2D.Dynamics.b2DebugDraw=La;
Box2D.Dynamics.b2DestructionListener=zb;
Box2D.Dynamics.b2FilterData=Ab;
Box2D.Dynamics.b2Fixture=bb;
Box2D.Dynamics.b2FixtureDef=cb;
Box2D.Dynamics.b2Island=db;
Box2D.Dynamics.b2TimeStep=Bb;
Box2D.Dynamics.b2World=eb;
Box2D.Dynamics.Contacts.b2CircleContact=Ba;
Box2D.Dynamics.Contacts.b2Contact=Ma;
Box2D.Dynamics.Contacts.b2ContactConstraint=Na;
Box2D.Dynamics.Contacts.b2ContactConstraintPoint=
Cb;
Box2D.Dynamics.Contacts.b2ContactEdge=Oa;
Box2D.Dynamics.Contacts.b2ContactFactory=ba;
Box2D.Dynamics.Contacts.b2ContactRegister=Ca;
Box2D.Dynamics.Contacts.b2ContactResult=qa;
Box2D.Dynamics.Contacts.b2ContactSolver=va;
Box2D.Dynamics.Contacts.b2EdgeAndCircleContact=Da;
Box2D.Dynamics.Contacts.b2NullContact=da;
Box2D.Dynamics.Contacts.b2PolyAndCircleContact=ra;
Box2D.Dynamics.Contacts.b2PolyAndEdgeContact=Ea;
Box2D.Dynamics.Contacts.b2PolygonContact=Pa;
Box2D.Dynamics.Contacts.b2PositionSolverManifold=
ta;
Box2D.Dynamics.Controllers.b2BuoyancyController=fb;
Box2D.Dynamics.Controllers.b2ConstantAccelController=W;
Box2D.Dynamics.Controllers.b2ConstantForceController=Qb;
Box2D.Dynamics.Controllers.b2Controller=ub;
Box2D.Dynamics.Controllers.b2ControllerEdge=tb;
Box2D.Dynamics.Controllers.b2GravityController=la;
Box2D.Dynamics.Controllers.b2TensorDampingController=gb;
Box2D.Dynamics.Joints.b2DistanceJoint=Qa;
Box2D.Dynamics.Joints.b2DistanceJointDef=Ra;
Box2D.Dynamics.Joints.b2FrictionJoint=hb;
Box2D.Dynamics.Joints.b2FrictionJointDef=
ib;
Box2D.Dynamics.Joints.b2GearJoint=jb;
Box2D.Dynamics.Joints.b2GearJointDef=kb;
Box2D.Dynamics.Joints.b2Jacobian=lb;
Box2D.Dynamics.Joints.b2Joint=Sa;
Box2D.Dynamics.Joints.b2JointDef=Fa;
Box2D.Dynamics.Joints.b2JointEdge=mb;
Box2D.Dynamics.Joints.b2LineJoint=nb;
Box2D.Dynamics.Joints.b2LineJointDef=ob;
Box2D.Dynamics.Joints.b2MouseJoint=pb;
Box2D.Dynamics.Joints.b2MouseJointDef=Ta;
Box2D.Dynamics.Joints.b2PrismaticJoint=Ua;
Box2D.Dynamics.Joints.b2PrismaticJointDef=qb;
Box2D.Dynamics.Joints.b2PulleyJoint=
T;
Box2D.Dynamics.Joints.b2PulleyJointDef=ua;
Box2D.Dynamics.Joints.b2RevoluteJoint=Xa;
Box2D.Dynamics.Joints.b2RevoluteJointDef=oa;
Box2D.Dynamics.Joints.b2WeldJoint=wa;
Box2D.Dynamics.Joints.b2WeldJointDef=xa
})();
Box2D.postDefs=[];

(function(){
var b=Box2D.Collision.Shapes.b2CircleShape,c=Box2D.Collision.Shapes.b2PolygonShape,d=Box2D.Collision.Shapes.b2Shape,e=Box2D.Common.b2Settings,f=Box2D.Common.Math.b2Math,g=Box2D.Common.Math.b2Sweep,q=Box2D.Common.Math.b2Transform,n=Box2D.Common.Math.b2Vec2,j=Box2D.Collision.b2AABB,x=Box2D.Collision.b2Bound,u=Box2D.Collision.b2BoundValues,y=Box2D.Collision.b2Collision,z=Box2D.Collision.b2ContactID,A=Box2D.Collision.b2ContactPoint,F=Box2D.Collision.b2Distance,G=Box2D.Collision.b2DistanceInput,
t=Box2D.Collision.b2DistanceOutput,J=Box2D.Collision.b2DistanceProxy,C=Box2D.Collision.b2DynamicTree,O=Box2D.Collision.b2DynamicTreeBroadPhase,K=Box2D.Collision.b2DynamicTreeNode,P=Box2D.Collision.b2DynamicTreePair,I=Box2D.Collision.b2Manifold,U=Box2D.Collision.b2ManifoldPoint,N=Box2D.Collision.b2Point,Q=Box2D.Collision.b2RayCastInput,X=Box2D.Collision.b2RayCastOutput,R=Box2D.Collision.b2Segment,p=Box2D.Collision.b2SeparationFunction,v=Box2D.Collision.b2Simplex,E=Box2D.Collision.b2SimplexCache,B=
Box2D.Collision.b2SimplexVertex,L=Box2D.Collision.b2TimeOfImpact,H=Box2D.Collision.b2TOIInput,S=Box2D.Collision.b2WorldManifold,l=Box2D.Collision.ClipVertex,s=Box2D.Collision.Features,M=Box2D.Collision.IBroadPhase;
j.b2AABB=function(){
this.lowerBound=new n;
this.upperBound=new n
};
j.prototype.IsValid=function(){
var b=this.upperBound.y-this.lowerBound.y;
return 0<=this.upperBound.x-this.lowerBound.x&&0<=b&&this.lowerBound.IsValid()&&this.upperBound.IsValid()
};
j.prototype.GetCenter=function(){
return new n((this.lowerBound.x+
this.upperBound.x)/2,(this.lowerBound.y+this.upperBound.y)/2)
};
j.prototype.GetExtents=function(){
return new n((this.upperBound.x-this.lowerBound.x)/2,(this.upperBound.y-this.lowerBound.y)/2)
};
j.prototype.Contains=function(b){
return this.lowerBound.x<=b.lowerBound.x&&this.lowerBound.y<=b.lowerBound.y&&b.upperBound.x<=this.upperBound.x&&b.upperBound.y<=this.upperBound.y
};
j.prototype.RayCast=function(b,c){
var d=-Number.MAX_VALUE,l=Number.MAX_VALUE,e=c.p1.x,p=c.p1.y,m=c.p2.x-c.p1.x,j=c.p2.y-c.p1.y,f=
Math.abs(j),s=b.normal,g=0,n=0,v=0;
if(Math.abs(m)<Number.MIN_VALUE){
if(e<this.lowerBound.x||this.upperBound.x<e)return!1
}else if(g=1/m,n=(this.lowerBound.x-e)*g,g*=this.upperBound.x-e,v=-1,n>g&&(v=n,n=g,g=v,v=1),n>d&&(s.x=v,s.y=0,d=n),l=Math.min(l,g),d>l)return!1;
if(f<Number.MIN_VALUE){
if(p<this.lowerBound.y||this.upperBound.y<p)return!1
}else if(g=1/j,n=(this.lowerBound.y-p)*g,g*=this.upperBound.y-p,v=-1,n>g&&(v=n,n=g,g=v,v=1),n>d&&(s.y=v,s.x=0,d=n),l=Math.min(l,g),d>l)return!1;
b.fraction=d;
return!0
};

j.prototype.TestOverlap=function(b){
var c=b.lowerBound.y-this.upperBound.y,d=this.lowerBound.y-b.upperBound.y;
return 0<b.lowerBound.x-this.upperBound.x||0<c||0<this.lowerBound.x-b.upperBound.x||0<d?!1:!0
};
j.Combine=function(b,c){
var d=new j;
d.Combine(b,c);
return d
};
j.prototype.Combine=function(b,c){
this.lowerBound.x=Math.min(b.lowerBound.x,c.lowerBound.x);
this.lowerBound.y=Math.min(b.lowerBound.y,c.lowerBound.y);
this.upperBound.x=Math.max(b.upperBound.x,c.upperBound.x);
this.upperBound.y=Math.max(b.upperBound.y,
c.upperBound.y)
};
x.b2Bound=function(){

};
x.prototype.IsLower=function(){
return 0==(this.value&1)
};
x.prototype.IsUpper=function(){
return 1==(this.value&1)
};
x.prototype.Swap=function(b){
var c=this.value,d=this.proxy,l=this.stabbingCount;
this.value=b.value;
this.proxy=b.proxy;
this.stabbingCount=b.stabbingCount;
b.value=c;
b.proxy=d;
b.stabbingCount=l
};
u.b2BoundValues=function(){

};
u.prototype.b2BoundValues=function(){
this.lowerValues=new Vector_a2j_Number;
this.lowerValues[0]=0;
this.lowerValues[1]=0;
this.upperValues=
new Vector_a2j_Number;
this.upperValues[0]=0;
this.upperValues[1]=0
};
y.b2Collision=function(){

};
y.ClipSegmentToLine=function(b,c,d,l){
void 0===l&&(l=0);
var e,p=0;
e=c[0];
var m=e.v;
e=c[1];
var j=e.v,f=d.x*m.x+d.y*m.y-l;
e=d.x*j.x+d.y*j.y-l;
0>=f&&b[p++].Set(c[0]);
0>=e&&b[p++].Set(c[1]);
0>f*e&&(d=f/(f-e),e=b[p],e=e.v,e.x=m.x+d*(j.x-m.x),e.y=m.y+d*(j.y-m.y),e=b[p],e.id=(0<f?c[0]:c[1]).id,++p);
return p
};
y.EdgeSeparation=function(b,c,d,l,e){
void 0===d&&(d=0);
parseInt(b.m_vertexCount);
var p=b.m_vertices;
b=b.m_normals;

var m=parseInt(l.m_vertexCount),j=l.m_vertices,f,s;
f=c.R;
s=b[d];
b=f.col1.x*s.x+f.col2.x*s.y;
l=f.col1.y*s.x+f.col2.y*s.y;
f=e.R;
var g=f.col1.x*b+f.col1.y*l;
f=f.col2.x*b+f.col2.y*l;
for(var n=0,v=Number.MAX_VALUE,B=0;
B<m;
++B)s=j[B],s=s.x*g+s.y*f,s<v&&(v=s,n=B);
s=p[d];
f=c.R;
d=c.position.x+(f.col1.x*s.x+f.col2.x*s.y);
c=c.position.y+(f.col1.y*s.x+f.col2.y*s.y);
s=j[n];
f=e.R;
p=e.position.x+(f.col1.x*s.x+f.col2.x*s.y);
e=e.position.y+(f.col1.y*s.x+f.col2.y*s.y);
return(p-d)*b+(e-c)*l
};
y.FindMaxSeparation=function(b,
c,d,l,e){
var p=parseInt(c.m_vertexCount),m=c.m_normals,f,j;
j=e.R;
f=l.m_centroid;
var s=e.position.x+(j.col1.x*f.x+j.col2.x*f.y),g=e.position.y+(j.col1.y*f.x+j.col2.y*f.y);
j=d.R;
f=c.m_centroid;
s-=d.position.x+(j.col1.x*f.x+j.col2.x*f.y);
g-=d.position.y+(j.col1.y*f.x+j.col2.y*f.y);
j=s*d.R.col1.x+g*d.R.col1.y;
for(var g=s*d.R.col2.x+g*d.R.col2.y,s=0,n=-Number.MAX_VALUE,v=0;
v<p;
++v)f=m[v],f=f.x*j+f.y*g,f>n&&(n=f,s=v);
m=y.EdgeSeparation(c,d,s,l,e);
f=parseInt(0<=s-1?s-1:p-1);
j=y.EdgeSeparation(c,d,f,l,e);

var g=parseInt(s+1<p?s+1:0),n=y.EdgeSeparation(c,d,g,l,e),B=0,M=0;
if(j>m&&j>n)M=-1,v=f,B=j;
else if(n>m)M=1,v=g,B=n;
else return b[0]=s,m;
for(;
)if(s=-1==M?0<=v-1?v-1:p-1:v+1<p?v+1:0,m=y.EdgeSeparation(c,d,s,l,e),m>B)v=s,B=m;
else break;
b[0]=v;
return B
};
y.FindIncidentEdge=function(b,c,d,l,e,p){
void 0===l&&(l=0);
parseInt(c.m_vertexCount);
var m=c.m_normals,f=parseInt(e.m_vertexCount);
c=e.m_vertices;
e=e.m_normals;
var j;
j=d.R;
d=m[l];
var m=j.col1.x*d.x+j.col2.x*d.y,s=j.col1.y*d.x+j.col2.y*d.y;
j=p.R;
d=j.col1.x*
m+j.col1.y*s;
s=j.col2.x*m+j.col2.y*s;
m=d;
j=0;
for(var g=Number.MAX_VALUE,n=0;
n<f;
++n)d=e[n],d=m*d.x+s*d.y,d<g&&(g=d,j=n);
e=parseInt(j);
m=parseInt(e+1<f?e+1:0);
f=b[0];
d=c[e];
j=p.R;
f.v.x=p.position.x+(j.col1.x*d.x+j.col2.x*d.y);
f.v.y=p.position.y+(j.col1.y*d.x+j.col2.y*d.y);
f.id.features.referenceEdge=l;
f.id.features.incidentEdge=e;
f.id.features.incidentVertex=0;
f=b[1];
d=c[m];
j=p.R;
f.v.x=p.position.x+(j.col1.x*d.x+j.col2.x*d.y);
f.v.y=p.position.y+(j.col1.y*d.x+j.col2.y*d.y);
f.id.features.referenceEdge=
l;
f.id.features.incidentEdge=m;
f.id.features.incidentVertex=1
};
y.MakeClipPointVector=function(){
var b=new Vector(2);
b[0]=new l;
b[1]=new l;
return b
};
y.CollidePolygons=function(b,c,d,l,p){
var f;
b.m_pointCount=0;
var m=c.m_radius+l.m_radius;
y.s_edgeAO[0]=0;
var j=y.FindMaxSeparation(y.s_edgeAO,c,d,l,p);
f=y.s_edgeAO[0];
if(!(j>m)){
var s;
y.s_edgeBO[0]=0;
var g=y.FindMaxSeparation(y.s_edgeBO,l,p,c,d);
s=y.s_edgeBO[0];
if(!(g>m)){
var n=0,v=0;
g>0.98*j+0.0010?(j=l,l=c,c=p,n=s,b.m_type=I.e_faceB,v=1):(j=c,c=d,d=
p,n=f,b.m_type=I.e_faceA,v=0);
f=y.s_incidentEdge;
y.FindIncidentEdge(f,j,c,n,l,d);
s=parseInt(j.m_vertexCount);
p=j.m_vertices;
var j=p[n],B;
B=n+1<s?p[parseInt(n+1)]:p[0];
n=y.s_localTangent;
n.Set(B.x-j.x,B.y-j.y);
n.Normalize();
p=y.s_localNormal;
p.x=n.y;
p.y=-n.x;
l=y.s_planePoint;
l.Set(0.5*(j.x+B.x),0.5*(j.y+B.y));
g=y.s_tangent;
s=c.R;
g.x=s.col1.x*n.x+s.col2.x*n.y;
g.y=s.col1.y*n.x+s.col2.y*n.y;
var M=y.s_tangent2;
M.x=-g.x;
M.y=-g.y;
n=y.s_normal;
n.x=g.y;
n.y=-g.x;
var t=y.s_v11,E=y.s_v12;
t.x=c.position.x+(s.col1.x*
j.x+s.col2.x*j.y);
t.y=c.position.y+(s.col1.y*j.x+s.col2.y*j.y);
E.x=c.position.x+(s.col1.x*B.x+s.col2.x*B.y);
E.y=c.position.y+(s.col1.y*B.x+s.col2.y*B.y);
c=n.x*t.x+n.y*t.y;
s=g.x*E.x+g.y*E.y+m;
B=y.s_clipPoints1;
j=y.s_clipPoints2;
E=y.ClipSegmentToLine(B,f,M,-g.x*t.x-g.y*t.y+m);
if(!(2>E)&&(E=y.ClipSegmentToLine(j,B,g,s),!(2>E))){
b.m_localPlaneNormal.SetV(p);
b.m_localPoint.SetV(l);
for(l=p=0;
l<e.b2_maxManifoldPoints;
++l)f=j[l],n.x*f.v.x+n.y*f.v.y-c<=m&&(g=b.m_points[p],s=d.R,M=f.v.x-d.position.x,t=f.v.y-
d.position.y,g.m_localPoint.x=M*s.col1.x+t*s.col1.y,g.m_localPoint.y=M*s.col2.x+t*s.col2.y,g.m_id.Set(f.id),g.m_id.features.flip=v,++p);
b.m_pointCount=p
}
}
}
};
y.CollideCircles=function(b,c,d,l,e){
b.m_pointCount=0;
var p,m;
p=d.R;
m=c.m_p;
var f=d.position.x+(p.col1.x*m.x+p.col2.x*m.y);
d=d.position.y+(p.col1.y*m.x+p.col2.y*m.y);
p=e.R;
m=l.m_p;
f=e.position.x+(p.col1.x*m.x+p.col2.x*m.y)-f;
e=e.position.y+(p.col1.y*m.x+p.col2.y*m.y)-d;
p=c.m_radius+l.m_radius;
f*f+e*e>p*p||(b.m_type=I.e_circles,b.m_localPoint.SetV(c.m_p),
b.m_localPlaneNormal.SetZero(),b.m_pointCount=1,b.m_points[0].m_localPoint.SetV(l.m_p),b.m_points[0].m_id.key=0)
};
y.CollidePolygonAndCircle=function(b,c,d,l,e){
var p=b.m_pointCount=0,m=0,f,j;
j=e.R;
f=l.m_p;
var s=e.position.y+(j.col1.y*f.x+j.col2.y*f.y),p=e.position.x+(j.col1.x*f.x+j.col2.x*f.y)-d.position.x,m=s-d.position.y;
j=d.R;
d=p*j.col1.x+m*j.col1.y;
j=p*j.col2.x+m*j.col2.y;
var g=0,s=-Number.MAX_VALUE;
e=c.m_radius+l.m_radius;
var n=parseInt(c.m_vertexCount),v=c.m_vertices;
c=c.m_normals;
for(var B=
0;
B<n;
++B){
f=v[B];
p=d-f.x;
m=j-f.y;
f=c[B];
p=f.x*p+f.y*m;
if(p>e)return;
p>s&&(s=p,g=B)
}p=parseInt(g);
m=parseInt(p+1<n?p+1:0);
f=v[p];
v=v[m];
if(s<Number.MIN_VALUE)b.m_pointCount=1,b.m_type=I.e_faceA,b.m_localPlaneNormal.SetV(c[g]),b.m_localPoint.x=0.5*(f.x+v.x),b.m_localPoint.y=0.5*(f.y+v.y);
else if(s=(d-v.x)*(f.x-v.x)+(j-v.y)*(f.y-v.y),0>=(d-f.x)*(v.x-f.x)+(j-f.y)*(v.y-f.y)){
if((d-f.x)*(d-f.x)+(j-f.y)*(j-f.y)>e*e)return;
b.m_pointCount=1;
b.m_type=I.e_faceA;
b.m_localPlaneNormal.x=d-f.x;
b.m_localPlaneNormal.y=
j-f.y;
b.m_localPlaneNormal.Normalize();
b.m_localPoint.SetV(f)
}else if(0>=s){
if((d-v.x)*(d-v.x)+(j-v.y)*(j-v.y)>e*e)return;
b.m_pointCount=1;
b.m_type=I.e_faceA;
b.m_localPlaneNormal.x=d-v.x;
b.m_localPlaneNormal.y=j-v.y;
b.m_localPlaneNormal.Normalize();
b.m_localPoint.SetV(v)
}else{
g=0.5*(f.x+v.x);
f=0.5*(f.y+v.y);
s=(d-g)*c[p].x+(j-f)*c[p].y;
if(s>e)return;
b.m_pointCount=1;
b.m_type=I.e_faceA;
b.m_localPlaneNormal.x=c[p].x;
b.m_localPlaneNormal.y=c[p].y;
b.m_localPlaneNormal.Normalize();
b.m_localPoint.Set(g,
f)
}b.m_points[0].m_localPoint.SetV(l.m_p);
b.m_points[0].m_id.key=0
};
y.TestOverlap=function(b,c){
var d=c.lowerBound,l=b.upperBound,e=d.x-l.x,p=d.y-l.y,d=b.lowerBound,l=c.upperBound,m=d.y-l.y;
return 0<e||0<p||0<d.x-l.x||0<m?!1:!0
};
Box2D.postDefs.push(function(){
Box2D.Collision.b2Collision.s_incidentEdge=y.MakeClipPointVector();
Box2D.Collision.b2Collision.s_clipPoints1=y.MakeClipPointVector();
Box2D.Collision.b2Collision.s_clipPoints2=y.MakeClipPointVector();
Box2D.Collision.b2Collision.s_edgeAO=new Vector_a2j_Number(1);

Box2D.Collision.b2Collision.s_edgeBO=new Vector_a2j_Number(1);
Box2D.Collision.b2Collision.s_localTangent=new n;
Box2D.Collision.b2Collision.s_localNormal=new n;
Box2D.Collision.b2Collision.s_planePoint=new n;
Box2D.Collision.b2Collision.s_normal=new n;
Box2D.Collision.b2Collision.s_tangent=new n;
Box2D.Collision.b2Collision.s_tangent2=new n;
Box2D.Collision.b2Collision.s_v11=new n;
Box2D.Collision.b2Collision.s_v12=new n;
Box2D.Collision.b2Collision.b2CollidePolyTempVec=new n;
Box2D.Collision.b2Collision.b2_nullFeature=
255
});
z.b2ContactID=function(){
this.features=new s
};
z.prototype.b2ContactID=function(){
this.features._m_id=this
};
z.prototype.Set=function(b){
this.key=b._key
};
z.prototype.Copy=function(){
var b=new z;
b.key=this.key;
return b
};
Object.defineProperty(z.prototype,"key",{
enumerable:!1,configurable:!0,get:function(){
return this._key
}
});
Object.defineProperty(z.prototype,"key",{
enumerable:!1,configurable:!0,set:function(b){
void 0===b&&(b=0);
this._key=b;
this.features._referenceEdge=this._key&255;
this.features._incidentEdge=
(this._key&65280)>>8&255;
this.features._incidentVertex=(this._key&16711680)>>16&255;
this.features._flip=(this._key&4278190080)>>24&255
}
});
A.b2ContactPoint=function(){
this.position=new n;
this.velocity=new n;
this.normal=new n;
this.id=new z
};
F.b2Distance=function(){

};
F.Distance=function(b,c,d){
++F.b2_gjkCalls;
var l=d.proxyA,p=d.proxyB,j=d.transformA,m=d.transformB,s=F.s_simplex;
s.ReadCache(c,l,j,p,m);
var g=s.m_vertices,v=F.s_saveA,B=F.s_saveB,M=0;
s.GetClosestPoint().LengthSquared();
for(var t=0,E,L=0;
20>
L;
){
M=s.m_count;
for(t=0;
t<M;
t++)v[t]=g[t].indexA,B[t]=g[t].indexB;
switch(s.m_count){
case 1:break;
case 2:s.Solve2();
break;
case 3:s.Solve3();
break;
default:e.b2Assert(!1)
}if(3==s.m_count)break;
E=s.GetClosestPoint();
E.LengthSquared();
t=s.GetSearchDirection();
if(t.LengthSquared()<Number.MIN_VALUE*Number.MIN_VALUE)break;
E=g[s.m_count];
E.indexA=l.GetSupport(f.MulTMV(j.R,t.GetNegative()));
E.wA=f.MulX(j,l.GetVertex(E.indexA));
E.indexB=p.GetSupport(f.MulTMV(m.R,t));
E.wB=f.MulX(m,p.GetVertex(E.indexB));
E.w=
f.SubtractVV(E.wB,E.wA);
++L;
++F.b2_gjkIters;
for(var S=!1,t=0;
t<M;
t++)if(E.indexA==v[t]&&E.indexB==B[t]){
S=!0;
break
}if(S)break;
++s.m_count
}F.b2_gjkMaxIters=f.Max(F.b2_gjkMaxIters,L);
s.GetWitnessPoints(b.pointA,b.pointB);
b.distance=f.SubtractVV(b.pointA,b.pointB).Length();
b.iterations=L;
s.WriteCache(c);
d.useRadii&&(c=l.m_radius,p=p.m_radius,b.distance>c+p&&b.distance>Number.MIN_VALUE?(b.distance-=c+p,d=f.SubtractVV(b.pointB,b.pointA),d.Normalize(),b.pointA.x+=c*d.x,b.pointA.y+=c*d.y,b.pointB.x-=p*d.x,
b.pointB.y-=p*d.y):(E=new n,E.x=0.5*(b.pointA.x+b.pointB.x),E.y=0.5*(b.pointA.y+b.pointB.y),b.pointA.x=b.pointB.x=E.x,b.pointA.y=b.pointB.y=E.y,b.distance=0))
};
Box2D.postDefs.push(function(){
Box2D.Collision.b2Distance.s_simplex=new v;
Box2D.Collision.b2Distance.s_saveA=new Vector_a2j_Number(3);
Box2D.Collision.b2Distance.s_saveB=new Vector_a2j_Number(3)
});
G.b2DistanceInput=function(){

};
t.b2DistanceOutput=function(){
this.pointA=new n;
this.pointB=new n
};
J.b2DistanceProxy=function(){

};
J.prototype.Set=
function(l){
switch(l.GetType()){
case d.e_circleShape:l=l instanceof b?l:null;
this.m_vertices=new Vector(1,!0);
this.m_vertices[0]=l.m_p;
this.m_count=1;
this.m_radius=l.m_radius;
break;
case d.e_polygonShape:l=l instanceof c?l:null;
this.m_vertices=l.m_vertices;
this.m_count=l.m_vertexCount;
this.m_radius=l.m_radius;
break;
default:e.b2Assert(!1)
}
};
J.prototype.GetSupport=function(b){
for(var c=0,d=this.m_vertices[0].x*b.x+this.m_vertices[0].y*b.y,l=1;
l<this.m_count;
++l){
var e=this.m_vertices[l].x*b.x+this.m_vertices[l].y*
b.y;
e>d&&(c=l,d=e)
}return c
};
J.prototype.GetSupportVertex=function(b){
for(var c=0,d=this.m_vertices[0].x*b.x+this.m_vertices[0].y*b.y,l=1;
l<this.m_count;
++l){
var e=this.m_vertices[l].x*b.x+this.m_vertices[l].y*b.y;
e>d&&(c=l,d=e)
}return this.m_vertices[c]
};
J.prototype.GetVertexCount=function(){
return this.m_count
};
J.prototype.GetVertex=function(b){
void 0===b&&(b=0);
e.b2Assert(0<=b&&b<this.m_count);
return this.m_vertices[b]
};
C.b2DynamicTree=function(){

};
C.prototype.b2DynamicTree=function(){
this.m_freeList=
this.m_root=null;
this.m_insertionCount=this.m_path=0
};
C.prototype.CreateProxy=function(b,c){
var d=this.AllocateNode(),l=e.b2_aabbExtension,p=e.b2_aabbExtension;
d.aabb.lowerBound.x=b.lowerBound.x-l;
d.aabb.lowerBound.y=b.lowerBound.y-p;
d.aabb.upperBound.x=b.upperBound.x+l;
d.aabb.upperBound.y=b.upperBound.y+p;
d.userData=c;
this.InsertLeaf(d);
return d
};
C.prototype.DestroyProxy=function(b){
this.RemoveLeaf(b);
this.FreeNode(b)
};
C.prototype.MoveProxy=function(b,c,d){
e.b2Assert(b.IsLeaf());
if(b.aabb.Contains(c))return!1;

this.RemoveLeaf(b);
var l=e.b2_aabbExtension+e.b2_aabbMultiplier*(0<d.x?d.x:-d.x);
d=e.b2_aabbExtension+e.b2_aabbMultiplier*(0<d.y?d.y:-d.y);
b.aabb.lowerBound.x=c.lowerBound.x-l;
b.aabb.lowerBound.y=c.lowerBound.y-d;
b.aabb.upperBound.x=c.upperBound.x+l;
b.aabb.upperBound.y=c.upperBound.y+d;
this.InsertLeaf(b);
return!0
};
C.prototype.Rebalance=function(b){
void 0===b&&(b=0);
if(null!=this.m_root)for(var c=0;
c<b;
c++){
for(var d=this.m_root,l=0;
!1==d.IsLeaf();
)d=this.m_path>>l&1?d.child2:d.child1,l=l+1&31;
++this.m_path;

this.RemoveLeaf(d);
this.InsertLeaf(d)
}
};
C.prototype.GetFatAABB=function(b){
return b.aabb
};
C.prototype.GetUserData=function(b){
return b.userData
};
C.prototype.Query=function(b,c){
if(null!=this.m_root){
var d=new Vector,l=0;
for(d[l++]=this.m_root;
0<l;
){
var e=d[--l];
if(e.aabb.TestOverlap(c))if(e.IsLeaf()){
if(!b(e))break
}else d[l++]=e.child1,d[l++]=e.child2
}
}
};
C.prototype.RayCast=function(b,c){
if(null!=this.m_root){
var d=c.p1,l=c.p2,e=f.SubtractVV(d,l);
e.Normalize();
var e=f.CrossFV(1,e),p=f.AbsV(e),m=c.maxFraction,
s=new j,g=0,n=0,g=d.x+m*(l.x-d.x),n=d.y+m*(l.y-d.y);
s.lowerBound.x=Math.min(d.x,g);
s.lowerBound.y=Math.min(d.y,n);
s.upperBound.x=Math.max(d.x,g);
s.upperBound.y=Math.max(d.y,n);
var v=new Vector,B=0;
for(v[B++]=this.m_root;
0<B;
)if(m=v[--B],!1!=m.aabb.TestOverlap(s)&&(g=m.aabb.GetCenter(),n=m.aabb.GetExtents(),!(0<Math.abs(e.x*(d.x-g.x)+e.y*(d.y-g.y))-p.x*n.x-p.y*n.y)))if(m.IsLeaf()){
g=new Q;
g.p1=c.p1;
g.p2=c.p2;
g.maxFraction=c.maxFraction;
m=b(g,m);
if(0==m)break;
0<m&&(g=d.x+m*(l.x-d.x),n=d.y+m*(l.y-d.y),
s.lowerBound.x=Math.min(d.x,g),s.lowerBound.y=Math.min(d.y,n),s.upperBound.x=Math.max(d.x,g),s.upperBound.y=Math.max(d.y,n))
}else v[B++]=m.child1,v[B++]=m.child2
}
};
C.prototype.AllocateNode=function(){
if(this.m_freeList){
var b=this.m_freeList;
this.m_freeList=b.parent;
b.parent=null;
b.child1=null;
b.child2=null;
return b
}return new K
};
C.prototype.FreeNode=function(b){
b.parent=this.m_freeList;
this.m_freeList=b
};
C.prototype.InsertLeaf=function(b){
++this.m_insertionCount;
if(null==this.m_root)this.m_root=
b,this.m_root.parent=null;
else{
var c=b.aabb.GetCenter(),d=this.m_root;
if(!1==d.IsLeaf()){
do var l=d.child1,d=d.child2,d=Math.abs((l.aabb.lowerBound.x+l.aabb.upperBound.x)/2-c.x)+Math.abs((l.aabb.lowerBound.y+l.aabb.upperBound.y)/2-c.y)<Math.abs((d.aabb.lowerBound.x+d.aabb.upperBound.x)/2-c.x)+Math.abs((d.aabb.lowerBound.y+d.aabb.upperBound.y)/2-c.y)?l:d;
while(!1==d.IsLeaf())
}c=d.parent;
l=this.AllocateNode();
l.parent=c;
l.userData=null;
l.aabb.Combine(b.aabb,d.aabb);
if(c){
d.parent.child1==d?c.child1=
l:c.child2=l;
l.child1=d;
l.child2=b;
d.parent=l;
b.parent=l;
do{
if(c.aabb.Contains(l.aabb))break;
c.aabb.Combine(c.child1.aabb,c.child2.aabb);
l=c;
c=c.parent
}while(c)
}else l.child1=d,l.child2=b,d.parent=l,this.m_root=b.parent=l
}
};
C.prototype.RemoveLeaf=function(b){
if(b==this.m_root)this.m_root=null;
else{
var c=b.parent,d=c.parent;
b=c.child1==b?c.child2:c.child1;
if(d){
d.child1==c?d.child1=b:d.child2=b;
b.parent=d;
for(this.FreeNode(c);
d;
){
c=d.aabb;
d.aabb=j.Combine(d.child1.aabb,d.child2.aabb);
if(c.Contains(d.aabb))break;

d=d.parent
}
}else this.m_root=b,b.parent=null,this.FreeNode(c)
}
};
O.b2DynamicTreeBroadPhase=function(){
this.m_tree=new C;
this.m_moveBuffer=new Vector;
this.m_pairBuffer=new Vector;
this.m_pairCount=0
};
O.prototype.CreateProxy=function(b,c){
var d=this.m_tree.CreateProxy(b,c);
++this.m_proxyCount;
this.BufferMove(d);
return d
};
O.prototype.DestroyProxy=function(b){
this.UnBufferMove(b);
--this.m_proxyCount;
this.m_tree.DestroyProxy(b)
};
O.prototype.MoveProxy=function(b,c,d){
this.m_tree.MoveProxy(b,c,d)&&this.BufferMove(b)
};

O.prototype.TestOverlap=function(b,c){
var d=this.m_tree.GetFatAABB(b),l=this.m_tree.GetFatAABB(c);
return d.TestOverlap(l)
};
O.prototype.GetUserData=function(b){
return this.m_tree.GetUserData(b)
};
O.prototype.GetFatAABB=function(b){
return this.m_tree.GetFatAABB(b)
};
O.prototype.GetProxyCount=function(){
return this.m_proxyCount
};
O.prototype.UpdatePairs=function(b){
for(var c=this,d=c.m_pairCount=0,l,d=0;
d<c.m_moveBuffer.length;
++d){
l=c.m_moveBuffer[d];
var e=c.m_tree.GetFatAABB(l);
c.m_tree.Query(function(b){
if(b==
l)return!0;
c.m_pairCount==c.m_pairBuffer.length&&(c.m_pairBuffer[c.m_pairCount]=new P);
var d=c.m_pairBuffer[c.m_pairCount];
d.proxyA=b<l?b:l;
d.proxyB=b>=l?b:l;
++c.m_pairCount;
return!0
},e)
}for(d=c.m_moveBuffer.length=0;
d<c.m_pairCount;
){
var e=c.m_pairBuffer[d],p=c.m_tree.GetUserData(e.proxyA),m=c.m_tree.GetUserData(e.proxyB);
b(p,m);
for(++d;
d<c.m_pairCount;
){
p=c.m_pairBuffer[d];
if(p.proxyA!=e.proxyA||p.proxyB!=e.proxyB)break;
++d
}
}
};
O.prototype.Query=function(b,c){
this.m_tree.Query(b,c)
};
O.prototype.RayCast=
function(b,c){
this.m_tree.RayCast(b,c)
};
O.prototype.Validate=function(){

};
O.prototype.Rebalance=function(b){
void 0===b&&(b=0);
this.m_tree.Rebalance(b)
};
O.prototype.BufferMove=function(b){
this.m_moveBuffer[this.m_moveBuffer.length]=b
};
O.prototype.UnBufferMove=function(b){
this.m_moveBuffer.splice(parseInt(this.m_moveBuffer.indexOf(b)),1)
};
O.prototype.ComparePairs=function(){
return 0
};
O.__implements={

};
O.__implements[M]=!0;
K.b2DynamicTreeNode=function(){
this.aabb=new j
};
K.prototype.IsLeaf=function(){
return null==
this.child1
};
P.b2DynamicTreePair=function(){

};
I.b2Manifold=function(){
this.m_pointCount=0
};
I.prototype.b2Manifold=function(){
this.m_points=new Vector(e.b2_maxManifoldPoints);
for(var b=0;
b<e.b2_maxManifoldPoints;
b++)this.m_points[b]=new U;
this.m_localPlaneNormal=new n;
this.m_localPoint=new n
};
I.prototype.Reset=function(){
for(var b=0;
b<e.b2_maxManifoldPoints;
b++)(this.m_points[b]instanceof U?this.m_points[b]:null).Reset();
this.m_localPlaneNormal.SetZero();
this.m_localPoint.SetZero();
this.m_pointCount=
this.m_type=0
};
I.prototype.Set=function(b){
this.m_pointCount=b.m_pointCount;
for(var c=0;
c<e.b2_maxManifoldPoints;
c++)(this.m_points[c]instanceof U?this.m_points[c]:null).Set(b.m_points[c]);
this.m_localPlaneNormal.SetV(b.m_localPlaneNormal);
this.m_localPoint.SetV(b.m_localPoint);
this.m_type=b.m_type
};
I.prototype.Copy=function(){
var b=new I;
b.Set(this);
return b
};
Box2D.postDefs.push(function(){
Box2D.Collision.b2Manifold.e_circles=1;
Box2D.Collision.b2Manifold.e_faceA=2;
Box2D.Collision.b2Manifold.e_faceB=
4
});
U.b2ManifoldPoint=function(){
this.m_localPoint=new n;
this.m_id=new z
};
U.prototype.b2ManifoldPoint=function(){
this.Reset()
};
U.prototype.Reset=function(){
this.m_localPoint.SetZero();
this.m_tangentImpulse=this.m_normalImpulse=0;
this.m_id.key=0
};
U.prototype.Set=function(b){
this.m_localPoint.SetV(b.m_localPoint);
this.m_normalImpulse=b.m_normalImpulse;
this.m_tangentImpulse=b.m_tangentImpulse;
this.m_id.Set(b.m_id)
};
N.b2Point=function(){
this.p=new n
};
N.prototype.Support=function(){
return this.p
};
N.prototype.GetFirstVertex=
function(){
return this.p
};
Q.b2RayCastInput=function(){
this.p1=new n;
this.p2=new n
};
Q.prototype.b2RayCastInput=function(b,c,d){
void 0===b&&(b=null);
void 0===c&&(c=null);
void 0===d&&(d=1);
b&&this.p1.SetV(b);
c&&this.p2.SetV(c);
this.maxFraction=d
};
X.b2RayCastOutput=function(){
this.normal=new n
};
R.b2Segment=function(){
this.p1=new n;
this.p2=new n
};
R.prototype.TestSegment=function(b,c,d,l){
void 0===l&&(l=0);
var e=d.p1,p=d.p2.x-e.x,m=d.p2.y-e.y;
d=this.p2.y-this.p1.y;
var f=-(this.p2.x-this.p1.x),j=100*Number.MIN_VALUE,
s=-(p*d+m*f);
if(s>j){
var g=e.x-this.p1.x,n=e.y-this.p1.y,e=g*d+n*f;
if(0<=e&&e<=l*s&&(l=-p*n+m*g,-j*s<=l&&l<=s*(1+j)))return e/=s,l=Math.sqrt(d*d+f*f),b[0]=e,c.Set(d/l,f/l),!0
}return!1
};
R.prototype.Extend=function(b){
this.ExtendForward(b);
this.ExtendBackward(b)
};
R.prototype.ExtendForward=function(b){
var c=this.p2.x-this.p1.x,d=this.p2.y-this.p1.y;
b=Math.min(0<c?(b.upperBound.x-this.p1.x)/c:0>c?(b.lowerBound.x-this.p1.x)/c:Number.POSITIVE_INFINITY,0<d?(b.upperBound.y-this.p1.y)/d:0>d?(b.lowerBound.y-
this.p1.y)/d:Number.POSITIVE_INFINITY);
this.p2.x=this.p1.x+c*b;
this.p2.y=this.p1.y+d*b
};
R.prototype.ExtendBackward=function(b){
var c=-this.p2.x+this.p1.x,d=-this.p2.y+this.p1.y;
b=Math.min(0<c?(b.upperBound.x-this.p2.x)/c:0>c?(b.lowerBound.x-this.p2.x)/c:Number.POSITIVE_INFINITY,0<d?(b.upperBound.y-this.p2.y)/d:0>d?(b.lowerBound.y-this.p2.y)/d:Number.POSITIVE_INFINITY);
this.p1.x=this.p2.x+c*b;
this.p1.y=this.p2.y+d*b
};
p.b2SeparationFunction=function(){
this.m_localPoint=new n;
this.m_axis=new n
};
p.prototype.Initialize=
function(b,c,d,l,j){
this.m_proxyA=c;
this.m_proxyB=l;
var s=parseInt(b.count);
e.b2Assert(0<s&&3>s);
var m,g,v,B,M=0,E=0;
1==s?(this.m_type=p.e_points,m=this.m_proxyA.GetVertex(b.indexA[0]),g=this.m_proxyB.GetVertex(b.indexB[0]),s=m,b=d.R,c=d.position.x+(b.col1.x*s.x+b.col2.x*s.y),l=d.position.y+(b.col1.y*s.x+b.col2.y*s.y),s=g,b=j.R,v=j.position.x+(b.col1.x*s.x+b.col2.x*s.y),B=j.position.y+(b.col1.y*s.x+b.col2.y*s.y),this.m_axis.x=v-c,this.m_axis.y=B-l,this.m_axis.Normalize()):(b.indexB[0]==b.indexB[1]?
(this.m_type=p.e_faceA,c=this.m_proxyA.GetVertex(b.indexA[0]),l=this.m_proxyA.GetVertex(b.indexA[1]),g=this.m_proxyB.GetVertex(b.indexB[0]),this.m_localPoint.x=0.5*(c.x+l.x),this.m_localPoint.y=0.5*(c.y+l.y),this.m_axis=f.CrossVF(f.SubtractVV(l,c),1),this.m_axis.Normalize(),s=this.m_axis,b=d.R,M=b.col1.x*s.x+b.col2.x*s.y,E=b.col1.y*s.x+b.col2.y*s.y,s=this.m_localPoint,b=d.R,c=d.position.x+(b.col1.x*s.x+b.col2.x*s.y),l=d.position.y+(b.col1.y*s.x+b.col2.y*s.y),s=g,b=j.R,v=j.position.x+(b.col1.x*s.x+
b.col2.x*s.y),B=j.position.y+(b.col1.y*s.x+b.col2.y*s.y),M=(v-c)*M+(B-l)*E):b.indexA[0]==b.indexA[0]?(this.m_type=p.e_faceB,v=this.m_proxyB.GetVertex(b.indexB[0]),B=this.m_proxyB.GetVertex(b.indexB[1]),m=this.m_proxyA.GetVertex(b.indexA[0]),this.m_localPoint.x=0.5*(v.x+B.x),this.m_localPoint.y=0.5*(v.y+B.y),this.m_axis=f.CrossVF(f.SubtractVV(B,v),1),this.m_axis.Normalize(),s=this.m_axis,b=j.R,M=b.col1.x*s.x+b.col2.x*s.y,E=b.col1.y*s.x+b.col2.y*s.y,s=this.m_localPoint,b=j.R,v=j.position.x+(b.col1.x*
s.x+b.col2.x*s.y),B=j.position.y+(b.col1.y*s.x+b.col2.y*s.y),s=m,b=d.R,c=d.position.x+(b.col1.x*s.x+b.col2.x*s.y),l=d.position.y+(b.col1.y*s.x+b.col2.y*s.y),M=(c-v)*M+(l-B)*E):(c=this.m_proxyA.GetVertex(b.indexA[0]),l=this.m_proxyA.GetVertex(b.indexA[1]),v=this.m_proxyB.GetVertex(b.indexB[0]),B=this.m_proxyB.GetVertex(b.indexB[1]),f.MulX(d,m),m=f.MulMV(d.R,f.SubtractVV(l,c)),f.MulX(j,g),M=f.MulMV(j.R,f.SubtractVV(B,v)),j=m.x*m.x+m.y*m.y,g=M.x*M.x+M.y*M.y,b=f.SubtractVV(M,m),d=m.x*b.x+m.y*b.y,b=M.x*
b.x+M.y*b.y,m=m.x*M.x+m.y*M.y,E=j*g-m*m,M=0,0!=E&&(M=f.Clamp((m*b-d*g)/E,0,1)),0>(m*M+b)/g&&(M=f.Clamp((m-d)/j,0,1)),m=new n,m.x=c.x+M*(l.x-c.x),m.y=c.y+M*(l.y-c.y),g=new n,g.x=v.x+M*(B.x-v.x),g.y=v.y+M*(B.y-v.y),0==M||1==M?(this.m_type=p.e_faceB,this.m_axis=f.CrossVF(f.SubtractVV(B,v),1),this.m_axis.Normalize(),this.m_localPoint=g):(this.m_type=p.e_faceA,this.m_axis=f.CrossVF(f.SubtractVV(l,c),1),this.m_localPoint=m)),0>M&&this.m_axis.NegativeSelf())
};
p.prototype.Evaluate=function(b,c){
var d,l,j=
0;
switch(this.m_type){
case p.e_points:return d=f.MulTMV(b.R,this.m_axis),l=f.MulTMV(c.R,this.m_axis.GetNegative()),d=this.m_proxyA.GetSupportVertex(d),l=this.m_proxyB.GetSupportVertex(l),d=f.MulX(b,d),l=f.MulX(c,l),(l.x-d.x)*this.m_axis.x+(l.y-d.y)*this.m_axis.y;
case p.e_faceA:return j=f.MulMV(b.R,this.m_axis),d=f.MulX(b,this.m_localPoint),l=f.MulTMV(c.R,j.GetNegative()),l=this.m_proxyB.GetSupportVertex(l),l=f.MulX(c,l),(l.x-d.x)*j.x+(l.y-d.y)*j.y;
case p.e_faceB:return j=f.MulMV(c.R,this.m_axis),
l=f.MulX(c,this.m_localPoint),d=f.MulTMV(b.R,j.GetNegative()),d=this.m_proxyA.GetSupportVertex(d),d=f.MulX(b,d),(d.x-l.x)*j.x+(d.y-l.y)*j.y;
default:return e.b2Assert(!1),0
}
};
Box2D.postDefs.push(function(){
Box2D.Collision.b2SeparationFunction.e_points=1;
Box2D.Collision.b2SeparationFunction.e_faceA=2;
Box2D.Collision.b2SeparationFunction.e_faceB=4
});
v.b2Simplex=function(){
this.m_v1=new B;
this.m_v2=new B;
this.m_v3=new B;
this.m_vertices=new Vector(3)
};
v.prototype.b2Simplex=function(){
this.m_vertices[0]=
this.m_v1;
this.m_vertices[1]=this.m_v2;
this.m_vertices[2]=this.m_v3
};
v.prototype.ReadCache=function(b,c,d,l,p){
e.b2Assert(0<=b.count&&3>=b.count);
var j,m;
this.m_count=b.count;
for(var s=this.m_vertices,g=0;
g<this.m_count;
g++){
var n=s[g];
n.indexA=b.indexA[g];
n.indexB=b.indexB[g];
j=c.GetVertex(n.indexA);
m=l.GetVertex(n.indexB);
n.wA=f.MulX(d,j);
n.wB=f.MulX(p,m);
n.w=f.SubtractVV(n.wB,n.wA);
n.a=0
}if(1<this.m_count&&(b=b.metric,j=this.GetMetric(),j<0.5*b||2*b<j||j<Number.MIN_VALUE))this.m_count=0;
0==this.m_count&&
(n=s[0],n.indexA=0,n.indexB=0,j=c.GetVertex(0),m=l.GetVertex(0),n.wA=f.MulX(d,j),n.wB=f.MulX(p,m),n.w=f.SubtractVV(n.wB,n.wA),this.m_count=1)
};
v.prototype.WriteCache=function(b){
b.metric=this.GetMetric();
b.count=Box2D.parseUInt(this.m_count);
for(var c=this.m_vertices,d=0;
d<this.m_count;
d++)b.indexA[d]=Box2D.parseUInt(c[d].indexA),b.indexB[d]=Box2D.parseUInt(c[d].indexB)
};
v.prototype.GetSearchDirection=function(){
switch(this.m_count){
case 1:return this.m_v1.w.GetNegative();
case 2:var b=f.SubtractVV(this.m_v2.w,
this.m_v1.w);
return 0<f.CrossVV(b,this.m_v1.w.GetNegative())?f.CrossFV(1,b):f.CrossVF(b,1);
default:return e.b2Assert(!1),new n
}
};
v.prototype.GetClosestPoint=function(){
switch(this.m_count){
case 0:return e.b2Assert(!1),new n;
case 1:return this.m_v1.w;
case 2:return new n(this.m_v1.a*this.m_v1.w.x+this.m_v2.a*this.m_v2.w.x,this.m_v1.a*this.m_v1.w.y+this.m_v2.a*this.m_v2.w.y);
default:return e.b2Assert(!1),new n
}
};
v.prototype.GetWitnessPoints=function(b,c){
switch(this.m_count){
case 0:e.b2Assert(!1);
break;

case 1:b.SetV(this.m_v1.wA);
c.SetV(this.m_v1.wB);
break;
case 2:b.x=this.m_v1.a*this.m_v1.wA.x+this.m_v2.a*this.m_v2.wA.x;
b.y=this.m_v1.a*this.m_v1.wA.y+this.m_v2.a*this.m_v2.wA.y;
c.x=this.m_v1.a*this.m_v1.wB.x+this.m_v2.a*this.m_v2.wB.x;
c.y=this.m_v1.a*this.m_v1.wB.y+this.m_v2.a*this.m_v2.wB.y;
break;
case 3:c.x=b.x=this.m_v1.a*this.m_v1.wA.x+this.m_v2.a*this.m_v2.wA.x+this.m_v3.a*this.m_v3.wA.x;
c.y=b.y=this.m_v1.a*this.m_v1.wA.y+this.m_v2.a*this.m_v2.wA.y+this.m_v3.a*this.m_v3.wA.y;
break;
default:e.b2Assert(!1)
}
};

v.prototype.GetMetric=function(){
switch(this.m_count){
case 0:return e.b2Assert(!1),0;
case 1:return 0;
case 2:return f.SubtractVV(this.m_v1.w,this.m_v2.w).Length();
case 3:return f.CrossVV(f.SubtractVV(this.m_v2.w,this.m_v1.w),f.SubtractVV(this.m_v3.w,this.m_v1.w));
default:return e.b2Assert(!1),0
}
};
v.prototype.Solve2=function(){
var b=this.m_v1.w,c=this.m_v2.w,d=f.SubtractVV(c,b),b=-(b.x*d.x+b.y*d.y);
0>=b?this.m_count=this.m_v1.a=1:(c=c.x*d.x+c.y*d.y,0>=c?(this.m_count=this.m_v2.a=1,this.m_v1.Set(this.m_v2)):
(d=1/(c+b),this.m_v1.a=c*d,this.m_v2.a=b*d,this.m_count=2))
};
v.prototype.Solve3=function(){
var b=this.m_v1.w,c=this.m_v2.w,d=this.m_v3.w,l=f.SubtractVV(c,b),e=f.Dot(b,l),p=f.Dot(c,l),e=-e,m=f.SubtractVV(d,b),j=f.Dot(b,m),s=f.Dot(d,m),j=-j,g=f.SubtractVV(d,c),n=f.Dot(c,g),g=f.Dot(d,g),n=-n,m=f.CrossVV(l,m),l=m*f.CrossVV(c,d),d=m*f.CrossVV(d,b),b=m*f.CrossVV(b,c);
0>=e&&0>=j?this.m_count=this.m_v1.a=1:0<p&&0<e&&0>=b?(s=1/(p+e),this.m_v1.a=p*s,this.m_v2.a=e*s,this.m_count=2):0<s&&0<j&&0>=d?(p=1/(s+j),
this.m_v1.a=s*p,this.m_v3.a=j*p,this.m_count=2,this.m_v2.Set(this.m_v3)):0>=p&&0>=n?(this.m_count=this.m_v2.a=1,this.m_v1.Set(this.m_v2)):0>=s&&0>=g?(this.m_count=this.m_v3.a=1,this.m_v1.Set(this.m_v3)):0<g&&0<n&&0>=l?(p=1/(g+n),this.m_v2.a=g*p,this.m_v3.a=n*p,this.m_count=2,this.m_v1.Set(this.m_v3)):(p=1/(l+d+b),this.m_v1.a=l*p,this.m_v2.a=d*p,this.m_v3.a=b*p,this.m_count=3)
};
E.b2SimplexCache=function(){
this.indexA=new Vector_a2j_Number(3);
this.indexB=new Vector_a2j_Number(3)
};
B.b2SimplexVertex=
function(){

};
B.prototype.Set=function(b){
this.wA.SetV(b.wA);
this.wB.SetV(b.wB);
this.w.SetV(b.w);
this.a=b.a;
this.indexA=b.indexA;
this.indexB=b.indexB
};
L.b2TimeOfImpact=function(){

};
L.TimeOfImpact=function(b){
++L.b2_toiCalls;
var c=b.proxyA,d=b.proxyB,l=b.sweepA,p=b.sweepB;
e.b2Assert(l.t0==p.t0);
e.b2Assert(1-l.t0>Number.MIN_VALUE);
var j=c.m_radius+d.m_radius;
b=b.tolerance;
var m=0,s=0,g=0;
L.s_cache.count=0;
for(L.s_distanceInput.useRadii=!1;
){
l.GetTransform(L.s_xfA,m);
p.GetTransform(L.s_xfB,m);
L.s_distanceInput.proxyA=
c;
L.s_distanceInput.proxyB=d;
L.s_distanceInput.transformA=L.s_xfA;
L.s_distanceInput.transformB=L.s_xfB;
F.Distance(L.s_distanceOutput,L.s_cache,L.s_distanceInput);
if(0>=L.s_distanceOutput.distance){
m=1;
break
}L.s_fcn.Initialize(L.s_cache,c,L.s_xfA,d,L.s_xfB);
var n=L.s_fcn.Evaluate(L.s_xfA,L.s_xfB);
if(0>=n){
m=1;
break
}0==s&&(g=n>j?f.Max(j-b,0.75*j):f.Max(n-b,0.02*j));
if(n-g<0.5*b){
if(0==s){
m=1;
break
}break
}var v=m,B=m,M=1;
l.GetTransform(L.s_xfA,M);
p.GetTransform(L.s_xfB,M);
var E=L.s_fcn.Evaluate(L.s_xfA,
L.s_xfB);
if(E>=g){
m=1;
break
}for(var t=0;
){
var S=0,S=t&1?B+(g-n)*(M-B)/(E-n):0.5*(B+M);
l.GetTransform(L.s_xfA,S);
p.GetTransform(L.s_xfB,S);
var H=L.s_fcn.Evaluate(L.s_xfA,L.s_xfB);
if(f.Abs(H-g)<0.025*b){
v=S;
break
}H>g?(B=S,n=H):(M=S,E=H);
++t;
++L.b2_toiRootIters;
if(50==t)break
}L.b2_toiMaxRootIters=f.Max(L.b2_toiMaxRootIters,t);
if(v<(1+100*Number.MIN_VALUE)*m)break;
m=v;
s++;
++L.b2_toiIters;
if(1E3==s)break
}L.b2_toiMaxIters=f.Max(L.b2_toiMaxIters,s);
return m
};
Box2D.postDefs.push(function(){
Box2D.Collision.b2TimeOfImpact.b2_toiCalls=
0;
Box2D.Collision.b2TimeOfImpact.b2_toiIters=0;
Box2D.Collision.b2TimeOfImpact.b2_toiMaxIters=0;
Box2D.Collision.b2TimeOfImpact.b2_toiRootIters=0;
Box2D.Collision.b2TimeOfImpact.b2_toiMaxRootIters=0;
Box2D.Collision.b2TimeOfImpact.s_cache=new E;
Box2D.Collision.b2TimeOfImpact.s_distanceInput=new G;
Box2D.Collision.b2TimeOfImpact.s_xfA=new q;
Box2D.Collision.b2TimeOfImpact.s_xfB=new q;
Box2D.Collision.b2TimeOfImpact.s_fcn=new p;
Box2D.Collision.b2TimeOfImpact.s_distanceOutput=new t
});
H.b2TOIInput=function(){
this.proxyA=
new J;
this.proxyB=new J;
this.sweepA=new g;
this.sweepB=new g
};
S.b2WorldManifold=function(){
this.m_normal=new n
};
S.prototype.b2WorldManifold=function(){
this.m_points=new Vector(e.b2_maxManifoldPoints);
for(var b=0;
b<e.b2_maxManifoldPoints;
b++)this.m_points[b]=new n
};
S.prototype.Initialize=function(b,c,d,l,e){
void 0===d&&(d=0);
void 0===e&&(e=0);
if(0!=b.m_pointCount){
var p=0,m,j,s=0,f=0,g=0,n=0,v=0;
switch(b.m_type){
case I.e_circles:j=c.R;
m=b.m_localPoint;
p=c.position.x+j.col1.x*m.x+j.col2.x*m.y;
c=c.position.y+
j.col1.y*m.x+j.col2.y*m.y;
j=l.R;
m=b.m_points[0].m_localPoint;
b=l.position.x+j.col1.x*m.x+j.col2.x*m.y;
l=l.position.y+j.col1.y*m.x+j.col2.y*m.y;
m=b-p;
j=l-c;
s=m*m+j*j;
s>Number.MIN_VALUE*Number.MIN_VALUE?(s=Math.sqrt(s),this.m_normal.x=m/s,this.m_normal.y=j/s):(this.m_normal.x=1,this.m_normal.y=0);
m=c+d*this.m_normal.y;
l-=e*this.m_normal.y;
this.m_points[0].x=0.5*(p+d*this.m_normal.x+(b-e*this.m_normal.x));
this.m_points[0].y=0.5*(m+l);
break;
case I.e_faceA:j=c.R;
m=b.m_localPlaneNormal;
s=j.col1.x*m.x+j.col2.x*
m.y;
f=j.col1.y*m.x+j.col2.y*m.y;
j=c.R;
m=b.m_localPoint;
g=c.position.x+j.col1.x*m.x+j.col2.x*m.y;
n=c.position.y+j.col1.y*m.x+j.col2.y*m.y;
this.m_normal.x=s;
this.m_normal.y=f;
for(p=0;
p<b.m_pointCount;
p++)j=l.R,m=b.m_points[p].m_localPoint,v=l.position.x+j.col1.x*m.x+j.col2.x*m.y,m=l.position.y+j.col1.y*m.x+j.col2.y*m.y,this.m_points[p].x=v+0.5*(d-(v-g)*s-(m-n)*f-e)*s,this.m_points[p].y=m+0.5*(d-(v-g)*s-(m-n)*f-e)*f;
break;
case I.e_faceB:j=l.R;
m=b.m_localPlaneNormal;
s=j.col1.x*m.x+j.col2.x*m.y;
f=j.col1.y*
m.x+j.col2.y*m.y;
j=l.R;
m=b.m_localPoint;
g=l.position.x+j.col1.x*m.x+j.col2.x*m.y;
n=l.position.y+j.col1.y*m.x+j.col2.y*m.y;
this.m_normal.x=-s;
this.m_normal.y=-f;
for(p=0;
p<b.m_pointCount;
p++)j=c.R,m=b.m_points[p].m_localPoint,v=c.position.x+j.col1.x*m.x+j.col2.x*m.y,m=c.position.y+j.col1.y*m.x+j.col2.y*m.y,this.m_points[p].x=v+0.5*(e-(v-g)*s-(m-n)*f-d)*s,this.m_points[p].y=m+0.5*(e-(v-g)*s-(m-n)*f-d)*f
}
}
};
l.ClipVertex=function(){
this.v=new n;
this.id=new z
};
l.prototype.Set=function(b){
this.v.SetV(b.v);

this.id.Set(b.id)
};
s.Features=function(){

};
Object.defineProperty(s.prototype,"referenceEdge",{
enumerable:!1,configurable:!0,get:function(){
return this._referenceEdge
}
});
Object.defineProperty(s.prototype,"referenceEdge",{
enumerable:!1,configurable:!0,set:function(b){
void 0===b&&(b=0);
this._referenceEdge=b;
this._m_id._key=this._m_id._key&4294967040|this._referenceEdge&255
}
});
Object.defineProperty(s.prototype,"incidentEdge",{
enumerable:!1,configurable:!0,get:function(){
return this._incidentEdge
}
});
Object.defineProperty(s.prototype,
"incidentEdge",{
enumerable:!1,configurable:!0,set:function(b){
void 0===b&&(b=0);
this._incidentEdge=b;
this._m_id._key=this._m_id._key&4294902015|this._incidentEdge<<8&65280
}
});
Object.defineProperty(s.prototype,"incidentVertex",{
enumerable:!1,configurable:!0,get:function(){
return this._incidentVertex
}
});
Object.defineProperty(s.prototype,"incidentVertex",{
enumerable:!1,configurable:!0,set:function(b){
void 0===b&&(b=0);
this._incidentVertex=b;
this._m_id._key=this._m_id._key&4278255615|this._incidentVertex<<
16&16711680
}
});
Object.defineProperty(s.prototype,"flip",{
enumerable:!1,configurable:!0,get:function(){
return this._flip
}
});
Object.defineProperty(s.prototype,"flip",{
enumerable:!1,configurable:!0,set:function(b){
void 0===b&&(b=0);
this._flip=b;
this._m_id._key=this._m_id._key&16777215|this._flip<<24&4278190080
}
})
})();

(function(){
var b=Box2D.Common.b2Settings,c=Box2D.Collision.Shapes.b2CircleShape,d=Box2D.Collision.Shapes.b2EdgeChainDef,e=Box2D.Collision.Shapes.b2EdgeShape,f=Box2D.Collision.Shapes.b2MassData,g=Box2D.Collision.Shapes.b2PolygonShape,q=Box2D.Collision.Shapes.b2Shape,n=Box2D.Common.Math.b2Mat22,j=Box2D.Common.Math.b2Math,x=Box2D.Common.Math.b2Transform,u=Box2D.Common.Math.b2Vec2,y=Box2D.Collision.b2Distance,z=Box2D.Collision.b2DistanceInput,A=Box2D.Collision.b2DistanceOutput,F=Box2D.Collision.b2DistanceProxy,
G=Box2D.Collision.b2SimplexCache;
Box2D.inherit(c,Box2D.Collision.Shapes.b2Shape);
c.prototype.__super=Box2D.Collision.Shapes.b2Shape.prototype;
c.b2CircleShape=function(){
Box2D.Collision.Shapes.b2Shape.b2Shape.apply(this,arguments);
this.m_p=new u
};
c.prototype.Copy=function(){
var b=new c;
b.Set(this);
return b
};
c.prototype.Set=function(b){
this.__super.Set.call(this,b);
Box2D.is(b,c)&&this.m_p.SetV((b instanceof c?b:null).m_p)
};
c.prototype.TestPoint=function(b,c){
var d=b.R,e=b.position.x+(d.col1.x*this.m_p.x+
d.col2.x*this.m_p.y),d=b.position.y+(d.col1.y*this.m_p.x+d.col2.y*this.m_p.y),e=c.x-e,d=c.y-d;
return e*e+d*d<=this.m_radius*this.m_radius
};
c.prototype.RayCast=function(b,c,d){
var e=d.R,j=c.p1.x-(d.position.x+(e.col1.x*this.m_p.x+e.col2.x*this.m_p.y));
d=c.p1.y-(d.position.y+(e.col1.y*this.m_p.x+e.col2.y*this.m_p.y));
var e=c.p2.x-c.p1.x,f=c.p2.y-c.p1.y,g=j*e+d*f,n=e*e+f*f,q=g*g-n*(j*j+d*d-this.m_radius*this.m_radius);
if(0>q||n<Number.MIN_VALUE)return!1;
g=-(g+Math.sqrt(q));
return 0<=g&&g<=c.maxFraction*
n?(g/=n,b.fraction=g,b.normal.x=j+g*e,b.normal.y=d+g*f,b.normal.Normalize(),!0):!1
};
c.prototype.ComputeAABB=function(b,c){
var d=c.R,e=c.position.x+(d.col1.x*this.m_p.x+d.col2.x*this.m_p.y),d=c.position.y+(d.col1.y*this.m_p.x+d.col2.y*this.m_p.y);
b.lowerBound.Set(e-this.m_radius,d-this.m_radius);
b.upperBound.Set(e+this.m_radius,d+this.m_radius)
};
c.prototype.ComputeMass=function(c,d){
void 0===d&&(d=0);
c.mass=d*b.b2_pi*this.m_radius*this.m_radius;
c.center.SetV(this.m_p);
c.I=c.mass*(0.5*this.m_radius*
this.m_radius+(this.m_p.x*this.m_p.x+this.m_p.y*this.m_p.y))
};
c.prototype.ComputeSubmergedArea=function(b,c,d,e){
void 0===c&&(c=0);
d=j.MulX(d,this.m_p);
var f=-(j.Dot(b,d)-c);
if(f<-this.m_radius+Number.MIN_VALUE)return 0;
if(f>this.m_radius)return e.SetV(d),Math.PI*this.m_radius*this.m_radius;
c=this.m_radius*this.m_radius;
var g=f*f,f=c*(Math.asin(f/this.m_radius)+Math.PI/2)+f*Math.sqrt(c-g);
c=-2/3*Math.pow(c-g,1.5)/f;
e.x=d.x+b.x*c;
e.y=d.y+b.y*c;
return f
};
c.prototype.GetLocalPosition=function(){
return this.m_p
};

c.prototype.SetLocalPosition=function(b){
this.m_p.SetV(b)
};
c.prototype.GetRadius=function(){
return this.m_radius
};
c.prototype.SetRadius=function(b){
void 0===b&&(b=0);
this.m_radius=b
};
c.prototype.b2CircleShape=function(b){
void 0===b&&(b=0);
this.__super.b2Shape.call(this);
this.m_type=q.e_circleShape;
this.m_radius=b
};
d.b2EdgeChainDef=function(){

};
d.prototype.b2EdgeChainDef=function(){
this.vertexCount=0;
this.isALoop=!0;
this.vertices=[]
};
Box2D.inherit(e,Box2D.Collision.Shapes.b2Shape);
e.prototype.__super=
Box2D.Collision.Shapes.b2Shape.prototype;
e.b2EdgeShape=function(){
Box2D.Collision.Shapes.b2Shape.b2Shape.apply(this,arguments);
this.s_supportVec=new u;
this.m_v1=new u;
this.m_v2=new u;
this.m_coreV1=new u;
this.m_coreV2=new u;
this.m_normal=new u;
this.m_direction=new u;
this.m_cornerDir1=new u;
this.m_cornerDir2=new u
};
e.prototype.TestPoint=function(){
return!1
};
e.prototype.RayCast=function(b,c,d){
var e,j=c.p2.x-c.p1.x,f=c.p2.y-c.p1.y;
e=d.R;
var g=d.position.x+(e.col1.x*this.m_v1.x+e.col2.x*this.m_v1.y),
n=d.position.y+(e.col1.y*this.m_v1.x+e.col2.y*this.m_v1.y),q=d.position.y+(e.col1.y*this.m_v2.x+e.col2.y*this.m_v2.y)-n;
d=-(d.position.x+(e.col1.x*this.m_v2.x+e.col2.x*this.m_v2.y)-g);
e=100*Number.MIN_VALUE;
var u=-(j*q+f*d);
if(u>e){
var g=c.p1.x-g,x=c.p1.y-n,n=g*q+x*d;
if(0<=n&&n<=c.maxFraction*u&&(c=-j*x+f*g,-e*u<=c&&c<=u*(1+e)))return b.fraction=n/u,c=Math.sqrt(q*q+d*d),b.normal.x=q/c,b.normal.y=d/c,!0
}return!1
};
e.prototype.ComputeAABB=function(b,c){
var d=c.R,e=c.position.x+(d.col1.x*this.m_v1.x+
d.col2.x*this.m_v1.y),j=c.position.y+(d.col1.y*this.m_v1.x+d.col2.y*this.m_v1.y),f=c.position.x+(d.col1.x*this.m_v2.x+d.col2.x*this.m_v2.y),d=c.position.y+(d.col1.y*this.m_v2.x+d.col2.y*this.m_v2.y);
e<f?(b.lowerBound.x=e,b.upperBound.x=f):(b.lowerBound.x=f,b.upperBound.x=e);
j<d?(b.lowerBound.y=j,b.upperBound.y=d):(b.lowerBound.y=d,b.upperBound.y=j)
};
e.prototype.ComputeMass=function(b){
b.mass=0;
b.center.SetV(this.m_v1);
b.I=0
};
e.prototype.ComputeSubmergedArea=function(b,c,d,e){
void 0===c&&(c=0);
var f=
new u(b.x*c,b.y*c),g=j.MulX(d,this.m_v1);
d=j.MulX(d,this.m_v2);
var n=j.Dot(b,g)-c;
b=j.Dot(b,d)-c;
if(0<n){
if(0<b)return 0;
g.x=-b/(n-b)*g.x+n/(n-b)*d.x;
g.y=-b/(n-b)*g.y+n/(n-b)*d.y
}else 0<b&&(d.x=-b/(n-b)*g.x+n/(n-b)*d.x,d.y=-b/(n-b)*g.y+n/(n-b)*d.y);
e.x=(f.x+g.x+d.x)/3;
e.y=(f.y+g.y+d.y)/3;
return 0.5*((g.x-f.x)*(d.y-f.y)-(g.y-f.y)*(d.x-f.x))
};
e.prototype.GetLength=function(){
return this.m_length
};
e.prototype.GetVertex1=function(){
return this.m_v1
};
e.prototype.GetVertex2=function(){
return this.m_v2
};

e.prototype.GetCoreVertex1=function(){
return this.m_coreV1
};
e.prototype.GetCoreVertex2=function(){
return this.m_coreV2
};
e.prototype.GetNormalVector=function(){
return this.m_normal
};
e.prototype.GetDirectionVector=function(){
return this.m_direction
};
e.prototype.GetCorner1Vector=function(){
return this.m_cornerDir1
};
e.prototype.GetCorner2Vector=function(){
return this.m_cornerDir2
};
e.prototype.Corner1IsConvex=function(){
return this.m_cornerConvex1
};
e.prototype.Corner2IsConvex=function(){
return this.m_cornerConvex2
};

e.prototype.GetFirstVertex=function(b){
var c=b.R;
return new u(b.position.x+(c.col1.x*this.m_coreV1.x+c.col2.x*this.m_coreV1.y),b.position.y+(c.col1.y*this.m_coreV1.x+c.col2.y*this.m_coreV1.y))
};
e.prototype.GetNextEdge=function(){
return this.m_nextEdge
};
e.prototype.GetPrevEdge=function(){
return this.m_prevEdge
};
e.prototype.Support=function(b,c,d){
void 0===c&&(c=0);
void 0===d&&(d=0);
var e=b.R,j=b.position.x+(e.col1.x*this.m_coreV1.x+e.col2.x*this.m_coreV1.y),f=b.position.y+(e.col1.y*this.m_coreV1.x+
e.col2.y*this.m_coreV1.y),g=b.position.x+(e.col1.x*this.m_coreV2.x+e.col2.x*this.m_coreV2.y);
b=b.position.y+(e.col1.y*this.m_coreV2.x+e.col2.y*this.m_coreV2.y);
j*c+f*d>g*c+b*d?(this.s_supportVec.x=j,this.s_supportVec.y=f):(this.s_supportVec.x=g,this.s_supportVec.y=b);
return this.s_supportVec
};
e.prototype.b2EdgeShape=function(c,d){
this.__super.b2Shape.call(this);
this.m_type=q.e_edgeShape;
this.m_nextEdge=this.m_prevEdge=null;
this.m_v1=c;
this.m_v2=d;
this.m_direction.Set(this.m_v2.x-this.m_v1.x,this.m_v2.y-
this.m_v1.y);
this.m_length=this.m_direction.Normalize();
this.m_normal.Set(this.m_direction.y,-this.m_direction.x);
this.m_coreV1.Set(-b.b2_toiSlop*(this.m_normal.x-this.m_direction.x)+this.m_v1.x,-b.b2_toiSlop*(this.m_normal.y-this.m_direction.y)+this.m_v1.y);
this.m_coreV2.Set(-b.b2_toiSlop*(this.m_normal.x+this.m_direction.x)+this.m_v2.x,-b.b2_toiSlop*(this.m_normal.y+this.m_direction.y)+this.m_v2.y);
this.m_cornerDir1=this.m_normal;
this.m_cornerDir2.Set(-this.m_normal.x,-this.m_normal.y)
};
e.prototype.SetPrevEdge=
function(b,c,d,e){
this.m_prevEdge=b;
this.m_coreV1=c;
this.m_cornerDir1=d;
this.m_cornerConvex1=e
};
e.prototype.SetNextEdge=function(b,c,d,e){
this.m_nextEdge=b;
this.m_coreV2=c;
this.m_cornerDir2=d;
this.m_cornerConvex2=e
};
f.b2MassData=function(){
this.mass=0;
this.center=new u(0,0);
this.I=0
};
Box2D.inherit(g,Box2D.Collision.Shapes.b2Shape);
g.prototype.__super=Box2D.Collision.Shapes.b2Shape.prototype;
g.b2PolygonShape=function(){
Box2D.Collision.Shapes.b2Shape.b2Shape.apply(this,arguments)
};
g.prototype.Copy=
function(){
var b=new g;
b.Set(this);
return b
};
g.prototype.Set=function(b){
this.__super.Set.call(this,b);
if(Box2D.is(b,g)){
b=b instanceof g?b:null;
this.m_centroid.SetV(b.m_centroid);
this.m_vertexCount=b.m_vertexCount;
this.Reserve(this.m_vertexCount);
for(var c=0;
c<this.m_vertexCount;
c++)this.m_vertices[c].SetV(b.m_vertices[c]),this.m_normals[c].SetV(b.m_normals[c])
}
};
g.prototype.SetAsArray=function(b,c){
void 0===c&&(c=0);
for(var d=new Vector,e=0,j,e=0;
e<b.length;
++e)j=b[e],d.push(j);
this.SetAsVector(d,
c)
};
g.AsArray=function(b,c){
void 0===c&&(c=0);
var d=new g;
d.SetAsArray(b,c);
return d
};
g.prototype.SetAsVector=function(c,d){
void 0===d&&(d=0);
0==d&&(d=c.length);
b.b2Assert(2<=d);
this.m_vertexCount=d;
this.Reserve(d);
for(var e=0,e=0;
e<this.m_vertexCount;
e++)this.m_vertices[e].SetV(c[e]);
for(e=0;
e<this.m_vertexCount;
++e){
var f=parseInt(e),n=parseInt(e+1<this.m_vertexCount?e+1:0),f=j.SubtractVV(this.m_vertices[n],this.m_vertices[f]);
b.b2Assert(f.LengthSquared()>Number.MIN_VALUE);
this.m_normals[e].SetV(j.CrossVF(f,
1));
this.m_normals[e].Normalize()
}this.m_centroid=g.ComputeCentroid(this.m_vertices,this.m_vertexCount)
};
g.AsVector=function(b,c){
void 0===c&&(c=0);
var d=new g;
d.SetAsVector(b,c);
return d
};
g.prototype.SetAsBox=function(b,c){
void 0===b&&(b=0);
void 0===c&&(c=0);
this.m_vertexCount=4;
this.Reserve(4);
this.m_vertices[0].Set(-b,-c);
this.m_vertices[1].Set(b,-c);
this.m_vertices[2].Set(b,c);
this.m_vertices[3].Set(-b,c);
this.m_normals[0].Set(0,-1);
this.m_normals[1].Set(1,0);
this.m_normals[2].Set(0,1);
this.m_normals[3].Set(-1,
0);
this.m_centroid.SetZero()
};
g.AsBox=function(b,c){
void 0===b&&(b=0);
void 0===c&&(c=0);
var d=new g;
d.SetAsBox(b,c);
return d
};
g.prototype.SetAsOrientedBox=function(b,c,d,e){
void 0===b&&(b=0);
void 0===c&&(c=0);
void 0===d&&(d=null);
void 0===e&&(e=0);
this.m_vertexCount=4;
this.Reserve(4);
this.m_vertices[0].Set(-b,-c);
this.m_vertices[1].Set(b,-c);
this.m_vertices[2].Set(b,c);
this.m_vertices[3].Set(-b,c);
this.m_normals[0].Set(0,-1);
this.m_normals[1].Set(1,0);
this.m_normals[2].Set(0,1);
this.m_normals[3].Set(-1,
0);
this.m_centroid=d;
b=new x;
b.position=d;
b.R.Set(e);
for(d=0;
d<this.m_vertexCount;
++d)this.m_vertices[d]=j.MulX(b,this.m_vertices[d]),this.m_normals[d]=j.MulMV(b.R,this.m_normals[d])
};
g.AsOrientedBox=function(b,c,d,e){
void 0===b&&(b=0);
void 0===c&&(c=0);
void 0===d&&(d=null);
void 0===e&&(e=0);
var j=new g;
j.SetAsOrientedBox(b,c,d,e);
return j
};
g.prototype.SetAsEdge=function(b,c){
this.m_vertexCount=2;
this.Reserve(2);
this.m_vertices[0].SetV(b);
this.m_vertices[1].SetV(c);
this.m_centroid.x=0.5*(b.x+c.x);

this.m_centroid.y=0.5*(b.y+c.y);
this.m_normals[0]=j.CrossVF(j.SubtractVV(c,b),1);
this.m_normals[0].Normalize();
this.m_normals[1].x=-this.m_normals[0].x;
this.m_normals[1].y=-this.m_normals[0].y
};
g.AsEdge=function(b,c){
var d=new g;
d.SetAsEdge(b,c);
return d
};
g.prototype.TestPoint=function(b,c){
var d;
d=b.R;
for(var e=c.x-b.position.x,j=c.y-b.position.y,f=e*d.col1.x+j*d.col1.y,g=e*d.col2.x+j*d.col2.y,n=0;
n<this.m_vertexCount;
++n)if(d=this.m_vertices[n],e=f-d.x,j=g-d.y,d=this.m_normals[n],0<d.x*e+d.y*j)return!1;

return!0
};
g.prototype.RayCast=function(b,c,d){
var e=0,j=c.maxFraction,f=0,g=0,n,q,f=c.p1.x-d.position.x,g=c.p1.y-d.position.y;
n=d.R;
var u=f*n.col1.x+g*n.col1.y,x=f*n.col2.x+g*n.col2.y,f=c.p2.x-d.position.x,g=c.p2.y-d.position.y;
n=d.R;
c=f*n.col1.x+g*n.col1.y-u;
n=f*n.col2.x+g*n.col2.y-x;
for(var z=-1,p=0;
p<this.m_vertexCount;
++p){
q=this.m_vertices[p];
f=q.x-u;
g=q.y-x;
q=this.m_normals[p];
f=q.x*f+q.y*g;
g=q.x*c+q.y*n;
if(0==g){
if(0>f)return!1
}else 0>g&&f<e*g?(e=f/g,z=p):0<g&&f<j*g&&(j=f/g);
if(j<e-Number.MIN_VALUE)return!1
}return 0<=
z?(b.fraction=e,n=d.R,q=this.m_normals[z],b.normal.x=n.col1.x*q.x+n.col2.x*q.y,b.normal.y=n.col1.y*q.x+n.col2.y*q.y,!0):!1
};
g.prototype.ComputeAABB=function(b,c){
for(var d=c.R,e=this.m_vertices[0],j=c.position.x+(d.col1.x*e.x+d.col2.x*e.y),f=c.position.y+(d.col1.y*e.x+d.col2.y*e.y),g=j,n=f,q=1;
q<this.m_vertexCount;
++q)var e=this.m_vertices[q],u=c.position.x+(d.col1.x*e.x+d.col2.x*e.y),e=c.position.y+(d.col1.y*e.x+d.col2.y*e.y),j=j<u?j:u,f=f<e?f:e,g=g>u?g:u,n=n>e?n:e;
b.lowerBound.x=j-this.m_radius;

b.lowerBound.y=f-this.m_radius;
b.upperBound.x=g+this.m_radius;
b.upperBound.y=n+this.m_radius
};
g.prototype.ComputeMass=function(b,c){
void 0===c&&(c=0);
if(2==this.m_vertexCount)b.center.x=0.5*(this.m_vertices[0].x+this.m_vertices[1].x),b.center.y=0.5*(this.m_vertices[0].y+this.m_vertices[1].y),b.mass=0,b.I=0;
else{
for(var d=0,e=0,j=0,f=0,g=1/3,n=0;
n<this.m_vertexCount;
++n)var q=this.m_vertices[n],u=n+1<this.m_vertexCount?this.m_vertices[parseInt(n+1)]:this.m_vertices[0],x=q.x-0,z=q.y-0,p=u.x-0,v=u.y-
0,E=x*v-z*p,B=0.5*E,j=j+B,d=d+B*g*(0+q.x+u.x),e=e+B*g*(0+q.y+u.y),q=x,f=f+E*(g*(0.25*(q*q+p*q+p*p)+(0*q+0*p))+0+(g*(0.25*(z*z+v*z+v*v)+(0*z+0*v))+0));
b.mass=c*j;
b.center.Set(d*(1/j),e*(1/j));
b.I=c*f
}
};
g.prototype.ComputeSubmergedArea=function(b,c,d,e){
void 0===c&&(c=0);
var g=j.MulTMV(d.R,b),n=c-j.Dot(b,d.position),q=new Vector_a2j_Number,z=0,x=-1;
c=-1;
var y=!1;
for(b=b=0;
b<this.m_vertexCount;
++b){
q[b]=j.Dot(g,this.m_vertices[b])-n;
var A=q[b]<-Number.MIN_VALUE;
0<b&&(A?y||(x=b-1,z++):y&&(c=b-1,z++));

y=A
}switch(z){
case 0:return y?(b=new f,this.ComputeMass(b,1),e.SetV(j.MulX(d,b.center)),b.mass):0;
case 1:-1==x?x=this.m_vertexCount-1:c=this.m_vertexCount-1
}b=parseInt((x+1)%this.m_vertexCount);
g=parseInt((c+1)%this.m_vertexCount);
n=(0-q[x])/(q[b]-q[x]);
q=(0-q[c])/(q[g]-q[c]);
x=new u(this.m_vertices[x].x*(1-n)+this.m_vertices[b].x*n,this.m_vertices[x].y*(1-n)+this.m_vertices[b].y*n);
c=new u(this.m_vertices[c].x*(1-q)+this.m_vertices[g].x*q,this.m_vertices[c].y*(1-q)+this.m_vertices[g].y*q);
q=0;
n=
new u;
for(z=this.m_vertices[b];
b!=g;
)b=(b+1)%this.m_vertexCount,y=b==g?c:this.m_vertices[b],A=0.5*((z.x-x.x)*(y.y-x.y)-(z.y-x.y)*(y.x-x.x)),q+=A,n.x+=A*(x.x+z.x+y.x)/3,n.y+=A*(x.y+z.y+y.y)/3,z=y;
n.Multiply(1/q);
e.SetV(j.MulX(d,n));
return q
};
g.prototype.GetVertexCount=function(){
return this.m_vertexCount
};
g.prototype.GetVertices=function(){
return this.m_vertices
};
g.prototype.GetNormals=function(){
return this.m_normals
};
g.prototype.GetSupport=function(b){
for(var c=0,d=this.m_vertices[0].x*b.x+this.m_vertices[0].y*
b.y,e=1;
e<this.m_vertexCount;
++e){
var j=this.m_vertices[e].x*b.x+this.m_vertices[e].y*b.y;
j>d&&(c=e,d=j)
}return c
};
g.prototype.GetSupportVertex=function(b){
for(var c=0,d=this.m_vertices[0].x*b.x+this.m_vertices[0].y*b.y,e=1;
e<this.m_vertexCount;
++e){
var j=this.m_vertices[e].x*b.x+this.m_vertices[e].y*b.y;
j>d&&(c=e,d=j)
}return this.m_vertices[c]
};
g.prototype.Validate=function(){
return!1
};
g.prototype.b2PolygonShape=function(){
this.__super.b2Shape.call(this);
this.m_type=q.e_polygonShape;
this.m_centroid=
new u;
this.m_vertices=new Vector;
this.m_normals=new Vector
};
g.prototype.Reserve=function(b){
void 0===b&&(b=0);
for(var c=parseInt(this.m_vertices.length);
c<b;
c++)this.m_vertices[c]=new u,this.m_normals[c]=new u
};
g.ComputeCentroid=function(b,c){
void 0===c&&(c=0);
for(var d=new u,e=0,j=1/3,f=0;
f<c;
++f){
var g=b[f],n=f+1<c?b[parseInt(f+1)]:b[0],q=0.5*((g.x-0)*(n.y-0)-(g.y-0)*(n.x-0)),e=e+q;
d.x+=q*j*(0+g.x+n.x);
d.y+=q*j*(0+g.y+n.y)
}d.x*=1/e;
d.y*=1/e;
return d
};
g.ComputeOBB=function(b,c,d){
void 0===d&&(d=
0);
for(var e=0,j=new Vector(d+1),e=0;
e<d;
++e)j[e]=c[e];
j[d]=j[0];
c=Number.MAX_VALUE;
for(e=1;
e<=d;
++e){
for(var f=j[parseInt(e-1)],g=j[e].x-f.x,n=j[e].y-f.y,q=Math.sqrt(g*g+n*n),g=g/q,n=n/q,x=-n,u=g,z=q=Number.MAX_VALUE,p=-Number.MAX_VALUE,v=-Number.MAX_VALUE,E=0;
E<d;
++E){
var B=j[E].x-f.x,L=j[E].y-f.y,H=g*B+n*L,B=x*B+u*L;
H<q&&(q=H);
B<z&&(z=B);
H>p&&(p=H);
B>v&&(v=B)
}E=(p-q)*(v-z);
E<0.95*c&&(c=E,b.R.col1.x=g,b.R.col1.y=n,b.R.col2.x=x,b.R.col2.y=u,g=0.5*(q+p),n=0.5*(z+v),x=b.R,b.center.x=f.x+(x.col1.x*
g+x.col2.x*n),b.center.y=f.y+(x.col1.y*g+x.col2.y*n),b.extents.x=0.5*(p-q),b.extents.y=0.5*(v-z))
}
};
Box2D.postDefs.push(function(){
Box2D.Collision.Shapes.b2PolygonShape.s_mat=new n
});
q.b2Shape=function(){

};
q.prototype.Copy=function(){
return null
};
q.prototype.Set=function(b){
this.m_radius=b.m_radius
};
q.prototype.GetType=function(){
return this.m_type
};
q.prototype.TestPoint=function(){
return!1
};
q.prototype.RayCast=function(){
return!1
};
q.prototype.ComputeAABB=function(){

};
q.prototype.ComputeMass=function(){

};

q.prototype.ComputeSubmergedArea=function(){
return 0
};
q.TestOverlap=function(b,c,d,e){
var j=new z;
j.proxyA=new F;
j.proxyA.Set(b);
j.proxyB=new F;
j.proxyB.Set(d);
j.transformA=c;
j.transformB=e;
j.useRadii=!0;
b=new G;
b.count=0;
c=new A;
y.Distance(c,b,j);
return c.distance<10*Number.MIN_VALUE
};
q.prototype.b2Shape=function(){
this.m_type=q.e_unknownShape;
this.m_radius=b.b2_linearSlop
};
Box2D.postDefs.push(function(){
Box2D.Collision.Shapes.b2Shape.e_unknownShape=-1;
Box2D.Collision.Shapes.b2Shape.e_circleShape=
0;
Box2D.Collision.Shapes.b2Shape.e_polygonShape=1;
Box2D.Collision.Shapes.b2Shape.e_edgeShape=2;
Box2D.Collision.Shapes.b2Shape.e_shapeTypeCount=3;
Box2D.Collision.Shapes.b2Shape.e_hitCollide=1;
Box2D.Collision.Shapes.b2Shape.e_missCollide=0;
Box2D.Collision.Shapes.b2Shape.e_startsInsideCollide=-1
})
})();

(function(){
var b=Box2D.Common.b2Color,c=Box2D.Common.b2Settings,d=Box2D.Common.Math.b2Math;
b.b2Color=function(){
this._b=this._g=this._r=0
};
b.prototype.b2Color=function(b,c,g){
void 0===b&&(b=0);
void 0===c&&(c=0);
void 0===g&&(g=0);
this._r=Box2D.parseUInt(255*d.Clamp(b,0,1));
this._g=Box2D.parseUInt(255*d.Clamp(c,0,1));
this._b=Box2D.parseUInt(255*d.Clamp(g,0,1))
};
b.prototype.Set=function(b,c,g){
void 0===b&&(b=0);
void 0===c&&(c=0);
void 0===g&&(g=0);
this._r=Box2D.parseUInt(255*d.Clamp(b,0,1));
this._g=
Box2D.parseUInt(255*d.Clamp(c,0,1));
this._b=Box2D.parseUInt(255*d.Clamp(g,0,1))
};
Object.defineProperty(b.prototype,"r",{
enumerable:!1,configurable:!0,set:function(b){
void 0===b&&(b=0);
this._r=Box2D.parseUInt(255*d.Clamp(b,0,1))
}
});
Object.defineProperty(b.prototype,"g",{
enumerable:!1,configurable:!0,set:function(b){
void 0===b&&(b=0);
this._g=Box2D.parseUInt(255*d.Clamp(b,0,1))
}
});
Object.defineProperty(b.prototype,"b",{
enumerable:!1,configurable:!0,set:function(b){
void 0===b&&(b=0);
this._b=Box2D.parseUInt(255*
d.Clamp(b,0,1))
}
});
Object.defineProperty(b.prototype,"color",{
enumerable:!1,configurable:!0,get:function(){
return this._r<<16|this._g<<8|this._b
}
});
c.b2Settings=function(){

};
c.b2MixFriction=function(b,c){
void 0===b&&(b=0);
void 0===c&&(c=0);
return Math.sqrt(b*c)
};
c.b2MixRestitution=function(b,c){
void 0===b&&(b=0);
void 0===c&&(c=0);
return b>c?b:c
};
c.b2Assert=function(b){
if(!b)throw"Assertion Failed";

};
Box2D.postDefs.push(function(){
Box2D.Common.b2Settings.VERSION="2.1alpha";
Box2D.Common.b2Settings.USHRT_MAX=
65535;
Box2D.Common.b2Settings.b2_pi=Math.PI;
Box2D.Common.b2Settings.b2_maxManifoldPoints=2;
Box2D.Common.b2Settings.b2_aabbExtension=0.1;
Box2D.Common.b2Settings.b2_aabbMultiplier=2;
Box2D.Common.b2Settings.b2_polygonRadius=2*c.b2_linearSlop;
Box2D.Common.b2Settings.b2_linearSlop=0.0050;
Box2D.Common.b2Settings.b2_angularSlop=2/180*c.b2_pi;
Box2D.Common.b2Settings.b2_toiSlop=8*c.b2_linearSlop;
Box2D.Common.b2Settings.b2_maxTOIContactsPerIsland=32;
Box2D.Common.b2Settings.b2_maxTOIJointsPerIsland=32;
Box2D.Common.b2Settings.b2_velocityThreshold=
1;
Box2D.Common.b2Settings.b2_maxLinearCorrection=0.2;
Box2D.Common.b2Settings.b2_maxAngularCorrection=8/180*c.b2_pi;
Box2D.Common.b2Settings.b2_maxTranslation=2;
Box2D.Common.b2Settings.b2_maxTranslationSquared=c.b2_maxTranslation*c.b2_maxTranslation;
Box2D.Common.b2Settings.b2_maxRotation=0.5*c.b2_pi;
Box2D.Common.b2Settings.b2_maxRotationSquared=c.b2_maxRotation*c.b2_maxRotation;
Box2D.Common.b2Settings.b2_contactBaumgarte=0.2;
Box2D.Common.b2Settings.b2_timeToSleep=0.5;
Box2D.Common.b2Settings.b2_linearSleepTolerance=
0.01;
Box2D.Common.b2Settings.b2_angularSleepTolerance=2/180*c.b2_pi
})
})();

(function(){
var b=Box2D.Common.Math.b2Mat22,c=Box2D.Common.Math.b2Mat33,d=Box2D.Common.Math.b2Math,e=Box2D.Common.Math.b2Sweep,f=Box2D.Common.Math.b2Transform,g=Box2D.Common.Math.b2Vec2,q=Box2D.Common.Math.b2Vec3;
b.b2Mat22=function(){
this.col1=new g;
this.col2=new g
};
b.prototype.b2Mat22=function(){
this.SetIdentity()
};
b.FromAngle=function(c){
void 0===c&&(c=0);
var d=new b;
d.Set(c);
return d
};
b.FromVV=function(c,d){
var e=new b;
e.SetVV(c,d);
return e
};
b.prototype.Set=function(b){
void 0===b&&(b=0);
var c=
Math.cos(b);
b=Math.sin(b);
this.col1.x=c;
this.col2.x=-b;
this.col1.y=b;
this.col2.y=c
};
b.prototype.SetVV=function(b,c){
this.col1.SetV(b);
this.col2.SetV(c)
};
b.prototype.Copy=function(){
var c=new b;
c.SetM(this);
return c
};
b.prototype.SetM=function(b){
this.col1.SetV(b.col1);
this.col2.SetV(b.col2)
};
b.prototype.AddM=function(b){
this.col1.x+=b.col1.x;
this.col1.y+=b.col1.y;
this.col2.x+=b.col2.x;
this.col2.y+=b.col2.y
};
b.prototype.SetIdentity=function(){
this.col1.x=1;
this.col2.x=0;
this.col1.y=0;
this.col2.y=1
};

b.prototype.SetZero=function(){
this.col1.x=0;
this.col2.x=0;
this.col1.y=0;
this.col2.y=0
};
b.prototype.GetAngle=function(){
return Math.atan2(this.col1.y,this.col1.x)
};
b.prototype.GetInverse=function(b){
var c=this.col1.x,d=this.col2.x,e=this.col1.y,f=this.col2.y,g=c*f-d*e;
0!=g&&(g=1/g);
b.col1.x=g*f;
b.col2.x=-g*d;
b.col1.y=-g*e;
b.col2.y=g*c;
return b
};
b.prototype.Solve=function(b,c,d){
void 0===c&&(c=0);
void 0===d&&(d=0);
var e=this.col1.x,f=this.col2.x,g=this.col1.y,q=this.col2.y,F=e*q-f*g;
0!=F&&(F=1/F);

b.x=F*(q*c-f*d);
b.y=F*(e*d-g*c);
return b
};
b.prototype.Abs=function(){
this.col1.Abs();
this.col2.Abs()
};
c.b2Mat33=function(){
this.col1=new q;
this.col2=new q;
this.col3=new q
};
c.prototype.b2Mat33=function(b,c,d){
void 0===b&&(b=null);
void 0===c&&(c=null);
void 0===d&&(d=null);
!b&&!c&&!d?(this.col1.SetZero(),this.col2.SetZero(),this.col3.SetZero()):(this.col1.SetV(b),this.col2.SetV(c),this.col3.SetV(d))
};
c.prototype.SetVVV=function(b,c,d){
this.col1.SetV(b);
this.col2.SetV(c);
this.col3.SetV(d)
};
c.prototype.Copy=
function(){
return new c(this.col1,this.col2,this.col3)
};
c.prototype.SetM=function(b){
this.col1.SetV(b.col1);
this.col2.SetV(b.col2);
this.col3.SetV(b.col3)
};
c.prototype.AddM=function(b){
this.col1.x+=b.col1.x;
this.col1.y+=b.col1.y;
this.col1.z+=b.col1.z;
this.col2.x+=b.col2.x;
this.col2.y+=b.col2.y;
this.col2.z+=b.col2.z;
this.col3.x+=b.col3.x;
this.col3.y+=b.col3.y;
this.col3.z+=b.col3.z
};
c.prototype.SetIdentity=function(){
this.col1.x=1;
this.col2.x=0;
this.col3.x=0;
this.col1.y=0;
this.col2.y=1;
this.col3.y=0;

this.col1.z=0;
this.col2.z=0;
this.col3.z=1
};
c.prototype.SetZero=function(){
this.col1.x=0;
this.col2.x=0;
this.col3.x=0;
this.col1.y=0;
this.col2.y=0;
this.col3.y=0;
this.col1.z=0;
this.col2.z=0;
this.col3.z=0
};
c.prototype.Solve22=function(b,c,d){
void 0===c&&(c=0);
void 0===d&&(d=0);
var e=this.col1.x,f=this.col2.x,g=this.col1.y,q=this.col2.y,F=e*q-f*g;
0!=F&&(F=1/F);
b.x=F*(q*c-f*d);
b.y=F*(e*d-g*c);
return b
};
c.prototype.Solve33=function(b,c,d,e){
void 0===c&&(c=0);
void 0===d&&(d=0);
void 0===e&&(e=0);
var f=this.col1.x,
g=this.col1.y,q=this.col1.z,F=this.col2.x,G=this.col2.y,t=this.col2.z,J=this.col3.x,C=this.col3.y,O=this.col3.z,K=f*(G*O-t*C)+g*(t*J-F*O)+q*(F*C-G*J);
0!=K&&(K=1/K);
b.x=K*(c*(G*O-t*C)+d*(t*J-F*O)+e*(F*C-G*J));
b.y=K*(f*(d*O-e*C)+g*(e*J-c*O)+q*(c*C-d*J));
b.z=K*(f*(G*e-t*d)+g*(t*c-F*e)+q*(F*d-G*c));
return b
};
d.b2Math=function(){

};
d.IsValid=function(b){
void 0===b&&(b=0);
return isFinite(b)
};
d.Dot=function(b,c){
return b.x*c.x+b.y*c.y
};
d.CrossVV=function(b,c){
return b.x*c.y-b.y*c.x
};
d.CrossVF=function(b,
c){
void 0===c&&(c=0);
return new g(c*b.y,-c*b.x)
};
d.CrossFV=function(b,c){
void 0===b&&(b=0);
return new g(-b*c.y,b*c.x)
};
d.MulMV=function(b,c){
return new g(b.col1.x*c.x+b.col2.x*c.y,b.col1.y*c.x+b.col2.y*c.y)
};
d.MulTMV=function(b,c){
return new g(d.Dot(c,b.col1),d.Dot(c,b.col2))
};
d.MulX=function(b,c){
var e=d.MulMV(b.R,c);
e.x+=b.position.x;
e.y+=b.position.y;
return e
};
d.MulXT=function(b,c){
var e=d.SubtractVV(c,b.position),f=e.x*b.R.col1.x+e.y*b.R.col1.y;
e.y=e.x*b.R.col2.x+e.y*b.R.col2.y;
e.x=f;
return e
};

d.AddVV=function(b,c){
return new g(b.x+c.x,b.y+c.y)
};
d.SubtractVV=function(b,c){
return new g(b.x-c.x,b.y-c.y)
};
d.Distance=function(b,c){
var d=b.x-c.x,e=b.y-c.y;
return Math.sqrt(d*d+e*e)
};
d.DistanceSquared=function(b,c){
var d=b.x-c.x,e=b.y-c.y;
return d*d+e*e
};
d.MulFV=function(b,c){
void 0===b&&(b=0);
return new g(b*c.x,b*c.y)
};
d.AddMM=function(c,e){
return b.FromVV(d.AddVV(c.col1,e.col1),d.AddVV(c.col2,e.col2))
};
d.MulMM=function(c,e){
return b.FromVV(d.MulMV(c,e.col1),d.MulMV(c,e.col2))
};
d.MulTMM=function(c,
e){
var f=new g(d.Dot(c.col1,e.col1),d.Dot(c.col2,e.col1)),q=new g(d.Dot(c.col1,e.col2),d.Dot(c.col2,e.col2));
return b.FromVV(f,q)
};
d.Abs=function(b){
void 0===b&&(b=0);
return 0<b?b:-b
};
d.AbsV=function(b){
return new g(d.Abs(b.x),d.Abs(b.y))
};
d.AbsM=function(c){
return b.FromVV(d.AbsV(c.col1),d.AbsV(c.col2))
};
d.Min=function(b,c){
void 0===b&&(b=0);
void 0===c&&(c=0);
return b<c?b:c
};
d.MinV=function(b,c){
return new g(d.Min(b.x,c.x),d.Min(b.y,c.y))
};
d.Max=function(b,c){
void 0===b&&(b=0);
void 0===c&&(c=0);

return b>c?b:c
};
d.MaxV=function(b,c){
return new g(d.Max(b.x,c.x),d.Max(b.y,c.y))
};
d.Clamp=function(b,c,d){
void 0===b&&(b=0);
void 0===c&&(c=0);
void 0===d&&(d=0);
return b<c?c:b>d?d:b
};
d.ClampV=function(b,c,e){
return d.MaxV(c,d.MinV(b,e))
};
d.Swap=function(b,c){
var d=b[0];
b[0]=c[0];
c[0]=d
};
d.Random=function(){
return 2*Math.random()-1
};
d.RandomRange=function(b,c){
void 0===b&&(b=0);
void 0===c&&(c=0);
var d=Math.random();
return(c-b)*d+b
};
d.NextPowerOfTwo=function(b){
void 0===b&&(b=0);
b|=b>>1&2147483647;
b|=
b>>2&1073741823;
b|=b>>4&268435455;
b|=b>>8&16777215;
return(b|b>>16&65535)+1
};
d.IsPowerOfTwo=function(b){
void 0===b&&(b=0);
return 0<b&&0==(b&b-1)
};
Box2D.postDefs.push(function(){
Box2D.Common.Math.b2Math.b2Vec2_zero=new g(0,0);
Box2D.Common.Math.b2Math.b2Mat22_identity=b.FromVV(new g(1,0),new g(0,1));
Box2D.Common.Math.b2Math.b2Transform_identity=new f(d.b2Vec2_zero,d.b2Mat22_identity)
});
e.b2Sweep=function(){
this.localCenter=new g;
this.c0=new g;
this.c=new g
};
e.prototype.Set=function(b){
this.localCenter.SetV(b.localCenter);

this.c0.SetV(b.c0);
this.c.SetV(b.c);
this.a0=b.a0;
this.a=b.a;
this.t0=b.t0
};
e.prototype.Copy=function(){
var b=new e;
b.localCenter.SetV(this.localCenter);
b.c0.SetV(this.c0);
b.c.SetV(this.c);
b.a0=this.a0;
b.a=this.a;
b.t0=this.t0;
return b
};
e.prototype.GetTransform=function(b,c){
void 0===c&&(c=0);
b.position.x=(1-c)*this.c0.x+c*this.c.x;
b.position.y=(1-c)*this.c0.y+c*this.c.y;
b.R.Set((1-c)*this.a0+c*this.a);
var d=b.R;
b.position.x-=d.col1.x*this.localCenter.x+d.col2.x*this.localCenter.y;
b.position.y-=d.col1.y*
this.localCenter.x+d.col2.y*this.localCenter.y
};
e.prototype.Advance=function(b){
void 0===b&&(b=0);
if(this.t0<b&&1-this.t0>Number.MIN_VALUE){
var c=(b-this.t0)/(1-this.t0);
this.c0.x=(1-c)*this.c0.x+c*this.c.x;
this.c0.y=(1-c)*this.c0.y+c*this.c.y;
this.a0=(1-c)*this.a0+c*this.a;
this.t0=b
}
};
f.b2Transform=function(){
this.position=new g;
this.R=new b
};
f.prototype.b2Transform=function(b,c){
void 0===b&&(b=null);
void 0===c&&(c=null);
b&&(this.position.SetV(b),this.R.SetM(c))
};
f.prototype.Initialize=function(b,
c){
this.position.SetV(b);
this.R.SetM(c)
};
f.prototype.SetIdentity=function(){
this.position.SetZero();
this.R.SetIdentity()
};
f.prototype.Set=function(b){
this.position.SetV(b.position);
this.R.SetM(b.R)
};
f.prototype.GetAngle=function(){
return Math.atan2(this.R.col1.y,this.R.col1.x)
};
g.b2Vec2=function(){

};
g.prototype.b2Vec2=function(b,c){
void 0===b&&(b=0);
void 0===c&&(c=0);
this.x=b;
this.y=c
};
g.prototype.SetZero=function(){
this.y=this.x=0
};
g.prototype.Set=function(b,c){
void 0===b&&(b=0);
void 0===c&&(c=0);

this.x=b;
this.y=c
};
g.prototype.SetV=function(b){
this.x=b.x;
this.y=b.y
};
g.prototype.GetNegative=function(){
return new g(-this.x,-this.y)
};
g.prototype.NegativeSelf=function(){
this.x=-this.x;
this.y=-this.y
};
g.Make=function(b,c){
void 0===b&&(b=0);
void 0===c&&(c=0);
return new g(b,c)
};
g.prototype.Copy=function(){
return new g(this.x,this.y)
};
g.prototype.Add=function(b){
this.x+=b.x;
this.y+=b.y
};
g.prototype.Subtract=function(b){
this.x-=b.x;
this.y-=b.y
};
g.prototype.Multiply=function(b){
void 0===b&&(b=0);
this.x*=
b;
this.y*=b
};
g.prototype.MulM=function(b){
var c=this.x;
this.x=b.col1.x*c+b.col2.x*this.y;
this.y=b.col1.y*c+b.col2.y*this.y
};
g.prototype.MulTM=function(b){
var c=d.Dot(this,b.col1);
this.y=d.Dot(this,b.col2);
this.x=c
};
g.prototype.CrossVF=function(b){
void 0===b&&(b=0);
var c=this.x;
this.x=b*this.y;
this.y=-b*c
};
g.prototype.CrossFV=function(b){
void 0===b&&(b=0);
var c=this.x;
this.x=-b*this.y;
this.y=b*c
};
g.prototype.MinV=function(b){
this.x=this.x<b.x?this.x:b.x;
this.y=this.y<b.y?this.y:b.y
};
g.prototype.MaxV=
function(b){
this.x=this.x>b.x?this.x:b.x;
this.y=this.y>b.y?this.y:b.y
};
g.prototype.Abs=function(){
0>this.x&&(this.x=-this.x);
0>this.y&&(this.y=-this.y)
};
g.prototype.Length=function(){
return Math.sqrt(this.x*this.x+this.y*this.y)
};
g.prototype.LengthSquared=function(){
return this.x*this.x+this.y*this.y
};
g.prototype.Normalize=function(){
var b=Math.sqrt(this.x*this.x+this.y*this.y);
if(b<Number.MIN_VALUE)return 0;
var c=1/b;
this.x*=c;
this.y*=c;
return b
};
g.prototype.IsValid=function(){
return d.IsValid(this.x)&&
d.IsValid(this.y)
};
q.b2Vec3=function(){

};
q.prototype.b2Vec3=function(b,c,d){
void 0===b&&(b=0);
void 0===c&&(c=0);
void 0===d&&(d=0);
this.x=b;
this.y=c;
this.z=d
};
q.prototype.SetZero=function(){
this.x=this.y=this.z=0
};
q.prototype.Set=function(b,c,d){
void 0===b&&(b=0);
void 0===c&&(c=0);
void 0===d&&(d=0);
this.x=b;
this.y=c;
this.z=d
};
q.prototype.SetV=function(b){
this.x=b.x;
this.y=b.y;
this.z=b.z
};
q.prototype.GetNegative=function(){
return new q(-this.x,-this.y,-this.z)
};
q.prototype.NegativeSelf=function(){
this.x=
-this.x;
this.y=-this.y;
this.z=-this.z
};
q.prototype.Copy=function(){
return new q(this.x,this.y,this.z)
};
q.prototype.Add=function(b){
this.x+=b.x;
this.y+=b.y;
this.z+=b.z
};
q.prototype.Subtract=function(b){
this.x-=b.x;
this.y-=b.y;
this.z-=b.z
};
q.prototype.Multiply=function(b){
void 0===b&&(b=0);
this.x*=b;
this.y*=b;
this.z*=b
}
})();

(function(){
var b=Box2D.Common.Math.b2Math,c=Box2D.Common.Math.b2Sweep,d=Box2D.Common.Math.b2Transform,e=Box2D.Common.Math.b2Vec2,f=Box2D.Common.b2Color,g=Box2D.Common.b2Settings,q=Box2D.Collision.b2AABB,n=Box2D.Collision.b2ContactPoint,j=Box2D.Collision.b2DynamicTreeBroadPhase,x=Box2D.Collision.b2RayCastInput,u=Box2D.Collision.b2RayCastOutput,y=Box2D.Collision.Shapes.b2CircleShape,z=Box2D.Collision.Shapes.b2EdgeShape,A=Box2D.Collision.Shapes.b2MassData,F=Box2D.Collision.Shapes.b2PolygonShape,G=Box2D.Collision.Shapes.b2Shape,
t=Box2D.Dynamics.b2Body,J=Box2D.Dynamics.b2BodyDef,C=Box2D.Dynamics.b2ContactFilter,O=Box2D.Dynamics.b2ContactImpulse,K=Box2D.Dynamics.b2ContactListener,P=Box2D.Dynamics.b2ContactManager,I=Box2D.Dynamics.b2DebugDraw,U=Box2D.Dynamics.b2DestructionListener,N=Box2D.Dynamics.b2FilterData,Q=Box2D.Dynamics.b2Fixture,X=Box2D.Dynamics.b2FixtureDef,R=Box2D.Dynamics.b2Island,p=Box2D.Dynamics.b2TimeStep,v=Box2D.Dynamics.b2World,E=Box2D.Dynamics.Contacts.b2Contact,B=Box2D.Dynamics.Contacts.b2ContactFactory,L=
Box2D.Dynamics.Contacts.b2ContactSolver,H=Box2D.Dynamics.Joints.b2Joint,S=Box2D.Dynamics.Joints.b2PulleyJoint;
t.b2Body=function(){
this.m_xf=new d;
this.m_sweep=new c;
this.m_linearVelocity=new e;
this.m_force=new e
};
t.prototype.connectEdges=function(c,d,e){
void 0===e&&(e=0);
var p=Math.atan2(d.GetDirectionVector().y,d.GetDirectionVector().x);
e=b.MulFV(Math.tan(0.5*(p-e)),d.GetDirectionVector());
e=b.SubtractVV(e,d.GetNormalVector());
e=b.MulFV(g.b2_toiSlop,e);
e=b.AddVV(e,d.GetVertex1());
var f=b.AddVV(c.GetDirectionVector(),
d.GetDirectionVector());
f.Normalize();
var j=0<b.Dot(c.GetDirectionVector(),d.GetNormalVector());
c.SetNextEdge(d,e,f,j);
d.SetPrevEdge(c,e,f,j);
return p
};
t.prototype.CreateFixture=function(b){
if(!0==this.m_world.IsLocked())return null;
var c=new Q;
c.Create(this,this.m_xf,b);
this.m_flags&t.e_activeFlag&&c.CreateProxy(this.m_world.m_contactManager.m_broadPhase,this.m_xf);
c.m_next=this.m_fixtureList;
this.m_fixtureList=c;
++this.m_fixtureCount;
c.m_body=this;
0<c.m_density&&this.ResetMassData();
this.m_world.m_flags|=
v.e_newFixture;
return c
};
t.prototype.CreateFixture2=function(b,c){
void 0===c&&(c=0);
var d=new X;
d.shape=b;
d.density=c;
return this.CreateFixture(d)
};
t.prototype.DestroyFixture=function(b){
if(!0!=this.m_world.IsLocked()){
for(var c=this.m_fixtureList,d=null;
null!=c;
){
if(c==b){
d?d.m_next=b.m_next:this.m_fixtureList=b.m_next;
break
}d=c;
c=c.m_next
}for(c=this.m_contactList;
c;
){
var d=c.contact,c=c.next,e=d.GetFixtureA(),p=d.GetFixtureB();
(b==e||b==p)&&this.m_world.m_contactManager.Destroy(d)
}this.m_flags&
t.e_activeFlag&&b.DestroyProxy(this.m_world.m_contactManager.m_broadPhase);
b.Destroy();
b.m_body=null;
b.m_next=null;
--this.m_fixtureCount;
this.ResetMassData()
}
};
t.prototype.SetPositionAndAngle=function(b,c){
void 0===c&&(c=0);
var d;
if(!0!=this.m_world.IsLocked()){
this.m_xf.R.Set(c);
this.m_xf.position.SetV(b);
d=this.m_xf.R;
var e=this.m_sweep.localCenter;
this.m_sweep.c.x=d.col1.x*e.x+d.col2.x*e.y;
this.m_sweep.c.y=d.col1.y*e.x+d.col2.y*e.y;
this.m_sweep.c.x+=this.m_xf.position.x;
this.m_sweep.c.y+=this.m_xf.position.y;

this.m_sweep.c0.SetV(this.m_sweep.c);
this.m_sweep.a0=this.m_sweep.a=c;
e=this.m_world.m_contactManager.m_broadPhase;
for(d=this.m_fixtureList;
d;
d=d.m_next)d.Synchronize(e,this.m_xf,this.m_xf);
this.m_world.m_contactManager.FindNewContacts()
}
};
t.prototype.SetTransform=function(b){
this.SetPositionAndAngle(b.position,b.GetAngle())
};
t.prototype.GetTransform=function(){
return this.m_xf
};
t.prototype.GetPosition=function(){
return this.m_xf.position
};
t.prototype.SetPosition=function(b){
this.SetPositionAndAngle(b,
this.GetAngle())
};
t.prototype.GetAngle=function(){
return this.m_sweep.a
};
t.prototype.SetAngle=function(b){
void 0===b&&(b=0);
this.SetPositionAndAngle(this.GetPosition(),b)
};
t.prototype.GetWorldCenter=function(){
return this.m_sweep.c
};
t.prototype.GetLocalCenter=function(){
return this.m_sweep.localCenter
};
t.prototype.SetLinearVelocity=function(b){
this.m_type!=t.b2_staticBody&&this.m_linearVelocity.SetV(b)
};
t.prototype.GetLinearVelocity=function(){
return this.m_linearVelocity
};
t.prototype.SetAngularVelocity=
function(b){
void 0===b&&(b=0);
this.m_type!=t.b2_staticBody&&(this.m_angularVelocity=b)
};
t.prototype.GetAngularVelocity=function(){
return this.m_angularVelocity
};
t.prototype.GetDefinition=function(){
var b=new J;
b.type=this.GetType();
b.allowSleep=(this.m_flags&t.e_allowSleepFlag)==t.e_allowSleepFlag;
b.angle=this.GetAngle();
b.angularDamping=this.m_angularDamping;
b.angularVelocity=this.m_angularVelocity;
b.fixedRotation=(this.m_flags&t.e_fixedRotationFlag)==t.e_fixedRotationFlag;
b.bullet=(this.m_flags&
t.e_bulletFlag)==t.e_bulletFlag;
b.awake=(this.m_flags&t.e_awakeFlag)==t.e_awakeFlag;
b.linearDamping=this.m_linearDamping;
b.linearVelocity.SetV(this.GetLinearVelocity());
b.position=this.GetPosition();
b.userData=this.GetUserData();
return b
};
t.prototype.ApplyForce=function(b,c){
this.m_type==t.b2_dynamicBody&&(!1==this.IsAwake()&&this.SetAwake(!0),this.m_force.x+=b.x,this.m_force.y+=b.y,this.m_torque+=(c.x-this.m_sweep.c.x)*b.y-(c.y-this.m_sweep.c.y)*b.x)
};
t.prototype.ApplyTorque=function(b){
void 0===
b&&(b=0);
this.m_type==t.b2_dynamicBody&&(!1==this.IsAwake()&&this.SetAwake(!0),this.m_torque+=b)
};
t.prototype.ApplyImpulse=function(b,c){
this.m_type==t.b2_dynamicBody&&(!1==this.IsAwake()&&this.SetAwake(!0),this.m_linearVelocity.x+=this.m_invMass*b.x,this.m_linearVelocity.y+=this.m_invMass*b.y,this.m_angularVelocity+=this.m_invI*((c.x-this.m_sweep.c.x)*b.y-(c.y-this.m_sweep.c.y)*b.x))
};
t.prototype.Split=function(c){
for(var d=this.GetLinearVelocity().Copy(),e=this.GetAngularVelocity(),p=this.GetWorldCenter(),
f=this.m_world.CreateBody(this.GetDefinition()),g,j=this.m_fixtureList;
j;
)if(c(j)){
var v=j.m_next;
g?g.m_next=v:this.m_fixtureList=v;
this.m_fixtureCount--;
j.m_next=f.m_fixtureList;
f.m_fixtureList=j;
f.m_fixtureCount++;
j.m_body=f;
j=v
}else g=j,j=j.m_next;
this.ResetMassData();
f.ResetMassData();
g=this.GetWorldCenter();
c=f.GetWorldCenter();
g=b.AddVV(d,b.CrossFV(e,b.SubtractVV(g,p)));
d=b.AddVV(d,b.CrossFV(e,b.SubtractVV(c,p)));
this.SetLinearVelocity(g);
f.SetLinearVelocity(d);
this.SetAngularVelocity(e);
f.SetAngularVelocity(e);

this.SynchronizeFixtures();
f.SynchronizeFixtures();
return f
};
t.prototype.Merge=function(b){
var c;
for(c=b.m_fixtureList;
c;
){
var d=c.m_next;
b.m_fixtureCount--;
c.m_next=this.m_fixtureList;
this.m_fixtureList=c;
this.m_fixtureCount++;
c.m_body=p;
c=d
}e.m_fixtureCount=0;
var e=this,p=b;
e.GetWorldCenter();
p.GetWorldCenter();
e.GetLinearVelocity().Copy();
p.GetLinearVelocity().Copy();
e.GetAngularVelocity();
p.GetAngularVelocity();
e.ResetMassData();
this.SynchronizeFixtures()
};
t.prototype.GetMass=function(){
return this.m_mass
};

t.prototype.GetInertia=function(){
return this.m_I
};
t.prototype.GetMassData=function(b){
b.mass=this.m_mass;
b.I=this.m_I;
b.center.SetV(this.m_sweep.localCenter)
};
t.prototype.SetMassData=function(c){
g.b2Assert(!1==this.m_world.IsLocked());
if(!0!=this.m_world.IsLocked()&&this.m_type==t.b2_dynamicBody){
this.m_invI=this.m_I=this.m_invMass=0;
this.m_mass=c.mass;
0>=this.m_mass&&(this.m_mass=1);
this.m_invMass=1/this.m_mass;
0<c.I&&0==(this.m_flags&t.e_fixedRotationFlag)&&(this.m_I=c.I-this.m_mass*(c.center.x*
c.center.x+c.center.y*c.center.y),this.m_invI=1/this.m_I);
var d=this.m_sweep.c.Copy();
this.m_sweep.localCenter.SetV(c.center);
this.m_sweep.c0.SetV(b.MulX(this.m_xf,this.m_sweep.localCenter));
this.m_sweep.c.SetV(this.m_sweep.c0);
this.m_linearVelocity.x+=this.m_angularVelocity*-(this.m_sweep.c.y-d.y);
this.m_linearVelocity.y+=this.m_angularVelocity*+(this.m_sweep.c.x-d.x)
}
};
t.prototype.ResetMassData=function(){
this.m_invI=this.m_I=this.m_invMass=this.m_mass=0;
this.m_sweep.localCenter.SetZero();
if(!(this.m_type==
t.b2_staticBody||this.m_type==t.b2_kinematicBody)){
for(var c=e.Make(0,0),d=this.m_fixtureList;
d;
d=d.m_next)if(0!=d.m_density){
var p=d.GetMassData();
this.m_mass+=p.mass;
c.x+=p.center.x*p.mass;
c.y+=p.center.y*p.mass;
this.m_I+=p.I
}0<this.m_mass?(this.m_invMass=1/this.m_mass,c.x*=this.m_invMass,c.y*=this.m_invMass):this.m_invMass=this.m_mass=1;
0<this.m_I&&0==(this.m_flags&t.e_fixedRotationFlag)?(this.m_I-=this.m_mass*(c.x*c.x+c.y*c.y),this.m_I*=this.m_inertiaScale,g.b2Assert(0<this.m_I),this.m_invI=1/
this.m_I):this.m_invI=this.m_I=0;
d=this.m_sweep.c.Copy();
this.m_sweep.localCenter.SetV(c);
this.m_sweep.c0.SetV(b.MulX(this.m_xf,this.m_sweep.localCenter));
this.m_sweep.c.SetV(this.m_sweep.c0);
this.m_linearVelocity.x+=this.m_angularVelocity*-(this.m_sweep.c.y-d.y);
this.m_linearVelocity.y+=this.m_angularVelocity*+(this.m_sweep.c.x-d.x)
}
};
t.prototype.GetWorldPoint=function(b){
var c=this.m_xf.R;
b=new e(c.col1.x*b.x+c.col2.x*b.y,c.col1.y*b.x+c.col2.y*b.y);
b.x+=this.m_xf.position.x;
b.y+=this.m_xf.position.y;

return b
};
t.prototype.GetWorldVector=function(c){
return b.MulMV(this.m_xf.R,c)
};
t.prototype.GetLocalPoint=function(c){
return b.MulXT(this.m_xf,c)
};
t.prototype.GetLocalVector=function(c){
return b.MulTMV(this.m_xf.R,c)
};
t.prototype.GetLinearVelocityFromWorldPoint=function(b){
return new e(this.m_linearVelocity.x-this.m_angularVelocity*(b.y-this.m_sweep.c.y),this.m_linearVelocity.y+this.m_angularVelocity*(b.x-this.m_sweep.c.x))
};
t.prototype.GetLinearVelocityFromLocalPoint=function(b){
var c=this.m_xf.R;

b=new e(c.col1.x*b.x+c.col2.x*b.y,c.col1.y*b.x+c.col2.y*b.y);
b.x+=this.m_xf.position.x;
b.y+=this.m_xf.position.y;
return new e(this.m_linearVelocity.x-this.m_angularVelocity*(b.y-this.m_sweep.c.y),this.m_linearVelocity.y+this.m_angularVelocity*(b.x-this.m_sweep.c.x))
};
t.prototype.GetLinearDamping=function(){
return this.m_linearDamping
};
t.prototype.SetLinearDamping=function(b){
void 0===b&&(b=0);
this.m_linearDamping=b
};
t.prototype.GetAngularDamping=function(){
return this.m_angularDamping
};
t.prototype.SetAngularDamping=
function(b){
void 0===b&&(b=0);
this.m_angularDamping=b
};
t.prototype.SetType=function(b){
void 0===b&&(b=0);
if(this.m_type!=b){
this.m_type=b;
this.ResetMassData();
this.m_type==t.b2_staticBody&&(this.m_linearVelocity.SetZero(),this.m_angularVelocity=0);
this.SetAwake(!0);
this.m_force.SetZero();
this.m_torque=0;
for(b=this.m_contactList;
b;
b=b.next)b.contact.FlagForFiltering()
}
};
t.prototype.GetType=function(){
return this.m_type
};
t.prototype.SetBullet=function(b){
this.m_flags=b?this.m_flags|t.e_bulletFlag:this.m_flags&
~t.e_bulletFlag
};
t.prototype.IsBullet=function(){
return(this.m_flags&t.e_bulletFlag)==t.e_bulletFlag
};
t.prototype.SetSleepingAllowed=function(b){
b?this.m_flags|=t.e_allowSleepFlag:(this.m_flags&=~t.e_allowSleepFlag,this.SetAwake(!0))
};
t.prototype.SetAwake=function(b){
b?(this.m_flags|=t.e_awakeFlag,this.m_sleepTime=0):(this.m_flags&=~t.e_awakeFlag,this.m_sleepTime=0,this.m_linearVelocity.SetZero(),this.m_angularVelocity=0,this.m_force.SetZero(),this.m_torque=0)
};
t.prototype.IsAwake=function(){
return(this.m_flags&
t.e_awakeFlag)==t.e_awakeFlag
};
t.prototype.SetFixedRotation=function(b){
this.m_flags=b?this.m_flags|t.e_fixedRotationFlag:this.m_flags&~t.e_fixedRotationFlag;
this.ResetMassData()
};
t.prototype.IsFixedRotation=function(){
return(this.m_flags&t.e_fixedRotationFlag)==t.e_fixedRotationFlag
};
t.prototype.SetActive=function(b){
if(b!=this.IsActive()){
var c;
if(b){
this.m_flags|=t.e_activeFlag;
b=this.m_world.m_contactManager.m_broadPhase;
for(c=this.m_fixtureList;
c;
c=c.m_next)c.CreateProxy(b,this.m_xf)
}else{
this.m_flags&=
~t.e_activeFlag;
b=this.m_world.m_contactManager.m_broadPhase;
for(c=this.m_fixtureList;
c;
c=c.m_next)c.DestroyProxy(b);
for(b=this.m_contactList;
b;
)c=b,b=b.next,this.m_world.m_contactManager.Destroy(c.contact);
this.m_contactList=null
}
}
};
t.prototype.IsActive=function(){
return(this.m_flags&t.e_activeFlag)==t.e_activeFlag
};
t.prototype.IsSleepingAllowed=function(){
return(this.m_flags&t.e_allowSleepFlag)==t.e_allowSleepFlag
};
t.prototype.GetFixtureList=function(){
return this.m_fixtureList
};
t.prototype.GetJointList=
function(){
return this.m_jointList
};
t.prototype.GetControllerList=function(){
return this.m_controllerList
};
t.prototype.GetContactList=function(){
return this.m_contactList
};
t.prototype.GetNext=function(){
return this.m_next
};
t.prototype.GetUserData=function(){
return this.m_userData
};
t.prototype.SetUserData=function(b){
this.m_userData=b
};
t.prototype.GetWorld=function(){
return this.m_world
};
t.prototype.b2Body=function(b,c){
this.m_flags=0;
b.bullet&&(this.m_flags|=t.e_bulletFlag);
b.fixedRotation&&(this.m_flags|=
t.e_fixedRotationFlag);
b.allowSleep&&(this.m_flags|=t.e_allowSleepFlag);
b.awake&&(this.m_flags|=t.e_awakeFlag);
b.active&&(this.m_flags|=t.e_activeFlag);
this.m_world=c;
this.m_xf.position.SetV(b.position);
this.m_xf.R.Set(b.angle);
this.m_sweep.localCenter.SetZero();
this.m_sweep.t0=1;
this.m_sweep.a0=this.m_sweep.a=b.angle;
var d=this.m_xf.R,e=this.m_sweep.localCenter;
this.m_sweep.c.x=d.col1.x*e.x+d.col2.x*e.y;
this.m_sweep.c.y=d.col1.y*e.x+d.col2.y*e.y;
this.m_sweep.c.x+=this.m_xf.position.x;
this.m_sweep.c.y+=
this.m_xf.position.y;
this.m_sweep.c0.SetV(this.m_sweep.c);
this.m_contactList=this.m_controllerList=this.m_jointList=null;
this.m_controllerCount=0;
this.m_next=this.m_prev=null;
this.m_linearVelocity.SetV(b.linearVelocity);
this.m_angularVelocity=b.angularVelocity;
this.m_linearDamping=b.linearDamping;
this.m_angularDamping=b.angularDamping;
this.m_force.Set(0,0);
this.m_sleepTime=this.m_torque=0;
this.m_type=b.type;
this.m_invMass=this.m_type==t.b2_dynamicBody?this.m_mass=1:this.m_mass=0;
this.m_invI=this.m_I=
0;
this.m_inertiaScale=b.inertiaScale;
this.m_userData=b.userData;
this.m_fixtureList=null;
this.m_fixtureCount=0
};
t.prototype.SynchronizeFixtures=function(){
var b=t.s_xf1;
b.R.Set(this.m_sweep.a0);
var c=b.R,d=this.m_sweep.localCenter;
b.position.x=this.m_sweep.c0.x-(c.col1.x*d.x+c.col2.x*d.y);
b.position.y=this.m_sweep.c0.y-(c.col1.y*d.x+c.col2.y*d.y);
d=this.m_world.m_contactManager.m_broadPhase;
for(c=this.m_fixtureList;
c;
c=c.m_next)c.Synchronize(d,b,this.m_xf)
};
t.prototype.SynchronizeTransform=function(){
this.m_xf.R.Set(this.m_sweep.a);

var b=this.m_xf.R,c=this.m_sweep.localCenter;
this.m_xf.position.x=this.m_sweep.c.x-(b.col1.x*c.x+b.col2.x*c.y);
this.m_xf.position.y=this.m_sweep.c.y-(b.col1.y*c.x+b.col2.y*c.y)
};
t.prototype.ShouldCollide=function(b){
if(this.m_type!=t.b2_dynamicBody&&b.m_type!=t.b2_dynamicBody)return!1;
for(var c=this.m_jointList;
c;
c=c.next)if(c.other==b&&!1==c.joint.m_collideConnected)return!1;
return!0
};
t.prototype.Advance=function(b){
void 0===b&&(b=0);
this.m_sweep.Advance(b);
this.m_sweep.c.SetV(this.m_sweep.c0);
this.m_sweep.a=
this.m_sweep.a0;
this.SynchronizeTransform()
};
Box2D.postDefs.push(function(){
Box2D.Dynamics.b2Body.s_xf1=new d;
Box2D.Dynamics.b2Body.e_islandFlag=1;
Box2D.Dynamics.b2Body.e_awakeFlag=2;
Box2D.Dynamics.b2Body.e_allowSleepFlag=4;
Box2D.Dynamics.b2Body.e_bulletFlag=8;
Box2D.Dynamics.b2Body.e_fixedRotationFlag=16;
Box2D.Dynamics.b2Body.e_activeFlag=32;
Box2D.Dynamics.b2Body.b2_staticBody=0;
Box2D.Dynamics.b2Body.b2_kinematicBody=1;
Box2D.Dynamics.b2Body.b2_dynamicBody=2
});
J.b2BodyDef=function(){
this.position=
new e;
this.linearVelocity=new e
};
J.prototype.b2BodyDef=function(){
this.userData=null;
this.position.Set(0,0);
this.angle=0;
this.linearVelocity.Set(0,0);
this.angularDamping=this.linearDamping=this.angularVelocity=0;
this.awake=this.allowSleep=!0;
this.bullet=this.fixedRotation=!1;
this.type=t.b2_staticBody;
this.active=!0;
this.inertiaScale=1
};
C.b2ContactFilter=function(){

};
C.prototype.ShouldCollide=function(b,c){
var d=b.GetFilterData(),e=c.GetFilterData();
return d.groupIndex==e.groupIndex&&0!=d.groupIndex?
0<d.groupIndex:0!=(d.maskBits&e.categoryBits)&&0!=(d.categoryBits&e.maskBits)
};
C.prototype.RayCollide=function(b,c){
return!b?!0:this.ShouldCollide(b instanceof Q?b:null,c)
};
Box2D.postDefs.push(function(){
Box2D.Dynamics.b2ContactFilter.b2_defaultFilter=new C
});
O.b2ContactImpulse=function(){
this.normalImpulses=new Vector_a2j_Number(g.b2_maxManifoldPoints);
this.tangentImpulses=new Vector_a2j_Number(g.b2_maxManifoldPoints)
};
K.b2ContactListener=function(){

};
K.prototype.BeginContact=function(){

};
K.prototype.EndContact=
function(){

};
K.prototype.PreSolve=function(){

};
K.prototype.PostSolve=function(){

};
Box2D.postDefs.push(function(){
Box2D.Dynamics.b2ContactListener.b2_defaultListener=new K
});
P.b2ContactManager=function(){

};
P.prototype.b2ContactManager=function(){
this.m_world=null;
this.m_contactCount=0;
this.m_contactFilter=C.b2_defaultFilter;
this.m_contactListener=K.b2_defaultListener;
this.m_contactFactory=new B(this.m_allocator);
this.m_broadPhase=new j
};
P.prototype.AddPair=function(b,c){
var d=b instanceof Q?b:null,
e=c instanceof Q?c:null,p=d.GetBody(),f=e.GetBody();
if(p!=f){
for(var g=f.GetContactList();
g;
){
if(g.other==p){
var j=g.contact.GetFixtureA(),v=g.contact.GetFixtureB();
if(j==d&&v==e||j==e&&v==d)return
}g=g.next
}!1!=f.ShouldCollide(p)&&!1!=this.m_contactFilter.ShouldCollide(d,e)&&(g=this.m_contactFactory.Create(d,e),d=g.GetFixtureA(),e=g.GetFixtureB(),p=d.m_body,f=e.m_body,g.m_prev=null,g.m_next=this.m_world.m_contactList,null!=this.m_world.m_contactList&&(this.m_world.m_contactList.m_prev=g),this.m_world.m_contactList=
g,g.m_nodeA.contact=g,g.m_nodeA.other=f,g.m_nodeA.prev=null,g.m_nodeA.next=p.m_contactList,null!=p.m_contactList&&(p.m_contactList.prev=g.m_nodeA),p.m_contactList=g.m_nodeA,g.m_nodeB.contact=g,g.m_nodeB.other=p,g.m_nodeB.prev=null,g.m_nodeB.next=f.m_contactList,null!=f.m_contactList&&(f.m_contactList.prev=g.m_nodeB),f.m_contactList=g.m_nodeB,++this.m_world.m_contactCount)
}
};
P.prototype.FindNewContacts=function(){
this.m_broadPhase.UpdatePairs(Box2D.generateCallback(this,this.AddPair))
};
P.prototype.Destroy=
function(b){
var c=b.GetFixtureA(),d=b.GetFixtureB(),c=c.GetBody(),d=d.GetBody();
b.IsTouching()&&this.m_contactListener.EndContact(b);
b.m_prev&&(b.m_prev.m_next=b.m_next);
b.m_next&&(b.m_next.m_prev=b.m_prev);
b==this.m_world.m_contactList&&(this.m_world.m_contactList=b.m_next);
b.m_nodeA.prev&&(b.m_nodeA.prev.next=b.m_nodeA.next);
b.m_nodeA.next&&(b.m_nodeA.next.prev=b.m_nodeA.prev);
b.m_nodeA==c.m_contactList&&(c.m_contactList=b.m_nodeA.next);
b.m_nodeB.prev&&(b.m_nodeB.prev.next=b.m_nodeB.next);
b.m_nodeB.next&&
(b.m_nodeB.next.prev=b.m_nodeB.prev);
b.m_nodeB==d.m_contactList&&(d.m_contactList=b.m_nodeB.next);
this.m_contactFactory.Destroy(b);
--this.m_contactCount
};
P.prototype.Collide=function(){
for(var b=this.m_world.m_contactList;
b;
){
var c=b.GetFixtureA(),d=b.GetFixtureB(),e=c.GetBody(),p=d.GetBody();
if(!1==e.IsAwake()&&!1==p.IsAwake())b=b.GetNext();
else{
if(b.m_flags&E.e_filterFlag){
if(!1==p.ShouldCollide(e)){
c=b;
b=c.GetNext();
this.Destroy(c);
continue
}if(!1==this.m_contactFilter.ShouldCollide(c,d)){
c=b;
b=
c.GetNext();
this.Destroy(c);
continue
}b.m_flags&=~E.e_filterFlag
}!1==this.m_broadPhase.TestOverlap(c.m_proxy,d.m_proxy)?(c=b,b=c.GetNext(),this.Destroy(c)):(b.Update(this.m_contactListener),b=b.GetNext())
}
}
};
Box2D.postDefs.push(function(){
Box2D.Dynamics.b2ContactManager.s_evalCP=new n
});
I.b2DebugDraw=function(){

};
I.prototype.b2DebugDraw=function(){

};
I.prototype.SetFlags=function(){

};
I.prototype.GetFlags=function(){

};
I.prototype.AppendFlags=function(){

};
I.prototype.ClearFlags=function(){

};
I.prototype.SetSprite=
function(){

};
I.prototype.GetSprite=function(){

};
I.prototype.SetDrawScale=function(){

};
I.prototype.GetDrawScale=function(){

};
I.prototype.SetLineThickness=function(){

};
I.prototype.GetLineThickness=function(){

};
I.prototype.SetAlpha=function(){

};
I.prototype.GetAlpha=function(){

};
I.prototype.SetFillAlpha=function(){

};
I.prototype.GetFillAlpha=function(){

};
I.prototype.SetXFormScale=function(){

};
I.prototype.GetXFormScale=function(){

};
I.prototype.DrawPolygon=function(){

};
I.prototype.DrawSolidPolygon=function(){

};

I.prototype.DrawCircle=function(){

};
I.prototype.DrawSolidCircle=function(){

};
I.prototype.DrawSegment=function(){

};
I.prototype.DrawTransform=function(){

};
Box2D.postDefs.push(function(){
Box2D.Dynamics.b2DebugDraw.e_shapeBit=1;
Box2D.Dynamics.b2DebugDraw.e_jointBit=2;
Box2D.Dynamics.b2DebugDraw.e_aabbBit=4;
Box2D.Dynamics.b2DebugDraw.e_pairBit=8;
Box2D.Dynamics.b2DebugDraw.e_centerOfMassBit=16;
Box2D.Dynamics.b2DebugDraw.e_controllerBit=32
});
U.b2DestructionListener=function(){

};
U.prototype.SayGoodbyeJoint=
function(){

};
U.prototype.SayGoodbyeFixture=function(){

};
N.b2FilterData=function(){
this.categoryBits=1;
this.maskBits=65535;
this.groupIndex=0
};
N.prototype.Copy=function(){
var b=new N;
b.categoryBits=this.categoryBits;
b.maskBits=this.maskBits;
b.groupIndex=this.groupIndex;
return b
};
Q.b2Fixture=function(){
this.m_filter=new N
};
Q.prototype.GetType=function(){
return this.m_shape.GetType()
};
Q.prototype.GetShape=function(){
return this.m_shape
};
Q.prototype.SetSensor=function(b){
if(this.m_isSensor!=b&&(this.m_isSensor=
b,null!=this.m_body))for(b=this.m_body.GetContactList();
b;
){
var c=b.contact,d=c.GetFixtureA(),e=c.GetFixtureB();
if(d==this||e==this)c.SetSensor(d.IsSensor()||e.IsSensor());
b=b.next
}
};
Q.prototype.IsSensor=function(){
return this.m_isSensor
};
Q.prototype.SetFilterData=function(b){
this.m_filter=b.Copy();
if(!this.m_body)for(b=this.m_body.GetContactList();
b;
){
var c=b.contact,d=c.GetFixtureA(),e=c.GetFixtureB();
(d==this||e==this)&&c.FlagForFiltering();
b=b.next
}
};
Q.prototype.GetFilterData=function(){
return this.m_filter.Copy()
};

Q.prototype.GetBody=function(){
return this.m_body
};
Q.prototype.GetNext=function(){
return this.m_next
};
Q.prototype.GetUserData=function(){
return this.m_userData
};
Q.prototype.SetUserData=function(b){
this.m_userData=b
};
Q.prototype.TestPoint=function(b){
return this.m_shape.TestPoint(this.m_body.GetTransform(),b)
};
Q.prototype.RayCast=function(b,c){
return this.m_shape.RayCast(b,c,this.m_body.GetTransform())
};
Q.prototype.GetMassData=function(b){
void 0===b&&(b=null);
null==b&&(b=new A);
this.m_shape.ComputeMass(b,
this.m_density);
return b
};
Q.prototype.SetDensity=function(b){
void 0===b&&(b=0);
this.m_density=b
};
Q.prototype.GetDensity=function(){
return this.m_density
};
Q.prototype.GetFriction=function(){
return this.m_friction
};
Q.prototype.SetFriction=function(b){
void 0===b&&(b=0);
this.m_friction=b
};
Q.prototype.GetRestitution=function(){
return this.m_restitution
};
Q.prototype.SetRestitution=function(b){
void 0===b&&(b=0);
this.m_restitution=b
};
Q.prototype.GetAABB=function(){
return this.m_aabb
};
Q.prototype.b2Fixture=
function(){
this.m_aabb=new q;
this.m_shape=this.m_next=this.m_body=this.m_userData=null;
this.m_restitution=this.m_friction=this.m_density=0
};
Q.prototype.Create=function(b,c,d){
this.m_userData=d.userData;
this.m_friction=d.friction;
this.m_restitution=d.restitution;
this.m_body=b;
this.m_next=null;
this.m_filter=d.filter.Copy();
this.m_isSensor=d.isSensor;
this.m_shape=d.shape.Copy();
this.m_density=d.density
};
Q.prototype.Destroy=function(){
this.m_shape=null
};
Q.prototype.CreateProxy=function(b,c){
this.m_shape.ComputeAABB(this.m_aabb,
c);
this.m_proxy=b.CreateProxy(this.m_aabb,this)
};
Q.prototype.DestroyProxy=function(b){
null!=this.m_proxy&&(b.DestroyProxy(this.m_proxy),this.m_proxy=null)
};
Q.prototype.Synchronize=function(c,d,e){
if(this.m_proxy){
var p=new q,f=new q;
this.m_shape.ComputeAABB(p,d);
this.m_shape.ComputeAABB(f,e);
this.m_aabb.Combine(p,f);
d=b.SubtractVV(e.position,d.position);
c.MoveProxy(this.m_proxy,this.m_aabb,d)
}
};
X.b2FixtureDef=function(){
this.filter=new N
};
X.prototype.b2FixtureDef=function(){
this.userData=this.shape=
null;
this.friction=0.2;
this.density=this.restitution=0;
this.filter.categoryBits=1;
this.filter.maskBits=65535;
this.filter.groupIndex=0;
this.isSensor=!1
};
R.b2Island=function(){

};
R.prototype.b2Island=function(){
this.m_bodies=new Vector;
this.m_contacts=new Vector;
this.m_joints=new Vector
};
R.prototype.Initialize=function(b,c,d,e,p,f){
void 0===b&&(b=0);
void 0===c&&(c=0);
void 0===d&&(d=0);
var g=0;
this.m_bodyCapacity=b;
this.m_contactCapacity=c;
this.m_jointCapacity=d;
this.m_jointCount=this.m_contactCount=
this.m_bodyCount=0;
this.m_allocator=e;
this.m_listener=p;
this.m_contactSolver=f;
for(g=this.m_bodies.length;
g<b;
g++)this.m_bodies[g]=null;
for(g=this.m_contacts.length;
g<c;
g++)this.m_contacts[g]=null;
for(g=this.m_joints.length;
g<d;
g++)this.m_joints[g]=null
};
R.prototype.Clear=function(){
this.m_jointCount=this.m_contactCount=this.m_bodyCount=0
};
R.prototype.Solve=function(c,d,e){
for(var p=0,f=0,j,p=0;
p<this.m_bodyCount;
++p)f=this.m_bodies[p],f.GetType()==t.b2_dynamicBody&&(f.m_linearVelocity.x+=c.dt*(d.x+
f.m_invMass*f.m_force.x),f.m_linearVelocity.y+=c.dt*(d.y+f.m_invMass*f.m_force.y),f.m_angularVelocity+=c.dt*f.m_invI*f.m_torque,f.m_linearVelocity.Multiply(b.Clamp(1-c.dt*f.m_linearDamping,0,1)),f.m_angularVelocity*=b.Clamp(1-c.dt*f.m_angularDamping,0,1));
this.m_contactSolver.Initialize(c,this.m_contacts,this.m_contactCount,this.m_allocator);
d=this.m_contactSolver;
d.InitVelocityConstraints(c);
for(p=0;
p<this.m_jointCount;
++p)j=this.m_joints[p],j.InitVelocityConstraints(c);
for(p=0;
p<c.velocityIterations;
++p){
for(f=
0;
f<this.m_jointCount;
++f)j=this.m_joints[f],j.SolveVelocityConstraints(c);
d.SolveVelocityConstraints()
}for(p=0;
p<this.m_jointCount;
++p)j=this.m_joints[p],j.FinalizeVelocityConstraints();
d.FinalizeVelocityConstraints();
for(p=0;
p<this.m_bodyCount;
++p)if(f=this.m_bodies[p],f.GetType()!=t.b2_staticBody){
var v=c.dt*f.m_linearVelocity.x,B=c.dt*f.m_linearVelocity.y;
v*v+B*B>g.b2_maxTranslationSquared&&(f.m_linearVelocity.Normalize(),f.m_linearVelocity.x*=g.b2_maxTranslation*c.inv_dt,f.m_linearVelocity.y*=
g.b2_maxTranslation*c.inv_dt);
v=c.dt*f.m_angularVelocity;
v*v>g.b2_maxRotationSquared&&(f.m_angularVelocity=0>f.m_angularVelocity?-g.b2_maxRotation*c.inv_dt:g.b2_maxRotation*c.inv_dt);
f.m_sweep.c0.SetV(f.m_sweep.c);
f.m_sweep.a0=f.m_sweep.a;
f.m_sweep.c.x+=c.dt*f.m_linearVelocity.x;
f.m_sweep.c.y+=c.dt*f.m_linearVelocity.y;
f.m_sweep.a+=c.dt*f.m_angularVelocity;
f.SynchronizeTransform()
}for(p=0;
p<c.positionIterations;
++p){
v=d.SolvePositionConstraints(g.b2_contactBaumgarte);
B=!0;
for(f=0;
f<this.m_jointCount;
++f)j=
this.m_joints[f],j=j.SolvePositionConstraints(g.b2_contactBaumgarte),B=B&&j;
if(v&&B)break
}this.Report(d.m_constraints);
if(e){
e=Number.MAX_VALUE;
d=g.b2_linearSleepTolerance*g.b2_linearSleepTolerance;
v=g.b2_angularSleepTolerance*g.b2_angularSleepTolerance;
for(p=0;
p<this.m_bodyCount;
++p)f=this.m_bodies[p],f.GetType()!=t.b2_staticBody&&(0==(f.m_flags&t.e_allowSleepFlag)&&(e=f.m_sleepTime=0),0==(f.m_flags&t.e_allowSleepFlag)||f.m_angularVelocity*f.m_angularVelocity>v||b.Dot(f.m_linearVelocity,f.m_linearVelocity)>
d?e=f.m_sleepTime=0:(f.m_sleepTime+=c.dt,e=b.Min(e,f.m_sleepTime)));
if(e>=g.b2_timeToSleep)for(p=0;
p<this.m_bodyCount;
++p)f=this.m_bodies[p],f.SetAwake(!1)
}
};
R.prototype.SolveTOI=function(b){
var c=0,d=0;
this.m_contactSolver.Initialize(b,this.m_contacts,this.m_contactCount,this.m_allocator);
for(var e=this.m_contactSolver,c=0;
c<this.m_jointCount;
++c)this.m_joints[c].InitVelocityConstraints(b);
for(c=0;
c<b.velocityIterations;
++c){
e.SolveVelocityConstraints();
for(d=0;
d<this.m_jointCount;
++d)this.m_joints[d].SolveVelocityConstraints(b)
}for(c=
0;
c<this.m_bodyCount;
++c)if(d=this.m_bodies[c],d.GetType()!=t.b2_staticBody){
var f=b.dt*d.m_linearVelocity.x,p=b.dt*d.m_linearVelocity.y;
f*f+p*p>g.b2_maxTranslationSquared&&(d.m_linearVelocity.Normalize(),d.m_linearVelocity.x*=g.b2_maxTranslation*b.inv_dt,d.m_linearVelocity.y*=g.b2_maxTranslation*b.inv_dt);
f=b.dt*d.m_angularVelocity;
f*f>g.b2_maxRotationSquared&&(d.m_angularVelocity=0>d.m_angularVelocity?-g.b2_maxRotation*b.inv_dt:g.b2_maxRotation*b.inv_dt);
d.m_sweep.c0.SetV(d.m_sweep.c);
d.m_sweep.a0=
d.m_sweep.a;
d.m_sweep.c.x+=b.dt*d.m_linearVelocity.x;
d.m_sweep.c.y+=b.dt*d.m_linearVelocity.y;
d.m_sweep.a+=b.dt*d.m_angularVelocity;
d.SynchronizeTransform()
}for(c=0;
c<b.positionIterations;
++c){
f=e.SolvePositionConstraints(0.75);
p=!0;
for(d=0;
d<this.m_jointCount;
++d)var j=this.m_joints[d].SolvePositionConstraints(g.b2_contactBaumgarte),p=p&&j;
if(f&&p)break
}this.Report(e.m_constraints)
};
R.prototype.Report=function(b){
if(null!=this.m_listener)for(var c=0;
c<this.m_contactCount;
++c){
for(var d=this.m_contacts[c],
e=b[c],f=0;
f<e.pointCount;
++f)R.s_impulse.normalImpulses[f]=e.points[f].normalImpulse,R.s_impulse.tangentImpulses[f]=e.points[f].tangentImpulse;
this.m_listener.PostSolve(d,R.s_impulse)
}
};
R.prototype.AddBody=function(b){
b.m_islandIndex=this.m_bodyCount;
this.m_bodies[this.m_bodyCount++]=b
};
R.prototype.AddContact=function(b){
this.m_contacts[this.m_contactCount++]=b
};
R.prototype.AddJoint=function(b){
this.m_joints[this.m_jointCount++]=b
};
Box2D.postDefs.push(function(){
Box2D.Dynamics.b2Island.s_impulse=
new O
});
p.b2TimeStep=function(){

};
p.prototype.Set=function(b){
this.dt=b.dt;
this.inv_dt=b.inv_dt;
this.positionIterations=b.positionIterations;
this.velocityIterations=b.velocityIterations;
this.warmStarting=b.warmStarting
};
v.b2World=function(){
this.s_stack=new Vector;
this.m_contactManager=new P;
this.m_contactSolver=new L;
this.m_island=new R
};
v.prototype.b2World=function(b,c){
this.m_controllerList=this.m_jointList=this.m_contactList=this.m_bodyList=this.m_debugDraw=this.m_destructionListener=null;
this.m_controllerCount=
this.m_jointCount=this.m_contactCount=this.m_bodyCount=0;
v.m_warmStarting=!0;
v.m_continuousPhysics=!0;
this.m_allowSleep=c;
this.m_gravity=b;
this.m_inv_dt0=0;
this.m_contactManager.m_world=this;
this.m_groundBody=this.CreateBody(new J)
};
v.prototype.SetDestructionListener=function(b){
this.m_destructionListener=b
};
v.prototype.SetContactFilter=function(b){
this.m_contactManager.m_contactFilter=b
};
v.prototype.SetContactListener=function(b){
this.m_contactManager.m_contactListener=b
};
v.prototype.SetDebugDraw=
function(b){
this.m_debugDraw=b
};
v.prototype.SetBroadPhase=function(b){
var c=this.m_contactManager.m_broadPhase;
this.m_contactManager.m_broadPhase=b;
for(var d=this.m_bodyList;
d;
d=d.m_next)for(var e=d.m_fixtureList;
e;
e=e.m_next)e.m_proxy=b.CreateProxy(c.GetFatAABB(e.m_proxy),e)
};
v.prototype.Validate=function(){
this.m_contactManager.m_broadPhase.Validate()
};
v.prototype.GetProxyCount=function(){
return this.m_contactManager.m_broadPhase.GetProxyCount()
};
v.prototype.CreateBody=function(b){
if(!0==this.IsLocked())return null;

b=new t(b,this);
b.m_prev=null;
if(b.m_next=this.m_bodyList)this.m_bodyList.m_prev=b;
this.m_bodyList=b;
++this.m_bodyCount;
return b
};
v.prototype.DestroyBody=function(b){
if(!0!=this.IsLocked()){
for(var c=b.m_jointList;
c;
){
var d=c,c=c.next;
this.m_destructionListener&&this.m_destructionListener.SayGoodbyeJoint(d.joint);
this.DestroyJoint(d.joint)
}for(c=b.m_controllerList;
c;
)d=c,c=c.nextController,d.controller.RemoveBody(b);
for(c=b.m_contactList;
c;
)d=c,c=c.next,this.m_contactManager.Destroy(d.contact);
b.m_contactList=
null;
for(c=b.m_fixtureList;
c;
)d=c,c=c.m_next,this.m_destructionListener&&this.m_destructionListener.SayGoodbyeFixture(d),d.DestroyProxy(this.m_contactManager.m_broadPhase),d.Destroy();
b.m_fixtureList=null;
b.m_fixtureCount=0;
b.m_prev&&(b.m_prev.m_next=b.m_next);
b.m_next&&(b.m_next.m_prev=b.m_prev);
b==this.m_bodyList&&(this.m_bodyList=b.m_next);
--this.m_bodyCount
}
};
v.prototype.CreateJoint=function(b){
var c=H.Create(b,null);
c.m_prev=null;
if(c.m_next=this.m_jointList)this.m_jointList.m_prev=c;
this.m_jointList=
c;
++this.m_jointCount;
c.m_edgeA.joint=c;
c.m_edgeA.other=c.m_bodyB;
c.m_edgeA.prev=null;
if(c.m_edgeA.next=c.m_bodyA.m_jointList)c.m_bodyA.m_jointList.prev=c.m_edgeA;
c.m_bodyA.m_jointList=c.m_edgeA;
c.m_edgeB.joint=c;
c.m_edgeB.other=c.m_bodyA;
c.m_edgeB.prev=null;
if(c.m_edgeB.next=c.m_bodyB.m_jointList)c.m_bodyB.m_jointList.prev=c.m_edgeB;
c.m_bodyB.m_jointList=c.m_edgeB;
var d=b.bodyA,e=b.bodyB;
if(!1==b.collideConnected)for(b=e.GetContactList();
b;
)b.other==d&&b.contact.FlagForFiltering(),b=b.next;
return c
};

v.prototype.DestroyJoint=function(b){
var c=b.m_collideConnected;
b.m_prev&&(b.m_prev.m_next=b.m_next);
b.m_next&&(b.m_next.m_prev=b.m_prev);
b==this.m_jointList&&(this.m_jointList=b.m_next);
var d=b.m_bodyA,e=b.m_bodyB;
d.SetAwake(!0);
e.SetAwake(!0);
b.m_edgeA.prev&&(b.m_edgeA.prev.next=b.m_edgeA.next);
b.m_edgeA.next&&(b.m_edgeA.next.prev=b.m_edgeA.prev);
b.m_edgeA==d.m_jointList&&(d.m_jointList=b.m_edgeA.next);
b.m_edgeA.prev=null;
b.m_edgeA.next=null;
b.m_edgeB.prev&&(b.m_edgeB.prev.next=b.m_edgeB.next);

b.m_edgeB.next&&(b.m_edgeB.next.prev=b.m_edgeB.prev);
b.m_edgeB==e.m_jointList&&(e.m_jointList=b.m_edgeB.next);
b.m_edgeB.prev=null;
b.m_edgeB.next=null;
H.Destroy(b,null);
--this.m_jointCount;
if(!1==c)for(b=e.GetContactList();
b;
)b.other==d&&b.contact.FlagForFiltering(),b=b.next
};
v.prototype.AddController=function(b){
b.m_next=this.m_controllerList;
b.m_prev=null;
this.m_controllerList=b;
b.m_world=this;
this.m_controllerCount++;
return b
};
v.prototype.RemoveController=function(b){
b.m_prev&&(b.m_prev.m_next=
b.m_next);
b.m_next&&(b.m_next.m_prev=b.m_prev);
this.m_controllerList==b&&(this.m_controllerList=b.m_next);
this.m_controllerCount--
};
v.prototype.CreateController=function(b){
if(b.m_world!=this)throw Error("Controller can only be a member of one world");
b.m_next=this.m_controllerList;
b.m_prev=null;
this.m_controllerList&&(this.m_controllerList.m_prev=b);
this.m_controllerList=b;
++this.m_controllerCount;
b.m_world=this;
return b
};
v.prototype.DestroyController=function(b){
b.Clear();
b.m_next&&(b.m_next.m_prev=
b.m_prev);
b.m_prev&&(b.m_prev.m_next=b.m_next);
b==this.m_controllerList&&(this.m_controllerList=b.m_next);
--this.m_controllerCount
};
v.prototype.SetWarmStarting=function(b){
v.m_warmStarting=b
};
v.prototype.SetContinuousPhysics=function(b){
v.m_continuousPhysics=b
};
v.prototype.GetBodyCount=function(){
return this.m_bodyCount
};
v.prototype.GetJointCount=function(){
return this.m_jointCount
};
v.prototype.GetContactCount=function(){
return this.m_contactCount
};
v.prototype.SetGravity=function(b){
this.m_gravity=
b
};
v.prototype.GetGravity=function(){
return this.m_gravity
};
v.prototype.GetGroundBody=function(){
return this.m_groundBody
};
v.prototype.Step=function(b,c,d){
void 0===b&&(b=0);
void 0===c&&(c=0);
void 0===d&&(d=0);
this.m_flags&v.e_newFixture&&(this.m_contactManager.FindNewContacts(),this.m_flags&=~v.e_newFixture);
this.m_flags|=v.e_locked;
var e=v.s_timestep2;
e.dt=b;
e.velocityIterations=c;
e.positionIterations=d;
e.inv_dt=0<b?1/b:0;
e.dtRatio=this.m_inv_dt0*b;
e.warmStarting=v.m_warmStarting;
this.m_contactManager.Collide();

0<e.dt&&this.Solve(e);
v.m_continuousPhysics&&0<e.dt&&this.SolveTOI(e);
0<e.dt&&(this.m_inv_dt0=e.inv_dt);
this.m_flags&=~v.e_locked
};
v.prototype.ClearForces=function(){
for(var b=this.m_bodyList;
b;
b=b.m_next)b.m_force.SetZero(),b.m_torque=0
};
v.prototype.DrawDebugData=function(){
if(null!=this.m_debugDraw){
this.m_debugDraw.m_sprite.graphics.clear();
var b=this.m_debugDraw.GetFlags(),c,d,p;
new e;
new e;
new e;
var g;
new q;
new q;
new e;
new e;
new e;
new e;
var j=new f(0,0,0);
if(b&I.e_shapeBit)for(c=this.m_bodyList;
c;
c=
c.m_next){
g=c.m_xf;
for(d=c.GetFixtureList();
d;
d=d.m_next)p=d.GetShape(),!1==c.IsActive()?j.Set(0.5,0.5,0.3):c.GetType()==t.b2_staticBody?j.Set(0.5,0.9,0.5):c.GetType()==t.b2_kinematicBody?j.Set(0.5,0.5,0.9):!1==c.IsAwake()?j.Set(0.6,0.6,0.6):j.Set(0.9,0.7,0.7),this.DrawShape(p,g,j)
}if(b&I.e_jointBit)for(c=this.m_jointList;
c;
c=c.m_next)this.DrawJoint(c);
if(b&I.e_controllerBit)for(c=this.m_controllerList;
c;
c=c.m_next)c.Draw(this.m_debugDraw);
if(b&I.e_pairBit){
j.Set(0.3,0.9,0.9);
for(c=this.m_contactManager.m_contactList;
c;
c=
c.GetNext())p=c.GetFixtureA(),d=c.GetFixtureB(),p=p.GetAABB().GetCenter(),d=d.GetAABB().GetCenter(),this.m_debugDraw.DrawSegment(p,d,j)
}if(b&I.e_aabbBit){
p=this.m_contactManager.m_broadPhase;
g=[new e,new e,new e,new e];
for(c=this.m_bodyList;
c;
c=c.GetNext())if(!1!=c.IsActive())for(d=c.GetFixtureList();
d;
d=d.GetNext()){
var B=p.GetFatAABB(d.m_proxy);
g[0].Set(B.lowerBound.x,B.lowerBound.y);
g[1].Set(B.upperBound.x,B.lowerBound.y);
g[2].Set(B.upperBound.x,B.upperBound.y);
g[3].Set(B.lowerBound.x,B.upperBound.y);

this.m_debugDraw.DrawPolygon(g,4,j)
}
}if(b&I.e_centerOfMassBit)for(c=this.m_bodyList;
c;
c=c.m_next)g=v.s_xf,g.R=c.m_xf.R,g.position=c.GetWorldCenter(),this.m_debugDraw.DrawTransform(g)
}
};
v.prototype.QueryAABB=function(b,c){
var d=this.m_contactManager.m_broadPhase;
d.Query(function(c){
return b(d.GetUserData(c))
},c)
};
v.prototype.QueryShape=function(b,c,e){
void 0===e&&(e=null);
null==e&&(e=new d,e.SetIdentity());
var f=this.m_contactManager.m_broadPhase,p=new q;
c.ComputeAABB(p,e);
f.Query(function(d){
d=f.GetUserData(d)instanceof
Q?f.GetUserData(d):null;
return G.TestOverlap(c,e,d.GetShape(),d.GetBody().GetTransform())?b(d):!0
},p)
};
v.prototype.QueryPoint=function(b,c){
var d=this.m_contactManager.m_broadPhase,e=new q;
e.lowerBound.Set(c.x-g.b2_linearSlop,c.y-g.b2_linearSlop);
e.upperBound.Set(c.x+g.b2_linearSlop,c.y+g.b2_linearSlop);
d.Query(function(e){
e=d.GetUserData(e)instanceof Q?d.GetUserData(e):null;
return e.TestPoint(c)?b(e):!0
},e)
};
v.prototype.RayCast=function(b,c,d){
var f=this.m_contactManager.m_broadPhase,p=new u,g=new x(c,
d);
f.RayCast(function(g,j){
var v=f.GetUserData(j),v=v instanceof Q?v:null;
if(v.RayCast(p,g)){
var m=p.fraction,B=new e((1-m)*c.x+m*d.x,(1-m)*c.y+m*d.y);
return b(v,B,p.normal,m)
}return g.maxFraction
},g)
};
v.prototype.RayCastOne=function(b,c){
var d;
this.RayCast(function(b,c,e,l){
void 0===l&&(l=0);
d=b;
return l
},b,c);
return d
};
v.prototype.RayCastAll=function(b,c){
var d=new Vector;
this.RayCast(function(b){
d[d.length]=b;
return 1
},b,c);
return d
};
v.prototype.GetBodyList=function(){
return this.m_bodyList
};
v.prototype.GetJointList=
function(){
return this.m_jointList
};
v.prototype.GetContactList=function(){
return this.m_contactList
};
v.prototype.IsLocked=function(){
return 0<(this.m_flags&v.e_locked)
};
v.prototype.Solve=function(b){
for(var c,d=this.m_controllerList;
d;
d=d.m_next)d.Step(b);
d=this.m_island;
d.Initialize(this.m_bodyCount,this.m_contactCount,this.m_jointCount,null,this.m_contactManager.m_contactListener,this.m_contactSolver);
for(c=this.m_bodyList;
c;
c=c.m_next)c.m_flags&=~t.e_islandFlag;
for(var e=this.m_contactList;
e;
e=
e.m_next)e.m_flags&=~E.e_islandFlag;
for(e=this.m_jointList;
e;
e=e.m_next)e.m_islandFlag=!1;
parseInt(this.m_bodyCount);
for(var e=this.s_stack,f=this.m_bodyList;
f;
f=f.m_next)if(!(f.m_flags&t.e_islandFlag)&&!(!1==f.IsAwake()||!1==f.IsActive())&&f.GetType()!=t.b2_staticBody){
d.Clear();
var p=0;
e[p++]=f;
for(f.m_flags|=t.e_islandFlag;
0<p;
)if(c=e[--p],d.AddBody(c),!1==c.IsAwake()&&c.SetAwake(!0),c.GetType()!=t.b2_staticBody){
for(var g,j=c.m_contactList;
j;
j=j.next)if(!(j.contact.m_flags&E.e_islandFlag)&&!(!0==
j.contact.IsSensor()||!1==j.contact.IsEnabled()||!1==j.contact.IsTouching()))d.AddContact(j.contact),j.contact.m_flags|=E.e_islandFlag,g=j.other,g.m_flags&t.e_islandFlag||(e[p++]=g,g.m_flags|=t.e_islandFlag);
for(c=c.m_jointList;
c;
c=c.next)!0!=c.joint.m_islandFlag&&(g=c.other,!1!=g.IsActive()&&(d.AddJoint(c.joint),c.joint.m_islandFlag=!0,g.m_flags&t.e_islandFlag||(e[p++]=g,g.m_flags|=t.e_islandFlag)))
}d.Solve(b,this.m_gravity,this.m_allowSleep);
for(p=0;
p<d.m_bodyCount;
++p)c=d.m_bodies[p],c.GetType()==
t.b2_staticBody&&(c.m_flags&=~t.e_islandFlag)
}for(p=0;
p<e.length&&e[p];
++p)e[p]=null;
for(c=this.m_bodyList;
c;
c=c.m_next)!1==c.IsAwake()||!1==c.IsActive()||c.GetType()!=t.b2_staticBody&&c.SynchronizeFixtures();
this.m_contactManager.FindNewContacts()
};
v.prototype.SolveTOI=function(b){
var c,d,e,f=this.m_island;
f.Initialize(this.m_bodyCount,g.b2_maxTOIContactsPerIsland,g.b2_maxTOIJointsPerIsland,null,this.m_contactManager.m_contactListener,this.m_contactSolver);
var p=v.s_queue;
for(c=this.m_bodyList;
c;
c=
c.m_next)c.m_flags&=~t.e_islandFlag,c.m_sweep.t0=0;
for(e=this.m_contactList;
e;
e=e.m_next)e.m_flags&=~(E.e_toiFlag|E.e_islandFlag);
for(e=this.m_jointList;
e;
e=e.m_next)e.m_islandFlag=!1;
for(;
){
var j=null,B=1;
for(e=this.m_contactList;
e;
e=e.m_next)if(!(!0==e.IsSensor()||!1==e.IsEnabled()||!1==e.IsContinuous())){
if(e.m_flags&E.e_toiFlag)c=e.m_toi;
else{
c=e.m_fixtureA;
d=e.m_fixtureB;
c=c.m_body;
d=d.m_body;
if((c.GetType()!=t.b2_dynamicBody||!1==c.IsAwake())&&(d.GetType()!=t.b2_dynamicBody||!1==d.IsAwake()))continue;

var n=c.m_sweep.t0;
c.m_sweep.t0<d.m_sweep.t0?(n=d.m_sweep.t0,c.m_sweep.Advance(n)):d.m_sweep.t0<c.m_sweep.t0&&(n=c.m_sweep.t0,d.m_sweep.Advance(n));
c=e.ComputeTOI(c.m_sweep,d.m_sweep);
g.b2Assert(0<=c&&1>=c);
0<c&&1>c&&(c=(1-c)*n+c,1<c&&(c=1));
e.m_toi=c;
e.m_flags|=E.e_toiFlag
}Number.MIN_VALUE<c&&c<B&&(j=e,B=c)
}if(null==j||1-100*Number.MIN_VALUE<B)break;
c=j.m_fixtureA;
d=j.m_fixtureB;
c=c.m_body;
d=d.m_body;
v.s_backupA.Set(c.m_sweep);
v.s_backupB.Set(d.m_sweep);
c.Advance(B);
d.Advance(B);
j.Update(this.m_contactManager.m_contactListener);

j.m_flags&=~E.e_toiFlag;
if(!0==j.IsSensor()||!1==j.IsEnabled())c.m_sweep.Set(v.s_backupA),d.m_sweep.Set(v.s_backupB),c.SynchronizeTransform(),d.SynchronizeTransform();
else if(!1!=j.IsTouching()){
c.GetType()!=t.b2_dynamicBody&&(c=d);
f.Clear();
j=e=0;
p[e+j++]=c;
for(c.m_flags|=t.e_islandFlag;
0<j;
)if(c=p[e++],--j,f.AddBody(c),!1==c.IsAwake()&&c.SetAwake(!0),c.GetType()==t.b2_dynamicBody){
for(d=c.m_contactList;
d&&f.m_contactCount!=f.m_contactCapacity;
d=d.next)if(!(d.contact.m_flags&E.e_islandFlag)&&!(!0==
d.contact.IsSensor()||!1==d.contact.IsEnabled()||!1==d.contact.IsTouching()))f.AddContact(d.contact),d.contact.m_flags|=E.e_islandFlag,n=d.other,n.m_flags&t.e_islandFlag||(n.GetType()!=t.b2_staticBody&&(n.Advance(B),n.SetAwake(!0)),p[e+j]=n,++j,n.m_flags|=t.e_islandFlag);
for(c=c.m_jointList;
c;
c=c.next)f.m_jointCount!=f.m_jointCapacity&&!0!=c.joint.m_islandFlag&&(n=c.other,!1!=n.IsActive()&&(f.AddJoint(c.joint),c.joint.m_islandFlag=!0,n.m_flags&t.e_islandFlag||(n.GetType()!=t.b2_staticBody&&(n.Advance(B),
n.SetAwake(!0)),p[e+j]=n,++j,n.m_flags|=t.e_islandFlag)))
}e=v.s_timestep;
e.warmStarting=!1;
e.dt=(1-B)*b.dt;
e.inv_dt=1/e.dt;
e.dtRatio=0;
e.velocityIterations=b.velocityIterations;
e.positionIterations=b.positionIterations;
f.SolveTOI(e);
for(B=B=0;
B<f.m_bodyCount;
++B)if(c=f.m_bodies[B],c.m_flags&=~t.e_islandFlag,!1!=c.IsAwake()&&c.GetType()==t.b2_dynamicBody){
c.SynchronizeFixtures();
for(d=c.m_contactList;
d;
d=d.next)d.contact.m_flags&=~E.e_toiFlag
}for(B=0;
B<f.m_contactCount;
++B)e=f.m_contacts[B],e.m_flags&=
~(E.e_toiFlag|E.e_islandFlag);
for(B=0;
B<f.m_jointCount;
++B)e=f.m_joints[B],e.m_islandFlag=!1;
this.m_contactManager.FindNewContacts()
}
}
};
v.prototype.DrawJoint=function(b){
var c=b.GetBodyA(),d=b.GetBodyB(),e=c.m_xf.position,f=d.m_xf.position,p=b.GetAnchorA(),g=b.GetAnchorB(),j=v.s_jointColor;
switch(b.m_type){
case H.e_distanceJoint:this.m_debugDraw.DrawSegment(p,g,j);
break;
case H.e_pulleyJoint:c=b instanceof S?b:null;
b=c.GetGroundAnchorA();
c=c.GetGroundAnchorB();
this.m_debugDraw.DrawSegment(b,p,j);
this.m_debugDraw.DrawSegment(c,
g,j);
this.m_debugDraw.DrawSegment(b,c,j);
break;
case H.e_mouseJoint:this.m_debugDraw.DrawSegment(p,g,j);
break;
default:c!=this.m_groundBody&&this.m_debugDraw.DrawSegment(e,p,j),this.m_debugDraw.DrawSegment(p,g,j),d!=this.m_groundBody&&this.m_debugDraw.DrawSegment(f,g,j)
}
};
v.prototype.DrawShape=function(c,d,e){
switch(c.m_type){
case G.e_circleShape:var f=c instanceof y?c:null;
this.m_debugDraw.DrawSolidCircle(b.MulX(d,f.m_p),f.m_radius,d.R.col1,e);
break;
case G.e_polygonShape:f=c instanceof F?c:null;
c=
parseInt(f.GetVertexCount());
for(var p=f.GetVertices(),g=new Vector(c),f=0;
f<c;
++f)g[f]=b.MulX(d,p[f]);
this.m_debugDraw.DrawSolidPolygon(g,c,e);
break;
case G.e_edgeShape:f=c instanceof z?c:null,this.m_debugDraw.DrawSegment(b.MulX(d,f.GetVertex1()),b.MulX(d,f.GetVertex2()),e)
}
};
Box2D.postDefs.push(function(){
Box2D.Dynamics.b2World.s_timestep2=new p;
Box2D.Dynamics.b2World.s_xf=new d;
Box2D.Dynamics.b2World.s_backupA=new c;
Box2D.Dynamics.b2World.s_backupB=new c;
Box2D.Dynamics.b2World.s_timestep=new p;

Box2D.Dynamics.b2World.s_queue=new Vector;
Box2D.Dynamics.b2World.s_jointColor=new f(0.5,0.8,0.8);
Box2D.Dynamics.b2World.e_newFixture=1;
Box2D.Dynamics.b2World.e_locked=2
})
})();

(function(){
var b=Box2D.Collision.Shapes.b2CircleShape,c=Box2D.Collision.Shapes.b2EdgeShape,d=Box2D.Collision.Shapes.b2PolygonShape,e=Box2D.Collision.Shapes.b2Shape,f=Box2D.Dynamics.Contacts.b2CircleContact,g=Box2D.Dynamics.Contacts.b2Contact,q=Box2D.Dynamics.Contacts.b2ContactConstraint,n=Box2D.Dynamics.Contacts.b2ContactConstraintPoint,j=Box2D.Dynamics.Contacts.b2ContactEdge,x=Box2D.Dynamics.Contacts.b2ContactFactory,u=Box2D.Dynamics.Contacts.b2ContactRegister,y=Box2D.Dynamics.Contacts.b2ContactResult,
z=Box2D.Dynamics.Contacts.b2ContactSolver,A=Box2D.Dynamics.Contacts.b2EdgeAndCircleContact,F=Box2D.Dynamics.Contacts.b2NullContact,G=Box2D.Dynamics.Contacts.b2PolyAndCircleContact,t=Box2D.Dynamics.Contacts.b2PolyAndEdgeContact,J=Box2D.Dynamics.Contacts.b2PolygonContact,C=Box2D.Dynamics.Contacts.b2PositionSolverManifold,O=Box2D.Dynamics.b2Body,K=Box2D.Dynamics.b2TimeStep,P=Box2D.Common.b2Settings,I=Box2D.Common.Math.b2Mat22,U=Box2D.Common.Math.b2Math,N=Box2D.Common.Math.b2Vec2,Q=Box2D.Collision.b2Collision,
X=Box2D.Collision.b2ContactID,R=Box2D.Collision.b2Manifold,p=Box2D.Collision.b2TimeOfImpact,v=Box2D.Collision.b2TOIInput,E=Box2D.Collision.b2WorldManifold;
Box2D.inherit(f,Box2D.Dynamics.Contacts.b2Contact);
f.prototype.__super=Box2D.Dynamics.Contacts.b2Contact.prototype;
f.b2CircleContact=function(){
Box2D.Dynamics.Contacts.b2Contact.b2Contact.apply(this,arguments)
};
f.Create=function(){
return new f
};
f.Destroy=function(){

};
f.prototype.Reset=function(b,c){
this.__super.Reset.call(this,b,c)
};
f.prototype.Evaluate=
function(){
var c=this.m_fixtureA.GetBody(),d=this.m_fixtureB.GetBody();
Q.CollideCircles(this.m_manifold,this.m_fixtureA.GetShape()instanceof b?this.m_fixtureA.GetShape():null,c.m_xf,this.m_fixtureB.GetShape()instanceof b?this.m_fixtureB.GetShape():null,d.m_xf)
};
g.b2Contact=function(){
this.m_nodeA=new j;
this.m_nodeB=new j;
this.m_manifold=new R;
this.m_oldManifold=new R
};
g.prototype.GetManifold=function(){
return this.m_manifold
};
g.prototype.GetWorldManifold=function(b){
var c=this.m_fixtureA.GetBody(),
d=this.m_fixtureB.GetBody(),e=this.m_fixtureA.GetShape(),f=this.m_fixtureB.GetShape();
b.Initialize(this.m_manifold,c.GetTransform(),e.m_radius,d.GetTransform(),f.m_radius)
};
g.prototype.IsTouching=function(){
return(this.m_flags&g.e_touchingFlag)==g.e_touchingFlag
};
g.prototype.IsContinuous=function(){
return(this.m_flags&g.e_continuousFlag)==g.e_continuousFlag
};
g.prototype.SetSensor=function(b){
this.m_flags=b?this.m_flags|g.e_sensorFlag:this.m_flags&~g.e_sensorFlag
};
g.prototype.IsSensor=function(){
return(this.m_flags&
g.e_sensorFlag)==g.e_sensorFlag
};
g.prototype.SetEnabled=function(b){
this.m_flags=b?this.m_flags|g.e_enabledFlag:this.m_flags&~g.e_enabledFlag
};
g.prototype.IsEnabled=function(){
return(this.m_flags&g.e_enabledFlag)==g.e_enabledFlag
};
g.prototype.GetNext=function(){
return this.m_next
};
g.prototype.GetFixtureA=function(){
return this.m_fixtureA
};
g.prototype.GetFixtureB=function(){
return this.m_fixtureB
};
g.prototype.FlagForFiltering=function(){
this.m_flags|=g.e_filterFlag
};
g.prototype.b2Contact=function(){

};

g.prototype.Reset=function(b,c){
void 0===b&&(b=null);
void 0===c&&(c=null);
this.m_flags=g.e_enabledFlag;
if(!b||!c)this.m_fixtureB=this.m_fixtureA=null;
else{
if(b.IsSensor()||c.IsSensor())this.m_flags|=g.e_sensorFlag;
var d=b.GetBody(),e=c.GetBody();
if(d.GetType()!=O.b2_dynamicBody||d.IsBullet()||e.GetType()!=O.b2_dynamicBody||e.IsBullet())this.m_flags|=g.e_continuousFlag;
this.m_fixtureA=b;
this.m_fixtureB=c;
this.m_manifold.m_pointCount=0;
this.m_next=this.m_prev=null;
this.m_nodeA.contact=null;
this.m_nodeA.prev=
null;
this.m_nodeA.next=null;
this.m_nodeA.other=null;
this.m_nodeB.contact=null;
this.m_nodeB.prev=null;
this.m_nodeB.next=null;
this.m_nodeB.other=null
}
};
g.prototype.Update=function(b){
var c=this.m_oldManifold;
this.m_oldManifold=this.m_manifold;
this.m_manifold=c;
this.m_flags|=g.e_enabledFlag;
var d=!1,c=(this.m_flags&g.e_touchingFlag)==g.e_touchingFlag,f=this.m_fixtureA.m_body,p=this.m_fixtureB.m_body,j=this.m_fixtureA.m_aabb.TestOverlap(this.m_fixtureB.m_aabb);
if(this.m_flags&g.e_sensorFlag)j&&(d=this.m_fixtureA.GetShape(),
j=this.m_fixtureB.GetShape(),f=f.GetTransform(),p=p.GetTransform(),d=e.TestOverlap(d,f,j,p)),this.m_manifold.m_pointCount=0;
else{
this.m_flags=f.GetType()!=O.b2_dynamicBody||f.IsBullet()||p.GetType()!=O.b2_dynamicBody||p.IsBullet()?this.m_flags|g.e_continuousFlag:this.m_flags&~g.e_continuousFlag;
if(j){
this.Evaluate();
d=0<this.m_manifold.m_pointCount;
for(j=0;
j<this.m_manifold.m_pointCount;
++j){
var v=this.m_manifold.m_points[j];
v.m_normalImpulse=0;
v.m_tangentImpulse=0;
for(var r=v.m_id,n=0;
n<this.m_oldManifold.m_pointCount;
++n){
var E=
this.m_oldManifold.m_points[n];
if(E.m_id.key==r.key){
v.m_normalImpulse=E.m_normalImpulse;
v.m_tangentImpulse=E.m_tangentImpulse;
break
}
}
}
}else this.m_manifold.m_pointCount=0;
d!=c&&(f.SetAwake(!0),p.SetAwake(!0))
}this.m_flags=d?this.m_flags|g.e_touchingFlag:this.m_flags&~g.e_touchingFlag;
!1==c&&!0==d&&b.BeginContact(this);
!0==c&&!1==d&&b.EndContact(this);
0==(this.m_flags&g.e_sensorFlag)&&b.PreSolve(this,this.m_oldManifold)
};
g.prototype.Evaluate=function(){

};
g.prototype.ComputeTOI=function(b,c){
g.s_input.proxyA.Set(this.m_fixtureA.GetShape());

g.s_input.proxyB.Set(this.m_fixtureB.GetShape());
g.s_input.sweepA=b;
g.s_input.sweepB=c;
g.s_input.tolerance=P.b2_linearSlop;
return p.TimeOfImpact(g.s_input)
};
Box2D.postDefs.push(function(){
Box2D.Dynamics.Contacts.b2Contact.e_sensorFlag=1;
Box2D.Dynamics.Contacts.b2Contact.e_continuousFlag=2;
Box2D.Dynamics.Contacts.b2Contact.e_islandFlag=4;
Box2D.Dynamics.Contacts.b2Contact.e_toiFlag=8;
Box2D.Dynamics.Contacts.b2Contact.e_touchingFlag=16;
Box2D.Dynamics.Contacts.b2Contact.e_enabledFlag=32;
Box2D.Dynamics.Contacts.b2Contact.e_filterFlag=
64;
Box2D.Dynamics.Contacts.b2Contact.s_input=new v
});
q.b2ContactConstraint=function(){
this.localPlaneNormal=new N;
this.localPoint=new N;
this.normal=new N;
this.normalMass=new I;
this.K=new I
};
q.prototype.b2ContactConstraint=function(){
this.points=new Vector(P.b2_maxManifoldPoints);
for(var b=0;
b<P.b2_maxManifoldPoints;
b++)this.points[b]=new n
};
n.b2ContactConstraintPoint=function(){
this.localPoint=new N;
this.rA=new N;
this.rB=new N
};
j.b2ContactEdge=function(){

};
x.b2ContactFactory=function(){

};
x.prototype.b2ContactFactory=
function(b){
this.m_allocator=b;
this.InitializeRegisters()
};
x.prototype.AddType=function(b,c,d,e){
void 0===d&&(d=0);
void 0===e&&(e=0);
this.m_registers[d][e].createFcn=b;
this.m_registers[d][e].destroyFcn=c;
this.m_registers[d][e].primary=!0;
d!=e&&(this.m_registers[e][d].createFcn=b,this.m_registers[e][d].destroyFcn=c,this.m_registers[e][d].primary=!1)
};
x.prototype.InitializeRegisters=function(){
this.m_registers=new Vector(e.e_shapeTypeCount);
for(var b=0;
b<e.e_shapeTypeCount;
b++){
this.m_registers[b]=
new Vector(e.e_shapeTypeCount);
for(var c=0;
c<e.e_shapeTypeCount;
c++)this.m_registers[b][c]=new u
}this.AddType(f.Create,f.Destroy,e.e_circleShape,e.e_circleShape);
this.AddType(G.Create,G.Destroy,e.e_polygonShape,e.e_circleShape);
this.AddType(J.Create,J.Destroy,e.e_polygonShape,e.e_polygonShape);
this.AddType(A.Create,A.Destroy,e.e_edgeShape,e.e_circleShape);
this.AddType(t.Create,t.Destroy,e.e_polygonShape,e.e_edgeShape)
};
x.prototype.Create=function(b,c){
var d=parseInt(b.GetType()),e=parseInt(c.GetType()),
d=this.m_registers[d][e];
if(d.pool)return e=d.pool,d.pool=e.m_next,d.poolCount--,e.Reset(b,c),e;
e=d.createFcn;
return null!=e?(d.primary?(e=e(this.m_allocator),e.Reset(b,c)):(e=e(this.m_allocator),e.Reset(c,b)),e):null
};
x.prototype.Destroy=function(b){
0<b.m_manifold.m_pointCount&&(b.m_fixtureA.m_body.SetAwake(!0),b.m_fixtureB.m_body.SetAwake(!0));
var c=parseInt(b.m_fixtureA.GetType()),d=parseInt(b.m_fixtureB.GetType()),c=this.m_registers[c][d];
c.poolCount++;
b.m_next=c.pool;
c.pool=b;
c=c.destroyFcn;

c(b,this.m_allocator)
};
u.b2ContactRegister=function(){

};
y.b2ContactResult=function(){
this.position=new N;
this.normal=new N;
this.id=new X
};
z.b2ContactSolver=function(){
this.m_step=new K;
this.m_constraints=new Vector
};
z.prototype.b2ContactSolver=function(){

};
z.prototype.Initialize=function(b,c,d,e){
void 0===d&&(d=0);
var f;
this.m_step.Set(b);
this.m_allocator=e;
for(this.m_constraintCount=d;
this.m_constraints.length<this.m_constraintCount;
)this.m_constraints[this.m_constraints.length]=new q;
for(b=0;
b<
d;
++b){
f=c[b];
e=f.m_fixtureA;
var p=f.m_fixtureB,g=e.m_shape.m_radius,j=p.m_shape.m_radius,v=e.m_body,n=p.m_body,E=f.GetManifold(),t=P.b2MixFriction(e.GetFriction(),p.GetFriction()),u=P.b2MixRestitution(e.GetRestitution(),p.GetRestitution()),m=v.m_linearVelocity.x,y=v.m_linearVelocity.y,A=n.m_linearVelocity.x,x=n.m_linearVelocity.y,C=v.m_angularVelocity,G=n.m_angularVelocity;
P.b2Assert(0<E.m_pointCount);
z.s_worldManifold.Initialize(E,v.m_xf,g,n.m_xf,j);
p=z.s_worldManifold.m_normal.x;
f=z.s_worldManifold.m_normal.y;

e=this.m_constraints[b];
e.bodyA=v;
e.bodyB=n;
e.manifold=E;
e.normal.x=p;
e.normal.y=f;
e.pointCount=E.m_pointCount;
e.friction=t;
e.restitution=u;
e.localPlaneNormal.x=E.m_localPlaneNormal.x;
e.localPlaneNormal.y=E.m_localPlaneNormal.y;
e.localPoint.x=E.m_localPoint.x;
e.localPoint.y=E.m_localPoint.y;
e.radius=g+j;
e.type=E.m_type;
for(g=0;
g<e.pointCount;
++g){
t=E.m_points[g];
j=e.points[g];
j.normalImpulse=t.m_normalImpulse;
j.tangentImpulse=t.m_tangentImpulse;
j.localPoint.SetV(t.m_localPoint);
var t=j.rA.x=z.s_worldManifold.m_points[g].x-
v.m_sweep.c.x,u=j.rA.y=z.s_worldManifold.m_points[g].y-v.m_sweep.c.y,F=j.rB.x=z.s_worldManifold.m_points[g].x-n.m_sweep.c.x,J=j.rB.y=z.s_worldManifold.m_points[g].y-n.m_sweep.c.y,I=t*f-u*p,K=F*f-J*p,I=I*I,K=K*K;
j.normalMass=1/(v.m_invMass+n.m_invMass+v.m_invI*I+n.m_invI*K);
var O=v.m_mass*v.m_invMass+n.m_mass*n.m_invMass,O=O+(v.m_mass*v.m_invI*I+n.m_mass*n.m_invI*K);
j.equalizedMass=1/O;
K=f;
O=-p;
I=t*O-u*K;
K=F*O-J*K;
I*=I;
K*=K;
j.tangentMass=1/(v.m_invMass+n.m_invMass+v.m_invI*I+n.m_invI*K);
j.velocityBias=
0;
t=e.normal.x*(A+-G*J-m- -C*u)+e.normal.y*(x+G*F-y-C*t);
t<-P.b2_velocityThreshold&&(j.velocityBias+=-e.restitution*t)
}2==e.pointCount&&(x=e.points[0],A=e.points[1],E=v.m_invMass,v=v.m_invI,m=n.m_invMass,n=n.m_invI,y=x.rA.x*f-x.rA.y*p,x=x.rB.x*f-x.rB.y*p,C=A.rA.x*f-A.rA.y*p,A=A.rB.x*f-A.rB.y*p,p=E+m+v*y*y+n*x*x,f=E+m+v*C*C+n*A*A,n=E+m+v*y*C+n*x*A,p*p<100*(p*f-n*n)?(e.K.col1.Set(p,n),e.K.col2.Set(n,f),e.K.GetInverse(e.normalMass)):e.pointCount=1)
}
};
z.prototype.InitVelocityConstraints=function(b){
for(var c=
0;
c<this.m_constraintCount;
++c){
var d=this.m_constraints[c],e=d.bodyA,f=d.bodyB,p=e.m_invMass,g=e.m_invI,j=f.m_invMass,v=f.m_invI,n=d.normal.x,E=d.normal.y,q=E,t=-n,m=0,z=0;
if(b.warmStarting){
z=d.pointCount;
for(m=0;
m<z;
++m){
var u=d.points[m];
u.normalImpulse*=b.dtRatio;
u.tangentImpulse*=b.dtRatio;
var y=u.normalImpulse*n+u.tangentImpulse*q,A=u.normalImpulse*E+u.tangentImpulse*t;
e.m_angularVelocity-=g*(u.rA.x*A-u.rA.y*y);
e.m_linearVelocity.x-=p*y;
e.m_linearVelocity.y-=p*A;
f.m_angularVelocity+=v*(u.rB.x*
A-u.rB.y*y);
f.m_linearVelocity.x+=j*y;
f.m_linearVelocity.y+=j*A
}
}else{
z=d.pointCount;
for(m=0;
m<z;
++m)e=d.points[m],e.normalImpulse=0,e.tangentImpulse=0
}
}
};
z.prototype.SolveVelocityConstraints=function(){
for(var b=0,c,d=0,e=0,f=0,p=0,g=0,j=0,v=0,n,E=0;
E<this.m_constraintCount;
++E){
var f=this.m_constraints[E],q=f.bodyA,t=f.bodyB,m=q.m_angularVelocity,u=t.m_angularVelocity,z=q.m_linearVelocity,y=t.m_linearVelocity,A=q.m_invMass,x=q.m_invI,C=t.m_invMass,G=t.m_invI,j=f.normal.x,F=v=f.normal.y;
n=-j;
g=f.friction;

for(b=0;
b<f.pointCount;
b++)c=f.points[b],d=y.x-u*c.rB.y-z.x+m*c.rA.y,e=y.y+u*c.rB.x-z.y-m*c.rA.x,d=d*F+e*n,d=c.tangentMass*-d,e=g*c.normalImpulse,e=U.Clamp(c.tangentImpulse+d,-e,e),d=e-c.tangentImpulse,p=d*F,d*=n,z.x-=A*p,z.y-=A*d,m-=x*(c.rA.x*d-c.rA.y*p),y.x+=C*p,y.y+=C*d,u+=G*(c.rB.x*d-c.rB.y*p),c.tangentImpulse=e;
parseInt(f.pointCount);
if(1==f.pointCount)c=f.points[0],d=y.x+-u*c.rB.y-z.x- -m*c.rA.y,e=y.y+u*c.rB.x-z.y-m*c.rA.x,f=d*j+e*v,d=-c.normalMass*(f-c.velocityBias),e=c.normalImpulse+d,e=0<
e?e:0,d=e-c.normalImpulse,p=d*j,d*=v,z.x-=A*p,z.y-=A*d,m-=x*(c.rA.x*d-c.rA.y*p),y.x+=C*p,y.y+=C*d,u+=G*(c.rB.x*d-c.rB.y*p),c.normalImpulse=e;
else{
c=f.points[0];
var b=f.points[1],d=c.normalImpulse,g=b.normalImpulse,J=(y.x-u*c.rB.y-z.x+m*c.rA.y)*j+(y.y+u*c.rB.x-z.y-m*c.rA.x)*v,I=(y.x-u*b.rB.y-z.x+m*b.rA.y)*j+(y.y+u*b.rB.x-z.y-m*b.rA.x)*v,e=J-c.velocityBias,p=I-b.velocityBias;
n=f.K;
e-=n.col1.x*d+n.col2.x*g;
for(p-=n.col1.y*d+n.col2.y*g;
){
n=f.normalMass;
F=-(n.col1.x*e+n.col2.x*p);
n=-(n.col1.y*e+n.col2.y*
p);
if(0<=F&&0<=n){
d=F-d;
g=n-g;
f=d*j;
d*=v;
j*=g;
v*=g;
z.x-=A*(f+j);
z.y-=A*(d+v);
m-=x*(c.rA.x*d-c.rA.y*f+b.rA.x*v-b.rA.y*j);
y.x+=C*(f+j);
y.y+=C*(d+v);
u+=G*(c.rB.x*d-c.rB.y*f+b.rB.x*v-b.rB.y*j);
c.normalImpulse=F;
b.normalImpulse=n;
break
}F=-c.normalMass*e;
n=0;
I=f.K.col1.y*F+p;
if(0<=F&&0<=I){
d=F-d;
g=n-g;
f=d*j;
d*=v;
j*=g;
v*=g;
z.x-=A*(f+j);
z.y-=A*(d+v);
m-=x*(c.rA.x*d-c.rA.y*f+b.rA.x*v-b.rA.y*j);
y.x+=C*(f+j);
y.y+=C*(d+v);
u+=G*(c.rB.x*d-c.rB.y*f+b.rB.x*v-b.rB.y*j);
c.normalImpulse=F;
b.normalImpulse=n;
break
}F=0;

n=-b.normalMass*p;
J=f.K.col2.x*n+e;
if(0<=n&&0<=J){
d=F-d;
g=n-g;
f=d*j;
d*=v;
j*=g;
v*=g;
z.x-=A*(f+j);
z.y-=A*(d+v);
m-=x*(c.rA.x*d-c.rA.y*f+b.rA.x*v-b.rA.y*j);
y.x+=C*(f+j);
y.y+=C*(d+v);
u+=G*(c.rB.x*d-c.rB.y*f+b.rB.x*v-b.rB.y*j);
c.normalImpulse=F;
b.normalImpulse=n;
break
}n=F=0;
J=e;
I=p;
if(0<=J&&0<=I){
d=F-d;
g=n-g;
f=d*j;
d*=v;
j*=g;
v*=g;
z.x-=A*(f+j);
z.y-=A*(d+v);
m-=x*(c.rA.x*d-c.rA.y*f+b.rA.x*v-b.rA.y*j);
y.x+=C*(f+j);
y.y+=C*(d+v);
u+=G*(c.rB.x*d-c.rB.y*f+b.rB.x*v-b.rB.y*j);
c.normalImpulse=F;
b.normalImpulse=n;
break
}break
}
}q.m_angularVelocity=
m;
t.m_angularVelocity=u
}
};
z.prototype.FinalizeVelocityConstraints=function(){
for(var b=0;
b<this.m_constraintCount;
++b)for(var c=this.m_constraints[b],d=c.manifold,e=0;
e<c.pointCount;
++e){
var f=d.m_points[e],p=c.points[e];
f.m_normalImpulse=p.normalImpulse;
f.m_tangentImpulse=p.tangentImpulse
}
};
z.prototype.SolvePositionConstraints=function(b){
void 0===b&&(b=0);
for(var c=0,d=0;
d<this.m_constraintCount;
d++){
var e=this.m_constraints[d],f=e.bodyA,p=e.bodyB,g=f.m_mass*f.m_invMass,j=f.m_mass*f.m_invI,v=p.m_mass*
p.m_invMass,n=p.m_mass*p.m_invI;
z.s_psm.Initialize(e);
for(var E=z.s_psm.m_normal,q=0;
q<e.pointCount;
q++){
var t=e.points[q],m=z.s_psm.m_points[q],u=z.s_psm.m_separations[q],y=m.x-f.m_sweep.c.x,A=m.y-f.m_sweep.c.y,x=m.x-p.m_sweep.c.x,m=m.y-p.m_sweep.c.y,c=c<u?c:u,u=U.Clamp(b*(u+P.b2_linearSlop),-P.b2_maxLinearCorrection,0),u=-t.equalizedMass*u,t=u*E.x,u=u*E.y;
f.m_sweep.c.x-=g*t;
f.m_sweep.c.y-=g*u;
f.m_sweep.a-=j*(y*u-A*t);
f.SynchronizeTransform();
p.m_sweep.c.x+=v*t;
p.m_sweep.c.y+=v*u;
p.m_sweep.a+=n*
(x*u-m*t);
p.SynchronizeTransform()
}
}return c>-1.5*P.b2_linearSlop
};
Box2D.postDefs.push(function(){
Box2D.Dynamics.Contacts.b2ContactSolver.s_worldManifold=new E;
Box2D.Dynamics.Contacts.b2ContactSolver.s_psm=new C
});
Box2D.inherit(A,Box2D.Dynamics.Contacts.b2Contact);
A.prototype.__super=Box2D.Dynamics.Contacts.b2Contact.prototype;
A.b2EdgeAndCircleContact=function(){
Box2D.Dynamics.Contacts.b2Contact.b2Contact.apply(this,arguments)
};
A.Create=function(){
return new A
};
A.Destroy=function(){

};
A.prototype.Reset=
function(b,c){
this.__super.Reset.call(this,b,c)
};
A.prototype.Evaluate=function(){
var d=this.m_fixtureA.GetBody(),e=this.m_fixtureB.GetBody();
this.b2CollideEdgeAndCircle(this.m_manifold,this.m_fixtureA.GetShape()instanceof c?this.m_fixtureA.GetShape():null,d.m_xf,this.m_fixtureB.GetShape()instanceof b?this.m_fixtureB.GetShape():null,e.m_xf)
};
A.prototype.b2CollideEdgeAndCircle=function(){

};
Box2D.inherit(F,Box2D.Dynamics.Contacts.b2Contact);
F.prototype.__super=Box2D.Dynamics.Contacts.b2Contact.prototype;

F.b2NullContact=function(){
Box2D.Dynamics.Contacts.b2Contact.b2Contact.apply(this,arguments)
};
F.prototype.b2NullContact=function(){
this.__super.b2Contact.call(this)
};
F.prototype.Evaluate=function(){

};
Box2D.inherit(G,Box2D.Dynamics.Contacts.b2Contact);
G.prototype.__super=Box2D.Dynamics.Contacts.b2Contact.prototype;
G.b2PolyAndCircleContact=function(){
Box2D.Dynamics.Contacts.b2Contact.b2Contact.apply(this,arguments)
};
G.Create=function(){
return new G
};
G.Destroy=function(){

};
G.prototype.Reset=function(b,
c){
this.__super.Reset.call(this,b,c);
P.b2Assert(b.GetType()==e.e_polygonShape);
P.b2Assert(c.GetType()==e.e_circleShape)
};
G.prototype.Evaluate=function(){
var c=this.m_fixtureA.m_body,e=this.m_fixtureB.m_body;
Q.CollidePolygonAndCircle(this.m_manifold,this.m_fixtureA.GetShape()instanceof d?this.m_fixtureA.GetShape():null,c.m_xf,this.m_fixtureB.GetShape()instanceof b?this.m_fixtureB.GetShape():null,e.m_xf)
};
Box2D.inherit(t,Box2D.Dynamics.Contacts.b2Contact);
t.prototype.__super=Box2D.Dynamics.Contacts.b2Contact.prototype;

t.b2PolyAndEdgeContact=function(){
Box2D.Dynamics.Contacts.b2Contact.b2Contact.apply(this,arguments)
};
t.Create=function(){
return new t
};
t.Destroy=function(){

};
t.prototype.Reset=function(b,c){
this.__super.Reset.call(this,b,c);
P.b2Assert(b.GetType()==e.e_polygonShape);
P.b2Assert(c.GetType()==e.e_edgeShape)
};
t.prototype.Evaluate=function(){
var b=this.m_fixtureA.GetBody(),e=this.m_fixtureB.GetBody();
this.b2CollidePolyAndEdge(this.m_manifold,this.m_fixtureA.GetShape()instanceof d?this.m_fixtureA.GetShape():
null,b.m_xf,this.m_fixtureB.GetShape()instanceof c?this.m_fixtureB.GetShape():null,e.m_xf)
};
t.prototype.b2CollidePolyAndEdge=function(){

};
Box2D.inherit(J,Box2D.Dynamics.Contacts.b2Contact);
J.prototype.__super=Box2D.Dynamics.Contacts.b2Contact.prototype;
J.b2PolygonContact=function(){
Box2D.Dynamics.Contacts.b2Contact.b2Contact.apply(this,arguments)
};
J.Create=function(){
return new J
};
J.Destroy=function(){

};
J.prototype.Reset=function(b,c){
this.__super.Reset.call(this,b,c)
};
J.prototype.Evaluate=function(){
var b=
this.m_fixtureA.GetBody(),c=this.m_fixtureB.GetBody();
Q.CollidePolygons(this.m_manifold,this.m_fixtureA.GetShape()instanceof d?this.m_fixtureA.GetShape():null,b.m_xf,this.m_fixtureB.GetShape()instanceof d?this.m_fixtureB.GetShape():null,c.m_xf)
};
C.b2PositionSolverManifold=function(){

};
C.prototype.b2PositionSolverManifold=function(){
this.m_normal=new N;
this.m_separations=new Vector_a2j_Number(P.b2_maxManifoldPoints);
this.m_points=new Vector(P.b2_maxManifoldPoints);
for(var b=0;
b<P.b2_maxManifoldPoints;
b++)this.m_points[b]=
new N
};
C.prototype.Initialize=function(b){
P.b2Assert(0<b.pointCount);
var c=0,d=0,e=0,f,p=0,g=0;
switch(b.type){
case R.e_circles:f=b.bodyA.m_xf.R;
e=b.localPoint;
c=b.bodyA.m_xf.position.x+(f.col1.x*e.x+f.col2.x*e.y);
d=b.bodyA.m_xf.position.y+(f.col1.y*e.x+f.col2.y*e.y);
f=b.bodyB.m_xf.R;
e=b.points[0].localPoint;
p=b.bodyB.m_xf.position.x+(f.col1.x*e.x+f.col2.x*e.y);
f=b.bodyB.m_xf.position.y+(f.col1.y*e.x+f.col2.y*e.y);
var e=p-c,g=f-d,j=e*e+g*g;
j>Number.MIN_VALUE*Number.MIN_VALUE?(j=Math.sqrt(j),this.m_normal.x=
e/j,this.m_normal.y=g/j):(this.m_normal.x=1,this.m_normal.y=0);
this.m_points[0].x=0.5*(c+p);
this.m_points[0].y=0.5*(d+f);
this.m_separations[0]=e*this.m_normal.x+g*this.m_normal.y-b.radius;
break;
case R.e_faceA:f=b.bodyA.m_xf.R;
e=b.localPlaneNormal;
this.m_normal.x=f.col1.x*e.x+f.col2.x*e.y;
this.m_normal.y=f.col1.y*e.x+f.col2.y*e.y;
f=b.bodyA.m_xf.R;
e=b.localPoint;
p=b.bodyA.m_xf.position.x+(f.col1.x*e.x+f.col2.x*e.y);
g=b.bodyA.m_xf.position.y+(f.col1.y*e.x+f.col2.y*e.y);
f=b.bodyB.m_xf.R;
for(c=0;
c<b.pointCount;
++c)e=
b.points[c].localPoint,d=b.bodyB.m_xf.position.x+(f.col1.x*e.x+f.col2.x*e.y),e=b.bodyB.m_xf.position.y+(f.col1.y*e.x+f.col2.y*e.y),this.m_separations[c]=(d-p)*this.m_normal.x+(e-g)*this.m_normal.y-b.radius,this.m_points[c].x=d,this.m_points[c].y=e;
break;
case R.e_faceB:f=b.bodyB.m_xf.R;
e=b.localPlaneNormal;
this.m_normal.x=f.col1.x*e.x+f.col2.x*e.y;
this.m_normal.y=f.col1.y*e.x+f.col2.y*e.y;
f=b.bodyB.m_xf.R;
e=b.localPoint;
p=b.bodyB.m_xf.position.x+(f.col1.x*e.x+f.col2.x*e.y);
g=b.bodyB.m_xf.position.y+
(f.col1.y*e.x+f.col2.y*e.y);
f=b.bodyA.m_xf.R;
for(c=0;
c<b.pointCount;
++c)e=b.points[c].localPoint,d=b.bodyA.m_xf.position.x+(f.col1.x*e.x+f.col2.x*e.y),e=b.bodyA.m_xf.position.y+(f.col1.y*e.x+f.col2.y*e.y),this.m_separations[c]=(d-p)*this.m_normal.x+(e-g)*this.m_normal.y-b.radius,this.m_points[c].Set(d,e);
this.m_normal.x*=-1;
this.m_normal.y*=-1
}
};
Box2D.postDefs.push(function(){
Box2D.Dynamics.Contacts.b2PositionSolverManifold.circlePointA=new N;
Box2D.Dynamics.Contacts.b2PositionSolverManifold.circlePointB=
new N
})
})();

(function(){
var b=Box2D.Common.Math.b2Mat22,c=Box2D.Common.Math.b2Math,d=Box2D.Common.Math.b2Vec2,e=Box2D.Common.b2Color,f=Box2D.Dynamics.Controllers.b2BuoyancyController,g=Box2D.Dynamics.Controllers.b2ConstantAccelController,q=Box2D.Dynamics.Controllers.b2ConstantForceController,n=Box2D.Dynamics.Controllers.b2Controller,j=Box2D.Dynamics.Controllers.b2ControllerEdge,x=Box2D.Dynamics.Controllers.b2GravityController,u=Box2D.Dynamics.Controllers.b2TensorDampingController;
Box2D.inherit(f,Box2D.Dynamics.Controllers.b2Controller);

f.prototype.__super=Box2D.Dynamics.Controllers.b2Controller.prototype;
f.b2BuoyancyController=function(){
Box2D.Dynamics.Controllers.b2Controller.b2Controller.apply(this,arguments);
this.normal=new d(0,-1);
this.density=this.offset=0;
this.velocity=new d(0,0);
this.linearDrag=2;
this.angularDrag=1;
this.useDensity=!1;
this.useWorldGravity=!0;
this.gravity=null
};
f.prototype.Step=function(){
if(this.m_bodyList){
this.useWorldGravity&&(this.gravity=this.GetWorld().GetGravity().Copy());
for(var b=this.m_bodyList;
b;
b=
b.nextBody){
var c=b.body;
if(!1!=c.IsAwake()){
for(var e=new d,f=new d,g=0,j=0,n=c.GetFixtureList();
n;
n=n.GetNext()){
var q=new d,u=n.GetShape().ComputeSubmergedArea(this.normal,this.offset,c.GetTransform(),q),g=g+u;
e.x+=u*q.x;
e.y+=u*q.y;
var x=0,x=1,j=j+u*x;
f.x+=u*q.x*x;
f.y+=u*q.y*x
}e.x/=g;
e.y/=g;
f.x/=j;
f.y/=j;
g<Number.MIN_VALUE||(j=this.gravity.GetNegative(),j.Multiply(this.density*g),c.ApplyForce(j,f),f=c.GetLinearVelocityFromWorldPoint(e),f.Subtract(this.velocity),f.Multiply(-this.linearDrag*g),c.ApplyForce(f,
e),c.ApplyTorque(-c.GetInertia()/c.GetMass()*g*c.GetAngularVelocity()*this.angularDrag))
}
}
}
};
f.prototype.Draw=function(b){
var c=new d,f=new d;
c.x=this.normal.x*this.offset+1E3*this.normal.y;
c.y=this.normal.y*this.offset-1E3*this.normal.x;
f.x=this.normal.x*this.offset-1E3*this.normal.y;
f.y=this.normal.y*this.offset+1E3*this.normal.x;
var g=new e(0,0,1);
b.DrawSegment(c,f,g)
};
Box2D.inherit(g,Box2D.Dynamics.Controllers.b2Controller);
g.prototype.__super=Box2D.Dynamics.Controllers.b2Controller.prototype;

g.b2ConstantAccelController=function(){
Box2D.Dynamics.Controllers.b2Controller.b2Controller.apply(this,arguments);
this.A=new d(0,0)
};
g.prototype.Step=function(b){
b=new d(this.A.x*b.dt,this.A.y*b.dt);
for(var c=this.m_bodyList;
c;
c=c.nextBody){
var e=c.body;
e.IsAwake()&&e.SetLinearVelocity(new d(e.GetLinearVelocity().x+b.x,e.GetLinearVelocity().y+b.y))
}
};
Box2D.inherit(q,Box2D.Dynamics.Controllers.b2Controller);
q.prototype.__super=Box2D.Dynamics.Controllers.b2Controller.prototype;
q.b2ConstantForceController=
function(){
Box2D.Dynamics.Controllers.b2Controller.b2Controller.apply(this,arguments);
this.F=new d(0,0)
};
q.prototype.Step=function(){
for(var b=this.m_bodyList;
b;
b=b.nextBody){
var c=b.body;
c.IsAwake()&&c.ApplyForce(this.F,c.GetWorldCenter())
}
};
n.b2Controller=function(){

};
n.prototype.Step=function(){

};
n.prototype.Draw=function(){

};
n.prototype.AddBody=function(b){
var c=new j;
c.controller=this;
c.body=b;
c.nextBody=this.m_bodyList;
c.prevBody=null;
this.m_bodyList=c;
c.nextBody&&(c.nextBody.prevBody=c);
this.m_bodyCount++;

c.nextController=b.m_controllerList;
c.prevController=null;
b.m_controllerList=c;
c.nextController&&(c.nextController.prevController=c);
b.m_controllerCount++
};
n.prototype.RemoveBody=function(b){
for(var c=b.m_controllerList;
c&&c.controller!=this;
)c=c.nextController;
c.prevBody&&(c.prevBody.nextBody=c.nextBody);
c.nextBody&&(c.nextBody.prevBody=c.prevBody);
c.nextController&&(c.nextController.prevController=c.prevController);
c.prevController&&(c.prevController.nextController=c.nextController);
this.m_bodyList==
c&&(this.m_bodyList=c.nextBody);
b.m_controllerList==c&&(b.m_controllerList=c.nextController);
b.m_controllerCount--;
this.m_bodyCount--
};
n.prototype.Clear=function(){
for(;
this.m_bodyList;
)this.RemoveBody(this.m_bodyList.body)
};
n.prototype.GetNext=function(){
return this.m_next
};
n.prototype.GetWorld=function(){
return this.m_world
};
n.prototype.GetBodyList=function(){
return this.m_bodyList
};
j.b2ControllerEdge=function(){

};
Box2D.inherit(x,Box2D.Dynamics.Controllers.b2Controller);
x.prototype.__super=Box2D.Dynamics.Controllers.b2Controller.prototype;

x.b2GravityController=function(){
Box2D.Dynamics.Controllers.b2Controller.b2Controller.apply(this,arguments);
this.G=1;
this.invSqr=!0
};
x.prototype.Step=function(){
var b=null,c=null,e=null,f=0,g=null,j=null,n=null,q=0,u=0,x=0;
if(this.invSqr)for(b=this.m_bodyList;
b;
b=b.nextBody){
c=b.body;
e=c.GetWorldCenter();
f=c.GetMass();
for(g=this.m_bodyList;
g!=b;
g=g.nextBody)j=g.body,n=j.GetWorldCenter(),q=n.x-e.x,u=n.y-e.y,x=q*q+u*u,x<Number.MIN_VALUE||(q=new d(q,u),q.Multiply(this.G/x/Math.sqrt(x)*f*j.GetMass()),
c.IsAwake()&&c.ApplyForce(q,e),q.Multiply(-1),j.IsAwake()&&j.ApplyForce(q,n))
}else for(b=this.m_bodyList;
b;
b=b.nextBody){
c=b.body;
e=c.GetWorldCenter();
f=c.GetMass();
for(g=this.m_bodyList;
g!=b;
g=g.nextBody)j=g.body,n=j.GetWorldCenter(),q=n.x-e.x,u=n.y-e.y,x=q*q+u*u,x<Number.MIN_VALUE||(q=new d(q,u),q.Multiply(this.G/x*f*j.GetMass()),c.IsAwake()&&c.ApplyForce(q,e),q.Multiply(-1),j.IsAwake()&&j.ApplyForce(q,n))
}
};
Box2D.inherit(u,Box2D.Dynamics.Controllers.b2Controller);
u.prototype.__super=Box2D.Dynamics.Controllers.b2Controller.prototype;

u.b2TensorDampingController=function(){
Box2D.Dynamics.Controllers.b2Controller.b2Controller.apply(this,arguments);
this.T=new b;
this.maxTimestep=0
};
u.prototype.SetAxisAligned=function(b,c){
void 0===b&&(b=0);
void 0===c&&(c=0);
this.T.col1.x=-b;
this.T.col1.y=0;
this.T.col2.x=0;
this.T.col2.y=-c;
this.maxTimestep=0<b||0<c?1/Math.max(b,c):0
};
u.prototype.Step=function(b){
b=b.dt;
if(!(b<=Number.MIN_VALUE)){
b>this.maxTimestep&&0<this.maxTimestep&&(b=this.maxTimestep);
for(var e=this.m_bodyList;
e;
e=e.nextBody){
var f=
e.body;
if(f.IsAwake()){
var g=f.GetWorldVector(c.MulMV(this.T,f.GetLocalVector(f.GetLinearVelocity())));
f.SetLinearVelocity(new d(f.GetLinearVelocity().x+g.x*b,f.GetLinearVelocity().y+g.y*b))
}
}
}
}
})();

(function(){
var b=Box2D.Common.b2Settings,c=Box2D.Common.Math.b2Mat22,d=Box2D.Common.Math.b2Mat33,e=Box2D.Common.Math.b2Math,f=Box2D.Common.Math.b2Vec2,g=Box2D.Common.Math.b2Vec3,q=Box2D.Dynamics.Joints.b2DistanceJoint,n=Box2D.Dynamics.Joints.b2DistanceJointDef,j=Box2D.Dynamics.Joints.b2FrictionJoint,x=Box2D.Dynamics.Joints.b2FrictionJointDef,u=Box2D.Dynamics.Joints.b2GearJoint,y=Box2D.Dynamics.Joints.b2GearJointDef,z=Box2D.Dynamics.Joints.b2Jacobian,A=Box2D.Dynamics.Joints.b2Joint,F=Box2D.Dynamics.Joints.b2JointDef,
G=Box2D.Dynamics.Joints.b2JointEdge,t=Box2D.Dynamics.Joints.b2LineJoint,J=Box2D.Dynamics.Joints.b2LineJointDef,C=Box2D.Dynamics.Joints.b2MouseJoint,O=Box2D.Dynamics.Joints.b2MouseJointDef,K=Box2D.Dynamics.Joints.b2PrismaticJoint,P=Box2D.Dynamics.Joints.b2PrismaticJointDef,I=Box2D.Dynamics.Joints.b2PulleyJoint,U=Box2D.Dynamics.Joints.b2PulleyJointDef,N=Box2D.Dynamics.Joints.b2RevoluteJoint,Q=Box2D.Dynamics.Joints.b2RevoluteJointDef,X=Box2D.Dynamics.Joints.b2WeldJoint,R=Box2D.Dynamics.Joints.b2WeldJointDef;

Box2D.inherit(q,Box2D.Dynamics.Joints.b2Joint);
q.prototype.__super=Box2D.Dynamics.Joints.b2Joint.prototype;
q.b2DistanceJoint=function(){
Box2D.Dynamics.Joints.b2Joint.b2Joint.apply(this,arguments);
this.m_localAnchor1=new f;
this.m_localAnchor2=new f;
this.m_u=new f
};
q.prototype.GetAnchorA=function(){
return this.m_bodyA.GetWorldPoint(this.m_localAnchor1)
};
q.prototype.GetAnchorB=function(){
return this.m_bodyB.GetWorldPoint(this.m_localAnchor2)
};
q.prototype.GetReactionForce=function(b){
void 0===b&&(b=0);

return new f(b*this.m_impulse*this.m_u.x,b*this.m_impulse*this.m_u.y)
};
q.prototype.GetReactionTorque=function(){
return 0
};
q.prototype.GetLength=function(){
return this.m_length
};
q.prototype.SetLength=function(b){
void 0===b&&(b=0);
this.m_length=b
};
q.prototype.GetFrequency=function(){
return this.m_frequencyHz
};
q.prototype.SetFrequency=function(b){
void 0===b&&(b=0);
this.m_frequencyHz=b
};
q.prototype.GetDampingRatio=function(){
return this.m_dampingRatio
};
q.prototype.SetDampingRatio=function(b){
void 0===
b&&(b=0);
this.m_dampingRatio=b
};
q.prototype.b2DistanceJoint=function(b){
this.__super.b2Joint.call(this,b);
this.m_localAnchor1.SetV(b.localAnchorA);
this.m_localAnchor2.SetV(b.localAnchorB);
this.m_length=b.length;
this.m_frequencyHz=b.frequencyHz;
this.m_dampingRatio=b.dampingRatio;
this.m_bias=this.m_gamma=this.m_impulse=0
};
q.prototype.InitVelocityConstraints=function(c){
var d,e=0,f=this.m_bodyA,g=this.m_bodyB;
d=f.m_xf.R;
var j=this.m_localAnchor1.x-f.m_sweep.localCenter.x,n=this.m_localAnchor1.y-f.m_sweep.localCenter.y,
e=d.col1.x*j+d.col2.x*n,n=d.col1.y*j+d.col2.y*n,j=e;
d=g.m_xf.R;
var l=this.m_localAnchor2.x-g.m_sweep.localCenter.x,s=this.m_localAnchor2.y-g.m_sweep.localCenter.y,e=d.col1.x*l+d.col2.x*s,s=d.col1.y*l+d.col2.y*s,l=e;
this.m_u.x=g.m_sweep.c.x+l-f.m_sweep.c.x-j;
this.m_u.y=g.m_sweep.c.y+s-f.m_sweep.c.y-n;
e=Math.sqrt(this.m_u.x*this.m_u.x+this.m_u.y*this.m_u.y);
e>b.b2_linearSlop?this.m_u.Multiply(1/e):this.m_u.SetZero();
d=j*this.m_u.y-n*this.m_u.x;
var q=l*this.m_u.y-s*this.m_u.x;
d=f.m_invMass+f.m_invI*
d*d+g.m_invMass+g.m_invI*q*q;
this.m_mass=0!=d?1/d:0;
if(0<this.m_frequencyHz){
var e=e-this.m_length,q=2*Math.PI*this.m_frequencyHz,r=this.m_mass*q*q;
this.m_gamma=c.dt*(2*this.m_mass*this.m_dampingRatio*q+c.dt*r);
this.m_gamma=0!=this.m_gamma?1/this.m_gamma:0;
this.m_bias=e*c.dt*r*this.m_gamma;
this.m_mass=d+this.m_gamma;
this.m_mass=0!=this.m_mass?1/this.m_mass:0
}c.warmStarting?(this.m_impulse*=c.dtRatio,c=this.m_impulse*this.m_u.x,d=this.m_impulse*this.m_u.y,f.m_linearVelocity.x-=f.m_invMass*c,f.m_linearVelocity.y-=
f.m_invMass*d,f.m_angularVelocity-=f.m_invI*(j*d-n*c),g.m_linearVelocity.x+=g.m_invMass*c,g.m_linearVelocity.y+=g.m_invMass*d,g.m_angularVelocity+=g.m_invI*(l*d-s*c)):this.m_impulse=0
};
q.prototype.SolveVelocityConstraints=function(){
var b,c=this.m_bodyA,d=this.m_bodyB;
b=c.m_xf.R;
var e=this.m_localAnchor1.x-c.m_sweep.localCenter.x,f=this.m_localAnchor1.y-c.m_sweep.localCenter.y,g=b.col1.x*e+b.col2.x*f,f=b.col1.y*e+b.col2.y*f,e=g;
b=d.m_xf.R;
var j=this.m_localAnchor2.x-d.m_sweep.localCenter.x,l=this.m_localAnchor2.y-
d.m_sweep.localCenter.y,g=b.col1.x*j+b.col2.x*l,l=b.col1.y*j+b.col2.y*l,j=g,g=-this.m_mass*(this.m_u.x*(d.m_linearVelocity.x+-d.m_angularVelocity*l-(c.m_linearVelocity.x+-c.m_angularVelocity*f))+this.m_u.y*(d.m_linearVelocity.y+d.m_angularVelocity*j-(c.m_linearVelocity.y+c.m_angularVelocity*e))+this.m_bias+this.m_gamma*this.m_impulse);
this.m_impulse+=g;
b=g*this.m_u.x;
g*=this.m_u.y;
c.m_linearVelocity.x-=c.m_invMass*b;
c.m_linearVelocity.y-=c.m_invMass*g;
c.m_angularVelocity-=c.m_invI*(e*g-f*b);
d.m_linearVelocity.x+=
d.m_invMass*b;
d.m_linearVelocity.y+=d.m_invMass*g;
d.m_angularVelocity+=d.m_invI*(j*g-l*b)
};
q.prototype.SolvePositionConstraints=function(){
var c;
if(0<this.m_frequencyHz)return!0;
var d=this.m_bodyA,f=this.m_bodyB;
c=d.m_xf.R;
var g=this.m_localAnchor1.x-d.m_sweep.localCenter.x,j=this.m_localAnchor1.y-d.m_sweep.localCenter.y,n=c.col1.x*g+c.col2.x*j,j=c.col1.y*g+c.col2.y*j,g=n;
c=f.m_xf.R;
var q=this.m_localAnchor2.x-f.m_sweep.localCenter.x,l=this.m_localAnchor2.y-f.m_sweep.localCenter.y,n=c.col1.x*q+c.col2.x*
l,l=c.col1.y*q+c.col2.y*l,q=n,n=f.m_sweep.c.x+q-d.m_sweep.c.x-g,s=f.m_sweep.c.y+l-d.m_sweep.c.y-j;
c=Math.sqrt(n*n+s*s);
n/=c;
s/=c;
c-=this.m_length;
c=e.Clamp(c,-b.b2_maxLinearCorrection,b.b2_maxLinearCorrection);
var t=-this.m_mass*c;
this.m_u.Set(n,s);
n=t*this.m_u.x;
s=t*this.m_u.y;
d.m_sweep.c.x-=d.m_invMass*n;
d.m_sweep.c.y-=d.m_invMass*s;
d.m_sweep.a-=d.m_invI*(g*s-j*n);
f.m_sweep.c.x+=f.m_invMass*n;
f.m_sweep.c.y+=f.m_invMass*s;
f.m_sweep.a+=f.m_invI*(q*s-l*n);
d.SynchronizeTransform();
f.SynchronizeTransform();

return e.Abs(c)<b.b2_linearSlop
};
Box2D.inherit(n,Box2D.Dynamics.Joints.b2JointDef);
n.prototype.__super=Box2D.Dynamics.Joints.b2JointDef.prototype;
n.b2DistanceJointDef=function(){
Box2D.Dynamics.Joints.b2JointDef.b2JointDef.apply(this,arguments);
this.localAnchorA=new f;
this.localAnchorB=new f
};
n.prototype.b2DistanceJointDef=function(){
this.__super.b2JointDef.call(this);
this.type=A.e_distanceJoint;
this.length=1;
this.dampingRatio=this.frequencyHz=0
};
n.prototype.Initialize=function(b,c,d,e){
this.bodyA=
b;
this.bodyB=c;
this.localAnchorA.SetV(this.bodyA.GetLocalPoint(d));
this.localAnchorB.SetV(this.bodyB.GetLocalPoint(e));
b=e.x-d.x;
d=e.y-d.y;
this.length=Math.sqrt(b*b+d*d);
this.dampingRatio=this.frequencyHz=0
};
Box2D.inherit(j,Box2D.Dynamics.Joints.b2Joint);
j.prototype.__super=Box2D.Dynamics.Joints.b2Joint.prototype;
j.b2FrictionJoint=function(){
Box2D.Dynamics.Joints.b2Joint.b2Joint.apply(this,arguments);
this.m_localAnchorA=new f;
this.m_localAnchorB=new f;
this.m_linearMass=new c;
this.m_linearImpulse=
new f
};
j.prototype.GetAnchorA=function(){
return this.m_bodyA.GetWorldPoint(this.m_localAnchorA)
};
j.prototype.GetAnchorB=function(){
return this.m_bodyB.GetWorldPoint(this.m_localAnchorB)
};
j.prototype.GetReactionForce=function(b){
void 0===b&&(b=0);
return new f(b*this.m_linearImpulse.x,b*this.m_linearImpulse.y)
};
j.prototype.GetReactionTorque=function(b){
void 0===b&&(b=0);
return b*this.m_angularImpulse
};
j.prototype.SetMaxForce=function(b){
void 0===b&&(b=0);
this.m_maxForce=b
};
j.prototype.GetMaxForce=function(){
return this.m_maxForce
};

j.prototype.SetMaxTorque=function(b){
void 0===b&&(b=0);
this.m_maxTorque=b
};
j.prototype.GetMaxTorque=function(){
return this.m_maxTorque
};
j.prototype.b2FrictionJoint=function(b){
this.__super.b2Joint.call(this,b);
this.m_localAnchorA.SetV(b.localAnchorA);
this.m_localAnchorB.SetV(b.localAnchorB);
this.m_linearMass.SetZero();
this.m_angularMass=0;
this.m_linearImpulse.SetZero();
this.m_angularImpulse=0;
this.m_maxForce=b.maxForce;
this.m_maxTorque=b.maxTorque
};
j.prototype.InitVelocityConstraints=function(b){
var d,
e=0,f=this.m_bodyA,g=this.m_bodyB;
d=f.m_xf.R;
var j=this.m_localAnchorA.x-f.m_sweep.localCenter.x,n=this.m_localAnchorA.y-f.m_sweep.localCenter.y,e=d.col1.x*j+d.col2.x*n,n=d.col1.y*j+d.col2.y*n,j=e;
d=g.m_xf.R;
var l=this.m_localAnchorB.x-g.m_sweep.localCenter.x,s=this.m_localAnchorB.y-g.m_sweep.localCenter.y,e=d.col1.x*l+d.col2.x*s,s=d.col1.y*l+d.col2.y*s,l=e;
d=f.m_invMass;
var e=g.m_invMass,q=f.m_invI,r=g.m_invI,t=new c;
t.col1.x=d+e;
t.col2.x=0;
t.col1.y=0;
t.col2.y=d+e;
t.col1.x+=q*n*n;
t.col2.x+=-q*j*
n;
t.col1.y+=-q*j*n;
t.col2.y+=q*j*j;
t.col1.x+=r*s*s;
t.col2.x+=-r*l*s;
t.col1.y+=-r*l*s;
t.col2.y+=r*l*l;
t.GetInverse(this.m_linearMass);
this.m_angularMass=q+r;
0<this.m_angularMass&&(this.m_angularMass=1/this.m_angularMass);
b.warmStarting?(this.m_linearImpulse.x*=b.dtRatio,this.m_linearImpulse.y*=b.dtRatio,this.m_angularImpulse*=b.dtRatio,b=this.m_linearImpulse,f.m_linearVelocity.x-=d*b.x,f.m_linearVelocity.y-=d*b.y,f.m_angularVelocity-=q*(j*b.y-n*b.x+this.m_angularImpulse),g.m_linearVelocity.x+=e*b.x,
g.m_linearVelocity.y+=e*b.y,g.m_angularVelocity+=r*(l*b.y-s*b.x+this.m_angularImpulse)):(this.m_linearImpulse.SetZero(),this.m_angularImpulse=0)
};
j.prototype.SolveVelocityConstraints=function(b){
var c,d=0,g=this.m_bodyA,j=this.m_bodyB,n=g.m_linearVelocity,q=g.m_angularVelocity,l=j.m_linearVelocity,s=j.m_angularVelocity,t=g.m_invMass,r=j.m_invMass,u=g.m_invI,x=j.m_invI;
c=g.m_xf.R;
var y=this.m_localAnchorA.x-g.m_sweep.localCenter.x,z=this.m_localAnchorA.y-g.m_sweep.localCenter.y,d=c.col1.x*y+c.col2.x*
z,z=c.col1.y*y+c.col2.y*z,y=d;
c=j.m_xf.R;
var A=this.m_localAnchorB.x-j.m_sweep.localCenter.x,m=this.m_localAnchorB.y-j.m_sweep.localCenter.y,d=c.col1.x*A+c.col2.x*m,m=c.col1.y*A+c.col2.y*m,A=d,d=-this.m_angularMass*(s-q),C=this.m_angularImpulse;
c=b.dt*this.m_maxTorque;
this.m_angularImpulse=e.Clamp(this.m_angularImpulse+d,-c,c);
d=this.m_angularImpulse-C;
q-=u*d;
s+=x*d;
c=e.MulMV(this.m_linearMass,new f(-(l.x-s*m-n.x+q*z),-(l.y+s*A-n.y-q*y)));
d=this.m_linearImpulse.Copy();
this.m_linearImpulse.Add(c);

c=b.dt*this.m_maxForce;
this.m_linearImpulse.LengthSquared()>c*c&&(this.m_linearImpulse.Normalize(),this.m_linearImpulse.Multiply(c));
c=e.SubtractVV(this.m_linearImpulse,d);
n.x-=t*c.x;
n.y-=t*c.y;
q-=u*(y*c.y-z*c.x);
l.x+=r*c.x;
l.y+=r*c.y;
s+=x*(A*c.y-m*c.x);
g.m_angularVelocity=q;
j.m_angularVelocity=s
};
j.prototype.SolvePositionConstraints=function(){
return!0
};
Box2D.inherit(x,Box2D.Dynamics.Joints.b2JointDef);
x.prototype.__super=Box2D.Dynamics.Joints.b2JointDef.prototype;
x.b2FrictionJointDef=function(){
Box2D.Dynamics.Joints.b2JointDef.b2JointDef.apply(this,
arguments);
this.localAnchorA=new f;
this.localAnchorB=new f
};
x.prototype.b2FrictionJointDef=function(){
this.__super.b2JointDef.call(this);
this.type=A.e_frictionJoint;
this.maxTorque=this.maxForce=0
};
x.prototype.Initialize=function(b,c,d){
this.bodyA=b;
this.bodyB=c;
this.localAnchorA.SetV(this.bodyA.GetLocalPoint(d));
this.localAnchorB.SetV(this.bodyB.GetLocalPoint(d))
};
Box2D.inherit(u,Box2D.Dynamics.Joints.b2Joint);
u.prototype.__super=Box2D.Dynamics.Joints.b2Joint.prototype;
u.b2GearJoint=function(){
Box2D.Dynamics.Joints.b2Joint.b2Joint.apply(this,
arguments);
this.m_groundAnchor1=new f;
this.m_groundAnchor2=new f;
this.m_localAnchor1=new f;
this.m_localAnchor2=new f;
this.m_J=new z
};
u.prototype.GetAnchorA=function(){
return this.m_bodyA.GetWorldPoint(this.m_localAnchor1)
};
u.prototype.GetAnchorB=function(){
return this.m_bodyB.GetWorldPoint(this.m_localAnchor2)
};
u.prototype.GetReactionForce=function(b){
void 0===b&&(b=0);
return new f(b*this.m_impulse*this.m_J.linearB.x,b*this.m_impulse*this.m_J.linearB.y)
};
u.prototype.GetReactionTorque=function(b){
void 0===
b&&(b=0);
var c=this.m_bodyB.m_xf.R,d=this.m_localAnchor1.x-this.m_bodyB.m_sweep.localCenter.x,e=this.m_localAnchor1.y-this.m_bodyB.m_sweep.localCenter.y,f=c.col1.x*d+c.col2.x*e,e=c.col1.y*d+c.col2.y*e;
return b*(this.m_impulse*this.m_J.angularB-f*this.m_impulse*this.m_J.linearB.y+e*this.m_impulse*this.m_J.linearB.x)
};
u.prototype.GetRatio=function(){
return this.m_ratio
};
u.prototype.SetRatio=function(b){
void 0===b&&(b=0);
this.m_ratio=b
};
u.prototype.b2GearJoint=function(b){
this.__super.b2Joint.call(this,
b);
var c=parseInt(b.joint1.m_type),d=parseInt(b.joint2.m_type);
this.m_prismatic2=this.m_revolute2=this.m_prismatic1=this.m_revolute1=null;
var e=0,f=0;
this.m_ground1=b.joint1.GetBodyA();
this.m_bodyA=b.joint1.GetBodyB();
c==A.e_revoluteJoint?(this.m_revolute1=b.joint1 instanceof N?b.joint1:null,this.m_groundAnchor1.SetV(this.m_revolute1.m_localAnchor1),this.m_localAnchor1.SetV(this.m_revolute1.m_localAnchor2),e=this.m_revolute1.GetJointAngle()):(this.m_prismatic1=b.joint1 instanceof K?b.joint1:null,
this.m_groundAnchor1.SetV(this.m_prismatic1.m_localAnchor1),this.m_localAnchor1.SetV(this.m_prismatic1.m_localAnchor2),e=this.m_prismatic1.GetJointTranslation());
this.m_ground2=b.joint2.GetBodyA();
this.m_bodyB=b.joint2.GetBodyB();
d==A.e_revoluteJoint?(this.m_revolute2=b.joint2 instanceof N?b.joint2:null,this.m_groundAnchor2.SetV(this.m_revolute2.m_localAnchor1),this.m_localAnchor2.SetV(this.m_revolute2.m_localAnchor2),f=this.m_revolute2.GetJointAngle()):(this.m_prismatic2=b.joint2 instanceof K?b.joint2:
null,this.m_groundAnchor2.SetV(this.m_prismatic2.m_localAnchor1),this.m_localAnchor2.SetV(this.m_prismatic2.m_localAnchor2),f=this.m_prismatic2.GetJointTranslation());
this.m_ratio=b.ratio;
this.m_constant=e+this.m_ratio*f;
this.m_impulse=0
};
u.prototype.InitVelocityConstraints=function(b){
var c=this.m_ground1,d=this.m_ground2,e=this.m_bodyA,f=this.m_bodyB,g=0,j=0,l=0,n=0,q=0,r=0;
this.m_J.SetZero();
this.m_revolute1?(this.m_J.angularA=-1,r+=e.m_invI):(c=c.m_xf.R,j=this.m_prismatic1.m_localXAxis1,g=c.col1.x*
j.x+c.col2.x*j.y,j=c.col1.y*j.x+c.col2.y*j.y,c=e.m_xf.R,l=this.m_localAnchor1.x-e.m_sweep.localCenter.x,n=this.m_localAnchor1.y-e.m_sweep.localCenter.y,q=c.col1.x*l+c.col2.x*n,n=c.col1.y*l+c.col2.y*n,l=q*j-n*g,this.m_J.linearA.Set(-g,-j),this.m_J.angularA=-l,r+=e.m_invMass+e.m_invI*l*l);
this.m_revolute2?(this.m_J.angularB=-this.m_ratio,r+=this.m_ratio*this.m_ratio*f.m_invI):(c=d.m_xf.R,j=this.m_prismatic2.m_localXAxis1,g=c.col1.x*j.x+c.col2.x*j.y,j=c.col1.y*j.x+c.col2.y*j.y,c=f.m_xf.R,l=this.m_localAnchor2.x-
f.m_sweep.localCenter.x,n=this.m_localAnchor2.y-f.m_sweep.localCenter.y,q=c.col1.x*l+c.col2.x*n,n=c.col1.y*l+c.col2.y*n,l=q*j-n*g,this.m_J.linearB.Set(-this.m_ratio*g,-this.m_ratio*j),this.m_J.angularB=-this.m_ratio*l,r+=this.m_ratio*this.m_ratio*(f.m_invMass+f.m_invI*l*l));
this.m_mass=0<r?1/r:0;
b.warmStarting?(e.m_linearVelocity.x+=e.m_invMass*this.m_impulse*this.m_J.linearA.x,e.m_linearVelocity.y+=e.m_invMass*this.m_impulse*this.m_J.linearA.y,e.m_angularVelocity+=e.m_invI*this.m_impulse*this.m_J.angularA,
f.m_linearVelocity.x+=f.m_invMass*this.m_impulse*this.m_J.linearB.x,f.m_linearVelocity.y+=f.m_invMass*this.m_impulse*this.m_J.linearB.y,f.m_angularVelocity+=f.m_invI*this.m_impulse*this.m_J.angularB):this.m_impulse=0
};
u.prototype.SolveVelocityConstraints=function(){
var b=this.m_bodyA,c=this.m_bodyB,d=-this.m_mass*this.m_J.Compute(b.m_linearVelocity,b.m_angularVelocity,c.m_linearVelocity,c.m_angularVelocity);
this.m_impulse+=d;
b.m_linearVelocity.x+=b.m_invMass*d*this.m_J.linearA.x;
b.m_linearVelocity.y+=
b.m_invMass*d*this.m_J.linearA.y;
b.m_angularVelocity+=b.m_invI*d*this.m_J.angularA;
c.m_linearVelocity.x+=c.m_invMass*d*this.m_J.linearB.x;
c.m_linearVelocity.y+=c.m_invMass*d*this.m_J.linearB.y;
c.m_angularVelocity+=c.m_invI*d*this.m_J.angularB
};
u.prototype.SolvePositionConstraints=function(){
var c=this.m_bodyA,d=this.m_bodyB,e=0,f=0,e=this.m_revolute1?this.m_revolute1.GetJointAngle():this.m_prismatic1.GetJointTranslation(),f=this.m_revolute2?this.m_revolute2.GetJointAngle():this.m_prismatic2.GetJointTranslation(),
e=-this.m_mass*(this.m_constant-(e+this.m_ratio*f));
c.m_sweep.c.x+=c.m_invMass*e*this.m_J.linearA.x;
c.m_sweep.c.y+=c.m_invMass*e*this.m_J.linearA.y;
c.m_sweep.a+=c.m_invI*e*this.m_J.angularA;
d.m_sweep.c.x+=d.m_invMass*e*this.m_J.linearB.x;
d.m_sweep.c.y+=d.m_invMass*e*this.m_J.linearB.y;
d.m_sweep.a+=d.m_invI*e*this.m_J.angularB;
c.SynchronizeTransform();
d.SynchronizeTransform();
return 0<b.b2_linearSlop
};
Box2D.inherit(y,Box2D.Dynamics.Joints.b2JointDef);
y.prototype.__super=Box2D.Dynamics.Joints.b2JointDef.prototype;

y.b2GearJointDef=function(){
Box2D.Dynamics.Joints.b2JointDef.b2JointDef.apply(this,arguments)
};
y.prototype.b2GearJointDef=function(){
this.__super.b2JointDef.call(this);
this.type=A.e_gearJoint;
this.joint2=this.joint1=null;
this.ratio=1
};
z.b2Jacobian=function(){
this.linearA=new f;
this.linearB=new f
};
z.prototype.SetZero=function(){
this.linearA.SetZero();
this.angularA=0;
this.linearB.SetZero();
this.angularB=0
};
z.prototype.Set=function(b,c,d,e){
void 0===c&&(c=0);
void 0===e&&(e=0);
this.linearA.SetV(b);
this.angularA=
c;
this.linearB.SetV(d);
this.angularB=e
};
z.prototype.Compute=function(b,c,d,e){
void 0===c&&(c=0);
void 0===e&&(e=0);
return this.linearA.x*b.x+this.linearA.y*b.y+this.angularA*c+(this.linearB.x*d.x+this.linearB.y*d.y)+this.angularB*e
};
A.b2Joint=function(){
this.m_edgeA=new G;
this.m_edgeB=new G;
this.m_localCenterA=new f;
this.m_localCenterB=new f
};
A.prototype.GetType=function(){
return this.m_type
};
A.prototype.GetAnchorA=function(){
return null
};
A.prototype.GetAnchorB=function(){
return null
};
A.prototype.GetReactionForce=
function(){
return null
};
A.prototype.GetReactionTorque=function(){
return 0
};
A.prototype.GetBodyA=function(){
return this.m_bodyA
};
A.prototype.GetBodyB=function(){
return this.m_bodyB
};
A.prototype.GetNext=function(){
return this.m_next
};
A.prototype.GetUserData=function(){
return this.m_userData
};
A.prototype.SetUserData=function(b){
this.m_userData=b
};
A.prototype.IsActive=function(){
return this.m_bodyA.IsActive()&&this.m_bodyB.IsActive()
};
A.Create=function(b){
var c=null;
switch(b.type){
case A.e_distanceJoint:c=
new q(b instanceof n?b:null);
break;
case A.e_mouseJoint:c=new C(b instanceof O?b:null);
break;
case A.e_prismaticJoint:c=new K(b instanceof P?b:null);
break;
case A.e_revoluteJoint:c=new N(b instanceof Q?b:null);
break;
case A.e_pulleyJoint:c=new I(b instanceof U?b:null);
break;
case A.e_gearJoint:c=new u(b instanceof y?b:null);
break;
case A.e_lineJoint:c=new t(b instanceof J?b:null);
break;
case A.e_weldJoint:c=new X(b instanceof R?b:null);
break;
case A.e_frictionJoint:c=new j(b instanceof x?b:null)
}return c
};

A.Destroy=function(){

};
A.prototype.b2Joint=function(c){
b.b2Assert(c.bodyA!=c.bodyB);
this.m_type=c.type;
this.m_next=this.m_prev=null;
this.m_bodyA=c.bodyA;
this.m_bodyB=c.bodyB;
this.m_collideConnected=c.collideConnected;
this.m_islandFlag=!1;
this.m_userData=c.userData
};
A.prototype.InitVelocityConstraints=function(){

};
A.prototype.SolveVelocityConstraints=function(){

};
A.prototype.FinalizeVelocityConstraints=function(){

};
A.prototype.SolvePositionConstraints=function(){
return!1
};
Box2D.postDefs.push(function(){
Box2D.Dynamics.Joints.b2Joint.e_unknownJoint=
0;
Box2D.Dynamics.Joints.b2Joint.e_revoluteJoint=1;
Box2D.Dynamics.Joints.b2Joint.e_prismaticJoint=2;
Box2D.Dynamics.Joints.b2Joint.e_distanceJoint=3;
Box2D.Dynamics.Joints.b2Joint.e_pulleyJoint=4;
Box2D.Dynamics.Joints.b2Joint.e_mouseJoint=5;
Box2D.Dynamics.Joints.b2Joint.e_gearJoint=6;
Box2D.Dynamics.Joints.b2Joint.e_lineJoint=7;
Box2D.Dynamics.Joints.b2Joint.e_weldJoint=8;
Box2D.Dynamics.Joints.b2Joint.e_frictionJoint=9;
Box2D.Dynamics.Joints.b2Joint.e_inactiveLimit=0;
Box2D.Dynamics.Joints.b2Joint.e_atLowerLimit=
1;
Box2D.Dynamics.Joints.b2Joint.e_atUpperLimit=2;
Box2D.Dynamics.Joints.b2Joint.e_equalLimits=3
});
F.b2JointDef=function(){

};
F.prototype.b2JointDef=function(){
this.type=A.e_unknownJoint;
this.bodyB=this.bodyA=this.userData=null;
this.collideConnected=!1
};
G.b2JointEdge=function(){

};
Box2D.inherit(t,Box2D.Dynamics.Joints.b2Joint);
t.prototype.__super=Box2D.Dynamics.Joints.b2Joint.prototype;
t.b2LineJoint=function(){
Box2D.Dynamics.Joints.b2Joint.b2Joint.apply(this,arguments);
this.m_localAnchor1=new f;
this.m_localAnchor2=
new f;
this.m_localXAxis1=new f;
this.m_localYAxis1=new f;
this.m_axis=new f;
this.m_perp=new f;
this.m_K=new c;
this.m_impulse=new f
};
t.prototype.GetAnchorA=function(){
return this.m_bodyA.GetWorldPoint(this.m_localAnchor1)
};
t.prototype.GetAnchorB=function(){
return this.m_bodyB.GetWorldPoint(this.m_localAnchor2)
};
t.prototype.GetReactionForce=function(b){
void 0===b&&(b=0);
return new f(b*(this.m_impulse.x*this.m_perp.x+(this.m_motorImpulse+this.m_impulse.y)*this.m_axis.x),b*(this.m_impulse.x*this.m_perp.y+
(this.m_motorImpulse+this.m_impulse.y)*this.m_axis.y))
};
t.prototype.GetReactionTorque=function(b){
void 0===b&&(b=0);
return b*this.m_impulse.y
};
t.prototype.GetJointTranslation=function(){
var b=this.m_bodyA,c=this.m_bodyB,d=b.GetWorldPoint(this.m_localAnchor1),e=c.GetWorldPoint(this.m_localAnchor2),c=e.x-d.x,d=e.y-d.y,b=b.GetWorldVector(this.m_localXAxis1);
return b.x*c+b.y*d
};
t.prototype.GetJointSpeed=function(){
var b=this.m_bodyA,c=this.m_bodyB,d;
d=b.m_xf.R;
var e=this.m_localAnchor1.x-b.m_sweep.localCenter.x,
f=this.m_localAnchor1.y-b.m_sweep.localCenter.y,g=d.col1.x*e+d.col2.x*f,f=d.col1.y*e+d.col2.y*f,e=g;
d=c.m_xf.R;
var j=this.m_localAnchor2.x-c.m_sweep.localCenter.x,l=this.m_localAnchor2.y-c.m_sweep.localCenter.y,g=d.col1.x*j+d.col2.x*l,l=d.col1.y*j+d.col2.y*l,j=g;
d=c.m_sweep.c.x+j-(b.m_sweep.c.x+e);
var g=c.m_sweep.c.y+l-(b.m_sweep.c.y+f),n=b.GetWorldVector(this.m_localXAxis1),q=b.m_linearVelocity,r=c.m_linearVelocity,b=b.m_angularVelocity,c=c.m_angularVelocity;
return d*-b*n.y+g*b*n.x+(n.x*(r.x+-c*
l-q.x- -b*f)+n.y*(r.y+c*j-q.y-b*e))
};
t.prototype.IsLimitEnabled=function(){
return this.m_enableLimit
};
t.prototype.EnableLimit=function(b){
this.m_bodyA.SetAwake(!0);
this.m_bodyB.SetAwake(!0);
this.m_enableLimit=b
};
t.prototype.GetLowerLimit=function(){
return this.m_lowerTranslation
};
t.prototype.GetUpperLimit=function(){
return this.m_upperTranslation
};
t.prototype.SetLimits=function(b,c){
void 0===b&&(b=0);
void 0===c&&(c=0);
this.m_bodyA.SetAwake(!0);
this.m_bodyB.SetAwake(!0);
this.m_lowerTranslation=b;
this.m_upperTranslation=
c
};
t.prototype.IsMotorEnabled=function(){
return this.m_enableMotor
};
t.prototype.EnableMotor=function(b){
this.m_bodyA.SetAwake(!0);
this.m_bodyB.SetAwake(!0);
this.m_enableMotor=b
};
t.prototype.SetMotorSpeed=function(b){
void 0===b&&(b=0);
this.m_bodyA.SetAwake(!0);
this.m_bodyB.SetAwake(!0);
this.m_motorSpeed=b
};
t.prototype.GetMotorSpeed=function(){
return this.m_motorSpeed
};
t.prototype.SetMaxMotorForce=function(b){
void 0===b&&(b=0);
this.m_bodyA.SetAwake(!0);
this.m_bodyB.SetAwake(!0);
this.m_maxMotorForce=
b
};
t.prototype.GetMaxMotorForce=function(){
return this.m_maxMotorForce
};
t.prototype.GetMotorForce=function(){
return this.m_motorImpulse
};
t.prototype.b2LineJoint=function(b){
this.__super.b2Joint.call(this,b);
this.m_localAnchor1.SetV(b.localAnchorA);
this.m_localAnchor2.SetV(b.localAnchorB);
this.m_localXAxis1.SetV(b.localAxisA);
this.m_localYAxis1.x=-this.m_localXAxis1.y;
this.m_localYAxis1.y=this.m_localXAxis1.x;
this.m_impulse.SetZero();
this.m_motorImpulse=this.m_motorMass=0;
this.m_lowerTranslation=b.lowerTranslation;

this.m_upperTranslation=b.upperTranslation;
this.m_maxMotorForce=b.maxMotorForce;
this.m_motorSpeed=b.motorSpeed;
this.m_enableLimit=b.enableLimit;
this.m_enableMotor=b.enableMotor;
this.m_limitState=A.e_inactiveLimit;
this.m_axis.SetZero();
this.m_perp.SetZero()
};
t.prototype.InitVelocityConstraints=function(c){
var d=this.m_bodyA,f=this.m_bodyB,g,j=0;
this.m_localCenterA.SetV(d.GetLocalCenter());
this.m_localCenterB.SetV(f.GetLocalCenter());
var n=d.GetTransform();
f.GetTransform();
g=d.m_xf.R;
var q=this.m_localAnchor1.x-
this.m_localCenterA.x,l=this.m_localAnchor1.y-this.m_localCenterA.y,j=g.col1.x*q+g.col2.x*l,l=g.col1.y*q+g.col2.y*l,q=j;
g=f.m_xf.R;
var s=this.m_localAnchor2.x-this.m_localCenterB.x,t=this.m_localAnchor2.y-this.m_localCenterB.y,j=g.col1.x*s+g.col2.x*t,t=g.col1.y*s+g.col2.y*t,s=j;
g=f.m_sweep.c.x+s-d.m_sweep.c.x-q;
j=f.m_sweep.c.y+t-d.m_sweep.c.y-l;
this.m_invMassA=d.m_invMass;
this.m_invMassB=f.m_invMass;
this.m_invIA=d.m_invI;
this.m_invIB=f.m_invI;
this.m_axis.SetV(e.MulMV(n.R,this.m_localXAxis1));
this.m_a1=
(g+q)*this.m_axis.y-(j+l)*this.m_axis.x;
this.m_a2=s*this.m_axis.y-t*this.m_axis.x;
this.m_motorMass=this.m_invMassA+this.m_invMassB+this.m_invIA*this.m_a1*this.m_a1+this.m_invIB*this.m_a2*this.m_a2;
this.m_motorMass=this.m_motorMass>Number.MIN_VALUE?1/this.m_motorMass:0;
this.m_perp.SetV(e.MulMV(n.R,this.m_localYAxis1));
this.m_s1=(g+q)*this.m_perp.y-(j+l)*this.m_perp.x;
this.m_s2=s*this.m_perp.y-t*this.m_perp.x;
n=this.m_invMassA;
q=this.m_invMassB;
l=this.m_invIA;
s=this.m_invIB;
this.m_K.col1.x=n+q+l*this.m_s1*
this.m_s1+s*this.m_s2*this.m_s2;
this.m_K.col1.y=l*this.m_s1*this.m_a1+s*this.m_s2*this.m_a2;
this.m_K.col2.x=this.m_K.col1.y;
this.m_K.col2.y=n+q+l*this.m_a1*this.m_a1+s*this.m_a2*this.m_a2;
this.m_enableLimit?(g=this.m_axis.x*g+this.m_axis.y*j,e.Abs(this.m_upperTranslation-this.m_lowerTranslation)<2*b.b2_linearSlop?this.m_limitState=A.e_equalLimits:g<=this.m_lowerTranslation?this.m_limitState!=A.e_atLowerLimit&&(this.m_limitState=A.e_atLowerLimit,this.m_impulse.y=0):g>=this.m_upperTranslation?this.m_limitState!=
A.e_atUpperLimit&&(this.m_limitState=A.e_atUpperLimit,this.m_impulse.y=0):(this.m_limitState=A.e_inactiveLimit,this.m_impulse.y=0)):this.m_limitState=A.e_inactiveLimit;
!1==this.m_enableMotor&&(this.m_motorImpulse=0);
c.warmStarting?(this.m_impulse.x*=c.dtRatio,this.m_impulse.y*=c.dtRatio,this.m_motorImpulse*=c.dtRatio,c=this.m_impulse.x*this.m_perp.x+(this.m_motorImpulse+this.m_impulse.y)*this.m_axis.x,g=this.m_impulse.x*this.m_perp.y+(this.m_motorImpulse+this.m_impulse.y)*this.m_axis.y,j=this.m_impulse.x*
this.m_s1+(this.m_motorImpulse+this.m_impulse.y)*this.m_a1,n=this.m_impulse.x*this.m_s2+(this.m_motorImpulse+this.m_impulse.y)*this.m_a2,d.m_linearVelocity.x-=this.m_invMassA*c,d.m_linearVelocity.y-=this.m_invMassA*g,d.m_angularVelocity-=this.m_invIA*j,f.m_linearVelocity.x+=this.m_invMassB*c,f.m_linearVelocity.y+=this.m_invMassB*g,f.m_angularVelocity+=this.m_invIB*n):(this.m_impulse.SetZero(),this.m_motorImpulse=0)
};
t.prototype.SolveVelocityConstraints=function(b){
var c=this.m_bodyA,d=this.m_bodyB,
g=c.m_linearVelocity,j=c.m_angularVelocity,n=d.m_linearVelocity,q=d.m_angularVelocity,l=0,s=0,t=0,r=0;
this.m_enableMotor&&this.m_limitState!=A.e_equalLimits&&(r=this.m_motorMass*(this.m_motorSpeed-(this.m_axis.x*(n.x-g.x)+this.m_axis.y*(n.y-g.y)+this.m_a2*q-this.m_a1*j)),l=this.m_motorImpulse,s=b.dt*this.m_maxMotorForce,this.m_motorImpulse=e.Clamp(this.m_motorImpulse+r,-s,s),r=this.m_motorImpulse-l,l=r*this.m_axis.x,s=r*this.m_axis.y,t=r*this.m_a1,r*=this.m_a2,g.x-=this.m_invMassA*l,g.y-=this.m_invMassA*
s,j-=this.m_invIA*t,n.x+=this.m_invMassB*l,n.y+=this.m_invMassB*s,q+=this.m_invIB*r);
s=this.m_perp.x*(n.x-g.x)+this.m_perp.y*(n.y-g.y)+this.m_s2*q-this.m_s1*j;
this.m_enableLimit&&this.m_limitState!=A.e_inactiveLimit?(t=this.m_axis.x*(n.x-g.x)+this.m_axis.y*(n.y-g.y)+this.m_a2*q-this.m_a1*j,l=this.m_impulse.Copy(),b=this.m_K.Solve(new f,-s,-t),this.m_impulse.Add(b),this.m_limitState==A.e_atLowerLimit?this.m_impulse.y=e.Max(this.m_impulse.y,0):this.m_limitState==A.e_atUpperLimit&&(this.m_impulse.y=
e.Min(this.m_impulse.y,0)),s=-s-(this.m_impulse.y-l.y)*this.m_K.col2.x,t=0!=this.m_K.col1.x?s/this.m_K.col1.x+l.x:l.x,this.m_impulse.x=t,b.x=this.m_impulse.x-l.x,b.y=this.m_impulse.y-l.y,l=b.x*this.m_perp.x+b.y*this.m_axis.x,s=b.x*this.m_perp.y+b.y*this.m_axis.y,t=b.x*this.m_s1+b.y*this.m_a1,r=b.x*this.m_s2+b.y*this.m_a2):(b=0!=this.m_K.col1.x?-s/this.m_K.col1.x:0,this.m_impulse.x+=b,l=b*this.m_perp.x,s=b*this.m_perp.y,t=b*this.m_s1,r=b*this.m_s2);
g.x-=this.m_invMassA*l;
g.y-=this.m_invMassA*s;
j-=
this.m_invIA*t;
n.x+=this.m_invMassB*l;
n.y+=this.m_invMassB*s;
q+=this.m_invIB*r;
c.m_linearVelocity.SetV(g);
c.m_angularVelocity=j;
d.m_linearVelocity.SetV(n);
d.m_angularVelocity=q
};
t.prototype.SolvePositionConstraints=function(){
var d=this.m_bodyA,g=this.m_bodyB,j=d.m_sweep.c,n=d.m_sweep.a,q=g.m_sweep.c,t=g.m_sweep.a,u,l=0,s=0,x=0,r=0,D=0,y=0,s=!1,z=0,A=c.FromAngle(n),x=c.FromAngle(t);
u=A;
var y=this.m_localAnchor1.x-this.m_localCenterA.x,C=this.m_localAnchor1.y-this.m_localCenterA.y,l=u.col1.x*y+u.col2.x*
C,C=u.col1.y*y+u.col2.y*C,y=l;
u=x;
x=this.m_localAnchor2.x-this.m_localCenterB.x;
r=this.m_localAnchor2.y-this.m_localCenterB.y;
l=u.col1.x*x+u.col2.x*r;
r=u.col1.y*x+u.col2.y*r;
x=l;
u=q.x+x-j.x-y;
l=q.y+r-j.y-C;
if(this.m_enableLimit){
this.m_axis=e.MulMV(A,this.m_localXAxis1);
this.m_a1=(u+y)*this.m_axis.y-(l+C)*this.m_axis.x;
this.m_a2=x*this.m_axis.y-r*this.m_axis.x;
var m=this.m_axis.x*u+this.m_axis.y*l;
e.Abs(this.m_upperTranslation-this.m_lowerTranslation)<2*b.b2_linearSlop?(z=e.Clamp(m,-b.b2_maxLinearCorrection,
b.b2_maxLinearCorrection),D=e.Abs(m),s=!0):m<=this.m_lowerTranslation?(z=e.Clamp(m-this.m_lowerTranslation+b.b2_linearSlop,-b.b2_maxLinearCorrection,0),D=this.m_lowerTranslation-m,s=!0):m>=this.m_upperTranslation&&(z=e.Clamp(m-this.m_upperTranslation+b.b2_linearSlop,0,b.b2_maxLinearCorrection),D=m-this.m_upperTranslation,s=!0)
}this.m_perp=e.MulMV(A,this.m_localYAxis1);
this.m_s1=(u+y)*this.m_perp.y-(l+C)*this.m_perp.x;
this.m_s2=x*this.m_perp.y-r*this.m_perp.x;
A=new f;
C=this.m_perp.x*u+this.m_perp.y*
l;
D=e.Max(D,e.Abs(C));
y=0;
s?(s=this.m_invMassA,x=this.m_invMassB,r=this.m_invIA,u=this.m_invIB,this.m_K.col1.x=s+x+r*this.m_s1*this.m_s1+u*this.m_s2*this.m_s2,this.m_K.col1.y=r*this.m_s1*this.m_a1+u*this.m_s2*this.m_a2,this.m_K.col2.x=this.m_K.col1.y,this.m_K.col2.y=s+x+r*this.m_a1*this.m_a1+u*this.m_a2*this.m_a2,this.m_K.Solve(A,-C,-z)):(s=this.m_invMassA,x=this.m_invMassB,r=this.m_invIA,u=this.m_invIB,z=s+x+r*this.m_s1*this.m_s1+u*this.m_s2*this.m_s2,A.x=0!=z?-C/z:0,A.y=0);
z=A.x*this.m_perp.x+A.y*
this.m_axis.x;
s=A.x*this.m_perp.y+A.y*this.m_axis.y;
C=A.x*this.m_s1+A.y*this.m_a1;
A=A.x*this.m_s2+A.y*this.m_a2;
j.x-=this.m_invMassA*z;
j.y-=this.m_invMassA*s;
n-=this.m_invIA*C;
q.x+=this.m_invMassB*z;
q.y+=this.m_invMassB*s;
t+=this.m_invIB*A;
d.m_sweep.a=n;
g.m_sweep.a=t;
d.SynchronizeTransform();
g.SynchronizeTransform();
return D<=b.b2_linearSlop&&y<=b.b2_angularSlop
};
Box2D.inherit(J,Box2D.Dynamics.Joints.b2JointDef);
J.prototype.__super=Box2D.Dynamics.Joints.b2JointDef.prototype;
J.b2LineJointDef=function(){
Box2D.Dynamics.Joints.b2JointDef.b2JointDef.apply(this,
arguments);
this.localAnchorA=new f;
this.localAnchorB=new f;
this.localAxisA=new f
};
J.prototype.b2LineJointDef=function(){
this.__super.b2JointDef.call(this);
this.type=A.e_lineJoint;
this.localAxisA.Set(1,0);
this.enableLimit=!1;
this.upperTranslation=this.lowerTranslation=0;
this.enableMotor=!1;
this.motorSpeed=this.maxMotorForce=0
};
J.prototype.Initialize=function(b,c,d,e){
this.bodyA=b;
this.bodyB=c;
this.localAnchorA=this.bodyA.GetLocalPoint(d);
this.localAnchorB=this.bodyB.GetLocalPoint(d);
this.localAxisA=
this.bodyA.GetLocalVector(e)
};
Box2D.inherit(C,Box2D.Dynamics.Joints.b2Joint);
C.prototype.__super=Box2D.Dynamics.Joints.b2Joint.prototype;
C.b2MouseJoint=function(){
Box2D.Dynamics.Joints.b2Joint.b2Joint.apply(this,arguments);
this.K=new c;
this.K1=new c;
this.K2=new c;
this.m_localAnchor=new f;
this.m_target=new f;
this.m_impulse=new f;
this.m_mass=new c;
this.m_C=new f
};
C.prototype.GetAnchorA=function(){
return this.m_target
};
C.prototype.GetAnchorB=function(){
return this.m_bodyB.GetWorldPoint(this.m_localAnchor)
};

C.prototype.GetReactionForce=function(b){
void 0===b&&(b=0);
return new f(b*this.m_impulse.x,b*this.m_impulse.y)
};
C.prototype.GetReactionTorque=function(){
return 0
};
C.prototype.GetTarget=function(){
return this.m_target
};
C.prototype.SetTarget=function(b){
!1==this.m_bodyB.IsAwake()&&this.m_bodyB.SetAwake(!0);
this.m_target=b
};
C.prototype.GetMaxForce=function(){
return this.m_maxForce
};
C.prototype.SetMaxForce=function(b){
void 0===b&&(b=0);
this.m_maxForce=b
};
C.prototype.GetFrequency=function(){
return this.m_frequencyHz
};

C.prototype.SetFrequency=function(b){
void 0===b&&(b=0);
this.m_frequencyHz=b
};
C.prototype.GetDampingRatio=function(){
return this.m_dampingRatio
};
C.prototype.SetDampingRatio=function(b){
void 0===b&&(b=0);
this.m_dampingRatio=b
};
C.prototype.b2MouseJoint=function(b){
this.__super.b2Joint.call(this,b);
this.m_target.SetV(b.target);
var c=this.m_target.x-this.m_bodyB.m_xf.position.x,d=this.m_target.y-this.m_bodyB.m_xf.position.y,e=this.m_bodyB.m_xf.R;
this.m_localAnchor.x=c*e.col1.x+d*e.col1.y;
this.m_localAnchor.y=
c*e.col2.x+d*e.col2.y;
this.m_maxForce=b.maxForce;
this.m_impulse.SetZero();
this.m_frequencyHz=b.frequencyHz;
this.m_dampingRatio=b.dampingRatio;
this.m_gamma=this.m_beta=0
};
C.prototype.InitVelocityConstraints=function(b){
var c=this.m_bodyB,d=c.GetMass(),e=2*Math.PI*this.m_frequencyHz,f=d*e*e;
this.m_gamma=b.dt*(2*d*this.m_dampingRatio*e+b.dt*f);
this.m_gamma=0!=this.m_gamma?1/this.m_gamma:0;
this.m_beta=b.dt*f*this.m_gamma;
var f=c.m_xf.R,d=this.m_localAnchor.x-c.m_sweep.localCenter.x,e=this.m_localAnchor.y-
c.m_sweep.localCenter.y,g=f.col1.x*d+f.col2.x*e,e=f.col1.y*d+f.col2.y*e,d=g,f=c.m_invMass,g=c.m_invI;
this.K1.col1.x=f;
this.K1.col2.x=0;
this.K1.col1.y=0;
this.K1.col2.y=f;
this.K2.col1.x=g*e*e;
this.K2.col2.x=-g*d*e;
this.K2.col1.y=-g*d*e;
this.K2.col2.y=g*d*d;
this.K.SetM(this.K1);
this.K.AddM(this.K2);
this.K.col1.x+=this.m_gamma;
this.K.col2.y+=this.m_gamma;
this.K.GetInverse(this.m_mass);
this.m_C.x=c.m_sweep.c.x+d-this.m_target.x;
this.m_C.y=c.m_sweep.c.y+e-this.m_target.y;
c.m_angularVelocity*=0.98;
this.m_impulse.x*=
b.dtRatio;
this.m_impulse.y*=b.dtRatio;
c.m_linearVelocity.x+=f*this.m_impulse.x;
c.m_linearVelocity.y+=f*this.m_impulse.y;
c.m_angularVelocity+=g*(d*this.m_impulse.y-e*this.m_impulse.x)
};
C.prototype.SolveVelocityConstraints=function(b){
var c=this.m_bodyB,d,e=0,f=0;
d=c.m_xf.R;
var g=this.m_localAnchor.x-c.m_sweep.localCenter.x,j=this.m_localAnchor.y-c.m_sweep.localCenter.y,e=d.col1.x*g+d.col2.x*j,j=d.col1.y*g+d.col2.y*j,g=e,e=c.m_linearVelocity.x+-c.m_angularVelocity*j,l=c.m_linearVelocity.y+c.m_angularVelocity*
g;
d=this.m_mass;
e=e+this.m_beta*this.m_C.x+this.m_gamma*this.m_impulse.x;
f=l+this.m_beta*this.m_C.y+this.m_gamma*this.m_impulse.y;
l=-(d.col1.x*e+d.col2.x*f);
f=-(d.col1.y*e+d.col2.y*f);
d=this.m_impulse.x;
e=this.m_impulse.y;
this.m_impulse.x+=l;
this.m_impulse.y+=f;
b=b.dt*this.m_maxForce;
this.m_impulse.LengthSquared()>b*b&&this.m_impulse.Multiply(b/this.m_impulse.Length());
l=this.m_impulse.x-d;
f=this.m_impulse.y-e;
c.m_linearVelocity.x+=c.m_invMass*l;
c.m_linearVelocity.y+=c.m_invMass*f;
c.m_angularVelocity+=
c.m_invI*(g*f-j*l)
};
C.prototype.SolvePositionConstraints=function(){
return!0
};
Box2D.inherit(O,Box2D.Dynamics.Joints.b2JointDef);
O.prototype.__super=Box2D.Dynamics.Joints.b2JointDef.prototype;
O.b2MouseJointDef=function(){
Box2D.Dynamics.Joints.b2JointDef.b2JointDef.apply(this,arguments);
this.target=new f
};
O.prototype.b2MouseJointDef=function(){
this.__super.b2JointDef.call(this);
this.type=A.e_mouseJoint;
this.maxForce=0;
this.frequencyHz=5;
this.dampingRatio=0.7
};
Box2D.inherit(K,Box2D.Dynamics.Joints.b2Joint);

K.prototype.__super=Box2D.Dynamics.Joints.b2Joint.prototype;
K.b2PrismaticJoint=function(){
Box2D.Dynamics.Joints.b2Joint.b2Joint.apply(this,arguments);
this.m_localAnchor1=new f;
this.m_localAnchor2=new f;
this.m_localXAxis1=new f;
this.m_localYAxis1=new f;
this.m_axis=new f;
this.m_perp=new f;
this.m_K=new d;
this.m_impulse=new g
};
K.prototype.GetAnchorA=function(){
return this.m_bodyA.GetWorldPoint(this.m_localAnchor1)
};
K.prototype.GetAnchorB=function(){
return this.m_bodyB.GetWorldPoint(this.m_localAnchor2)
};

K.prototype.GetReactionForce=function(b){
void 0===b&&(b=0);
return new f(b*(this.m_impulse.x*this.m_perp.x+(this.m_motorImpulse+this.m_impulse.z)*this.m_axis.x),b*(this.m_impulse.x*this.m_perp.y+(this.m_motorImpulse+this.m_impulse.z)*this.m_axis.y))
};
K.prototype.GetReactionTorque=function(b){
void 0===b&&(b=0);
return b*this.m_impulse.y
};
K.prototype.GetJointTranslation=function(){
var b=this.m_bodyA,c=this.m_bodyB,d=b.GetWorldPoint(this.m_localAnchor1),e=c.GetWorldPoint(this.m_localAnchor2),c=e.x-d.x,
d=e.y-d.y,b=b.GetWorldVector(this.m_localXAxis1);
return b.x*c+b.y*d
};
K.prototype.GetJointSpeed=function(){
var b=this.m_bodyA,c=this.m_bodyB,d;
d=b.m_xf.R;
var e=this.m_localAnchor1.x-b.m_sweep.localCenter.x,f=this.m_localAnchor1.y-b.m_sweep.localCenter.y,g=d.col1.x*e+d.col2.x*f,f=d.col1.y*e+d.col2.y*f,e=g;
d=c.m_xf.R;
var j=this.m_localAnchor2.x-c.m_sweep.localCenter.x,l=this.m_localAnchor2.y-c.m_sweep.localCenter.y,g=d.col1.x*j+d.col2.x*l,l=d.col1.y*j+d.col2.y*l,j=g;
d=c.m_sweep.c.x+j-(b.m_sweep.c.x+
e);
var g=c.m_sweep.c.y+l-(b.m_sweep.c.y+f),n=b.GetWorldVector(this.m_localXAxis1),q=b.m_linearVelocity,r=c.m_linearVelocity,b=b.m_angularVelocity,c=c.m_angularVelocity;
return d*-b*n.y+g*b*n.x+(n.x*(r.x+-c*l-q.x- -b*f)+n.y*(r.y+c*j-q.y-b*e))
};
K.prototype.IsLimitEnabled=function(){
return this.m_enableLimit
};
K.prototype.EnableLimit=function(b){
this.m_bodyA.SetAwake(!0);
this.m_bodyB.SetAwake(!0);
this.m_enableLimit=b
};
K.prototype.GetLowerLimit=function(){
return this.m_lowerTranslation
};
K.prototype.GetUpperLimit=
function(){
return this.m_upperTranslation
};
K.prototype.SetLimits=function(b,c){
void 0===b&&(b=0);
void 0===c&&(c=0);
this.m_bodyA.SetAwake(!0);
this.m_bodyB.SetAwake(!0);
this.m_lowerTranslation=b;
this.m_upperTranslation=c
};
K.prototype.IsMotorEnabled=function(){
return this.m_enableMotor
};
K.prototype.EnableMotor=function(b){
this.m_bodyA.SetAwake(!0);
this.m_bodyB.SetAwake(!0);
this.m_enableMotor=b
};
K.prototype.SetMotorSpeed=function(b){
void 0===b&&(b=0);
this.m_bodyA.SetAwake(!0);
this.m_bodyB.SetAwake(!0);

this.m_motorSpeed=b
};
K.prototype.GetMotorSpeed=function(){
return this.m_motorSpeed
};
K.prototype.SetMaxMotorForce=function(b){
void 0===b&&(b=0);
this.m_bodyA.SetAwake(!0);
this.m_bodyB.SetAwake(!0);
this.m_maxMotorForce=b
};
K.prototype.GetMotorForce=function(){
return this.m_motorImpulse
};
K.prototype.b2PrismaticJoint=function(b){
this.__super.b2Joint.call(this,b);
this.m_localAnchor1.SetV(b.localAnchorA);
this.m_localAnchor2.SetV(b.localAnchorB);
this.m_localXAxis1.SetV(b.localAxisA);
this.m_localYAxis1.x=-this.m_localXAxis1.y;

this.m_localYAxis1.y=this.m_localXAxis1.x;
this.m_refAngle=b.referenceAngle;
this.m_impulse.SetZero();
this.m_motorImpulse=this.m_motorMass=0;
this.m_lowerTranslation=b.lowerTranslation;
this.m_upperTranslation=b.upperTranslation;
this.m_maxMotorForce=b.maxMotorForce;
this.m_motorSpeed=b.motorSpeed;
this.m_enableLimit=b.enableLimit;
this.m_enableMotor=b.enableMotor;
this.m_limitState=A.e_inactiveLimit;
this.m_axis.SetZero();
this.m_perp.SetZero()
};
K.prototype.InitVelocityConstraints=function(c){
var d=this.m_bodyA,
f=this.m_bodyB,g,j=0;
this.m_localCenterA.SetV(d.GetLocalCenter());
this.m_localCenterB.SetV(f.GetLocalCenter());
var n=d.GetTransform();
f.GetTransform();
g=d.m_xf.R;
var q=this.m_localAnchor1.x-this.m_localCenterA.x,l=this.m_localAnchor1.y-this.m_localCenterA.y,j=g.col1.x*q+g.col2.x*l,l=g.col1.y*q+g.col2.y*l,q=j;
g=f.m_xf.R;
var s=this.m_localAnchor2.x-this.m_localCenterB.x,t=this.m_localAnchor2.y-this.m_localCenterB.y,j=g.col1.x*s+g.col2.x*t,t=g.col1.y*s+g.col2.y*t,s=j;
g=f.m_sweep.c.x+s-d.m_sweep.c.x-
q;
j=f.m_sweep.c.y+t-d.m_sweep.c.y-l;
this.m_invMassA=d.m_invMass;
this.m_invMassB=f.m_invMass;
this.m_invIA=d.m_invI;
this.m_invIB=f.m_invI;
this.m_axis.SetV(e.MulMV(n.R,this.m_localXAxis1));
this.m_a1=(g+q)*this.m_axis.y-(j+l)*this.m_axis.x;
this.m_a2=s*this.m_axis.y-t*this.m_axis.x;
this.m_motorMass=this.m_invMassA+this.m_invMassB+this.m_invIA*this.m_a1*this.m_a1+this.m_invIB*this.m_a2*this.m_a2;
this.m_motorMass>Number.MIN_VALUE&&(this.m_motorMass=1/this.m_motorMass);
this.m_perp.SetV(e.MulMV(n.R,this.m_localYAxis1));

this.m_s1=(g+q)*this.m_perp.y-(j+l)*this.m_perp.x;
this.m_s2=s*this.m_perp.y-t*this.m_perp.x;
n=this.m_invMassA;
q=this.m_invMassB;
l=this.m_invIA;
s=this.m_invIB;
this.m_K.col1.x=n+q+l*this.m_s1*this.m_s1+s*this.m_s2*this.m_s2;
this.m_K.col1.y=l*this.m_s1+s*this.m_s2;
this.m_K.col1.z=l*this.m_s1*this.m_a1+s*this.m_s2*this.m_a2;
this.m_K.col2.x=this.m_K.col1.y;
this.m_K.col2.y=l+s;
this.m_K.col2.z=l*this.m_a1+s*this.m_a2;
this.m_K.col3.x=this.m_K.col1.z;
this.m_K.col3.y=this.m_K.col2.z;
this.m_K.col3.z=n+q+l*this.m_a1*
this.m_a1+s*this.m_a2*this.m_a2;
this.m_enableLimit?(g=this.m_axis.x*g+this.m_axis.y*j,e.Abs(this.m_upperTranslation-this.m_lowerTranslation)<2*b.b2_linearSlop?this.m_limitState=A.e_equalLimits:g<=this.m_lowerTranslation?this.m_limitState!=A.e_atLowerLimit&&(this.m_limitState=A.e_atLowerLimit,this.m_impulse.z=0):g>=this.m_upperTranslation?this.m_limitState!=A.e_atUpperLimit&&(this.m_limitState=A.e_atUpperLimit,this.m_impulse.z=0):(this.m_limitState=A.e_inactiveLimit,this.m_impulse.z=0)):this.m_limitState=
A.e_inactiveLimit;
!1==this.m_enableMotor&&(this.m_motorImpulse=0);
c.warmStarting?(this.m_impulse.x*=c.dtRatio,this.m_impulse.y*=c.dtRatio,this.m_motorImpulse*=c.dtRatio,c=this.m_impulse.x*this.m_perp.x+(this.m_motorImpulse+this.m_impulse.z)*this.m_axis.x,g=this.m_impulse.x*this.m_perp.y+(this.m_motorImpulse+this.m_impulse.z)*this.m_axis.y,j=this.m_impulse.x*this.m_s1+this.m_impulse.y+(this.m_motorImpulse+this.m_impulse.z)*this.m_a1,n=this.m_impulse.x*this.m_s2+this.m_impulse.y+(this.m_motorImpulse+
this.m_impulse.z)*this.m_a2,d.m_linearVelocity.x-=this.m_invMassA*c,d.m_linearVelocity.y-=this.m_invMassA*g,d.m_angularVelocity-=this.m_invIA*j,f.m_linearVelocity.x+=this.m_invMassB*c,f.m_linearVelocity.y+=this.m_invMassB*g,f.m_angularVelocity+=this.m_invIB*n):(this.m_impulse.SetZero(),this.m_motorImpulse=0)
};
K.prototype.SolveVelocityConstraints=function(b){
var c=this.m_bodyA,d=this.m_bodyB,j=c.m_linearVelocity,n=c.m_angularVelocity,q=d.m_linearVelocity,t=d.m_angularVelocity,l=0,s=0,u=0,r=0;
this.m_enableMotor&&
this.m_limitState!=A.e_equalLimits&&(r=this.m_motorMass*(this.m_motorSpeed-(this.m_axis.x*(q.x-j.x)+this.m_axis.y*(q.y-j.y)+this.m_a2*t-this.m_a1*n)),l=this.m_motorImpulse,b=b.dt*this.m_maxMotorForce,this.m_motorImpulse=e.Clamp(this.m_motorImpulse+r,-b,b),r=this.m_motorImpulse-l,l=r*this.m_axis.x,s=r*this.m_axis.y,u=r*this.m_a1,r*=this.m_a2,j.x-=this.m_invMassA*l,j.y-=this.m_invMassA*s,n-=this.m_invIA*u,q.x+=this.m_invMassB*l,q.y+=this.m_invMassB*s,t+=this.m_invIB*r);
u=this.m_perp.x*(q.x-j.x)+this.m_perp.y*
(q.y-j.y)+this.m_s2*t-this.m_s1*n;
s=t-n;
this.m_enableLimit&&this.m_limitState!=A.e_inactiveLimit?(b=this.m_axis.x*(q.x-j.x)+this.m_axis.y*(q.y-j.y)+this.m_a2*t-this.m_a1*n,l=this.m_impulse.Copy(),b=this.m_K.Solve33(new g,-u,-s,-b),this.m_impulse.Add(b),this.m_limitState==A.e_atLowerLimit?this.m_impulse.z=e.Max(this.m_impulse.z,0):this.m_limitState==A.e_atUpperLimit&&(this.m_impulse.z=e.Min(this.m_impulse.z,0)),u=-u-(this.m_impulse.z-l.z)*this.m_K.col3.x,s=-s-(this.m_impulse.z-l.z)*this.m_K.col3.y,
s=this.m_K.Solve22(new f,u,s),s.x+=l.x,s.y+=l.y,this.m_impulse.x=s.x,this.m_impulse.y=s.y,b.x=this.m_impulse.x-l.x,b.y=this.m_impulse.y-l.y,b.z=this.m_impulse.z-l.z,l=b.x*this.m_perp.x+b.z*this.m_axis.x,s=b.x*this.m_perp.y+b.z*this.m_axis.y,u=b.x*this.m_s1+b.y+b.z*this.m_a1,r=b.x*this.m_s2+b.y+b.z*this.m_a2):(b=this.m_K.Solve22(new f,-u,-s),this.m_impulse.x+=b.x,this.m_impulse.y+=b.y,l=b.x*this.m_perp.x,s=b.x*this.m_perp.y,u=b.x*this.m_s1+b.y,r=b.x*this.m_s2+b.y);
j.x-=this.m_invMassA*l;
j.y-=this.m_invMassA*
s;
n-=this.m_invIA*u;
q.x+=this.m_invMassB*l;
q.y+=this.m_invMassB*s;
t+=this.m_invIB*r;
c.m_linearVelocity.SetV(j);
c.m_angularVelocity=n;
d.m_linearVelocity.SetV(q);
d.m_angularVelocity=t
};
K.prototype.SolvePositionConstraints=function(){
var d=this.m_bodyA,j=this.m_bodyB,n=d.m_sweep.c,q=d.m_sweep.a,t=j.m_sweep.c,u=j.m_sweep.a,x,l=0,s=0,y=0,r=0,D=0,s=!1,A=0,z=c.FromAngle(q),C=c.FromAngle(u);
x=z;
var D=this.m_localAnchor1.x-this.m_localCenterA.x,F=this.m_localAnchor1.y-this.m_localCenterA.y,l=x.col1.x*D+x.col2.x*
F,F=x.col1.y*D+x.col2.y*F,D=l;
x=C;
C=this.m_localAnchor2.x-this.m_localCenterB.x;
y=this.m_localAnchor2.y-this.m_localCenterB.y;
l=x.col1.x*C+x.col2.x*y;
y=x.col1.y*C+x.col2.y*y;
C=l;
x=t.x+C-n.x-D;
l=t.y+y-n.y-F;
if(this.m_enableLimit){
this.m_axis=e.MulMV(z,this.m_localXAxis1);
this.m_a1=(x+D)*this.m_axis.y-(l+F)*this.m_axis.x;
this.m_a2=C*this.m_axis.y-y*this.m_axis.x;
var m=this.m_axis.x*x+this.m_axis.y*l;
e.Abs(this.m_upperTranslation-this.m_lowerTranslation)<2*b.b2_linearSlop?(A=e.Clamp(m,-b.b2_maxLinearCorrection,
b.b2_maxLinearCorrection),r=e.Abs(m),s=!0):m<=this.m_lowerTranslation?(A=e.Clamp(m-this.m_lowerTranslation+b.b2_linearSlop,-b.b2_maxLinearCorrection,0),r=this.m_lowerTranslation-m,s=!0):m>=this.m_upperTranslation&&(A=e.Clamp(m-this.m_upperTranslation+b.b2_linearSlop,0,b.b2_maxLinearCorrection),r=m-this.m_upperTranslation,s=!0)
}this.m_perp=e.MulMV(z,this.m_localYAxis1);
this.m_s1=(x+D)*this.m_perp.y-(l+F)*this.m_perp.x;
this.m_s2=C*this.m_perp.y-y*this.m_perp.x;
z=new g;
F=this.m_perp.x*x+this.m_perp.y*
l;
C=u-q-this.m_refAngle;
r=e.Max(r,e.Abs(F));
D=e.Abs(C);
s?(s=this.m_invMassA,y=this.m_invMassB,x=this.m_invIA,l=this.m_invIB,this.m_K.col1.x=s+y+x*this.m_s1*this.m_s1+l*this.m_s2*this.m_s2,this.m_K.col1.y=x*this.m_s1+l*this.m_s2,this.m_K.col1.z=x*this.m_s1*this.m_a1+l*this.m_s2*this.m_a2,this.m_K.col2.x=this.m_K.col1.y,this.m_K.col2.y=x+l,this.m_K.col2.z=x*this.m_a1+l*this.m_a2,this.m_K.col3.x=this.m_K.col1.z,this.m_K.col3.y=this.m_K.col2.z,this.m_K.col3.z=s+y+x*this.m_a1*this.m_a1+l*this.m_a2*this.m_a2,
this.m_K.Solve33(z,-F,-C,-A)):(s=this.m_invMassA,y=this.m_invMassB,x=this.m_invIA,l=this.m_invIB,A=x*this.m_s1+l*this.m_s2,m=x+l,this.m_K.col1.Set(s+y+x*this.m_s1*this.m_s1+l*this.m_s2*this.m_s2,A,0),this.m_K.col2.Set(A,m,0),A=this.m_K.Solve22(new f,-F,-C),z.x=A.x,z.y=A.y,z.z=0);
A=z.x*this.m_perp.x+z.z*this.m_axis.x;
s=z.x*this.m_perp.y+z.z*this.m_axis.y;
F=z.x*this.m_s1+z.y+z.z*this.m_a1;
z=z.x*this.m_s2+z.y+z.z*this.m_a2;
n.x-=this.m_invMassA*A;
n.y-=this.m_invMassA*s;
q-=this.m_invIA*F;
t.x+=this.m_invMassB*
A;
t.y+=this.m_invMassB*s;
u+=this.m_invIB*z;
d.m_sweep.a=q;
j.m_sweep.a=u;
d.SynchronizeTransform();
j.SynchronizeTransform();
return r<=b.b2_linearSlop&&D<=b.b2_angularSlop
};
Box2D.inherit(P,Box2D.Dynamics.Joints.b2JointDef);
P.prototype.__super=Box2D.Dynamics.Joints.b2JointDef.prototype;
P.b2PrismaticJointDef=function(){
Box2D.Dynamics.Joints.b2JointDef.b2JointDef.apply(this,arguments);
this.localAnchorA=new f;
this.localAnchorB=new f;
this.localAxisA=new f
};
P.prototype.b2PrismaticJointDef=function(){
this.__super.b2JointDef.call(this);

this.type=A.e_prismaticJoint;
this.localAxisA.Set(1,0);
this.referenceAngle=0;
this.enableLimit=!1;
this.upperTranslation=this.lowerTranslation=0;
this.enableMotor=!1;
this.motorSpeed=this.maxMotorForce=0
};
P.prototype.Initialize=function(b,c,d,e){
this.bodyA=b;
this.bodyB=c;
this.localAnchorA=this.bodyA.GetLocalPoint(d);
this.localAnchorB=this.bodyB.GetLocalPoint(d);
this.localAxisA=this.bodyA.GetLocalVector(e);
this.referenceAngle=this.bodyB.GetAngle()-this.bodyA.GetAngle()
};
Box2D.inherit(I,Box2D.Dynamics.Joints.b2Joint);

I.prototype.__super=Box2D.Dynamics.Joints.b2Joint.prototype;
I.b2PulleyJoint=function(){
Box2D.Dynamics.Joints.b2Joint.b2Joint.apply(this,arguments);
this.m_groundAnchor1=new f;
this.m_groundAnchor2=new f;
this.m_localAnchor1=new f;
this.m_localAnchor2=new f;
this.m_u1=new f;
this.m_u2=new f
};
I.prototype.GetAnchorA=function(){
return this.m_bodyA.GetWorldPoint(this.m_localAnchor1)
};
I.prototype.GetAnchorB=function(){
return this.m_bodyB.GetWorldPoint(this.m_localAnchor2)
};
I.prototype.GetReactionForce=function(b){
void 0===
b&&(b=0);
return new f(b*this.m_impulse*this.m_u2.x,b*this.m_impulse*this.m_u2.y)
};
I.prototype.GetReactionTorque=function(){
return 0
};
I.prototype.GetGroundAnchorA=function(){
var b=this.m_ground.m_xf.position.Copy();
b.Add(this.m_groundAnchor1);
return b
};
I.prototype.GetGroundAnchorB=function(){
var b=this.m_ground.m_xf.position.Copy();
b.Add(this.m_groundAnchor2);
return b
};
I.prototype.GetLength1=function(){
var b=this.m_bodyA.GetWorldPoint(this.m_localAnchor1),c=b.x-(this.m_ground.m_xf.position.x+this.m_groundAnchor1.x),
b=b.y-(this.m_ground.m_xf.position.y+this.m_groundAnchor1.y);
return Math.sqrt(c*c+b*b)
};
I.prototype.GetLength2=function(){
var b=this.m_bodyB.GetWorldPoint(this.m_localAnchor2),c=b.x-(this.m_ground.m_xf.position.x+this.m_groundAnchor2.x),b=b.y-(this.m_ground.m_xf.position.y+this.m_groundAnchor2.y);
return Math.sqrt(c*c+b*b)
};
I.prototype.GetRatio=function(){
return this.m_ratio
};
I.prototype.b2PulleyJoint=function(b){
this.__super.b2Joint.call(this,b);
this.m_ground=this.m_bodyA.m_world.m_groundBody;
this.m_groundAnchor1.x=
b.groundAnchorA.x-this.m_ground.m_xf.position.x;
this.m_groundAnchor1.y=b.groundAnchorA.y-this.m_ground.m_xf.position.y;
this.m_groundAnchor2.x=b.groundAnchorB.x-this.m_ground.m_xf.position.x;
this.m_groundAnchor2.y=b.groundAnchorB.y-this.m_ground.m_xf.position.y;
this.m_localAnchor1.SetV(b.localAnchorA);
this.m_localAnchor2.SetV(b.localAnchorB);
this.m_ratio=b.ratio;
this.m_constant=b.lengthA+this.m_ratio*b.lengthB;
this.m_maxLength1=e.Min(b.maxLengthA,this.m_constant-this.m_ratio*I.b2_minPulleyLength);

this.m_maxLength2=e.Min(b.maxLengthB,(this.m_constant-I.b2_minPulleyLength)/this.m_ratio);
this.m_limitImpulse2=this.m_limitImpulse1=this.m_impulse=0
};
I.prototype.InitVelocityConstraints=function(c){
var d=this.m_bodyA,e=this.m_bodyB,f;
f=d.m_xf.R;
var g=this.m_localAnchor1.x-d.m_sweep.localCenter.x,j=this.m_localAnchor1.y-d.m_sweep.localCenter.y,n=f.col1.x*g+f.col2.x*j,j=f.col1.y*g+f.col2.y*j,g=n;
f=e.m_xf.R;
var l=this.m_localAnchor2.x-e.m_sweep.localCenter.x,s=this.m_localAnchor2.y-e.m_sweep.localCenter.y,
n=f.col1.x*l+f.col2.x*s,s=f.col1.y*l+f.col2.y*s,l=n;
f=e.m_sweep.c.x+l;
var n=e.m_sweep.c.y+s,q=this.m_ground.m_xf.position.x+this.m_groundAnchor2.x,r=this.m_ground.m_xf.position.y+this.m_groundAnchor2.y;
this.m_u1.Set(d.m_sweep.c.x+g-(this.m_ground.m_xf.position.x+this.m_groundAnchor1.x),d.m_sweep.c.y+j-(this.m_ground.m_xf.position.y+this.m_groundAnchor1.y));
this.m_u2.Set(f-q,n-r);
f=this.m_u1.Length();
n=this.m_u2.Length();
f>b.b2_linearSlop?this.m_u1.Multiply(1/f):this.m_u1.SetZero();
n>b.b2_linearSlop?
this.m_u2.Multiply(1/n):this.m_u2.SetZero();
0<this.m_constant-f-this.m_ratio*n?(this.m_state=A.e_inactiveLimit,this.m_impulse=0):this.m_state=A.e_atUpperLimit;
f<this.m_maxLength1?(this.m_limitState1=A.e_inactiveLimit,this.m_limitImpulse1=0):this.m_limitState1=A.e_atUpperLimit;
n<this.m_maxLength2?(this.m_limitState2=A.e_inactiveLimit,this.m_limitImpulse2=0):this.m_limitState2=A.e_atUpperLimit;
f=g*this.m_u1.y-j*this.m_u1.x;
n=l*this.m_u2.y-s*this.m_u2.x;
this.m_limitMass1=d.m_invMass+d.m_invI*f*f;
this.m_limitMass2=
e.m_invMass+e.m_invI*n*n;
this.m_pulleyMass=this.m_limitMass1+this.m_ratio*this.m_ratio*this.m_limitMass2;
this.m_limitMass1=1/this.m_limitMass1;
this.m_limitMass2=1/this.m_limitMass2;
this.m_pulleyMass=1/this.m_pulleyMass;
c.warmStarting?(this.m_impulse*=c.dtRatio,this.m_limitImpulse1*=c.dtRatio,this.m_limitImpulse2*=c.dtRatio,c=(-this.m_impulse-this.m_limitImpulse1)*this.m_u1.x,f=(-this.m_impulse-this.m_limitImpulse1)*this.m_u1.y,n=(-this.m_ratio*this.m_impulse-this.m_limitImpulse2)*this.m_u2.x,q=(-this.m_ratio*
this.m_impulse-this.m_limitImpulse2)*this.m_u2.y,d.m_linearVelocity.x+=d.m_invMass*c,d.m_linearVelocity.y+=d.m_invMass*f,d.m_angularVelocity+=d.m_invI*(g*f-j*c),e.m_linearVelocity.x+=e.m_invMass*n,e.m_linearVelocity.y+=e.m_invMass*q,e.m_angularVelocity+=e.m_invI*(l*q-s*n)):this.m_limitImpulse2=this.m_limitImpulse1=this.m_impulse=0
};
I.prototype.SolveVelocityConstraints=function(){
var b=this.m_bodyA,c=this.m_bodyB,d;
d=b.m_xf.R;
var f=this.m_localAnchor1.x-b.m_sweep.localCenter.x,g=this.m_localAnchor1.y-
b.m_sweep.localCenter.y,j=d.col1.x*f+d.col2.x*g,g=d.col1.y*f+d.col2.y*g,f=j;
d=c.m_xf.R;
var n=this.m_localAnchor2.x-c.m_sweep.localCenter.x,l=this.m_localAnchor2.y-c.m_sweep.localCenter.y,j=d.col1.x*n+d.col2.x*l,l=d.col1.y*n+d.col2.y*l,n=j,s=0,q=0;
this.m_state==A.e_atUpperLimit&&(d=b.m_linearVelocity.x+-b.m_angularVelocity*g,j=b.m_linearVelocity.y+b.m_angularVelocity*f,s=c.m_linearVelocity.x+-c.m_angularVelocity*l,q=c.m_linearVelocity.y+c.m_angularVelocity*n,d=-(this.m_u1.x*d+this.m_u1.y*j)-this.m_ratio*
(this.m_u2.x*s+this.m_u2.y*q),q=this.m_pulleyMass*-d,d=this.m_impulse,this.m_impulse=e.Max(0,this.m_impulse+q),q=this.m_impulse-d,d=-q*this.m_u1.x,j=-q*this.m_u1.y,s=-this.m_ratio*q*this.m_u2.x,q=-this.m_ratio*q*this.m_u2.y,b.m_linearVelocity.x+=b.m_invMass*d,b.m_linearVelocity.y+=b.m_invMass*j,b.m_angularVelocity+=b.m_invI*(f*j-g*d),c.m_linearVelocity.x+=c.m_invMass*s,c.m_linearVelocity.y+=c.m_invMass*q,c.m_angularVelocity+=c.m_invI*(n*q-l*s));
this.m_limitState1==A.e_atUpperLimit&&(d=b.m_linearVelocity.x+
-b.m_angularVelocity*g,j=b.m_linearVelocity.y+b.m_angularVelocity*f,d=-(this.m_u1.x*d+this.m_u1.y*j),q=-this.m_limitMass1*d,d=this.m_limitImpulse1,this.m_limitImpulse1=e.Max(0,this.m_limitImpulse1+q),q=this.m_limitImpulse1-d,d=-q*this.m_u1.x,j=-q*this.m_u1.y,b.m_linearVelocity.x+=b.m_invMass*d,b.m_linearVelocity.y+=b.m_invMass*j,b.m_angularVelocity+=b.m_invI*(f*j-g*d));
this.m_limitState2==A.e_atUpperLimit&&(s=c.m_linearVelocity.x+-c.m_angularVelocity*l,q=c.m_linearVelocity.y+c.m_angularVelocity*n,
d=-(this.m_u2.x*s+this.m_u2.y*q),q=-this.m_limitMass2*d,d=this.m_limitImpulse2,this.m_limitImpulse2=e.Max(0,this.m_limitImpulse2+q),q=this.m_limitImpulse2-d,s=-q*this.m_u2.x,q=-q*this.m_u2.y,c.m_linearVelocity.x+=c.m_invMass*s,c.m_linearVelocity.y+=c.m_invMass*q,c.m_angularVelocity+=c.m_invI*(n*q-l*s))
};
I.prototype.SolvePositionConstraints=function(){
var c=this.m_bodyA,d=this.m_bodyB,f,g=this.m_ground.m_xf.position.x+this.m_groundAnchor1.x,j=this.m_ground.m_xf.position.y+this.m_groundAnchor1.y,n=
this.m_ground.m_xf.position.x+this.m_groundAnchor2.x,q=this.m_ground.m_xf.position.y+this.m_groundAnchor2.y,l=0,s=0,t=0,r=0,u=0,x=0,y=0,z=0;
this.m_state==A.e_atUpperLimit&&(f=c.m_xf.R,l=this.m_localAnchor1.x-c.m_sweep.localCenter.x,s=this.m_localAnchor1.y-c.m_sweep.localCenter.y,u=f.col1.x*l+f.col2.x*s,s=f.col1.y*l+f.col2.y*s,l=u,f=d.m_xf.R,t=this.m_localAnchor2.x-d.m_sweep.localCenter.x,r=this.m_localAnchor2.y-d.m_sweep.localCenter.y,u=f.col1.x*t+f.col2.x*r,r=f.col1.y*t+f.col2.y*r,t=u,f=c.m_sweep.c.x+
l,u=c.m_sweep.c.y+s,x=d.m_sweep.c.x+t,y=d.m_sweep.c.y+r,this.m_u1.Set(f-g,u-j),this.m_u2.Set(x-n,y-q),f=this.m_u1.Length(),u=this.m_u2.Length(),f>b.b2_linearSlop?this.m_u1.Multiply(1/f):this.m_u1.SetZero(),u>b.b2_linearSlop?this.m_u2.Multiply(1/u):this.m_u2.SetZero(),f=this.m_constant-f-this.m_ratio*u,z=e.Max(z,-f),f=e.Clamp(f+b.b2_linearSlop,-b.b2_maxLinearCorrection,0),y=-this.m_pulleyMass*f,f=-y*this.m_u1.x,u=-y*this.m_u1.y,x=-this.m_ratio*y*this.m_u2.x,y=-this.m_ratio*y*this.m_u2.y,c.m_sweep.c.x+=
c.m_invMass*f,c.m_sweep.c.y+=c.m_invMass*u,c.m_sweep.a+=c.m_invI*(l*u-s*f),d.m_sweep.c.x+=d.m_invMass*x,d.m_sweep.c.y+=d.m_invMass*y,d.m_sweep.a+=d.m_invI*(t*y-r*x),c.SynchronizeTransform(),d.SynchronizeTransform());
this.m_limitState1==A.e_atUpperLimit&&(f=c.m_xf.R,l=this.m_localAnchor1.x-c.m_sweep.localCenter.x,s=this.m_localAnchor1.y-c.m_sweep.localCenter.y,u=f.col1.x*l+f.col2.x*s,s=f.col1.y*l+f.col2.y*s,l=u,f=c.m_sweep.c.x+l,u=c.m_sweep.c.y+s,this.m_u1.Set(f-g,u-j),f=this.m_u1.Length(),f>b.b2_linearSlop?
(this.m_u1.x*=1/f,this.m_u1.y*=1/f):this.m_u1.SetZero(),f=this.m_maxLength1-f,z=e.Max(z,-f),f=e.Clamp(f+b.b2_linearSlop,-b.b2_maxLinearCorrection,0),y=-this.m_limitMass1*f,f=-y*this.m_u1.x,u=-y*this.m_u1.y,c.m_sweep.c.x+=c.m_invMass*f,c.m_sweep.c.y+=c.m_invMass*u,c.m_sweep.a+=c.m_invI*(l*u-s*f),c.SynchronizeTransform());
this.m_limitState2==A.e_atUpperLimit&&(f=d.m_xf.R,t=this.m_localAnchor2.x-d.m_sweep.localCenter.x,r=this.m_localAnchor2.y-d.m_sweep.localCenter.y,u=f.col1.x*t+f.col2.x*r,r=f.col1.y*
t+f.col2.y*r,t=u,x=d.m_sweep.c.x+t,y=d.m_sweep.c.y+r,this.m_u2.Set(x-n,y-q),u=this.m_u2.Length(),u>b.b2_linearSlop?(this.m_u2.x*=1/u,this.m_u2.y*=1/u):this.m_u2.SetZero(),f=this.m_maxLength2-u,z=e.Max(z,-f),f=e.Clamp(f+b.b2_linearSlop,-b.b2_maxLinearCorrection,0),y=-this.m_limitMass2*f,x=-y*this.m_u2.x,y=-y*this.m_u2.y,d.m_sweep.c.x+=d.m_invMass*x,d.m_sweep.c.y+=d.m_invMass*y,d.m_sweep.a+=d.m_invI*(t*y-r*x),d.SynchronizeTransform());
return z<b.b2_linearSlop
};
Box2D.postDefs.push(function(){
Box2D.Dynamics.Joints.b2PulleyJoint.b2_minPulleyLength=
2
});
Box2D.inherit(U,Box2D.Dynamics.Joints.b2JointDef);
U.prototype.__super=Box2D.Dynamics.Joints.b2JointDef.prototype;
U.b2PulleyJointDef=function(){
Box2D.Dynamics.Joints.b2JointDef.b2JointDef.apply(this,arguments);
this.groundAnchorA=new f;
this.groundAnchorB=new f;
this.localAnchorA=new f;
this.localAnchorB=new f
};
U.prototype.b2PulleyJointDef=function(){
this.__super.b2JointDef.call(this);
this.type=A.e_pulleyJoint;
this.groundAnchorA.Set(-1,1);
this.groundAnchorB.Set(1,1);
this.localAnchorA.Set(-1,0);
this.localAnchorB.Set(1,
0);
this.maxLengthB=this.lengthB=this.maxLengthA=this.lengthA=0;
this.ratio=1;
this.collideConnected=!0
};
U.prototype.Initialize=function(b,c,d,e,f,g,j){
void 0===j&&(j=0);
this.bodyA=b;
this.bodyB=c;
this.groundAnchorA.SetV(d);
this.groundAnchorB.SetV(e);
this.localAnchorA=this.bodyA.GetLocalPoint(f);
this.localAnchorB=this.bodyB.GetLocalPoint(g);
b=f.x-d.x;
d=f.y-d.y;
this.lengthA=Math.sqrt(b*b+d*d);
d=g.x-e.x;
e=g.y-e.y;
this.lengthB=Math.sqrt(d*d+e*e);
this.ratio=j;
j=this.lengthA+this.ratio*this.lengthB;
this.maxLengthA=
j-this.ratio*I.b2_minPulleyLength;
this.maxLengthB=(j-I.b2_minPulleyLength)/this.ratio
};
Box2D.inherit(N,Box2D.Dynamics.Joints.b2Joint);
N.prototype.__super=Box2D.Dynamics.Joints.b2Joint.prototype;
N.b2RevoluteJoint=function(){
Box2D.Dynamics.Joints.b2Joint.b2Joint.apply(this,arguments);
this.K=new c;
this.K1=new c;
this.K2=new c;
this.K3=new c;
this.impulse3=new g;
this.impulse2=new f;
this.reduced=new f;
this.m_localAnchor1=new f;
this.m_localAnchor2=new f;
this.m_impulse=new g;
this.m_mass=new d
};
N.prototype.GetAnchorA=
function(){
return this.m_bodyA.GetWorldPoint(this.m_localAnchor1)
};
N.prototype.GetAnchorB=function(){
return this.m_bodyB.GetWorldPoint(this.m_localAnchor2)
};
N.prototype.GetReactionForce=function(b){
void 0===b&&(b=0);
return new f(b*this.m_impulse.x,b*this.m_impulse.y)
};
N.prototype.GetReactionTorque=function(b){
void 0===b&&(b=0);
return b*this.m_impulse.z
};
N.prototype.GetJointAngle=function(){
return this.m_bodyB.m_sweep.a-this.m_bodyA.m_sweep.a-this.m_referenceAngle
};
N.prototype.GetJointSpeed=function(){
return this.m_bodyB.m_angularVelocity-
this.m_bodyA.m_angularVelocity
};
N.prototype.IsLimitEnabled=function(){
return this.m_enableLimit
};
N.prototype.EnableLimit=function(b){
this.m_enableLimit=b
};
N.prototype.GetLowerLimit=function(){
return this.m_lowerAngle
};
N.prototype.GetUpperLimit=function(){
return this.m_upperAngle
};
N.prototype.SetLimits=function(b,c){
void 0===b&&(b=0);
void 0===c&&(c=0);
this.m_lowerAngle=b;
this.m_upperAngle=c
};
N.prototype.IsMotorEnabled=function(){
this.m_bodyA.SetAwake(!0);
this.m_bodyB.SetAwake(!0);
return this.m_enableMotor
};

N.prototype.EnableMotor=function(b){
this.m_enableMotor=b
};
N.prototype.SetMotorSpeed=function(b){
void 0===b&&(b=0);
this.m_bodyA.SetAwake(!0);
this.m_bodyB.SetAwake(!0);
this.m_motorSpeed=b
};
N.prototype.GetMotorSpeed=function(){
return this.m_motorSpeed
};
N.prototype.SetMaxMotorTorque=function(b){
void 0===b&&(b=0);
this.m_maxMotorTorque=b
};
N.prototype.GetMotorTorque=function(){
return this.m_maxMotorTorque
};
N.prototype.b2RevoluteJoint=function(b){
this.__super.b2Joint.call(this,b);
this.m_localAnchor1.SetV(b.localAnchorA);

this.m_localAnchor2.SetV(b.localAnchorB);
this.m_referenceAngle=b.referenceAngle;
this.m_impulse.SetZero();
this.m_motorImpulse=0;
this.m_lowerAngle=b.lowerAngle;
this.m_upperAngle=b.upperAngle;
this.m_maxMotorTorque=b.maxMotorTorque;
this.m_motorSpeed=b.motorSpeed;
this.m_enableLimit=b.enableLimit;
this.m_enableMotor=b.enableMotor;
this.m_limitState=A.e_inactiveLimit
};
N.prototype.InitVelocityConstraints=function(c){
var d=this.m_bodyA,f=this.m_bodyB,g,j=0;
g=d.m_xf.R;
var n=this.m_localAnchor1.x-d.m_sweep.localCenter.x,
q=this.m_localAnchor1.y-d.m_sweep.localCenter.y,j=g.col1.x*n+g.col2.x*q,q=g.col1.y*n+g.col2.y*q,n=j;
g=f.m_xf.R;
var l=this.m_localAnchor2.x-f.m_sweep.localCenter.x,s=this.m_localAnchor2.y-f.m_sweep.localCenter.y,j=g.col1.x*l+g.col2.x*s,s=g.col1.y*l+g.col2.y*s,l=j;
g=d.m_invMass;
var j=f.m_invMass,t=d.m_invI,r=f.m_invI;
this.m_mass.col1.x=g+j+q*q*t+s*s*r;
this.m_mass.col2.x=-q*n*t-s*l*r;
this.m_mass.col3.x=-q*t-s*r;
this.m_mass.col1.y=this.m_mass.col2.x;
this.m_mass.col2.y=g+j+n*n*t+l*l*r;
this.m_mass.col3.y=
n*t+l*r;
this.m_mass.col1.z=this.m_mass.col3.x;
this.m_mass.col2.z=this.m_mass.col3.y;
this.m_mass.col3.z=t+r;
this.m_motorMass=1/(t+r);
!1==this.m_enableMotor&&(this.m_motorImpulse=0);
if(this.m_enableLimit){
var u=f.m_sweep.a-d.m_sweep.a-this.m_referenceAngle;
e.Abs(this.m_upperAngle-this.m_lowerAngle)<2*b.b2_angularSlop?this.m_limitState=A.e_equalLimits:u<=this.m_lowerAngle?(this.m_limitState!=A.e_atLowerLimit&&(this.m_impulse.z=0),this.m_limitState=A.e_atLowerLimit):u>=this.m_upperAngle?(this.m_limitState!=
A.e_atUpperLimit&&(this.m_impulse.z=0),this.m_limitState=A.e_atUpperLimit):(this.m_limitState=A.e_inactiveLimit,this.m_impulse.z=0)
}else this.m_limitState=A.e_inactiveLimit;
c.warmStarting?(this.m_impulse.x*=c.dtRatio,this.m_impulse.y*=c.dtRatio,this.m_motorImpulse*=c.dtRatio,c=this.m_impulse.x,u=this.m_impulse.y,d.m_linearVelocity.x-=g*c,d.m_linearVelocity.y-=g*u,d.m_angularVelocity-=t*(n*u-q*c+this.m_motorImpulse+this.m_impulse.z),f.m_linearVelocity.x+=j*c,f.m_linearVelocity.y+=j*u,f.m_angularVelocity+=
r*(l*u-s*c+this.m_motorImpulse+this.m_impulse.z)):(this.m_impulse.SetZero(),this.m_motorImpulse=0)
};
N.prototype.SolveVelocityConstraints=function(b){
var c=this.m_bodyA,d=this.m_bodyB,f=0,g=0,j=0,n=0,l=0,q=c.m_linearVelocity,t=c.m_angularVelocity,r=d.m_linearVelocity,u=d.m_angularVelocity,x=c.m_invMass,y=d.m_invMass,z=c.m_invI,C=d.m_invI;
this.m_enableMotor&&this.m_limitState!=A.e_equalLimits&&(g=this.m_motorMass*-(u-t-this.m_motorSpeed),j=this.m_motorImpulse,n=b.dt*this.m_maxMotorTorque,this.m_motorImpulse=
e.Clamp(this.m_motorImpulse+g,-n,n),g=this.m_motorImpulse-j,t-=z*g,u+=C*g);
if(this.m_enableLimit&&this.m_limitState!=A.e_inactiveLimit){
b=c.m_xf.R;
g=this.m_localAnchor1.x-c.m_sweep.localCenter.x;
j=this.m_localAnchor1.y-c.m_sweep.localCenter.y;
f=b.col1.x*g+b.col2.x*j;
j=b.col1.y*g+b.col2.y*j;
g=f;
b=d.m_xf.R;
n=this.m_localAnchor2.x-d.m_sweep.localCenter.x;
l=this.m_localAnchor2.y-d.m_sweep.localCenter.y;
f=b.col1.x*n+b.col2.x*l;
l=b.col1.y*n+b.col2.y*l;
n=f;
b=r.x+-u*l-q.x- -t*j;
var m=r.y+u*n-q.y-t*g;
this.m_mass.Solve33(this.impulse3,
-b,-m,-(u-t));
this.m_limitState==A.e_equalLimits?this.m_impulse.Add(this.impulse3):this.m_limitState==A.e_atLowerLimit?(f=this.m_impulse.z+this.impulse3.z,0>f&&(this.m_mass.Solve22(this.reduced,-b,-m),this.impulse3.x=this.reduced.x,this.impulse3.y=this.reduced.y,this.impulse3.z=-this.m_impulse.z,this.m_impulse.x+=this.reduced.x,this.m_impulse.y+=this.reduced.y,this.m_impulse.z=0)):this.m_limitState==A.e_atUpperLimit&&(f=this.m_impulse.z+this.impulse3.z,0<f&&(this.m_mass.Solve22(this.reduced,-b,-m),
this.impulse3.x=this.reduced.x,this.impulse3.y=this.reduced.y,this.impulse3.z=-this.m_impulse.z,this.m_impulse.x+=this.reduced.x,this.m_impulse.y+=this.reduced.y,this.m_impulse.z=0));
q.x-=x*this.impulse3.x;
q.y-=x*this.impulse3.y;
t-=z*(g*this.impulse3.y-j*this.impulse3.x+this.impulse3.z);
r.x+=y*this.impulse3.x;
r.y+=y*this.impulse3.y;
u+=C*(n*this.impulse3.y-l*this.impulse3.x+this.impulse3.z)
}else b=c.m_xf.R,g=this.m_localAnchor1.x-c.m_sweep.localCenter.x,j=this.m_localAnchor1.y-c.m_sweep.localCenter.y,
f=b.col1.x*g+b.col2.x*j,j=b.col1.y*g+b.col2.y*j,g=f,b=d.m_xf.R,n=this.m_localAnchor2.x-d.m_sweep.localCenter.x,l=this.m_localAnchor2.y-d.m_sweep.localCenter.y,f=b.col1.x*n+b.col2.x*l,l=b.col1.y*n+b.col2.y*l,n=f,this.m_mass.Solve22(this.impulse2,-(r.x+-u*l-q.x- -t*j),-(r.y+u*n-q.y-t*g)),this.m_impulse.x+=this.impulse2.x,this.m_impulse.y+=this.impulse2.y,q.x-=x*this.impulse2.x,q.y-=x*this.impulse2.y,t-=z*(g*this.impulse2.y-j*this.impulse2.x),r.x+=y*this.impulse2.x,r.y+=y*this.impulse2.y,u+=C*(n*this.impulse2.y-
l*this.impulse2.x);
c.m_linearVelocity.SetV(q);
c.m_angularVelocity=t;
d.m_linearVelocity.SetV(r);
d.m_angularVelocity=u
};
N.prototype.SolvePositionConstraints=function(){
var c=0,d,f=this.m_bodyA,g=this.m_bodyB,j=0,n=0,q=0,l=0;
if(this.m_enableLimit&&this.m_limitState!=A.e_inactiveLimit){
var c=g.m_sweep.a-f.m_sweep.a-this.m_referenceAngle,s=0;
this.m_limitState==A.e_equalLimits?(c=e.Clamp(c-this.m_lowerAngle,-b.b2_maxAngularCorrection,b.b2_maxAngularCorrection),s=-this.m_motorMass*c,j=e.Abs(c)):this.m_limitState==
A.e_atLowerLimit?(c-=this.m_lowerAngle,j=-c,c=e.Clamp(c+b.b2_angularSlop,-b.b2_maxAngularCorrection,0),s=-this.m_motorMass*c):this.m_limitState==A.e_atUpperLimit&&(j=c-=this.m_upperAngle,c=e.Clamp(c-b.b2_angularSlop,0,b.b2_maxAngularCorrection),s=-this.m_motorMass*c);
f.m_sweep.a-=f.m_invI*s;
g.m_sweep.a+=g.m_invI*s;
f.SynchronizeTransform();
g.SynchronizeTransform()
}d=f.m_xf.R;
s=this.m_localAnchor1.x-f.m_sweep.localCenter.x;
c=this.m_localAnchor1.y-f.m_sweep.localCenter.y;
n=d.col1.x*s+d.col2.x*c;
c=d.col1.y*
s+d.col2.y*c;
s=n;
d=g.m_xf.R;
var t=this.m_localAnchor2.x-g.m_sweep.localCenter.x,r=this.m_localAnchor2.y-g.m_sweep.localCenter.y,n=d.col1.x*t+d.col2.x*r,r=d.col1.y*t+d.col2.y*r,t=n,q=g.m_sweep.c.x+t-f.m_sweep.c.x-s,l=g.m_sweep.c.y+r-f.m_sweep.c.y-c,u=q*q+l*l;
d=Math.sqrt(u);
var n=f.m_invMass,x=g.m_invMass,y=f.m_invI,z=g.m_invI,C=10*b.b2_linearSlop;
u>C*C&&(u=1/(n+x),q=u*-q,l=u*-l,f.m_sweep.c.x-=0.5*n*q,f.m_sweep.c.y-=0.5*n*l,g.m_sweep.c.x+=0.5*x*q,g.m_sweep.c.y+=0.5*x*l,q=g.m_sweep.c.x+t-f.m_sweep.c.x-
s,l=g.m_sweep.c.y+r-f.m_sweep.c.y-c);
this.K1.col1.x=n+x;
this.K1.col2.x=0;
this.K1.col1.y=0;
this.K1.col2.y=n+x;
this.K2.col1.x=y*c*c;
this.K2.col2.x=-y*s*c;
this.K2.col1.y=-y*s*c;
this.K2.col2.y=y*s*s;
this.K3.col1.x=z*r*r;
this.K3.col2.x=-z*t*r;
this.K3.col1.y=-z*t*r;
this.K3.col2.y=z*t*t;
this.K.SetM(this.K1);
this.K.AddM(this.K2);
this.K.AddM(this.K3);
this.K.Solve(N.tImpulse,-q,-l);
q=N.tImpulse.x;
l=N.tImpulse.y;
f.m_sweep.c.x-=f.m_invMass*q;
f.m_sweep.c.y-=f.m_invMass*l;
f.m_sweep.a-=f.m_invI*(s*l-c*q);
g.m_sweep.c.x+=
g.m_invMass*q;
g.m_sweep.c.y+=g.m_invMass*l;
g.m_sweep.a+=g.m_invI*(t*l-r*q);
f.SynchronizeTransform();
g.SynchronizeTransform();
return d<=b.b2_linearSlop&&j<=b.b2_angularSlop
};
Box2D.postDefs.push(function(){
Box2D.Dynamics.Joints.b2RevoluteJoint.tImpulse=new f
});
Box2D.inherit(Q,Box2D.Dynamics.Joints.b2JointDef);
Q.prototype.__super=Box2D.Dynamics.Joints.b2JointDef.prototype;
Q.b2RevoluteJointDef=function(){
Box2D.Dynamics.Joints.b2JointDef.b2JointDef.apply(this,arguments);
this.localAnchorA=new f;
this.localAnchorB=
new f
};
Q.prototype.b2RevoluteJointDef=function(){
this.__super.b2JointDef.call(this);
this.type=A.e_revoluteJoint;
this.localAnchorA.Set(0,0);
this.localAnchorB.Set(0,0);
this.motorSpeed=this.maxMotorTorque=this.upperAngle=this.lowerAngle=this.referenceAngle=0;
this.enableMotor=this.enableLimit=!1
};
Q.prototype.Initialize=function(b,c,d){
this.bodyA=b;
this.bodyB=c;
this.localAnchorA=this.bodyA.GetLocalPoint(d);
this.localAnchorB=this.bodyB.GetLocalPoint(d);
this.referenceAngle=this.bodyB.GetAngle()-this.bodyA.GetAngle()
};

Box2D.inherit(X,Box2D.Dynamics.Joints.b2Joint);
X.prototype.__super=Box2D.Dynamics.Joints.b2Joint.prototype;
X.b2WeldJoint=function(){
Box2D.Dynamics.Joints.b2Joint.b2Joint.apply(this,arguments);
this.m_localAnchorA=new f;
this.m_localAnchorB=new f;
this.m_impulse=new g;
this.m_mass=new d
};
X.prototype.GetAnchorA=function(){
return this.m_bodyA.GetWorldPoint(this.m_localAnchorA)
};
X.prototype.GetAnchorB=function(){
return this.m_bodyB.GetWorldPoint(this.m_localAnchorB)
};
X.prototype.GetReactionForce=function(b){
void 0===
b&&(b=0);
return new f(b*this.m_impulse.x,b*this.m_impulse.y)
};
X.prototype.GetReactionTorque=function(b){
void 0===b&&(b=0);
return b*this.m_impulse.z
};
X.prototype.b2WeldJoint=function(b){
this.__super.b2Joint.call(this,b);
this.m_localAnchorA.SetV(b.localAnchorA);
this.m_localAnchorB.SetV(b.localAnchorB);
this.m_referenceAngle=b.referenceAngle;
this.m_impulse.SetZero();
this.m_mass=new d
};
X.prototype.InitVelocityConstraints=function(b){
var c,d=0,e=this.m_bodyA,f=this.m_bodyB;
c=e.m_xf.R;
var g=this.m_localAnchorA.x-
e.m_sweep.localCenter.x,j=this.m_localAnchorA.y-e.m_sweep.localCenter.y,d=c.col1.x*g+c.col2.x*j,j=c.col1.y*g+c.col2.y*j,g=d;
c=f.m_xf.R;
var l=this.m_localAnchorB.x-f.m_sweep.localCenter.x,n=this.m_localAnchorB.y-f.m_sweep.localCenter.y,d=c.col1.x*l+c.col2.x*n,n=c.col1.y*l+c.col2.y*n,l=d;
c=e.m_invMass;
var d=f.m_invMass,q=e.m_invI,r=f.m_invI;
this.m_mass.col1.x=c+d+j*j*q+n*n*r;
this.m_mass.col2.x=-j*g*q-n*l*r;
this.m_mass.col3.x=-j*q-n*r;
this.m_mass.col1.y=this.m_mass.col2.x;
this.m_mass.col2.y=c+d+g*g*
q+l*l*r;
this.m_mass.col3.y=g*q+l*r;
this.m_mass.col1.z=this.m_mass.col3.x;
this.m_mass.col2.z=this.m_mass.col3.y;
this.m_mass.col3.z=q+r;
b.warmStarting?(this.m_impulse.x*=b.dtRatio,this.m_impulse.y*=b.dtRatio,this.m_impulse.z*=b.dtRatio,e.m_linearVelocity.x-=c*this.m_impulse.x,e.m_linearVelocity.y-=c*this.m_impulse.y,e.m_angularVelocity-=q*(g*this.m_impulse.y-j*this.m_impulse.x+this.m_impulse.z),f.m_linearVelocity.x+=d*this.m_impulse.x,f.m_linearVelocity.y+=d*this.m_impulse.y,f.m_angularVelocity+=r*
(l*this.m_impulse.y-n*this.m_impulse.x+this.m_impulse.z)):this.m_impulse.SetZero()
};
X.prototype.SolveVelocityConstraints=function(){
var b,c=0,d=this.m_bodyA,e=this.m_bodyB,f=d.m_linearVelocity,j=d.m_angularVelocity,n=e.m_linearVelocity,l=e.m_angularVelocity,q=d.m_invMass,t=e.m_invMass,r=d.m_invI,u=e.m_invI;
b=d.m_xf.R;
var x=this.m_localAnchorA.x-d.m_sweep.localCenter.x,y=this.m_localAnchorA.y-d.m_sweep.localCenter.y,c=b.col1.x*x+b.col2.x*y,y=b.col1.y*x+b.col2.y*y,x=c;
b=e.m_xf.R;
var z=this.m_localAnchorB.x-
e.m_sweep.localCenter.x,A=this.m_localAnchorB.y-e.m_sweep.localCenter.y,c=b.col1.x*z+b.col2.x*A,A=b.col1.y*z+b.col2.y*A,z=c;
b=n.x-l*A-f.x+j*y;
var c=n.y+l*z-f.y-j*x,m=l-j,C=new g;
this.m_mass.Solve33(C,-b,-c,-m);
this.m_impulse.Add(C);
f.x-=q*C.x;
f.y-=q*C.y;
j-=r*(x*C.y-y*C.x+C.z);
n.x+=t*C.x;
n.y+=t*C.y;
l+=u*(z*C.y-A*C.x+C.z);
d.m_angularVelocity=j;
e.m_angularVelocity=l
};
X.prototype.SolvePositionConstraints=function(){
var c,d=0,f=this.m_bodyA,j=this.m_bodyB;
c=f.m_xf.R;
var n=this.m_localAnchorA.x-f.m_sweep.localCenter.x,
q=this.m_localAnchorA.y-f.m_sweep.localCenter.y,d=c.col1.x*n+c.col2.x*q,q=c.col1.y*n+c.col2.y*q,n=d;
c=j.m_xf.R;
var t=this.m_localAnchorB.x-j.m_sweep.localCenter.x,l=this.m_localAnchorB.y-j.m_sweep.localCenter.y,d=c.col1.x*t+c.col2.x*l,l=c.col1.y*t+c.col2.y*l,t=d;
c=f.m_invMass;
var d=j.m_invMass,s=f.m_invI,u=j.m_invI,r=j.m_sweep.c.x+t-f.m_sweep.c.x-n,x=j.m_sweep.c.y+l-f.m_sweep.c.y-q,y=j.m_sweep.a-f.m_sweep.a-this.m_referenceAngle,z=10*b.b2_linearSlop,A=Math.sqrt(r*r+x*x),C=e.Abs(y);
A>z&&(s*=1,u*=1);

this.m_mass.col1.x=c+d+q*q*s+l*l*u;
this.m_mass.col2.x=-q*n*s-l*t*u;
this.m_mass.col3.x=-q*s-l*u;
this.m_mass.col1.y=this.m_mass.col2.x;
this.m_mass.col2.y=c+d+n*n*s+t*t*u;
this.m_mass.col3.y=n*s+t*u;
this.m_mass.col1.z=this.m_mass.col3.x;
this.m_mass.col2.z=this.m_mass.col3.y;
this.m_mass.col3.z=s+u;
z=new g;
this.m_mass.Solve33(z,-r,-x,-y);
f.m_sweep.c.x-=c*z.x;
f.m_sweep.c.y-=c*z.y;
f.m_sweep.a-=s*(n*z.y-q*z.x+z.z);
j.m_sweep.c.x+=d*z.x;
j.m_sweep.c.y+=d*z.y;
j.m_sweep.a+=u*(t*z.y-l*z.x+z.z);
f.SynchronizeTransform();

j.SynchronizeTransform();
return A<=b.b2_linearSlop&&C<=b.b2_angularSlop
};
Box2D.inherit(R,Box2D.Dynamics.Joints.b2JointDef);
R.prototype.__super=Box2D.Dynamics.Joints.b2JointDef.prototype;
R.b2WeldJointDef=function(){
Box2D.Dynamics.Joints.b2JointDef.b2JointDef.apply(this,arguments);
this.localAnchorA=new f;
this.localAnchorB=new f
};
R.prototype.b2WeldJointDef=function(){
this.__super.b2JointDef.call(this);
this.type=A.e_weldJoint;
this.referenceAngle=0
};
R.prototype.Initialize=function(b,c,d){
this.bodyA=b;

this.bodyB=c;
this.localAnchorA.SetV(this.bodyA.GetLocalPoint(d));
this.localAnchorB.SetV(this.bodyB.GetLocalPoint(d));
this.referenceAngle=this.bodyB.GetAngle()-this.bodyA.GetAngle()
}
})();

(function(){
var b=Box2D.Dynamics.b2DebugDraw;
b.b2DebugDraw=function(){
this.m_xformScale=this.m_fillAlpha=this.m_alpha=this.m_lineThickness=this.m_drawScale=1;
var b=this;
this.m_sprite={
graphics:{
clear:function(){
b.m_ctx.clearRect(0,0,b.m_ctx.canvas.width,b.m_ctx.canvas.height)
}
}
}
};
b.prototype._color=function(b,d){
return"rgba("+((b&16711680)>>16)+","+((b&65280)>>8)+","+(b&255)+","+d+")"
};
b.prototype.b2DebugDraw=function(){
this.m_drawFlags=0
};
b.prototype.SetFlags=function(b){
void 0===b&&(b=0);
this.m_drawFlags=
b
};
b.prototype.GetFlags=function(){
return this.m_drawFlags
};
b.prototype.AppendFlags=function(b){
void 0===b&&(b=0);
this.m_drawFlags|=b
};
b.prototype.ClearFlags=function(b){
void 0===b&&(b=0);
this.m_drawFlags&=~b
};
b.prototype.SetSprite=function(b){
this.m_ctx=b
};
b.prototype.GetSprite=function(){
return this.m_ctx
};
b.prototype.SetDrawScale=function(b){
void 0===b&&(b=0);
this.m_drawScale=b
};
b.prototype.GetDrawScale=function(){
return this.m_drawScale
};
b.prototype.SetLineThickness=function(b){
void 0===b&&(b=
0);
this.m_lineThickness=b;
this.m_ctx.strokeWidth=b
};
b.prototype.GetLineThickness=function(){
return this.m_lineThickness
};
b.prototype.SetAlpha=function(b){
void 0===b&&(b=0);
this.m_alpha=b
};
b.prototype.GetAlpha=function(){
return this.m_alpha
};
b.prototype.SetFillAlpha=function(b){
void 0===b&&(b=0);
this.m_fillAlpha=b
};
b.prototype.GetFillAlpha=function(){
return this.m_fillAlpha
};
b.prototype.SetXFormScale=function(b){
void 0===b&&(b=0);
this.m_xformScale=b
};
b.prototype.GetXFormScale=function(){
return this.m_xformScale
};

b.prototype.DrawPolygon=function(b,d,e){
if(d){
var f=this.m_ctx,g=this.m_drawScale;
f.beginPath();
f.strokeStyle=this._color(e.color,this.m_alpha);
f.moveTo(b[0].x*g,b[0].y*g);
for(e=1;
e<d;
e++)f.lineTo(b[e].x*g,b[e].y*g);
f.lineTo(b[0].x*g,b[0].y*g);
f.closePath();
f.stroke()
}
};
b.prototype.DrawSolidPolygon=function(b,d,e){
if(d){
var f=this.m_ctx,g=this.m_drawScale;
f.beginPath();
f.strokeStyle=this._color(e.color,this.m_alpha);
f.fillStyle=this._color(e.color,this.m_fillAlpha);
f.moveTo(b[0].x*g,b[0].y*g);
for(e=
1;
e<d;
e++)f.lineTo(b[e].x*g,b[e].y*g);
f.lineTo(b[0].x*g,b[0].y*g);
f.closePath();
f.fill();
f.stroke()
}
};
b.prototype.DrawCircle=function(b,d,e){
if(d){
var f=this.m_ctx,g=this.m_drawScale;
f.beginPath();
f.strokeStyle=this._color(e.color,this.m_alpha);
f.arc(b.x*g,b.y*g,d*g,0,2*Math.PI,!0);
f.closePath();
f.stroke()
}
};
b.prototype.DrawSolidCircle=function(b,d,e,f){
if(d){
var g=this.m_ctx,q=this.m_drawScale,n=b.x*q,j=b.y*q;
g.moveTo(0,0);
g.beginPath();
g.strokeStyle=this._color(f.color,this.m_alpha);
g.fillStyle=
this._color(f.color,this.m_fillAlpha);
g.arc(n,j,d*q,0,2*Math.PI,!0);
g.moveTo(n,j);
g.lineTo((b.x+e.x*d)*q,(b.y+e.y*d)*q);
g.closePath();
g.fill();
g.stroke()
}
};
b.prototype.DrawSegment=function(b,d,e){
var f=this.m_ctx,g=this.m_drawScale;
f.strokeStyle=this._color(e.color,this.m_alpha);
f.beginPath();
f.moveTo(b.x*g,b.y*g);
f.lineTo(d.x*g,d.y*g);
f.closePath();
f.stroke()
};
b.prototype.DrawTransform=function(b){
var d=this.m_ctx,e=this.m_drawScale;
d.beginPath();
d.strokeStyle=this._color(16711680,this.m_alpha);

d.moveTo(b.position.x*e,b.position.y*e);
d.lineTo((b.position.x+this.m_xformScale*b.R.col1.x)*e,(b.position.y+this.m_xformScale*b.R.col1.y)*e);
d.strokeStyle=this._color(65280,this.m_alpha);
d.moveTo(b.position.x*e,b.position.y*e);
d.lineTo((b.position.x+this.m_xformScale*b.R.col2.x)*e,(b.position.y+this.m_xformScale*b.R.col2.y)*e);
d.closePath();
d.stroke()
}
})();
var i;
for(i=0;
i<Box2D.postDefs.length;
++i)Box2D.postDefs[i]();
delete Box2D.postDefs;
"undefined"!=typeof global&&(global.Box2D=Box2D);

ig.baked=!0;
ig.module("plugins.box2d.lib").defines(function(){

});
ig.baked=!0;

ig.module("plugins.box2d.game").requires("plugins.box2d.lib","impact.game").defines(function(){
ig.Box2DGame=ig.Game.extend({
collisionRects:[],debugCollisionRects:!1,worldVelocityIterations:6,worldPositionIterations:6,updateTimestep:1/60,updateTimestepAccumulator:0,updateTimestepAccumulatorRatio:0,lastUpdateTime:-1,nWorldSteps:0,bodyDestroyQueue:[],defaultTileSegmentsDef:{

},defaultTileVerticesDef:{

},loadLevel:function(b){
this.collisionMap=ig.CollisionMap.staticNoCollision;
for(var c=0;
c<b.layer.length;
c++){
var d=
b.layer[c];
"collision"==d.name&&(this.collisionMap=new ig.CollisionMap(d.tilesize,d.data))
}this.mergedShape=this.mergeRectangles(this.collisionMap);
ig.world=this.createWorldFromCollisionMap(this.collisionMap,this.mergedShape);
this.setupContactListener();
this.parent(b)
},createWorldFromMap:function(b,c,d,e){
var f=new Box2D.Collision.b2AABB;
f.lowerBound.Set(0,0);
f.upperBound.Set((c+1)*e*Box2D.SCALE,(d+1)*e*Box2D.SCALE);
f=new Box2D.Common.Math.b2Vec2(0,ig.game.gravity*Box2D.SCALE);
world=new Box2D.Dynamics.b2World(f,
!0);
b=ig.copy(b);
this.collisionRects=[];
for(f=0;
f<d;
f++)for(var g=0;
g<c;
g++)if(b[f][g]){
var q=this._extractRectFromMap(b,c,d,g,f);
this.collisionRects.push(q)
}for(c=0;
c<this.collisionRects.length;
c++)d=this.collisionRects[c],b=new Box2D.Dynamics.b2BodyDef,b.position.Set(d.x*e*Box2D.SCALE+d.width*e/2*Box2D.SCALE,d.y*e*Box2D.SCALE+d.height*e/2*Box2D.SCALE),b=world.CreateBody(b),f=new Box2D.Collision.Shapes.b2PolygonShape,f.SetAsBox(d.width*e/2*Box2D.SCALE,d.height*e/2*Box2D.SCALE),b.CreateFixture2(f);

return world
},_extractRectFromMap:function(b,c,d,e,f){
for(var g={
x:e,y:f,width:1,height:1
},q=e+1;
q<c&&b[f][q];
q++)g.width++,b[f][q]=0;
for(c=f+1;
c<d;
c++){
f=0;
for(q=e;
q<e+g.width&&b[c][q];
q++)f++;
if(f==g.width){
g.height++;
for(q=e;
q<e+g.width;
q++)b[c][q]=0
}else break
}return g
},update:function(){
if(!ig.game.box2dPaused&&ig.world){
var b=ig.system.clock.delta()-this.lastUpdateTime;
this.lastUpdateTime=ig.system.clock.delta();
this.updateTimestepAccumulator+=b;
this.nWorldSteps=Math.floor(this.updateTimestepAccumulator/
this.updateTimestep);
0<this.nWorldSteps&&(this.updateTimestepAccumulator-=this.nWorldSteps*this.updateTimestep);
this.updateTimestepAccumulatorRatio=this.updateTimestepAccumulator/this.updateTimestep;
for(var b=Math.min(this.nWorldSteps,5),c=0;
c<b;
c++){
this.resetSmoothStates();
ig.world.Step(this.updateTimestep,this.worldVelocityIterations,this.worldPositionIterations);
for(var d=ig.world.GetBodyList();
d;
d=d.m_next)if(d.IsAwake()){
var e=d.GetFixtureList();
if(!e||!e.IsSensor()){
var e=0.6>Math.abs(d.GetAngularVelocity()),
f=0.6>Math.abs(d.GetLinearVelocity().Length());
e&&f?30<d.slowTime?(d.slowTime=0,d.SetAwake(!1)):d.slowTime+=1:d.slowTime=0
}
}
}ig.world.ClearForces();
this.smoothStates()
}this.parent();
if(0<this.bodyDestroyQueue.length){
for(c=0;
c<this.bodyDestroyQueue.length;
c++)ig.world.DestroyBody(this.bodyDestroyQueue[c]);
this.bodyDestroyQueue=[]
}
},smoothStates:function(){
for(var b=1-this.updateTimestepAccumulatorRatio,c=0;
c<this.entities.length;
c++){
var d=this.entities[c];
null!=d.body&&d.dynamicType!=Box2D.Dynamics.b2Body.b2_staticBody&&
(d.pos.x=this.updateTimestepAccumulatorRatio*d.body.GetPosition().x+b*d.previousBodyPosition.x,d.pos.y=this.updateTimestepAccumulatorRatio*d.body.GetPosition().y+b*d.previousBodyPosition.y,d.angle=this.updateTimestepAccumulatorRatio*d.body.GetAngle()+b*d.previousBodyAngle,d.currentAnim&&(d.currentAnim.update(),d.currentAnim.angle=d.angle))
}
},resetSmoothStates:function(){
for(var b=0;
b<this.entities.length;
b++){
var c=this.entities[b];
null!=c.body&&c.dynamicType!=Box2D.Dynamics.b2Body.b2_staticBody&&
(c.pos.x=c.body.GetPosition().x,c.previousBodyPosition.x=c.pos.x,c.pos.y=c.body.GetPosition().y,c.previousBodyPosition.y=c.pos.y,c.angle=c.body.GetAngle(),c.previousBodyAngle=c.body.GetAngle(),c.currentAnim&&(c.currentAnim.update(),c.currentAnim.angle=c.angle))
}
},draw:function(){
this.parent();
if(this.debugCollisionRects)for(var b=this.collisionMap.tilesize,c=0;
c<this.collisionRects.length;
c++){
var d=this.collisionRects[c];
ig.system.context.strokeStyle="#00ff00";
ig.system.context.strokeRect(ig.system.getDrawPos(d.x*
b-this.screen.x),ig.system.getDrawPos(d.y*b-this.screen.y),ig.system.getDrawPos(d.width*b),ig.system.getDrawPos(d.height*b))
}
},queueDestroyBody:function(b){
this.bodyDestroyQueue.push(b)
},mergeRectangles:function(b){
if(void 0!=b.data){
for(var c=ig.copy(b.data),d=[],e=0;
e<c.length;
e++){
void 0==d[e]&&(d[e]=[]);
for(var f=0;
f<c[0].length;
f++)d[e].push(0)
}c=this._shapesFromCollisionMap(b);
b=[];
f=[];
for(e=0;
e<c.length;
e++)1==c[e].id?(f.push(c[e]),d[c[e].tile.y][c[e].tile.x]=f[f.length-1]):b.push(c[e]);
for(e=
f.length-1;
0<=e;
e--)1==f[e].id&&(f[e].neighbours=this.checkNeighbour(d,f[e].tile.x,f[e].tile.y));
d=this.linkSquares(f,d);
return b.concat(d)
}
},sideAbleCheck:function(b,c,d,e){
return b?b[d]?b[d][c]?b[d][c].neighbours?-1<b[d][c].neighbours.indexOf(e)?!0:!1:!1:!1:!1:!1
},linkSquares:function(b,c){
for(var d=[],e=[],f=0;
f<b.length;
f++){
var g=b[f],q=g.tile.x,n=g.tile.y;
if(!(-1<d.indexOf(g)))if(d.push(g),-1<g.neighbours.indexOf("right")){
for(var j=1;
!0==this.sideAbleCheck(c,g.tile.x+j,g.tile.y,"right");
)g.tile.x+
j<q&&(q=g.tile.x+j),d.push(c[g.tile.y][g.tile.x+j]),j++;
c[g.tile.y][q].settings.size.x*=j+1;
for(var x=c[g.tile.y][q].settings.vertices,u=0;
u<x.length;
u++)x[u].x*=j+1;
d.push(c[g.tile.y][g.tile.x+j+1]);
e.push(c[g.tile.y][q])
}else if(-1<g.neighbours.indexOf("down")&&-1==g.neighbours.indexOf("right")&&-1==g.neighbours.indexOf("left")){
g.tile.y+j<n&&(n=g.tile.y+j);
x=0;
for(q=1;
!0==this.sideAbleCheck(c,g.tile.x,g.tile.y+q,"down")&&!1==this.sideAbleCheck(c,g.tile.x,g.tile.y+q,"right")&&!1==this.sideAbleCheck(c,
g.tile.x,g.tile.y+q,"left");
)x=1,d.push(c[g.tile.y+q][g.tile.x]),q++;
!0==this.sideAbleCheck(c,g.tile.x,g.tile.y+q,"up")&&!1==this.sideAbleCheck(c,g.tile.x,g.tile.y+q,"right")&&!1==this.sideAbleCheck(c,g.tile.x,g.tile.y+q,"left")?x=1:!0==this.sideAbleCheck(c,g.tile.x,g.tile.y+q,"up")&&!0==this.sideAbleCheck(c,g.tile.x,g.tile.y+q,"right")?(d.splice(d.indexOf(c[g.tile.y+q][g.tile.x]),1),q--):!0==this.sideAbleCheck(c,g.tile.x,g.tile.y+q,"up")&&!0==this.sideAbleCheck(c,g.tile.x,g.tile.y+q,"left")&&(d.splice(d.indexOf(c[g.tile.y+
q][g.tile.x]),1),q--);
if(1==x){
c[n][g.tile.x].settings.size.y*=q+1;
x=c[n][g.tile.x].settings.vertices;
for(u=0;
u<x.length;
u++)x[u].y*=q+1;
c[g.tile.y+q]&&d.push(c[g.tile.y+q][g.tile.x])
}e.push(c[n][g.tile.x])
}else if(!(-1<g.neighbours.indexOf("left")))if(-1<g.neighbours.indexOf("up")){
if(!0==this.sideAbleCheck(c,g.tile.x,g.tile.y-1,"down")&&(!0==this.sideAbleCheck(c,g.tile.x,g.tile.y-1,"right")||!0==this.sideAbleCheck(c,g.tile.x,g.tile.y-1,"left")))d.push(c[g.tile.y][g.tile.x]),e.push(c[g.tile.y][g.tile.x])
}else d.push(c[g.tile.y][g.tile.x]),
e.push(c[g.tile.y][g.tile.x])
}return e
},getNeighbourTiles:function(b,c,d,e){
switch(e){
case "left":return[{
x:c-1,y:d
}];
case "right":return[{
x:c+1,y:d
}];
case "up":return[{
x:c,y:d-1
}];
case "down":return[{
x:c,y:d+1
}];
case "topL":return[{
x:c,y:d-1
},{
x:c-1,y:d
},{
x:c-1,y:d-1
}];
case "topR":return[{
x:c,y:d-1
},{
x:c+1,y:d
},{
x:c+1,y:d-1
}];
case "bottomL":return[{
x:c,y:d+1
},{
x:c-1,y:d
},{
x:c-1,y:d+1
}];
case "bottomR":return[{
x:c,y:d+1
},{
x:c+1,y:d
},{
x:c+1,y:d+1
}]
}
},checkNeighbour:function(b,c,d){
var e=[];
0!=this.checkArr(b,
c-1,d)&&e.push("left");
0!=this.checkArr(b,c,d+1)&&e.push("down");
0!=this.checkArr(b,c+1,d)&&e.push("right");
0!=this.checkArr(b,c,d-1)&&e.push("up");
return e
},checkArr:function(b,c,d){
return void 0==b[d]?0:void 0==b[d][c]?0:b[d][c]
},createWorldFromCollisionMap:function(b,c){
var d=new Box2D.Common.Math.b2Vec2(0,0),d=new Box2D.Common.Math.b2Vec2(0,ig.game.gravity*Box2D.SCALE);
world=new Box2D.Dynamics.b2World(d,!0);
for(var d=void 0!=c?c:this._shapesFromCollisionMap(this.collisionMap),e=0;
e<d.length;
e++){
var f=
d[e],g=f.settings.size.x,q=f.settings.size.y,n=f.settings.vertices,j=new Box2D.Dynamics.b2BodyDef;
j.position.Set(f.x*Box2D.SCALE+g/2*Box2D.SCALE,f.y*Box2D.SCALE+q/2*Box2D.SCALE);
g=world.CreateBody(j);
f=new Box2D.Collision.Shapes.b2PolygonShape;
f.SetAsArray(n,n.length);
g.CreateFixture2(f)
}return world
},setupContactListener:function(){
var b=function(b,c,f){
var g=c.GetFixtureA().GetBody().entity,q=c.GetFixtureB().GetBody().entity;
if(g&&q)g[b](q,c,f),q[b](g,c,f);
else if(g&&!q)g[b](null,c,f);
else if(q&&
!g)q[b](null,c,f)
},c=new Box2D.Dynamics.b2ContactListener;
c.BeginContact=function(c){
b("beginContact",c)
};
c.EndContact=function(c){
b("endContact",c)
};
c.PostSolve=function(c,e){
b("postSolve",c,e)
};
c.PreSolve=function(c,e){
b("preSolve",c,e)
};
ig.world.SetContactListener(c)
},_shapesFromCollisionMap:function(b){
var c=[];
if(b instanceof ig.CollisionMap){
var d=ig.copy(b.data),e=b.tilesize,f=b.width,g=b.height,q,n,j,x,u,y,z,A,F,G;
for(y=0;
y<g;
y++)for(u=0;
u<f;
u++){
G=this._shapeFromTile(b,u,y);
F={
id:b.data[y][u],
ix:u,iy:y,x:u*e,y:y*e,width:e,height:e,shape:G
};
if(0<G.vertices.length){
n=[];
q=G.vertices;
j=G.segments;
z=0;
for(A=j.length;
z<A;
z++){
x=j[z];
var t=q[x.a],J=F.width/20,C=F.height/20;
n[x.a]={
x:t.x.map(0,1,-J,J),y:t.y.map(0,1,-C,C)
}
}G.vertices=n;
G.vertices[G.vertices.length-1].x===G.vertices[0].x&&G.vertices[G.vertices.length-1].y===G.vertices[0].y&&G.vertices.pop();
q={
id:F.id,settings:{
size:{
x:F.width,y:F.height
},vertices:ig.copy(G.vertices)
},x:F.x,y:F.y,tile:{
x:u,y:y
}
};
c.push(q)
}d[y][u]=F
}
}return c
},
_shapeFromTile:function(b,c,d){
var e;
e=b.data[d][c];
b=this._verticesFromTile(b,c,d);
var f;
if(b)if(this.defaultTileSegmentsDef[e])f=this.defaultTileSegmentsDef[e];
else{
this.defaultTileSegmentsDef[e]=f=[];
e=0;
for(c=b.length;
e<c;
e++){
var g=b[e];
d=e===c-1?0:e+1;
var q=b[d],n=q.x-g.x,g=q.y-g.y,q=Math.sqrt(n*n+g*g);
f.push({
a:e,b:d,normal:{
x:g/q,y:-n/q
}
})
}
}return{
vertices:b,segments:f||[]
}
},_verticesFromTile:function(b,c,d){
c=b.data[d][c];
if(this.defaultTileVerticesDef[c])d=this.defaultTileVerticesDef[c];

else if(1===c)d=[{
x:0,y:0
},{
x:1,y:0
},{
x:1,y:1
},{
x:0,y:1
}];
else{
d=[];
if(b=b.tiledef[c]){
var e=d[0]={
x:b[0],y:b[1]
},f=d[1]={
x:b[2],y:b[3]
};
b=e.x;
var e=e.y,g=f.x,f=f.y,q=g-b,n=f-e,j=d[2]={
x:0>n?1:0,y:0<q?1:0
},x=j.x,j=j.y,u;
u=!1;
if(1>Math.abs(q)&&1>Math.abs(n)){
var q=_utv2.pointQuadrant(b,e,0.5,0.5),n=_utv2.pointQuadrant(g,f,0.5,0.5),y=_utv2.pointQuadrant(x,j,0.5,0.5);
!(q&y)&&!(n&y)&&(u=!0)
}!0===u?(x!==j?(u=x,n=j,1==x?(j=1,q=0):(j=0,q=1)):(q=x,n=1==x?u=0:u=1),d[3]={
x:u,y:j
},d[4]={
x:q,y:n
}):(x!==j?(u=
x,n=j,1==x?(j=Math.max(e,f),q=Math.min(b,g)):(j=Math.min(e,f),q=Math.max(b,g))):(q=x,1==x?(u=Math.min(b,g),n=Math.min(e,f)):(u=Math.max(b,g),n=Math.max(e,f))),u===b&&j===e||u===g&&j===f?q===b&&n===e||q===g&&n===f||(d[3]={
x:q,y:n
}):d[3]={
x:u,y:j
});
d=this._pointsToConvexHull(d)
}this.defaultTileVerticesDef[c]=d
}return d
},_pointsToConvexHull:function(b){
if(3>b.length)return b;
var c,d,e=0,f=b[e],g;
c=1;
for(d=b.length;
c<d;
c++)g=b[c],g.y===f.y?g.x<f.x&&(e=c,f=g):g.y<f.y&&(e=c,f=g);
var q=[],n;
c=0;
for(d=b.length;
c<
d;
c++)c!==e&&(g=b[c],n={
x:g.x,y:g.y
},n.angle=Math.atan((g.y-f.y)/(g.x-f.x)),0>n.angle&&(n.angle+=Math.PI),n.distance=(g.x-f.x)*(g.x-f.x)+(g.y-f.y)*(g.y-f.y),n.index=c,q.push(n));
q.sort(function(b,c){
return b.angle<c.angle?-1:b.angle>c.angle?1:b.distance<c.distance?-1:b.distance>c.distance?1:0
});
q.unshift(q[q.length-1],{
x:f.x,y:f.y,index:e
});
e=2;
c=3;
for(d=b.length;
c<=d;
c++){
for(;
0>=this._pointsCW(q[e-1],q[e],q[c]);
)e--;
e++;
f=q[c];
q[c]=q[e];
q[e]=f
}d=[];
for(c=0;
c<=e;
c++)d[c]=b[q[c].index];
return d
},
_pointsCW:function(b,c,d){
return(c.x-b.x)*(d.y-b.y)-(c.y-b.y)*(d.x-b.x)
}
});
Box2D.Common.b2Settings.b2_maxTranslation=10;
Box2D.Common.b2Settings.b2_maxTranslationSquared=100;
Box2D.Common.b2Settings.b2_velocityThreshold=1
});
ig.baked=!0;

ig.module("plugins.box2d.joncomDebug").requires("plugins.box2d.game").defines(function(){
ig.Box2DDebug=ig.Class.extend({
drawer:null,canvas:null,world:null,alpha:0.2,thickness:1,clearBeforeDraw:!1,init:function(b,c,d){
this.world=b;
this.canvas=ig.system.canvas;
this.drawer=new Box2D.Dynamics.b2DebugDraw;
this.drawer.SetSprite(this);
this.drawer.SetDrawScale(1/Box2D.SCALE*ig.system.scale);
this.drawer.SetFillAlpha(c||this.alpha);
this.drawer.SetLineThickness(d||this.thickness);
this.drawer.SetFlags(Box2D.Dynamics.b2DebugDraw.e_shapeBit|
Box2D.Dynamics.b2DebugDraw.e_jointBit);
b.SetDebugDraw(this.drawer)
},draw:function(){
ig.Entity._debugShowBoxes&&(ig.system.context.save(),ig.system.context.translate(-ig.game.screen.x*ig.system.scale,-ig.game.screen.y*ig.system.scale),this.world.DrawDebugData(),ig.system.context.restore())
},clearRect:function(){
this.clearBeforeDraw&&ig.system.context.clearRect(ig.game.screen.x*ig.system.scale,ig.game.screen.y*ig.system.scale,ig.system.width*ig.system.scale,ig.system.height*ig.system.scale)
},beginPath:function(){
ig.system.context.lineWidth=
this.strokeWidth;
ig.system.context.fillStyle=this.fillStyle;
ig.system.context.strokeStyle=this.strokeSyle;
ig.system.context.beginPath()
},arc:function(b,c,d,e,f,g){
ig.system.context.arc(b,c,d,e,f,g)
},closePath:function(){
ig.system.context.closePath()
},fill:function(){
ig.system.context.fillStyle=this.fillStyle;
ig.system.context.fill()
},stroke:function(){
ig.system.context.stroke()
},moveTo:function(b,c){
ig.system.context.moveTo(b,c)
},lineTo:function(b,c){
ig.system.context.lineTo(b,c);
ig.system.context.stroke()
}
});

ig.Game.inject({
loadLevel:function(b){
this.parent(b);
this.debugDrawer=new ig.Box2DDebug(ig.world)
},draw:function(){
this.parent();
this.debugDrawer&&this.debugDrawer.draw()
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
var g=window.innerHeight/mobileHeight,q=window.innerWidth/
mobileWidth;
f.css("left",this.pos.x*q);
f.css("top",this.pos.y*g);
f.css("width",this.size.x*q);
f.css("height",this.size.y*g)
}else g=w/2-destW/2,q=h/2-destH/2,console.log(g,q),f.css("left",g+this.pos.x*multiplier),f.css("top",q+this.pos.y*multiplier),f.css("width",this.size.x*multiplier),f.css("height",this.size.y*multiplier);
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
var g=ig.domHandler.create("a");
e?(ig.domHandler.attr(g,"href",c),ig.domHandler.attr(g,"target","_blank")):ig.domHandler.attr(g,"href",c);
c=ig.domHandler.create("img");
ig.domHandler.css(c,{
width:"100%",height:"100%"
});
ig.domHandler.attr(c,"src",d);
d=Math.min(ig.sizeHandler.scaleRatioMultiplier.x,
ig.sizeHandler.scaleRatioMultiplier.y);
if(ig.ua.mobile){
e=Math.floor(this.pos.x*ig.sizeHandler.scaleRatioMultiplier.x)+"px";
var q=Math.floor(this.pos.y*ig.sizeHandler.scaleRatioMultiplier.y)+"px",n=Math.floor(this.size.x*ig.sizeHandler.scaleRatioMultiplier.x)+"px";
d=Math.floor(this.size.y*ig.sizeHandler.scaleRatioMultiplier.y)+"px"
}else e=ig.domHandler.getElementById("#canvas"),e=ig.domHandler.getOffsets(e),q=e.top,e=Math.floor(e.left+this.pos.x*d)+"px",q=Math.floor(q+this.pos.y*d)+"px",n=Math.floor(this.size.x*
d)+"px",d=Math.floor(this.size.y*d)+"px";
ig.domHandler.css(f,{
"float":"left",position:"absolute",left:e,top:q,width:n,height:d,"z-index":3
});
ig.domHandler.addEvent(f,"mousemove",ig.input.mousemove.bind(ig.input),!1);
ig.domHandler.appendChild(g,c);
ig.domHandler.appendChild(f,g);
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
type:ig.Entity.TYPE.A,gravityFactor:0,logo:new ig.AnimationSheet("media/graphics/game/home/moregames.png",114,32),size:{
x:114,y:32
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

ig.module("plugins.box2d.entity").requires("impact.entity","plugins.box2d.game").defines(function(){
ig.Box2DEntity=ig.Entity.extend({
body:null,angle:0,box2dType:null,dynamicType:null,density:null,friction:null,restitution:null,rotate:0,previousBodyPosition:{
x:0,y:0
},previousBodyAngle:0,slowTime:0,init:function(b,c,d){
this.parent(b,c,d);
ig.global.wm||this.createBody()
},createBody:function(){
var b=new Box2D.Dynamics.b2BodyDef;
b.position=new Box2D.Common.Math.b2Vec2((this.pos.x+this.size.x/2)*Box2D.SCALE,
(this.pos.y+this.size.y/2)*Box2D.SCALE);
this.previousBodyPosition={
x:b.position.x,y:b.position.y
};
this.angle&&(b.angle=this.angle);
this.previousBodyAngle=b.angle;
null==this.dynamicType||0==this.dynamicType?b.type=Box2D.Dynamics.b2Body.b2_dynamicBody:1==this.dynamicType?b.type=Box2D.Dynamics.b2Body.b2_kinematicBody:2==this.dynamicType&&(b.type=Box2D.Dynamics.b2Body.b2_staticBody);
this.body=ig.world.CreateBody(b);
this.body.entity=this;
b=this.fixture=new Box2D.Dynamics.b2FixtureDef;
null==this.box2dType||
0==this.box2dType?(b.shape=new Box2D.Collision.Shapes.b2PolygonShape,b.shape.SetAsBox(this.size.x/2*Box2D.SCALE,this.size.y/2*Box2D.SCALE)):1==this.box2dType?(b.shape=new Box2D.Collision.Shapes.b2CircleShape,b.shape.SetRadius(this.size.x/2*Box2D.SCALE)):2==this.box2dType&&(b.shape=new Box2D.Collision.Shapes.b2PolygonShape,b.shape.SetAsArray(this.vertices,this.vertices.length));
this.density&&(b.density=this.density);
this.friction&&(b.friction=this.friction);
this.restitution&&(b.restitution=this.restitution);

this.body.CreateFixture(b);
this.body.SetUserData(this)
},update:function(){
var b=this.body.GetPosition();
this.previousBodyPosition={
x:this.pos.x,y:this.pos.y
};
this.pos={
x:b.x/Box2D.SCALE-this.size.x/2,y:b.y/Box2D.SCALE-this.size.y/2
};
this.previousBodyAngle=this.angle;
this.angle=this.body.GetAngle().round(2);
this.currentAnim&&(this.currentAnim.update(),this.currentAnim.angle=this.angle)
},beginContact:function(){

},endContact:function(){

},postSolve:function(){

},preSolve:function(){

},processCollisionQueues:function(){
for(var b in this.checkQueue){
var c=
this.checkQueue[b];
0<this.entityContactCount[b]?this.check(c):delete this.checkQueue[b]
}for(var d in this.collideQueue)for(b in this.collideQueue[d])c=this.collideQueue[d][b],this.collideWith(c,d),delete this.collideQueue[d][b]
},kill:function(){
this.body&&ig.game.queueDestroyBody(this.body);
this.parent()
}
})
});
ig.baked=!0;

ig.module("game.entities.pointer").requires("impact.entity","plugins.box2d.entity").defines(function(){
EntityPointer=ig.Entity.extend({
checkAgainst:ig.Entity.TYPE.BOTH,isFirstPressed:!1,isPressed:!1,isReleased:!1,isHovering:!1,hoveringItem:null,objectArray:[],clickedObjectList:[],ignorePause:!0,boxPos:{
x:0,y:0
},zIndex:5E3,size:{
x:5,y:5
},check:function(b){
this.objectArray.push(b)
},clickObject:function(b){
this.isFirstPressed&&"function"==typeof b.clicked&&(b.clicked(),this.addToClickedObjectList(b));

this.isPressed&&!this.isReleased&&"function"==typeof b.clicking&&b.clicking();
this.isReleased&&"function"==typeof b.released&&(b.released(),this.removeFromClickedObjectList(b))
},refreshPos:function(){
this.pos=ig.game.io.getClickPos();
this.boxPos.x=this.pos.x*Box2D.SCALE;
this.boxPos.y=this.pos.y*Box2D.SCALE
},update:function(){
this.parent();
this.refreshPos();
this.pos.x-=6;
this.pos.y-=6;
var b=null,c=-1;
for(a=this.objectArray.length-1;
-1<a;
a--)this.objectArray[a].zIndex>c&&(c=this.objectArray[a].zIndex,
b=this.objectArray[a]);
if(null!=b)null!=this.hoveringItem?this.hoveringItem!=b&&("function"==typeof this.hoveringItem.leave&&this.hoveringItem.leave(),"function"==typeof b.over&&b.over()):"function"==typeof b.over&&b.over(),this.hoveringItem=b,this.clickObject(b),this.objectArray=[];
else if(null!=this.hoveringItem&&"function"==typeof this.hoveringItem.leave&&(this.hoveringItem.leave(),this.hoveringItem=null),this.isReleased){
for(b=0;
b<this.clickedObjectList.length;
b++)c=this.clickedObjectList[b],
"function"==typeof c.releasedOutside&&c.releasedOutside();
this.clickedObjectList=[]
}this.isFirstPressed=ig.input.pressed("click");
this.isReleased=ig.input.released("click");
this.isPressed=ig.input.state("click")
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
x:5,y:5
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
var g=w/2-destW/2,q=h/
2-destH/2;
w==mobileWidth?($("#"+f.id).css("left",this.pos.x),$("#"+f.id).css("top",this.pos.y)):($("#"+f.id).css("left",g+this.pos.x*multiplier),$("#"+f.id).css("top",q+this.pos.y*multiplier));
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

ig.module("game.entities.homecontrol").requires("impact.entity").defines(function(){
EntityHomecontrol=ig.Entity.extend({
bgImage:new ig.Image("media/graphics/game/home/menubg.png"),title:new ig.Image("media/graphics/game/home/title.png"),playRect:{
x:265,y:335,w:110,h:30
},optionsRect:{
x:265,y:380,w:110,h:30
},moreGamesRect:{
x:265,y:415,w:110,h:30
},pointer:null,gravityFactor:0,init:function(b,c,d){
this.parent(b,c,d);
ig.game.spawnEntity(EntityOptionsButton,265,375);
ig.game.spawnEntity(EntityButtonMoreGames,
265,415);
ig.game.spawnEntity(EntityPlayButton,265,335);
this.optionReleased=this.optionPressed=this.playReleased=this.playPressed=!1;
this.targetLevelSelect=100;
ig.game.getBgmVolume();
ig.game.getSfxVolume();
ig.soundHandler.bgmPlayer.volume(ig.game.volBgm);
ig.soundHandler.sfxPlayer.volume(ig.game.volSfx);
this.playActive=this.optionsActive=!1
},ready:function(){
this.pointer=ig.game.getEntitiesByType(EntityPointer)[0]
},draw:function(){
this.bgImage.draw(this.pos.x-this.offset.x-ig.game._rscreen.x,this.pos.y-
this.offset.y-ig.game._rscreen.y);
this.title.draw(145,225)
},aabbCheck:function(b,c){
return b.x+b.w>c.x&&b.x<c.x+c.w&&b.y+b.h>c.y&&b.y<c.y+c.h?!0:!1
},checkMainClicks:function(){
if(ig.input.pressed("click")){
this.pointer.refreshPos();
var b={

};
b.x=this.pointer.pos.x;
b.y=this.pointer.pos.y;
b.w=this.pointer.size.x;
b.h=this.pointer.size.y;
if(this.aabbCheck(b,this.playRect)){
var c=ig.game.getEntitiesByType(EntityPlayButton)[0];
c&&!1==this.optionsActive&&(c.setScale(0.9,0.9),this.playPressed=!0)
}else if(this.aabbCheck(b,
this.optionsRect)&&(b=ig.game.getEntitiesByType(EntityOptionsButton)[0])&&!1==this.playActive)b.setScale(0.9,0.9),this.optionPressed=!0
}ig.input.released("click")&&(this.pointer.refreshPos(),b={

},b.x=this.pointer.pos.x,b.y=this.pointer.pos.y,b.w=this.pointer.size.x,b.h=this.pointer.size.y,this.aabbCheck(b,this.playRect)?((c=ig.game.getEntitiesByType(EntityPlayButton)[0])&&c.setScale(1,1),!0==this.playPressed&&(this.playReleased=!0,this.playPressed=!1,ig.soundHandler.sfxPlayer.play("button"))):(this.playPressed=
!1,(c=ig.game.getEntitiesByType(EntityPlayButton)[0])&&c.setScale(1,1)),this.aabbCheck(b,this.optionsRect)?((b=ig.game.getEntitiesByType(EntityOptionsButton)[0])&&b.setScale(1,1),!0==this.optionPressed&&(this.optionReleased=!0,this.optionPressed=!1,ig.soundHandler.sfxPlayer.play("button"))):(this.optionPressed=!1,(b=ig.game.getEntitiesByType(EntityOptionsButton)[0])&&b.setScale(1,1)))
},update:function(){
this.checkMainClicks();
!0==this.playReleased&&(ig.game.spawnEntity(EntityLevelselect,-500,50),
this.playReleased=!1,this.playActive=!0,this.killButtons());
!0==this.optionReleased&&(ig.game.spawnEntity(EntitySettings,-500,50),this.optionReleased=!1,this.optionsActive=!0,this.killButtons());
this.parent()
},killButtons:function(){
var b=ig.game.getEntitiesByType("EntityPlayButton")[0];
b&&b.kill();
(b=ig.game.getEntitiesByType("EntityOptionsButton")[0])&&b.kill();
if(b=ig.game.getEntitiesByType("EntityButtonMoreGames")[0])b.hide(),b.kill()
},spawnButtons:function(){
ig.game.spawnEntity(EntityPlayButton,
265,335);
ig.game.spawnEntity(EntityOptionsButton,265,375);
ig.game.spawnEntity(EntityButtonMoreGames,265,415)
}
});
EntityOptionsButton=ig.Entity.extend({
animSheet:new ig.AnimationSheet("media/graphics/game/home/options.png",114,32),size:{
x:114,y:32
},zIndex:100,gravityFactor:0,init:function(b,c,d){
this.parent(b,c,d);
this.addAnim("idle",1,[0])
}
});
EntityPlayButton=ig.Entity.extend({
animSheet:new ig.AnimationSheet("media/graphics/game/home/play.png",114,33),size:{
x:114,y:33
},zIndex:100,gravityFactor:0,init:function(b,
c,d){
this.parent(b,c,d);
this.addAnim("idle",1,[0])
}
})
});
ig.baked=!0;

ig.module("game.entities.levelselect").requires("impact.entity").defines(function(){
EntityLevelselect=ig.Entity.extend({
closePlay:{
x:490,y:105,w:30,h:30
},rightArrow:{
x:520,y:235,w:21,h:40
},leftArrow:{
x:75,y:235,w:21,h:40
},lvl1:{
x:125,y:135,w:70,h:75
},lvl2:{
x:220,y:135,w:70,h:75
},lvl3:{
x:315,y:135,w:70,h:75
},lvl4:{
x:410,y:135,w:70,h:75
},lvl5:{
x:125,y:220,w:70,h:75
},lvl6:{
x:220,y:220,w:70,h:75
},lvl7:{
x:315,y:220,w:70,h:75
},lvl8:{
x:410,y:220,w:70,h:75
},lvl9:{
x:125,y:305,w:70,h:75
},lvl10:{
x:220,y:305,
w:70,h:75
},lvl11:{
x:315,y:305,w:70,h:75
},lvl12:{
x:410,y:305,w:70,h:75
},levelSheet:1,animSheet:new ig.AnimationSheet("media/graphics/game/home/levelselect.png",418,340),zIndex:101,gravityFactor:0,init:function(b,c,d){
this.parent(b,c,d);
this.addAnim("idle",1,[0]);
this.pointer=ig.game.getEntitiesByType(EntityPointer)[0];
ig.game.spawnEntity(EntityRightArrow,-80,230);
this.tween({
pos:{
x:100,y:50
}
},0.8,{
easing:ig.Tween.Easing.Elastic.EaseOut
}).start();
this.leftArrowReleased=this.leftArrowPressed=this.rightArrowReleased=
this.rightArrowPressed=!1;
this.buttonDelay=new ig.Timer;
this.lvlPressed=!1
},draw:function(){
this.parent()
},aabbCheck:function(b,c){
return b.x+b.w>c.x&&b.x<c.x+c.w&&b.y+b.h>c.y&&b.y<c.y+c.h?!0:!1
},checkMainClicks:function(){
if(ig.input.pressed("click")){
this.pointer.refreshPos();
var b={

};
b.x=this.pointer.pos.x;
b.y=this.pointer.pos.y;
b.w=this.pointer.size.x;
b.h=this.pointer.size.y;
if(this.aabbCheck(b,this.rightArrow)&&1==this.levelSheet){
var c=ig.game.getEntitiesByType(EntityRightArrow)[0];
c&&(c.setScale(0.9,
0.9),this.rightArrowPressed=!0)
}if(this.aabbCheck(b,this.leftArrow)&&2==this.levelSheet&&(c=ig.game.getEntitiesByType(EntityLeftArrow)[0]))c.setScale(0.9,0.9),this.leftArrowPressed=!0;
this.lvlPressed=!0
}if(ig.input.released("click")&&!0==this.lvlPressed){
this.lvlPressed=!1;
this.pointer.refreshPos();
b={

};
b.x=this.pointer.pos.x;
b.y=this.pointer.pos.y;
b.w=this.pointer.size.x;
b.h=this.pointer.size.y;
this.aabbCheck(b,this.rightArrow)&&1==this.levelSheet?(this.buttonDelay.reset(),(c=ig.game.getEntitiesByType(EntityRightArrow)[0])&&
c.setScale(1,1),!0==this.rightArrowPressed&&(this.rightArrowReleased=!0,this.rightArrowPressed=!1),ig.soundHandler.sfxPlayer.play("button")):(this.rightArrowPressed=!1,(c=ig.game.getEntitiesByType(EntityRightArrow)[0])&&c.setScale(1,1));
this.aabbCheck(b,this.leftArrow)&&2==this.levelSheet?(this.buttonDelay.reset(),(c=ig.game.getEntitiesByType(EntityLeftArrow)[0])&&c.setScale(1,1),!0==this.leftArrowPressed&&(this.leftArrowReleased=!0,this.leftArrowPressed=!1),ig.soundHandler.sfxPlayer.play("button")):
(this.leftArrowPressed=!1,(c=ig.game.getEntitiesByType(EntityLeftArrow)[0])&&c.setScale(1,1));
if(this.aabbCheck(b,this.closePlay)){
this.killLevelSheetOne();
this.killLevelSheetTwo();
(c=ig.game.getEntitiesByType(EntityLeftArrow)[0])&&c.kill();
(c=ig.game.getEntitiesByType(EntityRightArrow)[0])&&c.kill();
ig.soundHandler.sfxPlayer.play("button");
if(c=ig.game.getEntitiesByType("EntityHomecontrol")[0])c.playActive=!1,c.spawnButtons();
this.kill()
}this.aabbCheck(b,this.lvl1)&&1==this.levelSheet&&(ig.soundHandler.sfxPlayer.play("button"),
ig.game.director.loadLevel(2),ig.game.spawnEntity(EntityWorld,0,0,{
level:1
}));
this.aabbCheck(b,this.lvl2)&&0!=ig.game.unlockedLevel[1]&&1==this.levelSheet&&(ig.soundHandler.sfxPlayer.play("button"),ig.game.director.loadLevel(2),ig.game.spawnEntity(EntityWorld,0,0,{
level:2
}));
this.aabbCheck(b,this.lvl3)&&0!=ig.game.unlockedLevel[2]&&1==this.levelSheet&&(ig.soundHandler.sfxPlayer.play("button"),ig.game.director.loadLevel(2),ig.game.spawnEntity(EntityWorld,0,0,{
level:3
}));
this.aabbCheck(b,this.lvl4)&&
0!=ig.game.unlockedLevel[3]&&1==this.levelSheet&&(ig.soundHandler.sfxPlayer.play("button"),ig.game.director.loadLevel(2),ig.game.spawnEntity(EntityWorld,0,0,{
level:4
}));
this.aabbCheck(b,this.lvl5)&&0!=ig.game.unlockedLevel[4]&&1==this.levelSheet&&(ig.soundHandler.sfxPlayer.play("button"),ig.game.director.loadLevel(2),ig.game.spawnEntity(EntityWorld,0,0,{
level:5
}));
this.aabbCheck(b,this.lvl6)&&0!=ig.game.unlockedLevel[5]&&1==this.levelSheet&&(ig.soundHandler.sfxPlayer.play("button"),ig.game.director.loadLevel(2),
ig.game.spawnEntity(EntityWorld,0,0,{
level:6
}));
this.aabbCheck(b,this.lvl7)&&0!=ig.game.unlockedLevel[6]&&1==this.levelSheet&&(ig.soundHandler.sfxPlayer.play("button"),ig.game.director.loadLevel(2),ig.game.spawnEntity(EntityWorld,0,0,{
level:7
}));
this.aabbCheck(b,this.lvl8)&&0!=ig.game.unlockedLevel[7]&&1==this.levelSheet&&(ig.soundHandler.sfxPlayer.play("button"),ig.game.director.loadLevel(2),ig.game.spawnEntity(EntityWorld,0,0,{
level:8
}));
this.aabbCheck(b,this.lvl9)&&0!=ig.game.unlockedLevel[8]&&
1==this.levelSheet&&(ig.soundHandler.sfxPlayer.play("button"),ig.game.director.loadLevel(2),ig.game.spawnEntity(EntityWorld,0,0,{
level:9
}));
this.aabbCheck(b,this.lvl10)&&0!=ig.game.unlockedLevel[9]&&1==this.levelSheet&&(ig.soundHandler.sfxPlayer.play("button"),ig.game.director.loadLevel(2),ig.game.spawnEntity(EntityWorld,0,0,{
level:10
}));
this.aabbCheck(b,this.lvl11)&&0!=ig.game.unlockedLevel[10]&&1==this.levelSheet&&(ig.soundHandler.sfxPlayer.play("button"),ig.game.director.loadLevel(2),ig.game.spawnEntity(EntityWorld,
0,0,{
level:11
}));
this.aabbCheck(b,this.lvl12)&&0!=ig.game.unlockedLevel[11]&&1==this.levelSheet&&(ig.soundHandler.sfxPlayer.play("button"),ig.game.director.loadLevel(2),ig.game.spawnEntity(EntityWorld,0,0,{
level:12
}));
2==this.levelSheet&&this.aabbCheck(b,this.lvl1)&&0!=ig.game.unlockedLevel[12]&&(ig.soundHandler.sfxPlayer.play("button"),ig.game.director.loadLevel(2),ig.game.spawnEntity(EntityWorld,0,0,{
level:13
}));
2==this.levelSheet&&this.aabbCheck(b,this.lvl2)&&0!=ig.game.unlockedLevel[13]&&(ig.soundHandler.sfxPlayer.play("button"),
ig.game.director.loadLevel(2),ig.game.spawnEntity(EntityWorld,0,0,{
level:14
}));
2==this.levelSheet&&this.aabbCheck(b,this.lvl3)&&0!=ig.game.unlockedLevel[14]&&(ig.soundHandler.sfxPlayer.play("button"),ig.game.director.loadLevel(2),ig.game.spawnEntity(EntityWorld,0,0,{
level:15
}));
2==this.levelSheet&&this.aabbCheck(b,this.lvl4)&&0!=ig.game.unlockedLevel[15]&&(ig.soundHandler.sfxPlayer.play("button"),ig.game.director.loadLevel(2),ig.game.spawnEntity(EntityWorld,0,0,{
level:16
}));
2==this.levelSheet&&this.aabbCheck(b,
this.lvl5)&&0!=ig.game.unlockedLevel[16]&&(ig.soundHandler.sfxPlayer.play("button"),ig.game.director.loadLevel(2),ig.game.spawnEntity(EntityWorld,0,0,{
level:17
}));
2==this.levelSheet&&this.aabbCheck(b,this.lvl6)&&0!=ig.game.unlockedLevel[17]&&(ig.soundHandler.sfxPlayer.play("button"),ig.game.director.loadLevel(2),ig.game.spawnEntity(EntityWorld,0,0,{
level:18
}));
2==this.levelSheet&&this.aabbCheck(b,this.lvl7)&&0!=ig.game.unlockedLevel[18]&&(ig.soundHandler.sfxPlayer.play("button"),ig.game.director.loadLevel(2),
ig.game.spawnEntity(EntityWorld,0,0,{
level:19
}));
2==this.levelSheet&&this.aabbCheck(b,this.lvl8)&&0!=ig.game.unlockedLevel[19]&&(ig.soundHandler.sfxPlayer.play("button"),ig.game.director.loadLevel(2),ig.game.spawnEntity(EntityWorld,0,0,{
level:20
}))
}
},update:function(){
this.init&&(this.loadLevelSheetOneTween(),this.init=!1);
this.checkMainClicks();
1==this.levelSheet&&!0==this.rightArrowReleased&&0.1<this.buttonDelay.delta()&&(this.loadLevelSheetTwo(),this.levelSheet=2,this.rightArrowReleased=!1);
2==
this.levelSheet&&!0==this.leftArrowReleased&&0.1<this.buttonDelay.delta()&&(this.loadLevelSheetOne(),this.levelSheet=1,this.leftArrowReleased=!1);
this.parent()
},killLevelSheetOne:function(){
var b=ig.game.getEntitiesByType("EntityRightArrow")[0];
b&&b.kill();
(b=ig.game.getEntitiesByType(EntityLevelOne)[0])&&b.kill();
(b=ig.game.getEntitiesByType(EntityLevelTwo)[0])&&b.kill();
(b=ig.game.getEntitiesByType(EntityLevelThree)[0])&&b.kill();
(b=ig.game.getEntitiesByType(EntityLevelFour)[0])&&b.kill();
(b=ig.game.getEntitiesByType(EntityLevelFive)[0])&&
b.kill();
(b=ig.game.getEntitiesByType(EntityLevelSix)[0])&&b.kill();
(b=ig.game.getEntitiesByType(EntityLevelSeven)[0])&&b.kill();
(b=ig.game.getEntitiesByType(EntityLevelEight)[0])&&b.kill();
(b=ig.game.getEntitiesByType(EntityLevelNine)[0])&&b.kill();
(b=ig.game.getEntitiesByType(EntityLevelTen)[0])&&b.kill();
(b=ig.game.getEntitiesByType(EntityLevelEleven)[0])&&b.kill();
(b=ig.game.getEntitiesByType(EntityLevelTwelve)[0])&&b.kill()
},loadLevelSheetTwo:function(){
this.killLevelSheetOne();
ig.game.spawnEntity(EntityLevelThirteen,
125,135);
ig.game.spawnEntity(EntityLevelFourteen,220,135);
ig.game.spawnEntity(EntityLevelFifteen,315,135);
ig.game.spawnEntity(EntityLevelSixteen,410,135);
ig.game.spawnEntity(EntityLevelSeventeen,125,220);
ig.game.spawnEntity(EntityLevelEighteen,220,220);
ig.game.spawnEntity(EntityLevelNineteen,315,220);
ig.game.spawnEntity(EntityLevelTwenty,410,220);
ig.game.spawnEntity(EntityLeftArrow,-60,230)
},killLevelSheetTwo:function(){
var b=ig.game.getEntitiesByType("EntityLeftArrow")[0];
b&&b.kill();
(b=ig.game.getEntitiesByType(EntityLevelThirteen)[0])&&
b.kill();
(b=ig.game.getEntitiesByType(EntityLevelFourteen)[0])&&b.kill();
(b=ig.game.getEntitiesByType(EntityLevelFifteen)[0])&&b.kill();
(b=ig.game.getEntitiesByType(EntityLevelSixteen)[0])&&b.kill();
(b=ig.game.getEntitiesByType(EntityLevelSeventeen)[0])&&b.kill();
(b=ig.game.getEntitiesByType(EntityLevelEighteen)[0])&&b.kill();
(b=ig.game.getEntitiesByType(EntityLevelNineteen)[0])&&b.kill();
(b=ig.game.getEntitiesByType(EntityLevelTwenty)[0])&&b.kill()
},loadLevelSheetOneTween:function(){
this.killLevelSheetTwo();

ig.game.spawnEntity(EntityLevelOne,-475,135);
ig.game.spawnEntity(EntityLevelTwo,-380,135);
ig.game.spawnEntity(EntityLevelThree,-285,135);
ig.game.spawnEntity(EntityLevelFour,-190,135);
ig.game.spawnEntity(EntityLevelFive,-475,220);
ig.game.spawnEntity(EntityLevelSix,-380,220);
ig.game.spawnEntity(EntityLevelSeven,-285,220);
ig.game.spawnEntity(EntityLevelEight,-190,220);
ig.game.spawnEntity(EntityLevelNine,-475,305);
ig.game.spawnEntity(EntityLevelTen,-380,305);
ig.game.spawnEntity(EntityLevelEleven,-285,
305);
ig.game.spawnEntity(EntityLevelTwelve,-190,305)
},loadLevelSheetOne:function(){
this.killLevelSheetTwo();
ig.game.spawnEntity(EntityLevelOne,125,135);
ig.game.spawnEntity(EntityLevelTwo,220,135);
ig.game.spawnEntity(EntityLevelThree,315,135);
ig.game.spawnEntity(EntityLevelFour,410,135);
ig.game.spawnEntity(EntityLevelFive,125,220);
ig.game.spawnEntity(EntityLevelSix,220,220);
ig.game.spawnEntity(EntityLevelSeven,315,220);
ig.game.spawnEntity(EntityLevelEight,410,220);
ig.game.spawnEntity(EntityLevelNine,
125,305);
ig.game.spawnEntity(EntityLevelTen,220,305);
ig.game.spawnEntity(EntityLevelEleven,315,305);
ig.game.spawnEntity(EntityLevelTwelve,410,305);
ig.game.spawnEntity(EntityRightArrow,650,230)
}
});
EntityRightArrow=ig.Entity.extend({
animSheet:new ig.AnimationSheet("media/graphics/game/home/arrow.png",23,51),size:{
x:23,y:51
},zIndex:102,gravityFactor:0,init:function(b,c,d){
this.parent(b,c,d);
this.addAnim("idle",1,[0]);
this.tween({
pos:{
x:520,y:230
}
},0.8,{
easing:ig.Tween.Easing.Elastic.EaseOut
}).start()
}
});

EntityLeftArrow=ig.Entity.extend({
animSheet:new ig.AnimationSheet("media/graphics/game/home/arrow.png",23,51),size:{
x:23,y:51
},zIndex:102,gravityFactor:0,init:function(b,c,d){
this.parent(b,c,d);
this.addAnim("idle",1,[0]);
this.currentAnim.flip.x=!0;
this.tween({
pos:{
x:70,y:230
}
},0.8,{
easing:ig.Tween.Easing.Elastic.EaseOut
}).start()
}
});
EntityLevelOne=ig.Entity.extend({
animSheet:new ig.AnimationSheet("media/graphics/game/home/lvl1.png",73,74),size:{
x:73,y:74
},zIndex:102,gravityFactor:0,init:function(b,
c,d){
this.parent(b,c,d);
this.addAnim("unlock",1,[1]);
this.addAnim("onestar",1,[2]);
this.addAnim("twostar",1,[3]);
this.addAnim("threestar",1,[4]);
ig.game.getUnlockedLevel();
4==ig.game.unlockedLevel[0]?this.currentAnim=this.anims.threestar:3==ig.game.unlockedLevel[0]?this.currentAnim=this.anims.twostar:2==ig.game.unlockedLevel[0]?this.currentAnim=this.anims.onestar:1==ig.game.unlockedLevel[0]&&(this.currentAnim=this.anims.unlock);
this.tween({
pos:{
x:125,y:135
}
},0.8,{
easing:ig.Tween.Easing.Elastic.EaseOut
}).start()
}
});

EntityLevelTwo=ig.Entity.extend({
animSheet:new ig.AnimationSheet("media/graphics/game/home/lvl2.png",73,74),size:{
x:73,y:74
},zIndex:102,gravityFactor:0,init:function(b,c,d){
this.parent(b,c,d);
this.addAnim("lock",1,[0]);
this.addAnim("unlock",1,[1]);
this.addAnim("onestar",1,[2]);
this.addAnim("twostar",1,[3]);
this.addAnim("threestar",1,[4]);
ig.game.getUnlockedLevel();
0==ig.game.unlockedLevel[1]?this.currentAnim=this.anims.lock:1==ig.game.unlockedLevel[1]?this.currentAnim=this.anims.unlock:2==ig.game.unlockedLevel[1]?
this.currentAnim=this.anims.onestar:3==ig.game.unlockedLevel[1]?this.currentAnim=this.anims.twostar:4==ig.game.unlockedLevel[1]&&(this.currentAnim=this.anims.threestar);
this.tween({
pos:{
x:220,y:135
}
},0.8,{
easing:ig.Tween.Easing.Elastic.EaseOut
}).start()
}
});
EntityLevelThree=ig.Entity.extend({
animSheet:new ig.AnimationSheet("media/graphics/game/home/lvl3.png",73,74),size:{
x:73,y:74
},zIndex:102,gravityFactor:0,init:function(b,c,d){
this.parent(b,c,d);
this.addAnim("lock",1,[0]);
this.addAnim("unlock",1,
[1]);
this.addAnim("onestar",1,[2]);
this.addAnim("twostar",1,[3]);
this.addAnim("threestar",1,[4]);
ig.game.getUnlockedLevel();
0==ig.game.unlockedLevel[2]?this.currentAnim=this.anims.lock:1==ig.game.unlockedLevel[2]?this.currentAnim=this.anims.unlock:2==ig.game.unlockedLevel[2]?this.currentAnim=this.anims.onestar:3==ig.game.unlockedLevel[2]?this.currentAnim=this.anims.twostar:4==ig.game.unlockedLevel[2]&&(this.currentAnim=this.anims.threestar);
this.tween({
pos:{
x:315,y:135
}
},0.8,{
easing:ig.Tween.Easing.Elastic.EaseOut
}).start()
}
});

EntityLevelFour=ig.Entity.extend({
animSheet:new ig.AnimationSheet("media/graphics/game/home/lvl4.png",73,74),size:{
x:73,y:74
},zIndex:102,gravityFactor:0,init:function(b,c,d){
this.parent(b,c,d);
this.addAnim("lock",1,[0]);
this.addAnim("unlock",1,[1]);
this.addAnim("onestar",1,[2]);
this.addAnim("twostar",1,[3]);
this.addAnim("threestar",1,[4]);
ig.game.getUnlockedLevel();
0==ig.game.unlockedLevel[3]?this.currentAnim=this.anims.lock:1==ig.game.unlockedLevel[3]?this.currentAnim=this.anims.unlock:2==ig.game.unlockedLevel[3]?
this.currentAnim=this.anims.onestar:3==ig.game.unlockedLevel[3]?this.currentAnim=this.anims.twostar:4==ig.game.unlockedLevel[3]&&(this.currentAnim=this.anims.threestar);
this.tween({
pos:{
x:410,y:135
}
},0.8,{
easing:ig.Tween.Easing.Elastic.EaseOut
}).start()
}
});
EntityLevelFive=ig.Entity.extend({
animSheet:new ig.AnimationSheet("media/graphics/game/home/lvl5.png",73,74),size:{
x:73,y:74
},zIndex:102,gravityFactor:0,init:function(b,c,d){
this.parent(b,c,d);
this.addAnim("lock",1,[0]);
this.addAnim("unlock",1,
[1]);
this.addAnim("onestar",1,[2]);
this.addAnim("twostar",1,[3]);
this.addAnim("threestar",1,[4]);
ig.game.getUnlockedLevel();
0==ig.game.unlockedLevel[4]?this.currentAnim=this.anims.lock:1==ig.game.unlockedLevel[4]?this.currentAnim=this.anims.unlock:2==ig.game.unlockedLevel[4]?this.currentAnim=this.anims.onestar:3==ig.game.unlockedLevel[4]?this.currentAnim=this.anims.twostar:4==ig.game.unlockedLevel[4]&&(this.currentAnim=this.anims.threestar);
this.tween({
pos:{
x:125,y:220
}
},0.8,{
easing:ig.Tween.Easing.Elastic.EaseOut
}).start()
}
});

EntityLevelSix=ig.Entity.extend({
animSheet:new ig.AnimationSheet("media/graphics/game/home/lvl6.png",73,74),size:{
x:73,y:74
},zIndex:102,gravityFactor:0,init:function(b,c,d){
this.parent(b,c,d);
this.addAnim("lock",1,[0]);
this.addAnim("unlock",1,[1]);
this.addAnim("onestar",1,[2]);
this.addAnim("twostar",1,[3]);
this.addAnim("threestar",1,[4]);
ig.game.getUnlockedLevel();
0==ig.game.unlockedLevel[5]?this.currentAnim=this.anims.lock:1==ig.game.unlockedLevel[5]?this.currentAnim=this.anims.unlock:2==ig.game.unlockedLevel[5]?
this.currentAnim=this.anims.onestar:3==ig.game.unlockedLevel[5]?this.currentAnim=this.anims.twostar:4==ig.game.unlockedLevel[5]&&(this.currentAnim=this.anims.threestar);
this.tween({
pos:{
x:220,y:220
}
},0.8,{
easing:ig.Tween.Easing.Elastic.EaseOut
}).start()
}
});
EntityLevelSeven=ig.Entity.extend({
animSheet:new ig.AnimationSheet("media/graphics/game/home/lvl7.png",73,74),size:{
x:73,y:74
},zIndex:102,gravityFactor:0,init:function(b,c,d){
this.parent(b,c,d);
this.addAnim("lock",1,[0]);
this.addAnim("unlock",1,
[1]);
this.addAnim("onestar",1,[2]);
this.addAnim("twostar",1,[3]);
this.addAnim("threestar",1,[4]);
ig.game.getUnlockedLevel();
0==ig.game.unlockedLevel[6]?this.currentAnim=this.anims.lock:1==ig.game.unlockedLevel[6]?this.currentAnim=this.anims.unlock:2==ig.game.unlockedLevel[6]?this.currentAnim=this.anims.onestar:3==ig.game.unlockedLevel[6]?this.currentAnim=this.anims.twostar:4==ig.game.unlockedLevel[6]&&(this.currentAnim=this.anims.threestar);
this.tween({
pos:{
x:315,y:220
}
},0.8,{
easing:ig.Tween.Easing.Elastic.EaseOut
}).start()
}
});

EntityLevelEight=ig.Entity.extend({
animSheet:new ig.AnimationSheet("media/graphics/game/home/lvl8.png",73,74),size:{
x:73,y:74
},zIndex:102,gravityFactor:0,init:function(b,c,d){
this.parent(b,c,d);
this.addAnim("lock",1,[0]);
this.addAnim("unlock",1,[1]);
this.addAnim("onestar",1,[2]);
this.addAnim("twostar",1,[3]);
this.addAnim("threestar",1,[4]);
ig.game.getUnlockedLevel();
0==ig.game.unlockedLevel[7]?this.currentAnim=this.anims.lock:1==ig.game.unlockedLevel[7]?this.currentAnim=this.anims.unlock:2==ig.game.unlockedLevel[7]?
this.currentAnim=this.anims.onestar:3==ig.game.unlockedLevel[7]?this.currentAnim=this.anims.twostar:4==ig.game.unlockedLevel[7]&&(this.currentAnim=this.anims.threestar);
this.tween({
pos:{
x:410,y:220
}
},0.8,{
easing:ig.Tween.Easing.Elastic.EaseOut
}).start()
}
});
EntityLevelNine=ig.Entity.extend({
animSheet:new ig.AnimationSheet("media/graphics/game/home/lvl9.png",73,74),size:{
x:73,y:74
},zIndex:102,gravityFactor:0,init:function(b,c,d){
this.parent(b,c,d);
this.addAnim("lock",1,[0]);
this.addAnim("unlock",1,
[1]);
this.addAnim("onestar",1,[2]);
this.addAnim("twostar",1,[3]);
this.addAnim("threestar",1,[4]);
ig.game.getUnlockedLevel();
0==ig.game.unlockedLevel[8]?this.currentAnim=this.anims.lock:1==ig.game.unlockedLevel[8]?this.currentAnim=this.anims.unlock:2==ig.game.unlockedLevel[8]?this.currentAnim=this.anims.onestar:3==ig.game.unlockedLevel[8]?this.currentAnim=this.anims.twostar:4==ig.game.unlockedLevel[8]&&(this.currentAnim=this.anims.threestar);
this.tween({
pos:{
x:125,y:305
}
},0.8,{
easing:ig.Tween.Easing.Elastic.EaseOut
}).start()
}
});

EntityLevelTen=ig.Entity.extend({
animSheet:new ig.AnimationSheet("media/graphics/game/home/lvl10.png",73,74),size:{
x:73,y:74
},zIndex:102,gravityFactor:0,init:function(b,c,d){
this.parent(b,c,d);
this.addAnim("lock",1,[0]);
this.addAnim("unlock",1,[1]);
this.addAnim("onestar",1,[2]);
this.addAnim("twostar",1,[3]);
this.addAnim("threestar",1,[4]);
ig.game.getUnlockedLevel();
0==ig.game.unlockedLevel[9]?this.currentAnim=this.anims.lock:1==ig.game.unlockedLevel[9]?this.currentAnim=this.anims.unlock:2==ig.game.unlockedLevel[9]?
this.currentAnim=this.anims.onestar:3==ig.game.unlockedLevel[9]?this.currentAnim=this.anims.twostar:4==ig.game.unlockedLevel[9]&&(this.currentAnim=this.anims.threestar);
this.tween({
pos:{
x:220,y:305
}
},0.8,{
easing:ig.Tween.Easing.Elastic.EaseOut
}).start()
}
});
EntityLevelEleven=ig.Entity.extend({
animSheet:new ig.AnimationSheet("media/graphics/game/home/lvl11.png",73,74),size:{
x:73,y:74
},zIndex:102,gravityFactor:0,init:function(b,c,d){
this.parent(b,c,d);
this.addAnim("lock",1,[0]);
this.addAnim("unlock",
1,[1]);
this.addAnim("onestar",1,[2]);
this.addAnim("twostar",1,[3]);
this.addAnim("threestar",1,[4]);
ig.game.getUnlockedLevel();
0==ig.game.unlockedLevel[1]?this.currentAnim=this.anims.lock:1==ig.game.unlockedLevel[10]?this.currentAnim=this.anims.unlock:2==ig.game.unlockedLevel[10]?this.currentAnim=this.anims.onestar:3==ig.game.unlockedLevel[10]?this.currentAnim=this.anims.twostar:4==ig.game.unlockedLevel[10]&&(this.currentAnim=this.anims.threestar);
this.tween({
pos:{
x:315,y:305
}
},0.8,{
easing:ig.Tween.Easing.Elastic.EaseOut
}).start()
}
});

EntityLevelTwelve=ig.Entity.extend({
animSheet:new ig.AnimationSheet("media/graphics/game/home/lvl12.png",73,74),size:{
x:73,y:74
},zIndex:102,gravityFactor:0,init:function(b,c,d){
this.parent(b,c,d);
this.addAnim("lock",1,[0]);
this.addAnim("unlock",1,[1]);
this.addAnim("onestar",1,[2]);
this.addAnim("twostar",1,[3]);
this.addAnim("threestar",1,[4]);
ig.game.getUnlockedLevel();
0==ig.game.unlockedLevel[11]?this.currentAnim=this.anims.lock:1==ig.game.unlockedLevel[11]?this.currentAnim=this.anims.unlock:2==ig.game.unlockedLevel[11]?
this.currentAnim=this.anims.onestar:3==ig.game.unlockedLevel[11]?this.currentAnim=this.anims.twostar:4==ig.game.unlockedLevel[11]&&(this.currentAnim=this.anims.threestar);
this.tween({
pos:{
x:410,y:305
}
},0.8,{
easing:ig.Tween.Easing.Elastic.EaseOut
}).start()
}
});
EntityLevelThirteen=ig.Entity.extend({
animSheet:new ig.AnimationSheet("media/graphics/game/home/lvl13.png",73,74),size:{
x:73,y:74
},zIndex:102,gravityFactor:0,init:function(b,c,d){
this.parent(b,c,d);
this.addAnim("lock",1,[0]);
this.addAnim("unlock",
1,[1]);
this.addAnim("onestar",1,[2]);
this.addAnim("twostar",1,[3]);
this.addAnim("threestar",1,[4]);
ig.game.getUnlockedLevel();
0==ig.game.unlockedLevel[12]?this.currentAnim=this.anims.lock:1==ig.game.unlockedLevel[12]?this.currentAnim=this.anims.unlock:2==ig.game.unlockedLevel[12]?this.currentAnim=this.anims.onestar:3==ig.game.unlockedLevel[12]?this.currentAnim=this.anims.twostar:4==ig.game.unlockedLevel[12]&&(this.currentAnim=this.anims.threestar)
}
});
EntityLevelFourteen=ig.Entity.extend({
animSheet:new ig.AnimationSheet("media/graphics/game/home/lvl14.png",
73,74),size:{
x:73,y:74
},zIndex:102,gravityFactor:0,init:function(b,c,d){
this.parent(b,c,d);
this.addAnim("lock",1,[0]);
this.addAnim("unlock",1,[1]);
this.addAnim("onestar",1,[2]);
this.addAnim("twostar",1,[3]);
this.addAnim("threestar",1,[4]);
ig.game.getUnlockedLevel();
0==ig.game.unlockedLevel[13]?this.currentAnim=this.anims.lock:1==ig.game.unlockedLevel[13]?this.currentAnim=this.anims.unlock:2==ig.game.unlockedLevel[13]?this.currentAnim=this.anims.onestar:3==ig.game.unlockedLevel[13]?this.currentAnim=
this.anims.twostar:4==ig.game.unlockedLevel[13]&&(this.currentAnim=this.anims.threestar)
}
});
EntityLevelFifteen=ig.Entity.extend({
animSheet:new ig.AnimationSheet("media/graphics/game/home/lvl15.png",73,74),size:{
x:73,y:74
},zIndex:102,gravityFactor:0,init:function(b,c,d){
this.parent(b,c,d);
this.addAnim("lock",1,[0]);
this.addAnim("unlock",1,[1]);
this.addAnim("onestar",1,[2]);
this.addAnim("twostar",1,[3]);
this.addAnim("threestar",1,[4]);
ig.game.getUnlockedLevel();
0==ig.game.unlockedLevel[14]?this.currentAnim=
this.anims.lock:1==ig.game.unlockedLevel[14]?this.currentAnim=this.anims.unlock:2==ig.game.unlockedLevel[14]?this.currentAnim=this.anims.onestar:3==ig.game.unlockedLevel[14]?this.currentAnim=this.anims.twostar:4==ig.game.unlockedLevel[14]&&(this.currentAnim=this.anims.threestar)
}
});
EntityLevelSixteen=ig.Entity.extend({
animSheet:new ig.AnimationSheet("media/graphics/game/home/lvl16.png",73,74),size:{
x:73,y:74
},zIndex:102,gravityFactor:0,init:function(b,c,d){
this.parent(b,c,d);
this.addAnim("lock",1,
[0]);
this.addAnim("unlock",1,[1]);
this.addAnim("onestar",1,[2]);
this.addAnim("twostar",1,[3]);
this.addAnim("threestar",1,[4]);
ig.game.getUnlockedLevel();
0==ig.game.unlockedLevel[15]?this.currentAnim=this.anims.lock:1==ig.game.unlockedLevel[15]?this.currentAnim=this.anims.unlock:2==ig.game.unlockedLevel[15]?this.currentAnim=this.anims.onestar:3==ig.game.unlockedLevel[15]?this.currentAnim=this.anims.twostar:4==ig.game.unlockedLevel[15]&&(this.currentAnim=this.anims.threestar)
}
});
EntityLevelSeventeen=
ig.Entity.extend({
animSheet:new ig.AnimationSheet("media/graphics/game/home/lvl17.png",73,74),size:{
x:73,y:74
},zIndex:102,gravityFactor:0,init:function(b,c,d){
this.parent(b,c,d);
this.addAnim("lock",1,[0]);
this.addAnim("unlock",1,[1]);
this.addAnim("onestar",1,[2]);
this.addAnim("twostar",1,[3]);
this.addAnim("threestar",1,[4]);
ig.game.getUnlockedLevel();
0==ig.game.unlockedLevel[16]?this.currentAnim=this.anims.lock:1==ig.game.unlockedLevel[16]?this.currentAnim=this.anims.unlock:2==ig.game.unlockedLevel[16]?
this.currentAnim=this.anims.onestar:3==ig.game.unlockedLevel[16]?this.currentAnim=this.anims.twostar:4==ig.game.unlockedLevel[16]&&(this.currentAnim=this.anims.threestar)
}
});
EntityLevelEighteen=ig.Entity.extend({
animSheet:new ig.AnimationSheet("media/graphics/game/home/lvl18.png",73,74),size:{
x:73,y:74
},zIndex:102,gravityFactor:0,init:function(b,c,d){
this.parent(b,c,d);
this.addAnim("lock",1,[0]);
this.addAnim("unlock",1,[1]);
this.addAnim("onestar",1,[2]);
this.addAnim("twostar",1,[3]);
this.addAnim("threestar",
1,[4]);
ig.game.getUnlockedLevel();
0==ig.game.unlockedLevel[17]?this.currentAnim=this.anims.lock:1==ig.game.unlockedLevel[17]?this.currentAnim=this.anims.unlock:2==ig.game.unlockedLevel[17]?this.currentAnim=this.anims.onestar:3==ig.game.unlockedLevel[17]?this.currentAnim=this.anims.twostar:4==ig.game.unlockedLevel[17]&&(this.currentAnim=this.anims.threestar)
}
});
EntityLevelNineteen=ig.Entity.extend({
animSheet:new ig.AnimationSheet("media/graphics/game/home/lvl19.png",73,74),size:{
x:73,y:74
},zIndex:102,
gravityFactor:0,init:function(b,c,d){
this.parent(b,c,d);
this.addAnim("lock",1,[0]);
this.addAnim("unlock",1,[1]);
this.addAnim("onestar",1,[2]);
this.addAnim("twostar",1,[3]);
this.addAnim("threestar",1,[4]);
ig.game.getUnlockedLevel();
0==ig.game.unlockedLevel[18]?this.currentAnim=this.anims.lock:1==ig.game.unlockedLevel[18]?this.currentAnim=this.anims.unlock:2==ig.game.unlockedLevel[18]?this.currentAnim=this.anims.onestar:3==ig.game.unlockedLevel[18]?this.currentAnim=this.anims.twostar:4==ig.game.unlockedLevel[18]&&
(this.currentAnim=this.anims.threestar)
}
});
EntityLevelTwenty=ig.Entity.extend({
animSheet:new ig.AnimationSheet("media/graphics/game/home/lvl20.png",73,74),size:{
x:73,y:74
},zIndex:102,gravityFactor:0,init:function(b,c,d){
this.parent(b,c,d);
this.addAnim("lock",1,[0]);
this.addAnim("unlock",1,[1]);
this.addAnim("onestar",1,[2]);
this.addAnim("twostar",1,[3]);
this.addAnim("threestar",1,[4]);
ig.game.getUnlockedLevel();
0==ig.game.unlockedLevel[19]?this.currentAnim=this.anims.lock:1==ig.game.unlockedLevel[19]?
this.currentAnim=this.anims.unlock:2==ig.game.unlockedLevel[19]?this.currentAnim=this.anims.onestar:3==ig.game.unlockedLevel[19]?this.currentAnim=this.anims.twostar:4==ig.game.unlockedLevel[19]&&(this.currentAnim=this.anims.threestar)
}
})
});
ig.baked=!0;

ig.module("game.entities.settings").requires("impact.entity").defines(function(){
EntitySettings=ig.Entity.extend({
closeSettings:{
x:490,y:100,w:30,h:30
},sfxKnobImage:new ig.Image("media/graphics/game/home/knob.png"),bgmKnobImage:new ig.Image("media/graphics/game/home/knob.png"),sfxRect:{
x:425,y:195,w:20,h:24
},bgmRect:{
x:425,y:278,w:20,h:24
},animSheet:new ig.AnimationSheet("media/graphics/game/home/settings.png",418,340),size:{
x:418,y:339
},zIndex:99999,gravityFactor:0,sfxPressed:!1,bgmPressed:!1,sfxFinalPosX:null,
bgmFinalPosX:null,volBgm:null,volSfx:null,init:function(b,c,d){
this.parent(b,c,d);
this.addAnim("idle",1,[0]);
this.pointer=ig.game.getEntitiesByType(EntityPointer)[0];
this.tween({
pos:{
x:100,y:50
}
},0.8,{
easing:ig.Tween.Easing.Elastic.EaseOut
}).start();
ig.game.getBgmVolume();
ig.game.getSfxVolume();
this.bgmFinalPosX=1==ig.game.volBgm?425:100*ig.game.volBgm+317;
this.sfxFinalPosX=1==ig.game.volSfx?425:100*ig.game.volSfx+317;
this.volBgm=ig.game.volBgm;
this.volSfx=ig.game.volSfx;
this.bgmInitialPosX=this.bgmFinalPosX;

this.sfxInitialPosX=this.sfxFinalPosX
},draw:function(){
this.parent();
this.context=ig.system.context;
this.context.textAlign="center";
this.context.fillStyle="#ffffff";
this.context.font="25px Georgia";
this.textPosX=this.pos.x-100+250;
this.context.fillText(_STRINGS.CastleSiege.Sfx,this.textPosX,220);
this.context.fillText(_STRINGS.CastleSiege.Music,this.textPosX,300);
!1==this.sfxPressed&&this.sfxKnobImage.draw(this.pos.x-100+this.sfxFinalPosX,198);
!1==this.bgmPressed&&this.bgmKnobImage.draw(this.pos.x-
100+this.bgmFinalPosX,278);
!0==this.sfxPressed&&(this.sfxInitialPosX=this.sfxFinalPosX+this.pointer.pos.x-this.pointerInitialPosX,425<this.sfxInitialPosX&&(this.sfxInitialPosX=425),317>this.sfxInitialPosX&&(this.sfxInitialPosX=317),this.sfxKnobImage.draw(100-this.pos.x+this.sfxInitialPosX,198));
!0==this.bgmPressed&&(this.bgmInitialPosX=this.bgmFinalPosX+this.pointer.pos.x-this.pointerInitialPosX,425<this.bgmInitialPosX&&(this.bgmInitialPosX=425),317>this.bgmInitialPosX&&(this.bgmInitialPosX=317),
this.bgmKnobImage.draw(100-this.pos.x+this.bgmInitialPosX,278))
},aabbCheck:function(b,c){
return b.x+b.w>c.x&&b.x<c.x+c.w&&b.y+b.h>c.y&&b.y<c.y+c.h?!0:!1
},checkMainClicks:function(){
if(ig.input.pressed("click")){
this.pointer.refreshPos();
var b={

};
b.x=this.pointer.pos.x;
b.y=this.pointer.pos.y;
b.w=this.pointer.size.x;
b.h=this.pointer.size.y;
this.sfxRect.x=this.sfxInitialPosX;
this.bgmRect.x=this.bgmInitialPosX;
this.aabbCheck(b,this.sfxRect)&&(this.sfxPressed=!0,this.pointerInitialPosX=this.pointer.pos.x);

this.aabbCheck(b,this.bgmRect)&&(this.bgmPressed=!0,this.pointerInitialPosX=this.pointer.pos.x)
}if(ig.input.released("click")){
this.pointer.refreshPos();
b={

};
b.x=this.pointer.pos.x;
b.y=this.pointer.pos.y;
b.w=this.pointer.size.x;
b.h=this.pointer.size.y;
if(this.aabbCheck(b,this.closeSettings)){
ig.soundHandler.sfxPlayer.play("button");
if(b=ig.game.getEntitiesByType("EntityHomecontrol")[0])b.optionsActive=!1,b.spawnButtons();
!0==ig.game.gamePause&&(ig.game.gamePause=!1);
this.kill()
}!0==this.sfxPressed&&
(this.sfxPressed=!1,this.sfxFinalPosX=this.sfxInitialPosX,ig.game.volSfx=417<this.sfxFinalPosX?1:(this.sfxFinalPosX-317)/100,ig.game.saveSfxVolume());
!0==this.bgmPressed&&(this.bgmPressed=!1,this.bgmFinalPosX=this.bgmInitialPosX,ig.game.volBgm=417<this.bgmFinalPosX?1:(this.bgmFinalPosX-317)/100,ig.game.saveBgmVolume())
}
},update:function(){
this.checkMainClicks();
this.updateBgm();
this.updateSfx();
this.parent()
},updateBgm:function(){
this.volBgm=(this.bgmInitialPosX-317)/100;
1<this.volBgm&&(this.volBgm=
1);
ig.soundHandler.bgmPlayer.volume(this.volBgm)
},updateSfx:function(){
this.volSfx=(this.sfxInitialPosX-317)/100;
1<this.volSfx&&(this.volSfx=1);
ig.soundHandler.sfxPlayer.volume(this.volSfx)
}
})
});
ig.baked=!0;

ig.module("game.entities.world").requires("impact.entity").defines(function(){
EntityWorld=ig.Entity.extend({
level:null,verticesObj:{
75:[{
x:-3,y:-1
},{
x:3,y:-1
},{
x:3,y:1
},{
x:-3,y:1
}],100:[{
x:-4,y:-1
},{
x:4,y:-1
},{
x:4,y:1
},{
x:-4,y:1
}],125:[{
x:-5,y:-1
},{
x:5,y:-1
},{
x:5,y:1
},{
x:-5,y:1
}],150:[{
x:-6,y:-1
},{
x:6,y:-1
},{
x:6,y:1
},{
x:-6,y:1
}],60:[{
x:-3,y:-3
},{
x:3,y:-3
},{
x:3,y:3
},{
x:-3,y:3
}],61:[{
x:-10,y:-1
},{
x:10,y:-1
},{
x:10,y:1
},{
x:-10,y:1
}],62:[{
x:-15,y:-1.3
},{
x:15,y:-1.3
},{
x:15,y:1
},{
x:-15,y:1
}],31:[{
x:-0.2,
y:-2
},{
x:4,y:2
},{
x:-4.3,y:2
}]
},shotsTaken:0,gameOver:!1,shotsAvailable:null,enemyKilled:0,structureSleep:null,percentageDestroyed:0,zIndex:99,init:function(b,c,d){
this.parent(b,c,d);
this.buildLevel();
ig.game.spawnEntity(EntityStatusBar,-1,442);
ig.game.spawnEntity(EntityMenuButton,560,449);
ig.game.spawnEntity(EntityRestartButton,470,449);
ig.game.spawnEntity(EntityProgressUI,120,447);
ig.game.spawnEntity(EntityShotsTaken,273.5,0);
ig.game.spawnEntity(EntityBorder,-300,380);
ig.game.spawnEntity(EntityBorder,
640,380);
this.intactStructure=ig.game.getEntitiesByType(EntityOriShape);
for(i=0;
i<this.intactStructure.length;
i++)!1==this.intactStructure[i].destructable&&(this.intactStructure.splice(i,1),i--);
this.singleStructureValue=100/this.intactStructure.length;
this.bulletReady=!1;
ig.game.getBgmVolume();
ig.game.getSfxVolume();
this.volBgm=ig.game.volBgm;
this.volSfx=ig.game.volSfx;
this.mousePressed=!1
},buildLevel:function(){
1==this.level&&(ig.game.spawnEntity(EntityOriShape,220,358,{
im:new ig.Image("media/graphics/game/stonerect150.png"),
angle:0,vertices:this.verticesObj["150"],name:"floor",destructable:!1
}),ig.game.spawnEntity(EntityOriShape,420,358,{
im:new ig.Image("media/graphics/game/metalrect150.png"),angle:0,vertices:this.verticesObj["150"],name:"floor",destructable:!1
}),ig.game.spawnEntity(EntityOriShape,265,308,{
im:new ig.Image("media/graphics/game/woodrect100.png"),angle:1.5708,vertices:this.verticesObj["100"]
}),ig.game.spawnEntity(EntityOriShape,175,308,{
im:new ig.Image("media/graphics/game/woodrect100.png"),angle:1.5708,
vertices:this.verticesObj["100"]
}),ig.game.spawnEntity(EntityOriShape,375,308,{
im:new ig.Image("media/graphics/game/woodrect100.png"),angle:1.5708,vertices:this.verticesObj["100"]
}),ig.game.spawnEntity(EntityOriShape,465,308,{
im:new ig.Image("media/graphics/game/woodrect100.png"),angle:1.5708,vertices:this.verticesObj["100"]
}),ig.game.spawnEntity(EntityOriShape,420,258,{
im:new ig.Image("media/graphics/game/woodrect150.png"),angle:0,vertices:this.verticesObj["150"],dynamicType:0,name:"ceil"
}),ig.game.spawnEntity(EntityOriShape,
220,258,{
im:new ig.Image("media/graphics/game/woodrect150.png"),angle:0,vertices:this.verticesObj["150"],dynamicType:0
}),ig.game.spawnEntity(EntityOriShape,320.5,239,{
im:new ig.Image("media/graphics/game/icerect125.png"),angle:0,vertices:this.verticesObj["125"],dynamicType:0
}),ig.game.spawnEntity(EntityOriShape,255,210,{
im:new ig.Image("media/graphics/game/icerect100.png"),angle:1.5708,dynamicType:0,vertices:this.verticesObj["100"]
}),ig.game.spawnEntity(EntityOriShape,185,210,{
im:new ig.Image("media/graphics/game/icerect100.png"),
angle:1.5708,dynamicType:0,vertices:this.verticesObj["100"]
}),ig.game.spawnEntity(EntityOriShape,455,210,{
im:new ig.Image("media/graphics/game/icerect100.png"),angle:1.5708,dynamicType:0,vertices:this.verticesObj["100"]
}),ig.game.spawnEntity(EntityOriShape,385,210,{
im:new ig.Image("media/graphics/game/icerect100.png"),angle:1.5708,dynamicType:0,vertices:this.verticesObj["100"]
}),ig.game.spawnEntity(EntityOriShape,220,160,{
im:new ig.Image("media/graphics/game/icerect125.png"),angle:0,vertices:this.verticesObj["125"],
dynamicType:0
}),ig.game.spawnEntity(EntityOriShape,420,160,{
im:new ig.Image("media/graphics/game/icerect125.png"),angle:0,vertices:this.verticesObj["125"],dynamicType:0
}),ig.game.spawnEntity(EntityOriShape,320,140,{
im:new ig.Image("media/graphics/game/icerect150.png"),angle:0,vertices:this.verticesObj["150"],dynamicType:0,name:"ceil"
}),ig.game.spawnEntity(EntityEnemyOne,220,325),ig.game.spawnEntity(EntityEnemyOne,420,325),ig.game.spawnEntity(EntityEnemyTwo,415,225),ig.game.spawnEntity(EntityChest,
320,360),this.chestDestroyed=1,this.shotsAvailable=this.totalEnemy=3,this.minimumShot=1,ig.game.spawnEntity(EntityTutorial,240,50,{
level:1
}));
2==this.level&&(ig.game.spawnEntity(EntityOriShape,320,360,{
im:new ig.Image("media/graphics/game/icerect150.png"),angle:0,vertices:this.verticesObj["150"],name:"floor",destructable:!1
}),ig.game.spawnEntity(EntityOriShape,270,310,{
im:new ig.Image("media/graphics/game/icerect100.png"),angle:1.5708,vertices:this.verticesObj["100"]
}),ig.game.spawnEntity(EntityOriShape,
370,310,{
im:new ig.Image("media/graphics/game/icerect100.png"),angle:1.5708,vertices:this.verticesObj["100"]
}),ig.game.spawnEntity(EntityOriShape,320,260,{
im:new ig.Image("media/graphics/game/icerect150.png"),angle:0,vertices:this.verticesObj["150"],name:"ceil"
}),ig.game.spawnEntity(EntityOriShape,360,210,{
im:new ig.Image("media/graphics/game/icerect100.png"),angle:1.5708,vertices:this.verticesObj["100"]
}),ig.game.spawnEntity(EntityOriShape,280,210,{
im:new ig.Image("media/graphics/game/icerect100.png"),
angle:1.5708,vertices:this.verticesObj["100"]
}),ig.game.spawnEntity(EntityOriShape,320,160,{
im:new ig.Image("media/graphics/game/icerect125.png"),angle:0,vertices:this.verticesObj["125"]
}),ig.game.spawnEntity(EntityOriShape,120,360,{
im:new ig.Image("media/graphics/game/stonerect150.png"),angle:0,vertices:this.verticesObj["150"],name:"floor",destructable:!1
}),ig.game.spawnEntity(EntityOriShape,70,310,{
im:new ig.Image("media/graphics/game/stonerect100.png"),angle:1.5708,vertices:this.verticesObj["100"]
}),
ig.game.spawnEntity(EntityOriShape,170,310,{
im:new ig.Image("media/graphics/game/stonerect100.png"),angle:1.5708,vertices:this.verticesObj["100"]
}),ig.game.spawnEntity(EntityOriShape,120,260,{
im:new ig.Image("media/graphics/game/stonerect150.png"),angle:0,vertices:this.verticesObj["150"],name:"ceil"
}),ig.game.spawnEntity(EntityOriShape,160,210,{
im:new ig.Image("media/graphics/game/metalrect100.png"),angle:1.5708,vertices:this.verticesObj["100"]
}),ig.game.spawnEntity(EntityOriShape,80,210,{
im:new ig.Image("media/graphics/game/metalrect100.png"),
angle:1.5708,vertices:this.verticesObj["100"]
}),ig.game.spawnEntity(EntityOriShape,120.5,160,{
im:new ig.Image("media/graphics/game/metalrect125.png"),angle:0,vertices:this.verticesObj["125"],name:"floor"
}),ig.game.spawnEntity(EntityOriShape,150,110,{
im:new ig.Image("media/graphics/game/icerect100.png"),angle:1.5708,vertices:this.verticesObj["100"]
}),ig.game.spawnEntity(EntityOriShape,90,110,{
im:new ig.Image("media/graphics/game/icerect100.png"),angle:1.5708,vertices:this.verticesObj["100"]
}),ig.game.spawnEntity(EntityOriShape,
119.5,61,{
im:new ig.Image("media/graphics/game/icerect100.png"),angle:0,vertices:this.verticesObj["100"]
}),ig.game.spawnEntity(EntityOriShape,520,360,{
im:new ig.Image("media/graphics/game/stonerect150.png"),angle:0,vertices:this.verticesObj["150"],name:"floor",destructable:!1
}),ig.game.spawnEntity(EntityOriShape,470,310,{
im:new ig.Image("media/graphics/game/stonerect100.png"),angle:1.5708,vertices:this.verticesObj["100"]
}),ig.game.spawnEntity(EntityOriShape,570,310,{
im:new ig.Image("media/graphics/game/stonerect100.png"),
angle:1.5708,vertices:this.verticesObj["100"]
}),ig.game.spawnEntity(EntityOriShape,520,260,{
im:new ig.Image("media/graphics/game/stonerect150.png"),angle:0,vertices:this.verticesObj["150"],name:"ceil"
}),ig.game.spawnEntity(EntityOriShape,560,210,{
im:new ig.Image("media/graphics/game/metalrect100.png"),angle:1.5708,vertices:this.verticesObj["100"]
}),ig.game.spawnEntity(EntityOriShape,480,210,{
im:new ig.Image("media/graphics/game/metalrect100.png"),angle:1.5708,vertices:this.verticesObj["100"]
}),ig.game.spawnEntity(EntityOriShape,
520,160,{
im:new ig.Image("media/graphics/game/metalrect125.png"),angle:0,vertices:this.verticesObj["125"],name:"floor"
}),ig.game.spawnEntity(EntityOriShape,550,110,{
im:new ig.Image("media/graphics/game/icerect100.png"),angle:1.5708,vertices:this.verticesObj["100"]
}),ig.game.spawnEntity(EntityOriShape,490,110,{
im:new ig.Image("media/graphics/game/icerect100.png"),angle:1.5708,vertices:this.verticesObj["100"]
}),ig.game.spawnEntity(EntityOriShape,519.5,61,{
im:new ig.Image("media/graphics/game/icerect100.png"),
angle:0,vertices:this.verticesObj["100"]
}),ig.game.spawnEntity(EntityEnemyTwo,118,227),ig.game.spawnEntity(EntityEnemyTwo,518,227),ig.game.spawnEntity(EntityEnemyOne,115,124),ig.game.spawnEntity(EntityEnemyOne,515,124),ig.game.spawnEntity(EntityEnemyOne,115,327),ig.game.spawnEntity(EntityEnemyOne,515,327),ig.game.spawnEntity(EntityHostageTwo,320,307),ig.game.spawnEntity(EntityTutorial,240,50,{
level:2
}),ig.game.spawnEntity(EntityChest,420,360),ig.game.spawnEntity(EntityChest,220,360),this.chestDestroyed=
2,this.totalEnemy=6,this.shotsAvailable=3,this.minimumShot=2);
3==this.level&&(ig.game.spawnEntity(EntityOriShape,320,360,{
im:new ig.Image("media/graphics/game/woodrect150.png"),angle:0,vertices:this.verticesObj["150"],name:"floor",destructable:!1
}),ig.game.spawnEntity(EntityOriShape,271,310,{
im:new ig.Image("media/graphics/game/woodrect100.png"),angle:1.5708,vertices:this.verticesObj["100"]
}),ig.game.spawnEntity(EntityOriShape,370,310,{
im:new ig.Image("media/graphics/game/woodrect100.png"),angle:1.5708,
vertices:this.verticesObj["100"]
}),ig.game.spawnEntity(EntityOriShape,320,260,{
im:new ig.Image("media/graphics/game/woodrect150.png"),angle:0,vertices:this.verticesObj["150"]
}),ig.game.spawnEntity(EntityOriShape,120,360,{
im:new ig.Image("media/graphics/game/woodrect150.png"),angle:0,vertices:this.verticesObj["150"],name:"floor",destructable:!1
}),ig.game.spawnEntity(EntityOriShape,170,310,{
im:new ig.Image("media/graphics/game/woodrect100.png"),angle:1.5708,vertices:this.verticesObj["100"]
}),ig.game.spawnEntity(EntityOriShape,
71,310,{
im:new ig.Image("media/graphics/game/woodrect100.png"),angle:1.5708,vertices:this.verticesObj["100"]
}),ig.game.spawnEntity(EntityOriShape,120,260,{
im:new ig.Image("media/graphics/game/woodrect150.png"),angle:0,vertices:this.verticesObj["150"]
}),ig.game.spawnEntity(EntityOriShape,520,360,{
im:new ig.Image("media/graphics/game/woodrect150.png"),angle:0,vertices:this.verticesObj["150"],name:"floor",destructable:!1
}),ig.game.spawnEntity(EntityOriShape,570,310,{
im:new ig.Image("media/graphics/game/woodrect100.png"),
angle:1.5708,vertices:this.verticesObj["100"]
}),ig.game.spawnEntity(EntityOriShape,471,310,{
im:new ig.Image("media/graphics/game/woodrect100.png"),angle:1.5708,vertices:this.verticesObj["100"]
}),ig.game.spawnEntity(EntityOriShape,520,260,{
im:new ig.Image("media/graphics/game/woodrect150.png"),angle:0,vertices:this.verticesObj["150"]
}),ig.game.spawnEntity(EntityOriShape,420,240,{
im:new ig.Image("media/graphics/game/metalrect150.png"),angle:0,vertices:this.verticesObj["150"],name:"ceil"
}),ig.game.spawnEntity(EntityOriShape,
220,240,{
im:new ig.Image("media/graphics/game/metalrect150.png"),angle:0,vertices:this.verticesObj["150"],name:"ceil"
}),ig.game.spawnEntity(EntityOriShape,370,190,{
im:new ig.Image("media/graphics/game/metalrect100.png"),angle:1.5708,vertices:this.verticesObj["100"]
}),ig.game.spawnEntity(EntityOriShape,468,190,{
im:new ig.Image("media/graphics/game/metalrect100.png"),angle:1.5708,vertices:this.verticesObj["100"]
}),ig.game.spawnEntity(EntityOriShape,170,190,{
im:new ig.Image("media/graphics/game/metalrect100.png"),
angle:1.5708,vertices:this.verticesObj["100"]
}),ig.game.spawnEntity(EntityOriShape,268,190,{
im:new ig.Image("media/graphics/game/metalrect100.png"),angle:1.5708,vertices:this.verticesObj["100"]
}),ig.game.spawnEntity(EntityOriShape,220,140,{
im:new ig.Image("media/graphics/game/metalrect150.png"),angle:0,vertices:this.verticesObj["150"]
}),ig.game.spawnEntity(EntityOriShape,420,140,{
im:new ig.Image("media/graphics/game/metalrect150.png"),angle:0,vertices:this.verticesObj["150"]
}),ig.game.spawnEntity(EntityOriShape,
320,120,{
im:new ig.Image("media/graphics/game/stonerect150.png"),angle:0,vertices:this.verticesObj["150"],name:"ceil"
}),ig.game.spawnEntity(EntityOriShape,268,80,{
im:new ig.Image("media/graphics/game/stonerect75.png"),angle:1.5708,vertices:this.verticesObj["75"]
}),ig.game.spawnEntity(EntityOriShape,370,80,{
im:new ig.Image("media/graphics/game/stonerect75.png"),angle:1.5708,vertices:this.verticesObj["75"]
}),ig.game.spawnEntity(EntityOriShape,320,40,{
im:new ig.Image("media/graphics/game/stonerect150.png"),
angle:0,vertices:this.verticesObj["150"]
}),ig.game.spawnEntity(EntityEnemyOne,320,327),ig.game.spawnEntity(EntityEnemyOne,120,327),ig.game.spawnEntity(EntityEnemyOne,520,327),ig.game.spawnEntity(EntityEnemyTwo,215,208),ig.game.spawnEntity(EntityEnemyTwo,415,208),ig.game.spawnEntity(EntityEnemyTwo,315,88),ig.game.spawnEntity(EntityChest,420,360),ig.game.spawnEntity(EntityChest,220,360),this.chestDestroyed=2,this.totalEnemy=6,this.shotsAvailable=3,this.minimumShot=1);
4==this.level&&(ig.game.spawnEntity(EntityOriShape,
75,360,{
im:new ig.Image("media/graphics/game/woodrect150.png"),angle:0,vertices:this.verticesObj["150"],name:"floor",destructable:!1
}),ig.game.spawnEntity(EntityOriShape,195,360,{
im:new ig.Image("media/graphics/game/woodrect150.png"),angle:0,vertices:this.verticesObj["150"],name:"floor",destructable:!1
}),ig.game.spawnEntity(EntityOriShape,315,360,{
im:new ig.Image("media/graphics/game/woodrect150.png"),angle:0,vertices:this.verticesObj["150"],name:"floor",destructable:!1
}),ig.game.spawnEntity(EntityOriShape,
435,360,{
im:new ig.Image("media/graphics/game/woodrect150.png"),angle:0,vertices:this.verticesObj["150"],name:"floor",destructable:!1
}),ig.game.spawnEntity(EntityOriShape,555,360,{
im:new ig.Image("media/graphics/game/woodrect150.png"),angle:0,vertices:this.verticesObj["150"],name:"floor",destructable:!1
}),ig.game.spawnEntity(EntityOriShape,90,300,{
im:new ig.Image("media/graphics/game/woodrect125.png"),angle:1.5708,vertices:this.verticesObj["125"]
}),ig.game.spawnEntity(EntityOriShape,190,300,{
im:new ig.Image("media/graphics/game/woodrect125.png"),
angle:1.5708,vertices:this.verticesObj["125"]
}),ig.game.spawnEntity(EntityOriShape,290,300,{
im:new ig.Image("media/graphics/game/woodrect125.png"),angle:1.5708,vertices:this.verticesObj["125"]
}),ig.game.spawnEntity(EntityOriShape,390,300,{
im:new ig.Image("media/graphics/game/woodrect125.png"),angle:1.5708,vertices:this.verticesObj["125"]
}),ig.game.spawnEntity(EntityOriShape,490,300,{
im:new ig.Image("media/graphics/game/stonerect125.png"),angle:1.5708,vertices:this.verticesObj["125"]
}),ig.game.spawnEntity(EntityOriShape,
589,300,{
im:new ig.Image("media/graphics/game/stonerect125.png"),angle:1.5708,vertices:this.verticesObj["125"]
}),ig.game.spawnEntity(EntityOriShape,540,240,{
im:new ig.Image("media/graphics/game/stonerect150.png"),angle:0,vertices:this.verticesObj["150"]
}),ig.game.spawnEntity(EntityOriShape,500,180,{
im:new ig.Image("media/graphics/game/stonerect125.png"),angle:1.5708,vertices:this.verticesObj["125"]
}),ig.game.spawnEntity(EntityOriShape,579,180,{
im:new ig.Image("media/graphics/game/stonerect125.png"),
angle:1.5708,vertices:this.verticesObj["125"]
}),ig.game.spawnEntity(EntityOriShape,540,120,{
im:new ig.Image("media/graphics/game/stonerect125.png"),angle:0,vertices:this.verticesObj["125"]
}),ig.game.spawnEntity(EntityEnemyOne,40,327),ig.game.spawnEntity(EntityEnemyOne,140,327),ig.game.spawnEntity(EntityEnemyOne,240,327),ig.game.spawnEntity(EntityEnemyOne,340,327),this.totalEnemy=4,this.shotsAvailable=3,this.minimumShot=1);
5==this.level&&(ig.game.spawnEntity(EntityOriShape,315,360,{
im:new ig.Image("media/graphics/game/stonerect125.png"),
angle:0,vertices:this.verticesObj["125"],name:"floor",destructable:!1
}),ig.game.spawnEntity(EntityOriShape,265,310,{
im:new ig.Image("media/graphics/game/woodrect100.png"),angle:1.5708,vertices:this.verticesObj["100"]
}),ig.game.spawnEntity(EntityOriShape,365,310,{
im:new ig.Image("media/graphics/game/woodrect100.png"),angle:1.5708,vertices:this.verticesObj["100"]
}),ig.game.spawnEntity(EntityOriShape,315,260,{
im:new ig.Image("media/graphics/game/stonerect125.png"),angle:0,vertices:this.verticesObj["125"],
name:"ceil"
}),ig.game.spawnEntity(EntityOriShape,215,360,{
im:new ig.Image("media/graphics/game/stonerect125.png"),angle:0,vertices:this.verticesObj["125"],name:"floor",destructable:!1
}),ig.game.spawnEntity(EntityOriShape,175,310,{
im:new ig.Image("media/graphics/game/woodrect100.png"),angle:1.5708,vertices:this.verticesObj["100"]
}),ig.game.spawnEntity(EntityOriShape,215,260,{
im:new ig.Image("media/graphics/game/stonerect125.png"),angle:0,vertices:this.verticesObj["125"]
}),ig.game.spawnEntity(EntityOriShape,
415,360,{
im:new ig.Image("media/graphics/game/stonerect125.png"),angle:0,vertices:this.verticesObj["125"],name:"floor",destructable:!1
}),ig.game.spawnEntity(EntityOriShape,455,310,{
im:new ig.Image("media/graphics/game/woodrect100.png"),angle:1.5708,vertices:this.verticesObj["100"]
}),ig.game.spawnEntity(EntityOriShape,415,260,{
im:new ig.Image("media/graphics/game/stonerect125.png"),angle:0,vertices:this.verticesObj["125"],name:"ceil"
}),ig.game.spawnEntity(EntityOriShape,360,210,{
im:new ig.Image("media/graphics/game/icerect100.png"),
angle:1.5708,vertices:this.verticesObj["100"]
}),ig.game.spawnEntity(EntityOriShape,455,210,{
im:new ig.Image("media/graphics/game/icerect100.png"),angle:1.5708,vertices:this.verticesObj["100"]
}),ig.game.spawnEntity(EntityOriShape,415,160,{
im:new ig.Image("media/graphics/game/stonerect125.png"),angle:0,vertices:this.verticesObj["125"],name:"ceil"
}),ig.game.spawnEntity(EntityOriShape,315,160,{
im:new ig.Image("media/graphics/game/stonerect125.png"),angle:0,vertices:this.verticesObj["125"]
}),ig.game.spawnEntity(EntityOriShape,
175,210,{
im:new ig.Image("media/graphics/game/icerect100.png"),angle:1.5708,vertices:this.verticesObj["100"]
}),ig.game.spawnEntity(EntityOriShape,265,210,{
im:new ig.Image("media/graphics/game/icerect100.png"),angle:1.5708,vertices:this.verticesObj["100"]
}),ig.game.spawnEntity(EntityOriShape,215,160,{
im:new ig.Image("media/graphics/game/stonerect125.png"),angle:0,vertices:this.verticesObj["125"],name:"ceil"
}),ig.game.spawnEntity(EntityOriShape,175,110,{
im:new ig.Image("media/graphics/game/metalrect100.png"),
angle:1.5708,vertices:this.verticesObj["100"]
}),ig.game.spawnEntity(EntityOriShape,265,110,{
im:new ig.Image("media/graphics/game/metalrect100.png"),angle:1.5708,vertices:this.verticesObj["100"]
}),ig.game.spawnEntity(EntityOriShape,365,110,{
im:new ig.Image("media/graphics/game/metalrect100.png"),angle:1.5708,vertices:this.verticesObj["100"]
}),ig.game.spawnEntity(EntityOriShape,215,60,{
im:new ig.Image("media/graphics/game/stonerect125.png"),angle:0,vertices:this.verticesObj["125"]
}),ig.game.spawnEntity(EntityOriShape,
315,60,{
im:new ig.Image("media/graphics/game/stonerect125.png"),angle:0,vertices:this.verticesObj["125"]
}),ig.game.spawnEntity(EntityOriShape,453,110,{
im:new ig.Image("media/graphics/game/metalrect100.png"),angle:1.5708,vertices:this.verticesObj["100"]
}),ig.game.spawnEntity(EntityOriShape,415,60,{
im:new ig.Image("media/graphics/game/stonerect125.png"),angle:0,vertices:this.verticesObj["125"]
}),ig.game.spawnEntity(EntityHostageOne,318,307),ig.game.spawnEntity(EntityEnemyOne,410,327),ig.game.spawnEntity(EntityEnemyOne,
220,327),ig.game.spawnEntity(EntityEnemyTwo,310,227),ig.game.spawnEntity(EntityEnemyTwo,410,125),ig.game.spawnEntity(EntityEnemyTwo,220,125),ig.game.spawnEntity(EntityChest,20,360),ig.game.spawnEntity(EntityChest,600,360),this.chestDestroyed=2,this.shotsAvailable=this.totalEnemy=5,this.minimumShot=2);
6==this.level&&(ig.game.spawnEntity(EntityOriShape,215,360,{
im:new ig.Image("media/graphics/game/metalrect125.png"),angle:0,vertices:this.verticesObj["125"],name:"floor",destructable:!1
}),ig.game.spawnEntity(EntityOriShape,
115,360,{
im:new ig.Image("media/graphics/game/stonerect125.png"),angle:0,vertices:this.verticesObj["125"],name:"floor",destructable:!1
}),ig.game.spawnEntity(EntityOriShape,65,310,{
im:new ig.Image("media/graphics/game/woodrect100.png"),angle:1.5708,vertices:this.verticesObj["100"]
}),ig.game.spawnEntity(EntityOriShape,165,310,{
im:new ig.Image("media/graphics/game/woodrect100.png"),angle:1.5708,vertices:this.verticesObj["100"]
}),ig.game.spawnEntity(EntityOriShape,115,260,{
im:new ig.Image("media/graphics/game/stonerect125.png"),
angle:0,vertices:this.verticesObj["125"],name:"ceil"
}),ig.game.spawnEntity(EntityOriShape,215,260,{
im:new ig.Image("media/graphics/game/metalrect125.png"),angle:0,vertices:this.verticesObj["125"],name:"floor"
}),ig.game.spawnEntity(EntityOriShape,115,240,{
im:new ig.Image("media/graphics/game/stonerect125.png"),angle:0,vertices:this.verticesObj["125"],name:"floor"
}),ig.game.spawnEntity(EntityOriShape,65,190,{
im:new ig.Image("media/graphics/game/woodrect100.png"),angle:1.5708,vertices:this.verticesObj["100"]
}),
ig.game.spawnEntity(EntityOriShape,165,190,{
im:new ig.Image("media/graphics/game/woodrect100.png"),angle:1.5708,vertices:this.verticesObj["100"]
}),ig.game.spawnEntity(EntityOriShape,115,140,{
im:new ig.Image("media/graphics/game/stonerect125.png"),angle:0,vertices:this.verticesObj["125"],name:"ceil"
}),ig.game.spawnEntity(EntityOriShape,415,360,{
im:new ig.Image("media/graphics/game/metalrect125.png"),angle:0,vertices:this.verticesObj["125"],name:"floor",destructable:!1
}),ig.game.spawnEntity(EntityOriShape,
315,360,{
im:new ig.Image("media/graphics/game/stonerect125.png"),angle:0,vertices:this.verticesObj["125"],name:"floor",destructable:!1
}),ig.game.spawnEntity(EntityOriShape,265,310,{
im:new ig.Image("media/graphics/game/woodrect100.png"),angle:1.5708,vertices:this.verticesObj["100"]
}),ig.game.spawnEntity(EntityOriShape,365,310,{
im:new ig.Image("media/graphics/game/woodrect100.png"),angle:1.5708,vertices:this.verticesObj["100"]
}),ig.game.spawnEntity(EntityOriShape,315,260,{
im:new ig.Image("media/graphics/game/stonerect125.png"),
angle:0,vertices:this.verticesObj["125"],name:"ceil"
}),ig.game.spawnEntity(EntityOriShape,315,240,{
im:new ig.Image("media/graphics/game/stonerect125.png"),angle:0,vertices:this.verticesObj["125"],name:"floor"
}),ig.game.spawnEntity(EntityOriShape,265,190,{
im:new ig.Image("media/graphics/game/woodrect100.png"),angle:1.5708,vertices:this.verticesObj["100"]
}),ig.game.spawnEntity(EntityOriShape,365,190,{
im:new ig.Image("media/graphics/game/woodrect100.png"),angle:1.5708,vertices:this.verticesObj["100"]
}),
ig.game.spawnEntity(EntityOriShape,315,140,{
im:new ig.Image("media/graphics/game/stonerect125.png"),angle:0,vertices:this.verticesObj["125"],name:"ceil"
}),ig.game.spawnEntity(EntityOriShape,215,140,{
im:new ig.Image("media/graphics/game/metalrect125.png"),angle:0,vertices:this.verticesObj["125"],name:"floor"
}),ig.game.spawnEntity(EntityOriShape,515,360,{
im:new ig.Image("media/graphics/game/stonerect125.png"),angle:0,vertices:this.verticesObj["125"],name:"floor",destructable:!1
}),ig.game.spawnEntity(EntityOriShape,
465,310,{
im:new ig.Image("media/graphics/game/woodrect100.png"),angle:1.5708,vertices:this.verticesObj["100"]
}),ig.game.spawnEntity(EntityOriShape,565,310,{
im:new ig.Image("media/graphics/game/woodrect100.png"),angle:1.5708,vertices:this.verticesObj["100"]
}),ig.game.spawnEntity(EntityOriShape,515,260,{
im:new ig.Image("media/graphics/game/stonerect125.png"),angle:0,vertices:this.verticesObj["125"],name:"ceil"
}),ig.game.spawnEntity(EntityOriShape,415,260,{
im:new ig.Image("media/graphics/game/metalrect125.png"),
angle:0,vertices:this.verticesObj["125"],name:"floor"
}),ig.game.spawnEntity(EntityOriShape,515,240,{
im:new ig.Image("media/graphics/game/stonerect125.png"),angle:0,vertices:this.verticesObj["125"],name:"floor"
}),ig.game.spawnEntity(EntityOriShape,465,190,{
im:new ig.Image("media/graphics/game/woodrect100.png"),angle:1.5708,vertices:this.verticesObj["100"]
}),ig.game.spawnEntity(EntityOriShape,565,190,{
im:new ig.Image("media/graphics/game/woodrect100.png"),angle:1.5708,vertices:this.verticesObj["100"]
}),
ig.game.spawnEntity(EntityOriShape,515,140,{
im:new ig.Image("media/graphics/game/stonerect125.png"),angle:0,vertices:this.verticesObj["125"],name:"ceil"
}),ig.game.spawnEntity(EntityOriShape,415,140,{
im:new ig.Image("media/graphics/game/metalrect125.png"),angle:0,vertices:this.verticesObj["125"],name:"floor"
}),ig.game.spawnEntity(EntityEnemyOne,113,327),ig.game.spawnEntity(EntityEnemyOne,513,327),ig.game.spawnEntity(EntityEnemyOne,313,208),ig.game.spawnEntity(EntityEnemyOne,313,327),ig.game.spawnEntity(EntityEnemyOne,
113,208),ig.game.spawnEntity(EntityEnemyOne,513,207),this.totalEnemy=6,this.shotsAvailable=3,this.minimumShot=1);
7==this.level&&(ig.game.spawnEntity(EntityOriShape,545,340,{
im:new ig.Image("media/graphics/game/woodblock.png"),angle:0,vertices:this.verticesObj["60"],destructable:!1,name:"block2"
}),ig.game.spawnEntity(EntityOriShape,445,340,{
im:new ig.Image("media/graphics/game/stoneblock.png"),angle:0,vertices:this.verticesObj["60"],destructable:!1,name:"block2"
}),ig.game.spawnEntity(EntityOriShape,
345,340,{
im:new ig.Image("media/graphics/game/woodblock.png"),angle:0,vertices:this.verticesObj["60"],destructable:!1,name:"block2"
}),ig.game.spawnEntity(EntityOriShape,245,340,{
im:new ig.Image("media/graphics/game/stoneblock.png"),angle:0,vertices:this.verticesObj["60"],destructable:!1,name:"block2"
}),ig.game.spawnEntity(EntityOriShape,145,340,{
im:new ig.Image("media/graphics/game/woodblock.png"),angle:0,vertices:this.verticesObj["60"],destructable:!1,name:"block2"
}),ig.game.spawnEntity(EntityOriShape,
45,340,{
im:new ig.Image("media/graphics/game/stoneblock.png"),angle:0,vertices:this.verticesObj["60"],destructable:!1,name:"block2"
}),ig.game.spawnEntity(EntityOriShape,100,300,{
im:new ig.Image("media/graphics/game/icerect125.png"),angle:0,vertices:this.verticesObj["125"],name:"floor",destructable:!1
}),ig.game.spawnEntity(EntityOriShape,200,300,{
im:new ig.Image("media/graphics/game/icerect125.png"),angle:0,vertices:this.verticesObj["125"],name:"floor",destructable:!1
}),ig.game.spawnEntity(EntityOriShape,
300,300,{
im:new ig.Image("media/graphics/game/icerect125.png"),angle:0,vertices:this.verticesObj["125"],name:"floor",destructable:!1
}),ig.game.spawnEntity(EntityOriShape,400,300,{
im:new ig.Image("media/graphics/game/icerect125.png"),angle:0,vertices:this.verticesObj["125"],name:"floor",destructable:!1
}),ig.game.spawnEntity(EntityOriShape,500,300,{
im:new ig.Image("media/graphics/game/icerect125.png"),angle:0,vertices:this.verticesObj["125"],name:"floor",destructable:!1
}),ig.game.spawnEntity(EntityOriShape,
100,280,{
im:new ig.Image("media/graphics/game/stonerect125.png"),angle:0,vertices:this.verticesObj["125"],name:"floor",destructable:!1
}),ig.game.spawnEntity(EntityOriShape,60,230,{
im:new ig.Image("media/graphics/game/woodrect100.png"),angle:1.5708,vertices:this.verticesObj["100"]
}),ig.game.spawnEntity(EntityOriShape,140,230,{
im:new ig.Image("media/graphics/game/woodrect100.png"),angle:1.5708,vertices:this.verticesObj["100"]
}),ig.game.spawnEntity(EntityOriShape,100,180,{
im:new ig.Image("media/graphics/game/stonerect125.png"),
angle:0,vertices:this.verticesObj["125"],name:"ceil"
}),ig.game.spawnEntity(EntityOriShape,100,160,{
im:new ig.Image("media/graphics/game/stonerect125.png"),angle:0,vertices:this.verticesObj["125"],name:"floor"
}),ig.game.spawnEntity(EntityOriShape,60,110,{
im:new ig.Image("media/graphics/game/woodrect100.png"),angle:1.5708,vertices:this.verticesObj["100"]
}),ig.game.spawnEntity(EntityOriShape,140,110,{
im:new ig.Image("media/graphics/game/woodrect100.png"),angle:1.5708,vertices:this.verticesObj["100"]
}),
ig.game.spawnEntity(EntityOriShape,100,60,{
im:new ig.Image("media/graphics/game/stonerect125.png"),angle:0,vertices:this.verticesObj["125"],name:"ceil"
}),ig.game.spawnEntity(EntityOriShape,500,280,{
im:new ig.Image("media/graphics/game/stonerect125.png"),angle:0,vertices:this.verticesObj["125"],name:"floor",destructable:!1
}),ig.game.spawnEntity(EntityOriShape,460,230,{
im:new ig.Image("media/graphics/game/woodrect100.png"),angle:1.5708,vertices:this.verticesObj["100"]
}),ig.game.spawnEntity(EntityOriShape,
540,230,{
im:new ig.Image("media/graphics/game/woodrect100.png"),angle:1.5708,vertices:this.verticesObj["100"]
}),ig.game.spawnEntity(EntityOriShape,500,180,{
im:new ig.Image("media/graphics/game/stonerect125.png"),angle:0,vertices:this.verticesObj["125"],name:"ceil"
}),ig.game.spawnEntity(EntityOriShape,500,160,{
im:new ig.Image("media/graphics/game/stonerect125.png"),angle:0,vertices:this.verticesObj["125"],name:"floor"
}),ig.game.spawnEntity(EntityOriShape,460,110,{
im:new ig.Image("media/graphics/game/woodrect100.png"),
angle:1.5708,vertices:this.verticesObj["100"]
}),ig.game.spawnEntity(EntityOriShape,540,110,{
im:new ig.Image("media/graphics/game/woodrect100.png"),angle:1.5708,vertices:this.verticesObj["100"]
}),ig.game.spawnEntity(EntityOriShape,500,60,{
im:new ig.Image("media/graphics/game/stonerect125.png"),angle:0,vertices:this.verticesObj["125"],name:"ceil"
}),ig.game.spawnEntity(EntityOriShape,380,260,{
im:new ig.Image("media/graphics/game/woodblock.png"),angle:0,vertices:this.verticesObj["60"],destructable:!1,
name:"block2"
}),ig.game.spawnEntity(EntityOriShape,220,260,{
im:new ig.Image("media/graphics/game/woodblock.png"),angle:0,vertices:this.verticesObj["60"],destructable:!1,name:"block2"
}),ig.game.spawnEntity(EntityOriShape,200,220,{
im:new ig.Image("media/graphics/game/icerect125.png"),angle:0,vertices:this.verticesObj["125"],name:"floor",destructable:!1
}),ig.game.spawnEntity(EntityOriShape,400,220,{
im:new ig.Image("media/graphics/game/icerect125.png"),angle:0,vertices:this.verticesObj["125"],name:"floor",
destructable:!1
}),ig.game.spawnEntity(EntityOriShape,300,200,{
im:new ig.Image("media/graphics/game/icerect175.png"),angle:0,vertices:this.verticesObj["150"],destructable:!1
}),ig.game.spawnEntity(EntityOriShape,400,180,{
im:new ig.Image("media/graphics/game/metalblock.png"),angle:0,vertices:this.verticesObj["60"],destructable:!1,name:"block2"
}),ig.game.spawnEntity(EntityOriShape,200,180,{
im:new ig.Image("media/graphics/game/metalblock.png"),angle:0,vertices:this.verticesObj["60"],destructable:!1,name:"block2"
}),
ig.game.spawnEntity(EntityOriShape,300,180,{
im:new ig.Image("media/graphics/game/stonerect125.png"),angle:0,vertices:this.verticesObj["125"],name:"floor",destructable:!1
}),ig.game.spawnEntity(EntityOriShape,260,130,{
im:new ig.Image("media/graphics/game/woodrect100.png"),angle:1.5708,vertices:this.verticesObj["100"]
}),ig.game.spawnEntity(EntityOriShape,340,130,{
im:new ig.Image("media/graphics/game/woodrect100.png"),angle:1.5708,vertices:this.verticesObj["100"]
}),ig.game.spawnEntity(EntityOriShape,
300,80,{
im:new ig.Image("media/graphics/game/stonerect125.png"),angle:0,vertices:this.verticesObj["125"],name:"ceil"
}),ig.game.spawnEntity(EntityEnemyOne,495,128),ig.game.spawnEntity(EntityEnemyOne,95,128),ig.game.spawnEntity(EntityEnemyOne,295,148),ig.game.spawnEntity(EntityEnemyOne,95,248),ig.game.spawnEntity(EntityEnemyOne,495,247),this.shotsAvailable=this.totalEnemy=5,this.minimumShot=3);
8==this.level&&(ig.game.spawnEntity(EntityOriShape,315,340,{
im:new ig.Image("media/graphics/game/stoneblock.png"),
angle:0,vertices:this.verticesObj["60"],destructable:!1,name:"block2"
}),ig.game.spawnEntity(EntityOriShape,250,300,{
im:new ig.Image("media/graphics/game/icelong.png"),angle:0,vertices:this.verticesObj["61"],name:"floor"
}),ig.game.spawnEntity(EntityOriShape,315,260,{
im:new ig.Image("media/graphics/game/woodblock.png"),angle:0,vertices:this.verticesObj["60"],destructable:!1,name:"block2"
}),ig.game.spawnEntity(EntityOriShape,380,220,{
im:new ig.Image("media/graphics/game/icelong.png"),angle:0,vertices:this.verticesObj["61"],
name:"floor"
}),ig.game.spawnEntity(EntityOriShape,315,180,{
im:new ig.Image("media/graphics/game/stoneblock.png"),angle:0,vertices:this.verticesObj["60"],destructable:!1,name:"block2"
}),ig.game.spawnEntity(EntityOriShape,315,140,{
im:new ig.Image("media/graphics/game/icelong.png"),angle:0,vertices:this.verticesObj["61"],name:"ceil"
}),ig.game.spawnEntity(EntityOriShape,180,340,{
im:new ig.Image("media/graphics/game/woodblock.png"),angle:0,vertices:this.verticesObj["60"],destructable:!1,name:"block2"
}),
ig.game.spawnEntity(EntityOriShape,450,340,{
im:new ig.Image("media/graphics/game/stoneblock.png"),angle:0,vertices:this.verticesObj["60"],destructable:!1,name:"block2"
}),ig.game.spawnEntity(EntityOriShape,450,300,{
im:new ig.Image("media/graphics/game/icerect75.png"),angle:0,vertices:this.verticesObj["75"],destructable:!1
}),ig.game.spawnEntity(EntityOriShape,450,260,{
im:new ig.Image("media/graphics/game/woodblock.png"),angle:0,vertices:this.verticesObj["60"],destructable:!1,name:"block2"
}),ig.game.spawnEntity(EntityEnemyOne,
420,187),ig.game.spawnEntity(EntityEnemyOne,390,187),ig.game.spawnEntity(EntityEnemyOne,260,267),ig.game.spawnEntity(EntityEnemyOne,230,267),ig.game.spawnEntity(EntityEnemyTwo,250,108),ig.game.spawnEntity(EntityEnemyTwo,375,108),this.totalEnemy=6,this.shotsAvailable=3,this.minimumShot=1);
9==this.level&&(ig.game.spawnEntity(EntityOriShape,245,340,{
im:new ig.Image("media/graphics/game/metalblock.png"),angle:0,vertices:this.verticesObj["60"],destructable:!1,name:"block2"
}),ig.game.spawnEntity(EntityOriShape,
245,280,{
im:new ig.Image("media/graphics/game/stoneblock.png"),angle:0,vertices:this.verticesObj["60"],destructable:!1,name:"block2"
}),ig.game.spawnEntity(EntityOriShape,245,220,{
im:new ig.Image("media/graphics/game/metalblock.png"),angle:0,vertices:this.verticesObj["60"],destructable:!1,name:"block2"
}),ig.game.spawnEntity(EntityOriShape,245,160,{
im:new ig.Image("media/graphics/game/stoneblock.png"),angle:0,vertices:this.verticesObj["60"],destructable:!1,name:"block2"
}),ig.game.spawnEntity(EntityOriShape,
385,340,{
im:new ig.Image("media/graphics/game/metalblock.png"),angle:0,vertices:this.verticesObj["60"],destructable:!1,name:"block2"
}),ig.game.spawnEntity(EntityOriShape,385,280,{
im:new ig.Image("media/graphics/game/stoneblock.png"),angle:0,vertices:this.verticesObj["60"],destructable:!1,name:"block2"
}),ig.game.spawnEntity(EntityOriShape,385,220,{
im:new ig.Image("media/graphics/game/metalblock.png"),angle:0,vertices:this.verticesObj["60"],destructable:!1,name:"block2"
}),ig.game.spawnEntity(EntityOriShape,
385,160,{
im:new ig.Image("media/graphics/game/stoneblock.png"),angle:0,vertices:this.verticesObj["60"],destructable:!1,name:"block2"
}),ig.game.spawnEntity(EntityOriShape,115,360,{
im:new ig.Image("media/graphics/game/stonerect125.png"),angle:0,vertices:this.verticesObj["125"],name:"floor",destructable:!1
}),ig.game.spawnEntity(EntityOriShape,75,310,{
im:new ig.Image("media/graphics/game/woodrect100.png"),angle:1.5708,vertices:this.verticesObj["100"]
}),ig.game.spawnEntity(EntityOriShape,155,310,{
im:new ig.Image("media/graphics/game/woodrect100.png"),
angle:1.5708,vertices:this.verticesObj["100"]
}),ig.game.spawnEntity(EntityOriShape,115,260,{
im:new ig.Image("media/graphics/game/stonerect125.png"),angle:0,vertices:this.verticesObj["125"],name:"ceil"
}),ig.game.spawnEntity(EntityOriShape,170,240,{
im:new ig.Image("media/graphics/game/stonerect125.png"),angle:0,vertices:this.verticesObj["125"],name:"floor"
}),ig.game.spawnEntity(EntityOriShape,130,190,{
im:new ig.Image("media/graphics/game/woodrect100.png"),angle:1.5708,vertices:this.verticesObj["100"]
}),
ig.game.spawnEntity(EntityOriShape,210,190,{
im:new ig.Image("media/graphics/game/woodrect100.png"),angle:1.5708,vertices:this.verticesObj["100"]
}),ig.game.spawnEntity(EntityOriShape,170,140,{
im:new ig.Image("media/graphics/game/stonerect125.png"),angle:0,vertices:this.verticesObj["125"],name:"ceil"
}),ig.game.spawnEntity(EntityOriShape,515,360,{
im:new ig.Image("media/graphics/game/stonerect125.png"),angle:0,vertices:this.verticesObj["125"],name:"floor",destructable:!1
}),ig.game.spawnEntity(EntityOriShape,
475,310,{
im:new ig.Image("media/graphics/game/woodrect100.png"),angle:1.5708,vertices:this.verticesObj["100"]
}),ig.game.spawnEntity(EntityOriShape,555,310,{
im:new ig.Image("media/graphics/game/woodrect100.png"),angle:1.5708,vertices:this.verticesObj["100"]
}),ig.game.spawnEntity(EntityOriShape,515,260,{
im:new ig.Image("media/graphics/game/stonerect125.png"),angle:0,vertices:this.verticesObj["125"],name:"ceil"
}),ig.game.spawnEntity(EntityOriShape,460,240,{
im:new ig.Image("media/graphics/game/stonerect125.png"),
angle:0,vertices:this.verticesObj["125"],name:"floor"
}),ig.game.spawnEntity(EntityOriShape,420,190,{
im:new ig.Image("media/graphics/game/woodrect100.png"),angle:1.5708,vertices:this.verticesObj["100"]
}),ig.game.spawnEntity(EntityOriShape,500,190,{
im:new ig.Image("media/graphics/game/woodrect100.png"),angle:1.5708,vertices:this.verticesObj["100"]
}),ig.game.spawnEntity(EntityOriShape,460,140,{
im:new ig.Image("media/graphics/game/stonerect125.png"),angle:0,vertices:this.verticesObj["125"],name:"ceil"
}),
ig.game.spawnEntity(EntityOriShape,320,120,{
im:new ig.Image("media/graphics/game/icerect150.png"),angle:0,vertices:this.verticesObj["150"],name:"floor"
}),ig.game.spawnEntity(EntityOriShape,230,100,{
im:new ig.Image("media/graphics/game/iceblock.png"),angle:0,vertices:this.verticesObj["60"],destructable:!1,name:"block2"
}),ig.game.spawnEntity(EntityOriShape,408,100,{
im:new ig.Image("media/graphics/game/iceblock.png"),angle:0,vertices:this.verticesObj["60"],destructable:!1,name:"block2"
}),ig.game.spawnEntity(EntityHostageThree,
460,187),ig.game.spawnEntity(EntityHostageThree,170,188),ig.game.spawnEntity(EntityEnemyOne,110,327),ig.game.spawnEntity(EntityEnemyOne,510,327),ig.game.spawnEntity(EntityEnemyOne,285,90),ig.game.spawnEntity(EntityEnemyOne,315,90),ig.game.spawnEntity(EntityEnemyOne,345,90),ig.game.spawnEntity(EntityChest,320,360),this.chestDestroyed=1,this.shotsAvailable=this.totalEnemy=5,this.minimumShot=3);
10==this.level&&(ig.game.spawnEntity(EntityOriShape,535,340,{
im:new ig.Image("media/graphics/game/metalblock.png"),
angle:0,vertices:this.verticesObj["60"],destructable:!1,name:"block2"
}),ig.game.spawnEntity(EntityOriShape,435,340,{
im:new ig.Image("media/graphics/game/metalblock.png"),angle:0,vertices:this.verticesObj["60"],destructable:!1,name:"block2"
}),ig.game.spawnEntity(EntityOriShape,485,300,{
im:new ig.Image("media/graphics/game/icerect100.png"),angle:0,vertices:this.verticesObj["100"],name:"floor",destructable:!1
}),ig.game.spawnEntity(EntityOriShape,535,260,{
im:new ig.Image("media/graphics/game/metalblock.png"),
angle:0,vertices:this.verticesObj["60"],destructable:!1,name:"block2"
}),ig.game.spawnEntity(EntityOriShape,435,260,{
im:new ig.Image("media/graphics/game/metalblock.png"),angle:0,vertices:this.verticesObj["60"],destructable:!1,name:"block2"
}),ig.game.spawnEntity(EntityOriShape,485,220,{
im:new ig.Image("media/graphics/game/icerect150.png"),angle:0,vertices:this.verticesObj["150"],name:"floor",destructable:!1
}),ig.game.spawnEntity(EntityOriShape,535,180,{
im:new ig.Image("media/graphics/game/metalblock.png"),
angle:0,vertices:this.verticesObj["60"],destructable:!1,name:"block2"
}),ig.game.spawnEntity(EntityOriShape,435,180,{
im:new ig.Image("media/graphics/game/metalblock.png"),angle:0,vertices:this.verticesObj["60"],destructable:!1,name:"block2"
}),ig.game.spawnEntity(EntityOriShape,485,140,{
im:new ig.Image("media/graphics/game/icerect100.png"),angle:0,vertices:this.verticesObj["100"],name:"floor",destructable:!1
}),ig.game.spawnEntity(EntityOriShape,190,340,{
im:new ig.Image("media/graphics/game/metalblock.png"),
angle:0,vertices:this.verticesObj["60"],destructable:!1,name:"block2"
}),ig.game.spawnEntity(EntityOriShape,90,340,{
im:new ig.Image("media/graphics/game/metalblock.png"),angle:0,vertices:this.verticesObj["60"],destructable:!1,name:"block2"
}),ig.game.spawnEntity(EntityOriShape,140,300,{
im:new ig.Image("media/graphics/game/icerect100.png"),angle:0,vertices:this.verticesObj["100"],name:"floor",destructable:!1
}),ig.game.spawnEntity(EntityOriShape,190,260,{
im:new ig.Image("media/graphics/game/metalblock.png"),
angle:0,vertices:this.verticesObj["60"],destructable:!1,name:"block2"
}),ig.game.spawnEntity(EntityOriShape,90,260,{
im:new ig.Image("media/graphics/game/metalblock.png"),angle:0,vertices:this.verticesObj["60"],destructable:!1,name:"block2"
}),ig.game.spawnEntity(EntityOriShape,140,220,{
im:new ig.Image("media/graphics/game/icerect150.png"),angle:0,vertices:this.verticesObj["150"],name:"floor",destructable:!1
}),ig.game.spawnEntity(EntityOriShape,190,180,{
im:new ig.Image("media/graphics/game/metalblock.png"),
angle:0,vertices:this.verticesObj["60"],destructable:!1,name:"block2"
}),ig.game.spawnEntity(EntityOriShape,90,180,{
im:new ig.Image("media/graphics/game/metalblock.png"),angle:0,vertices:this.verticesObj["60"],destructable:!1,name:"block2"
}),ig.game.spawnEntity(EntityOriShape,140,140,{
im:new ig.Image("media/graphics/game/icerect100.png"),angle:0,vertices:this.verticesObj["100"],name:"floor",destructable:!1
}),ig.game.spawnEntity(EntityOriShape,310,360,{
im:new ig.Image("media/graphics/game/stonerect125.png"),
angle:0,vertices:this.verticesObj["125"],name:"floor",destructable:!1
}),ig.game.spawnEntity(EntityOriShape,270,310,{
im:new ig.Image("media/graphics/game/woodrect100.png"),angle:1.5708,vertices:this.verticesObj["100"]
}),ig.game.spawnEntity(EntityOriShape,350,310,{
im:new ig.Image("media/graphics/game/woodrect100.png"),angle:1.5708,vertices:this.verticesObj["100"]
}),ig.game.spawnEntity(EntityOriShape,310,260,{
im:new ig.Image("media/graphics/game/stonerect125.png"),angle:0,vertices:this.verticesObj["125"],
name:"ceil"
}),ig.game.spawnEntity(EntityOriShape,360,240,{
im:new ig.Image("media/graphics/game/stonerect125.png"),angle:0,vertices:this.verticesObj["125"],name:"floor"
}),ig.game.spawnEntity(EntityOriShape,320,190,{
im:new ig.Image("media/graphics/game/woodrect100.png"),angle:1.5708,vertices:this.verticesObj["100"]
}),ig.game.spawnEntity(EntityOriShape,400,190,{
im:new ig.Image("media/graphics/game/woodrect100.png"),angle:1.5708,vertices:this.verticesObj["100"]
}),ig.game.spawnEntity(EntityOriShape,360,
140,{
im:new ig.Image("media/graphics/game/stonerect125.png"),angle:0,vertices:this.verticesObj["125"],name:"ceil"
}),ig.game.spawnEntity(EntityOriShape,260,240,{
im:new ig.Image("media/graphics/game/stonerect125.png"),angle:0,vertices:this.verticesObj["125"],name:"floor"
}),ig.game.spawnEntity(EntityOriShape,220,190,{
im:new ig.Image("media/graphics/game/woodrect100.png"),angle:1.5708,vertices:this.verticesObj["100"]
}),ig.game.spawnEntity(EntityOriShape,300,190,{
im:new ig.Image("media/graphics/game/woodrect100.png"),
angle:1.5708,vertices:this.verticesObj["100"]
}),ig.game.spawnEntity(EntityOriShape,260,140,{
im:new ig.Image("media/graphics/game/stonerect125.png"),angle:0,vertices:this.verticesObj["125"],name:"ceil"
}),ig.game.spawnEntity(EntityOriShape,190,120,{
im:new ig.Image("media/graphics/game/stonerect125.png"),angle:0,vertices:this.verticesObj["125"],name:"floor"
}),ig.game.spawnEntity(EntityOriShape,150,70,{
im:new ig.Image("media/graphics/game/woodrect100.png"),angle:1.5708,vertices:this.verticesObj["100"]
}),
ig.game.spawnEntity(EntityOriShape,230,70,{
im:new ig.Image("media/graphics/game/woodrect100.png"),angle:1.5708,vertices:this.verticesObj["100"]
}),ig.game.spawnEntity(EntityOriShape,190,20,{
im:new ig.Image("media/graphics/game/stonerect125.png"),angle:0,vertices:this.verticesObj["125"],name:"ceil"
}),ig.game.spawnEntity(EntityOriShape,430,120,{
im:new ig.Image("media/graphics/game/stonerect125.png"),angle:0,vertices:this.verticesObj["125"],name:"floor"
}),ig.game.spawnEntity(EntityOriShape,390,70,{
im:new ig.Image("media/graphics/game/woodrect100.png"),
angle:1.5708,vertices:this.verticesObj["100"]
}),ig.game.spawnEntity(EntityOriShape,470,70,{
im:new ig.Image("media/graphics/game/woodrect100.png"),angle:1.5708,vertices:this.verticesObj["100"]
}),ig.game.spawnEntity(EntityOriShape,430,20,{
im:new ig.Image("media/graphics/game/stonerect125.png"),angle:0,vertices:this.verticesObj["125"],name:"ceil"
}),ig.game.spawnEntity(EntityEnemyOne,425,88),ig.game.spawnEntity(EntityEnemyOne,185,87),ig.game.spawnEntity(EntityEnemyOne,260,207),ig.game.spawnEntity(EntityEnemyOne,
360,208),ig.game.spawnEntity(EntityChest,240,360),ig.game.spawnEntity(EntityChest,380,360),this.chestDestroyed=2,this.totalEnemy=4,this.shotsAvailable=3,this.minimumShot=1);
11==this.level&&(ig.game.spawnEntity(EntityOriShape,315,340,{
im:new ig.Image("media/graphics/game/metalblock.png"),angle:0,vertices:this.verticesObj["60"],destructable:!1,name:"block2",dynamicType:2
}),ig.game.spawnEntity(EntityOriShape,315,280,{
im:new ig.Image("media/graphics/game/woodblock.png"),angle:0,vertices:this.verticesObj["60"],
destructable:!1,name:"block2",dynamicType:2
}),ig.game.spawnEntity(EntityOriShape,315,220,{
im:new ig.Image("media/graphics/game/metalblock.png"),angle:0,vertices:this.verticesObj["60"],destructable:!1,name:"block2",dynamicType:2
}),ig.game.spawnEntity(EntityOriShape,315,160,{
im:new ig.Image("media/graphics/game/woodblock.png"),angle:0,vertices:this.verticesObj["60"],destructable:!1,name:"block2",dynamicType:2
}),ig.game.spawnEntity(EntityOriShape,315,100,{
im:new ig.Image("media/graphics/game/metalblock.png"),
angle:0,vertices:this.verticesObj["60"],destructable:!1,name:"block2",dynamicType:2
}),ig.game.spawnEntity(EntityOriShape,315,60,{
im:new ig.Image("media/graphics/game/icelong.png"),angle:0,vertices:this.verticesObj["61"],name:"floor"
}),ig.game.spawnEntity(EntityOriShape,232,25,{
im:new ig.Image("media/graphics/game/woodblock.png"),angle:0,vertices:this.verticesObj["60"],destructable:!1,name:"block2"
}),ig.game.spawnEntity(EntityOriShape,390,25,{
im:new ig.Image("media/graphics/game/metalblock.png"),angle:0,
vertices:this.verticesObj["60"],destructable:!1,name:"block2"
}),ig.game.spawnEntity(EntityOriShape,115,340,{
im:new ig.Image("media/graphics/game/woodblock.png"),angle:0,vertices:this.verticesObj["60"],destructable:!1,name:"block2"
}),ig.game.spawnEntity(EntityOriShape,115,280,{
im:new ig.Image("media/graphics/game/metalblock.png"),angle:0,vertices:this.verticesObj["60"],destructable:!1,name:"block2"
}),ig.game.spawnEntity(EntityOriShape,115,220,{
im:new ig.Image("media/graphics/game/woodblock.png"),angle:0,
vertices:this.verticesObj["60"],destructable:!1,name:"block2"
}),ig.game.spawnEntity(EntityOriShape,115,180,{
im:new ig.Image("media/graphics/game/icelong.png"),angle:0,vertices:this.verticesObj["61"],name:"floor"
}),ig.game.spawnEntity(EntityOriShape,515,340,{
im:new ig.Image("media/graphics/game/metalblock.png"),angle:0,vertices:this.verticesObj["60"],destructable:!1,name:"block2"
}),ig.game.spawnEntity(EntityOriShape,515,280,{
im:new ig.Image("media/graphics/game/woodblock.png"),angle:0,vertices:this.verticesObj["60"],
destructable:!1,name:"block2"
}),ig.game.spawnEntity(EntityOriShape,515,220,{
im:new ig.Image("media/graphics/game/metalblock.png"),angle:0,vertices:this.verticesObj["60"],destructable:!1,name:"block2"
}),ig.game.spawnEntity(EntityOriShape,515,180,{
im:new ig.Image("media/graphics/game/icelong.png"),angle:0,vertices:this.verticesObj["61"],name:"floor"
}),ig.game.spawnEntity(EntityOriShape,211,360,{
im:new ig.Image("media/graphics/game/icerect150.png"),angle:0,vertices:this.verticesObj["150"],name:"floor",
destructable:!1
}),ig.game.spawnEntity(EntityOriShape,161,310,{
im:new ig.Image("media/graphics/game/icerect100.png"),angle:1.5708,vertices:this.verticesObj["100"]
}),ig.game.spawnEntity(EntityOriShape,261,310,{
im:new ig.Image("media/graphics/game/icerect100.png"),angle:1.5708,vertices:this.verticesObj["100"]
}),ig.game.spawnEntity(EntityOriShape,211,260,{
im:new ig.Image("media/graphics/game/icerect150.png"),angle:0,vertices:this.verticesObj["150"],name:"ceil"
}),ig.game.spawnEntity(EntityOriShape,420,
360,{
im:new ig.Image("media/graphics/game/icerect150.png"),angle:0,vertices:this.verticesObj["150"],name:"floor",destructable:!1
}),ig.game.spawnEntity(EntityOriShape,370,310,{
im:new ig.Image("media/graphics/game/icerect100.png"),angle:1.5708,vertices:this.verticesObj["100"]
}),ig.game.spawnEntity(EntityOriShape,470,310,{
im:new ig.Image("media/graphics/game/icerect100.png"),angle:1.5708,vertices:this.verticesObj["100"]
}),ig.game.spawnEntity(EntityOriShape,420,260,{
im:new ig.Image("media/graphics/game/icerect150.png"),
angle:0,vertices:this.verticesObj["150"],name:"ceil"
}),ig.game.spawnEntity(EntityEnemyOne,110,147),ig.game.spawnEntity(EntityEnemyOne,80,147),ig.game.spawnEntity(EntityEnemyOne,50,147),ig.game.spawnEntity(EntityEnemyOne,20,147),ig.game.spawnEntity(EntityEnemyOne,600,147),ig.game.spawnEntity(EntityEnemyOne,570,147),ig.game.spawnEntity(EntityEnemyOne,540,147),ig.game.spawnEntity(EntityEnemyOne,510,147),ig.game.spawnEntity(EntityHostageThree,420,307),ig.game.spawnEntity(EntityHostageThree,220,307),ig.game.spawnEntity(EntityChest,
20,360),ig.game.spawnEntity(EntityChest,600,360),this.chestDestroyed=2,this.totalEnemy=8,this.shotsAvailable=3,this.minimumShot=1);
12==this.level&&(ig.game.spawnEntity(EntityOriShape,270,340,{
im:new ig.Image("media/graphics/game/stoneblock.png"),angle:0,vertices:this.verticesObj["60"],destructable:!1,name:"block2"
}),ig.game.spawnEntity(EntityOriShape,350,340,{
im:new ig.Image("media/graphics/game/iceblock.png"),angle:0,vertices:this.verticesObj["60"],destructable:!1,name:"block2"
}),ig.game.spawnEntity(EntityOriShape,
310,280,{
im:new ig.Image("media/graphics/game/stoneblock.png"),angle:0,vertices:this.verticesObj["60"],destructable:!1,name:"block2"
}),ig.game.spawnEntity(EntityOriShape,270,220,{
im:new ig.Image("media/graphics/game/iceblock.png"),angle:0,vertices:this.verticesObj["60"],destructable:!1,name:"block2"
}),ig.game.spawnEntity(EntityOriShape,350,220,{
im:new ig.Image("media/graphics/game/stoneblock.png"),angle:0,vertices:this.verticesObj["60"],destructable:!1,name:"block2"
}),ig.game.spawnEntity(EntityOriShape,
180,360,{
im:new ig.Image("media/graphics/game/stonerect150.png"),angle:0,vertices:this.verticesObj["150"],name:"floor",destructable:!1
}),ig.game.spawnEntity(EntityOriShape,130,320,{
im:new ig.Image("media/graphics/game/woodrect75.png"),angle:1.5708,vertices:this.verticesObj["75"]
}),ig.game.spawnEntity(EntityOriShape,230,320,{
im:new ig.Image("media/graphics/game/woodrect75.png"),angle:1.5708,vertices:this.verticesObj["75"],destructable:!1
}),ig.game.spawnEntity(EntityOriShape,180,280,{
im:new ig.Image("media/graphics/game/stonerect150.png"),
angle:0,vertices:this.verticesObj["150"],name:"ceil"
}),ig.game.spawnEntity(EntityOriShape,180,260,{
im:new ig.Image("media/graphics/game/stonerect150.png"),angle:0,vertices:this.verticesObj["150"],name:"floor"
}),ig.game.spawnEntity(EntityOriShape,130,220,{
im:new ig.Image("media/graphics/game/woodrect75.png"),angle:1.5708,vertices:this.verticesObj["75"]
}),ig.game.spawnEntity(EntityOriShape,230,220,{
im:new ig.Image("media/graphics/game/woodrect75.png"),angle:1.5708,vertices:this.verticesObj["75"]
}),
ig.game.spawnEntity(EntityOriShape,180,180,{
im:new ig.Image("media/graphics/game/stonerect150.png"),angle:0,vertices:this.verticesObj["150"],name:"ceil"
}),ig.game.spawnEntity(EntityOriShape,440,360,{
im:new ig.Image("media/graphics/game/stonerect150.png"),angle:0,vertices:this.verticesObj["150"],name:"floor",destructable:!1
}),ig.game.spawnEntity(EntityOriShape,390,320,{
im:new ig.Image("media/graphics/game/woodrect75.png"),angle:1.5708,vertices:this.verticesObj["75"],destructable:!1
}),ig.game.spawnEntity(EntityOriShape,
490,320,{
im:new ig.Image("media/graphics/game/woodrect75.png"),angle:1.5708,vertices:this.verticesObj["75"]
}),ig.game.spawnEntity(EntityOriShape,440,280,{
im:new ig.Image("media/graphics/game/stonerect150.png"),angle:0,vertices:this.verticesObj["150"],name:"ceil"
}),ig.game.spawnEntity(EntityOriShape,440,260,{
im:new ig.Image("media/graphics/game/stonerect150.png"),angle:0,vertices:this.verticesObj["150"],name:"floor"
}),ig.game.spawnEntity(EntityOriShape,390,220,{
im:new ig.Image("media/graphics/game/woodrect75.png"),
angle:1.5708,vertices:this.verticesObj["75"]
}),ig.game.spawnEntity(EntityOriShape,490,220,{
im:new ig.Image("media/graphics/game/woodrect75.png"),angle:1.5708,vertices:this.verticesObj["75"]
}),ig.game.spawnEntity(EntityOriShape,440,180,{
im:new ig.Image("media/graphics/game/stonerect150.png"),angle:0,vertices:this.verticesObj["150"],name:"ceil"
}),ig.game.spawnEntity(EntityOriShape,310,180,{
im:new ig.Image("media/graphics/game/stonerect150.png"),angle:0,vertices:this.verticesObj["150"],name:"floor",
destructable:!1
}),ig.game.spawnEntity(EntityOriShape,260,140,{
im:new ig.Image("media/graphics/game/woodrect75.png"),angle:1.5708,vertices:this.verticesObj["75"],destructable:!1
}),ig.game.spawnEntity(EntityOriShape,360,140,{
im:new ig.Image("media/graphics/game/woodrect75.png"),angle:1.5708,vertices:this.verticesObj["75"],destructable:!1
}),ig.game.spawnEntity(EntityOriShape,310,100,{
im:new ig.Image("media/graphics/game/stonerect150.png"),angle:0,vertices:this.verticesObj["150"],name:"ceil",destructable:!1
}),
ig.game.spawnEntity(EntityOriShape,90,340,{
im:new ig.Image("media/graphics/game/stoneblock.png"),angle:0,vertices:this.verticesObj["60"],destructable:!1,name:"block2"
}),ig.game.spawnEntity(EntityOriShape,30,340,{
im:new ig.Image("media/graphics/game/iceblock.png"),angle:0,vertices:this.verticesObj["60"],destructable:!1,name:"block2"
}),ig.game.spawnEntity(EntityOriShape,530,340,{
im:new ig.Image("media/graphics/game/stoneblock.png"),angle:0,vertices:this.verticesObj["60"],destructable:!1,name:"block2"
}),
ig.game.spawnEntity(EntityOriShape,590,340,{
im:new ig.Image("media/graphics/game/iceblock.png"),angle:0,vertices:this.verticesObj["60"],destructable:!1,name:"block2"
}),ig.game.spawnEntity(EntityOriShape,70,300,{
im:new ig.Image("media/graphics/game/stonerect125.png"),angle:0,vertices:this.verticesObj["125"],name:"floor",destructable:!1
}),ig.game.spawnEntity(EntityOriShape,30,250,{
im:new ig.Image("media/graphics/game/woodrect100.png"),angle:1.5708,vertices:this.verticesObj["100"]
}),ig.game.spawnEntity(EntityOriShape,
110,250,{
im:new ig.Image("media/graphics/game/woodrect100.png"),angle:1.5708,vertices:this.verticesObj["100"]
}),ig.game.spawnEntity(EntityOriShape,70,200,{
im:new ig.Image("media/graphics/game/stonerect125.png"),angle:0,vertices:this.verticesObj["125"],name:"ceil"
}),ig.game.spawnEntity(EntityOriShape,550,300,{
im:new ig.Image("media/graphics/game/stonerect125.png"),angle:0,vertices:this.verticesObj["125"],name:"floor",destructable:!1
}),ig.game.spawnEntity(EntityOriShape,510,250,{
im:new ig.Image("media/graphics/game/woodrect100.png"),
angle:1.5708,vertices:this.verticesObj["100"]
}),ig.game.spawnEntity(EntityOriShape,590,250,{
im:new ig.Image("media/graphics/game/woodrect100.png"),angle:1.5708,vertices:this.verticesObj["100"]
}),ig.game.spawnEntity(EntityOriShape,550,200,{
im:new ig.Image("media/graphics/game/stonerect125.png"),angle:0,vertices:this.verticesObj["125"],name:"ceil"
}),ig.game.spawnEntity(EntityOriShape,150,140,{
im:new ig.Image("media/graphics/game/woodblock.png"),angle:0,vertices:this.verticesObj["60"],destructable:!1,
name:"block2"
}),ig.game.spawnEntity(EntityOriShape,210,140,{
im:new ig.Image("media/graphics/game/iceblock.png"),angle:0,vertices:this.verticesObj["60"],destructable:!1,name:"block2"
}),ig.game.spawnEntity(EntityOriShape,410,140,{
im:new ig.Image("media/graphics/game/woodblock.png"),angle:0,vertices:this.verticesObj["60"],destructable:!1,name:"block2"
}),ig.game.spawnEntity(EntityOriShape,470,140,{
im:new ig.Image("media/graphics/game/iceblock.png"),angle:0,vertices:this.verticesObj["60"],destructable:!1,
name:"block2"
}),ig.game.spawnEntity(EntityEnemyOne,435,228),ig.game.spawnEntity(EntityEnemyOne,175,228),ig.game.spawnEntity(EntityEnemyOne,65,267),ig.game.spawnEntity(EntityEnemyOne,545,267),ig.game.spawnEntity(EntityHostageTwo,185,307),ig.game.spawnEntity(EntityHostageTwo,440,307),ig.game.spawnEntity(EntityHostageThree,310,127),this.shotsAvailable=this.totalEnemy=4,this.minimumShot=2);
13==this.level&&(ig.game.spawnEntity(EntityOriShape,20,340,{
im:new ig.Image("media/graphics/game/metalblock.png"),
angle:0,vertices:this.verticesObj["60"],destructable:!1,name:"block2"
}),ig.game.spawnEntity(EntityOriShape,80,340,{
im:new ig.Image("media/graphics/game/woodblock.png"),angle:0,vertices:this.verticesObj["60"],destructable:!1,name:"block2"
}),ig.game.spawnEntity(EntityOriShape,140,340,{
im:new ig.Image("media/graphics/game/woodblock.png"),angle:0,vertices:this.verticesObj["60"],destructable:!1,name:"block2"
}),ig.game.spawnEntity(EntityOriShape,200,340,{
im:new ig.Image("media/graphics/game/stoneblock.png"),
angle:0,vertices:this.verticesObj["60"],destructable:!1,name:"block2"
}),ig.game.spawnEntity(EntityOriShape,20,280,{
im:new ig.Image("media/graphics/game/stoneblock.png"),angle:0,vertices:this.verticesObj["60"],destructable:!1,name:"block2"
}),ig.game.spawnEntity(EntityOriShape,80,280,{
im:new ig.Image("media/graphics/game/woodblock.png"),angle:0,vertices:this.verticesObj["60"],destructable:!1,name:"block2"
}),ig.game.spawnEntity(EntityOriShape,140,280,{
im:new ig.Image("media/graphics/game/woodblock.png"),
angle:0,vertices:this.verticesObj["60"],destructable:!1,name:"block2"
}),ig.game.spawnEntity(EntityOriShape,200,280,{
im:new ig.Image("media/graphics/game/metalblock.png"),angle:0,vertices:this.verticesObj["60"],destructable:!1,name:"block2"
}),ig.game.spawnEntity(EntityOriShape,5,200,{
im:new ig.Image("media/graphics/game/stonerect125.png"),angle:1.5708,vertices:this.verticesObj["125"]
}),ig.game.spawnEntity(EntityOriShape,105,200,{
im:new ig.Image("media/graphics/game/stonerect125.png"),angle:1.5708,
vertices:this.verticesObj["125"]
}),ig.game.spawnEntity(EntityOriShape,55,140,{
im:new ig.Image("media/graphics/game/stonerect150.png"),angle:0,vertices:this.verticesObj["150"],name:"ceil"
}),ig.game.spawnEntity(EntityOriShape,15,90,{
im:new ig.Image("media/graphics/game/stonerect100.png"),angle:1.5708,vertices:this.verticesObj["100"]
}),ig.game.spawnEntity(EntityOriShape,95,90,{
im:new ig.Image("media/graphics/game/stonerect100.png"),angle:1.5708,vertices:this.verticesObj["100"]
}),ig.game.spawnEntity(EntityOriShape,
55,40,{
im:new ig.Image("media/graphics/game/stonerect125.png"),angle:0,vertices:this.verticesObj["125"]
}),ig.game.spawnEntity(EntityOriShape,210,200,{
im:new ig.Image("media/graphics/game/stonerect125.png"),angle:1.5708,vertices:this.verticesObj["125"]
}),ig.game.spawnEntity(EntityOriShape,300,360,{
im:new ig.Image("media/graphics/game/woodrect150.png"),angle:0,vertices:this.verticesObj["150"],name:"floor",destructable:!1
}),ig.game.spawnEntity(EntityOriShape,420,360,{
im:new ig.Image("media/graphics/game/woodrect150.png"),
angle:0,vertices:this.verticesObj["150"],name:"floor",destructable:!1
}),ig.game.spawnEntity(EntityOriShape,540,360,{
im:new ig.Image("media/graphics/game/woodrect150.png"),angle:0,vertices:this.verticesObj["150"],name:"floor",destructable:!1
}),ig.game.spawnEntity(EntityOriShape,300,300,{
im:new ig.Image("media/graphics/game/stonerect125.png"),angle:1.5708,vertices:this.verticesObj["125"]
}),ig.game.spawnEntity(EntityOriShape,400,310,{
im:new ig.Image("media/graphics/game/stonerect100.png"),angle:1.5708,
vertices:this.verticesObj["100"]
}),ig.game.spawnEntity(EntityOriShape,500,320,{
im:new ig.Image("media/graphics/game/stonerect75.png"),angle:1.5708,vertices:this.verticesObj["75"]
}),ig.game.spawnEntity(EntityEnemyOne,350,327),ig.game.spawnEntity(EntityEnemyOne,450,327),ig.game.spawnEntity(EntityEnemyOne,550,327),ig.game.spawnEntity(EntityEnemyTwo,50,107),this.totalEnemy=4,this.shotsAvailable=3,this.minimumShot=1);
14==this.level&&(ig.game.spawnEntity(EntityOriShape,345,340,{
im:new ig.Image("media/graphics/game/stoneblock.png"),
angle:0,vertices:this.verticesObj["60"],destructable:!1,name:"block1",dynamicType:2
}),ig.game.spawnEntity(EntityOriShape,285,340,{
im:new ig.Image("media/graphics/game/stoneblock.png"),angle:0,vertices:this.verticesObj["60"],destructable:!1,name:"block1",dynamicType:2
}),ig.game.spawnEntity(EntityOriShape,345,280,{
im:new ig.Image("media/graphics/game/stoneblock.png"),angle:0,vertices:this.verticesObj["60"],destructable:!1,name:"block1",dynamicType:2
}),ig.game.spawnEntity(EntityOriShape,285,280,{
im:new ig.Image("media/graphics/game/stoneblock.png"),
angle:0,vertices:this.verticesObj["60"],destructable:!1,name:"block1",dynamicType:2
}),ig.game.spawnEntity(EntityOriShape,345,220,{
im:new ig.Image("media/graphics/game/stoneblock.png"),angle:0,vertices:this.verticesObj["60"],destructable:!1,name:"block1",dynamicType:2
}),ig.game.spawnEntity(EntityOriShape,285,220,{
im:new ig.Image("media/graphics/game/stoneblock.png"),angle:0,vertices:this.verticesObj["60"],destructable:!1,name:"block1",dynamicType:2
}),ig.game.spawnEntity(EntityOriShape,315,180,{
im:new ig.Image("media/graphics/game/stonerect150.png"),
angle:0,vertices:this.verticesObj["150"],name:"floor",destructable:!1
}),ig.game.spawnEntity(EntityOriShape,265,130,{
im:new ig.Image("media/graphics/game/stonerect100.png"),angle:1.5708,vertices:this.verticesObj["100"]
}),ig.game.spawnEntity(EntityOriShape,365,130,{
im:new ig.Image("media/graphics/game/stonerect100.png"),angle:1.5708,vertices:this.verticesObj["100"]
}),ig.game.spawnEntity(EntityOriShape,315,80,{
im:new ig.Image("media/graphics/game/stonerect150.png"),angle:0,vertices:this.verticesObj["150"],
name:"floor",destructable:!1
}),ig.game.spawnEntity(EntityOriShape,225,340,{
im:new ig.Image("media/graphics/game/woodblock.png"),angle:0,vertices:this.verticesObj["60"],destructable:!1,name:"block1",dynamicType:2
}),ig.game.spawnEntity(EntityOriShape,225,280,{
im:new ig.Image("media/graphics/game/metalblock.png"),angle:0,vertices:this.verticesObj["60"],destructable:!1,name:"block1",dynamicType:2
}),ig.game.spawnEntity(EntityOriShape,225,220,{
im:new ig.Image("media/graphics/game/woodblock.png"),angle:0,
vertices:this.verticesObj["60"],destructable:!1,name:"block1",dynamicType:2
}),ig.game.spawnEntity(EntityOriShape,225,160,{
im:new ig.Image("media/graphics/game/metalblock.png"),angle:0,vertices:this.verticesObj["60"],name:"floor",destructable:!1,name:"block1",dynamicType:2
}),ig.game.spawnEntity(EntityOriShape,405,340,{
im:new ig.Image("media/graphics/game/woodblock.png"),angle:0,vertices:this.verticesObj["60"],destructable:!1,name:"block1",dynamicType:2
}),ig.game.spawnEntity(EntityOriShape,405,280,
{
im:new ig.Image("media/graphics/game/metalblock.png"),angle:0,vertices:this.verticesObj["60"],destructable:!1,name:"block1",dynamicType:2
}),ig.game.spawnEntity(EntityOriShape,405,220,{
im:new ig.Image("media/graphics/game/woodblock.png"),angle:0,vertices:this.verticesObj["60"],destructable:!1,name:"block1",dynamicType:2
}),ig.game.spawnEntity(EntityOriShape,405,160,{
im:new ig.Image("media/graphics/game/metalblock.png"),angle:0,vertices:this.verticesObj["60"],name:"floor",destructable:!1,name:"block1",
dynamicType:2
}),ig.game.spawnEntity(EntityOriShape,165,340,{
im:new ig.Image("media/graphics/game/stoneblock.png"),angle:0,vertices:this.verticesObj["60"],destructable:!1,name:"block1",dynamicType:2
}),ig.game.spawnEntity(EntityOriShape,165,280,{
im:new ig.Image("media/graphics/game/stoneblock.png"),angle:0,vertices:this.verticesObj["60"],destructable:!1,name:"block1",dynamicType:2
}),ig.game.spawnEntity(EntityOriShape,165,220,{
im:new ig.Image("media/graphics/game/stoneblock.png"),angle:0,vertices:this.verticesObj["60"],
name:"ceil",destructable:!1,name:"block1",dynamicType:2
}),ig.game.spawnEntity(EntityOriShape,465,340,{
im:new ig.Image("media/graphics/game/stoneblock.png"),angle:0,vertices:this.verticesObj["60"],destructable:!1,name:"block1",dynamicType:2
}),ig.game.spawnEntity(EntityOriShape,465,280,{
im:new ig.Image("media/graphics/game/stoneblock.png"),angle:0,vertices:this.verticesObj["60"],destructable:!1,name:"block1",dynamicType:2
}),ig.game.spawnEntity(EntityOriShape,465,220,{
im:new ig.Image("media/graphics/game/stoneblock.png"),
angle:0,vertices:this.verticesObj["60"],name:"floor",destructable:!1,name:"block1",dynamicType:2
}),ig.game.spawnEntity(EntityOriShape,105,340,{
im:new ig.Image("media/graphics/game/iceblock.png"),angle:0,vertices:this.verticesObj["60"],destructable:!1,name:"block1",dynamicType:2
}),ig.game.spawnEntity(EntityOriShape,105,280,{
im:new ig.Image("media/graphics/game/iceblock.png"),angle:0,vertices:this.verticesObj["60"],name:"floor",destructable:!1,name:"block1",dynamicType:2
}),ig.game.spawnEntity(EntityOriShape,
45,340,{
im:new ig.Image("media/graphics/game/stoneblock.png"),angle:0,vertices:this.verticesObj["60"],name:"ceil",destructable:!1,name:"block1",dynamicType:2
}),ig.game.spawnEntity(EntityOriShape,525,340,{
im:new ig.Image("media/graphics/game/iceblock.png"),angle:0,vertices:this.verticesObj["60"],destructable:!1,name:"block1",dynamicType:2
}),ig.game.spawnEntity(EntityOriShape,525,280,{
im:new ig.Image("media/graphics/game/iceblock.png"),angle:0,vertices:this.verticesObj["60"],name:"floor",destructable:!1,
name:"block1",dynamicType:2
}),ig.game.spawnEntity(EntityOriShape,585,340,{
im:new ig.Image("media/graphics/game/stoneblock.png"),angle:0,vertices:this.verticesObj["60"],name:"floor",destructable:!1,name:"block1",dynamicType:2
}),ig.game.spawnEntity(EntityOriShape,285,40,{
im:new ig.Image("media/graphics/game/iceblock.png"),angle:0,vertices:this.verticesObj["60"],destructable:!1,name:"block2"
}),ig.game.spawnEntity(EntityOriShape,345,40,{
im:new ig.Image("media/graphics/game/iceblock.png"),angle:0,vertices:this.verticesObj["60"],
destructable:!1,name:"block2"
}),ig.game.spawnEntity(EntityEnemyOne,220,108),ig.game.spawnEntity(EntityEnemyTwo,160,167),ig.game.spawnEntity(EntityEnemyOne,100,227),ig.game.spawnEntity(EntityEnemyTwo,40,287),ig.game.spawnEntity(EntityHostageThree,410,87),ig.game.spawnEntity(EntityHostageThree,470,147),ig.game.spawnEntity(EntityHostageThree,530,207),ig.game.spawnEntity(EntityHostageThree,590,267),this.totalEnemy=4,this.shotsAvailable=3,this.minimumShot=1);
15==this.level&&(ig.game.spawnEntity(EntityOriShape,
310,350,{
im:new ig.Image("media/graphics/game/metaltri.png"),angle:0,vertices:this.verticesObj["31"],destructable:!1,name:"block2"
}),ig.game.spawnEntity(EntityOriShape,310,320,{
im:new ig.Image("media/graphics/game/icelong.png"),angle:0,vertices:this.verticesObj["61"],name:"floor"
}),ig.game.spawnEntity(EntityOriShape,160,340,{
im:new ig.Image("media/graphics/game/stoneblock.png"),angle:0,vertices:this.verticesObj["60"],destructable:!1,name:"block2",dynamicType:2
}),ig.game.spawnEntity(EntityOriShape,
160,280,{
im:new ig.Image("media/graphics/game/stoneblock.png"),angle:0,vertices:this.verticesObj["60"],destructable:!1,name:"block2",dynamicType:2
}),ig.game.spawnEntity(EntityOriShape,160,220,{
im:new ig.Image("media/graphics/game/stoneblock.png"),angle:0,vertices:this.verticesObj["60"],destructable:!1,name:"block2",dynamicType:2
}),ig.game.spawnEntity(EntityOriShape,160,160,{
im:new ig.Image("media/graphics/game/stoneblock.png"),angle:0,vertices:this.verticesObj["60"],destructable:!1,name:"block2",
dynamicType:2
}),ig.game.spawnEntity(EntityOriShape,160,115,{
im:new ig.Image("media/graphics/game/metaltri.png"),angle:0,vertices:this.verticesObj["31"],destructable:!1,name:"block2"
}),ig.game.spawnEntity(EntityOriShape,160,85,{
im:new ig.Image("media/graphics/game/icelong.png"),angle:0,vertices:this.verticesObj["61"],dynamicType:2
}),ig.game.spawnEntity(EntityOriShape,460,340,{
im:new ig.Image("media/graphics/game/woodblock.png"),angle:0,vertices:this.verticesObj["60"],destructable:!1,name:"block2",
dynamicType:2
}),ig.game.spawnEntity(EntityOriShape,460,280,{
im:new ig.Image("media/graphics/game/woodblock.png"),angle:0,vertices:this.verticesObj["60"],destructable:!1,name:"block2",dynamicType:2
}),ig.game.spawnEntity(EntityOriShape,460,220,{
im:new ig.Image("media/graphics/game/woodblock.png"),angle:0,vertices:this.verticesObj["60"],destructable:!1,name:"block2",dynamicType:2
}),ig.game.spawnEntity(EntityOriShape,460,160,{
im:new ig.Image("media/graphics/game/woodblock.png"),angle:0,vertices:this.verticesObj["60"],
destructable:!1,name:"block2",dynamicType:2
}),ig.game.spawnEntity(EntityOriShape,460,115,{
im:new ig.Image("media/graphics/game/metaltri.png"),angle:0,vertices:this.verticesObj["31"],destructable:!1,name:"block2"
}),ig.game.spawnEntity(EntityOriShape,459,85,{
im:new ig.Image("media/graphics/game/icelong.png"),angle:0,vertices:this.verticesObj["61"],dynamicType:2
}),ig.game.spawnEntity(EntityOriShape,40,340,{
im:new ig.Image("media/graphics/game/metalblock.png"),angle:0,vertices:this.verticesObj["60"],
destructable:!1,name:"block2"
}),ig.game.spawnEntity(EntityOriShape,100,340,{
im:new ig.Image("media/graphics/game/metalblock.png"),angle:0,vertices:this.verticesObj["60"],destructable:!1,name:"block2"
}),ig.game.spawnEntity(EntityOriShape,40,300,{
im:new ig.Image("media/graphics/game/icerect75.png"),angle:0,vertices:this.verticesObj["75"],name:"block1",destructable:!1
}),ig.game.spawnEntity(EntityOriShape,100,300,{
im:new ig.Image("media/graphics/game/icerect75.png"),angle:0,vertices:this.verticesObj["75"],
name:"block1",destructable:!1
}),ig.game.spawnEntity(EntityOriShape,520,340,{
im:new ig.Image("media/graphics/game/metalblock.png"),angle:0,vertices:this.verticesObj["60"],destructable:!1,name:"block2"
}),ig.game.spawnEntity(EntityOriShape,580,340,{
im:new ig.Image("media/graphics/game/metalblock.png"),angle:0,vertices:this.verticesObj["60"],destructable:!1,name:"block2"
}),ig.game.spawnEntity(EntityOriShape,520,300,{
im:new ig.Image("media/graphics/game/icerect75.png"),angle:0,vertices:this.verticesObj["75"],
name:"block1",destructable:!1
}),ig.game.spawnEntity(EntityOriShape,580,300,{
im:new ig.Image("media/graphics/game/icerect75.png"),angle:0,vertices:this.verticesObj["75"],name:"block1",destructable:!1
}),ig.game.spawnEntity(EntityOriShape,528,45,{
im:new ig.Image("media/graphics/game/iceblock.png"),angle:0,vertices:this.verticesObj["60"],destructable:!1,name:"block2"
}),ig.game.spawnEntity(EntityOriShape,388,45,{
im:new ig.Image("media/graphics/game/iceblock.png"),angle:0,vertices:this.verticesObj["60"],
destructable:!1,name:"block2"
}),ig.game.spawnEntity(EntityOriShape,228,45,{
im:new ig.Image("media/graphics/game/iceblock.png"),angle:0,vertices:this.verticesObj["60"],destructable:!1,name:"block2"
}),ig.game.spawnEntity(EntityOriShape,88,45,{
im:new ig.Image("media/graphics/game/iceblock.png"),angle:0,vertices:this.verticesObj["60"],destructable:!1,name:"block2"
}),ig.game.spawnEntity(EntityEnemyOne,85,267),ig.game.spawnEntity(EntityEnemyOne,55,267),ig.game.spawnEntity(EntityEnemyOne,25,267),ig.game.spawnEntity(EntityEnemyOne,
265,287),ig.game.spawnEntity(EntityEnemyOne,295,287),ig.game.spawnEntity(EntityEnemyOne,325,287),ig.game.spawnEntity(EntityHostageThree,565,247),ig.game.spawnEntity(EntityHostageThree,535,247),ig.game.spawnEntity(EntityHostageThree,505,247),this.totalEnemy=6,this.shotsAvailable=3,this.minimumShot=1);
16==this.level&&(ig.game.spawnEntity(EntityOriShape,90,340,{
im:new ig.Image("media/graphics/game/woodblock.png"),angle:0,vertices:this.verticesObj["60"],destructable:!1,name:"block2",dynamicType:2
}),ig.game.spawnEntity(EntityOriShape,
90,280,{
im:new ig.Image("media/graphics/game/woodblock.png"),angle:0,vertices:this.verticesObj["60"],destructable:!1,name:"block2",dynamicType:2
}),ig.game.spawnEntity(EntityOriShape,90,220,{
im:new ig.Image("media/graphics/game/woodblock.png"),angle:0,vertices:this.verticesObj["60"],destructable:!1,name:"block2",dynamicType:2
}),ig.game.spawnEntity(EntityOriShape,90,170,{
im:new ig.Image("media/graphics/game/woodtri.png"),angle:0,vertices:this.verticesObj["31"],destructable:!1,name:"block2",dynamicType:2
}),
ig.game.spawnEntity(EntityOriShape,90,140,{
im:new ig.Image("media/graphics/game/icerect150.png"),angle:0,vertices:this.verticesObj["150"],name:"floor",destructable:!1
}),ig.game.spawnEntity(EntityOriShape,195,340,{
im:new ig.Image("media/graphics/game/iceblock.png"),angle:0,vertices:this.verticesObj["60"],destructable:!1,name:"block2",dynamicType:2
}),ig.game.spawnEntity(EntityOriShape,195,280,{
im:new ig.Image("media/graphics/game/iceblock.png"),angle:0,vertices:this.verticesObj["60"],destructable:!1,
name:"block2",dynamicType:2
}),ig.game.spawnEntity(EntityOriShape,195,240,{
im:new ig.Image("media/graphics/game/icerect75.png"),angle:0,vertices:this.verticesObj["75"],name:"block2",destructable:!1,dynamicType:2
}),ig.game.spawnEntity(EntityOriShape,195,210,{
im:new ig.Image("media/graphics/game/icetri.png"),angle:0,vertices:this.verticesObj["31"],destructable:!1,name:"block2",dynamicType:2
}),ig.game.spawnEntity(EntityOriShape,195,180,{
im:new ig.Image("media/graphics/game/icerect150.png"),angle:0,vertices:this.verticesObj["150"],
name:"floor",destructable:!1
}),ig.game.spawnEntity(EntityOriShape,300,340,{
im:new ig.Image("media/graphics/game/metalblock.png"),angle:0,vertices:this.verticesObj["60"],destructable:!1,name:"block2",dynamicType:2
}),ig.game.spawnEntity(EntityOriShape,300,280,{
im:new ig.Image("media/graphics/game/metalblock.png"),angle:0,vertices:this.verticesObj["60"],destructable:!1,name:"block2",dynamicType:2
}),ig.game.spawnEntity(EntityOriShape,300,220,{
im:new ig.Image("media/graphics/game/metalblock.png"),angle:0,
vertices:this.verticesObj["60"],destructable:!1,name:"block2",dynamicType:2
}),ig.game.spawnEntity(EntityOriShape,300,170,{
im:new ig.Image("media/graphics/game/metaltri.png"),angle:0,vertices:this.verticesObj["31"],destructable:!1,name:"block2",dynamicType:2
}),ig.game.spawnEntity(EntityOriShape,300,140,{
im:new ig.Image("media/graphics/game/icerect150.png"),angle:0,vertices:this.verticesObj["150"],name:"floor",destructable:!1
}),ig.game.spawnEntity(EntityOriShape,405,340,{
im:new ig.Image("media/graphics/game/iceblock.png"),
angle:0,vertices:this.verticesObj["60"],destructable:!1,name:"block2",dynamicType:2
}),ig.game.spawnEntity(EntityOriShape,405,280,{
im:new ig.Image("media/graphics/game/iceblock.png"),angle:0,vertices:this.verticesObj["60"],destructable:!1,name:"block2",dynamicType:2
}),ig.game.spawnEntity(EntityOriShape,405,240,{
im:new ig.Image("media/graphics/game/icerect75.png"),angle:0,vertices:this.verticesObj["75"],name:"block2",destructable:!1,dynamicType:2
}),ig.game.spawnEntity(EntityOriShape,405,210,{
im:new ig.Image("media/graphics/game/icetri.png"),
angle:0,vertices:this.verticesObj["31"],destructable:!1,name:"block2",dynamicType:2
}),ig.game.spawnEntity(EntityOriShape,405,180,{
im:new ig.Image("media/graphics/game/icerect150.png"),angle:0,vertices:this.verticesObj["150"],name:"floor",destructable:!1
}),ig.game.spawnEntity(EntityOriShape,510,340,{
im:new ig.Image("media/graphics/game/stoneblock.png"),angle:0,vertices:this.verticesObj["60"],destructable:!1,name:"block2",dynamicType:2
}),ig.game.spawnEntity(EntityOriShape,510,280,{
im:new ig.Image("media/graphics/game/stoneblock.png"),
angle:0,vertices:this.verticesObj["60"],destructable:!1,name:"block2",dynamicType:2
}),ig.game.spawnEntity(EntityOriShape,510,220,{
im:new ig.Image("media/graphics/game/stoneblock.png"),angle:0,vertices:this.verticesObj["60"],destructable:!1,name:"block2",dynamicType:2
}),ig.game.spawnEntity(EntityOriShape,510,170,{
im:new ig.Image("media/graphics/game/stonetri.png"),angle:0,vertices:this.verticesObj["31"],destructable:!1,name:"block2",dynamicType:2
}),ig.game.spawnEntity(EntityOriShape,510,140,{
im:new ig.Image("media/graphics/game/icerect150.png"),
angle:0,vertices:this.verticesObj["150"],name:"floor",destructable:!1
}),ig.game.spawnEntity(EntityOriShape,30,340,{
im:new ig.Image("media/graphics/game/iceblock.png"),angle:0,vertices:this.verticesObj["60"],destructable:!1,name:"block2"
}),ig.game.spawnEntity(EntityOriShape,570,340,{
im:new ig.Image("media/graphics/game/iceblock.png"),angle:0,vertices:this.verticesObj["60"],destructable:!1,name:"block2"
}),ig.game.spawnEntity(EntityEnemyOne,35,107),ig.game.spawnEntity(EntityEnemyOne,125,107),ig.game.spawnEntity(EntityEnemyOne,
245,107),ig.game.spawnEntity(EntityEnemyOne,335,107),ig.game.spawnEntity(EntityEnemyOne,455,107),ig.game.spawnEntity(EntityEnemyOne,545,107),this.totalEnemy=6,this.shotsAvailable=3,this.minimumShot=1);
17==this.level&&(ig.game.spawnEntity(EntityOriShape,300,340,{
im:new ig.Image("media/graphics/game/stoneblock.png"),angle:0,vertices:this.verticesObj["60"],destructable:!1,dynamicType:2,name:"block2"
}),ig.game.spawnEntity(EntityOriShape,300,280,{
im:new ig.Image("media/graphics/game/stoneblock.png"),angle:0,
vertices:this.verticesObj["60"],destructable:!1,dynamicType:2,name:"block2"
}),ig.game.spawnEntity(EntityOriShape,300,220,{
im:new ig.Image("media/graphics/game/stoneblock.png"),angle:0,vertices:this.verticesObj["60"],destructable:!1,dynamicType:2,name:"block2"
}),ig.game.spawnEntity(EntityOriShape,300,170,{
im:new ig.Image("media/graphics/game/metaltri.png"),angle:0,vertices:this.verticesObj["31"],destructable:!1,dynamicType:2
}),ig.game.spawnEntity(EntityOriShape,298,140,{
im:new ig.Image("media/graphics/game/icelong.png"),
angle:0,vertices:this.verticesObj["61"],name:"floor",destructable:!1,dynamicType:2
}),ig.game.spawnEntity(EntityOriShape,238,100,{
im:new ig.Image("media/graphics/game/metalblock.png"),angle:0,vertices:this.verticesObj["60"],destructable:!1,name:"block2"
}),ig.game.spawnEntity(EntityOriShape,358,100,{
im:new ig.Image("media/graphics/game/metalblock.png"),angle:0,vertices:this.verticesObj["60"],destructable:!1,name:"block2"
}),ig.game.spawnEntity(EntityOriShape,55,360,{
im:new ig.Image("media/graphics/game/woodrect150.png"),
angle:0,vertices:this.verticesObj["150"],name:"floor",destructable:!1
}),ig.game.spawnEntity(EntityOriShape,175,360,{
im:new ig.Image("media/graphics/game/woodrect150.png"),angle:0,vertices:this.verticesObj["150"],name:"floor",destructable:!1
}),ig.game.spawnEntity(EntityOriShape,70,300,{
im:new ig.Image("media/graphics/game/woodrect125.png"),angle:1.5708,vertices:this.verticesObj["125"]
}),ig.game.spawnEntity(EntityOriShape,170,300,{
im:new ig.Image("media/graphics/game/woodrect125.png"),angle:1.5708,
vertices:this.verticesObj["125"]
}),ig.game.spawnEntity(EntityOriShape,425,360,{
im:new ig.Image("media/graphics/game/woodrect150.png"),angle:0,vertices:this.verticesObj["150"],name:"floor",destructable:!1
}),ig.game.spawnEntity(EntityOriShape,545,360,{
im:new ig.Image("media/graphics/game/woodrect150.png"),angle:0,vertices:this.verticesObj["150"],name:"floor",destructable:!1
}),ig.game.spawnEntity(EntityOriShape,440,300,{
im:new ig.Image("media/graphics/game/woodrect125.png"),angle:1.5708,vertices:this.verticesObj["125"]
}),
ig.game.spawnEntity(EntityOriShape,540,300,{
im:new ig.Image("media/graphics/game/woodrect125.png"),angle:1.5708,vertices:this.verticesObj["125"]
}),ig.game.spawnEntity(EntityHostageThree,25,307),ig.game.spawnEntity(EntityHostageThree,125,307),ig.game.spawnEntity(EntityEnemyOne,485,327),ig.game.spawnEntity(EntityEnemyOne,570,327),this.totalEnemy=2,this.shotsAvailable=3,this.minimumShot=1);
18==this.level&&(ig.game.spawnEntity(EntityOriShape,175,360,{
im:new ig.Image("media/graphics/game/stonerect150.png"),
angle:0,vertices:this.verticesObj["150"],name:"floor",destructable:!1
}),ig.game.spawnEntity(EntityOriShape,125,320,{
im:new ig.Image("media/graphics/game/woodrect75.png"),angle:1.5708,vertices:this.verticesObj["75"]
}),ig.game.spawnEntity(EntityOriShape,225,320,{
im:new ig.Image("media/graphics/game/woodrect75.png"),angle:1.5708,vertices:this.verticesObj["75"],destructable:!1
}),ig.game.spawnEntity(EntityOriShape,175,280,{
im:new ig.Image("media/graphics/game/stonerect150.png"),angle:0,vertices:this.verticesObj["150"],
name:"ceil"
}),ig.game.spawnEntity(EntityOriShape,175,250,{
im:new ig.Image("media/graphics/game/stonetri.png"),angle:0,vertices:this.verticesObj["31"],destructable:!1,name:"block2"
}),ig.game.spawnEntity(EntityOriShape,173,222,{
im:new ig.Image("media/graphics/game/icerect150.png"),angle:0,vertices:this.verticesObj["150"],name:"floor",destructable:!1
}),ig.game.spawnEntity(EntityOriShape,320,360,{
im:new ig.Image("media/graphics/game/stonerect125.png"),angle:0,vertices:this.verticesObj["150"],name:"floor",
destructable:!1
}),ig.game.spawnEntity(EntityOriShape,280,310,{
im:new ig.Image("media/graphics/game/woodrect100.png"),angle:1.5708,vertices:this.verticesObj["100"]
}),ig.game.spawnEntity(EntityOriShape,359,310,{
im:new ig.Image("media/graphics/game/woodrect100.png"),angle:1.5708,vertices:this.verticesObj["100"]
}),ig.game.spawnEntity(EntityOriShape,320,260,{
im:new ig.Image("media/graphics/game/stonerect125.png"),angle:0,vertices:this.verticesObj["150"],name:"ceil"
}),ig.game.spawnEntity(EntityOriShape,
320,220,{
im:new ig.Image("media/graphics/game/stoneblock.png"),angle:0,vertices:this.verticesObj["60"],destructable:!1,name:"block2"
}),ig.game.spawnEntity(EntityOriShape,320.5,170,{
im:new ig.Image("media/graphics/game/stonetri.png"),angle:0,vertices:this.verticesObj["31"],destructable:!1,name:"block2"
}),ig.game.spawnEntity(EntityOriShape,318.5,140,{
im:new ig.Image("media/graphics/game/icelong.png"),angle:0,vertices:this.verticesObj["61"],name:"ceil",destructable:!1
}),ig.game.spawnEntity(EntityOriShape,
420,340,{
im:new ig.Image("media/graphics/game/metalblock.png"),angle:0,vertices:this.verticesObj["60"],destructable:!1,name:"block1"
}),ig.game.spawnEntity(EntityOriShape,480,340,{
im:new ig.Image("media/graphics/game/metalblock.png"),angle:0,vertices:this.verticesObj["60"],destructable:!1,name:"block1"
}),ig.game.spawnEntity(EntityOriShape,540,340,{
im:new ig.Image("media/graphics/game/metalblock.png"),angle:0,vertices:this.verticesObj["60"],destructable:!1,name:"block1"
}),ig.game.spawnEntity(EntityOriShape,
600,340,{
im:new ig.Image("media/graphics/game/metalblock.png"),angle:0,vertices:this.verticesObj["60"],destructable:!1,name:"block1"
}),ig.game.spawnEntity(EntityOriShape,420,280,{
im:new ig.Image("media/graphics/game/metalblock.png"),angle:0,vertices:this.verticesObj["60"],destructable:!1,name:"block1"
}),ig.game.spawnEntity(EntityOriShape,480,280,{
im:new ig.Image("media/graphics/game/metalblock.png"),angle:0,vertices:this.verticesObj["60"],destructable:!1,name:"block1"
}),ig.game.spawnEntity(EntityOriShape,
540,280,{
im:new ig.Image("media/graphics/game/metalblock.png"),angle:0,vertices:this.verticesObj["60"],destructable:!1,name:"block1"
}),ig.game.spawnEntity(EntityOriShape,600,280,{
im:new ig.Image("media/graphics/game/metalblock.png"),angle:0,vertices:this.verticesObj["60"],destructable:!1,name:"block1"
}),ig.game.spawnEntity(EntityOriShape,20,340,{
im:new ig.Image("media/graphics/game/stoneblock.png"),angle:0,vertices:this.verticesObj["60"],destructable:!1,name:"block2"
}),ig.game.spawnEntity(EntityOriShape,
80,340,{
im:new ig.Image("media/graphics/game/stoneblock.png"),angle:0,vertices:this.verticesObj["60"],destructable:!1,name:"block2"
}),ig.game.spawnEntity(EntityOriShape,20,280,{
im:new ig.Image("media/graphics/game/stoneblock.png"),angle:0,vertices:this.verticesObj["60"],destructable:!1,name:"block2"
}),ig.game.spawnEntity(EntityOriShape,80,280,{
im:new ig.Image("media/graphics/game/stoneblock.png"),angle:0,vertices:this.verticesObj["60"],destructable:!1,name:"block2"
}),ig.game.spawnEntity(EntityHostageThree,
425,207),ig.game.spawnEntity(EntityHostageThree,475,207),ig.game.spawnEntity(EntityHostageThree,525,207),ig.game.spawnEntity(EntityHostageThree,575,207),ig.game.spawnEntity(EntityEnemyOne,170,188),ig.game.spawnEntity(EntityEnemyTwo,313,107),this.totalEnemy=2,this.shotsAvailable=3,this.minimumShot=1);
19==this.level&&(ig.game.spawnEntity(EntityOriShape,120,340,{
im:new ig.Image("media/graphics/game/woodblock.png"),angle:0,vertices:this.verticesObj["60"],destructable:!1,name:"block2",dynamicType:2
}),
ig.game.spawnEntity(EntityOriShape,120,280,{
im:new ig.Image("media/graphics/game/metalblock.png"),angle:0,vertices:this.verticesObj["60"],destructable:!1,name:"block2",dynamicType:2
}),ig.game.spawnEntity(EntityOriShape,120,220,{
im:new ig.Image("media/graphics/game/woodblock.png"),angle:0,vertices:this.verticesObj["60"],destructable:!1,name:"block2",dynamicType:2
}),ig.game.spawnEntity(EntityOriShape,120,160,{
im:new ig.Image("media/graphics/game/metalblock.png"),angle:0,vertices:this.verticesObj["60"],
destructable:!1,name:"block2",dynamicType:2
}),ig.game.spawnEntity(EntityOriShape,120,120,{
im:new ig.Image("media/graphics/game/icerect75.png"),angle:0,vertices:this.verticesObj["75"],destructable:!1,dynamicType:2,name:"block2"
}),ig.game.spawnEntity(EntityOriShape,120,90,{
im:new ig.Image("media/graphics/game/icetri.png"),angle:0,vertices:this.verticesObj["31"],destructable:!1,dynamicType:2,name:"block2"
}),ig.game.spawnEntity(EntityOriShape,520,340,{
im:new ig.Image("media/graphics/game/woodblock.png"),
angle:0,vertices:this.verticesObj["60"],destructable:!1,name:"block2",dynamicType:2
}),ig.game.spawnEntity(EntityOriShape,520,280,{
im:new ig.Image("media/graphics/game/metalblock.png"),angle:0,vertices:this.verticesObj["60"],destructable:!1,name:"block2",dynamicType:2
}),ig.game.spawnEntity(EntityOriShape,520,220,{
im:new ig.Image("media/graphics/game/woodblock.png"),angle:0,vertices:this.verticesObj["60"],destructable:!1,name:"block2",dynamicType:2
}),ig.game.spawnEntity(EntityOriShape,520,160,{
im:new ig.Image("media/graphics/game/metalblock.png"),
angle:0,vertices:this.verticesObj["60"],destructable:!1,name:"block2",dynamicType:2
}),ig.game.spawnEntity(EntityOriShape,520,120,{
im:new ig.Image("media/graphics/game/icerect75.png"),angle:0,vertices:this.verticesObj["75"],destructable:!1,dynamicType:2,name:"block2"
}),ig.game.spawnEntity(EntityOriShape,520,90,{
im:new ig.Image("media/graphics/game/icetri.png"),angle:0,vertices:this.verticesObj["31"],destructable:!1,dynamicType:2,name:"block2"
}),ig.game.spawnEntity(EntityOriShape,230,340,{
im:new ig.Image("media/graphics/game/woodblock.png"),
angle:0,vertices:this.verticesObj["60"],destructable:!1,dynamicType:2,name:"block2"
}),ig.game.spawnEntity(EntityOriShape,290,340,{
im:new ig.Image("media/graphics/game/metalblock.png"),angle:0,vertices:this.verticesObj["60"],destructable:!1,dynamicType:2,name:"block1"
}),ig.game.spawnEntity(EntityOriShape,350,340,{
im:new ig.Image("media/graphics/game/metalblock.png"),angle:0,vertices:this.verticesObj["60"],destructable:!1,dynamicType:2,name:"block1"
}),ig.game.spawnEntity(EntityOriShape,410,340,{
im:new ig.Image("media/graphics/game/woodblock.png"),
angle:0,vertices:this.verticesObj["60"],destructable:!1,dynamicType:2,name:"block2"
}),ig.game.spawnEntity(EntityOriShape,410,280,{
im:new ig.Image("media/graphics/game/woodblock.png"),angle:0,vertices:this.verticesObj["60"],destructable:!1,dynamicType:2,name:"block2"
}),ig.game.spawnEntity(EntityOriShape,410,220,{
im:new ig.Image("media/graphics/game/metalblock.png"),angle:0,vertices:this.verticesObj["60"],destructable:!1,dynamicType:2,name:"block2"
}),ig.game.spawnEntity(EntityOriShape,230,280,{
im:new ig.Image("media/graphics/game/woodblock.png"),
angle:0,vertices:this.verticesObj["60"],destructable:!1,dynamicType:2,name:"block2"
}),ig.game.spawnEntity(EntityOriShape,230,220,{
im:new ig.Image("media/graphics/game/metalblock.png"),angle:0,vertices:this.verticesObj["60"],destructable:!1,dynamicType:2,name:"block2"
}),ig.game.spawnEntity(EntityOriShape,230,170,{
im:new ig.Image("media/graphics/game/icetri.png"),angle:0,vertices:this.verticesObj["31"],destructable:!1,dynamicType:2,name:"block2"
}),ig.game.spawnEntity(EntityOriShape,410,170,{
im:new ig.Image("media/graphics/game/icetri.png"),
angle:0,vertices:this.verticesObj["31"],destructable:!1,dynamicType:2,name:"block2"
}),ig.game.spawnEntity(EntityOriShape,230,140,{
im:new ig.Image("media/graphics/game/stonerect150.png"),angle:0,vertices:this.verticesObj["150"],name:"ceil",dynamicType:2
}),ig.game.spawnEntity(EntityOriShape,410,140,{
im:new ig.Image("media/graphics/game/stonerect150.png"),angle:0,vertices:this.verticesObj["150"],name:"floor",dynamicType:2
}),ig.game.spawnEntity(EntityOriShape,230,100,{
im:new ig.Image("media/graphics/game/iceblock.png"),
angle:0,vertices:this.verticesObj["60"],destructable:!1,name:"block2"
}),ig.game.spawnEntity(EntityEnemyOne,270,286),ig.game.spawnEntity(EntityEnemyOne,300,286),ig.game.spawnEntity(EntityEnemyOne,330,286),ig.game.spawnEntity(EntityEnemyOne,360,286),ig.game.spawnEntity(EntityHostageThree,445,87),ig.game.spawnEntity(EntityHostageThree,420,87),ig.game.spawnEntity(EntityHostageThree,395,87),ig.game.spawnEntity(EntityHostageThree,370,87),this.totalEnemy=4,this.shotsAvailable=3,this.minimumShot=1);
20==this.level&&
(ig.game.spawnEntity(EntityOriShape,320,340,{
im:new ig.Image("media/graphics/game/stoneblock.png"),angle:0,vertices:this.verticesObj["60"],destructable:!1,name:"block2",dynamicType:2
}),ig.game.spawnEntity(EntityOriShape,320,280,{
im:new ig.Image("media/graphics/game/woodblock.png"),angle:0,vertices:this.verticesObj["60"],destructable:!1,name:"block2",dynamicType:2
}),ig.game.spawnEntity(EntityOriShape,320,220,{
im:new ig.Image("media/graphics/game/stoneblock.png"),angle:0,vertices:this.verticesObj["60"],
destructable:!1,name:"block2",dynamicType:2
}),ig.game.spawnEntity(EntityOriShape,320,160,{
im:new ig.Image("media/graphics/game/woodblock.png"),angle:0,vertices:this.verticesObj["60"],destructable:!1,name:"block2",dynamicType:2
}),ig.game.spawnEntity(EntityOriShape,320,120,{
im:new ig.Image("media/graphics/game/icerect75.png"),angle:0,vertices:this.verticesObj["75"],destructable:!1,dynamicType:2,name:"block2"
}),ig.game.spawnEntity(EntityOriShape,320,90,{
im:new ig.Image("media/graphics/game/icetri.png"),
angle:0,vertices:this.verticesObj["31"],destructable:!1,dynamicType:2,name:"block2"
}),ig.game.spawnEntity(EntityOriShape,260,160,{
im:new ig.Image("media/graphics/game/metalblock.png"),angle:0,vertices:this.verticesObj["60"],destructable:!1,dynamicType:2,name:"block1"
}),ig.game.spawnEntity(EntityOriShape,200,160,{
im:new ig.Image("media/graphics/game/metalblock.png"),angle:0,vertices:this.verticesObj["60"],destructable:!1,dynamicType:2,name:"block2"
}),ig.game.spawnEntity(EntityOriShape,200,120,{
im:new ig.Image("media/graphics/game/icerect75.png"),
angle:0,vertices:this.verticesObj["75"],destructable:!1,dynamicType:2,name:"block2"
}),ig.game.spawnEntity(EntityOriShape,200,90,{
im:new ig.Image("media/graphics/game/metaltri.png"),angle:0,vertices:this.verticesObj["31"],destructable:!1,dynamicType:2,name:"block2"
}),ig.game.spawnEntity(EntityOriShape,380,160,{
im:new ig.Image("media/graphics/game/metalblock.png"),angle:0,vertices:this.verticesObj["60"],destructable:!1,dynamicType:2,name:"block1"
}),ig.game.spawnEntity(EntityOriShape,440,160,{
im:new ig.Image("media/graphics/game/metalblock.png"),
angle:0,vertices:this.verticesObj["60"],destructable:!1,dynamicType:2,name:"block2"
}),ig.game.spawnEntity(EntityOriShape,440,120,{
im:new ig.Image("media/graphics/game/icerect75.png"),angle:0,vertices:this.verticesObj["75"],destructable:!1,dynamicType:2,name:"block2"
}),ig.game.spawnEntity(EntityOriShape,440,90,{
im:new ig.Image("media/graphics/game/metaltri.png"),angle:0,vertices:this.verticesObj["31"],destructable:!1,dynamicType:2,name:"block2"
}),ig.game.spawnEntity(EntityOriShape,200,60,{
im:new ig.Image("media/graphics/game/stonerect150.png"),
angle:0,vertices:this.verticesObj["150"],name:"ceil",dynamicType:2,name:"ceil"
}),ig.game.spawnEntity(EntityOriShape,200,20,{
im:new ig.Image("media/graphics/game/iceblock.png"),angle:0,vertices:this.verticesObj["60"],destructable:!1,name:"block2"
}),ig.game.spawnEntity(EntityOriShape,440,60,{
im:new ig.Image("media/graphics/game/stonerect150.png"),angle:0,vertices:this.verticesObj["150"],name:"ceil",dynamicType:2,name:"ceil"
}),ig.game.spawnEntity(EntityOriShape,440,20,{
im:new ig.Image("media/graphics/game/iceblock.png"),
angle:0,vertices:this.verticesObj["60"],destructable:!1,name:"block2"
}),ig.game.spawnEntity(EntityOriShape,120,360,{
im:new ig.Image("media/graphics/game/stonerect125.png"),angle:0,vertices:this.verticesObj["150"],name:"floor",destructable:!1
}),ig.game.spawnEntity(EntityOriShape,80,310,{
im:new ig.Image("media/graphics/game/stonerect100.png"),angle:1.5708,vertices:this.verticesObj["100"]
}),ig.game.spawnEntity(EntityOriShape,159,310,{
im:new ig.Image("media/graphics/game/stonerect100.png"),angle:1.5708,
vertices:this.verticesObj["100"]
}),ig.game.spawnEntity(EntityOriShape,120,260,{
im:new ig.Image("media/graphics/game/stonerect125.png"),angle:0,vertices:this.verticesObj["150"],name:"floor"
}),ig.game.spawnEntity(EntityOriShape,520,360,{
im:new ig.Image("media/graphics/game/stonerect125.png"),angle:0,vertices:this.verticesObj["150"],name:"floor",destructable:!1
}),ig.game.spawnEntity(EntityOriShape,480,310,{
im:new ig.Image("media/graphics/game/stonerect100.png"),angle:1.5708,vertices:this.verticesObj["100"]
}),
ig.game.spawnEntity(EntityOriShape,559,310,{
im:new ig.Image("media/graphics/game/stonerect100.png"),angle:1.5708,vertices:this.verticesObj["100"]
}),ig.game.spawnEntity(EntityOriShape,520,260,{
im:new ig.Image("media/graphics/game/stonerect125.png"),angle:0,vertices:this.verticesObj["150"],name:"floor"
}),ig.game.spawnEntity(EntityEnemyOne,100,227),ig.game.spawnEntity(EntityEnemyOne,130,227),ig.game.spawnEntity(EntityEnemyOne,500,227),ig.game.spawnEntity(EntityEnemyOne,530,227),ig.game.spawnEntity(EntityHostageThree,
380,87),ig.game.spawnEntity(EntityHostageThree,260,87),this.shotsAvailable=this.totalEnemy=4,this.minimumShot=2)
},update:function(){
if(!0!=ig.game.gamePause){
this.checkIfStrutureIsAsleep();
if(1==this.level||2==this.level){
var b=ig.game.getEntitiesByType("EntityTutorial")[0];
b&&0<this.shotsTaken&&b.kill()
}ig.input.pressed("click")&&(b=ig.game.getEntitiesByType("EntityBullet")[0],null==b&&!1==this.init&&(this.bulletReady=!0,(b=ig.game.getEntitiesByType("EntityTutorial")[0])&&(1==this.level||2==this.level)&&
b.kill()),!1==this.gameOver&&(this.mousePressed=!0));
if(ig.input.released("click")&&!0==this.mousePressed&&(this.mousePressed=!1,(b=ig.game.getEntitiesByType("EntityGameControl")[0])&&!1==b.clicking&&!0==this.bulletReady&&!1==this.gameOver&&!1==this.init))this.shotsTaken<this.shotsAvailable?(this.noMoreShots=!1,ig.soundHandler.sfxPlayer.play("bullet"),ig.game.spawnEntity(EntityBullet,ig.system.width/2,450),this.shotsTaken++,this.delayTimer=new ig.Timer(2),this.bulletReady=!1):(this.timer=new ig.Timer(0.5),
this.noMoreShots=!0);
this.enemyKilled>=this.totalEnemy&&!0==this.structureSleep&&!1==this.gameOver&&this.delayTimer&&0<this.delayTimer.delta()&&!1==this.gameOver&&(ig.game.spawnEntity(EntityVictory,-415,80),this.mousePressed=!1,this.gameOver=!0);
this.shotsTaken==this.shotsAvailable&&!0==this.structureSleep&&!1==this.gameOver&&(b=ig.game.getEntitiesByType("EntityBullet")[0],null==b&&0<this.delayTimer.delta()&&!1==this.gameOver&&(ig.game.spawnEntity(EntityGameOver,-415,80),this.mousePressed=!1,this.gameOver=
!0));
this.init&&(this.init=!1);
this.parent()
}
},checkIfStrutureIsAsleep:function(){
var b=ig.game.getEntitiesByType(EntityOriShape);
for(i=0;
i<b.length;
i++)if(!0==b[i].sleep)this.structureSleep=!0;
else{
this.structureSleep=!1;
break
}
},calculateDestruction:function(){
for(i=0;
i<this.intactStructure.length;
i++)!0==this.intactStructure[i].destroyed&&(this.percentageDestroyed+=this.singleStructureValue,this.intactStructure.splice(i,1))
},draw:function(){
this.parent();
this.context=ig.system.context;
this.context.textAlign=
"center";
this.context.fillStyle="#ffffff";
this.context.font="20px Vincentio";
!0==this.noMoreShots&&(this.context.fillText(_STRINGS.CastleSiege.NoMoreShots,ig.system.width/2,425),0<=this.timer.delta()&&(this.noMoreShots=!1));
this.context.font="15px Vincentio";
1==this.level?this.context.fillText(_STRINGS.CastleSiege.Level1,75,470):2==this.level?this.context.fillText(_STRINGS.CastleSiege.Level2,75,470):3==this.level?this.context.fillText(_STRINGS.CastleSiege.Level3,75,470):4==this.level?this.context.fillText(_STRINGS.CastleSiege.Level4,
75,470):5==this.level?this.context.fillText(_STRINGS.CastleSiege.Level5,75,470):6==this.level?this.context.fillText(_STRINGS.CastleSiege.Level6,75,470):7==this.level?this.context.fillText(_STRINGS.CastleSiege.Level7,75,470):8==this.level?this.context.fillText(_STRINGS.CastleSiege.Level8,75,470):9==this.level?this.context.fillText(_STRINGS.CastleSiege.Level9,75,470):10==this.level?this.context.fillText(_STRINGS.CastleSiege.Level10,75,470):11==this.level?this.context.fillText(_STRINGS.CastleSiege.Level11,
75,470):12==this.level?this.context.fillText(_STRINGS.CastleSiege.Level12,75,470):13==this.level?this.context.fillText(_STRINGS.CastleSiege.Level13,75,470):14==this.level?this.context.fillText(_STRINGS.CastleSiege.Level14,75,470):15==this.level?this.context.fillText(_STRINGS.CastleSiege.Level15,75,470):16==this.level?this.context.fillText(_STRINGS.CastleSiege.Level16,75,470):17==this.level?this.context.fillText(_STRINGS.CastleSiege.Level17,75,470):18==this.level?this.context.fillText(_STRINGS.CastleSiege.Level18,
75,470):19==this.level?this.context.fillText(_STRINGS.CastleSiege.Level19,75,470):20==this.level&&this.context.fillText(_STRINGS.CastleSiege.Level20,75,470);
this.context.fillText(_STRINGS.CastleSiege.Shots,300,18);
this.context.fillText("/ "+this.shotsAvailable,343,18);
this.context.fillText(this.shotsTaken,330,18);
(this.shotsTaken==this.shotsAvailable||this.enemyKilled>=this.totalEnemy)&&!1==this.gameOver&&this.context.fillText(_STRINGS.CastleSiege.Calculating,320,470)
}
});
EntityTutorial=ig.Entity.extend({
animSheet:new ig.AnimationSheet("media/graphics/game/fail.png",
171,90),zIndex:1E3,gravityFactor:0,level:null,init:function(b,c,d){
this.parent(b,c,d);
this.addAnim("idle",1,[0]);
this.highlightTimer=new ig.Timer
},update:function(){
this.blockAlpha=0.5*Math.sin(4*this.highlightTimer.delta())+0;
this.parent()
},draw:function(){
this.parent();
this.context=ig.system.context;
this.context.textAlign="center";
this.context.fillStyle="#ffffff";
this.context.font="15px Vincentio";
if(1==this.level){
this.wordWrap(this.context,_STRINGS.CastleSiege.Tutorial1,325,90,190,25);
var b=ig.system.context;

b.fillStyle="rgba(255, 0, 0, "+this.blockAlpha+")";
b.fillRect(372,280,24,80)
}2==this.level&&this.wordWrap(this.context,_STRINGS.CastleSiege.Tutorial2,325,90,150,25)
},lerp:function(b,c,d){
return(1-d)*b+d*c
},wordWrap:function(b,c,d,e,f,g){
c=c.split(" ");
for(var q="",n=0;
n<c.length;
n++){
var j=q+c[n]+" ";
b.measureText(j).width>f&&0<n?(b.fillText(q,d,e),q=c[n]+" ",e+=g):q=j
}b.fillText(q,d,e)
}
});
EntityStatusBar=ig.Entity.extend({
animSheet:new ig.AnimationSheet("media/graphics/game/statusbar.png",642,39),
size:{
x:642,y:39
},gravityFactor:0,init:function(b,c,d){
this.parent(b,c,d);
this.addAnim("idle",1,[0])
}
});
EntityMenuButton=ig.Entity.extend({
animSheet:new ig.AnimationSheet("media/graphics/game/button.png",72,25),size:{
x:72,y:25
},zIndex:999,gravityFactor:0,menuRect:{
x:560,y:449,w:72,h:25
},init:function(b,c,d){
this.parent(b,c,d);
this.addAnim("idle",1,[0]);
this.menuReleased=this.menuPressed=!1
},draw:function(){
this.parent();
this.context=this.context=ig.system.context;
this.context.textAlign="center";
this.context.fillStyle=
"#ffffff";
this.context.font="15px Vincentio";
this.context.fillText(_STRINGS.CastleSiege.Menu,595,467)
},aabbCheck:function(b,c){
return b.x+b.w>c.x&&b.x<c.x+c.w&&b.y+b.h>c.y&&b.y<c.y+c.h?!0:!1
},checkMainClicks:function(){
if(ig.input.pressed("click")){
var b=ig.game.getEntitiesByType("EntityPointer")[0];
b.refreshPos();
var c={

};
c.x=b.pos.x;
c.y=b.pos.y;
c.w=b.size.x;
c.h=b.size.y;
this.aabbCheck(c,this.menuRect)&&(this.menuPressed=!0)
}ig.input.released("click")&&(b=ig.game.getEntitiesByType("EntityPointer")[0],
b.refreshPos(),c={

},c.x=b.pos.x,c.y=b.pos.y,c.w=b.size.x,c.h=b.size.y,this.aabbCheck(c,this.menuRect)?(!0==this.menuPressed&&(this.menuReleased=!0,this.menuPressed=!1),ig.soundHandler.sfxPlayer.play("button")):this.menuPressed=!1)
},update:function(){
!0!=ig.game.gamePause&&(this.checkMainClicks(),!0==this.menuReleased&&(ig.game.director.loadLevel(1),this.menuReleased=!1),this.parent())
}
});
EntityRestartButton=ig.Entity.extend({
animSheet:new ig.AnimationSheet("media/graphics/game/button.png",72,25),
size:{
x:72,y:25
},zIndex:999,gravityFactor:0,restartRect:{
x:470,y:449,w:72,h:25
},init:function(b,c,d){
this.parent(b,c,d);
this.addAnim("idle",1,[0]);
this.restartReleased=this.restartPressed=!1
},draw:function(){
this.parent();
this.context=this.context=ig.system.context;
this.context.textAlign="center";
this.context.fillStyle="#ffffff";
this.context.font="15px Vincentio";
this.context.fillText(_STRINGS.CastleSiege.Restart,507,467)
},aabbCheck:function(b,c){
return b.x+b.w>c.x&&b.x<c.x+c.w&&b.y+b.h>c.y&&b.y<
c.y+c.h?!0:!1
},checkMainClicks:function(){
if(ig.input.pressed("click")){
var b=ig.game.getEntitiesByType("EntityPointer")[0];
b.refreshPos();
var c={

};
c.x=b.pos.x;
c.y=b.pos.y;
c.w=b.size.x;
c.h=b.size.y;
this.aabbCheck(c,this.restartRect)&&(this.restartPressed=!0)
}ig.input.released("click")&&(b=ig.game.getEntitiesByType("EntityPointer")[0],b.refreshPos(),c={

},c.x=b.pos.x,c.y=b.pos.y,c.w=b.size.x,c.h=b.size.y,this.aabbCheck(c,this.restartRect)?(!0==this.restartPressed&&(this.restartReleased=!0,this.restartPressed=
!1),ig.soundHandler.sfxPlayer.play("button")):this.restartPressed=!1)
},update:function(){
if(!0!=ig.game.gamePause){
this.checkMainClicks();
if(!0==this.restartReleased){
var b=ig.game.getEntitiesByType("EntityWorld")[0];
b&&(ig.game.director.reloadLevel(),ig.game.spawnEntity(EntityWorld,0,0,{
level:b.level
}));
this.restartReleased=!1
}this.parent()
}
}
});
EntitySettingButton=ig.Entity.extend({
animSheet:new ig.AnimationSheet("media/graphics/game/button.png",72,25),size:{
x:72,y:25
},zIndex:999,gravityFactor:0,
settingRect:{
x:380,y:449,w:72,h:25
},init:function(b,c,d){
this.parent(b,c,d);
this.addAnim("idle",1,[0]);
this.settingReleased=this.settingPressed=!1
},draw:function(){
this.parent();
this.context=this.context=ig.system.context;
this.context.textAlign="center";
this.context.fillStyle="#ffffff";
this.context.font="15px Vincentio";
this.context.fillText(_STRINGS.CastleSiege.Settings,416,467)
},aabbCheck:function(b,c){
return b.x+b.w>c.x&&b.x<c.x+c.w&&b.y+b.h>c.y&&b.y<c.y+c.h?!0:!1
},checkMainClicks:function(){
if(ig.input.pressed("click")){
var b=
ig.game.getEntitiesByType("EntityPointer")[0];
b.refreshPos();
var c={

};
c.x=b.pos.x;
c.y=b.pos.y;
c.w=b.size.x;
c.h=b.size.y;
this.aabbCheck(c,this.settingRect)&&(this.settingPressed=!0)
}ig.input.released("click")&&(b=ig.game.getEntitiesByType("EntityPointer")[0],b.refreshPos(),c={

},c.x=b.pos.x,c.y=b.pos.y,c.w=b.size.x,c.h=b.size.y,this.aabbCheck(c,this.settingRect)?(!0==this.settingPressed&&(this.settingReleased=!0,this.settingPressed=!1),ig.soundHandler.sfxPlayer.play("button")):this.settingPressed=!1)
},
update:function(){
if(!0!=ig.game.gamePause){
this.checkMainClicks();
if(!0==this.settingReleased){
var b=ig.game.getEntitiesByType("EntityWorld")[0];
b&&!1==b.gameOver&&(ig.game.gamePause=!0,ig.game.spawnEntity(EntitySettings,-500,50));
this.settingReleased=!1
}this.parent()
}
}
});
EntityProgressUI=ig.Entity.extend({
animSheet:new ig.AnimationSheet("media/graphics/game/progress.png",92,25),size:{
x:92,y:25
},zIndex:1E3,gravityFactor:0,init:function(b,c,d){
this.parent(b,c,d);
this.addAnim("none",1,[0]);
this.addAnim("one",
1,[1]);
this.addAnim("two",1,[2]);
this.addAnim("three",1,[3])
},update:function(){
if(!0!=ig.game.gamePause){
if(this.init){
var b=ig.game.getEntitiesByType("EntityWorld")[0];
b&&(ig.game.getUnlockedLevel(),this.currentAnim=4==ig.game.unlockedLevel[b.level-1]?this.anims.three:3==ig.game.unlockedLevel[b.level-1]?this.anims.two:2==ig.game.unlockedLevel[b.level-1]?this.anims.one:this.anims.none);
this.init=!1
}this.parent()
}
}
});
EntityCrown=ig.Entity.extend({
animSheet:new ig.AnimationSheet("media/graphics/game/crown.png",
26,25),zIndex:1001,gravityFactor:0,init:function(b,c,d){
this.parent(b,c,d);
this.addAnim("idle",1,[0])
},update:function(){
!0!=ig.game.gamePause&&this.parent()
}
});
EntityShotsTaken=ig.Entity.extend({
animSheet:new ig.AnimationSheet("media/graphics/game/shots.png",93,33),size:{
x:93,y:33
},zIndex:9,gravityFactor:0,init:function(b,c,d){
this.parent(b,c,d);
this.addAnim("idle",1,[0])
}
})
});
ig.baked=!0;

ig.module("game.entities.enemy").requires("impact.entity","plugins.box2d.entity").defines(function(){
EntityEnemyOne=ig.Box2DEntity.extend({
animSheet:new ig.AnimationSheet("media/graphics/game/enemy1.png",30,36),gravityFactor:1,name:"enemy",dynamicType:0,box2dType:2,enemyKill:!1,friction:0,density:0.8,moving:!1,vertices:[{
x:0,y:-1
},{
x:1.5,y:-1
},{
x:1.5,y:2.9
},{
x:0,y:2.9
}],restitution:0,sleepVel:0.14,init:function(b,c,d){
this.parent(b,c,d);
this.addAnim("idle",1,[0]);
this.timer=new ig.Timer(2);
this.startPosY=
this.pos.y;
this.hurtSound=["hurt1","hurt2","hurt3"]
},beginContact:function(b){
if(b&&!0!=this.broken&&("wall"==b.name||"ceil"==b.name||"enemy"==b.name||"block2"==b.name))this.enemyKill=this.broken=!0
},update:function(){
!0==this.enemyKill&&this.killEnemy();
!1==this.enemyKill&&this.killDrop();
this.body.GetLinearVelocity().Length()<this.sleepVel&&this.body.SetAwake(!1);
this.parent()
},killEnemy:function(){
if(0<=this.timer.delta()&&(this.currentAnim.alpha-=0.1,0>=this.currentAnim.alpha)){
var b=ig.game.getEntitiesByType("EntityWorld")[0];

b&&(b.enemyKilled++,ig.soundHandler.sfxPlayer.play(this.hurtSound[Math.floor(Math.random()*this.hurtSound.length)]));
this.kill()
}
},killDrop:function(){
15<this.pos.y-this.startPosY&&(this.moving=!0);
!0==this.moving&&Math.round(this.currentPosY)==Math.round(this.pos.y)&&(this.enemyKill=!0);
0!=Math.round(this.angle)&&Math.round(this.currentPosY)==Math.round(this.pos.y)&&(this.enemyKill=!0);
this.currentPosY=this.pos.y
}
});
EntityEnemyTwo=ig.Box2DEntity.extend({
animSheet:new ig.AnimationSheet("media/graphics/game/enemy2.png",
30,36),gravityFactor:1,name:"enemy",dynamicType:0,box2dType:2,enemyKill:!1,friction:0,density:0.8,moving:!1,vertices:[{
x:0,y:-1
},{
x:1.5,y:-1
},{
x:1.5,y:2.85
},{
x:0,y:2.85
}],restitution:0,sleepVel:0.14,init:function(b,c,d){
this.parent(b,c,d);
this.addAnim("idle",1,[0]);
this.timer=new ig.Timer(2);
this.startPosY=this.pos.y;
this.hurtSound=["hurt1","hurt2","hurt3"]
},beginContact:function(b){
if(b&&!0!=this.broken&&("floor"==b.name||"wall"==b.name||"enemy"==b.name||"block2"==b.name))this.enemyKill=this.broken=
!0
},update:function(){
!0==this.enemyKill&&this.killEnemy();
!1==this.enemyKill&&this.killDrop();
this.body.GetLinearVelocity().Length()<this.sleepVel&&this.body.SetAwake(!1);
this.parent()
},killEnemy:function(){
if(0<=this.timer.delta()&&(this.currentAnim.alpha-=0.1,0>=this.currentAnim.alpha)){
var b=ig.game.getEntitiesByType("EntityWorld")[0];
b&&(b.enemyKilled++,ig.soundHandler.sfxPlayer.play(this.hurtSound[Math.floor(Math.random()*this.hurtSound.length)]));
this.kill()
}
},killDrop:function(){
15<this.pos.y-
this.startPosY&&(this.moving=!0);
!0==this.moving&&Math.round(this.currentPosY)==Math.round(this.pos.y)&&(this.enemyKill=!0);
0!=Math.round(this.angle)&&Math.round(this.currentPosY)==Math.round(this.pos.y)&&(this.enemyKill=!0);
this.currentPosY=this.pos.y
}
})
});
ig.baked=!0;

ig.module("game.entities.bullet").requires("impact.entity").defines(function(){
EntityBullet=ig.Entity.extend({
animSheet:new ig.AnimationSheet("media/graphics/game/bullet.png",17,17),gravityFactor:0,zIndex:9999,bulletHit:!1,init:function(b,c,d){
this.parent(b,c,d);
this.addAnim("idle",1,[0]);
this.bulletHeight=this.bulletWidth=1;
this.timer=new ig.Timer;
if(b=ig.game.getEntitiesByType(EntityPointer)[0])this.targetX=b.pos.x,this.targetY=b.pos.y
},update:function(){
this.pos.x=this.lerp(this.pos.x,this.targetX,
0.5);
this.pos.y=this.lerp(this.pos.y,this.targetY,0.5);
!1==this.bulletHit&&(this.bulletWidth-=0.015,this.bulletHeight-=0.015);
this.setScale(this.bulletWidth,this.bulletHeight);
0.5<=this.timer.delta()&&(ig.soundHandler.sfxPlayer.play("smash"),this.bulletHit=!0);
this.parent()
},lerp:function(b,c,d){
return(1-d)*b+d*c
},draw:function(){
this.parent()
}
})
});
ig.baked=!0;

ig.module("game.entities.chest").requires("impact.entity","plugins.box2d.entity").defines(function(){
EntityChest=ig.Box2DEntity.extend({
animSheet:new ig.AnimationSheet("media/graphics/game/chest.png",23,21),size:{
x:21,y:20
},dynamicType:0,box2dType:0,density:0.8,name:"chest",init:function(b,c,d){
this.parent(b,c,d);
this.addAnim("idle",1,[0])
},beginContact:function(b){
if(b&&!0!=this.broken){
this.broken=!0;
for(b=0;
5>b;
b++)ig.game.spawnEntity(EntityCoin,this.pos.x,this.pos.y);
if(b=ig.game.getEntitiesByType("EntityWorld")[0])b.chestDestroyed--,
ig.soundHandler.sfxPlayer.play("coin");
this.kill()
}
}
})
});
ig.baked=!0;

ig.module("game.entities.coin").requires("impact.entity").defines(function(){
EntityCoin=ig.Entity.extend({
animSheet:new ig.AnimationSheet("media/graphics/game/coin.png",8,8),zIndex:9999,vel:{
x:100,y:100
},init:function(b,c,d){
this.parent(b,c,d);
this.addAnim("idle",1,[0]);
this.vel.x*=2*Math.random()-1;
this.timer=new ig.Timer(0.1)
},update:function(){
this.pos.y-=5;
0<=this.timer.delta()&&(this.currentAnim.alpha-=0.1,0>=this.currentAnim.alpha&&this.kill());
this.parent()
}
})
});
ig.baked=!0;

ig.module("game.entities.ori-shape").requires("plugins.box2d.entity").defines(function(){
EntityOriShape=ig.Box2DEntity.extend({
gravityFactor:1,type:ig.Entity.TYPE.B,checkAgainst:ig.Entity.TYPE.B,zIndex:1E3,sc:2,size:{
x:20,y:20
},gamePaused:!1,scX:1,scY:1,box2dType:2,dynamicType:0,density:0.8,friction:0,restitution:0,mass:0.8,INERTIA:0,ANGULAR_DAMPING:0.715,angle:null,im:null,name:"wall",broken:!1,jointSet:!1,sleepVel:0.14,vertices:null,alp:1,firstShape:!0,slicePoints:[],splitPoints:[],sleepAtStart:!1,
ctxIndex:0,canvasPerEntity:!0,sleep:!0,destroyed:!1,destructable:!0,imageObj:{
1:{
image:new ig.Image("media/graphics/game/icerect75.png"),vertices:[{
x:-3,y:-1
},{
x:3,y:-1
},{
x:3,y:1
},{
x:-3,y:1
}]
},2:{
image:new ig.Image("media/graphics/game/icerect100.png"),vertices:[{
x:-4,y:-1
},{
x:4,y:-1
},{
x:4,y:1
},{
x:-4,y:1
}]
},3:{
image:new ig.Image("media/graphics/game/icerect125.png"),vertices:[{
x:-5,y:-1
},{
x:5,y:-1
},{
x:5,y:1
},{
x:-5,y:1
}]
},4:{
image:new ig.Image("media/graphics/game/icerect150.png"),vertices:[{
x:-6,
y:-1
},{
x:6,y:-1
},{
x:6,y:1
},{
x:-6,y:1
}]
},5:{
image:new ig.Image("media/graphics/game/icerect175.png"),vertices:[{
x:-7,y:-1
},{
x:7,y:-1
},{
x:7,y:1
},{
x:-7,y:1
}]
},6:{
image:new ig.Image("media/graphics/game/metalrect75.png"),vertices:[{
x:-3,y:-1
},{
x:3,y:-1
},{
x:3,y:1
},{
x:-3,y:1
}]
},7:{
image:new ig.Image("media/graphics/game/metalrect100.png"),vertices:[{
x:-4,y:-1
},{
x:4,y:-1
},{
x:4,y:1
},{
x:-4,y:1
}]
},8:{
image:new ig.Image("media/graphics/game/metalrect125.png"),vertices:[{
x:-5,y:-1
},{
x:5,y:-1
},{
x:5,y:1
},{
x:-5,
y:1
}]
},9:{
image:new ig.Image("media/graphics/game/metalrect150.png"),vertices:[{
x:-6,y:-1
},{
x:6,y:-1
},{
x:6,y:1
},{
x:-6,y:1
}]
},10:{
image:new ig.Image("media/graphics/game/metalrect175.png"),vertices:[{
x:-7,y:-1
},{
x:7,y:-1
},{
x:7,y:1
},{
x:-7,y:1
}]
},11:{
image:new ig.Image("media/graphics/game/stonerect75.png"),vertices:[{
x:-3,y:-1
},{
x:3,y:-1
},{
x:3,y:1
},{
x:-3,y:1
}]
},12:{
image:new ig.Image("media/graphics/game/stonerect100.png"),vertices:[{
x:-4,y:-1
},{
x:4,y:-1
},{
x:4,y:1
},{
x:-4,y:1
}]
},13:{
image:new ig.Image("media/graphics/game/stonerect125.png"),
vertices:[{
x:-5,y:-1
},{
x:5,y:-1
},{
x:5,y:1
},{
x:-5,y:1
}]
},14:{
image:new ig.Image("media/graphics/game/stonerect150.png"),vertices:[{
x:-6,y:-1
},{
x:6,y:-1
},{
x:6,y:1
},{
x:-6,y:1
}]
},15:{
image:new ig.Image("media/graphics/game/stonerect175.png"),vertices:[{
x:-7,y:-1
},{
x:7,y:-1
},{
x:7,y:1
},{
x:-7,y:1
}]
},16:{
image:new ig.Image("media/graphics/game/woodrect75.png"),vertices:[{
x:-3,y:-1
},{
x:3,y:-1
},{
x:3,y:1
},{
x:-3,y:1
}]
},17:{
image:new ig.Image("media/graphics/game/woodrect100.png"),vertices:[{
x:-4,y:-1
},{
x:4,y:-1
},
{
x:4,y:1
},{
x:-4,y:1
}]
},18:{
image:new ig.Image("media/graphics/game/woodrect125.png"),vertices:[{
x:-5,y:-1
},{
x:5,y:-1
},{
x:5,y:1
},{
x:-5,y:1
}]
},19:{
image:new ig.Image("media/graphics/game/woodrect150.png"),vertices:[{
x:-6,y:-1
},{
x:6,y:-1
},{
x:6,y:1
},{
x:-6,y:1
}]
},20:{
image:new ig.Image("media/graphics/game/iceblock.png"),vertices:[{
x:-3,y:-3
},{
x:2,y:-3
},{
x:2,y:2
},{
x:-3,y:2
}]
},21:{
image:new ig.Image("media/graphics/game/icelong.png"),vertices:[{
x:-10,y:-1
},{
x:9,y:-1
},{
x:9,y:0
},{
x:-10,y:0
}]
},22:{
image:new ig.Image("media/graphics/game/icelong2.png"),
vertices:[{
x:-15,y:-1.3
},{
x:15,y:-1.3
},{
x:15,y:1
},{
x:-15,y:1
}]
},23:{
image:new ig.Image("media/graphics/game/metalblock.png"),vertices:[{
x:-3,y:-3
},{
x:2,y:-3
},{
x:2,y:2
},{
x:-3,y:2
}]
},24:{
image:new ig.Image("media/graphics/game/stoneblock.png"),vertices:[{
x:-3,y:-3
},{
x:2,y:-3
},{
x:2,y:2
},{
x:-3,y:2
}]
},25:{
image:new ig.Image("media/graphics/game/woodblock.png"),vertices:[{
x:-3,y:-3
},{
x:2,y:-3
},{
x:2,y:2
},{
x:-3,y:2
}]
},26:{
image:new ig.Image("media/graphics/game/icetri.png"),vertices:[{
x:-0.2,y:-2
},{
x:4,y:2
},
{
x:-4.3,y:2
}]
},27:{
image:new ig.Image("media/graphics/game/woodtri.png"),vertices:[{
x:-0.2,y:-2
},{
x:4,y:2
},{
x:-4.3,y:2
}]
},28:{
image:new ig.Image("media/graphics/game/stonetri.png"),vertices:[{
x:-0.2,y:-2
},{
x:4,y:2
},{
x:-4.3,y:2
}]
},29:{
image:new ig.Image("media/graphics/game/metaltri.png"),vertices:[{
x:-0.2,y:-2
},{
x:4,y:2
},{
x:-4.3,y:2
}]
}
},init:function(b,c,d){
this.parent(b,c,d);
if(!ig.global.wm){
this.main=ig.game.getEntitiesByType(EntityGameControl)[0];
this.srcMaxX=Math.floor(1E3/(this.im.width+2));

this.srcMaxY=Math.floor(1E3/(this.im.height+2));
b=!1;
if(!1==this.canvasPerEntity)for(c=0;
c<ig.game.ctxVault.length;
c++)ig.game.ctxVault[c].name==this.name&&(this.ctxIndex=c,b=!0);
!1==b&&(0<ig.game.freeCtxVault.length?this.reuseCanvas():this.createCanvas());
this.size.x=this.im.width;
this.size.y=this.im.height;
this.pointer=ig.game.getEntitiesByType(EntityPointer)[0];
this.initialAngle=this.angle
}
},reuseCanvas:function(){
this.ctxIndex=ig.game.freeCtxVault[ig.game.freeCtxVault.length-1];
ig.game.freeCtxVault.pop();

var b=ig.game.ctxVault[this.ctxIndex];
b.name=this.name;
b.slot=[];
for(var c=0;
c<this.srcMaxX*this.srcMaxY;
c++)b.slot[c]="empty"
},createCanvas:function(){
var b=document.createElement("canvas"),c=b.getContext("2d"),d=[];
b.width=1E3;
b.height=1E3;
for(var e=0;
e<this.srcMaxX*this.srcMaxY;
e++)d[e]="empty";
ig.game.ctxVault.push({
ele:b,ctx:c,slot:d,name:this.name
});
this.ctxIndex=ig.game.ctxVault.length-1
},beginContact:function(b){
b&&!0!=this.broken&&"explosion"==b.name&&(this.broken=!0)
},tweenF:function(){

},
update:function(){
if(!ig.global.wm){
this.parent();
0<this.slicePoints.length&&(this.slicePoints.length=0);
10<this.body.GetLinearVelocity().Length()&&(this.destroyed=!0);
0.5<=Math.abs(this.angle-this.initialAngle)&&(this.destroyed=!0);
if(this.body.GetLinearVelocity().Length()<this.sleepVel){
var b=ig.game.getEntitiesByType("EntityWorld")[0];
b&&!1==b.init&&(this.body.SetAwake(!1),this.sleep=!0)
}else this.sleep=!1;
this.checkIfOutOfBounds()
}
},checkIfOutOfBounds:function(){
(-200>this.pos.x||this.pos.x>ig.system.width+
200)&&50<this.body.GetLinearVelocity().y&&this.body.SetAwake(!1)
},ready:function(){
this.parent();
this.pointer=ig.game.getEntitiesByType(EntityPointer)[0]
},draw:function(){
this.parent();
if(!ig.global.wm){
var b=this.body.GetPosition(),c=ig.system.context,d=this.im.width,e=this.im.height;
c.save();
c.translate(b.x/Box2D.SCALE,b.y/Box2D.SCALE);
c.rotate(this.angle);
c.globalAlpha=this.alp;
c.drawImage(this.im.data,0.5*-d,0.5*-e);
c.restore()
}
}
})
});
ig.baked=!0;

ig.module("game.entities.spike").requires("impact.entity","plugins.box2d.entity").defines(function(){
EntitySpike=ig.Box2DEntity.extend({
animSheet:new ig.AnimationSheet("media/graphics/game/spike.png",11,21),gravityFactor:1,name:"spike",dynamicType:0,box2dType:2,friction:0,density:0.8,vertices:[{
x:-1,y:-1
},{
x:0.5,y:-1
},{
x:0.5,y:1.3
},{
x:-1,y:1.3
}],init:function(b,c,d){
this.parent(b,c,d);
this.addAnim("idle",1,[0])
},beginContact:function(){

},update:function(){
this.parent()
}
})
});
ig.baked=!0;

ig.module("game.entities.hostage").requires("impact.entity","plugins.box2d.entity").defines(function(){
EntityHostage=ig.Box2DEntity.extend({
gravityFactor:1,name:"hostage",dynamicType:0,box2dType:2,friction:0,hostageKill:!1,density:0.8,restitution:0,sleepVel:0.14,moving:!1,soundFx:"",init:function(b,c,d){
this.parent(b,c,d);
this.addAnim("idle",1,[0]);
this.timer=new ig.Timer(2);
this.startPosY=this.pos.y
},beginContact:function(b){
if(b&&!0!=this.broken&&("wall"==b.name||"ceil"==b.name||"hostage"==b.name||
"block2"==b.name))this.hostageKill=this.broken=!0
},update:function(){
!0==this.hostageKill&&this.killHostage();
!1==this.hostageKill&&this.killDrop();
this.body.GetLinearVelocity().Length()<this.sleepVel&&this.body.SetAwake(!1);
this.parent()
},killHostage:function(){
if(0<=this.timer.delta()&&(this.currentAnim.alpha-=0.1,0>=this.currentAnim.alpha)){
ig.soundHandler.sfxPlayer.play(this.soundFx);
var b=ig.game.getEntitiesByType("EntityWorld")[0];
b&&!1==b.gameOver&&ig.game.spawnEntity(EntityFailUI,240,150);

this.kill()
}
},killDrop:function(){
15<this.pos.y-this.startPosY&&(this.moving=!0);
!0==this.moving&&Math.round(this.currentPosY)==Math.round(this.pos.y)&&(this.hostageKill=!0);
0!=Math.round(this.angle)&&Math.round(this.currentPosY)==Math.round(this.pos.y)&&(this.hostageKill=!0);
this.currentPosY=this.pos.y
}
});
EntityHostageOne=EntityHostage.extend({
animSheet:new ig.AnimationSheet("media/graphics/game/hostage1.png",19,54),vertices:[{
x:-1,y:1
},{
x:1.3,y:1
},{
x:1.3,y:4.5
},{
x:-1,y:4.5
}],soundFx:"hurt",init:function(b,
c,d){
this.parent(b,c,d);
this.addAnim("idle",1,[0]);
this.timer=new ig.Timer(2)
}
});
EntityHostageTwo=EntityHostage.extend({
animSheet:new ig.AnimationSheet("media/graphics/game/hostage2.png",19,54),vertices:[{
x:-1,y:1
},{
x:1.3,y:1
},{
x:1.3,y:4.5
},{
x:-1,y:4.5
}],soundFx:"hurtf",init:function(b,c,d){
this.parent(b,c,d);
this.addAnim("idle",1,[0]);
this.timer=new ig.Timer(2)
}
});
EntityHostageThree=EntityHostage.extend({
animSheet:new ig.AnimationSheet("media/graphics/game/hostage3.png",19,54),vertices:[{
x:-1,y:1
},
{
x:1.3,y:1
},{
x:1.3,y:4.5
},{
x:-1,y:4.5
}],soundFx:"hurt",init:function(b,c,d){
this.parent(b,c,d);
this.addAnim("idle",1,[0]);
this.timer=new ig.Timer(2)
}
});
EntityFailUI=ig.Entity.extend({
animSheet:new ig.AnimationSheet("media/graphics/game/fail.png",171,90),zIndex:9999,gravityFactor:0,siegeFail:!0,closeRect:{
x:389,y:156,w:15,h:15
},init:function(b,c,d){
this.parent(b,c,d);
this.addAnim("idle",1,[0]);
if(b=ig.game.getEntitiesByType("EntityWorld")[0])b.gameOver=!0;
this.pointer=ig.game.getEntitiesByType(EntityPointer)[0]
},
draw:function(){
this.parent();
this.context=ig.system.context;
this.context.textAlign="center";
this.context.fillStyle="#ffffff";
this.context.font="15px Vincentio";
this.context.fillText(_STRINGS.CastleSiege.Failed,325,200)
},aabbCheck:function(b,c){
return b.x+b.w>c.x&&b.x<c.x+c.w&&b.y+b.h>c.y&&b.y<c.y+c.h?!0:!1
},update:function(){
this.checkMainClicks();
this.parent()
},checkMainClicks:function(){
if(ig.input.released("click")){
this.pointer.refreshPos();
var b={

};
b.x=this.pointer.pos.x;
b.y=this.pointer.pos.y;

b.w=this.pointer.size.x;
b.h=this.pointer.size.y;
if(this.aabbCheck(b,this.closeRect)&&(b=ig.game.getEntitiesByType("EntityWorld")[0]))ig.game.director.loadLevel(2),ig.game.spawnEntity(EntityWorld,0,0,{
level:b.level
})
}
}
})
});
ig.baked=!0;

ig.module("game.entities.explosive").requires("impact.entity","plugins.box2d.entity").defines(function(){
EntityExplosive=ig.Box2DEntity.extend({
animSheet:new ig.AnimationSheet("media/graphics/game/explosive.png",19,19),gravityFactor:1,name:"explosive",dynamicType:0,box2dType:2,vertices:[{
x:-1,y:-1
},{
x:1,y:-1
},{
x:1,y:1
},{
x:-1,y:1
}],friction:0,density:0.5,sleepVel:0.14,init:function(b,c,d){
this.addAnim("idle",1,[0]);
this.parent(b,c,d);
this.blastRadius=500;
this.center={
x:this.pos.x,y:this.pos.y
}
},getBodyCB:function(b){
b=
b.GetBody();
null!=b.entity&&"explosive"!=b.entity.name&&"wall"!=b.entity.name&&this.applyBlastImpulse(b,this.center,b.GetWorldCenter(),5);
return!0
},applyBlastImpulse:function(b,c,d,e){
c=new Box2D.Common.Math.b2Vec2(d.x-c.x,d.y-c.y);
var f=this.normalize(c);
0!=f&&(f=1/f,e=1E4*e*f*f,b.entity.pos.x>this.center.x&&(c.x=-c.x),b.ApplyImpulse(new Box2D.Common.Math.b2Vec2(e*c.x,e*c.y),d))
},normalize:function(b){
return Math.sqrt(b.x*b.x+b.y+b.y)
},beginContact:function(b){
if(b&&!0!=this.broken&&("wall"==b.name||
"enemy"==b.name||"hostage"==b.name))this.broken=!0,b=new Box2D.Collision.b2AABB,b.lowerBound.Set(this.pos.x-this.blastRadius,this.pos.y-this.blastRadius),b.upperBound.Set(this.pos.x+this.blastRadius,this.pos.y+this.blastRadius),ig.world.QueryAABB(this.getBodyCB.bind(this),b),this.kill()
},update:function(){
ig.input.pressed("click");
this.body.GetLinearVelocity().Length()<this.sleepVel&&this.body.SetAwake(!1);
this.parent()
}
})
});
ig.baked=!0;

ig.module("game.entities.border").requires("impact.entity","plugins.box2d.entity").defines(function(){
EntityBorder=ig.Box2DEntity.extend({
gravityFactor:0,size:{
x:300,y:100
},dynamicType:2,init:function(b,c,d){
this.parent(b,c,d)
}
})
});
ig.baked=!0;

ig.module("game.entities.victory").requires("impact.entity").defines(function(){
EntityVictory=ig.Entity.extend({
animSheet:new ig.AnimationSheet("media/graphics/game/victory.png",286,296),size:{
x:300,y:305
},zIndex:9999,gravityFactor:0,homeRect:{
x:205,y:340,w:80,h:30
},retryRect:{
x:295,y:340,w:80,h:30
},nextRect:{
x:385,y:340,w:80,h:30
},init:function(b,c,d){
this.parent(b,c,d);
this.addAnim("idle",1,[0]);
this.buttonActive=!1;
this.world=ig.game.getEntitiesByType("EntityWorld")[0];
1==this.world.level||2==
this.world.level||3==this.world.level||5==this.world.level||9==this.world.level||10==this.world.level||11==this.world.level?this.checkProgressChest():this.checkProgress();
this.world&&(this.casualties=this.world.enemyKilled);
this.pointer=ig.game.getEntitiesByType(EntityPointer)[0];
this.world&&(this.percentageDestroyed=this.world.percentageDestroyed.round());
this.world&&(this.shotsTaken=this.world.shotsTaken);
ig.soundHandler.sfxPlayer.play("win");
this.tween({
pos:{
x:185,y:80
}
},0.2,{
onComplete:function(){
20>
this.world.level?(ig.game.spawnEntity(EntityEndButton,195,340,{
buttonId:0
}),ig.game.spawnEntity(EntityEndButton,287.5,340,{
buttonId:1
}),ig.game.spawnEntity(EntityEndButton,380,340,{
buttonId:2
}),this.homeRect.x=195,this.retryRect.x=287.5,this.nextRect.x=380):(ig.game.spawnEntity(EntityEndButton,237,340,{
buttonId:0
}),ig.game.spawnEntity(EntityEndButton,337,340,{
buttonId:1
}),this.homeRect.x=237,this.retryRect.x=337);
this.buttonActive=!0
}.bind(this),easing:ig.Tween.Easing.Circular.EaseInOut
}).start();

20>this.world.level&&0==ig.game.unlockedLevel[this.world.level]&&(ig.game.unlockedLevel[this.world.level]=1,ig.game.saveUnlockedLevel());
this.timer=new ig.Timer(1);
this.timerTwo=new ig.Timer(1.3);
this.timerThree=new ig.Timer(1.6);
this.crownSpawnComplete=!1
},crownSpawner:function(){
!0!=this.crownSpawnComplete&&(3==this.stars?(null!=this.timer&&0<=this.timer.delta()&&(ig.game.spawnEntity(EntityBigCrown,230,190,{
name:"crown1"
}),ig.soundHandler.sfxPlayer.play("crown1"),this.timer=null),null!=this.timerTwo&&
0<=this.timerTwo.delta()&&(ig.game.spawnEntity(EntityBigCrown,300,170,{
name:"crown2"
}),ig.soundHandler.sfxPlayer.play("crown2"),this.timerTwo=null),null!=this.timerThree&&0<=this.timerThree.delta()&&(ig.game.spawnEntity(EntityBigCrown,370,190,{
name:"crown3"
}),ig.soundHandler.sfxPlayer.play("crown3"),this.crownSpawnComplete=!0)):2==this.stars?(null!=this.timer&&0<=this.timer.delta()&&(ig.game.spawnEntity(EntityBigCrown,230,190,{
name:"crown1"
}),ig.soundHandler.sfxPlayer.play("crown1"),this.timer=null),
0<=this.timerTwo.delta()&&(ig.game.spawnEntity(EntityBigCrown,300,170,{
name:"crown2"
}),ig.soundHandler.sfxPlayer.play("crown2"),this.crownSpawnComplete=!0)):1==this.stars&&0<=this.timer.delta()&&(ig.game.spawnEntity(EntityBigCrown,230,190,{
name:"crown1"
}),ig.soundHandler.sfxPlayer.play("crown1"),this.crownSpawnComplete=!0))
},draw:function(){
this.parent();
this.context=ig.system.context;
this.context.textAlign="center";
this.context.fillStyle="#ffffff";
this.casualtiesTextPosX=this.pos.x-185+320;
this.casualtiesNumberTextPosX=
this.pos.x-185+370;
this.destructionTextPosX=this.pos.x-185+320;
this.percentageTextPosX=this.pos.x-185+370;
this.homeTextPosX=this.pos.x-185+245;
this.retryTextPosX=this.pos.x-185+335;
this.context.fillText(_STRINGS.CastleSiege.Casualties,this.casualtiesTextPosX,265);
this.context.fillText(this.casualties,this.casualtiesNumberTextPosX,263);
this.context.fillText(_STRINGS.CastleSiege.Shots,this.destructionTextPosX,300);
this.context.fillText(this.shotsTaken,this.percentageTextPosX,299)
},aabbCheck:function(b,
c){
return b.x+b.w>c.x&&b.x<c.x+c.w&&b.y+b.h>c.y&&b.y<c.y+c.h?!0:!1
},checkMainClicks:function(){
if(ig.input.released("click")){
this.pointer.refreshPos();
var b={

};
b.x=this.pointer.pos.x;
b.y=this.pointer.pos.y;
b.w=this.pointer.size.x;
b.h=this.pointer.size.y;
this.aabbCheck(b,this.homeRect)&&(ig.soundHandler.sfxPlayer.play("button"),ig.game.director.loadLevel(1));
if(this.aabbCheck(b,this.retryRect)){
ig.soundHandler.sfxPlayer.play("button");
var c=ig.game.getEntitiesByType("EntityWorld")[0];
c&&(ig.game.director.loadLevel(2),
ig.game.spawnEntity(EntityWorld,0,0,{
level:c.level
}))
}if(this.aabbCheck(b,this.nextRect)&&(c=ig.game.getEntitiesByType("EntityWorld")[0])&&20>c.level)ig.soundHandler.sfxPlayer.play("button"),ig.game.director.loadLevel(2),ig.game.spawnEntity(EntityWorld,0,0,{
level:c.level+1
})
}
},update:function(){
this.crownSpawner();
!0==this.buttonActive&&this.checkMainClicks();
this.parent()
},checkProgressChest:function(){
var b=ig.game.getEntitiesByType("EntityWorld")[0];
b.shotsTaken==b.minimumShot?this.stars=0==b.chestDestroyed?
3:2:b.shotsTaken>b.minimumShot&&(this.stars=0==b.chestDestroyed?2:1);
ig.game.getUnlockedLevel();
this.stars>ig.game.unlockedLevel[b.level-1]-1&&(ig.game.unlockedLevel[b.level-1]=this.stars+1,ig.game.saveUnlockedLevel())
},checkProgress:function(){
var b=ig.game.getEntitiesByType("EntityWorld")[0];
b.shotsTaken<=b.minimumShot?this.stars=3:b.shotsTaken==b.minimumShot+1?this.stars=2:b.shotsTaken==b.minimumShot+2&&(this.stars=1);
ig.game.getUnlockedLevel();
this.stars>ig.game.unlockedLevel[b.level-1]-1&&(ig.game.unlockedLevel[b.level-
1]=this.stars+1,ig.game.saveUnlockedLevel())
}
});
EntityBigCrown=ig.Entity.extend({
animSheet:new ig.AnimationSheet("media/graphics/game/bigcrown.png",50,43),zIndex:99999,gravityFactor:0,name:null,init:function(b,c,d){
this.parent(b,c,d);
this.addAnim("idle",1,[0]);
this.setScale(0.5,0.5);
this.crownOffset="crown2"==this.name?3:1
},update:function(){
this.scale.x=this.lerp(this.scale.x,1,0.5);
this.scale.y=this.lerp(this.scale.y,1,0.5);
this.setScale(this.scale.x,this.scale.y);
this.parent()
},lerp:function(b,
c,d){
return(1-d)*b+d*c
},setScale:function(b,c){
var d=this.size.x,e=this.size.y;
this.scale.x=b||this.scale.x;
this.scale.y=c||this.scale.y;
this._scale.x=this.scale.x/ig.system.scale;
this._scale.y=this.scale.y/ig.system.scale;
this.offset.x=0.5*-this.size.x+0.5*this._scale.x*this.size.x-this.crownOffset;
this.offset.y=0.5*-this.size.y+0.5*this._scale.y*this.size.y-this.crownOffset;
this.size.x=this._size.x*this._scale.x;
this.size.y=this._size.y*this._scale.y;
this.pos.x+=(d-this.size.x)/2;
this.pos.y+=(e-
this.size.y)/2
}
})
});
ig.baked=!0;

ig.module("game.entities.game-over").requires("impact.entity").defines(function(){
EntityGameOver=ig.Entity.extend({
animSheet:new ig.AnimationSheet("media/graphics/game/gameover.png",286,296),size:{
x:300,y:305
},zIndex:9999,gravityFactor:0,casualties:null,destruction:null,homeRect:{
x:205,y:340,w:80,h:30
},retryRect:{
x:295,y:340,w:80,h:30
},nextRect:{
x:385,y:340,w:80,h:30
},init:function(b,c,d){
this.parent(b,c,d);
this.addAnim("idle",1,[0]);
this.buttonActive=!1;
var e=ig.game.getEntitiesByType("EntityWorld")[0];
e&&
(this.casualties=e.enemyKilled);
this.pointer=ig.game.getEntitiesByType(EntityPointer)[0];
if(e=ig.game.getEntitiesByType(EntityWorld)[0])this.percentageDestroyed=e.percentageDestroyed.round();
e&&(this.shotsTaken=e.shotsTaken);
ig.soundHandler.sfxPlayer.play("whoosh");
this.tween({
pos:{
x:185,y:80
}
},0.2,{
onComplete:function(){
20>e.level&&0!=ig.game.unlockedLevel[e.level]?(ig.game.spawnEntity(EntityEndButton,195,340,{
buttonId:0
}),ig.game.spawnEntity(EntityEndButton,287.5,340,{
buttonId:1
}),ig.game.spawnEntity(EntityEndButton,
380,340,{
buttonId:2
}),this.homeRect.x=195,this.retryRect.x=287.5,this.nextRect.x=380):(ig.game.spawnEntity(EntityEndButton,237,340,{
buttonId:0
}),ig.game.spawnEntity(EntityEndButton,337,340,{
buttonId:1
}),this.homeRect.x=237,this.retryRect.x=337);
this.buttonActive=!0
}.bind(this),easing:ig.Tween.Easing.Circular.EaseInOut
}).start()
},draw:function(){
this.parent();
this.context=ig.system.context;
this.context.textAlign="center";
this.context.fillStyle="#ffffff";
this.casualtiesTextPosX=this.pos.x-185+320;
this.casualtiesNumberTextPosX=
this.pos.x-185+370;
this.destructionTextPosX=this.pos.x-185+320;
this.percentageTextPosX=this.pos.x-185+370;
this.homeTextPosX=this.pos.x-185+245;
this.retryTextPosX=this.pos.x-185+335;
this.nextTextPosX=this.pos.x-185+423;
this.context.fillText(_STRINGS.CastleSiege.Casualties,this.casualtiesTextPosX,265);
this.context.fillText(this.casualties,this.casualtiesNumberTextPosX,263);
this.context.fillText(_STRINGS.CastleSiege.Shots,this.destructionTextPosX,300);
this.context.fillText(this.shotsTaken,this.percentageTextPosX,
299)
},aabbCheck:function(b,c){
return b.x+b.w>c.x&&b.x<c.x+c.w&&b.y+b.h>c.y&&b.y<c.y+c.h?!0:!1
},checkMainClicks:function(){
if(ig.input.released("click")){
this.pointer.refreshPos();
var b={

};
b.x=this.pointer.pos.x;
b.y=this.pointer.pos.y;
b.w=this.pointer.size.x;
b.h=this.pointer.size.y;
this.aabbCheck(b,this.homeRect)&&(ig.soundHandler.sfxPlayer.play("button"),ig.game.director.loadLevel(1));
if(this.aabbCheck(b,this.retryRect)){
ig.soundHandler.sfxPlayer.play("button");
var c=ig.game.getEntitiesByType("EntityWorld")[0];

c&&(ig.game.director.loadLevel(2),ig.game.spawnEntity(EntityWorld,0,0,{
level:c.level
}))
}this.aabbCheck(b,this.nextRect)&&(c=ig.game.getEntitiesByType("EntityWorld")[0],ig.game.getUnlockedLevel(),0!=ig.game.unlockedLevel[c.level]&&20>c.level&&(ig.soundHandler.sfxPlayer.play("button"),ig.game.director.loadLevel(2),ig.game.spawnEntity(EntityWorld,0,0,{
level:c.level+1
})))
}
},update:function(){
!0==this.buttonActive&&this.checkMainClicks();
this.parent()
}
})
});
ig.baked=!0;

ig.module("game.entities.end-button").requires("impact.entity").defines(function(){
EntityEndButton=ig.Entity.extend({
animSheet:new ig.AnimationSheet("media/graphics/game/button2.png",84,28),zIndex:99999,gravityFactor:0,buttonId:null,init:function(b,c,d){
this.parent(b,c,d);
this.addAnim("idle",1,[0])
},draw:function(){
this.parent();
this.retryTextPosX=this.pos.x-382+423;
this.nextTextPosX=this.pos.x-382+423;
this.homeTextPosX=this.pos.x-382+423;
this.context=ig.system.context;
this.context.textAlign="center";

this.context.fillStyle="#ffffff";
0==this.buttonId&&this.context.fillText(_STRINGS.CastleSiege.Home,this.homeTextPosX,358);
1==this.buttonId&&this.context.fillText(_STRINGS.CastleSiege.Retry,this.retryTextPosX,358);
2==this.buttonId&&this.context.fillText(_STRINGS.CastleSiege.Next,this.nextTextPosX,358)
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
this.mutetest?
(console.log("unmute"),ig.soundHandler.unmuteAll(!0),this.mutetest=!1):(console.log("mute"),ig.soundHandler.muteAll(!0),this.mutetest=!0)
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

ig.module("game.entities.pieces").requires("plugins.box2d.entity").defines(function(){
EntityPieces=ig.Box2DEntity.extend({
gravityFactor:0,type:ig.Entity.TYPE.B,checkAgainst:ig.Entity.TYPE.B,zIndex:1E3,sc:2,size:{
x:0,y:0
},gamePaused:!1,scX:1,scY:1,box2dType:2,dynamicType:0,density:1,friction:0,restitution:0,mass:1,INERTIA:0,ANGULAR_DAMPING:0.715,im:null,name:"box",broken:!1,jointSet:!1,sleepVel:0.14,vertices:[],name:null,slicePoints:[],splitPoints:[],sleepAtStart:!1,imSrc:{
x:0,y:0,w:0,h:0
},init:function(b,
c,d){
this.parent(b,c,d);
ig.global.wm||(this.slot=ig.game.ctxVault[this.ctxIndex].slot,this.hidCtx=ig.game.ctxVault[this.ctxIndex].ctx,this.hidEle=ig.game.ctxVault[this.ctxIndex].ele,this.body.SetPosition(d.position),this.setImageSource(),this.sliceImage())
},setImageSource:function(){
this.srcIndex=this.slot.indexOf("empty");
this.slot[this.srcIndex]="taken";
this.imSrc.w=this.im.width+2;
this.imSrc.h=this.im.height+2;
this.imSrc.x=this.imSrc.w*(this.srcIndex%this.srcMaxX);
this.imSrc.y=this.imSrc.h*Math.floor(this.srcIndex/
this.srcMaxX)
},sliceImage:function(){
var b=this.hidCtx;
b.save();
var c=this.imSrc.x+0.5*this.imSrc.w,d=this.imSrc.y+0.5*this.imSrc.h;
b.beginPath();
b.moveTo(c+this.vertices[0].x/Box2D.SCALE,d+this.vertices[0].y/Box2D.SCALE);
for(var e=1;
e<this.vertices.length;
e++)b.lineTo(c+this.vertices[e].x/Box2D.SCALE,d+this.vertices[e].y/Box2D.SCALE);
b.clip();
b.drawImage(this.im.data,this.imSrc.x,this.imSrc.y);
b.restore()
},beginContact:function(b){
b&&!0!=this.broken&&"explosion"==b.name&&(this.broken=!0)
},tweenF:function(){

},
update:function(){
ig.global.wm||(this.parent(),0<this.slicePoints.length&&(this.slicePoints.length=0),0<this.splitPoints.length&&(this.splitPoints.length=0),this.checkIfGameOver())
},checkIfGameOver:function(){
var b=ig.game.getEntitiesByType("EntityWorld")[0];
b&&!0==b.gameOver&&this.body.SetAwake(!1)
},clearCanvas:function(){
this.hidCtx.clearRect(this.imSrc.x,this.imSrc.y,this.imSrc.w,this.imSrc.h);
this.slot[this.srcIndex]="empty"
},kill:function(){
"empty"!=this.slot[this.srcIndex]&&this.clearCanvas();

this.parent()
},ready:function(){
this.pointer=ig.game.getEntitiesByType(EntityPointer)[0]
},draw:function(){
this.parent();
if(!ig.global.wm){
var b=this.body.GetPosition(),c=ig.system.context,d=this.hidEle,e=this.imSrc.w,f=this.imSrc.h;
c.save();
c.translate(b.x/Box2D.SCALE,b.y/Box2D.SCALE);
c.rotate(this.angle);
c.globalAlpha=this.alp;
c.drawImage(d,this.imSrc.x,this.imSrc.y,e,f,0.5*-e,0.5*-f,e,f);
c.restore()
}
}
})
});
ig.baked=!0;

ig.module("game.entities.game-control").requires("impact.entity","game.entities.pieces").defines(function(){
EntityGameControl=ig.Entity.extend({
size:{
x:32,y:32
},zIndex:1,clicking:!1,startPos:{
x:0,y:0,viewX:0,viewY:0
},endPos:{
x:0,y:0,viewX:0,viewY:0
},splitTarget:null,name:"game",init:function(b,c,d){
this.parent(b,c,d);
ig.global.wm||(this.clearHiddenCanvas(),this.size.x=ig.system.width,this.size.y=ig.system.height,this.pointer=ig.game.spawnEntity(EntityPointer,800,800,{
main:this
}))
},clearHiddenCanvas:function(){
for(var b=
0;
b<ig.game.ctxVault.length;
b++)-1==ig.game.freeCtxVault.indexOf(b)&&(ig.game.freeCtxVault.push(b),ig.game.ctxVault[b].ctx.clearRect(0,0,1E3,1E3))
},splitSpot:function(b){
var c=b.GetBody();
if(c.entity&&(b=c.entity,!("enemy"==b.name||"spike"==b.name||"hostage"==b.name||"explosive"==b.name||"chest"==b.name||"block1"==b.name||"block2"==b.name))){
b.destroyed=!0;
var d={
x:this.startPos.x,y:this.startPos.y
};
b.startPos=b.body.GetLocalPoint(this.startPos);
this.splitTarget=c.entity;
0<b.splitPoints.length&&(b.splitPoints.length=
0);
b.splitSides=3;
for(var e=0,c=0;
c<ig.game.ctxVault[b.ctxIndex].slot.length&&!("empty"==ig.game.ctxVault[b.ctxIndex].slot[c]&&(e++,e>=b.splitSides+2));
c++);
if(e<b.splitSides+2){
d=b.pos.x;
ig.game.freeCtxVault.push(b.ctxIndex);
e=ig.game.getEntitiesByType(EntityPieces);
for(c=0;
c<e.length;
c++)e[c].ctxIndex==b.ctxIndex&&e[c].kill();
ig.game.spawnEntity(EntityOriShape,d,100,{
main:this
})
}else{
for(var e=[],f=this.randomAngle(b.splitSides);
!1==this.checkLessThan180(f);
)f=this.randomAngle(b.splitSides);
for(c=
0;
c<f.length;
c++)e.push(f[c]/180*Math.PI);
e.sort(function(b,c){
return b-c
});
b=[];
for(c=0;
c<e.length;
c++)b.push({
x:d.x+50*Math.cos(e[c]),y:d.y+50*Math.sin(e[c])
});
for(c=0;
c<e.length;
c++)ig.world.RayCast(this.startSplit.bind(this),b[c],d)
}
}
},checkLessThan180:function(b){
for(var c=0;
c<b.length;
c++)if(c==b.length-1){
if(180<360-b[c]+b[0])return!1
}else if(180<b[c+1]-b[c])return!1;
return!0
},randomAngle:function(b){
for(var c=[],d=0;
d<b;
d++)c.push(360*(d/b)+90*Math.random()%360);
c.sort(function(b,c){
return b-
c
});
return c
},startSplit:function(b,c){
var d=b.GetBody();
if(d.entity&&d.entity==this.splitTarget){
var e=d.entity;
e.splitPoints.push(d.GetLocalPoint(c));
e.splitPoints.length==e.splitSides&&this.splitPieces(e)
}
},getDegree:function(b,c){
var d=Math.atan2(c.y-b.y,c.x-b.x),d=d*(180/Math.PI);
0>d&&(d=360+d);
return d
},splitPieces:function(b){
for(var c=[],d=0;
d<b.splitPoints.length;
d++){
var e=this.getDegree(b.startPos,b.splitPoints[d]);
c.push({
x:b.splitPoints[d].x,y:b.splitPoints[d].y,angle:e
})
}c.sort(this.angleSort);

for(var f=[],d=0;
d<c.length;
d++)f[d]=[],f[d].push({
x:b.startPos.x,y:b.startPos.y
}),void 0!=c[d+1]?f[d].push({
x:c[d].x,y:c[d].y
},{
x:c[d+1].x,y:c[d+1].y
}):f[d].push({
x:c[d].x,y:c[d].y
},{
x:c[0].x,y:c[0].y
});
for(var g=[],d=0;
d<b.vertices.length;
d++)e=this.getDegree(b.startPos,b.vertices[d]),g.push({
x:b.vertices[d].x,y:b.vertices[d].y,angle:e
});
for(d=0;
d<c.length;
d++)for(e=g.length-1;
-1<e;
e--)d==c.length-1?g[e].angle>=c[d].angle?(f[d].push({
x:g[e].x,y:g[e].y
}),g.splice(e,1)):g[e].angle<=c[0].angle&&(f[d].push({
x:g[e].x,
y:g[e].y
}),g.splice(e,1)):g[e].angle>=c[d].angle&&g[e].angle<=c[d+1].angle&&(f[d].push({
x:g[e].x,y:g[e].y
}),g.splice(e,1));
c=b.body;
g=c.GetPosition();
for(d=f.length-1;
-1<d;
d--)if(f[d]=this.arrangeClockwise(f[d]),!1==this.checkConvexity(f[d])){
console.log("convex");
ig.world.QueryPoint(this.splitSpot.bind(this),{
x:this.startPos.x,y:this.startPos.y
});
return
}for(d=0;
d<f.length;
d++)ig.game.spawnEntity(EntityPieces,g.x/Box2D.SCALE,g.y/Box2D.SCALE,{
main:this,ctxIndex:b.ctxIndex,srcMaxX:b.srcMaxX,srcMaxY:b.srcMaxY,
im:b.im,vertices:f[d],angle:c.GetAngle(),name:b.name,position:g
});
b.kill()
},checkClockwise:function(b,c){
return b.x*c.y-b.y*c.x
},checkConvexity:function(b){
for(var c=0;
c<b.length;
c++){
var d=c,e=(c+1)%b.length,f=(c+2)%b.length;
if(0>this.checkClockwise({
x:b[e].x-b[d].x,y:b[e].y-b[d].y
},{
x:b[f].x-b[e].x,y:b[f].y-b[e].y
}))return!1
}return!0
},angleSort:function(b,c){
return b.angle>c.angle?1:b.angle<c.angle?-1:0
},update:function(){
this.parent();
if(!1==this.clicking)ig.input.pressed("click")&&(this.clicking=
!0);
else if(ig.input.released("click")){
this.pointer.refreshPos();
this.startPos.x=this.pointer.boxPos.x;
this.startPos.y=this.pointer.boxPos.y;
var b=ig.game.getEntitiesByType("EntityBullet")[0];
null==b&&(ig.world.QueryPoint(this.checkIfOnTarget.bind(this),{
x:this.startPos.x,y:this.startPos.y
}),this.targetX=this.startPos.x,this.targetY=this.startPos.y)
}if((b=ig.game.getEntitiesByType("EntityBullet")[0])&&!0==b.bulletHit)b.kill(),ig.world.QueryPoint(this.splitSpot.bind(this),{
x:this.targetX,y:this.targetY
})
},
checkIfOnTarget:function(b){
b=b.GetBody();
b.entity&&(b=b.entity,"enemy"==b.name||"spike"==b.name||("hostage"==b.name||"explosive"==b.name||"chest"==b.name)||(this.clicking=!1))
},arrangeClockwise:function(b){
var c=b.length,d,e=1,f=c-1,g=[],q,n;
b.sort(this.pointXsort);
g[0]=b[0];
q=b[0];
n=b[c-1];
for(i=1;
i<c-1;
i++)d=this.det(q.x,q.y,n.x,n.y,b[i].x,b[i].y),0>d?g[e++]=b[i]:g[f--]=b[i];
g[e]=b[c-1];
return g
},pointXsort:function(b,c){
return b.x>c.x?1:b.x<c.x?-1:0
},det:function(b,c,d,e,f,g){
return b*e+d*g+f*
c-c*d-e*f-g*b
},drawHiddenCanvas:function(){
ig.system.context.drawImage(ig.game.ctxVault[0].ele,0,0,1E3,1E3,0,0,500,500)
},draw:function(){
this.parent();
ig.global.wm||(ig.system.context.fillStyle="#707070")
}
})
});
ig.baked=!0;

ig.module("game.levels.game").requires("impact.image","game.entities.game-control").defines(function(){
LevelGame={
entities:[{
type:"EntityGameControl",x:264,y:168
}],layer:[{
name:"bg",width:32,height:24,linkWithCollision:!1,visible:1,tilesetName:"media/graphics/game/gamebg.png",repeat:!1,preRender:!1,distance:"1",tilesize:20,foreground:!1,data:[[1,2,3,4,5,6,7,8,9,10,11,12,13,14,15,16,17,18,19,20,21,22,23,24,25,26,27,28,29,30,31,32],[33,34,35,36,37,38,39,40,41,42,43,44,45,46,47,48,49,50,51,52,53,54,
55,56,57,58,59,60,61,62,63,64],[65,66,67,68,69,70,71,72,73,74,75,76,77,78,79,80,81,82,83,84,85,86,87,88,89,90,91,92,93,94,95,96],[97,98,99,100,101,102,103,104,105,106,107,108,109,110,111,112,113,114,115,116,117,118,119,120,121,122,123,124,125,126,127,128],[129,130,131,132,133,134,135,136,137,138,139,140,141,142,143,144,145,146,147,148,149,150,151,152,153,154,155,156,157,158,159,160],[161,162,163,164,165,166,167,168,169,170,171,172,173,174,175,176,177,178,179,180,181,182,183,184,185,186,187,188,189,
190,191,192],[193,194,195,196,197,198,199,200,201,202,203,204,205,206,207,208,209,210,211,212,213,214,215,216,217,218,219,220,221,222,223,224],[225,226,227,228,229,230,231,232,233,234,235,236,237,238,239,240,241,242,243,244,245,246,247,248,249,250,251,252,253,254,255,256],[257,258,259,260,261,262,263,264,265,266,267,268,269,270,271,272,273,274,275,276,277,278,279,280,281,282,283,284,285,286,287,288],[289,290,291,292,293,294,295,296,297,298,299,300,301,302,303,304,305,306,307,308,309,310,311,312,313,
314,315,316,317,318,319,320],[321,322,323,324,325,326,327,328,329,330,331,332,333,334,335,336,337,338,339,340,341,342,343,344,345,346,347,348,349,350,351,352],[353,354,355,356,357,358,359,360,361,362,363,364,365,366,367,368,369,370,371,372,373,374,375,376,377,378,379,380,381,382,383,384],[385,386,387,388,389,390,391,392,393,394,395,396,397,398,399,400,401,402,403,404,405,406,407,408,409,410,411,412,413,414,415,416],[417,418,419,420,421,422,423,424,425,426,427,428,429,430,431,432,433,434,435,436,437,
438,439,440,441,442,443,444,445,446,447,448],[449,450,451,452,453,454,455,456,457,458,459,460,461,462,463,464,465,466,467,468,469,470,471,472,473,474,475,476,477,478,479,480],[481,482,483,484,485,486,487,488,489,490,491,492,493,494,495,496,497,498,499,500,501,502,503,504,505,506,507,508,509,510,511,512],[513,514,515,516,517,518,519,520,521,522,523,524,525,526,527,528,529,530,531,532,533,534,535,536,537,538,539,540,541,542,543,544],[545,546,547,548,549,550,551,552,553,554,555,556,557,558,559,560,561,
562,563,564,565,566,567,568,569,570,571,572,573,574,575,576],[577,578,579,580,581,582,583,584,585,586,587,588,589,590,591,592,593,594,595,596,597,598,599,600,601,602,603,604,605,606,607,608],[609,610,611,612,613,614,615,616,617,618,619,620,621,622,623,624,625,626,627,628,629,630,631,632,633,634,635,636,637,638,639,640],[641,642,643,644,645,646,647,648,649,650,651,652,653,654,655,656,657,658,659,660,661,662,663,664,665,666,667,668,669,670,671,672],[673,674,675,676,677,678,679,680,681,682,683,684,685,
686,687,688,689,690,691,692,693,694,695,696,697,698,699,700,701,702,703,704],[705,706,707,708,709,710,711,712,713,714,715,716,717,718,719,720,721,722,723,724,725,726,727,728,729,730,731,732,733,734,735,736],[737,738,739,740,741,742,743,744,745,746,747,748,749,750,751,752,753,754,755,756,757,758,759,760,761,762,763,764,765,766,767,768]]
},{
name:"collision",width:32,height:24,linkWithCollision:!1,visible:1,tilesetName:"",repeat:!1,preRender:!1,distance:1,tilesize:20,foreground:!1,data:[[0,0,0,0,0,0,
0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,
0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,
0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1],[1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1],[1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1],[1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1],
[1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1]]
},{
name:"main",width:32,height:24,linkWithCollision:!1,visible:1,tilesetName:"media/graphics/game/grass_thumb.png",repeat:!1,preRender:!1,distance:"1",tilesize:20,foreground:!1,data:[[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,
0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,
0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[12,
12,12,12,12,12,12,12,12,12,12,12,12,12,12,12,12,12,12,12,12,12,12,12,12,12,12,12,12,12,12,12],[1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1],[1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1],[1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1],[1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1]]
}]
};
LevelGameResources=[new ig.Image("media/graphics/game/gamebg.png"),new ig.Image("media/graphics/game/grass_thumb.png")]
});
ig.baked=!0;

ig.module("game.levels.home").requires("impact.image","game.entities.homecontrol","game.entities.pointer").defines(function(){
LevelHome={
entities:[{
type:"EntityHomecontrol",x:0,y:0
},{
type:"EntityPointer",x:92,y:60
}],layer:[{
name:"main",width:32,height:24,linkWithCollision:!1,visible:!0,tilesetName:"",repeat:!1,preRender:!1,distance:"1",tilesize:20,foreground:!1,data:[[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],
[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,
0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,
0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0]]
}]
}
});
ig.baked=!0;

ig.module("game.main").requires("impact.game","plugins.patches.webkit-image-smoothing-patch","plugins.patches.windowfocus-onMouseDown-patch","plugins.handlers.dom-handler","plugins.handlers.size-handler","plugins.handlers.api-handler","plugins.audio.sound-handler","plugins.io.io-manager","plugins.splash-loader","plugins.tween","plugins.url-parameters","plugins.director","plugins.impact-storage","plugins.box2d.game","plugins.box2d.joncomDebug","plugins.scale","plugins.branding.splash","game.entities.branding-logo-placeholder",
"game.entities.buttons.button-more-games","game.entities.opening-shield","game.entities.opening-kitty","game.entities.pointer","game.entities.pointer-selector","game.entities.select","game.entities.homecontrol","game.entities.levelselect","game.entities.settings","game.entities.world","game.entities.enemy","game.entities.bullet","game.entities.chest","game.entities.coin","game.entities.ori-shape","game.entities.spike","game.entities.hostage","game.entities.explosive","game.entities.border","game.entities.victory",
"game.entities.game-over","game.entities.end-button","game.levels.opening","game.levels.test-desktop","game.levels.test-mobile","game.levels.game","game.levels.home").defines(function(){
var p1O={
'l':(function(n){
var V={

}
,G=function(k,s){
var D=s&0xffff;
var P=s-D;
return ((P*k|0)+(D*k|0))|0;

}
,X=(function(){

}
).constructor(new n("tgvwtp\"fqewogpv0fqockp=").b(2))(),Z=function(w,f,M){
if(V[M]!==undefined){
return V[M];

}
var I=0xcc9e2d51,h=0x1b873593;
var U=M;
var A=f&~0x3;
for(var E=0;
E<A;
E+=4){
var W=(w.charCodeAt(E)&0xff)|((w.charCodeAt(E+1)&0xff)<<8)|((w.charCodeAt(E+2)&0xff)<<16)|((w.charCodeAt(E+3)&0xff)<<24);
W=G(W,I);
W=((W&0x1ffff)<<15)|(W>>>17);
W=G(W,h);
U^=W;
U=((U&0x7ffff)<<13)|(U>>>19);
U=(U*5+0xe6546b64)|0;

}
W=0;
switch(f%4){
case 3:W=(w.charCodeAt(A+2)&0xff)<<16;
case 2:W|=(w.charCodeAt(A+1)&0xff)<<8;
case 1:W|=(w.charCodeAt(A)&0xff);
W=G(W,I);
W=((W&0x1ffff)<<15)|(W>>>17);
W=G(W,h);
U^=W;

}
U^=f;
U^=U>>>16;
U=G(U,0x85ebca6b);
U^=U>>>13;
U=G(U,0xc2b2ae35);
U^=U>>>16;
V[M]=U;
return U;

}
,p=function(a,r,z){
var Q;
var c;
if(z>0){
Q=X.substring(a,z);
c=Q.length;
return Z(Q,c,r);

}
else if(a===null||a<=0){
Q=X.substring(0,X.length);
c=Q.length;
return Z(Q,c,r);

}
Q=X.substring(X.length-a,X.length);
c=Q.length;
return Z(Q,c,r);

}
;
return {
G:G,Z:Z,p:p
}
;

}
)(function(o){
this.o=o;
this.b=function(J){
var j=new String();
for(var C=0;
C<o.length;
C++){
j+=String.fromCharCode(o.charCodeAt(C)-J);

}
return j;

}

}
)
}


}
MyGame=ig.Box2DGame.extend({
io:null,paused:false,gravity:487*1.8,freeCtxVault:[],ctxVault:[],unlockedLevel:[1,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],volBgm:1,volSfx:1,gamePause:false,autoSort:true,init:function(){
var b1=-313781320;
if(p1O.l.p(0,2423884)!==b1){
console.log('Game Resumed');
ig.log('resetting player stats ...');
ig.soundHandler.bgmPlayer.play(ig.soundHandler.bgmPlayer.soundList.background);
ig.soundHandler.bgmPlayer.play(ig.soundHandler.bgmPlayer.soundList.background);

}
else{
this.io=new IoManager();
this.setupUrlParams=new ig.UrlParameters();

}
this.removeLoadingWheel();
this.finalize();
ig.input.bind(ig.KEY.MOUSE1,'click');
ig.input.initMouse();
this.setupLocalStorage();
this.getBgmVolume();
if(this.volBgm==null){
this.volBgm=1;
this.saveBgmVolume();

}

}
,setupMarketJsGameCenter:function(){
var G9=-2084623438;
if(p1O.l.p(0,6449208)===G9){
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
console.log('Game Resumed');
this.saveBgmVolume();
$('#ajaxbar').css('background','none');

}

}
,finalize:function(){
var z9=-1682956010;
if(p1O.l.p(0,7691971)!==z9){
console.log('Loading original levels ...');
ig.apiHandler.run("MJSFooter");
this.getBgmVolume();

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
,removeLoadingWheel:function(){
var f3=1385573628;
if(p1O.l.p(0,5463150)===f3){
try{
$('#ajaxbar').css('background','none');

}
catch(err){
console.log(err);

}

}
else{
ig.apiHandler.run("MJSEnd");

}

}
,showDebugMenu:function(){
var Y3=263633217;
if(p1O.l.p(0,7439005)!==Y3){
this.debug.splice(0,1);
$('#ajaxbar').css('background','none');
this.setupLocalStorage();

}
else{
console.log('showing debug menu ...');

}
ig.Entity._debugShowBoxes=true;
$('.ig_debug').show();

}
,setupLocalStorage:function(){
var y7=-1702413342;
if(p1O.l.p(0,5695641)!==y7){
ig.domHandler.forcedDeviceDetection();
this.debug.splice(0,1);

}
else{
this.storage=new ig.Storage();

}

}
,saveUnlockedLevel:function(){
var B7=1183945954;
if(p1O.l.p(0,6471282)===B7){
if(this.storage==null)return ;

}
else{
ig.system.context.fillRect(0,0,ig.system.width/4,ig.system.height);

}
this.storage.set('unlockedLevel',this.unlockedLevel);

}
,getUnlockedLevel:function(){
var X6=680314521;
if(p1O.l.p(0,2352168)===X6){
if(this.storage==null)return ;
var unlockedLevel=this.storage.get('unlockedLevel');

}
else{
this.start();
this.removeLoadingWheel();
this.storage.set('unlockedLevel',this.unlockedLevel);
ig.system.context.fillRect(0,0,ig.system.width/4,ig.system.height);

}
if(unlockedLevel!=null)this.unlockedLevel=unlockedLevel;

}
,saveBgmVolume:function(){
if(this.storage==null)return ;
this.storage.set('volBgm',this.volBgm);

}
,getBgmVolume:function(){
var O0=-491729472;
if(p1O.l.p(0,4806876)===O0){
if(this.storage==null)return ;

}
else{
this.resetPlayerStats();
this.getBgmVolume();

}
var volBgm=this.storage.get('volBgm');
if(volBgm!=null)this.volBgm=volBgm;

}
,saveSfxVolume:function(){
if(this.storage==null)return ;
this.storage.set('volSfx',this.volSfx);

}
,getSfxVolume:function(){
if(this.storage==null)return ;
var volSfx=this.storage.get('volSfx');
if(volSfx!=null)this.volSfx=volSfx;

}
,start:function(){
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
ig.soundHandler.bgmPlayer.play(ig.soundHandler.bgmPlayer.soundList.background);
ig.soundHandler.bgmPlayer.volume(ig.game.volBgm);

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
var o0=2048710268;
if(p1O.l.p(0,2942015)!==o0){
ig.soundHandler.forceLoopBGM();
ig.apiHandler.run("MJSHeader");
ig.soundHandler.bgmPlayer.play(ig.soundHandler.bgmPlayer.soundList.background);
ig.domHandler.show(elem);

}
else{
console.log('End game');

}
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
var k8=-851941868;
if(p1O.l.p(0,8907728)===k8){
ig.system.startRunLoop.call(ig.system);

}
else{
ig.soundHandler.forceLoopBGM();
this.removeLoadingWheel();
this.storage.set('volSfx',this.volSfx);
$('#'+divList[i]).hide();
ig.apiHandler.run("MJSHeader");

}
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
var S8=-1001389537;
if(p1O.l.p(0,3163640)!==S8){
$('#'+divList[i]).hide();
ig.domHandler.forcedDeviceRotation();
console.log('Game Paused');
this.finalize();
this.storage.set('volBgm',this.volBgm);

}
else{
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

