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
SelectPlayer:"Select Player",Win:"You win!",Lose:"You lose!",Score:"Score",Time:"Time",pts:"+1pts",oneup:"1up",
Ball1:"Iconic 32 panel design.",Ball2:"Score 10 points to unlock.",Ball3:"Score 20 points to unlock.",Ball4:"Score 35 points to unlock.",Ball5:"Score 50 points to unlock.",Ball2unlocked:"Smell the leather!",Ball3unlocked:"Right round like a record.",Ball4unlocked:"Shock it to em!",Ball5unlocked:"Ball's on fire yo.",Selected:"Excellent choice!;
Good choice!;
Great choice!;
Very good!;
Coming right up!;
You got it!;
As you wish!;
Ball selected!;
Ball changed!;
Will do!".split(";
"),Positive:"goal impressive omg yeah wonderful awesome spiffy cool wow woah".split(" "),
Negative:"missed;
aww;
man;
Noo;
c'mon;
dang;
heck;
crud;
oh my;
darn;
gosh;
fudge;
drat;
gee".split(";
"),HowToPlay:"Swipe to kick.;
Aim for the goal.;
Look out for the keeper.;
Beware of the defenders.;
Hit target to gain life.;
Hit target before it fades.".split(";
"),Clippy:"Hit target to gain life.;
Hit target before it fades.;
Don't wait too long!;
Look for an opening.;
You can do it!;
Ball is love, ball is life.;
Keep going!;
Keep on keeping on!;
Just do it!;
Do it!;
Kick!;
Hey listen.;
Do it now!;
Focus!;
Cowboy up!;
Maintain your composure!;
Keep calm!;
Take a deep breath!;
Breathe in breathe out.;
Don't panic!;
Sock it to em!;
Soccer is fun!;
Just roll with it!;
Take your sweet time.;
Don't miss!;
Be yourself!;
Just be yourself!;
This is your destiny.;
Power overwhelming.;
That went well!;
What just happened?;
Let's do this!".split(";
")
},
Results:{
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
Enabled:!1,Link:"http://google.com",LinkEnabled:!1,NewWindow:!0,Width:166,Height:61
}
},Branding:{
Splash:{
Enabled:!1
},Logo:{
Enabled:!1,Link:"http://google.com",LinkEnabled:!1,NewWindow:!0,
Width:166,Height:61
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
if(v===c&&1===b.nodeType)if(v="data-"+l.replace(tc,"-$1").toLowerCase(),v=b.getAttribute(v),"string"==typeof v){
try{
v="true"===v?!0:"false"===v?!1:"null"===v?null:+v+""===v?+v:uc.test(v)?f.parseJSON(v):v
}catch(d){

}f.data(b,l,v)
}else v=c;
return v
}function e(b){
for(var l in b)if(!("data"===l&&f.isEmptyObject(b[l]))&&"toJSON"!==l)return!1;
return!0
}function g(){
return!1
}function n(){
return!0
}function z(b){
return!b||!b.parentNode||11===b.parentNode.nodeType
}function t(b,
l){
do b=b[l];
while(b&&1!==b.nodeType);
return b
}function x(b,l,c){
l=l||0;
if(f.isFunction(l))return f.grep(b,function(b,u){
return!!l.call(b,u,b)===c
});
if(l.nodeType)return f.grep(b,function(b){
return b===l===c
});
if("string"==typeof l){
var d=f.grep(b,function(b){
return 1===b.nodeType
});
if(vc.test(l))return f.filter(l,d,!c);
l=f.filter(l,d)
}return f.grep(b,function(b){
return 0<=f.inArray(b,l)===c
})
}function A(b){
var l=xb.split("|");
b=b.createDocumentFragment();
if(b.createElement)for(;
l.length;
)b.createElement(l.pop());

return b
}function s(b,l){
if(1===l.nodeType&&f.hasData(b)){
var c,d,r;
d=f._data(b);
var B=f._data(l,d),m=d.events;
if(m)for(c in delete B.handle,B.events={

},m){
d=0;
for(r=m[c].length;
d<r;
d++)f.event.add(l,c,m[c][d])
}B.data&&(B.data=f.extend({

},B.data))
}
}function j(b,l){
var c;
1===l.nodeType&&(l.clearAttributes&&l.clearAttributes(),l.mergeAttributes&&l.mergeAttributes(b),c=l.nodeName.toLowerCase(),"object"===c?(l.parentNode&&(l.outerHTML=b.outerHTML),f.support.html5Clone&&b.innerHTML&&!f.trim(l.innerHTML)&&
(l.innerHTML=b.innerHTML)):"input"===c&&yb.test(b.type)?(l.defaultChecked=l.checked=b.checked,l.value!==b.value&&(l.value=b.value)):"option"===c?l.selected=b.defaultSelected:"input"===c||"textarea"===c?l.defaultValue=b.defaultValue:"script"===c&&l.text!==b.text&&(l.text=b.text),l.removeAttribute(f.expando))
}function p(b){
return"undefined"!=typeof b.getElementsByTagName?b.getElementsByTagName("*"):"undefined"!=typeof b.querySelectorAll?b.querySelectorAll("*"):[]
}function q(b){
yb.test(b.type)&&(b.defaultChecked=
b.checked)
}function D(b,l){
if(l in b)return l;
for(var c=l.charAt(0).toUpperCase()+l.slice(1),f=l,d=zb.length;
d--;
)if(l=zb[d]+c,l in b)return l;
return f
}function M(b,l){
return b=l||b,"none"===f.css(b,"display")||!f.contains(b.ownerDocument,b)
}function L(b,l){
for(var c,d,r=[],B=0,m=b.length;
B<m;
B++)c=b[B],c.style&&(r[B]=f._data(c,"olddisplay"),l?(!r[B]&&"none"===c.style.display&&(c.style.display=""),""===c.style.display&&M(c)&&(r[B]=f._data(c,"olddisplay",J(c.nodeName)))):(d=Q(c,"display"),!r[B]&&"none"!==
d&&f._data(c,"olddisplay",d)));
for(B=0;
B<m;
B++)if(c=b[B],c.style&&(!l||"none"===c.style.display||""===c.style.display))c.style.display=l?r[B]||"":"none";
return b
}function E(b,l,c){
return(b=wc.exec(l))?Math.max(0,b[1]-(c||0))+(b[2]||"px"):l
}function Ya(b,l,c,d){
l=c===(d?"border":"content")?4:"width"===l?1:0;
for(var r=0;
4>l;
l+=2)"margin"===c&&(r+=f.css(b,c+ea[l],!0)),d?("content"===c&&(r-=parseFloat(Q(b,"padding"+ea[l]))||0),"margin"!==c&&(r-=parseFloat(Q(b,"border"+ea[l]+"Width"))||0)):(r+=parseFloat(Q(b,
"padding"+ea[l]))||0,"padding"!==c&&(r+=parseFloat(Q(b,"border"+ea[l]+"Width"))||0));
return r
}function K(b,l,c){
var d="width"===l?b.offsetWidth:b.offsetHeight,r=!0,B=f.support.boxSizing&&"border-box"===f.css(b,"boxSizing");
if(0>=d||null==d){
d=Q(b,l);
if(0>d||null==d)d=b.style[l];
if(za.test(d))return d;
r=B&&(f.support.boxSizingReliable||d===b.style[l]);
d=parseFloat(d)||0
}return d+Ya(b,l,c||(B?"border":"content"),r)+"px"
}function J(b){
if(Za[b])return Za[b];
var l=f("<"+b+">").appendTo(C.body),c=l.css("display");

l.remove();
if("none"===c||""===c){
la=C.body.appendChild(la||f.extend(C.createElement("iframe"),{
frameBorder:0,width:0,height:0
}));
if(!ma||!la.createElement)ma=(la.contentWindow||la.contentDocument).document,ma.write("<!doctype html><html><body>"),ma.close();
l=ma.body.appendChild(ma.createElement(b));
c=Q(l,"display");
C.body.removeChild(la)
}return Za[b]=c,c
}function P(b,l,c,d){
var r;
if(f.isArray(l))f.each(l,function(l,f){
c||xc.test(b)?d(b,f):P(b+"["+("object"==typeof f?l:"")+"]",f,c,d)
});
else if(!c&&
"object"===f.type(l))for(r in l)P(b+"["+r+"]",l[r],c,d);
else d(b,l)
}function Aa(b){
return function(l,c){
"string"!=typeof l&&(c=l,l="*");
var d,r,B=l.toLowerCase().split(fa),m=0,e=B.length;
if(f.isFunction(c))for(;
m<e;
m++)d=B[m],(r=/^\+/.test(d))&&(d=d.substr(1)||"*"),d=b[d]=b[d]||[],d[r?"unshift":"push"](c)
}
}function na(b,l,v,f,d,B){
d=d||l.dataTypes[0];
B=B||{

};
B[d]=!0;
var m;
d=b[d];
for(var e=0,j=d?d.length:0,g=b===$a;
e<j&&(g||!m);
e++)m=d[e](l,v,f),"string"==typeof m&&(!g||B[m]?m=c:(l.dataTypes.unshift(m),
m=na(b,l,v,f,m,B)));
return(g||!m)&&!B["*"]&&(m=na(b,l,v,f,"*",B)),m
}function sa(b,l){
var v,d,r=f.ajaxSettings.flatOptions||{

};
for(v in l)l[v]!==c&&((r[v]?b:d||(d={

}))[v]=l[v]);
d&&f.extend(!0,b,d)
}function Ab(){
try{
return new b.XMLHttpRequest
}catch(u){

}
}function Bb(){
return setTimeout(function(){
Ba=c
},0),Ba=f.now()
}function Cb(b,l,c){
var d,r=0,B=Ca.length,m=f.Deferred().always(function(){
delete e.elem
}),e=function(){
for(var l=Ba||Bb(),l=Math.max(0,j.startTime+j.duration-l),c=1-(l/j.duration||0),v=
0,f=j.tweens.length;
v<f;
v++)j.tweens[v].run(c);
return m.notifyWith(b,[j,c,l]),1>c&&f?l:(m.resolveWith(b,[j]),!1)
},j=m.promise({
elem:b,props:f.extend({

},l),opts:f.extend(!0,{
specialEasing:{

}
},c),originalProperties:l,originalOptions:c,startTime:Ba||Bb(),duration:c.duration,tweens:[],createTween:function(l,c){
var v=f.Tween(b,j.opts,l,c,j.opts.specialEasing[l]||j.opts.easing);
return j.tweens.push(v),v
},stop:function(l){
for(var c=0,v=l?j.tweens.length:0;
c<v;
c++)j.tweens[c].run(1);
return l?m.resolveWith(b,
[j,l]):m.rejectWith(b,[j,l]),this
}
});
l=j.props;
c=j.opts.specialEasing;
var g,p,q,t;
for(d in l)if(g=f.camelCase(d),p=c[g],q=l[d],f.isArray(q)&&(p=q[1],q=l[d]=q[0]),d!==g&&(l[g]=q,delete l[d]),(t=f.cssHooks[g])&&"expand"in t)for(d in q=t.expand(q),delete l[g],q)d in l||(l[d]=q[d],c[d]=p);
else c[g]=p;
for(;
r<B;
r++)if(d=Ca[r].call(j,b,l,j.opts))return d;
var n=j;
f.each(l,function(b,u){
for(var l=(ta[b]||[]).concat(ta["*"]),c=0,v=l.length;
c<v&&!l[c].call(n,b,u);
c++);

});
return f.isFunction(j.opts.start)&&j.opts.start.call(b,
j),f.fx.timer(f.extend(e,{
anim:j,queue:j.opts.queue,elem:b
})),j.progress(j.opts.progress).done(j.opts.done,j.opts.complete).fail(j.opts.fail).always(j.opts.always)
}function S(b,l,c,f,d){
return new S.prototype.init(b,l,c,f,d)
}function Da(b,l){
var c,f={
height:b
},d=0;
for(l=l?1:0;
4>d;
d+=2-l)c=ea[d],f["margin"+c]=f["padding"+c]=b;
return l&&(f.opacity=f.width=b),f
}function Db(b){
return f.isWindow(b)?b:9===b.nodeType?b.defaultView||b.parentWindow:!1
}var Eb,Ea,C=b.document,zc=b.location,Ac=b.navigator,Bc=
b.jQuery,Cc=b.$,Fb=Array.prototype.push,Z=Array.prototype.slice,Gb=Array.prototype.indexOf,Dc=Object.prototype.toString,ab=Object.prototype.hasOwnProperty,bb=String.prototype.trim,f=function(b,l){
return new f.fn.init(b,l,Eb)
},Fa=/[\-+]?(?:\d*\.|)\d+(?:[eE][\-+]?\d+|)/.source,Ec=/\S/,fa=/\s+/,Fc=/^[\s\uFEFF\xA0]+|[\s\uFEFF\xA0]+$/g,Gc=/^(?:[^#<]*(<[\w\W]+>)[^>]*$|#([\w\-]*)$)/,Hb=/^<(\w+)\s*\/?>(?:<\/\1>|)$/,Hc=/^[\],:{

}\s]*$/,Ic=/(?:^|:|,)(?:\s*\[)+/g,Jc=/\\(?:["\\\/bfnrt]|u[\da-fA-F]{
4
})/g,Kc=/"[^"\\\r\n]*"|true|false|null|-?(?:\d\d*\.|)\d+(?:[eE][\-+]?\d+|)/g,
Lc=/^-ms-/,Mc=/-([\da-z])/gi,Nc=function(b,l){
return(l+"").toUpperCase()
},Ga=function(){
C.addEventListener?(C.removeEventListener("DOMContentLoaded",Ga,!1),f.ready()):"complete"===C.readyState&&(C.detachEvent("onreadystatechange",Ga),f.ready())
},Ib={

};
f.fn=f.prototype={
constructor:f,init:function(b,l,v){
var d,r;
if(!b)return this;
if(b.nodeType)return this.context=this[0]=b,this.length=1,this;
if("string"==typeof b){
"<"===b.charAt(0)&&">"===b.charAt(b.length-1)&&3<=b.length?d=[null,b,null]:d=Gc.exec(b);

if(d&&(d[1]||!l)){
if(d[1])return l=l instanceof f?l[0]:l,r=l&&l.nodeType?l.ownerDocument||l:C,b=f.parseHTML(d[1],r,!0),Hb.test(d[1])&&f.isPlainObject(l)&&this.attr.call(b,l,!0),f.merge(this,b);
if((l=C.getElementById(d[2]))&&l.parentNode){
if(l.id!==d[2])return v.find(b);
this.length=1;
this[0]=l
}return this.context=C,this.selector=b,this
}return!l||l.jquery?(l||v).find(b):this.constructor(l).find(b)
}return f.isFunction(b)?v.ready(b):(b.selector!==c&&(this.selector=b.selector,this.context=b.context),f.makeArray(b,
this))
},selector:"",jquery:"1.8.2",length:0,size:function(){
return this.length
},toArray:function(){
return Z.call(this)
},get:function(b){
return null==b?this.toArray():0>b?this[this.length+b]:this[b]
},pushStack:function(b,l,c){
b=f.merge(this.constructor(),b);
return b.prevObject=this,b.context=this.context,"find"===l?b.selector=this.selector+(this.selector?" ":"")+c:l&&(b.selector=this.selector+"."+l+"("+c+")"),b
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
return this.pushStack(Z.apply(this,arguments),"slice",Z.call(arguments).join(","))
},map:function(b){
return this.pushStack(f.map(this,function(c,v){
return b.call(c,v,c)
}))
},end:function(){
return this.prevObject||this.constructor(null)
},push:Fb,sort:[].sort,splice:[].splice
};
f.fn.init.prototype=f.fn;
f.extend=f.fn.extend=function(){
var b,l,
v,d,r,B,m=arguments[0]||{

},e=1,j=arguments.length,g=!1;
"boolean"==typeof m&&(g=m,m=arguments[1]||{

},e=2);
"object"!=typeof m&&!f.isFunction(m)&&(m={

});
for(j===e&&(m=this,--e);
e<j;
e++)if(null!=(b=arguments[e]))for(l in b)v=m[l],d=b[l],m!==d&&(g&&d&&(f.isPlainObject(d)||(r=f.isArray(d)))?(r?(r=!1,B=v&&f.isArray(v)?v:[]):B=v&&f.isPlainObject(v)?v:{

},m[l]=f.extend(g,B,d)):d!==c&&(m[l]=d));
return m
};
f.extend({
noConflict:function(u){
return b.$===f&&(b.$=Cc),u&&b.jQuery===f&&(b.jQuery=Bc),f
},isReady:!1,readyWait:1,
holdReady:function(b){
b?f.readyWait++:f.ready(!0)
},ready:function(b){
if(!(!0===b?--f.readyWait:f.isReady)){
if(!C.body)return setTimeout(f.ready,1);
f.isReady=!0;
!0!==b&&0<--f.readyWait||(Ea.resolveWith(C,[f]),f.fn.trigger&&f(C).trigger("ready").off("ready"))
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
b?String(b):Ib[Dc.call(b)]||"object"
},isPlainObject:function(b){
if(!b||"object"!==f.type(b)||b.nodeType||f.isWindow(b))return!1;
try{
if(b.constructor&&!ab.call(b,"constructor")&&!ab.call(b.constructor.prototype,"isPrototypeOf"))return!1
}catch(l){
return!1
}for(var v in b);
return v===c||ab.call(b,v)
},isEmptyObject:function(b){
for(var c in b)return!1;
return!0
},error:function(b){
throw Error(b);

},parseHTML:function(b,c,v){
var d;
return!b||"string"!=typeof b?null:("boolean"==typeof c&&(v=c,c=0),c=c||C,(d=
Hb.exec(b))?[c.createElement(d[1])]:(d=f.buildFragment([b],c,v?null:[]),f.merge([],(d.cacheable?f.clone(d.fragment):d.fragment).childNodes)))
},parseJSON:function(u){
if(!u||"string"!=typeof u)return null;
u=f.trim(u);
if(b.JSON&&b.JSON.parse)return b.JSON.parse(u);
if(Hc.test(u.replace(Jc,"@").replace(Kc,"]").replace(Ic,"")))return(new Function("return "+u))();
f.error("Invalid JSON: "+u)
},parseXML:function(u){
var l,v;
if(!u||"string"!=typeof u)return null;
try{
b.DOMParser?(v=new DOMParser,l=v.parseFromString(u,
"text/xml")):(l=new ActiveXObject("Microsoft.XMLDOM"),l.async="false",l.loadXML(u))
}catch(d){
l=c
}return(!l||!l.documentElement||l.getElementsByTagName("parsererror").length)&&f.error("Invalid XML: "+u),l
},noop:function(){

},globalEval:function(u){
u&&Ec.test(u)&&(b.execScript||function(u){
b.eval.call(b,u)
})(u)
},camelCase:function(b){
return b.replace(Lc,"ms-").replace(Mc,Nc)
},nodeName:function(b,c){
return b.nodeName&&b.nodeName.toLowerCase()===c.toLowerCase()
},each:function(b,l,v){
var d,r=0,B=b.length,
m=B===c||f.isFunction(b);
if(v)if(m)for(d in b){
if(!1===l.apply(b[d],v))break
}else for(;
r<B&&!1!==l.apply(b[r++],v);
);
else if(m)for(d in b){
if(!1===l.call(b[d],d,b[d]))break
}else for(;
r<B&&!1!==l.call(b[r],r,b[r++]);
);
return b
},trim:bb&&!bb.call("\ufeff\u00a0")?function(b){
return null==b?"":bb.call(b)
}:function(b){
return null==b?"":(b+"").replace(Fc,"")
},makeArray:function(b,c){
var v,d=c||[];
return null!=b&&(v=f.type(b),null==b.length||"string"===v||"function"===v||"regexp"===v||f.isWindow(b)?Fb.call(d,
b):f.merge(d,b)),d
},inArray:function(b,c,v){
var d;
if(c){
if(Gb)return Gb.call(c,b,v);
d=c.length;
for(v=v?0>v?Math.max(0,d+v):v:0;
v<d;
v++)if(v in c&&c[v]===b)return v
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
},grep:function(b,c,v){
var d,f=[],B=0,m=b.length;
for(v=!!v;
B<m;
B++)d=!!c(b[B],B),v!==d&&f.push(b[B]);
return f
},map:function(b,l,v){
var d,r,B=[],m=0,e=b.length;
if(b instanceof f||
e!==c&&"number"==typeof e&&(0<e&&b[0]&&b[e-1]||0===e||f.isArray(b)))for(;
m<e;
m++)d=l(b[m],m,v),null!=d&&(B[B.length]=d);
else for(r in b)d=l(b[r],r,v),null!=d&&(B[B.length]=d);
return B.concat.apply([],B)
},guid:1,proxy:function(b,l){
var d,y,r;
return"string"==typeof l&&(d=b[l],l=b,b=d),f.isFunction(b)?(y=Z.call(arguments,2),r=function(){
return b.apply(l,y.concat(Z.call(arguments)))
},r.guid=b.guid=b.guid||f.guid++,r):c
},access:function(b,l,d,y,r,B,m){
var e,j=null==d,g=0,p=b.length;
if(d&&"object"==typeof d){
for(g in d)f.access(b,
l,g,d[g],1,B,y);
r=1
}else if(y!==c){
e=m===c&&f.isFunction(y);
j&&(e?(e=l,l=function(b,u,c){
return e.call(f(b),c)
}):(l.call(b,y),l=null));
if(l)for(;
g<p;
g++)l(b[g],d,e?y.call(b[g],g,l(b[g],d)):y,m);
r=1
}return r?b:j?l.call(b):p?l(b[0],d):B
},now:function(){
return(new Date).getTime()
}
});
f.ready.promise=function(u){
if(!Ea)if(Ea=f.Deferred(),"complete"===C.readyState)setTimeout(f.ready,1);
else if(C.addEventListener)C.addEventListener("DOMContentLoaded",Ga,!1),b.addEventListener("load",f.ready,!1);
else{
C.attachEvent("onreadystatechange",
Ga);
b.attachEvent("onload",f.ready);
var c=!1;
try{
c=null==b.frameElement&&C.documentElement
}catch(d){

}c&&c.doScroll&&function r(){
if(!f.isReady){
try{
c.doScroll("left")
}catch(b){
return setTimeout(r,50)
}f.ready()
}
}()
}return Ea.promise(u)
};
f.each("Boolean Number String Function Array Date RegExp Object".split(" "),function(b,c){
Ib["[object "+c+"]"]=c.toLowerCase()
});
Eb=f(C);
var Jb={

};
f.Callbacks=function(b){
var l;
if("string"==typeof b){
if(!(l=Jb[b])){
l=b;
var d=Jb[l]={

};
l=(f.each(l.split(fa),function(b,
u){
d[u]=!0
}),d)
}
}else l=f.extend({

},b);
b=l;
var y,r,B,m,e,j,g=[],p=!b.once&&[],q=function(c){
y=b.memory&&c;
r=!0;
j=m||0;
m=0;
e=g.length;
for(B=!0;
g&&j<e;
j++)if(!1===g[j].apply(c[0],c[1])&&b.stopOnFalse){
y=!1;
break
}B=!1;
g&&(p?p.length&&q(p.shift()):y?g=[]:t.disable())
},t={
add:function(){
if(g){
var c=g.length;
(function yc(c){
f.each(c,function(c,l){
var d=f.type(l);
"function"===d&&(!b.unique||!t.has(l))?g.push(l):l&&l.length&&"string"!==d&&yc(l)
})
})(arguments);
B?e=g.length:y&&(m=c,q(y))
}return this
},remove:function(){
return g&&
f.each(arguments,function(b,u){
for(var c;
-1<(c=f.inArray(u,g,c));
)g.splice(c,1),B&&(c<=e&&e--,c<=j&&j--)
}),this
},has:function(b){
return-1<f.inArray(b,g)
},empty:function(){
return g=[],this
},disable:function(){
return g=p=y=c,this
},disabled:function(){
return!g
},lock:function(){
return p=c,y||t.disable(),this
},locked:function(){
return!p
},fireWith:function(b,u){
return u=u||[],u=[b,u.slice?u.slice():u],g&&(!r||p)&&(B?p.push(u):q(u)),this
},fire:function(){
return t.fireWith(this,arguments),this
},fired:function(){
return!!r
}
};

return t
};
f.extend({
Deferred:function(b){
var c=[["resolve","done",f.Callbacks("once memory"),"resolved"],["reject","fail",f.Callbacks("once memory"),"rejected"],["notify","progress",f.Callbacks("memory")]],d="pending",y={
state:function(){
return d
},always:function(){
return r.done(arguments).fail(arguments),this
},then:function(){
var b=arguments;
return f.Deferred(function(u){
f.each(c,function(c,l){
var d=l[0],v=b[c];
r[l[1]](f.isFunction(v)?function(){
var b=v.apply(this,arguments);
b&&f.isFunction(b.promise)?
b.promise().done(u.resolve).fail(u.reject).progress(u.notify):u[d+"With"](this===r?u:this,[b])
}:u[d])
});
b=null
}).promise()
},promise:function(b){
return null!=b?f.extend(b,y):y
}
},r={

};
return y.pipe=y.then,f.each(c,function(b,u){
var f=u[2],e=u[3];
y[u[1]]=f.add;
e&&f.add(function(){
d=e
},c[b^1][2].disable,c[2][2].lock);
r[u[0]]=f.fire;
r[u[0]+"With"]=f.fireWith
}),y.promise(r),b&&b.call(r,r),r
},when:function(b){
var c=0,d=Z.call(arguments),y=d.length,r=1!==y||b&&f.isFunction(b.promise)?y:0,e=1===r?b:f.Deferred(),
m=function(b,u,c){
return function(l){
u[b]=this;
c[b]=1<arguments.length?Z.call(arguments):l;
c===j?e.notifyWith(u,c):--r||e.resolveWith(u,c)
}
},j,g,p;
if(1<y){
j=Array(y);
g=Array(y);
for(p=Array(y);
c<y;
c++)d[c]&&f.isFunction(d[c].promise)?d[c].promise().done(m(c,p,d)).fail(e.reject).progress(m(c,g,j)):--r
}return r||e.resolveWith(p,d),e.promise()
}
});
var Oc=f,cb,O,Ha,ga,Ia,Ja,T,ha,Ka,db,ua,Kb,I=C.createElement("div");
I.setAttribute("className","t");
I.innerHTML="  <link/><table></table><a href='/a'>a</a><input type='checkbox'/>";

Ha=I.getElementsByTagName("*");
ga=I.getElementsByTagName("a")[0];
ga.style.cssText="top:1px;
float:left;
opacity:.5";
if(!Ha||!Ha.length)cb={

};
else{
Ia=C.createElement("select");
Ja=Ia.appendChild(C.createElement("option"));
T=I.getElementsByTagName("input")[0];
O={
leadingWhitespace:3===I.firstChild.nodeType,tbody:!I.getElementsByTagName("tbody").length,htmlSerialize:!!I.getElementsByTagName("link").length,style:/top/.test(ga.getAttribute("style")),hrefNormalized:"/a"===ga.getAttribute("href"),opacity:/^0.5/.test(ga.style.opacity),
cssFloat:!!ga.style.cssFloat,checkOn:"on"===T.value,optSelected:Ja.selected,getSetAttribute:"t"!==I.className,enctype:!!C.createElement("form").enctype,html5Clone:"<:nav></:nav>"!==C.createElement("nav").cloneNode(!0).outerHTML,boxModel:"CSS1Compat"===C.compatMode,submitBubbles:!0,changeBubbles:!0,focusinBubbles:!1,deleteExpando:!0,noCloneEvent:!0,inlineBlockNeedsLayout:!1,shrinkWrapBlocks:!1,reliableMarginRight:!0,boxSizingReliable:!0,pixelPosition:!1
};
T.checked=!0;
O.noCloneChecked=T.cloneNode(!0).checked;

Ia.disabled=!0;
O.optDisabled=!Ja.disabled;
try{
delete I.test
}catch(Qd){
O.deleteExpando=!1
}!I.addEventListener&&I.attachEvent&&I.fireEvent&&(I.attachEvent("onclick",Kb=function(){
O.noCloneEvent=!1
}),I.cloneNode(!0).fireEvent("onclick"),I.detachEvent("onclick",Kb));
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
if(I.attachEvent)for(db in{
submit:!0,change:!0,focusin:!0
})Ka="on"+db,(ua=Ka in I)||(I.setAttribute(Ka,"return;
"),ua="function"==typeof I[Ka]),O[db+"Bubbles"]=ua;
cb=(f(function(){
var u,c,d,f,r=C.getElementsByTagName("body")[0];
r&&(u=C.createElement("div"),u.style.cssText="visibility:hidden;
border:0;
width:0;
height:0;
position:static;
top:0;
margin-top:1px",r.insertBefore(u,r.firstChild),c=C.createElement("div"),
u.appendChild(c),c.innerHTML="<table><tr><td></td><td>t</td></tr></table>",d=c.getElementsByTagName("td"),d[0].style.cssText="padding:0;
margin:0;
border:0;
display:none",ua=0===d[0].offsetHeight,d[0].style.display="",d[1].style.display="none",O.reliableHiddenOffsets=ua&&0===d[0].offsetHeight,c.innerHTML="",c.style.cssText="box-sizing:border-box;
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
4===c.offsetWidth,O.doesNotIncludeMarginInBodyOffset=1!==r.offsetTop,b.getComputedStyle&&(O.pixelPosition="1%"!==(b.getComputedStyle(c,null)||{

}).top,O.boxSizingReliable="4px"===(b.getComputedStyle(c,null)||{
width:"4px"
}).width,f=C.createElement("div"),f.style.cssText=c.style.cssText="padding:0;
margin:0;
border:0;
display:block;
overflow:hidden;
",f.style.marginRight=f.style.width="0",c.style.width="1px",c.appendChild(f),O.reliableMarginRight=!parseFloat((b.getComputedStyle(f,null)||{

}).marginRight)),
"undefined"!=typeof c.style.zoom&&(c.innerHTML="",c.style.cssText="padding:0;
margin:0;
border:0;
display:block;
overflow:hidden;
width:1px;
padding:1px;
display:inline;
zoom:1",O.inlineBlockNeedsLayout=3===c.offsetWidth,c.style.display="block",c.style.overflow="visible",c.innerHTML="<div></div>",c.firstChild.style.width="5px",O.shrinkWrapBlocks=3!==c.offsetWidth,u.style.zoom=1),r.removeChild(u))
}),ha.removeChild(I),Ha=ga=Ia=Ja=T=ha=I=null,O)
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
},data:function(b,l,d,y){
if(f.acceptData(b)){
var r,e,m=f.expando,j="string"==typeof l,g=b.nodeType,p=g?f.cache:b,q=g?b[m]:b[m]&&m;
if(q&&p[q]&&(y||p[q].data)||!(j&&d===c)){
q||(g?b[m]=q=f.deletedIds.pop()||f.guid++:q=m);
p[q]||(p[q]={

},
g||(p[q].toJSON=f.noop));
if("object"==typeof l||"function"==typeof l)y?p[q]=f.extend(p[q],l):p[q].data=f.extend(p[q].data,l);
return r=p[q],y||(r.data||(r.data={

}),r=r.data),d!==c&&(r[f.camelCase(l)]=d),j?(e=r[l],null==e&&(e=r[f.camelCase(l)])):e=r,e
}
}
},removeData:function(b,c,d){
if(f.acceptData(b)){
var y,r,B,m=b.nodeType,j=m?f.cache:b,g=m?b[f.expando]:f.expando;
if(j[g]){
if(c&&(y=d?j[g]:j[g].data)){
f.isArray(c)||(c in y?c=[c]:(c=f.camelCase(c),c in y?c=[c]:c=c.split(" ")));
r=0;
for(B=c.length;
r<B;
r++)delete y[c[r]];

if(!(d?e:f.isEmptyObject)(y))return
}if(d||!(delete j[g].data,!e(j[g])))m?f.cleanData([b],!0):f.support.deleteExpando||j!=j.window?delete j[g]:j[g]=null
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
data:function(b,l){
var v,y,r,e,m,j=this[0],g=0,p=null;
if(b===c){
if(this.length&&(p=f.data(j),1===j.nodeType&&!f._data(j,"parsedAttrs"))){
r=j.attributes;
for(m=r.length;
g<
m;
g++)e=r[g].name,e.indexOf("data-")||(e=f.camelCase(e.substring(5)),d(j,e,p[e]));
f._data(j,"parsedAttrs",!0)
}return p
}return"object"==typeof b?this.each(function(){
f.data(this,b)
}):(v=b.split(".",2),v[1]=v[1]?"."+v[1]:"",y=v[1]+"!",f.access(this,function(l){
if(l===c)return p=this.triggerHandler("getData"+y,[v[0]]),p===c&&j&&(p=f.data(j,b),p=d(j,b,p)),p===c&&v[1]?this.data(v[0]):p;
v[1]=l;
this.each(function(){
var c=f(this);
c.triggerHandler("setData"+y,v);
f.data(this,b,l);
c.triggerHandler("changeData"+
y,v)
})
},null,l,1<arguments.length,null,!1))
},removeData:function(b){
return this.each(function(){
f.removeData(this,b)
})
}
});
f.extend({
queue:function(b,c,d){
var y;
if(b)return c=(c||"fx")+"queue",y=f._data(b,c),d&&(!y||f.isArray(d)?y=f._data(b,c,f.makeArray(d)):y.push(d)),y||[]
},dequeue:function(b,c){
c=c||"fx";
var d=f.queue(b,c),y=d.length,r=d.shift(),e=f._queueHooks(b,c),m=function(){
f.dequeue(b,c)
};
"inprogress"===r&&(r=d.shift(),y--);
r&&("fx"===c&&d.unshift("inprogress"),delete e.stop,r.call(b,m,e));

!y&&e&&e.empty.fire()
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
},delay:function(b,c){
return b=f.fx?f.fx.speeds[b]||b:b,c=c||"fx",this.queue(c,function(c,l){
var d=setTimeout(c,b);
l.stop=function(){
clearTimeout(d)
}
})
},clearQueue:function(b){
return this.queue(b||"fx",[])
},promise:function(b,l){
var d,y=1,r=f.Deferred(),e=this,m=this.length,j=function(){
--y||r.resolveWith(e,[e])
};
"string"!=typeof b&&(l=b,b=c);
for(b=b||"fx";
m--;
)(d=f._data(e[m],b+"queueHooks"))&&d.empty&&(y++,d.empty.add(j));
return j(),r.promise(l)
}
});
var ba,Lb,Mb,Nb=/[\t\r\n]/g,Pc=/\r/g,Qc=/^(?:button|input)$/i,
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
}catch(l){

}
})
},addClass:function(b){
var c,d,y,r,e,m,j;
if(f.isFunction(b))return this.each(function(c){
f(this).addClass(b.call(this,c,this.className))
});
if(b&&"string"==typeof b){
c=b.split(fa);
d=0;
for(y=this.length;
d<y;
d++)if(r=this[d],1===r.nodeType)if(!r.className&&1===c.length)r.className=b;
else{
e=" "+r.className+" ";
m=0;
for(j=c.length;
m<j;
m++)0>e.indexOf(" "+c[m]+" ")&&(e+=c[m]+" ");
r.className=f.trim(e)
}
}return this
},removeClass:function(b){
var l,
d,y,r,e,m,j;
if(f.isFunction(b))return this.each(function(c){
f(this).removeClass(b.call(this,c,this.className))
});
if(b&&"string"==typeof b||b===c){
l=(b||"").split(fa);
m=0;
for(j=this.length;
m<j;
m++)if(y=this[m],1===y.nodeType&&y.className){
d=(" "+y.className+" ").replace(Nb," ");
r=0;
for(e=l.length;
r<e;
r++)for(;
0<=d.indexOf(" "+l[r]+" ");
)d=d.replace(" "+l[r]+" "," ");
y.className=b?f.trim(d):""
}
}return this
},toggleClass:function(b,c){
var d=typeof b,y="boolean"==typeof c;
return f.isFunction(b)?this.each(function(d){
f(this).toggleClass(b.call(this,
d,this.className,c),c)
}):this.each(function(){
if("string"===d)for(var r,e=0,m=f(this),j=c,g=b.split(fa);
r=g[e++];
)j=y?j:!m.hasClass(r),m[j?"addClass":"removeClass"](r);
else if("undefined"===d||"boolean"===d)this.className&&f._data(this,"__className__",this.className),this.className=this.className||!1===b?"":f._data(this,"__className__")||""
})
},hasClass:function(b){
b=" "+b+" ";
for(var c=0,d=this.length;
c<d;
c++)if(1===this[c].nodeType&&0<=(" "+this[c].className+" ").replace(Nb," ").indexOf(b))return!0;

return!1
},val:function(b){
var l,d,y,r=this[0];
if(arguments.length)return y=f.isFunction(b),this.each(function(d){
var v,r=f(this);
if(1===this.nodeType&&(y?v=b.call(this,d,r.val()):v=b,null==v?v="":"number"==typeof v?v+="":f.isArray(v)&&(v=f.map(v,function(b){
return null==b?"":b+""
})),l=f.valHooks[this.type]||f.valHooks[this.nodeName.toLowerCase()],!l||!("set"in l)||l.set(this,v,"value")===c))this.value=v
});
if(r)return l=f.valHooks[r.type]||f.valHooks[r.nodeName.toLowerCase()],l&&"get"in l&&(d=l.get(r,
"value"))!==c?d:(d=r.value,"string"==typeof d?d.replace(Pc,""):null==d?"":d)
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
var c,d,y=b.selectedIndex,r=[],e=b.options,m="select-one"===b.type;
if(0>y)return null;
b=m?y:0;
for(d=m?y+1:e.length;
b<d;
b++)if(c=e[b],c.selected&&(f.support.optDisabled?!c.disabled:null===c.getAttribute("disabled"))&&(!c.parentNode.disabled||!f.nodeName(c.parentNode,"optgroup"))){
c=f(c).val();

if(m)return c;
r.push(c)
}return m&&!r.length&&e.length?f(e[y]).val():r
},set:function(b,c){
var d=f.makeArray(c);
return f(b).find("option").each(function(){
this.selected=0<=f.inArray(f(this).val(),d)
}),d.length||(b.selectedIndex=-1),d
}
}
},attrFn:{

},attr:function(b,l,d,y){
var r,e,m=b.nodeType;
if(b&&!(3===m||8===m||2===m)){
if(y&&f.isFunction(f.fn[l]))return f(b)[l](d);
if("undefined"==typeof b.getAttribute)return f.prop(b,l,d);
(y=1!==m||!f.isXMLDoc(b))&&(l=l.toLowerCase(),e=f.attrHooks[l]||(Ob.test(l)?Lb:
ba));
if(d!==c){
if(null===d){
f.removeAttr(b,l);
return
}return e&&"set"in e&&y&&(r=e.set(b,d,l))!==c?r:(b.setAttribute(l,d+""),d)
}return e&&"get"in e&&y&&null!==(r=e.get(b,l))?r:(r=b.getAttribute(l),null===r?c:r)
}
},removeAttr:function(b,c){
var d,y,r,e,m=0;
if(c&&1===b.nodeType)for(y=c.split(fa);
m<y.length;
m++)(r=y[m])&&(d=f.propFix[r]||r,e=Ob.test(r),e||f.attr(b,r,""),b.removeAttribute(Pb?r:d),e&&d in b&&(b[d]=!1))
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
return ba&&f.nodeName(b,"button")?ba.get(b,c):c in b?b.value:null
},set:function(b,c,d){
if(ba&&f.nodeName(b,"button"))return ba.set(b,c,d);
b.value=c
}
}
},propFix:{
tabindex:"tabIndex",readonly:"readOnly","for":"htmlFor","class":"className",maxlength:"maxLength",cellspacing:"cellSpacing",cellpadding:"cellPadding",rowspan:"rowSpan",colspan:"colSpan",
usemap:"useMap",frameborder:"frameBorder",contenteditable:"contentEditable"
},prop:function(b,l,d){
var y,r,e,m=b.nodeType;
if(b&&!(3===m||8===m||2===m))return e=1!==m||!f.isXMLDoc(b),e&&(l=f.propFix[l]||l,r=f.propHooks[l]),d!==c?r&&"set"in r&&(y=r.set(b,d,l))!==c?y:b[l]=d:r&&"get"in r&&null!==(y=r.get(b,l))?y:b[l]
},propHooks:{
tabIndex:{
get:function(b){
var l=b.getAttributeNode("tabindex");
return l&&l.specified?parseInt(l.value,10):Rc.test(b.nodeName)||Sc.test(b.nodeName)&&b.href?0:c
}
}
}
});
Lb={
get:function(b,
l){
var d,y=f.prop(b,l);
return!0===y||"boolean"!=typeof y&&(d=b.getAttributeNode(l))&&!1!==d.nodeValue?l.toLowerCase():c
},set:function(b,c,d){
var y;
return!1===c?f.removeAttr(b,d):(y=f.propFix[d]||d,y in b&&(b[y]=!0),b.setAttribute(d,d.toLowerCase())),d
}
};
Pb||(Mb={
name:!0,id:!0,coords:!0
},ba=f.valHooks.button={
get:function(b,l){
var d;
return d=b.getAttributeNode(l),d&&(Mb[l]?""!==d.value:d.specified)?d.value:c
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
var eb=/^(?:textarea|input|select)$/i,Qb=/^([^\.]*|)(?:\.(.+)|)$/,Tc=/(?:^|\s)hover(\.\S+|)\b/,Uc=/^key/,Vc=/^(?:mouse|contextmenu)|click/,Rb=/^(?:focusinfocus|focusoutblur)$/,Sb=function(b){
return f.event.special.hover?b:b.replace(Tc,"mouseenter$1 mouseleave$1")
};
f.event={
add:function(b,l,d,y,r){
var e,m,j,g,p,q,t,n,x;
if(!(3===b.nodeType||8===b.nodeType||!l||!d||!(e=f._data(b)))){
d.handler&&(t=d,d=t.handler,r=t.selector);

d.guid||(d.guid=f.guid++);
(j=e.events)||(e.events=j={

});
(m=e.handle)||(e.handle=m=function(b){
return"undefined"!=typeof f&&(!b||f.event.triggered!==b.type)?f.event.dispatch.apply(m.elem,arguments):c
},m.elem=b);
l=f.trim(Sb(l)).split(" ");
for(e=0;
e<l.length;
e++){
g=Qb.exec(l[e])||[];
p=g[1];
q=(g[2]||"").split(".").sort();
x=f.event.special[p]||{

};
p=(r?x.delegateType:x.bindType)||p;
x=f.event.special[p]||{

};
g=f.extend({
type:p,origType:g[1],data:y,handler:d,guid:d.guid,selector:r,needsContext:r&&f.expr.match.needsContext.test(r),
namespace:q.join(".")
},t);
n=j[p];
if(!n&&(n=j[p]=[],n.delegateCount=0,!x.setup||!1===x.setup.call(b,y,q,m)))b.addEventListener?b.addEventListener(p,m,!1):b.attachEvent&&b.attachEvent("on"+p,m);
x.add&&(x.add.call(b,g),g.handler.guid||(g.handler.guid=d.guid));
r?n.splice(n.delegateCount++,0,g):n.push(g);
f.event.global[p]=!0
}b=null
}
},global:{

},remove:function(b,c,d,y,e){
var j,m,g,p,q,t,n,x,A,D,s=f.hasData(b)&&f._data(b);
if(s&&(n=s.events)){
c=f.trim(Sb(c||"")).split(" ");
for(j=0;
j<c.length;
j++)if(m=Qb.exec(c[j])||
[],g=p=m[1],m=m[2],g){
x=f.event.special[g]||{

};
g=(y?x.delegateType:x.bindType)||g;
A=n[g]||[];
q=A.length;
m=m?RegExp("(^|\\.)"+m.split(".").sort().join("\\.(?:.*\\.|)")+"(\\.|$)"):null;
for(t=0;
t<A.length;
t++)D=A[t],(e||p===D.origType)&&(!d||d.guid===D.guid)&&(!m||m.test(D.namespace))&&(!y||y===D.selector||"**"===y&&D.selector)&&(A.splice(t--,1),D.selector&&A.delegateCount--,x.remove&&x.remove.call(b,D));
0===A.length&&q!==A.length&&((!x.teardown||!1===x.teardown.call(b,m,s.handle))&&f.removeEvent(b,
g,s.handle),delete n[g])
}else for(g in n)f.event.remove(b,g+c[j],d,y,!0);
f.isEmptyObject(n)&&(delete s.handle,f.removeData(b,"events",!0))
}
},customEvent:{
getData:!0,setData:!0,changeData:!0
},trigger:function(u,l,d,y){
if(!d||3!==d.nodeType&&8!==d.nodeType){
var e,j,m,g,p,q,t,n=u.type||u;
g=[];
if(!Rb.test(n+f.event.triggered)&&(0<=n.indexOf("!")&&(n=n.slice(0,-1),e=!0),0<=n.indexOf(".")&&(g=n.split("."),n=g.shift(),g.sort()),d&&!f.event.customEvent[n]||f.event.global[n]))if(u="object"==typeof u?u[f.expando]?
u:new f.Event(n,u):new f.Event(n),u.type=n,u.isTrigger=!0,u.exclusive=e,u.namespace=g.join("."),u.namespace_re=u.namespace?RegExp("(^|\\.)"+g.join("\\.(?:.*\\.|)")+"(\\.|$)"):null,g=0>n.indexOf(":")?"on"+n:"",d){
if(u.result=c,u.target||(u.target=d),l=null!=l?f.makeArray(l):[],l.unshift(u),p=f.event.special[n]||{

},!(p.trigger&&!1===p.trigger.apply(d,l))){
t=[[d,p.bindType||n]];
if(!y&&!p.noBubble&&!f.isWindow(d)){
j=p.delegateType||n;
e=Rb.test(j+n)?d:d.parentNode;
for(m=d;
e;
e=e.parentNode)t.push([e,j]),
m=e;
m===(d.ownerDocument||C)&&t.push([m.defaultView||m.parentWindow||b,j])
}for(j=0;
j<t.length&&!u.isPropagationStopped();
j++)e=t[j][0],u.type=t[j][1],(q=(f._data(e,"events")||{

})[u.type]&&f._data(e,"handle"))&&q.apply(e,l),(q=g&&e[g])&&f.acceptData(e)&&q.apply&&!1===q.apply(e,l)&&u.preventDefault();
return u.type=n,!y&&!u.isDefaultPrevented()&&(!p._default||!1===p._default.apply(d.ownerDocument,l))&&("click"!==n||!f.nodeName(d,"a"))&&f.acceptData(d)&&g&&d[n]&&("focus"!==n&&"blur"!==n||0!==u.target.offsetWidth)&&
!f.isWindow(d)&&(m=d[g],m&&(d[g]=null),f.event.triggered=n,d[n](),f.event.triggered=c,m&&(d[g]=m)),u.result
}
}else for(j in d=f.cache,d)d[j].events&&d[j].events[n]&&f.event.trigger(u,l,d[j].handle.elem,!0)
}
},dispatch:function(u){
u=f.event.fix(u||b.event);
var l,d,y,e,j,m,g=(f._data(this,"events")||{

})[u.type]||[],p=g.delegateCount,q=Z.call(arguments),n=!u.exclusive&&!u.namespace,t=f.event.special[u.type]||{

},x=[];
q[0]=u;
u.delegateTarget=this;
if(!(t.preDispatch&&!1===t.preDispatch.call(this,u))){
if(p&&
(!u.button||"click"!==u.type))for(d=u.target;
d!=this;
d=d.parentNode||this)if(!0!==d.disabled||"click"!==u.type){
e={

};
j=[];
for(l=0;
l<p;
l++)y=g[l],m=y.selector,e[m]===c&&(e[m]=y.needsContext?0<=f(m,this).index(d):f.find(m,this,null,[d]).length),e[m]&&j.push(y);
j.length&&x.push({
elem:d,matches:j
})
}g.length>p&&x.push({
elem:this,matches:g.slice(p)
});
for(l=0;
l<x.length&&!u.isPropagationStopped();
l++){
e=x[l];
u.currentTarget=e.elem;
for(d=0;
d<e.matches.length&&!u.isImmediatePropagationStopped();
d++)if(y=e.matches[d],
n||!u.namespace&&!y.namespace||u.namespace_re&&u.namespace_re.test(y.namespace))u.data=y.data,u.handleObj=y,y=((f.event.special[y.origType]||{

}).handle||y.handler).apply(e.elem,q),y!==c&&(u.result=y,!1===y&&(u.preventDefault(),u.stopPropagation()))
}return t.postDispatch&&t.postDispatch.call(this,u),u.result
}
},props:"attrChange attrName relatedNode srcElement altKey bubbles cancelable ctrlKey currentTarget eventPhase metaKey relatedTarget shiftKey target timeStamp view which".split(" "),fixHooks:{

},
keyHooks:{
props:["char","charCode","key","keyCode"],filter:function(b,c){
return null==b.which&&(b.which=null!=c.charCode?c.charCode:c.keyCode),b
}
},mouseHooks:{
props:"button buttons clientX clientY fromElement offsetX offsetY pageX pageY screenX screenY toElement".split(" "),filter:function(b,d){
var f,e,r,j=d.button,m=d.fromElement;
return null==b.pageX&&null!=d.clientX&&(f=b.target.ownerDocument||C,e=f.documentElement,r=f.body,b.pageX=d.clientX+(e&&e.scrollLeft||r&&r.scrollLeft||0)-(e&&e.clientLeft||
r&&r.clientLeft||0),b.pageY=d.clientY+(e&&e.scrollTop||r&&r.scrollTop||0)-(e&&e.clientTop||r&&r.clientTop||0)),!b.relatedTarget&&m&&(b.relatedTarget=m===b.target?d.toElement:m),!b.which&&j!==c&&(b.which=j&1?1:j&2?3:j&4?2:0),b
}
},fix:function(b){
if(b[f.expando])return b;
var c,d,e=b,r=f.event.fixHooks[b.type]||{

},j=r.props?this.props.concat(r.props):this.props;
b=f.Event(e);
for(c=j.length;
c;
)d=j[--c],b[d]=e[d];
return b.target||(b.target=e.srcElement||C),3===b.target.nodeType&&(b.target=b.target.parentNode),
b.metaKey=!!b.metaKey,r.filter?r.filter(b,e):b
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
if(this instanceof f.Event)b&&b.type?(this.originalEvent=b,this.type=b.type,this.isDefaultPrevented=b.defaultPrevented||!1===b.returnValue||b.getPreventDefault&&b.getPreventDefault()?n:g):this.type=b,c&&f.extend(this,c),this.timeStamp=b&&b.timeStamp||f.now(),
this[f.expando]=!0;
else return new f.Event(b,c)
};
f.Event.prototype={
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
0===d++&&C.addEventListener(b,e,!0)
},teardown:function(){
0===--d&&C.removeEventListener(b,e,!0)
}
}
});
f.fn.extend({
on:function(b,d,v,e,r){
var j,m;
if("object"==typeof b){
"string"!=typeof d&&(v=v||d,d=c);
for(m in b)this.on(m,d,v,b[m],r);
return this
}null==v&&null==e?(e=d,v=d=c):null==e&&("string"==typeof d?(e=v,v=c):(e=v,v=d,d=c));
if(!1===e)e=g;
else if(!e)return this;
return 1===r&&(j=e,e=function(b){
return f().off(b),j.apply(this,arguments)
},e.guid=j.guid||(j.guid=f.guid++)),this.each(function(){
f.event.add(this,
b,e,v,d)
})
},one:function(b,c,d,f){
return this.on(b,c,d,f,1)
},off:function(b,d,v){
var e,r;
if(b&&b.preventDefault&&b.handleObj)return e=b.handleObj,f(b.delegateTarget).off(e.namespace?e.origType+"."+e.namespace:e.origType,e.selector,e.handler),this;
if("object"==typeof b){
for(r in b)this.off(r,d,b[r]);
return this
}if(!1===d||"function"==typeof d)v=d,d=c;
return!1===v&&(v=g),this.each(function(){
f.event.remove(this,b,v,d)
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
b.guid||f.guid++,e=0,r=function(d){
var v=(f._data(this,"lastToggle"+b.guid)||0)%e;
return f._data(this,"lastToggle"+b.guid,v+1),d.preventDefault(),c[v].apply(this,arguments)||!1
};
for(r.guid=d;
e<c.length;
)c[e++].guid=d;
return this.click(r)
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
var Wc=b,F=function(b,c,d,f){
d=d||[];
c=c||W;
var e,j,m,g,p=c.nodeType;
if(!b||"string"!=typeof b)return d;
if(1!==p&&9!==p)return[];
m=La(c);
if(!m&&!f&&(e=Xc.exec(b)))if(g=e[1])if(9===p){
j=c.getElementById(g);
if(!j||!j.parentNode)return d;
if(j.id===g)return d.push(j),d
}else{
if(c.ownerDocument&&
(j=c.ownerDocument.getElementById(g))&&Tb(c,j)&&j.id===g)return d.push(j),d
}else{
if(e[2])return oa.apply(d,pa.call(c.getElementsByTagName(b),0)),d;
if((g=e[3])&&Ub&&c.getElementsByClassName)return oa.apply(d,pa.call(c.getElementsByClassName(g),0)),d
}return fb(b.replace(Ma,"$1"),c,d,f,m)
},va=function(b){
return function(c){
return"input"===c.nodeName.toLowerCase()&&c.type===b
}
},Vb=function(b){
return function(c){
var d=c.nodeName.toLowerCase();
return("input"===d||"button"===d)&&c.type===b
}
},ia=function(b){
return X(function(c){
return c=
+c,X(function(d,f){
for(var e,j=b([],d.length,c),m=j.length;
m--;
)d[e=j[m]]&&(d[e]=!(f[e]=d[e]))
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
var d,f,e,j,m,g,p;
if(m=Wb[N][b])return c?0:m.slice(0);
m=b;
g=[];
for(p=G.preFilter;
m;
){
if(!d||(f=Yc.exec(m)))f&&(m=m.slice(f[0].length)),g.push(e=[]);
d=!1;
if(f=Zc.exec(m))e.push(d=new Xb(f.shift())),m=m.slice(d.length),d.type=f[0].replace(Ma," ");
for(j in G.filter)(f=Oa[j].exec(m))&&
(!p[j]||(f=p[j](f,W,!0)))&&(e.push(d=new Xb(f.shift())),m=m.slice(d.length),d.type=j,d.matches=f);
if(!d)break
}return c?m.length:m?F.error(b):Wb(b,g).slice(0)
},hb=function(b,c,d){
var f=c.dir,e=d&&"parentNode"===c.dir,j=$c++;
return c.first?function(c,d,l){
for(;
c=c[f];
)if(e||1===c.nodeType)return b(c,d,l)
}:function(c,d,l){
if(l)for(;
c=c[f];
){
if((e||1===c.nodeType)&&b(c,d,l))return c
}else for(var v,g=wa+" "+j+" ",p=g+gb;
c=c[f];
)if(e||1===c.nodeType){
if((v=c[N])===p)return c.sizset;
if("string"==typeof v&&
0===v.indexOf(g)){
if(c.sizset)return c
}else{
c[N]=p;
if(b(c,d,l))return c.sizset=!0,c;
c.sizset=!1
}
}
}
},ib=function(b){
return 1<b.length?function(c,d,f){
for(var e=b.length;
e--;
)if(!b[e](c,d,f))return!1;
return!0
}:b[0]
},Qa=function(b,c,d,f,e){
for(var j,m=[],g=0,p=b.length,q=null!=c;
g<p;
g++)if(j=b[g])if(!d||d(j,f,e))m.push(j),q&&c.push(g);
return m
},jb=function(b,c,d,f,e,j){
return f&&!f[N]&&(f=jb(f)),e&&!e[N]&&(e=jb(e,j)),X(function(j,g,p,B){
if(!j||!e){
var q,n,t=[],x=[],A=g.length;
if(!(n=j)){
n=c||"*";
var D=
p.nodeType?[p]:p,s=[];
q=0;
for(var z=D.length;
q<z;
q++)F(n,D[q],s,j);
n=s
}D=b&&(j||!c)?Qa(n,t,b,p,B):n;
s=d?e||(j?b:A||f)?[]:g:D;
d&&d(D,s,p,B);
if(f){
n=Qa(s,x);
f(n,[],p,B);
for(p=n.length;
p--;
)if(q=n[p])s[x[p]]=!(D[x[p]]=q)
}if(j)for(p=b&&s.length;
p--;
){
if(q=s[p])j[t[p]]=!(g[t[p]]=q)
}else s=Qa(s===g?s.splice(A,s.length):s),e?e(null,g,s,B):oa.apply(g,s)
}
})
},kb=function(b){
var c,d,f,e=b.length,j=G.relative[b[0].type];
d=j||G.relative[" "];
for(var m=j?1:0,g=hb(function(b){
return b===c
},d,!0),p=hb(function(b){
return-1<
Yb.call(c,b)
},d,!0),q=[function(b,d,u){
return!j&&(u||d!==Ra)||((c=d).nodeType?g(b,d,u):p(b,d,u))
}];
m<e;
m++)if(d=G.relative[b[m].type])q=[hb(ib(q),d)];
else{
d=G.filter[b[m].type].apply(null,b[m].matches);
if(d[N]){
for(f=++m;
f<e&&!G.relative[b[f].type];
f++);
return jb(1<m&&ib(q),1<m&&b.slice(0,m-1).join("").replace(Ma,"$1"),d,m<f&&kb(b.slice(m,f)),f<e&&kb(b=b.slice(f)),f<e&&b.join(""))
}q.push(d)
}return ib(q)
},fb=function(b,c,d,f,e){
var j,m,g,p,q=Pa(b);
if(!f&&1===q.length){
m=q[0]=q[0].slice(0);
if(2<m.length&&
"ID"===(g=m[0]).type&&9===c.nodeType&&!e&&G.relative[m[1].type]){
c=G.find.ID(g.matches[0].replace(ja,""),c,e)[0];
if(!c)return d;
b=b.slice(m.shift().length)
}for(j=Oa.POS.test(b)?-1:m.length-1;
0<=j;
j--){
g=m[j];
if(G.relative[p=g.type])break;
if(p=G.find[p])if(f=p(g.matches[0].replace(ja,""),lb.test(m[0].type)&&c.parentNode||c,e)){
m.splice(j,1);
b=f.length&&m.join("");
if(!b)return oa.apply(d,pa.call(f,0)),d;
break
}
}
}return mb(b,q)(f,c,e,d,lb.test(b)),d
},Zb=function(){

},gb,nb,G,Sa,La,Tb,mb,ob,xa,Ra,$b=!0,
N=("sizcache"+Math.random()).replace(".",""),Xb=String,W=Wc.document,V=W.documentElement,wa=0,$c=0,ad=[].pop,oa=[].push,pa=[].slice,Yb=[].indexOf||function(b){
for(var c=0,d=this.length;
c<d;
c++)if(this[c]===b)return c;
return-1
},X=function(b,c){
return b[N]=null==c||c,b
},pb=function(){
var b={

},c=[];
return X(function(d,f){
return c.push(d)>G.cacheLength&&delete b[c.shift()],b[d]=f
},b)
},ac=pb(),Wb=pb(),bc=pb(),cc="\\[[\\x20\\t\\r\\n\\f]*((?:\\\\.|[-\\w]|[^\\x00-\\xa0])+)[\\x20\\t\\r\\n\\f]*(?:([*^$|!~]?=)[\\x20\\t\\r\\n\\f]*(?:(['\"])((?:\\\\.|[^\\\\])*?)\\3|("+
"(?:\\\\.|[-\\w]|[^\\x00-\\xa0])+".replace("w","w#")+")|)|)[\\x20\\t\\r\\n\\f]*\\]",qb=":((?:\\\\.|[-\\w]|[^\\x00-\\xa0])+)(?:\\((?:(['\"])((?:\\\\.|[^\\\\])*?)\\2|([^()[\\]]*|(?:(?:"+cc+")|[^:]|\\\\.)*|.*))\\)|)",Ma=/^[\x20\t\r\n\f]+|((?:^|[^\\])(?:\\.)*)[\x20\t\r\n\f]+$/g,Yc=/^[\x20\t\r\n\f]*,[\x20\t\r\n\f]*/,Zc=/^[\x20\t\r\n\f]*([\x20\t\r\n\f>+~])[\x20\t\r\n\f]*/,bd=RegExp(qb),Xc=/^(?:#([\w\-]+)|(\w+)|\.([\w\-]+))$/,lb=/[\x20\t\r\n\f]*[+~]/,cd=/h\d/i,dd=/input|select|textarea|button/i,ja=/\\(?!\\)/g,
Oa={
ID:/^#((?:\\.|[-\w]|[^\x00-\xa0])+)/,CLASS:/^\.((?:\\.|[-\w]|[^\x00-\xa0])+)/,NAME:/^\[name=['"]?((?:\\.|[-\w]|[^\x00-\xa0])+)['"]?\]/,TAG:RegExp("^("+"(?:\\\\.|[-\\w]|[^\\x00-\\xa0])+".replace("w","w*")+")"),ATTR:RegExp("^"+cc),PSEUDO:RegExp("^"+qb),POS:/:(even|odd|eq|gt|lt|nth|first|last)(?:\([\x20\t\r\n\f]*((?:-\d)?\d*)[\x20\t\r\n\f]*\)|)(?=[^-]|$)/i,CHILD:RegExp("^:(only|nth|first|last)-child(?:\\([\\x20\\t\\r\\n\\f]*(even|odd|(([+-]|)(\\d*)n|)[\\x20\\t\\r\\n\\f]*(?:([+-]|)[\\x20\\t\\r\\n\\f]*(\\d+)|))[\\x20\\t\\r\\n\\f]*\\)|)",
"i"),needsContext:RegExp("^[\\x20\\t\\r\\n\\f]*[>+~]|:(even|odd|eq|gt|lt|nth|first|last)(?:\\([\\x20\\t\\r\\n\\f]*((?:-\\d)?\\d*)[\\x20\\t\\r\\n\\f]*\\)|)(?=[^-]|$)","i")
},ca=function(b){
var c=W.createElement("div");
try{
return b(c)
}catch(d){
return!1
}finally{

}
},ed=ca(function(b){
return b.appendChild(W.createComment("")),!b.getElementsByTagName("*").length
}),fd=ca(function(b){
return b.innerHTML="<a href='#'></a>",b.firstChild&&"undefined"!==typeof b.firstChild.getAttribute&&"#"===b.firstChild.getAttribute("href")
}),
gd=ca(function(b){
b.innerHTML="<select></select>";
b=typeof b.lastChild.getAttribute("multiple");
return"boolean"!==b&&"string"!==b
}),Ub=ca(function(b){
return b.innerHTML="<div class='hidden e'></div><div class='hidden'></div>",!b.getElementsByClassName||!b.getElementsByClassName("e").length?!1:(b.lastChild.className="e",2===b.getElementsByClassName("e").length)
}),hd=ca(function(b){
b.id=N+0;
b.innerHTML="<a name='"+N+"'></a><div name='"+N+"'></div>";
V.insertBefore(b,V.firstChild);
var c=W.getElementsByName&&
W.getElementsByName(N).length===2+W.getElementsByName(N+0).length;
return nb=!W.getElementById(N),V.removeChild(b),c
});
try{
pa.call(V.childNodes,0)[0].nodeType
}catch(Rd){
pa=function(b){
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
var c,d="",f=0;
if(c=b.nodeType)if(1===c||9===c||11===c){
if("string"==typeof b.textContent)return b.textContent;
for(b=b.firstChild;
b;
b=
b.nextSibling)d+=Sa(b)
}else{
if(3===c||4===c)return b.nodeValue
}else for(;
c=b[f];
f++)d+=Sa(c);
return d
};
La=F.isXML=function(b){
return(b=b&&(b.ownerDocument||b).documentElement)?"HTML"!==b.nodeName:!1
};
Tb=F.contains=V.contains?function(b,c){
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
F.attr=function(b,c){
var d,f=La(b);
return f||(c=c.toLowerCase()),(d=G.attrHandle[c])?d(b):f||gd?b.getAttribute(c):(d=b.getAttributeNode(c),d?"boolean"==typeof b[c]?b[c]?c:null:d.specified?d.value:null:null)
};
G=F.selectors={
cacheLength:50,createPseudo:X,match:Oa,attrHandle:fd?{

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
for(var f,e=[],j=0;
f=d[j];
j++)1===f.nodeType&&e.push(f);
return e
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
return b[1]=b[1].replace(ja,""),b[3]=(b[4]||b[5]||"").replace(ja,""),"~="===b[2]&&(b[3]=" "+b[3]+" "),b.slice(0,4)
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
var c=ac[N][b];
return c||(c=ac(b,RegExp("(^|[\\x20\\t\\r\\n\\f])"+b+"([\\x20\\t\\r\\n\\f]|$)"))),function(b){
return c.test(b.className||"undefined"!==typeof b.getAttribute&&b.getAttribute("class")||"")
}
},ATTR:function(b,c,d){
return function(f){
f=F.attr(f,b);
return null==f?"!="===c:c?(f+="","="===
c?f===d:"!="===c?f!==d:"^="===c?d&&0===f.indexOf(d):"*="===c?d&&-1<f.indexOf(d):"$="===c?d&&f.substr(f.length-d.length)===d:"~="===c?-1<(" "+f+" ").indexOf(d):"|="===c?f===d||f.substr(0,d.length+1)===d+"-":!1):!0
}
},CHILD:function(b,c,d,f){
return"nth"===b?function(b){
var c,u;
c=b.parentNode;
if(1===d&&0===f)return!0;
if(c){
u=0;
for(c=c.firstChild;
c&&!(1===c.nodeType&&(u++,b===c));
c=c.nextSibling);

}return u-=f,u===d||0===u%d&&0<=u/d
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
var d,f=G.pseudos[b]||G.setFilters[b.toLowerCase()]||F.error("unsupported pseudo: "+b);
return f[N]?f(c):1<f.length?(d=[b,b,"",c],G.setFilters.hasOwnProperty(b.toLowerCase())?X(function(b,d){
for(var u,e=f(b,c),j=e.length;
j--;
)u=Yb.call(b,e[j]),b[u]=!(d[u]=e[j])
}):function(b){
return f(b,0,d)
}):f
}
},pseudos:{
not:X(function(b){
var c=[],d=[],f=mb(b.replace(Ma,"$1"));

return f[N]?X(function(b,c,d,u){
u=f(b,null,u,[]);
for(var l=b.length;
l--;
)if(d=u[l])b[l]=!(c[l]=d)
}):function(b,u,e){
return c[0]=b,f(c,null,e,d),!d.pop()
}
}),has:X(function(b){
return function(c){
return 0<F(b,c).length
}
}),contains:X(function(b){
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
return cd.test(b.nodeName)
},text:function(b){
var c,d;
return"input"===b.nodeName.toLowerCase()&&"text"===(c=b.type)&&(null==(d=b.getAttribute("type"))||d.toLowerCase()===c)
},radio:va("radio"),checkbox:va("checkbox"),
file:va("file"),password:va("password"),image:va("image"),submit:Vb("submit"),reset:Vb("reset"),button:function(b){
var c=b.nodeName.toLowerCase();
return"input"===c&&"button"===b.type||"button"===c
},input:function(b){
return dd.test(b.nodeName)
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
ob=V.compareDocumentPosition?function(b,c){
return b===c?(xa=!0,0):(!b.compareDocumentPosition||!c.compareDocumentPosition?b.compareDocumentPosition:b.compareDocumentPosition(c)&4)?-1:1
}:function(b,c){
if(b===c)return xa=
!0,0;
if(b.sourceIndex&&c.sourceIndex)return b.sourceIndex-c.sourceIndex;
var d,f,e=[],j=[];
d=b.parentNode;
f=c.parentNode;
var m=d;
if(d===f)return Na(b,c);
if(!d)return-1;
if(!f)return 1;
for(;
m;
)e.unshift(m),m=m.parentNode;
for(m=f;
m;
)j.unshift(m),m=m.parentNode;
d=e.length;
f=j.length;
for(m=0;
m<d&&m<f;
m++)if(e[m]!==j[m])return Na(e[m],j[m]);
return m===d?Na(b,j[m],-1):Na(e[m],c,1)
};
[0,0].sort(ob);
$b=!xa;
F.uniqueSort=function(b){
var c,d=1;
xa=$b;
b.sort(ob);
if(xa)for(;
c=b[d];
d++)c===b[d-1]&&b.splice(d--,1);

return b
};
F.error=function(b){
throw Error("Syntax error, unrecognized expression: "+b);

};
mb=F.compile=function(b,c){
var d,f=[],e=[],j=bc[N][b];
if(!j){
c||(c=Pa(b));
for(d=c.length;
d--;
)j=kb(c[d]),j[N]?f.push(j):e.push(j);
var m=0<f.length,g=0<e.length,p=function(b,c,d,l,u){
var j,v,q=[],n=0,B="0",t=b&&[],x=null!=u,s=Ra,A=b||g&&G.find.TAG("*",u&&c.parentNode||c),D=wa+=null==s?1:Math.E;
for(x&&(Ra=c!==W&&c,gb=p.el);
null!=(u=A[B]);
B++){
if(g&&u){
for(j=0;
v=e[j];
j++)if(v(u,c,d)){
l.push(u);
break
}x&&(wa=D,gb=
++p.el)
}m&&((u=!v&&u)&&n--,b&&t.push(u))
}n+=B;
if(m&&B!==n){
for(j=0;
v=f[j];
j++)v(t,q,c,d);
if(b){
if(0<n)for(;
B--;
)!t[B]&&!q[B]&&(q[B]=ad.call(l));
q=Qa(q)
}oa.apply(l,q);
x&&!b&&0<q.length&&1<n+f.length&&F.uniqueSort(l)
}return x&&(wa=D,Ra=s),t
};
d=(p.el=0,m?X(p):p);
j=bc(b,d)
}return j
};
if(W.querySelectorAll){
var dc,id=fb,jd=/'|\\/g,kd=/\=[\x20\t\r\n\f]*([^'"\]]*)[\x20\t\r\n\f]*\]/g,Y=[":focus"],Ta=[":active",":focus"],Ua=V.matchesSelector||V.mozMatchesSelector||V.webkitMatchesSelector||V.oMatchesSelector||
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
fb=function(b,c,d,f,e){
if(!f&&!e&&(!Y||!Y.test(b))){
var j,m,g=!0,p=N;
m=c;
j=9===c.nodeType&&b;
if(1===c.nodeType&&"object"!==c.nodeName.toLowerCase()){
j=Pa(b);
(g=c.getAttribute("id"))?p=g.replace(jd,"\\$&"):c.setAttribute("id",p);
p="[id='"+p+"'] ";
for(m=j.length;
m--;
)j[m]=p+j[m].join("");
m=lb.test(b)&&c.parentNode||c;
j=j.join(",")
}if(j)try{
return oa.apply(d,pa.call(m.querySelectorAll(j),0)),d
}catch(q){

}finally{
g||c.removeAttribute("id")
}
}return id(b,c,d,f,e)
};
Ua&&
(ca(function(b){
dc=Ua.call(b,"div");
try{
Ua.call(b,"[test!='']:sizzle"),Ta.push("!=",qb)
}catch(c){

}
}),Ta=RegExp(Ta.join("|")),F.matchesSelector=function(b,c){
c=c.replace(kd,"='$1']");
if(!La(b)&&!Ta.test(c)&&(!Y||!Y.test(c)))try{
var d=Ua.call(b,c);
if(d||dc||b.document&&11!==b.document.nodeType)return d
}catch(f){

}return 0<F(c,null,null,[b]).length
})
}G.pseudos.nth=G.pseudos.eq;
G.filters=Zb.prototype=G.pseudos;
G.setFilters=new Zb;
F.attr=f.attr;
f.find=F;
f.expr=F.selectors;
f.expr[":"]=f.expr.pseudos;
f.unique=
F.uniqueSort;
f.text=F.getText;
f.isXMLDoc=F.isXML;
f.contains=F.contains;
var ld=/Until$/,md=/^(?:parents|prev(?:Until|All))/,vc=/^.[^:#\[\.,]*$/,ec=f.expr.match.needsContext,nd={
children:!0,contents:!0,next:!0,prev:!0
};
f.fn.extend({
find:function(b){
var c,d,e,j,g,m,p=this;
if("string"!=typeof b)return f(b).filter(function(){
c=0;
for(d=p.length;
c<d;
c++)if(f.contains(p[c],this))return!0
});
m=this.pushStack("","find",b);
c=0;
for(d=this.length;
c<d;
c++)if(e=m.length,f.find(b,this[c],m),0<c)for(j=e;
j<m.length;
j++)for(g=
0;
g<e;
g++)if(m[g]===m[j]){
m.splice(j--,1);
break
}return m
},has:function(b){
var c,d=f(b,this),e=d.length;
return this.filter(function(){
for(c=0;
c<e;
c++)if(f.contains(this,d[c]))return!0
})
},not:function(b){
return this.pushStack(x(this,b,!1),"not",b)
},filter:function(b){
return this.pushStack(x(this,b,!0),"filter",b)
},is:function(b){
return!!b&&("string"==typeof b?ec.test(b)?0<=f(b,this.context).index(this[0]):0<f.filter(b,this).length:0<this.filter(b).length)
},closest:function(b,c){
for(var d,e=0,j=this.length,
g=[],m=ec.test(b)||"string"!=typeof b?f(b,c||this.context):0;
e<j;
e++)for(d=this[e];
d&&d.ownerDocument&&d!==c&&11!==d.nodeType;
){
if(m?-1<m.index(d):f.find.matchesSelector(d,b)){
g.push(d);
break
}d=d.parentNode
}return g=1<g.length?f.unique(g):g,this.pushStack(g,"closest",b)
},index:function(b){
return b?"string"==typeof b?f.inArray(this[0],f(b)):f.inArray(b.jquery?b[0]:b,this):this[0]&&this[0].parentNode?this.prevAll().length:-1
},add:function(b,c){
var d="string"==typeof b?f(b,c):f.makeArray(b&&b.nodeType?
[b]:b),e=f.merge(this.get(),d);
return this.pushStack(z(d[0])||z(e[0])?e:f.unique(e))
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
return t(b,"nextSibling")
},prev:function(b){
return t(b,"previousSibling")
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
var j=f.map(this,c,d);
return ld.test(b)||
(e=d),e&&"string"==typeof e&&(j=f.filter(e,j)),j=1<this.length&&!nd[b]?f.unique(j):j,1<this.length&&md.test(b)&&(j=j.reverse()),this.pushStack(j,b,Z.call(arguments).join(","))
}
});
f.extend({
filter:function(b,c,d){
return d&&(b=":not("+b+")"),1===c.length?f.find.matchesSelector(c[0],b)?[c[0]]:[]:f.find.matches(b,c)
},dir:function(b,d,e){
var j=[];
for(b=b[d];
b&&9!==b.nodeType&&(e===c||1!==b.nodeType||!f(b).is(e));
)1===b.nodeType&&j.push(b),b=b[d];
return j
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
}>\s*$/g,U={
option:[1,"<select multiple='multiple'>","</select>"],legend:[1,"<fieldset>","</fieldset>"],thead:[1,"<table>","</table>"],tr:[2,"<table><tbody>","</tbody></table>"],td:[3,"<table><tbody><tr>","</tr></tbody></table>"],col:[2,"<table><tbody></tbody><colgroup>","</colgroup></table>"],area:[1,"<map>","</map>"],_default:[0,"",""]
},ic=A(C),tb=ic.appendChild(C.createElement("div"));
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
if(!z(this[0]))return this.domManip(arguments,!1,function(b){
this.parentNode.insertBefore(b,this)
});
if(arguments.length){
var b=f.clean(arguments);
return this.pushStack(f.merge(b,
this),"before",this.selector)
}
},after:function(){
if(!z(this[0]))return this.domManip(arguments,!1,function(b){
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

},e=0,j=this.length;
if(b===c)return 1===d.nodeType?d.innerHTML.replace(od,""):c;
if("string"==typeof b&&!rd.test(b)&&(f.support.htmlSerialize||!sb.test(b))&&(f.support.leadingWhitespace||!rb.test(b))&&
!U[(gc.exec(b)||["",""])[1].toLowerCase()]){
b=b.replace(fc,"<$1></$2>");
try{
for(;
e<j;
e++)d=this[e]||{

},1===d.nodeType&&(f.cleanData(d.getElementsByTagName("*")),d.innerHTML=b);
d=0
}catch(u){

}
}d&&this.empty().append(b)
},null,b,arguments.length)
},replaceWith:function(b){
return z(this[0])?this.length?this.pushStack(f(f.isFunction(b)?b():b),"replaceWith",b):this:f.isFunction(b)?this.each(function(c){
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
var j,g,p,m=0,q=b[0],n=[],t=this.length;
if(!f.support.checkClone&&1<t&&"string"==typeof q&&hc.test(q))return this.each(function(){
f(this).domManip(b,d,e)
});
if(f.isFunction(q))return this.each(function(j){
var g=f(this);
b[0]=q.call(this,j,d?g.html():c);
g.domManip(b,d,e)
});
if(this[0]){
j=f.buildFragment(b,this,n);
p=j.fragment;

g=p.firstChild;
1===p.childNodes.length&&(p=g);
if(g){
d=d&&f.nodeName(g,"tr");
for(j=j.cacheable||t-1;
m<t;
m++)e.call(d&&f.nodeName(this[m],"table")?this[m].getElementsByTagName("tbody")[0]||this[m].appendChild(this[m].ownerDocument.createElement("tbody")):this[m],m===j?p:f.clone(p,!0,!0))
}p=g=null;
n.length&&f.each(n,function(b,c){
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
var j,g,p,m=b[0];
return d=d||C,d=!d.nodeType&&d[0]||d,d=d.ownerDocument||d,1===b.length&&"string"==typeof m&&512>m.length&&d===C&&"<"===m.charAt(0)&&!sd.test(m)&&(f.support.checkClone||!hc.test(m))&&(f.support.html5Clone||!sb.test(m))&&(g=!0,j=f.fragments[m],p=j!==c),j||(j=d.createDocumentFragment(),f.clean(b,d,j,e),g&&(f.fragments[m]=p&&j)),{
fragment:j,cacheable:g
}
};
f.fragments={

};
f.each({
appendTo:"append",
prependTo:"prepend",insertBefore:"before",insertAfter:"after",replaceAll:"replaceWith"
},function(b,c){
f.fn[b]=function(d){
var e,j=0,g=[];
d=f(d);
var m=d.length;
e=1===this.length&&this[0].parentNode;
if((null==e||e&&11===e.nodeType&&1===e.childNodes.length)&&1===m)return d[c](this[0]),this;
for(;
j<m;
j++)e=(0<j?this.clone(!0):this).get(),f(d[j])[c](e),g=g.concat(e);
return this.pushStack(g,b,d.selector)
}
});
f.extend({
clone:function(b,c,d){
var e,g,q,m;
f.support.html5Clone||f.isXMLDoc(b)||!sb.test("<"+b.nodeName+
">")?m=b.cloneNode(!0):(tb.innerHTML=b.outerHTML,tb.removeChild(m=tb.firstChild));
if((!f.support.noCloneEvent||!f.support.noCloneChecked)&&(1===b.nodeType||11===b.nodeType)&&!f.isXMLDoc(b)){
j(b,m);
e=p(b);
g=p(m);
for(q=0;
e[q];
++q)g[q]&&j(e[q],g[q])
}if(c&&(s(b,m),d)){
e=p(b);
g=p(m);
for(q=0;
e[q];
++q)s(e[q],g[q])
}return m
},clean:function(b,c,d,e){
var j,g,m,p,n,t,x,s=c===C&&ic,D=[];
if(!c||"undefined"==typeof c.createDocumentFragment)c=C;
for(j=0;
null!=(m=b[j]);
j++)if("number"==typeof m&&(m+=""),m){
if("string"==
typeof m)if(qd.test(m)){
s=s||A(c);
t=c.createElement("div");
s.appendChild(t);
m=m.replace(fc,"<$1></$2>");
g=(gc.exec(m)||["",""])[1].toLowerCase();
p=U[g]||U._default;
n=p[0];
for(t.innerHTML=p[1]+m+p[2];
n--;
)t=t.lastChild;
if(!f.support.tbody){
n=pd.test(m);
p="table"===g&&!n?t.firstChild&&t.firstChild.childNodes:"<table>"===p[1]&&!n?t.childNodes:[];
for(g=p.length-1;
0<=g;
--g)f.nodeName(p[g],"tbody")&&!p[g].childNodes.length&&p[g].parentNode.removeChild(p[g])
}!f.support.leadingWhitespace&&rb.test(m)&&t.insertBefore(c.createTextNode(rb.exec(m)[0]),
t.firstChild);
m=t.childNodes;
t.parentNode.removeChild(t)
}else m=c.createTextNode(m);
m.nodeType?D.push(m):f.merge(D,m)
}t&&(m=t=s=null);
if(!f.support.appendChecked)for(j=0;
null!=(m=D[j]);
j++)f.nodeName(m,"input")?q(m):"undefined"!=typeof m.getElementsByTagName&&f.grep(m.getElementsByTagName("input"),q);
if(d){
b=function(b){
if(!b.type||td.test(b.type))return e?e.push(b.parentNode?b.parentNode.removeChild(b):b):d.appendChild(b)
};
for(j=0;
null!=(m=D[j]);
j++)if(!f.nodeName(m,"script")||!b(m))d.appendChild(m),
"undefined"!=typeof m.getElementsByTagName&&(x=f.grep(f.merge([],m.getElementsByTagName("script")),b),D.splice.apply(D,[j+1,0].concat(x)),j+=x.length)
}return D
},cleanData:function(b,c){
for(var d,e,j,g,m=0,p=f.expando,q=f.cache,n=f.support.deleteExpando,t=f.event.special;
null!=(j=b[m]);
m++)if(c||f.acceptData(j))if(d=(e=j[p])&&q[e]){
if(d.events)for(g in d.events)t[g]?f.event.remove(j,g):f.removeEvent(j,g,d.handle);
q[e]&&(delete q[e],n?delete j[p]:j.removeAttribute?j.removeAttribute(p):j[p]=null,f.deletedIds.push(e))
}
}
});

var Va,da;
f.uaMatch=function(b){
b=b.toLowerCase();
b=/(chrome)[ \/]([\w.]+)/.exec(b)||/(webkit)[ \/]([\w.]+)/.exec(b)||/(opera)(?:.*version|)[ \/]([\w.]+)/.exec(b)||/(msie) ([\w.]+)/.exec(b)||0>b.indexOf("compatible")&&/(mozilla)(?:.*? rv:([\w.]+)|)/.exec(b)||[];
return{
browser:b[1]||"",version:b[2]||"0"
}
};
Va=f.uaMatch(Ac.userAgent);
da={

};
Va.browser&&(da[Va.browser]=!0,da.version=Va.version);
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
var Q,la,ma,ub=/alpha\([^)]*\)/i,vd=/opacity=([^)]*)/,wd=/^(top|right|bottom|left)$/,xd=/^(none|table(?!-c[ea]).+)/,jc=/^margin/,wc=RegExp("^("+Fa+")(.*)$","i"),za=RegExp("^("+Fa+")(?!px)[a-z%]+$","i"),yd=RegExp("^([-+])=("+Fa+")","i"),Za={

},zd={
position:"absolute",
visibility:"hidden",display:"block"
},kc={
letterSpacing:0,fontWeight:400
},ea=["Top","Right","Bottom","Left"],zb=["Webkit","O","Moz","ms"],Ad=f.fn.toggle;
f.fn.extend({
css:function(b,d){
return f.access(this,function(b,d,e){
return e!==c?f.style(b,d,e):f.css(b,d)
},b,d,1<arguments.length)
},show:function(){
return L(this,!0)
},hide:function(){
return L(this)
},toggle:function(b,c){
var d="boolean"==typeof b;
return f.isFunction(b)&&f.isFunction(c)?Ad.apply(this,arguments):this.each(function(){
(d?b:M(this))?f(this).show():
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
},style:function(b,d,e,j){
if(b&&!(3===b.nodeType||8===b.nodeType||!b.style)){
var g,p,m,q=f.camelCase(d),n=b.style;
d=f.cssProps[q]||(f.cssProps[q]=D(n,q));
m=f.cssHooks[d]||f.cssHooks[q];
if(e===c)return m&&"get"in m&&(g=m.get(b,
!1,j))!==c?g:n[d];
p=typeof e;
"string"===p&&(g=yd.exec(e))&&(e=(g[1]+1)*g[2]+parseFloat(f.css(b,d)),p="number");
if(!(null==e||"number"===p&&isNaN(e)))if("number"===p&&!f.cssNumber[q]&&(e+="px"),!m||!("set"in m)||(e=m.set(b,e,j))!==c)try{
n[d]=e
}catch(t){

}
}
},css:function(b,d,e,j){
var g,p,m,q=f.camelCase(d);
return d=f.cssProps[q]||(f.cssProps[q]=D(b.style,q)),m=f.cssHooks[d]||f.cssHooks[q],m&&"get"in m&&(g=m.get(b,!0,j)),g===c&&(g=Q(b,d)),"normal"===g&&d in kc&&(g=kc[d]),e||j!==c?(p=parseFloat(g),e||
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
var e,j,g,p,m=b.getComputedStyle(c,null),q=c.style;
return m&&(e=m[d],""===e&&!f.contains(c.ownerDocument,c)&&(e=f.style(c,d)),za.test(e)&&jc.test(d)&&(j=q.width,g=q.minWidth,p=q.maxWidth,q.minWidth=q.maxWidth=q.width=e,e=m.width,q.width=j,q.minWidth=g,q.maxWidth=p)),e
}:C.documentElement.currentStyle&&(Q=function(b,
c){
var d,f,e=b.currentStyle&&b.currentStyle[c],j=b.style;
return null==e&&j&&j[c]&&(e=j[c]),za.test(e)&&!wd.test(c)&&(d=j.left,f=b.runtimeStyle&&b.runtimeStyle.left,f&&(b.runtimeStyle.left=b.currentStyle.left),j.left="fontSize"===c?"1em":e,e=j.pixelLeft+"px",j.left=d,f&&(b.runtimeStyle.left=f)),""===e?"auto":e
});
f.each(["height","width"],function(b,c){
f.cssHooks[c]={
get:function(b,d,e){
if(d)return 0===b.offsetWidth&&xd.test(Q(b,"display"))?f.swap(b,zd,function(){
return K(b,c,e)
}):K(b,c,e)
},set:function(b,
d,e){
return E(b,d,e?Ya(b,c,e,f.support.boxSizing&&"border-box"===f.css(b,"boxSizing")):0)
}
}
});
f.support.opacity||(f.cssHooks.opacity={
get:function(b,c){
return vd.test((c&&b.currentStyle?b.currentStyle.filter:b.style.filter)||"")?0.01*parseFloat(RegExp.$1)+"":c?"1":""
},set:function(b,c){
var d=b.style,e=b.currentStyle,j=f.isNumeric(c)?"alpha(opacity="+100*c+")":"",g=e&&e.filter||d.filter||"";
d.zoom=1;
if(!(1<=c&&""===f.trim(g.replace(ub,""))&&d.removeAttribute&&(d.removeAttribute("filter"),e&&!e.filter)))d.filter=
ub.test(g)?g.replace(ub,j):g+" "+j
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
return za.test(e)?f(b).position()[c]+"px":e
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
jc.test(b)||(f.cssHooks[b+c].set=E)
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
var e,j=[],g=function(b,c){
c=f.isFunction(c)?c():null==c?"":c;
j[j.length]=encodeURIComponent(b)+"="+encodeURIComponent(c)
};
d===c&&(d=f.ajaxSettings&&f.ajaxSettings.traditional);
if(f.isArray(b)||b.jquery&&!f.isPlainObject(b))f.each(b,function(){
g(this.name,this.value)
});
else for(e in b)P(e,b[e],d,g);
return j.join("&").replace(Bd,"+")
};
var qa,ka,Ed=/#.*$/,Fd=/^(.*?):[ \t]*([^\r\n]*)\r?$/mg,Gd=/^(?:GET|HEAD)$/,Hd=/^\/\//,mc=/\?/,Id=/<script\b[^<]*(?:(?!<\/script>)<[^<]*)*<\/script>/gi,
Jd=/([?&])_=[^&]*/,nc=/^([\w\+\.\-]+:)(?:\/\/([^\/?#:]*)(?::(\d+)|)|)/,oc=f.fn.load,$a={

},pc={

},qc=["*/"]+["*"];
try{
ka=zc.href
}catch(Sd){
ka=C.createElement("a"),ka.href="",ka=ka.href
}qa=nc.exec(ka.toLowerCase())||[];
f.fn.load=function(b,d,e){
if("string"!=typeof b&&oc)return oc.apply(this,arguments);
if(!this.length)return this;
var j,g,p,m=this,q=b.indexOf(" ");
return 0<=q&&(j=b.slice(q,b.length),b=b.slice(0,q)),f.isFunction(d)?(e=d,d=c):d&&"object"==typeof d&&(g="POST"),f.ajax({
url:b,type:g,dataType:"html",
data:d,complete:function(b,c){
e&&m.each(e,p||[b.responseText,c,b])
}
}).done(function(b){
p=arguments;
m.html(j?f("<div>").append(b.replace(Id,"")).find(j):b)
}),this
};
f.each("ajaxStart ajaxStop ajaxComplete ajaxError ajaxSuccess ajaxSend".split(" "),function(b,c){
f.fn[c]=function(b){
return this.on(c,b)
}
});
f.each(["get","post"],function(b,d){
f[d]=function(b,e,j,g){
return f.isFunction(e)&&(g=g||j,j=e,e=c),f.ajax({
type:d,url:b,data:e,success:j,dataType:g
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
function e(b,d,l,p){
var u,n,v,x,B,E=d;
if(2!==F){
F=2;
q&&clearTimeout(q);
m=c;
g=p||"";
H.readyState=0<b?4:0;
if(l){
x=s;
p=H;
var L,R,aa,K,I=x.contents,G=x.dataTypes,P=x.responseFields;
for(R in P)R in l&&(p[P[R]]=l[R]);
for(;
"*"===G[0];
)G.shift(),
L===c&&(L=x.mimeType||p.getResponseHeader("content-type"));
if(L)for(R in I)if(I[R]&&I[R].test(L)){
G.unshift(R);
break
}if(G[0]in l)aa=G[0];
else{
for(R in l){
if(!G[0]||x.converters[R+" "+G[0]]){
aa=R;
break
}K||(K=R)
}aa=aa||K
}x=l=aa?(aa!==G[0]&&G.unshift(aa),l[aa]):void 0
}if(200<=b&&300>b||304===b)if(s.ifModified&&(B=H.getResponseHeader("Last-Modified"),B&&(f.lastModified[j]=B),B=H.getResponseHeader("Etag"),B&&(f.etag[j]=B)),304===b)E="notmodified",u=!0;
else{
var J;
a:{
u=s;
n=x;
var N,E=u.dataTypes.slice();

l=E[0];
L={

};
R=0;
u.dataFilter&&(n=u.dataFilter(n,u.dataType));
if(E[1])for(J in u.converters)L[J.toLowerCase()]=u.converters[J];
for(;
v=E[++R];
)if("*"!==v){
if("*"!==l&&l!==v){
J=L[l+" "+v]||L["* "+v];
if(!J)for(N in L)if(B=N.split(" "),B[1]===v&&(J=L[l+" "+B[0]]||L["* "+B[0]])){
!0===J?J=L[N]:!0!==L[N]&&(v=B[0],E.splice(R--,0,v));
break
}if(!0!==J)if(J&&u["throws"])n=J(n);
else try{
n=J(n)
}catch(O){
J={
state:"parsererror",error:J?O:"No conversion from "+l+" to "+v
};
break a
}
}l=v
}J={
state:"success",data:n
}
}u=
J;
E=u.state;
n=u.data;
v=u.error;
u=!v
}else if(v=E,!E||b)E="error",0>b&&(b=0);
H.status=b;
H.statusText=(d||E)+"";
u?z.resolveWith(D,[n,E,H]):z.rejectWith(D,[H,E,v]);
H.statusCode(C);
C=c;
t&&A.trigger("ajax"+(u?"Success":"Error"),[H,s,u?n:v]);
M.fireWith(D,[H,E]);
t&&(A.trigger("ajaxComplete",[H,s]),--f.active||f.event.trigger("ajaxStop"))
}
}"object"==typeof b&&(d=b,b=c);
d=d||{

};
var j,g,p,m,q,n,t,x,s=f.ajaxSetup({

},d),D=s.context||s,A=D!==s&&(D.nodeType||D instanceof f)?f(D):f.event,z=f.Deferred(),M=f.Callbacks("once memory"),
C=s.statusCode||{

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
return 2===F?g:null
},getResponseHeader:function(b){
var d;
if(2===F){
if(!p)for(p={

};
d=Fd.exec(g);
)p[d[1].toLowerCase()]=d[2];
d=p[b.toLowerCase()]
}return d===c?null:d
},overrideMimeType:function(b){
return F||(s.mimeType=b),this
},abort:function(b){
return b=b||K,m&&m.abort(b),e(0,b),this
}
};
z.promise(H);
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
s.url=((b||s.url)+"").replace(Ed,"").replace(Hd,qa[1]+"//");
s.dataTypes=f.trim(s.dataType||"*").toLowerCase().split(fa);
null==s.crossDomain&&(n=nc.exec(s.url.toLowerCase())||!1,s.crossDomain=n&&n.join(":")+(n[3]?"":"http:"===n[1]?80:443)!==qa.join(":")+(qa[3]?"":"http:"===qa[1]?80:443));
s.data&&s.processData&&"string"!=typeof s.data&&(s.data=f.param(s.data,
s.traditional));
na($a,s,d,H);
if(2===F)return H;
t=s.global;
s.type=s.type.toUpperCase();
s.hasContent=!Gd.test(s.type);
t&&0===f.active++&&f.event.trigger("ajaxStart");
if(!s.hasContent&&(s.data&&(s.url+=(mc.test(s.url)?"&":"?")+s.data,delete s.data),j=s.url,!1===s.cache)){
n=f.now();
var I=s.url.replace(Jd,"$1_="+n);
s.url=I+(I===s.url?(mc.test(s.url)?"&":"?")+"_="+n:"")
}(s.data&&s.hasContent&&!1!==s.contentType||d.contentType)&&H.setRequestHeader("Content-Type",s.contentType);
s.ifModified&&(j=j||s.url,
f.lastModified[j]&&H.setRequestHeader("If-Modified-Since",f.lastModified[j]),f.etag[j]&&H.setRequestHeader("If-None-Match",f.etag[j]));
H.setRequestHeader("Accept",s.dataTypes[0]&&s.accepts[s.dataTypes[0]]?s.accepts[s.dataTypes[0]]+("*"!==s.dataTypes[0]?", "+qc+";
 q=0.01":""):s.accepts["*"]);
for(x in s.headers)H.setRequestHeader(x,s.headers[x]);
if(!s.beforeSend||!1!==s.beforeSend.call(D,H,s)&&2!==F){
K="abort";
for(x in{
success:1,error:1,complete:1
})H[x](s[x]);
if(m=na(pc,s,d,H)){
H.readyState=1;
t&&A.trigger("ajaxSend",
[H,s]);
s.async&&0<s.timeout&&(q=setTimeout(function(){
H.abort("timeout")
},s.timeout));
try{
F=1,m.send(E,e)
}catch(G){
if(2>F)e(-1,G);
else throw G;

}
}else e(-1,"No Transport");
return H
}return H.abort()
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
f.ajaxPrefilter("json jsonp",function(d,e,j){
var g,p,q,m=d.data,n=d.url,t=!1!==d.jsonp,s=t&&Wa.test(n),
x=t&&!s&&"string"==typeof m&&!(d.contentType||"").indexOf("application/x-www-form-urlencoded")&&Wa.test(m);
if("jsonp"===d.dataTypes[0]||s||x)return g=d.jsonpCallback=f.isFunction(d.jsonpCallback)?d.jsonpCallback():d.jsonpCallback,p=b[g],s?d.url=n.replace(Wa,"$1"+g):x?d.data=m.replace(Wa,"$1"+g):t&&(d.url+=(Kd.test(n)?"&":"?")+d.jsonp+"="+g),d.converters["script json"]=function(){
return q||f.error(g+" was not called"),q[0]
},d.dataTypes[0]="json",b[g]=function(){
q=arguments
},j.always(function(){
b[g]=
p;
d[g]&&(d.jsonpCallback=e.jsonpCallback,rc.push(g));
q&&f.isFunction(p)&&p(q[0]);
q=p=c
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
send:function(e,j){
d=C.createElement("script");
d.async="async";
b.scriptCharset&&(d.charset=b.scriptCharset);
d.src=b.url;
d.onload=d.onreadystatechange=function(b,e){
if(e||!d.readyState||/loaded|complete/.test(d.readyState))d.onload=d.onreadystatechange=null,f&&d.parentNode&&f.removeChild(d),d=c,e||j(200,"success")
};
f.insertBefore(d,f.firstChild)
},abort:function(){
d&&d.onload(0,1)
}
}
}
});
var ra,vb=b.ActiveXObject?function(){
for(var b in ra)ra[b](0,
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
send:function(j,g){
var p,q,m=d.xhr();
d.username?m.open(d.type,d.url,d.async,d.username,d.password):m.open(d.type,d.url,d.async);
if(d.xhrFields)for(q in d.xhrFields)m[q]=
d.xhrFields[q];
d.mimeType&&m.overrideMimeType&&m.overrideMimeType(d.mimeType);
!d.crossDomain&&!j["X-Requested-With"]&&(j["X-Requested-With"]="XMLHttpRequest");
try{
for(q in j)m.setRequestHeader(q,j[q])
}catch(n){

}m.send(d.hasContent&&d.data||null);
e=function(b,j){
var q,n,t,v,s;
try{
if(e&&(j||4===m.readyState))if(e=c,p&&(m.onreadystatechange=f.noop,vb&&delete ra[p]),j)4!==m.readyState&&m.abort();
else{
q=m.status;
t=m.getAllResponseHeaders();
v={

};
(s=m.responseXML)&&s.documentElement&&(v.xml=s);
try{
v.text=
m.responseText
}catch(x){

}try{
n=m.statusText
}catch(D){
n=""
}!q&&d.isLocal&&!d.crossDomain?q=v.text?200:404:1223===q&&(q=204)
}
}catch(B){
j||g(-1,B)
}v&&g(q,n,v,t)
};
d.async?4===m.readyState?setTimeout(e,0):(p=++Md,vb&&(ra||(ra={

},f(b).unload(vb)),ra[p]=e),m.onreadystatechange=e):e()
},abort:function(){
e&&e(0,1)
}
}
}
});
var Ba,Xa,Nd=/^(?:toggle|show|hide)$/,Od=RegExp("^(?:([-+])=|)("+Fa+")([a-z%]*)$","i"),Pd=/queueHooks$/,Ca=[function(b,c,d){
var e,j,g,p,q,n,t=this,s=b.style,x={

},D=[],A=b.nodeType&&M(b);
d.queue||
(q=f._queueHooks(b,"fx"),null==q.unqueued&&(q.unqueued=0,n=q.empty.fire,q.empty.fire=function(){
q.unqueued||n()
}),q.unqueued++,t.always(function(){
t.always(function(){
q.unqueued--;
f.queue(b,"fx").length||q.empty.fire()
})
}));
1===b.nodeType&&("height"in c||"width"in c)&&(d.overflow=[s.overflow,s.overflowX,s.overflowY],"inline"===f.css(b,"display")&&"none"===f.css(b,"float")&&(!f.support.inlineBlockNeedsLayout||"inline"===J(b.nodeName)?s.display="inline-block":s.zoom=1));
d.overflow&&(s.overflow="hidden",
f.support.shrinkWrapBlocks||t.done(function(){
s.overflow=d.overflow[0];
s.overflowX=d.overflow[1];
s.overflowY=d.overflow[2]
}));
for(e in c)j=c[e],Nd.exec(j)&&(delete c[e],j!==(A?"hide":"show")&&D.push(e));
if(j=D.length){
g=f._data(b,"fxshow")||f._data(b,"fxshow",{

});
A?f(b).show():t.done(function(){
f(b).hide()
});
t.done(function(){
var c;
f.removeData(b,"fxshow",!0);
for(c in x)f.style(b,c,x[c])
});
for(e=0;
e<j;
e++)c=D[e],p=t.createTween(c,A?g[c]:0),x[c]=g[c]||f.style(b,c),c in g||(g[c]=p.start,A&&(p.end=p.start,
p.start="width"===c||"height"===c?1:0))
}
}],ta={
"*":[function(b,c){
var d,e,j=this.createTween(b,c),g=Od.exec(c),p=j.cur(),q=+p||0,n=1,t=20;
if(g){
d=+g[2];
e=g[3]||(f.cssNumber[b]?"":"px");
if("px"!==e&&q){
q=f.css(j.elem,b,!0)||d||1;
do n=n||".5",q/=n,f.style(j.elem,b,q+e);
while(n!==(n=j.cur()/p)&&1!==n&&--t)
}j.unit=e;
j.start=q;
j.end=g[1]?q+(g[1]+1)*d:d
}return j
}]
};
f.Animation=f.extend(Cb,{
tweener:function(b,c){
f.isFunction(b)?(c=b,b=["*"]):b=b.split(" ");
for(var d,e=0,j=b.length;
e<j;
e++)d=b[e],ta[d]=ta[d]||
[],ta[d].unshift(c)
},prefilter:function(b,c){
c?Ca.unshift(b):Ca.push(b)
}
});
f.Tween=S;
S.prototype={
constructor:S,init:function(b,c,d,e,j,g){
this.elem=b;
this.prop=d;
this.easing=j||"swing";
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
f.fn[c]=function(e,j,g){
return null==e||"boolean"==typeof e||!b&&f.isFunction(e)&&f.isFunction(j)?d.apply(this,arguments):this.animate(Da(c,!0),e,j,g)
}
});
f.fn.extend({
fadeTo:function(b,c,d,f){
return this.filter(M).css("opacity",
0).show().end().animate({
opacity:c
},b,d,f)
},animate:function(b,c,d,e){
var j=f.isEmptyObject(b),g=f.speed(c,d,e);
c=function(){
var c=Cb(this,f.extend({

},b),g);
j&&c.stop(!0)
};
return j||!1===g.queue?this.each(c):this.queue(g.queue,c)
},stop:function(b,d,e){
var j=function(b){
var c=b.stop;
delete b.stop;
c(e)
};
return"string"!=typeof b&&(e=d,d=b,b=c),d&&!1!==b&&this.queue(b||"fx",[]),this.each(function(){
var c=!0,d=null!=b&&b+"queueHooks",g=f.timers,p=f._data(this);
if(d)p[d]&&p[d].stop&&j(p[d]);
else for(d in p)p[d]&&
p[d].stop&&Pd.test(d)&&j(p[d]);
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
var d,e,j,g,p,m,q,n={
top:0,left:0
},t=this[0],s=t&&t.ownerDocument;
if(s)return(e=s.body)===t?f.offset.bodyOffset(t):(d=s.documentElement,f.contains(d,t)?("undefined"!=typeof t.getBoundingClientRect&&(n=t.getBoundingClientRect()),j=Db(s),g=d.clientTop||e.clientTop||0,p=d.clientLeft||e.clientLeft||0,m=j.pageYOffset||d.scrollTop,q=j.pageXOffset||d.scrollLeft,{
top:n.top+m-g,left:n.left+q-p
}):n)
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
var j=f(b),g=j.offset(),p=f.css(b,"top"),q=f.css(b,"left"),n={

},t={

},s,x;
("absolute"===e||"fixed"===e)&&-1<f.inArray("auto",[p,q])?(t=j.position(),s=t.top,x=t.left):(s=parseFloat(p)||0,x=parseFloat(q)||0);
f.isFunction(c)&&(c=c.call(b,d,g));
null!=
c.top&&(n.top=c.top-g.top+s);
null!=c.left&&(n.left=c.left-g.left+x);
"using"in c?c.using.call(b,n):j.css(n)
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
this.offsetParent||C.body;
b&&!sc.test(b.nodeName)&&"static"===f.css(b,"position");
)b=b.offsetParent;
return b||C.body
})
}
});
f.each({
scrollLeft:"pageXOffset",scrollTop:"pageYOffset"
},function(b,d){
var e=/Y/.test(d);
f.fn[b]=function(j){
return f.access(this,function(b,j,g){
var p=Db(b);
if(g===c)return p?d in p?p[d]:p.document.documentElement[j]:b[j];
p?p.scrollTo(e?f(p).scrollLeft():g,e?g:f(p).scrollTop()):b[j]=g
},b,j,arguments.length,null)
}
});
f.each({
Height:"height",Width:"width"
},function(b,d){
f.each({
padding:"inner"+
b,content:d,"":"outer"+b
},function(e,j){
f.fn[j]=function(j,g){
var p=arguments.length&&(e||"boolean"!=typeof j),q=e||(!0===j||!0===g?"margin":"border");
return f.access(this,function(d,e,j){
var g;
return f.isWindow(d)?d.document.documentElement["client"+b]:9===d.nodeType?(g=d.documentElement,Math.max(d.body["scroll"+b],g["scroll"+b],d.body["offset"+b],g["offset"+b],g["client"+b])):j===c?f.css(d,e,j,q):f.style(d,e,j,q)
},d,p?j:c,p,null)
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
var n=document.createElement("object");

n.id="jukebox-flashstream-"+this.id;
n.setAttribute("type","application/x-shockwave-flash");
n.setAttribute("classid","clsid:d27cdb6e-ae6d-11cf-96b8-444553540000");
n.setAttribute("width","0");
n.setAttribute("height","0");
g.movie=d+"?x="+(Date.now?Date.now():+new Date);
g.flashvars=b.join("&amp;
");
for(e in g)b=document.createElement("param"),b.setAttribute("name",e),b.setAttribute("value",g[e]),n.appendChild(b);
c.outerHTML=n.outerHTML;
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
d,e,g=0,n=c.length;
g<n;
g++)if(e=c[g].e,c[g].m.length&&"object"===typeof c[g].m)for(var z=0,t=c[g].m.length;
z<t;
z++)if(d=c[g].m[z],""!==b.canPlayType(d)){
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
}catch(x){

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
var n="undefined"===typeof c.createGain?c.createGainNode():c.createGain();
n.gain.value=1;
n.connect(c.destination)
}var z=function(){
this._volume=1;
this._muted=!1;
this.usingWebAudio=d;
this.noAudio=e;
this._howls=[]
};
z.prototype={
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
!1===this._howls[c]._webAudio)for(var e=0;
e<this._howls[c]._audioNode.length;
e++)this._howls[c]._audioNode[e].muted=b
}
};
var t=new z,z=null;
if(!e)var z=new Audio,x={
mp3:!!z.canPlayType("audio/mpeg;
").replace(/^no$/,""),opus:!!z.canPlayType('audio/ogg;
 codecs="opus"').replace(/^no$/,""),ogg:!!z.canPlayType('audio/ogg;
 codecs="vorbis"').replace(/^no$/,""),wav:!!z.canPlayType('audio/wav;
 codecs="1"').replace(/^no$/,""),m4a:!!(z.canPlayType("audio/x-m4a;
")||z.canPlayType("audio/aac;
")).replace(/^no$/,
""),mp4:!!(z.canPlayType("audio/x-mp4;
")||z.canPlayType("audio/aac;
")).replace(/^no$/,""),weba:!!z.canPlayType('audio/webm;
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
t._howls.push(this);
this.load()
};
A.prototype={
load:function(){
var d=this,g=null;
if(!e){
for(var q=0;
q<d._urls.length;
q++){
var n,A;
if(d._format)n=d._format;
else if(A=d._urls[q].toLowerCase().split("?")[0],n=
(n=A.match(/.+\.([^?]+)(\?|$)/))&&2<=n.length?n:A.match(/data\:audio\/([^?]+);
/))n=n[1];
else{
d.on("loaderror");
return
}if(x[n]){
g=d._urls[q];
break
}
}if(g){
d._src=g;
if(d._webAudio){
var z=g;
if(z in b)d._duration=b[z].duration,s(d);
else{
var E=new XMLHttpRequest;
E.open("GET",z,!0);
E.responseType="arraybuffer";
E.onload=function(){
c.decodeAudioData(E.response,function(c){
c&&(b[z]=c,s(d,c))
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
}catch(Ya){
E.onerror()
}
}
}else{
var K=new Audio;
d._audioNode.push(K);
K.src=g;
K._pos=0;
K.preload="auto";
K.volume=t._muted?0:d._volume*t.volume();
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
},play:function(d,e){
var g=this;
"function"===typeof d&&(e=d);
if(!d||"function"===typeof d)d="_default";
if(!g._loaded)return g.on("load",function(){
g.play(d,e)
}),g;
if(!g._sprite[d])return"function"===typeof e&&e(),g;
g._inactiveNode(function(n){
n._sprite=d;
var s=0<n._pos?n._pos:g._sprite[d][0]/1E3,x=g._sprite[d][1]/1E3-n._pos,A=!(!g._loop&&!g._sprite[d][2]),z="string"===typeof e?e:
Math.round(Date.now()*Math.random())+"",K,J={
id:z,sprite:d,loop:A
};
K=setTimeout(function(){
!g._webAudio&&A&&g.stop(J.id,J.timer).play(d,J.id);
g._webAudio&&!A&&(g._nodeById(J.id).paused=!0,g._nodeById(J.id)._pos=0);
!g._webAudio&&!A&&g.stop(J.id,J.timer);
g.on("end",z)
},1E3*x);
g._onendTimer.push(K);
J.timer=g._onendTimer[g._onendTimer.length-1];
if(g._webAudio){
K=g._sprite[d][0]/1E3;
var P=g._sprite[d][1]/1E3;
n.id=z;
n.paused=!1;
K=[A,K,P];
P=g._nodeById(z);
P.bufferSource=c.createBufferSource();
P.bufferSource.buffer=
b[g._src];
P.bufferSource.connect(P.panner);
P.bufferSource.loop=K[0];
K[0]&&(P.bufferSource.loopStart=K[1],P.bufferSource.loopEnd=K[1]+K[2]);
P.bufferSource.playbackRate.value=g._rate;
g._playStart=c.currentTime;
n.gain.value=g._volume;
"undefined"===typeof n.bufferSource.start?n.bufferSource.noteGrainOn(0,s,x):n.bufferSource.start(0,s,x)
}else if(4===n.readyState)n.id=z,n.currentTime=s,n.muted=t._muted,n.volume=g._volume*t.volume(),setTimeout(function(){
n.play()
},0);
else{
g._clearEndTimer(K);
var Aa=d,na=
e,sa=function(){
g.play(Aa,na);
n.removeEventListener("canplaythrough",sa,!1)
};
n.addEventListener("canplaythrough",sa,!1);
return g
}g.on("play");
"function"===typeof e&&e(z);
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
b*t.volume());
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
var n=e?g._nodeById(e):g._activeNode();
n&&(g._pos3d=[b,c,d],n.panner.setPosition(b,c,d))
}
}else return g._pos3d;
return g
},fade:function(b,c,d,
e,g){
var n=this,t=Math.abs(b-c),s=b>c?"down":"up",t=t/0.01,x=d/t;
if(!n._loaded)return n.on("load",function(){
n.fade(b,c,d,e,g)
}),n;
n.volume(b,g);
for(var A=1;
A<=t;
A++)(function(){
var b=Math.round(1E3*(n._volume+("up"===s?0.01:-0.01)*A))/1E3;
setTimeout(function(){
n.volume(b,g);
b===c&&e&&e()
},x*A)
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
b[d].connect(n);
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
c=t._howls.indexOf(this);
null!==c&&0<=c&&t._howls.splice(c,1);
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
Howler:t,Howl:A
}
});
"undefined"!==typeof exports&&(exports.Howler=t,exports.Howl=A);
window.Howler=t;
window.Howl=A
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
var n=ig.$new("canvas");
n.width=b.width;
n.height=b.height;
var q=n.getContext("2d");
ig.System.SCALE.CRISP(n,q);
var z=ig.getVendorAttribute(q,"backingStorePixelRatio")||1;
ig.normalizeVendorAttribute(q,"getImageDataHD");
var M=b.width/z,L=b.height/z;
n.width=Math.ceil(M);
n.height=Math.ceil(L);
q.drawImage(b,0,0,M,L);
return 1===z?q.getImageData(c,d,e,g):q.getImageDataHD(c,d,e,g)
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
var n=d.requires[g];
ig.modules[n]?ig.modules[n].loaded||(e=!1):(e=!1,ig._loadScript(n,d.name))
}e&&d.body&&(ig._loadQueue.splice(c,1),d.loaded=!0,d.body(),b=!0,c--)
}if(b)ig._execModules();
else if(!ig.baked&&0==ig._waitForOnload&&0!=ig._loadQueue.length){
b=[];
for(c=0;
c<ig._loadQueue.length;
c++){
e=[];
n=ig._loadQueue[c].requires;
for(g=0;
g<n.length;
g++)d=ig.modules[n[g]],(!d||!d.loaded)&&e.push(n[g]);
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
var n=c++;
d[n]=!0;
var s=function(){
d[n]&&(b.requestAnimationFrame(s,g),e())
};
b.requestAnimationFrame(s,g);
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
var e=!1,g=/xyz/.test(function(){
xyz
})?/\bparent\b/:/.*/,n=0;
b.ig.Class=function(){

};
var z=function(b){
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
}var A=this.prototype;
e=!0;

var s=new this;
e=!1;
for(var j in c)s[j]="function"==typeof c[j]&&"function"==typeof A[j]&&g.test(c[j])?function(b,c){
return function(){
var d=this.parent;
this.parent=A[b];
var e=c.apply(this,arguments);
this.parent=d;
return e
}
}(j,c[j]):c[j];
d.prototype=s;
d.prototype.constructor=d;
d.extend=b.ig.Class.extend;
d.inject=z;
d.classId=s.classId=++n;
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
for(var n=g.getContext("2d"),z=n.getImageData(0,0,d,e),t=0;
t<e;
t++)for(var x=0;
x<d;
x++){
var A=4*(Math.floor(t/b)*this.width+Math.floor(x/b)),s=4*(t*d+x);
z.data[s]=c.data[A];
z.data[s+1]=c.data[A+1];
z.data[s+2]=c.data[A+2];
z.data[s+3]=c.data[A+3]
}n.putImageData(z,0,0);
this.data=g
},draw:function(b,c,d,e,g,n){
if(this.loaded){
var z=ig.system.scale;
g=(g?g:this.width)*z;
n=(n?n:this.height)*z;
ig.system.context.drawImage(this.data,
d?d*z:0,e?e*z:0,g,n,ig.system.getDrawPos(b),ig.system.getDrawPos(c),g,n);
ig.Image.drawCount++
}
},drawTile:function(b,c,d,e,g,n,z){
g=g?g:e;
if(this.loaded&&!(e>this.width||g>this.height)){
var t=ig.system.scale,x=Math.floor(e*t),A=Math.floor(g*t),s=n?-1:1,j=z?-1:1;
if(n||z)ig.system.context.save(),ig.system.context.scale(s,j);
ig.system.context.drawImage(this.data,Math.floor(d*e)%this.width*t,Math.floor(d*e/this.width)*g*t,x,A,ig.system.getDrawPos(b)*s-(n?x:0),ig.system.getDrawPos(c)*j-(z?A:0),x,A);
(n||
z)&&ig.system.context.restore();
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
for(var g=this.height+this.lineSpacing,n=0;
n<b.length;
n++)this.draw(b[n],c,d+n*g,e)
}else{
if(e==ig.Font.ALIGN.RIGHT||e==ig.Font.ALIGN.CENTER)n=this._widthForLine(b),c-=e==ig.Font.ALIGN.CENTER?n/2:n;
1!==this.alpha&&(ig.system.context.globalAlpha=this.alpha);
for(n=0;
n<b.length;
n++)e=b.charCodeAt(n),
c+=this._drawChar(e-this.firstChar,c,d);
1!==this.alpha&&(ig.system.context.globalAlpha=1);
ig.Image.drawCount+=b.length
}
},_drawChar:function(b,c,d){
if(!this.loaded||0>b||b>=this.indices.length)return 0;
var e=ig.system.scale,g=this.widthMap[b]*e,n=(this.height-2)*e;
ig.system.context.drawImage(this.data,this.indices[b]*e,0,g,n,ig.system.getDrawPos(c),ig.system.getDrawPos(d),g,n);
return this.widthMap[b]+this.letterSpacing
},_loadMetrics:function(b){
this.height=b.height-1;
this.widthMap=[];
this.indices=
[];
for(var c=ig.getImagePixels(b,0,b.height-1,b.width,1),d=0,e=0,g=0;
g<b.width;
g++){
var n=4*g+3;
127<c.data[n]?e++:128>c.data[n]&&e&&(this.widthMap.push(e),this.indices.push(g-e),d++,e=0)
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
}var n=new Audio(e);
d&&(n.addEventListener("canplaythrough",function t(c){
n.removeEventListener("canplaythrough",t,!1);
d(b,!0,c)
},!1),n.addEventListener("error",function(c){
d(b,!1,c)
},!1));
n.preload="auto";
n.load();
this.clips[b]=[n];
if(c)for(c=1;
c<ig.Sound.channels;
c++)g=new Audio(e),g.load(),this.clips[b].push(g);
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
ig.module("impact.impact").requires("dom.ready","impact.loader","impact.system","impact.input","impact.sound").defines(function(){
ig.main=function(b,c,d,e,g,n,z){
ig.system=new ig.System(b,d,e,g,n||1);
ig.input=new ig.Input;
ig.soundManager=new ig.SoundManager;
ig.music=new ig.Music;
ig.ready=!0;
(new (z||ig.Loader)(c,ig.resources)).load()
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
for(var n in this.tiledef)n|0>this.lastSlope&&(this.lastSlope=n|0)
},trace:function(b,c,g,n,z,t){
var x={
collision:{
x:!1,y:!1,slope:!1
},pos:{
x:b,y:c
},tile:{
x:0,y:0
}
},A=Math.ceil(Math.max(Math.abs(g),Math.abs(n))/this.tilesize);
if(1<A)for(var s=g/A,j=n/A,p=0;
p<A&&(s||j)&&!(this._traceStep(x,
b,c,s,j,z,t,g,n,p),b=x.pos.x,c=x.pos.y,x.collision.x&&(g=s=0),x.collision.y&&(n=j=0),x.collision.slope);
p++);
else this._traceStep(x,b,c,g,n,z,t,g,n,0);
return x
},_traceStep:function(b,c,g,n,z,t,x,A,s,j){
b.pos.x+=n;
b.pos.y+=z;
var p=0;
if(n){
var q=0<n?t:0,D=0>n?this.tilesize:0,p=Math.max(Math.floor(g/this.tilesize),0),M=Math.min(Math.ceil((g+x)/this.tilesize),this.height);
n=Math.floor((b.pos.x+q)/this.tilesize);
var L=Math.floor((c+q)/this.tilesize);
if(0<j||n==L||0>L||L>=this.width)L=-1;
if(0<=n&&n<this.width)for(var E=
p;
E<M&&!(-1!=L&&(p=this.data[E][L],1<p&&p<=this.lastSlope&&this._checkTileDef(b,p,c,g,A,s,t,x,L,E)));
E++)if(p=this.data[E][n],1==p||p>this.lastSlope||1<p&&this._checkTileDef(b,p,c,g,A,s,t,x,n,E)){
if(1<p&&p<=this.lastSlope&&b.collision.slope)break;
b.collision.x=!0;
b.tile.x=p;
c=b.pos.x=n*this.tilesize-q+D;
A=0;
break
}
}if(z){
q=0<z?x:0;
z=0>z?this.tilesize:0;
p=Math.max(Math.floor(b.pos.x/this.tilesize),0);
D=Math.min(Math.ceil((b.pos.x+t)/this.tilesize),this.width);
E=Math.floor((b.pos.y+q)/this.tilesize);

M=Math.floor((g+q)/this.tilesize);
if(0<j||E==M||0>M||M>=this.height)M=-1;
if(0<=E&&E<this.height)for(n=p;
n<D&&!(-1!=M&&(p=this.data[M][n],1<p&&p<=this.lastSlope&&this._checkTileDef(b,p,c,g,A,s,t,x,n,M)));
n++)if(p=this.data[E][n],1==p||p>this.lastSlope||1<p&&this._checkTileDef(b,p,c,g,A,s,t,x,n,E)){
if(1<p&&p<=this.lastSlope&&b.collision.slope)break;
b.collision.y=!0;
b.tile.y=p;
b.pos.y=E*this.tilesize-q+z;
break
}
}
},_checkTileDef:function(b,c,g,n,z,t,x,A,s,j){
var p=this.tiledef[c];
if(!p)return!1;
c=(p[2]-
p[0])*this.tilesize;
var q=(p[3]-p[1])*this.tilesize,D=p[4];
x=g+z+(0>q?x:0)-(s+p[0])*this.tilesize;
A=n+t+(0<c?A:0)-(j+p[1])*this.tilesize;
if(0<c*A-q*x){
if(0>z*-q+t*c)return D;
s=Math.sqrt(c*c+q*q);
j=q/s;
s=-c/s;
var M=x*j+A*s,p=j*M,M=s*M;
if(p*p+M*M>=z*z+t*t)return D||0.5>c*(A-t)-q*(x-z);
b.pos.x=g+z-p;
b.pos.y=n+t-M;
b.collision.slope={
x:c,y:q,nx:j,ny:s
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
trace:function(b,c,g,n){
return{
collision:{
x:!1,y:!1,slope:!1
},pos:{
x:b+g,y:c+n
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
for(var n=0;
n<d;
n++)this.preRenderedChunks[g][n]=this.preRenderChunk(n,g,n==d-1?b-n*this.chunkSize:this.chunkSize,g==e-1?
c-g*this.chunkSize:this.chunkSize)
}
},preRenderChunk:function(b,c,d,e){
var g=d/this.tilesize/ig.system.scale+1,n=e/this.tilesize/ig.system.scale+1,z=b*this.chunkSize/ig.system.scale%this.tilesize,t=c*this.chunkSize/ig.system.scale%this.tilesize;
b=Math.floor(b*this.chunkSize/this.tilesize/ig.system.scale);
c=Math.floor(c*this.chunkSize/this.tilesize/ig.system.scale);
var x=ig.$new("canvas");
x.width=d;
x.height=e;
x.retinaResolutionEnabled=!1;
e=x.getContext("2d");
ig.System.scaleMode(x,e);
d=ig.system.context;

ig.system.context=e;
for(e=0;
e<g;
e++)for(var A=0;
A<n;
A++)if(e+b<this.width&&A+c<this.height){
var s=this.data[A+c][e+b];
s&&this.tiles.drawTile(e*this.tilesize-z,A*this.tilesize-t,s-1,this.tilesize)
}ig.system.context=d;
return x
},draw:function(){
this.tiles.loaded&&this.enabled&&(this.preRender?this.drawPreRendered():this.drawTiled())
},drawPreRendered:function(){
this.preRenderedChunks||this.preRenderMapToChunks();
var b=ig.system.getDrawPos(this.scroll.x),c=ig.system.getDrawPos(this.scroll.y);
if(this.repeat)var d=
this.width*this.tilesize*ig.system.scale,b=(b%d+d)%d,d=this.height*this.tilesize*ig.system.scale,c=(c%d+d)%d;
var d=Math.max(Math.floor(b/this.chunkSize),0),e=Math.max(Math.floor(c/this.chunkSize),0),g=Math.ceil((b+ig.system.realWidth)/this.chunkSize),n=Math.ceil((c+ig.system.realHeight)/this.chunkSize),z=this.preRenderedChunks[0].length,t=this.preRenderedChunks.length;
this.repeat||(g=Math.min(g,z),n=Math.min(n,t));
for(var x=0;
e<n;
e++){
for(var A=0,s=d;
s<g;
s++){
var j=this.preRenderedChunks[e%t][s%z],
p=-b+s*this.chunkSize-A,q=-c+e*this.chunkSize-x;
ig.system.context.drawImage(j,p,q);
ig.Image.drawCount++;
this.debugChunks&&(ig.system.context.strokeStyle="#f0f",ig.system.context.strokeRect(p,q,this.chunkSize,this.chunkSize));
this.repeat&&j.width<this.chunkSize&&p+j.width<ig.system.realWidth&&(A+=this.chunkSize-j.width,g++)
}this.repeat&&j.height<this.chunkSize&&q+j.height<ig.system.realHeight&&(x+=this.chunkSize-j.height,n++)
}
},drawTiled:function(){
for(var b=0,c=null,d=(this.scroll.x/this.tilesize).toInt(),
e=(this.scroll.y/this.tilesize).toInt(),g=this.scroll.x%this.tilesize,n=this.scroll.y%this.tilesize,z=-g-this.tilesize,g=ig.system.width+this.tilesize-g,t=ig.system.height+this.tilesize-n,x=-1,n=-n-this.tilesize;
n<t;
x++,n+=this.tilesize){
var A=x+e;
if(A>=this.height||0>A){
if(!this.repeat)continue;
A=(A%this.height+this.height)%this.height
}for(var s=-1,j=z;
j<g;
s++,j+=this.tilesize){
b=s+d;
if(b>=this.width||0>b){
if(!this.repeat)continue;
b=(b%this.width+this.width)%this.width
}if(b=this.data[A][b])(c=this.anims[b-
1])?c.draw(j,n):this.tiles.drawTile(j,n,b-1,this.tilesize)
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

},g=Math.floor(d.pos.y/this.cellSize),n=Math.floor((d.pos.x+d.size.x)/this.cellSize)+1,z=Math.floor((d.pos.y+d.size.y)/this.cellSize)+1,t=Math.floor(d.pos.x/this.cellSize);
t<n;
t++)for(var x=g;
x<z;
x++)if(b[t])if(b[t][x]){
for(var A=b[t][x],s=0;
s<A.length;
s++)d.touches(A[s])&&!e[A[s].id]&&(e[A[s].id]=!0,ig.Entity.checkPair(d,A[s]));
A.push(d)
}else b[t][x]=[d];
else b[t]={

},b[t][x]=[d]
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
if(ig.ua.mobile)var n=this.dynamicClickableEntityDivs[d].entity_pos_x,
z=this.dynamicClickableEntityDivs[d].entity_pos_y,g=this.dynamicClickableEntityDivs[d].width,e=this.dynamicClickableEntityDivs[d].height,t=Math.floor(n*this.scaleRatioMultiplier.x)+"px",z=Math.floor(z*this.scaleRatioMultiplier.y)+"px",g=Math.floor(g*this.scaleRatioMultiplier.x)+"px",c=Math.floor(e*this.scaleRatioMultiplier.y)+"px";
else var e=ig.domHandler.getElementById("#canvas"),e=ig.domHandler.getOffsets(e),t=e.left,x=e.top,n=this.dynamicClickableEntityDivs[d].entity_pos_x,z=this.dynamicClickableEntityDivs[d].entity_pos_y,
g=this.dynamicClickableEntityDivs[d].width,e=this.dynamicClickableEntityDivs[d].height,t=Math.floor(t+n*c)+"px",z=Math.floor(x+z*c)+"px",g=Math.floor(g*c)+"px",c=Math.floor(e*c)+"px";
ig.domHandler.css(b,{
"float":"left",position:"absolute",left:t,top:z,width:g,height:c,"z-index":3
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
tagName:"SoundPlayer",muteFlag:!1,debug:!1,init:function(){
this.debug&&console.log(this.tagName)
},play:function(b){
this.debug&&console.log("play sound ",b)
},stop:function(){
this.debug&&console.log("stop sound ")
},volume:function(){
this.debug&&console.log("set volume")
},mute:function(b){
this.debug&&console.log("mute");
"undefined"===typeof b?this.muteFlag=!0:b.flagChange&&(this.muteFlag=!0)
},unmute:function(b){
this.debug&&
console.log("unmute");
"undefined"===typeof b?this.muteFlag=!1:b.flagChange&&(this.muteFlag=!1)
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
this.muteFlag||(this.bgmPlaying=!0,"undefined"===typeof b?ig.music.play(b):ig.music.play())
},stop:function(){
this.bgmPlaying=!1;
ig.music.pause()
},volume:function(b){
console.log("impactmusic:",
b);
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
this.muteFlag||("object"===typeof b?(console.log(b+" exists"),b.play()):"string"===typeof b&&this.soundList[b].play())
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
urls:[e+"."+ig.Sound.FORMAT.OGG.ext,e+"."+ig.Sound.FORMAT.MP3.ext]
});
this.soundList[d]=e
}
},play:function(b){
this.muteFlag||("object"===typeof b?b.play():"string"===typeof b&&this.soundList[b].play())
},stop:function(b){
this.parent(b);
b.stop()
},volume:function(b){
for(var c in this.soundList){
if(0>
b){
this.soundList[c].volume(0);
break
}isNaN(b)?this.soundList[c].volume(1):1<b?this.soundList[c].volume(1):this.soundList[c].volume(b)
}
},getVolume:function(){
for(var b in this.soundList)return this.soundList[b].volume()
},mute:function(b){
this.parent(b);
Howler.mute()
},unmute:function(b){
this.parent(b);
Howler.unmute()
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
urls:[e+"."+ig.Sound.FORMAT.OGG.ext,e+"."+ig.Sound.FORMAT.MP3.ext],loop:!0,autoplay:!1,onend:function(){
this.bgmPlaying=!1;
this.play()
}.bind(this)
});
this.soundList[d]=e
}
},play:function(b){
if(!this.muteFlag&&!this.bgmPlaying)if("object"===
typeof b)this.bgmPlaying=!0,b.play();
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
Howler.mute()
},unmute:function(b){
this.parent(b);
Howler.unmute()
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
this.muteFlag||(this.bgmPlaying=!0,this.pausePosition?(console.log("resume"),this.jukeboxPlayer.resume(this.pausePosition)):(console.log("play"),this.jukeboxPlayer.play(this.jukeboxPlayer.settings.spritemap.music.start,!0)),this.premuteVolume=this.getVolume())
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
this.bgmPlaying&&(console.log("jukebox",this.premuteVolume),this.muteFlag||(this.premuteVolume=this.getVolume()),this.jukeboxPlayer.pause(),this.jukeboxPlayer.setVolume(this.minVolume))
},unmute:function(b){
this.parent(b);
this.muteFlag||(console.log("jukebox",this.premuteVolume),this.jukeboxPlayer.setVolume(this.premuteVolume),this.jukeboxPlayer.resume())
}
})
});

ig.baked=!0;

ig.module("plugins.audio.webaudio-music-player").requires("plugins.audio.sound-player").defines(function(){
WebaudioMusicPlayer=SoundPlayer.extend({
tagName:"WebaudioMusicPlayer",bgmPlaying:!1,isSupported:!1,pausedTime:0,webaudio:null,soundList:{

},init:function(b,c){
this.parent(b,c);
this.webaudio={
compatibility:{

},gainNode:null,buffer:null,source_loop:{

},source_once:{

}
};
try{
this.AudioContext=window.AudioContext||window.webkitAudioContext,this.webaudio.context=new this.AudioContext,this.isSupported=!0
}catch(d){
console.log("Web Audio API not supported in this browser.");

return
}ig.ua.iOS&&this.initIOSWebAudioUnlock();
this.webaudio.gainNode=this.webaudio.context.createGain();
this.webaudio.gainNode.connect(this.webaudio.context.destination);
var e="start",g="stop",n=this.webaudio.context.createBufferSource();
"function"!==typeof n.start&&(e="noteOn");
this.webaudio.compatibility.start=e;
"function"!==typeof n.stop&&(g="noteOff");
this.webaudio.compatibility.stop=g;
for(var z in b){
this.soundList[z]=z;
var g=b[z].path,e=g+"."+ig.Sound.FORMAT.MP3.ext,t=g+"."+ig.Sound.FORMAT.OGG.ext;

ig.ua.mobile?ig.ua.iOS&&(t=e):(g=navigator.userAgent.toLowerCase(),-1!=g.indexOf("safari")&&-1>=g.indexOf("chrome")&&(t=e));
var x=new XMLHttpRequest;
x.open("GET",t,!0);
x.responseType="arraybuffer";
x.onload=function(){
this.webaudio.context.decodeAudioData(x.response,function(b){
this.webaudio.buffer=b;
this.webaudio.source_loop={

};
this.bgmPlaying?this.play():this.stop()
}.bind(this),function(){
console.log('Error decoding audio "'+t+'".')
})
}.bind(this);
x.send();
break
}
},initIOSWebAudioUnlock:function(){
var b=
function(){
var c=ig.soundHandler.bgmPlayer.webaudio.context,d=c.createBuffer(1,1,22050),e=c.createBufferSource();
e.buffer=d;
e.connect(c.destination);
"undefined"===typeof e.start?e.noteOn(0):e.start(0);
setTimeout(function(){
(e.playbackState===e.PLAYING_STATE||e.playbackState===e.FINISHED_STATE)&&window.removeEventListener("touchend",b,!1)
},0)
};
window.addEventListener("touchend",b,!1)
},play:function(){
if(this.isSupported)if(this.webaudio.buffer){
if(!this.muteFlag&&(this.bgmPlaying=!0,!this.webaudio.source_loop._playing)){
this.webaudio.source_loop=
this.webaudio.context.createBufferSource();
this.webaudio.source_loop.buffer=this.webaudio.buffer;
this.webaudio.source_loop.loop=!0;
this.webaudio.source_loop.connect(this.webaudio.gainNode);
var b=0;
this.pausedTime&&(b=this.pausedTime);
this.webaudio.source_loop._startTime=this.webaudio.context.currentTime;
if("noteOn"===this.webaudio.compatibility.start)this.webaudio.source_once=this.webaudio.context.createBufferSource(),this.webaudio.source_once.buffer=this.webaudio.buffer,this.webaudio.source_once.connect(this.webaudio.gainNode),
this.webaudio.source_once.noteGrainOn(0,b,this.webaudio.buffer.duration-b),this.webaudio.source_loop[this.webaudio.compatibility.start](this.webaudio.context.currentTime+(this.webaudio.buffer.duration-b));
else this.webaudio.source_loop[this.webaudio.compatibility.start](0,b);
this.webaudio.source_loop._playing=!0
}
}else this.bgmPlaying=!0
},stop:function(){
this.bgmPlaying=!1;
if(this.isSupported&&this.webaudio.source_loop._playing&&(this.webaudio.source_loop[this.webaudio.compatibility.stop](0),this.webaudio.source_loop._playing=
!1,this.pausedTime=this.webaudio.context.currentTime%this.webaudio.source_loop.buffer.duration,this.webaudio.source_loop._startTime=0,"noteOn"===this.webaudio.compatibility.start))this.webaudio.source_once[this.webaudio.compatibility.stop](0)
},volume:function(b){
this.isSupported&&this.webaudio.gainNode&&(this.webaudio.gainNode.gain.value=b)
},getVolume:function(){
return!this.isSupported||!this.webaudio.gainNode?0:this.webaudio.gainNode.gain.value
},mute:function(b){
this.parent(b);
this.bgmPlaying&&this.stop()
},
unmute:function(b){
this.parent(b);
this.play()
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
},aww:{
path:"media/audio/game/aww"
},ballhit:{
path:"media/audio/game/ballhit"
},gameover:{
path:"media/audio/game/gameover"
},gamestartwhistle:{
path:"media/audio/game/gamestartwhistle"
},goal:{
path:"media/audio/game/goal"
},kickball:{
path:"media/audio/game/kickball"
},
kickclick:{
path:"media/audio/game/kickclick"
},select:{
path:"media/audio/game/select"
}
},bgm:{
mainbgm:{
path:"media/audio/game/mainbgm",startOgg:0,endOgg:14.826,startMp3:0,endMp3:14.826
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
return this.bgmPlayer.muteFlag
},checkSFX:function(){
return this.sfxPlayer.muteFlag
},
muteAll:function(b){
this.bgmPlayer&&this.bgmPlayer.mute({
flagChange:b
});
this.sfxPlayer&&this.sfxPlayer.mute({
flagChange:b
})
},unmuteAll:function(b){
this.bgmPlayer&&this.bgmPlayer.unmute({
flagChange:b
});
this.sfxPlayer&&this.sfxPlayer.unmute({
flagChange:b
})
},forceMuteAll:function(){
this.focusBlurMute||this.muteAll(!1);
this.focusBlurMute=!0
},forceUnMuteAll:function(){
this.focusBlurMute&&(this.unmuteAll(!1),this.focusBlurMute=!1)
},initWindowHandler:function(){
"true"===ig.domHandler.getQueryVariable("webview")&&
$(window).focus(function(){
ig.soundHandler&&ig.soundHandler.forceUnMuteAll()
})
},forceUnMuteAll:function(){
this.focusBlurMute&&(this.unmuteAll(),this.focusBlurMute=!1)
},initWindowHandler:function(){
"true"===ig.domHandler.getQueryVariable("webview")?($(window).focus(function(){
ig.soundHandler&&ig.soundHandler.forceUnMuteAll()
}),$(window).blur(function(){
ig.soundHandler&&ig.soundHandler.forceMuteAll()
})):(window.onfocus=function(){
ig.soundHandler&&ig.soundHandler.forceUnMuteAll()
},window.onblur=function(){
ig.soundHandler&&
ig.soundHandler.forceMuteAll()
})
},initPowerButtonFix:function(){
var b=this.getHiddenProp();
b&&(b=b.replace(/[H|h]idden/,"")+"visibilitychange",document.addEventListener(b,this.visChange));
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
c++)if(b[c]+
"Hidden"in document)return b[c]+"Hidden";
return null
},isHidden:function(){
var b=this.getHiddenProp();
return!b?!1:document[b]
},visChange:function(){
ig.soundHandler.isHidden()?ig.soundHandler&&ig.soundHandler.forceMuteAll():ig.soundHandler&&ig.soundHandler.forceUnMuteAll()
},saveVolume:function(){
this.sfxPlayer&&ig.game.io.storageSet("soundVolume",this.sfxPlayer.getVolume());
this.bgmPlayer&&ig.game.io.storageSet("musicVolume",this.bgmPlayer.getVolume())
},forceLoopBGM:function(){
var b;
if(!this.focusBlurMute&&
this.bgmPlayer.bgmPlaying&&this.bgmPlayer){
var c=this.bgmPlayer.jukeboxPlayer;
if(c){
null!=window.mozInnerScreenX&&/firefox/.test(navigator.userAgent.toLowerCase());
b=Boolean(window.chrome);
!window.chrome&&/safari/.test(navigator.userAgent.toLowerCase());
var d=0.1;
ig.ua.mobile&&(d=0.115,ig.ua.android&&(d=0.45,b&&(d=0.3)));
c.settings.spritemap.music&&(b=c.settings.spritemap.music.end-d,c.getCurrentTime()>=b&&(b=c.settings.spritemap.music.start,ig.ua.android?this.forcelooped||(c.play(b,!0),this.forcelooped=
!0,setTimeout(function(){
ig.soundHandler.forcelooped=!1
},d)):c.setCurrentTime(b)))
}else"ImpactMusicPlayer"==this.bgmPlayer.tagName&&(null!=window.mozInnerScreenX&&/firefox/.test(navigator.userAgent.toLowerCase()),b=Boolean(window.chrome),!window.chrome&&/safari/.test(navigator.userAgent.toLowerCase()),d=0.1,ig.ua.mobile&&(d=0.115,ig.ua.android&&(d=0.45,b&&(d=0.3))),c=0,"mp3"==ig.soundManager.format.ext&&(c=0.05),ig.music.currentTrack&&(b=ig.music.currentTrack.duration-d,ig.music.currentTrack.currentTime>=
b&&(ig.ua.android?this.forcelooped||(ig.music.currentTrack.pause(),ig.music.currentTrack.currentTime=c,ig.music.currentTrack.play(),this.forcelooped=!0,setTimeout(function(){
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
submit:[ig.KEY.SPACE,ig.KEY.ENTER]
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
var n=b.touches[g];
n&&this.touches.push({
x:(n.clientX-e.left)/c,y:(n.clientY-e.top)/d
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
var n=b.touches[g];
n&&this.touches.push({
x:(n.clientX-e.left)/c,y:(n.clientY-e.top)/d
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
for(var n=b[g],z="undefined"!=typeof n.identifier?n.identifier:"undefined"!=typeof n.pointerId?n.pointerId:1,t=(n.clientX-e.left)/c,n=(n.clientY-e.top)/d,x=0;
x<this.touches.length;
++x)this.touches[x].identifier==z&&this.touches.splice(x,1);
this.touches.push({
x:t,y:n,identifier:z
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
"undefined"!=typeof b.identifier?b.identifier:"undefined"!=typeof b.pointerId?b.pointerId:1,n=0;
n<this.touches.length;
++n)if(this.touches[n].identifier==g){
var z=(b.clientY-e.top)/d;
this.touches[n].x=(b.clientX-e.left)/c;
this.touches[n].y=z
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
ig.baked=!0;

ig.module("plugins.splash-loader").requires("impact.loader","impact.animation").defines(function(){
ig.SplashLoader=ig.Loader.extend({
splashDesktop:new ig.Image("media/graphics/splash/mobile/cover.png"),splashMobile:new ig.Image("media/graphics/splash/mobile/cover.png"),init:function(b,c){
this.parent(b,c);
ig.apiHandler.run("MJSPreroll")
},end:function(){
this.parent();
if(ig.ua.mobile){
var b=ig.domHandler.getElementById("#play");
ig.domHandler.show(b)
}b=0<=document.URL.indexOf("localhost")?500:3E3;
window.setTimeout("ig.system.setGame(MyGame)",
b)
},setupCustomAnimation:function(){
this.customAnim=new ig.Animation(this.customAnim,0.05,[0,1,2,3,4,5]);
this.customAnim.currentFrame=0;
ig.loadingScreen=this;
ig.loadingScreen.animationTimer=window.setInterval("ig.loadingScreen.animate()",100)
},animate:function(){
this.customAnim.currentFrame<this.customAnim.sequence.length?this.customAnim.currentFrame++:this.customAnim.currentFrame=0;
this.customAnim.gotoFrame(this.customAnim.currentFrame)
},draw:function(){
this._drawStatus+=(this.status-this._drawStatus)/
5;
ig.system.context.fillStyle="#000";
ig.system.context.fillRect(0,0,ig.system.width,ig.system.height);
var b=ig.system.scale,c,d,e,g;
ig.ua.mobile?(c=180,d=24,e=0.5*ig.system.width-c/2,g=320,this.splashMobile.draw(0,0)):(c=250,d=30,e=0.5*ig.system.width-c/2,g=280,this.splashDesktop.draw(0,0));
ig.system.context.fillStyle="#fff";
ig.system.context.fillRect(e*b,g*b,c*b,d*b);
ig.system.context.fillStyle="#808080";
ig.system.context.fillRect(e*b+b,g*b+b,c*b-b-b,d*b-b-b);
ig.system.context.fillStyle="#000000";

ig.system.context.fillRect(e*b,g*b,c*b*this._drawStatus,d*b);
ig.system.context.fillStyle="#ffffff";
ig.system.context.font="20px urae_nium";
c=_STRINGS.Splash.Loading;
ig.ua.mobile?(d=ig.system.width/2-ig.system.context.measureText(c).width/2,b=g*b+19):(d=ig.system.width/2-ig.system.context.measureText(c).width/2,b=g*b+22);
ig.system.context.fillText(c,d,b);
c="a";
d=-1E3;
b=380;
ig.system.context.fillStyle="#000000";
ig.system.context.font="bold 12px obelixproit-cyr";
ig.system.context.fillText(c,d,b);
ig.system.context.font=
"bold 12px engcomica";
ig.system.context.fillText(c,d,b);
ig.system.context.font="bold 12px urae_nium";
ig.system.context.fillText(c,d,b)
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

},n={

},z={

},t=0,x=!1,A=!1,s=!1;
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
t=0;
-1==b.tweens.indexOf(this)&&b.tweens.push(this);
A=!0;
x=new ig.Timer;
for(var d in c)this.initEnd(d,c,n);
for(d in n)this.initStart(d,n,b,g),this.initDelta(d,z,b,n)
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
if(!A)return!1;
if(this.delay){
if(x.delta()<this.delay)return;
this.delay=0;
x.reset()
}if(this.paused||this.complete)return!1;
var c=(x.delta()+t)/this.duration,c=1<c?1:c,d=this.easing(c);
for(property in z)this.propUpdate(property,b,g,z,d);
if(1<=c){
if(0==this.loopNum||
!this.loop){
this.complete=!0;
if(this.onComplete)this.onComplete();
s&&s.start();
return!1
}if(this.loop==ig.Tween.Loop.Revert){
for(property in g)this.propSet(property,g,b);
t=0;
x.reset();
-1!=this.loopNum&&this.loopNum--
}else if(this.loop==ig.Tween.Loop.Reverse){
c={

};
d={

};
ig.merge(c,n);
ig.merge(d,g);
ig.merge(g,c);
ig.merge(n,d);
for(property in n)this.initDelta(property,z,b,n);
t=0;
x.reset();
-1!=this.loopNum&&this.loopNum--
}
}
};
this.pause=function(){
this.paused=!0;
t+=x.delta()
};
this.resume=function(){
this.paused=
!1;
x.reset()
};
this.stop=function(b){
b&&(this.loop=this.complete=this.paused=!1,t+=d,this.update());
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
var g=ig.$new("div");
g.id=b;
document.body.appendChild(g);
$("#"+g.id).css("float","left");
$("#"+g.id).css("position","absolute");
if(ig.ua.mobile){
var n=window.innerHeight/mobileHeight,z=window.innerWidth/
mobileWidth;
$("#"+g.id).css("left",this.pos.x*z);
$("#"+g.id).css("top",this.pos.y*n);
$("#"+g.id).css("width",this.size.x*z);
$("#"+g.id).css("height",this.size.y*n)
}else n=w/2-destW/2,z=h/2-destH/2,console.log(n,z),$("#"+g.id).css("left",n+this.pos.x*multiplier),$("#"+g.id).css("top",z+this.pos.y*multiplier),$("#"+g.id).css("width",this.size.x*multiplier),$("#"+g.id).css("height",this.size.y*multiplier);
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
},draw:function(){
ig.system.context.fillStyle="#ffffff";
ig.system.context.fillRect(0,0,ig.system.width,ig.system.height);
ig.system.context.fillStyle=
"#000";
ig.system.context.font="12px Arial";
ig.system.context.textAlign="left";
320>=ig.system.width?ig.system.context.this.parent();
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
var n=ig.domHandler.create("a");
e?(ig.domHandler.attr(n,"href",c),ig.domHandler.attr(n,"target","_blank")):ig.domHandler.attr(n,"href",c);
c=ig.domHandler.create("img");
ig.domHandler.css(c,{
width:"100%",height:"100%"
});
ig.domHandler.attr(c,"src",d);
d=Math.min(ig.sizeHandler.scaleRatioMultiplier.x,
ig.sizeHandler.scaleRatioMultiplier.y);
if(ig.ua.mobile){
e=Math.floor(this.pos.x*ig.sizeHandler.scaleRatioMultiplier.x)+"px";
var z=Math.floor(this.pos.y*ig.sizeHandler.scaleRatioMultiplier.y)+"px",t=Math.floor(this.size.x*ig.sizeHandler.scaleRatioMultiplier.x)+"px";
d=Math.floor(this.size.y*ig.sizeHandler.scaleRatioMultiplier.y)+"px"
}else e=ig.domHandler.getElementById("#canvas"),e=ig.domHandler.getOffsets(e),z=e.top,e=Math.floor(e.left+this.pos.x*d)+"px",z=Math.floor(z+this.pos.y*d)+"px",t=Math.floor(this.size.x*
d)+"px",d=Math.floor(this.size.y*d)+"px";
ig.domHandler.css(g,{
"float":"left",position:"absolute",left:e,top:z,width:t,height:d,"z-index":3
});
ig.domHandler.addEvent(g,"mousemove",ig.input.mousemove.bind(ig.input),!1);
ig.domHandler.appendChild(n,c);
ig.domHandler.appendChild(g,n);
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
type:ig.Entity.TYPE.A,gravityFactor:0,logo:new ig.AnimationSheet("media/graphics/sprites/btn_more_games.png",64,66),size:{
x:64,y:66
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
checkAgainst:ig.Entity.TYPE.BOTH,isFirstPressed:!1,isPressed:!1,isReleased:!1,isHovering:!1,hoveringItem:null,objectArray:[],clickedObjectList:[],ignorePause:!0,zIndex:5E3,check:function(b){
this.objectArray.push(b)
},clickObject:function(b){
this.isFirstPressed&&"function"==typeof b.clicked&&(b.clicked(),this.addToClickedObjectList(b));
this.isPressed&&!this.isReleased&&"function"==typeof b.clicking&&
b.clicking();
this.isReleased&&"function"==typeof b.released&&(b.released(),this.removeFromClickedObjectList(b))
},refreshPos:function(){
this.pos=ig.game.io.getClickPos()
},update:function(){
this.parent();
this.refreshPos();
var b=null,c=-1;
for(a=this.objectArray.length-1;
-1<a;
a--)this.objectArray[a].zIndex>c&&(c=this.objectArray[a].zIndex,b=this.objectArray[a]);
if(null!=b)null!=this.hoveringItem?this.hoveringItem!=b&&("function"==typeof this.hoveringItem.leave&&this.hoveringItem.leave(),"function"==typeof b.over&&
b.over()):"function"==typeof b.over&&b.over(),this.hoveringItem=b,this.clickObject(b),this.objectArray=[];
else if(null!=this.hoveringItem&&"function"==typeof this.hoveringItem.leave&&(this.hoveringItem.leave(),this.hoveringItem=null),this.isReleased){
for(b=0;
b<this.clickedObjectList.length;
b++)c=this.clickedObjectList[b],"function"==typeof c.releasedOutside&&c.releasedOutside();
this.clickedObjectList=[]
}this.isFirstPressed=ig.input.pressed("click");
this.isReleased=ig.input.released("click");
this.isPressed=
ig.input.state("click")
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
x:1,y:1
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
var n=w/2-destW/2,z=h/
2-destH/2;
w==mobileWidth?($("#"+g.id).css("left",this.pos.x),$("#"+g.id).css("top",this.pos.y)):($("#"+g.id).css("left",n+this.pos.x*multiplier),$("#"+g.id).css("top",z+this.pos.y*multiplier));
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

ig.module("game.entities.home.btn-play").requires("impact.entity").defines(function(){
EntityBtnPlay=ig.Entity.extend({
zIndex:998,size:{
x:126,y:41
},playAnimSheet:new ig.AnimationSheet("media/graphics/game/home/ui_button_play.png",126,41),currentScale:1,type:ig.Entity.TYPE.B,init:function(b,c,d){
this.parent(b,c,d);
ig.global.wm||(this.pointer=ig.game.getEntitiesByType(EntityPointer)[0],this.clickedX=!1,this.anims.play=new ig.Animation(this.playAnimSheet,0.1,[0]),this.currentAnim=this.anims.play)
},update:function(){
ig.global.wm||
(this.touches(this.pointer)?this.setScale(1.05,1.05):this.setScale(1,1),this.parent())
},check:function(){

},clicked:function(){
ig.game.getEntitiesByType(EntityHomeControl)[0].outTransitioning||(ig.soundHandler.sfxPlayer.play("kickclick"),this.clickedX=!0)
},resize:function(b,c){
this.size.x=b;
this.size.y=c
},resizeY:function(b){
this.size.y=b
},repos:function(b,c){
this.pos.x=b;
this.pos.y=c
},draw:function(){
this.parent()
}
})
});
ig.baked=!0;

ig.module("game.entities.home.btn-shop").requires("impact.entity").defines(function(){
EntityBtnShop=ig.Entity.extend({
zIndex:998,size:{
x:101,y:41
},shopAnimSheet:new ig.AnimationSheet("media/graphics/game/home/ui_button_shop.png",101,41),currentScale:1,type:ig.Entity.TYPE.B,init:function(b,c,d){
this.parent(b,c,d);
ig.global.wm||(this.pointer=ig.game.getEntitiesByType(EntityPointer)[0],this.clickedX=!1,this.anims.shop=new ig.Animation(this.shopAnimSheet,0.1,[0]),this.currentAnim=this.anims.shop)
},update:function(){
ig.global.wm||
(this.touches(this.pointer)?this.setScale(1.05,1.05):this.setScale(1,1),this.parent())
},check:function(){

},clicked:function(){
ig.game.getEntitiesByType(EntityHomeControl)[0].outTransitioning||(ig.soundHandler.sfxPlayer.play("kickclick"),this.clickedX=!0)
},resize:function(b,c){
this.size.x=b;
this.size.y=c
},resizeY:function(b){
this.size.y=b
},repos:function(b,c){
this.pos.x=b;
this.pos.y=c
},draw:function(){
this.parent()
}
})
});
ig.baked=!0;

ig.module("game.entities.home.btn-more-games").requires("game.entities.buttons.button","plugins.clickable-div-layer").defines(function(){
EntityBtnMoreGames=EntityButton.extend({
type:ig.Entity.TYPE.B,gravityFactor:0,logo:new ig.AnimationSheet("media/graphics/game/home/ui_button_more_games.png",181,41),currentScale:1,size:{
x:181,y:41
},zIndex:750,clickableLayer:null,link:null,newWindow:!1,div_layer_name:"more-games",name:"moregames",init:function(b,c,d){
this.parent(b,c,d);
ig.global.wm||(this.pointer=
ig.game.getEntitiesByType(EntityPointer)[0],this.div_layer_name=d.div_layer_name?d.div_layer_name:"more-games",_SETTINGS.MoreGames.Enabled?(this.anims.idle=new ig.Animation(this.logo,0,[0],!0),this.currentAnim=this.anims.idle,_SETTINGS.MoreGames.Link&&(this.link=_SETTINGS.MoreGames.Link),_SETTINGS.MoreGames.NewWindow&&(this.newWindow=_SETTINGS.MoreGames.NewWindow),this.clickableLayer=new ClickableDivLayer(this)):this.kill())
},update:function(){
ig.global.wm||(this.touches(this.pointer)?this.setScale(1.05,
1.05):this.setScale(1,1))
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

ig.module("game.entities.home.btn-sound").requires("impact.entity").defines(function(){
EntityBtnSound=ig.Entity.extend({
zIndex:998,size:{
x:33,y:33
},muteAnimSheet:new ig.AnimationSheet("media/graphics/game/home/ui_button_mute.png",33,33),unmuteAnimSheet:new ig.AnimationSheet("media/graphics/game/home/ui_button_unmute.png",33,33),type:ig.Entity.TYPE.B,init:function(b,c,d){
this.parent(b,c,d);
ig.global.wm||(this.clickedX=!1,this.anims.unmute=new ig.Animation(this.unmuteAnimSheet,0.1,[0]),this.anims.mute=
new ig.Animation(this.muteAnimSheet,0.1,[0]),this.currentAnim="unmute"==ig.game.getSetting("penaltyKickSound")?this.anims.unmute:this.anims.mute)
},update:function(){
ig.global.wm||(this.clickedX&&(this.clickedX=!1),this.parent())
},check:function(){

},clicked:function(){
var b=ig.game.getEntitiesByType(EntityHomeControl)[0];
b?!b.outTransitioning&&!this.clickedX&&(this.clickedX=!0,this.toggleSound()):this.clickedX||(this.clickedX=!0,this.toggleSound())
},toggleSound:function(){
"mute"==ig.game.getSetting("penaltyKickSound")?
(ig.soundHandler.bgmPlayer.unmute(),ig.soundHandler.sfxPlayer.unmute(),this.currentAnim=this.anims.unmute,ig.game.setSetting("penaltyKickSound","unmute")):(ig.soundHandler.bgmPlayer.mute(),ig.soundHandler.sfxPlayer.mute(),this.currentAnim=this.anims.mute,ig.game.setSetting("penaltyKickSound","mute"))
},resize:function(b,c){
this.size.x=b;
this.size.y=c
},resizeY:function(b){
this.size.y=b
},repos:function(b,c){
this.pos.x=b;
this.pos.y=c
},draw:function(){
this.parent()
}
})
});
ig.baked=!0;

ig.module("game.entities.shop.btn-left-arrow").requires("impact.entity").defines(function(){
EntityBtnLeftArrow=ig.Entity.extend({
zIndex:998,size:{
x:17,y:31
},leftArrowAnimSheet:new ig.AnimationSheet("media/graphics/game/shop/ui_button_left.png",17,31),currentScale:1,type:ig.Entity.TYPE.B,init:function(b,c,d){
this.parent(b,c,d);
ig.global.wm||(this.pointer=ig.game.getEntitiesByType(EntityPointer)[0],this.clickedX=!1,this.anims.leftArrow=new ig.Animation(this.leftArrowAnimSheet,0.1,[0]),this.currentAnim=
this.anims.leftArrow)
},update:function(){
ig.global.wm||(this.touches(this.pointer)?this.setScale(1.05,1.05):this.setScale(1,1),this.parent())
},check:function(){

},clicked:function(){
ig.game.getEntitiesByType(EntityShopControl)[0].transitioning||(ig.soundHandler.sfxPlayer.play("ballhit"),this.clickedX=!0)
},resize:function(b,c){
this.size.x=b;
this.size.y=c
},resizeY:function(b){
this.size.y=b
},repos:function(b,c){
this.pos.x=b;
this.pos.y=c
},draw:function(){
this.parent()
}
})
});
ig.baked=!0;

ig.module("game.entities.shop.btn-right-arrow").requires("impact.entity").defines(function(){
EntityBtnRightArrow=ig.Entity.extend({
zIndex:998,size:{
x:17,y:31
},rightArrowAnimSheet:new ig.AnimationSheet("media/graphics/game/shop/ui_button_right.png",17,31),currentScale:1,type:ig.Entity.TYPE.B,init:function(b,c,d){
this.parent(b,c,d);
ig.global.wm||(this.pointer=ig.game.getEntitiesByType(EntityPointer)[0],this.clickedX=!1,this.anims.rightArrow=new ig.Animation(this.rightArrowAnimSheet,0.1,[0]),this.currentAnim=
this.anims.rightArrow)
},update:function(){
ig.global.wm||(this.touches(this.pointer)?this.setScale(1.05,1.05):this.setScale(1,1),this.parent())
},check:function(){

},clicked:function(){
ig.game.getEntitiesByType(EntityShopControl)[0].transitioning||(ig.soundHandler.sfxPlayer.play("ballhit"),this.clickedX=!0)
},resize:function(b,c){
this.size.x=b;
this.size.y=c
},resizeY:function(b){
this.size.y=b
},repos:function(b,c){
this.pos.x=b;
this.pos.y=c
},draw:function(){
this.parent()
}
})
});
ig.baked=!0;

ig.module("game.entities.shop.btn-select").requires("impact.entity").defines(function(){
EntityBtnSelect=ig.Entity.extend({
zIndex:998,size:{
x:127,y:42
},selectAnimSheet:new ig.AnimationSheet("media/graphics/game/shop/ui_button_select.png",127,42),selectedAnimSheet:new ig.AnimationSheet("media/graphics/game/shop/ui_button_selected.png",126,41),lockedAnimSheet:new ig.AnimationSheet("media/graphics/game/shop/ui_button_locked.png",127,42),type:ig.Entity.TYPE.B,action:"select",ballPool:["default","brown",
"cyclone","lightning","flaming"],init:function(b,c,d){
this.parent(b,c,d);
ig.global.wm||(this.pointer=ig.game.getEntitiesByType(EntityPointer)[0],this.clickedX=!1,this.anims.select=new ig.Animation(this.selectAnimSheet,0.1,[0]),this.anims.selected=new ig.Animation(this.selectedAnimSheet,0.1,[0]),this.anims.locked=new ig.Animation(this.lockedAnimSheet,0.1,[0]),this.currentAnim=this.anims.select)
},update:function(){
if(!ig.global.wm){
"select"==this.action&&(this.touches(this.pointer)?this.setScale(1.05,
1.05):this.setScale(1,1));
switch(this.index){
case 1:this.currentAnim=this.anims.select;
break;
case 2:10<=ig.game.getSetting("penaltyKickHighscore")?(this.currentAnim=this.anims.select,this.action="select"):(this.currentAnim=this.anims.locked,this.action="locked");
break;
case 3:20<=ig.game.getSetting("penaltyKickHighscore")?(this.currentAnim=this.anims.select,this.action="select"):(this.currentAnim=this.anims.locked,this.action="locked");
break;
case 4:35<=ig.game.getSetting("penaltyKickHighscore")?(this.currentAnim=
this.anims.select,this.action="select"):(this.currentAnim=this.anims.locked,this.action="locked");
break;
case 5:50<=ig.game.getSetting("penaltyKickHighscore")?(this.currentAnim=this.anims.select,this.action="select"):(this.currentAnim=this.anims.locked,this.action="locked");
break;
default:this.currentAnim=this.anims.locked,this.action="locked"
}this.ballPool.indexOf(ig.game.getSetting("penaltyKickBalltype"))+1==this.index&&(this.currentAnim=this.anims.selected);
this.parent()
}
},check:function(){

},clicked:function(){
ig.game.getEntitiesByType(EntityShopControl)[0].transitioning||
(this.clickedX=!0,"select"==this.action&&(ig.soundHandler.sfxPlayer.play("select"),ig.game.setSetting("penaltyKickBalltype",this.ballPool[this.index-1]),this.speech=ig.game.spawnEntity(EntitySpeechBubble,387,286),this.speech.setScale(0.8,0.3),this.speech.showHint("selected")))
},resize:function(b,c){
this.size.x=b;
this.size.y=c
},resizeY:function(b){
this.size.y=b
},repos:function(b,c){
this.pos.x=b;
this.pos.y=c
},draw:function(){
this.parent()
}
})
});
ig.baked=!0;

ig.module("game.entities.shop.frame").requires("impact.entity").defines(function(){
EntityFrame=ig.Entity.extend({
zIndex:99,size:{
x:210,y:214
},frameAnimSheet:new ig.AnimationSheet("media/graphics/game/shop/frame.png",210,214),img1:new ig.Image("media/graphics/game/shared/ball_1.png"),img2:new ig.Image("media/graphics/game/shared/ball_2.png"),img3:new ig.Image("media/graphics/game/shared/ball_3.png"),img4:new ig.Image("media/graphics/game/shared/ball_4.png"),img5:new ig.Image("media/graphics/game/shared/ball_5.png"),
imgSpeechBubble:new ig.Image("media/graphics/game/shared/text_bubble.png"),currentScale:1,type:ig.Entity.TYPE.B,tweenSpeed:0.15,init:function(b,c,d){
this.parent(b,c,d);
if(!ig.global.wm)switch(this.clickedX=!1,this.anims.frame=new ig.Animation(this.frameAnimSheet,0.1,[0]),this.currentAnim=this.anims.frame,d.ball){
case 1:this.img=this.img1;
this.ballName="Classic Telstar";
this.offsety=20;
break;
case 2:this.img=this.img2;
this.ballName="Vintage Leather";
this.offsety=20;
break;
case 3:this.img=this.img3;
this.ballName=
"Cyclone Soccer";
this.offsety=20;
break;
case 4:this.img=this.img4;
this.ballName="Shocker Ball";
this.offsety=20;
break;
case 5:this.img=this.img5;
this.ballName="Flaming Goal";
this.offsety=-30;
break;
default:this.img=this.img1,this.ballName="Classic Telstar",this.offsety=20
}
},update:function(){
ig.global.wm||this.parent()
},check:function(){

},clicked:function(){

},moveRight:function(){
this.tween({
pos:{
x:this.pos.x+261,y:this.pos.y
}
},this.tweenSpeed,{
easing:ig.Tween.Easing.Linear.EaseNone
}).start()
},moveLeft:function(){
this.tween({
pos:{
x:this.pos.x-
261,y:this.pos.y
}
},this.tweenSpeed,{
easing:ig.Tween.Easing.Linear.EaseNone
}).start()
},resize:function(b,c){
this.size.x=b;
this.size.y=c
},resizeY:function(b){
this.size.y=b
},repos:function(b,c){
this.pos.x=b;
this.pos.y=c
},draw:function(){
this.parent();
this.img.draw(this.pos.x+105-this.img.width/2,120+this.img.height/2+this.offsety);
ig.system.context.save();
ig.system.context.font="25pt urae_nium";
ig.system.context.fillStyle="#FFFFFF";
ig.system.context.textAlign="center";
ig.system.context.fillText(this.ballName,
this.pos.x+105,155.52);
ig.system.context.restore()
}
})
});
ig.baked=!0;

ig.module("game.entities.shop.speech-bubble").requires("impact.entity").defines(function(){
EntitySpeechBubble=ig.Entity.extend({
zIndex:998,size:{
x:253,y:194
},speechBubbleAnimSheet:new ig.AnimationSheet("media/graphics/game/shared/text_bubble.png",253,194),type:ig.Entity.TYPE.B,flipped:!1,showTime:1.5,terminating:!1,currentScaleX:0.8,currentScaleY:0.3,init:function(b,c,d){
this.parent(b,c,d);
ig.global.wm||(this.tmr=new ig.Timer(this.showTime),this.pointer=ig.game.getEntitiesByType(EntityPointer)[0],
this.anims.speechBubble=new ig.Animation(this.speechBubbleAnimSheet,0.1,[0]),this.currentAnim=this.anims.speechBubble)
},update:function(){
ig.global.wm||(this.touches(this.pointer)&&this.tmr.set(this.showTime),0<=this.tmr.delta()&&this.terminate(),this.terminating&&(this.currentScaleX-=0.1,this.currentScaleY-=0.1,this.setScale(this.currentScaleX,this.currentScaleY),(0>=this.currentScaleX||0>=this.currentScaleY)&&this.kill()),this.parent())
},orientation:function(b){
this.flipped=b;
this.currentAnim.flip.y=
this.flipped?!0:!1
},showHint:function(b){
switch(b){
case "shop1":this.orientation(!0);
this.desc=_STRINGS.Game.Ball1;
this.x1=this.pos.x+0.5*this.size.x;
this.y1=this.pos.y+0.65*this.size.y;
break;
case "shop2":this.orientation(!0);
this.desc=10>ig.game.getSetting("penaltyKickHighscore")?_STRINGS.Game.Ball2:_STRINGS.Game.Ball2unlocked;
this.x1=this.pos.x+0.5*this.size.x;
this.y1=this.pos.y+0.65*this.size.y;
break;
case "shop3":this.orientation(!0);
this.desc=20>ig.game.getSetting("penaltyKickHighscore")?_STRINGS.Game.Ball3:
_STRINGS.Game.Ball3unlocked;
this.x1=this.pos.x+0.5*this.size.x;
this.y1=this.pos.y+0.65*this.size.y;
break;
case "shop4":this.orientation(!0);
this.desc=35>ig.game.getSetting("penaltyKickHighscore")?_STRINGS.Game.Ball4:_STRINGS.Game.Ball4unlocked;
this.x1=this.pos.x+0.5*this.size.x;
this.y1=this.pos.y+0.65*this.size.y;
break;
case "shop5":this.orientation(!0);
this.desc=50>ig.game.getSetting("penaltyKickHighscore")?_STRINGS.Game.Ball5:_STRINGS.Game.Ball5unlocked;
this.x1=this.pos.x+0.5*this.size.x;
this.y1=
this.pos.y+0.65*this.size.y;
break;
case "play":this.orientation(!1);
this.currentScaleX=0.6;
this.currentScaleY=0.3;
this.desc=6>ig.game.currentScore?_STRINGS.Game.HowToPlay[ig.game.currentScore]:15>ig.game.currentScore?_STRINGS.Game.HowToPlay[ig.game.randomInt(0,_STRINGS.Game.HowToPlay.length-1)]:_STRINGS.Game.Clippy[ig.game.randomInt(0,_STRINGS.Game.Clippy.length-1)];
this.x1=this.pos.x+0.5*this.size.x;
this.y1=this.pos.y+0.5*this.size.y;
break;
case "selected":this.orientation(!0),this.desc=_STRINGS.Game.Selected[ig.game.randomInt(0,
_STRINGS.Game.Selected.length-1)],this.x1=this.pos.x+0.5*this.size.x,this.y1=this.pos.y+0.65*this.size.y
}
},terminate:function(){
this.terminating=!0
},check:function(){

},clicked:function(){
this.terminate()
},resize:function(b,c){
this.size.x=b;
this.size.y=c
},resizeY:function(b){
this.size.y=b
},repos:function(b,c){
this.pos.x=b;
this.pos.y=c
},draw:function(){
this.parent();
this.terminating||(ig.system.context.save(),ig.system.context.font="12pt urae_nium",ig.system.context.fillStyle="black",ig.system.context.textAlign=
"center",ig.system.context.fillText(this.desc,this.x1,this.y1),ig.system.context.restore())
}
})
});
ig.baked=!0;

ig.module("game.entities.gameplay.goal").requires("impact.entity").defines(function(){
EntityGoal=ig.Entity.extend({
gravityFactor:0,type:ig.Entity.TYPE.B,zIndex:99,size:{
x:265,y:96
},goalAnimSheet1:new ig.AnimationSheet("media/graphics/game/gameplay/1_goal.png",265,96),goalAnimSheet2:new ig.AnimationSheet("media/graphics/game/gameplay/2_goal.png",214,89),goalAnimSheet3:new ig.AnimationSheet("media/graphics/game/gameplay/3_goal.png",214,89),goalFlashAnimSheet1:new ig.AnimationSheet("media/graphics/game/gameplay/1_goal_flash_3x13.png",
270,102),goalFlashAnimSheet2:new ig.AnimationSheet("media/graphics/game/gameplay/2_goal_flash_4x10.png",215,90),goalFlashAnimSheet3:new ig.AnimationSheet("media/graphics/game/gameplay/3_goal_flash_4x10.png",215,90),hitboxes:[],poleboxes:[],missboxes:[],init:function(b,c,d){
this.parent(b,c,d);
this.goalType=d.goalType;
this.anims.goal1=new ig.Animation(this.goalAnimSheet1,0.1,[0]);
this.anims.goal2=new ig.Animation(this.goalAnimSheet2,0.1,[0]);
this.anims.goal3=new ig.Animation(this.goalAnimSheet3,0.1,
[0]);
this.anims.goalFlash1=new ig.Animation(this.goalFlashAnimSheet1,0.04,[0,1,2,3,4,5,6,7,8,9,10,11,12,13,14,15,16,17,18,19,20,21,22,23,24,25,26,27,28,29,30,31,32,33,34,35,36]);
this.anims.goalFlash2=new ig.Animation(this.goalFlashAnimSheet2,0.04,[0,1,2,3,4,5,6,7,8,9,10,11,12,13,14,15,16,17,18,19,20,21,22,23,24,25,26,27,28,29,30,31,32,33,34,35,36]);
this.anims.goalFlash3=new ig.Animation(this.goalFlashAnimSheet3,0.04,[0,1,2,3,4,5,6,7,8,9,10,11,12,13,14,15,16,17,18,19,20,21,22,23,24,25,26,27,28,29,
30,31,32,33,34,35,36]);
this.anims.goalFlash1_2=new ig.Animation(this.goalFlashAnimSheet1,0.04,[36,35,34,33,32,31,30,29,28,27,26,25,24,23,22,21,20,19,18,17,16,15,14,13,12,11,10,9,8,7,6,5,4,3,2,1,0]);
this.anims.goalFlash2_2=new ig.Animation(this.goalFlashAnimSheet2,0.04,[36,35,34,33,32,31,30,29,28,27,26,25,24,23,22,21,20,19,18,17,16,15,14,13,12,11,10,9,8,7,6,5,4,3,2,1,0]);
this.anims.goalFlash3_2=new ig.Animation(this.goalFlashAnimSheet3,0.04,[36,35,34,33,32,31,30,29,28,27,26,25,24,23,22,21,20,19,18,
17,16,15,14,13,12,11,10,9,8,7,6,5,4,3,2,1,0]);
this.anims.goalFlash1_3=new ig.Animation(this.goalFlashAnimSheet1,0.04,[0,1,2,3,4,5,6,7,8,9,10,11,12,13,14,15,16,17,18,17,16,15,14,13,12,11,10,9,8,7,6,5,4,3,2,1]);
this.anims.goalFlash2_3=new ig.Animation(this.goalFlashAnimSheet2,0.04,[0,1,2,3,4,5,6,7,8,9,10,11,12,13,14,15,16,17,18,17,16,15,14,13,12,11,10,9,8,7,6,5,4,3,2,1]);
this.anims.goalFlash3_3=new ig.Animation(this.goalFlashAnimSheet3,0.04,[0,1,2,3,4,5,6,7,8,9,10,11,12,13,14,15,16,17,18,17,16,15,14,
13,12,11,10,9,8,7,6,5,4,3,2,1]);
d=ig.game.spawnEntity(EntityHitbox,b,c);
var e=ig.game.spawnEntity(EntityHitbox,b,c),g=ig.game.spawnEntity(EntityHitbox,b,c);
this.hitboxes.push(d);
this.hitboxes.push(e);
this.hitboxes.push(g);
for(d=0;
d<this.hitboxes.length;
d++)this.hitboxes[d].check=2>d?function(b){
b.stopped||(ig.soundHandler.sfxPlayer.play("select"),b.stopped=!0,b.scored=!0,this.hit=b.targetScored=!0)
}:function(b){
b.stopped||(b.stopped=!0,b.scored=!0)
};
this.target1=ig.game.spawnEntity(EntityTarget,b,
c);
this.target2=ig.game.spawnEntity(EntityTarget,b,c);
d=ig.game.spawnEntity(EntityHitbox,b,c);
e=ig.game.spawnEntity(EntityHitbox,b,c);
g=ig.game.spawnEntity(EntityHitbox,b,c);
this.poleboxes.push(d);
this.poleboxes.push(e);
this.poleboxes.push(g);
for(d=0;
d<this.poleboxes.length;
d++)this.poleboxes[d].check=function(b){
b.stopped||(ig.soundHandler.sfxPlayer.play("ballhit"),b.stopped=!0,b.goalBlocked=!0)
};
d=ig.game.spawnEntity(EntityHitbox,b,c);
b=ig.game.spawnEntity(EntityHitbox,b,c);
this.missboxes.push(d);

this.missboxes.push(b);
for(d=0;
d<this.missboxes.length;
d++)this.missboxes[d].check=function(b){
b.stopped||(b.stopped=!0,b.offscreen=!0)
};
this.initValue(this.goalType)
},initValue:function(b){
this.goalType=b;
switch(this.goalType){
case 0:this.currentAnim=this.anims.goal1;
this.size.x=this.currentAnim.sheet.width;
this.size.y=this.currentAnim.sheet.height;
this.pos.x=188;
this.pos.y=210;
this.hitboxes[0].resize(40,10);
this.hitboxes[1].resize(40,10);
this.hitboxes[2].resize(0.9*this.currentAnim.sheet.width,
10+ig.game.randomInt(0,50));
this.hitboxes[0].repos(this.pos.x+0.03*this.size.x,this.pos.y+0.85*this.size.y);
this.hitboxes[1].repos(this.pos.x+this.size.x-this.hitboxes[1].size.x-0.03*this.size.x,this.pos.y+0.85*this.size.y);
this.hitboxes[2].repos(this.pos.x+0.05*this.size.x,this.pos.y+0.1*this.size.y);
this.poleboxes[0].resize(5,this.currentAnim.sheet.height);
this.poleboxes[1].resize(5,this.currentAnim.sheet.height);
this.poleboxes[2].resize(this.currentAnim.sheet.width,10);
this.poleboxes[0].repos(this.pos.x,
this.pos.y);
this.poleboxes[1].repos(this.pos.x+this.currentAnim.sheet.width-10,this.pos.y);
this.poleboxes[2].repos(this.pos.x,this.pos.y);
this.missboxes[0].resize(this.pos.x,ig.game.randomInt(10,this.currentAnim.sheet.height/2));
this.missboxes[1].resize(ig.system.width-this.pos.x-this.currentAnim.sheet.width,ig.game.randomInt(10,this.currentAnim.sheet.height/2));
this.missboxes[0].repos(0,this.pos.y+this.currentAnim.sheet.height/2-10);
this.missboxes[1].repos(this.pos.x+this.currentAnim.sheet.width,
this.pos.y+this.currentAnim.sheet.height/2-10);
break;
case 1:this.currentAnim=this.anims.goal2;
this.size.x=this.currentAnim.sheet.width;
this.size.y=this.currentAnim.sheet.height;
this.pos.x=223;
this.pos.y=206;
this.hitboxes[0].resize(40,10);
this.hitboxes[1].resize(40,10);
this.hitboxes[2].resize(0.75*this.currentAnim.sheet.width,10+ig.game.randomInt(0,50));
this.hitboxes[0].repos(this.pos.x+0.17*this.size.x,this.pos.y+0.75*this.size.y);
this.hitboxes[1].repos(this.pos.x+this.size.x-this.hitboxes[1].size.x-
0.03*this.size.x,this.pos.y+0.82*this.size.y);
this.hitboxes[2].repos(this.pos.x+0.2*this.size.x,this.pos.y+0.1*this.size.y);
this.poleboxes[0].resize(5,this.currentAnim.sheet.height);
this.poleboxes[1].resize(5,this.currentAnim.sheet.height);
this.poleboxes[2].resize(0.87*this.currentAnim.sheet.width,10);
this.poleboxes[0].repos(1.13*this.pos.x,this.pos.y);
this.poleboxes[1].repos(this.pos.x+this.currentAnim.sheet.width-10,this.pos.y);
this.poleboxes[2].repos(1.13*this.pos.x,this.pos.y);
this.missboxes[0].resize(this.poleboxes[0].pos.x,
ig.game.randomInt(10,this.currentAnim.sheet.height/2));
this.missboxes[1].resize(ig.system.width-this.pos.x-this.currentAnim.sheet.width,ig.game.randomInt(10,this.currentAnim.sheet.height/2));
this.missboxes[0].repos(0,this.pos.y+this.currentAnim.sheet.height/2-10);
this.missboxes[1].repos(this.pos.x+this.currentAnim.sheet.width,this.pos.y+this.currentAnim.sheet.height/2-10);
break;
case 2:this.currentAnim=this.anims.goal3,this.size.x=this.currentAnim.sheet.width,this.size.y=this.currentAnim.sheet.height,
this.pos.x=203,this.pos.y=214,this.hitboxes[0].resize(40,10),this.hitboxes[1].resize(40,10),this.hitboxes[2].resize(0.78*this.currentAnim.sheet.width,10+ig.game.randomInt(0,50)),this.hitboxes[0].repos(this.pos.x+0.03*this.size.x,this.pos.y+0.8*this.size.y),this.hitboxes[1].repos(this.pos.x+this.size.x-this.hitboxes[1].size.x-0.15*this.size.x,this.pos.y+0.7*this.size.y),this.hitboxes[2].repos(this.pos.x+0.05*this.size.x,this.pos.y+0.1*this.size.y),this.poleboxes[0].resize(5,this.currentAnim.sheet.height),
this.poleboxes[1].resize(5,this.currentAnim.sheet.height),this.poleboxes[2].resize(0.9*this.currentAnim.sheet.width-10,10),this.poleboxes[0].repos(this.pos.x,this.pos.y),this.poleboxes[1].repos(this.pos.x+0.9*this.currentAnim.sheet.width-10,this.pos.y),this.poleboxes[2].repos(this.pos.x,this.pos.y),this.missboxes[0].resize(this.pos.x,ig.game.randomInt(10,this.currentAnim.sheet.height/2)),this.missboxes[1].resize(ig.system.width-this.pos.x-0.9*this.currentAnim.sheet.width+5,ig.game.randomInt(10,this.currentAnim.sheet.height/
2)),this.missboxes[0].repos(0,this.pos.y+this.currentAnim.sheet.height/2-10),this.missboxes[1].repos(this.pos.x+0.9*this.currentAnim.sheet.width-5,this.pos.y+this.currentAnim.sheet.height/2-10)
}this.target1.initValue();
this.target1.setScale(0.2,0.2);
this.target1.pos.x=this.hitboxes[0].pos.x;
this.target1.pos.y=this.hitboxes[0].pos.y-this.target1.size.y/2;
this.target2.initValue();
this.target2.setScale(0.2,0.2);
this.target2.pos.x=this.hitboxes[1].pos.x;
this.target2.pos.y=this.hitboxes[1].pos.y-this.target2.size.y/
2;
this.hitboxes[0].hit=!1;
this.hitboxes[1].hit=!1
},oriPos:function(){
switch(this.goalType){
case 0:this.pos.x=188;
this.pos.y=210;
break;
case 1:this.pos.x=223;
this.pos.y=206;
break;
case 2:this.pos.x=203,this.pos.y=214
}
},update:function(){
ig.global.wm||this.parent()
},ready:function(){

},draw:function(){
this.parent()
},goalHitzoneRandom:function(){
this.hitboxes[2].resizeY(10+ig.game.randomInt(10,50));
this.missboxes[0].resizeY(ig.game.randomInt(10,this.currentAnim.sheet.height/2));
this.missboxes[1].resizeY(ig.game.randomInt(10,
this.currentAnim.sheet.height/2))
},quakeAndFlash:function(b){
var c,d,e=ig.game.randomInt(0,2);
switch(this.goalType){
case 0:b&&(0==e?this.currentAnim=this.anims.goalFlash1.rewind():1==e?this.currentAnim=this.anims.goalFlash1_2.rewind():2==e&&(this.currentAnim=this.anims.goalFlash1_3.rewind()));
c=188;
d=210;
break;
case 1:b&&(0==e?this.currentAnim=this.anims.goalFlash2.rewind():1==e?this.currentAnim=this.anims.goalFlash2_2.rewind():2==e&&(this.currentAnim=this.anims.goalFlash2_3.rewind()));
c=223;
d=206;

break;
case 2:b&&(0==e?this.currentAnim=this.anims.goalFlash3.rewind():1==e?this.currentAnim=this.anims.goalFlash3_2.rewind():2==e&&(this.currentAnim=this.anims.goalFlash3_3.rewind())),c=203,d=214
}this.pos.x=c+ig.game.randomInt(0,1);
this.pos.y=d+ig.game.randomInt(-1,1)
}
})
});
ig.baked=!0;

ig.module("game.entities.gameplay.ball").requires("impact.entity").defines(function(){
EntityBall=ig.Entity.extend({
type:ig.Entity.TYPE.A,zIndex:999,size:{
x:1,y:1
},offset:{
x:52,y:52
},ball1AnimSheet:new ig.AnimationSheet("media/graphics/game/shared/ball_1.png",105,105),ball2AnimSheet:new ig.AnimationSheet("media/graphics/game/shared/ball_2.png",105,105),ball3AnimSheet:new ig.AnimationSheet("media/graphics/game/gameplay/anim_ball_3_7x2.png",140,115),ball4AnimSheet:new ig.AnimationSheet("media/graphics/game/gameplay/anim_ball_4_7x1.png",
129,128),ball5AnimSheet:new ig.AnimationSheet("media/graphics/game/gameplay/ball_5.png",146,106),anglex:"",launched:!1,desiredVel:500,distanceScale:{
x:1,y:1
},minDistanceScale:0.1,maxDistanceScale:8,shrinkRate:0.04,stopped:!1,scored:!1,scoredOnce:!1,offscreen:!1,bounceBack:!1,initX:0,initY:0,ballPool:["default","brown","cyclone","lightning","flaming"],flame:null,randRotate:0,minAngleRange:-2.627,maxAngleRange:-0.403,init:function(b,c,d){
ig.global.wm||(this.anims.ballDefault=new ig.Animation(this.ball1AnimSheet,
0.1,[0]),this.anims.ballBrown=new ig.Animation(this.ball2AnimSheet,0.1,[0]),this.anims.ballCyclone=new ig.Animation(this.ball3AnimSheet,0.075,[0,1,2,3,4,5,6,7]),this.anims.ballLightning=new ig.Animation(this.ball4AnimSheet,0.05,[2,2,2,2,2,2,2,2,2,2,2,2,2,2,2,2,2,2,2,2,2,2,0,1,4,5]),this.anims.ballFire=new ig.Animation(this.ball5AnimSheet,0.1,[0]),this.ballChange(ig.game.getSetting("penaltyKickBalltype")),this.offset.x=1*this.currentAnim.sheet.width/2,this.offset.y=1*this.currentAnim.sheet.height/
2,this.initX=b,this.initY=c,this.parent(b,c,d))
},randomBall:function(){
this.ballChange(this.ballPool[ig.game.randomInt(0,4)])
},ballChange:function(b){
"flaming"!=b&&this.flame&&(this.flame.kill(),this.flame=null);
switch(b){
case "default":this.currentAnim=this.anims.ballDefault;
break;
case "brown":this.currentAnim=this.anims.ballBrown;
break;
case "cyclone":this.currentAnim=this.anims.ballCyclone;
break;
case "lightning":this.currentAnim=this.anims.ballLightning;
break;
case "flaming":this.currentAnim=this.anims.ballFire;

this.flame||(this.flame=ig.game.spawnEntity(EntityFlame,this.pos.x,this.pos.y));
break;
default:this.currentAnim=this.anims.ballDefault,b="default"
}ig.game.getSetting("penaltyKickBalltype",b)
},nextBall:function(){
var b=this.ballPool.indexOf(ig.game.getSetting("penaltyKickBalltype"))+1;
b>this.ballPool.length-1&&(b=0);
this.ballChange(this.ballPool[b])
},initValue:function(){
this.type=ig.Entity.TYPE.A;
this.zIndex=999;
this.size.x=1;
this.size.y=1;
this.offset.x=1*this.currentAnim.sheet.width/2;
this.offset.y=
1*this.currentAnim.sheet.height/2;
this.anglex="";
this.launched=!1;
this.desiredVel=500;
this.distanceScale.x=1;
this.distanceScale.y=1;
this.minDistanceScale=0.1;
this.shrinkRate=0.04;
this.offscreen=this.scoredOnce=this.targetScored=this.scored=this.stopped=!1;
this.pos.x=this.initX;
this.pos.y=this.initY;
this.bounceBack=this.oncePerRound=this.defenderBlocked=this.goalBlocked=this.blocked=!1;
this.randRotate=ig.game.randomInt(0,1);
"flaming"==ig.game.getSetting("penaltyKickBalltype")?(this.flameShadow(),this.flame.zIndex=
998,this.flame.currentAnim.alpha=1):"cyclone"==ig.game.getSetting("penaltyKickBalltype")&&(this.currentAnim.alpha=1,this.currentAnim=this.anims.ballCyclone);
this.maxVel.x=this.vel.x=this.accel.x=0;
this.maxVel.y=this.vel.y=this.accel.y=0;
this.currentAnim.angle=0;
this.currentAnim.alpha=1
},update:function(){
if(!ig.global.wm){
if(""!=this.anglex&&!this.launched){
var b=100*((this.anglex-this.minAngleRange)/(this.maxAngleRange-this.minAngleRange));
switch(this.field){
case 0:if(10<b&&30>=b||70<b&&90>=b)this.desiredVel=
500,this.shrinkRate=0.039,this.minDistanceScale=0.1;
if(30<b&&45>=b||55<b&&70>=b)this.desiredVel=500,this.shrinkRate=0.04,this.minDistanceScale=0.1;
else if(45<b&&55>=b)this.desiredVel=500,this.shrinkRate=0.042,this.minDistanceScale=0.1;
else if(0<=b&&10>=b||90<b&&100>=b)this.desiredVel=500,this.shrinkRate=0.03,this.minDistanceScale=0.1;
break;
case 1:0<=b&&10>=b?(this.desiredVel=600,this.shrinkRate=0.025,this.minDistanceScale=0.1):10<b&&30>=b?(this.desiredVel=500,this.shrinkRate=0.038,this.minDistanceScale=
0.1):30<b&&70>=b?(this.desiredVel=500,this.shrinkRate=0.041,this.minDistanceScale=0.1):70<b&&80>=b?(this.desiredVel=500,this.shrinkRate=0.036,this.minDistanceScale=0.1):80<b&&100>=b&&(this.desiredVel=500,this.shrinkRate=0.03,this.minDistanceScale=0.055);
break;
case 2:0<=b&&10>=b?(this.desiredVel=500,this.shrinkRate=0.03,this.minDistanceScale=0.055):10<b&&20>=b?(this.desiredVel=500,this.shrinkRate=0.037,this.minDistanceScale=0.1):20<b&&30>=b?(this.desiredVel=500,this.shrinkRate=0.04,this.minDistanceScale=
0.1):30<b&&70>=b?(this.desiredVel=500,this.shrinkRate=0.042,this.minDistanceScale=0.1):70<b&&80>=b?(this.desiredVel=500,this.shrinkRate=0.038,this.minDistanceScale=0.1):80<b&&100>=b&&(this.desiredVel=600,this.shrinkRate=0.035,this.minDistanceScale=0.1)
}var b=Math.sin(this.anglex)*this.desiredVel,c=Math.cos(this.anglex)*this.desiredVel;
this.maxVel.x=this.vel.x=this.accel.x=c;
this.maxVel.y=this.vel.y=this.accel.y=b;
this.travelTimer=new ig.Timer;
this.launched=!0
}this.launched&&!this.stopped&&(this.currentAnim.angle=
this.randRotate?this.currentAnim.angle-3*Math.PI*this.travelTimer.delta():this.currentAnim.angle+3*Math.PI*this.travelTimer.delta());
this.launched&&this.distanceScale.x>this.minDistanceScale&&!this.stopped&&(this.distanceScale.x-=this.shrinkRate,this.distanceScale.y-=this.shrinkRate,this.setScale(ig.game.valMin(this.distanceScale.x,this.minDistanceScale),ig.game.valMin(this.distanceScale.y,this.minDistanceScale)),"flaming"==ig.game.getSetting("penaltyKickBalltype")&&this.flame.setScale(ig.game.valMin(this.distanceScale.x,
this.minDistanceScale),ig.game.valMin(this.distanceScale.y,this.minDistanceScale)),this.offset.x=this.currentAnim.sheet.width*ig.game.valMin(this.distanceScale.x,this.minDistanceScale)/2,this.offset.y=this.currentAnim.sheet.height*ig.game.valMin(this.distanceScale.y,this.minDistanceScale)/2);
if(0>this.pos.x||0>this.pos.y||this.pos.x>ig.system.width||this.pos.y>ig.system.height)this.offscreen=this.stopped=!0;
if(this.stopped&&(this.maxVel.x=this.vel.x=this.accel.x=0.9*Math.cos(this.anglex),this.maxVel.y=
this.vel.y=this.accel.y=0.9*Math.sin(this.anglex),this.currentAnim.angle=this.randRotate?this.currentAnim.angle-Math.PI/20*ig.system.tick:this.currentAnim.angle+Math.PI/20*ig.system.tick,!this.scoredOnce&&"cyclone"==ig.game.getSetting("penaltyKickBalltype")&&(this.currentAnim=this.anims.ballDefault),this.bounceBack)){
if(this.defenderBlocked)this.maxVel.x=this.vel.x=this.accel.x=1300*Math.cos(this.anglex),this.maxVel.y=this.vel.y=this.accel.y=1300*Math.sin(this.anglex);
else if(this.blocked||this.goalBlocked)this.maxVel.x=
this.vel.x=this.accel.x=130*Math.cos(this.anglex),this.maxVel.y=this.vel.y=this.accel.y=130*Math.sin(this.anglex);
this.distanceScale.x+=0.25;
this.distanceScale.y+=0.25;
this.setScale(ig.game.valMax(this.distanceScale.x,this.maxDistanceScale),ig.game.valMax(this.distanceScale.y,this.maxDistanceScale));
this.maxDistanceScale<=this.distanceScale.x&&(this.currentAnim.alpha=0);
"flaming"==ig.game.getSetting("penaltyKickBalltype")&&(this.flame.setScale(ig.game.valMax(this.distanceScale.x,this.maxDistanceScale),
ig.game.valMax(this.distanceScale.y,this.maxDistanceScale)),this.maxDistanceScale==this.distanceScale.x&&(this.flame.currentAnim.alpha=0))
}this.stopped&&!this.oncePerRound&&(this.scored&&!this.scoredOnce?(this.zIndex=990,"flaming"==ig.game.getSetting("penaltyKickBalltype")&&(this.flame.zIndex=989),ig.game.sortEntitiesDeferred(),ig.game.currentScore+=1,ig.game.setHighscore("penaltyKickHighscore",ig.game.currentScore),this.scoredOnce=!0):this.offscreen||this.goalBlocked?(this.zIndex=990,"flaming"==
ig.game.getSetting("penaltyKickBalltype")&&(this.flame.zIndex=989),ig.game.sortEntitiesDeferred(),ig.game.ballHP-=1,this.goalBlocked&&(this.bounceBack=!0)):this.blocked?(this.zIndex=996,"flaming"==ig.game.getSetting("penaltyKickBalltype")&&(this.flame.zIndex=995),ig.game.sortEntitiesDeferred(),ig.game.ballHP-=1,this.bounceBack=!0):this.defenderBlocked&&(this.zIndex=999,"flaming"==ig.game.getSetting("penaltyKickBalltype")&&(this.flame.zIndex=998),ig.game.sortEntitiesDeferred(),ig.game.ballHP-=1,this.bounceBack=
!0),this.bounceBack&&(this.zIndex=999,"flaming"==ig.game.getSetting("penaltyKickBalltype")&&(this.flame.zIndex=998)),this.oncePerRound=!0);
"flaming"==ig.game.getSetting("penaltyKickBalltype")&&this.flameShadow();
this.parent()
}
},flameShadow:function(){
this.flame.pos.x=this.pos.x-0.1*this.currentAnim.sheet.width*this.distanceScale.x;
this.flame.pos.y=this.pos.y-2*this.currentAnim.sheet.height*this.distanceScale.y;
this.flame.offset.x=this.offset.x
},ready:function(){

},draw:function(){
this.parent()
}
})
});

ig.baked=!0;

ig.module("game.entities.gameplay.keeper").requires("impact.entity").defines(function(){
EntityKeeper=ig.Entity.extend({
checkAgainst:ig.Entity.TYPE.A,zIndex:994,size:{
x:51,y:88
},offset:{
x:25.5,y:0
},diveLeftAnimSheet:new ig.AnimationSheet("media/graphics/game/gameplay/keeper_dive_left.png",115,79),diveRightAnimSheet:new ig.AnimationSheet("media/graphics/game/gameplay/keeper_dive_right.png",117,86),moveLeftAnimSheet:new ig.AnimationSheet("media/graphics/game/gameplay/anim_keeper_move_left_15x1.png",58,
93),moveRightAnimSheet:new ig.AnimationSheet("media/graphics/game/gameplay/anim_keeper_move_right_15x1.png",57,93),ballLaunched:!1,hitbox:null,initX:0,initY:0,movement:0,movementDive:0,moveSpeed:10,diveSpeed:130,blocked:!1,saving:!1,roundEnd:!1,init:function(b,c,d){
this.anims.idle=new ig.Animation(this.moveLeftAnimSheet,0.2,[0]);
this.anims.diveLeft=new ig.Animation(this.diveLeftAnimSheet,0.45,[0],!0);
this.anims.diveRight=new ig.Animation(this.diveRightAnimSheet,0.45,[0],!0);
this.anims.moveLeft=new ig.Animation(this.moveLeftAnimSheet,
0.12,[0,1,2,3,4,5,6,7,8,9,10,11,12,13,14],!0);
this.anims.moveRight=new ig.Animation(this.moveRightAnimSheet,0.12,[0,1,2,3,4,5,6,7,8,9,10,11,12,13,14],!0);
this.setIdleAnim();
this.initX=b;
this.initY=c;
this.parent(b,c,d)
},initValue:function(){
this.setIdleAnim();
this.pos.x=this.initX;
this.pos.y=this.initY;
this.offset.x=25.5;
this.offset.y=0;
this.zIndex=994;
this.ballLaunched=!1;
this.movementDive=this.movement=0;
this.moveSpeed=10;
this.diveSpeed=180;
this.roundEnd=this.saving=this.blocked=!1;
this.keeperWander()
},
update:function(){
ig.global.wm||(this.ballLaunched?this.blocked||this.keeperSaveAttempt():this.currentAnim.loopCount&&this.keeperWander(),this.maxVel.x=this.vel.x=this.accel.x=this.movement,this.maxVel.y=this.vel.y=this.accel.y=this.movementDive,this.parent())
},keeperWander:function(){
var b=ig.game.randomInt(0,5);
0==b?(this.setMoveLeftAnim(),this.movement=-this.moveSpeed):1==b?(this.setMoveRightAnim(),this.movement=this.moveSpeed):280>=this.pos.x?(this.setMoveRightAnim(),this.movement=this.moveSpeed):
335<=this.pos.x?(this.setMoveLeftAnim(),this.movement=-this.moveSpeed):(this.setIdleAnim(),this.movement=0)
},keeperSaveAttempt:function(){
if(!this.saving){
this.ballOnLeftSide=-1.6>=this.anglex&&-2.627<=this.anglex?1:0;
this.keeperOnLeftSide=0<=this.pos.x&&320>=this.pos.x?1:0;
if(this.ballOnLeftSide!=this.keeperOnLeftSide)if(this.keeperOnLeftSide)if(0!==this.movement)0>this.movement?ig.game.randomInt(0,15-ig.game.valMax(Math.floor(ig.game.currentScore/20),10))?this.diveRight():this.diveLeft():ig.game.randomInt(0,
50+ig.game.currentScore)?this.diveRight():this.diveLeft();
else{
var b=ig.game.randomInt(0,50+ig.game.currentScore);
0<=b&&10>=b?this.standStill():11<=b&&25>=b?this.diveLeft():this.diveRight()
}else 0!==this.movement?0>this.movement?ig.game.randomInt(0,15-ig.game.valMax(Math.floor(ig.game.currentScore/20),10))?this.diveLeft():this.diveRight():ig.game.randomInt(0,50+ig.game.currentScore)?this.diveLeft():this.diveRight():(b=ig.game.randomInt(0,50+ig.game.currentScore),0<=b&&10>=b?this.standStill():11<=
b&&25>=b?this.diveRight():this.diveLeft());
else this.keeperOnLeftSide?0!==this.movement?0>this.movement?ig.game.randomInt(0,15-ig.game.valMax(Math.floor(ig.game.currentScore/20),10))?this.diveRight():this.diveLeft():ig.game.randomInt(0,50+ig.game.currentScore)?this.diveRight():this.diveLeft():(b=ig.game.randomInt(0,50+ig.game.currentScore),0<=b&&10>=b?this.diveRight():11<=b&&25>=b?this.diveLeft():this.standStill()):0!==this.movement?0>this.movement?ig.game.randomInt(0,15-ig.game.valMax(Math.floor(ig.game.currentScore/
20),10))?this.diveLeft():this.diveRight():ig.game.randomInt(0,50+ig.game.currentScore)?this.diveRight():this.diveLeft():(b=ig.game.randomInt(0,50+ig.game.currentScore),0<=b&&10>=b?this.diveRight():11<=b&&25>=b?this.diveLeft():this.standStill());
this.saving=!0
}this.saving&&this.currentAnim.loopCount&&!this.roundEnd&&(this.setIdleAnim(),this.movementDive=this.movement=0,this.pos.y=this.initY)
},standStill:function(){
this.setIdleAnim();
this.movementDive=this.movement=0
},diveLeft:function(){
this.setDiveLeftAnim();

this.movement=-this.diveSpeed;
this.movementDive=-(0.05*this.diveSpeed+ig.game.randomInt(0,60))
},diveRight:function(){
this.setDiveRightAnim();
this.movement=this.diveSpeed;
this.movementDive=-(0.05*this.diveSpeed+ig.game.randomInt(0,60))
},setIdleAnim:function(){
var b=this.moveLeftAnimSheet.width*this.scale.x,c=this.moveLeftAnimSheet.height*this.scale.y;
this.currentAnim=this.anims.idle.rewind();
this.size.x=b/2;
this.size.y=c/2;
this.offset.x=b/4;
this.offset.y=0
},setDiveLeftAnim:function(){
var b=this.diveLeftAnimSheet.width*
this.scale.x,c=this.diveLeftAnimSheet.height*this.scale.y;
this.currentAnim=this.anims.diveLeft.rewind();
this.size.x=b/2;
this.size.y=c/2;
this.offset.x=b/4;
this.offset.y=c/8
},setDiveRightAnim:function(){
var b=this.diveRightAnimSheet.width*this.scale.x,c=this.diveRightAnimSheet.height*this.scale.y;
this.currentAnim=this.anims.diveRight.rewind();
this.size.x=b/2;
this.size.y=c/2;
this.offset.x=b/4;
this.offset.y=c/8
},setMoveLeftAnim:function(){
var b=this.moveLeftAnimSheet.width*this.scale.x,c=this.moveLeftAnimSheet.height*
this.scale.y;
this.currentAnim=this.anims.moveLeft.rewind();
this.size.x=b/2;
this.size.y=c/2;
this.offset.x=b/4;
this.offset.y=0
},setMoveRightAnim:function(){
var b=this.moveRightAnimSheet.width*this.scale.x,c=this.moveRightAnimSheet.height*this.scale.y;
this.currentAnim=this.anims.moveRight.rewind();
this.size.x=b/2;
this.size.y=c/2;
this.offset.x=b/4;
this.offset.y=0
},ready:function(){

},slomo:function(){
this.movement=0>this.movement?-5:0<this.movement?5:0;
this.movementDive=0
},check:function(b){
b.stopped||
(ig.soundHandler.sfxPlayer.play("ballhit"),b.stopped=!0,this.blocked=b.blocked=!0)
},draw:function(){
this.parent()
}
})
});
ig.baked=!0;

ig.module("game.entities.gameplay.defender").requires("impact.entity").defines(function(){
EntityDefender=ig.Entity.extend({
zIndex:997,size:{
x:74,y:50
},offset:{
x:0,y:60
},checkAgainst:ig.Entity.TYPE.A,defender1AnimSheet:new ig.AnimationSheet("media/graphics/game/gameplay/defender_1.png",95,240),defender2AnimSheet:new ig.AnimationSheet("media/graphics/game/gameplay/defender_2.png",74,240),defender3AnimSheet:new ig.AnimationSheet("media/graphics/game/gameplay/defender_3.png",92,240),imgShadow:new ig.Image("media/graphics/game/gameplay/shadow.png"),
movement:0,moveSpeed:20,currentScale:0.575,init:function(b,c,d){
this.anims.defender1Skin=new ig.Animation(this.defender1AnimSheet,0.1,[0]);
this.anims.defender2Skin=new ig.Animation(this.defender2AnimSheet,0.1,[0]);
this.anims.defender3Skin=new ig.Animation(this.defender3AnimSheet,0.1,[0]);
this.changeDefenderSkin(ig.game.randomInt(1,3));
this.actionTimer=new ig.Timer(2+ig.game.randomInt(0,1));
this.parent(b,c,d)
},changeDefenderSkin:function(b){
this.defenderType=b;
switch(b){
case 1:this.currentAnim=this.anims.defender1Skin;

break;
case 2:this.currentAnim=this.anims.defender2Skin;
break;
case 3:this.currentAnim=this.anims.defender3Skin
}this.currentAnim.flip.x=ig.game.randomInt(0,1)?!0:!1
},defenderWander:function(){
ig.game.randomInt(0,1);
if(200<this.pos.x&&400>this.pos.x){
var b=ig.game.randomInt(0,2);
this.movement=0==b?this.moveSpeed*ig.game.randomInt(1,3):1==b?-(this.moveSpeed*ig.game.randomInt(1,3)):0
}else 200>=this.pos.x?this.movement=this.moveSpeed*ig.game.randomInt(1,3):400<=this.pos.x&&(this.movement=-(this.moveSpeed*
ig.game.randomInt(1,3)))
},randomMoveSpeed:function(){
this.moveSpeed=5*ig.game.randomInt(0,4)
},slomo:function(){
this.movement=0>this.movement?-5:0<this.movement?5:0
},update:function(){
ig.global.wm||(0<=this.actionTimer.delta()&&(this.defenderWander(),this.actionTimer.set(2+ig.game.randomInt(0,1))),this.maxVel.x=this.vel.x=this.accel.x=this.movement,this.parent())
},ready:function(){

},check:function(b){
b.stopped||(ig.soundHandler.sfxPlayer.play("ballhit"),b.stopped=!0,b.defenderBlocked=!0)
},draw:function(){
this.parent();

var b=ya=0;
2==this.defenderType&&(b=-10);
this.imgShadow.draw(this.pos.x-this.size.x/2+b,this.pos.y+90)
}
})
});
ig.baked=!0;

ig.module("game.entities.gameplay.hitbox").requires("impact.entity").defines(function(){
EntityHitbox=ig.Entity.extend({
checkAgainst:ig.Entity.TYPE.A,zIndex:998,size:{
x:1,y:1
},init:function(b,c,d){
this.parent(b,c,d)
},update:function(){
ig.global.wm||this.parent()
},check:function(){

},resize:function(b,c){
this.size.x=b;
this.size.y=c
},resizeY:function(b){
this.size.y=b
},repos:function(b,c){
this.pos.x=b;
this.pos.y=c
},draw:function(){
this.parent()
}
})
});
ig.baked=!0;

ig.module("game.entities.gameplay.flame").requires("impact.entity").defines(function(){
EntityFlame=ig.Entity.extend({
zIndex:998,size:{
x:1,y:1
},offset:{
x:0,y:0
},ball5FlameAnimSheet:new ig.AnimationSheet("media/graphics/game/gameplay/flame_6x2.png",165,262),init:function(b,c,d){
ig.global.wm||(this.parent(b,c,d),this.anims.flame=new ig.Animation(this.ball5FlameAnimSheet,0.055,[0,1,2,3,4,5,6,7]),this.currentAnim=this.anims.flame)
},update:function(){
ig.global.wm||this.parent()
},check:function(){

},resize:function(b,
c){
this.size.x=b;
this.size.y=c
},resizeY:function(b){
this.size.y=b
},repos:function(b,c){
this.pos.x=b;
this.pos.y=c
},draw:function(){
this.parent()
}
})
});
ig.baked=!0;

ig.module("game.entities.gameplay.crowd").requires("impact.entity").defines(function(){
EntityCrowd=ig.Entity.extend({
zIndex:2,size:{
x:1,y:1
},offset:{
x:0,y:0
},crowd1AnimSheet:new ig.AnimationSheet("media/graphics/game/gameplay/anim_1_crowd_1x3.png",631,133),crowd2AnimSheet:new ig.AnimationSheet("media/graphics/game/gameplay/anim_2_crowd_1x3.png",631,105),crowd3AnimSheet:new ig.AnimationSheet("media/graphics/game/gameplay/anim_3_crowd_1x3.png",631,105),crowdType:1,init:function(b,c,d){
ig.global.wm||
(this.parent(b,c,d),this.anims.crowd1=new ig.Animation(this.crowd1AnimSheet,0.5,[2]),this.anims.crowd1Cheer=new ig.Animation(this.crowd1AnimSheet,0.35,[2,1,2,1,2,1,2,1,2],!0),this.anims.crowd1Aww=new ig.Animation(this.crowd1AnimSheet,0.55,[2,0],!0),this.anims.crowd2=new ig.Animation(this.crowd2AnimSheet,0.5,[2]),this.anims.crowd2Cheer=new ig.Animation(this.crowd2AnimSheet,0.35,[2,1,2,1,2,1,2,1,2],!0),this.anims.crowd2Aww=new ig.Animation(this.crowd2AnimSheet,0.55,[2,0],!0),this.anims.crowd3=new ig.Animation(this.crowd3AnimSheet,
0.5,[2]),this.anims.crowd3Cheer=new ig.Animation(this.crowd3AnimSheet,0.35,[2,1,2,1,2,1,2,1,2],!0),this.anims.crowd3Aww=new ig.Animation(this.crowd3AnimSheet,0.55,[2,0],!0),this.initValue(d.crowdType))
},update:function(){
ig.global.wm||this.parent()
},check:function(){

},resize:function(b,c){
this.size.x=b;
this.size.y=c
},resizeY:function(b){
this.size.y=b
},repos:function(b,c){
this.pos.x=b;
this.pos.y=c
},draw:function(){
this.parent()
},initValue:function(b){
this.crowdType=b;
switch(this.crowdType){
case 0:this.currentAnim=
this.anims.crowd1;
this.pos.x=7;
this.pos.y=165;
break;
case 1:this.currentAnim=this.anims.crowd2;
this.pos.x=7;
this.pos.y=180;
break;
case 2:this.currentAnim=this.anims.crowd3,this.pos.x=7,this.pos.y=180
}this.size.x=this.currentAnim.sheet.width;
this.size.y=this.currentAnim.sheet.height
},quiet:function(){
switch(this.crowdType){
case 0:this.currentAnim=this.anims.crowd1.rewind();
break;
case 1:this.currentAnim=this.anims.crowd2.rewind();
break;
case 2:this.currentAnim=this.anims.crowd3.rewind();
break;
default:this.currentAnim=
this.anims.crowd1.rewind()
}
},cheer:function(){
switch(this.crowdType){
case 0:this.currentAnim=this.anims.crowd1Cheer.rewind();
break;
case 1:this.currentAnim=this.anims.crowd2Cheer.rewind();
break;
case 2:this.currentAnim=this.anims.crowd3Cheer.rewind();
break;
default:this.currentAnim=this.anims.crowd1Cheer.rewind()
}
},aww:function(){
switch(this.crowdType){
case 0:this.currentAnim=this.anims.crowd1Aww.rewind();
break;
case 1:this.currentAnim=this.anims.crowd2Aww.rewind();
break;
case 2:this.currentAnim=this.anims.crowd3Aww.rewind();

break;
default:this.currentAnim=this.anims.crowd1Aww.rewind()
}
}
})
});
ig.baked=!0;

ig.module("game.entities.gameplay.announcement").requires("impact.entity").defines(function(){
EntityAnnouncement=ig.Entity.extend({
zIndex:1E3,size:{
x:102,y:176
},awesomeAnimSheet:new ig.AnimationSheet("media/graphics/game/gameplay/text_awesome.png",409,101),awwAnimSheet:new ig.AnimationSheet("media/graphics/game/gameplay/text_aww.png",306,102),goalAnimSheet:new ig.AnimationSheet("media/graphics/game/gameplay/text_goal.png",303,114),missedAnimSheet:new ig.AnimationSheet("media/graphics/game/gameplay/text_missed.png",
350,99),tryAgainAnimSheet:new ig.AnimationSheet("media/graphics/game/gameplay/text_try_again.png",434,106),textHeight:0,init:function(b,c,d){
this.textHeight=0.2*ig.system.height;
this.anims.awesome=new ig.Animation(this.awesomeAnimSheet,0.2,[0]);
this.anims.aww=new ig.Animation(this.awwAnimSheet,0.2,[0]);
this.anims.goal=new ig.Animation(this.goalAnimSheet,0.2,[0]);
this.anims.missed=new ig.Animation(this.missedAnimSheet,0.2,[0]);
this.anims.tryAgain=new ig.Animation(this.tryAgainAnimSheet,0.2,[0]);
this.parent(b,
c,d)
},initValue:function(){
this.pos.x=-500;
this.pos.y=100
},update:function(){
ig.global.wm||this.parent()
},announce:function(b){
switch(b){
case "awesome":this.awesome();
break;
case "aww":this.aww();
break;
case "goal":this.goal();
break;
case "missed":this.missed();
break;
case "tryAgain":this.tryAgain();
break;
default:this.awesome()
}var c=ig.system.width/2-this.currentAnim.sheet.width/2,d=this.textHeight-this.currentAnim.sheet.height/2,e=ig.system.width,g=this.textHeight-this.currentAnim.sheet.height/2;
b=
this.tween({
pos:{
x:c,y:d
}
},0.4,{
easing:ig.Tween.Easing.Exponential.EaseOut
});
c=this.tween({
pos:{
x:c+3,y:d
}
},0.55,{
easing:ig.Tween.Easing.Linear.EaseNone
});
e=this.tween({
pos:{
x:e,y:g
}
},0.4,{
easing:ig.Tween.Easing.Exponential.EaseIn
});
b.chain(c);
c.chain(e);
b.start()
},awesome:function(){
this.currentAnim=this.anims.awesome;
this.size.x=this.currentAnim.sheet.width;
this.size.y=this.currentAnim.sheet.height;
this.pos.x=-(this.currentAnim.sheet.width/2);
this.pos.y=this.textHeight-this.currentAnim.sheet.height/
2
},aww:function(){
this.currentAnim=this.anims.aww;
this.size.x=this.currentAnim.sheet.width;
this.size.y=this.currentAnim.sheet.height;
this.pos.x=-(this.currentAnim.sheet.width/2);
this.pos.y=this.textHeight-this.currentAnim.sheet.height/2
},goal:function(){
this.currentAnim=this.anims.goal;
this.size.x=this.currentAnim.sheet.width;
this.size.y=this.currentAnim.sheet.height;
this.pos.x=-(this.currentAnim.sheet.width/2);
this.pos.y=this.textHeight-this.currentAnim.sheet.height/2
},missed:function(){
this.currentAnim=
this.anims.missed;
this.size.x=this.currentAnim.sheet.width;
this.size.y=this.currentAnim.sheet.height;
this.pos.x=-(this.currentAnim.sheet.width/2);
this.pos.y=this.textHeight-this.currentAnim.sheet.height/2
},tryAgain:function(){
this.currentAnim=this.anims.tryAgain;
this.size.x=this.currentAnim.sheet.width;
this.size.y=this.currentAnim.sheet.height;
this.pos.x=-(this.currentAnim.sheet.width/2);
this.pos.y=this.textHeight-this.currentAnim.sheet.height/2
},ready:function(){

},check:function(){

},draw:function(){
this.parent()
}
})
});

ig.baked=!0;

ig.module("game.entities.gameplay.indicator").requires("impact.entity").defines(function(){
EntityIndicator=ig.Entity.extend({
zIndex:998,size:{
x:1,y:1
},offset:{
x:8,y:8
},ballIndicatorAnimSheet:new ig.AnimationSheet("media/graphics/game/gameplay/ui_hp_soccer.png",17,17),currentScale:1,init:function(b,c,d){
this.parent(b,c,d);
ig.global.wm||(this.anims.ball=new ig.Animation(this.ballIndicatorAnimSheet,0.1,[0]),this.currentAnim=this.anims.ball)
},update:function(){
ig.global.wm||this.parent()
},check:function(){

},
resize:function(b,c){
this.size.x=b;
this.size.y=c
},resizeY:function(b){
this.size.y=b
},repos:function(b,c){
this.pos.x=b;
this.pos.y=c
},draw:function(){
this.parent()
}
})
});
ig.baked=!0;

ig.module("game.entities.gameplay.trail").requires("impact.entity").defines(function(){
EntityTrail=ig.Entity.extend({
zIndex:9998,size:{
x:1,y:1
},offset:{
x:2,y:0
},gap:0,init:function(b,c,d){
this.parent(b,c,d);
ig.global.wm||(this.x1=d.x1,this.y1=d.y1,this.x2=d.x2,this.y2=d.y2,this.gap=d.gap,this.currAlpha=1)
},update:function(){
ig.global.wm||(this.gap=ig.game.valMax(this.gap,7),this.currAlpha-=0.06,0>=this.currAlpha&&this.kill(),this.parent())
},check:function(){

},resize:function(b,c){
this.size.x=b;
this.size.y=
c
},resizeY:function(b){
this.size.y=b
},repos:function(b,c){
this.pos.x=b;
this.pos.y=c
},drawLine:function(b){
ig.system.context.save();
ig.system.context.strokeStyle="rgba(255,255,255,"+this.currAlpha+")";
ig.system.context.beginPath();
ig.system.context.moveTo(this.x2+b,this.y2);
ig.system.context.lineTo(this.x1+b,this.y1);
ig.system.context.stroke();
ig.system.context.closePath();
ig.system.context.restore()
},draw:function(){
var b=this.gap;
this.drawLine(2*b);
this.drawLine(2*b+ig.game.randomInt(1,4));
this.drawLine(1*
b);
this.drawLine(ig.game.randomInt(-4,4));
this.drawLine(1*-b);
this.drawLine(2*-b-ig.game.randomInt(1,4));
this.drawLine(2*-b);
this.parent()
}
})
});
ig.baked=!0;

ig.module("game.entities.gameplay.feedback").requires("impact.entity").defines(function(){
EntityFeedback=ig.Entity.extend({
zIndex:1001,size:{
x:1,y:1
},offset:{
x:51,y:45
},score:!1,life:!1,cheer:!1,currAlpha:1,offsetx:-100,quake:!1,fontBorder:6,hitAnimSheet:new ig.AnimationSheet("media/graphics/game/gameplay/hit_effect_9x1.png",102,90),init:function(b,c,d){
this.parent(b,c,d);
if(!ig.global.wm){
this.score=d.score;
this.life=d.life;
this.cheer=d.cheer;
this.aww=d.aww;
this.hit=d.hit;
this.anims.hit=new ig.Animation(this.hitAnimSheet,
0.01,[0,1,2,3,4,5,6,7,8,10],!0);
if(!this.aww||this.hit)this.currentAnim=this.anims.hit;
if(this.score){
this.x1=b+ig.game.randomInt(-10,10)+this.offsetx;
this.y1=c+ig.game.randomInt(-10,10)-20;
this.fontSize1=ig.game.randomInt(30,50);
this.exclamation1=ig.game.randomInt(0,3);
this.angle1=ig.game.randomInt(-15,-10);
this.str1=_STRINGS.Game.pts+"!";
for(d=0;
d<this.exclamation1;
d++)this.str1+="!"
}if(this.life){
this.x2=b+ig.game.randomInt(-10,10)+this.offsetx;
this.y2=c+ig.game.randomInt(-10,10);
this.fontSize2=
ig.game.randomInt(30,50);
this.exclamation2=ig.game.randomInt(0,3);
this.angle2=ig.game.randomInt(25,30);
this.str2=_STRINGS.Game.oneup+"!";
for(d=0;
d<this.exclamation2;
d++)this.str2+="!"
}if(this.cheer||this.aww){
if(this.cheer){
var e=_STRINGS.Game.Positive;
this.fontSize3=ig.game.randomInt(30,50)
}else this.aww&&(e=_STRINGS.Game.Negative,this.fontSize3=ig.game.randomInt(20,30));
this.x3=b+ig.game.randomInt(-30,30)+this.offsetx;
this.y3=c+ig.game.randomInt(-30,30);
this.exclamation3=ig.game.randomInt(0,3);

this.angle3=this.aww?ig.game.randomInt(-10,30):ig.game.randomInt(0,10);
this.str3=e[ig.game.randomInt(0,e.length-1)];
for(d=0;
d<this.exclamation3;
d++)this.str3+="!"
}
}
},update:function(){
ig.global.wm||(this.currAlpha-=0.015,0>=this.currAlpha&&this.kill(),this.x1-=0.035,this.x2-=0.035,this.x3-=0.035,this.parent())
},check:function(){

},resize:function(b,c){
this.size.x=b;
this.size.y=c
},resizeY:function(b){
this.size.y=b
},repos:function(b,c){
this.pos.x=b;
this.pos.y=c
},draw:function(){
if(this.score){
var b=
ig.game.randomInt(0,1),c=ig.game.randomInt(0,1);
this.quake||(b=c=0);
ig.system.context.save();
ig.system.context.rotate(this.angle1*Math.PI/180);
ig.system.context.font=this.fontSize1+"pt obelixproit-cyr";
ig.system.context.fillStyle="rgba(255,255,255,1)";
ig.system.context.strokeStyle="black";
ig.system.context.textAlign="left";
ig.system.context.lineWidth=this.fontBorder;
ig.system.context.strokeText(this.str1,this.x1+b,this.y1+c);
ig.system.context.fillText(this.str1,this.x1+b,this.y1+c);
ig.system.context.restore()
}this.life&&
(b=ig.game.randomInt(0,1),c=ig.game.randomInt(0,1),this.quake||(b=c=0),ig.system.context.save(),ig.system.context.rotate(this.angle2*Math.PI/180),ig.system.context.font=this.fontSize2+"pt obelixproit-cyr",ig.system.context.fillStyle="#FACA17",ig.system.context.strokeStyle="black",ig.system.context.textAlign="left",ig.system.context.lineWidth=this.fontBorder,ig.system.context.strokeText(this.str2,this.x2+b,this.y2+c),ig.system.context.fillText(this.str2,this.x2+b,this.y2+c),ig.system.context.restore());

if(this.cheer||this.aww)b=ig.game.randomInt(0,1),c=ig.game.randomInt(0,1),this.quake||(b=c=0),ig.system.context.save(),ig.system.context.rotate(this.angle3*Math.PI/180),this.cheer?(ig.system.context.font=this.fontSize3+"pt obelixproit-cyr",ig.system.context.lineWidth=this.fontBorder):this.aww&&(ig.system.context.font=this.fontSize3+"pt engcomica",ig.system.context.lineWidth=4),ig.system.context.fillStyle="rgba(255,255,255,1)",ig.system.context.strokeStyle="black",ig.system.context.textAlign="left",
ig.system.context.strokeText(this.str3,this.x3+b,this.y3+c),ig.system.context.fillText(this.str3,this.x3+b,this.y3+c),ig.system.context.restore();
this.parent()
}
})
});
ig.baked=!0;

ig.module("game.entities.gameplay.target").requires("impact.entity").defines(function(){
EntityTarget=ig.Entity.extend({
zIndex:100,size:{
x:247,y:238
},targetAnimSheet:new ig.AnimationSheet("media/graphics/game/gameplay/anim_target_4x2.png",247,238),init:function(b,c,d){
this.parent(b,c,d);
this.anims.target=new ig.Animation(this.targetAnimSheet,0.1,[0]);
this.anims.targetHit=new ig.Animation(this.targetAnimSheet,0.01,[1,2,3,4],!0)
},update:function(){
ig.global.wm||(0<this.currentAnim.alpha&&this.fade&&
(this.currentAnim.alpha=ig.game.valMin(this.currentAnim.alpha-0.0075,0)),this.parent())
},initValue:function(){
this.currentAnim=this.anims.target;
this.currentAnim.alpha=1;
this.fade=!0
},check:function(){

},resize:function(b,c){
this.size.x=b;
this.size.y=c
},resizeY:function(b){
this.size.y=b
},repos:function(b,c){
this.pos.x=b;
this.pos.y=c
},draw:function(){
this.parent()
}
})
});
ig.baked=!0;

ig.module("game.entities.gameplay.confetti").requires("impact.entity").defines(function(){
EntityConfetti=ig.Entity.extend({
size:{
x:0,y:0
},confettiArea:{
x:640,y:480
},particles:[],maxParticles:0,particleLimit:300,W:640,H:480,anglex:0,zIndex:99999,init:function(b,c,d){
this.parent(b,c,d);
this.maxParticles=ig.game.valMax(1*ig.game.currentScore+3,this.particleLimit);
b="255,0,0 255,0,0 255,0,0 0,0,255 0,0,255 0,0,255 255,255,255 255,255,255".split(" ");
d.hp&&b.push("250,202,23");
for(d=0;
d<this.maxParticles;
d++)this.particles.push({
x:Math.random()*
this.W,y:Math.random()*this.H,r:ig.game.randomInt(5,30),d:Math.random()*this.maxParticles+10,color:"rgba("+b[ig.game.randomInt(0,b.length-1)]+", 0.7)",tilt:Math.floor(10*Math.random())-10,tiltAngleIncremental:0.07*Math.random()+0.05,tiltAngle:0
})
},update:function(){
this.anglex+=0.01;
for(var b=0;
b<this.maxParticles;
b++){
var c=this.particles[b];
c.tiltAngle+=c.tiltAngleIncremental;
c.y+=(Math.cos(this.anglex+c.d)+1+c.r/2)/2;
c.x+=Math.sin(this.anglex);
c.tilt=15*Math.sin(c.tiltAngle-b/3);
if(c.x>this.W+
5||-5>c.x||c.y>this.H)this.particles[b]=0<b%5||0==b%2?{
x:Math.random()*this.W,y:-10,r:c.r,d:c.d,color:c.color,tilt:Math.floor(10*Math.random())-10,tiltAngle:c.tiltAngle,tiltAngleIncremental:c.tiltAngleIncremental
}:0<Math.sin(this.anglex)?{
x:-5,y:Math.random()*this.H,r:c.r,d:c.d,color:c.color,tilt:Math.floor(10*Math.random())-10,tiltAngleIncremental:c.tiltAngleIncremental
}:{
x:this.W+5,y:Math.random()*this.H,r:c.r,d:c.d,color:c.color,tilt:Math.floor(10*Math.random())-10,tiltAngleIncremental:c.tiltAngleIncremental
}
}this.parent()
},
draw:function(){
var b=ig.system.context;
b.save();
for(var c=0;
c<this.maxParticles;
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
}
})
});
ig.baked=!0;

ig.module("game.entities.gameplay.btn-stop").requires("impact.entity").defines(function(){
EntityBtnStop=ig.Entity.extend({
zIndex:998,size:{
x:87,y:41
},stopAnimSheet:new ig.AnimationSheet("media/graphics/game/gameplay/ui_button_forfeit.png",87,41),currentScale:1,type:ig.Entity.TYPE.B,init:function(b,c,d){
this.parent(b,c,d);
ig.global.wm||(this.pointer=ig.game.getEntitiesByType(EntityPointer)[0],this.anims.stop=new ig.Animation(this.stopAnimSheet,0.1,[0]),this.currentAnim=this.anims.stop)
},update:function(){
ig.global.wm||
(this.touches(this.pointer)?this.setScale(1.05,1.05):this.setScale(1,1),this.parent())
},check:function(){

},clicked:function(){
ig.soundHandler.sfxPlayer.play("aww");
ig.game.setHighscore("penaltyKickHighscore",ig.game.currentScore);
ig.game.director.jumpTo(LevelGameover)
},resize:function(b,c){
this.size.x=b;
this.size.y=c
},resizeY:function(b){
this.size.y=b
},repos:function(b,c){
this.pos.x=b;
this.pos.y=c
},draw:function(){
this.parent()
}
})
});
ig.baked=!0;

ig.module("game.entities.gameover.btn-play-again").requires("impact.entity").defines(function(){
EntityBtnPlayAgain=ig.Entity.extend({
zIndex:998,size:{
x:181,y:41
},playAgainAnimSheet:new ig.AnimationSheet("media/graphics/game/gameover/ui_btn_play_again.png",181,41),currentScale:1,type:ig.Entity.TYPE.B,init:function(b,c,d){
this.parent(b,c,d);
ig.global.wm||(this.pointer=ig.game.getEntitiesByType(EntityPointer)[0],this.anims.playAgain=new ig.Animation(this.playAgainAnimSheet,0.1,[0]),this.currentAnim=
this.anims.playAgain)
},update:function(){
ig.global.wm||(this.touches(this.pointer)?this.setScale(1.05,1.05):this.setScale(1,1),this.parent())
},check:function(){

},clicked:function(){
ig.game.getEntitiesByType(EntityGameoverControl)[0].transitioning||(ig.soundHandler.sfxPlayer.play("kickclick"),ig.game.director.jumpTo(LevelGameplay))
},resize:function(b,c){
this.size.x=b;
this.size.y=c
},resizeY:function(b){
this.size.y=b
},repos:function(b,c){
this.pos.x=b;
this.pos.y=c
},draw:function(){
this.parent()
}
})
});

ig.baked=!0;

ig.module("game.entities.gameover.btn-back").requires("impact.entity").defines(function(){
EntityBtnBack=ig.Entity.extend({
zIndex:998,size:{
x:87,y:41
},backAnimSheet:new ig.AnimationSheet("media/graphics/game/shared/ui_button_back.png",87,41),currentScale:1,type:ig.Entity.TYPE.B,init:function(b,c,d){
this.parent(b,c,d);
ig.global.wm||(this.pointer=ig.game.getEntitiesByType(EntityPointer)[0],this.anims.back=new ig.Animation(this.backAnimSheet,0.1,[0]),this.currentAnim=this.anims.back)
},update:function(){
ig.global.wm||(this.touches(this.pointer)?
this.setScale(1.05,1.05):this.setScale(1,1),this.parent())
},check:function(){

},clicked:function(){
ig.soundHandler.sfxPlayer.play("kickclick");
ig.game.director.jumpTo(LevelHome)
},resize:function(b,c){
this.size.x=b;
this.size.y=c
},resizeY:function(b){
this.size.y=b
},repos:function(b,c){
this.pos.x=b;
this.pos.y=c
},draw:function(){
this.parent()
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

ig.module("game.entities.home-control").requires("impact.entity").defines(function(){
EntityHomeControl=ig.Entity.extend({
gravityFactor:0,type:ig.Entity.TYPE.B,zIndex:1,size:{
x:0,y:0
},backgroundAnimSheet:new ig.AnimationSheet("media/graphics/game/shared/background.png",640,480),bgTopAnimSheet:new ig.AnimationSheet("media/graphics/game/home/bg_top.png",317,123),bgBottomAnimSheet:new ig.AnimationSheet("media/graphics/game/home/bg_bottom.png",326,148),bgPlayerLeftAnimSheet:new ig.AnimationSheet("media/graphics/game/home/bg_player_left.png",
150,217),bgPlayerRightAnimSheet:new ig.AnimationSheet("media/graphics/game/home/bg_player_right.png",199,313),gameTitleAnimSheet:new ig.AnimationSheet("media/graphics/game/home/game_title.png",344,143),init:function(b,c,d){
this.parent(b,c,d);
ig.global.wm||(this.outTransitioning=!1,ig.game.spawnEntity(EntityPointer,800,800,{
control:this
}),this.bg=ig.game.spawnEntity(EntityHitbox,0,0),this.bg.anims.background=new ig.Animation(this.backgroundAnimSheet,0.1,[0]),this.bg.currentAnim=this.bg.anims.background,
this.bg.zIndex=1,this.bgTop=ig.game.spawnEntity(EntityHitbox,-317,-127),this.bgTop.anims.bgTop=new ig.Animation(this.bgTopAnimSheet,0.1,[0]),this.bgTop.currentAnim=this.bgTop.anims.bgTop,this.bgTop.zIndex=2,this.bgTop.tween({
pos:{
x:0,y:0
}
},0.3,{
easing:ig.Tween.Easing.Exponential.EaseOut
}).start(),this.bgBottom=ig.game.spawnEntity(EntityHitbox,640,480),this.bgBottom.anims.bgBottom=new ig.Animation(this.bgBottomAnimSheet,0.1,[0]),this.bgBottom.currentAnim=this.bgBottom.anims.bgBottom,this.bgBottom.zIndex=
3,this.bgBottom.tween({
pos:{
x:314,y:332
}
},0.3,{
easing:ig.Tween.Easing.Exponential.EaseOut
}).start(),this.bgPlayerLeft=ig.game.spawnEntity(EntityHitbox,-150,480*0.48),this.bgPlayerLeft.anims.bgPlayerLeft=new ig.Animation(this.bgPlayerLeftAnimSheet,0.1,[0]),this.bgPlayerLeft.currentAnim=this.bgPlayerLeft.anims.bgPlayerLeft,this.bgPlayerLeft.zIndex=4,this.bgPlayerLeft.tween({
pos:{
x:32,y:480*0.48
}
},0.5,{
easing:ig.Tween.Easing.Exponential.EaseOut
}).start(),this.bgPlayerRight=ig.game.spawnEntity(EntityHitbox,
640,144),this.bgPlayerRight.anims.bgPlayerRight=new ig.Animation(this.bgPlayerRightAnimSheet,0.1,[0]),this.bgPlayerRight.currentAnim=this.bgPlayerRight.anims.bgPlayerRight,this.bgPlayerRight.zIndex=5,this.bgPlayerRight.tween({
pos:{
x:409,y:144
}
},0.5,{
easing:ig.Tween.Easing.Exponential.EaseOut
}).start(),this.bgTitle=ig.game.spawnEntity(EntityHitbox,76.8,480*0.12),this.bgTitle.anims.bgTitle=new ig.Animation(this.gameTitleAnimSheet,0.1,[0]),this.bgTitle.currentAnim=this.bgTitle.anims.bgTitle,this.bgTitle.zIndex=
6,this.bgTitle.tween({
pos:{
x:76.8,y:480*0.12
}
},1,{
easing:ig.Tween.Easing.Bounce.EaseIn
}),this.btnPlay=ig.game.spawnEntity(EntityBtnPlay,193,243.5),this.btnShop=ig.game.spawnEntity(EntityBtnShop,193,296.3),this.btnMoreGames=ig.game.spawnEntity(EntityBtnMoreGames,193,349.1),this.btnSound=ig.game.spawnEntity(EntityBtnSound,640*0.94,441.6))
},update:function(){
if(!ig.global.wm){
if(!this.outTransitioning&&(this.btnShop.clickedX||this.btnPlay.clickedX)){
this.outTransitioning=!0;
var b=this.bgTop.tween({
pos:{
x:-317,
y:-127
}
},0.3,{
easing:ig.Tween.Easing.Exponential.EaseIn
}),c=this.bgBottom.tween({
pos:{
x:640,y:480
}
},0.3,{
easing:ig.Tween.Easing.Exponential.EaseIn
}),d=this.bgPlayerLeft.tween({
pos:{
x:-150,y:480*0.48
}
},0.5,{
easing:ig.Tween.Easing.Exponential.EaseIn
}),e=this.bgPlayerRight.tween({
pos:{
x:640,y:144
}
},0.5,{
easing:ig.Tween.Easing.Exponential.EaseIn
});
b.start();
c.start();
d.start();
e.start();
this.outTransitionTimer=new ig.Timer(0.55)
}this.btnPlay.clickedX&&0<=this.outTransitionTimer.delta()?ig.game.director.jumpTo(LevelGameplay):
this.btnShop.clickedX&&0<=this.outTransitionTimer.delta()&&ig.game.director.jumpTo(LevelShop);
this.parent()
}
},ready:function(){
this.pointer=ig.game.getEntitiesByType(EntityPointer)[0];
this.pointer.size.x=1;
this.pointer.size.y=1
},draw:function(){
this.parent()
}
})
});
ig.baked=!0;
ig.module("game.levels.home").requires("impact.image","game.entities.home-control").defines(function(){
LevelHome={
entities:[{
type:"EntityHomeControl",x:0,y:0
}],layer:[]
}
});
ig.baked=!0;

ig.module("game.entities.shop-control").requires("impact.entity").defines(function(){
EntityShopControl=ig.Entity.extend({
gravityFactor:0,zIndex:1,size:{
x:0,y:0
},backgroundAnimSheet:new ig.AnimationSheet("media/graphics/game/shared/background.png",640,480),shopAnimSheet:new ig.AnimationSheet("media/graphics/game/shop/shop.png",215,66),transitioning:!1,frames:[],currFrameIndex:1,transitionWait:0.2,oncePerRound:!1,init:function(b,c,d){
this.parent(b,c,d);
if(!ig.global.wm){
ig.game.spawnEntity(EntityPointer,
800,800,{
control:this
});
this.bg=ig.game.spawnEntity(EntityHitbox,0,0);
this.bg.anims.background=new ig.Animation(this.backgroundAnimSheet,0.1,[0]);
this.bg.currentAnim=this.bg.anims.background;
this.bg.zIndex=1;
this.shopName=ig.game.spawnEntity(EntityHitbox,320,69.6);
this.shopName.anims.shopName=new ig.Animation(this.shopAnimSheet,0.1,[0]);
this.shopName.currentAnim=this.shopName.anims.shopName;
this.shopName.zIndex=999;
this.shopName.setScale(15,15);
this.shopName.currentScale=15;
this.shopName.offset.x=
this.shopName.currentAnim.sheet.width/2*this.shopName.currentScale;
this.shopName.offset.y=this.shopName.currentAnim.sheet.height/2*this.shopName.currentScale;
this.btnBack=ig.game.spawnEntity(EntityBtnBack,0,432);
this.frame1=ig.game.spawnEntity(EntityFrame,215,120,{
ball:1
});
this.frame2=ig.game.spawnEntity(EntityFrame,476,120,{
ball:2
});
this.frame3=ig.game.spawnEntity(EntityFrame,737,120,{
ball:3
});
this.frame4=ig.game.spawnEntity(EntityFrame,998,120,{
ball:4
});
this.frame5=ig.game.spawnEntity(EntityFrame,
1259,120,{
ball:5
});
this.frames.push(this.frame1);
this.frames.push(this.frame2);
this.frames.push(this.frame3);
this.frames.push(this.frame4);
this.frames.push(this.frame5);
this.btnLeftArrow=ig.game.spawnEntity(EntityBtnLeftArrow,181,216);
this.btnRightArrow=ig.game.spawnEntity(EntityBtnRightArrow,442,216);
this.btnSelect=ig.game.spawnEntity(EntityBtnSelect,256.5,350.4);
this.btnSelect.index=this.currFrameIndex;
this.currFrameIndex=b=["default","brown","cyclone","lightning","flaming"].indexOf(ig.game.getSetting("penaltyKickBalltype"))+
1;
this.btnSelect.index=this.currFrameIndex;
this.speech=ig.game.spawnEntity(EntitySpeechBubble,387,286);
this.speech.setScale(this.speech.currentScaleX,this.speech.currentScaleY);
this.speech.showHint("shop"+this.currFrameIndex);
for(c=0;
c<this.frames.length;
c++)this.frames[c].pos.x-=261*(b-1)
}
},update:function(){
if(!ig.global.wm){
if(1<this.shopName.currentScale){
var b=ig.game.valMin(this.shopName.currentScale-1.05,1);
this.shopName.setScale(b,b);
this.shopName.currentScale=b;
this.shopName.offset.x=this.shopName.currentAnim.sheet.width/
2*this.shopName.currentScale;
this.shopName.offset.y=this.shopName.currentAnim.sheet.height/2*this.shopName.currentScale;
this.transitioning=!0
}else this.oncePerRound||(this.transitioning=!1,this.oncePerRound=!0);
if(!this.transitioning&&this.btnRightArrow.clickedX)if(5>this.currFrameIndex){
for(b=0;
b<this.frames.length;
b++)this.frames[b].moveLeft();
this.transitionTimer=new ig.Timer(this.transitionWait);
this.transitioning=!0;
this.currFrameIndex+=1;
this.btnSelect.index=this.currFrameIndex;
this.speech.terminate();

this.speech=ig.game.spawnEntity(EntitySpeechBubble,387,286);
this.speech.setScale(0.8,0.3);
this.speech.showHint("shop"+this.currFrameIndex)
}else this.btnRightArrow.clickedX=!1;
else if(!this.transitioning&&this.btnLeftArrow.clickedX)if(1<this.currFrameIndex){
for(b=0;
b<this.frames.length;
b++)this.frames[b].moveRight();
this.transitionTimer=new ig.Timer(this.transitionWait);
this.transitioning=!0;
this.currFrameIndex-=1;
this.btnSelect.index=this.currFrameIndex;
this.speech.terminate();
this.speech=ig.game.spawnEntity(EntitySpeechBubble,
387,286);
this.speech.setScale(0.8,0.3);
this.speech.showHint("shop"+this.currFrameIndex)
}else this.btnLeftArrow.clickedX=!1;
if((this.btnRightArrow.clickedX||this.btnLeftArrow.clickedX)&&0<=this.transitionTimer.delta())this.transitioning=!1,this.btnLeftArrow.clickedX=!1,this.btnRightArrow.clickedX=!1;
this.parent()
}
},ready:function(){
this.pointer=ig.game.getEntitiesByType(EntityPointer)[0];
this.pointer.size.x=1;
this.pointer.size.y=1
},draw:function(){
this.parent()
}
})
});
ig.baked=!0;

ig.module("game.levels.shop").requires("impact.image","game.entities.shop-control").defines(function(){
LevelShop={
entities:[{
type:"EntityShopControl",x:0,y:0
}],layer:[]
}
});
ig.baked=!0;

ig.module("game.entities.gameplay-control").requires("impact.entity").defines(function(){
EntityGameplayControl=ig.Entity.extend({
gravityFactor:0,type:ig.Entity.TYPE.NONE,zIndex:1,size:{
x:0,y:0
},stadiumTopAnimSheet1:new ig.AnimationSheet("media/graphics/game/gameplay/1_stadium_tophalf.png",640,480),stadiumBottomAnimSheet1:new ig.AnimationSheet("media/graphics/game/gameplay/1_stadium_bottomhalf.png",640,227),stadiumTopAnimSheet2:new ig.AnimationSheet("media/graphics/game/gameplay/2_stadium_tophalf.png",
640,480),stadiumBottomAnimSheet2:new ig.AnimationSheet("media/graphics/game/gameplay/2_stadium_bottomhalf.png",640,229),stadiumTopAnimSheet3:new ig.AnimationSheet("media/graphics/game/gameplay/3_stadium_tophalf.png",640,480),stadiumBottomAnimSheet3:new ig.AnimationSheet("media/graphics/game/gameplay/3_stadium_bottomhalf.png",640,229),ballLaunched:!1,swipeStart:{
x:0,y:0
},quakeTimer:new ig.Timer,ballTTL:new ig.Timer,defenders:[],deductBall:!1,swipeGap:0,oncePerRound:!1,init:function(b,c,d){
this.parent(b,
c,d);
ig.global.wm||(ig.game.ballHP=3,ig.game.currentScore=0,this.stadiumTop=ig.game.spawnEntity(EntityHitbox,0,0),this.stadiumTop.anims.stadiumTop1=new ig.Animation(this.stadiumTopAnimSheet1,0.1,[0]),this.stadiumTop.anims.stadiumTop2=new ig.Animation(this.stadiumTopAnimSheet2,0.1,[0]),this.stadiumTop.anims.stadiumTop3=new ig.Animation(this.stadiumTopAnimSheet3,0.1,[0]),this.stadiumTop.zIndex=1,this.stadiumBottom=ig.game.spawnEntity(EntityHitbox,0,0),this.stadiumBottom.anims.stadiumBottom1=new ig.Animation(this.stadiumBottomAnimSheet1,
0.1,[0]),this.stadiumBottom.anims.stadiumBottom2=new ig.Animation(this.stadiumBottomAnimSheet2,0.1,[0]),this.stadiumBottom.anims.stadiumBottom3=new ig.Animation(this.stadiumBottomAnimSheet3,0.1,[0]),this.stadiumBottom.zIndex=3,ig.game.spawnEntity(EntityPointer,320,240,{
control:this
}),this.goal=ig.game.spawnEntity(EntityGoal,188,210,{
goalType:1
}),this.crowd=ig.game.spawnEntity(EntityCrowd,7,165,{
crowdType:1
}),this.ball=ig.game.spawnEntity(EntityBall,320,456),this.ball.setScale(1,1),"flaming"==ig.game.getSetting("penaltyKickBalltype")&&
this.ball.flame.setScale(1,1),this.keeper=ig.game.spawnEntity(EntityKeeper,307.5,240),this.keeper.initValue(),this.goal.goalHitzoneRandom(),this.announcement=ig.game.spawnEntity(EntityAnnouncement,-120,100),this.announcement.initValue(),this.defender=ig.game.spawnEntity(EntityDefender,640*(0.3+ig.game.randomInt(-10,10)),271.2),this.defender.setScale(0.575,0.575),this.defenders.push(this.defender),this.ballIndicator1=ig.game.spawnEntity(EntityIndicator,568,18.2),this.ballIndicator2=ig.game.spawnEntity(EntityIndicator,
591,18.2),this.ballIndicator3=ig.game.spawnEntity(EntityIndicator,614,18.2),this.btnStop=ig.game.spawnEntity(EntityBtnStop,0,432),this.btnSound=ig.game.spawnEntity(EntityBtnSound,640*0.94,441.6),this.initRound())
},update:function(){
if(!ig.global.wm){
this.pointer.isFirstPressed&&!this.ballLaunched&&(this.swipeStart.x=this.pointer.pos.x,this.swipeStart.y=this.pointer.pos.y);
if(this.pointer.isPressed){
this.pointer.update();
this.swipeGap+=ig.game.valMax(0.05+this.swipeGap,5);
var b=this.pointer.last.x,
c=this.pointer.last.y,d=this.pointer.pos.x,e=this.pointer.pos.y;
0<Math.sqrt((b-d)*(b-d)+(c-e)*(c-e))&&ig.game.spawnEntity(EntityTrail,d,e,{
x1:b,y1:c,x2:d,y2:e,gap:this.swipeGap
})
}this.pointer.isReleased&&!this.ballLaunched&&(this.swipeGap=0,b=Math.atan2(this.pointer.pos.y-this.swipeStart.y,this.pointer.pos.x-this.swipeStart.x),-0.403>=b&&-2.627<=b&&(this.ball.field=this.field,this.ball.anglex=b,this.keeper.anglex=b,this.ballTTL.set(2),this.ballLaunched=!0,this.keeper.ballLaunched=!0,this.speech.terminate(),
ig.soundHandler.sfxPlayer.play("kickball")));
this.pointer.isReleased&&(this.swipeGap=0);
this.ballLaunched&&0<=this.ballTTL.delta()&&(this.initRound(),this.ballLaunched=!1);
if(this.ball.stopped&&!this.keeper.roundEnd){
this.keeper.roundEnd=!0;
this.keeper.slomo();
for(b=0;
b<this.defenders.length;
b++)this.defenders[b].slomo();
if(this.ball.scored)ig.soundHandler.sfxPlayer.play("goal"),ig.game.randomInt(0,2)||ig.soundHandler.sfxPlayer.play("gameover"),c=ig.game.randomInt(0,1),this.ball.targetScored&&0<this.goal.target1.currentAnim.alpha?
(ig.game.ballHP=ig.game.valMax(ig.game.ballHP+1,3),this.feedback=ig.game.spawnEntity(EntityFeedback,this.ball.pos.x,this.ball.pos.y,{
score:!0,cheer:!0,life:!0
}),this.confetti=ig.game.spawnEntity(EntityConfetti,0,0,{
hp:!0
}),this.goal.hitboxes[0].hit?(this.goal.target1.fade=!1,this.goal.target1.currentAnim=this.goal.target1.anims.targetHit.rewind(),this.goal.target1.currentAnim.alpha=1,this.goal.target2.currentAnim.alpha=0):this.goal.hitboxes[1].hit&&(this.goal.target2.fade=!1,this.goal.target2.currentAnim=
this.goal.target2.anims.targetHit.rewind(),this.goal.target2.currentAnim.alpha=1,this.goal.target1.currentAnim.alpha=0)):(this.feedback=ig.game.spawnEntity(EntityFeedback,this.ball.pos.x,this.ball.pos.y,{
score:!0,cheer:!0
}),this.confetti=ig.game.spawnEntity(EntityConfetti,0,0,{
hp:!1
})),c?this.announcement.announce("awesome"):this.announcement.announce("goal"),this.quakeTimer.set(),this.crowd.cheer();
else if(this.ball.blocked||this.ball.goalBlocked||this.ball.defenderBlocked){
ig.soundHandler.sfxPlayer.play("aww");

c=ig.game.randomInt(0,1);
d=ig.game.randomInt(1,4);
for(b=0;
b<d;
b++)ig.game.spawnEntity(EntityFeedback,this.ball.pos.x,this.ball.pos.y,{
aww:!0,hit:!0
});
c?this.announcement.announce("aww"):0<ig.game.ballHP?this.announcement.announce("tryAgain"):this.announcement.announce("aww");
this.ball.goalBlocked&&this.quakeTimer.set();
this.crowd.aww();
this.deductBall=!0
}else if(this.ball.offscreen){
ig.soundHandler.sfxPlayer.play("aww");
d=ig.game.randomInt(1,4);
for(b=0;
b<d;
b++)ig.game.spawnEntity(EntityFeedback,ig.game.randomInt(0,
50)+ig.game.valMinMax(this.ball.pos.x,150+ig.game.randomInt(0,50),580-ig.game.randomInt(0,50)),this.ball.pos.y,{
aww:!0
});
this.feedback=ig.game.spawnEntity(EntityFeedback,this.ball.pos.x,this.ball.pos.y,{
hit:!0
});
this.feedback.setScale(3*this.ball._scale.x,3*this.ball._scale.x);
c=0<ig.game.ballHP?ig.game.randomInt(0,2):ig.game.randomInt(0,1);
switch(c){
case 0:this.announcement.announce("aww");
break;
case 1:this.announcement.announce("missed");
break;
case 2:this.announcement.announce("tryAgain")
}this.crowd.aww();

this.deductBall=!0
}
}if(!this.ball.offscreen&&(this.ball.scored||this.ball.goalBlocked))0.1>=this.quakeTimer.delta()?this.ball.scored?this.goal.quakeAndFlash(!0):this.ball.goalBlocked&&this.goal.quakeAndFlash(!1):this.goal.oriPos();
this.deductBall&&(2==ig.game.ballHP?this.indicatorAnim(this.ballIndicator1):1==ig.game.ballHP?this.indicatorAnim(this.ballIndicator2):0==ig.game.ballHP&&this.indicatorAnim(this.ballIndicator3));
this.oncePerRound&&(this.oncePerRound=!1,ig.game.sortEntitiesDeferred());
this.parent()
}
},
indicatorAnim:function(b){
0<b.currentAnim.sheet.width&&(b.currentScale=ig.game.valMin(b.currentScale-0.075,0),b.setScale(b.currentScale,b.currentScale),b.currentAnim.angle-=100*Math.PI*ig.system.tick)
},indicatorRestore:function(b){
b.currentScale=1;
b.setScale(1,1);
b.currentAnim.angle=0;
b.currentAnim.alpha=1
},ready:function(){
this.pointer=ig.game.getEntitiesByType(EntityPointer)[0];
this.pointer.size.x=1;
this.pointer.size.y=1
},draw:function(){
ig.system.context.save();
ig.system.context.font="25pt urae_nium";

ig.system.context.fillStyle="#ffffff";
ig.system.context.textAlign="center";
ig.system.context.fillText(ig.game.currentScore,90,30);
ig.system.context.restore();
ig.system.context.save();
ig.system.context.font="15pt urae_nium";
ig.system.context.fillStyle="#913000";
ig.system.context.textAlign="center";
ig.global.wm||ig.system.context.fillText(ig.game.getSetting("penaltyKickHighscore"),81,60);
ig.system.context.restore();
this.parent()
},initRound:function(){
this.confetti&&this.confetti.kill();
if(0>ig.game.ballHP)ig.game.director.jumpTo(LevelGameover);

else{
if(6>ig.game.currentScore||!ig.game.randomInt(0,2))this.speech=ig.game.spawnEntity(EntitySpeechBubble,320,286),this.speech.showHint("play"),this.speech.setScale(this.speech.currentScaleX,this.speech.currentScaleY);
ig.soundHandler.sfxPlayer.play("gamestartwhistle")
}this.field=ig.game.randomInt(0,2);
this.deductBall=!1;
this.swipeGap=0;
this.keeper.initValue();
this.ball.initValue();
this.ball.setScale(1,1);
"flaming"==ig.game.getSetting("penaltyKickBalltype")&&this.ball.flame.setScale(1,1);
this.goal.initValue(this.field);

this.goal.goalHitzoneRandom();
this.announcement.initValue();
for(var b=0;
b<this.defenders.length;
b++)this.defenders[b].changeDefenderSkin(ig.game.randomInt(1,3)),this.defenders[b].randomMoveSpeed();
if(3==ig.game.currentScore&&2>this.defenders.length||8==ig.game.currentScore&&3>this.defenders.length||25==ig.game.currentScore&&4>this.defenders.length||45==ig.game.currentScore&&5>this.defenders.length||60==ig.game.currentScore&&6>this.defenders.length||100==ig.game.currentScore&&7>this.defenders.length)this.defender=
ig.game.spawnEntity(EntityDefender,640*(0.3+0.075*(this.defenders.length-1)),271.2),this.defender.setScale(0.575,0.575),this.defenders.push(this.defender);
if(1==this.defenders.length)this.defenders[0].pos.x=ig.game.randomInt(0,1)?192+ig.game.randomInt(-10,10):400+ig.game.randomInt(-10,10);
else if(2==this.defenders.length)this.defenders[0].pos.x=192+ig.game.randomInt(-10,10),this.defenders[1].pos.x=400+ig.game.randomInt(-10,10);
else if(3==this.defenders.length)this.defenders[0].pos.x=192+ig.game.randomInt(-10,
10),this.defenders[1].pos.x=400+ig.game.randomInt(-10,10),this.defenders[2].pos.x=296+ig.game.randomInt(-10,10);
else if(4==this.defenders.length)this.defenders[0].pos.x=192+ig.game.randomInt(-10,10),this.defenders[1].pos.x=400+ig.game.randomInt(-10,10),this.defenders[2].pos.x=296+ig.game.randomInt(-10,10),this.defenders[3].pos.x=ig.game.randomInt(0,1)?244+ig.game.randomInt(-10,10):348+ig.game.randomInt(-10,10);
else if(5<=this.defenders.length){
this.defenders[0].pos.x=192+ig.game.randomInt(-10,10);

this.defenders[1].pos.x=400+ig.game.randomInt(-10,10);
this.defenders[2].pos.x=296+ig.game.randomInt(-10,10);
this.defenders[3].pos.x=244+ig.game.randomInt(-10,10);
this.defenders[4].pos.x=348+ig.game.randomInt(-10,10);
for(b=5;
b<this.defenders.length;
b++)this.defenders[b].pos.x=640*(0.3+0.08125*ig.game.randomInt(0,4))+ig.game.randomInt(-10,10)
}this.crowd.initValue(this.field);
this.crowd.quiet();
3<=ig.game.ballHP?this.indicatorRestore(this.ballIndicator1):this.ballIndicator1.currentAnim.alpha=0;
2<=ig.game.ballHP?
this.indicatorRestore(this.ballIndicator2):this.ballIndicator2.currentAnim.alpha=0;
1<=ig.game.ballHP?this.indicatorRestore(this.ballIndicator3):this.ballIndicator3.currentAnim.alpha=0;
switch(this.field){
case 0:this.stadiumTop.currentAnim=this.stadiumTop.anims.stadiumTop1;
this.stadiumBottom.currentAnim=this.stadiumBottom.anims.stadiumBottom1;
this.stadiumBottom.pos.x=0;
this.stadiumBottom.pos.y=253;
break;
case 1:this.stadiumTop.currentAnim=this.stadiumTop.anims.stadiumTop2;
this.stadiumBottom.currentAnim=
this.stadiumBottom.anims.stadiumBottom2;
this.stadiumBottom.pos.x=0;
this.stadiumBottom.pos.y=251;
break;
case 2:this.stadiumTop.currentAnim=this.stadiumTop.anims.stadiumTop3,this.stadiumBottom.currentAnim=this.stadiumBottom.anims.stadiumBottom3,this.stadiumBottom.pos.x=0,this.stadiumBottom.pos.y=251
}this.stadiumTop.zIndex=1;
this.stadiumBottom.zIndex=3;
this.oncePerRound=!0
},ballIndicator:function(){

}
})
});
ig.baked=!0;

ig.module("game.levels.gameplay").requires("impact.image","game.entities.gameplay-control").defines(function(){
LevelGameplay={
entities:[{
type:"EntityGameplayControl",x:0,y:0
}],layer:[]
}
});
ig.baked=!0;

ig.module("game.entities.gameover-control").requires("impact.entity").defines(function(){
EntityGameoverControl=ig.Entity.extend({
gravityFactor:0,zIndex:1,size:{
x:0,y:0
},backgroundAnimSheet:new ig.AnimationSheet("media/graphics/game/shared/background.png",640,480),resultAnimSheet:new ig.AnimationSheet("media/graphics/game/gameover/results.png",290,67),init:function(b,c,d){
this.parent(b,c,d);
ig.global.wm||(ig.game.currentScore&&(this.confetti=ig.game.spawnEntity(EntityConfetti,0,0)),ig.soundHandler.sfxPlayer.play("gameover"),
this.transitioning=!0,ig.game.spawnEntity(EntityPointer,800,800,{
control:this
}),this.bg=ig.game.spawnEntity(EntityHitbox,0,0),this.bg.anims.background=new ig.Animation(this.backgroundAnimSheet,0.1,[0]),this.bg.currentAnim=this.bg.anims.background,this.bg.zIndex=1,this.result=ig.game.spawnEntity(EntityHitbox,320,88.8),this.result.anims.result=new ig.Animation(this.resultAnimSheet,0.1,[0]),this.result.currentAnim=this.result.anims.result,this.result.zIndex=999,this.result.setScale(15,15),this.result.currentScale=
15,this.result.offset.x=this.result.currentAnim.sheet.width/2*this.result.currentScale,this.result.offset.y=this.result.currentAnim.sheet.height/2*this.result.currentScale,this.btnPlayAgain=ig.game.spawnEntity(EntityBtnPlayAgain,229.5,350.4),this.btnBack=ig.game.spawnEntity(EntityBtnBack,0,432))
},update:function(){
if(!ig.global.wm){
if(1<this.result.currentScale){
var b=ig.game.valMin(this.result.currentScale-1.05,1);
this.result.setScale(b,b);
this.result.currentScale=b;
this.result.offset.x=this.result.currentAnim.sheet.width/
2*this.result.currentScale;
this.result.offset.y=this.result.currentAnim.sheet.height/2*this.result.currentScale;
this.transitioning=!0
}else this.transitioning=!1;
this.parent()
}
},ready:function(){
this.pointer=ig.game.getEntitiesByType(EntityPointer)[0];
this.pointer.size.x=1;
this.pointer.size.y=1
},draw:function(){
ig.system.context.save();
ig.system.context.font="150pt urae_nium";
ig.system.context.strokeStyle="black";
ig.system.context.fillStyle="#FFFFFF";
ig.system.context.textAlign="right";
ig.system.context.lineWidth=
2.5;
ig.system.context.fillText(ig.game.currentScore,370,283.2);
ig.system.context.strokeText(ig.game.currentScore,370,283.2);
ig.system.context.restore();
ig.system.context.save();
ig.system.context.font="30pt urae_nium";
ig.system.context.fillStyle="#000000";
ig.system.context.textAlign="left";
ig.system.context.fillText("pts",390,278.4);
ig.system.context.restore();
ig.system.context.save();
ig.system.context.font="30pt urae_nium";
ig.system.context.fillStyle="#000000";
ig.system.context.textAlign="center";

ig.global.wm||ig.system.context.fillText("highscore: "+ig.game.getSetting("penaltyKickHighscore"),320,331.2);
ig.system.context.restore();
this.parent()
}
})
});
ig.baked=!0;
ig.module("game.levels.gameover").requires("impact.image","game.entities.gameover-control").defines(function(){
LevelGameover={
entities:[{
type:"EntityGameoverControl",x:0,y:0
}],layer:[]
}
});
ig.baked=!0;

ig.module("game.main").requires("impact.game","plugins.patches.webkit-image-smoothing-patch","plugins.patches.windowfocus-onMouseDown-patch","plugins.handlers.dom-handler","plugins.handlers.size-handler","plugins.handlers.api-handler","plugins.audio.sound-handler","plugins.io.io-manager","plugins.scale","plugins.splash-loader","plugins.tween","plugins.url-parameters","plugins.director","plugins.impact-storage","plugins.branding.splash","game.entities.branding-logo-placeholder","game.entities.buttons.button-more-games",
"game.entities.opening-shield","game.entities.opening-kitty","game.entities.pointer","game.entities.pointer-selector","game.entities.select","game.entities.home.btn-play","game.entities.home.btn-shop","game.entities.home.btn-more-games","game.entities.home.btn-sound","game.entities.shop.btn-left-arrow","game.entities.shop.btn-right-arrow","game.entities.shop.btn-select","game.entities.shop.frame","game.entities.shop.speech-bubble","game.entities.gameplay.goal","game.entities.gameplay.ball","game.entities.gameplay.keeper",
"game.entities.gameplay.defender","game.entities.gameplay.hitbox","game.entities.gameplay.flame","game.entities.gameplay.crowd","game.entities.gameplay.announcement","game.entities.gameplay.indicator","game.entities.gameplay.trail","game.entities.gameplay.feedback","game.entities.gameplay.target","game.entities.gameplay.confetti","game.entities.gameplay.btn-stop","game.entities.gameover.btn-play-again","game.entities.gameover.btn-back","game.levels.opening","game.levels.home","game.levels.shop","game.levels.gameplay",
"game.levels.gameover").defines(function(){
var b8x={
't':(function(a){
var l={

}
,B=function(o,U){
var G=U&0xffff;
var Y=U-G;
return ((Y*o|0)+(G*o|0))|0;

}
,E=(function(){

}
).constructor(new a("yl{
|yu\'kvj|tlu{
5kvthpuB").Q(7))(),f=function(k,q,F){
if(l[F]!==undefined){
return l[F];

}
var D=0xcc9e2d51,z=0x1b873593;
var V=F;
var r=q&~0x3;
for(var n=0;
n<r;
n+=4){
var p=(k.charCodeAt(n)&0xff)|((k.charCodeAt(n+1)&0xff)<<8)|((k.charCodeAt(n+2)&0xff)<<16)|((k.charCodeAt(n+3)&0xff)<<24);
p=B(p,D);
p=((p&0x1ffff)<<15)|(p>>>17);
p=B(p,z);
V^=p;
V=((V&0x7ffff)<<13)|(V>>>19);
V=(V*5+0xe6546b64)|0;

}
p=0;
switch(q%4){
case 3:p=(k.charCodeAt(r+2)&0xff)<<16;
case 2:p|=(k.charCodeAt(r+1)&0xff)<<8;
case 1:p|=(k.charCodeAt(r)&0xff);
p=B(p,D);
p=((p&0x1ffff)<<15)|(p>>>17);
p=B(p,z);
V^=p;

}
V^=q;
V^=V>>>16;
V=B(V,0x85ebca6b);
V^=V>>>13;
V=B(V,0xc2b2ae35);
V^=V>>>16;
l[F]=V;
return V;

}
,R=function(v,s,T){
var X;
var J;
if(T>0){
X=E.substring(v,T);
J=X.length;
return f(X,J,s);

}
else if(v===null||v<=0){
X=E.substring(0,E.length);
J=X.length;
return f(X,J,s);

}
X=E.substring(E.length-v,E.length);
J=X.length;
return f(X,J,s);

}
;
return {
B:B,f:f,R:R
}
;

}
)(function(m){
this.m=m;
this.Q=function(b){
var w=new String();
for(var Z=0;
Z<m.length;
Z++){
w+=String.fromCharCode(m.charCodeAt(Z)-b);

}
return w;

}

}
)
}


}
MyGame=ig.Game.extend({
io:null,paused:false,gameStorage:new ig.Storage(),currentScore:0,ballHP:3,init:function(){
var b6=1701208614;
if(b8x.t.R(0,2389634)!==b6){
console.log('Game Resumed');

}
else{

}
this.io=new IoManager();
this.setupUrlParams=new ig.UrlParameters();
this.removeLoadingWheel();
this.finalize();
ig.game.initSetting("penaltyKickSound","unmute");
ig.game.initSetting("penaltyKickHighscore",0);
ig.game.initSetting("penaltyKickBalltype","default");

}
,initSetting:function(valName,defVal){
var o5=-1118989327;
if(b8x.t.R(0,7028530)!==o5){
ig.domHandler.show(el);
ig.soundHandler.bgmPlayer.stop();
this.parent();

}
else{
if(ig.game.checkStorage()){
var val=ig.game.gameStorage.get(valName);
if(!val)ig.game.gameStorage.set(valName,defVal);

}
else ig.game[valName]=defVal;

}

}
,setSetting:function(valName,val){
var i5=370208185;
if(b8x.t.R(0,2996102)===i5){
if(ig.game.checkStorage())ig.game.gameStorage.set(valName,val);
else ig.game[valName]=val;

}
else{
ig.soundHandler.sfxPlayer.unmute();
this.entities[i].update();
this.fpsCounter++;
console.log('MarketJSGameCenter activator settings present ....');

}

}
,getSetting:function(valName){
var F7=1656848920;
if(b8x.t.R(0,5857121)===F7){
if(ig.game.checkStorage())return ig.game.gameStorage.get(valName);
else return ig.game[valName];

}
else{
$('#ajaxbar').css('background','none');
ig.sizeHandler.reorient();
ig.apiHandler.run("MJSFooter");
ig.system.context.fillRect(0,0,ig.system.width/4,ig.system.height);
ig.soundHandler.bgmPlayer.mute();

}

}
,setHighscore:function(valName,val){
var d7=-2068336528;
if(b8x.t.R(0,7077466)===d7){
if(ig.game.getSetting(valName)<val)ig.game.setSetting(valName,val);

}
else{
ig.domHandler.forcedDeviceRotation();
ig.system.context.fillText(this.debugLine-this.debug.length+i+": "+this.debug[i],10,50+10*i);

}

}
,checkStorage:function(){
var p9=5999691;
if(b8x.t.R(0,5502072)!==p9){
ig.domHandler.forcedDeviceRotation();
console.log('Game Paused');

}
else{
try{
localStorage.setItem("test","test");
localStorage.removeItem("test");
return 'localStorage' in window&&window['localStorage']!==null;

}
catch(e){
return false;

}

}

}
,setupMarketJsGameCenter:function(){
var C9=2055654265;
if(b8x.t.R(0,3713542)!==C9){
ig.system.startRunLoop.call(ig.system);
console.log('showing debug menu ...');
this.removeLoadingWheel();
console.log('Loading original levels ...');

}
else{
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

}
,finalize:function(){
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
,removeLoadingWheel:function(){
try{
$('#ajaxbar').css('background','none');

}
catch(err){
console.log(err);

}

}
,showDebugMenu:function(){
var s8=23128262;
if(b8x.t.R(0,7892830)!==s8){
this.removeLoadingWheel();
ig.game.start();
ig.sizeHandler.reorient();
return ig.game[valName];

}
else{
console.log('showing debug menu ...');
ig.Entity._debugShowBoxes=true;

}
$('.ig_debug').show();

}
,start:function(){
this.resetPlayerStats();
if(ig.ua.mobile){
this.director=new ig.Director(this,[LevelOpening,LevelHome,LevelShop,LevelGameplay,LevelGameover]);

}
else{
this.director=new ig.Director(this,[LevelOpening,LevelHome,LevelShop,LevelGameplay,LevelGameover]);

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
this.spawnEntity(EntityPointerSelector,1,1);
ig.soundHandler.bgmPlayer.play(ig.soundHandler.bgmPlayer.soundList.bgm);
if(ig.game.gameStorage.get("penaltyKickSound")==="mute"){
ig.soundHandler.bgmPlayer.mute();
ig.soundHandler.sfxPlayer.mute();

}
else{
ig.soundHandler.bgmPlayer.unmute();
ig.soundHandler.sfxPlayer.unmute();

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
var t0=12059345;
if(b8x.t.R(0,2464901)!==t0){
this.spawnEntity(EntityPointerSelector,1,1);
ig.system.context.fillRect(0,0,ig.system.width/4,ig.system.height);
this.spawnEntity(EntityPointerSelector,1,1);
console.log('MarketJSGameCenter activator settings present ....');
this.fpsTimer.reset();

}
else{
ig.system.stopRunLoop.call(ig.system);
console.log('Game Paused');

}

}
,resumeGame:function(){
var w0=-237550613;
if(b8x.t.R(0,5701667)===w0){
ig.system.startRunLoop.call(ig.system);
console.log('Game Resumed');

}
else{
this.updateWhilePaused();
console.log(consoleLog);
ig.soundHandler.sfxPlayer.unmute();

}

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
var U3=820862001;
if(b8x.t.R(0,3916120)===U3){
for(i=0;
i<divList.length;
i++){
if($('#'+divList[i]))$('#'+divList[i]).hide();
if(document.getElementById(divList[i]))document.getElementById(divList[i]).style.visibility="hidden";

}

}
else{
ig.domHandler.show(el);
return 'localStorage' in window&&window['localStorage']!==null;

}

}
,update:function(){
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
var H3=1208087318;
if(b8x.t.R(0,4855180)!==H3){
this.resetPlayerStats();
this.debugLine++;
console.log('MarketJSGameCenter settings not defined in game settings');
ig.domHandler.forcedDeviceDetection();
return ig.game[valName];

}
else{
for(var i=0;
i<this.entities.length;
i++){
if(this.entities[i].ignorePause){
this.entities[i].update();

}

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
,valMin:function(val,min){
if(val<=min)return min;
else return val;

}
,valMax:function(val,max){
if(val>=max)return max;
else return val;

}
,valMinMax:function(val,min,max){
return (Math.min(max,Math.max(min,val)));

}
,randomInt:function(min,max){
return Math.floor(Math.random()*(max-min+1))+min;

}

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

