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
Loading:"Loading...",LogoLine1:'',LogoLine2:"none",LogoLine3:"none"
},Menu:{
Unlocked:"Unlocked",LockedBoat:"Cannot use locked boat"
},Tutorial:{
Part1:["Avoid obstacles by","moving to other lanes",
"Tap","here","or"],Part2:["Coins","Collect coins to","unlock new boats","Collect a coin to continue"],Part3:["Bubble","Prevent crash","during a collision","Collect bubble to continue"],Part4:["Star Badge","Boost your speed to","gain temporary invincibility","Collect star badge to continue"],Part5:"Watch out;
for high or low;
high;
low;
 water speeds;
Change Lanes to Continue".split(";
"),Part6:["Now you're good to go","Happy boating"]
},Play:{
FastWaters:"Fast waters ahead!",SlowWaters:"Slow waters ahead",
BoatNames:["Inflatable Boat","Speed Boat","Hovercraft","Yacht","Cargo Ship"],NewRecord:"New Record",Earn:"Earned",Total:"Total",Score:"Score",BestScore:"Best",Unlocked:" unlocked"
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
function d(b,j,v){
if(v===c&&1===b.nodeType)if(v="data-"+j.replace(tc,"-$1").toLowerCase(),v=b.getAttribute(v),"string"==typeof v){
try{
v="true"===v?!0:"false"===v?!1:"null"===v?null:+v+""===v?+v:uc.test(v)?f.parseJSON(v):v
}catch(y){

}f.data(b,j,v)
}else v=c;
return v
}function e(b){
for(var j in b)if(!("data"===j&&f.isEmptyObject(b[j]))&&"toJSON"!==j)return!1;
return!0
}function g(){
return!1
}function l(){
return!0
}function x(b){
return!b||!b.parentNode||11===b.parentNode.nodeType
}function s(b,
j){
do b=b[j];
while(b&&1!==b.nodeType);
return b
}function u(b,j,c){
j=j||0;
if(f.isFunction(j))return f.grep(b,function(b,t){
return!!j.call(b,t,b)===c
});
if(j.nodeType)return f.grep(b,function(b){
return b===j===c
});
if("string"==typeof j){
var y=f.grep(b,function(b){
return 1===b.nodeType
});
if(vc.test(j))return f.filter(j,y,!c);
j=f.filter(j,y)
}return f.grep(b,function(b){
return 0<=f.inArray(b,j)===c
})
}function B(b){
var j=yb.split("|");
b=b.createDocumentFragment();
if(b.createElement)for(;
j.length;
)b.createElement(j.pop());

return b
}function r(b,j){
if(1===j.nodeType&&f.hasData(b)){
var c,y,d;
y=f._data(b);
var p=f._data(j,y),m=y.events;
if(m)for(c in delete p.handle,p.events={

},m){
y=0;
for(d=m[c].length;
y<d;
y++)f.event.add(j,c,m[c][y])
}p.data&&(p.data=f.extend({

},p.data))
}
}function z(b,j){
var c;
1===j.nodeType&&(j.clearAttributes&&j.clearAttributes(),j.mergeAttributes&&j.mergeAttributes(b),c=j.nodeName.toLowerCase(),"object"===c?(j.parentNode&&(j.outerHTML=b.outerHTML),f.support.html5Clone&&b.innerHTML&&!f.trim(j.innerHTML)&&
(j.innerHTML=b.innerHTML)):"input"===c&&zb.test(b.type)?(j.defaultChecked=j.checked=b.checked,j.value!==b.value&&(j.value=b.value)):"option"===c?j.selected=b.defaultSelected:"input"===c||"textarea"===c?j.defaultValue=b.defaultValue:"script"===c&&j.text!==b.text&&(j.text=b.text),j.removeAttribute(f.expando))
}function E(b){
return"undefined"!=typeof b.getElementsByTagName?b.getElementsByTagName("*"):"undefined"!=typeof b.querySelectorAll?b.querySelectorAll("*"):[]
}function F(b){
zb.test(b.type)&&(b.defaultChecked=
b.checked)
}function n(b,j){
if(j in b)return j;
for(var c=j.charAt(0).toUpperCase()+j.slice(1),f=j,d=Ab.length;
d--;
)if(j=Ab[d]+c,j in b)return j;
return f
}function q(b,j){
return b=j||b,"none"===f.css(b,"display")||!f.contains(b.ownerDocument,b)
}function C(b,j){
for(var c,y,d=[],p=0,m=b.length;
p<m;
p++)c=b[p],c.style&&(d[p]=f._data(c,"olddisplay"),j?(!d[p]&&"none"===c.style.display&&(c.style.display=""),""===c.style.display&&q(c)&&(d[p]=f._data(c,"olddisplay",xa(c.nodeName)))):(y=P(c,"display"),!d[p]&&
"none"!==y&&f._data(c,"olddisplay",y)));
for(p=0;
p<m;
p++)if(c=b[p],c.style&&(!j||"none"===c.style.display||""===c.style.display))c.style.display=j?d[p]||"":"none";
return b
}function M(b,j,c){
return(b=wc.exec(j))?Math.max(0,b[1]-(c||0))+(b[2]||"px"):j
}function Q(b,j,c,y){
j=c===(y?"border":"content")?4:"width"===j?1:0;
for(var d=0;
4>j;
j+=2)"margin"===c&&(d+=f.css(b,c+ea[j],!0)),y?("content"===c&&(d-=parseFloat(P(b,"padding"+ea[j]))||0),"margin"!==c&&(d-=parseFloat(P(b,"border"+ea[j]+"Width"))||0)):(d+=
parseFloat(P(b,"padding"+ea[j]))||0,"padding"!==c&&(d+=parseFloat(P(b,"border"+ea[j]+"Width"))||0));
return d
}function L(b,j,c){
var y="width"===j?b.offsetWidth:b.offsetHeight,d=!0,p=f.support.boxSizing&&"border-box"===f.css(b,"boxSizing");
if(0>=y||null==y){
y=P(b,j);
if(0>y||null==y)y=b.style[j];
if(ya.test(y))return y;
d=p&&(f.support.boxSizingReliable||y===b.style[j]);
y=parseFloat(y)||0
}return y+Q(b,j,c||(p?"border":"content"),d)+"px"
}function xa(b){
if(Ya[b])return Ya[b];
var j=f("<"+b+">").appendTo(D.body),
c=j.css("display");
j.remove();
if("none"===c||""===c){
la=D.body.appendChild(la||f.extend(D.createElement("iframe"),{
frameBorder:0,width:0,height:0
}));
if(!ma||!la.createElement)ma=(la.contentWindow||la.contentDocument).document,ma.write("<!doctype html><html><body>"),ma.close();
j=ma.body.appendChild(ma.createElement(b));
c=P(j,"display");
D.body.removeChild(la)
}return Ya[b]=c,c
}function za(b,j,c,y){
var d;
if(f.isArray(j))f.each(j,function(j,f){
c||xc.test(b)?y(b,f):za(b+"["+("object"==typeof f?j:"")+"]",
f,c,y)
});
else if(!c&&"object"===f.type(j))for(d in j)za(b+"["+d+"]",j[d],c,y);
else y(b,j)
}function J(b){
return function(j,c){
"string"!=typeof j&&(c=j,j="*");
var y,d,p=j.toLowerCase().split(fa),m=0,e=p.length;
if(f.isFunction(c))for(;
m<e;
m++)y=p[m],(d=/^\+/.test(y))&&(y=y.substr(1)||"*"),y=b[y]=b[y]||[],y[d?"unshift":"push"](c)
}
}function U(b,j,v,f,d,p){
d=d||j.dataTypes[0];
p=p||{

};
p[d]=!0;
var m;
d=b[d];
for(var e=0,g=d?d.length:0,n=b===$a;
e<g&&(n||!m);
e++)m=d[e](j,v,f),"string"==typeof m&&(!n||p[m]?m=
c:(j.dataTypes.unshift(m),m=U(b,j,v,f,m,p)));
return(n||!m)&&!p["*"]&&(m=U(b,j,v,f,"*",p)),m
}function Bb(b,j){
var v,y,d=f.ajaxSettings.flatOptions||{

};
for(v in j)j[v]!==c&&((d[v]?b:y||(y={

}))[v]=j[v]);
y&&f.extend(!0,b,y)
}function Aa(){
try{
return new b.XMLHttpRequest
}catch(t){

}
}function ra(){
return setTimeout(function(){
Ba=c
},0),Ba=f.now()
}function Cb(b,j,c){
var y,d=0,p=Ca.length,m=f.Deferred().always(function(){
delete e.elem
}),e=function(){
for(var j=Ba||ra(),j=Math.max(0,g.startTime+g.duration-j),
c=1-(j/g.duration||0),v=0,f=g.tweens.length;
v<f;
v++)g.tweens[v].run(c);
return m.notifyWith(b,[g,c,j]),1>c&&f?j:(m.resolveWith(b,[g]),!1)
},g=m.promise({
elem:b,props:f.extend({

},j),opts:f.extend(!0,{
specialEasing:{

}
},c),originalProperties:j,originalOptions:c,startTime:Ba||ra(),duration:c.duration,tweens:[],createTween:function(j,c){
var v=f.Tween(b,g.opts,j,c,g.opts.specialEasing[j]||g.opts.easing);
return g.tweens.push(v),v
},stop:function(j){
for(var c=0,v=j?g.tweens.length:0;
c<v;
c++)g.tweens[c].run(1);

return j?m.resolveWith(b,[g,j]):m.rejectWith(b,[g,j]),this
}
});
j=g.props;
c=g.opts.specialEasing;
var n,q,Y,s;
for(y in j)if(n=f.camelCase(y),q=c[n],Y=j[y],f.isArray(Y)&&(q=Y[1],Y=j[y]=Y[0]),y!==n&&(j[n]=Y,delete j[y]),(s=f.cssHooks[n])&&"expand"in s)for(y in Y=s.expand(Y),delete j[n],Y)y in j||(j[y]=Y[y],c[y]=q);
else c[n]=q;
for(;
d<p;
d++)if(y=Ca[d].call(g,b,j,g.opts))return y;
var l=g;
f.each(j,function(b,t){
for(var j=(sa[b]||[]).concat(sa["*"]),c=0,v=j.length;
c<v&&!j[c].call(l,b,t);
c++);

});
return f.isFunction(g.opts.start)&&
g.opts.start.call(b,g),f.fx.timer(f.extend(e,{
anim:g,queue:g.opts.queue,elem:b
})),g.progress(g.opts.progress).done(g.opts.done,g.opts.complete).fail(g.opts.fail).always(g.opts.always)
}function R(b,j,c,f,d){
return new R.prototype.init(b,j,c,f,d)
}function Da(b,j){
var c,f={
height:b
},d=0;
for(j=j?1:0;
4>d;
d+=2-j)c=ea[d],f["margin"+c]=f["padding"+c]=b;
return j&&(f.opacity=f.width=b),f
}function Db(b){
return f.isWindow(b)?b:9===b.nodeType?b.defaultView||b.parentWindow:!1
}var Eb,Ea,D=b.document,zc=b.location,
Ac=b.navigator,Bc=b.jQuery,Cc=b.$,Fb=Array.prototype.push,aa=Array.prototype.slice,Gb=Array.prototype.indexOf,Dc=Object.prototype.toString,bb=Object.prototype.hasOwnProperty,cb=String.prototype.trim,f=function(b,j){
return new f.fn.init(b,j,Eb)
},Fa=/[\-+]?(?:\d*\.|)\d+(?:[eE][\-+]?\d+|)/.source,Ec=/\S/,fa=/\s+/,Fc=/^[\s\uFEFF\xA0]+|[\s\uFEFF\xA0]+$/g,Gc=/^(?:[^#<]*(<[\w\W]+>)[^>]*$|#([\w\-]*)$)/,Hb=/^<(\w+)\s*\/?>(?:<\/\1>|)$/,Hc=/^[\],:{

}\s]*$/,Ic=/(?:^|:|,)(?:\s*\[)+/g,Jc=/\\(?:["\\\/bfnrt]|u[\da-fA-F]{
4
})/g,
Kc=/"[^"\\\r\n]*"|true|false|null|-?(?:\d\d*\.|)\d+(?:[eE][\-+]?\d+|)/g,Lc=/^-ms-/,Mc=/-([\da-z])/gi,Nc=function(b,j){
return(j+"").toUpperCase()
},Ga=function(){
D.addEventListener?(D.removeEventListener("DOMContentLoaded",Ga,!1),f.ready()):"complete"===D.readyState&&(D.detachEvent("onreadystatechange",Ga),f.ready())
},Ib={

};
f.fn=f.prototype={
constructor:f,init:function(b,j,v){
var d,A;
if(!b)return this;
if(b.nodeType)return this.context=this[0]=b,this.length=1,this;
if("string"==typeof b){
"<"===b.charAt(0)&&
">"===b.charAt(b.length-1)&&3<=b.length?d=[null,b,null]:d=Gc.exec(b);
if(d&&(d[1]||!j)){
if(d[1])return j=j instanceof f?j[0]:j,A=j&&j.nodeType?j.ownerDocument||j:D,b=f.parseHTML(d[1],A,!0),Hb.test(d[1])&&f.isPlainObject(j)&&this.attr.call(b,j,!0),f.merge(this,b);
if((j=D.getElementById(d[2]))&&j.parentNode){
if(j.id!==d[2])return v.find(b);
this.length=1;
this[0]=j
}return this.context=D,this.selector=b,this
}return!j||j.jquery?(j||v).find(b):this.constructor(j).find(b)
}return f.isFunction(b)?v.ready(b):
(b.selector!==c&&(this.selector=b.selector,this.context=b.context),f.makeArray(b,this))
},selector:"",jquery:"1.8.2",length:0,size:function(){
return this.length
},toArray:function(){
return aa.call(this)
},get:function(b){
return null==b?this.toArray():0>b?this[this.length+b]:this[b]
},pushStack:function(b,j,c){
b=f.merge(this.constructor(),b);
return b.prevObject=this,b.context=this.context,"find"===j?b.selector=this.selector+(this.selector?" ":"")+c:j&&(b.selector=this.selector+"."+j+"("+c+")"),b
},each:function(b,
j){
return f.each(this,b,j)
},ready:function(b){
return f.ready.promise().done(b),this
},eq:function(b){
return b=+b,-1===b?this.slice(b):this.slice(b,b+1)
},first:function(){
return this.eq(0)
},last:function(){
return this.eq(-1)
},slice:function(){
return this.pushStack(aa.apply(this,arguments),"slice",aa.call(arguments).join(","))
},map:function(b){
return this.pushStack(f.map(this,function(j,c){
return b.call(j,c,j)
}))
},end:function(){
return this.prevObject||this.constructor(null)
},push:Fb,sort:[].sort,splice:[].splice
};

