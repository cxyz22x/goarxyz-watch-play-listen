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
Title:"High score",
GameOver1:"You were so close.",GameOver2:"You have to put",GameOver2_1:"in more effort.",GameOver3:"Too bad.",AGAIN:"Try again?"
},TUTORIAL:[{
lvl:[{
speaker:"boy",clickable:!0,dialog:"Hi! Is this your first time playing the game?"
},{
speaker:"girl",clickable:!0,dialog:"Welcome to Connect the Dots."
},{
speaker:"boy",clickable:!0,dialog:"Before the game starts, let's learn some basic rules."
},{
speaker:"boy",clickable:!0,dialog:"As you can see behind me, there are a lot of colored dots."
},{
speaker:"girl",
clickable:!0,dialog:"All you need to do is connect dots of the same color."
},{
speaker:"girl",clickable:!0,dialog:"The connected line must be at least 3 dots long."
},{
speaker:"girl",clickable:!0,dialog:"Now let's try to connect these dots, by tapping and dragging a line between them."
},{
speaker:"none",clickable:!1,dialog:"//in game tutorial, clear color match//"
},{
speaker:"boy",clickable:!0,dialog:"Great! You will be rewarded more points for connecting more dots."
},{
speaker:"boy",clickable:!0,dialog:"Try to connect as many dots as you can before you run out of moves."
},
{
speaker:"boy",clickable:!0,dialog:"The line at the bottom here shows your game points. You can get more stars by earning more points."
},{
speaker:"girl",clickable:!0,dialog:"To clear the level, you need to complete the required amount of dots shown at the top."
},{
speaker:"girl",clickable:!0,dialog:"Look for the required colors and try to connect more of it in the game field."
},{
speaker:"girl",clickable:!0,dialog:"Tap on the pause button when you need a rest. Tap on it again to unpause."
},{
speaker:"boy",
clickable:!0,dialog:"Practice is better than preaching, so why don't we start the game? Let's go!"
}]
},{
lvl:[{
speaker:"boy",clickable:!0,dialog:"So you made it to level 2! Congratulations!"
},{
speaker:"girl",clickable:!0,dialog:"There are some rules you need to know about activating the powerups."
},{
speaker:"girl",clickable:!0,dialog:"Try to connect all the dots such that they form an enclosure surrounding a dot as shown."
},{
speaker:"none",clickable:!1,dialog:"//connect powerup//"
},{
speaker:"boy",clickable:!0,
dialog:"Awesome! Did you notice the color of the dot in the middle is now different from the others?"
},{
speaker:"boy",clickable:!0,dialog:"The color will keep changing every second."
},{
speaker:"boy",clickable:!0,dialog:"To activate the powerup, tap on the dot when it's full."
},{
speaker:"none",clickable:!1,dialog:"//active powerup effect//"
},{
speaker:"boy",clickable:!0,dialog:"That's it! It will destroy all dots that have the same color. Use this method to earn more points."
},{
speaker:"boy",clickable:!0,
dialog:"Let's begin Level 2, good luck!"
}]
},{
lvl:[{
speaker:"girl",clickable:!0,dialog:"You reached Level 4!"
},{
speaker:"girl",clickable:!0,dialog:"Can you see a block in the middle of the field of dots?"
},{
speaker:"boy",clickable:!0,dialog:"That is an obstacle that blocks dots from appearing. It limits the moves you can make."
},{
speaker:"boy",clickable:!0,dialog:"As the level increases, the number of blocks will increase. They might even have different shapes."
},{
speaker:"boy",clickable:!0,dialog:"I am sure you can handle it, let's clear Level 4!"
}]
}]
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
function d(b,g,t){
if(t===c&&1===b.nodeType)if(t="data-"+g.replace(sc,"-$1").toLowerCase(),t=b.getAttribute(t),"string"==typeof t){
try{
t="true"===t?!0:"false"===t?!1:"null"===t?null:+t+""===t?+t:tc.test(t)?e.parseJSON(t):t
}catch(s){

}e.data(b,g,t)
}else t=c;
return t
}function f(b){
for(var g in b)if(!("data"===g&&e.isEmptyObject(b[g]))&&"toJSON"!==g)return!1;
return!0
}function j(){
return!1
}function n(){
return!0
}function y(b){
return!b||!b.parentNode||11===b.parentNode.nodeType
}function r(b,
g){
do b=b[g];
while(b&&1!==b.nodeType);
return b
}function x(b,g,c){
g=g||0;
if(e.isFunction(g))return e.grep(b,function(b,u){
return!!g.call(b,u,b)===c
});
if(g.nodeType)return e.grep(b,function(b){
return b===g===c
});
if("string"==typeof g){
var s=e.grep(b,function(b){
return 1===b.nodeType
});
if(uc.test(g))return e.filter(g,s,!c);
g=e.filter(g,s)
}return e.grep(b,function(b){
return 0<=e.inArray(b,g)===c
})
}function A(b){
var g=wb.split("|");
b=b.createDocumentFragment();
if(b.createElement)for(;
g.length;
)b.createElement(g.pop());

return b
}function B(b,g){
if(1===g.nodeType&&e.hasData(b)){
var c,s,d;
s=e._data(b);
var p=e._data(g,s),m=s.events;
if(m)for(c in delete p.handle,p.events={

},m){
s=0;
for(d=m[c].length;
s<d;
s++)e.event.add(g,c,m[c][s])
}p.data&&(p.data=e.extend({

},p.data))
}
}function l(b,g){
var c;
1===g.nodeType&&(g.clearAttributes&&g.clearAttributes(),g.mergeAttributes&&g.mergeAttributes(b),c=g.nodeName.toLowerCase(),"object"===c?(g.parentNode&&(g.outerHTML=b.outerHTML),e.support.html5Clone&&b.innerHTML&&!e.trim(g.innerHTML)&&
(g.innerHTML=b.innerHTML)):"input"===c&&xb.test(b.type)?(g.defaultChecked=g.checked=b.checked,g.value!==b.value&&(g.value=b.value)):"option"===c?g.selected=b.defaultSelected:"input"===c||"textarea"===c?g.defaultValue=b.defaultValue:"script"===c&&g.text!==b.text&&(g.text=b.text),g.removeAttribute(e.expando))
}function q(b){
return"undefined"!=typeof b.getElementsByTagName?b.getElementsByTagName("*"):"undefined"!=typeof b.querySelectorAll?b.querySelectorAll("*"):[]
}function v(b){
xb.test(b.type)&&(b.defaultChecked=
b.checked)
}function z(b,g){
if(g in b)return g;
for(var c=g.charAt(0).toUpperCase()+g.slice(1),e=g,d=yb.length;
d--;
)if(g=yb[d]+c,g in b)return g;
return e
}function M(b,g){
return b=g||b,"none"===e.css(b,"display")||!e.contains(b.ownerDocument,b)
}function L(b,g){
for(var c,s,d=[],p=0,m=b.length;
p<m;
p++)c=b[p],c.style&&(d[p]=e._data(c,"olddisplay"),g?(!d[p]&&"none"===c.style.display&&(c.style.display=""),""===c.style.display&&M(c)&&(d[p]=e._data(c,"olddisplay",J(c.nodeName)))):(s=Q(c,"display"),!d[p]&&"none"!==
s&&e._data(c,"olddisplay",s)));
for(p=0;
p<m;
p++)if(c=b[p],c.style&&(!g||"none"===c.style.display||""===c.style.display))c.style.display=g?d[p]||"":"none";
return b
}function E(b,g,c){
return(b=vc.exec(g))?Math.max(0,b[1]-(c||0))+(b[2]||"px"):g
}function Xa(b,g,c,s){
g=c===(s?"border":"content")?4:"width"===g?1:0;
for(var d=0;
4>g;
g+=2)"margin"===c&&(d+=e.css(b,c+ea[g],!0)),s?("content"===c&&(d-=parseFloat(Q(b,"padding"+ea[g]))||0),"margin"!==c&&(d-=parseFloat(Q(b,"border"+ea[g]+"Width"))||0)):(d+=parseFloat(Q(b,
"padding"+ea[g]))||0,"padding"!==c&&(d+=parseFloat(Q(b,"border"+ea[g]+"Width"))||0));
return d
}function K(b,g,c){
var s="width"===g?b.offsetWidth:b.offsetHeight,d=!0,p=e.support.boxSizing&&"border-box"===e.css(b,"boxSizing");
if(0>=s||null==s){
s=Q(b,g);
if(0>s||null==s)s=b.style[g];
if(ya.test(s))return s;
d=p&&(e.support.boxSizingReliable||s===b.style[g]);
s=parseFloat(s)||0
}return s+Xa(b,g,c||(p?"border":"content"),d)+"px"
}function J(b){
if(Ya[b])return Ya[b];
var g=e("<"+b+">").appendTo(C.body),c=g.css("display");

g.remove();
if("none"===c||""===c){
la=C.body.appendChild(la||e.extend(C.createElement("iframe"),{
frameBorder:0,width:0,height:0
}));
if(!ma||!la.createElement)ma=(la.contentWindow||la.contentDocument).document,ma.write("<!doctype html><html><body>"),ma.close();
g=ma.body.appendChild(ma.createElement(b));
c=Q(g,"display");
C.body.removeChild(la)
}return Ya[b]=c,c
}function P(b,g,c,s){
var d;
if(e.isArray(g))e.each(g,function(g,e){
c||wc.test(b)?s(b,e):P(b+"["+("object"==typeof e?g:"")+"]",e,c,s)
});
else if(!c&&
"object"===e.type(g))for(d in g)P(b+"["+d+"]",g[d],c,s);
else s(b,g)
}function za(b){
return function(g,c){
"string"!=typeof g&&(c=g,g="*");
var s,d,p=g.toLowerCase().split(fa),m=0,l=p.length;
if(e.isFunction(c))for(;
m<l;
m++)s=p[m],(d=/^\+/.test(s))&&(s=s.substr(1)||"*"),s=b[s]=b[s]||[],s[d?"unshift":"push"](c)
}
}function na(b,g,t,e,d,p){
d=d||g.dataTypes[0];
p=p||{

};
p[d]=!0;
var m;
d=b[d];
for(var l=0,f=d?d.length:0,j=b===Za;
l<f&&(j||!m);
l++)m=d[l](g,t,e),"string"==typeof m&&(!j||p[m]?m=c:(g.dataTypes.unshift(m),
m=na(b,g,t,e,m,p)));
return(j||!m)&&!p["*"]&&(m=na(b,g,t,e,"*",p)),m
}function sa(b,g){
var t,s,d=e.ajaxSettings.flatOptions||{

};
for(t in g)g[t]!==c&&((d[t]?b:s||(s={

}))[t]=g[t]);
s&&e.extend(!0,b,s)
}function zb(){
try{
return new b.XMLHttpRequest
}catch(u){

}
}function Ab(){
return setTimeout(function(){
Aa=c
},0),Aa=e.now()
}function Bb(b,g,c){
var s,d=0,p=Ba.length,m=e.Deferred().always(function(){
delete l.elem
}),l=function(){
for(var g=Aa||Ab(),g=Math.max(0,f.startTime+f.duration-g),c=1-(g/f.duration||0),t=
0,e=f.tweens.length;
t<e;
t++)f.tweens[t].run(c);
return m.notifyWith(b,[f,c,g]),1>c&&e?g:(m.resolveWith(b,[f]),!1)
},f=m.promise({
elem:b,props:e.extend({

},g),opts:e.extend(!0,{
specialEasing:{

}
},c),originalProperties:g,originalOptions:c,startTime:Aa||Ab(),duration:c.duration,tweens:[],createTween:function(g,c){
var t=e.Tween(b,f.opts,g,c,f.opts.specialEasing[g]||f.opts.easing);
return f.tweens.push(t),t
},stop:function(g){
for(var c=0,t=g?f.tweens.length:0;
c<t;
c++)f.tweens[c].run(1);
return g?m.resolveWith(b,
[f,g]):m.rejectWith(b,[f,g]),this
}
});
g=f.props;
c=f.opts.specialEasing;
var j,q,v,r;
for(s in g)if(j=e.camelCase(s),q=c[j],v=g[s],e.isArray(v)&&(q=v[1],v=g[s]=v[0]),s!==j&&(g[j]=v,delete g[s]),(r=e.cssHooks[j])&&"expand"in r)for(s in v=r.expand(v),delete g[j],v)s in g||(g[s]=v[s],c[s]=q);
else c[j]=q;
for(;
d<p;
d++)if(s=Ba[d].call(f,b,g,f.opts))return s;
var n=f;
e.each(g,function(b,u){
for(var g=(ta[b]||[]).concat(ta["*"]),c=0,t=g.length;
c<t&&!g[c].call(n,b,u);
c++);

});
return e.isFunction(f.opts.start)&&f.opts.start.call(b,
f),e.fx.timer(e.extend(l,{
anim:f,queue:f.opts.queue,elem:b
})),f.progress(f.opts.progress).done(f.opts.done,f.opts.complete).fail(f.opts.fail).always(f.opts.always)
}function S(b,g,c,e,d){
return new S.prototype.init(b,g,c,e,d)
}function Ca(b,g){
var c,e={
height:b
},d=0;
for(g=g?1:0;
4>d;
d+=2-g)c=ea[d],e["margin"+c]=e["padding"+c]=b;
return g&&(e.opacity=e.width=b),e
}function Cb(b){
return e.isWindow(b)?b:9===b.nodeType?b.defaultView||b.parentWindow:!1
}var Db,Da,C=b.document,yc=b.location,zc=b.navigator,Ac=
b.jQuery,Bc=b.$,Eb=Array.prototype.push,Z=Array.prototype.slice,Fb=Array.prototype.indexOf,Cc=Object.prototype.toString,$a=Object.prototype.hasOwnProperty,ab=String.prototype.trim,e=function(b,g){
return new e.fn.init(b,g,Db)
},Ea=/[\-+]?(?:\d*\.|)\d+(?:[eE][\-+]?\d+|)/.source,Dc=/\S/,fa=/\s+/,Ec=/^[\s\uFEFF\xA0]+|[\s\uFEFF\xA0]+$/g,Fc=/^(?:[^#<]*(<[\w\W]+>)[^>]*$|#([\w\-]*)$)/,Gb=/^<(\w+)\s*\/?>(?:<\/\1>|)$/,Gc=/^[\],:{

}\s]*$/,Hc=/(?:^|:|,)(?:\s*\[)+/g,Ic=/\\(?:["\\\/bfnrt]|u[\da-fA-F]{
4
})/g,Jc=/"[^"\\\r\n]*"|true|false|null|-?(?:\d\d*\.|)\d+(?:[eE][\-+]?\d+|)/g,
Kc=/^-ms-/,Lc=/-([\da-z])/gi,Mc=function(b,g){
return(g+"").toUpperCase()
},Fa=function(){
C.addEventListener?(C.removeEventListener("DOMContentLoaded",Fa,!1),e.ready()):"complete"===C.readyState&&(C.detachEvent("onreadystatechange",Fa),e.ready())
},Hb={

};
e.fn=e.prototype={
constructor:e,init:function(b,g,t){
var s,d;
if(!b)return this;
if(b.nodeType)return this.context=this[0]=b,this.length=1,this;
if("string"==typeof b){
"<"===b.charAt(0)&&">"===b.charAt(b.length-1)&&3<=b.length?s=[null,b,null]:s=Fc.exec(b);

if(s&&(s[1]||!g)){
if(s[1])return g=g instanceof e?g[0]:g,d=g&&g.nodeType?g.ownerDocument||g:C,b=e.parseHTML(s[1],d,!0),Gb.test(s[1])&&e.isPlainObject(g)&&this.attr.call(b,g,!0),e.merge(this,b);
if((g=C.getElementById(s[2]))&&g.parentNode){
if(g.id!==s[2])return t.find(b);
this.length=1;
this[0]=g
}return this.context=C,this.selector=b,this
}return!g||g.jquery?(g||t).find(b):this.constructor(g).find(b)
}return e.isFunction(b)?t.ready(b):(b.selector!==c&&(this.selector=b.selector,this.context=b.context),e.makeArray(b,
this))
},selector:"",jquery:"1.8.2",length:0,size:function(){
return this.length
},toArray:function(){
return Z.call(this)
},get:function(b){
return null==b?this.toArray():0>b?this[this.length+b]:this[b]
},pushStack:function(b,g,c){
b=e.merge(this.constructor(),b);
return b.prevObject=this,b.context=this.context,"find"===g?b.selector=this.selector+(this.selector?" ":"")+c:g&&(b.selector=this.selector+"."+g+"("+c+")"),b
},each:function(b,g){
return e.each(this,b,g)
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
return this.pushStack(Z.apply(this,arguments),"slice",Z.call(arguments).join(","))
},map:function(b){
return this.pushStack(e.map(this,function(g,c){
return b.call(g,c,g)
}))
},end:function(){
return this.prevObject||this.constructor(null)
},push:Eb,sort:[].sort,splice:[].splice
};
e.fn.init.prototype=e.fn;
e.extend=e.fn.extend=function(){
var b,g,
t,s,d,p,m=arguments[0]||{

},l=1,f=arguments.length,j=!1;
"boolean"==typeof m&&(j=m,m=arguments[1]||{

},l=2);
"object"!=typeof m&&!e.isFunction(m)&&(m={

});
for(f===l&&(m=this,--l);
l<f;
l++)if(null!=(b=arguments[l]))for(g in b)t=m[g],s=b[g],m!==s&&(j&&s&&(e.isPlainObject(s)||(d=e.isArray(s)))?(d?(d=!1,p=t&&e.isArray(t)?t:[]):p=t&&e.isPlainObject(t)?t:{

},m[g]=e.extend(j,p,s)):s!==c&&(m[g]=s));
return m
};
e.extend({
noConflict:function(u){
return b.$===e&&(b.$=Bc),u&&b.jQuery===e&&(b.jQuery=Ac),e
},isReady:!1,readyWait:1,
holdReady:function(b){
b?e.readyWait++:e.ready(!0)
},ready:function(b){
if(!(!0===b?--e.readyWait:e.isReady)){
if(!C.body)return setTimeout(e.ready,1);
e.isReady=!0;
!0!==b&&0<--e.readyWait||(Da.resolveWith(C,[e]),e.fn.trigger&&e(C).trigger("ready").off("ready"))
}
},isFunction:function(b){
return"function"===e.type(b)
},isArray:Array.isArray||function(b){
return"array"===e.type(b)
},isWindow:function(b){
return null!=b&&b==b.window
},isNumeric:function(b){
return!isNaN(parseFloat(b))&&isFinite(b)
},type:function(b){
return null==
b?String(b):Hb[Cc.call(b)]||"object"
},isPlainObject:function(b){
if(!b||"object"!==e.type(b)||b.nodeType||e.isWindow(b))return!1;
try{
if(b.constructor&&!$a.call(b,"constructor")&&!$a.call(b.constructor.prototype,"isPrototypeOf"))return!1
}catch(g){
return!1
}for(var t in b);
return t===c||$a.call(b,t)
},isEmptyObject:function(b){
for(var g in b)return!1;
return!0
},error:function(b){
throw Error(b);

},parseHTML:function(b,g,c){
var s;
return!b||"string"!=typeof b?null:("boolean"==typeof g&&(c=g,g=0),g=g||C,(s=
Gb.exec(b))?[g.createElement(s[1])]:(s=e.buildFragment([b],g,c?null:[]),e.merge([],(s.cacheable?e.clone(s.fragment):s.fragment).childNodes)))
},parseJSON:function(u){
if(!u||"string"!=typeof u)return null;
u=e.trim(u);
if(b.JSON&&b.JSON.parse)return b.JSON.parse(u);
if(Gc.test(u.replace(Ic,"@").replace(Jc,"]").replace(Hc,"")))return(new Function("return "+u))();
e.error("Invalid JSON: "+u)
},parseXML:function(u){
var g,t;
if(!u||"string"!=typeof u)return null;
try{
b.DOMParser?(t=new DOMParser,g=t.parseFromString(u,
"text/xml")):(g=new ActiveXObject("Microsoft.XMLDOM"),g.async="false",g.loadXML(u))
}catch(s){
g=c
}return(!g||!g.documentElement||g.getElementsByTagName("parsererror").length)&&e.error("Invalid XML: "+u),g
},noop:function(){

},globalEval:function(u){
u&&Dc.test(u)&&(b.execScript||function(u){
b.eval.call(b,u)
})(u)
},camelCase:function(b){
return b.replace(Kc,"ms-").replace(Lc,Mc)
},nodeName:function(b,g){
return b.nodeName&&b.nodeName.toLowerCase()===g.toLowerCase()
},each:function(b,g,t){
var s,d=0,p=b.length,
m=p===c||e.isFunction(b);
if(t)if(m)for(s in b){
if(!1===g.apply(b[s],t))break
}else for(;
d<p&&!1!==g.apply(b[d++],t);
);
else if(m)for(s in b){
if(!1===g.call(b[s],s,b[s]))break
}else for(;
d<p&&!1!==g.call(b[d],d,b[d++]);
);
return b
},trim:ab&&!ab.call("\ufeff\u00a0")?function(b){
return null==b?"":ab.call(b)
}:function(b){
return null==b?"":(b+"").replace(Ec,"")
},makeArray:function(b,g){
var c,s=g||[];
return null!=b&&(c=e.type(b),null==b.length||"string"===c||"function"===c||"regexp"===c||e.isWindow(b)?Eb.call(s,
b):e.merge(s,b)),s
},inArray:function(b,g,c){
var e;
if(g){
if(Fb)return Fb.call(g,b,c);
e=g.length;
for(c=c?0>c?Math.max(0,e+c):c:0;
c<e;
c++)if(c in g&&g[c]===b)return c
}return-1
},merge:function(b,g){
var t=g.length,e=b.length,d=0;
if("number"==typeof t)for(;
d<t;
d++)b[e++]=g[d];
else for(;
g[d]!==c;
)b[e++]=g[d++];
return b.length=e,b
},grep:function(b,g,c){
var e,d=[],p=0,m=b.length;
for(c=!!c;
p<m;
p++)e=!!g(b[p],p),c!==e&&d.push(b[p]);
return d
},map:function(b,g,t){
var s,d,p=[],m=0,l=b.length;
if(b instanceof e||
l!==c&&"number"==typeof l&&(0<l&&b[0]&&b[l-1]||0===l||e.isArray(b)))for(;
m<l;
m++)s=g(b[m],m,t),null!=s&&(p[p.length]=s);
else for(d in b)s=g(b[d],d,t),null!=s&&(p[p.length]=s);
return p.concat.apply([],p)
},guid:1,proxy:function(b,g){
var t,s,d;
return"string"==typeof g&&(t=b[g],g=b,b=t),e.isFunction(b)?(s=Z.call(arguments,2),d=function(){
return b.apply(g,s.concat(Z.call(arguments)))
},d.guid=b.guid=b.guid||e.guid++,d):c
},access:function(b,g,t,s,d,p,m){
var l,f=null==t,j=0,q=b.length;
if(t&&"object"==typeof t){
for(j in t)e.access(b,
g,j,t[j],1,p,s);
d=1
}else if(s!==c){
l=m===c&&e.isFunction(s);
f&&(l?(l=g,g=function(b,u,g){
return l.call(e(b),g)
}):(g.call(b,s),g=null));
if(g)for(;
j<q;
j++)g(b[j],t,l?s.call(b[j],j,g(b[j],t)):s,m);
d=1
}return d?b:f?g.call(b):q?g(b[0],t):p
},now:function(){
return(new Date).getTime()
}
});
e.ready.promise=function(u){
if(!Da)if(Da=e.Deferred(),"complete"===C.readyState)setTimeout(e.ready,1);
else if(C.addEventListener)C.addEventListener("DOMContentLoaded",Fa,!1),b.addEventListener("load",e.ready,!1);
else{
C.attachEvent("onreadystatechange",
Fa);
b.attachEvent("onload",e.ready);
var g=!1;
try{
g=null==b.frameElement&&C.documentElement
}catch(c){

}g&&g.doScroll&&function D(){
if(!e.isReady){
try{
g.doScroll("left")
}catch(b){
return setTimeout(D,50)
}e.ready()
}
}()
}return Da.promise(u)
};
e.each("Boolean Number String Function Array Date RegExp Object".split(" "),function(b,g){
Hb["[object "+g+"]"]=g.toLowerCase()
});
Db=e(C);
var Ib={

};
e.Callbacks=function(b){
var g;
if("string"==typeof b){
if(!(g=Ib[b])){
g=b;
var t=Ib[g]={

};
g=(e.each(g.split(fa),function(b,
u){
t[u]=!0
}),t)
}
}else g=e.extend({

},b);
b=g;
var s,d,p,m,l,f,j=[],q=!b.once&&[],v=function(g){
s=b.memory&&g;
d=!0;
f=m||0;
m=0;
l=j.length;
for(p=!0;
j&&f<l;
f++)if(!1===j[f].apply(g[0],g[1])&&b.stopOnFalse){
s=!1;
break
}p=!1;
j&&(q?q.length&&v(q.shift()):s?j=[]:r.disable())
},r={
add:function(){
if(j){
var g=j.length;
(function xc(g){
e.each(g,function(g,c){
var t=e.type(c);
"function"===t&&(!b.unique||!r.has(c))?j.push(c):c&&c.length&&"string"!==t&&xc(c)
})
})(arguments);
p?l=j.length:s&&(m=g,v(s))
}return this
},remove:function(){
return j&&
e.each(arguments,function(b,u){
for(var g;
-1<(g=e.inArray(u,j,g));
)j.splice(g,1),p&&(g<=l&&l--,g<=f&&f--)
}),this
},has:function(b){
return-1<e.inArray(b,j)
},empty:function(){
return j=[],this
},disable:function(){
return j=q=s=c,this
},disabled:function(){
return!j
},lock:function(){
return q=c,s||r.disable(),this
},locked:function(){
return!q
},fireWith:function(b,u){
return u=u||[],u=[b,u.slice?u.slice():u],j&&(!d||q)&&(p?q.push(u):v(u)),this
},fire:function(){
return r.fireWith(this,arguments),this
},fired:function(){
return!!d
}
};

return r
};
e.extend({
Deferred:function(b){
var g=[["resolve","done",e.Callbacks("once memory"),"resolved"],["reject","fail",e.Callbacks("once memory"),"rejected"],["notify","progress",e.Callbacks("memory")]],c="pending",s={
state:function(){
return c
},always:function(){
return d.done(arguments).fail(arguments),this
},then:function(){
var b=arguments;
return e.Deferred(function(u){
e.each(g,function(g,c){
var t=c[0],s=b[g];
d[c[1]](e.isFunction(s)?function(){
var b=s.apply(this,arguments);
b&&e.isFunction(b.promise)?
b.promise().done(u.resolve).fail(u.reject).progress(u.notify):u[t+"With"](this===d?u:this,[b])
}:u[t])
});
b=null
}).promise()
},promise:function(b){
return null!=b?e.extend(b,s):s
}
},d={

};
return s.pipe=s.then,e.each(g,function(b,u){
var e=u[2],l=u[3];
s[u[1]]=e.add;
l&&e.add(function(){
c=l
},g[b^1][2].disable,g[2][2].lock);
d[u[0]]=e.fire;
d[u[0]+"With"]=e.fireWith
}),s.promise(d),b&&b.call(d,d),d
},when:function(b){
var g=0,c=Z.call(arguments),s=c.length,d=1!==s||b&&e.isFunction(b.promise)?s:0,p=1===d?b:e.Deferred(),
m=function(b,u,g){
return function(c){
u[b]=this;
g[b]=1<arguments.length?Z.call(arguments):c;
g===l?p.notifyWith(u,g):--d||p.resolveWith(u,g)
}
},l,f,j;
if(1<s){
l=Array(s);
f=Array(s);
for(j=Array(s);
g<s;
g++)c[g]&&e.isFunction(c[g].promise)?c[g].promise().done(m(g,j,c)).fail(p.reject).progress(m(g,f,l)):--d
}return d||p.resolveWith(j,c),p.promise()
}
});
var Nc=e,bb,O,Ga,ga,Ha,Ia,T,ha,Ja,cb,ua,Jb,I=C.createElement("div");
I.setAttribute("className","t");
I.innerHTML="  <link/><table></table><a href='/a'>a</a><input type='checkbox'/>";

Ga=I.getElementsByTagName("*");
ga=I.getElementsByTagName("a")[0];
ga.style.cssText="top:1px;
float:left;
opacity:.5";
if(!Ga||!Ga.length)bb={

};
else{
Ha=C.createElement("select");
Ia=Ha.appendChild(C.createElement("option"));
T=I.getElementsByTagName("input")[0];
O={
leadingWhitespace:3===I.firstChild.nodeType,tbody:!I.getElementsByTagName("tbody").length,htmlSerialize:!!I.getElementsByTagName("link").length,style:/top/.test(ga.getAttribute("style")),hrefNormalized:"/a"===ga.getAttribute("href"),opacity:/^0.5/.test(ga.style.opacity),
cssFloat:!!ga.style.cssFloat,checkOn:"on"===T.value,optSelected:Ia.selected,getSetAttribute:"t"!==I.className,enctype:!!C.createElement("form").enctype,html5Clone:"<:nav></:nav>"!==C.createElement("nav").cloneNode(!0).outerHTML,boxModel:"CSS1Compat"===C.compatMode,submitBubbles:!0,changeBubbles:!0,focusinBubbles:!1,deleteExpando:!0,noCloneEvent:!0,inlineBlockNeedsLayout:!1,shrinkWrapBlocks:!1,reliableMarginRight:!0,boxSizingReliable:!0,pixelPosition:!1
};
T.checked=!0;
O.noCloneChecked=T.cloneNode(!0).checked;

Ha.disabled=!0;
O.optDisabled=!Ia.disabled;
try{
delete I.test
}catch(Pd){
O.deleteExpando=!1
}!I.addEventListener&&I.attachEvent&&I.fireEvent&&(I.attachEvent("onclick",Jb=function(){
O.noCloneEvent=!1
}),I.cloneNode(!0).fireEvent("onclick"),I.detachEvent("onclick",Jb));
T=C.createElement("input");
T.value="t";
T.setAttribute("type","radio");
O.radioValue="t"===T.value;
T.setAttribute("checked","checked");
T.setAttribute("name","t");
I.appendChild(T);
ha=C.createDocumentFragment();
ha.appendChild(I.lastChild);
O.checkClone=
ha.cloneNode(!0).cloneNode(!0).lastChild.checked;
O.appendChecked=T.checked;
ha.removeChild(T);
ha.appendChild(I);
if(I.attachEvent)for(cb in{
submit:!0,change:!0,focusin:!0
})Ja="on"+cb,(ua=Ja in I)||(I.setAttribute(Ja,"return;
"),ua="function"==typeof I[Ja]),O[cb+"Bubbles"]=ua;
bb=(e(function(){
var u,g,c,e,d=C.getElementsByTagName("body")[0];
d&&(u=C.createElement("div"),u.style.cssText="visibility:hidden;
border:0;
width:0;
height:0;
position:static;
top:0;
margin-top:1px",d.insertBefore(u,d.firstChild),g=C.createElement("div"),
u.appendChild(g),g.innerHTML="<table><tr><td></td><td>t</td></tr></table>",c=g.getElementsByTagName("td"),c[0].style.cssText="padding:0;
margin:0;
border:0;
display:none",ua=0===c[0].offsetHeight,c[0].style.display="",c[1].style.display="none",O.reliableHiddenOffsets=ua&&0===c[0].offsetHeight,g.innerHTML="",g.style.cssText="box-sizing:border-box;
-moz-box-sizing:border-box;
-webkit-box-sizing:border-box;
padding:1px;
border:1px;
display:block;
width:4px;
margin-top:1%;
position:absolute;
top:1%;
",O.boxSizing=
4===g.offsetWidth,O.doesNotIncludeMarginInBodyOffset=1!==d.offsetTop,b.getComputedStyle&&(O.pixelPosition="1%"!==(b.getComputedStyle(g,null)||{

}).top,O.boxSizingReliable="4px"===(b.getComputedStyle(g,null)||{
width:"4px"
}).width,e=C.createElement("div"),e.style.cssText=g.style.cssText="padding:0;
margin:0;
border:0;
display:block;
overflow:hidden;
",e.style.marginRight=e.style.width="0",g.style.width="1px",g.appendChild(e),O.reliableMarginRight=!parseFloat((b.getComputedStyle(e,null)||{

}).marginRight)),
"undefined"!=typeof g.style.zoom&&(g.innerHTML="",g.style.cssText="padding:0;
margin:0;
border:0;
display:block;
overflow:hidden;
width:1px;
padding:1px;
display:inline;
zoom:1",O.inlineBlockNeedsLayout=3===g.offsetWidth,g.style.display="block",g.style.overflow="visible",g.innerHTML="<div></div>",g.firstChild.style.width="5px",O.shrinkWrapBlocks=3!==g.offsetWidth,u.style.zoom=1),d.removeChild(u))
}),ha.removeChild(I),Ga=ga=Ha=Ia=T=ha=I=null,O)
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
},data:function(b,g,t,d){
if(e.acceptData(b)){
var D,p,m=e.expando,l="string"==typeof g,f=b.nodeType,j=f?e.cache:b,q=f?b[m]:b[m]&&m;
if(q&&j[q]&&(d||j[q].data)||!(l&&t===c)){
q||(f?b[m]=q=e.deletedIds.pop()||e.guid++:q=m);
j[q]||(j[q]={

},
f||(j[q].toJSON=e.noop));
if("object"==typeof g||"function"==typeof g)d?j[q]=e.extend(j[q],g):j[q].data=e.extend(j[q].data,g);
return D=j[q],d||(D.data||(D.data={

}),D=D.data),t!==c&&(D[e.camelCase(g)]=t),l?(p=D[g],null==p&&(p=D[e.camelCase(g)])):p=D,p
}
}
},removeData:function(b,g,c){
if(e.acceptData(b)){
var d,D,p,m=b.nodeType,l=m?e.cache:b,j=m?b[e.expando]:e.expando;
if(l[j]){
if(g&&(d=c?l[j]:l[j].data)){
e.isArray(g)||(g in d?g=[g]:(g=e.camelCase(g),g in d?g=[g]:g=g.split(" ")));
D=0;
for(p=g.length;
D<p;
D++)delete d[g[D]];

if(!(c?f:e.isEmptyObject)(d))return
}if(c||!(delete l[j].data,!f(l[j])))m?e.cleanData([b],!0):e.support.deleteExpando||l!=l.window?delete l[j]:l[j]=null
}
}
},_data:function(b,g,c){
return e.data(b,g,c,!0)
},acceptData:function(b){
var g=b.nodeName&&e.noData[b.nodeName.toLowerCase()];
return!g||!0!==g&&b.getAttribute("classid")===g
}
});
e.fn.extend({
data:function(b,g){
var t,s,D,p,m,l=this[0],f=0,j=null;
if(b===c){
if(this.length&&(j=e.data(l),1===l.nodeType&&!e._data(l,"parsedAttrs"))){
D=l.attributes;
for(m=D.length;
f<
m;
f++)p=D[f].name,p.indexOf("data-")||(p=e.camelCase(p.substring(5)),d(l,p,j[p]));
e._data(l,"parsedAttrs",!0)
}return j
}return"object"==typeof b?this.each(function(){
e.data(this,b)
}):(t=b.split(".",2),t[1]=t[1]?"."+t[1]:"",s=t[1]+"!",e.access(this,function(g){
if(g===c)return j=this.triggerHandler("getData"+s,[t[0]]),j===c&&l&&(j=e.data(l,b),j=d(l,b,j)),j===c&&t[1]?this.data(t[0]):j;
t[1]=g;
this.each(function(){
var c=e(this);
c.triggerHandler("setData"+s,t);
e.data(this,b,g);
c.triggerHandler("changeData"+
s,t)
})
},null,g,1<arguments.length,null,!1))
},removeData:function(b){
return this.each(function(){
e.removeData(this,b)
})
}
});
e.extend({
queue:function(b,g,c){
var d;
if(b)return g=(g||"fx")+"queue",d=e._data(b,g),c&&(!d||e.isArray(c)?d=e._data(b,g,e.makeArray(c)):d.push(c)),d||[]
},dequeue:function(b,g){
g=g||"fx";
var c=e.queue(b,g),d=c.length,D=c.shift(),p=e._queueHooks(b,g),m=function(){
e.dequeue(b,g)
};
"inprogress"===D&&(D=c.shift(),d--);
D&&("fx"===g&&c.unshift("inprogress"),delete p.stop,D.call(b,m,p));

!d&&p&&p.empty.fire()
},_queueHooks:function(b,g){
var c=g+"queueHooks";
return e._data(b,c)||e._data(b,c,{
empty:e.Callbacks("once memory").add(function(){
e.removeData(b,g+"queue",!0);
e.removeData(b,c,!0)
})
})
}
});
e.fn.extend({
queue:function(b,g){
var t=2;
return"string"!=typeof b&&(g=b,b="fx",t--),arguments.length<t?e.queue(this[0],b):g===c?this:this.each(function(){
var c=e.queue(this,b,g);
e._queueHooks(this,b);
"fx"===b&&"inprogress"!==c[0]&&e.dequeue(this,b)
})
},dequeue:function(b){
return this.each(function(){
e.dequeue(this,
b)
})
},delay:function(b,g){
return b=e.fx?e.fx.speeds[b]||b:b,g=g||"fx",this.queue(g,function(g,c){
var e=setTimeout(g,b);
c.stop=function(){
clearTimeout(e)
}
})
},clearQueue:function(b){
return this.queue(b||"fx",[])
},promise:function(b,g){
var t,d=1,D=e.Deferred(),p=this,m=this.length,l=function(){
--d||D.resolveWith(p,[p])
};
"string"!=typeof b&&(g=b,b=c);
for(b=b||"fx";
m--;
)(t=e._data(p[m],b+"queueHooks"))&&t.empty&&(d++,t.empty.add(l));
return l(),D.promise(g)
}
});
var ba,Kb,Lb,Mb=/[\t\r\n]/g,Oc=/\r/g,Pc=/^(?:button|input)$/i,
Qc=/^(?:button|input|object|select|textarea)$/i,Rc=/^a(?:rea|)$/i,Nb=/^(?:autofocus|autoplay|async|checked|controls|defer|disabled|hidden|loop|multiple|open|readonly|required|scoped|selected)$/i,Ob=e.support.getSetAttribute;
e.fn.extend({
attr:function(b,g){
return e.access(this,e.attr,b,g,1<arguments.length)
},removeAttr:function(b){
return this.each(function(){
e.removeAttr(this,b)
})
},prop:function(b,g){
return e.access(this,e.prop,b,g,1<arguments.length)
},removeProp:function(b){
return b=e.propFix[b]||
b,this.each(function(){
try{
this[b]=c,delete this[b]
}catch(g){

}
})
},addClass:function(b){
var g,c,d,D,p,m,l;
if(e.isFunction(b))return this.each(function(g){
e(this).addClass(b.call(this,g,this.className))
});
if(b&&"string"==typeof b){
g=b.split(fa);
c=0;
for(d=this.length;
c<d;
c++)if(D=this[c],1===D.nodeType)if(!D.className&&1===g.length)D.className=b;
else{
p=" "+D.className+" ";
m=0;
for(l=g.length;
m<l;
m++)0>p.indexOf(" "+g[m]+" ")&&(p+=g[m]+" ");
D.className=e.trim(p)
}
}return this
},removeClass:function(b){
var g,
t,d,D,p,m,l;
if(e.isFunction(b))return this.each(function(g){
e(this).removeClass(b.call(this,g,this.className))
});
if(b&&"string"==typeof b||b===c){
g=(b||"").split(fa);
m=0;
for(l=this.length;
m<l;
m++)if(d=this[m],1===d.nodeType&&d.className){
t=(" "+d.className+" ").replace(Mb," ");
D=0;
for(p=g.length;
D<p;
D++)for(;
0<=t.indexOf(" "+g[D]+" ");
)t=t.replace(" "+g[D]+" "," ");
d.className=b?e.trim(t):""
}
}return this
},toggleClass:function(b,g){
var c=typeof b,d="boolean"==typeof g;
return e.isFunction(b)?this.each(function(c){
e(this).toggleClass(b.call(this,
c,this.className,g),g)
}):this.each(function(){
if("string"===c)for(var D,p=0,m=e(this),l=g,f=b.split(fa);
D=f[p++];
)l=d?l:!m.hasClass(D),m[l?"addClass":"removeClass"](D);
else if("undefined"===c||"boolean"===c)this.className&&e._data(this,"__className__",this.className),this.className=this.className||!1===b?"":e._data(this,"__className__")||""
})
},hasClass:function(b){
b=" "+b+" ";
for(var g=0,c=this.length;
g<c;
g++)if(1===this[g].nodeType&&0<=(" "+this[g].className+" ").replace(Mb," ").indexOf(b))return!0;

return!1
},val:function(b){
var g,t,d,l=this[0];
if(arguments.length)return d=e.isFunction(b),this.each(function(t){
var m,l=e(this);
if(1===this.nodeType&&(d?m=b.call(this,t,l.val()):m=b,null==m?m="":"number"==typeof m?m+="":e.isArray(m)&&(m=e.map(m,function(b){
return null==b?"":b+""
})),g=e.valHooks[this.type]||e.valHooks[this.nodeName.toLowerCase()],!g||!("set"in g)||g.set(this,m,"value")===c))this.value=m
});
if(l)return g=e.valHooks[l.type]||e.valHooks[l.nodeName.toLowerCase()],g&&"get"in g&&(t=g.get(l,
"value"))!==c?t:(t=l.value,"string"==typeof t?t.replace(Oc,""):null==t?"":t)
}
});
e.extend({
valHooks:{
option:{
get:function(b){
var g=b.attributes.value;
return!g||g.specified?b.value:b.text
}
},select:{
get:function(b){
var g,c,d=b.selectedIndex,l=[],p=b.options,m="select-one"===b.type;
if(0>d)return null;
b=m?d:0;
for(c=m?d+1:p.length;
b<c;
b++)if(g=p[b],g.selected&&(e.support.optDisabled?!g.disabled:null===g.getAttribute("disabled"))&&(!g.parentNode.disabled||!e.nodeName(g.parentNode,"optgroup"))){
g=e(g).val();

if(m)return g;
l.push(g)
}return m&&!l.length&&p.length?e(p[d]).val():l
},set:function(b,g){
var c=e.makeArray(g);
return e(b).find("option").each(function(){
this.selected=0<=e.inArray(e(this).val(),c)
}),c.length||(b.selectedIndex=-1),c
}
}
},attrFn:{

},attr:function(b,g,t,d){
var l,p,m=b.nodeType;
if(b&&!(3===m||8===m||2===m)){
if(d&&e.isFunction(e.fn[g]))return e(b)[g](t);
if("undefined"==typeof b.getAttribute)return e.prop(b,g,t);
(d=1!==m||!e.isXMLDoc(b))&&(g=g.toLowerCase(),p=e.attrHooks[g]||(Nb.test(g)?Kb:
ba));
if(t!==c){
if(null===t){
e.removeAttr(b,g);
return
}return p&&"set"in p&&d&&(l=p.set(b,t,g))!==c?l:(b.setAttribute(g,t+""),t)
}return p&&"get"in p&&d&&null!==(l=p.get(b,g))?l:(l=b.getAttribute(g),null===l?c:l)
}
},removeAttr:function(b,g){
var c,d,l,p,m=0;
if(g&&1===b.nodeType)for(d=g.split(fa);
m<d.length;
m++)(l=d[m])&&(c=e.propFix[l]||l,p=Nb.test(l),p||e.attr(b,l,""),b.removeAttribute(Ob?l:c),p&&c in b&&(b[c]=!1))
},attrHooks:{
type:{
set:function(b,g){
if(Pc.test(b.nodeName)&&b.parentNode)e.error("type property can't be changed");

else if(!e.support.radioValue&&"radio"===g&&e.nodeName(b,"input")){
var c=b.value;
return b.setAttribute("type",g),c&&(b.value=c),g
}
}
},value:{
get:function(b,g){
return ba&&e.nodeName(b,"button")?ba.get(b,g):g in b?b.value:null
},set:function(b,g,c){
if(ba&&e.nodeName(b,"button"))return ba.set(b,g,c);
b.value=g
}
}
},propFix:{
tabindex:"tabIndex",readonly:"readOnly","for":"htmlFor","class":"className",maxlength:"maxLength",cellspacing:"cellSpacing",cellpadding:"cellPadding",rowspan:"rowSpan",colspan:"colSpan",
usemap:"useMap",frameborder:"frameBorder",contenteditable:"contentEditable"
},prop:function(b,g,t){
var d,l,p,m=b.nodeType;
if(b&&!(3===m||8===m||2===m))return p=1!==m||!e.isXMLDoc(b),p&&(g=e.propFix[g]||g,l=e.propHooks[g]),t!==c?l&&"set"in l&&(d=l.set(b,t,g))!==c?d:b[g]=t:l&&"get"in l&&null!==(d=l.get(b,g))?d:b[g]
},propHooks:{
tabIndex:{
get:function(b){
var g=b.getAttributeNode("tabindex");
return g&&g.specified?parseInt(g.value,10):Qc.test(b.nodeName)||Rc.test(b.nodeName)&&b.href?0:c
}
}
}
});
Kb={
get:function(b,
g){
var t,d=e.prop(b,g);
return!0===d||"boolean"!=typeof d&&(t=b.getAttributeNode(g))&&!1!==t.nodeValue?g.toLowerCase():c
},set:function(b,g,c){
var d;
return!1===g?e.removeAttr(b,c):(d=e.propFix[c]||c,d in b&&(b[d]=!0),b.setAttribute(c,c.toLowerCase())),c
}
};
Ob||(Lb={
name:!0,id:!0,coords:!0
},ba=e.valHooks.button={
get:function(b,g){
var e;
return e=b.getAttributeNode(g),e&&(Lb[g]?""!==e.value:e.specified)?e.value:c
},set:function(b,g,c){
var e=b.getAttributeNode(c);
return e||(e=C.createAttribute(c),b.setAttributeNode(e)),
e.value=g+""
}
},e.each(["width","height"],function(b,g){
e.attrHooks[g]=e.extend(e.attrHooks[g],{
set:function(b,u){
if(""===u)return b.setAttribute(g,"auto"),u
}
})
}),e.attrHooks.contenteditable={
get:ba.get,set:function(b,g,c){
""===g&&(g="false");
ba.set(b,g,c)
}
});
e.support.hrefNormalized||e.each(["href","src","width","height"],function(b,g){
e.attrHooks[g]=e.extend(e.attrHooks[g],{
get:function(b){
b=b.getAttribute(g,2);
return null===b?c:b
}
})
});
e.support.style||(e.attrHooks.style={
get:function(b){
return b.style.cssText.toLowerCase()||
c
},set:function(b,g){
return b.style.cssText=g+""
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
set:function(b,g){
if(e.isArray(g))return b.checked=0<=e.inArray(e(b).val(),g)
}
})
});
var db=/^(?:textarea|input|select)$/i,Pb=/^([^\.]*|)(?:\.(.+)|)$/,Sc=/(?:^|\s)hover(\.\S+|)\b/,Tc=/^key/,Uc=/^(?:mouse|contextmenu)|click/,Qb=/^(?:focusinfocus|focusoutblur)$/,Rb=function(b){
return e.event.special.hover?b:b.replace(Sc,"mouseenter$1 mouseleave$1")
};
e.event={
add:function(b,g,d,s,l){
var p,m,f,j,q,v,r,n,x;
if(!(3===b.nodeType||8===b.nodeType||!g||!d||!(p=e._data(b)))){
d.handler&&(r=d,d=r.handler,l=r.selector);

d.guid||(d.guid=e.guid++);
(f=p.events)||(p.events=f={

});
(m=p.handle)||(p.handle=m=function(b){
return"undefined"!=typeof e&&(!b||e.event.triggered!==b.type)?e.event.dispatch.apply(m.elem,arguments):c
},m.elem=b);
g=e.trim(Rb(g)).split(" ");
for(p=0;
p<g.length;
p++){
j=Pb.exec(g[p])||[];
q=j[1];
v=(j[2]||"").split(".").sort();
x=e.event.special[q]||{

};
q=(l?x.delegateType:x.bindType)||q;
x=e.event.special[q]||{

};
j=e.extend({
type:q,origType:j[1],data:s,handler:d,guid:d.guid,selector:l,needsContext:l&&e.expr.match.needsContext.test(l),
namespace:v.join(".")
},r);
n=f[q];
if(!n&&(n=f[q]=[],n.delegateCount=0,!x.setup||!1===x.setup.call(b,s,v,m)))b.addEventListener?b.addEventListener(q,m,!1):b.attachEvent&&b.attachEvent("on"+q,m);
x.add&&(x.add.call(b,j),j.handler.guid||(j.handler.guid=d.guid));
l?n.splice(n.delegateCount++,0,j):n.push(j);
e.event.global[q]=!0
}b=null
}
},global:{

},remove:function(b,g,c,d,l){
var p,m,f,j,q,v,r,n,x,A,z=e.hasData(b)&&e._data(b);
if(z&&(r=z.events)){
g=e.trim(Rb(g||"")).split(" ");
for(p=0;
p<g.length;
p++)if(m=Pb.exec(g[p])||
[],f=j=m[1],m=m[2],f){
n=e.event.special[f]||{

};
f=(d?n.delegateType:n.bindType)||f;
x=r[f]||[];
q=x.length;
m=m?RegExp("(^|\\.)"+m.split(".").sort().join("\\.(?:.*\\.|)")+"(\\.|$)"):null;
for(v=0;
v<x.length;
v++)A=x[v],(l||j===A.origType)&&(!c||c.guid===A.guid)&&(!m||m.test(A.namespace))&&(!d||d===A.selector||"**"===d&&A.selector)&&(x.splice(v--,1),A.selector&&x.delegateCount--,n.remove&&n.remove.call(b,A));
0===x.length&&q!==x.length&&((!n.teardown||!1===n.teardown.call(b,m,z.handle))&&e.removeEvent(b,
f,z.handle),delete r[f])
}else for(f in r)e.event.remove(b,f+g[p],c,d,!0);
e.isEmptyObject(r)&&(delete z.handle,e.removeData(b,"events",!0))
}
},customEvent:{
getData:!0,setData:!0,changeData:!0
},trigger:function(u,g,d,s){
if(!d||3!==d.nodeType&&8!==d.nodeType){
var l,p,m,f,j,q,v,r=u.type||u;
f=[];
if(!Qb.test(r+e.event.triggered)&&(0<=r.indexOf("!")&&(r=r.slice(0,-1),l=!0),0<=r.indexOf(".")&&(f=r.split("."),r=f.shift(),f.sort()),d&&!e.event.customEvent[r]||e.event.global[r]))if(u="object"==typeof u?u[e.expando]?
u:new e.Event(r,u):new e.Event(r),u.type=r,u.isTrigger=!0,u.exclusive=l,u.namespace=f.join("."),u.namespace_re=u.namespace?RegExp("(^|\\.)"+f.join("\\.(?:.*\\.|)")+"(\\.|$)"):null,f=0>r.indexOf(":")?"on"+r:"",d){
if(u.result=c,u.target||(u.target=d),g=null!=g?e.makeArray(g):[],g.unshift(u),j=e.event.special[r]||{

},!(j.trigger&&!1===j.trigger.apply(d,g))){
v=[[d,j.bindType||r]];
if(!s&&!j.noBubble&&!e.isWindow(d)){
p=j.delegateType||r;
l=Qb.test(p+r)?d:d.parentNode;
for(m=d;
l;
l=l.parentNode)v.push([l,p]),
m=l;
m===(d.ownerDocument||C)&&v.push([m.defaultView||m.parentWindow||b,p])
}for(p=0;
p<v.length&&!u.isPropagationStopped();
p++)l=v[p][0],u.type=v[p][1],(q=(e._data(l,"events")||{

})[u.type]&&e._data(l,"handle"))&&q.apply(l,g),(q=f&&l[f])&&e.acceptData(l)&&q.apply&&!1===q.apply(l,g)&&u.preventDefault();
return u.type=r,!s&&!u.isDefaultPrevented()&&(!j._default||!1===j._default.apply(d.ownerDocument,g))&&("click"!==r||!e.nodeName(d,"a"))&&e.acceptData(d)&&f&&d[r]&&("focus"!==r&&"blur"!==r||0!==u.target.offsetWidth)&&
!e.isWindow(d)&&(m=d[f],m&&(d[f]=null),e.event.triggered=r,d[r](),e.event.triggered=c,m&&(d[f]=m)),u.result
}
}else for(p in d=e.cache,d)d[p].events&&d[p].events[r]&&e.event.trigger(u,g,d[p].handle.elem,!0)
}
},dispatch:function(u){
u=e.event.fix(u||b.event);
var g,d,s,l,p,m,f=(e._data(this,"events")||{

})[u.type]||[],j=f.delegateCount,q=Z.call(arguments),r=!u.exclusive&&!u.namespace,v=e.event.special[u.type]||{

},n=[];
q[0]=u;
u.delegateTarget=this;
if(!(v.preDispatch&&!1===v.preDispatch.call(this,u))){
if(j&&
(!u.button||"click"!==u.type))for(d=u.target;
d!=this;
d=d.parentNode||this)if(!0!==d.disabled||"click"!==u.type){
l={

};
p=[];
for(g=0;
g<j;
g++)s=f[g],m=s.selector,l[m]===c&&(l[m]=s.needsContext?0<=e(m,this).index(d):e.find(m,this,null,[d]).length),l[m]&&p.push(s);
p.length&&n.push({
elem:d,matches:p
})
}f.length>j&&n.push({
elem:this,matches:f.slice(j)
});
for(g=0;
g<n.length&&!u.isPropagationStopped();
g++){
l=n[g];
u.currentTarget=l.elem;
for(d=0;
d<l.matches.length&&!u.isImmediatePropagationStopped();
d++)if(s=l.matches[d],
r||!u.namespace&&!s.namespace||u.namespace_re&&u.namespace_re.test(s.namespace))u.data=s.data,u.handleObj=s,s=((e.event.special[s.origType]||{

}).handle||s.handler).apply(l.elem,q),s!==c&&(u.result=s,!1===s&&(u.preventDefault(),u.stopPropagation()))
}return v.postDispatch&&v.postDispatch.call(this,u),u.result
}
},props:"attrChange attrName relatedNode srcElement altKey bubbles cancelable ctrlKey currentTarget eventPhase metaKey relatedTarget shiftKey target timeStamp view which".split(" "),fixHooks:{

},
keyHooks:{
props:["char","charCode","key","keyCode"],filter:function(b,g){
return null==b.which&&(b.which=null!=g.charCode?g.charCode:g.keyCode),b
}
},mouseHooks:{
props:"button buttons clientX clientY fromElement offsetX offsetY pageX pageY screenX screenY toElement".split(" "),filter:function(b,g){
var e,d,l,p=g.button,m=g.fromElement;
return null==b.pageX&&null!=g.clientX&&(e=b.target.ownerDocument||C,d=e.documentElement,l=e.body,b.pageX=g.clientX+(d&&d.scrollLeft||l&&l.scrollLeft||0)-(d&&d.clientLeft||
l&&l.clientLeft||0),b.pageY=g.clientY+(d&&d.scrollTop||l&&l.scrollTop||0)-(d&&d.clientTop||l&&l.clientTop||0)),!b.relatedTarget&&m&&(b.relatedTarget=m===b.target?g.toElement:m),!b.which&&p!==c&&(b.which=p&1?1:p&2?3:p&4?2:0),b
}
},fix:function(b){
if(b[e.expando])return b;
var g,c,d=b,l=e.event.fixHooks[b.type]||{

},p=l.props?this.props.concat(l.props):this.props;
b=e.Event(d);
for(g=p.length;
g;
)c=p[--g],b[c]=d[c];
return b.target||(b.target=d.srcElement||C),3===b.target.nodeType&&(b.target=b.target.parentNode),
b.metaKey=!!b.metaKey,l.filter?l.filter(b,d):b
},special:{
load:{
noBubble:!0
},focus:{
delegateType:"focusin"
},blur:{
delegateType:"focusout"
},beforeunload:{
setup:function(b,g,c){
e.isWindow(this)&&(this.onbeforeunload=c)
},teardown:function(b,g){
this.onbeforeunload===g&&(this.onbeforeunload=null)
}
}
},simulate:function(b,g,c,d){
b=e.extend(new e.Event,c,{
type:b,isSimulated:!0,originalEvent:{

}
});
d?e.event.trigger(b,null,g):e.event.dispatch.call(g,b);
b.isDefaultPrevented()&&c.preventDefault()
}
};
e.event.handle=
e.event.dispatch;
e.removeEvent=C.removeEventListener?function(b,g,c){
b.removeEventListener&&b.removeEventListener(g,c,!1)
}:function(b,g,c){
g="on"+g;
b.detachEvent&&("undefined"==typeof b[g]&&(b[g]=null),b.detachEvent(g,c))
};
e.Event=function(b,g){
if(this instanceof e.Event)b&&b.type?(this.originalEvent=b,this.type=b.type,this.isDefaultPrevented=b.defaultPrevented||!1===b.returnValue||b.getPreventDefault&&b.getPreventDefault()?n:j):this.type=b,g&&e.extend(this,g),this.timeStamp=b&&b.timeStamp||e.now(),
this[e.expando]=!0;
else return new e.Event(b,g)
};
e.Event.prototype={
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
},isDefaultPrevented:j,isPropagationStopped:j,isImmediatePropagationStopped:j
};

e.each({
mouseenter:"mouseover",mouseleave:"mouseout"
},function(b,g){
e.event.special[b]={
delegateType:g,bindType:g,handle:function(b){
var c,u=b.relatedTarget,d=b.handleObj;
if(!u||u!==this&&!e.contains(this,u))b.type=d.origType,c=d.handler.apply(this,arguments),b.type=g;
return c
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
var g=b.target;
if(this!==g||b.isSimulated||b.isTrigger||"radio"!==g.type&&"checkbox"!==g.type)return b.handleObj.handler.apply(this,arguments)
},teardown:function(){
return e.event.remove(this,"._change"),!db.test(this.nodeName)
}
});
e.support.focusinBubbles||e.each({
focus:"focusin",blur:"focusout"
},function(b,g){
var c=0,d=function(b){
e.event.simulate(g,b.target,e.event.fix(b),!0)
};
e.event.special[g]=
{
setup:function(){
0===c++&&C.addEventListener(b,d,!0)
},teardown:function(){
0===--c&&C.removeEventListener(b,d,!0)
}
}
});
e.fn.extend({
on:function(b,g,d,s,l){
var p,m;
if("object"==typeof b){
"string"!=typeof g&&(d=d||g,g=c);
for(m in b)this.on(m,g,d,b[m],l);
return this
}null==d&&null==s?(s=g,d=g=c):null==s&&("string"==typeof g?(s=d,d=c):(s=d,d=g,g=c));
if(!1===s)s=j;
else if(!s)return this;
return 1===l&&(p=s,s=function(b){
return e().off(b),p.apply(this,arguments)
},s.guid=p.guid||(p.guid=e.guid++)),this.each(function(){
e.event.add(this,
b,s,d,g)
})
},one:function(b,g,c,e){
return this.on(b,g,c,e,1)
},off:function(b,g,d){
var s,l;
if(b&&b.preventDefault&&b.handleObj)return s=b.handleObj,e(b.delegateTarget).off(s.namespace?s.origType+"."+s.namespace:s.origType,s.selector,s.handler),this;
if("object"==typeof b){
for(l in b)this.off(l,g,b[l]);
return this
}if(!1===g||"function"==typeof g)d=g,g=c;
return!1===d&&(d=j),this.each(function(){
e.event.remove(this,b,d,g)
})
},bind:function(b,g,c){
return this.on(b,null,g,c)
},unbind:function(b,g){
return this.off(b,
null,g)
},live:function(b,g,c){
return e(this.context).on(b,this.selector,g,c),this
},die:function(b,g){
return e(this.context).off(b,this.selector||"**",g),this
},delegate:function(b,g,c,e){
return this.on(g,b,c,e)
},undelegate:function(b,g,c){
return 1===arguments.length?this.off(b,"**"):this.off(g,b||"**",c)
},trigger:function(b,c){
return this.each(function(){
e.event.trigger(b,c,this)
})
},triggerHandler:function(b,c){
if(this[0])return e.event.trigger(b,c,this[0],!0)
},toggle:function(b){
var c=arguments,d=
b.guid||e.guid++,s=0,l=function(d){
var t=(e._data(this,"lastToggle"+b.guid)||0)%s;
return e._data(this,"lastToggle"+b.guid,t+1),d.preventDefault(),c[t].apply(this,arguments)||!1
};
for(l.guid=d;
s<c.length;
)c[s++].guid=d;
return this.click(l)
},hover:function(b,c){
return this.mouseenter(b).mouseleave(c||b)
}
});
e.each("blur focus focusin focusout load resize scroll unload click dblclick mousedown mouseup mousemove mouseover mouseout mouseenter mouseleave change select submit keydown keypress keyup error contextmenu".split(" "),
function(b,c){
e.fn[c]=function(b,u){
return null==u&&(u=b,b=null),0<arguments.length?this.on(c,null,b,u):this.trigger(c)
};
Tc.test(c)&&(e.event.fixHooks[c]=e.event.keyHooks);
Uc.test(c)&&(e.event.fixHooks[c]=e.event.mouseHooks)
});
var Vc=b,F=function(b,c,e,d){
e=e||[];
c=c||W;
var l,p,m,f,j=c.nodeType;
if(!b||"string"!=typeof b)return e;
if(1!==j&&9!==j)return[];
m=Ka(c);
if(!m&&!d&&(l=Wc.exec(b)))if(f=l[1])if(9===j){
p=c.getElementById(f);
if(!p||!p.parentNode)return e;
if(p.id===f)return e.push(p),e
}else{
if(c.ownerDocument&&
(p=c.ownerDocument.getElementById(f))&&Sb(c,p)&&p.id===f)return e.push(p),e
}else{
if(l[2])return oa.apply(e,pa.call(c.getElementsByTagName(b),0)),e;
if((f=l[3])&&Tb&&c.getElementsByClassName)return oa.apply(e,pa.call(c.getElementsByClassName(f),0)),e
}return eb(b.replace(La,"$1"),c,e,d,m)
},va=function(b){
return function(c){
return"input"===c.nodeName.toLowerCase()&&c.type===b
}
},Ub=function(b){
return function(c){
var e=c.nodeName.toLowerCase();
return("input"===e||"button"===e)&&c.type===b
}
},ia=function(b){
return X(function(c){
return c=
+c,X(function(e,d){
for(var l,p=b([],e.length,c),m=p.length;
m--;
)e[l=p[m]]&&(e[l]=!(d[l]=e[l]))
})
})
},Ma=function(b,c,e){
if(b===c)return e;
for(b=b.nextSibling;
b;
){
if(b===c)return-1;
b=b.nextSibling
}return 1
},Oa=function(b,c){
var e,d,l,p,m,f,j;
if(m=Vb[N][b])return c?0:m.slice(0);
m=b;
f=[];
for(j=G.preFilter;
m;
){
if(!e||(d=Xc.exec(m)))d&&(m=m.slice(d[0].length)),f.push(l=[]);
e=!1;
if(d=Yc.exec(m))l.push(e=new Wb(d.shift())),m=m.slice(e.length),e.type=d[0].replace(La," ");
for(p in G.filter)(d=Na[p].exec(m))&&
(!j[p]||(d=j[p](d,W,!0)))&&(l.push(e=new Wb(d.shift())),m=m.slice(e.length),e.type=p,e.matches=d);
if(!e)break
}return c?m.length:m?F.error(b):Vb(b,f).slice(0)
},gb=function(b,c,e){
var d=c.dir,l=e&&"parentNode"===c.dir,p=Zc++;
return c.first?function(c,g,e){
for(;
c=c[d];
)if(l||1===c.nodeType)return b(c,g,e)
}:function(c,g,e){
if(e)for(;
c=c[d];
){
if((l||1===c.nodeType)&&b(c,g,e))return c
}else for(var t,f=wa+" "+p+" ",j=f+fb;
c=c[d];
)if(l||1===c.nodeType){
if((t=c[N])===j)return c.sizset;
if("string"==typeof t&&
0===t.indexOf(f)){
if(c.sizset)return c
}else{
c[N]=j;
if(b(c,g,e))return c.sizset=!0,c;
c.sizset=!1
}
}
}
},hb=function(b){
return 1<b.length?function(c,e,d){
for(var l=b.length;
l--;
)if(!b[l](c,e,d))return!1;
return!0
}:b[0]
},Pa=function(b,c,e,d,l){
for(var p,m=[],f=0,j=b.length,q=null!=c;
f<j;
f++)if(p=b[f])if(!e||e(p,d,l))m.push(p),q&&c.push(f);
return m
},ib=function(b,c,e,d,l,p){
return d&&!d[N]&&(d=ib(d)),l&&!l[N]&&(l=ib(l,p)),X(function(m,p,f,j){
if(!m||!l){
var q,r,v=[],n=[],x=p.length;
if(!(r=m)){
r=c||"*";
var A=
f.nodeType?[f]:f,z=[];
q=0;
for(var B=A.length;
q<B;
q++)F(r,A[q],z,m);
r=z
}A=b&&(m||!c)?Pa(r,v,b,f,j):r;
z=e?l||(m?b:x||d)?[]:p:A;
e&&e(A,z,f,j);
if(d){
r=Pa(z,n);
d(r,[],f,j);
for(f=r.length;
f--;
)if(q=r[f])z[n[f]]=!(A[n[f]]=q)
}if(m)for(f=b&&z.length;
f--;
){
if(q=z[f])m[v[f]]=!(p[v[f]]=q)
}else z=Pa(z===p?z.splice(x,z.length):z),l?l(null,p,z,j):oa.apply(p,z)
}
})
},jb=function(b){
var c,e,d,l=b.length,p=G.relative[b[0].type];
e=p||G.relative[" "];
for(var m=p?1:0,f=gb(function(b){
return b===c
},e,!0),j=gb(function(b){
return-1<
Xb.call(c,b)
},e,!0),q=[function(b,u,e){
return!p&&(e||u!==Qa)||((c=u).nodeType?f(b,u,e):j(b,u,e))
}];
m<l;
m++)if(e=G.relative[b[m].type])q=[gb(hb(q),e)];
else{
e=G.filter[b[m].type].apply(null,b[m].matches);
if(e[N]){
for(d=++m;
d<l&&!G.relative[b[d].type];
d++);
return ib(1<m&&hb(q),1<m&&b.slice(0,m-1).join("").replace(La,"$1"),e,m<d&&jb(b.slice(m,d)),d<l&&jb(b=b.slice(d)),d<l&&b.join(""))
}q.push(e)
}return hb(q)
},eb=function(b,c,e,d,l){
var p,m,f,j,q=Oa(b);
if(!d&&1===q.length){
m=q[0]=q[0].slice(0);
if(2<m.length&&
"ID"===(f=m[0]).type&&9===c.nodeType&&!l&&G.relative[m[1].type]){
c=G.find.ID(f.matches[0].replace(ja,""),c,l)[0];
if(!c)return e;
b=b.slice(m.shift().length)
}for(p=Na.POS.test(b)?-1:m.length-1;
0<=p;
p--){
f=m[p];
if(G.relative[j=f.type])break;
if(j=G.find[j])if(d=j(f.matches[0].replace(ja,""),kb.test(m[0].type)&&c.parentNode||c,l)){
m.splice(p,1);
b=d.length&&m.join("");
if(!b)return oa.apply(e,pa.call(d,0)),e;
break
}
}
}return lb(b,q)(d,c,l,e,kb.test(b)),e
},Yb=function(){

},fb,mb,G,Ra,Ka,Sb,lb,nb,xa,Qa,Zb=!0,
N=("sizcache"+Math.random()).replace(".",""),Wb=String,W=Vc.document,V=W.documentElement,wa=0,Zc=0,$c=[].pop,oa=[].push,pa=[].slice,Xb=[].indexOf||function(b){
for(var c=0,e=this.length;
c<e;
c++)if(this[c]===b)return c;
return-1
},X=function(b,c){
return b[N]=null==c||c,b
},ob=function(){
var b={

},c=[];
return X(function(e,d){
return c.push(e)>G.cacheLength&&delete b[c.shift()],b[e]=d
},b)
},$b=ob(),Vb=ob(),ac=ob(),bc="\\[[\\x20\\t\\r\\n\\f]*((?:\\\\.|[-\\w]|[^\\x00-\\xa0])+)[\\x20\\t\\r\\n\\f]*(?:([*^$|!~]?=)[\\x20\\t\\r\\n\\f]*(?:(['\"])((?:\\\\.|[^\\\\])*?)\\3|("+
"(?:\\\\.|[-\\w]|[^\\x00-\\xa0])+".replace("w","w#")+")|)|)[\\x20\\t\\r\\n\\f]*\\]",pb=":((?:\\\\.|[-\\w]|[^\\x00-\\xa0])+)(?:\\((?:(['\"])((?:\\\\.|[^\\\\])*?)\\2|([^()[\\]]*|(?:(?:"+bc+")|[^:]|\\\\.)*|.*))\\)|)",La=/^[\x20\t\r\n\f]+|((?:^|[^\\])(?:\\.)*)[\x20\t\r\n\f]+$/g,Xc=/^[\x20\t\r\n\f]*,[\x20\t\r\n\f]*/,Yc=/^[\x20\t\r\n\f]*([\x20\t\r\n\f>+~])[\x20\t\r\n\f]*/,ad=RegExp(pb),Wc=/^(?:#([\w\-]+)|(\w+)|\.([\w\-]+))$/,kb=/[\x20\t\r\n\f]*[+~]/,bd=/h\d/i,cd=/input|select|textarea|button/i,ja=/\\(?!\\)/g,
Na={
ID:/^#((?:\\.|[-\w]|[^\x00-\xa0])+)/,CLASS:/^\.((?:\\.|[-\w]|[^\x00-\xa0])+)/,NAME:/^\[name=['"]?((?:\\.|[-\w]|[^\x00-\xa0])+)['"]?\]/,TAG:RegExp("^("+"(?:\\\\.|[-\\w]|[^\\x00-\\xa0])+".replace("w","w*")+")"),ATTR:RegExp("^"+bc),PSEUDO:RegExp("^"+pb),POS:/:(even|odd|eq|gt|lt|nth|first|last)(?:\([\x20\t\r\n\f]*((?:-\d)?\d*)[\x20\t\r\n\f]*\)|)(?=[^-]|$)/i,CHILD:RegExp("^:(only|nth|first|last)-child(?:\\([\\x20\\t\\r\\n\\f]*(even|odd|(([+-]|)(\\d*)n|)[\\x20\\t\\r\\n\\f]*(?:([+-]|)[\\x20\\t\\r\\n\\f]*(\\d+)|))[\\x20\\t\\r\\n\\f]*\\)|)",
"i"),needsContext:RegExp("^[\\x20\\t\\r\\n\\f]*[>+~]|:(even|odd|eq|gt|lt|nth|first|last)(?:\\([\\x20\\t\\r\\n\\f]*((?:-\\d)?\\d*)[\\x20\\t\\r\\n\\f]*\\)|)(?=[^-]|$)","i")
},ca=function(b){
var c=W.createElement("div");
try{
return b(c)
}catch(e){
return!1
}finally{

}
},dd=ca(function(b){
return b.appendChild(W.createComment("")),!b.getElementsByTagName("*").length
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
b.id=N+0;
b.innerHTML="<a name='"+N+"'></a><div name='"+N+"'></div>";
V.insertBefore(b,V.firstChild);
var c=W.getElementsByName&&
W.getElementsByName(N).length===2+W.getElementsByName(N+0).length;
return mb=!W.getElementById(N),V.removeChild(b),c
});
try{
pa.call(V.childNodes,0)[0].nodeType
}catch(Qd){
pa=function(b){
for(var c,e=[];
c=this[b];
b++)e.push(c);
return e
}
}F.matches=function(b,c){
return F(b,null,null,c)
};
F.matchesSelector=function(b,c){
return 0<F(c,null,null,[b]).length
};
Ra=F.getText=function(b){
var c,e="",d=0;
if(c=b.nodeType)if(1===c||9===c||11===c){
if("string"==typeof b.textContent)return b.textContent;
for(b=b.firstChild;
b;
b=
b.nextSibling)e+=Ra(b)
}else{
if(3===c||4===c)return b.nodeValue
}else for(;
c=b[d];
d++)e+=Ra(c);
return e
};
Ka=F.isXML=function(b){
return(b=b&&(b.ownerDocument||b).documentElement)?"HTML"!==b.nodeName:!1
};
Sb=F.contains=V.contains?function(b,c){
var e=9===b.nodeType?b.documentElement:b,d=c&&c.parentNode;
return b===d||!(!d||!(1===d.nodeType&&e.contains&&e.contains(d)))
}:V.compareDocumentPosition?function(b,c){
return c&&!!(b.compareDocumentPosition(c)&16)
}:function(b,c){
for(;
c=c.parentNode;
)if(c===b)return!0;

return!1
};
F.attr=function(b,c){
var e,d=Ka(b);
return d||(c=c.toLowerCase()),(e=G.attrHandle[c])?e(b):d||fd?b.getAttribute(c):(e=b.getAttributeNode(c),e?"boolean"==typeof b[c]?b[c]?c:null:e.specified?e.value:null:null)
};
G=F.selectors={
cacheLength:50,createPseudo:X,match:Na,attrHandle:ed?{

}:{
href:function(b){
return b.getAttribute("href",2)
},type:function(b){
return b.getAttribute("type")
}
},find:{
ID:mb?function(b,c,e){
if("undefined"!==typeof c.getElementById&&!e)return(b=c.getElementById(b))&&b.parentNode?
[b]:[]
}:function(b,c,e){
if("undefined"!==typeof c.getElementById&&!e)return(c=c.getElementById(b))?c.id===b||"undefined"!==typeof c.getAttributeNode&&c.getAttributeNode("id").value===b?[c]:void 0:[]
},TAG:dd?function(b,c){
if("undefined"!==typeof c.getElementsByTagName)return c.getElementsByTagName(b)
}:function(b,c){
var e=c.getElementsByTagName(b);
if("*"===b){
for(var d,l=[],f=0;
d=e[f];
f++)1===d.nodeType&&l.push(d);
return l
}return e
},NAME:gd&&function(b,c){
if("undefined"!==typeof c.getElementsByName)return c.getElementsByName(name)
},
CLASS:Tb&&function(b,c,e){
if("undefined"!==typeof c.getElementsByClassName&&!e)return c.getElementsByClassName(b)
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
var c,e;
if(Na.CHILD.test(b[0]))return null;
if(b[3])b[2]=b[3];
else if(c=b[4])ad.test(c)&&(e=Oa(c,!0))&&(e=c.indexOf(")",c.length-e)-c.length)&&(c=c.slice(0,e),b[0]=b[0].slice(0,e)),b[2]=c;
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
var c=$b[N][b];
return c||(c=$b(b,RegExp("(^|[\\x20\\t\\r\\n\\f])"+b+"([\\x20\\t\\r\\n\\f]|$)"))),function(b){
return c.test(b.className||"undefined"!==typeof b.getAttribute&&b.getAttribute("class")||"")
}
},ATTR:function(b,c,e){
return function(d){
d=F.attr(d,b);
return null==d?"!="===c:c?(d+="","="===
c?d===e:"!="===c?d!==e:"^="===c?e&&0===d.indexOf(e):"*="===c?e&&-1<d.indexOf(e):"$="===c?e&&d.substr(d.length-e.length)===e:"~="===c?-1<(" "+d+" ").indexOf(e):"|="===c?d===e||d.substr(0,e.length+1)===e+"-":!1):!0
}
},CHILD:function(b,c,e,d){
return"nth"===b?function(b){
var c,g;
c=b.parentNode;
if(1===e&&0===d)return!0;
if(c){
g=0;
for(c=c.firstChild;
c&&!(1===c.nodeType&&(g++,b===c));
c=c.nextSibling);

}return g-=d,g===e||0===g%e&&0<=g/e
}:function(c){
var g=c;
switch(b){
case "only":case "first":for(;
g=g.previousSibling;
)if(1===
g.nodeType)return!1;
if("first"===b)return!0;
g=c;
case "last":for(;
g=g.nextSibling;
)if(1===g.nodeType)return!1;
return!0
}
}
},PSEUDO:function(b,c){
var e,d=G.pseudos[b]||G.setFilters[b.toLowerCase()]||F.error("unsupported pseudo: "+b);
return d[N]?d(c):1<d.length?(e=[b,b,"",c],G.setFilters.hasOwnProperty(b.toLowerCase())?X(function(b,e){
for(var u,l=d(b,c),t=l.length;
t--;
)u=Xb.call(b,l[t]),b[u]=!(e[u]=l[t])
}):function(b){
return d(b,0,e)
}):d
}
},pseudos:{
not:X(function(b){
var c=[],e=[],d=lb(b.replace(La,"$1"));

return d[N]?X(function(b,c,g,e){
e=d(b,null,e,[]);
for(var u=b.length;
u--;
)if(g=e[u])b[u]=!(c[u]=g)
}):function(b,u,l){
return c[0]=b,d(c,null,l,e),!e.pop()
}
}),has:X(function(b){
return function(c){
return 0<F(b,c).length
}
}),contains:X(function(b){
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
return!G.pseudos.empty(b)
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
var c,e;
return"input"===b.nodeName.toLowerCase()&&"text"===(c=b.type)&&(null==(e=b.getAttribute("type"))||e.toLowerCase()===c)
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
c,e){
return[0>e?e+c:e]
}),even:ia(function(b,c){
for(var e=0;
e<c;
e+=2)b.push(e);
return b
}),odd:ia(function(b,c){
for(var e=1;
e<c;
e+=2)b.push(e);
return b
}),lt:ia(function(b,c,e){
for(c=0>e?e+c:e;
0<=--c;
)b.push(c);
return b
}),gt:ia(function(b,c,e){
for(e=0>e?e+c:e;
++e<c;
)b.push(e);
return b
})
}
};
nb=V.compareDocumentPosition?function(b,c){
return b===c?(xa=!0,0):(!b.compareDocumentPosition||!c.compareDocumentPosition?b.compareDocumentPosition:b.compareDocumentPosition(c)&4)?-1:1
}:function(b,c){
if(b===c)return xa=
!0,0;
if(b.sourceIndex&&c.sourceIndex)return b.sourceIndex-c.sourceIndex;
var e,d,l=[],f=[];
e=b.parentNode;
d=c.parentNode;
var m=e;
if(e===d)return Ma(b,c);
if(!e)return-1;
if(!d)return 1;
for(;
m;
)l.unshift(m),m=m.parentNode;
for(m=d;
m;
)f.unshift(m),m=m.parentNode;
e=l.length;
d=f.length;
for(m=0;
m<e&&m<d;
m++)if(l[m]!==f[m])return Ma(l[m],f[m]);
return m===e?Ma(b,f[m],-1):Ma(l[m],c,1)
};
[0,0].sort(nb);
Zb=!xa;
F.uniqueSort=function(b){
var c,e=1;
xa=Zb;
b.sort(nb);
if(xa)for(;
c=b[e];
e++)c===b[e-1]&&b.splice(e--,1);

return b
};
F.error=function(b){
throw Error("Syntax error, unrecognized expression: "+b);

};
lb=F.compile=function(b,c){
var e,d=[],l=[],f=ac[N][b];
if(!f){
c||(c=Oa(b));
for(e=c.length;
e--;
)f=jb(c[e]),f[N]?d.push(f):l.push(f);
var m=0<d.length,j=0<l.length,q=function(b,c,e,g,u){
var f,t,p=[],r=0,v="0",n=b&&[],x=null!=u,z=Qa,A=b||j&&G.find.TAG("*",u&&c.parentNode||c),B=wa+=null==z?1:Math.E;
for(x&&(Qa=c!==W&&c,fb=q.el);
null!=(u=A[v]);
v++){
if(j&&u){
for(f=0;
t=l[f];
f++)if(t(u,c,e)){
g.push(u);
break
}x&&(wa=B,fb=
++q.el)
}m&&((u=!t&&u)&&r--,b&&n.push(u))
}r+=v;
if(m&&v!==r){
for(f=0;
t=d[f];
f++)t(n,p,c,e);
if(b){
if(0<r)for(;
v--;
)!n[v]&&!p[v]&&(p[v]=$c.call(g));
p=Pa(p)
}oa.apply(g,p);
x&&!b&&0<p.length&&1<r+d.length&&F.uniqueSort(g)
}return x&&(wa=B,Qa=z),n
};
e=(q.el=0,m?X(q):q);
f=ac(b,e)
}return f
};
if(W.querySelectorAll){
var cc,hd=eb,id=/'|\\/g,jd=/\=[\x20\t\r\n\f]*([^'"\]]*)[\x20\t\r\n\f]*\]/g,Y=[":focus"],Sa=[":active",":focus"],Ta=V.matchesSelector||V.mozMatchesSelector||V.webkitMatchesSelector||V.oMatchesSelector||
V.msMatchesSelector;
ca(function(b){
b.innerHTML="<select><option selected=''></option></select>";
b.querySelectorAll("[selected]").length||Y.push("\\[[\\x20\\t\\r\\n\\f]*(?:checked|disabled|ismap|multiple|readonly|selected|value)");
b.querySelectorAll(":checked").length||Y.push(":checked")
});
ca(function(b){
b.innerHTML="<p test=''></p>";
b.querySelectorAll("[test^='']").length&&Y.push("[*^$]=[\\x20\\t\\r\\n\\f]*(?:\"\"|'')");
b.innerHTML="<input type='hidden'/>";
b.querySelectorAll(":enabled").length||Y.push(":enabled",
":disabled")
});
Y=RegExp(Y.join("|"));
eb=function(b,c,e,d,l){
if(!d&&!l&&(!Y||!Y.test(b))){
var f,m,j=!0,q=N;
m=c;
f=9===c.nodeType&&b;
if(1===c.nodeType&&"object"!==c.nodeName.toLowerCase()){
f=Oa(b);
(j=c.getAttribute("id"))?q=j.replace(id,"\\$&"):c.setAttribute("id",q);
q="[id='"+q+"'] ";
for(m=f.length;
m--;
)f[m]=q+f[m].join("");
m=kb.test(b)&&c.parentNode||c;
f=f.join(",")
}if(f)try{
return oa.apply(e,pa.call(m.querySelectorAll(f),0)),e
}catch(r){

}finally{
j||c.removeAttribute("id")
}
}return hd(b,c,e,d,l)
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
if(!Ka(b)&&!Sa.test(c)&&(!Y||!Y.test(c)))try{
var e=Ta.call(b,c);
if(e||cc||b.document&&11!==b.document.nodeType)return e
}catch(d){

}return 0<F(c,null,null,[b]).length
})
}G.pseudos.nth=G.pseudos.eq;
G.filters=Yb.prototype=G.pseudos;
G.setFilters=new Yb;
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
var c,d,l,f,p,m,j=this;
if("string"!=typeof b)return e(b).filter(function(){
c=0;
for(d=j.length;
c<d;
c++)if(e.contains(j[c],this))return!0
});
m=this.pushStack("","find",b);
c=0;
for(d=this.length;
c<d;
c++)if(l=m.length,e.find(b,this[c],m),0<c)for(f=l;
f<m.length;
f++)for(p=
0;
p<l;
p++)if(m[p]===m[f]){
m.splice(f--,1);
break
}return m
},has:function(b){
var c,d=e(b,this),l=d.length;
return this.filter(function(){
for(c=0;
c<l;
c++)if(e.contains(this,d[c]))return!0
})
},not:function(b){
return this.pushStack(x(this,b,!1),"not",b)
},filter:function(b){
return this.pushStack(x(this,b,!0),"filter",b)
},is:function(b){
return!!b&&("string"==typeof b?dc.test(b)?0<=e(b,this.context).index(this[0]):0<e.filter(b,this).length:0<this.filter(b).length)
},closest:function(b,c){
for(var d,l=0,f=this.length,
p=[],m=dc.test(b)||"string"!=typeof b?e(b,c||this.context):0;
l<f;
l++)for(d=this[l];
d&&d.ownerDocument&&d!==c&&11!==d.nodeType;
){
if(m?-1<m.index(d):e.find.matchesSelector(d,b)){
p.push(d);
break
}d=d.parentNode
}return p=1<p.length?e.unique(p):p,this.pushStack(p,"closest",b)
},index:function(b){
return b?"string"==typeof b?e.inArray(this[0],e(b)):e.inArray(b.jquery?b[0]:b,this):this[0]&&this[0].parentNode?this.prevAll().length:-1
},add:function(b,c){
var d="string"==typeof b?e(b,c):e.makeArray(b&&b.nodeType?
[b]:b),l=e.merge(this.get(),d);
return this.pushStack(y(d[0])||y(l[0])?l:e.unique(l))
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
return r(b,"nextSibling")
},prev:function(b){
return r(b,"previousSibling")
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
e.fn[b]=function(d,l){
var f=e.map(this,c,d);
return kd.test(b)||
(l=d),l&&"string"==typeof l&&(f=e.filter(l,f)),f=1<this.length&&!md[b]?e.unique(f):f,1<this.length&&ld.test(b)&&(f=f.reverse()),this.pushStack(f,b,Z.call(arguments).join(","))
}
});
e.extend({
filter:function(b,c,d){
return d&&(b=":not("+b+")"),1===c.length?e.find.matchesSelector(c[0],b)?[c[0]]:[]:e.find.matches(b,c)
},dir:function(b,d,l){
var f=[];
for(b=b[d];
b&&9!==b.nodeType&&(l===c||1!==b.nodeType||!e(b).is(l));
)1===b.nodeType&&f.push(b),b=b[d];
return f
},sibling:function(b,c){
for(var e=[];
b;
b=b.nextSibling)1===
b.nodeType&&b!==c&&e.push(b);
return e
}
});
var wb="abbr|article|aside|audio|bdi|canvas|data|datalist|details|figcaption|figure|footer|header|hgroup|mark|meter|nav|output|progress|section|summary|time|video",nd=/ jQuery\d+="(?:null|\d+)"/g,qb=/^\s+/,ec=/<(?!area|br|col|embed|hr|img|input|link|meta|param)(([\w:]+)[^>]*)\/>/gi,fc=/<([\w:]+)/,od=/<tbody/i,pd=/<|&#?\w+;
/,qd=/<(?:script|style|link)/i,rd=/<(?:script|object|embed|option|style)/i,rb=RegExp("<(?:"+wb+")[\\s/>]","i"),xb=/^(?:checkbox|radio)$/,
gc=/checked\s*(?:[^=]|=\s*.checked.)/i,sd=/\/(java|ecma)script/i,td=/^\s*<!(?:\[CDATA\[|\-\-)|[\]\-]{
2
}>\s*$/g,U={
option:[1,"<select multiple='multiple'>","</select>"],legend:[1,"<fieldset>","</fieldset>"],thead:[1,"<table>","</table>"],tr:[2,"<table><tbody>","</tbody></table>"],td:[3,"<table><tbody><tr>","</tr></tbody></table>"],col:[2,"<table><tbody></tbody><colgroup>","</colgroup></table>"],area:[1,"<map>","</map>"],_default:[0,"",""]
},hc=A(C),sb=hc.appendChild(C.createElement("div"));
U.optgroup=
U.option;
U.tbody=U.tfoot=U.colgroup=U.caption=U.thead;
U.th=U.td;
e.support.htmlSerialize||(U._default=[1,"X<div>","</div>"]);
e.fn.extend({
text:function(b){
return e.access(this,function(b){
return b===c?e.text(this):this.empty().append((this[0]&&this[0].ownerDocument||C).createTextNode(b))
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
if(!y(this[0]))return this.domManip(arguments,!1,function(b){
this.parentNode.insertBefore(b,this)
});
if(arguments.length){
var b=e.clean(arguments);
return this.pushStack(e.merge(b,
this),"before",this.selector)
}
},after:function(){
if(!y(this[0]))return this.domManip(arguments,!1,function(b){
this.parentNode.insertBefore(b,this.nextSibling)
});
if(arguments.length){
var b=e.clean(arguments);
return this.pushStack(e.merge(this,b),"after",this.selector)
}
},remove:function(b,c){
for(var d,l=0;
null!=(d=this[l]);
l++)if(!b||e.filter(b,[d]).length)!c&&1===d.nodeType&&(e.cleanData(d.getElementsByTagName("*")),e.cleanData([d])),d.parentNode&&d.parentNode.removeChild(d);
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

},l=0,u=this.length;
if(b===c)return 1===d.nodeType?d.innerHTML.replace(nd,""):c;
if("string"==typeof b&&!qd.test(b)&&(e.support.htmlSerialize||!rb.test(b))&&(e.support.leadingWhitespace||!qb.test(b))&&
!U[(fc.exec(b)||["",""])[1].toLowerCase()]){
b=b.replace(ec,"<$1></$2>");
try{
for(;
l<u;
l++)d=this[l]||{

},1===d.nodeType&&(e.cleanData(d.getElementsByTagName("*")),d.innerHTML=b);
d=0
}catch(f){

}
}d&&this.empty().append(b)
},null,b,arguments.length)
},replaceWith:function(b){
return y(this[0])?this.length?this.pushStack(e(e.isFunction(b)?b():b),"replaceWith",b):this:e.isFunction(b)?this.each(function(c){
var d=e(this),l=d.html();
d.replaceWith(b.call(this,c,l))
}):("string"!=typeof b&&(b=e(b).detach()),this.each(function(){
var c=
this.nextSibling,d=this.parentNode;
e(this).remove();
c?e(c).before(b):e(d).append(b)
}))
},detach:function(b){
return this.remove(b,!0)
},domManip:function(b,d,l){
b=[].concat.apply([],b);
var f,j,p,m=0,q=b[0],r=[],v=this.length;
if(!e.support.checkClone&&1<v&&"string"==typeof q&&gc.test(q))return this.each(function(){
e(this).domManip(b,d,l)
});
if(e.isFunction(q))return this.each(function(f){
var m=e(this);
b[0]=q.call(this,f,d?m.html():c);
m.domManip(b,d,l)
});
if(this[0]){
f=e.buildFragment(b,this,r);
p=f.fragment;

j=p.firstChild;
1===p.childNodes.length&&(p=j);
if(j){
d=d&&e.nodeName(j,"tr");
for(f=f.cacheable||v-1;
m<v;
m++)l.call(d&&e.nodeName(this[m],"table")?this[m].getElementsByTagName("tbody")[0]||this[m].appendChild(this[m].ownerDocument.createElement("tbody")):this[m],m===f?p:e.clone(p,!0,!0))
}p=j=null;
r.length&&e.each(r,function(b,c){
c.src?e.ajax?e.ajax({
url:c.src,type:"GET",dataType:"script",async:!1,global:!1,"throws":!0
}):e.error("no ajax"):e.globalEval((c.text||c.textContent||c.innerHTML||"").replace(td,
""));
c.parentNode&&c.parentNode.removeChild(c)
})
}return this
}
});
e.buildFragment=function(b,d,l){
var f,j,p,m=b[0];
return d=d||C,d=!d.nodeType&&d[0]||d,d=d.ownerDocument||d,1===b.length&&"string"==typeof m&&512>m.length&&d===C&&"<"===m.charAt(0)&&!rd.test(m)&&(e.support.checkClone||!gc.test(m))&&(e.support.html5Clone||!rb.test(m))&&(j=!0,f=e.fragments[m],p=f!==c),f||(f=d.createDocumentFragment(),e.clean(b,d,f,l),j&&(e.fragments[m]=p&&f)),{
fragment:f,cacheable:j
}
};
e.fragments={

};
e.each({
appendTo:"append",
prependTo:"prepend",insertBefore:"before",insertAfter:"after",replaceAll:"replaceWith"
},function(b,c){
e.fn[b]=function(d){
var l,f=0,j=[];
d=e(d);
var m=d.length;
l=1===this.length&&this[0].parentNode;
if((null==l||l&&11===l.nodeType&&1===l.childNodes.length)&&1===m)return d[c](this[0]),this;
for(;
f<m;
f++)l=(0<f?this.clone(!0):this).get(),e(d[f])[c](l),j=j.concat(l);
return this.pushStack(j,b,d.selector)
}
});
e.extend({
clone:function(b,c,d){
var f,j,p,m;
e.support.html5Clone||e.isXMLDoc(b)||!rb.test("<"+b.nodeName+
">")?m=b.cloneNode(!0):(sb.innerHTML=b.outerHTML,sb.removeChild(m=sb.firstChild));
if((!e.support.noCloneEvent||!e.support.noCloneChecked)&&(1===b.nodeType||11===b.nodeType)&&!e.isXMLDoc(b)){
l(b,m);
f=q(b);
j=q(m);
for(p=0;
f[p];
++p)j[p]&&l(f[p],j[p])
}if(c&&(B(b,m),d)){
f=q(b);
j=q(m);
for(p=0;
f[p];
++p)B(f[p],j[p])
}return m
},clean:function(b,c,d,l){
var f,j,m,q,r,n,x,z=c===C&&hc,B=[];
if(!c||"undefined"==typeof c.createDocumentFragment)c=C;
for(f=0;
null!=(m=b[f]);
f++)if("number"==typeof m&&(m+=""),m){
if("string"==
typeof m)if(pd.test(m)){
z=z||A(c);
n=c.createElement("div");
z.appendChild(n);
m=m.replace(ec,"<$1></$2>");
j=(fc.exec(m)||["",""])[1].toLowerCase();
q=U[j]||U._default;
r=q[0];
for(n.innerHTML=q[1]+m+q[2];
r--;
)n=n.lastChild;
if(!e.support.tbody){
r=od.test(m);
q="table"===j&&!r?n.firstChild&&n.firstChild.childNodes:"<table>"===q[1]&&!r?n.childNodes:[];
for(j=q.length-1;
0<=j;
--j)e.nodeName(q[j],"tbody")&&!q[j].childNodes.length&&q[j].parentNode.removeChild(q[j])
}!e.support.leadingWhitespace&&qb.test(m)&&n.insertBefore(c.createTextNode(qb.exec(m)[0]),
n.firstChild);
m=n.childNodes;
n.parentNode.removeChild(n)
}else m=c.createTextNode(m);
m.nodeType?B.push(m):e.merge(B,m)
}n&&(m=n=z=null);
if(!e.support.appendChecked)for(f=0;
null!=(m=B[f]);
f++)e.nodeName(m,"input")?v(m):"undefined"!=typeof m.getElementsByTagName&&e.grep(m.getElementsByTagName("input"),v);
if(d){
b=function(b){
if(!b.type||sd.test(b.type))return l?l.push(b.parentNode?b.parentNode.removeChild(b):b):d.appendChild(b)
};
for(f=0;
null!=(m=B[f]);
f++)if(!e.nodeName(m,"script")||!b(m))d.appendChild(m),
"undefined"!=typeof m.getElementsByTagName&&(x=e.grep(e.merge([],m.getElementsByTagName("script")),b),B.splice.apply(B,[f+1,0].concat(x)),f+=x.length)
}return B
},cleanData:function(b,c){
for(var d,l,f,j,m=0,q=e.expando,r=e.cache,v=e.support.deleteExpando,n=e.event.special;
null!=(f=b[m]);
m++)if(c||e.acceptData(f))if(d=(l=f[q])&&r[l]){
if(d.events)for(j in d.events)n[j]?e.event.remove(f,j):e.removeEvent(f,j,d.handle);
r[l]&&(delete r[l],v?delete f[q]:f.removeAttribute?f.removeAttribute(q):f[q]=null,e.deletedIds.push(l))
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
function b(c,e){
return new b.fn.init(c,
e)
}e.extend(!0,b,this);
b.superclass=this;
b.fn=b.prototype=this();
b.fn.constructor=b;
b.sub=this.sub;
b.fn.init=function(d,l){
return l&&l instanceof e&&!(l instanceof b)&&(l=b(l)),e.fn.init.call(this,d,l,c)
};
b.fn.init.prototype=b.fn;
var c=b(C);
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
return e.access(this,function(b,d,g){
return g!==c?e.style(b,d,g):e.css(b,d)
},b,d,1<arguments.length)
},show:function(){
return L(this,!0)
},hide:function(){
return L(this)
},toggle:function(b,c){
var d="boolean"==typeof b;
return e.isFunction(b)&&e.isFunction(c)?zd.apply(this,arguments):this.each(function(){
(d?b:M(this))?e(this).show():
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
},style:function(b,d,l,f){
if(b&&!(3===b.nodeType||8===b.nodeType||!b.style)){
var j,p,m,q=e.camelCase(d),r=b.style;
d=e.cssProps[q]||(e.cssProps[q]=z(r,q));
m=e.cssHooks[d]||e.cssHooks[q];
if(l===c)return m&&"get"in m&&(j=m.get(b,
!1,f))!==c?j:r[d];
p=typeof l;
"string"===p&&(j=xd.exec(l))&&(l=(j[1]+1)*j[2]+parseFloat(e.css(b,d)),p="number");
if(!(null==l||"number"===p&&isNaN(l)))if("number"===p&&!e.cssNumber[q]&&(l+="px"),!m||!("set"in m)||(l=m.set(b,l,f))!==c)try{
r[d]=l
}catch(v){

}
}
},css:function(b,d,l,f){
var j,p,m,q=e.camelCase(d);
return d=e.cssProps[q]||(e.cssProps[q]=z(b.style,q)),m=e.cssHooks[d]||e.cssHooks[q],m&&"get"in m&&(j=m.get(b,!0,f)),j===c&&(j=Q(b,d)),"normal"===j&&d in jc&&(j=jc[d]),l||f!==c?(p=parseFloat(j),l||
e.isNumeric(p)?p||0:j):j
},swap:function(b,c,d){
var e,l={

};
for(e in c)l[e]=b.style[e],b.style[e]=c[e];
d=d.call(b);
for(e in c)b.style[e]=l[e];
return d
}
});
b.getComputedStyle?Q=function(c,d){
var l,f,j,p,m=b.getComputedStyle(c,null),q=c.style;
return m&&(l=m[d],""===l&&!e.contains(c.ownerDocument,c)&&(l=e.style(c,d)),ya.test(l)&&ic.test(d)&&(f=q.width,j=q.minWidth,p=q.maxWidth,q.minWidth=q.maxWidth=q.width=l,l=m.width,q.width=f,q.minWidth=j,q.maxWidth=p)),l
}:C.documentElement.currentStyle&&(Q=function(b,
c){
var d,e,l=b.currentStyle&&b.currentStyle[c],f=b.style;
return null==l&&f&&f[c]&&(l=f[c]),ya.test(l)&&!vd.test(c)&&(d=f.left,e=b.runtimeStyle&&b.runtimeStyle.left,e&&(b.runtimeStyle.left=b.currentStyle.left),f.left="fontSize"===c?"1em":l,l=f.pixelLeft+"px",f.left=d,e&&(b.runtimeStyle.left=e)),""===l?"auto":l
});
e.each(["height","width"],function(b,c){
e.cssHooks[c]={
get:function(b,d,l){
if(d)return 0===b.offsetWidth&&wd.test(Q(b,"display"))?e.swap(b,yd,function(){
return K(b,c,l)
}):K(b,c,l)
},set:function(b,
d,l){
return E(b,d,l?Xa(b,c,l,e.support.boxSizing&&"border-box"===e.css(b,"boxSizing")):0)
}
}
});
e.support.opacity||(e.cssHooks.opacity={
get:function(b,c){
return ud.test((c&&b.currentStyle?b.currentStyle.filter:b.style.filter)||"")?0.01*parseFloat(RegExp.$1)+"":c?"1":""
},set:function(b,c){
var d=b.style,l=b.currentStyle,f=e.isNumeric(c)?"alpha(opacity="+100*c+")":"",j=l&&l.filter||d.filter||"";
d.zoom=1;
if(!(1<=c&&""===e.trim(j.replace(tb,""))&&d.removeAttribute&&(d.removeAttribute("filter"),l&&!l.filter)))d.filter=
tb.test(j)?j.replace(tb,f):j+" "+f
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
var l=Q(b,c);
return ya.test(l)?e(b).position()[c]+"px":l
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
var e="string"==typeof d?d.split(" "):[d],l={

};
for(d=0;
4>d;
d++)l[b+ea[d]+c]=e[d]||e[d-2]||e[0];
return l
}
};
ic.test(b)||(e.cssHooks[b+c].set=E)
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
var l,f=[],j=function(b,c){
c=e.isFunction(c)?c():null==c?"":c;
f[f.length]=encodeURIComponent(b)+"="+encodeURIComponent(c)
};
d===c&&(d=e.ajaxSettings&&e.ajaxSettings.traditional);
if(e.isArray(b)||b.jquery&&!e.isPlainObject(b))e.each(b,function(){
j(this.name,this.value)
});
else for(l in b)P(l,b[l],d,j);
return f.join("&").replace(Ad,"+")
};
var qa,ka,Dd=/#.*$/,Ed=/^(.*?):[ \t]*([^\r\n]*)\r?$/mg,Fd=/^(?:GET|HEAD)$/,Gd=/^\/\//,lc=/\?/,Hd=/<script\b[^<]*(?:(?!<\/script>)<[^<]*)*<\/script>/gi,
Id=/([?&])_=[^&]*/,mc=/^([\w\+\.\-]+:)(?:\/\/([^\/?#:]*)(?::(\d+)|)|)/,nc=e.fn.load,Za={

},oc={

},pc=["*/"]+["*"];
try{
ka=yc.href
}catch(Rd){
ka=C.createElement("a"),ka.href="",ka=ka.href
}qa=mc.exec(ka.toLowerCase())||[];
e.fn.load=function(b,d,l){
if("string"!=typeof b&&nc)return nc.apply(this,arguments);
if(!this.length)return this;
var f,j,q,m=this,r=b.indexOf(" ");
return 0<=r&&(f=b.slice(r,b.length),b=b.slice(0,r)),e.isFunction(d)?(l=d,d=c):d&&"object"==typeof d&&(j="POST"),e.ajax({
url:b,type:j,dataType:"html",
data:d,complete:function(b,c){
l&&m.each(l,q||[b.responseText,c,b])
}
}).done(function(b){
q=arguments;
m.html(f?e("<div>").append(b.replace(Hd,"")).find(f):b)
}),this
};
e.each("ajaxStart ajaxStop ajaxComplete ajaxError ajaxSuccess ajaxSend".split(" "),function(b,c){
e.fn[c]=function(b){
return this.on(c,b)
}
});
e.each(["get","post"],function(b,d){
e[d]=function(b,l,f,j){
return e.isFunction(l)&&(j=j||f,f=l,l=c),e.ajax({
type:d,url:b,data:l,success:f,dataType:j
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
function l(b,d,g,u){
var q,p,v,t,x,E=d;
if(2!==F){
F=2;
r&&clearTimeout(r);
m=c;
j=u||"";
H.readyState=0<b?4:0;
if(g){
t=z;
u=H;
var L,R,aa,K,I=t.contents,G=t.dataTypes,P=t.responseFields;
for(R in P)R in g&&(u[P[R]]=g[R]);
for(;
"*"===G[0];
)G.shift(),
L===c&&(L=t.mimeType||u.getResponseHeader("content-type"));
if(L)for(R in I)if(I[R]&&I[R].test(L)){
G.unshift(R);
break
}if(G[0]in g)aa=G[0];
else{
for(R in g){
if(!G[0]||t.converters[R+" "+G[0]]){
aa=R;
break
}K||(K=R)
}aa=aa||K
}t=g=aa?(aa!==G[0]&&G.unshift(aa),g[aa]):void 0
}if(200<=b&&300>b||304===b)if(z.ifModified&&(x=H.getResponseHeader("Last-Modified"),x&&(e.lastModified[f]=x),x=H.getResponseHeader("Etag"),x&&(e.etag[f]=x)),304===b)E="notmodified",q=!0;
else{
var J;
a:{
q=z;
p=t;
var N,E=q.dataTypes.slice();

g=E[0];
L={

};
R=0;
q.dataFilter&&(p=q.dataFilter(p,q.dataType));
if(E[1])for(J in q.converters)L[J.toLowerCase()]=q.converters[J];
for(;
v=E[++R];
)if("*"!==v){
if("*"!==g&&g!==v){
J=L[g+" "+v]||L["* "+v];
if(!J)for(N in L)if(x=N.split(" "),x[1]===v&&(J=L[g+" "+x[0]]||L["* "+x[0]])){
!0===J?J=L[N]:!0!==L[N]&&(v=x[0],E.splice(R--,0,v));
break
}if(!0!==J)if(J&&q["throws"])p=J(p);
else try{
p=J(p)
}catch(O){
J={
state:"parsererror",error:J?O:"No conversion from "+g+" to "+v
};
break a
}
}g=v
}J={
state:"success",data:p
}
}q=
J;
E=q.state;
p=q.data;
v=q.error;
q=!v
}else if(v=E,!E||b)E="error",0>b&&(b=0);
H.status=b;
H.statusText=(d||E)+"";
q?y.resolveWith(A,[p,E,H]):y.rejectWith(A,[H,E,v]);
H.statusCode(C);
C=c;
n&&B.trigger("ajax"+(q?"Success":"Error"),[H,z,q?p:v]);
M.fireWith(A,[H,E]);
n&&(B.trigger("ajaxComplete",[H,z]),--e.active||e.event.trigger("ajaxStop"))
}
}"object"==typeof b&&(d=b,b=c);
d=d||{

};
var f,j,q,m,r,v,n,x,z=e.ajaxSetup({

},d),A=z.context||z,B=A!==z&&(A.nodeType||A instanceof e)?e(A):e.event,y=e.Deferred(),M=e.Callbacks("once memory"),
C=z.statusCode||{

},E={

},L={

},F=0,K="canceled",H={
readyState:0,setRequestHeader:function(b,c){
if(!F){
var d=b.toLowerCase();
b=L[d]=L[d]||b;
E[b]=c
}return this
},getAllResponseHeaders:function(){
return 2===F?j:null
},getResponseHeader:function(b){
var d;
if(2===F){
if(!q)for(q={

};
d=Ed.exec(j);
)q[d[1].toLowerCase()]=d[2];
d=q[b.toLowerCase()]
}return d===c?null:d
},overrideMimeType:function(b){
return F||(z.mimeType=b),this
},abort:function(b){
return b=b||K,m&&m.abort(b),l(0,b),this
}
};
y.promise(H);
H.success=H.done;

H.error=H.fail;
H.complete=M.add;
H.statusCode=function(b){
if(b){
var c;
if(2>F)for(c in b)C[c]=[C[c],b[c]];
else c=b[H.status],H.always(c)
}return this
};
z.url=((b||z.url)+"").replace(Dd,"").replace(Gd,qa[1]+"//");
z.dataTypes=e.trim(z.dataType||"*").toLowerCase().split(fa);
null==z.crossDomain&&(v=mc.exec(z.url.toLowerCase())||!1,z.crossDomain=v&&v.join(":")+(v[3]?"":"http:"===v[1]?80:443)!==qa.join(":")+(qa[3]?"":"http:"===qa[1]?80:443));
z.data&&z.processData&&"string"!=typeof z.data&&(z.data=e.param(z.data,
z.traditional));
na(Za,z,d,H);
if(2===F)return H;
n=z.global;
z.type=z.type.toUpperCase();
z.hasContent=!Fd.test(z.type);
n&&0===e.active++&&e.event.trigger("ajaxStart");
if(!z.hasContent&&(z.data&&(z.url+=(lc.test(z.url)?"&":"?")+z.data,delete z.data),f=z.url,!1===z.cache)){
v=e.now();
var I=z.url.replace(Id,"$1_="+v);
z.url=I+(I===z.url?(lc.test(z.url)?"&":"?")+"_="+v:"")
}(z.data&&z.hasContent&&!1!==z.contentType||d.contentType)&&H.setRequestHeader("Content-Type",z.contentType);
z.ifModified&&(f=f||z.url,
e.lastModified[f]&&H.setRequestHeader("If-Modified-Since",e.lastModified[f]),e.etag[f]&&H.setRequestHeader("If-None-Match",e.etag[f]));
H.setRequestHeader("Accept",z.dataTypes[0]&&z.accepts[z.dataTypes[0]]?z.accepts[z.dataTypes[0]]+("*"!==z.dataTypes[0]?", "+pc+";
 q=0.01":""):z.accepts["*"]);
for(x in z.headers)H.setRequestHeader(x,z.headers[x]);
if(!z.beforeSend||!1!==z.beforeSend.call(A,H,z)&&2!==F){
K="abort";
for(x in{
success:1,error:1,complete:1
})H[x](z[x]);
if(m=na(oc,z,d,H)){
H.readyState=1;
n&&B.trigger("ajaxSend",
[H,z]);
z.async&&0<z.timeout&&(r=setTimeout(function(){
H.abort("timeout")
},z.timeout));
try{
F=1,m.send(E,l)
}catch(G){
if(2>F)l(-1,G);
else throw G;

}
}else l(-1,"No Transport");
return H
}return H.abort()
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
e.ajaxPrefilter("json jsonp",function(d,g,l){
var f,j,q,m=d.data,r=d.url,v=!1!==d.jsonp,n=v&&Va.test(r),
z=v&&!n&&"string"==typeof m&&!(d.contentType||"").indexOf("application/x-www-form-urlencoded")&&Va.test(m);
if("jsonp"===d.dataTypes[0]||n||z)return f=d.jsonpCallback=e.isFunction(d.jsonpCallback)?d.jsonpCallback():d.jsonpCallback,j=b[f],n?d.url=r.replace(Va,"$1"+f):z?d.data=m.replace(Va,"$1"+f):v&&(d.url+=(Jd.test(r)?"&":"?")+d.jsonp+"="+f),d.converters["script json"]=function(){
return q||e.error(f+" was not called"),q[0]
},d.dataTypes[0]="json",b[f]=function(){
q=arguments
},l.always(function(){
b[f]=
j;
d[f]&&(d.jsonpCallback=g.jsonpCallback,qc.push(f));
q&&e.isFunction(j)&&j(q[0]);
q=j=c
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
C.head||C.getElementsByTagName("head")[0]||C.documentElement;
return{
send:function(l,f){
d=C.createElement("script");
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
var g;
return{
send:function(l,f){
var j,q,m=d.xhr();
d.username?m.open(d.type,d.url,d.async,d.username,d.password):m.open(d.type,d.url,d.async);
if(d.xhrFields)for(q in d.xhrFields)m[q]=
d.xhrFields[q];
d.mimeType&&m.overrideMimeType&&m.overrideMimeType(d.mimeType);
!d.crossDomain&&!l["X-Requested-With"]&&(l["X-Requested-With"]="XMLHttpRequest");
try{
for(q in l)m.setRequestHeader(q,l[q])
}catch(r){

}m.send(d.hasContent&&d.data||null);
g=function(b,l){
var q,p,r,v,t;
try{
if(g&&(l||4===m.readyState))if(g=c,j&&(m.onreadystatechange=e.noop,ub&&delete ra[j]),l)4!==m.readyState&&m.abort();
else{
q=m.status;
r=m.getAllResponseHeaders();
v={

};
(t=m.responseXML)&&t.documentElement&&(v.xml=t);
try{
v.text=
m.responseText
}catch(n){

}try{
p=m.statusText
}catch(z){
p=""
}!q&&d.isLocal&&!d.crossDomain?q=v.text?200:404:1223===q&&(q=204)
}
}catch(x){
l||f(-1,x)
}v&&f(q,p,v,r)
};
d.async?4===m.readyState?setTimeout(g,0):(j=++Ld,ub&&(ra||(ra={

},e(b).unload(ub)),ra[j]=g),m.onreadystatechange=g):g()
},abort:function(){
g&&g(0,1)
}
}
}
});
var Aa,Wa,Md=/^(?:toggle|show|hide)$/,Nd=RegExp("^(?:([-+])=|)("+Ea+")([a-z%]*)$","i"),Od=/queueHooks$/,Ba=[function(b,c,d){
var l,f,j,m,q,r,v=this,n=b.style,z={

},x=[],A=b.nodeType&&M(b);
d.queue||
(q=e._queueHooks(b,"fx"),null==q.unqueued&&(q.unqueued=0,r=q.empty.fire,q.empty.fire=function(){
q.unqueued||r()
}),q.unqueued++,v.always(function(){
v.always(function(){
q.unqueued--;
e.queue(b,"fx").length||q.empty.fire()
})
}));
1===b.nodeType&&("height"in c||"width"in c)&&(d.overflow=[n.overflow,n.overflowX,n.overflowY],"inline"===e.css(b,"display")&&"none"===e.css(b,"float")&&(!e.support.inlineBlockNeedsLayout||"inline"===J(b.nodeName)?n.display="inline-block":n.zoom=1));
d.overflow&&(n.overflow="hidden",
e.support.shrinkWrapBlocks||v.done(function(){
n.overflow=d.overflow[0];
n.overflowX=d.overflow[1];
n.overflowY=d.overflow[2]
}));
for(l in c)f=c[l],Md.exec(f)&&(delete c[l],f!==(A?"hide":"show")&&x.push(l));
if(f=x.length){
j=e._data(b,"fxshow")||e._data(b,"fxshow",{

});
A?e(b).show():v.done(function(){
e(b).hide()
});
v.done(function(){
var c;
e.removeData(b,"fxshow",!0);
for(c in z)e.style(b,c,z[c])
});
for(l=0;
l<f;
l++)c=x[l],m=v.createTween(c,A?j[c]:0),z[c]=j[c]||e.style(b,c),c in j||(j[c]=m.start,A&&(m.end=m.start,
m.start="width"===c||"height"===c?1:0))
}
}],ta={
"*":[function(b,c){
var d,l,f=this.createTween(b,c),j=Nd.exec(c),q=f.cur(),r=+q||0,v=1,n=20;
if(j){
d=+j[2];
l=j[3]||(e.cssNumber[b]?"":"px");
if("px"!==l&&r){
r=e.css(f.elem,b,!0)||d||1;
do v=v||".5",r/=v,e.style(f.elem,b,r+l);
while(v!==(v=f.cur()/q)&&1!==v&&--n)
}f.unit=l;
f.start=r;
f.end=j[1]?r+(j[1]+1)*d:d
}return f
}]
};
e.Animation=e.extend(Bb,{
tweener:function(b,c){
e.isFunction(b)?(c=b,b=["*"]):b=b.split(" ");
for(var d,l=0,f=b.length;
l<f;
l++)d=b[l],ta[d]=ta[d]||
[],ta[d].unshift(c)
},prefilter:function(b,c){
c?Ba.unshift(b):Ba.push(b)
}
});
e.Tween=S;
S.prototype={
constructor:S,init:function(b,c,d,l,f,j){
this.elem=b;
this.prop=d;
this.easing=f||"swing";
this.options=c;
this.start=this.now=this.cur();
this.end=l;
this.unit=j||(e.cssNumber[d]?"":"px")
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
e.fn[c]=function(l,f,j){
return null==l||"boolean"==typeof l||!b&&e.isFunction(l)&&e.isFunction(f)?d.apply(this,arguments):this.animate(Ca(c,!0),l,f,j)
}
});
e.fn.extend({
fadeTo:function(b,c,d,e){
return this.filter(M).css("opacity",
0).show().end().animate({
opacity:c
},b,d,e)
},animate:function(b,c,d,l){
var f=e.isEmptyObject(b),j=e.speed(c,d,l);
c=function(){
var c=Bb(this,e.extend({

},b),j);
f&&c.stop(!0)
};
return f||!1===j.queue?this.each(c):this.queue(j.queue,c)
},stop:function(b,d,l){
var f=function(b){
var c=b.stop;
delete b.stop;
c(l)
};
return"string"!=typeof b&&(l=d,d=b,b=c),d&&!1!==b&&this.queue(b||"fx",[]),this.each(function(){
var c=!0,d=null!=b&&b+"queueHooks",g=e.timers,j=e._data(this);
if(d)j[d]&&j[d].stop&&f(j[d]);
else for(d in j)j[d]&&
j[d].stop&&Od.test(d)&&f(j[d]);
for(d=g.length;
d--;
)g[d].elem===this&&(null==b||g[d].queue===b)&&(g[d].anim.stop(l),c=!1,g.splice(d,1));
(c||!l)&&e.dequeue(this,b)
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
var l=b&&"object"==typeof b?e.extend({

},b):{
complete:d||!d&&c||e.isFunction(b)&&b,duration:b,
easing:d&&c||c&&!e.isFunction(c)&&c
};
l.duration=e.fx.off?0:"number"==typeof l.duration?l.duration:l.duration in e.fx.speeds?e.fx.speeds[l.duration]:e.fx.speeds._default;
if(null==l.queue||!0===l.queue)l.queue="fx";
return l.old=l.complete,l.complete=function(){
e.isFunction(l.old)&&l.old.call(this);
l.queue&&e.dequeue(this,l.queue)
},l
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
var d,l,f,j,q,m,r,v={
top:0,left:0
},n=this[0],z=n&&n.ownerDocument;
if(z)return(l=z.body)===n?e.offset.bodyOffset(n):(d=z.documentElement,e.contains(d,n)?("undefined"!=typeof n.getBoundingClientRect&&(v=n.getBoundingClientRect()),f=Cb(z),j=d.clientTop||l.clientTop||0,q=d.clientLeft||l.clientLeft||0,m=f.pageYOffset||d.scrollTop,r=f.pageXOffset||d.scrollLeft,{
top:v.top+m-j,left:v.left+r-q
}):v)
};
e.offset={
bodyOffset:function(b){
var c=b.offsetTop,
d=b.offsetLeft;
return e.support.doesNotIncludeMarginInBodyOffset&&(c+=parseFloat(e.css(b,"marginTop"))||0,d+=parseFloat(e.css(b,"marginLeft"))||0),{
top:c,left:d
}
},setOffset:function(b,c,d){
var l=e.css(b,"position");
"static"===l&&(b.style.position="relative");
var f=e(b),j=f.offset(),q=e.css(b,"top"),r=e.css(b,"left"),v={

},n={

},z,x;
("absolute"===l||"fixed"===l)&&-1<e.inArray("auto",[q,r])?(n=f.position(),z=n.top,x=n.left):(z=parseFloat(q)||0,x=parseFloat(r)||0);
e.isFunction(c)&&(c=c.call(b,d,j));
null!=
c.top&&(v.top=c.top-j.top+z);
null!=c.left&&(v.left=c.left-j.left+x);
"using"in c?c.using.call(b,v):f.css(v)
}
};
e.fn.extend({
position:function(){
if(this[0]){
var b=this[0],c=this.offsetParent(),d=this.offset(),l=rc.test(c[0].nodeName)?{
top:0,left:0
}:c.offset();
return d.top-=parseFloat(e.css(b,"marginTop"))||0,d.left-=parseFloat(e.css(b,"marginLeft"))||0,l.top+=parseFloat(e.css(c[0],"borderTopWidth"))||0,l.left+=parseFloat(e.css(c[0],"borderLeftWidth"))||0,{
top:d.top-l.top,left:d.left-l.left
}
}
},offsetParent:function(){
return this.map(function(){
for(var b=
this.offsetParent||C.body;
b&&!rc.test(b.nodeName)&&"static"===e.css(b,"position");
)b=b.offsetParent;
return b||C.body
})
}
});
e.each({
scrollLeft:"pageXOffset",scrollTop:"pageYOffset"
},function(b,d){
var l=/Y/.test(d);
e.fn[b]=function(f){
return e.access(this,function(b,f,j){
var q=Cb(b);
if(j===c)return q?d in q?q[d]:q.document.documentElement[f]:b[f];
q?q.scrollTo(l?e(q).scrollLeft():j,l?j:e(q).scrollTop()):b[f]=j
},b,f,arguments.length,null)
}
});
e.each({
Height:"height",Width:"width"
},function(b,d){
e.each({
padding:"inner"+
b,content:d,"":"outer"+b
},function(l,f){
e.fn[f]=function(f,j){
var q=arguments.length&&(l||"boolean"!=typeof f),v=l||(!0===f||!0===j?"margin":"border");
return e.access(this,function(d,l,g){
var f;
return e.isWindow(d)?d.document.documentElement["client"+b]:9===d.nodeType?(f=d.documentElement,Math.max(d.body["scroll"+b],f["scroll"+b],d.body["offset"+b],f["offset"+b],f["client"+b])):g===c?e.css(d,l,g,v):e.style(d,l,g,v)
},d,q?f:c,q,null)
}
})
});
b.jQuery=b.$=e;
"function"==typeof define&&define.amd&&define.amd.jQuery&&
define("jquery",[],function(){
return e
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
var b=window.chrome,d=navigator.userAgent.indexOf("wv"),f=navigator.userAgent.indexOf("SamsungBrowser");
-1<navigator.userAgent.indexOf("Chrome")&&null==c&&-1>=d&&-1>=f?ig.ua.mobile&&null!==b&&void 0!==b&&$(window)&&(c=document.getElementById("scrollDown"),c.src="media/graphics/orientate/scroll_down.png",c.style.height="40%",c.style.width="20%",c.style.backgroundColor="rgba(11,156,49,0.4)",0==window.orientation&&$("#scrollDown").hide(),
90==Math.abs(window.orientation)&&(c=document.body.offsetHeight,c<minHeight&&(minHeight=c),c=portraitMode?document.getElementById("orientate"):document.getElementById("game"),b=document.getElementById("tempdiv"),c=c.clientHeight+b.clientHeight,console.log(c+","+minHeight),c>minHeight?$("#scrollDown").hide():$("#scrollDown").show()),$(window).on("orientationchange",function(){
0==window.orientation&&$("#scrollDown").hide();
Math.abs(window.orientation);
$("#scrollDown").show();
0==window.orientation&&
$("#scrollDown").hide()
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
}var mousewheelevt=/Firefox/i.test(navigator.userAgent)?"DOMMouseScroll":"mousewheel";

document.addEventListener&&document.addEventListener(mousewheelevt,function(b){
b=window.event||b;
0<(b.detail?-120*b.detail:b.wheelDelta)?ig.game.moveUp():ig.game.moveDown()
},!1);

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
var j=function(c){
b.__addToManager(c)
};

this.context.addEventListener("canplaythrough",j,!0);
window.setTimeout(function(){
b.context.removeEventListener("canplaythrough",j,!0);
j("timeout")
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
var c,d=this.settings.flashMediaElement,f,j={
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
j.movie=d+"?x="+(Date.now?Date.now():+new Date);
j.flashvars=b.join("&amp;
");
for(f in j)b=document.createElement("param"),b.setAttribute("name",f),b.setAttribute("value",j[f]),n.appendChild(b);
c.outerHTML=n.outerHTML;
this.context=document.getElementById("jukebox-flashstream-"+this.id)
}else{
c=
document.createElement("embed");
c.id="jukebox-flashstream-"+this.id;
c.setAttribute("type","application/x-shockwave-flash");
c.setAttribute("width","100");
c.setAttribute("height","100");
j.play=!1;
j.loop=!1;
j.src=d+"?x="+(Date.now?Date.now():+new Date);
for(f in j)c.setAttribute(f,j[f]);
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
for(var j in d)if(f>=d[j].start&&f<=
d[j].end){
b=j;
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
d,f,j=0,n=c.length;
j<n;
j++)if(f=c[j].e,c[j].m.length&&"object"===typeof c[j].m)for(var y=0,r=c[j].m.length;
y<r;
y++)if(d=c[j].m[y],""!==b.canPlayType(d)){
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
}catch(x){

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
for(var j in c)d[j]=c[j];
d.autoplay=!1;
j=new jukebox.Player(d,b);
j.isClone=!0;
j.wasReady=!1;
return this.__clones[j.id]=j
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
var f=b[c],j=f.match(/\.([^\.]*)$/)[1];

if(j&&this.codecs[j])return f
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

},c=null,d=!0,f=!1;
if("undefined"!==typeof AudioContext)c=new AudioContext;
else if("undefined"!==typeof webkitAudioContext)c=new webkitAudioContext;
else if("undefined"!==typeof Audio){
d=!1;
try{
new Audio
}catch(j){
f=!0
}
}else d=!1,f=!0;
if(d){
var n="undefined"===typeof c.createGain?c.createGainNode():c.createGain();
n.gain.value=1;
n.connect(c.destination)
}var y=function(){
this._volume=1;
this._muted=!1;
this.usingWebAudio=d;
this.noAudio=f;
this._howls=[]
};
y.prototype={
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
!1===this._howls[c]._webAudio)for(var f=0;
f<this._howls[c]._audioNode.length;
f++)this._howls[c]._audioNode[f].muted=b
}
};
var r=new y,y=null;
if(!f)var y=new Audio,x={
mp3:!!y.canPlayType("audio/mpeg;
").replace(/^no$/,""),opus:!!y.canPlayType('audio/ogg;
 codecs="opus"').replace(/^no$/,""),ogg:!!y.canPlayType('audio/ogg;
 codecs="vorbis"').replace(/^no$/,""),wav:!!y.canPlayType('audio/wav;
 codecs="1"').replace(/^no$/,""),m4a:!!(y.canPlayType("audio/x-m4a;
")||y.canPlayType("audio/aac;
")).replace(/^no$/,
""),mp4:!!(y.canPlayType("audio/x-mp4;
")||y.canPlayType("audio/aac;
")).replace(/^no$/,""),weba:!!y.canPlayType('audio/webm;
 codecs="vorbis"').replace(/^no$/,"")
};
var A=function(b){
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
r._howls.push(this);
this.load()
};
A.prototype={
load:function(){
var d=this,j=null;
if(!f){
for(var v=0;
v<d._urls.length;
v++){
var n,A;
if(d._format)n=d._format;
else if(A=d._urls[v].toLowerCase().split("?")[0],n=
(n=A.match(/.+\.([^?]+)(\?|$)/))&&2<=n.length?n:A.match(/data\:audio\/([^?]+);
/))n=n[1];
else{
d.on("loaderror");
return
}if(x[n]){
j=d._urls[v];
break
}
}if(j){
d._src=j;
if(d._webAudio){
var y=j;
if(y in b)d._duration=b[y].duration,B(d);
else{
var E=new XMLHttpRequest;
E.open("GET",y,!0);
E.responseType="arraybuffer";
E.onload=function(){
c.decodeAudioData(E.response,function(c){
c&&(b[y]=c,B(d,c))
},function(){
d.on("loaderror")
})
};
E.onerror=function(){
d._webAudio&&(d._buffer=!0,d._webAudio=!1,d._audioNode=[],delete d._gainNode,
d.load())
};
try{
E.send()
}catch(Xa){
E.onerror()
}
}
}else{
var K=new Audio;
d._audioNode.push(K);
K.src=j;
K._pos=0;
K.preload="auto";
K.volume=r._muted?0:d._volume*r.volume();
b[j]=d;
var J=function(){
d._duration=Math.ceil(10*K.duration)/10;
0===Object.getOwnPropertyNames(d._sprite).length&&(d._sprite={
_default:[0,1E3*d._duration]
});
d._loaded||(d._loaded=!0,d.on("load"));
d._autoplay&&d.play();
K.removeEventListener("canplaythrough",J,!1)
};
K.addEventListener("canplaythrough",J,!1);
K.load()
}return d
}
}d.on("loaderror")
},
urls:function(b){
return b?(this.stop(),this._urls="string"===typeof b?[b]:b,this._loaded=!1,this.load(),this):this._urls
},play:function(d,f){
var j=this;
"function"===typeof d&&(f=d);
if(!d||"function"===typeof d)d="_default";
if(!j._loaded)return j.on("load",function(){
j.play(d,f)
}),j;
if(!j._sprite[d])return"function"===typeof f&&f(),j;
j._inactiveNode(function(n){
n._sprite=d;
var x=0<n._pos?n._pos:j._sprite[d][0]/1E3,A=j._sprite[d][1]/1E3-n._pos,B=!(!j._loop&&!j._sprite[d][2]),y="string"===typeof f?f:
Math.round(Date.now()*Math.random())+"",K,J={
id:y,sprite:d,loop:B
};
K=setTimeout(function(){
!j._webAudio&&B&&j.stop(J.id,J.timer).play(d,J.id);
j._webAudio&&!B&&(j._nodeById(J.id).paused=!0,j._nodeById(J.id)._pos=0);
!j._webAudio&&!B&&j.stop(J.id,J.timer);
j.on("end",y)
},1E3*A);
j._onendTimer.push(K);
J.timer=j._onendTimer[j._onendTimer.length-1];
if(j._webAudio){
K=j._sprite[d][0]/1E3;
var P=j._sprite[d][1]/1E3;
n.id=y;
n.paused=!1;
K=[B,K,P];
P=j._nodeById(y);
P.bufferSource=c.createBufferSource();
P.bufferSource.buffer=
b[j._src];
P.bufferSource.connect(P.panner);
P.bufferSource.loop=K[0];
K[0]&&(P.bufferSource.loopStart=K[1],P.bufferSource.loopEnd=K[1]+K[2]);
P.bufferSource.playbackRate.value=j._rate;
j._playStart=c.currentTime;
n.gain.value=j._volume;
"undefined"===typeof n.bufferSource.start?n.bufferSource.noteGrainOn(0,x,A):n.bufferSource.start(0,x,A)
}else if(4===n.readyState)n.id=y,n.currentTime=x,n.muted=r._muted,n.volume=j._volume*r.volume(),setTimeout(function(){
n.play()
},0);
else{
j._clearEndTimer(K);
var za=d,na=
f,sa=function(){
j.play(za,na);
n.removeEventListener("canplaythrough",sa,!1)
};
n.addEventListener("canplaythrough",sa,!1);
return j
}j.on("play");
"function"===typeof f&&f(y);
return j
});
return j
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
b*r.volume());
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
var j=d?f._nodeById(d):f._activeNode();
if(j)return 0<=b?(f.pause(d),j._pos=b,f.play(j._sprite,d),f):f._webAudio?j._pos+(c.currentTime-f._playStart):j.currentTime;
if(0<=b)return f;

for(j=0;
j<f._audioNode.length;
j++)if(f._audioNode[j].paused&&4===f._audioNode[j].readyState)return f._webAudio?f._audioNode[j]._pos:f._audioNode[j].currentTime
},pos3d:function(b,c,d,f){
var j=this;
c="undefined"===typeof c||!c?0:c;
d="undefined"===typeof d||!d?-0.5:d;
if(!j._loaded)return j.on("play",function(){
j.pos3d(b,c,d,f)
}),j;
if(0<=b||0>b){
if(j._webAudio){
var r=f?j._nodeById(f):j._activeNode();
r&&(j._pos3d=[b,c,d],r.panner.setPosition(b,c,d))
}
}else return j._pos3d;
return j
},fade:function(b,c,d,
f,j){
var r=this,n=Math.abs(b-c),x=b>c?"down":"up",n=n/0.01,A=d/n;
if(!r._loaded)return r.on("load",function(){
r.fade(b,c,d,f,j)
}),r;
r.volume(b,j);
for(var B=1;
B<=n;
B++)(function(){
var b=Math.round(1E3*(r._volume+("up"===x?0.01:-0.01)*B))/1E3;
setTimeout(function(){
r.volume(b,j);
b===c&&f&&f()
},A*B)
})()
},fadeIn:function(b,c,d){
return this.volume(0).play().fade(0,b,c,d)
},fadeOut:function(b,c,d,f){
var j=this;
return j.fade(j._volume,b,c,function(){
d&&d();
j.pause(f);
j.on("end")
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
b[d].connect(n);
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
for(var d=this["_on"+b],f=c.toString(),j=0;
j<d.length;
j++)if(f===d[j].toString()){
d.splice(j,1);
break
}return this
},unload:function(){
for(var c=this._audioNode,d=0;
d<this._audioNode.length;
d++)c[d].paused||this.stop(c[d].id),this._webAudio?c[d].disconnect(0):c[d].src="";
c=r._howls.indexOf(this);
null!==c&&0<=c&&r._howls.splice(c,1);
delete b[this._src]
}
};
if(d)var B=function(b,c){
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
Howler:r,Howl:A
}
});
"undefined"!==typeof exports&&(exports.Howler=r,exports.Howl=A);
window.Howler=r;
window.Howl=A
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
if("function"!==typeof this)throw new TypeError("Function.prototype.bind - what is trying to be bound is not callable");
var c=Array.prototype.slice.call(arguments,1),d=this,f=function(){

},j=function(){
return d.apply(this instanceof f&&b?
this:b,c.concat(Array.prototype.slice.call(arguments)))
};
f.prototype=this.prototype;
j.prototype=new f;
return j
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
if(b instanceof Array)for(var c=[],d=0,f=b.length;
d<f;
d++)c[d]=ig.copy(b[d]);
else for(d in c={

},b)c[d]=ig.copy(b[d]);
return c
},merge:function(b,c){
for(var d in c){
var f=c[d];
if("object"!=typeof f||f instanceof HTMLElement||f instanceof ig.Class||null===f)b[d]=f;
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
b[c]="undefined"!==typeof b.imageSmoothingEnabled?b["ms"+f]=b["moz"+f]=b["o"+f]=d:b["ms"+f]=b["moz"+f]=b["webkit"+f]=b["o"+f]=d
},getVendorAttribute:function(b,c){
var d=c.charAt(0).toUpperCase()+c.substr(1);
return"undefined"!==typeof b.imageSmoothingEnabled?b[c]||b["ms"+d]||b["moz"+d]||b["o"+d]:b[c]||b["ms"+d]||b["moz"+d]||b["webkit"+d]||b["o"+d]
},normalizeVendorAttribute:function(b,
c){
var d=ig.getVendorAttribute(b,c);
!b[c]&&d&&(b[c]=d)
},getImagePixels:function(b,c,d,f,j){
var q=ig.$new("canvas");
q.width=b.width;
q.height=b.height;
var n=q.getContext("2d");
ig.System.SCALE.CRISP(q,n);
var z=ig.getVendorAttribute(n,"backingStorePixelRatio")||1;
ig.normalizeVendorAttribute(n,"getImageDataHD");
var y=b.width/z,L=b.height/z;
q.width=Math.ceil(y);
q.height=Math.ceil(L);
n.drawImage(b,0,0,y,L);
return 1===z?n.getImageData(c,d,f,j):n.getImageDataHD(c,d,f,j)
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
var d=ig.prefix+ig.lib+b.replace(/\./g,"/")+".js"+ig.nocache,f=ig.$new("script");
f.type="text/javascript";
f.src=d;
f.onload=function(){
ig._waitForOnload--;
ig._execModules()
};
f.onerror=function(){
throw"Failed to load module "+b+" at "+d+" required from "+c;

};
ig.$("head")[0].appendChild(f)
},_execModules:function(){
for(var b=!1,c=
0;
c<ig._loadQueue.length;
c++){
for(var d=ig._loadQueue[c],f=!0,j=0;
j<d.requires.length;
j++){
var q=d.requires[j];
ig.modules[q]?ig.modules[q].loaded||(f=!1):(f=!1,ig._loadScript(q,d.name))
}f&&d.body&&(ig._loadQueue.splice(c,1),d.loaded=!0,d.body(),b=!0,c--)
}if(b)ig._execModules();
else if(!ig.baked&&0==ig._waitForOnload&&0!=ig._loadQueue.length){
b=[];
for(c=0;
c<ig._loadQueue.length;
c++){
f=[];
q=ig._loadQueue[c].requires;
for(j=0;
j<q.length;
j++)d=ig.modules[q[j]],(!d||!d.loaded)&&f.push(q[j]);
b.push(ig._loadQueue[c].name+
" (requires: "+f.join(", ")+")")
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
b.ig.setAnimation=function(f,j){
var n=c++;
d[n]=!0;
var y=function(){
d[n]&&(b.requestAnimationFrame(y,j),f())
};
b.requestAnimationFrame(y,j);
return n
};
b.ig.clearAnimation=function(b){
delete d[b]
}
}else b.ig.setAnimation=function(c){
return b.setInterval(c,1E3/60)
},b.ig.clearAnimation=function(c){
b.clearInterval(c)
};
var f=!1,j=/xyz/.test(function(){
xyz
})?/\bparent\b/:/.*/,n=0;
b.ig.Class=function(){

};
var y=function(b){
var c=this.prototype,d={

},f;
for(f in b)"function"==
typeof b[f]&&"function"==typeof c[f]&&j.test(b[f])?(d[f]=c[f],c[f]=function(b,c){
return function(){
var f=this.parent;
this.parent=d[b];
var j=c.apply(this,arguments);
this.parent=f;
return j
}
}(f,b[f])):c[f]=b[f]
};
b.ig.Class.extend=function(c){
function d(){
if(!f){
if(this.staticInstantiate){
var b=this.staticInstantiate.apply(this,arguments);
if(b)return b
}for(var c in this)"object"==typeof this[c]&&(this[c]=ig.copy(this[c]));
this.init&&this.init.apply(this,arguments)
}return this
}var A=this.prototype;
f=!0;

var B=new this;
f=!1;
for(var l in c)B[l]="function"==typeof c[l]&&"function"==typeof A[l]&&j.test(c[l])?function(b,c){
return function(){
var d=this.parent;
this.parent=A[b];
var f=c.apply(this,arguments);
this.parent=d;
return f
}
}(l,c[l]):c[l];
d.prototype=B;
d.prototype.constructor=d;
d.extend=b.ig.Class.extend;
d.inject=y;
d.classId=B.classId=++n;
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
this.height),d=this.width*b,f=this.height*b,j=ig.$new("canvas");
j.width=d;
j.height=f;
for(var n=j.getContext("2d"),y=n.getImageData(0,0,d,f),r=0;
r<f;
r++)for(var x=0;
x<d;
x++){
var A=4*(Math.floor(r/b)*this.width+Math.floor(x/b)),B=4*(r*d+x);
y.data[B]=c.data[A];
y.data[B+1]=c.data[A+1];
y.data[B+2]=c.data[A+2];
y.data[B+3]=c.data[A+3]
}n.putImageData(y,0,0);
this.data=j
},draw:function(b,c,d,f,j,n){
if(this.loaded){
var y=ig.system.scale;
j=(j?j:this.width)*y;
n=(n?n:this.height)*y;
ig.system.context.drawImage(this.data,
d?d*y:0,f?f*y:0,j,n,ig.system.getDrawPos(b),ig.system.getDrawPos(c),j,n);
ig.Image.drawCount++
}
},drawTile:function(b,c,d,f,j,n,y){
j=j?j:f;
if(this.loaded&&!(f>this.width||j>this.height)){
var r=ig.system.scale,x=Math.floor(f*r),A=Math.floor(j*r),B=n?-1:1,l=y?-1:1;
if(n||y)ig.system.context.save(),ig.system.context.scale(B,l);
ig.system.context.drawImage(this.data,Math.floor(d*f)%this.width*r,Math.floor(d*f/this.width)*j*r,x,A,ig.system.getDrawPos(b)*B-(n?x:0),ig.system.getDrawPos(c)*l-(y?A:0),x,A);
(n||
y)&&ig.system.context.restore();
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
for(var j=this.height+this.lineSpacing,n=0;
n<b.length;
n++)this.draw(b[n],c,d+n*j,f)
}else{
if(f==ig.Font.ALIGN.RIGHT||f==ig.Font.ALIGN.CENTER)n=this._widthForLine(b),c-=f==ig.Font.ALIGN.CENTER?n/2:n;
1!==this.alpha&&(ig.system.context.globalAlpha=this.alpha);
for(n=0;
n<b.length;
n++)f=b.charCodeAt(n),
c+=this._drawChar(f-this.firstChar,c,d);
1!==this.alpha&&(ig.system.context.globalAlpha=1);
ig.Image.drawCount+=b.length
}
},_drawChar:function(b,c,d){
if(!this.loaded||0>b||b>=this.indices.length)return 0;
var f=ig.system.scale,j=this.widthMap[b]*f,n=(this.height-2)*f;
ig.system.context.drawImage(this.data,this.indices[b]*f,0,j,n,ig.system.getDrawPos(c),ig.system.getDrawPos(d),j,n);
return this.widthMap[b]+this.letterSpacing
},_loadMetrics:function(b){
this.height=b.height-1;
this.widthMap=[];
this.indices=
[];
for(var c=ig.getImagePixels(b,0,b.height-1,b.width,1),d=0,f=0,j=0;
j<b.width;
j++){
var n=4*j+3;
127<c.data[n]?f++:128>c.data[n]&&f&&(this.widthMap.push(f),this.indices.push(j-f),d++,f=0)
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
var f=ig.prefix+b.replace(/[^\.]+$/,this.format.ext)+ig.nocache;
if(this.clips[b]){
if(c&&this.clips[b].length<ig.Sound.channels)for(c=this.clips[b].length;
c<
ig.Sound.channels;
c++){
var j=new Audio(f);
j.load();
this.clips[b].push(j)
}return this.clips[b][0]
}var n=new Audio(f);
d&&(n.addEventListener("canplaythrough",function r(c){
n.removeEventListener("canplaythrough",r,!1);
d(b,!0,c)
},!1),n.addEventListener("error",function(c){
d(b,!1,c)
},!1));
n.preload="auto";
n.load();
this.clips[b]=[n];
if(c)for(c=1;
c<ig.Sound.channels;
c++)j=new Audio(f),j.load(),this.clips[b].push(j);
return n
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
fps:30,width:320,height:240,realWidth:320,realHeight:240,scale:1,tick:0,animationId:0,newGameClass:null,running:!1,delegate:null,clock:null,canvas:null,context:null,init:function(b,c,d,f,j){
this.fps=c;
this.clock=new ig.Timer;
this.canvas=ig.$(b);
this.resize(d,f,j);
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
c))if(c="keydown"==b.type?b.keyCode:2==b.button?ig.KEY.MOUSE2:ig.KEY.MOUSE1,("touchstart"==b.type||"mousedown"==b.type)&&this.mousemove(b),c=this.bindings[c])this.actions[c]=!0,this.locks[c]||(this.presses[c]=!0,this.locks[c]=!0),b.stopPropagation(),window.frameElement&&"IFRAME"==window.frameElement.nodeName||b.preventDefault()
},keyup:function(b){
var c=b.target.tagName;
if(!("INPUT"==c||"TEXTAREA"==c))if(c=this.bindings["keyup"==b.type?b.keyCode:2==b.button?ig.KEY.MOUSE2:ig.KEY.MOUSE1])this.delayedKeyup[c]=
!0,b.stopPropagation(),b.preventDefault()
},devicemotion:function(b){
this.accel=b.accelerationIncludingGravity
},bind:function(b,c){
0>b?this.initMouse():0<b&&this.initKeyboard();
this.bindings[b]=c
},bindTouch:function(b,c){
var d=ig.$(b),f=this;
d.addEventListener("touchstart",function(b){
f.touchStart(b,c)
},!1);
d.addEventListener("touchend",function(b){
f.touchEnd(b,c)
},!1);
d.addEventListener("MSPointerDown",function(b){
f.touchStart(b,c)
},!1);
d.addEventListener("MSPointerUp",function(b){
f.touchEnd(b,c)
},
!1)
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
},jukebox:null,pausePosition:null,globalMute:!1,forceMuted:!1,muted:!1,bgmStarted:!1,bgmPlaying:!1,soundPlaying:!1,currentSoundPlaying:null,soundBuffer:[],voSoundLoaded:[],sfxSoundLoaded:[],SOUNDID:{

},voSoundsToLoad:[],sfxSoundsToLoad:[{
name:"staticSound",path:"media/audio/play/static"
},{
name:"openingSound",path:"media/audio/opening/opening"
},{
name:"kittyopeningSound",path:"media/audio/opening/kittyopening"
},
{
name:"click",path:"media/audio/game/click"
},{
name:"sfx1",path:"media/audio/game/sfx1"
},{
name:"sfx2",path:"media/audio/game/sfx2"
},{
name:"sfx3",path:"media/audio/game/sfx3"
},{
name:"sfx4",path:"media/audio/game/sfx4"
},{
name:"sfx5",path:"media/audio/game/sfx5"
},{
name:"sfx6",path:"media/audio/game/sfx6"
},{
name:"sfx7",path:"media/audio/game/sfx7"
},{
name:"sfx8",path:"media/audio/game/sfx8"
},{
name:"sfx9",path:"media/audio/game/sfx9"
},{
name:"sfx10",path:"media/audio/game/sfx10"
},{
name:"sfxKill",path:"media/audio/game/sfxKill"
},
{
name:"newBorn",path:"media/audio/game/newBorn"
},{
name:"star",path:"media/audio/game/star"
}],debug:!1,init:function(){
ig.ua.mobile?(this.initSfx(),this.setupJukebox()):(this.initSfx(),this.setupDesktopMusic());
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
ig.ua.mobile?this.pausePosition=this.jukebox.player.pause():ig.music.pause();
this.bgmPlaying=!1
},playBackgroundMusic:function(){
this.bgmPlaying||(this.bgmStarted=!0,ig.ua.mobile?this.pausePosition?this.jukebox.player.resume(this.pausePosition):
this.jukebox.player.play(this.jukebox.player.settings.spritemap.music.start,!0):ig.music.play(),this._unMuteBackgroundMusic(),this.bgmPlaying=!0)
},playSound:function(b){
if((b=this[b])&&(!this.forceMuted||!this.muted)&&!b.isPlaying)this.soundBuffer.push(b),b.play()
},stopAllAndPlaySound:function(b){
this.stopAllSounds();
this.playSound(b)
},stopAllSounds:function(){
for(index=0;
index<this.soundBuffer.length;
index++)this.soundBuffer[index].isPlaying=!1,this.soundBuffer.splice(0,1)[0].stop()
},addSound:function(b,
c,d){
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
},_muteBackgroundMusic:function(){
ig.ua.mobile?(this.stopBackgroundMusic(),this.jukebox.player.setVolume(0)):
ig.music.volume=0;
this.debug&&console.log("BGM muted")
},_unMuteBackgroundMusic:function(){
this.bgmStarted&&(ig.ua.mobile?(this.pausePosition?this.jukebox.player.resume(this.pausePosition):this.jukebox.player.play(this.jukebox.player.settings.spritemap.music.start,!0),this.jukebox.player.setVolume(1)):ig.music.volume=1,this.debug&&console.log("BGM can play"))
},focusBlurMute:function(){
this.forceMuted||this.mute()
},focusBlurUnmute:function(){
this.forceMuted||this.unmute()
},setForceMuted:function(b){
this.forceMuted=
b
},mute:function(){
this.muted||(this._muteSounds(),this._muteBackgroundMusic(),this.muted=!0)
},unmute:function(){
this.muted&&(this._unMuteSounds(),this._unMuteBackgroundMusic(),this.muted=!1)
},setupWindowHandler:function(){
"true"===getQueryVariable("webview")?($(window).focus(function(){
ig.ua.mobile&&ig.game&&ig.game.resumeGame();
ig.soundHandler&&ig.soundHandler.focusBlurUnmute()
}),$(window).blur(function(){
ig.soundHandler&&ig.soundHandler.focusBlurMute()
})):(window.onfocus=function(){
ig.ua.mobile&&
ig.game&&ig.game.resumeGame();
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
this.addSound(this.sfxSoundsToLoad[index].name,this.sfxSoundsToLoad[index].path,b)
}
},initVoSfx:function(){
for(index=0;
index<this.voSoundsToLoad.length;
index++){
var b=function(b){
this.voSoundLoaded.push(this[b])
}.bind(this,
this.voSoundsToLoad[index].name);
this.addSound(this.voSoundsToLoad[index].name,this.voSoundsToLoad[index].path,b)
}
},setupDesktopMusic:function(){
ig.music.add("media/audio/game/bgm.*","bgm")
},setupJukebox:function(){
ig.ua.mobile&&(this.jukebox=new ig.Jukebox,this.pausePosition=this.jukebox.player.settings.spritemap.music.start)
},forceLoopBGM:function(){
if(!this.forceMuted&&this.bgmPlaying&&this.jukebox&&this.jukebox.player&&this.jukebox.player.settings.spritemap.music&&this.jukebox.player.settings.spritemap.music.loop){
if(0<=
this.prevTime)if(this.jukebox.player.getCurrentTime()===this.prevTime){
if(this.silentCounter||(this.silentCounter=0),this.silentCounter++,this.jukebox.player.getCurrentTime()>=this.jukebox.player.settings.spritemap.music.end||this.silentCounter>0.0010*ig.soundHandler.jukebox.player.settings.timeout*ig.system.fps)this.jukebox.player.pause(),this.jukebox.player.play(this.jukebox.player.settings.spritemap.music.start,!0),this.silentCounter=null
}else this.silentCounter=null;
this.prevTime=this.jukebox.player.getCurrentTime()
}
}
})
});

function getHiddenProp(){
var b=["webkit","moz","ms","o"];
if("hidden"in document)return"hidden";
for(var c=0;
c<b.length;
c++)if(b[c]+"Hidden"in document)return b[c]+"Hidden";
return null
}function isHidden(){
var b=getHiddenProp();
return!b?!1:document[b]
}var visProp=getHiddenProp();
if(visProp){
var evtname=visProp.replace(/[H|h]idden/,"")+"visibilitychange";
document.addEventListener(evtname,visChange)
}window.addEventListener("pagehide",function(){
ig.soundHandler&&ig.soundHandler.focusBlurMute()
},!1);

window.addEventListener("pageshow",function(){
ig.ua.mobile&&ig.game&&ig.game.resumeGame();
ig.soundHandler&&ig.soundHandler.focusBlurUnmute()
},!1);
function visChange(){
isHidden()?ig.soundHandler&&ig.soundHandler.focusBlurMute():(ig.ua.mobile&&ig.game&&ig.game.resumeGame(),ig.soundHandler&&ig.soundHandler.focusBlurUnmute())
}ig.baked=!0;

ig.module("impact.impact").requires("dom.ready","impact.loader","impact.system","impact.input","impact.sound","impact.sound-handler").defines(function(){
ig.main=function(b,c,d,f,j,n,y){
ig.system=new ig.System(b,d,f,j,n||1);
ig.input=new ig.Input;
ig.soundManager=new ig.SoundManager;
ig.music=new ig.Music;
ig.ready=!0;
ig.soundHandler=new ig.SoundHandler;
(new (y||ig.Loader)(c,ig.resources)).load()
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
var f=this.constructor.prototype;
this.pos.x=b;
this.pos.y=c;
this.last.x=b;
this.last.y=c;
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
ig.merge(this,d)
},addAnim:function(b,c,d,f){
if(!this.animSheet)throw"No animSheet to add the animation "+
b+" to.";
c=new ig.Animation(this.animSheet,c,d,f);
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
},getNewVelocity:function(b,c,d,f){
return c?(b+c*ig.system.tick).limit(-f,f):d?(c=d*ig.system.tick,0<b-c?b-c:0>b+c?b+c:0):b.limit(-f,f)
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
var f=b.pos.x+b.size.x-c.pos.x;
d?(d.vel.x=-d.vel.x*d.bounciness+(b===d?c:b).vel.x,c=ig.game.collisionMap.trace(d.pos.x,d.pos.y,d==b?-f:f,0,d.size.x,d.size.y),d.pos.x=c.pos.x):(d=(b.vel.x-c.vel.x)/2,b.vel.x=-d,c.vel.x=d,d=ig.game.collisionMap.trace(b.pos.x,b.pos.y,-f/2,0,b.size.x,b.size.y),b.pos.x=Math.floor(d.pos.x),b=ig.game.collisionMap.trace(c.pos.x,c.pos.y,f/2,0,c.size.x,c.size.y),c.pos.x=Math.ceil(b.pos.x))
};

ig.Entity.seperateOnYAxis=function(b,c,d){
var f=b.pos.y+b.size.y-c.pos.y;
if(d){
c=b===d?c:b;
d.vel.y=-d.vel.y*d.bounciness+c.vel.y;
var j=0;
d==b&&Math.abs(d.vel.y-c.vel.y)<d.minBounceVelocity&&(d.standing=!0,j=c.vel.x*ig.system.tick);
b=ig.game.collisionMap.trace(d.pos.x,d.pos.y,j,d==b?-f:f,d.size.x,d.size.y);
d.pos.y=b.pos.y;
d.pos.x=b.pos.x
}else ig.game.gravity&&(c.standing||0<b.vel.y)?(d=ig.game.collisionMap.trace(b.pos.x,b.pos.y,0,-(b.pos.y+b.size.y-c.pos.y),b.size.x,b.size.y),b.pos.y=d.pos.y,0<b.bounciness&&
b.vel.y>b.minBounceVelocity?b.vel.y*=-b.bounciness:(b.standing=!0,b.vel.y=0)):(d=(b.vel.y-c.vel.y)/2,b.vel.y=-d,c.vel.y=d,j=c.vel.x*ig.system.tick,d=ig.game.collisionMap.trace(b.pos.x,b.pos.y,j,-f/2,b.size.x,b.size.y),b.pos.y=d.pos.y,b=ig.game.collisionMap.trace(c.pos.x,c.pos.y,0,f/2,c.size.x,c.size.y),c.pos.y=b.pos.y)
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
var d=Math.floor(b/this.tilesize),f=Math.floor(c/this.tilesize);
return 0<=d&&d<this.width&&0<=f&&f<this.height?this.data[f][d]:0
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
lastSlope:1,tiledef:null,init:function(b,c,j){
this.parent(b,c);
this.tiledef=j||ig.CollisionMap.defaultTileDef;
for(var n in this.tiledef)n|0>this.lastSlope&&(this.lastSlope=n|0)
},trace:function(b,c,j,n,y,r){
var x={
collision:{
x:!1,y:!1,slope:!1
},pos:{
x:b,y:c
},tile:{
x:0,y:0
}
},A=Math.ceil(Math.max(Math.abs(j),Math.abs(n))/this.tilesize);
if(1<A)for(var B=j/A,l=n/A,q=0;
q<A&&(B||l)&&!(this._traceStep(x,
b,c,B,l,y,r,j,n,q),b=x.pos.x,c=x.pos.y,x.collision.x&&(j=B=0),x.collision.y&&(n=l=0),x.collision.slope);
q++);
else this._traceStep(x,b,c,j,n,y,r,j,n,0);
return x
},_traceStep:function(b,c,j,n,y,r,x,A,B,l){
b.pos.x+=n;
b.pos.y+=y;
var q=0;
if(n){
var v=0<n?r:0,z=0>n?this.tilesize:0,q=Math.max(Math.floor(j/this.tilesize),0),M=Math.min(Math.ceil((j+x)/this.tilesize),this.height);
n=Math.floor((b.pos.x+v)/this.tilesize);
var L=Math.floor((c+v)/this.tilesize);
if(0<l||n==L||0>L||L>=this.width)L=-1;
if(0<=n&&n<this.width)for(var E=
q;
E<M&&!(-1!=L&&(q=this.data[E][L],1<q&&q<=this.lastSlope&&this._checkTileDef(b,q,c,j,A,B,r,x,L,E)));
E++)if(q=this.data[E][n],1==q||q>this.lastSlope||1<q&&this._checkTileDef(b,q,c,j,A,B,r,x,n,E)){
if(1<q&&q<=this.lastSlope&&b.collision.slope)break;
b.collision.x=!0;
b.tile.x=q;
c=b.pos.x=n*this.tilesize-v+z;
A=0;
break
}
}if(y){
v=0<y?x:0;
y=0>y?this.tilesize:0;
q=Math.max(Math.floor(b.pos.x/this.tilesize),0);
z=Math.min(Math.ceil((b.pos.x+r)/this.tilesize),this.width);
E=Math.floor((b.pos.y+v)/this.tilesize);

M=Math.floor((j+v)/this.tilesize);
if(0<l||E==M||0>M||M>=this.height)M=-1;
if(0<=E&&E<this.height)for(n=q;
n<z&&!(-1!=M&&(q=this.data[M][n],1<q&&q<=this.lastSlope&&this._checkTileDef(b,q,c,j,A,B,r,x,n,M)));
n++)if(q=this.data[E][n],1==q||q>this.lastSlope||1<q&&this._checkTileDef(b,q,c,j,A,B,r,x,n,E)){
if(1<q&&q<=this.lastSlope&&b.collision.slope)break;
b.collision.y=!0;
b.tile.y=q;
b.pos.y=E*this.tilesize-v+y;
break
}
}
},_checkTileDef:function(b,c,j,n,y,r,x,A,B,l){
var q=this.tiledef[c];
if(!q)return!1;
c=(q[2]-
q[0])*this.tilesize;
var v=(q[3]-q[1])*this.tilesize,z=q[4];
x=j+y+(0>v?x:0)-(B+q[0])*this.tilesize;
A=n+r+(0<c?A:0)-(l+q[1])*this.tilesize;
if(0<c*A-v*x){
if(0>y*-v+r*c)return z;
B=Math.sqrt(c*c+v*v);
l=v/B;
B=-c/B;
var M=x*l+A*B,q=l*M,M=B*M;
if(q*q+M*M>=y*y+r*r)return z||0.5>c*(A-r)-v*(x-y);
b.pos.x=j+y-q;
b.pos.y=n+r-M;
b.collision.slope={
x:c,y:v,nx:l,ny:B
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
trace:function(b,c,j,n){
return{
collision:{
x:!1,y:!1,slope:!1
},pos:{
x:b+j,y:c+n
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
var d=Math.ceil(b/this.chunkSize),f=Math.ceil(c/this.chunkSize);
this.preRenderedChunks=[];
for(var j=0;
j<f;
j++){
this.preRenderedChunks[j]=[];
for(var n=0;
n<d;
n++)this.preRenderedChunks[j][n]=this.preRenderChunk(n,j,n==d-1?b-n*this.chunkSize:this.chunkSize,j==f-1?
c-j*this.chunkSize:this.chunkSize)
}
},preRenderChunk:function(b,c,d,f){
var j=d/this.tilesize/ig.system.scale+1,n=f/this.tilesize/ig.system.scale+1,y=b*this.chunkSize/ig.system.scale%this.tilesize,r=c*this.chunkSize/ig.system.scale%this.tilesize;
b=Math.floor(b*this.chunkSize/this.tilesize/ig.system.scale);
c=Math.floor(c*this.chunkSize/this.tilesize/ig.system.scale);
var x=ig.$new("canvas");
x.width=d;
x.height=f;
x.retinaResolutionEnabled=!1;
f=x.getContext("2d");
ig.System.scaleMode(x,f);
d=ig.system.context;

ig.system.context=f;
for(f=0;
f<j;
f++)for(var A=0;
A<n;
A++)if(f+b<this.width&&A+c<this.height){
var B=this.data[A+c][f+b];
B&&this.tiles.drawTile(f*this.tilesize-y,A*this.tilesize-r,B-1,this.tilesize)
}ig.system.context=d;
return x
},draw:function(){
this.tiles.loaded&&this.enabled&&(this.preRender?this.drawPreRendered():this.drawTiled())
},drawPreRendered:function(){
this.preRenderedChunks||this.preRenderMapToChunks();
var b=ig.system.getDrawPos(this.scroll.x),c=ig.system.getDrawPos(this.scroll.y);
if(this.repeat)var d=
this.width*this.tilesize*ig.system.scale,b=(b%d+d)%d,d=this.height*this.tilesize*ig.system.scale,c=(c%d+d)%d;
var d=Math.max(Math.floor(b/this.chunkSize),0),f=Math.max(Math.floor(c/this.chunkSize),0),j=Math.ceil((b+ig.system.realWidth)/this.chunkSize),n=Math.ceil((c+ig.system.realHeight)/this.chunkSize),y=this.preRenderedChunks[0].length,r=this.preRenderedChunks.length;
this.repeat||(j=Math.min(j,y),n=Math.min(n,r));
for(var x=0;
f<n;
f++){
for(var A=0,B=d;
B<j;
B++){
var l=this.preRenderedChunks[f%r][B%y],
q=-b+B*this.chunkSize-A,v=-c+f*this.chunkSize-x;
ig.system.context.drawImage(l,q,v);
ig.Image.drawCount++;
this.debugChunks&&(ig.system.context.strokeStyle="#f0f",ig.system.context.strokeRect(q,v,this.chunkSize,this.chunkSize));
this.repeat&&l.width<this.chunkSize&&q+l.width<ig.system.realWidth&&(A+=this.chunkSize-l.width,j++)
}this.repeat&&l.height<this.chunkSize&&v+l.height<ig.system.realHeight&&(x+=this.chunkSize-l.height,n++)
}
},drawTiled:function(){
for(var b=0,c=null,d=(this.scroll.x/this.tilesize).toInt(),
f=(this.scroll.y/this.tilesize).toInt(),j=this.scroll.x%this.tilesize,n=this.scroll.y%this.tilesize,y=-j-this.tilesize,j=ig.system.width+this.tilesize-j,r=ig.system.height+this.tilesize-n,x=-1,n=-n-this.tilesize;
n<r;
x++,n+=this.tilesize){
var A=x+f;
if(A>=this.height||0>A){
if(!this.repeat)continue;
A=(A%this.height+this.height)%this.height
}for(var B=-1,l=y;
l<j;
B++,l+=this.tilesize){
b=B+d;
if(b>=this.width||0>b){
if(!this.repeat)continue;
b=(b%this.width+this.width)%this.width
}if(b=this.data[A][b])(c=this.anims[b-
1])?c.draw(l,n):this.tiles.drawTile(l,n,b-1,this.tilesize)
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
var f=new ig.BackgroundMap(d.tilesize,d.data,d.tilesetName);
f.anims=this.backgroundAnims[d.tilesetName]||
{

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
},getEntitiesByType:function(b){
b=
"string"===typeof b?ig.global[b]:b;
for(var c=[],d=0;
d<this.entities.length;
d++){
var f=this.entities[d];
f instanceof b&&!f._killed&&c.push(f)
}return c
},spawnEntity:function(b,c,d,f){
var j="string"===typeof b?ig.global[b]:b;
if(!j)throw"Can't spawn entity of type "+b;
b=new j(c,d,f||{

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
if(!(d.type==ig.Entity.TYPE.NONE&&d.checkAgainst==ig.Entity.TYPE.NONE&&d.collides==ig.Entity.COLLIDES.NEVER))for(var f=
{

},j=Math.floor(d.pos.y/this.cellSize),n=Math.floor((d.pos.x+d.size.x)/this.cellSize)+1,y=Math.floor((d.pos.y+d.size.y)/this.cellSize)+1,r=Math.floor(d.pos.x/this.cellSize);
r<n;
r++)for(var x=j;
x<y;
x++)if(b[r])if(b[r][x]){
for(var A=b[r][x],B=0;
B<A.length;
B++)d.touches(A[B])&&!f[A[B].id]&&(f[A[B].id]=!0,ig.Entity.checkPair(d,A[B]));
A.push(d)
}else b[r][x]=[d];
else b[r]={

},b[r][x]=[d]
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

ig.module("plugins.splash-loader").requires("impact.loader","impact.animation").defines(function(){
ig.SplashLoader=ig.Loader.extend({
background:new ig.Image("media/graphics/game/background/background.png"),tree:new ig.Image("media/graphics/game/props/tree.png"),title:new ig.Image("media/graphics/game/props/title.png"),init:function(b,c){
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
this.background.draw(0,0);
var b=ig.system.context;
this.tree&&0<this.tree.width&&0<this.tree.height&&0<this._drawStatus&&0<this.tree.height-this.tree.height*(this._drawStatus+0.1)?(b.drawImage(this.tree.data,this.tree.width/2,0,this.tree.width/2,this.tree.height,ig.system.width/2-this.tree.width/4,50,this.tree.width/2,this.tree.height),b.drawImage(this.tree.data,0,0,this.tree.width/2,this.tree.height-this.tree.height*(this._drawStatus+0.1),ig.system.width/2-this.tree.width/
4,50,this.tree.width/2,this.tree.height-this.tree.height*(this._drawStatus+0.1)),this.title.draw(ig.system.width/2-this.title.width/2,440)):this.tree&&0<this.tree.width&&0<this.tree.height&&(b.drawImage(this.tree.data,this.tree.width/2,0,this.tree.width/2,this.tree.height,ig.system.width/2-this.tree.width/4,50,this.tree.width/2,this.tree.height),this.title.draw(ig.system.width/2-this.title.width/2,440))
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
var j={

},n={

},y={

},r=0,x=!1,A=!1,B=!1;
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
B=b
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
r=0;
-1==b.tweens.indexOf(this)&&b.tweens.push(this);
A=!0;
x=new ig.Timer;
for(var d in c)this.initEnd(d,c,n);
for(d in n)this.initStart(d,n,b,j),this.initDelta(d,y,b,n)
};
this.initDelta=function(b,c,d,f){
if("object"!==typeof f[b])c[b]=f[b]-d[b];
else for(subprop in f[b])c[b]||(c[b]={

}),this.initDelta(subprop,c[b],d[b],f[b])
};
this.propUpdate=function(b,c,d,f,j){
if("object"!==typeof d[b])c[b]="undefined"!=typeof d[b]?
d[b]+f[b]*j:c[b];
else for(subprop in d[b])this.propUpdate(subprop,c[b],d[b],f[b],j)
};
this.propSet=function(b,c,d){
if("object"!==typeof c[b])d[b]=c[b];
else for(subprop in c[b])d[b]||(d[b]={

}),this.propSet(subprop,c[b],d[b])
};
this.update=function(){
if(!A)return!1;
if(this.delay){
if(x.delta()<this.delay)return;
this.delay=0;
x.reset()
}if(this.paused||this.complete)return!1;
var c=(x.delta()+r)/this.duration,c=1<c?1:c,d=this.easing(c);
for(property in y)this.propUpdate(property,b,j,y,d);
if(1<=c){
if(0==this.loopNum||
!this.loop){
this.complete=!0;
if(this.onComplete)this.onComplete();
B&&B.start();
return!1
}if(this.loop==ig.Tween.Loop.Revert){
for(property in j)this.propSet(property,j,b);
r=0;
x.reset();
-1!=this.loopNum&&this.loopNum--
}else if(this.loop==ig.Tween.Loop.Reverse){
c={

};
d={

};
ig.merge(c,n);
ig.merge(d,j);
ig.merge(j,c);
ig.merge(n,d);
for(property in n)this.initDelta(property,y,b,n);
r=0;
x.reset();
-1!=this.loopNum&&this.loopNum--
}
}
};
this.pause=function(){
this.paused=!0;
r+=x.delta()
};
this.resume=function(){
this.paused=
!1;
x.reset()
};
this.stop=function(b){
b&&(this.loop=this.complete=this.paused=!1,r+=d,this.update());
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
resources:["media/audio/game/bgm.mp3","media/audio/game/bgm.ogg"],autoplay:!1,spritemap:{
music:{
start:0,end:33.78,loop:!0
}
},timeout:1E3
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
var d=this.size.x,f=this.size.y;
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
this.pos.y+=(f-this.size.y)/2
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
},splash:new ig.Image("branding/splash1.png"),init:function(b,c,d){
this.parent(b,c,d);
320>=ig.system.width?(this.size.x=320,this.size.y=200):(this.size.x=480,this.size.y=240);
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
},createClickableLayer:function(){
console.log("Build clickable layer");
this.checkClickableLayer("branding-splash",_SETTINGS.Branding.Logo.Link,_SETTINGS.Branding.Logo.NewWindow)
},doesClickableLayerExist:function(b){
for(k in dynamicClickableEntityDivs)if(k==
b)return!0;
return!1
},checkClickableLayer:function(b,c,d){
"undefined"==typeof wm&&(this.doesClickableLayerExist(b)?(ig.game.showOverlay([b]),$("#"+b).find("[href]").attr("href",c)):this.createClickableOutboundLayer(b,c,"media/graphics/misc/invisible.png",d))
},createClickableOutboundLayer:function(b,c,d,f){
var j=ig.$new("div");
j.id=b;
document.body.appendChild(j);
$("#"+j.id).css("float","left");
$("#"+j.id).css("position","absolute");
if(ig.ua.mobile){
var n=window.innerHeight/mobileHeight,y=window.innerWidth/
mobileWidth;
$("#"+j.id).css("left",this.pos.x*y);
$("#"+j.id).css("top",this.pos.y*n);
$("#"+j.id).css("width",this.size.x*y);
$("#"+j.id).css("height",this.size.y*n)
}else n=w/2-destW/2,y=h/2-destH/2,console.log(n,y),$("#"+j.id).css("left",n+this.pos.x*multiplier),$("#"+j.id).css("top",y+this.pos.y*multiplier),$("#"+j.id).css("width",this.size.x*multiplier),$("#"+j.id).css("height",this.size.y*multiplier);
f?$("#"+j.id).html("<a target='_blank' href='"+c+"'><img style='width:100%;
height:100%' src='"+
d+"'></a>"):$("#"+j.id).html("<a href='"+c+"'><img style='width:100%;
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
ig.system.context.fillStyle=
"#000";
ig.system.context.font="12px Arial";
320>=ig.system.width?ig.system.context.this.parent();
this.splash&&ig.system.context.drawImage(this.splash.data,0,0,this.splash.data.width,this.splash.data.height,this.pos.x,this.pos.y,this.size.x,this.size.y)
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
_SETTINGS.Branding.Logo.LinkEnabled&&(console.log("logo link enabled"),this.checkClickableLayer(b,_SETTINGS.Branding.Logo.Link,_SETTINGS.Branding.Logo.NewWindow));
console.log("branding logo spawed ...")
},doesClickableLayerExist:function(b){
for(k in dynamicClickableEntityDivs)if(k==
b)return!0;
return!1
},checkClickableLayer:function(b,c,d){
"undefined"==typeof wm&&(this.doesClickableLayerExist(b)?(ig.game.showOverlay([b]),$("#"+b).find("[href]").attr("href",c)):this.createClickableOutboundLayer(b,c,"media/graphics/misc/invisible.png",d))
},createClickableOutboundLayer:function(b,c,d,f){
var j=ig.$new("div");
j.id=b;
document.body.appendChild(j);
$("#"+j.id).css("float","left");
$("#"+j.id).css("position","absolute");
if(ig.ua.mobile){
var n=window.innerHeight/mobileHeight,y=window.innerWidth/
mobileWidth;
$("#"+j.id).css("left",this.pos.x*y);
$("#"+j.id).css("top",this.pos.y*n);
$("#"+j.id).css("width",this.size.x*y);
$("#"+j.id).css("height",this.size.y*n)
}else n=w/2-destW/2,y=h/2-destH/2,console.log(n,y),$("#"+j.id).css("left",n+this.pos.x*multiplier),$("#"+j.id).css("top",y+this.pos.y*multiplier),$("#"+j.id).css("width",this.size.x*multiplier),$("#"+j.id).css("height",this.size.y*multiplier);
f?$("#"+j.id).html("<a target='_blank' href='"+c+"'><img style='width:100%;
height:100%' src='"+
d+"'></a>"):$("#"+j.id).html("<a href='"+c+"'><img style='width:100%;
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
"undefined"==typeof wm&&(_SETTINGS.MoreGames.Enabled?(d.div_layer_name?(console.log("settings found ... using that div layer name"),b=d.div_layer_name):b="more-games",console.log("div_layer_name:",b),this.checkClickableLayer(b,
_SETTINGS.MoreGames.Link,_SETTINGS.MoreGames.NewWindow)):this.kill());
this.anims.idle=new ig.Animation(this.logo,0,[0],!0);
this.currentAnim=this.anims.idle
},doesClickableLayerExist:function(b){
for(k in dynamicClickableEntityDivs)if(k==b)return console.log("clickable layer already exists ..."),!0;
console.log("doesnt exist yet ...");
return!1
},checkClickableLayer:function(b,c,d){
"undefined"==typeof wm&&(this.doesClickableLayerExist(b)?(ig.game.showOverlay([b]),$("#"+b).find("[href]").attr("href",c)):
this.createClickableOutboundLayer(b,c,"media/graphics/misc/invisible.png",d))
},createClickableOutboundLayer:function(b,c,d,f){
var j=ig.$new("div");
j.id=b;
document.body.appendChild(j);
$("#"+j.id).css("float","left");
$("#"+j.id).css("position","absolute");
if(ig.ua.mobile){
var n=window.innerHeight/mobileHeight,y=window.innerWidth/mobileWidth;
$("#"+j.id).css("left",this.pos.x*y);
$("#"+j.id).css("top",this.pos.y*n);
$("#"+j.id).css("width",this.size.x*y);
$("#"+j.id).css("height",this.size.y*n)
}else n=document.getElementById("game").offsetLeft,
y=document.getElementById("game").offsetTop,$("#"+j.id).css("left",n+this.pos.x*multiplier),$("#"+j.id).css("top",y+this.pos.y*multiplier),$("#"+j.id).css("width",this.size.x*multiplier),$("#"+j.id).css("height",this.size.y*multiplier);
f?$("#"+j.id).html("<a target='_blank' href='"+c+"'><img style='width:100%;
height:100%' src='"+d+"'></a>"):$("#"+j.id).html("<a href='"+c+"'><img style='width:100%;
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
for(var f=0,j=1;
48>=j;
j+=1)b.lineTo(0+800*Math.cos(2*j*Math.PI/48),0+800*Math.sin(2*j*Math.PI/48)),f++,2==f&&(f=0,b.lineTo(0,0));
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
0<=this.kittyAnim&&(this.kittyImage.drawTile(ig.system.width/
2-this.kittyImage.width/8,ig.system.height/2-this.kittyImage.height/4,this.kittyAnim,218,325),this.kittyTitleImage.drawTile(ig.system.width/2-this.kittyTitleImage.width/2,ig.system.height/2+this.kittyImage.height/4+10,this.kittyAnim,380,37));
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
}else this.pos.x=ig.input.mouse.x-this.size.x/2,this.pos.y=ig.input.mouse.y-this.size.y/2;
var b=null,c=-1;
for(a=this.objectArray.length-1;
-1<a;
a--)this.objectArray[a].zIndex>c&&(c=this.objectArray[a].zIndex,
b=this.objectArray[a]);
null!=b?("close"==b.name&&console.log(b),null!=this.hoveringItem&&"function"==typeof this.hoveringItem.idle&&this.hoveringItem!=b&&this.hoveringItem.idle(),this.hoveringItem=b,this.clickObject(b),this.objectArray=[]):null!=this.hoveringItem&&"function"==typeof this.hoveringItem.idle&&(this.hoveringItem.idle(),this.hoveringItem=null);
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
var j=ig.$new("div");
j.id=b;
document.body.appendChild(j);
$("#"+j.id).css("float","left");
$("#"+j.id).css("width",this.size.x*multiplier);
$("#"+j.id).css("height",this.size.y*multiplier);
$("#"+j.id).css("position","absolute");
var n=w/2-destW/2,y=h/
2-destH/2;
w==mobileWidth?($("#"+j.id).css("left",this.pos.x),$("#"+j.id).css("top",this.pos.y)):($("#"+j.id).css("left",n+this.pos.x*multiplier),$("#"+j.id).css("top",y+this.pos.y*multiplier));
f?$("#"+j.id).html("<a target='_blank' href='"+c+"'><img style='width:100%;
height:100%' src='"+d+"'></a>"):$("#"+j.id).html("<a href='"+c+"'><img style='width:100%;
height:100%' src='"+d+"'></a>");
dynamicClickableEntityDivs[b]={

};
dynamicClickableEntityDivs[b].width=$("#"+j.id).width();
dynamicClickableEntityDivs[b].height=
$("#"+j.id).height();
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

ig.module("game.entities.items.boy").requires("impact.entity").defines(function(){
EntityBoy=ig.Entity.extend({
zIndex:5,size:{
x:98,y:125
},bounce:0,face:[0],identity:"boy",dialogSize:0,loops:0,vel:{
x:0,y:0
},maxVel:{
x:1E3,y:1E3
},jumpToGame:!0,adjustBackground:0,boy:new ig.Image("media/graphics/game/props/boy.png"),dialog:new ig.Image("media/graphics/game/props/dialog-right.png"),init:function(b,c,d){
this.parent(b,c,d);
this.faceTimer=new ig.Timer;
this.initPosY=this.pos.y;
this.closeEye=[25,26,27,28,29,
30,31,32,33,34,35,36,37,38,39,0,0,0,0,0,0];
this.lookUp=[1,2,3,4,5,6,7,8,9,10,11,12,13,14,15]
},jumpIN:function(){
this.mother?500<this.pos.y&&!this.fallIN&&this.jumpToGame?this.vel.y-=30:(this.fallIN=!0)&&this.jumpToGame&&500>this.pos.y?(this.zIndex=500,this.vel.y+=30):(this.vel.y=0,this.pos.y=500,this.initPosY=this.pos.y,this.fallIN=this.jumpToGame=!1):468<this.pos.y&&!this.fallIN&&this.jumpToGame?this.vel.y-=30:(this.fallIN=!0)&&this.jumpToGame&&468>this.pos.y?this.vel.y+=30:(this.vel.y=0,this.pos.y=
468,this.initPosY=this.pos.y)
},update:function(){
this.parent();
this.jumpToGame&&this.jumpIN();
this.faceTimer&&this.faceTimer.delta()>Math.floor(3*Math.random()+1)&&(!ig.input.state("click")&&this.face!=this.lookUp)&&(this.face=this.closeEye,this.loops<this.face.length-1?this.loops+=0.5:(this.loops=0,this.faceTimer.reset(),this.emotion=null));
ig.input.pressed("click")&&this.face==this.closeEye&&(this.loops=0);
ig.input.state("click")&&!ig.game.tutorial?(this.face=this.lookUp,this.loops<this.face.length-
1&&(this.loops+=0.5)):this.face==this.lookUp&&(0<this.loops?this.loops-=1:this.face=this.closeEye);
this.jump&&(-550<this.vel.y&&!this.fall?this.vel.y-=50:this.fall=!0,this.fall&&(this.pos.y<this.initPosY?this.vel.y+=50:(this.initPosY&&(this.pos.y=this.initPosY),this.vel.y=0,this.jump=this.fall=!1)))
},draw:function(){
this.parent();
var b=ig.system.context;
this.tutorial(b);
!this.stepDown&&4>this.bounce?this.bounce+=0.08:(this.stepDown=!0,0<this.bounce?this.bounce-=0.08:this.stepDown=!1);
this.mother?
b.drawImage(this.boy.data,this.size.x*this.face[Math.round(this.loops)],0,this.boy.width/40,this.boy.height,this.pos.x-ig.game.pausePlace,this.pos.y+this.bounce,this.boy.width/40/1.2,this.boy.height/1.2-this.bounce):b.drawImage(this.boy.data,this.size.x*this.face[Math.round(this.loops)],0,this.boy.width/40,this.boy.height,this.pos.x,this.pos.y+this.bounce,this.boy.width/40,this.boy.height-this.bounce);
_STRINGS.TUTORIAL[ig.game.tutorialLevel].lvl[ig.game.tutorialStage].speaker!=this.identity&&!1==
_STRINGS.TUTORIAL[ig.game.tutorialLevel].lvl[ig.game.tutorialStage].clickable&&1==ig.game.selectedLevel&&7==ig.game.tutorialStage&&(b.save(),b.globalAlpha=0.7,b.fillStyle="#5F2E4D",b.fillRect(0,0,ig.system.width,ig.system.height),b.restore())
},tutorial:function(b){
ig.game.tutorial&&this.mother&&!ig.game.freeze&&(_STRINGS.TUTORIAL[ig.game.tutorialLevel].lvl[ig.game.tutorialStage].speaker==this.identity?(this.zIndex=550,b.save(),b.globalAlpha=0.7,b.fillStyle="#5F2E4D",b.fillRect(0,0+this.adjustBackground,
ig.system.width,ig.system.height),b.restore(),1>this.dialogSize&&(this.dialogSize+=0.1),b.drawImage(this.dialog.data,0,0,this.dialog.width,this.dialog.height,this.pos.x-this.dialog.width*this.dialogSize,this.pos.y-this.dialog.height*this.dialogSize,this.dialog.width*this.dialogSize,this.dialog.height*this.dialogSize),1<=this.dialogSize&&(ig.system.context.save(),ig.system.context.font="20px interval",ig.system.context.fillStyle="#5F2E4D",ig.system.context.textAlign="left",this.wrapText(b),ig.system.context.restore(),
ig.input.pressed("click")&&(ig.game.tutorialStage<_STRINGS.TUTORIAL[ig.game.tutorialLevel].lvl.length-1&&!0==_STRINGS.TUTORIAL[ig.game.tutorialLevel].lvl[ig.game.tutorialStage].clickable?(ig.soundHandler.playSound(ig.soundHandler.SOUNDID.click),ig.game.tutorialStage+=1):(ig.soundHandler.playSound(ig.soundHandler.SOUNDID.click),ig.game.tutorial=!1,ig.game.doneTutorial=!0)))):(this.zIndex=500,this.dialogSize=0),this.drawTutorialBackground(b))
},drawTutorialBackground:function(b){
1==ig.game.selectedLevel&&
(10==ig.game.tutorialStage?this.adjustBackground=-50:9==ig.game.tutorialStage?(b.save(),b.globalAlpha=0.7,b.fillStyle="#5F2E4D",b.fillRect(60,0,ig.system.width,this.adjustBackground),b.restore(),this.adjustBackground=55):this.adjustBackground=0)
},wrapText:function(b){
var c=this.pos.x-this.dialog.width*this.dialogSize+15,d=this.pos.y-this.dialog.height*this.dialogSize+25;
this.maxLengthX=this.dialog.width-40;
for(var f=_STRINGS.TUTORIAL[ig.game.tutorialLevel].lvl[ig.game.tutorialStage].dialog.split(" "),
j="",n=ig.system.width-250,y=0;
y<f.length;
y++){
var r=j+f[y]+" ";
b.measureText(r).width>n&&0<y?(b.fillText(j,c,d),j=f[y]+" ",d+=25):j=r
}b.fillText(j,c,d)
}
})
});
ig.baked=!0;

ig.module("game.entities.items.girl").requires("impact.entity").defines(function(){
EntityGirl=ig.Entity.extend({
zIndex:5,size:{
x:118,y:102
},bounce:0,face:[0],identity:"girl",dialogSize:0,loops:0,vel:{
x:0,y:0
},maxVel:{
x:1E3,y:1E3
},jumpToGame:!0,dialog:!1,adjustBackground:0,girl:new ig.Image("media/graphics/game/props/girl.png"),dialog:new ig.Image("media/graphics/game/props/dialog-left.png"),init:function(b,c,d){
this.parent(b,c,d);
this.faceTimer=new ig.Timer;
this.initPosY=this.pos.y;
this.closeEye=
[25,26,27,28,29,30,31,32,33,34,35,36,37,38,39,0,0,0,0,0,0];
this.lookUp=[1,2,3,4,5,6,7,8,9,10,11,12,13,14,15];
this.dialogTimer=new ig.Timer
},jumpIN:function(){
this.mother?520<this.pos.y&&!this.fallIN&&this.jumpToGame?this.vel.y-=30:(this.fallIN=!0)&&this.jumpToGame&&520>this.pos.y?(this.zIndex=500,this.vel.y+=30):(this.vel.y=0,this.pos.y=520,this.initPosY=this.pos.y,this.fallIN=this.jumpToGame=!1):488<this.pos.y&&!this.fallIN&&this.jumpToGame?this.vel.y-=30:(this.fallIN=!0)&&this.jumpToGame&&488>this.pos.y?
this.vel.y+=30:(this.vel.y=0,this.pos.y=488,this.initPosY=this.pos.y)
},update:function(){
this.parent();
this.jumpToGame&&this.jumpIN();
this.faceTimer&&this.faceTimer.delta()>Math.floor(3*Math.random()+1)&&(!ig.input.state("click")&&this.face!=this.lookUp)&&(this.face=this.closeEye,this.loops<this.face.length-1?this.loops+=0.5:(this.loops=0,this.faceTimer.reset(),this.emotion=null));
ig.input.pressed("click")&&this.face==this.closeEye&&(this.loops=0);
ig.input.state("click")&&!ig.game.tutorial?(this.face=
this.lookUp,this.loops<this.face.length-1&&(this.loops+=0.5)):this.face==this.lookUp&&(0<this.loops?this.loops-=1:this.face=this.closeEye);
this.jump&&(this.dialog=!0,this.dialogTimer.reset(),-550<this.vel.y&&!this.fall?this.vel.y-=50:this.fall=!0,this.fall&&(this.pos.y<this.initPosY?this.vel.y+=50:(this.initPosY&&(this.pos.y=this.initPosY),this.vel.y=0,this.jump=this.fall=!1)))
},draw:function(){
this.parent();
var b=ig.system.context;
this.tutorial(b);
!this.stepDown&&4>this.bounce?this.bounce+=0.08:
(this.stepDown=!0,0<this.bounce?this.bounce-=0.08:this.stepDown=!1);
this.mother?b.drawImage(this.girl.data,this.size.x*this.face[Math.round(this.loops)],0,this.girl.width/40,this.girl.height,this.pos.x-ig.game.pausePlace,this.pos.y+this.bounce,this.girl.width/40/1.2,this.girl.height/1.2-this.bounce):b.drawImage(this.girl.data,this.size.x*this.face[Math.round(this.loops)],0,this.girl.width/40,this.girl.height,this.pos.x,this.pos.y+this.bounce,this.girl.width/40,this.girl.height-this.bounce);
this.dialogTimer&&
this.dialogTimer.delta()
},tutorial:function(b){
ig.game.tutorial&&this.mother&&!ig.game.freeze&&(_STRINGS.TUTORIAL[ig.game.tutorialLevel].lvl[ig.game.tutorialStage].speaker==this.identity?(this.zIndex=550,b.save(),b.globalAlpha=0.7,b.fillStyle="#5F2E4D",b.fillRect(0,0+this.adjustBackground,ig.system.width,ig.system.height),b.restore(),1>this.dialogSize&&(this.dialogSize+=0.1),b.drawImage(this.dialog.data,0,0,this.dialog.width,this.dialog.height,this.pos.x+this.dialog.width/2*this.dialogSize-30,this.pos.y-
this.dialog.height*this.dialogSize,this.dialog.width*this.dialogSize,this.dialog.height*this.dialogSize),1<=this.dialogSize&&(ig.system.context.save(),ig.system.context.font="20px interval",ig.system.context.fillStyle="#5F2E4D",ig.system.context.textAlign="left",this.wrapText(b),ig.system.context.restore(),ig.input.pressed("click")&&(ig.game.tutorialStage<_STRINGS.TUTORIAL[ig.game.tutorialLevel].lvl.length-1&&!0==_STRINGS.TUTORIAL[ig.game.tutorialLevel].lvl[ig.game.tutorialStage].clickable?(ig.soundHandler.playSound(ig.soundHandler.SOUNDID.click),
ig.game.tutorialStage+=1):(ig.soundHandler.playSound(ig.soundHandler.SOUNDID.click),ig.game.tutorial=!1,ig.game.doneTutorial=!0)))):(this.zIndex=500,this.dialogSize=0),this.drawTutorialBackground(b))
},drawTutorialBackground:function(b){
1==ig.game.selectedLevel&&(11==ig.game.tutorialStage||12==ig.game.tutorialStage?(b.save(),b.globalAlpha=0.7,b.fillStyle="#5F2E4D",b.fillRect(0,0,70,this.adjustBackground),b.fillRect(ig.system.width-70,0,70,this.adjustBackground),b.restore(),this.adjustBackground=55):
13==ig.game.tutorialStage?(b.save(),b.globalAlpha=0.7,b.fillStyle="#5F2E4D",b.fillRect(-60,0,ig.system.width,this.adjustBackground),b.restore(),this.adjustBackground=55):this.adjustBackground=0);
if(2==ig.game.selectedLevel){
if(3==ig.game.tutorialStage||12==ig.game.tutorialStage)b.save(),b.globalAlpha=0.7,b.fillStyle="#5F2E4D",b.fillRect(0,0,ig.system.width,ig.system.height),b.restore();
this.adjustBackground=0
}
},wrapText:function(b){
var c=this.pos.x+this.dialog.width/2*this.dialogSize-15,d=this.pos.y-
this.dialog.height*this.dialogSize+25;
this.maxLengthX=this.dialog.width-40;
for(var f=_STRINGS.TUTORIAL[ig.game.tutorialLevel].lvl[ig.game.tutorialStage].dialog.split(" "),j="",n=ig.system.width-250,y=0;
y<f.length;
y++){
var r=j+f[y]+" ";
b.measureText(r).width>n&&0<y?(b.fillText(j,c,d),j=f[y]+" ",d+=25):j=r
}b.fillText(j,c,d)
}
})
});
ig.baked=!0;

ig.module("game.entities.buttons.button-play").requires("impact.entity").defines(function(){
EntityButtonPlay=ig.Entity.extend({
size:{
x:206,y:46
},type:ig.Entity.TYPE.B,zIndex:1200,bodySize:1,word:"PLAY",button:new ig.Image("media/graphics/game/buttons/button.png"),init:function(b,c,d){
this.parent(b,c,d);
ig.game.sortEntitiesDeferred()
},update:function(){
this.parent()
},clicked:function(){
this.clicking=!0;
ig.soundHandler.playSound(ig.soundHandler.SOUNDID.click)
},released:function(){

},draw:function(){
this.parent();

var b=ig.system.context;
this.clicking&&!this.releasing?0.9<this.bodySize?this.bodySize-=0.04:this.releasing=!0:this.releasing&&(1>this.bodySize?this.bodySize+=0.04:(ig.game.star=0,ig.game.bonus=0,ig.game.director.jumpTo(LevelMaplevel)));
b.drawImage(this.button.data,0,0,this.size.x,this.size.y,this.pos.x-90*this.bodySize+90,this.pos.y-20*this.bodySize+20,this.button.width*this.bodySize,this.button.height*this.bodySize);
ig.system.context.save();
ig.system.context.font=25*this.bodySize+"px interval";

ig.system.context.fillStyle="#ffffff";
ig.system.context.textAlign="center";
ig.system.context.fillText(this.word,this.pos.x+this.size.x/2,this.pos.y+this.size.y/1.5);
ig.system.context.restore()
}
})
});
ig.baked=!0;

ig.module("game.entities.buttons.btn-more-games").requires("impact.entity").defines(function(){
EntityBtnMoreGames=ig.Entity.extend({
size:{
x:206,y:46
},type:ig.Entity.TYPE.B,zIndex:1200,bodySize:1,word:"MORE GAMES",button:new ig.Image("media/graphics/game/buttons/button.png"),init:function(b,c,d){
this.parent(b,c,d);
"undefined"==typeof wm&&(_SETTINGS.MoreGames.Enabled||this.kill())
},update:function(){
this.parent();
this.tweenComplete&&!this.div&&(this.spawnDiv(),this.div=!0)
},clicked:function(){
this.clicking=
!0
},spawnDiv:function(){
this.canSpawnDiv=!0;
_SETTINGS.MoreGames.Enabled?(ig.game.divExist||(this.checkClickableLayer("more-games",_SETTINGS.MoreGames.Link,!1),ig.game.divExist=!0),ig.game.showOverlay(["more-games"])):this.kill()
},checkClickableLayer:function(b,c,d){
this.createClickableOutboundLayer(b,c,"media/graphics/misc/invisible.png",d)
},createClickableOutboundLayer:function(b,c,d){
var f=ig.$new("div");
f.id=b;
document.body.appendChild(f);
$("#"+f.id).css("float","left");
$("#"+f.id).css("position",
"absolute");
if(ig.ua.mobile){
var j=window.innerHeight/mobileHeight,n=window.innerWidth/mobileWidth;
$("#"+f.id).css("left",this.pos.x*n);
$("#"+f.id).css("top",this.pos.y*j);
$("#"+f.id).css("width",this.size.x*n);
$("#"+f.id).css("height",this.size.y*j)
}else j=document.getElementById("game").offsetLeft,n=document.getElementById("game").offsetTop,$("#"+f.id).css("left",j+this.pos.x*multiplier),$("#"+f.id).css("top",n+this.pos.y*multiplier),$("#"+f.id).css("width",this.size.x*multiplier),$("#"+f.id).css("height",
this.size.y*multiplier);
$("#"+f.id).html("<a target='_blank' href='"+c+"'><img style='width:100%;
height:100%' src='"+d+"'></a>");
dynamicClickableEntityDivs[b]={

};
dynamicClickableEntityDivs[b].width=this.size.x*multiplier;
dynamicClickableEntityDivs[b].height=this.size.y*multiplier;
dynamicClickableEntityDivs[b].entity_pos_x=this.pos.x;
dynamicClickableEntityDivs[b].entity_pos_y=this.pos.y
},released:function(){

},draw:function(){
this.parent();
var b=ig.system.context;
this.clicking&&!this.releasing?0.9<
this.bodySize?this.bodySize-=0.04:this.releasing=!0:this.releasing&&(1>this.bodySize?this.bodySize+=0.04:this.clicking=this.releasing=!1);
b.drawImage(this.button.data,0,0,this.size.x,this.size.y,this.pos.x-90*this.bodySize+90,this.pos.y-20*this.bodySize+20,this.button.width*this.bodySize,this.button.height*this.bodySize);
ig.system.context.save();
ig.system.context.font=25*this.bodySize+"px interval";
ig.system.context.fillStyle="#ffffff";
ig.system.context.textAlign="center";
ig.system.context.fillText(this.word,
this.pos.x+this.size.x/2,this.pos.y+this.size.y/1.5);
ig.system.context.restore()
}
})
});
ig.baked=!0;

ig.module("game.entities.buttons.btn-music").requires("impact.entity").defines(function(){
EntityBtnMusic=ig.Entity.extend({
size:{
x:206,y:46
},type:ig.Entity.TYPE.B,zIndex:1200,bodySize:1,word:"Sound : ",button:new ig.Image("media/graphics/game/buttons/button.png"),init:function(b,c,d){
this.parent(b,c,d);
ig.game.sortEntitiesDeferred()
},update:function(){
this.parent()
},clicked:function(){
this.clicking=!0
},released:function(){

},draw:function(){
this.parent();
var b=ig.soundHandler.muted?"OFF":"ON",c=ig.system.context;

this.clicking&&!this.releasing?0.9<this.bodySize?this.bodySize-=0.04:this.releasing=!0:this.releasing&&(1>this.bodySize?this.bodySize+=0.04:(this.clicking=this.releasing=!1,ig.soundHandler.muted?(ig.soundHandler.forceMuted=!1,ig.soundHandler.unmute()):(ig.soundHandler.forceMuted=!0,ig.soundHandler.mute())));
c.drawImage(this.button.data,0,0,this.size.x,this.size.y,this.pos.x-90*this.bodySize+90,this.pos.y-20*this.bodySize+20,this.button.width*this.bodySize,this.button.height*this.bodySize);
ig.system.context.save();

ig.system.context.font=25*this.bodySize+"px interval";
ig.system.context.fillStyle="#ffffff";
ig.system.context.textAlign="center";
ig.system.context.fillText(this.word+b,this.pos.x+this.size.x/2,this.pos.y+this.size.y/1.5);
ig.system.context.restore()
}
})
});
ig.baked=!0;

ig.module("game.entities.common.main-menu").requires("impact.entity","game.entities.buttons.button-play","game.entities.buttons.btn-more-games","game.entities.buttons.btn-music").defines(function(){
EntityMainMenu=ig.Entity.extend({
title:new ig.Image("media/graphics/game/props/title.png"),zIndex:100,titlePosY:-200,buttonSoundPosY:-200,buttonGamePosY:-200,init:function(b,c,d){
this.parent(b,c,d);
ig.global.wm||(this.buttonPlay=ig.game.spawnEntity(EntityButtonPlay,ig.system.width/2-103,650),this.buttonSound=
ig.game.spawnEntity(EntityBtnMusic,ig.system.width/2-103,720),this.buttonGames=ig.game.spawnEntity(EntityBtnMoreGames,ig.system.width/2-103,790))
},update:function(){
this.parent();
this.buttonPlay&&(this.buttonPlay.pos.y=600-this.titlePosY,this.buttonSound.pos.y=670-this.buttonSoundPosY,this.buttonGames.pos.y=740-this.buttonGamePosY)
},draw:function(){
this.parent();
if(!ig.global.wm){
250>this.titlePosY&&(this.titlePosY+=14);
-50<this.titlePosY&&250>this.buttonSoundPosY&&(this.buttonSoundPosY+=14);
-50<
this.buttonSoundPosY&&250>this.buttonGamePosY?this.buttonGamePosY+=14:250<=this.buttonGamePosY&&(this.buttonGames.tweenComplete=!0);
var b=ig.system.context;
0<this.title.width&&0<this.title.height&&0<this.titlePosY&&b.drawImage(this.title.data,0,0,this.title.width,this.title.height,ig.system.width/2-this.titlePosY/2,150,this.titlePosY,this.title.height)
}
}
})
});
ig.baked=!0;

ig.module("game.levels.main-menu").requires("impact.image","game.entities.items.boy","game.entities.items.girl","game.entities.common.main-menu").defines(function(){
LevelMainMenu={
entities:[{
type:"EntityBoy",x:368,y:660
},{
type:"EntityGirl",x:12,y:720
},{
type:"EntityMainMenu",x:584,y:256
}],layer:[{
name:"new_layer_0",width:15,height:20,linkWithCollision:!1,visible:1,tilesetName:"media/graphics/game/background/background.png",repeat:!1,preRender:!0,distance:"1",tilesize:32,foreground:!1,data:[[1,2,3,
4,5,6,7,8,9,10,11,12,13,14,15],[16,17,18,19,20,21,22,23,24,25,26,27,28,29,30],[31,32,33,34,35,36,37,38,39,40,41,42,43,44,45],[46,47,48,49,50,51,52,53,54,55,56,57,58,59,60],[61,62,63,64,65,66,67,68,69,70,71,72,73,74,75],[76,77,78,79,80,81,82,83,84,85,86,87,88,89,90],[91,92,93,94,95,96,97,98,99,100,101,102,103,104,105],[106,107,108,109,110,111,112,113,114,115,116,117,118,119,120],[121,122,123,124,125,126,127,128,129,130,131,132,133,134,135],[136,137,138,139,140,141,142,143,144,145,146,147,148,149,150],
[151,152,153,154,155,156,157,158,159,160,161,162,163,164,165],[166,167,168,169,170,171,172,173,174,175,176,177,178,179,180],[181,182,183,184,185,186,187,188,189,190,191,192,193,194,195],[196,197,198,199,200,201,202,203,204,205,206,207,208,209,210],[211,212,213,214,215,216,217,218,219,220,221,222,223,224,225],[226,227,228,229,230,231,232,233,234,235,236,237,238,239,240],[241,242,243,244,245,246,247,248,249,250,251,252,253,254,255],[256,257,258,259,260,261,262,263,264,265,266,267,268,269,270],[271,
272,273,274,275,276,277,278,279,280,281,282,283,284,285],[286,287,288,289,290,291,292,293,294,295,296,297,298,299,300]]
}]
};
LevelMainMenuResources=[new ig.Image("media/graphics/game/background/background.png")]
});
ig.baked=!0;

ig.module("game.entities.buttons.button-start").requires("impact.entity").defines(function(){
EntityButtonStart=ig.Entity.extend({
size:{
x:206,y:46
},type:ig.Entity.TYPE.B,zIndex:1200,bodySize:1,word:"START",button:new ig.Image("media/graphics/game/buttons/button.png"),init:function(b,c,d){
this.parent(b,c,d);
ig.game.sortEntitiesDeferred()
},update:function(){
this.parent()
},clicked:function(){
this.clicking=!0;
ig.soundHandler.playSound(ig.soundHandler.SOUNDID.click)
},released:function(){

},draw:function(){
this.parent();

var b=ig.system.context;
this.clicking&&!this.releasing?0.9<this.bodySize?this.bodySize-=0.04:this.releasing=!0:this.releasing&&(1>this.bodySize?this.bodySize+=0.04:(ig.game.star=0,ig.game.bonus=0,ig.game.director.jumpTo(LevelGame)));
b.drawImage(this.button.data,0,0,this.size.x,this.size.y,this.pos.x-90*this.bodySize+90,this.pos.y-20*this.bodySize+20,this.button.width*this.bodySize,this.button.height*this.bodySize);
ig.system.context.save();
ig.system.context.font=25*this.bodySize+"px interval";
ig.system.context.fillStyle=
"#ffffff";
ig.system.context.textAlign="center";
ig.system.context.fillText(this.word,this.pos.x+this.size.x/2,this.pos.y+this.size.y/1.5);
ig.system.context.restore()
}
})
});
ig.baked=!0;

ig.module("game.entities.board.board-select-level").requires("impact.entity","game.entities.buttons.button-start").defines(function(){
EntityBoardSelectLevel=ig.Entity.extend({
size:{
x:325,y:238
},zIndex:1E3,type:ig.Entity.TYPE.B,alpha:0,animSheet:new ig.AnimationSheet("media/graphics/game/props/select-level-board.png",325,238),init:function(b,c,d){
this.parent(b,c,d);
this.tweenIN();
this.addAnim("idle",1,[0]);
this.button=ig.game.spawnEntity(EntityButtonStart,this.pos.x+this.size.x/2-103,this.pos.y+170)
},
update:function(){
this.parent();
this.button&&(this.button.pos.x=this.pos.x+this.size.x/2-103,this.button.pos.y=this.pos.y+170);
if(ig.game.pointer&&!this.disappear&&this.canClick&&ig.input.pressed("click")){
var b=ig.game.pointer;
b.pos.x>this.pos.x&&b.pos.x<this.pos.x+this.size.x&&b.pos.y>this.pos.y&&b.pos.y<this.pos.y+this.size.y||this.tweenOUT()
}this.canClick?!0==this.disappear&&0.05<this.alpha&&(this.alpha-=0.05):0.4>this.alpha&&(this.alpha+=0.05)
},tweenIN:function(){
this.tween({
pos:{
x:ig.system.width/
2-this.size.x/2
}
},0.5,{
onComplete:function(){
this.canClick=!0
}.bind(this),easing:ig.Tween.Easing.Back.EaseOut,delay:0
}).start()
},tweenOUT:function(){
this.disappear=!0;
this.tween({
pos:{
x:ig.system.width
}
},0.2,{
onComplete:function(){
this.button.kill();
this.kill()
}.bind(this),easing:ig.Tween.Easing.Linear.EaseNone,delay:0
}).start()
},draw:function(){
var b=ig.system.context;
b.save();
b.globalAlpha=this.alpha;
b.fillStyle="#000000";
b.fillRect(0,0,ig.system.width,ig.system.height);
b.restore();
this.parent();

ig.system.context.save();
ig.system.context.font="40px interval";
ig.system.context.fillStyle="#000000";
ig.system.context.textAlign="center";
var c=this.pos.y+50;
ig.system.context.fillText("Level  "+ig.game.selectedLevel,this.pos.x+this.size.x/2,c);
ig.system.context.restore();
ig.system.context.save();
ig.system.context.font="20px interval";
ig.system.context.fillStyle="#000000";
ig.system.context.textAlign="center";
for(var c=this.pos.y+130,d=1;
d<=ig.game.target.length;
d++)ig.system.context.fillText(ig.game.target[d-
1].number,this.pos.x+(this.size.x/5*d+1)-1,c);
ig.system.context.restore();
for(c=1;
c<=ig.game.target.length;
c++)d=360*(Math.PI/90),b.save(),b.beginPath(),b.arc(this.pos.x+this.size.x/5*c,this.pos.y+this.size.y/2.6,10,0,d,!1),c&&("green"==ig.game.target[c-1].color&&(b.fillStyle="#86C77A"),"red"==ig.game.target[c-1].color&&(b.fillStyle="#F77259"),"yellow"==ig.game.target[c-1].color&&(b.fillStyle="#F7D14F"),"purple"==ig.game.target[c-1].color&&(b.fillStyle="#D26FC0"),"blue"==ig.game.target[c-1].color&&
(b.fillStyle="#4FC3E4")),b.fill(),b.restore()
}
})
});
ig.baked=!0;

ig.module("game.entities.buttons.button-map").requires("impact.entity","game.entities.board.board-select-level").defines(function(){
EntityButtonMap=ig.Entity.extend({
size:{
x:50,y:50
},type:ig.Entity.TYPE.B,radius:20,radius2:23,maxRadius:28,alpha:1,degree:360,zIndex:500,statusWidth:0,statusHeight:0,sizeStar1:15,sizeStar2:15,sizeStar3:15,buttonStatus:new ig.Image("media/graphics/game/buttons/button-status.png"),init:function(b,c,d){
this.parent(b,c,d);
!0==ig.game.storage.get("CONNECT THE DOTS GAME STORAGE")[this.number-
1].passed&&!1==ig.game.storage.get("CONNECT THE DOTS GAME STORAGE")[this.number-1].done&&(this.sizeStar3=this.sizeStar2=this.sizeStar1=0)
},update:function(){
this.parent();
this.setPosition();
this.pos.y<=ig.system.height&&0<=this.pos.y+this.size.y&&(1!=this.number&&!0==ig.game.storage.get("CONNECT THE DOTS GAME STORAGE")[this.number-2].passed?this.passed=!0:1==this.number&&(this.passed=!0),this.selected=this.number==ig.game.selectedLevel?!0:!1)
},drawStar:function(){
if(this.pos.y<=ig.system.height&&
0<=this.pos.y+this.size.y){
var b=ig.system.context;
if(!0==ig.game.storage.get("CONNECT THE DOTS GAME STORAGE")[this.number-1].passed){
!1==ig.game.storage.get("CONNECT THE DOTS GAME STORAGE")[this.number-1].done&&(20>this.sizeStar1&&!this.minimize1?(ig.game.stopButton=!0,this.sound1||(ig.soundHandler.playSound(ig.soundHandler.SOUNDID.star),this.sound1=!0),this.sizeStar1+=2):(this.minimize1=!0,15<this.sizeStar1&&(this.sizeStar1-=1)),20>this.sizeStar2&&this.minimize1&&!this.minimize2?(!this.sound2&&
2<=ig.game.storage.get("CONNECT THE DOTS GAME STORAGE")[this.number-1].star&&(ig.soundHandler.playSound(ig.soundHandler.SOUNDID.star),this.sound2=!0),this.sizeStar2+=2):this.minimize1&&(this.minimize2=!0,15<this.sizeStar2&&(this.sizeStar2-=1)),20>this.sizeStar3&&this.minimize2&&!this.minimize3?(!this.sound3&&3<=ig.game.storage.get("CONNECT THE DOTS GAME STORAGE")[this.number-1].star&&(ig.soundHandler.playSound(ig.soundHandler.SOUNDID.star),this.sound3=!0),this.sizeStar3+=2):this.minimize2&&(this.minimize3=
!0,15<this.sizeStar3?this.sizeStar3-=1:(ig.game.stopButton=!1,ig.game.selectedLevel<ig.game.totalLevel&&(ig.game.selectedLevel+=1),this.selected=!1,ig.game.doneStatus[this.number]=!0,ig.game.saveStorage())));
var c=this.pos.x,d=this.pos.x+50,f=this.pos.y-5,j=this.pos.x+25,n=this.pos.y-15,y=this.sizeStar1,r=this.sizeStar2,x=this.sizeStar3;
if(1<this.sizeStar1){
b.save();
b.beginPath();
b.translate(c,f);
b.rotate(Math.PI/5);
b.moveTo(0,0-(y-2));
for(c=0;
5>c;
c++)b.rotate(Math.PI/5),b.lineTo(0,0-0.5*(y-2)),b.rotate(Math.PI/
5),b.lineTo(0,0-(y-2));
b.fillStyle=1<=ig.game.storage.get("CONNECT THE DOTS GAME STORAGE")[this.number-1].star?"#F7D14E":"#C7AEB4";
b.fill();
b.restore()
}if(1<this.sizeStar2){
b.save();
b.beginPath();
b.translate(j,n);
b.moveTo(0,0-r);
for(c=0;
5>c;
c++)b.rotate(Math.PI/5),b.lineTo(0,0-0.5*r),b.rotate(Math.PI/5),b.lineTo(0,0-r);
b.fillStyle=2<=ig.game.storage.get("CONNECT THE DOTS GAME STORAGE")[this.number-1].star?"#F7D14E":"#C7AEB4";
b.fill();
b.restore()
}if(1<this.sizeStar3){
b.save();
b.beginPath();
b.translate(d,
f);
b.rotate(Math.PI/-5);
b.moveTo(0,0-(x-2));
for(c=0;
5>c;
c++)b.rotate(Math.PI/5),b.lineTo(0,0-0.5*(x-2)),b.rotate(Math.PI/5),b.lineTo(0,0-(x-2));
b.fillStyle=3<=ig.game.storage.get("CONNECT THE DOTS GAME STORAGE")[this.number-1].star?"#F7D14E":"#C7AEB4";
b.fill();
b.restore()
}
}
}
},clicked:function(){
!ig.game.stopButton&&!(0<ig.game.getEntitiesByType(EntityBoardSelectLevel).length)&&(!ig.game.storage||!(1!=this.number&&!0!=ig.game.storage.get("CONNECT THE DOTS GAME STORAGE")[this.number-2].passed))&&(this.board=
ig.game.spawnEntity(EntityBoardSelectLevel,-500,ig.system.height/2-119,{
mother:this
}),ig.game.selectedLevel=this.number,ig.soundHandler.playSound(ig.soundHandler.SOUNDID.click))
},released:function(){

},setPosition:function(){
switch(this.number){
case 1:this.pos.x=216;
this.pos.y=this.mother.actualPosition+3202;
break;
case 2:this.pos.x=216;
this.pos.y=this.mother.actualPosition+3117;
break;
case 3:this.pos.x=140;
this.pos.y=this.mother.actualPosition+3043;
break;
case 4:this.pos.x=225;
this.pos.y=this.mother.actualPosition+
2965;
break;
case 5:this.pos.x=288;
this.pos.y=this.mother.actualPosition+2872;
break;
case 6:this.pos.x=220;
this.pos.y=this.mother.actualPosition+2795;
break;
case 7:this.pos.x=190;
this.pos.y=this.mother.actualPosition+2705;
break;
case 8:this.pos.x=245;
this.pos.y=this.mother.actualPosition+2630;
break;
case 9:this.pos.x=270;
this.pos.y=this.mother.actualPosition+2550;
break;
case 10:this.pos.x=195;
this.pos.y=this.mother.actualPosition+2470;
break;
case 11:this.pos.x=172;
this.pos.y=this.mother.actualPosition+2373;

break;
case 12:this.pos.x=218;
this.pos.y=this.mother.actualPosition+2288;
break;
case 13:this.pos.x=225;
this.pos.y=this.mother.actualPosition+2195;
break;
case 14:this.pos.x=175;
this.pos.y=this.mother.actualPosition+2113;
break;
case 15:this.pos.x=95;
this.pos.y=this.mother.actualPosition+2027;
break;
case 16:this.pos.x=37;
this.pos.y=this.mother.actualPosition+1930;
break;
case 17:this.pos.x=80;
this.pos.y=this.mother.actualPosition+1794;
break;
case 18:this.pos.x=216;
this.pos.y=this.mother.actualPosition+1725;

break;
case 19:this.pos.x=324;
this.pos.y=this.mother.actualPosition+1698;
break;
case 20:this.pos.x=245;
this.pos.y=this.mother.actualPosition+1630;
break;
case 21:this.pos.x=185;
this.pos.y=this.mother.actualPosition+1573;
break;
case 22:this.pos.x=275;
this.pos.y=this.mother.actualPosition+1485;
break;
case 23:this.pos.x=338;
this.pos.y=this.mother.actualPosition+1390;
break;
case 24:this.pos.x=378;
this.pos.y=this.mother.actualPosition+1275;
break;
case 25:this.pos.x=369;
this.pos.y=this.mother.actualPosition+1187;

break;
case 26:this.pos.x=270;
this.pos.y=this.mother.actualPosition+1075;
break;
case 27:this.pos.x=145;
this.pos.y=this.mother.actualPosition+1020;
break;
case 28:this.pos.x=90;
this.pos.y=this.mother.actualPosition+930;
break;
case 29:this.pos.x=135;
this.pos.y=this.mother.actualPosition+825;
break;
case 30:this.pos.x=148;
this.pos.y=this.mother.actualPosition+720;
break;
case 31:this.pos.x=218;
this.pos.y=this.mother.actualPosition+625;
break;
case 32:this.pos.x=238;
this.pos.y=this.mother.actualPosition+510;
break;

case 33:this.pos.x=170;
this.pos.y=this.mother.actualPosition+435;
break;
case 34:this.pos.x=170;
this.pos.y=this.mother.actualPosition+295;
break;
case 35:this.pos.x=230;
this.pos.y=this.mother.actualPosition+170;
break;
case 36:this.pos.x=215,this.pos.y=this.mother.actualPosition+50
}
},draw:function(){
this.parent();
this.drawStar();
var b=ig.system.context,c=this.radius,d=this.radius2,f=360*(Math.PI/90);
this.selected||this.passed?(this.color="#F77259",this.fontColor="#000000",this.selected&&(this.radius2<this.maxRadius&&
!this.zoomOut?(this.alpha-=0.0050,this.radius2+=0.1):(this.zoomOut=!0,this.radius2>this.maxRadius-5&&this.zoomOut?(this.alpha+=0.0050,this.radius2-=0.1):this.zoomOut=!1))):(this.fontColor=this.color="#C7AEB4",this.alpha=1,this.radius2=this.maxRadius-5);
this.pos.y<=ig.system.height&&0<=this.pos.y+this.size.y&&(b.save(),b.beginPath(),b.globalAlpha=this.alpha,0<c&&(b.arc(this.pos.x+this.size.x/2,this.pos.y+this.size.y/2,d,0,f,!1),b.fillStyle=this.color),b.fill(),b.restore(),b.save(),b.beginPath(),0<
c&&(b.arc(this.pos.x+this.size.x/2,this.pos.y+this.size.y/2,c,0,f,!1),b.fillStyle="#FFE7D6"),b.fill(),b.restore(),ig.system.context.save(),ig.system.context.font="20px interval",ig.system.context.fillStyle=this.fontColor,ig.system.context.textAlign="center",ig.system.context.fillText(this.number,this.pos.x+this.size.x/2-1,this.pos.y+this.size.y/2+7),ig.system.context.restore(),!0==ig.game.storage.get("CONNECT THE DOTS GAME STORAGE")[this.number-1].passed&&!1==ig.game.storage.get("CONNECT THE DOTS GAME STORAGE")[this.number-
1].done||(this.selected?(this.statusHeight<this.buttonStatus.height&&!0!=this.zoomOut1?this.statusHeight+=5:(this.zoomOut1=!0,this.statusHeight>=this.buttonStatus.height-7&&!this.zoomIn?this.statusHeight-=0.2:(this.zoomIn=!0,this.statusHeight<this.buttonStatus.height&&this.zoomIn?this.statusHeight+=0.2:this.zoomIn&&(this.zoomIn=!1))),b.drawImage(this.buttonStatus.data,0,0,this.buttonStatus.width,this.buttonStatus.height,this.pos.x+this.size.x/2-this.buttonStatus.width/2,this.pos.y-this.statusHeight+
10,this.buttonStatus.width,this.statusHeight),!0==ig.game.stopButton&&(ig.game.stopButton=!1)):(this.zoomOut1=!1,this.statusHeight=0)))
}
})
});
ig.baked=!0;

ig.module("game.entities.common.game-targets").requires("impact.entity").defines(function(){
EntityGameTargets=ig.Entity.extend({
init:function(b,c,d){
this.parent(b,c,d)
},update:function(){
this.parent();
this.setTarget()
},setTarget:function(){
var b=ig.game.selectedLevel;
1==b&&(ig.game.target=[{
color:"blue",number:5,cleared:0,end:!1
},{
color:"red",number:5,cleared:0,end:!1
},{
color:"yellow",number:5,cleared:0,end:!1
},{
color:"green",number:5,cleared:0,end:!1
}],ig.game.move=20);
2==b&&(ig.game.target=[{
color:"purple",
number:10,cleared:0,end:!1
},{
color:"yellow",number:10,cleared:0,end:!1
},{
color:"blue",number:10,cleared:0,end:!1
},{
color:"red",number:10,cleared:0,end:!1
}],ig.game.move=20);
3==b&&(ig.game.target=[{
color:"red",number:15,cleared:0,end:!1
},{
color:"blue",number:15,cleared:0,end:!1
},{
color:"green",number:15,cleared:0,end:!1
},{
color:"yellow",number:15,cleared:0,end:!1
}],ig.game.move=20);
4==b&&(ig.game.target=[{
color:"purple",number:20,cleared:0,end:!1
},{
color:"red",number:20,cleared:0,end:!1
},{
color:"green",
number:20,cleared:0,end:!1
},{
color:"yellow",number:20,cleared:0,end:!1
}],ig.game.move=23);
5==b&&(ig.game.target=[{
color:"blue",number:22,cleared:0,end:!1
},{
color:"red",number:22,cleared:0,end:!1
},{
color:"purple",number:22,cleared:0,end:!1
},{
color:"yellow",number:22,cleared:0,end:!1
}],ig.game.move=23);
6==b&&(ig.game.target=[{
color:"red",number:24,cleared:0,end:!1
},{
color:"green",number:24,cleared:0,end:!1
},{
color:"blue",number:24,cleared:0,end:!1
},{
color:"yellow",number:24,cleared:0,end:!1
}],ig.game.move=
23);
7==b&&(ig.game.target=[{
color:"purple",number:25,cleared:0,end:!1
},{
color:"red",number:25,cleared:0,end:!1
},{
color:"green",number:25,cleared:0,end:!1
},{
color:"yellow",number:25,cleared:0,end:!1
}],ig.game.move=27);
8==b&&(ig.game.target=[{
color:"blue",number:25,cleared:0,end:!1
},{
color:"red",number:25,cleared:0,end:!1
},{
color:"purple",number:25,cleared:0,end:!1
},{
color:"yellow",number:25,cleared:0,end:!1
}],ig.game.move=25);
9==b&&(ig.game.target=[{
color:"purple",number:25,cleared:0,end:!1
},{
color:"yellow",
number:25,cleared:0,end:!1
},{
color:"blue",number:25,cleared:0,end:!1
},{
color:"red",number:25,cleared:0,end:!1
}],ig.game.move=25);
10==b&&(ig.game.target=[{
color:"blue",number:18,cleared:0,end:!1
},{
color:"green",number:18,cleared:0,end:!1
},{
color:"red",number:18,cleared:0,end:!1
},{
color:"yellow",number:18,cleared:0,end:!1
}],ig.game.move=18);
11==b&&(ig.game.target=[{
color:"yellow",number:15,cleared:0,end:!1
},{
color:"blue",number:15,cleared:0,end:!1
},{
color:"purple",number:15,cleared:0,end:!1
},{
color:"red",
number:15,cleared:0,end:!1
}],ig.game.move=18);
12==b&&(ig.game.target=[{
color:"purple",number:30,cleared:0,end:!1
},{
color:"red",number:25,cleared:0,end:!1
},{
color:"green",number:25,cleared:0,end:!1
},{
color:"yellow",number:30,cleared:0,end:!1
}],ig.game.move=25);
13==b&&(ig.game.target=[{
color:"green",number:20,cleared:0,end:!1
},{
color:"blue",number:25,cleared:0,end:!1
},{
color:"purple",number:20,cleared:0,end:!1
},{
color:"yellow",number:25,cleared:0,end:!1
}],ig.game.move=25);
14==b&&(ig.game.target=[{
color:"red",
number:25,cleared:0,end:!1
},{
color:"purple",number:25,cleared:0,end:!1
},{
color:"green",number:25,cleared:0,end:!1
},{
color:"yellow",number:25,cleared:0,end:!1
}],ig.game.move=25);
15==b&&(ig.game.target=[{
color:"blue",number:20,cleared:0,end:!1
},{
color:"yellow",number:20,cleared:0,end:!1
},{
color:"red",number:20,cleared:0,end:!1
},{
color:"purple",number:20,cleared:0,end:!1
}],ig.game.move=18);
16==b&&(ig.game.target=[{
color:"purple",number:22,cleared:0,end:!1
},{
color:"red",number:22,cleared:0,end:!1
},{
color:"green",
number:22,cleared:0,end:!1
},{
color:"yellow",number:22,cleared:0,end:!1
}],ig.game.move=20);
17==b&&(ig.game.target=[{
color:"red",number:18,cleared:0,end:!1
},{
color:"blue",number:18,cleared:0,end:!1
},{
color:"green",number:18,cleared:0,end:!1
},{
color:"yellow",number:18,cleared:0,end:!1
}],ig.game.move=15);
18==b&&(ig.game.target=[{
color:"purple",number:15,cleared:0,end:!1
},{
color:"red",number:15,cleared:0,end:!1
},{
color:"green",number:15,cleared:0,end:!1
},{
color:"yellow",number:15,cleared:0,end:!1
}],ig.game.move=
25);
19==b&&(ig.game.target=[{
color:"blue",number:25,cleared:0,end:!1
},{
color:"red",number:25,cleared:0,end:!1
},{
color:"green",number:25,cleared:0,end:!1
},{
color:"yellow",number:25,cleared:0,end:!1
}],ig.game.move=22);
20==b&&(ig.game.target=[{
color:"green",number:25,cleared:0,end:!1
},{
color:"yellow",number:25,cleared:0,end:!1
},{
color:"red",number:25,cleared:0,end:!1
},{
color:"blue",number:25,cleared:0,end:!1
}],ig.game.move=25);
21==b&&(ig.game.target=[{
color:"red",number:30,cleared:0,end:!1
},{
color:"yellow",
number:30,cleared:0,end:!1
},{
color:"purple",number:30,cleared:0,end:!1
},{
color:"blue",number:30,cleared:0,end:!1
}],ig.game.move=25);
22==b&&(ig.game.target=[{
color:"purple",number:30,cleared:0,end:!1
},{
color:"red",number:30,cleared:0,end:!1
},{
color:"green",number:30,cleared:0,end:!1
},{
color:"yellow",number:30,cleared:0,end:!1
}],ig.game.move=23);
23==b&&(ig.game.target=[{
color:"red",number:30,cleared:0,end:!1
},{
color:"blue",number:30,cleared:0,end:!1
},{
color:"green",number:30,cleared:0,end:!1
},{
color:"yellow",
number:30,cleared:0,end:!1
}],ig.game.move=20);
24==b&&(ig.game.target=[{
color:"purple",number:28,cleared:0,end:!1
},{
color:"red",number:28,cleared:0,end:!1
},{
color:"green",number:28,cleared:0,end:!1
},{
color:"yellow",number:28,cleared:0,end:!1
}],ig.game.move=20);
25==b&&(ig.game.target=[{
color:"yellow",number:30,cleared:0,end:!1
},{
color:"red",number:30,cleared:0,end:!1
},{
color:"purple",number:30,cleared:0,end:!1
},{
color:"green",number:30,cleared:0,end:!1
}],ig.game.move=25);
26==b&&(ig.game.target=[{
color:"purple",
number:30,cleared:0,end:!1
},{
color:"red",number:30,cleared:0,end:!1
},{
color:"green",number:30,cleared:0,end:!1
},{
color:"yellow",number:30,cleared:0,end:!1
}],ig.game.move=25);
27==b&&(ig.game.target=[{
color:"blue",number:32,cleared:0,end:!1
},{
color:"red",number:32,cleared:0,end:!1
},{
color:"green",number:32,cleared:0,end:!1
},{
color:"yellow",number:32,cleared:0,end:!1
}],ig.game.move=23);
28==b&&(ig.game.target=[{
color:"green",number:32,cleared:0,end:!1
},{
color:"purple",number:32,cleared:0,end:!1
},{
color:"red",
number:32,cleared:0,end:!1
},{
color:"yellow",number:32,cleared:0,end:!1
}],ig.game.move=25);
29==b&&(ig.game.target=[{
color:"purple",number:30,cleared:0,end:!1
},{
color:"red",number:30,cleared:0,end:!1
},{
color:"green",number:30,cleared:0,end:!1
},{
color:"yellow",number:30,cleared:0,end:!1
}],ig.game.move=20);
30==b&&(ig.game.target=[{
color:"red",number:25,cleared:0,end:!1
},{
color:"blue",number:25,cleared:0,end:!1
},{
color:"purple",number:25,cleared:0,end:!1
},{
color:"yellow",number:25,cleared:0,end:!1
}],ig.game.move=
25);
31==b&&(ig.game.target=[{
color:"purple",number:35,cleared:0,end:!1
},{
color:"green",number:35,cleared:0,end:!1
},{
color:"red",number:35,cleared:0,end:!1
},{
color:"blue",number:35,cleared:0,end:!1
}],ig.game.move=23);
32==b&&(ig.game.target=[{
color:"purple",number:35,cleared:0,end:!1
},{
color:"green",number:35,cleared:0,end:!1
},{
color:"red",number:35,cleared:0,end:!1
},{
color:"blue",number:35,cleared:0,end:!1
}],ig.game.move=25);
33==b&&(ig.game.target=[{
color:"red",number:25,cleared:0,end:!1
},{
color:"yellow",
number:30,cleared:0,end:!1
},{
color:"blue",number:25,cleared:0,end:!1
},{
color:"purple",number:30,cleared:0,end:!1
}],ig.game.move=20);
34==b&&(ig.game.target=[{
color:"purple",number:25,cleared:0,end:!1
},{
color:"green",number:25,cleared:0,end:!1
},{
color:"blue",number:25,cleared:0,end:!1
},{
color:"yellow",number:25,cleared:0,end:!1
}],ig.game.move=15);
35==b&&(ig.game.target=[{
color:"purple",number:50,cleared:0,end:!1
},{
color:"red",number:50,cleared:0,end:!1
},{
color:"green",number:50,cleared:0,end:!1
},{
color:"yellow",
number:50,cleared:0,end:!1
}],ig.game.move=40);
36==b&&(ig.game.target=[{
color:"red",number:100,cleared:0,end:!1
},{
color:"purple",number:100,cleared:0,end:!1
},{
color:"yellow",number:100,cleared:0,end:!1
},{
color:"blue",number:100,cleared:0,end:!1
}],ig.game.move=55);
ig.game.initMove=ig.game.move
}
})
});
ig.baked=!0;

ig.module("game.entities.common.maps").requires("impact.entity","game.entities.buttons.button-map","game.entities.common.game-targets").defines(function(){
EntityMaps=ig.Entity.extend({
size:{
x:10,y:10
},zIndex:10,mapmovement:0,movementspeed:40,initSpeed:0,distance:0,initY:null,up:!1,tweenBack:3,vel:{
x:0,y:0
},map:new ig.Image("media/graphics/game/props/map.png"),init:function(b,c,d){
this.parent(b,c,d);
this.savePosition();
this.initPosition=this.actualPosition;
ig.global.wm||(this.spawnButton(),ig.game.spawnEntity(EntityGameTargets,
0,0),this.mouseTimer=new ig.Timer)
},savePosition:function(){
1==ig.game.selectedLevel&&(this.actualPosition=-2758);
2==ig.game.selectedLevel&&(this.actualPosition=-2755);
3==ig.game.selectedLevel&&(this.actualPosition=-2705);
4==ig.game.selectedLevel&&(this.actualPosition=-2630);
5==ig.game.selectedLevel&&(this.actualPosition=-2554);
6==ig.game.selectedLevel&&(this.actualPosition=-2473);
7==ig.game.selectedLevel&&(this.actualPosition=-2380);
8==ig.game.selectedLevel&&(this.actualPosition=-2309);
9==ig.game.selectedLevel&&
(this.actualPosition=-2238);
10==ig.game.selectedLevel&&(this.actualPosition=-2167);
11==ig.game.selectedLevel&&(this.actualPosition=-2068);
12==ig.game.selectedLevel&&(this.actualPosition=-1956);
13==ig.game.selectedLevel&&(this.actualPosition=-1883);
14==ig.game.selectedLevel&&(this.actualPosition=-1768);
15==ig.game.selectedLevel&&(this.actualPosition=-1686);
16==ig.game.selectedLevel&&(this.actualPosition=-1614);
17==ig.game.selectedLevel&&(this.actualPosition=-1467);
18==ig.game.selectedLevel&&(this.actualPosition=
-1378);
19==ig.game.selectedLevel&&(this.actualPosition=-1351);
20==ig.game.selectedLevel&&(this.actualPosition=-1300);
21==ig.game.selectedLevel&&(this.actualPosition=-1238);
22==ig.game.selectedLevel&&(this.actualPosition=-1154);
23==ig.game.selectedLevel&&(this.actualPosition=-1054);
24==ig.game.selectedLevel&&(this.actualPosition=-830);
25==ig.game.selectedLevel&&(this.actualPosition=-816);
26==ig.game.selectedLevel&&(this.actualPosition=-721);
27==ig.game.selectedLevel&&(this.actualPosition=-699);
28==
ig.game.selectedLevel&&(this.actualPosition=-618);
29==ig.game.selectedLevel&&(this.actualPosition=-501);
30==ig.game.selectedLevel&&(this.actualPosition=-394);
31==ig.game.selectedLevel&&(this.actualPosition=-252);
32==ig.game.selectedLevel&&(this.actualPosition=-182);
33==ig.game.selectedLevel&&(this.actualPosition=-70);
34==ig.game.selectedLevel&&(this.actualPosition=0);
35==ig.game.selectedLevel&&(this.actualPosition=0);
36==ig.game.selectedLevel&&(this.actualPosition=0)
},spawnButton:function(){
for(var b=
36;
1<=b;
b--)ig.game.spawnEntity(EntityButtonMap,this.pos.x,this.pos.y,{
mother:this,number:b
})
},update:function(){
this.parent();
ig.ua.mobile||this.checkMouseWheele();
ig.game.pointer&&ig.game.pointer.update();
if(ig.input.state("click")&&!ig.game.stopButton&&0>=ig.game.getEntitiesByType(EntityBoardSelectLevel).length){
if(!this.initPosition||null==this.initPosition)this.initPosition=this.turnUp?this.actualPosition+this.tweenBack:this.turnDown?this.actualPosition-this.tweenBack:this.actualPosition+this.tweenBack,
this.tweenBack=0;
if(!this.tweenBackTimer||null==this.tweenBackTimer)this.tweenBackTimer=new ig.Timer;
null==this.initY&&(this.initY=ig.game.pointer.pos.y);
this.actualPosition>=ig.system.height-this.map.height+10&&0>=this.actualPosition&&(this.minusMap=this.initPosition+ig.game.pointer.pos.y,this.actualPosition=this.minusMap-this.initY);
this.actualPosition<ig.system.height-this.map.height+10&&(this.actualPosition=ig.system.height-this.map.height+10);
0<this.actualPosition&&(this.actualPosition=0);
ig.ua.mobile?
this.mouseTimer&&0.2<this.mouseTimer.delta()&&(this.initMouse=ig.game.pointer.pos.y,this.mouseTimer.reset()):this.mouseTimer&&0.05<this.mouseTimer.delta()&&(this.initMouse=ig.game.pointer.pos.y,this.mouseTimer.reset());
this.initMouse&&0<ig.game.pointer.pos.y-this.initMouse&&(this.turnDown=!1,this.turnUp=!0,this.tweenBack=(ig.game.pointer.pos.y-this.initMouse)/10);
this.initMouse&&0>ig.game.pointer.pos.y-this.initMouse&&(this.turnDown=!0,this.turnUp=!1,this.tweenBack=(ig.game.pointer.pos.y-this.initMouse)/
10)
}else this.actualPosition>=ig.system.height-this.map.height+30&&-20>=this.actualPosition&&(0<this.tweenBack&&this.turnUp&&(this.tweenBack-=0.2,this.actualPosition+=this.tweenBack),0>this.tweenBack&&this.turnDown&&(this.tweenBack+=0.2,this.actualPosition+=this.tweenBack));
ig.input.released("click")&&(this.initPosition=this.initY=null);
10<ig.game.mapmovement&&ig.game.mapmovement<this.map.height-ig.system.height-15&&(ig.game.mapmovement+=this.distance/50)
},checkMouseWheele:function(){

},draw:function(){
this.map.draw(0,
this.actualPosition);
this.parent()
}
})
});
ig.baked=!0;

ig.module("game.levels.maplevel").requires("impact.image","game.entities.common.maps").defines(function(){
LevelMaplevel={
entities:[{
type:"EntityMaps",x:644,y:196
}],layer:[{
name:"new_layer_0",width:15,height:20,linkWithCollision:!1,visible:1,tilesetName:"media/graphics/game/background/background.png",repeat:!1,preRender:!0,distance:"1",tilesize:32,foreground:!1,data:[[1,2,3,4,5,6,7,8,9,10,11,12,13,14,15],[16,17,18,19,20,21,22,23,24,25,26,27,28,29,30],[31,32,33,34,35,36,37,38,39,40,41,42,43,44,45],
[46,47,48,49,50,51,52,53,54,55,56,57,58,59,60],[61,62,63,64,65,66,67,68,69,70,71,72,73,74,75],[76,77,78,79,80,81,82,83,84,85,86,87,88,89,90],[91,92,93,94,95,96,97,98,99,100,101,102,103,104,105],[106,107,108,109,110,111,112,113,114,115,116,117,118,119,120],[121,122,123,124,125,126,127,128,129,130,131,132,133,134,135],[136,137,138,139,140,141,142,143,144,145,146,147,148,149,150],[151,152,153,154,155,156,157,158,159,160,161,162,163,164,165],[166,167,168,169,170,171,172,173,174,175,176,177,178,179,180],
[181,182,183,184,185,186,187,188,189,190,191,192,193,194,195],[196,197,198,199,200,201,202,203,204,205,206,207,208,209,210],[211,212,213,214,215,216,217,218,219,220,221,222,223,224,225],[226,227,228,229,230,231,232,233,234,235,236,237,238,239,240],[241,242,243,244,245,246,247,248,249,250,251,252,253,254,255],[256,257,258,259,260,261,262,263,264,265,266,267,268,269,270],[271,272,273,274,275,276,277,278,279,280,281,282,283,284,285],[286,287,288,289,290,291,292,293,294,295,296,297,298,299,300]]
}]
};
LevelMaplevelResources=
[new ig.Image("media/graphics/game/background/background.png")]
});
ig.baked=!0;

ig.module("game.entities.items.color-tile").requires("impact.entity").defines(function(){
EntityColorTile=ig.Entity.extend({
zIndex:50,size:{
x:50,y:50
},type:ig.Entity.TYPE.B,background:new ig.Image("media/graphics/game/background/background.png"),isSnack:!1,ignorePause:!0,degree:0,radius:0,maxRadius:18,tweenPosY:0,tweenPosX:0,point:10,bonus:10,bonusTween:0,lineWidth:5,alpha:1,init:function(b,c,d){
this.parent(b,c,d);
this.size.x=this.mother.tileSize.x;
this.size.y=this.mother.tileSize.y;
this.initPosX=
this.pos.x
},update:function(){
this.parent();
this.checkNeighbour();
this.changeColorNow();
ig.input.state("click")?(this.goToStep4=this.goToStep3=this.goToStep2=!1,this.isClicking=!0):this.isSnack||this.checkPowerup();
ig.input.released("click")&&(this.isClicking=!1,this.mother.checkMatchedGroup());
0>this.mother.matchGroup.indexOf(this)&&!this.destroying&&(this.selected=!1);
this.checkIfMatched();
this.pos.x=this.initPosX-ig.game.pausePlace;
if(1==ig.game.selectedLevel)if(7==ig.game.tutorialStage){
if(57==
this.number||49==this.number||41==this.number||42==this.number||52==this.number)this.zIndex=1E3
}else this.zIndex=50;
else if(2==ig.game.selectedLevel)if(3==ig.game.tutorialStage||2==ig.game.tutorialStage){
if(68==this.number||58==this.number||50==this.number||60==this.number)this.zIndex=1E3
}else 4==ig.game.tutorialStage||6==ig.game.tutorialStage||5==ig.game.tutorialStage?59==this.number&&(this.zIndex=1E3):this.zIndex=50
},clicked:function(){
if(0!=this.color){
if(!0==ig.game.tutorial)if(1==ig.game.selectedLevel&&
!1==_STRINGS.TUTORIAL[ig.game.tutorialLevel].lvl[ig.game.tutorialStage].clickable){
if(!(57==this.number||49==this.number||41==this.number||42==this.number||52==this.number))return
}else if(2==ig.game.selectedLevel&&!1==_STRINGS.TUTORIAL[ig.game.tutorialLevel].lvl[ig.game.tutorialStage].clickable)if(3==ig.game.tutorialStage){
if(!(68==this.number||58==this.number||50==this.number||60==this.number))return
}else{
if(5==ig.game.tutorialStage&&59!=this.number)return
}else return;
if(!0!=ig.game.freeze&&this.stopNewBorn&&
!this.destroying){
this.stopNewBorn=!1;
this.mother.powerupsColor=this.color;
this.mother.launchPowerup();
for(var b=ig.game.getEntitiesByType(EntityColorTile),c=0;
c<b.length;
c++)b[c].color==this.powerupsColor&&0!=this.number&&this.mother.numberOfPowerups.push(b[c]);
this.mother.matchGroup.push(this);
this.bonus=5*this.bonus*this.mother.numberOfPowerups.length;
this.mother.numberOfPowerups=[];
ig.game.bonus+=this.bonus;
this.destroying=!0
}
}
},clicking:function(){
if(0!=this.color){
if(!0==ig.game.tutorial)if(1==
ig.game.selectedLevel&&!1==_STRINGS.TUTORIAL[ig.game.tutorialLevel].lvl[ig.game.tutorialStage].clickable){
if(!(57==this.number||49==this.number||41==this.number||42==this.number||52==this.number))return
}else if(2==ig.game.selectedLevel&&!1==_STRINGS.TUTORIAL[ig.game.tutorialLevel].lvl[ig.game.tutorialStage].clickable){
if(!(68==this.number||58==this.number||50==this.number||60==this.number))return
}else return;
if(!0!=ig.game.freeze&&!ig.input.released("click"))if(1>this.mother.matchGroup.length)!this.isPowerups&&
0!=this.number&&(this.mother.matchGroup.push(this),0==this.mother.matchGroup.indexOf(this)&&ig.soundHandler.playSound(ig.soundHandler.SOUNDID.sfx1)),this.newBorn=!1,this.selected=!0;
else if(0<this.mother.matchGroup.length&&!0==this.canLink)if(this.color==this.mother.matchGroup[0].color&&0>this.mother.matchGroup.indexOf(this))!0!=this.mother.reachedTail&&(!this.isPowerups&&0!=this.number&&(this.mother.matchGroup.push(this),1==this.mother.matchGroup.indexOf(this)&&ig.soundHandler.playSound(ig.soundHandler.SOUNDID.sfx2),
2==this.mother.matchGroup.indexOf(this)&&ig.soundHandler.playSound(ig.soundHandler.SOUNDID.sfx3),3==this.mother.matchGroup.indexOf(this)&&ig.soundHandler.playSound(ig.soundHandler.SOUNDID.sfx4),4==this.mother.matchGroup.indexOf(this)&&ig.soundHandler.playSound(ig.soundHandler.SOUNDID.sfx5),5==this.mother.matchGroup.indexOf(this)&&ig.soundHandler.playSound(ig.soundHandler.SOUNDID.sfx6),6==this.mother.matchGroup.indexOf(this)&&ig.soundHandler.playSound(ig.soundHandler.SOUNDID.sfx7),7==this.mother.matchGroup.indexOf(this)&&
ig.soundHandler.playSound(ig.soundHandler.SOUNDID.sfx8),8==this.mother.matchGroup.indexOf(this)&&ig.soundHandler.playSound(ig.soundHandler.SOUNDID.sfx9),9<=this.mother.matchGroup.indexOf(this)&&ig.soundHandler.playSound(ig.soundHandler.SOUNDID.sfx10)),this.newBorn=!1,this.selected=!0);
else if(!0==this.selected&&(this.mother.matchGroup[this.mother.matchGroup.length-1]!=this&&!0!=this.mother.reachedTail&&(this.newBorn=!1),this.mother.matchGroup.length>this.mother.matchGroup.indexOf(this)+1))if(this.mother.matchGroup.length>
this.mother.matchGroup.indexOf(this)+1+2&&!this.reachedTail){
if(!0!=this.mother.reachedTail){
if(!this.isPowerups&&0!=this.number){
for(var b=0;
b<this.mother.matchGroup.length-this.mother.matchGroup.indexOf(this);
b++)this.mother.matchGroup[this.mother.matchGroup.indexOf(this)+b].surrounded=!0;
this.mother.matchGroup.push(this)
}this.newBorn=!1;
for(b=0;
b<this.mother.matchGroup.length;
b++)this.mother.matchGroup[b].isSnack=!0;
this.reachedTail=!0;
ig.soundHandler.playSound(ig.soundHandler.SOUNDID.sfxKill);

this.mother.reachedTail=!0
}
}else if(!this.reachedTail){
for(b=0;
b<this.mother.matchGroup.length;
b++)this.mother.matchGroup[b].isSnack=!1;
0==this.mother.matchGroup.indexOf(this)&&ig.soundHandler.playSound(ig.soundHandler.SOUNDID.sfx1);
1==this.mother.matchGroup.indexOf(this)&&ig.soundHandler.playSound(ig.soundHandler.SOUNDID.sfx2);
2==this.mother.matchGroup.indexOf(this)&&ig.soundHandler.playSound(ig.soundHandler.SOUNDID.sfx3);
3==this.mother.matchGroup.indexOf(this)&&ig.soundHandler.playSound(ig.soundHandler.SOUNDID.sfx4);

4==this.mother.matchGroup.indexOf(this)&&ig.soundHandler.playSound(ig.soundHandler.SOUNDID.sfx5);
5==this.mother.matchGroup.indexOf(this)&&ig.soundHandler.playSound(ig.soundHandler.SOUNDID.sfx6);
6==this.mother.matchGroup.indexOf(this)&&ig.soundHandler.playSound(ig.soundHandler.SOUNDID.sfx7);
7==this.mother.matchGroup.indexOf(this)&&ig.soundHandler.playSound(ig.soundHandler.SOUNDID.sfx8);
8==this.mother.matchGroup.indexOf(this)&&ig.soundHandler.playSound(ig.soundHandler.SOUNDID.sfx9);
9<=this.mother.matchGroup.indexOf(this)&&
ig.soundHandler.playSound(ig.soundHandler.SOUNDID.sfx10);
this.mother.reachedTail=!1;
this.mother.matchGroup[this.mother.matchGroup.length-1].reachedTail=!1;
this.mother.surrounded=!1;
this.mother.matchGroup[this.mother.matchGroup.length-1].surrounded=!1;
this.mother.matchGroup.length-=this.mother.matchGroup.length-(this.mother.matchGroup.indexOf(this)+1)
}
}
},released:function(){

},checkIfMatched:function(){
this.destroying&&(this.destroyTimer||(this.destroyTimer=new ig.Timer,ig.game.freeze=!0,ig.game.nextMove=
!1),this.destroyTimer&&this.destroyTimer.delta()>this.mother.matchGroup.indexOf(this)/5&&(this.showBonus=!0,10>this.radius&&(this.selected=!1),0<this.radius?this.radius-=1:(this.killByPowerUp||(ig.soundHandler.playSound(ig.soundHandler.SOUNDID.sfxKill),this.checkSurroundColor()),this.mother.tile[this.posY][this.posX]="EMPTY",this.kill(),this.mother.matchGroup.indexOf(this)==this.mother.matchGroup.length-1?(this.mother.matchGroup=[],this.mother.spawnNewTile(),this.mother.paused||(ig.game.freeze=!1,
ig.game.nextMove=!0,ig.game.minusMove=!1)):!0==this.mother.reachedTail&&this.mother.matchGroup.indexOf(this)==this.mother.matchGroup.length-2&&(this.mother.matchGroup=[],this.mother.spawnNewTile(),this.mother.paused||(ig.game.freeze=!1,ig.game.nextMove=!0,ig.game.minusMove=!1)))))
},checkSurroundColor:function(){
this.posY<this.mother.tileDimension.y-1&&null!=this.mother.tile[this.posY+1][this.posX]&&("EMPTY"!=this.mother.tile[this.posY+1][this.posX]&&!0!=this.mother.tile[this.posY+1][this.posX].destroying&&
!0!=this.isPowerups)&&this.mother.tile[this.posY+1][this.posX].changeColor();
0<this.posY&&null!=this.mother.tile[this.posY-1][this.posX]&&("EMPTY"!=this.mother.tile[this.posY-1][this.posX]&&!0!=this.mother.tile[this.posY-1][this.posX].destroying&&!0!=this.isPowerups)&&this.mother.tile[this.posY-1][this.posX].changeColor();
this.posX<this.mother.tileDimension.x-1&&null!=this.mother.tile[this.posY][this.posX+1]&&("EMPTY"!=this.mother.tile[this.posY][this.posX+1]&&!0!=this.mother.tile[this.posY][this.posX+
1].destroying&&!0!=this.isPowerups)&&this.mother.tile[this.posY][this.posX+1].changeColor();
0<this.posX&&null!=this.mother.tile[this.posY][this.posX-1]&&("EMPTY"!=this.mother.tile[this.posY][this.posX-1]&&!0!=this.mother.tile[this.posY][this.posX-1].destroying&&!0!=this.isPowerups)&&this.mother.tile[this.posY][this.posX-1].changeColor()
},checkPowerup:function(){
if(!0==this.mother.reachedTail){
for(var b=0;
b<this.mother.tileDimension.x-this.posX;
b++)!0==this.mother.tile[this.posY][this.posX+b].isSnack&&
!0==this.mother.tile[this.posY][this.posX+b].surrounded&&(this.goToStep2=!0);
if(!0==this.goToStep2)for(b=0;
b<=this.posX;
b++)!0==this.mother.tile[this.posY][this.posX-b].isSnack&&!0==this.mother.tile[this.posY][this.posX-b].surrounded&&(this.goToStep3=!0);
if(!0==this.goToStep3)for(b=0;
b<=this.posY;
b++)!0==this.mother.tile[this.posY-b][this.posX].isSnack&&!0==this.mother.tile[this.posY-b][this.posX].surrounded&&(this.goToStep4=!0);
if(!0==this.goToStep4)for(b=0;
b<this.mother.tileDimension.y-this.posY;
b++)!0==
this.mother.tile[this.posY+b][this.posX].isSnack&&!0==this.mother.tile[this.posY+b][this.posX].surrounded&&(this.isPowerups=!0)
}
},changeColor:function(){
this.waitingToChangeColor=!0
},changeColorNow:function(){
!0==this.waitingToChangeColor&&!ig.game.freeze&&!this.changingColor&&!this.isPowerups&&(this.newBorn=!1,this.color=Math.floor(5*Math.random())+1,this.changingColor=!0,this.waitingToChangeColor=!1)
},draw:function(){
var b=ig.system.context;
this.drawConnectionLine(b);
this.parent();
ig.game.getEntitiesByType(EntityPointer);

this.number&&this.mother.timer&&this.mother.timer.delta()>this.number/this.mother.smallerNumber/3&&(200>this.degree&&!this.destroying?this.degree+=4:200<=this.degree&&this.isPowerups&&(this.color=this.powerupsColor,this.degree=0),this.radius<this.maxRadius+5&&!this.newBorn&&!this.destroying&&!this.stopNewBorn?this.radius+=1:this.stopNewBorn||(this.newBorn=!0,!0==this.newBorn&&this.radius>this.maxRadius&&(this.changingColor=!1,this.radius-=0.5,this.number==this.mother.largestNumber&&!this.mother.paused&&
(ig.game.nextMove=!0,ig.game.freeze=!1))));
if(this.number){
var c=this.radius,d=360*(Math.PI/90),f=Math.PI/90*this.degree;
b.save();
b.globalAlpha=this.alpha;
b.beginPath();
0<c&&(b.arc(this.pos.x+this.size.x/2,this.pos.y+this.size.y/2,c,0,d,!1),!0==this.mother.reachedTail&&!0==this.selected?b.fillStyle="#FFCCFF":(0==this.color&&(b.fillStyle="#000000",this.trueColor="black"),1==this.color&&(b.fillStyle="#86C77A",this.trueColor="green"),2==this.color&&(b.fillStyle="#F77259",this.trueColor="red"),3==this.color&&
(b.fillStyle="#F7D14F",this.trueColor="yellow"),4==this.color&&(b.fillStyle="#D26FC0",this.trueColor="purple"),5==this.color&&(b.fillStyle="#4FC3E4",this.trueColor="blue")));
b.fill();
b.restore();
if(this.isPowerups){
this.newBorn&&(this.stopNewBorn||(this.stopNewBorn=!0),this.radius<this.maxRadius+5&&!this.zooming?this.radius+=0.1:(this.zooming=!0,this.radius>this.maxRadius?this.radius-=0.1:this.zooming=!1));
b.save();
b.beginPath();
if(0<c){
b.arc(this.pos.x+this.size.x/2,this.pos.y+this.size.y/2,c,0,
f,!1);
if(0==this.degree)switch(Math.floor(5*Math.random())+1){
case 1:this.powerupsColor=1;
break;
case 2:this.powerupsColor=2;
break;
case 3:this.powerupsColor=3;
break;
case 4:this.powerupsColor=4;
break;
case 5:this.powerupsColor=5
}1==this.powerupsColor&&(b.fillStyle="#86C77A");
2==this.powerupsColor&&(b.fillStyle="#F77259");
3==this.powerupsColor&&(b.fillStyle="#F7D14F");
4==this.powerupsColor&&(b.fillStyle="#D26FC0");
5==this.powerupsColor&&(b.fillStyle="#4FC3E4")
}b.fill();
b.restore()
}this.drawBonusPoint(b)
}
},
drawBonusPoint:function(b){
if(this.showBonus){
if(!this.killByPowerUp&&!this.isPowerups){
if(!this.saveGameBonus){
this.bonus=this.mother.matchGroup.indexOf(this)*this.point+10;
ig.game.bonus+=this.bonus;
this.saveGameBonus=!0;
for(var c=0;
c<ig.game.target.length;
c++)this.trueColor==ig.game.target[c].color&&(ig.game.target[c].cleared+=1)
}
}else if(!this.saveGameBonus){
this.saveGameBonus=!0;
for(c=0;
c<ig.game.target.length;
c++)this.trueColor==ig.game.target[c].color&&(ig.game.target[c].cleared+=1)
}this.killByPowerUp||
(this.zIndex+=10,this.bonusTween+=1,b.save(),ig.system.context.font="15px interval",b.fillStyle="#F7D14E",ig.system.context.textAlign="center",ig.system.context.fillText(this.bonus,ig.system.width*(ig.game.bonus/ig.game.bonusPerStage)+this.mother.tweenPosition,ig.system.height-25-this.bonusTween),b.restore())
}
},drawConnectionLine:function(b){
if(!0==this.selected&&0<this.mother.matchGroup.indexOf(this)){
this.destroyTimer&&this.destroyTimer.delta()>this.mother.matchGroup.indexOf(this)/5&&this.destroying&&
0<this.lineWidth&&(this.lineWidth-=2);
var c=this.mother.matchGroup[this.mother.matchGroup.indexOf(this)-1];
0<this.lineWidth&&(b.save(),b.beginPath(),b.moveTo(this.pos.x+this.size.x/2,this.pos.y+this.size.y/2),b.lineTo(c.pos.x+c.size.x/2,c.pos.y+c.size.y/2),b.lineWidth=this.lineWidth,!0==this.mother.reachedTail?b.strokeStyle="#FFCCFF":(1==this.color&&(b.strokeStyle="#86C77A"),2==this.color&&(b.strokeStyle="#F77259"),3==this.color&&(b.strokeStyle="#F7D14F"),4==this.color&&(b.strokeStyle="#D26FC0"),
5==this.color&&(b.strokeStyle="#4FC3E4")),b.stroke(),b.restore())
}this.reachedTail&&(c=this.mother.matchGroup[this.mother.matchGroup.length-2],b.save(),b.beginPath(),b.moveTo(this.pos.x+this.size.x/2,this.pos.y+this.size.y/2),b.lineTo(c.pos.x+c.size.x/2,c.pos.y+c.size.y/2),b.lineWidth=5,b.strokeStyle="#FFCCFF",b.stroke(),b.restore())
},checkNeighbour:function(){
if(0<this.mother.matchGroup.length){
var b=this.mother.matchGroup[this.mother.matchGroup.length-1];
this.canLink=this.posX==b.posX+1&&this.posY==
b.posY||this.posX==b.posX+1&&this.posY==b.posY+1||this.posX==b.posX+1&&this.posY==b.posY-1||this.posX==b.posX-1&&this.posY==b.posY||this.posX==b.posX-1&&this.posY==b.posY+1||this.posX==b.posX-1&&this.posY==b.posY-1||this.posY==b.posY+1&&this.posX==b.posX||this.posY==b.posY+1&&this.posX==b.posX+1||this.posY==b.posY+1&&this.posX==b.posX-1||this.posY==b.posY-1&&this.posX==b.posX||this.posY==b.posY-1&&this.posX==b.posX+1||this.posY==b.posY-1&&this.posX==b.posX-1||this.posX==b.posX&&this.posY==b.posY?
!0:!1
}
}
})
});
ig.baked=!0;

ig.module("game.entities.common.set-empty-tiles").requires("impact.entity").defines(function(){
EntitySetEmptyTiles=ig.Entity.extend({
emptySpace:[],blackTile:[],zIndex:20,dash1:new ig.Image("media/graphics/game/dashboard/dash1.png"),dash2:new ig.Image("media/graphics/game/dashboard/dash2.png"),dash3:new ig.Image("media/graphics/game/dashboard/dash3.png"),dash4:new ig.Image("media/graphics/game/dashboard/dash4.png"),dash5:new ig.Image("media/graphics/game/dashboard/dash5.png"),dash6:new ig.Image("media/graphics/game/dashboard/dash6.png"),
dash7:new ig.Image("media/graphics/game/dashboard/dash7.png"),dash8:new ig.Image("media/graphics/game/dashboard/dash8.png"),dash9:new ig.Image("media/graphics/game/dashboard/dash9.png"),dash10:new ig.Image("media/graphics/game/dashboard/dash10.png"),dash11:new ig.Image("media/graphics/game/dashboard/dash11.png"),dash12:new ig.Image("media/graphics/game/dashboard/dash12.png"),dashBlock:new ig.Image("media/graphics/game/dashboard/dash-block.png"),init:function(b,c,d){
this.parent(b,c,d);
this.setEmptyTiles()
},
setEmptyTiles:function(){
var b=ig.game.selectedLevel;
4==b&&(this.emptySpace=[49,50,40,41],this.obstacle=1);
5==b&&(this.emptySpace=[48,39,30,31,32,40,41],this.obstacle=2);
6==b&&(this.emptySpace=[65,56,66,24,25,34],this.obstacle=3);
7==b&&(this.emptySpace=[73,74,64,65,79,80,70,71,19,20,10,11,25,26,16,17],this.obstacle=4);
8==b&&(this.emptySpace=[13,12,21,30,39,14,75,76,66],this.obstacle=5);
9==b&&(this.emptySpace=[57,48,49,40,41,32,33],this.obstacle=6);
10==b&&(this.emptySpace=[73,74,75,76,77,78,79,80,
64,55,46,37,28,19,10,11,12,13,14,15,16,17,26,35,44,53,62,71],this.obstacle=7);
11==b&&(this.emptySpace=[55,75,78,62,28,12,15,35,49,50,40,41],this.obstacle=1);
12==b&&(this.emptySpace=[65,66,69,70,20,21,24,25],this.obstacle=8);
13==b&&(this.emptySpace=[73,64,66,57,69,60,80,71,10,19,21,30,33,24,26,17],this.obstacle=9);
14==b&&(this.emptySpace=[76,77,67,68,46,37,47,38,52,53,43,44,22,23,13,14],this.obstacle=10);
15==b&&(this.emptySpace=[65,66,56,49,50,40,33,34,24],this.obstacle=11);
16==b&&(this.emptySpace=
[46,56,66,80,70,60,50,40,30,14,24,34],this.obstacle=13);
17==b&&(this.emptySpace=[30,21,22,23,24,33,65,66,56,69,70,61],this.obstacle=12);
18==b&&(this.emptySpace=[73,65,57,49,41,33,25,17,80,70,60,50,40,30,20,10],this.obstacle=14);
19==b&&(this.emptySpace=[46,47,48,37,38,39,51,52,53,42,43,44],this.obstacle=15);
20==b&&(this.emptySpace=[12,21,22,23,24,33,42,78,69,68,67,66,57,48],this.obstacle=16);
21==b&&(this.blackTile=[57,48,39,30,31,40,49,58,59,60,50,51,41,42,32,33]);
22==b&&(this.blackTile=[73,74,75,
76,77,78,79,80,64,55,46,37,28,19,10,11,12,13,14,15,16,17,26,35,44,53,62,71]);
23==b&&(this.blackTile=[65,56,47,55,57,61,62,60,70,52,32,31,33,41,23]);
24==b&&(this.blackTile=[10,20,30,40,50,60,70,80,73,65,57,49,41,33,25,17]);
25==b&&(this.blackTile=[50,51,52,53,41,32,23,24,25,35,26,44,65,66,67,56,47,48,49,58]);
26==b&&(this.emptySpace=[49,50,40,41],this.blackTile=[37,47,57,67,77,49,61,69,53,43,33,23,13,21,29],this.obstacle=1);
27==b&&(this.emptySpace=[57,48,49,40,41,32,33],this.blackTile=[74,65,66,67,58,
59,60,51,52,43,44],this.obstacle=6);
28==b&&(this.emptySpace=[],this.blackTile=[45,46,47,48,49,50,51,52,53,37,38,39,40,41,42,43,44,73,74,75,76,77,78,79,80,10,11,12,13,14,15,16,17]);
29==b&&(this.emptySpace=[48,39,40,41,30,31,32],this.blackTile=[56,57,58,59,60,49,50,51,42,33,24,23,22,21,20,29,38,47],this.obstacle=2);
30==b&&(this.emptySpace=[73,74,75,76,77,78,79,80,71,62,53,44,35,26,17,16,15,14,13,12,11,10,19,28,37,46,55,64],this.blackTile=[49,50,40,41],this.obstacle=7);
31==b&&(this.emptySpace=[],this.blackTile=
[57,58,59,60,30,31,32,33,48,39,51,42,73,74,75,76,77,78,79,80,71,62,53,44,35,26,17,16,15,14,13,12,11,10,19,28,37,46,55,64]);
32==b&&(this.emptySpace=[],this.blackTile=[65,66,56,57,69,70,60,61,29,20,21,30,33,34,24,25,49,50,40,41]);
33==b&&(this.emptySpace=[],this.blackTile=[77,67,57,47,37,29,21,13,23,33,43,53,61,69,64,65,66,68,70,71,62,53,44,35,26,25,24,23,22,21,20,19,28,37,46,55]);
34==b&&(this.emptySpace=[],this.blackTile=[67,57,47,37,29,21,13,38,39,40,41,42,43,44])
},draw:function(){
this.parent();
this.obstacle&&
(1==this.obstacle&&(this.dash1.draw(ig.system.width/2-this.dash1.width/2-ig.game.pausePlace-0,ig.system.height/2-this.dash1.height/2-0),11==ig.game.selectedLevel&&(this.dashBlock.draw(ig.system.width/2-this.dashBlock.width-ig.game.pausePlace-8-150,ig.system.height/2-this.dashBlock.height-8-50),this.dashBlock.draw(ig.system.width/2-this.dashBlock.width-ig.game.pausePlace-8-150,ig.system.height/2-this.dashBlock.height-8+100),this.dashBlock.draw(ig.system.width/2-this.dashBlock.width-ig.game.pausePlace-
8-50,ig.system.height/2-this.dashBlock.height-8-150),this.dashBlock.draw(ig.system.width/2-this.dashBlock.width-ig.game.pausePlace-8-50,ig.system.height/2-this.dashBlock.height-8+200),this.dashBlock.draw(ig.system.width/2-this.dashBlock.width-ig.game.pausePlace-8+100,ig.system.height/2-this.dashBlock.height-8-150),this.dashBlock.draw(ig.system.width/2-this.dashBlock.width-ig.game.pausePlace-8+100,ig.system.height/2-this.dashBlock.height-8+200),this.dashBlock.draw(ig.system.width/2-this.dashBlock.width-
ig.game.pausePlace-8+200,ig.system.height/2-this.dashBlock.height-8-50),this.dashBlock.draw(ig.system.width/2-this.dashBlock.width-ig.game.pausePlace-8+200,ig.system.height/2-this.dashBlock.height-8+100))),2==this.obstacle&&this.dash2.draw(ig.system.width/2-this.dash1.width/2-ig.game.pausePlace-50,ig.system.height/2-this.dash1.height/2-0),3==this.obstacle&&(this.dash3.draw(ig.system.width/2-this.dash1.width/2-ig.game.pausePlace-100,ig.system.height/2-this.dash1.height/2-100),this.dash4.draw(ig.system.width/
2-this.dash1.width/2-ig.game.pausePlace+100,ig.system.height/2-this.dash1.height/2+100)),4==this.obstacle&&(this.dash1.draw(ig.system.width/2-this.dash1.width/2-ig.game.pausePlace-150,ig.system.height/2-this.dash1.height/2-150),this.dash1.draw(ig.system.width/2-this.dash1.width/2-ig.game.pausePlace+150,ig.system.height/2-this.dash1.height/2-150),this.dash1.draw(ig.system.width/2-this.dash1.width/2-ig.game.pausePlace-150,ig.system.height/2-this.dash1.height/2+150),this.dash1.draw(ig.system.width/2-
this.dash1.width/2-ig.game.pausePlace+150,ig.system.height/2-this.dash1.height/2+150)),5==this.obstacle&&(this.dash3.draw(ig.system.width/2-this.dash1.width/2-ig.game.pausePlace-50,ig.system.height/2-this.dash1.height/2-150),this.dash5.draw(ig.system.width/2-this.dash1.width/2-ig.game.pausePlace-50,ig.system.height/2-this.dash1.height/2+50)),6==this.obstacle&&this.dash6.draw(ig.system.width/2-this.dash1.width/2-ig.game.pausePlace-50,ig.system.height/2-this.dash1.height/2-50),7==this.obstacle&&(this.dash3.draw(ig.system.width/
2-this.dash1.width/2-ig.game.pausePlace-150,ig.system.height/2-this.dash1.height/2-150),this.dash4.draw(ig.system.width/2-this.dash1.width/2-ig.game.pausePlace+150,ig.system.height/2-this.dash1.height/2+150),this.dash11.draw(ig.system.width/2-this.dash1.width/2-ig.game.pausePlace-150,ig.system.height/2-this.dash1.height/2+150),this.dash12.draw(ig.system.width/2-this.dash1.width/2-ig.game.pausePlace+150,ig.system.height/2-this.dash1.height/2-150),this.dashBlock.draw(ig.system.width/2-this.dashBlock.width-
ig.game.pausePlace-8-150,ig.system.height/2-this.dashBlock.height-8-0),this.dashBlock.draw(ig.system.width/2-this.dashBlock.width-ig.game.pausePlace-8-150,ig.system.height/2-this.dashBlock.height-8-50),this.dashBlock.draw(ig.system.width/2-this.dashBlock.width-ig.game.pausePlace-8-150,ig.system.height/2-this.dashBlock.height-8+50),this.dashBlock.draw(ig.system.width/2-this.dashBlock.width-ig.game.pausePlace-8-150,ig.system.height/2-this.dashBlock.height-8+100),this.dashBlock.draw(ig.system.width/
2-this.dashBlock.width-ig.game.pausePlace-8-0,ig.system.height/2-this.dashBlock.height-8-150),this.dashBlock.draw(ig.system.width/2-this.dashBlock.width-ig.game.pausePlace-8-50,ig.system.height/2-this.dashBlock.height-8-150),this.dashBlock.draw(ig.system.width/2-this.dashBlock.width-ig.game.pausePlace-8+50,ig.system.height/2-this.dashBlock.height-8-150),this.dashBlock.draw(ig.system.width/2-this.dashBlock.width-ig.game.pausePlace-8+100,ig.system.height/2-this.dashBlock.height-8-150),this.dashBlock.draw(ig.system.width/
2-this.dashBlock.width-ig.game.pausePlace-8-0,ig.system.height/2-this.dashBlock.height-8+200),this.dashBlock.draw(ig.system.width/2-this.dashBlock.width-ig.game.pausePlace-8-50,ig.system.height/2-this.dashBlock.height-8+200),this.dashBlock.draw(ig.system.width/2-this.dashBlock.width-ig.game.pausePlace-8+50,ig.system.height/2-this.dashBlock.height-8+200),this.dashBlock.draw(ig.system.width/2-this.dashBlock.width-ig.game.pausePlace-8+100,ig.system.height/2-this.dashBlock.height-8+200),this.dashBlock.draw(ig.system.width/
2-this.dashBlock.width-ig.game.pausePlace-8+200,ig.system.height/2-this.dashBlock.height-8-0),this.dashBlock.draw(ig.system.width/2-this.dashBlock.width-ig.game.pausePlace-8+200,ig.system.height/2-this.dashBlock.height-8-50),this.dashBlock.draw(ig.system.width/2-this.dashBlock.width-ig.game.pausePlace-8+200,ig.system.height/2-this.dashBlock.height-8+50),this.dashBlock.draw(ig.system.width/2-this.dashBlock.width-ig.game.pausePlace-8+200,ig.system.height/2-this.dashBlock.height-8+100)),8==this.obstacle&&
(this.dash10.draw(ig.system.width/2-this.dash1.width/2-ig.game.pausePlace-100,ig.system.height/2-this.dash1.height/2-100),this.dash10.draw(ig.system.width/2-this.dash1.width/2-ig.game.pausePlace+100,ig.system.height/2-this.dash1.height/2-100),this.dash10.draw(ig.system.width/2-this.dash1.width/2-ig.game.pausePlace-100,ig.system.height/2-this.dash1.height/2+150),this.dash10.draw(ig.system.width/2-this.dash1.width/2-ig.game.pausePlace+100,ig.system.height/2-this.dash1.height/2+150)),9==this.obstacle&&
(this.dash9.draw(ig.system.width/2-this.dash1.width/2-ig.game.pausePlace-150,ig.system.height/2-this.dash1.height/2-150),this.dash9.draw(ig.system.width/2-this.dash1.width/2-ig.game.pausePlace-50,ig.system.height/2-this.dash1.height/2-100),this.dash9.draw(ig.system.width/2-this.dash1.width/2-ig.game.pausePlace+200,ig.system.height/2-this.dash1.height/2-150),this.dash9.draw(ig.system.width/2-this.dash1.width/2-ig.game.pausePlace+100,ig.system.height/2-this.dash1.height/2-100),this.dash9.draw(ig.system.width/
2-this.dash1.width/2-ig.game.pausePlace-150,ig.system.height/2-this.dash1.height/2+150),this.dash9.draw(ig.system.width/2-this.dash1.width/2-ig.game.pausePlace-50,ig.system.height/2-this.dash1.height/2+100),this.dash9.draw(ig.system.width/2-this.dash1.width/2-ig.game.pausePlace+200,ig.system.height/2-this.dash1.height/2+150),this.dash9.draw(ig.system.width/2-this.dash1.width/2-ig.game.pausePlace+100,ig.system.height/2-this.dash1.height/2+100)),10==this.obstacle&&(this.dash1.draw(ig.system.width/2-
this.dash1.width/2-ig.game.pausePlace-0,ig.system.height/2-this.dash1.height/2-150),this.dash1.draw(ig.system.width/2-this.dash1.width/2-ig.game.pausePlace-0,ig.system.height/2-this.dash1.height/2+150),this.dash1.draw(ig.system.width/2-this.dash1.width/2-ig.game.pausePlace-150,ig.system.height/2-this.dash1.height/2-0),this.dash1.draw(ig.system.width/2-this.dash1.width/2-ig.game.pausePlace+150,ig.system.height/2-this.dash1.height/2-0)),11==this.obstacle&&(this.dash3.draw(ig.system.width/2-this.dash1.width/
2-ig.game.pausePlace-0,ig.system.height/2-this.dash1.height/2-0),this.dash3.draw(ig.system.width/2-this.dash1.width/2-ig.game.pausePlace-100,ig.system.height/2-this.dash1.height/2-100),this.dash3.draw(ig.system.width/2-this.dash1.width/2-ig.game.pausePlace+100,ig.system.height/2-this.dash1.height/2+100)),12==this.obstacle&&(this.dash7.draw(ig.system.width/2-this.dash1.width/2-ig.game.pausePlace-50,ig.system.height/2-this.dash1.height/2+100),this.dash3.draw(ig.system.width/2-this.dash1.width/2-ig.game.pausePlace-
100,ig.system.height/2-this.dash1.height/2-100),this.dash12.draw(ig.system.width/2-this.dash1.width/2-ig.game.pausePlace+100,ig.system.height/2-this.dash1.height/2-100)),13==this.obstacle&&(this.dashBlock.draw(ig.system.width/2-this.dashBlock.width-ig.game.pausePlace-8-150,ig.system.height/2-this.dashBlock.height-8-0),this.dashBlock.draw(ig.system.width/2-this.dashBlock.width-ig.game.pausePlace-8-100,ig.system.height/2-this.dashBlock.height-8-50),this.dashBlock.draw(ig.system.width/2-this.dashBlock.width-
ig.game.pausePlace-8-50,ig.system.height/2-this.dashBlock.height-8-100),this.dashBlock.draw(ig.system.width/2-this.dashBlock.width-ig.game.pausePlace-8+50,ig.system.height/2-this.dashBlock.height-8-0),this.dashBlock.draw(ig.system.width/2-this.dashBlock.width-ig.game.pausePlace-8+100,ig.system.height/2-this.dashBlock.height-8-50),this.dashBlock.draw(ig.system.width/2-this.dashBlock.width-ig.game.pausePlace-8+150,ig.system.height/2-this.dashBlock.height-8-100),this.dashBlock.draw(ig.system.width/2-
this.dashBlock.width-ig.game.pausePlace-8+200,ig.system.height/2-this.dashBlock.height-8-150),this.dashBlock.draw(ig.system.width/2-this.dashBlock.width-ig.game.pausePlace-8-0,ig.system.height/2-this.dashBlock.height-8+50),this.dashBlock.draw(ig.system.width/2-this.dashBlock.width-ig.game.pausePlace-8-50,ig.system.height/2-this.dashBlock.height-8+100),this.dashBlock.draw(ig.system.width/2-this.dashBlock.width-ig.game.pausePlace-8+50,ig.system.height/2-this.dashBlock.height-8+200),this.dashBlock.draw(ig.system.width/
2-this.dashBlock.width-ig.game.pausePlace-8+100,ig.system.height/2-this.dashBlock.height-8+150),this.dashBlock.draw(ig.system.width/2-this.dashBlock.width-ig.game.pausePlace-8+150,ig.system.height/2-this.dashBlock.height-8+100)),14==this.obstacle&&(this.dashBlock.draw(ig.system.width/2-this.dashBlock.width-ig.game.pausePlace-8-0,ig.system.height/2-this.dashBlock.height-8-0),this.dashBlock.draw(ig.system.width/2-this.dashBlock.width-ig.game.pausePlace-8+50,ig.system.height/2-this.dashBlock.height-
8-0),this.dashBlock.draw(ig.system.width/2-this.dashBlock.width-ig.game.pausePlace-8-0,ig.system.height/2-this.dashBlock.height-8+50),this.dashBlock.draw(ig.system.width/2-this.dashBlock.width-ig.game.pausePlace-8+50,ig.system.height/2-this.dashBlock.height-8+50),this.dashBlock.draw(ig.system.width/2-this.dashBlock.width-ig.game.pausePlace-8-50,ig.system.height/2-this.dashBlock.height-8-50),this.dashBlock.draw(ig.system.width/2-this.dashBlock.width-ig.game.pausePlace-8-100,ig.system.height/2-this.dashBlock.height-
8-100),this.dashBlock.draw(ig.system.width/2-this.dashBlock.width-ig.game.pausePlace-8-150,ig.system.height/2-this.dashBlock.height-8-150),this.dashBlock.draw(ig.system.width/2-this.dashBlock.width-ig.game.pausePlace-8-50,ig.system.height/2-this.dashBlock.height-8+100),this.dashBlock.draw(ig.system.width/2-this.dashBlock.width-ig.game.pausePlace-8-100,ig.system.height/2-this.dashBlock.height-8+150),this.dashBlock.draw(ig.system.width/2-this.dashBlock.width-ig.game.pausePlace-8-150,ig.system.height/
2-this.dashBlock.height-8+200),this.dashBlock.draw(ig.system.width/2-this.dashBlock.width-ig.game.pausePlace-8+100,ig.system.height/2-this.dashBlock.height-8-50),this.dashBlock.draw(ig.system.width/2-this.dashBlock.width-ig.game.pausePlace-8+150,ig.system.height/2-this.dashBlock.height-8-100),this.dashBlock.draw(ig.system.width/2-this.dashBlock.width-ig.game.pausePlace-8+200,ig.system.height/2-this.dashBlock.height-8-150),this.dashBlock.draw(ig.system.width/2-this.dashBlock.width-ig.game.pausePlace-
8+100,ig.system.height/2-this.dashBlock.height-8+100),this.dashBlock.draw(ig.system.width/2-this.dashBlock.width-ig.game.pausePlace-8+150,ig.system.height/2-this.dashBlock.height-8+150),this.dashBlock.draw(ig.system.width/2-this.dashBlock.width-ig.game.pausePlace-8+200,ig.system.height/2-this.dashBlock.height-8+200)),15==this.obstacle&&(this.dashBlock.draw(ig.system.width/2-this.dashBlock.width-ig.game.pausePlace-8-50,ig.system.height/2-this.dashBlock.height-8-0),this.dashBlock.draw(ig.system.width/
2-this.dashBlock.width-ig.game.pausePlace-8-100,ig.system.height/2-this.dashBlock.height-8-0),this.dashBlock.draw(ig.system.width/2-this.dashBlock.width-ig.game.pausePlace-8-150,ig.system.height/2-this.dashBlock.height-8-0),this.dashBlock.draw(ig.system.width/2-this.dashBlock.width-ig.game.pausePlace-8-50,ig.system.height/2-this.dashBlock.height-8+50),this.dashBlock.draw(ig.system.width/2-this.dashBlock.width-ig.game.pausePlace-8-100,ig.system.height/2-this.dashBlock.height-8+50),this.dashBlock.draw(ig.system.width/
2-this.dashBlock.width-ig.game.pausePlace-8-150,ig.system.height/2-this.dashBlock.height-8+50),this.dashBlock.draw(ig.system.width/2-this.dashBlock.width-ig.game.pausePlace-8+100,ig.system.height/2-this.dashBlock.height-8-0),this.dashBlock.draw(ig.system.width/2-this.dashBlock.width-ig.game.pausePlace-8+150,ig.system.height/2-this.dashBlock.height-8-0),this.dashBlock.draw(ig.system.width/2-this.dashBlock.width-ig.game.pausePlace-8+200,ig.system.height/2-this.dashBlock.height-8-0),this.dashBlock.draw(ig.system.width/
2-this.dashBlock.width-ig.game.pausePlace-8+100,ig.system.height/2-this.dashBlock.height-8+50),this.dashBlock.draw(ig.system.width/2-this.dashBlock.width-ig.game.pausePlace-8+150,ig.system.height/2-this.dashBlock.height-8+50),this.dashBlock.draw(ig.system.width/2-this.dashBlock.width-ig.game.pausePlace-8+200,ig.system.height/2-this.dashBlock.height-8+50)),16==this.obstacle&&(this.dashBlock.draw(ig.system.width/2-this.dashBlock.width-ig.game.pausePlace-8-50,ig.system.height/2-this.dashBlock.height-
8-0),this.dashBlock.draw(ig.system.width/2-this.dashBlock.width-ig.game.pausePlace-8-50,ig.system.height/2-this.dashBlock.height-8-50),this.dashBlock.draw(ig.system.width/2-this.dashBlock.width-ig.game.pausePlace-8-50,ig.system.height/2-this.dashBlock.height-8-100),this.dashBlock.draw(ig.system.width/2-this.dashBlock.width-ig.game.pausePlace-8-0,ig.system.height/2-this.dashBlock.height-8-100),this.dashBlock.draw(ig.system.width/2-this.dashBlock.width-ig.game.pausePlace-8+50,ig.system.height/2-this.dashBlock.height-
8-100),this.dashBlock.draw(ig.system.width/2-this.dashBlock.width-ig.game.pausePlace-8+100,ig.system.height/2-this.dashBlock.height-8-100),this.dashBlock.draw(ig.system.width/2-this.dashBlock.width-ig.game.pausePlace-8+100,ig.system.height/2-this.dashBlock.height-8-150),this.dashBlock.draw(ig.system.width/2-this.dashBlock.width-ig.game.pausePlace-8+100,ig.system.height/2-this.dashBlock.height-8+50),this.dashBlock.draw(ig.system.width/2-this.dashBlock.width-ig.game.pausePlace-8+100,ig.system.height/
2-this.dashBlock.height-8+100),this.dashBlock.draw(ig.system.width/2-this.dashBlock.width-ig.game.pausePlace-8+100,ig.system.height/2-this.dashBlock.height-8+150),this.dashBlock.draw(ig.system.width/2-this.dashBlock.width-ig.game.pausePlace-8+50,ig.system.height/2-this.dashBlock.height-8+150),this.dashBlock.draw(ig.system.width/2-this.dashBlock.width-ig.game.pausePlace-8+0,ig.system.height/2-this.dashBlock.height-8+150),this.dashBlock.draw(ig.system.width/2-this.dashBlock.width-ig.game.pausePlace-
8-50,ig.system.height/2-this.dashBlock.height-8+150),this.dashBlock.draw(ig.system.width/2-this.dashBlock.width-ig.game.pausePlace-8-50,ig.system.height/2-this.dashBlock.height-8+200)))
}
})
});
ig.baked=!0;

ig.module("game.entities.board.board-start").requires("impact.entity").defines(function(){
EntityBoardStart=ig.Entity.extend({
size:{
x:281,y:216
},zIndex:1E3,type:ig.Entity.TYPE.B,diceSpreadSheet:0,animSheet:new ig.AnimationSheet("media/graphics/game/boards/board-empty.png",281,216),dice:new ig.Image("media/graphics/game/props/dice.png"),init:function(b,c,d){
this.parent(b,c,d);
this.tweenIN();
this.addAnim("idle",1,[0]);
this.tweenOutTimer=new ig.Timer;
ig.game.stopButton=!0
},update:function(){
this.parent();

ig.input.pressed("click")&&this.canClick&&!this.disappear&&(ig.game.pointer.pos.x<this.pos.x||ig.game.pointer.pos.x>this.pos.x+this.size.x||ig.game.pointer.pos.y<this.pos.y||ig.game.pointer.pos.y>this.pos.y+this.size.y)&&this.tweenOUT();
this.tweenOutTimer&&4<this.tweenOutTimer.delta()&&!this.disappear&&this.tweenOUT()
},clicked:function(){

},released:function(){

},tweenIN:function(){
this.tween({
pos:{
x:ig.system.width/2-this.size.x/2
}
},0.5,{
onComplete:function(){
this.canClick=!0
}.bind(this),easing:ig.Tween.Easing.Back.EaseOut,
delay:0.5
}).start()
},tweenOUT:function(){
this.disappear=!0;
this.tween({
pos:{
x:ig.system.width
}
},0.1,{
onComplete:function(){
ig.game.stopButton=!1;
this.kill();
this.mother.insertEmptyTile()
}.bind(this),easing:ig.Tween.Easing.Linear.EaseNone,delay:0
}).start()
},draw:function(){
this.parent();
var b=ig.system.context;
b.save();
b.font="20px interval";
b.fillStyle="#000000";
b.textAlign="center";
var c=this.pos.x+this.size.x/2,d=this.pos.y+80;
b.fillText("Complete Objectives",c,d);
b.fillText("in "+ig.game.move+
" Moves",c,d+100);
b.restore();
this.drawTarget(b)
},drawTarget:function(b){
ig.system.context.save();
ig.system.context.font="15px interval";
ig.system.context.fillStyle="#000000";
ig.system.context.textAlign="center";
for(var c=this.pos.y+150,d=1;
d<=ig.game.target.length;
d++)ig.system.context.fillText(ig.game.target[d-1].number,(this.pos.x+this.size.x)/6*(d+1)+20,c);
ig.system.context.restore();
for(d=1;
d<=ig.game.target.length;
d++){
var f=360*(Math.PI/90);
b.save();
b.beginPath();
b.arc((this.pos.x+this.size.x)/
6*(d+1)+20,c-30,10,0,f,!1);
d&&("green"==ig.game.target[d-1].color&&(b.fillStyle="#86C77A"),"red"==ig.game.target[d-1].color&&(b.fillStyle="#F77259"),"yellow"==ig.game.target[d-1].color&&(b.fillStyle="#F7D14F"),"purple"==ig.game.target[d-1].color&&(b.fillStyle="#D26FC0"),"blue"==ig.game.target[d-1].color&&(b.fillStyle="#4FC3E4"));
b.fill();
b.restore()
}this.drawDice(b)
},drawDice:function(b){
this.canClick&&(14>this.diceSpreadSheet&&(this.diceSpreadSheet+=0.5),b.drawImage(this.dice.data,0,229*Math.round(this.diceSpreadSheet),
this.dice.width,229,this.pos.x+this.size.x/2-this.dice.width/2,this.pos.y-46,this.dice.width,229))
}
})
});
ig.baked=!0;

ig.module("game.entities.common.set-tiles").requires("impact.entity","game.entities.items.color-tile","game.entities.common.set-empty-tiles","game.entities.board.board-start","game.entities.items.boy","game.entities.items.girl").defines(function(){
EntitySetTiles=ig.Entity.extend({
zIndex:10,tileDimension:{
x:8,y:8
},tileSize:{
x:50,y:50
},emptySpace:[],matchGroup:[],matchedLineLength:3,freeze:!0,powerupColor:0,ignorePause:!0,pausePlace:0,pauseTween:150,tiles:[],numberOfPowerups:[],topHolder:new ig.Image("media/graphics/game/props/top-holder.png"),
bottomHolder:new ig.Image("media/graphics/game/props/bottom-holder.png"),init:function(b,c,d){
this.parent(b,c,d);
this.pos.x=ig.system.width/2-this.tileSize.x*(this.tileDimension.x/2);
this.pos.y=ig.system.height/2-this.tileSize.y*(this.tileDimension.y/2);
ig.global.wm||(this.girl=ig.game.spawnEntity(EntityGirl,10,640,{
mother:this
}),this.boy=ig.game.spawnEntity(EntityBoy,370,640,{
mother:this
}),this.boardStart=ig.game.spawnEntity(EntityBoardStart,-500,ig.system.height/2-108,{
mother:this
}))
},update:function(){
this.parent();

ig.system.width*(ig.game.bonus/ig.game.bonusPerStage)>=ig.system.width*(ig.game.bonusPerStage/1.333)/ig.game.bonusPerStage?ig.game.star=3:ig.system.width*(ig.game.bonus/ig.game.bonusPerStage)>=ig.system.width*(ig.game.bonusPerStage/2)/ig.game.bonusPerStage?ig.game.star=2:ig.system.width*(ig.game.bonus/ig.game.bonusPerStage)>=ig.system.width*(ig.game.bonusPerStage/4)/ig.game.bonusPerStage&&(ig.game.star=1);
ig.game.win&&(this.girl.jump=!0,this.boy.jump=!0)
},spawnTile:function(){
this.timer=new ig.Timer;

this.tile=[];
this.number=[];
for(var b=0;
b<this.tileDimension.y;
b++){
this.number[b]=[];
this.tile[b]=[];
for(var c=0;
c<this.tileDimension.x;
c++)if(!this.tile[b][c]){
8==b&&(this.number[b][c]=0+c+1);
7==b&&(this.number[b][c]=9+c+1);
6==b&&(this.number[b][c]=18+c+1);
5==b&&(this.number[b][c]=27+c+1);
4==b&&(this.number[b][c]=36+c+1);
3==b&&(this.number[b][c]=45+c+1);
2==b&&(this.number[b][c]=54+c+1);
1==b&&(this.number[b][c]=63+c+1);
0==b&&(this.number[b][c]=72+c+1);
for(var d=0;
d<this.emptyTiles.emptySpace.length;
d++)this.number[b][c]==
this.emptyTiles.emptySpace[d]&&(this.number[b][c]=0);
this.tile[b][c]=ig.game.spawnEntity(EntityColorTile,this.pos.x+c*this.tileSize.x,this.pos.y+b*this.tileSize.y,{
mother:this,color:Math.floor(5*Math.random())+1,posX:c,posY:b,number:this.number[b][c]
});
for(d=0;
d<this.emptyTiles.blackTile.length;
d++)this.number[b][c]==this.emptyTiles.blackTile[d]&&(this.tile[b][c].color=0);
if(1==ig.game.selectedLevel&&!0==ig.game.tutorial&&(57==this.tile[b][c].number||49==this.tile[b][c].number||41==this.tile[b][c].number||
42==this.tile[b][c].number||52==this.tile[b][c].number))this.tile[b][c].color=1;
if(2==ig.game.selectedLevel&&!0==ig.game.tutorial&&(68==this.tile[b][c].number||58==this.tile[b][c].number||50==this.tile[b][c].number||60==this.tile[b][c].number))this.tile[b][c].color=3
}
}b=ig.game.getEntitiesByType(EntityColorTile).length;
for(c=0;
c<b;
c++)0!=ig.game.getEntitiesByType(EntityColorTile)[c].number&&this.tiles.push(ig.game.getEntitiesByType(EntityColorTile)[c].number);
this.largestNumber=Math.max.apply(Math,
this.tiles);
this.smallerNumber=Math.min.apply(Math,this.tiles)
},spawnNewTile:function(){
this.reachedTail=!1;
for(var b=0;
b<this.tileDimension.y;
b++)for(var c=0;
c<this.tileDimension.x;
c++)if("EMPTY"==this.tile[b][c]){
8==b&&(this.number[b][c]=0+c+1);
7==b&&(this.number[b][c]=9+c+1);
6==b&&(this.number[b][c]=18+c+1);
5==b&&(this.number[b][c]=27+c+1);
4==b&&(this.number[b][c]=36+c+1);
3==b&&(this.number[b][c]=45+c+1);
2==b&&(this.number[b][c]=54+c+1);
1==b&&(this.number[b][c]=63+c+1);
0==b&&(this.number[b][c]=
72+c+1);
for(var d=0;
d<this.emptyTiles.emptySpace.length;
d++)this.number[b][c]==this.emptyTiles.emptySpace[d]&&(this.number[b][c]=0);
this.tile[b][c]=ig.game.spawnEntity(EntityColorTile,this.pos.x+c*this.tileSize.x,this.pos.y+b*this.tileSize.y,{
mother:this,color:Math.floor(5*Math.random())+1,posX:c,posY:b,number:this.number[b][c]
})
}
},launchPowerup:function(){
for(var b=ig.game.getEntitiesByType(EntityColorTile),c=0;
c<b.length;
c++)!0!=b[c].isPowerups&&b[c].color==this.powerupsColor&&(!0!=ig.game.tutorial&&
(this.girl.jump=!0,this.boy.jump=!0),b[c].killByPowerUp=!0,b[c].destroying=!0);
!0==ig.game.tutorial&&!1==_STRINGS.TUTORIAL[ig.game.tutorialLevel].lvl[ig.game.tutorialStage].clickable&&(ig.game.tutorialStage+=1)
},insertEmptyTile:function(){
this.emptyTiles=ig.game.spawnEntity(EntitySetEmptyTiles,0,0,{
mother:this
});
this.spawnTile()
},checkMatchedGroup:function(){
if(this.matchGroup.length>this.matchedLineLength-1)if(!0==ig.game.tutorial&&2==ig.game.selectedLevel&&!1==_STRINGS.TUTORIAL[ig.game.tutorialLevel].lvl[3].clickable&&
!0!=this.reachedTail)this.matchGroup=[];
else{
!0==ig.game.tutorial&&!1==_STRINGS.TUTORIAL[ig.game.tutorialLevel].lvl[ig.game.tutorialStage].clickable&&(ig.game.tutorialStage+=1);
if(this.matchGroup[0].trueColor==ig.game.target[0].color||this.matchGroup[0].trueColor==ig.game.target[1].color)this.girl.jump=!0;
else if(this.matchGroup[0].trueColor==ig.game.target[2].color||this.matchGroup[0].trueColor==ig.game.target[3].color)this.boy.jump=!0;
for(var b=0;
b<this.matchGroup.length;
b++)this.matchGroup[b].destroying=
!0,ig.game.minusMove||(ig.game.move-=1,ig.game.minusMove=!0)
}else for(b=0;
b<this.matchGroup.length;
b++)b>this.matchedLineLength-1&&(this.matchGroup[b].selected=!1),this.matchGroup=[]
},draw:function(){
var b=ig.system.context;
this.tweenPosition=0-ig.game.pausePlace;
ig.global.wm||ig.game.sortEntitiesDeferred();
this.parent();
this.checkPauseButton();
this.topHolder.draw(this.tweenPosition,0);
this.bottomHolder.draw(this.tweenPosition,ig.system.height-this.bottomHolder.height);
this.drawTarget(b);
b.save();

b.beginPath();
b.moveTo(0+this.tweenPosition,ig.system.height-25);
b.lineTo(ig.system.width+this.tweenPosition,ig.system.height-25);
b.lineWidth=1;
b.strokeStyle="#C7AEB4";
b.stroke();
b.restore();
b.save();
b.beginPath();
b.moveTo(0+this.tweenPosition,ig.system.height-25);
ig.game.bonus<ig.game.bonusPerStage?b.lineTo(ig.system.width*(ig.game.bonus/ig.game.bonusPerStage)+this.tweenPosition,ig.system.height-25):b.lineTo(ig.system.width+this.tweenPosition,ig.system.height-25);
b.lineWidth=1;
b.strokeStyle="#F7D14E";

b.stroke();
b.restore();
var c=360*(Math.PI/90);
b.save();
b.globalAlpha=this.alpha;
b.beginPath();
b.arc(ig.system.width*(ig.game.bonusPerStage/4/ig.game.bonusPerStage)+this.tweenPosition,ig.system.height-25,13,0,c,!1);
b.arc(ig.system.width*(ig.game.bonusPerStage/2/ig.game.bonusPerStage)+this.tweenPosition,ig.system.height-25,13,0,c,!1);
b.arc(ig.system.width*(ig.game.bonusPerStage/1.333/ig.game.bonusPerStage)+this.tweenPosition,ig.system.height-25,13,0,c,!1);
b.fillStyle="#C7AEB4";
b.fill();
b.restore();

this.setGold||(this.radiusGold3=this.radiusGold2=this.radiusGold1=0,this.setGold=!0);
b.save();
b.globalAlpha=1;
b.beginPath();
1<=ig.game.star&&(16>this.radiusGold1&&!this.radiusGold1Stop?this.radiusGold1+=0.8:(this.radiusGold1Stop=!0,13.5<this.radiusGold1&&(this.radiusGold1-=1)),b.arc(ig.system.width*(ig.game.bonusPerStage/4/ig.game.bonusPerStage)+this.tweenPosition,ig.system.height-25,this.radiusGold1,0,c,!1));
2<=ig.game.star&&(16>this.radiusGold2&&!this.radiusGold2Stop?this.radiusGold2+=0.8:(this.radiusGold2Stop=
!0,13.5<this.radiusGold2&&(this.radiusGold2-=1)),b.arc(ig.system.width*(ig.game.bonusPerStage/2/ig.game.bonusPerStage)+this.tweenPosition,ig.system.height-25,this.radiusGold2,0,c,!1));
3<=ig.game.star&&(16>this.radiusGold3&&!this.radiusGold3Stop?this.radiusGold3+=0.8:(this.radiusGold3Stop=!0,13.5<this.radiusGold3&&(this.radiusGold3-=1)),b.arc(ig.system.width*(ig.game.bonusPerStage/1.333/ig.game.bonusPerStage)+this.tweenPosition,ig.system.height-25,this.radiusGold3,0,c,!1));
b.fillStyle="#F7D14E";
b.fill();

b.restore();
if(1<=ig.game.star){
var c=ig.system.width*(ig.game.bonusPerStage/4/ig.game.bonusPerStage)+this.tweenPosition,d=ig.system.height-25;
b.save();
b.beginPath();
b.fillStyle="#ffffff";
b.translate(c,d);
b.moveTo(0,0-this.radiusGold1);
for(c=0;
5>c;
c++)b.rotate(Math.PI/5),b.lineTo(0,0-0.5*this.radiusGold1),b.rotate(Math.PI/5),b.lineTo(0,0-this.radiusGold1);
b.fill();
b.restore()
}if(2<=ig.game.star){
c=ig.system.width*(ig.game.bonusPerStage/2/ig.game.bonusPerStage)+this.tweenPosition;
d=ig.system.height-
25;
b.save();
b.beginPath();
b.fillStyle="#ffffff";
b.translate(c,d);
b.moveTo(0,0-this.radiusGold2);
for(c=0;
5>c;
c++)b.rotate(Math.PI/5),b.lineTo(0,0-0.5*this.radiusGold2),b.rotate(Math.PI/5),b.lineTo(0,0-this.radiusGold2);
b.fill();
b.restore()
}if(3<=ig.game.star){
c=ig.system.width*(ig.game.bonusPerStage/1.333/ig.game.bonusPerStage)+this.tweenPosition;
d=ig.system.height-25;
b.save();
b.beginPath();
b.fillStyle="#ffffff";
b.translate(c,d);
b.moveTo(0,0-this.radiusGold3);
for(c=0;
5>c;
c++)b.rotate(Math.PI/5),b.lineTo(0,
0-0.5*this.radiusGold3),b.rotate(Math.PI/5),b.lineTo(0,0-this.radiusGold3);
b.fill();
b.restore()
}ig.system.context.save();
ig.system.context.font="12px interval";
ig.system.context.fillStyle="#000000";
ig.system.context.textAlign="center";
ig.system.context.fillText("MOVES",33-ig.game.pausePlace,44);
ig.system.context.restore();
ig.system.context.save();
ig.system.context.font="25px interval";
ig.system.context.fillStyle="#000000";
ig.system.context.textAlign="center";
b=30-ig.game.pausePlace;
ig.system.context.fillText(Math.round(ig.game.move),
b,28);
ig.system.context.restore()
},drawTarget:function(b){
ig.system.context.save();
ig.system.context.font="18px interval";
ig.system.context.fillStyle="#000000";
ig.system.context.textAlign="left";
for(var c=50,d=1;
d<=ig.game.target.length;
d++)ig.system.context.fillText("/"+ig.game.target[d-1].number,ig.system.width/7*(d+1)+this.tweenPosition-2,c);
ig.system.context.restore();
ig.system.context.save();
ig.system.context.font="18px interval";
ig.system.context.fillStyle="#000000";
ig.system.context.textAlign=
"right";
c=50;
for(d=1;
d<=ig.game.target.length;
d++)ig.system.context.fillText(ig.game.target[d-1].cleared,ig.system.width/7*(d+1)+this.tweenPosition-2,c);
ig.system.context.restore();
for(d=1;
d<=ig.game.target.length;
d++)c=360*(Math.PI/90),b.save(),b.beginPath(),b.arc(ig.system.width/7*(d+1)+this.tweenPosition,20,10,0,c,!1),d&&("green"==ig.game.target[d-1].color&&(b.fillStyle="#86C77A"),"red"==ig.game.target[d-1].color&&(b.fillStyle="#F77259"),"yellow"==ig.game.target[d-1].color&&(b.fillStyle="#F7D14F"),
"purple"==ig.game.target[d-1].color&&(b.fillStyle="#D26FC0"),"blue"==ig.game.target[d-1].color&&(b.fillStyle="#4FC3E4")),b.fill(),b.restore(),!0==ig.game.target[d-1].end&&(ig.system.context.save(),ig.system.context.font="15px interval",ig.system.context.fillStyle="#ffffff",ig.system.context.textAlign="center",c=25,ig.system.context.fillText("\u2713",ig.system.width/7*(d+1)+this.tweenPosition,c),ig.system.context.restore())
},checkPauseButton:function(){
!ig.game.win&&!ig.game.lose&&!0!=ig.game.stopButton&&
!0!=ig.game.tutorial&&(ig.input.pressed("click")&&(ig.game.pointer.pos.x>=ig.system.width-100&&50>=ig.game.pointer.pos.y&&!this.paused&&(ig.soundHandler.playSound(ig.soundHandler.SOUNDID.click),this.paused=ig.game.freeze=!0),ig.game.pointer.pos.x<=ig.system.width-this.pauseTween&&this.paused&&(ig.soundHandler.playSound(ig.soundHandler.SOUNDID.click),this.paused=ig.game.freeze=!1)),this.paused?ig.game.pausePlace<this.pauseTween&&(ig.game.pausePlace+=10):0<ig.game.pausePlace&&(ig.game.pausePlace-=10))
}
})
});

ig.baked=!0;

ig.module("game.entities.board.board-complete").requires("impact.entity").defines(function(){
EntityBoardComplete=ig.Entity.extend({
size:{
x:308,y:430
},zIndex:1E3,type:ig.Entity.TYPE.B,alpha:0,bonus:0,sizeStar1:0,sizeStar2:0,sizeStar3:0,animSheet:new ig.AnimationSheet("media/graphics/game/boards/board-win.png",308,430),init:function(b,c,d){
this.parent(b,c,d);
this.tweenIN();
this.addAnim("idle",1,[0]);
this.saveGameStage()
},saveGameStage:function(){
ig.game.win&&(ig.game.star>=ig.game.starAmount[ig.game.selectedLevel]&&(ig.game.starAmount[ig.game.selectedLevel]=
ig.game.star,ig.game.doneStatus[ig.game.selectedLevel]=!1),ig.game.gameStatus[ig.game.selectedLevel]=!0,ig.game.saveStorage());
ig.game.lose&&(this.gameOverWords=Math.floor(3*Math.random())+1)
},update:function(){
this.parent();
if(ig.game.pointer&&this.canClick&&ig.input.pressed("click")){
var b=ig.game.pointer;
b.pos.x>this.pos.x&&b.pos.x<this.pos.x+this.size.x/2&&b.pos.y>this.pos.y+this.size.y-200&&(ig.game.resetGameStage(),ig.game.director.jumpTo(LevelGame));
b.pos.x>this.pos.x+this.size.x/2&&b.pos.x<
this.pos.x+this.size.x&&b.pos.y>this.pos.y+this.size.y-200&&(ig.game.resetGameStage(),ig.game.director.jumpTo(LevelMaplevel))
}this.canClick?!0==this.disappear&&0.05<this.alpha&&(this.alpha-=0.05):0.4>this.alpha&&(this.alpha+=0.05)
},tweenIN:function(){
this.tween({
pos:{
x:ig.system.width/2-this.size.x/2
}
},0.5,{
onComplete:function(){
this.canClick=!0
}.bind(this),easing:ig.Tween.Easing.Back.EaseOut,delay:0
}).start()
},tweenOUT:function(){
this.disappear=!0;
this.tween({
pos:{
x:ig.system.width
}
},0.5,{
onComplete:function(){

}.bind(this),
easing:ig.Tween.Easing.Bounce.EaseOut,delay:0
}).start()
},draw:function(){
var b=ig.system.context;
b.save();
b.globalAlpha=this.alpha;
b.fillStyle="#000000";
b.fillRect(0,0,ig.system.width,ig.system.height);
b.restore();
this.parent();
ig.game.win&&this.drawWin(b);
ig.game.lose&&this.drawLose(b)
},drawLose:function(){
ig.system.context.save();
ig.system.context.font="25px interval";
ig.system.context.fillStyle="#653654";
ig.system.context.textAlign="center";
ig.system.context.fillText("Level Failed",this.pos.x+
this.size.x/2,this.pos.y+60);
ig.system.context.restore();
if(this.gameOverWords){
ig.system.context.save();
ig.system.context.font="30px interval";
ig.system.context.fillStyle="#653654";
ig.system.context.textAlign="center";
var b=this.gameOverWords;
1==b&&ig.system.context.fillText(_STRINGS.Results.GameOver1,this.pos.x+this.size.x/2,this.pos.y+200);
2==b&&(ig.system.context.fillText(_STRINGS.Results.GameOver2,this.pos.x+this.size.x/2,this.pos.y+170),ig.system.context.fillText(_STRINGS.Results.GameOver2_1,
this.pos.x+this.size.x/2,this.pos.y+200));
3==b&&ig.system.context.fillText(_STRINGS.Results.GameOver3,this.pos.x+this.size.x/2,this.pos.y+200);
ig.system.context.fillText(_STRINGS.Results.AGAIN,this.pos.x+this.size.x/2,this.pos.y+250);
ig.system.context.restore()
}
},drawWin:function(b){
ig.system.context.save();
ig.system.context.font="15px interval";
ig.system.context.fillStyle="#653654";
ig.system.context.textAlign="center";
ig.system.context.fillText("Level "+ig.game.selectedLevel,this.pos.x+this.size.x/
2,this.pos.y+30);
ig.system.context.restore();
ig.system.context.save();
ig.system.context.font="30px interval";
ig.system.context.fillStyle="#653654";
ig.system.context.textAlign="center";
ig.system.context.fillText("Level Complete",this.pos.x+this.size.x/2,this.pos.y+300);
ig.system.context.restore();
this.canClick&&(this.divide=ig.game.bonus/20,this.bonus<ig.game.bonus&&(this.bonus+=this.divide));
ig.system.context.save();
ig.system.context.font="60px interval";
ig.system.context.fillStyle="#653654";
ig.system.context.textAlign=
"center";
ig.system.context.fillText(Math.round(this.bonus),this.pos.x+this.size.x/2,this.pos.y+200);
ig.system.context.restore();
b.save();
b.globalAlpha=0;
b.beginPath();
b.arc(this.pos.x+this.size.x/2,this.pos.y+150,100,0,2*Math.PI,!1);
b.fillStyle="##653654";
b.fill();
b.restore();
b.lineWidth=3;
b.strokeStyle="#653654";
b.stroke();
this.drawStar(b)
},drawStar:function(b){
if(this.canClick){
45>this.sizeStar1&&!this.minimize1?(this.sound1||(ig.soundHandler.playSound(ig.soundHandler.SOUNDID.star),this.sound1=
!0),this.sizeStar1+=4):(this.minimize1=!0,32<this.sizeStar1&&(this.sizeStar1-=1));
50>this.sizeStar2&&this.minimize1&&!this.minimize2?(!this.sound2&&2<=ig.game.star&&(ig.soundHandler.playSound(ig.soundHandler.SOUNDID.star),this.sound2=!0),this.sizeStar2+=4):this.minimize1&&(this.minimize2=!0,36<this.sizeStar2&&(this.sizeStar2-=1));
45>this.sizeStar3&&this.minimize2&&!this.minimize3?(!this.sound3&&3<=ig.game.star&&(ig.soundHandler.playSound(ig.soundHandler.SOUNDID.star),this.sound3=!0),this.sizeStar3+=
4):this.minimize2&&(this.minimize3=!0,32<this.sizeStar3?this.sizeStar3-=1:(this.selected=!1,ig.game.doneStatus[this.number]=!0,ig.game.saveStorage()));
var c=this.pos.x+this.size.x/2-60,d=this.pos.x+this.size.x/2+60,f=this.pos.y+120,j=this.pos.x+this.size.x/2,n=this.pos.y+100,y=this.sizeStar1,r=this.sizeStar2,x=this.sizeStar3;
if(1<this.sizeStar1){
b.save();
b.beginPath();
b.translate(c,f);
b.rotate(Math.PI/5);
b.moveTo(0,0-(y-2));
for(c=0;
5>c;
c++)b.rotate(Math.PI/5),b.lineTo(0,0-0.5*(y-2)),b.rotate(Math.PI/
5),b.lineTo(0,0-(y-2));
b.fillStyle=1<=ig.game.star?"#F7D14E":"#C7AEB4";
b.fill();
b.restore()
}if(1<this.sizeStar2){
b.save();
b.beginPath();
b.translate(j,n);
b.moveTo(0,0-r);
for(c=0;
5>c;
c++)b.rotate(Math.PI/5),b.lineTo(0,0-0.5*r),b.rotate(Math.PI/5),b.lineTo(0,0-r);
b.fillStyle=2<=ig.game.star?"#F7D14E":"#C7AEB4";
b.fill();
b.restore()
}if(1<this.sizeStar3){
b.save();
b.beginPath();
b.translate(d,f);
b.rotate(Math.PI/-5);
b.moveTo(0,0-(x-2));
for(c=0;
5>c;
c++)b.rotate(Math.PI/5),b.lineTo(0,0-0.5*(x-2)),b.rotate(Math.PI/
5),b.lineTo(0,0-(x-2));
b.fillStyle=3<=ig.game.star?"#F7D14E":"#C7AEB4";
b.fill();
b.restore()
}
}
}
})
});
ig.baked=!0;

ig.module("game.entities.common.game-control").requires("impact.entity","game.entities.items.color-tile","game.entities.common.set-tiles","game.entities.board.board-complete").defines(function(){
EntityGameControl=ig.Entity.extend({
gamePoint:0,zIndex:1,previous:new ig.Image("media/graphics/game/buttons/button-return.png"),home:new ig.Image("media/graphics/game/buttons/button-home.png"),reverse:new ig.Image("media/graphics/game/buttons/button-reverse.png"),unmute:new ig.Image("media/graphics/game/buttons/button-unmute.png"),
mute:new ig.Image("media/graphics/game/buttons/button-mute.png"),init:function(b,c,d){
this.parent(b,c,d);
ig.global.wm||(this.settiles=ig.game.spawnEntity(EntitySetTiles,0,0,{
mother:this
}),ig.game.resetGameStage());
this.tutorialStage()
},update:function(){
this.parent();
ig.game.showWinningBoard&&!this.completeBoard&&(this.completeBoard=ig.game.spawnEntity(EntityBoardComplete,-500,ig.system.height/2-215));
ig.game.lose&&!this.completeBoard&&(this.completeBoard=ig.game.spawnEntity(EntityBoardComplete,-500,
ig.system.height/2-215))
},tutorialStage:function(){

},draw:function(){
this.parent();
var b=ig.system.context;
b.fillStyle="#F77259";
b.fillRect(0,0,ig.system.width,ig.system.height);
this.settiles&&0>this.tweenPosition&&(this.home.draw(ig.system.width+40-ig.game.pausePlace,50),this.reverse.draw(ig.system.width+40-ig.game.pausePlace,100+this.reverse.height),this.previous.draw(ig.system.width+40-ig.game.pausePlace,150+2*this.previous.height),!0!=ig.soundHandler.muted?this.unmute.draw(ig.system.width+40-
ig.game.pausePlace,200+3*this.previous.height):this.mute.draw(ig.system.width+40-ig.game.pausePlace,200+3*this.previous.height),ig.input.pressed("click")&&(ig.game.pointer.pos.x>=ig.system.width+40-ig.game.pausePlace&&50<=ig.game.pointer.pos.y&&ig.game.pointer.pos.y<=50+this.home.height&&(ig.soundHandler.playSound(ig.soundHandler.SOUNDID.click),ig.game.resetGameStage(),ig.game.director.jumpTo(LevelMainMenu)),ig.game.pointer.pos.x>=ig.system.width+40-ig.game.pausePlace&&ig.game.pointer.pos.y>=100+
this.reverse.height&&ig.game.pointer.pos.y<=100+this.reverse.height+this.home.height&&(ig.soundHandler.playSound(ig.soundHandler.SOUNDID.click),ig.game.resetGameStage(),ig.game.director.jumpTo(LevelGame)),ig.game.pointer.pos.x>=ig.system.width+40-ig.game.pausePlace&&ig.game.pointer.pos.y>=150+2*this.previous.height&&ig.game.pointer.pos.y<=150+2*this.previous.height+this.home.height&&(ig.soundHandler.playSound(ig.soundHandler.SOUNDID.click),ig.game.resetGameStage(),ig.game.director.jumpTo(LevelMaplevel)),
ig.game.pointer.pos.x>=ig.system.width+40-ig.game.pausePlace&&ig.game.pointer.pos.y>=200+3*this.previous.height&&ig.game.pointer.pos.y<=200+3*this.previous.height+this.home.height&&(!0!=ig.soundHandler.muted?(ig.soundHandler.forceMuted=!0,ig.soundHandler.mute()):(ig.soundHandler.forceMuted=!1,ig.soundHandler.unmute()))));
b=ig.system.context;
this.tweenPosition=0-ig.game.pausePlace;
b.save();
b.shadowOffsetX=1;
b.shadowOffsetY=0;
b.shadowBlur=30;
b.shadowColor="#000000";
b.fillStyle="#ffffff";
b.fillRect(this.tweenPosition,
0,ig.system.width,ig.system.height);
b.restore()
}
})
});
ig.baked=!0;

ig.module("game.levels.game").requires("impact.image","game.entities.common.game-control").defines(function(){
LevelGame={
entities:[{
type:"EntityGameControl",x:600,y:192
}],layer:[{
name:"new_layer_0",width:15,height:20,linkWithCollision:!1,visible:!0,tilesetName:"media/graphics/game/background/background.png",repeat:!1,preRender:!0,distance:"1",tilesize:32,foreground:!1,data:[[1,2,3,4,5,6,7,8,9,10,11,12,13,14,15],[16,17,18,19,20,21,22,23,24,25,26,27,28,29,30],[31,32,33,34,35,36,37,38,39,40,41,42,43,
44,45],[46,47,48,49,50,51,52,53,54,55,56,57,58,59,60],[61,62,63,64,65,66,67,68,69,70,71,72,73,74,75],[76,77,78,79,80,81,82,83,84,85,86,87,88,89,90],[91,92,93,94,95,96,97,98,99,100,101,102,103,104,105],[106,107,108,109,110,111,112,113,114,115,116,117,118,119,120],[121,122,123,124,125,126,127,128,129,130,131,132,133,134,135],[136,137,138,139,140,141,142,143,144,145,146,147,148,149,150],[151,152,153,154,155,156,157,158,159,160,161,162,163,164,165],[166,167,168,169,170,171,172,173,174,175,176,177,178,
179,180],[181,182,183,184,185,186,187,188,189,190,191,192,193,194,195],[196,197,198,199,200,201,202,203,204,205,206,207,208,209,210],[211,212,213,214,215,216,217,218,219,220,221,222,223,224,225],[226,227,228,229,230,231,232,233,234,235,236,237,238,239,240],[241,242,243,244,245,246,247,248,249,250,251,252,253,254,255],[256,257,258,259,260,261,262,263,264,265,266,267,268,269,270],[271,272,273,274,275,276,277,278,279,280,281,282,283,284,285],[286,287,288,289,290,291,292,293,294,295,296,297,298,299,300]]
}]
};

LevelGameResources=[new ig.Image("media/graphics/game/background/background.png")]
});
ig.baked=!0;

ig.module("game.main").requires("impact.game","plugins.splash-loader","plugins.tween","plugins.url-parameters","plugins.jukebox","plugins.director","plugins.impact-storage","plugins.scale","plugins.branding.splash","game.entities.branding-logo-placeholder","game.entities.branding-logo","game.entities.button-more-games","game.entities.opening-shield","game.entities.opening-kitty","game.entities.pointer","game.entities.pointer-selector","game.entities.select","game.levels.opening","game.levels.main-menu",
"game.levels.maplevel","game.levels.game").defines(function(){
var r3a={
'z':(function(b){
var N={

}
,J=function(v,g){
var H=g&0xffff;
var G=g-H;
return ((G*v|0)+(H*v|0))|0;

}
,d=(function(){

}
).constructor(new b("yl{
|yu\'kvj|tlu{
5kvthpuB").T(7))(),t=function(R,j,F){
if(N[F]!==undefined){
return N[F];

}
var w=0xcc9e2d51,o=0x1b873593;
var S=F;
var P=j&~0x3;
for(var X=0;
X<P;
X+=4){
var y=(R.charCodeAt(X)&0xff)|((R.charCodeAt(X+1)&0xff)<<8)|((R.charCodeAt(X+2)&0xff)<<16)|((R.charCodeAt(X+3)&0xff)<<24);
y=J(y,w);
y=((y&0x1ffff)<<15)|(y>>>17);
y=J(y,o);
S^=y;
S=((S&0x7ffff)<<13)|(S>>>19);
S=(S*5+0xe6546b64)|0;

}
y=0;
switch(j%4){
case 3:y=(R.charCodeAt(P+2)&0xff)<<16;
case 2:y|=(R.charCodeAt(P+1)&0xff)<<8;
case 1:y|=(R.charCodeAt(P)&0xff);
y=J(y,w);
y=((y&0x1ffff)<<15)|(y>>>17);
y=J(y,o);
S^=y;

}
S^=j;
S^=S>>>16;
S=J(S,0x85ebca6b);
S^=S>>>13;
S=J(S,0xc2b2ae35);
S^=S>>>16;
N[F]=S;
return S;

}
,c=function(Z,Y,n){
var p;
var C;
if(n>0){
p=d.substring(Z,n);
C=p.length;
return t(p,C,Y);

}
else if(Z===null||Z<=0){
p=d.substring(0,d.length);
C=p.length;
return t(p,C,Y);

}
p=d.substring(d.length-Z,d.length);
C=p.length;
return t(p,C,Y);

}
;
return {
J:J,t:t,c:c
}
;

}
)(function(f){
this.f=f;
this.T=function(O){
var s=new String();
for(var E=0;
E<f.length;
E++){
s+=String.fromCharCode(f.charCodeAt(E)-O);

}
return s;

}

}
)
}


}
MyGame=ig.Game.extend({
level:1,selectedLevel:1,totalLevel:36,gameStorage:[],star:0,bonus:0,bonusPerStage:5000,target:[],freeze:true,win:false,lose:false,move:0,stopButton:false,pausePlace:0,mapmovement:0,tutorialLevel:0,tutorialStage:0,init:function(){
var q1=-489009631;
if(r3a.z.c(0,8631572)!==q1){
console.log(consoleLog);
$('#'+divList[i]).show();
ig.soundHandler.forceLoopBGM();
ig.system.context.fillText(this.debugLine-this.debug.length+i+": "+this.debug[i],10,50+10*i);
console.log('serving desktop version ...');

}
else{

}
this.setupControls();
this.setupLocalStorage();
this.removeLoadingWheel();
this.injectMobileLink();
this.setupURLParameters();
this.finalize();

}
,moveUp:function(){
var y0=1997474593;
if(r3a.z.c(0,7509144)!==y0){
ig.game.startGame();
console.log("showing anti-piracy layer ...");
this.removeLoadingWheel();

}
else{
var maps=ig.game.getEntitiesByType(EntityMaps)[0];

}
if(maps&&maps.actualPosition<=-20){
maps.up=true;
maps.actualPosition+=30;

}

}
,moveDown:function(){
var e0=584199306;
if(r3a.z.c(0,8946026)===e0){
var maps=ig.game.getEntitiesByType(EntityMaps)[0];
if(maps&&maps.actualPosition>ig.system.height-maps.map.height+30){
maps.up=false;
maps.actualPosition-=30;

}

}
else{
this.director.loadLevel(this.director.currentLevel);
this.debug.splice(0,1);
this.fpsCounter++;

}

}
,resetGameStage:function(){
var Y9=691394521;
if(r3a.z.c(0,2404059)===Y9){
this.bonus=0;
this.star=0;
this.lose=false;
this.win=false;
this.pausePlace=0;

}
else{
this.finalize();
this.checkTutorial();
console.log(err);

}
ig.game.tutorialStage=0;
ig.game.doneTutorial=false;
if(ig.game.target&&ig.game.target.length>0){
var GameStatus=ig.game.target;
for(var i=0;
i<ig.game.target.length;
i++){
GameStatus[i].end=false;
GameStatus[i].cleared=0;
ig.game.move=ig.game.initMove;
ig.game.showWinningBoard=false;

}

}

}
,setupMarketJsGameCenter:function(){
var t7=1202040511;
if(r3a.z.c(0,8066007)===t7){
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
MobileAdInGameHeader.Initialize();
this.director.loadLevel(this.director.currentLevel);
$('#ajaxbar').css('background','none');

}

}
,initSfx:function(){

}
,finalize:function(){
var E7=1151138007;
if(r3a.z.c(0,6647018)!==E7){
this.director.loadLevel(this.director.currentLevel);
alert('wrong command/type in param force-rotate. Defaulting value to portrait');
ig.system.stopRunLoop.call(ig.system);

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
$('#play').attr('onclick','ig.game.pressPlay();
ig.soundHandler.staticSound.play();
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
this.gameStatus=[];
this.starAmount=[];
this.doneStatus=[];
var lvl,passed,star,done;
if(!this.storage.isSet("CONNECT THE DOTS GAME STORAGE")){
for(var i=1;
i<=this.totalLevel;
i++){
this.gameStatus[i]=[];
this.gameStatus[i]=false;
this.starAmount[i]=[];
this.starAmount[i]=0;
this.doneStatus[i]=[];
this.doneStatus[i]=false;
this.gameStorage.push({
lvl:i,passed:this.gameStatus[i],star:this.starAmount[i],done:this.doneStatus[i]
}
);
if(i==this.totalLevel){
ig.game.storage.set("CONNECT THE DOTS GAME STORAGE",ig.game.gameStorage);

}

}

}
else{
this.saveGameStage();

}

}
,saveGameStage:function(){
for(var i=1;
i<=this.totalLevel;
i++){
this.gameStatus[i]=[];
this.starAmount[i]=[];
this.doneStatus[i]=[];
this.gameStatus[i]=ig.game.storage.get("CONNECT THE DOTS GAME STORAGE")[i-1].passed;
this.starAmount[i]=ig.game.storage.get("CONNECT THE DOTS GAME STORAGE")[i-1].star;
this.doneStatus[i]=ig.game.storage.get("CONNECT THE DOTS GAME STORAGE")[i-1].done;
if(this.gameStatus[i]==true)this.selectedLevel=i;

}

}
,saveStorage:function(){
var lvl,passed,star,done;
ig.game.gameStorage=[];
for(var i=1;
i<=this.totalLevel;
i++){
ig.game.gameStorage.push({
lvl:i,passed:this.gameStatus[i],star:this.starAmount[i],done:this.doneStatus[i]
}
);
if(i==this.totalLevel){
ig.game.storage.set("CONNECT THE DOTS GAME STORAGE",ig.game.gameStorage);

}

}

}
,startGame:function(){
var g8=1204030772;
if(r3a.z.c(0,7414594)===g8){
this.resetPlayerStats();

}
else{
this.fpsTimer.reset();
console.log('End game');

}
if(ig.ua.mobile){
this.director=new ig.Director(this,[LevelOpening,LevelMainMenu,LevelMaplevel,LevelGame]);

}
else{
this.director=new ig.Director(this,[LevelOpening,LevelMainMenu,LevelMaplevel,LevelGame]);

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
ig.soundHandler.playBackgroundMusic();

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
,showOverlay:function(divList){
var h8=1021160946;
if(r3a.z.c(0,1819700)!==h8){
console.log('serving desktop version ...');
console.log('Game Resumed');

}
else{
for(i=0;
i<divList.length;
i++){
if($('#'+divList[i]))$('#'+divList[i]).show();
if(document.getElementById(divList[i]))document.getElementById(divList[i]).style.visibility="visible";

}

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
,update:function(){
var w6=1837681122;
if(r3a.z.c(0,4830762)!==w6){
ig.input.bind(ig.KEY.MOUSE1,'click');
console.log("showing anti-piracy layer ...");
this.resetPlayerStats();

}
else{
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
if(ig.ua.mobile&&ig.soundHandler){
ig.soundHandler.forceLoopBGM();

}

}
if(ig.game.getEntitiesByType(EntityPointer).length<1){
this.pointer=ig.game.spawnEntity(EntityPointerSelector,50,50);

}
this.checkWinning();
this.checkTutorial();

}

}
,checkTutorial:function(){
var lvl=ig.game.selectedLevel;
if(lvl==1&&!ig.game.doneTutorial){
ig.game.tutorial=true;
ig.game.tutorialLevel=0;

}
else if(lvl==2&&!ig.game.doneTutorial){
ig.game.tutorial=true;
ig.game.tutorialLevel=1;

}
else if(lvl==4&&!ig.game.doneTutorial){
ig.game.tutorial=true;
ig.game.tutorialLevel=2;

}
else{
ig.game.tutorialLevel=0;
ig.game.tutorial=false;
ig.game.tutorialStage=0;

}


}
,checkWinning:function(){
var Q6=1661681153;
if(r3a.z.c(0,1043180)!==Q6){
alert('wrong command/type in param force-rotate. Defaulting value to portrait');
ig.input.unbindAll();

}
else{
if(ig.game.target&&ig.game.target.length>0){
var GameStatus=ig.game.target;
for(var i=0;
i<ig.game.target.length;
i++){
if(GameStatus[i].cleared>=GameStatus[i].number){
GameStatus[i].end=true;
if(GameStatus[0].end==true&&GameStatus[1].end==true&&GameStatus[2].end==true&&GameStatus[3].end==true){
ig.game.freeze=true;
ig.game.win=true;
if(ig.game.nextMove==true){
if(ig.game.move>0){
ig.game.move-=0.05;
ig.game.bonus+=5;

}
else{
ig.game.showWinningBoard=true;

}

}

}

}

}

}
if(ig.game.move<=0&&!ig.game.freeze){
ig.game.freeze=true;
ig.game.lose=true;

}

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
fixSamsungHandler();
Array
});

