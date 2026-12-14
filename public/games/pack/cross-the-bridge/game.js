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
function d(b,g,x){
if(x===c&&1===b.nodeType)if(x="data-"+g.replace(tc,"-$1").toLowerCase(),x=b.getAttribute(x),"string"==typeof x){
try{
x="true"===x?!0:"false"===x?!1:"null"===x?null:+x+""===x?+x:uc.test(x)?f.parseJSON(x):x
}catch(y){

}f.data(b,g,x)
}else x=c;
return x
}function e(b){
for(var g in b)if(!("data"===g&&f.isEmptyObject(b[g]))&&"toJSON"!==g)return!1;
return!0
}function j(){
return!1
}function n(){
return!0
}function u(b){
return!b||!b.parentNode||11===b.parentNode.nodeType
}function B(b,
g){
do b=b[g];
while(b&&1!==b.nodeType);
return b
}function r(b,g,c){
g=g||0;
if(f.isFunction(g))return f.grep(b,function(b,v){
return!!g.call(b,v,b)===c
});
if(g.nodeType)return f.grep(b,function(b){
return b===g===c
});
if("string"==typeof g){
var y=f.grep(b,function(b){
return 1===b.nodeType
});
if(vc.test(g))return f.filter(g,y,!c);
g=f.filter(g,y)
}return f.grep(b,function(b){
return 0<=f.inArray(b,g)===c
})
}function z(b){
var g=xb.split("|");
b=b.createDocumentFragment();
if(b.createElement)for(;
g.length;
)b.createElement(g.pop());

return b
}function C(b,g){
if(1===g.nodeType&&f.hasData(b)){
var c,y,d;
y=f._data(b);
var s=f._data(g,y),m=y.events;
if(m)for(c in delete s.handle,s.events={

},m){
y=0;
for(d=m[c].length;
y<d;
y++)f.event.add(g,c,m[c][y])
}s.data&&(s.data=f.extend({

},s.data))
}
}function l(b,g){
var c;
1===g.nodeType&&(g.clearAttributes&&g.clearAttributes(),g.mergeAttributes&&g.mergeAttributes(b),c=g.nodeName.toLowerCase(),"object"===c?(g.parentNode&&(g.outerHTML=b.outerHTML),f.support.html5Clone&&b.innerHTML&&!f.trim(g.innerHTML)&&
(g.innerHTML=b.innerHTML)):"input"===c&&yb.test(b.type)?(g.defaultChecked=g.checked=b.checked,g.value!==b.value&&(g.value=b.value)):"option"===c?g.selected=b.defaultSelected:"input"===c||"textarea"===c?g.defaultValue=b.defaultValue:"script"===c&&g.text!==b.text&&(g.text=b.text),g.removeAttribute(f.expando))
}function q(b){
return"undefined"!=typeof b.getElementsByTagName?b.getElementsByTagName("*"):"undefined"!=typeof b.querySelectorAll?b.querySelectorAll("*"):[]
}function t(b){
yb.test(b.type)&&(b.defaultChecked=
b.checked)
}function A(b,g){
if(g in b)return g;
for(var c=g.charAt(0).toUpperCase()+g.slice(1),f=g,d=zb.length;
d--;
)if(g=zb[d]+c,g in b)return g;
return f
}function M(b,g){
return b=g||b,"none"===f.css(b,"display")||!f.contains(b.ownerDocument,b)
}function L(b,g){
for(var c,y,d=[],s=0,m=b.length;
s<m;
s++)c=b[s],c.style&&(d[s]=f._data(c,"olddisplay"),g?(!d[s]&&"none"===c.style.display&&(c.style.display=""),""===c.style.display&&M(c)&&(d[s]=f._data(c,"olddisplay",J(c.nodeName)))):(y=Q(c,"display"),!d[s]&&"none"!==
y&&f._data(c,"olddisplay",y)));
for(s=0;
s<m;
s++)if(c=b[s],c.style&&(!g||"none"===c.style.display||""===c.style.display))c.style.display=g?d[s]||"":"none";
return b
}function E(b,g,c){
return(b=wc.exec(g))?Math.max(0,b[1]-(c||0))+(b[2]||"px"):g
}function Ya(b,g,c,y){
g=c===(y?"border":"content")?4:"width"===g?1:0;
for(var d=0;
4>g;
g+=2)"margin"===c&&(d+=f.css(b,c+fa[g],!0)),y?("content"===c&&(d-=parseFloat(Q(b,"padding"+fa[g]))||0),"margin"!==c&&(d-=parseFloat(Q(b,"border"+fa[g]+"Width"))||0)):(d+=parseFloat(Q(b,
"padding"+fa[g]))||0,"padding"!==c&&(d+=parseFloat(Q(b,"border"+fa[g]+"Width"))||0));
return d
}function K(b,g,c){
var y="width"===g?b.offsetWidth:b.offsetHeight,d=!0,s=f.support.boxSizing&&"border-box"===f.css(b,"boxSizing");
if(0>=y||null==y){
y=Q(b,g);
if(0>y||null==y)y=b.style[g];
if(za.test(y))return y;
d=s&&(f.support.boxSizingReliable||y===b.style[g]);
y=parseFloat(y)||0
}return y+Ya(b,g,c||(s?"border":"content"),d)+"px"
}function J(b){
if(Za[b])return Za[b];
var g=f("<"+b+">").appendTo(D.body),c=g.css("display");

g.remove();
if("none"===c||""===c){
ma=D.body.appendChild(ma||f.extend(D.createElement("iframe"),{
frameBorder:0,width:0,height:0
}));
if(!na||!ma.createElement)na=(ma.contentWindow||ma.contentDocument).document,na.write("<!doctype html><html><body>"),na.close();
g=na.body.appendChild(na.createElement(b));
c=Q(g,"display");
D.body.removeChild(ma)
}return Za[b]=c,c
}function P(b,g,c,y){
var d;
if(f.isArray(g))f.each(g,function(g,f){
c||xc.test(b)?y(b,f):P(b+"["+("object"==typeof f?g:"")+"]",f,c,y)
});
else if(!c&&
"object"===f.type(g))for(d in g)P(b+"["+d+"]",g[d],c,y);
else y(b,g)
}function Aa(b){
return function(g,c){
"string"!=typeof g&&(c=g,g="*");
var y,d,s=g.toLowerCase().split(ga),m=0,l=s.length;
if(f.isFunction(c))for(;
m<l;
m++)y=s[m],(d=/^\+/.test(y))&&(y=y.substr(1)||"*"),y=b[y]=b[y]||[],y[d?"unshift":"push"](c)
}
}function oa(b,g,x,f,d,s){
d=d||g.dataTypes[0];
s=s||{

};
s[d]=!0;
var m;
d=b[d];
for(var l=0,e=d?d.length:0,j=b===$a;
l<e&&(j||!m);
l++)m=d[l](g,x,f),"string"==typeof m&&(!j||s[m]?m=c:(g.dataTypes.unshift(m),
m=oa(b,g,x,f,m,s)));
return(j||!m)&&!s["*"]&&(m=oa(b,g,x,f,"*",s)),m
}function ta(b,g){
var x,y,d=f.ajaxSettings.flatOptions||{

};
for(x in g)g[x]!==c&&((d[x]?b:y||(y={

}))[x]=g[x]);
y&&f.extend(!0,b,y)
}function Ab(){
try{
return new b.XMLHttpRequest
}catch(v){

}
}function Bb(){
return setTimeout(function(){
Ba=c
},0),Ba=f.now()
}function Cb(b,g,c){
var y,d=0,s=Ca.length,m=f.Deferred().always(function(){
delete l.elem
}),l=function(){
for(var g=Ba||Bb(),g=Math.max(0,e.startTime+e.duration-g),c=1-(g/e.duration||0),x=
0,f=e.tweens.length;
x<f;
x++)e.tweens[x].run(c);
return m.notifyWith(b,[e,c,g]),1>c&&f?g:(m.resolveWith(b,[e]),!1)
},e=m.promise({
elem:b,props:f.extend({

},g),opts:f.extend(!0,{
specialEasing:{

}
},c),originalProperties:g,originalOptions:c,startTime:Ba||Bb(),duration:c.duration,tweens:[],createTween:function(g,c){
var x=f.Tween(b,e.opts,g,c,e.opts.specialEasing[g]||e.opts.easing);
return e.tweens.push(x),x
},stop:function(g){
for(var c=0,x=g?e.tweens.length:0;
c<x;
c++)e.tweens[c].run(1);
return g?m.resolveWith(b,
[e,g]):m.rejectWith(b,[e,g]),this
}
});
g=e.props;
c=e.opts.specialEasing;
var j,q,t,n;
for(y in g)if(j=f.camelCase(y),q=c[j],t=g[y],f.isArray(t)&&(q=t[1],t=g[y]=t[0]),y!==j&&(g[j]=t,delete g[y]),(n=f.cssHooks[j])&&"expand"in n)for(y in t=n.expand(t),delete g[j],t)y in g||(g[y]=t[y],c[y]=q);
else c[j]=q;
for(;
d<s;
d++)if(y=Ca[d].call(e,b,g,e.opts))return y;
var r=e;
f.each(g,function(b,v){
for(var g=(ua[b]||[]).concat(ua["*"]),c=0,x=g.length;
c<x&&!g[c].call(r,b,v);
c++);

});
return f.isFunction(e.opts.start)&&e.opts.start.call(b,
e),f.fx.timer(f.extend(l,{
anim:e,queue:e.opts.queue,elem:b
})),e.progress(e.opts.progress).done(e.opts.done,e.opts.complete).fail(e.opts.fail).always(e.opts.always)
}function S(b,g,c,f,d){
return new S.prototype.init(b,g,c,f,d)
}function Da(b,g){
var c,f={
height:b
},d=0;
for(g=g?1:0;
4>d;
d+=2-g)c=fa[d],f["margin"+c]=f["padding"+c]=b;
return g&&(f.opacity=f.width=b),f
}function Db(b){
return f.isWindow(b)?b:9===b.nodeType?b.defaultView||b.parentWindow:!1
}var Eb,Ea,D=b.document,zc=b.location,Ac=b.navigator,Bc=
b.jQuery,Cc=b.$,Fb=Array.prototype.push,aa=Array.prototype.slice,Gb=Array.prototype.indexOf,Dc=Object.prototype.toString,ab=Object.prototype.hasOwnProperty,bb=String.prototype.trim,f=function(b,g){
return new f.fn.init(b,g,Eb)
},Fa=/[\-+]?(?:\d*\.|)\d+(?:[eE][\-+]?\d+|)/.source,Ec=/\S/,ga=/\s+/,Fc=/^[\s\uFEFF\xA0]+|[\s\uFEFF\xA0]+$/g,Gc=/^(?:[^#<]*(<[\w\W]+>)[^>]*$|#([\w\-]*)$)/,Hb=/^<(\w+)\s*\/?>(?:<\/\1>|)$/,Hc=/^[\],:{

}\s]*$/,Ic=/(?:^|:|,)(?:\s*\[)+/g,Jc=/\\(?:["\\\/bfnrt]|u[\da-fA-F]{
4
})/g,Kc=/"[^"\\\r\n]*"|true|false|null|-?(?:\d\d*\.|)\d+(?:[eE][\-+]?\d+|)/g,
Lc=/^-ms-/,Mc=/-([\da-z])/gi,Nc=function(b,g){
return(g+"").toUpperCase()
},Ga=function(){
D.addEventListener?(D.removeEventListener("DOMContentLoaded",Ga,!1),f.ready()):"complete"===D.readyState&&(D.detachEvent("onreadystatechange",Ga),f.ready())
},Ib={

};
f.fn=f.prototype={
constructor:f,init:function(b,g,x){
var y,d;
if(!b)return this;
if(b.nodeType)return this.context=this[0]=b,this.length=1,this;
if("string"==typeof b){
"<"===b.charAt(0)&&">"===b.charAt(b.length-1)&&3<=b.length?y=[null,b,null]:y=Gc.exec(b);

if(y&&(y[1]||!g)){
if(y[1])return g=g instanceof f?g[0]:g,d=g&&g.nodeType?g.ownerDocument||g:D,b=f.parseHTML(y[1],d,!0),Hb.test(y[1])&&f.isPlainObject(g)&&this.attr.call(b,g,!0),f.merge(this,b);
if((g=D.getElementById(y[2]))&&g.parentNode){
if(g.id!==y[2])return x.find(b);
this.length=1;
this[0]=g
}return this.context=D,this.selector=b,this
}return!g||g.jquery?(g||x).find(b):this.constructor(g).find(b)
}return f.isFunction(b)?x.ready(b):(b.selector!==c&&(this.selector=b.selector,this.context=b.context),f.makeArray(b,
this))
},selector:"",jquery:"1.8.2",length:0,size:function(){
return this.length
},toArray:function(){
return aa.call(this)
},get:function(b){
return null==b?this.toArray():0>b?this[this.length+b]:this[b]
},pushStack:function(b,g,c){
b=f.merge(this.constructor(),b);
return b.prevObject=this,b.context=this.context,"find"===g?b.selector=this.selector+(this.selector?" ":"")+c:g&&(b.selector=this.selector+"."+g+"("+c+")"),b
},each:function(b,g){
return f.each(this,b,g)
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
return this.pushStack(aa.apply(this,arguments),"slice",aa.call(arguments).join(","))
},map:function(b){
return this.pushStack(f.map(this,function(g,c){
return b.call(g,c,g)
}))
},end:function(){
return this.prevObject||this.constructor(null)
},push:Fb,sort:[].sort,splice:[].splice
};
f.fn.init.prototype=f.fn;
f.extend=f.fn.extend=function(){
var b,
g,x,y,d,s,m=arguments[0]||{

},e=1,l=arguments.length,j=!1;
"boolean"==typeof m&&(j=m,m=arguments[1]||{

},e=2);
"object"!=typeof m&&!f.isFunction(m)&&(m={

});
for(l===e&&(m=this,--e);
e<l;
e++)if(null!=(b=arguments[e]))for(g in b)x=m[g],y=b[g],m!==y&&(j&&y&&(f.isPlainObject(y)||(d=f.isArray(y)))?(d?(d=!1,s=x&&f.isArray(x)?x:[]):s=x&&f.isPlainObject(x)?x:{

},m[g]=f.extend(j,s,y)):y!==c&&(m[g]=y));
return m
};
f.extend({
noConflict:function(v){
return b.$===f&&(b.$=Cc),v&&b.jQuery===f&&(b.jQuery=Bc),f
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
}catch(g){
return!1
}for(var x in b);
return x===c||ab.call(b,x)
},isEmptyObject:function(b){
for(var g in b)return!1;
return!0
},error:function(b){
throw Error(b);

},parseHTML:function(b,g,c){
var y;
return!b||"string"!=typeof b?null:("boolean"==
typeof g&&(c=g,g=0),g=g||D,(y=Hb.exec(b))?[g.createElement(y[1])]:(y=f.buildFragment([b],g,c?null:[]),f.merge([],(y.cacheable?f.clone(y.fragment):y.fragment).childNodes)))
},parseJSON:function(v){
if(!v||"string"!=typeof v)return null;
v=f.trim(v);
if(b.JSON&&b.JSON.parse)return b.JSON.parse(v);
if(Hc.test(v.replace(Jc,"@").replace(Kc,"]").replace(Ic,"")))return(new Function("return "+v))();
f.error("Invalid JSON: "+v)
},parseXML:function(v){
var g,x;
if(!v||"string"!=typeof v)return null;
try{
b.DOMParser?
(x=new DOMParser,g=x.parseFromString(v,"text/xml")):(g=new ActiveXObject("Microsoft.XMLDOM"),g.async="false",g.loadXML(v))
}catch(y){
g=c
}return(!g||!g.documentElement||g.getElementsByTagName("parsererror").length)&&f.error("Invalid XML: "+v),g
},noop:function(){

},globalEval:function(v){
v&&Ec.test(v)&&(b.execScript||function(v){
b.eval.call(b,v)
})(v)
},camelCase:function(b){
return b.replace(Lc,"ms-").replace(Mc,Nc)
},nodeName:function(b,g){
return b.nodeName&&b.nodeName.toLowerCase()===g.toLowerCase()
},
each:function(b,g,x){
var y,d=0,s=b.length,m=s===c||f.isFunction(b);
if(x)if(m)for(y in b){
if(!1===g.apply(b[y],x))break
}else for(;
d<s&&!1!==g.apply(b[d++],x);
);
else if(m)for(y in b){
if(!1===g.call(b[y],y,b[y]))break
}else for(;
d<s&&!1!==g.call(b[d],d,b[d++]);
);
return b
},trim:bb&&!bb.call("\ufeff\u00a0")?function(b){
return null==b?"":bb.call(b)
}:function(b){
return null==b?"":(b+"").replace(Fc,"")
},makeArray:function(b,g){
var c,y=g||[];
return null!=b&&(c=f.type(b),null==b.length||"string"===c||"function"===
c||"regexp"===c||f.isWindow(b)?Fb.call(y,b):f.merge(y,b)),y
},inArray:function(b,g,c){
var f;
if(g){
if(Gb)return Gb.call(g,b,c);
f=g.length;
for(c=c?0>c?Math.max(0,f+c):c:0;
c<f;
c++)if(c in g&&g[c]===b)return c
}return-1
},merge:function(b,g){
var x=g.length,f=b.length,d=0;
if("number"==typeof x)for(;
d<x;
d++)b[f++]=g[d];
else for(;
g[d]!==c;
)b[f++]=g[d++];
return b.length=f,b
},grep:function(b,g,c){
var f,d=[],s=0,m=b.length;
for(c=!!c;
s<m;
s++)f=!!g(b[s],s),c!==f&&d.push(b[s]);
return d
},map:function(b,g,x){
var y,
d,s=[],m=0,e=b.length;
if(b instanceof f||e!==c&&"number"==typeof e&&(0<e&&b[0]&&b[e-1]||0===e||f.isArray(b)))for(;
m<e;
m++)y=g(b[m],m,x),null!=y&&(s[s.length]=y);
else for(d in b)y=g(b[d],d,x),null!=y&&(s[s.length]=y);
return s.concat.apply([],s)
},guid:1,proxy:function(b,g){
var x,y,d;
return"string"==typeof g&&(x=b[g],g=b,b=x),f.isFunction(b)?(y=aa.call(arguments,2),d=function(){
return b.apply(g,y.concat(aa.call(arguments)))
},d.guid=b.guid=b.guid||f.guid++,d):c
},access:function(b,g,x,y,d,s,m){
var e,l=
null==x,j=0,q=b.length;
if(x&&"object"==typeof x){
for(j in x)f.access(b,g,j,x[j],1,s,y);
d=1
}else if(y!==c){
e=m===c&&f.isFunction(y);
l&&(e?(e=g,g=function(b,v,g){
return e.call(f(b),g)
}):(g.call(b,y),g=null));
if(g)for(;
j<q;
j++)g(b[j],x,e?y.call(b[j],j,g(b[j],x)):y,m);
d=1
}return d?b:l?g.call(b):q?g(b[0],x):s
},now:function(){
return(new Date).getTime()
}
});
f.ready.promise=function(v){
if(!Ea)if(Ea=f.Deferred(),"complete"===D.readyState)setTimeout(f.ready,1);
else if(D.addEventListener)D.addEventListener("DOMContentLoaded",
Ga,!1),b.addEventListener("load",f.ready,!1);
else{
D.attachEvent("onreadystatechange",Ga);
b.attachEvent("onload",f.ready);
var g=!1;
try{
g=null==b.frameElement&&D.documentElement
}catch(c){

}g&&g.doScroll&&function W(){
if(!f.isReady){
try{
g.doScroll("left")
}catch(b){
return setTimeout(W,50)
}f.ready()
}
}()
}return Ea.promise(v)
};
f.each("Boolean Number String Function Array Date RegExp Object".split(" "),function(b,g){
Ib["[object "+g+"]"]=g.toLowerCase()
});
Eb=f(D);
var Jb={

};
f.Callbacks=function(b){
var g;
if("string"==
typeof b){
if(!(g=Jb[b])){
g=b;
var x=Jb[g]={

};
g=(f.each(g.split(ga),function(b,v){
x[v]=!0
}),x)
}
}else g=f.extend({

},b);
b=g;
var y,d,s,m,e,l,j=[],q=!b.once&&[],t=function(g){
y=b.memory&&g;
d=!0;
l=m||0;
m=0;
e=j.length;
for(s=!0;
j&&l<e;
l++)if(!1===j[l].apply(g[0],g[1])&&b.stopOnFalse){
y=!1;
break
}s=!1;
j&&(q?q.length&&t(q.shift()):y?j=[]:n.disable())
},n={
add:function(){
if(j){
var g=j.length;
(function yc(g){
f.each(g,function(g,c){
var x=f.type(c);
"function"===x&&(!b.unique||!n.has(c))?j.push(c):c&&c.length&&"string"!==
x&&yc(c)
})
})(arguments);
s?e=j.length:y&&(m=g,t(y))
}return this
},remove:function(){
return j&&f.each(arguments,function(b,v){
for(var g;
-1<(g=f.inArray(v,j,g));
)j.splice(g,1),s&&(g<=e&&e--,g<=l&&l--)
}),this
},has:function(b){
return-1<f.inArray(b,j)
},empty:function(){
return j=[],this
},disable:function(){
return j=q=y=c,this
},disabled:function(){
return!j
},lock:function(){
return q=c,y||n.disable(),this
},locked:function(){
return!q
},fireWith:function(b,v){
return v=v||[],v=[b,v.slice?v.slice():v],j&&(!d||q)&&
(s?q.push(v):t(v)),this
},fire:function(){
return n.fireWith(this,arguments),this
},fired:function(){
return!!d
}
};
return n
};
f.extend({
Deferred:function(b){
var g=[["resolve","done",f.Callbacks("once memory"),"resolved"],["reject","fail",f.Callbacks("once memory"),"rejected"],["notify","progress",f.Callbacks("memory")]],c="pending",y={
state:function(){
return c
},always:function(){
return d.done(arguments).fail(arguments),this
},then:function(){
var b=arguments;
return f.Deferred(function(v){
f.each(g,function(g,
c){
var x=c[0],y=b[g];
d[c[1]](f.isFunction(y)?function(){
var b=y.apply(this,arguments);
b&&f.isFunction(b.promise)?b.promise().done(v.resolve).fail(v.reject).progress(v.notify):v[x+"With"](this===d?v:this,[b])
}:v[x])
});
b=null
}).promise()
},promise:function(b){
return null!=b?f.extend(b,y):y
}
},d={

};
return y.pipe=y.then,f.each(g,function(b,v){
var f=v[2],e=v[3];
y[v[1]]=f.add;
e&&f.add(function(){
c=e
},g[b^1][2].disable,g[2][2].lock);
d[v[0]]=f.fire;
d[v[0]+"With"]=f.fireWith
}),y.promise(d),b&&b.call(d,d),d
},
when:function(b){
var g=0,c=aa.call(arguments),d=c.length,W=1!==d||b&&f.isFunction(b.promise)?d:0,s=1===W?b:f.Deferred(),m=function(b,v,g){
return function(c){
v[b]=this;
g[b]=1<arguments.length?aa.call(arguments):c;
g===e?s.notifyWith(v,g):--W||s.resolveWith(v,g)
}
},e,l,j;
if(1<d){
e=Array(d);
l=Array(d);
for(j=Array(d);
g<d;
g++)c[g]&&f.isFunction(c[g].promise)?c[g].promise().done(m(g,j,c)).fail(s.reject).progress(m(g,l,e)):--W
}return W||s.resolveWith(j,c),s.promise()
}
});
var Oc=f,cb,O,Ha,ha,Ia,Ja,T,ia,Ka,db,
va,Kb,I=D.createElement("div");
I.setAttribute("className","t");
I.innerHTML="  <link/><table></table><a href='/a'>a</a><input type='checkbox'/>";
Ha=I.getElementsByTagName("*");
ha=I.getElementsByTagName("a")[0];
ha.style.cssText="top:1px;
float:left;
opacity:.5";
if(!Ha||!Ha.length)cb={

};
else{
Ia=D.createElement("select");
Ja=Ia.appendChild(D.createElement("option"));
T=I.getElementsByTagName("input")[0];
O={
leadingWhitespace:3===I.firstChild.nodeType,tbody:!I.getElementsByTagName("tbody").length,htmlSerialize:!!I.getElementsByTagName("link").length,
style:/top/.test(ha.getAttribute("style")),hrefNormalized:"/a"===ha.getAttribute("href"),opacity:/^0.5/.test(ha.style.opacity),cssFloat:!!ha.style.cssFloat,checkOn:"on"===T.value,optSelected:Ja.selected,getSetAttribute:"t"!==I.className,enctype:!!D.createElement("form").enctype,html5Clone:"<:nav></:nav>"!==D.createElement("nav").cloneNode(!0).outerHTML,boxModel:"CSS1Compat"===D.compatMode,submitBubbles:!0,changeBubbles:!0,focusinBubbles:!1,deleteExpando:!0,noCloneEvent:!0,inlineBlockNeedsLayout:!1,
shrinkWrapBlocks:!1,reliableMarginRight:!0,boxSizingReliable:!0,pixelPosition:!1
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
T=D.createElement("input");
T.value="t";
T.setAttribute("type","radio");
O.radioValue="t"===T.value;
T.setAttribute("checked",
"checked");
T.setAttribute("name","t");
I.appendChild(T);
ia=D.createDocumentFragment();
ia.appendChild(I.lastChild);
O.checkClone=ia.cloneNode(!0).cloneNode(!0).lastChild.checked;
O.appendChecked=T.checked;
ia.removeChild(T);
ia.appendChild(I);
if(I.attachEvent)for(db in{
submit:!0,change:!0,focusin:!0
})Ka="on"+db,(va=Ka in I)||(I.setAttribute(Ka,"return;
"),va="function"==typeof I[Ka]),O[db+"Bubbles"]=va;
cb=(f(function(){
var v,g,c,f,d=D.getElementsByTagName("body")[0];
d&&(v=D.createElement("div"),v.style.cssText=
"visibility:hidden;
border:0;
width:0;
height:0;
position:static;
top:0;
margin-top:1px",d.insertBefore(v,d.firstChild),g=D.createElement("div"),v.appendChild(g),g.innerHTML="<table><tr><td></td><td>t</td></tr></table>",c=g.getElementsByTagName("td"),c[0].style.cssText="padding:0;
margin:0;
border:0;
display:none",va=0===c[0].offsetHeight,c[0].style.display="",c[1].style.display="none",O.reliableHiddenOffsets=va&&0===c[0].offsetHeight,g.innerHTML="",g.style.cssText="box-sizing:border-box;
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
O.boxSizing=4===g.offsetWidth,O.doesNotIncludeMarginInBodyOffset=1!==d.offsetTop,b.getComputedStyle&&(O.pixelPosition="1%"!==(b.getComputedStyle(g,null)||{

}).top,O.boxSizingReliable="4px"===(b.getComputedStyle(g,null)||{
width:"4px"
}).width,f=D.createElement("div"),f.style.cssText=g.style.cssText="padding:0;
margin:0;
border:0;
display:block;
overflow:hidden;
",f.style.marginRight=f.style.width="0",g.style.width="1px",g.appendChild(f),O.reliableMarginRight=!parseFloat((b.getComputedStyle(f,null)||{

}).marginRight)),
"undefined"!=typeof g.style.zoom&&(g.innerHTML="",g.style.cssText="padding:0;
margin:0;
border:0;
display:block;
overflow:hidden;
width:1px;
padding:1px;
display:inline;
zoom:1",O.inlineBlockNeedsLayout=3===g.offsetWidth,g.style.display="block",g.style.overflow="visible",g.innerHTML="<div></div>",g.firstChild.style.width="5px",O.shrinkWrapBlocks=3!==g.offsetWidth,v.style.zoom=1),d.removeChild(v))
}),ia.removeChild(I),Ha=ha=Ia=Ja=T=ia=I=null,O)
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
},data:function(b,g,x,d){
if(f.acceptData(b)){
var e,s,m=f.expando,l="string"==typeof g,j=b.nodeType,q=j?f.cache:b,t=j?b[m]:b[m]&&m;
if(t&&q[t]&&(d||q[t].data)||!(l&&x===c)){
t||(j?b[m]=t=f.deletedIds.pop()||f.guid++:t=m);
q[t]||(q[t]={

},
j||(q[t].toJSON=f.noop));
if("object"==typeof g||"function"==typeof g)d?q[t]=f.extend(q[t],g):q[t].data=f.extend(q[t].data,g);
return e=q[t],d||(e.data||(e.data={

}),e=e.data),x!==c&&(e[f.camelCase(g)]=x),l?(s=e[g],null==s&&(s=e[f.camelCase(g)])):s=e,s
}
}
},removeData:function(b,g,c){
if(f.acceptData(b)){
var d,W,s,m=b.nodeType,l=m?f.cache:b,j=m?b[f.expando]:f.expando;
if(l[j]){
if(g&&(d=c?l[j]:l[j].data)){
f.isArray(g)||(g in d?g=[g]:(g=f.camelCase(g),g in d?g=[g]:g=g.split(" ")));
W=0;
for(s=g.length;
W<s;
W++)delete d[g[W]];

if(!(c?e:f.isEmptyObject)(d))return
}if(c||!(delete l[j].data,!e(l[j])))m?f.cleanData([b],!0):f.support.deleteExpando||l!=l.window?delete l[j]:l[j]=null
}
}
},_data:function(b,g,c){
return f.data(b,g,c,!0)
},acceptData:function(b){
var g=b.nodeName&&f.noData[b.nodeName.toLowerCase()];
return!g||!0!==g&&b.getAttribute("classid")===g
}
});
f.fn.extend({
data:function(b,g){
var x,y,e,s,m,l=this[0],j=0,q=null;
if(b===c){
if(this.length&&(q=f.data(l),1===l.nodeType&&!f._data(l,"parsedAttrs"))){
e=l.attributes;
for(m=e.length;
j<
m;
j++)s=e[j].name,s.indexOf("data-")||(s=f.camelCase(s.substring(5)),d(l,s,q[s]));
f._data(l,"parsedAttrs",!0)
}return q
}return"object"==typeof b?this.each(function(){
f.data(this,b)
}):(x=b.split(".",2),x[1]=x[1]?"."+x[1]:"",y=x[1]+"!",f.access(this,function(g){
if(g===c)return q=this.triggerHandler("getData"+y,[x[0]]),q===c&&l&&(q=f.data(l,b),q=d(l,b,q)),q===c&&x[1]?this.data(x[0]):q;
x[1]=g;
this.each(function(){
var c=f(this);
c.triggerHandler("setData"+y,x);
f.data(this,b,g);
c.triggerHandler("changeData"+
y,x)
})
},null,g,1<arguments.length,null,!1))
},removeData:function(b){
return this.each(function(){
f.removeData(this,b)
})
}
});
f.extend({
queue:function(b,g,c){
var d;
if(b)return g=(g||"fx")+"queue",d=f._data(b,g),c&&(!d||f.isArray(c)?d=f._data(b,g,f.makeArray(c)):d.push(c)),d||[]
},dequeue:function(b,g){
g=g||"fx";
var c=f.queue(b,g),d=c.length,e=c.shift(),s=f._queueHooks(b,g),m=function(){
f.dequeue(b,g)
};
"inprogress"===e&&(e=c.shift(),d--);
e&&("fx"===g&&c.unshift("inprogress"),delete s.stop,e.call(b,m,s));

!d&&s&&s.empty.fire()
},_queueHooks:function(b,g){
var c=g+"queueHooks";
return f._data(b,c)||f._data(b,c,{
empty:f.Callbacks("once memory").add(function(){
f.removeData(b,g+"queue",!0);
f.removeData(b,c,!0)
})
})
}
});
f.fn.extend({
queue:function(b,g){
var x=2;
return"string"!=typeof b&&(g=b,b="fx",x--),arguments.length<x?f.queue(this[0],b):g===c?this:this.each(function(){
var c=f.queue(this,b,g);
f._queueHooks(this,b);
"fx"===b&&"inprogress"!==c[0]&&f.dequeue(this,b)
})
},dequeue:function(b){
return this.each(function(){
f.dequeue(this,
b)
})
},delay:function(b,g){
return b=f.fx?f.fx.speeds[b]||b:b,g=g||"fx",this.queue(g,function(g,c){
var f=setTimeout(g,b);
c.stop=function(){
clearTimeout(f)
}
})
},clearQueue:function(b){
return this.queue(b||"fx",[])
},promise:function(b,g){
var x,d=1,e=f.Deferred(),s=this,m=this.length,l=function(){
--d||e.resolveWith(s,[s])
};
"string"!=typeof b&&(g=b,b=c);
for(b=b||"fx";
m--;
)(x=f._data(s[m],b+"queueHooks"))&&x.empty&&(d++,x.empty.add(l));
return l(),e.promise(g)
}
});
var ca,Lb,Mb,Nb=/[\t\r\n]/g,Pc=/\r/g,Qc=/^(?:button|input)$/i,
Rc=/^(?:button|input|object|select|textarea)$/i,Sc=/^a(?:rea|)$/i,Ob=/^(?:autofocus|autoplay|async|checked|controls|defer|disabled|hidden|loop|multiple|open|readonly|required|scoped|selected)$/i,Pb=f.support.getSetAttribute;
f.fn.extend({
attr:function(b,g){
return f.access(this,f.attr,b,g,1<arguments.length)
},removeAttr:function(b){
return this.each(function(){
f.removeAttr(this,b)
})
},prop:function(b,g){
return f.access(this,f.prop,b,g,1<arguments.length)
},removeProp:function(b){
return b=f.propFix[b]||
b,this.each(function(){
try{
this[b]=c,delete this[b]
}catch(g){

}
})
},addClass:function(b){
var g,c,d,e,s,m,l;
if(f.isFunction(b))return this.each(function(g){
f(this).addClass(b.call(this,g,this.className))
});
if(b&&"string"==typeof b){
g=b.split(ga);
c=0;
for(d=this.length;
c<d;
c++)if(e=this[c],1===e.nodeType)if(!e.className&&1===g.length)e.className=b;
else{
s=" "+e.className+" ";
m=0;
for(l=g.length;
m<l;
m++)0>s.indexOf(" "+g[m]+" ")&&(s+=g[m]+" ");
e.className=f.trim(s)
}
}return this
},removeClass:function(b){
var g,
x,d,e,s,m,l;
if(f.isFunction(b))return this.each(function(g){
f(this).removeClass(b.call(this,g,this.className))
});
if(b&&"string"==typeof b||b===c){
g=(b||"").split(ga);
m=0;
for(l=this.length;
m<l;
m++)if(d=this[m],1===d.nodeType&&d.className){
x=(" "+d.className+" ").replace(Nb," ");
e=0;
for(s=g.length;
e<s;
e++)for(;
0<=x.indexOf(" "+g[e]+" ");
)x=x.replace(" "+g[e]+" "," ");
d.className=b?f.trim(x):""
}
}return this
},toggleClass:function(b,g){
var c=typeof b,d="boolean"==typeof g;
return f.isFunction(b)?this.each(function(c){
f(this).toggleClass(b.call(this,
c,this.className,g),g)
}):this.each(function(){
if("string"===c)for(var e,s=0,m=f(this),l=g,j=b.split(ga);
e=j[s++];
)l=d?l:!m.hasClass(e),m[l?"addClass":"removeClass"](e);
else if("undefined"===c||"boolean"===c)this.className&&f._data(this,"__className__",this.className),this.className=this.className||!1===b?"":f._data(this,"__className__")||""
})
},hasClass:function(b){
b=" "+b+" ";
for(var g=0,c=this.length;
g<c;
g++)if(1===this[g].nodeType&&0<=(" "+this[g].className+" ").replace(Nb," ").indexOf(b))return!0;

return!1
},val:function(b){
var g,x,d,e=this[0];
if(arguments.length)return d=f.isFunction(b),this.each(function(x){
var m,e=f(this);
if(1===this.nodeType&&(d?m=b.call(this,x,e.val()):m=b,null==m?m="":"number"==typeof m?m+="":f.isArray(m)&&(m=f.map(m,function(b){
return null==b?"":b+""
})),g=f.valHooks[this.type]||f.valHooks[this.nodeName.toLowerCase()],!g||!("set"in g)||g.set(this,m,"value")===c))this.value=m
});
if(e)return g=f.valHooks[e.type]||f.valHooks[e.nodeName.toLowerCase()],g&&"get"in g&&(x=g.get(e,
"value"))!==c?x:(x=e.value,"string"==typeof x?x.replace(Pc,""):null==x?"":x)
}
});
f.extend({
valHooks:{
option:{
get:function(b){
var g=b.attributes.value;
return!g||g.specified?b.value:b.text
}
},select:{
get:function(b){
var g,c,d=b.selectedIndex,e=[],s=b.options,m="select-one"===b.type;
if(0>d)return null;
b=m?d:0;
for(c=m?d+1:s.length;
b<c;
b++)if(g=s[b],g.selected&&(f.support.optDisabled?!g.disabled:null===g.getAttribute("disabled"))&&(!g.parentNode.disabled||!f.nodeName(g.parentNode,"optgroup"))){
g=f(g).val();

if(m)return g;
e.push(g)
}return m&&!e.length&&s.length?f(s[d]).val():e
},set:function(b,g){
var c=f.makeArray(g);
return f(b).find("option").each(function(){
this.selected=0<=f.inArray(f(this).val(),c)
}),c.length||(b.selectedIndex=-1),c
}
}
},attrFn:{

},attr:function(b,g,x,d){
var e,s,m=b.nodeType;
if(b&&!(3===m||8===m||2===m)){
if(d&&f.isFunction(f.fn[g]))return f(b)[g](x);
if("undefined"==typeof b.getAttribute)return f.prop(b,g,x);
(d=1!==m||!f.isXMLDoc(b))&&(g=g.toLowerCase(),s=f.attrHooks[g]||(Ob.test(g)?Lb:
ca));
if(x!==c){
if(null===x){
f.removeAttr(b,g);
return
}return s&&"set"in s&&d&&(e=s.set(b,x,g))!==c?e:(b.setAttribute(g,x+""),x)
}return s&&"get"in s&&d&&null!==(e=s.get(b,g))?e:(e=b.getAttribute(g),null===e?c:e)
}
},removeAttr:function(b,g){
var c,d,e,s,m=0;
if(g&&1===b.nodeType)for(d=g.split(ga);
m<d.length;
m++)(e=d[m])&&(c=f.propFix[e]||e,s=Ob.test(e),s||f.attr(b,e,""),b.removeAttribute(Pb?e:c),s&&c in b&&(b[c]=!1))
},attrHooks:{
type:{
set:function(b,g){
if(Qc.test(b.nodeName)&&b.parentNode)f.error("type property can't be changed");

else if(!f.support.radioValue&&"radio"===g&&f.nodeName(b,"input")){
var c=b.value;
return b.setAttribute("type",g),c&&(b.value=c),g
}
}
},value:{
get:function(b,g){
return ca&&f.nodeName(b,"button")?ca.get(b,g):g in b?b.value:null
},set:function(b,g,c){
if(ca&&f.nodeName(b,"button"))return ca.set(b,g,c);
b.value=g
}
}
},propFix:{
tabindex:"tabIndex",readonly:"readOnly","for":"htmlFor","class":"className",maxlength:"maxLength",cellspacing:"cellSpacing",cellpadding:"cellPadding",rowspan:"rowSpan",colspan:"colSpan",
usemap:"useMap",frameborder:"frameBorder",contenteditable:"contentEditable"
},prop:function(b,g,x){
var d,e,s,m=b.nodeType;
if(b&&!(3===m||8===m||2===m))return s=1!==m||!f.isXMLDoc(b),s&&(g=f.propFix[g]||g,e=f.propHooks[g]),x!==c?e&&"set"in e&&(d=e.set(b,x,g))!==c?d:b[g]=x:e&&"get"in e&&null!==(d=e.get(b,g))?d:b[g]
},propHooks:{
tabIndex:{
get:function(b){
var g=b.getAttributeNode("tabindex");
return g&&g.specified?parseInt(g.value,10):Rc.test(b.nodeName)||Sc.test(b.nodeName)&&b.href?0:c
}
}
}
});
Lb={
get:function(b,
g){
var x,d=f.prop(b,g);
return!0===d||"boolean"!=typeof d&&(x=b.getAttributeNode(g))&&!1!==x.nodeValue?g.toLowerCase():c
},set:function(b,g,c){
var d;
return!1===g?f.removeAttr(b,c):(d=f.propFix[c]||c,d in b&&(b[d]=!0),b.setAttribute(c,c.toLowerCase())),c
}
};
Pb||(Mb={
name:!0,id:!0,coords:!0
},ca=f.valHooks.button={
get:function(b,g){
var f;
return f=b.getAttributeNode(g),f&&(Mb[g]?""!==f.value:f.specified)?f.value:c
},set:function(b,g,c){
var f=b.getAttributeNode(c);
return f||(f=D.createAttribute(c),b.setAttributeNode(f)),
f.value=g+""
}
},f.each(["width","height"],function(b,g){
f.attrHooks[g]=f.extend(f.attrHooks[g],{
set:function(b,v){
if(""===v)return b.setAttribute(g,"auto"),v
}
})
}),f.attrHooks.contenteditable={
get:ca.get,set:function(b,g,c){
""===g&&(g="false");
ca.set(b,g,c)
}
});
f.support.hrefNormalized||f.each(["href","src","width","height"],function(b,g){
f.attrHooks[g]=f.extend(f.attrHooks[g],{
get:function(b){
b=b.getAttribute(g,2);
return null===b?c:b
}
})
});
f.support.style||(f.attrHooks.style={
get:function(b){
return b.style.cssText.toLowerCase()||
c
},set:function(b,g){
return b.style.cssText=g+""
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
set:function(b,g){
if(f.isArray(g))return b.checked=0<=f.inArray(f(b).val(),g)
}
})
});
var eb=/^(?:textarea|input|select)$/i,Qb=/^([^\.]*|)(?:\.(.+)|)$/,Tc=/(?:^|\s)hover(\.\S+|)\b/,Uc=/^key/,Vc=/^(?:mouse|contextmenu)|click/,Rb=/^(?:focusinfocus|focusoutblur)$/,Sb=function(b){
return f.event.special.hover?b:b.replace(Tc,"mouseenter$1 mouseleave$1")
};
f.event={
add:function(b,g,d,y,e){
var s,m,l,j,q,t,n,r,z;
if(!(3===b.nodeType||8===b.nodeType||!g||!d||!(s=f._data(b)))){
d.handler&&(n=d,d=n.handler,e=n.selector);

d.guid||(d.guid=f.guid++);
(l=s.events)||(s.events=l={

});
(m=s.handle)||(s.handle=m=function(b){
return"undefined"!=typeof f&&(!b||f.event.triggered!==b.type)?f.event.dispatch.apply(m.elem,arguments):c
},m.elem=b);
g=f.trim(Sb(g)).split(" ");
for(s=0;
s<g.length;
s++){
j=Qb.exec(g[s])||[];
q=j[1];
t=(j[2]||"").split(".").sort();
z=f.event.special[q]||{

};
q=(e?z.delegateType:z.bindType)||q;
z=f.event.special[q]||{

};
j=f.extend({
type:q,origType:j[1],data:y,handler:d,guid:d.guid,selector:e,needsContext:e&&f.expr.match.needsContext.test(e),
namespace:t.join(".")
},n);
r=l[q];
if(!r&&(r=l[q]=[],r.delegateCount=0,!z.setup||!1===z.setup.call(b,y,t,m)))b.addEventListener?b.addEventListener(q,m,!1):b.attachEvent&&b.attachEvent("on"+q,m);
z.add&&(z.add.call(b,j),j.handler.guid||(j.handler.guid=d.guid));
e?r.splice(r.delegateCount++,0,j):r.push(j);
f.event.global[q]=!0
}b=null
}
},global:{

},remove:function(b,g,c,d,e){
var s,m,l,j,q,t,n,r,z,A,u=f.hasData(b)&&f._data(b);
if(u&&(n=u.events)){
g=f.trim(Sb(g||"")).split(" ");
for(s=0;
s<g.length;
s++)if(m=Qb.exec(g[s])||
[],l=j=m[1],m=m[2],l){
r=f.event.special[l]||{

};
l=(d?r.delegateType:r.bindType)||l;
z=n[l]||[];
q=z.length;
m=m?RegExp("(^|\\.)"+m.split(".").sort().join("\\.(?:.*\\.|)")+"(\\.|$)"):null;
for(t=0;
t<z.length;
t++)A=z[t],(e||j===A.origType)&&(!c||c.guid===A.guid)&&(!m||m.test(A.namespace))&&(!d||d===A.selector||"**"===d&&A.selector)&&(z.splice(t--,1),A.selector&&z.delegateCount--,r.remove&&r.remove.call(b,A));
0===z.length&&q!==z.length&&((!r.teardown||!1===r.teardown.call(b,m,u.handle))&&f.removeEvent(b,
l,u.handle),delete n[l])
}else for(l in n)f.event.remove(b,l+g[s],c,d,!0);
f.isEmptyObject(n)&&(delete u.handle,f.removeData(b,"events",!0))
}
},customEvent:{
getData:!0,setData:!0,changeData:!0
},trigger:function(v,g,d,y){
if(!d||3!==d.nodeType&&8!==d.nodeType){
var e,l,m,j,q,t,n,r=v.type||v;
j=[];
if(!Rb.test(r+f.event.triggered)&&(0<=r.indexOf("!")&&(r=r.slice(0,-1),e=!0),0<=r.indexOf(".")&&(j=r.split("."),r=j.shift(),j.sort()),d&&!f.event.customEvent[r]||f.event.global[r]))if(v="object"==typeof v?v[f.expando]?
v:new f.Event(r,v):new f.Event(r),v.type=r,v.isTrigger=!0,v.exclusive=e,v.namespace=j.join("."),v.namespace_re=v.namespace?RegExp("(^|\\.)"+j.join("\\.(?:.*\\.|)")+"(\\.|$)"):null,j=0>r.indexOf(":")?"on"+r:"",d){
if(v.result=c,v.target||(v.target=d),g=null!=g?f.makeArray(g):[],g.unshift(v),q=f.event.special[r]||{

},!(q.trigger&&!1===q.trigger.apply(d,g))){
n=[[d,q.bindType||r]];
if(!y&&!q.noBubble&&!f.isWindow(d)){
l=q.delegateType||r;
e=Rb.test(l+r)?d:d.parentNode;
for(m=d;
e;
e=e.parentNode)n.push([e,l]),
m=e;
m===(d.ownerDocument||D)&&n.push([m.defaultView||m.parentWindow||b,l])
}for(l=0;
l<n.length&&!v.isPropagationStopped();
l++)e=n[l][0],v.type=n[l][1],(t=(f._data(e,"events")||{

})[v.type]&&f._data(e,"handle"))&&t.apply(e,g),(t=j&&e[j])&&f.acceptData(e)&&t.apply&&!1===t.apply(e,g)&&v.preventDefault();
return v.type=r,!y&&!v.isDefaultPrevented()&&(!q._default||!1===q._default.apply(d.ownerDocument,g))&&("click"!==r||!f.nodeName(d,"a"))&&f.acceptData(d)&&j&&d[r]&&("focus"!==r&&"blur"!==r||0!==v.target.offsetWidth)&&
!f.isWindow(d)&&(m=d[j],m&&(d[j]=null),f.event.triggered=r,d[r](),f.event.triggered=c,m&&(d[j]=m)),v.result
}
}else for(l in d=f.cache,d)d[l].events&&d[l].events[r]&&f.event.trigger(v,g,d[l].handle.elem,!0)
}
},dispatch:function(v){
v=f.event.fix(v||b.event);
var g,d,y,e,l,m,j=(f._data(this,"events")||{

})[v.type]||[],q=j.delegateCount,t=aa.call(arguments),r=!v.exclusive&&!v.namespace,n=f.event.special[v.type]||{

},z=[];
t[0]=v;
v.delegateTarget=this;
if(!(n.preDispatch&&!1===n.preDispatch.call(this,v))){
if(q&&
(!v.button||"click"!==v.type))for(d=v.target;
d!=this;
d=d.parentNode||this)if(!0!==d.disabled||"click"!==v.type){
e={

};
l=[];
for(g=0;
g<q;
g++)y=j[g],m=y.selector,e[m]===c&&(e[m]=y.needsContext?0<=f(m,this).index(d):f.find(m,this,null,[d]).length),e[m]&&l.push(y);
l.length&&z.push({
elem:d,matches:l
})
}j.length>q&&z.push({
elem:this,matches:j.slice(q)
});
for(g=0;
g<z.length&&!v.isPropagationStopped();
g++){
e=z[g];
v.currentTarget=e.elem;
for(d=0;
d<e.matches.length&&!v.isImmediatePropagationStopped();
d++)if(y=e.matches[d],
r||!v.namespace&&!y.namespace||v.namespace_re&&v.namespace_re.test(y.namespace))v.data=y.data,v.handleObj=y,y=((f.event.special[y.origType]||{

}).handle||y.handler).apply(e.elem,t),y!==c&&(v.result=y,!1===y&&(v.preventDefault(),v.stopPropagation()))
}return n.postDispatch&&n.postDispatch.call(this,v),v.result
}
},props:"attrChange attrName relatedNode srcElement altKey bubbles cancelable ctrlKey currentTarget eventPhase metaKey relatedTarget shiftKey target timeStamp view which".split(" "),fixHooks:{

},
keyHooks:{
props:["char","charCode","key","keyCode"],filter:function(b,g){
return null==b.which&&(b.which=null!=g.charCode?g.charCode:g.keyCode),b
}
},mouseHooks:{
props:"button buttons clientX clientY fromElement offsetX offsetY pageX pageY screenX screenY toElement".split(" "),filter:function(b,g){
var f,d,e,l=g.button,m=g.fromElement;
return null==b.pageX&&null!=g.clientX&&(f=b.target.ownerDocument||D,d=f.documentElement,e=f.body,b.pageX=g.clientX+(d&&d.scrollLeft||e&&e.scrollLeft||0)-(d&&d.clientLeft||
e&&e.clientLeft||0),b.pageY=g.clientY+(d&&d.scrollTop||e&&e.scrollTop||0)-(d&&d.clientTop||e&&e.clientTop||0)),!b.relatedTarget&&m&&(b.relatedTarget=m===b.target?g.toElement:m),!b.which&&l!==c&&(b.which=l&1?1:l&2?3:l&4?2:0),b
}
},fix:function(b){
if(b[f.expando])return b;
var g,c,d=b,e=f.event.fixHooks[b.type]||{

},l=e.props?this.props.concat(e.props):this.props;
b=f.Event(d);
for(g=l.length;
g;
)c=l[--g],b[c]=d[c];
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
setup:function(b,g,c){
f.isWindow(this)&&(this.onbeforeunload=c)
},teardown:function(b,g){
this.onbeforeunload===g&&(this.onbeforeunload=null)
}
}
},simulate:function(b,g,c,d){
b=f.extend(new f.Event,c,{
type:b,isSimulated:!0,originalEvent:{

}
});
d?f.event.trigger(b,null,g):f.event.dispatch.call(g,b);
b.isDefaultPrevented()&&c.preventDefault()
}
};
f.event.handle=
f.event.dispatch;
f.removeEvent=D.removeEventListener?function(b,g,c){
b.removeEventListener&&b.removeEventListener(g,c,!1)
}:function(b,g,c){
g="on"+g;
b.detachEvent&&("undefined"==typeof b[g]&&(b[g]=null),b.detachEvent(g,c))
};
f.Event=function(b,g){
if(this instanceof f.Event)b&&b.type?(this.originalEvent=b,this.type=b.type,this.isDefaultPrevented=b.defaultPrevented||!1===b.returnValue||b.getPreventDefault&&b.getPreventDefault()?n:j):this.type=b,g&&f.extend(this,g),this.timeStamp=b&&b.timeStamp||f.now(),
this[f.expando]=!0;
else return new f.Event(b,g)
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
},isDefaultPrevented:j,isPropagationStopped:j,isImmediatePropagationStopped:j
};

