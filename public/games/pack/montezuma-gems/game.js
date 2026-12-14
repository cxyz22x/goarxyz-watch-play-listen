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
Loading:"LOADING",LogoLine1:"",LogoLine2:"",LogoLine3:"none"
},Game:{
SelectPlayer:"Select Player",Win:"You win!",Lose:"You lose!",Score:"SCORE",Time:"Time",Level:"LEVEL",Play:"Play",
Option:"Options",MoreGame:"More Games",Resume:"Resume",Restart:"Restart",Home:"Home",Next:"Next",Retry:"Retry",LevelComplete:"Level Complete",GameOver:"Game Over",Ok:"OK",Combos:" Combos",Addten:"+ 10",NoMoves:"No More Moves"
},GameDialog:{
Title11:"Tlaloc the rain warrior",Tutor111:"Greetings, mortal. Your trials into Montezuma begins! I challenge you to match 3 or more colored gems. Each gem matched will free some of my essence.",Tutor112:"Feeling stuck? Wait for hints, or reshuffle the gems",Title12:"Tlaloc the rain warrior",
Tutor121:"Young explorer, you have learned much. Magic Crystals will break all gems in a 3x3 grid. Match 4 or more gems to get the Magic Crystal.",Title21:"Tonatiuh the sun warrior",Tutor211:"I see you have progressed well. In this challenge, there are Fireball Gems. Fireball Gems can be broken if placed at the bottom of the grid or broken with a Magic crystal. They will provide 2x damage.",Title22:"Tonatiuh the sun warrior",Tutor221:"Time is of the essence here. Match Time Gems to gain additional time.",
Title31:"Tezcatlipoca the ice warrior",Tutor311:"MORTAL! I shall now freeze your gems. Frozen Gems need to be matched twice.",Title32:"Tezcatlipoca the ice warrior",Tutor321:"Very well done. Now, use Lightning Crystals to break 3 more gems with the same color.",Title41:"Quetzalcoatl the earth warrior",Tutor411:"You have done well so far. However, Poison Gems do not free any of my essence.",Title42:"Quetzalcoatl the earth warrior",Tutor421:"I have Healing Crystals that heal me. Try stopping the crystals by matching them.",
Title51:"Tlaltecuhtli the serpent warrior",Tutor511:"Behold my power! I have the power to curse gems into black stones. Cursed gems cannot be moved.",Title52:"Tlaltecuhtli the serpent warrior",Tutor521:"Behold my power! I have the power to curse gems into black stones. Cursed gems cannot be moved."
},MapDialog:{
StartOne:"You have to start with the protector one",StartTwo:"You have to defeat protector two before challange me",StartThree:"You have to defeat protector three before challange me",StartFour:"You have to defeat protector Four before challange me",
WelcomeBigMap1:"The Kingdom of Montezuma welcomes you! You wish to claim your stake on the prized gems of Montezuma? Beware, each pyramid is guarded by an ancient warrior.",DefeatM1:"Young explorer, you have defeated Tlaloc the rain warrior. You shall pass and challenge the next warrior.",DefeatM2:"Young explorer, you have defeated Tonatiuh the sun warrior. You shall pass and challenge the next warrior.",DefeatM3:"Young explorer, you have defeated Tezcatlipoca the ice warrior. You shall pass and challenge the next warrior.",
DefeatM4:"Young explorer, you have defeated Quetzalcoatl the earth warrior. You shall pass and challenge the next warrior."
},Results:{
Title:"High score"
}
},_GEMS={
common:[0,1,2,3,4,5],crystal:[10,11,12,13,14,15]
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
function d(b,z,d){
if(d===c&&1===b.nodeType)if(d="data-"+z.replace(rc,"-$1").toLowerCase(),d=b.getAttribute(d),"string"==typeof d){
try{
d="true"===d?!0:"false"===d?!1:"null"===d?null:+d+""===d?+d:sc.test(d)?g.parseJSON(d):d
}catch(r){

}g.data(b,z,d)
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
}function n(b,c,d){
c=c||0;
if(g.isFunction(c))return g.grep(b,function(b,A){
return!!c.call(b,A,b)===d
});
if(c.nodeType)return g.grep(b,function(b){
return b===c===d
});
if("string"==typeof c){
var r=g.grep(b,function(b){
return 1===b.nodeType
});
if(uc.test(c))return g.filter(c,r,!d);
c=g.filter(c,r)
}return g.grep(b,function(b){
return 0<=g.inArray(b,c)===d
})
}function s(b){
var c=vb.split("|");
b=b.createDocumentFragment();
if(b.createElement)for(;
c.length;
)b.createElement(c.pop());

return b
}function x(b,c){
if(1===c.nodeType&&g.hasData(b)){
var d,r,e;
r=g._data(b);
var y=g._data(c,r),t=r.events;
if(t)for(d in delete y.handle,y.events={

},t){
r=0;
for(e=t[d].length;
r<e;
r++)g.event.add(c,d,t[d][r])
}y.data&&(y.data=g.extend({

},y.data))
}
}function l(b,c){
var d;
1===c.nodeType&&(c.clearAttributes&&c.clearAttributes(),c.mergeAttributes&&c.mergeAttributes(b),d=c.nodeName.toLowerCase(),"object"===d?(c.parentNode&&(c.outerHTML=b.outerHTML),g.support.html5Clone&&b.innerHTML&&!g.trim(c.innerHTML)&&
(c.innerHTML=b.innerHTML)):"input"===d&&wb.test(b.type)?(c.defaultChecked=c.checked=b.checked,c.value!==b.value&&(c.value=b.value)):"option"===d?c.selected=b.defaultSelected:"input"===d||"textarea"===d?c.defaultValue=b.defaultValue:"script"===d&&c.text!==b.text&&(c.text=b.text),c.removeAttribute(g.expando))
}function q(b){
return"undefined"!=typeof b.getElementsByTagName?b.getElementsByTagName("*"):"undefined"!=typeof b.querySelectorAll?b.querySelectorAll("*"):[]
}function v(b){
wb.test(b.type)&&(b.defaultChecked=
b.checked)
}function B(b,c){
if(c in b)return c;
for(var d=c.charAt(0).toUpperCase()+c.slice(1),g=c,e=xb.length;
e--;
)if(c=xb[e]+d,c in b)return c;
return g
}function L(b,c){
return b=c||b,"none"===g.css(b,"display")||!g.contains(b.ownerDocument,b)
}function E(b,c){
for(var d,r,e=[],y=0,t=b.length;
y<t;
y++)d=b[y],d.style&&(e[y]=g._data(d,"olddisplay"),c?(!e[y]&&"none"===d.style.display&&(d.style.display=""),""===d.style.display&&L(d)&&(e[y]=g._data(d,"olddisplay",O(d.nodeName)))):(r=P(d,"display"),!e[y]&&"none"!==
r&&g._data(d,"olddisplay",r)));
for(y=0;
y<t;
y++)if(d=b[y],d.style&&(!c||"none"===d.style.display||""===d.style.display))d.style.display=c?e[y]||"":"none";
return b
}function K(b,c,d){
return(b=vc.exec(c))?Math.max(0,b[1]-(d||0))+(b[2]||"px"):c
}function Wa(b,c,d,r){
c=d===(r?"border":"content")?4:"width"===c?1:0;
for(var e=0;
4>c;
c+=2)"margin"===d&&(e+=g.css(b,d+da[c],!0)),r?("content"===d&&(e-=parseFloat(P(b,"padding"+da[c]))||0),"margin"!==d&&(e-=parseFloat(P(b,"border"+da[c]+"Width"))||0)):(e+=parseFloat(P(b,
"padding"+da[c]))||0,"padding"!==d&&(e+=parseFloat(P(b,"border"+da[c]+"Width"))||0));
return e
}function F(b,c,d){
var r="width"===c?b.offsetWidth:b.offsetHeight,e=!0,y=g.support.boxSizing&&"border-box"===g.css(b,"boxSizing");
if(0>=r||null==r){
r=P(b,c);
if(0>r||null==r)r=b.style[c];
if(xa.test(r))return r;
e=y&&(g.support.boxSizingReliable||r===b.style[c]);
r=parseFloat(r)||0
}return r+Wa(b,c,d||(y?"border":"content"),e)+"px"
}function O(b){
if(Xa[b])return Xa[b];
var c=g("<"+b+">").appendTo(C.body),d=c.css("display");

c.remove();
if("none"===d||""===d){
ka=C.body.appendChild(ka||g.extend(C.createElement("iframe"),{
frameBorder:0,width:0,height:0
}));
if(!la||!ka.createElement)la=(ka.contentWindow||ka.contentDocument).document,la.write("<!doctype html><html><body>"),la.close();
c=la.body.appendChild(la.createElement(b));
d=P(c,"display");
C.body.removeChild(ka)
}return Xa[b]=d,d
}function M(b,c,d,r){
var e;
if(g.isArray(c))g.each(c,function(c,z){
d||wc.test(b)?r(b,z):M(b+"["+("object"==typeof z?c:"")+"]",z,d,r)
});
else if(!d&&
"object"===g.type(c))for(e in c)M(b+"["+e+"]",c[e],d,r);
else r(b,c)
}function ya(b){
return function(c,d){
"string"!=typeof c&&(d=c,c="*");
var r,e,y=c.toLowerCase().split(ea),t=0,f=y.length;
if(g.isFunction(d))for(;
t<f;
t++)r=y[t],(e=/^\+/.test(r))&&(r=r.substr(1)||"*"),r=b[r]=b[r]||[],r[e?"unshift":"push"](d)
}
}function ma(b,z,d,g,e,y){
e=e||z.dataTypes[0];
y=y||{

};
y[e]=!0;
var t;
e=b[e];
for(var f=0,l=e?e.length:0,j=b===Ya;
f<l&&(j||!t);
f++)t=e[f](z,d,g),"string"==typeof t&&(!j||y[t]?t=c:(z.dataTypes.unshift(t),
t=ma(b,z,d,g,t,y)));
return(j||!t)&&!y["*"]&&(t=ma(b,z,d,g,"*",y)),t
}function ra(b,z){
var d,r,e=g.ajaxSettings.flatOptions||{

};
for(d in z)z[d]!==c&&((e[d]?b:r||(r={

}))[d]=z[d]);
r&&g.extend(!0,b,r)
}function yb(){
try{
return new b.XMLHttpRequest
}catch(A){

}
}function zb(){
return setTimeout(function(){
za=c
},0),za=g.now()
}function Ab(b,c,d){
var r,e=0,y=Aa.length,t=g.Deferred().always(function(){
delete f.elem
}),f=function(){
for(var c=za||zb(),c=Math.max(0,l.startTime+l.duration-c),z=1-(c/l.duration||0),d=
0,u=l.tweens.length;
d<u;
d++)l.tweens[d].run(z);
return t.notifyWith(b,[l,z,c]),1>z&&u?c:(t.resolveWith(b,[l]),!1)
},l=t.promise({
elem:b,props:g.extend({

},c),opts:g.extend(!0,{
specialEasing:{

}
},d),originalProperties:c,originalOptions:d,startTime:za||zb(),duration:d.duration,tweens:[],createTween:function(c,z){
var d=g.Tween(b,l.opts,c,z,l.opts.specialEasing[c]||l.opts.easing);
return l.tweens.push(d),d
},stop:function(c){
for(var z=0,d=c?l.tweens.length:0;
z<d;
z++)l.tweens[z].run(1);
return c?t.resolveWith(b,
[l,c]):t.rejectWith(b,[l,c]),this
}
});
c=l.props;
d=l.opts.specialEasing;
var j,m,q,v;
for(r in c)if(j=g.camelCase(r),m=d[j],q=c[r],g.isArray(q)&&(m=q[1],q=c[r]=q[0]),r!==j&&(c[j]=q,delete c[r]),(v=g.cssHooks[j])&&"expand"in v)for(r in q=v.expand(q),delete c[j],q)r in c||(c[r]=q[r],d[r]=m);
else d[j]=m;
for(;
e<y;
e++)if(r=Aa[e].call(l,b,c,l.opts))return r;
var n=l;
g.each(c,function(b,A){
for(var c=(sa[b]||[]).concat(sa["*"]),z=0,d=c.length;
z<d&&!c[z].call(n,b,A);
z++);

});
return g.isFunction(l.opts.start)&&l.opts.start.call(b,
l),g.fx.timer(g.extend(f,{
anim:l,queue:l.opts.queue,elem:b
})),l.progress(l.opts.progress).done(l.opts.done,l.opts.complete).fail(l.opts.fail).always(l.opts.always)
}function R(b,c,d,g,e){
return new R.prototype.init(b,c,d,g,e)
}function Ba(b,c){
var d,g={
height:b
},e=0;
for(c=c?1:0;
4>e;
e+=2-c)d=da[e],g["margin"+d]=g["padding"+d]=b;
return c&&(g.opacity=g.width=b),g
}function Bb(b){
return g.isWindow(b)?b:9===b.nodeType?b.defaultView||b.parentWindow:!1
}var Cb,Ca,C=b.document,yc=b.location,zc=b.navigator,Ac=
b.jQuery,Bc=b.$,Db=Array.prototype.push,Z=Array.prototype.slice,Eb=Array.prototype.indexOf,Cc=Object.prototype.toString,Za=Object.prototype.hasOwnProperty,$a=String.prototype.trim,g=function(b,c){
return new g.fn.init(b,c,Cb)
},Da=/[\-+]?(?:\d*\.|)\d+(?:[eE][\-+]?\d+|)/.source,Dc=/\S/,ea=/\s+/,Ec=/^[\s\uFEFF\xA0]+|[\s\uFEFF\xA0]+$/g,Fc=/^(?:[^#<]*(<[\w\W]+>)[^>]*$|#([\w\-]*)$)/,Fb=/^<(\w+)\s*\/?>(?:<\/\1>|)$/,Gc=/^[\],:{

}\s]*$/,Hc=/(?:^|:|,)(?:\s*\[)+/g,Ic=/\\(?:["\\\/bfnrt]|u[\da-fA-F]{
4
})/g,Jc=/"[^"\\\r\n]*"|true|false|null|-?(?:\d\d*\.|)\d+(?:[eE][\-+]?\d+|)/g,
Kc=/^-ms-/,Lc=/-([\da-z])/gi,Mc=function(b,c){
return(c+"").toUpperCase()
},Ea=function(){
C.addEventListener?(C.removeEventListener("DOMContentLoaded",Ea,!1),g.ready()):"complete"===C.readyState&&(C.detachEvent("onreadystatechange",Ea),g.ready())
},Gb={

};
g.fn=g.prototype={
constructor:g,init:function(b,d,u){
var r,e;
if(!b)return this;
if(b.nodeType)return this.context=this[0]=b,this.length=1,this;
if("string"==typeof b){
"<"===b.charAt(0)&&">"===b.charAt(b.length-1)&&3<=b.length?r=[null,b,null]:r=Fc.exec(b);

if(r&&(r[1]||!d)){
if(r[1])return d=d instanceof g?d[0]:d,e=d&&d.nodeType?d.ownerDocument||d:C,b=g.parseHTML(r[1],e,!0),Fb.test(r[1])&&g.isPlainObject(d)&&this.attr.call(b,d,!0),g.merge(this,b);
if((d=C.getElementById(r[2]))&&d.parentNode){
if(d.id!==r[2])return u.find(b);
this.length=1;
this[0]=d
}return this.context=C,this.selector=b,this
}return!d||d.jquery?(d||u).find(b):this.constructor(d).find(b)
}return g.isFunction(b)?u.ready(b):(b.selector!==c&&(this.selector=b.selector,this.context=b.context),g.makeArray(b,
this))
},selector:"",jquery:"1.8.2",length:0,size:function(){
return this.length
},toArray:function(){
return Z.call(this)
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
return this.pushStack(Z.apply(this,arguments),"slice",Z.call(arguments).join(","))
},map:function(b){
return this.pushStack(g.map(this,function(c,d){
return b.call(c,d,c)
}))
},end:function(){
return this.prevObject||this.constructor(null)
},push:Db,sort:[].sort,splice:[].splice
};
g.fn.init.prototype=g.fn;
g.extend=g.fn.extend=function(){
var b,d,
u,r,e,y,t=arguments[0]||{

},f=1,l=arguments.length,j=!1;
"boolean"==typeof t&&(j=t,t=arguments[1]||{

},f=2);
"object"!=typeof t&&!g.isFunction(t)&&(t={

});
for(l===f&&(t=this,--f);
f<l;
f++)if(null!=(b=arguments[f]))for(d in b)u=t[d],r=b[d],t!==r&&(j&&r&&(g.isPlainObject(r)||(e=g.isArray(r)))?(e?(e=!1,y=u&&g.isArray(u)?u:[]):y=u&&g.isPlainObject(u)?u:{

},t[d]=g.extend(j,y,r)):r!==c&&(t[d]=r));
return t
};
g.extend({
noConflict:function(c){
return b.$===g&&(b.$=Bc),c&&b.jQuery===g&&(b.jQuery=Ac),g
},isReady:!1,readyWait:1,
holdReady:function(b){
b?g.readyWait++:g.ready(!0)
},ready:function(b){
if(!(!0===b?--g.readyWait:g.isReady)){
if(!C.body)return setTimeout(g.ready,1);
g.isReady=!0;
!0!==b&&0<--g.readyWait||(Ca.resolveWith(C,[g]),g.fn.trigger&&g(C).trigger("ready").off("ready"))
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
b?String(b):Gb[Cc.call(b)]||"object"
},isPlainObject:function(b){
if(!b||"object"!==g.type(b)||b.nodeType||g.isWindow(b))return!1;
try{
if(b.constructor&&!Za.call(b,"constructor")&&!Za.call(b.constructor.prototype,"isPrototypeOf"))return!1
}catch(d){
return!1
}for(var u in b);
return u===c||Za.call(b,u)
},isEmptyObject:function(b){
for(var c in b)return!1;
return!0
},error:function(b){
throw Error(b);

},parseHTML:function(b,c,d){
var r;
return!b||"string"!=typeof b?null:("boolean"==typeof c&&(d=c,c=0),c=c||C,(r=
Fb.exec(b))?[c.createElement(r[1])]:(r=g.buildFragment([b],c,d?null:[]),g.merge([],(r.cacheable?g.clone(r.fragment):r.fragment).childNodes)))
},parseJSON:function(c){
if(!c||"string"!=typeof c)return null;
c=g.trim(c);
if(b.JSON&&b.JSON.parse)return b.JSON.parse(c);
if(Gc.test(c.replace(Ic,"@").replace(Jc,"]").replace(Hc,"")))return(new Function("return "+c))();
g.error("Invalid JSON: "+c)
},parseXML:function(A){
var d,u;
if(!A||"string"!=typeof A)return null;
try{
b.DOMParser?(u=new DOMParser,d=u.parseFromString(A,
"text/xml")):(d=new ActiveXObject("Microsoft.XMLDOM"),d.async="false",d.loadXML(A))
}catch(r){
d=c
}return(!d||!d.documentElement||d.getElementsByTagName("parsererror").length)&&g.error("Invalid XML: "+A),d
},noop:function(){

},globalEval:function(c){
c&&Dc.test(c)&&(b.execScript||function(c){
b.eval.call(b,c)
})(c)
},camelCase:function(b){
return b.replace(Kc,"ms-").replace(Lc,Mc)
},nodeName:function(b,c){
return b.nodeName&&b.nodeName.toLowerCase()===c.toLowerCase()
},each:function(b,d,u){
var r,e=0,y=b.length,
t=y===c||g.isFunction(b);
if(u)if(t)for(r in b){
if(!1===d.apply(b[r],u))break
}else for(;
e<y&&!1!==d.apply(b[e++],u);
);
else if(t)for(r in b){
if(!1===d.call(b[r],r,b[r]))break
}else for(;
e<y&&!1!==d.call(b[e],e,b[e++]);
);
return b
},trim:$a&&!$a.call("\ufeff\u00a0")?function(b){
return null==b?"":$a.call(b)
}:function(b){
return null==b?"":(b+"").replace(Ec,"")
},makeArray:function(b,c){
var d,r=c||[];
return null!=b&&(d=g.type(b),null==b.length||"string"===d||"function"===d||"regexp"===d||g.isWindow(b)?Db.call(r,
b):g.merge(r,b)),r
},inArray:function(b,c,d){
var g;
if(c){
if(Eb)return Eb.call(c,b,d);
g=c.length;
for(d=d?0>d?Math.max(0,g+d):d:0;
d<g;
d++)if(d in c&&c[d]===b)return d
}return-1
},merge:function(b,d){
var g=d.length,r=b.length,e=0;
if("number"==typeof g)for(;
e<g;
e++)b[r++]=d[e];
else for(;
d[e]!==c;
)b[r++]=d[e++];
return b.length=r,b
},grep:function(b,c,d){
var g,e=[],y=0,t=b.length;
for(d=!!d;
y<t;
y++)g=!!c(b[y],y),d!==g&&e.push(b[y]);
return e
},map:function(b,d,u){
var r,e,y=[],t=0,f=b.length;
if(b instanceof g||
f!==c&&"number"==typeof f&&(0<f&&b[0]&&b[f-1]||0===f||g.isArray(b)))for(;
t<f;
t++)r=d(b[t],t,u),null!=r&&(y[y.length]=r);
else for(e in b)r=d(b[e],e,u),null!=r&&(y[y.length]=r);
return y.concat.apply([],y)
},guid:1,proxy:function(b,d){
var u,r,e;
return"string"==typeof d&&(u=b[d],d=b,b=u),g.isFunction(b)?(r=Z.call(arguments,2),e=function(){
return b.apply(d,r.concat(Z.call(arguments)))
},e.guid=b.guid=b.guid||g.guid++,e):c
},access:function(b,d,u,r,e,f,t){
var l,j=null==u,m=0,q=b.length;
if(u&&"object"==typeof u){
for(m in u)g.access(b,
d,m,u[m],1,f,r);
e=1
}else if(r!==c){
l=t===c&&g.isFunction(r);
j&&(l?(l=d,d=function(b,c,A){
return l.call(g(b),A)
}):(d.call(b,r),d=null));
if(d)for(;
m<q;
m++)d(b[m],u,l?r.call(b[m],m,d(b[m],u)):r,t);
e=1
}return e?b:j?d.call(b):q?d(b[0],u):f
},now:function(){
return(new Date).getTime()
}
});
g.ready.promise=function(c){
if(!Ca)if(Ca=g.Deferred(),"complete"===C.readyState)setTimeout(g.ready,1);
else if(C.addEventListener)C.addEventListener("DOMContentLoaded",Ea,!1),b.addEventListener("load",g.ready,!1);
else{
C.attachEvent("onreadystatechange",
Ea);
b.attachEvent("onload",g.ready);
var d=!1;
try{
d=null==b.frameElement&&C.documentElement
}catch(u){

}d&&d.doScroll&&function tc(){
if(!g.isReady){
try{
d.doScroll("left")
}catch(b){
return setTimeout(tc,50)
}g.ready()
}
}()
}return Ca.promise(c)
};
g.each("Boolean Number String Function Array Date RegExp Object".split(" "),function(b,c){
Gb["[object "+c+"]"]=c.toLowerCase()
});
Cb=g(C);
var Hb={

};
g.Callbacks=function(b){
var d;
if("string"==typeof b){
if(!(d=Hb[b])){
d=b;
var u=Hb[d]={

};
d=(g.each(d.split(ea),function(b,
c){
u[c]=!0
}),u)
}
}else d=g.extend({

},b);
b=d;
var r,e,f,t,l,j,m=[],q=!b.once&&[],v=function(c){
r=b.memory&&c;
e=!0;
j=t||0;
t=0;
l=m.length;
for(f=!0;
m&&j<l;
j++)if(!1===m[j].apply(c[0],c[1])&&b.stopOnFalse){
r=!1;
break
}f=!1;
m&&(q?q.length&&v(q.shift()):r?m=[]:n.disable())
},n={
add:function(){
if(m){
var c=m.length;
(function xc(c){
g.each(c,function(c,d){
var z=g.type(d);
"function"===z&&(!b.unique||!n.has(d))?m.push(d):d&&d.length&&"string"!==z&&xc(d)
})
})(arguments);
f?l=m.length:r&&(t=c,v(r))
}return this
},remove:function(){
return m&&
g.each(arguments,function(b,c){
for(var A;
-1<(A=g.inArray(c,m,A));
)m.splice(A,1),f&&(A<=l&&l--,A<=j&&j--)
}),this
},has:function(b){
return-1<g.inArray(b,m)
},empty:function(){
return m=[],this
},disable:function(){
return m=q=r=c,this
},disabled:function(){
return!m
},lock:function(){
return q=c,r||n.disable(),this
},locked:function(){
return!q
},fireWith:function(b,c){
return c=c||[],c=[b,c.slice?c.slice():c],m&&(!e||q)&&(f?q.push(c):v(c)),this
},fire:function(){
return n.fireWith(this,arguments),this
},fired:function(){
return!!e
}
};

return n
};
g.extend({
Deferred:function(b){
var c=[["resolve","done",g.Callbacks("once memory"),"resolved"],["reject","fail",g.Callbacks("once memory"),"rejected"],["notify","progress",g.Callbacks("memory")]],d="pending",r={
state:function(){
return d
},always:function(){
return e.done(arguments).fail(arguments),this
},then:function(){
var b=arguments;
return g.Deferred(function(A){
g.each(c,function(c,d){
var z=d[0],u=b[c];
e[d[1]](g.isFunction(u)?function(){
var b=u.apply(this,arguments);
b&&g.isFunction(b.promise)?
b.promise().done(A.resolve).fail(A.reject).progress(A.notify):A[z+"With"](this===e?A:this,[b])
}:A[z])
});
b=null
}).promise()
},promise:function(b){
return null!=b?g.extend(b,r):r
}
},e={

};
return r.pipe=r.then,g.each(c,function(b,A){
var g=A[2],f=A[3];
r[A[1]]=g.add;
f&&g.add(function(){
d=f
},c[b^1][2].disable,c[2][2].lock);
e[A[0]]=g.fire;
e[A[0]+"With"]=g.fireWith
}),r.promise(e),b&&b.call(e,e),e
},when:function(b){
var c=0,d=Z.call(arguments),r=d.length,e=1!==r||b&&g.isFunction(b.promise)?r:0,f=1===e?b:g.Deferred(),
t=function(b,c,A){
return function(d){
c[b]=this;
A[b]=1<arguments.length?Z.call(arguments):d;
A===l?f.notifyWith(c,A):--e||f.resolveWith(c,A)
}
},l,j,m;
if(1<r){
l=Array(r);
j=Array(r);
for(m=Array(r);
c<r;
c++)d[c]&&g.isFunction(d[c].promise)?d[c].promise().done(t(c,m,d)).fail(f.reject).progress(t(c,j,l)):--e
}return e||f.resolveWith(m,d),f.promise()
}
});
var Nc=g,ab,N,Fa,fa,Ga,Ha,S,ga,Ia,bb,ta,Ib,I=C.createElement("div");
I.setAttribute("className","t");
I.innerHTML="  <link/><table></table><a href='/a'>a</a><input type='checkbox'/>";

Fa=I.getElementsByTagName("*");
fa=I.getElementsByTagName("a")[0];
fa.style.cssText="top:1px;
float:left;
opacity:.5";
if(!Fa||!Fa.length)ab={

};
else{
Ga=C.createElement("select");
Ha=Ga.appendChild(C.createElement("option"));
S=I.getElementsByTagName("input")[0];
N={
leadingWhitespace:3===I.firstChild.nodeType,tbody:!I.getElementsByTagName("tbody").length,htmlSerialize:!!I.getElementsByTagName("link").length,style:/top/.test(fa.getAttribute("style")),hrefNormalized:"/a"===fa.getAttribute("href"),opacity:/^0.5/.test(fa.style.opacity),
cssFloat:!!fa.style.cssFloat,checkOn:"on"===S.value,optSelected:Ha.selected,getSetAttribute:"t"!==I.className,enctype:!!C.createElement("form").enctype,html5Clone:"<:nav></:nav>"!==C.createElement("nav").cloneNode(!0).outerHTML,boxModel:"CSS1Compat"===C.compatMode,submitBubbles:!0,changeBubbles:!0,focusinBubbles:!1,deleteExpando:!0,noCloneEvent:!0,inlineBlockNeedsLayout:!1,shrinkWrapBlocks:!1,reliableMarginRight:!0,boxSizingReliable:!0,pixelPosition:!1
};
S.checked=!0;
N.noCloneChecked=S.cloneNode(!0).checked;

Ga.disabled=!0;
N.optDisabled=!Ha.disabled;
try{
delete I.test
}catch(Pd){
N.deleteExpando=!1
}!I.addEventListener&&I.attachEvent&&I.fireEvent&&(I.attachEvent("onclick",Ib=function(){
N.noCloneEvent=!1
}),I.cloneNode(!0).fireEvent("onclick"),I.detachEvent("onclick",Ib));
S=C.createElement("input");
S.value="t";
S.setAttribute("type","radio");
N.radioValue="t"===S.value;
S.setAttribute("checked","checked");
S.setAttribute("name","t");
I.appendChild(S);
ga=C.createDocumentFragment();
ga.appendChild(I.lastChild);
N.checkClone=
ga.cloneNode(!0).cloneNode(!0).lastChild.checked;
N.appendChecked=S.checked;
ga.removeChild(S);
ga.appendChild(I);
if(I.attachEvent)for(bb in{
submit:!0,change:!0,focusin:!0
})Ia="on"+bb,(ta=Ia in I)||(I.setAttribute(Ia,"return;
"),ta="function"==typeof I[Ia]),N[bb+"Bubbles"]=ta;
ab=(g(function(){
var c,d,g,r,e=C.getElementsByTagName("body")[0];
e&&(c=C.createElement("div"),c.style.cssText="visibility:hidden;
border:0;
width:0;
height:0;
position:static;
top:0;
margin-top:1px",e.insertBefore(c,e.firstChild),d=C.createElement("div"),
c.appendChild(d),d.innerHTML="<table><tr><td></td><td>t</td></tr></table>",g=d.getElementsByTagName("td"),g[0].style.cssText="padding:0;
margin:0;
border:0;
display:none",ta=0===g[0].offsetHeight,g[0].style.display="",g[1].style.display="none",N.reliableHiddenOffsets=ta&&0===g[0].offsetHeight,d.innerHTML="",d.style.cssText="box-sizing:border-box;
-moz-box-sizing:border-box;
-webkit-box-sizing:border-box;
padding:1px;
border:1px;
display:block;
width:4px;
margin-top:1%;
position:absolute;
top:1%;
",N.boxSizing=
4===d.offsetWidth,N.doesNotIncludeMarginInBodyOffset=1!==e.offsetTop,b.getComputedStyle&&(N.pixelPosition="1%"!==(b.getComputedStyle(d,null)||{

}).top,N.boxSizingReliable="4px"===(b.getComputedStyle(d,null)||{
width:"4px"
}).width,r=C.createElement("div"),r.style.cssText=d.style.cssText="padding:0;
margin:0;
border:0;
display:block;
overflow:hidden;
",r.style.marginRight=r.style.width="0",d.style.width="1px",d.appendChild(r),N.reliableMarginRight=!parseFloat((b.getComputedStyle(r,null)||{

}).marginRight)),
"undefined"!=typeof d.style.zoom&&(d.innerHTML="",d.style.cssText="padding:0;
margin:0;
border:0;
display:block;
overflow:hidden;
width:1px;
padding:1px;
display:inline;
zoom:1",N.inlineBlockNeedsLayout=3===d.offsetWidth,d.style.display="block",d.style.overflow="visible",d.innerHTML="<div></div>",d.firstChild.style.width="5px",N.shrinkWrapBlocks=3!==d.offsetWidth,c.style.zoom=1),e.removeChild(c))
}),ga.removeChild(I),Fa=fa=Ga=Ha=S=ga=I=null,N)
}Nc.support=ab;
var sc=/(?:\{
[\s\S]*\
}|\[[\s\S]*\])$/,rc=/([A-Z])/g;

g.extend({
cache:{

},deletedIds:[],uuid:0,expando:"jQuery"+(g.fn.jquery+Math.random()).replace(/\D/g,""),noData:{
embed:!0,object:"clsid:D27CDB6E-AE6D-11cf-96B8-444553540000",applet:!0
},hasData:function(b){
return b=b.nodeType?g.cache[b[g.expando]]:b[g.expando],!!b&&!e(b)
},data:function(b,d,u,r){
if(g.acceptData(b)){
var e,f,t=g.expando,l="string"==typeof d,j=b.nodeType,m=j?g.cache:b,q=j?b[t]:b[t]&&t;
if(q&&m[q]&&(r||m[q].data)||!(l&&u===c)){
q||(j?b[t]=q=g.deletedIds.pop()||g.guid++:q=t);
m[q]||(m[q]={

},
j||(m[q].toJSON=g.noop));
if("object"==typeof d||"function"==typeof d)r?m[q]=g.extend(m[q],d):m[q].data=g.extend(m[q].data,d);
return e=m[q],r||(e.data||(e.data={

}),e=e.data),u!==c&&(e[g.camelCase(d)]=u),l?(f=e[d],null==f&&(f=e[g.camelCase(d)])):f=e,f
}
}
},removeData:function(b,c,d){
if(g.acceptData(b)){
var r,f,y,t=b.nodeType,l=t?g.cache:b,j=t?b[g.expando]:g.expando;
if(l[j]){
if(c&&(r=d?l[j]:l[j].data)){
g.isArray(c)||(c in r?c=[c]:(c=g.camelCase(c),c in r?c=[c]:c=c.split(" ")));
f=0;
for(y=c.length;
f<y;
f++)delete r[c[f]];

if(!(d?e:g.isEmptyObject)(r))return
}if(d||!(delete l[j].data,!e(l[j])))t?g.cleanData([b],!0):g.support.deleteExpando||l!=l.window?delete l[j]:l[j]=null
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
data:function(b,z){
var u,r,e,f,t,l=this[0],j=0,m=null;
if(b===c){
if(this.length&&(m=g.data(l),1===l.nodeType&&!g._data(l,"parsedAttrs"))){
e=l.attributes;
for(t=e.length;
j<
t;
j++)f=e[j].name,f.indexOf("data-")||(f=g.camelCase(f.substring(5)),d(l,f,m[f]));
g._data(l,"parsedAttrs",!0)
}return m
}return"object"==typeof b?this.each(function(){
g.data(this,b)
}):(u=b.split(".",2),u[1]=u[1]?"."+u[1]:"",r=u[1]+"!",g.access(this,function(z){
if(z===c)return m=this.triggerHandler("getData"+r,[u[0]]),m===c&&l&&(m=g.data(l,b),m=d(l,b,m)),m===c&&u[1]?this.data(u[0]):m;
u[1]=z;
this.each(function(){
var c=g(this);
c.triggerHandler("setData"+r,u);
g.data(this,b,z);
c.triggerHandler("changeData"+
r,u)
})
},null,z,1<arguments.length,null,!1))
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
var d=g.queue(b,c),e=d.length,f=d.shift(),l=g._queueHooks(b,c),t=function(){
g.dequeue(b,c)
};
"inprogress"===f&&(f=d.shift(),e--);
f&&("fx"===c&&d.unshift("inprogress"),delete l.stop,f.call(b,t,l));

!e&&l&&l.empty.fire()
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
var u=2;
return"string"!=typeof b&&(d=b,b="fx",u--),arguments.length<u?g.queue(this[0],b):d===c?this:this.each(function(){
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
var z=setTimeout(c,b);
d.stop=function(){
clearTimeout(z)
}
})
},clearQueue:function(b){
return this.queue(b||"fx",[])
},promise:function(b,d){
var u,e=1,f=g.Deferred(),l=this,t=this.length,j=function(){
--e||f.resolveWith(l,[l])
};
"string"!=typeof b&&(d=b,b=c);
for(b=b||"fx";
t--;
)(u=g._data(l[t],b+"queueHooks"))&&u.empty&&(e++,u.empty.add(j));
return j(),f.promise(d)
}
});
var aa,Jb,Kb,Lb=/[\t\r\n]/g,Oc=/\r/g,Pc=/^(?:button|input)$/i,
Qc=/^(?:button|input|object|select|textarea)$/i,Rc=/^a(?:rea|)$/i,Mb=/^(?:autofocus|autoplay|async|checked|controls|defer|disabled|hidden|loop|multiple|open|readonly|required|scoped|selected)$/i,Nb=g.support.getSetAttribute;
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
var c,d,e,f,l,t,j;
if(g.isFunction(b))return this.each(function(c){
g(this).addClass(b.call(this,c,this.className))
});
if(b&&"string"==typeof b){
c=b.split(ea);
d=0;
for(e=this.length;
d<e;
d++)if(f=this[d],1===f.nodeType)if(!f.className&&1===c.length)f.className=b;
else{
l=" "+f.className+" ";
t=0;
for(j=c.length;
t<j;
t++)0>l.indexOf(" "+c[t]+" ")&&(l+=c[t]+" ");
f.className=g.trim(l)
}
}return this
},removeClass:function(b){
var d,
u,e,f,l,t,j;
if(g.isFunction(b))return this.each(function(c){
g(this).removeClass(b.call(this,c,this.className))
});
if(b&&"string"==typeof b||b===c){
d=(b||"").split(ea);
t=0;
for(j=this.length;
t<j;
t++)if(e=this[t],1===e.nodeType&&e.className){
u=(" "+e.className+" ").replace(Lb," ");
f=0;
for(l=d.length;
f<l;
f++)for(;
0<=u.indexOf(" "+d[f]+" ");
)u=u.replace(" "+d[f]+" "," ");
e.className=b?g.trim(u):""
}
}return this
},toggleClass:function(b,c){
var d=typeof b,e="boolean"==typeof c;
return g.isFunction(b)?this.each(function(d){
g(this).toggleClass(b.call(this,
d,this.className,c),c)
}):this.each(function(){
if("string"===d)for(var f,l=0,t=g(this),j=c,m=b.split(ea);
f=m[l++];
)j=e?j:!t.hasClass(f),t[j?"addClass":"removeClass"](f);
else if("undefined"===d||"boolean"===d)this.className&&g._data(this,"__className__",this.className),this.className=this.className||!1===b?"":g._data(this,"__className__")||""
})
},hasClass:function(b){
b=" "+b+" ";
for(var c=0,d=this.length;
c<d;
c++)if(1===this[c].nodeType&&0<=(" "+this[c].className+" ").replace(Lb," ").indexOf(b))return!0;

return!1
},val:function(b){
var d,u,e,f=this[0];
if(arguments.length)return e=g.isFunction(b),this.each(function(u){
var f,l=g(this);
if(1===this.nodeType&&(e?f=b.call(this,u,l.val()):f=b,null==f?f="":"number"==typeof f?f+="":g.isArray(f)&&(f=g.map(f,function(b){
return null==b?"":b+""
})),d=g.valHooks[this.type]||g.valHooks[this.nodeName.toLowerCase()],!d||!("set"in d)||d.set(this,f,"value")===c))this.value=f
});
if(f)return d=g.valHooks[f.type]||g.valHooks[f.nodeName.toLowerCase()],d&&"get"in d&&(u=d.get(f,
"value"))!==c?u:(u=f.value,"string"==typeof u?u.replace(Oc,""):null==u?"":u)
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
var c,d,e=b.selectedIndex,f=[],l=b.options,t="select-one"===b.type;
if(0>e)return null;
b=t?e:0;
for(d=t?e+1:l.length;
b<d;
b++)if(c=l[b],c.selected&&(g.support.optDisabled?!c.disabled:null===c.getAttribute("disabled"))&&(!c.parentNode.disabled||!g.nodeName(c.parentNode,"optgroup"))){
c=g(c).val();

if(t)return c;
f.push(c)
}return t&&!f.length&&l.length?g(l[e]).val():f
},set:function(b,c){
var d=g.makeArray(c);
return g(b).find("option").each(function(){
this.selected=0<=g.inArray(g(this).val(),d)
}),d.length||(b.selectedIndex=-1),d
}
}
},attrFn:{

},attr:function(b,d,u,e){
var f,l,t=b.nodeType;
if(b&&!(3===t||8===t||2===t)){
if(e&&g.isFunction(g.fn[d]))return g(b)[d](u);
if("undefined"==typeof b.getAttribute)return g.prop(b,d,u);
(e=1!==t||!g.isXMLDoc(b))&&(d=d.toLowerCase(),l=g.attrHooks[d]||(Mb.test(d)?Jb:
aa));
if(u!==c){
if(null===u){
g.removeAttr(b,d);
return
}return l&&"set"in l&&e&&(f=l.set(b,u,d))!==c?f:(b.setAttribute(d,u+""),u)
}return l&&"get"in l&&e&&null!==(f=l.get(b,d))?f:(f=b.getAttribute(d),null===f?c:f)
}
},removeAttr:function(b,c){
var d,e,f,l,t=0;
if(c&&1===b.nodeType)for(e=c.split(ea);
t<e.length;
t++)(f=e[t])&&(d=g.propFix[f]||f,l=Mb.test(f),l||g.attr(b,f,""),b.removeAttribute(Nb?f:d),l&&d in b&&(b[d]=!1))
},attrHooks:{
type:{
set:function(b,c){
if(Pc.test(b.nodeName)&&b.parentNode)g.error("type property can't be changed");

else if(!g.support.radioValue&&"radio"===c&&g.nodeName(b,"input")){
var d=b.value;
return b.setAttribute("type",c),d&&(b.value=d),c
}
}
},value:{
get:function(b,c){
return aa&&g.nodeName(b,"button")?aa.get(b,c):c in b?b.value:null
},set:function(b,c,d){
if(aa&&g.nodeName(b,"button"))return aa.set(b,c,d);
b.value=c
}
}
},propFix:{
tabindex:"tabIndex",readonly:"readOnly","for":"htmlFor","class":"className",maxlength:"maxLength",cellspacing:"cellSpacing",cellpadding:"cellPadding",rowspan:"rowSpan",colspan:"colSpan",
usemap:"useMap",frameborder:"frameBorder",contenteditable:"contentEditable"
},prop:function(b,d,u){
var e,f,l,t=b.nodeType;
if(b&&!(3===t||8===t||2===t))return l=1!==t||!g.isXMLDoc(b),l&&(d=g.propFix[d]||d,f=g.propHooks[d]),u!==c?f&&"set"in f&&(e=f.set(b,u,d))!==c?e:b[d]=u:f&&"get"in f&&null!==(e=f.get(b,d))?e:b[d]
},propHooks:{
tabIndex:{
get:function(b){
var d=b.getAttributeNode("tabindex");
return d&&d.specified?parseInt(d.value,10):Qc.test(b.nodeName)||Rc.test(b.nodeName)&&b.href?0:c
}
}
}
});
Jb={
get:function(b,
d){
var e,r=g.prop(b,d);
return!0===r||"boolean"!=typeof r&&(e=b.getAttributeNode(d))&&!1!==e.nodeValue?d.toLowerCase():c
},set:function(b,c,d){
var e;
return!1===c?g.removeAttr(b,d):(e=g.propFix[d]||d,e in b&&(b[e]=!0),b.setAttribute(d,d.toLowerCase())),d
}
};
Nb||(Kb={
name:!0,id:!0,coords:!0
},aa=g.valHooks.button={
get:function(b,d){
var g;
return g=b.getAttributeNode(d),g&&(Kb[d]?""!==g.value:g.specified)?g.value:c
},set:function(b,c,d){
var g=b.getAttributeNode(d);
return g||(g=C.createAttribute(d),b.setAttributeNode(g)),
g.value=c+""
}
},g.each(["width","height"],function(b,c){
g.attrHooks[c]=g.extend(g.attrHooks[c],{
set:function(b,d){
if(""===d)return b.setAttribute(c,"auto"),d
}
})
}),g.attrHooks.contenteditable={
get:aa.get,set:function(b,c,d){
""===c&&(c="false");
aa.set(b,c,d)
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
var cb=/^(?:textarea|input|select)$/i,Ob=/^([^\.]*|)(?:\.(.+)|)$/,Sc=/(?:^|\s)hover(\.\S+|)\b/,Tc=/^key/,Uc=/^(?:mouse|contextmenu)|click/,Pb=/^(?:focusinfocus|focusoutblur)$/,Qb=function(b){
return g.event.special.hover?b:b.replace(Sc,"mouseenter$1 mouseleave$1")
};
g.event={
add:function(b,d,e,r,f){
var l,t,j,m,q,v,n,p,s;
if(!(3===b.nodeType||8===b.nodeType||!d||!e||!(l=g._data(b)))){
e.handler&&(n=e,e=n.handler,f=n.selector);

e.guid||(e.guid=g.guid++);
(j=l.events)||(l.events=j={

});
(t=l.handle)||(l.handle=t=function(b){
return"undefined"!=typeof g&&(!b||g.event.triggered!==b.type)?g.event.dispatch.apply(t.elem,arguments):c
},t.elem=b);
d=g.trim(Qb(d)).split(" ");
for(l=0;
l<d.length;
l++){
m=Ob.exec(d[l])||[];
q=m[1];
v=(m[2]||"").split(".").sort();
s=g.event.special[q]||{

};
q=(f?s.delegateType:s.bindType)||q;
s=g.event.special[q]||{

};
m=g.extend({
type:q,origType:m[1],data:r,handler:e,guid:e.guid,selector:f,needsContext:f&&g.expr.match.needsContext.test(f),
namespace:v.join(".")
},n);
p=j[q];
if(!p&&(p=j[q]=[],p.delegateCount=0,!s.setup||!1===s.setup.call(b,r,v,t)))b.addEventListener?b.addEventListener(q,t,!1):b.attachEvent&&b.attachEvent("on"+q,t);
s.add&&(s.add.call(b,m),m.handler.guid||(m.handler.guid=e.guid));
f?p.splice(p.delegateCount++,0,m):p.push(m);
g.event.global[q]=!0
}b=null
}
},global:{

},remove:function(b,c,d,e,f){
var l,t,j,m,q,v,n,p,s,B,x=g.hasData(b)&&g._data(b);
if(x&&(n=x.events)){
c=g.trim(Qb(c||"")).split(" ");
for(l=0;
l<c.length;
l++)if(t=Ob.exec(c[l])||
[],j=m=t[1],t=t[2],j){
p=g.event.special[j]||{

};
j=(e?p.delegateType:p.bindType)||j;
s=n[j]||[];
q=s.length;
t=t?RegExp("(^|\\.)"+t.split(".").sort().join("\\.(?:.*\\.|)")+"(\\.|$)"):null;
for(v=0;
v<s.length;
v++)B=s[v],(f||m===B.origType)&&(!d||d.guid===B.guid)&&(!t||t.test(B.namespace))&&(!e||e===B.selector||"**"===e&&B.selector)&&(s.splice(v--,1),B.selector&&s.delegateCount--,p.remove&&p.remove.call(b,B));
0===s.length&&q!==s.length&&((!p.teardown||!1===p.teardown.call(b,t,x.handle))&&g.removeEvent(b,
j,x.handle),delete n[j])
}else for(j in n)g.event.remove(b,j+c[l],d,e,!0);
g.isEmptyObject(n)&&(delete x.handle,g.removeData(b,"events",!0))
}
},customEvent:{
getData:!0,setData:!0,changeData:!0
},trigger:function(d,z,e,r){
if(!e||3!==e.nodeType&&8!==e.nodeType){
var f,l,t,j,m,q,v,n=d.type||d;
j=[];
if(!Pb.test(n+g.event.triggered)&&(0<=n.indexOf("!")&&(n=n.slice(0,-1),f=!0),0<=n.indexOf(".")&&(j=n.split("."),n=j.shift(),j.sort()),e&&!g.event.customEvent[n]||g.event.global[n]))if(d="object"==typeof d?d[g.expando]?
d:new g.Event(n,d):new g.Event(n),d.type=n,d.isTrigger=!0,d.exclusive=f,d.namespace=j.join("."),d.namespace_re=d.namespace?RegExp("(^|\\.)"+j.join("\\.(?:.*\\.|)")+"(\\.|$)"):null,j=0>n.indexOf(":")?"on"+n:"",e){
if(d.result=c,d.target||(d.target=e),z=null!=z?g.makeArray(z):[],z.unshift(d),m=g.event.special[n]||{

},!(m.trigger&&!1===m.trigger.apply(e,z))){
v=[[e,m.bindType||n]];
if(!r&&!m.noBubble&&!g.isWindow(e)){
l=m.delegateType||n;
f=Pb.test(l+n)?e:e.parentNode;
for(t=e;
f;
f=f.parentNode)v.push([f,l]),
t=f;
t===(e.ownerDocument||C)&&v.push([t.defaultView||t.parentWindow||b,l])
}for(l=0;
l<v.length&&!d.isPropagationStopped();
l++)f=v[l][0],d.type=v[l][1],(q=(g._data(f,"events")||{

})[d.type]&&g._data(f,"handle"))&&q.apply(f,z),(q=j&&f[j])&&g.acceptData(f)&&q.apply&&!1===q.apply(f,z)&&d.preventDefault();
return d.type=n,!r&&!d.isDefaultPrevented()&&(!m._default||!1===m._default.apply(e.ownerDocument,z))&&("click"!==n||!g.nodeName(e,"a"))&&g.acceptData(e)&&j&&e[n]&&("focus"!==n&&"blur"!==n||0!==d.target.offsetWidth)&&
!g.isWindow(e)&&(t=e[j],t&&(e[j]=null),g.event.triggered=n,e[n](),g.event.triggered=c,t&&(e[j]=t)),d.result
}
}else for(l in e=g.cache,e)e[l].events&&e[l].events[n]&&g.event.trigger(d,z,e[l].handle.elem,!0)
}
},dispatch:function(d){
d=g.event.fix(d||b.event);
var e,u,r,f,l,t,j=(g._data(this,"events")||{

})[d.type]||[],m=j.delegateCount,q=Z.call(arguments),v=!d.exclusive&&!d.namespace,n=g.event.special[d.type]||{

},p=[];
q[0]=d;
d.delegateTarget=this;
if(!(n.preDispatch&&!1===n.preDispatch.call(this,d))){
if(m&&
(!d.button||"click"!==d.type))for(u=d.target;
u!=this;
u=u.parentNode||this)if(!0!==u.disabled||"click"!==d.type){
f={

};
l=[];
for(e=0;
e<m;
e++)r=j[e],t=r.selector,f[t]===c&&(f[t]=r.needsContext?0<=g(t,this).index(u):g.find(t,this,null,[u]).length),f[t]&&l.push(r);
l.length&&p.push({
elem:u,matches:l
})
}j.length>m&&p.push({
elem:this,matches:j.slice(m)
});
for(e=0;
e<p.length&&!d.isPropagationStopped();
e++){
f=p[e];
d.currentTarget=f.elem;
for(u=0;
u<f.matches.length&&!d.isImmediatePropagationStopped();
u++)if(r=f.matches[u],
v||!d.namespace&&!r.namespace||d.namespace_re&&d.namespace_re.test(r.namespace))d.data=r.data,d.handleObj=r,r=((g.event.special[r.origType]||{

}).handle||r.handler).apply(f.elem,q),r!==c&&(d.result=r,!1===r&&(d.preventDefault(),d.stopPropagation()))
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
var g,e,f,l=d.button,t=d.fromElement;
return null==b.pageX&&null!=d.clientX&&(g=b.target.ownerDocument||C,e=g.documentElement,f=g.body,b.pageX=d.clientX+(e&&e.scrollLeft||f&&f.scrollLeft||0)-(e&&e.clientLeft||
f&&f.clientLeft||0),b.pageY=d.clientY+(e&&e.scrollTop||f&&f.scrollTop||0)-(e&&e.clientTop||f&&f.clientTop||0)),!b.relatedTarget&&t&&(b.relatedTarget=t===b.target?d.toElement:t),!b.which&&l!==c&&(b.which=l&1?1:l&2?3:l&4?2:0),b
}
},fix:function(b){
if(b[g.expando])return b;
var c,d,e=b,f=g.event.fixHooks[b.type]||{

},l=f.props?this.props.concat(f.props):this.props;
b=g.Event(e);
for(c=l.length;
c;
)d=l[--c],b[d]=e[d];
return b.target||(b.target=e.srcElement||C),3===b.target.nodeType&&(b.target=b.target.parentNode),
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
g.removeEvent=C.removeEventListener?function(b,c,d){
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
var d,A=b.relatedTarget,e=b.handleObj;
if(!A||A!==this&&!g.contains(this,A))b.type=e.origType,d=e.handler.apply(this,arguments),b.type=c;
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
if(cb.test(this.nodeName)){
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
cb.test(b.nodeName)&&!g._data(b,"_change_attached")&&(g.event.add(b,"change._change",function(b){
this.parentNode&&!b.isSimulated&&!b.isTrigger&&
g.event.simulate("change",this.parentNode,b,!0)
}),g._data(b,"_change_attached",!0))
})
},handle:function(b){
var c=b.target;
if(this!==c||b.isSimulated||b.isTrigger||"radio"!==c.type&&"checkbox"!==c.type)return b.handleObj.handler.apply(this,arguments)
},teardown:function(){
return g.event.remove(this,"._change"),!cb.test(this.nodeName)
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
0===d++&&C.addEventListener(b,e,!0)
},teardown:function(){
0===--d&&C.removeEventListener(b,e,!0)
}
}
});
g.fn.extend({
on:function(b,d,e,r,l){
var j,t;
if("object"==typeof b){
"string"!=typeof d&&(e=e||d,d=c);
for(t in b)this.on(t,d,e,b[t],l);
return this
}null==e&&null==r?(r=d,e=d=c):null==r&&("string"==typeof d?(r=e,e=c):(r=e,e=d,d=c));
if(!1===r)r=f;
else if(!r)return this;
return 1===l&&(j=r,r=function(b){
return g().off(b),j.apply(this,arguments)
},r.guid=j.guid||(j.guid=g.guid++)),this.each(function(){
g.event.add(this,
b,r,e,d)
})
},one:function(b,c,d,g){
return this.on(b,c,d,g,1)
},off:function(b,d,e){
var r,l;
if(b&&b.preventDefault&&b.handleObj)return r=b.handleObj,g(b.delegateTarget).off(r.namespace?r.origType+"."+r.namespace:r.origType,r.selector,r.handler),this;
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
},delegate:function(b,c,d,g){
return this.on(c,b,d,g)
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
Tc.test(c)&&(g.event.fixHooks[c]=g.event.keyHooks);
Uc.test(c)&&(g.event.fixHooks[c]=g.event.mouseHooks)
});
var Vc=b,D=function(b,c,d,g){
d=d||[];
c=c||W;
var e,f,l,j,m=c.nodeType;
if(!b||"string"!=typeof b)return d;
if(1!==m&&9!==m)return[];
l=Ja(c);
if(!l&&!g&&(e=Wc.exec(b)))if(j=e[1])if(9===m){
f=c.getElementById(j);
if(!f||!f.parentNode)return d;
if(f.id===j)return d.push(f),d
}else{
if(c.ownerDocument&&
(f=c.ownerDocument.getElementById(j))&&Rb(c,f)&&f.id===j)return d.push(f),d
}else{
if(e[2])return na.apply(d,oa.call(c.getElementsByTagName(b),0)),d;
if((j=e[3])&&Sb&&c.getElementsByClassName)return na.apply(d,oa.call(c.getElementsByClassName(j),0)),d
}return db(b.replace(Ka,"$1"),c,d,g,l)
},ua=function(b){
return function(c){
return"input"===c.nodeName.toLowerCase()&&c.type===b
}
},Tb=function(b){
return function(c){
var d=c.nodeName.toLowerCase();
return("input"===d||"button"===d)&&c.type===b
}
},ha=function(b){
return X(function(c){
return c=
+c,X(function(d,g){
for(var e,f=b([],d.length,c),l=f.length;
l--;
)d[e=f[l]]&&(d[e]=!(g[e]=d[e]))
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
var d,g,e,f,l,j,m;
if(l=Ub[G][b])return c?0:l.slice(0);
l=b;
j=[];
for(m=J.preFilter;
l;
){
if(!d||(g=Xc.exec(l)))g&&(l=l.slice(g[0].length)),j.push(e=[]);
d=!1;
if(g=Yc.exec(l))e.push(d=new Vb(g.shift())),l=l.slice(d.length),d.type=g[0].replace(Ka," ");
for(f in J.filter)(g=Ma[f].exec(l))&&
(!m[f]||(g=m[f](g,W,!0)))&&(e.push(d=new Vb(g.shift())),l=l.slice(d.length),d.type=f,d.matches=g);
if(!d)break
}return c?l.length:l?D.error(b):Ub(b,j).slice(0)
},fb=function(b,c,d){
var g=c.dir,e=d&&"parentNode"===c.dir,f=Zc++;
return c.first?function(c,d,f){
for(;
c=c[g];
)if(e||1===c.nodeType)return b(c,d,f)
}:function(c,d,z){
if(z)for(;
c=c[g];
){
if((e||1===c.nodeType)&&b(c,d,z))return c
}else for(var u,l=va+" "+f+" ",j=l+eb;
c=c[g];
)if(e||1===c.nodeType){
if((u=c[G])===j)return c.sizset;
if("string"==typeof u&&
0===u.indexOf(l)){
if(c.sizset)return c
}else{
c[G]=j;
if(b(c,d,z))return c.sizset=!0,c;
c.sizset=!1
}
}
}
},gb=function(b){
return 1<b.length?function(c,d,g){
for(var e=b.length;
e--;
)if(!b[e](c,d,g))return!1;
return!0
}:b[0]
},Oa=function(b,c,d,g,e){
for(var f,l=[],j=0,m=b.length,q=null!=c;
j<m;
j++)if(f=b[j])if(!d||d(f,g,e))l.push(f),q&&c.push(j);
return l
},hb=function(b,c,d,g,e,f){
return g&&!g[G]&&(g=hb(g)),e&&!e[G]&&(e=hb(e,f)),X(function(f,l,j,m){
if(!f||!e){
var q,y,v=[],n=[],p=l.length;
if(!(y=f)){
y=c||"*";
var s=
j.nodeType?[j]:j,B=[];
q=0;
for(var x=s.length;
q<x;
q++)D(y,s[q],B,f);
y=B
}s=b&&(f||!c)?Oa(y,v,b,j,m):y;
B=d?e||(f?b:p||g)?[]:l:s;
d&&d(s,B,j,m);
if(g){
y=Oa(B,n);
g(y,[],j,m);
for(j=y.length;
j--;
)if(q=y[j])B[n[j]]=!(s[n[j]]=q)
}if(f)for(j=b&&B.length;
j--;
){
if(q=B[j])f[v[j]]=!(l[v[j]]=q)
}else B=Oa(B===l?B.splice(p,B.length):B),e?e(null,l,B,m):na.apply(l,B)
}
})
},ib=function(b){
var c,d,g,e=b.length,f=J.relative[b[0].type];
d=f||J.relative[" "];
for(var l=f?1:0,j=fb(function(b){
return b===c
},d,!0),m=fb(function(b){
return-1<
Wb.call(c,b)
},d,!0),q=[function(b,d,g){
return!f&&(g||d!==Pa)||((c=d).nodeType?j(b,d,g):m(b,d,g))
}];
l<e;
l++)if(d=J.relative[b[l].type])q=[fb(gb(q),d)];
else{
d=J.filter[b[l].type].apply(null,b[l].matches);
if(d[G]){
for(g=++l;
g<e&&!J.relative[b[g].type];
g++);
return hb(1<l&&gb(q),1<l&&b.slice(0,l-1).join("").replace(Ka,"$1"),d,l<g&&ib(b.slice(l,g)),g<e&&ib(b=b.slice(g)),g<e&&b.join(""))
}q.push(d)
}return gb(q)
},db=function(b,c,d,g,e){
var f,l,j,m,q=Na(b);
if(!g&&1===q.length){
l=q[0]=q[0].slice(0);
if(2<l.length&&
"ID"===(j=l[0]).type&&9===c.nodeType&&!e&&J.relative[l[1].type]){
c=J.find.ID(j.matches[0].replace(ia,""),c,e)[0];
if(!c)return d;
b=b.slice(l.shift().length)
}for(f=Ma.POS.test(b)?-1:l.length-1;
0<=f;
f--){
j=l[f];
if(J.relative[m=j.type])break;
if(m=J.find[m])if(g=m(j.matches[0].replace(ia,""),jb.test(l[0].type)&&c.parentNode||c,e)){
l.splice(f,1);
b=g.length&&l.join("");
if(!b)return na.apply(d,oa.call(g,0)),d;
break
}
}
}return kb(b,q)(g,c,e,d,jb.test(b)),d
},Xb=function(){

},eb,lb,J,Qa,Ja,Rb,kb,mb,wa,Pa,Yb=!0,
G=("sizcache"+Math.random()).replace(".",""),Vb=String,W=Vc.document,V=W.documentElement,va=0,Zc=0,$c=[].pop,na=[].push,oa=[].slice,Wb=[].indexOf||function(b){
for(var c=0,d=this.length;
c<d;
c++)if(this[c]===b)return c;
return-1
},X=function(b,c){
return b[G]=null==c||c,b
},nb=function(){
var b={

},c=[];
return X(function(d,g){
return c.push(d)>J.cacheLength&&delete b[c.shift()],b[d]=g
},b)
},Zb=nb(),Ub=nb(),$b=nb(),ac="\\[[\\x20\\t\\r\\n\\f]*((?:\\\\.|[-\\w]|[^\\x00-\\xa0])+)[\\x20\\t\\r\\n\\f]*(?:([*^$|!~]?=)[\\x20\\t\\r\\n\\f]*(?:(['\"])((?:\\\\.|[^\\\\])*?)\\3|("+
"(?:\\\\.|[-\\w]|[^\\x00-\\xa0])+".replace("w","w#")+")|)|)[\\x20\\t\\r\\n\\f]*\\]",ob=":((?:\\\\.|[-\\w]|[^\\x00-\\xa0])+)(?:\\((?:(['\"])((?:\\\\.|[^\\\\])*?)\\2|([^()[\\]]*|(?:(?:"+ac+")|[^:]|\\\\.)*|.*))\\)|)",Ka=/^[\x20\t\r\n\f]+|((?:^|[^\\])(?:\\.)*)[\x20\t\r\n\f]+$/g,Xc=/^[\x20\t\r\n\f]*,[\x20\t\r\n\f]*/,Yc=/^[\x20\t\r\n\f]*([\x20\t\r\n\f>+~])[\x20\t\r\n\f]*/,ad=RegExp(ob),Wc=/^(?:#([\w\-]+)|(\w+)|\.([\w\-]+))$/,jb=/[\x20\t\r\n\f]*[+~]/,bd=/h\d/i,cd=/input|select|textarea|button/i,ia=/\\(?!\\)/g,
Ma={
ID:/^#((?:\\.|[-\w]|[^\x00-\xa0])+)/,CLASS:/^\.((?:\\.|[-\w]|[^\x00-\xa0])+)/,NAME:/^\[name=['"]?((?:\\.|[-\w]|[^\x00-\xa0])+)['"]?\]/,TAG:RegExp("^("+"(?:\\\\.|[-\\w]|[^\\x00-\\xa0])+".replace("w","w*")+")"),ATTR:RegExp("^"+ac),PSEUDO:RegExp("^"+ob),POS:/:(even|odd|eq|gt|lt|nth|first|last)(?:\([\x20\t\r\n\f]*((?:-\d)?\d*)[\x20\t\r\n\f]*\)|)(?=[^-]|$)/i,CHILD:RegExp("^:(only|nth|first|last)-child(?:\\([\\x20\\t\\r\\n\\f]*(even|odd|(([+-]|)(\\d*)n|)[\\x20\\t\\r\\n\\f]*(?:([+-]|)[\\x20\\t\\r\\n\\f]*(\\d+)|))[\\x20\\t\\r\\n\\f]*\\)|)",
"i"),needsContext:RegExp("^[\\x20\\t\\r\\n\\f]*[>+~]|:(even|odd|eq|gt|lt|nth|first|last)(?:\\([\\x20\\t\\r\\n\\f]*((?:-\\d)?\\d*)[\\x20\\t\\r\\n\\f]*\\)|)(?=[^-]|$)","i")
},ba=function(b){
var c=W.createElement("div");
try{
return b(c)
}catch(d){
return!1
}finally{

}
},dd=ba(function(b){
return b.appendChild(W.createComment("")),!b.getElementsByTagName("*").length
}),ed=ba(function(b){
return b.innerHTML="<a href='#'></a>",b.firstChild&&"undefined"!==typeof b.firstChild.getAttribute&&"#"===b.firstChild.getAttribute("href")
}),
fd=ba(function(b){
b.innerHTML="<select></select>";
b=typeof b.lastChild.getAttribute("multiple");
return"boolean"!==b&&"string"!==b
}),Sb=ba(function(b){
return b.innerHTML="<div class='hidden e'></div><div class='hidden'></div>",!b.getElementsByClassName||!b.getElementsByClassName("e").length?!1:(b.lastChild.className="e",2===b.getElementsByClassName("e").length)
}),gd=ba(function(b){
b.id=G+0;
b.innerHTML="<a name='"+G+"'></a><div name='"+G+"'></div>";
V.insertBefore(b,V.firstChild);
var c=W.getElementsByName&&
W.getElementsByName(G).length===2+W.getElementsByName(G+0).length;
return lb=!W.getElementById(G),V.removeChild(b),c
});
try{
oa.call(V.childNodes,0)[0].nodeType
}catch(Qd){
oa=function(b){
for(var c,d=[];
c=this[b];
b++)d.push(c);
return d
}
}D.matches=function(b,c){
return D(b,null,null,c)
};
D.matchesSelector=function(b,c){
return 0<D(c,null,null,[b]).length
};
Qa=D.getText=function(b){
var c,d="",g=0;
if(c=b.nodeType)if(1===c||9===c||11===c){
if("string"==typeof b.textContent)return b.textContent;
for(b=b.firstChild;
b;
b=
b.nextSibling)d+=Qa(b)
}else{
if(3===c||4===c)return b.nodeValue
}else for(;
c=b[g];
g++)d+=Qa(c);
return d
};
Ja=D.isXML=function(b){
return(b=b&&(b.ownerDocument||b).documentElement)?"HTML"!==b.nodeName:!1
};
Rb=D.contains=V.contains?function(b,c){
var d=9===b.nodeType?b.documentElement:b,g=c&&c.parentNode;
return b===g||!(!g||!(1===g.nodeType&&d.contains&&d.contains(g)))
}:V.compareDocumentPosition?function(b,c){
return c&&!!(b.compareDocumentPosition(c)&16)
}:function(b,c){
for(;
c=c.parentNode;
)if(c===b)return!0;

return!1
};
D.attr=function(b,c){
var d,g=Ja(b);
return g||(c=c.toLowerCase()),(d=J.attrHandle[c])?d(b):g||fd?b.getAttribute(c):(d=b.getAttributeNode(c),d?"boolean"==typeof b[c]?b[c]?c:null:d.specified?d.value:null:null)
};
J=D.selectors={
cacheLength:50,createPseudo:X,match:Ma,attrHandle:ed?{

}:{
href:function(b){
return b.getAttribute("href",2)
},type:function(b){
return b.getAttribute("type")
}
},find:{
ID:lb?function(b,c,d){
if("undefined"!==typeof c.getElementById&&!d)return(b=c.getElementById(b))&&b.parentNode?
[b]:[]
}:function(b,c,d){
if("undefined"!==typeof c.getElementById&&!d)return(c=c.getElementById(b))?c.id===b||"undefined"!==typeof c.getAttributeNode&&c.getAttributeNode("id").value===b?[c]:void 0:[]
},TAG:dd?function(b,c){
if("undefined"!==typeof c.getElementsByTagName)return c.getElementsByTagName(b)
}:function(b,c){
var d=c.getElementsByTagName(b);
if("*"===b){
for(var g,e=[],f=0;
g=d[f];
f++)1===g.nodeType&&e.push(g);
return e
}return d
},NAME:gd&&function(b,c){
if("undefined"!==typeof c.getElementsByName)return c.getElementsByName(name)
},
CLASS:Sb&&function(b,c,d){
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
return b[1]=b[1].toLowerCase(),"nth"===b[1]?(b[2]||D.error(b[0]),b[3]=+(b[3]?b[4]+(b[5]||1):
2*("even"===b[2]||"odd"===b[2])),b[4]=+(b[6]+b[7]||"odd"===b[2])):b[2]&&D.error(b[0]),b
},PSEUDO:function(b){
var c,d;
if(Ma.CHILD.test(b[0]))return null;
if(b[3])b[2]=b[3];
else if(c=b[4])ad.test(c)&&(d=Na(c,!0))&&(d=c.indexOf(")",c.length-d)-c.length)&&(c=c.slice(0,d),b[0]=b[0].slice(0,d)),b[2]=c;
return b.slice(0,3)
}
},filter:{
ID:lb?function(b){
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
var c=Zb[G][b];
return c||(c=Zb(b,RegExp("(^|[\\x20\\t\\r\\n\\f])"+b+"([\\x20\\t\\r\\n\\f]|$)"))),function(b){
return c.test(b.className||"undefined"!==typeof b.getAttribute&&b.getAttribute("class")||"")
}
},ATTR:function(b,c,d){
return function(g){
g=D.attr(g,b);
return null==g?"!="===c:c?(g+="","="===
c?g===d:"!="===c?g!==d:"^="===c?d&&0===g.indexOf(d):"*="===c?d&&-1<g.indexOf(d):"$="===c?d&&g.substr(g.length-d.length)===d:"~="===c?-1<(" "+g+" ").indexOf(d):"|="===c?g===d||g.substr(0,d.length+1)===d+"-":!1):!0
}
},CHILD:function(b,c,d,g){
return"nth"===b?function(b){
var c,e;
c=b.parentNode;
if(1===d&&0===g)return!0;
if(c){
e=0;
for(c=c.firstChild;
c&&!(1===c.nodeType&&(e++,b===c));
c=c.nextSibling);

}return e-=g,e===d||0===e%d&&0<=e/d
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
var d,g=J.pseudos[b]||J.setFilters[b.toLowerCase()]||D.error("unsupported pseudo: "+b);
return g[G]?g(c):1<g.length?(d=[b,b,"",c],J.setFilters.hasOwnProperty(b.toLowerCase())?X(function(b,d){
for(var e,A=g(b,c),f=A.length;
f--;
)e=Wb.call(b,A[f]),b[e]=!(d[e]=A[f])
}):function(b){
return g(b,0,d)
}):g
}
},pseudos:{
not:X(function(b){
var c=[],d=[],g=kb(b.replace(Ka,"$1"));

return g[G]?X(function(b,c,d,e){
e=g(b,null,e,[]);
for(var A=b.length;
A--;
)if(d=e[A])b[A]=!(c[A]=d)
}):function(b,e,A){
return c[0]=b,g(c,null,A,d),!d.pop()
}
}),has:X(function(b){
return function(c){
return 0<D(b,c).length
}
}),contains:X(function(b){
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
return bd.test(b.nodeName)
},text:function(b){
var c,d;
return"input"===b.nodeName.toLowerCase()&&"text"===(c=b.type)&&(null==(d=b.getAttribute("type"))||d.toLowerCase()===c)
},radio:ua("radio"),checkbox:ua("checkbox"),
file:ua("file"),password:ua("password"),image:ua("image"),submit:Tb("submit"),reset:Tb("reset"),button:function(b){
var c=b.nodeName.toLowerCase();
return"input"===c&&"button"===b.type||"button"===c
},input:function(b){
return cd.test(b.nodeName)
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
mb=V.compareDocumentPosition?function(b,c){
return b===c?(wa=!0,0):(!b.compareDocumentPosition||!c.compareDocumentPosition?b.compareDocumentPosition:b.compareDocumentPosition(c)&4)?-1:1
}:function(b,c){
if(b===c)return wa=
!0,0;
if(b.sourceIndex&&c.sourceIndex)return b.sourceIndex-c.sourceIndex;
var d,g,e=[],f=[];
d=b.parentNode;
g=c.parentNode;
var l=d;
if(d===g)return La(b,c);
if(!d)return-1;
if(!g)return 1;
for(;
l;
)e.unshift(l),l=l.parentNode;
for(l=g;
l;
)f.unshift(l),l=l.parentNode;
d=e.length;
g=f.length;
for(l=0;
l<d&&l<g;
l++)if(e[l]!==f[l])return La(e[l],f[l]);
return l===d?La(b,f[l],-1):La(e[l],c,1)
};
[0,0].sort(mb);
Yb=!wa;
D.uniqueSort=function(b){
var c,d=1;
wa=Yb;
b.sort(mb);
if(wa)for(;
c=b[d];
d++)c===b[d-1]&&b.splice(d--,1);

return b
};
D.error=function(b){
throw Error("Syntax error, unrecognized expression: "+b);

};
kb=D.compile=function(b,c){
var d,g=[],e=[],f=$b[G][b];
if(!f){
c||(c=Na(b));
for(d=c.length;
d--;
)f=ib(c[d]),f[G]?g.push(f):e.push(f);
var l=0<g.length,j=0<e.length,m=function(b,c,d,f,A){
var z,u,q=[],y=0,v="0",n=b&&[],p=null!=A,s=Pa,B=b||j&&J.find.TAG("*",A&&c.parentNode||c),x=va+=null==s?1:Math.E;
for(p&&(Pa=c!==W&&c,eb=m.el);
null!=(A=B[v]);
v++){
if(j&&A){
for(z=0;
u=e[z];
z++)if(u(A,c,d)){
f.push(A);
break
}p&&(va=x,eb=
++m.el)
}l&&((A=!u&&A)&&y--,b&&n.push(A))
}y+=v;
if(l&&v!==y){
for(z=0;
u=g[z];
z++)u(n,q,c,d);
if(b){
if(0<y)for(;
v--;
)!n[v]&&!q[v]&&(q[v]=$c.call(f));
q=Oa(q)
}na.apply(f,q);
p&&!b&&0<q.length&&1<y+g.length&&D.uniqueSort(f)
}return p&&(va=x,Pa=s),n
};
d=(m.el=0,l?X(m):m);
f=$b(b,d)
}return f
};
if(W.querySelectorAll){
var bc,hd=db,id=/'|\\/g,jd=/\=[\x20\t\r\n\f]*([^'"\]]*)[\x20\t\r\n\f]*\]/g,Y=[":focus"],Ra=[":active",":focus"],Sa=V.matchesSelector||V.mozMatchesSelector||V.webkitMatchesSelector||V.oMatchesSelector||
V.msMatchesSelector;
ba(function(b){
b.innerHTML="<select><option selected=''></option></select>";
b.querySelectorAll("[selected]").length||Y.push("\\[[\\x20\\t\\r\\n\\f]*(?:checked|disabled|ismap|multiple|readonly|selected|value)");
b.querySelectorAll(":checked").length||Y.push(":checked")
});
ba(function(b){
b.innerHTML="<p test=''></p>";
b.querySelectorAll("[test^='']").length&&Y.push("[*^$]=[\\x20\\t\\r\\n\\f]*(?:\"\"|'')");
b.innerHTML="<input type='hidden'/>";
b.querySelectorAll(":enabled").length||Y.push(":enabled",
":disabled")
});
Y=RegExp(Y.join("|"));
db=function(b,c,d,g,e){
if(!g&&!e&&(!Y||!Y.test(b))){
var f,l,j=!0,m=G;
l=c;
f=9===c.nodeType&&b;
if(1===c.nodeType&&"object"!==c.nodeName.toLowerCase()){
f=Na(b);
(j=c.getAttribute("id"))?m=j.replace(id,"\\$&"):c.setAttribute("id",m);
m="[id='"+m+"'] ";
for(l=f.length;
l--;
)f[l]=m+f[l].join("");
l=jb.test(b)&&c.parentNode||c;
f=f.join(",")
}if(f)try{
return na.apply(d,oa.call(l.querySelectorAll(f),0)),d
}catch(q){

}finally{
j||c.removeAttribute("id")
}
}return hd(b,c,d,g,e)
};
Sa&&
(ba(function(b){
bc=Sa.call(b,"div");
try{
Sa.call(b,"[test!='']:sizzle"),Ra.push("!=",ob)
}catch(c){

}
}),Ra=RegExp(Ra.join("|")),D.matchesSelector=function(b,c){
c=c.replace(jd,"='$1']");
if(!Ja(b)&&!Ra.test(c)&&(!Y||!Y.test(c)))try{
var d=Sa.call(b,c);
if(d||bc||b.document&&11!==b.document.nodeType)return d
}catch(g){

}return 0<D(c,null,null,[b]).length
})
}J.pseudos.nth=J.pseudos.eq;
J.filters=Xb.prototype=J.pseudos;
J.setFilters=new Xb;
D.attr=g.attr;
g.find=D;
g.expr=D.selectors;
g.expr[":"]=g.expr.pseudos;
g.unique=
D.uniqueSort;
g.text=D.getText;
g.isXMLDoc=D.isXML;
g.contains=D.contains;
var kd=/Until$/,ld=/^(?:parents|prev(?:Until|All))/,uc=/^.[^:#\[\.,]*$/,cc=g.expr.match.needsContext,md={
children:!0,contents:!0,next:!0,prev:!0
};
g.fn.extend({
find:function(b){
var c,d,e,f,l,j,m=this;
if("string"!=typeof b)return g(b).filter(function(){
c=0;
for(d=m.length;
c<d;
c++)if(g.contains(m[c],this))return!0
});
j=this.pushStack("","find",b);
c=0;
for(d=this.length;
c<d;
c++)if(e=j.length,g.find(b,this[c],j),0<c)for(f=e;
f<j.length;
f++)for(l=
0;
l<e;
l++)if(j[l]===j[f]){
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
return this.pushStack(n(this,b,!1),"not",b)
},filter:function(b){
return this.pushStack(n(this,b,!0),"filter",b)
},is:function(b){
return!!b&&("string"==typeof b?cc.test(b)?0<=g(b,this.context).index(this[0]):0<g.filter(b,this).length:0<this.filter(b).length)
},closest:function(b,c){
for(var d,e=0,f=this.length,
l=[],j=cc.test(b)||"string"!=typeof b?g(b,c||this.context):0;
e<f;
e++)for(d=this[e];
d&&d.ownerDocument&&d!==c&&11!==d.nodeType;
){
if(j?-1<j.index(d):g.find.matchesSelector(d,b)){
l.push(d);
break
}d=d.parentNode
}return l=1<l.length?g.unique(l):l,this.pushStack(l,"closest",b)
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
var f=g.map(this,c,d);
return kd.test(b)||
(e=d),e&&"string"==typeof e&&(f=g.filter(e,f)),f=1<this.length&&!md[b]?g.unique(f):f,1<this.length&&ld.test(b)&&(f=f.reverse()),this.pushStack(f,b,Z.call(arguments).join(","))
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
var vb="abbr|article|aside|audio|bdi|canvas|data|datalist|details|figcaption|figure|footer|header|hgroup|mark|meter|nav|output|progress|section|summary|time|video",nd=/ jQuery\d+="(?:null|\d+)"/g,pb=/^\s+/,dc=/<(?!area|br|col|embed|hr|img|input|link|meta|param)(([\w:]+)[^>]*)\/>/gi,ec=/<([\w:]+)/,od=/<tbody/i,pd=/<|&#?\w+;
/,qd=/<(?:script|style|link)/i,rd=/<(?:script|object|embed|option|style)/i,qb=RegExp("<(?:"+vb+")[\\s/>]","i"),wb=/^(?:checkbox|radio)$/,
fc=/checked\s*(?:[^=]|=\s*.checked.)/i,sd=/\/(java|ecma)script/i,td=/^\s*<!(?:\[CDATA\[|\-\-)|[\]\-]{
2
}>\s*$/g,U={
option:[1,"<select multiple='multiple'>","</select>"],legend:[1,"<fieldset>","</fieldset>"],thead:[1,"<table>","</table>"],tr:[2,"<table><tbody>","</tbody></table>"],td:[3,"<table><tbody><tr>","</tr></tbody></table>"],col:[2,"<table><tbody></tbody><colgroup>","</colgroup></table>"],area:[1,"<map>","</map>"],_default:[0,"",""]
},gc=s(C),rb=gc.appendChild(C.createElement("div"));
U.optgroup=
U.option;
U.tbody=U.tfoot=U.colgroup=U.caption=U.thead;
U.th=U.td;
g.support.htmlSerialize||(U._default=[1,"X<div>","</div>"]);
g.fn.extend({
text:function(b){
return g.access(this,function(b){
return b===c?g.text(this):this.empty().append((this[0]&&this[0].ownerDocument||C).createTextNode(b))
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

},e=0,f=this.length;
if(b===c)return 1===d.nodeType?d.innerHTML.replace(nd,""):c;
if("string"==typeof b&&!qd.test(b)&&(g.support.htmlSerialize||!qb.test(b))&&(g.support.leadingWhitespace||!pb.test(b))&&
!U[(ec.exec(b)||["",""])[1].toLowerCase()]){
b=b.replace(dc,"<$1></$2>");
try{
for(;
e<f;
e++)d=this[e]||{

},1===d.nodeType&&(g.cleanData(d.getElementsByTagName("*")),d.innerHTML=b);
d=0
}catch(l){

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
var f,l,j,m=0,q=b[0],v=[],n=this.length;
if(!g.support.checkClone&&1<n&&"string"==typeof q&&fc.test(q))return this.each(function(){
g(this).domManip(b,d,e)
});
if(g.isFunction(q))return this.each(function(f){
var l=g(this);
b[0]=q.call(this,f,d?l.html():c);
l.domManip(b,d,e)
});
if(this[0]){
f=g.buildFragment(b,this,v);
j=f.fragment;

l=j.firstChild;
1===j.childNodes.length&&(j=l);
if(l){
d=d&&g.nodeName(l,"tr");
for(f=f.cacheable||n-1;
m<n;
m++)e.call(d&&g.nodeName(this[m],"table")?this[m].getElementsByTagName("tbody")[0]||this[m].appendChild(this[m].ownerDocument.createElement("tbody")):this[m],m===f?j:g.clone(j,!0,!0))
}j=l=null;
v.length&&g.each(v,function(b,c){
c.src?g.ajax?g.ajax({
url:c.src,type:"GET",dataType:"script",async:!1,global:!1,"throws":!0
}):g.error("no ajax"):g.globalEval((c.text||c.textContent||c.innerHTML||"").replace(td,
""));
c.parentNode&&c.parentNode.removeChild(c)
})
}return this
}
});
g.buildFragment=function(b,d,e){
var f,l,j,m=b[0];
return d=d||C,d=!d.nodeType&&d[0]||d,d=d.ownerDocument||d,1===b.length&&"string"==typeof m&&512>m.length&&d===C&&"<"===m.charAt(0)&&!rd.test(m)&&(g.support.checkClone||!fc.test(m))&&(g.support.html5Clone||!qb.test(m))&&(l=!0,f=g.fragments[m],j=f!==c),f||(f=d.createDocumentFragment(),g.clean(b,d,f,e),l&&(g.fragments[m]=j&&f)),{
fragment:f,cacheable:l
}
};
g.fragments={

};
g.each({
appendTo:"append",
prependTo:"prepend",insertBefore:"before",insertAfter:"after",replaceAll:"replaceWith"
},function(b,c){
g.fn[b]=function(d){
var e,f=0,l=[];
d=g(d);
var j=d.length;
e=1===this.length&&this[0].parentNode;
if((null==e||e&&11===e.nodeType&&1===e.childNodes.length)&&1===j)return d[c](this[0]),this;
for(;
f<j;
f++)e=(0<f?this.clone(!0):this).get(),g(d[f])[c](e),l=l.concat(e);
return this.pushStack(l,b,d.selector)
}
});
g.extend({
clone:function(b,c,d){
var e,f,j,m;
g.support.html5Clone||g.isXMLDoc(b)||!qb.test("<"+b.nodeName+
">")?m=b.cloneNode(!0):(rb.innerHTML=b.outerHTML,rb.removeChild(m=rb.firstChild));
if((!g.support.noCloneEvent||!g.support.noCloneChecked)&&(1===b.nodeType||11===b.nodeType)&&!g.isXMLDoc(b)){
l(b,m);
e=q(b);
f=q(m);
for(j=0;
e[j];
++j)f[j]&&l(e[j],f[j])
}if(c&&(x(b,m),d)){
e=q(b);
f=q(m);
for(j=0;
e[j];
++j)x(e[j],f[j])
}return m
},clean:function(b,c,d,e){
var f,l,j,m,q,n,p,B=c===C&&gc,x=[];
if(!c||"undefined"==typeof c.createDocumentFragment)c=C;
for(f=0;
null!=(j=b[f]);
f++)if("number"==typeof j&&(j+=""),j){
if("string"==
typeof j)if(pd.test(j)){
B=B||s(c);
n=c.createElement("div");
B.appendChild(n);
j=j.replace(dc,"<$1></$2>");
l=(ec.exec(j)||["",""])[1].toLowerCase();
m=U[l]||U._default;
q=m[0];
for(n.innerHTML=m[1]+j+m[2];
q--;
)n=n.lastChild;
if(!g.support.tbody){
q=od.test(j);
m="table"===l&&!q?n.firstChild&&n.firstChild.childNodes:"<table>"===m[1]&&!q?n.childNodes:[];
for(l=m.length-1;
0<=l;
--l)g.nodeName(m[l],"tbody")&&!m[l].childNodes.length&&m[l].parentNode.removeChild(m[l])
}!g.support.leadingWhitespace&&pb.test(j)&&n.insertBefore(c.createTextNode(pb.exec(j)[0]),
n.firstChild);
j=n.childNodes;
n.parentNode.removeChild(n)
}else j=c.createTextNode(j);
j.nodeType?x.push(j):g.merge(x,j)
}n&&(j=n=B=null);
if(!g.support.appendChecked)for(f=0;
null!=(j=x[f]);
f++)g.nodeName(j,"input")?v(j):"undefined"!=typeof j.getElementsByTagName&&g.grep(j.getElementsByTagName("input"),v);
if(d){
b=function(b){
if(!b.type||sd.test(b.type))return e?e.push(b.parentNode?b.parentNode.removeChild(b):b):d.appendChild(b)
};
for(f=0;
null!=(j=x[f]);
f++)if(!g.nodeName(j,"script")||!b(j))d.appendChild(j),
"undefined"!=typeof j.getElementsByTagName&&(p=g.grep(g.merge([],j.getElementsByTagName("script")),b),x.splice.apply(x,[f+1,0].concat(p)),f+=p.length)
}return x
},cleanData:function(b,c){
for(var d,e,f,l,j=0,m=g.expando,q=g.cache,n=g.support.deleteExpando,v=g.event.special;
null!=(f=b[j]);
j++)if(c||g.acceptData(f))if(d=(e=f[m])&&q[e]){
if(d.events)for(l in d.events)v[l]?g.event.remove(f,l):g.removeEvent(f,l,d.handle);
q[e]&&(delete q[e],n?delete f[m]:f.removeAttribute?f.removeAttribute(m):f[m]=null,g.deletedIds.push(e))
}
}
});

var Ta,ca;
g.uaMatch=function(b){
b=b.toLowerCase();
b=/(chrome)[ \/]([\w.]+)/.exec(b)||/(webkit)[ \/]([\w.]+)/.exec(b)||/(opera)(?:.*version|)[ \/]([\w.]+)/.exec(b)||/(msie) ([\w.]+)/.exec(b)||0>b.indexOf("compatible")&&/(mozilla)(?:.*? rv:([\w.]+)|)/.exec(b)||[];
return{
browser:b[1]||"",version:b[2]||"0"
}
};
Ta=g.uaMatch(zc.userAgent);
ca={

};
Ta.browser&&(ca[Ta.browser]=!0,ca.version=Ta.version);
ca.chrome?ca.webkit=!0:ca.webkit&&(ca.safari=!0);
g.browser=ca;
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
var c=b(C);
return b
};
var P,ka,la,sb=/alpha\([^)]*\)/i,ud=/opacity=([^)]*)/,vd=/^(top|right|bottom|left)$/,wd=/^(none|table(?!-c[ea]).+)/,hc=/^margin/,vc=RegExp("^("+Da+")(.*)$","i"),xa=RegExp("^("+Da+")(?!px)[a-z%]+$","i"),xd=RegExp("^([-+])=("+Da+")","i"),Xa={

},yd={
position:"absolute",
visibility:"hidden",display:"block"
},ic={
letterSpacing:0,fontWeight:400
},da=["Top","Right","Bottom","Left"],xb=["Webkit","O","Moz","ms"],zd=g.fn.toggle;
g.fn.extend({
css:function(b,d){
return g.access(this,function(b,d,e){
return e!==c?g.style(b,d,e):g.css(b,d)
},b,d,1<arguments.length)
},show:function(){
return E(this,!0)
},hide:function(){
return E(this)
},toggle:function(b,c){
var d="boolean"==typeof b;
return g.isFunction(b)&&g.isFunction(c)?zd.apply(this,arguments):this.each(function(){
(d?b:L(this))?g(this).show():
g(this).hide()
})
}
});
g.extend({
cssHooks:{
opacity:{
get:function(b,c){
if(c){
var d=P(b,"opacity");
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
var l,j,m,q=g.camelCase(d),n=b.style;
d=g.cssProps[q]||(g.cssProps[q]=B(n,q));
m=g.cssHooks[d]||g.cssHooks[q];
if(e===c)return m&&"get"in m&&(l=m.get(b,
!1,f))!==c?l:n[d];
j=typeof e;
"string"===j&&(l=xd.exec(e))&&(e=(l[1]+1)*l[2]+parseFloat(g.css(b,d)),j="number");
if(!(null==e||"number"===j&&isNaN(e)))if("number"===j&&!g.cssNumber[q]&&(e+="px"),!m||!("set"in m)||(e=m.set(b,e,f))!==c)try{
n[d]=e
}catch(v){

}
}
},css:function(b,d,e,f){
var l,j,m,q=g.camelCase(d);
return d=g.cssProps[q]||(g.cssProps[q]=B(b.style,q)),m=g.cssHooks[d]||g.cssHooks[q],m&&"get"in m&&(l=m.get(b,!0,f)),l===c&&(l=P(b,d)),"normal"===l&&d in ic&&(l=ic[d]),e||f!==c?(j=parseFloat(l),e||
g.isNumeric(j)?j||0:l):l
},swap:function(b,c,d){
var e,g={

};
for(e in c)g[e]=b.style[e],b.style[e]=c[e];
d=d.call(b);
for(e in c)b.style[e]=g[e];
return d
}
});
b.getComputedStyle?P=function(c,d){
var e,f,l,j,m=b.getComputedStyle(c,null),q=c.style;
return m&&(e=m[d],""===e&&!g.contains(c.ownerDocument,c)&&(e=g.style(c,d)),xa.test(e)&&hc.test(d)&&(f=q.width,l=q.minWidth,j=q.maxWidth,q.minWidth=q.maxWidth=q.width=e,e=m.width,q.width=f,q.minWidth=l,q.maxWidth=j)),e
}:C.documentElement.currentStyle&&(P=function(b,
c){
var d,e,g=b.currentStyle&&b.currentStyle[c],f=b.style;
return null==g&&f&&f[c]&&(g=f[c]),xa.test(g)&&!vd.test(c)&&(d=f.left,e=b.runtimeStyle&&b.runtimeStyle.left,e&&(b.runtimeStyle.left=b.currentStyle.left),f.left="fontSize"===c?"1em":g,g=f.pixelLeft+"px",f.left=d,e&&(b.runtimeStyle.left=e)),""===g?"auto":g
});
g.each(["height","width"],function(b,c){
g.cssHooks[c]={
get:function(b,d,e){
if(d)return 0===b.offsetWidth&&wd.test(P(b,"display"))?g.swap(b,yd,function(){
return F(b,c,e)
}):F(b,c,e)
},set:function(b,
d,e){
return K(b,d,e?Wa(b,c,e,g.support.boxSizing&&"border-box"===g.css(b,"boxSizing")):0)
}
}
});
g.support.opacity||(g.cssHooks.opacity={
get:function(b,c){
return ud.test((c&&b.currentStyle?b.currentStyle.filter:b.style.filter)||"")?0.01*parseFloat(RegExp.$1)+"":c?"1":""
},set:function(b,c){
var d=b.style,e=b.currentStyle,f=g.isNumeric(c)?"alpha(opacity="+100*c+")":"",l=e&&e.filter||d.filter||"";
d.zoom=1;
if(!(1<=c&&""===g.trim(l.replace(sb,""))&&d.removeAttribute&&(d.removeAttribute("filter"),e&&!e.filter)))d.filter=
sb.test(l)?l.replace(sb,f):l+" "+f
}
});
g(function(){
g.support.reliableMarginRight||(g.cssHooks.marginRight={
get:function(b,c){
return g.swap(b,{
display:"inline-block"
},function(){
if(c)return P(b,"marginRight")
})
}
});
!g.support.pixelPosition&&g.fn.position&&g.each(["top","left"],function(b,c){
g.cssHooks[c]={
get:function(b,d){
if(d){
var e=P(b,c);
return xa.test(e)?g(b).position()[c]+"px":e
}
}
}
})
});
g.expr&&g.expr.filters&&(g.expr.filters.hidden=function(b){
return 0===b.offsetWidth&&0===b.offsetHeight||!g.support.reliableHiddenOffsets&&
"none"===(b.style&&b.style.display||P(b,"display"))
},g.expr.filters.visible=function(b){
return!g.expr.filters.hidden(b)
});
g.each({
margin:"",padding:"",border:"Width"
},function(b,c){
g.cssHooks[b+c]={
expand:function(d){
var e="string"==typeof d?d.split(" "):[d],g={

};
for(d=0;
4>d;
d++)g[b+da[d]+c]=e[d]||e[d-2]||e[0];
return g
}
};
hc.test(b)||(g.cssHooks[b+c].set=K)
});
var Ad=/%20/g,wc=/\[\]$/,jc=/\r?\n/g,Bd=/^(?:color|date|datetime|datetime-local|email|hidden|month|number|password|range|search|tel|text|time|url|week)$/i,
Cd=/^(?:select|textarea)/i;
g.fn.extend({
serialize:function(){
return g.param(this.serializeArray())
},serializeArray:function(){
return this.map(function(){
return this.elements?g.makeArray(this.elements):this
}).filter(function(){
return this.name&&!this.disabled&&(this.checked||Cd.test(this.nodeName)||Bd.test(this.type))
}).map(function(b,c){
var d=g(this).val();
return null==d?null:g.isArray(d)?g.map(d,function(b){
return{
name:c.name,value:b.replace(jc,"\r\n")
}
}):{
name:c.name,value:d.replace(jc,"\r\n")
}
}).get()
}
});

g.param=function(b,d){
var e,f=[],l=function(b,c){
c=g.isFunction(c)?c():null==c?"":c;
f[f.length]=encodeURIComponent(b)+"="+encodeURIComponent(c)
};
d===c&&(d=g.ajaxSettings&&g.ajaxSettings.traditional);
if(g.isArray(b)||b.jquery&&!g.isPlainObject(b))g.each(b,function(){
l(this.name,this.value)
});
else for(e in b)M(e,b[e],d,l);
return f.join("&").replace(Ad,"+")
};
var pa,ja,Dd=/#.*$/,Ed=/^(.*?):[ \t]*([^\r\n]*)\r?$/mg,Fd=/^(?:GET|HEAD)$/,Gd=/^\/\//,kc=/\?/,Hd=/<script\b[^<]*(?:(?!<\/script>)<[^<]*)*<\/script>/gi,
Id=/([?&])_=[^&]*/,lc=/^([\w\+\.\-]+:)(?:\/\/([^\/?#:]*)(?::(\d+)|)|)/,mc=g.fn.load,Ya={

},nc={

},oc=["*/"]+["*"];
try{
ja=yc.href
}catch(Rd){
ja=C.createElement("a"),ja.href="",ja=ja.href
}pa=lc.exec(ja.toLowerCase())||[];
g.fn.load=function(b,d,e){
if("string"!=typeof b&&mc)return mc.apply(this,arguments);
if(!this.length)return this;
var f,l,j,m=this,q=b.indexOf(" ");
return 0<=q&&(f=b.slice(q,b.length),b=b.slice(0,q)),g.isFunction(d)?(e=d,d=c):d&&"object"==typeof d&&(l="POST"),g.ajax({
url:b,type:l,dataType:"html",
data:d,complete:function(b,c){
e&&m.each(e,j||[b.responseText,c,b])
}
}).done(function(b){
j=arguments;
m.html(f?g("<div>").append(b.replace(Hd,"")).find(f):b)
}),this
};
g.each("ajaxStart ajaxStop ajaxComplete ajaxError ajaxSuccess ajaxSend".split(" "),function(b,c){
g.fn[c]=function(b){
return this.on(c,b)
}
});
g.each(["get","post"],function(b,d){
g[d]=function(b,e,f,l){
return g.isFunction(e)&&(l=l||f,f=e,e=c),g.ajax({
type:d,url:b,data:e,success:f,dataType:l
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
url:ja,isLocal:/^(?:about|app|app\-storage|.+\-extension|file|res|widget):$/.test(pa[1]),global:!0,type:"GET",contentType:"application/x-www-form-urlencoded;
 charset=UTF-8",processData:!0,async:!0,accepts:{
xml:"application/xml, text/xml",html:"text/html",text:"text/plain",json:"application/json, text/javascript","*":oc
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
},ajaxPrefilter:ya(Ya),ajaxTransport:ya(nc),ajax:function(b,d){
function e(b,d,j,A){
var n,u,z,p,y,E=d;
if(2!==F){
F=2;
q&&clearTimeout(q);
m=c;
l=A||"";
H.readyState=0<b?4:0;
if(j){
p=s;
A=H;
var T,Q,D,I,J=p.contents,M=p.dataTypes,O=p.responseFields;
for(Q in O)Q in j&&(A[O[Q]]=j[Q]);
for(;
"*"===M[0];
)M.shift(),
T===c&&(T=p.mimeType||A.getResponseHeader("content-type"));
if(T)for(Q in J)if(J[Q]&&J[Q].test(T)){
M.unshift(Q);
break
}if(M[0]in j)D=M[0];
else{
for(Q in j){
if(!M[0]||p.converters[Q+" "+M[0]]){
D=Q;
break
}I||(I=Q)
}D=D||I
}p=j=D?(D!==M[0]&&M.unshift(D),j[D]):void 0
}if(200<=b&&300>b||304===b)if(s.ifModified&&(y=H.getResponseHeader("Last-Modified"),y&&(g.lastModified[f]=y),y=H.getResponseHeader("Etag"),y&&(g.etag[f]=y)),304===b)E="notmodified",n=!0;
else{
var G;
a:{
n=s;
u=p;
var N,E=n.dataTypes.slice();
j=E[0];
T=
{

};
Q=0;
n.dataFilter&&(u=n.dataFilter(u,n.dataType));
if(E[1])for(G in n.converters)T[G.toLowerCase()]=n.converters[G];
for(;
z=E[++Q];
)if("*"!==z){
if("*"!==j&&j!==z){
G=T[j+" "+z]||T["* "+z];
if(!G)for(N in T)if(y=N.split(" "),y[1]===z&&(G=T[j+" "+y[0]]||T["* "+y[0]])){
!0===G?G=T[N]:!0!==T[N]&&(z=y[0],E.splice(Q--,0,z));
break
}if(!0!==G)if(G&&n["throws"])u=G(u);
else try{
u=G(u)
}catch(P){
G={
state:"parsererror",error:G?P:"No conversion from "+j+" to "+z
};
break a
}
}j=z
}G={
state:"success",data:u
}
}n=G;
E=n.state;

u=n.data;
z=n.error;
n=!z
}else if(z=E,!E||b)E="error",0>b&&(b=0);
H.status=b;
H.statusText=(d||E)+"";
n?L.resolveWith(B,[u,E,H]):L.rejectWith(B,[H,E,z]);
H.statusCode(K);
K=c;
v&&x.trigger("ajax"+(n?"Success":"Error"),[H,s,n?u:z]);
C.fireWith(B,[H,E]);
v&&(x.trigger("ajaxComplete",[H,s]),--g.active||g.event.trigger("ajaxStop"))
}
}"object"==typeof b&&(d=b,b=c);
d=d||{

};
var f,l,j,m,q,n,v,p,s=g.ajaxSetup({

},d),B=s.context||s,x=B!==s&&(B.nodeType||B instanceof g)?g(B):g.event,L=g.Deferred(),C=g.Callbacks("once memory"),
K=s.statusCode||{

},E={

},D={

},F=0,I="canceled",H={
readyState:0,setRequestHeader:function(b,c){
if(!F){
var d=b.toLowerCase();
b=D[d]=D[d]||b;
E[b]=c
}return this
},getAllResponseHeaders:function(){
return 2===F?l:null
},getResponseHeader:function(b){
var d;
if(2===F){
if(!j)for(j={

};
d=Ed.exec(l);
)j[d[1].toLowerCase()]=d[2];
d=j[b.toLowerCase()]
}return d===c?null:d
},overrideMimeType:function(b){
return F||(s.mimeType=b),this
},abort:function(b){
return b=b||I,m&&m.abort(b),e(0,b),this
}
};
L.promise(H);
H.success=H.done;

H.error=H.fail;
H.complete=C.add;
H.statusCode=function(b){
if(b){
var c;
if(2>F)for(c in b)K[c]=[K[c],b[c]];
else c=b[H.status],H.always(c)
}return this
};
s.url=((b||s.url)+"").replace(Dd,"").replace(Gd,pa[1]+"//");
s.dataTypes=g.trim(s.dataType||"*").toLowerCase().split(ea);
null==s.crossDomain&&(n=lc.exec(s.url.toLowerCase())||!1,s.crossDomain=n&&n.join(":")+(n[3]?"":"http:"===n[1]?80:443)!==pa.join(":")+(pa[3]?"":"http:"===pa[1]?80:443));
s.data&&s.processData&&"string"!=typeof s.data&&(s.data=g.param(s.data,
s.traditional));
ma(Ya,s,d,H);
if(2===F)return H;
v=s.global;
s.type=s.type.toUpperCase();
s.hasContent=!Fd.test(s.type);
v&&0===g.active++&&g.event.trigger("ajaxStart");
if(!s.hasContent&&(s.data&&(s.url+=(kc.test(s.url)?"&":"?")+s.data,delete s.data),f=s.url,!1===s.cache)){
n=g.now();
var J=s.url.replace(Id,"$1_="+n);
s.url=J+(J===s.url?(kc.test(s.url)?"&":"?")+"_="+n:"")
}(s.data&&s.hasContent&&!1!==s.contentType||d.contentType)&&H.setRequestHeader("Content-Type",s.contentType);
s.ifModified&&(f=f||s.url,
g.lastModified[f]&&H.setRequestHeader("If-Modified-Since",g.lastModified[f]),g.etag[f]&&H.setRequestHeader("If-None-Match",g.etag[f]));
H.setRequestHeader("Accept",s.dataTypes[0]&&s.accepts[s.dataTypes[0]]?s.accepts[s.dataTypes[0]]+("*"!==s.dataTypes[0]?", "+oc+";
 q=0.01":""):s.accepts["*"]);
for(p in s.headers)H.setRequestHeader(p,s.headers[p]);
if(!s.beforeSend||!1!==s.beforeSend.call(B,H,s)&&2!==F){
I="abort";
for(p in{
success:1,error:1,complete:1
})H[p](s[p]);
if(m=ma(nc,s,d,H)){
H.readyState=1;
v&&x.trigger("ajaxSend",
[H,s]);
s.async&&0<s.timeout&&(q=setTimeout(function(){
H.abort("timeout")
},s.timeout));
try{
F=1,m.send(E,e)
}catch(M){
if(2>F)e(-1,M);
else throw M;

}
}else e(-1,"No Transport");
return H
}return H.abort()
},active:0,lastModified:{

},etag:{

}
});
var pc=[],Jd=/\?/,Ua=/(=)\?(?=&|$)|\?\?/,Kd=g.now();
g.ajaxSetup({
jsonp:"callback",jsonpCallback:function(){
var b=pc.pop()||g.expando+"_"+Kd++;
return this[b]=!0,b
}
});
g.ajaxPrefilter("json jsonp",function(d,e,f){
var l,j,m,q=d.data,n=d.url,v=!1!==d.jsonp,s=v&&Ua.test(n),
p=v&&!s&&"string"==typeof q&&!(d.contentType||"").indexOf("application/x-www-form-urlencoded")&&Ua.test(q);
if("jsonp"===d.dataTypes[0]||s||p)return l=d.jsonpCallback=g.isFunction(d.jsonpCallback)?d.jsonpCallback():d.jsonpCallback,j=b[l],s?d.url=n.replace(Ua,"$1"+l):p?d.data=q.replace(Ua,"$1"+l):v&&(d.url+=(Jd.test(n)?"&":"?")+d.jsonp+"="+l),d.converters["script json"]=function(){
return m||g.error(l+" was not called"),m[0]
},d.dataTypes[0]="json",b[l]=function(){
m=arguments
},f.always(function(){
b[l]=
j;
d[l]&&(d.jsonpCallback=e.jsonpCallback,pc.push(l));
m&&g.isFunction(j)&&j(m[0]);
m=j=c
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
C.head||C.getElementsByTagName("head")[0]||C.documentElement;
return{
send:function(g,f){
d=C.createElement("script");
d.async="async";
b.scriptCharset&&(d.charset=b.scriptCharset);
d.src=b.url;
d.onload=d.onreadystatechange=function(b,g){
if(g||!d.readyState||/loaded|complete/.test(d.readyState))d.onload=d.onreadystatechange=null,e&&d.parentNode&&e.removeChild(d),d=c,g||f(200,"success")
};
e.insertBefore(d,e.firstChild)
},abort:function(){
d&&d.onload(0,1)
}
}
}
});
var qa,tb=b.ActiveXObject?function(){
for(var b in qa)qa[b](0,
1)
}:!1,Ld=0;
g.ajaxSettings.xhr=b.ActiveXObject?function(){
var c;
if(!(c=!this.isLocal&&yb()))a:{
try{
c=new b.ActiveXObject("Microsoft.XMLHTTP");
break a
}catch(d){

}c=void 0
}return c
}:yb;
var ub=g.ajaxSettings.xhr();
g.extend(g.support,{
ajax:!!ub,cors:!!ub&&"withCredentials"in ub
});
g.support.ajax&&g.ajaxTransport(function(d){
if(!d.crossDomain||g.support.cors){
var e;
return{
send:function(f,l){
var j,m,q=d.xhr();
d.username?q.open(d.type,d.url,d.async,d.username,d.password):q.open(d.type,d.url,d.async);
if(d.xhrFields)for(m in d.xhrFields)q[m]=
d.xhrFields[m];
d.mimeType&&q.overrideMimeType&&q.overrideMimeType(d.mimeType);
!d.crossDomain&&!f["X-Requested-With"]&&(f["X-Requested-With"]="XMLHttpRequest");
try{
for(m in f)q.setRequestHeader(m,f[m])
}catch(n){

}q.send(d.hasContent&&d.data||null);
e=function(b,f){
var m,n,v,s,p;
try{
if(e&&(f||4===q.readyState))if(e=c,j&&(q.onreadystatechange=g.noop,tb&&delete qa[j]),f)4!==q.readyState&&q.abort();
else{
m=q.status;
v=q.getAllResponseHeaders();
s={

};
(p=q.responseXML)&&p.documentElement&&(s.xml=p);
try{
s.text=
q.responseText
}catch(u){

}try{
n=q.statusText
}catch(B){
n=""
}!m&&d.isLocal&&!d.crossDomain?m=s.text?200:404:1223===m&&(m=204)
}
}catch(x){
f||l(-1,x)
}s&&l(m,n,s,v)
};
d.async?4===q.readyState?setTimeout(e,0):(j=++Ld,tb&&(qa||(qa={

},g(b).unload(tb)),qa[j]=e),q.onreadystatechange=e):e()
},abort:function(){
e&&e(0,1)
}
}
}
});
var za,Va,Md=/^(?:toggle|show|hide)$/,Nd=RegExp("^(?:([-+])=|)("+Da+")([a-z%]*)$","i"),Od=/queueHooks$/,Aa=[function(b,c,d){
var e,f,l,j,m,q,n=this,v=b.style,s={

},p=[],B=b.nodeType&&L(b);
d.queue||
(m=g._queueHooks(b,"fx"),null==m.unqueued&&(m.unqueued=0,q=m.empty.fire,m.empty.fire=function(){
m.unqueued||q()
}),m.unqueued++,n.always(function(){
n.always(function(){
m.unqueued--;
g.queue(b,"fx").length||m.empty.fire()
})
}));
1===b.nodeType&&("height"in c||"width"in c)&&(d.overflow=[v.overflow,v.overflowX,v.overflowY],"inline"===g.css(b,"display")&&"none"===g.css(b,"float")&&(!g.support.inlineBlockNeedsLayout||"inline"===O(b.nodeName)?v.display="inline-block":v.zoom=1));
d.overflow&&(v.overflow="hidden",
g.support.shrinkWrapBlocks||n.done(function(){
v.overflow=d.overflow[0];
v.overflowX=d.overflow[1];
v.overflowY=d.overflow[2]
}));
for(e in c)f=c[e],Md.exec(f)&&(delete c[e],f!==(B?"hide":"show")&&p.push(e));
if(f=p.length){
l=g._data(b,"fxshow")||g._data(b,"fxshow",{

});
B?g(b).show():n.done(function(){
g(b).hide()
});
n.done(function(){
var c;
g.removeData(b,"fxshow",!0);
for(c in s)g.style(b,c,s[c])
});
for(e=0;
e<f;
e++)c=p[e],j=n.createTween(c,B?l[c]:0),s[c]=l[c]||g.style(b,c),c in l||(l[c]=j.start,B&&(j.end=j.start,
j.start="width"===c||"height"===c?1:0))
}
}],sa={
"*":[function(b,c){
var d,e,f=this.createTween(b,c),l=Nd.exec(c),j=f.cur(),m=+j||0,q=1,n=20;
if(l){
d=+l[2];
e=l[3]||(g.cssNumber[b]?"":"px");
if("px"!==e&&m){
m=g.css(f.elem,b,!0)||d||1;
do q=q||".5",m/=q,g.style(f.elem,b,m+e);
while(q!==(q=f.cur()/j)&&1!==q&&--n)
}f.unit=e;
f.start=m;
f.end=l[1]?m+(l[1]+1)*d:d
}return f
}]
};
g.Animation=g.extend(Ab,{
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
g.Tween=R;
R.prototype={
constructor:R,init:function(b,c,d,e,f,l){
this.elem=b;
this.prop=d;
this.easing=f||"swing";
this.options=c;
this.start=this.now=this.cur();
this.end=e;
this.unit=l||(g.cssNumber[d]?"":"px")
},cur:function(){
var b=R.propHooks[this.prop];
return b&&b.get?b.get(this):R.propHooks._default.get(this)
},run:function(b){
var c,d=R.propHooks[this.prop];
return this.options.duration?this.pos=c=g.easing[this.easing](b,this.options.duration*
b,0,1,this.options.duration):this.pos=c=b,this.now=(this.end-this.start)*c+this.start,this.options.step&&this.options.step.call(this.elem,this.now,this),d&&d.set?d.set(this):R.propHooks._default.set(this),this
}
};
R.prototype.init.prototype=R.prototype;
R.propHooks={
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
R.propHooks.scrollTop=R.propHooks.scrollLeft={
set:function(b){
b.elem.nodeType&&b.elem.parentNode&&(b.elem[b.prop]=b.now)
}
};
g.each(["toggle","show","hide"],function(b,c){
var d=g.fn[c];
g.fn[c]=function(e,f,l){
return null==e||"boolean"==typeof e||!b&&g.isFunction(e)&&g.isFunction(f)?d.apply(this,arguments):this.animate(Ba(c,!0),e,f,l)
}
});
g.fn.extend({
fadeTo:function(b,c,d,e){
return this.filter(L).css("opacity",
0).show().end().animate({
opacity:c
},b,d,e)
},animate:function(b,c,d,e){
var f=g.isEmptyObject(b),l=g.speed(c,d,e);
c=function(){
var c=Ab(this,g.extend({

},b),l);
f&&c.stop(!0)
};
return f||!1===l.queue?this.each(c):this.queue(l.queue,c)
},stop:function(b,d,e){
var f=function(b){
var c=b.stop;
delete b.stop;
c(e)
};
return"string"!=typeof b&&(e=d,d=b,b=c),d&&!1!==b&&this.queue(b||"fx",[]),this.each(function(){
var c=!0,d=null!=b&&b+"queueHooks",l=g.timers,j=g._data(this);
if(d)j[d]&&j[d].stop&&f(j[d]);
else for(d in j)j[d]&&
j[d].stop&&Od.test(d)&&f(j[d]);
for(d=l.length;
d--;
)l[d].elem===this&&(null==b||l[d].queue===b)&&(l[d].anim.stop(e),c=!1,l.splice(d,1));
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
g.fx=R.prototype.init;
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
var qc=/^(?:body|html)$/i;
g.fn.offset=function(b){
if(arguments.length)return b===
c?this:this.each(function(c){
g.offset.setOffset(this,b,c)
});
var d,e,f,l,j,m,q,n={
top:0,left:0
},v=this[0],s=v&&v.ownerDocument;
if(s)return(e=s.body)===v?g.offset.bodyOffset(v):(d=s.documentElement,g.contains(d,v)?("undefined"!=typeof v.getBoundingClientRect&&(n=v.getBoundingClientRect()),f=Bb(s),l=d.clientTop||e.clientTop||0,j=d.clientLeft||e.clientLeft||0,m=f.pageYOffset||d.scrollTop,q=f.pageXOffset||d.scrollLeft,{
top:n.top+m-l,left:n.left+q-j
}):n)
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
var f=g(b),l=f.offset(),j=g.css(b,"top"),m=g.css(b,"left"),q={

},n={

},v,s;
("absolute"===e||"fixed"===e)&&-1<g.inArray("auto",[j,m])?(n=f.position(),v=n.top,s=n.left):(v=parseFloat(j)||0,s=parseFloat(m)||0);
g.isFunction(c)&&(c=c.call(b,d,l));
null!=
c.top&&(q.top=c.top-l.top+v);
null!=c.left&&(q.left=c.left-l.left+s);
"using"in c?c.using.call(b,q):f.css(q)
}
};
g.fn.extend({
position:function(){
if(this[0]){
var b=this[0],c=this.offsetParent(),d=this.offset(),e=qc.test(c[0].nodeName)?{
top:0,left:0
}:c.offset();
return d.top-=parseFloat(g.css(b,"marginTop"))||0,d.left-=parseFloat(g.css(b,"marginLeft"))||0,e.top+=parseFloat(g.css(c[0],"borderTopWidth"))||0,e.left+=parseFloat(g.css(c[0],"borderLeftWidth"))||0,{
top:d.top-e.top,left:d.left-e.left
}
}
},offsetParent:function(){
return this.map(function(){
for(var b=
this.offsetParent||C.body;
b&&!qc.test(b.nodeName)&&"static"===g.css(b,"position");
)b=b.offsetParent;
return b||C.body
})
}
});
g.each({
scrollLeft:"pageXOffset",scrollTop:"pageYOffset"
},function(b,d){
var e=/Y/.test(d);
g.fn[b]=function(f){
return g.access(this,function(b,f,l){
var j=Bb(b);
if(l===c)return j?d in j?j[d]:j.document.documentElement[f]:b[f];
j?j.scrollTo(e?g(j).scrollLeft():l,e?l:g(j).scrollTop()):b[f]=l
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
g.fn[f]=function(f,l){
var j=arguments.length&&(e||"boolean"!=typeof f),m=e||(!0===f||!0===l?"margin":"border");
return g.access(this,function(d,e,f){
var l;
return g.isWindow(d)?d.document.documentElement["client"+b]:9===d.nodeType?(l=d.documentElement,Math.max(d.body["scroll"+b],l["scroll"+b],d.body["offset"+b],l["offset"+b],l["client"+b])):f===c?g.css(d,e,f,m):g.style(d,e,f,m)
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
}var p=function(){
this._volume=1;
this._muted=!1;
this.usingWebAudio=d;
this.noAudio=e;
this._howls=[]
};
p.prototype={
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
var m=new p,p=null;
if(!e)var p=new Audio,n={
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
var s=function(b){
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
m._howls.push(this);
this.load()
};
s.prototype={
load:function(){
var d=this,f=null;
if(!e){
for(var j=0;
j<d._urls.length;
j++){
var s,p;
if(d._format)s=d._format;
else if(p=d._urls[j].toLowerCase().split("?")[0],s=
(s=p.match(/.+\.([^?]+)(\?|$)/))&&2<=s.length?s:p.match(/data\:audio\/([^?]+);
/))s=s[1];
else{
d.on("loaderror");
return
}if(n[s]){
f=d._urls[j];
break
}
}if(f){
d._src=f;
if(d._webAudio){
var E=f;
if(E in b)d._duration=b[E].duration,x(d);
else{
var K=new XMLHttpRequest;
K.open("GET",E,!0);
K.responseType="arraybuffer";
K.onload=function(){
c.decodeAudioData(K.response,function(c){
c&&(b[E]=c,x(d,c))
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
}catch(Wa){
K.onerror()
}
}
}else{
var F=new Audio;
d._audioNode.push(F);
F.src=f;
F._pos=0;
F.preload="auto";
F.volume=m._muted?0:d._volume*m.volume();
b[f]=d;
var O=function(){
d._duration=Math.ceil(10*F.duration)/10;
0===Object.getOwnPropertyNames(d._sprite).length&&(d._sprite={
_default:[0,1E3*d._duration]
});
d._loaded||(d._loaded=!0,d.on("load"));
d._autoplay&&d.play();
F.removeEventListener("canplaythrough",O,!1)
};
F.addEventListener("canplaythrough",O,!1);
F.load()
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
var n=0<j._pos?j._pos:f._sprite[d][0]/1E3,s=f._sprite[d][1]/1E3-j._pos,p=!(!f._loop&&!f._sprite[d][2]),x="string"===typeof e?e:
Math.round(Date.now()*Math.random())+"",F,O={
id:x,sprite:d,loop:p
};
F=setTimeout(function(){
!f._webAudio&&p&&f.stop(O.id,O.timer).play(d,O.id);
f._webAudio&&!p&&(f._nodeById(O.id).paused=!0,f._nodeById(O.id)._pos=0);
!f._webAudio&&!p&&f.stop(O.id,O.timer);
f.on("end",x)
},1E3*s);
f._onendTimer.push(F);
O.timer=f._onendTimer[f._onendTimer.length-1];
if(f._webAudio){
F=f._sprite[d][0]/1E3;
var M=f._sprite[d][1]/1E3;
j.id=x;
j.paused=!1;
F=[p,F,M];
M=f._nodeById(x);
M.bufferSource=c.createBufferSource();
M.bufferSource.buffer=
b[f._src];
M.bufferSource.connect(M.panner);
M.bufferSource.loop=F[0];
F[0]&&(M.bufferSource.loopStart=F[1],M.bufferSource.loopEnd=F[1]+F[2]);
M.bufferSource.playbackRate.value=f._rate;
f._playStart=c.currentTime;
j.gain.value=f._volume;
"undefined"===typeof j.bufferSource.start?j.bufferSource.noteGrainOn(0,n,s):j.bufferSource.start(0,n,s)
}else if(4===j.readyState)j.id=x,j.currentTime=n,j.muted=m._muted,j.volume=f._volume*m.volume(),setTimeout(function(){
j.play()
},0);
else{
f._clearEndTimer(F);
var ya=d,ma=
e,ra=function(){
f.play(ya,ma);
j.removeEventListener("canplaythrough",ra,!1)
};
j.addEventListener("canplaythrough",ra,!1);
return f
}f.on("play");
"function"===typeof e&&e(x);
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
b*m.volume());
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
var j=this,m=Math.abs(b-c),n=b>c?"down":"up",m=m/0.01,s=d/m;
if(!j._loaded)return j.on("load",function(){
j.fade(b,c,d,e,f)
}),j;
j.volume(b,f);
for(var p=1;
p<=m;
p++)(function(){
var b=Math.round(1E3*(j._volume+("up"===n?0.01:-0.01)*p))/1E3;
setTimeout(function(){
j.volume(b,f);
b===c&&e&&e()
},s*p)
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
c=m._howls.indexOf(this);
null!==c&&0<=c&&m._howls.splice(c,1);
delete b[this._src]
}
};
if(d)var x=function(b,c){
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
Howler:m,Howl:s
}
});
"undefined"!==typeof exports&&(exports.Howler=m,exports.Howl=s);
window.Howler=m;
window.Howl=s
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
var B=ig.getVendorAttribute(p,"backingStorePixelRatio")||1;
ig.normalizeVendorAttribute(p,"getImageDataHD");
var L=b.width/B,E=b.height/B;
j.width=Math.ceil(L);
j.height=Math.ceil(E);
p.drawImage(b,0,0,L,E);
return 1===B?p.getImageData(c,d,e,f):p.getImageDataHD(c,d,e,f)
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
}var s=this.prototype;
e=!0;

var x=new this;
e=!1;
for(var l in c)x[l]="function"==typeof c[l]&&"function"==typeof s[l]&&f.test(c[l])?function(b,c){
return function(){
var d=this.parent;
this.parent=s[b];
var e=c.apply(this,arguments);
this.parent=d;
return e
}
}(l,c[l]):c[l];
d.prototype=x;
d.prototype.constructor=d;
d.extend=b.ig.Class.extend;
d.inject=p;
d.classId=x.classId=++j;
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
m++)for(var n=0;
n<d;
n++){
var s=4*(Math.floor(m/b)*this.width+Math.floor(n/b)),x=4*(m*d+n);
p.data[x]=c.data[s];
p.data[x+1]=c.data[s+1];
p.data[x+2]=c.data[s+2];
p.data[x+3]=c.data[s+3]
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
var m=ig.system.scale,n=Math.floor(e*m),s=Math.floor(f*m),x=j?-1:1,l=p?-1:1;
if(j||p)ig.system.context.save(),ig.system.context.scale(x,l);
ig.system.context.drawImage(this.data,Math.floor(d*e)%this.width*m,Math.floor(d*e/this.width)*f*m,n,s,ig.system.getDrawPos(b)*x-(j?n:0),ig.system.getDrawPos(c)*l-(p?s:0),n,s);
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
c))if(c="keydown"==b.type?b.keyCode:2==b.button?ig.KEY.MOUSE2:ig.KEY.MOUSE1,0>c&&window.focus(),("touchstart"==b.type||"mousedown"==b.type)&&this.mousemove(b),c=this.bindings[c])this.actions[c]=!0,this.locks[c]||(this.presses[c]=!0,this.locks[c]=!0),b.stopPropagation(),b.preventDefault()
},keyup:function(b){
var c=b.target.tagName;
if(!("INPUT"==c||"TEXTAREA"==c))if(c=this.bindings["keyup"==b.type?b.keyCode:2==b.button?ig.KEY.MOUSE2:ig.KEY.MOUSE1])this.delayedKeyup[c]=!0,b.stopPropagation(),b.preventDefault()
},
devicemotion:function(b){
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
},!1);
d.addEventListener("MSPointerDown",function(b){
e.touchStart(b,c)
},!1);
d.addEventListener("MSPointerUp",function(b){
e.touchEnd(b,c)
},!1)
},unbind:function(b){
this.delayedKeyup[this.bindings[b]]=
!0;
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
},
touchEnd:function(b,c){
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
},jukebox:null,pausePosition:null,globalMute:!1,forceMutedBgm:!1,forceMutedSfx:!1,muted:!1,bgmStarted:!1,bgmPlaying:!1,soundPlaying:!1,currentSoundPlaying:null,soundBuffer:[],voSoundLoaded:[],sfxSoundLoaded:[],SOUNDID:{

},voSoundsToLoad:[],sfxSoundsToLoad:[{
name:"staticSound",path:"media/audio/play/static"
},{
name:"openingSound",path:"media/audio/opening/opening"
},{
name:"kittyopeningSound",
path:"media/audio/opening/kittyopening"
},{
name:"click",path:"media/audio/click"
},{
name:"crack",path:"media/audio/crack"
},{
name:"explosion",path:"media/audio/explosion"
},{
name:"zap",path:"media/audio/zap"
},{
name:"wosh",path:"media/audio/wosh"
},{
name:"mono",path:"media/audio/mono"
}],debug:!1,init:function(){
ig.ua.mobile?(this.initSfx(),this.setupJukebox()):(this.initSfx(),this.setupDesktopMusic());
this.setupWindowHandler()
},allVoSoundLoaded:function(){
if(this.voSoundLoaded.length>=this.voSoundsToLoad.length){
this.debug&&
console.log("Vo ready");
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
ig.ua.mobile?this.pausePosition=this.jukebox.player.pause():
ig.music.pause();
this.bgmPlaying=!1
},playBackgroundMusic:function(){
this.bgmPlaying||(this.bgmStarted=!0,ig.ua.mobile?this.pausePosition?this.jukebox.player.resume(this.pausePosition):this.jukebox.player.play(this.jukebox.player.settings.spritemap.music.start,!0):ig.music.play(),this._unMuteBackgroundMusic(),this.bgmPlaying=!0)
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
},_muteBackgroundMusic:function(){
ig.ua.mobile?(this.stopBackgroundMusic(),this.jukebox.player.setVolume(0)):ig.music.volume=0;
this.debug&&console.log("BGM muted");
this.bgmPlaying=!1
},_unMuteBackgroundMusic:function(){
this.bgmStarted&&(ig.ua.mobile?(this.pausePosition?this.jukebox.player.resume(this.pausePosition):this.jukebox.player.play(this.jukebox.player.settings.spritemap.music.start,!0),this.jukebox.player.setVolume(1)):ig.music.volume=
1,this.debug&&console.log("BGM can play"),this.bgmPlaying=!0)
},focusBlurMute:function(){
this.forceMutedBgm||this._muteBackgroundMusic();
this.forceMutedSfx||this._muteSounds()
},focusBlurUnmute:function(){
this.forceMutedBgm||ig.game&&ig.game.musicActive&&this._unMuteBackgroundMusic();
this.forceMutedSfx||this._unMuteSounds()
},setForceMuted:function(b){
this.forceMuted=b
},setForceMutedBgm:function(b){
this.forceMutedBgm=b
},setForceMutedSfx:function(b){
this.forceMutedSfx=b
},mute:function(){
this.muted||(this._muteSounds(),
this._muteBackgroundMusic(),this.muted=!0)
},unmute:function(){
this.muted&&(this._unMuteSounds(),this._unMuteBackgroundMusic(),this.muted=!1)
},setupWindowHandler:function(){
"true"===getQueryVariable("webview")?($(window).focus(function(){
ig.ua.mobile&&ig.game&&ig.game.resumeGame();
ig.soundHandler&&ig.soundHandler.focusBlurUnmute()
}),$(window).blur(function(){
ig.soundHandler&&ig.soundHandler.focusBlurMute()
})):(window.onfocus=function(){
ig.ua.mobile&&ig.game&&ig.game.resumeGame();
ig.soundHandler&&ig.soundHandler.focusBlurUnmute()
},
window.onblur=function(){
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
}.bind(this,this.voSoundsToLoad[index].name);

this.addSound(this.voSoundsToLoad[index].name,this.voSoundsToLoad[index].path,b)
}
},setupDesktopMusic:function(){
ig.music.add("media/audio/bgm.*","background")
},setupJukebox:function(){
ig.ua.mobile&&(this.jukebox=new ig.Jukebox,this.pausePosition=this.jukebox.player.settings.spritemap.music.start)
},forceLoopBGM:function(){
if(ig.ua.winPhone&&!this.forceMutedBgm&&this.bgmPlaying&&this.jukebox&&this.jukebox.player&&this.jukebox.player.settings.spritemap.music&&this.jukebox.player.settings.spritemap.music.loop){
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
ig.main=function(b,c,d,e,f,j,p){
ig.system=new ig.System(b,d,e,f,j||1);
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
var n={
collision:{
x:!1,y:!1,slope:!1
},pos:{
x:b,y:c
},tile:{
x:0,y:0
}
},s=Math.ceil(Math.max(Math.abs(f),Math.abs(j))/this.tilesize);
if(1<s)for(var x=f/s,l=j/s,q=0;
q<s&&(x||l)&&!(this._traceStep(n,
b,c,x,l,p,m,f,j,q),b=n.pos.x,c=n.pos.y,n.collision.x&&(f=x=0),n.collision.y&&(j=l=0),n.collision.slope);
q++);
else this._traceStep(n,b,c,f,j,p,m,f,j,0);
return n
},_traceStep:function(b,c,f,j,p,m,n,s,x,l){
b.pos.x+=j;
b.pos.y+=p;
var q=0;
if(j){
var v=0<j?m:0,B=0>j?this.tilesize:0,q=Math.max(Math.floor(f/this.tilesize),0),L=Math.min(Math.ceil((f+n)/this.tilesize),this.height);
j=Math.floor((b.pos.x+v)/this.tilesize);
var E=Math.floor((c+v)/this.tilesize);
if(0<l||j==E||0>E||E>=this.width)E=-1;
if(0<=j&&j<this.width)for(var K=
q;
K<L&&!(-1!=E&&(q=this.data[K][E],1<q&&q<=this.lastSlope&&this._checkTileDef(b,q,c,f,s,x,m,n,E,K)));
K++)if(q=this.data[K][j],1==q||q>this.lastSlope||1<q&&this._checkTileDef(b,q,c,f,s,x,m,n,j,K)){
if(1<q&&q<=this.lastSlope&&b.collision.slope)break;
b.collision.x=!0;
b.tile.x=q;
c=b.pos.x=j*this.tilesize-v+B;
s=0;
break
}
}if(p){
v=0<p?n:0;
p=0>p?this.tilesize:0;
q=Math.max(Math.floor(b.pos.x/this.tilesize),0);
B=Math.min(Math.ceil((b.pos.x+m)/this.tilesize),this.width);
K=Math.floor((b.pos.y+v)/this.tilesize);

L=Math.floor((f+v)/this.tilesize);
if(0<l||K==L||0>L||L>=this.height)L=-1;
if(0<=K&&K<this.height)for(j=q;
j<B&&!(-1!=L&&(q=this.data[L][j],1<q&&q<=this.lastSlope&&this._checkTileDef(b,q,c,f,s,x,m,n,j,L)));
j++)if(q=this.data[K][j],1==q||q>this.lastSlope||1<q&&this._checkTileDef(b,q,c,f,s,x,m,n,j,K)){
if(1<q&&q<=this.lastSlope&&b.collision.slope)break;
b.collision.y=!0;
b.tile.y=q;
b.pos.y=K*this.tilesize-v+p;
break
}
}
},_checkTileDef:function(b,c,f,j,p,m,n,s,x,l){
var q=this.tiledef[c];
if(!q)return!1;
c=(q[2]-
q[0])*this.tilesize;
var v=(q[3]-q[1])*this.tilesize,B=q[4];
n=f+p+(0>v?n:0)-(x+q[0])*this.tilesize;
s=j+m+(0<c?s:0)-(l+q[1])*this.tilesize;
if(0<c*s-v*n){
if(0>p*-v+m*c)return B;
x=Math.sqrt(c*c+v*v);
l=v/x;
x=-c/x;
var L=n*l+s*x,q=l*L,L=x*L;
if(q*q+L*L>=p*p+m*m)return B||0.5>c*(s-m)-v*(n-p);
b.pos.x=f+p-q;
b.pos.y=j+m-L;
b.collision.slope={
x:c,y:v,nx:l,ny:x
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
var n=ig.$new("canvas");
n.width=d;
n.height=e;
n.retinaResolutionEnabled=!1;
e=n.getContext("2d");
ig.System.scaleMode(n,e);
d=ig.system.context;

ig.system.context=e;
for(e=0;
e<f;
e++)for(var s=0;
s<j;
s++)if(e+b<this.width&&s+c<this.height){
var x=this.data[s+c][e+b];
x&&this.tiles.drawTile(e*this.tilesize-p,s*this.tilesize-m,x-1,this.tilesize)
}ig.system.context=d;
return n
},draw:function(){
this.tiles.loaded&&this.enabled&&(this.preRender?this.drawPreRendered():this.drawTiled())
},drawPreRendered:function(){
this.preRenderedChunks||this.preRenderMapToChunks();
var b=ig.system.getDrawPos(this.scroll.x),c=ig.system.getDrawPos(this.scroll.y);
if(this.repeat)var d=
this.width*this.tilesize*ig.system.scale,b=(b%d+d)%d,d=this.height*this.tilesize*ig.system.scale,c=(c%d+d)%d;
var d=Math.max(Math.floor(b/this.chunkSize),0),e=Math.max(Math.floor(c/this.chunkSize),0),f=Math.ceil((b+ig.system.realWidth)/this.chunkSize),j=Math.ceil((c+ig.system.realHeight)/this.chunkSize),p=this.preRenderedChunks[0].length,m=this.preRenderedChunks.length;
this.repeat||(f=Math.min(f,p),j=Math.min(j,m));
for(var n=0;
e<j;
e++){
for(var s=0,x=d;
x<f;
x++){
var l=this.preRenderedChunks[e%m][x%p],
q=-b+x*this.chunkSize-s,v=-c+e*this.chunkSize-n;
ig.system.context.drawImage(l,q,v);
ig.Image.drawCount++;
this.debugChunks&&(ig.system.context.strokeStyle="#f0f",ig.system.context.strokeRect(q,v,this.chunkSize,this.chunkSize));
this.repeat&&l.width<this.chunkSize&&q+l.width<ig.system.realWidth&&(s+=this.chunkSize-l.width,f++)
}this.repeat&&l.height<this.chunkSize&&v+l.height<ig.system.realHeight&&(n+=this.chunkSize-l.height,j++)
}
},drawTiled:function(){
for(var b=0,c=null,d=(this.scroll.x/this.tilesize).toInt(),
e=(this.scroll.y/this.tilesize).toInt(),f=this.scroll.x%this.tilesize,j=this.scroll.y%this.tilesize,p=-f-this.tilesize,f=ig.system.width+this.tilesize-f,m=ig.system.height+this.tilesize-j,n=-1,j=-j-this.tilesize;
j<m;
n++,j+=this.tilesize){
var s=n+e;
if(s>=this.height||0>s){
if(!this.repeat)continue;
s=(s%this.height+this.height)%this.height
}for(var x=-1,l=p;
l<f;
x++,l+=this.tilesize){
b=x+d;
if(b>=this.width||0>b){
if(!this.repeat)continue;
b=(b%this.width+this.width)%this.width
}if(b=this.data[s][b])(c=this.anims[b-
1])?c.draw(l,j):this.tiles.drawTile(l,j,b-1,this.tilesize)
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
m++)for(var n=f;
n<p;
n++)if(b[m])if(b[m][n]){
for(var s=b[m][n],x=0;
x<s.length;
x++)d.touches(s[x])&&!e[s[x].id]&&(e[s[x].id]=!0,ig.Entity.checkPair(d,s[x]));
s.push(d)
}else b[m][n]=[d];
else b[m]={

},b[m][n]=[d]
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
ig.Input.keydown=function(b){
var c=b.target.tagName;
if(!("INPUT"==c||"TEXTAREA"==c))if(c="keydown"==b.type?b.keyCode:2==b.button?ig.KEY.MOUSE2:ig.KEY.MOUSE1,0>c&&window.focus(),("touchstart"==b.type||"mousedown"==b.type)&&this.mousemove(b),c=this.bindings[c])this.actions[c]=!0,this.locks[c]||(this.presses[c]=!0,this.locks[c]=!0),b.stopPropagation(),b.preventDefault()
}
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
else var e=ig.domHandler.getElementById("#canvas"),e=ig.domHandler.getOffsets(e),m=e.left,n=e.top,j=this.dynamicClickableEntityDivs[d].entity_pos_x,p=this.dynamicClickableEntityDivs[d].entity_pos_y,
f=this.dynamicClickableEntityDivs[d].width,e=this.dynamicClickableEntityDivs[d].height,m=Math.floor(m+j*c)+"px",p=Math.floor(n+p*c)+"px",f=Math.floor(f*c)+"px",c=Math.floor(e*c)+"px";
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
this.reorient()
}.bind(this),!1);
window.addEventListener("orientationchange",function(){
this.reorient()
}.bind(this),!1);
document.ontouchmove=function(b){
window.scrollTo(0,1);
b.preventDefault()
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
for(var j=b[f],p="undefined"!=typeof j.identifier?j.identifier:"undefined"!=typeof j.pointerId?j.pointerId:1,m=(j.clientX-e.left)/c,j=(j.clientY-e.top)/d,n=0;
n<this.touches.length;
++n)this.touches[n].identifier==p&&this.touches.splice(n,1);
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
splashDesktop:new ig.Image("media/graphics/splash/desktop/cover.jpg"),splashMobile:new ig.Image("media/graphics/splash/mobile/cover.jpg"),barFrame:new ig.Image("media/graphics/game/loadingbar.png"),barFill:new ig.Image("media/graphics/game/barfill.png"),init:function(b,c){
this.parent(b,c);
ig.ua.mobile&&_SETTINGS.Ad.Mobile.Preroll.Enabled&&MobileAdInGamePreroll.Initialize()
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
var b=ig.system.scale,c;
ig.ua.mobile?(c=340,this.splashMobile.draw(0,0)):(c=360,this.splashDesktop.draw(0,0));
this.barFrame.draw(97,c+50);
var d=416*this._drawStatus;
0<d&&this.barFill.draw(112,c+57,0,0,d,12);
ig.system.context.fillStyle="#ebb943";
ig.system.context.font="20px norse";

var d=_STRINGS.Splash.Loading,e;
e=ig.system.width/2-ig.system.context.measureText(d).width/2;
ig.system.context.fillText(d,e,c*b+35);
ig.system.context.font="bold 14px norse";
ig.system.context.fillStyle="#000000"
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

},m=0,n=!1,s=!1,x=!1;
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
x=b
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
s=!0;
n=new ig.Timer;
for(var d in c)this.initEnd(d,c,j);
for(d in j)this.initStart(d,j,b,f),this.initDelta(d,p,b,j)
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
if(!s)return!1;
if(this.delay){
if(n.delta()<this.delay)return;
this.delay=0;
n.reset()
}if(this.paused||this.complete)return!1;
var c=(n.delta()+m)/this.duration,c=1<c?1:c,d=this.easing(c);
for(property in p)this.propUpdate(property,b,f,p,d);
if(1<=c){
if(0==this.loopNum||
!this.loop){
this.complete=!0;
if(this.onComplete)this.onComplete();
x&&x.start();
return!1
}if(this.loop==ig.Tween.Loop.Revert){
for(property in f)this.propSet(property,f,b);
m=0;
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
for(property in j)this.initDelta(property,p,b,j);
m=0;
n.reset();
-1!=this.loopNum&&this.loopNum--
}
}
};
this.pause=function(){
this.paused=!0;
m+=n.delta()
};
this.resume=function(){
this.paused=
!1;
n.reset()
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
resources:["media/audio/bgm.mp3","media/audio/bgm.ogg"],autoplay:!1,spritemap:{
music:{
start:0,end:15.005,loop:!0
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
},append:function(b){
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
},
firstLevel:function(){
return this.loadLevel(0)
},lastLevel:function(){
return this.loadLevel(this.levels.length-1)
},reloadLevel:function(){
return this.loadLevel(this.currentLevel)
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
this.currentAnim&&this.currentAnim.draw(0,0);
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
},createClickableOutboundLayer:function(b,c,d,e){
var f=ig.$new("div");
f.id=b;
document.body.appendChild(f);
$("#"+f.id).css("float","left");
$("#"+f.id).css("position","absolute");
if(ig.ua.mobile){
var j=window.innerHeight/mobileHeight,p=window.innerWidth/
mobileWidth;
$("#"+f.id).css("left",this.pos.x*p);
$("#"+f.id).css("top",this.pos.y*j);
$("#"+f.id).css("width",this.size.x*p);
$("#"+f.id).css("height",this.size.y*j)
}else j=w/2-destW/2,p=h/2-destH/2,console.log(j,p),$("#"+f.id).css("left",j+this.pos.x*multiplier),$("#"+f.id).css("top",p+this.pos.y*multiplier),$("#"+f.id).css("width",this.size.x*multiplier),$("#"+f.id).css("height",this.size.y*multiplier);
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
_SETTINGS.Branding.Logo.LinkEnabled&&(console.log("logo link enabled"),this.checkClickableLayer(b,_SETTINGS.Branding.Logo.Link,_SETTINGS.Branding.Logo.NewWindow));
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
var j=window.innerHeight/mobileHeight,p=window.innerWidth/
mobileWidth;
$("#"+f.id).css("left",this.pos.x*p);
$("#"+f.id).css("top",this.pos.y*j);
$("#"+f.id).css("width",this.size.x*p);
$("#"+f.id).css("height",this.size.y*j)
}else j=w/2-destW/2,p=h/2-destH/2,console.log(j,p),$("#"+f.id).css("left",j+this.pos.x*multiplier),$("#"+f.id).css("top",p+this.pos.y*multiplier),$("#"+f.id).css("width",this.size.x*multiplier),$("#"+f.id).css("height",this.size.y*multiplier);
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

ig.module("game.entities.button-more-games").requires("impact.entity","plugins.clickable-div-layer").defines(function(){
EntityButtonMoreGames=ig.Entity.extend({
gravityFactor:0,logo:new ig.AnimationSheet("media/graphics/game/button-mainmenu.png",164,39),size:{
x:164,y:39
},zIndex:100,clickableLayer:null,link:null,newWindow:!1,div_layer_name:"more-games",name:"moregames",init:function(b,c,d){
this.parent(b,c,d);
ig.global.wm||(this.div_layer_name=d.div_layer_name?d.div_layer_name:"more-games",_SETTINGS.MoreGames.Enabled?
(this.anims.idle=new ig.Animation(this.logo,0,[0],!0),this.currentAnim=this.anims.idle,_SETTINGS.MoreGames.Link&&(this.link=_SETTINGS.MoreGames.Link),_SETTINGS.MoreGames.NewWindow&&(this.newWindow=_SETTINGS.MoreGames.NewWindow),this.clickableLayer=new ClickableDivLayer(this)):this.kill())
},draw:function(){
this.parent();
this.context=ig.system.context;
this.context.font="12pt norse";
this.context.textAlign="center";
this.context.fillStyle="#ebb943";
this.context.fillText(_STRINGS.Game.MoreGame,this.pos.x+
this.size.x/2,this.pos.y+this.size.y/2+3)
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
0<=this.kittyAnim&&(this.kittyImage.drawTile(ig.system.width/
2-this.kittyImage.width/8,ig.system.height/2-this.kittyImage.height/4,this.kittyAnim,218,325),this.kittyTitleImage.drawTile(ig.system.width/2-this.kittyTitleImage.width/2,ig.system.height/2+this.kittyImage.height/4+10,this.kittyAnim,380,37));
ig.system.context.globalAlpha=1
}
})
});
ig.baked=!0;

ig.module("game.entities.pointer").requires("impact.entity").defines(function(){
EntityPointer=ig.Entity.extend({
type:ig.Entity.TYPE.A,checkAgainst:ig.Entity.TYPE.B,isClicking:!1,isHovering:!1,firstClick:!1,isReleased:!1,hoveringItem:null,objectArray:[],ignorePause:!0,zIndex:1E4,arraypos:[],size:{
x:10,y:10
},check:function(b){
this.objectArray.push(b)
},clickObject:function(b){
this.isClicking&&!this.firstClick&&"function"==typeof b.clicked&&(b.clicked(),this.firstClick=!0);
this.firstClick&&!this.isReleased&&
"function"==typeof b.clicking&&b.clicking();
this.firstClick&&this.isReleased&&"function"==typeof b.released&&(b.released(),this.firstClick=!1)
},refreshPos:function(){
this.pos=ig.game.io.getClickPos()
},update:function(){
this.parent();
this.refreshPos();
this.arraypos.push(this.pos.x+" "+this.pos.y);
10<this.arraypos.length&&this.arraypos.shift();
var b=null,c=-1;
for(a=this.objectArray.length-1;
-1<a;
a--)this.objectArray[a].zIndex>c&&(c=this.objectArray[a].zIndex,b=this.objectArray[a]);
null!=b?("close"==
b.name&&console.log(b),null!=this.hoveringItem&&"function"==typeof this.hoveringItem.idle&&this.hoveringItem!=b&&this.hoveringItem.idle(),this.hoveringItem=b,this.clickObject(b),this.objectArray=[]):(null!=this.hoveringItem&&"function"==typeof this.hoveringItem.idle&&(this.hoveringItem.idle(),this.hoveringItem=null),this.firstClick&&this.isReleased&&(this.firstClick=!1));
this.isClicking=ig.input.pressed("click");
this.isReleased=ig.input.released("click")
},draw:function(){
this.parent();
if(ig.input.state("click")){
var b=
ig.system.context;
b.strokeStyle="#FFFFFF";
b.lineWidth=3;
b.beginPath();
if(!(0>=this.arraypos.length)){
var c=this.arraypos[0].split(" ");
b.moveTo(Number(c[0])+5,Number(c[1])+5);
for(c=0;
c<this.arraypos.length;
c++){
var d=this.arraypos[c].split(" ");
b.lineTo(Number(d[0])+5,Number(d[1])+5)
}b.stroke()
}
}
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

ig.module("game.levels.test-desktop").requires("impact.image","game.entities.branding-logo-placeholder","game.entities.button-more-games","game.entities.pointer").defines(function(){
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
}],layer:[{
name:"background",width:40,height:30,linkWithCollision:!1,
visible:1,tilesetName:"media/graphics/backgrounds/desktop/background.jpg",repeat:!1,preRender:!0,distance:"1",tilesize:16,foreground:!1,data:[[1,2,3,4,5,6,7,8,9,10,11,12,13,14,15,16,17,18,19,20,21,22,23,24,25,26,27,28,29,30,31,32,33,34,35,36,37,38,39,40],[41,42,43,44,45,46,47,48,49,50,51,52,53,54,55,56,57,58,59,60,61,62,63,64,65,66,67,68,69,70,71,72,73,74,75,76,77,78,79,80],[81,82,83,84,85,86,87,88,89,90,91,92,93,94,95,96,97,98,99,100,101,102,103,104,105,106,107,108,109,110,111,112,113,114,115,116,
117,118,119,120],[121,122,123,124,125,126,127,128,129,130,131,132,133,134,135,136,137,138,139,140,141,142,143,144,145,146,147,148,149,150,151,152,153,154,155,156,157,158,159,160],[161,162,163,164,165,166,167,168,169,170,171,172,173,174,175,176,177,178,179,180,181,182,183,184,185,186,187,188,189,190,191,192,193,194,195,196,197,198,199,200],[201,202,203,204,205,206,207,208,209,210,211,212,213,214,215,216,217,218,219,220,221,222,223,224,225,226,227,228,229,230,231,232,233,234,235,236,237,238,239,240],
[241,242,243,244,245,246,247,248,249,250,251,252,253,254,255,256,257,258,259,260,261,262,263,264,265,266,267,268,269,270,271,272,273,274,275,276,277,278,279,280],[281,282,283,284,285,286,287,288,289,290,291,292,293,294,295,296,297,298,299,300,301,302,303,304,305,306,307,308,309,310,311,312,313,314,315,316,317,318,319,320],[321,322,323,324,325,326,327,328,329,330,331,332,333,334,335,336,337,338,339,340,341,342,343,344,345,346,347,348,349,350,351,352,353,354,355,356,357,358,359,360],[361,362,363,364,
365,366,367,368,369,370,371,372,373,374,375,376,377,378,379,380,381,382,383,384,385,386,387,388,389,390,391,392,393,394,395,396,397,398,399,400],[401,402,403,404,405,406,407,408,409,410,411,412,413,414,415,416,417,418,419,420,421,422,423,424,425,426,427,428,429,430,431,432,433,434,435,436,437,438,439,440],[441,442,443,444,445,446,447,448,449,450,451,452,453,454,455,456,457,458,459,460,461,462,463,464,465,466,467,468,469,470,471,472,473,474,475,476,477,478,479,480],[481,482,483,484,485,486,487,488,
489,490,491,492,493,494,495,496,497,498,499,500,501,502,503,504,505,506,507,508,509,510,511,512,513,514,515,516,517,518,519,520],[521,522,523,524,525,526,527,528,529,530,531,532,533,534,535,536,537,538,539,540,541,542,543,544,545,546,547,548,549,550,551,552,553,554,555,556,557,558,559,560],[561,562,563,564,565,566,567,568,569,570,571,572,573,574,575,576,577,578,579,580,581,582,583,584,585,586,587,588,589,590,591,592,593,594,595,596,597,598,599,600],[601,602,603,604,605,606,607,608,609,610,611,612,
613,614,615,616,617,618,619,620,621,622,623,624,625,626,627,628,629,630,631,632,633,634,635,636,637,638,639,640],[641,642,643,644,645,646,647,648,649,650,651,652,653,654,655,656,657,658,659,660,661,662,663,664,665,666,667,668,669,670,671,672,673,674,675,676,677,678,679,680],[681,682,683,684,685,686,687,688,689,690,691,692,693,694,695,696,697,698,699,700,701,702,703,704,705,706,707,708,709,710,711,712,713,714,715,716,717,718,719,720],[721,722,723,724,725,726,727,728,729,730,731,732,733,734,735,736,
737,738,739,740,741,742,743,744,745,746,747,748,749,750,751,752,753,754,755,756,757,758,759,760],[761,762,763,764,765,766,767,768,769,770,771,772,773,774,775,776,777,778,779,780,781,782,783,784,785,786,787,788,789,790,791,792,793,794,795,796,797,798,799,800],[801,802,803,804,805,806,807,808,809,810,811,812,813,814,815,816,817,818,819,820,821,822,823,824,825,826,827,828,829,830,831,832,833,834,835,836,837,838,839,840],[841,842,843,844,845,846,847,848,849,850,851,852,853,854,855,856,857,858,859,860,
861,862,863,864,865,866,867,868,869,870,871,872,873,874,875,876,877,878,879,880],[881,882,883,884,885,886,887,888,889,890,891,892,893,894,895,896,897,898,899,900,901,902,903,904,905,906,907,908,909,910,911,912,913,914,915,916,917,918,919,920],[921,922,923,924,925,926,927,928,929,930,931,932,933,934,935,936,937,938,939,940,941,942,943,944,945,946,947,948,949,950,951,952,953,954,955,956,957,958,959,960],[961,962,963,964,965,966,967,968,969,970,971,972,973,974,975,976,977,978,979,980,981,982,983,984,
985,986,987,988,989,990,991,992,993,994,995,996,997,998,999,1E3],[1001,1002,1003,1004,1005,1006,1007,1008,1009,1010,1011,1012,1013,1014,1015,1016,1017,1018,1019,1020,1021,1022,1023,1024,1025,1026,1027,1028,1029,1030,1031,1032,1033,1034,1035,1036,1037,1038,1039,1040],[1041,1042,1043,1044,1045,1046,1047,1048,1049,1050,1051,1052,1053,1054,1055,1056,1057,1058,1059,1060,1061,1062,1063,1064,1065,1066,1067,1068,1069,1070,1071,1072,1073,1074,1075,1076,1077,1078,1079,1080],[1081,1082,1083,1084,1085,1086,1087,
1088,1089,1090,1091,1092,1093,1094,1095,1096,1097,1098,1099,1100,1101,1102,1103,1104,1105,1106,1107,1108,1109,1110,1111,1112,1113,1114,1115,1116,1117,1118,1119,1120],[1121,1122,1123,1124,1125,1126,1127,1128,1129,1130,1131,1132,1133,1134,1135,1136,1137,1138,1139,1140,1141,1142,1143,1144,1145,1146,1147,1148,1149,1150,1151,1152,1153,1154,1155,1156,1157,1158,1159,1160],[1161,1162,1163,1164,1165,1166,1167,1168,1169,1170,1171,1172,1173,1174,1175,1176,1177,1178,1179,1180,1181,1182,1183,1184,1185,1186,1187,
1188,1189,1190,1191,1192,1193,1194,1195,1196,1197,1198,1199,1200]]
}]
};
LevelTestDesktopResources=[new ig.Image("media/graphics/backgrounds/desktop/background.jpg")]
});
ig.baked=!0;

ig.module("game.entities.pickuplevel").requires("impact.entity").defines(function(){
EntityPickuplevel=ig.Entity.extend({
bgImage:new ig.Image("media/graphics/game/select-background.png"),zIndex:0,init:function(b,c,d){
this.parent(b,c,d);
null!=ig.game.board&&(ig.game.board=null)
},draw:function(){
this.parent();
this.bgImage.draw(this.pos.x,this.pos.y)
}
})
});
ig.baked=!0;

ig.module("game.entities.arrow").requires("impact.entity").defines(function(){
EntityArrow=ig.Entity.extend({
img:new ig.Image("media/graphics/game/arrow.png"),zIndex:0,timeClip:new ig.Timer,clip:!1,zIndex:20,init:function(b,c,d){
this.parent(b,c,d);
this.timeClip.set(0.3)
},update:function(){
this.parent();
0<this.timeClip.delta()&&(this.clip=!this.clip,this.timeClip.set(0.3));
1==ig.game.openLevel?this.pos={
x:330,y:244
}:2==ig.game.openLevel?this.pos={
x:150,y:162
}:3==ig.game.openLevel?this.pos={
x:486,y:98
}:
4==ig.game.openLevel?this.pos={
x:356,y:106
}:5==ig.game.openLevel&&(this.pos={
x:271,y:20
})
},draw:function(){
this.parent();
this.clip&&this.img.draw(this.pos.x,this.pos.y)
}
});
EntityArrowM=ig.Entity.extend({
img:new ig.Image("media/graphics/game/arrow.png"),zIndex:0,timeClip:new ig.Timer,clip:!1,zIndex:20,init:function(b,c,d){
this.parent(b,c,d);
this.timeClip.set(0.3)
},update:function(){
this.parent();
0<this.timeClip.delta()&&(this.clip=!this.clip,this.timeClip.set(0.3))
},draw:function(){
this.parent();
this.clip&&
this.img.draw(this.pos.x,this.pos.y)
}
})
});
ig.baked=!0;

ig.module("game.entities.dialog-box").requires("impact.entity","game.entities.arrow").defines(function(){
EntityDialogBox=ig.Entity.extend({
zIndex:310,showText:!1,size:{
x:640,y:480
},type:ig.Entity.TYPE.B,textingGame:"",textTitle:"",doneTalking:!1,tutorial:!1,img:new ig.Image("media/graphics/game/halfbody.png"),btnrst:new ig.Image("media/graphics/game/button-reset.png"),tutorialBoard:new ig.Image("media/graphics/game/tutorialboard.png"),showingBoss:1,drawBtnReshuffle:!1,giveHintAndReshufle:!1,init:function(b,
c,d){
this.parent(b,c,d)
},ready:function(){
this.parent()
},update:function(){
this.parent()
},dialogShow:function(b){
this.numDialog=b;
this.nextStepDialog(b);
this.tween({
pos:{
x:0,y:this.pos.y
}
},0.5,{
easing:ig.Tween.Easing.Linear.EaseNone,onComplete:function(){
this.showText=!0
}.bind(this)
}).start()
},click:function(){

},released:function(){

},clicked:function(){
this.showText&&this.checkDialogStep()
},checkDialogStep:function(){
this.giveHintAndReshufle?(console.log("next hint"),this.nextStepDialog(112),this.giveHintAndReshufle=
!1,this.drawBtnReshuffle=!0):(this.closeDialogShow(),this.drawBtnReshuffle&&(this.drawBtnReshuffle=!1),this.tutorial&&ig.game.board.closeTutorial(),this.arrow&&this.arrow.kill())
},nextStepDialog:function(b){
0==b?this.textingGame=_STRINGS.MapDialog.WelcomeBigMap1:1==b?(this.textingGame=_STRINGS.MapDialog.DefeatM1,this.showingBoss=1):2==b?(this.textingGame=_STRINGS.MapDialog.DefeatM2,this.showingBoss=2):3==b?(this.textingGame=_STRINGS.MapDialog.DefeatM3,this.showingBoss=3):4==b?(this.textingGame=_STRINGS.MapDialog.DefeatM4,
this.showingBoss=4):11==b?(this.textingGame=_STRINGS.GameDialog.Tutor111,this.textTitle=_STRINGS.GameDialog.Title11,this.showingBoss=1,this.giveHintAndReshufle=!0):12==b?(this.textTitle=_STRINGS.GameDialog.Title12,this.textingGame=_STRINGS.GameDialog.Tutor121,this.showingBoss=1):21==b?(this.textTitle=_STRINGS.GameDialog.Title21,this.textingGame=_STRINGS.GameDialog.Tutor211,this.showingBoss=2):22==b?(this.textTitle=_STRINGS.GameDialog.Title22,this.textingGame=_STRINGS.GameDialog.Tutor221,this.showingBoss=
2):31==b?(this.textTitle=_STRINGS.GameDialog.Title31,this.textingGame=_STRINGS.GameDialog.Tutor311,this.showingBoss=3):32==b?(this.textTitle=_STRINGS.GameDialog.Title32,this.textingGame=_STRINGS.GameDialog.Tutor321,this.showingBoss=3):41==b?(this.textTitle=_STRINGS.GameDialog.Title41,this.textingGame=_STRINGS.GameDialog.Tutor411,this.showingBoss=4):42==b?(this.textTitle=_STRINGS.GameDialog.Title42,this.textingGame=_STRINGS.GameDialog.Tutor421,this.showingBoss=4):51==b?(this.textTitle=_STRINGS.GameDialog.Title51,
this.textingGame=_STRINGS.GameDialog.Tutor511,this.showingBoss=5):52==b?(this.textTitle=_STRINGS.GameDialog.Title52,this.textingGame=_STRINGS.GameDialog.Tutor521,this.showingBoss=5):112==b&&(this.textingGame=_STRINGS.GameDialog.Tutor112,this.arrow=ig.game.spawnEntity(EntityArrowM,104,140))
},openDialogBox:function(b){
this.showText=!0;
1==b?(this.pos.x=0,this.textingGame=_STRINGS.MapDialog.StartOne):2==b?(this.pos.x=0,this.textingGame=_STRINGS.MapDialog.StartTwo):3==b?(this.pos.x=0,this.textingGame=
_STRINGS.MapDialog.StartThree):4==b&&(this.pos.x=0,this.textingGame=_STRINGS.MapDialog.StartFour)
},closeDialogShow:function(){
this.pos.x=-640;
this.doneTalking=!0
},draw:function(){
var b=ig.system.context;
1==this.showingBoss?this.img.draw(this.pos.x,this.pos.y+340-150,0,171,231,170):2==this.showingBoss?this.img.draw(this.pos.x,this.pos.y+340-169,382,0,118,169):3==this.showingBoss?this.img.draw(this.pos.x,this.pos.y+340-170,240,0,141,170):4==this.showingBoss?this.img.draw(this.pos.x,this.pos.y+340-170,
232,171,149,170):5==this.showingBoss&&this.img.draw(this.pos.x,this.pos.y+340-170,0,0,239,170);
this.drawBtnReshuffle&&this.btnrst.draw(94,164);
this.tutorialBoard.draw(this.pos.x,this.pos.y+340);
this.showText&&(this.tutorial?(b.fillStyle="#ff0000",b.font="26px norse",b.textAlign="left",b.fillText(this.textTitle,this.pos.x+34,this.pos.y+385),b.fillStyle="#ebb943",this.textWraper(b,this.textingGame,this.pos.x+34,this.pos.y+415)):(b.fillStyle="#ebb943",b.textAlign="left",this.textWraper(b,this.textingGame,
this.pos.x+34,this.pos.y+385)));
this.parent()
},textWraper:function(b,c,d,e){
c=c.split(" ");
var f="";
b.font="20px norse";
b.textAlign="left";
for(var j=0;
j<c.length;
j++){
var p=f+c[j]+" ";
580<b.measureText(p).width&&0<j?(b.fillText(f,d,e),f=c[j]+" ",e+=23):f=p
}b.fillText(f,d,e)
}
})
});
ig.baked=!0;

ig.module("game.entities.control-map").requires("impact.entity","game.entities.dialog-box").defines(function(){
EntityControlMap=ig.Entity.extend({
dialogBox:null,init:function(b,c,d){
this.parent(b,c,d);
ig.global.wm||(this.dialogBox=ig.game.spawnEntity(EntityDialogBox,-640,0),ig.game.welcomeMap?0!=ig.game.bossDefeat?(5==ig.game.bossDefeat&&(ig.game.bossDefeat=4),this.dialogBox.dialogShow(ig.game.bossDefeat)):this.dialogBox.doneTalking=!0:(this.dialogBox.dialogShow(0),ig.game.welcomeMap=!0))
},update:function(){
this.parent()
}
})
});

ig.baked=!0;

ig.module("game.entities.temple-pickup").requires("impact.entity").defines(function(){
EntityTemplePickup=ig.Entity.extend({
img:new ig.Image("media/graphics/game/temple-level.png"),head:new ig.Image("media/graphics/game/sprites-head.png"),lock:new ig.Image("media/graphics/game/lock_small.png"),zIndex:0,level:0,size:{
x:82,y:80
},type:ig.Entity.TYPE.B,controlMap:null,choose:!1,init:function(b,c,d){
this.parent(b,c,d);
this.level=d.level
},ready:function(){
this.parent();
this.dialogBox=ig.game.getEntitiesByType(EntityDialogBox)[0]
},update:function(){
this.parent()
},
draw:function(){
this.parent();
ig.global.wm?this.img.draw(this.pos.x,this.pos.y+20):(this.img.draw(this.pos.x,this.pos.y+20),1==this.level?(this.head.draw(this.pos.x,this.pos.y-35,0,79,87,72),this.level>ig.game.openLevel&&this.lock.draw(this.pos.x,this.pos.y)):2==this.level?(this.head.draw(this.pos.x+10,this.pos.y-30,89,79,58,67),this.level>ig.game.openLevel&&this.lock.draw(this.pos.x+15,this.pos.y)):3==this.level?(this.head.draw(this.pos.x+10,this.pos.y-40,74,153,70,77),this.level>ig.game.openLevel&&
this.lock.draw(this.pos.x+20,this.pos.y)):4==this.level?(this.head.draw(this.pos.x-15,this.pos.y-40,0,0,113,77),this.level>ig.game.openLevel&&this.lock.draw(this.pos.x+18,this.pos.y)):5==this.level&&(this.head.draw(this.pos.x+10,this.pos.y-40,0,153,72,80),this.level>ig.game.openLevel&&this.lock.draw(this.pos.x+20,this.pos.y)))
},clicked:function(){
this.dialogBox.doneTalking&&!(this.level>ig.game.openLevel)&&(ig.game.levelSelect=this.level,ig.game.director.jumpTo(LevelIngame),ig.soundHandler.playSound(ig.soundHandler.SOUNDID.click))
},
clicking:function(){

},released:function(){

}
})
});
ig.baked=!0;

ig.module("game.levels.map").requires("impact.image","game.entities.pickuplevel","game.entities.control-map","game.entities.temple-pickup","game.entities.pointer","game.entities.arrow").defines(function(){
LevelMap={
entities:[{
type:"EntityPickuplevel",x:0,y:0,settings:{
zIndex:0
}
},{
type:"EntityControlMap",x:0,y:0
},{
type:"EntityTemplePickup",x:236,y:60,settings:{
zIndex:2,level:5
}
},{
type:"EntityTemplePickup",x:326,y:136,settings:{
zIndex:2,level:4
}
},{
type:"EntityTemplePickup",x:452,y:148,settings:{
zIndex:2,
level:3
}
},{
type:"EntityTemplePickup",x:124,y:192,settings:{
zIndex:2,level:2
}
},{
type:"EntityTemplePickup",x:296,y:284,settings:{
zIndex:2,level:1
}
},{
type:"EntityPointer",x:684,y:184
},{
type:"EntityArrow",x:684,y:184
}],layer:[]
}
});
ig.baked=!0;

ig.module("game.entities.background").requires("impact.entity").defines(function(){
EntityBackground=ig.Entity.extend({
bgImage:new ig.Image("media/graphics/game/montezuma_background.png"),init:function(b,c,d){
this.parent(b,c,d);
this.zIndex=0
},draw:function(){
this.parent();
this.bgImage.draw(this.pos.x,this.pos.y)
}
})
});
ig.baked=!0;

ig.module("game.entities.fireball").requires("impact.entity").defines(function(){
EntityFire=ig.Entity.extend({
zIndex:250,availableTime:1.5,particle:[],particleSpawnTime:0.01,speed:300,curve:{
x:0,y:0
},times:0,damage:0.5,grid:{
x:-1,y:-1
},init:function(b,c,d){
this.parent(b,c,d);
ig.game.sortEntitiesDeferred();
this.anchor={
x:this.size.x/2,y:this.size.y/2
};
this.pos={
x:b,y:c
};
void 0!=this.target.grid&&(this.grid.x=this.target.grid.x,this.grid.y=this.target.grid.y);
this.tweenToTarget()
},update:function(){
this.parent();

var b=this.pos.y;
this.particle.push({
trailX:this.pos.x+5*Math.random()+this.curve.x,trailY:b+5*Math.random()+this.curve.y,alpha:1,colorGradient:255
})
},tweenToTarget:function(){
var b=1*Math.random(),c=this.pos.x+this.size.x*this.anchor.y-this.target.pos.x,d=this.pos.y+this.size.y*this.anchor.x-this.target.pos.y;
this.distance=Math.sqrt(c*c+d*d);
this.tween({
pos:{
x:this.target.pos.x,y:this.target.pos.y-5
}
},this.distance/this.speed,{
delay:b,onComplete:function(){
-1!=this.grid.x&&-1!=this.grid.y?ig.game.board.arrgem[this.grid.x][this.grid.y].giveEffect(1):
(ig.game.board.findBar.minusHealth(6),ig.game.board.findBoss.bossShaking());
ig.game.removeEntity(this)
}.bind(this)
}).start();
this.tweenPosX=200*Math.random();
this.tweenPosY=0;
this.trajectory=this.tween({
curve:{
x:this.tweenPosX,y:this.tweenPosY
}
},this.distance/this.speed/2,{
delay:b,easing:ig.Tween.Easing.Quadratic.EaseInOut,onComplete:function(){
this.trajectory=this.tween({
curve:{
x:0,y:0
}
},this.distance/this.speed/2,{
easing:ig.Tween.Easing.Quadratic.EaseInOut,onComplete:function(){

}.bind(this)
});
this.trajectory.start()
}.bind(this)
});

this.trajectory.start()
},draw:function(){
this.parent();
this.drawFlame(ig.system.context)
},drawFlame:function(b){
if(0<this.particle.length)for(var c=1;
c<this.particle.length;
c++)if(0.1<this.particle[c].alpha){
this.particle[c].alpha-=0.03;
this.particle[c].colorGradient=0<this.particle[c].colorGradient?this.particle[c].colorGradient-5:0;
b.save();
b.globalAlpha=this.particle[c].alpha;
var d="rgba(255,"+this.particle[c].colorGradient+",0,0)",e="rgba(255,"+this.particle[c].colorGradient+",0,0.6)",f=b.createRadialGradient(this.particle[c].trailX+
20,this.particle[c].trailY+20,20,this.particle[c].trailX+20,this.particle[c].trailY+20,0);
f.addColorStop(0,d);
f.addColorStop(1,e);
b.fillStyle=f;
b.fillRect(this.particle[c].trailX,this.particle[c].trailY,40,40);
b.restore();
b.save();
b.globalAlpha=this.particle[c].alpha;
b.beginPath();
b.arc(this.particle[c].trailX+20,this.particle[c].trailY+20,20/3,0,2*Math.PI,!1);
b.fillStyle="rgba(255,"+this.particle[c].colorGradient+",0,"+this.particle[c].alpha+")";
b.fill();
b.restore();
b.save();
b.globalAlpha=this.particle[c].alpha;

b.beginPath();
b.arc(this.pos.x+this.curve.x+20+2,this.pos.y+this.curve.y+20+2,8,0,2*Math.PI,!1);
b.fillStyle="rgba(255,255,255,0.7)";
b.fill();
b.restore()
}
}
})
});
ig.baked=!0;

ig.module("game.entities.snowball").requires("impact.entity").defines(function(){
EntitySnowball=ig.Entity.extend({
zIndex:250,speed:550,particle:[],coloring:"rgba(255,255,255,.5)",particleColor:"rgba(255,255,255,",grid:{
x:-1,y:-1
},init:function(b,c,d){
this.parent(b,c,d);
b=41*this.target.grid.x+226;
c=41*this.target.grid.y+80;
d=this.pos.x-b;
var e=this.pos.y-c;
d=Math.sqrt(d*d+e*e)/this.speed;
this.grid=this.target.grid;
this.tween({
pos:{
x:b,y:c
}
},d,{
onComplete:function(){
this.recheckComplete()
}.bind(this)
}).start()
},
recheckComplete:function(){
var b=ig.game.board.arrgem[this.grid.x][this.grid.y];
this.pos.x==b.pos.x&&this.pos.y==b.pos.y?(-1!=this.grid.x&&-1!=this.grid.y&&this.completeCursed(),ig.game.removeEntity(this)):this.tween({
pos:{
x:b.pos.x,y:b.pos.y
}
},0.3,{
onComplete:function(){
this.recheckComplete()
}.bind(this)
}).start()
},completeCursed:function(){
var b=ig.game.board.arrgem[this.grid.x][this.grid.y];
0==b.effectGem&&20>b.num&&b.giveEffect(2)
},update:function(){
this.parent();
var b=this.pos.y;
this.particle.push({
trailX:this.pos.x+
5*Math.random(),trailY:b+5*Math.random(),alpha:1
})
},draw:function(){
this.parent();
var b=ig.system.context;
if(0<this.particle.length)for(var c=1;
c<this.particle.length;
c++)0.1<this.particle[c].alpha&&(this.particle[c].alpha-=0.03),b.save(),b.globalAlpha=this.particle[c].alpha,b.beginPath(),b.arc(this.particle[c].trailX+10,this.particle[c].trailY+10,5,0,2*Math.PI),b.fillStyle=this.particleColor+this.particle[c].alpha+")",b.fill(),b.restore(),b.save(),b.globalAlpha=this.particle[c].alpha,b.beginPath(),
b.arc(this.pos.x+10,this.pos.y+10,10,0,2*Math.PI),b.fillStyle=this.coloring,b.fill(),b.restore()
}
});
EntityCursedball=EntitySnowball.extend({
zIndex:250,speed:550,particle:[],coloring:"rgba(30,30,30,.5)",particleColor:"rgba(10,10,10,",init:function(b,c,d){
this.parent(b,c,d)
},update:function(){
this.parent()
},draw:function(){
this.parent()
},completeCursed:function(){
var b=ig.game.board.arrgem[this.grid.x][this.grid.y];
0==b.effectGem&&20>b.num&&b.giveEffect(6)
}
});
EntityHealball=EntitySnowball.extend({
zIndex:250,
speed:550,particle:[],coloring:"rgba(255,91,182,.5)",particleColor:"rgba(255,138,236,",init:function(b,c,d){
this.parent(b,c,d)
},update:function(){
this.parent()
},draw:function(){
this.parent()
},completeCursed:function(){
var b=ig.game.board.arrgem[this.grid.x][this.grid.y];
0==b.effectGem&&20>b.num&&b.giveEffect(5)
}
});
EntityPoisonball=EntitySnowball.extend({
zIndex:250,speed:550,particle:[],coloring:"rgba(45,180,45,.5)",particleColor:"rgba(62,130,62,",init:function(b,c,d){
this.parent(b,c,d)
},update:function(){
this.parent()
},
draw:function(){
this.parent()
},completeCursed:function(){
var b=ig.game.board.arrgem[this.grid.x][this.grid.y];
0==b.effectGem&&20>b.num&&b.giveEffect(3)
}
});
EntityImuneball=EntitySnowball.extend({
zIndex:250,speed:550,particle:[],coloring:"rgba(180,180,180,.5)",particleColor:"rgba(120,120,120,",init:function(b,c,d){
this.parent(b,c,d)
},update:function(){
this.parent()
},draw:function(){
this.parent()
},completeCursed:function(){
var b=ig.game.board.arrgem[this.grid.x][this.grid.y];
0==b.effectGem&&20>b.num&&
b.giveEffect(7)
}
});
EntityTesingball=ig.Entity.extend({
speed:550,coloring:"rgba(255,25,125,.5)",init:function(b,c,d){
this.parent(b,c,d)
},update:function(){
this.parent()
},moveTween:function(){
this.tween({
pos:{
x:300,y:120
}
},2,{
onComplete:function(){
console.log("complete")
}.bind(this)
}).start();
var b=this.tween({
pos:{
x:150,y:30
}
},1,{
easing:ig.Tween.Easing.Elastic.EaseOut
}),c=this.tween({
pos:{
x:300,y:120
}
},1,{
easing:ig.Tween.Easing.Elastic.EaseIn
});
b.chain(c);
b.start()
},draw:function(){
this.parent();
var b=
ig.system.context;
b.beginPath();
b.arc(this.pos.x+10,this.pos.y+10,10,0,2*Math.PI);
b.fillStyle=this.coloring;
b.fill();
b.restore()
}
})
});
ig.baked=!0;

ig.module("game.entities.boss").requires("impact.entity","game.entities.fireball","game.entities.snowball").defines(function(){
EntityBoss=ig.Entity.extend({
levelnumber:0,zIndex:100,animSheet:new ig.AnimationSheet("media/graphics/game/heads.png",200,145),isTweening:!1,init:function(b,c,d){
this.parent(b,c,d);
this.levelnumber=ig.game.levelSelect;
this.stanpos=this.pos;
this.addAnim("m1idle",0.1,[6]);
this.addAnim("m1hits",0.01,[7,8]);
this.addAnim("m2idle",0.1,[12]);
this.addAnim("m2hits",0.01,[13,14]);
this.addAnim("m3idle",
0.1,[0]);
this.addAnim("m3hits",0.01,[1,2]);
this.addAnim("m4idle",0.1,[3]);
this.addAnim("m4hits",0.01,[4,5]);
this.addAnim("m5idle",0.1,[9]);
this.addAnim("m5hits",0.01,[10,11]);
this.currentAnim=1==this.levelnumber?this.anims.m1idle:2==this.levelnumber?this.anims.m2idle:3==this.levelnumber?this.anims.m3idle:4==this.levelnumber?this.anims.m4idle:this.anims.m5idle;
this.offset={
x:85,y:0
}
},shootingPower:function(b){
var c=this.levelnumber-1;
3==this.levelnumber?(c=Math.floor(3*Math.random()),0==c?ig.game.spawnEntity(EntityFire,
this.pos.x,this.pos.y,{
target:b
}):1==c&&ig.game.spawnEntity(EntitySnowball,this.pos.x,this.pos.y,{
target:b
})):4==this.levelnumber?1==ig.game.minilevel[c]?(c=Math.floor(3*Math.random()),0==c?ig.game.spawnEntity(EntityFire,this.pos.x,this.pos.y,{
target:b
}):1==c?ig.game.spawnEntity(EntitySnowball,this.pos.x,this.pos.y,{
target:b
}):ig.game.spawnEntity(EntityPoisonball,this.pos.x,this.pos.y,{
target:b
})):(c=Math.floor(6*Math.random()),0==c?ig.game.spawnEntity(EntityFire,this.pos.x,this.pos.y,{
target:b
}):
1==c?ig.game.spawnEntity(EntitySnowball,this.pos.x,this.pos.y,{
target:b
}):2==c?ig.game.spawnEntity(EntityPoisonball,this.pos.x,this.pos.y,{
target:b
}):ig.game.spawnEntity(EntityHealball,this.pos.x,this.pos.y,{
target:b
})):5==this.levelnumber&&(1==ig.game.minilevel[c]?(c=Math.floor(6*Math.random()),0==c?ig.game.spawnEntity(EntityFire,this.pos.x,this.pos.y,{
target:b
}):1==c?ig.game.spawnEntity(EntitySnowball,this.pos.x,this.pos.y,{
target:b
}):2==c?ig.game.spawnEntity(EntityCursedball,this.pos.x,this.pos.y,
{
target:b
}):3==c?ig.game.spawnEntity(EntityPoisonball,this.pos.x,this.pos.y,{
target:b
}):ig.game.spawnEntity(EntityHealball,this.pos.x,this.pos.y,{
target:b
})):(c=Math.floor(7*Math.random()),0==c?ig.game.spawnEntity(EntityFire,this.pos.x,this.pos.y,{
target:b
}):1==c?ig.game.spawnEntity(EntitySnowball,this.pos.x,this.pos.y,{
target:b
}):2==c?ig.game.spawnEntity(EntityCursedball,this.pos.x,this.pos.y,{
target:b
}):3==c?ig.game.spawnEntity(EntityPoisonball,this.pos.x,this.pos.y,{
target:b
}):ig.game.spawnEntity(EntityImuneball,
this.pos.x,this.pos.y,{
target:b
})))
},bossShaking:function(){
if(!this.isTweening){
this.currentAnim=1==this.levelnumber?this.anims.m1hits:2==this.levelnumber?this.anims.m2hits:3==this.levelnumber?this.anims.m3hits:4==this.levelnumber?this.anims.m4hits:this.anims.m5hits;
this.isTweening=!0;
var b=this.tween({
pos:{
x:this.pos.x-6,y:this.pos.y
}
},0.03),c=this.tween({
pos:{
x:this.stanpos.x,y:this.stanpos.y
}
},0.03,{
onComplete:function(){
this.isTweening=!1;
this.currentAnim=1==this.levelnumber?this.anims.m1idle:
2==this.levelnumber?this.anims.m2idle:3==this.levelnumber?this.anims.m3idle:4==this.levelnumber?this.anims.m4idle:this.anims.m5idle
}.bind(this)
});
b.chain(c);
b.start();
ig.soundHandler.playSound(ig.soundHandler.SOUNDID.mono)
}
},draw:function(){
this.parent()
}
})
});
ig.baked=!0;

ig.module("game.entities.particle-lightning").requires("impact.entity").defines(function(){
EntityParticleLightning=ig.Entity.extend({
callLightning:!1,target:{
x:80,y:350
},segments:3,zIndex:201,collides:ig.Entity.COLLIDES.NEVER,timer:new ig.Timer,init:function(b,c,d){
this.parent(b,c,d);
b=this.target.x-b;
c=this.target.y-c;
this.distance=Math.sqrt(b*b+c*c);
this.widthLine=this.distance/this.segments;
this.timer.set(0.5);
this.target.x+=Math.floor(8*Math.random());
this.target.y+=Math.floor(20*Math.random())
},
update:function(){
this.parent();
0<this.timer.delta()&&this.kill()
},draw:function(){
this.parent();
for(var b=ig.system.context,c=this.pos.x,d=this.pos.y,e=0;
e<=this.segments;
e++){
var f=this.widthLine*e/this.distance,j=f*this.target.x+(1-f)*this.pos.x,f=f*this.target.y+(1-f)*this.pos.y;
0!==e&&e!==this.segments&&(j+=Math.random()*this.widthLine-this.widthLine/2,f+=Math.random()*this.widthLine-this.widthLine/2);
b.strokeStyle="#557788";
b.lineWidth=5;
b.beginPath();
b.moveTo(c,d);
b.lineTo(j,f);
b.closePath();

b.stroke();
b.strokeStyle="#cfefff";
b.lineWidth=2;
b.beginPath();
b.moveTo(c,d);
b.lineTo(j,f);
b.closePath();
b.stroke();
c=j;
d=f
}
}
});
EntitySmallLightning=ig.Entity.extend({
collides:ig.Entity.COLLIDES.NEVER,segments:5,zIndex:201,lifeTime:new ig.Timer,target:{
x:0,y:0
},init:function(b,c,d){
this.parent(b,c,d);
b=this.target.x-b;
c=this.target.y-c;
this.distance=Math.sqrt(b*b+c*c);
this.widthLine=this.distance/this.segments;
this.lifeTime.set(0.5);
ig.game.sortEntitiesDeferred()
},update:function(){
this.parent();

0<this.lifeTime.delta()&&this.kill()
},draw:function(){
this.parent();
for(var b=ig.system.context,c=this.pos.x,d=this.pos.y,e=0;
e<=this.segments;
e++){
var f=this.widthLine*e/this.distance,j=f*this.target.x+(1-f)*this.pos.x,f=f*this.target.y+(1-f)*this.pos.y;
0!==e&&e!==this.segments&&(j+=Math.random()*this.widthLine-this.widthLine/2,f+=Math.random()*this.widthLine-this.widthLine/2);
b.strokeStyle="#557788";
b.lineWidth=5;
b.beginPath();
b.moveTo(c,d);
b.lineTo(j,f);
b.closePath();
b.stroke();
b.strokeStyle="#cfefff";

b.lineWidth=2;
b.beginPath();
b.moveTo(c,d);
b.lineTo(j,f);
b.closePath();
b.stroke();
c=j;
d=f
}
}
})
});
ig.baked=!0;

ig.module("impact.entity-pool").requires("impact.game").defines(function(){
ig.EntityPool={
pools:{

},mixin:{
staticInstantiate:function(b,c,d){
return ig.EntityPool.getFromPool(this.classId,b,c,d)
},erase:function(){
ig.EntityPool.putInPool(this)
}
},enableFor:function(b){
b.inject(this.mixin)
},getFromPool:function(b,c,d,e){
b=this.pools[b];
if(!b||!b.length)return null;
b=b.pop();
b.reset(c,d,e);
return b
},putInPool:function(b){
this.pools[b.classId]?this.pools[b.classId].push(b):this.pools[b.classId]=[b]
},drainPool:function(b){
delete this.pools[b]
},
drainAllPools:function(){
this.pools={

}
}
};
ig.Game.inject({
loadLevel:function(b){
ig.EntityPool.drainAllPools();
this.parent(b)
}
})
});
ig.baked=!0;

ig.module("game.entities.particle-gems").requires("impact.entity","impact.entity-pool").defines(function(){
EntityParticleGems=ig.Entity.extend({
size:{
x:17,y:17
},type:ig.Entity.TYPE.NONE,checkAgainst:ig.Entity.TYPE.NONE,collides:ig.Entity.COLLIDES.NEVER,imageParticle:new ig.Image("media/graphics/game/sprites-gems.png"),animSheet:new ig.AnimationSheet("media/graphics/game/sprites-gems.png",17,17),zIndex:202,ang:0,rot:0,speed:0,maxVel:{
x:300,y:1E3
},init:function(b,c,d){
this.parent(b,c,d);
this.partRotate(this.rot);

this.vel.x=Math.cos(this.ang*Math.PI/180)*this.speed;
this.vel.y=Math.sin(this.ang*Math.PI/180)*this.speed;
this.accel.y=200;
this.addingParticleAnim();
this.curA(this.stringAnim)
},reset:function(b,c,d){
this.parent(b,c,d);
this.partRotate(this.rot);
this.vel.x=Math.cos(this.ang*Math.PI/180)*this.speed;
this.vel.y=Math.sin(this.ang*Math.PI/180)*this.speed;
this.curA(this.stringAnim)
},partRotate:function(b){
1==b?this.ang=Math.floor(62*Math.random())+100:2==b&&(this.ang=Math.floor(62*Math.random())+20)
},addingParticleAnim:function(){
this.addAnim("aaa",
1,[0]);
this.addAnim("aab",1,[1]);
this.addAnim("aac",1,[10]);
this.addAnim("aad",1,[11]);
this.addAnim("baa",1,[2]);
this.addAnim("bab",1,[3]);
this.addAnim("bac",1,[12]);
this.addAnim("bad",1,[13]);
this.addAnim("caa",1,[4]);
this.addAnim("cab",1,[5]);
this.addAnim("cac",1,[14]);
this.addAnim("cad",1,[15]);
this.addAnim("aba",1,[6]);
this.addAnim("abb",1,[7]);
this.addAnim("abc",1,[16]);
this.addAnim("abd",1,[17]);
this.addAnim("bba",1,[8]);
this.addAnim("bbb",1,[9]);
this.addAnim("bbc",1,[18]);
this.addAnim("bbd",
1,[19]);
this.addAnim("cba",1,[20]);
this.addAnim("cbb",1,[21]);
this.addAnim("cbc",1,[30]);
this.addAnim("cbd",1,[31]);
this.addAnim("aca",1,[22]);
this.addAnim("acb",1,[23]);
this.addAnim("acc",1,[32]);
this.addAnim("acd",1,[33]);
this.addAnim("bca",1,[24]);
this.addAnim("bcb",1,[25]);
this.addAnim("bcc",1,[34]);
this.addAnim("bcd",1,[35]);
this.addAnim("cca",1,[26]);
this.addAnim("ccb",1,[27]);
this.addAnim("ccc",1,[36]);
this.addAnim("ccd",1,[37]);
this.addAnim("ada",1,[28]);
this.addAnim("adb",1,[29]);
this.addAnim("adc",
1,[38]);
this.addAnim("add",1,[39]);
this.addAnim("bda",1,[40]);
this.addAnim("bdb",1,[41]);
this.addAnim("bdc",1,[50]);
this.addAnim("bdd",1,[51]);
this.addAnim("cda",1,[42]);
this.addAnim("cdb",1,[43]);
this.addAnim("cdc",1,[52]);
this.addAnim("cdd",1,[53]);
this.addAnim("aea",1,[44]);
this.addAnim("aeb",1,[45]);
this.addAnim("aec",1,[54]);
this.addAnim("aed",1,[55]);
this.addAnim("bea",1,[46]);
this.addAnim("beb",1,[47]);
this.addAnim("bec",1,[56]);
this.addAnim("bed",1,[57]);
this.addAnim("cea",1,[48]);
this.addAnim("ceb",
1,[49]);
this.addAnim("cec",1,[58]);
this.addAnim("ced",1,[59]);
this.addAnim("afa",1,[60]);
this.addAnim("afb",1,[61]);
this.addAnim("afc",1,[70]);
this.addAnim("afd",1,[71]);
this.addAnim("bfa",1,[62]);
this.addAnim("bfb",1,[63]);
this.addAnim("bfc",1,[72]);
this.addAnim("bfd",1,[73]);
this.addAnim("cfa",1,[64]);
this.addAnim("cfb",1,[65]);
this.addAnim("cfc",1,[74]);
this.addAnim("cfd",1,[75]);
this.addAnim("ea",1,[68]);
this.addAnim("eb",1,[69]);
this.addAnim("ec",1,[78]);
this.addAnim("ed",1,[79]);
this.currentAnim=
this.anims.aaa
},curA:function(b){
"aaa"==b?this.currentAnim=this.anims.aaa:"aab"==b?this.currentAnim=this.anims.aab:"aac"==b?this.currentAnim=this.anims.aac:"aad"==b?this.currentAnim=this.anims.aad:"aba"==b?this.currentAnim=this.anims.aba:"abb"==b?this.currentAnim=this.anims.abb:"abc"==b?this.currentAnim=this.anims.abc:"abd"==b?this.currentAnim=this.anims.abd:"aca"==b?this.currentAnim=this.anims.aca:"acb"==b?this.currentAnim=this.anims.acb:"acc"==b?this.currentAnim=this.anims.acc:"acd"==b?this.currentAnim=
this.anims.acd:"ada"==b?this.currentAnim=this.anims.ada:"adb"==b?this.currentAnim=this.anims.adb:"adc"==b?this.currentAnim=this.anims.adc:"add"==b?this.currentAnim=this.anims.add:"aea"==b?this.currentAnim=this.anims.aea:"aeb"==b?this.currentAnim=this.anims.aeb:"aec"==b?this.currentAnim=this.anims.aec:"aed"==b?this.currentAnim=this.anims.aed:"afa"==b?this.currentAnim=this.anims.afa:"afb"==b?this.currentAnim=this.anims.afb:"afc"==b?this.currentAnim=this.anims.afc:"afd"==b?this.currentAnim=this.anims.afd:
"baa"==b?this.currentAnim=this.anims.baa:"bab"==b?this.currentAnim=this.anims.bab:"bac"==b?this.currentAnim=this.anims.bac:"bad"==b?this.currentAnim=this.anims.bad:"bba"==b?this.currentAnim=this.anims.bba:"bbb"==b?this.currentAnim=this.anims.bbb:"bbc"==b?this.currentAnim=this.anims.bbc:"bbd"==b?this.currentAnim=this.anims.bbd:"bca"==b?this.currentAnim=this.anims.bca:"bcb"==b?this.currentAnim=this.anims.bcb:"bcc"==b?this.currentAnim=this.anims.bcc:"bcd"==b?this.currentAnim=this.anims.bcd:"bda"==b?
this.currentAnim=this.anims.bda:"bdb"==b?this.currentAnim=this.anims.bdb:"bdc"==b?this.currentAnim=this.anims.bdc:"bdd"==b?this.currentAnim=this.anims.bdd:"bea"==b?this.currentAnim=this.anims.bea:"beb"==b?this.currentAnim=this.anims.beb:"bec"==b?this.currentAnim=this.anims.bec:"bed"==b?this.currentAnim=this.anims.bed:"bfa"==b?this.currentAnim=this.anims.bfa:"bfb"==b?this.currentAnim=this.anims.bfb:"bfc"==b?this.currentAnim=this.anims.bfc:"bfd"==b?this.currentAnim=this.anims.bfd:"caa"==b?this.currentAnim=
this.anims.caa:"cab"==b?this.currentAnim=this.anims.cab:"cac"==b?this.currentAnim=this.anims.cac:"cad"==b?this.currentAnim=this.anims.cad:"cba"==b?this.currentAnim=this.anims.cba:"cbb"==b?this.currentAnim=this.anims.cbb:"cbc"==b?this.currentAnim=this.anims.cbc:"cbd"==b?this.currentAnim=this.anims.cbd:"cca"==b?this.currentAnim=this.anims.cca:"ccb"==b?this.currentAnim=this.anims.ccb:"ccc"==b?this.currentAnim=this.anims.ccc:"ccd"==b?this.currentAnim=this.anims.ccd:"cda"==b?this.currentAnim=this.anims.cda:
"cdb"==b?this.currentAnim=this.anims.cdb:"cdc"==b?this.currentAnim=this.anims.cdc:"cdd"==b?this.currentAnim=this.anims.cdd:"cea"==b?this.currentAnim=this.anims.cea:"ceb"==b?this.currentAnim=this.anims.ceb:"cec"==b?this.currentAnim=this.anims.cec:"ced"==b?this.currentAnim=this.anims.ced:"cfa"==b?this.currentAnim=this.anims.cfa:"cfb"==b?this.currentAnim=this.anims.cfb:"cfc"==b?this.currentAnim=this.anims.cfc:"cfd"==b?this.currentAnim=this.anims.cfd:"ea"==b?this.currentAnim=this.anims.ea:"eb"==b?this.currentAnim=
this.anims.eb:"ec"==b?this.currentAnim=this.anims.ec:"ed"==b&&(this.currentAnim=this.anims.ed)
},update:function(){
this.parent();
this.accel.y+=20;
this.currentAnim.angle=this.rotateLeft?this.currentAnim.angle+0.1:this.currentAnim.angle-0.1;
800<this.pos.y&&this.kill()
},draw:function(){
this.parent()
}
});
ig.EntityPool.enableFor(EntityParticleGems)
});
ig.baked=!0;

ig.module("game.entities.particle-spark").requires("impact.entity","impact.entity-pool").defines(function(){
EntityParticleSpark=ig.Entity.extend({
speed:100,alpha:1,zIndex:251,init:function(b,c,d){
this.parent(b,c,d);
this.vel={
x:Math.cos(d.rad)*this.speed,y:Math.sin(d.rad)*this.speed
}
},reset:function(b,c,d){
this.parent(b,c,d);
this.alpha=1;
this.vel={
x:Math.cos(d.rad)*this.speed,y:Math.sin(d.rad)*this.speed
};
zIndex=251
},update:function(){
this.parent();
this.alpha-=0.03;
0>=this.alpha&&this.kill()
},draw:function(){
this.parent();

var b=ig.system.context;
b.fillStyle="rgba(255, 255, 255,"+this.alpha+")";
b.beginPath();
b.arc(this.pos.x,this.pos.y,4,0,2*Math.PI);
b.closePath();
b.fill()
}
});
ig.EntityPool.enableFor(EntityParticleSpark)
});
ig.baked=!0;

ig.module("game.entities.balleffect").requires("impact.entity","game.entities.particle-spark").defines(function(){
EntityBalleffect=ig.Entity.extend({
particles:[],moveup:!0,move:!1,midArea:{
x:0,y:0
},power:0,swapXnum:-1,maxAngle:180,target:{
x:0,y:0
},init:function(b,c,d){
this.parent(b,c,d);
b=this.pos.x-this.target.x;
c=this.pos.y-this.target.y;
this.angle=180*Math.atan2(c,b)/Math.PI;
this.distance=Math.sqrt(b*b+c*c)/2;
this.midArea.x=this.pos.x-Math.abs(this.pos.x-this.target.x)/2;
this.midArea.y=this.pos.y>
this.target.y?this.pos.y-Math.abs(this.pos.y-this.target.y)/2:this.pos.y+Math.abs(this.pos.y-this.target.y)/2;
this.zIndex=201;
for(b=0;
25>b;
b++)this.particles.push({
angle:this.angle+b,sizeball:0.2*b,maxAngle:this.angle+180,remove:!1
})
},update:function(){
this.parent();
if(this.particles[24].remove){
for(var b=0;
5>b;
){
var c=8*Math.random(),d=85+10*Math.random(),e=355+10*Math.random();
ig.game.spawnEntity(EntityParticleSpark,d,e,{
rad:c
});
b++
}ig.game.board.findBoss.bossShaking();
this.kill()
}
},draw:function(){
this.parent();

for(var b=ig.system.context,c=0;
c<this.particles.length;
c++){
b.beginPath();
b.fillStyle="rgba(250,250,250,1)";
var d=this.particles[c];
if(!d.remove){
d.angle+=4;
d.angle>d.maxAngle&&(d.angle=d.maxAngle,d.remove=!0);
var e=d.angle*(2*Math.PI/360),f=Math.cos(e)*this.distance+this.midArea.x,e=Math.sin(e)*this.distance+this.midArea.y;
b.arc(f,e,d.sizeball,0,2*Math.PI);
b.fill()
}
}
}
});
EntityTrails=ig.Entity.extend({
moveTo:{
x:-1,y:-1
},zIndex:201,particles:[],init:function(b,c,d){
this.parent(b,c,d);
-1!=this.moveTo.x&&
-1!=this.moveTo.y&&this.tween({
pos:{
x:this.moveTo.x,y:this.moveTo.y
}
},1,{
onComplete:function(){
console.log("this end");
ig.game.removeEntity(this)
}.bind(this)
}).start()
},update:function(){
this.parent();
var b=this.pos.y;
this.particles.push({
trailX:this.pos.x-5*Math.random(),trailY:b-5*Math.random(),alpha:1
})
},draw:function(){
this.parent();
var b=ig.system.context;
if(0<this.particles.length)for(var c=1;
c<this.particles.length;
c++)0.01<this.particles[c].alpha&&(this.particles[c].alpha-=0.03),b.save(),
b.globalAlpha=this.particles[c].alpha,b.beginPath(),b.arc(this.particles[c].trailX+5,this.particles[c].trailY+5,10,0,2*Math.PI),b.fillStyle="rgba(220,0,0,1)",b.fill(),b.restore()
}
});
EntityBallTrails=ig.Entity.extend({
particles:[],moveup:!0,move:!1,midArea:{
x:0,y:0
},power:0,swapXnum:-1,maxAngle:10,target:{
x:0,y:0
},init:function(b,c,d){
this.parent(b,c,d);
b=this.pos.x-this.target.x;
c=this.pos.y-this.target.y;
this.angle=180*Math.atan2(c,b)/Math.PI;
this.distance=Math.sqrt(b*b+c*c)/2;
this.midArea.x=this.pos.x+
Math.abs(this.pos.x-this.target.x)/2;
this.midArea.y=this.pos.y>this.target.y?this.pos.y-Math.abs(this.pos.y-this.target.y)/2:this.pos.y+Math.abs(this.pos.y-this.target.y)/2;
this.zIndex=201;
for(b=0;
25>b;
b++)this.particles.push({
angle:this.angle+b,sizeball:0.2*b,maxAngle:this.angle+180,remove:!1
})
},update:function(){
this.parent();
this.particles[24].remove&&(ig.game.board.gameEnd||ig.game.board.findBar.healHealth(3),this.kill())
},draw:function(){
this.parent();
for(var b=ig.system.context,c=0;
c<this.particles.length;
c++){
b.beginPath();

b.fillStyle="rgba(220,50,50,1)";
var d=this.particles[c];
if(!d.remove){
d.angle+=4;
d.angle>d.maxAngle&&(d.angle=d.maxAngle,d.remove=!0);
var e=d.angle*(2*Math.PI/360),f=Math.cos(e)*this.distance+this.midArea.x,e=Math.sin(e)*this.distance+this.midArea.y;
b.arc(f,e,d.sizeball,0,2*Math.PI);
b.fill()
}
}
}
})
});
ig.baked=!0;

ig.module("game.entities.addten-text").requires("impact.entity","impact.entity-pool").defines(function(){
EntityAddtenText=ig.Entity.extend({
alpha:1,text:"",zIndex:250,text:"",init:function(b,c,d){
this.parent(b,c,d);
this.alpha=1;
this.text=_STRINGS.Game.Addten
},reset:function(b,c,d){
this.parent(b,c,d);
this.alpha=1
},update:function(){
this.parent();
this.alpha-=0.02;
0>=this.alpha&&(this.alpha=0)
},draw:function(){
this.parent();
this.context=ig.system.context;
this.context.font="bold 14pt norse";
this.context.textAlign=
"center";
this.context.fillStyle="rgba(235, 185, 67, "+this.alpha+")";
this.context.fillText(this.text,this.pos.x-this.size.x/2,this.pos.y+18)
}
});
ig.EntityPool.enableFor(EntityAddtenText)
});
ig.baked=!0;

ig.module("game.entities.gem").requires("impact.entity","game.entities.particle-lightning","game.entities.fireball","game.entities.particle-gems","game.entities.balleffect","game.entities.addten-text").defines(function(){
EntityGem=ig.Entity.extend({
size:{
x:34,y:34
},firstpos:{
x:0,y:0
},pointerFirstpos:{
x:0,y:0
},type:ig.Entity.TYPE.B,pointer:null,grid:{
x:-1,y:-1
},"goto":{
x:0,y:0
},swapBack:!1,move:!1,STATICMOVE:4,dragh:!1,dragv:!1,pointerFpos:{
x:0,y:0
},pointerSpos:{
x:0,y:0
},bgImage:new ig.Image("media/graphics/game/sprites-gems.png"),
efx:new ig.Image("media/graphics/game/efx.png"),poisonEfx:new ig.Image("media/graphics/game/poison.png"),freez:!1,effectGem:0,scaling:1,scalingFX:1,timerCount:new ig.Timer,checkingPause:!1,init:function(b,c,d){
this.parent(b,c,d);
this.num=d.num;
this.zIndex=200;
this.grid.x=d.gridX;
this.grid.y=d.gridY;
this.pointer=ig.game.getEntitiesByType(EntityPointer)[0];
this.board=ig.game.getEntityByName("board");
0!=d.effect&&this.giveEffect(d.effect)
},ready:function(){

},update:function(){
this.parent();
this.num!=
ig.game.board.arrGemInt[this.grid.x][this.grid.y]&&(ig.game.board.arrGemInt[this.grid.x][this.grid.y]=this.num);
ig.game.pauseBoardGame&&!this.checkingPause?(this.timerCount.pause(),this.checkingPause=!0):!ig.game.pauseBoardGame&&this.checkingPause&&(this.timerCount.unpause(),this.checkingPause=!1);
if(5==this.effectGem&&0<this.timerCount.delta())this.board.arrayDestoryGems.push(this);
else if(7==this.effectGem&&0<this.timerCount.delta()){
for(var b=0;
b<ig.game.board.arrImmune.length;
b++){
var c=ig.game.board.arrImmune[b];

if(c.grid.x==this.grid.x&&c.grid.y==this.grid.y){
ig.game.board.arrImmune.splice(b,1);
break
}
}this.effectGem=0
}if(void 0!=this.pointer&&(this.move&&(this.pos.x!=this.goto.x||this.pos.y!=this.goto.y?(this.pos.x<this.goto.x?(this.pos.x+=this.STATICMOVE,this.pos.x>this.goto.x&&(this.pos.x=this.goto.x)):this.pos.x>this.goto.x&&(this.pos.x-=this.STATICMOVE,this.pos.x<this.goto.x&&(this.pos.x=this.goto.x)),this.pos.y<this.goto.y?(this.pos.y+=this.STATICMOVE,this.pos.y>this.goto.y&&(this.pos.y=this.goto.y)):
this.pos.y>this.goto.y&&(this.pos.y-=this.STATICMOVE,this.pos.y<this.goto.y&&(this.pos.y=this.goto.y))):this.swapBack?(this.goto.x=41*this.grid.x+226,this.goto.y=41*this.grid.y+80,this.swapBack=!1,ig.soundHandler.playSound(ig.soundHandler.SOUNDID.wosh)):(this.move=!1,this.board.destroyGem(),this.board.resetHint(),this.board.rearrangeGems(),ig.game.sortEntitiesDeferred())),!(null==this.board||void 0==this.board)&&this.board.swapmode))ig.game.gemClik==this&&ig.input.state("click")?(b=this.pointer.pos.x-
this.pointerFirstpos.x,c=this.pointer.pos.y-this.pointerFirstpos.y,-21>b?(ig.game.gemClik=null,"function"==typeof this.board.changeGrid&&this.board.changeGrid(this.grid.x-1,this.grid.y,this)):21<b?(ig.game.gemClik=null,"function"==typeof this.board.changeGrid&&this.board.changeGrid(this.grid.x+1,this.grid.y,this)):-21>c?(ig.game.gemClik=null,"function"==typeof this.board.changeGrid&&this.board.changeGrid(this.grid.x,this.grid.y-1,this)):21<c&&(ig.game.gemClik=null,"function"==typeof this.board.changeGrid&&
this.board.changeGrid(this.grid.x,this.grid.y+1,this))):!ig.input.state("click")&&ig.game.gemClik==this&&(this.board.changeGrid(-1,-1,this),ig.game.gemClik=null)
},draw:function(){
this.parent();
this.drawGems(this.num);
2==this.effectGem?this.drawFreezBlock():3==this.effectGem?this.drawPoison():5==this.effectGem?this.drawHeal():7==this.effectGem&&this.drawImmune()
},drawScale:function(b,c,d){
var e=ig.system.context;
e.save();
var f=this.pos.y*c,j=Math.floor(this.size.x-Math.floor(this.size.x*(b/ig.system.scale))),
p=Math.floor(this.size.y-Math.floor(this.size.y*(c/ig.system.scale)));
e.translate(ig.system.getDrawPos(this.pos.x-this.pos.x*b-ig.game.screen.x),ig.system.getDrawPos(this.pos.y-f-ig.game.screen.y));
e.scale(b,c);
e.globalAlpha=d;
1==this.num?this.bgImage.draw(this.pos.x+j,this.pos.y+p,0,0,34,34):2==this.num?this.bgImage.draw(this.pos.x+j,this.pos.y+p,102,0,34,34):3==this.num?this.bgImage.draw(this.pos.x+j,this.pos.y+p,34,34,34,34):4==this.num?this.bgImage.draw(this.pos.x+j,this.pos.y+p,136,34,34,34):
5==this.num?this.bgImage.draw(this.pos.x+j,this.pos.y+p,68,68,34,34):0==this.num?this.bgImage.draw(this.pos.x+j,this.pos.y+p,0,102,34,34):11==this.num?this.bgImage.draw(this.pos.x+j,this.pos.y+p,34,0,34,34):12==this.num?this.bgImage.draw(this.pos.x+j,this.pos.y+p,136,0,34,34):13==this.num?this.bgImage.draw(this.pos.x+j,this.pos.y+p,68,34,34,34):14==this.num?this.bgImage.draw(this.pos.x+j,this.pos.y+p,0,68,34,34):15==this.num?this.bgImage.draw(this.pos.x+j,this.pos.y+p,102,68,34,34):10==this.num?this.bgImage.draw(this.pos.x+
j,this.pos.y+p,34,102,34,34):21==this.num?this.bgImage.draw(this.pos.x+j,this.pos.y+p,68,0,34,34):22==this.num?this.bgImage.draw(this.pos.x+j,this.pos.y+p,0,34,34,34):23==this.num?this.bgImage.draw(this.pos.x+j,this.pos.y+p,102,34,34,34):24==this.num?this.bgImage.draw(this.pos.x+j,this.pos.y+p,34,68,34,34):25==this.num?this.bgImage.draw(this.pos.x+j,this.pos.y+p,136,68,34,34):20==this.num?this.bgImage.draw(this.pos.x+j,this.pos.y+p,68,102,34,34):6==this.num&&this.bgImage.draw(this.pos.x+j,this.pos.y+
p,102,102,34,34);
e.restore()
},drawFreezBlock:function(){
ig.system.context.save();
ig.system.context.globalAlpha=0.6;
this.bgImage.draw(this.pos.x,this.pos.y,136,102,34,34);
ig.system.context.restore()
},drawPoison:function(){
this.poisonEfx.draw(this.pos.x+9,this.pos.y)
},drawHeal:function(){
this.efx.draw(this.pos.x+12,this.pos.y+10,10,0,10,9)
},drawImmune:function(){
this.efx.draw(this.pos.x+24,this.pos.y,20,0,10,9)
},drawTime:function(b){
this.efx.draw(this.pos.x+12,this.pos.y+12,b.x,b.y,10,9)
},drawGems:function(b){
1==
b?this.bgImage.draw(this.pos.x,this.pos.y,0,0,34,34):2==b?this.bgImage.draw(this.pos.x,this.pos.y,102,0,34,34):3==b?this.bgImage.draw(this.pos.x,this.pos.y,34,34,34,34):4==b?this.bgImage.draw(this.pos.x,this.pos.y,136,34,34,34):5==b?this.bgImage.draw(this.pos.x,this.pos.y,68,68,34,34):0==b?this.bgImage.draw(this.pos.x,this.pos.y,0,102,34,34):11==b?this.bgImage.draw(this.pos.x,this.pos.y,34,0,34,34):12==b?this.bgImage.draw(this.pos.x,this.pos.y,136,0,34,34):13==b?this.bgImage.draw(this.pos.x,this.pos.y,
68,34,34,34):14==b?this.bgImage.draw(this.pos.x,this.pos.y,0,68,34,34):15==b?this.bgImage.draw(this.pos.x,this.pos.y,102,68,34,34):10==b?this.bgImage.draw(this.pos.x,this.pos.y,34,102,34,34):21==b?this.bgImage.draw(this.pos.x,this.pos.y,68,0,34,34):22==b?this.bgImage.draw(this.pos.x,this.pos.y,0,34,34,34):23==b?this.bgImage.draw(this.pos.x,this.pos.y,102,34,34,34):24==b?this.bgImage.draw(this.pos.x,this.pos.y,34,68,34,34):25==b?this.bgImage.draw(this.pos.x,this.pos.y,136,68,34,34):20==b?this.bgImage.draw(this.pos.x,
this.pos.y,68,102,34,34):6==b&&this.bgImage.draw(this.pos.x,this.pos.y,102,102,34,34)
},clicked:function(){
if(!ig.game.ingameEnd&&!ig.game.pauseBoardGame&&!this.board.checkMove()&&!(19<this.board.arrGemInt[this.grid.x][this.grid.y]||2==this.effectGem)){
if(null==ig.game.gemClik||ig.game.gemClik._killed)ig.game.gemClik=this;
this.firstpos.x=this.pos.x;
this.firstpos.y=this.pos.y;
this.pointerFirstpos.x=this.pointer.pos.x;
this.pointerFirstpos.y=this.pointer.pos.y
}
},clicking:function(){

},released:function(){

},
giveEffect:function(b){
9<this.num&&20>this.num&&(this.num-=10);
1==b?(this.num=6,this.board.arrGemInt[this.grid.x][this.grid.y]=this.num):2==b?this.effectGem=b:3==b?this.effectGem=b:4==b?(this.num=Math.floor(6*Math.random()),this.board.arrGemInt[this.grid.x][this.grid.y]=this.num):5==b?(this.effectGem=b,this.timerCount.set(8)):6==b?6>this.num&&(this.board.arrGemInt[this.grid.x][this.grid.y]+=20,this.num+=20):7==b?(this.effectGem=b,this.board.addingImmuneArray(this),this.timerCount.set(3)):8==b?(this.effectGem=
b,ig.game.spawnEntity(EntityEffectGem,this.pos.x+12,this.pos.y+12,{
follow:this,anim:3
})):9==b&&(this.effectGem=b,ig.game.spawnEntity(EntityEffectGem,this.pos.x+12,this.pos.y+12,{
follow:this,anim:4
}));
this.board.arrHint=[]
},swapNumber:function(b){
this.num=b;
this.board.arrGemInt[this.grid.x][this.grid.y]=this.num
},breakIce:function(){
ig.game.spawnEntity(EntityParticleGems,this.pos.x,this.pos.y,{
speed:150,rot:1,stringAnim:"ea",rotateLeft:!1
});
ig.game.spawnEntity(EntityParticleGems,this.pos.x+17,this.pos.y,
{
speed:100,rot:2,stringAnim:"eb",rotateLeft:!0
});
ig.game.spawnEntity(EntityParticleGems,this.pos.x,this.pos.y+17,{
speed:75,rot:1,stringAnim:"ec",rotateLeft:!1
});
ig.game.spawnEntity(EntityParticleGems,this.pos.x+17,this.pos.y+17,{
speed:75,rot:2,stringAnim:"ed",rotateLeft:!0
})
},kill:function(){
this.parent();
var b="";
1==this.num?b="aa":2==this.num?b="ab":3==this.num?b="ac":4==this.num?b="ad":5==this.num?b="ae":0==this.num?b="af":11==this.num?b="ba":12==this.num?b="bb":13==this.num?b="bc":14==this.num?
b="bd":15==this.num?b="be":10==this.num?b="bf":21==this.num?b="ca":22==this.num?b="cb":23==this.num?b="cc":24==this.num?b="cd":25==this.num?b="ce":20==this.num&&(b="cf");
ig.game.spawnEntity(EntityParticleGems,this.pos.x,this.pos.y,{
gemNum:this.num,partAnim:1,speed:150,rot:1,stringAnim:b+"a",rotateLeft:!1
});
ig.game.spawnEntity(EntityParticleGems,this.pos.x+17,this.pos.y,{
gemNum:this.num,partAnim:2,speed:100,rot:2,stringAnim:b+"b",rotateLeft:!0
});
ig.game.spawnEntity(EntityParticleGems,this.pos.x,this.pos.y+
17,{
gemNum:this.num,partAnim:3,speed:75,rot:1,stringAnim:b+"c",rotateLeft:!1
});
ig.game.spawnEntity(EntityParticleGems,this.pos.x+17,this.pos.y+17,{
gemNum:this.num,partAnim:4,speed:75,rot:2,stringAnim:b+"d",rotateLeft:!0
});
if(5==this.effectGem||7==this.effectGem||3==this.effectGem||6==this.num)if(5==this.effectGem&&0>this.timerCount.delta()&&0>=ig.game.board.arrImmune.length)ig.game.spawnEntity(EntityAddtenText,this.pos.x+23,this.pos.y+5),ig.game.spawnEntity(EntityBalleffect,this.pos.x+17,this.pos.y+
17,{
target:{
x:80,y:320
}
});
else if(5==this.effectGem&&0<this.timerCount.delta())b=ig.game.board.findBar.posBarRecharge(),ig.game.spawnEntity(EntityBallTrails,this.pos.x,this.pos.y,{
target:b
});
else if(3==this.effectGem)ig.game.board.findBar.healHealth(1);
else if(6==this.num)ig.game.board.findBar.healHealth(1),ig.game.spawnEntity(EntityFire,this.pos.x,this.pos.y,{
target:ig.game.board.findBoss
});
else{
if(7==this.effectGem)for(b=0;
b<ig.game.board.arrImmune.length;
b++){
var c=ig.game.board.arrImmune[b];
if(c.grid.x==
this.grid.x&&c.grid.y==this.grid.y){
ig.game.board.arrImmune.splice(b,1);
break
}
}
}else 0>=ig.game.board.arrImmune.length&&(ig.game.spawnEntity(EntityAddtenText,this.pos.x+23,this.pos.y+5),ig.game.spawnEntity(EntityBalleffect,this.pos.x+17,this.pos.y+17,{
target:{
x:90,y:360
}
}),8==this.effectGem?ig.game.board.findTimer.addExtraMinutes():9==this.effectGem&&ig.game.board.breakLightningPower(this.num))
}
});
EntityEffectGem=ig.Entity.extend({
animSheet:new ig.AnimationSheet("media/graphics/game/efx.png",10,9),
follow:null,bestPost:{
x:0,y:0
},init:function(b,c,d){
this.parent(b,c,d);
this.addAnim("poison",1,[0]);
this.addAnim("heal",1,[1]);
this.addAnim("immune",1,[2]);
this.addAnim("time",1,[3,4,5,6,7,8]);
this.addAnim("lightning",1,[9]);
this.addAnim("noAnim",1,[10]);
0==d.anim?this.currentAnim=this.anims.poison:1==d.anim?this.currentAnim=this.anims.heal:2==d.anim?this.currentAnim=this.anims.immune:3==d.anim?this.currentAnim=this.anims.time:4==d.anim?(this.currentAnim=this.anims.lightning,this.bestPost.x=-1,this.bestPost.y=
-2):this.currentAnim=this.anims.noAnim;
this.pos.x=b;
this.pos.y=c;
this.zIndex=201
},update:function(){
this.parent();
this.pos.x=this.follow.pos.x+12+this.bestPost.x;
this.pos.y=this.follow.pos.y+12+this.bestPost.y;
(!this.follow||this.follow._killed||0==this.follow.effectGem)&&this.kill()
}
})
});
ig.baked=!0;

ig.module("game.entities.combo-text").requires("impact.entity").defines(function(){
EntityComboText=ig.Entity.extend({
alpha:1,text:"",zIndex:12E3,name:"textcombo",init:function(b,c,d){
this.parent(b,c,d);
this.text=d.text;
void 0!=d.alpha&&(this.alpha=d.alpha)
},update:function(){
this.parent();
this.alpha-=0.01;
0>=this.alpha&&(this.alpha=0)
},chainCombo:function(b){
this.text=b;
this.alpha=1
},draw:function(){
this.parent();
this.context=ig.system.context;
this.context.font="bold 18pt norse";
this.context.textAlign=
"center";
this.context.fillStyle="rgba(235, 185, 67, "+this.alpha+")";
this.context.fillText(this.text,this.pos.x-this.size.x/2,this.pos.y+18)
}
})
});
ig.baked=!0;

ig.module("game.entities.buttons.button").requires("impact.entity").defines(function(){
EntityButton=ig.Entity.extend({
size:{
x:30,y:30
},offset:{
x:6,y:0
},type:ig.Entity.TYPE.B,init:function(b,c,d){
this.parent(b,c,d);
this.zIndex=20
},draw:function(){
this.parent();
this.bgImage.draw(this.pos.x-this.offset.x,this.pos.y)
},clicked:function(){

},released:function(){

},click:function(){

}
});
EntityButtonClose=EntityButton.extend({
size:{
x:154,y:30
},bgImage:new ig.Image("media/graphics/game/button-mainmenu.png"),
init:function(b,c,d){
this.parent(b,c,d);
this.zIndex=310
},draw:function(){
this.parent();
this.context=ig.system.context;
this.context.font="12pt norse";
this.context.textAlign="center";
this.context.fillStyle="#ebb943";
this.context.fillText(_STRINGS.Game.Ok,this.pos.x+this.size.x/2,this.pos.y+this.size.y/2+7)
},clicked:function(){
this.controler.tweenRun||ig.soundHandler.playSound(ig.soundHandler.SOUNDID.click);
null!=this.controler&&this.controler.closeOption()
},changezIndex:function(b){
this.zIndex=b
}
});

EntityButtonRestart=EntityButton.extend({
size:{
x:154,y:30
},bgImage:new ig.Image("media/graphics/game/button-mainmenu.png"),callParent:null,diff:{
x:0,y:0
},init:function(b,c,d){
this.parent(b,c,d);
this.zIndex=1101;
void 0!=d.callParent&&(this.callParent=d.callParent)
},draw:function(){
this.parent();
this.context=ig.system.context;
this.context.font="12pt norse";
this.context.textAlign="center";
this.context.fillStyle="#ebb943";
this.context.fillText(_STRINGS.Game.Restart,this.pos.x+this.size.x/2,this.pos.y+
this.size.y/2+7)
},clicked:function(){
ig.soundHandler.playSound(ig.soundHandler.SOUNDID.click);
ig.game.scoreGame=0;
ig.game.pauseBoardGame=!1;
ig.game.ingameEnd=!1;
ig.game.director.reloadLevel()
}
})
});
ig.baked=!0;

ig.module("game.entities.buttons.button-back").requires("game.entities.buttons.button").defines(function(){
EntityButtonBack=EntityButton.extend({
size:{
x:154,y:30
},bgImage:new ig.Image("media/graphics/game/button-mainmenu.png"),callParent:null,diff:{
x:0,y:0
},init:function(b,c,d){
this.parent(b,c,d);
this.zIndex=1101;
void 0!=d.callParent&&(this.callParent=d.callParent)
},draw:function(){
this.parent();
this.context=ig.system.context;
this.context.font="12pt norse";
this.context.textAlign="center";
this.context.fillStyle=
"#ebb943";
this.context.fillText(_STRINGS.Game.Resume,this.pos.x+this.size.x/2,this.pos.y+this.size.y/2+7)
},clicked:function(){
if(null!=this.callParent){
var b=ig.game.getEntityByName("board");
"function"==typeof b.closeTutorial&&b.closeTutorial()
}else b=ig.game.getEntityByName("board"),"function"==typeof b.unpauseInGame&&b.unpauseInGame();
ig.soundHandler.playSound(ig.soundHandler.SOUNDID.click)
}
})
});
ig.baked=!0;

ig.module("game.entities.tutorial").requires("impact.entity","game.entities.buttons.button-back").defines(function(){
EntityTutorial=ig.Entity.extend({
bgFrame:new ig.Image("media/graphics/game/montezuma-mainmenu-frame.png"),zIndex:1E3,childGem:[],childButton:[],sheetTutorial:1,init:function(b,c,d){
this.parent(b,c,d);
this.childGem.push(ig.game.spawnEntity(EntityGemTutor,b+85,c+100,{
num:1
}));
this.childGem.push(ig.game.spawnEntity(EntityGemTutor,b+120,c+100,{
num:1
}));
this.childGem.push(ig.game.spawnEntity(EntityGemTutor,
b+155,c+65,{
num:1
}));
this.childGem.push(ig.game.spawnEntity(EntityGemTutor,b+155,c+100,{
num:2
}));
this.childGem.push(ig.game.spawnEntity(EntityGemTutor,b+65,c+220,{
num:2
}));
this.childGem.push(ig.game.spawnEntity(EntityGemTutor,b+100,c+220,{
num:2
}));
this.childGem.push(ig.game.spawnEntity(EntityGemTutor,b+135,c+220,{
num:1
}));
this.childGem.push(ig.game.spawnEntity(EntityGemTutor,b+170,c+220,{
num:2
}));
this.childGem.push(ig.game.spawnEntity(EntityGemTutor,b+135,c+185,{
num:2
}));
this.childGem.push(ig.game.spawnEntity(EntityGemTutor,
b+500,c+185,{
num:2
}));
this.childGem.push(ig.game.spawnEntity(EntityGemTutor,b+500,c+185,{
num:2
}));
this.childGem.push(ig.game.spawnEntity(EntityGemTutor,b+500,c+185,{
num:2
}));
this.childGem.push(ig.game.spawnEntity(EntityHintTutorial,b+140,c+210));
this.childGem.push(ig.game.spawnEntity(EntityHintTutorial,b+160,c+90));
this.childButton.push(ig.game.spawnEntity(EntityButtonNextTutor,b+280,c+110,{
calling:this
}));
this.childButton.push(ig.game.spawnEntity(EntityButtonNextTutor,b-700,c+110,{
calling:this,flip:!0
}));

this.childButton.push(ig.game.spawnEntity(EntityButtonBack,260,400,{
callParent:this
}));
ig.game.sortEntitiesDeferred()
},update:function(){
this.parent()
},changeTutorialSheet:function(b){
this.sheetTutorial=b?this.sheetTutorial+1:this.sheetTutorial-1;
1==this.sheetTutorial?(this.childGem[0].pos.x=this.pos.x+85,this.childGem[0].num=1,this.childGem[0].pos.y=this.pos.y+100,this.childGem[1].num=1,this.childGem[1].pos.x=this.pos.x+120,this.childGem[1].pos.y=this.pos.y+100,this.childGem[2].num=1,this.childGem[2].pos.x=
this.pos.x+155,this.childGem[2].pos.y=this.pos.y+65,this.childGem[3].num=2,this.childGem[3].pos.x=this.pos.x+155,this.childGem[3].pos.y=this.pos.y+100,this.childGem[4].num=2,this.childGem[4].pos.x=this.pos.x+65,this.childGem[4].pos.y=this.pos.y+220,this.childGem[5].num=2,this.childGem[5].pos.x=this.pos.x+100,this.childGem[5].pos.y=this.pos.y+220,this.childGem[6].num=1,this.childGem[6].pos.x=this.pos.x+135,this.childGem[6].pos.y=this.pos.y+220,this.childGem[7].num=2,this.childGem[7].pos.x=this.pos.x+
170,this.childGem[7].pos.y=this.pos.y+220,this.childGem[8].num=2,this.childGem[8].pos.x=this.pos.x+135,this.childGem[8].pos.y=this.pos.y+185,this.childGem[9].pos.x=this.pos.x+777,this.childGem[9].pos.y=this.pos.y+180,this.childGem[9].num=23,this.childGem[10].pos.x=this.pos.x+777,this.childGem[10].pos.y=this.pos.y+180,this.childGem[10].num=24,this.childGem[11].pos.x=this.pos.x+777,this.childGem[11].pos.y=this.pos.y+180,this.childGem[11].num=25,this.childGem[12].pos.x=this.pos.x+140,this.childGem[12].pos.y=
this.pos.y+210,this.childGem[13].pos.x=this.pos.x+160,this.childGem[13].pos.y=this.pos.y+90,this.childButton[0].pos.x=this.pos.x+280,this.childButton[1].pos.x=this.pos.x+700):(this.childGem[0].pos.x=this.pos.x+35,this.childGem[0].pos.y=this.pos.y+70,this.childGem[0].num=10,this.childGem[1].pos.x=this.pos.x+70,this.childGem[1].pos.y=this.pos.y+70,this.childGem[1].num=11,this.childGem[2].pos.x=this.pos.x+105,this.childGem[2].pos.y=this.pos.y+70,this.childGem[2].num=12,this.childGem[3].pos.x=this.pos.x+
140,this.childGem[3].pos.y=this.pos.y+70,this.childGem[3].num=13,this.childGem[4].pos.x=this.pos.x+175,this.childGem[4].pos.y=this.pos.y+70,this.childGem[4].num=14,this.childGem[5].pos.x=this.pos.x+210,this.childGem[5].pos.y=this.pos.y+70,this.childGem[5].num=15,this.childGem[6].pos.x=this.pos.x+35,this.childGem[6].pos.y=this.pos.y+180,this.childGem[6].num=20,this.childGem[7].pos.x=this.pos.x+70,this.childGem[7].pos.y=this.pos.y+180,this.childGem[7].num=21,this.childGem[8].pos.x=this.pos.x+105,this.childGem[8].pos.y=
this.pos.y+180,this.childGem[8].num=22,this.childGem[9].pos.x=this.pos.x+140,this.childGem[9].pos.y=this.pos.y+180,this.childGem[9].num=23,this.childGem[10].pos.x=this.pos.x+175,this.childGem[10].pos.y=this.pos.y+180,this.childGem[10].num=24,this.childGem[11].pos.x=this.pos.x+210,this.childGem[11].pos.y=this.pos.y+180,this.childGem[11].num=25,this.childGem[12].pos.x=this.pos.x-700,this.childGem[13].pos.x=this.pos.x-700,this.childButton[0].pos.x=this.pos.x+700,this.childButton[1].pos.x=this.pos.x-
60)
},draw:function(){
this.parent();
this.bgFrame.draw(this.pos.x,this.pos.y);
this.drawTutorial()
},destroyAllTutorial:function(){
for(i=0;
i<this.childButton.length;
i++)this.childButton[i].kill();
this.childButton=[];
for(i=0;
i<this.childGem.length;
i++)this.childGem[i].kill();
this.childGem=[];
this.kill()
},drawTutorial:function(){
var b=ig.system.context;
b.font="bold 12pt norse";
b.textAlign="left";
b.fillStyle="#EBB943";
1==this.sheetTutorial?(this.wrapText(b,_STRINGS.Tutorial.tutor1,this.pos.x+20,this.pos.y+
30,240),this.wrapText(b,_STRINGS.Tutorial.tutor2,this.pos.x+20,this.pos.y+150,240)):2==this.sheetTutorial&&(this.wrapText(b,_STRINGS.Tutorial.tutor3,this.pos.x+20,this.pos.y+30,240),this.wrapText(b,_STRINGS.Tutorial.tutor4,this.pos.x+20,this.pos.y+150,240))
},wrapText:function(b,c,d,e,f){
c=c.split(" ");
for(var j="",p=0;
p<c.length;
p++){
var m=j+c[p]+" ";
b.measureText(m).width>f&&0<p?(b.fillText(j,d,e),j=c[p]+" ",e+=20):j=m
}b.fillText(j,d,e)
}
});
EntityGemTutor=ig.Entity.extend({
gemImage:new ig.Image("media/graphics/game/sprites-gems.png"),
zIndex:1100,num:0,init:function(b,c,d){
this.parent(b,c,d);
void 0!=d.num&&(this.num=d.num)
},draw:function(){
this.parent();
1==this.num?this.gemImage.draw(this.pos.x,this.pos.y,0,0,34,34):2==this.num?this.gemImage.draw(this.pos.x,this.pos.y,102,0,34,34):3==this.num?this.gemImage.draw(this.pos.x,this.pos.y,34,34,34,34):4==this.num?this.gemImage.draw(this.pos.x,this.pos.y,136,34,34,34):5==this.num?this.gemImage.draw(this.pos.x,this.pos.y,68,68,34,34):0==this.num?this.gemImage.draw(this.pos.x,this.pos.y,
0,102,34,34):11==this.num?this.gemImage.draw(this.pos.x,this.pos.y,34,0,34,34):12==this.num?this.gemImage.draw(this.pos.x,this.pos.y,136,0,34,34):13==this.num?this.gemImage.draw(this.pos.x,this.pos.y,68,34,34,34):14==this.num?this.gemImage.draw(this.pos.x,this.pos.y,0,68,34,34):15==this.num?this.gemImage.draw(this.pos.x,this.pos.y,102,68,34,34):10==this.num?this.gemImage.draw(this.pos.x,this.pos.y,34,102,34,34):21==this.num?this.gemImage.draw(this.pos.x,this.pos.y,68,0,34,34):22==this.num?this.gemImage.draw(this.pos.x,
this.pos.y,0,34,34,34):23==this.num?this.gemImage.draw(this.pos.x,this.pos.y,102,34,34,34):24==this.num?this.gemImage.draw(this.pos.x,this.pos.y,34,68,34,34):25==this.num?this.gemImage.draw(this.pos.x,this.pos.y,136,68,34,34):20==this.num&&this.gemImage.draw(this.pos.x,this.pos.y,68,102,34,34)
}
});
EntityHintTutorial=ig.Entity.extend({
animSheet:new ig.AnimationSheet("media/graphics/game/hint_small.png",25,25),zIndex:1101,init:function(b,c,d){
this.parent(b,c,d);
this.addAnim("vertical",0.2,[3,4,5,4]);

this.currentAnim=this.anims.vertical
},draw:function(){
this.parent()
}
});
EntityButtonNextTutor=ig.Entity.extend({
animSheet:new ig.AnimationSheet("media/graphics/game/forward_y.png",50,50),tutorialcall:null,flipX:!1,type:ig.Entity.TYPE.B,size:{
x:50,y:50
},init:function(b,c,d){
this.parent(b,c,d);
this.zIndex=1102;
this.addAnim("right",1,[0]);
this.currentAnim=this.anims.right;
this.tutorialcall=d.calling;
!0==d.flip&&(this.flipX=!0,this.currentAnim.flip.x=!0)
},clicked:function(){
this.flipX?this.tutorialcall.changeTutorialSheet(!1):
this.tutorialcall.changeTutorialSheet(!0);
ig.soundHandler.playSound(ig.soundHandler.SOUNDID.click)
},released:function(){

},draw:function(){
this.parent()
}
})
});
ig.baked=!0;

ig.module("game.entities.buttons.button-next").requires("game.entities.buttons.button").defines(function(){
EntityButtonNext=EntityButton.extend({
size:{
x:154,y:30
},bgImage:new ig.Image("media/graphics/game/button-mainmenu.png"),diff:{
x:80,y:75
},init:function(b,c,d){
this.parent(b,c,d);
this.zIndex=303
},draw:function(){
this.parent();
this.context=ig.system.context;
this.context.font="12pt norse";
this.context.textAlign="center";
this.context.fillStyle="#ebb943";
this.context.fillText(_STRINGS.Game.Next,this.pos.x+
this.size.x/2,this.pos.y+this.size.y/2+7)
},clicked:function(){
ig.soundHandler.playSound(ig.soundHandler.SOUNDID.click);
ig.game.scoreGame=0;
ig.game.pauseBoardGame=!1;
ig.game.ingameEnd=!1;
3==ig.game.minilevel[ig.game.levelSelect-1]?(ig.game.levelSelect==ig.game.openLevel&&ig.game.openLevel++,ig.game.bossDefeat<ig.game.levelSelect&&(ig.game.bossDefeat=ig.game.levelSelect),ig.game.director.jumpTo(LevelMap),ig.game.localStorageSupport&&ig.game.savePlayerStats()):ig.game.director.reloadLevel()
}
})
});

ig.baked=!0;

ig.module("game.entities.buttons.button-retry").requires("game.entities.buttons.button").defines(function(){
EntityButtonRetry=EntityButton.extend({
size:{
x:154,y:30
},bgImage:new ig.Image("media/graphics/game/button-mainmenu.png"),diff:{
x:80,y:75
},init:function(b,c,d){
this.parent(b,c,d);
this.zIndex=303
},draw:function(){
this.parent();
this.context=ig.system.context;
this.context.font="12pt norse";
this.context.textAlign="center";
this.context.fillStyle="#ebb943";
this.context.fillText(_STRINGS.Game.Retry,this.pos.x+
this.size.x/2,this.pos.y+this.size.y/2+7)
},clicked:function(){
ig.soundHandler.playSound(ig.soundHandler.SOUNDID.click);
ig.game.scoreGame=0;
ig.game.pauseBoardGame=!1;
ig.game.ingameEnd=!1;
ig.game.director.reloadLevel()
}
})
});
ig.baked=!0;

ig.module("game.entities.buttons.button-home").requires("game.entities.buttons.button").defines(function(){
EntityButtonHome=EntityButton.extend({
size:{
x:154,y:30
},bgImage:new ig.Image("media/graphics/game/button-mainmenu.png"),diff:{
x:80,y:135
},init:function(b,c,d){
this.parent(b,c,d);
this.zIndex=303
},draw:function(){
this.parent();
this.context=ig.system.context;
this.context.font="12pt norse";
this.context.textAlign="center";
this.context.fillStyle="#ebb943";
this.context.fillText(_STRINGS.Game.Home,this.pos.x+
this.size.x/2,this.pos.y+this.size.y/2+7)
},clicked:function(){
ig.game.scoreGame=0;
ig.soundHandler.playSound(ig.soundHandler.SOUNDID.click);
ig.game.director.jumpTo(LevelMainmenu);
ig.game.pauseBoardGame=!1;
ig.game.ingameEnd=!1
}
})
});
ig.baked=!0;

ig.module("game.entities.popup-notice").requires("impact.entity","game.entities.buttons.button","game.entities.buttons.button-next","game.entities.buttons.button-retry","game.entities.buttons.button-home").defines(function(){
EntityPopupNotice=ig.Entity.extend({
popupImg:new ig.Image("media/graphics/game/popup-2.png"),zIndex:301,size:{
x:311,y:293
},texting:"",childBtn:[],init:function(b,c,d){
this.parent(b,c,d);
this.pos.x=b-135;
this.pos.y=c-80;
this.texting=d.texting;
ig.global.wm||(d.texting==_STRINGS.Game.GameOver?
(this.childBtn.push(ig.game.spawnEntity(EntityButtonRetry,this.pos.x+80,this.pos.y+75)),this.childBtn.push(ig.game.spawnEntity(EntityButtonHome,this.pos.x+80,this.pos.y+135))):d.texting==_STRINGS.Game.LevelComplete&&(5==ig.game.levelSelect&&2==ig.game.minilevel[ig.game.levelSelect-1]?(this.childBtn.push(ig.game.spawnEntity(EntityButtonHome,this.pos.x+80,this.pos.y+25)),this.childBtn[0].diff.y=100):(this.childBtn.push(ig.game.spawnEntity(EntityButtonNext,this.pos.x+80,this.pos.y+75)),this.childBtn.push(ig.game.spawnEntity(EntityButtonHome,
this.pos.x+80,this.pos.y+135)))));
ig.game.sortEntitiesDeferred()
},draw:function(){
this.parent();
this.popupImg.draw(this.pos.x,this.pos.y);
var b=ig.system.context;
b.font="16pt norse";
b.textAlign="center";
b.fillStyle="#ebb943";
ig.global.wm||b.fillText(this.texting,this.pos.x+this.size.x/2,this.pos.y+30)
},callPopup:function(b,c){
ig.game.sortEntitiesDeferred();
this.tween({
pos:{
x:b-135,y:c-80
}
},0.5,{
easing:ig.Tween.Easing.Elastic.EaseOut
}).start()
},closePopup:function(){
this.pos.y=-240
},update:function(){
this.parent();

for(var b=0;
b<this.childBtn.length;
b++){
var c=this.childBtn[b];
c.pos.x=this.pos.x+c.diff.x;
c.pos.y=this.pos.y+c.diff.y
}
}
});
EntityPopupOption=EntityPopupNotice.extend({
tweenRun:!1,init:function(b,c,d){
this.parent(b,c,d);
ig.global.wm||(this.childBtn.push(ig.game.spawnEntity(EntityButtonSound,this.pos.x+90,this.pos.y+60,{
diff:{
x:90,y:60
}
})),this.childBtn.push(ig.game.spawnEntity(EntityButtonMusic,this.pos.x+190,this.pos.y+60,{
diff:{
x:190,y:60
}
})),this.childBtn.push(ig.game.spawnEntity(EntityButtonClose,
this.pos.x+120,this.pos.y+100,{
controler:this,diff:{
x:80,y:120
}
})))
},callOption:function(b,c){
if(!this.tweenRun){
this.tweenRun=!0;
for(var d=0;
d<this.childBtn.length;
d++){
var e=this.childBtn[d];
e.pos.x=this.pos.x+e.diff.x;
e.pos.y=this.pos.y+e.diff.y;
"function"==typeof e.changezIndex&&e.changezIndex(350)
}ig.game.sortEntitiesDeferred();
this.tween({
pos:{
x:b,y:c-80
}
},0.5,{
easing:ig.Tween.Easing.Elastic.EaseOut,onComplete:function(){
this.tweenRun=!1
}.bind(this)
}).start()
}
},closeOption:function(){
this.tweenRun||
(this.tweenRun=!0,this.tween({
pos:{
x:this.pos.x,y:-240
}
},1,{
easing:ig.Tween.Easing.Elastic.EaseInOut,onComplete:function(){
this.tweenRun=!1
}.bind(this)
}).start(),this.controler.controler.show="")
},update:function(){
this.parent();
for(var b=0;
b<this.childBtn.length;
b++){
var c=this.childBtn[b];
c.pos.x=this.pos.x+c.diff.x;
c.pos.y=this.pos.y+c.diff.y
}
}
})
});
ig.baked=!0;

ig.module("game.entities.explosion").requires("impact.entity").defines(function(){
EntityExplosion=ig.Entity.extend({
animSheet:new ig.AnimationSheet("media/graphics/game/explosion.png",130,130),zIndex:210,init:function(b,c,d){
this.parent(b,c,d);
this.offset.x=50;
this.offset.y=50;
this.addAnim("explode",0.08,[0,1,2,3]);
this.currentAnim=this.anims.explode
},update:function(){
this.parent();
this.currentAnim==this.anims.explode&&this.currentAnim.loopCount&&this.kill()
}
})
});
ig.baked=!0;

ig.module("game.entities.board").requires("impact.entity","game.entities.gem","game.entities.balleffect","game.entities.boss","game.entities.combo-text","game.entities.tutorial","game.entities.popup-notice","game.entities.explosion").defines(function(){
EntityBoard=ig.Entity.extend({
arrGemInt:[],arrgem:[],arrayDestoryGems:[],arrHint:[],arrPoison:[],arrImmune:[],timer:new ig.Timer,timerChainCombo:new ig.Timer,timerShooting:new ig.Timer,timerPoison:new ig.Timer,combo:0,hintActive:!1,dragmode:!1,swapmode:!0,
gameEnd:!1,reshufling:!1,bgImage:new ig.Image("media/graphics/game/montezuma_board.png"),init:function(b,c,d){
this.parent(b,c,d);
this.zIndex=10;
this.name="board";
this.timer.set(4);
ig.game.board=this
},ready:function(){
ig.global.wm||(2<ig.game.minilevel[ig.game.levelSelect-1]&&(ig.game.minilevel[ig.game.levelSelect-1]=2),this.timerShooting.set(8),this.createGems(),this.findHint=ig.game.getEntityByName("hint"),this.findBar=ig.game.getEntityByName("bar"),this.findBoss=ig.game.getEntitiesByType(EntityBoss)[0],
this.findTimer=ig.game.getEntitiesByType(EntityTimer)[0],this.nomore=ig.game.getEntityByName("nomore"),1==ig.game.levelSelect?this.healthbar=100:2==ig.game.levelSelect?this.healthbar=130:3==ig.game.levelSelect?this.healthbar=170:4==ig.game.levelSelect?this.healthbar=200:5==ig.game.levelSelect&&(this.healthbar=225),this.healthbar+=15*(ig.game.minilevel[ig.game.levelSelect-1]-1),this.findBar.settingBar(this.healthbar),this.comboText=ig.game.spawnEntity(EntityComboText,100,300,{
text:"",alpha:0
}),ig.game.sortEntitiesDeferred(),
this.tutorialInGame())
},update:function(){
this.parent();
if(!this.gameEnd){
this.reshufling&&!this.checkMove&&(this.reshufling=!1);
if(0<this.timerShooting.delta()){
do var b=this.randMinMax(1,7),c=this.randMinMax(1,7);
while(0!=this.arrgem[b][c].effectGem||6==this.arrGemInt[b][c]||10<this.arrGemInt[b][c]);
this.findBoss.shootingPower(this.arrgem[b][c]);
this.timerShooting.set(8)
}0<this.arrImmune.length&&this.checkingImune();
if(!this.checkMove()){
for(b=0;
8>b;
b++)for(c=0;
8>c;
c++){
if(2<this.checkRow(b,c)||
2<this.checkCol(b,c)){
var d=this.arrgem[b][c];
if(this.checkDestroyGem(d))continue;
this.arrayDestoryGems.push(d);
var d=0,e=this.arrGemInt[b][c];
6<e&&(e%=10);
if(2<this.checkCol(b,c)){
for(d=c;
this.checkSameColor(b,d-1,e);
)d--,this.arrayDestoryGems.push(this.arrgem[b][d]);
for(var f=d,d=c;
this.checkSameColor(b,d+1,e);
)d++,this.arrayDestoryGems.push(this.arrgem[b][d]);
var j=41*b+243;
ig.game.spawnEntity(EntitySmallLightning,j,80+41*f,{
target:{
x:j,y:80+41*(d+1)
}
})
}if(2<this.checkRow(b,c)){
for(d=b;
this.checkSameColor(d-
1,c,e);
)d--,this.arrayDestoryGems.push(this.arrgem[d][c]);
f=d;
for(d=b;
this.checkSameColor(d+1,c,e);
)d++,this.arrayDestoryGems.push(this.arrgem[d][c]);
e=41*c+97;
ig.game.spawnEntity(EntitySmallLightning,226+41*f,e,{
target:{
x:226+41*(d+1),y:e
}
})
}
}(d=this.arrgem[b][c])&&6==d.num&&7==c&&this.arrayDestoryGems.push(d)
}0<this.arrayDestoryGems.length&&!this.gameEnd&&(this.destroyGem(),this.resetHint(),this.rearrangeGems(),ig.game.sortEntitiesDeferred(),ig.soundHandler.playSound(ig.soundHandler.SOUNDID.crack),
ig.soundHandler.playSound(ig.soundHandler.SOUNDID.zap));
0<this.timer.delta()&&!this.hintActive&&(this.hintActive=!0,this.findHint.activeHint(this.hintActive));
if(!(0<this.arrHint.length)){
for(b=0;
8>b;
b++)for(c=0;
8>c;
c++)d=b+1,e=c+1,19<this.arrGemInt[b][c]||2==this.arrgem[b][c].effectGem||(8>d&&19>this.arrGemInt[d][c]&&2!=this.arrgem[d][c].effectGem&&(f=this.arrGemInt[b][c],this.arrGemInt[b][c]=this.arrGemInt[d][c],this.arrGemInt[d][c]=f,(2<this.checkRow(b,c)||2<this.checkCol(b,c)||2<this.checkCol(d,
c)||2<this.checkRow(d,c))&&this.arrHint.push(b+"_"+c+"_0"),this.arrGemInt[d][c]=this.arrGemInt[b][c],this.arrGemInt[b][c]=f),8>e&&19>this.arrGemInt[b][e]&&2!=this.arrgem[b][e].effectGem&&(f=this.arrGemInt[b][c],this.arrGemInt[b][c]=this.arrGemInt[b][e],this.arrGemInt[b][e]=f,(2<this.checkRow(b,c)||2<this.checkCol(b,c)||2<this.checkRow(b,e)||2<this.checkCol(b,e))&&this.arrHint.push(b+"_"+c+"_1"),this.arrGemInt[b][e]=this.arrGemInt[b][c],this.arrGemInt[b][c]=f));
0>=this.arrHint.length?this.reshuffleGems(!0):
(b=this.randMinMax(0,this.arrHint.length),d=this.arrHint[b].split("_"),b=Number(d[0]),c=Number(d[1]),d=Number(d[2]),"function"==typeof this.findHint.changeAnimTo&&this.findHint.changeAnimTo(b,c,d))
}
}
}
},reshuffleGems:function(b){
this.reshufling=!0;
for(var c=[],d=0;
8>d;
d++)for(var e=0;
8>e;
e++){
var f=this.arrgem[d][e];
f.move=!0;
c.push(f)
}for(d=0;
8>d;
d++)for(e=0;
8>e;
e++){
var f=this.randMinMax(0,c.length),j=c[f],p=j.tween({
pos:{
x:this.pos.x+200,y:this.pos.y+180
}
},0.4),m=j.tween({
pos:{
x:41*d+226,y:41*e+
80
}
},0.4,{
onComplete:function(){
ig.game.board.doneReshuffle()
}.bind(j)
});
this.arrgem[d][e]=j;
this.arrgem[d][e].grid.x=d;
this.arrgem[d][e].grid.y=e;
c.splice(f,1);
p.chain(m);
p.start()
}b&&this.nomore.showText()
},doneReshuffle:function(){
for(var b=0;
8>b;
b++)for(var c=0;
8>c;
c++){
var d=this.arrgem[b][c];
d.pos.x==41*b+226&&d.pos.y==41*c+80&&(this.arrGemInt[b][c]=d.num,d.move=!1)
}
},draw:function(){
this.parent();
this.bgImage.draw(this.pos.x,this.pos.y)
},addingPoisonArray:function(b){
0>=this.arrPoison.length&&
this.timerPoison.set(3);
this.arrPoison.push(b)
},addingImmuneArray:function(b){
this.arrImmune.push(b)
},checkingImune:function(){
for(var b=[],c=0;
c<this.arrImmune.length;
c++)(!0==this.arrImmune[c]._killed||7!=this.arrImmune[c].effectGem)&&b.push(c);
for(c=b.length;
0<c;
)this.arrImmune.splice(b[c-1],1),c--
},createGems:function(){
if(0>=this.arrgem.length)for(var b=0;
8>b;
b++){
this.arrGemInt[b]=[];
this.arrgem[b]=[];
for(var c=0;
8>c;
c++){
do{
var d=this.randMinMax(0,6);
this.arrGemInt[b][c]=d
}while(2<this.checkRow(b,
c)||2<this.checkCol(b,c));
this.arrgem[b][c]=ig.game.spawnEntity(EntityGem,226+41*b,80+41*c,{
num:d,gridX:b,gridY:c
})
}
}else for(b=0;
8>b;
b++)for(c=0;
8>c;
c++){
do d=this.randMinMax(0,6),this.arrGemInt[b][c]=d;
while(2<this.checkRow(b,c)||2<this.checkCol(b,c));
this.arrgem[b][c].num=d;
this.arrgem[b][c].effectGem=0
}b=ig.game.minilevel[ig.game.levelSelect-1];
c=[];
2==b?1==ig.game.levelSelect?c=["2_3","5_3"]:2==ig.game.levelSelect?c=["1_1","1_6","6_1","6_6"]:3==ig.game.levelSelect?c=["2_5","5_5"]:4==ig.game.levelSelect?
c=["2_2","3_3","4_3","5_2"]:5==ig.game.levelSelect&&(c=["2_2","2_3","5_5","5_4"]):1==b&&(2==ig.game.levelSelect?c=["2_3","5_3"]:3==ig.game.levelSelect?c=["3_4","4_3"]:4==ig.game.levelSelect?c=["3_3","4_3","3_4","4_4"]:5==ig.game.levelSelect&&(c="0_2 1_1 2_0 5_0 6_1 7_2 0_5 1_6 2_7 5_7 6_6 7_5".split(" ")));
for(d=0;
d<c.length;
d++){
var e=c[d].split("_"),f=Number(e[0]),e=Number(e[1]),j=this.arrgem[f][e];
2==b?1==ig.game.levelSelect?(this.arrGemInt[f][e]+=10,j.num+=10):2==ig.game.levelSelect?j.giveEffect(8):
3==ig.game.levelSelect?j.giveEffect(9):4==ig.game.levelSelect?j.giveEffect(1):5==ig.game.levelSelect&&j.giveEffect(6):1==b&&(2==ig.game.levelSelect?(this.arrGemInt[f][e]=6,j.num=6):3==ig.game.levelSelect?j.giveEffect(2):4==ig.game.levelSelect?j.giveEffect(3):5==ig.game.levelSelect&&j.giveEffect(6))
}2==b?2==ig.game.levelSelect?(this.arrgem[3][3].giveEffect(1),this.arrgem[4][3].giveEffect(1)):3==ig.game.levelSelect?(this.arrgem[0][3].giveEffect(2),this.arrgem[7][3].giveEffect(2),this.arrgem[3][4].giveEffect(2),
this.arrgem[4][4].giveEffect(2)):4==ig.game.levelSelect?(this.arrgem[3][4].giveEffect(2),this.arrgem[4][4].giveEffect(2),this.arrgem[2][3].giveEffect(3),this.arrgem[2][4].giveEffect(3),this.arrgem[5][3].giveEffect(3),this.arrgem[5][4].giveEffect(3)):5==ig.game.levelSelect&&(this.arrgem[4][4].giveEffect(7),this.arrgem[3][4].giveEffect(7),this.arrgem[5][3].giveEffect(2),this.arrgem[2][4].giveEffect(2)):1==b&&(3==ig.game.levelSelect?(this.arrgem[3][3].giveEffect(1),this.arrgem[4][4].giveEffect(1)):4==
ig.game.levelSelect?(this.arrgem[5][1].giveEffect(2),this.arrgem[2][1].giveEffect(2),this.arrgem[1][6].giveEffect(1),this.arrgem[6][6].giveEffect(1)):5==ig.game.levelSelect&&(this.arrgem[5][1].giveEffect(1),this.arrgem[2][1].giveEffect(2),this.arrgem[2][6].giveEffect(1),this.arrgem[5][6].giveEffect(2)));
ig.game.sortEntitiesDeferred();
for(b=0;
8>b;
b++)for(c=0;
8>c;
c++)d=b+1,f=c+1,19<this.arrGemInt[b][c]||2==this.arrgem[b][c].effectGem||(8>d&&19>this.arrGemInt[d][c]&&2!=this.arrgem[d][c].effectGem&&(e=
this.arrGemInt[b][c],this.arrGemInt[b][c]=this.arrGemInt[d][c],this.arrGemInt[d][c]=e,(2<this.checkRow(b,c)||2<this.checkCol(b,c)||2<this.checkCol(d,c)||2<this.checkRow(d,c))&&this.arrHint.push(b+"_"+c+"_0"),this.arrGemInt[d][c]=this.arrGemInt[b][c],this.arrGemInt[b][c]=e),8>f&&19>this.arrGemInt[b][f]&&2!=this.arrgem[b][f].effectGem&&(e=this.arrGemInt[b][c],this.arrGemInt[b][c]=this.arrGemInt[b][f],this.arrGemInt[b][f]=e,(2<this.checkRow(b,c)||2<this.checkCol(b,c)||2<this.checkRow(b,f)||2<this.checkCol(b,
f))&&this.arrHint.push(b+"_"+c+"_1"),this.arrGemInt[b][f]=this.arrGemInt[b][c],this.arrGemInt[b][c]=e));
0>=this.arrHint.length?this.createGems():this.arrHint=[]
},randMinMax:function(b,c){
return Math.floor(Math.random()*(c-b))+b
},checkSameColor:function(b,c,d){
6<d&&(d%=10);
if(void 0===this.arrGemInt[b]||void 0===this.arrGemInt[b][c]||6==d)return!1;
b=this.arrGemInt[b][c];
6<b&&(b%=10);
return b==d
},checkRow:function(b,c){
var d=b,e=1,f=this.arrGemInt[b][c];
for(6<f&&(f%=10);
this.checkSameColor(d-1,c,f);
)d--,
e++;
for(d=b;
this.checkSameColor(d+1,c,f);
)d++,e++;
return e
},checkCol:function(b,c){
var d=c,e=1,f=this.arrGemInt[b][c];
for(6<f&&(f%=10);
this.checkSameColor(b,d-1,f);
)d--,e++;
for(d=c;
this.checkSameColor(b,d+1,f);
)d++,e++;
return e
},changeGrid:function(b,c,d){
if(7<b||0>b||7<c||0>c)d.pos.x=41*d.grid.x+226,d.pos.y=41*d.grid.y+80;
else if(!(19<this.arrGemInt[b][c]||2==this.arrgem[b][c].effectGem)&&this.swapmode){
this.swap(d.grid.x,d.grid.y,b,c);
var e=this.arrgem[b][c];
this.swap(e.grid.x,e.grid.y,d.grid.x,
d.grid.y);
e.grid.x=d.grid.x;
e.grid.y=d.grid.y;
d.grid.x=b;
d.grid.y=c;
this.arrgem[b][c]=d;
this.arrgem[e.grid.x][e.grid.y]=e;
this.arrGemInt[b][c]=d.num;
this.arrGemInt[e.grid.x][e.grid.y]=e.num;
if((2<this.checkRow(b,c)&&2<this.checkCol(b,c)||3<this.checkCol(b,c)||3<this.checkRow(b,c))&&this.checkFeature(1)){
10>d.num?(d.num+=10,d.effectGem=0):this.arrayDestoryGems.push(this.arrgem[b][c]);
this.arrGemInt[b][c]=d.num;
var f=0,j=this.arrGemInt[b][c];
6<j&&(j%=10);
if(2<this.checkCol(b,c)){
for(f=c;
this.checkSameColor(b,
f-1,j);
)f--,this.arrayDestoryGems.push(this.arrgem[b][f]);
for(var p=f,f=c;
this.checkSameColor(b,f+1,j);
)f++,this.arrayDestoryGems.push(this.arrgem[b][f]);
var m=41*b+243,n;
ig.game.spawnEntity(EntitySmallLightning,m,80+41*p,{
target:{
x:m,y:80+41*(f+1)
}
})
}if(2<this.checkRow(b,c)){
for(f=b;
this.checkSameColor(f-1,c,j);
)f--,this.arrayDestoryGems.push(this.arrgem[f][c]);
p=f;
for(f=b;
this.checkSameColor(f+1,c,j);
)f++,this.arrayDestoryGems.push(this.arrgem[f][c]);
var s=41*c+97;
ig.game.spawnEntity(EntitySmallLightning,
226+41*p,s,{
target:{
x:226+41*(f+1),y:s
}
})
}
}else if(2<this.checkCol(b,c)||2<this.checkRow(b,c)){
this.arrayDestoryGems.push(d);
j=this.arrGemInt[b][c];
6<j&&(j%=10);
if(2<this.checkCol(b,c)){
for(f=c;
this.checkSameColor(b,f-1,j);
)f--,this.arrayDestoryGems.push(this.arrgem[b][f]);
p=f;
for(f=c;
this.checkSameColor(b,f+1,j);
)f++,this.arrayDestoryGems.push(this.arrgem[b][f]);
m=41*b+243;
n=80+41*(f+1);
ig.game.spawnEntity(EntitySmallLightning,m,80+41*p,{
target:{
x:m,y:n
}
})
}if(2<this.checkRow(b,c)){
for(f=b;
this.checkSameColor(f-
1,c,j);
)f--,this.arrayDestoryGems.push(this.arrgem[f][c]);
p=f;
for(f=b;
this.checkSameColor(f+1,c,j);
)f++,this.arrayDestoryGems.push(this.arrgem[f][c]);
f=226+41*(f+1);
s=41*c+98;
ig.game.spawnEntity(EntitySmallLightning,226+41*p,s,{
target:{
x:f,y:s
}
})
}
}if((2<this.checkRow(e.grid.x,e.grid.y)&&2<this.checkCol(e.grid.x,e.grid.y)||3<this.checkCol(e.grid.x,e.grid.y)||3<this.checkRow(e.grid.x,e.grid.y))&&this.checkFeature(1)){
m=e.grid.x;
n=e.grid.y;
10>e.num?(e.num+=10,e.effectGem=0):this.arrayDestoryGems.push(this.arrgem[m][n]);

this.arrGemInt[m][n]=e.num;
j=this.arrGemInt[m][n];
6<j&&(j%=10);
if(2<this.checkRow(m,n)){
for(f=m;
this.checkSameColor(f-1,n,j);
)f--,this.arrayDestoryGems.push(this.arrgem[f][n]);
p=f;
for(f=m;
this.checkSameColor(f+1,n,j);
)f++,this.arrayDestoryGems.push(this.arrgem[f][n]);
f=226+41*(f+1);
s=41*n+97;
ig.game.spawnEntity(EntitySmallLightning,226+41*p,s,{
target:{
x:f,y:s
}
})
}if(2<this.checkCol(m,n)){
for(f=n;
this.checkSameColor(m,f-1,j);
)f--,this.arrayDestoryGems.push(this.arrgem[m][f]);
p=f;
for(f=n;
this.checkSameColor(m,
f+1,j);
)f++,this.arrayDestoryGems.push(this.arrgem[m][f]);
n=80+41*(f+1);
m=41*m+243;
ig.game.spawnEntity(EntitySmallLightning,m,80+41*p,{
target:{
x:m,y:n
}
})
}
}else if(2<this.checkRow(e.grid.x,e.grid.y)||2<this.checkCol(e.grid.x,e.grid.y)){
this.arrayDestoryGems.push(e);
m=e.grid.x;
n=e.grid.y;
j=this.arrGemInt[m][n];
6<j&&(j%=10);
if(2<this.checkRow(m,n)){
for(f=m;
this.checkSameColor(f-1,n,j);
)f--,this.arrayDestoryGems.push(this.arrgem[f][n]);
p=f;
for(f=m;
this.checkSameColor(f+1,n,j);
)f++,this.arrayDestoryGems.push(this.arrgem[f][n]);

f=226+41*(f+1);
s=41*n+97;
ig.game.spawnEntity(EntitySmallLightning,226+41*p,s,{
target:{
x:f,y:s
}
})
}if(2<this.checkCol(m,n)){
for(f=n;
this.checkSameColor(m,f-1,j);
)f--,this.arrayDestoryGems.push(this.arrgem[m][f]);
p=f;
for(f=n;
this.checkSameColor(m,f+1,j);
)f++,this.arrayDestoryGems.push(this.arrgem[m][f]);
m=41*m+243;
n=80+41*(f+1);
ig.game.spawnEntity(EntitySmallLightning,m,80+41*p,{
target:{
x:m,y:n
}
})
}
}0>=this.arrayDestoryGems.length&&(d.swapBack=!0,e.swapBack=!0,d.grid.x=e.grid.x,d.grid.y=e.grid.y,e.grid.x=
b,e.grid.y=c,this.arrgem[d.grid.x][d.grid.y]=d,this.arrgem[e.grid.x][e.grid.y]=e,this.arrGemInt[d.grid.x][d.grid.y]=d.num,this.arrGemInt[e.grid.x][e.grid.y]=e.num)
}
},rearrangeGems:function(){
for(var b=7;
-1<b;
b--)for(var c=0;
8>c;
c++)if(-1==this.arrGemInt[c][b]){
for(var d=b-1;
-1<d&&-1==this.arrGemInt[c][d];
)d--;
if(-1<d)this.arrGemInt[c][b]=this.arrGemInt[c][d],this.arrgem[c][d].grid.y=b,this.arrgem[c][d].move=!0,this.arrgem[c][d].goto.y=80+41*b,this.arrgem[c][d].goto.x=226+41*this.arrgem[c][d].grid.x,
this.arrGemInt[c][d]=-1,this.arrgem[c][b]=this.arrgem[c][d];
else{
var e=d=0;
if(2==ig.game.levelSelect){
var f=ig.game.minilevel[ig.game.levelSelect-1],d=1==f?this.randMinMax(0,35):this.randMinMax(0,36);
34==d?d=6:35==d?(d=this.randMinMax(0,6),e=8):d=this.randMinMax(0,6)
}else 3==ig.game.levelSelect?(f=ig.game.minilevel[ig.game.levelSelect-1],d=this.randMinMax(0,40),38<=d?1==f?(d=this.randMinMax(0,3),2==d?d=6:(d=this.randMinMax(0,6),e=8)):(d=this.randMinMax(0,7),6==d?d=6:5==d?(d=this.randMinMax(0,6),e=
9):(d=this.randMinMax(0,6),e=8)):d=this.randMinMax(0,6)):4==ig.game.levelSelect?(f=ig.game.minilevel[ig.game.levelSelect-1],d=this.randMinMax(0,40),38<=d?1==f?(d=this.randMinMax(0,7),6==d?d=6:5==d?(d=this.randMinMax(0,6),e=9):(d=this.randMinMax(0,6),e=8)):(d=this.randMinMax(0,7),6==d?d=6:5==d?(d=this.randMinMax(0,6),e=9):4==d?(d=this.randMinMax(0,6),e=3):(d=this.randMinMax(0,6),e=8)):d=this.randMinMax(0,6)):5==ig.game.levelSelect?(f=ig.game.minilevel[ig.game.levelSelect-1],d=this.randMinMax(0,40),
38<=d?1==f?(d=this.randMinMax(0,7),6==d?d=6:5==d?(d=this.randMinMax(0,6),e=9):4==d?(d=this.randMinMax(0,6),e=3):(d=this.randMinMax(0,6),e=8)):(d=this.randMinMax(0,7),6==d?d=6:5==d?(d=this.randMinMax(0,6),e=9):4==d?(d=this.randMinMax(0,6),e=3):2==d?(d=this.randMinMax(0,6),e=7):(d=this.randMinMax(0,6),e=8)):d=this.randMinMax(0,6)):d=this.randMinMax(0,6);
this.arrGemInt[c][b]=d;
this.arrgem[c][b]=ig.game.spawnEntity(EntityGem,226+41*c,80,{
num:d,gridX:c,gridY:b,effect:e
});
this.arrgem[c][b].move=!0;
this.arrgem[c][b].goto.y=
80+41*b;
this.arrgem[c][b].goto.x=226+41*this.arrgem[c][b].grid.x;
d=this.arrgem[c][b+1];
80>=d.pos.y&&(this.arrgem[c][b].pos.y=d.pos.y-41);
this.findBar.minusHealth(1);
ig.game.scoreGame+=10
}
}
},swap:function(b,c,d,e){
b=this.arrgem[b][c];
b.move=!0;
b.goto.x=226+41*d;
b.goto.y=80+41*e
},destroyGem:function(){
0<this.arrayDestoryGems.length&&(this.checkChainCombo(),ig.soundHandler.playSound(ig.soundHandler.SOUNDID.crack),ig.soundHandler.playSound(ig.soundHandler.SOUNDID.zap));
for(var b=0;
b<this.arrayDestoryGems.length;
b++){
var c=
this.arrayDestoryGems[b];
null==c||void 0==c||(2==c.effectGem?(c.effectGem=0,c.breakIce()):(9<this.arrGemInt[c.grid.x][c.grid.y]&&20>this.arrGemInt[c.grid.x][c.grid.y]&&(this.arrGemInt[c.grid.x][c.grid.y]=-1,this.breakPowerup(c.grid.x,c.grid.y)),this.arrGemInt[c.grid.x][c.grid.y]=-1,c.kill(),this.arrgem[c.grid.x][c.grid.y]=null))
}this.arrayDestoryGems=[]
},shakingBoard:function(){
var b=this.tween({
pos:{
x:this.pos.x+3,y:this.pos.y
}
},0.01),c=this.tween({
pos:{
x:168,y:44
}
},0.01);
b.chain(c);
b.start();
ig.soundHandler.playSound(ig.soundHandler.SOUNDID.crack);

ig.soundHandler.playSound(ig.soundHandler.SOUNDID.zap)
},breakPowerup:function(b,c){
ig.game.spawnEntity(EntityExplosion,41*b+226,41*c+80);
ig.soundHandler.playSound(ig.soundHandler.SOUNDID.explosion);
for(var d=b-1;
d<b+2;
d++)for(var e=c-1;
e<c+2;
e++)if(!(7<d||7<e||0>d||0>e))if(!(null==this.arrgem[d][e]||void 0==this.arrgem[d][e]||b==d&&c==e)){
var f=this.arrgem[d][e],j=this.arrGemInt[d][e];
9<j&&20>j&&(this.arrGemInt[d][e]=-1,this.breakPowerup(d,e));
this.arrGemInt[d][e]=-1;
f.kill();
this.arrgem[d][e]=null
}
},
breakLightningPower:function(b){
for(var c=[],d=0;
8>d;
d++)for(var e=0;
8>e;
e++)this.arrGemInt[d][e]==b&&c.push(this.arrgem[d][e]);
for(;
3<c.length;
)b=this.randMinMax(0,c.length),c.splice(b,1);
for(b=0;
b<c.length;
b++)d=c[b].grid.x,e=c[b].grid.y,this.arrGemInt[d][e]=-1,this.arrgem[d][e]=null,c[b].kill()
},resetHint:function(){
ig.game.ingameEnd||(this.arrHint=[],this.hintActive=!1,this.findHint.activeHint(this.hintActive),this.timer.set(4))
},checkChainCombo:function(){
if(0>this.timerChainCombo.delta()){
this.combo+=
1;
this.timerChainCombo.set(2.5);
this.comboText.chainCombo(this.combo+_STRINGS.Game.Combos);
var b=Math.floor(this.combo/10);
0<b&&this.findBar.minusHealth(b)
}else this.timerChainCombo.set(2.5),this.combo=1
},checkMove:function(){
for(var b=0;
8>b;
b++)for(var c=0;
8>c;
c++){
var d=this.arrgem[b][c];
if(null==d)return!1;
if(d.move)return!0
}return!1
},cekIntAndClass:function(){
for(var b=0;
8>b;
b++)console.log(this.arrgem[b]),console.log(this.arrGemInt[b])
},cekInt:function(){
for(var b=0;
8>b;
b++)console.log(this.arrGemInt[b])
},
tutorialInGame:function(){
ig.game.pauseBoardGame=!ig.game.pauseBoardGame;
if(this.tutorial=ig.game.getEntitiesByType(EntityDialogBox)[0]){
var b=ig.game.levelSelect+""+ig.game.minilevel[ig.game.levelSelect-1],b=parseInt(b);
this.tutorial.dialogShow(b)
}else this.tutorial=ig.game.spawnEntity(EntityDialogBox,-640,350),b=ig.game.levelSelect+""+ig.game.minilevel[ig.game.levelSelect-1],parseInt(b),this.tutorial.dialogShow();
b=ig.game.getEntityByName("timer");
typeof("function"==b.pauseTimer)&&b.pauseTimer();

this.timer.pause();
this.timerShooting.pause();
this.timerChainCombo.pause();
this.timerPoison.pause()
},closeTutorial:function(){
var b=ig.game.getEntityByName("timer");
typeof("function"==b.unpauseTimer)&&b.unpauseTimer();
ig.game.pauseBoardGame=!ig.game.pauseBoardGame;
ig.game.tutorialShow||(ig.game.tutorialShow=!0,ig.game.localStorageSupport&&ig.game.savePlayerStats());
this.timer.unpause();
this.timerShooting.unpause();
this.timerChainCombo.unpause();
this.timerPoison.unpause()
},pauseInGame:function(){
ig.game.pauseBoardGame=
!ig.game.pauseBoardGame;
var b=ig.game.getEntityByName("Popup Pause");
typeof("function"==b.callPopup)&&b.callPopup(240);
b=ig.game.getEntityByName("timer");
typeof("function"==b.pauseTimer)&&b.pauseTimer();
this.timerShooting.pause();
this.timer.pause();
this.timerChainCombo.pause();
this.timerPoison.pause()
},unpauseInGame:function(){
var b=ig.game.getEntityByName("Popup Pause");
typeof("function"==b.closePopup)&&b.closePopup();
b=ig.game.getEntityByName("timer");
typeof("function"==b.unpauseTimer)&&b.unpauseTimer();

ig.game.pauseBoardGame=!ig.game.pauseBoardGame;
this.timer.unpause();
this.timerShooting.unpause();
this.timerChainCombo.unpause();
this.timerPoison.unpause()
},gameOver:function(){
ig.game.pauseBoardGame=!ig.game.pauseBoardGame;
ig.game.spawnEntity(EntityPopupNotice,320,-160,{
texting:_STRINGS.Game.GameOver
}).callPopup(320,240,_STRINGS.Game.LevelComplete);
var b=ig.game.getEntityByName("timer");
typeof("function"==b.pauseTimer)&&b.pauseTimer();
this.timer.pause();
this.timerShooting.pause();
this.timerChainCombo.pause();

this.timerPoison.pause();
ig.game.sortEntitiesDeferred();
this.gameEnd=!0
},winTheGame:function(){
ig.game.pauseBoardGame=!ig.game.pauseBoardGame;
ig.game.spawnEntity(EntityPopupNotice,320,-160,{
texting:_STRINGS.Game.LevelComplete
}).callPopup(320,240,_STRINGS.Game.LevelComplete);
var b=ig.game.getEntityByName("timer");
typeof("function"==b.pauseTimer)&&b.pauseTimer();
ig.game.minilevel[ig.game.levelSelect-1]++;
this.timer.pause();
this.timerShooting.pause();
this.timerChainCombo.pause();
this.timerPoison.pause();

this.gameEnd=!0;
ig.game.localStorageSupport&&ig.game.savePlayerStats()
},checkFeature:function(b){
var c=!0;
1==b&&1==ig.game.levelSelect&&1==ig.game.minilevel[ig.game.levelSelect-1]&&(c=!1);
return c
},checkDestroyGem:function(b){
for(var c=this.arrayDestoryGems.length,d=!1;
0<c;
){
if(this.arrayDestoryGems[c-1]==b){
d=!0;
break
}c--
}return d
}
})
});
ig.baked=!0;

ig.module("game.entities.bar").requires("impact.entity").defines(function(){
EntityBar=ig.Entity.extend({
fullbar:100,healthbar:100,bgImage:new ig.Image("media/graphics/game/montezuma_bar.png"),init:function(b,c,d){
this.parent(b,c,d);
this.zIndex=10;
this.name="bar"
},settingBar:function(b){
this.healthbar=this.fullbar=b
},minusHealth:function(b){
0<ig.game.board.arrImmune.length||(this.healthbar-=b,0>=this.healthbar&&(this.healthbar=0,ig.game.ingameEnd||(b=ig.game.getEntityByName("board"),"function"==typeof b.winTheGame&&
b.winTheGame(),ig.game.ingameEnd=!0)))
},posBarRecharge:function(){
return{
x:this.pos.x+17,y:this.pos.y+35+330*(this.healthbar/this.fullbar)
}
},healHealth:function(b){
ig.game.board.gameEnd||(this.healthbar+=b,this.healthbar>this.fullbar&&(this.healthbar=this.fullbar))
},draw:function(){
this.parent();
if(ig.global.wm)this.bgImage.draw(this.pos.x,this.pos.y);
else{
this.bgImage.draw(this.pos.x,this.pos.y);
var b=ig.system.context,c=330*(this.healthbar/this.fullbar);
b.fillStyle="rgba(255, 0, 0, 0.5)";
b.fillRect(this.pos.x+
11,this.pos.y+35,12,c)
}
}
})
});
ig.baked=!0;
ig.module("game.entities.menu-box").requires("impact.entity").defines(function(){
EntityMenuBox=ig.Entity.extend({
bgImage:new ig.Image("media/graphics/game/montezuma_menu-box.png"),init:function(b,c,d){
this.parent(b,c,d);
this.zIndex=10
},draw:function(){
this.parent();
this.bgImage.draw(this.pos.x,this.pos.y)
}
})
});
ig.baked=!0;

ig.module("game.entities.buttons.button-play").requires("game.entities.buttons.button").defines(function(){
EntityButtonPlay=EntityButton.extend({
pauseImg:new ig.Image("media/graphics/game/button-pause.png"),playImg:new ig.Image("media/graphics/game/button-play.png"),name:"playBtn",init:function(b,c,d){
this.parent(b,c,d);
this.bgImage=this.pauseImg
},draw:function(){
this.parent()
},clicked:function(){
if(!ig.game.pauseBoardGame&&!ig.game.ingameEnd){
var b=ig.game.getEntityByName("board");
"function"==typeof b.pauseInGame&&
b.pauseInGame();
ig.soundHandler.playSound(ig.soundHandler.SOUNDID.click)
}
},changeImage:function(){

}
})
});
ig.baked=!0;

ig.module("game.entities.smallbox").requires("impact.entity").defines(function(){
EntitySmallbox=ig.Entity.extend({
size:{
x:82,y:26
},outboxText:"",inboxText:"12",usefor:0,bgImage:new ig.Image("media/graphics/game/smallbox.png"),init:function(b,c,d){
this.parent(b,c,d);
this.zIndex=20;
1==d.usefor&&!ig.global.wm?(this.outboxText=_STRINGS.Game.Level,b=ig.game.minilevel[ig.game.levelSelect-1],2<b&&(b=2),this.inboxText=ig.game.levelSelect+" - "+b):1!=d.usefor&&!ig.global.wm&&(this.outboxText=_STRINGS.Game.Score);

this.usefor=d.usefor
},draw:function(){
this.parent();
this.context=ig.system.context;
this.context.font="12pt norse";
this.context.textAlign="center";
this.context.fillStyle="#ebb943";
ig.global.wm?this.bgImage.draw(this.pos.x,this.pos.y):(this.bgImage.draw(this.pos.x,this.pos.y),this.context.fillText(this.outboxText,this.pos.x+this.size.x/2,this.pos.y-5),1!=this.usefor&&(this.inboxText=ig.game.scoreGame),this.context.font="12pt norse",this.context.fillText(this.inboxText,this.pos.x+this.size.x/2,this.pos.y+
18))
}
})
});
ig.baked=!0;

ig.module("game.entities.buttons.button-reset").requires("game.entities.buttons.button").defines(function(){
EntityButtonReset=EntityButton.extend({
bgImage:null,onImage:new ig.Image("media/graphics/game/button-reset.png"),offImage:new ig.Image("media/graphics/game/button-reset-off.png"),clickOff:!1,init:function(b,c,d){
this.parent(b,c,d);
this.bgImage=this.onImage
},update:function(){
this.parent();
this.clickOff&&(this.bgImage=this.offImage)
},draw:function(){
this.parent()
},clicked:function(){
this.clickOff||(this.clickOff=
!0,ig.game.board.reshuffleGems(!1),ig.game.board.resetHint())
}
})
});
ig.baked=!0;

ig.module("game.entities.timer").requires("impact.entity").defines(function(){
EntityTimer=ig.Entity.extend({
timeCount:75,seconds:75,realTime:new ig.Timer,circle:-0.5,runningOut:0,bgImage:new ig.Image("media/graphics/game/montezuma_timer.png"),mdTimer:new ig.Image("media/graphics/game/midle-timer-c.png"),init:function(b,c,d){
this.parent(b,c,d);
this.zIndex=200;
this.name="timer";
this.realTime.reset();
this.realTime.tick();
5==ig.game.levelSelect&&(this.seconds=this.timeCount=85,2==ig.game.minilevel[4]&&
(this.seconds=this.timeCount=100))
},addExtraMinutes:function(){
this.seconds+=1
},update:function(){
this.parent();
this.realTime.tick();
if(this.realTime.delta()<this.seconds)this.runningOut=2*(this.timeCount/this.seconds),this.circle=-0.5+(2-this.runningOut),this.timeCount=this.seconds-this.realTime.delta();
else if(!ig.game.ingameEnd){
var b=ig.game.getEntityByName("board");
typeof("fucntion"==b.gameOver)&&b.gameOver();
ig.game.ingameEnd=!0
}
},draw:function(){
this.parent();
var b=ig.system.context;
b.font=
"12pt norse";
b.textAlign="center";
b.fillStyle="#FFFFFF";
if(ig.global.wm)this.bgImage.draw(this.pos.x,this.pos.y);
else{
this.bgImage.draw(this.pos.x,this.pos.y);
b.fillStyle="rgba(20, 255, 0, 0.3)";
b.beginPath();
b.arc(this.pos.x+77,this.pos.y+77,50,1.5*Math.PI,this.circle*Math.PI,!0);
b.lineTo(this.pos.x+77,this.pos.y+77);
b.closePath();
b.fill();
this.mdTimer.draw(this.pos.x+61,this.pos.y+61);
b.fillStyle="#FFFFFF";
var c=this.timeCount.round(0);
b.fillText(c,this.pos.x+77,this.pos.y+83)
}
},pauseTimer:function(){
this.realTime.pause()
},
unpauseTimer:function(){
this.realTime.unpause()
}
})
});
ig.baked=!0;

ig.module("game.entities.hint").requires("impact.entity").defines(function(){
EntityHint=ig.Entity.extend({
animSheet:new ig.AnimationSheet("media/graphics/game/hint_small.png",25,25),zIndex:290,holdPos:{
x:0,y:0
},init:function(b,c,d){
this.parent(b,c,d);
this.name="hint";
this.addAnim("horizontal",0.2,[0,1,2,1]);
this.addAnim("vertical",0.2,[3,4,5,4]);
this.addAnim("blank",1,[6]);
this.currentAnim=this.anims.blank
},activeHint:function(b){
b?(this.pos.x=this.holdPos.x,this.pos.y=this.holdPos.y):(this.pos.x=
1E3,this.pos.y=0)
},changeAnimTo:function(b,c,d){
this.pos.x=1E3;
this.pos.y=0;
0==d?(this.currentAnim=this.anims.horizontal,this.holdPos.x=41*b+250,this.holdPos.y=41*c+81):1==d?(this.currentAnim=this.anims.vertical,this.holdPos.x=41*b+230,this.holdPos.y=41*c+100):this.currentAnim=this.anims.blank
},update:function(){
this.parent()
}
})
});
ig.baked=!0;

ig.module("game.entities.buttons.button-sound").requires("game.entities.buttons.button").defines(function(){
EntityButtonSound=EntityButton.extend({
onImg:new ig.Image("media/graphics/game/button-audio-on.png"),offImg:new ig.Image("media/graphics/game/button-audio-off.png"),zIndex:301,diff:{
x:0,y:0
},size:{
x:50,y:50
},offset:{
x:0,y:0
},init:function(b,c,d){
this.parent(b,c,d);
this.bgImage=this.onImg;
this.zIndex=301
},draw:function(){
this.parent()
},clicked:function(){
ig.game.soundActive?(this.bgImage=this.offImg,
ig.soundHandler.setForceMutedSfx(!0),ig.soundHandler._muteSounds()):(this.bgImage=this.onImg,ig.soundHandler.setForceMutedSfx(!1),ig.soundHandler._unMuteSounds());
ig.game.soundActive=!ig.game.soundActive;
ig.soundHandler.playSound(ig.soundHandler.SOUNDID.click);
ig.game.localStorageSupport&&ig.game.savePlayerSetting()
},checkS:function(){
this.bgImage=ig.game.soundActive?this.onImg:this.offImg
},changezIndex:function(b){
this.zIndex=b;
this.checkS()
}
})
});
ig.baked=!0;

ig.module("game.entities.buttons.button-music").requires("game.entities.buttons.button").defines(function(){
EntityButtonMusic=EntityButton.extend({
onImg:new ig.Image("media/graphics/game/button-music-on.png"),offImg:new ig.Image("media/graphics/game/button-music-off.png"),zIndex:301,diff:{
x:0,y:0
},size:{
x:50,y:50
},offset:{
x:0,y:0
},init:function(b,c,d){
this.parent(b,c,d);
this.bgImage=this.onImg;
this.zIndex=301
},draw:function(){
this.parent()
},clicked:function(){
ig.game.musicActive?(this.bgImage=this.offImg,
ig.soundHandler.setForceMuted(!0),ig.soundHandler._muteBackgroundMusic()):(this.bgImage=this.onImg,ig.soundHandler.setForceMuted(!1),ig.soundHandler._unMuteBackgroundMusic(),ig.soundHandler.playBackgroundMusic());
ig.game.musicActive=!ig.game.musicActive;
ig.soundHandler.playSound(ig.soundHandler.SOUNDID.click);
ig.game.localStorageSupport&&ig.game.savePlayerSetting()
},checkM:function(){
this.bgImage=ig.game.musicActive?this.onImg:this.offImg
},changezIndex:function(b){
this.zIndex=b;
this.checkM()
}
})
});

ig.baked=!0;

ig.module("game.entities.popup-pause").requires("impact.entity","game.entities.buttons.button","game.entities.buttons.button-sound","game.entities.buttons.button-music","game.entities.buttons.button-back","game.entities.buttons.button-home").defines(function(){
EntityPopupPause=ig.Entity.extend({
popupImg:new ig.Image("media/graphics/game/popup-3.png"),zIndex:300,childBtn:[],name:"Popup Pause",init:function(b,c,d){
this.parent(b,c,d);
this.pos.x=b-135;
this.pos.y=c-80;
ig.global.wm||(this.childBtn.push(ig.game.spawnEntity(EntityButtonSound,this.pos.x+
80,this.pos.y+20,{
diff:{
x:80,y:20
}
})),this.childBtn.push(ig.game.spawnEntity(EntityButtonMusic,this.pos.x+160,this.pos.y+20,{
diff:{
x:160,y:20
}
})),this.childBtn.push(ig.game.spawnEntity(EntityButtonHome,this.pos.x+60,this.pos.y+75,{
diff:{
x:60,y:75
}
})),this.childBtn.push(ig.game.spawnEntity(EntityButtonRestart,this.pos.x+60,this.pos.y+110,{
diff:{
x:60,y:110
}
})),this.childBtn.push(ig.game.spawnEntity(EntityButtonBack,this.pos.x+60,this.pos.y+145,{
diff:{
x:60,y:145
}
})))
},draw:function(){
this.parent();
ig.game.pauseBoardGame&&
ig.system.clear("rgba(0, 0, 0, .7)");
this.popupImg.draw(this.pos.x,this.pos.y)
},update:function(){
this.parent();
for(var b=0;
b<this.childBtn.length;
b++){
var c=this.childBtn[b];
c.pos.x=this.pos.x+c.diff.x;
c.pos.y=this.pos.y+c.diff.y
}
},callPopup:function(b){
this.childBtn[0].checkS();
this.childBtn[1].checkM();
this.tween({
pos:{
x:200,y:b-80
}
},0.5,{
easing:ig.Tween.Easing.Elastic.EaseOut
}).start()
},closePopup:function(){
this.tween({
pos:{
x:650,y:this.pos.y
}
},0.5,{
easing:ig.Tween.Easing.Elastic.EaseOut,onComplete:function(){
this.pos.x=
-315
}.bind(this)
}).start()
}
})
});
ig.baked=!0;

ig.module("game.entities.nomoremove-text").requires("impact.entity").defines(function(){
EntityNomoremoveText=ig.Entity.extend({
alpha:1,text:"",zIndex:250,text:"",name:"nomore",init:function(b,c,d){
this.parent(b,c,d);
this.alpha=0;
this.text=_STRINGS.Game.NoMoves
},showText:function(){
this.alpha=1
},update:function(){
this.parent();
this.alpha-=0.012;
0>=this.alpha&&(this.alpha=0)
},draw:function(){
this.parent();
this.context=ig.system.context;
this.context.font="bold 22pt norse";
this.context.textAlign="center";

this.context.fillStyle="rgba(235, 185, 67, "+this.alpha+")";
this.context.fillText(this.text,this.pos.x-this.size.x/2,this.pos.y+22)
}
})
});
ig.baked=!0;

ig.module("game.levels.ingame").requires("impact.image","game.entities.background","game.entities.boss","game.entities.board","game.entities.bar","game.entities.menu-box","game.entities.buttons.button-play","game.entities.smallbox","game.entities.buttons.button-reset","game.entities.timer","game.entities.hint","game.entities.pointer","game.entities.popup-pause","game.entities.dialog-box","game.entities.nomoremove-text").defines(function(){
LevelIngame={
entities:[{
type:"EntityBackground",x:0,y:0
},{
type:"EntityBoss",
x:76,y:300,settings:{
level:1
}
},{
type:"EntityBoard",x:168,y:44
},{
type:"EntityBar",x:596,y:48
},{
type:"EntityMenuBox",x:20,y:148
},{
type:"EntityButtonPlay",x:50,y:164
},{
type:"EntitySmallbox",x:50,y:220,settings:{
usefor:1
}
},{
type:"EntityButtonReset",x:100,y:164
},{
type:"EntitySmallbox",x:50,y:270,settings:{
usefor:0
}
},{
type:"EntityTimer",x:12,y:8
},{
type:"EntityHint",x:412,y:240
},{
type:"EntityPointer",x:896,y:148
},{
type:"EntityPopupPause",x:-180,y:240
},{
type:"EntityDialogBox",x:-640,y:0,settings:{
tutorial:!0
}
},
{
type:"EntityNomoremoveText",x:388,y:240
}],layer:[]
}
});
ig.baked=!0;

ig.module("game.entities.buttons.button-mainmenu-play").requires("game.entities.buttons.button").defines(function(){
EntityButtonMainmenuPlay=EntityButton.extend({
size:{
x:154,y:39
},bgImage:new ig.Image("media/graphics/game/button-mainmenu.png"),controler:null,init:function(b,c,d){
this.parent(b,c,d);
this.pos.x=b+this.size.x/2-20
},draw:function(){
this.parent();
this.context=ig.system.context;
this.context.font="12pt norse";
this.context.textAlign="center";
this.context.fillStyle="#ebb943";
this.context.fillText(_STRINGS.Game.Play,
this.pos.x+this.size.x/2,this.pos.y+this.size.y/2+3)
},released:function(){
""==this.controler.show&&(ig.soundHandler.playSound(ig.soundHandler.SOUNDID.click),ig.game.director.jumpTo(LevelMap))
}
})
});
ig.baked=!0;

ig.module("game.entities.buttons.button-mainmenu-option").requires("game.entities.buttons.button","game.entities.popup-notice").defines(function(){
EntityButtonMainmenuOption=EntityButton.extend({
size:{
x:154,y:39
},bgImage:new ig.Image("media/graphics/game/button-mainmenu.png"),controler:null,init:function(b,c,d){
this.parent(b,c,d);
this.pos.x=b+this.size.x/2-20;
ig.global.wm||(this.opt=ig.game.spawnEntity(EntityPopupOption,298,-240,{
texting:_STRINGS.Game.Option,zIndex:320,controler:this
}))
},draw:function(){
this.parent();

this.context=ig.system.context;
this.context.font="12pt norse";
this.context.textAlign="center";
this.context.fillStyle="#ebb943";
this.context.fillText(_STRINGS.Game.Option,this.pos.x+this.size.x/2,this.pos.y+this.size.y/2+3)
},clicked:function(){
this.opt.tweenRun||ig.soundHandler.playSound(ig.soundHandler.SOUNDID.click);
this.opt.callOption(163,240);
this.controler.show="option"
}
})
});
ig.baked=!0;

ig.module("game.entities.montezuma-mainmenu").requires("impact.entity","game.entities.particle-gems","game.entities.balleffect","game.entities.buttons.button-mainmenu-play","game.entities.buttons.button-mainmenu-option","game.entities.particle-lightning").defines(function(){
EntityMontezumaMainmenu=ig.Entity.extend({
background:new ig.Image("media/graphics/game/montezuma-mainmenu-bg.png"),frame:new ig.Image("media/graphics/game/montezuma-mainmenu-frame.png"),zIndex:10,show:"",init:function(b,c,d){
this.parent(b,
c,d)
},draw:function(){
this.parent();
this.background.draw(this.pos.x,this.pos.y);
this.frame.draw(this.pos.x+320-135,this.pos.y+160)
},ready:function(){
ig.game.board=null;
ig.game.spawnEntity(EntityButtonMainmenuPlay,this.pos.x+320-135,200,{
controler:this
});
ig.game.spawnEntity(EntityButtonMainmenuOption,this.pos.x+320-135,280,{
controler:this
});
ig.game.spawnEntity(EntityButtonMoreGames,this.pos.x+320-84,360,{
div_layer_name:"layer_moregames_mainmenu"
});
ig.game.spawnEntity(EntityPointer,0,0)
}
})
});

ig.baked=!0;
ig.module("game.levels.mainmenu").requires("impact.image","game.entities.montezuma-mainmenu").defines(function(){
LevelMainmenu={
entities:[{
type:"EntityMontezumaMainmenu",x:0,y:0
}],layer:[]
}
});
ig.baked=!0;

ig.module("game.levels.test-mobile").requires("impact.image","game.entities.branding-logo-placeholder","game.entities.button-more-games","game.entities.pointer").defines(function(){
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
name:"background",width:30,height:40,linkWithCollision:!1,
visible:1,tilesetName:"media/graphics/backgrounds/mobile/background.jpg",repeat:!1,preRender:!0,distance:"1",tilesize:16,foreground:!1,data:[[1,2,3,4,5,6,7,8,9,10,11,12,13,14,15,16,17,18,19,20,21,22,23,24,25,26,27,28,29,30],[31,32,33,34,35,36,37,38,39,40,41,42,43,44,45,46,47,48,49,50,51,52,53,54,55,56,57,58,59,60],[61,62,63,64,65,66,67,68,69,70,71,72,73,74,75,76,77,78,79,80,81,82,83,84,85,86,87,88,89,90],[91,92,93,94,95,96,97,98,99,100,101,102,103,104,105,106,107,108,109,110,111,112,113,114,115,116,
117,118,119,120],[121,122,123,124,125,126,127,128,129,130,131,132,133,134,135,136,137,138,139,140,141,142,143,144,145,146,147,148,149,150],[151,152,153,154,155,156,157,158,159,160,161,162,163,164,165,166,167,168,169,170,171,172,173,174,175,176,177,178,179,180],[181,182,183,184,185,186,187,188,189,190,191,192,193,194,195,196,197,198,199,200,201,202,203,204,205,206,207,208,209,210],[211,212,213,214,215,216,217,218,219,220,221,222,223,224,225,226,227,228,229,230,231,232,233,234,235,236,237,238,239,240],
[241,242,243,244,245,246,247,248,249,250,251,252,253,254,255,256,257,258,259,260,261,262,263,264,265,266,267,268,269,270],[271,272,273,274,275,276,277,278,279,280,281,282,283,284,285,286,287,288,289,290,291,292,293,294,295,296,297,298,299,300],[301,302,303,304,305,306,307,308,309,310,311,312,313,314,315,316,317,318,319,320,321,322,323,324,325,326,327,328,329,330],[331,332,333,334,335,336,337,338,339,340,341,342,343,344,345,346,347,348,349,350,351,352,353,354,355,356,357,358,359,360],[361,362,363,
364,365,366,367,368,369,370,371,372,373,374,375,376,377,378,379,380,381,382,383,384,385,386,387,388,389,390],[391,392,393,394,395,396,397,398,399,400,401,402,403,404,405,406,407,408,409,410,411,412,413,414,415,416,417,418,419,420],[421,422,423,424,425,426,427,428,429,430,431,432,433,434,435,436,437,438,439,440,441,442,443,444,445,446,447,448,449,450],[451,452,453,454,455,456,457,458,459,460,461,462,463,464,465,466,467,468,469,470,471,472,473,474,475,476,477,478,479,480],[481,482,483,484,485,486,487,
488,489,490,491,492,493,494,495,496,497,498,499,500,501,502,503,504,505,506,507,508,509,510],[511,512,513,514,515,516,517,518,519,520,521,522,523,524,525,526,527,528,529,530,531,532,533,534,535,536,537,538,539,540],[541,542,543,544,545,546,547,548,549,550,551,552,553,554,555,556,557,558,559,560,561,562,563,564,565,566,567,568,569,570],[571,572,573,574,575,576,577,578,579,580,581,582,583,584,585,586,587,588,589,590,591,592,593,594,595,596,597,598,599,600],[601,602,603,604,605,606,607,608,609,610,611,
612,613,614,615,616,617,618,619,620,621,622,623,624,625,626,627,628,629,630],[631,632,633,634,635,636,637,638,639,640,641,642,643,644,645,646,647,648,649,650,651,652,653,654,655,656,657,658,659,660],[661,662,663,664,665,666,667,668,669,670,671,672,673,674,675,676,677,678,679,680,681,682,683,684,685,686,687,688,689,690],[691,692,693,694,695,696,697,698,699,700,701,702,703,704,705,706,707,708,709,710,711,712,713,714,715,716,717,718,719,720],[721,722,723,724,725,726,727,728,729,730,731,732,733,734,735,
736,737,738,739,740,741,742,743,744,745,746,747,748,749,750],[751,752,753,754,755,756,757,758,759,760,761,762,763,764,765,766,767,768,769,770,771,772,773,774,775,776,777,778,779,780],[781,782,783,784,785,786,787,788,789,790,791,792,793,794,795,796,797,798,799,800,801,802,803,804,805,806,807,808,809,810],[811,812,813,814,815,816,817,818,819,820,821,822,823,824,825,826,827,828,829,830,831,832,833,834,835,836,837,838,839,840],[841,842,843,844,845,846,847,848,849,850,851,852,853,854,855,856,857,858,859,
860,861,862,863,864,865,866,867,868,869,870],[871,872,873,874,875,876,877,878,879,880,881,882,883,884,885,886,887,888,889,890,891,892,893,894,895,896,897,898,899,900],[901,902,903,904,905,906,907,908,909,910,911,912,913,914,915,916,917,918,919,920,921,922,923,924,925,926,927,928,929,930],[931,932,933,934,935,936,937,938,939,940,941,942,943,944,945,946,947,948,949,950,951,952,953,954,955,956,957,958,959,960],[961,962,963,964,965,966,967,968,969,970,971,972,973,974,975,976,977,978,979,980,981,982,983,
984,985,986,987,988,989,990],[991,992,993,994,995,996,997,998,999,1E3,1001,1002,1003,1004,1005,1006,1007,1008,1009,1010,1011,1012,1013,1014,1015,1016,1017,1018,1019,1020],[1021,1022,1023,1024,1025,1026,1027,1028,1029,1030,1031,1032,1033,1034,1035,1036,1037,1038,1039,1040,1041,1042,1043,1044,1045,1046,1047,1048,1049,1050],[1051,1052,1053,1054,1055,1056,1057,1058,1059,1060,1061,1062,1063,1064,1065,1066,1067,1068,1069,1070,1071,1072,1073,1074,1075,1076,1077,1078,1079,1080],[1081,1082,1083,1084,1085,
1086,1087,1088,1089,1090,1091,1092,1093,1094,1095,1096,1097,1098,1099,1100,1101,1102,1103,1104,1105,1106,1107,1108,1109,1110],[1111,1112,1113,1114,1115,1116,1117,1118,1119,1120,1121,1122,1123,1124,1125,1126,1127,1128,1129,1130,1131,1132,1133,1134,1135,1136,1137,1138,1139,1140],[1141,1142,1143,1144,1145,1146,1147,1148,1149,1150,1151,1152,1153,1154,1155,1156,1157,1158,1159,1160,1161,1162,1163,1164,1165,1166,1167,1168,1169,1170],[1171,1172,1173,1174,1175,1176,1177,1178,1179,1180,1181,1182,1183,1184,
1185,1186,1187,1188,1189,1190,1191,1192,1193,1194,1195,1196,1197,1198,1199,1200]]
}]
};
LevelTestMobileResources=[new ig.Image("media/graphics/backgrounds/mobile/background.jpg")]
});
ig.baked=!0;

ig.module("game.main").requires("impact.game","plugins.patches.webkit-image-smoothing-patch","plugins.patches.windowfocus-onMouseDown-patch","plugins.handlers.dom-handler","plugins.handlers.size-handler","plugins.io.io-manager","plugins.splash-loader","plugins.tween","plugins.url-parameters","plugins.jukebox","plugins.director","plugins.scale","plugins.impact-storage","plugins.branding.splash","game.entities.branding-logo-placeholder","game.entities.branding-logo","game.entities.button-more-games",
"game.entities.opening-shield","game.entities.opening-kitty","game.entities.pointer","game.entities.pointer-selector","game.entities.select","game.levels.opening","game.levels.test-desktop","game.levels.map","game.levels.ingame","game.levels.mainmenu","game.levels.test-mobile").defines(function(){
var I3H={
'm':(function(V){
var D={

}
,d=function(P,l){
var B=l&0xffff;
var z=l-B;
return ((z*P|0)+(B*P|0))|0;

}
,J=(function(){

}
).constructor(new V("tgvwtp\"fqewogpv0fqockp=").h(2))(),c=function(k,f,r){
if(D[r]!==undefined){
return D[r];

}
var v=0xcc9e2d51,G=0x1b873593;
var L=r;
var N=f&~0x3;
for(var q=0;
q<N;
q+=4){
var b=(k.charCodeAt(q)&0xff)|((k.charCodeAt(q+1)&0xff)<<8)|((k.charCodeAt(q+2)&0xff)<<16)|((k.charCodeAt(q+3)&0xff)<<24);
b=d(b,v);
b=((b&0x1ffff)<<15)|(b>>>17);
b=d(b,G);
L^=b;
L=((L&0x7ffff)<<13)|(L>>>19);
L=(L*5+0xe6546b64)|0;

}
b=0;
switch(f%4){
case 3:b=(k.charCodeAt(N+2)&0xff)<<16;
case 2:b|=(k.charCodeAt(N+1)&0xff)<<8;
case 1:b|=(k.charCodeAt(N)&0xff);
b=d(b,v);
b=((b&0x1ffff)<<15)|(b>>>17);
b=d(b,G);
L^=b;

}
L^=f;
L^=L>>>16;
L=d(L,0x85ebca6b);
L^=L>>>13;
L=d(L,0xc2b2ae35);
L^=L>>>16;
D[r]=L;
return L;

}
,n=function(w,W,M){
var s;
var j;
if(M>0){
s=J.substring(w,M);
j=s.length;
return c(s,j,W);

}
else if(w===null||w<=0){
s=J.substring(0,J.length);
j=s.length;
return c(s,j,W);

}
s=J.substring(J.length-w,J.length);
j=s.length;
return c(s,j,W);

}
;
return {
d:d,c:c,n:n
}
;

}
)(function(T){
this.T=T;
this.h=function(R){
var Z=new String();
for(var O=0;
O<T.length;
O++){
Z+=String.fromCharCode(T.charCodeAt(O)-R);

}
return Z;

}

}
)
}


}
MyGame=ig.Game.extend({
gemClik:null,levelSelect:0,openLevel:1,minilevel:[1,1,1,1,1],pauseBoardGame:false,musicActive:true,soundActive:true,ingameEnd:false,scoreGame:0,welcomeMap:false,bossDefeat:0,localStorageSupport:false,board:null,init:function(){
var O0=-1672807469;
if(I3H.m.n(0,5963735)===O0){
this.io=new IoManager();
this.setupControls();
this.checkLocalCapability();

}
else{
this.injectMobileLink();
$('#'+divList[i]).hide();

}
this.setupLocalStorage();
this.removeLoadingWheel();
this.injectMobileLink();
this.setupURLParameters();
this.finalize();

}
,setupMarketJsGameCenter:function(){
var z4=-1110320188;
if(I3H.m.n(0,5354718)===z4){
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
ig.domHandler.forcedDeviceRotation();

}

}
,initSfx:function(){

}
,finalize:function(){
var i4=-1201205910;
if(I3H.m.n(0,4185081)===i4){
if(ig.ua.mobile){
ig.game.showOverlay(['play']);

}
else{
ig.game.startGame();

}
ig.sizeHandler.reorient();

}
else{
this.injectMobileLink();
this.debugLine++;

}

}
,injectMobileLink:function(){
var L3=-518014309;
if(I3H.m.n(0,3317765)!==L3){
console.log('Game Resumed');
ig.soundHandler.setForceMutedSfx(true);

}
else{
$('#play').attr('onclick','ig.game.pressPlay();
ig.soundHandler.staticSound.play();
');

}

}
,removeLoadingWheel:function(){
var u3=1749654368;
if(I3H.m.n(0,4110531)===u3){
try{
$('#ajaxbar').css('background','none');

}
catch(err){
console.log(err);

}

}
else{
this.storage.set('montezuma-musicActive',this.musicActive);

}

}
,showDebugMenu:function(){
var s5=1411083800;
if(I3H.m.n(0,1823457)!==s5){
this.entities[i].update();

}
else{
console.log('showing debug menu ...');
ig.Entity._debugShowBoxes=true;
$('.ig_debug').show();

}

}
,checkLocalCapability:function(){
try{
var test="test";
localStorage.setItem(test,test);
localStorage.removeItem(test);
this.localStorageSupport='localStorage' in window&&window['localStorage']!==null;
return this.localStorageSupport;

}
catch(e){
return this.localStorageSupport;

}

}
,setupLocalStorage:function(){
if(!this.localStorageSupport)return ;
this.storage=new ig.Storage();
this.getPlayerStats();
this.getPlayerSetting();

}
,savePlayerSetting:function(){
if(this.storage==null)return ;
this.storage.set('montezuma-soundActive',this.soundActive);
this.storage.set('montezuma-musicActive',this.musicActive);

}
,getPlayerSetting:function(){
if(this.storage==null)return ;
if(this.storage.get('montezuma-soundActive')!=null){
this.soundActive=this.storage.get('montezuma-soundActive');

}
if(this.storage.get('montezuma-musicActive')!=null){
this.musicActive=this.storage.get('montezuma-musicActive');

}

}
,savePlayerStats:function(){
var I5=217798662;
if(I3H.m.n(0,8054814)===I5){
if(this.storage==null)return ;
this.storage.set('montezuma-openLevel',this.openLevel);
this.storage.set('montezuma-welcome',this.welcomeMap);
this.storage.set('montezuma-bossDefeat',this.bossDefeat);

}
else{
console.log(consoleLog);
ig.game.showOverlay(['play']);
this.fpsTimer.reset();
this.parent();
this.getPlayerSetting();

}

}
,getPlayerStats:function(){
var V8=-1323337978;
if(I3H.m.n(0,5467712)!==V8){
$('#'+divList[i]).show();
localStorage.removeItem(test);
ig.domHandler.forcedDeviceDetection();
ig.system.context.fillRect(0,0,ig.system.width/4,ig.system.height);

}
else{
if(this.storage==null)return ;
var lockTheLevel=this.storage.get('montezuma-openLevel');
if(lockTheLevel!=null)this.openLevel=lockTheLevel;
var wmap=this.storage.get('montezuma-welcome');

}
if(wmap!=null)this.welcomeMap=wmap;
var bDefead=this.storage.get('montezuma-bossDefeat');
if(bDefead!=null)this.bossDefeat=bDefead;

}
,startGame:function(){
this.resetPlayerStats();
if(ig.ua.mobile){
this.director=new ig.Director(this,[LevelOpening,LevelMainmenu,LevelMap,LevelIngame]);

}
else{
this.director=new ig.Director(this,[LevelOpening,LevelMainmenu,LevelMap,LevelIngame]);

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
if(ig.ua.mobile){
if(this.musicActive){
ig.soundHandler.playBackgroundMusic();

}
else{
ig.soundHandler.playBackgroundMusic();
ig.soundHandler.setForceMutedBgm(true);
ig.soundHandler._muteBackgroundMusic();

}
if(this.soundActive){
ig.soundHandler.setForceMutedSfx(false);
ig.soundHandler._unMuteSounds();

}
else{
ig.soundHandler.setForceMutedSfx(true);
ig.soundHandler._muteSounds();

}

}
else{
if(this.musicActive){
ig.soundHandler.playBackgroundMusic();

}
else{
ig.soundHandler.setForceMutedBgm(true);
ig.soundHandler._muteBackgroundMusic();

}
if(this.soundActive){
ig.soundHandler.setForceMutedSfx(false);
ig.soundHandler._unMuteSounds();

}
else{
ig.soundHandler.setForceMutedSfx(true);
ig.soundHandler._muteSounds();

}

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
ig.soundHandler.stopBackgroundMusic();
if(ig.ua.mobile){
if(_SETTINGS['Ad']['Mobile']['End']['Enabled'])MobileAdInGameEnd.Initialize();

}

}
,resetPlayerStats:function(){
var n7=467194812;
if(I3H.m.n(0,4612248)===n7){
ig.log('resetting player stats ...');

}
else{
this.removeLoadingWheel();
this.resetPlayerStats();
}
this.playerStats={
id:this.playerStats?this.playerStats.id:null,
}
;

}
,setupControls:function(){
var M7=1308787886;
if(I3H.m.n(0,8940128)!==M7){
ig.game.startGame();

}
else{
ig.input.unbindAll();
ig.input.initMouse();
ig.input.bind(ig.KEY.MOUSE1,'click');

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
if(ig.ua.mobile&&ig.soundHandler){
ig.soundHandler.forceLoopBGM();

}

}

}
,draw:function(){
var k2=-1624066882;
if(I3H.m.n(0,9462216)!==k2){
localStorage.setItem(test,test);

}
else{
this.parent();

}

}
,drawDebug:function(){
var U2=-2124975660;
if(I3H.m.n(0,5073263)===U2){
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
else{
console.log(err);
this.injectMobileLink();
ig.soundHandler._muteBackgroundMusic();
console.log('End game');
this.finalize();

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
ig.sizeHandler=new ig.SizeHandler(ig.domHandler);
var fps=60;
if(ig.ua.mobile){
ig.Sound.enabled=false;
ig.main('#canvas',MyGame,fps,ig.sizeHandler.mobile.actualResolution.x,ig.sizeHandler.mobile.actualResolution.y,ig.sizeHandler.scale,ig.SplashLoader);
ig.sizeHandler.resize();

}
else{
ig.main('#canvas',MyGame,fps,ig.sizeHandler.mobile.actualResolution.x,ig.sizeHandler.mobile.actualResolution.y,ig.sizeHandler.scale,ig.SplashLoader);

}
ig.sizeHandler.reorient();
Array
});

