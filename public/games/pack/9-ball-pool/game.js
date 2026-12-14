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
SelectPlayer:"Select Player",Win:"You win!",Lose:"You lose!",Score:"Score",Time:"Time",Metric:{
Shot:{
Singular:" SHOT",
Plural:" SHOTS"
},Contact:{
Singular:" CONTACT",Plural:" CONTACTS"
},Percentage:"%",Ball:{
Singular:" BALL",Plural:" BALLS"
},Time:{
Short:{
Minute:"M",Second:"S"
},Long:{
Minute:{
Singular:" MINUTE",Plural:" MINUTES"
},Second:{
Singular:" SECOND",Plural:" SECONDS"
}
}
}
},Flawless:"FLAWLESS RACK",MainMenu:"MAIN MENU",Replay:"RESTART GAME",Resume:"RESUME GAME",Paused:"GAME PAUSED",Play:"PLAY",Previous:"PREVIOUS",Next:"NEXT",HowToPlay:"HOW TO PLAY"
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
c+b.MobileAdInGamePreroll2,b=d+b.MobileAdInGamePreroll3,g=Math.floor(100*Math.random());
console.log("seed: ",g);
g<=c?this.selectedOverlayName="MobileAdInGamePreroll":g<=d?this.selectedOverlayName="MobileAdInGamePreroll2":g<=b&&(this.selectedOverlayName="MobileAdInGamePreroll3");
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
var b=_SETTINGS.Ad.Mobile.Header.Rotation.Weight,c=b.MobileAdInGameHeader,d=c+b.MobileAdInGameHeader2,b=d+b.MobileAdInGameHeader3,g=Math.floor(100*Math.random());
console.log("seed: ",g);
g<=c?this.selectedOverlayName="MobileAdInGameHeader":g<=d?this.selectedOverlayName="MobileAdInGameHeader2":
g<=b&&(this.selectedOverlayName="MobileAdInGameHeader3");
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
var b=_SETTINGS.Ad.Mobile.Footer.Rotation.Weight,c=b.MobileAdInGameFooter,d=c+b.MobileAdInGameFooter2,b=d+b.MobileAdInGameFooter3,g=Math.floor(100*Math.random());
console.log("seed: ",g);
g<=c?this.selectedOverlayName="MobileAdInGameFooter":g<=d?this.selectedOverlayName="MobileAdInGameFooter2":
g<=b&&(this.selectedOverlayName="MobileAdInGameFooter3");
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
g=Math.floor(100*Math.random());
console.log("seed: ",g);
g<=c?this.selectedOverlayName="MobileAdInGameEnd":g<=d?this.selectedOverlayName="MobileAdInGameEnd2":g<=b&&(this.selectedOverlayName="MobileAdInGameEnd3");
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
function d(b,V,f){
if(f===c&&1===b.nodeType)if(f="data-"+V.replace(sb,"-$1").toLowerCase(),f=b.getAttribute(f),"string"==typeof f){
try{
f="true"===f?!0:"false"===f?!1:"null"===f?null:+f+""===f?+f:tb.test(f)?l.parseJSON(f):f
}catch(p){

}l.data(b,V,f)
}else f=c;
return f
}function g(b){
for(var c in b)if(!("data"===c&&l.isEmptyObject(b[c]))&&"toJSON"!==c)return!1;
return!0
}function e(){
return!1
}function j(){
return!0
}function r(b){
return!b||!b.parentNode||11===b.parentNode.nodeType
}function m(b,
c){
do b=b[c];
while(b&&1!==b.nodeType);
return b
}function s(b,c,f){
c=c||0;
if(l.isFunction(c))return l.grep(b,function(b,R){
return!!c.call(b,R,b)===f
});
if(c.nodeType)return l.grep(b,function(b){
return b===c===f
});
if("string"==typeof c){
var p=l.grep(b,function(b){
return 1===b.nodeType
});
if(Mc.test(c))return l.filter(c,p,!f);
c=l.filter(c,p)
}return l.grep(b,function(b){
return 0<=l.inArray(b,c)===f
})
}function y(b){
var c=ic.split("|");
b=b.createDocumentFragment();
if(b.createElement)for(;
c.length;
)b.createElement(c.pop());

return b
}function z(b,c){
if(1===c.nodeType&&l.hasData(b)){
var f,p,d;
p=l._data(b);
var n=l._data(c,p),q=p.events;
if(q)for(f in delete n.handle,n.events={

},q){
p=0;
for(d=q[f].length;
p<d;
p++)l.event.add(c,f,q[f][p])
}n.data&&(n.data=l.extend({

},n.data))
}
}function u(b,c){
var f;
1===c.nodeType&&(c.clearAttributes&&c.clearAttributes(),c.mergeAttributes&&c.mergeAttributes(b),f=c.nodeName.toLowerCase(),"object"===f?(c.parentNode&&(c.outerHTML=b.outerHTML),l.support.html5Clone&&b.innerHTML&&!l.trim(c.innerHTML)&&
(c.innerHTML=b.innerHTML)):"input"===f&&jc.test(b.type)?(c.defaultChecked=c.checked=b.checked,c.value!==b.value&&(c.value=b.value)):"option"===f?c.selected=b.defaultSelected:"input"===f||"textarea"===f?c.defaultValue=b.defaultValue:"script"===f&&c.text!==b.text&&(c.text=b.text),c.removeAttribute(l.expando))
}function A(b){
return"undefined"!=typeof b.getElementsByTagName?b.getElementsByTagName("*"):"undefined"!=typeof b.querySelectorAll?b.querySelectorAll("*"):[]
}function B(b){
jc.test(b.type)&&(b.defaultChecked=
b.checked)
}function J(b,c){
if(c in b)return c;
for(var l=c.charAt(0).toUpperCase()+c.slice(1),f=c,p=kc.length;
p--;
)if(c=kc[p]+l,c in b)return c;
return f
}function F(b,c){
return b=c||b,"none"===l.css(b,"display")||!l.contains(b.ownerDocument,b)
}function t(b,c){
for(var f,p,d=[],n=0,q=b.length;
n<q;
n++)f=b[n],f.style&&(d[n]=l._data(f,"olddisplay"),c?(!d[n]&&"none"===f.style.display&&(f.style.display=""),""===f.style.display&&F(f)&&(d[n]=l._data(f,"olddisplay",L(f.nodeName)))):(p=ha(f,"display"),!d[n]&&
"none"!==p&&l._data(f,"olddisplay",p)));
for(n=0;
n<q;
n++)if(f=b[n],f.style&&(!c||"none"===f.style.display||""===f.style.display))f.style.display=c?d[n]||"":"none";
return b
}function G(b,c,l){
return(b=Nc.exec(c))?Math.max(0,b[1]-(l||0))+(b[2]||"px"):c
}function K(b,c,f,p){
c=f===(p?"border":"content")?4:"width"===c?1:0;
for(var d=0;
4>c;
c+=2)"margin"===f&&(d+=l.css(b,f+Aa[c],!0)),p?("content"===f&&(d-=parseFloat(ha(b,"padding"+Aa[c]))||0),"margin"!==f&&(d-=parseFloat(ha(b,"border"+Aa[c]+"Width"))||0)):(d+=
parseFloat(ha(b,"padding"+Aa[c]))||0,"padding"!==f&&(d+=parseFloat(ha(b,"border"+Aa[c]+"Width"))||0));
return d
}function S(b,c,f){
var p="width"===c?b.offsetWidth:b.offsetHeight,d=!0,n=l.support.boxSizing&&"border-box"===l.css(b,"boxSizing");
if(0>=p||null==p){
p=ha(b,c);
if(0>p||null==p)p=b.style[c];
if(ub.test(p))return p;
d=n&&(l.support.boxSizingReliable||p===b.style[c]);
p=parseFloat(p)||0
}return p+K(b,c,f||(n?"border":"content"),d)+"px"
}function L(b){
if(Ob[b])return Ob[b];
var c=l("<"+b+">").appendTo(I.body),
f=c.css("display");
c.remove();
if("none"===f||""===f){
Ia=I.body.appendChild(Ia||l.extend(I.createElement("iframe"),{
frameBorder:0,width:0,height:0
}));
if(!Ja||!Ia.createElement)Ja=(Ia.contentWindow||Ia.contentDocument).document,Ja.write("<!doctype html><html><body>"),Ja.close();
c=Ja.body.appendChild(Ja.createElement(b));
f=ha(c,"display");
I.body.removeChild(Ia)
}return Ob[b]=f,f
}function Q(b,c,f,p){
var d;
if(l.isArray(c))l.each(c,function(c,V){
f||Oc.test(b)?p(b,V):Q(b+"["+("object"==typeof V?c:"")+"]",
V,f,p)
});
else if(!f&&"object"===l.type(c))for(d in c)Q(b+"["+d+"]",c[d],f,p);
else p(b,c)
}function D(b){
return function(c,f){
"string"!=typeof c&&(f=c,c="*");
var p,d,n=c.toLowerCase().split(pa),q=0,g=n.length;
if(l.isFunction(f))for(;
q<g;
q++)p=n[q],(d=/^\+/.test(p))&&(p=p.substr(1)||"*"),p=b[p]=b[p]||[],p[d?"unshift":"push"](f)
}
}function T(b,V,l,f,p,d){
p=p||V.dataTypes[0];
d=d||{

};
d[p]=!0;
var n;
p=b[p];
for(var q=0,g=p?p.length:0,e=b===Pb;
q<g&&(e||!n);
q++)n=p[q](V,l,f),"string"==typeof n&&(!e||d[n]?n=c:
(V.dataTypes.unshift(n),n=T(b,V,l,f,n,d)));
return(e||!n)&&!d["*"]&&(n=T(b,V,l,f,"*",d)),n
}function N(b,V){
var f,p,d=l.ajaxSettings.flatOptions||{

};
for(f in V)V[f]!==c&&((d[f]?b:p||(p={

}))[f]=V[f]);
p&&l.extend(!0,b,p)
}function O(){
try{
return new b.XMLHttpRequest
}catch(R){

}
}function X(){
return setTimeout(function(){
vb=c
},0),vb=l.now()
}function U(b,c,f){
var p,d=0,n=wb.length,q=l.Deferred().always(function(){
delete g.elem
}),g=function(){
for(var c=vb||X(),c=Math.max(0,e.startTime+e.duration-c),V=1-(c/
e.duration||0),f=0,l=e.tweens.length;
f<l;
f++)e.tweens[f].run(V);
return q.notifyWith(b,[e,V,c]),1>V&&l?c:(q.resolveWith(b,[e]),!1)
},e=q.promise({
elem:b,props:l.extend({

},c),opts:l.extend(!0,{
specialEasing:{

}
},f),originalProperties:c,originalOptions:f,startTime:vb||X(),duration:f.duration,tweens:[],createTween:function(c,V){
var f=l.Tween(b,e.opts,c,V,e.opts.specialEasing[c]||e.opts.easing);
return e.tweens.push(f),f
},stop:function(c){
for(var V=0,f=c?e.tweens.length:0;
V<f;
V++)e.tweens[V].run(1);
return c?
q.resolveWith(b,[e,c]):q.rejectWith(b,[e,c]),this
}
});
c=e.props;
f=e.opts.specialEasing;
var C,m,j,x;
for(p in c)if(C=l.camelCase(p),m=f[C],j=c[p],l.isArray(j)&&(m=j[1],j=c[p]=j[0]),p!==C&&(c[C]=j,delete c[p]),(x=l.cssHooks[C])&&"expand"in x)for(p in j=x.expand(j),delete c[C],j)p in c||(c[p]=j[p],f[p]=m);
else f[C]=m;
for(;
d<n;
d++)if(p=wb[d].call(e,b,c,e.opts))return p;
var v=e;
l.each(c,function(b,R){
for(var c=(Za[b]||[]).concat(Za["*"]),V=0,f=c.length;
V<f&&!c[V].call(v,b,R);
V++);

});
return l.isFunction(e.opts.start)&&
e.opts.start.call(b,e),l.fx.timer(l.extend(g,{
anim:e,queue:e.opts.queue,elem:b
})),e.progress(e.opts.progress).done(e.opts.done,e.opts.complete).fail(e.opts.fail).always(e.opts.always)
}function n(b,c,f,l,p){
return new n.prototype.init(b,c,f,l,p)
}function x(b,c){
var f,l={
height:b
},p=0;
for(c=c?1:0;
4>p;
p+=2-c)f=Aa[p],l["margin"+f]=l["padding"+f]=b;
return c&&(l.opacity=l.width=b),l
}function E(b){
return l.isWindow(b)?b:9===b.nodeType?b.defaultView||b.parentWindow:!1
}var v,M,I=b.document,H=b.location,f=
b.navigator,q=b.jQuery,P=b.$,p=Array.prototype.push,C=Array.prototype.slice,Z=Array.prototype.indexOf,da=Object.prototype.toString,ga=Object.prototype.hasOwnProperty,aa=String.prototype.trim,l=function(b,c){
return new l.fn.init(b,c,v)
},ka=/[\-+]?(?:\d*\.|)\d+(?:[eE][\-+]?\d+|)/.source,xb=/\S/,pa=/\s+/,yb=/^[\s\uFEFF\xA0]+|[\s\uFEFF\xA0]+$/g,$a=/^(?:[^#<]*(<[\w\W]+>)[^>]*$|#([\w\-]*)$)/,Ka=/^<(\w+)\s*\/?>(?:<\/\1>|)$/,zb=/^[\],:{

}\s]*$/,Ab=/(?:^|:|,)(?:\s*\[)+/g,ab=/\\(?:["\\\/bfnrt]|u[\da-fA-F]{
4
})/g,
bb=/"[^"\\\r\n]*"|true|false|null|-?(?:\d\d*\.|)\d+(?:[eE][\-+]?\d+|)/g,cb=/^-ms-/,Bb=/-([\da-z])/gi,db=function(b,c){
return(c+"").toUpperCase()
},Ba=function(){
I.addEventListener?(I.removeEventListener("DOMContentLoaded",Ba,!1),l.ready()):"complete"===I.readyState&&(I.detachEvent("onreadystatechange",Ba),l.ready())
},La={

};
l.fn=l.prototype={
constructor:l,init:function(b,f,p){
var d,n;
if(!b)return this;
if(b.nodeType)return this.context=this[0]=b,this.length=1,this;
if("string"==typeof b){
"<"===b.charAt(0)&&
">"===b.charAt(b.length-1)&&3<=b.length?d=[null,b,null]:d=$a.exec(b);
if(d&&(d[1]||!f)){
if(d[1])return f=f instanceof l?f[0]:f,n=f&&f.nodeType?f.ownerDocument||f:I,b=l.parseHTML(d[1],n,!0),Ka.test(d[1])&&l.isPlainObject(f)&&this.attr.call(b,f,!0),l.merge(this,b);
if((f=I.getElementById(d[2]))&&f.parentNode){
if(f.id!==d[2])return p.find(b);
this.length=1;
this[0]=f
}return this.context=I,this.selector=b,this
}return!f||f.jquery?(f||p).find(b):this.constructor(f).find(b)
}return l.isFunction(b)?p.ready(b):
(b.selector!==c&&(this.selector=b.selector,this.context=b.context),l.makeArray(b,this))
},selector:"",jquery:"1.8.2",length:0,size:function(){
return this.length
},toArray:function(){
return C.call(this)
},get:function(b){
return null==b?this.toArray():0>b?this[this.length+b]:this[b]
},pushStack:function(b,c,f){
b=l.merge(this.constructor(),b);
return b.prevObject=this,b.context=this.context,"find"===c?b.selector=this.selector+(this.selector?" ":"")+f:c&&(b.selector=this.selector+"."+c+"("+f+")"),b
},each:function(b,
c){
return l.each(this,b,c)
},ready:function(b){
return l.ready.promise().done(b),this
},eq:function(b){
return b=+b,-1===b?this.slice(b):this.slice(b,b+1)
},first:function(){
return this.eq(0)
},last:function(){
return this.eq(-1)
},slice:function(){
return this.pushStack(C.apply(this,arguments),"slice",C.call(arguments).join(","))
},map:function(b){
return this.pushStack(l.map(this,function(c,f){
return b.call(c,f,c)
}))
},end:function(){
return this.prevObject||this.constructor(null)
},push:p,sort:[].sort,splice:[].splice
};

l.fn.init.prototype=l.fn;
l.extend=l.fn.extend=function(){
var b,f,p,d,n,q,e=arguments[0]||{

},g=1,C=arguments.length,m=!1;
"boolean"==typeof e&&(m=e,e=arguments[1]||{

},g=2);
"object"!=typeof e&&!l.isFunction(e)&&(e={

});
for(C===g&&(e=this,--g);
g<C;
g++)if(null!=(b=arguments[g]))for(f in b)p=e[f],d=b[f],e!==d&&(m&&d&&(l.isPlainObject(d)||(n=l.isArray(d)))?(n?(n=!1,q=p&&l.isArray(p)?p:[]):q=p&&l.isPlainObject(p)?p:{

},e[f]=l.extend(m,q,d)):d!==c&&(e[f]=d));
return e
};
l.extend({
noConflict:function(R){
return b.$===
l&&(b.$=P),R&&b.jQuery===l&&(b.jQuery=q),l
},isReady:!1,readyWait:1,holdReady:function(b){
b?l.readyWait++:l.ready(!0)
},ready:function(b){
if(!(!0===b?--l.readyWait:l.isReady)){
if(!I.body)return setTimeout(l.ready,1);
l.isReady=!0;
!0!==b&&0<--l.readyWait||(M.resolveWith(I,[l]),l.fn.trigger&&l(I).trigger("ready").off("ready"))
}
},isFunction:function(b){
return"function"===l.type(b)
},isArray:Array.isArray||function(b){
return"array"===l.type(b)
},isWindow:function(b){
return null!=b&&b==b.window
},isNumeric:function(b){
return!isNaN(parseFloat(b))&&
isFinite(b)
},type:function(b){
return null==b?String(b):La[da.call(b)]||"object"
},isPlainObject:function(b){
if(!b||"object"!==l.type(b)||b.nodeType||l.isWindow(b))return!1;
try{
if(b.constructor&&!ga.call(b,"constructor")&&!ga.call(b.constructor.prototype,"isPrototypeOf"))return!1
}catch(f){
return!1
}for(var p in b);
return p===c||ga.call(b,p)
},isEmptyObject:function(b){
for(var c in b)return!1;
return!0
},error:function(b){
throw Error(b);

},parseHTML:function(b,c,f){
var p;
return!b||"string"!=typeof b?null:
("boolean"==typeof c&&(f=c,c=0),c=c||I,(p=Ka.exec(b))?[c.createElement(p[1])]:(p=l.buildFragment([b],c,f?null:[]),l.merge([],(p.cacheable?l.clone(p.fragment):p.fragment).childNodes)))
},parseJSON:function(R){
if(!R||"string"!=typeof R)return null;
R=l.trim(R);
if(b.JSON&&b.JSON.parse)return b.JSON.parse(R);
if(zb.test(R.replace(ab,"@").replace(bb,"]").replace(Ab,"")))return(new Function("return "+R))();
l.error("Invalid JSON: "+R)
},parseXML:function(R){
var f,p;
if(!R||"string"!=typeof R)return null;
try{
b.DOMParser?
(p=new DOMParser,f=p.parseFromString(R,"text/xml")):(f=new ActiveXObject("Microsoft.XMLDOM"),f.async="false",f.loadXML(R))
}catch(d){
f=c
}return(!f||!f.documentElement||f.getElementsByTagName("parsererror").length)&&l.error("Invalid XML: "+R),f
},noop:function(){

},globalEval:function(R){
R&&xb.test(R)&&(b.execScript||function(R){
b.eval.call(b,R)
})(R)
},camelCase:function(b){
return b.replace(cb,"ms-").replace(Bb,db)
},nodeName:function(b,c){
return b.nodeName&&b.nodeName.toLowerCase()===c.toLowerCase()
},
each:function(b,f,p){
var d,n=0,q=b.length,e=q===c||l.isFunction(b);
if(p)if(e)for(d in b){
if(!1===f.apply(b[d],p))break
}else for(;
n<q&&!1!==f.apply(b[n++],p);
);
else if(e)for(d in b){
if(!1===f.call(b[d],d,b[d]))break
}else for(;
n<q&&!1!==f.call(b[n],n,b[n++]);
);
return b
},trim:aa&&!aa.call("\ufeff\u00a0")?function(b){
return null==b?"":aa.call(b)
}:function(b){
return null==b?"":(b+"").replace(yb,"")
},makeArray:function(b,c){
var f,d=c||[];
return null!=b&&(f=l.type(b),null==b.length||"string"===f||"function"===
f||"regexp"===f||l.isWindow(b)?p.call(d,b):l.merge(d,b)),d
},inArray:function(b,c,f){
var l;
if(c){
if(Z)return Z.call(c,b,f);
l=c.length;
for(f=f?0>f?Math.max(0,l+f):f:0;
f<l;
f++)if(f in c&&c[f]===b)return f
}return-1
},merge:function(b,f){
var l=f.length,p=b.length,d=0;
if("number"==typeof l)for(;
d<l;
d++)b[p++]=f[d];
else for(;
f[d]!==c;
)b[p++]=f[d++];
return b.length=p,b
},grep:function(b,c,f){
var l,p=[],d=0,n=b.length;
for(f=!!f;
d<n;
d++)l=!!c(b[d],d),f!==l&&p.push(b[d]);
return p
},map:function(b,f,p){
var d,n,
q=[],e=0,g=b.length;
if(b instanceof l||g!==c&&"number"==typeof g&&(0<g&&b[0]&&b[g-1]||0===g||l.isArray(b)))for(;
e<g;
e++)d=f(b[e],e,p),null!=d&&(q[q.length]=d);
else for(n in b)d=f(b[n],n,p),null!=d&&(q[q.length]=d);
return q.concat.apply([],q)
},guid:1,proxy:function(b,f){
var p,d,n;
return"string"==typeof f&&(p=b[f],f=b,b=p),l.isFunction(b)?(d=C.call(arguments,2),n=function(){
return b.apply(f,d.concat(C.call(arguments)))
},n.guid=b.guid=b.guid||l.guid++,n):c
},access:function(b,f,p,d,n,q,e){
var g,C=null==
p,m=0,j=b.length;
if(p&&"object"==typeof p){
for(m in p)l.access(b,f,m,p[m],1,q,d);
n=1
}else if(d!==c){
g=e===c&&l.isFunction(d);
C&&(g?(g=f,f=function(b,R,c){
return g.call(l(b),c)
}):(f.call(b,d),f=null));
if(f)for(;
m<j;
m++)f(b[m],p,g?d.call(b[m],m,f(b[m],p)):d,e);
n=1
}return n?b:C?f.call(b):j?f(b[0],p):q
},now:function(){
return(new Date).getTime()
}
});
l.ready.promise=function(R){
if(!M)if(M=l.Deferred(),"complete"===I.readyState)setTimeout(l.ready,1);
else if(I.addEventListener)I.addEventListener("DOMContentLoaded",
Ba,!1),b.addEventListener("load",l.ready,!1);
else{
I.attachEvent("onreadystatechange",Ba);
b.attachEvent("onload",l.ready);
var c=!1;
try{
c=null==b.frameElement&&I.documentElement
}catch(f){

}c&&c.doScroll&&function Lc(){
if(!l.isReady){
try{
c.doScroll("left")
}catch(b){
return setTimeout(Lc,50)
}l.ready()
}
}()
}return M.promise(R)
};
l.each("Boolean Number String Function Array Date RegExp Object".split(" "),function(b,c){
La["[object "+c+"]"]=c.toLowerCase()
});
v=l(I);
var Ma={

};
l.Callbacks=function(b){
var f;
if("string"==
typeof b){
if(!(f=Ma[b])){
f=b;
var p=Ma[f]={

};
f=(l.each(f.split(pa),function(b,R){
p[R]=!0
}),p)
}
}else f=l.extend({

},b);
b=f;
var d,n,q,e,g,C,m=[],j=!b.once&&[],x=function(c){
d=b.memory&&c;
n=!0;
C=e||0;
e=0;
g=m.length;
for(q=!0;
m&&C<g;
C++)if(!1===m[C].apply(c[0],c[1])&&b.stopOnFalse){
d=!1;
break
}q=!1;
m&&(j?j.length&&x(j.shift()):d?m=[]:v.disable())
},v={
add:function(){
if(m){
var c=m.length;
(function Pc(c){
l.each(c,function(c,f){
var p=l.type(f);
"function"===p&&(!b.unique||!v.has(f))?m.push(f):f&&f.length&&"string"!==
p&&Pc(f)
})
})(arguments);
q?g=m.length:d&&(e=c,x(d))
}return this
},remove:function(){
return m&&l.each(arguments,function(b,c){
for(var R;
-1<(R=l.inArray(c,m,R));
)m.splice(R,1),q&&(R<=g&&g--,R<=C&&C--)
}),this
},has:function(b){
return-1<l.inArray(b,m)
},empty:function(){
return m=[],this
},disable:function(){
return m=j=d=c,this
},disabled:function(){
return!m
},lock:function(){
return j=c,d||v.disable(),this
},locked:function(){
return!j
},fireWith:function(b,c){
return c=c||[],c=[b,c.slice?c.slice():c],m&&(!n||j)&&
(q?j.push(c):x(c)),this
},fire:function(){
return v.fireWith(this,arguments),this
},fired:function(){
return!!n
}
};
return v
};
l.extend({
Deferred:function(b){
var c=[["resolve","done",l.Callbacks("once memory"),"resolved"],["reject","fail",l.Callbacks("once memory"),"rejected"],["notify","progress",l.Callbacks("memory")]],f="pending",p={
state:function(){
return f
},always:function(){
return d.done(arguments).fail(arguments),this
},then:function(){
var b=arguments;
return l.Deferred(function(R){
l.each(c,function(c,
f){
var p=f[0],V=b[c];
d[f[1]](l.isFunction(V)?function(){
var b=V.apply(this,arguments);
b&&l.isFunction(b.promise)?b.promise().done(R.resolve).fail(R.reject).progress(R.notify):R[p+"With"](this===d?R:this,[b])
}:R[p])
});
b=null
}).promise()
},promise:function(b){
return null!=b?l.extend(b,p):p
}
},d={

};
return p.pipe=p.then,l.each(c,function(b,R){
var l=R[2],n=R[3];
p[R[1]]=l.add;
n&&l.add(function(){
f=n
},c[b^1][2].disable,c[2][2].lock);
d[R[0]]=l.fire;
d[R[0]+"With"]=l.fireWith
}),p.promise(d),b&&b.call(d,d),d
},
when:function(b){
var c=0,f=C.call(arguments),p=f.length,d=1!==p||b&&l.isFunction(b.promise)?p:0,n=1===d?b:l.Deferred(),q=function(b,c,R){
return function(f){
c[b]=this;
R[b]=1<arguments.length?C.call(arguments):f;
R===e?n.notifyWith(c,R):--d||n.resolveWith(c,R)
}
},e,g,m;
if(1<p){
e=Array(p);
g=Array(p);
for(m=Array(p);
c<p;
c++)f[c]&&l.isFunction(f[c].promise)?f[c].promise().done(q(c,m,f)).fail(n.reject).progress(q(c,g,e)):--d
}return d||n.resolveWith(m,f),n.promise()
}
});
var Cb=l,Na,ca,Ca,qa,va,Da,fa,ra,Ea,Oa,
ta,eb,Y=I.createElement("div");
Y.setAttribute("className","t");
Y.innerHTML="  <link/><table></table><a href='/a'>a</a><input type='checkbox'/>";
Ca=Y.getElementsByTagName("*");
qa=Y.getElementsByTagName("a")[0];
qa.style.cssText="top:1px;
float:left;
opacity:.5";
if(!Ca||!Ca.length)Na={

};
else{
va=I.createElement("select");
Da=va.appendChild(I.createElement("option"));
fa=Y.getElementsByTagName("input")[0];
ca={
leadingWhitespace:3===Y.firstChild.nodeType,tbody:!Y.getElementsByTagName("tbody").length,htmlSerialize:!!Y.getElementsByTagName("link").length,
style:/top/.test(qa.getAttribute("style")),hrefNormalized:"/a"===qa.getAttribute("href"),opacity:/^0.5/.test(qa.style.opacity),cssFloat:!!qa.style.cssFloat,checkOn:"on"===fa.value,optSelected:Da.selected,getSetAttribute:"t"!==Y.className,enctype:!!I.createElement("form").enctype,html5Clone:"<:nav></:nav>"!==I.createElement("nav").cloneNode(!0).outerHTML,boxModel:"CSS1Compat"===I.compatMode,submitBubbles:!0,changeBubbles:!0,focusinBubbles:!1,deleteExpando:!0,noCloneEvent:!0,inlineBlockNeedsLayout:!1,
shrinkWrapBlocks:!1,reliableMarginRight:!0,boxSizingReliable:!0,pixelPosition:!1
};
fa.checked=!0;
ca.noCloneChecked=fa.cloneNode(!0).checked;
va.disabled=!0;
ca.optDisabled=!Da.disabled;
try{
delete Y.test
}catch(Qb){
ca.deleteExpando=!1
}!Y.addEventListener&&Y.attachEvent&&Y.fireEvent&&(Y.attachEvent("onclick",eb=function(){
ca.noCloneEvent=!1
}),Y.cloneNode(!0).fireEvent("onclick"),Y.detachEvent("onclick",eb));
fa=I.createElement("input");
fa.value="t";
fa.setAttribute("type","radio");
ca.radioValue="t"===fa.value;

fa.setAttribute("checked","checked");
fa.setAttribute("name","t");
Y.appendChild(fa);
ra=I.createDocumentFragment();
ra.appendChild(Y.lastChild);
ca.checkClone=ra.cloneNode(!0).cloneNode(!0).lastChild.checked;
ca.appendChecked=fa.checked;
ra.removeChild(fa);
ra.appendChild(Y);
if(Y.attachEvent)for(Oa in{
submit:!0,change:!0,focusin:!0
})Ea="on"+Oa,(ta=Ea in Y)||(Y.setAttribute(Ea,"return;
"),ta="function"==typeof Y[Ea]),ca[Oa+"Bubbles"]=ta;
Na=(l(function(){
var c,f,l,p,d=I.getElementsByTagName("body")[0];
d&&(c=
I.createElement("div"),c.style.cssText="visibility:hidden;
border:0;
width:0;
height:0;
position:static;
top:0;
margin-top:1px",d.insertBefore(c,d.firstChild),f=I.createElement("div"),c.appendChild(f),f.innerHTML="<table><tr><td></td><td>t</td></tr></table>",l=f.getElementsByTagName("td"),l[0].style.cssText="padding:0;
margin:0;
border:0;
display:none",ta=0===l[0].offsetHeight,l[0].style.display="",l[1].style.display="none",ca.reliableHiddenOffsets=ta&&0===l[0].offsetHeight,f.innerHTML="",f.style.cssText=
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
",ca.boxSizing=4===f.offsetWidth,ca.doesNotIncludeMarginInBodyOffset=1!==d.offsetTop,b.getComputedStyle&&(ca.pixelPosition="1%"!==(b.getComputedStyle(f,null)||{

}).top,ca.boxSizingReliable="4px"===(b.getComputedStyle(f,null)||{
width:"4px"
}).width,p=I.createElement("div"),p.style.cssText=f.style.cssText="padding:0;
margin:0;
border:0;
display:block;
overflow:hidden;
",
p.style.marginRight=p.style.width="0",f.style.width="1px",f.appendChild(p),ca.reliableMarginRight=!parseFloat((b.getComputedStyle(p,null)||{

}).marginRight)),"undefined"!=typeof f.style.zoom&&(f.innerHTML="",f.style.cssText="padding:0;
margin:0;
border:0;
display:block;
overflow:hidden;
width:1px;
padding:1px;
display:inline;
zoom:1",ca.inlineBlockNeedsLayout=3===f.offsetWidth,f.style.display="block",f.style.overflow="visible",f.innerHTML="<div></div>",f.firstChild.style.width="5px",ca.shrinkWrapBlocks=3!==
f.offsetWidth,c.style.zoom=1),d.removeChild(c))
}),ra.removeChild(Y),Ca=qa=va=Da=fa=ra=Y=null,ca)
}Cb.support=Na;
var tb=/(?:\{
[\s\S]*\
}|\[[\s\S]*\])$/,sb=/([A-Z])/g;
l.extend({
cache:{

},deletedIds:[],uuid:0,expando:"jQuery"+(l.fn.jquery+Math.random()).replace(/\D/g,""),noData:{
embed:!0,object:"clsid:D27CDB6E-AE6D-11cf-96B8-444553540000",applet:!0
},hasData:function(b){
return b=b.nodeType?l.cache[b[l.expando]]:b[l.expando],!!b&&!g(b)
},data:function(b,f,p,d){
if(l.acceptData(b)){
var n,q,e=l.expando,g="string"==
typeof f,C=b.nodeType,m=C?l.cache:b,j=C?b[e]:b[e]&&e;
if(j&&m[j]&&(d||m[j].data)||!(g&&p===c)){
j||(C?b[e]=j=l.deletedIds.pop()||l.guid++:j=e);
m[j]||(m[j]={

},C||(m[j].toJSON=l.noop));
if("object"==typeof f||"function"==typeof f)d?m[j]=l.extend(m[j],f):m[j].data=l.extend(m[j].data,f);
return n=m[j],d||(n.data||(n.data={

}),n=n.data),p!==c&&(n[l.camelCase(f)]=p),g?(q=n[f],null==q&&(q=n[l.camelCase(f)])):q=n,q
}
}
},removeData:function(b,c,f){
if(l.acceptData(b)){
var p,d,n,q=b.nodeType,e=q?l.cache:b,C=q?b[l.expando]:
l.expando;
if(e[C]){
if(c&&(p=f?e[C]:e[C].data)){
l.isArray(c)||(c in p?c=[c]:(c=l.camelCase(c),c in p?c=[c]:c=c.split(" ")));
d=0;
for(n=c.length;
d<n;
d++)delete p[c[d]];
if(!(f?g:l.isEmptyObject)(p))return
}if(f||!(delete e[C].data,!g(e[C])))q?l.cleanData([b],!0):l.support.deleteExpando||e!=e.window?delete e[C]:e[C]=null
}
}
},_data:function(b,c,f){
return l.data(b,c,f,!0)
},acceptData:function(b){
var c=b.nodeName&&l.noData[b.nodeName.toLowerCase()];
return!c||!0!==c&&b.getAttribute("classid")===c
}
});
l.fn.extend({
data:function(b,
f){
var p,n,q,e,g,C=this[0],m=0,j=null;
if(b===c){
if(this.length&&(j=l.data(C),1===C.nodeType&&!l._data(C,"parsedAttrs"))){
q=C.attributes;
for(g=q.length;
m<g;
m++)e=q[m].name,e.indexOf("data-")||(e=l.camelCase(e.substring(5)),d(C,e,j[e]));
l._data(C,"parsedAttrs",!0)
}return j
}return"object"==typeof b?this.each(function(){
l.data(this,b)
}):(p=b.split(".",2),p[1]=p[1]?"."+p[1]:"",n=p[1]+"!",l.access(this,function(f){
if(f===c)return j=this.triggerHandler("getData"+n,[p[0]]),j===c&&C&&(j=l.data(C,b),j=d(C,
b,j)),j===c&&p[1]?this.data(p[0]):j;
p[1]=f;
this.each(function(){
var c=l(this);
c.triggerHandler("setData"+n,p);
l.data(this,b,f);
c.triggerHandler("changeData"+n,p)
})
},null,f,1<arguments.length,null,!1))
},removeData:function(b){
return this.each(function(){
l.removeData(this,b)
})
}
});
l.extend({
queue:function(b,c,f){
var p;
if(b)return c=(c||"fx")+"queue",p=l._data(b,c),f&&(!p||l.isArray(f)?p=l._data(b,c,l.makeArray(f)):p.push(f)),p||[]
},dequeue:function(b,c){
c=c||"fx";
var f=l.queue(b,c),p=f.length,d=f.shift(),
n=l._queueHooks(b,c),q=function(){
l.dequeue(b,c)
};
"inprogress"===d&&(d=f.shift(),p--);
d&&("fx"===c&&f.unshift("inprogress"),delete n.stop,d.call(b,q,n));
!p&&n&&n.empty.fire()
},_queueHooks:function(b,c){
var f=c+"queueHooks";
return l._data(b,f)||l._data(b,f,{
empty:l.Callbacks("once memory").add(function(){
l.removeData(b,c+"queue",!0);
l.removeData(b,f,!0)
})
})
}
});
l.fn.extend({
queue:function(b,f){
var p=2;
return"string"!=typeof b&&(f=b,b="fx",p--),arguments.length<p?l.queue(this[0],b):f===c?this:this.each(function(){
var c=
l.queue(this,b,f);
l._queueHooks(this,b);
"fx"===b&&"inprogress"!==c[0]&&l.dequeue(this,b)
})
},dequeue:function(b){
return this.each(function(){
l.dequeue(this,b)
})
},delay:function(b,c){
return b=l.fx?l.fx.speeds[b]||b:b,c=c||"fx",this.queue(c,function(c,f){
var p=setTimeout(c,b);
f.stop=function(){
clearTimeout(p)
}
})
},clearQueue:function(b){
return this.queue(b||"fx",[])
},promise:function(b,f){
var p,d=1,n=l.Deferred(),q=this,e=this.length,g=function(){
--d||n.resolveWith(q,[q])
};
"string"!=typeof b&&(f=b,b=
c);
for(b=b||"fx";
e--;
)(p=l._data(q[e],b+"queueHooks"))&&p.empty&&(d++,p.empty.add(g));
return g(),n.promise(f)
}
});
var la,fb,Pa,Qa=/[\t\r\n]/g,gb=/\r/g,hb=/^(?:button|input)$/i,ib=/^(?:button|input|object|select|textarea)$/i,jb=/^a(?:rea|)$/i,kb=/^(?:autofocus|autoplay|async|checked|controls|defer|disabled|hidden|loop|multiple|open|readonly|required|scoped|selected)$/i,Ra=l.support.getSetAttribute;
l.fn.extend({
attr:function(b,c){
return l.access(this,l.attr,b,c,1<arguments.length)
},removeAttr:function(b){
return this.each(function(){
l.removeAttr(this,
b)
})
},prop:function(b,c){
return l.access(this,l.prop,b,c,1<arguments.length)
},removeProp:function(b){
return b=l.propFix[b]||b,this.each(function(){
try{
this[b]=c,delete this[b]
}catch(f){

}
})
},addClass:function(b){
var c,f,p,d,n,q,e;
if(l.isFunction(b))return this.each(function(c){
l(this).addClass(b.call(this,c,this.className))
});
if(b&&"string"==typeof b){
c=b.split(pa);
f=0;
for(p=this.length;
f<p;
f++)if(d=this[f],1===d.nodeType)if(!d.className&&1===c.length)d.className=b;
else{
n=" "+d.className+" ";
q=0;
for(e=
c.length;
q<e;
q++)0>n.indexOf(" "+c[q]+" ")&&(n+=c[q]+" ");
d.className=l.trim(n)
}
}return this
},removeClass:function(b){
var f,p,d,n,q,e,g;
if(l.isFunction(b))return this.each(function(c){
l(this).removeClass(b.call(this,c,this.className))
});
if(b&&"string"==typeof b||b===c){
f=(b||"").split(pa);
e=0;
for(g=this.length;
e<g;
e++)if(d=this[e],1===d.nodeType&&d.className){
p=(" "+d.className+" ").replace(Qa," ");
n=0;
for(q=f.length;
n<q;
n++)for(;
0<=p.indexOf(" "+f[n]+" ");
)p=p.replace(" "+f[n]+" "," ");
d.className=
b?l.trim(p):""
}
}return this
},toggleClass:function(b,c){
var f=typeof b,p="boolean"==typeof c;
return l.isFunction(b)?this.each(function(f){
l(this).toggleClass(b.call(this,f,this.className,c),c)
}):this.each(function(){
if("string"===f)for(var d,n=0,q=l(this),e=c,g=b.split(pa);
d=g[n++];
)e=p?e:!q.hasClass(d),q[e?"addClass":"removeClass"](d);
else if("undefined"===f||"boolean"===f)this.className&&l._data(this,"__className__",this.className),this.className=this.className||!1===b?"":l._data(this,"__className__")||
""
})
},hasClass:function(b){
b=" "+b+" ";
for(var c=0,f=this.length;
c<f;
c++)if(1===this[c].nodeType&&0<=(" "+this[c].className+" ").replace(Qa," ").indexOf(b))return!0;
return!1
},val:function(b){
var f,p,d,n=this[0];
if(arguments.length)return d=l.isFunction(b),this.each(function(p){
var n,q=l(this);
if(1===this.nodeType&&(d?n=b.call(this,p,q.val()):n=b,null==n?n="":"number"==typeof n?n+="":l.isArray(n)&&(n=l.map(n,function(b){
return null==b?"":b+""
})),f=l.valHooks[this.type]||l.valHooks[this.nodeName.toLowerCase()],
!f||!("set"in f)||f.set(this,n,"value")===c))this.value=n
});
if(n)return f=l.valHooks[n.type]||l.valHooks[n.nodeName.toLowerCase()],f&&"get"in f&&(p=f.get(n,"value"))!==c?p:(p=n.value,"string"==typeof p?p.replace(gb,""):null==p?"":p)
}
});
l.extend({
valHooks:{
option:{
get:function(b){
var c=b.attributes.value;
return!c||c.specified?b.value:b.text
}
},select:{
get:function(b){
var c,f,p=b.selectedIndex,d=[],n=b.options,q="select-one"===b.type;
if(0>p)return null;
b=q?p:0;
for(f=q?p+1:n.length;
b<f;
b++)if(c=n[b],
c.selected&&(l.support.optDisabled?!c.disabled:null===c.getAttribute("disabled"))&&(!c.parentNode.disabled||!l.nodeName(c.parentNode,"optgroup"))){
c=l(c).val();
if(q)return c;
d.push(c)
}return q&&!d.length&&n.length?l(n[p]).val():d
},set:function(b,c){
var f=l.makeArray(c);
return l(b).find("option").each(function(){
this.selected=0<=l.inArray(l(this).val(),f)
}),f.length||(b.selectedIndex=-1),f
}
}
},attrFn:{

},attr:function(b,f,p,d){
var n,q,e=b.nodeType;
if(b&&!(3===e||8===e||2===e)){
if(d&&l.isFunction(l.fn[f]))return l(b)[f](p);

if("undefined"==typeof b.getAttribute)return l.prop(b,f,p);
(d=1!==e||!l.isXMLDoc(b))&&(f=f.toLowerCase(),q=l.attrHooks[f]||(kb.test(f)?fb:la));
if(p!==c){
if(null===p){
l.removeAttr(b,f);
return
}return q&&"set"in q&&d&&(n=q.set(b,p,f))!==c?n:(b.setAttribute(f,p+""),p)
}return q&&"get"in q&&d&&null!==(n=q.get(b,f))?n:(n=b.getAttribute(f),null===n?c:n)
}
},removeAttr:function(b,c){
var f,p,d,n,q=0;
if(c&&1===b.nodeType)for(p=c.split(pa);
q<p.length;
q++)(d=p[q])&&(f=l.propFix[d]||d,n=kb.test(d),n||l.attr(b,d,
""),b.removeAttribute(Ra?d:f),n&&f in b&&(b[f]=!1))
},attrHooks:{
type:{
set:function(b,c){
if(hb.test(b.nodeName)&&b.parentNode)l.error("type property can't be changed");
else if(!l.support.radioValue&&"radio"===c&&l.nodeName(b,"input")){
var f=b.value;
return b.setAttribute("type",c),f&&(b.value=f),c
}
}
},value:{
get:function(b,c){
return la&&l.nodeName(b,"button")?la.get(b,c):c in b?b.value:null
},set:function(b,c,f){
if(la&&l.nodeName(b,"button"))return la.set(b,c,f);
b.value=c
}
}
},propFix:{
tabindex:"tabIndex",
readonly:"readOnly","for":"htmlFor","class":"className",maxlength:"maxLength",cellspacing:"cellSpacing",cellpadding:"cellPadding",rowspan:"rowSpan",colspan:"colSpan",usemap:"useMap",frameborder:"frameBorder",contenteditable:"contentEditable"
},prop:function(b,f,p){
var d,n,q,e=b.nodeType;
if(b&&!(3===e||8===e||2===e))return q=1!==e||!l.isXMLDoc(b),q&&(f=l.propFix[f]||f,n=l.propHooks[f]),p!==c?n&&"set"in n&&(d=n.set(b,p,f))!==c?d:b[f]=p:n&&"get"in n&&null!==(d=n.get(b,f))?d:b[f]
},propHooks:{
tabIndex:{
get:function(b){
var f=
b.getAttributeNode("tabindex");
return f&&f.specified?parseInt(f.value,10):ib.test(b.nodeName)||jb.test(b.nodeName)&&b.href?0:c
}
}
}
});
fb={
get:function(b,f){
var p,d=l.prop(b,f);
return!0===d||"boolean"!=typeof d&&(p=b.getAttributeNode(f))&&!1!==p.nodeValue?f.toLowerCase():c
},set:function(b,c,f){
var p;
return!1===c?l.removeAttr(b,f):(p=l.propFix[f]||f,p in b&&(b[p]=!0),b.setAttribute(f,f.toLowerCase())),f
}
};
Ra||(Pa={
name:!0,id:!0,coords:!0
},la=l.valHooks.button={
get:function(b,f){
var p;
return p=b.getAttributeNode(f),
p&&(Pa[f]?""!==p.value:p.specified)?p.value:c
},set:function(b,c,f){
var p=b.getAttributeNode(f);
return p||(p=I.createAttribute(f),b.setAttributeNode(p)),p.value=c+""
}
},l.each(["width","height"],function(b,c){
l.attrHooks[c]=l.extend(l.attrHooks[c],{
set:function(b,f){
if(""===f)return b.setAttribute(c,"auto"),f
}
})
}),l.attrHooks.contenteditable={
get:la.get,set:function(b,c,f){
""===c&&(c="false");
la.set(b,c,f)
}
});
l.support.hrefNormalized||l.each(["href","src","width","height"],function(b,f){
l.attrHooks[f]=
l.extend(l.attrHooks[f],{
get:function(b){
b=b.getAttribute(f,2);
return null===b?c:b
}
})
});
l.support.style||(l.attrHooks.style={
get:function(b){
return b.style.cssText.toLowerCase()||c
},set:function(b,c){
return b.style.cssText=c+""
}
});
l.support.optSelected||(l.propHooks.selected=l.extend(l.propHooks.selected,{
get:function(b){
b=b.parentNode;
return b&&(b.selectedIndex,b.parentNode&&b.parentNode.selectedIndex),null
}
}));
l.support.enctype||(l.propFix.enctype="encoding");
l.support.checkOn||l.each(["radio",
"checkbox"],function(){
l.valHooks[this]={
get:function(b){
return null===b.getAttribute("value")?"on":b.value
}
}
});
l.each(["radio","checkbox"],function(){
l.valHooks[this]=l.extend(l.valHooks[this],{
set:function(b,c){
if(l.isArray(c))return b.checked=0<=l.inArray(l(b).val(),c)
}
})
});
var Fa=/^(?:textarea|input|select)$/i,lb=/^([^\.]*|)(?:\.(.+)|)$/,mb=/(?:^|\s)hover(\.\S+|)\b/,nb=/^key/,ob=/^(?:mouse|contextmenu)|click/,Sa=/^(?:focusinfocus|focusoutblur)$/,Ta=function(b){
return l.event.special.hover?b:b.replace(mb,
"mouseenter$1 mouseleave$1")
};
l.event={
add:function(b,f,p,d,n){
var q,e,g,C,m,j,x,v,u;
if(!(3===b.nodeType||8===b.nodeType||!f||!p||!(q=l._data(b)))){
p.handler&&(x=p,p=x.handler,n=x.selector);
p.guid||(p.guid=l.guid++);
(g=q.events)||(q.events=g={

});
(e=q.handle)||(q.handle=e=function(b){
return"undefined"!=typeof l&&(!b||l.event.triggered!==b.type)?l.event.dispatch.apply(e.elem,arguments):c
},e.elem=b);
f=l.trim(Ta(f)).split(" ");
for(q=0;
q<f.length;
q++){
C=lb.exec(f[q])||[];
m=C[1];
j=(C[2]||"").split(".").sort();

u=l.event.special[m]||{

};
m=(n?u.delegateType:u.bindType)||m;
u=l.event.special[m]||{

};
C=l.extend({
type:m,origType:C[1],data:d,handler:p,guid:p.guid,selector:n,needsContext:n&&l.expr.match.needsContext.test(n),namespace:j.join(".")
},x);
v=g[m];
if(!v&&(v=g[m]=[],v.delegateCount=0,!u.setup||!1===u.setup.call(b,d,j,e)))b.addEventListener?b.addEventListener(m,e,!1):b.attachEvent&&b.attachEvent("on"+m,e);
u.add&&(u.add.call(b,C),C.handler.guid||(C.handler.guid=p.guid));
n?v.splice(v.delegateCount++,0,C):v.push(C);

l.event.global[m]=!0
}b=null
}
},global:{

},remove:function(b,c,f,p,d){
var n,q,e,g,C,m,j,x,v,u,Z=l.hasData(b)&&l._data(b);
if(Z&&(j=Z.events)){
c=l.trim(Ta(c||"")).split(" ");
for(n=0;
n<c.length;
n++)if(q=lb.exec(c[n])||[],e=g=q[1],q=q[2],e){
x=l.event.special[e]||{

};
e=(p?x.delegateType:x.bindType)||e;
v=j[e]||[];
C=v.length;
q=q?RegExp("(^|\\.)"+q.split(".").sort().join("\\.(?:.*\\.|)")+"(\\.|$)"):null;
for(m=0;
m<v.length;
m++)u=v[m],(d||g===u.origType)&&(!f||f.guid===u.guid)&&(!q||q.test(u.namespace))&&(!p||
p===u.selector||"**"===p&&u.selector)&&(v.splice(m--,1),u.selector&&v.delegateCount--,x.remove&&x.remove.call(b,u));
0===v.length&&C!==v.length&&((!x.teardown||!1===x.teardown.call(b,q,Z.handle))&&l.removeEvent(b,e,Z.handle),delete j[e])
}else for(e in j)l.event.remove(b,e+c[n],f,p,!0);
l.isEmptyObject(j)&&(delete Z.handle,l.removeData(b,"events",!0))
}
},customEvent:{
getData:!0,setData:!0,changeData:!0
},trigger:function(f,p,d,n){
if(!d||3!==d.nodeType&&8!==d.nodeType){
var q,e,g,C,m,j,x,v=f.type||f;
C=[];

if(!Sa.test(v+l.event.triggered)&&(0<=v.indexOf("!")&&(v=v.slice(0,-1),q=!0),0<=v.indexOf(".")&&(C=v.split("."),v=C.shift(),C.sort()),d&&!l.event.customEvent[v]||l.event.global[v]))if(f="object"==typeof f?f[l.expando]?f:new l.Event(v,f):new l.Event(v),f.type=v,f.isTrigger=!0,f.exclusive=q,f.namespace=C.join("."),f.namespace_re=f.namespace?RegExp("(^|\\.)"+C.join("\\.(?:.*\\.|)")+"(\\.|$)"):null,C=0>v.indexOf(":")?"on"+v:"",d){
if(f.result=c,f.target||(f.target=d),p=null!=p?l.makeArray(p):[],p.unshift(f),
m=l.event.special[v]||{

},!(m.trigger&&!1===m.trigger.apply(d,p))){
x=[[d,m.bindType||v]];
if(!n&&!m.noBubble&&!l.isWindow(d)){
e=m.delegateType||v;
q=Sa.test(e+v)?d:d.parentNode;
for(g=d;
q;
q=q.parentNode)x.push([q,e]),g=q;
g===(d.ownerDocument||I)&&x.push([g.defaultView||g.parentWindow||b,e])
}for(e=0;
e<x.length&&!f.isPropagationStopped();
e++)q=x[e][0],f.type=x[e][1],(j=(l._data(q,"events")||{

})[f.type]&&l._data(q,"handle"))&&j.apply(q,p),(j=C&&q[C])&&l.acceptData(q)&&j.apply&&!1===j.apply(q,p)&&f.preventDefault();

return f.type=v,!n&&!f.isDefaultPrevented()&&(!m._default||!1===m._default.apply(d.ownerDocument,p))&&("click"!==v||!l.nodeName(d,"a"))&&l.acceptData(d)&&C&&d[v]&&("focus"!==v&&"blur"!==v||0!==f.target.offsetWidth)&&!l.isWindow(d)&&(g=d[C],g&&(d[C]=null),l.event.triggered=v,d[v](),l.event.triggered=c,g&&(d[C]=g)),f.result
}
}else for(e in d=l.cache,d)d[e].events&&d[e].events[v]&&l.event.trigger(f,p,d[e].handle.elem,!0)
}
},dispatch:function(f){
f=l.event.fix(f||b.event);
var p,d,n,q,e,g,m=(l._data(this,
"events")||{

})[f.type]||[],j=m.delegateCount,v=C.call(arguments),x=!f.exclusive&&!f.namespace,u=l.event.special[f.type]||{

},Z=[];
v[0]=f;
f.delegateTarget=this;
if(!(u.preDispatch&&!1===u.preDispatch.call(this,f))){
if(j&&(!f.button||"click"!==f.type))for(d=f.target;
d!=this;
d=d.parentNode||this)if(!0!==d.disabled||"click"!==f.type){
q={

};
e=[];
for(p=0;
p<j;
p++)n=m[p],g=n.selector,q[g]===c&&(q[g]=n.needsContext?0<=l(g,this).index(d):l.find(g,this,null,[d]).length),q[g]&&e.push(n);
e.length&&Z.push({
elem:d,
matches:e
})
}m.length>j&&Z.push({
elem:this,matches:m.slice(j)
});
for(p=0;
p<Z.length&&!f.isPropagationStopped();
p++){
q=Z[p];
f.currentTarget=q.elem;
for(d=0;
d<q.matches.length&&!f.isImmediatePropagationStopped();
d++)if(n=q.matches[d],x||!f.namespace&&!n.namespace||f.namespace_re&&f.namespace_re.test(n.namespace))f.data=n.data,f.handleObj=n,n=((l.event.special[n.origType]||{

}).handle||n.handler).apply(q.elem,v),n!==c&&(f.result=n,!1===n&&(f.preventDefault(),f.stopPropagation()))
}return u.postDispatch&&
u.postDispatch.call(this,f),f.result
}
},props:"attrChange attrName relatedNode srcElement altKey bubbles cancelable ctrlKey currentTarget eventPhase metaKey relatedTarget shiftKey target timeStamp view which".split(" "),fixHooks:{

},keyHooks:{
props:["char","charCode","key","keyCode"],filter:function(b,c){
return null==b.which&&(b.which=null!=c.charCode?c.charCode:c.keyCode),b
}
},mouseHooks:{
props:"button buttons clientX clientY fromElement offsetX offsetY pageX pageY screenX screenY toElement".split(" "),
filter:function(b,f){
var p,d,l,n=f.button,q=f.fromElement;
return null==b.pageX&&null!=f.clientX&&(p=b.target.ownerDocument||I,d=p.documentElement,l=p.body,b.pageX=f.clientX+(d&&d.scrollLeft||l&&l.scrollLeft||0)-(d&&d.clientLeft||l&&l.clientLeft||0),b.pageY=f.clientY+(d&&d.scrollTop||l&&l.scrollTop||0)-(d&&d.clientTop||l&&l.clientTop||0)),!b.relatedTarget&&q&&(b.relatedTarget=q===b.target?f.toElement:q),!b.which&&n!==c&&(b.which=n&1?1:n&2?3:n&4?2:0),b
}
},fix:function(b){
if(b[l.expando])return b;
var c,
f,p=b,d=l.event.fixHooks[b.type]||{

},n=d.props?this.props.concat(d.props):this.props;
b=l.Event(p);
for(c=n.length;
c;
)f=n[--c],b[f]=p[f];
return b.target||(b.target=p.srcElement||I),3===b.target.nodeType&&(b.target=b.target.parentNode),b.metaKey=!!b.metaKey,d.filter?d.filter(b,p):b
},special:{
load:{
noBubble:!0
},focus:{
delegateType:"focusin"
},blur:{
delegateType:"focusout"
},beforeunload:{
setup:function(b,c,f){
l.isWindow(this)&&(this.onbeforeunload=f)
},teardown:function(b,c){
this.onbeforeunload===c&&(this.onbeforeunload=
null)
}
}
},simulate:function(b,c,f,p){
b=l.extend(new l.Event,f,{
type:b,isSimulated:!0,originalEvent:{

}
});
p?l.event.trigger(b,null,c):l.event.dispatch.call(c,b);
b.isDefaultPrevented()&&f.preventDefault()
}
};
l.event.handle=l.event.dispatch;
l.removeEvent=I.removeEventListener?function(b,c,f){
b.removeEventListener&&b.removeEventListener(c,f,!1)
}:function(b,c,f){
c="on"+c;
b.detachEvent&&("undefined"==typeof b[c]&&(b[c]=null),b.detachEvent(c,f))
};
l.Event=function(b,c){
if(this instanceof l.Event)b&&b.type?(this.originalEvent=
b,this.type=b.type,this.isDefaultPrevented=b.defaultPrevented||!1===b.returnValue||b.getPreventDefault&&b.getPreventDefault()?j:e):this.type=b,c&&l.extend(this,c),this.timeStamp=b&&b.timeStamp||l.now(),this[l.expando]=!0;
else return new l.Event(b,c)
};
l.Event.prototype={
preventDefault:function(){
this.isDefaultPrevented=j;
var b=this.originalEvent;
b&&(b.preventDefault?b.preventDefault():b.returnValue=!1)
},stopPropagation:function(){
this.isPropagationStopped=j;
var b=this.originalEvent;
b&&(b.stopPropagation&&
b.stopPropagation(),b.cancelBubble=!0)
},stopImmediatePropagation:function(){
this.isImmediatePropagationStopped=j;
this.stopPropagation()
},isDefaultPrevented:e,isPropagationStopped:e,isImmediatePropagationStopped:e
};
l.each({
mouseenter:"mouseover",mouseleave:"mouseout"
},function(b,c){
l.event.special[b]={
delegateType:c,bindType:c,handle:function(b){
var f,p=b.relatedTarget,d=b.handleObj;
if(!p||p!==this&&!l.contains(this,p))b.type=d.origType,f=d.handler.apply(this,arguments),b.type=c;
return f
}
}
});
l.support.submitBubbles||
(l.event.special.submit={
setup:function(){
if(l.nodeName(this,"form"))return!1;
l.event.add(this,"click._submit keypress._submit",function(b){
b=b.target;
(b=l.nodeName(b,"input")||l.nodeName(b,"button")?b.form:c)&&!l._data(b,"_submit_attached")&&(l.event.add(b,"submit._submit",function(b){
b._submit_bubble=!0
}),l._data(b,"_submit_attached",!0))
})
},postDispatch:function(b){
b._submit_bubble&&(delete b._submit_bubble,this.parentNode&&!b.isTrigger&&l.event.simulate("submit",this.parentNode,b,!0))
},teardown:function(){
if(l.nodeName(this,
"form"))return!1;
l.event.remove(this,"._submit")
}
});
l.support.changeBubbles||(l.event.special.change={
setup:function(){
if(Fa.test(this.nodeName)){
if("checkbox"===this.type||"radio"===this.type)l.event.add(this,"propertychange._change",function(b){
"checked"===b.originalEvent.propertyName&&(this._just_changed=!0)
}),l.event.add(this,"click._change",function(b){
this._just_changed&&!b.isTrigger&&(this._just_changed=!1);
l.event.simulate("change",this,b,!0)
});
return!1
}l.event.add(this,"beforeactivate._change",
function(b){
b=b.target;
Fa.test(b.nodeName)&&!l._data(b,"_change_attached")&&(l.event.add(b,"change._change",function(b){
this.parentNode&&!b.isSimulated&&!b.isTrigger&&l.event.simulate("change",this.parentNode,b,!0)
}),l._data(b,"_change_attached",!0))
})
},handle:function(b){
var c=b.target;
if(this!==c||b.isSimulated||b.isTrigger||"radio"!==c.type&&"checkbox"!==c.type)return b.handleObj.handler.apply(this,arguments)
},teardown:function(){
return l.event.remove(this,"._change"),!Fa.test(this.nodeName)
}
});

l.support.focusinBubbles||l.each({
focus:"focusin",blur:"focusout"
},function(b,c){
var f=0,p=function(b){
l.event.simulate(c,b.target,l.event.fix(b),!0)
};
l.event.special[c]={
setup:function(){
0===f++&&I.addEventListener(b,p,!0)
},teardown:function(){
0===--f&&I.removeEventListener(b,p,!0)
}
}
});
l.fn.extend({
on:function(b,f,p,d,n){
var q,g;
if("object"==typeof b){
"string"!=typeof f&&(p=p||f,f=c);
for(g in b)this.on(g,f,p,b[g],n);
return this
}null==p&&null==d?(d=f,p=f=c):null==d&&("string"==typeof f?(d=p,p=c):
(d=p,p=f,f=c));
if(!1===d)d=e;
else if(!d)return this;
return 1===n&&(q=d,d=function(b){
return l().off(b),q.apply(this,arguments)
},d.guid=q.guid||(q.guid=l.guid++)),this.each(function(){
l.event.add(this,b,d,p,f)
})
},one:function(b,c,f,p){
return this.on(b,c,f,p,1)
},off:function(b,f,p){
var d,n;
if(b&&b.preventDefault&&b.handleObj)return d=b.handleObj,l(b.delegateTarget).off(d.namespace?d.origType+"."+d.namespace:d.origType,d.selector,d.handler),this;
if("object"==typeof b){
for(n in b)this.off(n,f,b[n]);
return this
}if(!1===
f||"function"==typeof f)p=f,f=c;
return!1===p&&(p=e),this.each(function(){
l.event.remove(this,b,p,f)
})
},bind:function(b,c,f){
return this.on(b,null,c,f)
},unbind:function(b,c){
return this.off(b,null,c)
},live:function(b,c,f){
return l(this.context).on(b,this.selector,c,f),this
},die:function(b,c){
return l(this.context).off(b,this.selector||"**",c),this
},delegate:function(b,c,f,p){
return this.on(c,b,f,p)
},undelegate:function(b,c,f){
return 1===arguments.length?this.off(b,"**"):this.off(c,b||"**",f)
},trigger:function(b,
c){
return this.each(function(){
l.event.trigger(b,c,this)
})
},triggerHandler:function(b,c){
if(this[0])return l.event.trigger(b,c,this[0],!0)
},toggle:function(b){
var c=arguments,f=b.guid||l.guid++,p=0,d=function(f){
var d=(l._data(this,"lastToggle"+b.guid)||0)%p;
return l._data(this,"lastToggle"+b.guid,d+1),f.preventDefault(),c[d].apply(this,arguments)||!1
};
for(d.guid=f;
p<c.length;
)c[p++].guid=f;
return this.click(d)
},hover:function(b,c){
return this.mouseenter(b).mouseleave(c||b)
}
});
l.each("blur focus focusin focusout load resize scroll unload click dblclick mousedown mouseup mousemove mouseover mouseout mouseenter mouseleave change select submit keydown keypress keyup error contextmenu".split(" "),
function(b,c){
l.fn[c]=function(b,f){
return null==f&&(f=b,b=null),0<arguments.length?this.on(c,null,b,f):this.trigger(c)
};
nb.test(c)&&(l.event.fixHooks[c]=l.event.keyHooks);
ob.test(c)&&(l.event.fixHooks[c]=l.event.mouseHooks)
});
var pb=b,W=function(b,c,f,p){
f=f||[];
c=c||ma;
var d,l,n,q,e=c.nodeType;
if(!b||"string"!=typeof b)return f;
if(1!==e&&9!==e)return[];
n=Db(c);
if(!n&&!p&&(d=Qc.exec(b)))if(q=d[1])if(9===e){
l=c.getElementById(q);
if(!l||!l.parentNode)return f;
if(l.id===q)return f.push(l),f
}else{
if(c.ownerDocument&&
(l=c.ownerDocument.getElementById(q))&&lc(c,l)&&l.id===q)return f.push(l),f
}else{
if(d[2])return Ua.apply(f,Va.call(c.getElementsByTagName(b),0)),f;
if((q=d[3])&&mc&&c.getElementsByClassName)return Ua.apply(f,Va.call(c.getElementsByClassName(q),0)),f
}return Rb(b.replace(Eb,"$1"),c,f,p,n)
},ua=function(b){
return function(c){
return"input"===c.nodeName.toLowerCase()&&c.type===b
}
},Wa=function(b){
return function(c){
var f=c.nodeName.toLowerCase();
return("input"===f||"button"===f)&&c.type===b
}
},oa=function(b){
return na(function(c){
return c=
+c,na(function(f,p){
for(var d,l=b([],f.length,c),n=l.length;
n--;
)f[d=l[n]]&&(f[d]=!(p[d]=f[d]))
})
})
},wa=function(b,c,f){
if(b===c)return f;
for(b=b.nextSibling;
b;
){
if(b===c)return-1;
b=b.nextSibling
}return 1
},xa=function(b,c){
var f,p,d,l,n,q,e;
if(n=nc[ea][b])return c?0:n.slice(0);
n=b;
q=[];
for(e=ba.preFilter;
n;
){
if(!f||(p=Rc.exec(n)))p&&(n=n.slice(p[0].length)),q.push(d=[]);
f=!1;
if(p=Sc.exec(n))d.push(f=new oc(p.shift())),n=n.slice(f.length),f.type=p[0].replace(Eb," ");
for(l in ba.filter)(p=Fb[l].exec(n))&&
(!e[l]||(p=e[l](p,ma,!0)))&&(d.push(f=new oc(p.shift())),n=n.slice(f.length),f.type=l,f.matches=p);
if(!f)break
}return c?n.length:n?W.error(b):nc(b,q).slice(0)
},Tb=function(b,c,f){
var p=c.dir,d=f&&"parentNode"===c.dir,l=Tc++;
return c.first?function(c,f,l){
for(;
c=c[p];
)if(d||1===c.nodeType)return b(c,f,l)
}:function(c,f,n){
if(n)for(;
c=c[p];
){
if((d||1===c.nodeType)&&b(c,f,n))return c
}else for(var q,e=qb+" "+l+" ",g=e+Sb;
c=c[p];
)if(d||1===c.nodeType){
if((q=c[ea])===g)return c.sizset;
if("string"==typeof q&&
0===q.indexOf(e)){
if(c.sizset)return c
}else{
c[ea]=g;
if(b(c,f,n))return c.sizset=!0,c;
c.sizset=!1
}
}
}
},Ub=function(b){
return 1<b.length?function(c,f,p){
for(var d=b.length;
d--;
)if(!b[d](c,f,p))return!1;
return!0
}:b[0]
},Gb=function(b,c,f,p,d){
for(var l,n=[],q=0,e=b.length,g=null!=c;
q<e;
q++)if(l=b[q])if(!f||f(l,p,d))n.push(l),g&&c.push(q);
return n
},Vb=function(b,c,f,p,d,l){
return p&&!p[ea]&&(p=Vb(p)),d&&!d[ea]&&(d=Vb(d,l)),na(function(l,n,q,e){
if(!l||!d){
var g,C,m=[],j=[],v=n.length;
if(!(C=l)){
C=c||"*";

var x=q.nodeType?[q]:q,u=[];
g=0;
for(var Z=x.length;
g<Z;
g++)W(C,x[g],u,l);
C=u
}x=b&&(l||!c)?Gb(C,m,b,q,e):C;
u=f?d||(l?b:v||p)?[]:n:x;
f&&f(x,u,q,e);
if(p){
C=Gb(u,j);
p(C,[],q,e);
for(q=C.length;
q--;
)if(g=C[q])u[j[q]]=!(x[j[q]]=g)
}if(l)for(q=b&&u.length;
q--;
){
if(g=u[q])l[m[q]]=!(n[m[q]]=g)
}else u=Gb(u===n?u.splice(v,u.length):u),d?d(null,n,u,e):Ua.apply(n,u)
}
})
},Wb=function(b){
var c,f,p,d=b.length,l=ba.relative[b[0].type];
f=l||ba.relative[" "];
for(var n=l?1:0,q=Tb(function(b){
return b===c
},f,!0),e=Tb(function(b){
return-1<
pc.call(c,b)
},f,!0),g=[function(b,f,p){
return!l&&(p||f!==Hb)||((c=f).nodeType?q(b,f,p):e(b,f,p))
}];
n<d;
n++)if(f=ba.relative[b[n].type])g=[Tb(Ub(g),f)];
else{
f=ba.filter[b[n].type].apply(null,b[n].matches);
if(f[ea]){
for(p=++n;
p<d&&!ba.relative[b[p].type];
p++);
return Vb(1<n&&Ub(g),1<n&&b.slice(0,n-1).join("").replace(Eb,"$1"),f,n<p&&Wb(b.slice(n,p)),p<d&&Wb(b=b.slice(p)),p<d&&b.join(""))
}g.push(f)
}return Ub(g)
},Rb=function(b,c,f,p,d){
var l,n,q,e,g=xa(b);
if(!p&&1===g.length){
n=g[0]=g[0].slice(0);
if(2<
n.length&&"ID"===(q=n[0]).type&&9===c.nodeType&&!d&&ba.relative[n[1].type]){
c=ba.find.ID(q.matches[0].replace(Ga,""),c,d)[0];
if(!c)return f;
b=b.slice(n.shift().length)
}for(l=Fb.POS.test(b)?-1:n.length-1;
0<=l;
l--){
q=n[l];
if(ba.relative[e=q.type])break;
if(e=ba.find[e])if(p=e(q.matches[0].replace(Ga,""),Xb.test(n[0].type)&&c.parentNode||c,d)){
n.splice(l,1);
b=p.length&&n.join("");
if(!b)return Ua.apply(f,Va.call(p,0)),f;
break
}
}
}return Yb(b,g)(p,c,d,f,Xb.test(b)),f
},qc=function(){

},Sb,Zb,ba,Ib,Db,lc,Yb,
$b,rb,Hb,rc=!0,ea=("sizcache"+Math.random()).replace(".",""),oc=String,ma=pb.document,ja=ma.documentElement,qb=0,Tc=0,Uc=[].pop,Ua=[].push,Va=[].slice,pc=[].indexOf||function(b){
for(var c=0,f=this.length;
c<f;
c++)if(this[c]===b)return c;
return-1
},na=function(b,c){
return b[ea]=null==c||c,b
},ac=function(){
var b={

},c=[];
return na(function(f,p){
return c.push(f)>ba.cacheLength&&delete b[c.shift()],b[f]=p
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
}catch(f){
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
b.id=ea+0;
b.innerHTML="<a name='"+ea+"'></a><div name='"+ea+"'></div>";
ja.insertBefore(b,ja.firstChild);
var c=ma.getElementsByName&&
ma.getElementsByName(ea).length===2+ma.getElementsByName(ea+0).length;
return Zb=!ma.getElementById(ea),ja.removeChild(b),c
});
try{
Va.call(ja.childNodes,0)[0].nodeType
}catch(Jd){
Va=function(b){
for(var c,f=[];
c=this[b];
b++)f.push(c);
return f
}
}W.matches=function(b,c){
return W(b,null,null,c)
};
W.matchesSelector=function(b,c){
return 0<W(c,null,null,[b]).length
};
Ib=W.getText=function(b){
var c,f="",p=0;
if(c=b.nodeType)if(1===c||9===c||11===c){
if("string"==typeof b.textContent)return b.textContent;
for(b=b.firstChild;
b;
b=
b.nextSibling)f+=Ib(b)
}else{
if(3===c||4===c)return b.nodeValue
}else for(;
c=b[p];
p++)f+=Ib(c);
return f
};
Db=W.isXML=function(b){
return(b=b&&(b.ownerDocument||b).documentElement)?"HTML"!==b.nodeName:!1
};
lc=W.contains=ja.contains?function(b,c){
var f=9===b.nodeType?b.documentElement:b,p=c&&c.parentNode;
return b===p||!(!p||!(1===p.nodeType&&f.contains&&f.contains(p)))
}:ja.compareDocumentPosition?function(b,c){
return c&&!!(b.compareDocumentPosition(c)&16)
}:function(b,c){
for(;
c=c.parentNode;
)if(c===b)return!0;

return!1
};
W.attr=function(b,c){
var f,p=Db(b);
return p||(c=c.toLowerCase()),(f=ba.attrHandle[c])?f(b):p||$c?b.getAttribute(c):(f=b.getAttributeNode(c),f?"boolean"==typeof b[c]?b[c]?c:null:f.specified?f.value:null:null)
};
ba=W.selectors={
cacheLength:50,createPseudo:na,match:Fb,attrHandle:Zc?{

}:{
href:function(b){
return b.getAttribute("href",2)
},type:function(b){
return b.getAttribute("type")
}
},find:{
ID:Zb?function(b,c,f){
if("undefined"!==typeof c.getElementById&&!f)return(b=c.getElementById(b))&&b.parentNode?
[b]:[]
}:function(b,c,f){
if("undefined"!==typeof c.getElementById&&!f)return(c=c.getElementById(b))?c.id===b||"undefined"!==typeof c.getAttributeNode&&c.getAttributeNode("id").value===b?[c]:void 0:[]
},TAG:Yc?function(b,c){
if("undefined"!==typeof c.getElementsByTagName)return c.getElementsByTagName(b)
}:function(b,c){
var f=c.getElementsByTagName(b);
if("*"===b){
for(var p,d=[],l=0;
p=f[l];
l++)1===p.nodeType&&d.push(p);
return d
}return f
},NAME:ad&&function(b,c){
if("undefined"!==typeof c.getElementsByName)return c.getElementsByName(name)
},
CLASS:mc&&function(b,c,f){
if("undefined"!==typeof c.getElementsByClassName&&!f)return c.getElementsByClassName(b)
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
return b[1]=b[1].toLowerCase(),"nth"===b[1]?(b[2]||W.error(b[0]),b[3]=+(b[3]?b[4]+(b[5]||1):
2*("even"===b[2]||"odd"===b[2])),b[4]=+(b[6]+b[7]||"odd"===b[2])):b[2]&&W.error(b[0]),b
},PSEUDO:function(b){
var c,f;
if(Fb.CHILD.test(b[0]))return null;
if(b[3])b[2]=b[3];
else if(c=b[4])Vc.test(c)&&(f=xa(c,!0))&&(f=c.indexOf(")",c.length-f)-c.length)&&(c=c.slice(0,f),b[0]=b[0].slice(0,f)),b[2]=c;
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
var c=sc[ea][b];
return c||(c=sc(b,RegExp("(^|[\\x20\\t\\r\\n\\f])"+b+"([\\x20\\t\\r\\n\\f]|$)"))),function(b){
return c.test(b.className||"undefined"!==typeof b.getAttribute&&b.getAttribute("class")||"")
}
},ATTR:function(b,c,f){
return function(p){
p=W.attr(p,b);
return null==p?"!="===c:c?(p+="","="===
c?p===f:"!="===c?p!==f:"^="===c?f&&0===p.indexOf(f):"*="===c?f&&-1<p.indexOf(f):"$="===c?f&&p.substr(p.length-f.length)===f:"~="===c?-1<(" "+p+" ").indexOf(f):"|="===c?p===f||p.substr(0,f.length+1)===f+"-":!1):!0
}
},CHILD:function(b,c,f,p){
return"nth"===b?function(b){
var c,d;
c=b.parentNode;
if(1===f&&0===p)return!0;
if(c){
d=0;
for(c=c.firstChild;
c&&!(1===c.nodeType&&(d++,b===c));
c=c.nextSibling);

}return d-=p,d===f||0===d%f&&0<=d/f
}:function(c){
var f=c;
switch(b){
case "only":case "first":for(;
f=f.previousSibling;
)if(1===
f.nodeType)return!1;
if("first"===b)return!0;
f=c;
case "last":for(;
f=f.nextSibling;
)if(1===f.nodeType)return!1;
return!0
}
}
},PSEUDO:function(b,c){
var f,p=ba.pseudos[b]||ba.setFilters[b.toLowerCase()]||W.error("unsupported pseudo: "+b);
return p[ea]?p(c):1<p.length?(f=[b,b,"",c],ba.setFilters.hasOwnProperty(b.toLowerCase())?na(function(b,f){
for(var d,l=p(b,c),n=l.length;
n--;
)d=pc.call(b,l[n]),b[d]=!(f[d]=l[n])
}):function(b){
return p(b,0,f)
}):p
}
},pseudos:{
not:na(function(b){
var c=[],f=[],p=Yb(b.replace(Eb,
"$1"));
return p[ea]?na(function(b,c,f,d){
d=p(b,null,d,[]);
for(var l=b.length;
l--;
)if(f=d[l])b[l]=!(c[l]=f)
}):function(b,d,l){
return c[0]=b,p(c,null,l,f),!f.pop()
}
}),has:na(function(b){
return function(c){
return 0<W(b,c).length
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
return!ba.pseudos.empty(b)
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
var c,f;
return"input"===b.nodeName.toLowerCase()&&"text"===(c=b.type)&&(null==(f=b.getAttribute("type"))||f.toLowerCase()===c)
},radio:ua("radio"),checkbox:ua("checkbox"),
file:ua("file"),password:ua("password"),image:ua("image"),submit:Wa("submit"),reset:Wa("reset"),button:function(b){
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
c,f){
return[0>f?f+c:f]
}),even:oa(function(b,c){
for(var f=0;
f<c;
f+=2)b.push(f);
return b
}),odd:oa(function(b,c){
for(var f=1;
f<c;
f+=2)b.push(f);
return b
}),lt:oa(function(b,c,f){
for(c=0>f?f+c:f;
0<=--c;
)b.push(c);
return b
}),gt:oa(function(b,c,f){
for(f=0>f?f+c:f;
++f<c;
)b.push(f);
return b
})
}
};
$b=ja.compareDocumentPosition?function(b,c){
return b===c?(rb=!0,0):(!b.compareDocumentPosition||!c.compareDocumentPosition?b.compareDocumentPosition:b.compareDocumentPosition(c)&4)?-1:1
}:function(b,c){
if(b===c)return rb=
!0,0;
if(b.sourceIndex&&c.sourceIndex)return b.sourceIndex-c.sourceIndex;
var f,p,d=[],l=[];
f=b.parentNode;
p=c.parentNode;
var n=f;
if(f===p)return wa(b,c);
if(!f)return-1;
if(!p)return 1;
for(;
n;
)d.unshift(n),n=n.parentNode;
for(n=p;
n;
)l.unshift(n),n=n.parentNode;
f=d.length;
p=l.length;
for(n=0;
n<f&&n<p;
n++)if(d[n]!==l[n])return wa(d[n],l[n]);
return n===f?wa(b,l[n],-1):wa(d[n],c,1)
};
[0,0].sort($b);
rc=!rb;
W.uniqueSort=function(b){
var c,f=1;
rb=rc;
b.sort($b);
if(rb)for(;
c=b[f];
f++)c===b[f-1]&&b.splice(f--,1);

return b
};
W.error=function(b){
throw Error("Syntax error, unrecognized expression: "+b);

};
Yb=W.compile=function(b,c){
var f,p=[],d=[],l=tc[ea][b];
if(!l){
c||(c=xa(b));
for(f=c.length;
f--;
)l=Wb(c[f]),l[ea]?p.push(l):d.push(l);
var n=0<p.length,q=0<d.length,e=function(b,c,f,l,g){
var C,m,j=[],R=0,v="0",x=b&&[],u=null!=g,Z=Hb,P=b||q&&ba.find.TAG("*",g&&c.parentNode||c),s=qb+=null==Z?1:Math.E;
for(u&&(Hb=c!==ma&&c,Sb=e.el);
null!=(g=P[v]);
v++){
if(q&&g){
for(C=0;
m=d[C];
C++)if(m(g,c,f)){
l.push(g);
break
}u&&(qb=s,
Sb=++e.el)
}n&&((g=!m&&g)&&R--,b&&x.push(g))
}R+=v;
if(n&&v!==R){
for(C=0;
m=p[C];
C++)m(x,j,c,f);
if(b){
if(0<R)for(;
v--;
)!x[v]&&!j[v]&&(j[v]=Uc.call(l));
j=Gb(j)
}Ua.apply(l,j);
u&&!b&&0<j.length&&1<R+p.length&&W.uniqueSort(l)
}return u&&(qb=s,Hb=Z),x
};
f=(e.el=0,n?na(e):e);
l=tc(b,f)
}return l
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
Rb=function(b,c,f,p,d){
if(!p&&!d&&(!sa||!sa.test(b))){
var l,n,q=!0,e=ea;
n=c;
l=9===c.nodeType&&b;
if(1===c.nodeType&&"object"!==c.nodeName.toLowerCase()){
l=xa(b);
(q=c.getAttribute("id"))?e=q.replace(cd,"\\$&"):c.setAttribute("id",e);
e="[id='"+e+"'] ";
for(n=l.length;
n--;
)l[n]=e+l[n].join("");
n=Xb.test(b)&&c.parentNode||c;
l=l.join(",")
}if(l)try{
return Ua.apply(f,Va.call(n.querySelectorAll(l),0)),f
}catch(g){

}finally{
q||c.removeAttribute("id")
}
}return bd(b,
c,f,p,d)
};
Kb&&(ya(function(b){
vc=Kb.call(b,"div");
try{
Kb.call(b,"[test!='']:sizzle"),Jb.push("!=",bc)
}catch(c){

}
}),Jb=RegExp(Jb.join("|")),W.matchesSelector=function(b,c){
c=c.replace(dd,"='$1']");
if(!Db(b)&&!Jb.test(c)&&(!sa||!sa.test(c)))try{
var f=Kb.call(b,c);
if(f||vc||b.document&&11!==b.document.nodeType)return f
}catch(p){

}return 0<W(c,null,null,[b]).length
})
}ba.pseudos.nth=ba.pseudos.eq;
ba.filters=qc.prototype=ba.pseudos;
ba.setFilters=new qc;
W.attr=l.attr;
l.find=W;
l.expr=W.selectors;
l.expr[":"]=
l.expr.pseudos;
l.unique=W.uniqueSort;
l.text=W.getText;
l.isXMLDoc=W.isXML;
l.contains=W.contains;
var ed=/Until$/,fd=/^(?:parents|prev(?:Until|All))/,Mc=/^.[^:#\[\.,]*$/,wc=l.expr.match.needsContext,gd={
children:!0,contents:!0,next:!0,prev:!0
};
l.fn.extend({
find:function(b){
var c,f,p,d,n,q,e=this;
if("string"!=typeof b)return l(b).filter(function(){
c=0;
for(f=e.length;
c<f;
c++)if(l.contains(e[c],this))return!0
});
q=this.pushStack("","find",b);
c=0;
for(f=this.length;
c<f;
c++)if(p=q.length,l.find(b,this[c],q),
0<c)for(d=p;
d<q.length;
d++)for(n=0;
n<p;
n++)if(q[n]===q[d]){
q.splice(d--,1);
break
}return q
},has:function(b){
var c,f=l(b,this),p=f.length;
return this.filter(function(){
for(c=0;
c<p;
c++)if(l.contains(this,f[c]))return!0
})
},not:function(b){
return this.pushStack(s(this,b,!1),"not",b)
},filter:function(b){
return this.pushStack(s(this,b,!0),"filter",b)
},is:function(b){
return!!b&&("string"==typeof b?wc.test(b)?0<=l(b,this.context).index(this[0]):0<l.filter(b,this).length:0<this.filter(b).length)
},closest:function(b,
c){
for(var f,p=0,d=this.length,n=[],q=wc.test(b)||"string"!=typeof b?l(b,c||this.context):0;
p<d;
p++)for(f=this[p];
f&&f.ownerDocument&&f!==c&&11!==f.nodeType;
){
if(q?-1<q.index(f):l.find.matchesSelector(f,b)){
n.push(f);
break
}f=f.parentNode
}return n=1<n.length?l.unique(n):n,this.pushStack(n,"closest",b)
},index:function(b){
return b?"string"==typeof b?l.inArray(this[0],l(b)):l.inArray(b.jquery?b[0]:b,this):this[0]&&this[0].parentNode?this.prevAll().length:-1
},add:function(b,c){
var f="string"==typeof b?
l(b,c):l.makeArray(b&&b.nodeType?[b]:b),p=l.merge(this.get(),f);
return this.pushStack(r(f[0])||r(p[0])?p:l.unique(p))
},addBack:function(b){
return this.add(null==b?this.prevObject:this.prevObject.filter(b))
}
});
l.fn.andSelf=l.fn.addBack;
l.each({
parent:function(b){
return(b=b.parentNode)&&11!==b.nodeType?b:null
},parents:function(b){
return l.dir(b,"parentNode")
},parentsUntil:function(b,c,f){
return l.dir(b,"parentNode",f)
},next:function(b){
return m(b,"nextSibling")
},prev:function(b){
return m(b,"previousSibling")
},
nextAll:function(b){
return l.dir(b,"nextSibling")
},prevAll:function(b){
return l.dir(b,"previousSibling")
},nextUntil:function(b,c,f){
return l.dir(b,"nextSibling",f)
},prevUntil:function(b,c,f){
return l.dir(b,"previousSibling",f)
},siblings:function(b){
return l.sibling((b.parentNode||{

}).firstChild,b)
},children:function(b){
return l.sibling(b.firstChild)
},contents:function(b){
return l.nodeName(b,"iframe")?b.contentDocument||b.contentWindow.document:l.merge([],b.childNodes)
}
},function(b,c){
l.fn[b]=function(f,
p){
var d=l.map(this,c,f);
return ed.test(b)||(p=f),p&&"string"==typeof p&&(d=l.filter(p,d)),d=1<this.length&&!gd[b]?l.unique(d):d,1<this.length&&fd.test(b)&&(d=d.reverse()),this.pushStack(d,b,C.call(arguments).join(","))
}
});
l.extend({
filter:function(b,c,f){
return f&&(b=":not("+b+")"),1===c.length?l.find.matchesSelector(c[0],b)?[c[0]]:[]:l.find.matches(b,c)
},dir:function(b,f,p){
var d=[];
for(b=b[f];
b&&9!==b.nodeType&&(p===c||1!==b.nodeType||!l(b).is(p));
)1===b.nodeType&&d.push(b),b=b[f];
return d
},sibling:function(b,
c){
for(var f=[];
b;
b=b.nextSibling)1===b.nodeType&&b!==c&&f.push(b);
return f
}
});
var ic="abbr|article|aside|audio|bdi|canvas|data|datalist|details|figcaption|figure|footer|header|hgroup|mark|meter|nav|output|progress|section|summary|time|video",hd=/ jQuery\d+="(?:null|\d+)"/g,cc=/^\s+/,xc=/<(?!area|br|col|embed|hr|img|input|link|meta|param)(([\w:]+)[^>]*)\/>/gi,yc=/<([\w:]+)/,id=/<tbody/i,jd=/<|&#?\w+;
/,kd=/<(?:script|style|link)/i,ld=/<(?:script|object|embed|option|style)/i,dc=RegExp("<(?:"+ic+")[\\s/>]",
"i"),jc=/^(?:checkbox|radio)$/,zc=/checked\s*(?:[^=]|=\s*.checked.)/i,md=/\/(java|ecma)script/i,nd=/^\s*<!(?:\[CDATA\[|\-\-)|[\]\-]{
2
}>\s*$/g,ia={
option:[1,"<select multiple='multiple'>","</select>"],legend:[1,"<fieldset>","</fieldset>"],thead:[1,"<table>","</table>"],tr:[2,"<table><tbody>","</tbody></table>"],td:[3,"<table><tbody><tr>","</tr></tbody></table>"],col:[2,"<table><tbody></tbody><colgroup>","</colgroup></table>"],area:[1,"<map>","</map>"],_default:[0,"",""]
},Ac=y(I),ec=Ac.appendChild(I.createElement("div"));

ia.optgroup=ia.option;
ia.tbody=ia.tfoot=ia.colgroup=ia.caption=ia.thead;
ia.th=ia.td;
l.support.htmlSerialize||(ia._default=[1,"X<div>","</div>"]);
l.fn.extend({
text:function(b){
return l.access(this,function(b){
return b===c?l.text(this):this.empty().append((this[0]&&this[0].ownerDocument||I).createTextNode(b))
},null,b,arguments.length)
},wrapAll:function(b){
if(l.isFunction(b))return this.each(function(c){
l(this).wrapAll(b.call(this,c))
});
if(this[0]){
var c=l(b,this[0].ownerDocument).eq(0).clone(!0);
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
return l.isFunction(b)?this.each(function(c){
l(this).wrapInner(b.call(this,c))
}):this.each(function(){
var c=l(this),f=c.contents();
f.length?f.wrapAll(b):c.append(b)
})
},wrap:function(b){
var c=l.isFunction(b);
return this.each(function(f){
l(this).wrapAll(c?b.call(this,f):b)
})
},unwrap:function(){
return this.parent().each(function(){
l.nodeName(this,
"body")||l(this).replaceWith(this.childNodes)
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
if(!r(this[0]))return this.domManip(arguments,!1,function(b){
this.parentNode.insertBefore(b,this)
});
if(arguments.length){
var b=l.clean(arguments);
return this.pushStack(l.merge(b,
this),"before",this.selector)
}
},after:function(){
if(!r(this[0]))return this.domManip(arguments,!1,function(b){
this.parentNode.insertBefore(b,this.nextSibling)
});
if(arguments.length){
var b=l.clean(arguments);
return this.pushStack(l.merge(this,b),"after",this.selector)
}
},remove:function(b,c){
for(var f,p=0;
null!=(f=this[p]);
p++)if(!b||l.filter(b,[f]).length)!c&&1===f.nodeType&&(l.cleanData(f.getElementsByTagName("*")),l.cleanData([f])),f.parentNode&&f.parentNode.removeChild(f);
return this
},empty:function(){
for(var b,
c=0;
null!=(b=this[c]);
c++)for(1===b.nodeType&&l.cleanData(b.getElementsByTagName("*"));
b.firstChild;
)b.removeChild(b.firstChild);
return this
},clone:function(b,c){
return b=null==b?!1:b,c=null==c?b:c,this.map(function(){
return l.clone(this,b,c)
})
},html:function(b){
return l.access(this,function(b){
var f=this[0]||{

},p=0,d=this.length;
if(b===c)return 1===f.nodeType?f.innerHTML.replace(hd,""):c;
if("string"==typeof b&&!kd.test(b)&&(l.support.htmlSerialize||!dc.test(b))&&(l.support.leadingWhitespace||!cc.test(b))&&
!ia[(yc.exec(b)||["",""])[1].toLowerCase()]){
b=b.replace(xc,"<$1></$2>");
try{
for(;
p<d;
p++)f=this[p]||{

},1===f.nodeType&&(l.cleanData(f.getElementsByTagName("*")),f.innerHTML=b);
f=0
}catch(n){

}
}f&&this.empty().append(b)
},null,b,arguments.length)
},replaceWith:function(b){
return r(this[0])?this.length?this.pushStack(l(l.isFunction(b)?b():b),"replaceWith",b):this:l.isFunction(b)?this.each(function(c){
var f=l(this),p=f.html();
f.replaceWith(b.call(this,c,p))
}):("string"!=typeof b&&(b=l(b).detach()),this.each(function(){
var c=
this.nextSibling,f=this.parentNode;
l(this).remove();
c?l(c).before(b):l(f).append(b)
}))
},detach:function(b){
return this.remove(b,!0)
},domManip:function(b,f,p){
b=[].concat.apply([],b);
var d,n,q,e=0,g=b[0],C=[],m=this.length;
if(!l.support.checkClone&&1<m&&"string"==typeof g&&zc.test(g))return this.each(function(){
l(this).domManip(b,f,p)
});
if(l.isFunction(g))return this.each(function(d){
var n=l(this);
b[0]=g.call(this,d,f?n.html():c);
n.domManip(b,f,p)
});
if(this[0]){
d=l.buildFragment(b,this,C);
q=d.fragment;

n=q.firstChild;
1===q.childNodes.length&&(q=n);
if(n){
f=f&&l.nodeName(n,"tr");
for(d=d.cacheable||m-1;
e<m;
e++)p.call(f&&l.nodeName(this[e],"table")?this[e].getElementsByTagName("tbody")[0]||this[e].appendChild(this[e].ownerDocument.createElement("tbody")):this[e],e===d?q:l.clone(q,!0,!0))
}q=n=null;
C.length&&l.each(C,function(b,c){
c.src?l.ajax?l.ajax({
url:c.src,type:"GET",dataType:"script",async:!1,global:!1,"throws":!0
}):l.error("no ajax"):l.globalEval((c.text||c.textContent||c.innerHTML||"").replace(nd,
""));
c.parentNode&&c.parentNode.removeChild(c)
})
}return this
}
});
l.buildFragment=function(b,f,p){
var d,n,q,e=b[0];
return f=f||I,f=!f.nodeType&&f[0]||f,f=f.ownerDocument||f,1===b.length&&"string"==typeof e&&512>e.length&&f===I&&"<"===e.charAt(0)&&!ld.test(e)&&(l.support.checkClone||!zc.test(e))&&(l.support.html5Clone||!dc.test(e))&&(n=!0,d=l.fragments[e],q=d!==c),d||(d=f.createDocumentFragment(),l.clean(b,f,d,p),n&&(l.fragments[e]=q&&d)),{
fragment:d,cacheable:n
}
};
l.fragments={

};
l.each({
appendTo:"append",
prependTo:"prepend",insertBefore:"before",insertAfter:"after",replaceAll:"replaceWith"
},function(b,c){
l.fn[b]=function(f){
var p,d=0,n=[];
f=l(f);
var q=f.length;
p=1===this.length&&this[0].parentNode;
if((null==p||p&&11===p.nodeType&&1===p.childNodes.length)&&1===q)return f[c](this[0]),this;
for(;
d<q;
d++)p=(0<d?this.clone(!0):this).get(),l(f[d])[c](p),n=n.concat(p);
return this.pushStack(n,b,f.selector)
}
});
l.extend({
clone:function(b,c,f){
var p,d,n,q;
l.support.html5Clone||l.isXMLDoc(b)||!dc.test("<"+b.nodeName+
">")?q=b.cloneNode(!0):(ec.innerHTML=b.outerHTML,ec.removeChild(q=ec.firstChild));
if((!l.support.noCloneEvent||!l.support.noCloneChecked)&&(1===b.nodeType||11===b.nodeType)&&!l.isXMLDoc(b)){
u(b,q);
p=A(b);
d=A(q);
for(n=0;
p[n];
++n)d[n]&&u(p[n],d[n])
}if(c&&(z(b,q),f)){
p=A(b);
d=A(q);
for(n=0;
p[n];
++n)z(p[n],d[n])
}return q
},clean:function(b,c,f,p){
var d,n,q,e,g,C,m,j=c===I&&Ac,v=[];
if(!c||"undefined"==typeof c.createDocumentFragment)c=I;
for(d=0;
null!=(q=b[d]);
d++)if("number"==typeof q&&(q+=""),q){
if("string"==
typeof q)if(jd.test(q)){
j=j||y(c);
C=c.createElement("div");
j.appendChild(C);
q=q.replace(xc,"<$1></$2>");
n=(yc.exec(q)||["",""])[1].toLowerCase();
e=ia[n]||ia._default;
g=e[0];
for(C.innerHTML=e[1]+q+e[2];
g--;
)C=C.lastChild;
if(!l.support.tbody){
g=id.test(q);
e="table"===n&&!g?C.firstChild&&C.firstChild.childNodes:"<table>"===e[1]&&!g?C.childNodes:[];
for(n=e.length-1;
0<=n;
--n)l.nodeName(e[n],"tbody")&&!e[n].childNodes.length&&e[n].parentNode.removeChild(e[n])
}!l.support.leadingWhitespace&&cc.test(q)&&C.insertBefore(c.createTextNode(cc.exec(q)[0]),
C.firstChild);
q=C.childNodes;
C.parentNode.removeChild(C)
}else q=c.createTextNode(q);
q.nodeType?v.push(q):l.merge(v,q)
}C&&(q=C=j=null);
if(!l.support.appendChecked)for(d=0;
null!=(q=v[d]);
d++)l.nodeName(q,"input")?B(q):"undefined"!=typeof q.getElementsByTagName&&l.grep(q.getElementsByTagName("input"),B);
if(f){
b=function(b){
if(!b.type||md.test(b.type))return p?p.push(b.parentNode?b.parentNode.removeChild(b):b):f.appendChild(b)
};
for(d=0;
null!=(q=v[d]);
d++)if(!l.nodeName(q,"script")||!b(q))f.appendChild(q),
"undefined"!=typeof q.getElementsByTagName&&(m=l.grep(l.merge([],q.getElementsByTagName("script")),b),v.splice.apply(v,[d+1,0].concat(m)),d+=m.length)
}return v
},cleanData:function(b,c){
for(var f,p,d,n,q=0,e=l.expando,g=l.cache,C=l.support.deleteExpando,m=l.event.special;
null!=(d=b[q]);
q++)if(c||l.acceptData(d))if(f=(p=d[e])&&g[p]){
if(f.events)for(n in f.events)m[n]?l.event.remove(d,n):l.removeEvent(d,n,f.handle);
g[p]&&(delete g[p],C?delete d[e]:d.removeAttribute?d.removeAttribute(e):d[e]=null,l.deletedIds.push(p))
}
}
});

var Lb,za;
l.uaMatch=function(b){
b=b.toLowerCase();
b=/(chrome)[ \/]([\w.]+)/.exec(b)||/(webkit)[ \/]([\w.]+)/.exec(b)||/(opera)(?:.*version|)[ \/]([\w.]+)/.exec(b)||/(msie) ([\w.]+)/.exec(b)||0>b.indexOf("compatible")&&/(mozilla)(?:.*? rv:([\w.]+)|)/.exec(b)||[];
return{
browser:b[1]||"",version:b[2]||"0"
}
};
Lb=l.uaMatch(f.userAgent);
za={

};
Lb.browser&&(za[Lb.browser]=!0,za.version=Lb.version);
za.chrome?za.webkit=!0:za.webkit&&(za.safari=!0);
l.browser=za;
l.sub=function(){
function b(c,f){
return new b.fn.init(c,
f)
}l.extend(!0,b,this);
b.superclass=this;
b.fn=b.prototype=this();
b.fn.constructor=b;
b.sub=this.sub;
b.fn.init=function(f,p){
return p&&p instanceof l&&!(p instanceof b)&&(p=b(p)),l.fn.init.call(this,f,p,c)
};
b.fn.init.prototype=b.fn;
var c=b(I);
return b
};
var ha,Ia,Ja,fc=/alpha\([^)]*\)/i,od=/opacity=([^)]*)/,pd=/^(top|right|bottom|left)$/,qd=/^(none|table(?!-c[ea]).+)/,Bc=/^margin/,Nc=RegExp("^("+ka+")(.*)$","i"),ub=RegExp("^("+ka+")(?!px)[a-z%]+$","i"),rd=RegExp("^([-+])=("+ka+")","i"),Ob={

},sd={
position:"absolute",
visibility:"hidden",display:"block"
},Cc={
letterSpacing:0,fontWeight:400
},Aa=["Top","Right","Bottom","Left"],kc=["Webkit","O","Moz","ms"],td=l.fn.toggle;
l.fn.extend({
css:function(b,f){
return l.access(this,function(b,f,p){
return p!==c?l.style(b,f,p):l.css(b,f)
},b,f,1<arguments.length)
},show:function(){
return t(this,!0)
},hide:function(){
return t(this)
},toggle:function(b,c){
var f="boolean"==typeof b;
return l.isFunction(b)&&l.isFunction(c)?td.apply(this,arguments):this.each(function(){
(f?b:F(this))?l(this).show():
l(this).hide()
})
}
});
l.extend({
cssHooks:{
opacity:{
get:function(b,c){
if(c){
var f=ha(b,"opacity");
return""===f?"1":f
}
}
}
},cssNumber:{
fillOpacity:!0,fontWeight:!0,lineHeight:!0,opacity:!0,orphans:!0,widows:!0,zIndex:!0,zoom:!0
},cssProps:{
"float":l.support.cssFloat?"cssFloat":"styleFloat"
},style:function(b,f,p,d){
if(b&&!(3===b.nodeType||8===b.nodeType||!b.style)){
var n,q,e,g=l.camelCase(f),C=b.style;
f=l.cssProps[g]||(l.cssProps[g]=J(C,g));
e=l.cssHooks[f]||l.cssHooks[g];
if(p===c)return e&&"get"in e&&(n=
e.get(b,!1,d))!==c?n:C[f];
q=typeof p;
"string"===q&&(n=rd.exec(p))&&(p=(n[1]+1)*n[2]+parseFloat(l.css(b,f)),q="number");
if(!(null==p||"number"===q&&isNaN(p)))if("number"===q&&!l.cssNumber[g]&&(p+="px"),!e||!("set"in e)||(p=e.set(b,p,d))!==c)try{
C[f]=p
}catch(m){

}
}
},css:function(b,f,p,d){
var n,q,e,g=l.camelCase(f);
return f=l.cssProps[g]||(l.cssProps[g]=J(b.style,g)),e=l.cssHooks[f]||l.cssHooks[g],e&&"get"in e&&(n=e.get(b,!0,d)),n===c&&(n=ha(b,f)),"normal"===n&&f in Cc&&(n=Cc[f]),p||d!==c?(q=parseFloat(n),
p||l.isNumeric(q)?q||0:n):n
},swap:function(b,c,f){
var p,d={

};
for(p in c)d[p]=b.style[p],b.style[p]=c[p];
f=f.call(b);
for(p in c)b.style[p]=d[p];
return f
}
});
b.getComputedStyle?ha=function(c,f){
var p,d,n,q,e=b.getComputedStyle(c,null),g=c.style;
return e&&(p=e[f],""===p&&!l.contains(c.ownerDocument,c)&&(p=l.style(c,f)),ub.test(p)&&Bc.test(f)&&(d=g.width,n=g.minWidth,q=g.maxWidth,g.minWidth=g.maxWidth=g.width=p,p=e.width,g.width=d,g.minWidth=n,g.maxWidth=q)),p
}:I.documentElement.currentStyle&&(ha=function(b,
c){
var f,p,d=b.currentStyle&&b.currentStyle[c],l=b.style;
return null==d&&l&&l[c]&&(d=l[c]),ub.test(d)&&!pd.test(c)&&(f=l.left,p=b.runtimeStyle&&b.runtimeStyle.left,p&&(b.runtimeStyle.left=b.currentStyle.left),l.left="fontSize"===c?"1em":d,d=l.pixelLeft+"px",l.left=f,p&&(b.runtimeStyle.left=p)),""===d?"auto":d
});
l.each(["height","width"],function(b,c){
l.cssHooks[c]={
get:function(b,f,p){
if(f)return 0===b.offsetWidth&&qd.test(ha(b,"display"))?l.swap(b,sd,function(){
return S(b,c,p)
}):S(b,c,p)
},set:function(b,
f,p){
return G(b,f,p?K(b,c,p,l.support.boxSizing&&"border-box"===l.css(b,"boxSizing")):0)
}
}
});
l.support.opacity||(l.cssHooks.opacity={
get:function(b,c){
return od.test((c&&b.currentStyle?b.currentStyle.filter:b.style.filter)||"")?0.01*parseFloat(RegExp.$1)+"":c?"1":""
},set:function(b,c){
var f=b.style,p=b.currentStyle,d=l.isNumeric(c)?"alpha(opacity="+100*c+")":"",n=p&&p.filter||f.filter||"";
f.zoom=1;
if(!(1<=c&&""===l.trim(n.replace(fc,""))&&f.removeAttribute&&(f.removeAttribute("filter"),p&&!p.filter)))f.filter=
fc.test(n)?n.replace(fc,d):n+" "+d
}
});
l(function(){
l.support.reliableMarginRight||(l.cssHooks.marginRight={
get:function(b,c){
return l.swap(b,{
display:"inline-block"
},function(){
if(c)return ha(b,"marginRight")
})
}
});
!l.support.pixelPosition&&l.fn.position&&l.each(["top","left"],function(b,c){
l.cssHooks[c]={
get:function(b,f){
if(f){
var p=ha(b,c);
return ub.test(p)?l(b).position()[c]+"px":p
}
}
}
})
});
l.expr&&l.expr.filters&&(l.expr.filters.hidden=function(b){
return 0===b.offsetWidth&&0===b.offsetHeight||!l.support.reliableHiddenOffsets&&
"none"===(b.style&&b.style.display||ha(b,"display"))
},l.expr.filters.visible=function(b){
return!l.expr.filters.hidden(b)
});
l.each({
margin:"",padding:"",border:"Width"
},function(b,c){
l.cssHooks[b+c]={
expand:function(f){
var p="string"==typeof f?f.split(" "):[f],d={

};
for(f=0;
4>f;
f++)d[b+Aa[f]+c]=p[f]||p[f-2]||p[0];
return d
}
};
Bc.test(b)||(l.cssHooks[b+c].set=G)
});
var ud=/%20/g,Oc=/\[\]$/,Dc=/\r?\n/g,vd=/^(?:color|date|datetime|datetime-local|email|hidden|month|number|password|range|search|tel|text|time|url|week)$/i,
wd=/^(?:select|textarea)/i;
l.fn.extend({
serialize:function(){
return l.param(this.serializeArray())
},serializeArray:function(){
return this.map(function(){
return this.elements?l.makeArray(this.elements):this
}).filter(function(){
return this.name&&!this.disabled&&(this.checked||wd.test(this.nodeName)||vd.test(this.type))
}).map(function(b,c){
var f=l(this).val();
return null==f?null:l.isArray(f)?l.map(f,function(b){
return{
name:c.name,value:b.replace(Dc,"\r\n")
}
}):{
name:c.name,value:f.replace(Dc,"\r\n")
}
}).get()
}
});

l.param=function(b,f){
var p,d=[],n=function(b,c){
c=l.isFunction(c)?c():null==c?"":c;
d[d.length]=encodeURIComponent(b)+"="+encodeURIComponent(c)
};
f===c&&(f=l.ajaxSettings&&l.ajaxSettings.traditional);
if(l.isArray(b)||b.jquery&&!l.isPlainObject(b))l.each(b,function(){
n(this.name,this.value)
});
else for(p in b)Q(p,b[p],f,n);
return d.join("&").replace(ud,"+")
};
var Xa,Ha,xd=/#.*$/,yd=/^(.*?):[ \t]*([^\r\n]*)\r?$/mg,zd=/^(?:GET|HEAD)$/,Ad=/^\/\//,Ec=/\?/,Bd=/<script\b[^<]*(?:(?!<\/script>)<[^<]*)*<\/script>/gi,
Cd=/([?&])_=[^&]*/,Fc=/^([\w\+\.\-]+:)(?:\/\/([^\/?#:]*)(?::(\d+)|)|)/,Gc=l.fn.load,Pb={

},Hc={

},Ic=["*/"]+["*"];
try{
Ha=H.href
}catch(Kd){
Ha=I.createElement("a"),Ha.href="",Ha=Ha.href
}Xa=Fc.exec(Ha.toLowerCase())||[];
l.fn.load=function(b,f,p){
if("string"!=typeof b&&Gc)return Gc.apply(this,arguments);
if(!this.length)return this;
var d,n,q,e=this,g=b.indexOf(" ");
return 0<=g&&(d=b.slice(g,b.length),b=b.slice(0,g)),l.isFunction(f)?(p=f,f=c):f&&"object"==typeof f&&(n="POST"),l.ajax({
url:b,type:n,dataType:"html",
data:f,complete:function(b,c){
p&&e.each(p,q||[b.responseText,c,b])
}
}).done(function(b){
q=arguments;
e.html(d?l("<div>").append(b.replace(Bd,"")).find(d):b)
}),this
};
l.each("ajaxStart ajaxStop ajaxComplete ajaxError ajaxSuccess ajaxSend".split(" "),function(b,c){
l.fn[c]=function(b){
return this.on(c,b)
}
});
l.each(["get","post"],function(b,f){
l[f]=function(b,p,d,n){
return l.isFunction(p)&&(n=n||d,d=p,p=c),l.ajax({
type:f,url:b,data:p,success:d,dataType:n
})
}
});
l.extend({
getScript:function(b,f){
return l.get(b,
c,f,"script")
},getJSON:function(b,c,f){
return l.get(b,c,f,"json")
},ajaxSetup:function(b,c){
return c?N(b,l.ajaxSettings):(c=b,b=l.ajaxSettings),N(b,c),b
},ajaxSettings:{
url:Ha,isLocal:/^(?:about|app|app\-storage|.+\-extension|file|res|widget):$/.test(Xa[1]),global:!0,type:"GET",contentType:"application/x-www-form-urlencoded;
 charset=UTF-8",processData:!0,async:!0,accepts:{
xml:"application/xml, text/xml",html:"text/html",text:"text/plain",json:"application/json, text/javascript","*":Ic
},contents:{
xml:/xml/,
html:/html/,json:/json/
},responseFields:{
xml:"responseXML",text:"responseText"
},converters:{
"* text":b.String,"text html":!0,"text json":l.parseJSON,"text xml":l.parseXML
},flatOptions:{
context:!0,url:!0
}
},ajaxPrefilter:D(Pb),ajaxTransport:D(Hc),ajax:function(b,f){
function p(b,f,q,C){
var j,t,E,B,da,I=f;
if(2!==M){
M=2;
g&&clearTimeout(g);
e=c;
n=C||"";
H.readyState=0<b?4:0;
if(q){
B=v;
C=H;
var A,r,ga,y,G=B.contents,K=B.dataTypes,ka=B.responseFields;
for(r in ka)r in q&&(C[ka[r]]=q[r]);
for(;
"*"===K[0];
)K.shift(),
A===c&&(A=B.mimeType||C.getResponseHeader("content-type"));
if(A)for(r in G)if(G[r]&&G[r].test(A)){
K.unshift(r);
break
}if(K[0]in q)ga=K[0];
else{
for(r in q){
if(!K[0]||B.converters[r+" "+K[0]]){
ga=r;
break
}y||(y=r)
}ga=ga||y
}B=q=ga?(ga!==K[0]&&K.unshift(ga),q[ga]):void 0
}if(200<=b&&300>b||304===b)if(v.ifModified&&(da=H.getResponseHeader("Last-Modified"),da&&(l.lastModified[d]=da),da=H.getResponseHeader("Etag"),da&&(l.etag[d]=da)),304===b)I="notmodified",j=!0;
else{
var aa;
a:{
j=v;
t=B;
var z,I=j.dataTypes.slice();

q=I[0];
A={

};
r=0;
j.dataFilter&&(t=j.dataFilter(t,j.dataType));
if(I[1])for(aa in j.converters)A[aa.toLowerCase()]=j.converters[aa];
for(;
E=I[++r];
)if("*"!==E){
if("*"!==q&&q!==E){
aa=A[q+" "+E]||A["* "+E];
if(!aa)for(z in A)if(da=z.split(" "),da[1]===E&&(aa=A[q+" "+da[0]]||A["* "+da[0]])){
!0===aa?aa=A[z]:!0!==A[z]&&(E=da[0],I.splice(r--,0,E));
break
}if(!0!==aa)if(aa&&j["throws"])t=aa(t);
else try{
t=aa(t)
}catch(R){
aa={
state:"parsererror",error:aa?R:"No conversion from "+q+" to "+E
};
break a
}
}q=E
}aa={
state:"success",
data:t
}
}j=aa;
I=j.state;
t=j.data;
E=j.error;
j=!E
}else if(E=I,!I||b)I="error",0>b&&(b=0);
H.status=b;
H.statusText=(f||I)+"";
j?Z.resolveWith(x,[t,I,H]):Z.rejectWith(x,[H,I,E]);
H.statusCode(s);
s=c;
m&&u.trigger("ajax"+(j?"Success":"Error"),[H,v,j?t:E]);
P.fireWith(x,[H,I]);
m&&(u.trigger("ajaxComplete",[H,v]),--l.active||l.event.trigger("ajaxStop"))
}
}"object"==typeof b&&(f=b,b=c);
f=f||{

};
var d,n,q,e,g,C,m,j,v=l.ajaxSetup({

},f),x=v.context||v,u=x!==v&&(x.nodeType||x instanceof l)?l(x):l.event,Z=l.Deferred(),
P=l.Callbacks("once memory"),s=v.statusCode||{

},t={

},E={

},M=0,B="canceled",H={
readyState:0,setRequestHeader:function(b,c){
if(!M){
var f=b.toLowerCase();
b=E[f]=E[f]||b;
t[b]=c
}return this
},getAllResponseHeaders:function(){
return 2===M?n:null
},getResponseHeader:function(b){
var f;
if(2===M){
if(!q)for(q={

};
f=yd.exec(n);
)q[f[1].toLowerCase()]=f[2];
f=q[b.toLowerCase()]
}return f===c?null:f
},overrideMimeType:function(b){
return M||(v.mimeType=b),this
},abort:function(b){
return b=b||B,e&&e.abort(b),p(0,b),this
}
};

Z.promise(H);
H.success=H.done;
H.error=H.fail;
H.complete=P.add;
H.statusCode=function(b){
if(b){
var c;
if(2>M)for(c in b)s[c]=[s[c],b[c]];
else c=b[H.status],H.always(c)
}return this
};
v.url=((b||v.url)+"").replace(xd,"").replace(Ad,Xa[1]+"//");
v.dataTypes=l.trim(v.dataType||"*").toLowerCase().split(pa);
null==v.crossDomain&&(C=Fc.exec(v.url.toLowerCase())||!1,v.crossDomain=C&&C.join(":")+(C[3]?"":"http:"===C[1]?80:443)!==Xa.join(":")+(Xa[3]?"":"http:"===Xa[1]?80:443));
v.data&&v.processData&&"string"!=typeof v.data&&
(v.data=l.param(v.data,v.traditional));
T(Pb,v,f,H);
if(2===M)return H;
m=v.global;
v.type=v.type.toUpperCase();
v.hasContent=!zd.test(v.type);
m&&0===l.active++&&l.event.trigger("ajaxStart");
if(!v.hasContent&&(v.data&&(v.url+=(Ec.test(v.url)?"&":"?")+v.data,delete v.data),d=v.url,!1===v.cache)){
C=l.now();
var da=v.url.replace(Cd,"$1_="+C);
v.url=da+(da===v.url?(Ec.test(v.url)?"&":"?")+"_="+C:"")
}(v.data&&v.hasContent&&!1!==v.contentType||f.contentType)&&H.setRequestHeader("Content-Type",v.contentType);
v.ifModified&&
(d=d||v.url,l.lastModified[d]&&H.setRequestHeader("If-Modified-Since",l.lastModified[d]),l.etag[d]&&H.setRequestHeader("If-None-Match",l.etag[d]));
H.setRequestHeader("Accept",v.dataTypes[0]&&v.accepts[v.dataTypes[0]]?v.accepts[v.dataTypes[0]]+("*"!==v.dataTypes[0]?", "+Ic+";
 q=0.01":""):v.accepts["*"]);
for(j in v.headers)H.setRequestHeader(j,v.headers[j]);
if(!v.beforeSend||!1!==v.beforeSend.call(x,H,v)&&2!==M){
B="abort";
for(j in{
success:1,error:1,complete:1
})H[j](v[j]);
if(e=T(Hc,v,f,H)){
H.readyState=
1;
m&&u.trigger("ajaxSend",[H,v]);
v.async&&0<v.timeout&&(g=setTimeout(function(){
H.abort("timeout")
},v.timeout));
try{
M=1,e.send(t,p)
}catch(I){
if(2>M)p(-1,I);
else throw I;

}
}else p(-1,"No Transport");
return H
}return H.abort()
},active:0,lastModified:{

},etag:{

}
});
var Jc=[],Dd=/\?/,Mb=/(=)\?(?=&|$)|\?\?/,Ed=l.now();
l.ajaxSetup({
jsonp:"callback",jsonpCallback:function(){
var b=Jc.pop()||l.expando+"_"+Ed++;
return this[b]=!0,b
}
});
l.ajaxPrefilter("json jsonp",function(f,p,d){
var n,q,e,g=f.data,C=f.url,m=!1!==
f.jsonp,v=m&&Mb.test(C),j=m&&!v&&"string"==typeof g&&!(f.contentType||"").indexOf("application/x-www-form-urlencoded")&&Mb.test(g);
if("jsonp"===f.dataTypes[0]||v||j)return n=f.jsonpCallback=l.isFunction(f.jsonpCallback)?f.jsonpCallback():f.jsonpCallback,q=b[n],v?f.url=C.replace(Mb,"$1"+n):j?f.data=g.replace(Mb,"$1"+n):m&&(f.url+=(Dd.test(C)?"&":"?")+f.jsonp+"="+n),f.converters["script json"]=function(){
return e||l.error(n+" was not called"),e[0]
},f.dataTypes[0]="json",b[n]=function(){
e=arguments
},
d.always(function(){
b[n]=q;
f[n]&&(f.jsonpCallback=p.jsonpCallback,Jc.push(n));
e&&l.isFunction(q)&&q(e[0]);
e=q=c
}),"script"
});
l.ajaxSetup({
accepts:{
script:"text/javascript, application/javascript, application/ecmascript, application/x-ecmascript"
},contents:{
script:/javascript|ecmascript/
},converters:{
"text script":function(b){
return l.globalEval(b),b
}
}
});
l.ajaxPrefilter("script",function(b){
b.cache===c&&(b.cache=!1);
b.crossDomain&&(b.type="GET",b.global=!1)
});
l.ajaxTransport("script",function(b){
if(b.crossDomain){
var f,
p=I.head||I.getElementsByTagName("head")[0]||I.documentElement;
return{
send:function(d,l){
f=I.createElement("script");
f.async="async";
b.scriptCharset&&(f.charset=b.scriptCharset);
f.src=b.url;
f.onload=f.onreadystatechange=function(b,d){
if(d||!f.readyState||/loaded|complete/.test(f.readyState))f.onload=f.onreadystatechange=null,p&&f.parentNode&&p.removeChild(f),f=c,d||l(200,"success")
};
p.insertBefore(f,p.firstChild)
},abort:function(){
f&&f.onload(0,1)
}
}
}
});
var Ya,gc=b.ActiveXObject?function(){
for(var b in Ya)Ya[b](0,
1)
}:!1,Fd=0;
l.ajaxSettings.xhr=b.ActiveXObject?function(){
var c;
if(!(c=!this.isLocal&&O()))a:{
try{
c=new b.ActiveXObject("Microsoft.XMLHTTP");
break a
}catch(f){

}c=void 0
}return c
}:O;
var hc=l.ajaxSettings.xhr();
l.extend(l.support,{
ajax:!!hc,cors:!!hc&&"withCredentials"in hc
});
l.support.ajax&&l.ajaxTransport(function(f){
if(!f.crossDomain||l.support.cors){
var p;
return{
send:function(d,n){
var q,e,g=f.xhr();
f.username?g.open(f.type,f.url,f.async,f.username,f.password):g.open(f.type,f.url,f.async);
if(f.xhrFields)for(e in f.xhrFields)g[e]=
f.xhrFields[e];
f.mimeType&&g.overrideMimeType&&g.overrideMimeType(f.mimeType);
!f.crossDomain&&!d["X-Requested-With"]&&(d["X-Requested-With"]="XMLHttpRequest");
try{
for(e in d)g.setRequestHeader(e,d[e])
}catch(C){

}g.send(f.hasContent&&f.data||null);
p=function(b,d){
var e,C,m,v,j;
try{
if(p&&(d||4===g.readyState))if(p=c,q&&(g.onreadystatechange=l.noop,gc&&delete Ya[q]),d)4!==g.readyState&&g.abort();
else{
e=g.status;
m=g.getAllResponseHeaders();
v={

};
(j=g.responseXML)&&j.documentElement&&(v.xml=j);
try{
v.text=
g.responseText
}catch(x){

}try{
C=g.statusText
}catch(u){
C=""
}!e&&f.isLocal&&!f.crossDomain?e=v.text?200:404:1223===e&&(e=204)
}
}catch(Z){
d||n(-1,Z)
}v&&n(e,C,v,m)
};
f.async?4===g.readyState?setTimeout(p,0):(q=++Fd,gc&&(Ya||(Ya={

},l(b).unload(gc)),Ya[q]=p),g.onreadystatechange=p):p()
},abort:function(){
p&&p(0,1)
}
}
}
});
var vb,Nb,Gd=/^(?:toggle|show|hide)$/,Hd=RegExp("^(?:([-+])=|)("+ka+")([a-z%]*)$","i"),Id=/queueHooks$/,wb=[function(b,c,f){
var p,d,n,q,e,g,C=this,m=b.style,v={

},j=[],x=b.nodeType&&F(b);
f.queue||
(e=l._queueHooks(b,"fx"),null==e.unqueued&&(e.unqueued=0,g=e.empty.fire,e.empty.fire=function(){
e.unqueued||g()
}),e.unqueued++,C.always(function(){
C.always(function(){
e.unqueued--;
l.queue(b,"fx").length||e.empty.fire()
})
}));
1===b.nodeType&&("height"in c||"width"in c)&&(f.overflow=[m.overflow,m.overflowX,m.overflowY],"inline"===l.css(b,"display")&&"none"===l.css(b,"float")&&(!l.support.inlineBlockNeedsLayout||"inline"===L(b.nodeName)?m.display="inline-block":m.zoom=1));
f.overflow&&(m.overflow="hidden",
l.support.shrinkWrapBlocks||C.done(function(){
m.overflow=f.overflow[0];
m.overflowX=f.overflow[1];
m.overflowY=f.overflow[2]
}));
for(p in c)d=c[p],Gd.exec(d)&&(delete c[p],d!==(x?"hide":"show")&&j.push(p));
if(d=j.length){
n=l._data(b,"fxshow")||l._data(b,"fxshow",{

});
x?l(b).show():C.done(function(){
l(b).hide()
});
C.done(function(){
var c;
l.removeData(b,"fxshow",!0);
for(c in v)l.style(b,c,v[c])
});
for(p=0;
p<d;
p++)c=j[p],q=C.createTween(c,x?n[c]:0),v[c]=n[c]||l.style(b,c),c in n||(n[c]=q.start,x&&(q.end=q.start,
q.start="width"===c||"height"===c?1:0))
}
}],Za={
"*":[function(b,c){
var f,p,d=this.createTween(b,c),n=Hd.exec(c),q=d.cur(),e=+q||0,g=1,C=20;
if(n){
f=+n[2];
p=n[3]||(l.cssNumber[b]?"":"px");
if("px"!==p&&e){
e=l.css(d.elem,b,!0)||f||1;
do g=g||".5",e/=g,l.style(d.elem,b,e+p);
while(g!==(g=d.cur()/q)&&1!==g&&--C)
}d.unit=p;
d.start=e;
d.end=n[1]?e+(n[1]+1)*f:f
}return d
}]
};
l.Animation=l.extend(U,{
tweener:function(b,c){
l.isFunction(b)?(c=b,b=["*"]):b=b.split(" ");
for(var f,p=0,d=b.length;
p<d;
p++)f=b[p],Za[f]=Za[f]||
[],Za[f].unshift(c)
},prefilter:function(b,c){
c?wb.unshift(b):wb.push(b)
}
});
l.Tween=n;
n.prototype={
constructor:n,init:function(b,c,f,p,d,n){
this.elem=b;
this.prop=f;
this.easing=d||"swing";
this.options=c;
this.start=this.now=this.cur();
this.end=p;
this.unit=n||(l.cssNumber[f]?"":"px")
},cur:function(){
var b=n.propHooks[this.prop];
return b&&b.get?b.get(this):n.propHooks._default.get(this)
},run:function(b){
var c,f=n.propHooks[this.prop];
return this.options.duration?this.pos=c=l.easing[this.easing](b,this.options.duration*
b,0,1,this.options.duration):this.pos=c=b,this.now=(this.end-this.start)*c+this.start,this.options.step&&this.options.step.call(this.elem,this.now,this),f&&f.set?f.set(this):n.propHooks._default.set(this),this
}
};
n.prototype.init.prototype=n.prototype;
n.propHooks={
_default:{
get:function(b){
var c;
return null==b.elem[b.prop]||b.elem.style&&null!=b.elem.style[b.prop]?(c=l.css(b.elem,b.prop,!1,""),!c||"auto"===c?0:c):b.elem[b.prop]
},set:function(b){
l.fx.step[b.prop]?l.fx.step[b.prop](b):b.elem.style&&
(null!=b.elem.style[l.cssProps[b.prop]]||l.cssHooks[b.prop])?l.style(b.elem,b.prop,b.now+b.unit):b.elem[b.prop]=b.now
}
}
};
n.propHooks.scrollTop=n.propHooks.scrollLeft={
set:function(b){
b.elem.nodeType&&b.elem.parentNode&&(b.elem[b.prop]=b.now)
}
};
l.each(["toggle","show","hide"],function(b,c){
var f=l.fn[c];
l.fn[c]=function(p,d,n){
return null==p||"boolean"==typeof p||!b&&l.isFunction(p)&&l.isFunction(d)?f.apply(this,arguments):this.animate(x(c,!0),p,d,n)
}
});
l.fn.extend({
fadeTo:function(b,c,f,p){
return this.filter(F).css("opacity",
0).show().end().animate({
opacity:c
},b,f,p)
},animate:function(b,c,f,p){
var d=l.isEmptyObject(b),n=l.speed(c,f,p);
c=function(){
var c=U(this,l.extend({

},b),n);
d&&c.stop(!0)
};
return d||!1===n.queue?this.each(c):this.queue(n.queue,c)
},stop:function(b,f,p){
var d=function(b){
var c=b.stop;
delete b.stop;
c(p)
};
return"string"!=typeof b&&(p=f,f=b,b=c),f&&!1!==b&&this.queue(b||"fx",[]),this.each(function(){
var c=!0,f=null!=b&&b+"queueHooks",n=l.timers,q=l._data(this);
if(f)q[f]&&q[f].stop&&d(q[f]);
else for(f in q)q[f]&&
q[f].stop&&Id.test(f)&&d(q[f]);
for(f=n.length;
f--;
)n[f].elem===this&&(null==b||n[f].queue===b)&&(n[f].anim.stop(p),c=!1,n.splice(f,1));
(c||!p)&&l.dequeue(this,b)
})
}
});
l.each({
slideDown:x("show"),slideUp:x("hide"),slideToggle:x("toggle"),fadeIn:{
opacity:"show"
},fadeOut:{
opacity:"hide"
},fadeToggle:{
opacity:"toggle"
}
},function(b,c){
l.fn[b]=function(b,f,p){
return this.animate(c,b,f,p)
}
});
l.speed=function(b,c,f){
var p=b&&"object"==typeof b?l.extend({

},b):{
complete:f||!f&&c||l.isFunction(b)&&b,duration:b,
easing:f&&c||c&&!l.isFunction(c)&&c
};
p.duration=l.fx.off?0:"number"==typeof p.duration?p.duration:p.duration in l.fx.speeds?l.fx.speeds[p.duration]:l.fx.speeds._default;
if(null==p.queue||!0===p.queue)p.queue="fx";
return p.old=p.complete,p.complete=function(){
l.isFunction(p.old)&&p.old.call(this);
p.queue&&l.dequeue(this,p.queue)
},p
};
l.easing={
linear:function(b){
return b
},swing:function(b){
return 0.5-Math.cos(b*Math.PI)/2
}
};
l.timers=[];
l.fx=n.prototype.init;
l.fx.tick=function(){
for(var b,c=l.timers,
f=0;
f<c.length;
f++)b=c[f],!b()&&c[f]===b&&c.splice(f--,1);
c.length||l.fx.stop()
};
l.fx.timer=function(b){
b()&&l.timers.push(b)&&!Nb&&(Nb=setInterval(l.fx.tick,l.fx.interval))
};
l.fx.interval=13;
l.fx.stop=function(){
clearInterval(Nb);
Nb=null
};
l.fx.speeds={
slow:600,fast:200,_default:400
};
l.fx.step={

};
l.expr&&l.expr.filters&&(l.expr.filters.animated=function(b){
return l.grep(l.timers,function(c){
return b===c.elem
}).length
});
var Kc=/^(?:body|html)$/i;
l.fn.offset=function(b){
if(arguments.length)return b===
c?this:this.each(function(c){
l.offset.setOffset(this,b,c)
});
var f,p,d,n,q,e,g,C={
top:0,left:0
},m=this[0],v=m&&m.ownerDocument;
if(v)return(p=v.body)===m?l.offset.bodyOffset(m):(f=v.documentElement,l.contains(f,m)?("undefined"!=typeof m.getBoundingClientRect&&(C=m.getBoundingClientRect()),d=E(v),n=f.clientTop||p.clientTop||0,q=f.clientLeft||p.clientLeft||0,e=d.pageYOffset||f.scrollTop,g=d.pageXOffset||f.scrollLeft,{
top:C.top+e-n,left:C.left+g-q
}):C)
};
l.offset={
bodyOffset:function(b){
var c=b.offsetTop,
f=b.offsetLeft;
return l.support.doesNotIncludeMarginInBodyOffset&&(c+=parseFloat(l.css(b,"marginTop"))||0,f+=parseFloat(l.css(b,"marginLeft"))||0),{
top:c,left:f
}
},setOffset:function(b,c,f){
var p=l.css(b,"position");
"static"===p&&(b.style.position="relative");
var d=l(b),n=d.offset(),q=l.css(b,"top"),e=l.css(b,"left"),g={

},C={

},m,v;
("absolute"===p||"fixed"===p)&&-1<l.inArray("auto",[q,e])?(C=d.position(),m=C.top,v=C.left):(m=parseFloat(q)||0,v=parseFloat(e)||0);
l.isFunction(c)&&(c=c.call(b,f,n));
null!=
c.top&&(g.top=c.top-n.top+m);
null!=c.left&&(g.left=c.left-n.left+v);
"using"in c?c.using.call(b,g):d.css(g)
}
};
l.fn.extend({
position:function(){
if(this[0]){
var b=this[0],c=this.offsetParent(),f=this.offset(),p=Kc.test(c[0].nodeName)?{
top:0,left:0
}:c.offset();
return f.top-=parseFloat(l.css(b,"marginTop"))||0,f.left-=parseFloat(l.css(b,"marginLeft"))||0,p.top+=parseFloat(l.css(c[0],"borderTopWidth"))||0,p.left+=parseFloat(l.css(c[0],"borderLeftWidth"))||0,{
top:f.top-p.top,left:f.left-p.left
}
}
},offsetParent:function(){
return this.map(function(){
for(var b=
this.offsetParent||I.body;
b&&!Kc.test(b.nodeName)&&"static"===l.css(b,"position");
)b=b.offsetParent;
return b||I.body
})
}
});
l.each({
scrollLeft:"pageXOffset",scrollTop:"pageYOffset"
},function(b,f){
var p=/Y/.test(f);
l.fn[b]=function(d){
return l.access(this,function(b,d,n){
var q=E(b);
if(n===c)return q?f in q?q[f]:q.document.documentElement[d]:b[d];
q?q.scrollTo(p?l(q).scrollLeft():n,p?n:l(q).scrollTop()):b[d]=n
},b,d,arguments.length,null)
}
});
l.each({
Height:"height",Width:"width"
},function(b,f){
l.each({
padding:"inner"+
b,content:f,"":"outer"+b
},function(p,d){
l.fn[d]=function(d,n){
var q=arguments.length&&(p||"boolean"!=typeof d),e=p||(!0===d||!0===n?"margin":"border");
return l.access(this,function(f,p,d){
var n;
return l.isWindow(f)?f.document.documentElement["client"+b]:9===f.nodeType?(n=f.documentElement,Math.max(f.body["scroll"+b],n["scroll"+b],f.body["offset"+b],n["offset"+b],n["client"+b])):d===c?l.css(f,p,d,e):l.style(f,p,d,e)
},f,q?d:c,q,null)
}
})
});
b.jQuery=b.$=l;
"function"==typeof define&&define.amd&&define.amd.jQuery&&
define("jquery",[],function(){
return l
})
})(window);

var portraitMode=!1,mobilePortraitWidth=600,mobilePortraitHeight=800,mobileLandscapeWidth=800,mobileLandscapeHeight=600,mobileWidth=portraitMode?mobilePortraitWidth:mobileLandscapeWidth,mobileHeight=portraitMode?mobilePortraitHeight:mobileLandscapeHeight,desktopWidth=800,desktopHeight=600,w,h,multiplier,destW,destH,dynamicClickableEntityDivs={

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
var g=c[d].split("=");
if(decodeURIComponent(g[0])==b)return decodeURIComponent(g[1])
}
}this.jukebox={

};

jukebox.Player=function(b,c){
this.id=++jukebox.__jukeboxId;
this.origin=c||null;
this.settings={

};
for(var d in this.defaults)this.settings[d]=this.defaults[d];
if("[object Object]"===Object.prototype.toString.call(b))for(var g in b)this.settings[g]=b[g];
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

},g;
jukebox.Manager&&void 0!==jukebox.Manager.features&&(d=jukebox.Manager.features);
if(!0===d.html5audio){
this.context=new Audio;
this.context.src=this.resource;
if(null===this.origin){
var e=function(c){
b.__addToManager(c)
};

this.context.addEventListener("canplaythrough",e,!0);
window.setTimeout(function(){
b.context.removeEventListener("canplaythrough",e,!0);
e("timeout")
},c.timeout)
}this.context.autobuffer=!0;
this.context.preload=!0;
for(g in this.HTML5API)this[g]=this.HTML5API[g];
1<d.channels?!0===c.autoplay?this.context.autoplay=!0:void 0!==c.spritemap[c.autoplay]&&this.play(c.autoplay):1===d.channels&&void 0!==c.spritemap[c.autoplay]&&(this.backgroundMusic=c.spritemap[c.autoplay],this.backgroundMusic.started=Date.now?
Date.now():+new Date,this.play(c.autoplay));
1==d.channels&&!0!==c.canPlayBackground&&(window.addEventListener("pagehide",function(){
null!==b.isPlaying&&(b.pause(),b.__wasAutoPaused=!0)
}),window.addEventListener("pageshow",function(){
b.__wasAutoPaused&&(b.resume(),delete b._wasAutoPaused)
}))
}else if(!0===d.flashaudio){
for(g in this.FLASHAPI)this[g]=this.FLASHAPI[g];
d=["id=jukebox-flashstream-"+this.id,"autoplay="+c.autoplay,"file="+window.encodeURIComponent(this.resource)];
this.__initFlashContext(d);

!0===c.autoplay?this.play(0):c.spritemap[c.autoplay]&&this.play(c.autoplay)
}else throw"Your Browser does not support Flash Audio or HTML5 Audio.";

},__initFlashContext:function(b){
var c,d=this.settings.flashMediaElement,g,e={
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
e.movie=d+"?x="+(Date.now?Date.now():+new Date);
e.flashvars=b.join("&amp;
");
for(g in e)b=document.createElement("param"),b.setAttribute("name",g),b.setAttribute("value",e[g]),j.appendChild(b);
c.outerHTML=j.outerHTML;
this.context=document.getElementById("jukebox-flashstream-"+this.id)
}else{
c=
document.createElement("embed");
c.id="jukebox-flashstream-"+this.id;
c.setAttribute("type","application/x-shockwave-flash");
c.setAttribute("width","100");
c.setAttribute("height","100");
e.play=!1;
e.loop=!1;
e.src=d+"?x="+(Date.now?Date.now():+new Date);
for(g in e)c.setAttribute(g,e[g]);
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
var d=this.settings.spritemap,g;
if(void 0!==d[b])g=d[b].start;
else if("number"===typeof b){
g=b;
for(var e in d)if(g>=d[e].start&&g<=
d[e].end){
b=e;
break
}
}void 0!==g&&"[object Object]"===Object.prototype.toString.call(d[b])&&(this.isPlaying=this.settings.spritemap[b],this.context.play&&this.context.play(),this.wasReady=this.setCurrentTime(g))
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
d,g,e=0,j=c.length;
e<j;
e++)if(g=c[e].e,c[e].m.length&&"object"===typeof c[e].m)for(var r=0,m=c[e].m.length;
r<m;
r++)if(d=c[e].m[r],""!==b.canPlayType(d)){
this.codecs[g]=d;
break
}else this.codecs[g]||(this.codecs[g]=!1);
this.features.html5audio=!(!this.codecs.mp3&&!this.codecs.ogg&&!this.codecs.webm&&!this.codecs.wav);
this.features.channels=8;
b.volume=0.1337;
this.features.volume=!!(1E-4>Math.abs(b.volume-0.1337));
navigator.userAgent.match(/iPhone|iPod|iPad/i)&&(this.features.channels=1)
}this.features.flashaudio=
!!navigator.mimeTypes["application/x-shockwave-flash"]||!!navigator.plugins["Shockwave Flash"]||!1;
if(window.ActiveXObject)try{
new ActiveXObject("ShockwaveFlash.ShockwaveFlash.10"),this.features.flashaudio=!0
}catch(s){

}!0===this.settings.useFlash&&(this.features.flashaudio=!0);
!0===this.features.flashaudio&&!this.features.html5audio&&(this.codecs.mp3="audio/mp3",this.codecs.mpga="audio/mpeg",this.codecs.mp4="audio/mp4",this.codecs.m4a="audio/mp4",this.codecs["3gp"]="audio/3gpp",this.codecs.amr="audio/amr",
this.features.volume=!0,this.features.channels=1)
},__getPlayerById:function(b){
return this.__players&&void 0!==this.__players[b]?this.__players[b]:null
},__getClone:function(b,c){
for(var d in this.__clones){
var g=this.__clones[d];
if(null===g.isPlaying&&g.origin===b)return g
}if("[object Object]"===Object.prototype.toString.call(c)){
d={

};
for(var e in c)d[e]=c[e];
d.autoplay=!1;
e=new jukebox.Player(d,b);
e.isClone=!0;
e.wasReady=!1;
return this.__clones[e.id]=e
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
var g=b[c],e=g.match(/\.([^\.]*)$/)[1];

if(e&&this.codecs[e])return g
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

},c=null,d=!0,g=!1;
if("undefined"!==typeof AudioContext)c=new AudioContext;
else if("undefined"!==typeof webkitAudioContext)c=new webkitAudioContext;
else if("undefined"!==typeof Audio){
d=!1;
try{
new Audio
}catch(e){
g=!0
}
}else d=!1,g=!0;
if(d){
var j="undefined"===typeof c.createGain?c.createGainNode():c.createGain();
j.gain.value=1;
j.connect(c.destination)
}var r=function(){
this._volume=1;
this._muted=!1;
this.usingWebAudio=d;
this.noAudio=g;
this._howls=[]
};
r.prototype={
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
var m=new r,r=null;
if(!g)var r=new Audio,s={
mp3:!!r.canPlayType("audio/mpeg;
").replace(/^no$/,""),opus:!!r.canPlayType('audio/ogg;
 codecs="opus"').replace(/^no$/,""),ogg:!!r.canPlayType('audio/ogg;
 codecs="vorbis"').replace(/^no$/,""),wav:!!r.canPlayType('audio/wav;
 codecs="1"').replace(/^no$/,""),m4a:!!(r.canPlayType("audio/x-m4a;
")||r.canPlayType("audio/aac;
")).replace(/^no$/,
""),mp4:!!(r.canPlayType("audio/x-mp4;
")||r.canPlayType("audio/aac;
")).replace(/^no$/,""),weba:!!r.canPlayType('audio/webm;
 codecs="vorbis"').replace(/^no$/,"")
};
var y=function(b){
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
y.prototype={
load:function(){
var d=this,e=null;
if(!g){
for(var j=0;
j<d._urls.length;
j++){
var r,y;
if(d._format)r=d._format;
else if(y=d._urls[j].toLowerCase().split("?")[0],r=
(r=y.match(/.+\.([^?]+)(\?|$)/))&&2<=r.length?r:y.match(/data\:audio\/([^?]+);
/))r=r[1];
else{
d.on("loaderror");
return
}if(s[r]){
e=d._urls[j];
break
}
}if(e){
d._src=e;
if(d._webAudio){
var t=e;
if(t in b)d._duration=b[t].duration,z(d);
else{
var G=new XMLHttpRequest;
G.open("GET",t,!0);
G.responseType="arraybuffer";
G.onload=function(){
c.decodeAudioData(G.response,function(c){
c&&(b[t]=c,z(d,c))
},function(){
d.on("loaderror")
})
};
G.onerror=function(){
d._webAudio&&(d._buffer=!0,d._webAudio=!1,d._audioNode=[],delete d._gainNode,
d.load())
};
try{
G.send()
}catch(K){
G.onerror()
}
}
}else{
var S=new Audio;
d._audioNode.push(S);
S.src=e;
S._pos=0;
S.preload="auto";
S.volume=m._muted?0:d._volume*m.volume();
b[e]=d;
var L=function(){
d._duration=Math.ceil(10*S.duration)/10;
0===Object.getOwnPropertyNames(d._sprite).length&&(d._sprite={
_default:[0,1E3*d._duration]
});
d._loaded||(d._loaded=!0,d.on("load"));
d._autoplay&&d.play();
S.removeEventListener("canplaythrough",L,!1)
};
S.addEventListener("canplaythrough",L,!1);
S.load()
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
var s=0<j._pos?j._pos:g._sprite[d][0]/1E3,t=g._sprite[d][1]/1E3-j._pos,r=!(!g._loop&&!g._sprite[d][2]),y="string"===typeof e?e:
Math.round(Date.now()*Math.random())+"",z,L={
id:y,sprite:d,loop:r
};
z=setTimeout(function(){
!g._webAudio&&r&&g.stop(L.id,L.timer).play(d,L.id);
g._webAudio&&!r&&(g._nodeById(L.id).paused=!0,g._nodeById(L.id)._pos=0);
!g._webAudio&&!r&&g.stop(L.id,L.timer);
g.on("end",y)
},1E3*t);
g._onendTimer.push(z);
L.timer=g._onendTimer[g._onendTimer.length-1];
if(g._webAudio){
z=g._sprite[d][0]/1E3;
var Q=g._sprite[d][1]/1E3;
j.id=y;
j.paused=!1;
z=[r,z,Q];
Q=g._nodeById(y);
Q.bufferSource=c.createBufferSource();
Q.bufferSource.buffer=
b[g._src];
Q.bufferSource.connect(Q.panner);
Q.bufferSource.loop=z[0];
z[0]&&(Q.bufferSource.loopStart=z[1],Q.bufferSource.loopEnd=z[1]+z[2]);
Q.bufferSource.playbackRate.value=g._rate;
g._playStart=c.currentTime;
j.gain.value=g._volume;
"undefined"===typeof j.bufferSource.start?j.bufferSource.noteGrainOn(0,s,t):j.bufferSource.start(0,s,t)
}else if(4===j.readyState)j.id=y,j.currentTime=s,j.muted=m._muted,j.volume=g._volume*m.volume(),setTimeout(function(){
j.play()
},0);
else{
g._clearEndTimer(z);
var D=d,T=e,
N=function(){
g.play(D,T);
j.removeEventListener("canplaythrough",N,!1)
};
j.addEventListener("canplaythrough",N,!1);
return g
}g.on("play");
"function"===typeof e&&e(y);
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
"undefined"===typeof e.bufferSource.stop?e.bufferSource.noteOff(0):e.bufferSource.stop(0)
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
}),c;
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
e&&(d._webAudio?e.gain.value=b:e.volume=b*m.volume());
return d
}return d._volume
},
loop:function(b){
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
g++)if(e._audioNode[g].paused&&
4===e._audioNode[g].readyState)return e._webAudio?e._audioNode[g]._pos:e._audioNode[g].currentTime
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
},fade:function(b,c,d,e,g){
var m=this,j=Math.abs(b-c),s=b>c?"down":"up",j=j/0.01,r=
d/j;
if(!m._loaded)return m.on("load",function(){
m.fade(b,c,d,e,g)
}),m;
m.volume(b,g);
for(var y=1;
y<=j;
y++)(function(){
var b=Math.round(1E3*(m._volume+("up"===s?0.01:-0.01)*y))/1E3;
setTimeout(function(){
m.volume(b,g);
b===c&&e&&e()
},r*y)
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
d++)if(this._audioNode[d].id===
b){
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
this._webAudio?(e=this._setupAudioNode(),b(e)):(this.load(),e=this._audioNode[this._audioNode.length-
1],e.addEventListener("loadedmetadata",function(){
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
this._onendTimer[b]&&(clearTimeout(this._onendTimer[b]),this._onendTimer.splice(b,1))
},_setupAudioNode:function(){
var b=
this._audioNode,d=this._audioNode.length;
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
e++)c?d[e].call(this,c):d[e].call(this);
return this
},off:function(b,
c){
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
c=m._howls.indexOf(this);
null!==c&&0<=c&&m._howls.splice(c,1);
delete b[this._src]
}
};
if(d)var z=function(b,c){
b._duration=c?c.duration:b._duration;
0===Object.getOwnPropertyNames(b._sprite).length&&(b._sprite={
_default:[0,1E3*b._duration]
});

b._loaded||(b._loaded=!0,b.on("load"));
b._autoplay&&b.play()
};
"function"===typeof define&&define.amd&&define(function(){
return{
Howler:m,Howl:y
}
});
"undefined"!==typeof exports&&(exports.Howler=m,exports.Howl=y);
window.Howler=m;
window.Howl=y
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
var m=ig.$new("canvas");
m.width=b.width;
m.height=b.height;
var j=m.getContext("2d");
ig.System.SCALE.CRISP(m,j);
var r=ig.getVendorAttribute(j,"backingStorePixelRatio")||1;
ig.normalizeVendorAttribute(j,"getImageDataHD");
var t=b.width/r,G=b.height/r;
m.width=Math.ceil(t);
m.height=Math.ceil(G);
j.drawImage(b,
0,0,t,G);
return 1===r?j.getImageData(c,d,e,g):j.getImageDataHD(c,d,e,g)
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
var m=d.requires[g];
ig.modules[m]?ig.modules[m].loaded||(e=!1):(e=!1,ig._loadScript(m,d.name))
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
var g=1,e={

};
b.ig.setAnimation=function(c,d){
var m=g++;
e[m]=!0;
var j=function(){
e[m]&&(b.requestAnimationFrame(j,d),c())
};
b.requestAnimationFrame(j,d);
return m
};
b.ig.clearAnimation=function(b){
delete e[b]
}
}else b.ig.setAnimation=function(c){
return b.setInterval(c,1E3/60)
},b.ig.clearAnimation=function(c){
b.clearInterval(c)
};
var j=!1,r=/xyz/.test(function(){
xyz
})?/\bparent\b/:
/.*/;
b.ig.Class=function(){

};
var m=function(b){
var c=this.prototype,d={

},e;
for(e in b)"function"==typeof b[e]&&"function"==typeof c[e]&&r.test(b[e])?(d[e]=c[e],c[e]=function(b,c){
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
for(var A in c)g[A]="function"==typeof c[A]&&"function"==typeof e[A]&&r.test(c[A])?function(b,c){
return function(){
var d=this.parent;
this.parent=e[b];
var g=c.apply(this,arguments);
this.parent=d;
return g
}
}(A,c[A]):c[A];
d.prototype=g;
d.constructor=d;
d.extend=b.ig.Class.extend;
d.inject=m;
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
var c=this.width*b,d=this.height*b,g=ig.$new("canvas");

g.width=this.width;
g.height=this.height;
g=g.getContext("2d");
g.drawImage(this.data,0,0,this.width,this.height,0,0,this.width,this.height);
var g=g.getImageData(0,0,this.width,this.height),e=ig.$new("canvas");
e.width=c;
e.height=d;
for(var j=e.getContext("2d"),r=j.getImageData(0,0,c,d),m=0;
m<d;
m++)for(var s=0;
s<c;
s++){
var y=4*(Math.floor(m/b)*this.width+Math.floor(s/b)),z=4*(m*c+s);
r.data[z]=g.data[y];
r.data[z+1]=g.data[y+1];
r.data[z+2]=g.data[y+2];
r.data[z+3]=g.data[y+3]
}j.putImageData(r,0,0);
this.data=
e
},draw:function(b,c,d,g,e,j){
if(this.loaded){
var r=ig.system.scale;
e=(e?e:this.width)*r;
j=(j?j:this.height)*r;
ig.system.context.drawImage(this.data,d?d*r:0,g?g*r:0,e,j,ig.system.getDrawPos(b),ig.system.getDrawPos(c),e,j);
ig.Image.drawCount++
}
},drawTile:function(b,c,d,g,e,j,r){
e=e?e:g;
if(this.loaded&&!(g>this.width||e>this.height)){
var m=ig.system.scale,s=Math.floor(g*m),y=Math.floor(e*m),z=j?-1:1,u=r?-1:1;
if(j||r)ig.system.context.save(),ig.system.context.scale(z,u);
ig.system.context.drawImage(this.data,
Math.floor(d*g)%this.width*m,Math.floor(d*g/this.width)*e*m,s,y,ig.system.getDrawPos(b)*z-(j?s:0),ig.system.getDrawPos(c)*u-(r?y:0),s,y);
(j||r)&&ig.system.context.restore();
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
},draw:function(b,c,d,g){
"string"!=typeof b&&(b=b.toString());
if(-1!==b.indexOf("\n")){
b=b.split("\n");
for(var e=this.height+this.lineSpacing,j=0;
j<b.length;
j++)this.draw(b[j],c,d+j*e,g)
}else{
if(g==ig.Font.ALIGN.RIGHT||g==ig.Font.ALIGN.CENTER)j=this._widthForLine(b),c-=g==ig.Font.ALIGN.CENTER?j/2:j;
1!==this.alpha&&(ig.system.context.globalAlpha=this.alpha);
for(j=0;
j<b.length;
j++)g=b.charCodeAt(j),
c+=this._drawChar(g-this.firstChar,c,d);
1!==this.alpha&&(ig.system.context.globalAlpha=1);
ig.Image.drawCount+=b.length
}
},_drawChar:function(b,c,d){
if(!this.loaded||0>b||b>=this.indices.length)return 0;
var g=ig.system.scale,e=this.widthMap[b]*g,j=(this.height-2)*g;
ig.system.context.drawImage(this.data,this.indices[b]*g,0,e,j,ig.system.getDrawPos(c),ig.system.getDrawPos(d),e,j);
return this.widthMap[b]+this.letterSpacing
},_loadMetrics:function(b){
this.height=b.height-1;
this.widthMap=[];
this.indices=
[];
for(var c=ig.getImagePixels(b,0,b.height-1,b.width,1),d=0,g=0,e=0;
e<b.width;
e++){
var j=4*e+3;
0!=c.data[j]?g++:0==c.data[j]&&g&&(this.widthMap.push(g),this.indices.push(e-g),d++,g=0)
}this.widthMap.push(g);
this.indices.push(e-g)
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
var g=ig.prefix+b.replace(/[^\.]+$/,this.format.ext)+ig.nocache;
if(this.clips[b]){
if(c&&this.clips[b].length<ig.Sound.channels)for(c=this.clips[b].length;
c<ig.Sound.channels;
c++){
var e=new Audio(g);
e.load();

this.clips[b].push(e)
}return this.clips[b][0]
}var j=new Audio(g);
d&&(j.addEventListener("canplaythrough",function m(c){
j.removeEventListener("canplaythrough",m,!1);
d(b,!0,c)
},!1),j.addEventListener("error",function(c){
d(b,!0,c)
},!1));
j.preload="auto";
j.load();
this.clips[b]=[j];
if(c)for(c=1;
c<ig.Sound.channels;
c++)e=new Audio(g),e.load(),this.clips[b].push(e);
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
fps:30,width:320,height:240,realWidth:320,realHeight:240,scale:1,tick:0,animationId:0,newGameClass:null,running:!1,delegate:null,clock:null,canvas:null,context:null,init:function(b,c,d,g,e){
this.fps=c;
this.clock=new ig.Timer;
this.canvas=ig.$(b);
this.resize(d,g,e);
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
ig.system.canvas,d=0,g=0;
null!=c;
)d+=c.offsetLeft,g+=c.offsetTop,c=c.offsetParent;
var c=b.pageX,e=b.pageY;
b.touches&&(c=b.touches[0].clientX,e=b.touches[0].clientY);
this.mouse.x=(c-d)/ig.system.scale;
this.mouse.y=(e-g)/ig.system.scale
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
var d=ig.$(b),g=this;
d.addEventListener("touchstart",function(b){
g.touchStart(b,c)
},!1);
d.addEventListener("touchend",function(b){
g.touchEnd(b,c)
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
},jukebox:null,pausePosition:null,globalMute:!1,forceMuted:!1,muted:!1,bgmStarted:!1,bgmPlaying:!1,soundPlaying:!1,currentSoundPlaying:null,soundBuffer:[],voSoundLoaded:[],sfxSoundLoaded:[],SOUNDID:{

},voSoundsToLoad:[],sfxSoundsToLoad:[{
name:"staticSound",path:"media/audio/play/static"
},{
name:"openingSound",path:"media/audio/opening/opening"
},{
name:"kittyopeningSound",path:"media/audio/opening/kittyopening"
},
{
name:"PoolSounds_SoundButton",path:"media/audio/button"
},{
name:"PoolSounds_SoundFlawless",path:"media/audio/flawless"
},{
name:"PoolSounds_SoundScore",path:"media/audio/score"
},{
name:"PoolSounds_SoundRunner",path:"media/audio/runner"
},{
name:"PoolSounds_SoundPocket",path:"media/audio/pocket"
},{
name:"PoolSounds_SoundCueCollision",path:"media/audio/cue-collision"
},{
name:"PoolSounds_SoundCueWeakCollision",path:"media/audio/cue-weak-collision"
},{
name:"PoolSounds_SoundRack",path:"media/audio/rack"
},{
name:"PoolSounds_SoundBallCollision",
path:"media/audio/ball-collision"
},{
name:"PoolSounds_SoundCushionCollision",path:"media/audio/cushion-collision"
}],debug:!1,init:function(){
ig.ua.mobile?(this.initSfx(),this.setupJukebox()):(this.initSfx(),this.setupDesktopMusic());
this.setupWindowHandler()
},updateAudio:function(){
this.setForceMuted(ig.game.playerStats.audioMuted);
ig.game.playerStats.audioMuted?this.mute():this.unmute()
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
ig.ua.mobile?this.pausePosition=this.jukebox.player.pause():ig.music.pause();

this.bgmPlaying=!1
},playBackgroundMusic:function(){
this.bgmPlaying||(this.bgmStarted=!0,this.muted||(ig.ua.mobile?this.pausePosition?this.jukebox.player.resume(this.pausePosition):this.jukebox.player.play(this.jukebox.player.settings.spritemap.music.start,!0):ig.music.play(),this._unMuteBackgroundMusic(),this.bgmPlaying=!0))
},playSound:function(b){
if((b=this[b])&&(!this.forceMuted||!this.muted)&&!b.isPlaying)this.soundBuffer.push(b),b.play()
},stopAllAndPlaySound:function(b){
this.stopAllSounds();
this.playSound(b)
},
stopAllSounds:function(){
for(index=0;
index<this.soundBuffer.length;
index++)this.soundBuffer[index].isPlaying=!1,this.soundBuffer.splice(0,1)[0].stop()
},addSound:function(b,c,d){
var g=c+this.formats.ogg;
c+=this.formats.mp3;
this.SOUNDID[b]=b;
this[b]=d?new Howl({
urls:[g,c],onload:d
}):new Howl({
urls:[g,c]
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
this.debug&&console.log("BGM muted")
},_unMuteBackgroundMusic:function(){
this.bgmStarted&&(ig.ua.mobile?(this.pausePosition?this.jukebox.player.resume(this.pausePosition):this.jukebox.player.play(this.jukebox.player.settings.spritemap.music.start,!0),this.jukebox.player.setVolume(1)):(ig.music.volume=1,ig.music.play()),
this.debug&&console.log("BGM can play"))
},focusBlurMute:function(){
this.forceMuted||this.mute()
},focusBlurUnmute:function(){
this.forceMuted||this.unmute()
},setForceMuted:function(b){
this.forceMuted=b
},mute:function(){
this.muted||(this._muteSounds(),this._muteBackgroundMusic(),this.muted=!0)
},unmute:function(){
this.muted&&(this._unMuteSounds(),this._unMuteBackgroundMusic(),this.muted=!1)
},setupWindowHandler:function(){
"true"===getQueryVariable("webview")?($(window).focus(function(){
ig.ua.mobile&&ig.game&&
ig.game.resumeGame();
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
ig.music.add("media/audio/background.*","background")
},setupJukebox:function(){
ig.ua.mobile&&(this.jukebox=new ig.Jukebox,this.pausePosition=
this.jukebox.player.settings.spritemap.music.start)
},forceLoopBGM:function(){
if(!this.forceMuted&&this.bgmPlaying&&this.jukebox&&this.jukebox.player&&this.jukebox.player.settings.spritemap.music&&this.jukebox.player.settings.spritemap.music.loop){
if(0<=this.prevTime)if(this.jukebox.player.getCurrentTime()===this.prevTime){
if(this.silentCounter||(this.silentCounter=0),this.silentCounter++,this.jukebox.player.getCurrentTime()>=this.jukebox.player.settings.spritemap.music.end||this.silentCounter>0.0010*
ig.soundHandler.jukebox.player.settings.timeout*ig.system.fps)this.jukebox.player.pause(),this.jukebox.player.play(this.jukebox.player.settings.spritemap.music.start,!0),this.silentCounter=null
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
}
function isHidden(){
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
ig.main=function(b,c,d,g,e,j,r){
ig.system=new ig.System(b,d,g,e,j||1);
ig.input=new ig.Input;
ig.soundManager=new ig.SoundManager;
ig.music=new ig.Music;
ig.ready=!0;
ig.soundHandler=new ig.SoundHandler;
(new (r||ig.Loader)(c,ig.resources)).load()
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
},frame:0,tile:0,loopCount:0,alpha:1,angle:0,init:function(b,c,d,g){
this.sheet=b;
this.pivot={
x:b.width/2,y:b.height/2
};
this.timer=new ig.Timer;
this.frameTime=c;
this.sequence=d;

this.stop=!!g;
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
},addAnim:function(b,c,d,g){
if(!this.animSheet)throw"No animSheet to add the animation "+b+" to.";
c=new ig.Animation(this.animSheet,c,d,g);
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
},getNewVelocity:function(b,c,d,g){
return c?(b+c*ig.system.tick).limit(-g,g):d?(c=d*ig.system.tick,0<b-c?b-c:0>b+c?b+c:0):b.limit(-g,g)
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
var g=
b.pos.x+b.size.x-c.pos.x;
d?(d.vel.x=-d.vel.x*d.bounciness+(b===d?c:b).vel.x,c=ig.game.collisionMap.trace(d.pos.x,d.pos.y,d==b?-g:g,0,d.size.x,d.size.y),d.pos.x=c.pos.x):(d=(b.vel.x-c.vel.x)/2,b.vel.x=-d,c.vel.x=d,d=ig.game.collisionMap.trace(b.pos.x,b.pos.y,-g/2,0,b.size.x,b.size.y),b.pos.x=Math.floor(d.pos.x),b=ig.game.collisionMap.trace(c.pos.x,c.pos.y,g/2,0,c.size.x,c.size.y),c.pos.x=Math.ceil(b.pos.x))
};
ig.Entity.seperateOnYAxis=function(b,c,d){
var g=b.pos.y+b.size.y-c.pos.y;
if(d){
c=b===d?c:b;

d.vel.y=-d.vel.y*d.bounciness+c.vel.y;
var e=0;
d==b&&Math.abs(d.vel.y-c.vel.y)<d.minBounceVelocity&&(d.standing=!0,e=c.vel.x*ig.system.tick);
b=ig.game.collisionMap.trace(d.pos.x,d.pos.y,e,d==b?-g:g,d.size.x,d.size.y);
d.pos.y=b.pos.y;
d.pos.x=b.pos.x
}else ig.game.gravity&&(c.standing||0<b.vel.y)?(d=ig.game.collisionMap.trace(b.pos.x,b.pos.y,0,-(b.pos.y+b.size.y-c.pos.y),b.size.x,b.size.y),b.pos.y=d.pos.y,0<b.bounciness&&b.vel.y>b.minBounceVelocity?b.vel.y*=-b.bounciness:(b.standing=!0,b.vel.y=0)):(d=
(b.vel.y-c.vel.y)/2,b.vel.y=-d,c.vel.y=d,e=c.vel.x*ig.system.tick,d=ig.game.collisionMap.trace(b.pos.x,b.pos.y,e,-g/2,b.size.x,b.size.y),b.pos.y=d.pos.y,b=ig.game.collisionMap.trace(c.pos.x,c.pos.y,0,g/2,c.size.x,c.size.y),c.pos.y=b.pos.y)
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
var d=Math.floor(b/this.tilesize),g=Math.floor(c/this.tilesize);
return 0<=d&&d<this.width&&0<=g&&g<this.height?this.data[g][d]:0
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
lastSlope:1,tiledef:null,init:function(b,c,e){
this.parent(b,c);
this.tiledef=e||ig.CollisionMap.defaultTileDef;
for(var j in this.tiledef)j|0>this.lastSlope&&(this.lastSlope=j|0)
},trace:function(b,c,e,j,r,m){
var s={
collision:{
x:!1,y:!1,slope:!1
},pos:{
x:b,y:c
},tile:{
x:0,y:0
}
},y=Math.ceil((Math.max(Math.abs(e),Math.abs(j))+0.1)/this.tilesize);
if(1<y)for(var z=e/y,u=j/y,A=0;
A<y&&(z||u)&&!(this._traceStep(s,
b,c,z,u,r,m,e,j,A),b=s.pos.x,c=s.pos.y,s.collision.x&&(e=z=0),s.collision.y&&(j=u=0),s.collision.slope);
A++);
else this._traceStep(s,b,c,e,j,r,m,e,j,0);
return s
},_traceStep:function(b,c,e,j,r,m,s,y,z,u){
b.pos.x+=j;
b.pos.y+=r;
var A=0;
if(j){
var B=0<j?m:0,J=0>j?this.tilesize:0,A=Math.max(Math.floor(e/this.tilesize),0),F=Math.min(Math.ceil((e+s)/this.tilesize),this.height);
j=Math.floor((b.pos.x+B)/this.tilesize);
var t=Math.floor((c+B)/this.tilesize);
if(0<u||j==t||0>t||t>=this.width)t=-1;
if(0<=j&&j<this.width)for(var G=
A;
G<F&&!(-1!=t&&(A=this.data[G][t],1<A&&A<=this.lastSlope&&this._checkTileDef(b,A,c,e,y,z,m,s,t,G)));
G++)if(A=this.data[G][j],1==A||A>this.lastSlope||1<A&&this._checkTileDef(b,A,c,e,y,z,m,s,j,G)){
if(1<A&&A<=this.lastSlope&&b.collision.slope)break;
b.collision.x=!0;
b.tile.x=A;
c=b.pos.x=j*this.tilesize-B+J;
y=0;
break
}
}if(r){
B=0<r?s:0;
r=0>r?this.tilesize:0;
A=Math.max(Math.floor(b.pos.x/this.tilesize),0);
J=Math.min(Math.ceil((b.pos.x+m)/this.tilesize),this.width);
G=Math.floor((b.pos.y+B)/this.tilesize);

F=Math.floor((e+B)/this.tilesize);
if(0<u||G==F||0>F||F>=this.height)F=-1;
if(0<=G&&G<this.height)for(j=A;
j<J&&!(-1!=F&&(A=this.data[F][j],1<A&&A<=this.lastSlope&&this._checkTileDef(b,A,c,e,y,z,m,s,j,F)));
j++)if(A=this.data[G][j],1==A||A>this.lastSlope||1<A&&this._checkTileDef(b,A,c,e,y,z,m,s,j,G)){
if(1<A&&A<=this.lastSlope&&b.collision.slope)break;
b.collision.y=!0;
b.tile.y=A;
b.pos.y=G*this.tilesize-B+r;
break
}
}
},_checkTileDef:function(b,c,e,j,r,m,s,y,z,u){
var A=this.tiledef[c];
if(!A)return!1;
c=(A[2]-
A[0])*this.tilesize;
var B=(A[3]-A[1])*this.tilesize,J=A[4];
s=e+r+(0>B?s:0)-(z+A[0])*this.tilesize;
y=j+m+(0<c?y:0)-(u+A[1])*this.tilesize;
if(0<c*y-B*s){
if(0>r*-B+m*c)return J;
z=Math.sqrt(c*c+B*B);
u=B/z;
z=-c/z;
var F=s*u+y*z,A=u*F,F=z*F;
if(A*A+F*F>=r*r+m*m)return J||0.5>c*(y-m)-B*(s-r);
b.pos.x=e+r-A;
b.pos.y=j+m-F;
b.collision.slope={
x:c,y:B,nx:u,ny:z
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
trace:function(b,c,e,j){
return{
collision:{
x:!1,y:!1,slope:!1
},pos:{
x:b+e,y:c+j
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
var b=this.width*this.tilesize*ig.system.scale,c=this.height*this.tilesize*ig.system.scale,d=Math.ceil(b/this.chunkSize),g=Math.ceil(c/this.chunkSize);
this.preRenderedChunks=[];
for(var e=0;
e<g;
e++){
this.preRenderedChunks[e]=[];
for(var j=0;
j<d;
j++)this.preRenderedChunks[e][j]=this.preRenderChunk(j,e,j==d-1?b-j*this.chunkSize:this.chunkSize,e==g-1?c-e*this.chunkSize:this.chunkSize)
}
},preRenderChunk:function(b,
c,d,g){
var e=d/this.tilesize/ig.system.scale+1,j=g/this.tilesize/ig.system.scale+1,r=b*this.chunkSize/ig.system.scale%this.tilesize,m=c*this.chunkSize/ig.system.scale%this.tilesize;
b=Math.floor(b*this.chunkSize/this.tilesize/ig.system.scale);
c=Math.floor(c*this.chunkSize/this.tilesize/ig.system.scale);
var s=ig.$new("canvas");
s.width=d;
s.height=g;
d=ig.system.context;
ig.system.context=s.getContext("2d");
for(g=0;
g<e;
g++)for(var y=0;
y<j;
y++)if(g+b<this.width&&y+c<this.height){
var z=this.data[y+c][g+b];

z&&this.tiles.drawTile(g*this.tilesize-r,y*this.tilesize-m,z-1,this.tilesize)
}ig.system.context=d;
return s
},draw:function(){
this.tiles.loaded&&this.enabled&&(this.preRender?this.drawPreRendered():this.drawTiled())
},drawPreRendered:function(){
this.preRenderedChunks||this.preRenderMapToChunks();
var b=ig.system.getDrawPos(this.scroll.x),c=ig.system.getDrawPos(this.scroll.y);
this.repeat&&(b%=this.width*this.tilesize*ig.system.scale,c%=this.height*this.tilesize*ig.system.scale);
var d=Math.max(Math.floor(b/
this.chunkSize),0),g=Math.max(Math.floor(c/this.chunkSize),0),e=Math.ceil((b+ig.system.realWidth)/this.chunkSize),j=Math.ceil((c+ig.system.realHeight)/this.chunkSize),r=this.preRenderedChunks[0].length,m=this.preRenderedChunks.length;
this.repeat||(e=Math.min(e,r),j=Math.min(j,m));
for(var s=0;
g<j;
g++){
for(var y=0,z=d;
z<e;
z++){
var u=this.preRenderedChunks[g%m][z%r],A=-b+z*this.chunkSize-y,B=-c+g*this.chunkSize-s;
ig.system.context.drawImage(u,A,B);
ig.Image.drawCount++;
this.debugChunks&&(ig.system.context.strokeStyle=
"#f0f",ig.system.context.strokeRect(A,B,this.chunkSize,this.chunkSize));
this.repeat&&u.width<this.chunkSize&&A+u.width<ig.system.realWidth&&(y=this.chunkSize-u.width,e++)
}this.repeat&&u.height<this.chunkSize&&B+u.height<ig.system.realHeight&&(s=this.chunkSize-u.height,j++)
}
},drawTiled:function(){
for(var b=0,c=null,d=(this.scroll.x/this.tilesize).toInt(),g=(this.scroll.y/this.tilesize).toInt(),e=this.scroll.x%this.tilesize,j=this.scroll.y%this.tilesize,r=-e-this.tilesize,e=ig.system.width+this.tilesize-
e,m=ig.system.height+this.tilesize-j,s=-1,j=-j-this.tilesize;
j<m;
s++,j+=this.tilesize){
var y=s+g;
if(y>=this.height||0>y){
if(!this.repeat)continue;
y=0<y?y%this.height:(y+1)%this.height+this.height-1
}for(var z=-1,u=r;
u<e;
z++,u+=this.tilesize){
b=z+d;
if(b>=this.width||0>b){
if(!this.repeat)continue;
b=0<b?b%this.width:(b+1)%this.width+this.width-1
}if(b=this.data[y][b])(c=this.anims[b-1])?c.draw(u,j):this.tiles.drawTile(u,j,b-1,this.tilesize)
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
var g=new ig.BackgroundMap(d.tilesize,d.data,d.tilesetName);
g.anims=this.backgroundAnims[d.tilesetName]||{

};
g.repeat=d.repeat;
g.distance=d.distance;
g.foreground=!!d.foreground;
g.preRender=!!d.preRender;
g.name=
d.name;
this.backgroundMaps.push(g)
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
var g=new ig.BackgroundMap(d.tilesize,d.data,d.tilesetName);

g.anims=this.backgroundAnims[d.tilesetName]||{

};
g.repeat=d.repeat;
g.distance=d.distance;
g.foreground=!!d.foreground;
g.preRender=!!d.preRender;
g.name=d.name;
this.backgroundMaps.push(g)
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
var g=this.entities[d];
g instanceof b&&!g._killed&&c.push(g)
}return c
},spawnEntity:function(b,c,d,g){
var e="string"===typeof b?ig.global[b]:b;
if(!e)throw"Can't spawn entity of type "+b;
b=new e(c,d,g||{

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
if(!(d.type==ig.Entity.TYPE.NONE&&d.checkAgainst==ig.Entity.TYPE.NONE&&d.collides==ig.Entity.COLLIDES.NEVER))for(var g=
{

},e=Math.floor(d.pos.y/this.cellSize),j=Math.floor((d.pos.x+d.size.x)/this.cellSize)+1,r=Math.floor((d.pos.y+d.size.y)/this.cellSize)+1,m=Math.floor(d.pos.x/this.cellSize);
m<j;
m++)for(var s=e;
s<r;
s++)if(b[m])if(b[m][s]){
for(var y=b[m][s],z=0;
z<y.length;
z++)d.touches(y[z])&&!g[y[z].id]&&(g[y[z].id]=!0,ig.Entity.checkPair(d,y[z]));
y.push(d)
}else b[m][s]=[d];
else b[m]={

},b[m][s]=[d]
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
loading_CueStick:new ig.Image("media/graphics/sprites/cue_stick.png"),cueStickRad:-0.5*Math.PI,cueStickOffset:0,loadingDots:[" .     "," . .   "," . . . "],ballsAnimSheet:new ig.Image("media/graphics/splash/loading_screen.png"),bg:new ig.Image("media/graphics/backgrounds/pool_bg.jpg"),init:function(b,c){
this.parent(b,c);
this.loadingTimer=new ig.Timer;
ig.ua.mobile&&_SETTINGS.Ad.Mobile.Preroll.Enabled&&
MobileAdInGamePreroll.Initialize()
},end:function(){
this.parent();
var b=0<=document.URL.indexOf("localhost")?1E3:3E3;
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
ig.system.context.font="1px BebasNeueRegular";
ig.system.context.fillText("BebasNeueRegular",-100,-100);
ig.system.context.font="1px AvantGardeBookRegular";
ig.system.context.fillText("AvantGardeBookRegular",-100,-100);
ig.system.context.font="1px CenturyGothicBold";
ig.system.context.fillText("CenturyGothicBold",-100,-100);
this._drawStatus+=(this.status-this._drawStatus)/5;
ig.system.context.fillStyle=
"#000000";
ig.system.context.fillRect(0,0,ig.system.width,ig.system.height);
this.bg.draw(0,0);
ig.system.context.font="21px AvantGardeBookRegular";
ig.system.context.fillStyle="#F9CC00";
ig.system.context.textAlign="center";
ig.system.context.fillText("    "+_STRINGS.Splash.Loading+this.loadingDots[Math.floor(12*this._drawStatus)%3],0.5*ig.system.width,0.25*ig.system.height);
this.cueStickOffset=316*this._drawStatus;
ig.system.context.rotate(this.cueStickRad);
this.loading_CueStick.draw(-0.5*ig.system.height-
1.75*this.loading_CueStick.width+this.cueStickOffset,0.5*ig.system.width-0.5*this.loading_CueStick.height);
ig.system.context.rotate(-this.cueStickRad);
this.ballFrame=Math.floor(10*this._drawStatus)%10;
ig.system.context.drawImage(this.ballsAnimSheet.data,173*this.ballFrame,0,173,170,0.5*(ig.system.width-173),0.5*ig.system.height-127.5,173,170)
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
ig.Tween=function(b,c,d,g){
var e={

},j={

},r={

},m=0,s=!1,y=!1,z=!1;
this.duration=d;
this.paused=
this.complete=!1;
this.easing=ig.Tween.Easing.Linear.EaseNone;
this.onComplete=!1;
this.loop=this.delay=0;
this.loopCount=-1;
ig.merge(this,g);
this.loopNum=this.loopCount;
this.chain=function(b){
z=b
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
y=!0;
s=new ig.Timer;
for(var d in c)this.initEnd(d,c,j);
for(d in j)this.initStart(d,j,b,e),this.initDelta(d,r,b,j)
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
if(!y)return!1;
if(this.delay){
if(s.delta()<this.delay)return;
this.delay=0;
s.reset()
}if(this.paused||this.complete)return!1;
var c=(s.delta()+m)/this.duration,c=1<c?1:c,d=this.easing(c);
for(property in r)this.propUpdate(property,b,e,r,d);
if(1<=c){
if(0==this.loopNum||
!this.loop){
this.complete=!0;
if(this.onComplete)this.onComplete();
z&&z.start();
return!1
}if(this.loop==ig.Tween.Loop.Revert){
for(property in e)this.propSet(property,e,b);
m=0;
s.reset();
-1!=this.loopNum&&this.loopNum--
}else if(this.loop==ig.Tween.Loop.Reverse){
c={

};
d={

};
ig.merge(c,j);
ig.merge(d,e);
ig.merge(e,c);
ig.merge(j,d);
for(property in j)this.initDelta(property,r,b,j);
m=0;
s.reset();
-1!=this.loopNum&&this.loopNum--
}
}
};
this.pause=function(){
this.paused=!0;
m+=s.delta()
};
this.resume=function(){
this.paused=
!1;
s.reset()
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
var c,d=0.1,g=0.4;
if(0==b)return 0;
if(1==b)return 1;
g||(g=0.3);
!d||1>d?(d=1,c=g/4):c=g/(2*Math.PI)*Math.asin(1/d);
return-(d*Math.pow(2,10*(b-=1))*Math.sin(2*(b-c)*Math.PI/g))
};
ig.Tween.Easing.Elastic.EaseOut=function(b){
var c,d=0.1,g=0.4;
if(0==b)return 0;
if(1==b)return 1;
g||(g=0.3);
!d||1>d?(d=1,c=g/4):c=g/(2*Math.PI)*Math.asin(1/d);
return d*Math.pow(2,-10*b)*Math.sin(2*(b-c)*Math.PI/g)+1
};
ig.Tween.Easing.Elastic.EaseInOut=function(b){
var c,d=0.1,g=0.4;
if(0==b)return 0;
if(1==b)return 1;

g||(g=0.3);
!d||1>d?(d=1,c=g/4):c=g/(2*Math.PI)*Math.asin(1/d);
return 1>(b*=2)?-0.5*d*Math.pow(2,10*(b-=1))*Math.sin(2*(b-c)*Math.PI/g):0.5*d*Math.pow(2,-10*(b-=1))*Math.sin(2*(b-c)*Math.PI/g)+1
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
resources:["media/audio/background.mp3","media/audio/background.ogg"],autoplay:!1,spritemap:{
music:{
start:0,end:16,loop:!0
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
c,d,g){
var e=ig.$new("div");
e.id=b;
document.body.appendChild(e);
$("#"+e.id).css("float","left");
$("#"+e.id).css("position","absolute");
if(ig.ua.mobile){
var j=window.innerHeight/mobileHeight,r=window.innerWidth/mobileWidth;
$("#"+e.id).css("left",this.pos.x*r);
$("#"+e.id).css("top",this.pos.y*j);
$("#"+e.id).css("width",this.size.x*r);
$("#"+e.id).css("height",this.size.y*j)
}else j=w/2-destW/2,r=h/2-destH/2,console.log(j,r),$("#"+e.id).css("left",j+this.pos.x*multiplier),$("#"+e.id).css("top",r+this.pos.y*
multiplier),$("#"+e.id).css("width",this.size.x*multiplier),$("#"+e.id).css("height",this.size.y*multiplier);
g?$("#"+e.id).html("<a target='_blank' href='"+c+"'><img style='width:100%;
height:100%' src='"+d+"'></a>"):$("#"+e.id).html("<a href='"+c+"'><img style='width:100%;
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
}catch(g){
console.log(g)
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
},createClickableOutboundLayer:function(b,c,d,g){
var e=ig.$new("div");
e.id=b;
document.body.appendChild(e);
$("#"+e.id).css("float","left");
$("#"+e.id).css("position","absolute");
if(ig.ua.mobile){
var j=window.innerHeight/mobileHeight,r=window.innerWidth/
mobileWidth;
$("#"+e.id).css("left",this.pos.x*r);
$("#"+e.id).css("top",this.pos.y*j);
$("#"+e.id).css("width",this.size.x*r);
$("#"+e.id).css("height",this.size.y*j)
}else j=w/2-destW/2,r=h/2-destH/2,console.log(j,r),$("#"+e.id).css("left",j+this.pos.x*multiplier),$("#"+e.id).css("top",r+this.pos.y*multiplier),$("#"+e.id).css("width",this.size.x*multiplier),$("#"+e.id).css("height",this.size.y*multiplier);
g?$("#"+e.id).html("<a target='_blank' href='"+c+"'><img style='width:100%;
height:100%' src='"+
d+"'></a>"):$("#"+e.id).html("<a href='"+c+"'><img style='width:100%;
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
gravityFactor:0,logo:new ig.AnimationSheet("media/graphics/sprites/btn_more_games.png",191,49),size:{
x:191,y:49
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
},createClickableOutboundLayer:function(b,c,d,g){
var e=ig.$new("div");
e.id=b;
document.body.appendChild(e);
$("#"+e.id).css("float","left");
$("#"+e.id).css("position","absolute");
if(ig.ua.mobile){
var j=window.innerHeight/mobileHeight,r=window.innerWidth/mobileWidth;
$("#"+e.id).css("left",this.pos.x*r);
$("#"+e.id).css("top",this.pos.y*j);
$("#"+e.id).css("width",this.size.x*r);
$("#"+e.id).css("height",this.size.y*j)
}else j=document.getElementById("game").offsetLeft,
r=document.getElementById("game").offsetTop,$("#"+e.id).css("left",j+this.pos.x*multiplier),$("#"+e.id).css("top",r+this.pos.y*multiplier),$("#"+e.id).css("width",this.size.x*multiplier),$("#"+e.id).css("height",this.size.y*multiplier);
g?$("#"+e.id).html("<a target='_blank' href='"+c+"'><img style='width:100%;
height:100%' src='"+d+"'></a>"):$("#"+e.id).html("<a href='"+c+"'><img style='width:100%;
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
for(var d=Array(b||0),j=0;
j<b;
++j)d[j]=0;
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
}function g(){
g.b2Collision.apply(this,arguments)
}function e(){
e.b2ContactID.apply(this,arguments);
this.constructor===e&&this.b2ContactID.apply(this,arguments)
}function j(){
j.b2ContactPoint.apply(this,arguments)
}function r(){
r.b2Distance.apply(this,arguments)
}function m(){
m.b2DistanceInput.apply(this,
arguments)
}function s(){
s.b2DistanceOutput.apply(this,arguments)
}function y(){
y.b2DistanceProxy.apply(this,arguments)
}function z(){
z.b2DynamicTree.apply(this,arguments);
this.constructor===z&&this.b2DynamicTree.apply(this,arguments)
}function u(){
u.b2DynamicTreeBroadPhase.apply(this,arguments)
}function A(){
A.b2DynamicTreeNode.apply(this,arguments)
}function B(){
B.b2DynamicTreePair.apply(this,arguments)
}function J(){
J.b2Manifold.apply(this,arguments);
this.constructor===J&&this.b2Manifold.apply(this,arguments)
}
function F(){
F.b2ManifoldPoint.apply(this,arguments);
this.constructor===F&&this.b2ManifoldPoint.apply(this,arguments)
}function t(){
t.b2Point.apply(this,arguments)
}function G(){
G.b2RayCastInput.apply(this,arguments);
this.constructor===G&&this.b2RayCastInput.apply(this,arguments)
}function K(){
K.b2RayCastOutput.apply(this,arguments)
}function S(){
S.b2Segment.apply(this,arguments)
}function L(){
L.b2SeparationFunction.apply(this,arguments)
}function Q(){
Q.b2Simplex.apply(this,arguments);
this.constructor===
Q&&this.b2Simplex.apply(this,arguments)
}function D(){
D.b2SimplexCache.apply(this,arguments)
}function T(){
T.b2SimplexVertex.apply(this,arguments)
}function N(){
N.b2TimeOfImpact.apply(this,arguments)
}function O(){
O.b2TOIInput.apply(this,arguments)
}function X(){
X.b2WorldManifold.apply(this,arguments);
this.constructor===X&&this.b2WorldManifold.apply(this,arguments)
}function U(){
U.ClipVertex.apply(this,arguments)
}function n(){
n.Features.apply(this,arguments)
}function x(){
x.b2CircleShape.apply(this,arguments);

this.constructor===x&&this.b2CircleShape.apply(this,arguments)
}function E(){
E.b2EdgeChainDef.apply(this,arguments);
this.constructor===E&&this.b2EdgeChainDef.apply(this,arguments)
}function v(){
v.b2EdgeShape.apply(this,arguments);
this.constructor===v&&this.b2EdgeShape.apply(this,arguments)
}function M(){
M.b2MassData.apply(this,arguments)
}function I(){
I.b2PolygonShape.apply(this,arguments);
this.constructor===I&&this.b2PolygonShape.apply(this,arguments)
}function H(){
H.b2Shape.apply(this,arguments);
this.constructor===
H&&this.b2Shape.apply(this,arguments)
}function f(){
f.b2Color.apply(this,arguments);
this.constructor===f&&this.b2Color.apply(this,arguments)
}function q(){
q.b2Settings.apply(this,arguments)
}function P(){
P.b2Mat22.apply(this,arguments);
this.constructor===P&&this.b2Mat22.apply(this,arguments)
}function p(){
p.b2Mat33.apply(this,arguments);
this.constructor===p&&this.b2Mat33.apply(this,arguments)
}function C(){
C.b2Math.apply(this,arguments)
}function Z(){
Z.b2Sweep.apply(this,arguments)
}function da(){
da.b2Transform.apply(this,
arguments);
this.constructor===da&&this.b2Transform.apply(this,arguments)
}function ga(){
ga.b2Vec2.apply(this,arguments);
this.constructor===ga&&this.b2Vec2.apply(this,arguments)
}function aa(){
aa.b2Vec3.apply(this,arguments);
this.constructor===aa&&this.b2Vec3.apply(this,arguments)
}function l(){
l.b2Body.apply(this,arguments);
this.constructor===l&&this.b2Body.apply(this,arguments)
}function ka(){
ka.b2BodyDef.apply(this,arguments);
this.constructor===ka&&this.b2BodyDef.apply(this,arguments)
}function xb(){
xb.b2ContactFilter.apply(this,
arguments)
}function pa(){
pa.b2ContactImpulse.apply(this,arguments)
}function yb(){
yb.b2ContactListener.apply(this,arguments)
}function $a(){
$a.b2ContactManager.apply(this,arguments);
this.constructor===$a&&this.b2ContactManager.apply(this,arguments)
}function Ka(){
Ka.b2DebugDraw.apply(this,arguments);
this.constructor===Ka&&this.b2DebugDraw.apply(this,arguments)
}function zb(){
zb.b2DestructionListener.apply(this,arguments)
}function Ab(){
Ab.b2FilterData.apply(this,arguments)
}function ab(){
ab.b2Fixture.apply(this,
arguments);
this.constructor===ab&&this.b2Fixture.apply(this,arguments)
}function bb(){
bb.b2FixtureDef.apply(this,arguments);
this.constructor===bb&&this.b2FixtureDef.apply(this,arguments)
}function cb(){
cb.b2Island.apply(this,arguments);
this.constructor===cb&&this.b2Island.apply(this,arguments)
}function Bb(){
Bb.b2TimeStep.apply(this,arguments)
}function db(){
db.b2World.apply(this,arguments);
this.constructor===db&&this.b2World.apply(this,arguments)
}function Ba(){
Ba.b2CircleContact.apply(this,arguments)
}
function La(){
La.b2Contact.apply(this,arguments);
this.constructor===La&&this.b2Contact.apply(this,arguments)
}function Ma(){
Ma.b2ContactConstraint.apply(this,arguments);
this.constructor===Ma&&this.b2ContactConstraint.apply(this,arguments)
}function Cb(){
Cb.b2ContactConstraintPoint.apply(this,arguments)
}function Na(){
Na.b2ContactEdge.apply(this,arguments)
}function ca(){
ca.b2ContactFactory.apply(this,arguments);
this.constructor===ca&&this.b2ContactFactory.apply(this,arguments)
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
}function fa(){
fa.b2NullContact.apply(this,arguments);
this.constructor===fa&&this.b2NullContact.apply(this,arguments)
}function ra(){
ra.b2PolyAndCircleContact.apply(this,arguments)
}function Ea(){
Ea.b2PolyAndEdgeContact.apply(this,arguments)
}function Oa(){
Oa.b2PolygonContact.apply(this,
arguments)
}function ta(){
ta.b2PositionSolverManifold.apply(this,arguments);
this.constructor===ta&&this.b2PositionSolverManifold.apply(this,arguments)
}function eb(){
eb.b2BuoyancyController.apply(this,arguments)
}function Y(){
Y.b2ConstantAccelController.apply(this,arguments)
}function Qb(){
Qb.b2ConstantForceController.apply(this,arguments)
}function tb(){
tb.b2Controller.apply(this,arguments)
}function sb(){
sb.b2ControllerEdge.apply(this,arguments)
}function la(){
la.b2GravityController.apply(this,arguments)
}
function fb(){
fb.b2TensorDampingController.apply(this,arguments)
}function Pa(){
Pa.b2DistanceJoint.apply(this,arguments);
this.constructor===Pa&&this.b2DistanceJoint.apply(this,arguments)
}function Qa(){
Qa.b2DistanceJointDef.apply(this,arguments);
this.constructor===Qa&&this.b2DistanceJointDef.apply(this,arguments)
}function gb(){
gb.b2FrictionJoint.apply(this,arguments);
this.constructor===gb&&this.b2FrictionJoint.apply(this,arguments)
}function hb(){
hb.b2FrictionJointDef.apply(this,arguments);
this.constructor===
hb&&this.b2FrictionJointDef.apply(this,arguments)
}function ib(){
ib.b2GearJoint.apply(this,arguments);
this.constructor===ib&&this.b2GearJoint.apply(this,arguments)
}function jb(){
jb.b2GearJointDef.apply(this,arguments);
this.constructor===jb&&this.b2GearJointDef.apply(this,arguments)
}function kb(){
kb.b2Jacobian.apply(this,arguments)
}function Ra(){
Ra.b2Joint.apply(this,arguments);
this.constructor===Ra&&this.b2Joint.apply(this,arguments)
}function Fa(){
Fa.b2JointDef.apply(this,arguments);
this.constructor===
Fa&&this.b2JointDef.apply(this,arguments)
}function lb(){
lb.b2JointEdge.apply(this,arguments)
}function mb(){
mb.b2LineJoint.apply(this,arguments);
this.constructor===mb&&this.b2LineJoint.apply(this,arguments)
}function nb(){
nb.b2LineJointDef.apply(this,arguments);
this.constructor===nb&&this.b2LineJointDef.apply(this,arguments)
}function ob(){
ob.b2MouseJoint.apply(this,arguments);
this.constructor===ob&&this.b2MouseJoint.apply(this,arguments)
}function Sa(){
Sa.b2MouseJointDef.apply(this,arguments);
this.constructor===
Sa&&this.b2MouseJointDef.apply(this,arguments)
}function Ta(){
Ta.b2PrismaticJoint.apply(this,arguments);
this.constructor===Ta&&this.b2PrismaticJoint.apply(this,arguments)
}function pb(){
pb.b2PrismaticJointDef.apply(this,arguments);
this.constructor===pb&&this.b2PrismaticJointDef.apply(this,arguments)
}function W(){
W.b2PulleyJoint.apply(this,arguments);
this.constructor===W&&this.b2PulleyJoint.apply(this,arguments)
}function ua(){
ua.b2PulleyJointDef.apply(this,arguments);
this.constructor===ua&&this.b2PulleyJointDef.apply(this,
arguments)
}function Wa(){
Wa.b2RevoluteJoint.apply(this,arguments);
this.constructor===Wa&&this.b2RevoluteJoint.apply(this,arguments)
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
Box2D.Collision.b2Collision=g;
Box2D.Collision.b2ContactID=e;
Box2D.Collision.b2ContactPoint=j;
Box2D.Collision.b2Distance=r;
Box2D.Collision.b2DistanceInput=m;
Box2D.Collision.b2DistanceOutput=s;
Box2D.Collision.b2DistanceProxy=y;
Box2D.Collision.b2DynamicTree=z;
Box2D.Collision.b2DynamicTreeBroadPhase=u;
Box2D.Collision.b2DynamicTreeNode=A;
Box2D.Collision.b2DynamicTreePair=B;
Box2D.Collision.b2Manifold=
J;
Box2D.Collision.b2ManifoldPoint=F;
Box2D.Collision.b2Point=t;
Box2D.Collision.b2RayCastInput=G;
Box2D.Collision.b2RayCastOutput=K;
Box2D.Collision.b2Segment=S;
Box2D.Collision.b2SeparationFunction=L;
Box2D.Collision.b2Simplex=Q;
Box2D.Collision.b2SimplexCache=D;
Box2D.Collision.b2SimplexVertex=T;
Box2D.Collision.b2TimeOfImpact=N;
Box2D.Collision.b2TOIInput=O;
Box2D.Collision.b2WorldManifold=X;
Box2D.Collision.ClipVertex=U;
Box2D.Collision.Features=n;
Box2D.Collision.Shapes.b2CircleShape=x;
Box2D.Collision.Shapes.b2EdgeChainDef=
E;
Box2D.Collision.Shapes.b2EdgeShape=v;
Box2D.Collision.Shapes.b2MassData=M;
Box2D.Collision.Shapes.b2PolygonShape=I;
Box2D.Collision.Shapes.b2Shape=H;
Box2D.Common.b2internal="Box2D.Common.b2internal";
Box2D.Common.b2Color=f;
Box2D.Common.b2Settings=q;
Box2D.Common.Math.b2Mat22=P;
Box2D.Common.Math.b2Mat33=p;
Box2D.Common.Math.b2Math=C;
Box2D.Common.Math.b2Sweep=Z;
Box2D.Common.Math.b2Transform=da;
Box2D.Common.Math.b2Vec2=ga;
Box2D.Common.Math.b2Vec3=aa;
Box2D.Dynamics.b2Body=l;
Box2D.Dynamics.b2BodyDef=ka;
Box2D.Dynamics.b2ContactFilter=
xb;
Box2D.Dynamics.b2ContactImpulse=pa;
Box2D.Dynamics.b2ContactListener=yb;
Box2D.Dynamics.b2ContactManager=$a;
Box2D.Dynamics.b2DebugDraw=Ka;
Box2D.Dynamics.b2DestructionListener=zb;
Box2D.Dynamics.b2FilterData=Ab;
Box2D.Dynamics.b2Fixture=ab;
Box2D.Dynamics.b2FixtureDef=bb;
Box2D.Dynamics.b2Island=cb;
Box2D.Dynamics.b2TimeStep=Bb;
Box2D.Dynamics.b2World=db;
Box2D.Dynamics.Contacts.b2CircleContact=Ba;
Box2D.Dynamics.Contacts.b2Contact=La;
Box2D.Dynamics.Contacts.b2ContactConstraint=Ma;
Box2D.Dynamics.Contacts.b2ContactConstraintPoint=
Cb;
Box2D.Dynamics.Contacts.b2ContactEdge=Na;
Box2D.Dynamics.Contacts.b2ContactFactory=ca;
Box2D.Dynamics.Contacts.b2ContactRegister=Ca;
Box2D.Dynamics.Contacts.b2ContactResult=qa;
Box2D.Dynamics.Contacts.b2ContactSolver=va;
Box2D.Dynamics.Contacts.b2EdgeAndCircleContact=Da;
Box2D.Dynamics.Contacts.b2NullContact=fa;
Box2D.Dynamics.Contacts.b2PolyAndCircleContact=ra;
Box2D.Dynamics.Contacts.b2PolyAndEdgeContact=Ea;
Box2D.Dynamics.Contacts.b2PolygonContact=Oa;
Box2D.Dynamics.Contacts.b2PositionSolverManifold=
ta;
Box2D.Dynamics.Controllers.b2BuoyancyController=eb;
Box2D.Dynamics.Controllers.b2ConstantAccelController=Y;
Box2D.Dynamics.Controllers.b2ConstantForceController=Qb;
Box2D.Dynamics.Controllers.b2Controller=tb;
Box2D.Dynamics.Controllers.b2ControllerEdge=sb;
Box2D.Dynamics.Controllers.b2GravityController=la;
Box2D.Dynamics.Controllers.b2TensorDampingController=fb;
Box2D.Dynamics.Joints.b2DistanceJoint=Pa;
Box2D.Dynamics.Joints.b2DistanceJointDef=Qa;
Box2D.Dynamics.Joints.b2FrictionJoint=gb;
Box2D.Dynamics.Joints.b2FrictionJointDef=
hb;
Box2D.Dynamics.Joints.b2GearJoint=ib;
Box2D.Dynamics.Joints.b2GearJointDef=jb;
Box2D.Dynamics.Joints.b2Jacobian=kb;
Box2D.Dynamics.Joints.b2Joint=Ra;
Box2D.Dynamics.Joints.b2JointDef=Fa;
Box2D.Dynamics.Joints.b2JointEdge=lb;
Box2D.Dynamics.Joints.b2LineJoint=mb;
Box2D.Dynamics.Joints.b2LineJointDef=nb;
Box2D.Dynamics.Joints.b2MouseJoint=ob;
Box2D.Dynamics.Joints.b2MouseJointDef=Sa;
Box2D.Dynamics.Joints.b2PrismaticJoint=Ta;
Box2D.Dynamics.Joints.b2PrismaticJointDef=pb;
Box2D.Dynamics.Joints.b2PulleyJoint=
W;
Box2D.Dynamics.Joints.b2PulleyJointDef=ua;
Box2D.Dynamics.Joints.b2RevoluteJoint=Wa;
Box2D.Dynamics.Joints.b2RevoluteJointDef=oa;
Box2D.Dynamics.Joints.b2WeldJoint=wa;
Box2D.Dynamics.Joints.b2WeldJointDef=xa
})();
Box2D.postDefs=[];

(function(){
var b=Box2D.Collision.Shapes.b2CircleShape,c=Box2D.Collision.Shapes.b2PolygonShape,d=Box2D.Collision.Shapes.b2Shape,g=Box2D.Common.b2Settings,e=Box2D.Common.Math.b2Math,j=Box2D.Common.Math.b2Sweep,r=Box2D.Common.Math.b2Transform,m=Box2D.Common.Math.b2Vec2,s=Box2D.Collision.b2AABB,y=Box2D.Collision.b2Bound,z=Box2D.Collision.b2BoundValues,u=Box2D.Collision.b2Collision,A=Box2D.Collision.b2ContactID,B=Box2D.Collision.b2ContactPoint,J=Box2D.Collision.b2Distance,F=Box2D.Collision.b2DistanceInput,
t=Box2D.Collision.b2DistanceOutput,G=Box2D.Collision.b2DistanceProxy,K=Box2D.Collision.b2DynamicTree,S=Box2D.Collision.b2DynamicTreeBroadPhase,L=Box2D.Collision.b2DynamicTreeNode,Q=Box2D.Collision.b2DynamicTreePair,D=Box2D.Collision.b2Manifold,T=Box2D.Collision.b2ManifoldPoint,N=Box2D.Collision.b2Point,O=Box2D.Collision.b2RayCastInput,X=Box2D.Collision.b2RayCastOutput,U=Box2D.Collision.b2Segment,n=Box2D.Collision.b2SeparationFunction,x=Box2D.Collision.b2Simplex,E=Box2D.Collision.b2SimplexCache,v=
Box2D.Collision.b2SimplexVertex,M=Box2D.Collision.b2TimeOfImpact,I=Box2D.Collision.b2TOIInput,H=Box2D.Collision.b2WorldManifold,f=Box2D.Collision.ClipVertex,q=Box2D.Collision.Features,P=Box2D.Collision.IBroadPhase;
s.b2AABB=function(){
this.lowerBound=new m;
this.upperBound=new m
};
s.prototype.IsValid=function(){
var b=this.upperBound.y-this.lowerBound.y;
return 0<=this.upperBound.x-this.lowerBound.x&&0<=b&&this.lowerBound.IsValid()&&this.upperBound.IsValid()
};
s.prototype.GetCenter=function(){
return new m((this.lowerBound.x+
this.upperBound.x)/2,(this.lowerBound.y+this.upperBound.y)/2)
};
s.prototype.GetExtents=function(){
return new m((this.upperBound.x-this.lowerBound.x)/2,(this.upperBound.y-this.lowerBound.y)/2)
};
s.prototype.Contains=function(b){
return this.lowerBound.x<=b.lowerBound.x&&this.lowerBound.y<=b.lowerBound.y&&b.upperBound.x<=this.upperBound.x&&b.upperBound.y<=this.upperBound.y
};
s.prototype.RayCast=function(b,c){
var f=-Number.MAX_VALUE,d=Number.MAX_VALUE,n=c.p1.x,e=c.p1.y,l=c.p2.x-c.p1.x,q=c.p2.y-c.p1.y,g=
Math.abs(q),m=b.normal,j=0,v=0,x=0;
if(Math.abs(l)<Number.MIN_VALUE){
if(n<this.lowerBound.x||this.upperBound.x<n)return!1
}else if(j=1/l,v=(this.lowerBound.x-n)*j,j*=this.upperBound.x-n,x=-1,v>j&&(x=v,v=j,j=x,x=1),v>f&&(m.x=x,m.y=0,f=v),d=Math.min(d,j),f>d)return!1;
if(g<Number.MIN_VALUE){
if(e<this.lowerBound.y||this.upperBound.y<e)return!1
}else if(j=1/q,v=(this.lowerBound.y-e)*j,j*=this.upperBound.y-e,x=-1,v>j&&(x=v,v=j,j=x,x=1),v>f&&(m.y=x,m.x=0,f=v),d=Math.min(d,j),f>d)return!1;
b.fraction=f;
return!0
};

s.prototype.TestOverlap=function(b){
var c=b.lowerBound.y-this.upperBound.y,f=this.lowerBound.y-b.upperBound.y;
return 0<b.lowerBound.x-this.upperBound.x||0<c||0<this.lowerBound.x-b.upperBound.x||0<f?!1:!0
};
s.Combine=function(b,c){
var f=new s;
f.Combine(b,c);
return f
};
s.prototype.Combine=function(b,c){
this.lowerBound.x=Math.min(b.lowerBound.x,c.lowerBound.x);
this.lowerBound.y=Math.min(b.lowerBound.y,c.lowerBound.y);
this.upperBound.x=Math.max(b.upperBound.x,c.upperBound.x);
this.upperBound.y=Math.max(b.upperBound.y,
c.upperBound.y)
};
y.b2Bound=function(){

};
y.prototype.IsLower=function(){
return 0==(this.value&1)
};
y.prototype.IsUpper=function(){
return 1==(this.value&1)
};
y.prototype.Swap=function(b){
var c=this.value,f=this.proxy,d=this.stabbingCount;
this.value=b.value;
this.proxy=b.proxy;
this.stabbingCount=b.stabbingCount;
b.value=c;
b.proxy=f;
b.stabbingCount=d
};
z.b2BoundValues=function(){

};
z.prototype.b2BoundValues=function(){
this.lowerValues=new Vector_a2j_Number;
this.lowerValues[0]=0;
this.lowerValues[1]=0;
this.upperValues=
new Vector_a2j_Number;
this.upperValues[0]=0;
this.upperValues[1]=0
};
u.b2Collision=function(){

};
u.ClipSegmentToLine=function(b,c,f,d){
void 0===d&&(d=0);
var n,e=0;
n=c[0];
var l=n.v;
n=c[1];
var q=n.v,g=f.x*l.x+f.y*l.y-d;
n=f.x*q.x+f.y*q.y-d;
0>=g&&b[e++].Set(c[0]);
0>=n&&b[e++].Set(c[1]);
0>g*n&&(f=g/(g-n),n=b[e],n=n.v,n.x=l.x+f*(q.x-l.x),n.y=l.y+f*(q.y-l.y),n=b[e],n.id=(0<g?c[0]:c[1]).id,++e);
return e
};
u.EdgeSeparation=function(b,c,f,d,n){
void 0===f&&(f=0);
parseInt(b.m_vertexCount);
var e=b.m_vertices;
b=b.m_normals;

var l=parseInt(d.m_vertexCount),q=d.m_vertices,g,m;
g=c.R;
m=b[f];
b=g.col1.x*m.x+g.col2.x*m.y;
d=g.col1.y*m.x+g.col2.y*m.y;
g=n.R;
var j=g.col1.x*b+g.col1.y*d;
g=g.col2.x*b+g.col2.y*d;
for(var v=0,x=Number.MAX_VALUE,P=0;
P<l;
++P)m=q[P],m=m.x*j+m.y*g,m<x&&(x=m,v=P);
m=e[f];
g=c.R;
f=c.position.x+(g.col1.x*m.x+g.col2.x*m.y);
c=c.position.y+(g.col1.y*m.x+g.col2.y*m.y);
m=q[v];
g=n.R;
e=n.position.x+(g.col1.x*m.x+g.col2.x*m.y);
n=n.position.y+(g.col1.y*m.x+g.col2.y*m.y);
return(e-f)*b+(n-c)*d
};
u.FindMaxSeparation=function(b,
c,f,d,n){
var e=parseInt(c.m_vertexCount),l=c.m_normals,q,g;
g=n.R;
q=d.m_centroid;
var m=n.position.x+(g.col1.x*q.x+g.col2.x*q.y),j=n.position.y+(g.col1.y*q.x+g.col2.y*q.y);
g=f.R;
q=c.m_centroid;
m-=f.position.x+(g.col1.x*q.x+g.col2.x*q.y);
j-=f.position.y+(g.col1.y*q.x+g.col2.y*q.y);
g=m*f.R.col1.x+j*f.R.col1.y;
for(var j=m*f.R.col2.x+j*f.R.col2.y,m=0,v=-Number.MAX_VALUE,x=0;
x<e;
++x)q=l[x],q=q.x*g+q.y*j,q>v&&(v=q,m=x);
l=u.EdgeSeparation(c,f,m,d,n);
q=parseInt(0<=m-1?m-1:e-1);
g=u.EdgeSeparation(c,f,q,d,n);

var j=parseInt(m+1<e?m+1:0),v=u.EdgeSeparation(c,f,j,d,n),P=0,t=0;
if(g>l&&g>v)t=-1,x=q,P=g;
else if(v>l)t=1,x=j,P=v;
else return b[0]=m,l;
for(;
)if(m=-1==t?0<=x-1?x-1:e-1:x+1<e?x+1:0,l=u.EdgeSeparation(c,f,m,d,n),l>P)x=m,P=l;
else break;
b[0]=x;
return P
};
u.FindIncidentEdge=function(b,c,f,d,n,e){
void 0===d&&(d=0);
parseInt(c.m_vertexCount);
var l=c.m_normals,q=parseInt(n.m_vertexCount);
c=n.m_vertices;
n=n.m_normals;
var g;
g=f.R;
f=l[d];
var l=g.col1.x*f.x+g.col2.x*f.y,m=g.col1.y*f.x+g.col2.y*f.y;
g=e.R;
f=g.col1.x*
l+g.col1.y*m;
m=g.col2.x*l+g.col2.y*m;
l=f;
g=0;
for(var j=Number.MAX_VALUE,v=0;
v<q;
++v)f=n[v],f=l*f.x+m*f.y,f<j&&(j=f,g=v);
n=parseInt(g);
l=parseInt(n+1<q?n+1:0);
q=b[0];
f=c[n];
g=e.R;
q.v.x=e.position.x+(g.col1.x*f.x+g.col2.x*f.y);
q.v.y=e.position.y+(g.col1.y*f.x+g.col2.y*f.y);
q.id.features.referenceEdge=d;
q.id.features.incidentEdge=n;
q.id.features.incidentVertex=0;
q=b[1];
f=c[l];
g=e.R;
q.v.x=e.position.x+(g.col1.x*f.x+g.col2.x*f.y);
q.v.y=e.position.y+(g.col1.y*f.x+g.col2.y*f.y);
q.id.features.referenceEdge=
d;
q.id.features.incidentEdge=l;
q.id.features.incidentVertex=1
};
u.MakeClipPointVector=function(){
var b=new Vector(2);
b[0]=new f;
b[1]=new f;
return b
};
u.CollidePolygons=function(b,c,f,d,n){
var e;
b.m_pointCount=0;
var l=c.m_radius+d.m_radius;
u.s_edgeAO[0]=0;
var q=u.FindMaxSeparation(u.s_edgeAO,c,f,d,n);
e=u.s_edgeAO[0];
if(!(q>l)){
var m;
u.s_edgeBO[0]=0;
var j=u.FindMaxSeparation(u.s_edgeBO,d,n,c,f);
m=u.s_edgeBO[0];
if(!(j>l)){
var v=0,x=0;
j>0.98*q+0.0010?(q=d,d=c,c=n,v=m,b.m_type=D.e_faceB,x=1):(q=c,c=f,f=
n,v=e,b.m_type=D.e_faceA,x=0);
e=u.s_incidentEdge;
u.FindIncidentEdge(e,q,c,v,d,f);
m=parseInt(q.m_vertexCount);
n=q.m_vertices;
var q=n[v],P;
P=v+1<m?n[parseInt(v+1)]:n[0];
v=u.s_localTangent;
v.Set(P.x-q.x,P.y-q.y);
v.Normalize();
n=u.s_localNormal;
n.x=v.y;
n.y=-v.x;
d=u.s_planePoint;
d.Set(0.5*(q.x+P.x),0.5*(q.y+P.y));
j=u.s_tangent;
m=c.R;
j.x=m.col1.x*v.x+m.col2.x*v.y;
j.y=m.col1.y*v.x+m.col2.y*v.y;
var t=u.s_tangent2;
t.x=-j.x;
t.y=-j.y;
v=u.s_normal;
v.x=j.y;
v.y=-j.x;
var E=u.s_v11,H=u.s_v12;
E.x=c.position.x+(m.col1.x*
q.x+m.col2.x*q.y);
E.y=c.position.y+(m.col1.y*q.x+m.col2.y*q.y);
H.x=c.position.x+(m.col1.x*P.x+m.col2.x*P.y);
H.y=c.position.y+(m.col1.y*P.x+m.col2.y*P.y);
c=v.x*E.x+v.y*E.y;
m=j.x*H.x+j.y*H.y+l;
P=u.s_clipPoints1;
q=u.s_clipPoints2;
H=u.ClipSegmentToLine(P,e,t,-j.x*E.x-j.y*E.y+l);
if(!(2>H)&&(H=u.ClipSegmentToLine(q,P,j,m),!(2>H))){
b.m_localPlaneNormal.SetV(n);
b.m_localPoint.SetV(d);
for(d=n=0;
d<g.b2_maxManifoldPoints;
++d)e=q[d],v.x*e.v.x+v.y*e.v.y-c<=l&&(j=b.m_points[n],m=f.R,t=e.v.x-f.position.x,E=e.v.y-
f.position.y,j.m_localPoint.x=t*m.col1.x+E*m.col1.y,j.m_localPoint.y=t*m.col2.x+E*m.col2.y,j.m_id.Set(e.id),j.m_id.features.flip=x,++n);
b.m_pointCount=n
}
}
}
};
u.CollideCircles=function(b,c,f,d,n){
b.m_pointCount=0;
var e,l;
e=f.R;
l=c.m_p;
var q=f.position.x+(e.col1.x*l.x+e.col2.x*l.y);
f=f.position.y+(e.col1.y*l.x+e.col2.y*l.y);
e=n.R;
l=d.m_p;
q=n.position.x+(e.col1.x*l.x+e.col2.x*l.y)-q;
n=n.position.y+(e.col1.y*l.x+e.col2.y*l.y)-f;
e=c.m_radius+d.m_radius;
q*q+n*n>e*e||(b.m_type=D.e_circles,b.m_localPoint.SetV(c.m_p),
b.m_localPlaneNormal.SetZero(),b.m_pointCount=1,b.m_points[0].m_localPoint.SetV(d.m_p),b.m_points[0].m_id.key=0)
};
u.CollidePolygonAndCircle=function(b,c,f,d,n){
var e=b.m_pointCount=0,l=0,q,g;
g=n.R;
q=d.m_p;
var m=n.position.y+(g.col1.y*q.x+g.col2.y*q.y),e=n.position.x+(g.col1.x*q.x+g.col2.x*q.y)-f.position.x,l=m-f.position.y;
g=f.R;
f=e*g.col1.x+l*g.col1.y;
g=e*g.col2.x+l*g.col2.y;
var j=0,m=-Number.MAX_VALUE;
n=c.m_radius+d.m_radius;
var v=parseInt(c.m_vertexCount),x=c.m_vertices;
c=c.m_normals;
for(var P=
0;
P<v;
++P){
q=x[P];
e=f-q.x;
l=g-q.y;
q=c[P];
e=q.x*e+q.y*l;
if(e>n)return;
e>m&&(m=e,j=P)
}e=parseInt(j);
l=parseInt(e+1<v?e+1:0);
q=x[e];
x=x[l];
if(m<Number.MIN_VALUE)b.m_pointCount=1,b.m_type=D.e_faceA,b.m_localPlaneNormal.SetV(c[j]),b.m_localPoint.x=0.5*(q.x+x.x),b.m_localPoint.y=0.5*(q.y+x.y);
else if(m=(f-x.x)*(q.x-x.x)+(g-x.y)*(q.y-x.y),0>=(f-q.x)*(x.x-q.x)+(g-q.y)*(x.y-q.y)){
if((f-q.x)*(f-q.x)+(g-q.y)*(g-q.y)>n*n)return;
b.m_pointCount=1;
b.m_type=D.e_faceA;
b.m_localPlaneNormal.x=f-q.x;
b.m_localPlaneNormal.y=
g-q.y;
b.m_localPlaneNormal.Normalize();
b.m_localPoint.SetV(q)
}else if(0>=m){
if((f-x.x)*(f-x.x)+(g-x.y)*(g-x.y)>n*n)return;
b.m_pointCount=1;
b.m_type=D.e_faceA;
b.m_localPlaneNormal.x=f-x.x;
b.m_localPlaneNormal.y=g-x.y;
b.m_localPlaneNormal.Normalize();
b.m_localPoint.SetV(x)
}else{
j=0.5*(q.x+x.x);
q=0.5*(q.y+x.y);
m=(f-j)*c[e].x+(g-q)*c[e].y;
if(m>n)return;
b.m_pointCount=1;
b.m_type=D.e_faceA;
b.m_localPlaneNormal.x=c[e].x;
b.m_localPlaneNormal.y=c[e].y;
b.m_localPlaneNormal.Normalize();
b.m_localPoint.Set(j,
q)
}b.m_points[0].m_localPoint.SetV(d.m_p);
b.m_points[0].m_id.key=0
};
u.TestOverlap=function(b,c){
var f=c.lowerBound,d=b.upperBound,n=f.x-d.x,q=f.y-d.y,f=b.lowerBound,d=c.upperBound,e=f.y-d.y;
return 0<n||0<q||0<f.x-d.x||0<e?!1:!0
};
Box2D.postDefs.push(function(){
Box2D.Collision.b2Collision.s_incidentEdge=u.MakeClipPointVector();
Box2D.Collision.b2Collision.s_clipPoints1=u.MakeClipPointVector();
Box2D.Collision.b2Collision.s_clipPoints2=u.MakeClipPointVector();
Box2D.Collision.b2Collision.s_edgeAO=new Vector_a2j_Number(1);

Box2D.Collision.b2Collision.s_edgeBO=new Vector_a2j_Number(1);
Box2D.Collision.b2Collision.s_localTangent=new m;
Box2D.Collision.b2Collision.s_localNormal=new m;
Box2D.Collision.b2Collision.s_planePoint=new m;
Box2D.Collision.b2Collision.s_normal=new m;
Box2D.Collision.b2Collision.s_tangent=new m;
Box2D.Collision.b2Collision.s_tangent2=new m;
Box2D.Collision.b2Collision.s_v11=new m;
Box2D.Collision.b2Collision.s_v12=new m;
Box2D.Collision.b2Collision.b2CollidePolyTempVec=new m;
Box2D.Collision.b2Collision.b2_nullFeature=
255
});
A.b2ContactID=function(){
this.features=new q
};
A.prototype.b2ContactID=function(){
this.features._m_id=this
};
A.prototype.Set=function(b){
this.key=b._key
};
A.prototype.Copy=function(){
var b=new A;
b.key=this.key;
return b
};
Object.defineProperty(A.prototype,"key",{
enumerable:!1,configurable:!0,get:function(){
return this._key
}
});
Object.defineProperty(A.prototype,"key",{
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
B.b2ContactPoint=function(){
this.position=new m;
this.velocity=new m;
this.normal=new m;
this.id=new A
};
J.b2Distance=function(){

};
J.Distance=function(b,c,f){
++J.b2_gjkCalls;
var d=f.proxyA,n=f.proxyB,q=f.transformA,l=f.transformB,j=J.s_simplex;
j.ReadCache(c,d,q,n,l);
var v=j.m_vertices,x=J.s_saveA,P=J.s_saveB,t=0;
j.GetClosestPoint().LengthSquared();
for(var E=0,H,M=0;
20>
M;
){
t=j.m_count;
for(E=0;
E<t;
E++)x[E]=v[E].indexA,P[E]=v[E].indexB;
switch(j.m_count){
case 1:break;
case 2:j.Solve2();
break;
case 3:j.Solve3();
break;
default:g.b2Assert(!1)
}if(3==j.m_count)break;
H=j.GetClosestPoint();
H.LengthSquared();
E=j.GetSearchDirection();
if(E.LengthSquared()<Number.MIN_VALUE*Number.MIN_VALUE)break;
H=v[j.m_count];
H.indexA=d.GetSupport(e.MulTMV(q.R,E.GetNegative()));
H.wA=e.MulX(q,d.GetVertex(H.indexA));
H.indexB=n.GetSupport(e.MulTMV(l.R,E));
H.wB=e.MulX(l,n.GetVertex(H.indexB));
H.w=
e.SubtractVV(H.wB,H.wA);
++M;
++J.b2_gjkIters;
for(var I=!1,E=0;
E<t;
E++)if(H.indexA==x[E]&&H.indexB==P[E]){
I=!0;
break
}if(I)break;
++j.m_count
}J.b2_gjkMaxIters=e.Max(J.b2_gjkMaxIters,M);
j.GetWitnessPoints(b.pointA,b.pointB);
b.distance=e.SubtractVV(b.pointA,b.pointB).Length();
b.iterations=M;
j.WriteCache(c);
f.useRadii&&(c=d.m_radius,n=n.m_radius,b.distance>c+n&&b.distance>Number.MIN_VALUE?(b.distance-=c+n,f=e.SubtractVV(b.pointB,b.pointA),f.Normalize(),b.pointA.x+=c*f.x,b.pointA.y+=c*f.y,b.pointB.x-=n*f.x,
b.pointB.y-=n*f.y):(H=new m,H.x=0.5*(b.pointA.x+b.pointB.x),H.y=0.5*(b.pointA.y+b.pointB.y),b.pointA.x=b.pointB.x=H.x,b.pointA.y=b.pointB.y=H.y,b.distance=0))
};
Box2D.postDefs.push(function(){
Box2D.Collision.b2Distance.s_simplex=new x;
Box2D.Collision.b2Distance.s_saveA=new Vector_a2j_Number(3);
Box2D.Collision.b2Distance.s_saveB=new Vector_a2j_Number(3)
});
F.b2DistanceInput=function(){

};
t.b2DistanceOutput=function(){
this.pointA=new m;
this.pointB=new m
};
G.b2DistanceProxy=function(){

};
G.prototype.Set=
function(f){
switch(f.GetType()){
case d.e_circleShape:f=f instanceof b?f:null;
this.m_vertices=new Vector(1,!0);
this.m_vertices[0]=f.m_p;
this.m_count=1;
this.m_radius=f.m_radius;
break;
case d.e_polygonShape:f=f instanceof c?f:null;
this.m_vertices=f.m_vertices;
this.m_count=f.m_vertexCount;
this.m_radius=f.m_radius;
break;
default:g.b2Assert(!1)
}
};
G.prototype.GetSupport=function(b){
for(var c=0,f=this.m_vertices[0].x*b.x+this.m_vertices[0].y*b.y,d=1;
d<this.m_count;
++d){
var n=this.m_vertices[d].x*b.x+this.m_vertices[d].y*
b.y;
n>f&&(c=d,f=n)
}return c
};
G.prototype.GetSupportVertex=function(b){
for(var c=0,f=this.m_vertices[0].x*b.x+this.m_vertices[0].y*b.y,d=1;
d<this.m_count;
++d){
var n=this.m_vertices[d].x*b.x+this.m_vertices[d].y*b.y;
n>f&&(c=d,f=n)
}return this.m_vertices[c]
};
G.prototype.GetVertexCount=function(){
return this.m_count
};
G.prototype.GetVertex=function(b){
void 0===b&&(b=0);
g.b2Assert(0<=b&&b<this.m_count);
return this.m_vertices[b]
};
K.b2DynamicTree=function(){

};
K.prototype.b2DynamicTree=function(){
this.m_freeList=
this.m_root=null;
this.m_insertionCount=this.m_path=0
};
K.prototype.CreateProxy=function(b,c){
var f=this.AllocateNode(),d=g.b2_aabbExtension,n=g.b2_aabbExtension;
f.aabb.lowerBound.x=b.lowerBound.x-d;
f.aabb.lowerBound.y=b.lowerBound.y-n;
f.aabb.upperBound.x=b.upperBound.x+d;
f.aabb.upperBound.y=b.upperBound.y+n;
f.userData=c;
this.InsertLeaf(f);
return f
};
K.prototype.DestroyProxy=function(b){
this.RemoveLeaf(b);
this.FreeNode(b)
};
K.prototype.MoveProxy=function(b,c,f){
g.b2Assert(b.IsLeaf());
if(b.aabb.Contains(c))return!1;

this.RemoveLeaf(b);
var d=g.b2_aabbExtension+g.b2_aabbMultiplier*(0<f.x?f.x:-f.x);
f=g.b2_aabbExtension+g.b2_aabbMultiplier*(0<f.y?f.y:-f.y);
b.aabb.lowerBound.x=c.lowerBound.x-d;
b.aabb.lowerBound.y=c.lowerBound.y-f;
b.aabb.upperBound.x=c.upperBound.x+d;
b.aabb.upperBound.y=c.upperBound.y+f;
this.InsertLeaf(b);
return!0
};
K.prototype.Rebalance=function(b){
void 0===b&&(b=0);
if(null!=this.m_root)for(var c=0;
c<b;
c++){
for(var f=this.m_root,d=0;
!1==f.IsLeaf();
)f=this.m_path>>d&1?f.child2:f.child1,d=d+1&31;
++this.m_path;

this.RemoveLeaf(f);
this.InsertLeaf(f)
}
};
K.prototype.GetFatAABB=function(b){
return b.aabb
};
K.prototype.GetUserData=function(b){
return b.userData
};
K.prototype.Query=function(b,c){
if(null!=this.m_root){
var f=new Vector,d=0;
for(f[d++]=this.m_root;
0<d;
){
var n=f[--d];
if(n.aabb.TestOverlap(c))if(n.IsLeaf()){
if(!b(n))break
}else f[d++]=n.child1,f[d++]=n.child2
}
}
};
K.prototype.RayCast=function(b,c){
if(null!=this.m_root){
var f=c.p1,d=c.p2,n=e.SubtractVV(f,d);
n.Normalize();
var n=e.CrossFV(1,n),q=e.AbsV(n),l=c.maxFraction,
g=new s,m=0,j=0,m=f.x+l*(d.x-f.x),j=f.y+l*(d.y-f.y);
g.lowerBound.x=Math.min(f.x,m);
g.lowerBound.y=Math.min(f.y,j);
g.upperBound.x=Math.max(f.x,m);
g.upperBound.y=Math.max(f.y,j);
var v=new Vector,x=0;
for(v[x++]=this.m_root;
0<x;
)if(l=v[--x],!1!=l.aabb.TestOverlap(g)&&(m=l.aabb.GetCenter(),j=l.aabb.GetExtents(),!(0<Math.abs(n.x*(f.x-m.x)+n.y*(f.y-m.y))-q.x*j.x-q.y*j.y)))if(l.IsLeaf()){
m=new O;
m.p1=c.p1;
m.p2=c.p2;
m.maxFraction=c.maxFraction;
l=b(m,l);
if(0==l)break;
0<l&&(m=f.x+l*(d.x-f.x),j=f.y+l*(d.y-f.y),
g.lowerBound.x=Math.min(f.x,m),g.lowerBound.y=Math.min(f.y,j),g.upperBound.x=Math.max(f.x,m),g.upperBound.y=Math.max(f.y,j))
}else v[x++]=l.child1,v[x++]=l.child2
}
};
K.prototype.AllocateNode=function(){
if(this.m_freeList){
var b=this.m_freeList;
this.m_freeList=b.parent;
b.parent=null;
b.child1=null;
b.child2=null;
return b
}return new L
};
K.prototype.FreeNode=function(b){
b.parent=this.m_freeList;
this.m_freeList=b
};
K.prototype.InsertLeaf=function(b){
++this.m_insertionCount;
if(null==this.m_root)this.m_root=
b,this.m_root.parent=null;
else{
var c=b.aabb.GetCenter(),f=this.m_root;
if(!1==f.IsLeaf()){
do var d=f.child1,f=f.child2,f=Math.abs((d.aabb.lowerBound.x+d.aabb.upperBound.x)/2-c.x)+Math.abs((d.aabb.lowerBound.y+d.aabb.upperBound.y)/2-c.y)<Math.abs((f.aabb.lowerBound.x+f.aabb.upperBound.x)/2-c.x)+Math.abs((f.aabb.lowerBound.y+f.aabb.upperBound.y)/2-c.y)?d:f;
while(!1==f.IsLeaf())
}c=f.parent;
d=this.AllocateNode();
d.parent=c;
d.userData=null;
d.aabb.Combine(b.aabb,f.aabb);
if(c){
f.parent.child1==f?c.child1=
d:c.child2=d;
d.child1=f;
d.child2=b;
f.parent=d;
b.parent=d;
do{
if(c.aabb.Contains(d.aabb))break;
c.aabb.Combine(c.child1.aabb,c.child2.aabb);
d=c;
c=c.parent
}while(c)
}else d.child1=f,d.child2=b,f.parent=d,this.m_root=b.parent=d
}
};
K.prototype.RemoveLeaf=function(b){
if(b==this.m_root)this.m_root=null;
else{
var c=b.parent,f=c.parent;
b=c.child1==b?c.child2:c.child1;
if(f){
f.child1==c?f.child1=b:f.child2=b;
b.parent=f;
for(this.FreeNode(c);
f;
){
c=f.aabb;
f.aabb=s.Combine(f.child1.aabb,f.child2.aabb);
if(c.Contains(f.aabb))break;

f=f.parent
}
}else this.m_root=b,b.parent=null,this.FreeNode(c)
}
};
S.b2DynamicTreeBroadPhase=function(){
this.m_tree=new K;
this.m_moveBuffer=new Vector;
this.m_pairBuffer=new Vector;
this.m_pairCount=0
};
S.prototype.CreateProxy=function(b,c){
var f=this.m_tree.CreateProxy(b,c);
++this.m_proxyCount;
this.BufferMove(f);
return f
};
S.prototype.DestroyProxy=function(b){
this.UnBufferMove(b);
--this.m_proxyCount;
this.m_tree.DestroyProxy(b)
};
S.prototype.MoveProxy=function(b,c,f){
this.m_tree.MoveProxy(b,c,f)&&this.BufferMove(b)
};

S.prototype.TestOverlap=function(b,c){
var f=this.m_tree.GetFatAABB(b),d=this.m_tree.GetFatAABB(c);
return f.TestOverlap(d)
};
S.prototype.GetUserData=function(b){
return this.m_tree.GetUserData(b)
};
S.prototype.GetFatAABB=function(b){
return this.m_tree.GetFatAABB(b)
};
S.prototype.GetProxyCount=function(){
return this.m_proxyCount
};
S.prototype.UpdatePairs=function(b){
for(var c=this,f=c.m_pairCount=0,d,f=0;
f<c.m_moveBuffer.length;
++f){
d=c.m_moveBuffer[f];
var n=c.m_tree.GetFatAABB(d);
c.m_tree.Query(function(b){
if(b==
d)return!0;
c.m_pairCount==c.m_pairBuffer.length&&(c.m_pairBuffer[c.m_pairCount]=new Q);
var f=c.m_pairBuffer[c.m_pairCount];
f.proxyA=b<d?b:d;
f.proxyB=b>=d?b:d;
++c.m_pairCount;
return!0
},n)
}for(f=c.m_moveBuffer.length=0;
f<c.m_pairCount;
){
var n=c.m_pairBuffer[f],q=c.m_tree.GetUserData(n.proxyA),e=c.m_tree.GetUserData(n.proxyB);
b(q,e);
for(++f;
f<c.m_pairCount;
){
q=c.m_pairBuffer[f];
if(q.proxyA!=n.proxyA||q.proxyB!=n.proxyB)break;
++f
}
}
};
S.prototype.Query=function(b,c){
this.m_tree.Query(b,c)
};
S.prototype.RayCast=
function(b,c){
this.m_tree.RayCast(b,c)
};
S.prototype.Validate=function(){

};
S.prototype.Rebalance=function(b){
void 0===b&&(b=0);
this.m_tree.Rebalance(b)
};
S.prototype.BufferMove=function(b){
this.m_moveBuffer[this.m_moveBuffer.length]=b
};
S.prototype.UnBufferMove=function(b){
this.m_moveBuffer.splice(parseInt(this.m_moveBuffer.indexOf(b)),1)
};
S.prototype.ComparePairs=function(){
return 0
};
S.__implements={

};
S.__implements[P]=!0;
L.b2DynamicTreeNode=function(){
this.aabb=new s
};
L.prototype.IsLeaf=function(){
return null==
this.child1
};
Q.b2DynamicTreePair=function(){

};
D.b2Manifold=function(){
this.m_pointCount=0
};
D.prototype.b2Manifold=function(){
this.m_points=new Vector(g.b2_maxManifoldPoints);
for(var b=0;
b<g.b2_maxManifoldPoints;
b++)this.m_points[b]=new T;
this.m_localPlaneNormal=new m;
this.m_localPoint=new m
};
D.prototype.Reset=function(){
for(var b=0;
b<g.b2_maxManifoldPoints;
b++)(this.m_points[b]instanceof T?this.m_points[b]:null).Reset();
this.m_localPlaneNormal.SetZero();
this.m_localPoint.SetZero();
this.m_pointCount=
this.m_type=0
};
D.prototype.Set=function(b){
this.m_pointCount=b.m_pointCount;
for(var c=0;
c<g.b2_maxManifoldPoints;
c++)(this.m_points[c]instanceof T?this.m_points[c]:null).Set(b.m_points[c]);
this.m_localPlaneNormal.SetV(b.m_localPlaneNormal);
this.m_localPoint.SetV(b.m_localPoint);
this.m_type=b.m_type
};
D.prototype.Copy=function(){
var b=new D;
b.Set(this);
return b
};
Box2D.postDefs.push(function(){
Box2D.Collision.b2Manifold.e_circles=1;
Box2D.Collision.b2Manifold.e_faceA=2;
Box2D.Collision.b2Manifold.e_faceB=
4
});
T.b2ManifoldPoint=function(){
this.m_localPoint=new m;
this.m_id=new A
};
T.prototype.b2ManifoldPoint=function(){
this.Reset()
};
T.prototype.Reset=function(){
this.m_localPoint.SetZero();
this.m_tangentImpulse=this.m_normalImpulse=0;
this.m_id.key=0
};
T.prototype.Set=function(b){
this.m_localPoint.SetV(b.m_localPoint);
this.m_normalImpulse=b.m_normalImpulse;
this.m_tangentImpulse=b.m_tangentImpulse;
this.m_id.Set(b.m_id)
};
N.b2Point=function(){
this.p=new m
};
N.prototype.Support=function(){
return this.p
};
N.prototype.GetFirstVertex=
function(){
return this.p
};
O.b2RayCastInput=function(){
this.p1=new m;
this.p2=new m
};
O.prototype.b2RayCastInput=function(b,c,f){
void 0===b&&(b=null);
void 0===c&&(c=null);
void 0===f&&(f=1);
b&&this.p1.SetV(b);
c&&this.p2.SetV(c);
this.maxFraction=f
};
X.b2RayCastOutput=function(){
this.normal=new m
};
U.b2Segment=function(){
this.p1=new m;
this.p2=new m
};
U.prototype.TestSegment=function(b,c,f,d){
void 0===d&&(d=0);
var n=f.p1,q=f.p2.x-n.x,e=f.p2.y-n.y;
f=this.p2.y-this.p1.y;
var g=-(this.p2.x-this.p1.x),m=100*Number.MIN_VALUE,
j=-(q*f+e*g);
if(j>m){
var v=n.x-this.p1.x,x=n.y-this.p1.y,n=v*f+x*g;
if(0<=n&&n<=d*j&&(d=-q*x+e*v,-m*j<=d&&d<=j*(1+m)))return n/=j,d=Math.sqrt(f*f+g*g),b[0]=n,c.Set(f/d,g/d),!0
}return!1
};
U.prototype.Extend=function(b){
this.ExtendForward(b);
this.ExtendBackward(b)
};
U.prototype.ExtendForward=function(b){
var c=this.p2.x-this.p1.x,f=this.p2.y-this.p1.y;
b=Math.min(0<c?(b.upperBound.x-this.p1.x)/c:0>c?(b.lowerBound.x-this.p1.x)/c:Number.POSITIVE_INFINITY,0<f?(b.upperBound.y-this.p1.y)/f:0>f?(b.lowerBound.y-
this.p1.y)/f:Number.POSITIVE_INFINITY);
this.p2.x=this.p1.x+c*b;
this.p2.y=this.p1.y+f*b
};
U.prototype.ExtendBackward=function(b){
var c=-this.p2.x+this.p1.x,f=-this.p2.y+this.p1.y;
b=Math.min(0<c?(b.upperBound.x-this.p2.x)/c:0>c?(b.lowerBound.x-this.p2.x)/c:Number.POSITIVE_INFINITY,0<f?(b.upperBound.y-this.p2.y)/f:0>f?(b.lowerBound.y-this.p2.y)/f:Number.POSITIVE_INFINITY);
this.p1.x=this.p2.x+c*b;
this.p1.y=this.p2.y+f*b
};
n.b2SeparationFunction=function(){
this.m_localPoint=new m;
this.m_axis=new m
};
n.prototype.Initialize=
function(b,c,f,d,q){
this.m_proxyA=c;
this.m_proxyB=d;
var j=parseInt(b.count);
g.b2Assert(0<j&&3>j);
var l,v,x,P,t=0,E=0;
1==j?(this.m_type=n.e_points,l=this.m_proxyA.GetVertex(b.indexA[0]),v=this.m_proxyB.GetVertex(b.indexB[0]),j=l,b=f.R,c=f.position.x+(b.col1.x*j.x+b.col2.x*j.y),d=f.position.y+(b.col1.y*j.x+b.col2.y*j.y),j=v,b=q.R,x=q.position.x+(b.col1.x*j.x+b.col2.x*j.y),P=q.position.y+(b.col1.y*j.x+b.col2.y*j.y),this.m_axis.x=x-c,this.m_axis.y=P-d,this.m_axis.Normalize()):(b.indexB[0]==b.indexB[1]?
(this.m_type=n.e_faceA,c=this.m_proxyA.GetVertex(b.indexA[0]),d=this.m_proxyA.GetVertex(b.indexA[1]),v=this.m_proxyB.GetVertex(b.indexB[0]),this.m_localPoint.x=0.5*(c.x+d.x),this.m_localPoint.y=0.5*(c.y+d.y),this.m_axis=e.CrossVF(e.SubtractVV(d,c),1),this.m_axis.Normalize(),j=this.m_axis,b=f.R,t=b.col1.x*j.x+b.col2.x*j.y,E=b.col1.y*j.x+b.col2.y*j.y,j=this.m_localPoint,b=f.R,c=f.position.x+(b.col1.x*j.x+b.col2.x*j.y),d=f.position.y+(b.col1.y*j.x+b.col2.y*j.y),j=v,b=q.R,x=q.position.x+(b.col1.x*j.x+
b.col2.x*j.y),P=q.position.y+(b.col1.y*j.x+b.col2.y*j.y),t=(x-c)*t+(P-d)*E):b.indexA[0]==b.indexA[0]?(this.m_type=n.e_faceB,x=this.m_proxyB.GetVertex(b.indexB[0]),P=this.m_proxyB.GetVertex(b.indexB[1]),l=this.m_proxyA.GetVertex(b.indexA[0]),this.m_localPoint.x=0.5*(x.x+P.x),this.m_localPoint.y=0.5*(x.y+P.y),this.m_axis=e.CrossVF(e.SubtractVV(P,x),1),this.m_axis.Normalize(),j=this.m_axis,b=q.R,t=b.col1.x*j.x+b.col2.x*j.y,E=b.col1.y*j.x+b.col2.y*j.y,j=this.m_localPoint,b=q.R,x=q.position.x+(b.col1.x*
j.x+b.col2.x*j.y),P=q.position.y+(b.col1.y*j.x+b.col2.y*j.y),j=l,b=f.R,c=f.position.x+(b.col1.x*j.x+b.col2.x*j.y),d=f.position.y+(b.col1.y*j.x+b.col2.y*j.y),t=(c-x)*t+(d-P)*E):(c=this.m_proxyA.GetVertex(b.indexA[0]),d=this.m_proxyA.GetVertex(b.indexA[1]),x=this.m_proxyB.GetVertex(b.indexB[0]),P=this.m_proxyB.GetVertex(b.indexB[1]),e.MulX(f,l),l=e.MulMV(f.R,e.SubtractVV(d,c)),e.MulX(q,v),t=e.MulMV(q.R,e.SubtractVV(P,x)),q=l.x*l.x+l.y*l.y,v=t.x*t.x+t.y*t.y,b=e.SubtractVV(t,l),f=l.x*b.x+l.y*b.y,b=t.x*
b.x+t.y*b.y,l=l.x*t.x+l.y*t.y,E=q*v-l*l,t=0,0!=E&&(t=e.Clamp((l*b-f*v)/E,0,1)),0>(l*t+b)/v&&(t=e.Clamp((l-f)/q,0,1)),l=new m,l.x=c.x+t*(d.x-c.x),l.y=c.y+t*(d.y-c.y),v=new m,v.x=x.x+t*(P.x-x.x),v.y=x.y+t*(P.y-x.y),0==t||1==t?(this.m_type=n.e_faceB,this.m_axis=e.CrossVF(e.SubtractVV(P,x),1),this.m_axis.Normalize(),this.m_localPoint=v):(this.m_type=n.e_faceA,this.m_axis=e.CrossVF(e.SubtractVV(d,c),1),this.m_localPoint=l)),0>t&&this.m_axis.NegativeSelf())
};
n.prototype.Evaluate=function(b,c){
var f,d,q=
0;
switch(this.m_type){
case n.e_points:return f=e.MulTMV(b.R,this.m_axis),d=e.MulTMV(c.R,this.m_axis.GetNegative()),f=this.m_proxyA.GetSupportVertex(f),d=this.m_proxyB.GetSupportVertex(d),f=e.MulX(b,f),d=e.MulX(c,d),(d.x-f.x)*this.m_axis.x+(d.y-f.y)*this.m_axis.y;
case n.e_faceA:return q=e.MulMV(b.R,this.m_axis),f=e.MulX(b,this.m_localPoint),d=e.MulTMV(c.R,q.GetNegative()),d=this.m_proxyB.GetSupportVertex(d),d=e.MulX(c,d),(d.x-f.x)*q.x+(d.y-f.y)*q.y;
case n.e_faceB:return q=e.MulMV(c.R,this.m_axis),
d=e.MulX(c,this.m_localPoint),f=e.MulTMV(b.R,q.GetNegative()),f=this.m_proxyA.GetSupportVertex(f),f=e.MulX(b,f),(f.x-d.x)*q.x+(f.y-d.y)*q.y;
default:return g.b2Assert(!1),0
}
};
Box2D.postDefs.push(function(){
Box2D.Collision.b2SeparationFunction.e_points=1;
Box2D.Collision.b2SeparationFunction.e_faceA=2;
Box2D.Collision.b2SeparationFunction.e_faceB=4
});
x.b2Simplex=function(){
this.m_v1=new v;
this.m_v2=new v;
this.m_v3=new v;
this.m_vertices=new Vector(3)
};
x.prototype.b2Simplex=function(){
this.m_vertices[0]=
this.m_v1;
this.m_vertices[1]=this.m_v2;
this.m_vertices[2]=this.m_v3
};
x.prototype.ReadCache=function(b,c,f,d,n){
g.b2Assert(0<=b.count&&3>=b.count);
var q,l;
this.m_count=b.count;
for(var m=this.m_vertices,j=0;
j<this.m_count;
j++){
var v=m[j];
v.indexA=b.indexA[j];
v.indexB=b.indexB[j];
q=c.GetVertex(v.indexA);
l=d.GetVertex(v.indexB);
v.wA=e.MulX(f,q);
v.wB=e.MulX(n,l);
v.w=e.SubtractVV(v.wB,v.wA);
v.a=0
}if(1<this.m_count&&(b=b.metric,q=this.GetMetric(),q<0.5*b||2*b<q||q<Number.MIN_VALUE))this.m_count=0;
0==this.m_count&&
(v=m[0],v.indexA=0,v.indexB=0,q=c.GetVertex(0),l=d.GetVertex(0),v.wA=e.MulX(f,q),v.wB=e.MulX(n,l),v.w=e.SubtractVV(v.wB,v.wA),this.m_count=1)
};
x.prototype.WriteCache=function(b){
b.metric=this.GetMetric();
b.count=Box2D.parseUInt(this.m_count);
for(var c=this.m_vertices,f=0;
f<this.m_count;
f++)b.indexA[f]=Box2D.parseUInt(c[f].indexA),b.indexB[f]=Box2D.parseUInt(c[f].indexB)
};
x.prototype.GetSearchDirection=function(){
switch(this.m_count){
case 1:return this.m_v1.w.GetNegative();
case 2:var b=e.SubtractVV(this.m_v2.w,
this.m_v1.w);
return 0<e.CrossVV(b,this.m_v1.w.GetNegative())?e.CrossFV(1,b):e.CrossVF(b,1);
default:return g.b2Assert(!1),new m
}
};
x.prototype.GetClosestPoint=function(){
switch(this.m_count){
case 0:return g.b2Assert(!1),new m;
case 1:return this.m_v1.w;
case 2:return new m(this.m_v1.a*this.m_v1.w.x+this.m_v2.a*this.m_v2.w.x,this.m_v1.a*this.m_v1.w.y+this.m_v2.a*this.m_v2.w.y);
default:return g.b2Assert(!1),new m
}
};
x.prototype.GetWitnessPoints=function(b,c){
switch(this.m_count){
case 0:g.b2Assert(!1);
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
default:g.b2Assert(!1)
}
};

x.prototype.GetMetric=function(){
switch(this.m_count){
case 0:return g.b2Assert(!1),0;
case 1:return 0;
case 2:return e.SubtractVV(this.m_v1.w,this.m_v2.w).Length();
case 3:return e.CrossVV(e.SubtractVV(this.m_v2.w,this.m_v1.w),e.SubtractVV(this.m_v3.w,this.m_v1.w));
default:return g.b2Assert(!1),0
}
};
x.prototype.Solve2=function(){
var b=this.m_v1.w,c=this.m_v2.w,f=e.SubtractVV(c,b),b=-(b.x*f.x+b.y*f.y);
0>=b?this.m_count=this.m_v1.a=1:(c=c.x*f.x+c.y*f.y,0>=c?(this.m_count=this.m_v2.a=1,this.m_v1.Set(this.m_v2)):
(f=1/(c+b),this.m_v1.a=c*f,this.m_v2.a=b*f,this.m_count=2))
};
x.prototype.Solve3=function(){
var b=this.m_v1.w,c=this.m_v2.w,f=this.m_v3.w,d=e.SubtractVV(c,b),n=e.Dot(b,d),q=e.Dot(c,d),n=-n,l=e.SubtractVV(f,b),g=e.Dot(b,l),m=e.Dot(f,l),g=-g,j=e.SubtractVV(f,c),v=e.Dot(c,j),j=e.Dot(f,j),v=-v,l=e.CrossVV(d,l),d=l*e.CrossVV(c,f),f=l*e.CrossVV(f,b),b=l*e.CrossVV(b,c);
0>=n&&0>=g?this.m_count=this.m_v1.a=1:0<q&&0<n&&0>=b?(m=1/(q+n),this.m_v1.a=q*m,this.m_v2.a=n*m,this.m_count=2):0<m&&0<g&&0>=f?(q=1/(m+g),
this.m_v1.a=m*q,this.m_v3.a=g*q,this.m_count=2,this.m_v2.Set(this.m_v3)):0>=q&&0>=v?(this.m_count=this.m_v2.a=1,this.m_v1.Set(this.m_v2)):0>=m&&0>=j?(this.m_count=this.m_v3.a=1,this.m_v1.Set(this.m_v3)):0<j&&0<v&&0>=d?(q=1/(j+v),this.m_v2.a=j*q,this.m_v3.a=v*q,this.m_count=2,this.m_v1.Set(this.m_v3)):(q=1/(d+f+b),this.m_v1.a=d*q,this.m_v2.a=f*q,this.m_v3.a=b*q,this.m_count=3)
};
E.b2SimplexCache=function(){
this.indexA=new Vector_a2j_Number(3);
this.indexB=new Vector_a2j_Number(3)
};
v.b2SimplexVertex=
function(){

};
v.prototype.Set=function(b){
this.wA.SetV(b.wA);
this.wB.SetV(b.wB);
this.w.SetV(b.w);
this.a=b.a;
this.indexA=b.indexA;
this.indexB=b.indexB
};
M.b2TimeOfImpact=function(){

};
M.TimeOfImpact=function(b){
++M.b2_toiCalls;
var c=b.proxyA,f=b.proxyB,d=b.sweepA,n=b.sweepB;
g.b2Assert(d.t0==n.t0);
g.b2Assert(1-d.t0>Number.MIN_VALUE);
var q=c.m_radius+f.m_radius;
b=b.tolerance;
var l=0,m=0,j=0;
M.s_cache.count=0;
for(M.s_distanceInput.useRadii=!1;
){
d.GetTransform(M.s_xfA,l);
n.GetTransform(M.s_xfB,l);
M.s_distanceInput.proxyA=
c;
M.s_distanceInput.proxyB=f;
M.s_distanceInput.transformA=M.s_xfA;
M.s_distanceInput.transformB=M.s_xfB;
J.Distance(M.s_distanceOutput,M.s_cache,M.s_distanceInput);
if(0>=M.s_distanceOutput.distance){
l=1;
break
}M.s_fcn.Initialize(M.s_cache,c,M.s_xfA,f,M.s_xfB);
var v=M.s_fcn.Evaluate(M.s_xfA,M.s_xfB);
if(0>=v){
l=1;
break
}0==m&&(j=v>q?e.Max(q-b,0.75*q):e.Max(v-b,0.02*q));
if(v-j<0.5*b){
if(0==m){
l=1;
break
}break
}var x=l,P=l,t=1;
d.GetTransform(M.s_xfA,t);
n.GetTransform(M.s_xfB,t);
var E=M.s_fcn.Evaluate(M.s_xfA,
M.s_xfB);
if(E>=j){
l=1;
break
}for(var H=0;
){
var I=0,I=H&1?P+(j-v)*(t-P)/(E-v):0.5*(P+t);
d.GetTransform(M.s_xfA,I);
n.GetTransform(M.s_xfB,I);
var s=M.s_fcn.Evaluate(M.s_xfA,M.s_xfB);
if(e.Abs(s-j)<0.025*b){
x=I;
break
}s>j?(P=I,v=s):(t=I,E=s);
++H;
++M.b2_toiRootIters;
if(50==H)break
}M.b2_toiMaxRootIters=e.Max(M.b2_toiMaxRootIters,H);
if(x<(1+100*Number.MIN_VALUE)*l)break;
l=x;
m++;
++M.b2_toiIters;
if(1E3==m)break
}M.b2_toiMaxIters=e.Max(M.b2_toiMaxIters,m);
return l
};
Box2D.postDefs.push(function(){
Box2D.Collision.b2TimeOfImpact.b2_toiCalls=
0;
Box2D.Collision.b2TimeOfImpact.b2_toiIters=0;
Box2D.Collision.b2TimeOfImpact.b2_toiMaxIters=0;
Box2D.Collision.b2TimeOfImpact.b2_toiRootIters=0;
Box2D.Collision.b2TimeOfImpact.b2_toiMaxRootIters=0;
Box2D.Collision.b2TimeOfImpact.s_cache=new E;
Box2D.Collision.b2TimeOfImpact.s_distanceInput=new F;
Box2D.Collision.b2TimeOfImpact.s_xfA=new r;
Box2D.Collision.b2TimeOfImpact.s_xfB=new r;
Box2D.Collision.b2TimeOfImpact.s_fcn=new n;
Box2D.Collision.b2TimeOfImpact.s_distanceOutput=new t
});
I.b2TOIInput=function(){
this.proxyA=
new G;
this.proxyB=new G;
this.sweepA=new j;
this.sweepB=new j
};
H.b2WorldManifold=function(){
this.m_normal=new m
};
H.prototype.b2WorldManifold=function(){
this.m_points=new Vector(g.b2_maxManifoldPoints);
for(var b=0;
b<g.b2_maxManifoldPoints;
b++)this.m_points[b]=new m
};
H.prototype.Initialize=function(b,c,f,d,n){
void 0===f&&(f=0);
void 0===n&&(n=0);
if(0!=b.m_pointCount){
var q=0,e,g,m=0,j=0,v=0,x=0,P=0;
switch(b.m_type){
case D.e_circles:g=c.R;
e=b.m_localPoint;
q=c.position.x+g.col1.x*e.x+g.col2.x*e.y;
c=c.position.y+
g.col1.y*e.x+g.col2.y*e.y;
g=d.R;
e=b.m_points[0].m_localPoint;
b=d.position.x+g.col1.x*e.x+g.col2.x*e.y;
d=d.position.y+g.col1.y*e.x+g.col2.y*e.y;
e=b-q;
g=d-c;
m=e*e+g*g;
m>Number.MIN_VALUE*Number.MIN_VALUE?(m=Math.sqrt(m),this.m_normal.x=e/m,this.m_normal.y=g/m):(this.m_normal.x=1,this.m_normal.y=0);
e=c+f*this.m_normal.y;
d-=n*this.m_normal.y;
this.m_points[0].x=0.5*(q+f*this.m_normal.x+(b-n*this.m_normal.x));
this.m_points[0].y=0.5*(e+d);
break;
case D.e_faceA:g=c.R;
e=b.m_localPlaneNormal;
m=g.col1.x*e.x+g.col2.x*
e.y;
j=g.col1.y*e.x+g.col2.y*e.y;
g=c.R;
e=b.m_localPoint;
v=c.position.x+g.col1.x*e.x+g.col2.x*e.y;
x=c.position.y+g.col1.y*e.x+g.col2.y*e.y;
this.m_normal.x=m;
this.m_normal.y=j;
for(q=0;
q<b.m_pointCount;
q++)g=d.R,e=b.m_points[q].m_localPoint,P=d.position.x+g.col1.x*e.x+g.col2.x*e.y,e=d.position.y+g.col1.y*e.x+g.col2.y*e.y,this.m_points[q].x=P+0.5*(f-(P-v)*m-(e-x)*j-n)*m,this.m_points[q].y=e+0.5*(f-(P-v)*m-(e-x)*j-n)*j;
break;
case D.e_faceB:g=d.R;
e=b.m_localPlaneNormal;
m=g.col1.x*e.x+g.col2.x*e.y;
j=g.col1.y*
e.x+g.col2.y*e.y;
g=d.R;
e=b.m_localPoint;
v=d.position.x+g.col1.x*e.x+g.col2.x*e.y;
x=d.position.y+g.col1.y*e.x+g.col2.y*e.y;
this.m_normal.x=-m;
this.m_normal.y=-j;
for(q=0;
q<b.m_pointCount;
q++)g=c.R,e=b.m_points[q].m_localPoint,P=c.position.x+g.col1.x*e.x+g.col2.x*e.y,e=c.position.y+g.col1.y*e.x+g.col2.y*e.y,this.m_points[q].x=P+0.5*(n-(P-v)*m-(e-x)*j-f)*m,this.m_points[q].y=e+0.5*(n-(P-v)*m-(e-x)*j-f)*j
}
}
};
f.ClipVertex=function(){
this.v=new m;
this.id=new A
};
f.prototype.Set=function(b){
this.v.SetV(b.v);

this.id.Set(b.id)
};
q.Features=function(){

};
Object.defineProperty(q.prototype,"referenceEdge",{
enumerable:!1,configurable:!0,get:function(){
return this._referenceEdge
}
});
Object.defineProperty(q.prototype,"referenceEdge",{
enumerable:!1,configurable:!0,set:function(b){
void 0===b&&(b=0);
this._referenceEdge=b;
this._m_id._key=this._m_id._key&4294967040|this._referenceEdge&255
}
});
Object.defineProperty(q.prototype,"incidentEdge",{
enumerable:!1,configurable:!0,get:function(){
return this._incidentEdge
}
});
Object.defineProperty(q.prototype,
"incidentEdge",{
enumerable:!1,configurable:!0,set:function(b){
void 0===b&&(b=0);
this._incidentEdge=b;
this._m_id._key=this._m_id._key&4294902015|this._incidentEdge<<8&65280
}
});
Object.defineProperty(q.prototype,"incidentVertex",{
enumerable:!1,configurable:!0,get:function(){
return this._incidentVertex
}
});
Object.defineProperty(q.prototype,"incidentVertex",{
enumerable:!1,configurable:!0,set:function(b){
void 0===b&&(b=0);
this._incidentVertex=b;
this._m_id._key=this._m_id._key&4278255615|this._incidentVertex<<
16&16711680
}
});
Object.defineProperty(q.prototype,"flip",{
enumerable:!1,configurable:!0,get:function(){
return this._flip
}
});
Object.defineProperty(q.prototype,"flip",{
enumerable:!1,configurable:!0,set:function(b){
void 0===b&&(b=0);
this._flip=b;
this._m_id._key=this._m_id._key&16777215|this._flip<<24&4278190080
}
})
})();

(function(){
var b=Box2D.Common.b2Settings,c=Box2D.Collision.Shapes.b2CircleShape,d=Box2D.Collision.Shapes.b2EdgeChainDef,g=Box2D.Collision.Shapes.b2EdgeShape,e=Box2D.Collision.Shapes.b2MassData,j=Box2D.Collision.Shapes.b2PolygonShape,r=Box2D.Collision.Shapes.b2Shape,m=Box2D.Common.Math.b2Mat22,s=Box2D.Common.Math.b2Math,y=Box2D.Common.Math.b2Transform,z=Box2D.Common.Math.b2Vec2,u=Box2D.Collision.b2Distance,A=Box2D.Collision.b2DistanceInput,B=Box2D.Collision.b2DistanceOutput,J=Box2D.Collision.b2DistanceProxy,
F=Box2D.Collision.b2SimplexCache;
Box2D.inherit(c,Box2D.Collision.Shapes.b2Shape);
c.prototype.__super=Box2D.Collision.Shapes.b2Shape.prototype;
c.b2CircleShape=function(){
Box2D.Collision.Shapes.b2Shape.b2Shape.apply(this,arguments);
this.m_p=new z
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
var e=d.R,g=c.p1.x-(d.position.x+(e.col1.x*this.m_p.x+e.col2.x*this.m_p.y));
d=c.p1.y-(d.position.y+(e.col1.y*this.m_p.x+e.col2.y*this.m_p.y));
var e=c.p2.x-c.p1.x,m=c.p2.y-c.p1.y,j=g*e+d*m,s=e*e+m*m,r=j*j-s*(g*g+d*d-this.m_radius*this.m_radius);
if(0>r||s<Number.MIN_VALUE)return!1;
j=-(j+Math.sqrt(r));
return 0<=j&&j<=c.maxFraction*
s?(j/=s,b.fraction=j,b.normal.x=g+j*e,b.normal.y=d+j*m,b.normal.Normalize(),!0):!1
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
d=s.MulX(d,this.m_p);
var g=-(s.Dot(b,d)-c);
if(g<-this.m_radius+Number.MIN_VALUE)return 0;
if(g>this.m_radius)return e.SetV(d),Math.PI*this.m_radius*this.m_radius;
c=this.m_radius*this.m_radius;
var m=g*g,g=c*(Math.asin(g/this.m_radius)+Math.PI/2)+g*Math.sqrt(c-m);
c=-2/3*Math.pow(c-m,1.5)/g;
e.x=d.x+b.x*c;
e.y=d.y+b.y*c;
return g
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
this.m_type=r.e_circleShape;
this.m_radius=b
};
d.b2EdgeChainDef=function(){

};
d.prototype.b2EdgeChainDef=function(){
this.vertexCount=0;
this.isALoop=!0;
this.vertices=[]
};
Box2D.inherit(g,Box2D.Collision.Shapes.b2Shape);
g.prototype.__super=
Box2D.Collision.Shapes.b2Shape.prototype;
g.b2EdgeShape=function(){
Box2D.Collision.Shapes.b2Shape.b2Shape.apply(this,arguments);
this.s_supportVec=new z;
this.m_v1=new z;
this.m_v2=new z;
this.m_coreV1=new z;
this.m_coreV2=new z;
this.m_normal=new z;
this.m_direction=new z;
this.m_cornerDir1=new z;
this.m_cornerDir2=new z
};
g.prototype.TestPoint=function(){
return!1
};
g.prototype.RayCast=function(b,c,d){
var e,g=c.p2.x-c.p1.x,m=c.p2.y-c.p1.y;
e=d.R;
var j=d.position.x+(e.col1.x*this.m_v1.x+e.col2.x*this.m_v1.y),
s=d.position.y+(e.col1.y*this.m_v1.x+e.col2.y*this.m_v1.y),r=d.position.y+(e.col1.y*this.m_v2.x+e.col2.y*this.m_v2.y)-s;
d=-(d.position.x+(e.col1.x*this.m_v2.x+e.col2.x*this.m_v2.y)-j);
e=100*Number.MIN_VALUE;
var u=-(g*r+m*d);
if(u>e){
var j=c.p1.x-j,A=c.p1.y-s,s=j*r+A*d;
if(0<=s&&s<=c.maxFraction*u&&(c=-g*A+m*j,-e*u<=c&&c<=u*(1+e)))return b.fraction=s/u,c=Math.sqrt(r*r+d*d),b.normal.x=r/c,b.normal.y=d/c,!0
}return!1
};
g.prototype.ComputeAABB=function(b,c){
var d=c.R,e=c.position.x+(d.col1.x*this.m_v1.x+
d.col2.x*this.m_v1.y),g=c.position.y+(d.col1.y*this.m_v1.x+d.col2.y*this.m_v1.y),m=c.position.x+(d.col1.x*this.m_v2.x+d.col2.x*this.m_v2.y),d=c.position.y+(d.col1.y*this.m_v2.x+d.col2.y*this.m_v2.y);
e<m?(b.lowerBound.x=e,b.upperBound.x=m):(b.lowerBound.x=m,b.upperBound.x=e);
g<d?(b.lowerBound.y=g,b.upperBound.y=d):(b.lowerBound.y=d,b.upperBound.y=g)
};
g.prototype.ComputeMass=function(b){
b.mass=0;
b.center.SetV(this.m_v1);
b.I=0
};
g.prototype.ComputeSubmergedArea=function(b,c,d,e){
void 0===c&&(c=0);
var g=
new z(b.x*c,b.y*c),m=s.MulX(d,this.m_v1);
d=s.MulX(d,this.m_v2);
var j=s.Dot(b,m)-c;
b=s.Dot(b,d)-c;
if(0<j){
if(0<b)return 0;
m.x=-b/(j-b)*m.x+j/(j-b)*d.x;
m.y=-b/(j-b)*m.y+j/(j-b)*d.y
}else 0<b&&(d.x=-b/(j-b)*m.x+j/(j-b)*d.x,d.y=-b/(j-b)*m.y+j/(j-b)*d.y);
e.x=(g.x+m.x+d.x)/3;
e.y=(g.y+m.y+d.y)/3;
return 0.5*((m.x-g.x)*(d.y-g.y)-(m.y-g.y)*(d.x-g.x))
};
g.prototype.GetLength=function(){
return this.m_length
};
g.prototype.GetVertex1=function(){
return this.m_v1
};
g.prototype.GetVertex2=function(){
return this.m_v2
};

g.prototype.GetCoreVertex1=function(){
return this.m_coreV1
};
g.prototype.GetCoreVertex2=function(){
return this.m_coreV2
};
g.prototype.GetNormalVector=function(){
return this.m_normal
};
g.prototype.GetDirectionVector=function(){
return this.m_direction
};
g.prototype.GetCorner1Vector=function(){
return this.m_cornerDir1
};
g.prototype.GetCorner2Vector=function(){
return this.m_cornerDir2
};
g.prototype.Corner1IsConvex=function(){
return this.m_cornerConvex1
};
g.prototype.Corner2IsConvex=function(){
return this.m_cornerConvex2
};

g.prototype.GetFirstVertex=function(b){
var c=b.R;
return new z(b.position.x+(c.col1.x*this.m_coreV1.x+c.col2.x*this.m_coreV1.y),b.position.y+(c.col1.y*this.m_coreV1.x+c.col2.y*this.m_coreV1.y))
};
g.prototype.GetNextEdge=function(){
return this.m_nextEdge
};
g.prototype.GetPrevEdge=function(){
return this.m_prevEdge
};
g.prototype.Support=function(b,c,d){
void 0===c&&(c=0);
void 0===d&&(d=0);
var e=b.R,g=b.position.x+(e.col1.x*this.m_coreV1.x+e.col2.x*this.m_coreV1.y),m=b.position.y+(e.col1.y*this.m_coreV1.x+
e.col2.y*this.m_coreV1.y),j=b.position.x+(e.col1.x*this.m_coreV2.x+e.col2.x*this.m_coreV2.y);
b=b.position.y+(e.col1.y*this.m_coreV2.x+e.col2.y*this.m_coreV2.y);
g*c+m*d>j*c+b*d?(this.s_supportVec.x=g,this.s_supportVec.y=m):(this.s_supportVec.x=j,this.s_supportVec.y=b);
return this.s_supportVec
};
g.prototype.b2EdgeShape=function(c,d){
this.__super.b2Shape.call(this);
this.m_type=r.e_edgeShape;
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
g.prototype.SetPrevEdge=
function(b,c,d,e){
this.m_prevEdge=b;
this.m_coreV1=c;
this.m_cornerDir1=d;
this.m_cornerConvex1=e
};
g.prototype.SetNextEdge=function(b,c,d,e){
this.m_nextEdge=b;
this.m_coreV2=c;
this.m_cornerDir2=d;
this.m_cornerConvex2=e
};
e.b2MassData=function(){
this.mass=0;
this.center=new z(0,0);
this.I=0
};
Box2D.inherit(j,Box2D.Collision.Shapes.b2Shape);
j.prototype.__super=Box2D.Collision.Shapes.b2Shape.prototype;
j.b2PolygonShape=function(){
Box2D.Collision.Shapes.b2Shape.b2Shape.apply(this,arguments)
};
j.prototype.Copy=
function(){
var b=new j;
b.Set(this);
return b
};
j.prototype.Set=function(b){
this.__super.Set.call(this,b);
if(Box2D.is(b,j)){
b=b instanceof j?b:null;
this.m_centroid.SetV(b.m_centroid);
this.m_vertexCount=b.m_vertexCount;
this.Reserve(this.m_vertexCount);
for(var c=0;
c<this.m_vertexCount;
c++)this.m_vertices[c].SetV(b.m_vertices[c]),this.m_normals[c].SetV(b.m_normals[c])
}
};
j.prototype.SetAsArray=function(b,c){
void 0===c&&(c=0);
for(var d=new Vector,e=0,g,e=0;
e<b.length;
++e)g=b[e],d.push(g);
this.SetAsVector(d,
c)
};
j.AsArray=function(b,c){
void 0===c&&(c=0);
var d=new j;
d.SetAsArray(b,c);
return d
};
j.prototype.SetAsVector=function(c,d){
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
var g=parseInt(e),m=parseInt(e+1<this.m_vertexCount?e+1:0),g=s.SubtractVV(this.m_vertices[m],this.m_vertices[g]);
b.b2Assert(g.LengthSquared()>Number.MIN_VALUE);
this.m_normals[e].SetV(s.CrossVF(g,
1));
this.m_normals[e].Normalize()
}this.m_centroid=j.ComputeCentroid(this.m_vertices,this.m_vertexCount)
};
j.AsVector=function(b,c){
void 0===c&&(c=0);
var d=new j;
d.SetAsVector(b,c);
return d
};
j.prototype.SetAsBox=function(b,c){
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
j.AsBox=function(b,c){
void 0===b&&(b=0);
void 0===c&&(c=0);
var d=new j;
d.SetAsBox(b,c);
return d
};
j.prototype.SetAsOrientedBox=function(b,c,d,e){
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
b=new y;
b.position=d;
b.R.Set(e);
for(d=0;
d<this.m_vertexCount;
++d)this.m_vertices[d]=s.MulX(b,this.m_vertices[d]),this.m_normals[d]=s.MulMV(b.R,this.m_normals[d])
};
j.AsOrientedBox=function(b,c,d,e){
void 0===b&&(b=0);
void 0===c&&(c=0);
void 0===d&&(d=null);
void 0===e&&(e=0);
var g=new j;
g.SetAsOrientedBox(b,c,d,e);
return g
};
j.prototype.SetAsEdge=function(b,c){
this.m_vertexCount=2;
this.Reserve(2);
this.m_vertices[0].SetV(b);
this.m_vertices[1].SetV(c);
this.m_centroid.x=0.5*(b.x+c.x);

this.m_centroid.y=0.5*(b.y+c.y);
this.m_normals[0]=s.CrossVF(s.SubtractVV(c,b),1);
this.m_normals[0].Normalize();
this.m_normals[1].x=-this.m_normals[0].x;
this.m_normals[1].y=-this.m_normals[0].y
};
j.AsEdge=function(b,c){
var d=new j;
d.SetAsEdge(b,c);
return d
};
j.prototype.TestPoint=function(b,c){
var d;
d=b.R;
for(var e=c.x-b.position.x,g=c.y-b.position.y,m=e*d.col1.x+g*d.col1.y,j=e*d.col2.x+g*d.col2.y,s=0;
s<this.m_vertexCount;
++s)if(d=this.m_vertices[s],e=m-d.x,g=j-d.y,d=this.m_normals[s],0<d.x*e+d.y*g)return!1;

return!0
};
j.prototype.RayCast=function(b,c,d){
var e=0,g=c.maxFraction,m=0,j=0,s,r,m=c.p1.x-d.position.x,j=c.p1.y-d.position.y;
s=d.R;
var u=m*s.col1.x+j*s.col1.y,A=m*s.col2.x+j*s.col2.y,m=c.p2.x-d.position.x,j=c.p2.y-d.position.y;
s=d.R;
c=m*s.col1.x+j*s.col1.y-u;
s=m*s.col2.x+j*s.col2.y-A;
for(var y=-1,n=0;
n<this.m_vertexCount;
++n){
r=this.m_vertices[n];
m=r.x-u;
j=r.y-A;
r=this.m_normals[n];
m=r.x*m+r.y*j;
j=r.x*c+r.y*s;
if(0==j){
if(0>m)return!1
}else 0>j&&m<e*j?(e=m/j,y=n):0<j&&m<g*j&&(g=m/j);
if(g<e-Number.MIN_VALUE)return!1
}return 0<=
y?(b.fraction=e,s=d.R,r=this.m_normals[y],b.normal.x=s.col1.x*r.x+s.col2.x*r.y,b.normal.y=s.col1.y*r.x+s.col2.y*r.y,!0):!1
};
j.prototype.ComputeAABB=function(b,c){
for(var d=c.R,e=this.m_vertices[0],g=c.position.x+(d.col1.x*e.x+d.col2.x*e.y),m=c.position.y+(d.col1.y*e.x+d.col2.y*e.y),j=g,s=m,r=1;
r<this.m_vertexCount;
++r)var e=this.m_vertices[r],u=c.position.x+(d.col1.x*e.x+d.col2.x*e.y),e=c.position.y+(d.col1.y*e.x+d.col2.y*e.y),g=g<u?g:u,m=m<e?m:e,j=j>u?j:u,s=s>e?s:e;
b.lowerBound.x=g-this.m_radius;

b.lowerBound.y=m-this.m_radius;
b.upperBound.x=j+this.m_radius;
b.upperBound.y=s+this.m_radius
};
j.prototype.ComputeMass=function(b,c){
void 0===c&&(c=0);
if(2==this.m_vertexCount)b.center.x=0.5*(this.m_vertices[0].x+this.m_vertices[1].x),b.center.y=0.5*(this.m_vertices[0].y+this.m_vertices[1].y),b.mass=0,b.I=0;
else{
for(var d=0,e=0,g=0,m=0,j=1/3,s=0;
s<this.m_vertexCount;
++s)var r=this.m_vertices[s],u=s+1<this.m_vertexCount?this.m_vertices[parseInt(s+1)]:this.m_vertices[0],A=r.x-0,y=r.y-0,n=u.x-0,x=u.y-
0,E=A*x-y*n,v=0.5*E,g=g+v,d=d+v*j*(0+r.x+u.x),e=e+v*j*(0+r.y+u.y),r=A,m=m+E*(j*(0.25*(r*r+n*r+n*n)+(0*r+0*n))+0+(j*(0.25*(y*y+x*y+x*x)+(0*y+0*x))+0));
b.mass=c*g;
b.center.Set(d*(1/g),e*(1/g));
b.I=c*m
}
};
j.prototype.ComputeSubmergedArea=function(b,c,d,g){
void 0===c&&(c=0);
var m=s.MulTMV(d.R,b),j=c-s.Dot(b,d.position),r=new Vector_a2j_Number,u=0,A=-1;
c=-1;
var y=!1;
for(b=b=0;
b<this.m_vertexCount;
++b){
r[b]=s.Dot(m,this.m_vertices[b])-j;
var B=r[b]<-Number.MIN_VALUE;
0<b&&(B?y||(A=b-1,u++):y&&(c=b-1,u++));

y=B
}switch(u){
case 0:return y?(b=new e,this.ComputeMass(b,1),g.SetV(s.MulX(d,b.center)),b.mass):0;
case 1:-1==A?A=this.m_vertexCount-1:c=this.m_vertexCount-1
}b=parseInt((A+1)%this.m_vertexCount);
m=parseInt((c+1)%this.m_vertexCount);
j=(0-r[A])/(r[b]-r[A]);
r=(0-r[c])/(r[m]-r[c]);
A=new z(this.m_vertices[A].x*(1-j)+this.m_vertices[b].x*j,this.m_vertices[A].y*(1-j)+this.m_vertices[b].y*j);
c=new z(this.m_vertices[c].x*(1-r)+this.m_vertices[m].x*r,this.m_vertices[c].y*(1-r)+this.m_vertices[m].y*r);
r=0;
j=
new z;
for(u=this.m_vertices[b];
b!=m;
)b=(b+1)%this.m_vertexCount,y=b==m?c:this.m_vertices[b],B=0.5*((u.x-A.x)*(y.y-A.y)-(u.y-A.y)*(y.x-A.x)),r+=B,j.x+=B*(A.x+u.x+y.x)/3,j.y+=B*(A.y+u.y+y.y)/3,u=y;
j.Multiply(1/r);
g.SetV(s.MulX(d,j));
return r
};
j.prototype.GetVertexCount=function(){
return this.m_vertexCount
};
j.prototype.GetVertices=function(){
return this.m_vertices
};
j.prototype.GetNormals=function(){
return this.m_normals
};
j.prototype.GetSupport=function(b){
for(var c=0,d=this.m_vertices[0].x*b.x+this.m_vertices[0].y*
b.y,e=1;
e<this.m_vertexCount;
++e){
var g=this.m_vertices[e].x*b.x+this.m_vertices[e].y*b.y;
g>d&&(c=e,d=g)
}return c
};
j.prototype.GetSupportVertex=function(b){
for(var c=0,d=this.m_vertices[0].x*b.x+this.m_vertices[0].y*b.y,e=1;
e<this.m_vertexCount;
++e){
var g=this.m_vertices[e].x*b.x+this.m_vertices[e].y*b.y;
g>d&&(c=e,d=g)
}return this.m_vertices[c]
};
j.prototype.Validate=function(){
return!1
};
j.prototype.b2PolygonShape=function(){
this.__super.b2Shape.call(this);
this.m_type=r.e_polygonShape;
this.m_centroid=
new z;
this.m_vertices=new Vector;
this.m_normals=new Vector
};
j.prototype.Reserve=function(b){
void 0===b&&(b=0);
for(var c=parseInt(this.m_vertices.length);
c<b;
c++)this.m_vertices[c]=new z,this.m_normals[c]=new z
};
j.ComputeCentroid=function(b,c){
void 0===c&&(c=0);
for(var d=new z,e=0,g=1/3,j=0;
j<c;
++j){
var m=b[j],s=j+1<c?b[parseInt(j+1)]:b[0],r=0.5*((m.x-0)*(s.y-0)-(m.y-0)*(s.x-0)),e=e+r;
d.x+=r*g*(0+m.x+s.x);
d.y+=r*g*(0+m.y+s.y)
}d.x*=1/e;
d.y*=1/e;
return d
};
j.ComputeOBB=function(b,c,d){
void 0===d&&(d=
0);
for(var e=0,g=new Vector(d+1),e=0;
e<d;
++e)g[e]=c[e];
g[d]=g[0];
c=Number.MAX_VALUE;
for(e=1;
e<=d;
++e){
for(var j=g[parseInt(e-1)],m=g[e].x-j.x,s=g[e].y-j.y,r=Math.sqrt(m*m+s*s),m=m/r,s=s/r,u=-s,A=m,y=r=Number.MAX_VALUE,n=-Number.MAX_VALUE,x=-Number.MAX_VALUE,E=0;
E<d;
++E){
var v=g[E].x-j.x,M=g[E].y-j.y,I=m*v+s*M,v=u*v+A*M;
I<r&&(r=I);
v<y&&(y=v);
I>n&&(n=I);
v>x&&(x=v)
}E=(n-r)*(x-y);
E<0.95*c&&(c=E,b.R.col1.x=m,b.R.col1.y=s,b.R.col2.x=u,b.R.col2.y=A,m=0.5*(r+n),s=0.5*(y+x),u=b.R,b.center.x=j.x+(u.col1.x*
m+u.col2.x*s),b.center.y=j.y+(u.col1.y*m+u.col2.y*s),b.extents.x=0.5*(n-r),b.extents.y=0.5*(x-y))
}
};
Box2D.postDefs.push(function(){
Box2D.Collision.Shapes.b2PolygonShape.s_mat=new m
});
r.b2Shape=function(){

};
r.prototype.Copy=function(){
return null
};
r.prototype.Set=function(b){
this.m_radius=b.m_radius
};
r.prototype.GetType=function(){
return this.m_type
};
r.prototype.TestPoint=function(){
return!1
};
r.prototype.RayCast=function(){
return!1
};
r.prototype.ComputeAABB=function(){

};
r.prototype.ComputeMass=function(){

};

r.prototype.ComputeSubmergedArea=function(){
return 0
};
r.TestOverlap=function(b,c,d,e){
var g=new A;
g.proxyA=new J;
g.proxyA.Set(b);
g.proxyB=new J;
g.proxyB.Set(d);
g.transformA=c;
g.transformB=e;
g.useRadii=!0;
b=new F;
b.count=0;
c=new B;
u.Distance(c,b,g);
return c.distance<10*Number.MIN_VALUE
};
r.prototype.b2Shape=function(){
this.m_type=r.e_unknownShape;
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
b.prototype.b2Color=function(b,c,j){
void 0===b&&(b=0);
void 0===c&&(c=0);
void 0===j&&(j=0);
this._r=Box2D.parseUInt(255*d.Clamp(b,0,1));
this._g=Box2D.parseUInt(255*d.Clamp(c,0,1));
this._b=Box2D.parseUInt(255*d.Clamp(j,0,1))
};
b.prototype.Set=function(b,c,j){
void 0===b&&(b=0);
void 0===c&&(c=0);
void 0===j&&(j=0);
this._r=Box2D.parseUInt(255*d.Clamp(b,0,1));
this._g=
Box2D.parseUInt(255*d.Clamp(c,0,1));
this._b=Box2D.parseUInt(255*d.Clamp(j,0,1))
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
var b=Box2D.Common.Math.b2Mat22,c=Box2D.Common.Math.b2Mat33,d=Box2D.Common.Math.b2Math,g=Box2D.Common.Math.b2Sweep,e=Box2D.Common.Math.b2Transform,j=Box2D.Common.Math.b2Vec2,r=Box2D.Common.Math.b2Vec3;
b.b2Mat22=function(){
this.col1=new j;
this.col2=new j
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
var c=this.col1.x,d=this.col2.x,e=this.col1.y,g=this.col2.y,j=c*g-d*e;
0!=j&&(j=1/j);
b.col1.x=j*g;
b.col2.x=-j*d;
b.col1.y=-j*e;
b.col2.y=j*c;
return b
};
b.prototype.Solve=function(b,c,d){
void 0===c&&(c=0);
void 0===d&&(d=0);
var e=this.col1.x,g=this.col2.x,j=this.col1.y,r=this.col2.y,J=e*r-g*j;
0!=J&&(J=1/J);

b.x=J*(r*c-g*d);
b.y=J*(e*d-j*c);
return b
};
b.prototype.Abs=function(){
this.col1.Abs();
this.col2.Abs()
};
c.b2Mat33=function(){
this.col1=new r;
this.col2=new r;
this.col3=new r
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
var e=this.col1.x,g=this.col2.x,j=this.col1.y,r=this.col2.y,J=e*r-g*j;
0!=J&&(J=1/J);
b.x=J*(r*c-g*d);
b.y=J*(e*d-j*c);
return b
};
c.prototype.Solve33=function(b,c,d,e){
void 0===c&&(c=0);
void 0===d&&(d=0);
void 0===e&&(e=0);
var g=this.col1.x,
j=this.col1.y,r=this.col1.z,J=this.col2.x,F=this.col2.y,t=this.col2.z,G=this.col3.x,K=this.col3.y,S=this.col3.z,L=g*(F*S-t*K)+j*(t*G-J*S)+r*(J*K-F*G);
0!=L&&(L=1/L);
b.x=L*(c*(F*S-t*K)+d*(t*G-J*S)+e*(J*K-F*G));
b.y=L*(g*(d*S-e*K)+j*(e*G-c*S)+r*(c*K-d*G));
b.z=L*(g*(F*e-t*d)+j*(t*c-J*e)+r*(J*d-F*c));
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
return new j(c*b.y,-c*b.x)
};
d.CrossFV=function(b,c){
void 0===b&&(b=0);
return new j(-b*c.y,b*c.x)
};
d.MulMV=function(b,c){
return new j(b.col1.x*c.x+b.col2.x*c.y,b.col1.y*c.x+b.col2.y*c.y)
};
d.MulTMV=function(b,c){
return new j(d.Dot(c,b.col1),d.Dot(c,b.col2))
};
d.MulX=function(b,c){
var e=d.MulMV(b.R,c);
e.x+=b.position.x;
e.y+=b.position.y;
return e
};
d.MulXT=function(b,c){
var e=d.SubtractVV(c,b.position),g=e.x*b.R.col1.x+e.y*b.R.col1.y;
e.y=e.x*b.R.col2.x+e.y*b.R.col2.y;
e.x=g;
return e
};

d.AddVV=function(b,c){
return new j(b.x+c.x,b.y+c.y)
};
d.SubtractVV=function(b,c){
return new j(b.x-c.x,b.y-c.y)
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
return new j(b*c.x,b*c.y)
};
d.AddMM=function(c,e){
return b.FromVV(d.AddVV(c.col1,e.col1),d.AddVV(c.col2,e.col2))
};
d.MulMM=function(c,e){
return b.FromVV(d.MulMV(c,e.col1),d.MulMV(c,e.col2))
};
d.MulTMM=function(c,
e){
var g=new j(d.Dot(c.col1,e.col1),d.Dot(c.col2,e.col1)),r=new j(d.Dot(c.col1,e.col2),d.Dot(c.col2,e.col2));
return b.FromVV(g,r)
};
d.Abs=function(b){
void 0===b&&(b=0);
return 0<b?b:-b
};
d.AbsV=function(b){
return new j(d.Abs(b.x),d.Abs(b.y))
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
return new j(d.Min(b.x,c.x),d.Min(b.y,c.y))
};
d.Max=function(b,c){
void 0===b&&(b=0);
void 0===c&&(c=0);

return b>c?b:c
};
d.MaxV=function(b,c){
return new j(d.Max(b.x,c.x),d.Max(b.y,c.y))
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
Box2D.Common.Math.b2Math.b2Vec2_zero=new j(0,0);
Box2D.Common.Math.b2Math.b2Mat22_identity=b.FromVV(new j(1,0),new j(0,1));
Box2D.Common.Math.b2Math.b2Transform_identity=new e(d.b2Vec2_zero,d.b2Mat22_identity)
});
g.b2Sweep=function(){
this.localCenter=new j;
this.c0=new j;
this.c=new j
};
g.prototype.Set=function(b){
this.localCenter.SetV(b.localCenter);

this.c0.SetV(b.c0);
this.c.SetV(b.c);
this.a0=b.a0;
this.a=b.a;
this.t0=b.t0
};
g.prototype.Copy=function(){
var b=new g;
b.localCenter.SetV(this.localCenter);
b.c0.SetV(this.c0);
b.c.SetV(this.c);
b.a0=this.a0;
b.a=this.a;
b.t0=this.t0;
return b
};
g.prototype.GetTransform=function(b,c){
void 0===c&&(c=0);
b.position.x=(1-c)*this.c0.x+c*this.c.x;
b.position.y=(1-c)*this.c0.y+c*this.c.y;
b.R.Set((1-c)*this.a0+c*this.a);
var d=b.R;
b.position.x-=d.col1.x*this.localCenter.x+d.col2.x*this.localCenter.y;
b.position.y-=d.col1.y*
this.localCenter.x+d.col2.y*this.localCenter.y
};
g.prototype.Advance=function(b){
void 0===b&&(b=0);
if(this.t0<b&&1-this.t0>Number.MIN_VALUE){
var c=(b-this.t0)/(1-this.t0);
this.c0.x=(1-c)*this.c0.x+c*this.c.x;
this.c0.y=(1-c)*this.c0.y+c*this.c.y;
this.a0=(1-c)*this.a0+c*this.a;
this.t0=b
}
};
e.b2Transform=function(){
this.position=new j;
this.R=new b
};
e.prototype.b2Transform=function(b,c){
void 0===b&&(b=null);
void 0===c&&(c=null);
b&&(this.position.SetV(b),this.R.SetM(c))
};
e.prototype.Initialize=function(b,
c){
this.position.SetV(b);
this.R.SetM(c)
};
e.prototype.SetIdentity=function(){
this.position.SetZero();
this.R.SetIdentity()
};
e.prototype.Set=function(b){
this.position.SetV(b.position);
this.R.SetM(b.R)
};
e.prototype.GetAngle=function(){
return Math.atan2(this.R.col1.y,this.R.col1.x)
};
j.b2Vec2=function(){

};
j.prototype.b2Vec2=function(b,c){
void 0===b&&(b=0);
void 0===c&&(c=0);
this.x=b;
this.y=c
};
j.prototype.SetZero=function(){
this.y=this.x=0
};
j.prototype.Set=function(b,c){
void 0===b&&(b=0);
void 0===c&&(c=0);

this.x=b;
this.y=c
};
j.prototype.SetV=function(b){
this.x=b.x;
this.y=b.y
};
j.prototype.GetNegative=function(){
return new j(-this.x,-this.y)
};
j.prototype.NegativeSelf=function(){
this.x=-this.x;
this.y=-this.y
};
j.Make=function(b,c){
void 0===b&&(b=0);
void 0===c&&(c=0);
return new j(b,c)
};
j.prototype.Copy=function(){
return new j(this.x,this.y)
};
j.prototype.Add=function(b){
this.x+=b.x;
this.y+=b.y
};
j.prototype.Subtract=function(b){
this.x-=b.x;
this.y-=b.y
};
j.prototype.Multiply=function(b){
void 0===b&&(b=0);
this.x*=
b;
this.y*=b
};
j.prototype.MulM=function(b){
var c=this.x;
this.x=b.col1.x*c+b.col2.x*this.y;
this.y=b.col1.y*c+b.col2.y*this.y
};
j.prototype.MulTM=function(b){
var c=d.Dot(this,b.col1);
this.y=d.Dot(this,b.col2);
this.x=c
};
j.prototype.CrossVF=function(b){
void 0===b&&(b=0);
var c=this.x;
this.x=b*this.y;
this.y=-b*c
};
j.prototype.CrossFV=function(b){
void 0===b&&(b=0);
var c=this.x;
this.x=-b*this.y;
this.y=b*c
};
j.prototype.MinV=function(b){
this.x=this.x<b.x?this.x:b.x;
this.y=this.y<b.y?this.y:b.y
};
j.prototype.MaxV=
function(b){
this.x=this.x>b.x?this.x:b.x;
this.y=this.y>b.y?this.y:b.y
};
j.prototype.Abs=function(){
0>this.x&&(this.x=-this.x);
0>this.y&&(this.y=-this.y)
};
j.prototype.Length=function(){
return Math.sqrt(this.x*this.x+this.y*this.y)
};
j.prototype.LengthSquared=function(){
return this.x*this.x+this.y*this.y
};
j.prototype.Normalize=function(){
var b=Math.sqrt(this.x*this.x+this.y*this.y);
if(b<Number.MIN_VALUE)return 0;
var c=1/b;
this.x*=c;
this.y*=c;
return b
};
j.prototype.IsValid=function(){
return d.IsValid(this.x)&&
d.IsValid(this.y)
};
r.b2Vec3=function(){

};
r.prototype.b2Vec3=function(b,c,d){
void 0===b&&(b=0);
void 0===c&&(c=0);
void 0===d&&(d=0);
this.x=b;
this.y=c;
this.z=d
};
r.prototype.SetZero=function(){
this.x=this.y=this.z=0
};
r.prototype.Set=function(b,c,d){
void 0===b&&(b=0);
void 0===c&&(c=0);
void 0===d&&(d=0);
this.x=b;
this.y=c;
this.z=d
};
r.prototype.SetV=function(b){
this.x=b.x;
this.y=b.y;
this.z=b.z
};
r.prototype.GetNegative=function(){
return new r(-this.x,-this.y,-this.z)
};
r.prototype.NegativeSelf=function(){
this.x=
-this.x;
this.y=-this.y;
this.z=-this.z
};
r.prototype.Copy=function(){
return new r(this.x,this.y,this.z)
};
r.prototype.Add=function(b){
this.x+=b.x;
this.y+=b.y;
this.z+=b.z
};
r.prototype.Subtract=function(b){
this.x-=b.x;
this.y-=b.y;
this.z-=b.z
};
r.prototype.Multiply=function(b){
void 0===b&&(b=0);
this.x*=b;
this.y*=b;
this.z*=b
}
})();

(function(){
var b=Box2D.Common.Math.b2Math,c=Box2D.Common.Math.b2Sweep,d=Box2D.Common.Math.b2Transform,g=Box2D.Common.Math.b2Vec2,e=Box2D.Common.b2Color,j=Box2D.Common.b2Settings,r=Box2D.Collision.b2AABB,m=Box2D.Collision.b2ContactPoint,s=Box2D.Collision.b2DynamicTreeBroadPhase,y=Box2D.Collision.b2RayCastInput,z=Box2D.Collision.b2RayCastOutput,u=Box2D.Collision.Shapes.b2CircleShape,A=Box2D.Collision.Shapes.b2EdgeShape,B=Box2D.Collision.Shapes.b2MassData,J=Box2D.Collision.Shapes.b2PolygonShape,F=Box2D.Collision.Shapes.b2Shape,
t=Box2D.Dynamics.b2Body,G=Box2D.Dynamics.b2BodyDef,K=Box2D.Dynamics.b2ContactFilter,S=Box2D.Dynamics.b2ContactImpulse,L=Box2D.Dynamics.b2ContactListener,Q=Box2D.Dynamics.b2ContactManager,D=Box2D.Dynamics.b2DebugDraw,T=Box2D.Dynamics.b2DestructionListener,N=Box2D.Dynamics.b2FilterData,O=Box2D.Dynamics.b2Fixture,X=Box2D.Dynamics.b2FixtureDef,U=Box2D.Dynamics.b2Island,n=Box2D.Dynamics.b2TimeStep,x=Box2D.Dynamics.b2World,E=Box2D.Dynamics.Contacts.b2Contact,v=Box2D.Dynamics.Contacts.b2ContactFactory,M=
Box2D.Dynamics.Contacts.b2ContactSolver,I=Box2D.Dynamics.Joints.b2Joint,H=Box2D.Dynamics.Joints.b2PulleyJoint;
t.b2Body=function(){
this.m_xf=new d;
this.m_sweep=new c;
this.m_linearVelocity=new g;
this.m_force=new g
};
t.prototype.connectEdges=function(c,d,e){
void 0===e&&(e=0);
var n=Math.atan2(d.GetDirectionVector().y,d.GetDirectionVector().x);
e=b.MulFV(Math.tan(0.5*(n-e)),d.GetDirectionVector());
e=b.SubtractVV(e,d.GetNormalVector());
e=b.MulFV(j.b2_toiSlop,e);
e=b.AddVV(e,d.GetVertex1());
var g=b.AddVV(c.GetDirectionVector(),
d.GetDirectionVector());
g.Normalize();
var v=0<b.Dot(c.GetDirectionVector(),d.GetNormalVector());
c.SetNextEdge(d,e,g,v);
d.SetPrevEdge(c,e,g,v);
return n
};
t.prototype.CreateFixture=function(b){
if(!0==this.m_world.IsLocked())return null;
var c=new O;
c.Create(this,this.m_xf,b);
this.m_flags&t.e_activeFlag&&c.CreateProxy(this.m_world.m_contactManager.m_broadPhase,this.m_xf);
c.m_next=this.m_fixtureList;
this.m_fixtureList=c;
++this.m_fixtureCount;
c.m_body=this;
0<c.m_density&&this.ResetMassData();
this.m_world.m_flags|=
x.e_newFixture;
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
var d=c.contact,c=c.next,e=d.GetFixtureA(),n=d.GetFixtureB();
(b==e||b==n)&&this.m_world.m_contactManager.Destroy(d)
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
var b=new G;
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
for(var d=this.GetLinearVelocity().Copy(),e=this.GetAngularVelocity(),n=this.GetWorldCenter(),
g=this.m_world.CreateBody(this.GetDefinition()),j,v=this.m_fixtureList;
v;
)if(c(v)){
var x=v.m_next;
j?j.m_next=x:this.m_fixtureList=x;
this.m_fixtureCount--;
v.m_next=g.m_fixtureList;
g.m_fixtureList=v;
g.m_fixtureCount++;
v.m_body=g;
v=x
}else j=v,v=v.m_next;
this.ResetMassData();
g.ResetMassData();
j=this.GetWorldCenter();
c=g.GetWorldCenter();
j=b.AddVV(d,b.CrossFV(e,b.SubtractVV(j,n)));
d=b.AddVV(d,b.CrossFV(e,b.SubtractVV(c,n)));
this.SetLinearVelocity(j);
g.SetLinearVelocity(d);
this.SetAngularVelocity(e);
g.SetAngularVelocity(e);

this.SynchronizeFixtures();
g.SynchronizeFixtures();
return g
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
c.m_body=n;
c=d
}e.m_fixtureCount=0;
var e=this,n=b;
e.GetWorldCenter();
n.GetWorldCenter();
e.GetLinearVelocity().Copy();
n.GetLinearVelocity().Copy();
e.GetAngularVelocity();
n.GetAngularVelocity();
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
j.b2Assert(!1==this.m_world.IsLocked());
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
for(var c=g.Make(0,0),d=this.m_fixtureList;
d;
d=d.m_next)if(0!=d.m_density){
var e=d.GetMassData();
this.m_mass+=e.mass;
c.x+=e.center.x*e.mass;
c.y+=e.center.y*e.mass;
this.m_I+=e.I
}0<this.m_mass?(this.m_invMass=1/this.m_mass,c.x*=this.m_invMass,c.y*=this.m_invMass):this.m_invMass=this.m_mass=1;
0<this.m_I&&0==(this.m_flags&t.e_fixedRotationFlag)?(this.m_I-=this.m_mass*(c.x*c.x+c.y*c.y),this.m_I*=this.m_inertiaScale,j.b2Assert(0<this.m_I),this.m_invI=1/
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
b=new g(c.col1.x*b.x+c.col2.x*b.y,c.col1.y*b.x+c.col2.y*b.y);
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
return new g(this.m_linearVelocity.x-this.m_angularVelocity*(b.y-this.m_sweep.c.y),this.m_linearVelocity.y+this.m_angularVelocity*(b.x-this.m_sweep.c.x))
};
t.prototype.GetLinearVelocityFromLocalPoint=function(b){
var c=this.m_xf.R;

b=new g(c.col1.x*b.x+c.col2.x*b.y,c.col1.y*b.x+c.col2.y*b.y);
b.x+=this.m_xf.position.x;
b.y+=this.m_xf.position.y;
return new g(this.m_linearVelocity.x-this.m_angularVelocity*(b.y-this.m_sweep.c.y),this.m_linearVelocity.y+this.m_angularVelocity*(b.x-this.m_sweep.c.x))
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
G.b2BodyDef=function(){
this.position=
new g;
this.linearVelocity=new g
};
G.prototype.b2BodyDef=function(){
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
K.b2ContactFilter=function(){

};
K.prototype.ShouldCollide=function(b,c){
var d=b.GetFilterData(),e=c.GetFilterData();
return d.groupIndex==e.groupIndex&&0!=d.groupIndex?
0<d.groupIndex:0!=(d.maskBits&e.categoryBits)&&0!=(d.categoryBits&e.maskBits)
};
K.prototype.RayCollide=function(b,c){
return!b?!0:this.ShouldCollide(b instanceof O?b:null,c)
};
Box2D.postDefs.push(function(){
Box2D.Dynamics.b2ContactFilter.b2_defaultFilter=new K
});
S.b2ContactImpulse=function(){
this.normalImpulses=new Vector_a2j_Number(j.b2_maxManifoldPoints);
this.tangentImpulses=new Vector_a2j_Number(j.b2_maxManifoldPoints)
};
L.b2ContactListener=function(){

};
L.prototype.BeginContact=function(){

};
L.prototype.EndContact=
function(){

};
L.prototype.PreSolve=function(){

};
L.prototype.PostSolve=function(){

};
Box2D.postDefs.push(function(){
Box2D.Dynamics.b2ContactListener.b2_defaultListener=new L
});
Q.b2ContactManager=function(){

};
Q.prototype.b2ContactManager=function(){
this.m_world=null;
this.m_contactCount=0;
this.m_contactFilter=K.b2_defaultFilter;
this.m_contactListener=L.b2_defaultListener;
this.m_contactFactory=new v(this.m_allocator);
this.m_broadPhase=new s
};
Q.prototype.AddPair=function(b,c){
var d=b instanceof O?b:null,
e=c instanceof O?c:null,n=d.GetBody(),g=e.GetBody();
if(n!=g){
for(var j=g.GetContactList();
j;
){
if(j.other==n){
var v=j.contact.GetFixtureA(),x=j.contact.GetFixtureB();
if(v==d&&x==e||v==e&&x==d)return
}j=j.next
}!1!=g.ShouldCollide(n)&&!1!=this.m_contactFilter.ShouldCollide(d,e)&&(j=this.m_contactFactory.Create(d,e),d=j.GetFixtureA(),e=j.GetFixtureB(),n=d.m_body,g=e.m_body,j.m_prev=null,j.m_next=this.m_world.m_contactList,null!=this.m_world.m_contactList&&(this.m_world.m_contactList.m_prev=j),this.m_world.m_contactList=
j,j.m_nodeA.contact=j,j.m_nodeA.other=g,j.m_nodeA.prev=null,j.m_nodeA.next=n.m_contactList,null!=n.m_contactList&&(n.m_contactList.prev=j.m_nodeA),n.m_contactList=j.m_nodeA,j.m_nodeB.contact=j,j.m_nodeB.other=n,j.m_nodeB.prev=null,j.m_nodeB.next=g.m_contactList,null!=g.m_contactList&&(g.m_contactList.prev=j.m_nodeB),g.m_contactList=j.m_nodeB,++this.m_world.m_contactCount)
}
};
Q.prototype.FindNewContacts=function(){
this.m_broadPhase.UpdatePairs(Box2D.generateCallback(this,this.AddPair))
};
Q.prototype.Destroy=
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
Q.prototype.Collide=function(){
for(var b=this.m_world.m_contactList;
b;
){
var c=b.GetFixtureA(),d=b.GetFixtureB(),e=c.GetBody(),n=d.GetBody();
if(!1==e.IsAwake()&&!1==n.IsAwake())b=b.GetNext();
else{
if(b.m_flags&E.e_filterFlag){
if(!1==n.ShouldCollide(e)){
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
Box2D.Dynamics.b2ContactManager.s_evalCP=new m
});
D.b2DebugDraw=function(){

};
D.prototype.b2DebugDraw=function(){

};
D.prototype.SetFlags=function(){

};
D.prototype.GetFlags=function(){

};
D.prototype.AppendFlags=function(){

};
D.prototype.ClearFlags=function(){

};
D.prototype.SetSprite=
function(){

};
D.prototype.GetSprite=function(){

};
D.prototype.SetDrawScale=function(){

};
D.prototype.GetDrawScale=function(){

};
D.prototype.SetLineThickness=function(){

};
D.prototype.GetLineThickness=function(){

};
D.prototype.SetAlpha=function(){

};
D.prototype.GetAlpha=function(){

};
D.prototype.SetFillAlpha=function(){

};
D.prototype.GetFillAlpha=function(){

};
D.prototype.SetXFormScale=function(){

};
D.prototype.GetXFormScale=function(){

};
D.prototype.DrawPolygon=function(){

};
D.prototype.DrawSolidPolygon=function(){

};

D.prototype.DrawCircle=function(){

};
D.prototype.DrawSolidCircle=function(){

};
D.prototype.DrawSegment=function(){

};
D.prototype.DrawTransform=function(){

};
Box2D.postDefs.push(function(){
Box2D.Dynamics.b2DebugDraw.e_shapeBit=1;
Box2D.Dynamics.b2DebugDraw.e_jointBit=2;
Box2D.Dynamics.b2DebugDraw.e_aabbBit=4;
Box2D.Dynamics.b2DebugDraw.e_pairBit=8;
Box2D.Dynamics.b2DebugDraw.e_centerOfMassBit=16;
Box2D.Dynamics.b2DebugDraw.e_controllerBit=32
});
T.b2DestructionListener=function(){

};
T.prototype.SayGoodbyeJoint=
function(){

};
T.prototype.SayGoodbyeFixture=function(){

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
O.b2Fixture=function(){
this.m_filter=new N
};
O.prototype.GetType=function(){
return this.m_shape.GetType()
};
O.prototype.GetShape=function(){
return this.m_shape
};
O.prototype.SetSensor=function(b){
if(this.m_isSensor!=b&&(this.m_isSensor=
b,null!=this.m_body))for(b=this.m_body.GetContactList();
b;
){
var c=b.contact,d=c.GetFixtureA(),e=c.GetFixtureB();
if(d==this||e==this)c.SetSensor(d.IsSensor()||e.IsSensor());
b=b.next
}
};
O.prototype.IsSensor=function(){
return this.m_isSensor
};
O.prototype.SetFilterData=function(b){
this.m_filter=b.Copy();
if(!this.m_body)for(b=this.m_body.GetContactList();
b;
){
var c=b.contact,d=c.GetFixtureA(),e=c.GetFixtureB();
(d==this||e==this)&&c.FlagForFiltering();
b=b.next
}
};
O.prototype.GetFilterData=function(){
return this.m_filter.Copy()
};

O.prototype.GetBody=function(){
return this.m_body
};
O.prototype.GetNext=function(){
return this.m_next
};
O.prototype.GetUserData=function(){
return this.m_userData
};
O.prototype.SetUserData=function(b){
this.m_userData=b
};
O.prototype.TestPoint=function(b){
return this.m_shape.TestPoint(this.m_body.GetTransform(),b)
};
O.prototype.RayCast=function(b,c){
return this.m_shape.RayCast(b,c,this.m_body.GetTransform())
};
O.prototype.GetMassData=function(b){
void 0===b&&(b=null);
null==b&&(b=new B);
this.m_shape.ComputeMass(b,
this.m_density);
return b
};
O.prototype.SetDensity=function(b){
void 0===b&&(b=0);
this.m_density=b
};
O.prototype.GetDensity=function(){
return this.m_density
};
O.prototype.GetFriction=function(){
return this.m_friction
};
O.prototype.SetFriction=function(b){
void 0===b&&(b=0);
this.m_friction=b
};
O.prototype.GetRestitution=function(){
return this.m_restitution
};
O.prototype.SetRestitution=function(b){
void 0===b&&(b=0);
this.m_restitution=b
};
O.prototype.GetAABB=function(){
return this.m_aabb
};
O.prototype.b2Fixture=
function(){
this.m_aabb=new r;
this.m_shape=this.m_next=this.m_body=this.m_userData=null;
this.m_restitution=this.m_friction=this.m_density=0
};
O.prototype.Create=function(b,c,d){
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
O.prototype.Destroy=function(){
this.m_shape=null
};
O.prototype.CreateProxy=function(b,c){
this.m_shape.ComputeAABB(this.m_aabb,
c);
this.m_proxy=b.CreateProxy(this.m_aabb,this)
};
O.prototype.DestroyProxy=function(b){
null!=this.m_proxy&&(b.DestroyProxy(this.m_proxy),this.m_proxy=null)
};
O.prototype.Synchronize=function(c,d,e){
if(this.m_proxy){
var n=new r,g=new r;
this.m_shape.ComputeAABB(n,d);
this.m_shape.ComputeAABB(g,e);
this.m_aabb.Combine(n,g);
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
U.b2Island=function(){

};
U.prototype.b2Island=function(){
this.m_bodies=new Vector;
this.m_contacts=new Vector;
this.m_joints=new Vector
};
U.prototype.Initialize=function(b,c,d,e,n,g){
void 0===b&&(b=0);
void 0===c&&(c=0);
void 0===d&&(d=0);
var j=0;
this.m_bodyCapacity=b;
this.m_contactCapacity=c;
this.m_jointCapacity=d;
this.m_jointCount=this.m_contactCount=
this.m_bodyCount=0;
this.m_allocator=e;
this.m_listener=n;
this.m_contactSolver=g;
for(j=this.m_bodies.length;
j<b;
j++)this.m_bodies[j]=null;
for(j=this.m_contacts.length;
j<c;
j++)this.m_contacts[j]=null;
for(j=this.m_joints.length;
j<d;
j++)this.m_joints[j]=null
};
U.prototype.Clear=function(){
this.m_jointCount=this.m_contactCount=this.m_bodyCount=0
};
U.prototype.Solve=function(c,d,e){
for(var n=0,g=0,v,n=0;
n<this.m_bodyCount;
++n)g=this.m_bodies[n],g.GetType()==t.b2_dynamicBody&&(g.m_linearVelocity.x+=c.dt*(d.x+
g.m_invMass*g.m_force.x),g.m_linearVelocity.y+=c.dt*(d.y+g.m_invMass*g.m_force.y),g.m_angularVelocity+=c.dt*g.m_invI*g.m_torque,g.m_linearVelocity.Multiply(b.Clamp(1-c.dt*g.m_linearDamping,0,1)),g.m_angularVelocity*=b.Clamp(1-c.dt*g.m_angularDamping,0,1));
this.m_contactSolver.Initialize(c,this.m_contacts,this.m_contactCount,this.m_allocator);
d=this.m_contactSolver;
d.InitVelocityConstraints(c);
for(n=0;
n<this.m_jointCount;
++n)v=this.m_joints[n],v.InitVelocityConstraints(c);
for(n=0;
n<c.velocityIterations;
++n){
for(g=
0;
g<this.m_jointCount;
++g)v=this.m_joints[g],v.SolveVelocityConstraints(c);
d.SolveVelocityConstraints()
}for(n=0;
n<this.m_jointCount;
++n)v=this.m_joints[n],v.FinalizeVelocityConstraints();
d.FinalizeVelocityConstraints();
for(n=0;
n<this.m_bodyCount;
++n)if(g=this.m_bodies[n],g.GetType()!=t.b2_staticBody){
var x=c.dt*g.m_linearVelocity.x,m=c.dt*g.m_linearVelocity.y;
x*x+m*m>j.b2_maxTranslationSquared&&(g.m_linearVelocity.Normalize(),g.m_linearVelocity.x*=j.b2_maxTranslation*c.inv_dt,g.m_linearVelocity.y*=
j.b2_maxTranslation*c.inv_dt);
x=c.dt*g.m_angularVelocity;
x*x>j.b2_maxRotationSquared&&(g.m_angularVelocity=0>g.m_angularVelocity?-j.b2_maxRotation*c.inv_dt:j.b2_maxRotation*c.inv_dt);
g.m_sweep.c0.SetV(g.m_sweep.c);
g.m_sweep.a0=g.m_sweep.a;
g.m_sweep.c.x+=c.dt*g.m_linearVelocity.x;
g.m_sweep.c.y+=c.dt*g.m_linearVelocity.y;
g.m_sweep.a+=c.dt*g.m_angularVelocity;
g.SynchronizeTransform()
}for(n=0;
n<c.positionIterations;
++n){
x=d.SolvePositionConstraints(j.b2_contactBaumgarte);
m=!0;
for(g=0;
g<this.m_jointCount;
++g)v=
this.m_joints[g],v=v.SolvePositionConstraints(j.b2_contactBaumgarte),m=m&&v;
if(x&&m)break
}this.Report(d.m_constraints);
if(e){
e=Number.MAX_VALUE;
d=j.b2_linearSleepTolerance*j.b2_linearSleepTolerance;
x=j.b2_angularSleepTolerance*j.b2_angularSleepTolerance;
for(n=0;
n<this.m_bodyCount;
++n)g=this.m_bodies[n],g.GetType()!=t.b2_staticBody&&(0==(g.m_flags&t.e_allowSleepFlag)&&(e=g.m_sleepTime=0),0==(g.m_flags&t.e_allowSleepFlag)||g.m_angularVelocity*g.m_angularVelocity>x||b.Dot(g.m_linearVelocity,g.m_linearVelocity)>
d?e=g.m_sleepTime=0:(g.m_sleepTime+=c.dt,e=b.Min(e,g.m_sleepTime)));
if(e>=j.b2_timeToSleep)for(n=0;
n<this.m_bodyCount;
++n)g=this.m_bodies[n],g.SetAwake(!1)
}
};
U.prototype.SolveTOI=function(b){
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
var n=b.dt*d.m_linearVelocity.x,g=b.dt*d.m_linearVelocity.y;
n*n+g*g>j.b2_maxTranslationSquared&&(d.m_linearVelocity.Normalize(),d.m_linearVelocity.x*=j.b2_maxTranslation*b.inv_dt,d.m_linearVelocity.y*=j.b2_maxTranslation*b.inv_dt);
n=b.dt*d.m_angularVelocity;
n*n>j.b2_maxRotationSquared&&(d.m_angularVelocity=0>d.m_angularVelocity?-j.b2_maxRotation*b.inv_dt:j.b2_maxRotation*b.inv_dt);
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
n=e.SolvePositionConstraints(0.75);
g=!0;
for(d=0;
d<this.m_jointCount;
++d)var v=this.m_joints[d].SolvePositionConstraints(j.b2_contactBaumgarte),g=g&&v;
if(n&&g)break
}this.Report(e.m_constraints)
};
U.prototype.Report=function(b){
if(null!=this.m_listener)for(var c=0;
c<this.m_contactCount;
++c){
for(var d=this.m_contacts[c],
e=b[c],n=0;
n<e.pointCount;
++n)U.s_impulse.normalImpulses[n]=e.points[n].normalImpulse,U.s_impulse.tangentImpulses[n]=e.points[n].tangentImpulse;
this.m_listener.PostSolve(d,U.s_impulse)
}
};
U.prototype.AddBody=function(b){
b.m_islandIndex=this.m_bodyCount;
this.m_bodies[this.m_bodyCount++]=b
};
U.prototype.AddContact=function(b){
this.m_contacts[this.m_contactCount++]=b
};
U.prototype.AddJoint=function(b){
this.m_joints[this.m_jointCount++]=b
};
Box2D.postDefs.push(function(){
Box2D.Dynamics.b2Island.s_impulse=
new S
});
n.b2TimeStep=function(){

};
n.prototype.Set=function(b){
this.dt=b.dt;
this.inv_dt=b.inv_dt;
this.positionIterations=b.positionIterations;
this.velocityIterations=b.velocityIterations;
this.warmStarting=b.warmStarting
};
x.b2World=function(){
this.s_stack=new Vector;
this.m_contactManager=new Q;
this.m_contactSolver=new M;
this.m_island=new U
};
x.prototype.b2World=function(b,c){
this.m_controllerList=this.m_jointList=this.m_contactList=this.m_bodyList=this.m_debugDraw=this.m_destructionListener=null;
this.m_controllerCount=
this.m_jointCount=this.m_contactCount=this.m_bodyCount=0;
x.m_warmStarting=!0;
x.m_continuousPhysics=!0;
this.m_allowSleep=c;
this.m_gravity=b;
this.m_inv_dt0=0;
this.m_contactManager.m_world=this;
this.m_groundBody=this.CreateBody(new G)
};
x.prototype.SetDestructionListener=function(b){
this.m_destructionListener=b
};
x.prototype.SetContactFilter=function(b){
this.m_contactManager.m_contactFilter=b
};
x.prototype.SetContactListener=function(b){
this.m_contactManager.m_contactListener=b
};
x.prototype.SetDebugDraw=
function(b){
this.m_debugDraw=b
};
x.prototype.SetBroadPhase=function(b){
var c=this.m_contactManager.m_broadPhase;
this.m_contactManager.m_broadPhase=b;
for(var d=this.m_bodyList;
d;
d=d.m_next)for(var e=d.m_fixtureList;
e;
e=e.m_next)e.m_proxy=b.CreateProxy(c.GetFatAABB(e.m_proxy),e)
};
x.prototype.Validate=function(){
this.m_contactManager.m_broadPhase.Validate()
};
x.prototype.GetProxyCount=function(){
return this.m_contactManager.m_broadPhase.GetProxyCount()
};
x.prototype.CreateBody=function(b){
if(!0==this.IsLocked())return null;

b=new t(b,this);
b.m_prev=null;
if(b.m_next=this.m_bodyList)this.m_bodyList.m_prev=b;
this.m_bodyList=b;
++this.m_bodyCount;
return b
};
x.prototype.DestroyBody=function(b){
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
x.prototype.CreateJoint=function(b){
var c=I.Create(b,null);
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

x.prototype.DestroyJoint=function(b){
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
I.Destroy(b,null);
--this.m_jointCount;
if(!1==c)for(b=e.GetContactList();
b;
)b.other==d&&b.contact.FlagForFiltering(),b=b.next
};
x.prototype.AddController=function(b){
b.m_next=this.m_controllerList;
b.m_prev=null;
this.m_controllerList=b;
b.m_world=this;
this.m_controllerCount++;
return b
};
x.prototype.RemoveController=function(b){
b.m_prev&&(b.m_prev.m_next=
b.m_next);
b.m_next&&(b.m_next.m_prev=b.m_prev);
this.m_controllerList==b&&(this.m_controllerList=b.m_next);
this.m_controllerCount--
};
x.prototype.CreateController=function(b){
if(b.m_world!=this)throw Error("Controller can only be a member of one world");
b.m_next=this.m_controllerList;
b.m_prev=null;
this.m_controllerList&&(this.m_controllerList.m_prev=b);
this.m_controllerList=b;
++this.m_controllerCount;
b.m_world=this;
return b
};
x.prototype.DestroyController=function(b){
b.Clear();
b.m_next&&(b.m_next.m_prev=
b.m_prev);
b.m_prev&&(b.m_prev.m_next=b.m_next);
b==this.m_controllerList&&(this.m_controllerList=b.m_next);
--this.m_controllerCount
};
x.prototype.SetWarmStarting=function(b){
x.m_warmStarting=b
};
x.prototype.SetContinuousPhysics=function(b){
x.m_continuousPhysics=b
};
x.prototype.GetBodyCount=function(){
return this.m_bodyCount
};
x.prototype.GetJointCount=function(){
return this.m_jointCount
};
x.prototype.GetContactCount=function(){
return this.m_contactCount
};
x.prototype.SetGravity=function(b){
this.m_gravity=
b
};
x.prototype.GetGravity=function(){
return this.m_gravity
};
x.prototype.GetGroundBody=function(){
return this.m_groundBody
};
x.prototype.Step=function(b,c,d){
void 0===b&&(b=0);
void 0===c&&(c=0);
void 0===d&&(d=0);
this.m_flags&x.e_newFixture&&(this.m_contactManager.FindNewContacts(),this.m_flags&=~x.e_newFixture);
this.m_flags|=x.e_locked;
var e=x.s_timestep2;
e.dt=b;
e.velocityIterations=c;
e.positionIterations=d;
e.inv_dt=0<b?1/b:0;
e.dtRatio=this.m_inv_dt0*b;
e.warmStarting=x.m_warmStarting;
this.m_contactManager.Collide();

0<e.dt&&this.Solve(e);
x.m_continuousPhysics&&0<e.dt&&this.SolveTOI(e);
0<e.dt&&(this.m_inv_dt0=e.inv_dt);
this.m_flags&=~x.e_locked
};
x.prototype.ClearForces=function(){
for(var b=this.m_bodyList;
b;
b=b.m_next)b.m_force.SetZero(),b.m_torque=0
};
x.prototype.DrawDebugData=function(){
if(null!=this.m_debugDraw){
this.m_debugDraw.m_sprite.graphics.clear();
var b=this.m_debugDraw.GetFlags(),c,d,n;
new g;
new g;
new g;
var j;
new r;
new r;
new g;
new g;
new g;
new g;
var v=new e(0,0,0);
if(b&D.e_shapeBit)for(c=this.m_bodyList;
c;
c=
c.m_next){
j=c.m_xf;
for(d=c.GetFixtureList();
d;
d=d.m_next)n=d.GetShape(),!1==c.IsActive()?v.Set(0.5,0.5,0.3):c.GetType()==t.b2_staticBody?v.Set(0.5,0.9,0.5):c.GetType()==t.b2_kinematicBody?v.Set(0.5,0.5,0.9):!1==c.IsAwake()?v.Set(0.6,0.6,0.6):v.Set(0.9,0.7,0.7),this.DrawShape(n,j,v)
}if(b&D.e_jointBit)for(c=this.m_jointList;
c;
c=c.m_next)this.DrawJoint(c);
if(b&D.e_controllerBit)for(c=this.m_controllerList;
c;
c=c.m_next)c.Draw(this.m_debugDraw);
if(b&D.e_pairBit){
v.Set(0.3,0.9,0.9);
for(c=this.m_contactManager.m_contactList;
c;
c=
c.GetNext())n=c.GetFixtureA(),d=c.GetFixtureB(),n=n.GetAABB().GetCenter(),d=d.GetAABB().GetCenter(),this.m_debugDraw.DrawSegment(n,d,v)
}if(b&D.e_aabbBit){
n=this.m_contactManager.m_broadPhase;
j=[new g,new g,new g,new g];
for(c=this.m_bodyList;
c;
c=c.GetNext())if(!1!=c.IsActive())for(d=c.GetFixtureList();
d;
d=d.GetNext()){
var m=n.GetFatAABB(d.m_proxy);
j[0].Set(m.lowerBound.x,m.lowerBound.y);
j[1].Set(m.upperBound.x,m.lowerBound.y);
j[2].Set(m.upperBound.x,m.upperBound.y);
j[3].Set(m.lowerBound.x,m.upperBound.y);

this.m_debugDraw.DrawPolygon(j,4,v)
}
}if(b&D.e_centerOfMassBit)for(c=this.m_bodyList;
c;
c=c.m_next)j=x.s_xf,j.R=c.m_xf.R,j.position=c.GetWorldCenter(),this.m_debugDraw.DrawTransform(j)
}
};
x.prototype.QueryAABB=function(b,c){
var d=this.m_contactManager.m_broadPhase;
d.Query(function(c){
return b(d.GetUserData(c))
},c)
};
x.prototype.QueryShape=function(b,c,e){
void 0===e&&(e=null);
null==e&&(e=new d,e.SetIdentity());
var n=this.m_contactManager.m_broadPhase,g=new r;
c.ComputeAABB(g,e);
n.Query(function(d){
d=n.GetUserData(d)instanceof
O?n.GetUserData(d):null;
return F.TestOverlap(c,e,d.GetShape(),d.GetBody().GetTransform())?b(d):!0
},g)
};
x.prototype.QueryPoint=function(b,c){
var d=this.m_contactManager.m_broadPhase,e=new r;
e.lowerBound.Set(c.x-j.b2_linearSlop,c.y-j.b2_linearSlop);
e.upperBound.Set(c.x+j.b2_linearSlop,c.y+j.b2_linearSlop);
d.Query(function(e){
e=d.GetUserData(e)instanceof O?d.GetUserData(e):null;
return e.TestPoint(c)?b(e):!0
},e)
};
x.prototype.RayCast=function(b,c,d){
var e=this.m_contactManager.m_broadPhase,n=new z,j=new y(c,
d);
e.RayCast(function(j,v){
var x=e.GetUserData(v),x=x instanceof O?x:null;
if(x.RayCast(n,j)){
var l=n.fraction,m=new g((1-l)*c.x+l*d.x,(1-l)*c.y+l*d.y);
return b(x,m,n.normal,l)
}return j.maxFraction
},j)
};
x.prototype.RayCastOne=function(b,c){
var d;
this.RayCast(function(b,c,f,e){
void 0===e&&(e=0);
d=b;
return e
},b,c);
return d
};
x.prototype.RayCastAll=function(b,c){
var d=new Vector;
this.RayCast(function(b){
d[d.length]=b;
return 1
},b,c);
return d
};
x.prototype.GetBodyList=function(){
return this.m_bodyList
};
x.prototype.GetJointList=
function(){
return this.m_jointList
};
x.prototype.GetContactList=function(){
return this.m_contactList
};
x.prototype.IsLocked=function(){
return 0<(this.m_flags&x.e_locked)
};
x.prototype.Solve=function(b){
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
for(var e=this.s_stack,n=this.m_bodyList;
n;
n=n.m_next)if(!(n.m_flags&t.e_islandFlag)&&!(!1==n.IsAwake()||!1==n.IsActive())&&n.GetType()!=t.b2_staticBody){
d.Clear();
var g=0;
e[g++]=n;
for(n.m_flags|=t.e_islandFlag;
0<g;
)if(c=e[--g],d.AddBody(c),!1==c.IsAwake()&&c.SetAwake(!0),c.GetType()!=t.b2_staticBody){
for(var j,v=c.m_contactList;
v;
v=v.next)if(!(v.contact.m_flags&E.e_islandFlag)&&!(!0==
v.contact.IsSensor()||!1==v.contact.IsEnabled()||!1==v.contact.IsTouching()))d.AddContact(v.contact),v.contact.m_flags|=E.e_islandFlag,j=v.other,j.m_flags&t.e_islandFlag||(e[g++]=j,j.m_flags|=t.e_islandFlag);
for(c=c.m_jointList;
c;
c=c.next)!0!=c.joint.m_islandFlag&&(j=c.other,!1!=j.IsActive()&&(d.AddJoint(c.joint),c.joint.m_islandFlag=!0,j.m_flags&t.e_islandFlag||(e[g++]=j,j.m_flags|=t.e_islandFlag)))
}d.Solve(b,this.m_gravity,this.m_allowSleep);
for(g=0;
g<d.m_bodyCount;
++g)c=d.m_bodies[g],c.GetType()==
t.b2_staticBody&&(c.m_flags&=~t.e_islandFlag)
}for(g=0;
g<e.length&&e[g];
++g)e[g]=null;
for(c=this.m_bodyList;
c;
c=c.m_next)!1==c.IsAwake()||!1==c.IsActive()||c.GetType()!=t.b2_staticBody&&c.SynchronizeFixtures();
this.m_contactManager.FindNewContacts()
};
x.prototype.SolveTOI=function(b){
var c,d,e,n=this.m_island;
n.Initialize(this.m_bodyCount,j.b2_maxTOIContactsPerIsland,j.b2_maxTOIJointsPerIsland,null,this.m_contactManager.m_contactListener,this.m_contactSolver);
var g=x.s_queue;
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
var v=null,m=1;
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

var H=c.m_sweep.t0;
c.m_sweep.t0<d.m_sweep.t0?(H=d.m_sweep.t0,c.m_sweep.Advance(H)):d.m_sweep.t0<c.m_sweep.t0&&(H=c.m_sweep.t0,d.m_sweep.Advance(H));
c=e.ComputeTOI(c.m_sweep,d.m_sweep);
j.b2Assert(0<=c&&1>=c);
0<c&&1>c&&(c=(1-c)*H+c,1<c&&(c=1));
e.m_toi=c;
e.m_flags|=E.e_toiFlag
}Number.MIN_VALUE<c&&c<m&&(v=e,m=c)
}if(null==v||1-100*Number.MIN_VALUE<m)break;
c=v.m_fixtureA;
d=v.m_fixtureB;
c=c.m_body;
d=d.m_body;
x.s_backupA.Set(c.m_sweep);
x.s_backupB.Set(d.m_sweep);
c.Advance(m);
d.Advance(m);
v.Update(this.m_contactManager.m_contactListener);

v.m_flags&=~E.e_toiFlag;
if(!0==v.IsSensor()||!1==v.IsEnabled())c.m_sweep.Set(x.s_backupA),d.m_sweep.Set(x.s_backupB),c.SynchronizeTransform(),d.SynchronizeTransform();
else if(!1!=v.IsTouching()){
c.GetType()!=t.b2_dynamicBody&&(c=d);
n.Clear();
v=e=0;
g[e+v++]=c;
for(c.m_flags|=t.e_islandFlag;
0<v;
)if(c=g[e++],--v,n.AddBody(c),!1==c.IsAwake()&&c.SetAwake(!0),c.GetType()==t.b2_dynamicBody){
for(d=c.m_contactList;
d&&n.m_contactCount!=n.m_contactCapacity;
d=d.next)if(!(d.contact.m_flags&E.e_islandFlag)&&!(!0==
d.contact.IsSensor()||!1==d.contact.IsEnabled()||!1==d.contact.IsTouching()))n.AddContact(d.contact),d.contact.m_flags|=E.e_islandFlag,H=d.other,H.m_flags&t.e_islandFlag||(H.GetType()!=t.b2_staticBody&&(H.Advance(m),H.SetAwake(!0)),g[e+v]=H,++v,H.m_flags|=t.e_islandFlag);
for(c=c.m_jointList;
c;
c=c.next)n.m_jointCount!=n.m_jointCapacity&&!0!=c.joint.m_islandFlag&&(H=c.other,!1!=H.IsActive()&&(n.AddJoint(c.joint),c.joint.m_islandFlag=!0,H.m_flags&t.e_islandFlag||(H.GetType()!=t.b2_staticBody&&(H.Advance(m),
H.SetAwake(!0)),g[e+v]=H,++v,H.m_flags|=t.e_islandFlag)))
}e=x.s_timestep;
e.warmStarting=!1;
e.dt=(1-m)*b.dt;
e.inv_dt=1/e.dt;
e.dtRatio=0;
e.velocityIterations=b.velocityIterations;
e.positionIterations=b.positionIterations;
n.SolveTOI(e);
for(m=m=0;
m<n.m_bodyCount;
++m)if(c=n.m_bodies[m],c.m_flags&=~t.e_islandFlag,!1!=c.IsAwake()&&c.GetType()==t.b2_dynamicBody){
c.SynchronizeFixtures();
for(d=c.m_contactList;
d;
d=d.next)d.contact.m_flags&=~E.e_toiFlag
}for(m=0;
m<n.m_contactCount;
++m)e=n.m_contacts[m],e.m_flags&=
~(E.e_toiFlag|E.e_islandFlag);
for(m=0;
m<n.m_jointCount;
++m)e=n.m_joints[m],e.m_islandFlag=!1;
this.m_contactManager.FindNewContacts()
}
}
};
x.prototype.DrawJoint=function(b){
var c=b.GetBodyA(),d=b.GetBodyB(),e=c.m_xf.position,n=d.m_xf.position,g=b.GetAnchorA(),j=b.GetAnchorB(),v=x.s_jointColor;
switch(b.m_type){
case I.e_distanceJoint:this.m_debugDraw.DrawSegment(g,j,v);
break;
case I.e_pulleyJoint:c=b instanceof H?b:null;
b=c.GetGroundAnchorA();
c=c.GetGroundAnchorB();
this.m_debugDraw.DrawSegment(b,g,v);
this.m_debugDraw.DrawSegment(c,
j,v);
this.m_debugDraw.DrawSegment(b,c,v);
break;
case I.e_mouseJoint:this.m_debugDraw.DrawSegment(g,j,v);
break;
default:c!=this.m_groundBody&&this.m_debugDraw.DrawSegment(e,g,v),this.m_debugDraw.DrawSegment(g,j,v),d!=this.m_groundBody&&this.m_debugDraw.DrawSegment(n,j,v)
}
};
x.prototype.DrawShape=function(c,d,e){
switch(c.m_type){
case F.e_circleShape:var n=c instanceof u?c:null;
this.m_debugDraw.DrawSolidCircle(b.MulX(d,n.m_p),n.m_radius,d.R.col1,e);
break;
case F.e_polygonShape:n=c instanceof J?c:null;
c=
parseInt(n.GetVertexCount());
for(var g=n.GetVertices(),j=new Vector(c),n=0;
n<c;
++n)j[n]=b.MulX(d,g[n]);
this.m_debugDraw.DrawSolidPolygon(j,c,e);
break;
case F.e_edgeShape:n=c instanceof A?c:null,this.m_debugDraw.DrawSegment(b.MulX(d,n.GetVertex1()),b.MulX(d,n.GetVertex2()),e)
}
};
Box2D.postDefs.push(function(){
Box2D.Dynamics.b2World.s_timestep2=new n;
Box2D.Dynamics.b2World.s_xf=new d;
Box2D.Dynamics.b2World.s_backupA=new c;
Box2D.Dynamics.b2World.s_backupB=new c;
Box2D.Dynamics.b2World.s_timestep=new n;

Box2D.Dynamics.b2World.s_queue=new Vector;
Box2D.Dynamics.b2World.s_jointColor=new e(0.5,0.8,0.8);
Box2D.Dynamics.b2World.e_newFixture=1;
Box2D.Dynamics.b2World.e_locked=2
})
})();

(function(){
var b=Box2D.Collision.Shapes.b2CircleShape,c=Box2D.Collision.Shapes.b2EdgeShape,d=Box2D.Collision.Shapes.b2PolygonShape,g=Box2D.Collision.Shapes.b2Shape,e=Box2D.Dynamics.Contacts.b2CircleContact,j=Box2D.Dynamics.Contacts.b2Contact,r=Box2D.Dynamics.Contacts.b2ContactConstraint,m=Box2D.Dynamics.Contacts.b2ContactConstraintPoint,s=Box2D.Dynamics.Contacts.b2ContactEdge,y=Box2D.Dynamics.Contacts.b2ContactFactory,z=Box2D.Dynamics.Contacts.b2ContactRegister,u=Box2D.Dynamics.Contacts.b2ContactResult,
A=Box2D.Dynamics.Contacts.b2ContactSolver,B=Box2D.Dynamics.Contacts.b2EdgeAndCircleContact,J=Box2D.Dynamics.Contacts.b2NullContact,F=Box2D.Dynamics.Contacts.b2PolyAndCircleContact,t=Box2D.Dynamics.Contacts.b2PolyAndEdgeContact,G=Box2D.Dynamics.Contacts.b2PolygonContact,K=Box2D.Dynamics.Contacts.b2PositionSolverManifold,S=Box2D.Dynamics.b2Body,L=Box2D.Dynamics.b2TimeStep,Q=Box2D.Common.b2Settings,D=Box2D.Common.Math.b2Mat22,T=Box2D.Common.Math.b2Math,N=Box2D.Common.Math.b2Vec2,O=Box2D.Collision.b2Collision,
X=Box2D.Collision.b2ContactID,U=Box2D.Collision.b2Manifold,n=Box2D.Collision.b2TimeOfImpact,x=Box2D.Collision.b2TOIInput,E=Box2D.Collision.b2WorldManifold;
Box2D.inherit(e,Box2D.Dynamics.Contacts.b2Contact);
e.prototype.__super=Box2D.Dynamics.Contacts.b2Contact.prototype;
e.b2CircleContact=function(){
Box2D.Dynamics.Contacts.b2Contact.b2Contact.apply(this,arguments)
};
e.Create=function(){
return new e
};
e.Destroy=function(){

};
e.prototype.Reset=function(b,c){
this.__super.Reset.call(this,b,c)
};
e.prototype.Evaluate=
function(){
var c=this.m_fixtureA.GetBody(),d=this.m_fixtureB.GetBody();
O.CollideCircles(this.m_manifold,this.m_fixtureA.GetShape()instanceof b?this.m_fixtureA.GetShape():null,c.m_xf,this.m_fixtureB.GetShape()instanceof b?this.m_fixtureB.GetShape():null,d.m_xf)
};
j.b2Contact=function(){
this.m_nodeA=new s;
this.m_nodeB=new s;
this.m_manifold=new U;
this.m_oldManifold=new U
};
j.prototype.GetManifold=function(){
return this.m_manifold
};
j.prototype.GetWorldManifold=function(b){
var c=this.m_fixtureA.GetBody(),
d=this.m_fixtureB.GetBody(),e=this.m_fixtureA.GetShape(),f=this.m_fixtureB.GetShape();
b.Initialize(this.m_manifold,c.GetTransform(),e.m_radius,d.GetTransform(),f.m_radius)
};
j.prototype.IsTouching=function(){
return(this.m_flags&j.e_touchingFlag)==j.e_touchingFlag
};
j.prototype.IsContinuous=function(){
return(this.m_flags&j.e_continuousFlag)==j.e_continuousFlag
};
j.prototype.SetSensor=function(b){
this.m_flags=b?this.m_flags|j.e_sensorFlag:this.m_flags&~j.e_sensorFlag
};
j.prototype.IsSensor=function(){
return(this.m_flags&
j.e_sensorFlag)==j.e_sensorFlag
};
j.prototype.SetEnabled=function(b){
this.m_flags=b?this.m_flags|j.e_enabledFlag:this.m_flags&~j.e_enabledFlag
};
j.prototype.IsEnabled=function(){
return(this.m_flags&j.e_enabledFlag)==j.e_enabledFlag
};
j.prototype.GetNext=function(){
return this.m_next
};
j.prototype.GetFixtureA=function(){
return this.m_fixtureA
};
j.prototype.GetFixtureB=function(){
return this.m_fixtureB
};
j.prototype.FlagForFiltering=function(){
this.m_flags|=j.e_filterFlag
};
j.prototype.b2Contact=function(){

};

j.prototype.Reset=function(b,c){
void 0===b&&(b=null);
void 0===c&&(c=null);
this.m_flags=j.e_enabledFlag;
if(!b||!c)this.m_fixtureB=this.m_fixtureA=null;
else{
if(b.IsSensor()||c.IsSensor())this.m_flags|=j.e_sensorFlag;
var d=b.GetBody(),e=c.GetBody();
if(d.GetType()!=S.b2_dynamicBody||d.IsBullet()||e.GetType()!=S.b2_dynamicBody||e.IsBullet())this.m_flags|=j.e_continuousFlag;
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
j.prototype.Update=function(b){
var c=this.m_oldManifold;
this.m_oldManifold=this.m_manifold;
this.m_manifold=c;
this.m_flags|=j.e_enabledFlag;
var d=!1,c=(this.m_flags&j.e_touchingFlag)==j.e_touchingFlag,e=this.m_fixtureA.m_body,f=this.m_fixtureB.m_body,n=this.m_fixtureA.m_aabb.TestOverlap(this.m_fixtureB.m_aabb);
if(this.m_flags&j.e_sensorFlag)n&&(d=this.m_fixtureA.GetShape(),
n=this.m_fixtureB.GetShape(),e=e.GetTransform(),f=f.GetTransform(),d=g.TestOverlap(d,e,n,f)),this.m_manifold.m_pointCount=0;
else{
this.m_flags=e.GetType()!=S.b2_dynamicBody||e.IsBullet()||f.GetType()!=S.b2_dynamicBody||f.IsBullet()?this.m_flags|j.e_continuousFlag:this.m_flags&~j.e_continuousFlag;
if(n){
this.Evaluate();
d=0<this.m_manifold.m_pointCount;
for(n=0;
n<this.m_manifold.m_pointCount;
++n){
var x=this.m_manifold.m_points[n];
x.m_normalImpulse=0;
x.m_tangentImpulse=0;
for(var p=x.m_id,m=0;
m<this.m_oldManifold.m_pointCount;
++m){
var E=
this.m_oldManifold.m_points[m];
if(E.m_id.key==p.key){
x.m_normalImpulse=E.m_normalImpulse;
x.m_tangentImpulse=E.m_tangentImpulse;
break
}
}
}
}else this.m_manifold.m_pointCount=0;
d!=c&&(e.SetAwake(!0),f.SetAwake(!0))
}this.m_flags=d?this.m_flags|j.e_touchingFlag:this.m_flags&~j.e_touchingFlag;
!1==c&&!0==d&&b.BeginContact(this);
!0==c&&!1==d&&b.EndContact(this);
0==(this.m_flags&j.e_sensorFlag)&&b.PreSolve(this,this.m_oldManifold)
};
j.prototype.Evaluate=function(){

};
j.prototype.ComputeTOI=function(b,c){
j.s_input.proxyA.Set(this.m_fixtureA.GetShape());

j.s_input.proxyB.Set(this.m_fixtureB.GetShape());
j.s_input.sweepA=b;
j.s_input.sweepB=c;
j.s_input.tolerance=Q.b2_linearSlop;
return n.TimeOfImpact(j.s_input)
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
Box2D.Dynamics.Contacts.b2Contact.s_input=new x
});
r.b2ContactConstraint=function(){
this.localPlaneNormal=new N;
this.localPoint=new N;
this.normal=new N;
this.normalMass=new D;
this.K=new D
};
r.prototype.b2ContactConstraint=function(){
this.points=new Vector(Q.b2_maxManifoldPoints);
for(var b=0;
b<Q.b2_maxManifoldPoints;
b++)this.points[b]=new m
};
m.b2ContactConstraintPoint=function(){
this.localPoint=new N;
this.rA=new N;
this.rB=new N
};
s.b2ContactEdge=function(){

};
y.b2ContactFactory=function(){

};
y.prototype.b2ContactFactory=
function(b){
this.m_allocator=b;
this.InitializeRegisters()
};
y.prototype.AddType=function(b,c,d,e){
void 0===d&&(d=0);
void 0===e&&(e=0);
this.m_registers[d][e].createFcn=b;
this.m_registers[d][e].destroyFcn=c;
this.m_registers[d][e].primary=!0;
d!=e&&(this.m_registers[e][d].createFcn=b,this.m_registers[e][d].destroyFcn=c,this.m_registers[e][d].primary=!1)
};
y.prototype.InitializeRegisters=function(){
this.m_registers=new Vector(g.e_shapeTypeCount);
for(var b=0;
b<g.e_shapeTypeCount;
b++){
this.m_registers[b]=
new Vector(g.e_shapeTypeCount);
for(var c=0;
c<g.e_shapeTypeCount;
c++)this.m_registers[b][c]=new z
}this.AddType(e.Create,e.Destroy,g.e_circleShape,g.e_circleShape);
this.AddType(F.Create,F.Destroy,g.e_polygonShape,g.e_circleShape);
this.AddType(G.Create,G.Destroy,g.e_polygonShape,g.e_polygonShape);
this.AddType(B.Create,B.Destroy,g.e_edgeShape,g.e_circleShape);
this.AddType(t.Create,t.Destroy,g.e_polygonShape,g.e_edgeShape)
};
y.prototype.Create=function(b,c){
var d=parseInt(b.GetType()),e=parseInt(c.GetType()),
d=this.m_registers[d][e];
if(d.pool)return e=d.pool,d.pool=e.m_next,d.poolCount--,e.Reset(b,c),e;
e=d.createFcn;
return null!=e?(d.primary?(e=e(this.m_allocator),e.Reset(b,c)):(e=e(this.m_allocator),e.Reset(c,b)),e):null
};
y.prototype.Destroy=function(b){
0<b.m_manifold.m_pointCount&&(b.m_fixtureA.m_body.SetAwake(!0),b.m_fixtureB.m_body.SetAwake(!0));
var c=parseInt(b.m_fixtureA.GetType()),d=parseInt(b.m_fixtureB.GetType()),c=this.m_registers[c][d];
c.poolCount++;
b.m_next=c.pool;
c.pool=b;
c=c.destroyFcn;

c(b,this.m_allocator)
};
z.b2ContactRegister=function(){

};
u.b2ContactResult=function(){
this.position=new N;
this.normal=new N;
this.id=new X
};
A.b2ContactSolver=function(){
this.m_step=new L;
this.m_constraints=new Vector
};
A.prototype.b2ContactSolver=function(){

};
A.prototype.Initialize=function(b,c,d,e){
void 0===d&&(d=0);
var f;
this.m_step.Set(b);
this.m_allocator=e;
for(this.m_constraintCount=d;
this.m_constraints.length<this.m_constraintCount;
)this.m_constraints[this.m_constraints.length]=new r;
for(b=0;
b<
d;
++b){
f=c[b];
e=f.m_fixtureA;
var n=f.m_fixtureB,g=e.m_shape.m_radius,j=n.m_shape.m_radius,x=e.m_body,m=n.m_body,E=f.GetManifold(),t=Q.b2MixFriction(e.GetFriction(),n.GetFriction()),s=Q.b2MixRestitution(e.GetRestitution(),n.GetRestitution()),l=x.m_linearVelocity.x,u=x.m_linearVelocity.y,B=m.m_linearVelocity.x,y=m.m_linearVelocity.y,z=x.m_angularVelocity,J=m.m_angularVelocity;
Q.b2Assert(0<E.m_pointCount);
A.s_worldManifold.Initialize(E,x.m_xf,g,m.m_xf,j);
n=A.s_worldManifold.m_normal.x;
f=A.s_worldManifold.m_normal.y;

e=this.m_constraints[b];
e.bodyA=x;
e.bodyB=m;
e.manifold=E;
e.normal.x=n;
e.normal.y=f;
e.pointCount=E.m_pointCount;
e.friction=t;
e.restitution=s;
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
var t=j.rA.x=A.s_worldManifold.m_points[g].x-
x.m_sweep.c.x,s=j.rA.y=A.s_worldManifold.m_points[g].y-x.m_sweep.c.y,F=j.rB.x=A.s_worldManifold.m_points[g].x-m.m_sweep.c.x,K=j.rB.y=A.s_worldManifold.m_points[g].y-m.m_sweep.c.y,G=t*f-s*n,D=F*f-K*n,G=G*G,D=D*D;
j.normalMass=1/(x.m_invMass+m.m_invMass+x.m_invI*G+m.m_invI*D);
var L=x.m_mass*x.m_invMass+m.m_mass*m.m_invMass,L=L+(x.m_mass*x.m_invI*G+m.m_mass*m.m_invI*D);
j.equalizedMass=1/L;
D=f;
L=-n;
G=t*L-s*D;
D=F*L-K*D;
G*=G;
D*=D;
j.tangentMass=1/(x.m_invMass+m.m_invMass+x.m_invI*G+m.m_invI*D);
j.velocityBias=
0;
t=e.normal.x*(B+-J*K-l- -z*s)+e.normal.y*(y+J*F-u-z*t);
t<-Q.b2_velocityThreshold&&(j.velocityBias+=-e.restitution*t)
}2==e.pointCount&&(y=e.points[0],B=e.points[1],E=x.m_invMass,x=x.m_invI,l=m.m_invMass,m=m.m_invI,u=y.rA.x*f-y.rA.y*n,y=y.rB.x*f-y.rB.y*n,z=B.rA.x*f-B.rA.y*n,B=B.rB.x*f-B.rB.y*n,n=E+l+x*u*u+m*y*y,f=E+l+x*z*z+m*B*B,m=E+l+x*u*z+m*y*B,n*n<100*(n*f-m*m)?(e.K.col1.Set(n,m),e.K.col2.Set(m,f),e.K.GetInverse(e.normalMass)):e.pointCount=1)
}
};
A.prototype.InitVelocityConstraints=function(b){
for(var c=
0;
c<this.m_constraintCount;
++c){
var d=this.m_constraints[c],e=d.bodyA,f=d.bodyB,n=e.m_invMass,g=e.m_invI,j=f.m_invMass,x=f.m_invI,m=d.normal.x,E=d.normal.y,r=E,t=-m,l=0,s=0;
if(b.warmStarting){
s=d.pointCount;
for(l=0;
l<s;
++l){
var u=d.points[l];
u.normalImpulse*=b.dtRatio;
u.tangentImpulse*=b.dtRatio;
var A=u.normalImpulse*m+u.tangentImpulse*r,B=u.normalImpulse*E+u.tangentImpulse*t;
e.m_angularVelocity-=g*(u.rA.x*B-u.rA.y*A);
e.m_linearVelocity.x-=n*A;
e.m_linearVelocity.y-=n*B;
f.m_angularVelocity+=x*(u.rB.x*
B-u.rB.y*A);
f.m_linearVelocity.x+=j*A;
f.m_linearVelocity.y+=j*B
}
}else{
s=d.pointCount;
for(l=0;
l<s;
++l)e=d.points[l],e.normalImpulse=0,e.tangentImpulse=0
}
}
};
A.prototype.SolveVelocityConstraints=function(){
for(var b=0,c,d=0,e=0,f=0,n=0,g=0,j=0,x=0,m,E=0;
E<this.m_constraintCount;
++E){
var f=this.m_constraints[E],r=f.bodyA,t=f.bodyB,l=r.m_angularVelocity,s=t.m_angularVelocity,u=r.m_linearVelocity,A=t.m_linearVelocity,B=r.m_invMass,y=r.m_invI,z=t.m_invMass,J=t.m_invI,j=f.normal.x,F=x=f.normal.y;
m=-j;
g=f.friction;

for(b=0;
b<f.pointCount;
b++)c=f.points[b],d=A.x-s*c.rB.y-u.x+l*c.rA.y,e=A.y+s*c.rB.x-u.y-l*c.rA.x,d=d*F+e*m,d=c.tangentMass*-d,e=g*c.normalImpulse,e=T.Clamp(c.tangentImpulse+d,-e,e),d=e-c.tangentImpulse,n=d*F,d*=m,u.x-=B*n,u.y-=B*d,l-=y*(c.rA.x*d-c.rA.y*n),A.x+=z*n,A.y+=z*d,s+=J*(c.rB.x*d-c.rB.y*n),c.tangentImpulse=e;
parseInt(f.pointCount);
if(1==f.pointCount)c=f.points[0],d=A.x+-s*c.rB.y-u.x- -l*c.rA.y,e=A.y+s*c.rB.x-u.y-l*c.rA.x,f=d*j+e*x,d=-c.normalMass*(f-c.velocityBias),e=c.normalImpulse+d,e=0<
e?e:0,d=e-c.normalImpulse,n=d*j,d*=x,u.x-=B*n,u.y-=B*d,l-=y*(c.rA.x*d-c.rA.y*n),A.x+=z*n,A.y+=z*d,s+=J*(c.rB.x*d-c.rB.y*n),c.normalImpulse=e;
else{
c=f.points[0];
var b=f.points[1],d=c.normalImpulse,g=b.normalImpulse,G=(A.x-s*c.rB.y-u.x+l*c.rA.y)*j+(A.y+s*c.rB.x-u.y-l*c.rA.x)*x,D=(A.x-s*b.rB.y-u.x+l*b.rA.y)*j+(A.y+s*b.rB.x-u.y-l*b.rA.x)*x,e=G-c.velocityBias,n=D-b.velocityBias;
m=f.K;
e-=m.col1.x*d+m.col2.x*g;
for(n-=m.col1.y*d+m.col2.y*g;
){
m=f.normalMass;
F=-(m.col1.x*e+m.col2.x*n);
m=-(m.col1.y*e+m.col2.y*
n);
if(0<=F&&0<=m){
d=F-d;
g=m-g;
f=d*j;
d*=x;
j*=g;
x*=g;
u.x-=B*(f+j);
u.y-=B*(d+x);
l-=y*(c.rA.x*d-c.rA.y*f+b.rA.x*x-b.rA.y*j);
A.x+=z*(f+j);
A.y+=z*(d+x);
s+=J*(c.rB.x*d-c.rB.y*f+b.rB.x*x-b.rB.y*j);
c.normalImpulse=F;
b.normalImpulse=m;
break
}F=-c.normalMass*e;
m=0;
D=f.K.col1.y*F+n;
if(0<=F&&0<=D){
d=F-d;
g=m-g;
f=d*j;
d*=x;
j*=g;
x*=g;
u.x-=B*(f+j);
u.y-=B*(d+x);
l-=y*(c.rA.x*d-c.rA.y*f+b.rA.x*x-b.rA.y*j);
A.x+=z*(f+j);
A.y+=z*(d+x);
s+=J*(c.rB.x*d-c.rB.y*f+b.rB.x*x-b.rB.y*j);
c.normalImpulse=F;
b.normalImpulse=m;
break
}F=0;

m=-b.normalMass*n;
G=f.K.col2.x*m+e;
if(0<=m&&0<=G){
d=F-d;
g=m-g;
f=d*j;
d*=x;
j*=g;
x*=g;
u.x-=B*(f+j);
u.y-=B*(d+x);
l-=y*(c.rA.x*d-c.rA.y*f+b.rA.x*x-b.rA.y*j);
A.x+=z*(f+j);
A.y+=z*(d+x);
s+=J*(c.rB.x*d-c.rB.y*f+b.rB.x*x-b.rB.y*j);
c.normalImpulse=F;
b.normalImpulse=m;
break
}m=F=0;
G=e;
D=n;
if(0<=G&&0<=D){
d=F-d;
g=m-g;
f=d*j;
d*=x;
j*=g;
x*=g;
u.x-=B*(f+j);
u.y-=B*(d+x);
l-=y*(c.rA.x*d-c.rA.y*f+b.rA.x*x-b.rA.y*j);
A.x+=z*(f+j);
A.y+=z*(d+x);
s+=J*(c.rB.x*d-c.rB.y*f+b.rB.x*x-b.rB.y*j);
c.normalImpulse=F;
b.normalImpulse=m;
break
}break
}
}r.m_angularVelocity=
l;
t.m_angularVelocity=s
}
};
A.prototype.FinalizeVelocityConstraints=function(){
for(var b=0;
b<this.m_constraintCount;
++b)for(var c=this.m_constraints[b],d=c.manifold,e=0;
e<c.pointCount;
++e){
var f=d.m_points[e],n=c.points[e];
f.m_normalImpulse=n.normalImpulse;
f.m_tangentImpulse=n.tangentImpulse
}
};
A.prototype.SolvePositionConstraints=function(b){
void 0===b&&(b=0);
for(var c=0,d=0;
d<this.m_constraintCount;
d++){
var e=this.m_constraints[d],f=e.bodyA,n=e.bodyB,g=f.m_mass*f.m_invMass,j=f.m_mass*f.m_invI,x=n.m_mass*
n.m_invMass,m=n.m_mass*n.m_invI;
A.s_psm.Initialize(e);
for(var E=A.s_psm.m_normal,r=0;
r<e.pointCount;
r++){
var t=e.points[r],l=A.s_psm.m_points[r],s=A.s_psm.m_separations[r],u=l.x-f.m_sweep.c.x,B=l.y-f.m_sweep.c.y,y=l.x-n.m_sweep.c.x,l=l.y-n.m_sweep.c.y,c=c<s?c:s,s=T.Clamp(b*(s+Q.b2_linearSlop),-Q.b2_maxLinearCorrection,0),s=-t.equalizedMass*s,t=s*E.x,s=s*E.y;
f.m_sweep.c.x-=g*t;
f.m_sweep.c.y-=g*s;
f.m_sweep.a-=j*(u*s-B*t);
f.SynchronizeTransform();
n.m_sweep.c.x+=x*t;
n.m_sweep.c.y+=x*s;
n.m_sweep.a+=m*
(y*s-l*t);
n.SynchronizeTransform()
}
}return c>-1.5*Q.b2_linearSlop
};
Box2D.postDefs.push(function(){
Box2D.Dynamics.Contacts.b2ContactSolver.s_worldManifold=new E;
Box2D.Dynamics.Contacts.b2ContactSolver.s_psm=new K
});
Box2D.inherit(B,Box2D.Dynamics.Contacts.b2Contact);
B.prototype.__super=Box2D.Dynamics.Contacts.b2Contact.prototype;
B.b2EdgeAndCircleContact=function(){
Box2D.Dynamics.Contacts.b2Contact.b2Contact.apply(this,arguments)
};
B.Create=function(){
return new B
};
B.Destroy=function(){

};
B.prototype.Reset=
function(b,c){
this.__super.Reset.call(this,b,c)
};
B.prototype.Evaluate=function(){
var d=this.m_fixtureA.GetBody(),e=this.m_fixtureB.GetBody();
this.b2CollideEdgeAndCircle(this.m_manifold,this.m_fixtureA.GetShape()instanceof c?this.m_fixtureA.GetShape():null,d.m_xf,this.m_fixtureB.GetShape()instanceof b?this.m_fixtureB.GetShape():null,e.m_xf)
};
B.prototype.b2CollideEdgeAndCircle=function(){

};
Box2D.inherit(J,Box2D.Dynamics.Contacts.b2Contact);
J.prototype.__super=Box2D.Dynamics.Contacts.b2Contact.prototype;

J.b2NullContact=function(){
Box2D.Dynamics.Contacts.b2Contact.b2Contact.apply(this,arguments)
};
J.prototype.b2NullContact=function(){
this.__super.b2Contact.call(this)
};
J.prototype.Evaluate=function(){

};
Box2D.inherit(F,Box2D.Dynamics.Contacts.b2Contact);
F.prototype.__super=Box2D.Dynamics.Contacts.b2Contact.prototype;
F.b2PolyAndCircleContact=function(){
Box2D.Dynamics.Contacts.b2Contact.b2Contact.apply(this,arguments)
};
F.Create=function(){
return new F
};
F.Destroy=function(){

};
F.prototype.Reset=function(b,
c){
this.__super.Reset.call(this,b,c);
Q.b2Assert(b.GetType()==g.e_polygonShape);
Q.b2Assert(c.GetType()==g.e_circleShape)
};
F.prototype.Evaluate=function(){
var c=this.m_fixtureA.m_body,e=this.m_fixtureB.m_body;
O.CollidePolygonAndCircle(this.m_manifold,this.m_fixtureA.GetShape()instanceof d?this.m_fixtureA.GetShape():null,c.m_xf,this.m_fixtureB.GetShape()instanceof b?this.m_fixtureB.GetShape():null,e.m_xf)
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
Q.b2Assert(b.GetType()==g.e_polygonShape);
Q.b2Assert(c.GetType()==g.e_edgeShape)
};
t.prototype.Evaluate=function(){
var b=this.m_fixtureA.GetBody(),e=this.m_fixtureB.GetBody();
this.b2CollidePolyAndEdge(this.m_manifold,this.m_fixtureA.GetShape()instanceof d?this.m_fixtureA.GetShape():
null,b.m_xf,this.m_fixtureB.GetShape()instanceof c?this.m_fixtureB.GetShape():null,e.m_xf)
};
t.prototype.b2CollidePolyAndEdge=function(){

};
Box2D.inherit(G,Box2D.Dynamics.Contacts.b2Contact);
G.prototype.__super=Box2D.Dynamics.Contacts.b2Contact.prototype;
G.b2PolygonContact=function(){
Box2D.Dynamics.Contacts.b2Contact.b2Contact.apply(this,arguments)
};
G.Create=function(){
return new G
};
G.Destroy=function(){

};
G.prototype.Reset=function(b,c){
this.__super.Reset.call(this,b,c)
};
G.prototype.Evaluate=function(){
var b=
this.m_fixtureA.GetBody(),c=this.m_fixtureB.GetBody();
O.CollidePolygons(this.m_manifold,this.m_fixtureA.GetShape()instanceof d?this.m_fixtureA.GetShape():null,b.m_xf,this.m_fixtureB.GetShape()instanceof d?this.m_fixtureB.GetShape():null,c.m_xf)
};
K.b2PositionSolverManifold=function(){

};
K.prototype.b2PositionSolverManifold=function(){
this.m_normal=new N;
this.m_separations=new Vector_a2j_Number(Q.b2_maxManifoldPoints);
this.m_points=new Vector(Q.b2_maxManifoldPoints);
for(var b=0;
b<Q.b2_maxManifoldPoints;
b++)this.m_points[b]=
new N
};
K.prototype.Initialize=function(b){
Q.b2Assert(0<b.pointCount);
var c=0,d=0,e=0,f,n=0,g=0;
switch(b.type){
case U.e_circles:f=b.bodyA.m_xf.R;
e=b.localPoint;
c=b.bodyA.m_xf.position.x+(f.col1.x*e.x+f.col2.x*e.y);
d=b.bodyA.m_xf.position.y+(f.col1.y*e.x+f.col2.y*e.y);
f=b.bodyB.m_xf.R;
e=b.points[0].localPoint;
n=b.bodyB.m_xf.position.x+(f.col1.x*e.x+f.col2.x*e.y);
f=b.bodyB.m_xf.position.y+(f.col1.y*e.x+f.col2.y*e.y);
var e=n-c,g=f-d,j=e*e+g*g;
j>Number.MIN_VALUE*Number.MIN_VALUE?(j=Math.sqrt(j),this.m_normal.x=
e/j,this.m_normal.y=g/j):(this.m_normal.x=1,this.m_normal.y=0);
this.m_points[0].x=0.5*(c+n);
this.m_points[0].y=0.5*(d+f);
this.m_separations[0]=e*this.m_normal.x+g*this.m_normal.y-b.radius;
break;
case U.e_faceA:f=b.bodyA.m_xf.R;
e=b.localPlaneNormal;
this.m_normal.x=f.col1.x*e.x+f.col2.x*e.y;
this.m_normal.y=f.col1.y*e.x+f.col2.y*e.y;
f=b.bodyA.m_xf.R;
e=b.localPoint;
n=b.bodyA.m_xf.position.x+(f.col1.x*e.x+f.col2.x*e.y);
g=b.bodyA.m_xf.position.y+(f.col1.y*e.x+f.col2.y*e.y);
f=b.bodyB.m_xf.R;
for(c=0;
c<b.pointCount;
++c)e=
b.points[c].localPoint,d=b.bodyB.m_xf.position.x+(f.col1.x*e.x+f.col2.x*e.y),e=b.bodyB.m_xf.position.y+(f.col1.y*e.x+f.col2.y*e.y),this.m_separations[c]=(d-n)*this.m_normal.x+(e-g)*this.m_normal.y-b.radius,this.m_points[c].x=d,this.m_points[c].y=e;
break;
case U.e_faceB:f=b.bodyB.m_xf.R;
e=b.localPlaneNormal;
this.m_normal.x=f.col1.x*e.x+f.col2.x*e.y;
this.m_normal.y=f.col1.y*e.x+f.col2.y*e.y;
f=b.bodyB.m_xf.R;
e=b.localPoint;
n=b.bodyB.m_xf.position.x+(f.col1.x*e.x+f.col2.x*e.y);
g=b.bodyB.m_xf.position.y+
(f.col1.y*e.x+f.col2.y*e.y);
f=b.bodyA.m_xf.R;
for(c=0;
c<b.pointCount;
++c)e=b.points[c].localPoint,d=b.bodyA.m_xf.position.x+(f.col1.x*e.x+f.col2.x*e.y),e=b.bodyA.m_xf.position.y+(f.col1.y*e.x+f.col2.y*e.y),this.m_separations[c]=(d-n)*this.m_normal.x+(e-g)*this.m_normal.y-b.radius,this.m_points[c].Set(d,e);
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
var b=Box2D.Common.Math.b2Mat22,c=Box2D.Common.Math.b2Math,d=Box2D.Common.Math.b2Vec2,g=Box2D.Common.b2Color,e=Box2D.Dynamics.Controllers.b2BuoyancyController,j=Box2D.Dynamics.Controllers.b2ConstantAccelController,r=Box2D.Dynamics.Controllers.b2ConstantForceController,m=Box2D.Dynamics.Controllers.b2Controller,s=Box2D.Dynamics.Controllers.b2ControllerEdge,y=Box2D.Dynamics.Controllers.b2GravityController,z=Box2D.Dynamics.Controllers.b2TensorDampingController;
Box2D.inherit(e,Box2D.Dynamics.Controllers.b2Controller);

e.prototype.__super=Box2D.Dynamics.Controllers.b2Controller.prototype;
e.b2BuoyancyController=function(){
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
e.prototype.Step=function(){
if(this.m_bodyList){
this.useWorldGravity&&(this.gravity=this.GetWorld().GetGravity().Copy());
for(var b=this.m_bodyList;
b;
b=
b.nextBody){
var c=b.body;
if(!1!=c.IsAwake()){
for(var e=new d,g=new d,j=0,m=0,r=c.GetFixtureList();
r;
r=r.GetNext()){
var s=new d,y=r.GetShape().ComputeSubmergedArea(this.normal,this.offset,c.GetTransform(),s),j=j+y;
e.x+=y*s.x;
e.y+=y*s.y;
var z=0,z=1,m=m+y*z;
g.x+=y*s.x*z;
g.y+=y*s.y*z
}e.x/=j;
e.y/=j;
g.x/=m;
g.y/=m;
j<Number.MIN_VALUE||(m=this.gravity.GetNegative(),m.Multiply(this.density*j),c.ApplyForce(m,g),g=c.GetLinearVelocityFromWorldPoint(e),g.Subtract(this.velocity),g.Multiply(-this.linearDrag*j),c.ApplyForce(g,
e),c.ApplyTorque(-c.GetInertia()/c.GetMass()*j*c.GetAngularVelocity()*this.angularDrag))
}
}
}
};
e.prototype.Draw=function(b){
var c=new d,e=new d;
c.x=this.normal.x*this.offset+1E3*this.normal.y;
c.y=this.normal.y*this.offset-1E3*this.normal.x;
e.x=this.normal.x*this.offset-1E3*this.normal.y;
e.y=this.normal.y*this.offset+1E3*this.normal.x;
var j=new g(0,0,1);
b.DrawSegment(c,e,j)
};
Box2D.inherit(j,Box2D.Dynamics.Controllers.b2Controller);
j.prototype.__super=Box2D.Dynamics.Controllers.b2Controller.prototype;

j.b2ConstantAccelController=function(){
Box2D.Dynamics.Controllers.b2Controller.b2Controller.apply(this,arguments);
this.A=new d(0,0)
};
j.prototype.Step=function(b){
b=new d(this.A.x*b.dt,this.A.y*b.dt);
for(var c=this.m_bodyList;
c;
c=c.nextBody){
var e=c.body;
e.IsAwake()&&e.SetLinearVelocity(new d(e.GetLinearVelocity().x+b.x,e.GetLinearVelocity().y+b.y))
}
};
Box2D.inherit(r,Box2D.Dynamics.Controllers.b2Controller);
r.prototype.__super=Box2D.Dynamics.Controllers.b2Controller.prototype;
r.b2ConstantForceController=
function(){
Box2D.Dynamics.Controllers.b2Controller.b2Controller.apply(this,arguments);
this.F=new d(0,0)
};
r.prototype.Step=function(){
for(var b=this.m_bodyList;
b;
b=b.nextBody){
var c=b.body;
c.IsAwake()&&c.ApplyForce(this.F,c.GetWorldCenter())
}
};
m.b2Controller=function(){

};
m.prototype.Step=function(){

};
m.prototype.Draw=function(){

};
m.prototype.AddBody=function(b){
var c=new s;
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
m.prototype.RemoveBody=function(b){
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
m.prototype.Clear=function(){
for(;
this.m_bodyList;
)this.RemoveBody(this.m_bodyList.body)
};
m.prototype.GetNext=function(){
return this.m_next
};
m.prototype.GetWorld=function(){
return this.m_world
};
m.prototype.GetBodyList=function(){
return this.m_bodyList
};
s.b2ControllerEdge=function(){

};
Box2D.inherit(y,Box2D.Dynamics.Controllers.b2Controller);
y.prototype.__super=Box2D.Dynamics.Controllers.b2Controller.prototype;

y.b2GravityController=function(){
Box2D.Dynamics.Controllers.b2Controller.b2Controller.apply(this,arguments);
this.G=1;
this.invSqr=!0
};
y.prototype.Step=function(){
var b=null,c=null,e=null,g=0,j=null,m=null,r=null,s=0,y=0,z=0;
if(this.invSqr)for(b=this.m_bodyList;
b;
b=b.nextBody){
c=b.body;
e=c.GetWorldCenter();
g=c.GetMass();
for(j=this.m_bodyList;
j!=b;
j=j.nextBody)m=j.body,r=m.GetWorldCenter(),s=r.x-e.x,y=r.y-e.y,z=s*s+y*y,z<Number.MIN_VALUE||(s=new d(s,y),s.Multiply(this.G/z/Math.sqrt(z)*g*m.GetMass()),
c.IsAwake()&&c.ApplyForce(s,e),s.Multiply(-1),m.IsAwake()&&m.ApplyForce(s,r))
}else for(b=this.m_bodyList;
b;
b=b.nextBody){
c=b.body;
e=c.GetWorldCenter();
g=c.GetMass();
for(j=this.m_bodyList;
j!=b;
j=j.nextBody)m=j.body,r=m.GetWorldCenter(),s=r.x-e.x,y=r.y-e.y,z=s*s+y*y,z<Number.MIN_VALUE||(s=new d(s,y),s.Multiply(this.G/z*g*m.GetMass()),c.IsAwake()&&c.ApplyForce(s,e),s.Multiply(-1),m.IsAwake()&&m.ApplyForce(s,r))
}
};
Box2D.inherit(z,Box2D.Dynamics.Controllers.b2Controller);
z.prototype.__super=Box2D.Dynamics.Controllers.b2Controller.prototype;

z.b2TensorDampingController=function(){
Box2D.Dynamics.Controllers.b2Controller.b2Controller.apply(this,arguments);
this.T=new b;
this.maxTimestep=0
};
z.prototype.SetAxisAligned=function(b,c){
void 0===b&&(b=0);
void 0===c&&(c=0);
this.T.col1.x=-b;
this.T.col1.y=0;
this.T.col2.x=0;
this.T.col2.y=-c;
this.maxTimestep=0<b||0<c?1/Math.max(b,c):0
};
z.prototype.Step=function(b){
b=b.dt;
if(!(b<=Number.MIN_VALUE)){
b>this.maxTimestep&&0<this.maxTimestep&&(b=this.maxTimestep);
for(var e=this.m_bodyList;
e;
e=e.nextBody){
var g=
e.body;
if(g.IsAwake()){
var j=g.GetWorldVector(c.MulMV(this.T,g.GetLocalVector(g.GetLinearVelocity())));
g.SetLinearVelocity(new d(g.GetLinearVelocity().x+j.x*b,g.GetLinearVelocity().y+j.y*b))
}
}
}
}
})();

(function(){
var b=Box2D.Common.b2Settings,c=Box2D.Common.Math.b2Mat22,d=Box2D.Common.Math.b2Mat33,g=Box2D.Common.Math.b2Math,e=Box2D.Common.Math.b2Vec2,j=Box2D.Common.Math.b2Vec3,r=Box2D.Dynamics.Joints.b2DistanceJoint,m=Box2D.Dynamics.Joints.b2DistanceJointDef,s=Box2D.Dynamics.Joints.b2FrictionJoint,y=Box2D.Dynamics.Joints.b2FrictionJointDef,z=Box2D.Dynamics.Joints.b2GearJoint,u=Box2D.Dynamics.Joints.b2GearJointDef,A=Box2D.Dynamics.Joints.b2Jacobian,B=Box2D.Dynamics.Joints.b2Joint,J=Box2D.Dynamics.Joints.b2JointDef,
F=Box2D.Dynamics.Joints.b2JointEdge,t=Box2D.Dynamics.Joints.b2LineJoint,G=Box2D.Dynamics.Joints.b2LineJointDef,K=Box2D.Dynamics.Joints.b2MouseJoint,S=Box2D.Dynamics.Joints.b2MouseJointDef,L=Box2D.Dynamics.Joints.b2PrismaticJoint,Q=Box2D.Dynamics.Joints.b2PrismaticJointDef,D=Box2D.Dynamics.Joints.b2PulleyJoint,T=Box2D.Dynamics.Joints.b2PulleyJointDef,N=Box2D.Dynamics.Joints.b2RevoluteJoint,O=Box2D.Dynamics.Joints.b2RevoluteJointDef,X=Box2D.Dynamics.Joints.b2WeldJoint,U=Box2D.Dynamics.Joints.b2WeldJointDef;

Box2D.inherit(r,Box2D.Dynamics.Joints.b2Joint);
r.prototype.__super=Box2D.Dynamics.Joints.b2Joint.prototype;
r.b2DistanceJoint=function(){
Box2D.Dynamics.Joints.b2Joint.b2Joint.apply(this,arguments);
this.m_localAnchor1=new e;
this.m_localAnchor2=new e;
this.m_u=new e
};
r.prototype.GetAnchorA=function(){
return this.m_bodyA.GetWorldPoint(this.m_localAnchor1)
};
r.prototype.GetAnchorB=function(){
return this.m_bodyB.GetWorldPoint(this.m_localAnchor2)
};
r.prototype.GetReactionForce=function(b){
void 0===b&&(b=0);

return new e(b*this.m_impulse*this.m_u.x,b*this.m_impulse*this.m_u.y)
};
r.prototype.GetReactionTorque=function(){
return 0
};
r.prototype.GetLength=function(){
return this.m_length
};
r.prototype.SetLength=function(b){
void 0===b&&(b=0);
this.m_length=b
};
r.prototype.GetFrequency=function(){
return this.m_frequencyHz
};
r.prototype.SetFrequency=function(b){
void 0===b&&(b=0);
this.m_frequencyHz=b
};
r.prototype.GetDampingRatio=function(){
return this.m_dampingRatio
};
r.prototype.SetDampingRatio=function(b){
void 0===
b&&(b=0);
this.m_dampingRatio=b
};
r.prototype.b2DistanceJoint=function(b){
this.__super.b2Joint.call(this,b);
this.m_localAnchor1.SetV(b.localAnchorA);
this.m_localAnchor2.SetV(b.localAnchorB);
this.m_length=b.length;
this.m_frequencyHz=b.frequencyHz;
this.m_dampingRatio=b.dampingRatio;
this.m_bias=this.m_gamma=this.m_impulse=0
};
r.prototype.InitVelocityConstraints=function(c){
var d,e=0,g=this.m_bodyA,j=this.m_bodyB;
d=g.m_xf.R;
var m=this.m_localAnchor1.x-g.m_sweep.localCenter.x,r=this.m_localAnchor1.y-g.m_sweep.localCenter.y,
e=d.col1.x*m+d.col2.x*r,r=d.col1.y*m+d.col2.y*r,m=e;
d=j.m_xf.R;
var f=this.m_localAnchor2.x-j.m_sweep.localCenter.x,q=this.m_localAnchor2.y-j.m_sweep.localCenter.y,e=d.col1.x*f+d.col2.x*q,q=d.col1.y*f+d.col2.y*q,f=e;
this.m_u.x=j.m_sweep.c.x+f-g.m_sweep.c.x-m;
this.m_u.y=j.m_sweep.c.y+q-g.m_sweep.c.y-r;
e=Math.sqrt(this.m_u.x*this.m_u.x+this.m_u.y*this.m_u.y);
e>b.b2_linearSlop?this.m_u.Multiply(1/e):this.m_u.SetZero();
d=m*this.m_u.y-r*this.m_u.x;
var s=f*this.m_u.y-q*this.m_u.x;
d=g.m_invMass+g.m_invI*
d*d+j.m_invMass+j.m_invI*s*s;
this.m_mass=0!=d?1/d:0;
if(0<this.m_frequencyHz){
var e=e-this.m_length,s=2*Math.PI*this.m_frequencyHz,p=this.m_mass*s*s;
this.m_gamma=c.dt*(2*this.m_mass*this.m_dampingRatio*s+c.dt*p);
this.m_gamma=0!=this.m_gamma?1/this.m_gamma:0;
this.m_bias=e*c.dt*p*this.m_gamma;
this.m_mass=d+this.m_gamma;
this.m_mass=0!=this.m_mass?1/this.m_mass:0
}c.warmStarting?(this.m_impulse*=c.dtRatio,c=this.m_impulse*this.m_u.x,d=this.m_impulse*this.m_u.y,g.m_linearVelocity.x-=g.m_invMass*c,g.m_linearVelocity.y-=
g.m_invMass*d,g.m_angularVelocity-=g.m_invI*(m*d-r*c),j.m_linearVelocity.x+=j.m_invMass*c,j.m_linearVelocity.y+=j.m_invMass*d,j.m_angularVelocity+=j.m_invI*(f*d-q*c)):this.m_impulse=0
};
r.prototype.SolveVelocityConstraints=function(){
var b,c=this.m_bodyA,d=this.m_bodyB;
b=c.m_xf.R;
var e=this.m_localAnchor1.x-c.m_sweep.localCenter.x,g=this.m_localAnchor1.y-c.m_sweep.localCenter.y,j=b.col1.x*e+b.col2.x*g,g=b.col1.y*e+b.col2.y*g,e=j;
b=d.m_xf.R;
var m=this.m_localAnchor2.x-d.m_sweep.localCenter.x,f=this.m_localAnchor2.y-
d.m_sweep.localCenter.y,j=b.col1.x*m+b.col2.x*f,f=b.col1.y*m+b.col2.y*f,m=j,j=-this.m_mass*(this.m_u.x*(d.m_linearVelocity.x+-d.m_angularVelocity*f-(c.m_linearVelocity.x+-c.m_angularVelocity*g))+this.m_u.y*(d.m_linearVelocity.y+d.m_angularVelocity*m-(c.m_linearVelocity.y+c.m_angularVelocity*e))+this.m_bias+this.m_gamma*this.m_impulse);
this.m_impulse+=j;
b=j*this.m_u.x;
j*=this.m_u.y;
c.m_linearVelocity.x-=c.m_invMass*b;
c.m_linearVelocity.y-=c.m_invMass*j;
c.m_angularVelocity-=c.m_invI*(e*j-g*b);
d.m_linearVelocity.x+=
d.m_invMass*b;
d.m_linearVelocity.y+=d.m_invMass*j;
d.m_angularVelocity+=d.m_invI*(m*j-f*b)
};
r.prototype.SolvePositionConstraints=function(){
var c;
if(0<this.m_frequencyHz)return!0;
var d=this.m_bodyA,e=this.m_bodyB;
c=d.m_xf.R;
var j=this.m_localAnchor1.x-d.m_sweep.localCenter.x,m=this.m_localAnchor1.y-d.m_sweep.localCenter.y,r=c.col1.x*j+c.col2.x*m,m=c.col1.y*j+c.col2.y*m,j=r;
c=e.m_xf.R;
var s=this.m_localAnchor2.x-e.m_sweep.localCenter.x,f=this.m_localAnchor2.y-e.m_sweep.localCenter.y,r=c.col1.x*s+c.col2.x*
f,f=c.col1.y*s+c.col2.y*f,s=r,r=e.m_sweep.c.x+s-d.m_sweep.c.x-j,q=e.m_sweep.c.y+f-d.m_sweep.c.y-m;
c=Math.sqrt(r*r+q*q);
r/=c;
q/=c;
c-=this.m_length;
c=g.Clamp(c,-b.b2_maxLinearCorrection,b.b2_maxLinearCorrection);
var t=-this.m_mass*c;
this.m_u.Set(r,q);
r=t*this.m_u.x;
q=t*this.m_u.y;
d.m_sweep.c.x-=d.m_invMass*r;
d.m_sweep.c.y-=d.m_invMass*q;
d.m_sweep.a-=d.m_invI*(j*q-m*r);
e.m_sweep.c.x+=e.m_invMass*r;
e.m_sweep.c.y+=e.m_invMass*q;
e.m_sweep.a+=e.m_invI*(s*q-f*r);
d.SynchronizeTransform();
e.SynchronizeTransform();

return g.Abs(c)<b.b2_linearSlop
};
Box2D.inherit(m,Box2D.Dynamics.Joints.b2JointDef);
m.prototype.__super=Box2D.Dynamics.Joints.b2JointDef.prototype;
m.b2DistanceJointDef=function(){
Box2D.Dynamics.Joints.b2JointDef.b2JointDef.apply(this,arguments);
this.localAnchorA=new e;
this.localAnchorB=new e
};
m.prototype.b2DistanceJointDef=function(){
this.__super.b2JointDef.call(this);
this.type=B.e_distanceJoint;
this.length=1;
this.dampingRatio=this.frequencyHz=0
};
m.prototype.Initialize=function(b,c,d,e){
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
Box2D.inherit(s,Box2D.Dynamics.Joints.b2Joint);
s.prototype.__super=Box2D.Dynamics.Joints.b2Joint.prototype;
s.b2FrictionJoint=function(){
Box2D.Dynamics.Joints.b2Joint.b2Joint.apply(this,arguments);
this.m_localAnchorA=new e;
this.m_localAnchorB=new e;
this.m_linearMass=new c;
this.m_linearImpulse=
new e
};
s.prototype.GetAnchorA=function(){
return this.m_bodyA.GetWorldPoint(this.m_localAnchorA)
};
s.prototype.GetAnchorB=function(){
return this.m_bodyB.GetWorldPoint(this.m_localAnchorB)
};
s.prototype.GetReactionForce=function(b){
void 0===b&&(b=0);
return new e(b*this.m_linearImpulse.x,b*this.m_linearImpulse.y)
};
s.prototype.GetReactionTorque=function(b){
void 0===b&&(b=0);
return b*this.m_angularImpulse
};
s.prototype.SetMaxForce=function(b){
void 0===b&&(b=0);
this.m_maxForce=b
};
s.prototype.GetMaxForce=function(){
return this.m_maxForce
};

s.prototype.SetMaxTorque=function(b){
void 0===b&&(b=0);
this.m_maxTorque=b
};
s.prototype.GetMaxTorque=function(){
return this.m_maxTorque
};
s.prototype.b2FrictionJoint=function(b){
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
s.prototype.InitVelocityConstraints=function(b){
var d,
e=0,g=this.m_bodyA,j=this.m_bodyB;
d=g.m_xf.R;
var m=this.m_localAnchorA.x-g.m_sweep.localCenter.x,r=this.m_localAnchorA.y-g.m_sweep.localCenter.y,e=d.col1.x*m+d.col2.x*r,r=d.col1.y*m+d.col2.y*r,m=e;
d=j.m_xf.R;
var f=this.m_localAnchorB.x-j.m_sweep.localCenter.x,q=this.m_localAnchorB.y-j.m_sweep.localCenter.y,e=d.col1.x*f+d.col2.x*q,q=d.col1.y*f+d.col2.y*q,f=e;
d=g.m_invMass;
var e=j.m_invMass,s=g.m_invI,p=j.m_invI,t=new c;
t.col1.x=d+e;
t.col2.x=0;
t.col1.y=0;
t.col2.y=d+e;
t.col1.x+=s*r*r;
t.col2.x+=-s*m*
r;
t.col1.y+=-s*m*r;
t.col2.y+=s*m*m;
t.col1.x+=p*q*q;
t.col2.x+=-p*f*q;
t.col1.y+=-p*f*q;
t.col2.y+=p*f*f;
t.GetInverse(this.m_linearMass);
this.m_angularMass=s+p;
0<this.m_angularMass&&(this.m_angularMass=1/this.m_angularMass);
b.warmStarting?(this.m_linearImpulse.x*=b.dtRatio,this.m_linearImpulse.y*=b.dtRatio,this.m_angularImpulse*=b.dtRatio,b=this.m_linearImpulse,g.m_linearVelocity.x-=d*b.x,g.m_linearVelocity.y-=d*b.y,g.m_angularVelocity-=s*(m*b.y-r*b.x+this.m_angularImpulse),j.m_linearVelocity.x+=e*b.x,
j.m_linearVelocity.y+=e*b.y,j.m_angularVelocity+=p*(f*b.y-q*b.x+this.m_angularImpulse)):(this.m_linearImpulse.SetZero(),this.m_angularImpulse=0)
};
s.prototype.SolveVelocityConstraints=function(b){
var c,d=0,j=this.m_bodyA,m=this.m_bodyB,r=j.m_linearVelocity,s=j.m_angularVelocity,f=m.m_linearVelocity,q=m.m_angularVelocity,t=j.m_invMass,p=m.m_invMass,u=j.m_invI,B=m.m_invI;
c=j.m_xf.R;
var y=this.m_localAnchorA.x-j.m_sweep.localCenter.x,z=this.m_localAnchorA.y-j.m_sweep.localCenter.y,d=c.col1.x*y+c.col2.x*
z,z=c.col1.y*y+c.col2.y*z,y=d;
c=m.m_xf.R;
var A=this.m_localAnchorB.x-m.m_sweep.localCenter.x,l=this.m_localAnchorB.y-m.m_sweep.localCenter.y,d=c.col1.x*A+c.col2.x*l,l=c.col1.y*A+c.col2.y*l,A=d,d=-this.m_angularMass*(q-s),D=this.m_angularImpulse;
c=b.dt*this.m_maxTorque;
this.m_angularImpulse=g.Clamp(this.m_angularImpulse+d,-c,c);
d=this.m_angularImpulse-D;
s-=u*d;
q+=B*d;
c=g.MulMV(this.m_linearMass,new e(-(f.x-q*l-r.x+s*z),-(f.y+q*A-r.y-s*y)));
d=this.m_linearImpulse.Copy();
this.m_linearImpulse.Add(c);

c=b.dt*this.m_maxForce;
this.m_linearImpulse.LengthSquared()>c*c&&(this.m_linearImpulse.Normalize(),this.m_linearImpulse.Multiply(c));
c=g.SubtractVV(this.m_linearImpulse,d);
r.x-=t*c.x;
r.y-=t*c.y;
s-=u*(y*c.y-z*c.x);
f.x+=p*c.x;
f.y+=p*c.y;
q+=B*(A*c.y-l*c.x);
j.m_angularVelocity=s;
m.m_angularVelocity=q
};
s.prototype.SolvePositionConstraints=function(){
return!0
};
Box2D.inherit(y,Box2D.Dynamics.Joints.b2JointDef);
y.prototype.__super=Box2D.Dynamics.Joints.b2JointDef.prototype;
y.b2FrictionJointDef=function(){
Box2D.Dynamics.Joints.b2JointDef.b2JointDef.apply(this,
arguments);
this.localAnchorA=new e;
this.localAnchorB=new e
};
y.prototype.b2FrictionJointDef=function(){
this.__super.b2JointDef.call(this);
this.type=B.e_frictionJoint;
this.maxTorque=this.maxForce=0
};
y.prototype.Initialize=function(b,c,d){
this.bodyA=b;
this.bodyB=c;
this.localAnchorA.SetV(this.bodyA.GetLocalPoint(d));
this.localAnchorB.SetV(this.bodyB.GetLocalPoint(d))
};
Box2D.inherit(z,Box2D.Dynamics.Joints.b2Joint);
z.prototype.__super=Box2D.Dynamics.Joints.b2Joint.prototype;
z.b2GearJoint=function(){
Box2D.Dynamics.Joints.b2Joint.b2Joint.apply(this,
arguments);
this.m_groundAnchor1=new e;
this.m_groundAnchor2=new e;
this.m_localAnchor1=new e;
this.m_localAnchor2=new e;
this.m_J=new A
};
z.prototype.GetAnchorA=function(){
return this.m_bodyA.GetWorldPoint(this.m_localAnchor1)
};
z.prototype.GetAnchorB=function(){
return this.m_bodyB.GetWorldPoint(this.m_localAnchor2)
};
z.prototype.GetReactionForce=function(b){
void 0===b&&(b=0);
return new e(b*this.m_impulse*this.m_J.linearB.x,b*this.m_impulse*this.m_J.linearB.y)
};
z.prototype.GetReactionTorque=function(b){
void 0===
b&&(b=0);
var c=this.m_bodyB.m_xf.R,d=this.m_localAnchor1.x-this.m_bodyB.m_sweep.localCenter.x,e=this.m_localAnchor1.y-this.m_bodyB.m_sweep.localCenter.y,g=c.col1.x*d+c.col2.x*e,e=c.col1.y*d+c.col2.y*e;
return b*(this.m_impulse*this.m_J.angularB-g*this.m_impulse*this.m_J.linearB.y+e*this.m_impulse*this.m_J.linearB.x)
};
z.prototype.GetRatio=function(){
return this.m_ratio
};
z.prototype.SetRatio=function(b){
void 0===b&&(b=0);
this.m_ratio=b
};
z.prototype.b2GearJoint=function(b){
this.__super.b2Joint.call(this,
b);
var c=parseInt(b.joint1.m_type),d=parseInt(b.joint2.m_type);
this.m_prismatic2=this.m_revolute2=this.m_prismatic1=this.m_revolute1=null;
var e=0,g=0;
this.m_ground1=b.joint1.GetBodyA();
this.m_bodyA=b.joint1.GetBodyB();
c==B.e_revoluteJoint?(this.m_revolute1=b.joint1 instanceof N?b.joint1:null,this.m_groundAnchor1.SetV(this.m_revolute1.m_localAnchor1),this.m_localAnchor1.SetV(this.m_revolute1.m_localAnchor2),e=this.m_revolute1.GetJointAngle()):(this.m_prismatic1=b.joint1 instanceof L?b.joint1:null,
this.m_groundAnchor1.SetV(this.m_prismatic1.m_localAnchor1),this.m_localAnchor1.SetV(this.m_prismatic1.m_localAnchor2),e=this.m_prismatic1.GetJointTranslation());
this.m_ground2=b.joint2.GetBodyA();
this.m_bodyB=b.joint2.GetBodyB();
d==B.e_revoluteJoint?(this.m_revolute2=b.joint2 instanceof N?b.joint2:null,this.m_groundAnchor2.SetV(this.m_revolute2.m_localAnchor1),this.m_localAnchor2.SetV(this.m_revolute2.m_localAnchor2),g=this.m_revolute2.GetJointAngle()):(this.m_prismatic2=b.joint2 instanceof L?b.joint2:
null,this.m_groundAnchor2.SetV(this.m_prismatic2.m_localAnchor1),this.m_localAnchor2.SetV(this.m_prismatic2.m_localAnchor2),g=this.m_prismatic2.GetJointTranslation());
this.m_ratio=b.ratio;
this.m_constant=e+this.m_ratio*g;
this.m_impulse=0
};
z.prototype.InitVelocityConstraints=function(b){
var c=this.m_ground1,d=this.m_ground2,e=this.m_bodyA,g=this.m_bodyB,j=0,m=0,f=0,q=0,r=0,p=0;
this.m_J.SetZero();
this.m_revolute1?(this.m_J.angularA=-1,p+=e.m_invI):(c=c.m_xf.R,m=this.m_prismatic1.m_localXAxis1,j=c.col1.x*
m.x+c.col2.x*m.y,m=c.col1.y*m.x+c.col2.y*m.y,c=e.m_xf.R,f=this.m_localAnchor1.x-e.m_sweep.localCenter.x,q=this.m_localAnchor1.y-e.m_sweep.localCenter.y,r=c.col1.x*f+c.col2.x*q,q=c.col1.y*f+c.col2.y*q,f=r*m-q*j,this.m_J.linearA.Set(-j,-m),this.m_J.angularA=-f,p+=e.m_invMass+e.m_invI*f*f);
this.m_revolute2?(this.m_J.angularB=-this.m_ratio,p+=this.m_ratio*this.m_ratio*g.m_invI):(c=d.m_xf.R,m=this.m_prismatic2.m_localXAxis1,j=c.col1.x*m.x+c.col2.x*m.y,m=c.col1.y*m.x+c.col2.y*m.y,c=g.m_xf.R,f=this.m_localAnchor2.x-
g.m_sweep.localCenter.x,q=this.m_localAnchor2.y-g.m_sweep.localCenter.y,r=c.col1.x*f+c.col2.x*q,q=c.col1.y*f+c.col2.y*q,f=r*m-q*j,this.m_J.linearB.Set(-this.m_ratio*j,-this.m_ratio*m),this.m_J.angularB=-this.m_ratio*f,p+=this.m_ratio*this.m_ratio*(g.m_invMass+g.m_invI*f*f));
this.m_mass=0<p?1/p:0;
b.warmStarting?(e.m_linearVelocity.x+=e.m_invMass*this.m_impulse*this.m_J.linearA.x,e.m_linearVelocity.y+=e.m_invMass*this.m_impulse*this.m_J.linearA.y,e.m_angularVelocity+=e.m_invI*this.m_impulse*this.m_J.angularA,
g.m_linearVelocity.x+=g.m_invMass*this.m_impulse*this.m_J.linearB.x,g.m_linearVelocity.y+=g.m_invMass*this.m_impulse*this.m_J.linearB.y,g.m_angularVelocity+=g.m_invI*this.m_impulse*this.m_J.angularB):this.m_impulse=0
};
z.prototype.SolveVelocityConstraints=function(){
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
z.prototype.SolvePositionConstraints=function(){
var c=this.m_bodyA,d=this.m_bodyB,e=0,g=0,e=this.m_revolute1?this.m_revolute1.GetJointAngle():this.m_prismatic1.GetJointTranslation(),g=this.m_revolute2?this.m_revolute2.GetJointAngle():this.m_prismatic2.GetJointTranslation(),
e=-this.m_mass*(this.m_constant-(e+this.m_ratio*g));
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
Box2D.inherit(u,Box2D.Dynamics.Joints.b2JointDef);
u.prototype.__super=Box2D.Dynamics.Joints.b2JointDef.prototype;

u.b2GearJointDef=function(){
Box2D.Dynamics.Joints.b2JointDef.b2JointDef.apply(this,arguments)
};
u.prototype.b2GearJointDef=function(){
this.__super.b2JointDef.call(this);
this.type=B.e_gearJoint;
this.joint2=this.joint1=null;
this.ratio=1
};
A.b2Jacobian=function(){
this.linearA=new e;
this.linearB=new e
};
A.prototype.SetZero=function(){
this.linearA.SetZero();
this.angularA=0;
this.linearB.SetZero();
this.angularB=0
};
A.prototype.Set=function(b,c,d,e){
void 0===c&&(c=0);
void 0===e&&(e=0);
this.linearA.SetV(b);
this.angularA=
c;
this.linearB.SetV(d);
this.angularB=e
};
A.prototype.Compute=function(b,c,d,e){
void 0===c&&(c=0);
void 0===e&&(e=0);
return this.linearA.x*b.x+this.linearA.y*b.y+this.angularA*c+(this.linearB.x*d.x+this.linearB.y*d.y)+this.angularB*e
};
B.b2Joint=function(){
this.m_edgeA=new F;
this.m_edgeB=new F;
this.m_localCenterA=new e;
this.m_localCenterB=new e
};
B.prototype.GetType=function(){
return this.m_type
};
B.prototype.GetAnchorA=function(){
return null
};
B.prototype.GetAnchorB=function(){
return null
};
B.prototype.GetReactionForce=
function(){
return null
};
B.prototype.GetReactionTorque=function(){
return 0
};
B.prototype.GetBodyA=function(){
return this.m_bodyA
};
B.prototype.GetBodyB=function(){
return this.m_bodyB
};
B.prototype.GetNext=function(){
return this.m_next
};
B.prototype.GetUserData=function(){
return this.m_userData
};
B.prototype.SetUserData=function(b){
this.m_userData=b
};
B.prototype.IsActive=function(){
return this.m_bodyA.IsActive()&&this.m_bodyB.IsActive()
};
B.Create=function(b){
var c=null;
switch(b.type){
case B.e_distanceJoint:c=
new r(b instanceof m?b:null);
break;
case B.e_mouseJoint:c=new K(b instanceof S?b:null);
break;
case B.e_prismaticJoint:c=new L(b instanceof Q?b:null);
break;
case B.e_revoluteJoint:c=new N(b instanceof O?b:null);
break;
case B.e_pulleyJoint:c=new D(b instanceof T?b:null);
break;
case B.e_gearJoint:c=new z(b instanceof u?b:null);
break;
case B.e_lineJoint:c=new t(b instanceof G?b:null);
break;
case B.e_weldJoint:c=new X(b instanceof U?b:null);
break;
case B.e_frictionJoint:c=new s(b instanceof y?b:null)
}return c
};

B.Destroy=function(){

};
B.prototype.b2Joint=function(c){
b.b2Assert(c.bodyA!=c.bodyB);
this.m_type=c.type;
this.m_next=this.m_prev=null;
this.m_bodyA=c.bodyA;
this.m_bodyB=c.bodyB;
this.m_collideConnected=c.collideConnected;
this.m_islandFlag=!1;
this.m_userData=c.userData
};
B.prototype.InitVelocityConstraints=function(){

};
B.prototype.SolveVelocityConstraints=function(){

};
B.prototype.FinalizeVelocityConstraints=function(){

};
B.prototype.SolvePositionConstraints=function(){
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
J.b2JointDef=function(){

};
J.prototype.b2JointDef=function(){
this.type=B.e_unknownJoint;
this.bodyB=this.bodyA=this.userData=null;
this.collideConnected=!1
};
F.b2JointEdge=function(){

};
Box2D.inherit(t,Box2D.Dynamics.Joints.b2Joint);
t.prototype.__super=Box2D.Dynamics.Joints.b2Joint.prototype;
t.b2LineJoint=function(){
Box2D.Dynamics.Joints.b2Joint.b2Joint.apply(this,arguments);
this.m_localAnchor1=new e;
this.m_localAnchor2=
new e;
this.m_localXAxis1=new e;
this.m_localYAxis1=new e;
this.m_axis=new e;
this.m_perp=new e;
this.m_K=new c;
this.m_impulse=new e
};
t.prototype.GetAnchorA=function(){
return this.m_bodyA.GetWorldPoint(this.m_localAnchor1)
};
t.prototype.GetAnchorB=function(){
return this.m_bodyB.GetWorldPoint(this.m_localAnchor2)
};
t.prototype.GetReactionForce=function(b){
void 0===b&&(b=0);
return new e(b*(this.m_impulse.x*this.m_perp.x+(this.m_motorImpulse+this.m_impulse.y)*this.m_axis.x),b*(this.m_impulse.x*this.m_perp.y+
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
g=this.m_localAnchor1.y-b.m_sweep.localCenter.y,j=d.col1.x*e+d.col2.x*g,g=d.col1.y*e+d.col2.y*g,e=j;
d=c.m_xf.R;
var m=this.m_localAnchor2.x-c.m_sweep.localCenter.x,f=this.m_localAnchor2.y-c.m_sweep.localCenter.y,j=d.col1.x*m+d.col2.x*f,f=d.col1.y*m+d.col2.y*f,m=j;
d=c.m_sweep.c.x+m-(b.m_sweep.c.x+e);
var j=c.m_sweep.c.y+f-(b.m_sweep.c.y+g),q=b.GetWorldVector(this.m_localXAxis1),r=b.m_linearVelocity,p=c.m_linearVelocity,b=b.m_angularVelocity,c=c.m_angularVelocity;
return d*-b*q.y+j*b*q.x+(q.x*(p.x+-c*
f-r.x- -b*g)+q.y*(p.y+c*m-r.y-b*e))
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
this.m_limitState=B.e_inactiveLimit;
this.m_axis.SetZero();
this.m_perp.SetZero()
};
t.prototype.InitVelocityConstraints=function(c){
var d=this.m_bodyA,e=this.m_bodyB,j,m=0;
this.m_localCenterA.SetV(d.GetLocalCenter());
this.m_localCenterB.SetV(e.GetLocalCenter());
var r=d.GetTransform();
e.GetTransform();
j=d.m_xf.R;
var s=this.m_localAnchor1.x-
this.m_localCenterA.x,f=this.m_localAnchor1.y-this.m_localCenterA.y,m=j.col1.x*s+j.col2.x*f,f=j.col1.y*s+j.col2.y*f,s=m;
j=e.m_xf.R;
var q=this.m_localAnchor2.x-this.m_localCenterB.x,t=this.m_localAnchor2.y-this.m_localCenterB.y,m=j.col1.x*q+j.col2.x*t,t=j.col1.y*q+j.col2.y*t,q=m;
j=e.m_sweep.c.x+q-d.m_sweep.c.x-s;
m=e.m_sweep.c.y+t-d.m_sweep.c.y-f;
this.m_invMassA=d.m_invMass;
this.m_invMassB=e.m_invMass;
this.m_invIA=d.m_invI;
this.m_invIB=e.m_invI;
this.m_axis.SetV(g.MulMV(r.R,this.m_localXAxis1));
this.m_a1=
(j+s)*this.m_axis.y-(m+f)*this.m_axis.x;
this.m_a2=q*this.m_axis.y-t*this.m_axis.x;
this.m_motorMass=this.m_invMassA+this.m_invMassB+this.m_invIA*this.m_a1*this.m_a1+this.m_invIB*this.m_a2*this.m_a2;
this.m_motorMass=this.m_motorMass>Number.MIN_VALUE?1/this.m_motorMass:0;
this.m_perp.SetV(g.MulMV(r.R,this.m_localYAxis1));
this.m_s1=(j+s)*this.m_perp.y-(m+f)*this.m_perp.x;
this.m_s2=q*this.m_perp.y-t*this.m_perp.x;
r=this.m_invMassA;
s=this.m_invMassB;
f=this.m_invIA;
q=this.m_invIB;
this.m_K.col1.x=r+s+f*this.m_s1*
this.m_s1+q*this.m_s2*this.m_s2;
this.m_K.col1.y=f*this.m_s1*this.m_a1+q*this.m_s2*this.m_a2;
this.m_K.col2.x=this.m_K.col1.y;
this.m_K.col2.y=r+s+f*this.m_a1*this.m_a1+q*this.m_a2*this.m_a2;
this.m_enableLimit?(j=this.m_axis.x*j+this.m_axis.y*m,g.Abs(this.m_upperTranslation-this.m_lowerTranslation)<2*b.b2_linearSlop?this.m_limitState=B.e_equalLimits:j<=this.m_lowerTranslation?this.m_limitState!=B.e_atLowerLimit&&(this.m_limitState=B.e_atLowerLimit,this.m_impulse.y=0):j>=this.m_upperTranslation?this.m_limitState!=
B.e_atUpperLimit&&(this.m_limitState=B.e_atUpperLimit,this.m_impulse.y=0):(this.m_limitState=B.e_inactiveLimit,this.m_impulse.y=0)):this.m_limitState=B.e_inactiveLimit;
!1==this.m_enableMotor&&(this.m_motorImpulse=0);
c.warmStarting?(this.m_impulse.x*=c.dtRatio,this.m_impulse.y*=c.dtRatio,this.m_motorImpulse*=c.dtRatio,c=this.m_impulse.x*this.m_perp.x+(this.m_motorImpulse+this.m_impulse.y)*this.m_axis.x,j=this.m_impulse.x*this.m_perp.y+(this.m_motorImpulse+this.m_impulse.y)*this.m_axis.y,m=this.m_impulse.x*
this.m_s1+(this.m_motorImpulse+this.m_impulse.y)*this.m_a1,r=this.m_impulse.x*this.m_s2+(this.m_motorImpulse+this.m_impulse.y)*this.m_a2,d.m_linearVelocity.x-=this.m_invMassA*c,d.m_linearVelocity.y-=this.m_invMassA*j,d.m_angularVelocity-=this.m_invIA*m,e.m_linearVelocity.x+=this.m_invMassB*c,e.m_linearVelocity.y+=this.m_invMassB*j,e.m_angularVelocity+=this.m_invIB*r):(this.m_impulse.SetZero(),this.m_motorImpulse=0)
};
t.prototype.SolveVelocityConstraints=function(b){
var c=this.m_bodyA,d=this.m_bodyB,
j=c.m_linearVelocity,m=c.m_angularVelocity,r=d.m_linearVelocity,s=d.m_angularVelocity,f=0,q=0,t=0,p=0;
this.m_enableMotor&&this.m_limitState!=B.e_equalLimits&&(p=this.m_motorMass*(this.m_motorSpeed-(this.m_axis.x*(r.x-j.x)+this.m_axis.y*(r.y-j.y)+this.m_a2*s-this.m_a1*m)),f=this.m_motorImpulse,q=b.dt*this.m_maxMotorForce,this.m_motorImpulse=g.Clamp(this.m_motorImpulse+p,-q,q),p=this.m_motorImpulse-f,f=p*this.m_axis.x,q=p*this.m_axis.y,t=p*this.m_a1,p*=this.m_a2,j.x-=this.m_invMassA*f,j.y-=this.m_invMassA*
q,m-=this.m_invIA*t,r.x+=this.m_invMassB*f,r.y+=this.m_invMassB*q,s+=this.m_invIB*p);
q=this.m_perp.x*(r.x-j.x)+this.m_perp.y*(r.y-j.y)+this.m_s2*s-this.m_s1*m;
this.m_enableLimit&&this.m_limitState!=B.e_inactiveLimit?(t=this.m_axis.x*(r.x-j.x)+this.m_axis.y*(r.y-j.y)+this.m_a2*s-this.m_a1*m,f=this.m_impulse.Copy(),b=this.m_K.Solve(new e,-q,-t),this.m_impulse.Add(b),this.m_limitState==B.e_atLowerLimit?this.m_impulse.y=g.Max(this.m_impulse.y,0):this.m_limitState==B.e_atUpperLimit&&(this.m_impulse.y=
g.Min(this.m_impulse.y,0)),q=-q-(this.m_impulse.y-f.y)*this.m_K.col2.x,t=0!=this.m_K.col1.x?q/this.m_K.col1.x+f.x:f.x,this.m_impulse.x=t,b.x=this.m_impulse.x-f.x,b.y=this.m_impulse.y-f.y,f=b.x*this.m_perp.x+b.y*this.m_axis.x,q=b.x*this.m_perp.y+b.y*this.m_axis.y,t=b.x*this.m_s1+b.y*this.m_a1,p=b.x*this.m_s2+b.y*this.m_a2):(b=0!=this.m_K.col1.x?-q/this.m_K.col1.x:0,this.m_impulse.x+=b,f=b*this.m_perp.x,q=b*this.m_perp.y,t=b*this.m_s1,p=b*this.m_s2);
j.x-=this.m_invMassA*f;
j.y-=this.m_invMassA*q;
m-=
this.m_invIA*t;
r.x+=this.m_invMassB*f;
r.y+=this.m_invMassB*q;
s+=this.m_invIB*p;
c.m_linearVelocity.SetV(j);
c.m_angularVelocity=m;
d.m_linearVelocity.SetV(r);
d.m_angularVelocity=s
};
t.prototype.SolvePositionConstraints=function(){
var d=this.m_bodyA,j=this.m_bodyB,m=d.m_sweep.c,v=d.m_sweep.a,r=j.m_sweep.c,s=j.m_sweep.a,t,f=0,q=0,u=0,p=0,B=0,y=0,q=!1,z=0,A=c.FromAngle(v),u=c.FromAngle(s);
t=A;
var y=this.m_localAnchor1.x-this.m_localCenterA.x,D=this.m_localAnchor1.y-this.m_localCenterA.y,f=t.col1.x*y+t.col2.x*
D,D=t.col1.y*y+t.col2.y*D,y=f;
t=u;
u=this.m_localAnchor2.x-this.m_localCenterB.x;
p=this.m_localAnchor2.y-this.m_localCenterB.y;
f=t.col1.x*u+t.col2.x*p;
p=t.col1.y*u+t.col2.y*p;
u=f;
t=r.x+u-m.x-y;
f=r.y+p-m.y-D;
if(this.m_enableLimit){
this.m_axis=g.MulMV(A,this.m_localXAxis1);
this.m_a1=(t+y)*this.m_axis.y-(f+D)*this.m_axis.x;
this.m_a2=u*this.m_axis.y-p*this.m_axis.x;
var l=this.m_axis.x*t+this.m_axis.y*f;
g.Abs(this.m_upperTranslation-this.m_lowerTranslation)<2*b.b2_linearSlop?(z=g.Clamp(l,-b.b2_maxLinearCorrection,
b.b2_maxLinearCorrection),B=g.Abs(l),q=!0):l<=this.m_lowerTranslation?(z=g.Clamp(l-this.m_lowerTranslation+b.b2_linearSlop,-b.b2_maxLinearCorrection,0),B=this.m_lowerTranslation-l,q=!0):l>=this.m_upperTranslation&&(z=g.Clamp(l-this.m_upperTranslation+b.b2_linearSlop,0,b.b2_maxLinearCorrection),B=l-this.m_upperTranslation,q=!0)
}this.m_perp=g.MulMV(A,this.m_localYAxis1);
this.m_s1=(t+y)*this.m_perp.y-(f+D)*this.m_perp.x;
this.m_s2=u*this.m_perp.y-p*this.m_perp.x;
A=new e;
D=this.m_perp.x*t+this.m_perp.y*
f;
B=g.Max(B,g.Abs(D));
y=0;
q?(q=this.m_invMassA,u=this.m_invMassB,p=this.m_invIA,t=this.m_invIB,this.m_K.col1.x=q+u+p*this.m_s1*this.m_s1+t*this.m_s2*this.m_s2,this.m_K.col1.y=p*this.m_s1*this.m_a1+t*this.m_s2*this.m_a2,this.m_K.col2.x=this.m_K.col1.y,this.m_K.col2.y=q+u+p*this.m_a1*this.m_a1+t*this.m_a2*this.m_a2,this.m_K.Solve(A,-D,-z)):(q=this.m_invMassA,u=this.m_invMassB,p=this.m_invIA,t=this.m_invIB,z=q+u+p*this.m_s1*this.m_s1+t*this.m_s2*this.m_s2,A.x=0!=z?-D/z:0,A.y=0);
z=A.x*this.m_perp.x+A.y*
this.m_axis.x;
q=A.x*this.m_perp.y+A.y*this.m_axis.y;
D=A.x*this.m_s1+A.y*this.m_a1;
A=A.x*this.m_s2+A.y*this.m_a2;
m.x-=this.m_invMassA*z;
m.y-=this.m_invMassA*q;
v-=this.m_invIA*D;
r.x+=this.m_invMassB*z;
r.y+=this.m_invMassB*q;
s+=this.m_invIB*A;
d.m_sweep.a=v;
j.m_sweep.a=s;
d.SynchronizeTransform();
j.SynchronizeTransform();
return B<=b.b2_linearSlop&&y<=b.b2_angularSlop
};
Box2D.inherit(G,Box2D.Dynamics.Joints.b2JointDef);
G.prototype.__super=Box2D.Dynamics.Joints.b2JointDef.prototype;
G.b2LineJointDef=function(){
Box2D.Dynamics.Joints.b2JointDef.b2JointDef.apply(this,
arguments);
this.localAnchorA=new e;
this.localAnchorB=new e;
this.localAxisA=new e
};
G.prototype.b2LineJointDef=function(){
this.__super.b2JointDef.call(this);
this.type=B.e_lineJoint;
this.localAxisA.Set(1,0);
this.enableLimit=!1;
this.upperTranslation=this.lowerTranslation=0;
this.enableMotor=!1;
this.motorSpeed=this.maxMotorForce=0
};
G.prototype.Initialize=function(b,c,d,e){
this.bodyA=b;
this.bodyB=c;
this.localAnchorA=this.bodyA.GetLocalPoint(d);
this.localAnchorB=this.bodyB.GetLocalPoint(d);
this.localAxisA=
this.bodyA.GetLocalVector(e)
};
Box2D.inherit(K,Box2D.Dynamics.Joints.b2Joint);
K.prototype.__super=Box2D.Dynamics.Joints.b2Joint.prototype;
K.b2MouseJoint=function(){
Box2D.Dynamics.Joints.b2Joint.b2Joint.apply(this,arguments);
this.K=new c;
this.K1=new c;
this.K2=new c;
this.m_localAnchor=new e;
this.m_target=new e;
this.m_impulse=new e;
this.m_mass=new c;
this.m_C=new e
};
K.prototype.GetAnchorA=function(){
return this.m_target
};
K.prototype.GetAnchorB=function(){
return this.m_bodyB.GetWorldPoint(this.m_localAnchor)
};

K.prototype.GetReactionForce=function(b){
void 0===b&&(b=0);
return new e(b*this.m_impulse.x,b*this.m_impulse.y)
};
K.prototype.GetReactionTorque=function(){
return 0
};
K.prototype.GetTarget=function(){
return this.m_target
};
K.prototype.SetTarget=function(b){
!1==this.m_bodyB.IsAwake()&&this.m_bodyB.SetAwake(!0);
this.m_target=b
};
K.prototype.GetMaxForce=function(){
return this.m_maxForce
};
K.prototype.SetMaxForce=function(b){
void 0===b&&(b=0);
this.m_maxForce=b
};
K.prototype.GetFrequency=function(){
return this.m_frequencyHz
};

K.prototype.SetFrequency=function(b){
void 0===b&&(b=0);
this.m_frequencyHz=b
};
K.prototype.GetDampingRatio=function(){
return this.m_dampingRatio
};
K.prototype.SetDampingRatio=function(b){
void 0===b&&(b=0);
this.m_dampingRatio=b
};
K.prototype.b2MouseJoint=function(b){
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
K.prototype.InitVelocityConstraints=function(b){
var c=this.m_bodyB,d=c.GetMass(),e=2*Math.PI*this.m_frequencyHz,g=d*e*e;
this.m_gamma=b.dt*(2*d*this.m_dampingRatio*e+b.dt*g);
this.m_gamma=0!=this.m_gamma?1/this.m_gamma:0;
this.m_beta=b.dt*g*this.m_gamma;
var g=c.m_xf.R,d=this.m_localAnchor.x-c.m_sweep.localCenter.x,e=this.m_localAnchor.y-
c.m_sweep.localCenter.y,j=g.col1.x*d+g.col2.x*e,e=g.col1.y*d+g.col2.y*e,d=j,g=c.m_invMass,j=c.m_invI;
this.K1.col1.x=g;
this.K1.col2.x=0;
this.K1.col1.y=0;
this.K1.col2.y=g;
this.K2.col1.x=j*e*e;
this.K2.col2.x=-j*d*e;
this.K2.col1.y=-j*d*e;
this.K2.col2.y=j*d*d;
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
c.m_linearVelocity.x+=g*this.m_impulse.x;
c.m_linearVelocity.y+=g*this.m_impulse.y;
c.m_angularVelocity+=j*(d*this.m_impulse.y-e*this.m_impulse.x)
};
K.prototype.SolveVelocityConstraints=function(b){
var c=this.m_bodyB,d,e=0,g=0;
d=c.m_xf.R;
var j=this.m_localAnchor.x-c.m_sweep.localCenter.x,m=this.m_localAnchor.y-c.m_sweep.localCenter.y,e=d.col1.x*j+d.col2.x*m,m=d.col1.y*j+d.col2.y*m,j=e,e=c.m_linearVelocity.x+-c.m_angularVelocity*m,f=c.m_linearVelocity.y+c.m_angularVelocity*
j;
d=this.m_mass;
e=e+this.m_beta*this.m_C.x+this.m_gamma*this.m_impulse.x;
g=f+this.m_beta*this.m_C.y+this.m_gamma*this.m_impulse.y;
f=-(d.col1.x*e+d.col2.x*g);
g=-(d.col1.y*e+d.col2.y*g);
d=this.m_impulse.x;
e=this.m_impulse.y;
this.m_impulse.x+=f;
this.m_impulse.y+=g;
b=b.dt*this.m_maxForce;
this.m_impulse.LengthSquared()>b*b&&this.m_impulse.Multiply(b/this.m_impulse.Length());
f=this.m_impulse.x-d;
g=this.m_impulse.y-e;
c.m_linearVelocity.x+=c.m_invMass*f;
c.m_linearVelocity.y+=c.m_invMass*g;
c.m_angularVelocity+=
c.m_invI*(j*g-m*f)
};
K.prototype.SolvePositionConstraints=function(){
return!0
};
Box2D.inherit(S,Box2D.Dynamics.Joints.b2JointDef);
S.prototype.__super=Box2D.Dynamics.Joints.b2JointDef.prototype;
S.b2MouseJointDef=function(){
Box2D.Dynamics.Joints.b2JointDef.b2JointDef.apply(this,arguments);
this.target=new e
};
S.prototype.b2MouseJointDef=function(){
this.__super.b2JointDef.call(this);
this.type=B.e_mouseJoint;
this.maxForce=0;
this.frequencyHz=5;
this.dampingRatio=0.7
};
Box2D.inherit(L,Box2D.Dynamics.Joints.b2Joint);

L.prototype.__super=Box2D.Dynamics.Joints.b2Joint.prototype;
L.b2PrismaticJoint=function(){
Box2D.Dynamics.Joints.b2Joint.b2Joint.apply(this,arguments);
this.m_localAnchor1=new e;
this.m_localAnchor2=new e;
this.m_localXAxis1=new e;
this.m_localYAxis1=new e;
this.m_axis=new e;
this.m_perp=new e;
this.m_K=new d;
this.m_impulse=new j
};
L.prototype.GetAnchorA=function(){
return this.m_bodyA.GetWorldPoint(this.m_localAnchor1)
};
L.prototype.GetAnchorB=function(){
return this.m_bodyB.GetWorldPoint(this.m_localAnchor2)
};

L.prototype.GetReactionForce=function(b){
void 0===b&&(b=0);
return new e(b*(this.m_impulse.x*this.m_perp.x+(this.m_motorImpulse+this.m_impulse.z)*this.m_axis.x),b*(this.m_impulse.x*this.m_perp.y+(this.m_motorImpulse+this.m_impulse.z)*this.m_axis.y))
};
L.prototype.GetReactionTorque=function(b){
void 0===b&&(b=0);
return b*this.m_impulse.y
};
L.prototype.GetJointTranslation=function(){
var b=this.m_bodyA,c=this.m_bodyB,d=b.GetWorldPoint(this.m_localAnchor1),e=c.GetWorldPoint(this.m_localAnchor2),c=e.x-d.x,
d=e.y-d.y,b=b.GetWorldVector(this.m_localXAxis1);
return b.x*c+b.y*d
};
L.prototype.GetJointSpeed=function(){
var b=this.m_bodyA,c=this.m_bodyB,d;
d=b.m_xf.R;
var e=this.m_localAnchor1.x-b.m_sweep.localCenter.x,g=this.m_localAnchor1.y-b.m_sweep.localCenter.y,j=d.col1.x*e+d.col2.x*g,g=d.col1.y*e+d.col2.y*g,e=j;
d=c.m_xf.R;
var m=this.m_localAnchor2.x-c.m_sweep.localCenter.x,f=this.m_localAnchor2.y-c.m_sweep.localCenter.y,j=d.col1.x*m+d.col2.x*f,f=d.col1.y*m+d.col2.y*f,m=j;
d=c.m_sweep.c.x+m-(b.m_sweep.c.x+
e);
var j=c.m_sweep.c.y+f-(b.m_sweep.c.y+g),q=b.GetWorldVector(this.m_localXAxis1),r=b.m_linearVelocity,p=c.m_linearVelocity,b=b.m_angularVelocity,c=c.m_angularVelocity;
return d*-b*q.y+j*b*q.x+(q.x*(p.x+-c*f-r.x- -b*g)+q.y*(p.y+c*m-r.y-b*e))
};
L.prototype.IsLimitEnabled=function(){
return this.m_enableLimit
};
L.prototype.EnableLimit=function(b){
this.m_bodyA.SetAwake(!0);
this.m_bodyB.SetAwake(!0);
this.m_enableLimit=b
};
L.prototype.GetLowerLimit=function(){
return this.m_lowerTranslation
};
L.prototype.GetUpperLimit=
function(){
return this.m_upperTranslation
};
L.prototype.SetLimits=function(b,c){
void 0===b&&(b=0);
void 0===c&&(c=0);
this.m_bodyA.SetAwake(!0);
this.m_bodyB.SetAwake(!0);
this.m_lowerTranslation=b;
this.m_upperTranslation=c
};
L.prototype.IsMotorEnabled=function(){
return this.m_enableMotor
};
L.prototype.EnableMotor=function(b){
this.m_bodyA.SetAwake(!0);
this.m_bodyB.SetAwake(!0);
this.m_enableMotor=b
};
L.prototype.SetMotorSpeed=function(b){
void 0===b&&(b=0);
this.m_bodyA.SetAwake(!0);
this.m_bodyB.SetAwake(!0);

this.m_motorSpeed=b
};
L.prototype.GetMotorSpeed=function(){
return this.m_motorSpeed
};
L.prototype.SetMaxMotorForce=function(b){
void 0===b&&(b=0);
this.m_bodyA.SetAwake(!0);
this.m_bodyB.SetAwake(!0);
this.m_maxMotorForce=b
};
L.prototype.GetMotorForce=function(){
return this.m_motorImpulse
};
L.prototype.b2PrismaticJoint=function(b){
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
this.m_limitState=B.e_inactiveLimit;
this.m_axis.SetZero();
this.m_perp.SetZero()
};
L.prototype.InitVelocityConstraints=function(c){
var d=this.m_bodyA,
e=this.m_bodyB,j,m=0;
this.m_localCenterA.SetV(d.GetLocalCenter());
this.m_localCenterB.SetV(e.GetLocalCenter());
var r=d.GetTransform();
e.GetTransform();
j=d.m_xf.R;
var s=this.m_localAnchor1.x-this.m_localCenterA.x,f=this.m_localAnchor1.y-this.m_localCenterA.y,m=j.col1.x*s+j.col2.x*f,f=j.col1.y*s+j.col2.y*f,s=m;
j=e.m_xf.R;
var q=this.m_localAnchor2.x-this.m_localCenterB.x,t=this.m_localAnchor2.y-this.m_localCenterB.y,m=j.col1.x*q+j.col2.x*t,t=j.col1.y*q+j.col2.y*t,q=m;
j=e.m_sweep.c.x+q-d.m_sweep.c.x-
s;
m=e.m_sweep.c.y+t-d.m_sweep.c.y-f;
this.m_invMassA=d.m_invMass;
this.m_invMassB=e.m_invMass;
this.m_invIA=d.m_invI;
this.m_invIB=e.m_invI;
this.m_axis.SetV(g.MulMV(r.R,this.m_localXAxis1));
this.m_a1=(j+s)*this.m_axis.y-(m+f)*this.m_axis.x;
this.m_a2=q*this.m_axis.y-t*this.m_axis.x;
this.m_motorMass=this.m_invMassA+this.m_invMassB+this.m_invIA*this.m_a1*this.m_a1+this.m_invIB*this.m_a2*this.m_a2;
this.m_motorMass>Number.MIN_VALUE&&(this.m_motorMass=1/this.m_motorMass);
this.m_perp.SetV(g.MulMV(r.R,this.m_localYAxis1));

this.m_s1=(j+s)*this.m_perp.y-(m+f)*this.m_perp.x;
this.m_s2=q*this.m_perp.y-t*this.m_perp.x;
r=this.m_invMassA;
s=this.m_invMassB;
f=this.m_invIA;
q=this.m_invIB;
this.m_K.col1.x=r+s+f*this.m_s1*this.m_s1+q*this.m_s2*this.m_s2;
this.m_K.col1.y=f*this.m_s1+q*this.m_s2;
this.m_K.col1.z=f*this.m_s1*this.m_a1+q*this.m_s2*this.m_a2;
this.m_K.col2.x=this.m_K.col1.y;
this.m_K.col2.y=f+q;
this.m_K.col2.z=f*this.m_a1+q*this.m_a2;
this.m_K.col3.x=this.m_K.col1.z;
this.m_K.col3.y=this.m_K.col2.z;
this.m_K.col3.z=r+s+f*this.m_a1*
this.m_a1+q*this.m_a2*this.m_a2;
this.m_enableLimit?(j=this.m_axis.x*j+this.m_axis.y*m,g.Abs(this.m_upperTranslation-this.m_lowerTranslation)<2*b.b2_linearSlop?this.m_limitState=B.e_equalLimits:j<=this.m_lowerTranslation?this.m_limitState!=B.e_atLowerLimit&&(this.m_limitState=B.e_atLowerLimit,this.m_impulse.z=0):j>=this.m_upperTranslation?this.m_limitState!=B.e_atUpperLimit&&(this.m_limitState=B.e_atUpperLimit,this.m_impulse.z=0):(this.m_limitState=B.e_inactiveLimit,this.m_impulse.z=0)):this.m_limitState=
B.e_inactiveLimit;
!1==this.m_enableMotor&&(this.m_motorImpulse=0);
c.warmStarting?(this.m_impulse.x*=c.dtRatio,this.m_impulse.y*=c.dtRatio,this.m_motorImpulse*=c.dtRatio,c=this.m_impulse.x*this.m_perp.x+(this.m_motorImpulse+this.m_impulse.z)*this.m_axis.x,j=this.m_impulse.x*this.m_perp.y+(this.m_motorImpulse+this.m_impulse.z)*this.m_axis.y,m=this.m_impulse.x*this.m_s1+this.m_impulse.y+(this.m_motorImpulse+this.m_impulse.z)*this.m_a1,r=this.m_impulse.x*this.m_s2+this.m_impulse.y+(this.m_motorImpulse+
this.m_impulse.z)*this.m_a2,d.m_linearVelocity.x-=this.m_invMassA*c,d.m_linearVelocity.y-=this.m_invMassA*j,d.m_angularVelocity-=this.m_invIA*m,e.m_linearVelocity.x+=this.m_invMassB*c,e.m_linearVelocity.y+=this.m_invMassB*j,e.m_angularVelocity+=this.m_invIB*r):(this.m_impulse.SetZero(),this.m_motorImpulse=0)
};
L.prototype.SolveVelocityConstraints=function(b){
var c=this.m_bodyA,d=this.m_bodyB,m=c.m_linearVelocity,r=c.m_angularVelocity,s=d.m_linearVelocity,t=d.m_angularVelocity,f=0,q=0,u=0,p=0;
this.m_enableMotor&&
this.m_limitState!=B.e_equalLimits&&(p=this.m_motorMass*(this.m_motorSpeed-(this.m_axis.x*(s.x-m.x)+this.m_axis.y*(s.y-m.y)+this.m_a2*t-this.m_a1*r)),f=this.m_motorImpulse,b=b.dt*this.m_maxMotorForce,this.m_motorImpulse=g.Clamp(this.m_motorImpulse+p,-b,b),p=this.m_motorImpulse-f,f=p*this.m_axis.x,q=p*this.m_axis.y,u=p*this.m_a1,p*=this.m_a2,m.x-=this.m_invMassA*f,m.y-=this.m_invMassA*q,r-=this.m_invIA*u,s.x+=this.m_invMassB*f,s.y+=this.m_invMassB*q,t+=this.m_invIB*p);
u=this.m_perp.x*(s.x-m.x)+this.m_perp.y*
(s.y-m.y)+this.m_s2*t-this.m_s1*r;
q=t-r;
this.m_enableLimit&&this.m_limitState!=B.e_inactiveLimit?(b=this.m_axis.x*(s.x-m.x)+this.m_axis.y*(s.y-m.y)+this.m_a2*t-this.m_a1*r,f=this.m_impulse.Copy(),b=this.m_K.Solve33(new j,-u,-q,-b),this.m_impulse.Add(b),this.m_limitState==B.e_atLowerLimit?this.m_impulse.z=g.Max(this.m_impulse.z,0):this.m_limitState==B.e_atUpperLimit&&(this.m_impulse.z=g.Min(this.m_impulse.z,0)),u=-u-(this.m_impulse.z-f.z)*this.m_K.col3.x,q=-q-(this.m_impulse.z-f.z)*this.m_K.col3.y,
q=this.m_K.Solve22(new e,u,q),q.x+=f.x,q.y+=f.y,this.m_impulse.x=q.x,this.m_impulse.y=q.y,b.x=this.m_impulse.x-f.x,b.y=this.m_impulse.y-f.y,b.z=this.m_impulse.z-f.z,f=b.x*this.m_perp.x+b.z*this.m_axis.x,q=b.x*this.m_perp.y+b.z*this.m_axis.y,u=b.x*this.m_s1+b.y+b.z*this.m_a1,p=b.x*this.m_s2+b.y+b.z*this.m_a2):(b=this.m_K.Solve22(new e,-u,-q),this.m_impulse.x+=b.x,this.m_impulse.y+=b.y,f=b.x*this.m_perp.x,q=b.x*this.m_perp.y,u=b.x*this.m_s1+b.y,p=b.x*this.m_s2+b.y);
m.x-=this.m_invMassA*f;
m.y-=this.m_invMassA*
q;
r-=this.m_invIA*u;
s.x+=this.m_invMassB*f;
s.y+=this.m_invMassB*q;
t+=this.m_invIB*p;
c.m_linearVelocity.SetV(m);
c.m_angularVelocity=r;
d.m_linearVelocity.SetV(s);
d.m_angularVelocity=t
};
L.prototype.SolvePositionConstraints=function(){
var d=this.m_bodyA,m=this.m_bodyB,r=d.m_sweep.c,v=d.m_sweep.a,s=m.m_sweep.c,t=m.m_sweep.a,u,f=0,q=0,y=0,p=0,B=0,q=!1,z=0,A=c.FromAngle(v),D=c.FromAngle(t);
u=A;
var B=this.m_localAnchor1.x-this.m_localCenterA.x,F=this.m_localAnchor1.y-this.m_localCenterA.y,f=u.col1.x*B+u.col2.x*
F,F=u.col1.y*B+u.col2.y*F,B=f;
u=D;
D=this.m_localAnchor2.x-this.m_localCenterB.x;
y=this.m_localAnchor2.y-this.m_localCenterB.y;
f=u.col1.x*D+u.col2.x*y;
y=u.col1.y*D+u.col2.y*y;
D=f;
u=s.x+D-r.x-B;
f=s.y+y-r.y-F;
if(this.m_enableLimit){
this.m_axis=g.MulMV(A,this.m_localXAxis1);
this.m_a1=(u+B)*this.m_axis.y-(f+F)*this.m_axis.x;
this.m_a2=D*this.m_axis.y-y*this.m_axis.x;
var l=this.m_axis.x*u+this.m_axis.y*f;
g.Abs(this.m_upperTranslation-this.m_lowerTranslation)<2*b.b2_linearSlop?(z=g.Clamp(l,-b.b2_maxLinearCorrection,
b.b2_maxLinearCorrection),p=g.Abs(l),q=!0):l<=this.m_lowerTranslation?(z=g.Clamp(l-this.m_lowerTranslation+b.b2_linearSlop,-b.b2_maxLinearCorrection,0),p=this.m_lowerTranslation-l,q=!0):l>=this.m_upperTranslation&&(z=g.Clamp(l-this.m_upperTranslation+b.b2_linearSlop,0,b.b2_maxLinearCorrection),p=l-this.m_upperTranslation,q=!0)
}this.m_perp=g.MulMV(A,this.m_localYAxis1);
this.m_s1=(u+B)*this.m_perp.y-(f+F)*this.m_perp.x;
this.m_s2=D*this.m_perp.y-y*this.m_perp.x;
A=new j;
F=this.m_perp.x*u+this.m_perp.y*
f;
D=t-v-this.m_refAngle;
p=g.Max(p,g.Abs(F));
B=g.Abs(D);
q?(q=this.m_invMassA,y=this.m_invMassB,u=this.m_invIA,f=this.m_invIB,this.m_K.col1.x=q+y+u*this.m_s1*this.m_s1+f*this.m_s2*this.m_s2,this.m_K.col1.y=u*this.m_s1+f*this.m_s2,this.m_K.col1.z=u*this.m_s1*this.m_a1+f*this.m_s2*this.m_a2,this.m_K.col2.x=this.m_K.col1.y,this.m_K.col2.y=u+f,this.m_K.col2.z=u*this.m_a1+f*this.m_a2,this.m_K.col3.x=this.m_K.col1.z,this.m_K.col3.y=this.m_K.col2.z,this.m_K.col3.z=q+y+u*this.m_a1*this.m_a1+f*this.m_a2*this.m_a2,
this.m_K.Solve33(A,-F,-D,-z)):(q=this.m_invMassA,y=this.m_invMassB,u=this.m_invIA,f=this.m_invIB,z=u*this.m_s1+f*this.m_s2,l=u+f,this.m_K.col1.Set(q+y+u*this.m_s1*this.m_s1+f*this.m_s2*this.m_s2,z,0),this.m_K.col2.Set(z,l,0),z=this.m_K.Solve22(new e,-F,-D),A.x=z.x,A.y=z.y,A.z=0);
z=A.x*this.m_perp.x+A.z*this.m_axis.x;
q=A.x*this.m_perp.y+A.z*this.m_axis.y;
F=A.x*this.m_s1+A.y+A.z*this.m_a1;
A=A.x*this.m_s2+A.y+A.z*this.m_a2;
r.x-=this.m_invMassA*z;
r.y-=this.m_invMassA*q;
v-=this.m_invIA*F;
s.x+=this.m_invMassB*
z;
s.y+=this.m_invMassB*q;
t+=this.m_invIB*A;
d.m_sweep.a=v;
m.m_sweep.a=t;
d.SynchronizeTransform();
m.SynchronizeTransform();
return p<=b.b2_linearSlop&&B<=b.b2_angularSlop
};
Box2D.inherit(Q,Box2D.Dynamics.Joints.b2JointDef);
Q.prototype.__super=Box2D.Dynamics.Joints.b2JointDef.prototype;
Q.b2PrismaticJointDef=function(){
Box2D.Dynamics.Joints.b2JointDef.b2JointDef.apply(this,arguments);
this.localAnchorA=new e;
this.localAnchorB=new e;
this.localAxisA=new e
};
Q.prototype.b2PrismaticJointDef=function(){
this.__super.b2JointDef.call(this);

this.type=B.e_prismaticJoint;
this.localAxisA.Set(1,0);
this.referenceAngle=0;
this.enableLimit=!1;
this.upperTranslation=this.lowerTranslation=0;
this.enableMotor=!1;
this.motorSpeed=this.maxMotorForce=0
};
Q.prototype.Initialize=function(b,c,d,e){
this.bodyA=b;
this.bodyB=c;
this.localAnchorA=this.bodyA.GetLocalPoint(d);
this.localAnchorB=this.bodyB.GetLocalPoint(d);
this.localAxisA=this.bodyA.GetLocalVector(e);
this.referenceAngle=this.bodyB.GetAngle()-this.bodyA.GetAngle()
};
Box2D.inherit(D,Box2D.Dynamics.Joints.b2Joint);

D.prototype.__super=Box2D.Dynamics.Joints.b2Joint.prototype;
D.b2PulleyJoint=function(){
Box2D.Dynamics.Joints.b2Joint.b2Joint.apply(this,arguments);
this.m_groundAnchor1=new e;
this.m_groundAnchor2=new e;
this.m_localAnchor1=new e;
this.m_localAnchor2=new e;
this.m_u1=new e;
this.m_u2=new e
};
D.prototype.GetAnchorA=function(){
return this.m_bodyA.GetWorldPoint(this.m_localAnchor1)
};
D.prototype.GetAnchorB=function(){
return this.m_bodyB.GetWorldPoint(this.m_localAnchor2)
};
D.prototype.GetReactionForce=function(b){
void 0===
b&&(b=0);
return new e(b*this.m_impulse*this.m_u2.x,b*this.m_impulse*this.m_u2.y)
};
D.prototype.GetReactionTorque=function(){
return 0
};
D.prototype.GetGroundAnchorA=function(){
var b=this.m_ground.m_xf.position.Copy();
b.Add(this.m_groundAnchor1);
return b
};
D.prototype.GetGroundAnchorB=function(){
var b=this.m_ground.m_xf.position.Copy();
b.Add(this.m_groundAnchor2);
return b
};
D.prototype.GetLength1=function(){
var b=this.m_bodyA.GetWorldPoint(this.m_localAnchor1),c=b.x-(this.m_ground.m_xf.position.x+this.m_groundAnchor1.x),
b=b.y-(this.m_ground.m_xf.position.y+this.m_groundAnchor1.y);
return Math.sqrt(c*c+b*b)
};
D.prototype.GetLength2=function(){
var b=this.m_bodyB.GetWorldPoint(this.m_localAnchor2),c=b.x-(this.m_ground.m_xf.position.x+this.m_groundAnchor2.x),b=b.y-(this.m_ground.m_xf.position.y+this.m_groundAnchor2.y);
return Math.sqrt(c*c+b*b)
};
D.prototype.GetRatio=function(){
return this.m_ratio
};
D.prototype.b2PulleyJoint=function(b){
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
this.m_maxLength1=g.Min(b.maxLengthA,this.m_constant-this.m_ratio*D.b2_minPulleyLength);

this.m_maxLength2=g.Min(b.maxLengthB,(this.m_constant-D.b2_minPulleyLength)/this.m_ratio);
this.m_limitImpulse2=this.m_limitImpulse1=this.m_impulse=0
};
D.prototype.InitVelocityConstraints=function(c){
var d=this.m_bodyA,e=this.m_bodyB,g;
g=d.m_xf.R;
var j=this.m_localAnchor1.x-d.m_sweep.localCenter.x,m=this.m_localAnchor1.y-d.m_sweep.localCenter.y,r=g.col1.x*j+g.col2.x*m,m=g.col1.y*j+g.col2.y*m,j=r;
g=e.m_xf.R;
var f=this.m_localAnchor2.x-e.m_sweep.localCenter.x,q=this.m_localAnchor2.y-e.m_sweep.localCenter.y,
r=g.col1.x*f+g.col2.x*q,q=g.col1.y*f+g.col2.y*q,f=r;
g=e.m_sweep.c.x+f;
var r=e.m_sweep.c.y+q,s=this.m_ground.m_xf.position.x+this.m_groundAnchor2.x,p=this.m_ground.m_xf.position.y+this.m_groundAnchor2.y;
this.m_u1.Set(d.m_sweep.c.x+j-(this.m_ground.m_xf.position.x+this.m_groundAnchor1.x),d.m_sweep.c.y+m-(this.m_ground.m_xf.position.y+this.m_groundAnchor1.y));
this.m_u2.Set(g-s,r-p);
g=this.m_u1.Length();
r=this.m_u2.Length();
g>b.b2_linearSlop?this.m_u1.Multiply(1/g):this.m_u1.SetZero();
r>b.b2_linearSlop?
this.m_u2.Multiply(1/r):this.m_u2.SetZero();
0<this.m_constant-g-this.m_ratio*r?(this.m_state=B.e_inactiveLimit,this.m_impulse=0):this.m_state=B.e_atUpperLimit;
g<this.m_maxLength1?(this.m_limitState1=B.e_inactiveLimit,this.m_limitImpulse1=0):this.m_limitState1=B.e_atUpperLimit;
r<this.m_maxLength2?(this.m_limitState2=B.e_inactiveLimit,this.m_limitImpulse2=0):this.m_limitState2=B.e_atUpperLimit;
g=j*this.m_u1.y-m*this.m_u1.x;
r=f*this.m_u2.y-q*this.m_u2.x;
this.m_limitMass1=d.m_invMass+d.m_invI*g*g;
this.m_limitMass2=
e.m_invMass+e.m_invI*r*r;
this.m_pulleyMass=this.m_limitMass1+this.m_ratio*this.m_ratio*this.m_limitMass2;
this.m_limitMass1=1/this.m_limitMass1;
this.m_limitMass2=1/this.m_limitMass2;
this.m_pulleyMass=1/this.m_pulleyMass;
c.warmStarting?(this.m_impulse*=c.dtRatio,this.m_limitImpulse1*=c.dtRatio,this.m_limitImpulse2*=c.dtRatio,c=(-this.m_impulse-this.m_limitImpulse1)*this.m_u1.x,g=(-this.m_impulse-this.m_limitImpulse1)*this.m_u1.y,r=(-this.m_ratio*this.m_impulse-this.m_limitImpulse2)*this.m_u2.x,s=(-this.m_ratio*
this.m_impulse-this.m_limitImpulse2)*this.m_u2.y,d.m_linearVelocity.x+=d.m_invMass*c,d.m_linearVelocity.y+=d.m_invMass*g,d.m_angularVelocity+=d.m_invI*(j*g-m*c),e.m_linearVelocity.x+=e.m_invMass*r,e.m_linearVelocity.y+=e.m_invMass*s,e.m_angularVelocity+=e.m_invI*(f*s-q*r)):this.m_limitImpulse2=this.m_limitImpulse1=this.m_impulse=0
};
D.prototype.SolveVelocityConstraints=function(){
var b=this.m_bodyA,c=this.m_bodyB,d;
d=b.m_xf.R;
var e=this.m_localAnchor1.x-b.m_sweep.localCenter.x,j=this.m_localAnchor1.y-
b.m_sweep.localCenter.y,m=d.col1.x*e+d.col2.x*j,j=d.col1.y*e+d.col2.y*j,e=m;
d=c.m_xf.R;
var r=this.m_localAnchor2.x-c.m_sweep.localCenter.x,f=this.m_localAnchor2.y-c.m_sweep.localCenter.y,m=d.col1.x*r+d.col2.x*f,f=d.col1.y*r+d.col2.y*f,r=m,q=0,s=0;
this.m_state==B.e_atUpperLimit&&(d=b.m_linearVelocity.x+-b.m_angularVelocity*j,m=b.m_linearVelocity.y+b.m_angularVelocity*e,q=c.m_linearVelocity.x+-c.m_angularVelocity*f,s=c.m_linearVelocity.y+c.m_angularVelocity*r,d=-(this.m_u1.x*d+this.m_u1.y*m)-this.m_ratio*
(this.m_u2.x*q+this.m_u2.y*s),s=this.m_pulleyMass*-d,d=this.m_impulse,this.m_impulse=g.Max(0,this.m_impulse+s),s=this.m_impulse-d,d=-s*this.m_u1.x,m=-s*this.m_u1.y,q=-this.m_ratio*s*this.m_u2.x,s=-this.m_ratio*s*this.m_u2.y,b.m_linearVelocity.x+=b.m_invMass*d,b.m_linearVelocity.y+=b.m_invMass*m,b.m_angularVelocity+=b.m_invI*(e*m-j*d),c.m_linearVelocity.x+=c.m_invMass*q,c.m_linearVelocity.y+=c.m_invMass*s,c.m_angularVelocity+=c.m_invI*(r*s-f*q));
this.m_limitState1==B.e_atUpperLimit&&(d=b.m_linearVelocity.x+
-b.m_angularVelocity*j,m=b.m_linearVelocity.y+b.m_angularVelocity*e,d=-(this.m_u1.x*d+this.m_u1.y*m),s=-this.m_limitMass1*d,d=this.m_limitImpulse1,this.m_limitImpulse1=g.Max(0,this.m_limitImpulse1+s),s=this.m_limitImpulse1-d,d=-s*this.m_u1.x,m=-s*this.m_u1.y,b.m_linearVelocity.x+=b.m_invMass*d,b.m_linearVelocity.y+=b.m_invMass*m,b.m_angularVelocity+=b.m_invI*(e*m-j*d));
this.m_limitState2==B.e_atUpperLimit&&(q=c.m_linearVelocity.x+-c.m_angularVelocity*f,s=c.m_linearVelocity.y+c.m_angularVelocity*r,
d=-(this.m_u2.x*q+this.m_u2.y*s),s=-this.m_limitMass2*d,d=this.m_limitImpulse2,this.m_limitImpulse2=g.Max(0,this.m_limitImpulse2+s),s=this.m_limitImpulse2-d,q=-s*this.m_u2.x,s=-s*this.m_u2.y,c.m_linearVelocity.x+=c.m_invMass*q,c.m_linearVelocity.y+=c.m_invMass*s,c.m_angularVelocity+=c.m_invI*(r*s-f*q))
};
D.prototype.SolvePositionConstraints=function(){
var c=this.m_bodyA,d=this.m_bodyB,e,j=this.m_ground.m_xf.position.x+this.m_groundAnchor1.x,m=this.m_ground.m_xf.position.y+this.m_groundAnchor1.y,r=
this.m_ground.m_xf.position.x+this.m_groundAnchor2.x,s=this.m_ground.m_xf.position.y+this.m_groundAnchor2.y,f=0,q=0,t=0,p=0,u=0,A=0,y=0,z=0;
this.m_state==B.e_atUpperLimit&&(e=c.m_xf.R,f=this.m_localAnchor1.x-c.m_sweep.localCenter.x,q=this.m_localAnchor1.y-c.m_sweep.localCenter.y,u=e.col1.x*f+e.col2.x*q,q=e.col1.y*f+e.col2.y*q,f=u,e=d.m_xf.R,t=this.m_localAnchor2.x-d.m_sweep.localCenter.x,p=this.m_localAnchor2.y-d.m_sweep.localCenter.y,u=e.col1.x*t+e.col2.x*p,p=e.col1.y*t+e.col2.y*p,t=u,e=c.m_sweep.c.x+
f,u=c.m_sweep.c.y+q,A=d.m_sweep.c.x+t,y=d.m_sweep.c.y+p,this.m_u1.Set(e-j,u-m),this.m_u2.Set(A-r,y-s),e=this.m_u1.Length(),u=this.m_u2.Length(),e>b.b2_linearSlop?this.m_u1.Multiply(1/e):this.m_u1.SetZero(),u>b.b2_linearSlop?this.m_u2.Multiply(1/u):this.m_u2.SetZero(),e=this.m_constant-e-this.m_ratio*u,z=g.Max(z,-e),e=g.Clamp(e+b.b2_linearSlop,-b.b2_maxLinearCorrection,0),y=-this.m_pulleyMass*e,e=-y*this.m_u1.x,u=-y*this.m_u1.y,A=-this.m_ratio*y*this.m_u2.x,y=-this.m_ratio*y*this.m_u2.y,c.m_sweep.c.x+=
c.m_invMass*e,c.m_sweep.c.y+=c.m_invMass*u,c.m_sweep.a+=c.m_invI*(f*u-q*e),d.m_sweep.c.x+=d.m_invMass*A,d.m_sweep.c.y+=d.m_invMass*y,d.m_sweep.a+=d.m_invI*(t*y-p*A),c.SynchronizeTransform(),d.SynchronizeTransform());
this.m_limitState1==B.e_atUpperLimit&&(e=c.m_xf.R,f=this.m_localAnchor1.x-c.m_sweep.localCenter.x,q=this.m_localAnchor1.y-c.m_sweep.localCenter.y,u=e.col1.x*f+e.col2.x*q,q=e.col1.y*f+e.col2.y*q,f=u,e=c.m_sweep.c.x+f,u=c.m_sweep.c.y+q,this.m_u1.Set(e-j,u-m),e=this.m_u1.Length(),e>b.b2_linearSlop?
(this.m_u1.x*=1/e,this.m_u1.y*=1/e):this.m_u1.SetZero(),e=this.m_maxLength1-e,z=g.Max(z,-e),e=g.Clamp(e+b.b2_linearSlop,-b.b2_maxLinearCorrection,0),y=-this.m_limitMass1*e,e=-y*this.m_u1.x,u=-y*this.m_u1.y,c.m_sweep.c.x+=c.m_invMass*e,c.m_sweep.c.y+=c.m_invMass*u,c.m_sweep.a+=c.m_invI*(f*u-q*e),c.SynchronizeTransform());
this.m_limitState2==B.e_atUpperLimit&&(e=d.m_xf.R,t=this.m_localAnchor2.x-d.m_sweep.localCenter.x,p=this.m_localAnchor2.y-d.m_sweep.localCenter.y,u=e.col1.x*t+e.col2.x*p,p=e.col1.y*
t+e.col2.y*p,t=u,A=d.m_sweep.c.x+t,y=d.m_sweep.c.y+p,this.m_u2.Set(A-r,y-s),u=this.m_u2.Length(),u>b.b2_linearSlop?(this.m_u2.x*=1/u,this.m_u2.y*=1/u):this.m_u2.SetZero(),e=this.m_maxLength2-u,z=g.Max(z,-e),e=g.Clamp(e+b.b2_linearSlop,-b.b2_maxLinearCorrection,0),y=-this.m_limitMass2*e,A=-y*this.m_u2.x,y=-y*this.m_u2.y,d.m_sweep.c.x+=d.m_invMass*A,d.m_sweep.c.y+=d.m_invMass*y,d.m_sweep.a+=d.m_invI*(t*y-p*A),d.SynchronizeTransform());
return z<b.b2_linearSlop
};
Box2D.postDefs.push(function(){
Box2D.Dynamics.Joints.b2PulleyJoint.b2_minPulleyLength=
2
});
Box2D.inherit(T,Box2D.Dynamics.Joints.b2JointDef);
T.prototype.__super=Box2D.Dynamics.Joints.b2JointDef.prototype;
T.b2PulleyJointDef=function(){
Box2D.Dynamics.Joints.b2JointDef.b2JointDef.apply(this,arguments);
this.groundAnchorA=new e;
this.groundAnchorB=new e;
this.localAnchorA=new e;
this.localAnchorB=new e
};
T.prototype.b2PulleyJointDef=function(){
this.__super.b2JointDef.call(this);
this.type=B.e_pulleyJoint;
this.groundAnchorA.Set(-1,1);
this.groundAnchorB.Set(1,1);
this.localAnchorA.Set(-1,0);
this.localAnchorB.Set(1,
0);
this.maxLengthB=this.lengthB=this.maxLengthA=this.lengthA=0;
this.ratio=1;
this.collideConnected=!0
};
T.prototype.Initialize=function(b,c,d,e,g,j,m){
void 0===m&&(m=0);
this.bodyA=b;
this.bodyB=c;
this.groundAnchorA.SetV(d);
this.groundAnchorB.SetV(e);
this.localAnchorA=this.bodyA.GetLocalPoint(g);
this.localAnchorB=this.bodyB.GetLocalPoint(j);
b=g.x-d.x;
d=g.y-d.y;
this.lengthA=Math.sqrt(b*b+d*d);
d=j.x-e.x;
e=j.y-e.y;
this.lengthB=Math.sqrt(d*d+e*e);
this.ratio=m;
m=this.lengthA+this.ratio*this.lengthB;
this.maxLengthA=
m-this.ratio*D.b2_minPulleyLength;
this.maxLengthB=(m-D.b2_minPulleyLength)/this.ratio
};
Box2D.inherit(N,Box2D.Dynamics.Joints.b2Joint);
N.prototype.__super=Box2D.Dynamics.Joints.b2Joint.prototype;
N.b2RevoluteJoint=function(){
Box2D.Dynamics.Joints.b2Joint.b2Joint.apply(this,arguments);
this.K=new c;
this.K1=new c;
this.K2=new c;
this.K3=new c;
this.impulse3=new j;
this.impulse2=new e;
this.reduced=new e;
this.m_localAnchor1=new e;
this.m_localAnchor2=new e;
this.m_impulse=new j;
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
return new e(b*this.m_impulse.x,b*this.m_impulse.y)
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
this.m_limitState=B.e_inactiveLimit
};
N.prototype.InitVelocityConstraints=function(c){
var d=this.m_bodyA,e=this.m_bodyB,j,m=0;
j=d.m_xf.R;
var r=this.m_localAnchor1.x-d.m_sweep.localCenter.x,
s=this.m_localAnchor1.y-d.m_sweep.localCenter.y,m=j.col1.x*r+j.col2.x*s,s=j.col1.y*r+j.col2.y*s,r=m;
j=e.m_xf.R;
var f=this.m_localAnchor2.x-e.m_sweep.localCenter.x,q=this.m_localAnchor2.y-e.m_sweep.localCenter.y,m=j.col1.x*f+j.col2.x*q,q=j.col1.y*f+j.col2.y*q,f=m;
j=d.m_invMass;
var m=e.m_invMass,t=d.m_invI,p=e.m_invI;
this.m_mass.col1.x=j+m+s*s*t+q*q*p;
this.m_mass.col2.x=-s*r*t-q*f*p;
this.m_mass.col3.x=-s*t-q*p;
this.m_mass.col1.y=this.m_mass.col2.x;
this.m_mass.col2.y=j+m+r*r*t+f*f*p;
this.m_mass.col3.y=
r*t+f*p;
this.m_mass.col1.z=this.m_mass.col3.x;
this.m_mass.col2.z=this.m_mass.col3.y;
this.m_mass.col3.z=t+p;
this.m_motorMass=1/(t+p);
!1==this.m_enableMotor&&(this.m_motorImpulse=0);
if(this.m_enableLimit){
var u=e.m_sweep.a-d.m_sweep.a-this.m_referenceAngle;
g.Abs(this.m_upperAngle-this.m_lowerAngle)<2*b.b2_angularSlop?this.m_limitState=B.e_equalLimits:u<=this.m_lowerAngle?(this.m_limitState!=B.e_atLowerLimit&&(this.m_impulse.z=0),this.m_limitState=B.e_atLowerLimit):u>=this.m_upperAngle?(this.m_limitState!=
B.e_atUpperLimit&&(this.m_impulse.z=0),this.m_limitState=B.e_atUpperLimit):(this.m_limitState=B.e_inactiveLimit,this.m_impulse.z=0)
}else this.m_limitState=B.e_inactiveLimit;
c.warmStarting?(this.m_impulse.x*=c.dtRatio,this.m_impulse.y*=c.dtRatio,this.m_motorImpulse*=c.dtRatio,c=this.m_impulse.x,u=this.m_impulse.y,d.m_linearVelocity.x-=j*c,d.m_linearVelocity.y-=j*u,d.m_angularVelocity-=t*(r*u-s*c+this.m_motorImpulse+this.m_impulse.z),e.m_linearVelocity.x+=m*c,e.m_linearVelocity.y+=m*u,e.m_angularVelocity+=
p*(f*u-q*c+this.m_motorImpulse+this.m_impulse.z)):(this.m_impulse.SetZero(),this.m_motorImpulse=0)
};
N.prototype.SolveVelocityConstraints=function(b){
var c=this.m_bodyA,d=this.m_bodyB,e=0,j=0,m=0,r=0,f=0,q=c.m_linearVelocity,s=c.m_angularVelocity,p=d.m_linearVelocity,t=d.m_angularVelocity,u=c.m_invMass,y=d.m_invMass,A=c.m_invI,z=d.m_invI;
this.m_enableMotor&&this.m_limitState!=B.e_equalLimits&&(j=this.m_motorMass*-(t-s-this.m_motorSpeed),m=this.m_motorImpulse,r=b.dt*this.m_maxMotorTorque,this.m_motorImpulse=
g.Clamp(this.m_motorImpulse+j,-r,r),j=this.m_motorImpulse-m,s-=A*j,t+=z*j);
if(this.m_enableLimit&&this.m_limitState!=B.e_inactiveLimit){
b=c.m_xf.R;
j=this.m_localAnchor1.x-c.m_sweep.localCenter.x;
m=this.m_localAnchor1.y-c.m_sweep.localCenter.y;
e=b.col1.x*j+b.col2.x*m;
m=b.col1.y*j+b.col2.y*m;
j=e;
b=d.m_xf.R;
r=this.m_localAnchor2.x-d.m_sweep.localCenter.x;
f=this.m_localAnchor2.y-d.m_sweep.localCenter.y;
e=b.col1.x*r+b.col2.x*f;
f=b.col1.y*r+b.col2.y*f;
r=e;
b=p.x+-t*f-q.x- -s*m;
var l=p.y+t*r-q.y-s*j;
this.m_mass.Solve33(this.impulse3,
-b,-l,-(t-s));
this.m_limitState==B.e_equalLimits?this.m_impulse.Add(this.impulse3):this.m_limitState==B.e_atLowerLimit?(e=this.m_impulse.z+this.impulse3.z,0>e&&(this.m_mass.Solve22(this.reduced,-b,-l),this.impulse3.x=this.reduced.x,this.impulse3.y=this.reduced.y,this.impulse3.z=-this.m_impulse.z,this.m_impulse.x+=this.reduced.x,this.m_impulse.y+=this.reduced.y,this.m_impulse.z=0)):this.m_limitState==B.e_atUpperLimit&&(e=this.m_impulse.z+this.impulse3.z,0<e&&(this.m_mass.Solve22(this.reduced,-b,-l),
this.impulse3.x=this.reduced.x,this.impulse3.y=this.reduced.y,this.impulse3.z=-this.m_impulse.z,this.m_impulse.x+=this.reduced.x,this.m_impulse.y+=this.reduced.y,this.m_impulse.z=0));
q.x-=u*this.impulse3.x;
q.y-=u*this.impulse3.y;
s-=A*(j*this.impulse3.y-m*this.impulse3.x+this.impulse3.z);
p.x+=y*this.impulse3.x;
p.y+=y*this.impulse3.y;
t+=z*(r*this.impulse3.y-f*this.impulse3.x+this.impulse3.z)
}else b=c.m_xf.R,j=this.m_localAnchor1.x-c.m_sweep.localCenter.x,m=this.m_localAnchor1.y-c.m_sweep.localCenter.y,
e=b.col1.x*j+b.col2.x*m,m=b.col1.y*j+b.col2.y*m,j=e,b=d.m_xf.R,r=this.m_localAnchor2.x-d.m_sweep.localCenter.x,f=this.m_localAnchor2.y-d.m_sweep.localCenter.y,e=b.col1.x*r+b.col2.x*f,f=b.col1.y*r+b.col2.y*f,r=e,this.m_mass.Solve22(this.impulse2,-(p.x+-t*f-q.x- -s*m),-(p.y+t*r-q.y-s*j)),this.m_impulse.x+=this.impulse2.x,this.m_impulse.y+=this.impulse2.y,q.x-=u*this.impulse2.x,q.y-=u*this.impulse2.y,s-=A*(j*this.impulse2.y-m*this.impulse2.x),p.x+=y*this.impulse2.x,p.y+=y*this.impulse2.y,t+=z*(r*this.impulse2.y-
f*this.impulse2.x);
c.m_linearVelocity.SetV(q);
c.m_angularVelocity=s;
d.m_linearVelocity.SetV(p);
d.m_angularVelocity=t
};
N.prototype.SolvePositionConstraints=function(){
var c=0,d,e=this.m_bodyA,j=this.m_bodyB,m=0,r=0,s=0,f=0;
if(this.m_enableLimit&&this.m_limitState!=B.e_inactiveLimit){
var c=j.m_sweep.a-e.m_sweep.a-this.m_referenceAngle,q=0;
this.m_limitState==B.e_equalLimits?(c=g.Clamp(c-this.m_lowerAngle,-b.b2_maxAngularCorrection,b.b2_maxAngularCorrection),q=-this.m_motorMass*c,m=g.Abs(c)):this.m_limitState==
B.e_atLowerLimit?(c-=this.m_lowerAngle,m=-c,c=g.Clamp(c+b.b2_angularSlop,-b.b2_maxAngularCorrection,0),q=-this.m_motorMass*c):this.m_limitState==B.e_atUpperLimit&&(m=c-=this.m_upperAngle,c=g.Clamp(c-b.b2_angularSlop,0,b.b2_maxAngularCorrection),q=-this.m_motorMass*c);
e.m_sweep.a-=e.m_invI*q;
j.m_sweep.a+=j.m_invI*q;
e.SynchronizeTransform();
j.SynchronizeTransform()
}d=e.m_xf.R;
q=this.m_localAnchor1.x-e.m_sweep.localCenter.x;
c=this.m_localAnchor1.y-e.m_sweep.localCenter.y;
r=d.col1.x*q+d.col2.x*c;
c=d.col1.y*
q+d.col2.y*c;
q=r;
d=j.m_xf.R;
var t=this.m_localAnchor2.x-j.m_sweep.localCenter.x,p=this.m_localAnchor2.y-j.m_sweep.localCenter.y,r=d.col1.x*t+d.col2.x*p,p=d.col1.y*t+d.col2.y*p,t=r,s=j.m_sweep.c.x+t-e.m_sweep.c.x-q,f=j.m_sweep.c.y+p-e.m_sweep.c.y-c,u=s*s+f*f;
d=Math.sqrt(u);
var r=e.m_invMass,y=j.m_invMass,A=e.m_invI,z=j.m_invI,D=10*b.b2_linearSlop;
u>D*D&&(u=1/(r+y),s=u*-s,f=u*-f,e.m_sweep.c.x-=0.5*r*s,e.m_sweep.c.y-=0.5*r*f,j.m_sweep.c.x+=0.5*y*s,j.m_sweep.c.y+=0.5*y*f,s=j.m_sweep.c.x+t-e.m_sweep.c.x-
q,f=j.m_sweep.c.y+p-e.m_sweep.c.y-c);
this.K1.col1.x=r+y;
this.K1.col2.x=0;
this.K1.col1.y=0;
this.K1.col2.y=r+y;
this.K2.col1.x=A*c*c;
this.K2.col2.x=-A*q*c;
this.K2.col1.y=-A*q*c;
this.K2.col2.y=A*q*q;
this.K3.col1.x=z*p*p;
this.K3.col2.x=-z*t*p;
this.K3.col1.y=-z*t*p;
this.K3.col2.y=z*t*t;
this.K.SetM(this.K1);
this.K.AddM(this.K2);
this.K.AddM(this.K3);
this.K.Solve(N.tImpulse,-s,-f);
s=N.tImpulse.x;
f=N.tImpulse.y;
e.m_sweep.c.x-=e.m_invMass*s;
e.m_sweep.c.y-=e.m_invMass*f;
e.m_sweep.a-=e.m_invI*(q*f-c*s);
j.m_sweep.c.x+=
j.m_invMass*s;
j.m_sweep.c.y+=j.m_invMass*f;
j.m_sweep.a+=j.m_invI*(t*f-p*s);
e.SynchronizeTransform();
j.SynchronizeTransform();
return d<=b.b2_linearSlop&&m<=b.b2_angularSlop
};
Box2D.postDefs.push(function(){
Box2D.Dynamics.Joints.b2RevoluteJoint.tImpulse=new e
});
Box2D.inherit(O,Box2D.Dynamics.Joints.b2JointDef);
O.prototype.__super=Box2D.Dynamics.Joints.b2JointDef.prototype;
O.b2RevoluteJointDef=function(){
Box2D.Dynamics.Joints.b2JointDef.b2JointDef.apply(this,arguments);
this.localAnchorA=new e;
this.localAnchorB=
new e
};
O.prototype.b2RevoluteJointDef=function(){
this.__super.b2JointDef.call(this);
this.type=B.e_revoluteJoint;
this.localAnchorA.Set(0,0);
this.localAnchorB.Set(0,0);
this.motorSpeed=this.maxMotorTorque=this.upperAngle=this.lowerAngle=this.referenceAngle=0;
this.enableMotor=this.enableLimit=!1
};
O.prototype.Initialize=function(b,c,d){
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
this.m_localAnchorA=new e;
this.m_localAnchorB=new e;
this.m_impulse=new j;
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
return new e(b*this.m_impulse.x,b*this.m_impulse.y)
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
var c,d=0,e=this.m_bodyA,g=this.m_bodyB;
c=e.m_xf.R;
var j=this.m_localAnchorA.x-
e.m_sweep.localCenter.x,m=this.m_localAnchorA.y-e.m_sweep.localCenter.y,d=c.col1.x*j+c.col2.x*m,m=c.col1.y*j+c.col2.y*m,j=d;
c=g.m_xf.R;
var f=this.m_localAnchorB.x-g.m_sweep.localCenter.x,q=this.m_localAnchorB.y-g.m_sweep.localCenter.y,d=c.col1.x*f+c.col2.x*q,q=c.col1.y*f+c.col2.y*q,f=d;
c=e.m_invMass;
var d=g.m_invMass,r=e.m_invI,p=g.m_invI;
this.m_mass.col1.x=c+d+m*m*r+q*q*p;
this.m_mass.col2.x=-m*j*r-q*f*p;
this.m_mass.col3.x=-m*r-q*p;
this.m_mass.col1.y=this.m_mass.col2.x;
this.m_mass.col2.y=c+d+j*j*
r+f*f*p;
this.m_mass.col3.y=j*r+f*p;
this.m_mass.col1.z=this.m_mass.col3.x;
this.m_mass.col2.z=this.m_mass.col3.y;
this.m_mass.col3.z=r+p;
b.warmStarting?(this.m_impulse.x*=b.dtRatio,this.m_impulse.y*=b.dtRatio,this.m_impulse.z*=b.dtRatio,e.m_linearVelocity.x-=c*this.m_impulse.x,e.m_linearVelocity.y-=c*this.m_impulse.y,e.m_angularVelocity-=r*(j*this.m_impulse.y-m*this.m_impulse.x+this.m_impulse.z),g.m_linearVelocity.x+=d*this.m_impulse.x,g.m_linearVelocity.y+=d*this.m_impulse.y,g.m_angularVelocity+=p*
(f*this.m_impulse.y-q*this.m_impulse.x+this.m_impulse.z)):this.m_impulse.SetZero()
};
X.prototype.SolveVelocityConstraints=function(){
var b,c=0,d=this.m_bodyA,e=this.m_bodyB,g=d.m_linearVelocity,m=d.m_angularVelocity,r=e.m_linearVelocity,f=e.m_angularVelocity,q=d.m_invMass,s=e.m_invMass,p=d.m_invI,t=e.m_invI;
b=d.m_xf.R;
var u=this.m_localAnchorA.x-d.m_sweep.localCenter.x,y=this.m_localAnchorA.y-d.m_sweep.localCenter.y,c=b.col1.x*u+b.col2.x*y,y=b.col1.y*u+b.col2.y*y,u=c;
b=e.m_xf.R;
var A=this.m_localAnchorB.x-
e.m_sweep.localCenter.x,z=this.m_localAnchorB.y-e.m_sweep.localCenter.y,c=b.col1.x*A+b.col2.x*z,z=b.col1.y*A+b.col2.y*z,A=c;
b=r.x-f*z-g.x+m*y;
var c=r.y+f*A-g.y-m*u,l=f-m,B=new j;
this.m_mass.Solve33(B,-b,-c,-l);
this.m_impulse.Add(B);
g.x-=q*B.x;
g.y-=q*B.y;
m-=p*(u*B.y-y*B.x+B.z);
r.x+=s*B.x;
r.y+=s*B.y;
f+=t*(A*B.y-z*B.x+B.z);
d.m_angularVelocity=m;
e.m_angularVelocity=f
};
X.prototype.SolvePositionConstraints=function(){
var c,d=0,e=this.m_bodyA,m=this.m_bodyB;
c=e.m_xf.R;
var r=this.m_localAnchorA.x-e.m_sweep.localCenter.x,
s=this.m_localAnchorA.y-e.m_sweep.localCenter.y,d=c.col1.x*r+c.col2.x*s,s=c.col1.y*r+c.col2.y*s,r=d;
c=m.m_xf.R;
var t=this.m_localAnchorB.x-m.m_sweep.localCenter.x,f=this.m_localAnchorB.y-m.m_sweep.localCenter.y,d=c.col1.x*t+c.col2.x*f,f=c.col1.y*t+c.col2.y*f,t=d;
c=e.m_invMass;
var d=m.m_invMass,q=e.m_invI,u=m.m_invI,p=m.m_sweep.c.x+t-e.m_sweep.c.x-r,y=m.m_sweep.c.y+f-e.m_sweep.c.y-s,A=m.m_sweep.a-e.m_sweep.a-this.m_referenceAngle,z=10*b.b2_linearSlop,B=Math.sqrt(p*p+y*y),D=g.Abs(A);
B>z&&(q*=1,u*=1);

this.m_mass.col1.x=c+d+s*s*q+f*f*u;
this.m_mass.col2.x=-s*r*q-f*t*u;
this.m_mass.col3.x=-s*q-f*u;
this.m_mass.col1.y=this.m_mass.col2.x;
this.m_mass.col2.y=c+d+r*r*q+t*t*u;
this.m_mass.col3.y=r*q+t*u;
this.m_mass.col1.z=this.m_mass.col3.x;
this.m_mass.col2.z=this.m_mass.col3.y;
this.m_mass.col3.z=q+u;
z=new j;
this.m_mass.Solve33(z,-p,-y,-A);
e.m_sweep.c.x-=c*z.x;
e.m_sweep.c.y-=c*z.y;
e.m_sweep.a-=q*(r*z.y-s*z.x+z.z);
m.m_sweep.c.x+=d*z.x;
m.m_sweep.c.y+=d*z.y;
m.m_sweep.a+=u*(t*z.y-f*z.x+z.z);
e.SynchronizeTransform();

m.SynchronizeTransform();
return B<=b.b2_linearSlop&&D<=b.b2_angularSlop
};
Box2D.inherit(U,Box2D.Dynamics.Joints.b2JointDef);
U.prototype.__super=Box2D.Dynamics.Joints.b2JointDef.prototype;
U.b2WeldJointDef=function(){
Box2D.Dynamics.Joints.b2JointDef.b2JointDef.apply(this,arguments);
this.localAnchorA=new e;
this.localAnchorB=new e
};
U.prototype.b2WeldJointDef=function(){
this.__super.b2JointDef.call(this);
this.type=B.e_weldJoint;
this.referenceAngle=0
};
U.prototype.Initialize=function(b,c,d){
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

b.prototype.DrawPolygon=function(b,d,g){
if(d){
var e=this.m_ctx,j=this.m_drawScale;
e.beginPath();
e.strokeStyle=this._color(g.color,this.m_alpha);
e.moveTo(b[0].x*j,b[0].y*j);
for(g=1;
g<d;
g++)e.lineTo(b[g].x*j,b[g].y*j);
e.lineTo(b[0].x*j,b[0].y*j);
e.closePath();
e.stroke()
}
};
b.prototype.DrawSolidPolygon=function(b,d,g){
if(d){
var e=this.m_ctx,j=this.m_drawScale;
e.beginPath();
e.strokeStyle=this._color(g.color,this.m_alpha);
e.fillStyle=this._color(g.color,this.m_fillAlpha);
e.moveTo(b[0].x*j,b[0].y*j);
for(g=
1;
g<d;
g++)e.lineTo(b[g].x*j,b[g].y*j);
e.lineTo(b[0].x*j,b[0].y*j);
e.closePath();
e.fill();
e.stroke()
}
};
b.prototype.DrawCircle=function(b,d,g){
if(d){
var e=this.m_ctx,j=this.m_drawScale;
e.beginPath();
e.strokeStyle=this._color(g.color,this.m_alpha);
e.arc(b.x*j,b.y*j,d*j,0,2*Math.PI,!0);
e.closePath();
e.stroke()
}
};
b.prototype.DrawSolidCircle=function(b,d,g,e){
if(d){
var j=this.m_ctx,r=this.m_drawScale,m=b.x*r,s=b.y*r;
j.moveTo(0,0);
j.beginPath();
j.strokeStyle=this._color(e.color,this.m_alpha);
j.fillStyle=
this._color(e.color,this.m_fillAlpha);
j.arc(m,s,d*r,0,2*Math.PI,!0);
j.moveTo(m,s);
j.lineTo((b.x+g.x*d)*r,(b.y+g.y*d)*r);
j.closePath();
j.fill();
j.stroke()
}
};
b.prototype.DrawSegment=function(b,d,g){
var e=this.m_ctx,j=this.m_drawScale;
e.strokeStyle=this._color(g.color,this.m_alpha);
e.beginPath();
e.moveTo(b.x*j,b.y*j);
e.lineTo(d.x*j,d.y*j);
e.closePath();
e.stroke()
};
b.prototype.DrawTransform=function(b){
var d=this.m_ctx,g=this.m_drawScale;
d.beginPath();
d.strokeStyle=this._color(16711680,this.m_alpha);

d.moveTo(b.position.x*g,b.position.y*g);
d.lineTo((b.position.x+this.m_xformScale*b.R.col1.x)*g,(b.position.y+this.m_xformScale*b.R.col1.y)*g);
d.strokeStyle=this._color(65280,this.m_alpha);
d.moveTo(b.position.x*g,b.position.y*g);
d.lineTo((b.position.x+this.m_xformScale*b.R.col2.x)*g,(b.position.y+this.m_xformScale*b.R.col2.y)*g);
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

ig.module("plugins.box2d.separator").requires("plugins.box2d.lib").defines(function(){
(function(){
var b=Box2D.Collision.Shapes.b2PolygonShape,c=Box2D.Common.Math.b2Vec2,d=function(b,c,d,g,s,y){
var z;
if(z=(d+0.1>=b&&b>=s-0.1||d-0.1<=b&&b<=s+0.1)&&(g+0.1>=c&&c>=y-0.1||g-0.1<=c&&c<=y+0.1))0.1<s-d||0.1<d-s?(b=(y-g)/(s-d)*(b-d)+g,z=0.1>(b>c?b-c:c-b)):z=0.1>b-d||0.1>d-b;
return z
},g=function(){
throw Error("A problem has occurred. Use the Validate() method to see where the problem is.");

};
this.Box2DSeparator=
{
separate:function(e,j,r,m){
m=null!=m?m:30;
var s,y=r.length,z,u,A=[];
for(s=0;
s<y;
s++)A.push(new c(r[s].x*m,r[s].y*m));
var B,J,F,t,G,K,S,L,Q,D,T,N,O,X,U=[];
r=[];
for(r.push(A);
r.length;
){
s=r[0];
y=s.length;
X=!0;
for(B=0;
B<y;
B++)if(A=B,S=B<y-1?B+1:B+1-y,F=B<y-2?B+2:B+2-y,L=s[A],Q=s[S],F=s[F],F=L.x*Q.y+Q.x*F.y+F.x*L.y-L.y*Q.x-Q.y*F.x-F.y*L.x,0>F){
X=!1;
K=Number.MAX_VALUE;
for(J=0;
J<y;
J++)if(J!=A&&J!=S){
B=J;
F=J<y-1?J+1:0;
D=s[B];
T=s[F];
t=L.x;
G=L.y;
var n=Q.x,x=Q.y;
N=D.x;
D=D.y;
var E=T.x;
T=T.y;
var v=n-t,M=x-G,
I=E-N,H=T-D,f=void 0,f=(I*(D-G)-H*(N-t))/(M*I-v*H),v=t+f*v,M=G+f*M;
t=d(n,x,t,G,v,M);
N=d(v,M,N,D,E,T);
if(N=t&&N?new c(v,M):null)t=Q.x-N.x,G=Q.y-N.y,t=t*t+G*G,t<K&&(u=B,z=F,O=N,K=t)
}K==Number.MAX_VALUE&&g();
J=[];
K=[];
B=u;
F=z;
D=s[B];
T=s[F];
0.1>(T.x>=O.x?T.x-O.x:O.x-T.x)&&0.1>(T.y>=O.y?T.y-O.y:O.y-T.y)||J.push(O);
0.1>(D.x>=O.x?D.x-O.x:O.x-D.x)&&0.1>(D.y>=O.y?D.y-O.y:O.y-D.y)||K.push(O);
u=-1;
for(z=A;
){
if(z!=F)J.push(s[z]);
else{
(0>u||u>=y)&&g();
d(T.x,T.y,s[u].x,s[u].y,L.x,L.y)||J.push(s[z]);
break
}u=z;

0>z-1?z=y-1:z--
}J=J.reverse();
u=-1;
for(z=S;
){
if(z!=B)K.push(s[z]);
else{
(0>u||u>=y)&&g();
z==B&&!d(D.x,D.y,s[u].x,s[u].y,Q.x,Q.y)&&K.push(s[z]);
break
}u=z;
z+1>y-1?z=0:z++
}r.push(J,K);
r.shift();
break
}X&&U.push(r.shift())
}y=U.length;
for(s=0;
s<y;
s++){
r=[];
A=U[s];
u=A.length;
for(z=0;
z<u;
z++)r.push(new c(A[z].x/m,A[z].y/m));
z=new b;
z.SetAsVector(r);
j.shape=z;
e.CreateFixture(j)
}
},validate:function(b){
var g,r=b.length,m,s,y,z,u,A=0,B,J=!1;
for(g=0;
g<r;
g++){
y=g<r-1?g+1:0;
z=0<g?g-1:r-1;
B=!1;
for(m=0;
m<r;
m++)if(m!=
g&&m!=y&&(B||(u=b[g].x*b[y].y+b[y].x*b[m].y+b[m].x*b[g].y-b[g].y*b[y].x-b[y].y*b[m].x-b[m].y*b[g].x,0<u&&(B=!0)),m!=z)){
s=m<r-1?m+1:0;
var F=b[g].x,t=b[g].y,G=b[y].x,K=b[y].y;
u=b[m].x;
var S=b[m].y,L=b[s].x;
s=b[s].y;
var Q=G-F,D=K-t,T=L-u,N=s-S,O=void 0,O=(T*(S-t)-N*(u-F))/(D*T-Q*N),Q=F+O*Q,D=t+O*D,F=d(Q,D,F,t,G,K);
u=d(Q,D,u,S,L,s);
(u=F&&u?new c(Q,D):null)&&(A=1)
}B||(J=!0)
}J&&(A=1==A?3:2);
return A
}
}
}).call(window)
});
ig.baked=!0;

ig.module("plugins.box2d.game").requires("plugins.box2d.lib","plugins.box2d.separator","impact.game").defines(function(){
ig.Box2DGame=ig.Game.extend({
collisionRects:[],debugCollisionRects:!1,worldVelocityIterations:6,worldPositionIterations:6,updateTimestep:1/60,updateTimestepAccumulator:0,updateTimestepAccumulatorRatio:0,lastUpdateTime:-1,nWorldSteps:0,bodyDestroyQueue:[],defaultTileSegmentsDef:{

},defaultTileVerticesDef:{

},loadLevel:function(b){
this.collisionMap=ig.CollisionMap.staticNoCollision;

for(var c=0;
c<b.layer.length;
c++){
var d=b.layer[c];
"collision"==d.name&&(this.collisionMap=new ig.CollisionMap(d.tilesize,d.data))
}ig.world=this.createWorldFromCollisionMap(this.collisionMap);
this.parent(b)
},createWorldFromMap:function(b,c,d,g){
var e=new Box2D.Collision.b2AABB;
e.lowerBound.Set(0,0);
e.upperBound.Set((c+1)*g*Box2D.SCALE,(d+1)*g*Box2D.SCALE);
e=new Box2D.Common.Math.b2Vec2(0,ig.game.gravity*Box2D.SCALE);
world=new Box2D.Dynamics.b2World(e,!0);
b=ig.copy(b);
this.collisionRects=[];
for(e=
0;
e<d;
e++)for(var j=0;
j<c;
j++)if(b[e][j]){
var r=this._extractRectFromMap(b,c,d,j,e);
this.collisionRects.push(r)
}for(c=0;
c<this.collisionRects.length;
c++)d=this.collisionRects[c],b=new Box2D.Dynamics.b2BodyDef,b.position.Set(d.x*g*Box2D.SCALE+d.width*g/2*Box2D.SCALE,d.y*g*Box2D.SCALE+d.height*g/2*Box2D.SCALE),b=world.CreateBody(b),e=new Box2D.Collision.Shapes.b2PolygonShape,e.SetAsBox(d.width*g/2*Box2D.SCALE,d.height*g/2*Box2D.SCALE),b.CreateFixture2(e);
return world
},_extractRectFromMap:function(b,
c,d,g,e){
for(var j={
x:g,y:e,width:1,height:1
},r=g+1;
r<c&&b[e][r];
r++)j.width++,b[e][r]=0;
for(c=e+1;
c<d;
c++){
e=0;
for(r=g;
r<g+j.width&&b[c][r];
r++)e++;
if(e==j.width){
j.height++;
for(r=g;
r<g+j.width;
r++)b[c][r]=0
}else break
}return j
},update:function(){
if(ig.game.gameStart&&!ig.game.box2dPaused&&ig.world){
var b=ig.system.clock.delta()-this.lastUpdateTime;
this.lastUpdateTime=ig.system.clock.delta();
this.updateTimestepAccumulator+=b;
this.nWorldSteps=Math.floor(this.updateTimestepAccumulator/this.updateTimestep);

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
var g=d.GetFixtureList();
if(!g||!g.IsSensor()){
var g=0.6>Math.abs(d.GetAngularVelocity()),e=
0.6>Math.abs(d.GetLinearVelocity().Length());
g&&e?30<d.slowTime?(d.slowTime=0,d.SetAwake(!1)):d.slowTime+=1:d.slowTime=0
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
},createWorldFromCollisionMap:function(){
var b=new Box2D.Common.Math.b2Vec2(0,0),b=new Box2D.Common.Math.b2Vec2(0,ig.game.gravity*Box2D.SCALE);
world=new Box2D.Dynamics.b2World(b,!0);
for(var b=this._shapesFromCollisionMap(this.collisionMap,{
rectangles:!0
}).edges,c=0;
c<b.length;
c++){
for(var d=b[c],g=d.settings.size.x,
e=d.settings.size.y,j=d.settings.vertices,r=0;
r<j.length;
r++)j[r].x*=Box2D.SCALE,j[r].y*=Box2D.SCALE;
r=new Box2D.Dynamics.b2BodyDef;
r.position.Set(d.x*Box2D.SCALE+g/2*Box2D.SCALE,d.y*Box2D.SCALE+e/2*Box2D.SCALE);
g=world.CreateBody(r);
this._polygonIsConvex(j)?(d=new Box2D.Collision.Shapes.b2PolygonShape,d.SetAsArray(j,j.length),g.CreateFixture2(d)):(d=new Box2D.Dynamics.b2FixtureDef,Box2DSeparator.separate(g,d,j,1))
}return world
},_polygonIsConvex:function(b){
var c=this._pointsToConvexHull(b);
return b.length===
c.length-1
},setupContactListener:function(){
var b=function(b,c,e){
var j=c.GetFixtureA().GetBody().entity,r=c.GetFixtureB().GetBody().entity;
if(j&&r)j[b](r,c,e),r[b](j,c,e);
else if(j&&!r)j[b](null,c,e);
else if(r&&!j)r[b](null,c,e)
},c=new Box2D.Dynamics.b2ContactListener;
c.BeginContact=function(c){
b("beginContact",c)
};
c.EndContact=function(c){
b("endContact",c)
};
c.PostSolve=function(c,g){
b("postSolve",c,g)
};
c.PreSolve=function(c,g){
b("preSolve",c,g)
};
ig.world.SetContactListener(c)
},_shapesFromCollisionMap:function(b,
c){
var d={
edges:[]
};
if(b instanceof ig.CollisionMap){
c=c||{

};
var g=ig.copy(b.data),e=b.tilesize,j=b.width,r=b.height,m=[],s,y,z,u,A,B,J,F,t,G;
for(B=0;
B<r;
B++)for(A=0;
A<j;
A++){
G=this._shapeFromTile(b,A,B);
t={
id:b.data[B][A],ix:A,iy:B,x:A*e,y:B*e,width:e,height:e,shape:G
};
if(0<G.vertices.length){
y=[];
s=G.vertices;
z=G.segments;
J=0;
for(F=z.length;
J<F;
J++){
u=z[J];
var K=s[u.a];
y[u.a]={
x:t.x+K.x*e,y:t.y+K.y*e
}
}G.vertices=y;
m.push(t)
}g[B][A]=t
}e=c.rectangles;
c.rectangles="undefined"!==typeof e?e:!c.contourSolids;

d.edges=d.edges.concat(this._shapedTilesToShapes(m,g,c))
}return d
},_shapeFromTile:function(b,c,d){
var g;
g=b.data[d][c];
b=this._verticesFromTile(b,c,d);
var e;
if(b)if(this.defaultTileSegmentsDef[g])e=this.defaultTileSegmentsDef[g];
else{
this.defaultTileSegmentsDef[g]=e=[];
g=0;
for(c=b.length;
g<c;
g++){
var j=b[g];
d=g===c-1?0:g+1;
var r=b[d],m=r.x-j.x,j=r.y-j.y,r=Math.sqrt(m*m+j*j);
e.push({
a:g,b:d,normal:{
x:j/r,y:-m/r
}
})
}
}return{
vertices:b,segments:e||[]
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
var g=d[0]={
x:b[0],y:b[1]
},e=d[1]={
x:b[2],y:b[3]
};
b=g.x;
var g=g.y,j=e.x,e=e.y,r=j-b,m=e-g,s=d[2]={
x:0>m?1:0,y:0<r?1:0
},y=s.x,s=s.y,z;
z=!1;
if(1>Math.abs(r)&&1>Math.abs(m)){
var r=_utv2.pointQuadrant(b,g,0.5,0.5),m=_utv2.pointQuadrant(j,e,0.5,0.5),u=_utv2.pointQuadrant(y,s,0.5,0.5);
!(r&u)&&!(m&u)&&(z=!0)
}!0===z?(y!==s?(z=y,m=s,1==y?(s=1,r=0):(s=0,r=
1)):(r=y,m=1==y?z=0:z=1),d[3]={
x:z,y:s
},d[4]={
x:r,y:m
}):(y!==s?(z=y,m=s,1==y?(s=Math.max(g,e),r=Math.min(b,j)):(s=Math.min(g,e),r=Math.max(b,j))):(r=y,1==y?(z=Math.min(b,j),m=Math.min(g,e)):(z=Math.max(b,j),m=Math.max(g,e))),z===b&&s===g||z===j&&s===e?r===b&&m===g||r===j&&m===e||(d[3]={
x:r,y:m
}):d[3]={
x:z,y:s
});
d=this._pointsToConvexHull(d)
}this.defaultTileVerticesDef[c]=d
}return d
},_pointsToConvexHull:function(b){
if(3>b.length)return b;
var c,d,g=0,e=b[g],j;
c=1;
for(d=b.length;
c<d;
c++)j=b[c],j.y===
e.y?j.x<e.x&&(g=c,e=j):j.y<e.y&&(g=c,e=j);
var r=[],m;
c=0;
for(d=b.length;
c<d;
c++)c!==g&&(j=b[c],m={
x:j.x,y:j.y
},m.angle=Math.atan((j.y-e.y)/(j.x-e.x)),0>m.angle&&(m.angle+=Math.PI),m.distance=(j.x-e.x)*(j.x-e.x)+(j.y-e.y)*(j.y-e.y),m.index=c,r.push(m));
r.sort(function(b,c){
return b.angle<c.angle?-1:b.angle>c.angle?1:b.distance<c.distance?-1:b.distance>c.distance?1:0
});
r.unshift(r[r.length-1],{
x:e.x,y:e.y,index:g
});
g=2;
c=3;
for(d=b.length;
c<=d;
c++){
for(;
0>=this._pointsCW(r[g-1],r[g],r[c]);
)g--;
g++;
e=
r[c];
r[c]=r[g];
r[g]=e
}d=[];
for(c=0;
c<=g;
c++)d[c]=b[r[c].index];
return d
},_pointsCW:function(b,c,d){
return(c.x-b.x)*(d.y-b.y)-(c.y-b.y)*(d.x-b.x)
},_shapedTilesToShapes:function(b,c,d){
d=d||{

};
var g=[],e=[],j=[],r,m,s,y;
if(d.groupByTileId){
delete d.groupByTileId;
var j=[],z={

};
r=0;
for(m=b.length;
r<m;
r++)e=b[r],z[e.id]?z[e.id].push(e):(j.push(e.id),z[e.id]=[e]);
r=0;
for(m=j.length;
r<m;
r++)b=j[r],e=z[b],d.id=b,g=g.concat(this._shapedTilesToShapes(e,c,d))
}else{
if(d.rectangles){
r=b.slice(0);
for(b=[];
0<r.length;
){
m=
this._findShapedTileLine(r);
this._arrayCautiousRemoveMulti(r,m);
e=m.length;
z=m;
for(s=!0;
s;
)if(s=!1,y=m[0],y=c[y.iy][y.ix+1])y=this._indexOfValue(r,y),-1!==y&&(m=this._findShapedTileLine(r,!1,y,e),m.length===e&&(this._arrayCautiousRemoveMulti(r,m),z=z.concat(m),s=!0));
0<z.length&&b.push(z)
}s=0;
for(y=b.length;
s<y;
s++){
z=b[s];
e=[];
r=0;
for(m=z.length;
r<m;
r++)e=e.concat(this._getNonDuplicateSegmentVertices(z[r],c,z));
j=j.concat(this._verticesToContours(e,d))
}
}else{
r=0;
for(m=b.length;
r<m;
r++)e=e.concat(this._getNonDuplicateSegmentVertices(b[r],
c,b));
j=this._verticesToContours(e,d)
}r=0;
for(m=j.length;
r<m;
r++)c=j[r],g.push({
id:d.id,x:c.minX,y:c.minY,settings:{
size:{
x:c.width,y:c.height
},vertices:c.vertices
}
})
}return g
},_findShapedTileLine:function(b,c,d,g){
g=g||0;
d=b[d||0];
for(var e=[],j=!0;
j;
){
j=!1;
e.push(d);
if(e.length===g)break;
var r=c?this._stepShapedTileHorizontally(b,d):this._stepShapedTileVertically(b,d);
d!==r&&(j=!0,d=r)
}return e
},_stepShapedTileHorizontally:function(b,c){
for(var d=0,g=b.length;
d<g;
d++){
var e=b[d];
if(c.iy===e.iy&&
c.ix+1===e.ix)return e
}return c
},_stepShapedTileVertically:function(b,c){
for(var d=0,g=b.length;
d<g;
d++){
var e=b[d];
if(c.ix===e.ix&&c.iy+1===e.iy)return e
}return c
},_arrayCautiousRemoveMulti:function(b,c){
var d;
c=this._toArray(c);
for(var g=0,e=c.length;
g<e;
g++)d=c[g],d!==b&&(d=this._indexOfValue(b,d),-1!==d&&b.splice(d,1));
return b
},_toArray:function(b){
return b?!0!==this._isArray(b)?[b]:b:[]
},_isArray:function(b){
return"[object Array]"===Object.prototype.toString.call(b)
},_indexOfValue:function(b,
c){
for(var d=0,g=b.length;
d<g;
d++)if(c===b[d])return d;
return-1
},_getNonDuplicateSegmentVertices:function(b,c,d){
var g=b.shape,e=g.vertices,g=g.segments,j=[],r,m,s,y;
r=0;
for(m=g.length;
r<m;
r++){
s=g[r];
var z=e[s.a],u=e[s.b],A=s.normal,B=!1;
if(0===A.x&&0!==A.y||0!==A.x&&0===A.y){
var J=this._getTouchingTilesByDirection(b,A,c,d);
s=0;
for(y=J.length;
s<y;
s++){
var F=J[s];
if(0<F.shape.vertices.length&&(B=this._getSegmentOverlapWithTile(z,u,A,F)))break
}
}!1===B?j.push(z,u):B.segmentA&&j.push(B.segmentA.va,B.segmentA.vb)
}return j
},
_getTouchingTilesByDirection:function(b,c,d,g){
var e=b.ix;
b=b.iy;
var j=c.x;
c=c.y;
var r=[],m;
0!==j&&(m=d[b],0<j?e<m.length-1&&(j=m[e+1],(!g||-1!==this._indexOfValue(g,j))&&r.push(j)):0<e&&(j=m[e-1],(!g||-1!==this._indexOfValue(g,j))&&r.push(j)));
0!==c&&(0<c?b<d.length-1&&(j=d[b+1][e],(!g||-1!==this._indexOfValue(g,j))&&r.push(j)):0<b&&(j=d[b-1][e],(!g||-1!==this._indexOfValue(g,j))&&r.push(j)));
return r
},_getSegmentOverlapWithTile:function(b,c,d,g){
var e=!1,j=g.shape;
g=j.vertices;
var j=j.segments,
r,m,s,y,z;
r=0;
for(m=j.length;
r<m;
r++)if(s=j[r],y=s.normal,d.x===-y.x&&d.y===-y.y){
z=s;
break
}if(z){
d=g[z.a];
z=g[z.b];
r=b.x;
m=b.y;
g=c.x;
j=c.y;
y=d.x;
var u=d.y,A=z.x,B=z.y,J=g-r;
s=j-m;
var F=Math.sqrt(J*J+s*s),J=J/F,F=s/F;
s=y-A;
var t=u-B,G=Math.sqrt(s*s+t*t);
0===J*(t/G)-F*(s/G)&&(0!==J?(s=Math.min(r,A),B=Math.max(r,A),A=Math.min(g,y),u=Math.max(g,y),y=J,m=g,g="x"):(s=Math.min(m,B),B=Math.max(m,B),A=Math.min(j,u),u=Math.max(j,u),y=F,r=m,m=j,g="y"),s===B&&A===u?e=!0:(j=0>y?s-u:A-B,0<j&&(e={
segmentA:{
va:{
x:b.x,
y:b.y
},vb:{
x:c.x,y:c.y
}
},segmentB:{
va:{
x:d.x,y:d.y
},vb:{
x:z.x,y:z.y
}
}
},b=!0,0>y?(c=s===B?0:s===r?2:1,d=A===u?0:u===m?2:1,1===c?(e.segmentA.vb[g]+=j,b=!1):2===c&&(e.segmentB.va[g]+=j),1===d?(e.segmentA.va[g]-=j,b=!1):2===d&&(e.segmentB.vb[g]-=j)):(c=s===B?0:s===r?1:2,d=A===u?0:u===m?1:2,1===c?(e.segmentA.vb[g]-=j,b=!1):2===c&&(e.segmentB.va[g]-=j),1===d?(e.segmentA.va[g]+=j,b=!1):2===d&&(e.segmentB.vb[g]+=j)),!0===b&&(e=!0))))
}return e
},_verticesToContours:function(b,c){
var d=[];
if(1<b.length){
c=c||
{

};
for(var g=b.slice(0),e={
vertices:[],minX:Number.MAX_VALUE,minY:Number.MAX_VALUE,maxX:-Number.MAX_VALUE,maxY:-Number.MAX_VALUE
},j=e.vertices,r=g.pop(),m=g.pop(),s,y,z,u,A,B;
-2<g.length;
){
m=!1;
z=j[0];
if(2>=j.length||r.x!==z.x||r.y!==z.y){
u=0;
for(A=g.length;
u<A;
u+=2)if(s=g[u],y=g[u+1],r.x===s.x&&r.y===s.y){
m=!0;
break
}
}j.push(r);
r.x<e.minX&&(e.minX=r.x);
r.x>e.maxX&&(e.maxX=r.x);
r.y<e.minY&&(e.minY=r.y);
r.y>e.maxY&&(e.maxY=r.y);
if(!0===m)g.splice(u,2),m=s,r=y;
else if(3<=e.vertices.length&&d.push(e),
0<g.length)e={
vertices:[]
},e.minX=e.minY=Number.MAX_VALUE,e.maxX=e.maxY=-Number.MAX_VALUE,j=e.vertices,r=g.pop(),m=g.pop();
else break
}u=0;
for(A=d.length;
u<A;
u++)e=d[u],e.width=e.maxX-e.minX,e.height=e.maxY-e.minY;
d.sort(function(b,c){
return c.width*c.width+c.height*c.height-(b.width*b.width+b.height*b.height)
});
A=d.slice(0);
j=[];
m=[];
for(e=A.pop();
-1<A.length;
){
r=!1;
if(e){
for(u=d.length-1;
-1<u;
u--)if(B=d[u],e!==B&&this._AABBContains(e.minX,e.minY,e.maxX,e.maxY,B.minX,B.minY,B.maxX,B.maxY)){
r=!0;
break
}m.push(e)
}if(r)A.erase(B),
e=B;
else if(1<m.length&&j.push(m),0<A.length)m=[],e=A.pop();
else break
}z=[];
g=[];
u=0;
for(A=j.length;
u<A;
u++){
m=j[u];
s=m[m.length-1];
y=m[m.length-2];
B=0===m.length%2?0:1;
for(r=m.length;
B<r;
B+=2)e=m[B],-1===this._indexOfValue(z,e)&&(e.vertices.reverse(),z.push(e));
!c.retainBoundaryOuter&&-1===this._indexOfValue(g,s)&&(g.push(s),this._arrayCautiousRemove(d,s));
c.discardBoundaryInner&&-1===this._indexOfValue(g,y)&&(g.push(y),this._arrayCautiousRemove(d,y));
c.discardEdgesInner&&2<m.length&&(e=m.slice(2),
g=g.concat(e),this._arrayCautiousRemoveMulti(d,e))
}u=0;
for(A=d.length;
u<A;
u++){
e=d[u];
j=e.vertices;
if(!c.discardCollinear){
z=j[0];
for(B=j.length-1;
0<B;
B--)m=j[B],r=j[B-1],0===this._pointsCW(z,m,r)?j.splice(B,1):z=m,m=r;
0===this._pointsCW(j[B+1],j[B],j[j.length-1])&&j.splice(0,1)
}c.reverse&&j.reverse();
z=e.minX;
g=e.minY;
s=e.width;
e=e.height;
B=0;
for(r=j.length;
B<r;
B++)m=j[B],m.x-=z+0.5*s,m.y-=g+0.5*e
}
}return d
},_AABBContains:function(b,c,d,g,e,j,r,m){
return b>=e&&d<=r&&c>=j&&g<=m?!0:!1
},_arrayCautiousRemove:function(b,
c){
var d=this._indexOfValue(b,c);
-1!==d&&b.splice(d,1);
return b
}
});
Box2D.Common.b2Settings.b2_maxTranslation=2;
Box2D.Common.b2Settings.b2_maxTranslationSquared=4;
Box2D.Common.b2Settings.b2_velocityThreshold=0.075
});
ig.baked=!0;

ig.module("plugins.box2d.entity").requires("impact.entity","plugins.box2d.game").defines(function(){
ig.Box2DEntity=ig.Entity.extend({
body:null,angle:0,box2dType:null,dynamicType:null,density:null,friction:null,restitution:null,rotate:null,previousBodyPosition:{
x:0,y:0
},previousBodyAngle:0,slowTime:0,init:function(b,c,d){
this.parent(b,c,d);
ig.global.wm||this.createBody();
0<this.rotate&&(this.angle=this.rotate*Math.PI/180)
},createBody:function(){
var b=new Box2D.Dynamics.b2BodyDef;
b.position=new Box2D.Common.Math.b2Vec2((this.pos.x+
this.size.x/2)*Box2D.SCALE,(this.pos.y+this.size.y/2)*Box2D.SCALE);
this.previousBodyPosition={
x:b.position.x,y:b.position.y
};
this.rotate&&(b.angle=this.rotate*Math.PI/180);
this.previousBodyAngle=b.angle;
null==this.dynamicType||0==this.dynamicType?b.type=Box2D.Dynamics.b2Body.b2_dynamicBody:1==this.dynamicType?b.type=Box2D.Dynamics.b2Body.b2_kinematicBody:2==this.dynamicType&&(b.type=Box2D.Dynamics.b2Body.b2_staticBody);
this.body=ig.world.CreateBody(b);
b=new Box2D.Dynamics.b2FixtureDef;
null==this.box2dType||
0==this.box2dType?(b.shape=new Box2D.Collision.Shapes.b2PolygonShape,b.shape.SetAsBox(this.size.x/2*Box2D.SCALE,this.size.y/2*Box2D.SCALE)):1==this.box2dType&&(b.shape=new Box2D.Collision.Shapes.b2CircleShape,b.shape.SetRadius(this.size.x/2*Box2D.SCALE));
this.density&&(b.density=this.density);
this.friction&&(b.friction=this.friction);
this.restitution&&(b.restitution=this.restitution);
this.body.CreateFixture(b);
this.body.SetUserData(this);
this.body.entity=this;
this.shape=this.body.m_fixtureList
},update:function(){
var b=
this.body.GetPosition();
this.previousBodyPosition={
x:this.pos.x,y:this.pos.y
};
this.pos={
x:b.x/Box2D.SCALE-this.size.x/2,y:b.y/Box2D.SCALE-this.size.y/2
};
this.previousBodyAngle=this.angle;
this.angle=this.body.GetAngle().round(2);
this.currentAnim&&(this.currentAnim.update(),this.currentAnim.angle=this.angle)
},angleTo:function(b){
return b.body?Math.atan2(b.body.GetPosition().y-this.body.GetPosition().y,b.body.GetPosition().x-this.body.GetPosition().x):Math.atan2((b.pos.y+0.5*b.size.y)*Box2D.SCALE-this.body.GetPosition().y,
(b.pos.x+0.5*b.size.x)*Box2D.SCALE-this.body.GetPosition().x)
},kill:function(){
ig.game.queueDestroyBody(this.body);
this.parent()
}
})
});
ig.baked=!0;

ig.module("game.entities.pointer").requires("impact.entity","plugins.box2d.entity").defines(function(){
EntityPointer=ig.Box2DEntity.extend({
type:ig.Entity.TYPE.A,checkAgainst:ig.Entity.TYPE.B,box2dType:1,dynamicType:2,fixedRotation:!0,gravityScale:0,selectedItem:null,firstClick:!1,isClicking:!1,isReleased:!1,hoveringItem:null,objectArray:[],ignorePause:!0,isSensor:!0,zIndex:2E4,firstClickObject:null,createBody:function(){
var b=new Box2D.Dynamics.b2BodyDef;
b.position=new Box2D.Common.Math.b2Vec2((this.pos.x+
this.size.x/2)*Box2D.SCALE,(this.pos.y+this.size.y/2)*Box2D.SCALE);
this.rotate&&(b.angle=this.rotate*Math.PI/180);
null==this.dynamicType||0==this.dynamicType?b.type=Box2D.Dynamics.b2Body.b2_dynamicBody:1==this.dynamicType?b.type=Box2D.Dynamics.b2Body.b2_kinematicBody:2==this.dynamicType&&(b.type=Box2D.Dynamics.b2Body.b2_staticBody);
ig.world&&(this.body=ig.world.CreateBody(b));
b=new Box2D.Dynamics.b2FixtureDef;
null==this.box2dType||0==this.box2dType?(b.shape=new Box2D.Collision.Shapes.b2PolygonShape,
b.shape.SetAsBox(this.size.x/2*Box2D.SCALE,this.size.y/2*Box2D.SCALE)):1==this.box2dType&&(b.shape=new Box2D.Collision.Shapes.b2CircleShape,b.shape.SetRadius(this.size.x/2*Box2D.SCALE));
this.density&&(b.density=this.density);
this.friction&&(b.friction=this.friction);
this.restitution&&(b.restitution=this.restitution);
b.isSensor=this.isSensor;
b.filter.categoryBits=2;
b.filter.maskBits=4;
this.body&&(this.body.CreateFixture(b),new Box2D.Dynamics.b2ContactListener,this.body.SetUserData(this));
this.body.entity=
this;
this.shape=this.body.m_fixtureList
},check:function(b){
this.objectArray.push(b)
},clickObject:function(b){
this.isClicking&&!this.firstClick&&"function"==typeof b.clicked&&(b.clicked(),this.firstClick=b);
this.firstClick&&!this.isReleased&&"function"==typeof b.clicking&&b.clicking();
this.isReleased&&("function"==typeof this.firstClick.released&&this.firstClick.released(),this.firstClick=!1)
},refreshPos:function(){
if(ig.ua.mobile){
var b=window.innerHeight/mobileHeight;
this.pos.x=ig.input.mouse.x/
(window.innerWidth/mobileWidth)-this.size.x/2+ig.game.screen.x;
this.pos.y=ig.input.mouse.y/b-this.size.y/2
}else this.pos.x=ig.input.mouse.x/multiplier-this.size.x/2+ig.game.screen.x,this.pos.y=ig.input.mouse.y/multiplier-this.size.y/2;
b=new Box2D.Common.Math.b2Vec2((this.pos.x+0.5*this.size.x)*Box2D.SCALE,(this.pos.y+0.5*this.size.y)*Box2D.SCALE);
this.body.SetPosition(b)
},update:function(){
this.refreshPos();
var b=null,c=-1;
for(a=this.objectArray.length-1;
-1<a;
a--)this.objectArray[a].zIndex>c&&(c=
this.objectArray[a].zIndex,b=this.objectArray[a]);
null!=b?(null!=this.hoveringItem&&"function"==typeof this.hoveringItem.idle&&this.hoveringItem!=b&&this.hoveringItem.idle(),this.hoveringItem=b,this.clickObject(b),this.objectArray=[]):(null!=this.hoveringItem&&"function"==typeof this.hoveringItem.idle&&this.hoveringItem.idle(),this.hoveringItem=null);
this.isClicking=ig.input.pressed("click");
this.isReleased=ig.input.released("click")
}
})
});
ig.baked=!0;

ig.module("game.entities.pointer-selector").requires("game.entities.pointer").defines(function(){
EntityPointerSelector=EntityPointer.extend({
zIndex:1E3,_wmDrawBox:!0,_wmBoxColor:"rgba(0, 0, 255, 0.7)",size:{
x:22,y:22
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
},createClickableOutboundLayer:function(b,c,d,g){
var e=ig.$new("div");
e.id=b;
document.body.appendChild(e);
$("#"+e.id).css("float","left");
$("#"+e.id).css("width",this.size.x*multiplier);
$("#"+e.id).css("height",this.size.y*multiplier);
$("#"+e.id).css("position","absolute");
var j=w/2-destW/2,r=h/
2-destH/2;
w==mobileWidth?($("#"+e.id).css("left",this.pos.x),$("#"+e.id).css("top",this.pos.y)):($("#"+e.id).css("left",j+this.pos.x*multiplier),$("#"+e.id).css("top",r+this.pos.y*multiplier));
g?$("#"+e.id).html("<a target='_blank' href='"+c+"'><img style='width:100%;
height:100%' src='"+d+"'></a>"):$("#"+e.id).html("<a href='"+c+"'><img style='width:100%;
height:100%' src='"+d+"'></a>");
dynamicClickableEntityDivs[b]={

};
dynamicClickableEntityDivs[b].width=$("#"+e.id).width();
dynamicClickableEntityDivs[b].height=
$("#"+e.id).height();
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
0<=this.kittyAnim&&7>=this.kittyAnim&&(this.kittyImage.drawTile(0.5*
(ig.system.width-this.kittyImage.width/4),0.5*(ig.system.height-this.kittyImage.height/2),this.kittyAnim,this.kittyImage.width/4,this.kittyImage.height/2),this.kittyTitleImage.drawTile(0.5*(ig.system.width-this.kittyTitleImage.width),0.5*(ig.system.height+this.kittyImage.height/2+5),this.kittyAnim,this.kittyTitleImage.width,this.kittyTitleImage.height/8));
ig.system.context.globalAlpha=1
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

ig.module("game.entities.button").requires("impact.entity").defines(function(){
EntityButton=ig.Entity.extend({
type:ig.Entity.TYPE.B,buttonImg:null,offset:{
x:0,y:0
},size:{
x:0,y:0
},zIndex:101,buttonTxt:null,init:function(b,c,d){
this.parent(b,c,d);
this.size.x!==this.buttonImg.width&&(this.size.x=this.buttonImg.width);
this.size.y!==this.buttonImg.height&&(this.size.y=this.buttonImg.height);
this.pos.x-=0.5*this.size.x;
this.pos.y-=0.5*this.size.y;
ig.ua.mobile&&ig.ua.iOS&&(44>=this.pos.y&&(this.pos.y=45),
this.pos.y>=ig.system.height-68-this.size.y&&(this.pos.y=ig.system.height-70-this.size.y))
},overlapWithPointer:function(){
if(!this.locked)return ig.game.pointer.refreshPos(),ig.game.pointer.body.GetPosition().x/Box2D.SCALE-0.5*ig.game.pointer.size.x>this.pos.x+this.size.x||ig.game.pointer.body.GetPosition().x/Box2D.SCALE+0.5*ig.game.pointer.size.x<this.pos.x||ig.game.pointer.body.GetPosition().y/Box2D.SCALE-0.5*ig.game.pointer.size.y>this.pos.y+this.size.y||ig.game.pointer.body.GetPosition().y/Box2D.SCALE+
0.5*ig.game.pointer.size.y<this.pos.y?!1:!0
},idle:function(){
this.locked||(ig.game.pointer.firstClick===this&&(this.isClicking=!0,ig.game.pointer.firstClick=!1),this.isClicking=!1,0!==this.offset.y&&(this.offset.y=0))
},clicking:function(){
this.locked||(ig.game.pointer.firstClick===this&&(this.isClicking=!0),this.isClicking&&-2!==this.offset.y&&(this.offset.y=-2))
},clicked:function(){

},released:function(){
if(!this.locked){
this.isClicking=!1;
0!==this.offset.y&&(this.offset.y=0);
try{
ig.soundHandler.playSound(ig.soundHandler.SOUNDID.PoolSounds_SoundButton)
}catch(b){
console.log(b)
}try{
ig.soundHandler.PoolSounds_SoundRunner.stop()
}catch(c){
console.log(c)
}
}
},
draw:function(){
ig.system.context.save();
this.buttonImg&&(ig.system.context.globalAlpha=this.locked||this.isClicking?0.75:1,ig.system.context.drawImage(this.buttonImg.data,0,0,this.buttonImg.width,this.buttonImg.height,this.pos.x-this.offset.x,this.pos.y-this.offset.y,this.buttonImg.width,this.buttonImg.height),this.buttonTxt&&(ig.system.context.globalAlpha=1,ig.system.context.font=Math.floor(0.6*this.buttonImg.height-2)+"px BebasNeueRegular",ig.system.context.fillStyle=this.customFillColor?this.customFillColor:
"#FFFFFF",ig.system.context.textAlign="center",ig.system.context.fillText(this.buttonTxt,this.pos.x-this.offset.x+0.5*this.size.x,this.pos.y-this.offset.y+0.5*this.size.y+0.2*this.buttonImg.height-2)));
ig.system.context.restore()
}
});
EntityMainMenuButton=EntityButton.extend({
buttonImg:new ig.Image("media/graphics/backgrounds/button.png"),buttonTxt:_STRINGS.Game.MainMenu,init:function(b,c,d){
this.parent(b,c,d)
},released:function(){
this.parent();
ig.game.paused=!1;
ig.game.director.jumpTo(LevelMainMenu)
}
});

EntityReplayButton=EntityButton.extend({
buttonImg:new ig.Image("media/graphics/backgrounds/button.png"),buttonTxt:_STRINGS.Game.Replay,init:function(b,c,d){
this.parent(b,c,d)
},released:function(){
this.parent();
ig.game.paused=!1;
ig.game.director.jumpTo(LevelGame)
}
});
EntityResumeButton=EntityButton.extend({
buttonImg:new ig.Image("media/graphics/backgrounds/button.png"),buttonTxt:_STRINGS.Game.Resume,init:function(b,c,d){
this.parent(b,c,d)
},released:function(){
this.parent();
ig.game.getEntitiesByType(EntityGameArea)[0].resumeGame()
}
});

EntityPlayButton=EntityButton.extend({
buttonImg:new ig.Image("media/graphics/backgrounds/button.png"),buttonTxt:_STRINGS.Game.Play,init:function(b,c,d){
this.parent(b,c,d)
},released:function(){
this.parent();
ig.game.playerStats.playedTutorial?ig.game.director.jumpTo(LevelGame):ig.game.director.jumpTo(LevelHowToPlay)
}
});
EntityHowToPlayButton=EntityButton.extend({
buttonImg:new ig.Image("media/graphics/backgrounds/button.png"),buttonTxt:_STRINGS.Game.HowToPlay,init:function(b,c,d){
this.parent(b,c,d)
},
released:function(){
this.parent();
this.locked||ig.game.director.jumpTo(LevelHowToPlay)
}
});
EntityHTPPreviousButton=EntityButton.extend({
buttonImg:new ig.Image("media/graphics/backgrounds/button.png"),buttonTxt:_STRINGS.Game.Previous,init:function(b,c,d){
this.parent(b,c,d)
},released:function(){
this.parent();
this.locked||this.control.goToPage(this.control.currentPageIndex-1)
}
});
EntityHTPNextButton=EntityButton.extend({
buttonImg:new ig.Image("media/graphics/backgrounds/button.png"),buttonTxt:_STRINGS.Game.Next,
init:function(b,c,d){
this.parent(b,c,d)
},released:function(){
this.parent();
this.locked||this.control.goToPage(this.control.currentPageIndex+1)
}
});
EntityHTPPlayButton=EntityButton.extend({
buttonImg:new ig.Image("media/graphics/backgrounds/button.png"),buttonTxt:_STRINGS.Game.Play,init:function(b,c,d){
this.parent(b,c,d)
},released:function(){
this.parent();
this.locked||(ig.game.playerStats.playedTutorial||(ig.game.playerStats.playedTutorial=!0,ig.game.submitStats()),ig.game.director.jumpTo(LevelGame))
}
})
});

ig.baked=!0;

ig.module("game.entities.mainMenuControl").requires("impact.entity","game.entities.button").defines(function(){
EntityMainMenuControl=ig.Entity.extend({
balls:{
visible:!1,image:new ig.Image("media/graphics/sprites/main-menu-balls.png"),pos:{
x:0,y:0
},scale:{
x:0.5,y:0.5
},angle:0,alpha:0.5,globalCompositeOperation:"source-over"
},cueStick1:{
visible:!1,image:new ig.Image("media/graphics/sprites/cue_stick.png"),pos:{
x:0,y:0
},scale:{
x:1,y:1
},angle:(-520).toRad(),alpha:1,globalCompositeOperation:"lighter"
},cueStick2:{
visible:!1,
image:new ig.Image("media/graphics/sprites/cue_stick.png"),pos:{
x:0,y:0
},scale:{
x:1,y:1
},angle:(695).toRad(),alpha:1,globalCompositeOperation:"lighter"
},title:{
visible:!1,image:new ig.Image("media/graphics/sprites/main-menu-title.png"),pos:{
x:0,y:0
},scale:{
x:1,y:1
},angle:0,alpha:0.1,globalCompositeOperation:"source-over"
},init:function(b,c,d){
this.parent(b,c,d);
ig.global.wm||(this.spawnButton(),this.startAnim())
},spawnButton:function(){
_SETTINGS.MoreGames.Enabled?(this.playButton=ig.game.spawnEntity(EntityPlayButton,
0.5*ig.system.width,485/600*ig.system.height,{
control:this
}),this.howToPlayButton=ig.game.spawnEntity(EntityHowToPlayButton,0.75*ig.system.width,485/600*ig.system.height,{
control:this
})):(this.playButton=ig.game.spawnEntity(EntityPlayButton,0.37*ig.system.width,485/600*ig.system.height,{
control:this
}),this.howToPlayButton=ig.game.spawnEntity(EntityHowToPlayButton,0.63*ig.system.width,485/600*ig.system.height,{
control:this
}))
},startAnim:function(){
this.cueStick1.pos.x=-0.25*ig.system.width;
this.cueStick1.pos.y=
0.4*ig.system.height;
this.cueStick1.visible=!0;
this.cueStick2.pos.x=1.25*ig.system.width;
this.cueStick2.pos.y=0.4*ig.system.height;
this.cueStick2.visible=!0;
this.cueSticksTween=this.tween({
cueStick1:{
pos:{
x:0.5*ig.system.width,y:0.37*ig.system.height
},scale:{
x:1.75,y:1.75
},angle:(205).toRad()
},cueStick2:{
pos:{
x:0.5*ig.system.width,y:0.37*ig.system.height
},scale:{
x:1.75,y:1.75
},angle:(-25).toRad()
}
},0.5,{
onComplete:function(){
this.cueStick1.globalCompositeOperation="source-over";
this.cueStick2.globalCompositeOperation=
"source-over";
this.balls.visible=!0
}.bind(this)
});
this.balls.pos.x=0.5*ig.system.width;
this.balls.pos.y=0.5*ig.system.height;
this.balls.visible=!1;
this.ballTween0=this.tween({
balls:{
pos:{
y:0.4*ig.system.height
},scale:{
x:1,y:1
},alpha:1
}
},0.25,{
onComplete:function(){
this.balls.globalCompositeOperation="source-over";
this.title.visible=!0
}.bind(this)
});
this.ballTween1=this.tween({
balls:{
scale:{
x:1.15,y:1.1
},alpha:1
}
},12.345,{

});
this.ballTween2=this.tween({
balls:{
scale:{
x:1,y:1
},alpha:1
}
},12.345,{

});
this.title.pos.x=
0.5*ig.system.width;
this.title.pos.y=-0.5*ig.system.height;
this.titleTween=this.tween({
title:{
pos:{
y:0.6*ig.system.height
},alpha:1
}
},2,{
easing:ig.Tween.Easing.Exponential.EaseOut
});
this.ballTween0.chain(this.ballTween1);
this.ballTween1.chain(this.ballTween2);
this.ballTween2.chain(this.ballTween1);
this.cueSticksTween.chain(this.ballTween0);
this.cueSticksTween.start();
this.titleTween.start()
},drawImage:function(b){
b&&(ig.system.context.translate(b.pos.x,b.pos.y),ig.system.context.rotate(b.angle),ig.system.context.globalAlpha=
b.alpha,ig.system.context.globalCompositeOperation=b.globalCompositeOperation,ig.system.context.drawImage(b.image.data,0,0,b.image.width,b.image.height,-0.5*b.image.width*b.scale.x,-0.5*b.image.height*b.scale.y,1*b.image.width*b.scale.x,1*b.image.height*b.scale.y),ig.system.context.globalCompositeOperation="source-over",ig.system.context.globalAlpha=1,ig.system.context.rotate(-b.angle),ig.system.context.translate(-b.pos.x,-b.pos.y))
},draw:function(){
this.parent();
ig.global.wm||(this.cueStick1.visible&&
this.drawImage(this.cueStick1),this.cueStick2.visible&&this.drawImage(this.cueStick2),this.balls.visible&&this.drawImage(this.balls),this.title.visible&&this.drawImage(this.title))
}
})
});
ig.baked=!0;

ig.module("game.levels.mainMenu").requires("impact.image","game.entities.mainMenuControl","game.entities.button-more-games","game.entities.pointer-selector").defines(function(){
LevelMainMenu={
entities:[{
type:"EntityMainMenuControl",x:-50,y:-50
},{
type:"EntityMainMenuControl",x:-50,y:-50
},{
type:"EntityButtonMoreGames",x:104,y:461
},{
type:"EntityPointerSelector",x:-50,y:-50
}],layer:[{
name:"background",width:4,height:3,linkWithCollision:!1,visible:1,tilesetName:"media/graphics/backgrounds/pool-main-menu.jpg",
repeat:!1,preRender:!0,distance:"1",tilesize:200,foreground:!1,data:[[1,2,3,4],[5,6,7,8],[9,10,11,12]]
}]
};
LevelMainMenuResources=[new ig.Image("media/graphics/backgrounds/pool-main-menu.jpg")]
});
ig.baked=!0;

ig.module("game.entities.howToPlayControl").requires("impact.entity","game.entities.button").defines(function(){
EntityHowToPlayControl=ig.Entity.extend({
page:[],desktopPage:[new ig.Image("media/graphics/sprites/pool_how_to_play-1-desktop.png"),new ig.Image("media/graphics/sprites/pool_how_to_play-2.png")],mobilePage:[new ig.Image("media/graphics/sprites/pool_how_to_play-1-mobile.png"),new ig.Image("media/graphics/sprites/pool_how_to_play-2.png")],pageProgress:0,currentPageIndex:-1,counterClockWise:!1,
init:function(b,c,d){
this.parent(b,c,d);
ig.global.wm||(this.setUpPage(),this.setUpTween(),this.goToPage(0))
},setUpPage:function(){
this.page=ig.ua.mobile?this.mobilePage:this.desktopPage
},setUpTween:function(){
this.tweenStart=this.tween({
pageProgress:0
},0.3);
this.tweenEnd=this.tween({
pageProgress:1
},0.4,{
onComplete:function(){
this.spawnButton()
}.bind(this)
});
this.tweenStart.chain(this.tweenEnd)
},goToPage:function(b){
this.lockButton();
0>this.currentPageIndex?(this.currentPageIndex=b,this.tweenEnd.start()):
(this.tweenStart.onComplete=function(){
this.closing=!1;
this.killButton();
this.currentPageIndex=b
}.bind(this),this.closing=!0,this.tweenStart.start())
},lockButton:function(){
if(this.buttons)for(var b=0;
b<this.buttons.length;
b++)this.buttons[b].locked=!0
},killButton:function(){
if(this.buttons){
for(var b=0;
b<this.buttons.length;
b++)this.buttons[b].kill();
this.buttons=null
}
},spawnButton:function(){
this.buttons=[];
this.currentPageIndex===this.page.length-1?this.buttons.push(ig.game.spawnEntity(EntityHTPPlayButton,
0.8725*ig.system.width,566/600*ig.system.height,{
control:this
})):this.buttons.push(ig.game.spawnEntity(EntityHTPNextButton,0.8725*ig.system.width,566/600*ig.system.height,{
control:this
}));
0<this.currentPageIndex&&this.buttons.push(ig.game.spawnEntity(EntityHTPPreviousButton,0.1225*ig.system.width,566/600*ig.system.height,{
control:this
}))
},draw:function(){
this.parent();
!ig.global.wm&&0<=this.currentPageIndex&&this.currentPageIndex<this.page.length&&(ig.system.context.beginPath(),ig.system.context.moveTo(0.5*
ig.system.width,0.5*ig.system.height),this.closing?ig.system.context.arc(0.5*ig.system.width,0.5*ig.system.height,0.5*Math.sqrt(this.page[this.currentPageIndex].width*this.page[this.currentPageIndex].width+this.page[this.currentPageIndex].height*this.page[this.currentPageIndex].height),1.5*Math.PI,(1.5+2*(1-this.pageProgress).limit(0,1))*Math.PI,!0):ig.system.context.arc(0.5*ig.system.width,0.5*ig.system.height,0.5*Math.sqrt(this.page[this.currentPageIndex].width*this.page[this.currentPageIndex].width+
this.page[this.currentPageIndex].height*this.page[this.currentPageIndex].height),1.5*Math.PI,(1.5+2*this.pageProgress.limit(0,1))*Math.PI,!1),ig.system.context.closePath(),ig.system.context.fillStyle=ig.system.context.createPattern(this.page[this.currentPageIndex].data,"no-repeat"),ig.system.context.fill())
}
})
});
ig.baked=!0;

ig.module("game.levels.howToPlay").requires("impact.image","game.entities.howToPlayControl","game.entities.pointer-selector").defines(function(){
LevelHowToPlay={
entities:[{
type:"EntityHowToPlayControl",x:-50,y:-50
},{
type:"EntityPointerSelector",x:-50,y:-50
}],layer:[{
name:"background",width:4,height:3,linkWithCollision:!1,visible:!0,tilesetName:"media/graphics/backgrounds/pool_how_to_play.jpg",repeat:!1,preRender:!0,distance:"1",tilesize:200,foreground:!1,data:[[1,2,3,4],[5,6,7,8],[9,10,11,12]]
}]
};

LevelHowToPlayResources=[new ig.Image("media/graphics/backgrounds/pool_how_to_play.jpg")]
});
ig.baked=!0;

ig.module("game.entities.character-pocket").requires("impact.entity").defines(function(){
EntityCharacterPocket=ig.Entity.extend({
checkAgainst:ig.Entity.TYPE.B,box2dType:1,dynamicType:2,size:{
x:36,y:36
},pullStrength:Math.PI*Math.PI*Math.PI,init:function(b,c,d){
this.parent(b,c,d);
this.diameter=0.5*(this.size.x+this.size.y);
this.radius=0.5*this.diameter;
this.pivot={
x:this.pos.x+0.5*this.size.x,y:this.pos.y+0.5*this.size.y
}
},ready:function(){
this.mother=ig.game.getEntitiesByType(EntityGameArea)[0]
},check:function(b){
b instanceof
EntityCharacterBall&&!b.isPottingTo&&!this.mother.isSimulating&&b.distanceTo(this)<=this.radius&&(b.isPottingTo=this,b.body.m_fixtureList.m_isSensor=!0,b.body.m_fixtureList.m_filter.categoryBits=4,b.body.m_fixtureList.m_filter.maskBits=8,b.zIndex=b.mother.zIndex-1)
},pot:function(b){
if(!b.isPotted){
try{
ig.soundHandler.PoolSounds_SoundPocket.play()
}catch(c){
console.log(c)
}if(0<b.ballNumber&&9>=b.ballNumber&&this.mother.isLegalStroke){
this.mother.scoreBuffer+=1E3;
ig.game.spawnEntity(EntityScoreText,
b.body.GetPosition().x/Box2D.SCALE,b.body.GetPosition().y/Box2D.SCALE,{
score:1E3
});
try{
ig.soundHandler.playSound(ig.soundHandler.SOUNDID.PoolSounds_SoundScore)
}catch(d){
console.log(d)
}
}var g=b.ballNumber,e=b.mother;
b.kill();
b=ig.game.spawnEntity(EntityCharacterBall,635,88,{
linearDamping:0,angularDamping:0,restitution:0,density:12,onChute:!0,ballNumber:g,mother:e,currentAngle:-0.5*Math.PI,zIndex:0
});
this.mother.chuteBalls.push(b);
b.body.ApplyImpulse(new Box2D.Common.Math.b2Vec2(-256,-512),b.body.GetPosition());

b.body.ApplyForce(new Box2D.Common.Math.b2Vec2(-512,-256),b.body.GetPosition());
ig.game.sortEntitiesDeferred()
}
}
})
});
ig.baked=!0;

ig.module("game.entities.mobile-cue-power-control").requires("impact.entity").defines(function(){
EntityMobileCuePowerControl=ig.Entity.extend({
type:ig.Entity.TYPE.B,size:{
x:36,y:316
},emptyBar:new ig.Image("media/graphics/sprites/powerball_empty.png"),fullBar:new ig.Image("media/graphics/sprites/powerball_full.png"),init:function(b,c,d){
this.parent(b,c,d)
},overlapWithPointer:function(){
ig.game.pointer.refreshPos();
return ig.game.pointer.body.GetPosition().x/Box2D.SCALE-0.5*ig.game.pointer.size.x>this.pos.x+
this.size.x||ig.game.pointer.body.GetPosition().x/Box2D.SCALE+0.5*ig.game.pointer.size.x<this.pos.x||ig.game.pointer.body.GetPosition().y/Box2D.SCALE-0.5*ig.game.pointer.size.y>this.pos.y+this.size.y||ig.game.pointer.body.GetPosition().y/Box2D.SCALE+0.5*ig.game.pointer.size.y<this.pos.y?!1:!0
},clicked:function(){
!ig.game.paused&&!this.mother.gameEnded&&(this.cueStick.canUpdateAimPos=!1,this.isAdjusting=!0)
},clicking:function(){
if(!ig.game.paused&&!this.mother.gameEnded&&this.isAdjusting){
if(!this.cueStick.isVisible)return this.isAdjusting=
!1;
this.cueStick.pullStrength.cur=((this.pos.y+this.size.y-ig.game.pointer.body.GetPosition().y/Box2D.SCALE)/this.size.y*this.cueStick.pullStrength.max).limit(this.cueStick.pullStrength.min,this.cueStick.pullStrength.max)
}
},released:function(){
!ig.game.paused&&!this.mother.gameEnded&&this.isAdjusting&&(this.cueStick.stroke(),ig.game.pointer.firstClick===this&&(ig.game.pointer.firstClick=!1),this.isAdjusting=!1)
},update:function(){
this.parent()
},draw:function(){
if(this.cueStick.isVisible){
this.parent();

this.emptyBar.draw(this.pos.x-0.5*(this.emptyBar.width-this.size.x),this.pos.y-0.5*(this.emptyBar.height-this.size.y));
var b=(this.cueStick.pullStrength.cur/this.cueStick.pullStrength.max).limit(0,1);
b&&ig.system.context.drawImage(this.fullBar.data,0,this.fullBar.height*(1-b),this.fullBar.width,this.fullBar.height*b,this.pos.x-0.5*(this.emptyBar.width-this.size.x),this.pos.y+0.5*(this.size.y+this.emptyBar.height)-b*this.fullBar.height,this.fullBar.width,this.fullBar.height*b)
}
}
})
});
ig.baked=!0;

ig.module("game.entities.cue-stick").requires("impact.entity","game.entities.mobile-cue-power-control").defines(function(){
EntityCueStick=ig.Entity.extend({
animSheet:new ig.AnimationSheet("media/graphics/sprites/cue_stick.png",461,11),size:{
x:461,y:11
},zIndex:11,isVisible:!1,isDragging:!1,pullStrength:{
cur:0,min:0,max:100,scale:0.25
},strokeThreshold:6,maxForce:20,init:function(b,c,d){
this.parent(b,c,d);
this.addAnim("idle",1,[0],!0);
this.currentAnim.pivot.x=this.size.x;
this.currentAnim.pivot.y=0.5*
this.size.y;
ig.game.sortEntitiesDeferred();
!this.aimPos&&this.mother.targetBall&&(this.aimPos={
x:this.mother.targetBall.body.GetPosition().x,y:this.mother.targetBall.body.GetPosition().y
},ig.input.mouse={
x:this.aimPos.x/Box2D.SCALE,y:this.aimPos.y/Box2D.SCALE
});
ig.ua.mobile&&(this.mobileCuePowerControl=ig.game.spawnEntity(EntityMobileCuePowerControl,10,150,{
mother:this.mother,cueStick:this,zIndex:12
}))
},kill:function(){
this.parent();
this.mother.cueStick=null
},updatePosAngle:function(){
this.pos.x=
this.mother.balls[0].body.GetPosition().x/Box2D.SCALE-this.size.x-0.5*this.mother.balls[0].size.x*Math.cos(this.currentAnim.angle)-Math.cos(this.currentAnim.angle)*this.pullStrength.cur;
this.pos.y=this.mother.balls[0].body.GetPosition().y/Box2D.SCALE-0.5*this.size.y-0.5*this.mother.balls[0].size.y*Math.sin(this.currentAnim.angle)-Math.sin(this.currentAnim.angle)*this.pullStrength.cur;
if(!(ig.game.pointer.hoveringItem instanceof EntityButton)&&!(ig.game.pointer.firstClick instanceof EntityButton)&&
ig.game.pointer&&this.mother.balls[0])if(!ig.ua.mobile&&!this.isDragging&&(this.aimPos={
x:ig.game.pointer.body.GetPosition().x,y:ig.game.pointer.body.GetPosition().y
}),this.aimPos){
var b=this.mother.balls[0].body.GetPosition().x-this.aimPos.x,c=this.mother.balls[0].body.GetPosition().y-this.aimPos.y;
Math.sqrt(b*b+c*c);
this.currentAnim.angle=Math.atan2(-c,-b);
ig.ua.mobile&&(this.currentAnim.angle+=Math.PI)
}else this.aimPos={
x:ig.game.pointer.body.GetPosition().x,y:ig.game.pointer.body.GetPosition().y
},
this.updatePosAngle()
},drag:function(){
this.isDragging||(this.updatePosAngle(),this.runPrediction(),this.isDragging=!0);
var b=this.dragPos.x-this.aimPos.x,c=this.dragPos.y-this.aimPos.y,d=Math.sqrt(b*b+c*c),b=Math.atan2(c,b),b=this.currentAnim.angle-b;
this.pullStrength.cur=Math.abs(b)>0.5*Math.PI?(100*Math.sin(b-0.5*Math.PI)*d/this.size.x/Box2D.SCALE/this.pullStrength.scale).limit(this.pullStrength.min,this.pullStrength.max):this.pullStrength.min
},stroke:function(){
ig.ua.mobile?this.mobileCuePowerControl.isAdjusting=
!1:this.isDragging=!1;
if(this.pullStrength.cur>this.strokeThreshold){
this.mother.isIdle=!1;
var b=new Box2D.Common.Math.b2Vec2(this.pullStrength.cur*this.maxForce*Math.cos(this.currentAnim.angle),this.pullStrength.cur*this.maxForce*Math.sin(this.currentAnim.angle)),c=(this.pullStrength.cur/this.pullStrength.max).limit(0,1);
if(c)if(0.75>=c){
c=(c/0.75).limit(0,1);
try{
ig.soundHandler.PoolSounds_SoundCueWeakCollision.volume(c),ig.soundHandler.PoolSounds_SoundCueWeakCollision.play()
}catch(d){
console.log(d)
}
}else try{
ig.soundHandler.PoolSounds_SoundCueCollision.volume(c),
ig.soundHandler.PoolSounds_SoundCueCollision.play()
}catch(g){
console.log(g)
}this.pullStrength.cur=this.pullStrength.min;
this.mother.balls[0].body.ApplyImpulse(b,this.mother.balls[0].body.GetPosition());
this.hide();
this.mother.gameStats.totalAimTime=this.mother.gameStats.totalAimTime?this.mother.gameStats.totalAimTime+(this.mother.gameTimer.delta()-this.mother.aimStartTime):this.mother.gameTimer.delta()-this.mother.aimStartTime;
this.mother.aimStartTime=null;
this.mother.balls[0].targetBall=this.mother.targetBall;

for(b=0;
b<this.mother.balls.length;
b++)this.mother.balls[b]&&(this.mother.balls[b].wallsHit=0);
this.mother.balls[0].prevWall=null;
this.mother.isLegalStroke=null;
this.mother.currentRackStats.shotsMade++;
this.mother.canPlaceCueBall=!1
}this.pullStrength.cur=0;
this.clearPrediction()
},runPrediction:function(){
if(!this.mother.isIdle)return this.mother.isSimulating=!1;
if(!this.mother.isSimulating&&!this.isPredicted){
this.clearPrediction();
this.mother.isSimulating=!0;
this.saveBallState();
var b=ig.game.contactCount;

this.mother.balls[0].cushionHitCount||(this.mother.balls[0].cushionHitCount=0);
var c=this.mother.balls[0].cushionHitCount,d=new Box2D.Common.Math.b2Vec2(0.333*(this.pullStrength.max-this.pullStrength.min)*this.maxForce*Math.cos(this.currentAnim.angle),0.333*(this.pullStrength.max-this.pullStrength.min)*this.maxForce*Math.sin(this.currentAnim.angle));
this.mother.balls[0].body.ApplyImpulse(d,this.mother.balls[0].body.GetPosition());
for(d=0;
369>d&&ig.game.contactCount<=b&&!this.mother.firstContactBall;
d++)ig.world.Step(ig.game.updateTimestep,
ig.game.worldVelocityIterations,ig.game.worldPositionIterations);
this.savePrediction();
this.cueBallNextPos=null;
b=ig.game.contactCount;
if(this.mother.balls[0].cushionHitCount<=c){
for(d=0;
12>=d&&this.mother.balls[0].cushionHitCount<=c&&ig.game.contactCount<=b;
d++)ig.world.Step(ig.game.updateTimestep,ig.game.worldVelocityIterations,ig.game.worldPositionIterations);
this.cueBallNextPos=new Box2D.Common.Math.b2Vec2(this.mother.balls[0].body.GetPosition().x,this.mother.balls[0].body.GetPosition().y)
}this.isPredicted=
!0;
this.restoreBallState()
}
},clearPrediction:function(){
this.mother.isSimulating=!1;
this.mother.firstContactBall=!1;
this.chuteBallState=[];
this.ballState=[];
this.predictedBallState=[];
this.cueBallNextPos=null;
this.isPredicted=!1
},savePrediction:function(){
this.predictedBallState=[];
for(var b=0;
b<this.mother.balls.length;
b++)if(this.mother.balls[b]){
var c=this.mother.balls[b];
this.predictedBallState.push({
ballNumber:c.ballNumber,radius:c.radius,pos:new Box2D.Common.Math.b2Vec2(c.body.GetPosition().x,
c.body.GetPosition().y),angle:c.currentAngle,rotation:c.ROTATION
})
}
},update:function(){
this.currentStrength=this.pullStrength.cur;
this.currentAngle=this.currentAnim.angle;
this.parent();
if(ig.game.pointer&&this.mother.balls[0]&&(this.mother.balls[0].isShowingHint||this.updatePosAngle(),this.isVisible&&!this.mother.cueBallInHand&&this.mother.isIdle)){
if(this.mother.gameEnded)return this.stroke();
if(ig.ua.mobile)ig.game.pointer.isClicking?(this.mobileCuePowerControl.overlapWithPointer()&&ig.game.pointer.update(),
ig.game.pointer.firstClick===this.mobileCuePowerControl?this.mobileCuePowerControl.clicked():!this.mother.pauseButton.overlapWithPointer()&&!this.mother.soundButton.overlapWithPointer()&&(this.canUpdateAimPos=!0,this.aimPos={
x:ig.game.pointer.body.GetPosition().x,y:ig.game.pointer.body.GetPosition().y
})):this.mobileCuePowerControl.isAdjusting?(this.mobileCuePowerControl.clicking(),ig.input.released("click")&&this.mobileCuePowerControl.released()):this.canUpdateAimPos&&(this.aimPos={
x:ig.game.pointer.body.GetPosition().x,
y:ig.game.pointer.body.GetPosition().y
});
else{
if(ig.input.pressed("click")){
if(ig.game.pointer.hoveringItem instanceof EntityButton||ig.game.pointer.firstClick instanceof EntityButton)return;
this.clearPrediction();
this.isDragging=!0;
this.aimPos={
x:ig.game.pointer.body.GetPosition().x,y:ig.game.pointer.body.GetPosition().y
};
this.runPrediction()
}else if(ig.input.state("click")){
if(!this.isDragging)return;
this.aimPos&&(this.dragPos={
x:ig.game.pointer.body.GetPosition().x,y:ig.game.pointer.body.GetPosition().y
},
this.drag())
}ig.input.released("click")&&this.isDragging&&this.stroke()
}
}
},hide:function(){
this.isVisible&&(this.isVisible=!1,ig.ua.mobile?this.mobileCuePowerControl.isAdjusting=!1:this.isDragging=!1,this.clearPrediction(),ig.game.pointer.refreshPos(),this.updatePosAngle(),this.pullStrength.cur=this.pullStrength.min)
},show:function(){
this.isVisible||(this.aimPos=null,this.pullStrength.cur=this.pullStrength.min,ig.ua.mobile?this.mobileCuePowerControl.isAdjusting=!1:this.isDragging=!1,this.clearPrediction(),
ig.game.pointer.refreshPos(),this.updatePosAngle(),this.isVisible=!0)
},saveBallState:function(){
this.ballState=[];
for(var b=0;
b<this.mother.balls.length;
b++)if(this.mother.balls[b]){
var c=this.mother.balls[b];
this.ballState.push({
ballNumber:c.ballNumber,pos:new Box2D.Common.Math.b2Vec2(c.body.GetPosition().x,c.body.GetPosition().y),angle:c.currentAngle,rotation:c.ROTATION
})
}this.chuteBallState=[];
for(b=0;
b<this.mother.chuteBalls.length;
b++)this.mother.chuteBalls[b]&&(c=this.mother.chuteBalls[b],this.chuteBallState[b]=
{
ballNumber:c.ballNumber,m_flags:c.body.m_flags,pos:new Box2D.Common.Math.b2Vec2(c.body.GetPosition().x,c.body.GetPosition().y),angle:c.currentAngle,rotation:c.ROTATION
},this.mother.chuteBalls[b].body.m_flags=!1)
},restoreBallState:function(){
if(this.chuteBallState.length)for(var b=0;
b<this.chuteBallState.length;
b++)if(this.mother.chuteBalls[b]){
var c=this.chuteBallState[b];
this.mother.chuteBalls[b].body.SetPosition(c.pos);
this.mother.chuteBalls[b].currentAngle=c.angle;
this.mother.chuteBalls[b].ROTATION=
c.rotation;
this.mother.chuteBalls[b].body.m_flags=c.m_flags
}this.chuteBallState=[];
if(this.ballState.length)for(b=0;
b<this.ballState.length;
b++)c=this.ballState[b],this.mother.balls[c.ballNumber]&&(this.mother.balls[c.ballNumber].body.SetLinearVelocity(new Box2D.Common.Math.b2Vec2(0,0)),this.mother.balls[c.ballNumber].body.SetPosition(c.pos),this.mother.balls[c.ballNumber].currentAngle=c.angle,this.mother.balls[c.ballNumber].ROTATION=c.rotation,this.mother.balls[c.ballNumber].body.SetAwake(!1),this.mother.balls[c.ballNumber].body.SetBullet(!0));

this.ballState=[];
this.mother.isSimulating=!1
},drawGuideLine:function(){
this.predictedBallState&&this.isPredicted&&!this.mother.isSimulating?this.currentAnim.angle!==this.currentAngle&&(this.isPredicted=!1):this.runPrediction();
ig.system.context.strokeStyle="#FFFFFE";
ig.system.context.lineWidth=2;
this.drawnFirstContact=!1;
ig.system.context.globalAlpha=0.75;
for(var b=0;
b<this.predictedBallState.length;
b++){
if(this.mother.balls[this.predictedBallState[b].ballNumber]&&(this.predictedBallState[b].pos.x!==
this.mother.balls[this.predictedBallState[b].ballNumber].body.GetPosition().x||this.predictedBallState[b].pos.y!==this.mother.balls[this.predictedBallState[b].ballNumber].body.GetPosition().y)){
var c=0.369*(this.pullStrength.max-this.pullStrength.min);
this.cueBallNextPos&&(c-=Math.sqrt((this.predictedBallState[0].pos.x/Box2D.SCALE-this.cueBallNextPos.x/Box2D.SCALE)*(this.predictedBallState[0].pos.x/Box2D.SCALE-this.cueBallNextPos.x/Box2D.SCALE),(this.predictedBallState[0].pos.y/Box2D.SCALE-this.cueBallNextPos.y/
Box2D.SCALE)*(this.predictedBallState[0].pos.y/Box2D.SCALE-this.cueBallNextPos.y/Box2D.SCALE)));
c=Math.abs(c);
if(0===this.predictedBallState[b].ballNumber){
if(this.cueBallNextPos){
var d=Math.atan2(this.cueBallNextPos.y-this.predictedBallState[b].pos.y,this.cueBallNextPos.x-this.predictedBallState[b].pos.x);
ig.system.context.beginPath();
ig.system.context.moveTo(this.predictedBallState[b].pos.x/Box2D.SCALE,this.predictedBallState[b].pos.y/Box2D.SCALE);
ig.system.context.lineTo(this.cueBallNextPos.x/
Box2D.SCALE,this.cueBallNextPos.y/Box2D.SCALE);
ig.system.context.stroke();
ig.system.context.closePath()
}ig.system.context.beginPath();
ig.system.context.arc(this.predictedBallState[b].pos.x/Box2D.SCALE,this.predictedBallState[b].pos.y/Box2D.SCALE,this.predictedBallState[b].radius,0,2*Math.PI,!1);
ig.system.context.stroke();
ig.system.context.closePath();
ig.system.context.beginPath();
ig.system.context.moveTo(this.mother.balls[this.predictedBallState[b].ballNumber].body.GetPosition().x/Box2D.SCALE,this.mother.balls[this.predictedBallState[b].ballNumber].body.GetPosition().y/
Box2D.SCALE);
ig.system.context.lineTo(this.predictedBallState[b].pos.x/Box2D.SCALE,this.predictedBallState[b].pos.y/Box2D.SCALE);
ig.system.context.stroke();
ig.system.context.closePath()
}else this.mother.firstContactBall&&this.predictedBallState[b].ballNumber===this.mother.firstContactBall.ballNumber&&(d=Math.atan2(this.predictedBallState[b].pos.y-this.mother.balls[this.predictedBallState[b].ballNumber].body.GetPosition().y,this.predictedBallState[b].pos.x-this.mother.balls[this.predictedBallState[b].ballNumber].body.GetPosition().x),
0<c&&(ig.system.context.beginPath(),ig.system.context.moveTo(this.mother.balls[this.predictedBallState[b].ballNumber].body.GetPosition().x/Box2D.SCALE,this.mother.balls[this.predictedBallState[b].ballNumber].body.GetPosition().y/Box2D.SCALE),ig.system.context.lineTo(this.mother.balls[this.predictedBallState[b].ballNumber].body.GetPosition().x/Box2D.SCALE+c*Math.cos(d),this.mother.balls[this.predictedBallState[b].ballNumber].body.GetPosition().y/Box2D.SCALE+c*Math.sin(d)),ig.system.context.stroke(),
ig.system.context.closePath()))
}ig.system.context.globalAlpha=1
}
},draw:function(){
ig.game.pointer&&this.mother.balls[0]&&this.isVisible&&(this.parent(),this.drawGuideLine())
}
})
});
ig.baked=!0;

ig.module("game.entities.text").requires("impact.entity").defines(function(){
EntityText=ig.Entity.extend({
text:"",size:{
x:32,y:32
},_wmDrawBox:!0,_wmBoxColor:"rgba(255, 255, 255, 0.5)",zIndex:50,init:function(b,c,d){
this.parent(b,c,d);
"undefined"==typeof wm&&d&&(this.name=d.name,this.useLanguageFile=d.useLanguageFile,this.languageFileSectionName=d.languageFileSectionName,this.text=eval(this.useLanguageFile)?ig.game.language.selected[this.languageFileSectionName][d.text]:d.text,this.fontSize=d.fontSize,
this.fontSize||(this.fontSize="24"),this.fontStyle=d.fontStyle,this.fontStyle||(this.fontStyle="Arial"),this.fontWeight=d.fontWeight,this.fontWeight||(this.fontWeight="bold"),this.fontColor=d.fontColor,this.fontColor||(this.fontColor="#fff"),this.backgroundBorderColor=d.backgroundBorderColor,this.backgroundColor=d.backgroundColor,this.backgroundHeight=d.backgroundHeight,ig.game.sortEntitiesDeferred())
},draw:function(){
this.parent();
this.backgroundBorderColor&&(ig.system.context.fillStyle=this.backgroundBorderColor,
ig.system.context.fillRect(0,this.pos.y-this.size.y+10-5,ig.system.width,this.backgroundHeight+10));
this.backgroundColor&&(ig.system.context.fillStyle=this.backgroundColor,ig.system.context.fillRect(0,this.pos.y-this.size.y+10,ig.system.width,this.backgroundHeight));
"undefined"==typeof wm&&(ig.system.context.fillStyle=this.fontColor,ig.system.context.font=this.fontWeight+" "+this.fontSize+"px "+this.fontStyle,ig.system.context.fillText(this.text,this.pos.x-ig.system.context.measureText(this.text).width/
2,this.pos.y+this.size.y))
}
});
EntityScoreText=EntityText.extend({
fontStyle:"AvantGardeBookRegular",fontWeight:"",initialFontSettings:{
fontSize:16,r:255,g:255,b:255,a:0.1
},targetFontColorSettings:{
fontSize:24,r:255,g:204,b:0,a:1
},init:function(b,c,d){
this.parent(b,c,d);
"undefined"==typeof wm&&(this.text=0<this.score?"+"+this.score:""+this.score,this.fontColor={
r:this.initialFontSettings.r,g:this.initialFontSettings.g,b:this.initialFontSettings.b,a:this.initialFontSettings.a
},this.fontSize=this.initialFontSettings.fontSize,
this.pivot={
x:this.pos.x,y:this.pos.y
},b=this.tween({
pos:{
y:this.pivot.y-25
},fontColor:{
r:this.targetFontColorSettings.r,g:this.targetFontColorSettings.g,b:this.targetFontColorSettings.b,a:this.targetFontColorSettings.a
},fontSize:this.targetFontColorSettings.fontSize
},0.75),c=this.tween({
pos:{
y:this.pivot.y-50
},fontColor:{
r:this.initialFontSettings.r,g:this.initialFontSettings.g,b:this.initialFontSettings.b,a:this.initialFontSettings.a
}
},0.25,{
onComplete:function(){
this.kill()
}.bind(this)
}),b.chain(c),
b.start(),ig.game.sortEntitiesDeferred())
},draw:function(){
ig.system.context.fillStyle="rgba("+this.fontColor.r.round()+","+this.fontColor.g.round()+","+this.fontColor.b.round()+","+this.fontColor.a+")";
ig.system.context.font=this.fontSize+"px "+this.fontStyle;
ig.system.context.textAlign="center";
ig.system.context.fillText(this.text,this.pos.x,this.pos.y)
}
});
EntityStatsText=EntityText.extend({
zIndex:120,initialFontSettings:{
r:255,g:255,b:255,a:0.1
},targetFontColorSettings:{
r:249,g:204,b:0,a:1
},init:function(b,
c,d){
this.parent(b,c,d);
"undefined"==typeof wm&&(this.fontColor={
r:this.initialFontSettings.r,g:this.initialFontSettings.g,b:this.initialFontSettings.b,a:this.initialFontSettings.a
},this.fontStyle="CenturyGothicRegular",this.fontSize=d.fontSize?d.fontSize:19,this.fontWeight="",this.tween({
fontColor:{
r:this.targetFontColorSettings.r,g:this.targetFontColorSettings.g,b:this.targetFontColorSettings.b,a:this.targetFontColorSettings.a
}
},1).start(),ig.game.sortEntitiesDeferred())
},draw:function(){
ig.system.context.fillStyle=
"rgba("+this.fontColor.r.round()+","+this.fontColor.g.round()+","+this.fontColor.b.round()+","+this.fontColor.a+")";
ig.system.context.font=this.fontSize+"px "+this.fontStyle;
ig.system.context.textAlign="left";
ig.system.context.fillText(this.text,this.pos.x,this.pos.y)
}
})
});
ig.baked=!0;

ig.module("game.entities.character-ball").requires("impact.entity","game.entities.cue-stick","plugins.box2d.entity","game.entities.text").defines(function(){
EntityCharacterBall=ig.Box2DEntity.extend({
type:ig.Entity.TYPE.B,size:{
x:19,y:19
},offset:{
x:0.5,y:0.5
},zIndex:2,box2dType:1,dynamicType:0,density:5,friction:0.05,restitution:0.95,rotate:!0,linearDamping:0.75,angularDamping:1,isPotted:!1,ballShadow:new ig.Image("media/graphics/sprites/shadow9.png"),currentAngle:0,currentMagnitude:0,maxMagnitude:99,
ROTATION:0,lightSource:{
x:421.5,y:271
},init:function(b,c,d){
this.parent(b,c,d);
this.body.SetLinearVelocity(new Box2D.Common.Math.b2Vec2(0,0));
this.body.SetAngularVelocity(0);
this.animSheet=this.mother.ballAnim[this.ballNumber];
this.diameter=0.5*(this.size.x+this.size.y);
this.radius=0.5*this.diameter;
this.circumference=this.diameter*Math.PI;
0===this.ballNumber&&(this.density*=1.1,this.maxMagnitude*=1.1);
this.maxVelocity=Math.sqrt(0.5*this.maxMagnitude*this.maxMagnitude);
this.body.SetLinearDamping(this.linearDamping);

this.body.SetAngularDamping(this.angularDamping);
this.rollFrames=[];
for(b=0;
32>b;
++b)this.rollFrames[b]=31-b;
this.degPerFrame=2*Math.PI/(this.rollFrames.length-1);
this.animSheet&&!ig.global.wm&&(this.addAnim("roll",604800,this.rollFrames,!0),this.currentAnim=this.anims.roll,this.currentAnim.gotoFrame(this.rollFrames.length-1),this.mother=ig.game.getEntitiesByType(EntityGameArea)[0],this.body.SetAngularVelocity(0),this.body.SetLinearVelocity(new Box2D.Common.Math.b2Vec2(0,0)),this.currentAnim.gotoFrame(0),
this.body.SetAwake(!1),this.body.SetBullet(!0))
},collision:function(b,c){
b instanceof EntityCharacterBall?(this.mother.firstContactBall||(0===this.ballNumber?this.mother.firstContactBall=b:0===b.ballNumber&&(this.mother.firstContactBall=this)),this.collideEntity(b),this.onChute?this.mother.chuteBalls.indexOf(this)>this.mother.chuteBalls.indexOf(b)&&(this.canSleep=b.canSleep):(0===this.ballNumber||0===b.ballNumber)&&ig.game.contactCount++):b||(this.collideTile(b),this.onChute?0.93<c.m_manifold.m_localPlaneNormal.x&&
0.95>c.m_manifold.m_localPlaneNormal.x&&(this.canSleep=!0):0===this.ballNumber&&ig.game.contactCount++)
},collideEntity:function(b){
if(!this.mother.isSimulating){
var c=(Math.abs(this.body.m_linearVelocity.x)+Math.abs(this.body.m_linearVelocity.y))/this.maxVelocity,d=(Math.abs(b.body.m_linearVelocity.x)+Math.abs(b.body.m_linearVelocity.y))/b.maxVelocity;
if((c=(c+d).limit(0,1))&&!ig.soundHandler.muted)try{
ig.soundHandler.PoolSounds_SoundBallCollision.volume(c),ig.soundHandler.PoolSounds_SoundBallCollision.play()
}catch(g){
console.log(g)
}0===
this.ballNumber?this.setLegalContact(b):0===b.ballNumber&&b.setLegalContact(this)
}
},setLegalContact:function(b){
0===this.ballNumber&&null===this.mother.isLegalStroke&&(this.mother.isLegalStroke=b===this.targetBall,this.mother.isLegalStroke&&(this.mother.currentRackStats.legalContacts++,b=100*(this.wallsHit+1),this.mother.scoreBuffer+=b,ig.game.spawnEntity(EntityScoreText,this.body.GetPosition().x/Box2D.SCALE,this.body.GetPosition().y/Box2D.SCALE,{
score:b
})))
},collideTile:function(){
if(!this.onChute)if(this.mother.isSimulating)this.cushionHitCount||
(this.cushionHitCount=0),this.cushionHitCount++;
else{
this.wallsHit||(this.wallsHit=0);
this.wallsHit++;
var b=(Math.abs(this.body.m_linearVelocity.x)+Math.abs(this.body.m_linearVelocity.y))/this.maxVelocity;
if(b=(0.5<=b?1.5*b:b/1.5).limit(0,1))try{
ig.soundHandler.PoolSounds_SoundCushionCollision.volume(b),ig.soundHandler.PoolSounds_SoundCushionCollision.play()
}catch(c){
console.log(c)
}
}
},overlapWithPointer:function(){
if(ig.game.pointer.hoveringItem!==this)return!1;
var b=ig.game.pointer.body.GetPosition().x-
this.body.GetPosition().x,c=ig.game.pointer.body.GetPosition().y-this.body.GetPosition().y;
return Math.sqrt(b*b+c*c)<=Box2D.SCALE*this.radius?!0:!1
},idle:function(){
ig.game.pointer.firstClick=!1
},clicked:function(){
!this.mother.gameEnded&&0===this.ballNumber&&(this.mother.canPlaceCueBall&&this.overlapWithPointer())&&(this.mother.cueStick.hide(),this.handPosition={
x:ig.game.pointer.body.GetPosition().x,y:ig.game.pointer.body.GetPosition().y
},this.mother.cueBallInHand=!0)
},customMod:function(b,c){
for(;
0>
b;
)b+=c;
return b%c
},kill:function(){
this.mother.isLegalStroke&&8>=this.ballNumber&&this.mother.currentRackStats.ballsPotted++;
this.mother.balls[this.ballNumber]=!1;
this.parent();
this.mother.updateTargetBall()
},isIdle:function(){
return this.onChute?!0:!this.body.IsAwake()
},roll:function(){
this.ROTATION+=this.currentMagnitude/this.circumference/0.5;
if(this.ROTATION>this.degPerFrame){
var b=Math.floor(this.ROTATION/this.degPerFrame),c=this.currentAngle-this.currentAnim.angle;
0===this.ballNumber&&this.currentAnim.frame===
this.rollFrames.length-1&&(this.currentAnim.angle=Math.abs(c)<=0.5*Math.PI?this.currentAngle:0<=this.currentAngle?this.currentAngle-Math.PI:this.currentAngle+Math.PI);
this.tweenAngle(c);
Math.abs(c)<=0.5*Math.PI?this.currentAnim.gotoFrame(this.customMod(this.currentAnim.frame+b,this.rollFrames.length-1)):this.currentAnim.gotoFrame(this.customMod(this.currentAnim.frame-b,this.rollFrames.length-1));
this.ROTATION-=b*this.degPerFrame
}
},tweenAngle:function(b){
Math.abs(b)>0.5*Math.PI&&(b=0<=b?b-Math.PI:
b+Math.PI);
0.01>Math.abs(b)&&(b*=0.5);
0.0010>Math.abs(b)&&(b=0);
this.currentAnim.angle+=0.0625*b
},update:function(){
if(this.isPottingTo&&!this.isPotted){
0.01>=this.currentAnim.alpha&&this.isPottingTo.pot(this);
this.currentAnim.alpha=(this.currentAnim.alpha-0.5*Box2D.SCALE*Box2D.SCALE*this.currentMagnitude).limit(0,1);
var b=new Box2D.Common.Math.b2Vec2(0.25*this.currentMagnitude*this.distanceTo(this.isPottingTo)*Math.cos(this.angleTo(this.isPottingTo)),0.25*this.currentMagnitude*this.distanceTo(this.isPottingTo)*
Math.sin(this.angleTo(this.isPottingTo)));
this.body.ApplyImpulse(b,this.body.GetPosition())
}this.body.m_sweep.a=this.currentAnim.angle;
this.parent();
this.currentMagnitude=this.body.m_linearVelocity.Length();
this.currentAngle=Math.atan2(this.body.m_linearVelocity.y,this.body.m_linearVelocity.x);
if(this.isIdle()){
if(this.onChute){
if(this.canSleep){
if(this.runningSoundPlayed){
try{
ig.soundHandler.PoolSounds_SoundRunner.stop()
}catch(c){
console.log(c)
}this.runningSoundPlayed=!1
}this.body.SetLinearVelocity(new Box2D.Common.Math.b2Vec2(0,
0));
this.body.SetAngularVelocity(0)
}else if(this.body.ApplyForce(new Box2D.Common.Math.b2Vec2(-64,-32),this.body.GetPosition()),!this.runningSoundPlayed){
try{
ig.soundHandler.PoolSounds_SoundRunner.loop(!0),ig.soundHandler.PoolSounds_SoundRunner.play()
}catch(d){
console.log(d)
}this.runningSoundPlayed=!0
}return this.roll()
}0===this.ballNumber&&!this.mother.gameEnded&&(this.mother.cueStick||this.mother.showCueStick(),this.mother.cueBallInHand&&(b=ig.game.pointer.body.GetPosition(),this.handPosition.x===
b.x&&this.handPosition.y===b.y||this.moveCueBallInHand(b),ig.input.released("click")&&(this.mother.cueBallInHand=!1,this.mother.cueStick.show(),this.handPosition=null)))
}else this.roll(),this.reduceVelocity()
},moveCueBallInHand:function(b){
b.x=Math.min(b.x,(this.mother.headString-0.5*this.mother.ballSize.x)*Box2D.SCALE);
b.x=Math.max(b.x,(this.mother.tablePlayingArea.x1+0.5*this.mother.ballSize.x)*Box2D.SCALE);
b.y=Math.max(b.y,(this.mother.tablePlayingArea.y1+0.5*this.mother.ballSize.y)*Box2D.SCALE);

b.y=Math.min(b.y,(this.mother.tablePlayingArea.y2-0.5*this.mother.ballSize.y)*Box2D.SCALE);
this.body.SetPosition(b)
},reduceVelocity:function(){
0.25>=this.currentMagnitude?(this.body.SetLinearVelocity(new Box2D.Common.Math.b2Vec2(0,0)),this.body.SetAngularVelocity(0),this.body.SetAwake(!1),this.body.SetBullet(!0)):0.5>this.currentMagnitude?this.body.SetLinearVelocity(new Box2D.Common.Math.b2Vec2(0.95*this.body.m_linearVelocity.x,0.95*this.body.m_linearVelocity.y)):1>this.currentMagnitude?this.body.SetLinearVelocity(new Box2D.Common.Math.b2Vec2(0.96*
this.body.m_linearVelocity.x,0.96*this.body.m_linearVelocity.y)):2>this.currentMagnitude?this.body.SetLinearVelocity(new Box2D.Common.Math.b2Vec2(0.97*this.body.m_linearVelocity.x,0.97*this.body.m_linearVelocity.y)):4>this.currentMagnitude?this.body.SetLinearVelocity(new Box2D.Common.Math.b2Vec2(0.98*this.body.m_linearVelocity.x,0.98*this.body.m_linearVelocity.y)):8>this.currentMagnitude&&this.body.SetLinearVelocity(new Box2D.Common.Math.b2Vec2(0.99*this.body.m_linearVelocity.x,0.99*this.body.m_linearVelocity.y));

3>this.wallsHit||(16>this.currentMagnitude?this.body.SetLinearVelocity(new Box2D.Common.Math.b2Vec2(0.999*this.body.m_linearVelocity.x,0.999*this.body.m_linearVelocity.y)):32>this.currentMagnitude?this.body.SetLinearVelocity(new Box2D.Common.Math.b2Vec2(0.9999*this.body.m_linearVelocity.x,0.9999*this.body.m_linearVelocity.y)):64>this.currentMagnitude?this.body.SetLinearVelocity(new Box2D.Common.Math.b2Vec2(0.99999*this.body.m_linearVelocity.x,0.99999*this.body.m_linearVelocity.y)):64<=this.currentMagnitude&&
this.body.SetLinearVelocity(new Box2D.Common.Math.b2Vec2(0.999999*this.body.m_linearVelocity.x,0.999999*this.body.m_linearVelocity.y)))
},draw:function(){
this.isPottingTo||this.ballShadow.draw(this.pos.x+0.5*this.size.x-0.5*this.ballShadow.width+0.75*((this.pos.x-this.lightSource.x)/ig.system.width)*this.size.x,this.pos.y+0.5*this.size.y-0.5*this.ballShadow.height+0.75*((this.pos.y-this.lightSource.y)/ig.system.height)*this.size.y);
this.parent();
0===this.ballNumber&&this.mother.canPlaceCueBall&&!this.mother.cueBallInHand&&
(!this.mother.cueStick.isDragging&&ig.game.pointer.hoveringItem===this&&this.overlapWithPointer()?(this.isShowingHint=!0,ig.system.context.beginPath(),ig.system.context.fillStyle="#FFFFFF",ig.system.context.globalAlpha=0.5,ig.system.context.arc(this.body.GetPosition().x/Box2D.SCALE,this.body.GetPosition().y/Box2D.SCALE,this.radius+3,0,2*Math.PI,!1),ig.system.context.fill(),ig.system.context.closePath(),ig.system.context.globalAlpha=1):this.isShowingHint=!1)
}
})
});
ig.baked=!0;

ig.module("game.entities.gameOver").requires("impact.entity","game.entities.text","game.entities.button").defines(function(){
EntityGameOver=ig.Entity.extend({
zIndex:100,bgImage:new ig.Image("media/graphics/backgrounds/pool-gameplay-over.png"),statsBuffer:[],init:function(b,c,d){
this.parent(b,c,d);
this.initStatsBuffer();
this.mainMenuButton=ig.game.spawnEntity(EntityMainMenuButton,0.369375*ig.system.width,0.9075*ig.system.height,{
zIndex:101
});
this.replayButton=ig.game.spawnEntity(EntityReplayButton,
0.631875*ig.system.width,0.9075*ig.system.height,{
zIndex:101
});
ig.game.sortEntitiesDeferred()
},initStatsBuffer:function(){
var b=0;
for(stat in this.mother.gameStats){
if(7>b){
var c=this.mother.gameStats[stat];
switch(stat){
case "shotsMade":formatted=1===c?c+_STRINGS.Game.Metric.Shot.Singular:c+_STRINGS.Game.Metric.Shot.Plural;
break;
case "legalContacts":formatted=1===c?c+_STRINGS.Game.Metric.Contact.Singular:c+_STRINGS.Game.Metric.Contact.Plural;
break;
case "accuracy":formatted=null===c?"N/A":parseFloat(c.toFixed(1))+
_STRINGS.Game.Metric.Percentage;
break;
case "ballsPotted":case "9BallsPotted":formatted=1===c?c+_STRINGS.Game.Metric.Ball.Singular:c+_STRINGS.Game.Metric.Ball.Plural;
break;
case "aimTimePerShot":case "fastestRack":formatted=null===c?"N/A":this.formatTime(c);
break;
default:formatted=c
}this.statsBuffer.push(formatted)
}b++
}this.currentBufferIndex=0
},formatTime:function(b){
var c="",d=Math.floor(b/60);
b-=60*d;
if(d)if(Math.floor(b))var g=_STRINGS.Game.Metric.Time.Short.Minute,c=c+(Math.floor(d).toString()+
g),g=_STRINGS.Game.Metric.Time.Short.Second,c=c+(" "+Math.floor(b).toString()+g);
else g=1===d?_STRINGS.Game.Metric.Time.Long.Minute.Singular:_STRINGS.Game.Metric.Time.Long.Minute.Plural,c+=parseFloat(d.toFixed(1)).toString()+g;
else g=1===b?_STRINGS.Game.Metric.Time.Long.Second.Singular:_STRINGS.Game.Metric.Time.Long.Second.Plural,c+=parseFloat(b.toFixed(1)).toString()+g;
return c
},update:function(){
this.currentBufferIndex<=this.statsBuffer.length&&(this.bufferTimer?0<=this.bufferTimer.delta()&&(this.currentBufferIndex===
this.statsBuffer.length?ig.game.spawnEntity(EntityStatsText,470,463,{
fontSize:26,text:ig.game.score
}):(ig.game.spawnEntity(EntityStatsText,470,260+182*this.currentBufferIndex/7,{
text:this.statsBuffer[this.currentBufferIndex]
}),this.bufferTimer=null),this.currentBufferIndex++):this.bufferTimer=new ig.Timer(1.25/7))
},draw:function(){
ig.global.wm||this.bgImage.draw(0,0)
}
})
});
ig.baked=!0;

ig.module("game.entities.gamePause").requires("impact.entity","game.entities.button").defines(function(){
EntityGamePause=ig.Entity.extend({
zIndex:100,bgImage:new ig.Image("media/graphics/backgrounds/pool-gameplay-over.png"),statsBuffer:[],init:function(b,c,d){
this.parent(b,c,d);
this.mainMenuButton=ig.game.spawnEntity(EntityMainMenuButton,0.5*ig.system.width,290/600*ig.system.height,{
zIndex:101
});
this.replayButton=ig.game.spawnEntity(EntityReplayButton,0.5*ig.system.width,0.6*ig.system.height,{
zIndex:101
});

this.resumeButton=ig.game.spawnEntity(EntityResumeButton,0.5*ig.system.width,430/600*ig.system.height,{
zIndex:101
});
ig.game.sortEntitiesDeferred()
},kill:function(){
this.mainMenuButton.kill();
this.replayButton.kill();
this.resumeButton.kill();
this.parent()
},draw:function(){
ig.global.wm||(ig.system.context.globalAlpha=0.5,ig.system.context.fillStyle="#000000",ig.system.context.fillRect(ig.game.screen.x,ig.game.screen.y,ig.system.width,ig.system.height),ig.system.context.globalAlpha=1,ig.system.context.font=
Math.floor(0.125*ig.system.height)+"px BebasNeueRegular",ig.system.context.fillStyle="#FFFFFF",ig.system.context.textAlign="Center",ig.system.context.fillText(_STRINGS.Game.Paused,0.5*ig.system.width,0.4*ig.system.height))
}
})
});
ig.baked=!0;

ig.module("game.entities.gameArea").requires("impact.entity","game.entities.pointer-selector","game.entities.character-ball","game.entities.cue-stick","game.entities.gameOver","game.entities.button","game.entities.gamePause").defines(function(){
EntityGameArea=ig.Entity.extend({
zIndex:1,ballSize:{
x:18,y:18
},tableBackground:new ig.Image("media/graphics/backgrounds/pool-gameplay-billard-table.png"),tablePlayingArea:{
x1:101,y1:125,x2:698,y2:426
},tablePivot:{
x:400.5,y:274.5
},headString:250,footSpot:550,
scoreBuffer:0,gameStats:{
shotsMade:0,legalContacts:0,accuracy:null,ballsPotted:0,"9BallsPotted":0,aimTimePerShot:null,fastestRack:null
},currentRackStats:{
shotsMade:0,legalContacts:0,ballsPotted:0
},ballPlacementHintColor:"#FFFFFF",ballPlacementHintAlpha:{
cur:null,min:0.0050,max:0.305,inc:0.025
},targetBallHintColor:"#FFFFFF",targetBallHintAlpha:{
cur:null,min:-1.125,max:1,inc:0.02
},canPlaceCueBall:!0,cueBallInHand:!1,chuteBalls:[],ballAnim:[new ig.AnimationSheet("media/graphics/sprites/cue_ball_anim.png",
20,20),new ig.AnimationSheet("media/graphics/sprites/ball_1_anim.png",20,20),new ig.AnimationSheet("media/graphics/sprites/ball_2_anim.png",20,20),new ig.AnimationSheet("media/graphics/sprites/ball_3_anim.png",20,20),new ig.AnimationSheet("media/graphics/sprites/ball_4_anim.png",20,20),new ig.AnimationSheet("media/graphics/sprites/ball_5_anim.png",20,20),new ig.AnimationSheet("media/graphics/sprites/ball_6_anim.png",20,20),new ig.AnimationSheet("media/graphics/sprites/ball_7_anim.png",20,20),new ig.AnimationSheet("media/graphics/sprites/ball_8_anim.png",
20,20),new ig.AnimationSheet("media/graphics/sprites/ball_9_anim.png",20,20)],aimSlotConfig:[{

},{
pos:{
x:38,y:528
},alpha:0
},{
pos:{
x:74,y:528
},alpha:0
},{
pos:{
x:110,y:528
},alpha:0
},{
pos:{
x:146,y:528
},alpha:0
},{
pos:{
x:182,y:528
},alpha:0
},{
pos:{
x:218,y:528
},alpha:0
},{
pos:{
x:254,y:528
},alpha:0
},{
pos:{
x:290,y:528
},alpha:0
},{
pos:{
x:326,y:528
},alpha:0
},{
pos:{
x:362,y:528
},alpha:0
}],init:function(b,c,d){
this.parent(b,c,d)
},ready:function(){
this.readied||(ig.game.score=0,ig.game.spawnGamePointer(),this.setupBallContactListener(),
ig.game.spawnEntity(EntityObjectiveText,0.5*ig.system.width,0.45*ig.system.height,{
mother:this
}),this.readied=!0)
},startGame:function(){
this.gameTimer=new ig.Timer(ig.game.time+0.999);
this.setUpRack();
this.soundButton=ig.game.spawnEntity(EntitySoundButton,0.888125*ig.system.width,0.0575*ig.system.height,{
mother:this
});
this.pauseButton=ig.game.spawnEntity(EntityPauseButton,0.956875*ig.system.width,0.0575*ig.system.height,{
mother:this
});
this.gameStarted=!0
},pauseGame:function(){
this.pauseScreen||(this.pauseScreen=
ig.game.spawnEntity(EntityGamePause,0,0));
this.gameTimer&&this.gameTimer.pause();
this.soundButton&&(this.soundButton.locked=!0);
this.pauseButton&&(this.pauseButton.locked=!0);
ig.game.paused=!0
},resumeGame:function(){
ig.game.paused=!1;
this.pauseScreen&&(this.pauseScreen.kill(),this.pauseScreen=null);
this.gameTimer&&this.gameTimer.unpause();
this.soundButton&&(this.soundButton.locked=!1);
this.pauseButton&&(this.pauseButton.locked=!1)
},endGame:function(){
this.gameEnded=!0;
this.cueBallInHand=!1;
this.cueStick.hide();

this.summarizeStats();
this.soundButton&&(this.soundButton.locked=!0);
this.pauseButton&&(this.pauseButton.locked=!0);
this.gameOver=ig.game.spawnEntity(EntityGameOver,0,0,{
mother:this
})
},setupBallContactListener:function(){
ig.game.contactCount=0;
var b=new Box2D.Dynamics.b2ContactListener;
b.entities=ig.game.entities;
b.PreSolve=function(b){
b.IsTouching()&&(b.m_fixtureA.m_body.entity instanceof EntityCharacterBall?b.m_fixtureA.m_body.entity.collision(b.m_fixtureB.m_body.entity,b):b.m_fixtureB.m_body.entity instanceof
EntityCharacterBall&&b.m_fixtureB.m_body.entity.collision(b.m_fixtureA.m_body.entity,b))
};
ig.world.SetContactListener(b)
},getBallFromChute:function(b){
for(var c=!1,d=0;
d<this.chuteBalls.length;
d++)if(c&&this.chuteBalls[d]&&(this.chuteBalls[d].canSleep=!c),this.chuteBalls[d]&&0<=b&&this.chuteBalls[d].ballNumber===b){
if(this.chuteBalls[d].runningSoundPlayed){
try{
ig.soundHandler.PoolSounds_SoundRunner.stop()
}catch(g){
console.log(g)
}this.chuteBalls[d].runningSoundPlayed=!1
}this.chuteBalls[d].kill();
this.chuteBalls[d]=
null;
c=!0
}
},setUpRack:function(){
if(this.balls&&this.balls.length)for(var b=this.balls.length-1;
0<=b;
b--)this.balls[b]?this.balls[b].kill():this.getBallFromChute(b);
this.balls=[];
this.chuteBalls=[];
this.balls[0]||(this.balls[0]=ig.game.spawnEntity(EntityCharacterBall,this.headString-0.5*this.ballSize.x,this.tablePivot.y-0.5*this.ballSize.y,{
mother:this,ballNumber:0
}));
this.balls[1]||(this.balls[1]=ig.game.spawnEntity(EntityCharacterBall,this.footSpot-0.5*this.ballSize.x,this.tablePivot.y-0.5*this.ballSize.y,
{
mother:this,ballNumber:1
}));
b=this.generateRandomBallID();
this.balls[b]=ig.game.spawnEntity(EntityCharacterBall,this.footSpot+0.5*this.ballSize.x,this.tablePivot.y-1*this.ballSize.y,{
mother:this,ballNumber:b
});
b=this.generateRandomBallID();
this.balls[b]=ig.game.spawnEntity(EntityCharacterBall,this.footSpot+0.5*this.ballSize.x,this.tablePivot.y-0*this.ballSize.y,{
mother:this,ballNumber:b
});
b=this.generateRandomBallID();
this.balls[b]=ig.game.spawnEntity(EntityCharacterBall,this.footSpot+1.5*this.ballSize.x,
this.tablePivot.y-1.5*this.ballSize.y-1,{
mother:this,ballNumber:b
});
this.balls[9]||(this.balls[9]=ig.game.spawnEntity(EntityCharacterBall,this.footSpot+1.5*this.ballSize.x,this.tablePivot.y-0.5*this.ballSize.y,{
mother:this,ballNumber:9
}));
b=this.generateRandomBallID();
this.balls[b]=ig.game.spawnEntity(EntityCharacterBall,this.footSpot+1.5*this.ballSize.x,this.tablePivot.y+0.5*this.ballSize.y+1,{
mother:this,ballNumber:b
});
b=this.generateRandomBallID();
this.balls[b]=ig.game.spawnEntity(EntityCharacterBall,
this.footSpot+2.5*this.ballSize.x,this.tablePivot.y-1*this.ballSize.y,{
mother:this,ballNumber:b
});
b=this.generateRandomBallID();
this.balls[b]=ig.game.spawnEntity(EntityCharacterBall,this.footSpot+2.5*this.ballSize.x,this.tablePivot.y+0*this.ballSize.y,{
mother:this,ballNumber:b
});
b=this.generateRandomBallID();
this.balls[b]=ig.game.spawnEntity(EntityCharacterBall,this.footSpot+3.5*this.ballSize.x,this.tablePivot.y-0.5*this.ballSize.y,{
mother:this,ballNumber:b
});
this.updateTargetBall();
this.balls[0]&&
this.spawnCueStick();
try{
ig.soundHandler.playSound(ig.soundHandler.SOUNDID.PoolSounds_SoundRack)
}catch(c){
console.log(c)
}this.currentRackStartTime=this.gameTimer.delta();
ig.game.sortEntitiesDeferred()
},resetStats:function(){
this.canPlaceCueBall=!0;
this.cueBallInHand=!1;
this.currentRackStats={
shotsMade:0,legalContacts:0,ballsPotted:0
};
this.isIdle=!1
},summarizeStats:function(){
this.gameStats.shotsMade+=this.currentRackStats.shotsMade;
this.gameStats.legalContacts+=this.currentRackStats.legalContacts;

this.gameStats.ballsPotted+=this.currentRackStats.ballsPotted;
this.gameStats.shotsMade&&(this.gameStats.legalContacts&&(this.gameStats.accuracy=100*(this.gameStats.legalContacts/this.gameStats.shotsMade)),this.gameStats.totalAimTime&&(this.gameStats.aimTimePerShot=this.gameStats.totalAimTime/this.gameStats.shotsMade));
this.resetStats()
},updateTargetBall:function(){
this.targetBall=null;
this.targetBallHintAlpha.cur=this.targetBallHintAlpha.max;
for(var b=1;
b<this.balls.length&&!this.targetBall;
b++)this.balls[b]&&
!this.balls[b].isPotted&&(this.targetBall=this.balls[b]);
return this.targetBall
},generateRandomBallID:function(){
var b=Math.floor(10*Math.random());
return this.balls[b]||0===b||1===b||9===b?this.generateRandomBallID():b
},spawnCueStick:function(){
this.balls[0]&&!this.balls[0].cueBallInHand&&!this.cueStick&&(this.cueStick=ig.game.spawnEntity(EntityCueStick,this.balls[0].pos.x,this.balls[0].pos.y,{
mother:this,isVisible:!1
}))
},checkIdling:function(){
if(this.gameStarted){
this.cueStick&&this.cueStick.hide();

for(var b=!0,c=0;
c<this.balls.length&&b&&!this.cueBallInHand;
c++)this.balls[c]&&!this.balls[c].isIdle()&&(b=!1);
b&&this.enterIdleMode()
}
},enterIdleMode:function(){
!this.isIdle&&!this.cueBallInHand&&(this.isIdle=!0,this.gameEnded||(this.aimStartTime=this.gameTimer.delta(),this.targetBall?this.balls[9]?(this.balls[0]||this.resetCueBall(),this.cueStick.show()):this.isLegalStroke&&this.balls[0]?this.endCurrentRack():(this.resetCueBall(),this.resetNineBall(),this.cueStick.show()):this.balls[0]?this.isLegalStroke?
this.endCurrentRack():(this.resetNineBall(),this.cueStick.show()):(this.resetCueBall(),this.resetNineBall(),this.cueStick.show())))
},endCurrentRack:function(){
this.cueStick.hide();
if(!this.gameEnded){
for(var b=1;
9>=b;
b++)if(this.balls[b]){
if(!this.endTimer)return this.endTimer=new ig.Timer(0.25);
var c=2E3;
this.scoreBuffer+=c;
ig.game.spawnEntity(EntityScoreText,this.balls[b].body.GetPosition().x/Box2D.SCALE,this.balls[b].body.GetPosition().y/Box2D.SCALE,{
score:c
});
try{
ig.soundHandler.playSound(ig.soundHandler.SOUNDID.PoolSounds_SoundScore)
}catch(d){
console.log(d)
}this.balls[b].kill();

this.endTimer&&0<=this.endTimer.delta()&&(this.endTimer=null)
}if(this.currentRackStats.legalContacts&&this.currentRackStats.shotsMade===this.currentRackStats.legalContacts){
c=5E3;
this.scoreBuffer+=c;
ig.game.spawnEntity(EntityScoreText,this.tablePivot.x,this.tablePivot.y-6,{
score:_STRINGS.Game.Flawless
});
ig.game.spawnEntity(EntityScoreText,this.tablePivot.x,this.tablePivot.y+18,{
score:c
});
try{
ig.soundHandler.playSound(ig.soundHandler.SOUNDID.PoolSounds_SoundFlawless)
}catch(g){
console.log(g)
}
}this.gameStats.fastestRack=
this.gameStats.fastestRack?Math.min(this.gameStats.fastestRack,this.gameTimer.delta()-this.currentRackStartTime):this.gameTimer.delta()-this.currentRackStartTime;
this.currentRackStartTime=null;
this.gameStats.ballsPotted++;
this.gameStats["9BallsPotted"]++;
this.summarizeStats();
this.setUpRack()
}
},isOccupied:function(b,c){
if(b<=this.tablePlayingArea.x1+this.ballSize.x||b>=this.tablePlayingArea.x2-this.ballSize.x||c<=this.tablePlayingArea.y1+this.ballSize.y||c>=this.tablePlayingArea.y2-this.ballSize.y)return!0;

for(var d=!1,g=0;
g<this.balls.length&&!d;
g++)if(this.balls[g]&&this.balls[g]){
var e=this.balls[g].body.GetPosition().x/Box2D.SCALE-b,j=this.balls[g].body.GetPosition().y/Box2D.SCALE-c;
Math.sqrt(e*e+j*j)<=2+0.5*(this.ballSize.x+this.ballSize.y)&&(d=!0)
}return d
},resetNineBall:function(){
for(var b=this.footSpot,c=this.tablePivot.y,d=0.125*(this.ballSize.x+this.ballSize.y),g=1,e=0,j=0;
this.isOccupied(b,c)&&99999>j;
)j++,e++,360<e&&(d+=0.125*(this.ballSize.x+this.ballSize.y),e=g=0),b=this.footSpot+d*Math.cos(g.toRad()),
c=this.tablePivot.y+d*Math.sin(g.toRad()),g+=1;
this.balls[9]||(this.getBallFromChute(9),this.balls[9]=ig.game.spawnEntity(EntityCharacterBall,b-0.5*this.ballSize.x,c-0.5*this.ballSize.y,{
mother:this,ballNumber:9
}));
this.updateTargetBall();
ig.game.sortEntitiesDeferred()
},_CPU_Play:function(){
this.cueStick.aimPos={
x:this.targetBall.body.GetPosition().x,y:this.targetBall.body.GetPosition().y
};
return this.cueStick.isDragging?this.cueStick.pullStrength.cur!==this.cueStick.pullStrength.max?this.cueStick.pullStrength.cur+=
5:this.cueStick.stroke():this.cueStick.isDragging=!0
},update:function(){
this.parent();
this.scoreBuffer&&(ig.game.score+=100,this.scoreBuffer=Math.max(0,this.scoreBuffer-100));
this.isIdle||this.checkIdling();
this.endTimer&&0<=this.endTimer.delta()&&this.endCurrentRack();
this.gameTimer&&0<=this.gameTimer.delta()&&(this.endGame(),this.gameTimer=null)
},formatTime:function(b){
if(isNaN(b))return this.capitaliseFirstLetter(b);
var c=Math.floor(b/60)%60;
b%=60;
10>c&&(c="0"+c);
10>b&&(b="0"+b);
return c+":"+b
},
resetCueBall:function(){
for(var b=this.tablePivot.x,c=this.tablePivot.y,d=0.125*(this.ballSize.x+this.ballSize.y),g=1,e=0,j=0;
this.isOccupied(b,c)&&99999>j;
)j++,e++,360<e&&(d+=0.125*(this.ballSize.x+this.ballSize.y),e=g=0),b=this.tablePivot.x+d*Math.cos(g.toRad()),c=this.tablePivot.y+d*Math.sin(g.toRad()),g+=1;
this.balls[0]||(this.getBallFromChute(0),this.balls[0]=ig.game.spawnEntity(EntityCharacterBall,b-0.5*this.ballSize.x,c-0.5*this.ballSize.y,{
mother:this,ballNumber:0
}));
ig.game.sortEntitiesDeferred()
},
drawCueBallInHandHint:function(){
this.balls&&this.balls[0]&&this.cueBallInHand?(ig.system.context.fillStyle=this.ballPlacementHintColor,this.ballPlacementHintAlpha.cur=this.ballPlacementHintAlpha.cur?Math.min(this.ballPlacementHintAlpha.max,this.ballPlacementHintAlpha.cur+this.ballPlacementHintAlpha.inc):this.ballPlacementHintAlpha.min,ig.system.context.globalAlpha=this.ballPlacementHintAlpha.cur,ig.system.context.fillRect(this.tablePlayingArea.x1-2,this.tablePlayingArea.y1-2,this.headString-this.tablePlayingArea.x1+
2,this.tablePlayingArea.y2-this.tablePlayingArea.y1+4)):this.ballPlacementHintAlpha.cur>this.ballPlacementHintAlpha.min&&(ig.system.context.fillStyle=this.ballPlacementHintColor,this.ballPlacementHintAlpha.cur=Math.max(this.ballPlacementHintAlpha.min,this.ballPlacementHintAlpha.cur-this.ballPlacementHintAlpha.inc),ig.system.context.globalAlpha=this.ballPlacementHintAlpha.cur,ig.system.context.fillRect(this.tablePlayingArea.x1-2,this.tablePlayingArea.y1-2,this.headString-this.tablePlayingArea.x1+2,
this.tablePlayingArea.y2-this.tablePlayingArea.y1+4))
},drawTargetBallHint:function(){
if(!this.isIdle&&!this.isSimulating)return this.targetBallHintAlpha.cur=this.targetBallHintAlpha.max;
if(this.targetBall){
if(!this.targetBall.isIdle())return this.targetBallHintAlpha.cur=this.targetBallHintAlpha.max;
ig.system.context.strokeStyle=this.targetBallHintColor;
this.targetBallHintAlpha.cur=this.targetBallHintAlpha.cur<this.targetBallHintAlpha.min?this.targetBallHintAlpha.max:this.targetBallHintAlpha.cur-this.targetBallHintAlpha.inc;

ig.system.context.globalAlpha=this.targetBallHintAlpha.cur.limit(0,1);
ig.system.context.lineWidth=0.12*(this.ballSize.x+this.ballSize.y);
ig.system.context.beginPath();
ig.system.context.arc(this.targetBall.body.GetPosition().x/Box2D.SCALE,this.targetBall.body.GetPosition().y/Box2D.SCALE,(0.5-0.25*ig.system.context.globalAlpha)*(this.ballSize.x+this.ballSize.y),0,2*Math.PI);
ig.system.context.stroke();
ig.system.context.closePath()
}
},drawBottomUI:function(){
for(var b=1;
9>=b;
b++)this.aimSlotConfig[b].alpha=
this.balls&&this.balls[b]?Math.min(1,this.aimSlotConfig[b].alpha+0.05):Math.max(0,this.aimSlotConfig[b].alpha-0.05),ig.system.context.globalAlpha=this.aimSlotConfig[b].alpha.limit(0,1),ig.system.context.globalAlpha&&ig.system.context.drawImage(this.ballAnim[b].image.data,0,0,20,20,this.aimSlotConfig[b].pos.x,this.aimSlotConfig[b].pos.y,27,27),ig.system.context.globalAlpha=1;
this.targetBall&&(ig.system.context.strokeStyle="#FFD200",ig.system.context.globalAlpha=1,ig.system.context.lineWidth=2,ig.system.context.beginPath(),
ig.system.context.arc(this.aimSlotConfig[this.targetBall.ballNumber].pos.x+14,this.aimSlotConfig[this.targetBall.ballNumber].pos.y+14,15,0,2*Math.PI),ig.system.context.stroke(),ig.system.context.closePath());
ig.system.context.globalAlpha=1;
ig.system.context.font="20px AvantGardeBookRegular";
ig.system.context.fillStyle="#FFFFFE";
ig.system.context.textAlign="center";
ig.system.context.fillText(this.gameTimer?this.formatTime(Math.abs(this.gameTimer.delta().ceil())):0,523,551);
ig.system.context.fillText(ig.game.score,
663.5,551)
},draw:function(){
ig.global.wm||(this.tableBackground.draw(0,0),this.drawCueBallInHandHint(),this.drawTargetBallHint(),this.drawBottomUI())
}
});
EntitySoundButton=EntityButton.extend({
zIndex:2,buttonImg:null,buttonTxt:null,offImg:new ig.Image("media/graphics/sprites/sound_off.png"),onImg:new ig.Image("media/graphics/sprites/sound_on.png"),init:function(b,c,d){
this.updateImage();
this.parent(b,c,d)
},idle:function(){
this.parent();
!this.locked&&ig.game.pointer.firstClick===this&&(this.locked=
this.isClicking=ig.game.pointer.firstClick=!1)
},clicked:function(){
this.parent();
!this.locked&&!ig.game.paused&&!this.mother.gameEnded&&(this.mother.cueStick.canUpdateAimPos=!1)
},update:function(){
this.parent();
this.updateImage()
},updateImage:function(){
this.buttonImg=ig.soundHandler.muted?this.offImg:this.onImg
},released:function(){
this.parent();
this.locked||(this.locked=!1,ig.game.playerStats.audioMuted=!ig.game.playerStats.audioMuted,ig.game.submitStats(),ig.soundHandler.updateAudio())
}
});
EntityPauseButton=
EntityButton.extend({
zIndex:2,buttonImg:new ig.Image("media/graphics/sprites/button_pause.png"),buttonTxt:null,init:function(b,c,d){
this.parent(b,c,d)
},idle:function(){
this.parent();
!this.locked&&ig.game.pointer.firstClick===this&&(this.locked=this.isClicking=ig.game.pointer.firstClick=!1)
},clicked:function(){
this.parent();
!this.locked&&!ig.game.paused&&!this.mother.gameEnded&&(this.mother.cueStick.canUpdateAimPos=!1)
},released:function(){
this.parent();
this.locked||(ig.game.paused?this.mother.resumeGame():
this.mother.pauseGame())
}
});
EntityObjectiveText=ig.Entity.extend({
animSheet:new ig.AnimationSheet("media/graphics/sprites/pool_game_objective_text.png",561,266),init:function(b,c,d){
this.parent(b,c,d);
this.animSheet&&(this.anims.idle=new ig.Animation(this.animSheet,0,[0],!0),this.currentAnim=this.anims.idle,this.currentAnim.alpha=1,this.size.x=this.animSheet.width,this.size.y=this.animSheet.height,this.pos.x-=0.5*this.size.x,this.pos.y-=0.5*this.size.y);
this.tween({
currentAnim:{
alpha:0.01
}
},1,{
delay:2,
onComplete:function(){
this.mother.startGame();
this.kill()
}.bind(this)
}).start()
}
})
});
ig.baked=!0;

ig.module("game.levels.game").requires("impact.image","game.entities.character-pocket","game.entities.gameArea").defines(function(){
LevelGame={
entities:[{
type:"EntityCharacterPocket",x:74,y:96
},{
type:"EntityCharacterPocket",x:381,y:96
},{
type:"EntityCharacterPocket",x:74,y:416
},{
type:"EntityCharacterPocket",x:381,y:416
},{
type:"EntityCharacterPocket",x:693,y:416
},{
type:"EntityCharacterPocket",x:693,y:96
},{
type:"EntityGameArea",x:-10,y:-10
}],layer:[{
name:"background",width:4,height:3,linkWithCollision:!1,
visible:1,tilesetName:"media/graphics/backgrounds/pool-gameplay.jpg",repeat:!1,preRender:!0,distance:"1",tilesize:200,foreground:!1,data:[[1,2,3,4],[5,6,7,8],[9,10,11,12]]
},{
name:"collision",width:200,height:150,linkWithCollision:!1,visible:1,tilesetName:"",repeat:!1,preRender:!1,distance:1,tilesize:4,foreground:!1,data:[[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,
0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,
0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,
0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,
0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,
0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,
0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,
0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,
0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,
1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,1,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,
0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,17,18,0,0,0,0,0,0,1,1,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,1,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,16,18,0,0,0,0,1,1,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,
0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,1,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,13,0,0,0,1,1,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,
0,0,0,1,44,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,8,0,0,1,1,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,1,55,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,
0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,30,0,1,1,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,
1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,27,27,28,0,0,0,0,0,0,0,41,0,1,1,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,1,24,0,0,0,0,0,0,1,1,1,0,0,0,0,0,0,0,0,0,0,0,0,0,
0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,1,24,0,0,0,0,0,30,1,1,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,
0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,1,1,0,0,0,0,0,41,1,1,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,
0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,1,1,0,0,0,0,0,52,1,1,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,
0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,1,1,0,0,0,0,0,0,1,1,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,1,1,0,0,0,0,0,0,1,1,0,0,0,0,0,0,0,0,0,
0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,1,1,1,1,1,1,1,1,1,1,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,1,1,1,1,1,1,1,1,1,1,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,1,1,0,0,0,0,0,0,1,1,0,0,0,0,0,0,0,0,1,1,1,1,1,1,1,1,1,1,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,1,1,1,0,0,0,
0,0,1,1,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,1,1,0,0,0,0,0,1,1,1,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,1,1,0,0,0,0,0,0,1,1,0,0,0,0,0,0,0,0,1,1,0,0,0,0,0,1,1,1,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,1,1,0,0,0,0,0,0,0,1,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,
0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,1,0,0,0,0,0,0,0,1,1,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,1,0,0,0,0,0,0,0,1,1,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,1,0,0,0,0,0,0,0,0,13,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,0,0,0,0,0,0,0,0,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,
1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,35,0,0,0,0,0,0,0,0,1,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,1,0,0,0,0,0,0,0,0,0,13,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,31,0,0,0,0,0,0,0,0,0,0,0,30,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,
1,1,35,0,0,0,0,0,0,0,0,0,1,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,1,0,0,0,0,0,0,0,0,0,0,13,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,42,0,0,0,0,0,0,0,0,0,0,0,41,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,35,0,0,0,0,0,0,0,0,0,0,1,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,
0,1,0,0,0,0,0,0,0,0,0,0,0,13,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,53,0,0,0,0,0,0,0,0,0,0,0,52,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,35,0,0,0,0,0,0,0,0,0,0,0,1,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,1,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,
0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,1,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,1,1,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,
0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,1,1,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,1,1,1,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,
0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,1,1,1,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,1,1,1,1,24,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,2,1,1,1,1,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,
0,0,0,0,0,0,0,0,0,1,24,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,2,1,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,1,1,24,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,
0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,2,1,1,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,1,1,1,24,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,
0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,2,1,1,1,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,1,1,1,1,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,
0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,1,1,1,1,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,1,1,1,1,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,1,1,1,1,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,
0,0,0,0,0,0,0,0,0,0,0,0,1,1,1,1,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,1,1,1,1,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,1,1,1,1,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,
0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,1,1,1,1,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,1,1,1,1,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,
0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,1,1,1,1,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,1,1,1,1,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,
0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,1,1,1,1,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,1,1,1,1,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,1,1,1,1,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,
0,0,0,0,0,0,0,0,0,0,0,0,0,1,1,1,1,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,1,1,1,1,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,1,1,1,1,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,
0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,1,1,1,1,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,1,1,1,1,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,
0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,1,1,1,1,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,1,1,1,1,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,
0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,1,1,1,1,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,1,1,1,1,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,1,1,1,1,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,
0,0,0,0,0,0,0,0,0,0,0,0,0,0,1,1,1,1,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,1,1,1,1,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,1,1,1,1,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,
0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,1,1,1,1,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,1,1,1,1,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,
0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,1,1,1,1,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,1,1,1,1,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,
0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,1,1,1,1,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,1,1,1,1,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,1,1,1,1,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,
0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,1,1,1,1,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,1,1,1,1,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,1,1,1,1,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,
0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,1,1,1,1,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,1,1,1,1,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,
0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,1,1,1,1,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,1,1,1,1,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,
0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,1,1,1,1,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,1,1,1,1,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,1,1,1,1,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,
0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,1,1,1,1,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,1,1,1,1,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,1,1,1,1,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,
0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,1,1,1,1,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,1,1,1,1,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,
0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,1,1,1,1,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,1,1,1,1,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,
0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,1,1,1,1,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,1,1,1,1,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,1,1,1,1,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,
0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,1,1,1,1,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,1,1,1,1,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,1,1,1,1,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,
0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,1,1,1,1,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,1,1,1,1,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,
0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,1,1,1,1,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,1,1,1,1,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,
0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,1,1,1,1,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,1,1,1,1,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,1,1,1,1,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,
0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,1,1,1,1,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,1,1,1,1,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,1,1,1,1,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,
0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,1,1,1,1,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,1,1,1,1,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,
0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,1,1,1,1,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,1,1,1,1,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,
0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,1,1,1,1,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,1,1,1,1,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,1,1,1,1,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,
0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,1,1,1,1,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,1,1,1,1,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,1,1,1,1,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,
0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,1,1,1,1,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,1,1,1,1,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,
0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,1,1,1,1,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,1,1,1,1,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,
0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,1,1,1,1,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,1,1,1,1,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,1,1,1,1,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,
0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,1,1,1,1,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,1,1,1,1,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,1,1,1,1,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,
0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,1,1,1,1,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,1,1,1,1,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,
0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,1,1,1,1,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,1,1,1,1,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,
0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,1,1,1,1,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,1,1,1,1,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,1,1,1,1,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],
[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,1,1,1,1,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,1,1,1,1,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,1,1,1,1,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,
0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,1,1,1,1,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,1,1,1,1,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,
0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,1,1,1,1,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,1,1,1,1,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,
0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,1,1,1,1,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,1,1,1,1,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,1,1,1,1,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,
0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,1,1,1,1,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,1,1,1,1,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,1,1,1,1,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,
0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,1,1,1,1,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,1,1,1,1,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,
0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,1,1,1,1,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,1,1,1,1,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,
0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,1,1,1,1,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,1,1,1,1,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,1,1,1,1,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,
0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,1,1,1,1,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,1,1,1,1,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,1,1,1,1,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,
0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,1,1,1,1,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,1,1,1,1,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,
0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,1,1,1,1,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,1,1,1,1,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,
0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,1,1,1,1,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,1,1,1,1,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,1,1,1,1,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,
0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,1,1,1,1,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,1,1,1,1,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,1,1,1,1,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,
0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,1,1,1,1,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,1,1,1,35,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,
0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,13,1,1,1,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,1,1,35,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,
0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,13,1,1,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,1,35,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,13,1,0,0,0,0,0,0,0,0,0,0,0,0,0,
0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,1,1,1,1,35,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,13,1,1,1,1,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,1,1,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,
0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,1,1,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,1,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,
0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,1,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,1,0,0,0,0,0,0,0,0,0,0,0,2,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,33,0,0,0,0,0,0,0,0,0,0,0,0,54,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,
1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,24,0,0,0,0,0,0,0,0,0,0,0,1,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,1,0,0,0,0,0,0,0,0,0,0,2,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,44,0,0,0,0,0,0,0,0,0,0,0,32,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,24,0,0,0,0,0,0,0,0,0,0,1,0,0,0,0,
0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,1,0,0,0,0,0,0,0,0,0,2,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,55,0,0,0,0,0,0,0,0,0,0,0,43,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,24,0,0,0,0,0,0,0,0,0,1,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,1,0,0,0,0,0,0,0,0,2,1,1,1,1,1,1,1,
1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,0,0,0,0,0,0,0,0,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,24,0,0,0,0,0,0,0,0,1,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,1,1,0,0,0,0,0,0,0,1,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,
0,0,0,0,0,0,0,0,0,0,0,0,1,0,0,0,0,0,0,0,0,1,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,1,0,0,0,0,0,0,0,1,1,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,1,1,1,0,0,0,0,0,1,1,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,1,1,0,0,0,0,0,0,1,1,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,
0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,1,1,0,0,0,0,0,1,1,1,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,1,1,1,1,1,1,1,1,1,1,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,1,1,1,1,1,1,1,1,1,1,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,1,1,1,1,1,1,1,1,1,1,
0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,
0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,
0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,
0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,
0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,
0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,
0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,
0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,
0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,
0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,
0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,
0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,
0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,
0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,
0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,
0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,
0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,
0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,
0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,
0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,
0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,
0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,
0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,
0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,
0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,
0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,
0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,
0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,
0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0]]
}]
};
LevelGameResources=[new ig.Image("media/graphics/backgrounds/pool-gameplay.jpg")]
});

ig.baked=!0;

ig.module("game.main").requires("impact.game","plugins.splash-loader","plugins.tween","plugins.url-parameters","plugins.jukebox","plugins.director","plugins.impact-storage","plugins.branding.splash","game.entities.branding-logo-placeholder","game.entities.branding-logo","game.entities.button-more-games","game.entities.pointer","game.entities.pointer-selector","game.entities.select","game.levels.opening","game.levels.mainMenu","game.levels.howToPlay","game.levels.game").defines(function(){
MyGame=ig.Box2DGame.extend({
score:0,
time:300,gravity:0,gameStart:!0,box2dPaused:!1,init:function(){
this.initSfx();
this.setupControls();
this.setupLocalStorage();
this.removeLoadingWheel();
this.injectMobileLink();
this.setupURLParameters();
this.finalize()
},initSfx:function(){

},finalize:function(){
ig.ua.mobile?ig.game.showOverlay(["play"]):ig.game.startGame();
sizeHandler()
},injectMobileLink:function(){
$("#play").attr("onclick","ig.game.pressPlay();
ig.soundHandler.staticSound.play();
")
},removeLoadingWheel:function(){
try{
$("#ajaxbar").css("background",
"none")
}catch(b){
console.log(b)
}
},showDebugMenu:function(){
console.log("showing debug menu ...");
ig.Entity._debugShowBoxes=!0;
$(".ig_debug").show()
},setupLocalStorage:function(){
try{
this.storage=new ig.Storage
}catch(b){

}if(this.storage)if(this.playerStats||this.resetPlayerStats(),this.storage.isSet("playerStats-9ballpool")){
for(var d in this.storage.get("playerStats-9ballpool"))if(!(d in this.playerStats))return console.log("error loading"),this.submitStats();
for(var g in this.storage.get("playerStats-9ballpool"))this.playerStats[g]=
this.storage.get("playerStats-9ballpool")[g]
}else console.log("no localstorage before, creating..."),this.submitStats();
ig.soundHandler&&ig.soundHandler.updateAudio()
},setupDesktopMusic:function(){

},startGame:function(){
this.director=new ig.Director(this,[LevelOpening,LevelMainMenu,LevelHowToPlay,LevelGame]);
this.director.loadLevel(this.director.currentLevel);
this.spawnGamePointer();
ig.soundHandler.playBackgroundMusic()
},spawnGamePointer:function(){
var b=ig.game.getEntitiesByType(EntityPointer).length;

if(b){
if(1<b)for(;
1<ig.game.getEntitiesByType(EntityPointer).length;
)ig.game.getEntitiesByType(EntityPointer)[0].kill()
}else return ig.game.pointer=ig.game.spawnEntity(EntityPointerSelector,50,50);
return ig.game.pointer=ig.game.getEntitiesByType(EntityPointer)[0]
},playBackgroundMusic:function(){
ig.ua.mobile?this.pausePosition&&ig.game.jukebox.player.resume(this.pausePosition):ig.music.play()
},stopBackgroundMusic:function(){
ig.ua.mobile?this.pausePosition=ig.game.jukebox.player.pause():ig.music.pause()
},
fpsCount:function(){
this.fpsTimer||(this.fpsTimer=new ig.Timer(1));
this.fpsTimer&&0>this.fpsTimer.delta()?null!=this.fpsCounter?this.fpsCounter++:this.fpsCounter=0:(ig.game.fps=this.fpsCounter,this.fpsCounter=0,this.fpsTimer.reset())
},endGame:function(){
console.log("End game");
this.stopBackgroundMusic()
},resetPlayerStats:function(){
this.playerStats={
playedTutorial:!1,audioMuted:!1
}
},submitStats:function(){
console.log("playerStats saved");
var b=this.playerStats;
try{
this.storage.set("playerStats-9ballpool",
b)
}catch(d){
"QUOTA_EXCEEDED_ERR"==d.name.toUpperCase()&&console.log("localstorage is not available")
}
},setupControls:function(){
ig.input.unbindAll();
ig.input.initMouse();
ig.input.bind(ig.KEY.MOUSE1,"click")
},setupURLParameters:function(){
this.setupURLParameters=new ig.UrlParameters
},pressPlay:function(){
this.hideOverlay(["play"]);
this.startGame();
ig.ua.mobile&&_SETTINGS.Ad.Mobile.Footer.Enabled&&MobileAdInGameFooter.Initialize();
ig.ua.mobile&&_SETTINGS.Ad.Mobile.Header.Enabled&&MobileAdInGameHeader.Initialize()
},
pauseGame:function(){
ig.system.stopRunLoop.call(ig.system);
console.log("Game Paused")
},resumeGame:function(){
ig.system.startRunLoop.call(ig.system);
console.log("Game Resumed")
},showOverlay:function(b){
for(i=0;
i<b.length;
i++)$("#"+b[i]).show(),document.getElementById(b[i]).style.visibility="visible"
},hideOverlay:function(b){
for(i=0;
i<b.length;
i++)$("#"+b[i]).hide(),document.getElementById(b[i]).style.visibility="hidden"
},stopAllSounds:function(){
for(i=0;
i<ig.resources.length;
i++)ig.resources[i].multiChannel&&
ig.resources[i].stop();
console.log("all sounds stopped")
},update:function(){
if(this.paused)for(var b=0;
b<this.entities.length;
b++)this.entities[b].ignorePause&&this.entities[b].update(),ig.game.checkEntities();
else this.parent(),ig.ua.mobile&&ig.soundHandler&&ig.soundHandler.forceLoopBGM()
},draw:function(){
this.parent()
},drawDebug:function(){
if(!ig.global.wm&&(this.debugEnable(),this.viewDebug&&(ig.system.context.fillStyle="#000000",ig.system.context.globalAlpha=0.35,ig.system.context.fillRect(0,
0,ig.system.width/4,ig.system.height),ig.system.context.globalAlpha=1,this.debug&&0<this.debug.length)))for(i=0;
i<this.debug.length;
i++)ig.system.context.font="10px Arial",ig.system.context.fillStyle="#ffffff",ig.system.context.fillText(this.debugLine-this.debug.length+i+": "+this.debug[i],10,50+10*i)
},debugCL:function(b){
this.debug?(50>this.debug.length||this.debug.splice(0,1),this.debug.push(b),this.debugLine++):(this.debug=[],this.debugLine=1,this.debug.push(b));
console.log(b)
},debugEnable:function(){
ig.input.pressed("click")&&
(this.debugEnableTimer=new ig.Timer(2));
this.debugEnableTimer&&0>this.debugEnableTimer.delta()?ig.input.released("click")&&(this.debugEnableTimer=null):this.debugEnableTimer&&0<this.debugEnableTimer.delta()&&(this.debugEnableTimer=null,this.viewDebug=this.viewDebug?!1:!0)
}
});
var b=getQueryVariable("device");
if(b)switch(b){
case "mobile":console.log("serving mobile version ...");
ig.ua.mobile=!0;
break;
case "desktop":console.log("serving desktop version ...");
ig.ua.mobile=!1;
break;
default:console.log("serving universal version ...")
}else console.log("serving universal version ...");

if(b=getQueryVariable("force-rotate"))switch(b){
case "portrait":console.log("force rotate to portrait");
window.orientation=0;
break;
case "landscape":console.log("force rotate to horizontal");
window.orientation=90;
break;
default:alert("wrong command/type in param force-rotate. Defaulting value to portrait"),window.orientation=0
}ig.ua.mobile?(ig.Sound.enabled=!1,ig.main("#canvas",MyGame,60,mobileWidth,mobileHeight,1,ig.SplashLoader)):ig.main("#canvas",MyGame,60,desktopWidth,desktopHeight,1,ig.SplashLoader);

ig.ua.mobile&&orientationHandler();
sizeHandler();
fixSamsungHandler()
});