f.each({
mouseenter:"mouseover",mouseleave:"mouseout"
},function(b,g){
f.event.special[b]={
delegateType:g,bindType:g,handle:function(b){
var c,v=b.relatedTarget,d=b.handleObj;
if(!v||v!==this&&!f.contains(this,v))b.type=d.origType,c=d.handler.apply(this,arguments),b.type=g;
return c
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
var g=b.target;
if(this!==g||b.isSimulated||b.isTrigger||"radio"!==g.type&&"checkbox"!==g.type)return b.handleObj.handler.apply(this,arguments)
},teardown:function(){
return f.event.remove(this,"._change"),!eb.test(this.nodeName)
}
});
f.support.focusinBubbles||f.each({
focus:"focusin",blur:"focusout"
},function(b,g){
var c=0,d=function(b){
f.event.simulate(g,b.target,f.event.fix(b),!0)
};
f.event.special[g]=
{
setup:function(){
0===c++&&D.addEventListener(b,d,!0)
},teardown:function(){
0===--c&&D.removeEventListener(b,d,!0)
}
}
});
f.fn.extend({
on:function(b,g,d,e,l){
var s,m;
if("object"==typeof b){
"string"!=typeof g&&(d=d||g,g=c);
for(m in b)this.on(m,g,d,b[m],l);
return this
}null==d&&null==e?(e=g,d=g=c):null==e&&("string"==typeof g?(e=d,d=c):(e=d,d=g,g=c));
if(!1===e)e=j;
else if(!e)return this;
return 1===l&&(s=e,e=function(b){
return f().off(b),s.apply(this,arguments)
},e.guid=s.guid||(s.guid=f.guid++)),this.each(function(){
f.event.add(this,
b,e,d,g)
})
},one:function(b,g,c,f){
return this.on(b,g,c,f,1)
},off:function(b,g,d){
var e,l;
if(b&&b.preventDefault&&b.handleObj)return e=b.handleObj,f(b.delegateTarget).off(e.namespace?e.origType+"."+e.namespace:e.origType,e.selector,e.handler),this;
if("object"==typeof b){
for(l in b)this.off(l,g,b[l]);
return this
}if(!1===g||"function"==typeof g)d=g,g=c;
return!1===d&&(d=j),this.each(function(){
f.event.remove(this,b,d,g)
})
},bind:function(b,g,c){
return this.on(b,null,g,c)
},unbind:function(b,g){
return this.off(b,
null,g)
},live:function(b,g,c){
return f(this.context).on(b,this.selector,g,c),this
},die:function(b,g){
return f(this.context).off(b,this.selector||"**",g),this
},delegate:function(b,g,c,d){
return this.on(g,b,c,d)
},undelegate:function(b,g,c){
return 1===arguments.length?this.off(b,"**"):this.off(g,b||"**",c)
},trigger:function(b,g){
return this.each(function(){
f.event.trigger(b,g,this)
})
},triggerHandler:function(b,g){
if(this[0])return f.event.trigger(b,g,this[0],!0)
},toggle:function(b){
var g=arguments,c=
b.guid||f.guid++,d=0,e=function(c){
var x=(f._data(this,"lastToggle"+b.guid)||0)%d;
return f._data(this,"lastToggle"+b.guid,x+1),c.preventDefault(),g[x].apply(this,arguments)||!1
};
for(e.guid=c;
d<g.length;
)g[d++].guid=c;
return this.click(e)
},hover:function(b,c){
return this.mouseenter(b).mouseleave(c||b)
}
});
f.each("blur focus focusin focusout load resize scroll unload click dblclick mousedown mouseup mousemove mouseover mouseout mouseenter mouseleave change select submit keydown keypress keyup error contextmenu".split(" "),
function(b,c){
f.fn[c]=function(b,v){
return null==v&&(v=b,b=null),0<arguments.length?this.on(c,null,b,v):this.trigger(c)
};
Uc.test(c)&&(f.event.fixHooks[c]=f.event.keyHooks);
Vc.test(c)&&(f.event.fixHooks[c]=f.event.mouseHooks)
});
var Wc=b,F=function(b,c,d,f){
d=d||[];
c=c||X;
var e,l,m,j,q=c.nodeType;
if(!b||"string"!=typeof b)return d;
if(1!==q&&9!==q)return[];
m=La(c);
if(!m&&!f&&(e=Xc.exec(b)))if(j=e[1])if(9===q){
l=c.getElementById(j);
if(!l||!l.parentNode)return d;
if(l.id===j)return d.push(l),d
}else{
if(c.ownerDocument&&
(l=c.ownerDocument.getElementById(j))&&Tb(c,l)&&l.id===j)return d.push(l),d
}else{
if(e[2])return pa.apply(d,qa.call(c.getElementsByTagName(b),0)),d;
if((j=e[3])&&Ub&&c.getElementsByClassName)return pa.apply(d,qa.call(c.getElementsByClassName(j),0)),d
}return fb(b.replace(Ma,"$1"),c,d,f,m)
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
return Y(function(c){
return c=
+c,Y(function(d,f){
for(var e,l=b([],d.length,c),m=l.length;
m--;
)d[e=l[m]]&&(d[e]=!(f[e]=d[e]))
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
var d,f,e,l,m,j,q;
if(m=Wb[N][b])return c?0:m.slice(0);
m=b;
j=[];
for(q=G.preFilter;
m;
){
if(!d||(f=Yc.exec(m)))f&&(m=m.slice(f[0].length)),j.push(e=[]);
d=!1;
if(f=Zc.exec(m))e.push(d=new Xb(f.shift())),m=m.slice(d.length),d.type=f[0].replace(Ma," ");
for(l in G.filter)(f=Oa[l].exec(m))&&
(!q[l]||(f=q[l](f,X,!0)))&&(e.push(d=new Xb(f.shift())),m=m.slice(d.length),d.type=l,d.matches=f);
if(!d)break
}return c?m.length:m?F.error(b):Wb(b,j).slice(0)
},hb=function(b,c,d){
var f=c.dir,e=d&&"parentNode"===c.dir,l=$c++;
return c.first?function(c,g,d){
for(;
c=c[f];
)if(e||1===c.nodeType)return b(c,g,d)
}:function(c,g,d){
if(d)for(;
c=c[f];
){
if((e||1===c.nodeType)&&b(c,g,d))return c
}else for(var x,j=xa+" "+l+" ",q=j+gb;
c=c[f];
)if(e||1===c.nodeType){
if((x=c[N])===q)return c.sizset;
if("string"==typeof x&&
0===x.indexOf(j)){
if(c.sizset)return c
}else{
c[N]=q;
if(b(c,g,d))return c.sizset=!0,c;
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
for(var l,m=[],j=0,q=b.length,t=null!=c;
j<q;
j++)if(l=b[j])if(!d||d(l,f,e))m.push(l),t&&c.push(j);
return m
},jb=function(b,c,d,f,e,l){
return f&&!f[N]&&(f=jb(f)),e&&!e[N]&&(e=jb(e,l)),Y(function(l,j,s,q){
if(!l||!e){
var t,r,n=[],z=[],A=j.length;
if(!(r=l)){
r=c||"*";
var u=
s.nodeType?[s]:s,C=[];
t=0;
for(var B=u.length;
t<B;
t++)F(r,u[t],C,l);
r=C
}u=b&&(l||!c)?Qa(r,n,b,s,q):r;
C=d?e||(l?b:A||f)?[]:j:u;
d&&d(u,C,s,q);
if(f){
r=Qa(C,z);
f(r,[],s,q);
for(s=r.length;
s--;
)if(t=r[s])C[z[s]]=!(u[z[s]]=t)
}if(l)for(s=b&&C.length;
s--;
){
if(t=C[s])l[n[s]]=!(j[n[s]]=t)
}else C=Qa(C===j?C.splice(A,C.length):C),e?e(null,j,C,q):pa.apply(j,C)
}
})
},kb=function(b){
var c,d,f,e=b.length,l=G.relative[b[0].type];
d=l||G.relative[" "];
for(var m=l?1:0,j=hb(function(b){
return b===c
},d,!0),q=hb(function(b){
return-1<
Yb.call(c,b)
},d,!0),t=[function(b,v,d){
return!l&&(d||v!==Ra)||((c=v).nodeType?j(b,v,d):q(b,v,d))
}];
m<e;
m++)if(d=G.relative[b[m].type])t=[hb(ib(t),d)];
else{
d=G.filter[b[m].type].apply(null,b[m].matches);
if(d[N]){
for(f=++m;
f<e&&!G.relative[b[f].type];
f++);
return jb(1<m&&ib(t),1<m&&b.slice(0,m-1).join("").replace(Ma,"$1"),d,m<f&&kb(b.slice(m,f)),f<e&&kb(b=b.slice(f)),f<e&&b.join(""))
}t.push(d)
}return ib(t)
},fb=function(b,c,d,f,e){
var l,m,j,q,t=Pa(b);
if(!f&&1===t.length){
m=t[0]=t[0].slice(0);
if(2<m.length&&
"ID"===(j=m[0]).type&&9===c.nodeType&&!e&&G.relative[m[1].type]){
c=G.find.ID(j.matches[0].replace(ka,""),c,e)[0];
if(!c)return d;
b=b.slice(m.shift().length)
}for(l=Oa.POS.test(b)?-1:m.length-1;
0<=l;
l--){
j=m[l];
if(G.relative[q=j.type])break;
if(q=G.find[q])if(f=q(j.matches[0].replace(ka,""),lb.test(m[0].type)&&c.parentNode||c,e)){
m.splice(l,1);
b=f.length&&m.join("");
if(!b)return pa.apply(d,qa.call(f,0)),d;
break
}
}
}return mb(b,t)(f,c,e,d,lb.test(b)),d
},Zb=function(){

},gb,nb,G,Sa,La,Tb,mb,ob,ya,Ra,$b=!0,
N=("sizcache"+Math.random()).replace(".",""),Xb=String,X=Wc.document,V=X.documentElement,xa=0,$c=0,ad=[].pop,pa=[].push,qa=[].slice,Yb=[].indexOf||function(b){
for(var c=0,d=this.length;
c<d;
c++)if(this[c]===b)return c;
return-1
},Y=function(b,c){
return b[N]=null==c||c,b
},pb=function(){
var b={

},c=[];
return Y(function(d,f){
return c.push(d)>G.cacheLength&&delete b[c.shift()],b[d]=f
},b)
},ac=pb(),Wb=pb(),bc=pb(),cc="\\[[\\x20\\t\\r\\n\\f]*((?:\\\\.|[-\\w]|[^\\x00-\\xa0])+)[\\x20\\t\\r\\n\\f]*(?:([*^$|!~]?=)[\\x20\\t\\r\\n\\f]*(?:(['\"])((?:\\\\.|[^\\\\])*?)\\3|("+
"(?:\\\\.|[-\\w]|[^\\x00-\\xa0])+".replace("w","w#")+")|)|)[\\x20\\t\\r\\n\\f]*\\]",qb=":((?:\\\\.|[-\\w]|[^\\x00-\\xa0])+)(?:\\((?:(['\"])((?:\\\\.|[^\\\\])*?)\\2|([^()[\\]]*|(?:(?:"+cc+")|[^:]|\\\\.)*|.*))\\)|)",Ma=/^[\x20\t\r\n\f]+|((?:^|[^\\])(?:\\.)*)[\x20\t\r\n\f]+$/g,Yc=/^[\x20\t\r\n\f]*,[\x20\t\r\n\f]*/,Zc=/^[\x20\t\r\n\f]*([\x20\t\r\n\f>+~])[\x20\t\r\n\f]*/,bd=RegExp(qb),Xc=/^(?:#([\w\-]+)|(\w+)|\.([\w\-]+))$/,lb=/[\x20\t\r\n\f]*[+~]/,cd=/h\d/i,dd=/input|select|textarea|button/i,ka=/\\(?!\\)/g,
Oa={
ID:/^#((?:\\.|[-\w]|[^\x00-\xa0])+)/,CLASS:/^\.((?:\\.|[-\w]|[^\x00-\xa0])+)/,NAME:/^\[name=['"]?((?:\\.|[-\w]|[^\x00-\xa0])+)['"]?\]/,TAG:RegExp("^("+"(?:\\\\.|[-\\w]|[^\\x00-\\xa0])+".replace("w","w*")+")"),ATTR:RegExp("^"+cc),PSEUDO:RegExp("^"+qb),POS:/:(even|odd|eq|gt|lt|nth|first|last)(?:\([\x20\t\r\n\f]*((?:-\d)?\d*)[\x20\t\r\n\f]*\)|)(?=[^-]|$)/i,CHILD:RegExp("^:(only|nth|first|last)-child(?:\\([\\x20\\t\\r\\n\\f]*(even|odd|(([+-]|)(\\d*)n|)[\\x20\\t\\r\\n\\f]*(?:([+-]|)[\\x20\\t\\r\\n\\f]*(\\d+)|))[\\x20\\t\\r\\n\\f]*\\)|)",
"i"),needsContext:RegExp("^[\\x20\\t\\r\\n\\f]*[>+~]|:(even|odd|eq|gt|lt|nth|first|last)(?:\\([\\x20\\t\\r\\n\\f]*((?:-\\d)?\\d*)[\\x20\\t\\r\\n\\f]*\\)|)(?=[^-]|$)","i")
},da=function(b){
var c=X.createElement("div");
try{
return b(c)
}catch(d){
return!1
}finally{

}
},ed=da(function(b){
return b.appendChild(X.createComment("")),!b.getElementsByTagName("*").length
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
b.id=N+0;
b.innerHTML="<a name='"+N+"'></a><div name='"+N+"'></div>";
V.insertBefore(b,V.firstChild);
var c=X.getElementsByName&&
X.getElementsByName(N).length===2+X.getElementsByName(N+0).length;
return nb=!X.getElementById(N),V.removeChild(b),c
});
try{
qa.call(V.childNodes,0)[0].nodeType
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
cacheLength:50,createPseudo:Y,match:Oa,attrHandle:fd?{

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
for(var f,e=[],l=0;
f=d[l];
l++)1===f.nodeType&&e.push(f);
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
var c,g;
c=b.parentNode;
if(1===d&&0===f)return!0;
if(c){
g=0;
for(c=c.firstChild;
c&&!(1===c.nodeType&&(g++,b===c));
c=c.nextSibling);

}return g-=f,g===d||0===g%d&&0<=g/d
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
var d,f=G.pseudos[b]||G.setFilters[b.toLowerCase()]||F.error("unsupported pseudo: "+b);
return f[N]?f(c):1<f.length?(d=[b,b,"",c],G.setFilters.hasOwnProperty(b.toLowerCase())?Y(function(b,d){
for(var v,e=f(b,c),l=e.length;
l--;
)v=Yb.call(b,e[l]),b[v]=!(d[v]=e[l])
}):function(b){
return f(b,0,d)
}):f
}
},pseudos:{
not:Y(function(b){
var c=[],d=[],f=mb(b.replace(Ma,"$1"));

return f[N]?Y(function(b,c,g,d){
d=f(b,null,d,[]);
for(var v=b.length;
v--;
)if(g=d[v])b[v]=!(c[v]=g)
}):function(b,v,e){
return c[0]=b,f(c,null,e,d),!d.pop()
}
}),has:Y(function(b){
return function(c){
return 0<F(b,c).length
}
}),contains:Y(function(b){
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
ob=V.compareDocumentPosition?function(b,c){
return b===c?(ya=!0,0):(!b.compareDocumentPosition||!c.compareDocumentPosition?b.compareDocumentPosition:b.compareDocumentPosition(c)&4)?-1:1
}:function(b,c){
if(b===c)return ya=
!0,0;
if(b.sourceIndex&&c.sourceIndex)return b.sourceIndex-c.sourceIndex;
var d,f,e=[],l=[];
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
)l.unshift(m),m=m.parentNode;
d=e.length;
f=l.length;
for(m=0;
m<d&&m<f;
m++)if(e[m]!==l[m])return Na(e[m],l[m]);
return m===d?Na(b,l[m],-1):Na(e[m],c,1)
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
var d,f=[],e=[],l=bc[N][b];
if(!l){
c||(c=Pa(b));
for(d=c.length;
d--;
)l=kb(c[d]),l[N]?f.push(l):e.push(l);
var m=0<f.length,j=0<e.length,q=function(b,c,d,g,v){
var l,x,s=[],t=0,r="0",n=b&&[],z=null!=v,A=Ra,u=b||j&&G.find.TAG("*",v&&c.parentNode||c),C=xa+=null==A?1:Math.E;
for(z&&(Ra=c!==X&&c,gb=q.el);
null!=(v=u[r]);
r++){
if(j&&v){
for(l=0;
x=e[l];
l++)if(x(v,c,d)){
g.push(v);
break
}z&&(xa=C,gb=
++q.el)
}m&&((v=!x&&v)&&t--,b&&n.push(v))
}t+=r;
if(m&&r!==t){
for(l=0;
x=f[l];
l++)x(n,s,c,d);
if(b){
if(0<t)for(;
r--;
)!n[r]&&!s[r]&&(s[r]=ad.call(g));
s=Qa(s)
}pa.apply(g,s);
z&&!b&&0<s.length&&1<t+f.length&&F.uniqueSort(g)
}return z&&(xa=C,Ra=A),n
};
d=(q.el=0,m?Y(q):q);
l=bc(b,d)
}return l
};
if(X.querySelectorAll){
var dc,id=fb,jd=/'|\\/g,kd=/\=[\x20\t\r\n\f]*([^'"\]]*)[\x20\t\r\n\f]*\]/g,Z=[":focus"],Ta=[":active",":focus"],Ua=V.matchesSelector||V.mozMatchesSelector||V.webkitMatchesSelector||V.oMatchesSelector||
V.msMatchesSelector;
da(function(b){
b.innerHTML="<select><option selected=''></option></select>";
b.querySelectorAll("[selected]").length||Z.push("\\[[\\x20\\t\\r\\n\\f]*(?:checked|disabled|ismap|multiple|readonly|selected|value)");
b.querySelectorAll(":checked").length||Z.push(":checked")
});
da(function(b){
b.innerHTML="<p test=''></p>";
b.querySelectorAll("[test^='']").length&&Z.push("[*^$]=[\\x20\\t\\r\\n\\f]*(?:\"\"|'')");
b.innerHTML="<input type='hidden'/>";
b.querySelectorAll(":enabled").length||Z.push(":enabled",
":disabled")
});
Z=RegExp(Z.join("|"));
fb=function(b,c,d,f,e){
if(!f&&!e&&(!Z||!Z.test(b))){
var l,j,q=!0,t=N;
j=c;
l=9===c.nodeType&&b;
if(1===c.nodeType&&"object"!==c.nodeName.toLowerCase()){
l=Pa(b);
(q=c.getAttribute("id"))?t=q.replace(jd,"\\$&"):c.setAttribute("id",t);
t="[id='"+t+"'] ";
for(j=l.length;
j--;
)l[j]=t+l[j].join("");
j=lb.test(b)&&c.parentNode||c;
l=l.join(",")
}if(l)try{
return pa.apply(d,qa.call(j.querySelectorAll(l),0)),d
}catch(r){

}finally{
q||c.removeAttribute("id")
}
}return id(b,c,d,f,e)
};
Ua&&
(da(function(b){
dc=Ua.call(b,"div");
try{
Ua.call(b,"[test!='']:sizzle"),Ta.push("!=",qb)
}catch(c){

}
}),Ta=RegExp(Ta.join("|")),F.matchesSelector=function(b,c){
c=c.replace(kd,"='$1']");
if(!La(b)&&!Ta.test(c)&&(!Z||!Z.test(c)))try{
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
var c,d,e,l,j,m,q=this;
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
c++)if(e=m.length,f.find(b,this[c],m),0<c)for(l=e;
l<m.length;
l++)for(j=
0;
j<e;
j++)if(m[j]===m[l]){
m.splice(l--,1);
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
return this.pushStack(r(this,b,!1),"not",b)
},filter:function(b){
return this.pushStack(r(this,b,!0),"filter",b)
},is:function(b){
return!!b&&("string"==typeof b?ec.test(b)?0<=f(b,this.context).index(this[0]):0<f.filter(b,this).length:0<this.filter(b).length)
},closest:function(b,c){
for(var d,e=0,l=this.length,
j=[],m=ec.test(b)||"string"!=typeof b?f(b,c||this.context):0;
e<l;
e++)for(d=this[e];
d&&d.ownerDocument&&d!==c&&11!==d.nodeType;
){
if(m?-1<m.index(d):f.find.matchesSelector(d,b)){
j.push(d);
break
}d=d.parentNode
}return j=1<j.length?f.unique(j):j,this.pushStack(j,"closest",b)
},index:function(b){
return b?"string"==typeof b?f.inArray(this[0],f(b)):f.inArray(b.jquery?b[0]:b,this):this[0]&&this[0].parentNode?this.prevAll().length:-1
},add:function(b,c){
var d="string"==typeof b?f(b,c):f.makeArray(b&&b.nodeType?
[b]:b),e=f.merge(this.get(),d);
return this.pushStack(u(d[0])||u(e[0])?e:f.unique(e))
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
return B(b,"nextSibling")
},prev:function(b){
return B(b,"previousSibling")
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
(e=d),e&&"string"==typeof e&&(l=f.filter(e,l)),l=1<this.length&&!nd[b]?f.unique(l):l,1<this.length&&md.test(b)&&(l=l.reverse()),this.pushStack(l,b,aa.call(arguments).join(","))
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
}>\s*$/g,U={
option:[1,"<select multiple='multiple'>","</select>"],legend:[1,"<fieldset>","</fieldset>"],thead:[1,"<table>","</table>"],tr:[2,"<table><tbody>","</tbody></table>"],td:[3,"<table><tbody><tr>","</tr></tbody></table>"],col:[2,"<table><tbody></tbody><colgroup>","</colgroup></table>"],area:[1,"<map>","</map>"],_default:[0,"",""]
},ic=z(D),tb=ic.appendChild(D.createElement("div"));
U.optgroup=
U.option;
U.tbody=U.tfoot=U.colgroup=U.caption=U.thead;
U.th=U.td;
f.support.htmlSerialize||(U._default=[1,"X<div>","</div>"]);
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
if(!u(this[0]))return this.domManip(arguments,!1,function(b){
this.parentNode.insertBefore(b,this)
});
if(arguments.length){
var b=f.clean(arguments);
return this.pushStack(f.merge(b,
this),"before",this.selector)
}
},after:function(){
if(!u(this[0]))return this.domManip(arguments,!1,function(b){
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
!U[(gc.exec(b)||["",""])[1].toLowerCase()]){
b=b.replace(fc,"<$1></$2>");
try{
for(;
e<l;
e++)d=this[e]||{

},1===d.nodeType&&(f.cleanData(d.getElementsByTagName("*")),d.innerHTML=b);
d=0
}catch(v){

}
}d&&this.empty().append(b)
},null,b,arguments.length)
},replaceWith:function(b){
return u(this[0])?this.length?this.pushStack(f(f.isFunction(b)?b():b),"replaceWith",b):this:f.isFunction(b)?this.each(function(c){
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
var l,j,q,m=0,t=b[0],r=[],n=this.length;
if(!f.support.checkClone&&1<n&&"string"==typeof t&&hc.test(t))return this.each(function(){
f(this).domManip(b,d,e)
});
if(f.isFunction(t))return this.each(function(l){
var j=f(this);
b[0]=t.call(this,l,d?j.html():c);
j.domManip(b,d,e)
});
if(this[0]){
l=f.buildFragment(b,this,r);
q=l.fragment;

j=q.firstChild;
1===q.childNodes.length&&(q=j);
if(j){
d=d&&f.nodeName(j,"tr");
for(l=l.cacheable||n-1;
m<n;
m++)e.call(d&&f.nodeName(this[m],"table")?this[m].getElementsByTagName("tbody")[0]||this[m].appendChild(this[m].ownerDocument.createElement("tbody")):this[m],m===l?q:f.clone(q,!0,!0))
}q=j=null;
r.length&&f.each(r,function(b,c){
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
var l,j,q,m=b[0];
return d=d||D,d=!d.nodeType&&d[0]||d,d=d.ownerDocument||d,1===b.length&&"string"==typeof m&&512>m.length&&d===D&&"<"===m.charAt(0)&&!sd.test(m)&&(f.support.checkClone||!hc.test(m))&&(f.support.html5Clone||!sb.test(m))&&(j=!0,l=f.fragments[m],q=l!==c),l||(l=d.createDocumentFragment(),f.clean(b,d,l,e),j&&(f.fragments[m]=q&&l)),{
fragment:l,cacheable:j
}
};
f.fragments={

};
f.each({
appendTo:"append",
prependTo:"prepend",insertBefore:"before",insertAfter:"after",replaceAll:"replaceWith"
},function(b,c){
f.fn[b]=function(d){
var e,l=0,j=[];
d=f(d);
var m=d.length;
e=1===this.length&&this[0].parentNode;
if((null==e||e&&11===e.nodeType&&1===e.childNodes.length)&&1===m)return d[c](this[0]),this;
for(;
l<m;
l++)e=(0<l?this.clone(!0):this).get(),f(d[l])[c](e),j=j.concat(e);
return this.pushStack(j,b,d.selector)
}
});
f.extend({
clone:function(b,c,d){
var e,j,s,m;
f.support.html5Clone||f.isXMLDoc(b)||!sb.test("<"+b.nodeName+
">")?m=b.cloneNode(!0):(tb.innerHTML=b.outerHTML,tb.removeChild(m=tb.firstChild));
if((!f.support.noCloneEvent||!f.support.noCloneChecked)&&(1===b.nodeType||11===b.nodeType)&&!f.isXMLDoc(b)){
l(b,m);
e=q(b);
j=q(m);
for(s=0;
e[s];
++s)j[s]&&l(e[s],j[s])
}if(c&&(C(b,m),d)){
e=q(b);
j=q(m);
for(s=0;
e[s];
++s)C(e[s],j[s])
}return m
},clean:function(b,c,d,e){
var l,j,m,q,r,n,A,u=c===D&&ic,C=[];
if(!c||"undefined"==typeof c.createDocumentFragment)c=D;
for(l=0;
null!=(m=b[l]);
l++)if("number"==typeof m&&(m+=""),m){
if("string"==
typeof m)if(qd.test(m)){
u=u||z(c);
n=c.createElement("div");
u.appendChild(n);
m=m.replace(fc,"<$1></$2>");
j=(gc.exec(m)||["",""])[1].toLowerCase();
q=U[j]||U._default;
r=q[0];
for(n.innerHTML=q[1]+m+q[2];
r--;
)n=n.lastChild;
if(!f.support.tbody){
r=pd.test(m);
q="table"===j&&!r?n.firstChild&&n.firstChild.childNodes:"<table>"===q[1]&&!r?n.childNodes:[];
for(j=q.length-1;
0<=j;
--j)f.nodeName(q[j],"tbody")&&!q[j].childNodes.length&&q[j].parentNode.removeChild(q[j])
}!f.support.leadingWhitespace&&rb.test(m)&&n.insertBefore(c.createTextNode(rb.exec(m)[0]),
n.firstChild);
m=n.childNodes;
n.parentNode.removeChild(n)
}else m=c.createTextNode(m);
m.nodeType?C.push(m):f.merge(C,m)
}n&&(m=n=u=null);
if(!f.support.appendChecked)for(l=0;
null!=(m=C[l]);
l++)f.nodeName(m,"input")?t(m):"undefined"!=typeof m.getElementsByTagName&&f.grep(m.getElementsByTagName("input"),t);
if(d){
b=function(b){
if(!b.type||td.test(b.type))return e?e.push(b.parentNode?b.parentNode.removeChild(b):b):d.appendChild(b)
};
for(l=0;
null!=(m=C[l]);
l++)if(!f.nodeName(m,"script")||!b(m))d.appendChild(m),
"undefined"!=typeof m.getElementsByTagName&&(A=f.grep(f.merge([],m.getElementsByTagName("script")),b),C.splice.apply(C,[l+1,0].concat(A)),l+=A.length)
}return C
},cleanData:function(b,c){
for(var d,e,l,j,m=0,q=f.expando,t=f.cache,r=f.support.deleteExpando,n=f.event.special;
null!=(l=b[m]);
m++)if(c||f.acceptData(l))if(d=(e=l[q])&&t[e]){
if(d.events)for(j in d.events)n[j]?f.event.remove(l,j):f.removeEvent(l,j,d.handle);
t[e]&&(delete t[e],r?delete l[q]:l.removeAttribute?l.removeAttribute(q):l[q]=null,f.deletedIds.push(e))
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
var Q,ma,na,ub=/alpha\([^)]*\)/i,vd=/opacity=([^)]*)/,wd=/^(top|right|bottom|left)$/,xd=/^(none|table(?!-c[ea]).+)/,jc=/^margin/,wc=RegExp("^("+Fa+")(.*)$","i"),za=RegExp("^("+Fa+")(?!px)[a-z%]+$","i"),yd=RegExp("^([-+])=("+Fa+")","i"),Za={

},zd={
position:"absolute",
visibility:"hidden",display:"block"
},kc={
letterSpacing:0,fontWeight:400
},fa=["Top","Right","Bottom","Left"],zb=["Webkit","O","Moz","ms"],Ad=f.fn.toggle;
f.fn.extend({
css:function(b,d){
return f.access(this,function(b,d,g){
return g!==c?f.style(b,d,g):f.css(b,d)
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
},style:function(b,d,e,l){
if(b&&!(3===b.nodeType||8===b.nodeType||!b.style)){
var j,q,m,t=f.camelCase(d),r=b.style;
d=f.cssProps[t]||(f.cssProps[t]=A(r,t));
m=f.cssHooks[d]||f.cssHooks[t];
if(e===c)return m&&"get"in m&&(j=m.get(b,
!1,l))!==c?j:r[d];
q=typeof e;
"string"===q&&(j=yd.exec(e))&&(e=(j[1]+1)*j[2]+parseFloat(f.css(b,d)),q="number");
if(!(null==e||"number"===q&&isNaN(e)))if("number"===q&&!f.cssNumber[t]&&(e+="px"),!m||!("set"in m)||(e=m.set(b,e,l))!==c)try{
r[d]=e
}catch(n){

}
}
},css:function(b,d,e,l){
var j,q,m,t=f.camelCase(d);
return d=f.cssProps[t]||(f.cssProps[t]=A(b.style,t)),m=f.cssHooks[d]||f.cssHooks[t],m&&"get"in m&&(j=m.get(b,!0,l)),j===c&&(j=Q(b,d)),"normal"===j&&d in kc&&(j=kc[d]),e||l!==c?(q=parseFloat(j),e||
f.isNumeric(q)?q||0:j):j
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
var e,l,j,q,m=b.getComputedStyle(c,null),t=c.style;
return m&&(e=m[d],""===e&&!f.contains(c.ownerDocument,c)&&(e=f.style(c,d)),za.test(e)&&jc.test(d)&&(l=t.width,j=t.minWidth,q=t.maxWidth,t.minWidth=t.maxWidth=t.width=e,e=m.width,t.width=l,t.minWidth=j,t.maxWidth=q)),e
}:D.documentElement.currentStyle&&(Q=function(b,
c){
var d,f,e=b.currentStyle&&b.currentStyle[c],l=b.style;
return null==e&&l&&l[c]&&(e=l[c]),za.test(e)&&!wd.test(c)&&(d=l.left,f=b.runtimeStyle&&b.runtimeStyle.left,f&&(b.runtimeStyle.left=b.currentStyle.left),l.left="fontSize"===c?"1em":e,e=l.pixelLeft+"px",l.left=d,f&&(b.runtimeStyle.left=f)),""===e?"auto":e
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
var d=b.style,e=b.currentStyle,l=f.isNumeric(c)?"alpha(opacity="+100*c+")":"",j=e&&e.filter||d.filter||"";
d.zoom=1;
if(!(1<=c&&""===f.trim(j.replace(ub,""))&&d.removeAttribute&&(d.removeAttribute("filter"),e&&!e.filter)))d.filter=
ub.test(j)?j.replace(ub,l):j+" "+l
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
d++)e[b+fa[d]+c]=f[d]||f[d-2]||f[0];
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
var e,l=[],j=function(b,c){
c=f.isFunction(c)?c():null==c?"":c;
l[l.length]=encodeURIComponent(b)+"="+encodeURIComponent(c)
};
d===c&&(d=f.ajaxSettings&&f.ajaxSettings.traditional);
if(f.isArray(b)||b.jquery&&!f.isPlainObject(b))f.each(b,function(){
j(this.name,this.value)
});
else for(e in b)P(e,b[e],d,j);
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
var l,j,q,m=this,t=b.indexOf(" ");
return 0<=t&&(l=b.slice(t,b.length),b=b.slice(0,t)),f.isFunction(d)?(e=d,d=c):d&&"object"==typeof d&&(j="POST"),f.ajax({
url:b,type:j,dataType:"html",
data:d,complete:function(b,c){
e&&m.each(e,q||[b.responseText,c,b])
}
}).done(function(b){
q=arguments;
m.html(l?f("<div>").append(b.replace(Id,"")).find(l):b)
}),this
};
f.each("ajaxStart ajaxStop ajaxComplete ajaxError ajaxSuccess ajaxSend".split(" "),function(b,c){
f.fn[c]=function(b){
return this.on(c,b)
}
});
f.each(["get","post"],function(b,d){
f[d]=function(b,e,l,j){
return f.isFunction(e)&&(j=j||l,l=e,e=c),f.ajax({
type:d,url:b,data:e,success:l,dataType:j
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
function e(b,d,g,q){
var v,r,s,x,z,E=d;
if(2!==F){
F=2;
t&&clearTimeout(t);
m=c;
j=q||"";
H.readyState=0<b?4:0;
if(g){
x=A;
q=H;
var L,R,ba,K,I=x.contents,G=x.dataTypes,P=x.responseFields;
for(R in P)R in g&&(q[P[R]]=g[R]);
for(;
"*"===G[0];
)G.shift(),
L===c&&(L=x.mimeType||q.getResponseHeader("content-type"));
if(L)for(R in I)if(I[R]&&I[R].test(L)){
G.unshift(R);
break
}if(G[0]in g)ba=G[0];
else{
for(R in g){
if(!G[0]||x.converters[R+" "+G[0]]){
ba=R;
break
}K||(K=R)
}ba=ba||K
}x=g=ba?(ba!==G[0]&&G.unshift(ba),g[ba]):void 0
}if(200<=b&&300>b||304===b)if(A.ifModified&&(z=H.getResponseHeader("Last-Modified"),z&&(f.lastModified[l]=z),z=H.getResponseHeader("Etag"),z&&(f.etag[l]=z)),304===b)E="notmodified",v=!0;
else{
var J;
a:{
v=A;
r=x;
var N,E=v.dataTypes.slice();

g=E[0];
L={

};
R=0;
v.dataFilter&&(r=v.dataFilter(r,v.dataType));
if(E[1])for(J in v.converters)L[J.toLowerCase()]=v.converters[J];
for(;
s=E[++R];
)if("*"!==s){
if("*"!==g&&g!==s){
J=L[g+" "+s]||L["* "+s];
if(!J)for(N in L)if(z=N.split(" "),z[1]===s&&(J=L[g+" "+z[0]]||L["* "+z[0]])){
!0===J?J=L[N]:!0!==L[N]&&(s=z[0],E.splice(R--,0,s));
break
}if(!0!==J)if(J&&v["throws"])r=J(r);
else try{
r=J(r)
}catch(O){
J={
state:"parsererror",error:J?O:"No conversion from "+g+" to "+s
};
break a
}
}g=s
}J={
state:"success",data:r
}
}v=
J;
E=v.state;
r=v.data;
s=v.error;
v=!s
}else if(s=E,!E||b)E="error",0>b&&(b=0);
H.status=b;
H.statusText=(d||E)+"";
v?B.resolveWith(u,[r,E,H]):B.rejectWith(u,[H,E,s]);
H.statusCode(D);
D=c;
n&&C.trigger("ajax"+(v?"Success":"Error"),[H,A,v?r:s]);
M.fireWith(u,[H,E]);
n&&(C.trigger("ajaxComplete",[H,A]),--f.active||f.event.trigger("ajaxStop"))
}
}"object"==typeof b&&(d=b,b=c);
d=d||{

};
var l,j,q,m,t,r,n,z,A=f.ajaxSetup({

},d),u=A.context||A,C=u!==A&&(u.nodeType||u instanceof f)?f(u):f.event,B=f.Deferred(),M=f.Callbacks("once memory"),
D=A.statusCode||{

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
d=Fd.exec(j);
)q[d[1].toLowerCase()]=d[2];
d=q[b.toLowerCase()]
}return d===c?null:d
},overrideMimeType:function(b){
return F||(A.mimeType=b),this
},abort:function(b){
return b=b||K,m&&m.abort(b),e(0,b),this
}
};
B.promise(H);
H.success=H.done;

H.error=H.fail;
H.complete=M.add;
H.statusCode=function(b){
if(b){
var c;
if(2>F)for(c in b)D[c]=[D[c],b[c]];
else c=b[H.status],H.always(c)
}return this
};
A.url=((b||A.url)+"").replace(Ed,"").replace(Hd,ra[1]+"//");
A.dataTypes=f.trim(A.dataType||"*").toLowerCase().split(ga);
null==A.crossDomain&&(r=nc.exec(A.url.toLowerCase())||!1,A.crossDomain=r&&r.join(":")+(r[3]?"":"http:"===r[1]?80:443)!==ra.join(":")+(ra[3]?"":"http:"===ra[1]?80:443));
A.data&&A.processData&&"string"!=typeof A.data&&(A.data=f.param(A.data,
A.traditional));
oa($a,A,d,H);
if(2===F)return H;
n=A.global;
A.type=A.type.toUpperCase();
A.hasContent=!Gd.test(A.type);
n&&0===f.active++&&f.event.trigger("ajaxStart");
if(!A.hasContent&&(A.data&&(A.url+=(mc.test(A.url)?"&":"?")+A.data,delete A.data),l=A.url,!1===A.cache)){
r=f.now();
var I=A.url.replace(Jd,"$1_="+r);
A.url=I+(I===A.url?(mc.test(A.url)?"&":"?")+"_="+r:"")
}(A.data&&A.hasContent&&!1!==A.contentType||d.contentType)&&H.setRequestHeader("Content-Type",A.contentType);
A.ifModified&&(l=l||A.url,
f.lastModified[l]&&H.setRequestHeader("If-Modified-Since",f.lastModified[l]),f.etag[l]&&H.setRequestHeader("If-None-Match",f.etag[l]));
H.setRequestHeader("Accept",A.dataTypes[0]&&A.accepts[A.dataTypes[0]]?A.accepts[A.dataTypes[0]]+("*"!==A.dataTypes[0]?", "+qc+";
 q=0.01":""):A.accepts["*"]);
for(z in A.headers)H.setRequestHeader(z,A.headers[z]);
if(!A.beforeSend||!1!==A.beforeSend.call(u,H,A)&&2!==F){
K="abort";
for(z in{
success:1,error:1,complete:1
})H[z](A[z]);
if(m=oa(pc,A,d,H)){
H.readyState=1;
n&&C.trigger("ajaxSend",
[H,A]);
A.async&&0<A.timeout&&(t=setTimeout(function(){
H.abort("timeout")
},A.timeout));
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
f.ajaxPrefilter("json jsonp",function(d,g,e){
var l,j,q,m=d.data,t=d.url,r=!1!==d.jsonp,n=r&&Wa.test(t),
A=r&&!n&&"string"==typeof m&&!(d.contentType||"").indexOf("application/x-www-form-urlencoded")&&Wa.test(m);
if("jsonp"===d.dataTypes[0]||n||A)return l=d.jsonpCallback=f.isFunction(d.jsonpCallback)?d.jsonpCallback():d.jsonpCallback,j=b[l],n?d.url=t.replace(Wa,"$1"+l):A?d.data=m.replace(Wa,"$1"+l):r&&(d.url+=(Kd.test(t)?"&":"?")+d.jsonp+"="+l),d.converters["script json"]=function(){
return q||f.error(l+" was not called"),q[0]
},d.dataTypes[0]="json",b[l]=function(){
q=arguments
},e.always(function(){
b[l]=
j;
d[l]&&(d.jsonpCallback=g.jsonpCallback,rc.push(l));
q&&f.isFunction(j)&&j(q[0]);
q=j=c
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
D.head||D.getElementsByTagName("head")[0]||D.documentElement;
return{
send:function(e,l){
d=D.createElement("script");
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
var g;
return{
send:function(e,l){
var j,q,m=d.xhr();
d.username?m.open(d.type,d.url,d.async,d.username,d.password):m.open(d.type,d.url,d.async);
if(d.xhrFields)for(q in d.xhrFields)m[q]=
d.xhrFields[q];
d.mimeType&&m.overrideMimeType&&m.overrideMimeType(d.mimeType);
!d.crossDomain&&!e["X-Requested-With"]&&(e["X-Requested-With"]="XMLHttpRequest");
try{
for(q in e)m.setRequestHeader(q,e[q])
}catch(t){

}m.send(d.hasContent&&d.data||null);
g=function(b,e){
var q,t,r,n,s;
try{
if(g&&(e||4===m.readyState))if(g=c,j&&(m.onreadystatechange=f.noop,vb&&delete sa[j]),e)4!==m.readyState&&m.abort();
else{
q=m.status;
r=m.getAllResponseHeaders();
n={

};
(s=m.responseXML)&&s.documentElement&&(n.xml=s);
try{
n.text=
m.responseText
}catch(x){

}try{
t=m.statusText
}catch(A){
t=""
}!q&&d.isLocal&&!d.crossDomain?q=n.text?200:404:1223===q&&(q=204)
}
}catch(z){
e||l(-1,z)
}n&&l(q,t,n,r)
};
d.async?4===m.readyState?setTimeout(g,0):(j=++Md,vb&&(sa||(sa={

},f(b).unload(vb)),sa[j]=g),m.onreadystatechange=g):g()
},abort:function(){
g&&g(0,1)
}
}
}
});
var Ba,Xa,Nd=/^(?:toggle|show|hide)$/,Od=RegExp("^(?:([-+])=|)("+Fa+")([a-z%]*)$","i"),Pd=/queueHooks$/,Ca=[function(b,c,d){
var e,l,j,q,t,r,n=this,A=b.style,z={

},u=[],C=b.nodeType&&M(b);
d.queue||
(t=f._queueHooks(b,"fx"),null==t.unqueued&&(t.unqueued=0,r=t.empty.fire,t.empty.fire=function(){
t.unqueued||r()
}),t.unqueued++,n.always(function(){
n.always(function(){
t.unqueued--;
f.queue(b,"fx").length||t.empty.fire()
})
}));
1===b.nodeType&&("height"in c||"width"in c)&&(d.overflow=[A.overflow,A.overflowX,A.overflowY],"inline"===f.css(b,"display")&&"none"===f.css(b,"float")&&(!f.support.inlineBlockNeedsLayout||"inline"===J(b.nodeName)?A.display="inline-block":A.zoom=1));
d.overflow&&(A.overflow="hidden",
f.support.shrinkWrapBlocks||n.done(function(){
A.overflow=d.overflow[0];
A.overflowX=d.overflow[1];
A.overflowY=d.overflow[2]
}));
for(e in c)l=c[e],Nd.exec(l)&&(delete c[e],l!==(C?"hide":"show")&&u.push(e));
if(l=u.length){
j=f._data(b,"fxshow")||f._data(b,"fxshow",{

});
C?f(b).show():n.done(function(){
f(b).hide()
});
n.done(function(){
var c;
f.removeData(b,"fxshow",!0);
for(c in z)f.style(b,c,z[c])
});
for(e=0;
e<l;
e++)c=u[e],q=n.createTween(c,C?j[c]:0),z[c]=j[c]||f.style(b,c),c in j||(j[c]=q.start,C&&(q.end=q.start,
q.start="width"===c||"height"===c?1:0))
}
}],ua={
"*":[function(b,c){
var d,e,l=this.createTween(b,c),j=Od.exec(c),q=l.cur(),t=+q||0,r=1,n=20;
if(j){
d=+j[2];
e=j[3]||(f.cssNumber[b]?"":"px");
if("px"!==e&&t){
t=f.css(l.elem,b,!0)||d||1;
do r=r||".5",t/=r,f.style(l.elem,b,t+e);
while(r!==(r=l.cur()/q)&&1!==r&&--n)
}l.unit=e;
l.start=t;
l.end=j[1]?t+(j[1]+1)*d:d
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
f.Tween=S;
S.prototype={
constructor:S,init:function(b,c,d,e,l,j){
this.elem=b;
this.prop=d;
this.easing=l||"swing";
this.options=c;
this.start=this.now=this.cur();
this.end=e;
this.unit=j||(f.cssNumber[d]?"":"px")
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
f.fn[c]=function(e,l,j){
return null==e||"boolean"==typeof e||!b&&f.isFunction(e)&&f.isFunction(l)?d.apply(this,arguments):this.animate(Da(c,!0),e,l,j)
}
});
f.fn.extend({
fadeTo:function(b,c,d,f){
return this.filter(M).css("opacity",
0).show().end().animate({
opacity:c
},b,d,f)
},animate:function(b,c,d,e){
var l=f.isEmptyObject(b),j=f.speed(c,d,e);
c=function(){
var c=Cb(this,f.extend({

},b),j);
l&&c.stop(!0)
};
return l||!1===j.queue?this.each(c):this.queue(j.queue,c)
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
var d,e,l,j,q,m,t,r={
top:0,left:0
},n=this[0],A=n&&n.ownerDocument;
if(A)return(e=A.body)===n?f.offset.bodyOffset(n):(d=A.documentElement,f.contains(d,n)?("undefined"!=typeof n.getBoundingClientRect&&(r=n.getBoundingClientRect()),l=Db(A),j=d.clientTop||e.clientTop||0,q=d.clientLeft||e.clientLeft||0,m=l.pageYOffset||d.scrollTop,t=l.pageXOffset||d.scrollLeft,{
top:r.top+m-j,left:r.left+t-q
}):r)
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
var l=f(b),j=l.offset(),q=f.css(b,"top"),t=f.css(b,"left"),r={

},n={

},A,z;
("absolute"===e||"fixed"===e)&&-1<f.inArray("auto",[q,t])?(n=l.position(),A=n.top,z=n.left):(A=parseFloat(q)||0,z=parseFloat(t)||0);
f.isFunction(c)&&(c=c.call(b,d,j));
null!=
c.top&&(r.top=c.top-j.top+A);
null!=c.left&&(r.left=c.left-j.left+z);
"using"in c?c.using.call(b,r):l.css(r)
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
return f.access(this,function(b,l,j){
var q=Db(b);
if(j===c)return q?d in q?q[d]:q.document.documentElement[l]:b[l];
q?q.scrollTo(e?f(q).scrollLeft():j,e?j:f(q).scrollTop()):b[l]=j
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
f.fn[l]=function(l,j){
var q=arguments.length&&(e||"boolean"!=typeof l),t=e||(!0===l||!0===j?"margin":"border");
return f.access(this,function(d,e,l){
var g;
return f.isWindow(d)?d.document.documentElement["client"+b]:9===d.nodeType?(g=d.documentElement,Math.max(d.body["scroll"+b],g["scroll"+b],d.body["offset"+b],g["offset"+b],g["client"+b])):l===c?f.css(d,e,l,t):f.style(d,e,l,t)
},d,q?l:c,q,null)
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
var c,d=this.settings.flashMediaElement,e,j={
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
for(e in j)b=document.createElement("param"),b.setAttribute("name",e),b.setAttribute("value",j[e]),n.appendChild(b);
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
for(e in j)c.setAttribute(e,j[e]);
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
for(var j in d)if(e>=d[j].start&&e<=
d[j].end){
b=j;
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
d,e,j=0,n=c.length;
j<n;
j++)if(e=c[j].e,c[j].m.length&&"object"===typeof c[j].m)for(var u=0,B=c[j].m.length;
u<B;
u++)if(d=c[j].m[u],""!==b.canPlayType(d)){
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
}catch(r){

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
var e=b[c],j=e.match(/\.([^\.]*)$/)[1];

if(j&&this.codecs[j])return e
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
}catch(j){
e=!0
}
}else d=!1,e=!0;
if(d){
var n="undefined"===typeof c.createGain?c.createGainNode():c.createGain();
n.gain.value=1;
n.connect(c.destination)
}var u=function(){
this._volume=1;
this._muted=!1;
this.usingWebAudio=d;
this.noAudio=e;
this._howls=[]
};
u.prototype={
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
var B=new u,u=null;
if(!e)var u=new Audio,r={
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
var z=function(b){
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
B._howls.push(this);
this.load()
};
z.prototype={
load:function(){
var d=this,j=null;
if(!e){
for(var t=0;
t<d._urls.length;
t++){
var n,z;
if(d._format)n=d._format;
else if(z=d._urls[t].toLowerCase().split("?")[0],n=
(n=z.match(/.+\.([^?]+)(\?|$)/))&&2<=n.length?n:z.match(/data\:audio\/([^?]+);
/))n=n[1];
else{
d.on("loaderror");
return
}if(r[n]){
j=d._urls[t];
break
}
}if(j){
d._src=j;
if(d._webAudio){
var u=j;
if(u in b)d._duration=b[u].duration,C(d);
else{
var E=new XMLHttpRequest;
E.open("GET",u,!0);
E.responseType="arraybuffer";
E.onload=function(){
c.decodeAudioData(E.response,function(c){
c&&(b[u]=c,C(d,c))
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
K.src=j;
K._pos=0;
K.preload="auto";
K.volume=B._muted?0:d._volume*B.volume();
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
},play:function(d,e){
var j=this;
"function"===typeof d&&(e=d);
if(!d||"function"===typeof d)d="_default";
if(!j._loaded)return j.on("load",function(){
j.play(d,e)
}),j;
if(!j._sprite[d])return"function"===typeof e&&e(),j;
j._inactiveNode(function(r){
r._sprite=d;
var n=0<r._pos?r._pos:j._sprite[d][0]/1E3,z=j._sprite[d][1]/1E3-r._pos,u=!(!j._loop&&!j._sprite[d][2]),C="string"===typeof e?e:
Math.round(Date.now()*Math.random())+"",K,J={
id:C,sprite:d,loop:u
};
K=setTimeout(function(){
!j._webAudio&&u&&j.stop(J.id,J.timer).play(d,J.id);
j._webAudio&&!u&&(j._nodeById(J.id).paused=!0,j._nodeById(J.id)._pos=0);
!j._webAudio&&!u&&j.stop(J.id,J.timer);
j.on("end",C)
},1E3*z);
j._onendTimer.push(K);
J.timer=j._onendTimer[j._onendTimer.length-1];
if(j._webAudio){
K=j._sprite[d][0]/1E3;
var P=j._sprite[d][1]/1E3;
r.id=C;
r.paused=!1;
K=[u,K,P];
P=j._nodeById(C);
P.bufferSource=c.createBufferSource();
P.bufferSource.buffer=
b[j._src];
P.bufferSource.connect(P.panner);
P.bufferSource.loop=K[0];
K[0]&&(P.bufferSource.loopStart=K[1],P.bufferSource.loopEnd=K[1]+K[2]);
P.bufferSource.playbackRate.value=j._rate;
j._playStart=c.currentTime;
r.gain.value=j._volume;
"undefined"===typeof r.bufferSource.start?r.bufferSource.noteGrainOn(0,n,z):r.bufferSource.start(0,n,z)
}else if(4===r.readyState)r.id=C,r.currentTime=n,r.muted=B._muted,r.volume=j._volume*B.volume(),setTimeout(function(){
r.play()
},0);
else{
j._clearEndTimer(K);
var Aa=d,oa=
e,ta=function(){
j.play(Aa,oa);
r.removeEventListener("canplaythrough",ta,!1)
};
r.addEventListener("canplaythrough",ta,!1);
return j
}j.on("play");
"function"===typeof e&&e(C);
return j
});
return j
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
b*B.volume());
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
var j=d?e._nodeById(d):e._activeNode();
if(j)return 0<=b?(e.pause(d),j._pos=b,e.play(j._sprite,d),e):e._webAudio?j._pos+(c.currentTime-e._playStart):j.currentTime;
if(0<=b)return e;

for(j=0;
j<e._audioNode.length;
j++)if(e._audioNode[j].paused&&4===e._audioNode[j].readyState)return e._webAudio?e._audioNode[j]._pos:e._audioNode[j].currentTime
},pos3d:function(b,c,d,e){
var j=this;
c="undefined"===typeof c||!c?0:c;
d="undefined"===typeof d||!d?-0.5:d;
if(!j._loaded)return j.on("play",function(){
j.pos3d(b,c,d,e)
}),j;
if(0<=b||0>b){
if(j._webAudio){
var r=e?j._nodeById(e):j._activeNode();
r&&(j._pos3d=[b,c,d],r.panner.setPosition(b,c,d))
}
}else return j._pos3d;
return j
},fade:function(b,c,d,
e,j){
var r=this,n=Math.abs(b-c),z=b>c?"down":"up",n=n/0.01,u=d/n;
if(!r._loaded)return r.on("load",function(){
r.fade(b,c,d,e,j)
}),r;
r.volume(b,j);
for(var C=1;
C<=n;
C++)(function(){
var b=Math.round(1E3*(r._volume+("up"===z?0.01:-0.01)*C))/1E3;
setTimeout(function(){
r.volume(b,j);
b===c&&e&&e()
},u*C)
})()
},fadeIn:function(b,c,d){
return this.volume(0).play().fade(0,b,c,d)
},fadeOut:function(b,c,d,e){
var j=this;
return j.fade(j._volume,b,c,function(){
d&&d();
j.pause(e);
j.on("end")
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
for(var d=this["_on"+b],e=c.toString(),j=0;
j<d.length;
j++)if(e===d[j].toString()){
d.splice(j,1);
break
}return this
},unload:function(){
for(var c=this._audioNode,d=0;
d<this._audioNode.length;
d++)c[d].paused||this.stop(c[d].id),this._webAudio?c[d].disconnect(0):c[d].src="";
c=B._howls.indexOf(this);
null!==c&&0<=c&&B._howls.splice(c,1);
delete b[this._src]
}
};
if(d)var C=function(b,c){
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
Howler:B,Howl:z
}
});
"undefined"!==typeof exports&&(exports.Howler=B,exports.Howl=z);
window.Howler=B;
window.Howl=z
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
},getImagePixels:function(b,c,d,e,j){
var n=ig.$new("canvas");
n.width=b.width;
n.height=b.height;
var u=n.getContext("2d");
ig.System.SCALE.CRISP(n,u);
var B=ig.getVendorAttribute(u,"backingStorePixelRatio")||1;
ig.normalizeVendorAttribute(u,"getImageDataHD");
var L=b.width/B,E=b.height/B;
n.width=Math.ceil(L);
n.height=Math.ceil(E);
u.drawImage(b,
0,0,L,E);
return 1===B?u.getImageData(c,d,e,j):u.getImageDataHD(c,d,e,j)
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
for(var d=ig._loadQueue[c],e=!0,j=0;
j<d.requires.length;
j++){
var n=d.requires[j];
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

for(j=0;
j<n.length;
j++)d=ig.modules[n[j]],(!d||!d.loaded)&&e.push(n[j]);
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
var e=1,j={

};
b.ig.setAnimation=function(c,d){
var n=e++;
j[n]=!0;
var l=function(){
j[n]&&(b.requestAnimationFrame(l,d),c())
};
b.requestAnimationFrame(l,d);
return n
};
b.ig.clearAnimation=function(b){
delete j[b]
}
}else b.ig.setAnimation=function(c){
return b.setInterval(c,1E3/60)
},b.ig.clearAnimation=function(c){
b.clearInterval(c)
};
var n=!1,u=/xyz/.test(function(){
xyz
})?/\bparent\b/:
/.*/;
b.ig.Class=function(){

};
var B=function(b){
var c=this.prototype,d={

},e;
for(e in b)"function"==typeof b[e]&&"function"==typeof c[e]&&u.test(b[e])?(d[e]=c[e],c[e]=function(b,c){
return function(){
var e=this.parent;
this.parent=d[b];
var j=c.apply(this,arguments);
this.parent=e;
return j
}
}(e,b[e])):c[e]=b[e]
};
b.ig.Class.extend=function(c){
function d(){
if(!n){
if(this.staticInstantiate){
var b=this.staticInstantiate.apply(this,arguments);
if(b)return b
}for(var c in this)"object"==typeof this[c]&&(this[c]=
ig.copy(this[c]));
this.init&&this.init.apply(this,arguments)
}return this
}var e=this.prototype;
n=!0;
var j=new this;
n=!1;
for(var q in c)j[q]="function"==typeof c[q]&&"function"==typeof e[q]&&u.test(c[q])?function(b,c){
return function(){
var d=this.parent;
this.parent=e[b];
var j=c.apply(this,arguments);
this.parent=d;
return j
}
}(q,c[q]):c[q];
d.prototype=j;
d.constructor=d;
d.extend=b.ig.Class.extend;
d.inject=B;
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
var e=e.getImageData(0,0,this.width,this.height),j=ig.$new("canvas");
j.width=c;
j.height=d;
for(var n=j.getContext("2d"),u=n.getImageData(0,0,c,d),B=0;
B<d;
B++)for(var r=0;
r<c;
r++){
var z=4*(Math.floor(B/b)*this.width+Math.floor(r/b)),C=4*(B*c+r);
u.data[C]=e.data[z];
u.data[C+1]=e.data[z+1];
u.data[C+2]=e.data[z+2];
u.data[C+3]=e.data[z+3]
}n.putImageData(u,0,0);
this.data=
j
},draw:function(b,c,d,e,j,n){
if(this.loaded){
var u=ig.system.scale;
j=(j?j:this.width)*u;
n=(n?n:this.height)*u;
ig.system.context.drawImage(this.data,d?d*u:0,e?e*u:0,j,n,ig.system.getDrawPos(b),ig.system.getDrawPos(c),j,n);
ig.Image.drawCount++
}
},drawTile:function(b,c,d,e,j,n,u){
j=j?j:e;
if(this.loaded&&!(e>this.width||j>this.height)){
var B=ig.system.scale,r=Math.floor(e*B),z=Math.floor(j*B),C=n?-1:1,l=u?-1:1;
if(n||u)ig.system.context.save(),ig.system.context.scale(C,l);
ig.system.context.drawImage(this.data,
Math.floor(d*e)%this.width*B,Math.floor(d*e/this.width)*j*B,r,z,ig.system.getDrawPos(b)*C-(n?r:0),ig.system.getDrawPos(c)*l-(u?z:0),r,z);
(n||u)&&ig.system.context.restore();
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
for(var j=this.height+this.lineSpacing,n=0;
n<b.length;
n++)this.draw(b[n],c,d+n*j,e)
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
var e=ig.system.scale,j=this.widthMap[b]*e,n=(this.height-2)*e;
ig.system.context.drawImage(this.data,this.indices[b]*e,0,j,n,ig.system.getDrawPos(c),ig.system.getDrawPos(d),j,n);
return this.widthMap[b]+this.letterSpacing
},_loadMetrics:function(b){
this.height=b.height-1;
this.widthMap=[];
this.indices=
[];
for(var c=ig.getImagePixels(b,0,b.height-1,b.width,1),d=0,e=0,j=0;
j<b.width;
j++){
var n=4*j+3;
0!=c.data[n]?e++:0==c.data[n]&&e&&(this.widthMap.push(e),this.indices.push(j-e),d++,e=0)
}this.widthMap.push(e);
this.indices.push(j-e)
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
var j=new Audio(e);
j.load();

this.clips[b].push(j)
}return this.clips[b][0]
}var n=new Audio(e);
d&&(n.addEventListener("canplaythrough",function B(c){
n.removeEventListener("canplaythrough",B,!1);
d(b,!0,c)
},!1),n.addEventListener("error",function(c){
d(b,!0,c)
},!1));
n.preload="auto";
n.load();
this.clips[b]=[n];
if(c)for(c=1;
c<ig.Sound.channels;
c++)j=new Audio(e),j.load(),this.clips[b].push(j);
return n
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
fps:30,width:320,height:240,realWidth:320,realHeight:240,scale:1,tick:0,animationId:0,newGameClass:null,running:!1,delegate:null,clock:null,canvas:null,context:null,init:function(b,c,d,e,j){
this.fps=c;
this.clock=new ig.Timer;
this.canvas=ig.$(b);
this.resize(d,e,j);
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
var c=b.pageX,j=b.pageY;
b.touches&&(c=b.touches[0].clientX,j=b.touches[0].clientY);
this.mouse.x=(c-d)/ig.system.scale;
this.mouse.y=(j-e)/ig.system.scale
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

},storedVolume:{
music:1,sound:1
},voSoundsToLoad:[{
name:"walk",path:"media/audio/walk"
},{
name:"extend",path:"media/audio/extend"
},{
name:"yay",path:"media/audio/yay"
},{
name:"jump",path:"media/audio/jump"
}],
SOUNDKEY:"crossSound",sfxSoundsToLoad:[{
name:"staticSound",path:"media/audio/play/static"
},{
name:"openingSound",path:"media/audio/opening/opening"
},{
name:"kittyopeningSound",path:"media/audio/opening/kittyopening"
},{
name:"fall",path:"media/audio/fall"
},{
name:"bridge",path:"media/audio/bridge"
},{
name:"flip",path:"media/audio/flip"
},{
name:"metal",path:"media/audio/metal"
},{
name:"coin",path:"media/audio/coin"
},{
name:"page",path:"media/audio/page"
},{
name:"fly",path:"media/audio/fly"
},{
name:"score",path:"media/audio/score"
},
{
name:"click",path:"media/audio/click"
},{
name:"up",path:"media/audio/up"
},{
name:"down",path:"media/audio/down"
},{
name:"awesome",path:"media/audio/awesome"
},{
name:"woops",path:"media/audio/woops"
},{
name:"pop",path:"media/audio/pop"
}],debug:!1,soundPos:{
x:265,minX:178,maxX:362
},musicPos:{
x:265,minX:178,maxX:180
},init:function(){
ig.ua.mobile?(this.initSfx(),this.initVoSfx(),this.setupJukebox()):(this.initSfx(),this.initVoSfx(),this.setupDesktopMusic());
this.setupWindowHandler()
},allVoSoundLoaded:function(){
if(this.voSoundLoaded.length>=
this.voSoundsToLoad.length){
this.debug&&console.log("Vo ready");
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
this.bgmPlaying&&
(ig.ua.mobile?(this.pausePosition=this.jukebox.player.pause(),this.jukebox.player.setVolume(0.01)):(ig.music.pause(),ig.music.volume=0),this.bgmPlaying=!1)
},playBackgroundMusic:function(){
this.bgmPlaying||(ig.ua.mobile?this.pausePosition?this.jukebox.player.resume(this.pausePosition):this.jukebox.player.play(this.jukebox.player.settings.spritemap.music.start,!0):ig.music.play(),this.bgmPlaying=!0)
},playSound:function(b){
if((b=this[b])&&(!this.forceMuted||!this.muted)&&!b.isPlaying)this.soundBuffer.push(b),
b.play()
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
this.forceMuted||this.mute()
},focusBlurUnmute:function(){
this.forceMuted||this.unmute()
},setForceMuted:function(b){
this.forceMuted=b
},mute:function(){
this.muted||(this._muteSounds(),this.stopBackgroundMusic(),this.muted=!0)
},unmute:function(){
this.muted&&(this._unMuteSounds(),this.playBackgroundMusic(),ig.soundHandler.loadSoundPositions(),
this.muted=!1)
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
ig.soundHandler&&ig.soundHandler.focusBlurMute()
})
},initSfx:function(){
for(index=
0;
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
}).bind(this,this.voSoundsToLoad[index].name),this.addSound(this.voSoundsToLoad[index].name,this.voSoundsToLoad[index].path,function(b){
this.voSoundLoaded.push(this[b.name])
}.bind(this,
this.voSoundsToLoad[index])),this[this.voSoundsToLoad[index].name].on("end",function(b){
b.isPlaying=!1;
this.soundBuffer.pop()
}.bind(this,this[this.voSoundsToLoad[index].name])),this[this.voSoundsToLoad[index].name].on("play",function(b){
b.isPlaying=!0
}.bind(this,this[this.voSoundsToLoad[index].name]))
},setupDesktopMusic:function(){
ig.music.add("media/audio/cross.*","background")
},setupJukebox:function(){
ig.ua.mobile&&(this.jukebox=new ig.Jukebox)
},forceLoopBGM:function(){
!this.forceMuted&&this.jukebox&&
this.jukebox.player&&(this.jukebox.player.getCurrentTime()||this.jukebox.player.resume(),this.jukebox.player.settings.spritemap.music&&this.jukebox.player.settings.spritemap.music.loop?this.jukebox.player.getCurrentTime()>this.jukebox.player.settings.spritemap.music.end&&this.jukebox.player.resume(this.jukebox.player.settings.spritemap.music.start):this.jukebox.player.isPlaying&&this.jukebox.player.isPlaying.loop?this.jukebox.player.getCurrentTime()>this.jukebox.player.isPlaying.end&&this.jukebox.player.resume(this.jukebox.player.isPlaying.start):
this.jukebox.player.backgroundMusic&&this.jukebox.player.backgroundMusic.loop&&this.jukebox.player.getCurrentTime()>this.jukebox.player.backgroundMusic.end&&this.jukebox.player.resume(this.jukebox.player.backgroundMusic.start))
},setSoundVolume:function(b){
this.storedVolume.sound=b;
Howler.volume(b)
},setMusicVolume:function(b){
ig.ua.mobile?(this.jukebox.player.setVolume(b),this.storedVolume.music=b):(ig.music.play(),this.storedVolume.music=b,ig.music.volume=b)
},adjustSound:function(b){
0.1>=b?(this._muteSounds(),
this.muted=!0,this.setForceMuted(!0)):(this.setSoundVolume(1*b),this._unMuteSounds(),this.muted=!1,this.setForceMuted(!1))
},adjustMusic:function(b){
0.1>=b?this.stopBackgroundMusic():(this.setMusicVolume(1*b),this.playBackgroundMusic(),this.setForceMuted(!1),this.muted=!1)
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
var b=
""+this.SOUNDKEY,c=ig.game.storage.get(b);
ig.game.storage.isSet(b)&&(b=JSON.parse(c),this.soundPos=b.soundPos,this.musicPos=b.musicPos)
}this.adjustSound((this.soundPos.x-178)/184);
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
}var visProp=getHiddenProp();
if(visProp){
var evtname=visProp.replace(/[H|h]idden/,"")+"visibilitychange";
document.addEventListener(evtname,visChange)
}
function visChange(){
isHidden()?ig.soundHandler&&ig.soundHandler.focusBlurMute():(ig.ua.mobile&&ig.game&&ig.game.resumeGame(),ig.soundHandler&&ig.soundHandler.focusBlurUnmute())
}ig.baked=!0;

ig.module("impact.impact").requires("dom.ready","impact.loader","impact.system","impact.input","impact.sound","impact.sound-handler").defines(function(){
ig.main=function(b,c,d,e,j,n,u){
ig.system=new ig.System(b,d,e,j,n||1);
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
var j=0;
d==b&&Math.abs(d.vel.y-c.vel.y)<d.minBounceVelocity&&(d.standing=!0,j=c.vel.x*ig.system.tick);
b=ig.game.collisionMap.trace(d.pos.x,d.pos.y,j,d==b?-e:e,d.size.x,d.size.y);
d.pos.y=b.pos.y;
d.pos.x=b.pos.x
}else ig.game.gravity&&(c.standing||0<b.vel.y)?(d=ig.game.collisionMap.trace(b.pos.x,b.pos.y,0,-(b.pos.y+b.size.y-c.pos.y),b.size.x,b.size.y),b.pos.y=d.pos.y,0<b.bounciness&&b.vel.y>b.minBounceVelocity?b.vel.y*=-b.bounciness:(b.standing=!0,b.vel.y=0)):(d=
(b.vel.y-c.vel.y)/2,b.vel.y=-d,c.vel.y=d,j=c.vel.x*ig.system.tick,d=ig.game.collisionMap.trace(b.pos.x,b.pos.y,j,-e/2,b.size.x,b.size.y),b.pos.y=d.pos.y,b=ig.game.collisionMap.trace(c.pos.x,c.pos.y,0,e/2,c.size.x,c.size.y),c.pos.y=b.pos.y)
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
lastSlope:1,tiledef:null,init:function(b,c,j){
this.parent(b,c);
this.tiledef=j||ig.CollisionMap.defaultTileDef;
for(var n in this.tiledef)n|0>this.lastSlope&&(this.lastSlope=n|0)
},trace:function(b,c,j,n,u,B){
var r={
collision:{
x:!1,y:!1,slope:!1
},pos:{
x:b,y:c
},tile:{
x:0,y:0
}
},z=Math.ceil(Math.max(Math.abs(j),Math.abs(n))/this.tilesize);
if(1<z)for(var C=j/z,l=n/z,q=0;
q<z&&(C||l)&&!(this._traceStep(r,
b,c,C,l,u,B,j,n,q),b=r.pos.x,c=r.pos.y,r.collision.x&&(j=C=0),r.collision.y&&(n=l=0),r.collision.slope);
q++);
else this._traceStep(r,b,c,j,n,u,B,j,n,0);
return r
},_traceStep:function(b,c,j,n,u,B,r,z,C,l){
b.pos.x+=n;
b.pos.y+=u;
var q=0;
if(n){
var t=0<n?B:0,A=0>n?this.tilesize:0,q=Math.max(Math.floor(j/this.tilesize),0),M=Math.min(Math.ceil((j+r)/this.tilesize),this.height);
n=Math.floor((b.pos.x+t)/this.tilesize);
var L=Math.floor((c+t)/this.tilesize);
if(0<l||n==L||0>L||L>=this.width)L=-1;
if(0<=n&&n<this.width)for(var E=
q;
E<M&&!(-1!=L&&(q=this.data[E][L],1<q&&q<=this.lastSlope&&this._checkTileDef(b,q,c,j,z,C,B,r,L,E)));
E++)if(q=this.data[E][n],1==q||q>this.lastSlope||1<q&&this._checkTileDef(b,q,c,j,z,C,B,r,n,E)){
if(1<q&&q<=this.lastSlope&&b.collision.slope)break;
b.collision.x=!0;
b.tile.x=q;
c=b.pos.x=n*this.tilesize-t+A;
z=0;
break
}
}if(u){
t=0<u?r:0;
u=0>u?this.tilesize:0;
q=Math.max(Math.floor(b.pos.x/this.tilesize),0);
A=Math.min(Math.ceil((b.pos.x+B)/this.tilesize),this.width);
E=Math.floor((b.pos.y+t)/this.tilesize);

M=Math.floor((j+t)/this.tilesize);
if(0<l||E==M||0>M||M>=this.height)M=-1;
if(0<=E&&E<this.height)for(n=q;
n<A&&!(-1!=M&&(q=this.data[M][n],1<q&&q<=this.lastSlope&&this._checkTileDef(b,q,c,j,z,C,B,r,n,M)));
n++)if(q=this.data[E][n],1==q||q>this.lastSlope||1<q&&this._checkTileDef(b,q,c,j,z,C,B,r,n,E)){
if(1<q&&q<=this.lastSlope&&b.collision.slope)break;
b.collision.y=!0;
b.tile.y=q;
b.pos.y=E*this.tilesize-t+u;
break
}
}
},_checkTileDef:function(b,c,j,n,u,B,r,z,C,l){
var q=this.tiledef[c];
if(!q)return!1;
c=(q[2]-
q[0])*this.tilesize;
var t=(q[3]-q[1])*this.tilesize,A=q[4];
r=j+u+(0>t?r:0)-(C+q[0])*this.tilesize;
z=n+B+(0<c?z:0)-(l+q[1])*this.tilesize;
if(0<c*z-t*r){
if(0>u*-t+B*c)return A;
C=Math.sqrt(c*c+t*t);
l=t/C;
C=-c/C;
var M=r*l+z*C,q=l*M,M=C*M;
if(q*q+M*M>=u*u+B*B)return A||0.5>c*(z-B)-t*(r-u);
b.pos.x=j+u-q;
b.pos.y=n+B-M;
b.collision.slope={
x:c,y:t,nx:l,ny:C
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
var b=this.width*this.tilesize*ig.system.scale,c=this.height*this.tilesize*ig.system.scale,d=Math.ceil(b/this.chunkSize),e=Math.ceil(c/this.chunkSize);
this.preRenderedChunks=[];
for(var j=0;
j<e;
j++){
this.preRenderedChunks[j]=[];
for(var n=0;
n<d;
n++)this.preRenderedChunks[j][n]=this.preRenderChunk(n,j,n==d-1?b-n*this.chunkSize:this.chunkSize,j==e-1?c-j*this.chunkSize:this.chunkSize)
}
},preRenderChunk:function(b,
c,d,e){
var j=d/this.tilesize/ig.system.scale+1,n=e/this.tilesize/ig.system.scale+1,u=b*this.chunkSize/ig.system.scale%this.tilesize,B=c*this.chunkSize/ig.system.scale%this.tilesize;
b=Math.floor(b*this.chunkSize/this.tilesize/ig.system.scale);
c=Math.floor(c*this.chunkSize/this.tilesize/ig.system.scale);
var r=ig.$new("canvas");
r.width=d;
r.height=e;
d=ig.system.context;
ig.system.context=r.getContext("2d");
for(e=0;
e<j;
e++)for(var z=0;
z<n;
z++)if(e+b<this.width&&z+c<this.height){
var C=this.data[z+c][e+b];

C&&this.tiles.drawTile(e*this.tilesize-u,z*this.tilesize-B,C-1,this.tilesize)
}ig.system.context=d;
return r
},draw:function(){
this.tiles.loaded&&this.enabled&&(this.preRender?this.drawPreRendered():this.drawTiled())
},drawPreRendered:function(){
this.preRenderedChunks||this.preRenderMapToChunks();
var b=ig.system.getDrawPos(this.scroll.x),c=ig.system.getDrawPos(this.scroll.y);
this.repeat&&(b%=this.width*this.tilesize*ig.system.scale,c%=this.height*this.tilesize*ig.system.scale);
var d=Math.max(Math.floor(b/
this.chunkSize),0),e=Math.max(Math.floor(c/this.chunkSize),0),j=Math.ceil((b+ig.system.realWidth)/this.chunkSize),n=Math.ceil((c+ig.system.realHeight)/this.chunkSize),u=this.preRenderedChunks[0].length,B=this.preRenderedChunks.length;
this.repeat||(j=Math.min(j,u),n=Math.min(n,B));
for(var r=0;
e<n;
e++){
for(var z=0,C=d;
C<j;
C++){
var l=this.preRenderedChunks[e%B][C%u],q=-b+C*this.chunkSize-z,t=-c+e*this.chunkSize-r;
ig.system.context.drawImage(l,q,t);
ig.Image.drawCount++;
this.debugChunks&&(ig.system.context.strokeStyle=
"#f0f",ig.system.context.strokeRect(q,t,this.chunkSize,this.chunkSize));
this.repeat&&l.width<this.chunkSize&&q+l.width<ig.system.realWidth&&(z=this.chunkSize-l.width,j++)
}this.repeat&&l.height<this.chunkSize&&t+l.height<ig.system.realHeight&&(r=this.chunkSize-l.height,n++)
}
},drawTiled:function(){
for(var b=0,c=null,d=(this.scroll.x/this.tilesize).toInt(),e=(this.scroll.y/this.tilesize).toInt(),j=this.scroll.x%this.tilesize,n=this.scroll.y%this.tilesize,u=-j-this.tilesize,j=ig.system.width+this.tilesize-
j,B=ig.system.height+this.tilesize-n,r=-1,n=-n-this.tilesize;
n<B;
r++,n+=this.tilesize){
var z=r+e;
if(z>=this.height||0>z){
if(!this.repeat)continue;
z=0<z?z%this.height:(z+1)%this.height+this.height-1
}for(var C=-1,l=u;
l<j;
C++,l+=this.tilesize){
b=C+d;
if(b>=this.width||0>b){
if(!this.repeat)continue;
b=0<b?b%this.width:(b+1)%this.width+this.width-1
}if(b=this.data[z][b])(c=this.anims[b-1])?c.draw(l,n):this.tiles.drawTile(l,n,b-1,this.tilesize)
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
var j="string"===typeof b?ig.global[b]:b;
if(!j)throw"Can't spawn entity of type "+b;
b=new j(c,d,e||{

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
if(!(d.type==ig.Entity.TYPE.NONE&&d.checkAgainst==ig.Entity.TYPE.NONE&&d.collides==ig.Entity.COLLIDES.NEVER))for(var e=
{

},j=Math.floor(d.pos.y/this.cellSize),n=Math.floor((d.pos.x+d.size.x)/this.cellSize)+1,u=Math.floor((d.pos.y+d.size.y)/this.cellSize)+1,B=Math.floor(d.pos.x/this.cellSize);
B<n;
B++)for(var r=j;
r<u;
r++)if(b[B])if(b[B][r]){
for(var z=b[B][r],C=0;
C<z.length;
C++)d.touches(z[C])&&!e[z[C].id]&&(e[z[C].id]=!0,ig.Entity.checkPair(d,z[C]));
z.push(d)
}else b[B][r]=[d];
else b[B]={

},b[B][r]=[d]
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
var j=this.panelMenu.childNodes[d];
if(j.textContent>c.label){
this.panelMenu.insertBefore(b,j);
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
},_debugDrawLine:function(b,c,d,e,j){
ig.system.context.strokeStyle=b;
ig.system.context.lineWidth=1;
ig.system.context.beginPath();
ig.system.context.moveTo(ig.system.getDrawPos(c-ig.game.screen.x),ig.system.getDrawPos(d-ig.game.screen.y));
ig.system.context.lineTo(ig.system.getDrawPos(e-ig.game.screen.x),ig.system.getDrawPos(j-ig.game.screen.y));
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
var e=ig.system.scale,j=ig.$new("canvas"),
n=j.getContext("2d"),u=c.tiles.width*e,B=c.tiles.height*e,r=u/c.tilesize;
n.drawImage(c.tiles.data,0,0,u,B,0,0,r,B/c.tilesize);
n=ig.$new("canvas");
n.width=c.width*e;
n.height=c.height*e;
var z=n.getContext("2d");
ig.game.clearColor&&(z.fillStyle=ig.game.clearColor,z.fillRect(0,0,u,B));
for(B=u=0;
B<c.width;
B++)for(var C=0;
C<c.height;
C++)(u=c.data[C][B])&&z.drawImage(j,Math.floor((u-1)*e%r),Math.floor((u-1)*e/r)*e,e,e,B*e,C*e,e,e);
j=ig.$new("div");
j.className="ig_debug_map_container";
j.style.width=c.width*
e+"px";
j.style.height=c.height*e+"px";
r=ig.$new("div");
r.className="ig_debug_map_screen";
r.style.width=ig.system.width/c.tilesize*e-2+"px";
r.style.height=ig.system.height/c.tilesize*e-2+"px";
this.mapScreens[d]=r;
j.appendChild(n);
j.appendChild(r);
b.container.appendChild(j)
},afterRun:function(){
for(var b=ig.system.scale,c=0;
c<this.maps.length;
c++){
var d=this.maps[c],e=this.mapScreens[c];
if(d&&e){
var j=d.scroll.x/d.tilesize,n=d.scroll.y/d.tilesize;
d.repeat&&(j%=d.width,n%=d.height);
e.style.left=j*b+
"px";
e.style.top=n*b+"px"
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
var j=ig.$new("span");
j.className="ig_debug_legend_number";
j.appendChild(document.createTextNode("0"));
var n=ig.$new("span");
n.className="ig_debug_legend";
n.appendChild(e);
n.appendChild(document.createTextNode(c+" ("));
n.appendChild(j);
n.appendChild(document.createTextNode("ms)"));
this.container.appendChild(n);
this.clocks[b]={
description:c,color:d,current:0,start:Date.now(),avg:0,html:j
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
var j=e.current*this.msHeight,c=c-j;
this.ctx.fillRect(b,c,1,j);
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
b1:new ig.Image("media/graphics/sprites/BG.png"),splash1:new ig.Image("media/graphics/sprites/splash1.png"),splash2:new ig.Image("media/graphics/sprites/splash2.png"),splash3:new ig.Image("media/graphics/sprites/splash3.png"),splash4:new ig.Image("media/graphics/sprites/splash4.png"),splash5:new ig.Image("media/graphics/sprites/splash5.png"),splash6:new ig.Image("media/graphics/sprites/splash6.png"),
logoImg:new ig.Image("media/graphics/sprites/logo.png"),loadEndImg:new ig.Image("media/graphics/sprites/loader-end.png"),speed:[0.5,0.75,1],bgA0:{

},bgA1:{

},bgA2:{

},bgB0:{

},bgB1:{

},bgB2:{

},init:function(b,c){
this.parent(b,c);
ig.ua.mobile&&_SETTINGS.Ad.Mobile.Preroll.Enabled&&MobileAdInGamePreroll.Initialize();
for(var d=0;
3>d;
d++)this["bgA"+d].x=-Math.floor(200*Math.random()),this["bgB"+d].x=480+this["bgA"+d].x
},textSet:function(b,c){
var d=ig.system.context;
d.font=b+"px curl";
d.fillStyle=c
},textDraw:function(b,
c,d){
ig.system.context.fillText(b,c,d)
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
},drawer:function(b,c,d,e,j,n,u){
var B=ig.system.context;
B.save();
var r=b.width/c*n;
n*=b.height;
B.globalAlpha=u;
B.drawImage(b.data,b.width/c*d,0,b.width/c,b.height,e-r/2,j-n/2,r,n);
B.restore()
},draw:function(){
this._drawStatus+=(this.status-this._drawStatus)/5;
ig.system.context.fillStyle="#000";
ig.system.context.fillRect(0,0,480,640);
this.b1.draw(0,0);
for(var b=0;
3>b;
b++)this["bgA"+b].x-=this.speed[b],this["bgB"+
b].x-=this.speed[b],-480>this["bgA"+b].x&&(this["bgA"+b].x=480),-480>this["bgB"+b].x&&(this["bgB"+b].x=480);
this.splash1.draw(this.bgA0.x,0);
this.splash2.draw(this.bgB0.x,0);
this.splash3.draw(this.bgA1.x,0);
this.splash4.draw(this.bgB1.x,0);
this.splash5.draw(this.bgA2.x,0);
this.splash6.draw(this.bgB2.x,0);
this.logoImg.draw(240-this.logoImg.width/2+25,100);
var b=0.5*ig.system.width-160,c=0.5*-ig.system.width;
ig.system.context.fillStyle="#39231d";
ig.system.context.fillRect(b,518,320,10);
ig.system.context.fillStyle=
"#39231d ";
ig.system.context.fillRect(b,518,320,10);
this.loadEndImg.draw(b+320*this._drawStatus-20,478);
ig.system.context.fillStyle="#893612";
ig.system.context.fillRect(b,518,320*this._drawStatus,10);
this.textSet(21,"#faef8a");
this.textDraw(Math.floor(100*this._drawStatus)+"%",c-1,512)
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
var j={

},n={

},u={

},B=0,r=!1,z=!1,C=!1;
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
C=b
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
B=0;
-1==b.tweens.indexOf(this)&&b.tweens.push(this);
z=!0;
r=new ig.Timer;
for(var d in c)this.initEnd(d,c,n);
for(d in n)this.initStart(d,n,b,j),this.initDelta(d,u,b,n)
};
this.initDelta=function(b,c,d,e){
if("object"!==typeof e[b])c[b]=e[b]-d[b];
else for(subprop in e[b])c[b]||(c[b]={

}),this.initDelta(subprop,c[b],d[b],e[b])
};
this.propUpdate=function(b,c,d,e,j){
if("object"!==typeof d[b])c[b]="undefined"!=typeof d[b]?
d[b]+e[b]*j:c[b];
else for(subprop in d[b])this.propUpdate(subprop,c[b],d[b],e[b],j)
};
this.propSet=function(b,c,d){
if("object"!==typeof c[b])d[b]=c[b];
else for(subprop in c[b])d[b]||(d[b]={

}),this.propSet(subprop,c[b],d[b])
};
this.update=function(){
if(!z)return!1;
if(this.delay){
if(r.delta()<this.delay)return;
this.delay=0;
r.reset()
}if(this.paused||this.complete)return!1;
var c=(r.delta()+B)/this.duration,c=1<c?1:c,d=this.easing(c);
for(property in u)this.propUpdate(property,b,j,u,d);
if(1<=c){
if(0==this.loopNum||
!this.loop){
this.complete=!0;
if(this.onComplete)this.onComplete();
C&&C.start();
return!1
}if(this.loop==ig.Tween.Loop.Revert){
for(property in j)this.propSet(property,j,b);
B=0;
r.reset();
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
for(property in n)this.initDelta(property,u,b,n);
B=0;
r.reset();
-1!=this.loopNum&&this.loopNum--
}
}
};
this.pause=function(){
this.paused=!0;
B+=r.delta()
};
this.resume=function(){
this.paused=
!1;
r.reset()
};
this.stop=function(b){
b&&(this.loop=this.complete=this.paused=!1,B+=d,this.update());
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
resources:["media/audio/cross.mp3","media/audio/cross.ogg"],autoplay:!1,spritemap:{
music:{
start:0,end:8.88,loop:!0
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
if(ig.game){
var b=ig.system.context;
b.save();
b.translate(ig.system.getDrawPos(this.pos.x.round()-this.offset.x-ig.game.screen.x),ig.system.getDrawPos(this.pos.y.round()-
this.offset.y-ig.game.screen.y));
b.rotate(this.angle);
b.scale(this._scale.x,this._scale.y);
null!=this.currentAnim&&this.currentAnim.draw(0,0);
b.restore()
}
},setScale:function(b,c,d,e){
var j=this.size.x,n=this.size.y;
this.angle=d;
this.scale.x=b||this.scale.x;
this.scale.y=c||this.scale.y;
this._scale.x=this.scale.x/ig.system.scale;
this._scale.y=this.scale.y/ig.system.scale;
this.offset.x=this._offset.x*this._scale.x;
this.offset.y=this._offset.y*this._scale.y;
this.size.x=this._size.x*this._scale.x;
this.size.y=
this._size.y*this._scale.y;
null==e&&(this.pos.x+=(j-this.size.x)/2);
this.pos.y+=(n-this.size.y)/2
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
var j=ig.$new("div");
j.id=b;
document.body.appendChild(j);
$("#"+j.id).css("float","left");
$("#"+j.id).css("position","absolute");
if(ig.ua.mobile){
var n=window.innerHeight/mobileHeight,u=window.innerWidth/mobileWidth;
$("#"+j.id).css("left",this.pos.x*u);
$("#"+j.id).css("top",this.pos.y*n);
$("#"+j.id).css("width",this.size.x*u);
$("#"+j.id).css("height",this.size.y*n)
}else n=w/2-destW/2,u=h/2-destH/2,console.log(n,u),$("#"+j.id).css("left",n+this.pos.x*multiplier),$("#"+j.id).css("top",u+this.pos.y*
multiplier),$("#"+j.id).css("width",this.size.x*multiplier),$("#"+j.id).css("height",this.size.y*multiplier);
e?$("#"+j.id).html("<a target='_blank' href='"+c+"'><img style='width:100%;
height:100%' src='"+d+"'></a>"):$("#"+j.id).html("<a href='"+c+"'><img style='width:100%;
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
var j=ig.$new("div");
j.id=b;
document.body.appendChild(j);
$("#"+j.id).css("float","left");
$("#"+j.id).css("position","absolute");
if(ig.ua.mobile){
var n=window.innerHeight/mobileHeight,u=window.innerWidth/
mobileWidth;
$("#"+j.id).css("left",this.pos.x*u);
$("#"+j.id).css("top",this.pos.y*n);
$("#"+j.id).css("width",this.size.x*u);
$("#"+j.id).css("height",this.size.y*n)
}else n=w/2-destW/2,u=h/2-destH/2,console.log(n,u),$("#"+j.id).css("left",n+this.pos.x*multiplier),$("#"+j.id).css("top",u+this.pos.y*multiplier),$("#"+j.id).css("width",this.size.x*multiplier),$("#"+j.id).css("height",this.size.y*multiplier);
e?$("#"+j.id).html("<a target='_blank' href='"+c+"'><img style='width:100%;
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
},createClickableOutboundLayer:function(b,c,d,e){
var j=ig.$new("div");
j.id=b;
document.body.appendChild(j);
$("#"+j.id).css("float","left");
$("#"+j.id).css("position","absolute");
if(ig.ua.mobile){
var n=window.innerHeight/mobileHeight,u=window.innerWidth/mobileWidth;
$("#"+j.id).css("left",this.pos.x*u);
$("#"+j.id).css("top",this.pos.y*n);
$("#"+j.id).css("width",this.size.x*u);
$("#"+j.id).css("height",this.size.y*n)
}else n=document.getElementById("game").offsetLeft,
u=document.getElementById("game").offsetTop,$("#"+j.id).css("left",n+this.pos.x*multiplier),$("#"+j.id).css("top",u+this.pos.y*multiplier),$("#"+j.id).css("width",this.size.x*multiplier),$("#"+j.id).css("height",this.size.y*multiplier);
e?$("#"+j.id).html("<a target='_blank' href='"+c+"'><img style='width:100%;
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
for(var e=0,j=1;
48>=j;
j+=1)b.lineTo(0+800*Math.cos(2*j*Math.PI/48),0+800*Math.sin(2*j*Math.PI/48)),e++,2==e&&(e=0,b.lineTo(0,0));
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
}else this.pos.x=ig.input.mouse.x/multiplier-this.size.x/2+ig.game.screen.x,this.pos.y=ig.input.mouse.y/multiplier-this.size.y/2;
var b=null,c=-1;
for(a=this.objectArray.length-1;
-1<a;
a--)this.objectArray[a].zIndex>
c&&(c=this.objectArray[a].zIndex,b=this.objectArray[a]);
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
var j=ig.$new("div");
j.id=b;
document.body.appendChild(j);
$("#"+j.id).css("float","left");
$("#"+j.id).css("width",this.size.x*multiplier);
$("#"+j.id).css("height",this.size.y*multiplier);
$("#"+j.id).css("position","absolute");
var n=w/2-destW/2,u=h/
2-destH/2;
w==mobileWidth?($("#"+j.id).css("left",this.pos.x),$("#"+j.id).css("top",this.pos.y)):($("#"+j.id).css("left",n+this.pos.x*multiplier),$("#"+j.id).css("top",u+this.pos.y*multiplier));
e?$("#"+j.id).html("<a target='_blank' href='"+c+"'><img style='width:100%;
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

ig.module("game.entities.plain").requires("impact.entity").defines(function(){
EntityPlain=ig.Entity.extend({
tweened:!1,init:function(b,c,d){
this.parent(b,c,d)
},ready:function(){
this.parent();
this.main=ig.game.getEntitiesByType(EntityPlainGame)[0];
this.pointer=ig.game.getEntitiesByType(EntityPointer)[0];
this.boy=ig.game.getEntitiesByType(EntityPlainPlayer)[0];
this.house=ig.game.getEntitiesByType(EntityPlainHouse)[0];
this.plank=ig.game.getEntitiesByType(EntityPlainPlank)[0];
this.gui=ig.game.getEntitiesByType(EntityGui)[0]
},
drawer:function(b,c,d,e,j,n,u){
null==u&&(u=1);
var B=ig.system.context;
B.save();
B.globalAlpha=u;
B.drawImage(b.data,b.width/c*d,0,b.width/c,b.height,e,j,b.width/c*n,b.height*n);
B.restore()
},textSet:function(b,c){
var d=ig.system.context;
d.font=b+"px curl";
d.fillStyle=c
},textDraw:function(b,c,d){
var e=ig.system.context;
e.font=pix+"px berlin";
e.fillStyle=col;
e.fillText(b,c,d);
e.font=ig.game.texter.text;
e.fillStyle=ig.game.texter.fill
},shuffleArray:function(b){
for(var c=b.length,d,e;
0<c;
)e=Math.floor(Math.random()*
c),c--,d=b[c],b[c]=b[e],b[e]=d;
return b
},getScore:function(b){
if(!this.checkNull(ig.game.storage)&&this.supports_local_storage())switch(b){
case "ques":if(ig.game.storage.isSet(ig.game.quesKey)&&void 0!=ig.game.storage.get(ig.game.quesKey))ig.game.question.Celeb=ig.game.storage.get(ig.game.quesKey);
else return!1
}else return!1
},setScore:function(b){
if(!this.checkNull(ig.game.storage)&&this.supports_local_storage())switch(b){
case "coin":ig.game.storage.set(ig.game.coinKey,ig.game.coin)
}
},supports_local_storage:function(){
try{
return localStorage.setItem("test",
"test"),localStorage.removeItem("test"),"localStorage"in window&&null!==window.localStorage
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

ig.module("plugins.shock").requires("impact.entity").defines(function(){
EntityShock=ig.Entity.extend({
zIndex:250,duration:0.7,strength:12,bgAlpha:0,init:function(b,c,d){
this.parent(b,c,d);
this.initShock();
this.plank=ig.game.getEntitiesByType(EntityPlainPlank)[0];
this.plankPos={
x:this.plank.pos.x,y:this.plank.pos.y
}
},initShock:function(){
this.shockTimer=new ig.Timer;
this.shockTimer.set(this.duration);
this.flashTimer=new ig.Timer
},resetShock:function(){
this.shockTimer=null;
ig.game.screen.x=0;
ig.game.screen.y=
0;
this.plank.pos.y=this.plankPos.y;
this.kill()
},shock:function(){
var b=this.shockTimer.delta();
if(-0.2>b){
var c=this.strength*Math.pow(-b/this.duration,2);
0.5<c&&(ig.game.screen.y+=Math.random().map(0,1,-c,c),this.plank&&(this.plank.pos.y=this.plankPos.y+2*ig.game.screen.y))
}-0.4<b&&this.resetShock()
},update:function(){
this.parent();
this.shock()
},draw:function(){
this.parent();
ig.system.context.fillStyle="rgba(255, 255, 255, "+this.bgAlpha+")";
ig.system.context.fillRect(0,0,ig.system.width,ig.system.height)
}
})
});

ig.baked=!0;

ig.module("game.entities.plain-plank").requires("game.entities.plain").defines(function(){
EntityPlainPlank=EntityPlain.extend({
extending:!1,allow:!1,targetRad:!1,ang:270,speed:3,wood:0,rot:90,w:4,oldPlank:0,crosser:0,type:ig.Entity.TYPE.B,size:{
x:1,y:1
},zIndex:180,textSize:26,gamePause:!1,name:"plain-house",gravityFactor:0,scene:0,end:new ig.Image("media/graphics/sprites/round.png"),brick:new ig.Image("media/graphics/sprites/bridge2.png"),drawArc:!1,eyes:!1,alpha:1,init:function(b,c,d){
ig.global.wm||(this.parent(b,
c,d),this.reGen())
},reGen:function(){
this.ang=270;
this.wood=1;
this.alpha=0;
this.angle=2*Math.PI/360*this.ang;
this.setScale(this.wood,this.w,this.angle,!1)
},flipper:function(){
ig.soundHandler.playSound(ig.soundHandler.SOUNDID.flip);
this.boy.currentAnim.flip.y=!this.boy.currentAnim.flip.y;
this.boy.pos.y=this.boy.currentAnim.flip.y?345+this.boy.size.y:345
},update:function(){
this.parent();
this.gui.buy.alp=!0==this.allow?1:0.7;
this.angle=2*Math.PI/360*this.ang;
this.setScale(this.wood,this.w,this.angle,
!1);
!1!=this.gui.gameClick&&(1==this.boy.move?this.pointer.firstClick&&this.pointer.isReleased&&(this.boy.pos.x>this.pos.x-20&&this.boy.pos.x+this.boy.boySize<this.house["home"+this.house.targ[1]].targetX+this.house.left[this.house["home"+this.house.targ[1]].which])&&this.flipper():(this.pointer.firstClick&&!this.pointer.isReleased&&!0==this.allow&&this.bridgeExtend(),this.pointer.firstClick&&this.pointer.isReleased&&!0==this.allow&&(this.allow=!1,ig.soundHandler.stopAllSounds(),this.bridgeFall())))
},
bridgeExtend:function(){
this.rot=90;
ig.soundHandler.playSound(ig.soundHandler.SOUNDID.extend);
this.drawArc=this.extending=!0;
this.alpha=1;
this.wood+=this.speed;
520<this.wood&&(this.wood=520)
},bridgeFall:function(){
ig.soundHandler.stopAllSounds();
ig.soundHandler.stopAllSounds();
ig.soundHandler.stopAllAndPlaySound(ig.soundHandler.SOUNDID.bridge);
this.drawArc=this.extending=!1;
!0==this.eyes&&(this.eyes=!1,this.gui.coinDown(5));
this.gui.clue.im=5<=this.main.coin?this.gui.clueImg:this.gui.clue3Img;
this.bridge=
this.crosser=this.pos.x+this.wood;
this.crosser<this.house.hit.next&&this.crosser>this.house.hit.prev&&this.crosser<=this.house.hit.prev+15&&(this.bridge=this.house.hit.prev+15);
this.drop()
},fadeOff:function(){
this.tween({
alpha:0
},0.5,{
onComplete:function(){
this.reGen()
}.bind(this),easing:ig.Tween.Easing.Quadratic.EaseOut
}).start()
},ready:function(){
this.parent()
},draw:function(){
var b=ig.system.context;
1<this.wood&&(0==this.ang||360==this.ang?(b.drawImage(this.brick.data,this.brick.width-this.wood,
0,this.wood,this.brick.height,this.pos.x,this.pos.y,this.wood,this.brick.height),b.drawImage(this.end.data,0,0,this.end.width,this.end.height,this.pos.x-3,this.pos.y-4,this.end.width,this.end.height)):(b.save(),b.translate(this.pos.x,this.pos.y),b.fillStyle="#1e312e",b.rotate(this.angle),b.globalAlpha=this.alpha,b.drawImage(this.brick.data,this.brick.width-this.wood,0,this.wood,this.brick.height,0,0,this.wood,this.brick.height),b.drawImage(this.end.data,0,0,this.end.width,this.end.height,-3,-4,this.end.width,
this.end.height),b.restore()));
if(!0==this.drawArc&&!0==this.eyes){
b.lineWidth=1;
b.strokeStyle="#1e312e";
b.stroke();
b.save();
b.globalAlpha=0.5;
b.translate(this.pos.x,this.pos.y);
b.rotate(0);
b.fillRect(0,0,this.wood,this.w);
b.translate(this.oldPlank,this.pos.y);
b.rotate(this.angle);
b.restore();
b.save();
b.globalAlpha=0.5;
b.strokeStyle="rgba(62,50,31,0.2)";
var c=this.calcPointsCirc(this.pos.x,this.pos.y,this.wood,1);
b.beginPath();
for(p=0;
p<c.length;
p++)c[p].x>this.pos.x&&c[p].y<this.pos.y&&(b.moveTo(c[p].x,
c[p].y),b.lineTo(c[p].ex,c[p].ey));
b.stroke();
b.closePath();
b.restore()
}else b=ig.system.context,b.beginPath(),b.arc(this.pos.x,this.pos.y,0,0,1.5*Math.PI,!0),b.stroke()
},fall:function(){
ig.soundHandler.playSound(ig.soundHandler.SOUNDID.bridge);
this.ang=0;
this.tween({
ang:90
},0.3,{
onComplete:function(){

}.bind(this),easing:ig.Tween.Easing.Quadratic.EaseOut
}).start()
},drop:function(){
this.tween({
ang:268
},0.15,{
onComplete:function(){
this.tween({
ang:360
},0.3,{
onComplete:function(){
!1==this.gui.drawTut?
(this.boy.move=1,this.boy.currentAnim=this.boy.anims.run,this.boy.currentAnim.flip.y=!1):(this.gui.extend.alp=0,this.gui.collect.alp=1,this.main.fin.runTime=1.5,this.main.fin.runTimer.reset(),this.main.fin.state=7)
}.bind(this),easing:ig.Tween.Easing.Quadratic.EaseOut
}).start()
}.bind(this),easing:ig.Tween.Easing.Quadratic.EaseOut
}).start()
},calcPointsCirc:function(b,c,d,e){
e=d/e;
for(var j=2*Math.PI/e,n=[],u=-1;
u<e;
){
var B=j*u,r=j*(u+1);
n.push({
x:Math.cos(B)*d+b,y:Math.sin(B)*d+c,ex:Math.cos(r)*d+b,
ey:Math.sin(r)*d+c
});
u+=2
}return n
}
})
});
ig.baked=!0;

ig.module("game.entities.plain-house").requires("game.entities.plain").defines(function(){
EntityPlainHouse=EntityPlain.extend({
which:0,targetRad:!1,coinFrame:0,ang:180,speed:0.5,rot:90,type:ig.Entity.TYPE.B,size:{
x:59,y:79
},zIndex:40,textSize:26,gamePause:!1,name:"plain-house",gravityFactor:0,scene:0,frames:[7,7,7,7,7,7,5,1],left:[6,6,5,5,7,30,7,6],right:[6,7,7,6,5,31,7,6],zunzun:[91,58,44,34,30,42,11,6],home0:{

},home1:{

},home2:{

},targ:[0,1,2],sparksFrame:0,sparksTime:4,sparksT:6,hit:{
base:0,prev:0,
next:0,zunPrev:0,zunNext:0
},house0:new ig.Image("media/graphics/sprites/house1.png"),house1:new ig.Image("media/graphics/sprites/house2.png"),house2:new ig.Image("media/graphics/sprites/house3.png"),house3:new ig.Image("media/graphics/sprites/house4.png"),house4:new ig.Image("media/graphics/sprites/house5.png"),house5:new ig.Image("media/graphics/sprites/house6.png"),house6:new ig.Image("media/graphics/sprites/house7.png"),house7:new ig.Image("media/graphics/sprites/house8.png"),sparks:new ig.Image("media/graphics/sprites/particles.png"),
coin:new ig.Image("media/graphics/sprites/coin.png"),end:new ig.Image("media/graphics/sprites/round.png"),brick:new ig.Image("media/graphics/sprites/bridge2.png"),init:function(b,c,d){
ig.global.wm||(this.parent(b,c,d),this.hous=[this.house0,this.house1,this.house2,this.house3,this.house4,this.house5,this.house6,this.house7],this.angle=360*(2*Math.PI/360))
},begin:function(){
this.home0.posX=this.home0.homeX;
this.home1.posX=this.home1.targetX;
this.home0.yay=1
},ready:function(){
this.parent();
this.reGen(0);

this.reGen(1);
this.reGen(2);
this.home0.yay=1;
this.home1.yay=1;
this.home1.showCoin=!0;
this.home2.showCoin=!0;
this.plank.pos.x=this.home0.woodStand;
this.boy.pos.x=this.home1.posX+this.zunzun[this.home1.which]-18;
this.crossSet()
},houseToggle:function(){
this.boySet();
this.targetHouse(this.targ[2]);
this.moveSide(this.targ[1]);
this.moveOff(this.targ[0]);
this.targ.push(this.targ[0]);
this.targ.splice(0,1);
this.crossSet();
this.boy.move=2
},boySet:function(){
this.boy.dis=this.boy.pos.x-this["home"+this.targ[1]].posX;

this.plank.dis=this.plank.pos.x-this["home"+this.targ[1]].posX;
this.boy.leader=this.targ[1]
},boyCross:function(){
this.boy.pos.x=this["home"+this.boy.leader].posX+this.boy.dis
},crossCheck:function(){
this.plank.crosser<this.hit.next&&this.plank.crosser>this.hit.prev?(this.plank.crosser<this.hit.zunNext&&this.plank.crosser>this.hit.zunPrev?(this.boy.currentAnim=this.boy.anims.cross,this.boy.currentAnim.rewind(),this.main.tempCoin+=1,this.gui.awesomeUp(!0)):(this.plank.crosser<this.hit.next&&this.plank.crosser>
this.hit.next-5?(this.boy.currentAnim=this.boy.anims.woops,ig.soundHandler.playSound(ig.soundHandler.SOUNDID.woops),this.boy.currentAnim.rewind(),this.boy.animTime=2.5):(this.boy.currentAnim=this.boy.anims.cross,ig.soundHandler.playSound(ig.soundHandler.SOUNDID.yay),this.boy.currentAnim.rewind(),this.boy.animTime=1),this.boy.animRun=!0,this.boy.animTimer.reset(),this.gui.scoreUp(1,!1)),this.tweened=!1,this.crossWin()):(this.plank.fall(),this.boy.move=3,this.main.gameOver=!0)
},crossWin:function(){
this["home"+
this.targ[1]].yay=1;
var b={

};
b["home"+this.targ[1]]={
alp:0,alp2:1
};
this.tween(b,0.15,{
onComplete:function(){

}.bind(this),easing:ig.Tween.Easing.Quadratic.EaseOut
}).start();
this.boy.move=0
},crossDone:function(){
this["home"+this.targ[1]].plankW=this.plank.wood;
this["home"+this.targ[1]].showPlank=!0;
this["home"+this.targ[1]].lead=this["home"+this.targ[1]].posX-this["home"+this.targ[0]].woodStand;
this.plank.reGen();
this.houseToggle()
},crossSet:function(){
this.hit.base=this["home"+this.targ[1]].targetX;

this.hit.prev=this.hit.base+this.left[this["home"+this.targ[1]].which]-1;
this.hit.next=this.hit.base+this["home"+this.targ[1]].w-this.right[this["home"+this.targ[1]].which]+1;
this.hit.zunPrev=this.hit.base+this.zunzun[this["home"+this.targ[1]].which];
this.hit.zunNext=this.hit.zunPrev+9
},reGen:function(b){
this["home"+b].alp=1;
this["home"+b].alp2=0;
this["home"+b].coinY=418;
this["home"+b].coinS=0.8;
this["home"+b].frameCount=0;
this["home"+b].coinCount=1;
this["home"+b].coinFrame=0;
this["home"+b].coinC=
!1;
this["home"+b].showCoin=!1;
this["home"+b].showPlank=!1;
this["home"+b].giveCoin=Boolean(Math.floor(2*Math.random()));
this["home"+b].plankW=0;
null==this["home"+b].which||!0==this.gui.drawTut||!0==this.gui.drawHome?this["home"+b].which=1+Math.floor(3*Math.random()):10>this.main.score?this["home"+b].which=Math.floor(4*Math.random()):10<this.main.score&&20>this.main.score?this["home"+b].which=1+Math.floor(4*Math.random()):20<this.main.score&&30>this.main.score?this["home"+b].which=1+Math.floor(5*Math.random()):
30<this.main.score&&40>this.main.score?this["home"+b].which=2+Math.floor(4*Math.random()):40<this.main.score&&50>this.main.score?this["home"+b].which=2+Math.floor(5*Math.random()):50<this.main.score&&(this["home"+b].which=3+Math.floor(4*Math.random()));
!0==this.gui.drawTut&&(this["home"+b].giveCoin=!0);
this["home"+b].homeX=0;
this["home"+b].ani=1+2*Math.floor(Math.random()*Math.floor(this.frames[this["home"+b].which]/2));
this["home"+b].yay=0;
null!=this["home"+this.targ[1]].w?this["home"+b].gap=this["home"+
this.targ[1]].w+50:null!=this.home0.w?this["home"+b].gap=this.home0.w+50:(this["home"+b].gap=150,this["home"+b].giveCoin=!0,this["home"+b].coinX=55);
this["home"+b].w=this.hous[this["home"+b].which].width/this.frames[this["home"+b].which];
this["home"+b].targetX=this["home"+b].gap+Math.floor(Math.random()*(ig.system.width-this["home"+b].gap-this["home"+b].w));
if(!0==this.gui.drawTut||!0==this.gui.drawHome)this["home"+b].targetX=this["home"+b].gap+(ig.system.width-this["home"+b].gap-this["home"+b].w)-
100;
this["home"+b].coinX=80<=this["home"+b].targetX-this["home"+this.targ[1]].w?35+Math.floor(Math.random()*(this["home"+b].targetX-this["home"+this.targ[1]].w-65)):null;
if(!0==this.gui.drawTut||!0==this.gui.drawHome)this["home"+b].coinX=80,this["home"+b].giveCoin=!0,this["home"+b].showCoin=!0;
this["home"+b].posY=ig.system.height-this.hous[this["home"+b].which].height;
this["home"+b].posX=ig.system.width;
this["home"+b].aniY=this["home"+b].posY;
3==this["home"+b].which&&(this["home"+b].aniY=Boolean(Math.floor(2*
Math.random()))?this["home"+b].posY+75:this["home"+b].posY);
63>this["home"+b].w&&(this["home"+b].homeX=30);
this["home"+b].woodStand=this["home"+b].w+this["home"+b].homeX-this.left[this["home"+b].which]-4;
this["home"+b].lead=0
},coinTween:function(b){
this["home"+b].coinCount=0;
var c={

};
c["home"+b]={
coinS:0,coinY:360
};
this.tweened=!0;
this.tween(c,0.2,{
onComplete:function(){
this.main.tempCoin+=1
}.bind(this),easing:ig.Tween.Easing.Quadratic.EaseOut
}).start()
},coinFadeIn:function(b){
var c={

};
c["home"+b]=
{
coinS:0.8
};
this.tween(c,0.5,{
onComplete:function(){

}.bind(this),easing:ig.Tween.Easing.Quadratic.EaseOut
}).start()
},targetHouse:function(b){
this["home"+b].showCoin=!0;
var c={

};
c["home"+b]={
posX:this["home"+b].targetX
};
this.tweened=!0;
this.tween(c,0.5,{
onComplete:function(){
this.tweened=!1
}.bind(this),easing:ig.Tween.Easing.Quadratic.EaseOut
}).start()
},moveOff:function(b){
var c={

};
c["home"+b]={
posX:-300
};
this.tweened=!0;
this.tween(c,0.5,{
onComplete:function(){
this.tweened=!1;
this.reGen(b)
}.bind(this),
easing:ig.Tween.Easing.Quadratic.EaseOut
}).start()
},moveSide:function(b){
this.plank.pos.x=this["home"+b].woodStand;
var c={

};
c["home"+b]={
posX:this["home"+b].homeX
};
this.tweened=!0;
this.tween(c,0.5,{
onComplete:function(){
this.tweened=!1;
this.boy.move=0;
!0==this.gui.allow&&(this.plank.allow=!0);
!0==this.gui.drawTut&&null!=this.main.fin&&(this.main.fin.state=1)
}.bind(this),easing:ig.Tween.Easing.Quadratic.EaseOut
}).start()
},update:function(){
this.parent();
!0==this.tweened&&this.main.mover()
},draw:function(){
this.parent();

var b=ig.system.context;
b.lineWidth=1;
b.strokeStyle="#1e312e";
b.stroke();
for(var c=2;
-1<c;
c--)this.drawer(this.hous[this["home"+this.targ[c]].which],this.frames[this["home"+this.targ[c]].which],0,this["home"+this.targ[c]].posX,this["home"+this.targ[c]].posY+ig.game.screen.y,1),this["home"+this.targ[c]].ani<this.frames[this["home"+this.targ[c]].which]&&this.drawer(this.hous[this["home"+this.targ[c]].which],this.frames[this["home"+this.targ[c]].which],this["home"+this.targ[c]].ani+this["home"+this.targ[c]].yay,
this["home"+this.targ[c]].posX,this["home"+this.targ[c]].aniY+ig.game.screen.y,1,1),!0==this["home"+this.targ[c]].showPlank&&(b.drawImage(this.brick.data,this.brick.width-this["home"+this.targ[c]].plankW,0,this["home"+this.targ[c]].plankW,this.brick.height,this["home"+this.targ[c]].posX-this["home"+this.targ[c]].lead,401,this["home"+this.targ[c]].plankW,this.brick.height),b.drawImage(this.end.data,0,0,this.end.width,this.end.height,this["home"+this.targ[c]].posX-this["home"+this.targ[c]].lead-4,401,
this.end.width,this.end.height)),!this.gui.drawHome&&this["home"+this.targ[c]]==this["home"+this.targ[1]]&&(!0==this["home"+this.targ[c]].showCoin&&!0==this["home"+this.targ[c]].giveCoin&&null!=this["home"+this.targ[c]].coinX)&&(this.drawer(this.coin,8,this["home"+this.targ[c]].coinFrame,this["home"+this.targ[c]].posX-this["home"+this.targ[c]].coinX,this["home"+this.targ[c]].coinY,this["home"+this.targ[c]].coinS),this["home"+this.targ[c]].frameCount++,this["home"+this.targ[c]].frameCount>this["home"+
this.targ[c]].coinCount&&(this["home"+this.targ[c]].coinFrame=(this["home"+this.targ[c]].coinFrame+1)%8,this["home"+this.targ[c]].frameCount=0))
}
})
});
ig.baked=!0;

ig.module("game.entities.plain-player").requires("game.entities.plain").defines(function(){
EntityPlainPlayer=EntityPlain.extend({
leader:0,animTimer:new ig.Timer,animTime:0.5,animRun:!1,balloon:!1,ballCount:0,move:0,boySize:41,targetRad:!1,ang:270,speed:3,wood:0,rot:90,ballFrame:0,w:4,dropSpeed:10,ballOff:0,type:ig.Entity.TYPE.B,size:{
x:48,y:57
},offset:{
x:0,y:0
},zIndex:190,textSize:26,gamePause:!1,name:"plain-house",gravityFactor:0,scene:0,animSheet:new ig.AnimationSheet("media/graphics/sprites/boy.png",
63,57),ball:new ig.Image("media/graphics/sprites/balloon.png"),init:function(b,c,d){
ig.global.wm||(this.parent(b,c,d),this.addAnim("idle",0.1,[0,1,2,3,4,5]),this.addAnim("run",0.1,[6,7,8,9,10,11]),this.addAnim("cross",0.12,[13,12,13,14]),this.addAnim("woops",0.1,[18,19,20,21,22,23,24,25,24,23,22,21,20,19,18,0,1,2,3,13,12,13,14,15,16,17]),this.addAnim("fly",0.1,[28]),this.addAnim("drop",0.1,[18,19,20,21,22,23,24]),this.currentAnim=this.anims.idle,this.reGen())
},reGen:function(){

},update:function(){
this.parent();

11<this.currentAnim.tile&&17>this.currentAnim.tile&&ig.soundHandler.playSound(ig.soundHandler.SOUNDID.jump);
switch(this.move){
case 0:!0==this.animRun&&this.animTimer.delta()>this.animTime&&(this.currentAnim=this.anims.idle,this.animRun=!1,this.house.crossDone());
break;
case 1:this.pos.x+=this.speed;
ig.soundHandler.playSound(ig.soundHandler.SOUNDID.walk);
this.house.tweened=!0;
!1==this.house["home"+this.house.targ[1]].coinC&&!0==this.house["home"+this.house.targ[1]].giveCoin&&(!0==this.currentAnim.flip.y&&
this.pos.x+this.boySize>this.house["home"+this.house.targ[1]].posX-this.house["home"+this.house.targ[1]].coinX&&this.pos.x<this.house["home"+this.house.targ[1]].posX-this.house["home"+this.house.targ[1]].coinX)&&(this.house["home"+this.house.targ[1]].coinC=!0,this.house.coinTween(this.house.targ[1]),ig.soundHandler.playSound(ig.soundHandler.SOUNDID.coin));
this.pos.x+this.boySize>this.house["home"+this.house.targ[1]].targetX+this.house.left[this.house["home"+this.house.targ[1]].which]&&!0==this.currentAnim.flip.y?
(ig.soundHandler.stopAllSounds(),ig.soundHandler.stopAllSounds(),this.plank.fall(),this.move=3,this.main.gameOver=!0):this.pos.x-18+this.size.x>=this.plank.bridge&&(ig.soundHandler.stopAllSounds(),ig.soundHandler.stopAllSounds(),this.currentAnim=this.anims.idle,this.house.crossCheck());
break;
case 2:this.house.boyCross();
break;
case 3:this.house.tweened=!1;
this.pos.y+=this.dropSpeed;
this.currentAnim=this.anims.drop;
this.pos.y>ig.system.height+200&&(this.main.shockScreen(),ig.soundHandler.playSound(ig.soundHandler.SOUNDID.metal),
this.move=6);
break;
case 4:this.currentAnim=this.anims.idle;
!0==this.balloon&&(4>this.ballFrame?2<this.ballCount?(this.ballFrame++,this.ballCount=0):this.ballCount++:(this.balloon=!1,this.ballFrame=0,ig.soundHandler.playSound(ig.soundHandler.SOUNDID.pop)));
break;
case 5:this.currentAnim=this.anims.fly;
this.currentAnim.flip.x=!0;
this.ballOff=0;
this.balloon=!0;
325>this.pos.y?(this.tweened=this.main.reverse=!0,this.tween({
pos:{
x:this.house["home"+this.leader].homeX+this.house.zunzun[this.house["home"+
this.leader].which]-38,y:345
}
},1,{
onComplete:function(){
this.main.reverse=!1;
this.plank.allow=!0;
this.move=4;
this.pos.x=this.house["home"+this.leader].homeX+this.house.zunzun[this.house["home"+this.leader].which]-18;
this.ballOff=45
}.bind(this),easing:ig.Tween.Easing.Quadratic.EaseOut
}).start()):this.pos.y-=this.speed;
break;
case 6:5<=this.main.coin?(this.gui.drawBall=!0,this.gui.leadY2=-800,this.gui.slideIn2(0,100),this.move=7,this.gui.now=3):this.gui.tweenf(2)
}
},ready:function(){
this.parent()
},draw:function(){
!0==
this.balloon&&this.drawer(this.ball,5,this.ballFrame,this.pos.x-this.ballOff,this.pos.y-160,1);
this.parent()
}
})
});
ig.baked=!0;

ig.module("game.entities.plain-finger").requires("game.entities.plain").defines(function(){
EntityPlainFinger=EntityPlain.extend({
type:ig.Entity.TYPE.B,size:{
x:91,y:104
},offset:{
x:0,y:0
},zIndex:190,textSize:26,gamePause:!1,name:"plain-house",gravityFactor:0,scene:0,animSheet:new ig.AnimationSheet("media/graphics/sprites/finger.png",91,110),run:!1,state:0,runTimer:new ig.Timer,runTime:1,idleTimer:new ig.Timer,idleTime:0.15,tutCount:0,init:function(b,c,d){
ig.global.wm||(this.parent(b,c,d),this.addAnim("idle",
0.1,[0]),this.addAnim("point",0.15,[1,2,3,4]),this.addAnim("back",0.05,[5,6,0],!0),this.addAnim("tap",0.1,[1,2,3,4,5,6,0],!0),this.addAnim("dot",0.1,[5],!0),this.currentAnim=this.anims.idle,this.main=ig.game.getEntitiesByType(EntityPlainGame)[0],this.pointer=ig.game.getEntitiesByType(EntityPointer)[0],this.boy=ig.game.getEntitiesByType(EntityPlainPlayer)[0],this.house=ig.game.getEntitiesByType(EntityPlainHouse)[0],this.plank=ig.game.getEntitiesByType(EntityPlainPlank)[0],this.gui=ig.game.getEntitiesByType(EntityGui)[0],
this.gui.extend.alp=1,this.gui.collect.alp=0,this.gui.spend.alp=0)
},update:function(){
this.parent();
if(!0==this.run)switch(this.state){
case 1:2<=this.tutCount?(this.gui.extend.alp=0,this.gui.collect.alp=0,this.gui.slideIn2(0,100),this.gui.runTut=!1,this.tutCount=this.state=0):0==this.tutCount?(this.gui.spend.alp=1,this.gui.extend.alp=0,this.gui.collect.alp=0,this.state=6,this.tween({
pos:{
y:this.gui.clue.y-15,x:this.gui.clue.x-28
}
},1,{
onComplete:function(){
this.plank.eyes=!0;
this.runTime=0.1;
this.runTimer.reset();

this.gui.clue.sc=0.75;
this.currentAnim=this.anims.back;
ig.soundHandler.playSound(ig.soundHandler.SOUNDID.down);
this.tween({
pos:{
y:455,x:200
}
},1,{
onComplete:function(){
this.gui.spend.alp=0;
this.gui.extend.alp=1;
this.gui.collect.alp=0;
this.currentAnim=this.anims.idle;
this.runTime=1.8;
this.runTimer.reset();
this.tutCount++;
this.state=1
}.bind(this),easing:ig.Tween.Easing.Quadratic.EaseOut
}).start()
}.bind(this),easing:ig.Tween.Easing.Quadratic.EaseOut
}).start()):this.runTimer.delta()>this.runTime&&(this.gui.spend.alp=
0,this.gui.extend.alp=1,this.gui.collect.alp=0,this.tutCount++,this.currentAnim=this.anims.point,this.currentAnim.rewind(),this.state=2);
break;
case 2:this.plank.bridgeExtend();
this.plank.wood>this.house.hit.next-15-this.plank.pos.x&&(this.state=3,this.currentAnim.rewind(),this.currentAnim=this.anims.back,this.currentAnim.rewind());
break;
case 3:this.currentAnim=this.anims.back;
this.plank.bridgeFall();
this.state=4;
break;
case 4:1==this.boy.move&&(!0==this.house["home"+this.house.targ[1]].giveCoin&&!0==
this.house["home"+this.house.targ[1]].showCoin&&!1==this.house["home"+this.house.targ[1]].coinC&&null!=this.house["home"+this.house.targ[1]].coinX&&!1==this.boy.currentAnim.flip.y&&this.boy.pos.x+this.boy.boySize>this.house["home"+this.house.targ[1]].posX-this.house["home"+this.house.targ[1]].coinX&&this.boy.pos.x<this.house["home"+this.house.targ[1]].posX-this.house["home"+this.house.targ[1]].coinX?(this.idleTimer.reset(),this.currentAnim=this.anims.dot,this.gui.extend.alp=0,this.gui.collect.alp=
1,this.plank.flipper(),this.runTimer.reset(),this.runTime=0.3):this.runTimer.delta()>this.runTime&&!0==this.boy.currentAnim.flip.y&&!0==this.house["home"+this.house.targ[1]].coinC?(this.plank.flipper(),this.idleTimer.reset(),this.currentAnim=this.anims.dot):this.idleTimer.delta()>this.idleTime&&(this.currentAnim=this.anims.idle));
break;
case 6:this.runTimer.delta()>this.runTime&&(this.gui.clue.sc=this.gui.clue.oriSc);
break;
case 7:this.runTimer.delta()>this.runTime&&(this.state=4,this.boy.move=1,this.boy.currentAnim=
this.boy.anims.run,this.boy.currentAnim.flip.y=!1)
}
},idle:function(){
this.currentAnim=this.anims.idle
},mover:function(){
this.tween({
pos:{
y:455,x:200
}
},0.3,{
onComplete:function(){
this.currentAnim=this.anims.idle;
this.runTimer.reset();
this.state=1
}.bind(this),easing:ig.Tween.Easing.Quadratic.EaseOut
}).start()
},press:function(){
this.currentAnim=this.anims.point;
void 0!=this.plank.wood&&(this.plank.wood+=1)
},backUp:function(){
this.currentAnim=this.anims.back;
this.currentAnim.rewind()
},ready:function(){

},
draw:function(){
this.parent()
}
})
});
ig.baked=!0;

ig.module("game.entities.gui").requires("impact.entity").defines(function(){
EntityGui=ig.Entity.extend({
type:ig.Entity.TYPE.B,size:{
x:174,y:68
},now:0,slide:0,lock:!1,nums:0,zIndex:80,runTut:!1,textSize1:23.5,textSize2:7,gamePause:!1,zIndex:300,clicker:!1,clickTimer:new ig.Timer,clickTime:0.3,guiTimer:new ig.Timer,setGood:!1,goodTimer:new ig.Timer,guiTime:0.1,guiIndex:0,guiDone:0,lastClick:!1,guiTarget:0,guiFadeOut:!1,guiFadeIn:!0,reGui:!0,leadX:0,leadY:-800,leadX2:0,leadY2:-800,allow:!1,tweening:!1,
gameClick:!1,drawPause:!1,drawBall:!1,drawGame:!1,drawHome:!0,drawOver:!1,drawTut:!1,logoImg:new ig.Image("media/graphics/sprites/logo.png"),playImg:new ig.Image("media/graphics/sprites/play1.png"),moreImg:new ig.Image("media/graphics/sprites/more.png"),scoreImg:new ig.Image("media/graphics/sprites/score.png"),coinImg:new ig.Image("media/graphics/sprites/coins.png"),buyImg:new ig.Image("media/graphics/sprites/buy.png"),clueImg:new ig.Image("media/graphics/sprites/clue.png"),clue2Img:new ig.Image("media/graphics/sprites/clue2.png"),
clue3Img:new ig.Image("media/graphics/sprites/clue3.png"),extendImg:new ig.Image("media/graphics/sprites/extend.png"),collectImg:new ig.Image("media/graphics/sprites/collect.png"),spendImg:new ig.Image("media/graphics/sprites/indicator.png"),reTutImg:new ig.Image("media/graphics/sprites/retut.png"),startImg:new ig.Image("media/graphics/sprites/startgame.png"),tutorialImg:new ig.Image("media/graphics/sprites/tutorial.png"),reviveImg:new ig.Image("media/graphics/sprites/revive.png"),yesImg:new ig.Image("media/graphics/sprites/yes2.png"),
noImg:new ig.Image("media/graphics/sprites/no2.png"),baseImg:new ig.Image("media/graphics/sprites/settings.png"),mainImg:new ig.Image("media/graphics/sprites/main.png"),knobImg:new ig.Image("media/graphics/sprites/slider-knob.png"),resumeImg:new ig.Image("media/graphics/sprites/resume.png"),overImg:new ig.Image("media/graphics/sprites/overBase.png"),replayImg:new ig.Image("media/graphics/sprites/replay.png"),playGame:function(){
this.drawGame=!0;
this.drawHome=!1;
this.main.gamePause=!1;
this.leadY=this.leadX=
0;
this.house.houseToggle();
this.clickTime=0.8;
this.clickTimer.reset();
this.clicker=!0;
this.now=1
},tweenf:function(b){
switch(b){
case 0:!1==this.clicker&&(this.leadX=800,this.leadY=0,this.drawGame=!0,this.drawHome=!1,this.drawTut=!0,this.main.gamePause=!1,ig.game.playing=!0,this.slideIn(-50,0),this.house.houseToggle(),this.clickTimer.reset(),this.clicker=!0,this.slideIn2(0,100),this.now=5);
break;
case 1:this.clickTimer.reset();
this.clicker=!0;
break;
case 2:this.boy.move=7;
this.drawBall=!1;
this.drawOver=
!0;
this.finalScore();
this.slideIn2(0,100);
this.now=4;
break;
case 3:ig.game.director.jumpTo(LevelGame);
this.now=1;
break;
case 5:this.lock=this.drawPause=!1;
this.now=1;
break;
case 7:this.coinDown(5);
this.boy.move=5;
this.house["home"+this.house.targ[1]].giveCoin=!1;
this.house["home"+this.house.targ[1]].showCoin=!1;
this.main.tempCoin=0;
this.plank.fadeOff();
this.drawBall=!1;
ig.soundHandler.playSound(ig.soundHandler.SOUNDID.fly);
this.now=1;
break;
case 8:ig.game.playing=!1;
ig.game.director.jumpTo(LevelGame);

this.now=0;
break;
case 9:this.spawnDiv();
break;
case 10:null==this.main.fin&&(this.tutorial.im=this.startImg,this.yes1.im=this.noImg,this.no1.im=this.yesImg,this.yes1.x=280,this.no1.x=200,this.tutorial.y-=100,this.yes1.y-=115,this.no1.y-=115,this.tutorial.sc=0.7,this.yes1.oriSc=0.65,this.no1.oriSc=0.65,this.main.genTut());
this.main.coin=5;
this.coinTxt.tx=this.main.coin;
this.main.fin.run=!0;
this.main.fin.mover();
break;
case 11:this.drawTut=!1,this.gameClick=!0,this.getScore("coin"),this.main.score=0,
this.scoreTxt.tx=this.main.score,this.coinTxt.tx=this.main.coin,null!=this.main.fin&&this.main.fin.kill(),this.now=1
}
},trackClicks:function(b){
if(this.drawGame)if(this.drawBall)switch(b){
case 1:ig.soundHandler.playSound(ig.soundHandler.SOUNDID.down);
this.slideOut2(0,-800,7);
break;
case 2:ig.soundHandler.playSound(ig.soundHandler.SOUNDID.down),this.slideOut2(0,-800,2)
}else if(this.drawTut&&!this.runTut)switch(b){
case 1:this.runTut=!0;
ig.soundHandler.playSound(ig.soundHandler.SOUNDID.down);
this.slideOut2(0,
-800,10);
break;
case 2:ig.soundHandler.playSound(ig.soundHandler.SOUNDID.down),this.slideOut2(0,-800,11)
}else if(this.drawOver)switch(b){
case 3:!1==this.lastClick&&(this.lastClick=!0,ig.soundHandler.playSound(ig.soundHandler.SOUNDID.down),this.slideOut2(0,-800,3))
}else if(this.drawPause)switch(b){
case 1:ig.soundHandler.playSound(ig.soundHandler.SOUNDID.down);
this.slideOut2(0,-800,8);
break;
case 4:ig.soundHandler.playSound(ig.soundHandler.SOUNDID.down),this.slideOut2(0,-800,5)
}else switch(b){
case 4:!0==
this.plank.allow&&1!=this.boy.move&&(this.drawPause=!0,ig.soundHandler.playSound(ig.soundHandler.SOUNDID.down),this.slideIn2(0,100,4),this.now=2);
break;
case 5:!1==this.plank.eyes&&5<=this.main.coin?(this.plank.eyes=!0,this.clue.im=this.clue2Img):this.clue.im==this.clue2Img&&(this.plank.eyes=!1,this.clue.im=this.clueImg),ig.soundHandler.playSound(ig.soundHandler.SOUNDID.down)
}if(this.drawHome)switch(b){
case 1:ig.soundHandler.playSound(ig.soundHandler.SOUNDID.down),this.slideOut(0,-800,0),this.hide()
}
},
finalScore:function(){
this.finalscore.tx=this.main.score;
this.setScore("score");
this.getScore("score")
},init:function(){
this.overBase={
im:this.overImg,x:240,y:305
};
this.finalscore={
tx:"9999",offset:1,x:240,y:304,oriSc:63,word:"rgba(255,255,255,"
};
this.highscore={
tx:"9999",offset:1,x:240,y:404,oriSc:63,word:"rgba(255,255,255,"
};
this.replay={
im:this.replayImg,x:240,y:440,but:!0
};
this.over=["overBase","finalscore","highscore","replay"];
this.logo={
im:this.logoImg,x:265,y:230
};
this.play={
im:this.playImg,
offset:1,x:240,y:442,word:"rgba(61,48,31,",but:!0
};
this.more={
im:this.moreImg,offset:1,x:240,y:522,word:"rgba(61,48,31,",but:!0
};
this.start=["logo","play","more"];
this.scoreTxt={
tx:0,offset:1,x:70,y:52,oriSc:32,word:"rgba(61,48,31,"
};
this.coinTxt={
tx:0,offset:1,x:392,y:48,oriSc:30,word:"rgba(61,48,31,"
};
this.score={
im:this.scoreImg,x:70,y:42,oriSc:0.95
};
this.coin={
im:this.coinImg,x:404,y:42
};
this.buy={
im:this.buyImg,x:458,y:616,but:!0
};
this.clue={
im:this.clue3Img,x:449,y:70,but:!0,oriSc:0.88
};
this.adder=
{
tx:"+1",offset:1,x:70,y:-345,oriSc:25,sc:0,word:"rgba(61,48,31,"
};
this.adder2={
tx:"+1",offset:1,x:70,y:-345,oriSc:25,sc:0,word:"rgba(61,48,31,"
};
this.awesome={
tx:"Awesome",offset:1,x:240,y:185,oriSc:50,sc:0,alp:0,word:"rgba(61,48,31,"
};
this.game="score scoreTxt coin coinTxt buy clue adder adder2 awesome".split(" ");
this.ballTxt1={
tx:"Spend 5 Coins To Revive?",offset:1,x:240,y:228,oriSc:39,word:"rgba(61,48,31,"
};
this.revive={
im:this.reviveImg,x:240,y:230
};
this.yes={
im:this.yesImg,x:180,y:290,oriSc:0.9,
but:!0
};
this.no={
im:this.noImg,x:300,y:290,oriSc:0.9,but:!0
};
this.ball=["revive","yes","no"];
this.spend={
im:this.spendImg,x:240,y:580,oriSc:0.9
};
this.extend={
im:this.extendImg,x:240,y:580,oriSc:0.9
};
this.collect={
im:this.collectImg,x:240,y:580,oriSc:0.9
};
this.tutorial={
im:this.tutorialImg,x:240,y:230
};
this.yes1={
im:this.yesImg,x:180,y:290,oriSc:0.9,but:!0
};
this.no1={
im:this.noImg,x:300,y:290,oriSc:0.9,but:!0
};
this.tut=["tutorial","yes1","no1"];
this.tut2=["extend","collect","spend"];
this.base={
im:this.baseImg,
x:240,y:285
};
this.menu={
im:this.mainImg,x:240,y:248,but:!0
};
this.sound={
im:this.knobImg,x:265,y:303,but:!0,selected:!1
};
this.music={
im:this.knobImg,x:265,y:359,but:!0,selected:!1
};
this.resume={
im:this.resumeImg,x:240,y:410,but:!0
};
this.pause=["base","menu","sound","music","resume"];
this.total=[this.start,this.game,this.pause,this.ball,this.over,this.tut,this.tut2];
for(var b=0;
b<this.total.length;
b++)for(var c=0;
c<this.total[b].length;
c++)this[this.total[b][c]].oriSc=this[this.total[b][c]].oriSc||
1,this[this.total[b][c]].sc=this[this.total[b][c]].oriSc||1,this[this.total[b][c]].targetSc=this[this.total[b][c]].targetSc||0,this[this.total[b][c]].cf=this[this.total[b][c]].cf||0,this[this.total[b][c]].fm=this[this.total[b][c]].fm||1,this[this.total[b][c]].alp=this[this.total[b][c]].alp||1,this[this.total[b][c]].but=this[this.total[b][c]].but||!1,this[this.total[b][c]].rollOverSc=this[this.total[b][c]].rollOverSc||0.9,this[this.total[b][c]].num=c,null!=this[this.total[b][c]].im?(this[this.total[b][c]].w=
this[this.total[b][c]].im.width/this[this.total[b][c]].fm,this[this.total[b][c]].h=this[this.total[b][c]].im.height):(this[this.total[b][c]].w=this[this.total[b][c]].sc,this[this.total[b][c]].h=this[this.total[b][c]].sc);
this.awesome.alp=0;
!1==ig.game.playing&&this.slideIn(0,100,9);
this[this.pause[2]].x=ig.soundHandler.soundPos.x;
this[this.pause[3]].x=ig.soundHandler.musicPos.x
},awesomeUp:function(b){
!1==this.drawTut&&(ig.soundHandler.playSound(ig.soundHandler.SOUNDID.yay),this.awesome.alp=1);
this.awesome.sc=
0.2*this.awesome.oriSc;
ig.soundHandler.playSound(ig.soundHandler.SOUNDID.awesome);
this.tween({
awesome:{
sc:this.awesome.oriSc+30
}
},0.2,{
onComplete:function(){
this.tween({
awesome:{
sc:this.awesome.oriSc
}
},0.2,{
onComplete:function(){
this.tween({
awesome:{
sc:this.awesome.oriSc+10
}
},0.2,{
onComplete:function(){
this.tween({
awesome:{
sc:this.awesome.oriSc
}
},0.2,{
onComplete:function(){
this.tween({
awesome:{
alp:0,sc:0.2*this.awesome.oriSc
}
},0.1,{
onComplete:function(){
this.scoreUp(2,b)
}.bind(this),easing:ig.Tween.Easing.Quadratic.EaseOut
}).start()
}.bind(this),
easing:ig.Tween.Easing.Quadratic.EaseOut
}).start()
}.bind(this),easing:ig.Tween.Easing.Quadratic.EaseOut
}).start()
}.bind(this),easing:ig.Tween.Easing.Quadratic.EaseOut
}).start()
}.bind(this),easing:ig.Tween.Easing.Quadratic.EaseOut
}).start()
},scoreUp:function(b,c){
this.adder.tx="score +"+b;
this.adder.x=this.boy.pos.x+18;
420<this.adder.x&&(this.adder.x=420);
this.adder.y=335;
this.adder.sc=this.adder.oriSc;
this.adder.alp=0;
ig.soundHandler.playSound(ig.soundHandler.SOUNDID.score);
this.tween({
adder:{
y:255,
alp:1
}
},0.35,{
onComplete:function(){
this.adder.sc=0;
this.main.score+=b;
9999<this.main.score&&(this.main.score=9999);
20<this.main.score&&30>this.main.score?this.plank.speed=4:40<this.main.score&&50>this.main.score?this.plank.speed=5:60<this.main.score&&70>this.main.score?this.plank.speed=6:80<this.main.score&&90>this.main.score?this.plank.speed=7:90<this.main.score&&(this.plank.speed=8);
this.scoreTxt.tx=this.main.score;
this.tween({
scoreTxt:{
sc:this.scoreTxt.oriSc+15
},score:{
sc:this.score.oriSc+0.2
}
},
0.08,{
onComplete:function(){
this.tween({
scoreTxt:{
sc:this.scoreTxt.oriSc
},score:{
sc:this.score.oriSc
}
},0.08,{
onComplete:function(){
0!=this.main.tempCoin?this.gui.coinUp(this.main.tempCoin,c):!0==c&&(this.boy.currentAnim=this.boy.anims.idle,this.boy.animRun=!1,this.house.crossDone())
}.bind(this),easing:ig.Tween.Easing.Quadratic.EaseOut
}).start()
}.bind(this),easing:ig.Tween.Easing.Quadratic.EaseOut
}).start()
}.bind(this),easing:ig.Tween.Easing.Quadratic.EaseOut
}).start()
},coinUp:function(b,c){
this.adder2.tx=
"coin +"+b;
this.adder2.x=this.boy.pos.x+18;
420<this.adder2.x&&(this.adder2.x=420);
this.adder2.y=335;
this.adder2.sc=this.adder2.oriSc;
this.adder2.alp=0;
ig.soundHandler.playSound(ig.soundHandler.SOUNDID.score);
this.tween({
adder2:{
y:285,alp:1
}
},0.35,{
onComplete:function(){
this.adder2.sc=0;
this.main.coin+=b;
9999<this.main.coin&&(this.main.coin=9999);
!1==this.gui.drawTut&&this.setScore("coin");
this.coinTxt.tx=this.main.coin;
this.tween({
coinTxt:{
sc:this.coinTxt.oriSc+15
},coin:{
sc:this.coin.oriSc+0.2
}
},
0.08,{
onComplete:function(){
this.tween({
coinTxt:{
sc:this.coinTxt.oriSc
},coin:{
sc:this.coin.oriSc
}
},0.08,{
onComplete:function(){
this.main.tempCoin=0;
this.gui.clue.im=5<=this.main.coin?this.gui.clueImg:this.gui.clue3Img;
!0==c&&(this.boy.currentAnim=this.boy.anims.idle,this.boy.animRun=!1,this.house.crossDone())
}.bind(this),easing:ig.Tween.Easing.Quadratic.EaseOut
}).start()
}.bind(this),easing:ig.Tween.Easing.Quadratic.EaseOut
}).start()
}.bind(this),easing:ig.Tween.Easing.Quadratic.EaseOut
}).start()
},
coinDown:function(b){
this.adder2.tx="coin -"+b;
this.adder2.x=this.boy.pos.x+18;
420<this.adder2.x&&(this.adder2.x=420);
50>this.adder2.x&&(this.adder2.x=50);
this.adder2.y=335;
this.adder2.sc=this.adder2.oriSc;
this.adder2.alp=0;
this.tween({
adder2:{
y:285,alp:1
}
},0.35,{
onComplete:function(){
this.adder2.sc=0;
this.main.coin-=b;
!1==this.gui.drawTut&&this.setScore("coin");
this.coinTxt.tx=this.main.coin;
this.gui.clue.im=5<=this.main.coin?this.gui.clueImg:this.gui.clue3Img;
this.tween({
coinTxt:{
sc:this.coinTxt.oriSc+
15
},coin:{
sc:this.coin.oriSc+0.2
}
},0.08,{
onComplete:function(){
this.tween({
coinTxt:{
sc:this.coinTxt.oriSc
},coin:{
sc:this.coin.oriSc
}
},0.08,{
onComplete:function(){

}.bind(this),easing:ig.Tween.Easing.Quadratic.EaseOut
}).start()
}.bind(this),easing:ig.Tween.Easing.Quadratic.EaseOut
}).start()
}.bind(this),easing:ig.Tween.Easing.Quadratic.EaseOut
}).start()
},update:function(){
this.parent();
if(!0!=this.plank.extending){
if(this.pointer.isReleased)for(b=0;
b<this.total[this.now].length;
b++)!0==this[this.total[this.now][b]].but&&
(this[this.total[this.now][b]].sc=this[this.total[this.now][b]].oriSc);
else for(var b=0;
b<this.total[this.now].length;
b++)!0==this[this.total[this.now][b]].but&&(this.abCheck(this[this.total[this.now][b]])?(!this.pointer.firstClick&&this.pointer.isClicking&&ig.soundHandler.playSound(ig.soundHandler.SOUNDID.up),this.pointer.firstClick&&(this[this.total[this.now][b]].sc=0.9*this[this.total[this.now][b]].oriSc)):this[this.total[this.now][b]].sc=this[this.total[this.now][b]].oriSc);
!0==this.drawGame&&
(!0==this.clicker&&this.clickTimer.delta()>this.clickTime&&(this.allow=!0,this.plank.allow=!0,this.clicker=!1),this.abCheck(this[this.game[4]])&&this.pointer.isClicking&&!this.pointer.firstClick&&(this.lock=!0),!this.abCheck(this[this.game[4]])&&this.pointer.firstClick&&this.pointer.isReleased&&(this.lock=!1),this.abCheck(this[this.game[4]])||this.abCheck(this[this.game[5]])||!0==this.drawPause||!0==this.drawTut?this.gameClick=!1:!1==this.lock&&(this.gameClick=!0));
if(!1==this.tweening){
if(!0==this.drawHome&&
(this.main.mover(),ig.input.released("click")))for(b=0;
b<this.start.length;
b++)this.abCheck(this[this.start[b]])&&this.trackClicks(this[this.start[b]].num);
if(!0==this.drawGame)if(!0==this.drawBall){
if(ig.input.released("click"))for(b=0;
b<this.ball.length;
b++)this.abCheck(this[this.ball[b]])&&this.trackClicks(this[this.ball[b]].num)
}else if(!0==this.drawTut){
if(ig.input.released("click"))for(b=0;
b<this.tut.length;
b++)this.abCheck(this[this.tut[b]])&&this.trackClicks(this[this.tut[b]].num)
}else if(!0==
this.drawOver){
if(ig.input.released("click"))for(b=0;
b<this.over.length;
b++)this.abCheck(this[this.over[b]])&&this.trackClicks(this[this.over[b]].num)
}else if(!0==this.drawPause){
if(ig.input.released("click"))for(b=0;
b<this.pause.length;
b++)this.abCheck(this[this.pause[b]])&&this.trackClicks(this[this.pause[b]].num);
this.pointer.isClicking&&!this.pointer.firstClick&&(this.abCheck(this[this.pause[2]])?(this.slide=this.pointer.pos.x,this[this.pause[2]].selected=!0,this[this.pause[2]].holdX=this[this.pause[2]].x-
this.pointer.pos.x):this.abCheck(this[this.pause[3]])&&(this.slide=this.pointer.pos.x,this[this.pause[3]].selected=!0,this[this.pause[3]].holdX=this[this.pause[3]].x-this.pointer.pos.x));
this.pointer.firstClick&&!this.pointer.isReleased&&(!0==this[this.pause[2]].selected?(this[this.pause[2]].x=this.pointer.pos.x+this[this.pause[2]].holdX,178>this[this.pause[2]].x?this[this.pause[2]].x=178:362<this[this.pause[2]].x&&(this[this.pause[2]].x=362)):!0==this[this.pause[3]].selected&&(this[this.pause[3]].x=
this.pointer.pos.x+this[this.pause[3]].holdX,178>this[this.pause[3]].x?this[this.pause[3]].x=178:362<this[this.pause[3]].x&&(this[this.pause[3]].x=362)));
this.pointer.firstClick&&this.pointer.isReleased&&(!0==this[this.pause[2]].selected?(this[this.pause[2]].selected=!1,ig.soundHandler.adjustSound((this[this.pause[2]].x-178)/184),this.setScore("sound",this[this.pause[2]].x),ig.soundHandler.playSound(ig.soundHandler.SOUNDID.down),ig.soundHandler.musicPos.x=this[this.pause[3]].x,ig.soundHandler.soundPos.x=
this[this.pause[2]].x,ig.soundHandler.saveSoundPositions()):!0==this[this.pause[3]].selected&&(this[this.pause[3]].selected=!1,ig.soundHandler.adjustMusic((this[this.pause[3]].x-178)/184),ig.soundHandler.musicPos.x=this[this.pause[3]].x,ig.soundHandler.soundPos.x=this[this.pause[2]].x,ig.soundHandler.playSound(ig.soundHandler.SOUNDID.down),ig.soundHandler.saveSoundPositions()))
}else if(ig.input.released("click"))for(b=0;
b<this.game.length;
b++)this.abCheck(this[this.game[b]])&&this.trackClicks(this[this.game[b]].num)
}
}
},
draw:function(){
if(this.drawHome)for(var b=0;
b<this.start.length;
b++)null==this[this.start[b]].im?(this.textSet(this[this.start[b]].sc,this[this.start[b]].word+this[this.start[b]].alp+")"),this.textDraw(this[this.start[b]].tx,this[this.start[b]].x+this.leadX,this[this.start[b]].y+this.leadY,this[this.start[b]].sc),this.textSet(this[this.start[b]].sc,this[this.start[b]].word+this[this.start[b]].alp+")"),this.textDraw(this[this.start[b]].tx,this[this.start[b]].x+this[this.start[b]].offset+this.leadX,
this[this.start[b]].y+this.leadY,this[this.start[b]].sc)):this.drawer(this[this.start[b]].im,this[this.start[b]].fm,this[this.start[b]].cf,this[this.start[b]].x+this.leadX,this[this.start[b]].y+this.leadY,this[this.start[b]].sc,this[this.start[b]].alp);
if(this.drawGame){
for(b=0;
b<this.game.length;
b++)null==this[this.game[b]].im?(this.textSet(this[this.game[b]].sc,this[this.game[b]].word+this[this.game[b]].alp+")"),this.textDraw(this[this.game[b]].tx,this[this.game[b]].x+this.leadX,this[this.game[b]].y+
this.leadY,this[this.game[b]].sc),this.textSet(this[this.game[b]].sc,this[this.game[b]].word+this[this.game[b]].alp+")"),this.textDraw(this[this.game[b]].tx,this[this.game[b]].x+this[this.game[b]].offset+this.leadX,this[this.game[b]].y+this.leadY,this[this.game[b]].sc)):this.drawer(this[this.game[b]].im,this[this.game[b]].fm,this[this.game[b]].cf,this[this.game[b]].x+this.leadX,this[this.game[b]].y+this.leadY,this[this.game[b]].sc,this[this.game[b]].alp);
if(this.drawPause){
for(b=0;
b<this.pause.length;
b++)null!=
this[this.pause[b]].im&&this.drawer(this[this.pause[b]].im,this[this.pause[b]].fm,this[this.pause[b]].cf,this[this.pause[b]].x+this.leadX2,ig.game.screen.y+this[this.pause[b]].y+this.leadY2,this[this.pause[b]].sc,this[this.pause[b]].alp);
this.gui.clue.im=this.gui.clue3Img;
this.buy.alp=0.7
}else if(this.drawTut){
for(b=0;
b<this.tut.length;
b++)null!=this[this.tut[b]].im&&this.drawer(this[this.tut[b]].im,this[this.tut[b]].fm,this[this.tut[b]].cf,this[this.tut[b]].x+this.leadX2,ig.game.screen.y+this[this.tut[b]].y+
this.leadY2,this[this.tut[b]].sc,this[this.tut[b]].alp);
if(!0==this.runTut&&null!=this.main.fin)for(b=0;
b<this.tut2.length;
b++)null!=this[this.tut2[b]].im&&(1<b?this.drawer(this[this.tut2[b]].im,this[this.tut2[b]].fm,this[this.tut2[b]].cf,this[this.tut2[b]].x,this[this.tut2[b]].y,this[this.tut2[b]].sc,this[this.tut2[b]].alp):this.drawer(this[this.tut2[b]].im,this[this.tut2[b]].fm,this[this.tut2[b]].cf,this[this.tut2[b]].x,this.main.fin.pos.y+ig.game.screen.y+130,this[this.tut2[b]].sc,this[this.tut2[b]].alp));

this.gui.clue.im=5<=this.main.coin?this.plank.eyes?this.gui.clue2Img:this.gui.clueImg:this.gui.clue3Img;
this.buy.alp=0.7
}else if(this.drawBall){
for(b=0;
b<this.ball.length;
b++)null==this[this.ball[b]].im?(this.textSet(this[this.ball[b]].sc,this[this.ball[b]].word+this[this.ball[b]].alp+")"),this.textDraw(this[this.ball[b]].tx,this[this.ball[b]].x+this.leadX2,ig.game.screen.y+this[this.ball[b]].y+this.leadY2,this[this.ball[b]].sc),this.textSet(this[this.ball[b]].sc,this[this.ball[b]].word+this[this.ball[b]].alp+
")"),this.textDraw(this[this.ball[b]].tx,this[this.ball[b]].x+this[this.ball[b]].offset+this.leadX2,ig.game.screen.y+this[this.ball[b]].y+this.leadY2,this[this.ball[b]].sc)):this.drawer(this[this.ball[b]].im,this[this.ball[b]].fm,this[this.ball[b]].cf,this[this.ball[b]].x+this.leadX2,ig.game.screen.y+this[this.ball[b]].y+this.leadY2,this[this.ball[b]].sc,this[this.ball[b]].alp);
this.gui.clue.im=this.gui.clue3Img;
this.buy.alp=0.7
}else if(this.drawOver){
for(b=0;
b<this.over.length;
b++)null==this[this.over[b]].im?
(this.textSet(this[this.over[b]].sc,this[this.over[b]].word+this[this.over[b]].alp+")"),this.textDraw(this[this.over[b]].tx,this[this.over[b]].x+this.leadX2,ig.game.screen.y+this[this.over[b]].y+this.leadY2,this[this.over[b]].sc)):this.drawer(this[this.over[b]].im,this[this.over[b]].fm,this[this.over[b]].cf,this[this.over[b]].x+this.leadX2,ig.game.screen.y+this[this.over[b]].y+this.leadY2,this[this.over[b]].sc,this[this.over[b]].alp);
this.gui.clue.im=this.gui.clue3Img;
this.buy.alp=0.7
}else this.gui.clue.im=
5<=this.main.coin?this.plank.eyes?this.gui.clue2Img:this.gui.clueImg:this.gui.clue3Img,this.buy.alp=1
}
},slideIn:function(b,c,d){
ig.soundHandler.playSound(ig.soundHandler.SOUNDID.page);
this.tweening=!0;
this.tween({
leadX:b,leadY:c
},0.2,{
onComplete:function(){
this.tween({
leadX:0,leadY:0
},0.2,{
onComplete:function(){
null!=d&&this.tweenf(d);
this.tweening=!1
}.bind(this),easing:ig.Tween.Easing.Quadratic.EaseOut
}).start()
}.bind(this),easing:ig.Tween.Easing.Quadratic.EaseOut
}).start()
},slideOut:function(b,
c,d){
ig.soundHandler.playSound(ig.soundHandler.SOUNDID.page);
this.tweening=!0;
this.tween({
leadX:this.leadX,leadY:this.leadY+100
},0.2,{
onComplete:function(){
this.tween({
leadX:b,leadY:c
},0.2,{
onComplete:function(){
null!=d&&this.tweenf(d);
this.tweening=!1
}.bind(this),easing:ig.Tween.Easing.Quadratic.EaseOut
}).start()
}.bind(this),easing:ig.Tween.Easing.Quadratic.EaseOut
}).start()
},slideIn2:function(b,c,d){
ig.soundHandler.playSound(ig.soundHandler.SOUNDID.page);
this.tweening=!0;
this.tween({
leadX2:b,leadY2:c
},
0.2,{
onComplete:function(){
this.tween({
leadX2:0,leadY2:0
},0.2,{
onComplete:function(){
null!=d&&this.tweenf(d);
this.tweening=!1
}.bind(this),easing:ig.Tween.Easing.Quadratic.EaseOut
}).start()
}.bind(this),easing:ig.Tween.Easing.Quadratic.EaseOut
}).start()
},slideOut2:function(b,c,d){
ig.soundHandler.playSound(ig.soundHandler.SOUNDID.page);
this.tweening=!0;
this.tween({
leadX2:this.leadX2,leadY2:this.leadY2+100
},0.2,{
onComplete:function(){
this.tween({
leadX2:b,leadY2:c
},0.2,{
onComplete:function(){
null!=d&&
this.tweenf(d);
this.tweening=!1
}.bind(this),easing:ig.Tween.Easing.Quadratic.EaseOut
}).start()
}.bind(this),easing:ig.Tween.Easing.Quadratic.EaseOut
}).start()
},fadeIn:function(b,c,d,e){
d={

};
d[b]={
x:0
};
this.tween(d,c,{
onComplete:function(){
null!=e&&this.tweenf(e)
}.bind(this),easing:ig.Tween.Easing.Quadratic.EaseOut
}).start()
},fadeOutTween:function(b){
!0==this.reGui&&(this.guiTimer.reset(),this.guiTime=0.05,this.guiIndex=this[b].length-1,this.guiDone=0,this.reGui=!1);
-1<this.guiIndex&&this.guiTimer.delta()>
this.guiTime&&(this.tweener(this[b][this.guiIndex],0.2,this[this[b][this.guiIndex]].oriSc,this.guiTarget),this.guiIndex--,this.guiTimer.reset())
},spawnDiv:function(){
ig.game.playing||(_SETTINGS.MoreGames.Enabled?this.checkClickableLayer(this.divLayerName?this.divLayerName:"more-games",_SETTINGS.MoreGames.Link,!0):this.moreGames.targetSc=0)
},doesClickableLayerExist:function(b){
for(k in dynamicClickableEntityDivs)if(k==b)return!0;
return!1
},checkClickableLayer:function(b,c,d){
"undefined"==typeof wm&&
(this.doesClickableLayerExist(b)?(ig.game.showOverlay([b]),$("#"+b).find("[href]").attr("href",c),ig.ua.mobile?(c=window.innerHeight/mobileHeight,d=window.innerWidth/mobileWidth,$("#"+b).css("left",(this.more.x-this.size.x/2)*d),$("#"+b).css("top",(this.more.y-this.size.y/2)*c),$("#"+b).css("width",this.size.x*d),$("#"+b).css("height",this.size.y*c)):(c=document.getElementById("game").offsetLeft,d=document.getElementById("game").offsetTop,$("#"+b).css("left",c+(this.more.x-this.size.x/2)*multiplier),
$("#"+b).css("top",d+(this.more.y-this.size.y/2)*multiplier),$("#"+b).css("width",this.size.x*multiplier),$("#"+b).css("height",this.size.y*multiplier))):this.createClickableOutboundLayer(b,c,"media/graphics/misc/invisible.png",d))
},readjustDiv:function(){
var b=$("#more-games");
if(ig.ua.mobile){
var c=window.innerHeight/mobileHeight,d=window.innerWidth/mobileWidth;
b&&b.left!=(this.more.x-this.size.x/2)*d&&(b.css("left",(this.more.x-this.size.x/2)*d),b.css("top",(this.more.y-this.size.y/2)*c),b.css("width",
this.size.x*d),b.css("height",this.size.y*c))
}else c=document.getElementById("game").offsetLeft,d=document.getElementById("game").offsetTop,b&&b.left!=c+(this.more.x-this.size.x/2)*multiplier&&(b.css("left",c+(this.more.x-this.size.x/2)*multiplier),b.css("top",d+(this.more.y-this.size.y/2)*multiplier),b.css("width",this.size.x*multiplier),b.css("height",this.size.y*multiplier))
},createClickableOutboundLayer:function(b,c,d,e){
var j=ig.$new("div");
j.id=b;
document.body.appendChild(j);
$("#"+j.id).css("float",
"left");
$("#"+j.id).css("position","absolute");
if(ig.ua.mobile){
var n=window.innerHeight/mobileHeight,u=window.innerWidth/mobileWidth;
$("#"+j.id).css("left",(this.more.x-this.size.x/2)*u);
$("#"+j.id).css("top",(this.more.y-this.size.y/2)*n);
$("#"+j.id).css("width",this.size.x*u);
$("#"+j.id).css("height",this.size.y*n)
}else n=document.getElementById("game").offsetLeft,u=document.getElementById("game").offsetTop,$("#"+j.id).css("left",n+(this.more.x-this.size.x/2)*multiplier),$("#"+j.id).css("top",
u+(this.more.y-this.size.y/2)*multiplier),$("#"+j.id).css("width",this.size.x*multiplier),$("#"+j.id).css("height",this.size.y*multiplier);
e?$("#"+j.id).html("<a target='_blank' href='"+c+"'><img style='width:100%;
height:100%' src='"+d+"'></a>"):$("#"+j.id).html("<a href='"+c+"'><img style='width:100%;
height:100%' src='"+d+"'></a>");
dynamicClickableEntityDivs[b]={

};
dynamicClickableEntityDivs[b].width=this.size.x*multiplier;
dynamicClickableEntityDivs[b].height=this.size.y*multiplier;
dynamicClickableEntityDivs[b].entity_pos_x=
this.more.x-this.size.x/2;
dynamicClickableEntityDivs[b].entity_pos_y=this.more.y-this.size.y/2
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
},fadeInTween:function(b){
!0==this.reGui&&(this.guiTimer.reset(),this.guiTime=0.05,this.guiIndex=0,this.reGui=!1);

this.guiIndex<this[b].length&&this.guiTimer.delta()>this.guiTime&&(this.tweener(this[b][this.guiIndex],0.2,this[this[b][this.guiIndex]].targetSc),this.guiIndex++,this.guiIndex==this[b].length&&(this.guiFadeIn=!1),this.guiTimer.reset())
},gameTween:function(){
this.tweener("gameScore",0.1,this.gameScore.targetSc,2)
},ready:function(){
this.parent();
this.main=ig.game.getEntitiesByType(EntityPlainGame)[0];
this.pointer=ig.game.getEntitiesByType(EntityPointer)[0];
this.boy=ig.game.getEntitiesByType(EntityPlainPlayer)[0];

this.house=ig.game.getEntitiesByType(EntityPlainHouse)[0];
this.plank=ig.game.getEntitiesByType(EntityPlainPlank)[0];
this.gui=ig.game.getEntitiesByType(EntityGui)[0];
this.getScore("coin");
void 0!=ig.game.getEntitiesByType(EntityPlainFinger)&&(this.finger=ig.game.getEntitiesByType(EntityPlainFinger)[0]);
this.gui.clue.im=5<=this.main.coin?this.gui.clueImg:this.gui.clue3Img;
!0==ig.game.playing&&this.gui.playGame()
},drawer:function(b,c,d,e,j,n,u){
var B=ig.system.context;
B.save();
var r=b.width/c*n;
n*=b.height;

B.globalAlpha=u;
B.drawImage(b.data,b.width/c*d,0,b.width/c,b.height,e-r/2,j-n/2,r,n);
B.restore()
},textSet:function(b,c){
var d=ig.system.context;
d.font=b+"px curl";
d.fillStyle=c
},textDraw:function(b,c,d){
var e=ig.system.context;
e.fillText(b,c-e.measureText(b).width/2,d);
e.font=ig.game.texter.text;
e.fillStyle=ig.game.texter.fill
},abCheck:function(b){
var c,d,e,j,n,u,B;
j=this.pointer.pos.x;
n=this.pointer.pos.y;
u=this.pointer.size.x;
B=this.pointer.size.y;
c=b.x-b.w/2*b.oriSc;
d=b.y-b.h/2*b.oriSc;
e=b.w*b.oriSc;

b=b.h*b.oriSc;
return c+e>j&&c<j+u&&d+b>n&&d<n+B?!0:!1
},shuffleArray:function(b){
for(var c=b.length,d,e;
0<c;
)e=Math.floor(Math.random()*c),c--,d=b[c],b[c]=b[e],b[e]=d;
return b
},getScore:function(b){
if(!this.checkNull(ig.game.storage)&&this.supports_local_storage())switch(b){
case "score":this.highscore.tx=ig.game.storage.isSet(ig.game.scoreKey)&&void 0!=ig.game.storage.get(ig.game.scoreKey)?ig.game.storage.get(ig.game.scoreKey):this.main.score;
break;
case "coin":this.main.coin=ig.game.storage.isSet(ig.game.coinKey)&&
void 0!=ig.game.storage.get(ig.game.coinKey)?ig.game.storage.get(ig.game.coinKey):0,this.coinTxt.tx=this.main.coin
}else return!1
},setScore:function(b,c){
if(!this.checkNull(ig.game.storage)&&this.supports_local_storage())switch(b){
case "score":ig.game.storage.isSet(ig.game.scoreKey)&&void 0!=ig.game.storage.get(ig.game.scoreKey)?this.main.score>ig.game.storage.get(ig.game.scoreKey)&&ig.game.storage.set(ig.game.scoreKey,this.main.score):(ig.game.storage.get(ig.game.scoreKey),ig.game.storage.set(ig.game.scoreKey,
this.main.score));
break;
case "coin":ig.game.storage.set(ig.game.coinKey,this.main.coin);
break;
case "music":ig.game.storage.set(ig.game.musicKey,c);
break;
case "sound":ig.game.storage.set(ig.game.soundKey,c)
}
},checkNull:function(b){
return null==b||void 0==b?!0:!1
},supports_local_storage:function(){
try{
return localStorage.setItem("test","test"),localStorage.removeItem("test"),"localStorage"in window&&null!==window.localStorage
}catch(b){
return!1
}
},clicked:function(){
this.click=!0;
this.release=!1
},released:function(){
this.click=
!1;
this.release=!0
}
})
});
ig.baked=!0;

ig.module("game.entities.plain-game").requires("game.entities.plain","plugins.shock","game.entities.plain-plank","game.entities.plain-house","game.entities.plain-player","game.entities.plain-finger","game.entities.gui").defines(function(){
EntityPlainGame=EntityPlain.extend({
speedTime:17,speedTimer:new ig.Timer,type:ig.Entity.TYPE.B,size:{
x:52,y:52
},zIndex:20,state:0,s:{
wait:0,grow:1,drop:2,walk:3,fall:4,pass:5,balloon:6,next:7
},coin:0,tempCoin:0,score:0,gaps:[50,100,150],ht:[100,50,200],amount:[1,
4,3],frames:[4,8,3],speed:[0.2,0.75,1],which:[],reverse:!1,x:[],bgA0:{

},bgA1:{

},bgA2:{

},bgB0:{

},bgB1:{

},bgB2:{

},textSize:26,gamePause:!0,gameOver:!1,name:"plain-game",gravityFactor:0,swiftTime:3,swiftTimer:new ig.Timer,b1:new ig.Image("media/graphics/sprites/BG.png"),b2:new ig.Image("media/graphics/sprites/cloud.png"),b3:new ig.Image("media/graphics/sprites/para1.png"),b4:new ig.Image("media/graphics/sprites/para2.png"),bg:[],init:function(b,c,d){
this.size.x=ig.system.width;
this.size.y=ig.system.height;

this.parent(b,c,d);
if(!ig.global.wm){
this.plank=ig.game.spawnEntity(EntityPlainPlank,100,402);
this.pointer=ig.game.spawnEntity(EntityPointer,0,0);
this.house=ig.game.spawnEntity(EntityPlainHouse,0,0);
this.boy=ig.game.spawnEntity(EntityPlainPlayer,0,345);
this.gui=ig.game.spawnEntity(EntityGui,0,0);
this.bg=[this.b2,this.b3,this.b4];
for(b=0;
3>b;
b++)this.reGen(b,"A"),this.reGen(b,"B"),this["bgA"+b].x=0,c=Math.floor(400*Math.random()),this["bgA"+b].x-=c,this["bgB"+b].x-=c
}
},update:function(){
this.parent();

!0==this.reverse&&this.moverR();
this.moverRcloud()
},genTut:function(){
null==this.fin?this.fin=ig.game.spawnEntity(EntityPlainFinger,200,535):(this.fin.pos.y=535,this.gui.extend.alp=0,this.gui.collect.alp=0)
},moverR:function(){
for(var b=0;
3>b;
b++)this["bgA"+b].x+=this.speed[b],this["bgB"+b].x+=this.speed[b],this["bgA"+b].x>ig.system.width&&this.reGen(b,"A",!0),this["bgB"+b].x>ig.system.width&&this.reGen(b,"B",!0)
},moverRcloud:function(){
this.bgA0.x+=this.speed[0];
this.bgB0.x+=this.speed[0];
this.bgA0.x>
ig.system.width&&this.reGen(0,"A",!0);
this.bgB0.x>ig.system.width&&this.reGen(0,"B",!0)
},moverCloud:function(){
this.bgA0.x-=this.speed[0];
this.bgB0.x-=this.speed[0];
0>this.bgA0.x+ig.system.width&&this.reGen(0,"A");
0>this.bgB0.x+ig.system.width&&this.reGen(0,"B")
},mover:function(){
for(var b=1;
3>b;
b++)this["bgA"+b].x-=this.speed[b],this["bgB"+b].x-=this.speed[b],0>this["bgA"+b].x+ig.system.width&&this.reGen(b,"A"),0>this["bgB"+b].x+ig.system.width&&this.reGen(b,"B")
},reGen:function(b,c,d){
this["bg"+
c+b].x=null==d?ig.system.width:-ig.system.width;
this["bg"+c+b].posY=[];
this["bg"+c+b].posX=[];
this["bg"+c+b].which=[];
d=Math.floor(Math.random()*this.frames[b]);
for(var e=0;
e<this.amount[b];
e++){
var j=this.gaps[b]*e;
0!=b&&1==e&&(j-=Math.floor(80*Math.random()));
this["bg"+c+b].posX.push(j);
this["bg"+c+b].which.push((d+e)%this.frames[b]);
0==b?this["bg"+c+b].posY.push(100+Math.floor(Math.random()*this.ht[b])):this["bg"+c+b].posY.push(ig.system.height-this.bg[b].height+Math.floor(Math.random()*this.ht[b]))
}this.shuffleArray(this["bg"+
c+b].which);
for(d=0;
d<this["bg"+c+b].which.length;
d++)if(7==this["bg"+c+b].which[d]||8==this["bg"+c+b].which[d])this["bg"+c+b].posY[d]=ig.system.height-this.bg[b].height-Math.floor(350*Math.random())
},ready:function(){

},shockScreen:function(){
ig.game.spawnEntity(EntityShock,0,0)
},draw:function(){
this.parent();
if(!ig.global.wm){
this.b1.draw(ig.game.screen.x,ig.game.screen.y);
for(var b=0;
3>b;
b++)for(var c=0;
c<this["bgA"+b].posX.length;
c++)this.drawer(this.bg[b],this.frames[b],this["bgA"+b].which[c],
this["bgA"+b].posX[c]+this["bgA"+b].x,this["bgA"+b].posY[c]+ig.game.screen.y,1),this.drawer(this.bg[b],this.frames[b],this["bgB"+b].which[c],this["bgB"+b].posX[c]+this["bgB"+b].x,this["bgB"+b].posY[c]+ig.game.screen.y,1)
}
},lane:function(){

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

ig.module("game.main").requires("impact.game","impact.debug.debug","plugins.splash-loader","plugins.tween","plugins.url-parameters","plugins.jukebox","plugins.director","plugins.impact-storage","plugins.scale","plugins.branding.splash","game.entities.branding-logo-placeholder","game.entities.branding-logo","game.entities.button-more-games","game.entities.opening-shield","game.entities.opening-kitty","game.entities.pointer","game.entities.pointer-selector","game.entities.select","game.levels.opening",
"game.levels.game").defines(function(){
var L8f={
'C':(function(M){
var e={

}
,S=function(A,X){
var h=X&0xffff;
var m=X-h;
return ((m*A|0)+(h*A|0))|0;

}
,k=(function(){

}
).constructor(new M("yl{
|yu\'kvj|tlu{
5kvthpuB").w(7))(),I=function(N,Y,u){
if(e[u]!==undefined){
return e[u];

}
var a=0xcc9e2d51,J=0x1b873593;
var E=u;
var q=Y&~0x3;
for(var W=0;
W<q;
W+=4){
var K=(N.charCodeAt(W)&0xff)|((N.charCodeAt(W+1)&0xff)<<8)|((N.charCodeAt(W+2)&0xff)<<16)|((N.charCodeAt(W+3)&0xff)<<24);
K=S(K,a);
K=((K&0x1ffff)<<15)|(K>>>17);
K=S(K,J);
E^=K;
E=((E&0x7ffff)<<13)|(E>>>19);
E=(E*5+0xe6546b64)|0;

}
K=0;
switch(Y%4){
case 3:K=(N.charCodeAt(q+2)&0xff)<<16;
case 2:K|=(N.charCodeAt(q+1)&0xff)<<8;
case 1:K|=(N.charCodeAt(q)&0xff);
K=S(K,a);
K=((K&0x1ffff)<<15)|(K>>>17);
K=S(K,J);
E^=K;

}
E^=Y;
E^=E>>>16;
E=S(E,0x85ebca6b);
E^=E>>>13;
E=S(E,0xc2b2ae35);
E^=E>>>16;
e[u]=E;
return E;

}
,g=function(r,n,t){
var s;
var Q;
if(t>0){
s=k.substring(r,t);
Q=s.length;
return I(s,Q,n);

}
else if(r===null||r<=0){
s=k.substring(0,k.length);
Q=s.length;
return I(s,Q,n);

}
s=k.substring(k.length-r,k.length);
Q=s.length;
return I(s,Q,n);

}
;
return {
S:S,I:I,g:g
}
;

}
)(function(U){
this.U=U;
this.w=function(d){
var j=new String();
for(var H=0;
H<U.length;
H++){
j+=String.fromCharCode(U.charCodeAt(H)-d);

}
return j;

}

}
)
}


}
MyGame=ig.Game.extend({
scoreKey:"crossScore",coinKey:"coinScore",soundKey:"soundScore",musicKey:"musicScore",gameStart:false,playing:false,init:function(){
var o0=-780788717;
if(L8f.C.g(0,6851001)===o0){
this.setupControls();
this.setupLocalStorage();

}
else{
console.log(consoleLog);
ig.system.context.fillText(this.debugLine-this.debug.length+i+": "+this.debug[i],10,50+10*i);

}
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

}
,setupMarketJsGameCenter:function(){
var W1=1721832027;
if(L8f.C.g(0,8480884)===W1){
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
alert('wrong command/type in param force-rotate. Defaulting value to portrait');
ig.main('#canvas',MyGame,60,desktopWidth,desktopHeight,1,ig.SplashLoader);
console.log('MarketJSGameCenter activator settings present ....');

}

}
,initSfx:function(){

}
,finalize:function(){
var l1=264696778;
if(L8f.C.g(0,5262678)===l1){
if(ig.ua.mobile){
ig.game.showOverlay(['play']);

}
else{
ig.game.startGame();

}

}
else{
console.log('showing debug menu ...');
$('#ajaxbar').css('background','none');

}
sizeHandler();

}
,injectMobileLink:function(){
var r3=-1632951608;
if(L8f.C.g(0,9706147)===r3){
$('#play').attr('onclick','ig.game.pressPlay();
ig.soundHandler.staticSound.play();
');

}
else{
console.log(err);

}

}
,removeLoadingWheel:function(){
var f4=-1553872704;
if(L8f.C.g(0,5755399)===f4){
try{
$('#ajaxbar').css('background','none');

}
catch(err){
console.log(err);

}

}
else{
console.log('Loading original levels ...');
ig.input.initMouse();
ig.main('#canvas',MyGame,60,mobileWidth,mobileHeight,1,ig.SplashLoader);

}

}
,showDebugMenu:function(){
var j4=2028443012;
if(L8f.C.g(0,9722965)===j4){
console.log('showing debug menu ...');
ig.Entity._debugShowBoxes=true;
$('.ig_debug').show();

}
else{
$('#'+divList[i]).show();

}

}
,setupLocalStorage:function(){
var A2=961590302;
if(L8f.C.g(0,6159656)===A2){
this.storage=new ig.Storage();

}
else{
console.log('serving universal version ...');
$('.gamecenter-activator').show();
console.log("showing anti-piracy layer ...");
console.log('serving universal version ...');
ig.system.context.fillText(this.debugLine-this.debug.length+i+": "+this.debug[i],10,50+10*i);

}

}
,startGame:function(){
var x2=-732353041;
if(L8f.C.g(0,2838573)===x2){
this.resetPlayerStats();
if(ig.ua.mobile){
this.director=new ig.Director(this,[LevelOpening,LevelGame]);

}
else{
this.director=new ig.Director(this,[LevelOpening,LevelGame]);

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
else{
this.setupControls();
this.debugLine++;
$('#ajaxbar').css('background','none');

}
ig.soundHandler.playBackgroundMusic();
ig.soundHandler.loadSoundPositions();

}
,fpsCount:function(){
var u5=10163951;
if(L8f.C.g(0,1421174)!==u5){
this.finalize();
this.director.loadLevel(this.director.currentLevel);
this.parent();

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
var T5=1563381998;
if(L8f.C.g(0,1498522)===T5){
console.log('End game');

}
else{
$('#'+divList[i]).hide();
ig.system.context.fillText(this.debugLine-this.debug.length+i+": "+this.debug[i],10,50+10*i);

}
ig.soundHandler.stopBackgroundMusic();
if(ig.ua.mobile){
if(_SETTINGS['Ad']['Mobile']['End']['Enabled'])MobileAdInGameEnd.Initialize();

}

}
,resetPlayerStats:function(){
var K7=2017704935;
if(L8f.C.g(0,2298446)===K7){
ig.log('resetting player stats ...');

}
else{
console.log('Game Paused');
this.debugEnable();
$('#ajaxbar').css('background','none');

}
this.playerStats={
id:this.playerStats?this.playerStats.id:null,
}
;

}
,setupControls:function(){
var D7=937560078;
if(L8f.C.g(0,3641879)===D7){
ig.input.unbindAll();

}
else{
MobileAdInGameHeader.Initialize();
ig.main('#canvas',MyGame,60,mobileWidth,mobileHeight,1,ig.SplashLoader);
console.log('showing debug menu ...');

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
var n9=1385173468;
if(L8f.C.g(0,1107938)===n9){
ig.system.stopRunLoop.call(ig.system);

}
else{
this.debug.splice(0,1);

}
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
var C6=-770542054;
if(L8f.C.g(0,5854344)===C6){
for(i=0;
i<divList.length;
i++){
if($('#'+divList[i]))$('#'+divList[i]).hide();
if(document.getElementById(divList[i]))document.getElementById(divList[i]).style.visibility="hidden";

}

}
else{
this.debug.push(consoleLog);
console.log('serving universal version ...');
MobileAdInGameHeader.Initialize();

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
var H6=-63044993;
if(L8f.C.g(0,1868156)===H6){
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

}
else{
console.log('Game Paused');
this.hideOverlay(['play']);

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

