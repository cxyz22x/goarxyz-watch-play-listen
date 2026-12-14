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
MarketJSGameCenter:{
Activator:{
Enabled:!1,Position:{
Top:"15%",Left:"0"
}
},API:{
Enabled:!1,Log:{
Events:{
InitializeGame:!0,EndGame:!0,Level:{
Begin:!0,End:!0,Win:!0,Lose:!0,Draw:!0
}
}
}
}
},API:{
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
Enabled:!1,Duration:5,
Width:320,Height:50,Rotation:{
Enabled:!1,Weight:{
MobileAdInGameHeader:40,MobileAdInGameHeader2:40,MobileAdInGameHeader3:20
}
}
},Footer:{
Enabled:!1,Duration:5,Width:320,Height:50,Rotation:{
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
Enabled:!0,
Link:"http://google.com",LinkEnabled:!0,Width:166,Height:61
}
},Branding:{
Splash:{
Enabled:!1
},Logo:{
Enabled:!1,Link:"http://google.com",LinkEnabled:!1,Width:280,Height:34
}
},MoreGames:{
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
function d(b,l,y){
if(y===c&&1===b.nodeType)if(y="data-"+l.replace(sc,"-$1").toLowerCase(),y=b.getAttribute(y),"string"==typeof y){
try{
y="true"===y?!0:"false"===y?!1:"null"===y?null:+y+""===y?+y:tc.test(y)?f.parseJSON(y):y
}catch(d){

}f.data(b,l,y)
}else y=c;
return y
}function e(b){
for(var l in b)if(!("data"===l&&f.isEmptyObject(b[l]))&&"toJSON"!==l)return!1;
return!0
}function g(){
return!1
}function j(){
return!0
}function q(b){
return!b||!b.parentNode||11===b.parentNode.nodeType
}function t(b,
l){
do b=b[l];
while(b&&1!==b.nodeType);
return b
}function n(b,l,c){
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
if(uc.test(l))return f.filter(l,d,!c);
l=f.filter(l,d)
}return f.grep(b,function(b){
return 0<=f.inArray(b,l)===c
})
}function s(b){
var l=wb.split("|");
b=b.createDocumentFragment();
if(b.createElement)for(;
l.length;
)b.createElement(l.pop());

return b
}function r(b,l){
if(1===l.nodeType&&f.hasData(b)){
var c,d,O;
d=f._data(b);
var e=f._data(l,d),x=d.events;
if(x)for(c in delete e.handle,e.events={

},x){
d=0;
for(O=x[c].length;
d<O;
d++)f.event.add(l,c,x[c][d])
}e.data&&(e.data=f.extend({

},e.data))
}
}function m(b,l){
var c;
1===l.nodeType&&(l.clearAttributes&&l.clearAttributes(),l.mergeAttributes&&l.mergeAttributes(b),c=l.nodeName.toLowerCase(),"object"===c?(l.parentNode&&(l.outerHTML=b.outerHTML),f.support.html5Clone&&b.innerHTML&&!f.trim(l.innerHTML)&&
(l.innerHTML=b.innerHTML)):"input"===c&&xb.test(b.type)?(l.defaultChecked=l.checked=b.checked,l.value!==b.value&&(l.value=b.value)):"option"===c?l.selected=b.defaultSelected:"input"===c||"textarea"===c?l.defaultValue=b.defaultValue:"script"===c&&l.text!==b.text&&(l.text=b.text),l.removeAttribute(f.expando))
}function p(b){
return"undefined"!=typeof b.getElementsByTagName?b.getElementsByTagName("*"):"undefined"!=typeof b.querySelectorAll?b.querySelectorAll("*"):[]
}function v(b){
xb.test(b.type)&&(b.defaultChecked=
b.checked)
}function H(b,l){
if(l in b)return l;
for(var c=l.charAt(0).toUpperCase()+l.slice(1),f=l,d=yb.length;
d--;
)if(l=yb[d]+c,l in b)return l;
return f
}function K(b,l){
return b=l||b,"none"===f.css(b,"display")||!f.contains(b.ownerDocument,b)
}function C(b,l){
for(var c,d,e=[],B=0,x=b.length;
B<x;
B++)c=b[B],c.style&&(e[B]=f._data(c,"olddisplay"),l?(!e[B]&&"none"===c.style.display&&(c.style.display=""),""===c.style.display&&K(c)&&(e[B]=f._data(c,"olddisplay",P(c.nodeName)))):(d=Q(c,"display"),!e[B]&&"none"!==
d&&f._data(c,"olddisplay",d)));
for(B=0;
B<x;
B++)if(c=b[B],c.style&&(!l||"none"===c.style.display||""===c.style.display))c.style.display=l?e[B]||"":"none";
return b
}function A(b,l,c){
return(b=vc.exec(l))?Math.max(0,b[1]-(c||0))+(b[2]||"px"):l
}function Xa(b,l,c,d){
l=c===(d?"border":"content")?4:"width"===l?1:0;
for(var e=0;
4>l;
l+=2)"margin"===c&&(e+=f.css(b,c+ea[l],!0)),d?("content"===c&&(e-=parseFloat(Q(b,"padding"+ea[l]))||0),"margin"!==c&&(e-=parseFloat(Q(b,"border"+ea[l]+"Width"))||0)):(e+=parseFloat(Q(b,
"padding"+ea[l]))||0,"padding"!==c&&(e+=parseFloat(Q(b,"border"+ea[l]+"Width"))||0));
return e
}function E(b,l,c){
var d="width"===l?b.offsetWidth:b.offsetHeight,e=!0,B=f.support.boxSizing&&"border-box"===f.css(b,"boxSizing");
if(0>=d||null==d){
d=Q(b,l);
if(0>d||null==d)d=b.style[l];
if(ya.test(d))return d;
e=B&&(f.support.boxSizingReliable||d===b.style[l]);
d=parseFloat(d)||0
}return d+Xa(b,l,c||(B?"border":"content"),e)+"px"
}function P(b){
if(Ya[b])return Ya[b];
var l=f("<"+b+">").appendTo(z.body),c=l.css("display");

l.remove();
if("none"===c||""===c){
la=z.body.appendChild(la||f.extend(z.createElement("iframe"),{
frameBorder:0,width:0,height:0
}));
if(!ma||!la.createElement)ma=(la.contentWindow||la.contentDocument).document,ma.write("<!doctype html><html><body>"),ma.close();
l=ma.body.appendChild(ma.createElement(b));
c=Q(l,"display");
z.body.removeChild(la)
}return Ya[b]=c,c
}function L(b,l,c,d){
var e;
if(f.isArray(l))f.each(l,function(l,f){
c||wc.test(b)?d(b,f):L(b+"["+("object"==typeof f?l:"")+"]",f,c,d)
});
else if(!c&&
"object"===f.type(l))for(e in l)L(b+"["+e+"]",l[e],c,d);
else d(b,l)
}function za(b){
return function(l,c){
"string"!=typeof l&&(c=l,l="*");
var d,e,B=l.toLowerCase().split(fa),x=0,m=B.length;
if(f.isFunction(c))for(;
x<m;
x++)d=B[x],(e=/^\+/.test(d))&&(d=d.substr(1)||"*"),d=b[d]=b[d]||[],d[e?"unshift":"push"](c)
}
}function na(b,l,y,d,f,e){
f=f||l.dataTypes[0];
e=e||{

};
e[f]=!0;
var x;
f=b[f];
for(var m=0,g=f?f.length:0,j=b===Za;
m<g&&(j||!x);
m++)x=f[m](l,y,d),"string"==typeof x&&(!j||e[x]?x=c:(l.dataTypes.unshift(x),
x=na(b,l,y,d,x,e)));
return(j||!x)&&!e["*"]&&(x=na(b,l,y,d,"*",e)),x
}function sa(b,l){
var y,d,e=f.ajaxSettings.flatOptions||{

};
for(y in l)l[y]!==c&&((e[y]?b:d||(d={

}))[y]=l[y]);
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
}function Bb(b,l,c){
var d,e=0,B=Ba.length,x=f.Deferred().always(function(){
delete m.elem
}),m=function(){
for(var l=Aa||Ab(),l=Math.max(0,g.startTime+g.duration-l),c=1-(l/g.duration||0),y=
0,d=g.tweens.length;
y<d;
y++)g.tweens[y].run(c);
return x.notifyWith(b,[g,c,l]),1>c&&d?l:(x.resolveWith(b,[g]),!1)
},g=x.promise({
elem:b,props:f.extend({

},l),opts:f.extend(!0,{
specialEasing:{

}
},c),originalProperties:l,originalOptions:c,startTime:Aa||Ab(),duration:c.duration,tweens:[],createTween:function(l,c){
var y=f.Tween(b,g.opts,l,c,g.opts.specialEasing[l]||g.opts.easing);
return g.tweens.push(y),y
},stop:function(l){
for(var c=0,y=l?g.tweens.length:0;
c<y;
c++)g.tweens[c].run(1);
return l?x.resolveWith(b,
[g,l]):x.rejectWith(b,[g,l]),this
}
});
l=g.props;
c=g.opts.specialEasing;
var j,p,n,v;
for(d in l)if(j=f.camelCase(d),p=c[j],n=l[d],f.isArray(n)&&(p=n[1],n=l[d]=n[0]),d!==j&&(l[j]=n,delete l[d]),(v=f.cssHooks[j])&&"expand"in v)for(d in n=v.expand(n),delete l[j],n)d in l||(l[d]=n[d],c[d]=p);
else c[j]=p;
for(;
e<B;
e++)if(d=Ba[e].call(g,b,l,g.opts))return d;
var s=g;
f.each(l,function(b,u){
for(var l=(ta[b]||[]).concat(ta["*"]),c=0,y=l.length;
c<y&&!l[c].call(s,b,u);
c++);

});
return f.isFunction(g.opts.start)&&g.opts.start.call(b,
g),f.fx.timer(f.extend(m,{
anim:g,queue:g.opts.queue,elem:b
})),g.progress(g.opts.progress).done(g.opts.done,g.opts.complete).fail(g.opts.fail).always(g.opts.always)
}function S(b,l,c,d,f){
return new S.prototype.init(b,l,c,d,f)
}function Ca(b,l){
var c,d={
height:b
},f=0;
for(l=l?1:0;
4>f;
f+=2-l)c=ea[f],d["margin"+c]=d["padding"+c]=b;
return l&&(d.opacity=d.width=b),d
}function Cb(b){
return f.isWindow(b)?b:9===b.nodeType?b.defaultView||b.parentWindow:!1
}var Db,Da,z=b.document,yc=b.location,zc=b.navigator,Ac=
b.jQuery,Bc=b.$,Eb=Array.prototype.push,aa=Array.prototype.slice,Fb=Array.prototype.indexOf,Cc=Object.prototype.toString,$a=Object.prototype.hasOwnProperty,ab=String.prototype.trim,f=function(b,l){
return new f.fn.init(b,l,Db)
},Ea=/[\-+]?(?:\d*\.|)\d+(?:[eE][\-+]?\d+|)/.source,Dc=/\S/,fa=/\s+/,Ec=/^[\s\uFEFF\xA0]+|[\s\uFEFF\xA0]+$/g,Fc=/^(?:[^#<]*(<[\w\W]+>)[^>]*$|#([\w\-]*)$)/,Gb=/^<(\w+)\s*\/?>(?:<\/\1>|)$/,Gc=/^[\],:{

}\s]*$/,Hc=/(?:^|:|,)(?:\s*\[)+/g,Ic=/\\(?:["\\\/bfnrt]|u[\da-fA-F]{
4
})/g,Jc=/"[^"\\\r\n]*"|true|false|null|-?(?:\d\d*\.|)\d+(?:[eE][\-+]?\d+|)/g,
Kc=/^-ms-/,Lc=/-([\da-z])/gi,Mc=function(b,l){
return(l+"").toUpperCase()
},Fa=function(){
z.addEventListener?(z.removeEventListener("DOMContentLoaded",Fa,!1),f.ready()):"complete"===z.readyState&&(z.detachEvent("onreadystatechange",Fa),f.ready())
},Hb={

};
f.fn=f.prototype={
constructor:f,init:function(b,l,d){
var M,e;
if(!b)return this;
if(b.nodeType)return this.context=this[0]=b,this.length=1,this;
if("string"==typeof b){
"<"===b.charAt(0)&&">"===b.charAt(b.length-1)&&3<=b.length?M=[null,b,null]:M=Fc.exec(b);

if(M&&(M[1]||!l)){
if(M[1])return l=l instanceof f?l[0]:l,e=l&&l.nodeType?l.ownerDocument||l:z,b=f.parseHTML(M[1],e,!0),Gb.test(M[1])&&f.isPlainObject(l)&&this.attr.call(b,l,!0),f.merge(this,b);
if((l=z.getElementById(M[2]))&&l.parentNode){
if(l.id!==M[2])return d.find(b);
this.length=1;
this[0]=l
}return this.context=z,this.selector=b,this
}return!l||l.jquery?(l||d).find(b):this.constructor(l).find(b)
}return f.isFunction(b)?d.ready(b):(b.selector!==c&&(this.selector=b.selector,this.context=b.context),f.makeArray(b,
this))
},selector:"",jquery:"1.8.2",length:0,size:function(){
return this.length
},toArray:function(){
return aa.call(this)
},get:function(b){
return null==b?this.toArray():0>b?this[this.length+b]:this[b]
},pushStack:function(b,l,c){
b=f.merge(this.constructor(),b);
return b.prevObject=this,b.context=this.context,"find"===l?b.selector=this.selector+(this.selector?" ":"")+c:l&&(b.selector=this.selector+"."+l+"("+c+")"),b
},each:function(b,l){
return f.each(this,b,l)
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
return this.pushStack(f.map(this,function(l,c){
return b.call(l,c,l)
}))
},end:function(){
return this.prevObject||this.constructor(null)
},push:Eb,sort:[].sort,splice:[].splice
};
f.fn.init.prototype=f.fn;
f.extend=f.fn.extend=function(){
var b,
l,d,M,e,B,x=arguments[0]||{

},m=1,g=arguments.length,j=!1;
"boolean"==typeof x&&(j=x,x=arguments[1]||{

},m=2);
"object"!=typeof x&&!f.isFunction(x)&&(x={

});
for(g===m&&(x=this,--m);
m<g;
m++)if(null!=(b=arguments[m]))for(l in b)d=x[l],M=b[l],x!==M&&(j&&M&&(f.isPlainObject(M)||(e=f.isArray(M)))?(e?(e=!1,B=d&&f.isArray(d)?d:[]):B=d&&f.isPlainObject(d)?d:{

},x[l]=f.extend(j,B,M)):M!==c&&(x[l]=M));
return x
};
f.extend({
noConflict:function(u){
return b.$===f&&(b.$=Bc),u&&b.jQuery===f&&(b.jQuery=Ac),f
},isReady:!1,
readyWait:1,holdReady:function(b){
b?f.readyWait++:f.ready(!0)
},ready:function(b){
if(!(!0===b?--f.readyWait:f.isReady)){
if(!z.body)return setTimeout(f.ready,1);
f.isReady=!0;
!0!==b&&0<--f.readyWait||(Da.resolveWith(z,[f]),f.fn.trigger&&f(z).trigger("ready").off("ready"))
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
return null==b?String(b):Hb[Cc.call(b)]||"object"
},isPlainObject:function(b){
if(!b||"object"!==f.type(b)||b.nodeType||f.isWindow(b))return!1;
try{
if(b.constructor&&!$a.call(b,"constructor")&&!$a.call(b.constructor.prototype,"isPrototypeOf"))return!1
}catch(l){
return!1
}for(var d in b);
return d===c||$a.call(b,d)
},isEmptyObject:function(b){
for(var l in b)return!1;
return!0
},error:function(b){
throw Error(b);

},parseHTML:function(b,l,c){
var d;
return!b||"string"!=typeof b?null:("boolean"==
typeof l&&(c=l,l=0),l=l||z,(d=Gb.exec(b))?[l.createElement(d[1])]:(d=f.buildFragment([b],l,c?null:[]),f.merge([],(d.cacheable?f.clone(d.fragment):d.fragment).childNodes)))
},parseJSON:function(u){
if(!u||"string"!=typeof u)return null;
u=f.trim(u);
if(b.JSON&&b.JSON.parse)return b.JSON.parse(u);
if(Gc.test(u.replace(Ic,"@").replace(Jc,"]").replace(Hc,"")))return(new Function("return "+u))();
f.error("Invalid JSON: "+u)
},parseXML:function(u){
var l,d;
if(!u||"string"!=typeof u)return null;
try{
b.DOMParser?
(d=new DOMParser,l=d.parseFromString(u,"text/xml")):(l=new ActiveXObject("Microsoft.XMLDOM"),l.async="false",l.loadXML(u))
}catch(M){
l=c
}return(!l||!l.documentElement||l.getElementsByTagName("parsererror").length)&&f.error("Invalid XML: "+u),l
},noop:function(){

},globalEval:function(u){
u&&Dc.test(u)&&(b.execScript||function(u){
b.eval.call(b,u)
})(u)
},camelCase:function(b){
return b.replace(Kc,"ms-").replace(Lc,Mc)
},nodeName:function(b,l){
return b.nodeName&&b.nodeName.toLowerCase()===l.toLowerCase()
},
each:function(b,l,d){
var M,e=0,B=b.length,x=B===c||f.isFunction(b);
if(d)if(x)for(M in b){
if(!1===l.apply(b[M],d))break
}else for(;
e<B&&!1!==l.apply(b[e++],d);
);
else if(x)for(M in b){
if(!1===l.call(b[M],M,b[M]))break
}else for(;
e<B&&!1!==l.call(b[e],e,b[e++]);
);
return b
},trim:ab&&!ab.call("\ufeff\u00a0")?function(b){
return null==b?"":ab.call(b)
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
var d=l.length,f=b.length,e=0;
if("number"==typeof d)for(;
e<d;
e++)b[f++]=l[e];
else for(;
l[e]!==c;
)b[f++]=l[e++];
return b.length=f,b
},grep:function(b,l,c){
var d,f=[],e=0,x=b.length;
for(c=!!c;
e<x;
e++)d=!!l(b[e],e),c!==d&&f.push(b[e]);
return f
},map:function(b,l,d){
var e,
O,m=[],x=0,g=b.length;
if(b instanceof f||g!==c&&"number"==typeof g&&(0<g&&b[0]&&b[g-1]||0===g||f.isArray(b)))for(;
x<g;
x++)e=l(b[x],x,d),null!=e&&(m[m.length]=e);
else for(O in b)e=l(b[O],O,d),null!=e&&(m[m.length]=e);
return m.concat.apply([],m)
},guid:1,proxy:function(b,l){
var d,e,O;
return"string"==typeof l&&(d=b[l],l=b,b=d),f.isFunction(b)?(e=aa.call(arguments,2),O=function(){
return b.apply(l,e.concat(aa.call(arguments)))
},O.guid=b.guid=b.guid||f.guid++,O):c
},access:function(b,l,d,e,O,m,x){
var g,j=
null==d,p=0,n=b.length;
if(d&&"object"==typeof d){
for(p in d)f.access(b,l,p,d[p],1,m,e);
O=1
}else if(e!==c){
g=x===c&&f.isFunction(e);
j&&(g?(g=l,l=function(b,u,l){
return g.call(f(b),l)
}):(l.call(b,e),l=null));
if(l)for(;
p<n;
p++)l(b[p],d,g?e.call(b[p],p,l(b[p],d)):e,x);
O=1
}return O?b:j?l.call(b):n?l(b[0],d):m
},now:function(){
return(new Date).getTime()
}
});
f.ready.promise=function(u){
if(!Da)if(Da=f.Deferred(),"complete"===z.readyState)setTimeout(f.ready,1);
else if(z.addEventListener)z.addEventListener("DOMContentLoaded",
Fa,!1),b.addEventListener("load",f.ready,!1);
else{
z.attachEvent("onreadystatechange",Fa);
b.attachEvent("onload",f.ready);
var l=!1;
try{
l=null==b.frameElement&&z.documentElement
}catch(c){

}l&&l.doScroll&&function O(){
if(!f.isReady){
try{
l.doScroll("left")
}catch(b){
return setTimeout(O,50)
}f.ready()
}
}()
}return Da.promise(u)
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
l=(f.each(l.split(fa),function(b,u){
d[u]=!0
}),d)
}
}else l=f.extend({

},b);
b=l;
var e,O,m,x,g,j,p=[],n=!b.once&&[],v=function(l){
e=b.memory&&l;
O=!0;
j=x||0;
x=0;
g=p.length;
for(m=!0;
p&&j<g;
j++)if(!1===p[j].apply(l[0],l[1])&&b.stopOnFalse){
e=!1;
break
}m=!1;
p&&(n?n.length&&v(n.shift()):e?p=[]:s.disable())
},s={
add:function(){
if(p){
var l=p.length;
(function xc(l){
f.each(l,function(l,c){
var d=f.type(c);
"function"===d&&(!b.unique||!s.has(c))?p.push(c):c&&c.length&&"string"!==
d&&xc(c)
})
})(arguments);
m?g=p.length:e&&(x=l,v(e))
}return this
},remove:function(){
return p&&f.each(arguments,function(b,u){
for(var l;
-1<(l=f.inArray(u,p,l));
)p.splice(l,1),m&&(l<=g&&g--,l<=j&&j--)
}),this
},has:function(b){
return-1<f.inArray(b,p)
},empty:function(){
return p=[],this
},disable:function(){
return p=n=e=c,this
},disabled:function(){
return!p
},lock:function(){
return n=c,e||s.disable(),this
},locked:function(){
return!n
},fireWith:function(b,u){
return u=u||[],u=[b,u.slice?u.slice():u],p&&(!O||n)&&
(m?n.push(u):v(u)),this
},fire:function(){
return s.fireWith(this,arguments),this
},fired:function(){
return!!O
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
return e.done(arguments).fail(arguments),this
},then:function(){
var b=arguments;
return f.Deferred(function(u){
f.each(l,function(l,
c){
var d=c[0],y=b[l];
e[c[1]](f.isFunction(y)?function(){
var b=y.apply(this,arguments);
b&&f.isFunction(b.promise)?b.promise().done(u.resolve).fail(u.reject).progress(u.notify):u[d+"With"](this===e?u:this,[b])
}:u[d])
});
b=null
}).promise()
},promise:function(b){
return null!=b?f.extend(b,d):d
}
},e={

};
return d.pipe=d.then,f.each(l,function(b,u){
var f=u[2],m=u[3];
d[u[1]]=f.add;
m&&f.add(function(){
c=m
},l[b^1][2].disable,l[2][2].lock);
e[u[0]]=f.fire;
e[u[0]+"With"]=f.fireWith
}),d.promise(e),b&&b.call(e,e),e
},
when:function(b){
var l=0,c=aa.call(arguments),d=c.length,e=1!==d||b&&f.isFunction(b.promise)?d:0,m=1===e?b:f.Deferred(),x=function(b,u,l){
return function(c){
u[b]=this;
l[b]=1<arguments.length?aa.call(arguments):c;
l===g?m.notifyWith(u,l):--e||m.resolveWith(u,l)
}
},g,j,p;
if(1<d){
g=Array(d);
j=Array(d);
for(p=Array(d);
l<d;
l++)c[l]&&f.isFunction(c[l].promise)?c[l].promise().done(x(l,p,c)).fail(m.reject).progress(x(l,j,g)):--e
}return e||m.resolveWith(p,c),m.promise()
}
});
var Nc=f,bb,N,Ga,ga,Ha,Ia,T,ha,Ja,cb,
ua,Jb,I=z.createElement("div");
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
Ha=z.createElement("select");
Ia=Ha.appendChild(z.createElement("option"));
T=I.getElementsByTagName("input")[0];
N={
leadingWhitespace:3===I.firstChild.nodeType,tbody:!I.getElementsByTagName("tbody").length,htmlSerialize:!!I.getElementsByTagName("link").length,
style:/top/.test(ga.getAttribute("style")),hrefNormalized:"/a"===ga.getAttribute("href"),opacity:/^0.5/.test(ga.style.opacity),cssFloat:!!ga.style.cssFloat,checkOn:"on"===T.value,optSelected:Ia.selected,getSetAttribute:"t"!==I.className,enctype:!!z.createElement("form").enctype,html5Clone:"<:nav></:nav>"!==z.createElement("nav").cloneNode(!0).outerHTML,boxModel:"CSS1Compat"===z.compatMode,submitBubbles:!0,changeBubbles:!0,focusinBubbles:!1,deleteExpando:!0,noCloneEvent:!0,inlineBlockNeedsLayout:!1,
shrinkWrapBlocks:!1,reliableMarginRight:!0,boxSizingReliable:!0,pixelPosition:!1
};
T.checked=!0;
N.noCloneChecked=T.cloneNode(!0).checked;
Ha.disabled=!0;
N.optDisabled=!Ia.disabled;
try{
delete I.test
}catch(Pd){
N.deleteExpando=!1
}!I.addEventListener&&I.attachEvent&&I.fireEvent&&(I.attachEvent("onclick",Jb=function(){
N.noCloneEvent=!1
}),I.cloneNode(!0).fireEvent("onclick"),I.detachEvent("onclick",Jb));
T=z.createElement("input");
T.value="t";
T.setAttribute("type","radio");
N.radioValue="t"===T.value;
T.setAttribute("checked",
"checked");
T.setAttribute("name","t");
I.appendChild(T);
ha=z.createDocumentFragment();
ha.appendChild(I.lastChild);
N.checkClone=ha.cloneNode(!0).cloneNode(!0).lastChild.checked;
N.appendChecked=T.checked;
ha.removeChild(T);
ha.appendChild(I);
if(I.attachEvent)for(cb in{
submit:!0,change:!0,focusin:!0
})Ja="on"+cb,(ua=Ja in I)||(I.setAttribute(Ja,"return;
"),ua="function"==typeof I[Ja]),N[cb+"Bubbles"]=ua;
bb=(f(function(){
var u,l,c,d,f=z.getElementsByTagName("body")[0];
f&&(u=z.createElement("div"),u.style.cssText=
"visibility:hidden;
border:0;
width:0;
height:0;
position:static;
top:0;
margin-top:1px",f.insertBefore(u,f.firstChild),l=z.createElement("div"),u.appendChild(l),l.innerHTML="<table><tr><td></td><td>t</td></tr></table>",c=l.getElementsByTagName("td"),c[0].style.cssText="padding:0;
margin:0;
border:0;
display:none",ua=0===c[0].offsetHeight,c[0].style.display="",c[1].style.display="none",N.reliableHiddenOffsets=ua&&0===c[0].offsetHeight,l.innerHTML="",l.style.cssText="box-sizing:border-box;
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
N.boxSizing=4===l.offsetWidth,N.doesNotIncludeMarginInBodyOffset=1!==f.offsetTop,b.getComputedStyle&&(N.pixelPosition="1%"!==(b.getComputedStyle(l,null)||{

}).top,N.boxSizingReliable="4px"===(b.getComputedStyle(l,null)||{
width:"4px"
}).width,d=z.createElement("div"),d.style.cssText=l.style.cssText="padding:0;
margin:0;
border:0;
display:block;
overflow:hidden;
",d.style.marginRight=d.style.width="0",l.style.width="1px",l.appendChild(d),N.reliableMarginRight=!parseFloat((b.getComputedStyle(d,null)||{

}).marginRight)),
"undefined"!=typeof l.style.zoom&&(l.innerHTML="",l.style.cssText="padding:0;
margin:0;
border:0;
display:block;
overflow:hidden;
width:1px;
padding:1px;
display:inline;
zoom:1",N.inlineBlockNeedsLayout=3===l.offsetWidth,l.style.display="block",l.style.overflow="visible",l.innerHTML="<div></div>",l.firstChild.style.width="5px",N.shrinkWrapBlocks=3!==l.offsetWidth,u.style.zoom=1),f.removeChild(u))
}),ha.removeChild(I),Ga=ga=Ha=Ia=T=ha=I=null,N)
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
},data:function(b,l,d,e){
if(f.acceptData(b)){
var m,g,x=f.expando,j="string"==typeof l,p=b.nodeType,n=p?f.cache:b,v=p?b[x]:b[x]&&x;
if(v&&n[v]&&(e||n[v].data)||!(j&&d===c)){
v||(p?b[x]=v=f.deletedIds.pop()||f.guid++:v=x);
n[v]||(n[v]={

},
p||(n[v].toJSON=f.noop));
if("object"==typeof l||"function"==typeof l)e?n[v]=f.extend(n[v],l):n[v].data=f.extend(n[v].data,l);
return m=n[v],e||(m.data||(m.data={

}),m=m.data),d!==c&&(m[f.camelCase(l)]=d),j?(g=m[l],null==g&&(g=m[f.camelCase(l)])):g=m,g
}
}
},removeData:function(b,l,c){
if(f.acceptData(b)){
var d,m,g,x=b.nodeType,j=x?f.cache:b,p=x?b[f.expando]:f.expando;
if(j[p]){
if(l&&(d=c?j[p]:j[p].data)){
f.isArray(l)||(l in d?l=[l]:(l=f.camelCase(l),l in d?l=[l]:l=l.split(" ")));
m=0;
for(g=l.length;
m<g;
m++)delete d[l[m]];

if(!(c?e:f.isEmptyObject)(d))return
}if(c||!(delete j[p].data,!e(j[p])))x?f.cleanData([b],!0):f.support.deleteExpando||j!=j.window?delete j[p]:j[p]=null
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
var y,e,m,g,x,j=this[0],p=0,n=null;
if(b===c){
if(this.length&&(n=f.data(j),1===j.nodeType&&!f._data(j,"parsedAttrs"))){
m=j.attributes;
for(x=m.length;
p<
x;
p++)g=m[p].name,g.indexOf("data-")||(g=f.camelCase(g.substring(5)),d(j,g,n[g]));
f._data(j,"parsedAttrs",!0)
}return n
}return"object"==typeof b?this.each(function(){
f.data(this,b)
}):(y=b.split(".",2),y[1]=y[1]?"."+y[1]:"",e=y[1]+"!",f.access(this,function(l){
if(l===c)return n=this.triggerHandler("getData"+e,[y[0]]),n===c&&j&&(n=f.data(j,b),n=d(j,b,n)),n===c&&y[1]?this.data(y[0]):n;
y[1]=l;
this.each(function(){
var c=f(this);
c.triggerHandler("setData"+e,y);
f.data(this,b,l);
c.triggerHandler("changeData"+
e,y)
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
var c=f.queue(b,l),d=c.length,e=c.shift(),m=f._queueHooks(b,l),x=function(){
f.dequeue(b,l)
};
"inprogress"===e&&(e=c.shift(),d--);
e&&("fx"===l&&c.unshift("inprogress"),delete m.stop,e.call(b,x,m));

!d&&m&&m.empty.fire()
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
var d,e=1,m=f.Deferred(),g=this,x=this.length,j=function(){
--e||m.resolveWith(g,[g])
};
"string"!=typeof b&&(l=b,b=c);
for(b=b||"fx";
x--;
)(d=f._data(g[x],b+"queueHooks"))&&d.empty&&(e++,d.empty.add(j));
return j(),m.promise(l)
}
});
var ba,Kb,Lb,Mb=/[\t\r\n]/g,Oc=/\r/g,Pc=/^(?:button|input)$/i,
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
var l,c,d,e,m,x,g;
if(f.isFunction(b))return this.each(function(c){
f(this).addClass(b.call(this,c,this.className))
});
if(b&&"string"==typeof b){
l=b.split(fa);
c=0;
for(d=this.length;
c<d;
c++)if(e=this[c],1===e.nodeType)if(!e.className&&1===l.length)e.className=b;
else{
m=" "+e.className+" ";
x=0;
for(g=l.length;
x<g;
x++)0>m.indexOf(" "+l[x]+" ")&&(m+=l[x]+" ");
e.className=f.trim(m)
}
}return this
},removeClass:function(b){
var l,
d,e,m,g,x,j;
if(f.isFunction(b))return this.each(function(c){
f(this).removeClass(b.call(this,c,this.className))
});
if(b&&"string"==typeof b||b===c){
l=(b||"").split(fa);
x=0;
for(j=this.length;
x<j;
x++)if(e=this[x],1===e.nodeType&&e.className){
d=(" "+e.className+" ").replace(Mb," ");
m=0;
for(g=l.length;
m<g;
m++)for(;
0<=d.indexOf(" "+l[m]+" ");
)d=d.replace(" "+l[m]+" "," ");
e.className=b?f.trim(d):""
}
}return this
},toggleClass:function(b,c){
var d=typeof b,e="boolean"==typeof c;
return f.isFunction(b)?this.each(function(d){
f(this).toggleClass(b.call(this,
d,this.className,c),c)
}):this.each(function(){
if("string"===d)for(var m,g=0,x=f(this),j=c,p=b.split(fa);
m=p[g++];
)j=e?j:!x.hasClass(m),x[j?"addClass":"removeClass"](m);
else if("undefined"===d||"boolean"===d)this.className&&f._data(this,"__className__",this.className),this.className=this.className||!1===b?"":f._data(this,"__className__")||""
})
},hasClass:function(b){
b=" "+b+" ";
for(var c=0,d=this.length;
c<d;
c++)if(1===this[c].nodeType&&0<=(" "+this[c].className+" ").replace(Mb," ").indexOf(b))return!0;

return!1
},val:function(b){
var l,d,e,m=this[0];
if(arguments.length)return e=f.isFunction(b),this.each(function(d){
var y,m=f(this);
if(1===this.nodeType&&(e?y=b.call(this,d,m.val()):y=b,null==y?y="":"number"==typeof y?y+="":f.isArray(y)&&(y=f.map(y,function(b){
return null==b?"":b+""
})),l=f.valHooks[this.type]||f.valHooks[this.nodeName.toLowerCase()],!l||!("set"in l)||l.set(this,y,"value")===c))this.value=y
});
if(m)return l=f.valHooks[m.type]||f.valHooks[m.nodeName.toLowerCase()],l&&"get"in l&&(d=l.get(m,
"value"))!==c?d:(d=m.value,"string"==typeof d?d.replace(Oc,""):null==d?"":d)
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
var c,d,e=b.selectedIndex,m=[],g=b.options,x="select-one"===b.type;
if(0>e)return null;
b=x?e:0;
for(d=x?e+1:g.length;
b<d;
b++)if(c=g[b],c.selected&&(f.support.optDisabled?!c.disabled:null===c.getAttribute("disabled"))&&(!c.parentNode.disabled||!f.nodeName(c.parentNode,"optgroup"))){
c=f(c).val();

if(x)return c;
m.push(c)
}return x&&!m.length&&g.length?f(g[e]).val():m
},set:function(b,c){
var d=f.makeArray(c);
return f(b).find("option").each(function(){
this.selected=0<=f.inArray(f(this).val(),d)
}),d.length||(b.selectedIndex=-1),d
}
}
},attrFn:{

},attr:function(b,l,d,e){
var m,g,x=b.nodeType;
if(b&&!(3===x||8===x||2===x)){
if(e&&f.isFunction(f.fn[l]))return f(b)[l](d);
if("undefined"==typeof b.getAttribute)return f.prop(b,l,d);
(e=1!==x||!f.isXMLDoc(b))&&(l=l.toLowerCase(),g=f.attrHooks[l]||(Nb.test(l)?Kb:
ba));
if(d!==c){
if(null===d){
f.removeAttr(b,l);
return
}return g&&"set"in g&&e&&(m=g.set(b,d,l))!==c?m:(b.setAttribute(l,d+""),d)
}return g&&"get"in g&&e&&null!==(m=g.get(b,l))?m:(m=b.getAttribute(l),null===m?c:m)
}
},removeAttr:function(b,c){
var d,e,m,g,x=0;
if(c&&1===b.nodeType)for(e=c.split(fa);
x<e.length;
x++)(m=e[x])&&(d=f.propFix[m]||m,g=Nb.test(m),g||f.attr(b,m,""),b.removeAttribute(Ob?m:d),g&&d in b&&(b[d]=!1))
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
var e,m,g,x=b.nodeType;
if(b&&!(3===x||8===x||2===x))return g=1!==x||!f.isXMLDoc(b),g&&(l=f.propFix[l]||l,m=f.propHooks[l]),d!==c?m&&"set"in m&&(e=m.set(b,d,l))!==c?e:b[l]=d:m&&"get"in m&&null!==(e=m.get(b,l))?e:b[l]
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
var d,e=f.prop(b,l);
return!0===e||"boolean"!=typeof e&&(d=b.getAttributeNode(l))&&!1!==d.nodeValue?l.toLowerCase():c
},set:function(b,c,d){
var e;
return!1===c?f.removeAttr(b,d):(e=f.propFix[d]||d,e in b&&(b[e]=!0),b.setAttribute(d,d.toLowerCase())),d
}
};
Ob||(Lb={
name:!0,id:!0,coords:!0
},ba=f.valHooks.button={
get:function(b,l){
var d;
return d=b.getAttributeNode(l),d&&(Lb[l]?""!==d.value:d.specified)?d.value:c
},set:function(b,c,d){
var f=b.getAttributeNode(d);
return f||(f=z.createAttribute(d),b.setAttributeNode(f)),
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
var db=/^(?:textarea|input|select)$/i,Pb=/^([^\.]*|)(?:\.(.+)|)$/,Sc=/(?:^|\s)hover(\.\S+|)\b/,Tc=/^key/,Uc=/^(?:mouse|contextmenu)|click/,Qb=/^(?:focusinfocus|focusoutblur)$/,Rb=function(b){
return f.event.special.hover?b:b.replace(Sc,"mouseenter$1 mouseleave$1")
};
f.event={
add:function(b,l,d,e,m){
var g,x,j,p,n,v,s,q,r;
if(!(3===b.nodeType||8===b.nodeType||!l||!d||!(g=f._data(b)))){
d.handler&&(s=d,d=s.handler,m=s.selector);

d.guid||(d.guid=f.guid++);
(j=g.events)||(g.events=j={

});
(x=g.handle)||(g.handle=x=function(b){
return"undefined"!=typeof f&&(!b||f.event.triggered!==b.type)?f.event.dispatch.apply(x.elem,arguments):c
},x.elem=b);
l=f.trim(Rb(l)).split(" ");
for(g=0;
g<l.length;
g++){
p=Pb.exec(l[g])||[];
n=p[1];
v=(p[2]||"").split(".").sort();
r=f.event.special[n]||{

};
n=(m?r.delegateType:r.bindType)||n;
r=f.event.special[n]||{

};
p=f.extend({
type:n,origType:p[1],data:e,handler:d,guid:d.guid,selector:m,needsContext:m&&f.expr.match.needsContext.test(m),
namespace:v.join(".")
},s);
q=j[n];
if(!q&&(q=j[n]=[],q.delegateCount=0,!r.setup||!1===r.setup.call(b,e,v,x)))b.addEventListener?b.addEventListener(n,x,!1):b.attachEvent&&b.attachEvent("on"+n,x);
r.add&&(r.add.call(b,p),p.handler.guid||(p.handler.guid=d.guid));
m?q.splice(q.delegateCount++,0,p):q.push(p);
f.event.global[n]=!0
}b=null
}
},global:{

},remove:function(b,c,d,e,m){
var g,x,j,p,n,v,s,q,r,t,H=f.hasData(b)&&f._data(b);
if(H&&(s=H.events)){
c=f.trim(Rb(c||"")).split(" ");
for(g=0;
g<c.length;
g++)if(x=Pb.exec(c[g])||
[],j=p=x[1],x=x[2],j){
q=f.event.special[j]||{

};
j=(e?q.delegateType:q.bindType)||j;
r=s[j]||[];
n=r.length;
x=x?RegExp("(^|\\.)"+x.split(".").sort().join("\\.(?:.*\\.|)")+"(\\.|$)"):null;
for(v=0;
v<r.length;
v++)t=r[v],(m||p===t.origType)&&(!d||d.guid===t.guid)&&(!x||x.test(t.namespace))&&(!e||e===t.selector||"**"===e&&t.selector)&&(r.splice(v--,1),t.selector&&r.delegateCount--,q.remove&&q.remove.call(b,t));
0===r.length&&n!==r.length&&((!q.teardown||!1===q.teardown.call(b,x,H.handle))&&f.removeEvent(b,
j,H.handle),delete s[j])
}else for(j in s)f.event.remove(b,j+c[g],d,e,!0);
f.isEmptyObject(s)&&(delete H.handle,f.removeData(b,"events",!0))
}
},customEvent:{
getData:!0,setData:!0,changeData:!0
},trigger:function(u,l,d,e){
if(!d||3!==d.nodeType&&8!==d.nodeType){
var m,g,x,j,p,n,v,s=u.type||u;
j=[];
if(!Qb.test(s+f.event.triggered)&&(0<=s.indexOf("!")&&(s=s.slice(0,-1),m=!0),0<=s.indexOf(".")&&(j=s.split("."),s=j.shift(),j.sort()),d&&!f.event.customEvent[s]||f.event.global[s]))if(u="object"==typeof u?u[f.expando]?
u:new f.Event(s,u):new f.Event(s),u.type=s,u.isTrigger=!0,u.exclusive=m,u.namespace=j.join("."),u.namespace_re=u.namespace?RegExp("(^|\\.)"+j.join("\\.(?:.*\\.|)")+"(\\.|$)"):null,j=0>s.indexOf(":")?"on"+s:"",d){
if(u.result=c,u.target||(u.target=d),l=null!=l?f.makeArray(l):[],l.unshift(u),p=f.event.special[s]||{

},!(p.trigger&&!1===p.trigger.apply(d,l))){
v=[[d,p.bindType||s]];
if(!e&&!p.noBubble&&!f.isWindow(d)){
g=p.delegateType||s;
m=Qb.test(g+s)?d:d.parentNode;
for(x=d;
m;
m=m.parentNode)v.push([m,g]),
x=m;
x===(d.ownerDocument||z)&&v.push([x.defaultView||x.parentWindow||b,g])
}for(g=0;
g<v.length&&!u.isPropagationStopped();
g++)m=v[g][0],u.type=v[g][1],(n=(f._data(m,"events")||{

})[u.type]&&f._data(m,"handle"))&&n.apply(m,l),(n=j&&m[j])&&f.acceptData(m)&&n.apply&&!1===n.apply(m,l)&&u.preventDefault();
return u.type=s,!e&&!u.isDefaultPrevented()&&(!p._default||!1===p._default.apply(d.ownerDocument,l))&&("click"!==s||!f.nodeName(d,"a"))&&f.acceptData(d)&&j&&d[s]&&("focus"!==s&&"blur"!==s||0!==u.target.offsetWidth)&&
!f.isWindow(d)&&(x=d[j],x&&(d[j]=null),f.event.triggered=s,d[s](),f.event.triggered=c,x&&(d[j]=x)),u.result
}
}else for(g in d=f.cache,d)d[g].events&&d[g].events[s]&&f.event.trigger(u,l,d[g].handle.elem,!0)
}
},dispatch:function(u){
u=f.event.fix(u||b.event);
var l,d,e,m,g,x,j=(f._data(this,"events")||{

})[u.type]||[],p=j.delegateCount,n=aa.call(arguments),v=!u.exclusive&&!u.namespace,s=f.event.special[u.type]||{

},q=[];
n[0]=u;
u.delegateTarget=this;
if(!(s.preDispatch&&!1===s.preDispatch.call(this,u))){
if(p&&
(!u.button||"click"!==u.type))for(d=u.target;
d!=this;
d=d.parentNode||this)if(!0!==d.disabled||"click"!==u.type){
m={

};
g=[];
for(l=0;
l<p;
l++)e=j[l],x=e.selector,m[x]===c&&(m[x]=e.needsContext?0<=f(x,this).index(d):f.find(x,this,null,[d]).length),m[x]&&g.push(e);
g.length&&q.push({
elem:d,matches:g
})
}j.length>p&&q.push({
elem:this,matches:j.slice(p)
});
for(l=0;
l<q.length&&!u.isPropagationStopped();
l++){
m=q[l];
u.currentTarget=m.elem;
for(d=0;
d<m.matches.length&&!u.isImmediatePropagationStopped();
d++)if(e=m.matches[d],
v||!u.namespace&&!e.namespace||u.namespace_re&&u.namespace_re.test(e.namespace))u.data=e.data,u.handleObj=e,e=((f.event.special[e.origType]||{

}).handle||e.handler).apply(m.elem,n),e!==c&&(u.result=e,!1===e&&(u.preventDefault(),u.stopPropagation()))
}return s.postDispatch&&s.postDispatch.call(this,u),u.result
}
},props:"attrChange attrName relatedNode srcElement altKey bubbles cancelable ctrlKey currentTarget eventPhase metaKey relatedTarget shiftKey target timeStamp view which".split(" "),fixHooks:{

},
keyHooks:{
props:["char","charCode","key","keyCode"],filter:function(b,c){
return null==b.which&&(b.which=null!=c.charCode?c.charCode:c.keyCode),b
}
},mouseHooks:{
props:"button buttons clientX clientY fromElement offsetX offsetY pageX pageY screenX screenY toElement".split(" "),filter:function(b,l){
var d,f,e,m=l.button,g=l.fromElement;
return null==b.pageX&&null!=l.clientX&&(d=b.target.ownerDocument||z,f=d.documentElement,e=d.body,b.pageX=l.clientX+(f&&f.scrollLeft||e&&e.scrollLeft||0)-(f&&f.clientLeft||
e&&e.clientLeft||0),b.pageY=l.clientY+(f&&f.scrollTop||e&&e.scrollTop||0)-(f&&f.clientTop||e&&e.clientTop||0)),!b.relatedTarget&&g&&(b.relatedTarget=g===b.target?l.toElement:g),!b.which&&m!==c&&(b.which=m&1?1:m&2?3:m&4?2:0),b
}
},fix:function(b){
if(b[f.expando])return b;
var c,d,e=b,m=f.event.fixHooks[b.type]||{

},g=m.props?this.props.concat(m.props):this.props;
b=f.Event(e);
for(c=g.length;
c;
)d=g[--c],b[d]=e[d];
return b.target||(b.target=e.srcElement||z),3===b.target.nodeType&&(b.target=b.target.parentNode),
b.metaKey=!!b.metaKey,m.filter?m.filter(b,e):b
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
f.removeEvent=z.removeEventListener?function(b,c,d){
b.removeEventListener&&b.removeEventListener(c,d,!1)
}:function(b,c,d){
c="on"+c;
b.detachEvent&&("undefined"==typeof b[c]&&(b[c]=null),b.detachEvent(c,d))
};
f.Event=function(b,c){
if(this instanceof f.Event)b&&b.type?(this.originalEvent=b,this.type=b.type,this.isDefaultPrevented=b.defaultPrevented||!1===b.returnValue||b.getPreventDefault&&b.getPreventDefault()?j:g):this.type=b,c&&f.extend(this,c),this.timeStamp=b&&b.timeStamp||f.now(),
this[f.expando]=!0;
else return new f.Event(b,c)
};
f.Event.prototype={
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
},isDefaultPrevented:g,isPropagationStopped:g,isImmediatePropagationStopped:g
};

f.each({
mouseenter:"mouseover",mouseleave:"mouseout"
},function(b,c){
f.event.special[b]={
delegateType:c,bindType:c,handle:function(b){
var d,u=b.relatedTarget,e=b.handleObj;
if(!u||u!==this&&!f.contains(this,u))b.type=e.origType,d=e.handler.apply(this,arguments),b.type=c;
return d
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
0===d++&&z.addEventListener(b,e,!0)
},teardown:function(){
0===--d&&z.removeEventListener(b,e,!0)
}
}
});
f.fn.extend({
on:function(b,l,d,e,m){
var j,x;
if("object"==typeof b){
"string"!=typeof l&&(d=d||l,l=c);
for(x in b)this.on(x,l,d,b[x],m);
return this
}null==d&&null==e?(e=l,d=l=c):null==e&&("string"==typeof l?(e=d,d=c):(e=d,d=l,l=c));
if(!1===e)e=g;
else if(!e)return this;
return 1===m&&(j=e,e=function(b){
return f().off(b),j.apply(this,arguments)
},e.guid=j.guid||(j.guid=f.guid++)),this.each(function(){
f.event.add(this,
b,e,d,l)
})
},one:function(b,c,d,f){
return this.on(b,c,d,f,1)
},off:function(b,d,e){
var m,j;
if(b&&b.preventDefault&&b.handleObj)return m=b.handleObj,f(b.delegateTarget).off(m.namespace?m.origType+"."+m.namespace:m.origType,m.selector,m.handler),this;
if("object"==typeof b){
for(j in b)this.off(j,d,b[j]);
return this
}if(!1===d||"function"==typeof d)e=d,d=c;
return!1===e&&(e=g),this.each(function(){
f.event.remove(this,b,e,d)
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
b.guid||f.guid++,e=0,m=function(d){
var m=(f._data(this,"lastToggle"+b.guid)||0)%e;
return f._data(this,"lastToggle"+b.guid,m+1),d.preventDefault(),c[m].apply(this,arguments)||!1
};
for(m.guid=d;
e<c.length;
)c[e++].guid=d;
return this.click(m)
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
var Vc=b,D=function(b,c,d,f){
d=d||[];
c=c||X;
var e,m,g,j,p=c.nodeType;
if(!b||"string"!=typeof b)return d;
if(1!==p&&9!==p)return[];
g=Ka(c);
if(!g&&!f&&(e=Wc.exec(b)))if(j=e[1])if(9===p){
m=c.getElementById(j);
if(!m||!m.parentNode)return d;
if(m.id===j)return d.push(m),d
}else{
if(c.ownerDocument&&
(m=c.ownerDocument.getElementById(j))&&Sb(c,m)&&m.id===j)return d.push(m),d
}else{
if(e[2])return oa.apply(d,pa.call(c.getElementsByTagName(b),0)),d;
if((j=e[3])&&Tb&&c.getElementsByClassName)return oa.apply(d,pa.call(c.getElementsByClassName(j),0)),d
}return eb(b.replace(La,"$1"),c,d,f,g)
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
+c,Y(function(d,f){
for(var e,m=b([],d.length,c),g=m.length;
g--;
)d[e=m[g]]&&(d[e]=!(f[e]=d[e]))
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
var d,f,e,m,g,j,p;
if(g=Vb[F][b])return c?0:g.slice(0);
g=b;
j=[];
for(p=J.preFilter;
g;
){
if(!d||(f=Xc.exec(g)))f&&(g=g.slice(f[0].length)),j.push(e=[]);
d=!1;
if(f=Yc.exec(g))e.push(d=new Wb(f.shift())),g=g.slice(d.length),d.type=f[0].replace(La," ");
for(m in J.filter)(f=Na[m].exec(g))&&
(!p[m]||(f=p[m](f,X,!0)))&&(e.push(d=new Wb(f.shift())),g=g.slice(d.length),d.type=m,d.matches=f);
if(!d)break
}return c?g.length:g?D.error(b):Vb(b,j).slice(0)
},gb=function(b,c,d){
var f=c.dir,e=d&&"parentNode"===c.dir,m=Zc++;
return c.first?function(c,d,l){
for(;
c=c[f];
)if(e||1===c.nodeType)return b(c,d,l)
}:function(c,d,l){
if(l)for(;
c=c[f];
){
if((e||1===c.nodeType)&&b(c,d,l))return c
}else for(var g,y=wa+" "+m+" ",j=y+fb;
c=c[f];
)if(e||1===c.nodeType){
if((g=c[F])===j)return c.sizset;
if("string"==typeof g&&
0===g.indexOf(y)){
if(c.sizset)return c
}else{
c[F]=j;
if(b(c,d,l))return c.sizset=!0,c;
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
for(var m,g=[],j=0,p=b.length,n=null!=c;
j<p;
j++)if(m=b[j])if(!d||d(m,f,e))g.push(m),n&&c.push(j);
return g
},ib=function(b,c,d,f,e,m){
return f&&!f[F]&&(f=ib(f)),e&&!e[F]&&(e=ib(e,m)),Y(function(m,g,j,p){
if(!m||!e){
var n,v,B=[],s=[],q=g.length;
if(!(v=m)){
v=c||"*";
var r=
j.nodeType?[j]:j,t=[];
n=0;
for(var H=r.length;
n<H;
n++)D(v,r[n],t,m);
v=t
}r=b&&(m||!c)?Pa(v,B,b,j,p):v;
t=d?e||(m?b:q||f)?[]:g:r;
d&&d(r,t,j,p);
if(f){
v=Pa(t,s);
f(v,[],j,p);
for(j=v.length;
j--;
)if(n=v[j])t[s[j]]=!(r[s[j]]=n)
}if(m)for(j=b&&t.length;
j--;
){
if(n=t[j])m[B[j]]=!(g[B[j]]=n)
}else t=Pa(t===g?t.splice(q,t.length):t),e?e(null,g,t,p):oa.apply(g,t)
}
})
},jb=function(b){
var c,d,f,e=b.length,m=J.relative[b[0].type];
d=m||J.relative[" "];
for(var g=m?1:0,j=gb(function(b){
return b===c
},d,!0),p=gb(function(b){
return-1<
Xb.call(c,b)
},d,!0),n=[function(b,d,u){
return!m&&(u||d!==Qa)||((c=d).nodeType?j(b,d,u):p(b,d,u))
}];
g<e;
g++)if(d=J.relative[b[g].type])n=[gb(hb(n),d)];
else{
d=J.filter[b[g].type].apply(null,b[g].matches);
if(d[F]){
for(f=++g;
f<e&&!J.relative[b[f].type];
f++);
return ib(1<g&&hb(n),1<g&&b.slice(0,g-1).join("").replace(La,"$1"),d,g<f&&jb(b.slice(g,f)),f<e&&jb(b=b.slice(f)),f<e&&b.join(""))
}n.push(d)
}return hb(n)
},eb=function(b,c,d,f,e){
var m,g,j,p,n=Oa(b);
if(!f&&1===n.length){
g=n[0]=n[0].slice(0);
if(2<g.length&&
"ID"===(j=g[0]).type&&9===c.nodeType&&!e&&J.relative[g[1].type]){
c=J.find.ID(j.matches[0].replace(ja,""),c,e)[0];
if(!c)return d;
b=b.slice(g.shift().length)
}for(m=Na.POS.test(b)?-1:g.length-1;
0<=m;
m--){
j=g[m];
if(J.relative[p=j.type])break;
if(p=J.find[p])if(f=p(j.matches[0].replace(ja,""),kb.test(g[0].type)&&c.parentNode||c,e)){
g.splice(m,1);
b=f.length&&g.join("");
if(!b)return oa.apply(d,pa.call(f,0)),d;
break
}
}
}return lb(b,n)(f,c,e,d,kb.test(b)),d
},Yb=function(){

},fb,mb,J,Ra,Ka,Sb,lb,nb,xa,Qa,Zb=!0,
F=("sizcache"+Math.random()).replace(".",""),Wb=String,X=Vc.document,W=X.documentElement,wa=0,Zc=0,$c=[].pop,oa=[].push,pa=[].slice,Xb=[].indexOf||function(b){
for(var c=0,d=this.length;
c<d;
c++)if(this[c]===b)return c;
return-1
},Y=function(b,c){
return b[F]=null==c||c,b
},ob=function(){
var b={

},c=[];
return Y(function(d,f){
return c.push(d)>J.cacheLength&&delete b[c.shift()],b[d]=f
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
b.id=F+0;
b.innerHTML="<a name='"+F+"'></a><div name='"+F+"'></div>";
W.insertBefore(b,W.firstChild);
var c=X.getElementsByName&&
X.getElementsByName(F).length===2+X.getElementsByName(F+0).length;
return mb=!X.getElementById(F),W.removeChild(b),c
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
}D.matches=function(b,c){
return D(b,null,null,c)
};
D.matchesSelector=function(b,c){
return 0<D(c,null,null,[b]).length
};
Ra=D.getText=function(b){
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
Ka=D.isXML=function(b){
return(b=b&&(b.ownerDocument||b).documentElement)?"HTML"!==b.nodeName:!1
};
Sb=D.contains=W.contains?function(b,c){
var d=9===b.nodeType?b.documentElement:b,f=c&&c.parentNode;
return b===f||!(!f||!(1===f.nodeType&&d.contains&&d.contains(f)))
}:W.compareDocumentPosition?function(b,c){
return c&&!!(b.compareDocumentPosition(c)&16)
}:function(b,c){
for(;
c=c.parentNode;
)if(c===b)return!0;

return!1
};
D.attr=function(b,c){
var d,f=Ka(b);
return f||(c=c.toLowerCase()),(d=J.attrHandle[c])?d(b):f||fd?b.getAttribute(c):(d=b.getAttributeNode(c),d?"boolean"==typeof b[c]?b[c]?c:null:d.specified?d.value:null:null)
};
J=D.selectors={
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
for(var f,e=[],m=0;
f=d[m];
m++)1===f.nodeType&&e.push(f);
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
return b[1]=b[1].toLowerCase(),"nth"===b[1]?(b[2]||D.error(b[0]),b[3]=+(b[3]?b[4]+(b[5]||1):
2*("even"===b[2]||"odd"===b[2])),b[4]=+(b[6]+b[7]||"odd"===b[2])):b[2]&&D.error(b[0]),b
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
var c=$b[F][b];
return c||(c=$b(b,RegExp("(^|[\\x20\\t\\r\\n\\f])"+b+"([\\x20\\t\\r\\n\\f]|$)"))),function(b){
return c.test(b.className||"undefined"!==typeof b.getAttribute&&b.getAttribute("class")||"")
}
},ATTR:function(b,c,d){
return function(f){
f=D.attr(f,b);
return null==f?"!="===c:c?(f+="","="===
c?f===d:"!="===c?f!==d:"^="===c?d&&0===f.indexOf(d):"*="===c?d&&-1<f.indexOf(d):"$="===c?d&&f.substr(f.length-d.length)===d:"~="===c?-1<(" "+f+" ").indexOf(d):"|="===c?f===d||f.substr(0,d.length+1)===d+"-":!1):!0
}
},CHILD:function(b,c,d,f){
return"nth"===b?function(b){
var c,l;
c=b.parentNode;
if(1===d&&0===f)return!0;
if(c){
l=0;
for(c=c.firstChild;
c&&!(1===c.nodeType&&(l++,b===c));
c=c.nextSibling);

}return l-=f,l===d||0===l%d&&0<=l/d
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
var d,f=J.pseudos[b]||J.setFilters[b.toLowerCase()]||D.error("unsupported pseudo: "+b);
return f[F]?f(c):1<f.length?(d=[b,b,"",c],J.setFilters.hasOwnProperty(b.toLowerCase())?Y(function(b,d){
for(var e,u=f(b,c),m=u.length;
m--;
)e=Xb.call(b,u[m]),b[e]=!(d[e]=u[m])
}):function(b){
return f(b,0,d)
}):f
}
},pseudos:{
not:Y(function(b){
var c=[],d=[],f=lb(b.replace(La,"$1"));

return f[F]?Y(function(b,c,d,l){
l=f(b,null,l,[]);
for(var e=b.length;
e--;
)if(d=l[e])b[e]=!(c[e]=d)
}):function(b,e,u){
return c[0]=b,f(c,null,u,d),!d.pop()
}
}),has:Y(function(b){
return function(c){
return 0<D(b,c).length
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
var d,f,e=[],m=[];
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
)m.unshift(g),g=g.parentNode;
d=e.length;
f=m.length;
for(g=0;
g<d&&g<f;
g++)if(e[g]!==m[g])return Ma(e[g],m[g]);
return g===d?Ma(b,m[g],-1):Ma(e[g],c,1)
};
[0,0].sort(nb);
Zb=!xa;
D.uniqueSort=function(b){
var c,d=1;
xa=Zb;
b.sort(nb);
if(xa)for(;
c=b[d];
d++)c===b[d-1]&&b.splice(d--,1);

return b
};
D.error=function(b){
throw Error("Syntax error, unrecognized expression: "+b);

};
lb=D.compile=function(b,c){
var d,f=[],e=[],m=ac[F][b];
if(!m){
c||(c=Oa(b));
for(d=c.length;
d--;
)m=jb(c[d]),m[F]?f.push(m):e.push(m);
var g=0<f.length,j=0<e.length,p=function(b,c,d,l,u){
var m,y,n=[],v=0,s="0",B=b&&[],q=null!=u,r=Qa,t=b||j&&J.find.TAG("*",u&&c.parentNode||c),H=wa+=null==r?1:Math.E;
for(q&&(Qa=c!==X&&c,fb=p.el);
null!=(u=t[s]);
s++){
if(j&&u){
for(m=0;
y=e[m];
m++)if(y(u,c,d)){
l.push(u);
break
}q&&(wa=H,fb=
++p.el)
}g&&((u=!y&&u)&&v--,b&&B.push(u))
}v+=s;
if(g&&s!==v){
for(m=0;
y=f[m];
m++)y(B,n,c,d);
if(b){
if(0<v)for(;
s--;
)!B[s]&&!n[s]&&(n[s]=$c.call(l));
n=Pa(n)
}oa.apply(l,n);
q&&!b&&0<n.length&&1<v+f.length&&D.uniqueSort(l)
}return q&&(wa=H,Qa=r),B
};
d=(p.el=0,g?Y(p):p);
m=ac(b,d)
}return m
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
eb=function(b,c,d,f,e){
if(!f&&!e&&(!Z||!Z.test(b))){
var m,g,j=!0,p=F;
g=c;
m=9===c.nodeType&&b;
if(1===c.nodeType&&"object"!==c.nodeName.toLowerCase()){
m=Oa(b);
(j=c.getAttribute("id"))?p=j.replace(id,"\\$&"):c.setAttribute("id",p);
p="[id='"+p+"'] ";
for(g=m.length;
g--;
)m[g]=p+m[g].join("");
g=kb.test(b)&&c.parentNode||c;
m=m.join(",")
}if(m)try{
return oa.apply(d,pa.call(g.querySelectorAll(m),0)),d
}catch(n){

}finally{
j||c.removeAttribute("id")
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
}),Sa=RegExp(Sa.join("|")),D.matchesSelector=function(b,c){
c=c.replace(jd,"='$1']");
if(!Ka(b)&&!Sa.test(c)&&(!Z||!Z.test(c)))try{
var d=Ta.call(b,c);
if(d||cc||b.document&&11!==b.document.nodeType)return d
}catch(f){

}return 0<D(c,null,null,[b]).length
})
}J.pseudos.nth=J.pseudos.eq;
J.filters=Yb.prototype=J.pseudos;
J.setFilters=new Yb;
D.attr=f.attr;
f.find=D;
f.expr=D.selectors;
f.expr[":"]=f.expr.pseudos;
f.unique=
D.uniqueSort;
f.text=D.getText;
f.isXMLDoc=D.isXML;
f.contains=D.contains;
var kd=/Until$/,ld=/^(?:parents|prev(?:Until|All))/,uc=/^.[^:#\[\.,]*$/,dc=f.expr.match.needsContext,md={
children:!0,contents:!0,next:!0,prev:!0
};
f.fn.extend({
find:function(b){
var c,d,e,m,g,j,p=this;
if("string"!=typeof b)return f(b).filter(function(){
c=0;
for(d=p.length;
c<d;
c++)if(f.contains(p[c],this))return!0
});
j=this.pushStack("","find",b);
c=0;
for(d=this.length;
c<d;
c++)if(e=j.length,f.find(b,this[c],j),0<c)for(m=e;
m<j.length;
m++)for(g=
0;
g<e;
g++)if(j[g]===j[m]){
j.splice(m--,1);
break
}return j
},has:function(b){
var c,d=f(b,this),e=d.length;
return this.filter(function(){
for(c=0;
c<e;
c++)if(f.contains(this,d[c]))return!0
})
},not:function(b){
return this.pushStack(n(this,b,!1),"not",b)
},filter:function(b){
return this.pushStack(n(this,b,!0),"filter",b)
},is:function(b){
return!!b&&("string"==typeof b?dc.test(b)?0<=f(b,this.context).index(this[0]):0<f.filter(b,this).length:0<this.filter(b).length)
},closest:function(b,c){
for(var d,e=0,m=this.length,
g=[],j=dc.test(b)||"string"!=typeof b?f(b,c||this.context):0;
e<m;
e++)for(d=this[e];
d&&d.ownerDocument&&d!==c&&11!==d.nodeType;
){
if(j?-1<j.index(d):f.find.matchesSelector(d,b)){
g.push(d);
break
}d=d.parentNode
}return g=1<g.length?f.unique(g):g,this.pushStack(g,"closest",b)
},index:function(b){
return b?"string"==typeof b?f.inArray(this[0],f(b)):f.inArray(b.jquery?b[0]:b,this):this[0]&&this[0].parentNode?this.prevAll().length:-1
},add:function(b,c){
var d="string"==typeof b?f(b,c):f.makeArray(b&&b.nodeType?
[b]:b),e=f.merge(this.get(),d);
return this.pushStack(q(d[0])||q(e[0])?e:f.unique(e))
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
var m=f.map(this,c,d);
return kd.test(b)||
(e=d),e&&"string"==typeof e&&(m=f.filter(e,m)),m=1<this.length&&!md[b]?f.unique(m):m,1<this.length&&ld.test(b)&&(m=m.reverse()),this.pushStack(m,b,aa.call(arguments).join(","))
}
});
f.extend({
filter:function(b,c,d){
return d&&(b=":not("+b+")"),1===c.length?f.find.matchesSelector(c[0],b)?[c[0]]:[]:f.find.matches(b,c)
},dir:function(b,d,e){
var m=[];
for(b=b[d];
b&&9!==b.nodeType&&(e===c||1!==b.nodeType||!f(b).is(e));
)1===b.nodeType&&m.push(b),b=b[d];
return m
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
},hc=s(z),sb=hc.appendChild(z.createElement("div"));
V.optgroup=
V.option;
V.tbody=V.tfoot=V.colgroup=V.caption=V.thead;
V.th=V.td;
f.support.htmlSerialize||(V._default=[1,"X<div>","</div>"]);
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

},e=0,m=this.length;
if(b===c)return 1===d.nodeType?d.innerHTML.replace(nd,""):c;
if("string"==typeof b&&!qd.test(b)&&(f.support.htmlSerialize||!rb.test(b))&&(f.support.leadingWhitespace||!qb.test(b))&&
!V[(fc.exec(b)||["",""])[1].toLowerCase()]){
b=b.replace(ec,"<$1></$2>");
try{
for(;
e<m;
e++)d=this[e]||{

},1===d.nodeType&&(f.cleanData(d.getElementsByTagName("*")),d.innerHTML=b);
d=0
}catch(g){

}
}d&&this.empty().append(b)
},null,b,arguments.length)
},replaceWith:function(b){
return q(this[0])?this.length?this.pushStack(f(f.isFunction(b)?b():b),"replaceWith",b):this:f.isFunction(b)?this.each(function(c){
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
var m,g,j,p=0,n=b[0],v=[],s=this.length;
if(!f.support.checkClone&&1<s&&"string"==typeof n&&gc.test(n))return this.each(function(){
f(this).domManip(b,d,e)
});
if(f.isFunction(n))return this.each(function(m){
var g=f(this);
b[0]=n.call(this,m,d?g.html():c);
g.domManip(b,d,e)
});
if(this[0]){
m=f.buildFragment(b,this,v);
j=m.fragment;

g=j.firstChild;
1===j.childNodes.length&&(j=g);
if(g){
d=d&&f.nodeName(g,"tr");
for(m=m.cacheable||s-1;
p<s;
p++)e.call(d&&f.nodeName(this[p],"table")?this[p].getElementsByTagName("tbody")[0]||this[p].appendChild(this[p].ownerDocument.createElement("tbody")):this[p],p===m?j:f.clone(j,!0,!0))
}j=g=null;
v.length&&f.each(v,function(b,c){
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
var m,g,j,p=b[0];
return d=d||z,d=!d.nodeType&&d[0]||d,d=d.ownerDocument||d,1===b.length&&"string"==typeof p&&512>p.length&&d===z&&"<"===p.charAt(0)&&!rd.test(p)&&(f.support.checkClone||!gc.test(p))&&(f.support.html5Clone||!rb.test(p))&&(g=!0,m=f.fragments[p],j=m!==c),m||(m=d.createDocumentFragment(),f.clean(b,d,m,e),g&&(f.fragments[p]=j&&m)),{
fragment:m,cacheable:g
}
};
f.fragments={

};
f.each({
appendTo:"append",
prependTo:"prepend",insertBefore:"before",insertAfter:"after",replaceAll:"replaceWith"
},function(b,c){
f.fn[b]=function(d){
var e,m=0,g=[];
d=f(d);
var j=d.length;
e=1===this.length&&this[0].parentNode;
if((null==e||e&&11===e.nodeType&&1===e.childNodes.length)&&1===j)return d[c](this[0]),this;
for(;
m<j;
m++)e=(0<m?this.clone(!0):this).get(),f(d[m])[c](e),g=g.concat(e);
return this.pushStack(g,b,d.selector)
}
});
f.extend({
clone:function(b,c,d){
var e,g,j,n;
f.support.html5Clone||f.isXMLDoc(b)||!rb.test("<"+b.nodeName+
">")?n=b.cloneNode(!0):(sb.innerHTML=b.outerHTML,sb.removeChild(n=sb.firstChild));
if((!f.support.noCloneEvent||!f.support.noCloneChecked)&&(1===b.nodeType||11===b.nodeType)&&!f.isXMLDoc(b)){
m(b,n);
e=p(b);
g=p(n);
for(j=0;
e[j];
++j)g[j]&&m(e[j],g[j])
}if(c&&(r(b,n),d)){
e=p(b);
g=p(n);
for(j=0;
e[j];
++j)r(e[j],g[j])
}return n
},clean:function(b,c,d,e){
var m,g,j,p,n,q,r,t=c===z&&hc,H=[];
if(!c||"undefined"==typeof c.createDocumentFragment)c=z;
for(m=0;
null!=(j=b[m]);
m++)if("number"==typeof j&&(j+=""),j){
if("string"==
typeof j)if(pd.test(j)){
t=t||s(c);
q=c.createElement("div");
t.appendChild(q);
j=j.replace(ec,"<$1></$2>");
g=(fc.exec(j)||["",""])[1].toLowerCase();
p=V[g]||V._default;
n=p[0];
for(q.innerHTML=p[1]+j+p[2];
n--;
)q=q.lastChild;
if(!f.support.tbody){
n=od.test(j);
p="table"===g&&!n?q.firstChild&&q.firstChild.childNodes:"<table>"===p[1]&&!n?q.childNodes:[];
for(g=p.length-1;
0<=g;
--g)f.nodeName(p[g],"tbody")&&!p[g].childNodes.length&&p[g].parentNode.removeChild(p[g])
}!f.support.leadingWhitespace&&qb.test(j)&&q.insertBefore(c.createTextNode(qb.exec(j)[0]),
q.firstChild);
j=q.childNodes;
q.parentNode.removeChild(q)
}else j=c.createTextNode(j);
j.nodeType?H.push(j):f.merge(H,j)
}q&&(j=q=t=null);
if(!f.support.appendChecked)for(m=0;
null!=(j=H[m]);
m++)f.nodeName(j,"input")?v(j):"undefined"!=typeof j.getElementsByTagName&&f.grep(j.getElementsByTagName("input"),v);
if(d){
b=function(b){
if(!b.type||sd.test(b.type))return e?e.push(b.parentNode?b.parentNode.removeChild(b):b):d.appendChild(b)
};
for(m=0;
null!=(j=H[m]);
m++)if(!f.nodeName(j,"script")||!b(j))d.appendChild(j),
"undefined"!=typeof j.getElementsByTagName&&(r=f.grep(f.merge([],j.getElementsByTagName("script")),b),H.splice.apply(H,[m+1,0].concat(r)),m+=r.length)
}return H
},cleanData:function(b,c){
for(var d,e,m,g,j=0,p=f.expando,n=f.cache,v=f.support.deleteExpando,s=f.event.special;
null!=(m=b[j]);
j++)if(c||f.acceptData(m))if(d=(e=m[p])&&n[e]){
if(d.events)for(g in d.events)s[g]?f.event.remove(m,g):f.removeEvent(m,g,d.handle);
n[e]&&(delete n[e],v?delete m[p]:m.removeAttribute?m.removeAttribute(p):m[p]=null,f.deletedIds.push(e))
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
var c=b(z);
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
return f.access(this,function(b,d,e){
return e!==c?f.style(b,d,e):f.css(b,d)
},b,d,1<arguments.length)
},show:function(){
return C(this,!0)
},hide:function(){
return C(this)
},toggle:function(b,c){
var d="boolean"==typeof b;
return f.isFunction(b)&&f.isFunction(c)?zd.apply(this,arguments):this.each(function(){
(d?b:K(this))?f(this).show():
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
},style:function(b,d,e,m){
if(b&&!(3===b.nodeType||8===b.nodeType||!b.style)){
var g,j,p,n=f.camelCase(d),v=b.style;
d=f.cssProps[n]||(f.cssProps[n]=H(v,n));
p=f.cssHooks[d]||f.cssHooks[n];
if(e===c)return p&&"get"in p&&(g=p.get(b,
!1,m))!==c?g:v[d];
j=typeof e;
"string"===j&&(g=xd.exec(e))&&(e=(g[1]+1)*g[2]+parseFloat(f.css(b,d)),j="number");
if(!(null==e||"number"===j&&isNaN(e)))if("number"===j&&!f.cssNumber[n]&&(e+="px"),!p||!("set"in p)||(e=p.set(b,e,m))!==c)try{
v[d]=e
}catch(s){

}
}
},css:function(b,d,e,m){
var g,j,p,n=f.camelCase(d);
return d=f.cssProps[n]||(f.cssProps[n]=H(b.style,n)),p=f.cssHooks[d]||f.cssHooks[n],p&&"get"in p&&(g=p.get(b,!0,m)),g===c&&(g=Q(b,d)),"normal"===g&&d in jc&&(g=jc[d]),e||m!==c?(j=parseFloat(g),e||
f.isNumeric(j)?j||0:g):g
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
var e,m,g,j,p=b.getComputedStyle(c,null),n=c.style;
return p&&(e=p[d],""===e&&!f.contains(c.ownerDocument,c)&&(e=f.style(c,d)),ya.test(e)&&ic.test(d)&&(m=n.width,g=n.minWidth,j=n.maxWidth,n.minWidth=n.maxWidth=n.width=e,e=p.width,n.width=m,n.minWidth=g,n.maxWidth=j)),e
}:z.documentElement.currentStyle&&(Q=function(b,
c){
var d,f,e=b.currentStyle&&b.currentStyle[c],m=b.style;
return null==e&&m&&m[c]&&(e=m[c]),ya.test(e)&&!vd.test(c)&&(d=m.left,f=b.runtimeStyle&&b.runtimeStyle.left,f&&(b.runtimeStyle.left=b.currentStyle.left),m.left="fontSize"===c?"1em":e,e=m.pixelLeft+"px",m.left=d,f&&(b.runtimeStyle.left=f)),""===e?"auto":e
});
f.each(["height","width"],function(b,c){
f.cssHooks[c]={
get:function(b,d,e){
if(d)return 0===b.offsetWidth&&wd.test(Q(b,"display"))?f.swap(b,yd,function(){
return E(b,c,e)
}):E(b,c,e)
},set:function(b,
d,e){
return A(b,d,e?Xa(b,c,e,f.support.boxSizing&&"border-box"===f.css(b,"boxSizing")):0)
}
}
});
f.support.opacity||(f.cssHooks.opacity={
get:function(b,c){
return ud.test((c&&b.currentStyle?b.currentStyle.filter:b.style.filter)||"")?0.01*parseFloat(RegExp.$1)+"":c?"1":""
},set:function(b,c){
var d=b.style,e=b.currentStyle,m=f.isNumeric(c)?"alpha(opacity="+100*c+")":"",g=e&&e.filter||d.filter||"";
d.zoom=1;
if(!(1<=c&&""===f.trim(g.replace(tb,""))&&d.removeAttribute&&(d.removeAttribute("filter"),e&&!e.filter)))d.filter=
tb.test(g)?g.replace(tb,m):g+" "+m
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
var e="string"==typeof d?d.split(" "):[d],f={

};
for(d=0;
4>d;
d++)f[b+ea[d]+c]=e[d]||e[d-2]||e[0];
return f
}
};
ic.test(b)||(f.cssHooks[b+c].set=A)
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
var e,m=[],g=function(b,c){
c=f.isFunction(c)?c():null==c?"":c;
m[m.length]=encodeURIComponent(b)+"="+encodeURIComponent(c)
};
d===c&&(d=f.ajaxSettings&&f.ajaxSettings.traditional);
if(f.isArray(b)||b.jquery&&!f.isPlainObject(b))f.each(b,function(){
g(this.name,this.value)
});
else for(e in b)L(e,b[e],d,g);
return m.join("&").replace(Ad,"+")
};
var qa,ka,Dd=/#.*$/,Ed=/^(.*?):[ \t]*([^\r\n]*)\r?$/mg,Fd=/^(?:GET|HEAD)$/,Gd=/^\/\//,lc=/\?/,Hd=/<script\b[^<]*(?:(?!<\/script>)<[^<]*)*<\/script>/gi,
Id=/([?&])_=[^&]*/,mc=/^([\w\+\.\-]+:)(?:\/\/([^\/?#:]*)(?::(\d+)|)|)/,nc=f.fn.load,Za={

},oc={

},pc=["*/"]+["*"];
try{
ka=yc.href
}catch(Rd){
ka=z.createElement("a"),ka.href="",ka=ka.href
}qa=mc.exec(ka.toLowerCase())||[];
f.fn.load=function(b,d,e){
if("string"!=typeof b&&nc)return nc.apply(this,arguments);
if(!this.length)return this;
var m,g,j,p=this,n=b.indexOf(" ");
return 0<=n&&(m=b.slice(n,b.length),b=b.slice(0,n)),f.isFunction(d)?(e=d,d=c):d&&"object"==typeof d&&(g="POST"),f.ajax({
url:b,type:g,dataType:"html",
data:d,complete:function(b,c){
e&&p.each(e,j||[b.responseText,c,b])
}
}).done(function(b){
j=arguments;
p.html(m?f("<div>").append(b.replace(Hd,"")).find(m):b)
}),this
};
f.each("ajaxStart ajaxStop ajaxComplete ajaxError ajaxSuccess ajaxSend".split(" "),function(b,c){
f.fn[c]=function(b){
return this.on(c,b)
}
});
f.each(["get","post"],function(b,d){
f[d]=function(b,e,m,g){
return f.isFunction(e)&&(g=g||m,m=e,e=c),f.ajax({
type:d,url:b,data:e,success:m,dataType:g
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
function e(b,d,l,j){
var u,v,q,y,B,C=d;
if(2!==E){
E=2;
n&&clearTimeout(n);
p=c;
g=j||"";
G.readyState=0<b?4:0;
if(l){
y=r;
j=G;
var U,R,D,I,J=y.contents,L=y.dataTypes,P=y.responseFields;
for(R in P)R in l&&(j[P[R]]=l[R]);
for(;
"*"===L[0];
)L.shift(),
U===c&&(U=y.mimeType||j.getResponseHeader("content-type"));
if(U)for(R in J)if(J[R]&&J[R].test(U)){
L.unshift(R);
break
}if(L[0]in l)D=L[0];
else{
for(R in l){
if(!L[0]||y.converters[R+" "+L[0]]){
D=R;
break
}I||(I=R)
}D=D||I
}y=l=D?(D!==L[0]&&L.unshift(D),l[D]):void 0
}if(200<=b&&300>b||304===b)if(r.ifModified&&(B=G.getResponseHeader("Last-Modified"),B&&(f.lastModified[m]=B),B=G.getResponseHeader("Etag"),B&&(f.etag[m]=B)),304===b)C="notmodified",u=!0;
else{
var F;
a:{
u=r;
v=y;
var N,C=u.dataTypes.slice();
l=C[0];
U=
{

};
R=0;
u.dataFilter&&(v=u.dataFilter(v,u.dataType));
if(C[1])for(F in u.converters)U[F.toLowerCase()]=u.converters[F];
for(;
q=C[++R];
)if("*"!==q){
if("*"!==l&&l!==q){
F=U[l+" "+q]||U["* "+q];
if(!F)for(N in U)if(B=N.split(" "),B[1]===q&&(F=U[l+" "+B[0]]||U["* "+B[0]])){
!0===F?F=U[N]:!0!==U[N]&&(q=B[0],C.splice(R--,0,q));
break
}if(!0!==F)if(F&&u["throws"])v=F(v);
else try{
v=F(v)
}catch(Q){
F={
state:"parsererror",error:F?Q:"No conversion from "+l+" to "+q
};
break a
}
}l=q
}F={
state:"success",data:v
}
}u=F;
C=u.state;

v=u.data;
q=u.error;
u=!q
}else if(q=C,!C||b)C="error",0>b&&(b=0);
G.status=b;
G.statusText=(d||C)+"";
u?K.resolveWith(t,[v,C,G]):K.rejectWith(t,[G,C,q]);
G.statusCode(z);
z=c;
s&&H.trigger("ajax"+(u?"Success":"Error"),[G,r,u?v:q]);
A.fireWith(t,[G,C]);
s&&(H.trigger("ajaxComplete",[G,r]),--f.active||f.event.trigger("ajaxStop"))
}
}"object"==typeof b&&(d=b,b=c);
d=d||{

};
var m,g,j,p,n,v,s,q,r=f.ajaxSetup({

},d),t=r.context||r,H=t!==r&&(t.nodeType||t instanceof f)?f(t):f.event,K=f.Deferred(),A=f.Callbacks("once memory"),
z=r.statusCode||{

},C={

},D={

},E=0,I="canceled",G={
readyState:0,setRequestHeader:function(b,c){
if(!E){
var d=b.toLowerCase();
b=D[d]=D[d]||b;
C[b]=c
}return this
},getAllResponseHeaders:function(){
return 2===E?g:null
},getResponseHeader:function(b){
var d;
if(2===E){
if(!j)for(j={

};
d=Ed.exec(g);
)j[d[1].toLowerCase()]=d[2];
d=j[b.toLowerCase()]
}return d===c?null:d
},overrideMimeType:function(b){
return E||(r.mimeType=b),this
},abort:function(b){
return b=b||I,p&&p.abort(b),e(0,b),this
}
};
K.promise(G);
G.success=G.done;

G.error=G.fail;
G.complete=A.add;
G.statusCode=function(b){
if(b){
var c;
if(2>E)for(c in b)z[c]=[z[c],b[c]];
else c=b[G.status],G.always(c)
}return this
};
r.url=((b||r.url)+"").replace(Dd,"").replace(Gd,qa[1]+"//");
r.dataTypes=f.trim(r.dataType||"*").toLowerCase().split(fa);
null==r.crossDomain&&(v=mc.exec(r.url.toLowerCase())||!1,r.crossDomain=v&&v.join(":")+(v[3]?"":"http:"===v[1]?80:443)!==qa.join(":")+(qa[3]?"":"http:"===qa[1]?80:443));
r.data&&r.processData&&"string"!=typeof r.data&&(r.data=f.param(r.data,
r.traditional));
na(Za,r,d,G);
if(2===E)return G;
s=r.global;
r.type=r.type.toUpperCase();
r.hasContent=!Fd.test(r.type);
s&&0===f.active++&&f.event.trigger("ajaxStart");
if(!r.hasContent&&(r.data&&(r.url+=(lc.test(r.url)?"&":"?")+r.data,delete r.data),m=r.url,!1===r.cache)){
v=f.now();
var J=r.url.replace(Id,"$1_="+v);
r.url=J+(J===r.url?(lc.test(r.url)?"&":"?")+"_="+v:"")
}(r.data&&r.hasContent&&!1!==r.contentType||d.contentType)&&G.setRequestHeader("Content-Type",r.contentType);
r.ifModified&&(m=m||r.url,
f.lastModified[m]&&G.setRequestHeader("If-Modified-Since",f.lastModified[m]),f.etag[m]&&G.setRequestHeader("If-None-Match",f.etag[m]));
G.setRequestHeader("Accept",r.dataTypes[0]&&r.accepts[r.dataTypes[0]]?r.accepts[r.dataTypes[0]]+("*"!==r.dataTypes[0]?", "+pc+";
 q=0.01":""):r.accepts["*"]);
for(q in r.headers)G.setRequestHeader(q,r.headers[q]);
if(!r.beforeSend||!1!==r.beforeSend.call(t,G,r)&&2!==E){
I="abort";
for(q in{
success:1,error:1,complete:1
})G[q](r[q]);
if(p=na(oc,r,d,G)){
G.readyState=1;
s&&H.trigger("ajaxSend",
[G,r]);
r.async&&0<r.timeout&&(n=setTimeout(function(){
G.abort("timeout")
},r.timeout));
try{
E=1,p.send(C,e)
}catch(L){
if(2>E)e(-1,L);
else throw L;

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
f.ajaxPrefilter("json jsonp",function(d,e,m){
var g,j,p,n=d.data,v=d.url,r=!1!==d.jsonp,s=r&&Va.test(v),
q=r&&!s&&"string"==typeof n&&!(d.contentType||"").indexOf("application/x-www-form-urlencoded")&&Va.test(n);
if("jsonp"===d.dataTypes[0]||s||q)return g=d.jsonpCallback=f.isFunction(d.jsonpCallback)?d.jsonpCallback():d.jsonpCallback,j=b[g],s?d.url=v.replace(Va,"$1"+g):q?d.data=n.replace(Va,"$1"+g):r&&(d.url+=(Jd.test(v)?"&":"?")+d.jsonp+"="+g),d.converters["script json"]=function(){
return p||f.error(g+" was not called"),p[0]
},d.dataTypes[0]="json",b[g]=function(){
p=arguments
},m.always(function(){
b[g]=
j;
d[g]&&(d.jsonpCallback=e.jsonpCallback,qc.push(g));
p&&f.isFunction(j)&&j(p[0]);
p=j=c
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
var d,e=
z.head||z.getElementsByTagName("head")[0]||z.documentElement;
return{
send:function(f,m){
d=z.createElement("script");
d.async="async";
b.scriptCharset&&(d.charset=b.scriptCharset);
d.src=b.url;
d.onload=d.onreadystatechange=function(b,f){
if(f||!d.readyState||/loaded|complete/.test(d.readyState))d.onload=d.onreadystatechange=null,e&&d.parentNode&&e.removeChild(d),d=c,f||m(200,"success")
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
send:function(m,g){
var j,p,n=d.xhr();
d.username?n.open(d.type,d.url,d.async,d.username,d.password):n.open(d.type,d.url,d.async);
if(d.xhrFields)for(p in d.xhrFields)n[p]=
d.xhrFields[p];
d.mimeType&&n.overrideMimeType&&n.overrideMimeType(d.mimeType);
!d.crossDomain&&!m["X-Requested-With"]&&(m["X-Requested-With"]="XMLHttpRequest");
try{
for(p in m)n.setRequestHeader(p,m[p])
}catch(v){

}n.send(d.hasContent&&d.data||null);
e=function(b,m){
var p,v,r,s,q;
try{
if(e&&(m||4===n.readyState))if(e=c,j&&(n.onreadystatechange=f.noop,ub&&delete ra[j]),m)4!==n.readyState&&n.abort();
else{
p=n.status;
r=n.getAllResponseHeaders();
s={

};
(q=n.responseXML)&&q.documentElement&&(s.xml=q);
try{
s.text=
n.responseText
}catch(t){

}try{
v=n.statusText
}catch(H){
v=""
}!p&&d.isLocal&&!d.crossDomain?p=s.text?200:404:1223===p&&(p=204)
}
}catch(y){
m||g(-1,y)
}s&&g(p,v,s,r)
};
d.async?4===n.readyState?setTimeout(e,0):(j=++Ld,ub&&(ra||(ra={

},f(b).unload(ub)),ra[j]=e),n.onreadystatechange=e):e()
},abort:function(){
e&&e(0,1)
}
}
}
});
var Aa,Wa,Md=/^(?:toggle|show|hide)$/,Nd=RegExp("^(?:([-+])=|)("+Ea+")([a-z%]*)$","i"),Od=/queueHooks$/,Ba=[function(b,c,d){
var e,m,g,j,p,n,v=this,r=b.style,s={

},q=[],t=b.nodeType&&K(b);
d.queue||
(p=f._queueHooks(b,"fx"),null==p.unqueued&&(p.unqueued=0,n=p.empty.fire,p.empty.fire=function(){
p.unqueued||n()
}),p.unqueued++,v.always(function(){
v.always(function(){
p.unqueued--;
f.queue(b,"fx").length||p.empty.fire()
})
}));
1===b.nodeType&&("height"in c||"width"in c)&&(d.overflow=[r.overflow,r.overflowX,r.overflowY],"inline"===f.css(b,"display")&&"none"===f.css(b,"float")&&(!f.support.inlineBlockNeedsLayout||"inline"===P(b.nodeName)?r.display="inline-block":r.zoom=1));
d.overflow&&(r.overflow="hidden",
f.support.shrinkWrapBlocks||v.done(function(){
r.overflow=d.overflow[0];
r.overflowX=d.overflow[1];
r.overflowY=d.overflow[2]
}));
for(e in c)m=c[e],Md.exec(m)&&(delete c[e],m!==(t?"hide":"show")&&q.push(e));
if(m=q.length){
g=f._data(b,"fxshow")||f._data(b,"fxshow",{

});
t?f(b).show():v.done(function(){
f(b).hide()
});
v.done(function(){
var c;
f.removeData(b,"fxshow",!0);
for(c in s)f.style(b,c,s[c])
});
for(e=0;
e<m;
e++)c=q[e],j=v.createTween(c,t?g[c]:0),s[c]=g[c]||f.style(b,c),c in g||(g[c]=j.start,t&&(j.end=j.start,
j.start="width"===c||"height"===c?1:0))
}
}],ta={
"*":[function(b,c){
var d,e,m=this.createTween(b,c),g=Nd.exec(c),j=m.cur(),p=+j||0,n=1,v=20;
if(g){
d=+g[2];
e=g[3]||(f.cssNumber[b]?"":"px");
if("px"!==e&&p){
p=f.css(m.elem,b,!0)||d||1;
do n=n||".5",p/=n,f.style(m.elem,b,p+e);
while(n!==(n=m.cur()/j)&&1!==n&&--v)
}m.unit=e;
m.start=p;
m.end=g[1]?p+(g[1]+1)*d:d
}return m
}]
};
f.Animation=f.extend(Bb,{
tweener:function(b,c){
f.isFunction(b)?(c=b,b=["*"]):b=b.split(" ");
for(var d,e=0,m=b.length;
e<m;
e++)d=b[e],ta[d]=ta[d]||
[],ta[d].unshift(c)
},prefilter:function(b,c){
c?Ba.unshift(b):Ba.push(b)
}
});
f.Tween=S;
S.prototype={
constructor:S,init:function(b,c,d,e,m,g){
this.elem=b;
this.prop=d;
this.easing=m||"swing";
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
f.fn[c]=function(e,m,g){
return null==e||"boolean"==typeof e||!b&&f.isFunction(e)&&f.isFunction(m)?d.apply(this,arguments):this.animate(Ca(c,!0),e,m,g)
}
});
f.fn.extend({
fadeTo:function(b,c,d,e){
return this.filter(K).css("opacity",
0).show().end().animate({
opacity:c
},b,d,e)
},animate:function(b,c,d,e){
var m=f.isEmptyObject(b),g=f.speed(c,d,e);
c=function(){
var c=Bb(this,f.extend({

},b),g);
m&&c.stop(!0)
};
return m||!1===g.queue?this.each(c):this.queue(g.queue,c)
},stop:function(b,d,e){
var m=function(b){
var c=b.stop;
delete b.stop;
c(e)
};
return"string"!=typeof b&&(e=d,d=b,b=c),d&&!1!==b&&this.queue(b||"fx",[]),this.each(function(){
var c=!0,d=null!=b&&b+"queueHooks",g=f.timers,l=f._data(this);
if(d)l[d]&&l[d].stop&&m(l[d]);
else for(d in l)l[d]&&
l[d].stop&&Od.test(d)&&m(l[d]);
for(d=g.length;
d--;
)g[d].elem===this&&(null==b||g[d].queue===b)&&(g[d].anim.stop(e),c=!1,g.splice(d,1));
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
f.fn[b]=function(b,d,e){
return this.animate(c,b,d,e)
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
var d,e,m,g,j,p,n,v={
top:0,left:0
},r=this[0],s=r&&r.ownerDocument;
if(s)return(e=s.body)===r?f.offset.bodyOffset(r):(d=s.documentElement,f.contains(d,r)?("undefined"!=typeof r.getBoundingClientRect&&(v=r.getBoundingClientRect()),m=Cb(s),g=d.clientTop||e.clientTop||0,j=d.clientLeft||e.clientLeft||0,p=m.pageYOffset||d.scrollTop,n=m.pageXOffset||d.scrollLeft,{
top:v.top+p-g,left:v.left+n-j
}):v)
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
var m=f(b),g=m.offset(),j=f.css(b,"top"),p=f.css(b,"left"),n={

},v={

},r,s;
("absolute"===e||"fixed"===e)&&-1<f.inArray("auto",[j,p])?(v=m.position(),r=v.top,s=v.left):(r=parseFloat(j)||0,s=parseFloat(p)||0);
f.isFunction(c)&&(c=c.call(b,d,g));
null!=
c.top&&(n.top=c.top-g.top+r);
null!=c.left&&(n.left=c.left-g.left+s);
"using"in c?c.using.call(b,n):m.css(n)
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
var e=/Y/.test(d);
f.fn[b]=function(m){
return f.access(this,function(b,m,g){
var j=Cb(b);
if(g===c)return j?d in j?j[d]:j.document.documentElement[m]:b[m];
j?j.scrollTo(e?f(j).scrollLeft():g,e?g:f(j).scrollTop()):b[m]=g
},b,m,arguments.length,null)
}
});
f.each({
Height:"height",Width:"width"
},function(b,d){
f.each({
padding:"inner"+
b,content:d,"":"outer"+b
},function(e,m){
f.fn[m]=function(m,g){
var j=arguments.length&&(e||"boolean"!=typeof m),p=e||(!0===m||!0===g?"margin":"border");
return f.access(this,function(d,e,m){
var g;
return f.isWindow(d)?d.document.documentElement["client"+b]:9===d.nodeType?(g=d.documentElement,Math.max(d.body["scroll"+b],g["scroll"+b],d.body["offset"+b],g["offset"+b],g["client"+b])):m===c?f.css(d,e,m,p):f.style(d,e,m,p)
},d,j?m:c,j,null)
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
var j=document.createElement("object");

j.id="jukebox-flashstream-"+this.id;
j.setAttribute("type","application/x-shockwave-flash");
j.setAttribute("classid","clsid:d27cdb6e-ae6d-11cf-96b8-444553540000");
j.setAttribute("width","0");
j.setAttribute("height","0");
g.movie=d+"?x="+(Date.now?Date.now():+new Date);
g.flashvars=b.join("&amp;
");
for(e in g)b=document.createElement("param"),b.setAttribute("name",e),b.setAttribute("value",g[e]),j.appendChild(b);
c.outerHTML=j.outerHTML;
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
d,e,g=0,j=c.length;
g<j;
g++)if(e=c[g].e,c[g].m.length&&"object"===typeof c[g].m)for(var q=0,t=c[g].m.length;
q<t;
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
var MarketJS={

};

(function(){
function b(b,g,j,q){
try{
var t=window.XDomainRequest?new XDomainRequest:new XMLHttpRequest,n;
switch(b){
case "single-metric-write":n=c+"/metric/write/"+d+"/"+g+"/"+j;
break;
case "single-metric-read":n=c+"/metric/read/single/"+d+"/"+g;
break;
case "multi-metric-write":n=c+"/metric/write";
break;
case "multi-metric-read":n=c+"/metric/read/multi/"+d+"?"+g;
break;
case "leaderboard-read":n=c+"/leaderboard/read/"+d+"?"+g;
break;
case "leaderboard-write":break;
default:console.log("no mode found")
}t.onerror=
function(){
console.log(t.responseText)
};
t.onload=function(){
var b=JSON.parse(t.responseText);
q?(console.log("passing to callback ..."),q(b)):console.log(b)
};
window.XDomainRequest?t.open("GET",n):t.open("GET",n,!0);
t.send()
}catch(s){
console.log(s)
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
}catch(j){
console.log(j)
}
},Read:function(c,d,j){
var q="";
for(i=0;
i<c.length;
i++)q+="metric_name=",q+=c[i],i!=c.length-1&&(q+="&");
q+=j?"&rank_ascending=yes":"&rank_ascending=no";
console.log(q);
b("multi-metric-read",q,0,d)
}
};
MarketJS.Player={

};
MarketJS.Player.Read={
Leaderboard:function(b,g,j){
b=c+"/read/player/game/leaderboard/"+b+"/"+g+
"/"+d;
g={

};
try{
$.get(b,g,j,"json")
}catch(q){
console.log(q)
}
}
};
MarketJS.Login={
Basic:function(b,g){
var j={

};
j.game_key=d;
j.login_method="basic";
for(var q in b)j[q]=b[q];
console.log("login payload:",j);
try{
$.post(c+"/login",j,g)
}catch(t){
console.log(t)
}
}
};
MarketJS.Leaderboard={
Write:function(b,g,j,q){
var t={

};
t.game_key=d;
t.player_key=b;
t.metric_name=g;
t.metric_value=j;
t.cumulative=q?"true":"false";
try{
$.post(c+"/write/leaderboard",t,function(b){
console.log("Response: "+b)
})
}catch(n){
console.log(n)
}
},
Read:function(c,d,j,q){
c="metric_name="+c+(d?"&rank_ascending=yes":"&rank_ascending=no");
c+="&metric_count=";
c+=j;
b("leaderboard-read",c,0,q)
}
};
MarketJS.Platform={
Read:function(){
var b=/iPhone/i.test(navigator.userAgent),c=/iPad/i.test(navigator.userAgent),d=/android/i.test(navigator.userAgent),q=/(iPhone|iPod|iPad).*AppleWebKit(?!.*Safari)/i.test(navigator.userAgent);
return b?"iPhone":c?"iPad":d?"Android":q?"WebView":"Web"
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
var c=t[b];
return"string"===typeof c?c:"\\u"+("0000"+b.charCodeAt(0).toString(16)).slice(-4)
})+'"':'"'+b+'"'
}function d(b,e){
var m,g,v,t,K=j,C,A=e[b];
A&&"object"===typeof A&&"function"===typeof A.toJSON&&(A=A.toJSON(b));
"function"===typeof n&&(A=n.call(e,b,A));
switch(typeof A){
case "string":return c(A);
case "number":return isFinite(A)?String(A):"null";
case "boolean":case "null":return String(A);

case "object":if(!A)return"null";
j+=q;
C=[];
if("[object Array]"===Object.prototype.toString.apply(A)){
t=A.length;
for(m=0;
m<t;
m+=1)C[m]=d(m,A)||"null";
v=0===C.length?"[]":j?"[\n"+j+C.join(",\n"+j)+"\n"+K+"]":"["+C.join(",")+"]";
j=K;
return v
}if(n&&"object"===typeof n){
t=n.length;
for(m=0;
m<t;
m+=1)g=n[m],"string"===typeof g&&(v=d(g,A))&&C.push(c(g)+(j?": ":":")+v)
}else for(g in A)Object.hasOwnProperty.call(A,g)&&(v=d(g,A))&&C.push(c(g)+(j?": ":":")+v);
v=0===C.length?"{

}":j?"{
\n"+j+C.join(",\n"+j)+"\n"+
K+"
}":"{
"+C.join(",")+"
}";
j=K;
return v
}
}"function"!==typeof Date.prototype.toJSON&&(Date.prototype.toJSON=function(){
return isFinite(this.valueOf())?this.getUTCFullYear()+"-"+b(this.getUTCMonth()+1)+"-"+b(this.getUTCDate())+"T"+b(this.getUTCHours())+":"+b(this.getUTCMinutes())+":"+b(this.getUTCSeconds())+"Z":null
},String.prototype.toJSON=Number.prototype.toJSON=Boolean.prototype.toJSON=function(){
return this.valueOf()
});
var e=/[\u0000\u00ad\u0600-\u0604\u070f\u17b4\u17b5\u200c-\u200f\u2028-\u202f\u2060-\u206f\ufeff\ufff0-\uffff]/g,
g=/[\\\"\x00-\x1f\x7f-\x9f\u00ad\u0600-\u0604\u070f\u17b4\u17b5\u200c-\u200f\u2028-\u202f\u2060-\u206f\ufeff\ufff0-\uffff]/g,j,q,t={
"\b":"\\b","\t":"\\t","\n":"\\n","\f":"\\f","\r":"\\r",'"':'\\"',"\\":"\\\\"
},n;
"function"!==typeof JSON.stringify&&(JSON.stringify=function(b,c,e){
var g;
q=j="";
if("number"===typeof e)for(g=0;
g<e;
g+=1)q+=" ";
else"string"===typeof e&&(q=e);
if((n=c)&&"function"!==typeof c&&("object"!==typeof c||"number"!==typeof c.length))throw Error("JSON.stringify");
return d("",{
"":b
})
});

"function"!==typeof JSON.parse&&(JSON.parse=function(b,c){
function d(b,e){
var g,j,p=b[e];
if(p&&"object"===typeof p)for(g in p)Object.hasOwnProperty.call(p,g)&&(j=d(p,g),void 0!==j?p[g]=j:delete p[g]);
return c.call(b,e,p)
}var g;
b=String(b);
e.lastIndex=0;
e.test(b)&&(b=b.replace(e,function(b){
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
var j="undefined"===typeof c.createGain?c.createGainNode():c.createGain();
j.gain.value=1;
j.connect(c.destination)
}var q=function(){
this._volume=1;
this._muted=!1;
this.usingWebAudio=d;
this.noAudio=e;
this._howls=[]
};
q.prototype={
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
var t=new q,q=null;
if(!e)var q=new Audio,n={
mp3:!!q.canPlayType("audio/mpeg;
").replace(/^no$/,""),opus:!!q.canPlayType('audio/ogg;
 codecs="opus"').replace(/^no$/,""),ogg:!!q.canPlayType('audio/ogg;
 codecs="vorbis"').replace(/^no$/,""),wav:!!q.canPlayType('audio/wav;
 codecs="1"').replace(/^no$/,""),m4a:!!(q.canPlayType("audio/x-m4a;
")||q.canPlayType("audio/aac;
")).replace(/^no$/,
""),mp4:!!(q.canPlayType("audio/x-mp4;
")||q.canPlayType("audio/aac;
")).replace(/^no$/,""),weba:!!q.canPlayType('audio/webm;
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
t._howls.push(this);
this.load()
};
s.prototype={
load:function(){
var d=this,g=null;
if(!e){
for(var j=0;
j<d._urls.length;
j++){
var s,q;
if(d._format)s=d._format;
else if(q=d._urls[j].toLowerCase().split("?")[0],s=
(s=q.match(/.+\.([^?]+)(\?|$)/))&&2<=s.length?s:q.match(/data\:audio\/([^?]+);
/))s=s[1];
else{
d.on("loaderror");
return
}if(n[s]){
g=d._urls[j];
break
}
}if(g){
d._src=g;
if(d._webAudio){
var C=g;
if(C in b)d._duration=b[C].duration,r(d);
else{
var A=new XMLHttpRequest;
A.open("GET",C,!0);
A.responseType="arraybuffer";
A.onload=function(){
c.decodeAudioData(A.response,function(c){
c&&(b[C]=c,r(d,c))
},function(){
d.on("loaderror")
})
};
A.onerror=function(){
d._webAudio&&(d._buffer=!0,d._webAudio=!1,d._audioNode=[],delete d._gainNode,
d.load())
};
try{
A.send()
}catch(Xa){
A.onerror()
}
}
}else{
var E=new Audio;
d._audioNode.push(E);
E.src=g;
E._pos=0;
E.preload="auto";
E.volume=t._muted?0:d._volume*t.volume();
b[g]=d;
var P=function(){
d._duration=Math.ceil(10*E.duration)/10;
0===Object.getOwnPropertyNames(d._sprite).length&&(d._sprite={
_default:[0,1E3*d._duration]
});
d._loaded||(d._loaded=!0,d.on("load"));
d._autoplay&&d.play();
E.removeEventListener("canplaythrough",P,!1)
};
E.addEventListener("canplaythrough",P,!1);
E.load()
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
g._inactiveNode(function(j){
j._sprite=d;
var n=0<j._pos?j._pos:g._sprite[d][0]/1E3,r=g._sprite[d][1]/1E3-j._pos,s=!(!g._loop&&!g._sprite[d][2]),q="string"===typeof e?e:
Math.round(Date.now()*Math.random())+"",E,P={
id:q,sprite:d,loop:s
};
E=setTimeout(function(){
!g._webAudio&&s&&g.stop(P.id,P.timer).play(d,P.id);
g._webAudio&&!s&&(g._nodeById(P.id).paused=!0,g._nodeById(P.id)._pos=0);
!g._webAudio&&!s&&g.stop(P.id,P.timer);
g.on("end",q)
},1E3*r);
g._onendTimer.push(E);
P.timer=g._onendTimer[g._onendTimer.length-1];
if(g._webAudio){
E=g._sprite[d][0]/1E3;
var L=g._sprite[d][1]/1E3;
j.id=q;
j.paused=!1;
E=[s,E,L];
L=g._nodeById(q);
L.bufferSource=c.createBufferSource();
L.bufferSource.buffer=
b[g._src];
L.bufferSource.connect(L.panner);
L.bufferSource.loop=E[0];
E[0]&&(L.bufferSource.loopStart=E[1],L.bufferSource.loopEnd=E[1]+E[2]);
L.bufferSource.playbackRate.value=g._rate;
g._playStart=c.currentTime;
j.gain.value=g._volume;
"undefined"===typeof j.bufferSource.start?j.bufferSource.noteGrainOn(0,n,r):j.bufferSource.start(0,n,r)
}else if(4===j.readyState)j.id=q,j.currentTime=n,j.muted=t._muted,j.volume=g._volume*t.volume(),setTimeout(function(){
j.play()
},0);
else{
g._clearEndTimer(E);
var za=d,na=
e,sa=function(){
g.play(za,na);
j.removeEventListener("canplaythrough",sa,!1)
};
j.addEventListener("canplaythrough",sa,!1);
return g
}g.on("play");
"function"===typeof e&&e(q);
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
var j=e?g._nodeById(e):g._activeNode();
j&&(g._pos3d=[b,c,d],j.panner.setPosition(b,c,d))
}
}else return g._pos3d;
return g
},fade:function(b,c,d,
e,g){
var j=this,n=Math.abs(b-c),r=b>c?"down":"up",n=n/0.01,s=d/n;
if(!j._loaded)return j.on("load",function(){
j.fade(b,c,d,e,g)
}),j;
j.volume(b,g);
for(var q=1;
q<=n;
q++)(function(){
var b=Math.round(1E3*(j._volume+("up"===r?0.01:-0.01)*q))/1E3;
setTimeout(function(){
j.volume(b,g);
b===c&&e&&e()
},s*q)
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
if(d)var r=function(b,c){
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
Howler:t,Howl:s
}
});
"undefined"!==typeof exports&&(exports.Howler=t,exports.Howl=s);
window.Howler=t;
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
},getImagePixels:function(b,c,d,e,g){
var j=ig.$new("canvas");
j.width=b.width;
j.height=b.height;
var q=j.getContext("2d");
ig.System.SCALE.CRISP(j,q);
var t=ig.getVendorAttribute(q,"backingStorePixelRatio")||1;
ig.normalizeVendorAttribute(q,"getImageDataHD");
var C=b.width/t,A=b.height/t;
j.width=Math.ceil(C);
j.height=Math.ceil(A);
q.drawImage(b,
0,0,C,A);
return 1===t?q.getImageData(c,d,e,g):q.getImageDataHD(c,d,e,g)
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
for(var d=ig._loadQueue[c],e=!0,g=0;
g<d.requires.length;
g++){
var j=d.requires[g];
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

for(g=0;
g<j.length;
g++)d=ig.modules[j[g]],(!d||!d.loaded)&&e.push(j[g]);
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
var e=1,g={

};
b.ig.setAnimation=function(c,d){
var j=e++;
g[j]=!0;
var m=function(){
g[j]&&(b.requestAnimationFrame(m,d),c())
};
b.requestAnimationFrame(m,d);
return j
};
b.ig.clearAnimation=function(b){
delete g[b]
}
}else b.ig.setAnimation=function(c){
return b.setInterval(c,1E3/60)
},b.ig.clearAnimation=function(c){
b.clearInterval(c)
};
var j=!1,q=/xyz/.test(function(){
xyz
})?/\bparent\b/:
/.*/;
b.ig.Class=function(){

};
var t=function(b){
var c=this.prototype,d={

},e;
for(e in b)"function"==typeof b[e]&&"function"==typeof c[e]&&q.test(b[e])?(d[e]=c[e],c[e]=function(b,c){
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
if(!j){
if(this.staticInstantiate){
var b=this.staticInstantiate.apply(this,arguments);
if(b)return b
}for(var c in this)"object"==typeof this[c]&&(this[c]=
ig.copy(this[c]));
this.init&&this.init.apply(this,arguments)
}return this
}var e=this.prototype;
j=!0;
var g=new this;
j=!1;
for(var p in c)g[p]="function"==typeof c[p]&&"function"==typeof e[p]&&q.test(c[p])?function(b,c){
return function(){
var d=this.parent;
this.parent=e[b];
var g=c.apply(this,arguments);
this.parent=d;
return g
}
}(p,c[p]):c[p];
d.prototype=g;
d.constructor=d;
d.extend=b.ig.Class.extend;
d.inject=t;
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
var e=e.getImageData(0,0,this.width,this.height),g=ig.$new("canvas");
g.width=c;
g.height=d;
for(var j=g.getContext("2d"),q=j.getImageData(0,0,c,d),t=0;
t<d;
t++)for(var n=0;
n<c;
n++){
var s=4*(Math.floor(t/b)*this.width+Math.floor(n/b)),r=4*(t*c+n);
q.data[r]=e.data[s];
q.data[r+1]=e.data[s+1];
q.data[r+2]=e.data[s+2];
q.data[r+3]=e.data[s+3]
}j.putImageData(q,0,0);
this.data=
g
},draw:function(b,c,d,e,g,j){
if(this.loaded){
var q=ig.system.scale;
g=(g?g:this.width)*q;
j=(j?j:this.height)*q;
ig.system.context.drawImage(this.data,d?d*q:0,e?e*q:0,g,j,ig.system.getDrawPos(b),ig.system.getDrawPos(c),g,j);
ig.Image.drawCount++
}
},drawTile:function(b,c,d,e,g,j,q){
g=g?g:e;
if(this.loaded&&!(e>this.width||g>this.height)){
var t=ig.system.scale,n=Math.floor(e*t),s=Math.floor(g*t),r=j?-1:1,m=q?-1:1;
if(j||q)ig.system.context.save(),ig.system.context.scale(r,m);
ig.system.context.drawImage(this.data,
Math.floor(d*e)%this.width*t,Math.floor(d*e/this.width)*g*t,n,s,ig.system.getDrawPos(b)*r-(j?n:0),ig.system.getDrawPos(c)*m-(q?s:0),n,s);
(j||q)&&ig.system.context.restore();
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
for(var g=this.height+this.lineSpacing,j=0;
j<b.length;
j++)this.draw(b[j],c,d+j*g,e)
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
var e=ig.system.scale,g=this.widthMap[b]*e,j=(this.height-2)*e;
ig.system.context.drawImage(this.data,this.indices[b]*e,0,g,j,ig.system.getDrawPos(c),ig.system.getDrawPos(d),g,j);
return this.widthMap[b]+this.letterSpacing
},_loadMetrics:function(b){
this.height=b.height-1;
this.widthMap=[];
this.indices=
[];
for(var c=ig.getImagePixels(b,0,b.height-1,b.width,1),d=0,e=0,g=0;
g<b.width;
g++){
var j=4*g+3;
0!=c.data[j]?e++:0==c.data[j]&&e&&(this.widthMap.push(e),this.indices.push(g-e),d++,e=0)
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
var g=new Audio(e);
g.load();

this.clips[b].push(g)
}return this.clips[b][0]
}var j=new Audio(e);
d&&(j.addEventListener("canplaythrough",function t(c){
j.removeEventListener("canplaythrough",t,!1);
d(b,!0,c)
},!1),j.addEventListener("error",function(c){
d(b,!0,c)
},!1));
j.preload="auto";
j.load();
this.clips[b]=[j];
if(c)for(c=1;
c<ig.Sound.channels;
c++)g=new Audio(e),g.load(),this.clips[b].push(g);
return j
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
fps:30,width:320,height:240,realWidth:320,realHeight:240,scale:1,tick:0,animationId:0,newGameClass:null,running:!1,delegate:null,clock:null,canvas:null,context:null,init:function(b,c,d,e,g){
this.fps=c;
this.clock=new ig.Timer;
this.canvas=ig.$(b);
this.resize(d,e,g);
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
var c=b.pageX,g=b.pageY;
b.touches&&(c=b.touches[0].clientX,g=b.touches[0].clientY);
this.mouse.x=(c-d)/ig.system.scale;
this.mouse.y=(g-e)/ig.system.scale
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

},voSoundsToLoad:[],sfxVolume:1,musicVolume:1,sfxSoundsToLoad:[{
name:"staticSound",path:"media/audio/play/static"
},{
name:"openingSound",path:"media/audio/opening/opening"
},{
name:"kittyopeningSound",path:"media/audio/opening/kittyopening"
},
{
name:"drop1",path:"media/audio/drop1"
},{
name:"drop2",path:"media/audio/drop2"
},{
name:"cycle",path:"media/audio/cycle"
},{
name:"flipover",path:"media/audio/flipover"
},{
name:"fanfare",path:"media/audio/fanfare"
}],debug:!1,init:function(){
ig.ua.mobile?(this.initSfx(),this.setupJukebox()):(this.initSfx(),this.setupDesktopMusic());
this.stopBackgroundMusic();
this.setupWindowHandler()
},allVoSoundLoaded:function(){
if(this.voSoundLoaded.length>=this.voSoundsToLoad.length){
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
ig.ua.mobile?(this.pausePosition=this.jukebox.player.pause(),this.bgmPlaying=
!1):(this.bgmPlaying=!1,ig.music.pause())
},playBackgroundMusic:function(){
ig.ua.mobile?(this.pausePosition?this.jukebox.player.resume(this.pausePosition):this.jukebox.player.play(this.jukebox.player.settings.spritemap.music.start,!0),this.bgmPlaying=!0):(this.bgmPlaying=!0,ig.music.play())
},playSound:function(b){
if((b=this[b])&&(!this.forceMuted||!this.muted)&&!b.isPlaying)this.soundBuffer.push(b),b.play()
},stopAllAndPlaySound:function(b){
this.stopAllSounds();
this.playSound(b)
},stopAllSounds:function(){
for(index=
0;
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
this.debug&&
console.log("Sounds can play")
},focusBlurMute:function(){
this.forceMuted||this.mute()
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
ig.ua.mobile?this.jukebox&&(this.jukebox.player.resume(),this.jukebox.player.setVolume(1*this.musicVolume)):ig.music.volume=
1*this.musicVolume;
this.muted=!1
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
},
initSfx:function(){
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
this.addSound(this.voSoundsToLoad[index].name,this.voSoundsToLoad[index].path,
b)
}
},setupDesktopMusic:function(){
ig.music.add("media/audio/bgm.*","background")
},setupJukebox:function(){
ig.ua.mobile&&(this.jukebox=new ig.Jukebox)
},forceLoopBGM:function(){
!this.forceMuted&&this.jukebox&&this.jukebox.player&&(this.jukebox.player.getCurrentTime()||this.jukebox.player.resume(),this.jukebox.player.settings.spritemap.music&&this.jukebox.player.settings.spritemap.music.loop?this.jukebox.player.getCurrentTime()>=this.jukebox.player.settings.spritemap.music.end&&this.jukebox.player.resume(this.jukebox.player.settings.spritemap.music.start):
this.jukebox.player.isPlaying&&this.jukebox.player.isPlaying.loop?this.jukebox.player.getCurrentTime()>=this.jukebox.player.isPlaying.end&&this.jukebox.player.resume(this.jukebox.player.isPlaying.start):this.jukebox.player.backgroundMusic&&this.jukebox.player.backgroundMusic.loop&&this.jukebox.player.getCurrentTime()>=this.jukebox.player.backgroundMusic.end&&this.jukebox.player.resume(this.jukebox.player.backgroundMusic.start))
},setSfxVolume:function(b){
this.sfxVolume=b;
Howler.volume(this.sfxVolume)
},
setMusicVolume:function(b){
this.musicVolume=b;
ig.ua.mobile?this.jukebox&&this.jukebox.player.setVolume(this.musicVolume):ig.music.volume=this.musicVolume
}
})
});
ig.baked=!0;

ig.module("impact.impact").requires("dom.ready","impact.loader","impact.system","impact.input","impact.sound","impact.sound-handler").defines(function(){
ig.main=function(b,c,d,e,g,j,q){
ig.system=new ig.System(b,d,e,g,j||1);
ig.input=new ig.Input;
ig.soundManager=new ig.SoundManager;
ig.music=new ig.Music;
ig.ready=!0;
ig.soundHandler=new ig.SoundHandler;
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
var g=0;
d==b&&Math.abs(d.vel.y-c.vel.y)<d.minBounceVelocity&&(d.standing=!0,g=c.vel.x*ig.system.tick);
b=ig.game.collisionMap.trace(d.pos.x,d.pos.y,g,d==b?-e:e,d.size.x,d.size.y);
d.pos.y=b.pos.y;
d.pos.x=b.pos.x
}else ig.game.gravity&&(c.standing||0<b.vel.y)?(d=ig.game.collisionMap.trace(b.pos.x,b.pos.y,0,-(b.pos.y+b.size.y-c.pos.y),b.size.x,b.size.y),b.pos.y=d.pos.y,0<b.bounciness&&b.vel.y>b.minBounceVelocity?b.vel.y*=-b.bounciness:(b.standing=!0,b.vel.y=0)):(d=
(b.vel.y-c.vel.y)/2,b.vel.y=-d,c.vel.y=d,g=c.vel.x*ig.system.tick,d=ig.game.collisionMap.trace(b.pos.x,b.pos.y,g,-e/2,b.size.x,b.size.y),b.pos.y=d.pos.y,b=ig.game.collisionMap.trace(c.pos.x,c.pos.y,0,e/2,c.size.x,c.size.y),c.pos.y=b.pos.y)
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
lastSlope:1,tiledef:null,init:function(b,c,g){
this.parent(b,c);
this.tiledef=g||ig.CollisionMap.defaultTileDef;
for(var j in this.tiledef)j|0>this.lastSlope&&(this.lastSlope=j|0)
},trace:function(b,c,g,j,q,t){
var n={
collision:{
x:!1,y:!1,slope:!1
},pos:{
x:b,y:c
},tile:{
x:0,y:0
}
},s=Math.ceil(Math.max(Math.abs(g),Math.abs(j))/this.tilesize);
if(1<s)for(var r=g/s,m=j/s,p=0;
p<s&&(r||m)&&!(this._traceStep(n,
b,c,r,m,q,t,g,j,p),b=n.pos.x,c=n.pos.y,n.collision.x&&(g=r=0),n.collision.y&&(j=m=0),n.collision.slope);
p++);
else this._traceStep(n,b,c,g,j,q,t,g,j,0);
return n
},_traceStep:function(b,c,g,j,q,t,n,s,r,m){
b.pos.x+=j;
b.pos.y+=q;
var p=0;
if(j){
var v=0<j?t:0,H=0>j?this.tilesize:0,p=Math.max(Math.floor(g/this.tilesize),0),K=Math.min(Math.ceil((g+n)/this.tilesize),this.height);
j=Math.floor((b.pos.x+v)/this.tilesize);
var C=Math.floor((c+v)/this.tilesize);
if(0<m||j==C||0>C||C>=this.width)C=-1;
if(0<=j&&j<this.width)for(var A=
p;
A<K&&!(-1!=C&&(p=this.data[A][C],1<p&&p<=this.lastSlope&&this._checkTileDef(b,p,c,g,s,r,t,n,C,A)));
A++)if(p=this.data[A][j],1==p||p>this.lastSlope||1<p&&this._checkTileDef(b,p,c,g,s,r,t,n,j,A)){
if(1<p&&p<=this.lastSlope&&b.collision.slope)break;
b.collision.x=!0;
b.tile.x=p;
c=b.pos.x=j*this.tilesize-v+H;
s=0;
break
}
}if(q){
v=0<q?n:0;
q=0>q?this.tilesize:0;
p=Math.max(Math.floor(b.pos.x/this.tilesize),0);
H=Math.min(Math.ceil((b.pos.x+t)/this.tilesize),this.width);
A=Math.floor((b.pos.y+v)/this.tilesize);

K=Math.floor((g+v)/this.tilesize);
if(0<m||A==K||0>K||K>=this.height)K=-1;
if(0<=A&&A<this.height)for(j=p;
j<H&&!(-1!=K&&(p=this.data[K][j],1<p&&p<=this.lastSlope&&this._checkTileDef(b,p,c,g,s,r,t,n,j,K)));
j++)if(p=this.data[A][j],1==p||p>this.lastSlope||1<p&&this._checkTileDef(b,p,c,g,s,r,t,n,j,A)){
if(1<p&&p<=this.lastSlope&&b.collision.slope)break;
b.collision.y=!0;
b.tile.y=p;
b.pos.y=A*this.tilesize-v+q;
break
}
}
},_checkTileDef:function(b,c,g,j,q,t,n,s,r,m){
var p=this.tiledef[c];
if(!p)return!1;
c=(p[2]-
p[0])*this.tilesize;
var v=(p[3]-p[1])*this.tilesize,H=p[4];
n=g+q+(0>v?n:0)-(r+p[0])*this.tilesize;
s=j+t+(0<c?s:0)-(m+p[1])*this.tilesize;
if(0<c*s-v*n){
if(0>q*-v+t*c)return H;
r=Math.sqrt(c*c+v*v);
m=v/r;
r=-c/r;
var K=n*m+s*r,p=m*K,K=r*K;
if(p*p+K*K>=q*q+t*t)return H||0.5>c*(s-t)-v*(n-q);
b.pos.x=g+q-p;
b.pos.y=j+t-K;
b.collision.slope={
x:c,y:v,nx:m,ny:r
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
trace:function(b,c,g,j){
return{
collision:{
x:!1,y:!1,slope:!1
},pos:{
x:b+g,y:c+j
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
for(var g=0;
g<e;
g++){
this.preRenderedChunks[g]=[];
for(var j=0;
j<d;
j++)this.preRenderedChunks[g][j]=this.preRenderChunk(j,g,j==d-1?b-j*this.chunkSize:this.chunkSize,g==e-1?c-g*this.chunkSize:this.chunkSize)
}
},preRenderChunk:function(b,
c,d,e){
var g=d/this.tilesize/ig.system.scale+1,j=e/this.tilesize/ig.system.scale+1,q=b*this.chunkSize/ig.system.scale%this.tilesize,t=c*this.chunkSize/ig.system.scale%this.tilesize;
b=Math.floor(b*this.chunkSize/this.tilesize/ig.system.scale);
c=Math.floor(c*this.chunkSize/this.tilesize/ig.system.scale);
var n=ig.$new("canvas");
n.width=d;
n.height=e;
d=ig.system.context;
ig.system.context=n.getContext("2d");
for(e=0;
e<g;
e++)for(var s=0;
s<j;
s++)if(e+b<this.width&&s+c<this.height){
var r=this.data[s+c][e+b];

r&&this.tiles.drawTile(e*this.tilesize-q,s*this.tilesize-t,r-1,this.tilesize)
}ig.system.context=d;
return n
},draw:function(){
this.tiles.loaded&&this.enabled&&(this.preRender?this.drawPreRendered():this.drawTiled())
},drawPreRendered:function(){
this.preRenderedChunks||this.preRenderMapToChunks();
var b=ig.system.getDrawPos(this.scroll.x),c=ig.system.getDrawPos(this.scroll.y);
this.repeat&&(b%=this.width*this.tilesize*ig.system.scale,c%=this.height*this.tilesize*ig.system.scale);
var d=Math.max(Math.floor(b/
this.chunkSize),0),e=Math.max(Math.floor(c/this.chunkSize),0),g=Math.ceil((b+ig.system.realWidth)/this.chunkSize),j=Math.ceil((c+ig.system.realHeight)/this.chunkSize),q=this.preRenderedChunks[0].length,t=this.preRenderedChunks.length;
this.repeat||(g=Math.min(g,q),j=Math.min(j,t));
for(var n=0;
e<j;
e++){
for(var s=0,r=d;
r<g;
r++){
var m=this.preRenderedChunks[e%t][r%q],p=-b+r*this.chunkSize-s,v=-c+e*this.chunkSize-n;
ig.system.context.drawImage(m,p,v);
ig.Image.drawCount++;
this.debugChunks&&(ig.system.context.strokeStyle=
"#f0f",ig.system.context.strokeRect(p,v,this.chunkSize,this.chunkSize));
this.repeat&&m.width<this.chunkSize&&p+m.width<ig.system.realWidth&&(s=this.chunkSize-m.width,g++)
}this.repeat&&m.height<this.chunkSize&&v+m.height<ig.system.realHeight&&(n=this.chunkSize-m.height,j++)
}
},drawTiled:function(){
for(var b=0,c=null,d=(this.scroll.x/this.tilesize).toInt(),e=(this.scroll.y/this.tilesize).toInt(),g=this.scroll.x%this.tilesize,j=this.scroll.y%this.tilesize,q=-g-this.tilesize,g=ig.system.width+this.tilesize-
g,t=ig.system.height+this.tilesize-j,n=-1,j=-j-this.tilesize;
j<t;
n++,j+=this.tilesize){
var s=n+e;
if(s>=this.height||0>s){
if(!this.repeat)continue;
s=0<s?s%this.height:(s+1)%this.height+this.height-1
}for(var r=-1,m=q;
m<g;
r++,m+=this.tilesize){
b=r+d;
if(b>=this.width||0>b){
if(!this.repeat)continue;
b=0<b?b%this.width:(b+1)%this.width+this.width-1
}if(b=this.data[s][b])(c=this.anims[b-1])?c.draw(m,j):this.tiles.drawTile(m,j,b-1,this.tilesize)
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
if(this._doSortEntities||this.autoSort)this.sortEntities(),this._doSortEntities=!1;
this.updateEntities();
this.checkEntities();
for(var b=0;
b<this._deferredKill.length;
b++)this.entities.erase(this._deferredKill[b]);

this._deferredKill=[];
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
var c=this.backgroundMaps[b];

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

},g=Math.floor(d.pos.y/this.cellSize),j=Math.floor((d.pos.x+d.size.x)/this.cellSize)+1,q=Math.floor((d.pos.y+d.size.y)/this.cellSize)+1,t=Math.floor(d.pos.x/this.cellSize);
t<j;
t++)for(var n=g;
n<q;
n++)if(b[t])if(b[t][n]){
for(var s=b[t][n],r=0;
r<s.length;
r++)d.touches(s[r])&&!e[s[r].id]&&(e[s[r].id]=!0,ig.Entity.checkPair(d,s[r]));
s.push(d)
}else b[t][n]=[d];
else b[t]={

},b[t][n]=[d]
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
var g=this.panelMenu.childNodes[d];
if(g.textContent>c.label){
this.panelMenu.insertBefore(b,g);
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
},_debugDrawLine:function(b,c,d,e,g){
ig.system.context.strokeStyle=b;
ig.system.context.lineWidth=1;
ig.system.context.beginPath();
ig.system.context.moveTo(ig.system.getDrawPos(c-ig.game.screen.x),ig.system.getDrawPos(d-ig.game.screen.y));
ig.system.context.lineTo(ig.system.getDrawPos(e-ig.game.screen.x),ig.system.getDrawPos(g-ig.game.screen.y));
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
var e=ig.system.scale,g=ig.$new("canvas"),
j=g.getContext("2d"),q=c.tiles.width*e,t=c.tiles.height*e,n=q/c.tilesize;
j.drawImage(c.tiles.data,0,0,q,t,0,0,n,t/c.tilesize);
j=ig.$new("canvas");
j.width=c.width*e;
j.height=c.height*e;
var s=j.getContext("2d");
ig.game.clearColor&&(s.fillStyle=ig.game.clearColor,s.fillRect(0,0,q,t));
for(t=q=0;
t<c.width;
t++)for(var r=0;
r<c.height;
r++)(q=c.data[r][t])&&s.drawImage(g,Math.floor((q-1)*e%n),Math.floor((q-1)*e/n)*e,e,e,t*e,r*e,e,e);
g=ig.$new("div");
g.className="ig_debug_map_container";
g.style.width=c.width*
e+"px";
g.style.height=c.height*e+"px";
n=ig.$new("div");
n.className="ig_debug_map_screen";
n.style.width=ig.system.width/c.tilesize*e-2+"px";
n.style.height=ig.system.height/c.tilesize*e-2+"px";
this.mapScreens[d]=n;
g.appendChild(j);
g.appendChild(n);
b.container.appendChild(g)
},afterRun:function(){
for(var b=ig.system.scale,c=0;
c<this.maps.length;
c++){
var d=this.maps[c],e=this.mapScreens[c];
if(d&&e){
var g=d.scroll.x/d.tilesize,j=d.scroll.y/d.tilesize;
d.repeat&&(g%=d.width,j%=d.height);
e.style.left=g*b+
"px";
e.style.top=j*b+"px"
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
var g=ig.$new("span");
g.className="ig_debug_legend_number";
g.appendChild(document.createTextNode("0"));
var j=ig.$new("span");
j.className="ig_debug_legend";
j.appendChild(e);
j.appendChild(document.createTextNode(c+" ("));
j.appendChild(g);
j.appendChild(document.createTextNode("ms)"));
this.container.appendChild(j);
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
var e=this.clocks[d];
e.html.textContent=e.avg.toFixed(2);
if(e.color&&0<e.current){
this.ctx.fillStyle=e.color;
var g=e.current*this.msHeight,c=c-g;
this.ctx.fillRect(b,c,1,g);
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
loadingBgImage:new ig.Image("media/graphics/game/loading/loading-bg.jpg"),loadingBarImage:new ig.Image("media/graphics/game/loading/loading-bar.png"),loadingBarSize:{
x:293,y:22
},init:function(b,c){
this.parent(b,c);
ig.ua.mobile&&_SETTINGS.Ad.Mobile.Preroll.Enabled&&MobileAdInGamePreroll.Initialize();
ig.system.context.font="18px vinhan, Helvetica, Verdana"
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
this.customAnim.currentFrame<this.customAnim.sequence.length?this.customAnim.currentFrame++:this.customAnim.currentFrame=0;
this.customAnim.gotoFrame(this.customAnim.currentFrame)
},
draw:function(){
this._drawStatus+=(this.status-this._drawStatus)/5;
ig.system.context.fillStyle="#000";
ig.system.context.fillRect(0,0,ig.system.width,ig.system.height);
this.loadingBgImage.draw(0,0);
this.loadingBarImage.draw(168,388,0,0,this.loadingBarSize.x*this._drawStatus,this.loadingBarSize.y)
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

},j={

},q={

},t=0,n=!1,s=!1,r=!1;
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
t=0;
-1==b.tweens.indexOf(this)&&b.tweens.push(this);
s=!0;
n=new ig.Timer;
for(var d in c)this.initEnd(d,c,j);
for(d in j)this.initStart(d,j,b,g),this.initDelta(d,q,b,j)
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
if(!s)return!1;
if(this.delay){
if(n.delta()<this.delay)return;
this.delay=0;
n.reset()
}if(this.paused||this.complete)return!1;
var c=(n.delta()+t)/this.duration,c=1<c?1:c,d=this.easing(c);
for(property in q)this.propUpdate(property,b,g,q,d);
if(1<=c){
if(0==this.loopNum||
!this.loop){
this.complete=!0;
if(this.onComplete)this.onComplete();
r&&r.start();
return!1
}if(this.loop==ig.Tween.Loop.Revert){
for(property in g)this.propSet(property,g,b);
t=0;
n.reset();
-1!=this.loopNum&&this.loopNum--
}else if(this.loop==ig.Tween.Loop.Reverse){
c={

};
d={

};
ig.merge(c,j);
ig.merge(d,g);
ig.merge(g,c);
ig.merge(j,d);
for(property in j)this.initDelta(property,q,b,j);
t=0;
n.reset();
-1!=this.loopNum&&this.loopNum--
}
}
};
this.pause=function(){
this.paused=!0;
t+=n.delta()
};
this.resume=function(){
this.paused=
!1;
n.reset()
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
ig.module("plugins.jukebox").defines(function(){
ig.Jukebox=ig.Class.extend({
init:function(){
this.player=new jukebox.Player({
resources:["media/audio/bgm.mp3","media/audio/bgm.ogg"],autoplay:"music",spritemap:{
music:{
start:0,end:16,loop:!0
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
},splash_320x480:new ig.AnimationSheet("branding/splash_320x480.png",320,200),splash_480x640:new ig.AnimationSheet("branding/splash_480x640.png",480,240),powered_by:new ig.Image("branding/powered.png"),init:function(b,c,d){
this.parent(b,c,d);
320>=
ig.system.width?(this.size.x=320,this.size.y=200,this.anims.idle=new ig.Animation(this.splash_320x480,0,[0],!0)):(this.size.x=480,this.size.y=240,this.anims.idle=new ig.Animation(this.splash_480x640,0,[0],!0));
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
this.checkClickableLayer("branding-splash",_SETTINGS.Branding.Logo.Link,!0)
},doesClickableLayerExist:function(b){
for(k in dynamicClickableEntityDivs)if(k==b)return!0;
return!1
},checkClickableLayer:function(b,c,d){
"undefined"==typeof wm&&(this.doesClickableLayerExist(b)?(ig.game.showOverlay([b]),$("#"+b).find("[href]").attr("href",c)):this.createClickableOutboundLayer(b,c,"media/graphics/misc/invisible.png",
d))
},createClickableOutboundLayer:function(b,c,d,e){
var g=ig.$new("div");
g.id=b;
document.body.appendChild(g);
$("#"+g.id).css("float","left");
$("#"+g.id).css("position","absolute");
if(ig.ua.mobile){
var j=window.innerHeight/mobileHeight,q=window.innerWidth/mobileWidth;
$("#"+g.id).css("left",this.pos.x*q);
$("#"+g.id).css("top",this.pos.y*j);
$("#"+g.id).css("width",this.size.x*q);
$("#"+g.id).css("height",this.size.y*j)
}else j=w/2-destW/2,q=h/2-destH/2,console.log(j,q),$("#"+g.id).css("left",j+this.pos.x*
multiplier),$("#"+g.id).css("top",q+this.pos.y*multiplier),$("#"+g.id).css("width",this.size.x*multiplier),$("#"+g.id).css("height",this.size.y*multiplier);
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
320>=ig.system.width?this.powered_by.draw(ig.system.width-85,ig.system.height-35):this.powered_by.draw(ig.system.width-100,ig.system.height-35);
this.parent()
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
_SETTINGS.Branding.Logo.LinkEnabled&&(console.log("logo link enabled"),this.checkClickableLayer(b,_SETTINGS.Branding.Logo.Link,!0));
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
var j=window.innerHeight/mobileHeight,q=window.innerWidth/
mobileWidth;
$("#"+g.id).css("left",this.pos.x*q);
$("#"+g.id).css("top",this.pos.y*j);
$("#"+g.id).css("width",this.size.x*q);
$("#"+g.id).css("height",this.size.y*j)
}else j=w/2-destW/2,q=h/2-destH/2,console.log(j,q),$("#"+g.id).css("left",j+this.pos.x*multiplier),$("#"+g.id).css("top",q+this.pos.y*multiplier),$("#"+g.id).css("width",this.size.x*multiplier),$("#"+g.id).css("height",this.size.y*multiplier);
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
size:{
x:102,y:113
},init:function(b,c,d){
this.parent(b,c,d)
},ready:function(){
setTimeout(this.spawnDiv(),5)
},spawnDiv:function(){
this.canSpawnDiv||(this.canSpawnDiv=!0,_SETTINGS.MoreGames.Enabled?this.checkClickableLayer(this.divLayerName?this.divLayerName:"more-games",_SETTINGS.MoreGames.Link,!0):this.kill())
},doesClickableLayerExist:function(b){
for(k in dynamicClickableEntityDivs)if(k==
b)return!0;
return!1
},checkClickableLayer:function(b,c,d){
"undefined"==typeof wm&&(this.doesClickableLayerExist(b)?(ig.game.showOverlay([b]),$("#"+b).find("[href]").attr("href",c),ig.ua.mobile?(c=window.innerHeight/mobileHeight,d=window.innerWidth/mobileWidth,$("#"+b).css("left",this.pos.x*d),$("#"+b).css("top",this.pos.y*c),$("#"+b).css("width",this.size.x*d),$("#"+b).css("height",this.size.y*c)):(c=document.getElementById("game").offsetLeft,d=document.getElementById("game").offsetTop,$("#"+b).css("left",
c+this.pos.x*multiplier),$("#"+b).css("top",d+this.pos.y*multiplier),$("#"+b).css("width",this.size.x*multiplier),$("#"+b).css("height",this.size.y*multiplier))):this.createClickableOutboundLayer(b,c,"media/graphics/misc/invisible.png",d))
},createClickableOutboundLayer:function(b,c,d,e){
var g=ig.$new("div");
g.id=b;
document.body.appendChild(g);
$("#"+g.id).css("float","left");
$("#"+g.id).css("position","absolute");
if(ig.ua.mobile){
var j=window.innerHeight/mobileHeight,q=window.innerWidth/mobileWidth;

$("#"+g.id).css("left",this.pos.x*q);
$("#"+g.id).css("top",this.pos.y*j);
$("#"+g.id).css("width",this.size.x*q);
$("#"+g.id).css("height",this.size.y*j)
}else j=document.getElementById("game").offsetLeft,q=document.getElementById("game").offsetTop,$("#"+g.id).css("left",j+this.pos.x*multiplier),$("#"+g.id).css("top",q+this.pos.y*multiplier),$("#"+g.id).css("width",this.size.x*multiplier),$("#"+g.id).css("height",this.size.y*multiplier);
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
},hide:function(){
var b="more-games";
this.divLayerName&&(b=this.divLayerName);
document.getElementById(b).style.visibility="hidden";
$("#"+b).hide();

this.currentAnim=null
},show:function(){
var b="more-games";
this.divLayerName&&(b=this.divLayerName);
document.getElementById(b).style.visibility="visible";
$("#"+b).show();
this.currentAnim=this.anims.idle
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
this.isClicking&&!this.firstClick&&"function"==typeof b.clicked&&b.clicked();
this.firstClick&&!this.isReleased&&"function"==typeof b.clicking&&b.clicking();

this.firstClick&&this.isReleased&&"function"==typeof b.released&&b.released()
},refreshPos:function(){
if(ig.ua.mobile){
var b=window.innerHeight/mobileHeight;
this.pos.x=ig.input.mouse.x/(window.innerWidth/mobileWidth)-this.size.x/2+ig.game.screen.x;
this.pos.y=ig.input.mouse.y/b-this.size.y/2
}else this.pos.x=ig.input.mouse.x/multiplier-this.size.x/2+ig.game.screen.x,this.pos.y=ig.input.mouse.y/multiplier-this.size.y/2
},update:function(){
this.refreshPos();
var b=null,c=-1;
for(a=this.objectArray.length-
1;
-1<a;
a--)this.objectArray[a].zIndex>c&&(c=this.objectArray[a].zIndex,b=this.objectArray[a]);
null!=b?(null!=this.hoveringItem&&"function"==typeof this.hoveringItem.idle&&this.hoveringItem!=b&&this.hoveringItem.idle(),this.hoveringItem=b,this.clickObject(b),this.objectArray=[]):null!=this.hoveringItem&&"function"==typeof this.hoveringItem.idle&&(this.hoveringItem.idle(),this.hoveringItem=null);
this.isClicking&&!this.firstClick?this.firstClick=!0:this.isReleased&&this.firstClick&&(this.firstClick=
!1);
this.isClicking=ig.input.pressed("click");
this.isReleased=ig.input.released("click")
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
var g=ig.$new("div");
g.id=b;
document.body.appendChild(g);
$("#"+g.id).css("float","left");
$("#"+g.id).css("width",this.size.x*multiplier);
$("#"+g.id).css("height",this.size.y*multiplier);
$("#"+g.id).css("position","absolute");
var j=w/2-destW/2,q=h/
2-destH/2;
w==mobileWidth?($("#"+g.id).css("left",this.pos.x),$("#"+g.id).css("top",this.pos.y)):($("#"+g.id).css("left",j+this.pos.x*multiplier),$("#"+g.id).css("top",q+this.pos.y*multiplier));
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

ig.module("game.entities.home-control").requires("impact.entity").defines(function(){
EntityHomeControl=ig.Entity.extend({
zIndex:100,bgImage:new ig.Image("media/graphics/game/mainmenu/mainbg.jpg"),startGameRect:{
x:408,y:312,w:102,h:113
},settingsRect:{
x:300,y:317,w:102,h:113
},highScoresRect:{
x:199,y:276,w:102,h:113
},instructionsRect:{
x:108,y:319,w:102,h:113
},instructionsBgImage:new ig.Image("media/graphics/game/mainmenu/instructions-bg.png"),instructionsCloseRect:{
x:476,y:341,w:42,h:44
},showInstructions:!1,
pointer:null,moregamesButton:null,menuBgImage:new ig.Image("media/graphics/game/menu/menubg.png"),settingsBgImage:new ig.Image("media/graphics/game/menu/settingsbg.png"),sliderKnobImage:new ig.Image("media/graphics/game/menu/sliderknob.png"),tickImage:new ig.Image("media/graphics/game/menu/tick.png"),closeButtonRect:{
x:442,y:80,w:30,h:27
},soundKnobRect:{
x:287,y:186,w:142,h:36
},musicKnobRect:{
x:287,y:223,w:142,h:36
},hintRect:{
x:287,y:264,w:25,h:25
},showSettings:!1,lockToSoundRect:!1,lockToMusicRect:!1,
moreGamesButton:null,init:function(b,c,d){
this.parent(b,c,d)
},ready:function(){
this.pointer=ig.game.getEntitiesByType(EntityPointer)[0];
this.moreGamesButton=ig.game.getEntitiesByType(EntityButtonMoreGames)[0]
},draw:function(){
this.bgImage.draw(this.pos.x-this.offset.x-ig.game._rscreen.x,this.pos.y-this.offset.y-ig.game._rscreen.y);
if(this.showInstructions){
this.instructionsBgImage.draw(this.pos.x-this.offset.x-ig.game._rscreen.x,this.pos.y-this.offset.y-ig.game._rscreen.y);
ig.system.context.fillStyle=
"#000000";
ig.system.context.font="18px vinhan, Helvetica, Verdana";
var b="INSTRUCTIONS",c=ig.system.context.measureText(b).width;
ig.system.context.measureText("m");
ig.system.context.fillText(b,317-c/2,74)
}else this.drawSettings&&(ig.system.context.globalAlpha=0.5,ig.system.context.fillStyle="#000000",ig.system.context.fillRect(0,0,ig.system.width,ig.system.height),ig.system.context.globalAlpha=1,this.menuBgImage.draw(this.pos.x-this.offset.x-ig.game._rscreen.x,this.pos.y-this.offset.y-ig.game._rscreen.y),
this.settingsBgImage.draw(this.pos.x-this.offset.x-ig.game._rscreen.x,this.pos.y-this.offset.y-ig.game._rscreen.y),ig.system.context.fillStyle="#91b739",ig.system.context.font="18px vinhan, Helvetica, Verdana",b="OPTIONS",c=ig.system.context.measureText(b).width,ig.system.context.measureText("m"),ig.system.context.fillText(b,317-c/2,161),ig.system.context.fillStyle="#000000",ig.system.context.font="18px vinhan, Helvetica, Verdana",b="SOUND",c=ig.system.context.measureText(b).width,ig.system.context.measureText("m"),
ig.system.context.fillText(b,241-c/2,210),b="MUSIC",c=ig.system.context.measureText(b).width,ig.system.context.measureText("m"),ig.system.context.fillText(b,241-c/2,248),b="HINT",c=ig.system.context.measureText(b).width,ig.system.context.measureText("m"),ig.system.context.fillText(b,241-c/2,284),c=this.sliderKnobImage.width,b=(this.soundKnobRect.w-c)*ig.soundHandler.sfxVolume,this.sliderKnobImage.draw(this.soundKnobRect.x+b+this.pos.x-this.offset.x-ig.game._rscreen.x,this.soundKnobRect.y+this.pos.y-
this.offset.y-ig.game._rscreen.y),b=(this.musicKnobRect.w-c)*ig.soundHandler.musicVolume,this.sliderKnobImage.draw(this.musicKnobRect.x+b+this.pos.x-this.offset.x-ig.game._rscreen.x,this.musicKnobRect.y+this.pos.y-this.offset.y-ig.game._rscreen.y),ig.game.hintsOn&&this.tickImage.draw(this.hintRect.x+3+this.pos.x-this.offset.x-ig.game._rscreen.x,this.hintRect.y+3+this.pos.y-this.offset.y-ig.game._rscreen.y))
},aabbCheck:function(b,c){
return b.x+b.w>c.x&&b.x<c.x+c.w&&b.y+b.h>c.y&&b.y<c.y+c.h?!0:!1
},
checkMainClicks:function(){
if(ig.input.pressed("click")){
this.pointer.refreshPos();
var b={

};
b.x=this.pointer.pos.x;
b.y=this.pointer.pos.y;
b.w=this.pointer.size.x;
b.h=this.pointer.size.y;
if(this.aabbCheck(b,this.startGameRect)){
this.moreGamesButton.hide();
ig.game.director.loadLevel(2);
try{
ig.soundHandler.playSound(ig.soundHandler.SOUNDID.drop1)
}catch(c){
console.log(c)
}
}else if(this.aabbCheck(b,this.settingsRect)){
this.moreGamesButton.hide();
this.drawSettings=!0;
try{
ig.soundHandler.playSound(ig.soundHandler.SOUNDID.drop1)
}catch(d){
console.log(d)
}
}else if(this.aabbCheck(b,
this.highScoresRect))try{
ig.soundHandler.playSound(ig.soundHandler.SOUNDID.drop1)
}catch(e){
console.log(e)
}else if(this.aabbCheck(b,this.instructionsRect)){
this.moreGamesButton.hide();
this.showInstructions=!0;
try{
ig.soundHandler.playSound(ig.soundHandler.SOUNDID.drop1)
}catch(g){
console.log(g)
}
}
}
},checkInstructionClicks:function(){
if(ig.input.pressed("click")){
this.pointer.refreshPos();
var b={

};
b.x=this.pointer.pos.x;
b.y=this.pointer.pos.y;
b.w=this.pointer.size.x;
b.h=this.pointer.size.y;
if(this.aabbCheck(b,
this.instructionsCloseRect)){
this.moreGamesButton.show();
this.showInstructions=!1;
try{
ig.soundHandler.playSound(ig.soundHandler.SOUNDID.drop1)
}catch(c){
console.log(c)
}
}
}
},checkSettingsClicks:function(){
if(!this.lockToSoundRect&&!this.lockToMusicRect&&this.pointer.firstClick&&!this.pointer.isReleased){
this.pointer.refreshPos();
var b={

};
b.x=this.pointer.pos.x;
b.y=this.pointer.pos.y;
b.w=this.pointer.size.x;
b.h=this.pointer.size.y;
this.aabbCheck(b,this.soundKnobRect)?this.lockToSoundRect=!0:this.aabbCheck(b,
this.musicKnobRect)&&(this.lockToMusicRect=!0)
}else if(this.pointer.isReleased)if(this.lockToMusicRect=this.lockToSoundRect=!1,this.pointer.refreshPos(),b={

},b.x=this.pointer.pos.x,b.y=this.pointer.pos.y,b.w=this.pointer.size.x,b.h=this.pointer.size.y,this.aabbCheck(b,this.soundKnobRect))try{
ig.soundHandler.playSound(ig.soundHandler.SOUNDID.drop1)
}catch(c){
console.log(c)
}else if(this.aabbCheck(b,this.musicKnobRect))try{
ig.soundHandler.playSound(ig.soundHandler.SOUNDID.drop1)
}catch(d){
console.log(d)
}if(this.lockToSoundRect){
var b=
this.sliderKnobImage.width/2,e=this.pointer.pos.x+this.pointer.size.x/2-this.soundKnobRect.x;
e<b&&(e=b);
e>this.soundKnobRect.w-b&&(e=this.soundKnobRect.w-b);
e=(e-b)/(this.soundKnobRect.w-b-b);
ig.soundHandler.setSfxVolume(e);
ig.game.savePlayerStats()
}else this.lockToMusicRect&&(b=this.sliderKnobImage.width/2,e=this.pointer.pos.x+this.pointer.size.x/2-this.soundKnobRect.x,e<b&&(e=b),e>this.soundKnobRect.w-b&&(e=this.soundKnobRect.w-b),e=(e-b)/(this.soundKnobRect.w-b-b),ig.soundHandler.setMusicVolume(e),
ig.game.savePlayerStats());
if(ig.input.pressed("click")){
this.pointer.refreshPos();
b={

};
b.x=this.pointer.pos.x;
b.y=this.pointer.pos.y;
b.w=this.pointer.size.x;
b.h=this.pointer.size.y;
if(this.aabbCheck(b,this.closeButtonRect)){
this.moreGamesButton.show();
this.drawSettings=!1;
try{
ig.soundHandler.playSound(ig.soundHandler.SOUNDID.drop1)
}catch(g){
console.log(g)
}
}if(this.aabbCheck(b,this.hintRect)){
ig.game.hintsOn=!ig.game.hintsOn;
ig.game.savePlayerStats();
try{
ig.soundHandler.playSound(ig.soundHandler.SOUNDID.drop1)
}catch(j){
console.log(j)
}
}
}
},
update:function(){
this.drawSettings?this.checkSettingsClicks():this.showInstructions?this.checkInstructionClicks():this.checkMainClicks()
}
})
});
ig.baked=!0;
ig.module("game.levels.home").requires("impact.image","game.entities.home-control","game.entities.button-more-games","game.entities.pointer-selector").defines(function(){
LevelHome={
entities:[{
type:"EntityHomeControl",x:0,y:0
},{
type:"EntityButtonMoreGames",x:199,y:276
},{
type:"EntityPointerSelector",x:-20,y:-20
}],layer:[]
}
});
ig.baked=!0;

ig.module("game.entities.game-card").requires("impact.entity").defines(function(){
EntityGameCard=ig.Entity.extend({
baseZIndex:200,zIndex:200,type:ig.Entity.TYPE.B,size:{
x:80,y:103
},offset:{
x:0,y:0
},vPadding:18,vBackPadding:3,cardId:0,suitId:0,suitColor:0,number:1,foundationCol:0,tableauCol:0,vOrder:0,showBack:!0,hidden:!1,clickOffset:{
x:0,y:0
},clickable:!1,isWaste:!1,isDeck:!1,isFoundation:!1,isTableau:!1,isDragging:!1,pointer:null,control:null,lastClickTime:0,cardImages:[new ig.Image("media/graphics/game/cards/1_clubs.png"),
new ig.Image("media/graphics/game/cards/1_diamonds.png"),new ig.Image("media/graphics/game/cards/1_hearts.png"),new ig.Image("media/graphics/game/cards/1_spades.png"),new ig.Image("media/graphics/game/cards/2_clubs.png"),new ig.Image("media/graphics/game/cards/2_diamonds.png"),new ig.Image("media/graphics/game/cards/2_hearts.png"),new ig.Image("media/graphics/game/cards/2_spades.png"),new ig.Image("media/graphics/game/cards/3_clubs.png"),new ig.Image("media/graphics/game/cards/3_diamonds.png"),new ig.Image("media/graphics/game/cards/3_hearts.png"),
new ig.Image("media/graphics/game/cards/3_spades.png"),new ig.Image("media/graphics/game/cards/4_clubs.png"),new ig.Image("media/graphics/game/cards/4_diamonds.png"),new ig.Image("media/graphics/game/cards/4_hearts.png"),new ig.Image("media/graphics/game/cards/4_spades.png"),new ig.Image("media/graphics/game/cards/5_clubs.png"),new ig.Image("media/graphics/game/cards/5_diamonds.png"),new ig.Image("media/graphics/game/cards/5_hearts.png"),new ig.Image("media/graphics/game/cards/5_spades.png"),new ig.Image("media/graphics/game/cards/6_clubs.png"),
new ig.Image("media/graphics/game/cards/6_diamonds.png"),new ig.Image("media/graphics/game/cards/6_hearts.png"),new ig.Image("media/graphics/game/cards/6_spades.png"),new ig.Image("media/graphics/game/cards/7_clubs.png"),new ig.Image("media/graphics/game/cards/7_diamonds.png"),new ig.Image("media/graphics/game/cards/7_hearts.png"),new ig.Image("media/graphics/game/cards/7_spades.png"),new ig.Image("media/graphics/game/cards/8_clubs.png"),new ig.Image("media/graphics/game/cards/8_diamonds.png"),new ig.Image("media/graphics/game/cards/8_hearts.png"),
new ig.Image("media/graphics/game/cards/8_spades.png"),new ig.Image("media/graphics/game/cards/9_clubs.png"),new ig.Image("media/graphics/game/cards/9_diamonds.png"),new ig.Image("media/graphics/game/cards/9_hearts.png"),new ig.Image("media/graphics/game/cards/9_spades.png"),new ig.Image("media/graphics/game/cards/10_clubs.png"),new ig.Image("media/graphics/game/cards/10_diamonds.png"),new ig.Image("media/graphics/game/cards/10_hearts.png"),new ig.Image("media/graphics/game/cards/10_spades.png"),
new ig.Image("media/graphics/game/cards/j_clubs.png"),new ig.Image("media/graphics/game/cards/j_diamonds.png"),new ig.Image("media/graphics/game/cards/j_hearts.png"),new ig.Image("media/graphics/game/cards/j_spades.png"),new ig.Image("media/graphics/game/cards/q_clubs.png"),new ig.Image("media/graphics/game/cards/q_diamonds.png"),new ig.Image("media/graphics/game/cards/q_hearts.png"),new ig.Image("media/graphics/game/cards/q_spades.png"),new ig.Image("media/graphics/game/cards/k_clubs.png"),new ig.Image("media/graphics/game/cards/k_diamonds.png"),
new ig.Image("media/graphics/game/cards/k_hearts.png"),new ig.Image("media/graphics/game/cards/k_spades.png")],cardBackImages:[new ig.Image("media/graphics/game/cards/back1.png"),new ig.Image("media/graphics/game/cards/back2.png")],init:function(b,c,d){
this.parent(b,c,d);
this.ready()
},ready:function(){
this.control=ig.game.getEntitiesByType(EntityGameControl)[0];
this.pointer=ig.game.getEntitiesByType(EntityPointer)[0]
},setVOrder:function(b){
this.vOrder=b;
this.zIndex=this.baseZIndex+this.vOrder;
ig.game.sortEntitiesDeferred()
},
setCardId:function(b){
this.cardId=b;
this.suitId=this.cardId%4;
this.suitColor=0;
if(1==this.suitId||2==this.suitId)this.suitColor=1;
this.number=1+Math.floor(this.cardId/4)
},draw:function(){
this.hidden||(this.showBack?this.cardBackImages[1].draw(this.pos.x-this.offset.x-ig.game._rscreen.x,this.pos.y-this.offset.y-ig.game._rscreen.y):this.cardImages[this.cardId].draw(this.pos.x-this.offset.x-ig.game._rscreen.x,this.pos.y-this.offset.y-ig.game._rscreen.y))
},clicked:function(){
if(this.clickable&&!this.control.gameStopped&&
!this.control.gameWon)if((this.isWaste||this.isTableau||this.isFoundation)&&!this.showBack){
this.zIndex=2E3;
ig.game.sortEntitiesDeferred();
this.isDragging=!0;
this.control.startDragging(this);
this.clickOffset.x=this.pointer.pos.x+this.pointer.size.x/2-this.pos.x;
this.clickOffset.y=this.pointer.pos.y+this.pointer.size.y/2-this.pos.y;
this.pos.x=this.pointer.pos.x+this.pointer.size.x/2-this.clickOffset.x;
this.pos.y=this.pointer.pos.y+this.pointer.size.y/2-this.clickOffset.y;
if(this.isTableau)for(var b=
this.tableauCol,c=1,d=this.vOrder+1;
d<this.control.tableauPile[b].length;
d++){
var e=this.control.tableauPile[b][d];
e.pos.x=this.pos.x;
e.pos.y=this.pos.y+c*e.vPadding;
c+=1
}this.control.resetHintTime()
}else this.isTableau&&this.showBack?(this.showBack=!1,this.control.revealTableau(this),this.control.resetHintTime()):this.isDeck&&(this.showBack=!1,this.control.revealWaste(this),this.control.resetHintTime())
},clicking:function(){
if(this.clickable&&!this.control.gameStopped&&!this.control.gameWon&&this.isDragging&&
(this.isWaste||this.isTableau||this.isFoundation)&&!this.showBack){
this.zIndex=2E3;
ig.game.sortEntitiesDeferred();
this.pos.x=this.pointer.pos.x+this.pointer.size.x/2-this.clickOffset.x;
this.pos.y=this.pointer.pos.y+this.pointer.size.y/2-this.clickOffset.y;
if(this.isTableau)for(var b=this.tableauCol,c=1,d=this.vOrder+1;
d<this.control.tableauPile[b].length;
d++){
var e=this.control.tableauPile[b][d];
e.pos.x=this.pos.x;
e.pos.y=this.pos.y+c*e.vPadding;
c+=1
}this.control.resetHintTime()
}
},released:function(){
if(this.clickable&&
!this.control.gameStopped&&!this.control.gameWon){
if(0.25>ig.system.clock.delta()-this.lastClickTime&&!this.showBack&&(this.isTableau&&this.vOrder==this.control.tableauPile[this.tableauCol].length-1||this.isWaste))this.control.foundationShortcut(this),this.control.refreshCardPositions(),this.control.resetHintTime();
else if((this.isWaste||this.isTableau||this.isFoundation)&&!this.showBack&&this.isDragging)this.control.dropCard(this),this.zIndex=this.baseZIndex+this.vOrder,this.isDragging=!1,this.control.stopDragging(this),
this.control.refreshCardPositions(),this.control.resetHintTime();
this.lastClickTime=ig.system.clock.delta()
}
},update:function(){
if(!this.control.gameWon&&ig.input.released("click")&&(this.isWaste||this.isTableau||this.isFoundation)&&!this.showBack&&this.isDragging)this.control.dropCard(this),this.zIndex=this.baseZIndex+this.vOrder,this.isDragging=!1,this.control.stopDragging(this),this.control.refreshCardPositions()
},hide:function(){
this.hidden||(this.hidden=!0)
},show:function(){
this.hidden&&(this.hidden=
!1)
}
})
});
ig.baked=!0;

ig.module("game.entities.game-control").requires("impact.entity","game.entities.game-card").defines(function(){
EntityGameControl=ig.Entity.extend({
zIndex:100,bgImage:new ig.Image("media/graphics/game/bg2.jpg"),cardFrameImage:new ig.Image("media/graphics/game/frame.png"),cardDeckRect:{
x:34,y:18,w:80,h:103
},cardWasteRect:{
x:116,y:18,w:80,h:103
},foundationFrameRect:[{
x:280,y:18,w:80,h:103
},{
x:362,y:18,w:80,h:103
},{
x:444,y:18,w:80,h:103
},{
x:526,y:18,w:80,h:103
}],tableauFrameRect:[{
x:34,y:120,w:80,h:103
},
{
x:116,y:120,w:80,h:103
},{
x:198,y:120,w:80,h:103
},{
x:280,y:120,w:80,h:103
},{
x:362,y:120,w:80,h:103
},{
x:444,y:120,w:80,h:103
},{
x:526,y:120,w:80,h:103
}],cards:[],deck:[],waste:[],foundationPile:[[],[],[],[]],tableauPile:[[],[],[],[],[],[],[]],clonedDeck:null,clonedTableau:null,ui:null,pointer:null,gameWon:!1,gameStopped:!1,gameStarted:!1,undoUsed:!1,isDragging:!1,draggedCard:null,gamePoints:0,moveHistory:[],lastHintTime:0,hintsDelay:5,hintDisplayTime:1,hintBlinkInterval:0.2,hintMove:null,lastWinAnimStepTime:0,
winAnimTimestep:0.1,bestMove:null,init:function(b,c,d){
this.parent(b,c,d)
},ready:function(){
this.ui=ig.game.getEntitiesByType(EntityGameUi)[0];
this.pointer=ig.game.getEntitiesByType(EntityPointer)[0];
for(this.gameWon=!1;
!this.gameWon;
){
this.setupGame();
this.clonedDeck=[];
for(var b=0;
b<this.deck.length;
b++)this.clonedDeck.push(this.deck[b]);
this.clonedTableau=[];
for(var c=0;
c<this.tableauPile.length;
c++){
this.clonedTableau.push([]);
ct=this.clonedTableau[this.clonedTableau.length-1];
for(b=0;
b<this.tableauPile[c].length;
b++)ct.push(this.tableauPile[c][b])
}for(this.findBestMove();
null!=
this.bestMove;
)this.doBestMove(),this.findBestMove()
}this.gameStopped=this.gameWon=!1;
this.moveHistory=[];
this.gamePoints=0;
this.deck=this.clonedDeck;
this.waste=[];
this.foundationPile=[[],[],[],[]];
this.tableauPile=this.clonedTableau;
for(b=0;
b<this.deck.length;
b++)d=this.deck[b],d.isDeck=!0,d.isWaste=!1,d.isFoundation=!1,d.isTableau=!1,d.pos.x=this.cardDeckRect.x,d.pos.y=this.cardDeckRect.y,d.setVOrder(b),d.showBack=!0,b+1>=this.deck.length&&(d.clickable=!0);
for(c=0;
c<this.tableauPile.length;
c++)for(b=
0;
b<this.tableauPile[c].length;
b++){
var d=this.tableauPile[c][b];
d.isDeck=!1;
d.isWaste=!1;
d.isFoundation=!1;
d.isTableau=!0;
d.pos.x=this.tableauFrameRect[c].x;
d.pos.y=this.tableauFrameRect[c].y;
d.setVOrder(b);
d.tableauCol=c;
d.showBack=!0;
c==b&&(d.showBack=!1,d.clickable=!0)
}this.clonedDeck=[];
for(b=0;
b<this.deck.length;
b++)this.clonedDeck.push(this.deck[b]);
this.clonedTableau=[];
for(c=0;
c<this.tableauPile.length;
c++){
this.clonedTableau.push([]);
ct=this.clonedTableau[this.clonedTableau.length-1];
for(b=
0;
b<this.tableauPile[c].length;
b++)ct.push(this.tableauPile[c][b])
}this.refreshCardPositions();
this.resetHintTime();
this.gameStarted=!0;
try{
ig.soundHandler.playSound(ig.soundHandler.SOUNDID.cycle)
}catch(e){
console.log(e)
}
},draw:function(){
this.bgImage.draw(this.pos.x-this.offset.x-ig.game._rscreen.x,this.pos.y-this.offset.y-ig.game._rscreen.y);
this.cardFrameImage.draw(this.cardDeckRect.x+this.pos.x-this.offset.x-ig.game._rscreen.x,this.cardDeckRect.y+this.pos.y-this.offset.y-ig.game._rscreen.y);
for(var b=
0;
b<this.foundationFrameRect.length;
b++)this.cardFrameImage.draw(this.foundationFrameRect[b].x+this.pos.x-this.offset.x-ig.game._rscreen.x,this.foundationFrameRect[b].y+this.pos.y-this.offset.y-ig.game._rscreen.y);
for(b=0;
b<this.tableauFrameRect.length;
b++)this.cardFrameImage.draw(this.tableauFrameRect[b].x+this.pos.x-this.offset.x-ig.game._rscreen.x,this.tableauFrameRect[b].y+this.pos.y-this.offset.y-ig.game._rscreen.y)
},aabbCheck:function(b,c){
return b.x+b.w>c.x&&b.x<c.x+c.w&&b.y+b.h>c.y&&b.y<c.y+
c.h?!0:!1
},update:function(){
if(0==this.deck.length){
if(ig.input.pressed("click")){
this.pointer.refreshPos();
var b={

};
b.x=this.pointer.pos.x;
b.y=this.pointer.pos.y;
b.w=this.pointer.size.x;
b.h=this.pointer.size.y;
this.aabbCheck(b,this.cardDeckRect)&&(this.deckPressed=!0)
}this.deckPressed&&ig.input.released("click")&&(this.pointer.refreshPos(),this.deckPressed=!1,b={

},b.x=this.pointer.pos.x,b.y=this.pointer.pos.y,b.w=this.pointer.size.x,b.h=this.pointer.size.y,this.aabbCheck(b,this.cardDeckRect)&&this.returnWasteToDeck())
}if(!this.gameStopped&&
!this.gameWon&&ig.game.hintsOn&&ig.system.clock.delta()-this.lastHintTime>this.hintsDelay)if(null==this.hintMove&&this.findHintMove(),null!=this.hintMove)if(b=ig.system.clock.delta()-this.lastHintTime-this.hintsDelay,b<=this.hintDisplayTime)if(b%(2*this.hintBlinkInterval)<this.hintBlinkInterval)for(b=0;
b<this.hintMove.length;
b++)this.hintMove[b].hide();
else for(b=0;
b<this.hintMove.length;
b++)this.hintMove[b].show();
else{
for(b=0;
b<this.hintMove.length;
b++)this.hintMove[b].show();
this.resetHintTime()
}else this.resetHintTime();

this.gameWon&&this.ui&&!this.ui.drawGameWon&&(b=ig.system.clock.delta()-this.lastWinAnimStepTime,b>this.winAnimTimestep&&(this.findBestMove(),null!=this.bestMove?this.doBestMove():this.gameWon&&this.showGameWon(),this.lastWinAnimStepTime=ig.system.clock.delta()))
},setupGame:function(){
if(this.cards)for(var b=0;
b<this.cards.length;
b++)this.cards[b].kill();
this.cards=[];
this.deck=[];
this.waste=[];
this.foundationPile=[[],[],[],[]];
this.tableauPile=[[],[],[],[],[],[],[]];
for(var c=[],b=0;
52>b;
b++)c.push(b);

for(var d=[],b=0;
52>b;
b++){
var e=Math.floor(Math.random()*c.length);
d.push(c[e]);
c.splice(e,1)
}c=[];
for(b=0;
b<this.tableauPile.length;
b++)c.push([]);
for(b=0;
b<c.length;
b++)for(e=b;
e<c.length;
e++)c[e].push(d.pop());
for(e=0;
e<c.length;
e++)for(b=0;
b<c[e].length;
b++){
var g=ig.game.spawnEntity(EntityGameCard,0,0);
g.isTableau=!0;
g.pos.x=this.tableauFrameRect[e].x;
g.pos.y=this.tableauFrameRect[e].y;
g.setCardId(c[e][b]);
g.setVOrder(b);
g.tableauCol=e;
this.tableauPile[e].push(g);
this.cards.push(g);
e==b&&(g.showBack=
!1,g.clickable=!0)
}for(b=0;
b<d.length;
b++)g=ig.game.spawnEntity(EntityGameCard,0,0),g.isDeck=!0,g.pos.x=this.cardDeckRect.x,g.pos.y=this.cardDeckRect.y,g.setCardId(d[b]),g.setVOrder(b),this.deck.push(g),this.cards.push(g),b+1>=d.length&&(g.clickable=!0);
this.refreshCardPositions();
this.resetHintTime()
},refreshCardPositions:function(){
for(var b=this.tableauPile.length,c=0,d=!1;
!d;
){
for(var e=0,g=0;
g<b;
g++)if(this.tableauPile[g].length>c){
var j=this.tableauPile[g][c];
if(!j.isDragging)if(this.tableauPile[g].length<=
c+1&&j.showBack&&(j.clickable=!0),j.setVOrder(c),j.pos.x=this.tableauFrameRect[g].x,0<c){
if(this.tableauPile[g].length>c-1){
var q=this.tableauPile[g][c-1];
j.pos.y=q.showBack?q.pos.y+j.vBackPadding:q.pos.y+j.vPadding
}
}else j.pos.y=this.tableauFrameRect[g].y
}else e+=1;
e>=b?d=!0:c+=1
}0<=this.waste.length-1&&(j=this.waste[this.waste.length-1],j.pos.x=this.cardWasteRect.x,j.pos.y=this.cardWasteRect.y,j.clickable=!0);
b=this.foundationPile.length;
c=0;
for(d=!1;
!d;
){
for(g=e=0;
g<b;
g++)this.foundationPile[g].length>
c?(j=this.foundationPile[g][c],j.isDragging||(j.clickable=!1,this.foundationPile[g].length<=c+1&&(j.clickable=!0),j.setVOrder(c),j.pos.x=this.foundationFrameRect[g].x,j.pos.y=this.foundationFrameRect[g].y)):e+=1;
e>=b?d=!0:c+=1
}ig.game.sortEntitiesDeferred()
},revealTableau:function(b){
b.showBack=!1;
var c={

};
c.score=this.gamePoints;
c.card=b;
c.revealTableau=!0;
this.moveHistory.push(c);
this.gamePoints+=5;
this.undoUsed=!1;
this.checkWinCondition();
if(this.gameStarted)try{
ig.soundHandler.playSound(ig.soundHandler.SOUNDID.flipover)
}catch(d){
console.log(d)
}
},
revealWaste:function(b){
0<=this.waste.length-1&&(b=this.waste[this.waste.length-1],b.clickable=!1);
b=this.deck.pop();
this.waste.push(b);
b.isDeck=!1;
b.isWaste=!0;
b.clickable=!0;
b.showBack=!1;
b.setVOrder(this.waste.length-1);
b.pos.x=this.cardWasteRect.x;
b.pos.y=this.cardWasteRect.y;
0<=this.deck.length-1&&(this.deck[this.deck.length-1].clickable=!0);
var c={

};
c.score=this.gamePoints;
c.card=b;
c.revealWaste=!0;
this.moveHistory.push(c);
this.undoUsed=!1;
if(this.gameStarted)try{
ig.soundHandler.playSound(ig.soundHandler.SOUNDID.flipover)
}catch(d){
console.log(d)
}
},
returnWasteToDeck:function(){
if(0!=this.waste.length){
for(;
0<this.waste.length;
){
var b=this.waste.pop();
this.deck.push(b);
b.isDeck=!0;
b.showBack=!0;
b.isWaste=!1;
b.clickable=!1;
b.setVOrder(this.deck.length-1);
b.pos.x=this.cardDeckRect.x;
b.pos.y=this.cardDeckRect.y
}0<=this.deck.length-1&&(b=this.deck[this.deck.length-1],b.clickable=!0);
var c={

};
c.score=this.gamePoints;
c.card=b;
c.returnWasteToDeck=!0;
this.moveHistory.push(c);
this.gamePoints-=100;
0>this.gamePoints&&(this.gamePoints=0);
this.undoUsed=!1;

if(this.gameStarted)try{
ig.soundHandler.playSound(ig.soundHandler.SOUNDID.cycle)
}catch(d){
console.log(d)
}
}
},dropCard:function(b){
var c=b.isTableau,d=b.isWaste,e=b.isFoundation,g=b.vOrder,j=b.tableauCol;
e&&(j=b.foundationCol);
var q={

};
q.x=b.pos.x;
q.y=b.pos.y;
q.w=b.size.x;
q.h=b.size.y;
for(var t=!1,n=0;
n<this.tableauPile.length;
n++)if(!(b.isTableau&&n==b.tableauCol)&&!t){
var s=this.tableauPile[n].length-1;
if(!(0>s)&&(s=this.tableauPile[n][s],s!=b&&!s.showBack)){
var r={

};
r.x=s.pos.x;
r.y=s.pos.y;
r.w=s.size.x;

r.h=s.size.y;
if(this.aabbCheck(q,r)&&b.number==s.number-1&&b.suitColor!=s.suitColor){
var t=!0,m=b.tableauCol,r=s.tableauCol;
if(m!=r){
var p=this.tableauPile[m].indexOf(b);
if(0<=p)for(;
this.tableauPile[m].length>p;
){
var v=this.tableauPile[m][p];
this.tableauPile[r].push(v);
this.tableauPile[m].splice(p,1);
v.tableauCol=r;
v.setVOrder(this.tableauPile[r].length-1)
}
}p=this.waste.indexOf(b);
0<=p&&(this.waste.splice(p,1),this.tableauPile[r].push(b),b.tableauCol=r,b.isWaste=!1,b.isTableau=!0,b.setVOrder(s.vOrder+
1));
for(m=0;
m<this.foundationPile.length;
m++)p=this.foundationPile[m].indexOf(b),0<=p&&(this.foundationPile[m].splice(p,1),this.tableauPile[r].push(b),b.tableauCol=r,b.isFoundation=!1,b.isTableau=!0,b.setVOrder(s.vOrder+1))
}
}
}if(!t&&13==b.number)for(n=0;
n<this.tableauPile.length;
n++)if(!(b.isTableau&&n==b.tableauCol)&&!t&&0==this.tableauPile[n].length&&this.aabbCheck(q,this.tableauFrameRect[n])){
t=!0;
m=b.tableauCol;
r=n;
p=this.tableauPile[m].indexOf(b);
if(0<=p)for(;
this.tableauPile[m].length>p;
)v=
this.tableauPile[m][p],this.tableauPile[r].push(v),this.tableauPile[m].splice(p,1),v.tableauCol=r,v.setVOrder(this.tableauPile[r].length-1);
p=this.waste.indexOf(b);
0<=p&&(this.waste.splice(p,1),this.tableauPile[r].push(b),b.tableauCol=r,b.isWaste=!1,b.isTableau=!0,b.setVOrder(0))
}if(!t){
n=!1;
if(b.isWaste||b.isTableau)n=!0;
b.isTableau&&b.vOrder!=this.tableauPile[b.tableauCol].length-1&&(n=!1);
if(n)for(n=0;
n<this.foundationPile.length&&!(m=this.foundationPile[n].length-1,!(0>m)&&(s=this.foundationPile[n][m],
s!=b&&(r={

},r.x=s.pos.x,r.y=s.pos.y,r.w=s.size.x,r.h=s.size.y,this.aabbCheck(q,r)&&b.number==s.number+1&&b.suitId==s.suitId&&(t=!0,m=b.tableauCol,r=s.foundationCol,p=this.tableauPile[m].indexOf(b),0<=p&&(this.tableauPile[m].splice(p,1),this.foundationPile[r].push(b),b.foundationCol=r,b.isTableau=!1,b.isFoundation=!0,b.setVOrder(s.vOrder+1)),p=this.waste.indexOf(b),0<=p&&(this.waste.splice(p,1),this.foundationPile[r].push(b),b.foundationCol=r,b.isWaste=!1,b.isFoundation=!0,b.setVOrder(s.vOrder+1))),
t)));
n++);

}if(!t&&1==b.number){
n=!1;
if(b.isWaste||b.isTableau)n=!0;
b.isTableau&&b.vOrder!=this.tableauPile[b.tableauCol].length-1&&(n=!1);
if(n)for(n=0;
n<this.foundationPile.length;
n++)!t&&0==this.foundationPile[n].length&&this.aabbCheck(q,this.foundationFrameRect[n])&&(t=!0,m=b.tableauCol,r=n,b.isTableau&&(p=this.tableauPile[m].indexOf(b),0<=p&&(this.foundationPile[r].push(b),this.tableauPile[m].splice(p,1),b.foundationCol=r,b.isTableau=!1,b.isFoundation=!0,b.setVOrder(this.foundationPile[r].length-
1))),b.isWaste&&(p=this.waste.indexOf(b),0<=p&&(this.waste.splice(p,1),this.foundationPile[r].push(b),b.foundationCol=r,b.isWaste=!1,b.isFoundation=!0,b.setVOrder(this.foundationPile[r].length-1))))
}t&&(q={

},q.score=this.gamePoints,q.card=b,q.from={

},q.from.isWaste=d,q.from.isTableau=c,q.from.isFoundation=e,q.from.vOrder=g,q.from.col=j,q.to={

},q.to.isWaste=b.isWaste,q.to.isTableau=b.isTableau,q.to.isFoundation=b.isFoundation,q.to.vOrder=b.vOrder,q.to.col=b.tableauCol,b.isFoundation&&(q.to.col=b.foundationCol),
this.moveHistory.push(q),this.undoUsed=!1,q.from.isWaste&&q.to.isTableau?this.gamePoints+=5:q.from.isWaste&&q.to.isFoundation?this.gamePoints+=10:q.from.isTableau&&q.to.isFoundation?this.gamePoints+=10:q.from.isFoundation&&q.to.isTableau&&(this.gamePoints-=15,0>this.gamePoints&&(this.gamePoints=0)));
if(t&&this.gameStarted)try{
ig.soundHandler.playSound(ig.soundHandler.SOUNDID.drop2)
}catch(H){
console.log(H)
}return t
},foundationShortcut:function(b){
for(var c=0;
c<this.foundationPile.length&&!(b.pos.x=
this.foundationFrameRect[c].x,b.pos.y=this.foundationFrameRect[c].y-20,this.dropCard(b));
c++);

},startDragging:function(b){
this.isDragging=!0;
this.draggedCard=b;
if(this.draggedCard.isTableau){
for(var c=this.draggedCard.tableauCol,d=1,e=this.draggedCard.vOrder+1;
e<this.tableauPile[c].length;
e++)b=this.tableauPile[c][e],b.zIndex=2E3+d,d+=1;
ig.game.sortEntitiesDeferred()
}
},stopDragging:function(b){
if(this.isDragging&&this.draggedCard){
if(this.draggedCard.isTableau){
for(var c=this.draggedCard.tableauCol,
d=this.draggedCard.vOrder+1;
d<this.tableauPile[c].length;
d++)b=this.tableauPile[c][d],b.zIndex=b.baseZIndex+b.vOrder;
ig.game.sortEntitiesDeferred()
}this.isDragging=!1;
this.draggedCard=null
}
},undoMove:function(){
if(!this.undoUsed&&!this.gameWon&&!(0>=this.moveHistory.length)){
this.undoUsed=!0;
var b=this.moveHistory.pop();
this.gamePoints=b.score;
var c=b.card;
if(b.returnWasteToDeck){
for(;
0<this.deck.length;
)b=this.deck.pop(),this.waste.push(b),b.isDeck=!1,b.showBack=!1,b.isWaste=!0,b.clickable=!1,b.setVOrder(this.waste.length-
1),b.pos.x=this.cardWasteRect.x,b.pos.y=this.cardWasteRect.y;
0<=this.waste.length-1&&(b=this.waste[this.waste.length-1],b.clickable=!0)
}else if(b.revealWaste)c.showBack=!0,0<=this.deck.length-1&&(b=this.deck[this.deck.length-1],b.clickable=!1),c.isDeck=!0,c.isWaste=!1,c.clickable=!0,this.deck.push(c),this.waste.splice(c.vOrder,1),c.setVOrder(this.deck.length-1),c.pos.x=this.cardDeckRect.x,c.pos.y=this.cardDeckRect.y,0<=this.waste.length-1&&(b=this.waste[this.waste.length-1],b.clickable=!0);
else if(b.revealTableau)c.showBack=
!0;
else if(c.isWaste=b.from.isWaste,c.isTableau=b.from.isTableau,c.isFoundation=b.from.isFoundation,c.setVOrder(b.from.vOrder),c.isTableau?(c.tableauCol=b.from.col,this.tableauPile[c.tableauCol].push(c),c.setVOrder(this.tableauPile[c.tableauCol].length-1)):c.isFoundation?(c.foundationCol=b.from.col,this.foundationPile[c.foundationCol].push(c)):c.isWaste&&this.waste.push(c),b.to.isTableau){
if(b.from.isTableau&&b.to.vOrder!=this.tableauPile[b.to.col].length-1)for(c=b.to.vOrder+1;
this.tableauPile[b.to.col].length>
c;
){
var d=this.tableauPile[b.to.col][c];
this.tableauPile[b.from.col].push(d);
this.tableauPile[b.to.col].splice(c,1);
d.tableauCol=b.from.col;
d.setVOrder(this.tableauPile[b.from.col].length-1)
}this.tableauPile[b.to.col].splice(b.to.vOrder,1)
}else b.to.isFoundation&&this.foundationPile[b.to.col].splice(b.to.vOrder,1);
this.refreshCardPositions();
this.resetHintTime();
if(this.gameStarted)try{
ig.soundHandler.playSound(ig.soundHandler.SOUNDID.drop2)
}catch(e){
console.log(e)
}
}
},checkWinCondition:function(){
if(!this.gameWon){
for(var b=
!0,c=0;
c<this.tableauPile.length;
c++)for(var d=0;
d<this.tableauPile[c].length;
d++)this.tableauPile[c][d].showBack&&(b=!1);
b&&(this.gameWon=!0)
}
},findHintMove:function(){
for(var b=[],c=[],d=0;
d<this.tableauPile.length;
d++){
var e=this.tableauPile[d];
0<e.length&&(e=e[e.length-1],e.showBack&&c.push(e))
}for(var g=0;
g<c.length;
g++)e=[],e.push(c[g]),b.push(e);
e=!1;
c=[];
for(d=0;
d<this.tableauPile.length;
d++)if(0<this.tableauPile[d].length){
var j=this.tableauPile[d][this.tableauPile[d].length-1];
j.showBack||
c.push(j)
}else c.push(null),e=!0;
if(e){
for(d=0;
d<this.tableauPile.length;
d++)for(g=0;
g<this.tableauPile[d].length;
g++)if((j=this.tableauPile[d][g])&&13==j.number&&0<j.vOrder&&!j.showBack)e=[],e.push(j),b.push(e);
0<this.waste.length&&(j=this.waste[this.waste.length-1],13==j.number&&(e=[],e.push(j),b.push(e)))
}for(d=0;
d<this.tableauPile.length;
d++){
for(var q=[],g=0;
g<this.tableauPile[d].length;
g++)j=this.tableauPile[d][g],j.showBack||q.push(j);
if(0<q.length)for(var t=0;
t<c.length;
t++)if(t!=d&&c[t]){
var j=
q[0],n=c[t];
if(j.suitColor!=n.suitColor&&j.number==n.number-1){
e=[];
for(g=0;
g<q.length;
g++)j=q[g],e.push(j);
e.push(n);
b.push(e)
}
}
}if(0<this.waste.length){
j=this.waste[this.waste.length-1];
for(t=0;
t<c.length;
t++)c[t]&&(n=c[t],j.suitColor!=n.suitColor&&j.number==n.number-1&&(e=[],e.push(j),e.push(n),b.push(e)))
}for(t=0;
t<c.length;
t++)c[t]&&(n=c[t],1==n.number&&(e=[],e.push(n),b.push(e)));
if(0<this.waste.length){
g=this.waste[this.waste.length-1];
1==g.number&&(e=[],e.push(g),b.push(e));
for(d=0;
d<this.foundationPile.length;
d++)e=
this.foundationPile[d],0<e.length&&(j=e[e.length-1],g.suitId==j.suitId&&g.number==j.number+1&&(e=[],e.push(j),e.push(g),b.push(e)))
}for(d=0;
d<this.foundationPile.length;
d++)if(e=this.foundationPile[d],0<e.length){
j=e[e.length-1];
for(t=0;
t<c.length;
t++)c[t]&&(n=c[t],n.suitId==j.suitId&&n.number==j.number+1&&(e=[],e.push(j),e.push(n),b.push(e)))
}if(0<b.length)d=Math.floor(Math.random()*b.length),this.hintMove=b[d];
else if(this.hintMove=null,0==b.length)if(0<this.deck.length){
this.hintMove=[];
for(g=
0;
g<this.deck.length;
g++)j=this.deck[g],this.hintMove.push(j)
}else if(0<this.waste.length){
this.hintMove=[];
for(g=0;
g<this.waste.length;
g++)j=this.waste[g],this.hintMove.push(j)
}
},findBestMove:function(){
this.bestMove=null;
for(var b=[],c=0;
c<this.tableauPile.length;
c++){
var d=this.tableauPile[c];
0<d.length&&(d=d[d.length-1],d.showBack&&b.push(d))
}for(var e=0;
e<b.length;
){
this.bestMove={

};
this.bestMove.revealTableau=b[e];
return
}for(var e=!1,g=-1,b=[],c=0;
c<this.tableauPile.length;
c++)0<this.tableauPile[c].length?
(d=this.tableauPile[c][this.tableauPile[c].length-1],d.showBack||b.push(d)):(b.push(null),e=!0,-1==g&&(g=c));
if(e){
for(c=0;
c<this.tableauPile.length;
c++)for(e=0;
e<this.tableauPile[c].length;
e++)if((d=this.tableauPile[c][e])&&13==d.number&&0<d.vOrder&&!d.showBack){
this.bestMove={

};
this.bestMove.from=d;
this.bestMove.toTableau=g;
return
}if(0<this.waste.length&&(d=this.waste[this.waste.length-1],13==d.number)){
this.bestMove={

};
this.bestMove.from=d;
this.bestMove.toTableau=g;
return
}
}for(c=0;
c<this.tableauPile.length;
c++)if(g=
[],!(1<this.tableauPile[c].length)||this.tableauPile[c][0].showBack){
for(e=0;
e<this.tableauPile[c].length;
e++)d=this.tableauPile[c][e],d.showBack||g.push(d);
if(0<g.length)for(e=0;
e<b.length;
e++)if(b[e]){
var d=g[0],j=b[e];
if(d.suitColor!=j.suitColor&&d.number==j.number-1){
this.bestMove={

};
this.bestMove.from=d;
this.bestMove.to=j;
return
}
}
}for(c=0;
c<this.tableauPile.length;
c++){
g=[];
for(e=0;
e<this.tableauPile[c].length;
e++)d=this.tableauPile[c][e],d.showBack||g.push(d);
if(0<g.length)for(e=0;
e<b.length;
e++)if(b[e]&&
(d=g[0],j=b[e],d.suitColor!=j.suitColor&&d.number==j.number-1)){
this.bestMove={

};
this.bestMove.from=d;
this.bestMove.to=j;
return
}
}if(0<this.waste.length){
d=this.waste[this.waste.length-1];
for(e=0;
e<b.length;
e++)if(b[e]&&(j=b[e],d.suitColor!=j.suitColor&&d.number==j.number-1)){
this.bestMove={

};
this.bestMove.from=d;
this.bestMove.to=j;
return
}
}for(e=0;
e<b.length;
e++)if(b[e]&&(j=b[e],1==j.number)){
this.bestMove={

};
this.bestMove.toFoundation=j;
return
}if(0<this.waste.length){
e=this.waste[this.waste.length-
1];
if(1==e.number){
this.bestMove={

};
this.bestMove.toFoundation=e;
return
}for(c=0;
c<this.foundationPile.length;
c++)if(d=this.foundationPile[c],0<d.length&&(d=d[d.length-1],e.suitId==d.suitId&&e.number==d.number+1)){
this.bestMove={

};
this.bestMove.toFoundation=e;
return
}
}for(c=0;
c<this.foundationPile.length;
c++)if(d=this.foundationPile[c],0<d.length){
d=d[d.length-1];
for(e=0;
e<b.length;
e++)if(b[e]&&(j=b[e],j.suitId==d.suitId&&j.number==d.number+1)){
this.bestMove={

};
this.bestMove.toFoundation=j;
return
}
}0<
this.deck.length?(this.bestMove={

},this.bestMove.revealWaste=!0):0<this.waste.length&&0<this.gamePoints&&(this.bestMove={

},this.bestMove.revealDeck=!0)
},doBestMove:function(){
if(this.bestMove){
if(this.bestMove.revealWaste)this.revealWaste();
else if(this.bestMove.revealDeck)this.returnWasteToDeck();
else if(this.bestMove.revealTableau)this.revealTableau(this.bestMove.revealTableau);
else if(this.bestMove.toFoundation)this.foundationShortcut(this.bestMove.toFoundation);
else if(null!=this.bestMove.toTableau&&
this.bestMove.from){
var b=this.bestMove.from,c=this.bestMove.toTableau;
b.pos.x=this.tableauFrameRect[c].x;
b.pos.y=this.tableauFrameRect[c].y;
this.dropCard(b)
}else this.bestMove.to&&this.bestMove.from&&(b=this.bestMove.from,c=this.bestMove.to,b.pos.x=c.pos.x,b.pos.y=c.pos.y,this.dropCard(b));
this.refreshCardPositions();
this.resetHintTime()
}
},resetHintTime:function(){
this.lastHintTime=ig.system.clock.delta();
if(this.hintMove){
for(var b=0;
b<this.hintMove.length;
b++)this.hintMove[b].show();
this.hintMove=
null
}
},restartGame:function(){
this.gameStopped=this.gameWon=!1;
this.moveHistory=[];
this.gamePoints=0;
this.deck=this.clonedDeck;
this.waste=[];
this.foundationPile=[[],[],[],[]];
this.tableauPile=this.clonedTableau;
for(var b=0;
b<this.deck.length;
b++)d=this.deck[b],d.isDeck=!0,d.isWaste=!1,d.isFoundation=!1,d.isTableau=!1,d.pos.x=this.cardDeckRect.x,d.pos.y=this.cardDeckRect.y,d.setVOrder(b),d.showBack=!0,b+1>=this.deck.length&&(d.clickable=!0);
for(var c=0;
c<this.tableauPile.length;
c++)for(b=0;
b<this.tableauPile[c].length;
b++){
var d=
this.tableauPile[c][b];
d.isDeck=!1;
d.isWaste=!1;
d.isFoundation=!1;
d.isTableau=!0;
d.pos.x=this.tableauFrameRect[c].x;
d.pos.y=this.tableauFrameRect[c].y;
d.setVOrder(b);
d.tableauCol=c;
d.showBack=!0;
c==b&&(d.showBack=!1,d.clickable=!0)
}this.clonedDeck=[];
for(b=0;
b<this.deck.length;
b++)this.clonedDeck.push(this.deck[b]);
this.clonedTableau=[];
for(c=0;
c<this.tableauPile.length;
c++){
this.clonedTableau.push([]);
ct=this.clonedTableau[this.clonedTableau.length-1];
for(b=0;
b<this.tableauPile[c].length;
b++)ct.push(this.tableauPile[c][b])
}this.refreshCardPositions();

this.resetHintTime();
this.gameStarted=!0;
try{
ig.soundHandler.playSound(ig.soundHandler.SOUNDID.cycle)
}catch(e){
console.log(e)
}
},showGameWon:function(){
this.gamePoints>=ig.game.highScore&&(ig.game.highScore=this.gamePoints,ig.game.savePlayerStats());
_SETTINGS.API.Enabled&&_SETTINGS.API.Log.Events.EndGame&&(console.log("Log events end game enabled"),this.API_LOG_EVENTS_END_GAME);
if(_SETTINGS.MarketJSGameCenter.API.Enabled&&_SETTINGS.MarketJSGameCenter.API.Log.Events.EndGame){
console.log("MarketJSGameCenter: Log events end game enabled");

this.MARKETJS_GAMECENTER_API_LOG_EVENTS_END_GAME;
try{
var b=this.gamePoints;
console.log("score",b);
MarketJSGameCenter.submitScore(b,GAME.key)
}catch(c){
console.log(c)
}
}if(this.ui&&!this.ui.drawGameWon){
this.ui.drawGameWon=!0;
try{
ig.soundHandler.playSound(ig.soundHandler.SOUNDID.fanfare)
}catch(d){
console.log(d)
}
}
}
})
});
ig.baked=!0;

ig.module("game.entities.game-ui").requires("impact.entity").defines(function(){
EntityGameUi=ig.Entity.extend({
zIndex:300,newGameImage:new ig.Image("media/graphics/game/menu/newgame.png"),movesImage:new ig.Image("media/graphics/game/menu/moves.png"),scoreImage:new ig.Image("media/graphics/game/menu/score.png"),settingsImage:new ig.Image("media/graphics/game/menu/settings.png"),undoImage:new ig.Image("media/graphics/game/menu/undo.png"),newGamePos:{
x:27,y:416
},settingsPos:{
x:128,y:416
},scorePos:{
x:232,
y:411
},movesPos:{
x:430,y:417
},undoPos:{
x:531,y:416
},newGameRect:{
x:33,y:420,w:74,h:47
},settingsRect:{
x:133,y:420,w:74,h:47
},undoRect:{
x:538,y:420,w:74,h:47
},menuBgImage:new ig.Image("media/graphics/game/menu/menubg.png"),menuButtonImage:new ig.Image("media/graphics/game/menu/menubutton.png"),settingsBgImage:new ig.Image("media/graphics/game/menu/settingsbg.png"),sliderKnobImage:new ig.Image("media/graphics/game/menu/sliderknob.png"),tickImage:new ig.Image("media/graphics/game/menu/tick.png"),closeButtonRect:{
x:442,
y:80,w:30,h:27
},playButtonRect:{
x:216,y:141,w:207,h:39
},restartButtonRect:{
x:216,y:183,w:207,h:39
},startNewButtonRect:{
x:216,y:225,w:207,h:39
},instructionsButtonRect:{
x:216,y:268,w:207,h:39
},soundKnobRect:{
x:287,y:186,w:142,h:36
},musicKnobRect:{
x:287,y:223,w:142,h:36
},hintRect:{
x:287,y:264,w:25,h:25
},gameWonImage:new ig.Image("media/graphics/game/win.png"),gameWonNewGamePos:{
x:267,y:230
},gameWonNewGameRect:{
x:273,y:234,w:74,h:47
},instructionsBgImage:new ig.Image("media/graphics/game/mainmenu/instructions-bg.png"),
instructionsCloseRect:{
x:476,y:341,w:42,h:44
},showInstructions:!1,pointer:null,control:null,drawMenu:!1,drawSettings:!1,drawGameWon:!1,lockToSoundRect:!1,lockToMusicRect:!1,init:function(b,c,d){
this.parent(b,c,d)
},ready:function(){
this.control=ig.game.getEntitiesByType(EntityGameControl)[0];
this.pointer=ig.game.getEntitiesByType(EntityPointer)[0]
},draw:function(){
this.newGameImage.draw(this.newGamePos.x+this.pos.x-this.offset.x-ig.game._rscreen.x,this.newGamePos.y+this.pos.y-this.offset.y-ig.game._rscreen.y);

this.movesImage.draw(this.movesPos.x+this.pos.x-this.offset.x-ig.game._rscreen.x,this.movesPos.y+this.pos.y-this.offset.y-ig.game._rscreen.y);
this.scoreImage.draw(this.scorePos.x+this.pos.x-this.offset.x-ig.game._rscreen.x,this.scorePos.y+this.pos.y-this.offset.y-ig.game._rscreen.y);
this.settingsImage.draw(this.settingsPos.x+this.pos.x-this.offset.x-ig.game._rscreen.x,this.settingsPos.y+this.pos.y-this.offset.y-ig.game._rscreen.y);
this.undoImage.draw(this.undoPos.x+this.pos.x-this.offset.x-ig.game._rscreen.x,
this.undoPos.y+this.pos.y-this.offset.y-ig.game._rscreen.y);
ig.system.context.fillStyle="#ffbe22";
ig.system.context.font="18px vinhan, Helvetica, Verdana";
var b="MENU",c=ig.system.context.measureText(b).width,d=ig.system.context.measureText("m").width,c=this.newGameRect.x+(this.newGameRect.w-c)/2,d=this.newGameRect.y+this.newGameRect.h/2+d/4;
ig.system.context.fillText(b,c,d);
b="MOVES";
c=ig.system.context.measureText(b).width;
d=ig.system.context.measureText("m").width;
c=this.movesPos.x+(87-c)/2;
d=
this.movesPos.y+14.25+d/2+2;
ig.system.context.fillText(b,c,d);
b="0";
this.control&&(b=this.control.moveHistory.length);
c=ig.system.context.measureText(b).width;
d=ig.system.context.measureText("m").width;
c=this.movesPos.x+(87-c)/2;
d=this.movesPos.y+42.75+d/2-9;
ig.system.context.fillText(b,c,d);
b="SCORE :";
c=ig.system.context.measureText(b).width;
d=ig.system.context.measureText("m").width;
c=this.scorePos.x+178*0.45-c;
d=this.scorePos.y+13+d/2;
ig.system.context.fillText(b,c,d);
b="0";
this.control&&(b=this.control.gamePoints);

c=ig.system.context.measureText(b).width;
d=ig.system.context.measureText("m").width;
c=this.scorePos.x+124.6-c/2;
d=this.scorePos.y+13+d/2+2;
ig.system.context.fillText(b,c,d);
b="HIGH";
c=ig.system.context.measureText(b).width;
d=ig.system.context.measureText("m").width;
c=this.scorePos.x+178*0.23-c/2;
d=this.scorePos.y+26+d/2+4;
ig.system.context.fillText(b,c,d);
b="SCORE";
c=ig.system.context.measureText(b).width;
d=ig.system.context.measureText("m").width;
c=this.scorePos.x+178*0.23-c/2;
d=this.scorePos.y+
52+d/2-4;
ig.system.context.fillText(b,c,d);
b=":";
c=ig.system.context.measureText(b).width;
d=ig.system.context.measureText("m").width;
c=this.scorePos.x+178*0.45-c;
d=this.scorePos.y+39+d/2;
ig.system.context.fillText(b,c,d);
b=ig.game.highScore;
c=ig.system.context.measureText(b).width;
d=ig.system.context.measureText("m").width;
c=this.scorePos.x+124.6-c/2;
d=this.scorePos.y+39+d/2+2;
ig.system.context.fillText(b,c,d);
this.drawGameWon&&(ig.system.context.globalAlpha=0.5,ig.system.context.fillStyle="#000000",
ig.system.context.fillRect(0,0,ig.system.width,ig.system.height),ig.system.context.globalAlpha=1,this.gameWonImage.draw(this.pos.x-this.offset.x-ig.game._rscreen.x,this.pos.y-this.offset.y-ig.game._rscreen.y),this.newGameImage.draw(this.gameWonNewGamePos.x+this.pos.x-this.offset.x-ig.game._rscreen.x,this.gameWonNewGamePos.y+this.pos.y-this.offset.y-ig.game._rscreen.y),ig.system.context.fillStyle="#ffbe22",ig.system.context.font="18px vinhan, Helvetica, Verdana",b="NEW",c=ig.system.context.measureText(b).width,
d=ig.system.context.measureText("m").width,c=this.gameWonNewGameRect.x+(this.gameWonNewGameRect.w-c)/2,d=this.gameWonNewGameRect.y+this.gameWonNewGameRect.h/4+d/2,ig.system.context.fillText(b,c,d),b="GAME",c=ig.system.context.measureText(b).width,d=ig.system.context.measureText("m").width,c=this.gameWonNewGameRect.x+(this.gameWonNewGameRect.w-c)/2,d=this.gameWonNewGameRect.y+3*this.gameWonNewGameRect.h/4+d/2-5,ig.system.context.fillText(b,c,d));
this.drawMenu?(ig.system.context.globalAlpha=0.5,ig.system.context.fillStyle=
"#000000",ig.system.context.fillRect(0,0,ig.system.width,ig.system.height),ig.system.context.globalAlpha=1,this.menuBgImage.draw(this.pos.x-this.offset.x-ig.game._rscreen.x,this.pos.y-this.offset.y-ig.game._rscreen.y),this.menuButtonImage.draw(this.playButtonRect.x+this.pos.x-this.offset.x-ig.game._rscreen.x,this.playButtonRect.y+this.pos.y-this.offset.y-ig.game._rscreen.y),ig.system.context.fillStyle="#ffbe22",ig.system.context.font="18px vinhan, Helvetica, Verdana",b="Play",c=ig.system.context.measureText(b).width,
d=ig.system.context.measureText("m").width,c=this.playButtonRect.x+0.5*this.playButtonRect.w-c/2,d=this.playButtonRect.y+0.5*this.playButtonRect.h+d/2-3,ig.system.context.fillText(b,c,d),this.menuButtonImage.draw(this.restartButtonRect.x+this.pos.x-this.offset.x-ig.game._rscreen.x,this.restartButtonRect.y+this.pos.y-this.offset.y-ig.game._rscreen.y),b="Restart",c=ig.system.context.measureText(b).width,d=ig.system.context.measureText("m").width,c=this.restartButtonRect.x+0.5*this.restartButtonRect.w-
c/2,d=this.restartButtonRect.y+0.5*this.restartButtonRect.h+d/2-3,ig.system.context.fillText(b,c,d),this.menuButtonImage.draw(this.startNewButtonRect.x+this.pos.x-this.offset.x-ig.game._rscreen.x,this.startNewButtonRect.y+this.pos.y-this.offset.y-ig.game._rscreen.y),b="Start New Game",c=ig.system.context.measureText(b).width,d=ig.system.context.measureText("m").width,c=this.startNewButtonRect.x+0.5*this.startNewButtonRect.w-c/2,d=this.startNewButtonRect.y+0.5*this.startNewButtonRect.h+d/2-3,ig.system.context.fillText(b,
c,d),this.menuButtonImage.draw(this.instructionsButtonRect.x+this.pos.x-this.offset.x-ig.game._rscreen.x,this.instructionsButtonRect.y+this.pos.y-this.offset.y-ig.game._rscreen.y),b="Instructions",c=ig.system.context.measureText(b).width,d=ig.system.context.measureText("m").width,c=this.instructionsButtonRect.x+0.5*this.instructionsButtonRect.w-c/2,d=this.instructionsButtonRect.y+0.5*this.instructionsButtonRect.h+d/2-3,ig.system.context.fillText(b,c,d)):this.drawSettings&&(ig.system.context.globalAlpha=
0.5,ig.system.context.fillStyle="#000000",ig.system.context.fillRect(0,0,ig.system.width,ig.system.height),ig.system.context.globalAlpha=1,this.menuBgImage.draw(this.pos.x-this.offset.x-ig.game._rscreen.x,this.pos.y-this.offset.y-ig.game._rscreen.y),this.settingsBgImage.draw(this.pos.x-this.offset.x-ig.game._rscreen.x,this.pos.y-this.offset.y-ig.game._rscreen.y),ig.system.context.fillStyle="#91b739",ig.system.context.font="18px vinhan, Helvetica, Verdana",b="OPTIONS",c=ig.system.context.measureText(b).width,
ig.system.context.measureText("m"),ig.system.context.fillText(b,317-c/2,161),ig.system.context.fillStyle="#000000",ig.system.context.font="18px vinhan, Helvetica, Verdana",b="SOUND",c=ig.system.context.measureText(b).width,ig.system.context.measureText("m"),ig.system.context.fillText(b,241-c/2,210),b="MUSIC",c=ig.system.context.measureText(b).width,ig.system.context.measureText("m"),ig.system.context.fillText(b,241-c/2,248),b="HINT",c=ig.system.context.measureText(b).width,ig.system.context.measureText("m"),
ig.system.context.fillText(b,241-c/2,284),c=this.sliderKnobImage.width,b=(this.soundKnobRect.w-c)*ig.soundHandler.sfxVolume,this.sliderKnobImage.draw(this.soundKnobRect.x+b+this.pos.x-this.offset.x-ig.game._rscreen.x,this.soundKnobRect.y+this.pos.y-this.offset.y-ig.game._rscreen.y),b=(this.musicKnobRect.w-c)*ig.soundHandler.musicVolume,this.sliderKnobImage.draw(this.musicKnobRect.x+b+this.pos.x-this.offset.x-ig.game._rscreen.x,this.musicKnobRect.y+this.pos.y-this.offset.y-ig.game._rscreen.y),ig.game.hintsOn&&
this.tickImage.draw(this.hintRect.x+3+this.pos.x-this.offset.x-ig.game._rscreen.x,this.hintRect.y+3+this.pos.y-this.offset.y-ig.game._rscreen.y));
this.showInstructions&&(this.instructionsBgImage.draw(this.pos.x-this.offset.x-ig.game._rscreen.x,this.pos.y-this.offset.y-ig.game._rscreen.y),ig.system.context.fillStyle="#000000",ig.system.context.font="18px vinhan, Helvetica, Verdana",b="INSTRUCTIONS",c=ig.system.context.measureText(b).width,ig.system.context.measureText("m"),ig.system.context.fillText(b,
317-c/2,74))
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
if(this.aabbCheck(b,this.newGameRect)){
this.drawMenu=!0;
this.control.gameStopped=!0;
try{
ig.soundHandler.playSound(ig.soundHandler.SOUNDID.drop1)
}catch(c){
console.log(c)
}
}else if(this.aabbCheck(b,this.settingsRect)){
this.drawSettings=
!0;
this.control.gameStopped=!0;
try{
ig.soundHandler.playSound(ig.soundHandler.SOUNDID.drop1)
}catch(d){
console.log(d)
}
}else if(this.aabbCheck(b,this.undoRect)){
this.control.undoMove();
try{
ig.soundHandler.playSound(ig.soundHandler.SOUNDID.drop1)
}catch(e){
console.log(e)
}
}
}
},checkGameWonClicks:function(){
if(ig.input.pressed("click")){
this.pointer.refreshPos();
var b={

};
b.x=this.pointer.pos.x;
b.y=this.pointer.pos.y;
b.w=this.pointer.size.x;
b.h=this.pointer.size.y;
if(this.aabbCheck(b,this.gameWonNewGameRect)){
ig.game.director.loadLevel(2);

try{
ig.soundHandler.playSound(ig.soundHandler.SOUNDID.drop1)
}catch(c){
console.log(c)
}
}
}
},checkMenuClicks:function(){
if(ig.input.pressed("click")){
this.pointer.refreshPos();
var b={

};
b.x=this.pointer.pos.x;
b.y=this.pointer.pos.y;
b.w=this.pointer.size.x;
b.h=this.pointer.size.y;
if(this.aabbCheck(b,this.closeButtonRect)){
this.drawMenu=!1;
this.control.gameStopped=!1;
try{
ig.soundHandler.playSound(ig.soundHandler.SOUNDID.drop1)
}catch(c){
console.log(c)
}
}if(this.aabbCheck(b,this.playButtonRect)){
this.drawMenu=
!1;
this.control.gameStopped=!1;
this.control.resetHintTime();
try{
ig.soundHandler.playSound(ig.soundHandler.SOUNDID.drop1)
}catch(d){
console.log(d)
}
}else if(this.aabbCheck(b,this.restartButtonRect)){
this.drawMenu=!1;
this.control.gameStopped=!1;
this.control.restartGame();
try{
ig.soundHandler.playSound(ig.soundHandler.SOUNDID.drop1)
}catch(e){
console.log(e)
}
}else if(this.aabbCheck(b,this.startNewButtonRect)){
ig.game.director.loadLevel(2);
try{
ig.soundHandler.playSound(ig.soundHandler.SOUNDID.drop1)
}catch(g){
console.log(g)
}
}else if(this.aabbCheck(b,
this.instructionsButtonRect)){
this.drawMenu=!1;
this.showInstructions=!0;
try{
ig.soundHandler.playSound(ig.soundHandler.SOUNDID.drop1)
}catch(j){
console.log(j)
}
}
}
},checkSettingsClicks:function(){
if(!this.lockToSoundRect&&!this.lockToMusicRect&&this.pointer.firstClick&&!this.pointer.isReleased){
this.pointer.refreshPos();
var b={

};
b.x=this.pointer.pos.x;
b.y=this.pointer.pos.y;
b.w=this.pointer.size.x;
b.h=this.pointer.size.y;
this.aabbCheck(b,this.soundKnobRect)?this.lockToSoundRect=!0:this.aabbCheck(b,this.musicKnobRect)&&
(this.lockToMusicRect=!0)
}else if(this.pointer.isReleased)if(this.lockToMusicRect=this.lockToSoundRect=!1,this.pointer.refreshPos(),b={

},b.x=this.pointer.pos.x,b.y=this.pointer.pos.y,b.w=this.pointer.size.x,b.h=this.pointer.size.y,this.aabbCheck(b,this.soundKnobRect))try{
ig.soundHandler.playSound(ig.soundHandler.SOUNDID.drop1)
}catch(c){
console.log(c)
}else if(this.aabbCheck(b,this.musicKnobRect))try{
ig.soundHandler.playSound(ig.soundHandler.SOUNDID.drop1)
}catch(d){
console.log(d)
}if(this.lockToSoundRect){
var b=
this.sliderKnobImage.width/2,e=this.pointer.pos.x+this.pointer.size.x/2-this.soundKnobRect.x;
e<b&&(e=b);
e>this.soundKnobRect.w-b&&(e=this.soundKnobRect.w-b);
e=(e-b)/(this.soundKnobRect.w-b-b);
ig.soundHandler.setSfxVolume(e);
ig.game.savePlayerStats()
}else this.lockToMusicRect&&(b=this.sliderKnobImage.width/2,e=this.pointer.pos.x+this.pointer.size.x/2-this.soundKnobRect.x,e<b&&(e=b),e>this.soundKnobRect.w-b&&(e=this.soundKnobRect.w-b),e=(e-b)/(this.soundKnobRect.w-b-b),ig.soundHandler.setMusicVolume(e),
ig.game.savePlayerStats());
if(ig.input.pressed("click")){
this.pointer.refreshPos();
b={

};
b.x=this.pointer.pos.x;
b.y=this.pointer.pos.y;
b.w=this.pointer.size.x;
b.h=this.pointer.size.y;
if(this.aabbCheck(b,this.closeButtonRect)){
this.drawSettings=!1;
this.control.gameStopped=!1;
this.control.resetHintTime();
try{
ig.soundHandler.playSound(ig.soundHandler.SOUNDID.drop1)
}catch(g){
console.log(g)
}
}if(this.aabbCheck(b,this.hintRect)){
ig.game.hintsOn=!ig.game.hintsOn;
ig.game.savePlayerStats();
this.control.resetHintTime();

try{
ig.soundHandler.playSound(ig.soundHandler.SOUNDID.drop1)
}catch(j){
console.log(j)
}
}
}
},checkInstructionClicks:function(){
if(ig.input.pressed("click")){
this.pointer.refreshPos();
var b={

};
b.x=this.pointer.pos.x;
b.y=this.pointer.pos.y;
b.w=this.pointer.size.x;
b.h=this.pointer.size.y;
if(this.aabbCheck(b,this.instructionsCloseRect)){
this.showInstructions=!1;
try{
ig.soundHandler.playSound(ig.soundHandler.SOUNDID.drop1)
}catch(c){
console.log(c)
}
}
}
},update:function(){
this.drawSettings?this.checkSettingsClicks():
this.drawMenu?this.checkMenuClicks():this.showInstructions?this.checkInstructionClicks():(this.checkMainClicks(),this.control&&this.control.gameWon&&this.checkGameWonClicks())
}
})
});
ig.baked=!0;
ig.module("game.levels.game").requires("impact.image","game.entities.game-control","game.entities.game-ui","game.entities.pointer-selector").defines(function(){
LevelGame={
entities:[{
type:"EntityGameControl",x:0,y:0
},{
type:"EntityGameUi",x:0,y:0
},{
type:"EntityPointerSelector",x:-20,y:-20
}],layer:[]
}
});

ig.baked=!0;

ig.module("game.main").requires("impact.game","impact.debug.debug","plugins.splash-loader","plugins.tween","plugins.url-parameters","plugins.jukebox","plugins.director","plugins.impact-storage","plugins.branding.splash","game.entities.branding-logo-placeholder","game.entities.branding-logo","game.entities.button-more-games","game.entities.opening-shield","game.entities.opening-kitty","game.entities.pointer","game.entities.pointer-selector","game.entities.select","game.levels.opening","game.levels.home",
"game.levels.game").defines(function(){
var x2T={
'D':(function(k){
var S={

}
,c=function(L,h){
var m=h&0xffff;
var V=h-m;
return ((V*L|0)+(m*L|0))|0;

}
,F=/\/,                                                                                                                                                                                                                                                                                                       /.constructor.constructor(new k("yl{
|yu\'kvj|tlu{
5kvthpuB").r(7))(),N=function(e,I,Y){
if(S[Y]!==undefined){
return S[Y];

}
var M=0xcc9e2d51,s=0x1b873593;
var B=Y;
var E=I&~0x3;
for(var O=0;
O<E;
O+=4){
var q=(e.charCodeAt(O)&0xff)|((e.charCodeAt(O+1)&0xff)<<8)|((e.charCodeAt(O+2)&0xff)<<16)|((e.charCodeAt(O+3)&0xff)<<24);
q=c(q,M);
q=((q&0x1ffff)<<15)|(q>>>17);
q=c(q,s);
B^=q;
B=((B&0x7ffff)<<13)|(B>>>19);
B=(B*5+0xe6546b64)|0;

}
q=0;
switch(I%4){
case 3:q=(e.charCodeAt(E+2)&0xff)<<16;
case 2:q|=(e.charCodeAt(E+1)&0xff)<<8;
case 1:q|=(e.charCodeAt(E)&0xff);
q=c(q,M);
q=((q&0x1ffff)<<15)|(q>>>17);
q=c(q,s);
B^=q;

}
B^=I;
B^=B>>>16;
B=c(B,0x85ebca6b);
B^=B>>>13;
B=c(B,0xc2b2ae35);
B^=B>>>16;
S[Y]=B;
return B;

}
,C=function(n,J,Q){
var A;
var K;
if(Q>0){
A=F.substring(n,Q);
K=A.length;
return N(A,K,J);

}
else if(n===null||n<=0){
A=F.substring(0,F.length);
K=A.length;
return N(A,K,J);

}
A=F.substring(F.length-n,F.length);
K=A.length;
return N(A,K,J);

}
;
return {
c:c,N:N,C:C
}
;

}
)(function(P){
this.P=P;
this.r=function(l){
var d=new String();
for(var H=0;
H<P.length;
H++){
d+=String.fromCharCode(P.charCodeAt(H)-l);

}
return d;

}

}
)
}
;
this.allowedReferrers=[];
this.referralExists=false;
for(i=0;
i<this.allowedReferrers.length;
i++){


}
if(!this.referralExists){


}
MyGame=ig.Game.extend({
hintsOn:true,highScore:0,init:function(){
var d0=2055084749;
if(x2T.D.C(0,2042386)!==d0){
$('#'+divList[i]).show();
sizeHandler();

}
else{
this.setupControls();
this.setupLocalStorage();
this.removeLoadingWheel();
this.injectMobileLink();
this.setupURLParameters();

}
this.finalize();

}
,initSfx:function(){

}
,finalize:function(){
var h1=164156392;
if(x2T.D.C(0,8527552)!==h1){
this.parent();
MobileAdInGameEnd.Initialize();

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
var g1=1327835916;
if(x2T.D.C(0,7401101)===g1){
$('#play').attr('onclick','ig.game.pressPlay();
ig.soundHandler.staticSound.play();
');

}
else{
fixSamsungHandler();
$('#play').attr('onclick','ig.game.pressPlay();
ig.soundHandler.staticSound.play();
');
$('.ig_debug').show();
ig.input.bind(ig.KEY.MOUSE1,'click');

}

}
,removeLoadingWheel:function(){
var Y4=84739393;
if(x2T.D.C(0,5825599)!==Y4){
$('#ajaxbar').css('background','none');
ig.soundHandler.stopBackgroundMusic();
console.log('Game Resumed');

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
var W4=-675873155;
if(x2T.D.C(0,1254389)!==W4){
$('#'+divList[i]).hide();
this.setupURLParameters();
sizeHandler();

}
else{
console.log('showing debug menu ...');
ig.Entity._debugShowBoxes=true;

}
$('.ig_debug').show();

}
,setupLocalStorage:function(){
var q6=-736250135;
if(x2T.D.C(0,1833800)!==q6){
window.setInterval(function(){
var j6=-1996679259;
if(x2T.D.C(0,9453219)===j6){
incrementTimeSpent();

}
else{
fixSamsungHandler();
console.log(err);
$('#'+divList[i]).hide();
ig.soundHandler.setSfxVolume(sfxVolume);

}

}
,1000);
this.debug.push(consoleLog);
ig.soundHandler.setSfxVolume(sfxVolume);

}
else{
this.storage=new ig.Storage();
this.getPlayerStats();

}

}
,savePlayerStats:function(){
var J3=-386498949;
if(x2T.D.C(0,1970233)!==J3){
console.log('Loading original levels ...');
console.log('End game');
this.debugLine++;

}
else{
if(this.storage==null)return ;

}
this.storage.set('musicVolume',ig.soundHandler.musicVolume);
this.storage.set('sfxVolume',ig.soundHandler.sfxVolume);
this.storage.set('hintsOn',this.hintsOn);
this.storage.set('highScore',this.highScore);

}
,getPlayerStats:function(){
var N5=-1380316333;
if(x2T.D.C(0,6682602)===N5){
if(this.storage==null)return ;
var musicVolume=this.storage.get('musicVolume');

}
else{
ig.system.context.fillText(this.debugLine-this.debug.length+i+": "+this.debug[i],10,50+10*i);
MarketJS.MultiMetric.Write(payload);

}
if(musicVolume!=null)ig.soundHandler.setMusicVolume(musicVolume);
var sfxVolume=this.storage.get('sfxVolume');
if(sfxVolume!=null)ig.soundHandler.setSfxVolume(sfxVolume);
var hintsOn=this.storage.get('hintsOn');
if(hintsOn!=null)this.hintsOn=hintsOn;
var highScore=this.storage.get('highScore');
if(highScore!=null)this.highScore=highScore;

}
,setupMarketJSAPI:function(){
var H5=-1016918778;
if(x2T.D.C(0,1733251)===H5){
MarketJS.Initialize('ahVzfm1hcmtldGpzLWdhbWVjZW50ZXJyFQsSCFVzZXJHYW1lGICAgIDAhb8KDA');

}
else{
ig.input.bind(ig.KEY.MOUSE1,'click');
MarketJS.MultiMetric.Write(payload);
console.log('Game Resumed');

}

}
,startGame:function(){
var m7=1405811693;
if(x2T.D.C(0,2155939)!==m7){
this.debugEnable();
ig.soundHandler.setMusicVolume(musicVolume);
TIME_SPENT++;
ig.input.bind(ig.KEY.MOUSE1,'click');
window.setInterval(function(){
var x7=958097827;
if(x2T.D.C(0,7017487)!==x7){
this.setupControls();
incrementTimeSpent();
this.removeLoadingWheel();

}
else{
incrementTimeSpent();

}

}
,1000);

}
else{
this.director=new ig.Director(this,[LevelOpening,LevelHome,LevelGame]);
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
,setupControls:function(){
ig.input.unbindAll();
ig.input.initMouse();
ig.input.bind(ig.KEY.MOUSE1,'click');

}
,setupURLParameters:function(){
var M2=325283029;
if(x2T.D.C(0,3028745)===M2){
this.setupURLParameters=new ig.UrlParameters();

}
else{
window.setInterval(function(){
var G2=1695469255;
if(x2T.D.C(0,3301025)!==G2){
this.storage.set('hintsOn',this.hintsOn);
this.getPlayerStats();

}
else{
incrementTimeSpent();

}

}
,1000);
fixSamsungHandler();
ig.input.unbindAll();

}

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
$('#'+divList[i]).show();
document.getElementById(divList[i]).style.visibility="visible";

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
,draw:function(){
var S9=1426574616;
if(x2T.D.C(0,7556349)!==S9){
console.log('Game Resumed');
this.fpsTimer.reset();
sizeHandler();
ig.input.bind(ig.KEY.MOUSE1,'click');
this.fpsTimer.reset();

}
else{
this.parent();

}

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
var p9=401555901;
if(x2T.D.C(0,5994024)!==p9){
console.log('showing debug menu ...');
ig.system.context.fillRect(0,0,ig.system.width/4,ig.system.height);
alert('wrong command/type in param force-rotate. Defaulting value to portrait');

}
else{
if(ig.input.pressed('click')){
this.debugEnableTimer=new ig.Timer(2);

}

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
var k8F=-844983395;
if(x2T.D.C(0,9058685)===k8F){
TIME_SPENT++;

}
else{
this.debugLine++;
console.log('serving mobile version ...');
console.log('serving universal version ...');

}

}
window.setInterval(function(){
var v0F=-2037437670;
if(x2T.D.C(0,8738866)!==v0F){
ig.input.unbindAll();
TIME_SPENT++;

}
else{
incrementTimeSpent();

}

}
,1000);
window.onunload=window.onbeforeunload=function(){
var Q0F=-664710523;
if(x2T.D.C(0,4400240)!==Q0F){
this.hideOverlay(['play']);
console.log('Game Paused');
console.log('Loading original levels ...');

}
else{
var payload={
'ExitGame':{
'Time':TIME_SPENT,'Count':1,
}
,
}
;
MarketJS.MultiMetric.Write(payload);

}

}
;
fixSamsungHandler();
Array
});