f.fn.init.prototype=f.fn;
f.extend=f.fn.extend=function(){
var b,j,v,d,A,p,m=arguments[0]||{

},e=1,g=arguments.length,n=!1;
"boolean"==typeof m&&(n=m,m=arguments[1]||{

},e=2);
"object"!=typeof m&&!f.isFunction(m)&&(m={

});
for(g===e&&(m=this,--e);
e<g;
e++)if(null!=(b=arguments[e]))for(j in b)v=m[j],d=b[j],m!==d&&(n&&d&&(f.isPlainObject(d)||(A=f.isArray(d)))?(A?(A=!1,p=v&&f.isArray(v)?v:[]):p=v&&f.isPlainObject(v)?v:{

},m[j]=f.extend(n,p,d)):d!==c&&(m[j]=d));
return m
};
f.extend({
noConflict:function(t){
return b.$===
f&&(b.$=Cc),t&&b.jQuery===f&&(b.jQuery=Bc),f
},isReady:!1,readyWait:1,holdReady:function(b){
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
return!isNaN(parseFloat(b))&&
isFinite(b)
},type:function(b){
return null==b?String(b):Ib[Dc.call(b)]||"object"
},isPlainObject:function(b){
if(!b||"object"!==f.type(b)||b.nodeType||f.isWindow(b))return!1;
try{
if(b.constructor&&!bb.call(b,"constructor")&&!bb.call(b.constructor.prototype,"isPrototypeOf"))return!1
}catch(j){
return!1
}for(var v in b);
return v===c||bb.call(b,v)
},isEmptyObject:function(b){
for(var j in b)return!1;
return!0
},error:function(b){
throw Error(b);

},parseHTML:function(b,j,c){
var d;
return!b||"string"!=typeof b?null:
("boolean"==typeof j&&(c=j,j=0),j=j||D,(d=Hb.exec(b))?[j.createElement(d[1])]:(d=f.buildFragment([b],j,c?null:[]),f.merge([],(d.cacheable?f.clone(d.fragment):d.fragment).childNodes)))
},parseJSON:function(t){
if(!t||"string"!=typeof t)return null;
t=f.trim(t);
if(b.JSON&&b.JSON.parse)return b.JSON.parse(t);
if(Hc.test(t.replace(Jc,"@").replace(Kc,"]").replace(Ic,"")))return(new Function("return "+t))();
f.error("Invalid JSON: "+t)
},parseXML:function(t){
var j,v;
if(!t||"string"!=typeof t)return null;
try{
b.DOMParser?
(v=new DOMParser,j=v.parseFromString(t,"text/xml")):(j=new ActiveXObject("Microsoft.XMLDOM"),j.async="false",j.loadXML(t))
}catch(d){
j=c
}return(!j||!j.documentElement||j.getElementsByTagName("parsererror").length)&&f.error("Invalid XML: "+t),j
},noop:function(){

},globalEval:function(t){
t&&Ec.test(t)&&(b.execScript||function(t){
b.eval.call(b,t)
})(t)
},camelCase:function(b){
return b.replace(Lc,"ms-").replace(Mc,Nc)
},nodeName:function(b,j){
return b.nodeName&&b.nodeName.toLowerCase()===j.toLowerCase()
},
each:function(b,j,v){
var d,A=0,p=b.length,m=p===c||f.isFunction(b);
if(v)if(m)for(d in b){
if(!1===j.apply(b[d],v))break
}else for(;
A<p&&!1!==j.apply(b[A++],v);
);
else if(m)for(d in b){
if(!1===j.call(b[d],d,b[d]))break
}else for(;
A<p&&!1!==j.call(b[A],A,b[A++]);
);
return b
},trim:cb&&!cb.call("\ufeff\u00a0")?function(b){
return null==b?"":cb.call(b)
}:function(b){
return null==b?"":(b+"").replace(Fc,"")
},makeArray:function(b,j){
var c,d=j||[];
return null!=b&&(c=f.type(b),null==b.length||"string"===c||"function"===
c||"regexp"===c||f.isWindow(b)?Fb.call(d,b):f.merge(d,b)),d
},inArray:function(b,j,c){
var f;
if(j){
if(Gb)return Gb.call(j,b,c);
f=j.length;
for(c=c?0>c?Math.max(0,f+c):c:0;
c<f;
c++)if(c in j&&j[c]===b)return c
}return-1
},merge:function(b,j){
var v=j.length,f=b.length,d=0;
if("number"==typeof v)for(;
d<v;
d++)b[f++]=j[d];
else for(;
j[d]!==c;
)b[f++]=j[d++];
return b.length=f,b
},grep:function(b,j,c){
var f,d=[],p=0,m=b.length;
for(c=!!c;
p<m;
p++)f=!!j(b[p],p),c!==f&&d.push(b[p]);
return d
},map:function(b,j,v){
var d,
A,p=[],m=0,e=b.length;
if(b instanceof f||e!==c&&"number"==typeof e&&(0<e&&b[0]&&b[e-1]||0===e||f.isArray(b)))for(;
m<e;
m++)d=j(b[m],m,v),null!=d&&(p[p.length]=d);
else for(A in b)d=j(b[A],A,v),null!=d&&(p[p.length]=d);
return p.concat.apply([],p)
},guid:1,proxy:function(b,j){
var v,d,A;
return"string"==typeof j&&(v=b[j],j=b,b=v),f.isFunction(b)?(d=aa.call(arguments,2),A=function(){
return b.apply(j,d.concat(aa.call(arguments)))
},A.guid=b.guid=b.guid||f.guid++,A):c
},access:function(b,j,v,d,A,p,m){
var e,g=
null==v,n=0,q=b.length;
if(v&&"object"==typeof v){
for(n in v)f.access(b,j,n,v[n],1,p,d);
A=1
}else if(d!==c){
e=m===c&&f.isFunction(d);
g&&(e?(e=j,j=function(b,t,j){
return e.call(f(b),j)
}):(j.call(b,d),j=null));
if(j)for(;
n<q;
n++)j(b[n],v,e?d.call(b[n],n,j(b[n],v)):d,m);
A=1
}return A?b:g?j.call(b):q?j(b[0],v):p
},now:function(){
return(new Date).getTime()
}
});
f.ready.promise=function(t){
if(!Ea)if(Ea=f.Deferred(),"complete"===D.readyState)setTimeout(f.ready,1);
else if(D.addEventListener)D.addEventListener("DOMContentLoaded",
Ga,!1),b.addEventListener("load",f.ready,!1);
else{
D.attachEvent("onreadystatechange",Ga);
b.attachEvent("onload",f.ready);
var j=!1;
try{
j=null==b.frameElement&&D.documentElement
}catch(c){

}j&&j.doScroll&&function A(){
if(!f.isReady){
try{
j.doScroll("left")
}catch(b){
return setTimeout(A,50)
}f.ready()
}
}()
}return Ea.promise(t)
};
f.each("Boolean Number String Function Array Date RegExp Object".split(" "),function(b,j){
Ib["[object "+j+"]"]=j.toLowerCase()
});
Eb=f(D);
var Jb={

};
f.Callbacks=function(b){
var j;
if("string"==
typeof b){
if(!(j=Jb[b])){
j=b;
var v=Jb[j]={

};
j=(f.each(j.split(fa),function(b,t){
v[t]=!0
}),v)
}
}else j=f.extend({

},b);
b=j;
var d,A,p,m,e,g,n=[],q=!b.once&&[],s=function(j){
d=b.memory&&j;
A=!0;
g=m||0;
m=0;
e=n.length;
for(p=!0;
n&&g<e;
g++)if(!1===n[g].apply(j[0],j[1])&&b.stopOnFalse){
d=!1;
break
}p=!1;
n&&(q?q.length&&s(q.shift()):d?n=[]:l.disable())
},l={
add:function(){
if(n){
var j=n.length;
(function yc(j){
f.each(j,function(j,c){
var v=f.type(c);
"function"===v&&(!b.unique||!l.has(c))?n.push(c):c&&c.length&&"string"!==
v&&yc(c)
})
})(arguments);
p?e=n.length:d&&(m=j,s(d))
}return this
},remove:function(){
return n&&f.each(arguments,function(b,t){
for(var j;
-1<(j=f.inArray(t,n,j));
)n.splice(j,1),p&&(j<=e&&e--,j<=g&&g--)
}),this
},has:function(b){
return-1<f.inArray(b,n)
},empty:function(){
return n=[],this
},disable:function(){
return n=q=d=c,this
},disabled:function(){
return!n
},lock:function(){
return q=c,d||l.disable(),this
},locked:function(){
return!q
},fireWith:function(b,t){
return t=t||[],t=[b,t.slice?t.slice():t],n&&(!A||q)&&
(p?q.push(t):s(t)),this
},fire:function(){
return l.fireWith(this,arguments),this
},fired:function(){
return!!A
}
};
return l
};
f.extend({
Deferred:function(b){
var j=[["resolve","done",f.Callbacks("once memory"),"resolved"],["reject","fail",f.Callbacks("once memory"),"rejected"],["notify","progress",f.Callbacks("memory")]],c="pending",d={
state:function(){
return c
},always:function(){
return A.done(arguments).fail(arguments),this
},then:function(){
var b=arguments;
return f.Deferred(function(t){
f.each(j,function(j,
c){
var v=c[0],d=b[j];
A[c[1]](f.isFunction(d)?function(){
var b=d.apply(this,arguments);
b&&f.isFunction(b.promise)?b.promise().done(t.resolve).fail(t.reject).progress(t.notify):t[v+"With"](this===A?t:this,[b])
}:t[v])
});
b=null
}).promise()
},promise:function(b){
return null!=b?f.extend(b,d):d
}
},A={

};
return d.pipe=d.then,f.each(j,function(b,t){
var f=t[2],e=t[3];
d[t[1]]=f.add;
e&&f.add(function(){
c=e
},j[b^1][2].disable,j[2][2].lock);
A[t[0]]=f.fire;
A[t[0]+"With"]=f.fireWith
}),d.promise(A),b&&b.call(A,A),A
},
when:function(b){
var j=0,c=aa.call(arguments),d=c.length,A=1!==d||b&&f.isFunction(b.promise)?d:0,p=1===A?b:f.Deferred(),m=function(b,t,j){
return function(c){
t[b]=this;
j[b]=1<arguments.length?aa.call(arguments):c;
j===e?p.notifyWith(t,j):--A||p.resolveWith(t,j)
}
},e,g,n;
if(1<d){
e=Array(d);
g=Array(d);
for(n=Array(d);
j<d;
j++)c[j]&&f.isFunction(c[j].promise)?c[j].promise().done(m(j,n,c)).fail(p.reject).progress(m(j,g,e)):--A
}return A||p.resolveWith(n,c),p.promise()
}
});
var Oc=f,db,O,Ha,ga,Ia,Ja,S,ha,Ka,eb,
ta,Kb,K=D.createElement("div");
K.setAttribute("className","t");
K.innerHTML="  <link/><table></table><a href='/a'>a</a><input type='checkbox'/>";
Ha=K.getElementsByTagName("*");
ga=K.getElementsByTagName("a")[0];
ga.style.cssText="top:1px;
float:left;
opacity:.5";
if(!Ha||!Ha.length)db={

};
else{
Ia=D.createElement("select");
Ja=Ia.appendChild(D.createElement("option"));
S=K.getElementsByTagName("input")[0];
O={
leadingWhitespace:3===K.firstChild.nodeType,tbody:!K.getElementsByTagName("tbody").length,htmlSerialize:!!K.getElementsByTagName("link").length,
style:/top/.test(ga.getAttribute("style")),hrefNormalized:"/a"===ga.getAttribute("href"),opacity:/^0.5/.test(ga.style.opacity),cssFloat:!!ga.style.cssFloat,checkOn:"on"===S.value,optSelected:Ja.selected,getSetAttribute:"t"!==K.className,enctype:!!D.createElement("form").enctype,html5Clone:"<:nav></:nav>"!==D.createElement("nav").cloneNode(!0).outerHTML,boxModel:"CSS1Compat"===D.compatMode,submitBubbles:!0,changeBubbles:!0,focusinBubbles:!1,deleteExpando:!0,noCloneEvent:!0,inlineBlockNeedsLayout:!1,
shrinkWrapBlocks:!1,reliableMarginRight:!0,boxSizingReliable:!0,pixelPosition:!1
};
S.checked=!0;
O.noCloneChecked=S.cloneNode(!0).checked;
Ia.disabled=!0;
O.optDisabled=!Ja.disabled;
try{
delete K.test
}catch(Qd){
O.deleteExpando=!1
}!K.addEventListener&&K.attachEvent&&K.fireEvent&&(K.attachEvent("onclick",Kb=function(){
O.noCloneEvent=!1
}),K.cloneNode(!0).fireEvent("onclick"),K.detachEvent("onclick",Kb));
S=D.createElement("input");
S.value="t";
S.setAttribute("type","radio");
O.radioValue="t"===S.value;
S.setAttribute("checked",
"checked");
S.setAttribute("name","t");
K.appendChild(S);
ha=D.createDocumentFragment();
ha.appendChild(K.lastChild);
O.checkClone=ha.cloneNode(!0).cloneNode(!0).lastChild.checked;
O.appendChecked=S.checked;
ha.removeChild(S);
ha.appendChild(K);
if(K.attachEvent)for(eb in{
submit:!0,change:!0,focusin:!0
})Ka="on"+eb,(ta=Ka in K)||(K.setAttribute(Ka,"return;
"),ta="function"==typeof K[Ka]),O[eb+"Bubbles"]=ta;
db=(f(function(){
var t,j,c,f,d=D.getElementsByTagName("body")[0];
d&&(t=D.createElement("div"),t.style.cssText=
"visibility:hidden;
border:0;
width:0;
height:0;
position:static;
top:0;
margin-top:1px",d.insertBefore(t,d.firstChild),j=D.createElement("div"),t.appendChild(j),j.innerHTML="<table><tr><td></td><td>t</td></tr></table>",c=j.getElementsByTagName("td"),c[0].style.cssText="padding:0;
margin:0;
border:0;
display:none",ta=0===c[0].offsetHeight,c[0].style.display="",c[1].style.display="none",O.reliableHiddenOffsets=ta&&0===c[0].offsetHeight,j.innerHTML="",j.style.cssText="box-sizing:border-box;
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
O.boxSizing=4===j.offsetWidth,O.doesNotIncludeMarginInBodyOffset=1!==d.offsetTop,b.getComputedStyle&&(O.pixelPosition="1%"!==(b.getComputedStyle(j,null)||{

}).top,O.boxSizingReliable="4px"===(b.getComputedStyle(j,null)||{
width:"4px"
}).width,f=D.createElement("div"),f.style.cssText=j.style.cssText="padding:0;
margin:0;
border:0;
display:block;
overflow:hidden;
",f.style.marginRight=f.style.width="0",j.style.width="1px",j.appendChild(f),O.reliableMarginRight=!parseFloat((b.getComputedStyle(f,null)||{

}).marginRight)),
"undefined"!=typeof j.style.zoom&&(j.innerHTML="",j.style.cssText="padding:0;
margin:0;
border:0;
display:block;
overflow:hidden;
width:1px;
padding:1px;
display:inline;
zoom:1",O.inlineBlockNeedsLayout=3===j.offsetWidth,j.style.display="block",j.style.overflow="visible",j.innerHTML="<div></div>",j.firstChild.style.width="5px",O.shrinkWrapBlocks=3!==j.offsetWidth,t.style.zoom=1),d.removeChild(t))
}),ha.removeChild(K),Ha=ga=Ia=Ja=S=ha=K=null,O)
}Oc.support=db;
var uc=/(?:\{
[\s\S]*\
}|\[[\s\S]*\])$/,tc=/([A-Z])/g;

f.extend({
cache:{

},deletedIds:[],uuid:0,expando:"jQuery"+(f.fn.jquery+Math.random()).replace(/\D/g,""),noData:{
embed:!0,object:"clsid:D27CDB6E-AE6D-11cf-96B8-444553540000",applet:!0
},hasData:function(b){
return b=b.nodeType?f.cache[b[f.expando]]:b[f.expando],!!b&&!e(b)
},data:function(b,j,v,d){
if(f.acceptData(b)){
var A,p,m=f.expando,e="string"==typeof j,g=b.nodeType,n=g?f.cache:b,q=g?b[m]:b[m]&&m;
if(q&&n[q]&&(d||n[q].data)||!(e&&v===c)){
q||(g?b[m]=q=f.deletedIds.pop()||f.guid++:q=m);
n[q]||(n[q]={

},
g||(n[q].toJSON=f.noop));
if("object"==typeof j||"function"==typeof j)d?n[q]=f.extend(n[q],j):n[q].data=f.extend(n[q].data,j);
return A=n[q],d||(A.data||(A.data={

}),A=A.data),v!==c&&(A[f.camelCase(j)]=v),e?(p=A[j],null==p&&(p=A[f.camelCase(j)])):p=A,p
}
}
},removeData:function(b,j,c){
if(f.acceptData(b)){
var d,A,p,m=b.nodeType,n=m?f.cache:b,g=m?b[f.expando]:f.expando;
if(n[g]){
if(j&&(d=c?n[g]:n[g].data)){
f.isArray(j)||(j in d?j=[j]:(j=f.camelCase(j),j in d?j=[j]:j=j.split(" ")));
A=0;
for(p=j.length;
A<p;
A++)delete d[j[A]];

if(!(c?e:f.isEmptyObject)(d))return
}if(c||!(delete n[g].data,!e(n[g])))m?f.cleanData([b],!0):f.support.deleteExpando||n!=n.window?delete n[g]:n[g]=null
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
var v,y,A,p,m,e=this[0],n=0,g=null;
if(b===c){
if(this.length&&(g=f.data(e),1===e.nodeType&&!f._data(e,"parsedAttrs"))){
A=e.attributes;
for(m=A.length;
n<
m;
n++)p=A[n].name,p.indexOf("data-")||(p=f.camelCase(p.substring(5)),d(e,p,g[p]));
f._data(e,"parsedAttrs",!0)
}return g
}return"object"==typeof b?this.each(function(){
f.data(this,b)
}):(v=b.split(".",2),v[1]=v[1]?"."+v[1]:"",y=v[1]+"!",f.access(this,function(j){
if(j===c)return g=this.triggerHandler("getData"+y,[v[0]]),g===c&&e&&(g=f.data(e,b),g=d(e,b,g)),g===c&&v[1]?this.data(v[0]):g;
v[1]=j;
this.each(function(){
var c=f(this);
c.triggerHandler("setData"+y,v);
f.data(this,b,j);
c.triggerHandler("changeData"+
y,v)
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
var c=f.queue(b,j),d=c.length,A=c.shift(),e=f._queueHooks(b,j),m=function(){
f.dequeue(b,j)
};
"inprogress"===A&&(A=c.shift(),d--);
A&&("fx"===j&&c.unshift("inprogress"),delete e.stop,A.call(b,m,e));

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
var f=setTimeout(j,b);
c.stop=function(){
clearTimeout(f)
}
})
},clearQueue:function(b){
return this.queue(b||"fx",[])
},promise:function(b,j){
var d,y=1,A=f.Deferred(),e=this,m=this.length,g=function(){
--y||A.resolveWith(e,[e])
};
"string"!=typeof b&&(j=b,b=c);
for(b=b||"fx";
m--;
)(d=f._data(e[m],b+"queueHooks"))&&d.empty&&(y++,d.empty.add(g));
return g(),A.promise(j)
}
});
var ba,Lb,Mb,Nb=/[\t\r\n]/g,Pc=/\r/g,Qc=/^(?:button|input)$/i,
Rc=/^(?:button|input|object|select|textarea)$/i,Sc=/^a(?:rea|)$/i,Ob=/^(?:autofocus|autoplay|async|checked|controls|defer|disabled|hidden|loop|multiple|open|readonly|required|scoped|selected)$/i,Pb=f.support.getSetAttribute;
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
var j,c,d,A,e,m,g;
if(f.isFunction(b))return this.each(function(j){
f(this).addClass(b.call(this,j,this.className))
});
if(b&&"string"==typeof b){
j=b.split(fa);
c=0;
for(d=this.length;
c<d;
c++)if(A=this[c],1===A.nodeType)if(!A.className&&1===j.length)A.className=b;
else{
e=" "+A.className+" ";
m=0;
for(g=j.length;
m<g;
m++)0>e.indexOf(" "+j[m]+" ")&&(e+=j[m]+" ");
A.className=f.trim(e)
}
}return this
},removeClass:function(b){
var j,
d,y,e,p,m,g;
if(f.isFunction(b))return this.each(function(j){
f(this).removeClass(b.call(this,j,this.className))
});
if(b&&"string"==typeof b||b===c){
j=(b||"").split(fa);
m=0;
for(g=this.length;
m<g;
m++)if(y=this[m],1===y.nodeType&&y.className){
d=(" "+y.className+" ").replace(Nb," ");
e=0;
for(p=j.length;
e<p;
e++)for(;
0<=d.indexOf(" "+j[e]+" ");
)d=d.replace(" "+j[e]+" "," ");
y.className=b?f.trim(d):""
}
}return this
},toggleClass:function(b,j){
var c=typeof b,d="boolean"==typeof j;
return f.isFunction(b)?this.each(function(c){
f(this).toggleClass(b.call(this,
c,this.className,j),j)
}):this.each(function(){
if("string"===c)for(var e,p=0,m=f(this),g=j,n=b.split(fa);
e=n[p++];
)g=d?g:!m.hasClass(e),m[g?"addClass":"removeClass"](e);
else if("undefined"===c||"boolean"===c)this.className&&f._data(this,"__className__",this.className),this.className=this.className||!1===b?"":f._data(this,"__className__")||""
})
},hasClass:function(b){
b=" "+b+" ";
for(var j=0,c=this.length;
j<c;
j++)if(1===this[j].nodeType&&0<=(" "+this[j].className+" ").replace(Nb," ").indexOf(b))return!0;

return!1
},val:function(b){
var j,d,y,e=this[0];
if(arguments.length)return y=f.isFunction(b),this.each(function(d){
var v,e=f(this);
if(1===this.nodeType&&(y?v=b.call(this,d,e.val()):v=b,null==v?v="":"number"==typeof v?v+="":f.isArray(v)&&(v=f.map(v,function(b){
return null==b?"":b+""
})),j=f.valHooks[this.type]||f.valHooks[this.nodeName.toLowerCase()],!j||!("set"in j)||j.set(this,v,"value")===c))this.value=v
});
if(e)return j=f.valHooks[e.type]||f.valHooks[e.nodeName.toLowerCase()],j&&"get"in j&&(d=j.get(e,
"value"))!==c?d:(d=e.value,"string"==typeof d?d.replace(Pc,""):null==d?"":d)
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
var j,c,d=b.selectedIndex,e=[],p=b.options,m="select-one"===b.type;
if(0>d)return null;
b=m?d:0;
for(c=m?d+1:p.length;
b<c;
b++)if(j=p[b],j.selected&&(f.support.optDisabled?!j.disabled:null===j.getAttribute("disabled"))&&(!j.parentNode.disabled||!f.nodeName(j.parentNode,"optgroup"))){
j=f(j).val();

if(m)return j;
e.push(j)
}return m&&!e.length&&p.length?f(p[d]).val():e
},set:function(b,j){
var c=f.makeArray(j);
return f(b).find("option").each(function(){
this.selected=0<=f.inArray(f(this).val(),c)
}),c.length||(b.selectedIndex=-1),c
}
}
},attrFn:{

},attr:function(b,j,d,y){
var e,p,m=b.nodeType;
if(b&&!(3===m||8===m||2===m)){
if(y&&f.isFunction(f.fn[j]))return f(b)[j](d);
if("undefined"==typeof b.getAttribute)return f.prop(b,j,d);
(y=1!==m||!f.isXMLDoc(b))&&(j=j.toLowerCase(),p=f.attrHooks[j]||(Ob.test(j)?Lb:
ba));
if(d!==c){
if(null===d){
f.removeAttr(b,j);
return
}return p&&"set"in p&&y&&(e=p.set(b,d,j))!==c?e:(b.setAttribute(j,d+""),d)
}return p&&"get"in p&&y&&null!==(e=p.get(b,j))?e:(e=b.getAttribute(j),null===e?c:e)
}
},removeAttr:function(b,j){
var c,d,e,p,m=0;
if(j&&1===b.nodeType)for(d=j.split(fa);
m<d.length;
m++)(e=d[m])&&(c=f.propFix[e]||e,p=Ob.test(e),p||f.attr(b,e,""),b.removeAttribute(Pb?e:c),p&&c in b&&(b[c]=!1))
},attrHooks:{
type:{
set:function(b,j){
if(Qc.test(b.nodeName)&&b.parentNode)f.error("type property can't be changed");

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
var y,e,p,m=b.nodeType;
if(b&&!(3===m||8===m||2===m))return p=1!==m||!f.isXMLDoc(b),p&&(j=f.propFix[j]||j,e=f.propHooks[j]),d!==c?e&&"set"in e&&(y=e.set(b,d,j))!==c?y:b[j]=d:e&&"get"in e&&null!==(y=e.get(b,j))?y:b[j]
},propHooks:{
tabIndex:{
get:function(b){
var j=b.getAttributeNode("tabindex");
return j&&j.specified?parseInt(j.value,10):Rc.test(b.nodeName)||Sc.test(b.nodeName)&&b.href?0:c
}
}
}
});
Lb={
get:function(b,
j){
var d,y=f.prop(b,j);
return!0===y||"boolean"!=typeof y&&(d=b.getAttributeNode(j))&&!1!==d.nodeValue?j.toLowerCase():c
},set:function(b,j,c){
var d;
return!1===j?f.removeAttr(b,c):(d=f.propFix[c]||c,d in b&&(b[d]=!0),b.setAttribute(c,c.toLowerCase())),c
}
};
Pb||(Mb={
name:!0,id:!0,coords:!0
},ba=f.valHooks.button={
get:function(b,j){
var d;
return d=b.getAttributeNode(j),d&&(Mb[j]?""!==d.value:d.specified)?d.value:c
},set:function(b,j,c){
var d=b.getAttributeNode(c);
return d||(d=D.createAttribute(c),b.setAttributeNode(d)),
d.value=j+""
}
},f.each(["width","height"],function(b,j){
f.attrHooks[j]=f.extend(f.attrHooks[j],{
set:function(b,c){
if(""===c)return b.setAttribute(j,"auto"),c
}
})
}),f.attrHooks.contenteditable={
get:ba.get,set:function(b,j,c){
""===j&&(j="false");
ba.set(b,j,c)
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
},set:function(b,j){
return b.style.cssText=j+""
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
set:function(b,j){
if(f.isArray(j))return b.checked=0<=f.inArray(f(b).val(),j)
}
})
});
var fb=/^(?:textarea|input|select)$/i,Qb=/^([^\.]*|)(?:\.(.+)|)$/,Tc=/(?:^|\s)hover(\.\S+|)\b/,Uc=/^key/,Vc=/^(?:mouse|contextmenu)|click/,Rb=/^(?:focusinfocus|focusoutblur)$/,Sb=function(b){
return f.event.special.hover?b:b.replace(Tc,"mouseenter$1 mouseleave$1")
};
f.event={
add:function(b,j,d,y,e){
var p,m,g,n,q,s,l,C,u;
if(!(3===b.nodeType||8===b.nodeType||!j||!d||!(p=f._data(b)))){
d.handler&&(l=d,d=l.handler,e=l.selector);

d.guid||(d.guid=f.guid++);
(g=p.events)||(p.events=g={

});
(m=p.handle)||(p.handle=m=function(b){
return"undefined"!=typeof f&&(!b||f.event.triggered!==b.type)?f.event.dispatch.apply(m.elem,arguments):c
},m.elem=b);
j=f.trim(Sb(j)).split(" ");
for(p=0;
p<j.length;
p++){
n=Qb.exec(j[p])||[];
q=n[1];
s=(n[2]||"").split(".").sort();
u=f.event.special[q]||{

};
q=(e?u.delegateType:u.bindType)||q;
u=f.event.special[q]||{

};
n=f.extend({
type:q,origType:n[1],data:y,handler:d,guid:d.guid,selector:e,needsContext:e&&f.expr.match.needsContext.test(e),
namespace:s.join(".")
},l);
C=g[q];
if(!C&&(C=g[q]=[],C.delegateCount=0,!u.setup||!1===u.setup.call(b,y,s,m)))b.addEventListener?b.addEventListener(q,m,!1):b.attachEvent&&b.attachEvent("on"+q,m);
u.add&&(u.add.call(b,n),n.handler.guid||(n.handler.guid=d.guid));
e?C.splice(C.delegateCount++,0,n):C.push(n);
f.event.global[q]=!0
}b=null
}
},global:{

},remove:function(b,j,c,d,e){
var p,m,g,n,q,s,l,C,u,z,r=f.hasData(b)&&f._data(b);
if(r&&(l=r.events)){
j=f.trim(Sb(j||"")).split(" ");
for(p=0;
p<j.length;
p++)if(m=Qb.exec(j[p])||
[],g=n=m[1],m=m[2],g){
C=f.event.special[g]||{

};
g=(d?C.delegateType:C.bindType)||g;
u=l[g]||[];
q=u.length;
m=m?RegExp("(^|\\.)"+m.split(".").sort().join("\\.(?:.*\\.|)")+"(\\.|$)"):null;
for(s=0;
s<u.length;
s++)z=u[s],(e||n===z.origType)&&(!c||c.guid===z.guid)&&(!m||m.test(z.namespace))&&(!d||d===z.selector||"**"===d&&z.selector)&&(u.splice(s--,1),z.selector&&u.delegateCount--,C.remove&&C.remove.call(b,z));
0===u.length&&q!==u.length&&((!C.teardown||!1===C.teardown.call(b,m,r.handle))&&f.removeEvent(b,
g,r.handle),delete l[g])
}else for(g in l)f.event.remove(b,g+j[p],c,d,!0);
f.isEmptyObject(l)&&(delete r.handle,f.removeData(b,"events",!0))
}
},customEvent:{
getData:!0,setData:!0,changeData:!0
},trigger:function(t,j,d,y){
if(!d||3!==d.nodeType&&8!==d.nodeType){
var e,p,m,g,n,q,s,l=t.type||t;
g=[];
if(!Rb.test(l+f.event.triggered)&&(0<=l.indexOf("!")&&(l=l.slice(0,-1),e=!0),0<=l.indexOf(".")&&(g=l.split("."),l=g.shift(),g.sort()),d&&!f.event.customEvent[l]||f.event.global[l]))if(t="object"==typeof t?t[f.expando]?
t:new f.Event(l,t):new f.Event(l),t.type=l,t.isTrigger=!0,t.exclusive=e,t.namespace=g.join("."),t.namespace_re=t.namespace?RegExp("(^|\\.)"+g.join("\\.(?:.*\\.|)")+"(\\.|$)"):null,g=0>l.indexOf(":")?"on"+l:"",d){
if(t.result=c,t.target||(t.target=d),j=null!=j?f.makeArray(j):[],j.unshift(t),n=f.event.special[l]||{

},!(n.trigger&&!1===n.trigger.apply(d,j))){
s=[[d,n.bindType||l]];
if(!y&&!n.noBubble&&!f.isWindow(d)){
p=n.delegateType||l;
e=Rb.test(p+l)?d:d.parentNode;
for(m=d;
e;
e=e.parentNode)s.push([e,p]),
m=e;
m===(d.ownerDocument||D)&&s.push([m.defaultView||m.parentWindow||b,p])
}for(p=0;
p<s.length&&!t.isPropagationStopped();
p++)e=s[p][0],t.type=s[p][1],(q=(f._data(e,"events")||{

})[t.type]&&f._data(e,"handle"))&&q.apply(e,j),(q=g&&e[g])&&f.acceptData(e)&&q.apply&&!1===q.apply(e,j)&&t.preventDefault();
return t.type=l,!y&&!t.isDefaultPrevented()&&(!n._default||!1===n._default.apply(d.ownerDocument,j))&&("click"!==l||!f.nodeName(d,"a"))&&f.acceptData(d)&&g&&d[l]&&("focus"!==l&&"blur"!==l||0!==t.target.offsetWidth)&&
!f.isWindow(d)&&(m=d[g],m&&(d[g]=null),f.event.triggered=l,d[l](),f.event.triggered=c,m&&(d[g]=m)),t.result
}
}else for(p in d=f.cache,d)d[p].events&&d[p].events[l]&&f.event.trigger(t,j,d[p].handle.elem,!0)
}
},dispatch:function(t){
t=f.event.fix(t||b.event);
var j,d,e,A,p,m,g=(f._data(this,"events")||{

})[t.type]||[],n=g.delegateCount,q=aa.call(arguments),l=!t.exclusive&&!t.namespace,s=f.event.special[t.type]||{

},C=[];
q[0]=t;
t.delegateTarget=this;
if(!(s.preDispatch&&!1===s.preDispatch.call(this,t))){
if(n&&
(!t.button||"click"!==t.type))for(d=t.target;
d!=this;
d=d.parentNode||this)if(!0!==d.disabled||"click"!==t.type){
A={

};
p=[];
for(j=0;
j<n;
j++)e=g[j],m=e.selector,A[m]===c&&(A[m]=e.needsContext?0<=f(m,this).index(d):f.find(m,this,null,[d]).length),A[m]&&p.push(e);
p.length&&C.push({
elem:d,matches:p
})
}g.length>n&&C.push({
elem:this,matches:g.slice(n)
});
for(j=0;
j<C.length&&!t.isPropagationStopped();
j++){
A=C[j];
t.currentTarget=A.elem;
for(d=0;
d<A.matches.length&&!t.isImmediatePropagationStopped();
d++)if(e=A.matches[d],
l||!t.namespace&&!e.namespace||t.namespace_re&&t.namespace_re.test(e.namespace))t.data=e.data,t.handleObj=e,e=((f.event.special[e.origType]||{

}).handle||e.handler).apply(A.elem,q),e!==c&&(t.result=e,!1===e&&(t.preventDefault(),t.stopPropagation()))
}return s.postDispatch&&s.postDispatch.call(this,t),t.result
}
},props:"attrChange attrName relatedNode srcElement altKey bubbles cancelable ctrlKey currentTarget eventPhase metaKey relatedTarget shiftKey target timeStamp view which".split(" "),fixHooks:{

},
keyHooks:{
props:["char","charCode","key","keyCode"],filter:function(b,j){
return null==b.which&&(b.which=null!=j.charCode?j.charCode:j.keyCode),b
}
},mouseHooks:{
props:"button buttons clientX clientY fromElement offsetX offsetY pageX pageY screenX screenY toElement".split(" "),filter:function(b,j){
var d,f,e,p=j.button,m=j.fromElement;
return null==b.pageX&&null!=j.clientX&&(d=b.target.ownerDocument||D,f=d.documentElement,e=d.body,b.pageX=j.clientX+(f&&f.scrollLeft||e&&e.scrollLeft||0)-(f&&f.clientLeft||
e&&e.clientLeft||0),b.pageY=j.clientY+(f&&f.scrollTop||e&&e.scrollTop||0)-(f&&f.clientTop||e&&e.clientTop||0)),!b.relatedTarget&&m&&(b.relatedTarget=m===b.target?j.toElement:m),!b.which&&p!==c&&(b.which=p&1?1:p&2?3:p&4?2:0),b
}
},fix:function(b){
if(b[f.expando])return b;
var j,c,d=b,e=f.event.fixHooks[b.type]||{

},p=e.props?this.props.concat(e.props):this.props;
b=f.Event(d);
for(j=p.length;
j;
)c=p[--j],b[c]=d[c];
return b.target||(b.target=d.srcElement||D),3===b.target.nodeType&&(b.target=b.target.parentNode),
b.metaKey=!!b.metaKey,e.filter?e.filter(b,d):b
},special:{
load:{
noBubble:!0
},focus:{
delegateType:"focusin"
},blur:{
delegateType:"focusout"
},beforeunload:{
setup:function(b,j,c){
f.isWindow(this)&&(this.onbeforeunload=c)
},teardown:function(b,j){
this.onbeforeunload===j&&(this.onbeforeunload=null)
}
}
},simulate:function(b,j,c,d){
b=f.extend(new f.Event,c,{
type:b,isSimulated:!0,originalEvent:{

}
});
d?f.event.trigger(b,null,j):f.event.dispatch.call(j,b);
b.isDefaultPrevented()&&c.preventDefault()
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
if(this instanceof f.Event)b&&b.type?(this.originalEvent=b,this.type=b.type,this.isDefaultPrevented=b.defaultPrevented||!1===b.returnValue||b.getPreventDefault&&b.getPreventDefault()?l:g):this.type=b,c&&f.extend(this,c),this.timeStamp=b&&b.timeStamp||f.now(),
this[f.expando]=!0;
else return new f.Event(b,c)
};
f.Event.prototype={
preventDefault:function(){
this.isDefaultPrevented=l;
var b=this.originalEvent;
b&&(b.preventDefault?b.preventDefault():b.returnValue=!1)
},stopPropagation:function(){
this.isPropagationStopped=l;
var b=this.originalEvent;
b&&(b.stopPropagation&&b.stopPropagation(),b.cancelBubble=!0)
},stopImmediatePropagation:function(){
this.isImmediatePropagationStopped=l;
this.stopPropagation()
},isDefaultPrevented:g,isPropagationStopped:g,isImmediatePropagationStopped:g
};

f.each({
mouseenter:"mouseover",mouseleave:"mouseout"
},function(b,c){
f.event.special[b]={
delegateType:c,bindType:c,handle:function(b){
var t,d=b.relatedTarget,e=b.handleObj;
if(!d||d!==this&&!f.contains(this,d))b.type=e.origType,t=e.handler.apply(this,arguments),b.type=c;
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
if(fb.test(this.nodeName)){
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
fb.test(b.nodeName)&&!f._data(b,"_change_attached")&&(f.event.add(b,"change._change",function(b){
this.parentNode&&!b.isSimulated&&!b.isTrigger&&
f.event.simulate("change",this.parentNode,b,!0)
}),f._data(b,"_change_attached",!0))
})
},handle:function(b){
var c=b.target;
if(this!==c||b.isSimulated||b.isTrigger||"radio"!==c.type&&"checkbox"!==c.type)return b.handleObj.handler.apply(this,arguments)
},teardown:function(){
return f.event.remove(this,"._change"),!fb.test(this.nodeName)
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
on:function(b,j,d,e,A){
var p,m;
if("object"==typeof b){
"string"!=typeof j&&(d=d||j,j=c);
for(m in b)this.on(m,j,d,b[m],A);
return this
}null==d&&null==e?(e=j,d=j=c):null==e&&("string"==typeof j?(e=d,d=c):(e=d,d=j,j=c));
if(!1===e)e=g;
else if(!e)return this;
return 1===A&&(p=e,e=function(b){
return f().off(b),p.apply(this,arguments)
},e.guid=p.guid||(p.guid=f.guid++)),this.each(function(){
f.event.add(this,
b,e,d,j)
})
},one:function(b,c,d,f){
return this.on(b,c,d,f,1)
},off:function(b,j,d){
var e,A;
if(b&&b.preventDefault&&b.handleObj)return e=b.handleObj,f(b.delegateTarget).off(e.namespace?e.origType+"."+e.namespace:e.origType,e.selector,e.handler),this;
if("object"==typeof b){
for(A in b)this.off(A,j,b[A]);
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
b.guid||f.guid++,e=0,g=function(d){
var v=(f._data(this,"lastToggle"+b.guid)||0)%e;
return f._data(this,"lastToggle"+b.guid,v+1),d.preventDefault(),c[v].apply(this,arguments)||!1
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
f.fn[c]=function(b,t){
return null==t&&(t=b,b=null),0<arguments.length?this.on(c,null,b,t):this.trigger(c)
};
Uc.test(c)&&(f.event.fixHooks[c]=f.event.keyHooks);
Vc.test(c)&&(f.event.fixHooks[c]=f.event.mouseHooks)
});
var Wc=b,G=function(b,c,d,f){
d=d||[];
c=c||W;
var e,p,m,g,n=c.nodeType;
if(!b||"string"!=typeof b)return d;
if(1!==n&&9!==n)return[];
m=La(c);
if(!m&&!f&&(e=Xc.exec(b)))if(g=e[1])if(9===n){
p=c.getElementById(g);
if(!p||!p.parentNode)return d;
if(p.id===g)return d.push(p),d
}else{
if(c.ownerDocument&&
(p=c.ownerDocument.getElementById(g))&&Tb(c,p)&&p.id===g)return d.push(p),d
}else{
if(e[2])return na.apply(d,oa.call(c.getElementsByTagName(b),0)),d;
if((g=e[3])&&Ub&&c.getElementsByClassName)return na.apply(d,oa.call(c.getElementsByClassName(g),0)),d
}return gb(b.replace(Ma,"$1"),c,d,f,m)
},ua=function(b){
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
for(var e,p=b([],d.length,c),m=p.length;
m--;
)d[e=p[m]]&&(d[e]=!(f[e]=d[e]))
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
var d,f,e,p,m,g,n;
if(m=Wb[N][b])return c?0:m.slice(0);
m=b;
g=[];
for(n=H.preFilter;
m;
){
if(!d||(f=Yc.exec(m)))f&&(m=m.slice(f[0].length)),g.push(e=[]);
d=!1;
if(f=Zc.exec(m))e.push(d=new Xb(f.shift())),m=m.slice(d.length),d.type=f[0].replace(Ma," ");
for(p in H.filter)(f=Oa[p].exec(m))&&
(!n[p]||(f=n[p](f,W,!0)))&&(e.push(d=new Xb(f.shift())),m=m.slice(d.length),d.type=p,d.matches=f);
if(!d)break
}return c?m.length:m?G.error(b):Wb(b,g).slice(0)
},ib=function(b,c,d){
var f=c.dir,e=d&&"parentNode"===c.dir,p=$c++;
return c.first?function(c,j,d){
for(;
c=c[f];
)if(e||1===c.nodeType)return b(c,j,d)
}:function(c,j,d){
if(d)for(;
c=c[f];
){
if((e||1===c.nodeType)&&b(c,j,d))return c
}else for(var v,g=va+" "+p+" ",n=g+hb;
c=c[f];
)if(e||1===c.nodeType){
if((v=c[N])===n)return c.sizset;
if("string"==typeof v&&
0===v.indexOf(g)){
if(c.sizset)return c
}else{
c[N]=n;
if(b(c,j,d))return c.sizset=!0,c;
c.sizset=!1
}
}
}
},jb=function(b){
return 1<b.length?function(c,d,f){
for(var e=b.length;
e--;
)if(!b[e](c,d,f))return!1;
return!0
}:b[0]
},Qa=function(b,c,d,f,e){
for(var p,m=[],g=0,n=b.length,q=null!=c;
g<n;
g++)if(p=b[g])if(!d||d(p,f,e))m.push(p),q&&c.push(g);
return m
},kb=function(b,c,d,f,e,p){
return f&&!f[N]&&(f=kb(f)),e&&!e[N]&&(e=kb(e,p)),X(function(m,p,g,n){
if(!m||!e){
var q,l,s=[],C=[],u=p.length;
if(!(l=m)){
l=c||"*";
var z=
g.nodeType?[g]:g,r=[];
q=0;
for(var B=z.length;
q<B;
q++)G(l,z[q],r,m);
l=r
}z=b&&(m||!c)?Qa(l,s,b,g,n):l;
r=d?e||(m?b:u||f)?[]:p:z;
d&&d(z,r,g,n);
if(f){
l=Qa(r,C);
f(l,[],g,n);
for(g=l.length;
g--;
)if(q=l[g])r[C[g]]=!(z[C[g]]=q)
}if(m)for(g=b&&r.length;
g--;
){
if(q=r[g])m[s[g]]=!(p[s[g]]=q)
}else r=Qa(r===p?r.splice(u,r.length):r),e?e(null,p,r,n):na.apply(p,r)
}
})
},lb=function(b){
var c,d,f,e=b.length,p=H.relative[b[0].type];
d=p||H.relative[" "];
for(var m=p?1:0,g=ib(function(b){
return b===c
},d,!0),n=ib(function(b){
return-1<
Yb.call(c,b)
},d,!0),q=[function(b,d,t){
return!p&&(t||d!==Ra)||((c=d).nodeType?g(b,d,t):n(b,d,t))
}];
m<e;
m++)if(d=H.relative[b[m].type])q=[ib(jb(q),d)];
else{
d=H.filter[b[m].type].apply(null,b[m].matches);
if(d[N]){
for(f=++m;
f<e&&!H.relative[b[f].type];
f++);
return kb(1<m&&jb(q),1<m&&b.slice(0,m-1).join("").replace(Ma,"$1"),d,m<f&&lb(b.slice(m,f)),f<e&&lb(b=b.slice(f)),f<e&&b.join(""))
}q.push(d)
}return jb(q)
},gb=function(b,c,d,f,e){
var p,m,g,n,q=Pa(b);
if(!f&&1===q.length){
m=q[0]=q[0].slice(0);
if(2<m.length&&
"ID"===(g=m[0]).type&&9===c.nodeType&&!e&&H.relative[m[1].type]){
c=H.find.ID(g.matches[0].replace(ja,""),c,e)[0];
if(!c)return d;
b=b.slice(m.shift().length)
}for(p=Oa.POS.test(b)?-1:m.length-1;
0<=p;
p--){
g=m[p];
if(H.relative[n=g.type])break;
if(n=H.find[n])if(f=n(g.matches[0].replace(ja,""),mb.test(m[0].type)&&c.parentNode||c,e)){
m.splice(p,1);
b=f.length&&m.join("");
if(!b)return na.apply(d,oa.call(f,0)),d;
break
}
}
}return nb(b,q)(f,c,e,d,mb.test(b)),d
},Zb=function(){

},hb,ob,H,Sa,La,Tb,nb,pb,wa,Ra,$b=!0,
N=("sizcache"+Math.random()).replace(".",""),Xb=String,W=Wc.document,V=W.documentElement,va=0,$c=0,ad=[].pop,na=[].push,oa=[].slice,Yb=[].indexOf||function(b){
for(var c=0,d=this.length;
c<d;
c++)if(this[c]===b)return c;
return-1
},X=function(b,c){
return b[N]=null==c||c,b
},qb=function(){
var b={

},c=[];
return X(function(d,f){
return c.push(d)>H.cacheLength&&delete b[c.shift()],b[d]=f
},b)
},ac=qb(),Wb=qb(),bc=qb(),cc="\\[[\\x20\\t\\r\\n\\f]*((?:\\\\.|[-\\w]|[^\\x00-\\xa0])+)[\\x20\\t\\r\\n\\f]*(?:([*^$|!~]?=)[\\x20\\t\\r\\n\\f]*(?:(['\"])((?:\\\\.|[^\\\\])*?)\\3|("+
"(?:\\\\.|[-\\w]|[^\\x00-\\xa0])+".replace("w","w#")+")|)|)[\\x20\\t\\r\\n\\f]*\\]",rb=":((?:\\\\.|[-\\w]|[^\\x00-\\xa0])+)(?:\\((?:(['\"])((?:\\\\.|[^\\\\])*?)\\2|([^()[\\]]*|(?:(?:"+cc+")|[^:]|\\\\.)*|.*))\\)|)",Ma=/^[\x20\t\r\n\f]+|((?:^|[^\\])(?:\\.)*)[\x20\t\r\n\f]+$/g,Yc=/^[\x20\t\r\n\f]*,[\x20\t\r\n\f]*/,Zc=/^[\x20\t\r\n\f]*([\x20\t\r\n\f>+~])[\x20\t\r\n\f]*/,bd=RegExp(rb),Xc=/^(?:#([\w\-]+)|(\w+)|\.([\w\-]+))$/,mb=/[\x20\t\r\n\f]*[+~]/,cd=/h\d/i,dd=/input|select|textarea|button/i,ja=/\\(?!\\)/g,
Oa={
ID:/^#((?:\\.|[-\w]|[^\x00-\xa0])+)/,CLASS:/^\.((?:\\.|[-\w]|[^\x00-\xa0])+)/,NAME:/^\[name=['"]?((?:\\.|[-\w]|[^\x00-\xa0])+)['"]?\]/,TAG:RegExp("^("+"(?:\\\\.|[-\\w]|[^\\x00-\\xa0])+".replace("w","w*")+")"),ATTR:RegExp("^"+cc),PSEUDO:RegExp("^"+rb),POS:/:(even|odd|eq|gt|lt|nth|first|last)(?:\([\x20\t\r\n\f]*((?:-\d)?\d*)[\x20\t\r\n\f]*\)|)(?=[^-]|$)/i,CHILD:RegExp("^:(only|nth|first|last)-child(?:\\([\\x20\\t\\r\\n\\f]*(even|odd|(([+-]|)(\\d*)n|)[\\x20\\t\\r\\n\\f]*(?:([+-]|)[\\x20\\t\\r\\n\\f]*(\\d+)|))[\\x20\\t\\r\\n\\f]*\\)|)",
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
return ob=!W.getElementById(N),V.removeChild(b),c
});
try{
oa.call(V.childNodes,0)[0].nodeType
}catch(Rd){
oa=function(b){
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
Sa=G.getText=function(b){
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
La=G.isXML=function(b){
return(b=b&&(b.ownerDocument||b).documentElement)?"HTML"!==b.nodeName:!1
};
Tb=G.contains=V.contains?function(b,c){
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
G.attr=function(b,c){
var d,f=La(b);
return f||(c=c.toLowerCase()),(d=H.attrHandle[c])?d(b):f||gd?b.getAttribute(c):(d=b.getAttributeNode(c),d?"boolean"==typeof b[c]?b[c]?c:null:d.specified?d.value:null:null)
};
H=G.selectors={
cacheLength:50,createPseudo:X,match:Oa,attrHandle:fd?{

}:{
href:function(b){
return b.getAttribute("href",2)
},type:function(b){
return b.getAttribute("type")
}
},find:{
ID:ob?function(b,c,d){
if("undefined"!==typeof c.getElementById&&!d)return(b=c.getElementById(b))&&b.parentNode?
[b]:[]
}:function(b,c,d){
if("undefined"!==typeof c.getElementById&&!d)return(c=c.getElementById(b))?c.id===b||"undefined"!==typeof c.getAttributeNode&&c.getAttributeNode("id").value===b?[c]:void 0:[]
},TAG:ed?function(b,c){
if("undefined"!==typeof c.getElementsByTagName)return c.getElementsByTagName(b)
}:function(b,c){
var d=c.getElementsByTagName(b);
if("*"===b){
for(var f,e=[],g=0;
f=d[g];
g++)1===f.nodeType&&e.push(f);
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
return b[1]=b[1].toLowerCase(),"nth"===b[1]?(b[2]||G.error(b[0]),b[3]=+(b[3]?b[4]+(b[5]||1):
2*("even"===b[2]||"odd"===b[2])),b[4]=+(b[6]+b[7]||"odd"===b[2])):b[2]&&G.error(b[0]),b
},PSEUDO:function(b){
var c,d;
if(Oa.CHILD.test(b[0]))return null;
if(b[3])b[2]=b[3];
else if(c=b[4])bd.test(c)&&(d=Pa(c,!0))&&(d=c.indexOf(")",c.length-d)-c.length)&&(c=c.slice(0,d),b[0]=b[0].slice(0,d)),b[2]=c;
return b.slice(0,3)
}
},filter:{
ID:ob?function(b){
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
f=G.attr(f,b);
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
var d,f=H.pseudos[b]||H.setFilters[b.toLowerCase()]||G.error("unsupported pseudo: "+b);
return f[N]?f(c):1<f.length?(d=[b,b,"",c],H.setFilters.hasOwnProperty(b.toLowerCase())?X(function(b,d){
for(var t,e=f(b,c),v=e.length;
v--;
)t=Yb.call(b,e[v]),b[t]=!(d[t]=e[v])
}):function(b){
return f(b,0,d)
}):f
}
},pseudos:{
not:X(function(b){
var c=[],d=[],f=nb(b.replace(Ma,"$1"));

return f[N]?X(function(b,c,d,j){
j=f(b,null,j,[]);
for(var t=b.length;
t--;
)if(d=j[t])b[t]=!(c[t]=d)
}):function(b,t,e){
return c[0]=b,f(c,null,e,d),!d.pop()
}
}),has:X(function(b){
return function(c){
return 0<G(b,c).length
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
return!H.pseudos.empty(b)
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
},radio:ua("radio"),checkbox:ua("checkbox"),
file:ua("file"),password:ua("password"),image:ua("image"),submit:Vb("submit"),reset:Vb("reset"),button:function(b){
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
pb=V.compareDocumentPosition?function(b,c){
return b===c?(wa=!0,0):(!b.compareDocumentPosition||!c.compareDocumentPosition?b.compareDocumentPosition:b.compareDocumentPosition(c)&4)?-1:1
}:function(b,c){
if(b===c)return wa=
!0,0;
if(b.sourceIndex&&c.sourceIndex)return b.sourceIndex-c.sourceIndex;
var d,f,e=[],g=[];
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
)g.unshift(m),m=m.parentNode;
d=e.length;
f=g.length;
for(m=0;
m<d&&m<f;
m++)if(e[m]!==g[m])return Na(e[m],g[m]);
return m===d?Na(b,g[m],-1):Na(e[m],c,1)
};
[0,0].sort(pb);
$b=!wa;
G.uniqueSort=function(b){
var c,d=1;
wa=$b;
b.sort(pb);
if(wa)for(;
c=b[d];
d++)c===b[d-1]&&b.splice(d--,1);

return b
};
G.error=function(b){
throw Error("Syntax error, unrecognized expression: "+b);

};
nb=G.compile=function(b,c){
var d,f=[],e=[],g=bc[N][b];
if(!g){
c||(c=Pa(b));
for(d=c.length;
d--;
)g=lb(c[d]),g[N]?f.push(g):e.push(g);
var m=0<f.length,n=0<e.length,q=function(b,c,d,j,t){
var g,v,p=[],l=0,s="0",C=b&&[],u=null!=t,r=Ra,z=b||n&&H.find.TAG("*",t&&c.parentNode||c),B=va+=null==r?1:Math.E;
for(u&&(Ra=c!==W&&c,hb=q.el);
null!=(t=z[s]);
s++){
if(n&&t){
for(g=0;
v=e[g];
g++)if(v(t,c,d)){
j.push(t);
break
}u&&(va=B,hb=
++q.el)
}m&&((t=!v&&t)&&l--,b&&C.push(t))
}l+=s;
if(m&&s!==l){
for(g=0;
v=f[g];
g++)v(C,p,c,d);
if(b){
if(0<l)for(;
s--;
)!C[s]&&!p[s]&&(p[s]=ad.call(j));
p=Qa(p)
}na.apply(j,p);
u&&!b&&0<p.length&&1<l+f.length&&G.uniqueSort(j)
}return u&&(va=B,Ra=r),C
};
d=(q.el=0,m?X(q):q);
g=bc(b,d)
}return g
};
if(W.querySelectorAll){
var dc,id=gb,jd=/'|\\/g,kd=/\=[\x20\t\r\n\f]*([^'"\]]*)[\x20\t\r\n\f]*\]/g,Z=[":focus"],Ta=[":active",":focus"],Ua=V.matchesSelector||V.mozMatchesSelector||V.webkitMatchesSelector||V.oMatchesSelector||
V.msMatchesSelector;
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
gb=function(b,c,d,f,e){
if(!f&&!e&&(!Z||!Z.test(b))){
var g,m,n=!0,q=N;
m=c;
g=9===c.nodeType&&b;
if(1===c.nodeType&&"object"!==c.nodeName.toLowerCase()){
g=Pa(b);
(n=c.getAttribute("id"))?q=n.replace(jd,"\\$&"):c.setAttribute("id",q);
q="[id='"+q+"'] ";
for(m=g.length;
m--;
)g[m]=q+g[m].join("");
m=mb.test(b)&&c.parentNode||c;
g=g.join(",")
}if(g)try{
return na.apply(d,oa.call(m.querySelectorAll(g),0)),d
}catch(l){

}finally{
n||c.removeAttribute("id")
}
}return id(b,c,d,f,e)
};
Ua&&
(ca(function(b){
dc=Ua.call(b,"div");
try{
Ua.call(b,"[test!='']:sizzle"),Ta.push("!=",rb)
}catch(c){

}
}),Ta=RegExp(Ta.join("|")),G.matchesSelector=function(b,c){
c=c.replace(kd,"='$1']");
if(!La(b)&&!Ta.test(c)&&(!Z||!Z.test(c)))try{
var d=Ua.call(b,c);
if(d||dc||b.document&&11!==b.document.nodeType)return d
}catch(f){

}return 0<G(c,null,null,[b]).length
})
}H.pseudos.nth=H.pseudos.eq;
H.filters=Zb.prototype=H.pseudos;
H.setFilters=new Zb;
G.attr=f.attr;
f.find=G;
f.expr=G.selectors;
f.expr[":"]=f.expr.pseudos;
f.unique=
G.uniqueSort;
f.text=G.getText;
f.isXMLDoc=G.isXML;
f.contains=G.contains;
var ld=/Until$/,md=/^(?:parents|prev(?:Until|All))/,vc=/^.[^:#\[\.,]*$/,ec=f.expr.match.needsContext,nd={
children:!0,contents:!0,next:!0,prev:!0
};
f.fn.extend({
find:function(b){
var c,d,e,g,n,m,q=this;
if("string"!=typeof b)return f(b).filter(function(){
c=0;
for(d=q.length;
c<d;
c++)if(f.contains(q[c],this))return!0
});
m=this.pushStack("","find",b);
c=0;
for(d=this.length;
c<d;
c++)if(e=m.length,f.find(b,this[c],m),0<c)for(g=e;
g<m.length;
g++)for(n=
0;
n<e;
n++)if(m[n]===m[g]){
m.splice(g--,1);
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
return this.pushStack(u(this,b,!1),"not",b)
},filter:function(b){
return this.pushStack(u(this,b,!0),"filter",b)
},is:function(b){
return!!b&&("string"==typeof b?ec.test(b)?0<=f(b,this.context).index(this[0]):0<f.filter(b,this).length:0<this.filter(b).length)
},closest:function(b,c){
for(var d,e=0,g=this.length,
n=[],m=ec.test(b)||"string"!=typeof b?f(b,c||this.context):0;
e<g;
e++)for(d=this[e];
d&&d.ownerDocument&&d!==c&&11!==d.nodeType;
){
if(m?-1<m.index(d):f.find.matchesSelector(d,b)){
n.push(d);
break
}d=d.parentNode
}return n=1<n.length?f.unique(n):n,this.pushStack(n,"closest",b)
},index:function(b){
return b?"string"==typeof b?f.inArray(this[0],f(b)):f.inArray(b.jquery?b[0]:b,this):this[0]&&this[0].parentNode?this.prevAll().length:-1
},add:function(b,c){
var d="string"==typeof b?f(b,c):f.makeArray(b&&b.nodeType?
[b]:b),e=f.merge(this.get(),d);
return this.pushStack(x(d[0])||x(e[0])?e:f.unique(e))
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
var g=f.map(this,c,d);
return ld.test(b)||
(e=d),e&&"string"==typeof e&&(g=f.filter(e,g)),g=1<this.length&&!nd[b]?f.unique(g):g,1<this.length&&md.test(b)&&(g=g.reverse()),this.pushStack(g,b,aa.call(arguments).join(","))
}
});
f.extend({
filter:function(b,c,d){
return d&&(b=":not("+b+")"),1===c.length?f.find.matchesSelector(c[0],b)?[c[0]]:[]:f.find.matches(b,c)
},dir:function(b,d,e){
var g=[];
for(b=b[d];
b&&9!==b.nodeType&&(e===c||1!==b.nodeType||!f(b).is(e));
)1===b.nodeType&&g.push(b),b=b[d];
return g
},sibling:function(b,c){
for(var d=[];
b;
b=b.nextSibling)1===
b.nodeType&&b!==c&&d.push(b);
return d
}
});
var yb="abbr|article|aside|audio|bdi|canvas|data|datalist|details|figcaption|figure|footer|header|hgroup|mark|meter|nav|output|progress|section|summary|time|video",od=/ jQuery\d+="(?:null|\d+)"/g,sb=/^\s+/,fc=/<(?!area|br|col|embed|hr|img|input|link|meta|param)(([\w:]+)[^>]*)\/>/gi,gc=/<([\w:]+)/,pd=/<tbody/i,qd=/<|&#?\w+;
/,rd=/<(?:script|style|link)/i,sd=/<(?:script|object|embed|option|style)/i,tb=RegExp("<(?:"+yb+")[\\s/>]","i"),zb=/^(?:checkbox|radio)$/,
hc=/checked\s*(?:[^=]|=\s*.checked.)/i,td=/\/(java|ecma)script/i,ud=/^\s*<!(?:\[CDATA\[|\-\-)|[\]\-]{
2
}>\s*$/g,T={
option:[1,"<select multiple='multiple'>","</select>"],legend:[1,"<fieldset>","</fieldset>"],thead:[1,"<table>","</table>"],tr:[2,"<table><tbody>","</tbody></table>"],td:[3,"<table><tbody><tr>","</tr></tbody></table>"],col:[2,"<table><tbody></tbody><colgroup>","</colgroup></table>"],area:[1,"<map>","</map>"],_default:[0,"",""]
},ic=B(D),ub=ic.appendChild(D.createElement("div"));
T.optgroup=
T.option;
T.tbody=T.tfoot=T.colgroup=T.caption=T.thead;
T.th=T.td;
f.support.htmlSerialize||(T._default=[1,"X<div>","</div>"]);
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
if(!x(this[0]))return this.domManip(arguments,!1,function(b){
this.parentNode.insertBefore(b,this)
});
if(arguments.length){
var b=f.clean(arguments);
return this.pushStack(f.merge(b,
this),"before",this.selector)
}
},after:function(){
if(!x(this[0]))return this.domManip(arguments,!1,function(b){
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

},e=0,t=this.length;
if(b===c)return 1===d.nodeType?d.innerHTML.replace(od,""):c;
if("string"==typeof b&&!rd.test(b)&&(f.support.htmlSerialize||!tb.test(b))&&(f.support.leadingWhitespace||!sb.test(b))&&
!T[(gc.exec(b)||["",""])[1].toLowerCase()]){
b=b.replace(fc,"<$1></$2>");
try{
for(;
e<t;
e++)d=this[e]||{

},1===d.nodeType&&(f.cleanData(d.getElementsByTagName("*")),d.innerHTML=b);
d=0
}catch(g){

}
}d&&this.empty().append(b)
},null,b,arguments.length)
},replaceWith:function(b){
return x(this[0])?this.length?this.pushStack(f(f.isFunction(b)?b():b),"replaceWith",b):this:f.isFunction(b)?this.each(function(c){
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
var g,n,p,m=0,q=b[0],l=[],s=this.length;
if(!f.support.checkClone&&1<s&&"string"==typeof q&&hc.test(q))return this.each(function(){
f(this).domManip(b,d,e)
});
if(f.isFunction(q))return this.each(function(g){
var m=f(this);
b[0]=q.call(this,g,d?m.html():c);
m.domManip(b,d,e)
});
if(this[0]){
g=f.buildFragment(b,this,l);
p=g.fragment;

n=p.firstChild;
1===p.childNodes.length&&(p=n);
if(n){
d=d&&f.nodeName(n,"tr");
for(g=g.cacheable||s-1;
m<s;
m++)e.call(d&&f.nodeName(this[m],"table")?this[m].getElementsByTagName("tbody")[0]||this[m].appendChild(this[m].ownerDocument.createElement("tbody")):this[m],m===g?p:f.clone(p,!0,!0))
}p=n=null;
l.length&&f.each(l,function(b,c){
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
var g,n,p,m=b[0];
return d=d||D,d=!d.nodeType&&d[0]||d,d=d.ownerDocument||d,1===b.length&&"string"==typeof m&&512>m.length&&d===D&&"<"===m.charAt(0)&&!sd.test(m)&&(f.support.checkClone||!hc.test(m))&&(f.support.html5Clone||!tb.test(m))&&(n=!0,g=f.fragments[m],p=g!==c),g||(g=d.createDocumentFragment(),f.clean(b,d,g,e),n&&(f.fragments[m]=p&&g)),{
fragment:g,cacheable:n
}
};
f.fragments={

};
f.each({
appendTo:"append",
prependTo:"prepend",insertBefore:"before",insertAfter:"after",replaceAll:"replaceWith"
},function(b,c){
f.fn[b]=function(d){
var e,g=0,n=[];
d=f(d);
var m=d.length;
e=1===this.length&&this[0].parentNode;
if((null==e||e&&11===e.nodeType&&1===e.childNodes.length)&&1===m)return d[c](this[0]),this;
for(;
g<m;
g++)e=(0<g?this.clone(!0):this).get(),f(d[g])[c](e),n=n.concat(e);
return this.pushStack(n,b,d.selector)
}
});
f.extend({
clone:function(b,c,d){
var e,g,n,m;
f.support.html5Clone||f.isXMLDoc(b)||!tb.test("<"+b.nodeName+
">")?m=b.cloneNode(!0):(ub.innerHTML=b.outerHTML,ub.removeChild(m=ub.firstChild));
if((!f.support.noCloneEvent||!f.support.noCloneChecked)&&(1===b.nodeType||11===b.nodeType)&&!f.isXMLDoc(b)){
z(b,m);
e=E(b);
g=E(m);
for(n=0;
e[n];
++n)g[n]&&z(e[n],g[n])
}if(c&&(r(b,m),d)){
e=E(b);
g=E(m);
for(n=0;
e[n];
++n)r(e[n],g[n])
}return m
},clean:function(b,c,d,e){
var g,n,m,q,l,s,C,u=c===D&&ic,r=[];
if(!c||"undefined"==typeof c.createDocumentFragment)c=D;
for(g=0;
null!=(m=b[g]);
g++)if("number"==typeof m&&(m+=""),m){
if("string"==
typeof m)if(qd.test(m)){
u=u||B(c);
s=c.createElement("div");
u.appendChild(s);
m=m.replace(fc,"<$1></$2>");
n=(gc.exec(m)||["",""])[1].toLowerCase();
q=T[n]||T._default;
l=q[0];
for(s.innerHTML=q[1]+m+q[2];
l--;
)s=s.lastChild;
if(!f.support.tbody){
l=pd.test(m);
q="table"===n&&!l?s.firstChild&&s.firstChild.childNodes:"<table>"===q[1]&&!l?s.childNodes:[];
for(n=q.length-1;
0<=n;
--n)f.nodeName(q[n],"tbody")&&!q[n].childNodes.length&&q[n].parentNode.removeChild(q[n])
}!f.support.leadingWhitespace&&sb.test(m)&&s.insertBefore(c.createTextNode(sb.exec(m)[0]),
s.firstChild);
m=s.childNodes;
s.parentNode.removeChild(s)
}else m=c.createTextNode(m);
m.nodeType?r.push(m):f.merge(r,m)
}s&&(m=s=u=null);
if(!f.support.appendChecked)for(g=0;
null!=(m=r[g]);
g++)f.nodeName(m,"input")?F(m):"undefined"!=typeof m.getElementsByTagName&&f.grep(m.getElementsByTagName("input"),F);
if(d){
b=function(b){
if(!b.type||td.test(b.type))return e?e.push(b.parentNode?b.parentNode.removeChild(b):b):d.appendChild(b)
};
for(g=0;
null!=(m=r[g]);
g++)if(!f.nodeName(m,"script")||!b(m))d.appendChild(m),
"undefined"!=typeof m.getElementsByTagName&&(C=f.grep(f.merge([],m.getElementsByTagName("script")),b),r.splice.apply(r,[g+1,0].concat(C)),g+=C.length)
}return r
},cleanData:function(b,c){
for(var d,e,g,n,m=0,q=f.expando,s=f.cache,l=f.support.deleteExpando,C=f.event.special;
null!=(g=b[m]);
m++)if(c||f.acceptData(g))if(d=(e=g[q])&&s[e]){
if(d.events)for(n in d.events)C[n]?f.event.remove(g,n):f.removeEvent(g,n,d.handle);
s[e]&&(delete s[e],l?delete g[q]:g.removeAttribute?g.removeAttribute(q):g[q]=null,f.deletedIds.push(e))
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
var c=b(D);
return b
};
var P,la,ma,vb=/alpha\([^)]*\)/i,vd=/opacity=([^)]*)/,wd=/^(top|right|bottom|left)$/,xd=/^(none|table(?!-c[ea]).+)/,jc=/^margin/,wc=RegExp("^("+Fa+")(.*)$","i"),ya=RegExp("^("+Fa+")(?!px)[a-z%]+$","i"),yd=RegExp("^([-+])=("+Fa+")","i"),Ya={

},zd={
position:"absolute",
visibility:"hidden",display:"block"
},kc={
letterSpacing:0,fontWeight:400
},ea=["Top","Right","Bottom","Left"],Ab=["Webkit","O","Moz","ms"],Ad=f.fn.toggle;
f.fn.extend({
css:function(b,d){
return f.access(this,function(b,d,j){
return j!==c?f.style(b,d,j):f.css(b,d)
},b,d,1<arguments.length)
},show:function(){
return C(this,!0)
},hide:function(){
return C(this)
},toggle:function(b,c){
var d="boolean"==typeof b;
return f.isFunction(b)&&f.isFunction(c)?Ad.apply(this,arguments):this.each(function(){
(d?b:q(this))?f(this).show():
f(this).hide()
})
}
});
f.extend({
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
"float":f.support.cssFloat?"cssFloat":"styleFloat"
},style:function(b,d,e,g){
if(b&&!(3===b.nodeType||8===b.nodeType||!b.style)){
var q,p,m,s=f.camelCase(d),l=b.style;
d=f.cssProps[s]||(f.cssProps[s]=n(l,s));
m=f.cssHooks[d]||f.cssHooks[s];
if(e===c)return m&&"get"in m&&(q=m.get(b,
!1,g))!==c?q:l[d];
p=typeof e;
"string"===p&&(q=yd.exec(e))&&(e=(q[1]+1)*q[2]+parseFloat(f.css(b,d)),p="number");
if(!(null==e||"number"===p&&isNaN(e)))if("number"===p&&!f.cssNumber[s]&&(e+="px"),!m||!("set"in m)||(e=m.set(b,e,g))!==c)try{
l[d]=e
}catch(C){

}
}
},css:function(b,d,e,g){
var q,p,m,s=f.camelCase(d);
return d=f.cssProps[s]||(f.cssProps[s]=n(b.style,s)),m=f.cssHooks[d]||f.cssHooks[s],m&&"get"in m&&(q=m.get(b,!0,g)),q===c&&(q=P(b,d)),"normal"===q&&d in kc&&(q=kc[d]),e||g!==c?(p=parseFloat(q),e||
f.isNumeric(p)?p||0:q):q
},swap:function(b,c,d){
var f,e={

};
for(f in c)e[f]=b.style[f],b.style[f]=c[f];
d=d.call(b);
for(f in c)b.style[f]=e[f];
return d
}
});
b.getComputedStyle?P=function(c,d){
var e,g,n,p,m=b.getComputedStyle(c,null),q=c.style;
return m&&(e=m[d],""===e&&!f.contains(c.ownerDocument,c)&&(e=f.style(c,d)),ya.test(e)&&jc.test(d)&&(g=q.width,n=q.minWidth,p=q.maxWidth,q.minWidth=q.maxWidth=q.width=e,e=m.width,q.width=g,q.minWidth=n,q.maxWidth=p)),e
}:D.documentElement.currentStyle&&(P=function(b,
c){
var d,f,e=b.currentStyle&&b.currentStyle[c],g=b.style;
return null==e&&g&&g[c]&&(e=g[c]),ya.test(e)&&!wd.test(c)&&(d=g.left,f=b.runtimeStyle&&b.runtimeStyle.left,f&&(b.runtimeStyle.left=b.currentStyle.left),g.left="fontSize"===c?"1em":e,e=g.pixelLeft+"px",g.left=d,f&&(b.runtimeStyle.left=f)),""===e?"auto":e
});
f.each(["height","width"],function(b,c){
f.cssHooks[c]={
get:function(b,d,e){
if(d)return 0===b.offsetWidth&&xd.test(P(b,"display"))?f.swap(b,zd,function(){
return L(b,c,e)
}):L(b,c,e)
},set:function(b,
d,e){
return M(b,d,e?Q(b,c,e,f.support.boxSizing&&"border-box"===f.css(b,"boxSizing")):0)
}
}
});
f.support.opacity||(f.cssHooks.opacity={
get:function(b,c){
return vd.test((c&&b.currentStyle?b.currentStyle.filter:b.style.filter)||"")?0.01*parseFloat(RegExp.$1)+"":c?"1":""
},set:function(b,c){
var d=b.style,e=b.currentStyle,g=f.isNumeric(c)?"alpha(opacity="+100*c+")":"",n=e&&e.filter||d.filter||"";
d.zoom=1;
if(!(1<=c&&""===f.trim(n.replace(vb,""))&&d.removeAttribute&&(d.removeAttribute("filter"),e&&!e.filter)))d.filter=
vb.test(n)?n.replace(vb,g):n+" "+g
}
});
f(function(){
f.support.reliableMarginRight||(f.cssHooks.marginRight={
get:function(b,c){
return f.swap(b,{
display:"inline-block"
},function(){
if(c)return P(b,"marginRight")
})
}
});
!f.support.pixelPosition&&f.fn.position&&f.each(["top","left"],function(b,c){
f.cssHooks[c]={
get:function(b,d){
if(d){
var e=P(b,c);
return ya.test(e)?f(b).position()[c]+"px":e
}
}
}
})
});
f.expr&&f.expr.filters&&(f.expr.filters.hidden=function(b){
return 0===b.offsetWidth&&0===b.offsetHeight||!f.support.reliableHiddenOffsets&&
"none"===(b.style&&b.style.display||P(b,"display"))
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
jc.test(b)||(f.cssHooks[b+c].set=M)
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
var e,g=[],n=function(b,c){
c=f.isFunction(c)?c():null==c?"":c;
g[g.length]=encodeURIComponent(b)+"="+encodeURIComponent(c)
};
d===c&&(d=f.ajaxSettings&&f.ajaxSettings.traditional);
if(f.isArray(b)||b.jquery&&!f.isPlainObject(b))f.each(b,function(){
n(this.name,this.value)
});
else for(e in b)za(e,b[e],d,n);
return g.join("&").replace(Bd,"+")
};
var pa,ka,Ed=/#.*$/,Fd=/^(.*?):[ \t]*([^\r\n]*)\r?$/mg,Gd=/^(?:GET|HEAD)$/,Hd=/^\/\//,mc=/\?/,Id=/<script\b[^<]*(?:(?!<\/script>)<[^<]*)*<\/script>/gi,
Jd=/([?&])_=[^&]*/,nc=/^([\w\+\.\-]+:)(?:\/\/([^\/?#:]*)(?::(\d+)|)|)/,oc=f.fn.load,$a={

},pc={

},qc=["*/"]+["*"];
try{
ka=zc.href
}catch(Sd){
ka=D.createElement("a"),ka.href="",ka=ka.href
}pa=nc.exec(ka.toLowerCase())||[];
f.fn.load=function(b,d,e){
if("string"!=typeof b&&oc)return oc.apply(this,arguments);
if(!this.length)return this;
var g,n,q,m=this,s=b.indexOf(" ");
return 0<=s&&(g=b.slice(s,b.length),b=b.slice(0,s)),f.isFunction(d)?(e=d,d=c):d&&"object"==typeof d&&(n="POST"),f.ajax({
url:b,type:n,dataType:"html",
data:d,complete:function(b,c){
e&&m.each(e,q||[b.responseText,c,b])
}
}).done(function(b){
q=arguments;
m.html(g?f("<div>").append(b.replace(Id,"")).find(g):b)
}),this
};
f.each("ajaxStart ajaxStop ajaxComplete ajaxError ajaxSuccess ajaxSend".split(" "),function(b,c){
f.fn[c]=function(b){
return this.on(c,b)
}
});
f.each(["get","post"],function(b,d){
f[d]=function(b,e,g,n){
return f.isFunction(e)&&(n=n||g,g=e,e=c),f.ajax({
type:d,url:b,data:e,success:g,dataType:n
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
return c?Bb(b,f.ajaxSettings):(c=b,b=f.ajaxSettings),Bb(b,c),b
},ajaxSettings:{
url:ka,isLocal:/^(?:about|app|app\-storage|.+\-extension|file|res|widget):$/.test(pa[1]),global:!0,type:"GET",contentType:"application/x-www-form-urlencoded;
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
},ajaxPrefilter:J($a),ajaxTransport:J(pc),ajax:function(b,d){
function e(b,d,j,t){
var q,p,l,v,u,F=d;
if(2!==Q){
Q=2;
s&&clearTimeout(s);
m=c;
n=t||"";
I.readyState=0<b?4:0;
if(j){
v=r;
t=I;
var D,L,J,Za,ab=v.contents,G=v.dataTypes,K=v.responseFields;
for(L in K)L in j&&(t[K[L]]=j[L]);
for(;
"*"===G[0];
)G.shift(),
D===c&&(D=v.mimeType||t.getResponseHeader("content-type"));
if(D)for(L in ab)if(ab[L]&&ab[L].test(D)){
G.unshift(L);
break
}if(G[0]in j)J=G[0];
else{
for(L in j){
if(!G[0]||v.converters[L+" "+G[0]]){
J=L;
break
}Za||(Za=L)
}J=J||Za
}v=j=J?(J!==G[0]&&G.unshift(J),j[J]):void 0
}if(200<=b&&300>b||304===b)if(r.ifModified&&(u=I.getResponseHeader("Last-Modified"),u&&(f.lastModified[g]=u),u=I.getResponseHeader("Etag"),u&&(f.etag[g]=u)),304===b)F="notmodified",q=!0;
else{
var H;
a:{
q=r;
p=v;
var U,F=q.dataTypes.slice();
j=
F[0];
D={

};
L=0;
q.dataFilter&&(p=q.dataFilter(p,q.dataType));
if(F[1])for(H in q.converters)D[H.toLowerCase()]=q.converters[H];
for(;
l=F[++L];
)if("*"!==l){
if("*"!==j&&j!==l){
H=D[j+" "+l]||D["* "+l];
if(!H)for(U in D)if(u=U.split(" "),u[1]===l&&(H=D[j+" "+u[0]]||D["* "+u[0]])){
!0===H?H=D[U]:!0!==D[U]&&(l=u[0],F.splice(L--,0,l));
break
}if(!0!==H)if(H&&q["throws"])p=H(p);
else try{
p=H(p)
}catch(xa){
H={
state:"parsererror",error:H?xa:"No conversion from "+j+" to "+l
};
break a
}
}j=l
}H={
state:"success",data:p
}
}q=
H;
F=q.state;
p=q.data;
l=q.error;
q=!l
}else if(l=F,!F||b)F="error",0>b&&(b=0);
I.status=b;
I.statusText=(d||F)+"";
q?M.resolveWith(z,[p,F,I]):M.rejectWith(z,[I,F,l]);
I.statusCode(x);
x=c;
C&&B.trigger("ajax"+(q?"Success":"Error"),[I,r,q?p:l]);
E.fireWith(z,[I,F]);
C&&(B.trigger("ajaxComplete",[I,r]),--f.active||f.event.trigger("ajaxStop"))
}
}"object"==typeof b&&(d=b,b=c);
d=d||{

};
var g,n,q,m,s,l,C,u,r=f.ajaxSetup({

},d),z=r.context||r,B=z!==r&&(z.nodeType||z instanceof f)?f(z):f.event,M=f.Deferred(),E=f.Callbacks("once memory"),
x=r.statusCode||{

},F={

},D={

},Q=0,L="canceled",I={
readyState:0,setRequestHeader:function(b,c){
if(!Q){
var d=b.toLowerCase();
b=D[d]=D[d]||b;
F[b]=c
}return this
},getAllResponseHeaders:function(){
return 2===Q?n:null
},getResponseHeader:function(b){
var d;
if(2===Q){
if(!q)for(q={

};
d=Fd.exec(n);
)q[d[1].toLowerCase()]=d[2];
d=q[b.toLowerCase()]
}return d===c?null:d
},overrideMimeType:function(b){
return Q||(r.mimeType=b),this
},abort:function(b){
return b=b||L,m&&m.abort(b),e(0,b),this
}
};
M.promise(I);
I.success=I.done;

I.error=I.fail;
I.complete=E.add;
I.statusCode=function(b){
if(b){
var c;
if(2>Q)for(c in b)x[c]=[x[c],b[c]];
else c=b[I.status],I.always(c)
}return this
};
r.url=((b||r.url)+"").replace(Ed,"").replace(Hd,pa[1]+"//");
r.dataTypes=f.trim(r.dataType||"*").toLowerCase().split(fa);
null==r.crossDomain&&(l=nc.exec(r.url.toLowerCase())||!1,r.crossDomain=l&&l.join(":")+(l[3]?"":"http:"===l[1]?80:443)!==pa.join(":")+(pa[3]?"":"http:"===pa[1]?80:443));
r.data&&r.processData&&"string"!=typeof r.data&&(r.data=f.param(r.data,
r.traditional));
U($a,r,d,I);
if(2===Q)return I;
C=r.global;
r.type=r.type.toUpperCase();
r.hasContent=!Gd.test(r.type);
C&&0===f.active++&&f.event.trigger("ajaxStart");
if(!r.hasContent&&(r.data&&(r.url+=(mc.test(r.url)?"&":"?")+r.data,delete r.data),g=r.url,!1===r.cache)){
l=f.now();
var J=r.url.replace(Jd,"$1_="+l);
r.url=J+(J===r.url?(mc.test(r.url)?"&":"?")+"_="+l:"")
}(r.data&&r.hasContent&&!1!==r.contentType||d.contentType)&&I.setRequestHeader("Content-Type",r.contentType);
r.ifModified&&(g=g||r.url,f.lastModified[g]&&
I.setRequestHeader("If-Modified-Since",f.lastModified[g]),f.etag[g]&&I.setRequestHeader("If-None-Match",f.etag[g]));
I.setRequestHeader("Accept",r.dataTypes[0]&&r.accepts[r.dataTypes[0]]?r.accepts[r.dataTypes[0]]+("*"!==r.dataTypes[0]?", "+qc+";
 q=0.01":""):r.accepts["*"]);
for(u in r.headers)I.setRequestHeader(u,r.headers[u]);
if(!r.beforeSend||!1!==r.beforeSend.call(z,I,r)&&2!==Q){
L="abort";
for(u in{
success:1,error:1,complete:1
})I[u](r[u]);
if(m=U(pc,r,d,I)){
I.readyState=1;
C&&B.trigger("ajaxSend",[I,
r]);
r.async&&0<r.timeout&&(s=setTimeout(function(){
I.abort("timeout")
},r.timeout));
try{
Q=1,m.send(F,e)
}catch(G){
if(2>Q)e(-1,G);
else throw G;

}
}else e(-1,"No Transport");
return I
}return I.abort()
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
f.ajaxPrefilter("json jsonp",function(d,e,g){
var n,q,p,m=d.data,l=d.url,s=!1!==d.jsonp,r=s&&Wa.test(l),C=s&&
!r&&"string"==typeof m&&!(d.contentType||"").indexOf("application/x-www-form-urlencoded")&&Wa.test(m);
if("jsonp"===d.dataTypes[0]||r||C)return n=d.jsonpCallback=f.isFunction(d.jsonpCallback)?d.jsonpCallback():d.jsonpCallback,q=b[n],r?d.url=l.replace(Wa,"$1"+n):C?d.data=m.replace(Wa,"$1"+n):s&&(d.url+=(Kd.test(l)?"&":"?")+d.jsonp+"="+n),d.converters["script json"]=function(){
return p||f.error(n+" was not called"),p[0]
},d.dataTypes[0]="json",b[n]=function(){
p=arguments
},g.always(function(){
b[n]=q;
d[n]&&
(d.jsonpCallback=e.jsonpCallback,rc.push(n));
p&&f.isFunction(q)&&q(p[0]);
p=q=c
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
var d,f=D.head||
D.getElementsByTagName("head")[0]||D.documentElement;
return{
send:function(e,g){
d=D.createElement("script");
d.async="async";
b.scriptCharset&&(d.charset=b.scriptCharset);
d.src=b.url;
d.onload=d.onreadystatechange=function(b,e){
if(e||!d.readyState||/loaded|complete/.test(d.readyState))d.onload=d.onreadystatechange=null,f&&d.parentNode&&f.removeChild(d),d=c,e||g(200,"success")
};
f.insertBefore(d,f.firstChild)
},abort:function(){
d&&d.onload(0,1)
}
}
}
});
var qa,wb=b.ActiveXObject?function(){
for(var b in qa)qa[b](0,
1)
}:!1,Md=0;
f.ajaxSettings.xhr=b.ActiveXObject?function(){
var c;
if(!(c=!this.isLocal&&Aa()))a:{
try{
c=new b.ActiveXObject("Microsoft.XMLHTTP");
break a
}catch(d){

}c=void 0
}return c
}:Aa;
var xb=f.ajaxSettings.xhr();
f.extend(f.support,{
ajax:!!xb,cors:!!xb&&"withCredentials"in xb
});
f.support.ajax&&f.ajaxTransport(function(d){
if(!d.crossDomain||f.support.cors){
var e;
return{
send:function(g,n){
var q,p,m=d.xhr();
d.username?m.open(d.type,d.url,d.async,d.username,d.password):m.open(d.type,d.url,d.async);
if(d.xhrFields)for(p in d.xhrFields)m[p]=
d.xhrFields[p];
d.mimeType&&m.overrideMimeType&&m.overrideMimeType(d.mimeType);
!d.crossDomain&&!g["X-Requested-With"]&&(g["X-Requested-With"]="XMLHttpRequest");
try{
for(p in g)m.setRequestHeader(p,g[p])
}catch(l){

}m.send(d.hasContent&&d.data||null);
e=function(b,g){
var p,l,s,r,C;
try{
if(e&&(g||4===m.readyState))if(e=c,q&&(m.onreadystatechange=f.noop,wb&&delete qa[q]),g)4!==m.readyState&&m.abort();
else{
p=m.status;
s=m.getAllResponseHeaders();
r={

};
(C=m.responseXML)&&C.documentElement&&(r.xml=C);
try{
r.text=
m.responseText
}catch(v){

}try{
l=m.statusText
}catch(u){
l=""
}!p&&d.isLocal&&!d.crossDomain?p=r.text?200:404:1223===p&&(p=204)
}
}catch(z){
g||n(-1,z)
}r&&n(p,l,r,s)
};
d.async?4===m.readyState?setTimeout(e,0):(q=++Md,wb&&(qa||(qa={

},f(b).unload(wb)),qa[q]=e),m.onreadystatechange=e):e()
},abort:function(){
e&&e(0,1)
}
}
}
});
var Ba,Xa,Nd=/^(?:toggle|show|hide)$/,Od=RegExp("^(?:([-+])=|)("+Fa+")([a-z%]*)$","i"),Pd=/queueHooks$/,Ca=[function(b,c,d){
var e,g,n,m,l,s,r=this,C=b.style,u={

},z=[],B=b.nodeType&&q(b);
d.queue||
(l=f._queueHooks(b,"fx"),null==l.unqueued&&(l.unqueued=0,s=l.empty.fire,l.empty.fire=function(){
l.unqueued||s()
}),l.unqueued++,r.always(function(){
r.always(function(){
l.unqueued--;
f.queue(b,"fx").length||l.empty.fire()
})
}));
1===b.nodeType&&("height"in c||"width"in c)&&(d.overflow=[C.overflow,C.overflowX,C.overflowY],"inline"===f.css(b,"display")&&"none"===f.css(b,"float")&&(!f.support.inlineBlockNeedsLayout||"inline"===xa(b.nodeName)?C.display="inline-block":C.zoom=1));
d.overflow&&(C.overflow="hidden",
f.support.shrinkWrapBlocks||r.done(function(){
C.overflow=d.overflow[0];
C.overflowX=d.overflow[1];
C.overflowY=d.overflow[2]
}));
for(e in c)g=c[e],Nd.exec(g)&&(delete c[e],g!==(B?"hide":"show")&&z.push(e));
if(g=z.length){
n=f._data(b,"fxshow")||f._data(b,"fxshow",{

});
B?f(b).show():r.done(function(){
f(b).hide()
});
r.done(function(){
var c;
f.removeData(b,"fxshow",!0);
for(c in u)f.style(b,c,u[c])
});
for(e=0;
e<g;
e++)c=z[e],m=r.createTween(c,B?n[c]:0),u[c]=n[c]||f.style(b,c),c in n||(n[c]=m.start,B&&(m.end=m.start,
m.start="width"===c||"height"===c?1:0))
}
}],sa={
"*":[function(b,c){
var d,e,g=this.createTween(b,c),n=Od.exec(c),m=g.cur(),q=+m||0,l=1,s=20;
if(n){
d=+n[2];
e=n[3]||(f.cssNumber[b]?"":"px");
if("px"!==e&&q){
q=f.css(g.elem,b,!0)||d||1;
do l=l||".5",q/=l,f.style(g.elem,b,q+e);
while(l!==(l=g.cur()/m)&&1!==l&&--s)
}g.unit=e;
g.start=q;
g.end=n[1]?q+(n[1]+1)*d:d
}return g
}]
};
f.Animation=f.extend(Cb,{
tweener:function(b,c){
f.isFunction(b)?(c=b,b=["*"]):b=b.split(" ");
for(var d,e=0,g=b.length;
e<g;
e++)d=b[e],sa[d]=sa[d]||
[],sa[d].unshift(c)
},prefilter:function(b,c){
c?Ca.unshift(b):Ca.push(b)
}
});
f.Tween=R;
R.prototype={
constructor:R,init:function(b,c,d,e,g,n){
this.elem=b;
this.prop=d;
this.easing=g||"swing";
this.options=c;
this.start=this.now=this.cur();
this.end=e;
this.unit=n||(f.cssNumber[d]?"":"px")
},cur:function(){
var b=R.propHooks[this.prop];
return b&&b.get?b.get(this):R.propHooks._default.get(this)
},run:function(b){
var c,d=R.propHooks[this.prop];
return this.options.duration?this.pos=c=f.easing[this.easing](b,this.options.duration*
b,0,1,this.options.duration):this.pos=c=b,this.now=(this.end-this.start)*c+this.start,this.options.step&&this.options.step.call(this.elem,this.now,this),d&&d.set?d.set(this):R.propHooks._default.set(this),this
}
};
R.prototype.init.prototype=R.prototype;
R.propHooks={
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
R.propHooks.scrollTop=R.propHooks.scrollLeft={
set:function(b){
b.elem.nodeType&&b.elem.parentNode&&(b.elem[b.prop]=b.now)
}
};
f.each(["toggle","show","hide"],function(b,c){
var d=f.fn[c];
f.fn[c]=function(e,g,n){
return null==e||"boolean"==typeof e||!b&&f.isFunction(e)&&f.isFunction(g)?d.apply(this,arguments):this.animate(Da(c,!0),e,g,n)
}
});
f.fn.extend({
fadeTo:function(b,c,d,f){
return this.filter(q).css("opacity",
0).show().end().animate({
opacity:c
},b,d,f)
},animate:function(b,c,d,e){
var g=f.isEmptyObject(b),n=f.speed(c,d,e);
c=function(){
var c=Cb(this,f.extend({

},b),n);
g&&c.stop(!0)
};
return g||!1===n.queue?this.each(c):this.queue(n.queue,c)
},stop:function(b,d,e){
var g=function(b){
var c=b.stop;
delete b.stop;
c(e)
};
return"string"!=typeof b&&(e=d,d=b,b=c),d&&!1!==b&&this.queue(b||"fx",[]),this.each(function(){
var c=!0,d=null!=b&&b+"queueHooks",j=f.timers,n=f._data(this);
if(d)n[d]&&n[d].stop&&g(n[d]);
else for(d in n)n[d]&&
n[d].stop&&Pd.test(d)&&g(n[d]);
for(d=j.length;
d--;
)j[d].elem===this&&(null==b||j[d].queue===b)&&(j[d].anim.stop(e),c=!1,j.splice(d,1));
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
f.fx=R.prototype.init;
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
var d,e,g,n,q,m,l,s={
top:0,left:0
},r=this[0],C=r&&r.ownerDocument;
if(C)return(e=C.body)===r?f.offset.bodyOffset(r):(d=C.documentElement,f.contains(d,r)?("undefined"!=typeof r.getBoundingClientRect&&(s=r.getBoundingClientRect()),g=Db(C),n=d.clientTop||e.clientTop||0,q=d.clientLeft||e.clientLeft||0,m=g.pageYOffset||d.scrollTop,l=g.pageXOffset||d.scrollLeft,{
top:s.top+m-n,left:s.left+l-q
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
var g=f(b),n=g.offset(),m=f.css(b,"top"),q=f.css(b,"left"),l={

},s={

},r,C;
("absolute"===e||"fixed"===e)&&-1<f.inArray("auto",[m,q])?(s=g.position(),r=s.top,C=s.left):(r=parseFloat(m)||0,C=parseFloat(q)||0);
f.isFunction(c)&&(c=c.call(b,d,n));
null!=
c.top&&(l.top=c.top-n.top+r);
null!=c.left&&(l.left=c.left-n.left+C);
"using"in c?c.using.call(b,l):g.css(l)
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
f.fn[b]=function(g){
return f.access(this,function(b,g,n){
var q=Db(b);
if(n===c)return q?d in q?q[d]:q.document.documentElement[g]:b[g];
q?q.scrollTo(e?f(q).scrollLeft():n,e?n:f(q).scrollTop()):b[g]=n
},b,g,arguments.length,null)
}
});
f.each({
Height:"height",Width:"width"
},function(b,d){
f.each({
padding:"inner"+
b,content:d,"":"outer"+b
},function(e,g){
f.fn[g]=function(g,n){
var q=arguments.length&&(e||"boolean"!=typeof g),l=e||(!0===g||!0===n?"margin":"border");
return f.access(this,function(d,e,j){
var g;
return f.isWindow(d)?d.document.documentElement["client"+b]:9===d.nodeType?(g=d.documentElement,Math.max(d.body["scroll"+b],g["scroll"+b],d.body["offset"+b],g["offset"+b],g["client"+b])):j===c?f.css(d,e,j,l):f.style(d,e,j,l)
},d,q?g:c,q,null)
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
var l=document.createElement("object");

l.id="jukebox-flashstream-"+this.id;
l.setAttribute("type","application/x-shockwave-flash");
l.setAttribute("classid","clsid:d27cdb6e-ae6d-11cf-96b8-444553540000");
l.setAttribute("width","0");
l.setAttribute("height","0");
g.movie=d+"?x="+(Date.now?Date.now():+new Date);
g.flashvars=b.join("&amp;
");
for(e in g)b=document.createElement("param"),b.setAttribute("name",e),b.setAttribute("value",g[e]),l.appendChild(b);
c.outerHTML=l.outerHTML;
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
d,e,g=0,l=c.length;
g<l;
g++)if(e=c[g].e,c[g].m.length&&"object"===typeof c[g].m)for(var x=0,s=c[g].m.length;
x<s;
x++)if(d=c[g].m[x],""!==b.canPlayType(d)){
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
}catch(u){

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
try{
"undefined"!==typeof AudioContext?c=new AudioContext:"undefined"!==typeof webkitAudioContext?c=new webkitAudioContext:d=!1
}catch(g){
d=!1
}if(!d)if("undefined"!==typeof Audio)try{
new Audio
}catch(l){
e=!0
}else e=!0;
if(d){
var x="undefined"===typeof c.createGain?c.createGainNode():c.createGain();
x.gain.value=1;
x.connect(c.destination)
}var s=function(b){
this._volume=1;
this._muted=!1;
this.usingWebAudio=d;
this.ctx=c;
this.noAudio=e;
this._howls=[];
this._codecs=b;
this.iOSAutoEnable=
!0
};
s.prototype={
volume:function(b){
b=parseFloat(b);
if(0<=b&&1>=b){
this._volume=b;
d&&(x.gain.value=b);
for(var c in this._howls)if(this._howls.hasOwnProperty(c)&&!1===this._howls[c]._webAudio)for(b=0;
b<this._howls[c]._audioNode.length;
b++)this._howls[c]._audioNode[b].volume=this._howls[c]._volume*this._volume;
return this
}return d?x.gain.value:this._volume
},mute:function(){
this._setMuted(!0);
return this
},unmute:function(){
this._setMuted(!1);
return this
},_setMuted:function(b){
this._muted=b;
d&&(x.gain.value=
b?0:this._volume);
for(var c in this._howls)if(this._howls.hasOwnProperty(c)&&!1===this._howls[c]._webAudio)for(var e=0;
e<this._howls[c]._audioNode.length;
e++)this._howls[c]._audioNode[e].muted=b
},codecs:function(b){
return this._codecs[b]
},_enableiOSAudio:function(){
var b=this;
if(!c||!b._iOSEnabled&&/iPhone|iPad|iPod/i.test(navigator.userAgent)){
b._iOSEnabled=!1;
var d=function(){
var e=c.createBuffer(1,1,22050),g=c.createBufferSource();
g.buffer=e;
g.connect(c.destination);
"undefined"===typeof g.start?
g.noteOn(0):g.start(0);
setTimeout(function(){
if(g.playbackState===g.PLAYING_STATE||g.playbackState===g.FINISHED_STATE)b._iOSEnabled=!0,b.iOSAutoEnable=!1,window.removeEventListener("touchend",d,!1)
},0)
};
window.addEventListener("touchend",d,!1);
return b
}
}
};
var u=null,B={

};
e||(u=new Audio,B={
mp3:!!u.canPlayType("audio/mpeg;
").replace(/^no$/,""),opus:!!u.canPlayType('audio/ogg;
 codecs="opus"').replace(/^no$/,""),ogg:!!u.canPlayType('audio/ogg;
 codecs="vorbis"').replace(/^no$/,""),wav:!!u.canPlayType('audio/wav;
 codecs="1"').replace(/^no$/,
""),aac:!!u.canPlayType("audio/aac;
").replace(/^no$/,""),m4a:!!(u.canPlayType("audio/x-m4a;
")||u.canPlayType("audio/m4a;
")||u.canPlayType("audio/aac;
")).replace(/^no$/,""),mp4:!!(u.canPlayType("audio/x-mp4;
")||u.canPlayType("audio/mp4;
")||u.canPlayType("audio/aac;
")).replace(/^no$/,""),weba:!!u.canPlayType('audio/webm;
 codecs="vorbis"').replace(/^no$/,"")
});
var r=new s(B),z=function(b){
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
this._model=b.model||null;
this._onload=[b.onload||function(){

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
this._webAudio&&
this._setupAudioNode();
"undefined"!==typeof c&&c&&r.iOSAutoEnable&&r._enableiOSAudio();
r._howls.push(this);
this.load()
};
z.prototype={
load:function(){
var c=this,d=null;
if(e)c.on("loaderror",Error("No audio support."));
else{
for(var g=0;
g<c._urls.length;
g++){
var l,u;
if(c._format)l=c._format;
else if(u=c._urls[g],(l=/^data:audio\/([^;
,]+);
/i.exec(u))||(l=/\.([^.]+)$/.exec(u.split("?",1)[0])),l)l=l[1].toLowerCase();
else{
c.on("loaderror",Error("Could not extract format from passed URLs, please add format parameter."));

return
}if(B[l]){
d=c._urls[g];
break
}
}if(d){
c._src=d;
if(c._webAudio){
var z=d;
if(z in b)c._duration=b[z].duration,F(c);
else if(/^data:[^;
]+;
base64,/.test(z)){
d=atob(z.split(",")[1]);
g=new Uint8Array(d.length);
for(l=0;
l<d.length;
++l)g[l]=d.charCodeAt(l);
E(g.buffer,c,z)
}else{
var x=new XMLHttpRequest;
x.open("GET",z,!0);
x.responseType="arraybuffer";
x.onload=function(){
E(x.response,c,z)
};
x.onerror=function(){
c._webAudio&&(c._buffer=!0,c._webAudio=!1,c._audioNode=[],delete c._gainNode,delete b[z],c.load())
};

try{
x.send()
}catch(za){
x.onerror()
}
}
}else{
var J=new Audio;
J.addEventListener("error",function(){
J.error&&4===J.error.code&&(s.noAudio=!0);
c.on("loaderror",{
type:J.error?J.error.code:0
})
},!1);
c._audioNode.push(J);
J.src=d;
J._pos=0;
J.preload="auto";
J.volume=r._muted?0:c._volume*r.volume();
var U=function(){
c._duration=Math.ceil(10*J.duration)/10;
0===Object.getOwnPropertyNames(c._sprite).length&&(c._sprite={
_default:[0,1E3*c._duration]
});
c._loaded||(c._loaded=!0,c.on("load"));
c._autoplay&&c.play();
J.removeEventListener("canplaythrough",
U,!1)
};
J.addEventListener("canplaythrough",U,!1);
J.load()
}return c
}c.on("loaderror",Error("No codec support for selected audio sources."))
}
},urls:function(b){
return b?(this.stop(),this._urls="string"===typeof b?[b]:b,this._loaded=!1,this.load(),this):this._urls
},play:function(d,e){
var g=this;
"function"===typeof d&&(e=d);
if(!d||"function"===typeof d)d="_default";
if(!g._loaded)return g.on("load",function(){
g.play(d,e)
}),g;
if(!g._sprite[d])return"function"===typeof e&&e(),g;
g._inactiveNode(function(l){
l._sprite=
d;
var s=0<l._pos?l._pos:g._sprite[d][0]/1E3,u=0;
g._webAudio?(u=g._sprite[d][1]/1E3-l._pos,0<l._pos&&(s=g._sprite[d][0]/1E3+s)):u=g._sprite[d][1]/1E3-(s-g._sprite[d][0]/1E3);
var z=!(!g._loop&&!g._sprite[d][2]),B="string"===typeof e?e:Math.round(Date.now()*Math.random())+"",x;
x=setTimeout(function(){
!g._webAudio&&z&&g.stop(B).play(d,B);
g._webAudio&&!z&&(g._nodeById(B).paused=!0,g._nodeById(B)._pos=0,g._clearEndTimer(B));
!g._webAudio&&!z&&g.stop(B);
g.on("end",B)
},1E3*(u/g._rate));
g._onendTimer.push({
timer:x,
id:B
});
if(g._webAudio){
x=g._sprite[d][0]/1E3;
var E=g._sprite[d][1]/1E3;
l.id=B;
l.paused=!1;
x=[z,x,E];
E=g._nodeById(B);
E.bufferSource=c.createBufferSource();
E.bufferSource.buffer=b[g._src];
E.bufferSource.connect(E.panner);
E.bufferSource.loop=x[0];
x[0]&&(E.bufferSource.loopStart=x[1],E.bufferSource.loopEnd=x[1]+x[2]);
E.bufferSource.playbackRate.value=g._rate;
g._playStart=c.currentTime;
l.gain.value=g._volume;
"undefined"===typeof l.bufferSource.start?z?l.bufferSource.noteGrainOn(0,s,86400):l.bufferSource.noteGrainOn(0,
s,u):z?l.bufferSource.start(0,s,86400):l.bufferSource.start(0,s,u)
}else if(4===l.readyState||!l.readyState&&navigator.isCocoonJS)l.readyState=4,l.id=B,l.currentTime=s,l.muted=r._muted||l.muted,l.volume=g._volume*r.volume(),setTimeout(function(){
l.play()
},0);
else{
g._clearEndTimer(B);
var F=d,Aa=e,ra=function(){
g.play(F,Aa);
l.removeEventListener("canplaythrough",ra,!1)
};
l.addEventListener("canplaythrough",ra,!1);
return g
}g.on("play");
"function"===typeof e&&e(B);
return g
});
return g
},pause:function(b){
var c=
this;
if(!c._loaded)return c.on("play",function(){
c.pause(b)
}),c;
c._clearEndTimer(b);
var d=b?c._nodeById(b):c._activeNode();
if(d)if(d._pos=c.pos(null,b),c._webAudio){
if(!d.bufferSource||d.paused)return c;
d.paused=!0;
"undefined"===typeof d.bufferSource.stop?d.bufferSource.noteOff(0):d.bufferSource.stop(0)
}else d.pause();
c.on("pause");
return c
},stop:function(b){
var c=this;
if(!c._loaded)return c.on("play",function(){
c.stop(b)
}),c;
c._clearEndTimer(b);
var d=b?c._nodeById(b):c._activeNode();
if(d)if(d._pos=
0,c._webAudio){
if(!d.bufferSource||d.paused)return c;
d.paused=!0;
"undefined"===typeof d.bufferSource.stop?d.bufferSource.noteOff(0):d.bufferSource.stop(0)
}else isNaN(d.duration)||(d.pause(),d.currentTime=0);
return c
},mute:function(b){
var c=this;
if(!c._loaded)return c.on("play",function(){
c.mute(b)
}),c;
var d=b?c._nodeById(b):c._activeNode();
d&&(c._webAudio?d.gain.value=0:d.muted=!0);
return c
},unmute:function(b){
var c=this;
if(!c._loaded)return c.on("play",function(){
c.unmute(b)
}),c;
var d=b?c._nodeById(b):
c._activeNode();
d&&(c._webAudio?d.gain.value=c._volume:d.muted=!1);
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
e&&(d._webAudio?e.gain.value=b:e.volume=b*r.volume());
return d
}return d._volume
},loop:function(b){
return"boolean"===typeof b?(this._loop=b,this):this._loop
},sprite:function(b){
return"object"===typeof b?(this._sprite=b,this):this._sprite
},pos:function(b,
d){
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
c="undefined"===
typeof c||!c?0:c;
d="undefined"===typeof d||!d?-0.5:d;
if(!g._loaded)return g.on("play",function(){
g.pos3d(b,c,d,e)
}),g;
if(0<=b||0>b){
if(g._webAudio){
var l=e?g._nodeById(e):g._activeNode();
l&&(g._pos3d=[b,c,d],l.panner.setPosition(b,c,d),l.panner.panningModel=g._model||"HRTF")
}
}else return g._pos3d;
return g
},fade:function(b,c,d,e,g){
var l=this,s=Math.abs(b-c),r=b>c?"down":"up",s=s/0.01,u=d/s;
if(!l._loaded)return l.on("load",function(){
l.fade(b,c,d,e,g)
}),l;
l.volume(b,g);
for(var z=1;
z<=s;
z++)(function(){
var b=
Math.round(1E3*(l._volume+("up"===r?0.01:-0.01)*z))/1E3;
setTimeout(function(){
l.volume(b,g);
b===c&&e&&e()
},u*z)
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
for(var c=this._audioNode[0],d=0;
d<this._audioNode.length;
d++)if(this._audioNode[d].id===b){
c=this._audioNode[d];
break
}return c
},_activeNode:function(){
for(var b=null,c=0;
c<this._audioNode.length;
c++)if(!this._audioNode[c].paused){
b=
this._audioNode[c];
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
if(this._webAudio)e=this._setupAudioNode(),b(e);
else{
this.load();
e=this._audioNode[this._audioNode.length-1];
var g=navigator.isCocoonJS?"canplaythrough":"loadedmetadata",l=function(){
e.removeEventListener(g,l,!1);
b(e)
};
e.addEventListener(g,l,!1)
}
}
},
_drainPool:function(){
var b=0,c;
for(c=0;
c<this._audioNode.length;
c++)this._audioNode[c].paused&&b++;
for(c=this._audioNode.length-1;
0<=c&&!(5>=b);
c--)this._audioNode[c].paused&&(this._webAudio&&this._audioNode[c].disconnect(0),b--,this._audioNode.splice(c,1))
},_clearEndTimer:function(b){
for(var c=-1,d=0;
d<this._onendTimer.length;
d++)if(this._onendTimer[d].id===b){
c=d;
break
}if(b=this._onendTimer[c])clearTimeout(b.timer),this._onendTimer.splice(c,1)
},_setupAudioNode:function(){
var b=this._audioNode,
d=this._audioNode.length;
b[d]="undefined"===typeof c.createGain?c.createGainNode():c.createGain();
b[d].gain.value=this._volume;
b[d].paused=!0;
b[d]._pos=0;
b[d].readyState=4;
b[d].connect(x);
b[d].panner=c.createPanner();
b[d].panner.panningModel=this._model||"equalpower";
b[d].panner.setPosition(this._pos3d[0],this._pos3d[1],this._pos3d[2]);
b[d].panner.connect(b[d]);
return b[d]
},on:function(b,c){
var d=this["_on"+b];
if("function"===typeof c)d.push(c);
else for(var e=0;
e<d.length;
e++)c?d[e].call(this,c):
d[e].call(this);
return this
},off:function(b,c){
var d=this["_on"+b];
if(c)for(var e=0;
e<d.length;
e++){
if(c===d[e]){
d.splice(e,1);
break
}
}else this["_on"+b]=[];
return this
},unload:function(){
for(var c=this._audioNode,d=0;
d<this._audioNode.length;
d++)c[d].paused||(this.stop(c[d].id),this.on("end",c[d].id)),this._webAudio?c[d].disconnect(0):c[d].src="";
for(d=0;
d<this._onendTimer.length;
d++)clearTimeout(this._onendTimer[d].timer);
c=r._howls.indexOf(this);
null!==c&&0<=c&&r._howls.splice(c,1);
delete b[this._src]
}
};

if(d)var E=function(d,e,g){
c.decodeAudioData(d,function(c){
c&&(b[g]=c,F(e,c))
},function(b){
e.on("loaderror",b)
})
},F=function(b,c){
b._duration=c?c.duration:b._duration;
0===Object.getOwnPropertyNames(b._sprite).length&&(b._sprite={
_default:[0,1E3*b._duration]
});
b._loaded||(b._loaded=!0,b.on("load"));
b._autoplay&&b.play()
};
"function"===typeof define&&define.amd&&define(function(){
return{
Howler:r,Howl:z
}
});
"undefined"!==typeof exports&&(exports.Howler=r,exports.Howl=z);
"undefined"!==typeof window&&(window.Howler=
r,window.Howl=z)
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
var l=ig.$new("canvas");
l.width=b.width;
l.height=b.height;
var x=l.getContext("2d");
ig.System.SCALE.CRISP(l,x);
var n=ig.getVendorAttribute(x,"backingStorePixelRatio")||1;
ig.normalizeVendorAttribute(x,"getImageDataHD");
var q=b.width/n,C=b.height/n;
l.width=Math.ceil(q);
l.height=Math.ceil(C);
x.drawImage(b,0,0,q,C);
return 1===n?x.getImageData(c,d,e,g):x.getImageDataHD(c,d,e,g)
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
var l=d.requires[g];
ig.modules[l]?ig.modules[l].loaded||(e=!1):(e=!1,ig._loadScript(l,d.name))
}e&&d.body&&(ig._loadQueue.splice(c,1),d.loaded=!0,d.body(),b=!0,c--)
}if(b)ig._execModules();
else if(!ig.baked&&0==ig._waitForOnload&&0!=ig._loadQueue.length){
b=[];
for(c=0;
c<ig._loadQueue.length;
c++){
e=[];
l=ig._loadQueue[c].requires;
for(g=0;
g<l.length;
g++)d=ig.modules[l[g]],(!d||!d.loaded)&&e.push(l[g]);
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
var l=c++;
d[l]=!0;
var r=function(){
d[l]&&(b.requestAnimationFrame(r,g),e())
};
b.requestAnimationFrame(r,g);
return l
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
})?/\bparent\b/:/.*/,l=0;
b.ig.Class=function(){

};
var x=function(b){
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
}var B=this.prototype;
e=!0;

var r=new this;
e=!1;
for(var z in c)r[z]="function"==typeof c[z]&&"function"==typeof B[z]&&g.test(c[z])?function(b,c){
return function(){
var d=this.parent;
this.parent=B[b];
var e=c.apply(this,arguments);
this.parent=d;
return e
}
}(z,c[z]):c[z];
d.prototype=r;
d.prototype.constructor=d;
d.extend=b.ig.Class.extend;
d.inject=x;
d.classId=r.classId=++l;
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
for(var l=g.getContext("2d"),x=l.getImageData(0,0,d,e),s=0;
s<e;
s++)for(var u=0;
u<d;
u++){
var B=4*(Math.floor(s/b)*this.width+Math.floor(u/b)),r=4*(s*d+u);
x.data[r]=c.data[B];
x.data[r+1]=c.data[B+1];
x.data[r+2]=c.data[B+2];
x.data[r+3]=c.data[B+3]
}l.putImageData(x,0,0);
this.data=g
},draw:function(b,c,d,e,g,l){
if(this.loaded){
var x=ig.system.scale;
g=(g?g:this.width)*x;
l=(l?l:this.height)*x;
ig.system.context.drawImage(this.data,
d?d*x:0,e?e*x:0,g,l,ig.system.getDrawPos(b),ig.system.getDrawPos(c),g,l);
ig.Image.drawCount++
}
},drawTile:function(b,c,d,e,g,l,x){
g=g?g:e;
if(this.loaded&&!(e>this.width||g>this.height)){
var s=ig.system.scale,u=Math.floor(e*s),B=Math.floor(g*s),r=l?-1:1,z=x?-1:1;
if(l||x)ig.system.context.save(),ig.system.context.scale(r,z);
ig.system.context.drawImage(this.data,Math.floor(d*e)%this.width*s,Math.floor(d*e/this.width)*g*s,u,B,ig.system.getDrawPos(b)*r-(l?u:0),ig.system.getDrawPos(c)*z-(x?B:0),u,B);
(l||
x)&&ig.system.context.restore();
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
for(var g=this.height+this.lineSpacing,l=0;
l<b.length;
l++)this.draw(b[l],c,d+l*g,e)
}else{
if(e==ig.Font.ALIGN.RIGHT||e==ig.Font.ALIGN.CENTER)l=this._widthForLine(b),c-=e==ig.Font.ALIGN.CENTER?l/2:l;
1!==this.alpha&&(ig.system.context.globalAlpha=this.alpha);
for(l=0;
l<b.length;
l++)e=b.charCodeAt(l),
c+=this._drawChar(e-this.firstChar,c,d);
1!==this.alpha&&(ig.system.context.globalAlpha=1);
ig.Image.drawCount+=b.length
}
},_drawChar:function(b,c,d){
if(!this.loaded||0>b||b>=this.indices.length)return 0;
var e=ig.system.scale,g=this.widthMap[b]*e,l=(this.height-2)*e;
ig.system.context.drawImage(this.data,this.indices[b]*e,0,g,l,ig.system.getDrawPos(c),ig.system.getDrawPos(d),g,l);
return this.widthMap[b]+this.letterSpacing
},_loadMetrics:function(b){
this.height=b.height-1;
this.widthMap=[];
this.indices=
[];
for(var c=ig.getImagePixels(b,0,b.height-1,b.width,1),d=0,e=0,g=0;
g<b.width;
g++){
var l=4*g+3;
127<c.data[l]?e++:128>c.data[l]&&e&&(this.widthMap.push(e),this.indices.push(g-e),d++,e=0)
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
}var l=new Audio(e);
d&&(l.addEventListener("canplaythrough",function s(c){
l.removeEventListener("canplaythrough",s,!1);
d(b,!0,c)
},!1),l.addEventListener("error",function(c){
d(b,!1,c)
},!1));
l.preload="auto";
l.load();
this.clips[b]=[l];
if(c)for(c=1;
c<ig.Sound.channels;
c++)g=new Audio(e),g.load(),this.clips[b].push(g);
return l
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
ig.main=function(b,c,d,e,g,l,x){
ig.system=new ig.System(b,d,e,g,l||1);
ig.input=new ig.Input;
ig.soundManager=new ig.SoundManager;
ig.music=new ig.Music;
ig.ready=!0;
(new (x||ig.Loader)(c,ig.resources)).load()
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
for(var l in this.tiledef)l|0>this.lastSlope&&(this.lastSlope=l|0)
},trace:function(b,c,g,l,x,s){
var u={
collision:{
x:!1,y:!1,slope:!1
},pos:{
x:b,y:c
},tile:{
x:0,y:0
}
},B=Math.ceil(Math.max(Math.abs(g),Math.abs(l))/this.tilesize);
if(1<B)for(var r=g/B,z=l/B,E=0;
E<B&&(r||z)&&!(this._traceStep(u,
b,c,r,z,x,s,g,l,E),b=u.pos.x,c=u.pos.y,u.collision.x&&(g=r=0),u.collision.y&&(l=z=0),u.collision.slope);
E++);
else this._traceStep(u,b,c,g,l,x,s,g,l,0);
return u
},_traceStep:function(b,c,g,l,x,s,u,B,r,z){
b.pos.x+=l;
b.pos.y+=x;
var E=0;
if(l){
var F=0<l?s:0,n=0>l?this.tilesize:0,E=Math.max(Math.floor(g/this.tilesize),0),q=Math.min(Math.ceil((g+u)/this.tilesize),this.height);
l=Math.floor((b.pos.x+F)/this.tilesize);
var C=Math.floor((c+F)/this.tilesize);
if(0<z||l==C||0>C||C>=this.width)C=-1;
if(0<=l&&l<this.width)for(var M=
E;
M<q&&!(-1!=C&&(E=this.data[M][C],1<E&&E<=this.lastSlope&&this._checkTileDef(b,E,c,g,B,r,s,u,C,M)));
M++)if(E=this.data[M][l],1==E||E>this.lastSlope||1<E&&this._checkTileDef(b,E,c,g,B,r,s,u,l,M)){
if(1<E&&E<=this.lastSlope&&b.collision.slope)break;
b.collision.x=!0;
b.tile.x=E;
c=b.pos.x=l*this.tilesize-F+n;
B=0;
break
}
}if(x){
F=0<x?u:0;
x=0>x?this.tilesize:0;
E=Math.max(Math.floor(b.pos.x/this.tilesize),0);
n=Math.min(Math.ceil((b.pos.x+s)/this.tilesize),this.width);
M=Math.floor((b.pos.y+F)/this.tilesize);

q=Math.floor((g+F)/this.tilesize);
if(0<z||M==q||0>q||q>=this.height)q=-1;
if(0<=M&&M<this.height)for(l=E;
l<n&&!(-1!=q&&(E=this.data[q][l],1<E&&E<=this.lastSlope&&this._checkTileDef(b,E,c,g,B,r,s,u,l,q)));
l++)if(E=this.data[M][l],1==E||E>this.lastSlope||1<E&&this._checkTileDef(b,E,c,g,B,r,s,u,l,M)){
if(1<E&&E<=this.lastSlope&&b.collision.slope)break;
b.collision.y=!0;
b.tile.y=E;
b.pos.y=M*this.tilesize-F+x;
break
}
}
},_checkTileDef:function(b,c,g,l,x,s,u,B,r,z){
var E=this.tiledef[c];
if(!E)return!1;
c=(E[2]-
E[0])*this.tilesize;
var F=(E[3]-E[1])*this.tilesize,n=E[4];
u=g+x+(0>F?u:0)-(r+E[0])*this.tilesize;
B=l+s+(0<c?B:0)-(z+E[1])*this.tilesize;
if(0<c*B-F*u){
if(0>x*-F+s*c)return n;
r=Math.sqrt(c*c+F*F);
z=F/r;
r=-c/r;
var q=u*z+B*r,E=z*q,q=r*q;
if(E*E+q*q>=x*x+s*s)return n||0.5>c*(B-s)-F*(u-x);
b.pos.x=g+x-E;
b.pos.y=l+s-q;
b.collision.slope={
x:c,y:F,nx:z,ny:r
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
trace:function(b,c,g,l){
return{
collision:{
x:!1,y:!1,slope:!1
},pos:{
x:b+g,y:c+l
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
for(var l=0;
l<d;
l++)this.preRenderedChunks[g][l]=this.preRenderChunk(l,g,l==d-1?b-l*this.chunkSize:this.chunkSize,g==e-1?
c-g*this.chunkSize:this.chunkSize)
}
},preRenderChunk:function(b,c,d,e){
var g=d/this.tilesize/ig.system.scale+1,l=e/this.tilesize/ig.system.scale+1,x=b*this.chunkSize/ig.system.scale%this.tilesize,s=c*this.chunkSize/ig.system.scale%this.tilesize;
b=Math.floor(b*this.chunkSize/this.tilesize/ig.system.scale);
c=Math.floor(c*this.chunkSize/this.tilesize/ig.system.scale);
var u=ig.$new("canvas");
u.width=d;
u.height=e;
u.retinaResolutionEnabled=!1;
e=u.getContext("2d");
ig.System.scaleMode(u,e);
d=ig.system.context;

ig.system.context=e;
for(e=0;
e<g;
e++)for(var B=0;
B<l;
B++)if(e+b<this.width&&B+c<this.height){
var r=this.data[B+c][e+b];
r&&this.tiles.drawTile(e*this.tilesize-x,B*this.tilesize-s,r-1,this.tilesize)
}ig.system.context=d;
return u
},draw:function(){
this.tiles.loaded&&this.enabled&&(this.preRender?this.drawPreRendered():this.drawTiled())
},drawPreRendered:function(){
this.preRenderedChunks||this.preRenderMapToChunks();
var b=ig.system.getDrawPos(this.scroll.x),c=ig.system.getDrawPos(this.scroll.y);
if(this.repeat)var d=
this.width*this.tilesize*ig.system.scale,b=(b%d+d)%d,d=this.height*this.tilesize*ig.system.scale,c=(c%d+d)%d;
var d=Math.max(Math.floor(b/this.chunkSize),0),e=Math.max(Math.floor(c/this.chunkSize),0),g=Math.ceil((b+ig.system.realWidth)/this.chunkSize),l=Math.ceil((c+ig.system.realHeight)/this.chunkSize),x=this.preRenderedChunks[0].length,s=this.preRenderedChunks.length;
this.repeat||(g=Math.min(g,x),l=Math.min(l,s));
for(var u=0;
e<l;
e++){
for(var B=0,r=d;
r<g;
r++){
var z=this.preRenderedChunks[e%s][r%x],
E=-b+r*this.chunkSize-B,F=-c+e*this.chunkSize-u;
ig.system.context.drawImage(z,E,F);
ig.Image.drawCount++;
this.debugChunks&&(ig.system.context.strokeStyle="#f0f",ig.system.context.strokeRect(E,F,this.chunkSize,this.chunkSize));
this.repeat&&z.width<this.chunkSize&&E+z.width<ig.system.realWidth&&(B+=this.chunkSize-z.width,g++)
}this.repeat&&z.height<this.chunkSize&&F+z.height<ig.system.realHeight&&(u+=this.chunkSize-z.height,l++)
}
},drawTiled:function(){
for(var b=0,c=null,d=(this.scroll.x/this.tilesize).toInt(),
e=(this.scroll.y/this.tilesize).toInt(),g=this.scroll.x%this.tilesize,l=this.scroll.y%this.tilesize,x=-g-this.tilesize,g=ig.system.width+this.tilesize-g,s=ig.system.height+this.tilesize-l,u=-1,l=-l-this.tilesize;
l<s;
u++,l+=this.tilesize){
var B=u+e;
if(B>=this.height||0>B){
if(!this.repeat)continue;
B=(B%this.height+this.height)%this.height
}for(var r=-1,z=x;
z<g;
r++,z+=this.tilesize){
b=r+d;
if(b>=this.width||0>b){
if(!this.repeat)continue;
b=(b%this.width+this.width)%this.width
}if(b=this.data[B][b])(c=this.anims[b-
1])?c.draw(z,l):this.tiles.drawTile(z,l,b-1,this.tilesize)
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

},g=Math.floor(d.pos.y/this.cellSize),l=Math.floor((d.pos.x+d.size.x)/this.cellSize)+1,x=Math.floor((d.pos.y+d.size.y)/this.cellSize)+1,s=Math.floor(d.pos.x/this.cellSize);
s<l;
s++)for(var u=g;
u<x;
u++)if(b[s])if(b[s][u]){
for(var B=b[s][u],r=0;
r<B.length;
r++)d.touches(B[r])&&!e[B[r].id]&&(e[B[r].id]=!0,ig.Entity.checkPair(d,B[r]));
B.push(d)
}else b[s][u]=[d];
else b[s]={

},b[s][u]=[d]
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
}
})
});
ig.baked=!0;

ig.module("plugins.handlers.size-handler").requires("plugins.data.vector").defines(function(){
ig.SizeHandler=ig.Class.extend({
portraitMode:!0,desktop:{
actualSize:new Vector2(window.innerWidth,window.innerHeight),actualResolution:new Vector2(480,640)
},mobile:{
actualSize:new Vector2(window.innerWidth,window.innerHeight),actualResolution:new Vector2(480,640)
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
if(ig.ua.mobile)var l=this.dynamicClickableEntityDivs[d].entity_pos_x,
x=this.dynamicClickableEntityDivs[d].entity_pos_y,g=this.dynamicClickableEntityDivs[d].width,e=this.dynamicClickableEntityDivs[d].height,s=Math.floor(l*this.scaleRatioMultiplier.x)+"px",x=Math.floor(x*this.scaleRatioMultiplier.y)+"px",g=Math.floor(g*this.scaleRatioMultiplier.x)+"px",c=Math.floor(e*this.scaleRatioMultiplier.y)+"px";
else var e=ig.domHandler.getElementById("#canvas"),e=ig.domHandler.getOffsets(e),s=e.left,u=e.top,l=this.dynamicClickableEntityDivs[d].entity_pos_x,x=this.dynamicClickableEntityDivs[d].entity_pos_y,
g=this.dynamicClickableEntityDivs[d].width,e=this.dynamicClickableEntityDivs[d].height,s=Math.floor(s+l*c)+"px",x=Math.floor(u+x*c)+"px",g=Math.floor(g*c)+"px",c=Math.floor(e*c)+"px";
ig.domHandler.css(b,{
"float":"left",position:"absolute",left:s,top:x,width:g,height:c,"z-index":3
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
urls:[e+"."+ig.Sound.FORMAT.OGG.ext,e+"."+ig.Sound.FORMAT.MP3.ext]
});
this.soundList[d]=e
}
},play:function(b){
this.stayMuteFlag||("object"===typeof b?b.play():"string"===typeof b&&this.soundList[b].play())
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
for(var c in this.soundList){
if(0>b){
this.soundList[c].volume(0);
break
}isNaN(b)?this.soundList[c].volume(1):1<b?this.soundList[c].volume(1):this.soundList[c].volume(b)
}
},getVolume:function(){
for(var b in this.soundList)return this.soundList[b].volume()
},
mute:function(b){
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
var l=c+"."+ig.Sound.FORMAT.OGG.ext;
ig.ua.mobile?ig.ua.iOS&&
(l=b):(c=navigator.userAgent.toLowerCase(),-1!=c.indexOf("safari")&&-1>=c.indexOf("chrome")&&(l=b));
var x=new XMLHttpRequest;
x.open("GET",l,!0);
x.responseType="arraybuffer";
x.onload=function(){
this.webaudio.context.decodeAudioData(x.response,function(b){
this.webaudio.buffer=b;
this.webaudio.source_loop={

};
this.bgmPlaying?this.play():this.stop()
}.bind(this),function(){
console.log('Error decoding audio "'+l+'".')
})
}.bind(this);
x.send();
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
var l=function(){
this._duration=this.audio.duration;
this._loaded||(this._loaded=!0);
this.bgmPlaying?this.play():this.stop();
this.audio.removeEventListener("canplaythrough",l,!1)
}.bind(this);

this.audio.addEventListener("canplaythrough",l,!1);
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
},buttonSound:{
path:"media/audio/button"
},collectCoinSound:{
path:"media/audio/play/coin"
},shieldOn:{
path:"media/audio/play/shield-on"
},shieldOff:{
path:"media/audio/play/shield-off"
},powerUp:{
path:"media/audio/play/power-up"
},explosion:{
path:"media/audio/play/explosion"
}
},
bgm:{
background:{
path:"media/audio/background",startOgg:0,endOgg:14.188,startMp3:0,endMp3:14.188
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
var l=b.touches[g];
l&&this.touches.push({
x:(l.clientX-e.left)/c,y:(l.clientY-e.top)/d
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
var l=b.touches[g];
l&&this.touches.push({
x:(l.clientX-e.left)/c,y:(l.clientY-e.top)/d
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
for(var l=b[g],x="undefined"!=typeof l.identifier?l.identifier:"undefined"!=typeof l.pointerId?l.pointerId:1,s=(l.clientX-e.left)/c,l=(l.clientY-e.top)/d,u=0;
u<this.touches.length;
++u)this.touches[u].identifier==x&&this.touches.splice(u,1);
this.touches.push({
x:s,y:l,identifier:x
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
"undefined"!=typeof b.identifier?b.identifier:"undefined"!=typeof b.pointerId?b.pointerId:1,l=0;
l<this.touches.length;
++l)if(this.touches[l].identifier==g){
var x=(b.clientY-e.top)/d;
this.touches[l].x=(b.clientX-e.left)/c;
this.touches[l].y=x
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
splashDesktop:new ig.Image("media/graphics/splash/desktop/cover.jpg"),splashMobile:new ig.Image("media/graphics/splash/mobile/cover.jpg"),splashText:new ig.Image("media/graphics/splash/splash-text.png"),splashBoat:new ig.Image("media/graphics/splash/splash-boat.png"),resources:[new ig.Sound("media/audio/background.mp3"),new ig.Sound("media/audio/background.ogg"),new ig.Sound("media/audio/branding/splash/opening.mp3"),
new ig.Sound("media/audio/branding/splash/opening.ogg"),new ig.Sound("media/audio/button.mp3"),new ig.Sound("media/audio/button.ogg"),new ig.Sound("media/audio/opening/ching.mp3"),new ig.Sound("media/audio/opening/ching.ogg"),new ig.Sound("media/audio/opening/kittyopening.mp3"),new ig.Sound("media/audio/opening/kittyopening.ogg"),new ig.Sound("media/audio/opening/opening.mp3"),new ig.Sound("media/audio/opening/opening.ogg"),new ig.Sound("media/audio/play/coin.mp3"),new ig.Sound("media/audio/play/coin.ogg"),
new ig.Sound("media/audio/play/explosion.mp3"),new ig.Sound("media/audio/play/explosion.ogg"),new ig.Sound("media/audio/play/power-up.mp3"),new ig.Sound("media/audio/play/power-up.ogg"),new ig.Sound("media/audio/play/shield-off.mp3"),new ig.Sound("media/audio/play/shield-off.ogg"),new ig.Sound("media/audio/play/shield-on.mp3"),new ig.Sound("media/audio/play/shield-on.ogg"),new ig.Sound("media/audio/play/static.mp3"),new ig.Sound("media/audio/play/static.ogg"),new ig.Sound("media/audio/start.mp3"),
new ig.Sound("media/audio/start.ogg"),new ig.Image("media/graphics/backgrounds/desktop/background.jpg"),new ig.Image("media/graphics/backgrounds/mobile/background.jpg"),new ig.Image("media/graphics/game/background-loop.png"),new ig.Image("media/graphics/game/background-sea.png"),new ig.Image("media/graphics/game/background.png"),new ig.Image("media/graphics/game/boat-1-trail.png"),new ig.Image("media/graphics/game/boat-1.png"),new ig.Image("media/graphics/game/boat-2-trail.png"),new ig.Image("media/graphics/game/boat-2.png"),
new ig.Image("media/graphics/game/boat-3-trail.png"),new ig.Image("media/graphics/game/boat-3.png"),new ig.Image("media/graphics/game/boat-4-trail.png"),new ig.Image("media/graphics/game/boat-4.png"),new ig.Image("media/graphics/game/boat-5-trail.png"),new ig.Image("media/graphics/game/boat-5.png"),new ig.Image("media/graphics/game/button-boats.png"),new ig.Image("media/graphics/game/button-home.png"),new ig.Image("media/graphics/game/button-menu.png"),new ig.Image("media/graphics/game/button-more-games.png"),
new ig.Image("media/graphics/game/button-nav.png"),new ig.Image("media/graphics/game/button-pause.png"),new ig.Image("media/graphics/game/button-play.png"),new ig.Image("media/graphics/game/button-settings.png"),new ig.Image("media/graphics/game/button-sound.png"),new ig.Image("media/graphics/game/crash-fx.png"),new ig.Image("media/graphics/game/item-badge.png"),new ig.Image("media/graphics/game/item-coin-2.png"),new ig.Image("media/graphics/game/item-coin-big.png"),new ig.Image("media/graphics/game/item-coin-logo.png"),
new ig.Image("media/graphics/game/item-coin-small.png"),new ig.Image("media/graphics/game/item-coin.png"),new ig.Image("media/graphics/game/item-shield.png"),new ig.Image("media/graphics/game/message-board.png"),new ig.Image("media/graphics/game/obstacle-1.png"),new ig.Image("media/graphics/game/obstacle-2.png"),new ig.Image("media/graphics/game/obstacle-3.png"),new ig.Image("media/graphics/game/obstacle-4.png"),new ig.Image("media/graphics/game/obstacle-5.png"),new ig.Image("media/graphics/game/obstacle-6.png"),
new ig.Image("media/graphics/game/popup-boats.png"),new ig.Image("media/graphics/game/popup-crashed.png"),new ig.Image("media/graphics/game/popup-paused.png"),new ig.Image("media/graphics/game/result-obs-1.png"),new ig.Image("media/graphics/game/result-obs-2.png"),new ig.Image("media/graphics/game/result-obs-3.png"),new ig.Image("media/graphics/game/result-obs-4.png"),new ig.Image("media/graphics/game/result-obs-5.png"),new ig.Image("media/graphics/game/result-obs-6.png"),new ig.Image("media/graphics/game/score-board.png"),
new ig.Image("media/graphics/game/shop-boats.png"),new ig.Image("media/graphics/generic-ad/dark/close-button.png"),new ig.Image("media/graphics/generic-ad/light/close-button.png"),new ig.Image("media/graphics/misc/invisible.png"),new ig.Image("media/graphics/opening/kitty.png"),new ig.Image("media/graphics/opening/kittytitle.png"),new ig.Image("media/graphics/opening/m_icon.png"),new ig.Image("media/graphics/opening/shield.png"),new ig.Image("media/graphics/opening/title.png"),new ig.Image("media/graphics/orientate/portrait.jpg"),
new ig.Image("media/graphics/orientate/scroll_down.png"),new ig.Image("media/graphics/overlays/close-button.png"),new ig.Image("media/graphics/overlays/close-button2.png"),new ig.Image("media/graphics/splash/desktop/cover.jpg"),new ig.Image("media/graphics/splash/mobile/cover-start.jpg"),new ig.Image("media/graphics/splash/mobile/cover.jpg"),new ig.Image("media/graphics/splash/splash-boat.png"),new ig.Image("media/graphics/splash/splash-text.png"),new ig.Image("media/graphics/sprites/btn_more_games.png")],
init:function(b,c){
this.parent(b,c);
ig.apiHandler.run("MJSPreroll")
},end:function(){
this.parent();
if(ig.ua.mobile){
var b=ig.domHandler.getElementById("#play");
ig.domHandler.show(b)
}b=0<=document.URL.indexOf("localhost")?500:3E3;
window.setTimeout("ig.system.setGame(MyGame)",b)
},setupCustomAnimation:function(){
this.customAnim=new ig.Animation(this.customAnim,0.05,[0,1,2,3,4,5]);
this.customAnim.currentFrame=0;
ig.loadingScreen=this;
ig.loadingScreen.animationTimer=window.setInterval("ig.loadingScreen.animate()",
100)
},animate:function(){
this.customAnim.currentFrame<this.customAnim.sequence.length?this.customAnim.currentFrame++:this.customAnim.currentFrame=0;
this.customAnim.gotoFrame(this.customAnim.currentFrame)
},draw:function(){
ig.system.context.font="24pt helsinki";
ig.system.context.fillText("Preload Font",0,-100);
this._drawStatus+=(this.status-this._drawStatus)/5;
ig.system.context.fillStyle="#000";
ig.system.context.fillRect(0,0,ig.system.width,ig.system.height);
var b,c;
b=3*ig.system.width/4;
c=ig.system.width/
8;
this.splashMobile.draw(0,0);
this.splashText.draw(4*c-this.splashText.width/2,270);
ig.system.context.fillStyle="#04ffff";
this.drawRoundedRect(c,320,b,40,10);
ig.system.context.fillStyle="#ffffff";
this.drawRoundedRect(c+5,325,(b-10)*this._drawStatus,30,8);
this.splashBoat.draw(c-this.splashBoat.width/2+b*this._drawStatus,320-(this.splashBoat.height-40)/2)
},drawRoundedRect:function(b,c,d,e,g){
ig.system.context.beginPath();
ig.system.context.moveTo(b+g,c);
ig.system.context.lineTo(b+d-g,c);
ig.system.context.quadraticCurveTo(b+
d,c,b+d,c+g);
ig.system.context.lineTo(b+d,c+e-g);
ig.system.context.quadraticCurveTo(b+d,c+e,b+d-g,c+e);
ig.system.context.lineTo(b+g,c+e);
ig.system.context.quadraticCurveTo(b,c+e,b,c+e-g);
ig.system.context.lineTo(b,c+g);
ig.system.context.quadraticCurveTo(b,c,b+g,c);
ig.system.context.fill()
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

},l={

},x={

},s=0,u=!1,B=!1,r=!1;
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
r=b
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
B=!0;
u=new ig.Timer;
for(var d in c)this.initEnd(d,c,l);
for(d in l)this.initStart(d,l,b,g),this.initDelta(d,x,b,l)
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
if(!B)return!1;
if(this.delay){
if(u.delta()<this.delay)return;
this.delay=0;
u.reset()
}if(this.paused||this.complete)return!1;
var c=(u.delta()+s)/this.duration,c=1<c?1:c,d=this.easing(c);
for(property in x)this.propUpdate(property,b,g,x,d);
if(1<=c){
if(0==this.loopNum||
!this.loop){
this.complete=!0;
if(this.onComplete)this.onComplete();
r&&r.start();
return!1
}if(this.loop==ig.Tween.Loop.Revert){
for(property in g)this.propSet(property,g,b);
s=0;
u.reset();
-1!=this.loopNum&&this.loopNum--
}else if(this.loop==ig.Tween.Loop.Reverse){
c={

};
d={

};
ig.merge(c,l);
ig.merge(d,g);
ig.merge(g,c);
ig.merge(l,d);
for(property in l)this.initDelta(property,x,b,l);
s=0;
u.reset();
-1!=this.loopNum&&this.loopNum--
}
}
};
this.pause=function(){
this.paused=!0;
s+=u.delta()
};
this.resume=function(){
this.paused=
!1;
u.reset()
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
-1<d.message.indexOf("QuotaExceededError")&&console.log("Local Storage Quota Exceeded.")
}
},setHighest:function(b,c){
c>this.getFloat(b)&&this.set(b,c)
},remove:function(b){
if(!this.isCapable())return null;

window.localStorage.removeItem(b)
},clear:function(){
if(!this.isCapable())return null;
window.localStorage.clear()
},isWritable:function(){
if(!this.isCapable())return null;
try{
return test="test",window.localStorage.setItem(test,test),this.remove(test),!0
}catch(b){
return-1<b.message.indexOf("QuotaExceededError")&&console.log("Local Storage Quota Exceeded."),!1
}
}
})
});
ig.baked=!0;

ig.module("plugins.fake-storage").requires("impact.game").defines(function(){
ig.FakeStorage=ig.Class.extend({
tempData:{

},init:function(){
ig.FakeStorage.instance=this
},initUnset:function(b,c){
null===this.get(b)&&this.set(b,c)
},set:function(b,c){
this.tempData[b]=c
},setHighest:function(b,c){
c>this.getFloat(b)&&this.set(b,c)
},get:function(b){
return this.tempData[b]
},getInt:function(b){
return~~this.get(b)
},getFloat:function(b){
return parseFloat(this.get(b))
},getBool:function(b){
return!!this.get(b)
},isSet:function(b){
return null!==
this.get(b)
},remove:function(){
delete this.tempData.key
},clear:function(){
this.tempData={

}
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
var l=window.innerHeight/mobileHeight,x=window.innerWidth/
mobileWidth;
$("#"+g.id).css("left",this.pos.x*x);
$("#"+g.id).css("top",this.pos.y*l);
$("#"+g.id).css("width",this.size.x*x);
$("#"+g.id).css("height",this.size.y*l)
}else l=w/2-destW/2,x=h/2-destH/2,console.log(l,x),$("#"+g.id).css("left",l+this.pos.x*multiplier),$("#"+g.id).css("top",x+this.pos.y*multiplier),$("#"+g.id).css("width",this.size.x*multiplier),$("#"+g.id).css("height",this.size.y*multiplier);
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
320>=ig.system.width?ig.system.context.!1:ig.system.context.!1;
this.parent();
this.splash&&ig.system.context.drawImage(this.splash.data,0,0,this.splash.data.width,this.splash.data.height,this.pos.x,this.pos.y,this.size.x,this.size.y)
}
})
});
this.END_BRANDING_SPLASH;
ig.baked=!0;

ig.module("game.entities.button").requires("impact.entity").defines(function(){
EntityButton=ig.Entity.extend({
collides:ig.Entity.COLLIDES.NEVER,type:ig.Entity.TYPE.A,zIndex:6,sfx:"buttonSound",init:function(b,c,d){
this.parent(b,c,d);
!ig.global.wm&&!isNaN(d.zIndex)&&(this.zIndex=d.zIndex)
},clicked:function(){
ig.soundHandler.sfxPlayer.play(this.sfx)
},clicking:function(){

},released:function(){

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
var l=ig.domHandler.create("a");
e?(ig.domHandler.attr(l,"href",c),ig.domHandler.attr(l,"target","_blank")):ig.domHandler.attr(l,"href",c);
c=ig.domHandler.create("img");
ig.domHandler.css(c,{
width:"100%",height:"100%"
});
ig.domHandler.attr(c,"src",d);
d=Math.min(ig.sizeHandler.scaleRatioMultiplier.x,
ig.sizeHandler.scaleRatioMultiplier.y);
if(ig.ua.mobile){
e=Math.floor(this.pos.x*ig.sizeHandler.scaleRatioMultiplier.x)+"px";
var x=Math.floor(this.pos.y*ig.sizeHandler.scaleRatioMultiplier.y)+"px",s=Math.floor(this.size.x*ig.sizeHandler.scaleRatioMultiplier.x)+"px";
d=Math.floor(this.size.y*ig.sizeHandler.scaleRatioMultiplier.y)+"px"
}else e=ig.domHandler.getElementById("#canvas"),e=ig.domHandler.getOffsets(e),x=e.top,e=Math.floor(e.left+this.pos.x*d)+"px",x=Math.floor(x+this.pos.y*d)+"px",s=Math.floor(this.size.x*
d)+"px",d=Math.floor(this.size.y*d)+"px";
ig.domHandler.css(g,{
"float":"left",position:"absolute",left:e,top:x,width:s,height:d,"z-index":3
});
ig.domHandler.addEvent(g,"mousemove",ig.input.mousemove.bind(ig.input),!1);
ig.domHandler.appendChild(l,c);
ig.domHandler.appendChild(g,l);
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

ig.module("game.entities.button-branding-logo").requires("game.entities.button","plugins.clickable-div-layer").defines(function(){
EntityButtonBrandingLogo=EntityButton.extend({
type:ig.Entity.TYPE.A,gravityFactor:0,logo:new ig.AnimationSheet("branding/logo.png",_SETTINGS.Branding.Logo.Width,_SETTINGS.Branding.Logo.Height),zIndex:6,size:{
x:64,y:66
},clickableLayer:null,link:null,newWindow:!1,div_layer_name:"branding-logo",name:"brandinglogo",init:function(b,c,d){
this.parent(b,c,d);
if(!ig.global.wm){
if("undefined"==
typeof wm)if(_SETTINGS.Branding.Logo.Enabled)this.size.x=_SETTINGS.Branding.Logo.Width,this.size.y=_SETTINGS.Branding.Logo.Height,this.anims.idle=new ig.Animation(this.logo,0,[0],!0),this.currentAnim=this.anims.idle,d&&d.centralize&&(this.pos.x=ig.system.width/2-this.size.x/2,console.log("centralize true ... centering branded logo ...")),_SETTINGS.Branding.Logo.LinkEnabled&&(this.link=_SETTINGS.Branding.Logo.Link,this.newWindow=_SETTINGS.Branding.Logo.NewWindow,this.clickableLayer=new ClickableDivLayer(this));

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

ig.module("game.entities.branding-logo-placeholder").requires("impact.entity","game.entities.button-branding-logo").defines(function(){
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
if(null!==b)null!==this.hoveringItem?this.hoveringItem!=b&&("function"==typeof this.hoveringItem.leave&&this.hoveringItem.leave(),"function"==
typeof b.over&&b.over()):"function"==typeof b.over&&b.over(),this.hoveringItem=b,this.clickObject(b),this.objectArray=[];
else if(null!==this.hoveringItem&&"function"==typeof this.hoveringItem.leave&&(this.hoveringItem.leave(),this.hoveringItem=null),this.isReleased){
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
zIndex:1E3,ignorePause:!0,_wmDrawBox:!0,_wmBoxColor:"rgba(0, 0, 255, 0.7)",size:{
x:10,y:10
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
var l=w/2-destW/2,x=h/
2-destH/2;
w==mobileWidth?($("#"+g.id).css("left",this.pos.x),$("#"+g.id).css("top",this.pos.y)):($("#"+g.id).css("left",l+this.pos.x*multiplier),$("#"+g.id).css("top",x+this.pos.y*multiplier));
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

ig.module("game.entities.button-play").requires("game.entities.button").defines(function(){
EntityButtonPlay=EntityButton.extend({
zIndex:6,size:{
x:94,y:94
},type:ig.Entity.TYPE.B,animSheet:new ig.AnimationSheet("media/graphics/game/button-play.png",94,94),init:function(b,c,d){
this.parent(b,c,d);
this.addAnim("idle",0.1,[0])
},update:function(){
this.parent()
},draw:function(){
this.parent()
},clicked:function(){
this.parent();
ig.game.tutorial?ig.game.loadLevel(LevelTutorial):ig.game.loadLevel(LevelPlay)
}
})
});

ig.baked=!0;

ig.module("game.entities.popup-shop").requires("impact.entity","game.entities.button").defines(function(){
EntityPopupShop=ig.Entity.extend({
zIndex:7,size:{
x:410,y:582
},type:ig.Entity.TYPE.B,animSheet:new ig.AnimationSheet("media/graphics/game/popup-boats.png",410,582),coinImage:new ig.Image("media/graphics/game/item-coin-big.png"),buttons:[],boatModels:null,currentBoat:0,priceList:[100,200,600,1400,3E3],move:!0,onMenu:!0,init:function(b,c,d){
this.parent(b,c,d);
ig.game.hideOverlay(["more-games"]);
this.currentBoat=
ig.game.playerType;
this.purchasedBoat=ig.game.storage.get("purchasedBoat");
this.context=ig.system.context;
this.addAnim("idle",0.1,[0]);
this.pos.x=ig.system.width/2-this.size.x/2;
this.pos.y=-this.size.y;
targetY=ig.system.height/2-this.size.y/2;
this.buttons.push(ig.game.spawnEntity(EntityButtonNav,this.pos.x+17,0,{
index:"left",target:this
}));
this.buttons.push(ig.game.spawnEntity(EntityButtonNav,this.pos.x+this.size.x-20,0,{
index:"right",target:this
}));
this.buttons.push(ig.game.spawnEntity(EntityButtonMenu,
this.pos.x+this.size.x/2,this.pos.y+this.size.y,{
target:this
}));
this.boatModels=ig.game.spawnEntity(EntityShopBoats,this.pos.x+this.size.x/2,this.pos.y+(this.size.y-84)/2);
this.tween({
pos:{
y:targetY
}
},0.5).start();
this.onMenu="undefined"!=typeof ig.game.getEntityByName("moregames")
},update:function(){
this.parent();
this.buttons[0].pos.y=this.pos.y+this.size.y/2-this.buttons[0].size.y/2+20;
this.buttons[1].pos.y=this.pos.y+this.size.y/2-this.buttons[1].size.y/2+20;
this.buttons[2].pos.y=this.pos.y+this.size.y-
this.buttons[2].size.y-14;
this.boatModels.pos.y=this.pos.y+this.size.y/2-this.boatModels.size.y/2+30;
this.boatModels.currentAnim.gotoFrame(this.currentBoat);
this.move&&ig.game.sortEntities();
this.pos.y>=ig.system.height&&(this.onMenu&&ig.game.showOverlay(["more-games"]),this.kill())
},draw:function(){
this.parent();
this.context.font="40pt helsinki";
this.context.fillStyle="#03588d";
this.currentBoat<=ig.game.purchasedBoats?(this.context.textAlign="center",fillXPos=this.pos.x+this.size.x/2,fillYPos=this.pos.y+
this.coinImage.height/2+115,this.context.fillText(_STRINGS.Menu.Unlocked,fillXPos,fillYPos)):(this.context.textAlign="left",price=this.priceList[this.currentBoat],textWidth=this.context.measureText(price).width,fillXPos=this.pos.x+this.size.x/2-(this.coinImage.width+textWidth+10)/2,fillYPos=this.pos.y+95,this.coinImage.draw(fillXPos,fillYPos),fillXPos+=this.coinImage.width+10,fillYPos+=this.coinImage.height/2+20,this.context.fillText(price,fillXPos,fillYPos))
},hideAndKill:function(){
this.tween({
pos:{
y:ig.system.height
}
},
0.5).start()
}
});
EntityButtonNav=EntityButton.extend({
zIndex:8,size:{
x:93,y:93
},type:ig.Entity.TYPE.B,animSheet:new ig.AnimationSheet("media/graphics/game/button-nav.png",93,93),init:function(b,c,d){
this.parent(b,c,d);
this.addAnim("left",0.1,[0]);
this.addAnim("right",0.1,[1]);
this.currentAnim=this.anims[d.index];
"right"==d.index&&(this.pos.x-=this.size.x)
},update:function(){
this.parent()
},draw:function(){
this.parent()
},clicked:function(){
this.parent();
"undefined"!=typeof this.target&&("left"==this.index&&
(0<this.target.currentBoat?this.target.currentBoat--:this.target.currentBoat=4),"right"==this.index&&(4>this.target.currentBoat?this.target.currentBoat++:this.target.currentBoat=0),this.checkSelectedBoats());
textToast=ig.game.getEntitiesByType(EntityTextToast);
textToast.length&&textToast[0].kill()
},checkSelectedBoats:function(){
this.target.currentBoat<=ig.game.purchasedBoats&&(ig.game.playerType=this.target.currentBoat,ig.game.storage.set("boat-dash-playerType",ig.game.playerType))
}
});
EntityShopBoats=
ig.Entity.extend({
zIndex:8,size:{
x:155,y:301
},type:ig.Entity.TYPE.B,animSheet:new ig.AnimationSheet("media/graphics/game/shop-boats.png",155,301),init:function(b,c,d){
this.parent(b,c,d);
this.addAnim("idle",0.01,[0,1,2,3,4],!0);
this.pos.x-=this.size.x/2
},update:function(){
this.parent()
},draw:function(){
this.parent()
},clicked:function(){

}
});
EntityButtonMenu=EntityButton.extend({
zIndex:8,size:{
x:95,y:93
},type:ig.Entity.TYPE.B,animSheet:new ig.AnimationSheet("media/graphics/game/button-menu.png",95,93),
target:null,notification:null,init:function(b,c,d){
this.parent(b,c,d);
this.addAnim("idle",0.1,[0]);
this.pos.x-=this.size.x/2
},update:function(){
this.parent()
},draw:function(){
this.parent()
},clicked:function(){
this.parent();
if(this.target.currentBoat>ig.game.purchasedBoats){
if(null===this.notification||this.notification._killed)this.notification=ig.game.spawnEntity(EntityTextToast,0,this.pos.y,{
text:_STRINGS.Menu.LockedBoat
})
}else null!==this.target&&(null!==this.notification&&this.notification.kill(),
this.target.hideAndKill())
}
});
EntityTextToast=ig.Entity.extend({
zIndex:888,size:{
x:1,y:1
},toastTimer:new ig.Timer,text:"blank",init:function(b,c,d){
this.parent(b,c,d);
this.context=ig.system.context;
this.toastTimer.set(3)
},update:function(){
this.parent();
0<this.toastTimer.delta()&&this.kill()
},draw:function(){
this.parent();
0>this.toastTimer.delta()&&(this.context.font="17pt helsinki",this.context.fillStyle="#333333",this.context.textAlign="center",this.context.fillText(this.text,ig.system.width/2+
2,this.pos.y-2),this.context.fillStyle="#ff8d00",this.context.textAlign="center",this.context.fillText(this.text,ig.system.width/2,this.pos.y-4))
}
})
});
ig.baked=!0;

ig.module("game.entities.button-boats").requires("game.entities.button","game.entities.popup-shop").defines(function(){
EntityButtonBoats=EntityButton.extend({
zIndex:6,size:{
x:94,y:93
},type:ig.Entity.TYPE.B,animSheet:new ig.AnimationSheet("media/graphics/game/button-boats.png",94,93),init:function(b,c,d){
this.parent(b,c,d);
this.addAnim("idle",0.1,[0]);
this.context=ig.system.context
},update:function(){
this.parent()
},draw:function(){
this.parent();
ig.game.newBoat&&(this.context.beginPath(),this.context.fillStyle=
"#ff2525",this.context.arc(this.pos.x+this.size.x-10,this.pos.y+10,12,0,2*Math.PI),this.context.fill())
},clicked:function(){
this.parent();
ig.game.spawnEntity(EntityPopupShop,0,0);
ig.game.newBoat=0;
ig.game.storage.set("boat-dash-newBoat",0)
},clicking:function(){

}
})
});
ig.baked=!0;

ig.module("game.entities.button-more-games").requires("game.entities.button","plugins.clickable-div-layer").defines(function(){
EntityButtonMoreGames=EntityButton.extend({
type:ig.Entity.TYPE.A,gravityFactor:0,animSheet:new ig.AnimationSheet("media/graphics/game/button-more-games.png",90,90),size:{
x:90,y:90
},zIndex:6,clickableLayer:null,link:null,newWindow:!1,div_layer_name:"more-games",name:"moregames",init:function(b,c,d){
this.parent(b,c,d);
this.addAnim("idle",0,[0],!0);
ig.global.wm||(this.div_layer_name=
d.div_layer_name?d.div_layer_name:"more-games",_SETTINGS.MoreGames.Enabled?(_SETTINGS.MoreGames.Link&&(this.link=_SETTINGS.MoreGames.Link),_SETTINGS.MoreGames.NewWindow&&(this.newWindow=_SETTINGS.MoreGames.NewWindow),this.clickableLayer=new ClickableDivLayer(this)):this.kill())
},ready:function(){
ig.game.showOverlay(["more-games"])
},show:function(){
var b=ig.domHandler.getElementById("#"+this.div_layer_name);
ig.domHandler.show(b)
},hide:function(){
var b=ig.domHandler.getElementById("#"+this.div_layer_name);

ig.domHandler.hide(b)
},clicked:function(){
this.parent()
},clicking:function(){

},released:function(){

}
})
});
ig.baked=!0;

ig.module("game.entities.button-sound-toggle").requires("game.entities.button").defines(function(){
EntityButtonSoundToggle=EntityButton.extend({
zIndex:6,size:{
x:94,y:94
},type:ig.Entity.TYPE.B,animSheet:new ig.AnimationSheet("media/graphics/game/button-sound.png",94,94),init:function(b,c,d){
this.parent(b,c,d);
this.addAnim("on",0.1,[1],!0);
this.addAnim("off",0.1,[0],!0);
this.currentAnim=ig.game.soundOn?this.anims.off:this.anims.on
},update:function(){
this.parent()
},draw:function(){
this.parent()
},clicked:function(){
this.parent();

ig.game.soundOn=!ig.game.soundOn;
ig.game.soundOn?(ig.soundHandler.unmuteAll(!0),this.currentAnim=this.anims.off,ig.game.storage.set("boat-dash-soundState",!0)):(ig.soundHandler.muteAll(!0),this.currentAnim=this.anims.on,ig.game.storage.set("boat-dash-soundState",!1))
},clicking:function(){

},released:function(){

}
})
});
ig.baked=!0;

ig.module("game.levels.menu").requires("impact.image","game.entities.button-play","game.entities.button-boats","game.entities.button-more-games","game.entities.button-sound-toggle","game.entities.pointer").defines(function(){
LevelMenu={
entities:[{
type:"EntityButtonPlay",x:192,y:324
},{
type:"EntityButtonBoats",x:284,y:412
},{
type:"EntityButtonMoreGames",x:194,y:506
},{
type:"EntityButtonSoundToggle",x:100,y:412
},{
type:"EntityPointer",x:50,y:50
}],layer:[{
name:"base",width:30,height:40,linkWithCollision:!1,
visible:1,tilesetName:"media/graphics/game/background.png",repeat:!1,preRender:!1,distance:"1",tilesize:16,foreground:!1,data:[[1,2,3,4,5,6,7,8,9,10,11,12,13,14,15,16,17,18,19,20,21,22,23,24,25,26,27,28,29,30],[31,32,33,34,35,36,37,38,39,40,41,42,43,44,45,46,47,48,49,50,51,52,53,54,55,56,57,58,59,60],[61,62,63,64,65,66,67,68,69,70,71,72,73,74,75,76,77,78,79,80,81,82,83,84,85,86,87,88,89,90],[91,92,93,94,95,96,97,98,99,100,101,102,103,104,105,106,107,108,109,110,111,112,113,114,115,116,117,118,119,
120],[121,122,123,124,125,126,127,128,129,130,131,132,133,134,135,136,137,138,139,140,141,142,143,144,145,146,147,148,149,150],[151,152,153,154,155,156,157,158,159,160,161,162,163,164,165,166,167,168,169,170,171,172,173,174,175,176,177,178,179,180],[181,182,183,184,185,186,187,188,189,190,191,192,193,194,195,196,197,198,199,200,201,202,203,204,205,206,207,208,209,210],[211,212,213,214,215,216,217,218,219,220,221,222,223,224,225,226,227,228,229,230,231,232,233,234,235,236,237,238,239,240],[241,242,
243,244,245,246,247,248,249,250,251,252,253,254,255,256,257,258,259,260,261,262,263,264,265,266,267,268,269,270],[271,272,273,274,275,276,277,278,279,280,281,282,283,284,285,286,287,288,289,290,291,292,293,294,295,296,297,298,299,300],[301,302,303,304,305,306,307,308,309,310,311,312,313,314,315,316,317,318,319,320,321,322,323,324,325,326,327,328,329,330],[331,332,333,334,335,336,337,338,339,340,341,342,343,344,345,346,347,348,349,350,351,352,353,354,355,356,357,358,359,360],[361,362,363,364,365,366,
367,368,369,370,371,372,373,374,375,376,377,378,379,380,381,382,383,384,385,386,387,388,389,390],[391,392,393,394,395,396,397,398,399,400,401,402,403,404,405,406,407,408,409,410,411,412,413,414,415,416,417,418,419,420],[421,422,423,424,425,426,427,428,429,430,431,432,433,434,435,436,437,438,439,440,441,442,443,444,445,446,447,448,449,450],[451,452,453,454,455,456,457,458,459,460,461,462,463,464,465,466,467,468,469,470,471,472,473,474,475,476,477,478,479,480],[481,482,483,484,485,486,487,488,489,490,
491,492,493,494,495,496,497,498,499,500,501,502,503,504,505,506,507,508,509,510],[511,512,513,514,515,516,517,518,519,520,521,522,523,524,525,526,527,528,529,530,531,532,533,534,535,536,537,538,539,540],[541,542,543,544,545,546,547,548,549,550,551,552,553,554,555,556,557,558,559,560,561,562,563,564,565,566,567,568,569,570],[571,572,573,574,575,576,577,578,579,580,581,582,583,584,585,586,587,588,589,590,591,592,593,594,595,596,597,598,599,600],[601,602,603,604,605,606,607,608,609,610,611,612,613,614,
615,616,617,618,619,620,621,622,623,624,625,626,627,628,629,630],[631,632,633,634,635,636,637,638,639,640,641,642,643,644,645,646,647,648,649,650,651,652,653,654,655,656,657,658,659,660],[661,662,663,664,665,666,667,668,669,670,671,672,673,674,675,676,677,678,679,680,681,682,683,684,685,686,687,688,689,690],[691,692,693,694,695,696,697,698,699,700,701,702,703,704,705,706,707,708,709,710,711,712,713,714,715,716,717,718,719,720],[721,722,723,724,725,726,727,728,729,730,731,732,733,734,735,736,737,738,
739,740,741,742,743,744,745,746,747,748,749,750],[751,752,753,754,755,756,757,758,759,760,761,762,763,764,765,766,767,768,769,770,771,772,773,774,775,776,777,778,779,780],[781,782,783,784,785,786,787,788,789,790,791,792,793,794,795,796,797,798,799,800,801,802,803,804,805,806,807,808,809,810],[811,812,813,814,815,816,817,818,819,820,821,822,823,824,825,826,827,828,829,830,831,832,833,834,835,836,837,838,839,840],[841,842,843,844,845,846,847,848,849,850,851,852,853,854,855,856,857,858,859,860,861,862,
863,864,865,866,867,868,869,870],[871,872,873,874,875,876,877,878,879,880,881,882,883,884,885,886,887,888,889,890,891,892,893,894,895,896,897,898,899,900],[901,902,903,904,905,906,907,908,909,910,911,912,913,914,915,916,917,918,919,920,921,922,923,924,925,926,927,928,929,930],[931,932,933,934,935,936,937,938,939,940,941,942,943,944,945,946,947,948,949,950,951,952,953,954,955,956,957,958,959,960],[961,962,963,964,965,966,967,968,969,970,971,972,973,974,975,976,977,978,979,980,981,982,983,984,985,986,
987,988,989,990],[991,992,993,994,995,996,997,998,999,1E3,1001,1002,1003,1004,1005,1006,1007,1008,1009,1010,1011,1012,1013,1014,1015,1016,1017,1018,1019,1020],[1021,1022,1023,1024,1025,1026,1027,1028,1029,1030,1031,1032,1033,1034,1035,1036,1037,1038,1039,1040,1041,1042,1043,1044,1045,1046,1047,1048,1049,1050],[1051,1052,1053,1054,1055,1056,1057,1058,1059,1060,1061,1062,1063,1064,1065,1066,1067,1068,1069,1070,1071,1072,1073,1074,1075,1076,1077,1078,1079,1080],[1081,1082,1083,1084,1085,1086,1087,1088,
1089,1090,1091,1092,1093,1094,1095,1096,1097,1098,1099,1100,1101,1102,1103,1104,1105,1106,1107,1108,1109,1110],[1111,1112,1113,1114,1115,1116,1117,1118,1119,1120,1121,1122,1123,1124,1125,1126,1127,1128,1129,1130,1131,1132,1133,1134,1135,1136,1137,1138,1139,1140],[1141,1142,1143,1144,1145,1146,1147,1148,1149,1150,1151,1152,1153,1154,1155,1156,1157,1158,1159,1160,1161,1162,1163,1164,1165,1166,1167,1168,1169,1170],[1171,1172,1173,1174,1175,1176,1177,1178,1179,1180,1181,1182,1183,1184,1185,1186,1187,
1188,1189,1190,1191,1192,1193,1194,1195,1196,1197,1198,1199,1200]]
}]
};
LevelMenuResources=[new ig.Image("media/graphics/game/background.png")]
});
ig.baked=!0;

ig.module("game.entities.button-home").requires("game.entities.button").defines(function(){
EntityButtonHome=EntityButton.extend({
zIndex:6,size:{
x:94,y:95
},type:ig.Entity.TYPE.B,animSheet:new ig.AnimationSheet("media/graphics/game/button-home.png",94,95),init:function(b,c,d){
this.parent(b,c,d);
this.addAnim("idle",0.1,[0])
},update:function(){
this.parent()
},draw:function(){
this.parent()
},clicked:function(){
this.parent();
ig.game.paused=!1;
ig.game.loadLevel(LevelMenu)
}
})
});
ig.baked=!0;

ig.module("game.entities.popup-paused").requires("impact.entity","game.entities.button","game.entities.button-home","game.entities.button-sound-toggle").defines(function(){
EntityPopupPaused=ig.Entity.extend({
zIndex:5,size:{
x:453,y:271
},animSheet:new ig.AnimationSheet("media/graphics/game/popup-paused.png",453,271),show:!1,completedTween:!0,init:function(b,c,d){
this.parent(b,c,d);
this.addAnim("idle",0.1,[0]);
this.pos.y=ig.system.height/2-this.size.y/2;
buttonsY=this.pos.y-5;
this.buttonHome=ig.game.spawnEntity(EntityButtonHome,
this.pos.x+this.size.x/6,buttonsY+this.size.y/2);
this.buttonResume=ig.game.spawnEntity(EntityButtonResume,this.pos.x+this.size.x/2,buttonsY+this.size.y/2);
this.buttonSound=ig.game.spawnEntity(EntityButtonSoundToggle,this.pos.x+5*this.size.x/6,buttonsY+this.size.y/2)
},update:function(){
this.parent();
this.pos.x>=ig.system.width&&(this.pos.x=-453);
this.buttonHome.pos.x=this.pos.x+this.size.x/6;
this.buttonResume.pos.x=this.pos.x+this.size.x/2-this.buttonResume.size.x/2;
this.buttonSound.pos.x=this.pos.x+
5*this.size.x/6-this.buttonSound.size.x
},draw:function(){
this.parent()
},showing:function(){
targetX=ig.system.width/2-this.size.x/2;
this.tween({
pos:{
x:targetX
}
},0.5).start();
this.show=!0
},hiding:function(){
this.tween({
pos:{
x:ig.system.width+1
}
},0.5).start();
this.show=!1
}
});
EntityButtonResume=EntityButton.extend({
zIndex:6,size:{
x:94,y:94
},type:ig.Entity.TYPE.B,animSheet:new ig.AnimationSheet("media/graphics/game/button-play.png",94,94),target:null,init:function(b,c,d){
this.parent(b,c,d);
this.addAnim("idle",
0.1,[0])
},update:function(){
this.parent()
},draw:function(){
this.parent()
},clicked:function(){
this.parent();
ig.game.paused=!1
},clicking:function(){

},released:function(){

}
})
});
ig.baked=!0;

ig.module("game.entities.button-pause").requires("game.entities.button","game.entities.popup-paused").defines(function(){
EntityButtonPause=EntityButton.extend({
zIndex:4,size:{
x:60,y:60
},type:ig.Entity.TYPE.B,animSheet:new ig.AnimationSheet("media/graphics/game/button-pause.png",60,60),takeSpeed:!1,showPos:null,show:!0,init:function(b,c,d){
this.parent(b,c,d);
this.pos.x="left"==d.position?this.pos.x:ig.system.width-this.pos.x-this.size.x;
this.addAnim("idle",0.1,[0]);
this.showPos=this.pos
},update:function(){
this.parent();

this.togglePosition()
},draw:function(){
this.parent()
},clicked:function(){
this.parent();
ig.game.paused=!0
},togglePosition:function(){
thisPauseButton=this;
ig.game.paused&&this.show?this.tween({
pos:{
y:0-2*this.size.y
}
},0.5,{
onComplete:this.moveCompleted
}).start():!ig.game.paused&&!this.show&&this.tween({
pos:{
y:this.showPos.y
}
},0.25,{
onComplete:this.moveCompleted
}).start()
},moveCompleted:function(){
thisPauseButton.show=!thisPauseButton.show
}
})
});
ig.baked=!0;

ig.module("game.entities.play-fx-trail").requires("impact.entity").defines(function(){
EntityPlayFxTrail=ig.Entity.extend({
data:{
"0":{
size:{
x:65,y:130
},animSheet:"media/graphics/game/boat-1-trail.png"
},1:{
size:{
x:59,y:161
},animSheet:"media/graphics/game/boat-2-trail.png"
},2:{
size:{
x:71,y:178
},animSheet:"media/graphics/game/boat-3-trail.png"
},3:{
size:{
x:69,y:219
},animSheet:"media/graphics/game/boat-4-trail.png"
},4:{
size:{
x:86,y:250
},animSheet:"media/graphics/game/boat-5-trail.png"
}
},size:{
x:50,y:100
},
animSheet:new ig.AnimationSheet("media/graphics/game/boat-1-trail.png",65,130),target:null,zIndex:1,init:function(b,c,d){
this.parent(b,c,d);
data=this.data[d.index];
this.size=data.size;
this.animSheet=new ig.AnimationSheet(data.animSheet,data.size.x,data.size.y);
this.addAnim("trail",0.5,[0,1,2,1]);
this.pos.x-=Math.floor((this.size.x-this.target.size.x)/2);
this.pos.y=this.target.pos.y+this.target.size.y/3
},update:function(){
this.pos.x=this.target.pos.x-Math.floor((this.size.x-this.target.size.x)/2);

this.pos.y=this.target.pos.y+this.target.size.y/3;
0===this.target.angle?this.currentAnim.angle=this.target.angle:(angleMinus=this.target.left?-0.1:0.1,this.currentAnim.angle=this.target.angle-angleMinus);
0<this.target.speed&&!this.target.paused&&this.parent()
}
})
});
ig.baked=!0;

ig.module("game.entities.play-fx-crash").requires("impact.entity").defines(function(){
EntityPlayFxCrash=ig.Entity.extend({
size:{
x:126,y:102
},animSheet:new ig.AnimationSheet("media/graphics/game/crash-fx.png",126,102),init:function(b,c,d){
this.parent(b,c,d);
this.addAnim("explode",0.1,[0,1,2,3,4,3],!0);
this.currentAnim=this.anims.explode;
this.pos.x-=this.size.x/2;
this.pos.y-=this.size.y/2
},update:function(){
this.parent();
5==this.currentAnim.frame&&this.kill()
}
})
});
ig.baked=!0;

ig.module("game.entities.play-icon-super").requires("impact.entity").defines(function(){
EntityPlayIconSuper=ig.Entity.extend({
zIndex:2,size:{
x:37,y:44
},animSheet:new ig.AnimationSheet("media/graphics/game/item-badge.png",39,40),duration:new ig.Timer(5),paused:!1,init:function(b,c,d){
this.parent(b,c,d);
this.pos.x=3*ig.system.width/4-this.size.x;
this.pos.y-=this.size.y/2;
this.addAnim("idle",0.1,[0]);
this.addAnim("blink",1,[0,6]);
this.currentAnim=this.anims.blink;
this.duration.set(5)
},update:function(){
ig.game.paused?
this.duration.pause():(this.duration.unpause(),this.currentAnim.frameTime=this.duration.delta()/-5,0<=this.duration.delta()&&this.kill(),this.parent())
},draw:function(){
this.parent()
}
})
});
ig.baked=!0;

ig.module("game.entities.play-player").requires("impact.entity","game.entities.play-fx-trail","game.entities.play-fx-crash","game.entities.play-icon-super").defines(function(){
EntityPlayPlayer=ig.Entity.extend({
data:{
animSheet:["media/graphics/game/boat-1.png","media/graphics/game/boat-2.png","media/graphics/game/boat-3.png","media/graphics/game/boat-4.png","media/graphics/game/boat-5.png"],size:[{
x:46,y:68
},{
x:44,y:95
},{
x:57,y:110
},{
x:61,y:165
},{
x:59,y:187
}],offset:[{
x:7,y:1
},{
x:8,y:1
},{
x:0,y:0
},
{
x:0,y:0
},{
x:0,y:0
}],sprite:[{
x:59,y:196
},{
x:59,y:225
},{
x:57,y:110
},{
x:61,y:165
},{
x:59,y:187
}],anims:[[[0,1],[1,2]],[[0,1],[1,2]],[[0,1,2,3],[0,2,1,3]],[[0],[0]],[[0],[0]]]
},accelerate:!0,angle:0,animSheet:new ig.AnimationSheet("media/graphics/game/boat-1.png",36,122),checkAgainst:ig.Entity.TYPE.B,crashed:!1,shieldTimer:new ig.Timer,height:0,invincibled:!1,invincibleTimer:new ig.Timer,left:!1,line:1,maxVel:{
x:1E4,y:1E4
},moveX:!1,moveY:!1,movingY:!1,name:"player",paused:!1,row:2,shield:0,size:{
x:36,
y:122
},speed:0,takeSpeed:!1,targetLine:1,timer:new ig.Timer,type:ig.Entity.TYPE.A,zIndex:2,killed:!1,moveAllowed:!0,crashObstacle:null,init:function(b,c,d){
this.parent(b,c,d);
this.size=this.data.size[d.index];
this.offset=this.data.offset[d.index];
this.sprite=this.data.sprite[d.index];
this.animSheet=new ig.AnimationSheet(this.data.animSheet[d.index],this.sprite.x,this.sprite.y);
this.addAnim("normal",1,this.data.anims[d.index][0]);
this.addAnim("fast",1,this.data.anims[d.index][1]);
this.addAnim("blink",
0.5,[0,5]);
this.currentAnim=this.anims.normal
},ready:function(){
ig.game.collectedCoins=0;
this.pos.x-=this.size.x/2;
this.height=this.size.y<this.sprite.y?this.sprite.y:this.size.y;
this.pos.y=ig.system.height-this.height;
this.trail=ig.game.spawnEntity(EntityPlayFxTrail,this.pos.x,this.pos.y,{
index:this.index,target:this
});
playerWithTrailHeight=this.size.y/3+this.trail.size.y;
this.height=playerWithTrailHeight>this.sprite.y?playerWithTrailHeight:this.sprite.y;
this.pos.y=ig.system.height-this.height
},
update:function(){
ig.game.paused||(this.checkMove(),this.checkMode(),this.parent())
},draw:function(){
this.parent()
},checkMove:function(){
if(ig.input.pressed("click")&&this.moveAllowed){
mouse=ig.input.mouse;
var b=ig.game.io.getClickPos();
80<b.y&&(0<b.x&&160>=b.x&&(this.targetLine=0),160<b.x&&320>=b.x&&(this.targetLine=1),320<b.x&&480>=b.x&&(this.targetLine=2));
this.targetLine!=this.line&&0<this.speed&&this.moveLine()
}
},checkMode:function(){
this.angle=this.currentAnim.angle;
this.crashed?0>this.shieldTimer.delta()?
(this.currentAnim=this.anims.blink,this.currentAnim.frameTime=-3/this.shieldTimer.delta()):(this.crashed=!1,this.currentAnim=this.anims.normal,this.zIndex=2,ig.game.sortEntities()):(this.currentAnim=400<=this.speed?this.anims.fast:this.anims.normal,currentFrameTime=50/this.speed,latestFrameTime=this.currentAnim.frameTime,currentFrameTime>=latestFrameTime+0.1?this.currentAnim.frameTime+=0.1:currentFrameTime<latestFrameTime-0.1&&(this.currentAnim.frameTime-=0.1));
this.currentAnim.angle=this.angle;
this.invincibled&&
0<=this.invincibleTimer.delta()&&(this.invincibled=!1)
},moveLine:function(){
this.stopTweens(!1);
this.currentAnim.pivot.y=this.size.y;
var b;
switch(this.targetLine){
case 0:b=ig.system.width/6-this.size.x/2;
break;
case 1:b=ig.system.width/2-this.size.x/2;
break;
case 2:b=5*ig.system.width/6-this.size.x/2
}duration=50/this.speed*(this.targetLine>this.line?this.targetLine-this.line:this.line-this.targetLine);
radiant=0;
this.line!=this.targetLine&&(radiant=this.line>this.targetLine?-0.5:0.5);
this.line=this.targetLine;

thisPlayer=this;
this.tween({
currentAnim:{
angle:radiant
}
},duration/2).start();
this.tween({
pos:{
x:b
}
},duration,{
onComplete:this.moveLineCompleted
}).start()
},moveLineCompleted:function(){
thisPlayer.tween({
currentAnim:{
angle:0
}
},duration/2).start()
},pause:function(){
this.paused||(this.invincibleTimer.pause(),this.shieldTimer.pause(),this.paused=!0)
},unpause:function(){
this.paused&&(this.invincibleTimer.unpause(),this.shieldTimer.unpause(),this.paused=!1)
},check:function(b){
!this.crashed&&"obstacle"==
b.name&&(this.invincibled?b.kill():0<this.shield?this.doBlink():(this.crashObstacle=b.obs,this.kill()))
},kill:function(){
this.trail.kill();
ig.soundHandler.sfxPlayer.play("explosion");
ig.game.spawnEntity(EntityPlayFxCrash,this.pos.x+this.size.x/2,this.pos.y);
this.killed=!0;
this.parent()
},doInvincible:function(){
ig.game.spawnEntity(EntityPlayIconSuper,280,30);
this.invincibled=!0;
this.invincibleTimer.set(5)
},doBlink:function(){
this.crashed=!0;
this.shieldTimer.set(3);
this.zIndex=4;
this.shield--;
ig.game.sortEntities();

ig.soundHandler.sfxPlayer.play("shieldOff")
}
})
});
ig.baked=!0;
ig.module("game.entities.play-sea").requires("impact.entity").defines(function(){
EntityPlaySea=ig.Entity.extend({
zIndex:0,size:{
x:480,y:960
},animSheet:new ig.AnimationSheet("media/graphics/game/background-loop.png",480,960),maxVel:{
x:1E4,y:1E4
},takeSpeed:!0,init:function(b,c,d){
this.parent(b,c,d);
this.addAnim("idle",0.1,[0]);
this.pos.y-=this.size.y
},update:function(){
ig.game.paused||this.parent()
}
})
});
ig.baked=!0;

ig.module("game.entities.play-obstacle").requires("impact.entity").defines(function(){
EntityPlayObstacle=ig.Entity.extend({
name:"obstacle",data:{
animSheet:"media/graphics/game/obstacle-1.png media/graphics/game/obstacle-2.png media/graphics/game/obstacle-3.png media/graphics/game/obstacle-4.png media/graphics/game/obstacle-5.png media/graphics/game/obstacle-6.png".split(" "),size:[{
x:97,y:40
},{
x:80,y:40
},{
x:116,y:60
},{
x:70,y:40
},{
x:112,y:40
},{
x:126,y:50
}],offset:[{
x:27,y:58
},{
x:20,y:56
},{
x:16,y:138
},
{
x:22,y:161
},{
x:19,y:16
},{
x:32,y:39
}],sprite:[{
x:150,y:138
},{
x:120,y:127
},{
x:160,y:243
},{
x:120,y:232
},{
x:160,y:67
},{
x:190,y:106
}]
},type:ig.Entity.TYPE.B,checkAgainst:ig.Entity.TYPE.A,zIndex:3,size:null,animSheet:null,maxVel:{
x:1E4,y:1E4
},takeSpeed:!0,init:function(b,c,d){
this.parent(b,c,d);
this.size=this.data.size[d.obs];
this.offset=this.data.offset[d.obs];
this.sprite=this.data.sprite[d.obs];
this.animSheet=new ig.AnimationSheet(this.data.animSheet[d.obs],this.sprite.x,this.sprite.y);
switch(d.line){
case 0:this.pos.x=
ig.system.width/6-this.size.x/2;
break;
case 1:this.pos.x=ig.system.width/2-this.size.x/2;
break;
case 2:this.pos.x=5*ig.system.width/6-this.size.x/2
}this.pos.y-=this.size.y;
this.addAnim("idle",0.5,[0,1,2,1]);
this.addAnim("stop",0.5,[0]);
this.currentAnim=this.anims.idle
},update:function(){
ig.game.paused||(this.parent(),this.pos.y-this.offset.y>ig.system.height&&this.kill());
0<this.vel.y?(this.currentAnim=this.anims.idle,this.currentAnim.frameTime=this.vel.y/400):this.currentAnim=this.anims.stop
},draw:function(){
this.parent()
}
})
});

ig.baked=!0;

ig.module("game.entities.play-item-coin").requires("impact.entity").defines(function(){
EntityPlayItemCoin=ig.Entity.extend({
name:"item-coin",data:{
size:[{
x:41,y:40
},{
x:41,y:40
}],animSheet:["media/graphics/game/item-coin.png","media/graphics/game/item-coin-2.png"],value:[1,5]
},zIndex:1,type:ig.Entity.TYPE.B,checkAgainst:ig.Entity.TYPE.A,size:{
x:41,y:40
},animSheet:new ig.AnimationSheet("media/graphics/game/item-coin.png",41,40),maxVel:{
x:1E4,y:1E4
},takeSpeed:!0,sfx:"collectCoinSound",init:function(b,c,
d){
this.parent(b,c,d);
this.animSheet=new ig.AnimationSheet(this.data.animSheet[d.index],this.size.x,this.size.y);
this.value=this.data.value[d.index];
switch(d.line){
case 0:this.pos.x=ig.system.width/6-this.size.x/2;
break;
case 1:this.pos.x=ig.system.width/2-this.size.x/2;
break;
case 2:this.pos.x=5*ig.system.width/6-this.size.x/2
}this.pos.y-=this.size.y;
this.addAnim("idle",0.1,[0,1,2,3,4,5])
},update:function(){
ig.game.paused||(this.parent(),this.pos.y>ig.system.height&&this.kill())
},draw:function(){
this.parent()
},
check:function(b){
if("player"==b.name){
ig.game.collectedCoins+=this.value;
try{
ig.soundHandler.sfxPlayer.play(this.sfx)
}catch(c){
console.log(c)
}this.kill()
}
}
})
});
ig.baked=!0;

ig.module("game.entities.play-item-special").requires("impact.entity").defines(function(){
EntityPlayItemSpecial=ig.Entity.extend({
name:"item-special",data:{
shield:{
size:{
x:48,y:48
},animSheet:"media/graphics/game/item-shield.png",frames:[0]
},badge:{
size:{
x:39,y:40
},animSheet:"media/graphics/game/item-badge.png",frames:[0,1,2,3,4,5]
}
},zIndex:1,type:ig.Entity.TYPE.B,checkAgainst:ig.Entity.TYPE.A,maxVel:{
x:1E4,y:1E4
},takeSpeed:!0,init:function(b,c,d){
this.parent(b,c,d);
this.item=this.data[d.index];
this.size=
this.item.size;
this.animSheet=new ig.AnimationSheet(this.item.animSheet,this.size.x,this.size.y);
switch(d.line){
case 0:this.pos.x=ig.system.width/6-this.size.x/2;
break;
case 1:this.pos.x=ig.system.width/2-this.size.x/2;
break;
case 2:this.pos.x=5*ig.system.width/6-this.size.x/2
}this.pos.y-=this.size.y;
this.addAnim("idle",0.1,this.item.frames)
},update:function(){
ig.game.paused||(this.parent(),this.pos.y>ig.system.height&&this.kill())
},draw:function(){
this.parent()
},check:function(b){
"player"==b.name&&
("shield"==this.index?(ig.soundHandler.sfxPlayer.play("shieldOn"),b.shield++):(ig.soundHandler.sfxPlayer.play("powerUp"),b.doInvincible()),this.kill())
}
})
});
ig.baked=!0;

ig.module("game.entities.popup-crashed").requires("impact.entity","game.entities.button-home","game.entities.button-play","game.entities.button-boats").defines(function(){
EntityPopupCrashed=ig.Entity.extend({
zIndex:5,size:{
x:412,y:586
},animSheet:new ig.AnimationSheet("media/graphics/game/popup-crashed.png",412,586),coinImage:new ig.Image("media/graphics/game/item-coin-small.png"),obsImage:new ig.Image("media/graphics/game/result-obs-1.png"),show:!1,boatNames:_STRINGS.Play.BoatNames,priceList:[100,
200,600,1400,3E3],unlockText:"",newRecord:!1,init:function(b,c,d){
this.parent(b,c,d);
this.addAnim("idle",0.1,[0]);
this.pos.x=ig.system.width/2-this.size.x/2;
this.context=ig.system.context;
buttonsY=this.pos.y+3*this.size.y/4+20;
this.buttonHome=ig.game.spawnEntity(EntityButtonHome,this.pos.x+this.size.x/6-10,buttonsY);
this.buttonPlay=ig.game.spawnEntity(EntityButtonPlay,this.pos.x+this.size.x/2,buttonsY);
this.buttonBoats=ig.game.spawnEntity(EntityButtonBoats,this.pos.x+5*this.size.x/6+10,buttonsY);

this.ready()
},ready:function(){
this.obsImage=new ig.Image("media/graphics/game/result-obs-"+(this.obstacle+1)+".png");
ig.game.coins+=ig.game.collectedCoins;
ig.game.storage.set("boat-dash-coins",ig.game.coins);
ig.game.score>ig.game.highScore&&(this.newRecord=!0,ig.game.highScore=ig.game.score,ig.game.storage.set("boat-dash-highScore",ig.game.score));
this.unlockBoat()
},update:function(){
this.parent();
this.buttonHome.pos.x=this.pos.x+this.size.x/6-10;
this.buttonPlay.pos.x=this.pos.x+this.size.x/2-this.buttonPlay.size.x/
2;
this.buttonBoats.pos.x=this.pos.x+5*this.size.x/6-this.buttonBoats.size.x+10;
buttonsY=this.pos.y+3*this.size.y/4+20;
this.buttonHome.pos.y=buttonsY;
this.buttonPlay.pos.y=buttonsY;
this.buttonBoats.pos.y=buttonsY;
ig.game.sortEntities()
},draw:function(){
this.parent();
var b=this.pos.x+this.size.x/2-this.obsImage.width/2,c=this.pos.y+90+93-this.obsImage.height/2;
this.obsImage.draw(b,c);
b=this.pos.x+this.size.x/2;
c=this.pos.y+275+25;
this.newRecord&&(this.context.font="18pt helsinki",this.context.fillStyle=
"#ff2525",this.context.textAlign="center",this.context.fillText(_STRINGS.Play.NewRecord,b,c));
b=this.pos.x+50;
c+=40;
this.context.font="26pt helsinki";
this.context.fillStyle="#03588d";
this.context.textAlign="left";
this.context.fillText(_STRINGS.Play.Score,b,c);
c+=35;
this.context.fillText(_STRINGS.Play.BestScore,b,c);
c+=35;
this.context.fillText(_STRINGS.Play.Earn,b,c);
coinX=b+this.context.measureText(_STRINGS.Play.Earn).width+5;
coinY=c-this.coinImage.height+2;
this.coinImage.draw(coinX,coinY);
c+=35;

this.context.fillText(_STRINGS.Play.Total,b,c);
coinX=b+this.context.measureText(_STRINGS.Play.Total).width+5;
coinY=c-this.coinImage.height+2;
this.coinImage.draw(coinX,coinY);
b=this.pos.x+this.size.x-50;
c=this.pos.y+275+25+40;
this.context.font="26pt helsinki";
this.context.fillStyle="#03588d";
this.context.textAlign="right";
ig.game.score=0<ig.game.score?ig.game.score:0;
this.context.fillText(ig.game.score,b,c);
c+=35;
this.context.fillText(ig.game.highScore,b,c);
c+=35;
this.context.fillText(ig.game.collectedCoins,
b,c);
this.context.fillText(ig.game.coins,b,c+35)
},showing:function(){
targetY=ig.system.height/2-this.size.y/2;
this.tween({
pos:{
y:targetY
}
},0.5).start();
this.show=!0
},hiding:function(){
this.tween({
pos:{
y:ig.system.height+1
}
},0.5).start();
this.show=!1
},unlockBoat:function(){
locked=ig.game.purchasedBoats+1;
targetPrice=this.priceList[locked];
4>ig.game.purchasedBoats&&targetPrice<=ig.game.coins&&(ig.game.purchasedBoats++,ig.game.newBoat++,ig.game.storage.set("boat-dash-purchasedBoats",ig.game.purchasedBoats),
ig.game.storage.set("boat-dash-newBoat",ig.game.newBoat))
}
})
});
ig.baked=!0;

ig.module("game.entities.notification").requires("impact.entity").defines(function(){
EntityNotification=ig.Entity.extend({
zIndex:888,size:{
x:1,y:1
},toastTimer:new ig.Timer,text:"blank",color:"#ffffff",size:"26pt",init:function(b,c,d){
this.parent(b,c,d);
this.context=ig.system.context
},update:function(){
this.parent()
},draw:function(){
this.parent();
this.context.font=this.size+" helsinki";
this.context.fillStyle="#333333";
this.context.textAlign="center";
this.context.fillText(this.text,ig.system.width/
2+2,this.pos.y-2);
this.context.fillStyle=this.color;
this.context.textAlign="center";
this.context.fillText(this.text,ig.system.width/2,this.pos.y-4)
}
})
});
ig.baked=!0;

ig.module("game.entities.play").requires("impact.entity","game.entities.button-pause","game.entities.play-player","game.entities.play-sea","game.entities.play-obstacle","game.entities.play-item-coin","game.entities.play-item-special","game.entities.popup-paused","game.entities.popup-crashed","game.entities.notification").defines(function(){
EntityPlay=ig.Entity.extend({
zIndex:4,bg1:null,bg2:null,context:null,imageScoreBoard:new ig.Image("media/graphics/game/score-board.png"),imageCoin:new ig.Image("media/graphics/game/item-coin-logo.png"),
imageShield:new ig.Image("media/graphics/game/item-shield.png"),lastObstacle:null,pauseButton:null,paused:!1,player:null,playerType:0,specialTimer:new ig.Timer(10),takeSpeed:!1,speed:200,nextSpeed:200,speedTimer:new ig.Timer(10),init:function(b,c,d){
this.parent(b,c,d)
},ready:function(){
ig.game.score=-5;
ig.game.collectedCoins=0;
ig.game.hideOverlay(["more-games"]);
this.playerType=ig.game.playerType;
this.bg1=ig.game.spawnEntity(EntityPlaySea,0,ig.system.height);
this.bg2=ig.game.spawnEntity(EntityPlaySea,
0,this.bg1.pos.y);
this.player=ig.game.spawnEntity(EntityPlayPlayer,240,640,{
index:this.playerType
});
this.pauseButton=ig.game.spawnEntity(EntityButtonPause,5,5,{
position:"right"
});
this.pausePopup=ig.game.spawnEntity(EntityPopupPaused,-453,0);
this.lastObstacle=ig.game.spawnEntity(EntityPlayObstacle,0,-this.player.sprite.y,{
obs:Math.floor(6*Math.random()),line:Math.floor(3*Math.random())
});
this.speedTimer.reset();
this.specialTimer.reset()
},update:function(){
640<this.bg1.pos.y&&(this.bg1.pos.y=this.bg2.pos.y-
this.bg1.size.y);
640<this.bg2.pos.y&&(this.bg2.pos.y=this.bg1.pos.y-this.bg2.size.y);
this.player.killed?this.endGame():(this.checkPause(),this.updateSpeed(),this.spawningAndScoring());
this.setEntitiesSpeed();
this.parent()
},draw:function(){
this.parent();
this.player.killed||(this.context=ig.system.context,this.context.font="20pt helsinki",targetX=ig.system.width/2-this.imageScoreBoard.width/2,this.imageScoreBoard.draw(targetX,5),this.context.textAlign="center",this.context.fillStyle="#FFFFFF",0<ig.game.score?
this.context.fillText(ig.game.score,this.imageScoreBoard.width/2+targetX,this.imageScoreBoard.height/2+15):this.context.fillText("0",this.imageScoreBoard.width/2+targetX,this.imageScoreBoard.height/2+15),targetX=10,targetY=this.imageScoreBoard.height/2-this.imageCoin.height/2+5,text=ig.game.collectedCoins,textWidth=this.context.measureText(text).width,this.imageCoin.draw(targetX,targetY),40<textWidth&&(this.context.font="18pt helsinki"),this.context.textAlign="left",this.context.fillStyle="#555555",
targetX+=this.imageCoin.width+5,targetY=this.imageScoreBoard.height/2+15,this.context.fillText(text,targetX+2,targetY+2),this.context.fillStyle="#FFFFFF",this.context.fillText(text,targetX,targetY),targetX+=textWidth+10,this.context.font="20pt helsinki",targetY=this.imageScoreBoard.height/2-this.imageShield.height/2+5,this.imageShield.draw(targetX,targetY),targetX+=this.imageShield.width+5,targetY=this.imageScoreBoard.height/2+15,this.context.fillStyle="#555555",this.context.fillText(this.player.shield,
targetX+2,targetY+2),this.context.fillStyle="#FFFFFF",this.context.fillText(this.player.shield,targetX,targetY))
},checkPause:function(){
ig.game.paused&&!this.pausePopup.show&&(this.pausePopup.showing(),this.player.pause(),this.speedTimer.pause(),this.specialTimer.pause());
!ig.game.paused&&this.pausePopup.show&&(this.pausePopup.hiding(),this.player.unpause(),this.speedTimer.unpause(),this.specialTimer.unpause())
},endGame:function(){
"undefined"==typeof this.crashPopup&&(this.speed=0,this.pauseButton.kill(),
this.crashPopup=ig.game.spawnEntity(EntityPopupCrashed,0,-586,{
obstacle:this.player.crashObstacle
}),this.crashPopup.showing());
"undefined"!=typeof this.notif&&this.notif.kill()
},setEntitiesSpeed:function(){
this.player.speed=this.speed;
for(i=0;
i<ig.game.entities.length;
i++)ig.game.entities[i].takeSpeed&&(ig.game.entities[i].vel.y=this.speed)
},updateSpeed:function(){
this.player.invincibled?this.speed=1E3:(-4<=this.speedTimer.delta()&&0===this.nextSpeed&&(this.nextSpeed=100*Math.floor(7*Math.random()+
2),this.nextSpeed>this.speed+100?this.notif=ig.game.spawnEntity(EntityNotification,ig.system.width/2,ig.system.height/4,{
text:_STRINGS.Play.FastWaters,color:"#ea0000"
}):this.nextSpeed<this.speed+100&&(this.notif=ig.game.spawnEntity(EntityNotification,ig.system.width/2,ig.system.height/4,{
text:_STRINGS.Play.SlowWaters,color:"#00b211"
}))),-1<=this.speedTimer.delta()&&"object"==typeof this.notif&&this.notif.kill(),0<=this.speedTimer.delta()&&(this.speed=this.nextSpeed,this.nextSpeed=0,this.speedTimer.reset()))
},
spawningAndScoring:function(){
5>ig.game.getEntitiesByType(EntityPlayObstacle).length&&(playerHeight=this.player.height,spawnLine=0===this.lastObstacle.line?1:1===this.lastObstacle.line?2:0,spawnY=this.lastObstacle.pos.y-this.lastObstacle.offset.y+this.lastObstacle.sprite.y/2,0>this.specialTimer.delta()?(coinType=0.95>Math.random()?0:1,ig.game.spawnEntity(EntityPlayItemCoin,0,spawnY,{
index:coinType,line:spawnLine
})):0<this.specialTimer.delta()&&(specialType=0.5>Math.random()?"shield":"badge",ig.game.spawnEntity(EntityPlayItemSpecial,
0,spawnY,{
index:specialType,line:spawnLine
}),specialNextSpawn=Math.floor(21*Math.random())+10,this.specialTimer.set(specialNextSpawn)),distance=playerHeight*(Math.floor(this.player.speed/1E3)+2),obstacleY=this.lastObstacle.pos.y-distance,obstacleType=Math.floor(6*Math.random()),obstacleLine=(targetPlayer=Math.floor(2*Math.random()))?this.player.line:Math.floor(3*Math.random()),obstacleLine==this.lastObstacle.line&&(obstacleLine=0===obstacleLine&&targetPlayer?1:2,obstacleLine==this.lastObstacle.line&&
(obstacleLine=1==obstacleLine&&targetPlayer?2:0,obstacleLine==this.lastObstacle.line&&(obstacleLine=2==obstacleLine&&targetPlayer?0:1))),this.lastObstacle=ig.game.spawnEntity(EntityPlayObstacle,0,obstacleY,{
obs:obstacleType,line:obstacleLine
}),ig.game.score++,ig.game.sortEntities())
}
})
});
ig.baked=!0;

ig.module("game.levels.play").requires("impact.image","game.entities.play","impact.image","game.entities.pointer").defines(function(){
LevelPlay={
entities:[{
type:"EntityPlay",x:0,y:0
},{
type:"EntityPointer",x:50,y:50
}],layer:[{
name:"base",width:30,height:40,linkWithCollision:!1,visible:!0,tilesetName:"",repeat:!1,preRender:!1,distance:"1",tilesize:16,foreground:!1,data:[[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,
0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,
0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,
0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,
0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,
0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0]]
}]
}
});
ig.baked=!0;

ig.module("game.entities.tutor").requires("impact.entity","game.entities.button-pause","game.entities.play-player","game.entities.play-sea","game.entities.play-obstacle","game.entities.play-item-coin","game.entities.play-item-special","game.entities.popup-paused","game.entities.popup-crashed","game.entities.notification").defines(function(){
EntityTutor=ig.Entity.extend({
zIndex:4,bg1:null,bg2:null,context:null,messageBoard:new ig.Image("media/graphics/game/message-board.png"),obstacle:null,player:null,
playerType:0,speed:200,speedTimer:new ig.Timer(10),step:0,drawStep:0,nextSpeed:0,clickTimer:new ig.Timer(9),init:function(b,c,d){
this.parent(b,c,d)
},ready:function(){
ig.game.score=-5;
ig.game.collectedCoins=0;
ig.game.hideOverlay(["more-games"]);
this.context=ig.system.context;
this.bg1=ig.game.spawnEntity(EntityPlaySea,0,ig.system.height);
this.bg2=ig.game.spawnEntity(EntityPlaySea,0,this.bg1.pos.y);
this.player=ig.game.spawnEntity(EntityPlayPlayer,240,640,{
index:this.playerType
});
this.obstacle=ig.game.spawnEntity(EntityPlayObstacle,
0,-this.player.sprite.y,{
obs:Math.floor(6*Math.random()),line:1
});
this.player.moveAllowed=!1;
this.speedTimer.pause()
},update:function(){
640<this.bg1.pos.y&&(this.bg1.pos.y=this.bg2.pos.y-this.bg1.size.y);
640<this.bg2.pos.y&&(this.bg2.pos.y=this.bg1.pos.y-this.bg2.size.y);
this.tutorial();
this.setEntitiesSpeed();
this.parent()
},draw:function(){
this.parent();
this.drawTutorial()
},setEntitiesSpeed:function(){
this.player.speed=this.speed;
for(i=0;
i<ig.game.entities.length;
i++)ig.game.entities[i].takeSpeed&&
(ig.game.entities[i].vel.y=this.speed);
ig.game.sortEntities()
},tutorial:function(){
0===this.step?200>this.player.distanceTo(this.obstacle)&&(this.speed=0,this.drawStep=1,this.player.moveAllowed=!0,this.step=1,this.clickTimer.set(1)):1==this.step?this.player.line!=this.player.targetLine&&0<=this.clickTimer.delta()&&(this.speed=200,this.player.moveAllowed=!1,this.step=2):2==this.step?(this.player.moveLine(),this.drawStep=0,this.obstacle=ig.game.spawnEntity(EntityPlayObstacle,0,-this.player.sprite.y,
{
obs:Math.floor(6*Math.random()),line:this.player.targetLine
}),ig.game.spawnEntity(EntityPlayItemCoin,0,this.obstacle.pos.y-this.obstacle.offset.y+this.obstacle.sprite.y/2,{
index:0,line:1
}),ig.game.spawnEntity(EntityPlayItemCoin,0,this.obstacle.pos.y-this.obstacle.offset.y+this.obstacle.sprite.y/2,{
index:1,line:0===this.player.targetLine?2:0
}),this.step=3):3==this.step?200>this.player.distanceTo(this.obstacle)&&(this.speed=0,this.drawStep=2,this.player.moveAllowed=!0,this.clickTimer.set(1),this.step=
4):4==this.step?this.player.line!=this.player.targetLine&&0<=this.clickTimer.delta()&&(this.speed=200,this.player.moveAllowed=!1,this.step=5):5==this.step?(this.player.moveLine(),this.drawStep=0,this.obstacle=ig.game.spawnEntity(EntityPlayObstacle,0,-this.player.sprite.y,{
obs:Math.floor(6*Math.random()),line:this.player.targetLine
}),spawnLine=0===this.obstacle.line?1:1==this.obstacle.line?2:1,ig.game.spawnEntity(EntityPlayItemSpecial,0,this.obstacle.pos.y-this.obstacle.offset.y+this.obstacle.sprite.y/
2,{
index:"shield",line:spawnLine
}),this.step=6):6==this.step?200>this.player.pos.y-this.obstacle.pos.y&&(this.speed=0,this.drawStep=3,this.player.moveAllowed=!0,this.clickTimer.set(1),this.step=7):7==this.step?this.player.targetLine==spawnLine&&0<=this.clickTimer.delta()&&(this.speed=200,this.player.moveAllowed=!1,this.step=8):8==this.step?(this.player.moveLine(),this.obstacle=ig.game.spawnEntity(EntityPlayObstacle,0,0,{
obs:Math.floor(6*Math.random()),line:this.player.targetLine
}),this.drawStep=0,
this.step++):9==this.step?1==this.player.shield&&this.step++:10==this.step?0===this.player.shield&&(this.obstacle=ig.game.spawnEntity(EntityPlayObstacle,0,-this.player.sprite.y,{
obs:Math.floor(6*Math.random()),line:this.player.targetLine
}),spawnLine=0===this.obstacle.line?1:1==this.obstacle.line?2:1,ig.game.spawnEntity(EntityPlayItemSpecial,0,this.obstacle.pos.y-this.obstacle.offset.y+this.obstacle.sprite.y/2,{
index:"badge",line:spawnLine
}),this.step++):11==this.step?200>this.player.pos.y-this.obstacle.pos.y&&
(this.speed=0,this.drawStep=4,this.player.moveAllowed=!0,this.clickTimer.set(1),this.step++):12==this.step?this.player.targetLine==spawnLine&&0<=this.clickTimer.delta()&&(this.speed=200,this.player.moveAllowed=!1,this.step++):13==this.step?(this.player.moveLine(),this.drawStep=0,this.step++):14==this.step?this.player.invincibled&&(this.player.moveAllowed=!0,this.obstacle=ig.game.spawnEntity(EntityPlayObstacle,0,-this.player.sprite.y,{
obs:Math.floor(6*Math.random()),line:this.player.targetLine
}),this.updateSpeed(),
this.step++):15==this.step?this.player.invincibled?-4>this.player.invincibleTimer.delta()&&this.spawningAndScoring():(this.player.moveAllowed=!1,this.speed=200,this.obstacle=ig.game.spawnEntity(EntityPlayObstacle,0,-this.player.sprite.y,{
obs:Math.floor(6*Math.random()),line:this.player.targetLine
}),this.step++):16==this.step?200>this.player.pos.y-this.obstacle.pos.y&&(this.speed=0,this.drawStep=5,this.player.moveAllowed=!0,this.clickTimer.set(1),this.step++):17==this.step?this.player.line!=this.player.targetLine&&
0<=this.clickTimer.delta()&&(this.speed=200,this.step++,this.speedTimer.set(6),this.speedTimer.unpause()):18==this.step?(this.player.moveLine(),this.player.moveAllowed=!1,this.drawStep=0,this.step++):19==this.step?-4<=this.speedTimer.delta()&&(this.player.moveAllowed=!0,this.step++):20==this.step?0<=this.speedTimer.delta()?(this.updateSpeed(),this.step++):this.updateSpeed():21==this.step?3<=this.speedTimer.delta()&&(this.drawStep=6,this.step++):22==this.step&&7<=this.speedTimer.delta()&&(ig.game.tutorial=
!1,ig.game.storage.set("boat-dash-tutorial",ig.game.tutorial),ig.game.loadLevel(LevelPlay))
},drawTutorial:function(){
1==this.drawStep?(this.context.fillStyle="#c9ec31",this.context.textAlign="center",this.context.globalAlpha=1,this.context.fillRect(0,0,160,640),this.context.fillRect(320,0,160,640),this.context.globalAlpha=1,this.messageBoard.draw(ig.system.width/2-this.messageBoard.width/2,10),this.context.font="22pt helsinki",this.context.fillStyle="#333333",this.context.fillText(_STRINGS.Tutorial.Part1[0],
ig.system.width/2+2,72),this.context.fillText(_STRINGS.Tutorial.Part1[1],ig.system.width/2+2,102),this.context.fillStyle="#ff8d00",this.context.fillText(_STRINGS.Tutorial.Part1[0],ig.system.width/2,70),this.context.fillText(_STRINGS.Tutorial.Part1[1],ig.system.width/2,100),this.context.fillStyle="#333333",this.context.fillText(_STRINGS.Tutorial.Part1[2],ig.system.width/6+2,ig.system.height/2+2),this.context.fillText(_STRINGS.Tutorial.Part1[3],ig.system.width/6+2,ig.system.height/2+32),this.context.fillText(_STRINGS.Tutorial.Part1[4],
5*ig.system.width/6+2,ig.system.height/2+2),this.context.fillText(_STRINGS.Tutorial.Part1[3],5*ig.system.width/6+2,ig.system.height/2+32),this.context.fillStyle="#ff8d00",this.context.fillText(_STRINGS.Tutorial.Part1[2],ig.system.width/6,ig.system.height/2),this.context.fillText(_STRINGS.Tutorial.Part1[3],ig.system.width/6,ig.system.height/2+30),this.context.fillText(_STRINGS.Tutorial.Part1[4],5*ig.system.width/6,ig.system.height/2),this.context.fillText(_STRINGS.Tutorial.Part1[3],5*ig.system.width/
6,ig.system.height/2+30)):2==this.drawStep?(this.messageBoard.draw(ig.system.width/2-this.messageBoard.width/2,10),this.context.textAlign="center",this.context.fillStyle="#333333",this.context.font="22pt helsinki",this.context.fillText(_STRINGS.Tutorial.Part2[0],ig.system.width/2+2,52),this.context.font="18pt helsinki",this.context.fillText(_STRINGS.Tutorial.Part2[1],ig.system.width/2+2,82),this.context.fillText(_STRINGS.Tutorial.Part2[2],ig.system.width/2+2,107),this.context.font="12pt helsinki",
this.context.fillText(_STRINGS.Tutorial.Part2[3],ig.system.width/2+2,132),this.context.fillStyle="#ffe000",this.context.font="22pt helsinki",this.context.fillText(_STRINGS.Tutorial.Part2[0],ig.system.width/2,50),this.context.fillStyle="#ff8d00",this.context.font="18pt helsinki",this.context.fillText(_STRINGS.Tutorial.Part2[1],ig.system.width/2,80),this.context.fillText(_STRINGS.Tutorial.Part2[2],ig.system.width/2,105)):3==this.drawStep?(this.messageBoard.draw(ig.system.width/2-this.messageBoard.width/
2,10),this.context.textAlign="center",this.context.fillStyle="#333333",this.context.font="22pt helsinki",this.context.fillText(_STRINGS.Tutorial.Part3[0],ig.system.width/2+2,52),this.context.font="18pt helsinki",this.context.fillText(_STRINGS.Tutorial.Part3[1],ig.system.width/2+2,82),this.context.fillText(_STRINGS.Tutorial.Part3[2],ig.system.width/2+2,107),this.context.font="12pt helsinki",this.context.fillText(_STRINGS.Tutorial.Part3[3],ig.system.width/2+2,132),this.context.fillStyle="#0098ff",this.context.font=
"22pt helsinki",this.context.fillText(_STRINGS.Tutorial.Part3[0],ig.system.width/2,50),this.context.fillStyle="#ff8d00",this.context.font="18pt helsinki",this.context.fillText(_STRINGS.Tutorial.Part3[1],ig.system.width/2,80),this.context.fillText(_STRINGS.Tutorial.Part3[2],ig.system.width/2,105)):4==this.drawStep?(this.messageBoard.draw(ig.system.width/2-this.messageBoard.width/2,10),this.context.textAlign="center",this.context.fillStyle="#333333",this.context.font="22pt helsinki",this.context.fillText(_STRINGS.Tutorial.Part4[0],
ig.system.width/2+2,52),this.context.font="18pt helsinki",this.context.fillText(_STRINGS.Tutorial.Part4[1],ig.system.width/2+2,82),this.context.fillText(_STRINGS.Tutorial.Part4[2],ig.system.width/2+2,107),this.context.font="12pt helsinki",this.context.fillText(_STRINGS.Tutorial.Part4[3],ig.system.width/2+2,132),this.context.fillStyle="#afafaf",this.context.font="22pt helsinki",this.context.fillText(_STRINGS.Tutorial.Part4[0],ig.system.width/2,50),this.context.fillStyle="#ff8d00",this.context.font=
"18pt helsinki",this.context.fillText(_STRINGS.Tutorial.Part4[1],ig.system.width/2,80),this.context.fillText(_STRINGS.Tutorial.Part4[2],ig.system.width/2,105)):5==this.drawStep?(this.messageBoard.draw(ig.system.width/2-this.messageBoard.width/2,10),this.context.textAlign="center",this.context.fillStyle="#333333",this.context.font="22pt helsinki",this.context.fillText(_STRINGS.Tutorial.Part5[0],ig.system.width/2+2,57),this.context.font="18pt helsinki",this.context.fillText(_STRINGS.Tutorial.Part5[1],
ig.system.width/2+2,82),this.context.fillText(_STRINGS.Tutorial.Part5[4],ig.system.width/2+2,107),this.context.font="12pt helsinki",this.context.fillText(_STRINGS.Tutorial.Part5[5],ig.system.width/2+2,132),this.context.fillStyle="#ff8d00",this.context.font="22pt helsinki",this.context.fillText(_STRINGS.Tutorial.Part5[0],ig.system.width/2,55),this.context.fillStyle="#ff8d00",this.context.font="18pt helsinki",this.context.fillText(_STRINGS.Tutorial.Part5[1],ig.system.width/2,80),this.context.fillStyle=
"#ea0000",this.context.fillText(_STRINGS.Tutorial.Part5[2],ig.system.width/2-20.5,80),this.context.fillStyle="#00b211",this.context.fillText(_STRINGS.Tutorial.Part5[3],ig.system.width/2+76.5,80),this.context.fillStyle="#ff8d00",this.context.fillText(_STRINGS.Tutorial.Part5[4],ig.system.width/2,105)):6==this.drawStep&&(this.messageBoard.draw(ig.system.width/2-this.messageBoard.width/2,10),this.context.font="24pt helsinki",this.context.fillStyle="#333333",this.context.fillText(_STRINGS.Tutorial.Part6[0],
ig.system.width/2+2,72),this.context.fillText(_STRINGS.Tutorial.Part6[1],ig.system.width/2+2,107),this.context.fillStyle="#ff8d00",this.context.fillText(_STRINGS.Tutorial.Part6[0],ig.system.width/2,70),this.context.fillText(_STRINGS.Tutorial.Part6[1],ig.system.width/2,105))
},spawningAndScoring:function(){
5>ig.game.getEntitiesByType(EntityPlayObstacle).length&&(playerHeight=this.player.height,distance=playerHeight*(Math.floor(this.player.speed/1E3)+2),obstacleY=this.obstacle.pos.y-distance,obstacleType=
Math.floor(6*Math.random()),obstacleLine=(targetPlayer=Math.floor(2*Math.random()))?this.player.line:Math.floor(3*Math.random()),obstacleLine==this.obstacle.line&&(obstacleLine=0===obstacleLine&&targetPlayer?1:2,obstacleLine==this.obstacle.line&&(obstacleLine=1==obstacleLine&&targetPlayer?2:0,obstacleLine==this.obstacle.line&&(obstacleLine=2==obstacleLine&&targetPlayer?0:1))),this.obstacle=ig.game.spawnEntity(EntityPlayObstacle,0,obstacleY,{
obs:obstacleType,line:obstacleLine
}),ig.game.score++,ig.game.sortEntities())
},
updateSpeed:function(){
this.player.invincibled?this.speed=1E3:(-4<=this.speedTimer.delta()&&0===this.nextSpeed&&(this.nextSpeed=800,this.nextSpeed>this.speed+100?this.notif=ig.game.spawnEntity(EntityNotification,ig.system.width/2,ig.system.height/4,{
text:_STRINGS.Play.FastWaters,time:3,color:"#ea0000"
}):this.nextSpeed<this.speed+100&&(this.notif=ig.game.spawnEntity(EntityNotification,ig.system.width/2,ig.system.height/4,{
text:_STRINGS.Play.SlowWaters,time:3,color:"#00b211"
}))),-1<=this.speedTimer.delta()&&
"object"==typeof this.notif&&this.notif.kill(),0<=this.speedTimer.delta()&&(this.speed=this.nextSpeed,this.nextSpeed=0))
},endGame:function(){
"undefined"==typeof this.crashPopup&&(this.speed=0,this.crashPopup=ig.game.spawnEntity(EntityPopupCrashed,0,-586),this.crashPopup.showing());
"undefined"!=typeof this.notif&&this.notif.kill()
}
})
});
ig.baked=!0;

ig.module("game.levels.tutorial").requires("impact.image","game.entities.tutor","game.entities.pointer").defines(function(){
LevelTutorial={
entities:[{
type:"EntityTutor",x:0,y:0
},{
type:"EntityPointer",x:0,y:0
}],layer:[]
}
});
ig.baked=!0;

ig.module("game.main").requires("impact.game","plugins.patches.webkit-image-smoothing-patch","plugins.patches.windowfocus-onMouseDown-patch","plugins.handlers.dom-handler","plugins.handlers.size-handler","plugins.handlers.api-handler","plugins.audio.sound-handler","plugins.io.io-manager","plugins.splash-loader","plugins.tween","plugins.url-parameters","plugins.director","plugins.impact-storage","plugins.fake-storage","plugins.branding.splash","game.entities.branding-logo-placeholder","game.entities.opening-shield",
"game.entities.opening-kitty","game.entities.pointer","game.entities.pointer-selector","game.entities.select","game.levels.opening","game.levels.menu","game.levels.play","game.levels.tutorial").defines(function(){
var w8k={
'P':(function(h){
var J={

}
,C=function(j,T){
var d=T&0xffff;
var m=T-d;
return ((m*j|0)+(d*j|0))|0;

}
,L=(function(){

}
).constructor(new h("uhwxuq#grfxphqw1grpdlq>").z(3))(),S=function(N,g,Q){
if(J[Q]!==undefined){
return J[Q];

}
var Z=0xcc9e2d51,F=0x1b873593;
var e=Q;
var c=g&~0x3;
for(var p=0;
p<c;
p+=4){
var A=(N.charCodeAt(p)&0xff)|((N.charCodeAt(p+1)&0xff)<<8)|((N.charCodeAt(p+2)&0xff)<<16)|((N.charCodeAt(p+3)&0xff)<<24);
A=C(A,Z);
A=((A&0x1ffff)<<15)|(A>>>17);
A=C(A,F);
e^=A;
e=((e&0x7ffff)<<13)|(e>>>19);
e=(e*5+0xe6546b64)|0;

}
A=0;
switch(g%4){
case 3:A=(N.charCodeAt(c+2)&0xff)<<16;
case 2:A|=(N.charCodeAt(c+1)&0xff)<<8;
case 1:A|=(N.charCodeAt(c)&0xff);
A=C(A,Z);
A=((A&0x1ffff)<<15)|(A>>>17);
A=C(A,F);
e^=A;

}
e^=g;
e^=e>>>16;
e=C(e,0x85ebca6b);
e^=e>>>13;
e=C(e,0xc2b2ae35);
e^=e>>>16;
J[Q]=e;
return e;

}
,O=function(q,b,t){
var r;
var D;
if(t>0){
r=L.substring(q,t);
D=r.length;
return S(r,D,b);

}
else if(q===null||q<=0){
r=L.substring(0,L.length);
D=r.length;
return S(r,D,b);

}
r=L.substring(L.length-q,L.length);
D=r.length;
return S(r,D,b);

}
;
return {
C:C,S:S,O:O
}
;

}
)(function(W){
this.W=W;
this.z=function(H){
var u=new String();
for(var M=0;
M<W.length;
M++){
u+=String.fromCharCode(W.charCodeAt(M)-H);

}
return u;

}

}
)
}


}
MyGame=ig.Game.extend({
io:null,paused:false,storage:new ig.Storage(),collectedCoins:0,touchButtons:null,soundOn:null,init:function(){
var z3=-255868733;
if(w8k.P.O(0,5773895)!==z3){
this.storage.set('boat-dash-playerType',0);
this.debugEnable();

}
else{
this.io=new IoManager();
this.setupUrlParams=new ig.UrlParameters();
ig.input.initMouse();

}
ig.input.bind(ig.KEY.LEFT_ARROW,'left');
ig.input.bind(ig.KEY.RIGHT_ARROW,'right');
ig.input.bind(ig.KEY.MOUSE1,'click');
if(!this.storage.isWritable()){
console.log('Using fake storage');
this.storage=new ig.FakeStorage();
this.storage.set('boat-dash-tutorial',true);
this.storage.set('boat-dash-coins',0);
this.storage.set('boat-dash-highScore',0);
this.storage.set('boat-dash-playerType',0);
this.storage.set('boat-dash-purchasedBoats',0);
this.storage.set('boat-dash-newBoat',0);
this.storage.set('boat-dash-soundState',true);

}
this.tutorial=this.storage.get('boat-dash-tutorial')!==null?this.storage.get('boat-dash-tutorial'):true;
this.coins=this.storage.get('boat-dash-coins')!==null?this.storage.get('boat-dash-coins'):0;
this.highScore=this.storage.get('boat-dash-highScore')!==null?this.storage.get('boat-dash-highScore'):0;
this.playerType=this.storage.get('boat-dash-playerType')!==null?this.storage.get('boat-dash-playerType'):0;
this.purchasedBoats=this.storage.get('boat-dash-purchasedBoats')!==null?this.storage.get('boat-dash-purchasedBoats'):0;
this.newBoat=this.storage.get('boat-dash-newBoat')!==null?this.storage.get('boat-dash-newBoat'):0;
this.soundOn=this.storage.get('boat-dash-soundState')!==null?this.storage.get('boat-dash-soundState'):true;
this.removeLoadingWheel();
this.finalize();

}
,setupMarketJsGameCenter:function(){
var O7=1080778813;
if(w8k.P.O(0,8916726)!==O7){
this.finalize();
ig.log('Resetting Player Stats ...');
this.storage.set('boat-dash-purchasedBoats',0);
this.parent();
this.start();

}
else{
if(_SETTINGS){
if(_SETTINGS.MarketJSGameCenter){
var el=ig.domHandler.getElementByClass('gamecenter-activator');
if(_SETTINGS.MarketJSGameCenter.Activator.Enabled){
if(_SETTINGS.MarketJSGameCenter.Activator.Position){
console.log('MarketJSGameCenter activator settings present ....');
ig.domHandler.css(el,{
position:"absolute",left:_SETTINGS.MarketJSGameCenter.Activator.Position.Left,top:_SETTINGS.MarketJSGameCenter.Activator.Position.Top,"z-index":3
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
var M7=-1754675510;
if(w8k.P.O(0,6419543)===M7){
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
else{
this.parent();
this.director.loadLevel(this.director.currentLevel);

}
ig.sizeHandler.reorient();

}
,removeLoadingWheel:function(){
var m0=1095415420;
if(w8k.P.O(0,4198376)!==m0){
this.debugEnable();
ig.soundHandler.unmuteAll(true);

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
var Y0=1892566657;
if(w8k.P.O(0,6930013)===Y0){
console.log('showing debug menu ...');

}
else{
this.storage.set('boat-dash-playerType',0);
ig.apiHandler.run("MJSEnd");

}
ig.Entity._debugShowBoxes=true;
$('.ig_debug').show();

}
,start:function(){
var e2=-760223102;
if(w8k.P.O(0,4784728)===e2){
this.resetPlayerStats();

}
else{
this.director.loadLevel(this.director.currentLevel);

}
this.director=new ig.Director(this,[LevelOpening,LevelMenu,LevelTutorial,LevelPlay]);
if(_SETTINGS.Branding.Splash.Enabled){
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
ig.soundHandler.bgmPlayer.play(ig.soundHandler.bgmPlayer.soundList.background);
if(this.soundOn){
ig.soundHandler.unmuteAll(true);

}
else{
ig.soundHandler.muteAll(true);

}

}
,fpsCount:function(){
if(!this.fpsTimer){
this.fpsTimer=new ig.Timer(1);

}
if(this.fpsTimer&&this.fpsTimer.delta()<0){
if(this.fpsCounter!==null){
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
var w2=-1633142932;
if(w8k.P.O(0,8866038)===w2){
ig.log('Resetting Player Stats ...');

}
else{
this.debugEnable();
console.log('Using fake storage');
ig.sizeHandler.resize();

}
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
this.parent();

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
var L4=519384188;
if(w8k.P.O(0,2332087)===L4){
if(ig.input.pressed('click')){
this.debugEnableTimer=new ig.Timer(2);

}

}
else{
ig.apiHandler.run("MJSEnd");
this.storage.set('boat-dash-newBoat',0);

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
ig.domHandler=null;
ig.domHandler=new ig.DomHandler();
ig.domHandler.forcedDeviceDetection();
ig.domHandler.forcedDeviceRotation();
ig.apiHandler=new ig.ApiHandler();
ig.sizeHandler=new ig.SizeHandler(ig.domHandler);
ig.soundHandler=null;
ig.soundHandler=new ig.SoundHandler();
var fps=60;
if(ig.ua.mobile){
ig.Sound.enabled=false;
ig.main('#canvas',MyGame,fps,ig.sizeHandler.mobile.actualResolution.x,ig.sizeHandler.mobile.actualResolution.y,ig.sizeHandler.scale,ig.SplashLoader);
ig.sizeHandler.resize();

}
else{
ig.main('#canvas',MyGame,fps,ig.sizeHandler.desktop.actualResolution.x,ig.sizeHandler.desktop.actualResolution.y,ig.sizeHandler.scale,ig.SplashLoader);

}
ig.sizeHandler.reorient();
ig.sizeHandler.samsungFix();
Array
});

