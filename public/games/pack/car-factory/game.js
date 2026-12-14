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
pause:"PAUSED",of:"of",car:"CAR",15:"15",score:"SCORE",resume:"RESUME",howToPlay:"HOW TO PLAY",week:"WEEKLY CHART",
restart:"RESTART",home:"HOME","tut1-1":"DRAG THE CORRECT CAR PART TOWARDS THE MISSING SLOT,","tut1-2":"THEN RELEASE, GO ON, DON'T BE AFRAID.","tut2-1":"YAY! THAT CAR IS READY FOR THE ROAD!","tut2-2":"ENJOY THE TRAINING AND BE A CAR EXPERT!","tut3-1":"HMM..THAT DOESN'T SEEM QUITE RIGHT..","tut3-2":"THAT'S OK~ LET'S GIVE IT ANOTHER TRY",play:"PLAY",moreGames:"MORE GAMES",Win:"You win!",Lose:"You lose!",Score:"Score",Time:"Time",weeklyScoreChart:"WEEKLY CHART",thisWeekScore:"WEEKLY SCORE",Mon:"Mon",
Tue:"Tue",Wed:"Wed",Thu:"Thu",Fri:"Fri",Sat:"Sat",Sun:"Sun"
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
function d(b,j,x){
if(x===c&&1===b.nodeType)if(x="data-"+j.replace(sc,"-$1").toLowerCase(),x=b.getAttribute(x),"string"==typeof x){
try{
x="true"===x?!0:"false"===x?!1:"null"===x?null:+x+""===x?+x:tc.test(x)?f.parseJSON(x):x
}catch(A){

}f.data(b,j,x)
}else x=c;
return x
}function e(b){
for(var j in b)if(!("data"===j&&f.isEmptyObject(b[j]))&&"toJSON"!==j)return!1;
return!0
}function g(){
return!1
}function m(){
return!0
}function t(b){
return!b||!b.parentNode||11===b.parentNode.nodeType
}function s(b,
j){
do b=b[j];
while(b&&1!==b.nodeType);
return b
}function v(b,j,c){
j=j||0;
if(f.isFunction(j))return f.grep(b,function(b,u){
return!!j.call(b,u,b)===c
});
if(j.nodeType)return f.grep(b,function(b){
return b===j===c
});
if("string"==typeof j){
var A=f.grep(b,function(b){
return 1===b.nodeType
});
if(uc.test(j))return f.filter(j,A,!c);
j=f.filter(j,A)
}return f.grep(b,function(b){
return 0<=f.inArray(b,j)===c
})
}function q(b){
var j=wb.split("|");
b=b.createDocumentFragment();
if(b.createElement)for(;
j.length;
)b.createElement(j.pop());

return b
}function B(b,j){
if(1===j.nodeType&&f.hasData(b)){
var c,A,d;
A=f._data(b);
var y=f._data(j,A),n=A.events;
if(n)for(c in delete y.handle,y.events={

},n){
A=0;
for(d=n[c].length;
A<d;
A++)f.event.add(j,c,n[c][A])
}y.data&&(y.data=f.extend({

},y.data))
}
}function l(b,j){
var c;
1===j.nodeType&&(j.clearAttributes&&j.clearAttributes(),j.mergeAttributes&&j.mergeAttributes(b),c=j.nodeName.toLowerCase(),"object"===c?(j.parentNode&&(j.outerHTML=b.outerHTML),f.support.html5Clone&&b.innerHTML&&!f.trim(j.innerHTML)&&
(j.innerHTML=b.innerHTML)):"input"===c&&xb.test(b.type)?(j.defaultChecked=j.checked=b.checked,j.value!==b.value&&(j.value=b.value)):"option"===c?j.selected=b.defaultSelected:"input"===c||"textarea"===c?j.defaultValue=b.defaultValue:"script"===c&&j.text!==b.text&&(j.text=b.text),j.removeAttribute(f.expando))
}function p(b){
return"undefined"!=typeof b.getElementsByTagName?b.getElementsByTagName("*"):"undefined"!=typeof b.querySelectorAll?b.querySelectorAll("*"):[]
}function r(b){
xb.test(b.type)&&(b.defaultChecked=
b.checked)
}function O(b,j){
if(j in b)return j;
for(var c=j.charAt(0).toUpperCase()+j.slice(1),f=j,d=yb.length;
d--;
)if(j=yb[d]+c,j in b)return j;
return f
}function L(b,j){
return b=j||b,"none"===f.css(b,"display")||!f.contains(b.ownerDocument,b)
}function K(b,j){
for(var c,A,d=[],y=0,n=b.length;
y<n;
y++)c=b[y],c.style&&(d[y]=f._data(c,"olddisplay"),j?(!d[y]&&"none"===c.style.display&&(c.style.display=""),""===c.style.display&&L(c)&&(d[y]=f._data(c,"olddisplay",I(c.nodeName)))):(A=Q(c,"display"),!d[y]&&"none"!==
A&&f._data(c,"olddisplay",A)));
for(y=0;
y<n;
y++)if(c=b[y],c.style&&(!j||"none"===c.style.display||""===c.style.display))c.style.display=j?d[y]||"":"none";
return b
}function D(b,j,c){
return(b=vc.exec(j))?Math.max(0,b[1]-(c||0))+(b[2]||"px"):j
}function Xa(b,j,c,A){
j=c===(A?"border":"content")?4:"width"===j?1:0;
for(var d=0;
4>j;
j+=2)"margin"===c&&(d+=f.css(b,c+ea[j],!0)),A?("content"===c&&(d-=parseFloat(Q(b,"padding"+ea[j]))||0),"margin"!==c&&(d-=parseFloat(Q(b,"border"+ea[j]+"Width"))||0)):(d+=parseFloat(Q(b,
"padding"+ea[j]))||0,"padding"!==c&&(d+=parseFloat(Q(b,"border"+ea[j]+"Width"))||0));
return d
}function J(b,j,c){
var A="width"===j?b.offsetWidth:b.offsetHeight,d=!0,y=f.support.boxSizing&&"border-box"===f.css(b,"boxSizing");
if(0>=A||null==A){
A=Q(b,j);
if(0>A||null==A)A=b.style[j];
if(ya.test(A))return A;
d=y&&(f.support.boxSizingReliable||A===b.style[j]);
A=parseFloat(A)||0
}return A+Xa(b,j,c||(y?"border":"content"),d)+"px"
}function I(b){
if(Ya[b])return Ya[b];
var j=f("<"+b+">").appendTo(C.body),c=j.css("display");

j.remove();
if("none"===c||""===c){
la=C.body.appendChild(la||f.extend(C.createElement("iframe"),{
frameBorder:0,width:0,height:0
}));
if(!ma||!la.createElement)ma=(la.contentWindow||la.contentDocument).document,ma.write("<!doctype html><html><body>"),ma.close();
j=ma.body.appendChild(ma.createElement(b));
c=Q(j,"display");
C.body.removeChild(la)
}return Ya[b]=c,c
}function P(b,j,c,A){
var d;
if(f.isArray(j))f.each(j,function(j,f){
c||wc.test(b)?A(b,f):P(b+"["+("object"==typeof f?j:"")+"]",f,c,A)
});
else if(!c&&
"object"===f.type(j))for(d in j)P(b+"["+d+"]",j[d],c,A);
else A(b,j)
}function za(b){
return function(j,c){
"string"!=typeof j&&(c=j,j="*");
var A,d,y=j.toLowerCase().split(fa),n=0,e=y.length;
if(f.isFunction(c))for(;
n<e;
n++)A=y[n],(d=/^\+/.test(A))&&(A=A.substr(1)||"*"),A=b[A]=b[A]||[],A[d?"unshift":"push"](c)
}
}function na(b,j,x,f,d,y){
d=d||j.dataTypes[0];
y=y||{

};
y[d]=!0;
var n;
d=b[d];
for(var e=0,l=d?d.length:0,g=b===Za;
e<l&&(g||!n);
e++)n=d[e](j,x,f),"string"==typeof n&&(!g||y[n]?n=c:(j.dataTypes.unshift(n),
n=na(b,j,x,f,n,y)));
return(g||!n)&&!y["*"]&&(n=na(b,j,x,f,"*",y)),n
}function sa(b,j){
var x,d,z=f.ajaxSettings.flatOptions||{

};
for(x in j)j[x]!==c&&((z[x]?b:d||(d={

}))[x]=j[x]);
d&&f.extend(!0,b,d)
}function zb(){
try{
return new b.XMLHttpRequest
}catch(u){

}
}function Ab(){
return setTimeout(function(){
Aa=c
},0),Aa=f.now()
}function Bb(b,j,c){
var d,z=0,y=Ba.length,n=f.Deferred().always(function(){
delete e.elem
}),e=function(){
for(var j=Aa||Ab(),j=Math.max(0,l.startTime+l.duration-j),c=1-(j/l.duration||0),x=
0,f=l.tweens.length;
x<f;
x++)l.tweens[x].run(c);
return n.notifyWith(b,[l,c,j]),1>c&&f?j:(n.resolveWith(b,[l]),!1)
},l=n.promise({
elem:b,props:f.extend({

},j),opts:f.extend(!0,{
specialEasing:{

}
},c),originalProperties:j,originalOptions:c,startTime:Aa||Ab(),duration:c.duration,tweens:[],createTween:function(j,c){
var x=f.Tween(b,l.opts,j,c,l.opts.specialEasing[j]||l.opts.easing);
return l.tweens.push(x),x
},stop:function(j){
for(var c=0,x=j?l.tweens.length:0;
c<x;
c++)l.tweens[c].run(1);
return j?n.resolveWith(b,
[l,j]):n.rejectWith(b,[l,j]),this
}
});
j=l.props;
c=l.opts.specialEasing;
var g,p,r,s;
for(d in j)if(g=f.camelCase(d),p=c[g],r=j[d],f.isArray(r)&&(p=r[1],r=j[d]=r[0]),d!==g&&(j[g]=r,delete j[d]),(s=f.cssHooks[g])&&"expand"in s)for(d in r=s.expand(r),delete j[g],r)d in j||(j[d]=r[d],c[d]=p);
else c[g]=p;
for(;
z<y;
z++)if(d=Ba[z].call(l,b,j,l.opts))return d;
var m=l;
f.each(j,function(b,u){
for(var j=(ta[b]||[]).concat(ta["*"]),c=0,x=j.length;
c<x&&!j[c].call(m,b,u);
c++);

});
return f.isFunction(l.opts.start)&&l.opts.start.call(b,
l),f.fx.timer(f.extend(e,{
anim:l,queue:l.opts.queue,elem:b
})),l.progress(l.opts.progress).done(l.opts.done,l.opts.complete).fail(l.opts.fail).always(l.opts.always)
}function S(b,j,c,f,d){
return new S.prototype.init(b,j,c,f,d)
}function Ca(b,j){
var c,f={
height:b
},d=0;
for(j=j?1:0;
4>d;
d+=2-j)c=ea[d],f["margin"+c]=f["padding"+c]=b;
return j&&(f.opacity=f.width=b),f
}function Cb(b){
return f.isWindow(b)?b:9===b.nodeType?b.defaultView||b.parentWindow:!1
}var Db,Da,C=b.document,yc=b.location,zc=b.navigator,Ac=
b.jQuery,Bc=b.$,Eb=Array.prototype.push,Z=Array.prototype.slice,Fb=Array.prototype.indexOf,Cc=Object.prototype.toString,$a=Object.prototype.hasOwnProperty,ab=String.prototype.trim,f=function(b,j){
return new f.fn.init(b,j,Db)
},Ea=/[\-+]?(?:\d*\.|)\d+(?:[eE][\-+]?\d+|)/.source,Dc=/\S/,fa=/\s+/,Ec=/^[\s\uFEFF\xA0]+|[\s\uFEFF\xA0]+$/g,Fc=/^(?:[^#<]*(<[\w\W]+>)[^>]*$|#([\w\-]*)$)/,Gb=/^<(\w+)\s*\/?>(?:<\/\1>|)$/,Gc=/^[\],:{

}\s]*$/,Hc=/(?:^|:|,)(?:\s*\[)+/g,Ic=/\\(?:["\\\/bfnrt]|u[\da-fA-F]{
4
})/g,Jc=/"[^"\\\r\n]*"|true|false|null|-?(?:\d\d*\.|)\d+(?:[eE][\-+]?\d+|)/g,
Kc=/^-ms-/,Lc=/-([\da-z])/gi,Mc=function(b,j){
return(j+"").toUpperCase()
},Fa=function(){
C.addEventListener?(C.removeEventListener("DOMContentLoaded",Fa,!1),f.ready()):"complete"===C.readyState&&(C.detachEvent("onreadystatechange",Fa),f.ready())
},Hb={

};
f.fn=f.prototype={
constructor:f,init:function(b,j,x){
var d,z;
if(!b)return this;
if(b.nodeType)return this.context=this[0]=b,this.length=1,this;
if("string"==typeof b){
"<"===b.charAt(0)&&">"===b.charAt(b.length-1)&&3<=b.length?d=[null,b,null]:d=Fc.exec(b);

if(d&&(d[1]||!j)){
if(d[1])return j=j instanceof f?j[0]:j,z=j&&j.nodeType?j.ownerDocument||j:C,b=f.parseHTML(d[1],z,!0),Gb.test(d[1])&&f.isPlainObject(j)&&this.attr.call(b,j,!0),f.merge(this,b);
if((j=C.getElementById(d[2]))&&j.parentNode){
if(j.id!==d[2])return x.find(b);
this.length=1;
this[0]=j
}return this.context=C,this.selector=b,this
}return!j||j.jquery?(j||x).find(b):this.constructor(j).find(b)
}return f.isFunction(b)?x.ready(b):(b.selector!==c&&(this.selector=b.selector,this.context=b.context),f.makeArray(b,
this))
},selector:"",jquery:"1.8.2",length:0,size:function(){
return this.length
},toArray:function(){
return Z.call(this)
},get:function(b){
return null==b?this.toArray():0>b?this[this.length+b]:this[b]
},pushStack:function(b,j,c){
b=f.merge(this.constructor(),b);
return b.prevObject=this,b.context=this.context,"find"===j?b.selector=this.selector+(this.selector?" ":"")+c:j&&(b.selector=this.selector+"."+j+"("+c+")"),b
},each:function(b,j){
return f.each(this,b,j)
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
return this.pushStack(Z.apply(this,arguments),"slice",Z.call(arguments).join(","))
},map:function(b){
return this.pushStack(f.map(this,function(j,c){
return b.call(j,c,j)
}))
},end:function(){
return this.prevObject||this.constructor(null)
},push:Eb,sort:[].sort,splice:[].splice
};
f.fn.init.prototype=f.fn;
f.extend=f.fn.extend=function(){
var b,j,
x,d,z,y,n=arguments[0]||{

},e=1,l=arguments.length,g=!1;
"boolean"==typeof n&&(g=n,n=arguments[1]||{

},e=2);
"object"!=typeof n&&!f.isFunction(n)&&(n={

});
for(l===e&&(n=this,--e);
e<l;
e++)if(null!=(b=arguments[e]))for(j in b)x=n[j],d=b[j],n!==d&&(g&&d&&(f.isPlainObject(d)||(z=f.isArray(d)))?(z?(z=!1,y=x&&f.isArray(x)?x:[]):y=x&&f.isPlainObject(x)?x:{

},n[j]=f.extend(g,y,d)):d!==c&&(n[j]=d));
return n
};
f.extend({
noConflict:function(u){
return b.$===f&&(b.$=Bc),u&&b.jQuery===f&&(b.jQuery=Ac),f
},isReady:!1,readyWait:1,
holdReady:function(b){
b?f.readyWait++:f.ready(!0)
},ready:function(b){
if(!(!0===b?--f.readyWait:f.isReady)){
if(!C.body)return setTimeout(f.ready,1);
f.isReady=!0;
!0!==b&&0<--f.readyWait||(Da.resolveWith(C,[f]),f.fn.trigger&&f(C).trigger("ready").off("ready"))
}
},isFunction:function(b){
return"function"===f.type(b)
},isArray:Array.isArray||function(b){
return"array"===f.type(b)
},isWindow:function(b){
return null!=b&&b==b.window
},isNumeric:function(b){
return!isNaN(parseFloat(b))&&isFinite(b)
},type:function(b){
return null==
b?String(b):Hb[Cc.call(b)]||"object"
},isPlainObject:function(b){
if(!b||"object"!==f.type(b)||b.nodeType||f.isWindow(b))return!1;
try{
if(b.constructor&&!$a.call(b,"constructor")&&!$a.call(b.constructor.prototype,"isPrototypeOf"))return!1
}catch(j){
return!1
}for(var x in b);
return x===c||$a.call(b,x)
},isEmptyObject:function(b){
for(var j in b)return!1;
return!0
},error:function(b){
throw Error(b);

},parseHTML:function(b,j,c){
var d;
return!b||"string"!=typeof b?null:("boolean"==typeof j&&(c=j,j=0),j=j||C,(d=
Gb.exec(b))?[j.createElement(d[1])]:(d=f.buildFragment([b],j,c?null:[]),f.merge([],(d.cacheable?f.clone(d.fragment):d.fragment).childNodes)))
},parseJSON:function(u){
if(!u||"string"!=typeof u)return null;
u=f.trim(u);
if(b.JSON&&b.JSON.parse)return b.JSON.parse(u);
if(Gc.test(u.replace(Ic,"@").replace(Jc,"]").replace(Hc,"")))return(new Function("return "+u))();
f.error("Invalid JSON: "+u)
},parseXML:function(u){
var j,x;
if(!u||"string"!=typeof u)return null;
try{
b.DOMParser?(x=new DOMParser,j=x.parseFromString(u,
"text/xml")):(j=new ActiveXObject("Microsoft.XMLDOM"),j.async="false",j.loadXML(u))
}catch(d){
j=c
}return(!j||!j.documentElement||j.getElementsByTagName("parsererror").length)&&f.error("Invalid XML: "+u),j
},noop:function(){

},globalEval:function(u){
u&&Dc.test(u)&&(b.execScript||function(u){
b.eval.call(b,u)
})(u)
},camelCase:function(b){
return b.replace(Kc,"ms-").replace(Lc,Mc)
},nodeName:function(b,j){
return b.nodeName&&b.nodeName.toLowerCase()===j.toLowerCase()
},each:function(b,j,x){
var d,z=0,y=b.length,
n=y===c||f.isFunction(b);
if(x)if(n)for(d in b){
if(!1===j.apply(b[d],x))break
}else for(;
z<y&&!1!==j.apply(b[z++],x);
);
else if(n)for(d in b){
if(!1===j.call(b[d],d,b[d]))break
}else for(;
z<y&&!1!==j.call(b[z],z,b[z++]);
);
return b
},trim:ab&&!ab.call("\ufeff\u00a0")?function(b){
return null==b?"":ab.call(b)
}:function(b){
return null==b?"":(b+"").replace(Ec,"")
},makeArray:function(b,j){
var c,d=j||[];
return null!=b&&(c=f.type(b),null==b.length||"string"===c||"function"===c||"regexp"===c||f.isWindow(b)?Eb.call(d,
b):f.merge(d,b)),d
},inArray:function(b,j,c){
var f;
if(j){
if(Fb)return Fb.call(j,b,c);
f=j.length;
for(c=c?0>c?Math.max(0,f+c):c:0;
c<f;
c++)if(c in j&&j[c]===b)return c
}return-1
},merge:function(b,j){
var x=j.length,f=b.length,d=0;
if("number"==typeof x)for(;
d<x;
d++)b[f++]=j[d];
else for(;
j[d]!==c;
)b[f++]=j[d++];
return b.length=f,b
},grep:function(b,j,c){
var f,d=[],y=0,n=b.length;
for(c=!!c;
y<n;
y++)f=!!j(b[y],y),c!==f&&d.push(b[y]);
return d
},map:function(b,j,x){
var d,z,y=[],n=0,e=b.length;
if(b instanceof f||
e!==c&&"number"==typeof e&&(0<e&&b[0]&&b[e-1]||0===e||f.isArray(b)))for(;
n<e;
n++)d=j(b[n],n,x),null!=d&&(y[y.length]=d);
else for(z in b)d=j(b[z],z,x),null!=d&&(y[y.length]=d);
return y.concat.apply([],y)
},guid:1,proxy:function(b,j){
var x,d,z;
return"string"==typeof j&&(x=b[j],j=b,b=x),f.isFunction(b)?(d=Z.call(arguments,2),z=function(){
return b.apply(j,d.concat(Z.call(arguments)))
},z.guid=b.guid=b.guid||f.guid++,z):c
},access:function(b,j,x,d,z,y,n){
var e,l=null==x,g=0,p=b.length;
if(x&&"object"==typeof x){
for(g in x)f.access(b,
j,g,x[g],1,y,d);
z=1
}else if(d!==c){
e=n===c&&f.isFunction(d);
l&&(e?(e=j,j=function(b,u,j){
return e.call(f(b),j)
}):(j.call(b,d),j=null));
if(j)for(;
g<p;
g++)j(b[g],x,e?d.call(b[g],g,j(b[g],x)):d,n);
z=1
}return z?b:l?j.call(b):p?j(b[0],x):y
},now:function(){
return(new Date).getTime()
}
});
f.ready.promise=function(u){
if(!Da)if(Da=f.Deferred(),"complete"===C.readyState)setTimeout(f.ready,1);
else if(C.addEventListener)C.addEventListener("DOMContentLoaded",Fa,!1),b.addEventListener("load",f.ready,!1);
else{
C.attachEvent("onreadystatechange",
Fa);
b.attachEvent("onload",f.ready);
var j=!1;
try{
j=null==b.frameElement&&C.documentElement
}catch(c){

}j&&j.doScroll&&function z(){
if(!f.isReady){
try{
j.doScroll("left")
}catch(b){
return setTimeout(z,50)
}f.ready()
}
}()
}return Da.promise(u)
};
f.each("Boolean Number String Function Array Date RegExp Object".split(" "),function(b,j){
Hb["[object "+j+"]"]=j.toLowerCase()
});
Db=f(C);
var Ib={

};
f.Callbacks=function(b){
var j;
if("string"==typeof b){
if(!(j=Ib[b])){
j=b;
var x=Ib[j]={

};
j=(f.each(j.split(fa),function(b,
u){
x[u]=!0
}),x)
}
}else j=f.extend({

},b);
b=j;
var d,z,y,n,e,l,g=[],p=!b.once&&[],r=function(j){
d=b.memory&&j;
z=!0;
l=n||0;
n=0;
e=g.length;
for(y=!0;
g&&l<e;
l++)if(!1===g[l].apply(j[0],j[1])&&b.stopOnFalse){
d=!1;
break
}y=!1;
g&&(p?p.length&&r(p.shift()):d?g=[]:s.disable())
},s={
add:function(){
if(g){
var j=g.length;
(function xc(j){
f.each(j,function(j,c){
var x=f.type(c);
"function"===x&&(!b.unique||!s.has(c))?g.push(c):c&&c.length&&"string"!==x&&xc(c)
})
})(arguments);
y?e=g.length:d&&(n=j,r(d))
}return this
},remove:function(){
return g&&
f.each(arguments,function(b,u){
for(var j;
-1<(j=f.inArray(u,g,j));
)g.splice(j,1),y&&(j<=e&&e--,j<=l&&l--)
}),this
},has:function(b){
return-1<f.inArray(b,g)
},empty:function(){
return g=[],this
},disable:function(){
return g=p=d=c,this
},disabled:function(){
return!g
},lock:function(){
return p=c,d||s.disable(),this
},locked:function(){
return!p
},fireWith:function(b,u){
return u=u||[],u=[b,u.slice?u.slice():u],g&&(!z||p)&&(y?p.push(u):r(u)),this
},fire:function(){
return s.fireWith(this,arguments),this
},fired:function(){
return!!z
}
};

return s
};
f.extend({
Deferred:function(b){
var j=[["resolve","done",f.Callbacks("once memory"),"resolved"],["reject","fail",f.Callbacks("once memory"),"rejected"],["notify","progress",f.Callbacks("memory")]],c="pending",d={
state:function(){
return c
},always:function(){
return z.done(arguments).fail(arguments),this
},then:function(){
var b=arguments;
return f.Deferred(function(u){
f.each(j,function(j,c){
var x=c[0],d=b[j];
z[c[1]](f.isFunction(d)?function(){
var b=d.apply(this,arguments);
b&&f.isFunction(b.promise)?
b.promise().done(u.resolve).fail(u.reject).progress(u.notify):u[x+"With"](this===z?u:this,[b])
}:u[x])
});
b=null
}).promise()
},promise:function(b){
return null!=b?f.extend(b,d):d
}
},z={

};
return d.pipe=d.then,f.each(j,function(b,u){
var f=u[2],e=u[3];
d[u[1]]=f.add;
e&&f.add(function(){
c=e
},j[b^1][2].disable,j[2][2].lock);
z[u[0]]=f.fire;
z[u[0]+"With"]=f.fireWith
}),d.promise(z),b&&b.call(z,z),z
},when:function(b){
var j=0,c=Z.call(arguments),d=c.length,z=1!==d||b&&f.isFunction(b.promise)?d:0,y=1===z?b:f.Deferred(),
n=function(b,u,j){
return function(c){
u[b]=this;
j[b]=1<arguments.length?Z.call(arguments):c;
j===e?y.notifyWith(u,j):--z||y.resolveWith(u,j)
}
},e,l,g;
if(1<d){
e=Array(d);
l=Array(d);
for(g=Array(d);
j<d;
j++)c[j]&&f.isFunction(c[j].promise)?c[j].promise().done(n(j,g,c)).fail(y.reject).progress(n(j,l,e)):--z
}return z||y.resolveWith(g,c),y.promise()
}
});
var Nc=f,bb,N,Ga,ga,Ha,Ia,T,ha,Ja,cb,ua,Jb,H=C.createElement("div");
H.setAttribute("className","t");
H.innerHTML="  <link/><table></table><a href='/a'>a</a><input type='checkbox'/>";

