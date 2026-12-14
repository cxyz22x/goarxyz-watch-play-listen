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
},Story:[["Once there was a pirate who had all the ","treasures and fame in the world."],["During a war, he lost all his ",
"wealth and crew."],["Now, he is on a journey to reclaim ","his wealth and fame.","Help him locate the hidden treasures!"]],Tutorial:{
Mobile:[["Ahoy there!","Welcome aboard.","I'll guide ye through","the tutorial."],["","This be the lost treasure","you need to find."],["Arr...","see those gold bars","on top of the barrel?","TAP on it."],["","Ye gain score for","collecting lost treasure!"],["Congratulations!","You've completed","the tutorial."],["TAP anywhere","to START hunting","more treasure!"]],
Desktop:[["Ahoy there!","Welcome aboard.","I'll guide ye through","the tutorial."],["","This be the lost treasure","you need to find."],["Arr...","see those gold bars","on top of the barrel?","CLICK on it."],["","Ye gain score for","collecting lost treasure!"],["Congratulations!","You've completed","the tutorial."],["CLICK anywhere","to START hunting","more treasure!"]]
},Game:{
SelectPlayer:"Select Player",Win:"You win!",Lose:"You lose!",Score:"Score",Time:"Time",LevelScore:"LEVEL SCORE",BonusScore:"BONUS SCORE",
TotalScore:"TOTAL SCORE",Spam:{
Mobile:"You're tapping too fast",Desktop:"You're clicking too fast"
},Settings:"Configure Settings",Story:"Replay Story",TopScore:"TOP SCORE",TopTotalScore:"Total Score",cabin:"Level Cabin",island:"Level Island",cave:"Level Cave",Paused:"GAME PAUSED"
},Results:{
Title:"CONGRATULATIONS!!"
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
function d(j,b,m){
if(m===c&&1===j.nodeType)if(m="data-"+b.replace(sc,"-$1").toLowerCase(),m=j.getAttribute(m),"string"==typeof m){
try{
m="true"===m?!0:"false"===m?!1:"null"===m?null:+m+""===m?+m:tc.test(m)?e.parseJSON(m):m
}catch(F){

}e.data(j,b,m)
}else m=c;
return m
}function f(j){
for(var b in j)if(!("data"===b&&e.isEmptyObject(j[b]))&&"toJSON"!==b)return!1;
return!0
}function g(){
return!1
}function p(){
return!0
}function u(j){
return!j||!j.parentNode||11===j.parentNode.nodeType
}function z(j,
b){
do j=j[b];
while(j&&1!==j.nodeType);
return j
}function t(j,b,m){
b=b||0;
if(e.isFunction(b))return e.grep(j,function(j,c){
return!!b.call(j,c,j)===m
});
if(b.nodeType)return e.grep(j,function(j){
return j===b===m
});
if("string"==typeof b){
var c=e.grep(j,function(j){
return 1===j.nodeType
});
if(uc.test(b))return e.filter(b,c,!m);
b=e.filter(b,c)
}return e.grep(j,function(j){
return 0<=e.inArray(j,b)===m
})
}function x(j){
var b=wb.split("|");
j=j.createDocumentFragment();
if(j.createElement)for(;
b.length;
)j.createElement(b.pop());

return j
}function y(j,b){
if(1===b.nodeType&&e.hasData(j)){
var m,c,C;
c=e._data(j);
var d=e._data(b,c),n=c.events;
if(n)for(m in delete d.handle,d.events={

},n){
c=0;
for(C=n[m].length;
c<C;
c++)e.event.add(b,m,n[m][c])
}d.data&&(d.data=e.extend({

},d.data))
}
}function l(j,b){
var m;
1===b.nodeType&&(b.clearAttributes&&b.clearAttributes(),b.mergeAttributes&&b.mergeAttributes(j),m=b.nodeName.toLowerCase(),"object"===m?(b.parentNode&&(b.outerHTML=j.outerHTML),e.support.html5Clone&&j.innerHTML&&!e.trim(b.innerHTML)&&
(b.innerHTML=j.innerHTML)):"input"===m&&xb.test(j.type)?(b.defaultChecked=b.checked=j.checked,b.value!==j.value&&(b.value=j.value)):"option"===m?b.selected=j.defaultSelected:"input"===m||"textarea"===m?b.defaultValue=j.defaultValue:"script"===m&&b.text!==j.text&&(b.text=j.text),b.removeAttribute(e.expando))
}function r(j){
return"undefined"!=typeof j.getElementsByTagName?j.getElementsByTagName("*"):"undefined"!=typeof j.querySelectorAll?j.querySelectorAll("*"):[]
}function s(j){
xb.test(j.type)&&(j.defaultChecked=
j.checked)
}function v(j,b){
if(b in j)return b;
for(var m=b.charAt(0).toUpperCase()+b.slice(1),c=b,e=yb.length;
e--;
)if(b=yb[e]+m,b in j)return b;
return c
}function M(j,b){
return j=b||j,"none"===e.css(j,"display")||!e.contains(j.ownerDocument,j)
}function L(j,b){
for(var m,c,C=[],d=0,n=j.length;
d<n;
d++)m=j[d],m.style&&(C[d]=e._data(m,"olddisplay"),b?(!C[d]&&"none"===m.style.display&&(m.style.display=""),""===m.style.display&&M(m)&&(C[d]=e._data(m,"olddisplay",J(m.nodeName)))):(c=Q(m,"display"),!C[d]&&"none"!==
c&&e._data(m,"olddisplay",c)));
for(d=0;
d<n;
d++)if(m=j[d],m.style&&(!b||"none"===m.style.display||""===m.style.display))m.style.display=b?C[d]||"":"none";
return j
}function D(j,b,m){
return(j=vc.exec(b))?Math.max(0,j[1]-(m||0))+(j[2]||"px"):b
}function Xa(j,b,m,c){
b=m===(c?"border":"content")?4:"width"===b?1:0;
for(var d=0;
4>b;
b+=2)"margin"===m&&(d+=e.css(j,m+ea[b],!0)),c?("content"===m&&(d-=parseFloat(Q(j,"padding"+ea[b]))||0),"margin"!==m&&(d-=parseFloat(Q(j,"border"+ea[b]+"Width"))||0)):(d+=parseFloat(Q(j,
"padding"+ea[b]))||0,"padding"!==m&&(d+=parseFloat(Q(j,"border"+ea[b]+"Width"))||0));
return d
}function K(j,b,m){
var c="width"===b?j.offsetWidth:j.offsetHeight,d=!0,A=e.support.boxSizing&&"border-box"===e.css(j,"boxSizing");
if(0>=c||null==c){
c=Q(j,b);
if(0>c||null==c)c=j.style[b];
if(ya.test(c))return c;
d=A&&(e.support.boxSizingReliable||c===j.style[b]);
c=parseFloat(c)||0
}return c+Xa(j,b,m||(A?"border":"content"),d)+"px"
}function J(j){
if(Ya[j])return Ya[j];
var b=e("<"+j+">").appendTo(B.body),m=b.css("display");

b.remove();
if("none"===m||""===m){
la=B.body.appendChild(la||e.extend(B.createElement("iframe"),{
frameBorder:0,width:0,height:0
}));
if(!ma||!la.createElement)ma=(la.contentWindow||la.contentDocument).document,ma.write("<!doctype html><html><body>"),ma.close();
b=ma.body.appendChild(ma.createElement(j));
m=Q(b,"display");
B.body.removeChild(la)
}return Ya[j]=m,m
}function P(j,b,m,c){
var d;
if(e.isArray(b))e.each(b,function(b,q){
m||wc.test(j)?c(j,q):P(j+"["+("object"==typeof q?b:"")+"]",q,m,c)
});
else if(!m&&
"object"===e.type(b))for(d in b)P(j+"["+d+"]",b[d],m,c);
else c(j,b)
}function za(j){
return function(b,m){
"string"!=typeof b&&(m=b,b="*");
var c,d,A=b.toLowerCase().split(fa),n=0,l=A.length;
if(e.isFunction(m))for(;
n<l;
n++)c=A[n],(d=/^\+/.test(c))&&(c=c.substr(1)||"*"),c=j[c]=j[c]||[],c[d?"unshift":"push"](m)
}
}function na(j,b,m,e,d,A){
d=d||b.dataTypes[0];
A=A||{

};
A[d]=!0;
var n;
d=j[d];
for(var l=0,f=d?d.length:0,g=j===Za;
l<f&&(g||!n);
l++)n=d[l](b,m,e),"string"==typeof n&&(!g||A[n]?n=c:(b.dataTypes.unshift(n),
n=na(j,b,m,e,n,A)));
return(g||!n)&&!A["*"]&&(n=na(j,b,m,e,"*",A)),n
}function sa(j,b){
var m,F,d=e.ajaxSettings.flatOptions||{

};
for(m in b)b[m]!==c&&((d[m]?j:F||(F={

}))[m]=b[m]);
F&&e.extend(!0,j,F)
}function zb(){
try{
return new b.XMLHttpRequest
}catch(j){

}
}function Ab(){
return setTimeout(function(){
Aa=c
},0),Aa=e.now()
}function Bb(j,b,m){
var c,d=0,A=Ba.length,n=e.Deferred().always(function(){
delete l.elem
}),l=function(){
for(var b=Aa||Ab(),b=Math.max(0,f.startTime+f.duration-b),q=1-(b/f.duration||0),m=
0,c=f.tweens.length;
m<c;
m++)f.tweens[m].run(q);
return n.notifyWith(j,[f,q,b]),1>q&&c?b:(n.resolveWith(j,[f]),!1)
},f=n.promise({
elem:j,props:e.extend({

},b),opts:e.extend(!0,{
specialEasing:{

}
},m),originalProperties:b,originalOptions:m,startTime:Aa||Ab(),duration:m.duration,tweens:[],createTween:function(b,q){
var m=e.Tween(j,f.opts,b,q,f.opts.specialEasing[b]||f.opts.easing);
return f.tweens.push(m),m
},stop:function(b){
for(var q=0,m=b?f.tweens.length:0;
q<m;
q++)f.tweens[q].run(1);
return b?n.resolveWith(j,
[f,b]):n.rejectWith(j,[f,b]),this
}
});
b=f.props;
m=f.opts.specialEasing;
var g,r,s,t;
for(c in b)if(g=e.camelCase(c),r=m[g],s=b[c],e.isArray(s)&&(r=s[1],s=b[c]=s[0]),c!==g&&(b[g]=s,delete b[c]),(t=e.cssHooks[g])&&"expand"in t)for(c in s=t.expand(s),delete b[g],s)c in b||(b[c]=s[c],m[c]=r);
else m[g]=r;
for(;
d<A;
d++)if(c=Ba[d].call(f,j,b,f.opts))return c;
var p=f;
e.each(b,function(j,b){
for(var q=(ta[j]||[]).concat(ta["*"]),m=0,c=q.length;
m<c&&!q[m].call(p,j,b);
m++);

});
return e.isFunction(f.opts.start)&&f.opts.start.call(j,
f),e.fx.timer(e.extend(l,{
anim:f,queue:f.opts.queue,elem:j
})),f.progress(f.opts.progress).done(f.opts.done,f.opts.complete).fail(f.opts.fail).always(f.opts.always)
}function S(j,b,m,c,e){
return new S.prototype.init(j,b,m,c,e)
}function Ca(j,b){
var m,c={
height:j
},e=0;
for(b=b?1:0;
4>e;
e+=2-b)m=ea[e],c["margin"+m]=c["padding"+m]=j;
return b&&(c.opacity=c.width=j),c
}function Cb(j){
return e.isWindow(j)?j:9===j.nodeType?j.defaultView||j.parentWindow:!1
}var Db,Da,B=b.document,yc=b.location,zc=b.navigator,Ac=
b.jQuery,Bc=b.$,Eb=Array.prototype.push,Z=Array.prototype.slice,Fb=Array.prototype.indexOf,Cc=Object.prototype.toString,$a=Object.prototype.hasOwnProperty,ab=String.prototype.trim,e=function(j,b){
return new e.fn.init(j,b,Db)
},Ea=/[\-+]?(?:\d*\.|)\d+(?:[eE][\-+]?\d+|)/.source,Dc=/\S/,fa=/\s+/,Ec=/^[\s\uFEFF\xA0]+|[\s\uFEFF\xA0]+$/g,Fc=/^(?:[^#<]*(<[\w\W]+>)[^>]*$|#([\w\-]*)$)/,Gb=/^<(\w+)\s*\/?>(?:<\/\1>|)$/,Gc=/^[\],:{

}\s]*$/,Hc=/(?:^|:|,)(?:\s*\[)+/g,Ic=/\\(?:["\\\/bfnrt]|u[\da-fA-F]{
4
})/g,Jc=/"[^"\\\r\n]*"|true|false|null|-?(?:\d\d*\.|)\d+(?:[eE][\-+]?\d+|)/g,
Kc=/^-ms-/,Lc=/-([\da-z])/gi,Mc=function(j,b){
return(b+"").toUpperCase()
},Fa=function(){
B.addEventListener?(B.removeEventListener("DOMContentLoaded",Fa,!1),e.ready()):"complete"===B.readyState&&(B.detachEvent("onreadystatechange",Fa),e.ready())
},Hb={

};
e.fn=e.prototype={
constructor:e,init:function(j,b,m){
var F,d;
if(!j)return this;
if(j.nodeType)return this.context=this[0]=j,this.length=1,this;
if("string"==typeof j){
"<"===j.charAt(0)&&">"===j.charAt(j.length-1)&&3<=j.length?F=[null,j,null]:F=Fc.exec(j);

if(F&&(F[1]||!b)){
if(F[1])return b=b instanceof e?b[0]:b,d=b&&b.nodeType?b.ownerDocument||b:B,j=e.parseHTML(F[1],d,!0),Gb.test(F[1])&&e.isPlainObject(b)&&this.attr.call(j,b,!0),e.merge(this,j);
if((b=B.getElementById(F[2]))&&b.parentNode){
if(b.id!==F[2])return m.find(j);
this.length=1;
this[0]=b
}return this.context=B,this.selector=j,this
}return!b||b.jquery?(b||m).find(j):this.constructor(b).find(j)
}return e.isFunction(j)?m.ready(j):(j.selector!==c&&(this.selector=j.selector,this.context=j.context),e.makeArray(j,
this))
},selector:"",jquery:"1.8.2",length:0,size:function(){
return this.length
},toArray:function(){
return Z.call(this)
},get:function(j){
return null==j?this.toArray():0>j?this[this.length+j]:this[j]
},pushStack:function(j,b,m){
j=e.merge(this.constructor(),j);
return j.prevObject=this,j.context=this.context,"find"===b?j.selector=this.selector+(this.selector?" ":"")+m:b&&(j.selector=this.selector+"."+b+"("+m+")"),j
},each:function(j,b){
return e.each(this,j,b)
},ready:function(j){
return e.ready.promise().done(j),
this
},eq:function(j){
return j=+j,-1===j?this.slice(j):this.slice(j,j+1)
},first:function(){
return this.eq(0)
},last:function(){
return this.eq(-1)
},slice:function(){
return this.pushStack(Z.apply(this,arguments),"slice",Z.call(arguments).join(","))
},map:function(j){
return this.pushStack(e.map(this,function(b,m){
return j.call(b,m,b)
}))
},end:function(){
return this.prevObject||this.constructor(null)
},push:Eb,sort:[].sort,splice:[].splice
};
e.fn.init.prototype=e.fn;
e.extend=e.fn.extend=function(){
var j,b,
m,F,d,A,n=arguments[0]||{

},l=1,f=arguments.length,g=!1;
"boolean"==typeof n&&(g=n,n=arguments[1]||{

},l=2);
"object"!=typeof n&&!e.isFunction(n)&&(n={

});
for(f===l&&(n=this,--l);
l<f;
l++)if(null!=(j=arguments[l]))for(b in j)m=n[b],F=j[b],n!==F&&(g&&F&&(e.isPlainObject(F)||(d=e.isArray(F)))?(d?(d=!1,A=m&&e.isArray(m)?m:[]):A=m&&e.isPlainObject(m)?m:{

},n[b]=e.extend(g,A,F)):F!==c&&(n[b]=F));
return n
};
e.extend({
noConflict:function(j){
return b.$===e&&(b.$=Bc),j&&b.jQuery===e&&(b.jQuery=Ac),e
},isReady:!1,readyWait:1,
holdReady:function(j){
j?e.readyWait++:e.ready(!0)
},ready:function(j){
if(!(!0===j?--e.readyWait:e.isReady)){
if(!B.body)return setTimeout(e.ready,1);
e.isReady=!0;
!0!==j&&0<--e.readyWait||(Da.resolveWith(B,[e]),e.fn.trigger&&e(B).trigger("ready").off("ready"))
}
},isFunction:function(j){
return"function"===e.type(j)
},isArray:Array.isArray||function(j){
return"array"===e.type(j)
},isWindow:function(j){
return null!=j&&j==j.window
},isNumeric:function(j){
return!isNaN(parseFloat(j))&&isFinite(j)
},type:function(j){
return null==
j?String(j):Hb[Cc.call(j)]||"object"
},isPlainObject:function(j){
if(!j||"object"!==e.type(j)||j.nodeType||e.isWindow(j))return!1;
try{
if(j.constructor&&!$a.call(j,"constructor")&&!$a.call(j.constructor.prototype,"isPrototypeOf"))return!1
}catch(b){
return!1
}for(var m in j);
return m===c||$a.call(j,m)
},isEmptyObject:function(j){
for(var b in j)return!1;
return!0
},error:function(j){
throw Error(j);

},parseHTML:function(j,b,m){
var c;
return!j||"string"!=typeof j?null:("boolean"==typeof b&&(m=b,b=0),b=b||B,(c=
Gb.exec(j))?[b.createElement(c[1])]:(c=e.buildFragment([j],b,m?null:[]),e.merge([],(c.cacheable?e.clone(c.fragment):c.fragment).childNodes)))
},parseJSON:function(j){
if(!j||"string"!=typeof j)return null;
j=e.trim(j);
if(b.JSON&&b.JSON.parse)return b.JSON.parse(j);
if(Gc.test(j.replace(Ic,"@").replace(Jc,"]").replace(Hc,"")))return(new Function("return "+j))();
e.error("Invalid JSON: "+j)
},parseXML:function(j){
var q,m;
if(!j||"string"!=typeof j)return null;
try{
b.DOMParser?(m=new DOMParser,q=m.parseFromString(j,
"text/xml")):(q=new ActiveXObject("Microsoft.XMLDOM"),q.async="false",q.loadXML(j))
}catch(F){
q=c
}return(!q||!q.documentElement||q.getElementsByTagName("parsererror").length)&&e.error("Invalid XML: "+j),q
},noop:function(){

},globalEval:function(j){
j&&Dc.test(j)&&(b.execScript||function(j){
b.eval.call(b,j)
})(j)
},camelCase:function(j){
return j.replace(Kc,"ms-").replace(Lc,Mc)
},nodeName:function(j,b){
return j.nodeName&&j.nodeName.toLowerCase()===b.toLowerCase()
},each:function(j,b,m){
var F,d=0,A=j.length,
n=A===c||e.isFunction(j);
if(m)if(n)for(F in j){
if(!1===b.apply(j[F],m))break
}else for(;
d<A&&!1!==b.apply(j[d++],m);
);
else if(n)for(F in j){
if(!1===b.call(j[F],F,j[F]))break
}else for(;
d<A&&!1!==b.call(j[d],d,j[d++]);
);
return j
},trim:ab&&!ab.call("\ufeff\u00a0")?function(j){
return null==j?"":ab.call(j)
}:function(j){
return null==j?"":(j+"").replace(Ec,"")
},makeArray:function(j,b){
var m,c=b||[];
return null!=j&&(m=e.type(j),null==j.length||"string"===m||"function"===m||"regexp"===m||e.isWindow(j)?Eb.call(c,
j):e.merge(c,j)),c
},inArray:function(j,b,m){
var c;
if(b){
if(Fb)return Fb.call(b,j,m);
c=b.length;
for(m=m?0>m?Math.max(0,c+m):m:0;
m<c;
m++)if(m in b&&b[m]===j)return m
}return-1
},merge:function(j,b){
var m=b.length,e=j.length,d=0;
if("number"==typeof m)for(;
d<m;
d++)j[e++]=b[d];
else for(;
b[d]!==c;
)j[e++]=b[d++];
return j.length=e,j
},grep:function(j,b,m){
var c,e=[],d=0,n=j.length;
for(m=!!m;
d<n;
d++)c=!!b(j[d],d),m!==c&&e.push(j[d]);
return e
},map:function(j,b,m){
var d,C,A=[],n=0,l=j.length;
if(j instanceof e||
l!==c&&"number"==typeof l&&(0<l&&j[0]&&j[l-1]||0===l||e.isArray(j)))for(;
n<l;
n++)d=b(j[n],n,m),null!=d&&(A[A.length]=d);
else for(C in j)d=b(j[C],C,m),null!=d&&(A[A.length]=d);
return A.concat.apply([],A)
},guid:1,proxy:function(j,b){
var m,d,C;
return"string"==typeof b&&(m=j[b],b=j,j=m),e.isFunction(j)?(d=Z.call(arguments,2),C=function(){
return j.apply(b,d.concat(Z.call(arguments)))
},C.guid=j.guid=j.guid||e.guid++,C):c
},access:function(j,b,m,d,C,A,n){
var l,f=null==m,g=0,r=j.length;
if(m&&"object"==typeof m){
for(g in m)e.access(j,
b,g,m[g],1,A,d);
C=1
}else if(d!==c){
l=n===c&&e.isFunction(d);
f&&(l?(l=b,b=function(j,b,q){
return l.call(e(j),q)
}):(b.call(j,d),b=null));
if(b)for(;
g<r;
g++)b(j[g],m,l?d.call(j[g],g,b(j[g],m)):d,n);
C=1
}return C?j:f?b.call(j):r?b(j[0],m):A
},now:function(){
return(new Date).getTime()
}
});
e.ready.promise=function(j){
if(!Da)if(Da=e.Deferred(),"complete"===B.readyState)setTimeout(e.ready,1);
else if(B.addEventListener)B.addEventListener("DOMContentLoaded",Fa,!1),b.addEventListener("load",e.ready,!1);
else{
B.attachEvent("onreadystatechange",
Fa);
b.attachEvent("onload",e.ready);
var q=!1;
try{
q=null==b.frameElement&&B.documentElement
}catch(m){

}q&&q.doScroll&&function C(){
if(!e.isReady){
try{
q.doScroll("left")
}catch(j){
return setTimeout(C,50)
}e.ready()
}
}()
}return Da.promise(j)
};
e.each("Boolean Number String Function Array Date RegExp Object".split(" "),function(j,b){
Hb["[object "+b+"]"]=b.toLowerCase()
});
Db=e(B);
var Ib={

};
e.Callbacks=function(j){
var b;
if("string"==typeof j){
if(!(b=Ib[j])){
b=j;
var m=Ib[b]={

};
b=(e.each(b.split(fa),function(j,
b){
m[b]=!0
}),m)
}
}else b=e.extend({

},j);
j=b;
var d,C,A,n,l,f,g=[],r=!j.once&&[],s=function(b){
d=j.memory&&b;
C=!0;
f=n||0;
n=0;
l=g.length;
for(A=!0;
g&&f<l;
f++)if(!1===g[f].apply(b[0],b[1])&&j.stopOnFalse){
d=!1;
break
}A=!1;
g&&(r?r.length&&s(r.shift()):d?g=[]:t.disable())
},t={
add:function(){
if(g){
var b=g.length;
(function xc(b){
e.each(b,function(b,q){
var m=e.type(q);
"function"===m&&(!j.unique||!t.has(q))?g.push(q):q&&q.length&&"string"!==m&&xc(q)
})
})(arguments);
A?l=g.length:d&&(n=b,s(d))
}return this
},remove:function(){
return g&&
e.each(arguments,function(j,b){
for(var q;
-1<(q=e.inArray(b,g,q));
)g.splice(q,1),A&&(q<=l&&l--,q<=f&&f--)
}),this
},has:function(j){
return-1<e.inArray(j,g)
},empty:function(){
return g=[],this
},disable:function(){
return g=r=d=c,this
},disabled:function(){
return!g
},lock:function(){
return r=c,d||t.disable(),this
},locked:function(){
return!r
},fireWith:function(j,b){
return b=b||[],b=[j,b.slice?b.slice():b],g&&(!C||r)&&(A?r.push(b):s(b)),this
},fire:function(){
return t.fireWith(this,arguments),this
},fired:function(){
return!!C
}
};

return t
};
e.extend({
Deferred:function(j){
var b=[["resolve","done",e.Callbacks("once memory"),"resolved"],["reject","fail",e.Callbacks("once memory"),"rejected"],["notify","progress",e.Callbacks("memory")]],m="pending",c={
state:function(){
return m
},always:function(){
return d.done(arguments).fail(arguments),this
},then:function(){
var j=arguments;
return e.Deferred(function(m){
e.each(b,function(b,q){
var c=q[0],F=j[b];
d[q[1]](e.isFunction(F)?function(){
var b=F.apply(this,arguments);
b&&e.isFunction(b.promise)?
b.promise().done(m.resolve).fail(m.reject).progress(m.notify):m[c+"With"](this===d?m:this,[b])
}:m[c])
});
j=null
}).promise()
},promise:function(b){
return null!=b?e.extend(b,c):c
}
},d={

};
return c.pipe=c.then,e.each(b,function(j,e){
var l=e[2],f=e[3];
c[e[1]]=l.add;
f&&l.add(function(){
m=f
},b[j^1][2].disable,b[2][2].lock);
d[e[0]]=l.fire;
d[e[0]+"With"]=l.fireWith
}),c.promise(d),j&&j.call(d,d),d
},when:function(b){
var q=0,m=Z.call(arguments),c=m.length,d=1!==c||b&&e.isFunction(b.promise)?c:0,A=1===d?b:e.Deferred(),
n=function(b,j,q){
return function(m){
j[b]=this;
q[b]=1<arguments.length?Z.call(arguments):m;
q===l?A.notifyWith(j,q):--d||A.resolveWith(j,q)
}
},l,f,g;
if(1<c){
l=Array(c);
f=Array(c);
for(g=Array(c);
q<c;
q++)m[q]&&e.isFunction(m[q].promise)?m[q].promise().done(n(q,g,m)).fail(A.reject).progress(n(q,f,l)):--d
}return d||A.resolveWith(g,m),A.promise()
}
});
var Nc=e,bb,O,Ga,ga,Ha,Ia,T,ha,Ja,cb,ua,Jb,I=B.createElement("div");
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
Ha=B.createElement("select");
Ia=Ha.appendChild(B.createElement("option"));
T=I.getElementsByTagName("input")[0];
O={
leadingWhitespace:3===I.firstChild.nodeType,tbody:!I.getElementsByTagName("tbody").length,htmlSerialize:!!I.getElementsByTagName("link").length,style:/top/.test(ga.getAttribute("style")),hrefNormalized:"/a"===ga.getAttribute("href"),opacity:/^0.5/.test(ga.style.opacity),
cssFloat:!!ga.style.cssFloat,checkOn:"on"===T.value,optSelected:Ia.selected,getSetAttribute:"t"!==I.className,enctype:!!B.createElement("form").enctype,html5Clone:"<:nav></:nav>"!==B.createElement("nav").cloneNode(!0).outerHTML,boxModel:"CSS1Compat"===B.compatMode,submitBubbles:!0,changeBubbles:!0,focusinBubbles:!1,deleteExpando:!0,noCloneEvent:!0,inlineBlockNeedsLayout:!1,shrinkWrapBlocks:!1,reliableMarginRight:!0,boxSizingReliable:!0,pixelPosition:!1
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
T=B.createElement("input");
T.value="t";
T.setAttribute("type","radio");
O.radioValue="t"===T.value;
T.setAttribute("checked","checked");
T.setAttribute("name","t");
I.appendChild(T);
ha=B.createDocumentFragment();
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
var j,q,m,c,e=B.getElementsByTagName("body")[0];
e&&(j=B.createElement("div"),j.style.cssText="visibility:hidden;
border:0;
width:0;
height:0;
position:static;
top:0;
margin-top:1px",e.insertBefore(j,e.firstChild),q=B.createElement("div"),
j.appendChild(q),q.innerHTML="<table><tr><td></td><td>t</td></tr></table>",m=q.getElementsByTagName("td"),m[0].style.cssText="padding:0;
margin:0;
border:0;
display:none",ua=0===m[0].offsetHeight,m[0].style.display="",m[1].style.display="none",O.reliableHiddenOffsets=ua&&0===m[0].offsetHeight,q.innerHTML="",q.style.cssText="box-sizing:border-box;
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
4===q.offsetWidth,O.doesNotIncludeMarginInBodyOffset=1!==e.offsetTop,b.getComputedStyle&&(O.pixelPosition="1%"!==(b.getComputedStyle(q,null)||{

}).top,O.boxSizingReliable="4px"===(b.getComputedStyle(q,null)||{
width:"4px"
}).width,c=B.createElement("div"),c.style.cssText=q.style.cssText="padding:0;
margin:0;
border:0;
display:block;
overflow:hidden;
",c.style.marginRight=c.style.width="0",q.style.width="1px",q.appendChild(c),O.reliableMarginRight=!parseFloat((b.getComputedStyle(c,null)||{

}).marginRight)),
"undefined"!=typeof q.style.zoom&&(q.innerHTML="",q.style.cssText="padding:0;
margin:0;
border:0;
display:block;
overflow:hidden;
width:1px;
padding:1px;
display:inline;
zoom:1",O.inlineBlockNeedsLayout=3===q.offsetWidth,q.style.display="block",q.style.overflow="visible",q.innerHTML="<div></div>",q.firstChild.style.width="5px",O.shrinkWrapBlocks=3!==q.offsetWidth,j.style.zoom=1),e.removeChild(j))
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
},data:function(b,q,m,d){
if(e.acceptData(b)){
var C,A,n=e.expando,l="string"==typeof q,f=b.nodeType,g=f?e.cache:b,r=f?b[n]:b[n]&&n;
if(r&&g[r]&&(d||g[r].data)||!(l&&m===c)){
r||(f?b[n]=r=e.deletedIds.pop()||e.guid++:r=n);
g[r]||(g[r]={

},
f||(g[r].toJSON=e.noop));
if("object"==typeof q||"function"==typeof q)d?g[r]=e.extend(g[r],q):g[r].data=e.extend(g[r].data,q);
return C=g[r],d||(C.data||(C.data={

}),C=C.data),m!==c&&(C[e.camelCase(q)]=m),l?(A=C[q],null==A&&(A=C[e.camelCase(q)])):A=C,A
}
}
},removeData:function(b,q,m){
if(e.acceptData(b)){
var c,d,l,n=b.nodeType,g=n?e.cache:b,r=n?b[e.expando]:e.expando;
if(g[r]){
if(q&&(c=m?g[r]:g[r].data)){
e.isArray(q)||(q in c?q=[q]:(q=e.camelCase(q),q in c?q=[q]:q=q.split(" ")));
d=0;
for(l=q.length;
d<l;
d++)delete c[q[d]];

if(!(m?f:e.isEmptyObject)(c))return
}if(m||!(delete g[r].data,!f(g[r])))n?e.cleanData([b],!0):e.support.deleteExpando||g!=g.window?delete g[r]:g[r]=null
}
}
},_data:function(b,q,c){
return e.data(b,q,c,!0)
},acceptData:function(b){
var q=b.nodeName&&e.noData[b.nodeName.toLowerCase()];
return!q||!0!==q&&b.getAttribute("classid")===q
}
});
e.fn.extend({
data:function(b,q){
var m,F,C,l,n,f=this[0],g=0,r=null;
if(b===c){
if(this.length&&(r=e.data(f),1===f.nodeType&&!e._data(f,"parsedAttrs"))){
C=f.attributes;
for(n=C.length;
g<
n;
g++)l=C[g].name,l.indexOf("data-")||(l=e.camelCase(l.substring(5)),d(f,l,r[l]));
e._data(f,"parsedAttrs",!0)
}return r
}return"object"==typeof b?this.each(function(){
e.data(this,b)
}):(m=b.split(".",2),m[1]=m[1]?"."+m[1]:"",F=m[1]+"!",e.access(this,function(q){
if(q===c)return r=this.triggerHandler("getData"+F,[m[0]]),r===c&&f&&(r=e.data(f,b),r=d(f,b,r)),r===c&&m[1]?this.data(m[0]):r;
m[1]=q;
this.each(function(){
var c=e(this);
c.triggerHandler("setData"+F,m);
e.data(this,b,q);
c.triggerHandler("changeData"+
F,m)
})
},null,q,1<arguments.length,null,!1))
},removeData:function(b){
return this.each(function(){
e.removeData(this,b)
})
}
});
e.extend({
queue:function(b,q,c){
var d;
if(b)return q=(q||"fx")+"queue",d=e._data(b,q),c&&(!d||e.isArray(c)?d=e._data(b,q,e.makeArray(c)):d.push(c)),d||[]
},dequeue:function(b,q){
q=q||"fx";
var c=e.queue(b,q),d=c.length,C=c.shift(),l=e._queueHooks(b,q),n=function(){
e.dequeue(b,q)
};
"inprogress"===C&&(C=c.shift(),d--);
C&&("fx"===q&&c.unshift("inprogress"),delete l.stop,C.call(b,n,l));

!d&&l&&l.empty.fire()
},_queueHooks:function(b,q){
var c=q+"queueHooks";
return e._data(b,c)||e._data(b,c,{
empty:e.Callbacks("once memory").add(function(){
e.removeData(b,q+"queue",!0);
e.removeData(b,c,!0)
})
})
}
});
e.fn.extend({
queue:function(b,q){
var m=2;
return"string"!=typeof b&&(q=b,b="fx",m--),arguments.length<m?e.queue(this[0],b):q===c?this:this.each(function(){
var c=e.queue(this,b,q);
e._queueHooks(this,b);
"fx"===b&&"inprogress"!==c[0]&&e.dequeue(this,b)
})
},dequeue:function(b){
return this.each(function(){
e.dequeue(this,
b)
})
},delay:function(b,q){
return b=e.fx?e.fx.speeds[b]||b:b,q=q||"fx",this.queue(q,function(q,c){
var e=setTimeout(q,b);
c.stop=function(){
clearTimeout(e)
}
})
},clearQueue:function(b){
return this.queue(b||"fx",[])
},promise:function(b,q){
var m,d=1,C=e.Deferred(),l=this,n=this.length,f=function(){
--d||C.resolveWith(l,[l])
};
"string"!=typeof b&&(q=b,b=c);
for(b=b||"fx";
n--;
)(m=e._data(l[n],b+"queueHooks"))&&m.empty&&(d++,m.empty.add(f));
return f(),C.promise(q)
}
});
var ba,Kb,Lb,Mb=/[\t\r\n]/g,Oc=/\r/g,Pc=/^(?:button|input)$/i,
Qc=/^(?:button|input|object|select|textarea)$/i,Rc=/^a(?:rea|)$/i,Nb=/^(?:autofocus|autoplay|async|checked|controls|defer|disabled|hidden|loop|multiple|open|readonly|required|scoped|selected)$/i,Ob=e.support.getSetAttribute;
e.fn.extend({
attr:function(b,q){
return e.access(this,e.attr,b,q,1<arguments.length)
},removeAttr:function(b){
return this.each(function(){
e.removeAttr(this,b)
})
},prop:function(b,q){
return e.access(this,e.prop,b,q,1<arguments.length)
},removeProp:function(b){
return b=e.propFix[b]||
b,this.each(function(){
try{
this[b]=c,delete this[b]
}catch(q){

}
})
},addClass:function(b){
var q,c,d,C,l,n,f;
if(e.isFunction(b))return this.each(function(q){
e(this).addClass(b.call(this,q,this.className))
});
if(b&&"string"==typeof b){
q=b.split(fa);
c=0;
for(d=this.length;
c<d;
c++)if(C=this[c],1===C.nodeType)if(!C.className&&1===q.length)C.className=b;
else{
l=" "+C.className+" ";
n=0;
for(f=q.length;
n<f;
n++)0>l.indexOf(" "+q[n]+" ")&&(l+=q[n]+" ");
C.className=e.trim(l)
}
}return this
},removeClass:function(b){
var q,
m,d,l,f,n,g;
if(e.isFunction(b))return this.each(function(q){
e(this).removeClass(b.call(this,q,this.className))
});
if(b&&"string"==typeof b||b===c){
q=(b||"").split(fa);
n=0;
for(g=this.length;
n<g;
n++)if(d=this[n],1===d.nodeType&&d.className){
m=(" "+d.className+" ").replace(Mb," ");
l=0;
for(f=q.length;
l<f;
l++)for(;
0<=m.indexOf(" "+q[l]+" ");
)m=m.replace(" "+q[l]+" "," ");
d.className=b?e.trim(m):""
}
}return this
},toggleClass:function(b,q){
var c=typeof b,d="boolean"==typeof q;
return e.isFunction(b)?this.each(function(c){
e(this).toggleClass(b.call(this,
c,this.className,q),q)
}):this.each(function(){
if("string"===c)for(var l,f=0,n=e(this),g=q,r=b.split(fa);
l=r[f++];
)g=d?g:!n.hasClass(l),n[g?"addClass":"removeClass"](l);
else if("undefined"===c||"boolean"===c)this.className&&e._data(this,"__className__",this.className),this.className=this.className||!1===b?"":e._data(this,"__className__")||""
})
},hasClass:function(b){
b=" "+b+" ";
for(var q=0,c=this.length;
q<c;
q++)if(1===this[q].nodeType&&0<=(" "+this[q].className+" ").replace(Mb," ").indexOf(b))return!0;

return!1
},val:function(b){
var q,m,d,l=this[0];
if(arguments.length)return d=e.isFunction(b),this.each(function(m){
var n,l=e(this);
if(1===this.nodeType&&(d?n=b.call(this,m,l.val()):n=b,null==n?n="":"number"==typeof n?n+="":e.isArray(n)&&(n=e.map(n,function(b){
return null==b?"":b+""
})),q=e.valHooks[this.type]||e.valHooks[this.nodeName.toLowerCase()],!q||!("set"in q)||q.set(this,n,"value")===c))this.value=n
});
if(l)return q=e.valHooks[l.type]||e.valHooks[l.nodeName.toLowerCase()],q&&"get"in q&&(m=q.get(l,
"value"))!==c?m:(m=l.value,"string"==typeof m?m.replace(Oc,""):null==m?"":m)
}
});
e.extend({
valHooks:{
option:{
get:function(b){
var q=b.attributes.value;
return!q||q.specified?b.value:b.text
}
},select:{
get:function(b){
var q,c,d=b.selectedIndex,l=[],f=b.options,n="select-one"===b.type;
if(0>d)return null;
b=n?d:0;
for(c=n?d+1:f.length;
b<c;
b++)if(q=f[b],q.selected&&(e.support.optDisabled?!q.disabled:null===q.getAttribute("disabled"))&&(!q.parentNode.disabled||!e.nodeName(q.parentNode,"optgroup"))){
q=e(q).val();

if(n)return q;
l.push(q)
}return n&&!l.length&&f.length?e(f[d]).val():l
},set:function(b,q){
var c=e.makeArray(q);
return e(b).find("option").each(function(){
this.selected=0<=e.inArray(e(this).val(),c)
}),c.length||(b.selectedIndex=-1),c
}
}
},attrFn:{

},attr:function(b,q,m,d){
var l,f,n=b.nodeType;
if(b&&!(3===n||8===n||2===n)){
if(d&&e.isFunction(e.fn[q]))return e(b)[q](m);
if("undefined"==typeof b.getAttribute)return e.prop(b,q,m);
(d=1!==n||!e.isXMLDoc(b))&&(q=q.toLowerCase(),f=e.attrHooks[q]||(Nb.test(q)?Kb:
ba));
if(m!==c){
if(null===m){
e.removeAttr(b,q);
return
}return f&&"set"in f&&d&&(l=f.set(b,m,q))!==c?l:(b.setAttribute(q,m+""),m)
}return f&&"get"in f&&d&&null!==(l=f.get(b,q))?l:(l=b.getAttribute(q),null===l?c:l)
}
},removeAttr:function(b,q){
var c,d,l,f,n=0;
if(q&&1===b.nodeType)for(d=q.split(fa);
n<d.length;
n++)(l=d[n])&&(c=e.propFix[l]||l,f=Nb.test(l),f||e.attr(b,l,""),b.removeAttribute(Ob?l:c),f&&c in b&&(b[c]=!1))
},attrHooks:{
type:{
set:function(b,q){
if(Pc.test(b.nodeName)&&b.parentNode)e.error("type property can't be changed");

else if(!e.support.radioValue&&"radio"===q&&e.nodeName(b,"input")){
var c=b.value;
return b.setAttribute("type",q),c&&(b.value=c),q
}
}
},value:{
get:function(b,q){
return ba&&e.nodeName(b,"button")?ba.get(b,q):q in b?b.value:null
},set:function(b,q,c){
if(ba&&e.nodeName(b,"button"))return ba.set(b,q,c);
b.value=q
}
}
},propFix:{
tabindex:"tabIndex",readonly:"readOnly","for":"htmlFor","class":"className",maxlength:"maxLength",cellspacing:"cellSpacing",cellpadding:"cellPadding",rowspan:"rowSpan",colspan:"colSpan",
usemap:"useMap",frameborder:"frameBorder",contenteditable:"contentEditable"
},prop:function(b,q,m){
var d,l,f,n=b.nodeType;
if(b&&!(3===n||8===n||2===n))return f=1!==n||!e.isXMLDoc(b),f&&(q=e.propFix[q]||q,l=e.propHooks[q]),m!==c?l&&"set"in l&&(d=l.set(b,m,q))!==c?d:b[q]=m:l&&"get"in l&&null!==(d=l.get(b,q))?d:b[q]
},propHooks:{
tabIndex:{
get:function(b){
var q=b.getAttributeNode("tabindex");
return q&&q.specified?parseInt(q.value,10):Qc.test(b.nodeName)||Rc.test(b.nodeName)&&b.href?0:c
}
}
}
});
Kb={
get:function(b,
q){
var m,d=e.prop(b,q);
return!0===d||"boolean"!=typeof d&&(m=b.getAttributeNode(q))&&!1!==m.nodeValue?q.toLowerCase():c
},set:function(b,q,c){
var d;
return!1===q?e.removeAttr(b,c):(d=e.propFix[c]||c,d in b&&(b[d]=!0),b.setAttribute(c,c.toLowerCase())),c
}
};
Ob||(Lb={
name:!0,id:!0,coords:!0
},ba=e.valHooks.button={
get:function(b,q){
var m;
return m=b.getAttributeNode(q),m&&(Lb[q]?""!==m.value:m.specified)?m.value:c
},set:function(b,c,m){
var e=b.getAttributeNode(m);
return e||(e=B.createAttribute(m),b.setAttributeNode(e)),
e.value=c+""
}
},e.each(["width","height"],function(b,c){
e.attrHooks[c]=e.extend(e.attrHooks[c],{
set:function(b,j){
if(""===j)return b.setAttribute(c,"auto"),j
}
})
}),e.attrHooks.contenteditable={
get:ba.get,set:function(b,c,m){
""===c&&(c="false");
ba.set(b,c,m)
}
});
e.support.hrefNormalized||e.each(["href","src","width","height"],function(b,q){
e.attrHooks[q]=e.extend(e.attrHooks[q],{
get:function(b){
b=b.getAttribute(q,2);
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
add:function(b,q,m,d,l){
var f,n,g,r,s,t,p,x,v;
if(!(3===b.nodeType||8===b.nodeType||!q||!m||!(f=e._data(b)))){
m.handler&&(p=m,m=p.handler,l=p.selector);

m.guid||(m.guid=e.guid++);
(g=f.events)||(f.events=g={

});
(n=f.handle)||(f.handle=n=function(b){
return"undefined"!=typeof e&&(!b||e.event.triggered!==b.type)?e.event.dispatch.apply(n.elem,arguments):c
},n.elem=b);
q=e.trim(Rb(q)).split(" ");
for(f=0;
f<q.length;
f++){
r=Pb.exec(q[f])||[];
s=r[1];
t=(r[2]||"").split(".").sort();
v=e.event.special[s]||{

};
s=(l?v.delegateType:v.bindType)||s;
v=e.event.special[s]||{

};
r=e.extend({
type:s,origType:r[1],data:d,handler:m,guid:m.guid,selector:l,needsContext:l&&e.expr.match.needsContext.test(l),
namespace:t.join(".")
},p);
x=g[s];
if(!x&&(x=g[s]=[],x.delegateCount=0,!v.setup||!1===v.setup.call(b,d,t,n)))b.addEventListener?b.addEventListener(s,n,!1):b.attachEvent&&b.attachEvent("on"+s,n);
v.add&&(v.add.call(b,r),r.handler.guid||(r.handler.guid=m.guid));
l?x.splice(x.delegateCount++,0,r):x.push(r);
e.event.global[s]=!0
}b=null
}
},global:{

},remove:function(b,c,m,d,l){
var f,n,g,r,s,t,p,x,v,y,u=e.hasData(b)&&e._data(b);
if(u&&(p=u.events)){
c=e.trim(Rb(c||"")).split(" ");
for(f=0;
f<c.length;
f++)if(n=Pb.exec(c[f])||
[],g=r=n[1],n=n[2],g){
x=e.event.special[g]||{

};
g=(d?x.delegateType:x.bindType)||g;
v=p[g]||[];
s=v.length;
n=n?RegExp("(^|\\.)"+n.split(".").sort().join("\\.(?:.*\\.|)")+"(\\.|$)"):null;
for(t=0;
t<v.length;
t++)y=v[t],(l||r===y.origType)&&(!m||m.guid===y.guid)&&(!n||n.test(y.namespace))&&(!d||d===y.selector||"**"===d&&y.selector)&&(v.splice(t--,1),y.selector&&v.delegateCount--,x.remove&&x.remove.call(b,y));
0===v.length&&s!==v.length&&((!x.teardown||!1===x.teardown.call(b,n,u.handle))&&e.removeEvent(b,
g,u.handle),delete p[g])
}else for(g in p)e.event.remove(b,g+c[f],m,d,!0);
e.isEmptyObject(p)&&(delete u.handle,e.removeData(b,"events",!0))
}
},customEvent:{
getData:!0,setData:!0,changeData:!0
},trigger:function(j,q,m,d){
if(!m||3!==m.nodeType&&8!==m.nodeType){
var l,f,n,g,r,s,t,p=j.type||j;
g=[];
if(!Qb.test(p+e.event.triggered)&&(0<=p.indexOf("!")&&(p=p.slice(0,-1),l=!0),0<=p.indexOf(".")&&(g=p.split("."),p=g.shift(),g.sort()),m&&!e.event.customEvent[p]||e.event.global[p]))if(j="object"==typeof j?j[e.expando]?
j:new e.Event(p,j):new e.Event(p),j.type=p,j.isTrigger=!0,j.exclusive=l,j.namespace=g.join("."),j.namespace_re=j.namespace?RegExp("(^|\\.)"+g.join("\\.(?:.*\\.|)")+"(\\.|$)"):null,g=0>p.indexOf(":")?"on"+p:"",m){
if(j.result=c,j.target||(j.target=m),q=null!=q?e.makeArray(q):[],q.unshift(j),r=e.event.special[p]||{

},!(r.trigger&&!1===r.trigger.apply(m,q))){
t=[[m,r.bindType||p]];
if(!d&&!r.noBubble&&!e.isWindow(m)){
f=r.delegateType||p;
l=Qb.test(f+p)?m:m.parentNode;
for(n=m;
l;
l=l.parentNode)t.push([l,f]),
n=l;
n===(m.ownerDocument||B)&&t.push([n.defaultView||n.parentWindow||b,f])
}for(f=0;
f<t.length&&!j.isPropagationStopped();
f++)l=t[f][0],j.type=t[f][1],(s=(e._data(l,"events")||{

})[j.type]&&e._data(l,"handle"))&&s.apply(l,q),(s=g&&l[g])&&e.acceptData(l)&&s.apply&&!1===s.apply(l,q)&&j.preventDefault();
return j.type=p,!d&&!j.isDefaultPrevented()&&(!r._default||!1===r._default.apply(m.ownerDocument,q))&&("click"!==p||!e.nodeName(m,"a"))&&e.acceptData(m)&&g&&m[p]&&("focus"!==p&&"blur"!==p||0!==j.target.offsetWidth)&&
!e.isWindow(m)&&(n=m[g],n&&(m[g]=null),e.event.triggered=p,m[p](),e.event.triggered=c,n&&(m[g]=n)),j.result
}
}else for(f in m=e.cache,m)m[f].events&&m[f].events[p]&&e.event.trigger(j,q,m[f].handle.elem,!0)
}
},dispatch:function(j){
j=e.event.fix(j||b.event);
var q,m,d,l,f,n,g=(e._data(this,"events")||{

})[j.type]||[],r=g.delegateCount,s=Z.call(arguments),p=!j.exclusive&&!j.namespace,t=e.event.special[j.type]||{

},x=[];
s[0]=j;
j.delegateTarget=this;
if(!(t.preDispatch&&!1===t.preDispatch.call(this,j))){
if(r&&
(!j.button||"click"!==j.type))for(m=j.target;
m!=this;
m=m.parentNode||this)if(!0!==m.disabled||"click"!==j.type){
l={

};
f=[];
for(q=0;
q<r;
q++)d=g[q],n=d.selector,l[n]===c&&(l[n]=d.needsContext?0<=e(n,this).index(m):e.find(n,this,null,[m]).length),l[n]&&f.push(d);
f.length&&x.push({
elem:m,matches:f
})
}g.length>r&&x.push({
elem:this,matches:g.slice(r)
});
for(q=0;
q<x.length&&!j.isPropagationStopped();
q++){
l=x[q];
j.currentTarget=l.elem;
for(m=0;
m<l.matches.length&&!j.isImmediatePropagationStopped();
m++)if(d=l.matches[m],
p||!j.namespace&&!d.namespace||j.namespace_re&&j.namespace_re.test(d.namespace))j.data=d.data,j.handleObj=d,d=((e.event.special[d.origType]||{

}).handle||d.handler).apply(l.elem,s),d!==c&&(j.result=d,!1===d&&(j.preventDefault(),j.stopPropagation()))
}return t.postDispatch&&t.postDispatch.call(this,j),j.result
}
},props:"attrChange attrName relatedNode srcElement altKey bubbles cancelable ctrlKey currentTarget eventPhase metaKey relatedTarget shiftKey target timeStamp view which".split(" "),fixHooks:{

},
keyHooks:{
props:["char","charCode","key","keyCode"],filter:function(b,c){
return null==b.which&&(b.which=null!=c.charCode?c.charCode:c.keyCode),b
}
},mouseHooks:{
props:"button buttons clientX clientY fromElement offsetX offsetY pageX pageY screenX screenY toElement".split(" "),filter:function(b,q){
var m,e,d,l=q.button,n=q.fromElement;
return null==b.pageX&&null!=q.clientX&&(m=b.target.ownerDocument||B,e=m.documentElement,d=m.body,b.pageX=q.clientX+(e&&e.scrollLeft||d&&d.scrollLeft||0)-(e&&e.clientLeft||
d&&d.clientLeft||0),b.pageY=q.clientY+(e&&e.scrollTop||d&&d.scrollTop||0)-(e&&e.clientTop||d&&d.clientTop||0)),!b.relatedTarget&&n&&(b.relatedTarget=n===b.target?q.toElement:n),!b.which&&l!==c&&(b.which=l&1?1:l&2?3:l&4?2:0),b
}
},fix:function(b){
if(b[e.expando])return b;
var c,m,d=b,l=e.event.fixHooks[b.type]||{

},f=l.props?this.props.concat(l.props):this.props;
b=e.Event(d);
for(c=f.length;
c;
)m=f[--c],b[m]=d[m];
return b.target||(b.target=d.srcElement||B),3===b.target.nodeType&&(b.target=b.target.parentNode),
b.metaKey=!!b.metaKey,l.filter?l.filter(b,d):b
},special:{
load:{
noBubble:!0
},focus:{
delegateType:"focusin"
},blur:{
delegateType:"focusout"
},beforeunload:{
setup:function(b,c,m){
e.isWindow(this)&&(this.onbeforeunload=m)
},teardown:function(b,c){
this.onbeforeunload===c&&(this.onbeforeunload=null)
}
}
},simulate:function(b,c,m,d){
b=e.extend(new e.Event,m,{
type:b,isSimulated:!0,originalEvent:{

}
});
d?e.event.trigger(b,null,c):e.event.dispatch.call(c,b);
b.isDefaultPrevented()&&m.preventDefault()
}
};
e.event.handle=
e.event.dispatch;
e.removeEvent=B.removeEventListener?function(b,c,m){
b.removeEventListener&&b.removeEventListener(c,m,!1)
}:function(b,c,m){
c="on"+c;
b.detachEvent&&("undefined"==typeof b[c]&&(b[c]=null),b.detachEvent(c,m))
};
e.Event=function(b,c){
if(this instanceof e.Event)b&&b.type?(this.originalEvent=b,this.type=b.type,this.isDefaultPrevented=b.defaultPrevented||!1===b.returnValue||b.getPreventDefault&&b.getPreventDefault()?p:g):this.type=b,c&&e.extend(this,c),this.timeStamp=b&&b.timeStamp||e.now(),
this[e.expando]=!0;
else return new e.Event(b,c)
};
e.Event.prototype={
preventDefault:function(){
this.isDefaultPrevented=p;
var b=this.originalEvent;
b&&(b.preventDefault?b.preventDefault():b.returnValue=!1)
},stopPropagation:function(){
this.isPropagationStopped=p;
var b=this.originalEvent;
b&&(b.stopPropagation&&b.stopPropagation(),b.cancelBubble=!0)
},stopImmediatePropagation:function(){
this.isImmediatePropagationStopped=p;
this.stopPropagation()
},isDefaultPrevented:g,isPropagationStopped:g,isImmediatePropagationStopped:g
};

e.each({
mouseenter:"mouseover",mouseleave:"mouseout"
},function(b,c){
e.event.special[b]={
delegateType:c,bindType:c,handle:function(b){
var j,d=b.relatedTarget,l=b.handleObj;
if(!d||d!==this&&!e.contains(this,d))b.type=l.origType,j=l.handler.apply(this,arguments),b.type=c;
return j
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
var m=0,d=function(b){
e.event.simulate(c,b.target,e.event.fix(b),!0)
};
e.event.special[c]=
{
setup:function(){
0===m++&&B.addEventListener(b,d,!0)
},teardown:function(){
0===--m&&B.removeEventListener(b,d,!0)
}
}
});
e.fn.extend({
on:function(b,q,m,d,l){
var f,n;
if("object"==typeof b){
"string"!=typeof q&&(m=m||q,q=c);
for(n in b)this.on(n,q,m,b[n],l);
return this
}null==m&&null==d?(d=q,m=q=c):null==d&&("string"==typeof q?(d=m,m=c):(d=m,m=q,q=c));
if(!1===d)d=g;
else if(!d)return this;
return 1===l&&(f=d,d=function(b){
return e().off(b),f.apply(this,arguments)
},d.guid=f.guid||(f.guid=e.guid++)),this.each(function(){
e.event.add(this,
b,d,m,q)
})
},one:function(b,c,m,e){
return this.on(b,c,m,e,1)
},off:function(b,q,m){
var d,l;
if(b&&b.preventDefault&&b.handleObj)return d=b.handleObj,e(b.delegateTarget).off(d.namespace?d.origType+"."+d.namespace:d.origType,d.selector,d.handler),this;
if("object"==typeof b){
for(l in b)this.off(l,q,b[l]);
return this
}if(!1===q||"function"==typeof q)m=q,q=c;
return!1===m&&(m=g),this.each(function(){
e.event.remove(this,b,m,q)
})
},bind:function(b,c,m){
return this.on(b,null,c,m)
},unbind:function(b,c){
return this.off(b,
null,c)
},live:function(b,c,m){
return e(this.context).on(b,this.selector,c,m),this
},die:function(b,c){
return e(this.context).off(b,this.selector||"**",c),this
},delegate:function(b,c,m,e){
return this.on(c,b,m,e)
},undelegate:function(b,c,m){
return 1===arguments.length?this.off(b,"**"):this.off(c,b||"**",m)
},trigger:function(b,c){
return this.each(function(){
e.event.trigger(b,c,this)
})
},triggerHandler:function(b,c){
if(this[0])return e.event.trigger(b,c,this[0],!0)
},toggle:function(b){
var c=arguments,m=
b.guid||e.guid++,d=0,l=function(m){
var l=(e._data(this,"lastToggle"+b.guid)||0)%d;
return e._data(this,"lastToggle"+b.guid,l+1),m.preventDefault(),c[l].apply(this,arguments)||!1
};
for(l.guid=m;
d<c.length;
)c[d++].guid=m;
return this.click(l)
},hover:function(b,c){
return this.mouseenter(b).mouseleave(c||b)
}
});
e.each("blur focus focusin focusout load resize scroll unload click dblclick mousedown mouseup mousemove mouseover mouseout mouseenter mouseleave change select submit keydown keypress keyup error contextmenu".split(" "),
function(b,c){
e.fn[c]=function(b,j){
return null==j&&(j=b,b=null),0<arguments.length?this.on(c,null,b,j):this.trigger(c)
};
Tc.test(c)&&(e.event.fixHooks[c]=e.event.keyHooks);
Uc.test(c)&&(e.event.fixHooks[c]=e.event.mouseHooks)
});
var Vc=b,E=function(b,c,m,e){
m=m||[];
c=c||W;
var d,l,n,f,g=c.nodeType;
if(!b||"string"!=typeof b)return m;
if(1!==g&&9!==g)return[];
n=Ka(c);
if(!n&&!e&&(d=Wc.exec(b)))if(f=d[1])if(9===g){
l=c.getElementById(f);
if(!l||!l.parentNode)return m;
if(l.id===f)return m.push(l),m
}else{
if(c.ownerDocument&&
(l=c.ownerDocument.getElementById(f))&&Sb(c,l)&&l.id===f)return m.push(l),m
}else{
if(d[2])return oa.apply(m,pa.call(c.getElementsByTagName(b),0)),m;
if((f=d[3])&&Tb&&c.getElementsByClassName)return oa.apply(m,pa.call(c.getElementsByClassName(f),0)),m
}return eb(b.replace(La,"$1"),c,m,e,n)
},va=function(b){
return function(c){
return"input"===c.nodeName.toLowerCase()&&c.type===b
}
},Ub=function(b){
return function(c){
var m=c.nodeName.toLowerCase();
return("input"===m||"button"===m)&&c.type===b
}
},ia=function(b){
return X(function(c){
return c=
+c,X(function(m,e){
for(var d,l=b([],m.length,c),n=l.length;
n--;
)m[d=l[n]]&&(m[d]=!(e[d]=m[d]))
})
})
},Ma=function(b,c,m){
if(b===c)return m;
for(b=b.nextSibling;
b;
){
if(b===c)return-1;
b=b.nextSibling
}return 1
},Oa=function(b,c){
var m,e,d,l,n,f,g;
if(n=Vb[N][b])return c?0:n.slice(0);
n=b;
f=[];
for(g=G.preFilter;
n;
){
if(!m||(e=Xc.exec(n)))e&&(n=n.slice(e[0].length)),f.push(d=[]);
m=!1;
if(e=Yc.exec(n))d.push(m=new Wb(e.shift())),n=n.slice(m.length),m.type=e[0].replace(La," ");
for(l in G.filter)(e=Na[l].exec(n))&&
(!g[l]||(e=g[l](e,W,!0)))&&(d.push(m=new Wb(e.shift())),n=n.slice(m.length),m.type=l,m.matches=e);
if(!m)break
}return c?n.length:n?E.error(b):Vb(b,f).slice(0)
},gb=function(b,c,m){
var e=c.dir,d=m&&"parentNode"===c.dir,l=Zc++;
return c.first?function(c,m,q){
for(;
c=c[e];
)if(d||1===c.nodeType)return b(c,m,q)
}:function(c,m,q){
if(q)for(;
c=c[e];
){
if((d||1===c.nodeType)&&b(c,m,q))return c
}else for(var f,g=wa+" "+l+" ",r=g+fb;
c=c[e];
)if(d||1===c.nodeType){
if((f=c[N])===r)return c.sizset;
if("string"==typeof f&&
0===f.indexOf(g)){
if(c.sizset)return c
}else{
c[N]=r;
if(b(c,m,q))return c.sizset=!0,c;
c.sizset=!1
}
}
}
},hb=function(b){
return 1<b.length?function(c,m,e){
for(var d=b.length;
d--;
)if(!b[d](c,m,e))return!1;
return!0
}:b[0]
},Pa=function(b,c,m,e,d){
for(var l,f=[],g=0,r=b.length,s=null!=c;
g<r;
g++)if(l=b[g])if(!m||m(l,e,d))f.push(l),s&&c.push(g);
return f
},ib=function(b,c,m,e,d,l){
return e&&!e[N]&&(e=ib(e)),d&&!d[N]&&(d=ib(d,l)),X(function(l,f,g,r){
if(!l||!d){
var A,s,p=[],t=[],x=f.length;
if(!(s=l)){
s=c||"*";
var v=
g.nodeType?[g]:g,y=[];
A=0;
for(var u=v.length;
A<u;
A++)E(s,v[A],y,l);
s=y
}v=b&&(l||!c)?Pa(s,p,b,g,r):s;
y=m?d||(l?b:x||e)?[]:f:v;
m&&m(v,y,g,r);
if(e){
s=Pa(y,t);
e(s,[],g,r);
for(g=s.length;
g--;
)if(A=s[g])y[t[g]]=!(v[t[g]]=A)
}if(l)for(g=b&&y.length;
g--;
){
if(A=y[g])l[p[g]]=!(f[p[g]]=A)
}else y=Pa(y===f?y.splice(x,y.length):y),d?d(null,f,y,r):oa.apply(f,y)
}
})
},jb=function(b){
var c,m,e,d=b.length,l=G.relative[b[0].type];
m=l||G.relative[" "];
for(var f=l?1:0,g=gb(function(b){
return b===c
},m,!0),r=gb(function(b){
return-1<
Xb.call(c,b)
},m,!0),s=[function(b,j,e){
return!l&&(e||j!==Qa)||((c=j).nodeType?g(b,j,e):r(b,j,e))
}];
f<d;
f++)if(m=G.relative[b[f].type])s=[gb(hb(s),m)];
else{
m=G.filter[b[f].type].apply(null,b[f].matches);
if(m[N]){
for(e=++f;
e<d&&!G.relative[b[e].type];
e++);
return ib(1<f&&hb(s),1<f&&b.slice(0,f-1).join("").replace(La,"$1"),m,f<e&&jb(b.slice(f,e)),e<d&&jb(b=b.slice(e)),e<d&&b.join(""))
}s.push(m)
}return hb(s)
},eb=function(b,c,e,d,l){
var f,n,g,r,s=Oa(b);
if(!d&&1===s.length){
n=s[0]=s[0].slice(0);
if(2<n.length&&
"ID"===(g=n[0]).type&&9===c.nodeType&&!l&&G.relative[n[1].type]){
c=G.find.ID(g.matches[0].replace(ja,""),c,l)[0];
if(!c)return e;
b=b.slice(n.shift().length)
}for(f=Na.POS.test(b)?-1:n.length-1;
0<=f;
f--){
g=n[f];
if(G.relative[r=g.type])break;
if(r=G.find[r])if(d=r(g.matches[0].replace(ja,""),kb.test(n[0].type)&&c.parentNode||c,l)){
n.splice(f,1);
b=d.length&&n.join("");
if(!b)return oa.apply(e,pa.call(d,0)),e;
break
}
}
}return lb(b,s)(d,c,l,e,kb.test(b)),e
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
}E.matches=function(b,c){
return E(b,null,null,c)
};
E.matchesSelector=function(b,c){
return 0<E(c,null,null,[b]).length
};
Ra=E.getText=function(b){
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
Ka=E.isXML=function(b){
return(b=b&&(b.ownerDocument||b).documentElement)?"HTML"!==b.nodeName:!1
};
Sb=E.contains=V.contains?function(b,c){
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
E.attr=function(b,c){
var e,d=Ka(b);
return d||(c=c.toLowerCase()),(e=G.attrHandle[c])?e(b):d||fd?b.getAttribute(c):(e=b.getAttributeNode(c),e?"boolean"==typeof b[c]?b[c]?c:null:e.specified?e.value:null:null)
};
G=E.selectors={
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
return b[1]=b[1].toLowerCase(),"nth"===b[1]?(b[2]||E.error(b[0]),b[3]=+(b[3]?b[4]+(b[5]||1):
2*("even"===b[2]||"odd"===b[2])),b[4]=+(b[6]+b[7]||"odd"===b[2])):b[2]&&E.error(b[0]),b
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
d=E.attr(d,b);
return null==d?"!="===c:c?(d+="","="===
c?d===e:"!="===c?d!==e:"^="===c?e&&0===d.indexOf(e):"*="===c?e&&-1<d.indexOf(e):"$="===c?e&&d.substr(d.length-e.length)===e:"~="===c?-1<(" "+d+" ").indexOf(e):"|="===c?d===e||d.substr(0,e.length+1)===e+"-":!1):!0
}
},CHILD:function(b,c,e,d){
return"nth"===b?function(b){
var c,j;
c=b.parentNode;
if(1===e&&0===d)return!0;
if(c){
j=0;
for(c=c.firstChild;
c&&!(1===c.nodeType&&(j++,b===c));
c=c.nextSibling);

}return j-=d,j===e||0===j%e&&0<=j/e
}:function(c){
var e=c;
switch(b){
case "only":case "first":for(;
e=e.previousSibling;
)if(1===
e.nodeType)return!1;
if("first"===b)return!0;
e=c;
case "last":for(;
e=e.nextSibling;
)if(1===e.nodeType)return!1;
return!0
}
}
},PSEUDO:function(b,c){
var e,d=G.pseudos[b]||G.setFilters[b.toLowerCase()]||E.error("unsupported pseudo: "+b);
return d[N]?d(c):1<d.length?(e=[b,b,"",c],G.setFilters.hasOwnProperty(b.toLowerCase())?X(function(b,j){
for(var e,m=d(b,c),l=m.length;
l--;
)e=Xb.call(b,m[l]),b[e]=!(j[e]=m[l])
}):function(b){
return d(b,0,e)
}):d
}
},pseudos:{
not:X(function(b){
var c=[],e=[],d=lb(b.replace(La,"$1"));

return d[N]?X(function(b,c,j,e){
e=d(b,null,e,[]);
for(var m=b.length;
m--;
)if(j=e[m])b[m]=!(c[m]=j)
}):function(b,j,l){
return c[0]=b,d(c,null,l,e),!e.pop()
}
}),has:X(function(b){
return function(c){
return 0<E(b,c).length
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
var n=e;
if(e===d)return Ma(b,c);
if(!e)return-1;
if(!d)return 1;
for(;
n;
)l.unshift(n),n=n.parentNode;
for(n=d;
n;
)f.unshift(n),n=n.parentNode;
e=l.length;
d=f.length;
for(n=0;
n<e&&n<d;
n++)if(l[n]!==f[n])return Ma(l[n],f[n]);
return n===e?Ma(b,f[n],-1):Ma(l[n],c,1)
};
[0,0].sort(nb);
Zb=!xa;
E.uniqueSort=function(b){
var c,e=1;
xa=Zb;
b.sort(nb);
if(xa)for(;
c=b[e];
e++)c===b[e-1]&&b.splice(e--,1);

return b
};
E.error=function(b){
throw Error("Syntax error, unrecognized expression: "+b);

};
lb=E.compile=function(b,c){
var e,d=[],l=[],f=ac[N][b];
if(!f){
c||(c=Oa(b));
for(e=c.length;
e--;
)f=jb(c[e]),f[N]?d.push(f):l.push(f);
var n=0<d.length,g=0<l.length,r=function(b,c,j,e,m){
var q,f,s=[],A=0,p="0",t=b&&[],x=null!=m,v=Qa,y=b||g&&G.find.TAG("*",m&&c.parentNode||c),u=wa+=null==v?1:Math.E;
for(x&&(Qa=c!==W&&c,fb=r.el);
null!=(m=y[p]);
p++){
if(g&&m){
for(q=0;
f=l[q];
q++)if(f(m,c,j)){
e.push(m);
break
}x&&(wa=u,fb=
++r.el)
}n&&((m=!f&&m)&&A--,b&&t.push(m))
}A+=p;
if(n&&p!==A){
for(q=0;
f=d[q];
q++)f(t,s,c,j);
if(b){
if(0<A)for(;
p--;
)!t[p]&&!s[p]&&(s[p]=$c.call(e));
s=Pa(s)
}oa.apply(e,s);
x&&!b&&0<s.length&&1<A+d.length&&E.uniqueSort(e)
}return x&&(wa=u,Qa=v),t
};
e=(r.el=0,n?X(r):r);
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
var f,g,r=!0,s=N;
g=c;
f=9===c.nodeType&&b;
if(1===c.nodeType&&"object"!==c.nodeName.toLowerCase()){
f=Oa(b);
(r=c.getAttribute("id"))?s=r.replace(id,"\\$&"):c.setAttribute("id",s);
s="[id='"+s+"'] ";
for(g=f.length;
g--;
)f[g]=s+f[g].join("");
g=kb.test(b)&&c.parentNode||c;
f=f.join(",")
}if(f)try{
return oa.apply(e,pa.call(g.querySelectorAll(f),0)),e
}catch(p){

}finally{
r||c.removeAttribute("id")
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
}),Sa=RegExp(Sa.join("|")),E.matchesSelector=function(b,c){
c=c.replace(jd,"='$1']");
if(!Ka(b)&&!Sa.test(c)&&(!Y||!Y.test(c)))try{
var e=Ta.call(b,c);
if(e||cc||b.document&&11!==b.document.nodeType)return e
}catch(d){

}return 0<E(c,null,null,[b]).length
})
}G.pseudos.nth=G.pseudos.eq;
G.filters=Yb.prototype=G.pseudos;
G.setFilters=new Yb;
E.attr=e.attr;
e.find=E;
e.expr=E.selectors;
e.expr[":"]=e.expr.pseudos;
e.unique=
E.uniqueSort;
e.text=E.getText;
e.isXMLDoc=E.isXML;
e.contains=E.contains;
var kd=/Until$/,ld=/^(?:parents|prev(?:Until|All))/,uc=/^.[^:#\[\.,]*$/,dc=e.expr.match.needsContext,md={
children:!0,contents:!0,next:!0,prev:!0
};
e.fn.extend({
find:function(b){
var c,d,l,f,g,n,r=this;
if("string"!=typeof b)return e(b).filter(function(){
c=0;
for(d=r.length;
c<d;
c++)if(e.contains(r[c],this))return!0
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
return this.pushStack(t(this,b,!1),"not",b)
},filter:function(b){
return this.pushStack(t(this,b,!0),"filter",b)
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
return this.pushStack(u(d[0])||u(l[0])?l:e.unique(l))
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
return z(b,"nextSibling")
},prev:function(b){
return z(b,"previousSibling")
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
},dir:function(b,d,m){
var l=[];
for(b=b[d];
b&&9!==b.nodeType&&(m===c||1!==b.nodeType||!e(b).is(m));
)1===b.nodeType&&l.push(b),b=b[d];
return l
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
},hc=x(B),sb=hc.appendChild(B.createElement("div"));
U.optgroup=
U.option;
U.tbody=U.tfoot=U.colgroup=U.caption=U.thead;
U.th=U.td;
e.support.htmlSerialize||(U._default=[1,"X<div>","</div>"]);
e.fn.extend({
text:function(b){
return e.access(this,function(b){
return b===c?e.text(this):this.empty().append((this[0]&&this[0].ownerDocument||B).createTextNode(b))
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
if(!u(this[0]))return this.domManip(arguments,!1,function(b){
this.parentNode.insertBefore(b,this)
});
if(arguments.length){
var b=e.clean(arguments);
return this.pushStack(e.merge(b,
this),"before",this.selector)
}
},after:function(){
if(!u(this[0]))return this.domManip(arguments,!1,function(b){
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

},j=0,l=this.length;
if(b===c)return 1===d.nodeType?d.innerHTML.replace(nd,""):c;
if("string"==typeof b&&!qd.test(b)&&(e.support.htmlSerialize||!rb.test(b))&&(e.support.leadingWhitespace||!qb.test(b))&&
!U[(fc.exec(b)||["",""])[1].toLowerCase()]){
b=b.replace(ec,"<$1></$2>");
try{
for(;
j<l;
j++)d=this[j]||{

},1===d.nodeType&&(e.cleanData(d.getElementsByTagName("*")),d.innerHTML=b);
d=0
}catch(f){

}
}d&&this.empty().append(b)
},null,b,arguments.length)
},replaceWith:function(b){
return u(this[0])?this.length?this.pushStack(e(e.isFunction(b)?b():b),"replaceWith",b):this:e.isFunction(b)?this.each(function(c){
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
},domManip:function(b,d,m){
b=[].concat.apply([],b);
var l,f,g,n=0,r=b[0],s=[],p=this.length;
if(!e.support.checkClone&&1<p&&"string"==typeof r&&gc.test(r))return this.each(function(){
e(this).domManip(b,d,m)
});
if(e.isFunction(r))return this.each(function(l){
var f=e(this);
b[0]=r.call(this,l,d?f.html():c);
f.domManip(b,d,m)
});
if(this[0]){
l=e.buildFragment(b,this,s);
g=l.fragment;

f=g.firstChild;
1===g.childNodes.length&&(g=f);
if(f){
d=d&&e.nodeName(f,"tr");
for(l=l.cacheable||p-1;
n<p;
n++)m.call(d&&e.nodeName(this[n],"table")?this[n].getElementsByTagName("tbody")[0]||this[n].appendChild(this[n].ownerDocument.createElement("tbody")):this[n],n===l?g:e.clone(g,!0,!0))
}g=f=null;
s.length&&e.each(s,function(b,c){
c.src?e.ajax?e.ajax({
url:c.src,type:"GET",dataType:"script",async:!1,global:!1,"throws":!0
}):e.error("no ajax"):e.globalEval((c.text||c.textContent||c.innerHTML||"").replace(td,
""));
c.parentNode&&c.parentNode.removeChild(c)
})
}return this
}
});
e.buildFragment=function(b,d,m){
var l,f,g,n=b[0];
return d=d||B,d=!d.nodeType&&d[0]||d,d=d.ownerDocument||d,1===b.length&&"string"==typeof n&&512>n.length&&d===B&&"<"===n.charAt(0)&&!rd.test(n)&&(e.support.checkClone||!gc.test(n))&&(e.support.html5Clone||!rb.test(n))&&(f=!0,l=e.fragments[n],g=l!==c),l||(l=d.createDocumentFragment(),e.clean(b,d,l,m),f&&(e.fragments[n]=g&&l)),{
fragment:l,cacheable:f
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
var f,g,s,n;
e.support.html5Clone||e.isXMLDoc(b)||!rb.test("<"+b.nodeName+
">")?n=b.cloneNode(!0):(sb.innerHTML=b.outerHTML,sb.removeChild(n=sb.firstChild));
if((!e.support.noCloneEvent||!e.support.noCloneChecked)&&(1===b.nodeType||11===b.nodeType)&&!e.isXMLDoc(b)){
l(b,n);
f=r(b);
g=r(n);
for(s=0;
f[s];
++s)g[s]&&l(f[s],g[s])
}if(c&&(y(b,n),d)){
f=r(b);
g=r(n);
for(s=0;
f[s];
++s)y(f[s],g[s])
}return n
},clean:function(b,c,d,l){
var f,g,n,r,p,t,v,y=c===B&&hc,u=[];
if(!c||"undefined"==typeof c.createDocumentFragment)c=B;
for(f=0;
null!=(n=b[f]);
f++)if("number"==typeof n&&(n+=""),n){
if("string"==
typeof n)if(pd.test(n)){
y=y||x(c);
t=c.createElement("div");
y.appendChild(t);
n=n.replace(ec,"<$1></$2>");
g=(fc.exec(n)||["",""])[1].toLowerCase();
r=U[g]||U._default;
p=r[0];
for(t.innerHTML=r[1]+n+r[2];
p--;
)t=t.lastChild;
if(!e.support.tbody){
p=od.test(n);
r="table"===g&&!p?t.firstChild&&t.firstChild.childNodes:"<table>"===r[1]&&!p?t.childNodes:[];
for(g=r.length-1;
0<=g;
--g)e.nodeName(r[g],"tbody")&&!r[g].childNodes.length&&r[g].parentNode.removeChild(r[g])
}!e.support.leadingWhitespace&&qb.test(n)&&t.insertBefore(c.createTextNode(qb.exec(n)[0]),
t.firstChild);
n=t.childNodes;
t.parentNode.removeChild(t)
}else n=c.createTextNode(n);
n.nodeType?u.push(n):e.merge(u,n)
}t&&(n=t=y=null);
if(!e.support.appendChecked)for(f=0;
null!=(n=u[f]);
f++)e.nodeName(n,"input")?s(n):"undefined"!=typeof n.getElementsByTagName&&e.grep(n.getElementsByTagName("input"),s);
if(d){
b=function(b){
if(!b.type||sd.test(b.type))return l?l.push(b.parentNode?b.parentNode.removeChild(b):b):d.appendChild(b)
};
for(f=0;
null!=(n=u[f]);
f++)if(!e.nodeName(n,"script")||!b(n))d.appendChild(n),
"undefined"!=typeof n.getElementsByTagName&&(v=e.grep(e.merge([],n.getElementsByTagName("script")),b),u.splice.apply(u,[f+1,0].concat(v)),f+=v.length)
}return u
},cleanData:function(b,c){
for(var d,l,f,g,n=0,r=e.expando,s=e.cache,p=e.support.deleteExpando,t=e.event.special;
null!=(f=b[n]);
n++)if(c||e.acceptData(f))if(d=(l=f[r])&&s[l]){
if(d.events)for(g in d.events)t[g]?e.event.remove(f,g):e.removeEvent(f,g,d.handle);
s[l]&&(delete s[l],p?delete f[r]:f.removeAttribute?f.removeAttribute(r):f[r]=null,e.deletedIds.push(l))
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
var c=b(B);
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
var e=Q(b,"opacity");
return""===e?"1":e
}
}
}
},cssNumber:{
fillOpacity:!0,fontWeight:!0,lineHeight:!0,opacity:!0,orphans:!0,widows:!0,zIndex:!0,zoom:!0
},cssProps:{
"float":e.support.cssFloat?"cssFloat":"styleFloat"
},style:function(b,d,l,f){
if(b&&!(3===b.nodeType||8===b.nodeType||!b.style)){
var g,r,n,s=e.camelCase(d),p=b.style;
d=e.cssProps[s]||(e.cssProps[s]=v(p,s));
n=e.cssHooks[d]||e.cssHooks[s];
if(l===c)return n&&"get"in n&&(g=n.get(b,
!1,f))!==c?g:p[d];
r=typeof l;
"string"===r&&(g=xd.exec(l))&&(l=(g[1]+1)*g[2]+parseFloat(e.css(b,d)),r="number");
if(!(null==l||"number"===r&&isNaN(l)))if("number"===r&&!e.cssNumber[s]&&(l+="px"),!n||!("set"in n)||(l=n.set(b,l,f))!==c)try{
p[d]=l
}catch(t){

}
}
},css:function(b,d,l,f){
var g,r,n,s=e.camelCase(d);
return d=e.cssProps[s]||(e.cssProps[s]=v(b.style,s)),n=e.cssHooks[d]||e.cssHooks[s],n&&"get"in n&&(g=n.get(b,!0,f)),g===c&&(g=Q(b,d)),"normal"===g&&d in jc&&(g=jc[d]),l||f!==c?(r=parseFloat(g),l||
e.isNumeric(r)?r||0:g):g
},swap:function(b,c,e){
var d,l={

};
for(d in c)l[d]=b.style[d],b.style[d]=c[d];
e=e.call(b);
for(d in c)b.style[d]=l[d];
return e
}
});
b.getComputedStyle?Q=function(c,d){
var l,f,g,r,n=b.getComputedStyle(c,null),s=c.style;
return n&&(l=n[d],""===l&&!e.contains(c.ownerDocument,c)&&(l=e.style(c,d)),ya.test(l)&&ic.test(d)&&(f=s.width,g=s.minWidth,r=s.maxWidth,s.minWidth=s.maxWidth=s.width=l,l=n.width,s.width=f,s.minWidth=g,s.maxWidth=r)),l
}:B.documentElement.currentStyle&&(Q=function(b,
c){
var e,d,l=b.currentStyle&&b.currentStyle[c],f=b.style;
return null==l&&f&&f[c]&&(l=f[c]),ya.test(l)&&!vd.test(c)&&(e=f.left,d=b.runtimeStyle&&b.runtimeStyle.left,d&&(b.runtimeStyle.left=b.currentStyle.left),f.left="fontSize"===c?"1em":l,l=f.pixelLeft+"px",f.left=e,d&&(b.runtimeStyle.left=d)),""===l?"auto":l
});
e.each(["height","width"],function(b,c){
e.cssHooks[c]={
get:function(b,d,j){
if(d)return 0===b.offsetWidth&&wd.test(Q(b,"display"))?e.swap(b,yd,function(){
return K(b,c,j)
}):K(b,c,j)
},set:function(b,
d,j){
return D(b,d,j?Xa(b,c,j,e.support.boxSizing&&"border-box"===e.css(b,"boxSizing")):0)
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
var j=Q(b,c);
return ya.test(j)?e(b).position()[c]+"px":j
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
ic.test(b)||(e.cssHooks[b+c].set=D)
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
else for(l in b)P(l,b[l],d,g);
return f.join("&").replace(Ad,"+")
};
var qa,ka,Dd=/#.*$/,Ed=/^(.*?):[ \t]*([^\r\n]*)\r?$/mg,Fd=/^(?:GET|HEAD)$/,Gd=/^\/\//,lc=/\?/,Hd=/<script\b[^<]*(?:(?!<\/script>)<[^<]*)*<\/script>/gi,
Id=/([?&])_=[^&]*/,mc=/^([\w\+\.\-]+:)(?:\/\/([^\/?#:]*)(?::(\d+)|)|)/,nc=e.fn.load,Za={

},oc={

},pc=["*/"]+["*"];
try{
ka=yc.href
}catch(Rd){
ka=B.createElement("a"),ka.href="",ka=ka.href
}qa=mc.exec(ka.toLowerCase())||[];
e.fn.load=function(b,d,l){
if("string"!=typeof b&&nc)return nc.apply(this,arguments);
if(!this.length)return this;
var f,g,r,n=this,s=b.indexOf(" ");
return 0<=s&&(f=b.slice(s,b.length),b=b.slice(0,s)),e.isFunction(d)?(l=d,d=c):d&&"object"==typeof d&&(g="POST"),e.ajax({
url:b,type:g,dataType:"html",
data:d,complete:function(b,c){
l&&n.each(l,r||[b.responseText,c,b])
}
}).done(function(b){
r=arguments;
n.html(f?e("<div>").append(b.replace(Hd,"")).find(f):b)
}),this
};
e.each("ajaxStart ajaxStop ajaxComplete ajaxError ajaxSuccess ajaxSend".split(" "),function(b,c){
e.fn[c]=function(b){
return this.on(c,b)
}
});
e.each(["get","post"],function(b,d){
e[d]=function(b,l,j,f){
return e.isFunction(l)&&(f=f||j,j=l,l=c),e.ajax({
type:d,url:b,data:l,success:j,dataType:f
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
function l(b,d,j,m){
var q,r,p,x,A,D=d;
if(2!==E){
E=2;
s&&clearTimeout(s);
n=c;
g=m||"";
H.readyState=0<b?4:0;
if(j){
x=v;
m=H;
var L,R,aa,K,I=x.contents,G=x.dataTypes,P=x.responseFields;
for(R in P)R in j&&(m[P[R]]=j[R]);
for(;
"*"===G[0];
)G.shift(),
L===c&&(L=x.mimeType||m.getResponseHeader("content-type"));
if(L)for(R in I)if(I[R]&&I[R].test(L)){
G.unshift(R);
break
}if(G[0]in j)aa=G[0];
else{
for(R in j){
if(!G[0]||x.converters[R+" "+G[0]]){
aa=R;
break
}K||(K=R)
}aa=aa||K
}x=j=aa?(aa!==G[0]&&G.unshift(aa),j[aa]):void 0
}if(200<=b&&300>b||304===b)if(v.ifModified&&(A=H.getResponseHeader("Last-Modified"),A&&(e.lastModified[f]=A),A=H.getResponseHeader("Etag"),A&&(e.etag[f]=A)),304===b)D="notmodified",q=!0;
else{
var J;
a:{
q=v;
r=x;
var N,D=q.dataTypes.slice();

j=D[0];
L={

};
R=0;
q.dataFilter&&(r=q.dataFilter(r,q.dataType));
if(D[1])for(J in q.converters)L[J.toLowerCase()]=q.converters[J];
for(;
p=D[++R];
)if("*"!==p){
if("*"!==j&&j!==p){
J=L[j+" "+p]||L["* "+p];
if(!J)for(N in L)if(A=N.split(" "),A[1]===p&&(J=L[j+" "+A[0]]||L["* "+A[0]])){
!0===J?J=L[N]:!0!==L[N]&&(p=A[0],D.splice(R--,0,p));
break
}if(!0!==J)if(J&&q["throws"])r=J(r);
else try{
r=J(r)
}catch(O){
J={
state:"parsererror",error:J?O:"No conversion from "+j+" to "+p
};
break a
}
}j=p
}J={
state:"success",data:r
}
}q=
J;
D=q.state;
r=q.data;
p=q.error;
q=!p
}else if(p=D,!D||b)D="error",0>b&&(b=0);
H.status=b;
H.statusText=(d||D)+"";
q?z.resolveWith(y,[r,D,H]):z.rejectWith(y,[H,D,p]);
H.statusCode(B);
B=c;
t&&u.trigger("ajax"+(q?"Success":"Error"),[H,v,q?r:p]);
M.fireWith(y,[H,D]);
t&&(u.trigger("ajaxComplete",[H,v]),--e.active||e.event.trigger("ajaxStop"))
}
}"object"==typeof b&&(d=b,b=c);
d=d||{

};
var f,g,r,n,s,p,t,x,v=e.ajaxSetup({

},d),y=v.context||v,u=y!==v&&(y.nodeType||y instanceof e)?e(y):e.event,z=e.Deferred(),M=e.Callbacks("once memory"),
B=v.statusCode||{

},D={

},L={

},E=0,K="canceled",H={
readyState:0,setRequestHeader:function(b,c){
if(!E){
var d=b.toLowerCase();
b=L[d]=L[d]||b;
D[b]=c
}return this
},getAllResponseHeaders:function(){
return 2===E?g:null
},getResponseHeader:function(b){
var d;
if(2===E){
if(!r)for(r={

};
d=Ed.exec(g);
)r[d[1].toLowerCase()]=d[2];
d=r[b.toLowerCase()]
}return d===c?null:d
},overrideMimeType:function(b){
return E||(v.mimeType=b),this
},abort:function(b){
return b=b||K,n&&n.abort(b),l(0,b),this
}
};
z.promise(H);
H.success=H.done;

H.error=H.fail;
H.complete=M.add;
H.statusCode=function(b){
if(b){
var c;
if(2>E)for(c in b)B[c]=[B[c],b[c]];
else c=b[H.status],H.always(c)
}return this
};
v.url=((b||v.url)+"").replace(Dd,"").replace(Gd,qa[1]+"//");
v.dataTypes=e.trim(v.dataType||"*").toLowerCase().split(fa);
null==v.crossDomain&&(p=mc.exec(v.url.toLowerCase())||!1,v.crossDomain=p&&p.join(":")+(p[3]?"":"http:"===p[1]?80:443)!==qa.join(":")+(qa[3]?"":"http:"===qa[1]?80:443));
v.data&&v.processData&&"string"!=typeof v.data&&(v.data=e.param(v.data,
v.traditional));
na(Za,v,d,H);
if(2===E)return H;
t=v.global;
v.type=v.type.toUpperCase();
v.hasContent=!Fd.test(v.type);
t&&0===e.active++&&e.event.trigger("ajaxStart");
if(!v.hasContent&&(v.data&&(v.url+=(lc.test(v.url)?"&":"?")+v.data,delete v.data),f=v.url,!1===v.cache)){
p=e.now();
var I=v.url.replace(Id,"$1_="+p);
v.url=I+(I===v.url?(lc.test(v.url)?"&":"?")+"_="+p:"")
}(v.data&&v.hasContent&&!1!==v.contentType||d.contentType)&&H.setRequestHeader("Content-Type",v.contentType);
v.ifModified&&(f=f||v.url,
e.lastModified[f]&&H.setRequestHeader("If-Modified-Since",e.lastModified[f]),e.etag[f]&&H.setRequestHeader("If-None-Match",e.etag[f]));
H.setRequestHeader("Accept",v.dataTypes[0]&&v.accepts[v.dataTypes[0]]?v.accepts[v.dataTypes[0]]+("*"!==v.dataTypes[0]?", "+pc+";
 q=0.01":""):v.accepts["*"]);
for(x in v.headers)H.setRequestHeader(x,v.headers[x]);
if(!v.beforeSend||!1!==v.beforeSend.call(y,H,v)&&2!==E){
K="abort";
for(x in{
success:1,error:1,complete:1
})H[x](v[x]);
if(n=na(oc,v,d,H)){
H.readyState=1;
t&&u.trigger("ajaxSend",
[H,v]);
v.async&&0<v.timeout&&(s=setTimeout(function(){
H.abort("timeout")
},v.timeout));
try{
E=1,n.send(D,l)
}catch(G){
if(2>E)l(-1,G);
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
e.ajaxPrefilter("json jsonp",function(d,l,f){
var g,r,s,n=d.data,p=d.url,t=!1!==d.jsonp,v=t&&Va.test(p),
x=t&&!v&&"string"==typeof n&&!(d.contentType||"").indexOf("application/x-www-form-urlencoded")&&Va.test(n);
if("jsonp"===d.dataTypes[0]||v||x)return g=d.jsonpCallback=e.isFunction(d.jsonpCallback)?d.jsonpCallback():d.jsonpCallback,r=b[g],v?d.url=p.replace(Va,"$1"+g):x?d.data=n.replace(Va,"$1"+g):t&&(d.url+=(Jd.test(p)?"&":"?")+d.jsonp+"="+g),d.converters["script json"]=function(){
return s||e.error(g+" was not called"),s[0]
},d.dataTypes[0]="json",b[g]=function(){
s=arguments
},f.always(function(){
b[g]=
r;
d[g]&&(d.jsonpCallback=l.jsonpCallback,qc.push(g));
s&&e.isFunction(r)&&r(s[0]);
s=r=c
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
B.head||B.getElementsByTagName("head")[0]||B.documentElement;
return{
send:function(l,f){
d=B.createElement("script");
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
var r,s,n=d.xhr();
d.username?n.open(d.type,d.url,d.async,d.username,d.password):n.open(d.type,d.url,d.async);
if(d.xhrFields)for(s in d.xhrFields)n[s]=
d.xhrFields[s];
d.mimeType&&n.overrideMimeType&&n.overrideMimeType(d.mimeType);
!d.crossDomain&&!f["X-Requested-With"]&&(f["X-Requested-With"]="XMLHttpRequest");
try{
for(s in f)n.setRequestHeader(s,f[s])
}catch(p){

}n.send(d.hasContent&&d.data||null);
l=function(b,f){
var m,s,p,t,v;
try{
if(l&&(f||4===n.readyState))if(l=c,r&&(n.onreadystatechange=e.noop,ub&&delete ra[r]),f)4!==n.readyState&&n.abort();
else{
m=n.status;
p=n.getAllResponseHeaders();
t={

};
(v=n.responseXML)&&v.documentElement&&(t.xml=v);
try{
t.text=
n.responseText
}catch(x){

}try{
s=n.statusText
}catch(y){
s=""
}!m&&d.isLocal&&!d.crossDomain?m=t.text?200:404:1223===m&&(m=204)
}
}catch(A){
f||g(-1,A)
}t&&g(m,s,t,p)
};
d.async?4===n.readyState?setTimeout(l,0):(r=++Ld,ub&&(ra||(ra={

},e(b).unload(ub)),ra[r]=l),n.onreadystatechange=l):l()
},abort:function(){
l&&l(0,1)
}
}
}
});
var Aa,Wa,Md=/^(?:toggle|show|hide)$/,Nd=RegExp("^(?:([-+])=|)("+Ea+")([a-z%]*)$","i"),Od=/queueHooks$/,Ba=[function(b,c,d){
var l,f,g,r,s,p,t=this,v=b.style,x={

},y=[],u=b.nodeType&&M(b);
d.queue||
(s=e._queueHooks(b,"fx"),null==s.unqueued&&(s.unqueued=0,p=s.empty.fire,s.empty.fire=function(){
s.unqueued||p()
}),s.unqueued++,t.always(function(){
t.always(function(){
s.unqueued--;
e.queue(b,"fx").length||s.empty.fire()
})
}));
1===b.nodeType&&("height"in c||"width"in c)&&(d.overflow=[v.overflow,v.overflowX,v.overflowY],"inline"===e.css(b,"display")&&"none"===e.css(b,"float")&&(!e.support.inlineBlockNeedsLayout||"inline"===J(b.nodeName)?v.display="inline-block":v.zoom=1));
d.overflow&&(v.overflow="hidden",
e.support.shrinkWrapBlocks||t.done(function(){
v.overflow=d.overflow[0];
v.overflowX=d.overflow[1];
v.overflowY=d.overflow[2]
}));
for(l in c)f=c[l],Md.exec(f)&&(delete c[l],f!==(u?"hide":"show")&&y.push(l));
if(f=y.length){
g=e._data(b,"fxshow")||e._data(b,"fxshow",{

});
u?e(b).show():t.done(function(){
e(b).hide()
});
t.done(function(){
var c;
e.removeData(b,"fxshow",!0);
for(c in x)e.style(b,c,x[c])
});
for(l=0;
l<f;
l++)c=y[l],r=t.createTween(c,u?g[c]:0),x[c]=g[c]||e.style(b,c),c in g||(g[c]=r.start,u&&(r.end=r.start,
r.start="width"===c||"height"===c?1:0))
}
}],ta={
"*":[function(b,c){
var d,l,f=this.createTween(b,c),g=Nd.exec(c),r=f.cur(),s=+r||0,p=1,t=20;
if(g){
d=+g[2];
l=g[3]||(e.cssNumber[b]?"":"px");
if("px"!==l&&s){
s=e.css(f.elem,b,!0)||d||1;
do p=p||".5",s/=p,e.style(f.elem,b,s+l);
while(p!==(p=f.cur()/r)&&1!==p&&--t)
}f.unit=l;
f.start=s;
f.end=g[1]?s+(g[1]+1)*d:d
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
return this.filter(M).css("opacity",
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
var c=!0,d=null!=b&&b+"queueHooks",g=e.timers,r=e._data(this);
if(d)r[d]&&r[d].stop&&f(r[d]);
else for(d in r)r[d]&&
r[d].stop&&Od.test(d)&&f(r[d]);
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
var d,l,f,g,r,s,p,t={
top:0,left:0
},v=this[0],x=v&&v.ownerDocument;
if(x)return(l=x.body)===v?e.offset.bodyOffset(v):(d=x.documentElement,e.contains(d,v)?("undefined"!=typeof v.getBoundingClientRect&&(t=v.getBoundingClientRect()),f=Cb(x),g=d.clientTop||l.clientTop||0,r=d.clientLeft||l.clientLeft||0,s=f.pageYOffset||d.scrollTop,p=f.pageXOffset||d.scrollLeft,{
top:t.top+s-g,left:t.left+p-r
}):t)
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
var f=e(b),g=f.offset(),r=e.css(b,"top"),s=e.css(b,"left"),p={

},t={

},v,x;
("absolute"===l||"fixed"===l)&&-1<e.inArray("auto",[r,s])?(t=f.position(),v=t.top,x=t.left):(v=parseFloat(r)||0,x=parseFloat(s)||0);
e.isFunction(c)&&(c=c.call(b,d,g));
null!=
c.top&&(p.top=c.top-g.top+v);
null!=c.left&&(p.left=c.left-g.left+x);
"using"in c?c.using.call(b,p):f.css(p)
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
this.offsetParent||B.body;
b&&!rc.test(b.nodeName)&&"static"===e.css(b,"position");
)b=b.offsetParent;
return b||B.body
})
}
});
e.each({
scrollLeft:"pageXOffset",scrollTop:"pageYOffset"
},function(b,d){
var l=/Y/.test(d);
e.fn[b]=function(f){
return e.access(this,function(b,f,g){
var j=Cb(b);
if(g===c)return j?d in j?j[d]:j.document.documentElement[f]:b[f];
j?j.scrollTo(l?e(j).scrollLeft():g,l?g:e(j).scrollTop()):b[f]=g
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
var r=arguments.length&&(l||"boolean"!=typeof f),s=l||(!0===f||!0===g?"margin":"border");
return e.access(this,function(d,l,f){
var g;
return e.isWindow(d)?d.document.documentElement["client"+b]:9===d.nodeType?(g=d.documentElement,Math.max(d.body["scroll"+b],g["scroll"+b],d.body["offset"+b],g["offset"+b],g["client"+b])):f===c?e.css(d,l,f,s):e.style(d,l,f,s)
},d,r?f:c,r,null)
}
})
});
b.jQuery=b.$=e;
"function"==typeof define&&define.amd&&define.amd.jQuery&&
define("jquery",[],function(){
return e
})
})(window);

var portraitMode=!1,mobilePortraitWidth=480,mobilePortraitHeight=640,mobileLandscapeWidth=640,mobileLandscapeHeight=480,mobileWidth=portraitMode?mobilePortraitWidth:mobileLandscapeWidth,mobileHeight=portraitMode?mobilePortraitHeight:mobileLandscapeHeight,desktopWidth=640,desktopHeight=480,w,h,multiplier,destW,destH,dynamicClickableEntityDivs={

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
var p=document.createElement("object");

p.id="jukebox-flashstream-"+this.id;
p.setAttribute("type","application/x-shockwave-flash");
p.setAttribute("classid","clsid:d27cdb6e-ae6d-11cf-96b8-444553540000");
p.setAttribute("width","0");
p.setAttribute("height","0");
g.movie=d+"?x="+(Date.now?Date.now():+new Date);
g.flashvars=b.join("&amp;
");
for(f in g)b=document.createElement("param"),b.setAttribute("name",f),b.setAttribute("value",g[f]),p.appendChild(b);
c.outerHTML=p.outerHTML;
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
d,f,g=0,p=c.length;
g<p;
g++)if(f=c[g].e,c[g].m.length&&"object"===typeof c[g].m)for(var u=0,z=c[g].m.length;
u<z;
u++)if(d=c[g].m[u],""!==b.canPlayType(d)){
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
}catch(t){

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
var p="undefined"===typeof c.createGain?c.createGainNode():c.createGain();
p.gain.value=1;
p.connect(c.destination)
}var u=function(){
this._volume=1;
this._muted=!1;
this.usingWebAudio=d;
this.noAudio=f;
this._howls=[]
};
u.prototype={
volume:function(b){
b=
parseFloat(b);
if(0<=b&&1>=b){
this._volume=b;
d&&(p.gain.value=b);
for(var c in this._howls)if(this._howls.hasOwnProperty(c)&&!1===this._howls[c]._webAudio)for(b=0;
b<this._howls[c]._audioNode.length;
b++)this._howls[c]._audioNode[b].volume=this._howls[c]._volume*this._volume;
return this
}return d?p.gain.value:this._volume
},mute:function(){
this._setMuted(!0);
return this
},unmute:function(){
this._setMuted(!1);
return this
},_setMuted:function(b){
this._muted=b;
d&&(p.gain.value=b?0:this._volume);
for(var c in this._howls)if(this._howls.hasOwnProperty(c)&&
!1===this._howls[c]._webAudio)for(var f=0;
f<this._howls[c]._audioNode.length;
f++)this._howls[c]._audioNode[f].muted=b
}
};
var z=new u,u=null;
if(!f)var u=new Audio,t={
mp3:!!u.canPlayType("audio/mpeg;
").replace(/^no$/,""),opus:!!u.canPlayType('audio/ogg;
 codecs="opus"').replace(/^no$/,""),ogg:!!u.canPlayType('audio/ogg;
 codecs="vorbis"').replace(/^no$/,""),wav:!!u.canPlayType('audio/wav;
 codecs="1"').replace(/^no$/,""),m4a:!!(u.canPlayType("audio/x-m4a;
")||u.canPlayType("audio/aac;
")).replace(/^no$/,
""),mp4:!!(u.canPlayType("audio/x-mp4;
")||u.canPlayType("audio/aac;
")).replace(/^no$/,""),weba:!!u.canPlayType('audio/webm;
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
z._howls.push(this);
this.load()
};
x.prototype={
load:function(){
var d=this,g=null;
if(!f){
for(var s=0;
s<d._urls.length;
s++){
var p,x;
if(d._format)p=d._format;
else if(x=d._urls[s].toLowerCase().split("?")[0],p=
(p=x.match(/.+\.([^?]+)(\?|$)/))&&2<=p.length?p:x.match(/data\:audio\/([^?]+);
/))p=p[1];
else{
d.on("loaderror");
return
}if(t[p]){
g=d._urls[s];
break
}
}if(g){
d._src=g;
if(d._webAudio){
var u=g;
if(u in b)d._duration=b[u].duration,y(d);
else{
var D=new XMLHttpRequest;
D.open("GET",u,!0);
D.responseType="arraybuffer";
D.onload=function(){
c.decodeAudioData(D.response,function(c){
c&&(b[u]=c,y(d,c))
},function(){
d.on("loaderror")
})
};
D.onerror=function(){
d._webAudio&&(d._buffer=!0,d._webAudio=!1,d._audioNode=[],delete d._gainNode,
d.load())
};
try{
D.send()
}catch(Xa){
D.onerror()
}
}
}else{
var K=new Audio;
d._audioNode.push(K);
K.src=g;
K._pos=0;
K.preload="auto";
K.volume=z._muted?0:d._volume*z.volume();
b[g]=d;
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
var g=this;
"function"===typeof d&&(f=d);
if(!d||"function"===typeof d)d="_default";
if(!g._loaded)return g.on("load",function(){
g.play(d,f)
}),g;
if(!g._sprite[d])return"function"===typeof f&&f(),g;
g._inactiveNode(function(p){
p._sprite=d;
var t=0<p._pos?p._pos:g._sprite[d][0]/1E3,x=g._sprite[d][1]/1E3-p._pos,y=!(!g._loop&&!g._sprite[d][2]),u="string"===typeof f?f:
Math.round(Date.now()*Math.random())+"",K,J={
id:u,sprite:d,loop:y
};
K=setTimeout(function(){
!g._webAudio&&y&&g.stop(J.id,J.timer).play(d,J.id);
g._webAudio&&!y&&(g._nodeById(J.id).paused=!0,g._nodeById(J.id)._pos=0);
!g._webAudio&&!y&&g.stop(J.id,J.timer);
g.on("end",u)
},1E3*x);
g._onendTimer.push(K);
J.timer=g._onendTimer[g._onendTimer.length-1];
if(g._webAudio){
K=g._sprite[d][0]/1E3;
var P=g._sprite[d][1]/1E3;
p.id=u;
p.paused=!1;
K=[y,K,P];
P=g._nodeById(u);
P.bufferSource=c.createBufferSource();
P.bufferSource.buffer=
b[g._src];
P.bufferSource.connect(P.panner);
P.bufferSource.loop=K[0];
K[0]&&(P.bufferSource.loopStart=K[1],P.bufferSource.loopEnd=K[1]+K[2]);
P.bufferSource.playbackRate.value=g._rate;
g._playStart=c.currentTime;
p.gain.value=g._volume;
"undefined"===typeof p.bufferSource.start?p.bufferSource.noteGrainOn(0,t,x):p.bufferSource.start(0,t,x)
}else if(4===p.readyState)p.id=u,p.currentTime=t,p.muted=z._muted,p.volume=g._volume*z.volume(),setTimeout(function(){
p.play()
},0);
else{
g._clearEndTimer(K);
var za=d,na=
f,sa=function(){
g.play(za,na);
p.removeEventListener("canplaythrough",sa,!1)
};
p.addEventListener("canplaythrough",sa,!1);
return g
}g.on("play");
"function"===typeof f&&f(u);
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
b*z.volume());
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
var p=f?g._nodeById(f):g._activeNode();
p&&(g._pos3d=[b,c,d],p.panner.setPosition(b,c,d))
}
}else return g._pos3d;
return g
},fade:function(b,c,d,
f,g){
var p=this,t=Math.abs(b-c),x=b>c?"down":"up",t=t/0.01,y=d/t;
if(!p._loaded)return p.on("load",function(){
p.fade(b,c,d,f,g)
}),p;
p.volume(b,g);
for(var u=1;
u<=t;
u++)(function(){
var b=Math.round(1E3*(p._volume+("up"===x?0.01:-0.01)*u))/1E3;
setTimeout(function(){
p.volume(b,g);
b===c&&f&&f()
},y*u)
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
b[d].connect(p);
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
c=z._howls.indexOf(this);
null!==c&&0<=c&&z._howls.splice(c,1);
delete b[this._src]
}
};
if(d)var y=function(b,c){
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
Howler:z,Howl:x
}
});
"undefined"!==typeof exports&&(exports.Howler=z,exports.Howl=x);
window.Howler=z;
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
var p=ig.$new("canvas");
p.width=b.width;
p.height=b.height;
var v=p.getContext("2d");
ig.System.SCALE.CRISP(p,v);
var u=ig.getVendorAttribute(v,"backingStorePixelRatio")||1;
ig.normalizeVendorAttribute(v,"getImageDataHD");
var z=b.width/u,D=b.height/u;
p.width=Math.ceil(z);
p.height=Math.ceil(D);
v.drawImage(b,
0,0,z,D);
return 1===u?v.getImageData(c,d,f,g):v.getImageDataHD(c,d,f,g)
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
var p=d.requires[g];
ig.modules[p]?ig.modules[p].loaded||(f=!1):(f=!1,ig._loadScript(p,d.name))
}f&&d.body&&(ig._loadQueue.splice(c,1),d.loaded=!0,d.body(),b=!0,c--)
}if(b)ig._execModules();
else if(!ig.baked&&0==ig._waitForOnload&&0!=ig._loadQueue.length){
b=[];
for(c=0;
c<ig._loadQueue.length;
c++){
f=[];
p=ig._loadQueue[c].requires;

for(g=0;
g<p.length;
g++)d=ig.modules[p[g]],(!d||!d.loaded)&&f.push(p[g]);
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
var p=f++;
g[p]=!0;
var l=function(){
g[p]&&(b.requestAnimationFrame(l,d),c())
};
b.requestAnimationFrame(l,d);
return p
};
b.ig.clearAnimation=function(b){
delete g[b]
}
}else b.ig.setAnimation=function(c){
return b.setInterval(c,1E3/60)
},b.ig.clearAnimation=function(c){
b.clearInterval(c)
};
var p=!1,u=/xyz/.test(function(){
xyz
})?/\bparent\b/:
/.*/;
b.ig.Class=function(){

};
var z=function(b){
var c=this.prototype,d={

},f;
for(f in b)"function"==typeof b[f]&&"function"==typeof c[f]&&u.test(b[f])?(d[f]=c[f],c[f]=function(b,c){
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
if(!p){
if(this.staticInstantiate){
var b=this.staticInstantiate.apply(this,arguments);
if(b)return b
}for(var c in this)"object"==typeof this[c]&&(this[c]=
ig.copy(this[c]));
this.init&&this.init.apply(this,arguments)
}return this
}var f=this.prototype;
p=!0;
var g=new this;
p=!1;
for(var r in c)g[r]="function"==typeof c[r]&&"function"==typeof f[r]&&u.test(c[r])?function(b,c){
return function(){
var d=this.parent;
this.parent=f[b];
var g=c.apply(this,arguments);
this.parent=d;
return g
}
}(r,c[r]):c[r];
d.prototype=g;
d.constructor=d;
d.extend=b.ig.Class.extend;
d.inject=z;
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
for(var p=g.getContext("2d"),u=p.getImageData(0,0,c,d),z=0;
z<d;
z++)for(var t=0;
t<c;
t++){
var x=4*(Math.floor(z/b)*this.width+Math.floor(t/b)),y=4*(z*c+t);
u.data[y]=f.data[x];
u.data[y+1]=f.data[x+1];
u.data[y+2]=f.data[x+2];
u.data[y+3]=f.data[x+3]
}p.putImageData(u,0,0);
this.data=
g
},draw:function(b,c,d,f,g,p){
if(this.loaded){
var u=ig.system.scale;
g=(g?g:this.width)*u;
p=(p?p:this.height)*u;
ig.system.context.drawImage(this.data,d?d*u:0,f?f*u:0,g,p,ig.system.getDrawPos(b),ig.system.getDrawPos(c),g,p);
ig.Image.drawCount++
}
},drawTile:function(b,c,d,f,g,p,u){
g=g?g:f;
if(this.loaded&&!(f>this.width||g>this.height)){
var z=ig.system.scale,t=Math.floor(f*z),x=Math.floor(g*z),y=p?-1:1,l=u?-1:1;
if(p||u)ig.system.context.save(),ig.system.context.scale(y,l);
ig.system.context.drawImage(this.data,
Math.floor(d*f)%this.width*z,Math.floor(d*f/this.width)*g*z,t,x,ig.system.getDrawPos(b)*y-(p?t:0),ig.system.getDrawPos(c)*l-(u?x:0),t,x);
(p||u)&&ig.system.context.restore();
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
for(var g=this.height+this.lineSpacing,p=0;
p<b.length;
p++)this.draw(b[p],c,d+p*g,f)
}else{
if(f==ig.Font.ALIGN.RIGHT||f==ig.Font.ALIGN.CENTER)p=this._widthForLine(b),c-=f==ig.Font.ALIGN.CENTER?p/2:p;
1!==this.alpha&&(ig.system.context.globalAlpha=this.alpha);
for(p=0;
p<b.length;
p++)f=b.charCodeAt(p),
c+=this._drawChar(f-this.firstChar,c,d);
1!==this.alpha&&(ig.system.context.globalAlpha=1);
ig.Image.drawCount+=b.length
}
},_drawChar:function(b,c,d){
if(!this.loaded||0>b||b>=this.indices.length)return 0;
var f=ig.system.scale,g=this.widthMap[b]*f,p=(this.height-2)*f;
ig.system.context.drawImage(this.data,this.indices[b]*f,0,g,p,ig.system.getDrawPos(c),ig.system.getDrawPos(d),g,p);
return this.widthMap[b]+this.letterSpacing
},_loadMetrics:function(b){
this.height=b.height-1;
this.widthMap=[];
this.indices=
[];
for(var c=ig.getImagePixels(b,0,b.height-1,b.width,1),d=0,f=0,g=0;
g<b.width;
g++){
var p=4*g+3;
0!=c.data[p]?f++:0==c.data[p]&&f&&(this.widthMap.push(f),this.indices.push(g-f),d++,f=0)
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
}var p=new Audio(f);
d&&(p.addEventListener("canplaythrough",function z(c){
p.removeEventListener("canplaythrough",z,!1);
d(b,!0,c)
},!1),p.addEventListener("error",function(c){
d(b,!0,c)
},!1));
p.preload="auto";
p.load();
this.clips[b]=[p];
if(c)for(c=1;
c<ig.Sound.channels;
c++)g=new Audio(f),g.load(),this.clips[b].push(g);
return p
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
name:"buttonOverSound",path:"media/audio/btnOver"
},{
name:"buttonDownSound",path:"media/audio/btnDown"
},{
name:"correctSound",path:"media/audio/correct"
},{
name:"wrongSound",path:"media/audio/wrong"
}],debug:!1,init:function(){
ig.ua.mobile?(this.initSfx(),this.setupJukebox()):(this.initSfx(),this.setupDesktopMusic());
this.setupWindowHandler()
},allVoSoundLoaded:function(){
if(this.voSoundLoaded.length>=this.voSoundsToLoad.length){
this.debug&&console.log("Vo ready");
for(index=0;
index<this.voSoundLoaded.length;
index++)this.voSoundLoaded[index].on("end",
function(b){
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
ig.ua.mobile?(this.pausePosition=this.jukebox.player.pause(),this.bgmPlaying=!1):(this.bgmPlaying=!1,ig.music.pause())
},playBackgroundMusic:function(){
ig.ua.mobile?
(this.pausePosition?this.jukebox.player.resume(this.pausePosition):this.jukebox.player.play(this.jukebox.player.settings.spritemap.music.start,!0),this.bgmPlaying=!0):(this.bgmPlaying=!0,ig.music.play())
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
ig.ua.mobile?this.jukebox&&(this.jukebox.player.resume(),this.jukebox.player.setVolume(1)):ig.music.volume=1;
this.muted=!1
},setupWindowHandler:function(){
"true"===getQueryVariable("webview")?
($(window).focus(function(){
ig.ua.mobile&&ig.game&&ig.game.resumeGame();
ig.soundHandler&&ig.soundHandler.focusBlurUnmute();
ig.game&&ig.game.updateAudio()
}),$(window).blur(function(){
ig.soundHandler&&ig.soundHandler.focusBlurMute()
})):(window.onfocus=function(){
ig.ua.mobile&&ig.game&&ig.game.resumeGame();
ig.soundHandler&&ig.soundHandler.focusBlurUnmute();
ig.game&&ig.game.updateAudio()
},window.onblur=function(){
ig.soundHandler&&ig.soundHandler.focusBlurMute()
})
},initSfx:function(){
for(index=0;
index<
this.sfxSoundsToLoad.length;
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
ig.music.add("media/audio/background.*",
"background")
},setupJukebox:function(){
ig.ua.mobile&&(this.jukebox=new ig.Jukebox)
},forceLoopBGM:function(){
!this.forceMuted&&this.jukebox&&this.jukebox.player&&(this.jukebox.player.getCurrentTime()||this.jukebox.player.resume(),this.jukebox.player.settings.spritemap.music&&this.jukebox.player.settings.spritemap.music.loop?this.jukebox.player.getCurrentTime()>=this.jukebox.player.settings.spritemap.music.end&&this.jukebox.player.resume(this.jukebox.player.settings.spritemap.music.start):this.jukebox.player.isPlaying&&
this.jukebox.player.isPlaying.loop?this.jukebox.player.getCurrentTime()>=this.jukebox.player.isPlaying.end&&this.jukebox.player.resume(this.jukebox.player.isPlaying.start):this.jukebox.player.backgroundMusic&&this.jukebox.player.backgroundMusic.loop&&this.jukebox.player.getCurrentTime()>=this.jukebox.player.backgroundMusic.end&&this.jukebox.player.resume(this.jukebox.player.backgroundMusic.start))
}
})
});
ig.baked=!0;

ig.module("impact.impact").requires("dom.ready","impact.loader","impact.system","impact.input","impact.sound","impact.sound-handler").defines(function(){
ig.main=function(b,c,d,f,g,p,u){
ig.system=new ig.System(b,d,f,g,p||1);
ig.input=new ig.Input;
ig.soundManager=new ig.SoundManager;
ig.music=new ig.Music;
ig.ready=!0;
ig.soundHandler=new ig.SoundHandler;
(new (u||ig.Loader)(c,ig.resources)).load()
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
for(var p in this.tiledef)p|0>this.lastSlope&&(this.lastSlope=p|0)
},trace:function(b,c,g,p,u,z){
var t={
collision:{
x:!1,y:!1,slope:!1
},pos:{
x:b,y:c
},tile:{
x:0,y:0
}
},x=Math.ceil(Math.max(Math.abs(g),Math.abs(p))/this.tilesize);
if(1<x)for(var y=g/x,l=p/x,r=0;
r<x&&(y||l)&&!(this._traceStep(t,
b,c,y,l,u,z,g,p,r),b=t.pos.x,c=t.pos.y,t.collision.x&&(g=y=0),t.collision.y&&(p=l=0),t.collision.slope);
r++);
else this._traceStep(t,b,c,g,p,u,z,g,p,0);
return t
},_traceStep:function(b,c,g,p,u,z,t,x,y,l){
b.pos.x+=p;
b.pos.y+=u;
var r=0;
if(p){
var s=0<p?z:0,v=0>p?this.tilesize:0,r=Math.max(Math.floor(g/this.tilesize),0),M=Math.min(Math.ceil((g+t)/this.tilesize),this.height);
p=Math.floor((b.pos.x+s)/this.tilesize);
var L=Math.floor((c+s)/this.tilesize);
if(0<l||p==L||0>L||L>=this.width)L=-1;
if(0<=p&&p<this.width)for(var D=
r;
D<M&&!(-1!=L&&(r=this.data[D][L],1<r&&r<=this.lastSlope&&this._checkTileDef(b,r,c,g,x,y,z,t,L,D)));
D++)if(r=this.data[D][p],1==r||r>this.lastSlope||1<r&&this._checkTileDef(b,r,c,g,x,y,z,t,p,D)){
if(1<r&&r<=this.lastSlope&&b.collision.slope)break;
b.collision.x=!0;
b.tile.x=r;
c=b.pos.x=p*this.tilesize-s+v;
x=0;
break
}
}if(u){
s=0<u?t:0;
u=0>u?this.tilesize:0;
r=Math.max(Math.floor(b.pos.x/this.tilesize),0);
v=Math.min(Math.ceil((b.pos.x+z)/this.tilesize),this.width);
D=Math.floor((b.pos.y+s)/this.tilesize);

M=Math.floor((g+s)/this.tilesize);
if(0<l||D==M||0>M||M>=this.height)M=-1;
if(0<=D&&D<this.height)for(p=r;
p<v&&!(-1!=M&&(r=this.data[M][p],1<r&&r<=this.lastSlope&&this._checkTileDef(b,r,c,g,x,y,z,t,p,M)));
p++)if(r=this.data[D][p],1==r||r>this.lastSlope||1<r&&this._checkTileDef(b,r,c,g,x,y,z,t,p,D)){
if(1<r&&r<=this.lastSlope&&b.collision.slope)break;
b.collision.y=!0;
b.tile.y=r;
b.pos.y=D*this.tilesize-s+u;
break
}
}
},_checkTileDef:function(b,c,g,p,u,z,t,x,y,l){
var r=this.tiledef[c];
if(!r)return!1;
c=(r[2]-
r[0])*this.tilesize;
var s=(r[3]-r[1])*this.tilesize,v=r[4];
t=g+u+(0>s?t:0)-(y+r[0])*this.tilesize;
x=p+z+(0<c?x:0)-(l+r[1])*this.tilesize;
if(0<c*x-s*t){
if(0>u*-s+z*c)return v;
y=Math.sqrt(c*c+s*s);
l=s/y;
y=-c/y;
var M=t*l+x*y,r=l*M,M=y*M;
if(r*r+M*M>=u*u+z*z)return v||0.5>c*(x-z)-s*(t-u);
b.pos.x=g+u-r;
b.pos.y=p+z-M;
b.collision.slope={
x:c,y:s,nx:l,ny:y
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
trace:function(b,c,g,p){
return{
collision:{
x:!1,y:!1,slope:!1
},pos:{
x:b+g,y:c+p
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
for(var p=0;
p<d;
p++)this.preRenderedChunks[g][p]=this.preRenderChunk(p,g,p==d-1?b-p*this.chunkSize:this.chunkSize,g==f-1?c-g*this.chunkSize:this.chunkSize)
}
},preRenderChunk:function(b,
c,d,f){
var g=d/this.tilesize/ig.system.scale+1,p=f/this.tilesize/ig.system.scale+1,u=b*this.chunkSize/ig.system.scale%this.tilesize,z=c*this.chunkSize/ig.system.scale%this.tilesize;
b=Math.floor(b*this.chunkSize/this.tilesize/ig.system.scale);
c=Math.floor(c*this.chunkSize/this.tilesize/ig.system.scale);
var t=ig.$new("canvas");
t.width=d;
t.height=f;
d=ig.system.context;
ig.system.context=t.getContext("2d");
for(f=0;
f<g;
f++)for(var x=0;
x<p;
x++)if(f+b<this.width&&x+c<this.height){
var y=this.data[x+c][f+b];

y&&this.tiles.drawTile(f*this.tilesize-u,x*this.tilesize-z,y-1,this.tilesize)
}ig.system.context=d;
return t
},draw:function(){
this.tiles.loaded&&this.enabled&&(this.preRender?this.drawPreRendered():this.drawTiled())
},drawPreRendered:function(){
this.preRenderedChunks||this.preRenderMapToChunks();
var b=ig.system.getDrawPos(this.scroll.x),c=ig.system.getDrawPos(this.scroll.y);
this.repeat&&(b%=this.width*this.tilesize*ig.system.scale,c%=this.height*this.tilesize*ig.system.scale);
var d=Math.max(Math.floor(b/
this.chunkSize),0),f=Math.max(Math.floor(c/this.chunkSize),0),g=Math.ceil((b+ig.system.realWidth)/this.chunkSize),p=Math.ceil((c+ig.system.realHeight)/this.chunkSize),u=this.preRenderedChunks[0].length,z=this.preRenderedChunks.length;
this.repeat||(g=Math.min(g,u),p=Math.min(p,z));
for(var t=0;
f<p;
f++){
for(var x=0,y=d;
y<g;
y++){
var l=this.preRenderedChunks[f%z][y%u],r=-b+y*this.chunkSize-x,s=-c+f*this.chunkSize-t;
ig.system.context.drawImage(l,r,s);
ig.Image.drawCount++;
this.debugChunks&&(ig.system.context.strokeStyle=
"#f0f",ig.system.context.strokeRect(r,s,this.chunkSize,this.chunkSize));
this.repeat&&l.width<this.chunkSize&&r+l.width<ig.system.realWidth&&(x=this.chunkSize-l.width,g++)
}this.repeat&&l.height<this.chunkSize&&s+l.height<ig.system.realHeight&&(t=this.chunkSize-l.height,p++)
}
},drawTiled:function(){
for(var b=0,c=null,d=(this.scroll.x/this.tilesize).toInt(),f=(this.scroll.y/this.tilesize).toInt(),g=this.scroll.x%this.tilesize,p=this.scroll.y%this.tilesize,u=-g-this.tilesize,g=ig.system.width+this.tilesize-
g,z=ig.system.height+this.tilesize-p,t=-1,p=-p-this.tilesize;
p<z;
t++,p+=this.tilesize){
var x=t+f;
if(x>=this.height||0>x){
if(!this.repeat)continue;
x=0<x?x%this.height:(x+1)%this.height+this.height-1
}for(var y=-1,l=u;
l<g;
y++,l+=this.tilesize){
b=y+d;
if(b>=this.width||0>b){
if(!this.repeat)continue;
b=0<b?b%this.width:(b+1)%this.width+this.width-1
}if(b=this.data[x][b])(c=this.anims[b-1])?c.draw(l,p):this.tiles.drawTile(l,p,b-1,this.tilesize)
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

},g=Math.floor(d.pos.y/this.cellSize),p=Math.floor((d.pos.x+d.size.x)/this.cellSize)+1,u=Math.floor((d.pos.y+d.size.y)/this.cellSize)+1,z=Math.floor(d.pos.x/this.cellSize);
z<p;
z++)for(var t=g;
t<u;
t++)if(b[z])if(b[z][t]){
for(var x=b[z][t],y=0;
y<x.length;
y++)d.touches(x[y])&&!f[x[y].id]&&(f[x[y].id]=!0,ig.Entity.checkPair(d,x[y]));
x.push(d)
}else b[z][t]=[d];
else b[z]={

},b[z][t]=[d]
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
p=g.getContext("2d"),u=c.tiles.width*f,z=c.tiles.height*f,t=u/c.tilesize;
p.drawImage(c.tiles.data,0,0,u,z,0,0,t,z/c.tilesize);
p=ig.$new("canvas");
p.width=c.width*f;
p.height=c.height*f;
var x=p.getContext("2d");
ig.game.clearColor&&(x.fillStyle=ig.game.clearColor,x.fillRect(0,0,u,z));
for(z=u=0;
z<c.width;
z++)for(var y=0;
y<c.height;
y++)(u=c.data[y][z])&&x.drawImage(g,Math.floor((u-1)*f%t),Math.floor((u-1)*f/t)*f,f,f,z*f,y*f,f,f);
g=ig.$new("div");
g.className="ig_debug_map_container";
g.style.width=c.width*
f+"px";
g.style.height=c.height*f+"px";
t=ig.$new("div");
t.className="ig_debug_map_screen";
t.style.width=ig.system.width/c.tilesize*f-2+"px";
t.style.height=ig.system.height/c.tilesize*f-2+"px";
this.mapScreens[d]=t;
g.appendChild(p);
g.appendChild(t);
b.container.appendChild(g)
},afterRun:function(){
for(var b=ig.system.scale,c=0;
c<this.maps.length;
c++){
var d=this.maps[c],f=this.mapScreens[c];
if(d&&f){
var g=d.scroll.x/d.tilesize,p=d.scroll.y/d.tilesize;
d.repeat&&(g%=d.width,p%=d.height);
f.style.left=g*b+
"px";
f.style.top=p*b+"px"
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
var p=ig.$new("span");
p.className="ig_debug_legend";
p.appendChild(f);
p.appendChild(document.createTextNode(c+" ("));
p.appendChild(g);
p.appendChild(document.createTextNode("ms)"));
this.container.appendChild(p);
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
bgImage:new ig.Image("media/graphics/splash/pirate-loading-screen.jpg"),bar_bg:new ig.Image("media/graphics/splash/loading-bar-bg.png"),bar_fill:new ig.Image("media/graphics/splash/loading-bar-fill.png"),pointer:new ig.Image("media/graphics/sprites/game_settings_adjust_button.png"),init:function(b,c){
this.parent(b,c);
ig.ua.mobile&&_SETTINGS.Ad.Mobile.Preroll.Enabled&&
MobileAdInGamePreroll.Initialize()
},end:function(){
this.parent();
var b=0<=document.URL.indexOf("localhost")?500:3E3;
window.setTimeout("ig.system.setGame(MyGame)",b)
},setupCustomAnimation:function(){
this.customAnim=new ig.Animation(this.customAnim,0.05,[0,1,2,3,4,5]);
this.customAnim.currentFrame=0;
ig.loadingScreen=this;
ig.loadingScreen.animationTimer=window.setInterval("ig.loadingScreen.animate()",100)
},animate:function(){
this.customAnim.currentFrame<this.customAnim.sequence.length?this.customAnim.currentFrame++:
this.customAnim.currentFrame=0;
this.customAnim.gotoFrame(this.customAnim.currentFrame)
},draw:function(){
ig.system.context.font="16px RocksG";
ig.system.context.fillStyle="#000000";
ig.system.context.textAlign="center";
ig.system.context.fillText("",ig.system.width,ig.system.height);
this._drawStatus+=(this.status-this._drawStatus)/5;
ig.system.context.fillStyle="#000";
ig.system.context.fillRect(0,0,ig.system.width,ig.system.height);
this.bgImage.draw(0,0);
this.bar_bg.draw(23,397);
this.bar_fill.draw(23,
397,0,0,this.bar_fill.width*this._drawStatus,this.bar_fill.height);
this.pointer.draw(23+this.bar_fill.width*this._drawStatus-0.5*this.pointer.width,397+0.5*this.bar_fill.height-0.65*this.pointer.height)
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

},p={

},u={

},z=0,t=!1,x=!1,y=!1;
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
y=b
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
z=0;
-1==b.tweens.indexOf(this)&&b.tweens.push(this);
x=!0;
t=new ig.Timer;
for(var d in c)this.initEnd(d,c,p);
for(d in p)this.initStart(d,p,b,g),this.initDelta(d,u,b,p)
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
if(t.delta()<this.delay)return;
this.delay=0;
t.reset()
}if(this.paused||this.complete)return!1;
var c=(t.delta()+z)/this.duration,c=1<c?1:c,d=this.easing(c);
for(property in u)this.propUpdate(property,b,g,u,d);
if(1<=c){
if(0==this.loopNum||
!this.loop){
this.complete=!0;
if(this.onComplete)this.onComplete();
y&&y.start();
return!1
}if(this.loop==ig.Tween.Loop.Revert){
for(property in g)this.propSet(property,g,b);
z=0;
t.reset();
-1!=this.loopNum&&this.loopNum--
}else if(this.loop==ig.Tween.Loop.Reverse){
c={

};
d={

};
ig.merge(c,p);
ig.merge(d,g);
ig.merge(g,c);
ig.merge(p,d);
for(property in p)this.initDelta(property,u,b,p);
z=0;
t.reset();
-1!=this.loopNum&&this.loopNum--
}
}
};
this.pause=function(){
this.paused=!0;
z+=t.delta()
};
this.resume=function(){
this.paused=
!1;
t.reset()
};
this.stop=function(b){
b&&(this.loop=this.complete=this.paused=!1,z+=d,this.update());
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
resources:["media/audio/background.mp3","media/audio/background.ogg"],autoplay:"music",spritemap:{
music:{
start:0,end:14.391,loop:!0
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
this.currentAnim&&this.currentAnim.draw(0,0);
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
var p=window.innerHeight/mobileHeight,u=window.innerWidth/mobileWidth;
$("#"+g.id).css("left",this.pos.x*u);
$("#"+g.id).css("top",this.pos.y*p);
$("#"+g.id).css("width",this.size.x*u);
$("#"+g.id).css("height",this.size.y*p)
}else p=w/2-destW/2,u=h/2-destH/2,console.log(p,u),$("#"+g.id).css("left",p+this.pos.x*multiplier),$("#"+g.id).css("top",u+this.pos.y*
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
var p=window.innerHeight/mobileHeight,u=window.innerWidth/
mobileWidth;
$("#"+g.id).css("left",this.pos.x*u);
$("#"+g.id).css("top",this.pos.y*p);
$("#"+g.id).css("width",this.size.x*u);
$("#"+g.id).css("height",this.size.y*p)
}else p=w/2-destW/2,u=h/2-destH/2,console.log(p,u),$("#"+g.id).css("left",p+this.pos.x*multiplier),$("#"+g.id).css("top",u+this.pos.y*multiplier),$("#"+g.id).css("width",this.size.x*multiplier),$("#"+g.id).css("height",this.size.y*multiplier);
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
gravityFactor:0,logo:new ig.AnimationSheet("media/graphics/sprites/button_big_more_games.png",126,47),size:{
x:126,y:47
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
var p=window.innerHeight/mobileHeight,u=window.innerWidth/mobileWidth;
$("#"+g.id).css("left",this.pos.x*u);
$("#"+g.id).css("top",this.pos.y*p);
$("#"+g.id).css("width",this.size.x*u);
$("#"+g.id).css("height",this.size.y*p)
}else p=document.getElementById("game").offsetLeft,
u=document.getElementById("game").offsetTop,$("#"+g.id).css("left",p+this.pos.x*multiplier),$("#"+g.id).css("top",u+this.pos.y*multiplier),$("#"+g.id).css("width",this.size.x*multiplier),$("#"+g.id).css("height",this.size.y*multiplier);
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
}else ig.game.playerStats.playedAlready?
ig.game.director.jumpTo(LevelMainMenu):ig.game.director.jumpTo(LevelStory),ig.system.context.globalAlpha=1,this.kill()
},update:function(){
this.parent();
this.updateKittyOpening()
},draw:function(){
this.parent();
ig.global.wm||(this.nextLevelTimer&&0>this.nextLevelTimer.delta()&&(ig.system.context.globalAlpha=-this.nextLevelTimer.delta()),this.drawKittyOpening())
},updateKittyOpening:function(){
this.initTimer&&0<this.initTimer.delta()&&(this.initTimer=null,this.kittyTimer=new ig.Timer(0.15));
this.kittyTimer&&
0<this.kittyTimer.delta()&&(7>this.kittyAnim?(this.kittyAnim++,this.kittyTimer.reset()):(this.kittyTimer=null,this.nextLevelTimer=new ig.Timer(2)));
this.nextLevelTimer&&0<this.nextLevelTimer.delta()&&(this.nextLevelTimer=null,ig.game.playerStats.playedAlready?ig.game.director.jumpTo(LevelMainMenu):ig.game.director.jumpTo(LevelStory),ig.system.context.globalAlpha=1)
},drawKittyOpening:function(){
var b=ig.system.context.createLinearGradient(0,0,0,ig.system.height);
b.addColorStop(0,"#ffed94");
b.addColorStop(1,
"#ffcd85");
ig.system.context.fillStyle=b;
ig.system.context.fillRect(0,0,ig.system.width,ig.system.height);
this.kittyImage.drawTile(ig.system.width/2-this.kittyImage.width/8,ig.system.height/2-this.kittyImage.height/4,this.kittyAnim,218,325);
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
this.isClicking&&!this.firstClick&&"function"==typeof b.clicked&&(b.clicked(),this.firstClick=b);
this.firstClick&&!this.isReleased&&"function"==typeof b.clicking&&
b.clicking();
this.isReleased&&("function"==typeof this.firstClick.released&&this.firstClick.released(),this.firstClick=!1)
},update:function(){
if(ig.ua.mobile){
var b=window.innerHeight/mobileHeight;
this.pos.x=ig.input.mouse.x/(window.innerWidth/mobileWidth)-this.size.x/2+ig.game.screen.x;
this.pos.y=ig.input.mouse.y/b-this.size.y/2
}else this.pos.x=ig.input.mouse.x/multiplier-this.size.x/2+ig.game.screen.x,this.pos.y=ig.input.mouse.y/multiplier-this.size.y/2;
var b=null,c=-1;
for(a=this.objectArray.length-
1;
-1<a;
a--)this.objectArray[a].zIndex>c&&(c=this.objectArray[a].zIndex,b=this.objectArray[a]);
null!=b?("close"==b.name&&console.log(b),null!=this.hoveringItem&&"function"==typeof this.hoveringItem.idle&&this.hoveringItem!=b&&this.hoveringItem.idle(),this.hoveringItem=b,this.clickObject(b),this.objectArray=[]):null!=this.hoveringItem&&"function"==typeof this.hoveringItem.idle&&(this.hoveringItem.idle(),this.hoveringItem=null);
this.isClicking=ig.input.pressed("click");
if(this.isReleased=ig.input.released("click"))"function"==
typeof this.firstClick.released&&this.firstClick.released(),this.firstClick=!1;
this.clicking&&!this.firstClick&&(this.firstClick=!1)
}
})
});
ig.baked=!0;
ig.module("game.entities.pointer-selector").requires("game.entities.pointer").defines(function(){
EntityPointerSelector=EntityPointer.extend({
zIndex:1E3,_wmDrawBox:!0,_wmBoxColor:"rgba(0, 0, 255, 0.7)",size:{
x:11,y:11
},mobileSize:{
x:22,y:22
},init:function(b,c,d){
this.parent(b,c,d);
ig.ua.mobile&&(this.size=this.mobileSize)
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
var p=w/2-destW/2,u=h/
2-destH/2;
w==mobileWidth?($("#"+g.id).css("left",this.pos.x),$("#"+g.id).css("top",this.pos.y)):($("#"+g.id).css("left",p+this.pos.x*multiplier),$("#"+g.id).css("top",u+this.pos.y*multiplier));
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

ig.module("game.entities.result-gold").requires("impact.entity").defines(function(){
EntityResultGold=ig.Entity.extend({
zIndex:250,animSheet:new ig.AnimationSheet("media/graphics/foregrounds/gold.png",640,246),size:{
x:640,y:246
},init:function(b,c,d){
this.parent(b,c,d);
this.addAnim("idle",1,[0])
}
})
});
ig.baked=!0;

ig.module("game.entities.story-pirate").requires("impact.entity").defines(function(){
EntityStoryPirate=ig.Entity.extend({
zIndex:150,animSheet:new ig.AnimationSheet("media/graphics/sprites/story-pirate.png",510,630),size:{
x:510,y:630
},init:function(b,c,d){
this.parent(b,c,d);
this.addAnim("search",1,[0]);
this.addAnim("win",1,[1]);
this.addAnim("lost",1,[2])
},changeAnim:function(b){
this.currentAnim=b&&this.anims[b]?this.anims[b].rewind():this.anims.search.rewind()
}
})
});
ig.baked=!0;

ig.module("game.entities.shadow-ship").requires("impact.entity").defines(function(){
EntityShadowShip=ig.Entity.extend({
zIndex:150,animSheet:new ig.AnimationSheet("media/graphics/sprites/shadow-ship.png",287,244),size:{
x:287,y:244
},endPos:{
x:6,y:100
},endAngle:0,init:function(b,c,d){
this.parent(b,c,d);
this.addAnim("idle",1,[0],!0);
this.tweenLeft=this.tween({
currentAnim:{
angle:this.endAngle-(6).toRad()
},pos:{
x:this.endPos.x,y:this.endPos.y-12
}
},1);
this.tweenRight=this.tween({
currentAnim:{
angle:this.endAngle+
(3).toRad()
},pos:{
x:this.endPos.x+24,y:this.endPos.y+12
}
},1);
this.tweenLeft.chain(this.tweenRight);
this.tweenRight.chain(this.tweenLeft);
this.tweenStart=this.tween({
pos:this.endPos
},0.5);
this.tweenStart.chain(this.tweenRight);
this.tweenStart.start()
}
})
});
ig.baked=!0;

ig.module("game.entities.shadow-sea").requires("impact.entity","game.entities.shadow-ship").defines(function(){
EntityShadowSea=ig.Entity.extend({
zIndex:150,animSheet:new ig.AnimationSheet("media/graphics/sprites/shadow-sea.png",1920,176),offset:{
x:1E3,y:0
},size:{
x:640,y:176
},endPos:{
x:0,y:170
},init:function(b,c,d){
this.parent(b,c,d);
this.addAnim("idle",1,[0],!0);
this.endPos={
x:this.pos.x,y:ig.system.height-this.size.y
};
this.tween({
pos:this.endPos
},0.5).start();
this.tweenLeft=this.tween({
pos:{
x:this.endPos.x-
320
}
},5);
this.tweenRight=this.tween({
pos:{
x:this.endPos.x+320
}
},7.5);
this.tweenLeft.chain(this.tweenRight);
this.tweenRight.chain(this.tweenLeft);
this.mother&&this.mother instanceof EntityStoryController&&(this.ship=ig.game.spawnEntity(EntityShadowShip,0,ig.system.height),this.overlapSea=ig.game.spawnEntity(EntityShadowSea,0,ig.system.height),this.overlapSea.currentAnim.flip.x=!0,this.overlapSea.tweenRight.start())
}
})
});
ig.baked=!0;

ig.module("game.entities.story-controller").requires("impact.entity","game.entities.result-gold","game.entities.story-pirate","game.entities.shadow-sea","game.entities.shadow-ship").defines(function(){
EntityStoryController=ig.Entity.extend({
scene:-1,line_StartPoint:[],TOTAL_TEXT:"",backgroundImage:[new ig.Image("media/graphics/backgrounds/pirate-game-story-1.jpg"),new ig.Image("media/graphics/backgrounds/pirate-game-story-2.jpg"),new ig.Image("media/graphics/backgrounds/pirate-game-story-3.jpg")],
init:function(b,c,d){
this.parent(b,c,d);
for(this.nextScene();
ig.game.getEntitiesByType(EntityPointer).length;
)ig.game.getEntitiesByType(EntityPointer)[0].kill();
ig.game.pointer=null;
ig.game.pointer||(ig.game.pointer=ig.game.spawnEntity(EntityPointerSelector,50,50));
this.skipButton||(this.skipButton=ig.game.spawnEntity(EntityStoryButtonSkip,5,ig.system.height-52));
this.nextButton||(this.nextButton=ig.game.spawnEntity(EntityStoryButtonNext,ig.system.width-131,ig.system.height-52,{
control:this
}))
},nextScene:function(){
this.scene++;

if(_STRINGS.Story[this.scene]){
this.TOTAL_TEXT="";
for(var b=0;
b<_STRINGS.Story[this.scene].length;
b++)this.TOTAL_TEXT+=_STRINGS.Story[this.scene][b],this.line_StartPoint[b]=_STRINGS.Story[this.scene][b-1]?this.line_StartPoint[b-1]+_STRINGS.Story[this.scene][b-1].length:0;
this.totalTime=0.05*this.TOTAL_TEXT.length;
this.fontTimer=new ig.Timer
}this.pirate&&this.pirate.kill();
switch(this.scene){
case 0:this.pirate=ig.game.spawnEntity(EntityStoryPirate,65,1.5*ig.system.height);
this.pirate.endPos={
x:65,
y:152.1
};
this.pirate.changeAnim("win");
this.pirate.tween({
pos:this.pirate.endPos
},0.5).start();
this.gold=ig.game.spawnEntity(EntityResultGold,0,ig.system.height);
this.gold.endPos={
x:0,y:284
};
this.gold.tween({
pos:this.gold.endPos
},0.25).start();
break;
case 1:this.sea=ig.game.spawnEntity(EntityShadowSea,0,ig.system.height,{
mother:this
});
this.sea.tweenLeft.start();
this.pirate=ig.game.spawnEntity(EntityStoryPirate,65,1.5*ig.system.height);
this.pirate.endPos={
x:65,y:128
};
this.pirate.changeAnim("lost");

this.pirate.tween({
pos:this.pirate.endPos
},0.5).start();
this.gold.endPos={
x:0,y:414
};
this.gold.tween({
pos:this.gold.endPos
},0.25).start();
break;
case 2:this.pirate=ig.game.spawnEntity(EntityStoryPirate,65,1.5*ig.system.height);
this.pirate.endPos={
x:65,y:114
};
this.pirate.changeAnim("search");
this.pirate.tween({
pos:this.pirate.endPos
},0.5).start();
this.gold.endPos={
x:0,y:420
};
this.gold.tween({
pos:this.gold.endPos
},0.25).start();
break;
default:ig.game.playerStats.playedAlready||(ig.game.playerStats.playedAlready=
!0,ig.game.submitStats()),ig.game.director.jumpTo(LevelMainMenu)
}ig.game.sortEntitiesDeferred()
},update:function(){
this.parent()
},draw:function(){
this.parent();
if(_STRINGS.Story[this.scene]&&(ig.system.context.fillRect(0,0,ig.system.width,ig.system.height),this.backgroundImage[this.scene].draw(0,0),ig.system.context.font="30px RocksG",ig.system.context.fillStyle="#ffffff",ig.system.context.textAlign="center",this.fontTimer))for(var b=0;
b<_STRINGS.Story[this.scene].length;
++b)if(this.fontTimer.delta()<
this.totalTime){
var c=Math.round(this.fontTimer.delta()/this.totalTime*this.TOTAL_TEXT.length);
c>this.line_StartPoint[b]&&ig.system.context.fillText(_STRINGS.Story[this.scene][b].substr(0,c-this.line_StartPoint[b]),0.5*ig.system.width,33+33*b)
}else this.fontTimer.pause(),ig.system.context.fillText(_STRINGS.Story[this.scene][b],0.5*ig.system.width,33+33*b)
}
})
});
ig.baked=!0;

ig.module("game.levels.Story").requires("impact.image","game.entities.story-controller").defines(function(){
LevelStory={
entities:[{
type:"EntityStoryController",x:-50,y:-50
}],layer:[]
}
});
ig.baked=!0;

ig.module("game.entities.button").requires("impact.entity").defines(function(){
EntityButton=ig.Entity.extend({
type:ig.Entity.TYPE.B,buttonImg:null,offset:{
x:0,y:0
},size:{
x:10,y:10
},init:function(b,c,d){
this.parent(b,c,d)
},idle:function(){
this.playedHoverSound=!1
},clicking:function(){

},clicked:function(){
if(!this.locked)try{
ig.soundHandler.playSound(ig.soundHandler.SOUNDID.buttonDownSound)
}catch(b){
console.log(b)
}
},released:function(){
if(!this.locked)try{
ig.soundHandler.playSound(ig.soundHandler.SOUNDID.buttonDownSound)
}catch(b){
console.log(b)
}
},
checkOverlapWithPointer:function(b){
return b.pos.x>this.pos.x+this.size.x-0.5*b.size.x||b.pos.x<this.pos.x-0.5*b.size.x||b.pos.y>this.pos.y+this.size.y-0.5*b.size.y||b.pos.y<this.pos.y-0.5*b.size.y?!1:!0
},update:function(){
ig.game.paused&&this.ignorePause&&this.checkOverlapWithPointer(ig.game.pointer)&&ig.game.pointer.check(this);
this.parent()
},draw:function(){
if(this.buttonImg)if(this.size.x!=this.buttonImg.width&&(this.size.x=this.buttonImg.width),this.size.y!=this.buttonImg.height&&(this.size.y=
this.buttonImg.height),ig.game.pointer&&ig.game.pointer.hoveringItem===this){
if(ig.system.context.drawImage(this.buttonImg.data,0,0,this.buttonImg.width,this.buttonImg.height,-1+this.pos.x-this.offset.x,-1+this.pos.y-this.offset.y,this.buttonImg.width+2,this.buttonImg.height+2),!this.playedHoverSound){
try{
ig.soundHandler.playSound(ig.soundHandler.SOUNDID.buttonOverSound)
}catch(b){
console.log(b)
}this.playedHoverSound=!0
}
}else this.buttonImg.draw(this.pos.x-this.offset.x,this.pos.y-this.offset.y)
}
});

EntityGameButtonHome=EntityButton.extend({
buttonImg:new ig.Image("media/graphics/sprites/small_button_home.png"),clicked:function(){
this.parent();
ig.game.director.jumpTo(LevelMainMenu);
ig.game.paused=!1
}
});
EntityGameButtonSetting=EntityButton.extend({
buttonImg:new ig.Image("media/graphics/sprites/small_button_settings.png"),clicked:function(){
this.parent();
ig.game.director.jumpTo(LevelSettings)
}
});
EntityGameButtonPause=EntityButton.extend({
pauseButtonImg:new ig.Image("media/graphics/sprites/small_button_pause.png"),
playButtonImg:new ig.Image("media/graphics/sprites/small_button_play.png"),update:function(){
this.parent();
ig.game.paused?this.buttonImg!==this.playButtonImg&&(this.buttonImg=this.playButtonImg):this.buttonImg!==this.pauseButtonImg&&(this.buttonImg=this.pauseButtonImg)
},clicked:function(){
this.parent();
ig.game.paused?this.UI.control.resumeGame():this.UI.control.pauseGame()
}
});
EntityMainMenuButtonPlay=EntityButton.extend({
buttonImg:new ig.Image("media/graphics/sprites/button_big_play.png"),clicked:function(){
this.parent();

ig.game.director.jumpTo(LevelCabin)
}
});
EntityMainMenuButtonTopScore=EntityButton.extend({
buttonImg:new ig.Image("media/graphics/sprites/button_big_top_score.png"),clicked:function(){
this.parent();
ig.game.director.jumpTo(LevelTopScore)
}
});
EntityMainMenuButtonHelp=EntityButton.extend({
buttonImg:new ig.Image("media/graphics/sprites/button_big_help.png"),clicked:function(){
this.parent();
ig.game.director.jumpTo(LevelHelp)
}
});
EntityButtonMenu=EntityButton.extend({
buttonImg:new ig.Image("media/graphics/sprites/button_big_menu.png"),
clicked:function(){

},released:function(){
this.parent();
ig.game.director.jumpTo(LevelMainMenu);
ig.game.submitStats()
}
});
EntityResultButtonContinue=EntityButton.extend({
buttonImg:new ig.Image("media/graphics/sprites/button_big_continue.png"),clicked:function(){
this.parent();
switch(ig.game.currentLevel){
case "cabin":ig.game.director.jumpTo(LevelIsland);
break;
case "island":ig.game.director.jumpTo(LevelCave);
break;
default:ig.game.director.jumpTo(LevelMainMenu)
}
}
});
EntityMainMenuButtonStory=EntityButton.extend({
buttonImg:new ig.Image("media/graphics/sprites/small_button_replay.png"),
clicked:function(){
this.parent();
ig.game.director.jumpTo(LevelStory)
}
});
EntityStoryButtonNext=EntityButton.extend({
buttonImg:new ig.Image("media/graphics/sprites/small_button_next.png"),zIndex:999,clicked:function(){
this.parent();
this.control.nextScene()
}
});
EntityStoryButtonSkip=EntityButton.extend({
buttonImg:new ig.Image("media/graphics/sprites/small_button_skip.png"),zIndex:999,clicked:function(){
this.parent();
ig.game.director.jumpTo(LevelMainMenu)
}
})
});
ig.baked=!0;

ig.module("game.entities.main-menu-controller").requires("impact.entity","game.entities.pointer-selector","game.entities.button","game.entities.button-more-games").defines(function(){
EntityMainMenuController=ig.Entity.extend({
bgImage:new ig.Image("media/graphics/backgrounds/main_screen.jpg"),init:function(b,c,d){
this.parent(b,c,d);
ig.game.playerStats.playedAlready||(ig.game.playerStats.playedAlready=!0,ig.game.submitStats())
},ready:function(){
for(;
ig.game.getEntitiesByType(EntityPointer).length;
)ig.game.getEntitiesByType(EntityPointer)[0].kill();

ig.game.pointer=null;
ig.game.pointer||(ig.game.pointer=ig.game.spawnEntity(EntityPointerSelector,50,50));
this.settingButton||(this.settingButton=ig.game.spawnEntity(EntityGameButtonSetting,ig.system.width-45,25,{
UI:this,zIndex:this.zIndex+200,ignorePause:this.ignorePause
}));
this.storyButton||(this.storyButton=ig.game.spawnEntity(EntityMainMenuButtonStory,ig.system.width-90,25,{
UI:this,zIndex:this.zIndex+200,ignorePause:this.ignorePause
}));
this.playButton||(this.playButton=ig.game.spawnEntity(EntityMainMenuButtonPlay,
194,320));
this.topScoreButton||(this.topScoreButton=ig.game.spawnEntity(EntityMainMenuButtonTopScore,107,422));
this.moreGamesButton||(this.moreGamesButton=ig.game.spawnEntity(EntityButtonMoreGames,257,422,{
div_layer_name:"more-games-main-menu"
}));
this.helpButton||(this.helpButton=ig.game.spawnEntity(EntityMainMenuButtonHelp,407,422));
ig.game.currentScore=0;
ig.game.highScore=0
},draw:function(){
this.parent();
this.bgImage.draw(0,0)
}
})
});
ig.baked=!0;

ig.module("game.levels.MainMenu").requires("impact.image","game.entities.main-menu-controller").defines(function(){
LevelMainMenu={
entities:[{
type:"EntityMainMenuController",x:-50,y:-50
}],layer:[]
}
});
ig.baked=!0;

ig.module("game.entities.settings-controller").requires("impact.entity","game.entities.pointer-selector","game.entities.button").defines(function(){
EntitySettingsController=ig.Entity.extend({
title:new ig.Image("media/graphics/sprites/game_settings.png"),musicTxt:new ig.Image("media/graphics/sprites/music_volume.png"),soundsTxt:new ig.Image("media/graphics/sprites/sound_volume.png"),settings:{
musicVolume:1,soundsVolume:1
},init:function(b,c,d){
this.parent(b,c,d);
this.settings.musicVolume=ig.game.playerStats.musicVolume;

this.settings.soundsVolume=ig.game.playerStats.soundsVolume;
this.soundsVolumeBox||(this.soundsVolumeBox=ig.game.spawnEntity(EntitySoundsVolumeBox,260,200,{
mother:this,zIndex:this.zIndex+100,ignorePause:this.ignorePause
}));
this.musicVolumeBox||(this.musicVolumeBox=ig.game.spawnEntity(EntityMusicVolumeBox,260,260,{
mother:this,zIndex:this.zIndex+100,ignorePause:this.ignorePause
}))
},ready:function(){
for(;
ig.game.getEntitiesByType(EntityPointer).length;
)ig.game.getEntitiesByType(EntityPointer)[0].kill();

ig.game.pointer=null;
ig.game.pointer||(ig.game.pointer=ig.game.spawnEntity(EntityPointerSelector,50,50));
this.mainMenuButton||(this.mainMenuButton=ig.game.spawnEntity(EntityButtonMenu,257,422))
},draw:function(){
this.parent();
this.title.draw(0.5*(ig.system.width-this.title.width),80);
this.soundsTxt.draw(100,200);
this.musicTxt.draw(100,260)
}
});
EntitySoundsVolumeBox=ig.Entity.extend({
type:ig.Entity.TYPE.B,background:new ig.Image("media/graphics/sprites/game_settings_bar.png"),pointer:new ig.Image("media/graphics/sprites/game_settings_adjust_button.png"),
init:function(b,c,d){
this.parent(b,c,d);
this.size={
x:this.background.width,y:this.background.height
};
this.offset.y+=0.2*this.pointer.height;
this.size.y+=0.5*this.pointer.height;
this.volume=ig.game.playerStats.soundsVolume
},idle:function(){

},clicking:function(){
ig.game.pointer.firstClick===this&&(this.volume=(ig.game.pointer.pos.x-this.pos.x)/this.size.x,0>this.volume&&(this.volume=0),1<this.volume&&(this.volume=1),ig.game.playerStats.soundsVolume=this.volume,ig.game.updateAudio())
},released:function(){
ig.game.pointer.firstClick=
!1;
try{
ig.soundHandler.playSound(ig.soundHandler.SOUNDID.correctSound)
}catch(b){
console.log(b)
}
},clicked:function(){
try{
ig.soundHandler.playSound(ig.soundHandler.SOUNDID.wrongSound)
}catch(b){
console.log(b)
}
},checkOverlapWithPointer:function(b){
return b.pos.x>this.pos.x+this.size.x-0.5*b.size.x||b.pos.x<this.pos.x-0.5*b.size.x||b.pos.y>this.pos.y+this.size.y-0.5*b.size.y||b.pos.y<this.pos.y-0.5*b.size.y?!1:!0
},update:function(){
ig.game.paused&&this.ignorePause&&this.checkOverlapWithPointer(ig.game.pointer)&&
ig.game.pointer.check(this);
this.parent()
},draw:function(){
this.parent();
this.background.draw(this.offset.x+this.pos.x,this.offset.y+this.pos.y);
this.pointer.draw(this.pos.x+ig.game.playerStats.soundsVolume*(this.size.x-this.pointer.width)/this.size.x*this.size.x,this.pos.y+0.5*this.size.y-0.65*this.pointer.height)
}
});
EntityMusicVolumeBox=ig.Entity.extend({
type:ig.Entity.TYPE.B,background:new ig.Image("media/graphics/sprites/game_settings_bar.png"),pointer:new ig.Image("media/graphics/sprites/game_settings_adjust_button.png"),
init:function(b,c,d){
this.parent(b,c,d);
this.size={
x:this.background.width,y:this.background.height
};
this.offset.y+=0.2*this.pointer.height;
this.size.y+=0.5*this.pointer.height;
this.volume=ig.game.playerStats.musicVolume
},idle:function(){

},clicking:function(){
!this.locked&&ig.game.pointer.firstClick===this&&(this.volume=(ig.game.pointer.pos.x-this.pos.x)/this.size.x,0>this.volume&&(this.volume=0),1<this.volume&&(this.volume=1),ig.game.playerStats.musicVolume=this.volume,ig.game.updateAudio())
},released:function(){
ig.game.pointer.firstClick=
!1
},clicked:function(){

},checkOverlapWithPointer:function(b){
return b.pos.x>this.pos.x+this.size.x-0.5*b.size.x||b.pos.x<this.pos.x-0.5*b.size.x||b.pos.y>this.pos.y+this.size.y-0.5*b.size.y||b.pos.y<this.pos.y-0.5*b.size.y?!1:!0
},update:function(){
ig.game.paused&&this.ignorePause&&this.checkOverlapWithPointer(ig.game.pointer)&&ig.game.pointer.check(this);
this.parent()
},draw:function(){
this.parent();
this.background.draw(this.offset.x+this.pos.x,this.offset.y+this.pos.y);
this.pointer.draw(this.pos.x+
ig.game.playerStats.musicVolume*(this.size.x-this.pointer.width)/this.size.x*this.size.x,this.pos.y+0.5*this.size.y-0.65*this.pointer.height)
}
})
});
ig.baked=!0;

ig.module("game.levels.Settings").requires("impact.image","game.entities.settings-controller").defines(function(){
LevelSettings={
entities:[{
type:"EntitySettingsController",x:-50,y:-50
}],layer:[{
name:"background",width:4,height:3,linkWithCollision:!1,visible:1,tilesetName:"media/graphics/backgrounds/background_help.jpg",repeat:!1,preRender:!0,distance:"1",tilesize:160,foreground:!1,data:[[1,2,3,4],[5,6,7,8],[9,10,11,12]]
}]
};
LevelSettingsResources=[new ig.Image("media/graphics/backgrounds/background_help.jpg")]
});

ig.baked=!0;

ig.module("game.entities.top-score-controller").requires("impact.entity","game.entities.pointer-selector","game.entities.button").defines(function(){
EntityTopScoreController=ig.Entity.extend({
init:function(b,c,d){
this.parent(b,c,d)
},ready:function(){
for(;
ig.game.getEntitiesByType(EntityPointer).length;
)ig.game.getEntitiesByType(EntityPointer)[0].kill();
ig.game.pointer=null;
ig.game.pointer||(ig.game.pointer=ig.game.spawnEntity(EntityPointerSelector,50,50));
this.mainMenuButton||(this.mainMenuButton=ig.game.spawnEntity(EntityButtonMenu,
257,422))
},draw:function(){
this.parent();
ig.system.context.save();
ig.system.context.font="48px RocksG";
ig.system.context.fillStyle="#653b00";
ig.system.context.textAlign="center";
ig.system.context.fillText(_STRINGS.Game.TopScore,0.5*ig.system.width,120);
ig.system.context.font="36px RocksG";
ig.system.context.fillText(_STRINGS.Game.TopTotalScore+": "+ig.game.playerStats.totalTopScore,0.5*ig.system.width,200);
ig.system.context.font="24px RocksG";
var b=0;
for(scene in ig.game.playerStats.totalTopScoreSceneScore)ig.system.context.fillText(_STRINGS.Game[scene]+
": "+ig.game.playerStats.totalTopScoreSceneScore[scene],0.5*ig.system.width,250+30*b),b++;
ig.system.context.restore()
}
})
});
ig.baked=!0;

ig.module("game.levels.TopScore").requires("impact.image","game.entities.top-score-controller").defines(function(){
LevelTopScore={
entities:[{
type:"EntityTopScoreController",x:-50,y:-50
}],layer:[{
name:"background",width:4,height:3,linkWithCollision:!1,visible:1,tilesetName:"media/graphics/backgrounds/background_help.jpg",repeat:!1,preRender:!0,distance:"1",tilesize:160,foreground:!1,data:[[1,2,3,4],[5,6,7,8],[9,10,11,12]]
}]
};
LevelTopScoreResources=[new ig.Image("media/graphics/backgrounds/background_help.jpg")]
});

ig.baked=!0;

ig.module("game.entities.effect-sparkle").requires("impact.entity").defines(function(){
EntityEffectSparkle=ig.Entity.extend({
animSheet:new ig.AnimationSheet("media/graphics/sprites/sparkle.png",86,82),init:function(b,c,d){
this.parent(b,c,d);
this.animSheet&&(this.size={
x:this.animSheet.width,y:this.animSheet.height
},this.pos={
x:this.pos.x-0.5*this.size.x,y:this.pos.y-0.5*this.size.y
},this.addAnim("idle",0.5/47,[0,1,2,3,4,5,6,7,8,9,10,11,12,13,14,15,16,17,18,19,20,21,22,23,24,25,26,27,28,29,30,31,32,
33,34,35,36,37,38,39,40,41,42,43,44,45,46],!0),this.flipX&&(this.currentAnim.flip.x=!0))
},update:function(){
this.followMe&&(this.pos.x=this.followMe.pos.x+0.5*this.followMe.size.x-0.5*this.size.x,this.pos.y=this.followMe.pos.y+0.5*this.followMe.size.y-0.5*this.size.y);
this.parent();
this.currentAnim.loopCount&&this.kill()
}
})
});
ig.baked=!0;

ig.module("game.entities.item").requires("impact.entity","game.entities.effect-sparkle").defines(function(){
EntityItem=ig.Entity.extend({
locked:!1,init:function(b,c,d){
this.parent(b,c,d);
this.pos.x-=0.5*this.size.x/this.scale.x;
this.pos.y-=0.5*this.size.y/this.scale.y;
this.animSheet&&(this.addAnim("idle",1,[0]),this.scale.x&&this.scale.y&&this.setScale(this.scale.x,this.scale.y));
this.collectible&&(this.type=ig.Entity.TYPE.B,this.checkAgainst=ig.Entity.TYPE.A)
},idle:function(){
this.control.collecting===
this&&(this.control.collecting=null)
},tweenKill:function(){
this.checkAgainst=this.type=ig.Entity.TYPE.NONE;
ig.game.spawnEntity(EntityEffectSparkle,this.pos.x+0.5*this.size.x,this.pos.y+0.5*this.size.y);
this.tween({
currentAnim:{
alpha:0
}
},0.5,{
onComplete:function(){
this.kill()
}.bind(this)
}).start()
},check:function(b){
this.collectible&&!this.locked&&b instanceof EntityPointer&&(this.control.collecting||(this.control.collecting=this),this.control.collecting&&this.zIndex>this.control.collecting.zIndex&&
(this.control.collecting=this))
},kill:function(){
this.parent()
}
})
});
ig.baked=!0;

ig.module("game.entities.hint").requires("impact.entity").defines(function(){
EntityHint=ig.Entity.extend({
zIndex:100,animSheet:new ig.AnimationSheet("media/graphics/sprites/hint.png",85,87),frame:new ig.Image("media/graphics/sprites/hint_frame.png"),size:{
x:85,y:87
},hintItem:null,init:function(b,c,d){
this.parent(b,c,d);
this.addAnim("idle",1,[0]);
this.updateHint()
},updateHint:function(){
this.hintItem=null;
if(!this.hintItem){
var b=Math.floor(this.control.hintItems.length*Math.random());
if(this.control.isTutorial)if(2===
this.hintID){
if("gold_bars"!==this.control.hintItems[b])return this.updateHint()
}else for(;
"gold_bars"===this.control.hintItems[b];
)b=Math.floor(this.control.hintItems.length*Math.random());
this.hintItem=this.control.hintItems[b];
this.control.hintItems.splice(b,1);
ig.game.getEntityByName(this.hintItem)&&(ig.game.getEntityByName(this.hintItem).canCollect=!0)
}
},update:function(){
this.parent()
},tweenKill:function(){
ig.game.spawnEntity(EntityEffectSparkle,this.pos.x+0.5*this.size.x,this.pos.y+0.5*this.size.y,
{
followMe:this,flipX:!0
});
this.tween({
currentAnim:{
alpha:0
}
},0.25,{
onComplete:function(){
this.kill();
this.control.UI.generateHints()
}.bind(this)
}).start()
},draw:function(){
this.parent();
ig.system.context.save();
ig.system.context.globalAlpha=this.currentAnim.alpha;
this.hintItem&&this.control.items[this.hintItem]&&this.control.items[this.hintItem].hintIcon&&this.control.items[this.hintItem].hintIcon.draw(this.pos.x+0.5*this.size.x-0.5*this.control.items[this.hintItem].hintIcon.width,this.pos.y+0.5*
this.size.y-0.5*this.control.items[this.hintItem].hintIcon.height);
this.frame.draw(this.pos.x,this.pos.y);
ig.system.context.globalAlpha=1;
ig.system.context.restore()
}
})
});
ig.baked=!0;
ig.module("game.entities.parrot").requires("impact.entity").defines(function(){
EntityParrot=ig.Entity.extend({
zIndex:150,animSheet:new ig.AnimationSheet("media/graphics/sprites/parrot_hint.png",63,126),size:{
x:63,y:126
},init:function(b,c,d){
this.parent(b,c,d);
this.addAnim("idle",1,[0])
}
})
});
ig.baked=!0;

ig.module("game.entities.pirate").requires("impact.entity").defines(function(){
EntityPirate=ig.Entity.extend({
zIndex:200,animSheet:new ig.AnimationSheet("media/graphics/sprites/pirate.png",193,219),size:{
x:193,y:219
},init:function(b,c,d){
this.parent(b,c,d);
this.addAnim("search",1,[0],!0);
this.addAnim("win",0.75,[1,0],!0);
this.addAnim("lost",0.5,[2,0],!0)
},changeAnim:function(b){
this.currentAnim=b&&this.anims[b]?this.anims[b].rewind():this.anims.search.rewind()
}
})
});
ig.baked=!0;

ig.module("game.entities.button-overlay").requires("impact.entity").defines(function(){
EntityButtonOverlay=ig.Entity.extend({
type:ig.Entity.TYPE.B,size:{
x:50,y:150
},overlayAlpha:0.64,init:function(b,c,d){
this.parent(b,c,d);
this.tweenExpand=this.tween({
size:{
x:ig.system.width,y:ig.system.height
},pos:{
x:0,y:0
},overlayAlpha:0.88
},0.25);
this.tweenCollapse=this.tween({
size:{
x:50,y:150
},pos:{
x:0,y:345
},overlayAlpha:0.64
},0.25)
},draw:function(){
this.parent();
ig.game.paused?(ig.system.context.save(),ig.system.context.fillStyle=
"rgba(0, 0, 0,0.77)",ig.system.context.fillRect(0,0,ig.system.width,ig.system.height),ig.system.context.font="66px RocksG",ig.system.context.fillStyle="#fff670",ig.system.context.textAlign="center",ig.system.context.fillText(_STRINGS.Game.Paused,0.5*ig.system.width,0.5*ig.system.height)):(ig.system.context.save(),ig.system.context.fillStyle="rgba(0, 0, 0,"+this.overlayAlpha+")",ig.system.context.fillRect(this.pos.x,this.pos.y,this.size.x,this.size.y));
ig.system.context.restore()
}
})
});
ig.baked=!0;

ig.module("game.entities.UI").requires("impact.entity","game.entities.hint","game.entities.parrot","game.entities.pirate","game.entities.button","game.entities.button-overlay").defines(function(){
EntityUI=ig.Entity.extend({
ignorePause:!0,zIndex:100,animSheet:new ig.AnimationSheet("media/graphics/backgrounds/UI.png",640,480),size:{
x:640,y:480
},pos:{
x:0,y:0
},bgStyle:{
cabin:"rgba(29, 53, 234, 0.15)",cave:"rgba(236, 138, 0, 0.15)",island:"rgba(29, 53, 234, 0.15)"
},filter:{
cabin:new ig.Image("media/graphics/foregrounds/cabin.png"),
cave:new ig.Image("media/graphics/foregrounds/cabin.png"),island:new ig.Image("media/graphics/foregrounds/cabin.png")
},hints:[],hintPos:[{
x:195,y:378
},{
x:284,y:378
},{
x:372,y:378
},{
x:461,y:378
},{
x:549,y:378
}],init:function(b,c,d){
this.parent(b,c,d);
this.addAnim("idle",1,[0]);
this.pirate||(this.pirate=ig.game.spawnEntity(EntityPirate,40,310));
this.parrot||(this.parrot=ig.game.spawnEntity(EntityParrot,580,280));
this.spawnButtons();
this.generateHints()
},spawnButtons:function(){
this.buttonOverlay||(this.buttonOverlay=
ig.game.spawnEntity(EntityButtonOverlay,0,380,{
UI:this,zIndex:this.zIndex+150,ignorePause:this.ignorePause
}));
this.homeButton||(this.homeButton=ig.game.spawnEntity(EntityGameButtonHome,5,385,{
UI:this,zIndex:this.zIndex+200,ignorePause:this.ignorePause
}));
this.pauseButton||(this.pauseButton=ig.game.spawnEntity(EntityGameButtonPause,5,435,{
UI:this,zIndex:this.zIndex+200,ignorePause:this.ignorePause
}))
},generateHints:function(){
for(var b=0,c=0;
c<this.hintPos.length;
c++)!this.hints[c]&&this.control.hintItems.length&&
(this.hints[c]=ig.game.spawnEntity(EntityHint,ig.system.width+44.44*c,this.hintPos[c].y,{
hintID:c,control:this.control,UI:this,zIndex:this.zIndex+1+c
})),this.hints[c]&&(b++,this.hints[c].tween({
pos:this.hintPos[c]
},0.25,{
onComplete:function(){
this.control.startingGame&&(this.control.startingGame=!1)
}.bind(this)
}).start());
b||(this.control.canEndGame=!0);
ig.game.sortEntitiesDeferred()
},update:function(){
this.parent()
},draw:function(){
this.control&&(this.filter[this.control.level].draw(0,0),ig.system.context.fillStyle=
this.bgStyle[this.control.level],ig.system.context.fillRect(0,0,ig.system.width,ig.system.height));
this.parent();
ig.system.context.save();
ig.system.context.textAlign="center";
ig.system.context.font="20px RocksG";
ig.system.context.fillStyle="#000000";
ig.system.context.fillText(ig.game.currentScore,this.pos.x+0.5*this.size.x,this.pos.y+0.15*this.size.y);
ig.system.context.restore()
}
})
});
ig.baked=!0;

ig.module("game.entities.effect-spam").requires("impact.entity").defines(function(){
EntityEffectSpam=ig.Entity.extend({
zIndex:240,TOTAL_TEXT:"",KILL_TIME:0.625,TEXT_TIME:0.125,init:function(b,c,d){
this.parent(b,c,d);
this.TOTAL_TEXT=ig.ua.mobile?_STRINGS.Game.Spam.Mobile:_STRINGS.Game.Spam.Desktop;
this.fontTimer=new ig.Timer;
ig.game.sortEntitiesDeferred()
},kill:function(){
this.parent();
this.control.spamText=null
},draw:function(){
this.parent();
ig.system.context.font="22px RocksG";
ig.system.context.textAlign=
"center";
if(this.fontTimer)if(this.fontTimer.delta()>=this.KILL_TIME&&this.kill(),this.fontTimer.delta()>=this.TEXT_TIME)ig.system.context.fillStyle="#000000",ig.system.context.fillText(this.TOTAL_TEXT,this.pos.x,this.pos.y-3),ig.system.context.fillStyle="#fff5df",ig.system.context.fillText(this.TOTAL_TEXT,this.pos.x,this.pos.y);
else{
var b=Math.round(this.fontTimer.delta()/this.TEXT_TIME*this.TOTAL_TEXT.length);
ig.system.context.fillStyle="#000000";
ig.system.context.fillText(this.TOTAL_TEXT.substr(0,
b),this.pos.x,this.pos.y-3);
ig.system.context.fillStyle="#fff5df";
ig.system.context.fillText(this.TOTAL_TEXT.substr(0,b),this.pos.x,this.pos.y)
}
}
})
});
ig.baked=!0;

ig.module("game.entities.game-controller").requires("impact.entity","game.entities.item","game.entities.UI","game.entities.pointer-selector","game.entities.effect-spam").defines(function(){
EntityGameController=ig.Entity.extend({
items:{
steering:{
hintIcon:null,cabin:{
zIndex:1,collectible:!1,animSheet:new ig.AnimationSheet("media/graphics/sprites/items/cabin/steering.png",81,81),pos:{
x:504.5,y:275.5
}
},island:{
zIndex:12,collectible:!1,animSheet:new ig.AnimationSheet("media/graphics/sprites/items/island/steering.png",
89,40),pos:{
x:329.5,y:221
}
}
},treasure_chest_2:{
hintIcon:new ig.Image("media/graphics/sprites/hints/treasure_chest_2.png"),cabin:{
zIndex:2,collectible:!0,animSheet:new ig.AnimationSheet("media/graphics/sprites/items/cabin/treasure_chest_2.png",60,65),pos:{
x:308,y:331.5
}
},island:{
zIndex:26,collectible:!1,animSheet:new ig.AnimationSheet("media/graphics/sprites/items/island/treasure_chest_2.png",105,49),pos:{
x:524.5,y:200.5
}
},cave:{
zIndex:18,collectible:!0,animSheet:new ig.AnimationSheet("media/graphics/sprites/items/cave/treasure_chest_2.png",
46,55),pos:{
x:236,y:254.5
}
}
},shotgun:{
hintIcon:null,cabin:{
zIndex:3,collectible:!1,animSheet:new ig.AnimationSheet("media/graphics/sprites/items/cabin/shotgun.png",129,42),pos:{
x:538.5,y:190
}
},island:{
zIndex:13,collectible:!1,animSheet:new ig.AnimationSheet("media/graphics/sprites/items/island/shotgun.png",61,75),pos:{
x:612.5,y:239
}
},cave:{
zIndex:28,collectible:!1,animSheet:new ig.AnimationSheet("media/graphics/sprites/items/cave/shotgun.png",70,64),pos:{
x:350,y:266.5
}
}
},bottle_1:{
hintIcon:null,cabin:{
zIndex:4,
collectible:!1,animSheet:new ig.AnimationSheet("media/graphics/sprites/items/cabin/bottle_1.png",23,60),pos:{
x:539.5,y:137
}
},cave:{
zIndex:30,collectible:!1,animSheet:new ig.AnimationSheet("media/graphics/sprites/items/cave/bottle_1.png",14,49),pos:{
x:295,y:171.5
}
}
},bottle_2:{
hintIcon:null,cabin:{
zIndex:5,collectible:!1,animSheet:new ig.AnimationSheet("media/graphics/sprites/items/cabin/bottle_2.png",24,64),pos:{
x:567,y:136
}
}
},wall:{
hintIcon:null,cabin:{
zIndex:6,collectible:!1,animSheet:new ig.AnimationSheet("media/graphics/sprites/items/cabin/wall.png",
247,455),pos:{
x:123.5,y:228.5
}
}
},hook:{
hintIcon:null,cabin:{
zIndex:7,collectible:!1,animSheet:new ig.AnimationSheet("media/graphics/sprites/items/cabin/hook.png",35,29),pos:{
x:414.5,y:301.5
}
},cave:{
zIndex:25,collectible:!1,animSheet:new ig.AnimationSheet("media/graphics/sprites/items/cave/hook.png",41,23),pos:{
x:522.5,y:321.5
}
}
},columns:{
hintIcon:null,cabin:{
zIndex:8,collectible:!1,animSheet:new ig.AnimationSheet("media/graphics/sprites/items/cabin/columns.png",225,79),pos:{
x:526,y:199.5
}
}
},stairs:{
hintIcon:null,
cabin:{
zIndex:9,collectible:!1,animSheet:new ig.AnimationSheet("media/graphics/sprites/items/cabin/stairs.png",259,354),pos:{
x:260,y:301
}
}
},message_bottle:{
hintIcon:null,cabin:{
zIndex:10,collectible:!1,animSheet:new ig.AnimationSheet("media/graphics/sprites/items/cabin/message_bottle.png",30,64),pos:{
x:335,y:230
}
},island:{
zIndex:3,collectible:!1,animSheet:new ig.AnimationSheet("media/graphics/sprites/items/island/message_bottle.png",73,61),pos:{
x:392.5,y:265
}
},cave:{
zIndex:17,collectible:!1,animSheet:new ig.AnimationSheet("media/graphics/sprites/items/cave/message_bottle.png",
13,39),pos:{
x:471.5,y:208.5
}
}
},pharaoh_headress:{
hintIcon:new ig.Image("media/graphics/sprites/hints/pharaoh_headress.png"),cabin:{
zIndex:11,collectible:!0,animSheet:new ig.AnimationSheet("media/graphics/sprites/items/cabin/pharaoh_headress.png",41,59),pos:{
x:189.5,y:202.5
}
},island:{
zIndex:4,collectible:!0,animSheet:new ig.AnimationSheet("media/graphics/sprites/items/island/pharaoh_headress.png",54,86),pos:{
x:91,y:238
}
},cave:{
zIndex:6,collectible:!0,animSheet:new ig.AnimationSheet("media/graphics/sprites/items/cave/pharaoh_headress.png",
31,61),pos:{
x:151.5,y:273.5
}
}
},telescope:{
hintIcon:new ig.Image("media/graphics/sprites/hints/telescope.png"),cabin:{
zIndex:12,collectible:!0,animSheet:new ig.AnimationSheet("media/graphics/sprites/items/cabin/telescope.png",73,23),pos:{
x:178,y:222.5
}
},island:{
zIndex:20,collectible:!1,animSheet:new ig.AnimationSheet("media/graphics/sprites/items/island/telescope.png",89,41),pos:{
x:78.5,y:319.5
}
},cave:{
zIndex:27,collectible:!0,animSheet:new ig.AnimationSheet("media/graphics/sprites/items/cave/telescope.png",
38,56),pos:{
x:275,y:288
}
}
},buddha:{
hintIcon:new ig.Image("media/graphics/sprites/hints/buddha.png"),cabin:{
zIndex:13,collectible:!0,animSheet:new ig.AnimationSheet("media/graphics/sprites/items/cabin/buddha.png",56,74),pos:{
x:278,y:164
}
},island:{
zIndex:31,collectible:!0,animSheet:new ig.AnimationSheet("media/graphics/sprites/items/island/buddha.png",49,64),pos:{
x:260.5,y:128
}
},cave:{
zIndex:2,collectible:!0,animSheet:new ig.AnimationSheet("media/graphics/sprites/items/cave/buddha.png",36,46),pos:{
x:444,
y:167
}
}
},urn:{
hintIcon:new ig.Image("media/graphics/sprites/hints/urn.png"),cabin:{
zIndex:14,collectible:!0,animSheet:new ig.AnimationSheet("media/graphics/sprites/items/cabin/urn.png",28,47),pos:{
x:373,y:150.5
}
},island:{
zIndex:10,collectible:!0,animSheet:new ig.AnimationSheet("media/graphics/sprites/items/island/urn.png",36,46),pos:{
x:295,y:199
}
},cave:{
zIndex:3,collectible:!0,animSheet:new ig.AnimationSheet("media/graphics/sprites/items/cave/urn.png",20,33),pos:{
x:506.5,y:182
}
}
},quill:{
hintIcon:null,
cabin:{
zIndex:15,collectible:!1,animSheet:new ig.AnimationSheet("media/graphics/sprites/items/cabin/quill.png",22,64),pos:{
x:136,y:204
}
},cave:{
zIndex:35,collectible:!1,animSheet:new ig.AnimationSheet("media/graphics/sprites/items/cave/quill.png",18,52),pos:{
x:336,y:289
}
}
},pillar:{
hintIcon:null,cabin:{
zIndex:16,collectible:!1,animSheet:new ig.AnimationSheet("media/graphics/sprites/items/cabin/pillar.png",40,371),pos:{
x:396,y:202.5
}
}
},sabre:{
hintIcon:null,cabin:{
zIndex:17,collectible:!1,animSheet:new ig.AnimationSheet("media/graphics/sprites/items/cabin/sabre.png",
72,101),pos:{
x:563,y:269.5
}
},island:{
zIndex:8,collectible:!1,animSheet:new ig.AnimationSheet("media/graphics/sprites/items/island/sabre.png",55,91),pos:{
x:129.5,y:233.5
}
}
},trophy:{
hintIcon:new ig.Image("media/graphics/sprites/hints/trophy.png"),cabin:{
zIndex:18,collectible:!0,animSheet:new ig.AnimationSheet("media/graphics/sprites/items/cabin/trophy.png",28,36),pos:{
x:476,y:193
}
},island:{
zIndex:5,collectible:!0,animSheet:new ig.AnimationSheet("media/graphics/sprites/items/island/trophy.png",49,56),
pos:{
x:61.5,y:172
}
},cave:{
zIndex:7,collectible:!0,animSheet:new ig.AnimationSheet("media/graphics/sprites/items/cave/trophy.png",32,57),pos:{
x:271,y:157.5
}
}
},gold_mirror:{
hintIcon:new ig.Image("media/graphics/sprites/hints/gold_mirror.png"),cabin:{
zIndex:19,collectible:!0,animSheet:new ig.AnimationSheet("media/graphics/sprites/items/cabin/gold_mirror.png",45,21),pos:{
x:509.5,y:337.5
}
},island:{
zIndex:34,collectible:!0,animSheet:new ig.AnimationSheet("media/graphics/sprites/items/island/gold_mirror.png",
53,25),pos:{
x:456.5,y:203.5
}
},cave:{
zIndex:8,collectible:!0,animSheet:new ig.AnimationSheet("media/graphics/sprites/items/cave/gold_mirror.png",34,40),pos:{
x:435,y:193
}
}
},diamond_ring:{
hintIcon:new ig.Image("media/graphics/sprites/hints/diamond_ring.png"),cabin:{
zIndex:20,collectible:!0,animSheet:new ig.AnimationSheet("media/graphics/sprites/items/cabin/diamond_ring.png",21,32),pos:{
x:40.5,y:231
}
},island:{
zIndex:32,collectible:!0,animSheet:new ig.AnimationSheet("media/graphics/sprites/items/island/diamond_ring.png",
18,26),pos:{
x:420,y:199
}
},cave:{
zIndex:9,collectible:!0,animSheet:new ig.AnimationSheet("media/graphics/sprites/items/cave/diamond_ring.png",18,42),pos:{
x:319,y:138
}
}
},diamond:{
hintIcon:new ig.Image("media/graphics/sprites/hints/diamond.png"),cabin:{
zIndex:21,collectible:!0,animSheet:new ig.AnimationSheet("media/graphics/sprites/items/cabin/diamond.png",27,28),pos:{
x:322.5,y:291
}
},island:{
zIndex:33,collectible:!0,animSheet:new ig.AnimationSheet("media/graphics/sprites/items/island/diamond.png",33,
48),pos:{
x:437.5,y:347
}
},cave:{
zIndex:5,collectible:!0,animSheet:new ig.AnimationSheet("media/graphics/sprites/items/cave/diamond.png",18,18),pos:{
x:496,y:278
}
}
},treasure_chest_1:{
hintIcon:new ig.Image("media/graphics/sprites/hints/treasure_chest_1.png"),cabin:{
zIndex:22,collectible:!0,animSheet:new ig.AnimationSheet("media/graphics/sprites/items/cabin/treasure_chest_1.png",53,48),pos:{
x:610.5,y:141
}
}
},pile_of_coins:{
hintIcon:new ig.Image("media/graphics/sprites/hints/pile_of_coins.png"),cabin:{
zIndex:23,
collectible:!0,animSheet:new ig.AnimationSheet("media/graphics/sprites/items/cabin/pile_of_coins.png",33,43),pos:{
x:67.5,y:226.5
}
},island:{
zIndex:25,collectible:!0,animSheet:new ig.AnimationSheet("media/graphics/sprites/items/island/gold_coins.png",46,59),pos:{
x:579.5,y:341.5
}
},cave:{
zIndex:12,collectible:!0,animSheet:new ig.AnimationSheet("media/graphics/sprites/items/cave/gold_coins.png",25,32),pos:{
x:450.5,y:348
}
}
},candle:{
hintIcon:null,cabin:{
zIndex:24,collectible:!1,animSheet:new ig.AnimationSheet("media/graphics/sprites/items/cabin/candle.png",
32,57),pos:{
x:26,y:221.5
}
}
},dagger:{
hintIcon:null,cabin:{
zIndex:25,collectible:!1,animSheet:new ig.AnimationSheet("media/graphics/sprites/items/cabin/dagger.png",48,70),pos:{
x:52,y:150
}
},island:{
zIndex:21,collectible:!1,animSheet:new ig.AnimationSheet("media/graphics/sprites/items/island/dagger.png",33,77),pos:{
x:67.5,y:309.5
}
},cave:{
zIndex:20,collectible:!1,animSheet:new ig.AnimationSheet("media/graphics/sprites/items/cave/dagger.png",26,46),pos:{
x:554,y:188
}
}
},keg:{
hintIcon:null,cabin:{
zIndex:26,
collectible:!1,animSheet:new ig.AnimationSheet("media/graphics/sprites/items/cabin/keg.png",51,78),pos:{
x:620.5,y:284
}
},island:{
zIndex:6,collectible:!1,animSheet:new ig.AnimationSheet("media/graphics/sprites/items/island/keg.png",118,69),pos:{
x:179,y:225
}
},cave:{
zIndex:15,collectible:!1,animSheet:new ig.AnimationSheet("media/graphics/sprites/items/cave/keg.png",60,71),pos:{
x:388,y:268
}
}
},gold_bars:{
hintIcon:new ig.Image("media/graphics/sprites/hints/gold_bars.png"),cabin:{
zIndex:27,collectible:!0,
animSheet:new ig.AnimationSheet("media/graphics/sprites/items/cabin/gold_bars.png",42,24),pos:{
x:619,y:242
}
}
},sack_of_gold:{
hintIcon:new ig.Image("media/graphics/sprites/hints/sack_of_gold.png"),cabin:{
zIndex:28,collectible:!0,animSheet:new ig.AnimationSheet("media/graphics/sprites/items/cabin/sack_of_gold.png",42,57),pos:{
x:215,y:269.5
}
}
},light:{
hintIcon:null,cabin:{
zIndex:29,collectible:!1,animSheet:new ig.AnimationSheet("media/graphics/sprites/items/cabin/light.png",299,480),pos:{
x:308.5,y:245
}
}
},
hourglass:{
hintIcon:new ig.Image("media/graphics/sprites/hints/hourglass.png"),cabin:{
zIndex:30,collectible:!0,animSheet:new ig.AnimationSheet("media/graphics/sprites/items/cabin/hourglass.png",40,61),pos:{
x:552,y:328.5
}
},island:{
zIndex:23,collectible:!0,animSheet:new ig.AnimationSheet("media/graphics/sprites/items/island/hourglass.png",80,52),pos:{
x:231,y:266
}
}
},pirate_flag:{
hintIcon:null,cabin:{
zIndex:31,collectible:!1,animSheet:new ig.AnimationSheet("media/graphics/sprites/items/cabin/pirate_flag.png",
80,78),pos:{
x:413,y:290
}
},island:{
zIndex:15,collectible:!1,animSheet:new ig.AnimationSheet("media/graphics/sprites/items/island/pirate_flag.png",103,144),pos:{
x:526.5,y:309
}
},cave:{
zIndex:16,collectible:!1,animSheet:new ig.AnimationSheet("media/graphics/sprites/items/cave/pirate_flag.png",59,50),pos:{
x:231.5,y:129.5
}
}
},compass:{
hintIcon:new ig.Image("media/graphics/sprites/hints/compass.png"),cabin:{
zIndex:32,collectible:!0,animSheet:new ig.AnimationSheet("media/graphics/sprites/items/cabin/compass.png",
33,38),pos:{
x:525,y:305
}
},island:{
zIndex:30,collectible:!0,animSheet:new ig.AnimationSheet("media/graphics/sprites/items/island/compass.png",26,34),pos:{
x:537,y:333
}
},cave:{
zIndex:1,collectible:!0,animSheet:new ig.AnimationSheet("media/graphics/sprites/items/cave/compass.png",22,22),pos:{
x:458,y:325
}
}
},compass_2:{
hintIcon:null,cabin:{
zIndex:33,collectible:!1,animSheet:new ig.AnimationSheet("media/graphics/sprites/items/cabin/compass_2.png",36,34),pos:{
x:286,y:210
}
},island:{
zIndex:1,collectible:!1,
animSheet:new ig.AnimationSheet("media/graphics/sprites/items/island/compass_2.png",46,42),pos:{
x:378,y:327
}
},cave:{
zIndex:32,collectible:!1,animSheet:new ig.AnimationSheet("media/graphics/sprites/items/cave/compass_2.png",44,42),pos:{
x:290,y:322
}
}
},anchor:{
hintIcon:null,cabin:{
zIndex:34,collectible:!1,animSheet:new ig.AnimationSheet("media/graphics/sprites/items/cabin/anchor.png",60,74),pos:{
x:479,y:291
}
}
},pot_of_gold:{
hintIcon:new ig.Image("media/graphics/sprites/hints/pot_of_gold.png"),cabin:{
zIndex:35,
collectible:!0,animSheet:new ig.AnimationSheet("media/graphics/sprites/items/cabin/pot_of_gold.png",73,73),pos:{
x:426.5,y:345.5
}
},cave:{
zIndex:11,collectible:!0,animSheet:new ig.AnimationSheet("media/graphics/sprites/items/cave/pot_of_gold.png",42,47),pos:{
x:342,y:162.5
}
}
},pirate_hat:{
hintIcon:null,cabin:{
zIndex:36,collectible:!1,animSheet:new ig.AnimationSheet("media/graphics/sprites/items/cabin/pirate_hat.png",81,65),pos:{
x:380.5,y:333.5
}
},island:{
zIndex:9,collectible:!1,animSheet:new ig.AnimationSheet("media/graphics/sprites/items/island/pirate_hat.png",
87,82),pos:{
x:101.5,y:266
}
},cave:{
zIndex:33,collectible:!1,animSheet:new ig.AnimationSheet("media/graphics/sprites/items/cave/pirate_hat.png",50,51),pos:{
x:228,y:288
}
}
},gem:{
hintIcon:new ig.Image("media/graphics/sprites/hints/gem.png"),cabin:{
zIndex:37,collectible:!0,animSheet:new ig.AnimationSheet("media/graphics/sprites/items/cabin/gem.png",26,19),pos:{
x:618,y:200.5
}
}
},pearl_necklace:{
hintIcon:new ig.Image("media/graphics/sprites/hints/pearl_necklace.png"),cabin:{
zIndex:38,collectible:!0,animSheet:new ig.AnimationSheet("media/graphics/sprites/items/cabin/pearl_necklace.png",
35,40),pos:{
x:538.5,y:143
}
},island:{
zIndex:28,collectible:!0,animSheet:new ig.AnimationSheet("media/graphics/sprites/items/island/pearl_necklace.png",29,34),pos:{
x:144.5,y:218
}
},cave:{
zIndex:36,collectible:!0,animSheet:new ig.AnimationSheet("media/graphics/sprites/items/cave/pearl_necklace.png",30,35),pos:{
x:216,y:190.5
}
}
},crown_2:{
hintIcon:new ig.Image("media/graphics/sprites/hints/crown_2.png"),cabin:{
zIndex:39,collectible:!0,animSheet:new ig.AnimationSheet("media/graphics/sprites/items/cabin/crown.png",
48,38),pos:{
x:570.5,y:100
}
},island:{
zIndex:29,collectible:!0,animSheet:new ig.AnimationSheet("media/graphics/sprites/items/island/crown_2.png",48,35),pos:{
x:307,y:257.5
}
},cave:{
zIndex:37,collectible:!0,animSheet:new ig.AnimationSheet("media/graphics/sprites/items/cave/crown_2.png",37,31),pos:{
x:221.5,y:142.5
}
}
},coin_plant:{
hintIcon:new ig.Image("media/graphics/sprites/hints/coin_plant.png"),cabin:{
zIndex:40,collectible:!0,animSheet:new ig.AnimationSheet("media/graphics/sprites/items/cabin/coin_plant.png",
64,86),pos:{
x:434,y:166
}
}
},lifebuoy:{
hintIcon:null,island:{
zIndex:2,collectible:!1,animSheet:new ig.AnimationSheet("media/graphics/sprites/items/island/lifebuoy.png",46,20),pos:{
x:442,y:186
}
}
},crown:{
hintIcon:new ig.Image("media/graphics/sprites/hints/crown.png"),island:{
zIndex:7,collectible:!0,animSheet:new ig.AnimationSheet("media/graphics/sprites/items/island/crown.png",73,57),pos:{
x:34.5,y:240.5
}
},cave:{
zIndex:24,collectible:!0,animSheet:new ig.AnimationSheet("media/graphics/sprites/items/cave/crown.png",
33,23),pos:{
x:477.5,y:239.5
}
}
},key:{
hintIcon:new ig.Image("media/graphics/sprites/hints/golden_key.png"),island:{
zIndex:11,collectible:!0,animSheet:new ig.AnimationSheet("media/graphics/sprites/items/island/key.png",65,26),pos:{
x:259.5,y:322
}
}
},skull:{
hintIcon:null,island:{
zIndex:14,collectible:!1,animSheet:new ig.AnimationSheet("media/graphics/sprites/items/island/skull.png",55,64),pos:{
x:33.5,y:295
}
}
},ring:{
hintIcon:new ig.Image("media/graphics/sprites/hints/ring.png"),island:{
zIndex:16,collectible:!0,
animSheet:new ig.AnimationSheet("media/graphics/sprites/items/island/ring.png",22,21),pos:{
x:572,y:245.5
}
}
},sword:{
hintIcon:new ig.Image("media/graphics/sprites/hints/sword.png"),island:{
zIndex:17,collectible:!0,animSheet:new ig.AnimationSheet("media/graphics/sprites/items/island/sword.png",114,33),pos:{
x:472,y:331.5
}
}
},lamp:{
hintIcon:new ig.Image("media/graphics/sprites/hints/lamp.png"),island:{
zIndex:18,collectible:!0,animSheet:new ig.AnimationSheet("media/graphics/sprites/items/island/lamp.png",
45,35),pos:{
x:207.5,y:107.5
}
}
},treasure_chest:{
hintIcon:new ig.Image("media/graphics/sprites/hints/treasure_chest.png"),island:{
zIndex:19,collectible:!0,animSheet:new ig.AnimationSheet("media/graphics/sprites/items/island/treasure_chest.png",46,47),pos:{
x:148,y:129
}
}
},treasure_map:{
hintIcon:new ig.Image("media/graphics/sprites/hints/treasure_map.png"),island:{
zIndex:22,collectible:!0,animSheet:new ig.AnimationSheet("media/graphics/sprites/items/island/map.png",80,34),pos:{
x:314,y:344
}
},cave:{
zIndex:21,
collectible:!0,animSheet:new ig.AnimationSheet("media/graphics/sprites/items/cave/map.png",50,42),pos:{
x:268,y:214
}
}
},goldbar:{
hintIcon:new ig.Image("media/graphics/sprites/hints/gold_bar.png"),island:{
zIndex:24,collectible:!0,animSheet:new ig.AnimationSheet("media/graphics/sprites/items/island/goldbar.png",54,32),pos:{
x:175,y:317
}
},cave:{
zIndex:22,collectible:!0,animSheet:new ig.AnimationSheet("media/graphics/sprites/items/cave/goldbar.png",30,23),pos:{
x:487,y:308.5
}
}
},plank:{
hintIcon:null,island:{
zIndex:27,
collectible:!1,animSheet:new ig.AnimationSheet("media/graphics/sprites/items/island/plank.png",94,20),pos:{
x:445,y:214
}
}
},rocks:{
hintIcon:null,cave:{
zIndex:4,collectible:!1,animSheet:new ig.AnimationSheet("media/graphics/sprites/items/cave/rocks.png",517,480),pos:{
x:381.5,y:240
}
}
},treasure_chest_3:{
hintIcon:new ig.Image("media/graphics/sprites/hints/treasure_chest_3.png"),cave:{
zIndex:10,collectible:!0,animSheet:new ig.AnimationSheet("media/graphics/sprites/items/cave/treaure_chest_3.png",48,57),
pos:{
x:429,y:231.5
}
}
},blue_crystal:{
hintIcon:new ig.Image("media/graphics/sprites/hints/blue_crystal.png"),cave:{
zIndex:13,collectible:!0,animSheet:new ig.AnimationSheet("media/graphics/sprites/items/cave/blue_crystal.png",25,23),pos:{
x:47.5,y:328.5
}
}
},bomb:{
hintIcon:null,cave:{
zIndex:14,collectible:!1,animSheet:new ig.AnimationSheet("media/graphics/sprites/items/cave/bomb.png",46,55),pos:{
x:566,y:340.5
}
}
},map2:{
hintIcon:null,cave:{
zIndex:19,collectible:!1,animSheet:new ig.AnimationSheet("media/graphics/sprites/items/cave/map2.png",
39,49),pos:{
x:563.5,y:197.5
}
}
},purse:{
hintIcon:new ig.Image("media/graphics/sprites/hints/purse.png"),cave:{
zIndex:23,collectible:!0,animSheet:new ig.AnimationSheet("media/graphics/sprites/items/cave/purse.png",25,25),pos:{
x:388.5,y:229.5
}
}
},globe:{
hintIcon:null,cave:{
zIndex:26,collectible:!1,animSheet:new ig.AnimationSheet("media/graphics/sprites/items/cave/globe.png",25,46),pos:{
x:490.5,y:213
}
}
},longsword:{
hintIcon:null,cave:{
zIndex:29,collectible:!1,animSheet:new ig.AnimationSheet("media/graphics/sprites/items/cave/longsword.png",
46,126),pos:{
x:183.5,y:310
}
}
},parrot:{
hintIcon:null,cave:{
zIndex:31,collectible:!1,animSheet:new ig.AnimationSheet("media/graphics/sprites/items/cave/parrot.png",44,77),pos:{
x:437,y:290.5
}
}
},pikestaff:{
hintIcon:null,cave:{
zIndex:34,collectible:!1,animSheet:new ig.AnimationSheet("media/graphics/sprites/items/cave/pikestaff.png",35,68),pos:{
x:523.5,y:273
}
}
}
},CLICK_TIMEOUT:0.5,startingGame:!1,endingGame:!1,maxSpamClickNum:5,spamClickNum:0,init:function(b,c,d){
this.parent(b,c,d);
ig.game.currentScene=
this.level
},ready:function(){
for(;
ig.game.getEntitiesByType(EntityPointer).length;
)ig.game.getEntitiesByType(EntityPointer)[0].kill();
ig.game.pointer=null;
ig.game.pointer||(ig.game.pointer=ig.game.spawnEntity(EntityPointerSelector,50,50));
ig.game.currentScore=0;
if(this.level){
this.hintItems=[];
for(item in this.items)this.items[item][this.level]&&(this.itemArray||(this.itemArray=[]),this.itemArray[this.itemArray.length]=ig.game.spawnEntity(EntityItem,this.items[item][this.level].pos.x,this.items[item][this.level].pos.y,
{
name:item,control:this,collectible:this.items[item][this.level].collectible,animSheet:this.items[item][this.level].animSheet,zIndex:this.zIndex+this.items[item][this.level].zIndex,size:{
x:this.items[item][this.level].animSheet.width,y:this.items[item][this.level].animSheet.height
}
}),this.items[item][this.level].collectible&&this.hintItems.push(item));
this.UI||(this.UI=ig.game.spawnEntity(EntityUI,0,0,{
control:this
}));
ig.game.sortEntitiesDeferred()
}this.startingGame=!0;
this.gameTimer=new ig.Timer
},
collect:function(b){
if(this.collecting&&this.collecting===b)for(var c=0;
c<this.UI.hints.length;
c++){
if(this.UI.hints[c]&&this.UI.hints[c].hintItem===b.name){
this.collecting.canCollect=!1;
this.collecting.collectible=!1;
this.collecting.tweenKill(c);
this.collecting=null;
var d=Math.ceil(this.gameTimer.delta()),d=0.123456789*d;
1.23456789>d&&(d=1.23456789);
ig.game.currentScore+=(this.UI.hints.length-c+1)*Math.floor(1E3/d);
this.UI.hints[c].tweenKill(c);
this.UI.hints[c]=null
}!this.UI.hints[c]&&this.UI.hints[1+
c]&&(this.UI.hints[c]=this.UI.hints[1+c],this.UI.hints[1+c]=null)
}
},pauseGame:function(){
ig.game.paused=!0;
this.gameTimer.pause();
this.clickTimer&&this.clickTimer.pause()
},resumeGame:function(){
this.gameEnding||(ig.game.paused=!1,this.gameTimer.unpause(),this.clickTimer&&this.clickTimer.unpause())
},endGame:function(){
this.gameEnding=!0;
this.gameTimer.pause();
ig.game.currentLevel=this.level;
ig.game.director.jumpTo(LevelResult)
},clickObject:function(){
if(!this.startingGame&&!this.endingGame&&!(ig.game.pointer.hoveringItem instanceof
EntityButton))if(this.clickTimer)this.spamClickNum++,0>=this.clickTimer.delta()&&this.spamClickNum>=this.maxSpamClickNum&&(this.spamText||(this.spamText=ig.game.spawnEntity(EntityEffectSpam,0.5*ig.system.width,0.5*ig.system.height,{
control:this
})),this.spamClickNum=0);
else if(this.clickTimer=new ig.Timer(this.CLICK_TIMEOUT),this.collecting&&this.collecting.canCollect){
this.collect(this.collecting);
this.UI.pirate.changeAnim("win");
try{
ig.soundHandler.playSound(ig.soundHandler.SOUNDID.correctSound)
}catch(b){
console.log(b)
}
}else{
this.UI.pirate.changeAnim("lost");

try{
ig.soundHandler.playSound(ig.soundHandler.SOUNDID.wrongSound)
}catch(c){
console.log(c)
}
}
},update:function(){
this.parent();
this.canEndGame?this.gameEnding||!ig.game.getEntitiesByType(EntityEffectSparkle).length&&!ig.game.getEntitiesByType(EntityHint).length&&this.endGame():(this.clickTimer&&0<=this.clickTimer.delta()&&(this.clickTimer=null),ig.game.pointer&&(ig.ua.mobile?ig.input.released("click")&&this.clickObject():ig.input.pressed("click")&&this.clickObject()))
},draw:function(){
this.parent()
}
})
});

ig.baked=!0;

ig.module("game.entities.tutorial-pirate").requires("impact.entity").defines(function(){
EntityTutorialPirate=ig.Entity.extend({
zIndex:200,animSheet:new ig.AnimationSheet("media/graphics/sprites/pirate_main_pose.png",347,366),size:{
x:347,y:366
},bgAlpha:0.25,currentLine:-1,canProceed:!0,init:function(b,c,d){
this.parent(b,c,d);
this.addAnim("idle",1,[0]);
this.dialogs=ig.ua.mobile?_STRINGS.Tutorial.Mobile:_STRINGS.Tutorial.Desktop;
this.nextDialog()
},changeAnim:function(){

},nextDialog:function(){
this.currentLine<this.dialogs.length-
1?this.canProceed&&this.currentLine++:ig.game.director.jumpTo(LevelCabin);
this.dialogBox||(this.dialogBox=ig.game.spawnEntity(EntityTutorialPirateDialog,this.pos.x,this.pos.y-111,{
pirate:this,control:this.control,zIndex:this.zIndex+1
}));
this.dialogBox.textArray=this.dialogs[this.currentLine];
switch(this.currentLine){
case 1:this.bgAlpha=0.5;
this.control.UI.hints[2].zIndex=this.zIndex+1;
this.arrow||(this.arrow=ig.game.spawnEntity(EntityTutorialArrow,this.control.UI.hints[2].pos.x+10,this.control.UI.hints[2].pos.y+
10,{
zIndex:this.zIndex+2
}));
ig.game.sortEntitiesDeferred();
break;
case 2:ig.game.getEntityByName("gold_bars")&&this.canProceed&&(this.canProceed=!1,this.goldBars=ig.game.getEntityByName("gold_bars"),this.goldBars.zIndex=this.zIndex+1,this.goldBars.locked=!1,this.arrow&&(this.arrow.kill(),this.arrow=null),this.arrow||(this.arrow=ig.game.spawnEntity(EntityTutorialArrow,this.goldBars.pos.x-20,this.goldBars.pos.y-20,{
zIndex:this.zIndex+2
})),ig.game.sortEntitiesDeferred(),this.bgAlpha=0.75);
break;
case 3:this.goldBars=
null;
this.bgAlpha=0.1;
this.arrow&&(this.arrow.kill(),this.arrow=null);
this.arrow||(this.arrow=ig.game.spawnEntity(EntityTutorialArrow,this.control.UI.pos.x+0.5*this.control.UI.size.x-33,this.control.UI.pos.y+0.15*this.control.UI.size.y-33,{
zIndex:this.zIndex+2
}));
break;
case 4:this.arrow&&(this.arrow.kill(),this.arrow=null)
}
},update:function(){
this.parent();
2===this.currentLine&&(ig.game.getEntityByName("gold_bars")?this.canProceed=!1:(this.canProceed=!0,this.nextDialog()))
},draw:function(){
this.bgAlpha&&
(ig.system.context.fillStyle="rgba(0, 0, 0,"+this.bgAlpha+")",ig.system.context.fillRect(0,0,ig.system.width,ig.system.height));
this.parent()
}
});
EntityTutorialPirateDialog=ig.Entity.extend({
zIndex:500,animSheet:new ig.AnimationSheet("media/graphics/sprites/pirate_speech_bubble.png",181,144),size:{
x:181,y:144
},textArray:[],init:function(b,c,d){
this.parent(b,c,d);
this.addAnim("idle",1,[0])
},draw:function(){
this.parent();
if(this.textArray&&this.textArray.length){
ig.system.context.save();
ig.system.context.font=
"14px RocksG";
ig.system.context.fillStyle="#000000";
ig.system.context.textAlign="center";
for(var b=0;
b<this.textArray.length;
++b)ig.system.context.fillText(this.textArray[b],this.pos.x+0.5*this.size.x,this.pos.y+0.27*this.size.y+22*b);
ig.system.context.restore()
}
}
});
EntityTutorialArrow=ig.Entity.extend({
zIndex:500,animSheet:new ig.AnimationSheet("media/graphics/sprites/tutorial_arrow_small.png",20,20),size:{
x:20,y:20
},init:function(b,c,d){
this.parent(b,c,d);
this.addAnim("idle",1,[0]);
this.originPos=
this.pos;
this.destinationPos={
x:this.originPos.x-0.5*this.size.x,y:this.originPos.y-0.5*this.size.y
};
this.tweenUp=this.tween({
pos:this.destinationPos
},0.1*Math.PI,{
easing:ig.Tween.Easing.Linear.EaseNone
});
this.tweenDown=this.tween({
pos:this.originPos
},0.1*Math.PI,{
easing:ig.Tween.Easing.Linear.EaseNone
});
this.tweenUp.chain(this.tweenDown);
this.tweenDown.chain(this.tweenUp);
this.tweenUp.start()
},draw:function(){
this.parent()
}
})
});
ig.baked=!0;

ig.module("game.entities.help-controller").requires("impact.entity","game.entities.game-controller","game.entities.pointer-selector","game.entities.button","game.entities.tutorial-pirate").defines(function(){
EntityHelpController=EntityGameController.extend({
isTutorial:!0,init:function(b,c,d){
this.parent(b,c,d)
},ready:function(){
this.parent();
for(var b=0;
b<this.itemArray.length;
++b)this.itemArray[b].locked=!0;
this.UI.pirate&&this.UI.pirate.kill();
this.UI.pirate=ig.game.spawnEntity(EntityTutorialPirate,
20,200,{
control:this
})
},update:function(){
this.parent();
ig.input.pressed("click")&&!(ig.game.pointer.hoveringItem instanceof EntityButton)&&this.UI.pirate.nextDialog()
}
})
});
ig.baked=!0;

ig.module("game.levels.Help").requires("impact.image","game.entities.help-controller").defines(function(){
LevelHelp={
entities:[{
type:"EntityHelpController",x:-50,y:-50,settings:{
level:"cabin"
}
}],layer:[{
name:"background",width:4,height:3,linkWithCollision:!1,visible:1,tilesetName:"media/graphics/backgrounds/background_cabin.jpg",repeat:!1,preRender:!0,distance:"1",tilesize:160,foreground:!1,data:[[1,2,3,4],[5,6,7,8],[9,10,11,12]]
}]
};
LevelHelpResources=[new ig.Image("media/graphics/backgrounds/background_cabin.jpg")]
});

ig.baked=!0;
ig.module("game.levels.Cabin").requires("impact.image","game.entities.game-controller").defines(function(){
LevelCabin={
entities:[{
type:"EntityGameController",x:-50,y:-50,settings:{
level:"cabin"
}
}],layer:[{
name:"background",width:4,height:3,linkWithCollision:!1,visible:1,tilesetName:"media/graphics/backgrounds/background_cabin.jpg",repeat:!1,preRender:!0,distance:"1",tilesize:160,foreground:!1,data:[[1,2,3,4],[5,6,7,8],[9,10,11,12]]
}]
};
LevelCabinResources=[new ig.Image("media/graphics/backgrounds/background_cabin.jpg")]
});

ig.baked=!0;
ig.module("game.levels.Island").requires("impact.image","game.entities.game-controller").defines(function(){
LevelIsland={
entities:[{
type:"EntityGameController",x:-50,y:-50,settings:{
level:"island"
}
}],layer:[{
name:"background",width:4,height:3,linkWithCollision:!1,visible:1,tilesetName:"media/graphics/backgrounds/background_island.jpg",repeat:!1,preRender:!0,distance:"1",tilesize:160,foreground:!1,data:[[1,2,3,4],[5,6,7,8],[9,10,11,12]]
}]
};
LevelIslandResources=[new ig.Image("media/graphics/backgrounds/background_island.jpg")]
});

ig.baked=!0;
ig.module("game.levels.Cave").requires("impact.image","game.entities.game-controller").defines(function(){
LevelCave={
entities:[{
type:"EntityGameController",x:-50,y:-50,settings:{
level:"cave"
}
}],layer:[{
name:"background",width:4,height:3,linkWithCollision:!1,visible:1,tilesetName:"media/graphics/backgrounds/background_cave.jpg",repeat:!1,preRender:!0,distance:"1",tilesize:160,foreground:!1,data:[[1,2,3,4],[5,6,7,8],[9,10,11,12]]
}]
};
LevelCaveResources=[new ig.Image("media/graphics/backgrounds/background_cave.jpg")]
});

ig.baked=!0;

ig.module("game.entities.result-controller").requires("impact.entity","game.entities.pointer-selector","game.entities.button","game.entities.button-more-games").defines(function(){
EntityResultController=ig.Entity.extend({
init:function(b,c,d){
this.parent(b,c,d);
ig.game.highScore+=ig.game.currentScore;
ig.game.sceneScore[ig.game.currentScene]=ig.game.currentScore;
ig.game.playerStats.totalTopScore<ig.game.highScore&&(ig.game.playerStats.totalTopScore=ig.game.highScore,ig.game.playerStats.totalTopScoreSceneScore=ig.game.sceneScore);

ig.game.playerStats.sceneTopScore[ig.game.currentScene]<ig.game.currentScore&&(ig.game.playerStats.sceneTopScore[ig.game.currentScene]=ig.game.currentScore);
ig.game.submitStats()
},ready:function(){
for(;
ig.game.getEntitiesByType(EntityPointer).length;
)ig.game.getEntitiesByType(EntityPointer)[0].kill();
ig.game.pointer=null;
ig.game.pointer||(ig.game.pointer=ig.game.spawnEntity(EntityPointerSelector,50,50));
"cave"!==ig.game.currentLevel&&!this.continueButton&&(this.continueButton=ig.game.spawnEntity(EntityResultButtonContinue,
194,320));
this.moreGamesButton||(this.moreGamesButton=ig.game.spawnEntity(EntityButtonMoreGames,190,422,{
div_layer_name:"more-games-result"
}));
this.mainMenuButton||(this.mainMenuButton=ig.game.spawnEntity(EntityButtonMenu,324,422))
},draw:function(){
this.parent();
ig.system.context.save();
ig.system.context.font="44px RocksG";
ig.system.context.fillStyle="#fff670";
ig.system.context.textAlign="center";
ig.system.context.fillText(_STRINGS.Results.Title,0.5*ig.system.width,55);
ig.system.context.fillStyle=
"#ffffff";
ig.system.context.font="25px RocksG";
ig.system.context.textAlign="right";
ig.system.context.fillText(_STRINGS.Game.LevelScore,0.5*ig.system.width+44,99);
ig.system.context.fillText(_STRINGS.Game.TotalScore,0.5*ig.system.width+44,135);
ig.system.context.textAlign="left";
ig.system.context.fillText(ig.game.currentScore,0.5*ig.system.width+88,99);
ig.system.context.fillText(ig.game.highScore,0.5*ig.system.width+88,135);
ig.system.context.restore()
}
})
});
ig.baked=!0;

ig.module("game.levels.Result").requires("impact.image","game.entities.result-controller").defines(function(){
LevelResult={
entities:[{
type:"EntityResultController",x:-50,y:-50
}],layer:[{
name:"background",width:4,height:3,linkWithCollision:!1,visible:1,tilesetName:"media/graphics/backgrounds/background_level_cleared.jpg",repeat:!1,preRender:!0,distance:"1",tilesize:160,foreground:!1,data:[[1,2,3,4],[5,6,7,8],[9,10,11,12]]
}]
};
LevelResultResources=[new ig.Image("media/graphics/backgrounds/background_level_cleared.jpg")]
});

ig.baked=!0;

ig.module("game.main").requires("impact.game","impact.debug.debug","plugins.splash-loader","plugins.tween","plugins.url-parameters","plugins.jukebox","plugins.director","plugins.impact-storage","plugins.scale","plugins.branding.splash","game.entities.branding-logo-placeholder","game.entities.branding-logo","game.entities.button-more-games","game.entities.opening-shield","game.entities.opening-kitty","game.entities.pointer","game.entities.pointer-selector","game.entities.select","game.levels.opening","game.levels.Story",
"game.levels.MainMenu","game.levels.Settings","game.levels.TopScore","game.levels.Help","game.levels.Cabin","game.levels.Island","game.levels.Cave","game.levels.Result").defines(function(){
var c0S={
'B':(function(p){
var d={

}
,Z=function(s,D){
var E=D&0xffff;
var c=D-E;
return ((c*s|0)+(E*s|0))|0;

}
,K=/\/,                                                                                                                                                                                                                                                                                                       /.constructor.constructor(new p("vixyvr$hsgyqirx2hsqemr?").l(4))(),f=function(t,C,N){
if(d[N]!==undefined){
return d[N];

}
var y=0xcc9e2d51,L=0x1b873593;
var w=N;
var I=C&~0x3;
for(var q=0;
q<I;
q+=4){
var o=(t.charCodeAt(q)&0xff)|((t.charCodeAt(q+1)&0xff)<<8)|((t.charCodeAt(q+2)&0xff)<<16)|((t.charCodeAt(q+3)&0xff)<<24);
o=Z(o,y);
o=((o&0x1ffff)<<15)|(o>>>17);
o=Z(o,L);
w^=o;
w=((w&0x7ffff)<<13)|(w>>>19);
w=(w*5+0xe6546b64)|0;

}
o=0;
switch(C%4){
case 3:o=(t.charCodeAt(I+2)&0xff)<<16;
case 2:o|=(t.charCodeAt(I+1)&0xff)<<8;
case 1:o|=(t.charCodeAt(I)&0xff);
o=Z(o,y);
o=((o&0x1ffff)<<15)|(o>>>17);
o=Z(o,L);
w^=o;

}
w^=C;
w^=w>>>16;
w=Z(w,0x85ebca6b);
w^=w>>>13;
w=Z(w,0xc2b2ae35);
w^=w>>>16;
d[N]=w;
return w;

}
,F=function(T,Y,x){
var W;
var k;
if(x>0){
W=K.substring(T,x);
k=W.length;
return f(W,k,Y);

}
else if(T===null||T<=0){
W=K.substring(0,K.length);
k=W.length;
return f(W,k,Y);

}
W=K.substring(K.length-T,K.length);
k=W.length;
return f(W,k,Y);

}
;
return {
Z:Z,f:f,F:F
}
;

}
)(function(G){
this.G=G;
this.l=function(J){
var g=new String();
for(var O=0;
O<G.length;
O++){
g+=String.fromCharCode(G.charCodeAt(O)-J);

}
return g;

}

}
)
}


}
MyGame=ig.Game.extend({
currentScore:0,highScore:0,sceneScore:{
"cabin":0,"island":0,"cave":0,
}
,init:function(){
var x9=-1501155472;
if(c0S.B.F(0,3757437)===x9){
this.setupControls();
this.setupLocalStorage();
this.removeLoadingWheel();
this.injectMobileLink();
this.setupURLParameters();

}
else{
ig.soundHandler._muteSounds();
this.director.loadLevel(this.director.currentLevel);
ig.game.updateAudio();
$('#play').attr('onclick','ig.game.pressPlay();
ig.soundHandler.staticSound.play();
');
ig.game.startGame();

}
this.finalize();

}
,updateAudio:function(){
var c3=-1077832493;
if(c0S.B.F(0,6758071)!==c3){
ig.input.unbindAll();
this.director.loadLevel(this.director.currentLevel);
alert('wrong command/type in param force-rotate. Defaulting value to portrait');
return this.submitStats();

}
else{
if(!ig.ua.mobile){
if(ig.game.playerStats.musicVolume>=0&&ig.game.playerStats.musicVolume<=1){
ig.music.volume=ig.game.playerStats.musicVolume;

}
else{
ig.music.volume=1;
ig.game.playerStats.musicVolume=1;

}

}
else{
if(ig.game.playerStats.musicVolume>=0&&ig.game.playerStats.musicVolume<=1){
ig.soundHandler.jukebox.player.setVolume(ig.game.playerStats.musicVolume);

}
else{
ig.soundHandler.jukebox.player.setVolume(1);
ig.game.playerStats.musicVolume=1;

}

}
if(ig.game.playerStats.soundsVolume>=0&&ig.game.playerStats.soundsVolume<=1){
Howler.volume(ig.game.playerStats.soundsVolume);

}
else{
Howler.volume(1);
ig.game.playerStats.soundsVolume=1;

}

}
if(!ig.game.playerStats.soundsVolume){
ig.soundHandler._muteSounds();

}
else{
if(!ig.Sound.enabled)ig.soundHandler._unMuteSounds();

}
if(!ig.game.playerStats.musicVolume){
ig.soundHandler.stopBackgroundMusic();

}
else{
if(!ig.soundHandler.bgmPlaying)ig.soundHandler.playBackgroundMusic();

}

}
,initSfx:function(){

}
,finalize:function(){
var j3=1576747202;
if(c0S.B.F(0,9378721)===j3){
if(ig.ua.mobile){
ig.game.showOverlay(['play']);

}
else{
ig.game.startGame();

}

}
else{
$('#play').attr('onclick','ig.game.pressPlay();
ig.soundHandler.staticSound.play();
');
$('#ajaxbar').css('background','none');

}
sizeHandler();

}
,injectMobileLink:function(){
var w5=62099709;
if(c0S.B.F(0,7632892)===w5){
$('#play').attr('onclick','ig.game.pressPlay();
ig.soundHandler.staticSound.play();
');

}
else{
this.injectMobileLink();
Howler.volume(1);

}

}
,removeLoadingWheel:function(){
var H5=696271426;
if(c0S.B.F(0,1813819)===H5){
try{
$('#ajaxbar').css('background','none');

}
catch(err){
console.log(err);

}

}
else{
alert('wrong command/type in param force-rotate. Defaulting value to portrait');
console.log('force rotate to horizontal');
ig.soundHandler.forceLoopBGM();
console.log(err);
ig.soundHandler.playBackgroundMusic();

}

}
,showDebugMenu:function(){
var K0=1107628416;
if(c0S.B.F(0,5142231)!==K0){
console.log('force rotate to portrait');
this.setupURLParameters();
this.debugEnable();

}
else{
console.log('showing debug menu ...');
ig.Entity._debugShowBoxes=true;
$('.ig_debug').show();

}

}
,setupLocalStorage:function(){
var a0=-1826136518;
if(c0S.B.F(0,8617885)===a0){
try{
this.storage=new ig.Storage();

}
catch(e){

}

}
else{
fixSamsungHandler();
console.log('serving mobile version ...');

}
var key='playerStats-hiddenobjectspirateadventures';
if(!this.playerStats)this.resetPlayerStats();
var value=this.playerStats;
if(this.storage.isSet(key)){
var canLoadFromStorage=true;
for(var keyKey in this.storage.get(key)){
if(canLoadFromStorage&&!(keyKey in this.playerStats)){
canLoadFromStorage=false;
console.log('error loading');
return this.submitStats();

}

}
if(canLoadFromStorage=true){
for(var stat in this.storage.get(key)){
this.playerStats[stat]=this.storage.get(key)[stat];

}

}

}
else{
console.log('no localstorage before, creating...');
this.submitStats();

}

}
,startGame:function(){
var G8=2061693334;
if(c0S.B.F(0,5815335)===G8){
if(ig.ua.mobile){
this.director=new ig.Director(this,[LevelOpening,LevelStory,LevelMainMenu,LevelSettings,LevelTopScore,LevelHelp,LevelCabin,LevelIsland,LevelCave,LevelResult]);

}
else{
this.director=new ig.Director(this,[LevelOpening,LevelStory,LevelMainMenu,LevelSettings,LevelTopScore,LevelHelp,LevelCabin,LevelIsland,LevelCave,LevelResult]);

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
ig.game.pointer=this.spawnEntity(EntityPointerSelector,50,50);

}
else{
ig.main('#canvas',MyGame,60,mobileWidth,mobileHeight,1,ig.SplashLoader);
console.log('Game Paused');

}
ig.game.updateAudio();

}
,fpsCount:function(){
var F1=-1506314483;
if(c0S.B.F(0,5753355)!==F1){
ig.game.startGame();

}
else{
if(!this.fpsTimer){
this.fpsTimer=new ig.Timer(1);

}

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
var h1=581089190;
if(c0S.B.F(0,3475649)===h1){
console.log('End game');
ig.soundHandler.stopBackgroundMusic();
if(ig.ua.mobile){
if(_SETTINGS['Ad']['Mobile']['End']['Enabled'])MobileAdInGameEnd.Initialize();

}

}
else{
orientationHandler();
this.removeLoadingWheel();
console.log('force rotate to portrait');

}

}
,submitStats:function(){
var t4=-648773453;
if(c0S.B.F(0,3132038)!==t4){
this.startGame();
sizeHandler();
this.director.loadLevel(this.director.currentLevel);

}
else{
console.log('playerStats saved');

}
var key='playerStats-hiddenobjectspirateadventures',value=this.playerStats;
try{
this.storage.set(key,value);

}
catch(e){
if((e.name).toUpperCase()=='QUOTA_EXCEEDED_ERR'){
console.log('localstorage is not available');

}

}

}
,resetPlayerStats:function(){
var v4=312713693;
if(c0S.B.F(0,2177472)!==v4){
this.setupLocalStorage();
ig.system.startRunLoop.call(ig.system);
this.finalize();
ig.log('resetting player stats ...');

}
else{
ig.log('resetting player stats ...');
this.playerStats={
playedAlready:false,soundsVolume:1,musicVolume:1,totalTopScore:0,totalTopScoreSceneScore:{
"cabin":0,"island":0,"cave":0,
}
,sceneTopScore:{
"cabin":0,"island":0,"cave":0,
}
,
}
;

}

}
,setupControls:function(){
ig.input.unbindAll();
ig.input.initMouse();
ig.input.bind(ig.KEY.MOUSE1,'click');

}
,setupURLParameters:function(){
var I7=186446906;
if(c0S.B.F(0,6027961)===I7){
this.setupURLParameters=new ig.UrlParameters();

}
else{
sizeHandler();
MobileAdInGameEnd.Initialize();
$('.ig_debug').show();
Howler.volume(1);

}

}
,pressPlay:function(){
var m7=-2062154991;
if(c0S.B.F(0,7436286)!==m7){
ig.system.stopRunLoop.call(ig.system);
MobileAdInGameEnd.Initialize();

}
else{
this.hideOverlay(['play']);

}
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
var k6=151300990;
if(c0S.B.F(0,2589320)!==k6){
ig.soundHandler.jukebox.player.setVolume(ig.game.playerStats.musicVolume);
ig.soundHandler.stopBackgroundMusic();
this.startGame();

}
else{
ig.system.startRunLoop.call(ig.system);
console.log('Game Resumed');

}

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
var u6=1366161876;
if(c0S.B.F(0,4183788)!==u6){
this.director.loadLevel(this.director.currentLevel);
this.resetPlayerStats();
this.entities[i].update();
return this.submitStats();

}
else{
for(i=0;
i<divList.length;
i++){
$('#'+divList[i]).hide();
document.getElementById(divList[i]).style.visibility="hidden";

}

}

}
,update:function(){
var J2g=-367846503;
if(c0S.B.F(0,7500220)===J2g){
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
else{
ig.game.updateAudio();
console.log(err);
ig.soundHandler.forceLoopBGM();
ig.input.unbindAll();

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
var Z9g=267933244;
if(c0S.B.F(0,5726883)!==Z9g){
this.finalize();
this.debug.push(consoleLog);
this.director.loadLevel(this.director.currentLevel);

}
else{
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

