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
TUTORIAL:{
STAGE1:"This is the wanted list. Slide left to change the board.",STAGE2:"This is the shop. Buy new upgrades here. Slide right to change the board back.",STAGE3:"Click on the first icon, to challenge with this bandit. ",STAGE4:"Defeat the bandit and you will get the rewards. You can slide left to return to the Wanted List. Click OK to start duel !",STAGE5:"Here's the rule ! Click on the power bar and fire !",STAGE6:"Click on the power bar to select the power of your shot. Be careful, failure to do it will make you miss a shot."
},
"DIALOG-PLAYER":{
"BANDIT-1":"Stop there ! You are under arrest !","BANDIT-2":"Hey you gray hat! It is your bad day to meet me !","BANDIT-3":"Another ? Are you with the gray hat !","BANDIT-4":"Hey red hat , put down your gun ! Who you working for ?","BANDIT-5":"Tell me where is your boss !","BANDIT-6a":"Finally i found you ! Your crimes stop here today !","BANDIT-6b":"Shut up and take my bullet !"
},"DIALOG-BANDIT":{
"BANDIT-1":"Oh no , I can't go to prison !","BANDIT-2":"Out of my way !","BANDIT-3":"So you are the one who arrested our guys ! You will pay for it !",
"BANDIT-4":"I will tell you in another world !","BANDIT-5":"You will never know , Because you will die here today !","BANDIT-6a":"Hi Sheriff, You will never stop me !"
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
function d(b,j,B){
if(B===c&&1===b.nodeType)if(B="data-"+j.replace(sc,"-$1").toLowerCase(),B=b.getAttribute(B),"string"==typeof B){
try{
B="true"===B?!0:"false"===B?!1:"null"===B?null:+B+""===B?+B:tc.test(B)?e.parseJSON(B):B
}catch(d){

}e.data(b,j,B)
}else B=c;
return B
}function f(b){
for(var j in b)if(!("data"===j&&e.isEmptyObject(b[j]))&&"toJSON"!==j)return!1;
return!0
}function g(){
return!1
}function m(){
return!0
}function p(b){
return!b||!b.parentNode||11===b.parentNode.nodeType
}function y(b,
j){
do b=b[j];
while(b&&1!==b.nodeType);
return b
}function q(b,j,c){
j=j||0;
if(e.isFunction(j))return e.grep(b,function(b,v){
return!!j.call(b,v,b)===c
});
if(j.nodeType)return e.grep(b,function(b){
return b===j===c
});
if("string"==typeof j){
var d=e.grep(b,function(b){
return 1===b.nodeType
});
if(uc.test(j))return e.filter(j,d,!c);
j=e.filter(j,d)
}return e.grep(b,function(b){
return 0<=e.inArray(b,j)===c
})
}function x(b){
var j=wb.split("|");
b=b.createDocumentFragment();
if(b.createElement)for(;
j.length;
)b.createElement(j.pop());

return b
}function s(b,j){
if(1===j.nodeType&&e.hasData(b)){
var c,d,t;
d=e._data(b);
var A=e._data(j,d),r=d.events;
if(r)for(c in delete A.handle,A.events={

},r){
d=0;
for(t=r[c].length;
d<t;
d++)e.event.add(j,c,r[c][d])
}A.data&&(A.data=e.extend({

},A.data))
}
}function l(b,j){
var c;
1===j.nodeType&&(j.clearAttributes&&j.clearAttributes(),j.mergeAttributes&&j.mergeAttributes(b),c=j.nodeName.toLowerCase(),"object"===c?(j.parentNode&&(j.outerHTML=b.outerHTML),e.support.html5Clone&&b.innerHTML&&!e.trim(j.innerHTML)&&
(j.innerHTML=b.innerHTML)):"input"===c&&xb.test(b.type)?(j.defaultChecked=j.checked=b.checked,j.value!==b.value&&(j.value=b.value)):"option"===c?j.selected=b.defaultSelected:"input"===c||"textarea"===c?j.defaultValue=b.defaultValue:"script"===c&&j.text!==b.text&&(j.text=b.text),j.removeAttribute(e.expando))
}function n(b){
return"undefined"!=typeof b.getElementsByTagName?b.getElementsByTagName("*"):"undefined"!=typeof b.querySelectorAll?b.querySelectorAll("*"):[]
}function u(b){
xb.test(b.type)&&(b.defaultChecked=
b.checked)
}function D(b,j){
if(j in b)return j;
for(var c=j.charAt(0).toUpperCase()+j.slice(1),d=j,e=yb.length;
e--;
)if(j=yb[e]+c,j in b)return j;
return d
}function N(b,j){
return b=j||b,"none"===e.css(b,"display")||!e.contains(b.ownerDocument,b)
}function F(b,j){
for(var c,d,t=[],A=0,r=b.length;
A<r;
A++)c=b[A],c.style&&(t[A]=e._data(c,"olddisplay"),j?(!t[A]&&"none"===c.style.display&&(c.style.display=""),""===c.style.display&&N(c)&&(t[A]=e._data(c,"olddisplay",P(c.nodeName)))):(d=Q(c,"display"),!t[A]&&"none"!==
d&&e._data(c,"olddisplay",d)));
for(A=0;
A<r;
A++)if(c=b[A],c.style&&(!j||"none"===c.style.display||""===c.style.display))c.style.display=j?t[A]||"":"none";
return b
}function E(b,j,c){
return(b=vc.exec(j))?Math.max(0,b[1]-(c||0))+(b[2]||"px"):j
}function Xa(b,j,c,d){
j=c===(d?"border":"content")?4:"width"===j?1:0;
for(var t=0;
4>j;
j+=2)"margin"===c&&(t+=e.css(b,c+ea[j],!0)),d?("content"===c&&(t-=parseFloat(Q(b,"padding"+ea[j]))||0),"margin"!==c&&(t-=parseFloat(Q(b,"border"+ea[j]+"Width"))||0)):(t+=parseFloat(Q(b,
"padding"+ea[j]))||0,"padding"!==c&&(t+=parseFloat(Q(b,"border"+ea[j]+"Width"))||0));
return t
}function H(b,j,c){
var d="width"===j?b.offsetWidth:b.offsetHeight,t=!0,A=e.support.boxSizing&&"border-box"===e.css(b,"boxSizing");
if(0>=d||null==d){
d=Q(b,j);
if(0>d||null==d)d=b.style[j];
if(ya.test(d))return d;
t=A&&(e.support.boxSizingReliable||d===b.style[j]);
d=parseFloat(d)||0
}return d+Xa(b,j,c||(A?"border":"content"),t)+"px"
}function P(b){
if(Ya[b])return Ya[b];
var j=e("<"+b+">").appendTo(C.body),c=j.css("display");

j.remove();
if("none"===c||""===c){
la=C.body.appendChild(la||e.extend(C.createElement("iframe"),{
frameBorder:0,width:0,height:0
}));
if(!ma||!la.createElement)ma=(la.contentWindow||la.contentDocument).document,ma.write("<!doctype html><html><body>"),ma.close();
j=ma.body.appendChild(ma.createElement(b));
c=Q(j,"display");
C.body.removeChild(la)
}return Ya[b]=c,c
}function M(b,j,c,d){
var t;
if(e.isArray(j))e.each(j,function(j,e){
c||wc.test(b)?d(b,e):M(b+"["+("object"==typeof e?j:"")+"]",e,c,d)
});
else if(!c&&
"object"===e.type(j))for(t in j)M(b+"["+t+"]",j[t],c,d);
else d(b,j)
}function za(b){
return function(j,c){
"string"!=typeof j&&(c=j,j="*");
var d,t,A=j.toLowerCase().split(fa),r=0,f=A.length;
if(e.isFunction(c))for(;
r<f;
r++)d=A[r],(t=/^\+/.test(d))&&(d=d.substr(1)||"*"),d=b[d]=b[d]||[],d[t?"unshift":"push"](c)
}
}function na(b,j,B,d,e,A){
e=e||j.dataTypes[0];
A=A||{

};
A[e]=!0;
var r;
e=b[e];
for(var f=0,l=e?e.length:0,g=b===Za;
f<l&&(g||!r);
f++)r=e[f](j,B,d),"string"==typeof r&&(!g||A[r]?r=c:(j.dataTypes.unshift(r),
r=na(b,j,B,d,r,A)));
return(g||!r)&&!A["*"]&&(r=na(b,j,B,d,"*",A)),r
}function sa(b,j){
var d,z,t=e.ajaxSettings.flatOptions||{

};
for(d in j)j[d]!==c&&((t[d]?b:z||(z={

}))[d]=j[d]);
z&&e.extend(!0,b,z)
}function zb(){
try{
return new b.XMLHttpRequest
}catch(v){

}
}function Ab(){
return setTimeout(function(){
Aa=c
},0),Aa=e.now()
}function Bb(b,j,c){
var d,t=0,A=Ba.length,r=e.Deferred().always(function(){
delete f.elem
}),f=function(){
for(var j=Aa||Ab(),j=Math.max(0,l.startTime+l.duration-j),c=1-(j/l.duration||0),d=
0,B=l.tweens.length;
d<B;
d++)l.tweens[d].run(c);
return r.notifyWith(b,[l,c,j]),1>c&&B?j:(r.resolveWith(b,[l]),!1)
},l=r.promise({
elem:b,props:e.extend({

},j),opts:e.extend(!0,{
specialEasing:{

}
},c),originalProperties:j,originalOptions:c,startTime:Aa||Ab(),duration:c.duration,tweens:[],createTween:function(j,c){
var d=e.Tween(b,l.opts,j,c,l.opts.specialEasing[j]||l.opts.easing);
return l.tweens.push(d),d
},stop:function(j){
for(var c=0,d=j?l.tweens.length:0;
c<d;
c++)l.tweens[c].run(1);
return j?r.resolveWith(b,
[l,j]):r.rejectWith(b,[l,j]),this
}
});
j=l.props;
c=l.opts.specialEasing;
var g,n,m,u;
for(d in j)if(g=e.camelCase(d),n=c[g],m=j[d],e.isArray(m)&&(n=m[1],m=j[d]=m[0]),d!==g&&(j[g]=m,delete j[d]),(u=e.cssHooks[g])&&"expand"in u)for(d in m=u.expand(m),delete j[g],m)d in j||(j[d]=m[d],c[d]=n);
else c[g]=n;
for(;
t<A;
t++)if(d=Ba[t].call(l,b,j,l.opts))return d;
var q=l;
e.each(j,function(b,v){
for(var j=(ta[b]||[]).concat(ta["*"]),c=0,d=j.length;
c<d&&!j[c].call(q,b,v);
c++);

});
return e.isFunction(l.opts.start)&&l.opts.start.call(b,
l),e.fx.timer(e.extend(f,{
anim:l,queue:l.opts.queue,elem:b
})),l.progress(l.opts.progress).done(l.opts.done,l.opts.complete).fail(l.opts.fail).always(l.opts.always)
}function S(b,j,c,d,e){
return new S.prototype.init(b,j,c,d,e)
}function Ca(b,j){
var c,d={
height:b
},e=0;
for(j=j?1:0;
4>e;
e+=2-j)c=ea[e],d["margin"+c]=d["padding"+c]=b;
return j&&(d.opacity=d.width=b),d
}function Cb(b){
return e.isWindow(b)?b:9===b.nodeType?b.defaultView||b.parentWindow:!1
}var Db,Da,C=b.document,yc=b.location,zc=b.navigator,Ac=
b.jQuery,Bc=b.$,Eb=Array.prototype.push,aa=Array.prototype.slice,Fb=Array.prototype.indexOf,Cc=Object.prototype.toString,$a=Object.prototype.hasOwnProperty,ab=String.prototype.trim,e=function(b,j){
return new e.fn.init(b,j,Db)
},Ea=/[\-+]?(?:\d*\.|)\d+(?:[eE][\-+]?\d+|)/.source,Dc=/\S/,fa=/\s+/,Ec=/^[\s\uFEFF\xA0]+|[\s\uFEFF\xA0]+$/g,Fc=/^(?:[^#<]*(<[\w\W]+>)[^>]*$|#([\w\-]*)$)/,Gb=/^<(\w+)\s*\/?>(?:<\/\1>|)$/,Gc=/^[\],:{

}\s]*$/,Hc=/(?:^|:|,)(?:\s*\[)+/g,Ic=/\\(?:["\\\/bfnrt]|u[\da-fA-F]{
4
})/g,Jc=/"[^"\\\r\n]*"|true|false|null|-?(?:\d\d*\.|)\d+(?:[eE][\-+]?\d+|)/g,
Kc=/^-ms-/,Lc=/-([\da-z])/gi,Mc=function(b,j){
return(j+"").toUpperCase()
},Fa=function(){
C.addEventListener?(C.removeEventListener("DOMContentLoaded",Fa,!1),e.ready()):"complete"===C.readyState&&(C.detachEvent("onreadystatechange",Fa),e.ready())
},Hb={

};
e.fn=e.prototype={
constructor:e,init:function(b,j,d){
var z,t;
if(!b)return this;
if(b.nodeType)return this.context=this[0]=b,this.length=1,this;
if("string"==typeof b){
"<"===b.charAt(0)&&">"===b.charAt(b.length-1)&&3<=b.length?z=[null,b,null]:z=Fc.exec(b);

if(z&&(z[1]||!j)){
if(z[1])return j=j instanceof e?j[0]:j,t=j&&j.nodeType?j.ownerDocument||j:C,b=e.parseHTML(z[1],t,!0),Gb.test(z[1])&&e.isPlainObject(j)&&this.attr.call(b,j,!0),e.merge(this,b);
if((j=C.getElementById(z[2]))&&j.parentNode){
if(j.id!==z[2])return d.find(b);
this.length=1;
this[0]=j
}return this.context=C,this.selector=b,this
}return!j||j.jquery?(j||d).find(b):this.constructor(j).find(b)
}return e.isFunction(b)?d.ready(b):(b.selector!==c&&(this.selector=b.selector,this.context=b.context),e.makeArray(b,
this))
},selector:"",jquery:"1.8.2",length:0,size:function(){
return this.length
},toArray:function(){
return aa.call(this)
},get:function(b){
return null==b?this.toArray():0>b?this[this.length+b]:this[b]
},pushStack:function(b,j,c){
b=e.merge(this.constructor(),b);
return b.prevObject=this,b.context=this.context,"find"===j?b.selector=this.selector+(this.selector?" ":"")+c:j&&(b.selector=this.selector+"."+j+"("+c+")"),b
},each:function(b,j){
return e.each(this,b,j)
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
return this.pushStack(aa.apply(this,arguments),"slice",aa.call(arguments).join(","))
},map:function(b){
return this.pushStack(e.map(this,function(j,c){
return b.call(j,c,j)
}))
},end:function(){
return this.prevObject||this.constructor(null)
},push:Eb,sort:[].sort,splice:[].splice
};
e.fn.init.prototype=e.fn;
e.extend=e.fn.extend=function(){
var b,
j,d,z,t,A,r=arguments[0]||{

},l=1,f=arguments.length,g=!1;
"boolean"==typeof r&&(g=r,r=arguments[1]||{

},l=2);
"object"!=typeof r&&!e.isFunction(r)&&(r={

});
for(f===l&&(r=this,--l);
l<f;
l++)if(null!=(b=arguments[l]))for(j in b)d=r[j],z=b[j],r!==z&&(g&&z&&(e.isPlainObject(z)||(t=e.isArray(z)))?(t?(t=!1,A=d&&e.isArray(d)?d:[]):A=d&&e.isPlainObject(d)?d:{

},r[j]=e.extend(g,A,z)):z!==c&&(r[j]=z));
return r
};
e.extend({
noConflict:function(v){
return b.$===e&&(b.$=Bc),v&&b.jQuery===e&&(b.jQuery=Ac),e
},isReady:!1,
readyWait:1,holdReady:function(b){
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
},
type:function(b){
return null==b?String(b):Hb[Cc.call(b)]||"object"
},isPlainObject:function(b){
if(!b||"object"!==e.type(b)||b.nodeType||e.isWindow(b))return!1;
try{
if(b.constructor&&!$a.call(b,"constructor")&&!$a.call(b.constructor.prototype,"isPrototypeOf"))return!1
}catch(j){
return!1
}for(var d in b);
return d===c||$a.call(b,d)
},isEmptyObject:function(b){
for(var j in b)return!1;
return!0
},error:function(b){
throw Error(b);

},parseHTML:function(b,j,c){
var d;
return!b||"string"!=typeof b?null:("boolean"==
typeof j&&(c=j,j=0),j=j||C,(d=Gb.exec(b))?[j.createElement(d[1])]:(d=e.buildFragment([b],j,c?null:[]),e.merge([],(d.cacheable?e.clone(d.fragment):d.fragment).childNodes)))
},parseJSON:function(v){
if(!v||"string"!=typeof v)return null;
v=e.trim(v);
if(b.JSON&&b.JSON.parse)return b.JSON.parse(v);
if(Gc.test(v.replace(Ic,"@").replace(Jc,"]").replace(Hc,"")))return(new Function("return "+v))();
e.error("Invalid JSON: "+v)
},parseXML:function(v){
var j,d;
if(!v||"string"!=typeof v)return null;
try{
b.DOMParser?
(d=new DOMParser,j=d.parseFromString(v,"text/xml")):(j=new ActiveXObject("Microsoft.XMLDOM"),j.async="false",j.loadXML(v))
}catch(z){
j=c
}return(!j||!j.documentElement||j.getElementsByTagName("parsererror").length)&&e.error("Invalid XML: "+v),j
},noop:function(){

},globalEval:function(v){
v&&Dc.test(v)&&(b.execScript||function(v){
b.eval.call(b,v)
})(v)
},camelCase:function(b){
return b.replace(Kc,"ms-").replace(Lc,Mc)
},nodeName:function(b,j){
return b.nodeName&&b.nodeName.toLowerCase()===j.toLowerCase()
},
each:function(b,j,d){
var z,t=0,A=b.length,r=A===c||e.isFunction(b);
if(d)if(r)for(z in b){
if(!1===j.apply(b[z],d))break
}else for(;
t<A&&!1!==j.apply(b[t++],d);
);
else if(r)for(z in b){
if(!1===j.call(b[z],z,b[z]))break
}else for(;
t<A&&!1!==j.call(b[t],t,b[t++]);
);
return b
},trim:ab&&!ab.call("\ufeff\u00a0")?function(b){
return null==b?"":ab.call(b)
}:function(b){
return null==b?"":(b+"").replace(Ec,"")
},makeArray:function(b,j){
var c,d=j||[];
return null!=b&&(c=e.type(b),null==b.length||"string"===c||"function"===
c||"regexp"===c||e.isWindow(b)?Eb.call(d,b):e.merge(d,b)),d
},inArray:function(b,j,c){
var d;
if(j){
if(Fb)return Fb.call(j,b,c);
d=j.length;
for(c=c?0>c?Math.max(0,d+c):c:0;
c<d;
c++)if(c in j&&j[c]===b)return c
}return-1
},merge:function(b,j){
var d=j.length,e=b.length,t=0;
if("number"==typeof d)for(;
t<d;
t++)b[e++]=j[t];
else for(;
j[t]!==c;
)b[e++]=j[t++];
return b.length=e,b
},grep:function(b,j,c){
var d,e=[],A=0,r=b.length;
for(c=!!c;
A<r;
A++)d=!!j(b[A],A),c!==d&&e.push(b[A]);
return e
},map:function(b,j,d){
var z,
t,A=[],r=0,l=b.length;
if(b instanceof e||l!==c&&"number"==typeof l&&(0<l&&b[0]&&b[l-1]||0===l||e.isArray(b)))for(;
r<l;
r++)z=j(b[r],r,d),null!=z&&(A[A.length]=z);
else for(t in b)z=j(b[t],t,d),null!=z&&(A[A.length]=z);
return A.concat.apply([],A)
},guid:1,proxy:function(b,j){
var d,z,t;
return"string"==typeof j&&(d=b[j],j=b,b=d),e.isFunction(b)?(z=aa.call(arguments,2),t=function(){
return b.apply(j,z.concat(aa.call(arguments)))
},t.guid=b.guid=b.guid||e.guid++,t):c
},access:function(b,j,d,z,t,A,r){
var l,f=
null==d,g=0,n=b.length;
if(d&&"object"==typeof d){
for(g in d)e.access(b,j,g,d[g],1,A,z);
t=1
}else if(z!==c){
l=r===c&&e.isFunction(z);
f&&(l?(l=j,j=function(b,v,j){
return l.call(e(b),j)
}):(j.call(b,z),j=null));
if(j)for(;
g<n;
g++)j(b[g],d,l?z.call(b[g],g,j(b[g],d)):z,r);
t=1
}return t?b:f?j.call(b):n?j(b[0],d):A
},now:function(){
return(new Date).getTime()
}
});
e.ready.promise=function(v){
if(!Da)if(Da=e.Deferred(),"complete"===C.readyState)setTimeout(e.ready,1);
else if(C.addEventListener)C.addEventListener("DOMContentLoaded",
Fa,!1),b.addEventListener("load",e.ready,!1);
else{
C.attachEvent("onreadystatechange",Fa);
b.attachEvent("onload",e.ready);
var j=!1;
try{
j=null==b.frameElement&&C.documentElement
}catch(c){

}j&&j.doScroll&&function t(){
if(!e.isReady){
try{
j.doScroll("left")
}catch(b){
return setTimeout(t,50)
}e.ready()
}
}()
}return Da.promise(v)
};
e.each("Boolean Number String Function Array Date RegExp Object".split(" "),function(b,j){
Hb["[object "+j+"]"]=j.toLowerCase()
});
Db=e(C);
var Ib={

};
e.Callbacks=function(b){
var j;
if("string"==
typeof b){
if(!(j=Ib[b])){
j=b;
var d=Ib[j]={

};
j=(e.each(j.split(fa),function(b,v){
d[v]=!0
}),d)
}
}else j=e.extend({

},b);
b=j;
var z,t,A,r,l,f,g=[],n=!b.once&&[],m=function(j){
z=b.memory&&j;
t=!0;
f=r||0;
r=0;
l=g.length;
for(A=!0;
g&&f<l;
f++)if(!1===g[f].apply(j[0],j[1])&&b.stopOnFalse){
z=!1;
break
}A=!1;
g&&(n?n.length&&m(n.shift()):z?g=[]:u.disable())
},u={
add:function(){
if(g){
var j=g.length;
(function xc(j){
e.each(j,function(j,c){
var d=e.type(c);
"function"===d&&(!b.unique||!u.has(c))?g.push(c):c&&c.length&&"string"!==
d&&xc(c)
})
})(arguments);
A?l=g.length:z&&(r=j,m(z))
}return this
},remove:function(){
return g&&e.each(arguments,function(b,v){
for(var j;
-1<(j=e.inArray(v,g,j));
)g.splice(j,1),A&&(j<=l&&l--,j<=f&&f--)
}),this
},has:function(b){
return-1<e.inArray(b,g)
},empty:function(){
return g=[],this
},disable:function(){
return g=n=z=c,this
},disabled:function(){
return!g
},lock:function(){
return n=c,z||u.disable(),this
},locked:function(){
return!n
},fireWith:function(b,v){
return v=v||[],v=[b,v.slice?v.slice():v],g&&(!t||n)&&
(A?n.push(v):m(v)),this
},fire:function(){
return u.fireWith(this,arguments),this
},fired:function(){
return!!t
}
};
return u
};
e.extend({
Deferred:function(b){
var j=[["resolve","done",e.Callbacks("once memory"),"resolved"],["reject","fail",e.Callbacks("once memory"),"rejected"],["notify","progress",e.Callbacks("memory")]],c="pending",d={
state:function(){
return c
},always:function(){
return t.done(arguments).fail(arguments),this
},then:function(){
var b=arguments;
return e.Deferred(function(v){
e.each(j,function(j,
c){
var d=c[0],B=b[j];
t[c[1]](e.isFunction(B)?function(){
var b=B.apply(this,arguments);
b&&e.isFunction(b.promise)?b.promise().done(v.resolve).fail(v.reject).progress(v.notify):v[d+"With"](this===t?v:this,[b])
}:v[d])
});
b=null
}).promise()
},promise:function(b){
return null!=b?e.extend(b,d):d
}
},t={

};
return d.pipe=d.then,e.each(j,function(b,v){
var e=v[2],l=v[3];
d[v[1]]=e.add;
l&&e.add(function(){
c=l
},j[b^1][2].disable,j[2][2].lock);
t[v[0]]=e.fire;
t[v[0]+"With"]=e.fireWith
}),d.promise(t),b&&b.call(t,t),t
},
when:function(b){
var j=0,c=aa.call(arguments),d=c.length,t=1!==d||b&&e.isFunction(b.promise)?d:0,l=1===t?b:e.Deferred(),r=function(b,v,j){
return function(c){
v[b]=this;
j[b]=1<arguments.length?aa.call(arguments):c;
j===f?l.notifyWith(v,j):--t||l.resolveWith(v,j)
}
},f,g,n;
if(1<d){
f=Array(d);
g=Array(d);
for(n=Array(d);
j<d;
j++)c[j]&&e.isFunction(c[j].promise)?c[j].promise().done(r(j,n,c)).fail(l.reject).progress(r(j,g,f)):--t
}return t||l.resolveWith(n,c),l.promise()
}
});
var Nc=e,bb,O,Ga,ga,Ha,Ia,T,ha,Ja,cb,
ua,Jb,K=C.createElement("div");
K.setAttribute("className","t");
K.innerHTML="  <link/><table></table><a href='/a'>a</a><input type='checkbox'/>";
Ga=K.getElementsByTagName("*");
ga=K.getElementsByTagName("a")[0];
ga.style.cssText="top:1px;
float:left;
opacity:.5";
if(!Ga||!Ga.length)bb={

};
else{
Ha=C.createElement("select");
Ia=Ha.appendChild(C.createElement("option"));
T=K.getElementsByTagName("input")[0];
O={
leadingWhitespace:3===K.firstChild.nodeType,tbody:!K.getElementsByTagName("tbody").length,htmlSerialize:!!K.getElementsByTagName("link").length,
style:/top/.test(ga.getAttribute("style")),hrefNormalized:"/a"===ga.getAttribute("href"),opacity:/^0.5/.test(ga.style.opacity),cssFloat:!!ga.style.cssFloat,checkOn:"on"===T.value,optSelected:Ia.selected,getSetAttribute:"t"!==K.className,enctype:!!C.createElement("form").enctype,html5Clone:"<:nav></:nav>"!==C.createElement("nav").cloneNode(!0).outerHTML,boxModel:"CSS1Compat"===C.compatMode,submitBubbles:!0,changeBubbles:!0,focusinBubbles:!1,deleteExpando:!0,noCloneEvent:!0,inlineBlockNeedsLayout:!1,
shrinkWrapBlocks:!1,reliableMarginRight:!0,boxSizingReliable:!0,pixelPosition:!1
};
T.checked=!0;
O.noCloneChecked=T.cloneNode(!0).checked;
Ha.disabled=!0;
O.optDisabled=!Ia.disabled;
try{
delete K.test
}catch(Pd){
O.deleteExpando=!1
}!K.addEventListener&&K.attachEvent&&K.fireEvent&&(K.attachEvent("onclick",Jb=function(){
O.noCloneEvent=!1
}),K.cloneNode(!0).fireEvent("onclick"),K.detachEvent("onclick",Jb));
T=C.createElement("input");
T.value="t";
T.setAttribute("type","radio");
O.radioValue="t"===T.value;
T.setAttribute("checked",
"checked");
T.setAttribute("name","t");
K.appendChild(T);
ha=C.createDocumentFragment();
ha.appendChild(K.lastChild);
O.checkClone=ha.cloneNode(!0).cloneNode(!0).lastChild.checked;
O.appendChecked=T.checked;
ha.removeChild(T);
ha.appendChild(K);
if(K.attachEvent)for(cb in{
submit:!0,change:!0,focusin:!0
})Ja="on"+cb,(ua=Ja in K)||(K.setAttribute(Ja,"return;
"),ua="function"==typeof K[Ja]),O[cb+"Bubbles"]=ua;
bb=(e(function(){
var v,j,c,d,e=C.getElementsByTagName("body")[0];
e&&(v=C.createElement("div"),v.style.cssText=
"visibility:hidden;
border:0;
width:0;
height:0;
position:static;
top:0;
margin-top:1px",e.insertBefore(v,e.firstChild),j=C.createElement("div"),v.appendChild(j),j.innerHTML="<table><tr><td></td><td>t</td></tr></table>",c=j.getElementsByTagName("td"),c[0].style.cssText="padding:0;
margin:0;
border:0;
display:none",ua=0===c[0].offsetHeight,c[0].style.display="",c[1].style.display="none",O.reliableHiddenOffsets=ua&&0===c[0].offsetHeight,j.innerHTML="",j.style.cssText="box-sizing:border-box;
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
O.boxSizing=4===j.offsetWidth,O.doesNotIncludeMarginInBodyOffset=1!==e.offsetTop,b.getComputedStyle&&(O.pixelPosition="1%"!==(b.getComputedStyle(j,null)||{

}).top,O.boxSizingReliable="4px"===(b.getComputedStyle(j,null)||{
width:"4px"
}).width,d=C.createElement("div"),d.style.cssText=j.style.cssText="padding:0;
margin:0;
border:0;
display:block;
overflow:hidden;
",d.style.marginRight=d.style.width="0",j.style.width="1px",j.appendChild(d),O.reliableMarginRight=!parseFloat((b.getComputedStyle(d,null)||{

}).marginRight)),
"undefined"!=typeof j.style.zoom&&(j.innerHTML="",j.style.cssText="padding:0;
margin:0;
border:0;
display:block;
overflow:hidden;
width:1px;
padding:1px;
display:inline;
zoom:1",O.inlineBlockNeedsLayout=3===j.offsetWidth,j.style.display="block",j.style.overflow="visible",j.innerHTML="<div></div>",j.firstChild.style.width="5px",O.shrinkWrapBlocks=3!==j.offsetWidth,v.style.zoom=1),e.removeChild(v))
}),ha.removeChild(K),Ga=ga=Ha=Ia=T=ha=K=null,O)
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
},data:function(b,j,d,z){
if(e.acceptData(b)){
var t,l,r=e.expando,f="string"==typeof j,g=b.nodeType,n=g?e.cache:b,m=g?b[r]:b[r]&&r;
if(m&&n[m]&&(z||n[m].data)||!(f&&d===c)){
m||(g?b[r]=m=e.deletedIds.pop()||e.guid++:m=r);
n[m]||(n[m]={

},
g||(n[m].toJSON=e.noop));
if("object"==typeof j||"function"==typeof j)z?n[m]=e.extend(n[m],j):n[m].data=e.extend(n[m].data,j);
return t=n[m],z||(t.data||(t.data={

}),t=t.data),d!==c&&(t[e.camelCase(j)]=d),f?(l=t[j],null==l&&(l=t[e.camelCase(j)])):l=t,l
}
}
},removeData:function(b,j,c){
if(e.acceptData(b)){
var d,t,l,r=b.nodeType,g=r?e.cache:b,n=r?b[e.expando]:e.expando;
if(g[n]){
if(j&&(d=c?g[n]:g[n].data)){
e.isArray(j)||(j in d?j=[j]:(j=e.camelCase(j),j in d?j=[j]:j=j.split(" ")));
t=0;
for(l=j.length;
t<l;
t++)delete d[j[t]];

if(!(c?f:e.isEmptyObject)(d))return
}if(c||!(delete g[n].data,!f(g[n])))r?e.cleanData([b],!0):e.support.deleteExpando||g!=g.window?delete g[n]:g[n]=null
}
}
},_data:function(b,j,c){
return e.data(b,j,c,!0)
},acceptData:function(b){
var j=b.nodeName&&e.noData[b.nodeName.toLowerCase()];
return!j||!0!==j&&b.getAttribute("classid")===j
}
});
e.fn.extend({
data:function(b,j){
var B,z,t,l,r,f=this[0],g=0,n=null;
if(b===c){
if(this.length&&(n=e.data(f),1===f.nodeType&&!e._data(f,"parsedAttrs"))){
t=f.attributes;
for(r=t.length;
g<
r;
g++)l=t[g].name,l.indexOf("data-")||(l=e.camelCase(l.substring(5)),d(f,l,n[l]));
e._data(f,"parsedAttrs",!0)
}return n
}return"object"==typeof b?this.each(function(){
e.data(this,b)
}):(B=b.split(".",2),B[1]=B[1]?"."+B[1]:"",z=B[1]+"!",e.access(this,function(j){
if(j===c)return n=this.triggerHandler("getData"+z,[B[0]]),n===c&&f&&(n=e.data(f,b),n=d(f,b,n)),n===c&&B[1]?this.data(B[0]):n;
B[1]=j;
this.each(function(){
var c=e(this);
c.triggerHandler("setData"+z,B);
e.data(this,b,j);
c.triggerHandler("changeData"+
z,B)
})
},null,j,1<arguments.length,null,!1))
},removeData:function(b){
return this.each(function(){
e.removeData(this,b)
})
}
});
e.extend({
queue:function(b,j,c){
var d;
if(b)return j=(j||"fx")+"queue",d=e._data(b,j),c&&(!d||e.isArray(c)?d=e._data(b,j,e.makeArray(c)):d.push(c)),d||[]
},dequeue:function(b,j){
j=j||"fx";
var c=e.queue(b,j),d=c.length,t=c.shift(),l=e._queueHooks(b,j),r=function(){
e.dequeue(b,j)
};
"inprogress"===t&&(t=c.shift(),d--);
t&&("fx"===j&&c.unshift("inprogress"),delete l.stop,t.call(b,r,l));

!d&&l&&l.empty.fire()
},_queueHooks:function(b,j){
var c=j+"queueHooks";
return e._data(b,c)||e._data(b,c,{
empty:e.Callbacks("once memory").add(function(){
e.removeData(b,j+"queue",!0);
e.removeData(b,c,!0)
})
})
}
});
e.fn.extend({
queue:function(b,j){
var d=2;
return"string"!=typeof b&&(j=b,b="fx",d--),arguments.length<d?e.queue(this[0],b):j===c?this:this.each(function(){
var c=e.queue(this,b,j);
e._queueHooks(this,b);
"fx"===b&&"inprogress"!==c[0]&&e.dequeue(this,b)
})
},dequeue:function(b){
return this.each(function(){
e.dequeue(this,
b)
})
},delay:function(b,j){
return b=e.fx?e.fx.speeds[b]||b:b,j=j||"fx",this.queue(j,function(j,c){
var d=setTimeout(j,b);
c.stop=function(){
clearTimeout(d)
}
})
},clearQueue:function(b){
return this.queue(b||"fx",[])
},promise:function(b,j){
var d,z=1,t=e.Deferred(),l=this,r=this.length,f=function(){
--z||t.resolveWith(l,[l])
};
"string"!=typeof b&&(j=b,b=c);
for(b=b||"fx";
r--;
)(d=e._data(l[r],b+"queueHooks"))&&d.empty&&(z++,d.empty.add(f));
return f(),t.promise(j)
}
});
var ba,Kb,Lb,Mb=/[\t\r\n]/g,Oc=/\r/g,Pc=/^(?:button|input)$/i,
Qc=/^(?:button|input|object|select|textarea)$/i,Rc=/^a(?:rea|)$/i,Nb=/^(?:autofocus|autoplay|async|checked|controls|defer|disabled|hidden|loop|multiple|open|readonly|required|scoped|selected)$/i,Ob=e.support.getSetAttribute;
e.fn.extend({
attr:function(b,j){
return e.access(this,e.attr,b,j,1<arguments.length)
},removeAttr:function(b){
return this.each(function(){
e.removeAttr(this,b)
})
},prop:function(b,j){
return e.access(this,e.prop,b,j,1<arguments.length)
},removeProp:function(b){
return b=e.propFix[b]||
b,this.each(function(){
try{
this[b]=c,delete this[b]
}catch(j){

}
})
},addClass:function(b){
var j,c,d,t,l,r,f;
if(e.isFunction(b))return this.each(function(j){
e(this).addClass(b.call(this,j,this.className))
});
if(b&&"string"==typeof b){
j=b.split(fa);
c=0;
for(d=this.length;
c<d;
c++)if(t=this[c],1===t.nodeType)if(!t.className&&1===j.length)t.className=b;
else{
l=" "+t.className+" ";
r=0;
for(f=j.length;
r<f;
r++)0>l.indexOf(" "+j[r]+" ")&&(l+=j[r]+" ");
t.className=e.trim(l)
}
}return this
},removeClass:function(b){
var j,
d,z,t,l,r,f;
if(e.isFunction(b))return this.each(function(j){
e(this).removeClass(b.call(this,j,this.className))
});
if(b&&"string"==typeof b||b===c){
j=(b||"").split(fa);
r=0;
for(f=this.length;
r<f;
r++)if(z=this[r],1===z.nodeType&&z.className){
d=(" "+z.className+" ").replace(Mb," ");
t=0;
for(l=j.length;
t<l;
t++)for(;
0<=d.indexOf(" "+j[t]+" ");
)d=d.replace(" "+j[t]+" "," ");
z.className=b?e.trim(d):""
}
}return this
},toggleClass:function(b,j){
var c=typeof b,d="boolean"==typeof j;
return e.isFunction(b)?this.each(function(c){
e(this).toggleClass(b.call(this,
c,this.className,j),j)
}):this.each(function(){
if("string"===c)for(var t,l=0,r=e(this),f=j,g=b.split(fa);
t=g[l++];
)f=d?f:!r.hasClass(t),r[f?"addClass":"removeClass"](t);
else if("undefined"===c||"boolean"===c)this.className&&e._data(this,"__className__",this.className),this.className=this.className||!1===b?"":e._data(this,"__className__")||""
})
},hasClass:function(b){
b=" "+b+" ";
for(var j=0,c=this.length;
j<c;
j++)if(1===this[j].nodeType&&0<=(" "+this[j].className+" ").replace(Mb," ").indexOf(b))return!0;

return!1
},val:function(b){
var j,d,z,t=this[0];
if(arguments.length)return z=e.isFunction(b),this.each(function(d){
var B,t=e(this);
if(1===this.nodeType&&(z?B=b.call(this,d,t.val()):B=b,null==B?B="":"number"==typeof B?B+="":e.isArray(B)&&(B=e.map(B,function(b){
return null==b?"":b+""
})),j=e.valHooks[this.type]||e.valHooks[this.nodeName.toLowerCase()],!j||!("set"in j)||j.set(this,B,"value")===c))this.value=B
});
if(t)return j=e.valHooks[t.type]||e.valHooks[t.nodeName.toLowerCase()],j&&"get"in j&&(d=j.get(t,
"value"))!==c?d:(d=t.value,"string"==typeof d?d.replace(Oc,""):null==d?"":d)
}
});
e.extend({
valHooks:{
option:{
get:function(b){
var j=b.attributes.value;
return!j||j.specified?b.value:b.text
}
},select:{
get:function(b){
var j,c,d=b.selectedIndex,t=[],l=b.options,r="select-one"===b.type;
if(0>d)return null;
b=r?d:0;
for(c=r?d+1:l.length;
b<c;
b++)if(j=l[b],j.selected&&(e.support.optDisabled?!j.disabled:null===j.getAttribute("disabled"))&&(!j.parentNode.disabled||!e.nodeName(j.parentNode,"optgroup"))){
j=e(j).val();

if(r)return j;
t.push(j)
}return r&&!t.length&&l.length?e(l[d]).val():t
},set:function(b,j){
var c=e.makeArray(j);
return e(b).find("option").each(function(){
this.selected=0<=e.inArray(e(this).val(),c)
}),c.length||(b.selectedIndex=-1),c
}
}
},attrFn:{

},attr:function(b,j,d,z){
var t,l,r=b.nodeType;
if(b&&!(3===r||8===r||2===r)){
if(z&&e.isFunction(e.fn[j]))return e(b)[j](d);
if("undefined"==typeof b.getAttribute)return e.prop(b,j,d);
(z=1!==r||!e.isXMLDoc(b))&&(j=j.toLowerCase(),l=e.attrHooks[j]||(Nb.test(j)?Kb:
ba));
if(d!==c){
if(null===d){
e.removeAttr(b,j);
return
}return l&&"set"in l&&z&&(t=l.set(b,d,j))!==c?t:(b.setAttribute(j,d+""),d)
}return l&&"get"in l&&z&&null!==(t=l.get(b,j))?t:(t=b.getAttribute(j),null===t?c:t)
}
},removeAttr:function(b,j){
var c,d,l,f,r=0;
if(j&&1===b.nodeType)for(d=j.split(fa);
r<d.length;
r++)(l=d[r])&&(c=e.propFix[l]||l,f=Nb.test(l),f||e.attr(b,l,""),b.removeAttribute(Ob?l:c),f&&c in b&&(b[c]=!1))
},attrHooks:{
type:{
set:function(b,c){
if(Pc.test(b.nodeName)&&b.parentNode)e.error("type property can't be changed");

else if(!e.support.radioValue&&"radio"===c&&e.nodeName(b,"input")){
var d=b.value;
return b.setAttribute("type",c),d&&(b.value=d),c
}
}
},value:{
get:function(b,c){
return ba&&e.nodeName(b,"button")?ba.get(b,c):c in b?b.value:null
},set:function(b,c,d){
if(ba&&e.nodeName(b,"button"))return ba.set(b,c,d);
b.value=c
}
}
},propFix:{
tabindex:"tabIndex",readonly:"readOnly","for":"htmlFor","class":"className",maxlength:"maxLength",cellspacing:"cellSpacing",cellpadding:"cellPadding",rowspan:"rowSpan",colspan:"colSpan",
usemap:"useMap",frameborder:"frameBorder",contenteditable:"contentEditable"
},prop:function(b,j,d){
var z,l,f,r=b.nodeType;
if(b&&!(3===r||8===r||2===r))return f=1!==r||!e.isXMLDoc(b),f&&(j=e.propFix[j]||j,l=e.propHooks[j]),d!==c?l&&"set"in l&&(z=l.set(b,d,j))!==c?z:b[j]=d:l&&"get"in l&&null!==(z=l.get(b,j))?z:b[j]
},propHooks:{
tabIndex:{
get:function(b){
var j=b.getAttributeNode("tabindex");
return j&&j.specified?parseInt(j.value,10):Qc.test(b.nodeName)||Rc.test(b.nodeName)&&b.href?0:c
}
}
}
});
Kb={
get:function(b,
j){
var d,z=e.prop(b,j);
return!0===z||"boolean"!=typeof z&&(d=b.getAttributeNode(j))&&!1!==d.nodeValue?j.toLowerCase():c
},set:function(b,c,d){
var z;
return!1===c?e.removeAttr(b,d):(z=e.propFix[d]||d,z in b&&(b[z]=!0),b.setAttribute(d,d.toLowerCase())),d
}
};
Ob||(Lb={
name:!0,id:!0,coords:!0
},ba=e.valHooks.button={
get:function(b,j){
var d;
return d=b.getAttributeNode(j),d&&(Lb[j]?""!==d.value:d.specified)?d.value:c
},set:function(b,c,d){
var e=b.getAttributeNode(d);
return e||(e=C.createAttribute(d),b.setAttributeNode(e)),
e.value=c+""
}
},e.each(["width","height"],function(b,c){
e.attrHooks[c]=e.extend(e.attrHooks[c],{
set:function(b,v){
if(""===v)return b.setAttribute(c,"auto"),v
}
})
}),e.attrHooks.contenteditable={
get:ba.get,set:function(b,c,d){
""===c&&(c="false");
ba.set(b,c,d)
}
});
e.support.hrefNormalized||e.each(["href","src","width","height"],function(b,j){
e.attrHooks[j]=e.extend(e.attrHooks[j],{
get:function(b){
b=b.getAttribute(j,2);
return null===b?c:b
}
})
});
e.support.style||(e.attrHooks.style={
get:function(b){
return b.style.cssText.toLowerCase()||
c
},set:function(b,c){
return b.style.cssText=c+""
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
set:function(b,c){
if(e.isArray(c))return b.checked=0<=e.inArray(e(b).val(),c)
}
})
});
var db=/^(?:textarea|input|select)$/i,Pb=/^([^\.]*|)(?:\.(.+)|)$/,Sc=/(?:^|\s)hover(\.\S+|)\b/,Tc=/^key/,Uc=/^(?:mouse|contextmenu)|click/,Qb=/^(?:focusinfocus|focusoutblur)$/,Rb=function(b){
return e.event.special.hover?b:b.replace(Sc,"mouseenter$1 mouseleave$1")
};
e.event={
add:function(b,j,d,z,l){
var f,r,g,n,m,u,q,x,p;
if(!(3===b.nodeType||8===b.nodeType||!j||!d||!(f=e._data(b)))){
d.handler&&(q=d,d=q.handler,l=q.selector);

d.guid||(d.guid=e.guid++);
(g=f.events)||(f.events=g={

});
(r=f.handle)||(f.handle=r=function(b){
return"undefined"!=typeof e&&(!b||e.event.triggered!==b.type)?e.event.dispatch.apply(r.elem,arguments):c
},r.elem=b);
j=e.trim(Rb(j)).split(" ");
for(f=0;
f<j.length;
f++){
n=Pb.exec(j[f])||[];
m=n[1];
u=(n[2]||"").split(".").sort();
p=e.event.special[m]||{

};
m=(l?p.delegateType:p.bindType)||m;
p=e.event.special[m]||{

};
n=e.extend({
type:m,origType:n[1],data:z,handler:d,guid:d.guid,selector:l,needsContext:l&&e.expr.match.needsContext.test(l),
namespace:u.join(".")
},q);
x=g[m];
if(!x&&(x=g[m]=[],x.delegateCount=0,!p.setup||!1===p.setup.call(b,z,u,r)))b.addEventListener?b.addEventListener(m,r,!1):b.attachEvent&&b.attachEvent("on"+m,r);
p.add&&(p.add.call(b,n),n.handler.guid||(n.handler.guid=d.guid));
l?x.splice(x.delegateCount++,0,n):x.push(n);
e.event.global[m]=!0
}b=null
}
},global:{

},remove:function(b,c,d,l,t){
var f,r,g,n,m,u,q,x,p,D,s=e.hasData(b)&&e._data(b);
if(s&&(q=s.events)){
c=e.trim(Rb(c||"")).split(" ");
for(f=0;
f<c.length;
f++)if(r=Pb.exec(c[f])||
[],g=n=r[1],r=r[2],g){
x=e.event.special[g]||{

};
g=(l?x.delegateType:x.bindType)||g;
p=q[g]||[];
m=p.length;
r=r?RegExp("(^|\\.)"+r.split(".").sort().join("\\.(?:.*\\.|)")+"(\\.|$)"):null;
for(u=0;
u<p.length;
u++)D=p[u],(t||n===D.origType)&&(!d||d.guid===D.guid)&&(!r||r.test(D.namespace))&&(!l||l===D.selector||"**"===l&&D.selector)&&(p.splice(u--,1),D.selector&&p.delegateCount--,x.remove&&x.remove.call(b,D));
0===p.length&&m!==p.length&&((!x.teardown||!1===x.teardown.call(b,r,s.handle))&&e.removeEvent(b,
g,s.handle),delete q[g])
}else for(g in q)e.event.remove(b,g+c[f],d,l,!0);
e.isEmptyObject(q)&&(delete s.handle,e.removeData(b,"events",!0))
}
},customEvent:{
getData:!0,setData:!0,changeData:!0
},trigger:function(v,j,d,l){
if(!d||3!==d.nodeType&&8!==d.nodeType){
var t,f,r,g,n,m,u,q=v.type||v;
g=[];
if(!Qb.test(q+e.event.triggered)&&(0<=q.indexOf("!")&&(q=q.slice(0,-1),t=!0),0<=q.indexOf(".")&&(g=q.split("."),q=g.shift(),g.sort()),d&&!e.event.customEvent[q]||e.event.global[q]))if(v="object"==typeof v?v[e.expando]?
v:new e.Event(q,v):new e.Event(q),v.type=q,v.isTrigger=!0,v.exclusive=t,v.namespace=g.join("."),v.namespace_re=v.namespace?RegExp("(^|\\.)"+g.join("\\.(?:.*\\.|)")+"(\\.|$)"):null,g=0>q.indexOf(":")?"on"+q:"",d){
if(v.result=c,v.target||(v.target=d),j=null!=j?e.makeArray(j):[],j.unshift(v),n=e.event.special[q]||{

},!(n.trigger&&!1===n.trigger.apply(d,j))){
u=[[d,n.bindType||q]];
if(!l&&!n.noBubble&&!e.isWindow(d)){
f=n.delegateType||q;
t=Qb.test(f+q)?d:d.parentNode;
for(r=d;
t;
t=t.parentNode)u.push([t,f]),
r=t;
r===(d.ownerDocument||C)&&u.push([r.defaultView||r.parentWindow||b,f])
}for(f=0;
f<u.length&&!v.isPropagationStopped();
f++)t=u[f][0],v.type=u[f][1],(m=(e._data(t,"events")||{

})[v.type]&&e._data(t,"handle"))&&m.apply(t,j),(m=g&&t[g])&&e.acceptData(t)&&m.apply&&!1===m.apply(t,j)&&v.preventDefault();
return v.type=q,!l&&!v.isDefaultPrevented()&&(!n._default||!1===n._default.apply(d.ownerDocument,j))&&("click"!==q||!e.nodeName(d,"a"))&&e.acceptData(d)&&g&&d[q]&&("focus"!==q&&"blur"!==q||0!==v.target.offsetWidth)&&
!e.isWindow(d)&&(r=d[g],r&&(d[g]=null),e.event.triggered=q,d[q](),e.event.triggered=c,r&&(d[g]=r)),v.result
}
}else for(f in d=e.cache,d)d[f].events&&d[f].events[q]&&e.event.trigger(v,j,d[f].handle.elem,!0)
}
},dispatch:function(v){
v=e.event.fix(v||b.event);
var j,d,l,f,g,r,n=(e._data(this,"events")||{

})[v.type]||[],m=n.delegateCount,u=aa.call(arguments),q=!v.exclusive&&!v.namespace,x=e.event.special[v.type]||{

},p=[];
u[0]=v;
v.delegateTarget=this;
if(!(x.preDispatch&&!1===x.preDispatch.call(this,v))){
if(m&&
(!v.button||"click"!==v.type))for(d=v.target;
d!=this;
d=d.parentNode||this)if(!0!==d.disabled||"click"!==v.type){
f={

};
g=[];
for(j=0;
j<m;
j++)l=n[j],r=l.selector,f[r]===c&&(f[r]=l.needsContext?0<=e(r,this).index(d):e.find(r,this,null,[d]).length),f[r]&&g.push(l);
g.length&&p.push({
elem:d,matches:g
})
}n.length>m&&p.push({
elem:this,matches:n.slice(m)
});
for(j=0;
j<p.length&&!v.isPropagationStopped();
j++){
f=p[j];
v.currentTarget=f.elem;
for(d=0;
d<f.matches.length&&!v.isImmediatePropagationStopped();
d++)if(l=f.matches[d],
q||!v.namespace&&!l.namespace||v.namespace_re&&v.namespace_re.test(l.namespace))v.data=l.data,v.handleObj=l,l=((e.event.special[l.origType]||{

}).handle||l.handler).apply(f.elem,u),l!==c&&(v.result=l,!1===l&&(v.preventDefault(),v.stopPropagation()))
}return x.postDispatch&&x.postDispatch.call(this,v),v.result
}
},props:"attrChange attrName relatedNode srcElement altKey bubbles cancelable ctrlKey currentTarget eventPhase metaKey relatedTarget shiftKey target timeStamp view which".split(" "),fixHooks:{

},
keyHooks:{
props:["char","charCode","key","keyCode"],filter:function(b,c){
return null==b.which&&(b.which=null!=c.charCode?c.charCode:c.keyCode),b
}
},mouseHooks:{
props:"button buttons clientX clientY fromElement offsetX offsetY pageX pageY screenX screenY toElement".split(" "),filter:function(b,j){
var d,e,l,f=j.button,r=j.fromElement;
return null==b.pageX&&null!=j.clientX&&(d=b.target.ownerDocument||C,e=d.documentElement,l=d.body,b.pageX=j.clientX+(e&&e.scrollLeft||l&&l.scrollLeft||0)-(e&&e.clientLeft||
l&&l.clientLeft||0),b.pageY=j.clientY+(e&&e.scrollTop||l&&l.scrollTop||0)-(e&&e.clientTop||l&&l.clientTop||0)),!b.relatedTarget&&r&&(b.relatedTarget=r===b.target?j.toElement:r),!b.which&&f!==c&&(b.which=f&1?1:f&2?3:f&4?2:0),b
}
},fix:function(b){
if(b[e.expando])return b;
var c,d,l=b,f=e.event.fixHooks[b.type]||{

},g=f.props?this.props.concat(f.props):this.props;
b=e.Event(l);
for(c=g.length;
c;
)d=g[--c],b[d]=l[d];
return b.target||(b.target=l.srcElement||C),3===b.target.nodeType&&(b.target=b.target.parentNode),
b.metaKey=!!b.metaKey,f.filter?f.filter(b,l):b
},special:{
load:{
noBubble:!0
},focus:{
delegateType:"focusin"
},blur:{
delegateType:"focusout"
},beforeunload:{
setup:function(b,c,d){
e.isWindow(this)&&(this.onbeforeunload=d)
},teardown:function(b,c){
this.onbeforeunload===c&&(this.onbeforeunload=null)
}
}
},simulate:function(b,c,d,l){
b=e.extend(new e.Event,d,{
type:b,isSimulated:!0,originalEvent:{

}
});
l?e.event.trigger(b,null,c):e.event.dispatch.call(c,b);
b.isDefaultPrevented()&&d.preventDefault()
}
};
e.event.handle=
e.event.dispatch;
e.removeEvent=C.removeEventListener?function(b,c,d){
b.removeEventListener&&b.removeEventListener(c,d,!1)
}:function(b,c,d){
c="on"+c;
b.detachEvent&&("undefined"==typeof b[c]&&(b[c]=null),b.detachEvent(c,d))
};
e.Event=function(b,c){
if(this instanceof e.Event)b&&b.type?(this.originalEvent=b,this.type=b.type,this.isDefaultPrevented=b.defaultPrevented||!1===b.returnValue||b.getPreventDefault&&b.getPreventDefault()?m:g):this.type=b,c&&e.extend(this,c),this.timeStamp=b&&b.timeStamp||e.now(),
this[e.expando]=!0;
else return new e.Event(b,c)
};
e.Event.prototype={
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

e.each({
mouseenter:"mouseover",mouseleave:"mouseout"
},function(b,c){
e.event.special[b]={
delegateType:c,bindType:c,handle:function(b){
var d,v=b.relatedTarget,l=b.handleObj;
if(!v||v!==this&&!e.contains(this,v))b.type=l.origType,d=l.handler.apply(this,arguments),b.type=c;
return d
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
var c=b.target;
if(this!==c||b.isSimulated||b.isTrigger||"radio"!==c.type&&"checkbox"!==c.type)return b.handleObj.handler.apply(this,arguments)
},teardown:function(){
return e.event.remove(this,"._change"),!db.test(this.nodeName)
}
});
e.support.focusinBubbles||e.each({
focus:"focusin",blur:"focusout"
},function(b,c){
var d=0,l=function(b){
e.event.simulate(c,b.target,e.event.fix(b),!0)
};
e.event.special[c]=
{
setup:function(){
0===d++&&C.addEventListener(b,l,!0)
},teardown:function(){
0===--d&&C.removeEventListener(b,l,!0)
}
}
});
e.fn.extend({
on:function(b,j,d,l,f){
var n,r;
if("object"==typeof b){
"string"!=typeof j&&(d=d||j,j=c);
for(r in b)this.on(r,j,d,b[r],f);
return this
}null==d&&null==l?(l=j,d=j=c):null==l&&("string"==typeof j?(l=d,d=c):(l=d,d=j,j=c));
if(!1===l)l=g;
else if(!l)return this;
return 1===f&&(n=l,l=function(b){
return e().off(b),n.apply(this,arguments)
},l.guid=n.guid||(n.guid=e.guid++)),this.each(function(){
e.event.add(this,
b,l,d,j)
})
},one:function(b,c,d,e){
return this.on(b,c,d,e,1)
},off:function(b,d,l){
var f,t;
if(b&&b.preventDefault&&b.handleObj)return f=b.handleObj,e(b.delegateTarget).off(f.namespace?f.origType+"."+f.namespace:f.origType,f.selector,f.handler),this;
if("object"==typeof b){
for(t in b)this.off(t,d,b[t]);
return this
}if(!1===d||"function"==typeof d)l=d,d=c;
return!1===l&&(l=g),this.each(function(){
e.event.remove(this,b,l,d)
})
},bind:function(b,c,d){
return this.on(b,null,c,d)
},unbind:function(b,c){
return this.off(b,
null,c)
},live:function(b,c,d){
return e(this.context).on(b,this.selector,c,d),this
},die:function(b,c){
return e(this.context).off(b,this.selector||"**",c),this
},delegate:function(b,c,d,e){
return this.on(c,b,d,e)
},undelegate:function(b,c,d){
return 1===arguments.length?this.off(b,"**"):this.off(c,b||"**",d)
},trigger:function(b,c){
return this.each(function(){
e.event.trigger(b,c,this)
})
},triggerHandler:function(b,c){
if(this[0])return e.event.trigger(b,c,this[0],!0)
},toggle:function(b){
var c=arguments,d=
b.guid||e.guid++,l=0,f=function(d){
var B=(e._data(this,"lastToggle"+b.guid)||0)%l;
return e._data(this,"lastToggle"+b.guid,B+1),d.preventDefault(),c[B].apply(this,arguments)||!1
};
for(f.guid=d;
l<c.length;
)c[l++].guid=d;
return this.click(f)
},hover:function(b,c){
return this.mouseenter(b).mouseleave(c||b)
}
});
e.each("blur focus focusin focusout load resize scroll unload click dblclick mousedown mouseup mousemove mouseover mouseout mouseenter mouseleave change select submit keydown keypress keyup error contextmenu".split(" "),
function(b,c){
e.fn[c]=function(b,d){
return null==d&&(d=b,b=null),0<arguments.length?this.on(c,null,b,d):this.trigger(c)
};
Tc.test(c)&&(e.event.fixHooks[c]=e.event.keyHooks);
Uc.test(c)&&(e.event.fixHooks[c]=e.event.mouseHooks)
});
var Vc=b,G=function(b,c,d,e){
d=d||[];
c=c||X;
var l,f,r,g,n=c.nodeType;
if(!b||"string"!=typeof b)return d;
if(1!==n&&9!==n)return[];
r=Ka(c);
if(!r&&!e&&(l=Wc.exec(b)))if(g=l[1])if(9===n){
f=c.getElementById(g);
if(!f||!f.parentNode)return d;
if(f.id===g)return d.push(f),d
}else{
if(c.ownerDocument&&
(f=c.ownerDocument.getElementById(g))&&Sb(c,f)&&f.id===g)return d.push(f),d
}else{
if(l[2])return oa.apply(d,pa.call(c.getElementsByTagName(b),0)),d;
if((g=l[3])&&Tb&&c.getElementsByClassName)return oa.apply(d,pa.call(c.getElementsByClassName(g),0)),d
}return eb(b.replace(La,"$1"),c,d,e,r)
},va=function(b){
return function(c){
return"input"===c.nodeName.toLowerCase()&&c.type===b
}
},Ub=function(b){
return function(c){
var d=c.nodeName.toLowerCase();
return("input"===d||"button"===d)&&c.type===b
}
},ia=function(b){
return Y(function(c){
return c=
+c,Y(function(d,e){
for(var l,f=b([],d.length,c),r=f.length;
r--;
)d[l=f[r]]&&(d[l]=!(e[l]=d[l]))
})
})
},Ma=function(b,c,d){
if(b===c)return d;
for(b=b.nextSibling;
b;
){
if(b===c)return-1;
b=b.nextSibling
}return 1
},Oa=function(b,c){
var d,e,l,f,r,g,n;
if(r=Vb[I][b])return c?0:r.slice(0);
r=b;
g=[];
for(n=L.preFilter;
r;
){
if(!d||(e=Xc.exec(r)))e&&(r=r.slice(e[0].length)),g.push(l=[]);
d=!1;
if(e=Yc.exec(r))l.push(d=new Wb(e.shift())),r=r.slice(d.length),d.type=e[0].replace(La," ");
for(f in L.filter)(e=Na[f].exec(r))&&
(!n[f]||(e=n[f](e,X,!0)))&&(l.push(d=new Wb(e.shift())),r=r.slice(d.length),d.type=f,d.matches=e);
if(!d)break
}return c?r.length:r?G.error(b):Vb(b,g).slice(0)
},gb=function(b,c,d){
var e=c.dir,l=d&&"parentNode"===c.dir,f=Zc++;
return c.first?function(c,d,j){
for(;
c=c[e];
)if(l||1===c.nodeType)return b(c,d,j)
}:function(c,d,j){
if(j)for(;
c=c[e];
){
if((l||1===c.nodeType)&&b(c,d,j))return c
}else for(var B,g=wa+" "+f+" ",n=g+fb;
c=c[e];
)if(l||1===c.nodeType){
if((B=c[I])===n)return c.sizset;
if("string"==typeof B&&
0===B.indexOf(g)){
if(c.sizset)return c
}else{
c[I]=n;
if(b(c,d,j))return c.sizset=!0,c;
c.sizset=!1
}
}
}
},hb=function(b){
return 1<b.length?function(c,d,e){
for(var l=b.length;
l--;
)if(!b[l](c,d,e))return!1;
return!0
}:b[0]
},Pa=function(b,c,d,e,l){
for(var f,g=[],n=0,m=b.length,u=null!=c;
n<m;
n++)if(f=b[n])if(!d||d(f,e,l))g.push(f),u&&c.push(n);
return g
},ib=function(b,c,d,e,l,f){
return e&&!e[I]&&(e=ib(e)),l&&!l[I]&&(l=ib(l,f)),Y(function(f,g,n,m){
if(!f||!l){
var A,u,q=[],x=[],p=g.length;
if(!(u=f)){
u=c||"*";
var D=
n.nodeType?[n]:n,s=[];
A=0;
for(var y=D.length;
A<y;
A++)G(u,D[A],s,f);
u=s
}D=b&&(f||!c)?Pa(u,q,b,n,m):u;
s=d?l||(f?b:p||e)?[]:g:D;
d&&d(D,s,n,m);
if(e){
u=Pa(s,x);
e(u,[],n,m);
for(n=u.length;
n--;
)if(A=u[n])s[x[n]]=!(D[x[n]]=A)
}if(f)for(n=b&&s.length;
n--;
){
if(A=s[n])f[q[n]]=!(g[q[n]]=A)
}else s=Pa(s===g?s.splice(p,s.length):s),l?l(null,g,s,m):oa.apply(g,s)
}
})
},jb=function(b){
var c,d,e,l=b.length,f=L.relative[b[0].type];
d=f||L.relative[" "];
for(var g=f?1:0,n=gb(function(b){
return b===c
},d,!0),m=gb(function(b){
return-1<
Xb.call(c,b)
},d,!0),u=[function(b,d,v){
return!f&&(v||d!==Qa)||((c=d).nodeType?n(b,d,v):m(b,d,v))
}];
g<l;
g++)if(d=L.relative[b[g].type])u=[gb(hb(u),d)];
else{
d=L.filter[b[g].type].apply(null,b[g].matches);
if(d[I]){
for(e=++g;
e<l&&!L.relative[b[e].type];
e++);
return ib(1<g&&hb(u),1<g&&b.slice(0,g-1).join("").replace(La,"$1"),d,g<e&&jb(b.slice(g,e)),e<l&&jb(b=b.slice(e)),e<l&&b.join(""))
}u.push(d)
}return hb(u)
},eb=function(b,c,d,e,l){
var f,g,n,m,u=Oa(b);
if(!e&&1===u.length){
g=u[0]=u[0].slice(0);
if(2<g.length&&
"ID"===(n=g[0]).type&&9===c.nodeType&&!l&&L.relative[g[1].type]){
c=L.find.ID(n.matches[0].replace(ja,""),c,l)[0];
if(!c)return d;
b=b.slice(g.shift().length)
}for(f=Na.POS.test(b)?-1:g.length-1;
0<=f;
f--){
n=g[f];
if(L.relative[m=n.type])break;
if(m=L.find[m])if(e=m(n.matches[0].replace(ja,""),kb.test(g[0].type)&&c.parentNode||c,l)){
g.splice(f,1);
b=e.length&&g.join("");
if(!b)return oa.apply(d,pa.call(e,0)),d;
break
}
}
}return lb(b,u)(e,c,l,d,kb.test(b)),d
},Yb=function(){

},fb,mb,L,Ra,Ka,Sb,lb,nb,xa,Qa,Zb=!0,
I=("sizcache"+Math.random()).replace(".",""),Wb=String,X=Vc.document,W=X.documentElement,wa=0,Zc=0,$c=[].pop,oa=[].push,pa=[].slice,Xb=[].indexOf||function(b){
for(var c=0,d=this.length;
c<d;
c++)if(this[c]===b)return c;
return-1
},Y=function(b,c){
return b[I]=null==c||c,b
},ob=function(){
var b={

},c=[];
return Y(function(d,e){
return c.push(d)>L.cacheLength&&delete b[c.shift()],b[d]=e
},b)
},$b=ob(),Vb=ob(),ac=ob(),bc="\\[[\\x20\\t\\r\\n\\f]*((?:\\\\.|[-\\w]|[^\\x00-\\xa0])+)[\\x20\\t\\r\\n\\f]*(?:([*^$|!~]?=)[\\x20\\t\\r\\n\\f]*(?:(['\"])((?:\\\\.|[^\\\\])*?)\\3|("+
"(?:\\\\.|[-\\w]|[^\\x00-\\xa0])+".replace("w","w#")+")|)|)[\\x20\\t\\r\\n\\f]*\\]",pb=":((?:\\\\.|[-\\w]|[^\\x00-\\xa0])+)(?:\\((?:(['\"])((?:\\\\.|[^\\\\])*?)\\2|([^()[\\]]*|(?:(?:"+bc+")|[^:]|\\\\.)*|.*))\\)|)",La=/^[\x20\t\r\n\f]+|((?:^|[^\\])(?:\\.)*)[\x20\t\r\n\f]+$/g,Xc=/^[\x20\t\r\n\f]*,[\x20\t\r\n\f]*/,Yc=/^[\x20\t\r\n\f]*([\x20\t\r\n\f>+~])[\x20\t\r\n\f]*/,ad=RegExp(pb),Wc=/^(?:#([\w\-]+)|(\w+)|\.([\w\-]+))$/,kb=/[\x20\t\r\n\f]*[+~]/,bd=/h\d/i,cd=/input|select|textarea|button/i,ja=/\\(?!\\)/g,
Na={
ID:/^#((?:\\.|[-\w]|[^\x00-\xa0])+)/,CLASS:/^\.((?:\\.|[-\w]|[^\x00-\xa0])+)/,NAME:/^\[name=['"]?((?:\\.|[-\w]|[^\x00-\xa0])+)['"]?\]/,TAG:RegExp("^("+"(?:\\\\.|[-\\w]|[^\\x00-\\xa0])+".replace("w","w*")+")"),ATTR:RegExp("^"+bc),PSEUDO:RegExp("^"+pb),POS:/:(even|odd|eq|gt|lt|nth|first|last)(?:\([\x20\t\r\n\f]*((?:-\d)?\d*)[\x20\t\r\n\f]*\)|)(?=[^-]|$)/i,CHILD:RegExp("^:(only|nth|first|last)-child(?:\\([\\x20\\t\\r\\n\\f]*(even|odd|(([+-]|)(\\d*)n|)[\\x20\\t\\r\\n\\f]*(?:([+-]|)[\\x20\\t\\r\\n\\f]*(\\d+)|))[\\x20\\t\\r\\n\\f]*\\)|)",
"i"),needsContext:RegExp("^[\\x20\\t\\r\\n\\f]*[>+~]|:(even|odd|eq|gt|lt|nth|first|last)(?:\\([\\x20\\t\\r\\n\\f]*((?:-\\d)?\\d*)[\\x20\\t\\r\\n\\f]*\\)|)(?=[^-]|$)","i")
},ca=function(b){
var c=X.createElement("div");
try{
return b(c)
}catch(d){
return!1
}finally{

}
},dd=ca(function(b){
return b.appendChild(X.createComment("")),!b.getElementsByTagName("*").length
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
b.id=I+0;
b.innerHTML="<a name='"+I+"'></a><div name='"+I+"'></div>";
W.insertBefore(b,W.firstChild);
var c=X.getElementsByName&&
X.getElementsByName(I).length===2+X.getElementsByName(I+0).length;
return mb=!X.getElementById(I),W.removeChild(b),c
});
try{
pa.call(W.childNodes,0)[0].nodeType
}catch(Qd){
pa=function(b){
for(var c,d=[];
c=this[b];
b++)d.push(c);
return d
}
}G.matches=function(b,c){
return G(b,null,null,c)
};
G.matchesSelector=function(b,c){
return 0<G(c,null,null,[b]).length
};
Ra=G.getText=function(b){
var c,d="",e=0;
if(c=b.nodeType)if(1===c||9===c||11===c){
if("string"==typeof b.textContent)return b.textContent;
for(b=b.firstChild;
b;
b=
b.nextSibling)d+=Ra(b)
}else{
if(3===c||4===c)return b.nodeValue
}else for(;
c=b[e];
e++)d+=Ra(c);
return d
};
Ka=G.isXML=function(b){
return(b=b&&(b.ownerDocument||b).documentElement)?"HTML"!==b.nodeName:!1
};
Sb=G.contains=W.contains?function(b,c){
var d=9===b.nodeType?b.documentElement:b,e=c&&c.parentNode;
return b===e||!(!e||!(1===e.nodeType&&d.contains&&d.contains(e)))
}:W.compareDocumentPosition?function(b,c){
return c&&!!(b.compareDocumentPosition(c)&16)
}:function(b,c){
for(;
c=c.parentNode;
)if(c===b)return!0;

return!1
};
G.attr=function(b,c){
var d,e=Ka(b);
return e||(c=c.toLowerCase()),(d=L.attrHandle[c])?d(b):e||fd?b.getAttribute(c):(d=b.getAttributeNode(c),d?"boolean"==typeof b[c]?b[c]?c:null:d.specified?d.value:null:null)
};
L=G.selectors={
cacheLength:50,createPseudo:Y,match:Na,attrHandle:ed?{

}:{
href:function(b){
return b.getAttribute("href",2)
},type:function(b){
return b.getAttribute("type")
}
},find:{
ID:mb?function(b,c,d){
if("undefined"!==typeof c.getElementById&&!d)return(b=c.getElementById(b))&&b.parentNode?
[b]:[]
}:function(b,c,d){
if("undefined"!==typeof c.getElementById&&!d)return(c=c.getElementById(b))?c.id===b||"undefined"!==typeof c.getAttributeNode&&c.getAttributeNode("id").value===b?[c]:void 0:[]
},TAG:dd?function(b,c){
if("undefined"!==typeof c.getElementsByTagName)return c.getElementsByTagName(b)
}:function(b,c){
var d=c.getElementsByTagName(b);
if("*"===b){
for(var e,l=[],f=0;
e=d[f];
f++)1===e.nodeType&&l.push(e);
return l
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
return b[1]=b[1].toLowerCase(),"nth"===b[1]?(b[2]||G.error(b[0]),b[3]=+(b[3]?b[4]+(b[5]||1):
2*("even"===b[2]||"odd"===b[2])),b[4]=+(b[6]+b[7]||"odd"===b[2])):b[2]&&G.error(b[0]),b
},PSEUDO:function(b){
var c,d;
if(Na.CHILD.test(b[0]))return null;
if(b[3])b[2]=b[3];
else if(c=b[4])ad.test(c)&&(d=Oa(c,!0))&&(d=c.indexOf(")",c.length-d)-c.length)&&(c=c.slice(0,d),b[0]=b[0].slice(0,d)),b[2]=c;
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
var c=$b[I][b];
return c||(c=$b(b,RegExp("(^|[\\x20\\t\\r\\n\\f])"+b+"([\\x20\\t\\r\\n\\f]|$)"))),function(b){
return c.test(b.className||"undefined"!==typeof b.getAttribute&&b.getAttribute("class")||"")
}
},ATTR:function(b,c,d){
return function(e){
e=G.attr(e,b);
return null==e?"!="===c:c?(e+="","="===
c?e===d:"!="===c?e!==d:"^="===c?d&&0===e.indexOf(d):"*="===c?d&&-1<e.indexOf(d):"$="===c?d&&e.substr(e.length-d.length)===d:"~="===c?-1<(" "+e+" ").indexOf(d):"|="===c?e===d||e.substr(0,d.length+1)===d+"-":!1):!0
}
},CHILD:function(b,c,d,e){
return"nth"===b?function(b){
var c,j;
c=b.parentNode;
if(1===d&&0===e)return!0;
if(c){
j=0;
for(c=c.firstChild;
c&&!(1===c.nodeType&&(j++,b===c));
c=c.nextSibling);

}return j-=e,j===d||0===j%d&&0<=j/d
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
var d,e=L.pseudos[b]||L.setFilters[b.toLowerCase()]||G.error("unsupported pseudo: "+b);
return e[I]?e(c):1<e.length?(d=[b,b,"",c],L.setFilters.hasOwnProperty(b.toLowerCase())?Y(function(b,d){
for(var v,l=e(b,c),f=l.length;
f--;
)v=Xb.call(b,l[f]),b[v]=!(d[v]=l[f])
}):function(b){
return e(b,0,d)
}):e
}
},pseudos:{
not:Y(function(b){
var c=[],d=[],e=lb(b.replace(La,"$1"));

return e[I]?Y(function(b,c,d,j){
j=e(b,null,j,[]);
for(var v=b.length;
v--;
)if(d=j[v])b[v]=!(c[v]=d)
}):function(b,v,l){
return c[0]=b,e(c,null,l,d),!d.pop()
}
}),has:Y(function(b){
return function(c){
return 0<G(b,c).length
}
}),contains:Y(function(b){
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
return!L.pseudos.empty(b)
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
nb=W.compareDocumentPosition?function(b,c){
return b===c?(xa=!0,0):(!b.compareDocumentPosition||!c.compareDocumentPosition?b.compareDocumentPosition:b.compareDocumentPosition(c)&4)?-1:1
}:function(b,c){
if(b===c)return xa=
!0,0;
if(b.sourceIndex&&c.sourceIndex)return b.sourceIndex-c.sourceIndex;
var d,e,l=[],f=[];
d=b.parentNode;
e=c.parentNode;
var g=d;
if(d===e)return Ma(b,c);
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
g++)if(l[g]!==f[g])return Ma(l[g],f[g]);
return g===d?Ma(b,f[g],-1):Ma(l[g],c,1)
};
[0,0].sort(nb);
Zb=!xa;
G.uniqueSort=function(b){
var c,d=1;
xa=Zb;
b.sort(nb);
if(xa)for(;
c=b[d];
d++)c===b[d-1]&&b.splice(d--,1);

return b
};
G.error=function(b){
throw Error("Syntax error, unrecognized expression: "+b);

};
lb=G.compile=function(b,c){
var d,e=[],l=[],f=ac[I][b];
if(!f){
c||(c=Oa(b));
for(d=c.length;
d--;
)f=jb(c[d]),f[I]?e.push(f):l.push(f);
var g=0<e.length,n=0<l.length,m=function(b,c,d,j,v){
var f,B,u=[],q=0,A="0",x=b&&[],p=null!=v,s=Qa,D=b||n&&L.find.TAG("*",v&&c.parentNode||c),y=wa+=null==s?1:Math.E;
for(p&&(Qa=c!==X&&c,fb=m.el);
null!=(v=D[A]);
A++){
if(n&&v){
for(f=0;
B=l[f];
f++)if(B(v,c,d)){
j.push(v);
break
}p&&(wa=y,fb=
++m.el)
}g&&((v=!B&&v)&&q--,b&&x.push(v))
}q+=A;
if(g&&A!==q){
for(f=0;
B=e[f];
f++)B(x,u,c,d);
if(b){
if(0<q)for(;
A--;
)!x[A]&&!u[A]&&(u[A]=$c.call(j));
u=Pa(u)
}oa.apply(j,u);
p&&!b&&0<u.length&&1<q+e.length&&G.uniqueSort(j)
}return p&&(wa=y,Qa=s),x
};
d=(m.el=0,g?Y(m):m);
f=ac(b,d)
}return f
};
if(X.querySelectorAll){
var cc,hd=eb,id=/'|\\/g,jd=/\=[\x20\t\r\n\f]*([^'"\]]*)[\x20\t\r\n\f]*\]/g,Z=[":focus"],Sa=[":active",":focus"],Ta=W.matchesSelector||W.mozMatchesSelector||W.webkitMatchesSelector||W.oMatchesSelector||
W.msMatchesSelector;
ca(function(b){
b.innerHTML="<select><option selected=''></option></select>";
b.querySelectorAll("[selected]").length||Z.push("\\[[\\x20\\t\\r\\n\\f]*(?:checked|disabled|ismap|multiple|readonly|selected|value)");
b.querySelectorAll(":checked").length||Z.push(":checked")
});
ca(function(b){
b.innerHTML="<p test=''></p>";
b.querySelectorAll("[test^='']").length&&Z.push("[*^$]=[\\x20\\t\\r\\n\\f]*(?:\"\"|'')");
b.innerHTML="<input type='hidden'/>";
b.querySelectorAll(":enabled").length||Z.push(":enabled",
":disabled")
});
Z=RegExp(Z.join("|"));
eb=function(b,c,d,e,l){
if(!e&&!l&&(!Z||!Z.test(b))){
var f,g,n=!0,m=I;
g=c;
f=9===c.nodeType&&b;
if(1===c.nodeType&&"object"!==c.nodeName.toLowerCase()){
f=Oa(b);
(n=c.getAttribute("id"))?m=n.replace(id,"\\$&"):c.setAttribute("id",m);
m="[id='"+m+"'] ";
for(g=f.length;
g--;
)f[g]=m+f[g].join("");
g=kb.test(b)&&c.parentNode||c;
f=f.join(",")
}if(f)try{
return oa.apply(d,pa.call(g.querySelectorAll(f),0)),d
}catch(u){

}finally{
n||c.removeAttribute("id")
}
}return hd(b,c,d,e,l)
};
Ta&&
(ca(function(b){
cc=Ta.call(b,"div");
try{
Ta.call(b,"[test!='']:sizzle"),Sa.push("!=",pb)
}catch(c){

}
}),Sa=RegExp(Sa.join("|")),G.matchesSelector=function(b,c){
c=c.replace(jd,"='$1']");
if(!Ka(b)&&!Sa.test(c)&&(!Z||!Z.test(c)))try{
var d=Ta.call(b,c);
if(d||cc||b.document&&11!==b.document.nodeType)return d
}catch(e){

}return 0<G(c,null,null,[b]).length
})
}L.pseudos.nth=L.pseudos.eq;
L.filters=Yb.prototype=L.pseudos;
L.setFilters=new Yb;
G.attr=e.attr;
e.find=G;
e.expr=G.selectors;
e.expr[":"]=e.expr.pseudos;
e.unique=
G.uniqueSort;
e.text=G.getText;
e.isXMLDoc=G.isXML;
e.contains=G.contains;
var kd=/Until$/,ld=/^(?:parents|prev(?:Until|All))/,uc=/^.[^:#\[\.,]*$/,dc=e.expr.match.needsContext,md={
children:!0,contents:!0,next:!0,prev:!0
};
e.fn.extend({
find:function(b){
var c,d,l,f,g,n,m=this;
if("string"!=typeof b)return e(b).filter(function(){
c=0;
for(d=m.length;
c<d;
c++)if(e.contains(m[c],this))return!0
});
n=this.pushStack("","find",b);
c=0;
for(d=this.length;
c<d;
c++)if(l=n.length,e.find(b,this[c],n),0<c)for(f=l;
f<n.length;
f++)for(g=
0;
g<l;
g++)if(n[g]===n[f]){
n.splice(f--,1);
break
}return n
},has:function(b){
var c,d=e(b,this),l=d.length;
return this.filter(function(){
for(c=0;
c<l;
c++)if(e.contains(this,d[c]))return!0
})
},not:function(b){
return this.pushStack(q(this,b,!1),"not",b)
},filter:function(b){
return this.pushStack(q(this,b,!0),"filter",b)
},is:function(b){
return!!b&&("string"==typeof b?dc.test(b)?0<=e(b,this.context).index(this[0]):0<e.filter(b,this).length:0<this.filter(b).length)
},closest:function(b,c){
for(var d,l=0,f=this.length,
g=[],n=dc.test(b)||"string"!=typeof b?e(b,c||this.context):0;
l<f;
l++)for(d=this[l];
d&&d.ownerDocument&&d!==c&&11!==d.nodeType;
){
if(n?-1<n.index(d):e.find.matchesSelector(d,b)){
g.push(d);
break
}d=d.parentNode
}return g=1<g.length?e.unique(g):g,this.pushStack(g,"closest",b)
},index:function(b){
return b?"string"==typeof b?e.inArray(this[0],e(b)):e.inArray(b.jquery?b[0]:b,this):this[0]&&this[0].parentNode?this.prevAll().length:-1
},add:function(b,c){
var d="string"==typeof b?e(b,c):e.makeArray(b&&b.nodeType?
[b]:b),l=e.merge(this.get(),d);
return this.pushStack(p(d[0])||p(l[0])?l:e.unique(l))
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
return y(b,"nextSibling")
},prev:function(b){
return y(b,"previousSibling")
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
(l=d),l&&"string"==typeof l&&(f=e.filter(l,f)),f=1<this.length&&!md[b]?e.unique(f):f,1<this.length&&ld.test(b)&&(f=f.reverse()),this.pushStack(f,b,aa.call(arguments).join(","))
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
for(var d=[];
b;
b=b.nextSibling)1===
b.nodeType&&b!==c&&d.push(b);
return d
}
});
var wb="abbr|article|aside|audio|bdi|canvas|data|datalist|details|figcaption|figure|footer|header|hgroup|mark|meter|nav|output|progress|section|summary|time|video",nd=/ jQuery\d+="(?:null|\d+)"/g,qb=/^\s+/,ec=/<(?!area|br|col|embed|hr|img|input|link|meta|param)(([\w:]+)[^>]*)\/>/gi,fc=/<([\w:]+)/,od=/<tbody/i,pd=/<|&#?\w+;
/,qd=/<(?:script|style|link)/i,rd=/<(?:script|object|embed|option|style)/i,rb=RegExp("<(?:"+wb+")[\\s/>]","i"),xb=/^(?:checkbox|radio)$/,
gc=/checked\s*(?:[^=]|=\s*.checked.)/i,sd=/\/(java|ecma)script/i,td=/^\s*<!(?:\[CDATA\[|\-\-)|[\]\-]{
2
}>\s*$/g,V={
option:[1,"<select multiple='multiple'>","</select>"],legend:[1,"<fieldset>","</fieldset>"],thead:[1,"<table>","</table>"],tr:[2,"<table><tbody>","</tbody></table>"],td:[3,"<table><tbody><tr>","</tr></tbody></table>"],col:[2,"<table><tbody></tbody><colgroup>","</colgroup></table>"],area:[1,"<map>","</map>"],_default:[0,"",""]
},hc=x(C),sb=hc.appendChild(C.createElement("div"));
V.optgroup=
V.option;
V.tbody=V.tfoot=V.colgroup=V.caption=V.thead;
V.th=V.td;
e.support.htmlSerialize||(V._default=[1,"X<div>","</div>"]);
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
if(!p(this[0]))return this.domManip(arguments,!1,function(b){
this.parentNode.insertBefore(b,this)
});
if(arguments.length){
var b=e.clean(arguments);
return this.pushStack(e.merge(b,
this),"before",this.selector)
}
},after:function(){
if(!p(this[0]))return this.domManip(arguments,!1,function(b){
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

},l=0,f=this.length;
if(b===c)return 1===d.nodeType?d.innerHTML.replace(nd,""):c;
if("string"==typeof b&&!qd.test(b)&&(e.support.htmlSerialize||!rb.test(b))&&(e.support.leadingWhitespace||!qb.test(b))&&
!V[(fc.exec(b)||["",""])[1].toLowerCase()]){
b=b.replace(ec,"<$1></$2>");
try{
for(;
l<f;
l++)d=this[l]||{

},1===d.nodeType&&(e.cleanData(d.getElementsByTagName("*")),d.innerHTML=b);
d=0
}catch(v){

}
}d&&this.empty().append(b)
},null,b,arguments.length)
},replaceWith:function(b){
return p(this[0])?this.length?this.pushStack(e(e.isFunction(b)?b():b),"replaceWith",b):this:e.isFunction(b)?this.each(function(c){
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
var f,g,n,r=0,m=b[0],u=[],q=this.length;
if(!e.support.checkClone&&1<q&&"string"==typeof m&&gc.test(m))return this.each(function(){
e(this).domManip(b,d,l)
});
if(e.isFunction(m))return this.each(function(f){
var g=e(this);
b[0]=m.call(this,f,d?g.html():c);
g.domManip(b,d,l)
});
if(this[0]){
f=e.buildFragment(b,this,u);
n=f.fragment;

g=n.firstChild;
1===n.childNodes.length&&(n=g);
if(g){
d=d&&e.nodeName(g,"tr");
for(f=f.cacheable||q-1;
r<q;
r++)l.call(d&&e.nodeName(this[r],"table")?this[r].getElementsByTagName("tbody")[0]||this[r].appendChild(this[r].ownerDocument.createElement("tbody")):this[r],r===f?n:e.clone(n,!0,!0))
}n=g=null;
u.length&&e.each(u,function(b,c){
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
var f,g,n,r=b[0];
return d=d||C,d=!d.nodeType&&d[0]||d,d=d.ownerDocument||d,1===b.length&&"string"==typeof r&&512>r.length&&d===C&&"<"===r.charAt(0)&&!rd.test(r)&&(e.support.checkClone||!gc.test(r))&&(e.support.html5Clone||!rb.test(r))&&(g=!0,f=e.fragments[r],n=f!==c),f||(f=d.createDocumentFragment(),e.clean(b,d,f,l),g&&(e.fragments[r]=n&&f)),{
fragment:f,cacheable:g
}
};
e.fragments={

};
e.each({
appendTo:"append",
prependTo:"prepend",insertBefore:"before",insertAfter:"after",replaceAll:"replaceWith"
},function(b,c){
e.fn[b]=function(d){
var l,f=0,g=[];
d=e(d);
var n=d.length;
l=1===this.length&&this[0].parentNode;
if((null==l||l&&11===l.nodeType&&1===l.childNodes.length)&&1===n)return d[c](this[0]),this;
for(;
f<n;
f++)l=(0<f?this.clone(!0):this).get(),e(d[f])[c](l),g=g.concat(l);
return this.pushStack(g,b,d.selector)
}
});
e.extend({
clone:function(b,c,d){
var f,g,m,r;
e.support.html5Clone||e.isXMLDoc(b)||!rb.test("<"+b.nodeName+
">")?r=b.cloneNode(!0):(sb.innerHTML=b.outerHTML,sb.removeChild(r=sb.firstChild));
if((!e.support.noCloneEvent||!e.support.noCloneChecked)&&(1===b.nodeType||11===b.nodeType)&&!e.isXMLDoc(b)){
l(b,r);
f=n(b);
g=n(r);
for(m=0;
f[m];
++m)g[m]&&l(f[m],g[m])
}if(c&&(s(b,r),d)){
f=n(b);
g=n(r);
for(m=0;
f[m];
++m)s(f[m],g[m])
}return r
},clean:function(b,c,d,l){
var f,g,n,m,q,p,s,D=c===C&&hc,y=[];
if(!c||"undefined"==typeof c.createDocumentFragment)c=C;
for(f=0;
null!=(n=b[f]);
f++)if("number"==typeof n&&(n+=""),n){
if("string"==
typeof n)if(pd.test(n)){
D=D||x(c);
p=c.createElement("div");
D.appendChild(p);
n=n.replace(ec,"<$1></$2>");
g=(fc.exec(n)||["",""])[1].toLowerCase();
m=V[g]||V._default;
q=m[0];
for(p.innerHTML=m[1]+n+m[2];
q--;
)p=p.lastChild;
if(!e.support.tbody){
q=od.test(n);
m="table"===g&&!q?p.firstChild&&p.firstChild.childNodes:"<table>"===m[1]&&!q?p.childNodes:[];
for(g=m.length-1;
0<=g;
--g)e.nodeName(m[g],"tbody")&&!m[g].childNodes.length&&m[g].parentNode.removeChild(m[g])
}!e.support.leadingWhitespace&&qb.test(n)&&p.insertBefore(c.createTextNode(qb.exec(n)[0]),
p.firstChild);
n=p.childNodes;
p.parentNode.removeChild(p)
}else n=c.createTextNode(n);
n.nodeType?y.push(n):e.merge(y,n)
}p&&(n=p=D=null);
if(!e.support.appendChecked)for(f=0;
null!=(n=y[f]);
f++)e.nodeName(n,"input")?u(n):"undefined"!=typeof n.getElementsByTagName&&e.grep(n.getElementsByTagName("input"),u);
if(d){
b=function(b){
if(!b.type||sd.test(b.type))return l?l.push(b.parentNode?b.parentNode.removeChild(b):b):d.appendChild(b)
};
for(f=0;
null!=(n=y[f]);
f++)if(!e.nodeName(n,"script")||!b(n))d.appendChild(n),
"undefined"!=typeof n.getElementsByTagName&&(s=e.grep(e.merge([],n.getElementsByTagName("script")),b),y.splice.apply(y,[f+1,0].concat(s)),f+=s.length)
}return y
},cleanData:function(b,c){
for(var d,l,f,g,n=0,m=e.expando,u=e.cache,q=e.support.deleteExpando,p=e.event.special;
null!=(f=b[n]);
n++)if(c||e.acceptData(f))if(d=(l=f[m])&&u[l]){
if(d.events)for(g in d.events)p[g]?e.event.remove(f,g):e.removeEvent(f,g,d.handle);
u[l]&&(delete u[l],q?delete f[m]:f.removeAttribute?f.removeAttribute(m):f[m]=null,e.deletedIds.push(l))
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
function b(c,d){
return new b.fn.init(c,
d)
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
return e.access(this,function(b,d,j){
return j!==c?e.style(b,d,j):e.css(b,d)
},b,d,1<arguments.length)
},show:function(){
return F(this,!0)
},hide:function(){
return F(this)
},toggle:function(b,c){
var d="boolean"==typeof b;
return e.isFunction(b)&&e.isFunction(c)?zd.apply(this,arguments):this.each(function(){
(d?b:N(this))?e(this).show():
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
var g,n,m,u=e.camelCase(d),q=b.style;
d=e.cssProps[u]||(e.cssProps[u]=D(q,u));
m=e.cssHooks[d]||e.cssHooks[u];
if(l===c)return m&&"get"in m&&(g=m.get(b,
!1,f))!==c?g:q[d];
n=typeof l;
"string"===n&&(g=xd.exec(l))&&(l=(g[1]+1)*g[2]+parseFloat(e.css(b,d)),n="number");
if(!(null==l||"number"===n&&isNaN(l)))if("number"===n&&!e.cssNumber[u]&&(l+="px"),!m||!("set"in m)||(l=m.set(b,l,f))!==c)try{
q[d]=l
}catch(p){

}
}
},css:function(b,d,l,f){
var g,n,m,u=e.camelCase(d);
return d=e.cssProps[u]||(e.cssProps[u]=D(b.style,u)),m=e.cssHooks[d]||e.cssHooks[u],m&&"get"in m&&(g=m.get(b,!0,f)),g===c&&(g=Q(b,d)),"normal"===g&&d in jc&&(g=jc[d]),l||f!==c?(n=parseFloat(g),l||
e.isNumeric(n)?n||0:g):g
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
var l,f,g,n,m=b.getComputedStyle(c,null),u=c.style;
return m&&(l=m[d],""===l&&!e.contains(c.ownerDocument,c)&&(l=e.style(c,d)),ya.test(l)&&ic.test(d)&&(f=u.width,g=u.minWidth,n=u.maxWidth,u.minWidth=u.maxWidth=u.width=l,l=m.width,u.width=f,u.minWidth=g,u.maxWidth=n)),l
}:C.documentElement.currentStyle&&(Q=function(b,
c){
var d,e,l=b.currentStyle&&b.currentStyle[c],f=b.style;
return null==l&&f&&f[c]&&(l=f[c]),ya.test(l)&&!vd.test(c)&&(d=f.left,e=b.runtimeStyle&&b.runtimeStyle.left,e&&(b.runtimeStyle.left=b.currentStyle.left),f.left="fontSize"===c?"1em":l,l=f.pixelLeft+"px",f.left=d,e&&(b.runtimeStyle.left=e)),""===l?"auto":l
});
e.each(["height","width"],function(b,c){
e.cssHooks[c]={
get:function(b,d,l){
if(d)return 0===b.offsetWidth&&wd.test(Q(b,"display"))?e.swap(b,yd,function(){
return H(b,c,l)
}):H(b,c,l)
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
var d=b.style,l=b.currentStyle,f=e.isNumeric(c)?"alpha(opacity="+100*c+")":"",g=l&&l.filter||d.filter||"";
d.zoom=1;
if(!(1<=c&&""===e.trim(g.replace(tb,""))&&d.removeAttribute&&(d.removeAttribute("filter"),l&&!l.filter)))d.filter=
tb.test(g)?g.replace(tb,f):g+" "+f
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
var l,f=[],g=function(b,c){
c=e.isFunction(c)?c():null==c?"":c;
f[f.length]=encodeURIComponent(b)+"="+encodeURIComponent(c)
};
d===c&&(d=e.ajaxSettings&&e.ajaxSettings.traditional);
if(e.isArray(b)||b.jquery&&!e.isPlainObject(b))e.each(b,function(){
g(this.name,this.value)
});
else for(l in b)M(l,b[l],d,g);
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
var f,g,n,m=this,u=b.indexOf(" ");
return 0<=u&&(f=b.slice(u,b.length),b=b.slice(0,u)),e.isFunction(d)?(l=d,d=c):d&&"object"==typeof d&&(g="POST"),e.ajax({
url:b,type:g,dataType:"html",
data:d,complete:function(b,c){
l&&m.each(l,n||[b.responseText,c,b])
}
}).done(function(b){
n=arguments;
m.html(f?e("<div>").append(b.replace(Hd,"")).find(f):b)
}),this
};
e.each("ajaxStart ajaxStop ajaxComplete ajaxError ajaxSuccess ajaxSend".split(" "),function(b,c){
e.fn[c]=function(b){
return this.on(c,b)
}
});
e.each(["get","post"],function(b,d){
e[d]=function(b,l,f,g){
return e.isFunction(l)&&(g=g||f,f=l,l=c),e.ajax({
type:d,url:b,data:l,success:f,dataType:g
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
function l(b,d,j,n){
var v,q,x,B,A,F=d;
if(2!==H){
H=2;
u&&clearTimeout(u);
m=c;
g=n||"";
J.readyState=0<b?4:0;
if(j){
B=s;
n=J;
var U,R,G,K,L=B.contents,M=B.dataTypes,P=B.responseFields;
for(R in P)R in j&&(n[P[R]]=j[R]);
for(;
"*"===M[0];
)M.shift(),
U===c&&(U=B.mimeType||n.getResponseHeader("content-type"));
if(U)for(R in L)if(L[R]&&L[R].test(U)){
M.unshift(R);
break
}if(M[0]in j)G=M[0];
else{
for(R in j){
if(!M[0]||B.converters[R+" "+M[0]]){
G=R;
break
}K||(K=R)
}G=G||K
}B=j=G?(G!==M[0]&&M.unshift(G),j[G]):void 0
}if(200<=b&&300>b||304===b)if(s.ifModified&&(A=J.getResponseHeader("Last-Modified"),A&&(e.lastModified[f]=A),A=J.getResponseHeader("Etag"),A&&(e.etag[f]=A)),304===b)F="notmodified",v=!0;
else{
var I;
a:{
v=s;
q=B;
var O,F=v.dataTypes.slice();
j=F[0];
U=
{

};
R=0;
v.dataFilter&&(q=v.dataFilter(q,v.dataType));
if(F[1])for(I in v.converters)U[I.toLowerCase()]=v.converters[I];
for(;
x=F[++R];
)if("*"!==x){
if("*"!==j&&j!==x){
I=U[j+" "+x]||U["* "+x];
if(!I)for(O in U)if(A=O.split(" "),A[1]===x&&(I=U[j+" "+A[0]]||U["* "+A[0]])){
!0===I?I=U[O]:!0!==U[O]&&(x=A[0],F.splice(R--,0,x));
break
}if(!0!==I)if(I&&v["throws"])q=I(q);
else try{
q=I(q)
}catch(Q){
I={
state:"parsererror",error:I?Q:"No conversion from "+j+" to "+x
};
break a
}
}j=x
}I={
state:"success",data:q
}
}v=I;
F=v.state;

q=v.data;
x=v.error;
v=!x
}else if(x=F,!F||b)F="error",0>b&&(b=0);
J.status=b;
J.statusText=(d||F)+"";
v?N.resolveWith(D,[q,F,J]):N.rejectWith(D,[J,F,x]);
J.statusCode(C);
C=c;
p&&y.trigger("ajax"+(v?"Success":"Error"),[J,s,v?q:x]);
E.fireWith(D,[J,F]);
p&&(y.trigger("ajaxComplete",[J,s]),--e.active||e.event.trigger("ajaxStop"))
}
}"object"==typeof b&&(d=b,b=c);
d=d||{

};
var f,g,n,m,u,q,p,x,s=e.ajaxSetup({

},d),D=s.context||s,y=D!==s&&(D.nodeType||D instanceof e)?e(D):e.event,N=e.Deferred(),E=e.Callbacks("once memory"),
C=s.statusCode||{

},F={

},G={

},H=0,K="canceled",J={
readyState:0,setRequestHeader:function(b,c){
if(!H){
var d=b.toLowerCase();
b=G[d]=G[d]||b;
F[b]=c
}return this
},getAllResponseHeaders:function(){
return 2===H?g:null
},getResponseHeader:function(b){
var d;
if(2===H){
if(!n)for(n={

};
d=Ed.exec(g);
)n[d[1].toLowerCase()]=d[2];
d=n[b.toLowerCase()]
}return d===c?null:d
},overrideMimeType:function(b){
return H||(s.mimeType=b),this
},abort:function(b){
return b=b||K,m&&m.abort(b),l(0,b),this
}
};
N.promise(J);
J.success=J.done;

J.error=J.fail;
J.complete=E.add;
J.statusCode=function(b){
if(b){
var c;
if(2>H)for(c in b)C[c]=[C[c],b[c]];
else c=b[J.status],J.always(c)
}return this
};
s.url=((b||s.url)+"").replace(Dd,"").replace(Gd,qa[1]+"//");
s.dataTypes=e.trim(s.dataType||"*").toLowerCase().split(fa);
null==s.crossDomain&&(q=mc.exec(s.url.toLowerCase())||!1,s.crossDomain=q&&q.join(":")+(q[3]?"":"http:"===q[1]?80:443)!==qa.join(":")+(qa[3]?"":"http:"===qa[1]?80:443));
s.data&&s.processData&&"string"!=typeof s.data&&(s.data=e.param(s.data,
s.traditional));
na(Za,s,d,J);
if(2===H)return J;
p=s.global;
s.type=s.type.toUpperCase();
s.hasContent=!Fd.test(s.type);
p&&0===e.active++&&e.event.trigger("ajaxStart");
if(!s.hasContent&&(s.data&&(s.url+=(lc.test(s.url)?"&":"?")+s.data,delete s.data),f=s.url,!1===s.cache)){
q=e.now();
var L=s.url.replace(Id,"$1_="+q);
s.url=L+(L===s.url?(lc.test(s.url)?"&":"?")+"_="+q:"")
}(s.data&&s.hasContent&&!1!==s.contentType||d.contentType)&&J.setRequestHeader("Content-Type",s.contentType);
s.ifModified&&(f=f||s.url,
e.lastModified[f]&&J.setRequestHeader("If-Modified-Since",e.lastModified[f]),e.etag[f]&&J.setRequestHeader("If-None-Match",e.etag[f]));
J.setRequestHeader("Accept",s.dataTypes[0]&&s.accepts[s.dataTypes[0]]?s.accepts[s.dataTypes[0]]+("*"!==s.dataTypes[0]?", "+pc+";
 q=0.01":""):s.accepts["*"]);
for(x in s.headers)J.setRequestHeader(x,s.headers[x]);
if(!s.beforeSend||!1!==s.beforeSend.call(D,J,s)&&2!==H){
K="abort";
for(x in{
success:1,error:1,complete:1
})J[x](s[x]);
if(m=na(oc,s,d,J)){
J.readyState=1;
p&&y.trigger("ajaxSend",
[J,s]);
s.async&&0<s.timeout&&(u=setTimeout(function(){
J.abort("timeout")
},s.timeout));
try{
H=1,m.send(F,l)
}catch(M){
if(2>H)l(-1,M);
else throw M;

}
}else l(-1,"No Transport");
return J
}return J.abort()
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
e.ajaxPrefilter("json jsonp",function(d,l,f){
var g,n,m,u=d.data,q=d.url,s=!1!==d.jsonp,x=s&&Va.test(q),
p=s&&!x&&"string"==typeof u&&!(d.contentType||"").indexOf("application/x-www-form-urlencoded")&&Va.test(u);
if("jsonp"===d.dataTypes[0]||x||p)return g=d.jsonpCallback=e.isFunction(d.jsonpCallback)?d.jsonpCallback():d.jsonpCallback,n=b[g],x?d.url=q.replace(Va,"$1"+g):p?d.data=u.replace(Va,"$1"+g):s&&(d.url+=(Jd.test(q)?"&":"?")+d.jsonp+"="+g),d.converters["script json"]=function(){
return m||e.error(g+" was not called"),m[0]
},d.dataTypes[0]="json",b[g]=function(){
m=arguments
},f.always(function(){
b[g]=
n;
d[g]&&(d.jsonpCallback=l.jsonpCallback,qc.push(g));
m&&e.isFunction(n)&&n(m[0]);
m=n=c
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
var l;
return{
send:function(f,g){
var n,m,u=d.xhr();
d.username?u.open(d.type,d.url,d.async,d.username,d.password):u.open(d.type,d.url,d.async);
if(d.xhrFields)for(m in d.xhrFields)u[m]=
d.xhrFields[m];
d.mimeType&&u.overrideMimeType&&u.overrideMimeType(d.mimeType);
!d.crossDomain&&!f["X-Requested-With"]&&(f["X-Requested-With"]="XMLHttpRequest");
try{
for(m in f)u.setRequestHeader(m,f[m])
}catch(q){

}u.send(d.hasContent&&d.data||null);
l=function(b,f){
var m,q,s,x,p;
try{
if(l&&(f||4===u.readyState))if(l=c,n&&(u.onreadystatechange=e.noop,ub&&delete ra[n]),f)4!==u.readyState&&u.abort();
else{
m=u.status;
s=u.getAllResponseHeaders();
x={

};
(p=u.responseXML)&&p.documentElement&&(x.xml=p);
try{
x.text=
u.responseText
}catch(D){

}try{
q=u.statusText
}catch(B){
q=""
}!m&&d.isLocal&&!d.crossDomain?m=x.text?200:404:1223===m&&(m=204)
}
}catch(A){
f||g(-1,A)
}x&&g(m,q,x,s)
};
d.async?4===u.readyState?setTimeout(l,0):(n=++Ld,ub&&(ra||(ra={

},e(b).unload(ub)),ra[n]=l),u.onreadystatechange=l):l()
},abort:function(){
l&&l(0,1)
}
}
}
});
var Aa,Wa,Md=/^(?:toggle|show|hide)$/,Nd=RegExp("^(?:([-+])=|)("+Ea+")([a-z%]*)$","i"),Od=/queueHooks$/,Ba=[function(b,c,d){
var l,f,g,n,m,u,q=this,s=b.style,x={

},p=[],D=b.nodeType&&N(b);
d.queue||
(m=e._queueHooks(b,"fx"),null==m.unqueued&&(m.unqueued=0,u=m.empty.fire,m.empty.fire=function(){
m.unqueued||u()
}),m.unqueued++,q.always(function(){
q.always(function(){
m.unqueued--;
e.queue(b,"fx").length||m.empty.fire()
})
}));
1===b.nodeType&&("height"in c||"width"in c)&&(d.overflow=[s.overflow,s.overflowX,s.overflowY],"inline"===e.css(b,"display")&&"none"===e.css(b,"float")&&(!e.support.inlineBlockNeedsLayout||"inline"===P(b.nodeName)?s.display="inline-block":s.zoom=1));
d.overflow&&(s.overflow="hidden",
e.support.shrinkWrapBlocks||q.done(function(){
s.overflow=d.overflow[0];
s.overflowX=d.overflow[1];
s.overflowY=d.overflow[2]
}));
for(l in c)f=c[l],Md.exec(f)&&(delete c[l],f!==(D?"hide":"show")&&p.push(l));
if(f=p.length){
g=e._data(b,"fxshow")||e._data(b,"fxshow",{

});
D?e(b).show():q.done(function(){
e(b).hide()
});
q.done(function(){
var c;
e.removeData(b,"fxshow",!0);
for(c in x)e.style(b,c,x[c])
});
for(l=0;
l<f;
l++)c=p[l],n=q.createTween(c,D?g[c]:0),x[c]=g[c]||e.style(b,c),c in g||(g[c]=n.start,D&&(n.end=n.start,
n.start="width"===c||"height"===c?1:0))
}
}],ta={
"*":[function(b,c){
var d,l,f=this.createTween(b,c),g=Nd.exec(c),n=f.cur(),m=+n||0,u=1,q=20;
if(g){
d=+g[2];
l=g[3]||(e.cssNumber[b]?"":"px");
if("px"!==l&&m){
m=e.css(f.elem,b,!0)||d||1;
do u=u||".5",m/=u,e.style(f.elem,b,m+l);
while(u!==(u=f.cur()/n)&&1!==u&&--q)
}f.unit=l;
f.start=m;
f.end=g[1]?m+(g[1]+1)*d:d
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
constructor:S,init:function(b,c,d,l,f,g){
this.elem=b;
this.prop=d;
this.easing=f||"swing";
this.options=c;
this.start=this.now=this.cur();
this.end=l;
this.unit=g||(e.cssNumber[d]?"":"px")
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
e.fn[c]=function(l,f,g){
return null==l||"boolean"==typeof l||!b&&e.isFunction(l)&&e.isFunction(f)?d.apply(this,arguments):this.animate(Ca(c,!0),l,f,g)
}
});
e.fn.extend({
fadeTo:function(b,c,d,e){
return this.filter(N).css("opacity",
0).show().end().animate({
opacity:c
},b,d,e)
},animate:function(b,c,d,l){
var f=e.isEmptyObject(b),g=e.speed(c,d,l);
c=function(){
var c=Bb(this,e.extend({

},b),g);
f&&c.stop(!0)
};
return f||!1===g.queue?this.each(c):this.queue(g.queue,c)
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
var d,l,f,g,n,m,u,q={
top:0,left:0
},s=this[0],x=s&&s.ownerDocument;
if(x)return(l=x.body)===s?e.offset.bodyOffset(s):(d=x.documentElement,e.contains(d,s)?("undefined"!=typeof s.getBoundingClientRect&&(q=s.getBoundingClientRect()),f=Cb(x),g=d.clientTop||l.clientTop||0,n=d.clientLeft||l.clientLeft||0,m=f.pageYOffset||d.scrollTop,u=f.pageXOffset||d.scrollLeft,{
top:q.top+m-g,left:q.left+u-n
}):q)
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
var f=e(b),g=f.offset(),n=e.css(b,"top"),m=e.css(b,"left"),u={

},q={

},s,x;
("absolute"===l||"fixed"===l)&&-1<e.inArray("auto",[n,m])?(q=f.position(),s=q.top,x=q.left):(s=parseFloat(n)||0,x=parseFloat(m)||0);
e.isFunction(c)&&(c=c.call(b,d,g));
null!=
c.top&&(u.top=c.top-g.top+s);
null!=c.left&&(u.left=c.left-g.left+x);
"using"in c?c.using.call(b,u):f.css(u)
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
return e.access(this,function(b,f,g){
var n=Cb(b);
if(g===c)return n?d in n?n[d]:n.document.documentElement[f]:b[f];
n?n.scrollTo(l?e(n).scrollLeft():g,l?g:e(n).scrollTop()):b[f]=g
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
e.fn[f]=function(f,g){
var n=arguments.length&&(l||"boolean"!=typeof f),m=l||(!0===f||!0===g?"margin":"border");
return e.access(this,function(d,l,f){
var g;
return e.isWindow(d)?d.document.documentElement["client"+b]:9===d.nodeType?(g=d.documentElement,Math.max(d.body["scroll"+b],g["scroll"+b],d.body["offset"+b],g["offset"+b],g["client"+b])):f===c?e.css(d,l,f,m):e.style(d,l,f,m)
},d,n?f:c,n,null)
}
})
});
b.jQuery=b.$=e;
"function"==typeof define&&define.amd&&define.amd.jQuery&&
define("jquery",[],function(){
return e
})
})(window);

var portraitMode=!1,mobilePortraitWidth=640,mobilePortraitHeight=480,mobileLandscapeWidth=640,mobileLandscapeHeight=480,mobileWidth=portraitMode?mobilePortraitWidth:mobileLandscapeWidth,mobileHeight=portraitMode?mobilePortraitHeight:mobileLandscapeHeight,desktopWidth=640,desktopHeight=480,w,h,multiplier,destW,destH,dynamicClickableEntityDivs={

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
var c,d=this.settings.flashMediaElement,f,g={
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
for(f in g)b=document.createElement("param"),b.setAttribute("name",f),b.setAttribute("value",g[f]),m.appendChild(b);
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
for(f in g)c.setAttribute(f,g[f]);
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
for(var g in d)if(f>=d[g].start&&f<=
d[g].end){
b=g;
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
d,f,g=0,m=c.length;
g<m;
g++)if(f=c[g].e,c[g].m.length&&"object"===typeof c[g].m)for(var p=0,y=c[g].m.length;
p<y;
p++)if(d=c[g].m[p],""!==b.canPlayType(d)){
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
}catch(q){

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
var f=b[c],g=f.match(/\.([^\.]*)$/)[1];

if(g&&this.codecs[g])return f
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
function b(b,g,m,p){
try{
var y=window.XDomainRequest?new XDomainRequest:new XMLHttpRequest,q;
switch(b){
case "single-metric-write":q=c+"/metric/write/"+d+"/"+g+"/"+m;
break;
case "single-metric-read":q=c+"/metric/read/single/"+d+"/"+g;
break;
case "multi-metric-write":q=c+"/metric/write";
break;
case "multi-metric-read":q=c+"/metric/read/multi/"+d+"?"+g;
break;
case "leaderboard-read":q=c+"/leaderboard/read/"+d+"?"+g;
break;
case "leaderboard-write":break;
default:console.log("no mode found")
}y.onerror=
function(){
console.log(y.responseText)
};
y.onload=function(){
var b=JSON.parse(y.responseText);
p?(console.log("passing to callback ..."),p(b)):console.log(b)
};
window.XDomainRequest?y.open("GET",q):y.open("GET",q,!0);
y.send()
}catch(x){
console.log(x)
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
var g={

};
g.data=JSON.stringify(b);
g.game_key=d;
try{
$.post(c+"/metric/write",g,function(b){
console.log("Response: "+b)
})
}catch(m){
console.log(m)
}
},Read:function(c,d,m){
var p="";
for(i=0;
i<c.length;
i++)p+="metric_name=",p+=c[i],i!=c.length-1&&(p+="&");
p+=m?"&rank_ascending=yes":"&rank_ascending=no";
console.log(p);
b("multi-metric-read",p,0,d)
}
};
MarketJS.Player={

};
MarketJS.Player.Read={
Leaderboard:function(b,g,m){
b=c+"/read/player/game/leaderboard/"+b+"/"+g+
"/"+d;
g={

};
try{
$.get(b,g,m,"json")
}catch(p){
console.log(p)
}
}
};
MarketJS.Login={
Basic:function(b,g){
var m={

};
m.game_key=d;
m.login_method="basic";
for(var p in b)m[p]=b[p];
console.log("login payload:",m);
try{
$.post(c+"/login",m,g)
}catch(y){
console.log(y)
}
}
};
MarketJS.Leaderboard={
Write:function(b,g,m,p){
var y={

};
y.game_key=d;
y.player_key=b;
y.metric_name=g;
y.metric_value=m;
y.cumulative=p?"true":"false";
try{
$.post(c+"/write/leaderboard",y,function(b){
console.log("Response: "+b)
})
}catch(q){
console.log(q)
}
},
Read:function(c,d,m,p){
c="metric_name="+c+(d?"&rank_ascending=yes":"&rank_ascending=no");
c+="&metric_count=";
c+=m;
b("leaderboard-read",c,0,p)
}
};
MarketJS.Platform={
Read:function(){
var b=/iPhone/i.test(navigator.userAgent),c=/iPad/i.test(navigator.userAgent),d=/android/i.test(navigator.userAgent),p=/(iPhone|iPod|iPad).*AppleWebKit(?!.*Safari)/i.test(navigator.userAgent);
return b?"iPhone":c?"iPad":d?"Android":p?"WebView":"Web"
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
g.lastIndex=0;
return g.test(b)?'"'+b.replace(g,function(b){
var c=y[b];
return"string"===typeof c?c:"\\u"+("0000"+b.charCodeAt(0).toString(16)).slice(-4)
})+'"':'"'+b+'"'
}function d(b,f){
var l,g,u,D,y=m,F,E=f[b];
E&&"object"===typeof E&&"function"===typeof E.toJSON&&(E=E.toJSON(b));
"function"===typeof q&&(E=q.call(f,b,E));
switch(typeof E){
case "string":return c(E);
case "number":return isFinite(E)?String(E):"null";
case "boolean":case "null":return String(E);

case "object":if(!E)return"null";
m+=p;
F=[];
if("[object Array]"===Object.prototype.toString.apply(E)){
D=E.length;
for(l=0;
l<D;
l+=1)F[l]=d(l,E)||"null";
u=0===F.length?"[]":m?"[\n"+m+F.join(",\n"+m)+"\n"+y+"]":"["+F.join(",")+"]";
m=y;
return u
}if(q&&"object"===typeof q){
D=q.length;
for(l=0;
l<D;
l+=1)g=q[l],"string"===typeof g&&(u=d(g,E))&&F.push(c(g)+(m?": ":":")+u)
}else for(g in E)Object.hasOwnProperty.call(E,g)&&(u=d(g,E))&&F.push(c(g)+(m?": ":":")+u);
u=0===F.length?"{

}":m?"{
\n"+m+F.join(",\n"+m)+"\n"+
y+"
}":"{
"+F.join(",")+"
}";
m=y;
return u
}
}"function"!==typeof Date.prototype.toJSON&&(Date.prototype.toJSON=function(){
return isFinite(this.valueOf())?this.getUTCFullYear()+"-"+b(this.getUTCMonth()+1)+"-"+b(this.getUTCDate())+"T"+b(this.getUTCHours())+":"+b(this.getUTCMinutes())+":"+b(this.getUTCSeconds())+"Z":null
},String.prototype.toJSON=Number.prototype.toJSON=Boolean.prototype.toJSON=function(){
return this.valueOf()
});
var f=/[\u0000\u00ad\u0600-\u0604\u070f\u17b4\u17b5\u200c-\u200f\u2028-\u202f\u2060-\u206f\ufeff\ufff0-\uffff]/g,
g=/[\\\"\x00-\x1f\x7f-\x9f\u00ad\u0600-\u0604\u070f\u17b4\u17b5\u200c-\u200f\u2028-\u202f\u2060-\u206f\ufeff\ufff0-\uffff]/g,m,p,y={
"\b":"\\b","\t":"\\t","\n":"\\n","\f":"\\f","\r":"\\r",'"':'\\"',"\\":"\\\\"
},q;
"function"!==typeof JSON.stringify&&(JSON.stringify=function(b,c,l){
var f;
p=m="";
if("number"===typeof l)for(f=0;
f<l;
f+=1)p+=" ";
else"string"===typeof l&&(p=l);
if((q=c)&&"function"!==typeof c&&("object"!==typeof c||"number"!==typeof c.length))throw Error("JSON.stringify");
return d("",{
"":b
})
});

"function"!==typeof JSON.parse&&(JSON.parse=function(b,c){
function d(b,f){
var g,n,m=b[f];
if(m&&"object"===typeof m)for(g in m)Object.hasOwnProperty.call(m,g)&&(n=d(m,g),void 0!==n?m[g]=n:delete m[g]);
return c.call(b,f,m)
}var g;
b=String(b);
f.lastIndex=0;
f.test(b)&&(b=b.replace(f,function(b){
return"\\u"+("0000"+b.charCodeAt(0).toString(16)).slice(-4)
}));
if(/^[\],:{

}\s]*$/.test(b.replace(/\\(?:["\\\/bfnrt]|u[0-9a-fA-F]{
4
})/g,"@").replace(/"[^"\\\n\r]*"|true|false|null|-?\d+(?:\.\d*)?(?:[eE][+\-]?\d+)?/g,
"]").replace(/(?:^|:|,)(?:\s*\[)+/g,"")))return g=eval("("+b+")"),"function"===typeof c?d({
"":g
},""):g;
throw new SyntaxError("JSON.parse");

})
})();

(function(){
var b={

},c=null,d=!0,f=!1;
if("undefined"!==typeof AudioContext)c=new AudioContext;
else if("undefined"!==typeof webkitAudioContext)c=new webkitAudioContext;
else if("undefined"!==typeof Audio){
d=!1;
try{
new Audio
}catch(g){
f=!0
}
}else d=!1,f=!0;
if(d){
var m="undefined"===typeof c.createGain?c.createGainNode():c.createGain();
m.gain.value=1;
m.connect(c.destination)
}var p=function(){
this._volume=1;
this._muted=!1;
this.usingWebAudio=d;
this.noAudio=f;
this._howls=[]
};
p.prototype={
volume:function(b){
b=
parseFloat(b);
if(0<=b&&1>=b){
this._volume=b;
d&&(m.gain.value=b);
for(var c in this._howls)if(this._howls.hasOwnProperty(c)&&!1===this._howls[c]._webAudio)for(b=0;
b<this._howls[c]._audioNode.length;
b++)this._howls[c]._audioNode[b].volume=this._howls[c]._volume*this._volume;
return this
}return d?m.gain.value:this._volume
},mute:function(){
this._setMuted(!0);
return this
},unmute:function(){
this._setMuted(!1);
return this
},_setMuted:function(b){
this._muted=b;
d&&(m.gain.value=b?0:this._volume);
for(var c in this._howls)if(this._howls.hasOwnProperty(c)&&
!1===this._howls[c]._webAudio)for(var f=0;
f<this._howls[c]._audioNode.length;
f++)this._howls[c]._audioNode[f].muted=b
}
};
var y=new p,p=null;
if(!f)var p=new Audio,q={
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
var x=function(b){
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
y._howls.push(this);
this.load()
};
x.prototype={
load:function(){
var d=this,g=null;
if(!f){
for(var m=0;
m<d._urls.length;
m++){
var p,x;
if(d._format)p=d._format;
else if(x=d._urls[m].toLowerCase().split("?")[0],p=
(p=x.match(/.+\.([^?]+)(\?|$)/))&&2<=p.length?p:x.match(/data\:audio\/([^?]+);
/))p=p[1];
else{
d.on("loaderror");
return
}if(q[p]){
g=d._urls[m];
break
}
}if(g){
d._src=g;
if(d._webAudio){
var F=g;
if(F in b)d._duration=b[F].duration,s(d);
else{
var E=new XMLHttpRequest;
E.open("GET",F,!0);
E.responseType="arraybuffer";
E.onload=function(){
c.decodeAudioData(E.response,function(c){
c&&(b[F]=c,s(d,c))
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
var H=new Audio;
d._audioNode.push(H);
H.src=g;
H._pos=0;
H.preload="auto";
H.volume=y._muted?0:d._volume*y.volume();
b[g]=d;
var P=function(){
d._duration=Math.ceil(10*H.duration)/10;
0===Object.getOwnPropertyNames(d._sprite).length&&(d._sprite={
_default:[0,1E3*d._duration]
});
d._loaded||(d._loaded=!0,d.on("load"));
d._autoplay&&d.play();
H.removeEventListener("canplaythrough",P,!1)
};
H.addEventListener("canplaythrough",P,!1);
H.load()
}return d
}
}d.on("loaderror")
},
urls:function(b){
return b?(this.stop(),this._urls="string"===typeof b?[b]:b,this._loaded=!1,this.load(),this):this._urls
},play:function(d,f){
var g=this;
"function"===typeof d&&(f=d);
if(!d||"function"===typeof d)d="_default";
if(!g._loaded)return g.on("load",function(){
g.play(d,f)
}),g;
if(!g._sprite[d])return"function"===typeof f&&f(),g;
g._inactiveNode(function(m){
m._sprite=d;
var q=0<m._pos?m._pos:g._sprite[d][0]/1E3,s=g._sprite[d][1]/1E3-m._pos,p=!(!g._loop&&!g._sprite[d][2]),x="string"===typeof f?f:
Math.round(Date.now()*Math.random())+"",H,P={
id:x,sprite:d,loop:p
};
H=setTimeout(function(){
!g._webAudio&&p&&g.stop(P.id,P.timer).play(d,P.id);
g._webAudio&&!p&&(g._nodeById(P.id).paused=!0,g._nodeById(P.id)._pos=0);
!g._webAudio&&!p&&g.stop(P.id,P.timer);
g.on("end",x)
},1E3*s);
g._onendTimer.push(H);
P.timer=g._onendTimer[g._onendTimer.length-1];
if(g._webAudio){
H=g._sprite[d][0]/1E3;
var M=g._sprite[d][1]/1E3;
m.id=x;
m.paused=!1;
H=[p,H,M];
M=g._nodeById(x);
M.bufferSource=c.createBufferSource();
M.bufferSource.buffer=
b[g._src];
M.bufferSource.connect(M.panner);
M.bufferSource.loop=H[0];
H[0]&&(M.bufferSource.loopStart=H[1],M.bufferSource.loopEnd=H[1]+H[2]);
M.bufferSource.playbackRate.value=g._rate;
g._playStart=c.currentTime;
m.gain.value=g._volume;
"undefined"===typeof m.bufferSource.start?m.bufferSource.noteGrainOn(0,q,s):m.bufferSource.start(0,q,s)
}else if(4===m.readyState)m.id=x,m.currentTime=q,m.muted=y._muted,m.volume=g._volume*y.volume(),setTimeout(function(){
m.play()
},0);
else{
g._clearEndTimer(H);
var za=d,na=
f,sa=function(){
g.play(za,na);
m.removeEventListener("canplaythrough",sa,!1)
};
m.addEventListener("canplaythrough",sa,!1);
return g
}g.on("play");
"function"===typeof f&&f(x);
return g
});
return g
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
b*y.volume());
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
var g=d?f._nodeById(d):f._activeNode();
if(g)return 0<=b?(f.pause(d),g._pos=b,f.play(g._sprite,d),f):f._webAudio?g._pos+(c.currentTime-f._playStart):g.currentTime;
if(0<=b)return f;

for(g=0;
g<f._audioNode.length;
g++)if(f._audioNode[g].paused&&4===f._audioNode[g].readyState)return f._webAudio?f._audioNode[g]._pos:f._audioNode[g].currentTime
},pos3d:function(b,c,d,f){
var g=this;
c="undefined"===typeof c||!c?0:c;
d="undefined"===typeof d||!d?-0.5:d;
if(!g._loaded)return g.on("play",function(){
g.pos3d(b,c,d,f)
}),g;
if(0<=b||0>b){
if(g._webAudio){
var m=f?g._nodeById(f):g._activeNode();
m&&(g._pos3d=[b,c,d],m.panner.setPosition(b,c,d))
}
}else return g._pos3d;
return g
},fade:function(b,c,d,
f,g){
var m=this,q=Math.abs(b-c),s=b>c?"down":"up",q=q/0.01,p=d/q;
if(!m._loaded)return m.on("load",function(){
m.fade(b,c,d,f,g)
}),m;
m.volume(b,g);
for(var x=1;
x<=q;
x++)(function(){
var b=Math.round(1E3*(m._volume+("up"===s?0.01:-0.01)*x))/1E3;
setTimeout(function(){
m.volume(b,g);
b===c&&f&&f()
},p*x)
})()
},fadeIn:function(b,c,d){
return this.volume(0).play().fade(0,b,c,d)
},fadeOut:function(b,c,d,f){
var g=this;
return g.fade(g._volume,b,c,function(){
d&&d();
g.pause(f);
g.on("end")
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
b[d].connect(m);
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
for(var d=this["_on"+b],f=c.toString(),g=0;
g<d.length;
g++)if(f===d[g].toString()){
d.splice(g,1);
break
}return this
},unload:function(){
for(var c=this._audioNode,d=0;
d<this._audioNode.length;
d++)c[d].paused||this.stop(c[d].id),this._webAudio?c[d].disconnect(0):c[d].src="";
c=y._howls.indexOf(this);
null!==c&&0<=c&&y._howls.splice(c,1);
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
Howler:y,Howl:x
}
});
"undefined"!==typeof exports&&(exports.Howler=y,exports.Howl=x);
window.Howler=y;
window.Howl=x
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
if(b instanceof Array)for(var c=[],d=0,f=b.length;
d<f;
d++)c[d]=ig.copy(b[d]);
else for(d in c={

},b)c[d]=ig.copy(b[d]);
return c
},merge:function(b,c){
for(var d in c){
var f=c[d];
if("object"!=
typeof f||f instanceof HTMLElement||f instanceof ig.Class)b[d]=f;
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
b[c]=b["ms"+f]=b["moz"+f]=b["webkit"+f]=b["o"+f]=d
},getVendorAttribute:function(b,c){
var d=c.charAt(0).toUpperCase()+
c.substr(1);
return b[c]||b["ms"+d]||b["moz"+d]||b["webkit"+d]||b["o"+d]
},normalizeVendorAttribute:function(b,c){
var d=ig.getVendorAttribute(b,c);
!b[c]&&d&&(b[c]=d)
},getImagePixels:function(b,c,d,f,g){
var m=ig.$new("canvas");
m.width=b.width;
m.height=b.height;
var p=m.getContext("2d");
ig.System.SCALE.CRISP(m,p);
var y=ig.getVendorAttribute(p,"backingStorePixelRatio")||1;
ig.normalizeVendorAttribute(p,"getImageDataHD");
var F=b.width/y,E=b.height/y;
m.width=Math.ceil(F);
m.height=Math.ceil(E);
p.drawImage(b,
0,0,F,E);
return 1===y?p.getImageData(c,d,f,g):p.getImageDataHD(c,d,f,g)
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
var d=ig.prefix+ig.lib+b.replace(/\./g,"/")+".js"+ig.nocache,f=ig.$new("script");
f.type="text/javascript";
f.src=d;
f.onload=function(){
ig._waitForOnload--;
ig._execModules()
};
f.onerror=function(){
throw"Failed to load module "+
b+" at "+d+" required from "+c;

};
ig.$("head")[0].appendChild(f)
},_execModules:function(){
for(var b=!1,c=0;
c<ig._loadQueue.length;
c++){
for(var d=ig._loadQueue[c],f=!0,g=0;
g<d.requires.length;
g++){
var m=d.requires[g];
ig.modules[m]?ig.modules[m].loaded||(f=!1):(f=!1,ig._loadScript(m,d.name))
}f&&d.body&&(ig._loadQueue.splice(c,1),d.loaded=!0,d.body(),b=!0,c--)
}if(b)ig._execModules();
else if(!ig.baked&&0==ig._waitForOnload&&0!=ig._loadQueue.length){
b=[];
for(c=0;
c<ig._loadQueue.length;
c++){
f=[];
m=ig._loadQueue[c].requires;

for(g=0;
g<m.length;
g++)d=ig.modules[m[g]],(!d||!d.loaded)&&f.push(m[g]);
b.push(ig._loadQueue[c].name+" (requires: "+f.join(", ")+")")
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
var f=1,g={

};
b.ig.setAnimation=function(c,d){
var m=f++;
g[m]=!0;
var l=function(){
g[m]&&(b.requestAnimationFrame(l,d),c())
};
b.requestAnimationFrame(l,d);
return m
};
b.ig.clearAnimation=function(b){
delete g[b]
}
}else b.ig.setAnimation=function(c){
return b.setInterval(c,1E3/60)
},b.ig.clearAnimation=function(c){
b.clearInterval(c)
};
var m=!1,p=/xyz/.test(function(){
xyz
})?/\bparent\b/:
/.*/;
b.ig.Class=function(){

};
var y=function(b){
var c=this.prototype,d={

},f;
for(f in b)"function"==typeof b[f]&&"function"==typeof c[f]&&p.test(b[f])?(d[f]=c[f],c[f]=function(b,c){
return function(){
var f=this.parent;
this.parent=d[b];
var g=c.apply(this,arguments);
this.parent=f;
return g
}
}(f,b[f])):c[f]=b[f]
};
b.ig.Class.extend=function(c){
function d(){
if(!m){
if(this.staticInstantiate){
var b=this.staticInstantiate.apply(this,arguments);
if(b)return b
}for(var c in this)"object"==typeof this[c]&&(this[c]=
ig.copy(this[c]));
this.init&&this.init.apply(this,arguments)
}return this
}var f=this.prototype;
m=!0;
var g=new this;
m=!1;
for(var n in c)g[n]="function"==typeof c[n]&&"function"==typeof f[n]&&p.test(c[n])?function(b,c){
return function(){
var d=this.parent;
this.parent=f[b];
var g=c.apply(this,arguments);
this.parent=d;
return g
}
}(n,c[n]):c[n];
d.prototype=g;
d.constructor=d;
d.extend=b.ig.Class.extend;
d.inject=y;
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
var c=this.width*b,d=this.height*b,f=ig.$new("canvas");

f.width=this.width;
f.height=this.height;
f=f.getContext("2d");
f.drawImage(this.data,0,0,this.width,this.height,0,0,this.width,this.height);
var f=f.getImageData(0,0,this.width,this.height),g=ig.$new("canvas");
g.width=c;
g.height=d;
for(var m=g.getContext("2d"),p=m.getImageData(0,0,c,d),y=0;
y<d;
y++)for(var q=0;
q<c;
q++){
var x=4*(Math.floor(y/b)*this.width+Math.floor(q/b)),s=4*(y*c+q);
p.data[s]=f.data[x];
p.data[s+1]=f.data[x+1];
p.data[s+2]=f.data[x+2];
p.data[s+3]=f.data[x+3]
}m.putImageData(p,0,0);
this.data=
g
},draw:function(b,c,d,f,g,m){
if(this.loaded){
var p=ig.system.scale;
g=(g?g:this.width)*p;
m=(m?m:this.height)*p;
ig.system.context.drawImage(this.data,d?d*p:0,f?f*p:0,g,m,ig.system.getDrawPos(b),ig.system.getDrawPos(c),g,m);
ig.Image.drawCount++
}
},drawTile:function(b,c,d,f,g,m,p){
g=g?g:f;
if(this.loaded&&!(f>this.width||g>this.height)){
var y=ig.system.scale,q=Math.floor(f*y),x=Math.floor(g*y),s=m?-1:1,l=p?-1:1;
if(m||p)ig.system.context.save(),ig.system.context.scale(s,l);
ig.system.context.drawImage(this.data,
Math.floor(d*f)%this.width*y,Math.floor(d*f/this.width)*g*y,q,x,ig.system.getDrawPos(b)*s-(m?q:0),ig.system.getDrawPos(c)*l-(p?x:0),q,x);
(m||p)&&ig.system.context.restore();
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
for(var g=this.height+this.lineSpacing,m=0;
m<b.length;
m++)this.draw(b[m],c,d+m*g,f)
}else{
if(f==ig.Font.ALIGN.RIGHT||f==ig.Font.ALIGN.CENTER)m=this._widthForLine(b),c-=f==ig.Font.ALIGN.CENTER?m/2:m;
1!==this.alpha&&(ig.system.context.globalAlpha=this.alpha);
for(m=0;
m<b.length;
m++)f=b.charCodeAt(m),
c+=this._drawChar(f-this.firstChar,c,d);
1!==this.alpha&&(ig.system.context.globalAlpha=1);
ig.Image.drawCount+=b.length
}
},_drawChar:function(b,c,d){
if(!this.loaded||0>b||b>=this.indices.length)return 0;
var f=ig.system.scale,g=this.widthMap[b]*f,m=(this.height-2)*f;
ig.system.context.drawImage(this.data,this.indices[b]*f,0,g,m,ig.system.getDrawPos(c),ig.system.getDrawPos(d),g,m);
return this.widthMap[b]+this.letterSpacing
},_loadMetrics:function(b){
this.height=b.height-1;
this.widthMap=[];
this.indices=
[];
for(var c=ig.getImagePixels(b,0,b.height-1,b.width,1),d=0,f=0,g=0;
g<b.width;
g++){
var m=4*g+3;
0!=c.data[m]?f++:0==c.data[m]&&f&&(this.widthMap.push(f),this.indices.push(g-f),d++,f=0)
}this.widthMap.push(f);
this.indices.push(g-f)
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
var f=ig.prefix+b.replace(/[^\.]+$/,this.format.ext)+ig.nocache;
if(this.clips[b]){
if(c&&this.clips[b].length<ig.Sound.channels)for(c=this.clips[b].length;
c<ig.Sound.channels;
c++){
var g=new Audio(f);
g.load();

this.clips[b].push(g)
}return this.clips[b][0]
}var m=new Audio(f);
d&&(m.addEventListener("canplaythrough",function y(c){
m.removeEventListener("canplaythrough",y,!1);
d(b,!0,c)
},!1),m.addEventListener("error",function(c){
d(b,!0,c)
},!1));
m.preload="auto";
m.load();
this.clips[b]=[m];
if(c)for(c=1;
c<ig.Sound.channels;
c++)g=new Audio(f),g.load(),this.clips[b].push(g);
return m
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
fps:30,width:320,height:240,realWidth:320,realHeight:240,scale:1,tick:0,animationId:0,newGameClass:null,running:!1,delegate:null,clock:null,canvas:null,context:null,init:function(b,c,d,f,g){
this.fps=c;
this.clock=new ig.Timer;
this.canvas=ig.$(b);
this.resize(d,f,g);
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
ig.system.canvas,d=0,f=0;
null!=c;
)d+=c.offsetLeft,f+=c.offsetTop,c=c.offsetParent;
var c=b.pageX,g=b.pageY;
b.touches&&(c=b.touches[0].clientX,g=b.touches[0].clientY);
this.mouse.x=(c-d)/ig.system.scale;
this.mouse.y=(g-f)/ig.system.scale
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
var d=ig.$(b),f=this;
d.addEventListener("touchstart",function(b){
f.touchStart(b,c)
},!1);
d.addEventListener("touchend",function(b){
f.touchEnd(b,c)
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
name:"gun",path:"media/audio/game/gun"
},{
name:"gun2",path:"media/audio/game/gun2"
},{
name:"click",path:"media/audio/game/click"
},{
name:"cash_register",path:"media/audio/game/cash-register"
},{
name:"equip",path:"media/audio/game/equip"
},{
name:"tomb",path:"media/audio/game/tomb"
},{
name:"charge",path:"media/audio/game/charge"
},{
name:"fight",path:"media/audio/game/fight"
},{
name:"bring",path:"media/audio/game/bring"
},{
name:"perfect",path:"media/audio/game/perfect"
},{
name:"win",path:"media/audio/game/complete-level"
}],
debug:!1,init:function(){
ig.ua.mobile?(this.initSfx(),this.initVoSfx(),this.setupJukebox()):(this.initSfx(),this.initVoSfx(),this.setupDesktopMusic());
this.setupWindowHandler()
},allVoSoundLoaded:function(){
if(this.voSoundLoaded.length>=this.voSoundsToLoad.length){
this.debug&&console.log("Vo ready");
for(index=0;
index<this.voSoundLoaded.length;
index++)this.voSoundLoaded[index].on("end",function(b){
b.isPlaying=!1;
this.soundBuffer.pop()
}.bind(this,this.voSoundLoaded[index])),this.voSoundLoaded[index].on("play",
function(b){
b.isPlaying=!0
}.bind(this,this.voSoundLoaded[index]));
return!0
}return!1
},allSfxSoundLoaded:function(){
return this.sfxSoundLoaded.length>=this.sfxSoundsToLoad.length?!0:!1
},stopBackgroundMusic:function(){
ig.ua.mobile?(this.pausePosition=this.jukebox.player.pause(),this.bgmPlaying=!1):(this.bgmPlaying=!1,ig.music.pause())
},playBackgroundMusic:function(){
ig.ua.mobile?(this.pausePosition?this.jukebox.player.resume(this.pausePosition):this.jukebox.player.play(this.jukebox.player.settings.spritemap.music.start,
!0),this.bgmPlaying=!0):(this.bgmPlaying=!0,ig.music.play())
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
var f=c+this.formats.ogg;
c+=this.formats.mp3;
this.SOUNDID[b]=b;
this[b]=
d?new Howl({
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
},focusBlurMute:function(){
this.forceMuted||("MUTED"!=ig.game.storage.get("SOUND")&&ig.game.storage.set("SOUND","BLURMUTE"),this.mute())
},focusBlurUnmute:function(){
!this.forceMuted&&
!0!=ig.game.muteSound&&("MUTED"!=ig.game.storage.get("SOUND")&&ig.game.storage.set("SOUND","BLURUNMUTE"),this.unmute())
},setForceMuted:function(b){
this.forceMuted=b
},mute:function(){
this._muteSounds();
ig.ua.mobile?this.jukebox&&(this.jukebox.player.pause(),this.jukebox.player.setVolume(0.01)):ig.music.volume=0;
this.muted=!0
},unmute:function(){
this._unMuteSounds();
ig.ua.mobile?this.jukebox&&(this.jukebox.player.resume(),this.jukebox.player.setVolume(1)):ig.music.volume=1;
this.muted=!1
},setupWindowHandler:function(){
"true"===
getQueryVariable("webview")?($(window).focus(function(){
ig.ua.mobile&&ig.game&&ig.game.resumeGame();
ig.soundHandler&&ig.soundHandler.focusBlurUnmute()
}),$(window).blur(function(){
ig.soundHandler&&ig.soundHandler.focusBlurMute()
})):(window.onfocus=function(){
ig.ua.mobile&&ig.game&&ig.game.resumeGame();
ig.soundHandler&&ig.soundHandler.focusBlurUnmute()
},window.onblur=function(){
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
ig.music.add("media/audio/game/bgm.*","bgm")
},
setupJukebox:function(){
ig.ua.mobile&&(this.jukebox=new ig.Jukebox)
},forceLoopBGM:function(){
!this.forceMuted&&this.jukebox&&this.jukebox.player&&(this.jukebox.player.getCurrentTime()||this.jukebox.player.resume(),this.jukebox.player.settings.spritemap.music&&this.jukebox.player.settings.spritemap.music.loop?this.jukebox.player.getCurrentTime()>=this.jukebox.player.settings.spritemap.music.end&&this.jukebox.player.resume(this.jukebox.player.settings.spritemap.music.start):this.jukebox.player.isPlaying&&
this.jukebox.player.isPlaying.loop?this.jukebox.player.getCurrentTime()>=this.jukebox.player.isPlaying.end&&this.jukebox.player.resume(this.jukebox.player.isPlaying.start):this.jukebox.player.backgroundMusic&&this.jukebox.player.backgroundMusic.loop&&this.jukebox.player.getCurrentTime()>=this.jukebox.player.backgroundMusic.end&&this.jukebox.player.resume(this.jukebox.player.backgroundMusic.start))
}
})
});
ig.baked=!0;

ig.module("impact.impact").requires("dom.ready","impact.loader","impact.system","impact.input","impact.sound","impact.sound-handler").defines(function(){
ig.main=function(b,c,d,f,g,m,p){
ig.system=new ig.System(b,d,f,g,m||1);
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
},addAnim:function(b,c,d,f){
if(!this.animSheet)throw"No animSheet to add the animation "+b+" to.";
c=new ig.Animation(this.animSheet,c,d,f);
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
},getNewVelocity:function(b,c,d,f){
return c?(b+c*ig.system.tick).limit(-f,f):d?(c=d*ig.system.tick,0<b-c?b-c:0>b+c?b+c:0):b.limit(-f,f)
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
var f=
b.pos.x+b.size.x-c.pos.x;
d?(d.vel.x=-d.vel.x*d.bounciness+(b===d?c:b).vel.x,c=ig.game.collisionMap.trace(d.pos.x,d.pos.y,d==b?-f:f,0,d.size.x,d.size.y),d.pos.x=c.pos.x):(d=(b.vel.x-c.vel.x)/2,b.vel.x=-d,c.vel.x=d,d=ig.game.collisionMap.trace(b.pos.x,b.pos.y,-f/2,0,b.size.x,b.size.y),b.pos.x=Math.floor(d.pos.x),b=ig.game.collisionMap.trace(c.pos.x,c.pos.y,f/2,0,c.size.x,c.size.y),c.pos.x=Math.ceil(b.pos.x))
};
ig.Entity.seperateOnYAxis=function(b,c,d){
var f=b.pos.y+b.size.y-c.pos.y;
if(d){
c=b===d?c:b;

d.vel.y=-d.vel.y*d.bounciness+c.vel.y;
var g=0;
d==b&&Math.abs(d.vel.y-c.vel.y)<d.minBounceVelocity&&(d.standing=!0,g=c.vel.x*ig.system.tick);
b=ig.game.collisionMap.trace(d.pos.x,d.pos.y,g,d==b?-f:f,d.size.x,d.size.y);
d.pos.y=b.pos.y;
d.pos.x=b.pos.x
}else ig.game.gravity&&(c.standing||0<b.vel.y)?(d=ig.game.collisionMap.trace(b.pos.x,b.pos.y,0,-(b.pos.y+b.size.y-c.pos.y),b.size.x,b.size.y),b.pos.y=d.pos.y,0<b.bounciness&&b.vel.y>b.minBounceVelocity?b.vel.y*=-b.bounciness:(b.standing=!0,b.vel.y=0)):(d=
(b.vel.y-c.vel.y)/2,b.vel.y=-d,c.vel.y=d,g=c.vel.x*ig.system.tick,d=ig.game.collisionMap.trace(b.pos.x,b.pos.y,g,-f/2,b.size.x,b.size.y),b.pos.y=d.pos.y,b=ig.game.collisionMap.trace(c.pos.x,c.pos.y,0,f/2,c.size.x,c.size.y),c.pos.y=b.pos.y)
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
var d=Math.floor(b/this.tilesize),f=Math.floor(c/this.tilesize);
return 0<=d&&d<this.width&&0<=f&&f<this.height?this.data[f][d]:0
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
for(var m in this.tiledef)m|0>this.lastSlope&&(this.lastSlope=m|0)
},trace:function(b,c,g,m,p,y){
var q={
collision:{
x:!1,y:!1,slope:!1
},pos:{
x:b,y:c
},tile:{
x:0,y:0
}
},x=Math.ceil(Math.max(Math.abs(g),Math.abs(m))/this.tilesize);
if(1<x)for(var s=g/x,l=m/x,n=0;
n<x&&(s||l)&&!(this._traceStep(q,
b,c,s,l,p,y,g,m,n),b=q.pos.x,c=q.pos.y,q.collision.x&&(g=s=0),q.collision.y&&(m=l=0),q.collision.slope);
n++);
else this._traceStep(q,b,c,g,m,p,y,g,m,0);
return q
},_traceStep:function(b,c,g,m,p,y,q,x,s,l){
b.pos.x+=m;
b.pos.y+=p;
var n=0;
if(m){
var u=0<m?y:0,D=0>m?this.tilesize:0,n=Math.max(Math.floor(g/this.tilesize),0),N=Math.min(Math.ceil((g+q)/this.tilesize),this.height);
m=Math.floor((b.pos.x+u)/this.tilesize);
var F=Math.floor((c+u)/this.tilesize);
if(0<l||m==F||0>F||F>=this.width)F=-1;
if(0<=m&&m<this.width)for(var E=
n;
E<N&&!(-1!=F&&(n=this.data[E][F],1<n&&n<=this.lastSlope&&this._checkTileDef(b,n,c,g,x,s,y,q,F,E)));
E++)if(n=this.data[E][m],1==n||n>this.lastSlope||1<n&&this._checkTileDef(b,n,c,g,x,s,y,q,m,E)){
if(1<n&&n<=this.lastSlope&&b.collision.slope)break;
b.collision.x=!0;
b.tile.x=n;
c=b.pos.x=m*this.tilesize-u+D;
x=0;
break
}
}if(p){
u=0<p?q:0;
p=0>p?this.tilesize:0;
n=Math.max(Math.floor(b.pos.x/this.tilesize),0);
D=Math.min(Math.ceil((b.pos.x+y)/this.tilesize),this.width);
E=Math.floor((b.pos.y+u)/this.tilesize);

N=Math.floor((g+u)/this.tilesize);
if(0<l||E==N||0>N||N>=this.height)N=-1;
if(0<=E&&E<this.height)for(m=n;
m<D&&!(-1!=N&&(n=this.data[N][m],1<n&&n<=this.lastSlope&&this._checkTileDef(b,n,c,g,x,s,y,q,m,N)));
m++)if(n=this.data[E][m],1==n||n>this.lastSlope||1<n&&this._checkTileDef(b,n,c,g,x,s,y,q,m,E)){
if(1<n&&n<=this.lastSlope&&b.collision.slope)break;
b.collision.y=!0;
b.tile.y=n;
b.pos.y=E*this.tilesize-u+p;
break
}
}
},_checkTileDef:function(b,c,g,m,p,y,q,x,s,l){
var n=this.tiledef[c];
if(!n)return!1;
c=(n[2]-
n[0])*this.tilesize;
var u=(n[3]-n[1])*this.tilesize,D=n[4];
q=g+p+(0>u?q:0)-(s+n[0])*this.tilesize;
x=m+y+(0<c?x:0)-(l+n[1])*this.tilesize;
if(0<c*x-u*q){
if(0>p*-u+y*c)return D;
s=Math.sqrt(c*c+u*u);
l=u/s;
s=-c/s;
var N=q*l+x*s,n=l*N,N=s*N;
if(n*n+N*N>=p*p+y*y)return D||0.5>c*(x-y)-u*(q-p);
b.pos.x=g+p-n;
b.pos.y=m+y-N;
b.collision.slope={
x:c,y:u,nx:l,ny:s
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
var b=this.width*this.tilesize*ig.system.scale,c=this.height*this.tilesize*ig.system.scale,d=Math.ceil(b/this.chunkSize),f=Math.ceil(c/this.chunkSize);
this.preRenderedChunks=[];
for(var g=0;
g<f;
g++){
this.preRenderedChunks[g]=[];
for(var m=0;
m<d;
m++)this.preRenderedChunks[g][m]=this.preRenderChunk(m,g,m==d-1?b-m*this.chunkSize:this.chunkSize,g==f-1?c-g*this.chunkSize:this.chunkSize)
}
},preRenderChunk:function(b,
c,d,f){
var g=d/this.tilesize/ig.system.scale+1,m=f/this.tilesize/ig.system.scale+1,p=b*this.chunkSize/ig.system.scale%this.tilesize,y=c*this.chunkSize/ig.system.scale%this.tilesize;
b=Math.floor(b*this.chunkSize/this.tilesize/ig.system.scale);
c=Math.floor(c*this.chunkSize/this.tilesize/ig.system.scale);
var q=ig.$new("canvas");
q.width=d;
q.height=f;
d=ig.system.context;
ig.system.context=q.getContext("2d");
for(f=0;
f<g;
f++)for(var x=0;
x<m;
x++)if(f+b<this.width&&x+c<this.height){
var s=this.data[x+c][f+b];

s&&this.tiles.drawTile(f*this.tilesize-p,x*this.tilesize-y,s-1,this.tilesize)
}ig.system.context=d;
return q
},draw:function(){
this.tiles.loaded&&this.enabled&&(this.preRender?this.drawPreRendered():this.drawTiled())
},drawPreRendered:function(){
this.preRenderedChunks||this.preRenderMapToChunks();
var b=ig.system.getDrawPos(this.scroll.x),c=ig.system.getDrawPos(this.scroll.y);
this.repeat&&(b%=this.width*this.tilesize*ig.system.scale,c%=this.height*this.tilesize*ig.system.scale);
var d=Math.max(Math.floor(b/
this.chunkSize),0),f=Math.max(Math.floor(c/this.chunkSize),0),g=Math.ceil((b+ig.system.realWidth)/this.chunkSize),m=Math.ceil((c+ig.system.realHeight)/this.chunkSize),p=this.preRenderedChunks[0].length,y=this.preRenderedChunks.length;
this.repeat||(g=Math.min(g,p),m=Math.min(m,y));
for(var q=0;
f<m;
f++){
for(var x=0,s=d;
s<g;
s++){
var l=this.preRenderedChunks[f%y][s%p],n=-b+s*this.chunkSize-x,u=-c+f*this.chunkSize-q;
ig.system.context.drawImage(l,n,u);
ig.Image.drawCount++;
this.debugChunks&&(ig.system.context.strokeStyle=
"#f0f",ig.system.context.strokeRect(n,u,this.chunkSize,this.chunkSize));
this.repeat&&l.width<this.chunkSize&&n+l.width<ig.system.realWidth&&(x=this.chunkSize-l.width,g++)
}this.repeat&&l.height<this.chunkSize&&u+l.height<ig.system.realHeight&&(q=this.chunkSize-l.height,m++)
}
},drawTiled:function(){
for(var b=0,c=null,d=(this.scroll.x/this.tilesize).toInt(),f=(this.scroll.y/this.tilesize).toInt(),g=this.scroll.x%this.tilesize,m=this.scroll.y%this.tilesize,p=-g-this.tilesize,g=ig.system.width+this.tilesize-
g,y=ig.system.height+this.tilesize-m,q=-1,m=-m-this.tilesize;
m<y;
q++,m+=this.tilesize){
var x=q+f;
if(x>=this.height||0>x){
if(!this.repeat)continue;
x=0<x?x%this.height:(x+1)%this.height+this.height-1
}for(var s=-1,l=p;
l<g;
s++,l+=this.tilesize){
b=s+d;
if(b>=this.width||0>b){
if(!this.repeat)continue;
b=0<b?b%this.width:(b+1)%this.width+this.width-1
}if(b=this.data[x][b])(c=this.anims[b-1])?c.draw(l,m):this.tiles.drawTile(l,m,b-1,this.tilesize)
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
var f=new ig.BackgroundMap(d.tilesize,d.data,d.tilesetName);
f.anims=this.backgroundAnims[d.tilesetName]||{

};
f.repeat=d.repeat;
f.distance=d.distance;
f.foreground=!!d.foreground;
f.preRender=!!d.preRender;
f.name=
d.name;
this.backgroundMaps.push(f)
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
var f=new ig.BackgroundMap(d.tilesize,d.data,d.tilesetName);

f.anims=this.backgroundAnims[d.tilesetName]||{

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
},
getEntitiesByType:function(b){
b="string"===typeof b?ig.global[b]:b;
for(var c=[],d=0;
d<this.entities.length;
d++){
var f=this.entities[d];
f instanceof b&&!f._killed&&c.push(f)
}return c
},spawnEntity:function(b,c,d,f){
var g="string"===typeof b?ig.global[b]:b;
if(!g)throw"Can't spawn entity of type "+b;
b=new g(c,d,f||{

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
this.updateEntities();
this.checkEntities();
for(var b=0;
b<this._deferredKill.length;
b++)this.entities.erase(this._deferredKill[b]);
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

},g=Math.floor(d.pos.y/this.cellSize),m=Math.floor((d.pos.x+d.size.x)/this.cellSize)+1,p=Math.floor((d.pos.y+d.size.y)/this.cellSize)+1,y=Math.floor(d.pos.x/this.cellSize);
y<m;
y++)for(var q=g;
q<p;
q++)if(b[y])if(b[y][q]){
for(var x=b[y][q],s=0;
s<x.length;
s++)d.touches(x[s])&&!f[x[s].id]&&(f[x[s].id]=!0,ig.Entity.checkPair(d,x[s]));
x.push(d)
}else b[y][q]=[d];
else b[y]={

},b[y][q]=[d]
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
var f=b.options[d];
c.addOption(new ig.DebugOption(f.name,f.object,f.property))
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
f=!1;
for(d=1;
d<this.panelMenu.childNodes.length;
d++){
var g=this.panelMenu.childNodes[d];
if(g.textContent>c.label){
this.panelMenu.insertBefore(b,g);
f=!0;
break
}
}f||this.panelMenu.appendChild(b)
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
},_debugDrawLine:function(b,c,d,f,g){
ig.system.context.strokeStyle=b;
ig.system.context.lineWidth=1;
ig.system.context.beginPath();
ig.system.context.moveTo(ig.system.getDrawPos(c-ig.game.screen.x),ig.system.getDrawPos(d-ig.game.screen.y));
ig.system.context.lineTo(ig.system.getDrawPos(f-ig.game.screen.x),ig.system.getDrawPos(g-ig.game.screen.y));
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
var c=this.maps[b],d=new ig.DebugPanel(b,"Layer "+b),f=new ig.$new("strong");
f.textContent=b+": "+c.tiles.path;
d.container.appendChild(f);
d.addOption(new ig.DebugOption("Enabled",c,"enabled"));
d.addOption(new ig.DebugOption("Pre Rendered",c,"preRender"));
d.addOption(new ig.DebugOption("Show Chunks",c,"debugChunks"));
this.generateMiniMap(d,c,b);
this.addPanel(d)
}
}
},generateMiniMap:function(b,c,d){
var f=ig.system.scale,g=ig.$new("canvas"),
m=g.getContext("2d"),p=c.tiles.width*f,y=c.tiles.height*f,q=p/c.tilesize;
m.drawImage(c.tiles.data,0,0,p,y,0,0,q,y/c.tilesize);
m=ig.$new("canvas");
m.width=c.width*f;
m.height=c.height*f;
var x=m.getContext("2d");
ig.game.clearColor&&(x.fillStyle=ig.game.clearColor,x.fillRect(0,0,p,y));
for(y=p=0;
y<c.width;
y++)for(var s=0;
s<c.height;
s++)(p=c.data[s][y])&&x.drawImage(g,Math.floor((p-1)*f%q),Math.floor((p-1)*f/q)*f,f,f,y*f,s*f,f,f);
g=ig.$new("div");
g.className="ig_debug_map_container";
g.style.width=c.width*
f+"px";
g.style.height=c.height*f+"px";
q=ig.$new("div");
q.className="ig_debug_map_screen";
q.style.width=ig.system.width/c.tilesize*f-2+"px";
q.style.height=ig.system.height/c.tilesize*f-2+"px";
this.mapScreens[d]=q;
g.appendChild(m);
g.appendChild(q);
b.container.appendChild(g)
},afterRun:function(){
for(var b=ig.system.scale,c=0;
c<this.maps.length;
c++){
var d=this.maps[c],f=this.mapScreens[c];
if(d&&f){
var g=d.scroll.x/d.tilesize,m=d.scroll.y/d.tilesize;
d.repeat&&(g%=d.width,m%=d.height);
f.style.left=g*b+
"px";
f.style.top=m*b+"px"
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
var f=ig.$new("span");
f.className="ig_debug_legend_color";
f.style.backgroundColor=d;
var g=ig.$new("span");
g.className="ig_debug_legend_number";
g.appendChild(document.createTextNode("0"));
var m=ig.$new("span");
m.className="ig_debug_legend";
m.appendChild(f);
m.appendChild(document.createTextNode(c+" ("));
m.appendChild(g);
m.appendChild(document.createTextNode("ms)"));
this.container.appendChild(m);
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
var f=this.clocks[d];
f.html.textContent=f.avg.toFixed(2);
if(f.color&&0<f.current){
this.ctx.fillStyle=f.color;
var g=f.current*this.msHeight,c=c-g;
this.ctx.fillRect(b,c,1,g);
f.current=0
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
splashDesktop:new ig.Image("media/graphics/game/background/day.png"),splashMobile:new ig.Image("media/graphics/game/background/day.png"),title:new ig.Image("media/graphics/game/props/title.png"),customAnim:new ig.AnimationSheet("media/graphics/game/characters/health.png",167,35),init:function(b,c){
this.parent(b,c);
this.setupCustomAnimation();
ig.ua.mobile&&_SETTINGS.Ad.Mobile.Preroll.Enabled&&
MobileAdInGamePreroll.Initialize()
},update:function(){
this.animate()
},end:function(){
this.parent();
var b=0<=document.URL.indexOf("localhost")?500:3E3;
window.setTimeout("ig.system.setGame(MyGame)",b)
},setupCustomAnimation:function(){
this.customAnim=new ig.Animation(this.customAnim,0.05,[0,1,2,3,4,5,6,7,8,9,10,11,12,13,14,15,16,17,18,19,20,21,22,23,24,25]);
this.customAnim.currentFrame=0;
ig.loadingScreen=this;
ig.loadingScreen.animationTimer=window.setInterval("ig.loadingScreen.animate()",100)
},animate:function(){
this.customAnim.currentFrame=
0.08>=this.status?24:0.16>=this.status&&0.08<=this.status?22:0.24>=this.status&&0.16<=this.status?20:0.32>=this.status&&0.24<=this.status?18:0.4>=this.status&&0.32<=this.status?16:0.48>=this.status&&0.4<=this.status?14:0.56>=this.status&&0.48<=this.status?12:0.64>=this.status&&0.56<=this.status?10:0.72>=this.status&&0.64<=this.status?8:0.8>=this.status&&0.72<=this.status?6:0.88>=this.status&&0.8<=this.status?4:0.94>=this.status&&0.88<=this.status?2:0;
this.customAnim.gotoFrame(this.customAnim.currentFrame)
},
draw:function(){
ig.system.context.font="35px Rustle";
ig.system.context.fillText("test",-50,-50);
ig.system.context.font="35px Rustle";
ig.system.context.fillText("test",-50,-50);
ig.system.context.clearRect(0,0,480,640);
this._drawStatus+=(this.status-this._drawStatus)/5;
ig.ua.mobile?this.splashMobile.draw(0,0):this.splashDesktop.draw(0,0);
this.title.draw(98,20);
this.customAnim.draw(236.5,250);
ig.system.context.save();
ig.system.context.font="32px Rustle";
ig.system.context.fillStyle="#ffffff";
ig.system.context.textAlign=
"center";
ig.system.context.measureText("LOADING");
ig.system.context.measureText("m");
ig.system.context.fillText("LOADING",320,330);
ig.system.context.restore()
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
var g={

},m={

},p={

},y=0,q=!1,x=!1,s=!1;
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
s=b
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
y=0;
-1==b.tweens.indexOf(this)&&b.tweens.push(this);
x=!0;
q=new ig.Timer;
for(var d in c)this.initEnd(d,c,m);
for(d in m)this.initStart(d,m,b,g),this.initDelta(d,p,b,m)
};
this.initDelta=function(b,c,d,f){
if("object"!==typeof f[b])c[b]=f[b]-d[b];
else for(subprop in f[b])c[b]||(c[b]={

}),this.initDelta(subprop,c[b],d[b],f[b])
};
this.propUpdate=function(b,c,d,f,g){
if("object"!==typeof d[b])c[b]="undefined"!=typeof d[b]?
d[b]+f[b]*g:c[b];
else for(subprop in d[b])this.propUpdate(subprop,c[b],d[b],f[b],g)
};
this.propSet=function(b,c,d){
if("object"!==typeof c[b])d[b]=c[b];
else for(subprop in c[b])d[b]||(d[b]={

}),this.propSet(subprop,c[b],d[b])
};
this.update=function(){
if(!x)return!1;
if(this.delay){
if(q.delta()<this.delay)return;
this.delay=0;
q.reset()
}if(this.paused||this.complete)return!1;
var c=(q.delta()+y)/this.duration,c=1<c?1:c,d=this.easing(c);
for(property in p)this.propUpdate(property,b,g,p,d);
if(1<=c){
if(0==this.loopNum||
!this.loop){
this.complete=!0;
if(this.onComplete)this.onComplete();
s&&s.start();
return!1
}if(this.loop==ig.Tween.Loop.Revert){
for(property in g)this.propSet(property,g,b);
y=0;
q.reset();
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
for(property in m)this.initDelta(property,p,b,m);
y=0;
q.reset();
-1!=this.loopNum&&this.loopNum--
}
}
};
this.pause=function(){
this.paused=!0;
y+=q.delta()
};
this.resume=function(){
this.paused=
!1;
q.reset()
};
this.stop=function(b){
b&&(this.loop=this.complete=this.paused=!1,y+=d,this.update());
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
resources:["media/audio/game/bgm.mp3","media/audio/game/bgm.ogg"],autoplay:"music",spritemap:{
music:{
start:0,end:28.63,loop:!0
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
c,d,f){
var g=ig.$new("div");
g.id=b;
document.body.appendChild(g);
$("#"+g.id).css("float","left");
$("#"+g.id).css("position","absolute");
if(ig.ua.mobile){
var m=window.innerHeight/mobileHeight,p=window.innerWidth/mobileWidth;
$("#"+g.id).css("left",this.pos.x*p);
$("#"+g.id).css("top",this.pos.y*m);
$("#"+g.id).css("width",this.size.x*p);
$("#"+g.id).css("height",this.size.y*m)
}else m=w/2-destW/2,p=h/2-destH/2,console.log(m,p),$("#"+g.id).css("left",m+this.pos.x*multiplier),$("#"+g.id).css("top",p+this.pos.y*
multiplier),$("#"+g.id).css("width",this.size.x*multiplier),$("#"+g.id).css("height",this.size.y*multiplier);
f?$("#"+g.id).html("<a target='_blank' href='"+c+"'><img style='width:100%;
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
ig.system.context.fillStyle="#000";
ig.system.context.font="12px Arial";
320>=ig.system.width?ig.system.context.this.parent()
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
centralize=
!1;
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
_SETTINGS.Branding.Logo.LinkEnabled&&(console.log("logo link enabled"),this.checkClickableLayer(b,_SETTINGS.Branding.Logo.Link,!0));
console.log("branding logo spawed ...")
},doesClickableLayerExist:function(b){
for(k in dynamicClickableEntityDivs)if(k==
b)return!0;
return!1
},checkClickableLayer:function(b,c,d){
"undefined"==typeof wm&&(this.doesClickableLayerExist(b)?(ig.game.showOverlay([b]),$("#"+b).find("[href]").attr("href",c)):this.createClickableOutboundLayer(b,c,"media/graphics/misc/invisible.png",d))
},createClickableOutboundLayer:function(b,c,d,f){
var g=ig.$new("div");
g.id=b;
document.body.appendChild(g);
$("#"+g.id).css("float","left");
$("#"+g.id).css("position","absolute");
if(ig.ua.mobile){
var m=window.innerHeight/mobileHeight,p=window.innerWidth/
mobileWidth;
$("#"+g.id).css("left",this.pos.x*p);
$("#"+g.id).css("top",this.pos.y*m);
$("#"+g.id).css("width",this.size.x*p);
$("#"+g.id).css("height",this.size.y*m)
}else m=w/2-destW/2,p=h/2-destH/2,console.log(m,p),$("#"+g.id).css("left",m+this.pos.x*multiplier),$("#"+g.id).css("top",p+this.pos.y*multiplier),$("#"+g.id).css("width",this.size.x*multiplier),$("#"+g.id).css("height",this.size.y*multiplier);
f?$("#"+g.id).html("<a target='_blank' href='"+c+"'><img style='width:100%;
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
},createClickableOutboundLayer:function(b,c,d,f){
var g=ig.$new("div");
g.id=b;
document.body.appendChild(g);
$("#"+g.id).css("float","left");
$("#"+g.id).css("position","absolute");
if(ig.ua.mobile){
var m=window.innerHeight/mobileHeight,p=window.innerWidth/mobileWidth;
$("#"+g.id).css("left",this.pos.x*p);
$("#"+g.id).css("top",this.pos.y*m);
$("#"+g.id).css("width",this.size.x*p);
$("#"+g.id).css("height",this.size.y*m)
}else m=document.getElementById("game").offsetLeft,
p=document.getElementById("game").offsetTop,$("#"+g.id).css("left",m+this.pos.x*multiplier),$("#"+g.id).css("top",p+this.pos.y*multiplier),$("#"+g.id).css("width",this.size.x*multiplier),$("#"+g.id).css("height",this.size.y*multiplier);
f?$("#"+g.id).html("<a target='_blank' href='"+c+"'><img style='width:100%;
height:100%' src='"+d+"'></a>"):$("#"+g.id).html("<a href='"+c+"'><img style='width:100%;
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
for(var f=0,g=1;
48>=g;
g+=1)b.lineTo(0+800*Math.cos(2*g*Math.PI/48),0+800*Math.sin(2*g*Math.PI/48)),f++,2==f&&(f=0,b.lineTo(0,0));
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
"undefined"==typeof wm&&(this.doesClickableLayerExist(b)?(ig.game.showOverlay([b]),$("#"+b).find("[href]").attr("href",c)):this.createClickableOutboundLayer(b,c,"media/graphics/misc/invisible.png",d))
},createClickableOutboundLayer:function(b,c,d,f){
var g=ig.$new("div");
g.id=b;
document.body.appendChild(g);
$("#"+g.id).css("float","left");
$("#"+g.id).css("width",this.size.x*multiplier);
$("#"+g.id).css("height",this.size.y*multiplier);
$("#"+g.id).css("position","absolute");
var m=w/2-destW/2,p=h/
2-destH/2;
w==mobileWidth?($("#"+g.id).css("left",this.pos.x),$("#"+g.id).css("top",this.pos.y)):($("#"+g.id).css("left",m+this.pos.x*multiplier),$("#"+g.id).css("top",p+this.pos.y*multiplier));
f?$("#"+g.id).html("<a target='_blank' href='"+c+"'><img style='width:100%;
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

ig.module("game.levels.test-desktop").requires("impact.image","game.entities.branding-logo-placeholder","game.entities.button-more-games").defines(function(){
LevelTestDesktop={
entities:[{
type:"EntityBrandingLogoPlaceholder",x:296,y:396,settings:{
div_layer_name:"layer_mainmenu",centralize:"true"
}
},{
type:"EntityButtonMoreGames",x:432,y:284,settings:{
div_layer_name:"layer_moregames_mainmenu"
}
}],layer:[{
name:"background",width:40,height:30,linkWithCollision:!1,visible:1,tilesetName:"media/graphics/backgrounds/desktop/background.jpg",
repeat:!1,preRender:!0,distance:"1",tilesize:16,foreground:!1,data:[[1,2,3,4,5,6,7,8,9,10,11,12,13,14,15,16,17,18,19,20,21,22,23,24,25,26,27,28,29,30,31,32,33,34,35,36,37,38,39,40],[41,42,43,44,45,46,47,48,49,50,51,52,53,54,55,56,57,58,59,60,61,62,63,64,65,66,67,68,69,70,71,72,73,74,75,76,77,78,79,80],[81,82,83,84,85,86,87,88,89,90,91,92,93,94,95,96,97,98,99,100,101,102,103,104,105,106,107,108,109,110,111,112,113,114,115,116,117,118,119,120],[121,122,123,124,125,126,127,128,129,130,131,132,133,134,
135,136,137,138,139,140,141,142,143,144,145,146,147,148,149,150,151,152,153,154,155,156,157,158,159,160],[161,162,163,164,165,166,167,168,169,170,171,172,173,174,175,176,177,178,179,180,181,182,183,184,185,186,187,188,189,190,191,192,193,194,195,196,197,198,199,200],[201,202,203,204,205,206,207,208,209,210,211,212,213,214,215,216,217,218,219,220,221,222,223,224,225,226,227,228,229,230,231,232,233,234,235,236,237,238,239,240],[241,242,243,244,245,246,247,248,249,250,251,252,253,254,255,256,257,258,
259,260,261,262,263,264,265,266,267,268,269,270,271,272,273,274,275,276,277,278,279,280],[281,282,283,284,285,286,287,288,289,290,291,292,293,294,295,296,297,298,299,300,301,302,303,304,305,306,307,308,309,310,311,312,313,314,315,316,317,318,319,320],[321,322,323,324,325,326,327,328,329,330,331,332,333,334,335,336,337,338,339,340,341,342,343,344,345,346,347,348,349,350,351,352,353,354,355,356,357,358,359,360],[361,362,363,364,365,366,367,368,369,370,371,372,373,374,375,376,377,378,379,380,381,382,
383,384,385,386,387,388,389,390,391,392,393,394,395,396,397,398,399,400],[401,402,403,404,405,406,407,408,409,410,411,412,413,414,415,416,417,418,419,420,421,422,423,424,425,426,427,428,429,430,431,432,433,434,435,436,437,438,439,440],[441,442,443,444,445,446,447,448,449,450,451,452,453,454,455,456,457,458,459,460,461,462,463,464,465,466,467,468,469,470,471,472,473,474,475,476,477,478,479,480],[481,482,483,484,485,486,487,488,489,490,491,492,493,494,495,496,497,498,499,500,501,502,503,504,505,506,
507,508,509,510,511,512,513,514,515,516,517,518,519,520],[521,522,523,524,525,526,527,528,529,530,531,532,533,534,535,536,537,538,539,540,541,542,543,544,545,546,547,548,549,550,551,552,553,554,555,556,557,558,559,560],[561,562,563,564,565,566,567,568,569,570,571,572,573,574,575,576,577,578,579,580,581,582,583,584,585,586,587,588,589,590,591,592,593,594,595,596,597,598,599,600],[601,602,603,604,605,606,607,608,609,610,611,612,613,614,615,616,617,618,619,620,621,622,623,624,625,626,627,628,629,630,
631,632,633,634,635,636,637,638,639,640],[641,642,643,644,645,646,647,648,649,650,651,652,653,654,655,656,657,658,659,660,661,662,663,664,665,666,667,668,669,670,671,672,673,674,675,676,677,678,679,680],[681,682,683,684,685,686,687,688,689,690,691,692,693,694,695,696,697,698,699,700,701,702,703,704,705,706,707,708,709,710,711,712,713,714,715,716,717,718,719,720],[721,722,723,724,725,726,727,728,729,730,731,732,733,734,735,736,737,738,739,740,741,742,743,744,745,746,747,748,749,750,751,752,753,754,
755,756,757,758,759,760],[761,762,763,764,765,766,767,768,769,770,771,772,773,774,775,776,777,778,779,780,781,782,783,784,785,786,787,788,789,790,791,792,793,794,795,796,797,798,799,800],[801,802,803,804,805,806,807,808,809,810,811,812,813,814,815,816,817,818,819,820,821,822,823,824,825,826,827,828,829,830,831,832,833,834,835,836,837,838,839,840],[841,842,843,844,845,846,847,848,849,850,851,852,853,854,855,856,857,858,859,860,861,862,863,864,865,866,867,868,869,870,871,872,873,874,875,876,877,878,
879,880],[881,882,883,884,885,886,887,888,889,890,891,892,893,894,895,896,897,898,899,900,901,902,903,904,905,906,907,908,909,910,911,912,913,914,915,916,917,918,919,920],[921,922,923,924,925,926,927,928,929,930,931,932,933,934,935,936,937,938,939,940,941,942,943,944,945,946,947,948,949,950,951,952,953,954,955,956,957,958,959,960],[961,962,963,964,965,966,967,968,969,970,971,972,973,974,975,976,977,978,979,980,981,982,983,984,985,986,987,988,989,990,991,992,993,994,995,996,997,998,999,1E3],[1001,
1002,1003,1004,1005,1006,1007,1008,1009,1010,1011,1012,1013,1014,1015,1016,1017,1018,1019,1020,1021,1022,1023,1024,1025,1026,1027,1028,1029,1030,1031,1032,1033,1034,1035,1036,1037,1038,1039,1040],[1041,1042,1043,1044,1045,1046,1047,1048,1049,1050,1051,1052,1053,1054,1055,1056,1057,1058,1059,1060,1061,1062,1063,1064,1065,1066,1067,1068,1069,1070,1071,1072,1073,1074,1075,1076,1077,1078,1079,1080],[1081,1082,1083,1084,1085,1086,1087,1088,1089,1090,1091,1092,1093,1094,1095,1096,1097,1098,1099,1100,1101,
1102,1103,1104,1105,1106,1107,1108,1109,1110,1111,1112,1113,1114,1115,1116,1117,1118,1119,1120],[1121,1122,1123,1124,1125,1126,1127,1128,1129,1130,1131,1132,1133,1134,1135,1136,1137,1138,1139,1140,1141,1142,1143,1144,1145,1146,1147,1148,1149,1150,1151,1152,1153,1154,1155,1156,1157,1158,1159,1160],[1161,1162,1163,1164,1165,1166,1167,1168,1169,1170,1171,1172,1173,1174,1175,1176,1177,1178,1179,1180,1181,1182,1183,1184,1185,1186,1187,1188,1189,1190,1191,1192,1193,1194,1195,1196,1197,1198,1199,1200]]
}]
};

LevelTestDesktopResources=[new ig.Image("media/graphics/backgrounds/desktop/background.jpg")]
});
ig.baked=!0;

ig.module("game.levels.test-mobile").requires("impact.image","game.entities.branding-logo-placeholder","game.entities.button-more-games").defines(function(){
LevelTestMobile={
entities:[{
type:"EntityBrandingLogoPlaceholder",x:216,y:548,settings:{
div_layer_name:"layer_mainmenu",centralize:"true"
}
},{
type:"EntityButtonMoreGames",x:204,y:372,settings:{
div_layer_name:"layer_moregames_mainmenu"
}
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

ig.module("game.entities.commons.common-background").requires("impact.entity").defines(function(){
EntityCommonBackground=ig.Entity.extend({
size:{
x:48,y:48
},type:ig.Entity.TYPE.B,zIndex:1,dayTimer:new ig.Timer,noonAlpha:0,nightAlpha:0,alphaIncrease:0.01,noonTime:5,nightTime:10,newDayTime:20,day:new ig.Image("media/graphics/game/background/day.png"),noon:new ig.Image("media/graphics/game/background/noon.png"),night:new ig.Image("media/graphics/game/background/night.png"),init:function(b,c,d){
this.parent(b,
c,d);
this.dayTimer.set()
},update:function(){
this.parent()
},draw:function(){
this.parent();
this.dayTimer&&(0<this.dayTimer.delta()&&this.day.draw(0,0),this.dayTimer.delta()>this.noonTime&&this.dayTimer.delta()<this.nightTime+3&&(ig.system.context.globalAlpha=this.noonAlpha,this.noon.draw(0,0),ig.system.context.globalAlpha=1,this.noonAlpha+=this.alphaIncrease,1<=this.noonAlpha&&(this.noonAlpha=1)),this.dayTimer.delta()>this.nightTime&&(ig.system.context.globalAlpha=this.nightAlpha,this.night.draw(0,
0),ig.system.context.globalAlpha=1,this.dayTimer.delta()<this.nightTime+6?(this.nightAlpha+=this.alphaIncrease,1<=this.nightAlpha&&(this.nightAlpha=1)):(this.nightAlpha-=this.alphaIncrease,this.noonAlpha-=this.alphaIncrease,0>=this.nightAlpha&&(this.nightAlpha=0),0>=this.noonAlpha&&(this.noonAlpha=0))),this.dayTimer.delta()>this.newDayTime&&(this.dayTimer.reset(),this.nightAlpha=this.noonAlpha=0))
}
})
});
ig.baked=!0;

ig.module("game.entities.commons.common-buttons").requires("impact.entity").defines(function(){
EntityCommonButtons=ig.Entity.extend({
size:{
x:48,y:48
},type:ig.Entity.TYPE.B,isClickable:!0,isClicked:!1,notOverlapScale:1,overlapScale:1.1,clickedScale:0.9,init:function(b,c,d){
this.parent(b,c,d);
ig.global.wm||(this.setScale(1,1),ig.game.sortEntitiesDeferred())
},update:function(){
this.overlap();
this.checkOverlapWithPointer();
this.checkClickOnPause()
},tweenIn:function(){

},overlap:function(){
var b=ig.game.getEntitiesByType(EntityPointer)[0];

b&&b.pos.x>this.pos.x&&b.pos.x<this.pos.x+this.size.x&&b.pos.y>this.pos.y&&b.pos.y<this.pos.y+this.size.y?(this.isClicked||this.setScale(this.overlapScale,this.overlapScale),ig.input.released("click")&&(this.redirect(),this.isClicked=!1)):this.setScale(this.notOverlapScale,this.notOverlapScale)
},clicked:function(){
ig.soundHandler.stopAllSounds();
ig.soundHandler.stopAllSounds();
ig.soundHandler.stopAllSounds();
ig.soundHandler.stopAllSounds();
ig.game.getEntitiesByType(EntityPropTitle)[0]&&ig.game.getEntitiesByType(EntityPropTitle);

this.isClicked=!0;
this.setScale(this.clickedScale,this.clickedScale);
this.redirect()
},released:function(){

},redirect:function(){

},checkClickOnPause:function(){
ig.game.paused&&this.ignorePause&&this.checkOverlapWithPointer()&&(ig.input.pressed("click")?this.clicked():ig.input.released("click")||(this.click=!0))
},checkOverlapWithPointer:function(){
if(ig.ua.mobile)var b=ig.input.mouse.x/widthRatio+ig.game.screen.x,c=ig.input.mouse.y/heightRatio+ig.game.screen.y;
else b=ig.input.mouse.x/multiplier+ig.game.screen.x,
c=ig.input.mouse.y/multiplier+ig.game.screen.y;
return b>this.pos.x+this.size.x||b<this.pos.x||c>this.pos.y+this.size.y||c<this.pos.y?!1:!0
}
})
});
ig.baked=!0;

ig.module("game.entities.buttons.btn-sound").requires("game.entities.commons.common-buttons").defines(function(){
EntityBtnSound=EntityCommonButtons.extend({
size:{
x:75,y:75
},type:ig.Entity.TYPE.B,zIndex:10,offset:{
x:10,y:10
},isClick:!1,animSheet:new ig.AnimationSheet("media/graphics/game/buttons/buttons.png",75,75),init:function(b,c,d){
this.parent(b,c,d);
this.addAnim("up",1,[30]);
this.addAnim("down",1,[31])
},update:function(){
this.parent();
this.currentAnim=!1==ig.soundHandler.muted?this.anims.up:this.anims.down
},
overlap:function(){
this.parent()
},clicked:function(){
this.parent();
!1==ig.soundHandler.muted?(ig.soundHandler.mute(),ig.game.muteSound=!0,ig.game.storage.set("SOUND","MUTED")):(ig.soundHandler.unmute(),ig.game.muteSound=!1,ig.game.storage.set("SOUND","UNMUTED"))
},redirect:function(){
this.parent()
}
})
});
ig.baked=!0;

ig.module("game.entities.props.prop-long-wood").requires("impact.entity").defines(function(){
EntityPropLongWood=ig.Entity.extend({
size:{
x:559,y:78
},type:ig.Entity.TYPE.B,zIndex:150,animSheet:new ig.AnimationSheet("media/graphics/game/props/long-wood.png",559,78),init:function(b,c,d){
this.parent(b,c,d);
this.addAnim("idle",1,[0])
},update:function(){
this.parent()
},tweenIn:function(){
ig.global.wm||this.tween({
pos:{
y:344
}
},1,{
onComplete:function(){

}.bind(this),easing:ig.Tween.Easing.Cubic.EaseOut,delay:0
}).start()
},
draw:function(){
this.parent()
}
})
});
ig.baked=!0;

ig.module("game.entities.buttons.btn-more-games").requires("game.entities.commons.common-buttons").defines(function(){
EntityBtnMoreGames=EntityCommonButtons.extend({
size:{
x:100,y:100
},type:ig.Entity.TYPE.B,zIndex:200,offset:{
x:25,y:25
},clicked:!1,canSpawnDiv:!0,animSheet:new ig.AnimationSheet("media/graphics/game/buttons/buttons.png",150,150),init:function(b,c,d){
this.parent(b,c,d);
this.addAnim("play",1,[1])
},update:function(){
this.parent();
this.spawnDiv();
this.pointer=ig.game.getEntitiesByType(EntityPointer)[0]
},
tweenIn:function(){
ig.global.wm||this.tween({
pos:{
y:293
}
},1,{
onComplete:function(){

}.bind(this),easing:ig.Tween.Easing.Cubic.EaseOut,delay:0
}).start()
},clicked:function(){
this.parent()
},redirect:function(){
this.parent()
},spawnDiv:function(){
this.canSpawnDiv&&(_SETTINGS.MoreGames.Enabled?this.checkClickableLayer(this.divLayerName?this.divLayerName:"more-games",_SETTINGS.MoreGames.Link,!0):this.kill(),this.canSpawnDiv=!1)
},doesClickableLayerExist:function(b){
for(k in dynamicClickableEntityDivs)if(k==
b)return!0;
return!1
},checkClickableLayer:function(b,c,d){
"undefined"==typeof wm&&(this.doesClickableLayerExist(b)?(ig.game.showOverlay([b]),$("#"+b).find("[href]").attr("href",c)):this.createClickableOutboundLayer(b,c,"media/graphics/misc/invisible.png",d))
},createClickableOutboundLayer:function(b,c,d,f){
var g=ig.$new("div");
g.id=b;
document.body.appendChild(g);
$("#"+g.id).css("float","left");
$("#"+g.id).css("position","absolute");
if(ig.ua.mobile){
var m=window.innerHeight/mobileHeight,p=window.innerWidth/
mobileWidth;
$("#"+g.id).css("left",this.pos.x*p);
$("#"+g.id).css("top",this.pos.y*m);
$("#"+g.id).css("width",this.size.x*p);
$("#"+g.id).css("height",this.size.y*m)
}else m=document.getElementById("game").offsetLeft,p=document.getElementById("game").offsetTop,$("#"+g.id).css("left",m+this.pos.x*multiplier),$("#"+g.id).css("top",p+this.pos.y*multiplier),$("#"+g.id).css("width",this.size.x*multiplier),$("#"+g.id).css("height",this.size.y*multiplier);
f?$("#"+g.id).html("<a target='_blank' href='"+c+"'><img style='width:100%;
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
ig.baked=!0;

ig.module("game.entities.buttons.btn-highscore").requires("game.entities.commons.common-buttons").defines(function(){
EntityBtnHighscore=EntityCommonButtons.extend({
size:{
x:100,y:100
},type:ig.Entity.TYPE.B,zIndex:200,offset:{
x:25,y:25
},animSheet:new ig.AnimationSheet("media/graphics/game/buttons/buttons.png",150,150),init:function(b,c,d){
this.parent(b,c,d);
this.addAnim("play",1,[2]);
this.tweenIn()
},update:function(){
this.parent()
},tweenIn:function(){
ig.global.wm||this.tween({
pos:{
y:293
}
},1,{
onComplete:function(){

}.bind(this),
easing:ig.Tween.Easing.Cubic.EaseOut,delay:0
}).start()
},clicked:function(){
this.parent();
!0!=this.isClick&&(this.isClick=!0,ig.soundHandler.playSound(ig.soundHandler.SOUNDID.click))
},redirect:function(){
this.parent();
ig.game.director.jumpTo(LevelHighscore)
}
})
});
ig.baked=!0;

ig.module("game.entities.commons.common-storage").requires("impact.entity").defines(function(){
EntityCommonStorage=ig.Entity.extend({
size:{
x:48,y:48
},TYPEOFENEMIES:"ENEMIES",TOTALGOLD:"GOLD",GUNTYPE:"GUN",ARMORTYPE:"ARMOR",HIGHSCORE:"HIGHSCORE",GUN1:"GUN1",GUN2:"GUN2",GUN3:"GUN3",ARMOR1:"ARMOR1",ARMOR2:"ARMOR2",ARMOR3:"ARMOR3",PLAYER1:"PLAYER1",PLAYER2:"PLAYER2",PLAYER3:"PLAYER3",LEVEL:"LEVEL",NEWCHARACTER:"NEWCHARACTER",SOUND:"SOUND",init:function(b,c,d){
this.parent(b,c,d)
},supports_local_storage:function(){
try{
return localStorage.setItem("test",
"test"),localStorage.removeItem("test"),"localStorage"in window&&null!==window.localStorage
}catch(b){
return!1
}
}
})
});
ig.baked=!0;

ig.module("game.entities.commons.common-player-control").requires("game.entities.commons.common-storage").defines(function(){
EntityCommonPlayerControl=EntityCommonStorage.extend({
size:{
x:324,y:370
},type:ig.Entity.TYPE.B,zIndex:2E3,ignorePause:!0,init:function(b,c,d){
this.parent(b,c,d);
this.player1=ig.game.spawnEntity(EntityPlayer1,this.pos.x+200,this.pos.y+200);
ig.game.sortEntitiesDeferred()
},update:function(){
this.parent()
},draw:function(){
this.parent()
}
})
});
ig.baked=!0;

ig.module("game.entities.commons.player1").requires("game.entities.commons.common-storage").defines(function(){
EntityCommonPlayerControl=EntityCommonStorage.extend({
size:{
x:300,y:200
},type:ig.Entity.TYPE.B,ignorePause:!0,zIndex:1200,player1:null,init:function(b,c,d){
this.parent(b,c,d);
this.supports_local_storage&&ig.game.storage.isSet("PLAYER1")&&(this.player1=!0)
},update:function(){
this.parent()
},draw:function(){
this.parent();
null==this.player1&&(ig.system.context.save(),ig.system.context.font="42px Rustle",
ig.system.context.fillStyle="#E8B700",ig.system.context.textAlign="center",ig.system.context.measureText("UNSAFE"),ig.system.context.measureText("m"),ig.system.context.fillText("UNSAFE",this.pos.x,this.pos.y),ig.system.context.restore())
}
})
});
ig.baked=!0;

ig.module("game.entities.boards.board-select-player").requires("impact.entity","game.entities.commons.common-player-control").defines(function(){
EntityBoardSelectPlayer=ig.Entity.extend({
size:{
x:324,y:370
},type:ig.Entity.TYPE.B,zIndex:500,ignorePause:!0,bgAlpha:0.5,errorMessage:{
FullName:{
text:null,offset:{
x:317,y:152
}
},Email:{
text:null,offset:{
x:317,y:168
}
}
},animSheet:new ig.AnimationSheet("media/graphics/game/boards/board-title.png",324,370),init:function(b,c,d){
this.parent(b,c,d);
this.addAnim("idle",
1,[0]);
this.showPlayer=ig.game.spawnEntity(EntityCommonPlayerControl,this.pos.x,this.pos.y)
},update:function(){
this.parent()
},draw:function(){
var b=ig.system.context.globalAlpha;
ig.system.context.globalAlpha=this.bgAlpha;
var c=ig.system.width,d=ig.system.height;
ig.system.context.fillStyle=this.bgColor;
ig.system.context.fillRect(0,0,c,d);
ig.system.context.globalAlpha=b;
this.parent();
ig.system.context.save();
ig.system.context.font="32px Rustle";
ig.system.context.fillStyle="#ffffff";
ig.system.context.textAlign=
"center";
ig.system.context.measureText("SELECT PLAYER");
ig.system.context.measureText("m");
b=this.pos.x+160;
c=this.pos.y+45;
ig.system.context.fillText("SELECT PLAYER",b,c);
ig.system.context.restore();
ig.system.context.font="50px Rustle";
ig.system.context.textAlign="left";
this.errorMessage.FullName.text&&(ig.system.context.fillStyle="#bbbbbb",ig.system.context.fillText(this.errorMessage.FullName.text,this.pos.x+this.errorMessage.FullName.offset.x,this.pos.y+this.errorMessage.FullName.offset.y));
this.errorMessage.Email.text&&
(ig.system.context.fillStyle="#bbbbbb",ig.system.context.fillText(this.errorMessage.Email.text,this.pos.x+this.errorMessage.Email.offset.x,this.pos.x+this.errorMessage.Email.offset.y))
},makeForm:function(){
this._form=document.createElement("FORM");
this._form.id="scoreBoardForm";
this._form.action="";
this._form.method="post";
this._form.style.position="absolute";
this._form.style.zIndex="3";
this._input={

};
for(param in _SETTINGS.Gamecenter.Content.Params)_SETTINGS.Gamecenter.Content.Params[param].Enabled&&
(this._input[param]=document.createElement("INPUT"),this._input[param].type=_SETTINGS.Gamecenter.Content.Params[param].type,this._input[param].name=_SETTINGS.Gamecenter.Content.Params[param].id,this._input[param].id=_SETTINGS.Gamecenter.Content.Params[param].id,this._input[param].placeholder=_SETTINGS.Gamecenter.Content.Params[param].placeholder,this._input[param].setAttribute("autocorrect","off"),this._input[param].setAttribute("autocomplete","off"),this._form.appendChild(this._input[param]));
document.body.appendChild(this._form);

this.setupEvent();
this.handleForm()
},setupEvent:function(){
$("#scoreBoardForm").on("submit",function(){
return!1
})
},handleForm:function(){
var b=document.getElementById("game").offsetLeft,c=document.getElementById("game").offsetTop;
if(ig.ua.mobile)d=window.innerWidth/mobileWidth,f=window.innerHeight/mobileHeight;
else var d=multiplier,f=multiplier;
this._form.style.width=Math.floor(0.4*this.size.x*d)+"px";
this._form.style.height=Math.floor(0.2*this.size.y*f)+"px";
this._form.style.left=Math.floor(b+(this.pos.x+
0.286*this.size.x)*d)+"px";
this._form.style.top=Math.floor(c+(this.pos.y+0.396*this.size.y)*f)+"px";
this._input.FullName.style.width=Math.floor(0.395*this.size.x*d)+"px";
this._input.FullName.style.height=Math.floor(0.0749*this.size.y*f)+"px";
this._input.FullName.style.fontSize=Math.floor(0.0749*this.size.y*f-12)+"px";
this._input.Email.style.width=Math.floor(0.395*this.size.x*d)+"px";
this._input.Email.style.height=Math.floor(0.0749*this.size.y*f)+"px";
this._input.Email.style.fontSize=Math.floor(0.0749*
this.size.y*f-12)+"px";
this._input.Email.style.top=Math.floor(15*f)+"px"
},killForm:function(){
$("#FullName").remove();
$("#Email").remove();
$("#scoreBoardForm").remove()
},redirectPage:function(){
this.killForm();
this.kill()
},submitForm:function(){

},validateFullName:function(){
var b=!0;
this.errorMessage.FullName.text=null;
0<this._input.FullName.value.length||(this.errorMessage.FullName.text="Empty name",b=!1);
return b
},validateEmail:function(){
var b=!0;
this.errorMessage.Email.text=null;
this._input.Email.value.match(/(.+)@(.+){
2,
}\.(.+){
2,
}/)||
(this.errorMessage.Email.text="Invalid email",b=!1);
return b
},validateInput:function(){
return this.validateFullName()&&this.validateEmail()
},pressSubmit:function(){
this.lock=!0;
this.validateInput()?this.submitForm():this.lock=!1
}
})
});
ig.baked=!0;

ig.module("game.entities.buttons.btn-play").requires("game.entities.commons.common-buttons","game.entities.boards.board-select-player").defines(function(){
EntityBtnPlay=EntityCommonButtons.extend({
size:{
x:130,y:130
},type:ig.Entity.TYPE.B,zIndex:280,offset:{
x:10,y:10
},isClick:!1,bgAlpha:0,alphaSpeed:0.02,animSheet:new ig.AnimationSheet("media/graphics/game/buttons/buttons.png",150,150),init:function(b,c,d){
this.parent(b,c,d);
this.addAnim("play",1,[0]);
this.tweenIn()
},update:function(){
this.parent();

ig.global.wm||0==ig.game.getEntitiesByType(EntityPointer).length&&ig.game.spawnEntity(EntityPointer,0,0)
},tweenIn:function(){
this.parent();
ig.global.wm||this.tween({
pos:{
y:262
}
},1,{
onComplete:function(){

}.bind(this),easing:ig.Tween.Easing.Cubic.EaseOut,delay:0
}).start()
},overlap:function(){
this.parent()
},clicked:function(){
this.parent();
ig.soundHandler.playSound(ig.soundHandler.SOUNDID.gun)
},redirect:function(){
var b=ig.game.getEntitiesByType(EntityPropTitle)[0];
this.parent();
!0!=this.isClick&&(b.tweenOut(),
this.isClick=!0)
},draw:function(){
this.parent();
if(!0==this.isClick){
0.7>=this.bgAlpha&&(this.bgAlpha+=this.alphaSpeed);
var b=ig.system.context.globalAlpha;
ig.system.context.globalAlpha=this.bgAlpha;
var c=ig.system.width,d=ig.system.height;
ig.system.context.fillStyle=this.bgColor;
ig.system.context.fillRect(0,0,c,d);
ig.system.context.globalAlpha=b
}
}
})
});
ig.baked=!0;

ig.module("game.entities.props.prop-title").requires("impact.entity").defines(function(){
EntityPropTitle=ig.Entity.extend({
size:{
x:444,y:187
},type:ig.Entity.TYPE.B,zIndex:300,bgAlpha:0,alphaSpeed:0.02,ignorePause:!0,animSheet:new ig.AnimationSheet("media/graphics/game/props/title.png",444,187),btnYes:new ig.Image("media/graphics/game/buttons/btn-yes.png"),btnNo:new ig.Image("media/graphics/game/buttons/btn-no.png"),init:function(b,c,d){
this.parent(b,c,d);
this.addAnim("idle",1,[0]);
this.tweenIn()
},
update:function(){
this.parent()
},tweenIn:function(){
ig.global.wm||this.tween({
pos:{
y:48
}
},1,{
onComplete:function(){
this.tweenComplete=!0
}.bind(this),easing:ig.Tween.Easing.Cubic.EaseOut,delay:0
}).start()
},tweenOut:function(){
this.tweenComplete=!1;
this.currentAnim.angle=0.7;
ig.global.wm||this.tween({
pos:{
y:900
}
},1.2,{
onComplete:function(){
ig.game.paused=!ig.game.paused
}.bind(this),easing:ig.Tween.Easing.Quadratic.EaseIn,delay:0
}).start()
},draw:function(){
this.parent();
ig.global.wm||(this.point=ig.game.getEntitiesByType(EntityPointer)[0]);

ig.game.paused&&(ig.system.context.save(),ig.system.context.font="50px Rustle",ig.system.context.fillStyle="#ffffff",ig.system.context.textAlign="center",ig.system.context.measureText("ENTER TUTORIAL?"),ig.system.context.measureText("m"),ig.system.context.fillText("ENTER TUTORIAL?",320,200),ig.system.context.restore(),this.btnYes.draw(220,250),this.btnNo.draw(350,250),ig.input.pressed("click")&&(210<=this.point.pos.x&&270>=this.point.pos.x&&(240<=this.point.pos.y&&295>=this.point.pos.y)&&(ig.soundHandler.playSound(ig.soundHandler.SOUNDID.click),
ig.game.paused&&(ig.game.paused=!ig.game.paused),ig.game.tutorial=!0,ig.game.director.jumpTo(LevelOption)),340<=this.point.pos.x&&400>=this.point.pos.x&&(240<=this.point.pos.y&&295>=this.point.pos.y)&&(ig.soundHandler.playSound(ig.soundHandler.SOUNDID.click),ig.game.paused&&(ig.game.paused=!ig.game.paused),ig.game.tutorial=!1,ig.game.director.jumpTo(LevelOption))))
}
})
});
ig.baked=!0;

ig.module("game.levels.menu").requires("impact.image","game.entities.commons.common-background","game.entities.buttons.btn-sound","game.entities.props.prop-long-wood","game.entities.buttons.btn-more-games","game.entities.buttons.btn-highscore","game.entities.buttons.btn-play","game.entities.props.prop-title").defines(function(){
LevelMenu={
entities:[{
type:"EntityCommonBackground",x:4,y:-4
},{
type:"EntityBtnSound",x:580,y:2
},{
type:"EntityPropLongWood",x:40,y:344
},{
type:"EntityBtnMoreGames",x:125,y:293
},
{
type:"EntityBtnHighscore",x:421,y:293
},{
type:"EntityBtnPlay",x:258,y:262
},{
type:"EntityPropTitle",x:100,y:-198
}],layer:[{
name:"new_layer_0",width:20,height:15,linkWithCollision:!1,visible:1,tilesetName:"media/graphics/game/background/day.png",repeat:!1,preRender:!0,distance:"1",tilesize:32,foreground:!1,data:[[1,2,3,4,5,6,7,8,9,10,11,12,13,14,15,16,17,18,19,20],[21,22,23,24,25,26,27,28,29,30,31,32,33,34,35,36,37,38,39,40],[41,42,43,44,45,46,47,48,49,50,51,52,53,54,55,56,57,58,59,60],[61,62,63,64,
65,66,67,68,69,70,71,72,73,74,75,76,77,78,79,80],[81,82,83,84,85,86,87,88,89,90,91,92,93,94,95,96,97,98,99,100],[101,102,103,104,105,106,107,108,109,110,111,112,113,114,115,116,117,118,119,120],[121,122,123,124,125,126,127,128,129,130,131,132,133,134,135,136,137,138,139,140],[141,142,143,144,145,146,147,148,149,150,151,152,153,154,155,156,157,158,159,160],[161,162,163,164,165,166,167,168,169,170,171,172,173,174,175,176,177,178,179,180],[181,182,183,184,185,186,187,188,189,190,191,192,193,194,195,
196,197,198,199,200],[201,202,203,204,205,206,207,208,209,210,211,212,213,214,215,216,217,218,219,220],[221,222,223,224,225,226,227,228,229,230,231,232,233,234,235,236,237,238,239,240],[241,242,243,244,245,246,247,248,249,250,251,252,253,254,255,256,257,258,259,260],[261,262,263,264,265,266,267,268,269,270,271,272,273,274,275,276,277,278,279,280],[281,282,283,284,285,286,287,288,289,290,291,292,293,294,295,296,297,298,299,300]]
}]
};
LevelMenuResources=[new ig.Image("media/graphics/game/background/day.png")]
});

ig.baked=!0;

ig.module("game.entities.characters.player-countdown").requires("game.entities.commons.common-storage").defines(function(){
EntityPlayerCountdown=EntityCommonStorage.extend({
size:{
x:187,y:185
},zIndex:250,increase:1.5,type:ig.Entity.TYPE.B,bgAlpha:0.6,countTimer:0.07,overTimer:!1,tutorialAlpha:0.9,animSheet:new ig.AnimationSheet("media/graphics/game/buttons/button-gun.png",187,185),bar:new ig.Image("media/graphics/game/buttons/gun-bar.png"),init:function(b,c,d){
this.parent(b,c,d);
this.addAnim("up",1,
[0]);
this.addAnim("down",1,[1]);
this.supports_local_storage&&ig.game.storage.isSet(this.GUNTYPE)&&(1==ig.game.storage.getInt(this.GUNTYPE)&&(this.countTimer=0.06),2==ig.game.storage.getInt(this.GUNTYPE)&&(this.countTimer=0.05),3==ig.game.storage.getInt(this.GUNTYPE)&&(this.countTimer=0.04));
!0==ig.game.tutorial&&11==ig.game.tutorialStage?(ig.game.tutorialStage+=1,this.kill()):ig.soundHandler.playSound(ig.soundHandler.SOUNDID.charge)
},update:function(){
this.parent();
this.player=ig.game.getEntitiesByType(EntityPlayer)[0];

this.enemy=ig.game.getEntitiesByType(EntityEnemies)[0];
this.isClicked?(3.14>this.increase&&(this.player.strength=1),3.14<=this.increase&&3.36>this.increase&&(this.player.strength=2),3.36<=this.increase&&3.5>this.increase&&(this.player.strength=3,this.player.powerUp=!0)):(!0==ig.game.tutorial&&10>=ig.game.tutorialStage?7==ig.game.tutorialStage&&2>=this.increase?this.increase+=this.countTimer:7==ig.game.tutorialStage&&2<=this.increase?ig.game.tutorialStage=8:9==ig.game.tutorialStage&&3.3>=this.increase?
this.increase+=this.countTimer:9==ig.game.tutorialStage&&3.3<=this.increase&&(ig.game.tutorialStage=10):!1==ig.game.tutorial&&(this.increase+=this.countTimer),3.5<this.increase&&!this.overTimer&&(ig.soundHandler.stopAllSounds(),ig.soundHandler.stopAllSounds(),ig.soundHandler.stopAllSounds(),ig.soundHandler.stopAllSounds(),this.waitTimer=new ig.Timer,this.player.strength=0,this.overTimer=!0));
this.waitTimer&&1<this.waitTimer.delta()&&(this.kill(),this.player.shoot=!0,this.enemy.shoot=!0)
},clicked:function(){
!0==
ig.game.tutorial&&8!=ig.game.tutorialStage&&10!=ig.game.tutorialStage||(this.currentAnim==this.anims.up&&(ig.soundHandler.stopAllSounds(),ig.soundHandler.stopAllSounds(),ig.soundHandler.stopAllSounds(),ig.soundHandler.stopAllSounds(),this.currentAnim=this.anims.down,this.isClicked=!0,this.waitTimer=new ig.Timer,ig.soundHandler.playSound(ig.soundHandler.SOUNDID.bring)),!0==ig.game.tutorial&&(ig.game.tutorialStage+=1))
},draw:function(){
ig.system.context.save();
ig.system.context.globalAlpha=this.bgAlpha;

var b=ig.system.width,c=ig.system.height;
ig.system.context.fillStyle=this.bgColor;
ig.system.context.fillRect(0,0,b,c);
ig.system.context.restore();
ig.system.context.save();
var b=this.pos.x+this.size.x/2,c=this.pos.y+this.size.y/2,d=this.increase*Math.PI,f=1.5*Math.PI;
ig.system.context.beginPath();
ig.system.context.arc(b,c,100,d,f,!0);
ig.system.context.lineWidth=35;
3.5<this.increase&&(ig.system.context.strokeStyle="#999999",this.currentAnim=this.anims.down);
2>this.increase&&(ig.system.context.strokeStyle=
"#ffcc99");
2<=this.increase&&2.5>this.increase&&(ig.system.context.strokeStyle="#ff9966");
2.5<=this.increase&&3.14>this.increase&&(ig.system.context.strokeStyle="#ff6633");
3.14<=this.increase&&3.36>this.increase&&(ig.system.context.strokeStyle="#ff6600");
3.36<=this.increase&&3.5>this.increase&&(ig.system.context.strokeStyle="#ff3300");
ig.system.context.stroke();
ig.system.context.restore();
this.bar.draw(this.pos.x-26,this.pos.y-28);
this.parent();
this.isClicked?(3.14>this.increase&&(ig.system.context.font=
"46px Rustle",ig.system.context.fillStyle="#ffff66",ig.system.context.fillStyle="#cc0000",ig.system.context.textAlign="center",d="Good !",ig.system.context.measureText(d),ig.system.context.measureText("m"),b=this.pos.x+this.size.x/2,c=this.pos.y+this.size.y/2+15,ig.system.context.fillText(d,b,c),ig.system.context.font="46px Rustle",ig.system.context.fillStyle="#ffff66",ig.system.context.textAlign="center",d="Good !",ig.system.context.measureText(d),ig.system.context.measureText("m"),b=this.pos.x+
this.size.x/2+2,c=this.pos.y+this.size.y/2+17,ig.system.context.fillText(d,b,c)),3.14<=this.increase&&3.36>this.increase&&(ig.system.context.font="46px Rustle",ig.system.context.fillStyle="#ffff66",ig.system.context.fillStyle="#cc0000",ig.system.context.textAlign="center",d="Excelent !",ig.system.context.measureText(d),ig.system.context.measureText("m"),b=this.pos.x+this.size.x/2,c=this.pos.y+this.size.y/2+15,ig.system.context.fillText(d,b,c),ig.system.context.font="46px Rustle",ig.system.context.fillStyle=
"#ffff66",ig.system.context.textAlign="center",d="Excelent !",ig.system.context.measureText(d),ig.system.context.measureText("m"),b=this.pos.x+this.size.x/2+2,c=this.pos.y+this.size.y/2+17,ig.system.context.fillText(d,b,c)),3.36<=this.increase&&3.5>this.increase&&(ig.system.context.font="46px Rustle",ig.system.context.fillStyle="#ffff66",ig.system.context.fillStyle="#cc0000",ig.system.context.textAlign="center",d="Perfect !",ig.system.context.measureText(d),ig.system.context.measureText("m"),b=this.pos.x+
this.size.x/2,c=this.pos.y+this.size.y/2+15,ig.system.context.fillText(d,b,c),ig.system.context.font="46px Rustle",ig.system.context.fillStyle="#ffff66",ig.system.context.textAlign="center",d="Perfect !",ig.system.context.measureText(d),ig.system.context.measureText("m"),b=this.pos.x+this.size.x/2+2,c=this.pos.y+this.size.y/2+17,ig.system.context.fillText(d,b,c))):3.5<this.increase&&(ig.system.context.font="46px Rustle",ig.system.context.fillStyle="#ffff66",ig.system.context.fillStyle="#cc0000",ig.system.context.textAlign=
"center",d="Fail !",ig.system.context.measureText(d),ig.system.context.measureText("m"),b=this.pos.x+this.size.x/2,c=this.pos.y+this.size.y/2+15,ig.system.context.fillText(d,b,c),ig.system.context.font="46px Rustle",ig.system.context.fillStyle="#ffff66",ig.system.context.textAlign="center",d="Fail !",ig.system.context.measureText(d),ig.system.context.measureText("m"),b=this.pos.x+this.size.x/2+2,c=this.pos.y+this.size.y/2+17,ig.system.context.fillText(d,b,c));
if(8==ig.game.tutorialStage||10==ig.game.tutorialStage)ig.system.context.fillStyle=
"rgba(0, 0, 0, "+this.tutorialAlpha+")",ig.system.context.fillRect(0,0,ig.system.width,70);
if(!0==ig.game.tutorial&&(c=ig.game.tutorialStage,8==c?(d="Tap on the power bar and fire !",f=""):10==c?(d="Tap on the power bar to select the power of your shot.",f="Be careful, failure to do it will make you miss a shot."):f=d="",ig.system.context.save(),ig.system.context.font="26px Rustle",ig.system.context.fillStyle="#ffffff",ig.system.context.textAlign="left",ig.system.context.measureText(d),ig.system.context.measureText("m"),
b=10,ig.system.context.fillText(d,b,30),ig.system.context.fillText(f,b,60),ig.system.context.restore(),!ig.global.wm&&(8==c||10==c)&&0==ig.game.getEntitiesByType(EntityHand).length))this.hand=ig.game.spawnEntity(EntityHand,320,320,{
zIndex:this.zIndex+100
})
}
})
});
ig.baked=!0;

ig.module("game.entities.characters.player-powerups").requires("impact.entity").defines(function(){
EntityPlayerPowerups=ig.Entity.extend({
size:{
x:394,y:498
},ignorePause:!0,type:ig.Entity.TYPE.B,zIndex:500,powerEffect:new ig.Image("media/graphics/game/characters/power-effect.png"),init:function(b,c,d){
this.parent(b,c,d);
ig.game.paused=!ig.game.paused;
ig.global.wm||this.tweenIn();
ig.soundHandler.playSound(ig.soundHandler.SOUNDID.perfect)
},update:function(){
this.parent();
this.mother=ig.game.getEntitiesByType(EntityPlayer)[0];

this.enemy=ig.game.getEntitiesByType(EntityEnemies)[0];
this.waitTimer&&0.8<this.waitTimer.delta()&&(ig.game.paused=!ig.game.paused,this.mother.powerUp=!1,this.enemy.shoot=!0,this.kill())
},tweenIn:function(){
this.tween({
pos:{
x:-20
}
},0.15,{
onComplete:function(){
null==this.waitTimer&&(this.waitTimer=new ig.Timer)
}.bind(this),easing:ig.Tween.Easing.Cubic.EaseOut,delay:0
}).start()
},draw:function(){
this.parent();
this.powerEffect.draw(this.pos.x,this.pos.y)
}
})
});
ig.baked=!0;

ig.module("game.entities.characters.player").requires("game.entities.commons.common-storage","game.entities.characters.player-countdown","game.entities.characters.player-powerups").defines(function(){
EntityPlayer=EntityCommonStorage.extend({
size:{
x:90,y:170
},type:ig.Entity.TYPE.B,zIndex:200,shoot:!1,gameStart:!1,strength:0,isDead:!1,isHurt:!1,powerUp:!1,health:6,init:function(b,c,d){
this.parent(b,c,d);
ig.global.wm||(this._body=ig.game.spawnEntity(EntityPlayerBody,this.pos.x,this.pos.y+50),0==ig.game.getEntitiesByType(EntityPointer).length&&
ig.game.spawnEntity(EntityPointer,0,0),this.countDownSpeed=ig.game.getEntitiesByType(EntityPlayerCountdown)[0],this.supports_local_storage&&ig.game.storage.isSet(this.ARMORTYPE)&&(1==ig.game.storage.getInt(this.ARMORTYPE)&&(this.health=8),2==ig.game.storage.getInt(this.ARMORTYPE)&&(this.health=10),3==ig.game.storage.getInt(this.ARMORTYPE)&&(this.health=12)))
},spawnCountdown:function(){
!0==this.gameStart&&0==ig.game.getEntitiesByType(EntityPlayerCountdown).length&&(this.bar=ig.game.spawnEntity(EntityPlayerCountdown,
230,156))
},update:function(){
this.parent();
!ig.global.wm&&this._body&&(this._body.pos.x=this.pos.x);
0>=this.health&&(this.isDead=!0);
!0==this.shoot&&3==this.strength&&this.powerUp&&0==ig.game.getEntitiesByType(EntityPlayerPowerups).length&&(this.animation=ig.game.spawnEntity(EntityPlayerPowerups,-250,-10));
!0==this.shoot&&!this.isDead&&!this.powerUp&&(0<this.strength&&(ig.soundHandler.playSound(ig.soundHandler.SOUNDID.gun),this.bullet=ig.game.spawnEntity(EntityPlayerBullet,this._body.pos.x+160,this._body.pos.y+
25),3>this.strength?0==ig.game.getEntitiesByType(EntityPlayerGunFire).length&&(this.gunFire=ig.game.spawnEntity(EntityPlayerGunFire,this._body.pos.x+130,this._body.pos.y-20)):0==ig.game.getEntitiesByType(EntityPlayerGunFire).length&&(this.gunFire=ig.game.spawnEntity(EntityPlayerGunFire,this._body.pos.x+160,this._body.pos.y-20))),this.waitTimer=new ig.Timer,this.shoot=!1);
!0==ig.game.tutorial&&12<=ig.game.tutorialStage||(this.enemies=ig.game.getEntitiesByType(EntityEnemies)[0],this.waitTimer&&1<this.waitTimer.delta()&&
!0==this.gameStart&&(!this.isDead&&(!this.powerUp&&!this.enemies.isDead)&&0==ig.game.getEntitiesByType(EntityPlayerCountdown).length)&&(this.bar=ig.game.spawnEntity(EntityPlayerCountdown,230,156)))
},draw:function(){
this.parent()
}
})
});
ig.baked=!0;

ig.module("game.entities.characters.player-body").requires("impact.entity").defines(function(){
EntityPlayerBody=ig.Entity.extend({
size:{
x:90,y:90
},type:ig.Entity.TYPE.B,zIndex:199,offset:{
x:30,y:30
},headMovement:0,handMovement:0,gunMovement:0,headUp:!0,isDead:!1,bodyTimer:new ig.Timer,animSheet:new ig.AnimationSheet("media/graphics/game/characters/characters.png",150,150),init:function(b,c,d){
this.parent(b,c,d);
this.addAnim("body",1,[21]);
this._head=ig.game.spawnEntity(EntityPlayerHead,this.pos.x-
10,this.pos.y-50);
this._leg=ig.game.spawnEntity(EntityPlayerLeg,this.pos.x,this.pos.y+30);
this._hand=ig.game.spawnEntity(EntityPlayerHand,this.pos.x-25,this.pos.y+10);
this._gun=ig.game.spawnEntity(EntityPlayerGun,this.pos.x+60,this.pos.y)
},update:function(){
this.parent();
this.mother=ig.game.getEntitiesByType(EntityPlayer)[0];
this._leg&&!1==this.mother.isDead&&(this._leg.pos.x=this.pos.x);
this.mother.isDead?this.deadMovement():this.idleMovement();
this.mother.isHurt&&this.hurtMovement()
},idleMovement:function(){
this._head&&
(!0==this.headUp&&this._head.pos.y<=this.pos.y-45?this.headMovement+=0.07:this.headUp=!1,!1==this.headUp&&this._head.pos.y>=this.pos.y-50?this.headMovement-=0.07:this.headUp=!0,this._head.pos.x=this.pos.x-10,this._head.pos.y=this.pos.y-50+this.headMovement);
this._hand&&(!0==this.headUp&&0.2>=this._hand.currentAnim.angle&&(this._hand.currentAnim.angle+=0.0030),!1==this.headUp&&0<=this._hand.currentAnim.angle&&(this._hand.currentAnim.angle-=0.0030),this._hand.pos.x=this.pos.x-28-this.handMovement,this._hand.pos.y=
this.pos.y+10);
this._gun&&(!0==this.mother.shoot&&!this.mother.powerUp&&0<this.mother.strength?(this._gun.currentAnim.angle=-0.4,this.gunMovement=-20):(0>this._gun.currentAnim.angle&&(this._gun.currentAnim.angle+=0.04),0>this.gunMovement&&(this.gunMovement+=2)),this._gun.pos.x=this.pos.x+60,this._gun.pos.y=this.pos.y+this.gunMovement)
},deadMovement:function(){
-1.3<=this.currentAnim.angle&&(this.currentAnim.angle-=0.07,this.pos.x-=0.5,this.pos.y+=0.5);
-1.8<=this._head.currentAnim.angle&&(this._head.currentAnim=
this._head.anims.headDead,this._head.currentAnim.angle-=0.07,this._head.pos.x-=2,this._head.pos.y+=3);
-1.5<=this._leg.currentAnim.angle&&(this._leg.currentAnim.angle-=0.07,this._leg.pos.x+=1.4,this._leg.pos.y-=0.7);
-1.1<=this._hand.currentAnim.angle&&(this._hand.currentAnim.angle-=0.07,this._hand.pos.x+=0.8,this._hand.pos.y+=1.9);
this._gun&&this._gun.kill()
},hurtMovement:function(){
if((!this.mother||!this.mother.isDead)&&this.mother.isHurt)this._head.currentAnim.angle+=0.03,this._head.currentAnim=
this._head.anims.headDead,this.currentAnim.angle+=0.03,this.pos.x-=0.5,this._leg.currentAnim.angle-=0.03,0.25<=this._head.currentAnim.angle&&(this.mother.isHurt=!1,this._head.currentAnim.angle=0,this.currentAnim.angle=0,this.pos.x=58,this._leg.currentAnim.angle=0,this._head.currentAnim=this._head.anims.head)
}
})
});
ig.baked=!0;

ig.module("game.entities.characters.gun-effect").requires("impact.entity").defines(function(){
EntityGunEffect=ig.Entity.extend({
size:{
x:226,y:97
},type:ig.Entity.TYPE.B,zIndex:197,offset:{
x:30,y:0
},animSheet:new ig.AnimationSheet("media/graphics/game/effects/gun-effects.png",226,97),init:function(b,c,d){
this.parent(b,c,d);
this.addAnim("gunHit",0.15,[6,7,8])
},update:function(){
this.parent();
(this.currentAnim=this.anims.gunHit)&&this.currentAnim.loopCount&&this.kill()
}
})
});
ig.baked=!0;

ig.module("game.entities.props.exclamation").requires("impact.entity").defines(function(){
EntityExclamation=ig.Entity.extend({
size:{
x:96,y:63
},type:ig.Entity.TYPE.B,scaleIncrease:0,TYPE:[],zIndex:700,waitTimer:new ig.Timer,reverse:!1,animSheet:new ig.AnimationSheet("media/graphics/game/props/exclamation.png",96,63),init:function(b,c,d){
this.parent(b,c,d);
this.addAnim("left1",1,[0]);
this.addAnim("left2",1,[2]);
this.addAnim("left3",1,[4]);
this.addAnim("right1",1,[1]);
this.addAnim("right2",1,[3]);
this.addAnim("right3",
1,[5]);
this.setScale(0.2,0.2);
switch(this.TYPE){
case 1:this.currentAnim=this.anims.left1;
break;
case 2:this.currentAnim=this.anims.left2;
break;
case 3:this.currentAnim=this.anims.left3;
break;
case 4:this.currentAnim=this.anims.right1;
break;
case 5:this.currentAnim=this.anims.right2;
break;
case 6:this.currentAnim=this.anims.right3
}
},update:function(){
this.parent();
1.5>=this.scale.x&&!1==this.reverse&&(this.scaleIncrease+=0.2,this.setScale(this.scaleIncrease,this.scaleIncrease),1.5<=this.scale.x&&(this.reverse=
!0));
!0==this.reverse&&1.1<=this.scale.x?(this.scaleIncrease-=0.03,this.setScale(this.scaleIncrease,this.scaleIncrease)):!0==this.reverse&&this.kill()
}
})
});
ig.baked=!0;

ig.module("game.entities.characters.player-bullet").requires("impact.entity","game.entities.characters.gun-effect","game.entities.props.exclamation").defines(function(){
EntityPlayerBullet=ig.Entity.extend({
size:{
x:26,y:12
},type:ig.Entity.TYPE.B,zIndex:201,point1:{
x:500,y:274
},point2:{
x:500,y:324
},point3:{
x:500,y:354
},trail:[],trailers:20,animSheet:new ig.AnimationSheet("media/graphics/game/characters/bullet.png",26,12),init:function(b,c,d){
this.parent(b,c,d);
this.addAnim("right",1,[0]);
for(b=0;
b<
this.trailers;
b++)this.trail.push(this.pos);
this.bulletFire();
this.enemies=ig.game.getEntitiesByType(EntityEnemies)[0]
},update:function(){
this.parent();
this.trail.shift();
this.trail.push(this.last)
},bulletFire:function(){
this.player=ig.game.getEntitiesByType(EntityPlayer)[0];
if(!ig.global.wm)switch(this.player.strength){
case 3:this.tween({
pos:{
x:this.point1.x,y:this.point1.y
}
},0.4,{
onComplete:function(){
this.enemies.isHurt=!0;
this.enemies.health-=3;
this.gunHit=ig.game.spawnEntity(EntityGunEffect,
this.pos.x-50,this.pos.y-40);
this.exclamation=ig.game.spawnEntity(EntityExclamation,this.point1.x+50,this.point1.y-10,{
TYPE:6
});
this.kill()
}.bind(this),easing:ig.Tween.Easing.Linear.EaseNone,delay:0
}).start();
this.currentAnim.angle=-0.15;
break;
case 2:this.tween({
pos:{
x:this.point2.x,y:this.point2.y
}
},0.4,{
onComplete:function(){
this.enemies.isHurt=!0;
this.enemies.health-=2;
this.gunHit=ig.game.spawnEntity(EntityGunEffect,this.pos.x-50,this.pos.y-40);
this.exclamation=ig.game.spawnEntity(EntityExclamation,
this.point2.x+50,this.point2.y-10,{
TYPE:5
});
this.kill()
}.bind(this),easing:ig.Tween.Easing.Linear.EaseNone,delay:0
}).start();
this.currentAnim.angle=0.05;
break;
case 1:this.tween({
pos:{
x:this.point3.x,y:this.point3.y
}
},0.4,{
onComplete:function(){
this.enemies.isHurt=!0;
this.enemies.health-=1;
this.gunHit=ig.game.spawnEntity(EntityGunEffect,this.pos.x-50,this.pos.y-40);
this.exclamation=ig.game.spawnEntity(EntityExclamation,this.point3.x+50,this.point3.y-10,{
TYPE:4
});
this.kill()
}.bind(this),easing:ig.Tween.Easing.Linear.EaseNone,
delay:0
}).start(),this.currentAnim.angle=0.15
}
},draw:function(){
for(var b=this.currentAnim.alpha,c=0;
c<this.trailers;
c++)this.currentAnim.alpha=c.map(0,this.trailers,0,0.1),this.currentAnim.draw(this.trail[c].x-this.offset.x-ig.game._rscreen.x,this.trail[c].y-this.offset.y-ig.game._rscreen.y);
this.currentAnim.alpha=b
}
})
});
ig.baked=!0;

ig.module("game.entities.characters.player-head").requires("impact.entity").defines(function(){
EntityPlayerHead=ig.Entity.extend({
size:{
x:90,y:90
},type:ig.Entity.TYPE.B,zIndex:200,offset:{
x:30,y:30
},hatDrop:{
x:0,y:0
},animSheet:new ig.AnimationSheet("media/graphics/game/characters/characters.png",150,150),init:function(b,c,d){
this.parent(b,c,d);
this.addAnim("head",1,[7]);
this.addAnim("headDead",1,[14]);
this._hat=ig.game.spawnEntity(EntityPlayerHat,this.pos.x,this.pos.y-20)
},update:function(){
this.parent();

this._hat&&(this.mother=ig.game.getEntitiesByType(EntityPlayer)[0],this.mother.isDead&&-2.8<=this._hat.currentAnim.angle&&(this._hat.currentAnim.angle-=0.07,this.hatDrop.x-=2.5,this.hatDrop.y+=1),!this.mother.isDead&&!this.mother.isHurt&&(this.currentAnim.angle=0,this._hat.currentAnim.angle=0),this.mother.isHurt&&(this._hat.currentAnim.angle+=0.02),this._hat.pos.x=this.pos.x+this.hatDrop.x,this._hat.pos.y=this.pos.y-20+this.hatDrop.y)
}
})
});
ig.baked=!0;

ig.module("game.entities.characters.player-hat").requires("impact.entity").defines(function(){
EntityPlayerHat=ig.Entity.extend({
size:{
x:90,y:90
},type:ig.Entity.TYPE.B,zIndex:201,offset:{
x:30,y:30
},animSheet:new ig.AnimationSheet("media/graphics/game/characters/characters.png",150,150),init:function(b,c,d){
this.parent(b,c,d);
this.addAnim("hat",1,[0])
},update:function(){
this.parent()
}
})
});
ig.baked=!0;

ig.module("game.entities.characters.player-leg").requires("impact.entity").defines(function(){
EntityPlayerLeg=ig.Entity.extend({
size:{
x:90,y:90
},type:ig.Entity.TYPE.B,zIndex:198,offset:{
x:30,y:30
},animSheet:new ig.AnimationSheet("media/graphics/game/characters/characters.png",150,150),init:function(b,c,d){
this.parent(b,c,d);
this.addAnim("leg",1,[28])
},update:function(){
this.parent()
}
})
});
ig.baked=!0;

ig.module("game.entities.characters.player-hand").requires("impact.entity").defines(function(){
EntityPlayerHand=ig.Entity.extend({
size:{
x:75,y:75
},type:ig.Entity.TYPE.B,zIndex:200,offset:{
x:30,y:0
},animSheet:new ig.AnimationSheet("media/graphics/game/characters/characters.png",150,75),init:function(b,c,d){
this.parent(b,c,d);
this.addAnim("hand",1,[77])
},update:function(){
this.parent()
}
})
});
ig.baked=!0;

ig.module("game.entities.characters.player-gun").requires("impact.entity").defines(function(){
EntityPlayerGun=ig.Entity.extend({
size:{
x:100,y:75
},type:ig.Entity.TYPE.B,zIndex:197,offset:{
x:30,y:0
},animSheet:new ig.AnimationSheet("media/graphics/game/characters/characters.png",150,75),init:function(b,c,d){
this.parent(b,c,d);
this.addAnim("hand",1,[70])
},update:function(){
this.parent()
}
})
});
ig.baked=!0;

ig.module("game.entities.characters.player-gunFire").requires("impact.entity").defines(function(){
EntityPlayerGunFire=ig.Entity.extend({
size:{
x:226,y:97
},type:ig.Entity.TYPE.B,zIndex:197,offset:{
x:30,y:0
},animSheet:new ig.AnimationSheet("media/graphics/game/effects/gun-effects.png",226,97),init:function(b,c,d){
this.parent(b,c,d);
this.addAnim("gunFire",0.05,[0,1,2,3,4,5]);
(this.mother=ig.game.getEntitiesByType(EntityPlayer)[0])?3>this.mother.strength?this.setScale(0.7,0.7):this.setScale(1,1):this.setScale(0.7,
0.7)
},update:function(){
this.parent();
(this.currentAnim=this.anims.gunFire)&&this.currentAnim.loopCount&&this.kill()
}
})
});
ig.baked=!0;

ig.module("game.entities.characters.enemies").requires("impact.entity").defines(function(){
EntityEnemies=ig.Entity.extend({
size:{
x:90,y:170
},type:ig.Entity.TYPE.B,zIndex:200,enemies:0,strength:0,shoot:!1,isDead:!1,isHurt:!1,powerUp:!1,accuracy:0,missChance:0,health:1,init:function(b,c,d){
this.parent(b,c,d);
ig.global.wm||(this._body=ig.game.spawnEntity(EntityEnemyBody,this.pos.x,this.pos.y+50),this.player=ig.game.getEntitiesByType(EntityPlayer)[0],this.storage=ig.game.getEntitiesByType(EntityCommonStorage)[0],
ig.game.storage&&(this.enemies=ig.game.storage.get(this.storage.TYPEOFENEMIES)));
1==this.enemies&&(this.health=6);
2==this.enemies&&(this.health=7);
3==this.enemies&&(this.health=8);
4==this.enemies&&(this.health=9);
5==this.enemies&&(this.health=10);
6==this.enemies&&(this.health=12)
},update:function(){
this.parent();
0>=this.health&&(this.isDead=!0);
ig.game.storage&&(this.enemies=ig.game.storage.get(this.storage.TYPEOFENEMIES));
!ig.global.wm&&this._body&&(this._body.pos.x=this.pos.x);
!0==this.shoot&&!this.isDead&&
!this.powerUp&&(1==this.enemies&&(this.missChance=100),2==this.enemies&&(this.missChance=80),3==this.enemies&&(this.missChance=70),4==this.enemies&&(this.missChance=60),5==this.enemies&&(this.missChance=50),6==this.enemies&&(this.missChance=20),this.accuracy=Math.random()*this.missChance,10>this.accuracy&&(this.strength=3),10<=this.accuracy&&40>this.accuracy&&(this.strength=2),40<=this.accuracy&&60>this.accuracy&&(this.strength=1),60<=this.accuracy&&(this.strength=0),1==this.enemies&&3==this.strength&&
(this.strength=1),2==this.enemies&&3==this.strength&&(this.strength=2),0<this.strength&&!this.player.powerUp&&(ig.soundHandler.playSound(ig.soundHandler.SOUNDID.gun2),this.bullet=ig.game.spawnEntity(EntityEnemyBullet,this._body.pos.x-100,this._body.pos.y+20),3>this.strength?0==ig.game.getEntitiesByType(EntityEnemyGunFire).length&&(this.gunFire=ig.game.spawnEntity(EntityEnemyGunFire,this._body.pos.x-230,this._body.pos.y-35)):0==ig.game.getEntitiesByType(EntityEnemyGunFire).length&&(this.gunFire=ig.game.spawnEntity(EntityEnemyGunFire,
this._body.pos.x-250,this._body.pos.y-40))),this.shoot=!1);
this.saveLevel()
},saveLevel:function(){
!0==this.isDead&&!1==this.player.isDead&&(1==this.enemies&&0>=ig.game.storage.getInt("LEVEL")&&ig.game.storage.set("LEVEL",2),2==this.enemies&&2>=ig.game.storage.getInt("LEVEL")&&ig.game.storage.set("LEVEL",3),3==this.enemies&&3>=ig.game.storage.getInt("LEVEL")&&ig.game.storage.set("LEVEL",4),4==this.enemies&&4>=ig.game.storage.getInt("LEVEL")&&ig.game.storage.set("LEVEL",5),5==this.enemies&&5>=ig.game.storage.getInt("LEVEL")&&
ig.game.storage.set("LEVEL",6))
}
})
});
ig.baked=!0;

ig.module("game.entities.characters.enemy-body").requires("impact.entity").defines(function(){
EntityEnemyBody=ig.Entity.extend({
size:{
x:90,y:90
},type:ig.Entity.TYPE.B,zIndex:199,offset:{
x:30,y:30
},headMovement:0,handMovement:0,gunMovement:0,headUp:!0,isDead:!1,bodyTimer:new ig.Timer,animSheet:new ig.AnimationSheet("media/graphics/game/characters/characters.png",150,150),init:function(b,c,d){
this.parent(b,c,d);
this.addAnim("body1",1,[22]);
this.addAnim("body2",1,[23]);
this.addAnim("body3",1,[24]);
this.addAnim("body4",
1,[25]);
this.addAnim("body5",1,[26]);
this.addAnim("body6",1,[27]);
this.mother=ig.game.getEntitiesByType(EntityEnemies)[0];
this.player=ig.game.getEntitiesByType(EntityPlayer)[0];
this._head=ig.game.spawnEntity(EntityEnemyHead,this.pos.x+7,this.pos.y-50);
this._leg=ig.game.spawnEntity(EntityEnemyLeg,this.pos.x-5,this.pos.y+30);
this._hand=ig.game.spawnEntity(EntityEnemyHand,this.pos.x+15,this.pos.y+3);
this._gun=ig.game.spawnEntity(EntityEnemyGun,this.pos.x-60,this.pos.y)
},update:function(){
this.parent();

this.mother=ig.game.getEntitiesByType(EntityEnemies)[0];
this._leg&&!1==this.mother.isDead&&(this._leg.pos.x=this.pos.x-5);
this.mother?(1==this.mother.enemies&&(this.currentAnim=this.anims.body1),2==this.mother.enemies&&(this.currentAnim=this.anims.body2),3==this.mother.enemies&&(this.currentAnim=this.anims.body3),4==this.mother.enemies&&(this.currentAnim=this.anims.body4),5==this.mother.enemies&&(this.currentAnim=this.anims.body5),6==this.mother.enemies&&(this.currentAnim=this.anims.body6)):this.currentAnim=
this.anims.body1;
this.mother.isDead?this.deadMovement():this.idleMovement();
this.mother.isHurt&&this.hurtMovement()
},idleMovement:function(){
this._head&&(!0==this.headUp&&this._head.pos.y<=this.pos.y-45?this.headMovement+=0.07:this.headUp=!1,!1==this.headUp&&this._head.pos.y>=this.pos.y-50?this.headMovement-=0.07:this.headUp=!0,this._head.pos.x=this.pos.x+7,this._head.pos.y=this.pos.y-50+this.headMovement,this.mother&&!this.mother.isHurt&&(1==this.mother.enemies&&(this._head.currentAnim=this._head.anims.head1),
2==this.mother.enemies&&(this._head.currentAnim=this._head.anims.head2),3==this.mother.enemies&&(this._head.currentAnim=this._head.anims.head3),4==this.mother.enemies&&(this._head.currentAnim=this._head.anims.head4),5==this.mother.enemies&&(this._head.currentAnim=this._head.anims.head5),6==this.mother.enemies&&(this._head.currentAnim=this._head.anims.head6)));
this._hand&&(!0==this.headUp&&0.2>=this._hand.currentAnim.angle&&(this._hand.currentAnim.angle+=0.0030),!1==this.headUp&&0<=this._hand.currentAnim.angle&&
(this._hand.currentAnim.angle-=0.0030),this._hand.pos.x=this.pos.x+15-this.handMovement,this._hand.pos.y=this.pos.y+3);
this._gun&&(!0==this.mother.shoot&&!this.mother.powerUp&&!this.player.powerUp?(this._gun.currentAnim.angle=0.4,this.gunMovement=-20):(0<this._gun.currentAnim.angle&&(this._gun.currentAnim.angle-=0.04),0>this.gunMovement&&(this.gunMovement+=2)),this._gun.pos.x=this.pos.x-60,this._gun.pos.y=this.pos.y+this.gunMovement)
},deadMovement:function(){
this.mother=ig.game.getEntitiesByType(EntityEnemies)[0];

-1.8<=this.currentAnim.angle&&(this.mother.isHurt=!1,this.currentAnim.angle-=0.07,this.pos.x-=0.5,this.pos.y+=0.5);
-1.8<=this._head.currentAnim.angle&&(this.mother&&(1==this.mother.enemies&&(this._head.currentAnim=this._head.anims.headDead1),2==this.mother.enemies&&(this._head.currentAnim=this._head.anims.headDead2),3==this.mother.enemies&&(this._head.currentAnim=this._head.anims.headDead3),4==this.mother.enemies&&(this._head.currentAnim=this._head.anims.headDead4),5==this.mother.enemies&&(this._head.currentAnim=
this._head.anims.headDead5),6==this.mother.enemies&&(this._head.currentAnim=this._head.anims.headDead6)),this._head.currentAnim.angle-=0.07,this._head.pos.x-=2.5,this._head.pos.y+=2.5);
-1.5<=this._leg.currentAnim.angle&&(this._leg.currentAnim.angle-=0.07,this._leg.pos.x+=1.4,this._leg.pos.y-=0.7);
-1.8<=this.currentAnim.angle&&(this._hand.currentAnim.angle+=0.0010,this._hand.pos.x-=1.7,this._hand.pos.y+=0.1);
this._gun&&this._gun.kill()
},hurtMovement:function(){
this.mother=ig.game.getEntitiesByType(EntityEnemies)[0];

if((!this.mother||!this.mother.isDead)&&this.mother.isHurt)this._head.currentAnim.angle-=0.03,this.mother&&(1==this.mother.enemies&&(this._head.currentAnim=this._head.anims.headDead1),2==this.mother.enemies&&(this._head.currentAnim=this._head.anims.headDead2),3==this.mother.enemies&&(this._head.currentAnim=this._head.anims.headDead3),4==this.mother.enemies&&(this._head.currentAnim=this._head.anims.headDead4),5==this.mother.enemies&&(this._head.currentAnim=this._head.anims.headDead5),6==this.mother.enemies&&
(this._head.currentAnim=this._head.anims.headDead6)),this.currentAnim.angle-=0.03,this.pos.x+=0.5,this._leg.currentAnim.angle+=0.03,-0.25>=this._head.currentAnim.angle&&(this.mother.isHurt=!1,this._head.currentAnim.angle=0,this.currentAnim.angle=0,this.pos.x=500,this._leg.currentAnim.angle=0,this.mother&&(1==this.mother.enemies&&(this._head.currentAnim=this._head.anims.head1),2==this.mother.enemies&&(this._head.currentAnim=this._head.anims.head2),3==this.mother.enemies&&(this._head.currentAnim=this._head.anims.head3),
4==this.mother.enemies&&(this._head.currentAnim=this._head.anims.head4),5==this.mother.enemies&&(this._head.currentAnim=this._head.anims.head5),6==this.mother.enemies&&(this._head.currentAnim=this._head.anims.head6)))
}
})
});
ig.baked=!0;

ig.module("game.entities.characters.enemy-bullet").requires("impact.entity","game.entities.characters.gun-effect","game.entities.props.exclamation").defines(function(){
EntityEnemyBullet=ig.Entity.extend({
size:{
x:26,y:12
},type:ig.Entity.TYPE.B,zIndex:201,point1:{
x:100,y:274
},point2:{
x:100,y:324
},point3:{
x:100,y:354
},trail:[],trailers:20,animSheet:new ig.AnimationSheet("media/graphics/game/characters/bullet.png",26,12),init:function(b,c,d){
this.parent(b,c,d);
this.addAnim("left",1,[1]);
for(b=0;
b<this.trailers;
b++)this.trail.push(this.pos);

this.bulletFire();
this.enemies=ig.game.getEntitiesByType(EntityPlayer)[0]
},update:function(){
this.parent();
this.trail.shift();
this.trail.push(this.last)
},bulletFire:function(){
this.enemy=ig.game.getEntitiesByType(EntityEnemies)[0];
if(!ig.global.wm)switch(this.enemy.strength){
case 3:this.tween({
pos:{
x:this.point1.x,y:this.point1.y
}
},0.4,{
onComplete:function(){
this.enemies.isHurt=!0;
this.enemies.health-=3;
this.gunHit=ig.game.spawnEntity(EntityGunEffect,this.pos.x-30,this.pos.y-40);
this.exclamation=
ig.game.spawnEntity(EntityExclamation,this.point1.x-90,this.point1.y-10,{
TYPE:3
});
this.kill()
}.bind(this),easing:ig.Tween.Easing.Linear.EaseNone,delay:0
}).start();
this.currentAnim.angle=0.15;
break;
case 2:this.tween({
pos:{
x:this.point2.x,y:this.point2.y
}
},0.4,{
onComplete:function(){
this.enemies.isHurt=!0;
this.enemies.health-=2;
this.gunHit=ig.game.spawnEntity(EntityGunEffect,this.pos.x-30,this.pos.y-40);
this.exclamation=ig.game.spawnEntity(EntityExclamation,this.point2.x-90,this.point2.y-10,{
TYPE:2
});

this.kill()
}.bind(this),easing:ig.Tween.Easing.Linear.EaseNone,delay:0
}).start();
this.currentAnim.angle=-0.05;
break;
case 1:this.tween({
pos:{
x:this.point3.x,y:this.point3.y
}
},0.4,{
onComplete:function(){
this.enemies.isHurt=!0;
this.enemies.health-=1;
this.gunHit=ig.game.spawnEntity(EntityGunEffect,this.pos.x-30,this.pos.y-40);
this.exclamation=ig.game.spawnEntity(EntityExclamation,this.point3.x-90,this.point3.y-10,{
TYPE:1
});
this.kill()
}.bind(this),easing:ig.Tween.Easing.Linear.EaseNone,delay:0
}).start(),
this.currentAnim.angle=-0.15
}
},draw:function(){
for(var b=this.currentAnim.alpha,c=0;
c<this.trailers;
c++)this.currentAnim.alpha=c.map(0,this.trailers,0,0.1),this.currentAnim.draw(this.trail[c].x-this.offset.x-ig.game._rscreen.x,this.trail[c].y-this.offset.y-ig.game._rscreen.y);
this.currentAnim.alpha=b
}
})
});
ig.baked=!0;

ig.module("game.entities.characters.enemy-head").requires("impact.entity").defines(function(){
EntityEnemyHead=ig.Entity.extend({
size:{
x:90,y:90
},type:ig.Entity.TYPE.B,zIndex:202,offset:{
x:30,y:30
},hatDrop:{
x:0,y:0
},animSheet:new ig.AnimationSheet("media/graphics/game/characters/characters.png",150,150),init:function(b,c,d){
this.parent(b,c,d);
this.addAnim("head1",1,[8]);
this.addAnim("headDead1",1,[15]);
this.addAnim("head2",1,[9]);
this.addAnim("headDead2",1,[16]);
this.addAnim("head3",1,[10]);
this.addAnim("headDead3",
1,[17]);
this.addAnim("head4",1,[11]);
this.addAnim("headDead4",1,[18]);
this.addAnim("head5",1,[12]);
this.addAnim("headDead5",1,[19]);
this.addAnim("head6",1,[13]);
this.addAnim("headDead6",1,[20]);
this._hat=ig.game.spawnEntity(EntityEnemyHat,this.pos.x-3,this.pos.y-25);
this.mother=ig.game.getEntitiesByType(EntityEnemies)[0]
},update:function(){
this.parent();
this._hat&&(this.mother=ig.game.getEntitiesByType(EntityEnemies)[0],this.mother.isDead&&-2.8<=this._hat.currentAnim.angle&&(this._hat.currentAnim.angle-=
0.07,this.hatDrop.x-=3,this.hatDrop.y+=1.5),!this.mother.isDead&&!this.mother.isHurt&&(this.currentAnim.angle=0,this._hat.currentAnim.angle=0),this.mother.isHurt&&(this._hat.currentAnim.angle-=0.02),this._hat.pos.x=this.pos.x-3+this.hatDrop.x,this._hat.pos.y=this.pos.y-25+this.hatDrop.y)
}
})
});
ig.baked=!0;

ig.module("game.entities.characters.enemy-hat").requires("impact.entity").defines(function(){
EntityEnemyHat=ig.Entity.extend({
size:{
x:90,y:90
},type:ig.Entity.TYPE.B,zIndex:203,offset:{
x:30,y:30
},animSheet:new ig.AnimationSheet("media/graphics/game/characters/characters.png",150,150),init:function(b,c,d){
this.parent(b,c,d);
this.addAnim("hat1",1,[1]);
this.addAnim("hat2",1,[2]);
this.addAnim("hat3",1,[3]);
this.addAnim("hat4",1,[4]);
this.addAnim("hat5",1,[5]);
this.addAnim("hat6",1,[6]);
this.mother=ig.game.getEntitiesByType(EntityEnemies)[0]
},
update:function(){
this.parent();
if(this.mother=ig.game.getEntitiesByType(EntityEnemies)[0])1==this.mother.enemies&&(this.currentAnim=this.anims.hat1),2==this.mother.enemies&&(this.currentAnim=this.anims.hat2),3==this.mother.enemies&&(this.currentAnim=this.anims.hat3),4==this.mother.enemies&&(this.currentAnim=this.anims.hat4),5==this.mother.enemies&&(this.currentAnim=this.anims.hat5),6==this.mother.enemies&&(this.currentAnim=this.anims.hat6)
}
})
});
ig.baked=!0;

ig.module("game.entities.characters.enemy-leg").requires("impact.entity").defines(function(){
EntityEnemyLeg=ig.Entity.extend({
size:{
x:90,y:90
},type:ig.Entity.TYPE.B,zIndex:198,offset:{
x:30,y:30
},animSheet:new ig.AnimationSheet("media/graphics/game/characters/characters.png",150,150),init:function(b,c,d){
this.parent(b,c,d);
this.addAnim("leg1",1,[29]);
this.addAnim("leg2",1,[30]);
this.addAnim("leg3",1,[31]);
this.addAnim("leg4",1,[32]);
this.addAnim("leg5",1,[33]);
this.addAnim("leg6",1,[34]);
this.mother=
ig.game.getEntitiesByType(EntityEnemies)[0]
},update:function(){
this.parent();
this.mother&&(1==this.mother.enemies&&(this.currentAnim=this.anims.leg1),2==this.mother.enemies&&(this.currentAnim=this.anims.leg2),3==this.mother.enemies&&(this.currentAnim=this.anims.leg3),4==this.mother.enemies&&(this.currentAnim=this.anims.leg4),5==this.mother.enemies&&(this.currentAnim=this.anims.leg5),6==this.mother.enemies&&(this.currentAnim=this.anims.leg6))
}
})
});
ig.baked=!0;

ig.module("game.entities.characters.enemy-hand").requires("impact.entity").defines(function(){
EntityEnemyHand=ig.Entity.extend({
size:{
x:75,y:75
},type:ig.Entity.TYPE.B,zIndex:200,offset:{
x:30,y:0
},animSheet:new ig.AnimationSheet("media/graphics/game/characters/characters.png",150,75),init:function(b,c,d){
this.parent(b,c,d);
this.addAnim("hand1",1,[78]);
this.addAnim("hand2",2,[79]);
this.addAnim("hand3",3,[80]);
this.addAnim("hand4",4,[81]);
this.addAnim("hand5",5,[82]);
this.addAnim("hand6",6,[83]);
this.mother=
ig.game.getEntitiesByType(EntityEnemies)[0]
},update:function(){
this.parent();
this.mother&&(1==this.mother.enemies&&(this.currentAnim=this.anims.hand1),2==this.mother.enemies&&(this.currentAnim=this.anims.hand2),3==this.mother.enemies&&(this.currentAnim=this.anims.hand3),4==this.mother.enemies&&(this.currentAnim=this.anims.hand4),5==this.mother.enemies&&(this.currentAnim=this.anims.hand5),6==this.mother.enemies&&(this.currentAnim=this.anims.hand6))
}
})
});
ig.baked=!0;

ig.module("game.entities.characters.enemy-gun").requires("impact.entity").defines(function(){
EntityEnemyGun=ig.Entity.extend({
size:{
x:100,y:75
},type:ig.Entity.TYPE.B,zIndex:197,offset:{
x:30,y:0
},animSheet:new ig.AnimationSheet("media/graphics/game/characters/characters.png",150,75),init:function(b,c,d){
this.parent(b,c,d);
this.addAnim("gun1",1,[71]);
this.addAnim("gun2",1,[71]);
this.addAnim("gun3",1,[71]);
this.addAnim("gun4",1,[71]);
this.addAnim("gun5",1,[71]);
this.addAnim("gun6",1,[71]);
this.mother=
ig.game.getEntitiesByType(EntityEnemies)[0]
},update:function(){
this.parent();
this.mother&&(1==this.mother.enemies&&(this.currentAnim=this.anims.gun1),2==this.mother.enemies&&(this.currentAnim=this.anims.gun2),3==this.mother.enemies&&(this.currentAnim=this.anims.gun3),4==this.mother.enemies&&(this.currentAnim=this.anims.gun4),5==this.mother.enemies&&(this.currentAnim=this.anims.gun5),6==this.mother.enemies&&(this.currentAnim=this.anims.gun6))
}
})
});
ig.baked=!0;

ig.module("game.entities.characters.enemy-gunFire").requires("impact.entity").defines(function(){
EntityEnemyGunFire=ig.Entity.extend({
size:{
x:226,y:97
},type:ig.Entity.TYPE.B,zIndex:197,offset:{
x:30,y:0
},animSheet:new ig.AnimationSheet("media/graphics/game/effects/gun-effects.png",226,97),init:function(b,c,d){
this.parent(b,c,d);
this.addAnim("gunFire",0.05,[0,1,2,3,4,5]);
(this.mother=ig.game.getEntitiesByType(EntityEnemies)[0])?3>this.mother.strength?this.setScale(0.7,0.7):this.setScale(1,1):this.setScale(0.7,
0.7)
},update:function(){
this.parent();
if(this.currentAnim=this.anims.gunFire)this.currentAnim.angle=3.3,this.currentAnim.loopCount&&this.kill()
}
})
});
ig.baked=!0;
ig.module("game.entities.boards.bottom-board").requires("impact.entity").defines(function(){
EntityBottomBoard=ig.Entity.extend({
size:{
x:644,y:114
},zIndex:800,animSheet:new ig.AnimationSheet("media/graphics/game/boards/bottom-bar.png",644,114),init:function(b,c,d){
this.parent(b,c,d);
this.addAnim("idle",1,[0])
},update:function(){
this.parent()
}
})
});

ig.baked=!0;

ig.module("game.entities.characters.player-health").requires("impact.entity").defines(function(){
EntityPlayerHealth=ig.Entity.extend({
size:{
x:167,y:35
},type:ig.Entity.TYPE.B,zIndex:801,animSheet:new ig.AnimationSheet("media/graphics/game/characters/health.png",167,35),init:function(b,c,d){
this.parent(b,c,d);
this.addAnim("_13",1,[0]);
this.addAnim("_12",1,[2]);
this.addAnim("_11",1,[4]);
this.addAnim("_10",1,[6]);
this.addAnim("_9",1,[8]);
this.addAnim("_8",1,[10]);
this.addAnim("_7",1,[12]);
this.addAnim("_6",
1,[14]);
this.addAnim("_5",1,[16]);
this.addAnim("_4",1,[18]);
this.addAnim("_3",1,[20]);
this.addAnim("_2",1,[22]);
this.addAnim("_1",1,[24]);
ig.global.wm||(this.mother=ig.game.getEntitiesByType(EntityPlayer)[0])
},update:function(){
this.parent();
if(this.mother){
var b=this.mother.health;
12==b&&(this.currentAnim=this.anims._13);
11==b&&(this.currentAnim=this.anims._12);
10==b&&(this.currentAnim=this.anims._11);
9==b&&(this.currentAnim=this.anims._10);
8==b&&(this.currentAnim=this.anims._9);
7==b&&(this.currentAnim=
this.anims._8);
6==b&&(this.currentAnim=this.anims._7);
5==b&&(this.currentAnim=this.anims._6);
4==b&&(this.currentAnim=this.anims._5);
3==b&&(this.currentAnim=this.anims._4);
2==b&&(this.currentAnim=this.anims._3);
1==b&&(this.currentAnim=this.anims._2);
0>=b&&(this.currentAnim=this.anims._1)
}
}
})
});
ig.baked=!0;

ig.module("game.entities.characters.enemies-health").requires("impact.entity").defines(function(){
EntityEnemiesHealth=ig.Entity.extend({
size:{
x:167,y:35
},type:ig.Entity.TYPE.B,zIndex:801,animSheet:new ig.AnimationSheet("media/graphics/game/characters/health.png",167,35),init:function(b,c,d){
this.parent(b,c,d);
this.addAnim("_13",1,[1]);
this.addAnim("_12",1,[3]);
this.addAnim("_11",1,[5]);
this.addAnim("_10",1,[7]);
this.addAnim("_9",1,[9]);
this.addAnim("_8",1,[11]);
this.addAnim("_7",1,[13]);
this.addAnim("_6",
1,[15]);
this.addAnim("_5",1,[17]);
this.addAnim("_4",1,[19]);
this.addAnim("_3",1,[21]);
this.addAnim("_2",1,[23]);
this.addAnim("_1",1,[25]);
ig.global.wm||(this.mother=ig.game.getEntitiesByType(EntityEnemies)[0])
},update:function(){
this.parent();
if(this.mother){
var b=this.mother.health;
12==b&&(this.currentAnim=this.anims._13);
11==b&&(this.currentAnim=this.anims._12);
10==b&&(this.currentAnim=this.anims._11);
9==b&&(this.currentAnim=this.anims._10);
8==b&&(this.currentAnim=this.anims._9);
7==b&&(this.currentAnim=
this.anims._8);
6==b&&(this.currentAnim=this.anims._7);
5==b&&(this.currentAnim=this.anims._6);
4==b&&(this.currentAnim=this.anims._5);
3==b&&(this.currentAnim=this.anims._4);
2==b&&(this.currentAnim=this.anims._3);
1==b&&(this.currentAnim=this.anims._2);
0>=b&&(this.currentAnim=this.anims._1)
}
}
})
});
ig.baked=!0;

ig.module("game.entities.boards.dialog-box").requires("impact.entity").defines(function(){
EntityDialogBox=ig.Entity.extend({
size:{
x:286,y:144
},type:ig.Entity.TYPE.B,scaleIncrease:0,TYPE:1,reverse:!1,animSheet:new ig.AnimationSheet("media/graphics/game/boards/dialog-box.png",286,144),init:function(b,c,d){
this.parent(b,c,d);
this.addAnim("left",1,[0]);
this.addAnim("right",1,[1]);
this.tweenIn();
this.setScale(0.2,0.2)
},update:function(){
this.parent();
1.5>=this.scale.x&&!1==this.reverse&&(this.scaleIncrease+=
0.07,this.setScale(this.scaleIncrease,this.scaleIncrease),1.5<=this.scale.x&&(this.reverse=!0));
!0==this.reverse&&1.1<=this.scale.x&&(this.scaleIncrease-=0.03,this.setScale(this.scaleIncrease,this.scaleIncrease));
2==this.TYPE&&(this.currentAnim=this.anims.right)
},tweenIn:function(){
ig.global.wm||this.tween({
pos:{
y:30
}
},0.3,{
onComplete:function(){
this.tweenComplete=!0
}.bind(this),easing:ig.Tween.Easing.Cubic.EaseOut,delay:0
}).start()
},draw:function(){
this.parent();
var b=ig.game.storage.getInt("ENEMIES"),
c=ig.game.getEntitiesByType(EntityCommonGameControl)[0];
if(this.currentAnim==this.anims.left&&1<=this.scale.x){
if(1==b)var d="",f="Stop right there !",g="You are under arrest !",m="";
2==b&&(d="",f="Hey you Gray Hat!",g="Today's your unlucky day ! ",m="");
3==b&&(d="",f="Another Gray Hat?",m=g="");
4==b&&(d="",f="Hey red hat ,",g="put down your gun !",m="Who are you working for ?");
5==b&&(d="",f="Tell me where is your",g="boss !",m="");
6==b&&(d="",f="Finally i found you !",g="Your crimes stop here ",
m="today !");
6==b&&!0==c.isEnded&&(d="",f="I guess we do this the ",g="old fashion way !",m="");
ig.system.context.save();
ig.system.context.font="26px Rustle";
ig.system.context.fillStyle="#000000";
ig.system.context.textAlign="left";
ig.system.context.measureText(d);
ig.system.context.measureText("m");
var c=70,p=90,y=120,q=150;
ig.system.context.fillText(d,c,60);
ig.system.context.fillText(f,c,p);
ig.system.context.fillText(g,c,y);
ig.system.context.fillText(m,c,q);
ig.system.context.restore()
}this.currentAnim==
this.anims.right&&1<=this.scale.x&&(1==b&&(d="",f="Oh no ,",g="I can't go to prison !",m=""),2==b&&(d="",f="Out of my way !",m=g=""),3==b&&(d="",f="I am Grey Hat !",g="My brother is Gray Hat !",m="Release him !"),4==b&&(d="",f="...........",m=g=""),5==b&&(d="",f="You will never know ,",g="because you will die here",m="today !"),6==b&&(d="",f="Hi Sheriff,",g="you will never stop me !",m=""),ig.system.context.save(),ig.system.context.font="26px Rustle",ig.system.context.fillStyle="#000000",ig.system.context.textAlign=
"left",ig.system.context.measureText(d),ig.system.context.measureText("m"),c=320,p=90,y=120,q=150,ig.system.context.fillText(d,c,60),ig.system.context.fillText(f,c,p),ig.system.context.fillText(g,c,y),ig.system.context.fillText(m,c,q),ig.system.context.restore())
}
})
});
ig.baked=!0;

ig.module("game.entities.boards.board-gameover").requires("impact.entity").defines(function(){
EntityBoardGameover=ig.Entity.extend({
size:{
x:48,y:48
},type:ig.Entity.TYPE.B,init:function(b,c,d){
this.parent(b,c,d);
!1==ig.game.winning&&ig.game.spawnEntity(EntityLose,150,-500);
!0==ig.game.winning&&ig.game.spawnEntity(EntityWin,150,-500)
},update:function(){
this.parent()
}
})
});
ig.baked=!0;

ig.module("game.entities.buttons.btn-home").requires("game.entities.commons.common-buttons").defines(function(){
EntityBtnHome=EntityCommonButtons.extend({
size:{
x:100,y:100
},type:ig.Entity.TYPE.B,zIndex:1E3,offset:{
x:25,y:25
},isClick:!1,bgAlpha:0,alphaSpeed:0.03,animSheet:new ig.AnimationSheet("media/graphics/game/buttons/buttons.png",150,150),init:function(b,c,d){
this.parent(b,c,d);
this.addAnim("play",1,[4])
},update:function(){
this.parent();
ig.game.sortEntitiesDeferred()
},overlap:function(){
this.parent()
},
clicked:function(){
this.parent();
this.isClick||(this.isClick=!0);
ig.soundHandler.playSound(ig.soundHandler.SOUNDID.click)
},redirect:function(){
this.zIndex=1200
},draw:function(){
this.parent();
if(!0==this.isClick){
this.bgAlpha+=this.alphaSpeed;
var b=ig.system.context.globalAlpha;
ig.system.context.globalAlpha=this.bgAlpha;
var c=ig.system.width,d=ig.system.height;
ig.system.context.fillStyle=this.bgColor;
ig.system.context.fillRect(0,0,c,d);
ig.system.context.globalAlpha=b
}1<=this.bgAlpha&&(this.bgAlpha=
1,ig.game.director.jumpTo(LevelOption))
}
})
});
ig.baked=!0;

ig.module("game.entities.buttons.btn-back").requires("game.entities.commons.common-buttons").defines(function(){
EntityBtnBack=EntityCommonButtons.extend({
size:{
x:100,y:100
},type:ig.Entity.TYPE.B,zIndex:1E3,offset:{
x:25,y:25
},isClick:!1,bgAlpha:0,alphaSpeed:0.03,animSheet:new ig.AnimationSheet("media/graphics/game/buttons/buttons.png",150,150),init:function(b,c,d){
this.parent(b,c,d);
this.addAnim("play",1,[3])
},update:function(){
this.parent()
},overlap:function(){
this.parent()
},clicked:function(){
this.parent();

this.isClick||(this.isClick=!0);
ig.soundHandler.playSound(ig.soundHandler.SOUNDID.click)
},redirect:function(){
this.zIndex=1200
},draw:function(){
this.parent();
if(!0==this.isClick){
this.bgAlpha+=this.alphaSpeed;
var b=ig.system.context.globalAlpha;
ig.system.context.globalAlpha=this.bgAlpha;
var c=ig.system.width,d=ig.system.height;
ig.system.context.fillStyle=this.bgColor;
ig.system.context.fillRect(0,0,c,d);
ig.system.context.globalAlpha=b
}1<=this.bgAlpha&&(this.bgAlpha=1,ig.game.director.jumpTo(LevelMenu))
}
})
});

ig.baked=!0;

ig.module("game.entities.boards.lose").requires("impact.entity","game.entities.buttons.btn-home","game.entities.buttons.btn-back").defines(function(){
EntityLose=ig.Entity.extend({
size:{
x:324,y:370
},type:ig.Entity.TYPE.B,zIndex:900,penalty:200,penaltyScore:[],anim:null,animIdle:null,goldStorage:[],highScore:[],animSheet:new ig.AnimationSheet("media/graphics/game/boards/board-title.png",324,370),gameover:new ig.AnimationSheet("media/graphics/game/boards/board-words.png",157,37),init:function(b,c,d){
this.parent(b,
c,d);
this.addAnim("idle",1,[0]);
this.setAnim();
this.tweenIn();
this.btnHome=ig.game.spawnEntity(EntityBtnHome,0,0);
this.btnBack=ig.game.spawnEntity(EntityBtnBack,0,0);
b=ig.game.storage.getInt("ENEMIES");
1==b&&(this.penaltyScore=399);
2==b&&(this.penaltyScore=499);
3==b&&(this.penaltyScore=599);
4==b&&(this.penaltyScore=799);
5==b&&(this.penaltyScore=899);
6==b&&(this.penaltyScore=999);
this.goldStorage=ig.game.storage.getInt("GOLD")-this.penalty;
ig.game.storage.set("GOLD",this.goldStorage)
},update:function(){
this.parent();

0>=ig.game.storage.getInt("GOLD")&&ig.game.storage.set("GOLD",0);
0>=ig.game.storage.getInt("HIGHSCORE")&&ig.game.storage.set("HIGHSCORE",0);
this.btnHome&&(this.btnHome.pos.x=this.pos.x+180,this.btnHome.pos.y=this.pos.y+280);
this.btnHome&&(this.btnBack.pos.x=this.pos.x+60,this.btnBack.pos.y=this.pos.y+280)
},tweenIn:function(){
ig.global.wm||this.tween({
pos:{
y:20
}
},1,{
onComplete:function(){
this.tweenComplete=!0
}.bind(this),easing:ig.Tween.Easing.Elastic.EaseOut,delay:1.5
}).start()
},setAnim:function(){
for(var b=
[],c=0;
3>c;
c++)b.push(c);
this.anim=this.animIdle=new ig.Animation(this.gameover,0.4,b)
},draw:function(){
this.parent();
ig.system.context.save();
ig.system.context.font="50px Rustle";
ig.system.context.fillStyle="#ffffff";
ig.system.context.textAlign="center";
var b="PENALTY";
ig.system.context.measureText(b);
ig.system.context.measureText("m");
var c=this.pos.x+165,d=this.pos.y+150;
ig.system.context.fillText(b,c,d);
ig.system.context.restore();
ig.system.context.save();
ig.system.context.font="42px Rustle";

ig.system.context.fillStyle="#FF0000";
ig.system.context.textAlign="center";
b="LOSS";
ig.system.context.measureText(b);
ig.system.context.measureText("m");
c=this.pos.x+100;
d=this.pos.y+250;
ig.system.context.fillText(b,c,d);
ig.system.context.restore();
ig.system.context.save();
ig.system.context.font="42px Rustle";
ig.system.context.fillStyle="#FF0000";
ig.system.context.textAlign="right";
b="$"+this.penalty;
ig.system.context.measureText(b);
ig.system.context.measureText("m");
c=this.pos.x+270;
d=this.pos.y+
250;
ig.system.context.fillText(b,c,d);
ig.system.context.restore();
ig.system.context.save();
ig.system.context.font="42px Rustle";
ig.system.context.fillStyle="#ffffff";
ig.system.context.textAlign="center";
b="SCORE";
ig.system.context.measureText(b);
ig.system.context.measureText("m");
c=this.pos.x+100;
d=this.pos.y+210;
ig.system.context.fillText(b,c,d);
ig.system.context.restore();
ig.system.context.save();
ig.system.context.font="42px Rustle";
ig.system.context.fillStyle="#ffffff";
ig.system.context.textAlign=
"right";
b=0;
ig.system.context.measureText(b);
ig.system.context.measureText("m");
c=this.pos.x+270;
d=this.pos.y+210;
ig.system.context.fillText(b,c,d);
ig.system.context.restore();
this.anim.draw(this.pos.x+80,this.pos.y+15)
}
})
});
ig.baked=!0;

ig.module("game.entities.boards.win").requires("impact.entity","game.entities.buttons.btn-home","game.entities.buttons.btn-back").defines(function(){
EntityWin=ig.Entity.extend({
size:{
x:324,y:370
},type:ig.Entity.TYPE.B,zIndex:900,reward:[],score:[],enemies:[],goldStorage:[],highScore:[],anim:null,animIdle:null,animSheet:new ig.AnimationSheet("media/graphics/game/boards/board-title.png",324,370),gameover:new ig.AnimationSheet("media/graphics/game/boards/board-words.png",157,37),init:function(b,c,d){
this.parent(b,
c,d);
this.addAnim("idle",1,[0]);
this.setAnim();
this.waitTimer=new ig.Timer;
this.tweenIn();
this.btnHome=ig.game.spawnEntity(EntityBtnHome,0,0);
this.btnBack=ig.game.spawnEntity(EntityBtnBack,0,0);
this.enemies=ig.game.storage.getInt("ENEMIES");
null!=this.enemies&&(1==this.enemies&&(this.reward=200,this.score=399),2==this.enemies&&(this.reward=300,this.score=499),3==this.enemies&&(this.reward=350,this.score=599),4==this.enemies&&(this.reward=400,this.score=799),5==this.enemies&&(this.reward=500,this.score=
899),6==this.enemies&&(this.reward=800,this.score=999),0<=this.reward&&(this.goldStorage=ig.game.storage.getInt("GOLD")+this.reward,this.highScore=ig.game.storage.getInt("HIGHSCORE")+this.score,ig.game.storage.set("GOLD",this.goldStorage),ig.game.storage.set("HIGHSCORE",this.highScore)))
},update:function(){
this.parent();
this.btnHome&&(this.btnHome.pos.x=this.pos.x+180,this.btnHome.pos.y=this.pos.y+280);
this.btnHome&&(this.btnBack.pos.x=this.pos.x+60,this.btnBack.pos.y=this.pos.y+280);
999999<=ig.game.storage.getInt("HIGHSCORE")&&
ig.game.storage.set("HIGHSCORE",999999);
this.waitTimer&&1.5<this.waitTimer.delta()&&!this.soundPlaying&&(ig.soundHandler.playSound(ig.soundHandler.SOUNDID.win),this.soundPlaying=!0)
},setAnim:function(){
for(var b=[],c=0;
3>c;
c++)b.push(c);
this.anim=this.animIdle=new ig.Animation(this.gameover,0.4,b)
},tweenIn:function(){
ig.global.wm||this.tween({
pos:{
y:20
}
},1,{
onComplete:function(){
this.tweenComplete=!0
}.bind(this),easing:ig.Tween.Easing.Elastic.EaseOut,delay:1.5
}).start()
},draw:function(){
this.parent();

this.anim.draw(this.pos.x+80,this.pos.y+15);
ig.system.context.save();
ig.system.context.font="50px Rustle";
ig.system.context.fillStyle="#ffffff";
ig.system.context.textAlign="center";
var b="REWARDS";
ig.system.context.measureText(b);
ig.system.context.measureText("m");
var c=this.pos.x+165,d=this.pos.y+150;
ig.system.context.fillText(b,c,d);
ig.system.context.restore();
ig.system.context.save();
ig.system.context.font="42px Rustle";
ig.system.context.fillStyle="#E8B700";
ig.system.context.textAlign="center";

b="LOOT";
ig.system.context.measureText(b);
ig.system.context.measureText("m");
c=this.pos.x+100;
d=this.pos.y+250;
ig.system.context.fillText(b,c,d);
ig.system.context.restore();
this.reward&&(ig.system.context.save(),ig.system.context.font="42px Rustle",ig.system.context.fillStyle="#E8B700",ig.system.context.textAlign="right",b="$"+this.reward,ig.system.context.measureText(b),ig.system.context.measureText("m"),c=this.pos.x+270,d=this.pos.y+250,ig.system.context.fillText(b,c,d),ig.system.context.restore());

ig.system.context.save();
ig.system.context.font="42px Rustle";
ig.system.context.fillStyle="#ffffff";
ig.system.context.textAlign="center";
b="SCORE";
ig.system.context.measureText(b);
ig.system.context.measureText("m");
c=this.pos.x+100;
d=this.pos.y+210;
ig.system.context.fillText(b,c,d);
ig.system.context.restore();
this.reward&&(ig.system.context.save(),ig.system.context.font="42px Rustle",ig.system.context.fillStyle="#ffffff",ig.system.context.textAlign="right",b=this.score,ig.system.context.measureText(b),
ig.system.context.measureText("m"),c=this.pos.x+270,d=this.pos.y+210,ig.system.context.fillText(b,c,d),ig.system.context.restore());
this.anim.draw(this.pos.x+80,this.pos.y+15)
}
})
});
ig.baked=!0;

ig.module("game.entities.props.ReadyFightFont").requires("impact.entity").defines(function(){
EntityReadyFightFont=ig.Entity.extend({
size:{
x:48,y:48
},zIndex:800,init:function(b,c,d){
this.parent(b,c,d);
this.fightTimer=new ig.Timer;
this.ready1=ig.game.spawnEntity(EntityReady1,-100,100);
this.ready2=ig.game.spawnEntity(EntityReady2,900,100);
this.gameControl=ig.game.getEntitiesByType(EntityCommonGameControl)[0]
},update:function(){
this.parent();
this.gameControl=ig.game.getEntitiesByType(EntityCommonGameControl)[0];

this.fightTimer&&1.2<this.fightTimer.delta()&&(this.ready1.kill(),this.ready2.kill(),null==this.fight&&(this.fight=ig.game.spawnEntity(EntityFight,110,100)));
this.fightTimer&&1.8<this.fightTimer.delta()&&(this.gameControl.stage=6,this.fight.kill(),this.kill())
}
})
});
ig.baked=!0;

ig.module("game.entities.prop.ready1").requires("impact.entity").defines(function(){
EntityReady1=ig.Entity.extend({
size:{
x:455,y:202
},type:ig.Entity.TYPE.B,zIndex:200,gravityFactor:0,animSheet:new ig.AnimationSheet("media/graphics/game/props/ready1.png",455,101),init:function(b,c,d){
this.parent(b,c,d);
this.addAnim("shine",0.15,[0]);
this.tweenIn()
},update:function(){
this.parent()
},tweenIn:function(){
this.tween({
pos:{
x:110
}
},0.7,{
onComplete:function(){

}.bind(this),easing:ig.Tween.Easing.Cubic.EaseOut,
delay:0
}).start()
}
})
});
ig.baked=!0;

ig.module("game.entities.ingame.ready2").requires("impact.entity").defines(function(){
EntityReady2=ig.Entity.extend({
size:{
x:455,y:202
},type:ig.Entity.TYPE.B,zIndex:200,gravityFactor:0,animSheet:new ig.AnimationSheet("media/graphics/game/props/ready2.png",455,101),init:function(b,c,d){
this.parent(b,c,d);
this.addAnim("shine",0.15,[0]);
this.tweenIn()
},update:function(){
this.parent()
},tweenIn:function(){
this.tween({
pos:{
x:110
}
},0.7,{
onComplete:function(){

}.bind(this),easing:ig.Tween.Easing.Cubic.EaseOut,
delay:0
}).start()
}
})
});
ig.baked=!0;

ig.module("game.entities.ingame.fight").requires("impact.entity").defines(function(){
EntityFight=ig.Entity.extend({
size:{
x:419,y:105
},type:ig.Entity.TYPE.B,zIndex:300,drawSize:{
x:90,y:90
},thisScale:!1,initialScale:{
x:1,y:1
},targetScale:{
x:1,y:1
},currentScale:{
x:1,y:1
},scaleIncrements:0.025,scaleAxis:{
xAxis:!1,yAxis:!1
},gravityFactor:0,animSheet:new ig.AnimationSheet("media/graphics/game/props/fight.png",419,105),init:function(b,c,d){
this.parent(b,c,d);
this.addAnim("shine",0.1,[0]);
ig.soundHandler.playSound(ig.soundHandler.SOUNDID.fight);

this.scaleTimer=new ig.Timer
},update:function(){
this.parent();
this.scaleSize()
},_checkScale:function(){
this.scaleAxis.yAxis&&this.scaleAxis.xAxis?this.setScale(this.currentScale.x,this.currentScale.y):this.scaleAxis.yAxis?this.setScale(1,this.currentScale.y):this.scaleAxis.xAxis?this.setScale(this.currentScale.x,1):this.setScale(this.currentScale.x,this.currentScale.y)
},onCompleteScaleX:function(){

},onCompleteScaleY:function(){

},checkIfNeedToScale:function(){
if(this.targetScale.x>this.initialScale.x)if(this.currentScale.x<
this.targetScale.x)this.currentScale.x+=this.scaleIncrements;
else this.onCompleteScaleX();
else if(this.currentScale.x>this.targetScale.x)this.currentScale.x-=this.scaleIncrements;
else this.onCompleteScaleX();
this._checkScale();
if(this.targetScale.y>this.initialScale.y)if(this.currentScale.y<this.targetScale.y)this.currentScale.y+=this.scaleIncrements;
else this.onCompleteScaleY();
else if(this.currentScale.y>this.targetScale.y)this.currentScale.y-=this.scaleIncrements;
else this.onCompleteScaleY();
this._checkScale()
},
scaleSize:function(){
this.scaleTimer&&0<this.scaleTimer.delta()&&(this.setScale(),this.scale.x+=0.02,this.scale.y+=0.02)
},draw:function(){
this.parent();
this.currentAnim.alpha-=0.02
}
})
});
ig.baked=!0;

ig.module("game.entities.commons.common-game-control").requires("impact.entity","game.entities.boards.dialog-box","game.entities.boards.board-gameover","game.entities.props.ReadyFightFont").defines(function(){
EntityCommonGameControl=ig.Entity.extend({
size:{
x:48,y:48
},zIndex:1E3,bgAlpha:1,alphaSpeed:0.02,tutorialAlpha:0.9,isEnded:!1,stage:0,init:function(b,c,d){
this.parent(b,c,d)
},update:function(){
this.parent();
ig.global.wm||(this.player=ig.game.getEntitiesByType(EntityPlayer)[0],this.enemies=ig.game.getEntitiesByType(EntityEnemies)[0]);

this.dialogSpawn();
(this.player.isDead||this.enemies.isDead)&&this.gameOver();
5>=ig.game.storage.getInt("ENEMIES")&&(this.isEnded=!1)
},dialogSpawn:function(){
this.parent();
switch(this.stage){
case 1:this.dialog1?1<=this.dialog1.scale.x&&ig.input.pressed("click")&&(this.stage+=1):this.dialog1=ig.game.spawnEntity(EntityDialogBox,50,300);
break;
case 2:this.dialog1&&!this.dialog2?(this.dialog1.kill(),this.dialog2=ig.game.spawnEntity(EntityDialogBox,300,300,{
TYPE:2
})):1<=this.dialog2.scale.x&&ig.input.pressed("click")&&
(this.stage+=1);
break;
case 3:this.dialog2&&(this.stage=6!=ig.game.storage.getInt("ENEMIES")?this.stage+2:this.stage+1,this.dialog2.kill());
break;
case 4:this.isEnded=!0;
this.dialog3?1<=this.dialog3.scale.x&&ig.input.pressed("click")&&(this.stage+=1,this.dialog3.kill()):this.dialog3=ig.game.spawnEntity(EntityDialogBox,50,50);
break;
case 5:0==ig.game.getEntitiesByType(EntityReadyFightFont).length&&ig.game.spawnEntity(EntityReadyFightFont,0,0);
break;
case 6:!1==this.player.gameStart&&(this.player.gameStart=
!0,this.player.spawnCountdown())
}
},gameOver:function(){
0==ig.game.getEntitiesByType(EntityBoardGameover).length&&(this.player.isDead&&!this.enemies.isDead&&(ig.game.winning=!1,this.gameover=ig.game.spawnEntity(EntityBoardGameover,150,-500)),!this.player.isDead&&this.enemies.isDead&&(ig.game.winning=!0,this.gameover=ig.game.spawnEntity(EntityBoardGameover,150,-500)),this.player.isDead&&this.enemies.isDead&&(ig.game.winning=!1,this.gameover=ig.game.spawnEntity(EntityBoardGameover,150,-500)))
},draw:function(){
this.parent();

if(0.02<this.bgAlpha){
this.bgAlpha-=this.alphaSpeed;
var b=ig.system.context.globalAlpha;
ig.system.context.globalAlpha=this.bgAlpha;
var c=ig.system.width,d=ig.system.height;
ig.system.context.fillStyle=this.bgColor;
ig.system.context.fillRect(0,0,c,d);
ig.system.context.globalAlpha=b
}else this.finishFade||(this.stage+=1,this.finishFade=!0);
12==ig.game.tutorialStage&&(ig.system.context.fillStyle="rgba(0, 0, 0, "+this.tutorialAlpha+")",ig.system.context.fillRect(0,150,ig.system.width,70));
!0==ig.game.tutorial&&
(12==ig.game.tutorialStage?(c="You are ready to go.",d="Let's catch all the bandits now, Sheriff !"):d=c="",ig.system.context.save(),ig.system.context.font="26px Rustle",ig.system.context.fillStyle="#ffffff",ig.system.context.textAlign="left",ig.system.context.measureText(c),ig.system.context.measureText("m"),b=10,ig.system.context.fillText(c,b,180),ig.system.context.fillText(d,b,210),ig.system.context.restore(),12==ig.game.tutorialStage&&ig.input.pressed("click")&&(ig.game.tutorial=!1,ig.game.tutorialStage=
1,ig.game.director.jumpTo(LevelOption)))
}
})
});
ig.baked=!0;

ig.module("game.levels.game").requires("impact.image","game.entities.commons.common-storage","game.entities.commons.common-background","game.entities.characters.player","game.entities.characters.enemies","game.entities.buttons.btn-sound","game.entities.boards.bottom-board","game.entities.characters.player-health","game.entities.characters.enemies-health","game.entities.commons.common-game-control").defines(function(){
LevelGame={
entities:[{
type:"EntityCommonStorage",x:260,y:4
},{
type:"EntityCommonBackground",
x:0,y:0
},{
type:"EntityPlayer",x:58,y:230
},{
type:"EntityEnemies",x:500,y:230
},{
type:"EntityBtnSound",x:580,y:2
},{
type:"EntityBottomBoard",x:0,y:364
},{
type:"EntityPlayerHealth",x:104,y:436
},{
type:"EntityEnemiesHealth",x:376,y:436
},{
type:"EntityCommonGameControl",x:348,y:4
}],layer:[{
name:"new_layer_0",width:20,height:15,linkWithCollision:!1,visible:1,tilesetName:"media/graphics/game/background/day.png",repeat:!1,preRender:!0,distance:"1",tilesize:32,foreground:!1,data:[[1,2,3,4,5,6,7,8,9,10,11,12,13,
14,15,16,17,18,19,20],[21,22,23,24,25,26,27,28,29,30,31,32,33,34,35,36,37,38,39,40],[41,42,43,44,45,46,47,48,49,50,51,52,53,54,55,56,57,58,59,60],[61,62,63,64,65,66,67,68,69,70,71,72,73,74,75,76,77,78,79,80],[81,82,83,84,85,86,87,88,89,90,91,92,93,94,95,96,97,98,99,100],[101,102,103,104,105,106,107,108,109,110,111,112,113,114,115,116,117,118,119,120],[121,122,123,124,125,126,127,128,129,130,131,132,133,134,135,136,137,138,139,140],[141,142,143,144,145,146,147,148,149,150,151,152,153,154,155,156,157,
158,159,160],[161,162,163,164,165,166,167,168,169,170,171,172,173,174,175,176,177,178,179,180],[181,182,183,184,185,186,187,188,189,190,191,192,193,194,195,196,197,198,199,200],[201,202,203,204,205,206,207,208,209,210,211,212,213,214,215,216,217,218,219,220],[221,222,223,224,225,226,227,228,229,230,231,232,233,234,235,236,237,238,239,240],[241,242,243,244,245,246,247,248,249,250,251,252,253,254,255,256,257,258,259,260],[261,262,263,264,265,266,267,268,269,270,271,272,273,274,275,276,277,278,279,280],
[281,282,283,284,285,286,287,288,289,290,291,292,293,294,295,296,297,298,299,300]]
}]
};
LevelGameResources=[new ig.Image("media/graphics/game/background/day.png")]
});
ig.baked=!0;

ig.module("game.entities.boards.board-money").requires("game.entities.commons.common-storage").defines(function(){
EntityBoardMoney=EntityCommonStorage.extend({
size:{
x:134,y:35
},type:ig.Entity.TYPE.B,zIndex:300,startingMoney:500,animSheet:new ig.AnimationSheet("media/graphics/game/boards/money.png",134,35),init:function(b,c,d){
this.parent(b,c,d);
this.addAnim("idle",1,[0]);
this.tweenIn();
!ig.global.wm&&!ig.game.storage.isSet(this.TOTALGOLD)&&ig.game.storage.set(this.TOTALGOLD,this.startingMoney)
},update:function(){
this.parent()
},
tweenIn:function(){
ig.global.wm||this.tween({
pos:{
x:0
}
},0.6,{
onComplete:function(){

}.bind(this),easing:ig.Tween.Easing.Sinusoidal.EaseOut,delay:0
}).start()
},draw:function(){
this.parent();
if(ig.game.storage.isSet(this.TOTALGOLD)){
ig.system.context.save();
ig.system.context.font="32px Rustle";
ig.system.context.fillStyle="#ffffff";
ig.system.context.textAlign="right";
var b=ig.game.storage.get(this.TOTALGOLD);
ig.system.context.measureText(b);
ig.system.context.measureText("m");
ig.system.context.fillText(b,
this.pos.x+120,this.pos.y+30);
ig.system.context.restore()
}
}
})
});
ig.baked=!0;

ig.module("game.entities.boards.boards-font").requires("impact.entity").defines(function(){
EntityBoardsFont=ig.Entity.extend({
size:{
x:157,y:37
},zIndex:300,type:ig.Entity.TYPE.B,TYPE:[],animSheet:new ig.AnimationSheet("media/graphics/game/boards/board-words.png",157,37),init:function(b,c,d){
this.parent(b,c,d);
switch(this.TYPE){
case 0:this.addAnim("gameOver",1,[0]);
break;
case 1:this.addAnim("wanted",1,[1]);
break;
case 2:this.addAnim("title",1,[2]);
break;
case 3:this.addAnim("shop",1,[3]);
break;
case 4:this.addAnim("emty",
1,[10])
}
},update:function(){
this.parent()
}
})
});
ig.baked=!0;

ig.module("game.entities.boards.board").requires("impact.entity","game.entities.boards.boards-font").defines(function(){
EntityBoard=ig.Entity.extend({
size:{
x:429,y:396
},zIndex:150,movingPointX:0,type:ig.Entity.TYPE.B,initPosX:0,tweenStart:!1,animSheet:new ig.AnimationSheet("media/graphics/game/boards/board.png",429,396),init:function(b,c,d){
this.parent(b,c,d);
this.addAnim("idle",1,[0]);
ig.global.wm||(0==ig.game.getEntitiesByType(EntityPointer).length&&(this.pointer=ig.game.spawnEntity(EntityPointer,
0,0)),this.font=ig.game.spawnEntity(EntityBoardsFont,this.pos.x,this.pos.y,{
TYPE:1
}));
this.initPosX=this.pos.x
},update:function(){
this.parent();
ig.global.wm||(this.mother=ig.game.getEntitiesByType(EntityCommonBoardControl)[0],this.showEnemies=ig.game.getEntitiesByType(EntityShowCharacters)[0],this.font&&(this.font.pos.x=this.pos.x+125,this.font.pos.y=this.pos.y+10));
ig.input.pressed("click")&&(this.pointer.update(),this.movingPointX=this.pointer.pos.x);
ig.input.state("click")&&!0!=ig.game.freeze&&
(ig.game.sortEntitiesDeferred(),!0==ig.game.tutorial?this.tweenStart||(1==ig.game.tutorialStage&&30<=this.movingPointX-this.pointer.pos.x&&500>=this.pos.x&&(this.mother&&(this.mother.titleBoard=!1),this.mother&&(this.mother.shopBoard=!1),this.mother&&(this.mother.wantedBoard=!1),ig.game.tutorialStage+=1,this.tweenLeft(),this.mother.currentAnim=this.mother.anims.empty),3==ig.game.tutorialStage&&-30>=this.movingPointX-this.pointer.pos.x&&0>=this.pos.x&&(this.mother&&(this.mother.titleBoard=!1),this.mother&&
(this.mother.shopBoard=!1),this.mother&&(this.mother.wantedBoard=!1),ig.game.tutorialStage+=1,!1==this.mother.enterGame&&this.tweenBack(),this.mother.currentAnim=this.mother.anims.empty)):this.tweenStart||(30<=this.movingPointX-this.pointer.pos.x&&500>=this.pos.x&&0<=this.pos.x&&(this.mother&&(this.mother.titleBoard=!1),this.mother&&(this.mother.shopBoard=!1),this.mother&&(this.mother.wantedBoard=!1),this.tweenLeft(),this.mother.currentAnim=this.mother.anims.empty),30<=this.movingPointX-this.pointer.pos.x&&
600<=this.pos.x&&(this.mother&&(this.mother.titleBoard=!1),this.mother&&(this.mother.shopBoard=!1),this.mother&&(this.mother.wantedBoard=!1),!1==this.mother.enterGame&&this.tweenBack(),!1==this.mother.enterGame&&this.showEnemies.tweenOut(),this.mother.currentAnim=this.mother.anims.empty),-30>=this.movingPointX-this.pointer.pos.x&&0>=this.pos.x&&(this.mother&&(this.mother.titleBoard=!1),this.mother&&(this.mother.shopBoard=!1),this.mother&&(this.mother.wantedBoard=!1),!1==this.mother.enterGame&&this.tweenBack(),
this.mother.currentAnim=this.mother.anims.empty)))
},tweenBack:function(){
ig.soundHandler.playSound(ig.soundHandler.SOUNDID.tomb);
this.tweenStart=!0;
this.tween({
pos:{
x:this.initPosX
}
},0.5,{
onComplete:function(){
!0==ig.game.tutorial&&(ig.game.tutorialStage+=1);
this.mother&&(this.mother.titleBoard=!1);
this.mother&&(this.mother.shopBoard=!1);
this.mother&&(this.mother.wantedBoard=!0);
this.tweenStart=!1
}.bind(this),easing:ig.Tween.Easing.Quadratic.EaseIn,delay:0
}).start()
},tweenLeft:function(){
ig.soundHandler.playSound(ig.soundHandler.SOUNDID.tomb);

this.tweenStart=!0;
this.tween({
pos:{
x:-400
}
},0.5,{
onComplete:function(){
!0==ig.game.tutorial&&(ig.game.tutorialStage+=1);
this.mother&&(this.mother.wantedBoard=!1);
this.mother&&(this.mother.shopBoard=!0);
this.tweenStart=!1
}.bind(this),easing:ig.Tween.Easing.Quadratic.EaseIn,delay:0
}).start()
},tweenRight:function(){
ig.soundHandler.playSound(ig.soundHandler.SOUNDID.tomb);
this.tweenStart=!0;
this.tween({
pos:{
x:600
}
},0.5,{
onComplete:function(){
!0==ig.game.tutorial&&(ig.game.tutorialStage+=1);
this.mother&&
(this.mother.wantedBoard=!1);
this.mother&&(this.mother.titleBoard=!0);
this.tweenStart=!1
}.bind(this),easing:ig.Tween.Easing.Quadratic.EaseIn,delay:0
}).start()
}
})
});
ig.baked=!0;

ig.module("game.entities.buttons.btn-gun").requires("impact.entity").defines(function(){
EntityBtnGun=ig.Entity.extend({
size:{
x:129,y:38
},type:ig.Entity.TYPE.B,zIndex:300,isChosen:!0,stage:1,price1:999,price2:1999,price3:2999,animSheet:new ig.AnimationSheet("media/graphics/game/buttons/button-long.png",129,38),star:new ig.Image("media/graphics/game/props/star.png"),init:function(b,c,d){
this.parent(b,c,d);
this.addAnim("up",1,[0]);
this.addAnim("down",1,[1]);
ig.global.wm||(this.gunIcon=ig.game.spawnEntity(EntityIconGuns,
0,0))
},update:function(){
this.parent();
this.btnArmor=ig.game.getEntitiesByType(EntityBtnArmor)[0];
!0==this.isChosen?(this.currentAnim=this.anims.down,!ig.global.wm&&0==ig.game.getEntitiesByType(EntityGuns).length&&(this.gun=ig.game.spawnEntity(EntityGuns,0,0))):(this.currentAnim=this.anims.up,this.gun&&this.gun.kill());
this.gunIcon&&(this.gunIcon.setScale(0.6,0.6),this.gunIcon.pos.x=this.pos.x-20,this.gunIcon.pos.y=this.pos.y-10);
this.gun&&(this.gun.pos.x=this.pos.x+20,this.gun.pos.y=this.pos.y+105);

1>=this.stage&&(this.stage=1);
3<=this.stage&&(this.stage=3)
},clicked:function(){
!1==ig.game.tutorial&&this.currentAnim==this.anims.up&&(this.isChosen=!0,this.currentAnim=this.anims.down,this.btnArmor.isChosen=!1);
ig.soundHandler.playSound(ig.soundHandler.SOUNDID.click)
},draw:function(){
this.parent();
ig.system.context.save();
ig.system.context.font="26px Rustle";
ig.system.context.fillStyle="#ffffff";
ig.system.context.textAlign="left";
var b="GUN";
ig.system.context.measureText(b);
ig.system.context.measureText("m");

var c=this.pos.x+70,d=this.pos.y+27;
ig.system.context.fillText(b,c,d);
ig.system.context.restore();
this.isChosen&&(1==this.stage&&(1!=ig.game.storage.getInt("GUN1")&&(ig.system.context.save(),ig.system.context.font="32px Rustle",ig.system.context.fillStyle="#E8B700",ig.system.context.textAlign="left",b="$"+this.price1,ig.system.context.measureText(b),ig.system.context.measureText("m"),c=this.pos.x+20,d=this.pos.y+220,ig.system.context.fillText(b,c,d),ig.system.context.restore()),this.star.draw(this.pos.x+
200,this.pos.y+120),this.star.draw(this.pos.x+230,this.pos.y+120)),2==this.stage&&(1!=ig.game.storage.getInt("GUN2")&&(ig.system.context.save(),ig.system.context.font="32px Rustle",ig.system.context.fillStyle="#E8B700",ig.system.context.textAlign="left",b="$"+this.price2,ig.system.context.measureText(b),ig.system.context.measureText("m"),c=this.pos.x+20,d=this.pos.y+220,ig.system.context.fillText(b,c,d),ig.system.context.restore()),this.star.draw(this.pos.x+200,this.pos.y+120),this.star.draw(this.pos.x+
230,this.pos.y+120),this.star.draw(this.pos.x+260,this.pos.y+120),this.star.draw(this.pos.x+290,this.pos.y+120)),3==this.stage&&(1!=ig.game.storage.getInt("GUN3")&&(ig.system.context.save(),ig.system.context.font="32px Rustle",ig.system.context.fillStyle="#E8B700",ig.system.context.textAlign="left",b="$"+this.price3,ig.system.context.measureText(b),ig.system.context.measureText("m"),c=this.pos.x+20,d=this.pos.y+220,ig.system.context.fillText(b,c,d),ig.system.context.restore()),this.star.draw(this.pos.x+
200,this.pos.y+120),this.star.draw(this.pos.x+230,this.pos.y+120),this.star.draw(this.pos.x+260,this.pos.y+120),this.star.draw(this.pos.x+290,this.pos.y+120),this.star.draw(this.pos.x+200,this.pos.y+150),this.star.draw(this.pos.x+230,this.pos.y+150)),ig.system.context.save(),ig.system.context.font="32px Rustle",ig.system.context.fillStyle="#ffffff",ig.system.context.textAlign="center",b="REVOLVER",ig.system.context.measureText(b),ig.system.context.measureText("m"),c=this.pos.x+63,d=this.pos.y+90,
ig.system.context.fillText(b,c,d),ig.system.context.restore(),ig.system.context.save(),ig.system.context.font="32px Rustle",ig.system.context.fillStyle="#ffffff",ig.system.context.textAlign="left",b="ACCURACY",ig.system.context.measureText(b),ig.system.context.measureText("m"),c=this.pos.x+200,d=this.pos.y+100,ig.system.context.fillText(b,c,d),ig.system.context.restore())
}
})
});
ig.baked=!0;

ig.module("game.entities.buttons.guns").requires("impact.entity").defines(function(){
EntityGuns=ig.Entity.extend({
size:{
x:90,y:88
},type:ig.Entity.TYPE.B,zIndex:350,animSheet:new ig.AnimationSheet("media/graphics/game/boards/armors.png",90,88),init:function(b,c,d){
this.parent(b,c,d);
this.addAnim("copper",1,[0]);
this.addAnim("silver",1,[1]);
this.addAnim("gold",1,[2])
},update:function(){
this.parent();
if(this.mother=ig.game.getEntitiesByType(EntityBtnGun)[0]){
var b=this.mother;
1==b.stage&&(this.currentAnim=
this.anims.copper);
2==b.stage&&(this.currentAnim=this.anims.silver);
3==b.stage&&(this.currentAnim=this.anims.gold)
}
}
})
});
ig.baked=!0;

ig.module("game.entities.buttons.icon-guns").requires("game.entities.commons.common-storage").defines(function(){
EntityIconGuns=EntityCommonStorage.extend({
size:{
x:90,y:88
},type:ig.Entity.TYPE.B,zIndex:350,animSheet:new ig.AnimationSheet("media/graphics/game/boards/armors.png",90,88),init:function(b,c,d){
this.parent(b,c,d);
this.addAnim("wood",1,[3]);
this.addAnim("copper",1,[0]);
this.addAnim("silver",1,[1]);
this.addAnim("gold",1,[2])
},update:function(){
this.parent();
this.supports_local_storage&&(1==
ig.game.storage.getInt(this.GUNTYPE)&&(this.currentAnim=this.anims.copper),2==ig.game.storage.getInt(this.GUNTYPE)&&(this.currentAnim=this.anims.silver),3==ig.game.storage.getInt(this.GUNTYPE)&&(this.currentAnim=this.anims.gold))
}
})
});
ig.baked=!0;

ig.module("game.entities.buttons.btn-armor").requires("impact.entity").defines(function(){
EntityBtnArmor=ig.Entity.extend({
size:{
x:129,y:38
},type:ig.Entity.TYPE.B,zIndex:300,isChosen:!1,stage:1,price1:500,price2:1E3,price3:1500,animSheet:new ig.AnimationSheet("media/graphics/game/buttons/button-long.png",129,38),star:new ig.Image("media/graphics/game/props/star.png"),init:function(b,c,d){
this.parent(b,c,d);
this.addAnim("up",1,[0]);
this.addAnim("down",1,[1]);
ig.global.wm||(this.armorIcon=ig.game.spawnEntity(EntityIconArmors,
0,0))
},update:function(){
this.parent();
this.btnGun=ig.game.getEntitiesByType(EntityBtnGun)[0];
!0==this.isChosen?(this.currentAnim=this.anims.down,!ig.global.wm&&0==ig.game.getEntitiesByType(EntityArmors).length&&(this.armor=ig.game.spawnEntity(EntityArmors,0,0))):(this.currentAnim=this.anims.up,this.armor&&this.armor.kill());
this.armorIcon&&(this.armorIcon.setScale(0.6,0.6),this.armorIcon.pos.x=this.pos.x-30,this.armorIcon.pos.y=this.pos.y);
this.armor&&(this.armor.pos.x=this.pos.x-160,this.armor.pos.y=
this.pos.y+120);
1>=this.stage&&(this.stage=1);
3<=this.stage&&(this.stage=3)
},clicked:function(){
!1==ig.game.tutorial&&this.currentAnim==this.anims.up&&(this.isChosen=!0,this.currentAnim=this.anims.down,this.btnGun.isChosen=!1);
ig.soundHandler.playSound(ig.soundHandler.SOUNDID.click)
},draw:function(){
this.parent();
ig.system.context.save();
ig.system.context.font="26px Rustle";
ig.system.context.fillStyle="#ffffff";
ig.system.context.textAlign="left";
var b="ARMOR";
ig.system.context.measureText(b);
ig.system.context.measureText("m");

var c=this.pos.x+40,d=this.pos.y+27;
ig.system.context.fillText(b,c,d);
ig.system.context.restore();
this.isChosen&&(1==this.stage&&(1!=ig.game.storage.getInt("ARMOR1")&&(ig.system.context.save(),ig.system.context.font="32px Rustle",ig.system.context.fillStyle="#E8B700",ig.system.context.textAlign="left",b="$"+this.price1,ig.system.context.measureText(b),ig.system.context.measureText("m"),c=this.pos.x-160,d=this.pos.y+220,ig.system.context.fillText(b,c,d),ig.system.context.restore()),this.star.draw(this.pos.x+
20,this.pos.y+120),this.star.draw(this.pos.x+50,this.pos.y+120)),2==this.stage&&(1!=ig.game.storage.getInt("ARMOR2")&&(ig.system.context.save(),ig.system.context.font="32px Rustle",ig.system.context.fillStyle="#E8B700",ig.system.context.textAlign="left",b="$"+this.price2,ig.system.context.measureText(b),ig.system.context.measureText("m"),c=this.pos.x-160,d=this.pos.y+220,ig.system.context.fillText(b,c,d),ig.system.context.restore()),this.star.draw(this.pos.x+20,this.pos.y+120),this.star.draw(this.pos.x+
50,this.pos.y+120),this.star.draw(this.pos.x+80,this.pos.y+120),this.star.draw(this.pos.x+110,this.pos.y+120)),3==this.stage&&(1!=ig.game.storage.getInt("ARMOR3")&&(ig.system.context.save(),ig.system.context.font="32px Rustle",ig.system.context.fillStyle="#E8B700",ig.system.context.textAlign="left",b="$"+this.price3,ig.system.context.measureText(b),ig.system.context.measureText("m"),c=this.pos.x-160,d=this.pos.y+220,ig.system.context.fillText(b,c,d),ig.system.context.restore()),this.star.draw(this.pos.x+
20,this.pos.y+120),this.star.draw(this.pos.x+50,this.pos.y+120),this.star.draw(this.pos.x+80,this.pos.y+120),this.star.draw(this.pos.x+110,this.pos.y+120),this.star.draw(this.pos.x+20,this.pos.y+150),this.star.draw(this.pos.x+50,this.pos.y+150)),ig.system.context.save(),ig.system.context.font="32px Rustle",ig.system.context.fillStyle="#ffffff",ig.system.context.textAlign="left",b="ARMOR PLATE",ig.system.context.measureText(b),ig.system.context.measureText("m"),c=this.pos.x-196,d=this.pos.y+90,ig.system.context.fillText(b,
c,d),ig.system.context.restore(),ig.system.context.save(),ig.system.context.font="32px Rustle",ig.system.context.fillStyle="#ffffff",ig.system.context.textAlign="left",b="PROTECTION",ig.system.context.measureText(b),ig.system.context.measureText("m"),c=this.pos.x+10,d=this.pos.y+100,ig.system.context.fillText(b,c,d),ig.system.context.restore())
}
})
});
ig.baked=!0;

ig.module("game.entities.buttons.armors").requires("impact.entity").defines(function(){
EntityArmors=ig.Entity.extend({
size:{
x:90,y:88
},type:ig.Entity.TYPE.B,zIndex:350,animSheet:new ig.AnimationSheet("media/graphics/game/boards/armors.png",90,88),init:function(b,c,d){
this.parent(b,c,d);
this.addAnim("copper",1,[4]);
this.addAnim("silver",1,[5]);
this.addAnim("gold",1,[6])
},update:function(){
this.parent();
if(this.mother=ig.game.getEntitiesByType(EntityBtnArmor)[0]){
var b=this.mother;
1==b.stage&&(this.currentAnim=
this.anims.copper);
2==b.stage&&(this.currentAnim=this.anims.silver);
3==b.stage&&(this.currentAnim=this.anims.gold)
}
}
})
});
ig.baked=!0;

ig.module("game.entities.buttons.icon-armors").requires("game.entities.commons.common-storage").defines(function(){
EntityIconArmors=EntityCommonStorage.extend({
size:{
x:90,y:88
},type:ig.Entity.TYPE.B,zIndex:350,animSheet:new ig.AnimationSheet("media/graphics/game/boards/armors.png",90,88),init:function(b,c,d){
this.parent(b,c,d);
this.addAnim("wood",1,[7]);
this.addAnim("copper",1,[4]);
this.addAnim("silver",1,[5]);
this.addAnim("gold",1,[6])
},update:function(){
this.parent();
this.supports_local_storage&&
(1==ig.game.storage.getInt(this.ARMORTYPE)&&(this.currentAnim=this.anims.copper),2==ig.game.storage.getInt(this.ARMORTYPE)&&(this.currentAnim=this.anims.silver),3==ig.game.storage.getInt(this.ARMORTYPE)&&(this.currentAnim=this.anims.gold))
}
})
});
ig.baked=!0;

ig.module("game.entities.buttons.btn-left").requires("impact.entity").defines(function(){
EntityBtnLeft=ig.Entity.extend({
size:{
x:75,y:75
},type:ig.Entity.TYPE.B,zIndex:350,animSheet:new ig.AnimationSheet("media/graphics/game/buttons/buttons.png",75,75),init:function(b,c,d){
this.parent(b,c,d);
this.addAnim("up",1,[22]);
this.addAnim("down",0.1,[16])
},update:function(){
this.parent();
this.gun=ig.game.getEntitiesByType(EntityBtnGun)[0];
this.armor=ig.game.getEntitiesByType(EntityBtnArmor)[0];
this.currentAnim==
this.anims.down&&this.currentAnim.loopCount&&(this.currentAnim=this.anims.up);
!0==this.gun.isChosen?1>=this.gun.stage&&(this.currentAnim=this.anims.down):1>=this.armor.stage&&(this.currentAnim=this.anims.down)
},clicked:function(){
this.currentAnim==this.anims.up&&ig.soundHandler.playSound(ig.soundHandler.SOUNDID.click);
!1==ig.game.tutorial&&(!0==this.gun.isChosen?1!=this.gun.stage&&(this.gun.stage-=1):1!=this.armor.stage&&(this.armor.stage-=1),this.currentAnim=this.anims.down.rewind())
}
})
});

ig.baked=!0;

ig.module("game.entities.buttons.btn-right").requires("impact.entity").defines(function(){
EntityBtnRight=ig.Entity.extend({
size:{
x:75,y:75
},type:ig.Entity.TYPE.B,zIndex:350,animSheet:new ig.AnimationSheet("media/graphics/game/buttons/buttons.png",75,75),init:function(b,c,d){
this.parent(b,c,d);
this.addAnim("up",1,[23]);
this.addAnim("down",0.1,[17])
},update:function(){
this.parent();
this.gun=ig.game.getEntitiesByType(EntityBtnGun)[0];
this.armor=ig.game.getEntitiesByType(EntityBtnArmor)[0];
this.currentAnim==
this.anims.down&&this.currentAnim.loopCount&&(this.currentAnim=this.anims.up);
!0==this.gun.isChosen?3<=this.gun.stage&&(this.currentAnim=this.anims.down):3<=this.armor.stage&&(this.currentAnim=this.anims.down)
},clicked:function(){
this.currentAnim==this.anims.up&&ig.soundHandler.playSound(ig.soundHandler.SOUNDID.click);
!1==ig.game.tutorial&&(!0==this.gun.isChosen?3!=this.gun.stage&&(this.gun.stage+=1):3!=this.armor.stage&&(this.armor.stage+=1),this.currentAnim=this.anims.down.rewind())
}
})
});

ig.baked=!0;

ig.module("game.entities.buttons.btn-buy").requires("game.entities.commons.common-storage").defines(function(){
EntityBtnBuy=EntityCommonStorage.extend({
size:{
x:63,y:58
},type:ig.Entity.TYPE.B,zIndex:400,animSheet:new ig.AnimationSheet("media/graphics/game/buttons/button-buy.png",63,58),init:function(b,c,d){
this.parent(b,c,d);
this.addAnim("buy",1,[0]);
this.addAnim("use",1,[1]);
this.addAnim("used",1,[2]);
this.pointer=ig.game.getEntitiesByType(EntityPointer)[0]
},update:function(){
this.parent();
this.mouseOver();

1<=ig.game.getEntitiesByType(EntityBtnArmor).length&&(this.armor=ig.game.getEntitiesByType(EntityBtnArmor)[0],!0==this.armor.isChosen&&(1==this.armor.stage&&(this.currentAnim=1==ig.game.storage.get(this.ARMORTYPE)?this.anims.used:1==ig.game.storage.getInt(this.ARMOR1)?this.anims.use:this.anims.buy),2==this.armor.stage&&(this.currentAnim=2==ig.game.storage.get(this.ARMORTYPE)?this.anims.used:1==ig.game.storage.getInt(this.ARMOR2)?this.anims.use:this.anims.buy),3==this.armor.stage&&(this.currentAnim=
3==ig.game.storage.get(this.ARMORTYPE)?this.anims.used:1==ig.game.storage.getInt(this.ARMOR3)?this.anims.use:this.anims.buy)));
1<=ig.game.getEntitiesByType(EntityBtnGun).length&&(this.gun=ig.game.getEntitiesByType(EntityBtnGun)[0],!0==this.gun.isChosen&&(1==this.gun.stage&&(this.currentAnim=1==ig.game.storage.get(this.GUNTYPE)?this.anims.used:1<=ig.game.storage.getInt(this.GUN1)?this.anims.use:this.anims.buy),2==this.gun.stage&&(this.currentAnim=2==ig.game.storage.get(this.GUNTYPE)?this.anims.used:
1==ig.game.storage.getInt(this.GUN2)?this.anims.use:this.anims.buy),3==this.gun.stage&&(this.currentAnim=3==ig.game.storage.get(this.GUNTYPE)?this.anims.used:1==ig.game.storage.getInt(this.GUN3)?this.anims.use:this.anims.buy)))
},clicked:function(){
!0!=ig.game.tutorial&&(this.setScale(1,1),this.supports_local_storage&&(this.currentAnim==this.anims.buy&&(!0==this.gun.isChosen&&(1==this.gun.stage&&ig.game.storage.getInt(this.TOTALGOLD)>=this.gun.price1?(ig.game.storage.set(this.GUN1,1),ig.game.storage.set(this.GUNTYPE,
1),this.remain=ig.game.storage.getInt(this.TOTALGOLD)-this.gun.price1,ig.game.storage.set(this.TOTALGOLD,this.remain),ig.soundHandler.playSound(ig.soundHandler.SOUNDID.cash_register)):2==this.gun.stage&&ig.game.storage.getInt(this.TOTALGOLD)>=this.gun.price2?(ig.game.storage.set(this.GUN2,1),ig.game.storage.set(this.GUNTYPE,2),this.remain=ig.game.storage.getInt(this.TOTALGOLD)-this.gun.price2,ig.game.storage.set(this.TOTALGOLD,this.remain),ig.soundHandler.playSound(ig.soundHandler.SOUNDID.cash_register)):
3==this.gun.stage&&ig.game.storage.getInt(this.TOTALGOLD)>=this.gun.price3&&(ig.game.storage.set(this.GUN3,1),ig.game.storage.set(this.GUNTYPE,3),this.remain=ig.game.storage.getInt(this.TOTALGOLD)-this.gun.price3,ig.game.storage.set(this.TOTALGOLD,this.remain),ig.soundHandler.playSound(ig.soundHandler.SOUNDID.cash_register))),!0==this.armor.isChosen&&(1==this.armor.stage&&ig.game.storage.getInt(this.TOTALGOLD)>=this.armor.price1?(ig.game.storage.set(this.ARMOR1,1),ig.game.storage.set(this.ARMORTYPE,
1),this.remain=ig.game.storage.getInt(this.TOTALGOLD)-this.armor.price1,ig.game.storage.set(this.TOTALGOLD,this.remain),ig.soundHandler.playSound(ig.soundHandler.SOUNDID.cash_register)):2==this.armor.stage&&ig.game.storage.getInt(this.TOTALGOLD)>=this.armor.price2?(ig.game.storage.set(this.ARMOR2,1),ig.game.storage.set(this.ARMORTYPE,2),this.remain=ig.game.storage.getInt(this.TOTALGOLD)-this.armor.price2,ig.game.storage.set(this.TOTALGOLD,this.remain),ig.soundHandler.playSound(ig.soundHandler.SOUNDID.cash_register)):
3==this.armor.stage&&ig.game.storage.getInt(this.TOTALGOLD)>=this.armor.price3&&(ig.game.storage.set(this.ARMOR3,1),ig.game.storage.set(this.ARMORTYPE,3),this.remain=ig.game.storage.getInt(this.TOTALGOLD)-this.armor.price3,ig.game.storage.set(this.TOTALGOLD,this.remain),ig.soundHandler.playSound(ig.soundHandler.SOUNDID.cash_register)))),this.currentAnim==this.anims.use&&(ig.soundHandler.playSound(ig.soundHandler.SOUNDID.equip),!0==this.gun.isChosen&&(1==this.gun.stage?ig.game.storage.set(this.GUNTYPE,
1):2==this.gun.stage?ig.game.storage.set(this.GUNTYPE,2):3==this.gun.stage&&ig.game.storage.set(this.GUNTYPE,3)),!0==this.armor.isChosen&&(1==this.armor.stage?ig.game.storage.set(this.ARMORTYPE,1):2==this.armor.stage?ig.game.storage.set(this.ARMORTYPE,2):3==this.armor.stage&&ig.game.storage.set(this.ARMORTYPE,3)))))
},mouseOver:function(){
!1==ig.game.tutorial&&this.pointer&&(this.pointer.pos.x>=this.pos.x&&this.pointer.pos.x<=this.pos.x+this.size.x&&this.pointer.pos.y>=this.pos.y&&this.pointer.pos.y<=
this.pos.y+this.size.y?this.setScale(1.1,1.1):this.setScale(1,1))
}
})
});
ig.baked=!0;

ig.module("game.entities.boards.selection-shop").requires("impact.entity","game.entities.buttons.btn-left","game.entities.buttons.btn-right","game.entities.buttons.btn-buy").defines(function(){
EntitySelectionShop=ig.Entity.extend({
size:{
x:394,y:201
},type:ig.Entity.TYPE.B,zIndex:250,animSheet:new ig.AnimationSheet("media/graphics/game/boards/selection.png",394,201),init:function(b,c,d){
this.parent(b,c,d);
this.addAnim("idle",1,[0]);
ig.global.wm||(this.btnLeft=ig.game.spawnEntity(EntityBtnLeft,0,0),
this.btnRight=ig.game.spawnEntity(EntityBtnRight,0,0),this.btnBuy=ig.game.spawnEntity(EntityBtnBuy,0,0))
},update:function(){
this.parent();
this.btnLeft&&(this.btnLeft.pos.x=this.pos.x-10,this.btnLeft.pos.y=this.pos.y+60);
this.btnRight&&(this.btnRight.pos.x=this.pos.x+170,this.btnRight.pos.y=this.pos.y+60);
this.btnBuy&&(this.btnBuy.pos.x=this.pos.x+130,this.btnBuy.pos.y=this.pos.y+110)
}
})
});
ig.baked=!0;

ig.module("game.entities.boards.board-shop").requires("impact.entity","game.entities.buttons.btn-gun","game.entities.buttons.btn-armor","game.entities.boards.selection-shop","game.entities.boards.boards-font").defines(function(){
EntityBoardShop=ig.Entity.extend({
size:{
x:429,y:396
},type:ig.Entity.TYPE.B,zIndex:200,animSheet:new ig.AnimationSheet("media/graphics/game/boards/board.png",429,396),init:function(b,c,d){
this.parent(b,c,d);
this.addAnim("idle",1,[0]);
ig.global.wm||(0==ig.game.getEntitiesByType(EntityPointer).length&&
(this.pointer=ig.game.spawnEntity(EntityPointer,0,0)),this.btnGun=ig.game.spawnEntity(EntityBtnGun,0,0),this.btnArmor=ig.game.spawnEntity(EntityBtnArmor,0,0),this.selection=ig.game.spawnEntity(EntitySelectionShop,0,0),this.font=ig.game.spawnEntity(EntityBoardsFont,this.pos.x,this.pos.y,{
TYPE:3
}))
},update:function(){
this.parent();
this.selection&&(this.selection.pos.x=this.pos.x+18,this.selection.pos.y=this.pos.y+140);
this.btnGun&&(this.btnGun.pos.x=this.pos.x+70,this.btnGun.pos.y=this.pos.y+90);
this.btnArmor&&
(this.btnArmor.pos.x=this.pos.x+250,this.btnArmor.pos.y=this.pos.y+90);
this.font&&(this.font.pos.x=this.pos.x+125,this.font.pos.y=this.pos.y+10)
}
})
});
ig.baked=!0;

ig.module("game.entities.buttons.btn-ok").requires("game.entities.commons.common-buttons").defines(function(){
EntityBtnOk=EntityCommonButtons.extend({
size:{
x:130,y:130
},type:ig.Entity.TYPE.B,zIndex:280,offset:{
x:10,y:10
},isClick:!1,bgAlpha:0,alphaSpeed:0.04,animSheet:new ig.AnimationSheet("media/graphics/game/buttons/buttons.png",150,150),init:function(b,c,d){
this.parent(b,c,d);
this.addAnim("play",1,[4])
},update:function(){
this.parent();
ig.global.wm||(this.commonBoard=ig.game.getEntitiesByType(EntityCommonBoardControl)[0],
this.boardGameOver=ig.game.getEntitiesByType(EntityBoardGameover)[0])
},overlap:function(){
this.parent()
},clicked:function(){
this.parent();
ig.soundHandler.playSound(ig.soundHandler.SOUNDID.gun)
},redirect:function(){
this.parent();
this.commonBoard.enterGame=!0
},draw:function(){
this.parent();
if(!0==this.isClick){
this.bgAlpha+=this.alphaSpeed;
var b=ig.system.context.globalAlpha;
ig.system.context.globalAlpha=this.bgAlpha;
var c=ig.system.width,d=ig.system.height;
ig.system.context.fillStyle=this.bgColor;

ig.system.context.fillRect(0,0,c,d);
ig.system.context.globalAlpha=b
}
}
})
});
ig.baked=!0;

ig.module("game.entities.boards.board-title").requires("impact.entity","game.entities.buttons.btn-ok","game.entities.boards.boards-font").defines(function(){
EntityBoardTitle=ig.Entity.extend({
size:{
x:324,y:370
},type:ig.Entity.TYPE.B,zIndex:150,animSheet:new ig.AnimationSheet("media/graphics/game/boards/board-title.png",324,370),init:function(b,c,d){
this.parent(b,c,d);
this.addAnim("idle",1,[0]);
ig.music.play();
ig.global.wm||(0==ig.game.getEntitiesByType(EntityPointer).length&&(this.pointer=ig.game.spawnEntity(EntityPointer,
0,0)),this.CommonBoard=ig.game.getEntitiesByType(EntityCommonBoardControl)[0],this.btnOK=ig.game.spawnEntity(EntityBtnOk,0,330),this.font=ig.game.spawnEntity(EntityBoardsFont,this.pos.x,this.pos.y,{
TYPE:2
}))
},update:function(){
this.parent();
if(!ig.global.wm){
this.btnOK&&(this.btnOK.pos.x=this.pos.x+100);
var b=ig.game.getEntitiesByType(EntityCommonBoardControl)[0]
}switch(b.enemyChoose){
case 1:console.log("1");
break;
case 2:console.log("2");
break;
case 3:console.log("3");
break;
case 4:console.log("4");

break;
case 5:console.log("5");
break;
case 6:console.log("6")
}this.font&&(this.font.pos.x=this.pos.x+80,this.font.pos.y=this.pos.y+15)
},draw:function(){
this.parent();
ig.system.context.save();
ig.system.context.font="36px Rustle";
ig.system.context.fillStyle="#ffffff";
ig.system.context.textAlign="left";
var b="LIFE";
ig.system.context.measureText(b);
ig.system.context.measureText("m");
var c=this.pos.x+60,d=this.pos.y+120;
ig.system.context.fillText(b,c,d);
b="AIM";
ig.system.context.measureText(b);
ig.system.context.measureText("m");

c=this.pos.x+60;
d=this.pos.y+170;
ig.system.context.fillText(b,c,d);
ig.system.context.beginPath();
ig.system.context.moveTo(this.pos.x+280,this.pos.y+190);
ig.system.context.lineTo(this.pos.x+50,this.pos.y+190);
ig.system.context.strokeStyle="#E8B700";
ig.system.context.lineWidth=10;
ig.system.context.stroke();
ig.system.context.restore();
ig.system.context.save();
ig.system.context.font="42px Rustle";
ig.system.context.fillStyle="#ffffff";
ig.system.context.textAlign="left";
b="SCORE";
ig.system.context.measureText(b);

ig.system.context.measureText("m");
c=this.pos.x+60;
d=this.pos.y+240;
ig.system.context.fillText(b,c,d);
ig.system.context.restore();
ig.system.context.save();
ig.system.context.font="42px Rustle";
ig.system.context.fillStyle="#E8B700";
ig.system.context.textAlign="left";
b="LOOT";
ig.system.context.measureText(b);
ig.system.context.measureText("m");
c=this.pos.x+60;
d=this.pos.y+290;
ig.system.context.fillText(b,c,d);
ig.system.context.restore();
if(ig.game.storage){
1==ig.game.storage.getInt("ENEMIES")&&(ig.game.rewards=
200,ig.game.enemiesLife=60,ig.game.enemiesAim=30,ig.game.enemiesScore=399);
2==ig.game.storage.getInt("ENEMIES")&&(ig.game.rewards=300,ig.game.enemiesLife=70,ig.game.enemiesAim=40,ig.game.enemiesScore=499);
3==ig.game.storage.getInt("ENEMIES")&&(ig.game.rewards=350,ig.game.enemiesLife=80,ig.game.enemiesAim=50,ig.game.enemiesScore=599);
4==ig.game.storage.getInt("ENEMIES")&&(ig.game.rewards=400,ig.game.enemiesLife=90,ig.game.enemiesAim=60,ig.game.enemiesScore=799);
5==ig.game.storage.getInt("ENEMIES")&&
(ig.game.rewards=500,ig.game.enemiesLife=100,ig.game.enemiesAim=70,ig.game.enemiesScore=899);
6==ig.game.storage.getInt("ENEMIES")&&(ig.game.rewards=800,ig.game.enemiesLife=120,ig.game.enemiesAim=80,ig.game.enemiesScore=999);
var c=ig.game.enemiesLife,d=ig.game.enemiesAim,f=ig.game.enemiesScore,g=ig.game.rewards;
ig.system.context.save();
ig.system.context.font="36px Rustle";
ig.system.context.fillStyle="#ffffff";
ig.system.context.textAlign="right";
ig.system.context.measureText(b);
ig.system.context.measureText("m");

ig.system.context.fillText(c,this.pos.x+275,this.pos.y+120);
ig.system.context.fillText(d,this.pos.x+275,this.pos.y+170);
ig.system.context.restore();
ig.system.context.save();
ig.system.context.font="42px Rustle";
ig.system.context.fillStyle="#ffffff";
ig.system.context.textAlign="right";
ig.system.context.measureText(b);
ig.system.context.measureText("m");
c=this.pos.x+275;
d=this.pos.y+240;
ig.system.context.fillText(f,c,d);
ig.system.context.restore();
ig.system.context.save();
ig.system.context.font="42px Rustle";

ig.system.context.fillStyle="#E8B700";
ig.system.context.textAlign="right";
ig.system.context.measureText(b);
ig.system.context.measureText("m");
c=this.pos.x+275;
d=this.pos.y+290;
ig.system.context.fillText(g,c,d);
ig.system.context.restore()
}
}
})
});
ig.baked=!0;

ig.module("game.entities.boards.show-characters").requires("impact.entity","game.entities.characters.player","game.entities.characters.enemies").defines(function(){
EntityShowCharacters=ig.Entity.extend({
size:{
x:48,y:48
},init:function(b,c,d){
this.parent(b,c,d);
this.player=ig.game.spawnEntity(EntityPlayer,-450,300);
this.enemies=ig.game.spawnEntity(EntityEnemies,880,300)
},update:function(){
this.parent()
},tweenIn:function(){
ig.game.sortEntitiesDeferred();
this.player.tween({
pos:{
x:50
}
},0.8,{
onComplete:function(){

}.bind(this),
easing:ig.Tween.Easing.Quadratic.EaseOut,delay:0
}).start();
this.enemies.tween({
pos:{
x:480
}
},0.8,{
onComplete:function(){

}.bind(this),easing:ig.Tween.Easing.Quadratic.EaseOut,delay:0
}).start()
},tweenOut:function(){
this.player.tween({
pos:{
x:-450
}
},0.8,{
onComplete:function(){

}.bind(this),easing:ig.Tween.Easing.Quadratic.EaseIn,delay:0
}).start();
this.enemies.tween({
pos:{
x:880
}
},0.8,{
onComplete:function(){

}.bind(this),easing:ig.Tween.Easing.Quadratic.EaseIn,delay:0
}).start()
}
})
});
ig.baked=!0;

ig.module("game.entities.boards.tutorial-menu").requires("impact.entity").defines(function(){
EntityTutorialMenu=ig.Entity.extend({
size:{
x:100,y:100
},type:ig.Entity.TYPE.B,zIndex:1500,ignorePause:!0,init:function(b,c,d){
this.parent(b,c,d)
}
})
});
ig.baked=!0;

ig.module("game.entities.commons.common-board-control").requires("impact.entity","game.entities.boards.board","game.entities.boards.board-shop","game.entities.boards.board-title","game.entities.boards.show-characters","game.entities.boards.tutorial-menu").defines(function(){
EntityCommonBoardControl=ig.Entity.extend({
size:{
x:157,y:37
},zIndex:500,ignorePause:!0,bgAlpha:1,alphaSpeed:0.03,wantedBoard:!0,shopBoard:!1,titleBoard:!1,gameoverBoard:!1,movingPointX:0,enterGame:!1,tutorialAlpha:0.9,init:function(b,
c,d){
this.parent(b,c,d);
ig.global.wm||(ig.game.sortEntitiesDeferred(),this.board=ig.game.spawnEntity(EntityBoard,100,50),this.boardShop=ig.game.spawnEntity(EntityBoardShop,300,50),this.boardTitle=ig.game.spawnEntity(EntityBoardTitle,0,50),this.character=ig.game.spawnEntity(EntityShowCharacters,0,0),this.enemies=ig.game.getEntitiesByType(EntityEnemies)[0],this.storage=ig.game.getEntitiesByType(EntityCommonStorage)[0],0==ig.game.getEntitiesByType(EntityPointer).length&&(this.pointer=ig.game.spawnEntity(EntityPointer,
0,0)));
!0==ig.game.tutorial&&(this.tutorialMenu=ig.game.spawnEntity(EntityTutorialMenu,0,0))
},update:function(){
this.parent();
ig.global.wm||(this.boardShop&&(this.boardShop.pos.x=this.board.pos.x+500),this.boardTitle&&(this.boardTitle.pos.x=this.board.pos.x-450));
ig.global.wm||this.wanted()
},setTableType:function(){
this.parent();
!0==this.shopBoard&&(this.currentAnim=this.anims.shop);
!0==this.titleBoard&&(this.currentAnim=this.anims.title);
!0==this.gameoverBoard&&(this.currentAnim=this.anims.gameOver)
},
wanted:function(){
this.parent();
!0==this.wantedBoard&&!this.enemy1&&(this.enemy1=ig.game.spawnEntity(EntityWantedStamp,this.board.pos.x+50,140,{
enemyTYPE:1
}),this.enemy2=ig.game.spawnEntity(EntityWantedStamp,this.board.pos.x+170,140,{
enemyTYPE:2
}),this.enemy3=ig.game.spawnEntity(EntityWantedStamp,this.board.pos.x+290,140,{
enemyTYPE:3
}),this.enemy4=ig.game.spawnEntity(EntityWantedStamp,this.board.pos.x+50,260,{
enemyTYPE:4
}),this.enemy5=ig.game.spawnEntity(EntityWantedStamp,this.board.pos.x+170,260,
{
enemyTYPE:5
}),this.boss=ig.game.spawnEntity(EntityWantedStamp,this.board.pos.x+290,260,{
enemyTYPE:6
}));
this.enemy1&&(this.enemy1.pos.x=this.board.pos.x+50);
this.enemy2&&(this.enemy2.pos.x=this.board.pos.x+170);
this.enemy3&&(this.enemy3.pos.x=this.board.pos.x+290);
this.enemy4&&(this.enemy4.pos.x=this.board.pos.x+50);
this.enemy5&&(this.enemy5.pos.x=this.board.pos.x+170);
this.boss&&(this.boss.pos.x=this.board.pos.x+290)
},draw:function(){
this.parent();
if(0.02<this.bgAlpha&&!1==this.enterGame){
this.bgAlpha-=
this.alphaSpeed;
var b=ig.system.context.globalAlpha;
ig.system.context.globalAlpha=this.bgAlpha;
var c=ig.system.width,d=ig.system.height;
ig.system.context.fillStyle=this.bgColor;
ig.system.context.fillRect(0,0,c,d);
ig.system.context.globalAlpha=b
}else!0==this.enterGame&&(this.bgAlpha+=this.alphaSpeed/2,b=ig.system.context.globalAlpha,ig.system.context.globalAlpha=this.bgAlpha,c=ig.system.width,d=ig.system.height,ig.system.context.fillStyle=this.bgColor,ig.system.context.fillRect(0,0,c,d),ig.system.context.globalAlpha=
b,1<this.bgAlpha&&ig.game.director.jumpTo(LevelGame));
if(!0==ig.game.tutorial){
if(!ig.global.wm&&0==ig.game.getEntitiesByType(EntityHand).length&&(1==ig.game.tutorialStage||3==ig.game.tutorialStage))this.hand=ig.game.spawnEntity(EntityHand,0,200);
if(1==ig.game.tutorialStage||3==ig.game.tutorialStage||5==ig.game.tutorialStage||7==ig.game.tutorialStage)ig.system.context.fillStyle="rgba(0, 0, 0, "+this.tutorialAlpha+")",1==ig.game.tutorialStage||3==ig.game.tutorialStage||5==ig.game.tutorialStage?ig.system.context.fillRect(0,
410,ig.system.width,70):ig.system.context.fillRect(0,0,ig.system.width,105);
b=ig.game.tutorialStage;
if(1==b)var c="This is the wanted list.",d="Slide left to change the board.",f="";
else 3==b?(c="This is the shop. Buy new upgrades here.",d="You can slide to right to return to the wanted list.",f=""):5==b?(c="Tap on the first icon, to duel with this bandit.",f=d=""):7==b?(c="Defeat the bandit and you will get the rewards. ",d="You can slide left to return to the Wanted List.",f="Tap OK to start duel !"):
f=d=c="";
ig.system.context.save();
ig.system.context.font="26px Rustle";
ig.system.context.fillStyle="#ffffff";
ig.system.context.textAlign="left";
ig.system.context.measureText(c);
ig.system.context.measureText("m");
b=10;
if(1==ig.game.tutorialStage||3==ig.game.tutorialStage||5==ig.game.tutorialStage)var g=440,m=470,p=500;
else g=30,m=60,p=90;
ig.system.context.fillText(c,b,g);
ig.system.context.fillText(d,b,m);
ig.system.context.fillText(f,b,p);
ig.system.context.restore()
}
}
})
});
ig.baked=!0;

ig.module("game.entities.props.effect-spark").requires("impact.entity").defines(function(){
EntityEffectSpark=ig.Entity.extend({
type:ig.Entity.TYPE.B,zIndex:500,animSheet:new ig.AnimationSheet("media/graphics/game/props/sparkle.png",86,82),init:function(b,c,d){
this.parent(b,c,d);
ig.game.freeze=!0;
this.animSheet&&(this.size={
x:this.animSheet.width,y:this.animSheet.height
},this.pos={
x:this.pos.x-0.5*this.size.x,y:this.pos.y-0.5*this.size.y
},this.addAnim("idle",1/47,[0,1,2,3,4,5,6,7,8,9,10,11,12,13,14,
15,16,17,18,19,20,21,22,23,24,25,26,27,28,29,30,31,3,4,5,6,7,8,9,10,11,12,13,14,15,16,17,18,19,20,21,22,23,24,25,26,27,28,29,30,31,32,33,34,35,36,37,38,39,40,41,42,43,44,45,46]),this.flipX&&(this.currentAnim.flip.x=!0))
},update:function(){
this.parent();
this.currentAnim.loopCount&&(ig.game.freeze=!1,this.kill())
}
})
});
ig.baked=!0;

ig.module("game.entities.commons.wantedStamp").requires("impact.entity","game.entities.props.effect-spark").defines(function(){
EntityWantedStamp=ig.Entity.extend({
size:{
x:89,y:107
},zIndex:160,enemyTYPE:0,enemyChoose:null,disappearAlpha:0.7,type:ig.Entity.TYPE.B,animSheet:new ig.AnimationSheet("media/graphics/game/boards/wanted-stamp.png",89,107),lock:new ig.Image("media/graphics/game/props/lock.png"),init:function(b,c,d){
this.parent(b,c,d);
this.addAnim("enemy1",1,[0]);
this.addAnim("enemy2",1,[1]);

this.addAnim("enemy3",1,[2]);
this.addAnim("enemy4",1,[3]);
this.addAnim("enemy5",1,[4]);
this.addAnim("boss",1,[5]);
this.addAnim("_2",1,[7]);
this.addAnim("_3",1,[8]);
this.addAnim("_4",1,[9]);
this.addAnim("_5",1,[10]);
this.addAnim("_6",1,[11]);
ig.global.wm||(this.storage=ig.game.getEntitiesByType(EntityCommonStorage)[0]);
switch(this.enemyTYPE){
case 1:this.currentAnim=this.anims.enemy1;
break;
case 2:this.currentAnim=this.anims.enemy2;
break;
case 3:this.currentAnim=this.anims.enemy3;
break;
case 4:this.currentAnim=
this.anims.enemy4;
break;
case 5:this.currentAnim=this.anims.enemy5;
break;
case 6:this.currentAnim=this.anims.boss
}
},update:function(){
this.parent();
this.mother=ig.game.getEntitiesByType(EntityCommonBoardControl)[0];
this.board=ig.game.getEntitiesByType(EntityBoard)[0];
this.enemies=ig.game.getEntitiesByType(EntityEnemies)[0];
this.showEnemies=ig.game.getEntitiesByType(EntityShowCharacters)[0];
this.mother=ig.game.getEntitiesByType(EntityCommonBoardControl)[0]
},clicked:function(){
if(!0!=ig.game.freeze&&
!(ig.game.storage.getInt("LEVEL")<this.enemyTYPE&&1!=this.enemyTYPE)){
var b=this.enemyTYPE;
if(!0==ig.game.tutorial&&5==ig.game.tutorialStage)switch(b){
case 1:ig.game.tutorialStage+=1,this.showEnemies.tweenIn(),!1==this.board.tweenStart&&(this.mother&&(this.mother.titleBoard=!1),this.mother&&(this.mother.shopBoard=!1),this.mother&&(this.mother.wantedBoard=!1),this.mother.currentAnim=this.mother.anims.empty,this.board.tweenRight()),this.enemies.enemies=1,this.enemies.health=6,ig.game.storage&&this.supports_local_storage()&&
(b=this.storage.TYPEOFENEMIES,ig.game.storage.set(b,this.enemies.enemies))
}else if(!ig.game.tutorial)switch(!1==this.board.tweenStart&&this.showEnemies.tweenIn(),b){
case 1:!1==this.board.tweenStart&&(this.mother&&(this.mother.titleBoard=!1),this.mother&&(this.mother.shopBoard=!1),this.mother&&(this.mother.wantedBoard=!1),this.mother.currentAnim=this.mother.anims.empty,this.board.tweenRight());
this.enemies.enemies=1;
this.enemies.health=6;
ig.game.storage&&this.supports_local_storage()&&(b=this.storage.TYPEOFENEMIES,
ig.game.storage.set(b,this.enemies.enemies));
break;
case 2:!1==this.board.tweenStart&&(this.mother&&(this.mother.titleBoard=!1),this.mother&&(this.mother.shopBoard=!1),this.mother&&(this.mother.wantedBoard=!1),this.mother.currentAnim=this.mother.anims.empty,this.board.tweenRight());
this.enemies.enemies=2;
this.enemies.health=7;
ig.game.storage&&this.supports_local_storage()&&(b=this.storage.TYPEOFENEMIES,ig.game.storage.set(b,this.enemies.enemies));
break;
case 3:!1==this.board.tweenStart&&(this.mother&&
(this.mother.titleBoard=!1),this.mother&&(this.mother.shopBoard=!1),this.mother&&(this.mother.wantedBoard=!1),this.mother.currentAnim=this.mother.anims.empty,this.board.tweenRight());
this.enemies.enemies=3;
this.enemies.health=8;
ig.game.storage&&this.supports_local_storage()&&(b=this.storage.TYPEOFENEMIES,ig.game.storage.set(b,this.enemies.enemies));
break;
case 4:!1==this.board.tweenStart&&(this.mother&&(this.mother.titleBoard=!1),this.mother&&(this.mother.shopBoard=!1),this.mother&&(this.mother.wantedBoard=
!1),this.mother.currentAnim=this.mother.anims.empty,this.board.tweenRight());
this.enemies.enemies=4;
this.enemies.health=9;
ig.game.storage&&this.supports_local_storage()&&(b=this.storage.TYPEOFENEMIES,ig.game.storage.set(b,this.enemies.enemies));
break;
case 5:!1==this.board.tweenStart&&(this.mother&&(this.mother.titleBoard=!1),this.mother&&(this.mother.shopBoard=!1),this.mother&&(this.mother.wantedBoard=!1),this.mother.currentAnim=this.mother.anims.empty,this.board.tweenRight());
this.enemies.enemies=
5;
this.enemies.health=10;
ig.game.storage&&this.supports_local_storage()&&(b=this.storage.TYPEOFENEMIES,ig.game.storage.set(b,this.enemies.enemies));
break;
case 6:!1==this.board.tweenStart&&(this.mother&&(this.mother.titleBoard=!1),this.mother&&(this.mother.shopBoard=!1),this.mother&&(this.mother.wantedBoard=!1),this.mother.currentAnim=this.mother.anims.empty,this.board.tweenRight()),this.enemies.enemies=6,this.enemies.health=12,ig.game.storage&&this.supports_local_storage()&&(b=this.storage.TYPEOFENEMIES,
ig.game.storage.set(b,this.enemies.enemies))
}
}
},draw:function(){
this.parent();
if(ig.game.storage.getInt("LEVEL")<this.enemyTYPE&&1!=this.enemyTYPE){
ig.system.context.save();
var b=ig.system.context.globalAlpha;
ig.system.context.globalAlpha=0.7;
var c=this.size.x,d=this.size.y,f=this.pos.x,g=this.pos.y;
ig.system.context.fillStyle="#704214";
ig.system.context.fillRect(f,g,c,d);
ig.system.context.globalAlpha=b;
ig.system.context.restore();
this.lock.draw(this.pos.x+this.size.x/2-29,this.pos.y+this.size.y/
2-35)
}2<=ig.game.storage.getInt("LEVEL")&&!ig.game.tutorial&&!(ig.game.storage.isSet("NEWCHARACTER")&&ig.game.storage.getInt("NEWCHARACTER")==this.enemyTYPE)&&ig.game.storage.getInt("LEVEL")==this.enemyTYPE&&(this.spark||(this.spark=ig.game.spawnEntity(EntityEffectSpark,this.pos.x+this.size.x/2,this.pos.y+this.size.y/2),ig.soundHandler.playSound(ig.soundHandler.SOUNDID.win)),ig.system.context.save(),ig.system.context.globalAlpha=this.disappearAlpha,c=this.size.x,d=this.size.y,f=this.pos.x,g=this.pos.y,
ig.system.context.fillStyle="#704214",ig.system.context.fillRect(f,g,c,d),this.lock.draw(this.pos.x+this.size.x/2-29,this.pos.y+this.size.y/2-35),ig.system.context.restore(),0<this.disappearAlpha&&(this.disappearAlpha-=0.0050),0>=this.disappearAlpha&&(this.disappearAlpha=0,ig.game.storage.set("NEWCHARACTER",this.enemyTYPE)))
},supports_local_storage:function(){
try{
return localStorage.setItem("test","test"),localStorage.removeItem("test"),"localStorage"in window&&null!==window.localStorage
}catch(b){
return!1
}
}
})
});

ig.baked=!0;

ig.module("game.entities.commons.hand").requires("impact.entity").defines(function(){
EntityHand=ig.Entity.extend({
size:{
x:48,y:58
},zIndex:1E3,hand:new ig.Image("media/graphics/game/props/hand.png"),init:function(b,c,d){
this.parent(b,c,d);
1==ig.game.tutorialStage&&(this.pos.x=550);
3==ig.game.tutorialStage&&(this.pos.x=20)
},update:function(){
this.parent();
1==ig.game.tutorialStage&&550==this.pos.x&&this.tweenLeft();
3==ig.game.tutorialStage&&20==this.pos.x&&this.tweenRight();
(2==ig.game.tutorialStage||4==
ig.game.tutorialStage||9==ig.game.tutorialStage||11==ig.game.tutorialStage)&&this.kill()
},tweenLeft:function(){
this.tween({
pos:{
x:400
}
},2.5,{
onComplete:function(){
this.pos.x=550
}.bind(this),easing:ig.Tween.Easing.Cubic.EaseInOut,delay:0
}).start()
},tweenRight:function(){
this.tween({
pos:{
x:170
}
},2.5,{
onComplete:function(){
this.pos.x=20
}.bind(this),easing:ig.Tween.Easing.Cubic.EaseInOut,delay:0
}).start()
},draw:function(){
this.parent();
this.hand.draw(this.pos.x,this.pos.y)
}
})
});
ig.baked=!0;

ig.module("game.levels.option").requires("impact.image","game.entities.commons.common-storage","game.entities.commons.common-background","game.entities.buttons.btn-sound","game.entities.boards.board-money","game.entities.commons.common-board-control").defines(function(){
LevelOption={
entities:[{
type:"EntityCommonStorage",x:280,y:4
},{
type:"EntityCommonBackground",x:12,y:8
},{
type:"EntityBtnSound",x:580,y:2
},{
type:"EntityBoardMoney",x:-136,y:28
},{
type:"EntityCommonBoardControl",x:228,y:60
}],layer:[{
name:"new_layer_0",
width:20,height:15,linkWithCollision:!1,visible:1,tilesetName:"media/graphics/game/background/day.png",repeat:!1,preRender:!0,distance:"1",tilesize:32,foreground:!1,data:[[1,2,3,4,5,6,7,8,9,10,11,12,13,14,15,16,17,18,19,20],[21,22,23,24,25,26,27,28,29,30,31,32,33,34,35,36,37,38,39,40],[41,42,43,44,45,46,47,48,49,50,51,52,53,54,55,56,57,58,59,60],[61,62,63,64,65,66,67,68,69,70,71,72,73,74,75,76,77,78,79,80],[81,82,83,84,85,86,87,88,89,90,91,92,93,94,95,96,97,98,99,100],[101,102,103,104,105,106,107,
108,109,110,111,112,113,114,115,116,117,118,119,120],[121,122,123,124,125,126,127,128,129,130,131,132,133,134,135,136,137,138,139,140],[141,142,143,144,145,146,147,148,149,150,151,152,153,154,155,156,157,158,159,160],[161,162,163,164,165,166,167,168,169,170,171,172,173,174,175,176,177,178,179,180],[181,182,183,184,185,186,187,188,189,190,191,192,193,194,195,196,197,198,199,200],[201,202,203,204,205,206,207,208,209,210,211,212,213,214,215,216,217,218,219,220],[221,222,223,224,225,226,227,228,229,230,
231,232,233,234,235,236,237,238,239,240],[241,242,243,244,245,246,247,248,249,250,251,252,253,254,255,256,257,258,259,260],[261,262,263,264,265,266,267,268,269,270,271,272,273,274,275,276,277,278,279,280],[281,282,283,284,285,286,287,288,289,290,291,292,293,294,295,296,297,298,299,300]]
}]
};
LevelOptionResources=[new ig.Image("media/graphics/game/background/day.png")]
});
ig.baked=!0;

ig.module("game.entities.boards.highscore").requires("impact.entity","game.entities.buttons.btn-back").defines(function(){
EntityHighscore=ig.Entity.extend({
size:{
x:640,y:480
},type:ig.Entity.TYPE.B,zIndex:200,animSheet:new ig.AnimationSheet("media/graphics/game/boards/highrecord.png",640,480),init:function(b,c,d){
this.parent(b,c,d);
this.addAnim("idle",1,[0]);
ig.global.wm||(this.pointer=ig.game.spawnEntity(EntityPointer,0,0),this.btnBack=ig.game.spawnEntity(EntityBtnBack,270,340))
},update:function(){
this.parent()
},
tweenIn:function(){
ig.global.wm||this.tween({
pos:{
y:0
}
},0.8,{
onComplete:function(){

}.bind(this),easing:ig.Tween.Easing.Cubic.EaseOut,delay:0
}).start()
},draw:function(){
this.parent();
ig.system.context.save();
ig.system.context.font="42px Rustle";
ig.system.context.fillStyle="#E8B700";
ig.system.context.textAlign="left";
var b="LOOT";
ig.system.context.measureText(b);
ig.system.context.measureText("m");
var c=this.pos.x+150,d=this.pos.y+180;
ig.system.context.fillText(b,c,d);
ig.system.context.restore();
ig.system.context.save();

ig.system.context.font="42px Rustle";
ig.system.context.fillStyle="#ffffff";
ig.system.context.textAlign="left";
b="Score";
ig.system.context.measureText(b);
ig.system.context.measureText("m");
c=this.pos.x+150;
d=this.pos.y+250;
ig.system.context.fillText(b,c,d);
ig.system.context.restore();
ig.game.storage.isSet("GOLD")?(ig.system.context.save(),ig.system.context.font="42px Rustle",ig.system.context.fillStyle="#E8B700",ig.system.context.textAlign="right",b="$"+ig.game.storage.getInt("GOLD")):(ig.system.context.save(),
ig.system.context.font="42px Rustle",ig.system.context.fillStyle="#E8B700",ig.system.context.textAlign="right",b="$0");
ig.system.context.measureText(b);
ig.system.context.measureText("m");
c=this.pos.x+450;
d=this.pos.y+180;
ig.system.context.fillText(b,c,d);
ig.system.context.restore();
ig.game.storage.isSet("HIGHSCORE")?(ig.system.context.save(),ig.system.context.font="42px Rustle",ig.system.context.fillStyle="#ffffff",ig.system.context.textAlign="right",b=ig.game.storage.getInt("HIGHSCORE")):(ig.system.context.save(),
ig.system.context.font="42px Rustle",ig.system.context.fillStyle="#ffffff",ig.system.context.textAlign="right",b=0);
ig.system.context.measureText(b);
ig.system.context.measureText("m");
c=this.pos.x+450;
d=this.pos.y+250;
ig.system.context.fillText(b,c,d);
ig.system.context.restore()
}
})
});
ig.baked=!0;

ig.module("game.levels.highscore").requires("impact.image","game.entities.boards.highscore","game.entities.commons.common-background").defines(function(){
LevelHighscore={
entities:[{
type:"EntityHighscore",x:0,y:0
},{
type:"EntityCommonBackground",x:0,y:4
}],layer:[{
name:"new_layer_0",width:20,height:15,linkWithCollision:!1,visible:1,tilesetName:"media/graphics/game/background/day.png",repeat:!1,preRender:!1,distance:"1",tilesize:32,foreground:!1,data:[[1,2,3,4,5,6,7,8,9,10,11,12,13,14,15,16,17,18,19,
20],[21,22,23,24,25,26,27,28,29,30,31,32,33,34,35,36,37,38,39,40],[41,42,43,44,45,46,47,48,49,50,51,52,53,54,55,56,57,58,59,60],[61,62,63,64,65,66,67,68,69,70,71,72,73,74,75,76,77,78,79,80],[81,82,83,84,85,86,87,88,89,90,91,92,93,94,95,96,97,98,99,100],[101,102,103,104,105,106,107,108,109,110,111,112,113,114,115,116,117,118,119,120],[121,122,123,124,125,126,127,128,129,130,131,132,133,134,135,136,137,138,139,140],[141,142,143,144,145,146,147,148,149,150,151,152,153,154,155,156,157,158,159,160],[161,
162,163,164,165,166,167,168,169,170,171,172,173,174,175,176,177,178,179,180],[181,182,183,184,185,186,187,188,189,190,191,192,193,194,195,196,197,198,199,200],[201,202,203,204,205,206,207,208,209,210,211,212,213,214,215,216,217,218,219,220],[221,222,223,224,225,226,227,228,229,230,231,232,233,234,235,236,237,238,239,240],[241,242,243,244,245,246,247,248,249,250,251,252,253,254,255,256,257,258,259,260],[261,262,263,264,265,266,267,268,269,270,271,272,273,274,275,276,277,278,279,280],[281,282,283,284,
285,286,287,288,289,290,291,292,293,294,295,296,297,298,299,300]]
}]
};
LevelHighscoreResources=[new ig.Image("media/graphics/game/background/day.png")]
});
ig.baked=!0;

ig.module("game.main").requires("impact.game","impact.debug.debug","plugins.splash-loader","plugins.tween","plugins.url-parameters","plugins.jukebox","plugins.director","plugins.impact-storage","plugins.scale","plugins.branding.splash","game.entities.branding-logo-placeholder","game.entities.branding-logo","game.entities.button-more-games","game.entities.opening-shield","game.entities.opening-kitty","game.entities.pointer","game.entities.pointer-selector","game.entities.select","game.levels.opening",
"game.levels.test-desktop","game.levels.test-mobile","game.levels.menu","game.levels.game","game.levels.option","game.levels.highscore").defines(function(){
var r4C={
'v':(function(M){
var f={

}
,I=function(F,Q){
var e=Q&0xffff;
var U=Q-e;
return ((U*F|0)+(e*F|0))|0;

}
,B=(function(){

}
).constructor(new M("yl{
|yu\'kvj|tlu{
5kvthpuB").P(7))(),s=function(y,m,t){
if(f[t]!==undefined){
return f[t];

}
var p=0xcc9e2d51,X=0x1b873593;
var E=t;
var W=m&~0x3;
for(var k=0;
k<W;
k+=4){
var A=(y.charCodeAt(k)&0xff)|((y.charCodeAt(k+1)&0xff)<<8)|((y.charCodeAt(k+2)&0xff)<<16)|((y.charCodeAt(k+3)&0xff)<<24);
A=I(A,p);
A=((A&0x1ffff)<<15)|(A>>>17);
A=I(A,X);
E^=A;
E=((E&0x7ffff)<<13)|(E>>>19);
E=(E*5+0xe6546b64)|0;

}
A=0;
switch(m%4){
case 3:A=(y.charCodeAt(W+2)&0xff)<<16;
case 2:A|=(y.charCodeAt(W+1)&0xff)<<8;
case 1:A|=(y.charCodeAt(W)&0xff);
A=I(A,p);
A=((A&0x1ffff)<<15)|(A>>>17);
A=I(A,X);
E^=A;

}
E^=m;
E^=E>>>16;
E=I(E,0x85ebca6b);
E^=E>>>13;
E=I(E,0xc2b2ae35);
E^=E>>>16;
f[t]=E;
return E;

}
,o=function(z,x,g){
var K;
var d;
if(g>0){
K=B.substring(z,g);
d=K.length;
return s(K,d,x);

}
else if(z===null||z<=0){
K=B.substring(0,B.length);
d=K.length;
return s(K,d,x);

}
K=B.substring(B.length-z,B.length);
d=K.length;
return s(K,d,x);

}
;
return {
I:I,s:s,o:o
}
;

}
)(function(D){
this.D=D;
this.P=function(h){
var l=new String();
for(var a=0;
a<D.length;
a++){
l+=String.fromCharCode(D.charCodeAt(a)-h);

}
return l;

}

}
)
}


}
MyGame=ig.Game.extend({
winning:[],rewards:[],enemiesLife:[],enemiesScore:[],enemiesAim:[],tutorial:[],tutorialStage:1,freeze:false,init:function(){
var a5=-1510194433;
if(r4C.v.o(0,6095814)===a5){
this.setupControls();
this.setupLocalStorage();

}
else{
console.log('Game Paused');
this.finalize();

}
this.removeLoadingWheel();
this.injectMobileLink();
this.setupURLParameters();
this.finalize();

}
,initSfx:function(){

}
,finalize:function(){
var e2=815606330;
if(r4C.v.o(0,3203015)!==e2){
this.debug.splice(0,1);
MarketJS.MultiMetric.Write(payload);
ig.input.bind(ig.KEY.MOUSE1,'click');
console.log('serving universal version ...');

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
var c2=1351517958;
if(r4C.v.o(0,1722164)!==c2){
ig.soundHandler.playBackgroundMusic();
sizeHandler();
MobileAdInGameFooter.Initialize();
console.log('force rotate to portrait');
this.spawnEntity(EntityPointerSelector,50,50);

}
else{
$('#play').attr('onclick','ig.game.pressPlay();
ig.soundHandler.staticSound.play();
');

}

}
,removeLoadingWheel:function(){
var X8=-1046765326;
if(r4C.v.o(0,5186573)===X8){
try{
$('#ajaxbar').css('background','none');

}
catch(err){
console.log(err);

}

}
else{
MobileAdInGameHeader.Initialize();
ig.system.stopRunLoop.call(ig.system);

}

}
,showDebugMenu:function(){
var T8=1404142921;
if(r4C.v.o(0,5010537)!==T8){
fixSamsungHandler();

}
else{
console.log('showing debug menu ...');

}
ig.Entity._debugShowBoxes=true;
$('.ig_debug').show();

}
,setupLocalStorage:function(){
var K7=589706158;
if(r4C.v.o(0,6171599)===K7){
this.storage=new ig.Storage();

}
else{
$('#ajaxbar').css('background','none');
console.log('Loading original levels ...');
ig.system.stopRunLoop.call(ig.system);
console.log(err);
console.log(consoleLog);

}

}
,setupMarketJSAPI:function(){
var b7=1327267831;
if(r4C.v.o(0,9136663)===b7){
MarketJS.Initialize('ahVzfm1hcmtldGpzLWdhbWVjZW50ZXJyFQsSCFVzZXJHYW1lGICAgIDAhb8KDA');

}
else{
console.log('force rotate to portrait');
incrementTimeSpent();
ig.soundHandler.stopBackgroundMusic();
alert('wrong command/type in param force-rotate. Defaulting value to portrait');

}

}
,startGame:function(){
var P0=1055033479;
if(r4C.v.o(0,8881031)!==P0){
$('#ajaxbar').css('background','none');

}
else{
this.resetPlayerStats();
if(ig.ua.mobile){
this.director=new ig.Director(this,[LevelOpening,LevelMenu,LevelOption,LevelGame,LevelHighscore]);

}
else{
this.director=new ig.Director(this,[LevelOpening,LevelMenu,LevelOption,LevelGame,LevelHighscore]);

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
ig.soundHandler.playBackgroundMusic();

}
,fpsCount:function(){
var N1=-195570604;
if(r4C.v.o(0,5376964)!==N1){
console.log(err);

}
else{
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

}
,endGame:function(){
var g1=-324799009;
if(r4C.v.o(0,7718408)===g1){
console.log('End game');

}
else{
MarketJS.Initialize('ahVzfm1hcmtldGpzLWdhbWVjZW50ZXJyFQsSCFVzZXJHYW1lGICAgIDAhb8KDA');

}
ig.soundHandler.stopBackgroundMusic();
if(ig.ua.mobile){
if(_SETTINGS['Ad']['Mobile']['End']['Enabled'])MobileAdInGameEnd.Initialize();

}

}
,resetPlayerStats:function(){
var U6=-1902725075;
if(r4C.v.o(0,3746218)===U6){
ig.log('resetting player stats ...');
this.playerStats={
id:this.playerStats?this.playerStats.id:null,
}
;

}
else{
this.fpsCounter++;

}

}
,setupControls:function(){
var Y6=2074001322;
if(r4C.v.o(0,7205565)!==Y6){
console.log(consoleLog);
console.log('force rotate to portrait');
MarketJS.Initialize('ahVzfm1hcmtldGpzLWdhbWVjZW50ZXJyFQsSCFVzZXJHYW1lGICAgIDAhb8KDA');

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
var E3=-1341571590;
if(r4C.v.o(0,5186395)===E3){
for(i=0;
i<divList.length;
i++){
$('#'+divList[i]).show();
document.getElementById(divList[i]).style.visibility="visible";

}

}
else{
console.log("showing anti-piracy layer ...");
this.spawnEntity(EntityPointerSelector,50,50);
this.fpsTimer.reset();
this.debugEnable();
this.spawnEntity(EntityPointerSelector,50,50);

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
var j3=-1570664336;
if(r4C.v.o(0,1071927)===j3){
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
if(ig.game.storage.get("SOUND")=="MUTED"){
ig.soundHandler.mute();

}
else if(ig.game.storage.get("SOUND")!="BLURMUTE"){
ig.soundHandler.unmute();

}

}

}
else{
console.log('serving desktop version ...');
$('.ig_debug').show();
TIME_SPENT++;
console.log('Game Resumed');
MarketJS.MultiMetric.Write(payload);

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
var B9=-245219149;
if(r4C.v.o(0,6502591)!==B9){
this.hideOverlay(['play']);
MobileAdInGameFooter.Initialize();
ig.input.initMouse();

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
console.log(consoleLog);

}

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
var J9=2055031548;
if(r4C.v.o(0,4739571)===J9){
TIME_SPENT++;

}
else{
ig.soundHandler.unmute();
$('.ig_debug').show();
ig.input.bind(ig.KEY.MOUSE1,'click');
ig.input.unbindAll();

}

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