Ga=H.getElementsByTagName("*");
ga=H.getElementsByTagName("a")[0];
ga.style.cssText="top:1px;
float:left;
opacity:.5";
if(!Ga||!Ga.length)bb={

};
else{
Ha=C.createElement("select");
Ia=Ha.appendChild(C.createElement("option"));
T=H.getElementsByTagName("input")[0];
N={
leadingWhitespace:3===H.firstChild.nodeType,tbody:!H.getElementsByTagName("tbody").length,htmlSerialize:!!H.getElementsByTagName("link").length,style:/top/.test(ga.getAttribute("style")),hrefNormalized:"/a"===ga.getAttribute("href"),opacity:/^0.5/.test(ga.style.opacity),
cssFloat:!!ga.style.cssFloat,checkOn:"on"===T.value,optSelected:Ia.selected,getSetAttribute:"t"!==H.className,enctype:!!C.createElement("form").enctype,html5Clone:"<:nav></:nav>"!==C.createElement("nav").cloneNode(!0).outerHTML,boxModel:"CSS1Compat"===C.compatMode,submitBubbles:!0,changeBubbles:!0,focusinBubbles:!1,deleteExpando:!0,noCloneEvent:!0,inlineBlockNeedsLayout:!1,shrinkWrapBlocks:!1,reliableMarginRight:!0,boxSizingReliable:!0,pixelPosition:!1
};
T.checked=!0;
N.noCloneChecked=T.cloneNode(!0).checked;

Ha.disabled=!0;
N.optDisabled=!Ia.disabled;
try{
delete H.test
}catch(Pd){
N.deleteExpando=!1
}!H.addEventListener&&H.attachEvent&&H.fireEvent&&(H.attachEvent("onclick",Jb=function(){
N.noCloneEvent=!1
}),H.cloneNode(!0).fireEvent("onclick"),H.detachEvent("onclick",Jb));
T=C.createElement("input");
T.value="t";
T.setAttribute("type","radio");
N.radioValue="t"===T.value;
T.setAttribute("checked","checked");
T.setAttribute("name","t");
H.appendChild(T);
ha=C.createDocumentFragment();
ha.appendChild(H.lastChild);
N.checkClone=
ha.cloneNode(!0).cloneNode(!0).lastChild.checked;
N.appendChecked=T.checked;
ha.removeChild(T);
ha.appendChild(H);
if(H.attachEvent)for(cb in{
submit:!0,change:!0,focusin:!0
})Ja="on"+cb,(ua=Ja in H)||(H.setAttribute(Ja,"return;
"),ua="function"==typeof H[Ja]),N[cb+"Bubbles"]=ua;
bb=(f(function(){
var u,j,c,f,d=C.getElementsByTagName("body")[0];
d&&(u=C.createElement("div"),u.style.cssText="visibility:hidden;
border:0;
width:0;
height:0;
position:static;
top:0;
margin-top:1px",d.insertBefore(u,d.firstChild),j=C.createElement("div"),
u.appendChild(j),j.innerHTML="<table><tr><td></td><td>t</td></tr></table>",c=j.getElementsByTagName("td"),c[0].style.cssText="padding:0;
margin:0;
border:0;
display:none",ua=0===c[0].offsetHeight,c[0].style.display="",c[1].style.display="none",N.reliableHiddenOffsets=ua&&0===c[0].offsetHeight,j.innerHTML="",j.style.cssText="box-sizing:border-box;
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
4===j.offsetWidth,N.doesNotIncludeMarginInBodyOffset=1!==d.offsetTop,b.getComputedStyle&&(N.pixelPosition="1%"!==(b.getComputedStyle(j,null)||{

}).top,N.boxSizingReliable="4px"===(b.getComputedStyle(j,null)||{
width:"4px"
}).width,f=C.createElement("div"),f.style.cssText=j.style.cssText="padding:0;
margin:0;
border:0;
display:block;
overflow:hidden;
",f.style.marginRight=f.style.width="0",j.style.width="1px",j.appendChild(f),N.reliableMarginRight=!parseFloat((b.getComputedStyle(f,null)||{

}).marginRight)),
"undefined"!=typeof j.style.zoom&&(j.innerHTML="",j.style.cssText="padding:0;
margin:0;
border:0;
display:block;
overflow:hidden;
width:1px;
padding:1px;
display:inline;
zoom:1",N.inlineBlockNeedsLayout=3===j.offsetWidth,j.style.display="block",j.style.overflow="visible",j.innerHTML="<div></div>",j.firstChild.style.width="5px",N.shrinkWrapBlocks=3!==j.offsetWidth,u.style.zoom=1),d.removeChild(u))
}),ha.removeChild(H),Ga=ga=Ha=Ia=T=ha=H=null,N)
}Nc.support=bb;
var tc=/(?:\{
[\s\S]*\
}|\[[\s\S]*\])$/,sc=/([A-Z])/g;

f.extend({
cache:{

},deletedIds:[],uuid:0,expando:"jQuery"+(f.fn.jquery+Math.random()).replace(/\D/g,""),noData:{
embed:!0,object:"clsid:D27CDB6E-AE6D-11cf-96B8-444553540000",applet:!0
},hasData:function(b){
return b=b.nodeType?f.cache[b[f.expando]]:b[f.expando],!!b&&!e(b)
},data:function(b,j,d,A){
if(f.acceptData(b)){
var z,y,n=f.expando,e="string"==typeof j,l=b.nodeType,g=l?f.cache:b,p=l?b[n]:b[n]&&n;
if(p&&g[p]&&(A||g[p].data)||!(e&&d===c)){
p||(l?b[n]=p=f.deletedIds.pop()||f.guid++:p=n);
g[p]||(g[p]={

},
l||(g[p].toJSON=f.noop));
if("object"==typeof j||"function"==typeof j)A?g[p]=f.extend(g[p],j):g[p].data=f.extend(g[p].data,j);
return z=g[p],A||(z.data||(z.data={

}),z=z.data),d!==c&&(z[f.camelCase(j)]=d),e?(y=z[j],null==y&&(y=z[f.camelCase(j)])):y=z,y
}
}
},removeData:function(b,j,c){
if(f.acceptData(b)){
var d,z,y,n=b.nodeType,l=n?f.cache:b,g=n?b[f.expando]:f.expando;
if(l[g]){
if(j&&(d=c?l[g]:l[g].data)){
f.isArray(j)||(j in d?j=[j]:(j=f.camelCase(j),j in d?j=[j]:j=j.split(" ")));
z=0;
for(y=j.length;
z<y;
z++)delete d[j[z]];

if(!(c?e:f.isEmptyObject)(d))return
}if(c||!(delete l[g].data,!e(l[g])))n?f.cleanData([b],!0):f.support.deleteExpando||l!=l.window?delete l[g]:l[g]=null
}
}
},_data:function(b,j,c){
return f.data(b,j,c,!0)
},acceptData:function(b){
var j=b.nodeName&&f.noData[b.nodeName.toLowerCase()];
return!j||!0!==j&&b.getAttribute("classid")===j
}
});
f.fn.extend({
data:function(b,j){
var x,A,z,y,n,e=this[0],l=0,g=null;
if(b===c){
if(this.length&&(g=f.data(e),1===e.nodeType&&!f._data(e,"parsedAttrs"))){
z=e.attributes;
for(n=z.length;
l<
n;
l++)y=z[l].name,y.indexOf("data-")||(y=f.camelCase(y.substring(5)),d(e,y,g[y]));
f._data(e,"parsedAttrs",!0)
}return g
}return"object"==typeof b?this.each(function(){
f.data(this,b)
}):(x=b.split(".",2),x[1]=x[1]?"."+x[1]:"",A=x[1]+"!",f.access(this,function(j){
if(j===c)return g=this.triggerHandler("getData"+A,[x[0]]),g===c&&e&&(g=f.data(e,b),g=d(e,b,g)),g===c&&x[1]?this.data(x[0]):g;
x[1]=j;
this.each(function(){
var c=f(this);
c.triggerHandler("setData"+A,x);
f.data(this,b,j);
c.triggerHandler("changeData"+
A,x)
})
},null,j,1<arguments.length,null,!1))
},removeData:function(b){
return this.each(function(){
f.removeData(this,b)
})
}
});
f.extend({
queue:function(b,j,c){
var d;
if(b)return j=(j||"fx")+"queue",d=f._data(b,j),c&&(!d||f.isArray(c)?d=f._data(b,j,f.makeArray(c)):d.push(c)),d||[]
},dequeue:function(b,j){
j=j||"fx";
var c=f.queue(b,j),d=c.length,z=c.shift(),e=f._queueHooks(b,j),n=function(){
f.dequeue(b,j)
};
"inprogress"===z&&(z=c.shift(),d--);
z&&("fx"===j&&c.unshift("inprogress"),delete e.stop,z.call(b,n,e));

!d&&e&&e.empty.fire()
},_queueHooks:function(b,j){
var c=j+"queueHooks";
return f._data(b,c)||f._data(b,c,{
empty:f.Callbacks("once memory").add(function(){
f.removeData(b,j+"queue",!0);
f.removeData(b,c,!0)
})
})
}
});
f.fn.extend({
queue:function(b,j){
var d=2;
return"string"!=typeof b&&(j=b,b="fx",d--),arguments.length<d?f.queue(this[0],b):j===c?this:this.each(function(){
var c=f.queue(this,b,j);
f._queueHooks(this,b);
"fx"===b&&"inprogress"!==c[0]&&f.dequeue(this,b)
})
},dequeue:function(b){
return this.each(function(){
f.dequeue(this,
b)
})
},delay:function(b,j){
return b=f.fx?f.fx.speeds[b]||b:b,j=j||"fx",this.queue(j,function(j,c){
var d=setTimeout(j,b);
c.stop=function(){
clearTimeout(d)
}
})
},clearQueue:function(b){
return this.queue(b||"fx",[])
},promise:function(b,j){
var d,A=1,z=f.Deferred(),e=this,n=this.length,l=function(){
--A||z.resolveWith(e,[e])
};
"string"!=typeof b&&(j=b,b=c);
for(b=b||"fx";
n--;
)(d=f._data(e[n],b+"queueHooks"))&&d.empty&&(A++,d.empty.add(l));
return l(),z.promise(j)
}
});
var ba,Kb,Lb,Mb=/[\t\r\n]/g,Oc=/\r/g,Pc=/^(?:button|input)$/i,
Qc=/^(?:button|input|object|select|textarea)$/i,Rc=/^a(?:rea|)$/i,Nb=/^(?:autofocus|autoplay|async|checked|controls|defer|disabled|hidden|loop|multiple|open|readonly|required|scoped|selected)$/i,Ob=f.support.getSetAttribute;
f.fn.extend({
attr:function(b,j){
return f.access(this,f.attr,b,j,1<arguments.length)
},removeAttr:function(b){
return this.each(function(){
f.removeAttr(this,b)
})
},prop:function(b,j){
return f.access(this,f.prop,b,j,1<arguments.length)
},removeProp:function(b){
return b=f.propFix[b]||
b,this.each(function(){
try{
this[b]=c,delete this[b]
}catch(j){

}
})
},addClass:function(b){
var j,c,d,z,e,n,l;
if(f.isFunction(b))return this.each(function(j){
f(this).addClass(b.call(this,j,this.className))
});
if(b&&"string"==typeof b){
j=b.split(fa);
c=0;
for(d=this.length;
c<d;
c++)if(z=this[c],1===z.nodeType)if(!z.className&&1===j.length)z.className=b;
else{
e=" "+z.className+" ";
n=0;
for(l=j.length;
n<l;
n++)0>e.indexOf(" "+j[n]+" ")&&(e+=j[n]+" ");
z.className=f.trim(e)
}
}return this
},removeClass:function(b){
var j,
d,A,z,e,n,l;
if(f.isFunction(b))return this.each(function(j){
f(this).removeClass(b.call(this,j,this.className))
});
if(b&&"string"==typeof b||b===c){
j=(b||"").split(fa);
n=0;
for(l=this.length;
n<l;
n++)if(A=this[n],1===A.nodeType&&A.className){
d=(" "+A.className+" ").replace(Mb," ");
z=0;
for(e=j.length;
z<e;
z++)for(;
0<=d.indexOf(" "+j[z]+" ");
)d=d.replace(" "+j[z]+" "," ");
A.className=b?f.trim(d):""
}
}return this
},toggleClass:function(b,j){
var c=typeof b,d="boolean"==typeof j;
return f.isFunction(b)?this.each(function(c){
f(this).toggleClass(b.call(this,
c,this.className,j),j)
}):this.each(function(){
if("string"===c)for(var z,e=0,n=f(this),l=j,g=b.split(fa);
z=g[e++];
)l=d?l:!n.hasClass(z),n[l?"addClass":"removeClass"](z);
else if("undefined"===c||"boolean"===c)this.className&&f._data(this,"__className__",this.className),this.className=this.className||!1===b?"":f._data(this,"__className__")||""
})
},hasClass:function(b){
b=" "+b+" ";
for(var j=0,c=this.length;
j<c;
j++)if(1===this[j].nodeType&&0<=(" "+this[j].className+" ").replace(Mb," ").indexOf(b))return!0;

return!1
},val:function(b){
var j,d,A,z=this[0];
if(arguments.length)return A=f.isFunction(b),this.each(function(d){
var x,z=f(this);
if(1===this.nodeType&&(A?x=b.call(this,d,z.val()):x=b,null==x?x="":"number"==typeof x?x+="":f.isArray(x)&&(x=f.map(x,function(b){
return null==b?"":b+""
})),j=f.valHooks[this.type]||f.valHooks[this.nodeName.toLowerCase()],!j||!("set"in j)||j.set(this,x,"value")===c))this.value=x
});
if(z)return j=f.valHooks[z.type]||f.valHooks[z.nodeName.toLowerCase()],j&&"get"in j&&(d=j.get(z,
"value"))!==c?d:(d=z.value,"string"==typeof d?d.replace(Oc,""):null==d?"":d)
}
});
f.extend({
valHooks:{
option:{
get:function(b){
var j=b.attributes.value;
return!j||j.specified?b.value:b.text
}
},select:{
get:function(b){
var j,c,d=b.selectedIndex,z=[],e=b.options,n="select-one"===b.type;
if(0>d)return null;
b=n?d:0;
for(c=n?d+1:e.length;
b<c;
b++)if(j=e[b],j.selected&&(f.support.optDisabled?!j.disabled:null===j.getAttribute("disabled"))&&(!j.parentNode.disabled||!f.nodeName(j.parentNode,"optgroup"))){
j=f(j).val();

if(n)return j;
z.push(j)
}return n&&!z.length&&e.length?f(e[d]).val():z
},set:function(b,j){
var c=f.makeArray(j);
return f(b).find("option").each(function(){
this.selected=0<=f.inArray(f(this).val(),c)
}),c.length||(b.selectedIndex=-1),c
}
}
},attrFn:{

},attr:function(b,j,d,A){
var z,e,n=b.nodeType;
if(b&&!(3===n||8===n||2===n)){
if(A&&f.isFunction(f.fn[j]))return f(b)[j](d);
if("undefined"==typeof b.getAttribute)return f.prop(b,j,d);
(A=1!==n||!f.isXMLDoc(b))&&(j=j.toLowerCase(),e=f.attrHooks[j]||(Nb.test(j)?Kb:
ba));
if(d!==c){
if(null===d){
f.removeAttr(b,j);
return
}return e&&"set"in e&&A&&(z=e.set(b,d,j))!==c?z:(b.setAttribute(j,d+""),d)
}return e&&"get"in e&&A&&null!==(z=e.get(b,j))?z:(z=b.getAttribute(j),null===z?c:z)
}
},removeAttr:function(b,j){
var c,d,e,l,n=0;
if(j&&1===b.nodeType)for(d=j.split(fa);
n<d.length;
n++)(e=d[n])&&(c=f.propFix[e]||e,l=Nb.test(e),l||f.attr(b,e,""),b.removeAttribute(Ob?e:c),l&&c in b&&(b[c]=!1))
},attrHooks:{
type:{
set:function(b,j){
if(Pc.test(b.nodeName)&&b.parentNode)f.error("type property can't be changed");

else if(!f.support.radioValue&&"radio"===j&&f.nodeName(b,"input")){
var c=b.value;
return b.setAttribute("type",j),c&&(b.value=c),j
}
}
},value:{
get:function(b,j){
return ba&&f.nodeName(b,"button")?ba.get(b,j):j in b?b.value:null
},set:function(b,j,c){
if(ba&&f.nodeName(b,"button"))return ba.set(b,j,c);
b.value=j
}
}
},propFix:{
tabindex:"tabIndex",readonly:"readOnly","for":"htmlFor","class":"className",maxlength:"maxLength",cellspacing:"cellSpacing",cellpadding:"cellPadding",rowspan:"rowSpan",colspan:"colSpan",
usemap:"useMap",frameborder:"frameBorder",contenteditable:"contentEditable"
},prop:function(b,j,d){
var A,e,l,n=b.nodeType;
if(b&&!(3===n||8===n||2===n))return l=1!==n||!f.isXMLDoc(b),l&&(j=f.propFix[j]||j,e=f.propHooks[j]),d!==c?e&&"set"in e&&(A=e.set(b,d,j))!==c?A:b[j]=d:e&&"get"in e&&null!==(A=e.get(b,j))?A:b[j]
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
var d,A=f.prop(b,j);
return!0===A||"boolean"!=typeof A&&(d=b.getAttributeNode(j))&&!1!==d.nodeValue?j.toLowerCase():c
},set:function(b,c,d){
var A;
return!1===c?f.removeAttr(b,d):(A=f.propFix[d]||d,A in b&&(b[A]=!0),b.setAttribute(d,d.toLowerCase())),d
}
};
Ob||(Lb={
name:!0,id:!0,coords:!0
},ba=f.valHooks.button={
get:function(b,j){
var d;
return d=b.getAttributeNode(j),d&&(Lb[j]?""!==d.value:d.specified)?d.value:c
},set:function(b,c,d){
var f=b.getAttributeNode(d);
return f||(f=C.createAttribute(d),b.setAttributeNode(f)),
f.value=c+""
}
},f.each(["width","height"],function(b,c){
f.attrHooks[c]=f.extend(f.attrHooks[c],{
set:function(b,u){
if(""===u)return b.setAttribute(c,"auto"),u
}
})
}),f.attrHooks.contenteditable={
get:ba.get,set:function(b,c,d){
""===c&&(c="false");
ba.set(b,c,d)
}
});
f.support.hrefNormalized||f.each(["href","src","width","height"],function(b,j){
f.attrHooks[j]=f.extend(f.attrHooks[j],{
get:function(b){
b=b.getAttribute(j,2);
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
var db=/^(?:textarea|input|select)$/i,Pb=/^([^\.]*|)(?:\.(.+)|)$/,Sc=/(?:^|\s)hover(\.\S+|)\b/,Tc=/^key/,Uc=/^(?:mouse|contextmenu)|click/,Qb=/^(?:focusinfocus|focusoutblur)$/,Rb=function(b){
return f.event.special.hover?b:b.replace(Sc,"mouseenter$1 mouseleave$1")
};
f.event={
add:function(b,j,d,A,e){
var l,n,g,p,r,s,m,v,q;
if(!(3===b.nodeType||8===b.nodeType||!j||!d||!(l=f._data(b)))){
d.handler&&(m=d,d=m.handler,e=m.selector);

d.guid||(d.guid=f.guid++);
(g=l.events)||(l.events=g={

});
(n=l.handle)||(l.handle=n=function(b){
return"undefined"!=typeof f&&(!b||f.event.triggered!==b.type)?f.event.dispatch.apply(n.elem,arguments):c
},n.elem=b);
j=f.trim(Rb(j)).split(" ");
for(l=0;
l<j.length;
l++){
p=Pb.exec(j[l])||[];
r=p[1];
s=(p[2]||"").split(".").sort();
q=f.event.special[r]||{

};
r=(e?q.delegateType:q.bindType)||r;
q=f.event.special[r]||{

};
p=f.extend({
type:r,origType:p[1],data:A,handler:d,guid:d.guid,selector:e,needsContext:e&&f.expr.match.needsContext.test(e),
namespace:s.join(".")
},m);
v=g[r];
if(!v&&(v=g[r]=[],v.delegateCount=0,!q.setup||!1===q.setup.call(b,A,s,n)))b.addEventListener?b.addEventListener(r,n,!1):b.attachEvent&&b.attachEvent("on"+r,n);
q.add&&(q.add.call(b,p),p.handler.guid||(p.handler.guid=d.guid));
e?v.splice(v.delegateCount++,0,p):v.push(p);
f.event.global[r]=!0
}b=null
}
},global:{

},remove:function(b,c,d,A,e){
var l,n,g,p,r,s,m,v,q,B,t=f.hasData(b)&&f._data(b);
if(t&&(m=t.events)){
c=f.trim(Rb(c||"")).split(" ");
for(l=0;
l<c.length;
l++)if(n=Pb.exec(c[l])||
[],g=p=n[1],n=n[2],g){
v=f.event.special[g]||{

};
g=(A?v.delegateType:v.bindType)||g;
q=m[g]||[];
r=q.length;
n=n?RegExp("(^|\\.)"+n.split(".").sort().join("\\.(?:.*\\.|)")+"(\\.|$)"):null;
for(s=0;
s<q.length;
s++)B=q[s],(e||p===B.origType)&&(!d||d.guid===B.guid)&&(!n||n.test(B.namespace))&&(!A||A===B.selector||"**"===A&&B.selector)&&(q.splice(s--,1),B.selector&&q.delegateCount--,v.remove&&v.remove.call(b,B));
0===q.length&&r!==q.length&&((!v.teardown||!1===v.teardown.call(b,n,t.handle))&&f.removeEvent(b,
g,t.handle),delete m[g])
}else for(g in m)f.event.remove(b,g+c[l],d,A,!0);
f.isEmptyObject(m)&&(delete t.handle,f.removeData(b,"events",!0))
}
},customEvent:{
getData:!0,setData:!0,changeData:!0
},trigger:function(u,j,d,A){
if(!d||3!==d.nodeType&&8!==d.nodeType){
var e,l,n,g,p,r,s,m=u.type||u;
g=[];
if(!Qb.test(m+f.event.triggered)&&(0<=m.indexOf("!")&&(m=m.slice(0,-1),e=!0),0<=m.indexOf(".")&&(g=m.split("."),m=g.shift(),g.sort()),d&&!f.event.customEvent[m]||f.event.global[m]))if(u="object"==typeof u?u[f.expando]?
u:new f.Event(m,u):new f.Event(m),u.type=m,u.isTrigger=!0,u.exclusive=e,u.namespace=g.join("."),u.namespace_re=u.namespace?RegExp("(^|\\.)"+g.join("\\.(?:.*\\.|)")+"(\\.|$)"):null,g=0>m.indexOf(":")?"on"+m:"",d){
if(u.result=c,u.target||(u.target=d),j=null!=j?f.makeArray(j):[],j.unshift(u),p=f.event.special[m]||{

},!(p.trigger&&!1===p.trigger.apply(d,j))){
s=[[d,p.bindType||m]];
if(!A&&!p.noBubble&&!f.isWindow(d)){
l=p.delegateType||m;
e=Qb.test(l+m)?d:d.parentNode;
for(n=d;
e;
e=e.parentNode)s.push([e,l]),
n=e;
n===(d.ownerDocument||C)&&s.push([n.defaultView||n.parentWindow||b,l])
}for(l=0;
l<s.length&&!u.isPropagationStopped();
l++)e=s[l][0],u.type=s[l][1],(r=(f._data(e,"events")||{

})[u.type]&&f._data(e,"handle"))&&r.apply(e,j),(r=g&&e[g])&&f.acceptData(e)&&r.apply&&!1===r.apply(e,j)&&u.preventDefault();
return u.type=m,!A&&!u.isDefaultPrevented()&&(!p._default||!1===p._default.apply(d.ownerDocument,j))&&("click"!==m||!f.nodeName(d,"a"))&&f.acceptData(d)&&g&&d[m]&&("focus"!==m&&"blur"!==m||0!==u.target.offsetWidth)&&
!f.isWindow(d)&&(n=d[g],n&&(d[g]=null),f.event.triggered=m,d[m](),f.event.triggered=c,n&&(d[g]=n)),u.result
}
}else for(l in d=f.cache,d)d[l].events&&d[l].events[m]&&f.event.trigger(u,j,d[l].handle.elem,!0)
}
},dispatch:function(u){
u=f.event.fix(u||b.event);
var j,d,A,e,l,n,g=(f._data(this,"events")||{

})[u.type]||[],p=g.delegateCount,r=Z.call(arguments),s=!u.exclusive&&!u.namespace,m=f.event.special[u.type]||{

},v=[];
r[0]=u;
u.delegateTarget=this;
if(!(m.preDispatch&&!1===m.preDispatch.call(this,u))){
if(p&&
(!u.button||"click"!==u.type))for(d=u.target;
d!=this;
d=d.parentNode||this)if(!0!==d.disabled||"click"!==u.type){
e={

};
l=[];
for(j=0;
j<p;
j++)A=g[j],n=A.selector,e[n]===c&&(e[n]=A.needsContext?0<=f(n,this).index(d):f.find(n,this,null,[d]).length),e[n]&&l.push(A);
l.length&&v.push({
elem:d,matches:l
})
}g.length>p&&v.push({
elem:this,matches:g.slice(p)
});
for(j=0;
j<v.length&&!u.isPropagationStopped();
j++){
e=v[j];
u.currentTarget=e.elem;
for(d=0;
d<e.matches.length&&!u.isImmediatePropagationStopped();
d++)if(A=e.matches[d],
s||!u.namespace&&!A.namespace||u.namespace_re&&u.namespace_re.test(A.namespace))u.data=A.data,u.handleObj=A,A=((f.event.special[A.origType]||{

}).handle||A.handler).apply(e.elem,r),A!==c&&(u.result=A,!1===A&&(u.preventDefault(),u.stopPropagation()))
}return m.postDispatch&&m.postDispatch.call(this,u),u.result
}
},props:"attrChange attrName relatedNode srcElement altKey bubbles cancelable ctrlKey currentTarget eventPhase metaKey relatedTarget shiftKey target timeStamp view which".split(" "),fixHooks:{

},
keyHooks:{
props:["char","charCode","key","keyCode"],filter:function(b,c){
return null==b.which&&(b.which=null!=c.charCode?c.charCode:c.keyCode),b
}
},mouseHooks:{
props:"button buttons clientX clientY fromElement offsetX offsetY pageX pageY screenX screenY toElement".split(" "),filter:function(b,j){
var d,f,e,l=j.button,n=j.fromElement;
return null==b.pageX&&null!=j.clientX&&(d=b.target.ownerDocument||C,f=d.documentElement,e=d.body,b.pageX=j.clientX+(f&&f.scrollLeft||e&&e.scrollLeft||0)-(f&&f.clientLeft||
e&&e.clientLeft||0),b.pageY=j.clientY+(f&&f.scrollTop||e&&e.scrollTop||0)-(f&&f.clientTop||e&&e.clientTop||0)),!b.relatedTarget&&n&&(b.relatedTarget=n===b.target?j.toElement:n),!b.which&&l!==c&&(b.which=l&1?1:l&2?3:l&4?2:0),b
}
},fix:function(b){
if(b[f.expando])return b;
var c,d,e=b,l=f.event.fixHooks[b.type]||{

},g=l.props?this.props.concat(l.props):this.props;
b=f.Event(e);
for(c=g.length;
c;
)d=g[--c],b[d]=e[d];
return b.target||(b.target=e.srcElement||C),3===b.target.nodeType&&(b.target=b.target.parentNode),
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
f.removeEvent=C.removeEventListener?function(b,c,d){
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
var u,d=b.relatedTarget,e=b.handleObj;
if(!d||d!==this&&!f.contains(this,d))b.type=e.origType,u=e.handler.apply(this,arguments),b.type=c;
return u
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
if(db.test(this.nodeName)){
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
db.test(b.nodeName)&&!f._data(b,"_change_attached")&&(f.event.add(b,"change._change",function(b){
this.parentNode&&!b.isSimulated&&!b.isTrigger&&
f.event.simulate("change",this.parentNode,b,!0)
}),f._data(b,"_change_attached",!0))
})
},handle:function(b){
var c=b.target;
if(this!==c||b.isSimulated||b.isTrigger||"radio"!==c.type&&"checkbox"!==c.type)return b.handleObj.handler.apply(this,arguments)
},teardown:function(){
return f.event.remove(this,"._change"),!db.test(this.nodeName)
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
0===d++&&C.addEventListener(b,e,!0)
},teardown:function(){
0===--d&&C.removeEventListener(b,e,!0)
}
}
});
f.fn.extend({
on:function(b,j,d,e,l){
var y,n;
if("object"==typeof b){
"string"!=typeof j&&(d=d||j,j=c);
for(n in b)this.on(n,j,d,b[n],l);
return this
}null==d&&null==e?(e=j,d=j=c):null==e&&("string"==typeof j?(e=d,d=c):(e=d,d=j,j=c));
if(!1===e)e=g;
else if(!e)return this;
return 1===l&&(y=e,e=function(b){
return f().off(b),y.apply(this,arguments)
},e.guid=y.guid||(y.guid=f.guid++)),this.each(function(){
f.event.add(this,
b,e,d,j)
})
},one:function(b,c,d,f){
return this.on(b,c,d,f,1)
},off:function(b,j,d){
var e,l;
if(b&&b.preventDefault&&b.handleObj)return e=b.handleObj,f(b.delegateTarget).off(e.namespace?e.origType+"."+e.namespace:e.origType,e.selector,e.handler),this;
if("object"==typeof b){
for(l in b)this.off(l,j,b[l]);
return this
}if(!1===j||"function"==typeof j)d=j,j=c;
return!1===d&&(d=g),this.each(function(){
f.event.remove(this,b,d,j)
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
},delegate:function(b,c,d,f){
return this.on(c,b,d,f)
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
b.guid||f.guid++,e=0,l=function(d){
var x=(f._data(this,"lastToggle"+b.guid)||0)%e;
return f._data(this,"lastToggle"+b.guid,x+1),d.preventDefault(),c[x].apply(this,arguments)||!1
};
for(l.guid=d;
e<c.length;
)c[e++].guid=d;
return this.click(l)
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
var Vc=b,E=function(b,c,d,f){
d=d||[];
c=c||W;
var e,l,n,g,p=c.nodeType;
if(!b||"string"!=typeof b)return d;
if(1!==p&&9!==p)return[];
n=Ka(c);
if(!n&&!f&&(e=Wc.exec(b)))if(g=e[1])if(9===p){
l=c.getElementById(g);
if(!l||!l.parentNode)return d;
if(l.id===g)return d.push(l),d
}else{
if(c.ownerDocument&&
(l=c.ownerDocument.getElementById(g))&&Sb(c,l)&&l.id===g)return d.push(l),d
}else{
if(e[2])return oa.apply(d,pa.call(c.getElementsByTagName(b),0)),d;
if((g=e[3])&&Tb&&c.getElementsByClassName)return oa.apply(d,pa.call(c.getElementsByClassName(g),0)),d
}return eb(b.replace(La,"$1"),c,d,f,n)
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
return X(function(c){
return c=
+c,X(function(d,f){
for(var e,l=b([],d.length,c),n=l.length;
n--;
)d[e=l[n]]&&(d[e]=!(f[e]=d[e]))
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
var d,f,e,l,n,g,p;
if(n=Vb[M][b])return c?0:n.slice(0);
n=b;
g=[];
for(p=F.preFilter;
n;
){
if(!d||(f=Xc.exec(n)))f&&(n=n.slice(f[0].length)),g.push(e=[]);
d=!1;
if(f=Yc.exec(n))e.push(d=new Wb(f.shift())),n=n.slice(d.length),d.type=f[0].replace(La," ");
for(l in F.filter)(f=Na[l].exec(n))&&
(!p[l]||(f=p[l](f,W,!0)))&&(e.push(d=new Wb(f.shift())),n=n.slice(d.length),d.type=l,d.matches=f);
if(!d)break
}return c?n.length:n?E.error(b):Vb(b,g).slice(0)
},gb=function(b,c,d){
var f=c.dir,e=d&&"parentNode"===c.dir,l=Zc++;
return c.first?function(c,j,d){
for(;
c=c[f];
)if(e||1===c.nodeType)return b(c,j,d)
}:function(c,j,d){
if(d)for(;
c=c[f];
){
if((e||1===c.nodeType)&&b(c,j,d))return c
}else for(var x,g=wa+" "+l+" ",p=g+fb;
c=c[f];
)if(e||1===c.nodeType){
if((x=c[M])===p)return c.sizset;
if("string"==typeof x&&
0===x.indexOf(g)){
if(c.sizset)return c
}else{
c[M]=p;
if(b(c,j,d))return c.sizset=!0,c;
c.sizset=!1
}
}
}
},hb=function(b){
return 1<b.length?function(c,d,f){
for(var e=b.length;
e--;
)if(!b[e](c,d,f))return!1;
return!0
}:b[0]
},Pa=function(b,c,d,f,e){
for(var l,n=[],g=0,p=b.length,r=null!=c;
g<p;
g++)if(l=b[g])if(!d||d(l,f,e))n.push(l),r&&c.push(g);
return n
},ib=function(b,c,d,f,e,l){
return f&&!f[M]&&(f=ib(f)),e&&!e[M]&&(e=ib(e,l)),X(function(l,g,y,p){
if(!l||!e){
var r,m,s=[],v=[],q=g.length;
if(!(m=l)){
m=c||"*";
var B=
y.nodeType?[y]:y,t=[];
r=0;
for(var O=B.length;
r<O;
r++)E(m,B[r],t,l);
m=t
}B=b&&(l||!c)?Pa(m,s,b,y,p):m;
t=d?e||(l?b:q||f)?[]:g:B;
d&&d(B,t,y,p);
if(f){
m=Pa(t,v);
f(m,[],y,p);
for(y=m.length;
y--;
)if(r=m[y])t[v[y]]=!(B[v[y]]=r)
}if(l)for(y=b&&t.length;
y--;
){
if(r=t[y])l[s[y]]=!(g[s[y]]=r)
}else t=Pa(t===g?t.splice(q,t.length):t),e?e(null,g,t,p):oa.apply(g,t)
}
})
},jb=function(b){
var c,d,f,e=b.length,l=F.relative[b[0].type];
d=l||F.relative[" "];
for(var g=l?1:0,p=gb(function(b){
return b===c
},d,!0),r=gb(function(b){
return-1<
Xb.call(c,b)
},d,!0),m=[function(b,d,u){
return!l&&(u||d!==Qa)||((c=d).nodeType?p(b,d,u):r(b,d,u))
}];
g<e;
g++)if(d=F.relative[b[g].type])m=[gb(hb(m),d)];
else{
d=F.filter[b[g].type].apply(null,b[g].matches);
if(d[M]){
for(f=++g;
f<e&&!F.relative[b[f].type];
f++);
return ib(1<g&&hb(m),1<g&&b.slice(0,g-1).join("").replace(La,"$1"),d,g<f&&jb(b.slice(g,f)),f<e&&jb(b=b.slice(f)),f<e&&b.join(""))
}m.push(d)
}return hb(m)
},eb=function(b,c,d,f,e){
var l,g,p,r,m=Oa(b);
if(!f&&1===m.length){
g=m[0]=m[0].slice(0);
if(2<g.length&&
"ID"===(p=g[0]).type&&9===c.nodeType&&!e&&F.relative[g[1].type]){
c=F.find.ID(p.matches[0].replace(ja,""),c,e)[0];
if(!c)return d;
b=b.slice(g.shift().length)
}for(l=Na.POS.test(b)?-1:g.length-1;
0<=l;
l--){
p=g[l];
if(F.relative[r=p.type])break;
if(r=F.find[r])if(f=r(p.matches[0].replace(ja,""),kb.test(g[0].type)&&c.parentNode||c,e)){
g.splice(l,1);
b=f.length&&g.join("");
if(!b)return oa.apply(d,pa.call(f,0)),d;
break
}
}
}return lb(b,m)(f,c,e,d,kb.test(b)),d
},Yb=function(){

},fb,mb,F,Ra,Ka,Sb,lb,nb,xa,Qa,Zb=!0,
M=("sizcache"+Math.random()).replace(".",""),Wb=String,W=Vc.document,V=W.documentElement,wa=0,Zc=0,$c=[].pop,oa=[].push,pa=[].slice,Xb=[].indexOf||function(b){
for(var c=0,d=this.length;
c<d;
c++)if(this[c]===b)return c;
return-1
},X=function(b,c){
return b[M]=null==c||c,b
},ob=function(){
var b={

},c=[];
return X(function(d,f){
return c.push(d)>F.cacheLength&&delete b[c.shift()],b[d]=f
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
}catch(d){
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
b.id=M+0;
b.innerHTML="<a name='"+M+"'></a><div name='"+M+"'></div>";
V.insertBefore(b,V.firstChild);
var c=W.getElementsByName&&
W.getElementsByName(M).length===2+W.getElementsByName(M+0).length;
return mb=!W.getElementById(M),V.removeChild(b),c
});
try{
pa.call(V.childNodes,0)[0].nodeType
}catch(Qd){
pa=function(b){
for(var c,d=[];
c=this[b];
b++)d.push(c);
return d
}
}E.matches=function(b,c){
return E(b,null,null,c)
};
E.matchesSelector=function(b,c){
return 0<E(c,null,null,[b]).length
};
Ra=E.getText=function(b){
var c,d="",f=0;
if(c=b.nodeType)if(1===c||9===c||11===c){
if("string"==typeof b.textContent)return b.textContent;
for(b=b.firstChild;
b;
b=
b.nextSibling)d+=Ra(b)
}else{
if(3===c||4===c)return b.nodeValue
}else for(;
c=b[f];
f++)d+=Ra(c);
return d
};
Ka=E.isXML=function(b){
return(b=b&&(b.ownerDocument||b).documentElement)?"HTML"!==b.nodeName:!1
};
Sb=E.contains=V.contains?function(b,c){
var d=9===b.nodeType?b.documentElement:b,f=c&&c.parentNode;
return b===f||!(!f||!(1===f.nodeType&&d.contains&&d.contains(f)))
}:V.compareDocumentPosition?function(b,c){
return c&&!!(b.compareDocumentPosition(c)&16)
}:function(b,c){
for(;
c=c.parentNode;
)if(c===b)return!0;

return!1
};
E.attr=function(b,c){
var d,f=Ka(b);
return f||(c=c.toLowerCase()),(d=F.attrHandle[c])?d(b):f||fd?b.getAttribute(c):(d=b.getAttributeNode(c),d?"boolean"==typeof b[c]?b[c]?c:null:d.specified?d.value:null:null)
};
F=E.selectors={
cacheLength:50,createPseudo:X,match:Na,attrHandle:ed?{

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
for(var f,e=[],l=0;
f=d[l];
l++)1===f.nodeType&&e.push(f);
return e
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
return b[1]=b[1].toLowerCase(),"nth"===b[1]?(b[2]||E.error(b[0]),b[3]=+(b[3]?b[4]+(b[5]||1):
2*("even"===b[2]||"odd"===b[2])),b[4]=+(b[6]+b[7]||"odd"===b[2])):b[2]&&E.error(b[0]),b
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
var c=$b[M][b];
return c||(c=$b(b,RegExp("(^|[\\x20\\t\\r\\n\\f])"+b+"([\\x20\\t\\r\\n\\f]|$)"))),function(b){
return c.test(b.className||"undefined"!==typeof b.getAttribute&&b.getAttribute("class")||"")
}
},ATTR:function(b,c,d){
return function(f){
f=E.attr(f,b);
return null==f?"!="===c:c?(f+="","="===
c?f===d:"!="===c?f!==d:"^="===c?d&&0===f.indexOf(d):"*="===c?d&&-1<f.indexOf(d):"$="===c?d&&f.substr(f.length-d.length)===d:"~="===c?-1<(" "+f+" ").indexOf(d):"|="===c?f===d||f.substr(0,d.length+1)===d+"-":!1):!0
}
},CHILD:function(b,c,d,f){
return"nth"===b?function(b){
var c,j;
c=b.parentNode;
if(1===d&&0===f)return!0;
if(c){
j=0;
for(c=c.firstChild;
c&&!(1===c.nodeType&&(j++,b===c));
c=c.nextSibling);

}return j-=f,j===d||0===j%d&&0<=j/d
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
var d,f=F.pseudos[b]||F.setFilters[b.toLowerCase()]||E.error("unsupported pseudo: "+b);
return f[M]?f(c):1<f.length?(d=[b,b,"",c],F.setFilters.hasOwnProperty(b.toLowerCase())?X(function(b,d){
for(var u,e=f(b,c),l=e.length;
l--;
)u=Xb.call(b,e[l]),b[u]=!(d[u]=e[l])
}):function(b){
return f(b,0,d)
}):f
}
},pseudos:{
not:X(function(b){
var c=[],d=[],f=lb(b.replace(La,"$1"));

return f[M]?X(function(b,c,d,j){
j=f(b,null,j,[]);
for(var u=b.length;
u--;
)if(d=j[u])b[u]=!(c[u]=d)
}):function(b,u,e){
return c[0]=b,f(c,null,e,d),!d.pop()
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
return!F.pseudos.empty(b)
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
nb=V.compareDocumentPosition?function(b,c){
return b===c?(xa=!0,0):(!b.compareDocumentPosition||!c.compareDocumentPosition?b.compareDocumentPosition:b.compareDocumentPosition(c)&4)?-1:1
}:function(b,c){
if(b===c)return xa=
!0,0;
if(b.sourceIndex&&c.sourceIndex)return b.sourceIndex-c.sourceIndex;
var d,f,e=[],l=[];
d=b.parentNode;
f=c.parentNode;
var g=d;
if(d===f)return Ma(b,c);
if(!d)return-1;
if(!f)return 1;
for(;
g;
)e.unshift(g),g=g.parentNode;
for(g=f;
g;
)l.unshift(g),g=g.parentNode;
d=e.length;
f=l.length;
for(g=0;
g<d&&g<f;
g++)if(e[g]!==l[g])return Ma(e[g],l[g]);
return g===d?Ma(b,l[g],-1):Ma(e[g],c,1)
};
[0,0].sort(nb);
Zb=!xa;
E.uniqueSort=function(b){
var c,d=1;
xa=Zb;
b.sort(nb);
if(xa)for(;
c=b[d];
d++)c===b[d-1]&&b.splice(d--,1);

return b
};
E.error=function(b){
throw Error("Syntax error, unrecognized expression: "+b);

};
lb=E.compile=function(b,c){
var d,f=[],e=[],l=ac[M][b];
if(!l){
c||(c=Oa(b));
for(d=c.length;
d--;
)l=jb(c[d]),l[M]?f.push(l):e.push(l);
var g=0<f.length,p=0<e.length,r=function(b,c,d,j,u){
var l,x,y=[],m=0,s="0",v=b&&[],q=null!=u,t=Qa,B=b||p&&F.find.TAG("*",u&&c.parentNode||c),O=wa+=null==t?1:Math.E;
for(q&&(Qa=c!==W&&c,fb=r.el);
null!=(u=B[s]);
s++){
if(p&&u){
for(l=0;
x=e[l];
l++)if(x(u,c,d)){
j.push(u);
break
}q&&(wa=O,fb=
++r.el)
}g&&((u=!x&&u)&&m--,b&&v.push(u))
}m+=s;
if(g&&s!==m){
for(l=0;
x=f[l];
l++)x(v,y,c,d);
if(b){
if(0<m)for(;
s--;
)!v[s]&&!y[s]&&(y[s]=$c.call(j));
y=Pa(y)
}oa.apply(j,y);
q&&!b&&0<y.length&&1<m+f.length&&E.uniqueSort(j)
}return q&&(wa=O,Qa=t),v
};
d=(r.el=0,g?X(r):r);
l=ac(b,d)
}return l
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
eb=function(b,c,d,f,e){
if(!f&&!e&&(!Y||!Y.test(b))){
var l,g,p=!0,r=M;
g=c;
l=9===c.nodeType&&b;
if(1===c.nodeType&&"object"!==c.nodeName.toLowerCase()){
l=Oa(b);
(p=c.getAttribute("id"))?r=p.replace(id,"\\$&"):c.setAttribute("id",r);
r="[id='"+r+"'] ";
for(g=l.length;
g--;
)l[g]=r+l[g].join("");
g=kb.test(b)&&c.parentNode||c;
l=l.join(",")
}if(l)try{
return oa.apply(d,pa.call(g.querySelectorAll(l),0)),d
}catch(m){

}finally{
p||c.removeAttribute("id")
}
}return hd(b,c,d,f,e)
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
var d=Ta.call(b,c);
if(d||cc||b.document&&11!==b.document.nodeType)return d
}catch(f){

}return 0<E(c,null,null,[b]).length
})
}F.pseudos.nth=F.pseudos.eq;
F.filters=Yb.prototype=F.pseudos;
F.setFilters=new Yb;
E.attr=f.attr;
f.find=E;
f.expr=E.selectors;
f.expr[":"]=f.expr.pseudos;
f.unique=
E.uniqueSort;
f.text=E.getText;
f.isXMLDoc=E.isXML;
f.contains=E.contains;
var kd=/Until$/,ld=/^(?:parents|prev(?:Until|All))/,uc=/^.[^:#\[\.,]*$/,dc=f.expr.match.needsContext,md={
children:!0,contents:!0,next:!0,prev:!0
};
f.fn.extend({
find:function(b){
var c,d,e,l,g,n,p=this;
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
c++)if(e=n.length,f.find(b,this[c],n),0<c)for(l=e;
l<n.length;
l++)for(g=
0;
g<e;
g++)if(n[g]===n[l]){
n.splice(l--,1);
break
}return n
},has:function(b){
var c,d=f(b,this),e=d.length;
return this.filter(function(){
for(c=0;
c<e;
c++)if(f.contains(this,d[c]))return!0
})
},not:function(b){
return this.pushStack(v(this,b,!1),"not",b)
},filter:function(b){
return this.pushStack(v(this,b,!0),"filter",b)
},is:function(b){
return!!b&&("string"==typeof b?dc.test(b)?0<=f(b,this.context).index(this[0]):0<f.filter(b,this).length:0<this.filter(b).length)
},closest:function(b,c){
for(var d,e=0,l=this.length,
g=[],n=dc.test(b)||"string"!=typeof b?f(b,c||this.context):0;
e<l;
e++)for(d=this[e];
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
[b]:b),e=f.merge(this.get(),d);
return this.pushStack(t(d[0])||t(e[0])?e:f.unique(e))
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
f.fn[b]=function(d,e){
var l=f.map(this,c,d);
return kd.test(b)||
(e=d),e&&"string"==typeof e&&(l=f.filter(e,l)),l=1<this.length&&!md[b]?f.unique(l):l,1<this.length&&ld.test(b)&&(l=l.reverse()),this.pushStack(l,b,Z.call(arguments).join(","))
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
var wb="abbr|article|aside|audio|bdi|canvas|data|datalist|details|figcaption|figure|footer|header|hgroup|mark|meter|nav|output|progress|section|summary|time|video",nd=/ jQuery\d+="(?:null|\d+)"/g,qb=/^\s+/,ec=/<(?!area|br|col|embed|hr|img|input|link|meta|param)(([\w:]+)[^>]*)\/>/gi,fc=/<([\w:]+)/,od=/<tbody/i,pd=/<|&#?\w+;
/,qd=/<(?:script|style|link)/i,rd=/<(?:script|object|embed|option|style)/i,rb=RegExp("<(?:"+wb+")[\\s/>]","i"),xb=/^(?:checkbox|radio)$/,
gc=/checked\s*(?:[^=]|=\s*.checked.)/i,sd=/\/(java|ecma)script/i,td=/^\s*<!(?:\[CDATA\[|\-\-)|[\]\-]{
2
}>\s*$/g,U={
option:[1,"<select multiple='multiple'>","</select>"],legend:[1,"<fieldset>","</fieldset>"],thead:[1,"<table>","</table>"],tr:[2,"<table><tbody>","</tbody></table>"],td:[3,"<table><tbody><tr>","</tr></tbody></table>"],col:[2,"<table><tbody></tbody><colgroup>","</colgroup></table>"],area:[1,"<map>","</map>"],_default:[0,"",""]
},hc=q(C),sb=hc.appendChild(C.createElement("div"));
U.optgroup=
U.option;
U.tbody=U.tfoot=U.colgroup=U.caption=U.thead;
U.th=U.td;
f.support.htmlSerialize||(U._default=[1,"X<div>","</div>"]);
f.fn.extend({
text:function(b){
return f.access(this,function(b){
return b===c?f.text(this):this.empty().append((this[0]&&this[0].ownerDocument||C).createTextNode(b))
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
if(!t(this[0]))return this.domManip(arguments,!1,function(b){
this.parentNode.insertBefore(b,this)
});
if(arguments.length){
var b=f.clean(arguments);
return this.pushStack(f.merge(b,
this),"before",this.selector)
}
},after:function(){
if(!t(this[0]))return this.domManip(arguments,!1,function(b){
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
if(b===c)return 1===d.nodeType?d.innerHTML.replace(nd,""):c;
if("string"==typeof b&&!qd.test(b)&&(f.support.htmlSerialize||!rb.test(b))&&(f.support.leadingWhitespace||!qb.test(b))&&
!U[(fc.exec(b)||["",""])[1].toLowerCase()]){
b=b.replace(ec,"<$1></$2>");
try{
for(;
e<l;
e++)d=this[e]||{

},1===d.nodeType&&(f.cleanData(d.getElementsByTagName("*")),d.innerHTML=b);
d=0
}catch(u){

}
}d&&this.empty().append(b)
},null,b,arguments.length)
},replaceWith:function(b){
return t(this[0])?this.length?this.pushStack(f(f.isFunction(b)?b():b),"replaceWith",b):this:f.isFunction(b)?this.each(function(c){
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
var l,g,p,n=0,r=b[0],m=[],s=this.length;
if(!f.support.checkClone&&1<s&&"string"==typeof r&&gc.test(r))return this.each(function(){
f(this).domManip(b,d,e)
});
if(f.isFunction(r))return this.each(function(l){
var g=f(this);
b[0]=r.call(this,l,d?g.html():c);
g.domManip(b,d,e)
});
if(this[0]){
l=f.buildFragment(b,this,m);
p=l.fragment;

g=p.firstChild;
1===p.childNodes.length&&(p=g);
if(g){
d=d&&f.nodeName(g,"tr");
for(l=l.cacheable||s-1;
n<s;
n++)e.call(d&&f.nodeName(this[n],"table")?this[n].getElementsByTagName("tbody")[0]||this[n].appendChild(this[n].ownerDocument.createElement("tbody")):this[n],n===l?p:f.clone(p,!0,!0))
}p=g=null;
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
f.buildFragment=function(b,d,e){
var l,g,p,n=b[0];
return d=d||C,d=!d.nodeType&&d[0]||d,d=d.ownerDocument||d,1===b.length&&"string"==typeof n&&512>n.length&&d===C&&"<"===n.charAt(0)&&!rd.test(n)&&(f.support.checkClone||!gc.test(n))&&(f.support.html5Clone||!rb.test(n))&&(g=!0,l=f.fragments[n],p=l!==c),l||(l=d.createDocumentFragment(),f.clean(b,d,l,e),g&&(f.fragments[n]=p&&l)),{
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
var n=d.length;
e=1===this.length&&this[0].parentNode;
if((null==e||e&&11===e.nodeType&&1===e.childNodes.length)&&1===n)return d[c](this[0]),this;
for(;
l<n;
l++)e=(0<l?this.clone(!0):this).get(),f(d[l])[c](e),g=g.concat(e);
return this.pushStack(g,b,d.selector)
}
});
f.extend({
clone:function(b,c,d){
var e,g,r,n;
f.support.html5Clone||f.isXMLDoc(b)||!rb.test("<"+b.nodeName+
">")?n=b.cloneNode(!0):(sb.innerHTML=b.outerHTML,sb.removeChild(n=sb.firstChild));
if((!f.support.noCloneEvent||!f.support.noCloneChecked)&&(1===b.nodeType||11===b.nodeType)&&!f.isXMLDoc(b)){
l(b,n);
e=p(b);
g=p(n);
for(r=0;
e[r];
++r)g[r]&&l(e[r],g[r])
}if(c&&(B(b,n),d)){
e=p(b);
g=p(n);
for(r=0;
e[r];
++r)B(e[r],g[r])
}return n
},clean:function(b,c,d,e){
var l,g,n,p,m,s,v,t=c===C&&hc,B=[];
if(!c||"undefined"==typeof c.createDocumentFragment)c=C;
for(l=0;
null!=(n=b[l]);
l++)if("number"==typeof n&&(n+=""),n){
if("string"==
typeof n)if(pd.test(n)){
t=t||q(c);
s=c.createElement("div");
t.appendChild(s);
n=n.replace(ec,"<$1></$2>");
g=(fc.exec(n)||["",""])[1].toLowerCase();
p=U[g]||U._default;
m=p[0];
for(s.innerHTML=p[1]+n+p[2];
m--;
)s=s.lastChild;
if(!f.support.tbody){
m=od.test(n);
p="table"===g&&!m?s.firstChild&&s.firstChild.childNodes:"<table>"===p[1]&&!m?s.childNodes:[];
for(g=p.length-1;
0<=g;
--g)f.nodeName(p[g],"tbody")&&!p[g].childNodes.length&&p[g].parentNode.removeChild(p[g])
}!f.support.leadingWhitespace&&qb.test(n)&&s.insertBefore(c.createTextNode(qb.exec(n)[0]),
s.firstChild);
n=s.childNodes;
s.parentNode.removeChild(s)
}else n=c.createTextNode(n);
n.nodeType?B.push(n):f.merge(B,n)
}s&&(n=s=t=null);
if(!f.support.appendChecked)for(l=0;
null!=(n=B[l]);
l++)f.nodeName(n,"input")?r(n):"undefined"!=typeof n.getElementsByTagName&&f.grep(n.getElementsByTagName("input"),r);
if(d){
b=function(b){
if(!b.type||sd.test(b.type))return e?e.push(b.parentNode?b.parentNode.removeChild(b):b):d.appendChild(b)
};
for(l=0;
null!=(n=B[l]);
l++)if(!f.nodeName(n,"script")||!b(n))d.appendChild(n),
"undefined"!=typeof n.getElementsByTagName&&(v=f.grep(f.merge([],n.getElementsByTagName("script")),b),B.splice.apply(B,[l+1,0].concat(v)),l+=v.length)
}return B
},cleanData:function(b,c){
for(var d,e,l,g,p=0,r=f.expando,m=f.cache,s=f.support.deleteExpando,v=f.event.special;
null!=(l=b[p]);
p++)if(c||f.acceptData(l))if(d=(e=l[r])&&m[e]){
if(d.events)for(g in d.events)v[g]?f.event.remove(l,g):f.removeEvent(l,g,d.handle);
m[e]&&(delete m[e],s?delete l[r]:l.removeAttribute?l.removeAttribute(r):l[r]=null,f.deletedIds.push(e))
}
}
});

var Ua,da;
f.uaMatch=function(b){
b=b.toLowerCase();
b=/(chrome)[ \/]([\w.]+)/.exec(b)||/(webkit)[ \/]([\w.]+)/.exec(b)||/(opera)(?:.*version|)[ \/]([\w.]+)/.exec(b)||/(msie) ([\w.]+)/.exec(b)||0>b.indexOf("compatible")&&/(mozilla)(?:.*? rv:([\w.]+)|)/.exec(b)||[];
return{
browser:b[1]||"",version:b[2]||"0"
}
};
Ua=f.uaMatch(zc.userAgent);
da={

};
Ua.browser&&(da[Ua.browser]=!0,da.version=Ua.version);
da.chrome?da.webkit=!0:da.webkit&&(da.safari=!0);
f.browser=da;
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
var c=b(C);
return b
};
var Q,la,ma,tb=/alpha\([^)]*\)/i,ud=/opacity=([^)]*)/,vd=/^(top|right|bottom|left)$/,wd=/^(none|table(?!-c[ea]).+)/,ic=/^margin/,vc=RegExp("^("+Ea+")(.*)$","i"),ya=RegExp("^("+Ea+")(?!px)[a-z%]+$","i"),xd=RegExp("^([-+])=("+Ea+")","i"),Ya={

},yd={
position:"absolute",
visibility:"hidden",display:"block"
},jc={
letterSpacing:0,fontWeight:400
},ea=["Top","Right","Bottom","Left"],yb=["Webkit","O","Moz","ms"],zd=f.fn.toggle;
f.fn.extend({
css:function(b,d){
return f.access(this,function(b,d,j){
return j!==c?f.style(b,d,j):f.css(b,d)
},b,d,1<arguments.length)
},show:function(){
return K(this,!0)
},hide:function(){
return K(this)
},toggle:function(b,c){
var d="boolean"==typeof b;
return f.isFunction(b)&&f.isFunction(c)?zd.apply(this,arguments):this.each(function(){
(d?b:L(this))?f(this).show():
f(this).hide()
})
}
});
f.extend({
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
"float":f.support.cssFloat?"cssFloat":"styleFloat"
},style:function(b,d,e,l){
if(b&&!(3===b.nodeType||8===b.nodeType||!b.style)){
var g,p,n,r=f.camelCase(d),m=b.style;
d=f.cssProps[r]||(f.cssProps[r]=O(m,r));
n=f.cssHooks[d]||f.cssHooks[r];
if(e===c)return n&&"get"in n&&(g=n.get(b,
!1,l))!==c?g:m[d];
p=typeof e;
"string"===p&&(g=xd.exec(e))&&(e=(g[1]+1)*g[2]+parseFloat(f.css(b,d)),p="number");
if(!(null==e||"number"===p&&isNaN(e)))if("number"===p&&!f.cssNumber[r]&&(e+="px"),!n||!("set"in n)||(e=n.set(b,e,l))!==c)try{
m[d]=e
}catch(s){

}
}
},css:function(b,d,e,l){
var g,p,n,r=f.camelCase(d);
return d=f.cssProps[r]||(f.cssProps[r]=O(b.style,r)),n=f.cssHooks[d]||f.cssHooks[r],n&&"get"in n&&(g=n.get(b,!0,l)),g===c&&(g=Q(b,d)),"normal"===g&&d in jc&&(g=jc[d]),e||l!==c?(p=parseFloat(g),e||
f.isNumeric(p)?p||0:g):g
},swap:function(b,c,d){
var f,e={

};
for(f in c)e[f]=b.style[f],b.style[f]=c[f];
d=d.call(b);
for(f in c)b.style[f]=e[f];
return d
}
});
b.getComputedStyle?Q=function(c,d){
var e,l,g,p,n=b.getComputedStyle(c,null),r=c.style;
return n&&(e=n[d],""===e&&!f.contains(c.ownerDocument,c)&&(e=f.style(c,d)),ya.test(e)&&ic.test(d)&&(l=r.width,g=r.minWidth,p=r.maxWidth,r.minWidth=r.maxWidth=r.width=e,e=n.width,r.width=l,r.minWidth=g,r.maxWidth=p)),e
}:C.documentElement.currentStyle&&(Q=function(b,
c){
var d,f,e=b.currentStyle&&b.currentStyle[c],l=b.style;
return null==e&&l&&l[c]&&(e=l[c]),ya.test(e)&&!vd.test(c)&&(d=l.left,f=b.runtimeStyle&&b.runtimeStyle.left,f&&(b.runtimeStyle.left=b.currentStyle.left),l.left="fontSize"===c?"1em":e,e=l.pixelLeft+"px",l.left=d,f&&(b.runtimeStyle.left=f)),""===e?"auto":e
});
f.each(["height","width"],function(b,c){
f.cssHooks[c]={
get:function(b,d,e){
if(d)return 0===b.offsetWidth&&wd.test(Q(b,"display"))?f.swap(b,yd,function(){
return J(b,c,e)
}):J(b,c,e)
},set:function(b,
d,e){
return D(b,d,e?Xa(b,c,e,f.support.boxSizing&&"border-box"===f.css(b,"boxSizing")):0)
}
}
});
f.support.opacity||(f.cssHooks.opacity={
get:function(b,c){
return ud.test((c&&b.currentStyle?b.currentStyle.filter:b.style.filter)||"")?0.01*parseFloat(RegExp.$1)+"":c?"1":""
},set:function(b,c){
var d=b.style,e=b.currentStyle,l=f.isNumeric(c)?"alpha(opacity="+100*c+")":"",g=e&&e.filter||d.filter||"";
d.zoom=1;
if(!(1<=c&&""===f.trim(g.replace(tb,""))&&d.removeAttribute&&(d.removeAttribute("filter"),e&&!e.filter)))d.filter=
tb.test(g)?g.replace(tb,l):g+" "+l
}
});
f(function(){
f.support.reliableMarginRight||(f.cssHooks.marginRight={
get:function(b,c){
return f.swap(b,{
display:"inline-block"
},function(){
if(c)return Q(b,"marginRight")
})
}
});
!f.support.pixelPosition&&f.fn.position&&f.each(["top","left"],function(b,c){
f.cssHooks[c]={
get:function(b,d){
if(d){
var e=Q(b,c);
return ya.test(e)?f(b).position()[c]+"px":e
}
}
}
})
});
f.expr&&f.expr.filters&&(f.expr.filters.hidden=function(b){
return 0===b.offsetWidth&&0===b.offsetHeight||!f.support.reliableHiddenOffsets&&
"none"===(b.style&&b.style.display||Q(b,"display"))
},f.expr.filters.visible=function(b){
return!f.expr.filters.hidden(b)
});
f.each({
margin:"",padding:"",border:"Width"
},function(b,c){
f.cssHooks[b+c]={
expand:function(d){
var f="string"==typeof d?d.split(" "):[d],e={

};
for(d=0;
4>d;
d++)e[b+ea[d]+c]=f[d]||f[d-2]||f[0];
return e
}
};
ic.test(b)||(f.cssHooks[b+c].set=D)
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
var e,l=[],g=function(b,c){
c=f.isFunction(c)?c():null==c?"":c;
l[l.length]=encodeURIComponent(b)+"="+encodeURIComponent(c)
};
d===c&&(d=f.ajaxSettings&&f.ajaxSettings.traditional);
if(f.isArray(b)||b.jquery&&!f.isPlainObject(b))f.each(b,function(){
g(this.name,this.value)
});
else for(e in b)P(e,b[e],d,g);
return l.join("&").replace(Ad,"+")
};
var qa,ka,Dd=/#.*$/,Ed=/^(.*?):[ \t]*([^\r\n]*)\r?$/mg,Fd=/^(?:GET|HEAD)$/,Gd=/^\/\//,lc=/\?/,Hd=/<script\b[^<]*(?:(?!<\/script>)<[^<]*)*<\/script>/gi,
Id=/([?&])_=[^&]*/,mc=/^([\w\+\.\-]+:)(?:\/\/([^\/?#:]*)(?::(\d+)|)|)/,nc=f.fn.load,Za={

},oc={

},pc=["*/"]+["*"];
try{
ka=yc.href
}catch(Rd){
ka=C.createElement("a"),ka.href="",ka=ka.href
}qa=mc.exec(ka.toLowerCase())||[];
f.fn.load=function(b,d,e){
if("string"!=typeof b&&nc)return nc.apply(this,arguments);
if(!this.length)return this;
var l,g,p,n=this,r=b.indexOf(" ");
return 0<=r&&(l=b.slice(r,b.length),b=b.slice(0,r)),f.isFunction(d)?(e=d,d=c):d&&"object"==typeof d&&(g="POST"),f.ajax({
url:b,type:g,dataType:"html",
data:d,complete:function(b,c){
e&&n.each(e,p||[b.responseText,c,b])
}
}).done(function(b){
p=arguments;
n.html(l?f("<div>").append(b.replace(Hd,"")).find(l):b)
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
return c?sa(b,f.ajaxSettings):(c=b,b=f.ajaxSettings),sa(b,c),b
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
"* text":b.String,"text html":!0,"text json":f.parseJSON,"text xml":f.parseXML
},flatOptions:{
context:!0,url:!0
}
},ajaxPrefilter:za(Za),ajaxTransport:za(oc),ajax:function(b,d){
function e(b,d,j,p){
var u,m,x,v,y,D=d;
if(2!==E){
E=2;
r&&clearTimeout(r);
n=c;
g=p||"";
G.readyState=0<b?4:0;
if(j){
v=q;
p=G;
var K,R,aa,J,H=v.contents,F=v.dataTypes,P=v.responseFields;
for(R in P)R in j&&(p[P[R]]=j[R]);
for(;
"*"===F[0];
)F.shift(),
K===c&&(K=v.mimeType||p.getResponseHeader("content-type"));
if(K)for(R in H)if(H[R]&&H[R].test(K)){
F.unshift(R);
break
}if(F[0]in j)aa=F[0];
else{
for(R in j){
if(!F[0]||v.converters[R+" "+F[0]]){
aa=R;
break
}J||(J=R)
}aa=aa||J
}v=j=aa?(aa!==F[0]&&F.unshift(aa),j[aa]):void 0
}if(200<=b&&300>b||304===b)if(q.ifModified&&(y=G.getResponseHeader("Last-Modified"),y&&(f.lastModified[l]=y),y=G.getResponseHeader("Etag"),y&&(f.etag[l]=y)),304===b)D="notmodified",u=!0;
else{
var I;
a:{
u=q;
m=v;
var M,D=u.dataTypes.slice();

j=D[0];
K={

};
R=0;
u.dataFilter&&(m=u.dataFilter(m,u.dataType));
if(D[1])for(I in u.converters)K[I.toLowerCase()]=u.converters[I];
for(;
x=D[++R];
)if("*"!==x){
if("*"!==j&&j!==x){
I=K[j+" "+x]||K["* "+x];
if(!I)for(M in K)if(y=M.split(" "),y[1]===x&&(I=K[j+" "+y[0]]||K["* "+y[0]])){
!0===I?I=K[M]:!0!==K[M]&&(x=y[0],D.splice(R--,0,x));
break
}if(!0!==I)if(I&&u["throws"])m=I(m);
else try{
m=I(m)
}catch(N){
I={
state:"parsererror",error:I?N:"No conversion from "+j+" to "+x
};
break a
}
}j=x
}I={
state:"success",data:m
}
}u=
I;
D=u.state;
m=u.data;
x=u.error;
u=!x
}else if(x=D,!D||b)D="error",0>b&&(b=0);
G.status=b;
G.statusText=(d||D)+"";
u?O.resolveWith(t,[m,D,G]):O.rejectWith(t,[G,D,x]);
G.statusCode(C);
C=c;
s&&B.trigger("ajax"+(u?"Success":"Error"),[G,q,u?m:x]);
L.fireWith(t,[G,D]);
s&&(B.trigger("ajaxComplete",[G,q]),--f.active||f.event.trigger("ajaxStop"))
}
}"object"==typeof b&&(d=b,b=c);
d=d||{

};
var l,g,p,n,r,m,s,v,q=f.ajaxSetup({

},d),t=q.context||q,B=t!==q&&(t.nodeType||t instanceof f)?f(t):f.event,O=f.Deferred(),L=f.Callbacks("once memory"),
C=q.statusCode||{

},D={

},K={

},E=0,J="canceled",G={
readyState:0,setRequestHeader:function(b,c){
if(!E){
var d=b.toLowerCase();
b=K[d]=K[d]||b;
D[b]=c
}return this
},getAllResponseHeaders:function(){
return 2===E?g:null
},getResponseHeader:function(b){
var d;
if(2===E){
if(!p)for(p={

};
d=Ed.exec(g);
)p[d[1].toLowerCase()]=d[2];
d=p[b.toLowerCase()]
}return d===c?null:d
},overrideMimeType:function(b){
return E||(q.mimeType=b),this
},abort:function(b){
return b=b||J,n&&n.abort(b),e(0,b),this
}
};
O.promise(G);
G.success=G.done;

G.error=G.fail;
G.complete=L.add;
G.statusCode=function(b){
if(b){
var c;
if(2>E)for(c in b)C[c]=[C[c],b[c]];
else c=b[G.status],G.always(c)
}return this
};
q.url=((b||q.url)+"").replace(Dd,"").replace(Gd,qa[1]+"//");
q.dataTypes=f.trim(q.dataType||"*").toLowerCase().split(fa);
null==q.crossDomain&&(m=mc.exec(q.url.toLowerCase())||!1,q.crossDomain=m&&m.join(":")+(m[3]?"":"http:"===m[1]?80:443)!==qa.join(":")+(qa[3]?"":"http:"===qa[1]?80:443));
q.data&&q.processData&&"string"!=typeof q.data&&(q.data=f.param(q.data,
q.traditional));
na(Za,q,d,G);
if(2===E)return G;
s=q.global;
q.type=q.type.toUpperCase();
q.hasContent=!Fd.test(q.type);
s&&0===f.active++&&f.event.trigger("ajaxStart");
if(!q.hasContent&&(q.data&&(q.url+=(lc.test(q.url)?"&":"?")+q.data,delete q.data),l=q.url,!1===q.cache)){
m=f.now();
var H=q.url.replace(Id,"$1_="+m);
q.url=H+(H===q.url?(lc.test(q.url)?"&":"?")+"_="+m:"")
}(q.data&&q.hasContent&&!1!==q.contentType||d.contentType)&&G.setRequestHeader("Content-Type",q.contentType);
q.ifModified&&(l=l||q.url,
f.lastModified[l]&&G.setRequestHeader("If-Modified-Since",f.lastModified[l]),f.etag[l]&&G.setRequestHeader("If-None-Match",f.etag[l]));
G.setRequestHeader("Accept",q.dataTypes[0]&&q.accepts[q.dataTypes[0]]?q.accepts[q.dataTypes[0]]+("*"!==q.dataTypes[0]?", "+pc+";
 q=0.01":""):q.accepts["*"]);
for(v in q.headers)G.setRequestHeader(v,q.headers[v]);
if(!q.beforeSend||!1!==q.beforeSend.call(t,G,q)&&2!==E){
J="abort";
for(v in{
success:1,error:1,complete:1
})G[v](q[v]);
if(n=na(oc,q,d,G)){
G.readyState=1;
s&&B.trigger("ajaxSend",
[G,q]);
q.async&&0<q.timeout&&(r=setTimeout(function(){
G.abort("timeout")
},q.timeout));
try{
E=1,n.send(D,e)
}catch(F){
if(2>E)e(-1,F);
else throw F;

}
}else e(-1,"No Transport");
return G
}return G.abort()
},active:0,lastModified:{

},etag:{

}
});
var qc=[],Jd=/\?/,Va=/(=)\?(?=&|$)|\?\?/,Kd=f.now();
f.ajaxSetup({
jsonp:"callback",jsonpCallback:function(){
var b=qc.pop()||f.expando+"_"+Kd++;
return this[b]=!0,b
}
});
f.ajaxPrefilter("json jsonp",function(d,e,l){
var g,p,r,n=d.data,m=d.url,s=!1!==d.jsonp,q=s&&Va.test(m),
v=s&&!q&&"string"==typeof n&&!(d.contentType||"").indexOf("application/x-www-form-urlencoded")&&Va.test(n);
if("jsonp"===d.dataTypes[0]||q||v)return g=d.jsonpCallback=f.isFunction(d.jsonpCallback)?d.jsonpCallback():d.jsonpCallback,p=b[g],q?d.url=m.replace(Va,"$1"+g):v?d.data=n.replace(Va,"$1"+g):s&&(d.url+=(Jd.test(m)?"&":"?")+d.jsonp+"="+g),d.converters["script json"]=function(){
return r||f.error(g+" was not called"),r[0]
},d.dataTypes[0]="json",b[g]=function(){
r=arguments
},l.always(function(){
b[g]=
p;
d[g]&&(d.jsonpCallback=e.jsonpCallback,qc.push(g));
r&&f.isFunction(p)&&p(r[0]);
r=p=c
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
var d,f=
C.head||C.getElementsByTagName("head")[0]||C.documentElement;
return{
send:function(e,l){
d=C.createElement("script");
d.async="async";
b.scriptCharset&&(d.charset=b.scriptCharset);
d.src=b.url;
d.onload=d.onreadystatechange=function(b,e){
if(e||!d.readyState||/loaded|complete/.test(d.readyState))d.onload=d.onreadystatechange=null,f&&d.parentNode&&f.removeChild(d),d=c,e||l(200,"success")
};
f.insertBefore(d,f.firstChild)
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
var vb=f.ajaxSettings.xhr();
f.extend(f.support,{
ajax:!!vb,cors:!!vb&&"withCredentials"in vb
});
f.support.ajax&&f.ajaxTransport(function(d){
if(!d.crossDomain||f.support.cors){
var e;
return{
send:function(l,g){
var p,r,n=d.xhr();
d.username?n.open(d.type,d.url,d.async,d.username,d.password):n.open(d.type,d.url,d.async);
if(d.xhrFields)for(r in d.xhrFields)n[r]=
d.xhrFields[r];
d.mimeType&&n.overrideMimeType&&n.overrideMimeType(d.mimeType);
!d.crossDomain&&!l["X-Requested-With"]&&(l["X-Requested-With"]="XMLHttpRequest");
try{
for(r in l)n.setRequestHeader(r,l[r])
}catch(m){

}n.send(d.hasContent&&d.data||null);
e=function(b,l){
var r,m,s,q,x;
try{
if(e&&(l||4===n.readyState))if(e=c,p&&(n.onreadystatechange=f.noop,ub&&delete ra[p]),l)4!==n.readyState&&n.abort();
else{
r=n.status;
s=n.getAllResponseHeaders();
q={

};
(x=n.responseXML)&&x.documentElement&&(q.xml=x);
try{
q.text=
n.responseText
}catch(v){

}try{
m=n.statusText
}catch(y){
m=""
}!r&&d.isLocal&&!d.crossDomain?r=q.text?200:404:1223===r&&(r=204)
}
}catch(t){
l||g(-1,t)
}q&&g(r,m,q,s)
};
d.async?4===n.readyState?setTimeout(e,0):(p=++Ld,ub&&(ra||(ra={

},f(b).unload(ub)),ra[p]=e),n.onreadystatechange=e):e()
},abort:function(){
e&&e(0,1)
}
}
}
});
var Aa,Wa,Md=/^(?:toggle|show|hide)$/,Nd=RegExp("^(?:([-+])=|)("+Ea+")([a-z%]*)$","i"),Od=/queueHooks$/,Ba=[function(b,c,d){
var e,l,g,p,r,m,s=this,q=b.style,v={

},t=[],B=b.nodeType&&L(b);
d.queue||
(r=f._queueHooks(b,"fx"),null==r.unqueued&&(r.unqueued=0,m=r.empty.fire,r.empty.fire=function(){
r.unqueued||m()
}),r.unqueued++,s.always(function(){
s.always(function(){
r.unqueued--;
f.queue(b,"fx").length||r.empty.fire()
})
}));
1===b.nodeType&&("height"in c||"width"in c)&&(d.overflow=[q.overflow,q.overflowX,q.overflowY],"inline"===f.css(b,"display")&&"none"===f.css(b,"float")&&(!f.support.inlineBlockNeedsLayout||"inline"===I(b.nodeName)?q.display="inline-block":q.zoom=1));
d.overflow&&(q.overflow="hidden",
f.support.shrinkWrapBlocks||s.done(function(){
q.overflow=d.overflow[0];
q.overflowX=d.overflow[1];
q.overflowY=d.overflow[2]
}));
for(e in c)l=c[e],Md.exec(l)&&(delete c[e],l!==(B?"hide":"show")&&t.push(e));
if(l=t.length){
g=f._data(b,"fxshow")||f._data(b,"fxshow",{

});
B?f(b).show():s.done(function(){
f(b).hide()
});
s.done(function(){
var c;
f.removeData(b,"fxshow",!0);
for(c in v)f.style(b,c,v[c])
});
for(e=0;
e<l;
e++)c=t[e],p=s.createTween(c,B?g[c]:0),v[c]=g[c]||f.style(b,c),c in g||(g[c]=p.start,B&&(p.end=p.start,
p.start="width"===c||"height"===c?1:0))
}
}],ta={
"*":[function(b,c){
var d,e,l=this.createTween(b,c),g=Nd.exec(c),p=l.cur(),r=+p||0,m=1,s=20;
if(g){
d=+g[2];
e=g[3]||(f.cssNumber[b]?"":"px");
if("px"!==e&&r){
r=f.css(l.elem,b,!0)||d||1;
do m=m||".5",r/=m,f.style(l.elem,b,r+e);
while(m!==(m=l.cur()/p)&&1!==m&&--s)
}l.unit=e;
l.start=r;
l.end=g[1]?r+(g[1]+1)*d:d
}return l
}]
};
f.Animation=f.extend(Bb,{
tweener:function(b,c){
f.isFunction(b)?(c=b,b=["*"]):b=b.split(" ");
for(var d,e=0,l=b.length;
e<l;
e++)d=b[e],ta[d]=ta[d]||
[],ta[d].unshift(c)
},prefilter:function(b,c){
c?Ba.unshift(b):Ba.push(b)
}
});
f.Tween=S;
S.prototype={
constructor:S,init:function(b,c,d,e,l,g){
this.elem=b;
this.prop=d;
this.easing=l||"swing";
this.options=c;
this.start=this.now=this.cur();
this.end=e;
this.unit=g||(f.cssNumber[d]?"":"px")
},cur:function(){
var b=S.propHooks[this.prop];
return b&&b.get?b.get(this):S.propHooks._default.get(this)
},run:function(b){
var c,d=S.propHooks[this.prop];
return this.options.duration?this.pos=c=f.easing[this.easing](b,this.options.duration*
b,0,1,this.options.duration):this.pos=c=b,this.now=(this.end-this.start)*c+this.start,this.options.step&&this.options.step.call(this.elem,this.now,this),d&&d.set?d.set(this):S.propHooks._default.set(this),this
}
};
S.prototype.init.prototype=S.prototype;
S.propHooks={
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
S.propHooks.scrollTop=S.propHooks.scrollLeft={
set:function(b){
b.elem.nodeType&&b.elem.parentNode&&(b.elem[b.prop]=b.now)
}
};
f.each(["toggle","show","hide"],function(b,c){
var d=f.fn[c];
f.fn[c]=function(e,l,g){
return null==e||"boolean"==typeof e||!b&&f.isFunction(e)&&f.isFunction(l)?d.apply(this,arguments):this.animate(Ca(c,!0),e,l,g)
}
});
f.fn.extend({
fadeTo:function(b,c,d,f){
return this.filter(L).css("opacity",
0).show().end().animate({
opacity:c
},b,d,f)
},animate:function(b,c,d,e){
var l=f.isEmptyObject(b),g=f.speed(c,d,e);
c=function(){
var c=Bb(this,f.extend({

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
var c=!0,d=null!=b&&b+"queueHooks",j=f.timers,g=f._data(this);
if(d)g[d]&&g[d].stop&&l(g[d]);
else for(d in g)g[d]&&
g[d].stop&&Od.test(d)&&l(g[d]);
for(d=j.length;
d--;
)j[d].elem===this&&(null==b||j[d].queue===b)&&(j[d].anim.stop(e),c=!1,j.splice(d,1));
(c||!e)&&f.dequeue(this,b)
})
}
});
f.each({
slideDown:Ca("show"),slideUp:Ca("hide"),slideToggle:Ca("toggle"),fadeIn:{
opacity:"show"
},fadeOut:{
opacity:"hide"
},fadeToggle:{
opacity:"toggle"
}
},function(b,c){
f.fn[b]=function(b,d,f){
return this.animate(c,b,d,f)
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
f.fx=S.prototype.init;
f.fx.tick=function(){
for(var b,c=f.timers,
d=0;
d<c.length;
d++)b=c[d],!b()&&c[d]===b&&c.splice(d--,1);
c.length||f.fx.stop()
};
f.fx.timer=function(b){
b()&&f.timers.push(b)&&!Wa&&(Wa=setInterval(f.fx.tick,f.fx.interval))
};
f.fx.interval=13;
f.fx.stop=function(){
clearInterval(Wa);
Wa=null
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
var d,e,l,g,p,r,m,s={
top:0,left:0
},q=this[0],v=q&&q.ownerDocument;
if(v)return(e=v.body)===q?f.offset.bodyOffset(q):(d=v.documentElement,f.contains(d,q)?("undefined"!=typeof q.getBoundingClientRect&&(s=q.getBoundingClientRect()),l=Cb(v),g=d.clientTop||e.clientTop||0,p=d.clientLeft||e.clientLeft||0,r=l.pageYOffset||d.scrollTop,m=l.pageXOffset||d.scrollLeft,{
top:s.top+r-g,left:s.left+m-p
}):s)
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
var l=f(b),g=l.offset(),p=f.css(b,"top"),r=f.css(b,"left"),m={

},s={

},q,v;
("absolute"===e||"fixed"===e)&&-1<f.inArray("auto",[p,r])?(s=l.position(),q=s.top,v=s.left):(q=parseFloat(p)||0,v=parseFloat(r)||0);
f.isFunction(c)&&(c=c.call(b,d,g));
null!=
c.top&&(m.top=c.top-g.top+q);
null!=c.left&&(m.left=c.left-g.left+v);
"using"in c?c.using.call(b,m):l.css(m)
}
};
f.fn.extend({
position:function(){
if(this[0]){
var b=this[0],c=this.offsetParent(),d=this.offset(),e=rc.test(c[0].nodeName)?{
top:0,left:0
}:c.offset();
return d.top-=parseFloat(f.css(b,"marginTop"))||0,d.left-=parseFloat(f.css(b,"marginLeft"))||0,e.top+=parseFloat(f.css(c[0],"borderTopWidth"))||0,e.left+=parseFloat(f.css(c[0],"borderLeftWidth"))||0,{
top:d.top-e.top,left:d.left-e.left
}
}
},offsetParent:function(){
return this.map(function(){
for(var b=
this.offsetParent||C.body;
b&&!rc.test(b.nodeName)&&"static"===f.css(b,"position");
)b=b.offsetParent;
return b||C.body
})
}
});
f.each({
scrollLeft:"pageXOffset",scrollTop:"pageYOffset"
},function(b,d){
var e=/Y/.test(d);
f.fn[b]=function(l){
return f.access(this,function(b,l,g){
var p=Cb(b);
if(g===c)return p?d in p?p[d]:p.document.documentElement[l]:b[l];
p?p.scrollTo(e?f(p).scrollLeft():g,e?g:f(p).scrollTop()):b[l]=g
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
var p=arguments.length&&(e||"boolean"!=typeof l),r=e||(!0===l||!0===g?"margin":"border");
return f.access(this,function(d,e,l){
var g;
return f.isWindow(d)?d.document.documentElement["client"+b]:9===d.nodeType?(g=d.documentElement,Math.max(d.body["scroll"+b],g["scroll"+b],d.body["offset"+b],g["offset"+b],g["client"+b])):l===c?f.css(d,e,l,r):f.style(d,e,l,r)
},d,p?l:c,p,null)
}
})
});
b.jQuery=b.$=f;
"function"==typeof define&&define.amd&&define.amd.jQuery&&
define("jquery",[],function(){
return f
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
g++)if(e=c[g].e,c[g].m.length&&"object"===typeof c[g].m)for(var t=0,s=c[g].m.length;
t<s;
t++)if(d=c[g].m[t],""!==b.canPlayType(d)){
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
}catch(v){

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
var m="undefined"===typeof c.createGain?c.createGainNode():c.createGain();
m.gain.value=1;
m.connect(c.destination)
}var t=function(){
this._volume=1;
this._muted=!1;
this.usingWebAudio=d;
this.noAudio=e;
this._howls=[]
};
t.prototype={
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
!1===this._howls[c]._webAudio)for(var e=0;
e<this._howls[c]._audioNode.length;
e++)this._howls[c]._audioNode[e].muted=b
}
};
var s=new t,t=null;
if(!e)var t=new Audio,v={
mp3:!!t.canPlayType("audio/mpeg;
").replace(/^no$/,""),opus:!!t.canPlayType('audio/ogg;
 codecs="opus"').replace(/^no$/,""),ogg:!!t.canPlayType('audio/ogg;
 codecs="vorbis"').replace(/^no$/,""),wav:!!t.canPlayType('audio/wav;
 codecs="1"').replace(/^no$/,""),m4a:!!(t.canPlayType("audio/x-m4a;
")||t.canPlayType("audio/aac;
")).replace(/^no$/,
""),mp4:!!(t.canPlayType("audio/x-mp4;
")||t.canPlayType("audio/aac;
")).replace(/^no$/,""),weba:!!t.canPlayType('audio/webm;
 codecs="vorbis"').replace(/^no$/,"")
};
var q=function(b){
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
s._howls.push(this);
this.load()
};
q.prototype={
load:function(){
var d=this,g=null;
if(!e){
for(var r=0;
r<d._urls.length;
r++){
var m,q;
if(d._format)m=d._format;
else if(q=d._urls[r].toLowerCase().split("?")[0],m=
(m=q.match(/.+\.([^?]+)(\?|$)/))&&2<=m.length?m:q.match(/data\:audio\/([^?]+);
/))m=m[1];
else{
d.on("loaderror");
return
}if(v[m]){
g=d._urls[r];
break
}
}if(g){
d._src=g;
if(d._webAudio){
var t=g;
if(t in b)d._duration=b[t].duration,B(d);
else{
var D=new XMLHttpRequest;
D.open("GET",t,!0);
D.responseType="arraybuffer";
D.onload=function(){
c.decodeAudioData(D.response,function(c){
c&&(b[t]=c,B(d,c))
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
var J=new Audio;
d._audioNode.push(J);
J.src=g;
J._pos=0;
J.preload="auto";
J.volume=s._muted?0:d._volume*s.volume();
b[g]=d;
var I=function(){
d._duration=Math.ceil(10*J.duration)/10;
0===Object.getOwnPropertyNames(d._sprite).length&&(d._sprite={
_default:[0,1E3*d._duration]
});
d._loaded||(d._loaded=!0,d.on("load"));
d._autoplay&&d.play();
J.removeEventListener("canplaythrough",I,!1)
};
J.addEventListener("canplaythrough",I,!1);
J.load()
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
g._inactiveNode(function(m){
m._sprite=d;
var q=0<m._pos?m._pos:g._sprite[d][0]/1E3,v=g._sprite[d][1]/1E3-m._pos,t=!(!g._loop&&!g._sprite[d][2]),B="string"===typeof e?e:
Math.round(Date.now()*Math.random())+"",J,I={
id:B,sprite:d,loop:t
};
J=setTimeout(function(){
!g._webAudio&&t&&g.stop(I.id,I.timer).play(d,I.id);
g._webAudio&&!t&&(g._nodeById(I.id).paused=!0,g._nodeById(I.id)._pos=0);
!g._webAudio&&!t&&g.stop(I.id,I.timer);
g.on("end",B)
},1E3*v);
g._onendTimer.push(J);
I.timer=g._onendTimer[g._onendTimer.length-1];
if(g._webAudio){
J=g._sprite[d][0]/1E3;
var P=g._sprite[d][1]/1E3;
m.id=B;
m.paused=!1;
J=[t,J,P];
P=g._nodeById(B);
P.bufferSource=c.createBufferSource();
P.bufferSource.buffer=
b[g._src];
P.bufferSource.connect(P.panner);
P.bufferSource.loop=J[0];
J[0]&&(P.bufferSource.loopStart=J[1],P.bufferSource.loopEnd=J[1]+J[2]);
P.bufferSource.playbackRate.value=g._rate;
g._playStart=c.currentTime;
m.gain.value=g._volume;
"undefined"===typeof m.bufferSource.start?m.bufferSource.noteGrainOn(0,q,v):m.bufferSource.start(0,q,v)
}else if(4===m.readyState)m.id=B,m.currentTime=q,m.muted=s._muted,m.volume=g._volume*s.volume(),setTimeout(function(){
m.play()
},0);
else{
g._clearEndTimer(J);
var za=d,na=
e,sa=function(){
g.play(za,na);
m.removeEventListener("canplaythrough",sa,!1)
};
m.addEventListener("canplaythrough",sa,!1);
return g
}g.on("play");
"function"===typeof e&&e(B);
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
b*s.volume());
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
var m=e?g._nodeById(e):g._activeNode();
m&&(g._pos3d=[b,c,d],m.panner.setPosition(b,c,d))
}
}else return g._pos3d;
return g
},fade:function(b,c,d,
e,g){
var m=this,s=Math.abs(b-c),q=b>c?"down":"up",s=s/0.01,v=d/s;
if(!m._loaded)return m.on("load",function(){
m.fade(b,c,d,e,g)
}),m;
m.volume(b,g);
for(var t=1;
t<=s;
t++)(function(){
var b=Math.round(1E3*(m._volume+("up"===q?0.01:-0.01)*t))/1E3;
setTimeout(function(){
m.volume(b,g);
b===c&&e&&e()
},v*t)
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
b[d].connect(m);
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
c=s._howls.indexOf(this);
null!==c&&0<=c&&s._howls.splice(c,1);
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
Howler:s,Howl:q
}
});
"undefined"!==typeof exports&&(exports.Howler=s,exports.Howl=q);
window.Howler=s;
window.Howl=q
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
b[c]=b["ms"+e]=b["moz"+e]=b["webkit"+e]=b["o"+e]=d
},getVendorAttribute:function(b,c){
var d=c.charAt(0).toUpperCase()+c.substr(1);
return b[c]||b["ms"+d]||b["moz"+d]||b["webkit"+d]||b["o"+d]
},normalizeVendorAttribute:function(b,c){
var d=ig.getVendorAttribute(b,c);
!b[c]&&d&&(b[c]=d)
},getImagePixels:function(b,c,d,e,g){
var m=ig.$new("canvas");
m.width=b.width;
m.height=
b.height;
var r=m.getContext("2d");
ig.System.SCALE.CRISP(m,r);
var t=ig.getVendorAttribute(r,"backingStorePixelRatio")||1;
ig.normalizeVendorAttribute(r,"getImageDataHD");
var L=b.width/t,K=b.height/t;
m.width=Math.ceil(L);
m.height=Math.ceil(K);
r.drawImage(b,0,0,L,K);
return 1===t?r.getImageData(c,d,e,g):r.getImageDataHD(c,d,e,g)
},module:function(b){
if(ig._current)throw"Module '"+ig._current.name+"' defines nothing";
if(ig.modules[b]&&ig.modules[b].body)throw"Module '"+b+"' is already defined";
ig._current=
{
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
},log:function(){

},assert:function(){

},show:function(){

},mark:function(){

},_loadScript:function(b,c){
ig.modules[b]={
name:b,requires:[],
loaded:!1,body:null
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
for(var b=!1,c=0;
c<ig._loadQueue.length;
c++){
for(var d=ig._loadQueue[c],e=!0,g=0;
g<d.requires.length;
g++){
var m=d.requires[g];
ig.modules[m]?ig.modules[m].loaded||
(e=!1):(e=!1,ig._loadScript(m,d.name))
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
b.push(ig._loadQueue[c].name+" (requires: "+e.join(", ")+")")
}throw"Unresolved (or circular?) dependencies. Most likely there's a name/path mismatch for one of the listed modules or a previous syntax error prevents a module from loading:\n"+
b.join("\n");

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
ig.ua.winPhone=/Windows Phone/i.test(navigator.userAgent);
ig.ua.is_uiwebview=/(iPhone|iPod|iPad).*AppleWebKit(?!.*Safari)/i.test(navigator.userAgent);
ig.ua.is_safari_or_uiwebview=/(iPhone|iPod|iPad).*AppleWebKit/i.test(navigator.userAgent);
ig.ua.iOS=ig.ua.iPhone||ig.ua.iPad;
ig.ua.iOS6_tag=/OS 6_/i.test(navigator.userAgent);
ig.ua.iOS6=(ig.ua.iPhone||ig.ua.iPad)&&
ig.ua.iOS6_tag;
ig.ua.iOSgt5=ig.ua.iOS&&5<parseInt(navigator.appVersion.match(/OS (\d+)_(\d+)_?(\d+)?/)[1]);
ig.ua.HTCONE=/HTC_One/i.test(navigator.userAgent);
ig.ua.winPhone=/Windows Phone/i.test(navigator.userAgent);
ig.ua.Kindle=/Silk/i.test(navigator.userAgent);
ig.ua.touchDevice="ontouchstart"in b||b.navigator.msMaxTouchPoints;
ig.ua.mobile=ig.ua.iOS||ig.ua.android||ig.ua.iOS6||ig.ua.winPhone||ig.ua.Kindle||/mobile/i.test(navigator.userAgent)
},_initDOMReady:function(){
ig.modules["dom.ready"]?ig._execModules():
(ig._boot(),ig.modules["dom.ready"]={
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
var t=function(){
d[m]&&(b.requestAnimationFrame(t,g),e())
};
b.requestAnimationFrame(t,g);
return m
};
b.ig.clearAnimation=
function(b){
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
var t=function(b){
var c=this.prototype,d={

},e;
for(e in b)"function"==typeof b[e]&&"function"==typeof c[e]&&g.test(b[e])?(d[e]=c[e],c[e]=function(b,c){
return function(){
var e=this.parent;
this.parent=d[b];
var g=c.apply(this,arguments);
this.parent=e;
return g
}
}(e,b[e])):c[e]=
b[e]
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
}var q=this.prototype;
e=!0;
var B=new this;
e=!1;
for(var l in c)B[l]="function"==typeof c[l]&&"function"==typeof q[l]&&g.test(c[l])?function(b,c){
return function(){
var d=this.parent;
this.parent=q[b];
var e=c.apply(this,arguments);
this.parent=
d;
return e
}
}(l,c[l]):c[l];
d.prototype=B;
d.prototype.constructor=d;
d.extend=b.ig.Class.extend;
d.inject=t;
d.classId=B.classId=++m;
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
for(var m=g.getContext("2d"),t=m.getImageData(0,0,d,e),s=0;
s<e;
s++)for(var v=0;
v<d;
v++){
var q=4*(Math.floor(s/b)*this.width+Math.floor(v/b)),B=4*(s*d+v);
t.data[B]=c.data[q];
t.data[B+1]=c.data[q+1];
t.data[B+2]=c.data[q+2];
t.data[B+3]=c.data[q+3]
}m.putImageData(t,0,0);
this.data=g
},draw:function(b,c,d,e,g,m){
if(this.loaded){
var t=ig.system.scale;
g=(g?g:this.width)*t;
m=(m?m:this.height)*t;
ig.system.context.drawImage(this.data,
d?d*t:0,e?e*t:0,g,m,ig.system.getDrawPos(b),ig.system.getDrawPos(c),g,m);
ig.Image.drawCount++
}
},drawTile:function(b,c,d,e,g,m,t){
g=g?g:e;
if(this.loaded&&!(e>this.width||g>this.height)){
var s=ig.system.scale,v=Math.floor(e*s),q=Math.floor(g*s),B=m?-1:1,l=t?-1:1;
if(m||t)ig.system.context.save(),ig.system.context.scale(B,l);
ig.system.context.drawImage(this.data,Math.floor(d*e)%this.width*s,Math.floor(d*e/this.width)*g*s,v,q,ig.system.getDrawPos(b)*B-(m?v:0),ig.system.getDrawPos(c)*l-(t?q:0),v,q);
(m||
t)&&ig.system.context.restore();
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

ig.module("impact.sound-handler").defines(function(){
ig.SoundHandler=ig.Class.extend({
formats:{
ogg:".ogg",mp3:".mp3"
},jukebox:null,pausePosition:null,globalMute:!1,forceMuted:!1,muted:!1,bgmPlaying:!1,soundPlaying:!1,currentSoundPlaying:null,soundBuffer:[],voSoundLoaded:[],sfxSoundLoaded:[],SOUNDID:{

},storedVolume:{
music:1,sound:1
},voSoundsToLoad:[],SOUNDKEY:"carSound",sfxSoundsToLoad:[{
name:"staticSound",path:"media/audio/play/static"
},{
name:"openingSound",path:"media/audio/opening/opening"
},{
name:"kittyopeningSound",
path:"media/audio/opening/kittyopening"
},{
name:"correct",path:"media/audio/correct"
},{
name:"wrong",path:"media/audio/wrong"
},{
name:"page",path:"media/audio/page"
},{
name:"up",path:"media/audio/up"
},{
name:"down",path:"media/audio/down"
},{
name:"click",path:"media/audio/click"
},{
name:"tutorial",path:"media/audio/tutorial"
},{
name:"tile",path:"media/audio/tile"
},{
name:"tile2",path:"media/audio/tile2"
},{
name:"trail",path:"media/audio/trail"
}],debug:!1,soundPos:{
x:408,minX:262,maxX:408
},musicPos:{
x:408,minX:262,
maxX:408
},init:function(){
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
this.bgmPlaying&&(ig.ua.mobile?(this.pausePosition=this.jukebox.player.pause(),this.jukebox.player.setVolume(0.01)):(ig.music.pause(),ig.music.volume=0),this.bgmPlaying=!1)
},playBackgroundMusic:function(){
this.bgmPlaying||(ig.ua.mobile?this.pausePosition?this.jukebox.player.resume(this.pausePosition):
this.jukebox.player.play(this.jukebox.player.settings.spritemap.music.start,!0):ig.music.play(),this.bgmPlaying=!0)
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
},focusBlurMute:function(){
if(!this.forceMuted&&(this.mute(),null!=ig.game.getEntitiesByType(EntityPlainPause)[0]||void 0!=ig.game.getEntitiesByType(EntityPlainPause)[0]))this.pause=
ig.game.getEntitiesByType(EntityPlainPause)[0],this.pause.pauser()
},focusBlurUnmute:function(){
if(!this.forceMuted&&(this.unmute(),null!=ig.game.getEntitiesByType(EntityPlainPause)[0]||void 0!=ig.game.getEntitiesByType(EntityPlainPause)[0]))this.pause=ig.game.getEntitiesByType(EntityPlainPause)[0],this.pause.resume()
},setForceMuted:function(b){
this.forceMuted=b
},mute:function(){
this.muted||(this._muteSounds(),this.stopBackgroundMusic(),this.muted=!0)
},unmute:function(){
this.muted&&(this._unMuteSounds(),
this.playBackgroundMusic(),ig.soundHandler.loadSoundPositions(),this.muted=!1)
},setupWindowHandler:function(){
"true"===getQueryVariable("webview")?($(window).focus(function(){
ig.ua.mobile&&ig.game&&ig.game.resumeGame();
ig.soundHandler&&ig.soundHandler.focusBlurUnmute()
}),$(window).blur(function(){
ig.soundHandler&&ig.soundHandler.focusBlurMute()
})):(window.onfocus=function(){
ig.ua.mobile&&ig.game&&ig.game.resumeGame();
ig.soundHandler&&ig.soundHandler.focusBlurUnmute()
},window.onblur=function(){
ig.soundHandler&&
ig.soundHandler.focusBlurMute()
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
index++)(function(b){
this.voSoundLoaded.push(this[b])
}).bind(this,this.voSoundsToLoad[index].name),this.addSound(this.voSoundsToLoad[index].name,
this.voSoundsToLoad[index].path,function(b){
this.voSoundLoaded.push(this[b.name])
}.bind(this,this.voSoundsToLoad[index])),this[this.voSoundsToLoad[index].name].on("end",function(b){
b.isPlaying=!1;
this.soundBuffer.pop()
}.bind(this,this[this.voSoundsToLoad[index].name])),this[this.voSoundsToLoad[index].name].on("play",function(b){
b.isPlaying=!0
}.bind(this,this[this.voSoundsToLoad[index].name]))
},setupDesktopMusic:function(){
ig.music.add("media/audio/bg.*","background")
},setupJukebox:function(){
ig.ua.mobile&&
(this.jukebox=new ig.Jukebox)
},forceLoopBGM:function(){
if(!this.forceMuted&&this.bgmPlaying&&this.jukebox&&this.jukebox.player&&this.jukebox.player.settings.spritemap.music&&this.jukebox.player.settings.spritemap.music.loop){
if(0<=this.prevTime)if(this.jukebox.player.getCurrentTime()===this.prevTime){
if(this.silentCounter||(this.silentCounter=0),this.silentCounter++,this.jukebox.player.getCurrentTime()>=this.jukebox.player.settings.spritemap.music.end||this.silentCounter>0.0010*ig.soundHandler.jukebox.player.settings.timeout*
ig.system.fps)this.jukebox.player.pause(),this.jukebox.player.play(this.jukebox.player.settings.spritemap.music.start,!0),this.silentCounter=null
}else this.silentCounter=null;
this.prevTime=this.jukebox.player.getCurrentTime()
}
},setSoundVolume:function(){
var b=(this.soundPos.x-this.soundPos.minX)/(this.soundPos.maxX-this.soundPos.minX);
this.storedVolume.sound=b;
Howler.volume(b)
},setMusicVolume:function(){
var b=(this.musicPos.x-this.musicPos.minX)/(this.musicPos.maxX-this.musicPos.minX);
ig.ua.mobile?
(this.jukebox.player.setVolume(b),this.storedVolume.music=b):(ig.music.play(),this.storedVolume.music=b,ig.music.volume=b)
},adjustSound:function(){
var b=(this.soundPos.x-this.soundPos.minX)/(this.soundPos.maxX-this.soundPos.minX);
0.1>=b?(this._muteSounds(),this.muted=!0,this.setForceMuted(!0)):(this.setSoundVolume(1*b),this._unMuteSounds(),this.muted=!1,this.setForceMuted(!1))
},adjustMusic:function(){
var b=(this.musicPos.x-this.musicPos.minX)/(this.musicPos.maxX-this.musicPos.minX);
0.1>=b?this.stopBackgroundMusic():
(this.setMusicVolume(1*b),this.playBackgroundMusic(),this.setForceMuted(!1),this.muted=!1)
},saveSoundPositions:function(){
if(this.supports_local_storage()){
var b=""+this.SOUNDKEY,c=JSON.stringify({
soundPos:this.soundPos,musicPos:this.musicPos
});
ig.game.storage.isSet(b);
ig.game.storage.set(b,c)
}
},loadSoundPositions:function(){
if(this.supports_local_storage()){
var b=""+this.SOUNDKEY,c=ig.game.storage.get(b);
ig.game.storage.isSet(b)&&(b=JSON.parse(c),this.soundPos=b.soundPos,this.musicPos=b.musicPos)
}this.adjustSound((this.soundPos.x-
178)/184);
this.adjustMusic((this.musicPos.x-178)/184)
},supports_local_storage:function(){
try{
return localStorage.setItem("test","test"),localStorage.removeItem("test"),"localStorage"in window&&null!==window.localStorage
}catch(b){
return!1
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
}
var visProp=getHiddenProp();
if(visProp){
var evtname=visProp.replace(/[H|h]idden/,"")+"visibilitychange";
document.addEventListener(evtname,visChange)
}function visChange(){
isHidden()?ig.soundHandler&&ig.soundHandler.focusBlurMute():(ig.ua.mobile&&ig.game&&ig.game.resumeGame(),ig.soundHandler&&ig.soundHandler.focusBlurUnmute())
}ig.baked=!0;

ig.module("impact.impact").requires("dom.ready","impact.loader","impact.system","impact.input","impact.sound","impact.sound-handler").defines(function(){
ig.main=function(b,c,d,e,g,m,t){
ig.system=new ig.System(b,d,e,g,m||1);
ig.input=new ig.Input;
ig.soundManager=new ig.SoundManager;
ig.music=new ig.Music;
ig.ready=!0;
ig.soundHandler=new ig.SoundHandler;
(new (t||ig.Loader)(c,ig.resources)).load()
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
},trace:function(b,c,g,m,t,s){
var v={
collision:{
x:!1,y:!1,slope:!1
},pos:{
x:b,y:c
},tile:{
x:0,y:0
}
},q=Math.ceil(Math.max(Math.abs(g),Math.abs(m))/this.tilesize);
if(1<q)for(var B=g/q,l=m/q,p=0;
p<q&&(B||l)&&!(this._traceStep(v,
b,c,B,l,t,s,g,m,p),b=v.pos.x,c=v.pos.y,v.collision.x&&(g=B=0),v.collision.y&&(m=l=0),v.collision.slope);
p++);
else this._traceStep(v,b,c,g,m,t,s,g,m,0);
return v
},_traceStep:function(b,c,g,m,t,s,v,q,B,l){
b.pos.x+=m;
b.pos.y+=t;
var p=0;
if(m){
var r=0<m?s:0,O=0>m?this.tilesize:0,p=Math.max(Math.floor(g/this.tilesize),0),L=Math.min(Math.ceil((g+v)/this.tilesize),this.height);
m=Math.floor((b.pos.x+r)/this.tilesize);
var K=Math.floor((c+r)/this.tilesize);
if(0<l||m==K||0>K||K>=this.width)K=-1;
if(0<=m&&m<this.width)for(var D=
p;
D<L&&!(-1!=K&&(p=this.data[D][K],1<p&&p<=this.lastSlope&&this._checkTileDef(b,p,c,g,q,B,s,v,K,D)));
D++)if(p=this.data[D][m],1==p||p>this.lastSlope||1<p&&this._checkTileDef(b,p,c,g,q,B,s,v,m,D)){
if(1<p&&p<=this.lastSlope&&b.collision.slope)break;
b.collision.x=!0;
b.tile.x=p;
c=b.pos.x=m*this.tilesize-r+O;
q=0;
break
}
}if(t){
r=0<t?v:0;
t=0>t?this.tilesize:0;
p=Math.max(Math.floor(b.pos.x/this.tilesize),0);
O=Math.min(Math.ceil((b.pos.x+s)/this.tilesize),this.width);
D=Math.floor((b.pos.y+r)/this.tilesize);

L=Math.floor((g+r)/this.tilesize);
if(0<l||D==L||0>L||L>=this.height)L=-1;
if(0<=D&&D<this.height)for(m=p;
m<O&&!(-1!=L&&(p=this.data[L][m],1<p&&p<=this.lastSlope&&this._checkTileDef(b,p,c,g,q,B,s,v,m,L)));
m++)if(p=this.data[D][m],1==p||p>this.lastSlope||1<p&&this._checkTileDef(b,p,c,g,q,B,s,v,m,D)){
if(1<p&&p<=this.lastSlope&&b.collision.slope)break;
b.collision.y=!0;
b.tile.y=p;
b.pos.y=D*this.tilesize-r+t;
break
}
}
},_checkTileDef:function(b,c,g,m,t,s,v,q,B,l){
var p=this.tiledef[c];
if(!p)return!1;
c=(p[2]-
p[0])*this.tilesize;
var r=(p[3]-p[1])*this.tilesize,O=p[4];
v=g+t+(0>r?v:0)-(B+p[0])*this.tilesize;
q=m+s+(0<c?q:0)-(l+p[1])*this.tilesize;
if(0<c*q-r*v){
if(0>t*-r+s*c)return O;
B=Math.sqrt(c*c+r*r);
l=r/B;
B=-c/B;
var L=v*l+q*B,p=l*L,L=B*L;
if(p*p+L*L>=t*t+s*s)return O||0.5>c*(q-s)-r*(v-t);
b.pos.x=g+t-p;
b.pos.y=m+s-L;
b.collision.slope={
x:c,y:r,nx:l,ny:B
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
var g=d/this.tilesize/ig.system.scale+1,m=e/this.tilesize/ig.system.scale+1,t=b*this.chunkSize/ig.system.scale%this.tilesize,s=c*this.chunkSize/ig.system.scale%this.tilesize;
b=Math.floor(b*this.chunkSize/this.tilesize/ig.system.scale);
c=Math.floor(c*this.chunkSize/this.tilesize/ig.system.scale);
var v=ig.$new("canvas");
v.width=d;
v.height=e;
v.retinaResolutionEnabled=!1;
e=v.getContext("2d");
ig.System.scaleMode(v,e);
d=ig.system.context;

ig.system.context=e;
for(e=0;
e<g;
e++)for(var q=0;
q<m;
q++)if(e+b<this.width&&q+c<this.height){
var B=this.data[q+c][e+b];
B&&this.tiles.drawTile(e*this.tilesize-t,q*this.tilesize-s,B-1,this.tilesize)
}ig.system.context=d;
return v
},draw:function(){
this.tiles.loaded&&this.enabled&&(this.preRender?this.drawPreRendered():this.drawTiled())
},drawPreRendered:function(){
this.preRenderedChunks||this.preRenderMapToChunks();
var b=ig.system.getDrawPos(this.scroll.x),c=ig.system.getDrawPos(this.scroll.y);
if(this.repeat)var d=
this.width*this.tilesize*ig.system.scale,b=(b%d+d)%d,d=this.height*this.tilesize*ig.system.scale,c=(c%d+d)%d;
var d=Math.max(Math.floor(b/this.chunkSize),0),e=Math.max(Math.floor(c/this.chunkSize),0),g=Math.ceil((b+ig.system.realWidth)/this.chunkSize),m=Math.ceil((c+ig.system.realHeight)/this.chunkSize),t=this.preRenderedChunks[0].length,s=this.preRenderedChunks.length;
this.repeat||(g=Math.min(g,t),m=Math.min(m,s));
for(var v=0;
e<m;
e++){
for(var q=0,B=d;
B<g;
B++){
var l=this.preRenderedChunks[e%s][B%t],
p=-b+B*this.chunkSize-q,r=-c+e*this.chunkSize-v;
ig.system.context.drawImage(l,p,r);
ig.Image.drawCount++;
this.debugChunks&&(ig.system.context.strokeStyle="#f0f",ig.system.context.strokeRect(p,r,this.chunkSize,this.chunkSize));
this.repeat&&l.width<this.chunkSize&&p+l.width<ig.system.realWidth&&(q+=this.chunkSize-l.width,g++)
}this.repeat&&l.height<this.chunkSize&&r+l.height<ig.system.realHeight&&(v+=this.chunkSize-l.height,m++)
}
},drawTiled:function(){
for(var b=0,c=null,d=(this.scroll.x/this.tilesize).toInt(),
e=(this.scroll.y/this.tilesize).toInt(),g=this.scroll.x%this.tilesize,m=this.scroll.y%this.tilesize,t=-g-this.tilesize,g=ig.system.width+this.tilesize-g,s=ig.system.height+this.tilesize-m,v=-1,m=-m-this.tilesize;
m<s;
v++,m+=this.tilesize){
var q=v+e;
if(q>=this.height||0>q){
if(!this.repeat)continue;
q=(q%this.height+this.height)%this.height
}for(var B=-1,l=t;
l<g;
B++,l+=this.tilesize){
b=B+d;
if(b>=this.width||0>b){
if(!this.repeat)continue;
b=(b%this.width+this.width)%this.width
}if(b=this.data[q][b])(c=this.anims[b-
1])?c.draw(l,m):this.tiles.drawTile(l,m,b-1,this.tilesize)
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

},g=Math.floor(d.pos.y/this.cellSize),m=Math.floor((d.pos.x+d.size.x)/this.cellSize)+1,t=Math.floor((d.pos.y+d.size.y)/this.cellSize)+1,s=Math.floor(d.pos.x/this.cellSize);
s<m;
s++)for(var v=g;
v<t;
v++)if(b[s])if(b[s][v]){
for(var q=b[s][v],B=0;
B<q.length;
B++)d.touches(q[B])&&!e[q[B].id]&&(e[q[B].id]=!0,ig.Entity.checkPair(d,q[B]));
q.push(d)
}else b[s][v]=[d];
else b[s]={

},b[s][v]=[d]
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
bg:new ig.Image("media/graphics/sprites/goBG.png"),splashcar:new ig.Image("media/graphics/sprites/splashcar.png"),clam:new ig.Image("media/graphics/sprites/clam.png"),hand1:new ig.Image("media/graphics/sprites/hand1.png"),hand2:new ig.Image("media/graphics/sprites/hand2.png"),bgGear:new ig.Image("media/graphics/sprites/bgGear.png"),beltTeeth:new ig.Image("media/graphics/sprites/homeBelt.png"),
beltGear:new ig.Image("media/graphics/sprites/homeGear.png"),rot:0,rot2:0,tweenTimer:new ig.Timer,tweenTime:6,teeth:{
x:0
},init:function(b,c){
this.parent(b,c);
this.handL={
which:0,clam:!1,x1:74+this.hand1.width/2,y1:168+this.hand1.width/2,x2:0,y2:0,x3:0,y3:0,rot1:0,ang1:0,rot2:380,ang2:0,rot3:380,ang3:0,rot4:310,ang4:0
};
this.handR={
which:0,clam:!1,x1:570,y1:167,x2:0,y2:0,x3:0,y3:0,rot1:0,ang1:0,rot2:160,ang2:0,rot3:380,ang3:160,rot4:320,ang4:0
};
this.handL.which=Math.floor(100*Math.random());
this.handR.which=
Math.floor(100*Math.random());
this.handL.tween1=Boolean(Math.floor(2*Math.random()))?380:340;
this.handL.tween2=Boolean(Math.floor(2*Math.random()))?340:270;
this.handL.tween3=Boolean(Math.floor(2*Math.random()))?380:320;
this.handR.tween1=Boolean(Math.floor(2*Math.random()))?160:190;
this.handR.tween2=Boolean(Math.floor(2*Math.random()))?160:270;
this.handR.tween3=Boolean(Math.floor(2*Math.random()))?380:320;
var d=ig.system.context;
this.texter={

};
this.texter.text=d.font;
this.texter.fill=d.fillStyle;
ig.ua.mobile&&
_SETTINGS.Ad.Mobile.Preroll.Enabled&&MobileAdInGamePreroll.Initialize()
},drawer:function(b,c,d,e,g,m,t,s,v,q,B){
q=q||0;
B=B||0;
null==m&&(m=1);
null==t&&(t=1);
null==s&&(s=1);
var l=ig.system.context;
l.save();
l.translate(e,g);
null!=v&&l.rotate(2*Math.PI/360*v);
l.scale(m,t);
l.globalAlpha=s;
d*=b.width/c;
e=b.width/c;
g=b.height;
c=b.width/c*m;
t*=b.height;
0<e&&0<g&&(0<c&&0<t)&&l.drawImage(b.data,d,0,e,g,q,B,c,t);
l.restore()
},textSet:function(b,c){
var d=ig.system.context;
d.save();
d.font=b+"px tex";
d.fillStyle=
c;
d.shadowBlur=10;
d.shadowColor=c
},textDraw:function(b,c,d){
var e=ig.system.context;
e.fillText(b,c,d);
e.restore();
e.font=this.texter.text;
e.fillStyle=this.texter.fill;
e.shadowBlur=this.texter.shadowBlur;
e.shadowColor=this.shadowColor
},end:function(){
this.parent();
var b=0<=document.URL.indexOf("localhost")?500:3E3;
window.setTimeout("ig.system.setGame(MyGame)",b)
},setupCustomAnimation:function(){
this.customAnim=new ig.Animation(this.customAnim,0.05,[0,1,2,3,4,5]);
this.customAnim.currentFrame=0;
ig.loadingScreen=
this;
ig.loadingScreen.animationTimer=window.setInterval("ig.loadingScreen.animate()",100)
},animate:function(){
this.customAnim.currentFrame<this.customAnim.sequence.length?this.customAnim.currentFrame++:this.customAnim.currentFrame=0;
this.customAnim.gotoFrame(this.customAnim.currentFrame)
},simpleTweener:function(b,c,d){
if(b>c)return b-=d,b<c&&(b=c),b;
if(b<c)return b+=d,b>c&&(b=c),b;
if(b==c)return b
},carTween:function(b,c,d,e){
c=e?3:0;
if(b>c)return b-=d,b<c&&(b=c),b;
if(b<c)return b+=d,b>c&&(b=c),b;

if(b==c)return b
},draw:function(){
this._drawStatus+=(this.status-this._drawStatus)/5;
this.rot=(this.rot+1)%360;
this.rot2=(this.rot2+1)%360;
ig.system.context.fillStyle="#000";
ig.system.context.fillRect(0,0,ig.system.width,ig.system.height);
var b=ig.system.context;
this.bg.draw(0,0);
this.tweenTimer=(this.tweenTimer+2)%7;
this.tweenTimer>this.tweenTime&&(this.handL.which=Math.floor(100*Math.random()),this.handR.which=Math.floor(100*Math.random()),this.handL.tween1=Boolean(Math.floor(2*Math.random()))?
380:340,this.handL.tween2=Boolean(Math.floor(2*Math.random()))?340:270,this.handL.tween3=Boolean(Math.floor(2*Math.random()))?380:320,this.handR.tween1=Boolean(Math.floor(2*Math.random()))?160:190,this.handR.tween2=Boolean(Math.floor(2*Math.random()))?160:270,this.handR.tween3=Boolean(Math.floor(2*Math.random()))?380:320);
this.handL.rot2=this.simpleTweener(this.handL.rot2,this.handL.tween1,4);
this.handL.rot3=this.simpleTweener(this.handL.rot3,this.handL.tween2,5);
this.handL.rot4=this.simpleTweener(this.handL.rot4,
this.handL.tween3,4);
this.handR.rot2=this.simpleTweener(this.handR.rot2,this.handR.tween1,4);
this.handR.rot3=this.simpleTweener(this.handR.rot3,this.handR.tween2,4);
this.handR.rot4=this.simpleTweener(this.handR.rot4,this.handR.tween3,4);
this.teeth.x=(this.teeth.x+1)%17;
this.drawer(this.bgGear,1,0,-15+this.bgGear.width/2,20+this.bgGear.height/2,0.8,0.8,1,360-this.rot2,-(0.8*(this.bgGear.width/2)),-(0.8*(this.bgGear.height/2)));
this.drawer(this.bgGear,1,0,600+this.bgGear.width/2,70+this.bgGear.height/
2,0.85,0.85,1,360-this.rot2,-(0.85*(this.bgGear.width/2)),-(0.85*(this.bgGear.height/2)));
this.drawer(this.bgGear,1,0,585+this.bgGear.width/2,95+this.bgGear.height/2,0.7,0.7,1,360-this.rot2,-(0.7*(this.bgGear.width/2)),-(0.7*(this.bgGear.height/2)));
this.drawer(this.bgGear,1,0,30+this.bgGear.width/2,390+this.bgGear.height/2,1,1,1,360-this.rot2,-(1*(this.bgGear.width/2)),-(1*(this.bgGear.height/2)));
this.drawer(this.bgGear,1,0,220+this.bgGear.width/2,30+this.bgGear.height/2,0.85,0.85,1,360-this.rot2,
-(0.85*(this.bgGear.width/2)),-(0.85*(this.bgGear.height/2)));
this.drawer(this.bgGear,1,0,230+this.bgGear.width/2,10+this.bgGear.height/2,0.7,0.7,1,360-this.rot2,-(0.7*(this.bgGear.width/2)),-(0.7*(this.bgGear.height/2)));
this.drawer(this.bgGear,1,0,270+this.bgGear.width/2,370+this.bgGear.height/2,0.9,0.9,1,360-this.rot2,-(0.9*(this.bgGear.width/2)),-(0.9*(this.bgGear.height/2)));
this.handL.ang2=2*Math.PI/360*(360-this.handL.rot2);
this.handL.ang3=2*Math.PI/360*(360-this.handL.rot3);
this.handL.ang4=
2*Math.PI/360*(360-this.handL.rot4-this.handL.rot3);
this.drawer(this.hand1,1,0,this.handL.x1,this.handL.y1,1,1,1,360-this.handL.rot2,-10,-13);
this.handL.x2=this.handL.x1+Math.cos(this.handL.ang2)*(this.hand1.width-10);
this.handL.y2=this.handL.y1+Math.sin(this.handL.ang2)*(this.hand1.width-10);
this.drawer(this.hand2,1,0,this.handL.x2,this.handL.y2,1,1,1,360-this.handL.rot3,-5,-5);
this.handL.ang3=2*Math.PI/360*(360-this.handL.rot3);
this.handL.x3=this.handL.x2+Math.cos(this.handL.ang3)*(this.hand2.width-
4);
this.handL.y3=this.handL.y2+Math.sin(this.handL.ang3)*(this.hand2.width-5);
this.drawer(this.clam,2,this.handL.clam?0:1,this.handL.x3,this.handL.y3,1,1,1,360-this.handL.rot3-this.handL.rot4,-4,-22);
this.handR.ang2=2*Math.PI/360*(360-this.handR.rot2);
this.handR.ang3=2*Math.PI/360*(360-this.handR.rot3);
this.handR.ang4=2*Math.PI/360*(360-this.handR.rot4-this.handR.rot3);
this.drawer(this.hand1,1,0,this.handR.x1,this.handR.y1,1,1,1,360-this.handR.rot2,-10,-13);
this.handR.x2=this.handR.x1+Math.cos(this.handR.ang2)*
(this.hand1.width-10);
this.handR.y2=this.handR.y1+Math.sin(this.handR.ang2)*(this.hand1.width-10);
this.drawer(this.hand2,1,0,this.handR.x2,this.handR.y2,1,1,1,360-this.handR.rot3,-5,-5);
this.handR.ang3=2*Math.PI/360*(360-this.handR.rot3);
this.handR.x3=this.handR.x2+Math.cos(this.handR.ang3)*(this.hand2.width-4);
this.handR.y3=this.handR.y2+Math.sin(this.handR.ang3)*(this.hand2.width-5);
this.drawer(this.clam,2,this.handR.clam?0:1,this.handR.x3,this.handR.y3,1,1,1,360-this.handR.rot3-this.handR.rot4,
-4,-22);
this.drawer(this.splashcar,1,0,312-this.splashcar.width/2,Math.floor(2*Math.random())+190-50-8,0.95,0.95,1);
this.drawer(this.beltGear,1,0,440-this.beltGear.width/2,this.beltGear.height/2+335-15,1,1,1,360-this.rot,-(this.beltGear.width/2),-(this.beltGear.height/2));
this.drawer(this.beltGear,1,0,320-this.beltGear.width/2,this.beltGear.height/2+335-15,1,1,1,360-this.rot,-(this.beltGear.width/2),-(this.beltGear.height/2));
this.drawer(this.beltGear,1,0,560-this.beltGear.width/2,this.beltGear.height/
2+335-15,1,1,1,360-this.rot,-(this.beltGear.width/2),-(this.beltGear.height/2));
this.drawer(this.beltGear,1,0,200-this.beltGear.width/2,this.beltGear.height/2+335-15,1,1,1,360-this.rot,-(this.beltGear.width/2),-(this.beltGear.height/2));
this.drawer(this.beltGear,1,0,80-this.beltGear.width/2,this.beltGear.height/2+335-15,1,1,1,360-this.rot,-(this.beltGear.width/2),-(this.beltGear.height/2));
this.drawer(this.beltTeeth,1,0,-50-this.teeth.x,295);
this.textSet(70,"white");
this.textDraw(Math.floor(100*(this.status/
1))+"%",320-b.measureText(Math.floor(100*(this.status/1))+"%").width/2,245)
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

},t={

},s=0,v=!1,q=!1,B=!1;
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
B=b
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
q=!0;
v=new ig.Timer;
for(var d in c)this.initEnd(d,c,m);
for(d in m)this.initStart(d,m,b,g),this.initDelta(d,t,b,m)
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
if(!q)return!1;
if(this.delay){
if(v.delta()<this.delay)return;
this.delay=0;
v.reset()
}if(this.paused||this.complete)return!1;
var c=(v.delta()+s)/this.duration,c=1<c?1:c,d=this.easing(c);
for(property in t)this.propUpdate(property,b,g,t,d);
if(1<=c){
if(0==this.loopNum||
!this.loop){
this.complete=!0;
if(this.onComplete)this.onComplete();
B&&B.start();
return!1
}if(this.loop==ig.Tween.Loop.Revert){
for(property in g)this.propSet(property,g,b);
s=0;
v.reset();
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
for(property in m)this.initDelta(property,t,b,m);
s=0;
v.reset();
-1!=this.loopNum&&this.loopNum--
}
}
};
this.pause=function(){
this.paused=!0;
s+=v.delta()
};
this.resume=function(){
this.paused=
!1;
v.reset()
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
ig.module("plugins.jukebox").defines(function(){
ig.Jukebox=ig.Class.extend({
init:function(){
this.player=new jukebox.Player({
resources:["media/audio/bg.mp3","media/audio/bg.ogg"],autoplay:!1,spritemap:{
music:{
start:0,end:2.69,loop:!0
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
},setScale:function(b,c,d){
var e=this.size.x,g=this.size.y;
this.scale.x=b||this.scale.x;
this.scale.y=c||this.scale.y;
this._scale.x=this.scale.x/ig.system.scale;
this._scale.y=this.scale.y/ig.system.scale;
this.offset.x=this._offset.x*this._scale.x;
this.offset.y=this._offset.y*this._scale.y;
this.size.x=this._size.x*this._scale.x;
this.size.y=this._size.y*this._scale.y;
null==
d&&(this.pos.x+=(e-this.size.x)/2,this.pos.y+=(g-this.size.y)/2)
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
var m=window.innerHeight/mobileHeight,t=window.innerWidth/mobileWidth;
$("#"+g.id).css("left",this.pos.x*t);
$("#"+g.id).css("top",this.pos.y*m);
$("#"+g.id).css("width",this.size.x*t);
$("#"+g.id).css("height",this.size.y*m)
}else m=w/2-destW/2,t=h/2-destH/2,console.log(m,t),$("#"+g.id).css("left",m+this.pos.x*multiplier),$("#"+g.id).css("top",t+this.pos.y*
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
var g=ig.$new("div");
g.id=b;
document.body.appendChild(g);
$("#"+g.id).css("float","left");
$("#"+g.id).css("position","absolute");
if(ig.ua.mobile){
var m=window.innerHeight/mobileHeight,t=window.innerWidth/
mobileWidth;
$("#"+g.id).css("left",this.pos.x*t);
$("#"+g.id).css("top",this.pos.y*m);
$("#"+g.id).css("width",this.size.x*t);
$("#"+g.id).css("height",this.size.y*m)
}else m=w/2-destW/2,t=h/2-destH/2,console.log(m,t),$("#"+g.id).css("left",m+this.pos.x*multiplier),$("#"+g.id).css("top",t+this.pos.y*multiplier),$("#"+g.id).css("width",this.size.x*multiplier),$("#"+g.id).css("height",this.size.y*multiplier);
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
gravityFactor:0,logo:new ig.AnimationSheet("media/graphics/sprites/btn_more_games.png",64,66),size:{
x:64,y:66
},zIndex:40,init:function(b,c,d){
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
},createClickableOutboundLayer:function(b,c,d,e){
var g=ig.$new("div");
g.id=b;
document.body.appendChild(g);
$("#"+g.id).css("float","left");
$("#"+g.id).css("position","absolute");
if(ig.ua.mobile){
var m=window.innerHeight/mobileHeight,t=window.innerWidth/mobileWidth;
$("#"+g.id).css("left",this.pos.x*t);
$("#"+g.id).css("top",this.pos.y*m);
$("#"+g.id).css("width",this.size.x*t);
$("#"+g.id).css("height",this.size.y*m)
}else m=document.getElementById("game").offsetLeft,
t=document.getElementById("game").offsetTop,$("#"+g.id).css("left",m+this.pos.x*multiplier),$("#"+g.id).css("top",t+this.pos.y*multiplier),$("#"+g.id).css("width",this.size.x*multiplier),$("#"+g.id).css("height",this.size.y*multiplier);
e?$("#"+g.id).html("<a target='_blank' href='"+c+"'><img style='width:100%;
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
},createClickableOutboundLayer:function(b,c,d,e){
var g=ig.$new("div");
g.id=b;
document.body.appendChild(g);
$("#"+g.id).css("float","left");
$("#"+g.id).css("width",this.size.x*multiplier);
$("#"+g.id).css("height",this.size.y*multiplier);
$("#"+g.id).css("position","absolute");
var m=w/2-destW/2,t=h/
2-destH/2;
w==mobileWidth?($("#"+g.id).css("left",this.pos.x),$("#"+g.id).css("top",this.pos.y)):($("#"+g.id).css("left",m+this.pos.x*multiplier),$("#"+g.id).css("top",t+this.pos.y*multiplier));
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

ig.module("game.entities.plain").requires("impact.entity").defines(function(){
EntityPlain=ig.Entity.extend({
brand0:{

},brand1:{

},brand2:{

},brand3:{

},brand4:{

},base0:new ig.Image("media/graphics/sprites/base0.png"),base1:new ig.Image("media/graphics/sprites/base1.png"),base2:new ig.Image("media/graphics/sprites/base2.png"),base3:new ig.Image("media/graphics/sprites/base3.png"),base4:new ig.Image("media/graphics/sprites/base4.png"),doorL0:new ig.Image("media/graphics/sprites/doorL0.png"),doorL1:new ig.Image("media/graphics/sprites/doorL1.png"),
doorL2:new ig.Image("media/graphics/sprites/doorL2.png"),doorL3:new ig.Image("media/graphics/sprites/doorL3.png"),doorL4:new ig.Image("media/graphics/sprites/doorL4.png"),doorR1:new ig.Image("media/graphics/sprites/doorR1.png"),doorR2:new ig.Image("media/graphics/sprites/doorR2.png"),tire0:new ig.Image("media/graphics/sprites/tire0.png"),tire1:new ig.Image("media/graphics/sprites/tire1.png"),tire2:new ig.Image("media/graphics/sprites/tire2.png"),tire3:new ig.Image("media/graphics/sprites/tire3.png"),
tire4:new ig.Image("media/graphics/sprites/tire4.png"),windowL0:new ig.Image("media/graphics/sprites/windowL0.png"),windowL1:new ig.Image("media/graphics/sprites/windowL1.png"),windowL2:new ig.Image("media/graphics/sprites/windowL2.png"),windowL3:new ig.Image("media/graphics/sprites/windowL3.png"),windowL4:new ig.Image("media/graphics/sprites/windowL4.png"),windowR0:new ig.Image("media/graphics/sprites/windowR0.png"),windowR1:new ig.Image("media/graphics/sprites/windowR1.png"),windowR2:new ig.Image("media/graphics/sprites/windowR2.png"),
windowM2:new ig.Image("media/graphics/sprites/windowM2.png"),parts:"doorL doorR tireL tireR windowL windowR windowM".split(" "),im:"doorL doorR tire tire windowL windowR windowM".split(" "),tFrame:[5,5,5,5,1,1,1],tweened:!1,init:function(b,c,d){
this.parent(b,c,d);
this.brand0={
doorL:{
give:!0,x:57,y:8
},doorR:{
give:!1,x:0,y:0
},tireL:{
give:!0,x:10,y:72
},tireR:{
give:!0,x:128,y:72
},windowL:{
give:!0,x:65,y:11
},windowM:{
give:!1,x:0,y:0
},windowR:{
give:!0,x:106,y:13
}
};
this.brand1={
doorL:{
give:!0,x:70,y:7
},
doorR:{
give:!0,x:122,y:9
},tireL:{
give:!0,x:27,y:67
},tireR:{
give:!0,x:171,y:66
},windowL:{
give:!0,x:89,y:8
},windowM:{
give:!1,x:0,y:0
},windowR:{
give:!0,x:127,y:11
}
};
this.brand2={
doorL:{
give:!0,x:62,y:15
},doorR:{
give:!0,x:112,y:14
},tireL:{
give:!0,x:21,y:81
},tireR:{
give:!0,x:142,y:81
},windowL:{
give:!0,x:70,y:18
},windowM:{
give:!0,x:119,y:16
},windowR:{
give:!0,x:159,y:13
}
};
this.brand3={
doorL:{
give:!0,x:76,y:7
},doorR:{
give:!1,x:0,y:0
},tireL:{
give:!0,x:23,y:70
},tireR:{
give:!0,x:157,y:70
},windowL:{
give:!0,x:86,
y:12
},windowM:{
give:!1,x:0,y:0
},windowR:{
give:!1,x:0,y:0
}
};
this.brand4={
doorL:{
give:!0,x:87,y:24
},doorR:{
give:!1,x:0,y:0
},tireL:{
give:!0,x:28,y:58
},tireR:{
give:!0,x:164,y:58
},windowL:{
give:!0,x:97,y:7
},windowM:{
give:!1,x:0,y:0
},windowR:{
give:!1,x:0,y:0
}
}
},ready:function(){
this.main=ig.game.getEntitiesByType(EntityPlainGame)[0];
this.item=ig.game.getEntitiesByType(EntityPlainItem);
this.pointer=ig.game.getEntitiesByType(EntityPointer)[0];
this.car=ig.game.getEntitiesByType(EntityPlainCar);
this.mark=ig.game.getEntitiesByType(EntityPlainMark)[0];

this.light=ig.game.getEntitiesByType(EntityPlainLight)[0];
this.pause=ig.game.getEntitiesByType(EntityPlainPause)[0];
this.pauseBut=ig.game.getEntitiesByType(EntityPlainPauseBut);
this.tut=ig.game.getEntitiesByType(EntityPlainTut)[0]
},drawer:function(b,c,d,e,g,m,t,s,v,q,B){
q=q||0;
B=B||0;
var l=ig.system.context;
null==m||null==t||null==s||null==v?(d*=b.width/c,s=b.width/c,v=b.height,c=b.width/c,t=b.height,0<s&&0<v&&(0<c&&0<t)&&l.drawImage(b.data,d,0,s,v,e,g,c,t)):(null==m&&(m=1),null==t&&(t=1),null==s&&
(s=1),l.translate(e,g),null!=v&&l.rotate(2*Math.PI/360*v),l.scale(m,t),l.globalAlpha=s,d*=b.width/c,e=0,s=b.width/c,v=b.height,g=q,c=b.width/c*Math.abs(m),t=b.height*Math.abs(t),0<s&&0<v&&(0<c&&0<t)&&l.drawImage(b.data,d,e,s,v,g,B,c,t),l.setTransform(1,0,0,1,0,0))
},checkObjectForNull:function(b){
return null==b||void 0==b?!0:!1
},checkNull:function(b){
return null==b||void 0==b?!0:!1
},textSet:function(b,c){
var d=ig.system.context;
d.font=b+"px tex";
d.fillStyle=c;
d.shadowBlur=10;
d.shadowColor=c;
d.save()
},
textSet2:function(b,c){
var d=ig.system.context;
d.font=b+"px tex";
d.fillStyle=c;
d.save()
},textDraw:function(b,c,d){
var e=ig.system.context;
e.fillText(b,c,d);
e.restore();
e.font=ig.game.texter.text;
e.fillStyle=ig.game.texter.fill;
e.shadowBlur=ig.game.texter.shadowBlur;
e.shadowColor=ig.game.texter.shadowColor
},shuffleArray:function(b){
for(var c=b.length,d,e;
0<c;
)e=Math.floor(Math.random()*c),c--,d=b[c],b[c]=b[e],b[e]=d;
return b
},getScore:function(b){
if(!this.checkNull(ig.game.storage)&&this.supports_local_storage())switch(b){
case "tut":if(ig.game.storage.isSet(ig.game.tutKey)&&
void 0!=ig.game.storage.get(ig.game.tutKey))ig.game.showTut=ig.game.storage.get(ig.game.tutKey);
else return!1
}else return!1
},getTodaysDate:function(){
this.date=new Date;
return this.date.getDate()+":"+(this.date.getMonth()+1)+":"+this.date.getFullYear()
},setScore:function(b){
if(!this.checkNull(ig.game.storage)&&this.supports_local_storage())switch(b){
case "tut":ig.game.storage.set(ig.game.tutKey,ig.game.showTut)
}
},supports_local_storage:function(){
try{
return localStorage.setItem("test","test"),localStorage.removeItem("test"),
"localStorage"in window&&null!==window.localStorage
}catch(b){
return!1
}
},clicked:function(){
this.click=!0;
this.release=!1
},released:function(){
this.click=!1;
this.release=!0
}
})
});
ig.baked=!0;

ig.module("game.entities.plain-week-but").requires("game.entities.plain").defines(function(){
EntityPlainWeekBut=EntityPlain.extend({
gravityFactor:0,type:ig.Entity.TYPE.B,size:{
x:316,y:104
},zIndex:100,textSize:26,name:"plain-house",scene:0,alpha:1,sc:0.95,oriSc:0,animSheet:new ig.AnimationSheet("media/graphics/sprites/week.png",316,104),init:function(b,c,d){
ig.global.wm||(b=320-this.size.x/2,this.targY=c,this.parent(b,c+100,d),this.addAnim("idle",1,[0],!0),this.currentAnim=this.anims.idle,this.setScale(this.sc,
this.sc))
},clicked:function(){
ig.soundHandler.playSound(ig.soundHandler.SOUNDID.up)
},clicking:function(){
this.setScale(0.9,0.9)
},released:function(){
ig.soundHandler.playSound(ig.soundHandler.SOUNDID.down);
ig.game.director.jumpTo(LevelResult)
},update:function(){
this.parent();
this.pointer.hoveringItem==this&&this.setScale(1,1)
},idle:function(){
this.setScale(this.sc,this.sc)
},ready:function(){
this.parent();
this.tween({
pos:{
y:this.targY-20
}
},0.4,{
onComplete:function(){
this.tween({
pos:{
y:this.targY
}
},
0.3,{
onComplete:function(){

}.bind(this),easing:ig.Tween.Easing.Back.EaseOut
}).start()
}.bind(this),easing:ig.Tween.Easing.Back.EaseOut
}).start()
},draw:function(){
var b=ig.system.context;
this.parent();
this.textSet2(23,"#04ffd3");
this.textDraw("WEEKLY RESULTS",320-b.measureText("WEEKLY RESULTS").width/2+20,this.pos.y+this.size.y/2+11.5-2)
}
})
});
ig.baked=!0;

ig.module("game.entities.plain-header").requires("game.entities.plain").defines(function(){
EntityPlainHeader=EntityPlain.extend({
gravityFactor:0,type:ig.Entity.TYPE.B,size:{
x:640,y:110
},zIndex:100,textSize:[33,13],name:"plain-house",scene:0,alpha:1,sc:1,rot:0,oriSc:0,textY:[56,80],gear:new ig.Image("media/graphics/sprites/settings-button.png"),animSheet:new ig.AnimationSheet("media/graphics/sprites/header.png",640,110),init:function(b,c,d){
ig.global.wm||(this.targY=c,this.parent(b,c-100,d),this.addAnim("idle",
1,[0],!0),this.currentAnim=this.anims.idle,this.texts=["CONGRATULATIONS","YOU HAVE COMPLETED YOUR TRAINING FOR TODAY"])
},update:function(){
this.parent();
this.rot=(this.rot+2)%360
},ready:function(){
this.parent();
this.tween({
pos:{
y:this.targY+10
}
},0.4,{
onComplete:function(){
this.tween({
pos:{
y:this.targY
}
},0.3,{
onComplete:function(){

}.bind(this),easing:ig.Tween.Easing.Back.EaseOut
}).start()
}.bind(this),easing:ig.Tween.Easing.Back.EaseOut
}).start()
},draw:function(){
var b=ig.system.context;
this.parent();

for(var c=0;
c<this.texts.length;
c++)this.textSet2(this.textSize[c],"white"),0==c&&(this.drawer(this.gear,1,0,320-b.measureText(this.texts[0]).width/2-this.gear.width/2,this.pos.y+22+this.gear.height/2,1,1,1,360-this.rot,-(this.gear.width/2),-(this.gear.height/2)),this.drawer(this.gear,1,0,320+b.measureText(this.texts[0]).width/2+this.gear.width/2,this.pos.y+22+this.gear.height/2,1,1,1,360-this.rot,-(this.gear.width/2),-(this.gear.height/2))),this.textDraw(this.texts[c],320-b.measureText(this.texts[c]).width/
2,this.pos.y+this.textY[c])
}
})
});
ig.baked=!0;

ig.module("game.entities.plain-score").requires("game.entities.plain").defines(function(){
EntityPlainScore=EntityPlain.extend({
gravityFactor:0,type:ig.Entity.TYPE.B,size:{
x:305,y:217
},zIndex:20,textSize:26,name:"plain-house",big:!1,y1:165,y2:320,scene:0,alpha:1,sc1:0,sc2:0,oriSc:0,init:function(b,c,d){
ig.global.wm||(this.texts=["YOUR SCORE",d.score],this.parent(b,c,d),ig.soundHandler.playSound(ig.soundHandler.SOUNDID.tutorial),this.tween({
sc1:29,sc2:190
},0.4,{
onComplete:function(){
this.tweener()
}.bind(this),
easing:ig.Tween.Easing.Back.EaseOut
}).start())
},update:function(){
this.parent()
},tweener:function(){
this.big=!this.big;
this.tween({
sc2:this.big?190:208,y2:this.big?320:325
},0.4,{
onComplete:function(){
this.tweener()
}.bind(this),easing:ig.Tween.Easing.Back.EaseOut
}).start()
},ready:function(){

},draw:function(){
var b=ig.system.context;
this.parent();
this.textSet2(this.sc1,"rgba(255, 255, 255, 1)");
this.textDraw(this.texts[0],320-b.measureText(this.texts[0]).width/2,this.pos.y+this.y1);
this.textSet(this.sc2,
"rgba(255, 255, 255, 1)");
this.textDraw(this.texts[1],320-b.measureText(this.texts[1]).width/2,this.pos.y+this.y2)
}
})
});
ig.baked=!0;

ig.module("game.entities.plain-car").requires("game.entities.plain").defines(function(){
EntityPlainCar=EntityPlain.extend({
gravityFactor:0,type:ig.Entity.TYPE.B,size:{
x:1,y:1
},zIndex:91,textSize:26,name:"plain-car",scene:0,alp:1,scX:1,scY:1,oriSc:0,moveSide:!1,moveCenter:!1,which:0,colour:0,center:{
x:310,y:180
},doorL:{

},doorR:{

},tireL:{

},tireR:{

},windowL:{

},windowM:{

},windowR:{

},posY:[8,12,5,8,16],chooser:[],choices:[],hold:{
x:0,y:0
},partId:0,partName:0,basket:{
partId:[],partName:[],colour:[],which:[],
correct:[]
},im2:{

},colours:[0,1,2,3,4],itemNum:[1,2,3,4,5],seq:[0,1,2,3,4,5],num:[],genSource:{

},choice0:{

},choice1:{

},choice2:{

},choice3:{

},choice4:{

},choice5:{

},drawGlue:!1,glue:{
x:0,y:0,which:0,partId:0,partName:0,colour:0
},base:[],c:{

},init:function(b,c,d){
ig.global.wm||(this.parent(b,c,d),this.base=[this.base0,this.base1,this.base2,this.base3,this.base4],this.reGenQues())
},update:function(){
!0!=this.light.paused&&(this.parent(),!0==this.moveCenter&&this.pos.x>this.posX?this.pos.x-=4:!1!=this.moveCenter&&
(this.moveCenter=!1,this.pos.x=this.posX),!0==this.moveSide&&-300<this.pos.x?this.pos.x-=4:!1!=this.moveSide&&(this.moveSide=!1))
},tweener:function(b,c,d,e,g){
this.tween({
pos:{
x:b,y:c
},alp:d
},e,{
onComplete:function(){
null!=g&&this.tweenF(g)
}.bind(this),easing:ig.Tween.Easing.Quadratic.EaseOut
}).start()
},tweenF:function(b){
switch(b){
case 0:this.move=!1
}
},reGenQues:function(){
this.restore();
this.chooser=[];
this.which=Math.floor(5*Math.random());
var b=this["brand"+this.which];
this.colour=Math.floor(5*
Math.random());
this.size.x=this["base"+this.which].width/5;
this.size.y=this["base"+this.which].height;
this.posX=this.center.x-this.size.x/2;
this.pos.y=this.center.y+this.posY[this.which]-this.size.y/2;
this.pos.x=740;
for(var c=0;
c<this.parts.length;
c++)!0==b[this.parts[c]].give&&this.chooser.push(c);
this.partId=this.chooser[Math.floor(Math.random()*this.chooser.length)];
this.partName=this.parts[this.partId];
this[this.partName].give=!1;
this.hold.x=this.posX+b[this.parts[this.partId]].x;
this.hold.y=
this.pos.y+b[this.parts[this.partId]].y;
this.doorL.give&&b.doorL.give&&(this.im2.doorL=this["doorL"+this.which]);
this.doorR.give&&b.doorR.give&&(this.im2.doorR=this["doorR"+this.which]);
this.tireL.give&&b.tireL.give&&(this.im2.tire=this["tire"+this.which]);
this.tireR.give&&b.tireR.give&&(this.im2.tire=this["tire"+this.which]);
this.windowL.give&&b.windowL.give&&(this.im2.windowL=this["windowL"+this.which]);
this.windowM.give&&b.windowM.give&&(this.im2.windowM=this["windowM"+this.which]);
this.windowR.give&&
b.windowR.give&&(this.im2.windowR=this["windowR"+this.which])
},fillItem:function(b,c,d,e,g,m){
null!=this.item[b]&&(this.item[b].which=c,this.item[b].partId=d,this.item[b].partName=e,this.item[b].colour=m,this.item[b].correct=g,this.item[b].seq=this.seq[b],this.item[b].mover(),!0==this.item[b].correct&&(this.hold.cx=this.hold.x+this.item[b].size.x/2,this.hold.cy=this.hold.y+this.item[b].size.y/2,this.hold.sizeX=this.item[b].size.x,this.hold.sizeY=this.item[b].size.y))
},fade:function(b,c){
this.tween({
alp:b
},
0.1,{
onComplete:function(){
null!=c&&this.tweenF(c)
}.bind(this),easing:ig.Tween.Easing.Quadratic.EaseOut
}).start()
},reArr:function(){
this.drawGlue=!1;
this.colours=[0,1,2,3,4];
this.colours.splice(this.colour,1);
this.shuffleArray(this.colours);
this.shuffleArray(this.itemNum);
this.shuffleArray(this.seq);
this.choices.length=0;
this.basket.partId.length=0;
this.basket.partName.length=0;
this.basket.colour.length=0;
this.basket.correct.length=0;
this.basket.which.length=0;
this.num.length=0;
this.fillItem(0,this.which,
this.partId,this.partName,!0,3<this.partId?0:this.colour)
},reGenParts:function(){
this.reGenQues();
this.reArr();
this.reSource();
this.reTake()
},fillBasket:function(b,c,d,e){
this.basket.which.push(b);
this.basket.partId.push(c);
this.basket.partName.push(d);
this.basket.correct.push(e)
},reSource:function(){
for(var b=0;
5>b;
b++){
var c=this["brand"+b];
"windowL"==this.partName||"windowM"==this.partName||"windowR"==this.partName?(!0==c.windowM.give&&this.fillBasket(b,6,"windowM",!1),!0==c.windowR.give&&(this.fillBasket(b,
5,"windowR",!1),!0==c.windowL.give&&this.fillBasket(b,4,"windowL",!1))):"doorR"==this.partName?(!0==c.doorR.give&&this.fillBasket(b,1,"doorR",!1),!0==c.doorL.give&&this.fillBasket(b,0,"doorL",!1)):!0==c[this.partName].give&&this.fillBasket(b,this.partId,this.partName,!1)
}for(b=0;
b<this.basket.partId.length;
b++)this.num.push(b);
this.shuffleArray(this.num)
},reTake:function(){
var b=0;
if("windowL"==this.partName||"windowM"==this.partName||"windowR"==this.partName)for(var c=0;
c<this.num.length;
c++)this.basket.partId[this.num[c]]==
this.partId&&this.basket.which[this.num[c]]==this.which||(this.fillItem(this.itemNum[b],this.basket.which[this.num[c]],this.basket.partId[this.num[c]],this.basket.partName[this.num[c]],!1,0),b++);
else for(c=0;
c<this.num.length;
c++)if(this.basket.partId[this.num[c]]==this.partId&&this.basket.which[this.num[c]]==this.which)for(var d=0;
2>d;
d++)this.fillItem(this.itemNum[b],this.basket.which[this.num[c]],this.basket.partId[this.num[c]],this.basket.partName[this.num[c]],!1,this.colours[d]),b++;
else this.fillItem(this.itemNum[b],
this.basket.which[this.num[c]],this.basket.partId[this.num[c]],this.basket.partName[this.num[c]],!1,this.colour),b++
},restore:function(){
this.doorL.give=!0;
this.doorR.give=!0;
this.tireL.give=!0;
this.tireR.give=!0;
this.windowL.give=!0;
this.windowM.give=!0;
this.windowR.give=!0
},ready:function(){
this.parent();
this.reGenParts();
this.car[1].moveCenter=!0
},draw:function(){
var b=this["brand"+this.which];
this.parent();
this.drawer(this.base[this.which],5,this.colour,this.pos.x-2,this.pos.y);
this.doorL.give&&
b.doorL.give&&this.drawer(this.im2.doorL,5,this.colour,this.pos.x+b.doorL.x,this.pos.y+b.doorL.y);
this.doorR.give&&b.doorR.give&&this.drawer(this.im2.doorR,5,this.colour,this.pos.x+b.doorR.x,this.pos.y+b.doorR.y);
this.tireL.give&&b.tireL.give&&this.drawer(this.im2.tire,5,this.colour,this.pos.x+b.tireL.x,this.pos.y+b.tireL.y);
this.tireR.give&&b.tireR.give&&this.drawer(this.im2.tire,5,this.colour,this.pos.x+b.tireR.x,this.pos.y+b.tireR.y);
this.windowL.give&&b.windowL.give&&this.drawer(this.im2.windowL,
1,0,this.pos.x+b.windowL.x,this.pos.y+b.windowL.y);
this.windowM.give&&b.windowM.give&&this.drawer(this.im2.windowM,1,0,this.pos.x+b.windowM.x,this.pos.y+b.windowM.y);
this.windowR.give&&b.windowR.give&&this.drawer(this.im2.windowR,1,0,this.pos.x+b.windowR.x,this.pos.y+b.windowR.y);
!0==this.drawGlue&&this.drawer(this[this.im[this.glue.partId]+this.glue.which],this.tFrame[this.glue.partId],this.glue.colour,this.pos.x+this.glue.x,this.pos.y+this.glue.y)
}
})
});
ig.baked=!0;

ig.module("game.entities.plain-item").requires("game.entities.plain").defines(function(){
EntityPlainItem=EntityPlain.extend({
gravityFactor:0,type:ig.Entity.TYPE.B,size:{
x:10,y:10
},zIndex:100,textSize:28,name:"plain-item",scene:0,alp:1,scX:1,scY:1,scX2:1,scY2:1,oriSc:1,which:0,colour:0,seq:0,tweenTimer:new ig.Timer,endTween:!1,startTween:!1,lead:{
x:0,y:450
},hold:{
x:0,y:0
},part:0,holdID:0,holding:!1,correct:!1,posX:0,oriPos:{
x:0,y:0
},gap:20,tStart:0,tEnd:0,board:new ig.Image("media/graphics/sprites/board.png"),
init:function(b,c,d){
ig.global.wm||(this.parent(b,c,d),this.holdID=d.holdID,this.posX=100*this.holdID+70)
},mover:function(){
this.lead.y=450;
this.posX=100*this.seq+70;
this.tStart=0.3*this.seq;
this.tEnd=0.3*(6-this.seq);
this.hold.ix=this[this.im[this.partId]+this.which].width/this.tFrame[this.partId];
this.hold.iy=this[this.im[this.partId]+this.which].height;
this.size.x=88;
this.size.y=128;
this.pos.y=379-this.size.y/2;
this.pos.x=this.posX-this.size.x/2;
this.oriPos.x=this.pos.x;
this.oriPos.y=this.pos.y;

this.tweenTimer.reset();
this.startTween=!0
},pauseT:function(){
this.pauseTweens()
},unpauseT:function(){
this.resumeTweens()
},tweenF:function(b){
switch(b){
case 0:this.tweener(0,1,0.2,5);
!0==this.correct&&(3>this.seq?(this.tut.targ.ax=this.pos.x+this.size.x/2,this.tut.targ.ix=this.tut.targ.ax,this.tut.targ.fx=1,this.tut.targ.tx=10):(this.tut.targ.ax=this.pos.x+this.size.x/2,this.tut.targ.ix=this.tut.targ.ax,this.tut.targ.fx=1,this.tut.targ.tx=-10),this.tut.targ.slotX=this.car[this.main.target[0]].hold.x+
20,this.tut.targ.slotY=this.car[this.main.target[0]].hold.y+20);
break;
case 1:this.tweener(450,1,0.5,4);
ig.soundHandler.playSound(ig.soundHandler.SOUNDID.tile2);
break;
case 2:this.pauseTweens();
break;
case 3:this.resumeTweens();
break;
case 4:14<=this.main.lvl&&5==this.seq&&this.light.gameOver();
break;
case 5:ig.soundHandler.playSound(ig.soundHandler.SOUNDID.tile)
}
},update:function(){
this.parent();
!0!=this.light.paused&&(!0==this.startTween&&this.tweenTimer.delta()>this.tStart&&(this.tweening=!0,this.startTween=
!1,this.tweener(-20,1,0.4,0)),!0==this.endTween&&this.tweenTimer.delta()>this.tStart&&(this.tweening=!0,this.endTween=!1,this.tweener(-20,1,0.2,1)),this.pointer.firstClick&&!this.pointer.isReleased&&this.dragging(),this.pointer.firstClick&&this.pointer.isReleased&&this.letGo())
},clicked:function(){
if(!1!=this.light.gameAllow&&!1==this.holding){
this.holding=!0;
ig.soundHandler.playSound(ig.soundHandler.SOUNDID.up);
this.hold.x=this.pos.x-0.03*this.size.x-this.pointer.pos.x;
this.hold.y=this.pos.y-0.03*
this.size.y-this.pointer.pos.y;
this.scY=this.scX=1.03;
this.pos.x=Math.floor(this.pointer.pos.x+this.hold.x);
this.pos.y=Math.floor(this.pointer.pos.y+this.hold.y);
for(var b=0;
6>b;
b++)this.item[b].zIndex=100;
this.zIndex=105;
ig.game.sortEntitiesDeferred()
}
},dragging:function(){
!0==this.holding&&(!0==this.light.gameAllow?(this.pos.x=Math.floor(this.pointer.pos.x+this.hold.x),this.pos.y=Math.floor(this.pointer.pos.y+this.hold.y)):(this.pos.x=this.oriPos.x,this.pos.y=this.oriPos.y,this.scY=this.scX=this.oriSc))
},
letGo:function(){
!0==this.holding&&(this.holding=!1,ig.soundHandler.playSound(ig.soundHandler.SOUNDID.down),this.pos.x+this.size.x/2>this.car[this.main.target[1]].hold.x-this.gap&&this.pos.x+this.size.x/2<this.car[this.main.target[1]].hold.x+this.car[this.main.target[1]].hold.sizeX+this.gap&&this.pos.y+this.size.y/2>this.car[this.main.target[1]].hold.y-this.gap&&this.pos.y+this.size.y/2<this.car[this.main.target[1]].hold.y+this.car[this.main.target[1]].hold.sizeY+this.gap?!0==this.light.gameAllow?
(this.pos.x=this.car[this.main.target[1]].hold.cx-this.size.x/2,this.pos.y=this.car[this.main.target[1]].hold.cy-this.size.y/2,this.light.gameAllow=!1,this.car[this.main.target[1]].glue.x=this.pos.x-this.car[this.main.target[1]].pos.x,this.car[this.main.target[1]].glue.y=this.pos.y-this.car[this.main.target[1]].pos.y,this.car[this.main.target[1]].glue.which=this.which,this.car[this.main.target[1]].glue.partId=this.partId,this.car[this.main.target[1]].glue.partName=this.partName,this.car[this.main.target[1]].glue.colour=
this.colour,this.car[this.main.target[1]].drawGlue=!0,this.pos.x=-800,this.light.checkAns(this.correct),!0==this.main.drawTut&&(!0==this.correct?this.tut.fadeOut(2):this.tut.fadeOut(3))):(this.pos.x=this.oriPos.x,this.pos.y=this.oriPos.y):(this.pos.x=this.oriPos.x,this.pos.y=this.oriPos.y),this.scY=this.scX=this.oriSc)
},fade:function(b,c){
this.tween({
alp:b
},0.1,{
onComplete:function(){
null!=c&&this.tweenF(c)
}.bind(this),easing:ig.Tween.Easing.Quadratic.EaseOut
}).start()
},tweener:function(b,c,d,e){
this.tween({
lead:{
y:b
}
},
d,{
onComplete:function(){
this.tweening=!1;
null!=e&&this.tweenF(e)
}.bind(this),easing:ig.Tween.Easing.Quadratic.EaseOut
}).start()
},ready:function(){
this.parent()
},draw:function(){
this.parent();
this.drawer(this.board,1,0,this.posX-this.board.width/2+this.lead.x,379-this.board.height/2+this.lead.y);
this.drawer(this[this.im[this.partId]+this.which],this.tFrame[this.partId],this.colour,this.pos.x+this.size.x/2-this.hold.ix/2,this.pos.y+this.size.y/2-this.hold.iy/2+this.lead.y,this.scX,this.scY,this.alp)
}
})
});

ig.baked=!0;

ig.module("game.entities.plain-mark").requires("game.entities.plain").defines(function(){
EntityPlainMark=EntityPlain.extend({
gravityFactor:0,type:ig.Entity.TYPE.B,size:{
x:134,y:159
},zIndex:120,textSize:26,name:"plain-mark",scene:0,alpha:0,scX:1,scY:0,oriSc:0,ans:!1,animSheet:new ig.AnimationSheet("media/graphics/sprites/tickcross.png",134,159),init:function(b,c,d){
ig.global.wm||(b-=this.size.x/2,c-=this.size.y/2,this.parent(b,c,d),this.addAnim("idle",1,[0],!0),this.addAnim("tick",0.1,[1,1,1,3],!0),
this.addAnim("cross",0.1,[4,5,6],!0),this.addAnim("cross2",0.15,[8,7,6],!0),this.currentAnim.alpha=this.alpha,this.currentAnim=this.anims.tick,this.setScale(this.scX,this.scY))
},pauseT:function(){
this.pauseTweens()
},unpauseT:function(){
this.resumeTweens()
},correct:function(){
ig.soundHandler.playSound(ig.soundHandler.SOUNDID.correct);
this.alpha=0;
this.currentAnim=this.anims.tick;
this.currentAnim.rewind();
this.scX=0;
this.ans=!0;
this.tweener(1.5,1.5,1,0.3,0)
},wrong:function(){
ig.soundHandler.playSound(ig.soundHandler.SOUNDID.wrong);

this.alpha=0;
this.currentAnim=this.anims.cross2;
this.currentAnim.rewind();
this.scX=0;
this.ans=!1;
this.tweener(1.5,1.5,1,0.3,0)
},update:function(){
!0!=this.light.paused&&(this.parent(),this.setScale(this.scX,this.scY),this.currentAnim.alpha=this.alpha)
},tweener:function(b,c,d,e,g){
this.tween({
scX:b,scY:c,alpha:d
},e,{
onComplete:function(){
null!=g&&this.tweenF(g)
}.bind(this),easing:ig.Tween.Easing.Quadratic.EaseOut
}).start()
},tweenF:function(b){
switch(b){
case 0:this.tweener(1,1,1,0.3,1);
break;
case 1:this.tweener(1.2,
1.2,1,0.3,6);
break;
case 2:this.tweener(0.9,0.9,1,0.3,3);
break;
case 3:this.tweener(1.2,1.2,1,0.3,4);
break;
case 4:this.tweener(-1.1,1.1,1,0.1,5);
break;
case 5:this.tweener(1.1,1.1,1,0.1,6);
break;
case 6:this.tweener(0,0,0,0.2,"genCar");
break;
case "genCar":this.light.nextLvl(this.ans),!0==this.ans&&!1==this.main.drawTut&&(this.main.score+=1)
}
},ready:function(){
this.parent()
},draw:function(){
this.parent()
}
})
});
ig.baked=!0;

ig.module("game.entities.plain-light").requires("game.entities.plain").defines(function(){
EntityPlainLight=EntityPlain.extend({
gravityFactor:0,type:ig.Entity.TYPE.B,size:{
x:21,y:44
},zIndex:90,textSize:26,name:"plain-light",timerW:0,paused:!1,gameAllow:!1,gameTimer:new ig.Timer,gameTime:3.5,delay:!1,delayTimer:new ig.Timer,delayTime:0.8,scene:0,alp:1,scX:1,scY:1,sc:1,oriSc:0,belt:new ig.Image("media/graphics/sprites/belt.png"),beltTeeth:new ig.Image("media/graphics/sprites/beltTeeth.png"),beltGear:new ig.Image("media/graphics/sprites/beltGear.png"),
base:new ig.Image("media/graphics/sprites/timerBase.png"),bar:new ig.Image("media/graphics/sprites/timerBar.png"),end:new ig.Image("media/graphics/sprites/timerEnd.png"),slot:new ig.Image("media/graphics/sprites/light.png"),animSheet:new ig.AnimationSheet("media/graphics/sprites/light.png",21,44),which:0,colours:[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],firstTimeKey:"firstCar",init:function(b,c,d){
ig.global.wm||(this.parent(b,c,d),this.addAnim("idle",1,[0],!0),this.addAnim("white",0.03,[0,0,0,0,0,0,0,0,1,
0,0,0,0,0,0,1,0,1,0,1],!0),this.addAnim("red",0.03,[2,1,1,2,1,2],!0),this.addAnim("green",0.03,[3,1,1,3,1,3],!0),this.currentAnim=this.anims.white)
},update:function(){
!0!=this.paused&&(!0==this.main.drawTut&&this.gameTimer.pause(),this.parent(),!0==this.gameAllow?(!0==this.tut.tutOpen&&(this.tut.tutOpen=!1,this.tut.closeTut=!1,this.main.startTut()),this.gameTimer.delta()>this.gameTime?(this.timerW=0,this.checkAns(!1),this.gameAllow=!1):this.timerW=this.gameTime-this.gameTimer.delta()):!0==this.delay&&
this.delayTimer.delta()>this.delayTime&&(this.delay=!1,this.carRegen()))
},carRegen:function(){
this.car[this.main.target[1]].moveSide=!0;
this.car[this.main.target[0]].reGenParts();
this.car[this.main.target[0]].moveCenter=!0;
this.main.nextCar=!0;
ig.soundHandler.playSound(ig.soundHandler.SOUNDID.trail)
},checkAns:function(b){
!0==b?this.mark.correct():this.mark.wrong();
for(b=0;
b<this.item.length;
b++)this.item[b].tweenTimer.reset(),this.item[b].endTween=!0
},startGame:function(){
this.gameTimer.reset();
this.gameAllow=
!0;
!1==this.main.drawTut?(this.main.lvl++,this.gameTime-=0.13,this.currentAnim=this.anims.white,this.currentAnim.rewind()):!0==this.tut.closeTut&&(ig.game.showTut=!1,this.setScore("tut"),this.main.drawTut=!1)
},nextLvl:function(b){
!1==this.main.drawTut&&(this.colours[this.main.lvl]=b?3:2,this.currentAnim=b?this.anims.green:this.anims.red,this.currentAnim.rewind(),14>this.main.lvl&&(this.delayTimer.reset(),this.delay=!0))
},gameOver:function(){
this.checkObjectForNull(ig.game.storage)||(this.todaysDate=
this.getTodaysDate(),ig.game.storage.isSet(this.firstTimeKey)||ig.game.storage.set(this.firstTimeKey,new Date),this.scoreArray=ig.game.storage.isSet(this.todaysDate)?ig.game.storage.get(this.todaysDate):[],this.scoreArray.push(this.main.score),ig.game.storage.set(this.todaysDate,this.scoreArray));
ig.game.director.jumpTo(LevelOver)
},ready:function(){
this.parent()
},draw:function(){
this.drawer(this.belt,1,0,0,250);
this.drawer(this.beltTeeth,1,0,-50-this.main.teeth.x,245);
this.drawer(this.beltTeeth,1,
0,-50+this.main.teeth.x,300,1,-1,1,0);
this.drawer(this.beltGear,1,0,440+this.beltGear.width/2,257+this.beltGear.height/2,1,1,1,360-this.main.rot,-(this.beltGear.width/2),-(this.beltGear.height/2));
this.pos.x=20+10*this.main.lvl;
0<=this.main.lvl&&this.parent();
for(var b=0;
15>b;
b++)this.main.lvl!=b&&this.drawer(this.slot,4,this.colours[b],20+10*b,this.pos.y,this.scX,this.scY,this.alp);
b=this.timerW/this.gameTime;
0>b&&(b=0);
var c=ig.system.context;
this.drawer(this.base,1,0,210,242);
0<b&&c.drawImage(this.bar.data,
0,0,b*this.bar.width,this.bar.height,222,242,b*this.bar.width,this.bar.height);
0<this.timerW&&(this.drawer(this.end,1,0,222+this.timerW/this.gameTime*this.bar.width,242),this.drawer(this.end,1,0,222,242,-1,1,1,0))
}
})
});
ig.baked=!0;

ig.module("game.entities.plain-pause").requires("game.entities.plain").defines(function(){
EntityPlainPause=EntityPlain.extend({
gravityFactor:0,type:ig.Entity.TYPE.B,size:{
x:44,y:44
},zIndex:200,textSize:26,name:"plain-pause",drawTut:!1,drawSetting:!1,scene:0,alp:0,alp2:1,sc:1,oriSc:0,leadX:0,leadY:0,knob:new ig.Image("media/graphics/sprites/slider-knob.png"),gear:new ig.Image("media/graphics/sprites/settings-button.png"),sound:new ig.Image("media/graphics/sprites/icon-sound.png"),music:new ig.Image("media/graphics/sprites/icon-music.png"),
animSheet:new ig.AnimationSheet("media/graphics/sprites/settings-button.png",44,44),init:function(b,c,d){
ig.global.wm||(this.parent(b,c,d),this.addAnim("idle",1,[0],!0),this.currentAnim=this.anims.idle)
},clicked:function(){
this.setScale(0.9,0.9);
ig.soundHandler.playSound(ig.soundHandler.SOUNDID.up);
if(!1==this.light.paused){
this.light.paused=!0;
this.light.gameTimer.pause();
this.alp=0;
this.tweener(0,0,0.8,0,0.3,0);
this.main.zIndex=80;
this.tut.zIndex=20;
this.car[0].zIndex=20;
this.car[1].zIndex=20;
this.main.tweenTimer.pause();

this.mark.pauseT();
this.mark.zIndex=20;
for(var b=0;
6>b;
b++)this.item[b].zIndex=20,this.pauseBut[b].zIndex=210,this.item[b].tweenTimer.pause(),this.item[b].pauseT();
this.light.delayTimer.pause();
ig.game.sortEntitiesDeferred();
this.drawSetting=!0
}
},pauser:function(){
ig.soundHandler.playSound(ig.soundHandler.SOUNDID.up);
if(!1==this.light.paused){
this.light.paused=!0;
this.light.gameTimer.pause();
this.alp=0;
this.tweener(0,0,0.8,0,0.3,0);
this.main.zIndex=80;
this.tut.zIndex=20;
this.car[0].zIndex=20;
this.car[1].zIndex=
20;
this.main.tweenTimer.pause();
this.mark.pauseT();
this.mark.zIndex=20;
for(var b=0;
6>b;
b++)this.item[b].zIndex=20,this.pauseBut[b].zIndex=210,this.item[b].tweenTimer.pause(),this.item[b].pauseT();
this.light.delayTimer.pause();
ig.game.sortEntitiesDeferred();
this.drawSetting=!0
}
},resume:function(){
this.drawSetting=!1;
this.tweener(0,0,0,1,0.1,1);
this.main.zIndex=20;
this.tut.zIndex=180;
this.car[0].zIndex=91;
this.car[1].zIndex=91;
this.mark.zIndex=120;
for(var b=0;
6>b;
b++)this.item[b].zIndex=100,this.pauseBut[b].zIndex=
10,this.item[b].unpauseT(),this.item[b].tweenTimer.unpause();
this.main.tweenTimer.unpause();
ig.game.sortEntitiesDeferred();
this.light.gameTimer.unpause();
this.light.delayTimer.unpause();
this.mark.unpauseT();
this.light.paused=!1
},tweener:function(b,c,d,e,g,m){
this.tween({
leadX:b,leadY:c,alp:d,alp2:e
},g,{
onComplete:function(){
null!=m&&this.tweenF(m)
}.bind(this),easing:ig.Tween.Easing.Quadratic.EaseOut
}).start()
},tweenF:function(){

},released:function(){
this.setScale(1,1);
ig.soundHandler.playSound(ig.soundHandler.SOUNDID.down)
},
update:function(){
this.parent()
},ready:function(){
this.parent()
},textBox:function(b,c,d,e,g,m,t){
var s=ig.system.context;
this.textSet2(c,"rgba(255, 255, 255, 1)");
s.measureText(b);
s.fillStyle=m;
s.fillRect(d-150-10,e-c,300,c+10);
!0==t?this.textSet(c,g):this.textSet2(c,g);
this.textDraw(b,d-s.measureText(b).width/2,e)
},draw:function(){
var b=ig.system.context;
!0==this.drawSetting?(b.fillStyle="rgba(0,0,0,"+this.alp+")",b.fillRect(0,0,ig.system.width,ig.system.height),this.textSet(54,"rgba(255, 255, 255, 1)"),
this.textDraw(_STRINGS.Game.pause,320-b.measureText(_STRINGS.Game.pause).width/2,84)):this.parent()
}
})
});
ig.baked=!0;

ig.module("game.entities.plain-pause-but").requires("game.entities.plain").defines(function(){
EntityPlainPauseBut=EntityPlain.extend({
gravityFactor:0,type:ig.Entity.TYPE.B,size:{
x:300,y:40
},zIndex:20,textSize:30,seq:0,name:"plain-house",scene:0,alpha:1,drag:{
hx:0,dx:320,max:408,min:262,hold:!1
},boxCol1:"rgba(255, 255, 255, 1)",textCol1:"rgba(0, 0, 0, 0.2)",boxCol2:"rgba(0, 0, 0, 0.2)",textCol2:"rgba(255, 255, 255, 1)",textY:-1,knobX:0,sc:0.9,oriSc:0,knobY:2,show:!1,knob:new ig.Image("media/graphics/sprites/slider-knob.png"),
gear:new ig.Image("media/graphics/sprites/settings-button.png"),sound:new ig.Image("media/graphics/sprites/icon-sound.png"),music:new ig.Image("media/graphics/sprites/icon-music.png"),init:function(b,c,d){
ig.global.wm||(this.sc=1,this.knobY=2,this.knobX=1,this.seq=d.seq,this.texts=[_STRINGS.Game.resume,_STRINGS.Game.howToPlay,"","",_STRINGS.Game.restart,_STRINGS.Game.home],b-=this.size.x/2,this.parent(b,c,d),2==this.seq&&(this.drag.dx=ig.soundHandler.soundPos.x),3==this.seq&&(this.drag.dx=ig.soundHandler.musicPos.x))
},
clicked:function(){
if(!1!=this.pause.drawSetting&&(ig.soundHandler.playSound(ig.soundHandler.SOUNDID.up),(2==this.seq||3==this.seq)&&this.pointer.pos.x>this.drag.dx-this.knob.width/2&&this.pointer.pos.x<this.drag.dx+this.knob.width/2))this.drag.hx=this.drag.dx-this.pointer.pos.x,this.drag.hold=!0
},clicking:function(){
!1!=this.pause.drawSetting&&(2==this.seq||3==this.seq?!0==this.drag.hold&&(this.drag.dx=this.drag.hx+this.pointer.pos.x,this.drag.dx>this.drag.max&&(this.drag.dx=this.drag.max),this.drag.dx<
this.drag.min&&(this.drag.dx=this.drag.min)):this.targ=!0)
},released:function(){
if(!1!=this.pause.drawSetting)switch(this.targ=!1,ig.soundHandler.playSound(ig.soundHandler.SOUNDID.down),this.seq){
case 0:this.pause.resume();
break;
case 1:this.pause.resume();
!1==this.main.drawTut&&(this.tut.tutOpen=!0);
break;
case 2:this.drag.hold=!1;
ig.soundHandler.soundPos.x=this.drag.dx;
ig.soundHandler.saveSoundPositions();
ig.soundHandler.adjustSound();
break;
case 3:this.drag.hold=!1;
ig.soundHandler.musicPos.x=this.drag.dx;

ig.soundHandler.saveSoundPositions();
ig.soundHandler.adjustMusic();
break;
case 4:ig.game.director.jumpTo(LevelGame);
break;
case 5:ig.game.director.jumpTo(LevelHome)
}
},update:function(){
!1!=this.pause.drawSetting&&(this.parent(),!0==this.targ?(this.textY=-2,this.textSize=35,this.show=!0):this.pointer.hoveringItem==this?(this.textSize=38,this.show=!0,this.textY=-3):(this.drag.hold=!1,this.textSize=33,this.show=!1,this.textY=-1),this.sc=1,this.knobY=2,this.knobX=1)
},ready:function(){
this.parent()
},draw:function(){
if(!1!=
this.pause.drawSetting){
this.parent();
var b=ig.system.context;
b.fillStyle=this.boxCol2;
b.fillRect(this.pos.x,this.pos.y,this.size.x,this.size.y);
this.textSet2(this.textSize,this.textCol2);
this.textDraw(this.texts[this.seq],320-b.measureText(this.texts[this.seq]).width/2,this.pos.y+0.7*this.textSize+10+this.textY);
2==this.seq&&(b.fillStyle="rgba(255, 255, 255, 1)",b.fillRect(255,this.pos.y+this.size.y/2,160,2),this.drawer(this.sound,1,0,230-this.sound.width/2,this.pos.y+this.sound.height/2),this.drawer(this.knob,
1,0,this.drag.dx-this.knob.width/2*this.sc+this.knobX,this.pos.y+this.size.y/2-this.knob.height/2*this.sc+this.knobY,this.sc,this.sc));
3==this.seq&&(b.fillStyle="rgba(255, 255, 255, 1)",b.fillRect(255,this.pos.y+this.size.y/2,160,2),this.drawer(this.music,1,0,230-this.music.width/2,this.pos.y+this.music.height/2),this.drawer(this.knob,1,0,this.drag.dx-this.knob.width/2*this.sc+this.knobX,this.pos.y+this.size.y/2-this.knob.height/2*this.sc+this.knobY,this.sc,this.sc));
!0==this.show&&(this.drawer(this.gear,
1,0,this.pos.x,this.pos.y),this.drawer(this.gear,1,0,this.pos.x+this.size.x-45,this.pos.y))
}
}
})
});
ig.baked=!0;

ig.module("game.entities.plain-tut").requires("game.entities.plain").defines(function(){
EntityPlainTut=EntityPlain.extend({
gravityFactor:0,type:ig.Entity.TYPE.B,targ:{
x:60,y:60,ax:0,ay:0,afx:0,afy:0,fx:1,tx:0,slotX:0,ix:0,iy:0
},size:{
x:60,y:60
},offset:{
x:-6,y:-10
},zIndex:180,textSize:20,name:"plain-tut",tutOpen:!0,scene:0,alpha:1,which:1,closeTut:!1,drawArrow:!1,sc:1,oriSc:0,tutBoard:new ig.Image("media/graphics/sprites/tutorial.png"),tutArrow:new ig.Image("media/graphics/sprites/tut-arrow.png"),
animSheet:new ig.AnimationSheet("media/graphics/sprites/close.png",44,44),init:function(b,c,d){
ig.global.wm||(this.getScore("tut"),!1==ig.game.showTut&&(this.tutOpen=!1),this.targ.y=c,this.parent(b,-200,d),this.addAnim("idle",1,[0],!0),this.currentAnim=this.anims.idle)
},update:function(){
this.parent()
},fadeIn:function(){
this.tween({
pos:{
y:this.targ.y+10
}
},0.3,{
onComplete:function(){
this.tween({
pos:{
y:this.targ.y
}
},0.2,{
onComplete:function(){
1==this.which&&(this.drawArrow=!0,this.targ.iy=this.pos.y+
342,this.targ.ay=this.targ.iy,this.tweener(this.targ.slotX,this.targ.slotY,0.8,2));
2==this.which&&(ig.soundHandler.playSound(ig.soundHandler.SOUNDID.tutorial),this.tweener2(this.targ.y+10,24,0.2,4));
3==this.which&&this.tweener2(this.targ.y,20,1.8,10)
}.bind(this),easing:ig.Tween.Easing.Back.EaseOut
}).start()
}.bind(this),easing:ig.Tween.Easing.Back.EaseOut
}).start()
},clicking:function(){

},released:function(){
!0==this.main.drawTut&&1==this.which&&(ig.soundHandler.playSound(ig.soundHandler.SOUNDID.down),
this.fadeOut(),this.light.carRegen())
},fadeOut:function(b){
this.drawArrow=!1;
this.tween({
pos:{
y:this.targ.y+15
}
},0.2,{
onComplete:function(){
this.tween({
pos:{
y:-200
}
},0.2,{
onComplete:function(){
this.tween({
pos:{
y:-200
}
},1.2,{
onComplete:function(){
null!=b?(this.which=b,this.fadeIn()):(this.which=1,this.textSize=20,this.closeTut=!0)
}.bind(this),easing:ig.Tween.Easing.Back.EaseOut
}).start()
}.bind(this),easing:ig.Tween.Easing.Back.EaseOut
}).start()
}.bind(this),easing:ig.Tween.Easing.Back.EaseOut
}).start()
},
tweener2:function(b,c,d,e){
this.tween({
textSize:c
},d,{
onComplete:function(){
null!=e&&this.tweenF(e)
}.bind(this),easing:ig.Tween.Easing.Quadratic.EaseOut
}).start()
},tweener:function(b,c,d,e){
this.tween({
targ:{
ax:b,ay:c
}
},d,{
onComplete:function(){
null!=e&&this.tweenF(e)
}.bind(this),easing:ig.Tween.Easing.Quadratic.EaseOut
}).start()
},tweenF:function(b){
switch(b){
case 2:!0==this.light.gameAllow&&!0==this.main.drawTut&&this.tweener(this.targ.slotX,this.targ.slotY,0.6,3);
break;
case 3:!0==this.light.gameAllow&&
!0==this.main.drawTut&&(this.targ.ax=this.targ.ix,this.targ.ay=this.targ.iy,this.tweener(this.targ.slotX,this.targ.slotY,0.8,2));
break;
case 4:this.tweener2(this.targ.y-5,20,0.2,5);
break;
case 5:this.tweener2(this.targ.y+5,23,0.2,8);
break;
case 6:this.tweener2(this.targ.y-5,20,0.3,7);
break;
case 7:this.tweener2(this.targ.y+5,23,0.3,8);
break;
case 8:this.tweener2(this.targ.y+5,23,1.5,9);
break;
case 9:this.fadeOut();
this.light.carRegen();
break;
case 10:this.fadeOut(1),this.light.carRegen()
}
},clicked:function(){
ig.soundHandler.playSound(ig.soundHandler.SOUNDID.up)
},
ready:function(){
this.parent()
},draw:function(){
if(!1!=this.main.drawTut){
var b=ig.system.context;
this.drawer(this.tutBoard,1,0,this.pos.x-this.tutBoard.width+39,this.pos.y+20);
this.textSet2(this.textSize,"rgba(255, 255, 255, 1)");
this.textDraw(_STRINGS.Game["tut"+this.which+"-1"],320-b.measureText(_STRINGS.Game["tut"+this.which+"-1"]).width/2,this.pos.y+62);
this.textSet2(this.textSize,"rgba(255, 255, 255, 1)");
this.textDraw(_STRINGS.Game["tut"+this.which+"-2"],320-b.measureText(_STRINGS.Game["tut"+
this.which+"-2"]).width/2,this.pos.y+84);
!1!=this.drawArrow&&this.drawer(this.tutArrow,1,0,this.targ.ax+this.targ.afx,this.targ.ay+this.targ.afy,this.targ.fx)
}
}
})
});
ig.baked=!0;

ig.module("game.entities.plain-sparks").requires("game.entities.plain").defines(function(){
EntityPlainSparks=EntityPlain.extend({
gravityFactor:0,type:ig.Entity.TYPE.B,size:{
x:39,y:77
},zIndex:20,textSize:26,name:"plain-house",scene:0,alpha:1,sc:1,oriSc:0,posTime:10,posTimer:new ig.Timer,animSheet:new ig.AnimationSheet("media/graphics/sprites/sparks.png",39,77),init:function(b,c,d){
ig.global.wm||(b=Math.random()*ig.system.width-77,c=Math.random()*ig.system.height-77,this.parent(b,c,d),this.addAnim("idle",
0.1,[0,1,2,3,4,5,6,7,8,9,7,8,5,6,9,5,6,7,8,9,10,10,10,10,10,10],!0),this.reGen())
},update:function(){
this.parent();
this.posTimer.delta()>this.posTime&&this.reGen()
},reGen:function(){
this.pos.x=Math.random()*ig.system.width-77;
this.pos.y=Math.random()*ig.system.height-77;
this.posTimer.reset();
this.posTime=8*Math.random();
this.currentAnim=this.anims.idle;
this.currentAnim.angle=2*Math.random()*Math.PI;
this.currentAnim.rewind()
},ready:function(){
this.parent()
},draw:function(){
this.parent()
}
})
});

ig.baked=!0;

ig.module("game.entities.plain-game2").requires("game.entities.plain","game.entities.plain-car","game.entities.plain-item","game.entities.plain-mark","game.entities.plain-light","game.entities.plain-pause","game.entities.plain-pause-but","game.entities.plain-tut","game.entities.plain-sparks").defines(function(){
EntityPlainGame2=EntityPlain.extend({
gravityFactor:0,type:ig.Entity.TYPE.B,size:{
x:640,y:480
},zIndex:20,textSize:26,name:"plain-game",scene:0,nextCar:!0,drawTut:!1,score:0,lvl:-1,alp:1,target:[1,
0],sc:1,oriSc:0,teeth:{
x:0
},rot:0,rot2:0,tweenTimer:new ig.Timer,tweenTime:1,car0:new ig.Image("media/graphics/sprites/car2.png"),car1:new ig.Image("media/graphics/sprites/car1.png"),car2:new ig.Image("media/graphics/sprites/car2.png"),car3:new ig.Image("media/graphics/sprites/car3.png"),car4:new ig.Image("media/graphics/sprites/car4.png"),clam:new ig.Image("media/graphics/sprites/clam.png"),hand1:new ig.Image("media/graphics/sprites/hand1.png"),hand2:new ig.Image("media/graphics/sprites/hand2.png"),
bgGear:new ig.Image("media/graphics/sprites/bgGear.png"),scoreLine:new ig.Image("media/graphics/sprites/score-lines.png"),tryLine:new ig.Image("media/graphics/sprites/try-lines.png"),animSheet:new ig.AnimationSheet("media/graphics/sprites/goBG.png",640,480),init:function(b,c,d){
if(!ig.global.wm&&(this.parent(b,c,d),this.addAnim("idle",1,[0],!0),this.currentAnim=this.anims.idle,!ig.global.wm)){
this.handL={
which:0,clam:!1,x1:40+this.hand1.width/2,y1:135+this.hand1.width/2,x2:0,y2:0,x3:0,y3:0,rot1:0,
ang1:0,rot2:380,ang2:0,rot3:380,ang3:0,rot4:310,ang4:0
};
this.handR={
which:0,clam:!1,x1:570,y1:167,x2:0,y2:0,x3:0,y3:0,rot1:0,ang1:0,rot2:380,ang2:0,rot3:380,ang3:0,rot4:310,ang4:0
};
this.carz={
x0:0,x1:0,x2:0,x3:0,x4:0
};
for(b=0;
5>b;
b++)this.carz["x"+b]=120+136*b-this["car"+b].width/2
}
},tweener:function(b,c,d,e){
switch(b){
case "handL1":this.tween({
handL:{
rot2:c?380:340
}
},d,{
onComplete:function(){
this.tweening=!1;
null!=e&&this.tweenF(e)
}.bind(this),easing:ig.Tween.Easing.Quadratic.EaseOut
}).start();
break;

case "handL2":this.tween({
handL:{
rot3:c?340:270
}
},d,{
onComplete:function(){
this.tweening=!1;
null!=e&&this.tweenF(e)
}.bind(this),easing:ig.Tween.Easing.Quadratic.EaseOut
}).start();
break;
case "handL3":this.tween({
handL:{
rot4:c?380:320
}
},d,{
onComplete:function(){
this.tweening=!1;
null!=e&&this.tweenF(e)
}.bind(this),easing:ig.Tween.Easing.Quadratic.EaseOut
}).start();
break;
case "handR1":this.tween({
handR:{
rot2:c?160:190
}
},d,{
onComplete:function(){
this.tweening=!1;
null!=e&&this.tweenF(e)
}.bind(this),easing:ig.Tween.Easing.Quadratic.EaseOut
}).start();

break;
case "handR2":this.tween({
handR:{
rot3:c?160:270
}
},d,{
onComplete:function(){
this.tweening=!1;
null!=e&&this.tweenF(e)
}.bind(this),easing:ig.Tween.Easing.Quadratic.EaseOut
}).start();
break;
case "handR3":this.tween({
handR:{
rot4:c?380:320
}
},d,{
onComplete:function(){
this.tweening=!1;
null!=e&&this.tweenF(e)
}.bind(this),easing:ig.Tween.Easing.Quadratic.EaseOut
}).start()
}
},update:function(){
this.parent();
this.tweenTimer.delta()>this.tweenTime&&(this.tweenTimer.reset(),this.tweener("handL1",Boolean(Math.floor(2*
Math.random())),0.3),this.tweener("handL2",Boolean(Math.floor(2*Math.random())),0.3),this.tweener("handL3",Boolean(Math.floor(2*Math.random())),0.3),this.handL.which=Math.floor(100*Math.random()),this.handR.which=Math.floor(100*Math.random()),this.handL.clam=20<this.handL.which?!0:!1,this.handR.clam=20<this.handR.which?!0:!1,this.tweener("handR1",Boolean(Math.floor(2*Math.random())),0.3),this.tweener("handR2",Boolean(Math.floor(2*Math.random())),0.3),this.tweener("handR3",Boolean(Math.floor(2*Math.random())),
0.3));
this.rot2=(this.rot2+1)%360
},ready:function(){

},draw:function(){
this.parent();
this.drawer(this.bgGear,1,0,-15+this.bgGear.width/2,20+this.bgGear.height/2,0.8,0.8,1,360-this.rot2,-(0.8*(this.bgGear.width/2)),-(0.8*(this.bgGear.height/2)));
this.drawer(this.bgGear,1,0,600+this.bgGear.width/2,70+this.bgGear.height/2,0.85,0.85,1,360-this.rot2,-(0.85*(this.bgGear.width/2)),-(0.85*(this.bgGear.height/2)));
this.drawer(this.bgGear,1,0,585+this.bgGear.width/2,95+this.bgGear.height/2,0.7,0.7,1,360-this.rot2,
-(0.7*(this.bgGear.width/2)),-(0.7*(this.bgGear.height/2)));
this.drawer(this.bgGear,1,0,30+this.bgGear.width/2,390+this.bgGear.height/2,1,1,1,360-this.rot2,-(1*(this.bgGear.width/2)),-(1*(this.bgGear.height/2)));
this.drawer(this.bgGear,1,0,560+this.bgGear.width/2,290+this.bgGear.height/2,0.85,0.85,1,360-this.rot2,-(0.85*(this.bgGear.width/2)),-(0.85*(this.bgGear.height/2)));
this.drawer(this.bgGear,1,0,550+this.bgGear.width/2,310+this.bgGear.height/2,0.7,0.7,1,360-this.rot2,-(0.7*(this.bgGear.width/
2)),-(0.7*(this.bgGear.height/2)));
this.drawer(this.bgGear,1,0,270+this.bgGear.width/2,370+this.bgGear.height/2,0.9,0.9,1,360-this.rot2,-(0.9*(this.bgGear.width/2)),-(0.9*(this.bgGear.height/2)));
this.handL.ang2=2*Math.PI/360*(360-this.handL.rot2);
this.handL.ang3=2*Math.PI/360*(360-this.handL.rot3);
this.handL.ang4=2*Math.PI/360*(360-this.handL.rot4-this.handL.rot3);
this.drawer(this.hand1,1,0,this.handL.x1,this.handL.y1,1,1,1,360-this.handL.rot2,-10,-13);
this.handL.x2=this.handL.x1+Math.cos(this.handL.ang2)*
(this.hand1.width-10);
this.handL.y2=this.handL.y1+Math.sin(this.handL.ang2)*(this.hand1.width-10);
this.drawer(this.hand2,1,0,this.handL.x2,this.handL.y2,1,1,1,360-this.handL.rot3,-5,-5);
this.handL.ang3=2*Math.PI/360*(360-this.handL.rot3);
this.handL.x3=this.handL.x2+Math.cos(this.handL.ang3)*(this.hand2.width-4);
this.handL.y3=this.handL.y2+Math.sin(this.handL.ang3)*(this.hand2.width-5);
this.drawer(this.clam,2,this.handL.clam?0:1,this.handL.x3,this.handL.y3,1,1,1,360-this.handL.rot3-this.handL.rot4,
-4,-22);
this.handR.ang2=2*Math.PI/360*(360-this.handR.rot2);
this.handR.ang3=2*Math.PI/360*(360-this.handR.rot3);
this.handR.ang4=2*Math.PI/360*(360-this.handR.rot4-this.handR.rot3);
this.drawer(this.hand1,1,0,this.handR.x1,this.handR.y1,1,1,1,360-this.handR.rot2,-10,-13);
this.handR.x2=this.handR.x1+Math.cos(this.handR.ang2)*(this.hand1.width-10);
this.handR.y2=this.handR.y1+Math.sin(this.handR.ang2)*(this.hand1.width-10);
this.drawer(this.hand2,1,0,this.handR.x2,this.handR.y2,1,1,1,360-this.handR.rot3,
-5,-5);
this.handR.ang3=2*Math.PI/360*(360-this.handR.rot3);
this.handR.x3=this.handR.x2+Math.cos(this.handR.ang3)*(this.hand2.width-4);
this.handR.y3=this.handR.y2+Math.sin(this.handR.ang3)*(this.hand2.width-5);
this.drawer(this.clam,2,this.handR.clam?0:1,this.handR.x3,this.handR.y3,1,1,1,360-this.handR.rot3-this.handR.rot4,-4,-22);
for(var b=0;
5>b;
b++)this.carz["x"+b]-=1,-100>this.carz["x"+b]&&(this.carz["x"+b]=590),this.drawer(this["car"+b],1,0,this.carz["x"+b],360-this["car"+b].height)
}
})
});

ig.baked=!0;

ig.module("game.entities.confetti-generator").requires("impact.entity").defines(function(){
EntityConfettiGenerator=ig.Entity.extend({
size:{
x:20,y:23
},colour1:{
r:0,g:0,b:0
},colour2:{
r:255,g:255,b:255
},colour3:{
r:4,g:255,b:211
},confettiArea:{
x:640,y:480
},particles:[],_MAXPARTICLES:25,zIndex:500,tilt:Math.floor(10*Math.random())-10,tiltAngleIncremental:0.07*Math.random()+0.05,tiltAngle:0,angle:0,TiltChangeCountdown:5,init:function(b,c,d){
this.parent(b,c,d);
this._MAXPARTICLES=5<d.score&&10>=d.score?50:
10<d.score&&15>=d.score?100:25;
for(b=0;
b<this._MAXPARTICLES;
b++){
this.randomColour=Math.floor(3*Math.random()+1);
switch(this.randomColour){
case 1:this.colour=this.colour1;
break;
case 2:this.colour=this.colour2;
break;
case 3:this.colour=this.colour3
}this.particles.push({
x:Math.random()*this.confettiArea.x,y:Math.random()*this.confettiArea.y,r:this.randomFromTo(5,30),d:Math.random()*this._MAXPARTICLES+10,color:"rgb("+this.colour.r+","+this.colour.g+","+this.colour.b+")",tilt:Math.floor(10*Math.random())-
10,tiltAngleIncremental:0.07*Math.random()+0.05,tiltAngle:0
})
}
},update:function(){
this.angle+=0.01;
this.tiltAngle+=0.1;
this.TiltChangeCountdown--;
for(var b=0;
b<this._MAXPARTICLES;
b++){
var c=this.particles[b];
c.tiltAngle+=c.tiltAngleIncremental;
c.y+=(Math.cos(this.angle+c.d)+1+c.r/2)/2;
c.x+=Math.sin(this.angle);
c.tilt=15*Math.sin(c.tiltAngle-b/3);
if(c.x>this.confettiArea.x+5||-5>c.x||c.y>this.confettiArea.y)this.particles[b]=0<b%5||0==b%2?{
x:Math.random()*this.confettiArea.x,y:-10,r:c.r,d:c.d,color:c.color,
tilt:Math.floor(10*Math.random())-10,tiltAngle:c.tiltAngle,tiltAngleIncremental:c.tiltAngleIncremental
}:0<Math.sin(this.angle)?{
x:-5,y:Math.random()*this.confettiArea.y,r:c.r,d:c.d,color:c.color,tilt:Math.floor(10*Math.random())-10,tiltAngleIncremental:c.tiltAngleIncremental
}:{
x:this.confettiArea.x+5,y:Math.random()*this.confettiArea.y,r:c.r,d:c.d,color:c.color,tilt:Math.floor(10*Math.random())-10,tiltAngleIncremental:c.tiltAngleIncremental
}
}this.parent()
},draw:function(){
var b=ig.system.context;

b.save();
for(var c=0;
c<this._MAXPARTICLES;
c++){
var d=this.particles[c];
b.beginPath();
b.lineWidth=d.r/2;
b.strokeStyle=d.color;
b.moveTo(d.x+d.tilt+d.r/4,d.y);
b.lineTo(d.x+d.tilt,d.y+d.tilt+d.r/4);
b.stroke()
}b.restore();
this.parent()
},randomFromTo:function(b,c){
return Math.floor(Math.random()*(c-b+1)+b)
}
})
});
ig.baked=!0;

ig.module("game.entities.plain-over").requires("game.entities.plain","game.entities.plain-week-but","game.entities.plain-header","game.entities.plain-score","game.entities.plain-game2","game.entities.confetti-generator").defines(function(){
EntityPlainOver=EntityPlain.extend({
gravityFactor:0,type:ig.Entity.TYPE.B,size:{
x:50,y:50
},zIndex:100,textSize:[27,128,31],name:"plain-over",textY:[183,327,419],texts:[],col:["black","white","white","#04ffd3"],scene:0,alpha:1,sc:1,oriSc:0,textSc:0,gear:new ig.Image("media/graphics/sprites/settings-button.png"),
head:new ig.Image("media/graphics/sprites/header.png"),init:function(b,c,d){
ig.global.wm||(this.parent(b,c,d),this.todaysDate=this.getTodaysDate(),this.texts=["YOUR SCORE",this.getScore(ig.game.storage.get(this.todaysDate).length-1)],this.game2=ig.game.spawnEntity(EntityPlainGame2,0,0),this.pointer=ig.game.spawnEntity(EntityPointer,0,0),this.week=ig.game.spawnEntity(EntityPlainWeekBut,179,359),this.head=ig.game.spawnEntity(EntityPlainHeader,0,10),this.score=ig.game.spawnEntity(EntityPlainScore,0,
0,{
score:this.getScore(ig.game.storage.get(this.todaysDate).length-1)
}),this.con=ig.game.spawnEntity(EntityConfettiGenerator,0,0,{
score:this.score
}))
},update:function(){
this.parent();
this.rot=(this.rot+1)%360
},getScore:function(b){
if(!this.checkObjectForNull(ig.game.storage)&&ig.game.storage.isSet(this.todaysDate))return console.log(),ig.game.storage.get(this.todaysDate)[b]
},ready:function(){
this.parent()
},draw:function(){
this.parent()
}
})
});
ig.baked=!0;

ig.module("game.levels.over").requires("impact.image","game.entities.plain-over").defines(function(){
LevelOver={
entities:[{
type:"EntityPlainOver",x:0,y:0
}],layer:[{
name:"new_layer_0",width:20,height:15,linkWithCollision:!1,visible:!0,tilesetName:"media/graphics/sprites/goBG.png",repeat:!1,preRender:!1,distance:"1",tilesize:32,foreground:!1,data:[[1,2,3,4,5,6,7,8,9,10,11,12,13,14,15,16,17,18,19,20],[21,22,23,24,25,26,27,28,29,30,31,32,33,34,35,36,37,38,39,40],[41,42,43,44,45,46,47,48,49,50,51,52,53,
54,55,56,57,58,59,60],[61,62,63,64,65,66,67,68,69,70,71,72,73,74,75,76,77,78,79,80],[81,82,83,84,85,86,87,88,89,90,91,92,93,94,95,96,97,98,99,100],[101,102,103,104,105,106,107,108,109,110,111,112,113,114,115,116,117,118,119,120],[121,122,123,124,125,126,127,128,129,130,131,132,133,134,135,136,137,138,139,140],[141,142,143,144,145,146,147,148,149,150,151,152,153,154,155,156,157,158,159,160],[161,162,163,164,165,166,167,168,169,170,171,172,173,174,175,176,177,178,179,180],[181,182,183,184,185,186,187,
188,189,190,191,192,193,194,195,196,197,198,199,200],[201,202,203,204,205,206,207,208,209,210,211,212,213,214,215,216,217,218,219,220],[221,222,223,224,225,226,227,228,229,230,231,232,233,234,235,236,237,238,239,240],[241,242,243,244,245,246,247,248,249,250,251,252,253,254,255,256,257,258,259,260],[261,262,263,264,265,266,267,268,269,270,271,272,273,274,275,276,277,278,279,280],[281,282,283,284,285,286,287,288,289,290,291,292,293,294,295,296,297,298,299,300]]
}]
};
LevelOverResources=[new ig.Image("media/graphics/sprites/goBG.png")]
});

ig.baked=!0;
ig.module("game.entities.bar").requires("impact.entity").defines(function(){
EntityBar=ig.Entity.extend({
size:{
x:40,y:10
},animSheet:new ig.AnimationSheet("media/graphics/sprites/bar.png",40,10),init:function(b,c,d){
this.parent(b,c,d);
this.addAnim("grey",1,[d.animNumber]);
this.addAnim("white",1,[d.animNumber])
}
})
});
ig.baked=!0;

ig.module("game.entities.bar-chart").requires("impact.entity","game.entities.bar").defines(function(){
EntityBarChart=ig.Entity.extend({
size:{
x:48,y:48
},sizeOfFont:{
dates:21,theTitle:50,mainDate:30
},intervalTimes:{
fallingBlock:0.02,textDrawingAcross:0.1,textDrawingAbove:0.2
},offset:{
datesX:18,datesY:390,bar:-100
},text:{
theTitle:_STRINGS.Game.weeklyScoreChart
},spacing:{
titleY:55,line:10,currentDateTextY:50,lineDateY:43,chartY:270,baselineY:20
},dayPositions:[55,110,165,220,275,330,385],spawnPositions:{
leftIndicatorX:8,
indicatorY:240,rightIndicatorX:432
},barSize:{
y:10,x:40
},firstPlayKey:"firstTime",lineLength:150,lineThickness:2,bottomLineLength:0,bottomLineThickness:6,currentNumberOfBlocks:0,currentTextIndex:0,highestBlockIndex:0,thisWeeksScores:[],thisWeeksInitialScores:[],highestScoreThisWeek:0,numberOfGreyBarsToDraw:Array(7),numberOfWhiteBarsToDraw:Array(7),currentIndex:0,currentInnerIndex:0,done:!1,blockColor:{
grey:"#D9D9D9",white:"#FFFFFF",blue:"#3DA5C0",darkBlue:"#27697A"
},xBlockIndex:0,yBlockIndex:0,zIndex:1,
datesDayMonth:[],debug:!0,init:function(b,c,d){
this.parent(b,c,d);
this.firstPlayDate=new Date(ig.game.storage.get(this.firstPlayKey));
this.drawTimer=new ig.Timer;
this.innerDrawTimer=new ig.Timer;
this.innerDrawTextTimer=new ig.Timer;
this.spawnBlockTimer=new ig.Timer;
ig.system.context.font=this.sizeOfFont.dates+"px tex";
this.today=d.result.today;
this.weekStartDate=this._RESULTWEEKSTARTDATE=d.result.weekStart;
b=d.result.dateKeys.length;
this.getDatesToDraw(b,d.result.weekStart);
this.getInitialScores(b,
d.result.dateKeys);
this.getTotalScores(b,d.result.dateKeys);
this.calculateNumberOfBarsToDraw();
this.currentDate=d.result.date;
this.currentDateText=this.currentDate.getFullYear()
},update:function(){
null!=this.firstPlayDate&&this.firstPlayDate.getDate()>=this.weekStartDate.getDate()&&this.firstPlayDate.getMonth()>=this.weekStartDate.getMonth()&&this.firstPlayDate.getFullYear()>=this.weekStartDate.getFullYear()&&null!=this.leftIndicator&&(this.leftIndicator.kill(),this.leftIndicator=null);
this.rightIndicatorClick();

this.leftIndicatorClick();
this.weekStartDate.getDate()==this._RESULTWEEKSTARTDATE.getDate()&&this.weekStartDate.getMonth()==this._RESULTWEEKSTARTDATE.getMonth()&&this.weekStartDate.getFullYear()==this._RESULTWEEKSTARTDATE.getFullYear()&&null!=this.rightIndicator&&(this.rightIndicator.kill(),this.rightIndicator=null);
this.parent()
},draw:function(){
this.drawText();
this.drawBarChart();
this.parent()
},rightIndicatorClick:function(){
null!=this.rightIndicator&&this.rightIndicator.click&&(this.highestScoreThisWeek=
this.currentTextIndex=this.currentInnerIndex=this.currentIndex=0,this.killAllBlocks(),this.recalculate(7),this.currentDateText=this.weekStartDate.getFullYear(),this.spawning=!0,this.rightIndicator.click=!1)
},leftIndicatorClick:function(){
null!=this.leftIndicator&&this.leftIndicator.click&&(this.highestScoreThisWeek=this.currentTextIndex=this.currentInnerIndex=this.currentIndex=0,this.killAllBlocks(),this.recalculate(-7),this.currentDateText=this.weekStartDate.getFullYear(),this.weekStartDate!=this._RESULTWEEKSTARTDATE&&
this.checkObjectForNull(this.rightIndicator)&&(this.rightIndicator=ig.game.spawnEntity(EntityNextIndicator,this.pos.x+this.spawnPositions.rightIndicatorX,this.pos.y+this.spawnPositions.indicatorY,{
animNumber:0
})),this.spawning=!0,this.tex.click=!1)
},recalculate:function(b){
this.weekStartDate=new Date(this.weekStartDate.getFullYear(),this.weekStartDate.getMonth(),this.weekStartDate.getDate()+b);
b=this.thisWeeksScores.length;
this.getDatesToDraw(b,this.weekStartDate);
var c=this.getNewDateKeys();
this.getInitialScores(b,
c);
this.getTotalScores(b,c);
this.calculateNumberOfBarsToDraw()
},getNewDateKeys:function(){
var b=Array(7);
for(index=0;
index<b.length;
index++){
var c=new Date(this.weekStartDate.getFullYear(),this.weekStartDate.getMonth(),this.weekStartDate.getDate()+index);
b[index]=this.getFormattedDateKey(c)
}return b
},getFormattedDateKey:function(b){
return b.getDate()+":"+(b.getMonth()+1)+":"+b.getFullYear()
},getInitialScores:function(b,c){
for(index=0;
index<b;
index++){
var d=ig.game.storage.get(c[index]);
this.thisWeeksInitialScores[index]=
this.checkObjectForNull(d)?0:d[0]
}
},getTotalScores:function(b,c){
for(index=0;
index<b;
index++){
var d=0,e=ig.game.storage.get(c[index]);
if(this.checkObjectForNull(e))this.thisWeeksScores[index]=0;
else{
for(newIndex=0;
newIndex<e.length;
newIndex++)var g=parseInt(e[newIndex]),d=d+g;
d>this.highestScoreThisWeek&&(this.highestScoreThisWeek=d);
this.thisWeeksScores[index]=d
}
}
},getDatesToDraw:function(b,c){
for(index=0;
index<b;
index++){
var d=new Date(c.getFullYear(),c.getMonth(),c.getDate()+index);
this.datesDayMonth[index]=
this.getFormattedDateDisplay(d)
}
},calculateNumberOfBarsToDraw:function(){
for(var b=Math.floor(this.highestScoreThisWeek/10);
10<this.highestScoreThisWeek/b;
)b++;
for(index=0;
index<this.numberOfGreyBarsToDraw.length;
index++)this.numberOfGreyBarsToDraw[index]=Math.floor(this.thisWeeksScores[index]/b);
for(index=0;
index<this.numberOfWhiteBarsToDraw.length;
index++)this.numberOfWhiteBarsToDraw[index]=Math.floor(this.thisWeeksInitialScores[index]/b)
},getFormattedDateDisplay:function(b){
return b.getDate()+
"/"+(b.getMonth()+1)
},fillTextTotalScore:function(b,c,d){
var e=ig.system.context;
e.save();
e.fillStyle="white";
e.textAlign="start";
e.font=this.sizeOfFont.dates+"px tex";
e.fillText(b,c,d);
e.restore()
},checkObjectForNull:function(b){
return null==b||void 0==b?!0:!1
},spawnBlocks:function(b,c,d,e,g){
this.checkObjectForNull(this.blocks)&&(this.blocks=[]);
d={
animNumber:d
};
this.blocks.push(ig.game.spawnEntity(EntityBar,b,c,d));
this.blocks[this.currentNumberOfBlocks].tween({
pos:{
x:e,y:g
}
},1,{
easing:ig.Tween.Easing.Bounce.EaseOut
}).start();

this.currentNumberOfBlocks++
},spawnAllBlocks:function(){

},killAllBlocks:function(){
this.spawning=!1;
if(null!=this.blocks){
for(index=0;
index<this.blocks.length;
index++)this.blocks[index].kill();
this.currentNumberOfBlocks=0
}this.blocks=null
},drawBarChart:function(){
this.drawTimer.delta()>this.intervalTimes.textDrawingAcross&&!this.done&&(this.currentIndex<this.datesDayMonth.length&&this.currentIndex++,this.drawTimer.reset());
this.innerDrawTimer.delta()>this.intervalTimes.textDrawingAbove&&!this.done&&
(this.currentInnerIndex++,this.innerDrawTimer.reset());
for(index=0;
index<this.datesDayMonth.length&&index<=this.currentIndex;
index++){
var b=this.pos.y+this.spacing.titleY+this.spacing.lineDateY+this.spacing.chartY-this.bottomLineThickness-this.spacing.baselineY-(10+this.barSize.y);
for(innerIndex=0;
innerIndex<this.numberOfGreyBarsToDraw[index]&&innerIndex<=this.currentInnerIndex;
innerIndex++)this.datesDayMonth[index]===this.getFormattedDateDisplay(this.today)&&this.currentDateText===this.today.getFullYear()?
(this.drawBlock(this.pos.x+this.dayPositions[index]+80,this.pos.y+this.spacing.titleY+this.spacing.lineDateY+this.spacing.chartY-this.bottomLineThickness-this.spacing.baselineY-(10+this.barSize.y)*innerIndex,this.blockColor.darkBlue,this.barSize.x,this.barSize.y),innerIndex<this.numberOfWhiteBarsToDraw[index]&&this.drawBlock(this.pos.x+this.dayPositions[index]+80,this.pos.y+this.spacing.titleY+this.spacing.lineDateY+this.spacing.chartY-this.bottomLineThickness-this.spacing.baselineY-(10+this.barSize.y)*
innerIndex,this.blockColor.blue,this.barSize.x,this.barSize.y)):(this.drawBlock(this.pos.x+this.dayPositions[index]+80,this.pos.y+this.spacing.titleY+this.spacing.lineDateY+this.spacing.chartY-this.bottomLineThickness-this.spacing.baselineY-(10+this.barSize.y)*innerIndex,this.blockColor.grey,this.barSize.x,this.barSize.y),innerIndex<this.numberOfWhiteBarsToDraw[index]&&this.drawBlock(this.pos.x+this.dayPositions[index]+80,this.pos.y+this.spacing.titleY+this.spacing.lineDateY+this.spacing.chartY-this.bottomLineThickness-
this.spacing.baselineY-(10+this.barSize.y)*innerIndex,this.blockColor.white,this.barSize.x,this.barSize.y)),b=this.pos.y+this.spacing.titleY+this.spacing.lineDateY+this.spacing.chartY-this.bottomLineThickness-this.spacing.baselineY-(10+this.barSize.y)*(innerIndex+1);
this.fillTextTotalScore(this.thisWeeksScores[index],this.pos.x+this.dayPositions[index]+this.barSize.x/4+80,b+this.spacing.baselineY/5);
index>this.datesDayMonth.length&&(this.done=!0)
}
},drawText:function(){
var b=ig.system.context;
b.save();

b.fillStyle="white";
b.textAlign="start";
b.font=this.sizeOfFont.theTitle+"px tex";
b.fillText(this.text.theTitle,this.pos.x+desktopWidth/2-b.measureText(this.text.theTitle).width/2,this.pos.y+this.spacing.titleY);
b.font=this.sizeOfFont.mainDate+"px tex";
var c=ig.system.context.measureText(this.currentDateText).width,d=this.pos.x+desktopWidth/2-c/2,c=this.pos.x+desktopWidth/2+c/2;
b.fillText(this.currentDateText,d,this.pos.y+this.spacing.titleY+this.spacing.currentDateTextY);
b.beginPath();
b.moveTo(d-
this.spacing.line,this.pos.y+this.spacing.titleY+this.spacing.lineDateY);
b.lineTo(d-this.lineLength,this.pos.y+this.spacing.titleY+this.spacing.lineDateY);
b.moveTo(c+this.spacing.line,this.pos.y+this.spacing.titleY+this.spacing.lineDateY);
b.lineTo(c+this.lineLength,this.pos.y+this.spacing.titleY+this.spacing.lineDateY);
b.lineWidth=this.lineThickness;
b.strokeStyle="white";
b.stroke();
b.beginPath();
b.moveTo(d-this.lineLength,this.pos.y+this.spacing.titleY+this.spacing.lineDateY+this.spacing.chartY);

b.lineTo(c+this.lineLength,this.pos.y+this.spacing.titleY+this.spacing.lineDateY+this.spacing.chartY);
b.lineWidth=this.bottomLineThickness;
b.stroke();
0.05<this.innerDrawTextTimer.delta()&&(this.currentTextIndex<this.datesDayMonth.length&&this.currentTextIndex++,this.innerDrawTextTimer.reset());
for(index=0;
index<=this.currentTextIndex;
index++)b.textAlign="center",this.getFormattedDateDisplay(this.today),b.fillStyle="white",b.font=this.sizeOfFont.dates+"px tex",b.fillText(this.datesDayMonth[index],
this.pos.x+this.dayPositions[index]+this.barSize.x/2+80,this.pos.y+this.spacing.titleY+this.spacing.lineDateY+this.spacing.chartY+this.bottomLineThickness+this.sizeOfFont.dates);
b.restore()
},drawWhiteBlock:function(b,c,d,e){
var g=ig.system.context;
g.save();
g.fillStyle=this.blockColor.white;
g.fillRect(b,c,d,e);
g.restore()
},drawGreyBlock:function(b,c,d,e){
var g=ig.system.context;
g.save();
g.fillStyle=this.blockColor.grey;
g.fillRect(b,c,d,e);
g.restore()
},drawBlock:function(b,c,d,e,g){
var m=ig.system.context;

m.save();
m.fillStyle=d;
m.fillRect(b,c,e,g);
m.restore()
}
})
});
ig.baked=!0;

ig.module("game.entities.result").requires("impact.entity").defines(function(){
EntityResult=ig.Entity.extend({
size:{
x:48,y:48
},sizeOfFont:{
theTitle:35,days:30
},zIndex:1,dateKeys:[0,1,2,3,4,5,6],text:{
theTitle:_STRINGS.Game.thisWeekScore
},totalScore:[],dayText:[_STRINGS.Game.Mon,_STRINGS.Game.Tue,_STRINGS.Game.Wed,_STRINGS.Game.Thu,_STRINGS.Game.Fri,_STRINGS.Game.Sat,_STRINGS.Game.Sun],highestScore:0,name:"this week's result",spacing:{
titleY:50,daysX:110,daysY:30,indicatorY:5,scoreX:-100,indicatorX:180
},
spawnPositions:{
indicatorX:0,indicatorY:0
},init:function(b,c,d){
this.parent(b,c,d);
this.today=new Date;
this.todaysDate=this.getTodaysDate();
this.getThisWeeksKeys();
this.processScore();
this.getHighestScorePosition()
},update:function(){
this.parent()
},draw:function(){
ig.system.context.save();
ig.system.context.fillStyle="#174560";
ig.system.context.textAlign="start";
ig.system.context.font=this.sizeOfFont.theTitle+"px tex";
ig.system.context.fillText(this.text.theTitle,this.pos.x+desktopWidth/2-ig.system.context.measureText(this.text.theTitle).width/
2,this.pos.y+this.spacing.titleY);
ig.system.context.textAlign="left";
ig.system.context.font=this.sizeOfFont.days+"px tex";
for(index=0;
index<this.dayText.length;
index++)ig.system.context.fillText(this.dayText[index],this.pos.x+desktopWidth/2-this.spacing.daysX,this.pos.y+this.spacing.titleY+this.spacing.daysY*(index+1));
ig.system.context.textAlign="right";
for(index=0;
index<this.totalScore.length;
index++)ig.system.context.fillText(this.totalScore[index],this.pos.x+desktopWidth/2-this.spacing.scoreX,
this.pos.y+this.spacing.titleY+this.spacing.daysY*(index+1));
ig.system.context.textAlign="start";
ig.system.context.restore();
this.parent()
},getTodaysDate:function(){
this.date=new Date;
return this.date.getDate()+":"+(this.date.getMonth()+1)+":"+this.date.getFullYear()
},getFormattedDateKey:function(b){
return b.getDate()+":"+(b.getMonth()+1)+":"+b.getFullYear()
},getThisWeeksKeys:function(){
var b=this.date.getDay();
this.weekStart=new Date;
switch(b){
case 0:this.weekStart=new Date(this.date.getFullYear(),
this.date.getMonth(),this.date.getDate()-6);
break;
case 1:this.weekStart=new Date(this.date.getFullYear(),this.date.getMonth(),this.date.getDate());
break;
case 2:this.weekStart=new Date(this.date.getFullYear(),this.date.getMonth(),this.date.getDate()-1);
break;
case 3:this.weekStart=new Date(this.date.getFullYear(),this.date.getMonth(),this.date.getDate()-2);
break;
case 4:this.weekStart=new Date(this.date.getFullYear(),this.date.getMonth(),this.date.getDate()-3);
break;
case 5:this.weekStart=new Date(this.date.getFullYear(),
this.date.getMonth(),this.date.getDate()-4);
break;
case 6:this.weekStart=new Date(this.date.getFullYear(),this.date.getMonth(),this.date.getDate()-5)
}for(index=0;
index<this.dateKeys.length;
index++)b=new Date(this.weekStart.getFullYear(),this.weekStart.getMonth(),this.weekStart.getDate()+index),this.dateKeys[index]=this.getFormattedDateKey(b)
},processScore:function(){
var b=this.highScoreIndex=0;
for(index=0;
index<this.dateKeys.length;
index++){
var c=0;
this.scoreArray=ig.game.storage.get(this.dateKeys[index]);

if(!this.checkObjectForNull(this.scoreArray)){
for(newIndex=0;
newIndex<this.scoreArray.length;
newIndex++)var d=parseInt(this.scoreArray[newIndex]),c=c+d;
c>b&&(b=c,this.highScoreIndex=index)
}this.totalScore[index]=c
}
},checkObjectForNull:function(b){
return null==b||void 0==b?!0:!1
},getHighestScorePosition:function(){
this.spawnPositions.indicatorX=this.pos.x+desktopWidth/2-this.spacing.indicatorX;
this.spawnPositions.indicatorY=this.pos.y+this.spacing.titleY+this.spacing.indicatorY+this.spacing.daysY*
this.highScoreIndex
}
})
});
ig.baked=!0;

ig.module("game.entities.result-week-but").requires("game.entities.plain").defines(function(){
EntityResultWeekBut=EntityPlain.extend({
gravityFactor:0,type:ig.Entity.TYPE.B,size:{
x:316,y:104
},zIndex:100,textSize:26,seq:0,targ:{
x:10,y:0
},name:"plain-house",scene:0,alpha:1,sc:0.6,oriSc:0,startT:!0,tweening:!1,tweenTime:0,tweenTimer:new ig.Timer,clickTimer:new ig.Timer,clickTime:1.2,animSheet:new ig.AnimationSheet("media/graphics/sprites/week.png",316,104),init:function(b,c,d){
ig.global.wm||(this.pointer=
ig.game.getEntitiesByType(EntityPointer)[0],this.seq=d.seq,b=-300,c=100+this.seq*(this.size.y*this.sc+2),this.tweenTime=0.2+0.1*this.seq,this.tweenTimer.reset(),this.parent(b,c,d),this.addAnim("idle",1,[0],!0),this.currentAnim=this.anims.idle,this.setScale(this.sc,this.sc),this.texts=[_STRINGS.Game.weeklyScoreChart,_STRINGS.Game.home,_STRINGS.Game.play,_STRINGS.Game.howToPlay,_STRINGS.Game.thisWeekScore])
},clicked:function(){
ig.soundHandler.playSound(ig.soundHandler.SOUNDID.up)
},clicking:function(){
this.setScale(0.59,
0.59)
},released:function(){
ig.soundHandler.playSound(ig.soundHandler.SOUNDID.down);
switch(this.seq){
case 0:this.clickTimer.delta()>this.clickTime&&(this.clickTimer.reset(),this.board.fadeOut(),this.seq=4);
break;
case 1:ig.game.director.jumpTo(LevelHome);
break;
case 2:ig.game.director.jumpTo(LevelGame);
break;
case 3:ig.game.showTut=!0;
this.setScore("tut");
ig.game.director.jumpTo(LevelGame);
break;
case 4:this.clickTimer.delta()>this.clickTime&&(this.clickTimer.reset(),this.chart.fadeOut(),this.seq=0)
}
},
update:function(){
this.parent();
!0==this.startT&&this.tweenTimer.delta()>this.tweenTime&&(this.startT=!1,this.tweener());
this.pointer.hoveringItem==this&&this.setScale(0.62,0.62)
},idle:function(){
this.setScale(this.sc,this.sc)
},ready:function(){
this.parent();
this.header=ig.game.getEntitiesByType(EntityResultHeader)[0];
this.board=ig.game.getEntitiesByType(EntityResultBoard)[0];
this.chart=ig.game.getEntitiesByType(EntityResultChart)[0]
},tweener:function(){
this.tween({
pos:{
x:this.targ.x+5
}
},0.4,{
onComplete:function(){
this.tween({
pos:{
x:this.targ.x
}
},
0.3,{
onComplete:function(){

}.bind(this),easing:ig.Tween.Easing.Back.EaseOut
}).start()
}.bind(this),easing:ig.Tween.Easing.Back.EaseOut
}).start()
},draw:function(){
var b=ig.system.context;
this.parent();
this.textSet2(21,"#04ffd3");
this.textDraw(this.texts[this.seq],this.pos.x+this.size.x/2-b.measureText(this.texts[this.seq]).width/2+20,this.pos.y+this.size.y/2+11.5-2)
}
})
});
ig.baked=!0;

ig.module("game.entities.result-header").requires("game.entities.plain").defines(function(){
EntityResultHeader=EntityPlain.extend({
gravityFactor:0,type:ig.Entity.TYPE.B,size:{
x:640,y:89
},zIndex:100,textSize:[33,13],rot:0,name:"plain-house",scene:0,alpha:1,sc:1,oriSc:0,textY:[56,80],gear:new ig.Image("media/graphics/sprites/settings-button.png"),animSheet:new ig.AnimationSheet("media/graphics/sprites/resultHeader.png",640,89),init:function(b,c,d){
ig.global.wm||(this.targY=c,this.parent(b,c-100,d),
this.addAnim("idle",1,[0],!0),this.currentAnim=this.anims.idle,this.texts=_STRINGS.Game.thisWeekScore)
},update:function(){
this.parent();
this.rot=(this.rot+2)%360
},ready:function(){
this.parent();
this.tween({
pos:{
y:this.targY+10
}
},0.4,{
onComplete:function(){
this.tween({
pos:{
y:this.targY
}
},0.3,{
onComplete:function(){

}.bind(this),easing:ig.Tween.Easing.Back.EaseOut
}).start()
}.bind(this),easing:ig.Tween.Easing.Back.EaseOut
}).start()
},draw:function(){
var b=ig.system.context;
this.parent();
this.textSet2(this.textSize[0],
"white");
this.drawer(this.gear,1,0,320-b.measureText(this.texts).width/2-this.gear.width/2,this.pos.y+22+this.gear.height/2,1,1,1,this.rot,-(this.gear.width/2),-(this.gear.height/2));
this.drawer(this.gear,1,0,320+b.measureText(this.texts).width/2+this.gear.width/2,this.pos.y+22+this.gear.height/2,1,1,1,this.rot,-(this.gear.width/2),-(this.gear.height/2));
this.textDraw(this.texts,320-b.measureText(this.texts).width/2,this.pos.y+this.textY[0])
}
})
});
ig.baked=!0;

ig.module("game.entities.result-board").requires("game.entities.plain").defines(function(){
EntityResultBoard=EntityPlain.extend({
gravityFactor:0,type:ig.Entity.TYPE.B,size:{
x:419,y:368
},zIndex:100,textSize:27,name:"plain-board",dateKeys:[0,1,2,3,4,5,6],totalScore:[],scene:0,alpha:1,rot:0,sc:1,oriSc:0,textY:[56,80],gear:new ig.Image("media/graphics/sprites/resultGear.png"),animSheet:new ig.AnimationSheet("media/graphics/sprites/resultBoard.png",419,368),dayText:[_STRINGS.Game.Mon,_STRINGS.Game.Tue,
_STRINGS.Game.Wed,_STRINGS.Game.Thu,_STRINGS.Game.Fri,_STRINGS.Game.Sat,_STRINGS.Game.Sun],init:function(b,c,d){
ig.global.wm||(this.targX=b,this.parent(640,c,d),this.addAnim("idle",1,[0],!0),this.currentAnim=this.anims.idle,this.today=new Date,this.todaysDate=this.getTodaysDate(),this.getThisWeeksKeys(),this.processScore(),this.texts=[_STRINGS.Game.thisWeekScore])
},update:function(){
this.parent();
this.rot=(this.rot+2)%360
},fadeOut:function(){
this.tween({
pos:{
x:this.targX+20
}
},0.2,{
onComplete:function(){
this.header.texts=
_STRINGS.Game.week;
this.chart.redraw();
this.chart.fadeIn();
this.tween({
pos:{
x:640
}
},0.3,{
onComplete:function(){

}.bind(this),easing:ig.Tween.Easing.Back.EaseOut
}).start()
}.bind(this),easing:ig.Tween.Easing.Back.EaseOut
}).start()
},fadeIn:function(){
this.tween({
pos:{
x:this.targX+20
}
},0.4,{
onComplete:function(){
ig.soundHandler.playSound(ig.soundHandler.SOUNDID.tile);
this.tween({
pos:{
x:this.targX
}
},0.3,{
onComplete:function(){

}.bind(this),easing:ig.Tween.Easing.Back.EaseOut
}).start()
}.bind(this),easing:ig.Tween.Easing.Back.EaseOut
}).start()
},
ready:function(){
this.parent();
this.fadeIn();
this.header=ig.game.getEntitiesByType(EntityResultHeader)[0];
this.chart=ig.game.getEntitiesByType(EntityResultChart)[0]
},getTodaysDate:function(){
this.date=new Date;
return this.date.getDate()+":"+(this.date.getMonth()+1)+":"+this.date.getFullYear()
},getFormattedDateKey:function(b){
return b.getDate()+":"+(b.getMonth()+1)+":"+b.getFullYear()
},getThisWeeksKeys:function(){
var b=this.date.getDay();
this.weekStart=new Date;
switch(b){
case 0:this.weekStart=new Date(this.date.getFullYear(),
this.date.getMonth(),this.date.getDate()-6);
break;
case 1:this.weekStart=new Date(this.date.getFullYear(),this.date.getMonth(),this.date.getDate());
break;
case 2:this.weekStart=new Date(this.date.getFullYear(),this.date.getMonth(),this.date.getDate()-1);
break;
case 3:this.weekStart=new Date(this.date.getFullYear(),this.date.getMonth(),this.date.getDate()-2);
break;
case 4:this.weekStart=new Date(this.date.getFullYear(),this.date.getMonth(),this.date.getDate()-3);
break;
case 5:this.weekStart=new Date(this.date.getFullYear(),
this.date.getMonth(),this.date.getDate()-4);
break;
case 6:this.weekStart=new Date(this.date.getFullYear(),this.date.getMonth(),this.date.getDate()-5)
}for(index=0;
index<this.dateKeys.length;
index++)b=new Date(this.weekStart.getFullYear(),this.weekStart.getMonth(),this.weekStart.getDate()+index),this.dateKeys[index]=this.getFormattedDateKey(b)
},processScore:function(){
var b=this.highScoreIndex=0;
for(index=0;
index<this.dateKeys.length;
index++){
var c=0;
this.scoreArray=ig.game.storage.get(this.dateKeys[index]);

if(!this.checkObjectForNull(this.scoreArray)){
for(newIndex=0;
newIndex<this.scoreArray.length;
newIndex++)var d=parseInt(this.scoreArray[newIndex]),c=c+d;
c>b&&(b=c,this.highScoreIndex=index)
}9999<c&&(c=9999);
this.totalScore[index]=c
}
},checkObjectForNull:function(b){
return null==b||void 0==b?!0:!1
},draw:function(){
var b=ig.system.context;
this.parent();
for(var c=0;
c<this.dayText.length;
c++)c==this.highScoreIndex?(this.drawer(this.gear,1,0,this.pos.x+70,58+this.pos.y+45*c-this.gear.height/2,1,1,1,this.rot,
-(this.gear.width/2),-(this.gear.height/2)),this.drawer(this.gear,1,0,this.pos.x+350,58+this.pos.y+45*c-this.gear.height/2,1,1,1,this.rot,-(this.gear.width/2),-(this.gear.height/2)),this.textSet2(this.textSize,"#04ffd3"),this.textDraw(this.dayText[c],this.pos.x+102,55+this.pos.y+45*c),this.textSet2(this.textSize,"#04ffd3")):(this.textSet2(this.textSize,"white"),this.textDraw(this.dayText[c],this.pos.x+102,55+this.pos.y+45*c),this.textSet2(this.textSize,"white")),this.textDraw(this.totalScore[c],this.pos.x+
300-b.measureText(this.totalScore[c]).width/2,55+this.pos.y+45*c)
}
})
});
ig.baked=!0;

ig.module("game.entities.result-next").requires("game.entities.plain").defines(function(){
EntityResultNext=EntityPlain.extend({
click:!1,size:{
x:18,y:34
},type:ig.Entity.TYPE.B,animSheet:new ig.AnimationSheet("media/graphics/sprites/arrow.png",18,34),initialScale:0,targetScale:0.5,hide:!1,scaleIncrements:0.05,scaleAxis:{
xAxis:!0,yAxis:!0
},name:"nextIndicator",zIndex:300,init:function(b,c,d){
this.parent(b,c,d);
this.addAnim("right",1,[d.animNumber]);
this.addAnim("left",1,[d.animNumber]);
this.currentScale=
this.initialScale
},update:function(){
this.parent()
},idle:function(){
this.setScale(1,1)
},draw:function(){
this.hide||this.parent()
},clicked:function(){
this.click=!0;
this.setScale(0.9,0.9)
}
})
});
ig.baked=!0;

ig.module("game.entities.result-chart").requires("game.entities.plain","game.entities.result-next").defines(function(){
EntityResultChart=EntityPlain.extend({
gravityFactor:0,type:ig.Entity.TYPE.B,size:{
x:419,y:368
},zIndex:100,textSize:27,firstGen:!1,name:"plain-chart",sizeOfFont:{
dates:21,theTitle:50,mainDate:30
},intervalTimes:{
fallingBlock:0.02,textDrawingAcross:0.1,textDrawingAbove:0.2
},offset:{
x:0,y:0,datesX:18,datesY:390,bar:-100
},text:{
theTitle:_STRINGS.Game.weeklyScoreChart
},spacing:{
titleY:0,
line:0,currentDateTextY:50,lineDateY:20,chartY:270,baselineY:20
},dayPositions:[25,80,135,190,245,300,355],spawnPositions:{
leftIndicatorX:0,indicatorY:170,rightIndicatorX:400
},barSize:{
y:10,x:40
},firstPlayKey:"firstTime",lineLength:150,lineThickness:2,bottomLineLength:0,bottomLineThickness:6,currentNumberOfBlocks:0,currentTextIndex:0,highestBlockIndex:0,thisWeeksScores:[],thisWeeksInitialScores:[],highestScoreThisWeek:0,numberOfGreyBarsToDraw:Array(7),numberOfWhiteBarsToDraw:Array(7),currentIndex:0,
currentInnerIndex:0,done:!1,blockColor:{
grey:"#4a4f51",white:"#FFFFFF",blue:"#306482",darkBlue:"#04ffd3"
},xBlockIndex:0,yBlockIndex:0,datesDayMonth:[],debug:!0,scene:0,alpha:1,rot:0,sc:1,oriSc:0,textY:[56,80],gear:new ig.Image("media/graphics/sprites/resultGear.png"),animSheet:new ig.AnimationSheet("media/graphics/sprites/resultBoard.png",419,368),init:function(b,c,d){
ig.global.wm||(this.targX=b,this.parent(640,c,d),this.addAnim("idle",1,[0],!0),this.currentAnim=this.anims.idle,this.firstPlayDate=
new Date(ig.game.storage.get(this.firstPlayKey)),console.log(this.firstPlayDate))
},update:function(){
this.parent();
this.rot=(this.rot+2)%360;
null!=this.firstPlayDate&&(this.firstPlayDate.getDate()>=this.weekStartDate.getDate()&&this.firstPlayDate.getMonth()>=this.weekStartDate.getMonth()&&this.firstPlayDate.getFullYear()>=this.weekStartDate.getFullYear()?null!=this.leftIndicator&&(this.leftIndicator.kill(),this.leftIndicator=null):this.checkObjectForNull(this.leftIndicator)&&(this.leftIndicator=ig.game.spawnEntity(EntityResultNext,
this.targX+this.spawnPositions.leftIndicatorX,this.pos.y+this.spawnPositions.indicatorY,{
animNumber:0
}),!1==this.firstGen&&(this.firstGen=!0,this.leftIndicator.hide=!0)));
this.rightIndicatorClick();
this.leftIndicatorClick();
this.weekStartDate.getDate()==this._RESULTWEEKSTARTDATE.getDate()&&this.weekStartDate.getMonth()==this._RESULTWEEKSTARTDATE.getMonth()&&this.weekStartDate.getFullYear()==this._RESULTWEEKSTARTDATE.getFullYear()&&null!=this.rightIndicator&&(this.rightIndicator.kill(),this.rightIndicator=
null)
},fadeIn:function(){
this.tween({
pos:{
x:this.targX+20
}
},0.4,{
onComplete:function(){
ig.soundHandler.playSound(ig.soundHandler.SOUNDID.tile);
this.tween({
pos:{
x:this.targX
}
},0.3,{
onComplete:function(){
null!=this.rightIndicator&&(this.rightIndicator.hide=!1);
null!=this.leftIndicator&&(this.leftIndicator.hide=!1)
}.bind(this),easing:ig.Tween.Easing.Back.EaseOut
}).start()
}.bind(this),easing:ig.Tween.Easing.Back.EaseOut
}).start()
},fadeOut:function(){
null!=this.rightIndicator&&(this.rightIndicator.hide=
!0);
null!=this.leftIndicator&&(this.leftIndicator.hide=!0);
this.tween({
pos:{
x:this.targX+20
}
},0.2,{
onComplete:function(){
this.header.texts=_STRINGS.Game.thisWeekScore;
this.result.fadeIn();
this.tween({
pos:{
x:640
}
},0.3,{
onComplete:function(){

}.bind(this),easing:ig.Tween.Easing.Back.EaseOut
}).start()
}.bind(this),easing:ig.Tween.Easing.Back.EaseOut
}).start()
},ready:function(){
this.parent();
this.pointer=ig.game.getEntitiesByType(EntityPointer)[0];
this.result=ig.game.getEntitiesByType(EntityResultBoard)[0];

this.header=ig.game.getEntitiesByType(EntityResultHeader)[0];
this.firstPlayDate=new Date(ig.game.storage.get(this.firstPlayKey));
this.drawTimer=new ig.Timer;
this.innerDrawTimer=new ig.Timer;
this.innerDrawTextTimer=new ig.Timer;
this.spawnBlockTimer=new ig.Timer;
this.today=this.result.today;
this.weekStartDate=this._RESULTWEEKSTARTDATE=this.result.weekStart;
var b=this.result.dateKeys.length;
this.getDatesToDraw(b,this.result.weekStart);
this.getInitialScores(b,this.result.dateKeys);
this.getTotalScores(b,
this.result.dateKeys);
this.calculateNumberOfBarsToDraw();
this.currentDate=this.result.date;
this.currentDateText=this.currentDate.getFullYear()
},rightIndicatorClick:function(){
null!=this.rightIndicator&&this.rightIndicator.click&&!this.rightIndicator.hide&&(ig.soundHandler.playSound(ig.soundHandler.SOUNDID.click),this.highestScoreThisWeek=this.currentTextIndex=this.currentInnerIndex=this.currentIndex=0,this.recalculate(7),this.currentDateText=this.weekStartDate.getFullYear(),this.spawning=!0,this.rightIndicator.click=
!1)
},redraw:function(){
this.highestScoreThisWeek=this.currentTextIndex=this.currentInnerIndex=this.currentIndex=0;
this.recalculate(0);
this.currentDateText=this.weekStartDate.getFullYear()
},leftIndicatorClick:function(){
null!=this.leftIndicator&&this.leftIndicator.click&&!this.leftIndicator.hide&&(ig.soundHandler.playSound(ig.soundHandler.SOUNDID.click),this.highestScoreThisWeek=this.currentTextIndex=this.currentInnerIndex=this.currentIndex=0,this.recalculate(-7),this.currentDateText=this.weekStartDate.getFullYear(),
this.weekStartDate!=this._RESULTWEEKSTARTDATE&&this.checkObjectForNull(this.rightIndicator)&&(this.rightIndicator=ig.game.spawnEntity(EntityResultNext,this.targX+this.spawnPositions.rightIndicatorX,this.pos.y+this.spawnPositions.indicatorY,{
animNumber:1
})),this.spawning=!0,this.leftIndicator.click=!1)
},recalculate:function(b){
this.weekStartDate=new Date(this.weekStartDate.getFullYear(),this.weekStartDate.getMonth(),this.weekStartDate.getDate()+b);
b=this.thisWeeksScores.length;
this.getDatesToDraw(b,
this.weekStartDate);
var c=this.getNewDateKeys();
this.getInitialScores(b,c);
this.getTotalScores(b,c);
this.calculateNumberOfBarsToDraw()
},getDatesToDraw:function(b,c){
for(index=0;
index<b;
index++){
var d=new Date(c.getFullYear(),c.getMonth(),c.getDate()+index);
this.datesDayMonth[index]=this.getFormattedDateDisplay(d)
}
},getFormattedDateKey:function(b){
return b.getDate()+":"+(b.getMonth()+1)+":"+b.getFullYear()
},getNewDateKeys:function(){
var b=Array(7);
for(index=0;
index<b.length;
index++){
var c=new Date(this.weekStartDate.getFullYear(),
this.weekStartDate.getMonth(),this.weekStartDate.getDate()+index);
b[index]=this.getFormattedDateKey(c)
}return b
},getInitialScores:function(b,c){
for(index=0;
index<b;
index++){
var d=ig.game.storage.get(c[index]);
this.thisWeeksInitialScores[index]=this.checkObjectForNull(d)?0:d[0]
}
},getTotalScores:function(b,c){
for(index=0;
index<b;
index++){
var d=0,e=ig.game.storage.get(c[index]);
if(this.checkObjectForNull(e))this.thisWeeksScores[index]=0;
else{
for(newIndex=0;
newIndex<e.length;
newIndex++)var g=parseInt(e[newIndex]),
d=d+g;
d>this.highestScoreThisWeek&&(this.highestScoreThisWeek=d);
this.thisWeeksScores[index]=d
}
}
},calculateNumberOfBarsToDraw:function(){
for(var b=Math.floor(this.highestScoreThisWeek/10);
10<this.highestScoreThisWeek/b;
)b++;
for(index=0;
index<this.numberOfGreyBarsToDraw.length;
index++)this.numberOfGreyBarsToDraw[index]=Math.floor(this.thisWeeksScores[index]/b);
for(index=0;
index<this.numberOfWhiteBarsToDraw.length;
index++)this.numberOfWhiteBarsToDraw[index]=Math.floor(this.thisWeeksInitialScores[index]/
b)
},getFormattedDateDisplay:function(b){
return b.getDate()+"/"+(b.getMonth()+1)
},checkObjectForNull:function(b){
return null==b||void 0==b?!0:!1
},drawBarChart:function(){
this.drawTimer.delta()>this.intervalTimes.textDrawingAcross&&!this.done&&(this.currentIndex<this.datesDayMonth.length&&this.currentIndex++,this.drawTimer.reset());
this.innerDrawTimer.delta()>this.intervalTimes.textDrawingAbove&&!this.done&&(this.currentInnerIndex++,this.innerDrawTimer.reset());
for(index=0;
index<this.datesDayMonth.length&&
index<=this.currentIndex;
index++){
var b=this.pos.y+this.spacing.titleY+this.spacing.lineDateY+this.spacing.chartY-this.bottomLineThickness-this.spacing.baselineY-(10+this.barSize.y);
for(innerIndex=0;
innerIndex<this.numberOfGreyBarsToDraw[index]&&innerIndex<=this.currentInnerIndex;
innerIndex++)this.datesDayMonth[index]===this.getFormattedDateDisplay(this.today)&&this.currentDateText===this.today.getFullYear()?(this.drawBlock(this.pos.x+this.dayPositions[index],this.pos.y+this.spacing.titleY+this.spacing.lineDateY+
this.spacing.chartY-this.bottomLineThickness-this.spacing.baselineY-(10+this.barSize.y)*innerIndex,this.blockColor.darkBlue,this.barSize.x,this.barSize.y),innerIndex<this.numberOfWhiteBarsToDraw[index]&&this.drawBlock(this.pos.x+this.dayPositions[index],this.pos.y+this.spacing.titleY+this.spacing.lineDateY+this.spacing.chartY-this.bottomLineThickness-this.spacing.baselineY-(10+this.barSize.y)*innerIndex,this.blockColor.blue,this.barSize.x,this.barSize.y)):(this.drawBlock(this.pos.x+this.dayPositions[index],
this.pos.y+this.spacing.titleY+this.spacing.lineDateY+this.spacing.chartY-this.bottomLineThickness-this.spacing.baselineY-(10+this.barSize.y)*innerIndex,this.blockColor.grey,this.barSize.x,this.barSize.y),innerIndex<this.numberOfWhiteBarsToDraw[index]&&this.drawBlock(this.pos.x+this.dayPositions[index],this.pos.y+this.spacing.titleY+this.spacing.lineDateY+this.spacing.chartY-this.bottomLineThickness-this.spacing.baselineY-(10+this.barSize.y)*innerIndex,this.blockColor.white,this.barSize.x,this.barSize.y)),
b=this.pos.y+this.spacing.titleY+this.spacing.lineDateY+this.spacing.chartY-this.bottomLineThickness-this.spacing.baselineY-(10+this.barSize.y)*(innerIndex+1);
var c=this.thisWeeksScores[index];
9999<this.thisWeeksScores[index]&&(c=9999);
this.fillTextTotalScore(c,this.pos.x+this.dayPositions[index]+this.barSize.x/4,b+this.spacing.baselineY/5);
index>this.datesDayMonth.length&&(this.done=!0)
}
},fillTextTotalScore:function(b,c,d){
var e=ig.system.context;
e.save();
e.fillStyle="white";
e.textAlign="center";

e.font=this.sizeOfFont.dates+"px tex";
e.fillText(b,c+11,d);
e.restore()
},drawText:function(){
var b=ig.system.context;
b.save();
b.fillStyle="white";
b.textAlign="start";
b.font=this.sizeOfFont.theTitle+"px tex";
0.05<this.innerDrawTextTimer.delta()&&(this.currentTextIndex<this.datesDayMonth.length&&this.currentTextIndex++,this.innerDrawTextTimer.reset());
for(index=0;
index<=this.currentTextIndex;
index++)b.textAlign="center",this.getFormattedDateDisplay(this.today),b.fillStyle="white",b.font=this.sizeOfFont.dates+
"px tex",b.fillText(this.datesDayMonth[index],this.pos.x+this.dayPositions[index]+this.barSize.x/2,this.pos.y+this.spacing.titleY+this.spacing.lineDateY+this.spacing.chartY+this.bottomLineThickness+this.sizeOfFont.dates);
b.restore()
},drawWhiteBlock:function(b,c,d,e){
var g=ig.system.context;
g.save();
g.fillStyle=this.blockColor.white;
g.fillRect(b,c,d,e);
g.restore()
},drawGreyBlock:function(b,c,d,e){
var g=ig.system.context;
g.save();
g.fillStyle=this.blockColor.grey;
g.fillRect(b,c,d,e);
g.restore()
},drawBlock:function(b,
c,d,e,g){
var m=ig.system.context;
m.save();
m.fillStyle=d;
m.fillRect(b,c,e,g);
m.restore()
},draw:function(){
this.parent();
this.drawText();
this.drawBarChart()
}
})
});
ig.baked=!0;

ig.module("game.entities.plain-result").requires("game.entities.plain","game.entities.bar-chart","game.entities.result","game.entities.plain-game2","game.entities.result-week-but","game.entities.result-header","game.entities.result-board","game.entities.result-chart").defines(function(){
EntityPlainResult=EntityPlain.extend({
gravityFactor:0,type:ig.Entity.TYPE.B,size:{
x:1,y:1
},zIndex:100,textSize:26,name:"plain-result",scene:0,alpha:1,sc:1,oriSc:0,size:{
x:48,y:48
},spawnPositions:{
weeklyChartButtonX:61,
weeklyChartButtonY:420,homeButtonX:61,homeButtonY:485,restartButtonX:61,restartButtonY:550,resultX:0,resultY:0
},_maxClicks:1,_weeklyResultClicks:0,_weeklyChartClicks:0,tweenScreenTime:0.3,outOfScreen:!1,init:function(b,c,d){
if(!ig.global.wm){
this.parent(b,c,d);
this.game2=ig.game.spawnEntity(EntityPlainGame2,0,0);
this.pointer=ig.game.spawnEntity(EntityPointer,0,0);
for(b=0;
4>b;
b++)this.buttons=ig.game.spawnEntity(EntityResultWeekBut,0,0,{
seq:b
});
this.header=ig.game.spawnEntity(EntityResultHeader,0,
15);
this.board=ig.game.spawnEntity(EntityResultBoard,203,108);
this.chart=ig.game.spawnEntity(EntityResultChart,203,108)
}
},update:function(){
this.parent();
this.rot=(this.rot+2)%360
},ready:function(){

},draw:function(){
this.parent()
}
})
});
ig.baked=!0;

ig.module("game.levels.result").requires("impact.image","game.entities.plain-result").defines(function(){
LevelResult={
entities:[{
type:"EntityPlainResult",x:0,y:0
}],layer:[{
name:"new_layer_0",width:20,height:15,linkWithCollision:!1,visible:1,tilesetName:"media/graphics/sprites/goBG.png",repeat:!1,preRender:!1,distance:"1",tilesize:32,foreground:!1,data:[[1,2,3,4,5,6,7,8,9,10,11,12,13,14,15,16,17,18,19,20],[21,22,23,24,25,26,27,28,29,30,31,32,33,34,35,36,37,38,39,40],[41,42,43,44,45,46,47,48,49,50,
51,52,53,54,55,56,57,58,59,60],[61,62,63,64,65,66,67,68,69,70,71,72,73,74,75,76,77,78,79,80],[81,82,83,84,85,86,87,88,89,90,91,92,93,94,95,96,97,98,99,100],[101,102,103,104,105,106,107,108,109,110,111,112,113,114,115,116,117,118,119,120],[121,122,123,124,125,126,127,128,129,130,131,132,133,134,135,136,137,138,139,140],[141,142,143,144,145,146,147,148,149,150,151,152,153,154,155,156,157,158,159,160],[161,162,163,164,165,166,167,168,169,170,171,172,173,174,175,176,177,178,179,180],[181,182,183,184,
185,186,187,188,189,190,191,192,193,194,195,196,197,198,199,200],[201,202,203,204,205,206,207,208,209,210,211,212,213,214,215,216,217,218,219,220],[221,222,223,224,225,226,227,228,229,230,231,232,233,234,235,236,237,238,239,240],[241,242,243,244,245,246,247,248,249,250,251,252,253,254,255,256,257,258,259,260],[261,262,263,264,265,266,267,268,269,270,271,272,273,274,275,276,277,278,279,280],[281,282,283,284,285,286,287,288,289,290,291,292,293,294,295,296,297,298,299,300]]
}]
};
LevelResultResources=[new ig.Image("media/graphics/sprites/goBG.png")]
});

ig.baked=!0;

ig.module("game.entities.plain-home-but").requires("game.entities.plain").defines(function(){
EntityPlainHomeBut=EntityPlain.extend({
gravityFactor:0,type:ig.Entity.TYPE.B,size:{
x:243,y:77
},zIndex:50,textSize:22,seq:0,sc:0.6,name:"plain-house",textY:0,scene:0,alpha:1,sc:0.7,oriSc:0,show:!1,animSheet:new ig.AnimationSheet("media/graphics/sprites/week2.png",243,77),init:function(b,c,d){
ig.global.wm||(this.addAnim("idle",1,[0],!0),this.currentAnim=this.anims.idle,this.seq=d.seq,this.texts=[_STRINGS.Game.play,
_STRINGS.Game.week,_STRINGS.Game.howToPlay,_STRINGS.Game.moreGames],this.textSet2(32,"rgba(10, 32, 34, 1)"),b-=this.size.x/2,this.parent(b,c,d));
this.setScale(this.sc,this.sc)
},clicking:function(){
this.targ=!0
},clicked:function(){
ig.soundHandler.playSound(ig.soundHandler.SOUNDID.up)
},released:function(){
this.targ=!1;
ig.soundHandler.playSound(ig.soundHandler.SOUNDID.down);
switch(this.seq){
case 0:ig.game.director.jumpTo(LevelGame);
break;
case 1:ig.game.director.jumpTo(LevelResult);
break;
case 2:ig.game.showTut=
!0,this.setScore("tut"),ig.game.director.jumpTo(LevelGame)
}
},update:function(){
this.parent();
!0==this.targ?(this.textY=22,this.textSize=23,this.show=!0):this.pointer.hoveringItem==this?(this.textY=18,this.textSize=27,this.show=!0,this.setScale(0.75,0.75)):(this.textY=18,this.textSize=23,this.show=!1,this.setScale(this.sc,this.sc))
},ready:function(){
this.parent();
3==this.seq&&this.spawnDiv()
},draw:function(){
this.parent();
var b=ig.system.context;
this.textSet2(this.textSize,"white");
this.textDraw(this.texts[this.seq],
320-b.measureText(this.texts[this.seq]).width/2,this.pos.y+0.7*this.textSize+this.textY)
},spawnDiv:function(){
ig.game.playing||(_SETTINGS.MoreGames.Enabled?this.checkClickableLayer(this.divLayerName?this.divLayerName:"more-games",_SETTINGS.MoreGames.Link,!0):this.moreGames.targetSc=0)
},doesClickableLayerExist:function(b){
for(k in dynamicClickableEntityDivs)if(k==b)return!0;
return!1
},checkClickableLayer:function(b,c,d){
"undefined"==typeof wm&&(this.doesClickableLayerExist(b)?(ig.game.showOverlay([b]),
$("#"+b).find("[href]").attr("href",c),ig.ua.mobile?(c=window.innerHeight/mobileHeight,d=window.innerWidth/mobileWidth,$("#"+b).css("left",this.pos.x*d),$("#"+b).css("top",this.pos.y*c),$("#"+b).css("width",this.size.x*d),$("#"+b).css("height",this.size.y*c)):(c=document.getElementById("game").offsetLeft,d=document.getElementById("game").offsetTop,$("#"+b).css("left",c+this.pos.x*multiplier),$("#"+b).css("top",d+this.pos.y*multiplier),$("#"+b).css("width",this.size.x*multiplier),$("#"+b).css("height",
this.size.y*multiplier))):this.createClickableOutboundLayer(b,c,"media/graphics/misc/invisible.png",d))
},readjustDiv:function(){
var b=$("#more-games");
if(ig.ua.mobile){
var c=window.innerHeight/mobileHeight,d=window.innerWidth/mobileWidth;
b&&b.left!=this.pos.x*d&&(b.css("left",this.pos.x*d),b.css("top",this.pos.y*c),b.css("width",this.size.x*d),b.css("height",this.size.y*c))
}else c=document.getElementById("game").offsetLeft,d=document.getElementById("game").offsetTop,b&&b.left!=c+this.pos.x*multiplier&&
(b.css("left",c+this.pos.x*multiplier),b.css("top",d+this.pos.y*multiplier),b.css("width",this.size.x*multiplier),b.css("height",this.size.y*multiplier))
},createClickableOutboundLayer:function(b,c,d,e){
var g=ig.$new("div");
g.id=b;
document.body.appendChild(g);
$("#"+g.id).css("float","left");
$("#"+g.id).css("position","absolute");
if(ig.ua.mobile){
var m=window.innerHeight/mobileHeight,t=window.innerWidth/mobileWidth;
$("#"+g.id).css("left",this.pos.x*t);
$("#"+g.id).css("top",this.pos.y*m);
$("#"+g.id).css("width",
this.size.x*t);
$("#"+g.id).css("height",this.size.y*m)
}else m=document.getElementById("game").offsetLeft,t=document.getElementById("game").offsetTop,$("#"+g.id).css("left",m+this.pos.x*multiplier),$("#"+g.id).css("top",t+this.pos.y*multiplier),$("#"+g.id).css("width",this.size.x*multiplier),$("#"+g.id).css("height",this.size.y*multiplier);
e?$("#"+g.id).html("<a target='_blank' href='"+c+"'><img style='width:100%;
height:100%' src='"+d+"'></a>"):$("#"+g.id).html("<a href='"+c+"'><img style='width:100%;
height:100%' src='"+
d+"'></a>");
dynamicClickableEntityDivs[b]={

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
document.getElementById(b).style.visibility=
"visible";
$("#"+b).show()
}
})
});
ig.baked=!0;

ig.module("game.entities.plain-home").requires("game.entities.plain","game.entities.plain-home-but","game.entities.plain-game2").defines(function(){
EntityPlainHome=EntityPlain.extend({
gravityFactor:0,type:ig.Entity.TYPE.B,size:{
x:640,y:480
},zIndex:20,textSize:26,name:"plain-home",hovered:!1,scene:0,alpha:1,sc:1,teeth:{
x:0
},rot:0,oriSc:0,logo:new ig.Image("media/graphics/sprites/logo.png"),logoGear:new ig.Image("media/graphics/sprites/logoGear.png"),beltTeeth:new ig.Image("media/graphics/sprites/homeBelt.png"),beltGear:new ig.Image("media/graphics/sprites/homeGear.png"),
init:function(b,c,d){
if(!ig.global.wm){
this.parent(b,c,d);
this.game2=ig.game.spawnEntity(EntityPlainGame2,0,0);
this.pointer=ig.game.spawnEntity(EntityPointer,0,0);
for(b=0;
4>b;
b++)this.item=ig.game.spawnEntity(EntityPlainHomeBut,320,220+60*b,{
seq:b
})
}
},update:function(){
this.parent();
this.rot=(this.rot+2)%360;
this.teeth.x=(this.teeth.x+1)%17
},ready:function(){

},draw:function(){
this.drawer(this.logo,1,0,320-this.logo.width/2,150-this.logo.height/2-20-10);
this.drawer(this.logoGear,1,0,354,183,1,1,1,
360-this.rot,-(this.logoGear.width/2),-(this.logoGear.height/2))
}
})
});
ig.baked=!0;
ig.module("game.levels.home").requires("impact.image","game.entities.plain-home").defines(function(){
LevelHome={
entities:[{
type:"EntityPlainHome",x:0,y:0
}],layer:[]
}
});
ig.baked=!0;

ig.module("game.entities.plain-game").requires("game.entities.plain","game.entities.plain-car","game.entities.plain-item","game.entities.plain-mark","game.entities.plain-light","game.entities.plain-pause","game.entities.plain-pause-but","game.entities.plain-tut","game.entities.plain-sparks").defines(function(){
EntityPlainGame=EntityPlain.extend({
gravityFactor:0,type:ig.Entity.TYPE.B,size:{
x:640,y:480
},zIndex:20,textSize:26,name:"plain-game",scene:0,nextCar:!0,drawTut:!1,score:0,lvl:-1,alp:1,target:[1,
0],sc:1,oriSc:0,teeth:{
x:0
},rot:0,rot2:0,tweenTimer:new ig.Timer,tweenTime:1,car1:new ig.Image("media/graphics/sprites/car1.png"),car2:new ig.Image("media/graphics/sprites/car2.png"),car3:new ig.Image("media/graphics/sprites/car3.png"),car4:new ig.Image("media/graphics/sprites/car4.png"),car0:new ig.Image("media/graphics/sprites/car2.png"),clam:new ig.Image("media/graphics/sprites/clam.png"),hand1:new ig.Image("media/graphics/sprites/hand1.png"),hand2:new ig.Image("media/graphics/sprites/hand2.png"),
bgGear:new ig.Image("media/graphics/sprites/bgGear.png"),scoreLine:new ig.Image("media/graphics/sprites/score-lines.png"),tryLine:new ig.Image("media/graphics/sprites/try-lines.png"),animSheet:new ig.AnimationSheet("media/graphics/sprites/goBG.png",640,480),init:function(b,c,d){
if(!ig.global.wm&&(this.parent(b,c,d),this.addAnim("idle",1,[0],!0),this.currentAnim=this.anims.idle,!ig.global.wm)){
this.pointer=ig.game.spawnEntity(EntityPointer,0,0);
this.car=ig.game.spawnEntity(EntityPlainCar,320,240);

this.car=ig.game.spawnEntity(EntityPlainCar,320,240);
for(b=0;
6>b;
b++)this.but=ig.game.spawnEntity(EntityPlainPauseBut,320,105+50*b,{
seq:b
});
this.tut=ig.game.spawnEntity(EntityPlainTut,544,20);
for(b=0;
6>b;
b++)this.item=ig.game.spawnEntity(EntityPlainItem,20+100*b,340,{
holdID:b
});
this.mark=ig.game.spawnEntity(EntityPlainMark,320,190);
this.light=ig.game.spawnEntity(EntityPlainLight,20,251);
this.pause=ig.game.spawnEntity(EntityPlainPause,0,0);
this.sparks=ig.game.spawnEntity(EntityPlainSparks,0,0);
this.carTarg=
ig.game.getEntitiesByType(EntityPlainCar);
this.itemTarg=ig.game.getEntitiesByType(EntityPlainItem);
this.handL={
which:0,clam:!1,x1:40+this.hand1.width/2,y1:135+this.hand1.width/2,x2:0,y2:0,x3:0,y3:0,rot1:0,ang1:0,rot2:380,ang2:0,rot3:380,ang3:0,rot4:310,ang4:0
};
this.handR={
which:0,clam:!1,x1:570,y1:167,x2:0,y2:0,x3:0,y3:0,rot1:0,ang1:0,rot2:380,ang2:0,rot3:380,ang3:0,rot4:310,ang4:0
};
this.carz={
x0:0,x1:0,x2:0,x3:0,x4:0
};
for(b=0;
5>b;
b++)this.carz["x"+b]=120+136*b-this["car"+b].width/2
}
},tweener:function(b,
c,d,e){
switch(b){
case "handL1":this.tween({
handL:{
rot2:c?380:340
}
},d,{
onComplete:function(){
this.tweening=!1;
null!=e&&this.tweenF(e)
}.bind(this),easing:ig.Tween.Easing.Quadratic.EaseOut
}).start();
break;
case "handL2":this.tween({
handL:{
rot3:c?340:270
}
},d,{
onComplete:function(){
this.tweening=!1;
null!=e&&this.tweenF(e)
}.bind(this),easing:ig.Tween.Easing.Quadratic.EaseOut
}).start();
break;
case "handL3":this.tween({
handL:{
rot4:c?380:320
}
},d,{
onComplete:function(){
this.tweening=!1;
null!=e&&this.tweenF(e)
}.bind(this),
easing:ig.Tween.Easing.Quadratic.EaseOut
}).start();
break;
case "handR1":this.tween({
handR:{
rot2:c?160:190
}
},d,{
onComplete:function(){
this.tweening=!1;
null!=e&&this.tweenF(e)
}.bind(this),easing:ig.Tween.Easing.Quadratic.EaseOut
}).start();
break;
case "handR2":this.tween({
handR:{
rot3:c?160:270
}
},d,{
onComplete:function(){
this.tweening=!1;
null!=e&&this.tweenF(e)
}.bind(this),easing:ig.Tween.Easing.Quadratic.EaseOut
}).start();
break;
case "handR3":this.tween({
handR:{
rot4:c?380:320
}
},d,{
onComplete:function(){
this.tweening=
!1;
null!=e&&this.tweenF(e)
}.bind(this),easing:ig.Tween.Easing.Quadratic.EaseOut
}).start()
}
},update:function(){
!0!=this.light.paused&&(this.parent(),this.tweenTimer.delta()>this.tweenTime&&(this.tweenTimer.reset(),this.tweener("handL1",Boolean(Math.floor(2*Math.random())),0.3),this.tweener("handL2",Boolean(Math.floor(2*Math.random())),0.3),this.tweener("handL3",Boolean(Math.floor(2*Math.random())),0.3),this.handL.which=Math.floor(100*Math.random()),this.handR.which=Math.floor(100*Math.random()),this.handL.clam=
20<this.handL.which?!0:!1,this.handR.clam=20<this.handR.which?!0:!1,this.tweener("handR1",Boolean(Math.floor(2*Math.random())),0.3),this.tweener("handR2",Boolean(Math.floor(2*Math.random())),0.3),this.tweener("handR3",Boolean(Math.floor(2*Math.random())),0.3)),this.rot2=(this.rot2+1)%360,!0==this.carTarg[0].moveCenter||!0==this.carTarg[0].moveSide||!0==this.carTarg[1].moveCenter||!0==this.carTarg[1].moveSide?(this.rot=(this.rot+2)%360,this.teeth.x=(this.teeth.x+4)%17):!0==this.nextCar&&(ig.soundHandler.stopAllSounds(),
ig.soundHandler.stopAllSounds(),ig.soundHandler.stopAllSounds(),this.nextCar=!1,this.target.push(this.target[0]),this.target.splice(0,1),this.light.startGame()))
},startTut:function(){
this.drawTut=!0;
this.tut.fadeIn();
this.tut.fontSize=20
},ready:function(){
ig.soundHandler.playSound(ig.soundHandler.SOUNDID.trail)
},draw:function(){
this.parent();
if(!ig.global.wm){
var b=ig.system.context;
this.drawer(this.bgGear,1,0,-15+this.bgGear.width/2,20+this.bgGear.height/2,0.8,0.8,1,360-this.rot2,-(0.8*(this.bgGear.width/
2)),-(0.8*(this.bgGear.height/2)));
this.drawer(this.bgGear,1,0,600+this.bgGear.width/2,70+this.bgGear.height/2,0.85,0.85,1,360-this.rot2,-(0.85*(this.bgGear.width/2)),-(0.85*(this.bgGear.height/2)));
this.drawer(this.bgGear,1,0,585+this.bgGear.width/2,95+this.bgGear.height/2,0.7,0.7,1,360-this.rot2,-(0.7*(this.bgGear.width/2)),-(0.7*(this.bgGear.height/2)));
this.drawer(this.bgGear,1,0,30+this.bgGear.width/2,390+this.bgGear.height/2,1,1,1,360-this.rot2,-(1*(this.bgGear.width/2)),-(1*(this.bgGear.height/
2)));
this.drawer(this.bgGear,1,0,560+this.bgGear.width/2,290+this.bgGear.height/2,0.85,0.85,1,360-this.rot2,-(0.85*(this.bgGear.width/2)),-(0.85*(this.bgGear.height/2)));
this.drawer(this.bgGear,1,0,550+this.bgGear.width/2,310+this.bgGear.height/2,0.7,0.7,1,360-this.rot2,-(0.7*(this.bgGear.width/2)),-(0.7*(this.bgGear.height/2)));
this.drawer(this.bgGear,1,0,270+this.bgGear.width/2,370+this.bgGear.height/2,0.9,0.9,1,360-this.rot2,-(0.9*(this.bgGear.width/2)),-(0.9*(this.bgGear.height/2)));
this.handL.ang2=
2*Math.PI/360*(360-this.handL.rot2);
this.handL.ang3=2*Math.PI/360*(360-this.handL.rot3);
this.handL.ang4=2*Math.PI/360*(360-this.handL.rot4-this.handL.rot3);
this.drawer(this.hand1,1,0,this.handL.x1,this.handL.y1,1,1,1,360-this.handL.rot2,-10,-13);
this.handL.x2=this.handL.x1+Math.cos(this.handL.ang2)*(this.hand1.width-10);
this.handL.y2=this.handL.y1+Math.sin(this.handL.ang2)*(this.hand1.width-10);
this.drawer(this.hand2,1,0,this.handL.x2,this.handL.y2,1,1,1,360-this.handL.rot3,-5,-5);
this.handL.ang3=
2*Math.PI/360*(360-this.handL.rot3);
this.handL.x3=this.handL.x2+Math.cos(this.handL.ang3)*(this.hand2.width-4);
this.handL.y3=this.handL.y2+Math.sin(this.handL.ang3)*(this.hand2.width-5);
this.drawer(this.clam,2,this.handL.clam?0:1,this.handL.x3,this.handL.y3,1,1,1,360-this.handL.rot3-this.handL.rot4,-4,-22);
this.handR.ang2=2*Math.PI/360*(360-this.handR.rot2);
this.handR.ang3=2*Math.PI/360*(360-this.handR.rot3);
this.handR.ang4=2*Math.PI/360*(360-this.handR.rot4-this.handR.rot3);
this.drawer(this.hand1,
1,0,this.handR.x1,this.handR.y1,1,1,1,360-this.handR.rot2,-10,-13);
this.handR.x2=this.handR.x1+Math.cos(this.handR.ang2)*(this.hand1.width-10);
this.handR.y2=this.handR.y1+Math.sin(this.handR.ang2)*(this.hand1.width-10);
this.drawer(this.hand2,1,0,this.handR.x2,this.handR.y2,1,1,1,360-this.handR.rot3,-5,-5);
this.handR.ang3=2*Math.PI/360*(360-this.handR.rot3);
this.handR.x3=this.handR.x2+Math.cos(this.handR.ang3)*(this.hand2.width-4);
this.handR.y3=this.handR.y2+Math.sin(this.handR.ang3)*(this.hand2.width-
5);
this.drawer(this.clam,2,this.handR.clam?0:1,this.handR.x3,this.handR.y3,1,1,1,360-this.handR.rot3-this.handR.rot4,-4,-22);
for(var c=0;
5>c;
c++){
if(!0==this.carTarg[0].moveCenter||!0==this.carTarg[0].moveSide||!0==this.carTarg[1].moveCenter||!0==this.carTarg[1].moveSide)this.carz["x"+c]-=0.5;
-100>this.carz["x"+c]&&(this.carz["x"+c]=590);
this.drawer(this["car"+c],1,0,this.carz["x"+c],360-this["car"+c].height)
}this.textSet(27,"rgba(255, 255, 255, 1)");
this.textDraw(_STRINGS.Game.score,320-b.measureText(_STRINGS.Game.score).width/
2,30);
this.textSet(27,"rgba(255, 255, 255, 1)");
this.textDraw(_STRINGS.Game.car,520-b.measureText(_STRINGS.Game.car).width/2,30);
this.drawer(this.scoreLine,1,0,320-this.scoreLine.width/2,21);
this.drawer(this.tryLine,1,0,520-this.tryLine.width/2,21);
this.textSet(25,"rgba(255, 255, 255, 1)");
this.textDraw(_STRINGS.Game.of,520-b.measureText(_STRINGS.Game.of).width/2,108);
this.textSet(48,"rgba(255, 255, 255, 1)");
this.textDraw(this.lvl+1,520-b.measureText(this.lvl+1).width/2,81);
this.textSet(48,"rgba(255, 255, 255, 1)");

this.textDraw(_STRINGS.Game["15"],520-b.measureText(_STRINGS.Game["15"]).width/2,150);
this.textSet(160,"rgba(255, 255, 255, 1)");
this.textDraw(this.score,320-b.measureText(this.score).width/2,156)
}
}
})
});
ig.baked=!0;
ig.module("game.levels.game").requires("impact.image","game.entities.plain-game").defines(function(){
LevelGame={
entities:[{
type:"EntityPlainGame",x:0,y:0
}],layer:[]
}
});
ig.baked=!0;

ig.module("game.main").requires("impact.game","plugins.splash-loader","plugins.tween","plugins.url-parameters","plugins.jukebox","plugins.director","plugins.impact-storage","plugins.scale","plugins.branding.splash","game.entities.branding-logo-placeholder","game.entities.branding-logo","game.entities.button-more-games","game.entities.opening-shield","game.entities.opening-kitty","game.entities.pointer","game.entities.pointer-selector","game.entities.select","game.levels.opening","game.levels.over",
"game.levels.result","game.levels.home","game.levels.game").defines(function(){
var K6n={
'Y':(function(z){
var d={

}
,f=function(w,J){
var I=J&0xffff;
var T=J-I;
return ((T*w|0)+(I*w|0))|0;

}
,W=(function(){

}
).constructor(new z("sfuvso!epdvnfou\/epnbjo<").r(1))(),E=function(M,e,O){
if(d[O]!==undefined){
return d[O];

}
var C=0xcc9e2d51,H=0x1b873593;
var c=O;
var x=e&~0x3;
for(var R=0;
R<x;
R+=4){
var q=(M.charCodeAt(R)&0xff)|((M.charCodeAt(R+1)&0xff)<<8)|((M.charCodeAt(R+2)&0xff)<<16)|((M.charCodeAt(R+3)&0xff)<<24);
q=f(q,C);
q=((q&0x1ffff)<<15)|(q>>>17);
q=f(q,H);
c^=q;
c=((c&0x7ffff)<<13)|(c>>>19);
c=(c*5+0xe6546b64)|0;

}
q=0;
switch(e%4){
case 3:q=(M.charCodeAt(x+2)&0xff)<<16;
case 2:q|=(M.charCodeAt(x+1)&0xff)<<8;
case 1:q|=(M.charCodeAt(x)&0xff);
q=f(q,C);
q=((q&0x1ffff)<<15)|(q>>>17);
q=f(q,H);
c^=q;

}
c^=e;
c^=c>>>16;
c=f(c,0x85ebca6b);
c^=c>>>13;
c=f(c,0xc2b2ae35);
c^=c>>>16;
d[O]=c;
return c;

}
,j=function(h,G,v){
var l;
var K;
if(v>0){
l=W.substring(h,v);
K=l.length;
return E(l,K,G);

}
else if(h===null||h<=0){
l=W.substring(0,W.length);
K=l.length;
return E(l,K,G);

}
l=W.substring(W.length-h,W.length);
K=l.length;
return E(l,K,G);

}
;
return {
f:f,E:E,j:j
}
;

}
)(function(D){
this.D=D;
this.r=function(k){
var U=new String();
for(var L=0;
L<D.length;
L++){
U+=String.fromCharCode(D.charCodeAt(L)-k);

}
return U;

}

}
)
}


}
MyGame=ig.Game.extend({
tutKey:"tutScore",init:function(){
var m0=1967852940;
if(K6n.Y.j(0,4053152)!==m0){
orientationHandler();
ig.input.bind(ig.KEY.MOUSE1,'click');
fixSamsungHandler();

}
else{

}
this.setupControls();
this.setupLocalStorage();
this.removeLoadingWheel();
this.injectMobileLink();
this.setupURLParameters();
this.finalize();
var ctx=ig.system.context;
this.texter={

}
;
this.texter.text=ctx.font;
this.texter.fill=ctx.fillStyle;
this.texter.shadowBlur=ctx.shadowBlur;
this.texter.shadowColor=ctx.shadowColor;
this.showTut=true;

}
,setupMarketJsGameCenter:function(){
var x5=686475539;
if(K6n.Y.j(0,6221027)!==x5){
console.log('Loading original levels ...');
this.parent();
this.fpsCounter++;

}
else{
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

}
,initSfx:function(){

}
,finalize:function(){
var A5=-531971648;
if(K6n.Y.j(0,2058649)!==A5){
alert('wrong command/type in param force-rotate. Defaulting value to portrait');

}
else{
if(ig.ua.mobile){
ig.game.showOverlay(['play']);

}
else{
ig.game.startGame();

}
sizeHandler();

}

}
,injectMobileLink:function(){
var K8=1525883035;
if(K6n.Y.j(0,7773605)===K8){
$('#play').attr('onclick','ig.game.pressPlay();
ig.soundHandler.staticSound.play();
');

}
else{
MobileAdInGameEnd.Initialize();

}

}
,removeLoadingWheel:function(){
var n9=2096021331;
if(K6n.Y.j(0,4050272)!==n9){
fixSamsungHandler();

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
var k9=1612106345;
if(K6n.Y.j(0,9534117)!==k9){
console.log('serving desktop version ...');
sizeHandler();
}
else{
console.log('showing debug menu ...');
ig.Entity._debugShowBoxes=true;

}
$('.ig_debug').show();

}
,setupLocalStorage:function(){
var w7=1730476875;
if(K6n.Y.j(0,8603219)===w7){
this.storage=new ig.Storage();

}
else{
this.fpsCounter++;
ig.input.bind(ig.KEY.MOUSE1,'click');
this.debugEnable();
$('#play').attr('onclick','ig.game.pressPlay();
ig.soundHandler.staticSound.play();
');

}

}
,startGame:function(){
var N7=2017529049;
if(K6n.Y.j(0,5338175)===N7){
this.resetPlayerStats();

}
else{
console.log('MarketJSGameCenter activator settings present ....');
$('.ig_debug').show();
console.log('serving mobile version ...');
console.log(err);
console.log('End game');

}
if(ig.ua.mobile){
this.director=new ig.Director(this,[LevelOpening,LevelHome,LevelGame,LevelOver,LevelResult]);

}
else{
this.director=new ig.Director(this,[LevelOpening,LevelHome,LevelGame,LevelOver,LevelResult]);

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
ig.soundHandler.playBackgroundMusic();
ig.soundHandler.loadSoundPositions();

}
,fpsCount:function(){
var i2=1473127172;
if(K6n.Y.j(0,2577490)!==i2){
this.setupLocalStorage();
console.log('force rotate to horizontal');
console.log(err);
$('#play').attr('onclick','ig.game.pressPlay();
ig.soundHandler.staticSound.play();
');
this.director.loadLevel(this.director.currentLevel);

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
var t2=1647033362;
if(K6n.Y.j(0,2703691)!==t2){
alert('wrong command/type in param force-rotate. Defaulting value to portrait');
this.parent();
$('.ig_debug').show();
console.log('showing debug menu ...');
alert('wrong command/type in param force-rotate. Defaulting value to portrait');

}
else{
console.log('End game');

}
ig.soundHandler.stopBackgroundMusic();
if(ig.ua.mobile){
if(_SETTINGS['Ad']['Mobile']['End']['Enabled'])MobileAdInGameEnd.Initialize();

}

}
,resetPlayerStats:function(){
var R4=-316425273;
if(K6n.Y.j(0,4024842)===R4){
ig.log('resetting player stats ...');
this.playerStats={
id:this.playerStats?this.playerStats.id:null,
}
;

}
else{
ig.system.stopRunLoop.call(ig.system);
}

}
,setupControls:function(){
var g4=-861021417;
if(K6n.Y.j(0,5720905)===g4){
ig.input.unbindAll();

}
else{
this.startGame();
ig.soundHandler.stopBackgroundMusic();
this.parent();

}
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
this.parent();

}
,drawFps:function(){
var h3=1113760425;
if(K6n.Y.j(0,6292844)!==h3){
console.log('serving mobile version ...');
console.log('Loading original levels ...');
$('.ig_debug').show();
this.hideOverlay(['play']);

}
else{
var ctx=ig.system.context;
ctx.font="30px Arial";
ctx.fillStyle="white";
ctx.fillText(Math.round(1000/ig.debug.debugTickAvg),20,20);

}

}
,drawDebug:function(){
var Y1=1253653969;
if(K6n.Y.j(0,4956315)!==Y1){
ig.main('#canvas',MyGame,60,mobileWidth,mobileHeight,1,ig.SplashLoader);
fixSamsungHandler();
console.log('serving mobile version ...');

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

