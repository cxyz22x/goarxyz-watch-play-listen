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
Loading:"Loading",LogoLine1:"",LogoLine2:"",LogoLine3:""
},Game:{
SelectPlayer:"Select Player",Win:"You win!",Lose:"You lose!",Score:"Score",Time:"Time",Timeup:"TIME'S UP",Maxclick:"Exceeded maximum<br> attempts",
FirstHint:"Your Time Will Be Reduced<br> When You Use Hints"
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
function d(b,n,z){
if(z===c&&1===b.nodeType)if(z="data-"+n.replace(tc,"-$1").toLowerCase(),z=b.getAttribute(z),"string"==typeof z){
try{
z="true"===z?!0:"false"===z?!1:"null"===z?null:+z+""===z?+z:uc.test(z)?f.parseJSON(z):z
}catch(d){

}f.data(b,n,z)
}else z=c;
return z
}function e(b){
for(var n in b)if(!("data"===n&&f.isEmptyObject(b[n]))&&"toJSON"!==n)return!1;
return!0
}function j(){
return!1
}function m(){
return!0
}function s(b){
return!b||!b.parentNode||11===b.parentNode.nodeType
}function r(b,
n){
do b=b[n];
while(b&&1!==b.nodeType);
return b
}function g(b,n,c){
n=n||0;
if(f.isFunction(n))return f.grep(b,function(b,u){
return!!n.call(b,u,b)===c
});
if(n.nodeType)return f.grep(b,function(b){
return b===n===c
});
if("string"==typeof n){
var d=f.grep(b,function(b){
return 1===b.nodeType
});
if(vc.test(n))return f.filter(n,d,!c);
n=f.filter(n,d)
}return f.grep(b,function(b){
return 0<=f.inArray(b,n)===c
})
}function l(b){
var n=vb.split("|");
b=b.createDocumentFragment();
if(b.createElement)for(;
n.length;
)b.createElement(n.pop());

return b
}function p(b,n){
if(1===n.nodeType&&f.hasData(b)){
var c,d,g;
d=f._data(b);
var B=f._data(n,d),v=d.events;
if(v)for(c in delete B.handle,B.events={

},v){
d=0;
for(g=v[c].length;
d<g;
d++)f.event.add(n,c,v[c][d])
}B.data&&(B.data=f.extend({

},B.data))
}
}function q(b,n){
var c;
1===n.nodeType&&(n.clearAttributes&&n.clearAttributes(),n.mergeAttributes&&n.mergeAttributes(b),c=n.nodeName.toLowerCase(),"object"===c?(n.parentNode&&(n.outerHTML=b.outerHTML),f.support.html5Clone&&b.innerHTML&&!f.trim(n.innerHTML)&&
(n.innerHTML=b.innerHTML)):"input"===c&&wb.test(b.type)?(n.defaultChecked=n.checked=b.checked,n.value!==b.value&&(n.value=b.value)):"option"===c?n.selected=b.defaultSelected:"input"===c||"textarea"===c?n.defaultValue=b.defaultValue:"script"===c&&n.text!==b.text&&(n.text=b.text),n.removeAttribute(f.expando))
}function t(b){
return"undefined"!=typeof b.getElementsByTagName?b.getElementsByTagName("*"):"undefined"!=typeof b.querySelectorAll?b.querySelectorAll("*"):[]
}function y(b){
wb.test(b.type)&&(b.defaultChecked=
b.checked)
}function C(b,n){
if(n in b)return n;
for(var c=n.charAt(0).toUpperCase()+n.slice(1),f=n,d=xb.length;
d--;
)if(n=xb[d]+c,n in b)return n;
return f
}function E(b,n){
return b=n||b,"none"===f.css(b,"display")||!f.contains(b.ownerDocument,b)
}function H(b,n){
for(var c,d,g=[],B=0,v=b.length;
B<v;
B++)c=b[B],c.style&&(g[B]=f._data(c,"olddisplay"),n?(!g[B]&&"none"===c.style.display&&(c.style.display=""),""===c.style.display&&E(c)&&(g[B]=f._data(c,"olddisplay",ea(c.nodeName)))):(d=P(c,"display"),!g[B]&&
"none"!==d&&f._data(c,"olddisplay",d)));
for(B=0;
B<v;
B++)if(c=b[B],c.style&&(!n||"none"===c.style.display||""===c.style.display))c.style.display=n?g[B]||"":"none";
return b
}function D(b,n,c){
return(b=wc.exec(n))?Math.max(0,b[1]-(c||0))+(b[2]||"px"):n
}function F(b,n,c,d){
n=c===(d?"border":"content")?4:"width"===n?1:0;
for(var g=0;
4>n;
n+=2)"margin"===c&&(g+=f.css(b,c+fa[n],!0)),d?("content"===c&&(g-=parseFloat(P(b,"padding"+fa[n]))||0),"margin"!==c&&(g-=parseFloat(P(b,"border"+fa[n]+"Width"))||0)):(g+=
parseFloat(P(b,"padding"+fa[n]))||0,"padding"!==c&&(g+=parseFloat(P(b,"border"+fa[n]+"Width"))||0));
return g
}function aa(b,n,c){
var d="width"===n?b.offsetWidth:b.offsetHeight,g=!0,B=f.support.boxSizing&&"border-box"===f.css(b,"boxSizing");
if(0>=d||null==d){
d=P(b,n);
if(0>d||null==d)d=b.style[n];
if(ya.test(d))return d;
g=B&&(f.support.boxSizingReliable||d===b.style[n]);
d=parseFloat(d)||0
}return d+F(b,n,c||(B?"border":"content"),g)+"px"
}function ea(b){
if(Xa[b])return Xa[b];
var n=f("<"+b+">").appendTo(A.body),
c=n.css("display");
n.remove();
if("none"===c||""===c){
ma=A.body.appendChild(ma||f.extend(A.createElement("iframe"),{
frameBorder:0,width:0,height:0
}));
if(!na||!ma.createElement)na=(ma.contentWindow||ma.contentDocument).document,na.write("<!doctype html><html><body>"),na.close();
n=na.body.appendChild(na.createElement(b));
c=P(n,"display");
A.body.removeChild(ma)
}return Xa[b]=c,c
}function I(b,n,c,d){
var g;
if(f.isArray(n))f.each(n,function(n,f){
c||xc.test(b)?d(b,f):I(b+"["+("object"==typeof f?n:"")+"]",
f,c,d)
});
else if(!c&&"object"===f.type(n))for(g in n)I(b+"["+g+"]",n[g],c,d);
else d(b,n)
}function yb(b){
return function(n,c){
"string"!=typeof n&&(c=n,n="*");
var d,g,B=n.toLowerCase().split(ga),v=0,e=B.length;
if(f.isFunction(c))for(;
v<e;
v++)d=B[v],(g=/^\+/.test(d))&&(d=d.substr(1)||"*"),d=b[d]=b[d]||[],d[g?"unshift":"push"](c)
}
}function za(b,n,z,f,d,g){
d=d||n.dataTypes[0];
g=g||{

};
g[d]=!0;
var v;
d=b[d];
for(var e=0,l=d?d.length:0,j=b===Ya;
e<l&&(j||!v);
e++)v=d[e](n,z,f),"string"==typeof v&&(!j||g[v]?v=
c:(n.dataTypes.unshift(v),v=za(b,n,z,f,v,g)));
return(j||!v)&&!g["*"]&&(v=za(b,n,z,f,"*",g)),v
}function zb(b,n){
var z,d,g=f.ajaxSettings.flatOptions||{

};
for(z in n)n[z]!==c&&((g[z]?b:d||(d={

}))[z]=n[z]);
d&&f.extend(!0,b,d)
}function Ab(){
try{
return new b.XMLHttpRequest
}catch(u){

}
}function Bb(){
return setTimeout(function(){
Aa=c
},0),Aa=f.now()
}function Cb(b,n,c){
var d,g=0,B=Ba.length,v=f.Deferred().always(function(){
delete e.elem
}),e=function(){
for(var n=Aa||Bb(),n=Math.max(0,l.startTime+l.duration-n),
c=1-(n/l.duration||0),z=0,d=l.tweens.length;
z<d;
z++)l.tweens[z].run(c);
return v.notifyWith(b,[l,c,n]),1>c&&d?n:(v.resolveWith(b,[l]),!1)
},l=v.promise({
elem:b,props:f.extend({

},n),opts:f.extend(!0,{
specialEasing:{

}
},c),originalProperties:n,originalOptions:c,startTime:Aa||Bb(),duration:c.duration,tweens:[],createTween:function(n,c){
var z=f.Tween(b,l.opts,n,c,l.opts.specialEasing[n]||l.opts.easing);
return l.tweens.push(z),z
},stop:function(n){
for(var c=0,z=n?l.tweens.length:0;
c<z;
c++)l.tweens[c].run(1);

return n?v.resolveWith(b,[l,n]):v.rejectWith(b,[l,n]),this
}
});
n=l.props;
c=l.opts.specialEasing;
var j,p,q,m;
for(d in n)if(j=f.camelCase(d),p=c[j],q=n[d],f.isArray(q)&&(p=q[1],q=n[d]=q[0]),d!==j&&(n[j]=q,delete n[d]),(m=f.cssHooks[j])&&"expand"in m)for(d in q=m.expand(q),delete n[j],q)d in n||(n[d]=q[d],c[d]=p);
else c[j]=p;
for(;
g<B;
g++)if(d=Ba[g].call(l,b,n,l.opts))return d;
var t=l;
f.each(n,function(b,u){
for(var n=(sa[b]||[]).concat(sa["*"]),c=0,z=n.length;
c<z&&!n[c].call(t,b,u);
c++);

});
return f.isFunction(l.opts.start)&&
l.opts.start.call(b,l),f.fx.timer(f.extend(e,{
anim:l,queue:l.opts.queue,elem:b
})),l.progress(l.opts.progress).done(l.opts.done,l.opts.complete).fail(l.opts.fail).always(l.opts.always)
}function Q(b,n,c,d,f){
return new Q.prototype.init(b,n,c,d,f)
}function Ca(b,n){
var c,d={
height:b
},f=0;
for(n=n?1:0;
4>f;
f+=2-n)c=fa[f],d["margin"+c]=d["padding"+c]=b;
return n&&(d.opacity=d.width=b),d
}function Db(b){
return f.isWindow(b)?b:9===b.nodeType?b.defaultView||b.parentWindow:!1
}var Eb,Da,A=b.document,zc=b.location,
Ac=b.navigator,Bc=b.jQuery,Cc=b.$,Fb=Array.prototype.push,Z=Array.prototype.slice,Gb=Array.prototype.indexOf,Dc=Object.prototype.toString,Za=Object.prototype.hasOwnProperty,$a=String.prototype.trim,f=function(b,n){
return new f.fn.init(b,n,Eb)
},Ea=/[\-+]?(?:\d*\.|)\d+(?:[eE][\-+]?\d+|)/.source,Ec=/\S/,ga=/\s+/,Fc=/^[\s\uFEFF\xA0]+|[\s\uFEFF\xA0]+$/g,Gc=/^(?:[^#<]*(<[\w\W]+>)[^>]*$|#([\w\-]*)$)/,Hb=/^<(\w+)\s*\/?>(?:<\/\1>|)$/,Hc=/^[\],:{

}\s]*$/,Ic=/(?:^|:|,)(?:\s*\[)+/g,Jc=/\\(?:["\\\/bfnrt]|u[\da-fA-F]{
4
})/g,
Kc=/"[^"\\\r\n]*"|true|false|null|-?(?:\d\d*\.|)\d+(?:[eE][\-+]?\d+|)/g,Lc=/^-ms-/,Mc=/-([\da-z])/gi,Nc=function(b,n){
return(n+"").toUpperCase()
},Fa=function(){
A.addEventListener?(A.removeEventListener("DOMContentLoaded",Fa,!1),f.ready()):"complete"===A.readyState&&(A.detachEvent("onreadystatechange",Fa),f.ready())
},Ib={

};
f.fn=f.prototype={
constructor:f,init:function(b,n,z){
var d,g;
if(!b)return this;
if(b.nodeType)return this.context=this[0]=b,this.length=1,this;
if("string"==typeof b){
"<"===b.charAt(0)&&
">"===b.charAt(b.length-1)&&3<=b.length?d=[null,b,null]:d=Gc.exec(b);
if(d&&(d[1]||!n)){
if(d[1])return n=n instanceof f?n[0]:n,g=n&&n.nodeType?n.ownerDocument||n:A,b=f.parseHTML(d[1],g,!0),Hb.test(d[1])&&f.isPlainObject(n)&&this.attr.call(b,n,!0),f.merge(this,b);
if((n=A.getElementById(d[2]))&&n.parentNode){
if(n.id!==d[2])return z.find(b);
this.length=1;
this[0]=n
}return this.context=A,this.selector=b,this
}return!n||n.jquery?(n||z).find(b):this.constructor(n).find(b)
}return f.isFunction(b)?z.ready(b):
(b.selector!==c&&(this.selector=b.selector,this.context=b.context),f.makeArray(b,this))
},selector:"",jquery:"1.8.2",length:0,size:function(){
return this.length
},toArray:function(){
return Z.call(this)
},get:function(b){
return null==b?this.toArray():0>b?this[this.length+b]:this[b]
},pushStack:function(b,n,c){
b=f.merge(this.constructor(),b);
return b.prevObject=this,b.context=this.context,"find"===n?b.selector=this.selector+(this.selector?" ":"")+c:n&&(b.selector=this.selector+"."+n+"("+c+")"),b
},each:function(b,
n){
return f.each(this,b,n)
},ready:function(b){
return f.ready.promise().done(b),this
},eq:function(b){
return b=+b,-1===b?this.slice(b):this.slice(b,b+1)
},first:function(){
return this.eq(0)
},last:function(){
return this.eq(-1)
},slice:function(){
return this.pushStack(Z.apply(this,arguments),"slice",Z.call(arguments).join(","))
},map:function(b){
return this.pushStack(f.map(this,function(n,c){
return b.call(n,c,n)
}))
},end:function(){
return this.prevObject||this.constructor(null)
},push:Fb,sort:[].sort,splice:[].splice
};

f.fn.init.prototype=f.fn;
f.extend=f.fn.extend=function(){
var b,n,z,d,g,B,v=arguments[0]||{

},l=1,e=arguments.length,j=!1;
"boolean"==typeof v&&(j=v,v=arguments[1]||{

},l=2);
"object"!=typeof v&&!f.isFunction(v)&&(v={

});
for(e===l&&(v=this,--l);
l<e;
l++)if(null!=(b=arguments[l]))for(n in b)z=v[n],d=b[n],v!==d&&(j&&d&&(f.isPlainObject(d)||(g=f.isArray(d)))?(g?(g=!1,B=z&&f.isArray(z)?z:[]):B=z&&f.isPlainObject(z)?z:{

},v[n]=f.extend(j,B,d)):d!==c&&(v[n]=d));
return v
};
f.extend({
noConflict:function(u){
return b.$===
f&&(b.$=Cc),u&&b.jQuery===f&&(b.jQuery=Bc),f
},isReady:!1,readyWait:1,holdReady:function(b){
b?f.readyWait++:f.ready(!0)
},ready:function(b){
if(!(!0===b?--f.readyWait:f.isReady)){
if(!A.body)return setTimeout(f.ready,1);
f.isReady=!0;
!0!==b&&0<--f.readyWait||(Da.resolveWith(A,[f]),f.fn.trigger&&f(A).trigger("ready").off("ready"))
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
if(b.constructor&&!Za.call(b,"constructor")&&!Za.call(b.constructor.prototype,"isPrototypeOf"))return!1
}catch(n){
return!1
}for(var d in b);
return d===c||Za.call(b,d)
},isEmptyObject:function(b){
for(var n in b)return!1;
return!0
},error:function(b){
throw Error(b);

},parseHTML:function(b,n,c){
var d;
return!b||"string"!=typeof b?null:
("boolean"==typeof n&&(c=n,n=0),n=n||A,(d=Hb.exec(b))?[n.createElement(d[1])]:(d=f.buildFragment([b],n,c?null:[]),f.merge([],(d.cacheable?f.clone(d.fragment):d.fragment).childNodes)))
},parseJSON:function(u){
if(!u||"string"!=typeof u)return null;
u=f.trim(u);
if(b.JSON&&b.JSON.parse)return b.JSON.parse(u);
if(Hc.test(u.replace(Jc,"@").replace(Kc,"]").replace(Ic,"")))return(new Function("return "+u))();
f.error("Invalid JSON: "+u)
},parseXML:function(u){
var n,d;
if(!u||"string"!=typeof u)return null;
try{
b.DOMParser?
(d=new DOMParser,n=d.parseFromString(u,"text/xml")):(n=new ActiveXObject("Microsoft.XMLDOM"),n.async="false",n.loadXML(u))
}catch(g){
n=c
}return(!n||!n.documentElement||n.getElementsByTagName("parsererror").length)&&f.error("Invalid XML: "+u),n
},noop:function(){

},globalEval:function(u){
u&&Ec.test(u)&&(b.execScript||function(u){
b.eval.call(b,u)
})(u)
},camelCase:function(b){
return b.replace(Lc,"ms-").replace(Mc,Nc)
},nodeName:function(b,c){
return b.nodeName&&b.nodeName.toLowerCase()===c.toLowerCase()
},
each:function(b,n,d){
var g,O=0,l=b.length,v=l===c||f.isFunction(b);
if(d)if(v)for(g in b){
if(!1===n.apply(b[g],d))break
}else for(;
O<l&&!1!==n.apply(b[O++],d);
);
else if(v)for(g in b){
if(!1===n.call(b[g],g,b[g]))break
}else for(;
O<l&&!1!==n.call(b[O],O,b[O++]);
);
return b
},trim:$a&&!$a.call("\ufeff\u00a0")?function(b){
return null==b?"":$a.call(b)
}:function(b){
return null==b?"":(b+"").replace(Fc,"")
},makeArray:function(b,c){
var d,g=c||[];
return null!=b&&(d=f.type(b),null==b.length||"string"===d||"function"===
d||"regexp"===d||f.isWindow(b)?Fb.call(g,b):f.merge(g,b)),g
},inArray:function(b,c,d){
var f;
if(c){
if(Gb)return Gb.call(c,b,d);
f=c.length;
for(d=d?0>d?Math.max(0,f+d):d:0;
d<f;
d++)if(d in c&&c[d]===b)return d
}return-1
},merge:function(b,n){
var d=n.length,f=b.length,g=0;
if("number"==typeof d)for(;
g<d;
g++)b[f++]=n[g];
else for(;
n[g]!==c;
)b[f++]=n[g++];
return b.length=f,b
},grep:function(b,c,d){
var f,g=[],l=0,v=b.length;
for(d=!!d;
l<v;
l++)f=!!c(b[l],l),d!==f&&g.push(b[l]);
return g
},map:function(b,n,d){
var g,
O,l=[],v=0,e=b.length;
if(b instanceof f||e!==c&&"number"==typeof e&&(0<e&&b[0]&&b[e-1]||0===e||f.isArray(b)))for(;
v<e;
v++)g=n(b[v],v,d),null!=g&&(l[l.length]=g);
else for(O in b)g=n(b[O],O,d),null!=g&&(l[l.length]=g);
return l.concat.apply([],l)
},guid:1,proxy:function(b,n){
var d,g,O;
return"string"==typeof n&&(d=b[n],n=b,b=d),f.isFunction(b)?(g=Z.call(arguments,2),O=function(){
return b.apply(n,g.concat(Z.call(arguments)))
},O.guid=b.guid=b.guid||f.guid++,O):c
},access:function(b,n,d,g,O,l,v){
var e,j=null==
d,p=0,q=b.length;
if(d&&"object"==typeof d){
for(p in d)f.access(b,n,p,d[p],1,l,g);
O=1
}else if(g!==c){
e=v===c&&f.isFunction(g);
j&&(e?(e=n,n=function(b,u,c){
return e.call(f(b),c)
}):(n.call(b,g),n=null));
if(n)for(;
p<q;
p++)n(b[p],d,e?g.call(b[p],p,n(b[p],d)):g,v);
O=1
}return O?b:j?n.call(b):q?n(b[0],d):l
},now:function(){
return(new Date).getTime()
}
});
f.ready.promise=function(u){
if(!Da)if(Da=f.Deferred(),"complete"===A.readyState)setTimeout(f.ready,1);
else if(A.addEventListener)A.addEventListener("DOMContentLoaded",
Fa,!1),b.addEventListener("load",f.ready,!1);
else{
A.attachEvent("onreadystatechange",Fa);
b.attachEvent("onload",f.ready);
var c=!1;
try{
c=null==b.frameElement&&A.documentElement
}catch(d){

}c&&c.doScroll&&function O(){
if(!f.isReady){
try{
c.doScroll("left")
}catch(b){
return setTimeout(O,50)
}f.ready()
}
}()
}return Da.promise(u)
};
f.each("Boolean Number String Function Array Date RegExp Object".split(" "),function(b,c){
Ib["[object "+c+"]"]=c.toLowerCase()
});
Eb=f(A);
var Jb={

};
f.Callbacks=function(b){
var n;
if("string"==
typeof b){
if(!(n=Jb[b])){
n=b;
var d=Jb[n]={

};
n=(f.each(n.split(ga),function(b,u){
d[u]=!0
}),d)
}
}else n=f.extend({

},b);
b=n;
var g,l,e,v,j,p,q=[],m=!b.once&&[],t=function(c){
g=b.memory&&c;
l=!0;
p=v||0;
v=0;
j=q.length;
for(e=!0;
q&&p<j;
p++)if(!1===q[p].apply(c[0],c[1])&&b.stopOnFalse){
g=!1;
break
}e=!1;
q&&(m?m.length&&t(m.shift()):g?q=[]:r.disable())
},r={
add:function(){
if(q){
var c=q.length;
(function yc(c){
f.each(c,function(c,n){
var d=f.type(n);
"function"===d&&(!b.unique||!r.has(n))?q.push(n):n&&n.length&&"string"!==
d&&yc(n)
})
})(arguments);
e?j=q.length:g&&(v=c,t(g))
}return this
},remove:function(){
return q&&f.each(arguments,function(b,u){
for(var c;
-1<(c=f.inArray(u,q,c));
)q.splice(c,1),e&&(c<=j&&j--,c<=p&&p--)
}),this
},has:function(b){
return-1<f.inArray(b,q)
},empty:function(){
return q=[],this
},disable:function(){
return q=m=g=c,this
},disabled:function(){
return!q
},lock:function(){
return m=c,g||r.disable(),this
},locked:function(){
return!m
},fireWith:function(b,u){
return u=u||[],u=[b,u.slice?u.slice():u],q&&(!l||m)&&
(e?m.push(u):t(u)),this
},fire:function(){
return r.fireWith(this,arguments),this
},fired:function(){
return!!l
}
};
return r
};
f.extend({
Deferred:function(b){
var c=[["resolve","done",f.Callbacks("once memory"),"resolved"],["reject","fail",f.Callbacks("once memory"),"rejected"],["notify","progress",f.Callbacks("memory")]],d="pending",g={
state:function(){
return d
},always:function(){
return l.done(arguments).fail(arguments),this
},then:function(){
var b=arguments;
return f.Deferred(function(u){
f.each(c,function(c,
n){
var d=n[0],z=b[c];
l[n[1]](f.isFunction(z)?function(){
var b=z.apply(this,arguments);
b&&f.isFunction(b.promise)?b.promise().done(u.resolve).fail(u.reject).progress(u.notify):u[d+"With"](this===l?u:this,[b])
}:u[d])
});
b=null
}).promise()
},promise:function(b){
return null!=b?f.extend(b,g):g
}
},l={

};
return g.pipe=g.then,f.each(c,function(b,u){
var f=u[2],e=u[3];
g[u[1]]=f.add;
e&&f.add(function(){
d=e
},c[b^1][2].disable,c[2][2].lock);
l[u[0]]=f.fire;
l[u[0]+"With"]=f.fireWith
}),g.promise(l),b&&b.call(l,l),l
},
when:function(b){
var c=0,d=Z.call(arguments),g=d.length,l=1!==g||b&&f.isFunction(b.promise)?g:0,e=1===l?b:f.Deferred(),v=function(b,u,c){
return function(n){
u[b]=this;
c[b]=1<arguments.length?Z.call(arguments):n;
c===j?e.notifyWith(u,c):--l||e.resolveWith(u,c)
}
},j,p,q;
if(1<g){
j=Array(g);
p=Array(g);
for(q=Array(g);
c<g;
c++)d[c]&&f.isFunction(d[c].promise)?d[c].promise().done(v(c,q,d)).fail(e.reject).progress(v(c,p,j)):--l
}return l||e.resolveWith(q,d),e.promise()
}
});
var Oc=f,ab,N,Ga,ha,Ha,Ia,S,ia,Ja,bb,
ta,Kb,K=A.createElement("div");
K.setAttribute("className","t");
K.innerHTML="  <link/><table></table><a href='/a'>a</a><input type='checkbox'/>";
Ga=K.getElementsByTagName("*");
ha=K.getElementsByTagName("a")[0];
ha.style.cssText="top:1px;
float:left;
opacity:.5";
if(!Ga||!Ga.length)ab={

};
else{
Ha=A.createElement("select");
Ia=Ha.appendChild(A.createElement("option"));
S=K.getElementsByTagName("input")[0];
N={
leadingWhitespace:3===K.firstChild.nodeType,tbody:!K.getElementsByTagName("tbody").length,htmlSerialize:!!K.getElementsByTagName("link").length,
style:/top/.test(ha.getAttribute("style")),hrefNormalized:"/a"===ha.getAttribute("href"),opacity:/^0.5/.test(ha.style.opacity),cssFloat:!!ha.style.cssFloat,checkOn:"on"===S.value,optSelected:Ia.selected,getSetAttribute:"t"!==K.className,enctype:!!A.createElement("form").enctype,html5Clone:"<:nav></:nav>"!==A.createElement("nav").cloneNode(!0).outerHTML,boxModel:"CSS1Compat"===A.compatMode,submitBubbles:!0,changeBubbles:!0,focusinBubbles:!1,deleteExpando:!0,noCloneEvent:!0,inlineBlockNeedsLayout:!1,
shrinkWrapBlocks:!1,reliableMarginRight:!0,boxSizingReliable:!0,pixelPosition:!1
};
S.checked=!0;
N.noCloneChecked=S.cloneNode(!0).checked;
Ha.disabled=!0;
N.optDisabled=!Ia.disabled;
try{
delete K.test
}catch(Qd){
N.deleteExpando=!1
}!K.addEventListener&&K.attachEvent&&K.fireEvent&&(K.attachEvent("onclick",Kb=function(){
N.noCloneEvent=!1
}),K.cloneNode(!0).fireEvent("onclick"),K.detachEvent("onclick",Kb));
S=A.createElement("input");
S.value="t";
S.setAttribute("type","radio");
N.radioValue="t"===S.value;
S.setAttribute("checked",
"checked");
S.setAttribute("name","t");
K.appendChild(S);
ia=A.createDocumentFragment();
ia.appendChild(K.lastChild);
N.checkClone=ia.cloneNode(!0).cloneNode(!0).lastChild.checked;
N.appendChecked=S.checked;
ia.removeChild(S);
ia.appendChild(K);
if(K.attachEvent)for(bb in{
submit:!0,change:!0,focusin:!0
})Ja="on"+bb,(ta=Ja in K)||(K.setAttribute(Ja,"return;
"),ta="function"==typeof K[Ja]),N[bb+"Bubbles"]=ta;
ab=(f(function(){
var u,c,d,f,g=A.getElementsByTagName("body")[0];
g&&(u=A.createElement("div"),u.style.cssText=
"visibility:hidden;
border:0;
width:0;
height:0;
position:static;
top:0;
margin-top:1px",g.insertBefore(u,g.firstChild),c=A.createElement("div"),u.appendChild(c),c.innerHTML="<table><tr><td></td><td>t</td></tr></table>",d=c.getElementsByTagName("td"),d[0].style.cssText="padding:0;
margin:0;
border:0;
display:none",ta=0===d[0].offsetHeight,d[0].style.display="",d[1].style.display="none",N.reliableHiddenOffsets=ta&&0===d[0].offsetHeight,c.innerHTML="",c.style.cssText="box-sizing:border-box;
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
N.boxSizing=4===c.offsetWidth,N.doesNotIncludeMarginInBodyOffset=1!==g.offsetTop,b.getComputedStyle&&(N.pixelPosition="1%"!==(b.getComputedStyle(c,null)||{

}).top,N.boxSizingReliable="4px"===(b.getComputedStyle(c,null)||{
width:"4px"
}).width,f=A.createElement("div"),f.style.cssText=c.style.cssText="padding:0;
margin:0;
border:0;
display:block;
overflow:hidden;
",f.style.marginRight=f.style.width="0",c.style.width="1px",c.appendChild(f),N.reliableMarginRight=!parseFloat((b.getComputedStyle(f,null)||{

}).marginRight)),
"undefined"!=typeof c.style.zoom&&(c.innerHTML="",c.style.cssText="padding:0;
margin:0;
border:0;
display:block;
overflow:hidden;
width:1px;
padding:1px;
display:inline;
zoom:1",N.inlineBlockNeedsLayout=3===c.offsetWidth,c.style.display="block",c.style.overflow="visible",c.innerHTML="<div></div>",c.firstChild.style.width="5px",N.shrinkWrapBlocks=3!==c.offsetWidth,u.style.zoom=1),g.removeChild(u))
}),ia.removeChild(K),Ga=ha=Ha=Ia=S=ia=K=null,N)
}Oc.support=ab;
var uc=/(?:\{
[\s\S]*\
}|\[[\s\S]*\])$/,tc=/([A-Z])/g;

f.extend({
cache:{

},deletedIds:[],uuid:0,expando:"jQuery"+(f.fn.jquery+Math.random()).replace(/\D/g,""),noData:{
embed:!0,object:"clsid:D27CDB6E-AE6D-11cf-96B8-444553540000",applet:!0
},hasData:function(b){
return b=b.nodeType?f.cache[b[f.expando]]:b[f.expando],!!b&&!e(b)
},data:function(b,n,d,g){
if(f.acceptData(b)){
var l,e,v=f.expando,j="string"==typeof n,p=b.nodeType,q=p?f.cache:b,m=p?b[v]:b[v]&&v;
if(m&&q[m]&&(g||q[m].data)||!(j&&d===c)){
m||(p?b[v]=m=f.deletedIds.pop()||f.guid++:m=v);
q[m]||(q[m]={

},
p||(q[m].toJSON=f.noop));
if("object"==typeof n||"function"==typeof n)g?q[m]=f.extend(q[m],n):q[m].data=f.extend(q[m].data,n);
return l=q[m],g||(l.data||(l.data={

}),l=l.data),d!==c&&(l[f.camelCase(n)]=d),j?(e=l[n],null==e&&(e=l[f.camelCase(n)])):e=l,e
}
}
},removeData:function(b,c,d){
if(f.acceptData(b)){
var g,l,j,v=b.nodeType,p=v?f.cache:b,q=v?b[f.expando]:f.expando;
if(p[q]){
if(c&&(g=d?p[q]:p[q].data)){
f.isArray(c)||(c in g?c=[c]:(c=f.camelCase(c),c in g?c=[c]:c=c.split(" ")));
l=0;
for(j=c.length;
l<j;
l++)delete g[c[l]];

if(!(d?e:f.isEmptyObject)(g))return
}if(d||!(delete p[q].data,!e(p[q])))v?f.cleanData([b],!0):f.support.deleteExpando||p!=p.window?delete p[q]:p[q]=null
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
data:function(b,n){
var g,xa,l,e,v,j=this[0],p=0,q=null;
if(b===c){
if(this.length&&(q=f.data(j),1===j.nodeType&&!f._data(j,"parsedAttrs"))){
l=j.attributes;
for(v=
l.length;
p<v;
p++)e=l[p].name,e.indexOf("data-")||(e=f.camelCase(e.substring(5)),d(j,e,q[e]));
f._data(j,"parsedAttrs",!0)
}return q
}return"object"==typeof b?this.each(function(){
f.data(this,b)
}):(g=b.split(".",2),g[1]=g[1]?"."+g[1]:"",xa=g[1]+"!",f.access(this,function(n){
if(n===c)return q=this.triggerHandler("getData"+xa,[g[0]]),q===c&&j&&(q=f.data(j,b),q=d(j,b,q)),q===c&&g[1]?this.data(g[0]):q;
g[1]=n;
this.each(function(){
var c=f(this);
c.triggerHandler("setData"+xa,g);
f.data(this,b,n);
c.triggerHandler("changeData"+
xa,g)
})
},null,n,1<arguments.length,null,!1))
},removeData:function(b){
return this.each(function(){
f.removeData(this,b)
})
}
});
f.extend({
queue:function(b,c,d){
var g;
if(b)return c=(c||"fx")+"queue",g=f._data(b,c),d&&(!g||f.isArray(d)?g=f._data(b,c,f.makeArray(d)):g.push(d)),g||[]
},dequeue:function(b,c){
c=c||"fx";
var d=f.queue(b,c),g=d.length,l=d.shift(),e=f._queueHooks(b,c),v=function(){
f.dequeue(b,c)
};
"inprogress"===l&&(l=d.shift(),g--);
l&&("fx"===c&&d.unshift("inprogress"),delete e.stop,l.call(b,v,e));

!g&&e&&e.empty.fire()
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
queue:function(b,n){
var d=2;
return"string"!=typeof b&&(n=b,b="fx",d--),arguments.length<d?f.queue(this[0],b):n===c?this:this.each(function(){
var c=f.queue(this,b,n);
f._queueHooks(this,b);
"fx"===b&&"inprogress"!==c[0]&&f.dequeue(this,b)
})
},dequeue:function(b){
return this.each(function(){
f.dequeue(this,
b)
})
},delay:function(b,c){
return b=f.fx?f.fx.speeds[b]||b:b,c=c||"fx",this.queue(c,function(c,n){
var d=setTimeout(c,b);
n.stop=function(){
clearTimeout(d)
}
})
},clearQueue:function(b){
return this.queue(b||"fx",[])
},promise:function(b,n){
var d,g=1,l=f.Deferred(),e=this,v=this.length,j=function(){
--g||l.resolveWith(e,[e])
};
"string"!=typeof b&&(n=b,b=c);
for(b=b||"fx";
v--;
)(d=f._data(e[v],b+"queueHooks"))&&d.empty&&(g++,d.empty.add(j));
return j(),l.promise(n)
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
}catch(n){

}
})
},addClass:function(b){
var c,d,g,l,e,v,j;
if(f.isFunction(b))return this.each(function(c){
f(this).addClass(b.call(this,c,this.className))
});
if(b&&"string"==typeof b){
c=b.split(ga);
d=0;
for(g=this.length;
d<g;
d++)if(l=this[d],1===l.nodeType)if(!l.className&&1===c.length)l.className=b;
else{
e=" "+l.className+" ";
v=0;
for(j=c.length;
v<j;
v++)0>e.indexOf(" "+c[v]+" ")&&(e+=c[v]+" ");
l.className=f.trim(e)
}
}return this
},removeClass:function(b){
var n,
d,g,l,e,v,j;
if(f.isFunction(b))return this.each(function(c){
f(this).removeClass(b.call(this,c,this.className))
});
if(b&&"string"==typeof b||b===c){
n=(b||"").split(ga);
v=0;
for(j=this.length;
v<j;
v++)if(g=this[v],1===g.nodeType&&g.className){
d=(" "+g.className+" ").replace(Nb," ");
l=0;
for(e=n.length;
l<e;
l++)for(;
0<=d.indexOf(" "+n[l]+" ");
)d=d.replace(" "+n[l]+" "," ");
g.className=b?f.trim(d):""
}
}return this
},toggleClass:function(b,c){
var d=typeof b,g="boolean"==typeof c;
return f.isFunction(b)?this.each(function(d){
f(this).toggleClass(b.call(this,
d,this.className,c),c)
}):this.each(function(){
if("string"===d)for(var l,e=0,v=f(this),j=c,p=b.split(ga);
l=p[e++];
)j=g?j:!v.hasClass(l),v[j?"addClass":"removeClass"](l);
else if("undefined"===d||"boolean"===d)this.className&&f._data(this,"__className__",this.className),this.className=this.className||!1===b?"":f._data(this,"__className__")||""
})
},hasClass:function(b){
b=" "+b+" ";
for(var c=0,d=this.length;
c<d;
c++)if(1===this[c].nodeType&&0<=(" "+this[c].className+" ").replace(Nb," ").indexOf(b))return!0;

return!1
},val:function(b){
var n,d,g,l=this[0];
if(arguments.length)return g=f.isFunction(b),this.each(function(d){
var z,l=f(this);
if(1===this.nodeType&&(g?z=b.call(this,d,l.val()):z=b,null==z?z="":"number"==typeof z?z+="":f.isArray(z)&&(z=f.map(z,function(b){
return null==b?"":b+""
})),n=f.valHooks[this.type]||f.valHooks[this.nodeName.toLowerCase()],!n||!("set"in n)||n.set(this,z,"value")===c))this.value=z
});
if(l)return n=f.valHooks[l.type]||f.valHooks[l.nodeName.toLowerCase()],n&&"get"in n&&(d=n.get(l,
"value"))!==c?d:(d=l.value,"string"==typeof d?d.replace(Pc,""):null==d?"":d)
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
var c,d,g=b.selectedIndex,l=[],e=b.options,v="select-one"===b.type;
if(0>g)return null;
b=v?g:0;
for(d=v?g+1:e.length;
b<d;
b++)if(c=e[b],c.selected&&(f.support.optDisabled?!c.disabled:null===c.getAttribute("disabled"))&&(!c.parentNode.disabled||!f.nodeName(c.parentNode,"optgroup"))){
c=f(c).val();

if(v)return c;
l.push(c)
}return v&&!l.length&&e.length?f(e[g]).val():l
},set:function(b,c){
var d=f.makeArray(c);
return f(b).find("option").each(function(){
this.selected=0<=f.inArray(f(this).val(),d)
}),d.length||(b.selectedIndex=-1),d
}
}
},attrFn:{

},attr:function(b,n,d,g){
var l,e,v=b.nodeType;
if(b&&!(3===v||8===v||2===v)){
if(g&&f.isFunction(f.fn[n]))return f(b)[n](d);
if("undefined"==typeof b.getAttribute)return f.prop(b,n,d);
(g=1!==v||!f.isXMLDoc(b))&&(n=n.toLowerCase(),e=f.attrHooks[n]||(Ob.test(n)?Lb:
ba));
if(d!==c){
if(null===d){
f.removeAttr(b,n);
return
}return e&&"set"in e&&g&&(l=e.set(b,d,n))!==c?l:(b.setAttribute(n,d+""),d)
}return e&&"get"in e&&g&&null!==(l=e.get(b,n))?l:(l=b.getAttribute(n),null===l?c:l)
}
},removeAttr:function(b,c){
var d,g,l,e,v=0;
if(c&&1===b.nodeType)for(g=c.split(ga);
v<g.length;
v++)(l=g[v])&&(d=f.propFix[l]||l,e=Ob.test(l),e||f.attr(b,l,""),b.removeAttribute(Pb?l:d),e&&d in b&&(b[d]=!1))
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
},prop:function(b,n,d){
var g,l,e,v=b.nodeType;
if(b&&!(3===v||8===v||2===v))return e=1!==v||!f.isXMLDoc(b),e&&(n=f.propFix[n]||n,l=f.propHooks[n]),d!==c?l&&"set"in l&&(g=l.set(b,d,n))!==c?g:b[n]=d:l&&"get"in l&&null!==(g=l.get(b,n))?g:b[n]
},propHooks:{
tabIndex:{
get:function(b){
var n=b.getAttributeNode("tabindex");
return n&&n.specified?parseInt(n.value,10):Rc.test(b.nodeName)||Sc.test(b.nodeName)&&b.href?0:c
}
}
}
});
Lb={
get:function(b,
n){
var d,g=f.prop(b,n);
return!0===g||"boolean"!=typeof g&&(d=b.getAttributeNode(n))&&!1!==d.nodeValue?n.toLowerCase():c
},set:function(b,c,d){
var g;
return!1===c?f.removeAttr(b,d):(g=f.propFix[d]||d,g in b&&(b[g]=!0),b.setAttribute(d,d.toLowerCase())),d
}
};
Pb||(Mb={
name:!0,id:!0,coords:!0
},ba=f.valHooks.button={
get:function(b,n){
var d;
return d=b.getAttributeNode(n),d&&(Mb[n]?""!==d.value:d.specified)?d.value:c
},set:function(b,c,d){
var g=b.getAttributeNode(d);
return g||(g=A.createAttribute(d),b.setAttributeNode(g)),
g.value=c+""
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
f.support.hrefNormalized||f.each(["href","src","width","height"],function(b,n){
f.attrHooks[n]=f.extend(f.attrHooks[n],{
get:function(b){
b=b.getAttribute(n,2);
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
var cb=/^(?:textarea|input|select)$/i,Qb=/^([^\.]*|)(?:\.(.+)|)$/,Tc=/(?:^|\s)hover(\.\S+|)\b/,Uc=/^key/,Vc=/^(?:mouse|contextmenu)|click/,Rb=/^(?:focusinfocus|focusoutblur)$/,Sb=function(b){
return f.event.special.hover?b:b.replace(Tc,"mouseenter$1 mouseleave$1")
};
f.event={
add:function(b,n,d,g,l){
var e,v,j,p,q,m,t,r,y;
if(!(3===b.nodeType||8===b.nodeType||!n||!d||!(e=f._data(b)))){
d.handler&&(t=d,d=t.handler,l=t.selector);

d.guid||(d.guid=f.guid++);
(j=e.events)||(e.events=j={

});
(v=e.handle)||(e.handle=v=function(b){
return"undefined"!=typeof f&&(!b||f.event.triggered!==b.type)?f.event.dispatch.apply(v.elem,arguments):c
},v.elem=b);
n=f.trim(Sb(n)).split(" ");
for(e=0;
e<n.length;
e++){
p=Qb.exec(n[e])||[];
q=p[1];
m=(p[2]||"").split(".").sort();
y=f.event.special[q]||{

};
q=(l?y.delegateType:y.bindType)||q;
y=f.event.special[q]||{

};
p=f.extend({
type:q,origType:p[1],data:g,handler:d,guid:d.guid,selector:l,needsContext:l&&f.expr.match.needsContext.test(l),
namespace:m.join(".")
},t);
r=j[q];
if(!r&&(r=j[q]=[],r.delegateCount=0,!y.setup||!1===y.setup.call(b,g,m,v)))b.addEventListener?b.addEventListener(q,v,!1):b.attachEvent&&b.attachEvent("on"+q,v);
y.add&&(y.add.call(b,p),p.handler.guid||(p.handler.guid=d.guid));
l?r.splice(r.delegateCount++,0,p):r.push(p);
f.event.global[q]=!0
}b=null
}
},global:{

},remove:function(b,c,d,g,l){
var e,v,j,p,q,m,t,r,y,s,C=f.hasData(b)&&f._data(b);
if(C&&(t=C.events)){
c=f.trim(Sb(c||"")).split(" ");
for(e=0;
e<c.length;
e++)if(v=Qb.exec(c[e])||
[],j=p=v[1],v=v[2],j){
r=f.event.special[j]||{

};
j=(g?r.delegateType:r.bindType)||j;
y=t[j]||[];
q=y.length;
v=v?RegExp("(^|\\.)"+v.split(".").sort().join("\\.(?:.*\\.|)")+"(\\.|$)"):null;
for(m=0;
m<y.length;
m++)s=y[m],(l||p===s.origType)&&(!d||d.guid===s.guid)&&(!v||v.test(s.namespace))&&(!g||g===s.selector||"**"===g&&s.selector)&&(y.splice(m--,1),s.selector&&y.delegateCount--,r.remove&&r.remove.call(b,s));
0===y.length&&q!==y.length&&((!r.teardown||!1===r.teardown.call(b,v,C.handle))&&f.removeEvent(b,
j,C.handle),delete t[j])
}else for(j in t)f.event.remove(b,j+c[e],d,g,!0);
f.isEmptyObject(t)&&(delete C.handle,f.removeData(b,"events",!0))
}
},customEvent:{
getData:!0,setData:!0,changeData:!0
},trigger:function(u,n,d,g){
if(!d||3!==d.nodeType&&8!==d.nodeType){
var l,e,v,j,p,q,m,t=u.type||u;
j=[];
if(!Rb.test(t+f.event.triggered)&&(0<=t.indexOf("!")&&(t=t.slice(0,-1),l=!0),0<=t.indexOf(".")&&(j=t.split("."),t=j.shift(),j.sort()),d&&!f.event.customEvent[t]||f.event.global[t]))if(u="object"==typeof u?u[f.expando]?
u:new f.Event(t,u):new f.Event(t),u.type=t,u.isTrigger=!0,u.exclusive=l,u.namespace=j.join("."),u.namespace_re=u.namespace?RegExp("(^|\\.)"+j.join("\\.(?:.*\\.|)")+"(\\.|$)"):null,j=0>t.indexOf(":")?"on"+t:"",d){
if(u.result=c,u.target||(u.target=d),n=null!=n?f.makeArray(n):[],n.unshift(u),p=f.event.special[t]||{

},!(p.trigger&&!1===p.trigger.apply(d,n))){
m=[[d,p.bindType||t]];
if(!g&&!p.noBubble&&!f.isWindow(d)){
e=p.delegateType||t;
l=Rb.test(e+t)?d:d.parentNode;
for(v=d;
l;
l=l.parentNode)m.push([l,e]),
v=l;
v===(d.ownerDocument||A)&&m.push([v.defaultView||v.parentWindow||b,e])
}for(e=0;
e<m.length&&!u.isPropagationStopped();
e++)l=m[e][0],u.type=m[e][1],(q=(f._data(l,"events")||{

})[u.type]&&f._data(l,"handle"))&&q.apply(l,n),(q=j&&l[j])&&f.acceptData(l)&&q.apply&&!1===q.apply(l,n)&&u.preventDefault();
return u.type=t,!g&&!u.isDefaultPrevented()&&(!p._default||!1===p._default.apply(d.ownerDocument,n))&&("click"!==t||!f.nodeName(d,"a"))&&f.acceptData(d)&&j&&d[t]&&("focus"!==t&&"blur"!==t||0!==u.target.offsetWidth)&&
!f.isWindow(d)&&(v=d[j],v&&(d[j]=null),f.event.triggered=t,d[t](),f.event.triggered=c,v&&(d[j]=v)),u.result
}
}else for(e in d=f.cache,d)d[e].events&&d[e].events[t]&&f.event.trigger(u,n,d[e].handle.elem,!0)
}
},dispatch:function(u){
u=f.event.fix(u||b.event);
var d,g,l,e,j,v,p=(f._data(this,"events")||{

})[u.type]||[],q=p.delegateCount,m=Z.call(arguments),t=!u.exclusive&&!u.namespace,r=f.event.special[u.type]||{

},y=[];
m[0]=u;
u.delegateTarget=this;
if(!(r.preDispatch&&!1===r.preDispatch.call(this,u))){
if(q&&
(!u.button||"click"!==u.type))for(g=u.target;
g!=this;
g=g.parentNode||this)if(!0!==g.disabled||"click"!==u.type){
e={

};
j=[];
for(d=0;
d<q;
d++)l=p[d],v=l.selector,e[v]===c&&(e[v]=l.needsContext?0<=f(v,this).index(g):f.find(v,this,null,[g]).length),e[v]&&j.push(l);
j.length&&y.push({
elem:g,matches:j
})
}p.length>q&&y.push({
elem:this,matches:p.slice(q)
});
for(d=0;
d<y.length&&!u.isPropagationStopped();
d++){
e=y[d];
u.currentTarget=e.elem;
for(g=0;
g<e.matches.length&&!u.isImmediatePropagationStopped();
g++)if(l=e.matches[g],
t||!u.namespace&&!l.namespace||u.namespace_re&&u.namespace_re.test(l.namespace))u.data=l.data,u.handleObj=l,l=((f.event.special[l.origType]||{

}).handle||l.handler).apply(e.elem,m),l!==c&&(u.result=l,!1===l&&(u.preventDefault(),u.stopPropagation()))
}return r.postDispatch&&r.postDispatch.call(this,u),u.result
}
},props:"attrChange attrName relatedNode srcElement altKey bubbles cancelable ctrlKey currentTarget eventPhase metaKey relatedTarget shiftKey target timeStamp view which".split(" "),fixHooks:{

},
keyHooks:{
props:["char","charCode","key","keyCode"],filter:function(b,c){
return null==b.which&&(b.which=null!=c.charCode?c.charCode:c.keyCode),b
}
},mouseHooks:{
props:"button buttons clientX clientY fromElement offsetX offsetY pageX pageY screenX screenY toElement".split(" "),filter:function(b,d){
var g,f,l,e=d.button,j=d.fromElement;
return null==b.pageX&&null!=d.clientX&&(g=b.target.ownerDocument||A,f=g.documentElement,l=g.body,b.pageX=d.clientX+(f&&f.scrollLeft||l&&l.scrollLeft||0)-(f&&f.clientLeft||
l&&l.clientLeft||0),b.pageY=d.clientY+(f&&f.scrollTop||l&&l.scrollTop||0)-(f&&f.clientTop||l&&l.clientTop||0)),!b.relatedTarget&&j&&(b.relatedTarget=j===b.target?d.toElement:j),!b.which&&e!==c&&(b.which=e&1?1:e&2?3:e&4?2:0),b
}
},fix:function(b){
if(b[f.expando])return b;
var c,d,g=b,l=f.event.fixHooks[b.type]||{

},e=l.props?this.props.concat(l.props):this.props;
b=f.Event(g);
for(c=e.length;
c;
)d=e[--c],b[d]=g[d];
return b.target||(b.target=g.srcElement||A),3===b.target.nodeType&&(b.target=b.target.parentNode),
b.metaKey=!!b.metaKey,l.filter?l.filter(b,g):b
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
},simulate:function(b,c,d,g){
b=f.extend(new f.Event,d,{
type:b,isSimulated:!0,originalEvent:{

}
});
g?f.event.trigger(b,null,c):f.event.dispatch.call(c,b);
b.isDefaultPrevented()&&d.preventDefault()
}
};
f.event.handle=
f.event.dispatch;
f.removeEvent=A.removeEventListener?function(b,c,d){
b.removeEventListener&&b.removeEventListener(c,d,!1)
}:function(b,c,d){
c="on"+c;
b.detachEvent&&("undefined"==typeof b[c]&&(b[c]=null),b.detachEvent(c,d))
};
f.Event=function(b,c){
if(this instanceof f.Event)b&&b.type?(this.originalEvent=b,this.type=b.type,this.isDefaultPrevented=b.defaultPrevented||!1===b.returnValue||b.getPreventDefault&&b.getPreventDefault()?m:j):this.type=b,c&&f.extend(this,c),this.timeStamp=b&&b.timeStamp||f.now(),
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
},isDefaultPrevented:j,isPropagationStopped:j,isImmediatePropagationStopped:j
};

f.each({
mouseenter:"mouseover",mouseleave:"mouseout"
},function(b,c){
f.event.special[b]={
delegateType:c,bindType:c,handle:function(b){
var d,u=b.relatedTarget,g=b.handleObj;
if(!u||u!==this&&!f.contains(this,u))b.type=g.origType,d=g.handler.apply(this,arguments),b.type=c;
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
if(cb.test(this.nodeName)){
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
cb.test(b.nodeName)&&!f._data(b,"_change_attached")&&(f.event.add(b,"change._change",function(b){
this.parentNode&&!b.isSimulated&&!b.isTrigger&&
f.event.simulate("change",this.parentNode,b,!0)
}),f._data(b,"_change_attached",!0))
})
},handle:function(b){
var c=b.target;
if(this!==c||b.isSimulated||b.isTrigger||"radio"!==c.type&&"checkbox"!==c.type)return b.handleObj.handler.apply(this,arguments)
},teardown:function(){
return f.event.remove(this,"._change"),!cb.test(this.nodeName)
}
});
f.support.focusinBubbles||f.each({
focus:"focusin",blur:"focusout"
},function(b,c){
var d=0,g=function(b){
f.event.simulate(c,b.target,f.event.fix(b),!0)
};
f.event.special[c]=
{
setup:function(){
0===d++&&A.addEventListener(b,g,!0)
},teardown:function(){
0===--d&&A.removeEventListener(b,g,!0)
}
}
});
f.fn.extend({
on:function(b,d,g,l,e){
var p,v;
if("object"==typeof b){
"string"!=typeof d&&(g=g||d,d=c);
for(v in b)this.on(v,d,g,b[v],e);
return this
}null==g&&null==l?(l=d,g=d=c):null==l&&("string"==typeof d?(l=g,g=c):(l=g,g=d,d=c));
if(!1===l)l=j;
else if(!l)return this;
return 1===e&&(p=l,l=function(b){
return f().off(b),p.apply(this,arguments)
},l.guid=p.guid||(p.guid=f.guid++)),this.each(function(){
f.event.add(this,
b,l,g,d)
})
},one:function(b,c,d,g){
return this.on(b,c,d,g,1)
},off:function(b,d,g){
var l,e;
if(b&&b.preventDefault&&b.handleObj)return l=b.handleObj,f(b.delegateTarget).off(l.namespace?l.origType+"."+l.namespace:l.origType,l.selector,l.handler),this;
if("object"==typeof b){
for(e in b)this.off(e,d,b[e]);
return this
}if(!1===d||"function"==typeof d)g=d,d=c;
return!1===g&&(g=j),this.each(function(){
f.event.remove(this,b,g,d)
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
},delegate:function(b,c,d,g){
return this.on(c,b,d,g)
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
b.guid||f.guid++,g=0,l=function(d){
var l=(f._data(this,"lastToggle"+b.guid)||0)%g;
return f._data(this,"lastToggle"+b.guid,l+1),d.preventDefault(),c[l].apply(this,arguments)||!1
};
for(l.guid=d;
g<c.length;
)c[g++].guid=d;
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
Uc.test(c)&&(f.event.fixHooks[c]=f.event.keyHooks);
Vc.test(c)&&(f.event.fixHooks[c]=f.event.mouseHooks)
});
var Wc=b,J=function(b,c,d,g){
d=d||[];
c=c||W;
var f,l,e,j,p=c.nodeType;
if(!b||"string"!=typeof b)return d;
if(1!==p&&9!==p)return[];
e=Ka(c);
if(!e&&!g&&(f=Xc.exec(b)))if(j=f[1])if(9===p){
l=c.getElementById(j);
if(!l||!l.parentNode)return d;
if(l.id===j)return d.push(l),d
}else{
if(c.ownerDocument&&
(l=c.ownerDocument.getElementById(j))&&Tb(c,l)&&l.id===j)return d.push(l),d
}else{
if(f[2])return oa.apply(d,pa.call(c.getElementsByTagName(b),0)),d;
if((j=f[3])&&Ub&&c.getElementsByClassName)return oa.apply(d,pa.call(c.getElementsByClassName(j),0)),d
}return db(b.replace(La,"$1"),c,d,g,e)
},ua=function(b){
return function(c){
return"input"===c.nodeName.toLowerCase()&&c.type===b
}
},Vb=function(b){
return function(c){
var d=c.nodeName.toLowerCase();
return("input"===d||"button"===d)&&c.type===b
}
},ja=function(b){
return X(function(c){
return c=
+c,X(function(d,g){
for(var f,l=b([],d.length,c),e=l.length;
e--;
)d[f=l[e]]&&(d[f]=!(g[f]=d[f]))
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
var d,g,f,l,e,j,p;
if(e=Wb[L][b])return c?0:e.slice(0);
e=b;
j=[];
for(p=M.preFilter;
e;
){
if(!d||(g=Yc.exec(e)))g&&(e=e.slice(g[0].length)),j.push(f=[]);
d=!1;
if(g=Zc.exec(e))f.push(d=new Xb(g.shift())),e=e.slice(d.length),d.type=g[0].replace(La," ");
for(l in M.filter)(g=Na[l].exec(e))&&
(!p[l]||(g=p[l](g,W,!0)))&&(f.push(d=new Xb(g.shift())),e=e.slice(d.length),d.type=l,d.matches=g);
if(!d)break
}return c?e.length:e?J.error(b):Wb(b,j).slice(0)
},fb=function(b,c,d){
var g=c.dir,f=d&&"parentNode"===c.dir,l=$c++;
return c.first?function(c,d,n){
for(;
c=c[g];
)if(f||1===c.nodeType)return b(c,d,n)
}:function(c,d,n){
if(n)for(;
c=c[g];
){
if((f||1===c.nodeType)&&b(c,d,n))return c
}else for(var e,z=va+" "+l+" ",j=z+eb;
c=c[g];
)if(f||1===c.nodeType){
if((e=c[L])===j)return c.sizset;
if("string"==typeof e&&
0===e.indexOf(z)){
if(c.sizset)return c
}else{
c[L]=j;
if(b(c,d,n))return c.sizset=!0,c;
c.sizset=!1
}
}
}
},gb=function(b){
return 1<b.length?function(c,d,g){
for(var f=b.length;
f--;
)if(!b[f](c,d,g))return!1;
return!0
}:b[0]
},Pa=function(b,c,d,g,f){
for(var l,e=[],j=0,p=b.length,q=null!=c;
j<p;
j++)if(l=b[j])if(!d||d(l,g,f))e.push(l),q&&c.push(j);
return e
},hb=function(b,c,d,g,f,l){
return g&&!g[L]&&(g=hb(g)),f&&!f[L]&&(f=hb(f,l)),X(function(l,e,j,p){
if(!l||!f){
var q,m,t=[],B=[],r=e.length;
if(!(m=l)){
m=c||"*";
var y=
j.nodeType?[j]:j,s=[];
q=0;
for(var C=y.length;
q<C;
q++)J(m,y[q],s,l);
m=s
}y=b&&(l||!c)?Pa(m,t,b,j,p):m;
s=d?f||(l?b:r||g)?[]:e:y;
d&&d(y,s,j,p);
if(g){
m=Pa(s,B);
g(m,[],j,p);
for(j=m.length;
j--;
)if(q=m[j])s[B[j]]=!(y[B[j]]=q)
}if(l)for(j=b&&s.length;
j--;
){
if(q=s[j])l[t[j]]=!(e[t[j]]=q)
}else s=Pa(s===e?s.splice(r,s.length):s),f?f(null,e,s,p):oa.apply(e,s)
}
})
},ib=function(b){
var c,d,g,f=b.length,l=M.relative[b[0].type];
d=l||M.relative[" "];
for(var e=l?1:0,j=fb(function(b){
return b===c
},d,!0),p=fb(function(b){
return-1<
Yb.call(c,b)
},d,!0),q=[function(b,d,g){
return!l&&(g||d!==Qa)||((c=d).nodeType?j(b,d,g):p(b,d,g))
}];
e<f;
e++)if(d=M.relative[b[e].type])q=[fb(gb(q),d)];
else{
d=M.filter[b[e].type].apply(null,b[e].matches);
if(d[L]){
for(g=++e;
g<f&&!M.relative[b[g].type];
g++);
return hb(1<e&&gb(q),1<e&&b.slice(0,e-1).join("").replace(La,"$1"),d,e<g&&ib(b.slice(e,g)),g<f&&ib(b=b.slice(g)),g<f&&b.join(""))
}q.push(d)
}return gb(q)
},db=function(b,c,d,g,f){
var l,e,j,p,q=Oa(b);
if(!g&&1===q.length){
e=q[0]=q[0].slice(0);
if(2<e.length&&
"ID"===(j=e[0]).type&&9===c.nodeType&&!f&&M.relative[e[1].type]){
c=M.find.ID(j.matches[0].replace(ka,""),c,f)[0];
if(!c)return d;
b=b.slice(e.shift().length)
}for(l=Na.POS.test(b)?-1:e.length-1;
0<=l;
l--){
j=e[l];
if(M.relative[p=j.type])break;
if(p=M.find[p])if(g=p(j.matches[0].replace(ka,""),jb.test(e[0].type)&&c.parentNode||c,f)){
e.splice(l,1);
b=g.length&&e.join("");
if(!b)return oa.apply(d,pa.call(g,0)),d;
break
}
}
}return kb(b,q)(g,c,f,d,jb.test(b)),d
},Zb=function(){

},eb,lb,M,Ra,Ka,Tb,kb,mb,wa,Qa,$b=!0,
L=("sizcache"+Math.random()).replace(".",""),Xb=String,W=Wc.document,V=W.documentElement,va=0,$c=0,ad=[].pop,oa=[].push,pa=[].slice,Yb=[].indexOf||function(b){
for(var c=0,d=this.length;
c<d;
c++)if(this[c]===b)return c;
return-1
},X=function(b,c){
return b[L]=null==c||c,b
},nb=function(){
var b={

},c=[];
return X(function(d,g){
return c.push(d)>M.cacheLength&&delete b[c.shift()],b[d]=g
},b)
},ac=nb(),Wb=nb(),bc=nb(),cc="\\[[\\x20\\t\\r\\n\\f]*((?:\\\\.|[-\\w]|[^\\x00-\\xa0])+)[\\x20\\t\\r\\n\\f]*(?:([*^$|!~]?=)[\\x20\\t\\r\\n\\f]*(?:(['\"])((?:\\\\.|[^\\\\])*?)\\3|("+
"(?:\\\\.|[-\\w]|[^\\x00-\\xa0])+".replace("w","w#")+")|)|)[\\x20\\t\\r\\n\\f]*\\]",ob=":((?:\\\\.|[-\\w]|[^\\x00-\\xa0])+)(?:\\((?:(['\"])((?:\\\\.|[^\\\\])*?)\\2|([^()[\\]]*|(?:(?:"+cc+")|[^:]|\\\\.)*|.*))\\)|)",La=/^[\x20\t\r\n\f]+|((?:^|[^\\])(?:\\.)*)[\x20\t\r\n\f]+$/g,Yc=/^[\x20\t\r\n\f]*,[\x20\t\r\n\f]*/,Zc=/^[\x20\t\r\n\f]*([\x20\t\r\n\f>+~])[\x20\t\r\n\f]*/,bd=RegExp(ob),Xc=/^(?:#([\w\-]+)|(\w+)|\.([\w\-]+))$/,jb=/[\x20\t\r\n\f]*[+~]/,cd=/h\d/i,dd=/input|select|textarea|button/i,ka=/\\(?!\\)/g,
Na={
ID:/^#((?:\\.|[-\w]|[^\x00-\xa0])+)/,CLASS:/^\.((?:\\.|[-\w]|[^\x00-\xa0])+)/,NAME:/^\[name=['"]?((?:\\.|[-\w]|[^\x00-\xa0])+)['"]?\]/,TAG:RegExp("^("+"(?:\\\\.|[-\\w]|[^\\x00-\\xa0])+".replace("w","w*")+")"),ATTR:RegExp("^"+cc),PSEUDO:RegExp("^"+ob),POS:/:(even|odd|eq|gt|lt|nth|first|last)(?:\([\x20\t\r\n\f]*((?:-\d)?\d*)[\x20\t\r\n\f]*\)|)(?=[^-]|$)/i,CHILD:RegExp("^:(only|nth|first|last)-child(?:\\([\\x20\\t\\r\\n\\f]*(even|odd|(([+-]|)(\\d*)n|)[\\x20\\t\\r\\n\\f]*(?:([+-]|)[\\x20\\t\\r\\n\\f]*(\\d+)|))[\\x20\\t\\r\\n\\f]*\\)|)",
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
b.id=L+0;
b.innerHTML="<a name='"+L+"'></a><div name='"+L+"'></div>";
V.insertBefore(b,V.firstChild);
var c=W.getElementsByName&&
W.getElementsByName(L).length===2+W.getElementsByName(L+0).length;
return lb=!W.getElementById(L),V.removeChild(b),c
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
}J.matches=function(b,c){
return J(b,null,null,c)
};
J.matchesSelector=function(b,c){
return 0<J(c,null,null,[b]).length
};
Ra=J.getText=function(b){
var c,d="",g=0;
if(c=b.nodeType)if(1===c||9===c||11===c){
if("string"==typeof b.textContent)return b.textContent;
for(b=b.firstChild;
b;
b=
b.nextSibling)d+=Ra(b)
}else{
if(3===c||4===c)return b.nodeValue
}else for(;
c=b[g];
g++)d+=Ra(c);
return d
};
Ka=J.isXML=function(b){
return(b=b&&(b.ownerDocument||b).documentElement)?"HTML"!==b.nodeName:!1
};
Tb=J.contains=V.contains?function(b,c){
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
J.attr=function(b,c){
var d,g=Ka(b);
return g||(c=c.toLowerCase()),(d=M.attrHandle[c])?d(b):g||gd?b.getAttribute(c):(d=b.getAttributeNode(c),d?"boolean"==typeof b[c]?b[c]?c:null:d.specified?d.value:null:null)
};
M=J.selectors={
cacheLength:50,createPseudo:X,match:Na,attrHandle:fd?{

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
},TAG:ed?function(b,c){
if("undefined"!==typeof c.getElementsByTagName)return c.getElementsByTagName(b)
}:function(b,c){
var d=c.getElementsByTagName(b);
if("*"===b){
for(var g,f=[],l=0;
g=d[l];
l++)1===g.nodeType&&f.push(g);
return f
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
return b[1]=b[1].toLowerCase(),"nth"===b[1]?(b[2]||J.error(b[0]),b[3]=+(b[3]?b[4]+(b[5]||1):
2*("even"===b[2]||"odd"===b[2])),b[4]=+(b[6]+b[7]||"odd"===b[2])):b[2]&&J.error(b[0]),b
},PSEUDO:function(b){
var c,d;
if(Na.CHILD.test(b[0]))return null;
if(b[3])b[2]=b[3];
else if(c=b[4])bd.test(c)&&(d=Oa(c,!0))&&(d=c.indexOf(")",c.length-d)-c.length)&&(c=c.slice(0,d),b[0]=b[0].slice(0,d)),b[2]=c;
return b.slice(0,3)
}
},filter:{
ID:lb?function(b){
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
var c=ac[L][b];
return c||(c=ac(b,RegExp("(^|[\\x20\\t\\r\\n\\f])"+b+"([\\x20\\t\\r\\n\\f]|$)"))),function(b){
return c.test(b.className||"undefined"!==typeof b.getAttribute&&b.getAttribute("class")||"")
}
},ATTR:function(b,c,d){
return function(g){
g=J.attr(g,b);
return null==g?"!="===c:c?(g+="","="===
c?g===d:"!="===c?g!==d:"^="===c?d&&0===g.indexOf(d):"*="===c?d&&-1<g.indexOf(d):"$="===c?d&&g.substr(g.length-d.length)===d:"~="===c?-1<(" "+g+" ").indexOf(d):"|="===c?g===d||g.substr(0,d.length+1)===d+"-":!1):!0
}
},CHILD:function(b,c,d,g){
return"nth"===b?function(b){
var c,f;
c=b.parentNode;
if(1===d&&0===g)return!0;
if(c){
f=0;
for(c=c.firstChild;
c&&!(1===c.nodeType&&(f++,b===c));
c=c.nextSibling);

}return f-=g,f===d||0===f%d&&0<=f/d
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
var d,g=M.pseudos[b]||M.setFilters[b.toLowerCase()]||J.error("unsupported pseudo: "+b);
return g[L]?g(c):1<g.length?(d=[b,b,"",c],M.setFilters.hasOwnProperty(b.toLowerCase())?X(function(b,d){
for(var f,u=g(b,c),l=u.length;
l--;
)f=Yb.call(b,u[l]),b[f]=!(d[f]=u[l])
}):function(b){
return g(b,0,d)
}):g
}
},pseudos:{
not:X(function(b){
var c=[],d=[],g=kb(b.replace(La,"$1"));

return g[L]?X(function(b,c,d,f){
f=g(b,null,f,[]);
for(var u=b.length;
u--;
)if(d=f[u])b[u]=!(c[u]=d)
}):function(b,f,u){
return c[0]=b,g(c,null,u,d),!d.pop()
}
}),has:X(function(b){
return function(c){
return 0<J(b,c).length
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
return!M.pseudos.empty(b)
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
mb=V.compareDocumentPosition?function(b,c){
return b===c?(wa=!0,0):(!b.compareDocumentPosition||!c.compareDocumentPosition?b.compareDocumentPosition:b.compareDocumentPosition(c)&4)?-1:1
}:function(b,c){
if(b===c)return wa=
!0,0;
if(b.sourceIndex&&c.sourceIndex)return b.sourceIndex-c.sourceIndex;
var d,g,f=[],l=[];
d=b.parentNode;
g=c.parentNode;
var e=d;
if(d===g)return Ma(b,c);
if(!d)return-1;
if(!g)return 1;
for(;
e;
)f.unshift(e),e=e.parentNode;
for(e=g;
e;
)l.unshift(e),e=e.parentNode;
d=f.length;
g=l.length;
for(e=0;
e<d&&e<g;
e++)if(f[e]!==l[e])return Ma(f[e],l[e]);
return e===d?Ma(b,l[e],-1):Ma(f[e],c,1)
};
[0,0].sort(mb);
$b=!wa;
J.uniqueSort=function(b){
var c,d=1;
wa=$b;
b.sort(mb);
if(wa)for(;
c=b[d];
d++)c===b[d-1]&&b.splice(d--,1);

return b
};
J.error=function(b){
throw Error("Syntax error, unrecognized expression: "+b);

};
kb=J.compile=function(b,c){
var d,g=[],f=[],l=bc[L][b];
if(!l){
c||(c=Oa(b));
for(d=c.length;
d--;
)l=ib(c[d]),l[L]?g.push(l):f.push(l);
var e=0<g.length,j=0<f.length,p=function(b,c,d,n,l){
var u,q,z=[],m=0,t="0",r=b&&[],B=null!=l,y=Qa,s=b||j&&M.find.TAG("*",l&&c.parentNode||c),C=va+=null==y?1:Math.E;
for(B&&(Qa=c!==W&&c,eb=p.el);
null!=(l=s[t]);
t++){
if(j&&l){
for(u=0;
q=f[u];
u++)if(q(l,c,d)){
n.push(l);
break
}B&&(va=C,eb=
++p.el)
}e&&((l=!q&&l)&&m--,b&&r.push(l))
}m+=t;
if(e&&t!==m){
for(u=0;
q=g[u];
u++)q(r,z,c,d);
if(b){
if(0<m)for(;
t--;
)!r[t]&&!z[t]&&(z[t]=ad.call(n));
z=Pa(z)
}oa.apply(n,z);
B&&!b&&0<z.length&&1<m+g.length&&J.uniqueSort(n)
}return B&&(va=C,Qa=y),r
};
d=(p.el=0,e?X(p):p);
l=bc(b,d)
}return l
};
if(W.querySelectorAll){
var dc,id=db,jd=/'|\\/g,kd=/\=[\x20\t\r\n\f]*([^'"\]]*)[\x20\t\r\n\f]*\]/g,Y=[":focus"],Sa=[":active",":focus"],Ta=V.matchesSelector||V.mozMatchesSelector||V.webkitMatchesSelector||V.oMatchesSelector||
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
db=function(b,c,d,g,f){
if(!g&&!f&&(!Y||!Y.test(b))){
var l,e,j=!0,p=L;
e=c;
l=9===c.nodeType&&b;
if(1===c.nodeType&&"object"!==c.nodeName.toLowerCase()){
l=Oa(b);
(j=c.getAttribute("id"))?p=j.replace(jd,"\\$&"):c.setAttribute("id",p);
p="[id='"+p+"'] ";
for(e=l.length;
e--;
)l[e]=p+l[e].join("");
e=jb.test(b)&&c.parentNode||c;
l=l.join(",")
}if(l)try{
return oa.apply(d,pa.call(e.querySelectorAll(l),0)),d
}catch(q){

}finally{
j||c.removeAttribute("id")
}
}return id(b,c,d,g,f)
};
Ta&&
(ca(function(b){
dc=Ta.call(b,"div");
try{
Ta.call(b,"[test!='']:sizzle"),Sa.push("!=",ob)
}catch(c){

}
}),Sa=RegExp(Sa.join("|")),J.matchesSelector=function(b,c){
c=c.replace(kd,"='$1']");
if(!Ka(b)&&!Sa.test(c)&&(!Y||!Y.test(c)))try{
var d=Ta.call(b,c);
if(d||dc||b.document&&11!==b.document.nodeType)return d
}catch(g){

}return 0<J(c,null,null,[b]).length
})
}M.pseudos.nth=M.pseudos.eq;
M.filters=Zb.prototype=M.pseudos;
M.setFilters=new Zb;
J.attr=f.attr;
f.find=J;
f.expr=J.selectors;
f.expr[":"]=f.expr.pseudos;
f.unique=
J.uniqueSort;
f.text=J.getText;
f.isXMLDoc=J.isXML;
f.contains=J.contains;
var ld=/Until$/,md=/^(?:parents|prev(?:Until|All))/,vc=/^.[^:#\[\.,]*$/,ec=f.expr.match.needsContext,nd={
children:!0,contents:!0,next:!0,prev:!0
};
f.fn.extend({
find:function(b){
var c,d,g,l,e,j,p=this;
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
c++)if(g=j.length,f.find(b,this[c],j),0<c)for(l=g;
l<j.length;
l++)for(e=
0;
e<g;
e++)if(j[e]===j[l]){
j.splice(l--,1);
break
}return j
},has:function(b){
var c,d=f(b,this),g=d.length;
return this.filter(function(){
for(c=0;
c<g;
c++)if(f.contains(this,d[c]))return!0
})
},not:function(b){
return this.pushStack(g(this,b,!1),"not",b)
},filter:function(b){
return this.pushStack(g(this,b,!0),"filter",b)
},is:function(b){
return!!b&&("string"==typeof b?ec.test(b)?0<=f(b,this.context).index(this[0]):0<f.filter(b,this).length:0<this.filter(b).length)
},closest:function(b,c){
for(var d,g=0,l=this.length,
e=[],j=ec.test(b)||"string"!=typeof b?f(b,c||this.context):0;
g<l;
g++)for(d=this[g];
d&&d.ownerDocument&&d!==c&&11!==d.nodeType;
){
if(j?-1<j.index(d):f.find.matchesSelector(d,b)){
e.push(d);
break
}d=d.parentNode
}return e=1<e.length?f.unique(e):e,this.pushStack(e,"closest",b)
},index:function(b){
return b?"string"==typeof b?f.inArray(this[0],f(b)):f.inArray(b.jquery?b[0]:b,this):this[0]&&this[0].parentNode?this.prevAll().length:-1
},add:function(b,c){
var d="string"==typeof b?f(b,c):f.makeArray(b&&b.nodeType?
[b]:b),g=f.merge(this.get(),d);
return this.pushStack(s(d[0])||s(g[0])?g:f.unique(g))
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
return r(b,"nextSibling")
},prev:function(b){
return r(b,"previousSibling")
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
f.fn[b]=function(d,g){
var l=f.map(this,c,d);
return ld.test(b)||
(g=d),g&&"string"==typeof g&&(l=f.filter(g,l)),l=1<this.length&&!nd[b]?f.unique(l):l,1<this.length&&md.test(b)&&(l=l.reverse()),this.pushStack(l,b,Z.call(arguments).join(","))
}
});
f.extend({
filter:function(b,c,d){
return d&&(b=":not("+b+")"),1===c.length?f.find.matchesSelector(c[0],b)?[c[0]]:[]:f.find.matches(b,c)
},dir:function(b,d,g){
var l=[];
for(b=b[d];
b&&9!==b.nodeType&&(g===c||1!==b.nodeType||!f(b).is(g));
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
var vb="abbr|article|aside|audio|bdi|canvas|data|datalist|details|figcaption|figure|footer|header|hgroup|mark|meter|nav|output|progress|section|summary|time|video",od=/ jQuery\d+="(?:null|\d+)"/g,pb=/^\s+/,fc=/<(?!area|br|col|embed|hr|img|input|link|meta|param)(([\w:]+)[^>]*)\/>/gi,gc=/<([\w:]+)/,pd=/<tbody/i,qd=/<|&#?\w+;
/,rd=/<(?:script|style|link)/i,sd=/<(?:script|object|embed|option|style)/i,qb=RegExp("<(?:"+vb+")[\\s/>]","i"),wb=/^(?:checkbox|radio)$/,
hc=/checked\s*(?:[^=]|=\s*.checked.)/i,td=/\/(java|ecma)script/i,ud=/^\s*<!(?:\[CDATA\[|\-\-)|[\]\-]{
2
}>\s*$/g,U={
option:[1,"<select multiple='multiple'>","</select>"],legend:[1,"<fieldset>","</fieldset>"],thead:[1,"<table>","</table>"],tr:[2,"<table><tbody>","</tbody></table>"],td:[3,"<table><tbody><tr>","</tr></tbody></table>"],col:[2,"<table><tbody></tbody><colgroup>","</colgroup></table>"],area:[1,"<map>","</map>"],_default:[0,"",""]
},ic=l(A),rb=ic.appendChild(A.createElement("div"));
U.optgroup=
U.option;
U.tbody=U.tfoot=U.colgroup=U.caption=U.thead;
U.th=U.td;
f.support.htmlSerialize||(U._default=[1,"X<div>","</div>"]);
f.fn.extend({
text:function(b){
return f.access(this,function(b){
return b===c?f.text(this):this.empty().append((this[0]&&this[0].ownerDocument||A).createTextNode(b))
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
if(!s(this[0]))return this.domManip(arguments,!1,function(b){
this.parentNode.insertBefore(b,this)
});
if(arguments.length){
var b=f.clean(arguments);
return this.pushStack(f.merge(b,
this),"before",this.selector)
}
},after:function(){
if(!s(this[0]))return this.domManip(arguments,!1,function(b){
this.parentNode.insertBefore(b,this.nextSibling)
});
if(arguments.length){
var b=f.clean(arguments);
return this.pushStack(f.merge(this,b),"after",this.selector)
}
},remove:function(b,c){
for(var d,g=0;
null!=(d=this[g]);
g++)if(!b||f.filter(b,[d]).length)!c&&1===d.nodeType&&(f.cleanData(d.getElementsByTagName("*")),f.cleanData([d])),d.parentNode&&d.parentNode.removeChild(d);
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

},g=0,l=this.length;
if(b===c)return 1===d.nodeType?d.innerHTML.replace(od,""):c;
if("string"==typeof b&&!rd.test(b)&&(f.support.htmlSerialize||!qb.test(b))&&(f.support.leadingWhitespace||!pb.test(b))&&
!U[(gc.exec(b)||["",""])[1].toLowerCase()]){
b=b.replace(fc,"<$1></$2>");
try{
for(;
g<l;
g++)d=this[g]||{

},1===d.nodeType&&(f.cleanData(d.getElementsByTagName("*")),d.innerHTML=b);
d=0
}catch(e){

}
}d&&this.empty().append(b)
},null,b,arguments.length)
},replaceWith:function(b){
return s(this[0])?this.length?this.pushStack(f(f.isFunction(b)?b():b),"replaceWith",b):this:f.isFunction(b)?this.each(function(c){
var d=f(this),g=d.html();
d.replaceWith(b.call(this,c,g))
}):("string"!=typeof b&&(b=f(b).detach()),this.each(function(){
var c=
this.nextSibling,d=this.parentNode;
f(this).remove();
c?f(c).before(b):f(d).append(b)
}))
},detach:function(b){
return this.remove(b,!0)
},domManip:function(b,d,g){
b=[].concat.apply([],b);
var l,e,j,p=0,q=b[0],m=[],t=this.length;
if(!f.support.checkClone&&1<t&&"string"==typeof q&&hc.test(q))return this.each(function(){
f(this).domManip(b,d,g)
});
if(f.isFunction(q))return this.each(function(l){
var e=f(this);
b[0]=q.call(this,l,d?e.html():c);
e.domManip(b,d,g)
});
if(this[0]){
l=f.buildFragment(b,this,m);
j=l.fragment;

e=j.firstChild;
1===j.childNodes.length&&(j=e);
if(e){
d=d&&f.nodeName(e,"tr");
for(l=l.cacheable||t-1;
p<t;
p++)g.call(d&&f.nodeName(this[p],"table")?this[p].getElementsByTagName("tbody")[0]||this[p].appendChild(this[p].ownerDocument.createElement("tbody")):this[p],p===l?j:f.clone(j,!0,!0))
}j=e=null;
m.length&&f.each(m,function(b,c){
c.src?f.ajax?f.ajax({
url:c.src,type:"GET",dataType:"script",async:!1,global:!1,"throws":!0
}):f.error("no ajax"):f.globalEval((c.text||c.textContent||c.innerHTML||"").replace(ud,
""));
c.parentNode&&c.parentNode.removeChild(c)
})
}return this
}
});
f.buildFragment=function(b,d,g){
var l,e,j,p=b[0];
return d=d||A,d=!d.nodeType&&d[0]||d,d=d.ownerDocument||d,1===b.length&&"string"==typeof p&&512>p.length&&d===A&&"<"===p.charAt(0)&&!sd.test(p)&&(f.support.checkClone||!hc.test(p))&&(f.support.html5Clone||!qb.test(p))&&(e=!0,l=f.fragments[p],j=l!==c),l||(l=d.createDocumentFragment(),f.clean(b,d,l,g),e&&(f.fragments[p]=j&&l)),{
fragment:l,cacheable:e
}
};
f.fragments={

};
f.each({
appendTo:"append",
prependTo:"prepend",insertBefore:"before",insertAfter:"after",replaceAll:"replaceWith"
},function(b,c){
f.fn[b]=function(d){
var g,l=0,e=[];
d=f(d);
var j=d.length;
g=1===this.length&&this[0].parentNode;
if((null==g||g&&11===g.nodeType&&1===g.childNodes.length)&&1===j)return d[c](this[0]),this;
for(;
l<j;
l++)g=(0<l?this.clone(!0):this).get(),f(d[l])[c](g),e=e.concat(g);
return this.pushStack(e,b,d.selector)
}
});
f.extend({
clone:function(b,c,d){
var g,l,e,j;
f.support.html5Clone||f.isXMLDoc(b)||!qb.test("<"+b.nodeName+
">")?j=b.cloneNode(!0):(rb.innerHTML=b.outerHTML,rb.removeChild(j=rb.firstChild));
if((!f.support.noCloneEvent||!f.support.noCloneChecked)&&(1===b.nodeType||11===b.nodeType)&&!f.isXMLDoc(b)){
q(b,j);
g=t(b);
l=t(j);
for(e=0;
g[e];
++e)l[e]&&q(g[e],l[e])
}if(c&&(p(b,j),d)){
g=t(b);
l=t(j);
for(e=0;
g[e];
++e)p(g[e],l[e])
}return j
},clean:function(b,c,d,g){
var e,j,p,q,m,t,r,s=c===A&&ic,C=[];
if(!c||"undefined"==typeof c.createDocumentFragment)c=A;
for(e=0;
null!=(p=b[e]);
e++)if("number"==typeof p&&(p+=""),p){
if("string"==
typeof p)if(qd.test(p)){
s=s||l(c);
t=c.createElement("div");
s.appendChild(t);
p=p.replace(fc,"<$1></$2>");
j=(gc.exec(p)||["",""])[1].toLowerCase();
q=U[j]||U._default;
m=q[0];
for(t.innerHTML=q[1]+p+q[2];
m--;
)t=t.lastChild;
if(!f.support.tbody){
m=pd.test(p);
q="table"===j&&!m?t.firstChild&&t.firstChild.childNodes:"<table>"===q[1]&&!m?t.childNodes:[];
for(j=q.length-1;
0<=j;
--j)f.nodeName(q[j],"tbody")&&!q[j].childNodes.length&&q[j].parentNode.removeChild(q[j])
}!f.support.leadingWhitespace&&pb.test(p)&&t.insertBefore(c.createTextNode(pb.exec(p)[0]),
t.firstChild);
p=t.childNodes;
t.parentNode.removeChild(t)
}else p=c.createTextNode(p);
p.nodeType?C.push(p):f.merge(C,p)
}t&&(p=t=s=null);
if(!f.support.appendChecked)for(e=0;
null!=(p=C[e]);
e++)f.nodeName(p,"input")?y(p):"undefined"!=typeof p.getElementsByTagName&&f.grep(p.getElementsByTagName("input"),y);
if(d){
b=function(b){
if(!b.type||td.test(b.type))return g?g.push(b.parentNode?b.parentNode.removeChild(b):b):d.appendChild(b)
};
for(e=0;
null!=(p=C[e]);
e++)if(!f.nodeName(p,"script")||!b(p))d.appendChild(p),
"undefined"!=typeof p.getElementsByTagName&&(r=f.grep(f.merge([],p.getElementsByTagName("script")),b),C.splice.apply(C,[e+1,0].concat(r)),e+=r.length)
}return C
},cleanData:function(b,c){
for(var d,g,l,e,j=0,p=f.expando,q=f.cache,m=f.support.deleteExpando,t=f.event.special;
null!=(l=b[j]);
j++)if(c||f.acceptData(l))if(d=(g=l[p])&&q[g]){
if(d.events)for(e in d.events)t[e]?f.event.remove(l,e):f.removeEvent(l,e,d.handle);
q[g]&&(delete q[g],m?delete l[p]:l.removeAttribute?l.removeAttribute(p):l[p]=null,f.deletedIds.push(g))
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
Ua=f.uaMatch(Ac.userAgent);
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
b.fn.init=function(d,g){
return g&&g instanceof f&&!(g instanceof b)&&(g=b(g)),f.fn.init.call(this,d,g,c)
};
b.fn.init.prototype=b.fn;
var c=b(A);
return b
};
var P,ma,na,sb=/alpha\([^)]*\)/i,vd=/opacity=([^)]*)/,wd=/^(top|right|bottom|left)$/,xd=/^(none|table(?!-c[ea]).+)/,jc=/^margin/,wc=RegExp("^("+Ea+")(.*)$","i"),ya=RegExp("^("+Ea+")(?!px)[a-z%]+$","i"),yd=RegExp("^([-+])=("+Ea+")","i"),Xa={

},zd={
position:"absolute",
visibility:"hidden",display:"block"
},kc={
letterSpacing:0,fontWeight:400
},fa=["Top","Right","Bottom","Left"],xb=["Webkit","O","Moz","ms"],Ad=f.fn.toggle;
f.fn.extend({
css:function(b,d){
return f.access(this,function(b,d,g){
return g!==c?f.style(b,d,g):f.css(b,d)
},b,d,1<arguments.length)
},show:function(){
return H(this,!0)
},hide:function(){
return H(this)
},toggle:function(b,c){
var d="boolean"==typeof b;
return f.isFunction(b)&&f.isFunction(c)?Ad.apply(this,arguments):this.each(function(){
(d?b:E(this))?f(this).show():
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
},style:function(b,d,g,l){
if(b&&!(3===b.nodeType||8===b.nodeType||!b.style)){
var e,j,p,q=f.camelCase(d),m=b.style;
d=f.cssProps[q]||(f.cssProps[q]=C(m,q));
p=f.cssHooks[d]||f.cssHooks[q];
if(g===c)return p&&"get"in p&&(e=p.get(b,
!1,l))!==c?e:m[d];
j=typeof g;
"string"===j&&(e=yd.exec(g))&&(g=(e[1]+1)*e[2]+parseFloat(f.css(b,d)),j="number");
if(!(null==g||"number"===j&&isNaN(g)))if("number"===j&&!f.cssNumber[q]&&(g+="px"),!p||!("set"in p)||(g=p.set(b,g,l))!==c)try{
m[d]=g
}catch(t){

}
}
},css:function(b,d,g,l){
var e,j,p,q=f.camelCase(d);
return d=f.cssProps[q]||(f.cssProps[q]=C(b.style,q)),p=f.cssHooks[d]||f.cssHooks[q],p&&"get"in p&&(e=p.get(b,!0,l)),e===c&&(e=P(b,d)),"normal"===e&&d in kc&&(e=kc[d]),g||l!==c?(j=parseFloat(e),g||
f.isNumeric(j)?j||0:e):e
},swap:function(b,c,d){
var g,f={

};
for(g in c)f[g]=b.style[g],b.style[g]=c[g];
d=d.call(b);
for(g in c)b.style[g]=f[g];
return d
}
});
b.getComputedStyle?P=function(c,d){
var g,l,e,j,p=b.getComputedStyle(c,null),q=c.style;
return p&&(g=p[d],""===g&&!f.contains(c.ownerDocument,c)&&(g=f.style(c,d)),ya.test(g)&&jc.test(d)&&(l=q.width,e=q.minWidth,j=q.maxWidth,q.minWidth=q.maxWidth=q.width=g,g=p.width,q.width=l,q.minWidth=e,q.maxWidth=j)),g
}:A.documentElement.currentStyle&&(P=function(b,
c){
var d,g,f=b.currentStyle&&b.currentStyle[c],l=b.style;
return null==f&&l&&l[c]&&(f=l[c]),ya.test(f)&&!wd.test(c)&&(d=l.left,g=b.runtimeStyle&&b.runtimeStyle.left,g&&(b.runtimeStyle.left=b.currentStyle.left),l.left="fontSize"===c?"1em":f,f=l.pixelLeft+"px",l.left=d,g&&(b.runtimeStyle.left=g)),""===f?"auto":f
});
f.each(["height","width"],function(b,c){
f.cssHooks[c]={
get:function(b,d,g){
if(d)return 0===b.offsetWidth&&xd.test(P(b,"display"))?f.swap(b,zd,function(){
return aa(b,c,g)
}):aa(b,c,g)
},set:function(b,
d,g){
return D(b,d,g?F(b,c,g,f.support.boxSizing&&"border-box"===f.css(b,"boxSizing")):0)
}
}
});
f.support.opacity||(f.cssHooks.opacity={
get:function(b,c){
return vd.test((c&&b.currentStyle?b.currentStyle.filter:b.style.filter)||"")?0.01*parseFloat(RegExp.$1)+"":c?"1":""
},set:function(b,c){
var d=b.style,g=b.currentStyle,l=f.isNumeric(c)?"alpha(opacity="+100*c+")":"",e=g&&g.filter||d.filter||"";
d.zoom=1;
if(!(1<=c&&""===f.trim(e.replace(sb,""))&&d.removeAttribute&&(d.removeAttribute("filter"),g&&!g.filter)))d.filter=
sb.test(e)?e.replace(sb,l):e+" "+l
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
var g=P(b,c);
return ya.test(g)?f(b).position()[c]+"px":g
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
var g="string"==typeof d?d.split(" "):[d],f={

};
for(d=0;
4>d;
d++)f[b+fa[d]+c]=g[d]||g[d-2]||g[0];
return f
}
};
jc.test(b)||(f.cssHooks[b+c].set=D)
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
var g,l=[],e=function(b,c){
c=f.isFunction(c)?c():null==c?"":c;
l[l.length]=encodeURIComponent(b)+"="+encodeURIComponent(c)
};
d===c&&(d=f.ajaxSettings&&f.ajaxSettings.traditional);
if(f.isArray(b)||b.jquery&&!f.isPlainObject(b))f.each(b,function(){
e(this.name,this.value)
});
else for(g in b)I(g,b[g],d,e);
return l.join("&").replace(Bd,"+")
};
var qa,la,Ed=/#.*$/,Fd=/^(.*?):[ \t]*([^\r\n]*)\r?$/mg,Gd=/^(?:GET|HEAD)$/,Hd=/^\/\//,mc=/\?/,Id=/<script\b[^<]*(?:(?!<\/script>)<[^<]*)*<\/script>/gi,
Jd=/([?&])_=[^&]*/,nc=/^([\w\+\.\-]+:)(?:\/\/([^\/?#:]*)(?::(\d+)|)|)/,oc=f.fn.load,Ya={

},pc={

},qc=["*/"]+["*"];
try{
la=zc.href
}catch(Sd){
la=A.createElement("a"),la.href="",la=la.href
}qa=nc.exec(la.toLowerCase())||[];
f.fn.load=function(b,d,g){
if("string"!=typeof b&&oc)return oc.apply(this,arguments);
if(!this.length)return this;
var l,e,j,p=this,q=b.indexOf(" ");
return 0<=q&&(l=b.slice(q,b.length),b=b.slice(0,q)),f.isFunction(d)?(g=d,d=c):d&&"object"==typeof d&&(e="POST"),f.ajax({
url:b,type:e,dataType:"html",
data:d,complete:function(b,c){
g&&p.each(g,j||[b.responseText,c,b])
}
}).done(function(b){
j=arguments;
p.html(l?f("<div>").append(b.replace(Id,"")).find(l):b)
}),this
};
f.each("ajaxStart ajaxStop ajaxComplete ajaxError ajaxSuccess ajaxSend".split(" "),function(b,c){
f.fn[c]=function(b){
return this.on(c,b)
}
});
f.each(["get","post"],function(b,d){
f[d]=function(b,g,l,e){
return f.isFunction(g)&&(e=e||l,l=g,g=c),f.ajax({
type:d,url:b,data:g,success:l,dataType:e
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
return c?zb(b,f.ajaxSettings):(c=b,b=f.ajaxSettings),zb(b,c),b
},ajaxSettings:{
url:la,isLocal:/^(?:about|app|app\-storage|.+\-extension|file|res|widget):$/.test(qa[1]),global:!0,type:"GET",contentType:"application/x-www-form-urlencoded;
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
},ajaxPrefilter:yb(Ya),ajaxTransport:yb(pc),ajax:function(b,d){
function g(b,d,j,n){
var u,m,r,z,B,R=d;
if(2!==H){
H=2;
q&&clearTimeout(q);
p=c;
e=n||"";
G.readyState=0<b?4:0;
if(j){
z=y;
n=G;
var T,D,F,K,M=z.contents,L=z.dataTypes,N=z.responseFields;
for(D in N)D in j&&(n[N[D]]=j[D]);
for(;
"*"===L[0];
)L.shift(),
T===c&&(T=z.mimeType||n.getResponseHeader("content-type"));
if(T)for(D in M)if(M[D]&&M[D].test(T)){
L.unshift(D);
break
}if(L[0]in j)F=L[0];
else{
for(D in j){
if(!L[0]||z.converters[D+" "+L[0]]){
F=D;
break
}K||(K=D)
}F=F||K
}z=j=F?(F!==L[0]&&L.unshift(F),j[F]):void 0
}if(200<=b&&300>b||304===b)if(y.ifModified&&(B=G.getResponseHeader("Last-Modified"),B&&(f.lastModified[l]=B),B=G.getResponseHeader("Etag"),B&&(f.etag[l]=B)),304===b)R="notmodified",u=!0;
else{
var I;
a:{
u=y;
m=z;
var P,R=u.dataTypes.slice();
j=R[0];
T=
{

};
D=0;
u.dataFilter&&(m=u.dataFilter(m,u.dataType));
if(R[1])for(I in u.converters)T[I.toLowerCase()]=u.converters[I];
for(;
r=R[++D];
)if("*"!==r){
if("*"!==j&&j!==r){
I=T[j+" "+r]||T["* "+r];
if(!I)for(P in T)if(B=P.split(" "),B[1]===r&&(I=T[j+" "+B[0]]||T["* "+B[0]])){
!0===I?I=T[P]:!0!==T[P]&&(r=B[0],R.splice(D--,0,r));
break
}if(!0!==I)if(I&&u["throws"])m=I(m);
else try{
m=I(m)
}catch(Q){
I={
state:"parsererror",error:I?Q:"No conversion from "+j+" to "+r
};
break a
}
}j=r
}I={
state:"success",data:m
}
}u=I;
R=u.state;

m=u.data;
r=u.error;
u=!r
}else if(r=R,!R||b)R="error",0>b&&(b=0);
G.status=b;
G.statusText=(d||R)+"";
u?A.resolveWith(s,[m,R,G]):A.rejectWith(s,[G,R,r]);
G.statusCode(J);
J=c;
t&&C.trigger("ajax"+(u?"Success":"Error"),[G,y,u?m:r]);
E.fireWith(s,[G,R]);
t&&(C.trigger("ajaxComplete",[G,y]),--f.active||f.event.trigger("ajaxStop"))
}
}"object"==typeof b&&(d=b,b=c);
d=d||{

};
var l,e,j,p,q,m,t,r,y=f.ajaxSetup({

},d),s=y.context||y,C=s!==y&&(s.nodeType||s instanceof f)?f(s):f.event,A=f.Deferred(),E=f.Callbacks("once memory"),
J=y.statusCode||{

},D={

},F={

},H=0,K="canceled",G={
readyState:0,setRequestHeader:function(b,c){
if(!H){
var d=b.toLowerCase();
b=F[d]=F[d]||b;
D[b]=c
}return this
},getAllResponseHeaders:function(){
return 2===H?e:null
},getResponseHeader:function(b){
var d;
if(2===H){
if(!j)for(j={

};
d=Fd.exec(e);
)j[d[1].toLowerCase()]=d[2];
d=j[b.toLowerCase()]
}return d===c?null:d
},overrideMimeType:function(b){
return H||(y.mimeType=b),this
},abort:function(b){
return b=b||K,p&&p.abort(b),g(0,b),this
}
};
A.promise(G);
G.success=G.done;

G.error=G.fail;
G.complete=E.add;
G.statusCode=function(b){
if(b){
var c;
if(2>H)for(c in b)J[c]=[J[c],b[c]];
else c=b[G.status],G.always(c)
}return this
};
y.url=((b||y.url)+"").replace(Ed,"").replace(Hd,qa[1]+"//");
y.dataTypes=f.trim(y.dataType||"*").toLowerCase().split(ga);
null==y.crossDomain&&(m=nc.exec(y.url.toLowerCase())||!1,y.crossDomain=m&&m.join(":")+(m[3]?"":"http:"===m[1]?80:443)!==qa.join(":")+(qa[3]?"":"http:"===qa[1]?80:443));
y.data&&y.processData&&"string"!=typeof y.data&&(y.data=f.param(y.data,
y.traditional));
za(Ya,y,d,G);
if(2===H)return G;
t=y.global;
y.type=y.type.toUpperCase();
y.hasContent=!Gd.test(y.type);
t&&0===f.active++&&f.event.trigger("ajaxStart");
if(!y.hasContent&&(y.data&&(y.url+=(mc.test(y.url)?"&":"?")+y.data,delete y.data),l=y.url,!1===y.cache)){
m=f.now();
var M=y.url.replace(Jd,"$1_="+m);
y.url=M+(M===y.url?(mc.test(y.url)?"&":"?")+"_="+m:"")
}(y.data&&y.hasContent&&!1!==y.contentType||d.contentType)&&G.setRequestHeader("Content-Type",y.contentType);
y.ifModified&&(l=l||y.url,
f.lastModified[l]&&G.setRequestHeader("If-Modified-Since",f.lastModified[l]),f.etag[l]&&G.setRequestHeader("If-None-Match",f.etag[l]));
G.setRequestHeader("Accept",y.dataTypes[0]&&y.accepts[y.dataTypes[0]]?y.accepts[y.dataTypes[0]]+("*"!==y.dataTypes[0]?", "+qc+";
 q=0.01":""):y.accepts["*"]);
for(r in y.headers)G.setRequestHeader(r,y.headers[r]);
if(!y.beforeSend||!1!==y.beforeSend.call(s,G,y)&&2!==H){
K="abort";
for(r in{
success:1,error:1,complete:1
})G[r](y[r]);
if(p=za(pc,y,d,G)){
G.readyState=1;
t&&C.trigger("ajaxSend",
[G,y]);
y.async&&0<y.timeout&&(q=setTimeout(function(){
G.abort("timeout")
},y.timeout));
try{
H=1,p.send(D,g)
}catch(L){
if(2>H)g(-1,L);
else throw L;

}
}else g(-1,"No Transport");
return G
}return G.abort()
},active:0,lastModified:{

},etag:{

}
});
var rc=[],Kd=/\?/,Va=/(=)\?(?=&|$)|\?\?/,Ld=f.now();
f.ajaxSetup({
jsonp:"callback",jsonpCallback:function(){
var b=rc.pop()||f.expando+"_"+Ld++;
return this[b]=!0,b
}
});
f.ajaxPrefilter("json jsonp",function(d,g,l){
var e,j,p,q=d.data,m=d.url,t=!1!==d.jsonp,r=t&&Va.test(m),
y=t&&!r&&"string"==typeof q&&!(d.contentType||"").indexOf("application/x-www-form-urlencoded")&&Va.test(q);
if("jsonp"===d.dataTypes[0]||r||y)return e=d.jsonpCallback=f.isFunction(d.jsonpCallback)?d.jsonpCallback():d.jsonpCallback,j=b[e],r?d.url=m.replace(Va,"$1"+e):y?d.data=q.replace(Va,"$1"+e):t&&(d.url+=(Kd.test(m)?"&":"?")+d.jsonp+"="+e),d.converters["script json"]=function(){
return p||f.error(e+" was not called"),p[0]
},d.dataTypes[0]="json",b[e]=function(){
p=arguments
},l.always(function(){
b[e]=
j;
d[e]&&(d.jsonpCallback=g.jsonpCallback,rc.push(e));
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
var d,g=
A.head||A.getElementsByTagName("head")[0]||A.documentElement;
return{
send:function(f,l){
d=A.createElement("script");
d.async="async";
b.scriptCharset&&(d.charset=b.scriptCharset);
d.src=b.url;
d.onload=d.onreadystatechange=function(b,f){
if(f||!d.readyState||/loaded|complete/.test(d.readyState))d.onload=d.onreadystatechange=null,g&&d.parentNode&&g.removeChild(d),d=c,f||l(200,"success")
};
g.insertBefore(d,g.firstChild)
},abort:function(){
d&&d.onload(0,1)
}
}
}
});
var ra,tb=b.ActiveXObject?function(){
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
var ub=f.ajaxSettings.xhr();
f.extend(f.support,{
ajax:!!ub,cors:!!ub&&"withCredentials"in ub
});
f.support.ajax&&f.ajaxTransport(function(d){
if(!d.crossDomain||f.support.cors){
var g;
return{
send:function(l,e){
var j,p,q=d.xhr();
d.username?q.open(d.type,d.url,d.async,d.username,d.password):q.open(d.type,d.url,d.async);
if(d.xhrFields)for(p in d.xhrFields)q[p]=
d.xhrFields[p];
d.mimeType&&q.overrideMimeType&&q.overrideMimeType(d.mimeType);
!d.crossDomain&&!l["X-Requested-With"]&&(l["X-Requested-With"]="XMLHttpRequest");
try{
for(p in l)q.setRequestHeader(p,l[p])
}catch(m){

}q.send(d.hasContent&&d.data||null);
g=function(b,l){
var p,m,t,r,y;
try{
if(g&&(l||4===q.readyState))if(g=c,j&&(q.onreadystatechange=f.noop,tb&&delete ra[j]),l)4!==q.readyState&&q.abort();
else{
p=q.status;
t=q.getAllResponseHeaders();
r={

};
(y=q.responseXML)&&y.documentElement&&(r.xml=y);
try{
r.text=
q.responseText
}catch(s){

}try{
m=q.statusText
}catch(z){
m=""
}!p&&d.isLocal&&!d.crossDomain?p=r.text?200:404:1223===p&&(p=204)
}
}catch(C){
l||e(-1,C)
}r&&e(p,m,r,t)
};
d.async?4===q.readyState?setTimeout(g,0):(j=++Md,tb&&(ra||(ra={

},f(b).unload(tb)),ra[j]=g),q.onreadystatechange=g):g()
},abort:function(){
g&&g(0,1)
}
}
}
});
var Aa,Wa,Nd=/^(?:toggle|show|hide)$/,Od=RegExp("^(?:([-+])=|)("+Ea+")([a-z%]*)$","i"),Pd=/queueHooks$/,Ba=[function(b,c,d){
var g,l,e,j,p,q,m=this,t=b.style,r={

},y=[],s=b.nodeType&&E(b);
d.queue||
(p=f._queueHooks(b,"fx"),null==p.unqueued&&(p.unqueued=0,q=p.empty.fire,p.empty.fire=function(){
p.unqueued||q()
}),p.unqueued++,m.always(function(){
m.always(function(){
p.unqueued--;
f.queue(b,"fx").length||p.empty.fire()
})
}));
1===b.nodeType&&("height"in c||"width"in c)&&(d.overflow=[t.overflow,t.overflowX,t.overflowY],"inline"===f.css(b,"display")&&"none"===f.css(b,"float")&&(!f.support.inlineBlockNeedsLayout||"inline"===ea(b.nodeName)?t.display="inline-block":t.zoom=1));
d.overflow&&(t.overflow="hidden",
f.support.shrinkWrapBlocks||m.done(function(){
t.overflow=d.overflow[0];
t.overflowX=d.overflow[1];
t.overflowY=d.overflow[2]
}));
for(g in c)l=c[g],Nd.exec(l)&&(delete c[g],l!==(s?"hide":"show")&&y.push(g));
if(l=y.length){
e=f._data(b,"fxshow")||f._data(b,"fxshow",{

});
s?f(b).show():m.done(function(){
f(b).hide()
});
m.done(function(){
var c;
f.removeData(b,"fxshow",!0);
for(c in r)f.style(b,c,r[c])
});
for(g=0;
g<l;
g++)c=y[g],j=m.createTween(c,s?e[c]:0),r[c]=e[c]||f.style(b,c),c in e||(e[c]=j.start,s&&(j.end=j.start,
j.start="width"===c||"height"===c?1:0))
}
}],sa={
"*":[function(b,c){
var d,g,l=this.createTween(b,c),e=Od.exec(c),j=l.cur(),p=+j||0,q=1,m=20;
if(e){
d=+e[2];
g=e[3]||(f.cssNumber[b]?"":"px");
if("px"!==g&&p){
p=f.css(l.elem,b,!0)||d||1;
do q=q||".5",p/=q,f.style(l.elem,b,p+g);
while(q!==(q=l.cur()/j)&&1!==q&&--m)
}l.unit=g;
l.start=p;
l.end=e[1]?p+(e[1]+1)*d:d
}return l
}]
};
f.Animation=f.extend(Cb,{
tweener:function(b,c){
f.isFunction(b)?(c=b,b=["*"]):b=b.split(" ");
for(var d,g=0,l=b.length;
g<l;
g++)d=b[g],sa[d]=sa[d]||
[],sa[d].unshift(c)
},prefilter:function(b,c){
c?Ba.unshift(b):Ba.push(b)
}
});
f.Tween=Q;
Q.prototype={
constructor:Q,init:function(b,c,d,g,l,e){
this.elem=b;
this.prop=d;
this.easing=l||"swing";
this.options=c;
this.start=this.now=this.cur();
this.end=g;
this.unit=e||(f.cssNumber[d]?"":"px")
},cur:function(){
var b=Q.propHooks[this.prop];
return b&&b.get?b.get(this):Q.propHooks._default.get(this)
},run:function(b){
var c,d=Q.propHooks[this.prop];
return this.options.duration?this.pos=c=f.easing[this.easing](b,this.options.duration*
b,0,1,this.options.duration):this.pos=c=b,this.now=(this.end-this.start)*c+this.start,this.options.step&&this.options.step.call(this.elem,this.now,this),d&&d.set?d.set(this):Q.propHooks._default.set(this),this
}
};
Q.prototype.init.prototype=Q.prototype;
Q.propHooks={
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
Q.propHooks.scrollTop=Q.propHooks.scrollLeft={
set:function(b){
b.elem.nodeType&&b.elem.parentNode&&(b.elem[b.prop]=b.now)
}
};
f.each(["toggle","show","hide"],function(b,c){
var d=f.fn[c];
f.fn[c]=function(g,l,e){
return null==g||"boolean"==typeof g||!b&&f.isFunction(g)&&f.isFunction(l)?d.apply(this,arguments):this.animate(Ca(c,!0),g,l,e)
}
});
f.fn.extend({
fadeTo:function(b,c,d,g){
return this.filter(E).css("opacity",
0).show().end().animate({
opacity:c
},b,d,g)
},animate:function(b,c,d,g){
var l=f.isEmptyObject(b),e=f.speed(c,d,g);
c=function(){
var c=Cb(this,f.extend({

},b),e);
l&&c.stop(!0)
};
return l||!1===e.queue?this.each(c):this.queue(e.queue,c)
},stop:function(b,d,g){
var l=function(b){
var c=b.stop;
delete b.stop;
c(g)
};
return"string"!=typeof b&&(g=d,d=b,b=c),d&&!1!==b&&this.queue(b||"fx",[]),this.each(function(){
var c=!0,d=null!=b&&b+"queueHooks",e=f.timers,j=f._data(this);
if(d)j[d]&&j[d].stop&&l(j[d]);
else for(d in j)j[d]&&
j[d].stop&&Pd.test(d)&&l(j[d]);
for(d=e.length;
d--;
)e[d].elem===this&&(null==b||e[d].queue===b)&&(e[d].anim.stop(g),c=!1,e.splice(d,1));
(c||!g)&&f.dequeue(this,b)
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
f.fn[b]=function(b,d,g){
return this.animate(c,b,d,g)
}
});
f.speed=function(b,c,d){
var g=b&&"object"==typeof b?f.extend({

},b):{
complete:d||!d&&c||f.isFunction(b)&&b,duration:b,
easing:d&&c||c&&!f.isFunction(c)&&c
};
g.duration=f.fx.off?0:"number"==typeof g.duration?g.duration:g.duration in f.fx.speeds?f.fx.speeds[g.duration]:f.fx.speeds._default;
if(null==g.queue||!0===g.queue)g.queue="fx";
return g.old=g.complete,g.complete=function(){
f.isFunction(g.old)&&g.old.call(this);
g.queue&&f.dequeue(this,g.queue)
},g
};
f.easing={
linear:function(b){
return b
},swing:function(b){
return 0.5-Math.cos(b*Math.PI)/2
}
};
f.timers=[];
f.fx=Q.prototype.init;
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
var sc=/^(?:body|html)$/i;
f.fn.offset=function(b){
if(arguments.length)return b===
c?this:this.each(function(c){
f.offset.setOffset(this,b,c)
});
var d,g,l,e,j,p,q,m={
top:0,left:0
},t=this[0],r=t&&t.ownerDocument;
if(r)return(g=r.body)===t?f.offset.bodyOffset(t):(d=r.documentElement,f.contains(d,t)?("undefined"!=typeof t.getBoundingClientRect&&(m=t.getBoundingClientRect()),l=Db(r),e=d.clientTop||g.clientTop||0,j=d.clientLeft||g.clientLeft||0,p=l.pageYOffset||d.scrollTop,q=l.pageXOffset||d.scrollLeft,{
top:m.top+p-e,left:m.left+q-j
}):m)
};
f.offset={
bodyOffset:function(b){
var c=b.offsetTop,
d=b.offsetLeft;
return f.support.doesNotIncludeMarginInBodyOffset&&(c+=parseFloat(f.css(b,"marginTop"))||0,d+=parseFloat(f.css(b,"marginLeft"))||0),{
top:c,left:d
}
},setOffset:function(b,c,d){
var g=f.css(b,"position");
"static"===g&&(b.style.position="relative");
var l=f(b),e=l.offset(),j=f.css(b,"top"),p=f.css(b,"left"),q={

},m={

},t,r;
("absolute"===g||"fixed"===g)&&-1<f.inArray("auto",[j,p])?(m=l.position(),t=m.top,r=m.left):(t=parseFloat(j)||0,r=parseFloat(p)||0);
f.isFunction(c)&&(c=c.call(b,d,e));
null!=
c.top&&(q.top=c.top-e.top+t);
null!=c.left&&(q.left=c.left-e.left+r);
"using"in c?c.using.call(b,q):l.css(q)
}
};
f.fn.extend({
position:function(){
if(this[0]){
var b=this[0],c=this.offsetParent(),d=this.offset(),g=sc.test(c[0].nodeName)?{
top:0,left:0
}:c.offset();
return d.top-=parseFloat(f.css(b,"marginTop"))||0,d.left-=parseFloat(f.css(b,"marginLeft"))||0,g.top+=parseFloat(f.css(c[0],"borderTopWidth"))||0,g.left+=parseFloat(f.css(c[0],"borderLeftWidth"))||0,{
top:d.top-g.top,left:d.left-g.left
}
}
},offsetParent:function(){
return this.map(function(){
for(var b=
this.offsetParent||A.body;
b&&!sc.test(b.nodeName)&&"static"===f.css(b,"position");
)b=b.offsetParent;
return b||A.body
})
}
});
f.each({
scrollLeft:"pageXOffset",scrollTop:"pageYOffset"
},function(b,d){
var g=/Y/.test(d);
f.fn[b]=function(l){
return f.access(this,function(b,l,e){
var j=Db(b);
if(e===c)return j?d in j?j[d]:j.document.documentElement[l]:b[l];
j?j.scrollTo(g?f(j).scrollLeft():e,g?e:f(j).scrollTop()):b[l]=e
},b,l,arguments.length,null)
}
});
f.each({
Height:"height",Width:"width"
},function(b,d){
f.each({
padding:"inner"+
b,content:d,"":"outer"+b
},function(g,l){
f.fn[l]=function(l,e){
var j=arguments.length&&(g||"boolean"!=typeof l),p=g||(!0===l||!0===e?"margin":"border");
return f.access(this,function(d,g,l){
var e;
return f.isWindow(d)?d.document.documentElement["client"+b]:9===d.nodeType?(e=d.documentElement,Math.max(d.body["scroll"+b],e["scroll"+b],d.body["offset"+b],e["offset"+b],e["client"+b])):l===c?f.css(d,g,l,p):f.style(d,g,l,p)
},d,j?l:c,j,null)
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
var m=document.createElement("object");

m.id="jukebox-flashstream-"+this.id;
m.setAttribute("type","application/x-shockwave-flash");
m.setAttribute("classid","clsid:d27cdb6e-ae6d-11cf-96b8-444553540000");
m.setAttribute("width","0");
m.setAttribute("height","0");
j.movie=d+"?x="+(Date.now?Date.now():+new Date);
j.flashvars=b.join("&amp;
");
for(e in j)b=document.createElement("param"),b.setAttribute("name",e),b.setAttribute("value",j[e]),m.appendChild(b);
c.outerHTML=m.outerHTML;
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
d,e,j=0,m=c.length;
j<m;
j++)if(e=c[j].e,c[j].m.length&&"object"===typeof c[j].m)for(var s=0,r=c[j].m.length;
s<r;
s++)if(d=c[j].m[s],""!==b.canPlayType(d)){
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
}catch(g){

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
var b=function(){
this.init()
};
b.prototype={
init:function(){
var b=this||c;
b._codecs={

};
b._howls=[];
b._muted=!1;
b._volume=1;
b._canPlayEvent="canplaythrough";
b._navigator="undefined"!==typeof window&&window.navigator?window.navigator:null;
b.masterGain=null;
b.noAudio=!1;
b.usingWebAudio=!0;
b.autoSuspend=!0;
b.ctx=null;
b.mobileAutoEnable=!0;
b._setup();
return b
},volume:function(b){
var d=this||c;
b=parseFloat(b);
d.ctx||r();
if("undefined"!==typeof b&&0<=b&&1>=b){
d._volume=b;
if(d._muted)return d;

d.usingWebAudio&&(d.masterGain.gain.value=b);
for(var e=0;
e<d._howls.length;
e++)if(!d._howls[e]._webAudio)for(var j=d._howls[e]._getSoundIds(),m=0;
m<j.length;
m++){
var y=d._howls[e]._soundById(j[m]);
y&&y._node&&(y._node.volume=y._volume*b)
}return d
}return d._volume
},mute:function(b){
var d=this||c;
d.ctx||r();
d._muted=b;
d.usingWebAudio&&(d.masterGain.gain.value=b?0:d._volume);
for(var e=0;
e<d._howls.length;
e++)if(!d._howls[e]._webAudio)for(var j=d._howls[e]._getSoundIds(),m=0;
m<j.length;
m++){
var y=d._howls[e]._soundById(j[m]);

y&&y._node&&(y._node.muted=b?!0:y._muted)
}return d
},unload:function(){
for(var b=this||c,d=b._howls.length-1;
0<=d;
d--)b._howls[d].unload();
b.usingWebAudio&&b.ctx&&"undefined"!==typeof b.ctx.close&&(b.ctx.close(),b.ctx=null,r());
return b
},codecs:function(b){
return(this||c)._codecs[b.replace(/^x-/,"")]
},_setup:function(){
var b=this||c;
b.state=b.ctx?b.ctx.state||"running":"running";
b._autoSuspend();
if(!b.usingWebAudio)if("undefined"!==typeof Audio)try{
var d=new Audio;
"undefined"===typeof d.oncanplaythrough&&
(b._canPlayEvent="canplay")
}catch(e){
b.noAudio=!0
}else b.noAudio=!0;
try{
d=new Audio,d.muted&&(b.noAudio=!0)
}catch(j){

}b.noAudio||b._setupCodecs();
return b
},_setupCodecs:function(){
var b=this||c,d=null;
try{
d="undefined"!==typeof Audio?new Audio:null
}catch(e){
return b
}if(!d||"function"!==typeof d.canPlayType)return b;
var j=d.canPlayType("audio/mpeg;
").replace(/^no$/,""),m=b._navigator&&b._navigator.userAgent.match(/OPR\/([0-6].)/g),m=m&&33>parseInt(m[0].split("/")[1],10);
b._codecs={
mp3:!(m||!j&&!d.canPlayType("audio/mp3;
").replace(/^no$/,
"")),mpeg:!!j,opus:!!d.canPlayType('audio/ogg;
 codecs="opus"').replace(/^no$/,""),ogg:!!d.canPlayType('audio/ogg;
 codecs="vorbis"').replace(/^no$/,""),oga:!!d.canPlayType('audio/ogg;
 codecs="vorbis"').replace(/^no$/,""),wav:!!d.canPlayType('audio/wav;
 codecs="1"').replace(/^no$/,""),aac:!!d.canPlayType("audio/aac;
").replace(/^no$/,""),caf:!!d.canPlayType("audio/x-caf;
").replace(/^no$/,""),m4a:!!(d.canPlayType("audio/x-m4a;
")||d.canPlayType("audio/m4a;
")||d.canPlayType("audio/aac;
")).replace(/^no$/,
""),mp4:!!(d.canPlayType("audio/x-mp4;
")||d.canPlayType("audio/mp4;
")||d.canPlayType("audio/aac;
")).replace(/^no$/,""),weba:!!d.canPlayType('audio/webm;
 codecs="vorbis"').replace(/^no$/,""),webm:!!d.canPlayType('audio/webm;
 codecs="vorbis"').replace(/^no$/,""),dolby:!!d.canPlayType('audio/mp4;
 codecs="ec-3"').replace(/^no$/,""),flac:!!(d.canPlayType("audio/x-flac;
")||d.canPlayType("audio/flac;
")).replace(/^no$/,"")
};
return b
},_enableMobileAudio:function(){
var b=this||c,d=/iPhone|iPad|iPod|Android|BlackBerry|BB10|Silk|Mobi/i.test(b._navigator&&
b._navigator.userAgent),e=!!("ontouchend"in window||b._navigator&&0<b._navigator.maxTouchPoints||b._navigator&&0<b._navigator.msMaxTouchPoints);
if(!b._mobileEnabled&&b.ctx&&(d||e)){
b._mobileEnabled=!1;
!b._mobileUnloaded&&44100!==b.ctx.sampleRate&&(b._mobileUnloaded=!0,b.unload());
b._scratchBuffer=b.ctx.createBuffer(1,1,22050);
var j=function(){
var c=b.ctx.createBufferSource();
c.buffer=b._scratchBuffer;
c.connect(b.ctx.destination);
"undefined"===typeof c.start?c.noteOn(0):c.start(0);
c.onended=function(){
c.disconnect(0);

b._mobileEnabled=!0;
b.mobileAutoEnable=!1;
document.removeEventListener("touchend",j,!0)
}
};
document.addEventListener("touchend",j,!0);
return b
}
},_autoSuspend:function(){
var b=this;
if(b.autoSuspend&&b.ctx&&"undefined"!==typeof b.ctx.suspend&&c.usingWebAudio){
for(var d=0;
d<b._howls.length;
d++)if(b._howls[d]._webAudio)for(var e=0;
e<b._howls[d]._sounds.length;
e++)if(!b._howls[d]._sounds[e]._paused)return b;
b._suspendTimer&&clearTimeout(b._suspendTimer);
b._suspendTimer=setTimeout(function(){
b.autoSuspend&&
(b._suspendTimer=null,b.state="suspending",b.ctx.suspend().then(function(){
b.state="suspended";
b._resumeAfterSuspend&&(delete b._resumeAfterSuspend,b._autoResume())
}))
},3E4);
return b
}
},_autoResume:function(){
var b=this;
if(b.ctx&&"undefined"!==typeof b.ctx.resume&&c.usingWebAudio)return"running"===b.state&&b._suspendTimer?(clearTimeout(b._suspendTimer),b._suspendTimer=null):"suspended"===b.state?(b.state="resuming",b.ctx.resume().then(function(){
b.state="running";
for(var c=0;
c<b._howls.length;
c++)b._howls[c]._emit("resume")
}),
b._suspendTimer&&(clearTimeout(b._suspendTimer),b._suspendTimer=null)):"suspending"===b.state&&(b._resumeAfterSuspend=!0),b
}
};
var c=new b,d=function(b){
!b.src||0===b.src.length?console.error("An array of source files must be passed with any new Howl."):this.init(b)
};
d.prototype={
init:function(b){
var d=this;
c.ctx||r();
d._autoplay=b.autoplay||!1;
d._format="string"!==typeof b.format?b.format:[b.format];
d._html5=b.html5||!1;
d._muted=b.mute||!1;
d._loop=b.loop||!1;
d._pool=b.pool||5;
d._preload="boolean"===
typeof b.preload?b.preload:!0;
d._rate=b.rate||1;
d._sprite=b.sprite||{

};
d._src="string"!==typeof b.src?b.src:[b.src];
d._volume=void 0!==b.volume?b.volume:1;
d._duration=0;
d._state="unloaded";
d._sounds=[];
d._endTimers={

};
d._queue=[];
d._onend=b.onend?[{
fn:b.onend
}]:[];
d._onfade=b.onfade?[{
fn:b.onfade
}]:[];
d._onload=b.onload?[{
fn:b.onload
}]:[];
d._onloaderror=b.onloaderror?[{
fn:b.onloaderror
}]:[];
d._onpause=b.onpause?[{
fn:b.onpause
}]:[];
d._onplay=b.onplay?[{
fn:b.onplay
}]:[];
d._onstop=b.onstop?[{
fn:b.onstop
}]:
[];
d._onmute=b.onmute?[{
fn:b.onmute
}]:[];
d._onvolume=b.onvolume?[{
fn:b.onvolume
}]:[];
d._onrate=b.onrate?[{
fn:b.onrate
}]:[];
d._onseek=b.onseek?[{
fn:b.onseek
}]:[];
d._onresume=[];
d._webAudio=c.usingWebAudio&&!d._html5;
"undefined"!==typeof c.ctx&&c.ctx&&c.mobileAutoEnable&&c._enableMobileAudio();
c._howls.push(d);
d._autoplay&&d._queue.push({
event:"play",action:function(){
d.play()
}
});
d._preload&&d.load();
return d
},load:function(){
var b=null;
if(c.noAudio)this._emit("loaderror",null,"No audio support.");

else{
"string"===typeof this._src&&(this._src=[this._src]);
for(var d=0;
d<this._src.length;
d++){
var p,q;
if(this._format&&this._format[d])p=this._format[d];
else{
q=this._src[d];
if("string"!==typeof q){
this._emit("loaderror",null,"Non-string found in selected audio sources - ignoring.");
continue
}(p=/^data:audio\/([^;
,]+);
/i.exec(q))||(p=/\.([^.]+)$/.exec(q.split("?",1)[0]));
p&&(p=p[1].toLowerCase())
}if(c.codecs(p)){
b=this._src[d];
break
}
}if(b){
this._src=b;
this._state="loading";
"https:"===window.location.protocol&&
"http:"===b.slice(0,5)&&(this._html5=!0,this._webAudio=!1);
new e(this);
if(this._webAudio){
var t=this,r=t._src;
if(j[r])t._duration=j[r].duration,s(t);
else if(/^data:[^;
]+;
base64,/.test(r)){
b=atob(r.split(",")[1]);
d=new Uint8Array(b.length);
for(p=0;
p<b.length;
++p)d[p]=b.charCodeAt(p);
m(d.buffer,t)
}else{
var C=new XMLHttpRequest;
C.open("GET",r,!0);
C.responseType="arraybuffer";
C.onload=function(){
var b=(C.status+"")[0];
"0"!==b&&"2"!==b&&"3"!==b?t._emit("loaderror",null,"Failed loading audio file with status: "+
C.status+"."):m(C.response,t)
};
C.onerror=function(){
t._webAudio&&(t._html5=!0,t._webAudio=!1,t._sounds=[],delete j[r],t.load())
};
try{
C.send()
}catch(E){
C.onerror()
}
}
}return this
}this._emit("loaderror",null,"No codec support for selected audio sources.")
}
},play:function(b,d){
var e=this,j=null;
if("number"===typeof b)j=b,b=null;
else{
if("string"===typeof b&&"loaded"===e._state&&!e._sprite[b])return null;
if("undefined"===typeof b){
b="__default";
for(var m=0,r=0;
r<e._sounds.length;
r++)e._sounds[r]._paused&&
!e._sounds[r]._ended&&(m++,j=e._sounds[r]._id);
1===m?b=null:j=null
}
}var s=j?e._soundById(j):e._inactiveSound();
if(!s)return null;
j&&!b&&(b=s._sprite||"__default");
if("loaded"!==e._state&&!e._sprite[b])return e._queue.push({
event:"play",action:function(){
e.play(e._soundById(s._id)?s._id:void 0)
}
}),s._id;
if(j&&!s._paused)return d||setTimeout(function(){
e._emit("play",s._id)
},0),s._id;
e._webAudio&&c._autoResume();
var E=Math.max(0,0<s._seek?s._seek:e._sprite[b][0]/1E3),H=Math.max(0,(e._sprite[b][0]+e._sprite[b][1])/
1E3-E),D=1E3*H/Math.abs(s._rate);
s._paused=!1;
s._ended=!1;
s._sprite=b;
s._seek=E;
s._start=e._sprite[b][0]/1E3;
s._stop=(e._sprite[b][0]+e._sprite[b][1])/1E3;
s._loop=!(!s._loop&&!e._sprite[b][2]);
var F=s._node;
if(e._webAudio)j=function(){
e._refreshBuffer(s);
F.gain.setValueAtTime(s._muted||e._muted?0:s._volume,c.ctx.currentTime);
s._playStart=c.ctx.currentTime;
"undefined"===typeof F.bufferSource.start?s._loop?F.bufferSource.noteGrainOn(0,E,86400):F.bufferSource.noteGrainOn(0,E,H):s._loop?F.bufferSource.start(0,
E,86400):F.bufferSource.start(0,E,H);
Infinity!==D&&(e._endTimers[s._id]=setTimeout(e._ended.bind(e,s),D));
d||setTimeout(function(){
e._emit("play",s._id)
},0)
},m="running"===c.state,"loaded"===e._state&&m?j():(e.once(m?"load":"resume",j,m?s._id:null),e._clearTimer(s._id));
else{
var aa=function(){
F.currentTime=E;
F.muted=s._muted||e._muted||c._muted||F.muted;
F.volume=s._volume*c.volume();
F.playbackRate=s._rate;
setTimeout(function(){
F.play();
Infinity!==D&&(e._endTimers[s._id]=setTimeout(e._ended.bind(e,
s),D));
d||e._emit("play",s._id)
},0)
},j="loaded"===e._state&&(window&&window.ejecta||!F.readyState&&c._navigator.isCocoonJS);
if(4===F.readyState||j)aa();
else{
var ea=function(){
aa();
F.removeEventListener(c._canPlayEvent,ea,!1)
};
F.addEventListener(c._canPlayEvent,ea,!1);
e._clearTimer(s._id)
}
}return s._id
},pause:function(b,c){
var d=this;
if("loaded"!==d._state)return d._queue.push({
event:"pause",action:function(){
d.pause(b)
}
}),d;
for(var e=d._getSoundIds(b),j=0;
j<e.length;
j++){
d._clearTimer(e[j]);
var m=
d._soundById(e[j]);
if(m&&!m._paused&&(m._seek=d.seek(e[j]),m._rateSeek=0,m._paused=!0,d._stopFade(e[j]),m._node))if(d._webAudio){
if(!m._node.bufferSource)break;
"undefined"===typeof m._node.bufferSource.stop?m._node.bufferSource.noteOff(0):m._node.bufferSource.stop(0);
d._cleanBuffer(m._node)
}else(!isNaN(m._node.duration)||Infinity===m._node.duration)&&m._node.pause();
c||d._emit("pause",m?m._id:null)
}return d
},stop:function(b,c){
var d=this;
if("loaded"!==d._state)return d._queue.push({
event:"stop",action:function(){
d.stop(b)
}
}),
d;
for(var e=d._getSoundIds(b),j=0;
j<e.length;
j++){
d._clearTimer(e[j]);
var m=d._soundById(e[j]);
if(m&&(m._seek=m._start||0,m._rateSeek=0,m._paused=!0,m._ended=!0,d._stopFade(e[j]),m._node))if(d._webAudio){
if(!m._node.bufferSource){
c||d._emit("stop",m._id);
break
}"undefined"===typeof m._node.bufferSource.stop?m._node.bufferSource.noteOff(0):m._node.bufferSource.stop(0);
d._cleanBuffer(m._node)
}else if(!isNaN(m._node.duration)||Infinity===m._node.duration)m._node.currentTime=m._start||0,m._node.pause();

m&&!c&&d._emit("stop",m._id)
}return d
},mute:function(b,d){
var e=this;
if("loaded"!==e._state)return e._queue.push({
event:"mute",action:function(){
e.mute(b,d)
}
}),e;
if("undefined"===typeof d)if("boolean"===typeof b)e._muted=b;
else return e._muted;
for(var j=e._getSoundIds(d),m=0;
m<j.length;
m++){
var r=e._soundById(j[m]);
r&&(r._muted=b,e._webAudio&&r._node?r._node.gain.setValueAtTime(b?0:r._volume,c.ctx.currentTime):r._node&&(r._node.muted=c._muted?!0:b),e._emit("mute",r._id))
}return e
},volume:function(){
var b=
this,d=arguments,e,j;
if(0===d.length)return b._volume;
1===d.length||2===d.length&&"undefined"===typeof d[1]?0<=b._getSoundIds().indexOf(d[0])?j=parseInt(d[0],10):e=parseFloat(d[0]):2<=d.length&&(e=parseFloat(d[0]),j=parseInt(d[1],10));
var m;
if("undefined"!==typeof e&&0<=e&&1>=e){
if("loaded"!==b._state)return b._queue.push({
event:"volume",action:function(){
b.volume.apply(b,d)
}
}),b;
"undefined"===typeof j&&(b._volume=e);
j=b._getSoundIds(j);
for(var r=0;
r<j.length;
r++)if(m=b._soundById(j[r]))m._volume=
e,d[2]||b._stopFade(j[r]),b._webAudio&&m._node&&!m._muted?m._node.gain.setValueAtTime(e,c.ctx.currentTime):m._node&&!m._muted&&(m._node.volume=e*c.volume()),b._emit("volume",m._id)
}else return(m=j?b._soundById(j):b._sounds[0])?m._volume:0;
return b
},fade:function(b,d,e,j){
var m=this,r=Math.abs(b-d),s=b>d?"out":"in",E=r/0.01,r=0<E?e/E:e;
4>r&&(E=Math.ceil(E/(4/r)),r=4);
if("loaded"!==m._state)return m._queue.push({
event:"fade",action:function(){
m.fade(b,d,e,j)
}
}),m;
m.volume(b,j);
for(var H=m._getSoundIds(j),
D=0;
D<H.length;
D++){
var F=m._soundById(H[D]);
if(F){
j||m._stopFade(H[D]);
if(m._webAudio&&!F._muted){
var aa=c.ctx.currentTime,ea=aa+e/1E3;
F._volume=b;
F._node.gain.setValueAtTime(b,aa);
F._node.gain.linearRampToValueAtTime(d,ea)
}var I=b;
F._interval=setInterval(function(b,c){
0<E&&(I+="in"===s?0.01:-0.01);
I=Math.max(0,I);
I=Math.min(1,I);
I=Math.round(100*I)/100;
m._webAudio?("undefined"===typeof j&&(m._volume=I),c._volume=I):m.volume(I,b,!0);
I===d&&(clearInterval(c._interval),c._interval=null,m.volume(I,
b),m._emit("fade",b))
}.bind(m,H[D],F),r)
}
}return m
},_stopFade:function(b){
var d=this._soundById(b);
d&&d._interval&&(this._webAudio&&d._node.gain.cancelScheduledValues(c.ctx.currentTime),clearInterval(d._interval),d._interval=null,this._emit("fade",b));
return this
},loop:function(){
var b=arguments,c,d;
if(0===b.length)return this._loop;
if(1===b.length)if("boolean"===typeof b[0])this._loop=c=b[0];
else return(b=this._soundById(parseInt(b[0],10)))?b._loop:!1;
else 2===b.length&&(c=b[0],d=parseInt(b[1],10));

d=this._getSoundIds(d);
for(var e=0;
e<d.length;
e++)if(b=this._soundById(d[e]))if(b._loop=c,this._webAudio&&b._node&&b._node.bufferSource&&(b._node.bufferSource.loop=c))b._node.bufferSource.loopStart=b._start||0,b._node.bufferSource.loopEnd=b._stop;
return this
},rate:function(){
var b=this,d=arguments,e,j;
0===d.length?j=b._sounds[0]._id:1===d.length?0<=b._getSoundIds().indexOf(d[0])?j=parseInt(d[0],10):e=parseFloat(d[0]):2===d.length&&(e=parseFloat(d[0]),j=parseInt(d[1],10));
var m;
if("number"===typeof e){
if("loaded"!==
b._state)return b._queue.push({
event:"rate",action:function(){
b.rate.apply(b,d)
}
}),b;
"undefined"===typeof j&&(b._rate=e);
j=b._getSoundIds(j);
for(var r=0;
r<j.length;
r++)if(m=b._soundById(j[r])){
m._rateSeek=b.seek(j[r]);
m._playStart=b._webAudio?c.ctx.currentTime:m._playStart;
m._rate=e;
b._webAudio&&m._node&&m._node.bufferSource?m._node.bufferSource.playbackRate.value=e:m._node&&(m._node.playbackRate=e);
var s=b.seek(j[r]),s=1E3*((b._sprite[m._sprite][0]+b._sprite[m._sprite][1])/1E3-s)/Math.abs(m._rate);

if(b._endTimers[j[r]]||!m._paused)b._clearTimer(j[r]),b._endTimers[j[r]]=setTimeout(b._ended.bind(b,m),s);
b._emit("rate",m._id)
}
}else return(m=b._soundById(j))?m._rate:b._rate;
return b
},seek:function(){
var b=this,d=arguments,e,j;
0===d.length?j=b._sounds[0]._id:1===d.length?0<=b._getSoundIds().indexOf(d[0])?j=parseInt(d[0],10):(j=b._sounds[0]._id,e=parseFloat(d[0])):2===d.length&&(e=parseFloat(d[0]),j=parseInt(d[1],10));
if("undefined"===typeof j)return b;
if("loaded"!==b._state)return b._queue.push({
event:"seek",
action:function(){
b.seek.apply(b,d)
}
}),b;
var m=b._soundById(j);
if(m)if("number"===typeof e&&0<=e){
var r=b.playing(j);
r&&b.pause(j,!0);
m._seek=e;
m._ended=!1;
b._clearTimer(j);
r&&b.play(j,!0);
!b._webAudio&&m._node&&(m._node.currentTime=e);
b._emit("seek",j)
}else return b._webAudio?(e=b.playing(j)?c.ctx.currentTime-m._playStart:0,m._seek+((m._rateSeek?m._rateSeek-m._seek:0)+e*Math.abs(m._rate))):m._node.currentTime;
return b
},playing:function(b){
if("number"===typeof b)return(b=this._soundById(b))?!b._paused:
!1;
for(b=0;
b<this._sounds.length;
b++)if(!this._sounds[b]._paused)return!0;
return!1
},duration:function(b){
var c=this._duration;
(b=this._soundById(b))&&(c=this._sprite[b._sprite][1]/1E3);
return c
},state:function(){
return this._state
},unload:function(){
for(var b=this._sounds,d=0;
d<b.length;
d++){
b[d]._paused||(this.stop(b[d]._id),this._emit("end",b[d]._id));
this._webAudio||(b[d]._node.src="data:audio/wav;
base64,UklGRiQAAABXQVZFZm10IBAAAAABAAEARKwAAIhYAQACABAAZGF0YQAAAAA=",b[d]._node.removeEventListener("error",
b[d]._errorFn,!1),b[d]._node.removeEventListener(c._canPlayEvent,b[d]._loadFn,!1));
delete b[d]._node;
this._clearTimer(b[d]._id);
var e=c._howls.indexOf(this);
0<=e&&c._howls.splice(e,1)
}b=!0;
for(d=0;
d<c._howls.length;
d++)if(c._howls[d]._src===this._src){
b=!1;
break
}j&&b&&delete j[this._src];
c.noAudio=!1;
this._state="unloaded";
this._sounds=[];
return null
},on:function(b,c,d,e){
b=this["_on"+b];
"function"===typeof c&&b.push(e?{
id:d,fn:c,once:e
}:{
id:d,fn:c
});
return this
},off:function(b,c,d){
var e=this["_on"+
b],j=0;
if(c)for(j=0;
j<e.length;
j++){
if(c===e[j].fn&&d===e[j].id){
e.splice(j,1);
break
}
}else if(b)this["_on"+b]=[];
else{
b=Object.keys(this);
for(j=0;
j<b.length;
j++)0===b[j].indexOf("_on")&&Array.isArray(this[b[j]])&&(this[b[j]]=[])
}return this
},once:function(b,c,d){
this.on(b,c,d,1);
return this
},_emit:function(b,c,d){
for(var e=this["_on"+b],j=e.length-1;
0<=j;
j--)if(!e[j].id||e[j].id===c||"load"===b)setTimeout(function(b){
b.call(this,c,d)
}.bind(this,e[j].fn),0),e[j].once&&this.off(b,e[j].fn,e[j].id);
return this
},
_loadQueue:function(){
var b=this;
if(0<b._queue.length){
var c=b._queue[0];
b.once(c.event,function(){
b._queue.shift();
b._loadQueue()
});
c.action()
}return b
},_ended:function(b){
var d=b._sprite,d=!(!b._loop&&!this._sprite[d][2]);
this._emit("end",b._id);
!this._webAudio&&d&&this.stop(b._id,!0).play(b._id);
if(this._webAudio&&d){
this._emit("play",b._id);
b._seek=b._start||0;
b._rateSeek=0;
b._playStart=c.ctx.currentTime;
var e=1E3*(b._stop-b._start)/Math.abs(b._rate);
this._endTimers[b._id]=setTimeout(this._ended.bind(this,
b),e)
}this._webAudio&&!d&&(b._paused=!0,b._ended=!0,b._seek=b._start||0,b._rateSeek=0,this._clearTimer(b._id),this._cleanBuffer(b._node),c._autoSuspend());
!this._webAudio&&!d&&this.stop(b._id);
return this
},_clearTimer:function(b){
this._endTimers[b]&&(clearTimeout(this._endTimers[b]),delete this._endTimers[b]);
return this
},_soundById:function(b){
for(var c=0;
c<this._sounds.length;
c++)if(b===this._sounds[c]._id)return this._sounds[c];
return null
},_inactiveSound:function(){
this._drain();
for(var b=0;
b<
this._sounds.length;
b++)if(this._sounds[b]._ended)return this._sounds[b].reset();
return new e(this)
},_drain:function(){
var b=this._pool,c=0,d=0;
if(!(this._sounds.length<b)){
for(d=0;
d<this._sounds.length;
d++)this._sounds[d]._ended&&c++;
for(d=this._sounds.length-1;
0<=d&&!(c<=b);
d--)this._sounds[d]._ended&&(this._webAudio&&this._sounds[d]._node&&this._sounds[d]._node.disconnect(0),this._sounds.splice(d,1),c--)
}
},_getSoundIds:function(b){
if("undefined"===typeof b){
b=[];
for(var c=0;
c<this._sounds.length;
c++)b.push(this._sounds[c]._id);

return b
}return[b]
},_refreshBuffer:function(b){
b._node.bufferSource=c.ctx.createBufferSource();
b._node.bufferSource.buffer=j[this._src];
b._panner?b._node.bufferSource.connect(b._panner):b._node.bufferSource.connect(b._node);
if(b._node.bufferSource.loop=b._loop)b._node.bufferSource.loopStart=b._start||0,b._node.bufferSource.loopEnd=b._stop;
b._node.bufferSource.playbackRate.value=b._rate;
return this
},_cleanBuffer:function(b){
if(this._scratchBuffer){
b.bufferSource.onended=null;
b.bufferSource.disconnect(0);

try{
b.bufferSource.buffer=this._scratchBuffer
}catch(c){

}
}b.bufferSource=null;
return this
}
};
var e=function(b){
this._parent=b;
this.init()
};
e.prototype={
init:function(){
var b=this._parent;
this._muted=b._muted;
this._loop=b._loop;
this._volume=b._volume;
this._muted=b._muted;
this._rate=b._rate;
this._seek=0;
this._ended=this._paused=!0;
this._sprite="__default";
this._id=Math.round(Date.now()*Math.random());
b._sounds.push(this);
this.create();
return this
},create:function(){
var b=this._parent,d=c._muted||this._muted||
this._parent._muted?0:this._volume;
b._webAudio?(this._node="undefined"===typeof c.ctx.createGain?c.ctx.createGainNode():c.ctx.createGain(),this._node.gain.setValueAtTime(d,c.ctx.currentTime),this._node.paused=!0,this._node.connect(c.masterGain)):(this._node=new Audio,this._errorFn=this._errorListener.bind(this),this._node.addEventListener("error",this._errorFn,!1),this._loadFn=this._loadListener.bind(this),this._node.addEventListener(c._canPlayEvent,this._loadFn,!1),this._node.src=b._src,this._node.preload=
"auto",this._node.volume=d*c.volume(),this._node.load());
return this
},reset:function(){
var b=this._parent;
this._muted=b._muted;
this._loop=b._loop;
this._volume=b._volume;
this._muted=b._muted;
this._rate=b._rate;
this._rateSeek=this._seek=0;
this._ended=this._paused=!0;
this._sprite="__default";
this._id=Math.round(Date.now()*Math.random());
return this
},_errorListener:function(){
this._parent._emit("loaderror",this._id,this._node.error?this._node.error.code:0);
this._node.removeEventListener("error",this._errorListener,
!1)
},_loadListener:function(){
var b=this._parent;
b._duration=Math.ceil(10*this._node.duration)/10;
0===Object.keys(b._sprite).length&&(b._sprite={
__default:[0,1E3*b._duration]
});
"loaded"!==b._state&&(b._state="loaded",b._emit("load"),b._loadQueue());
this._node.removeEventListener(c._canPlayEvent,this._loadFn,!1)
}
};
var j={

},m=function(b,d){
c.ctx.decodeAudioData(b,function(b){
b&&0<d._sounds.length&&(j[d._src]=b,s(d,b))
},function(){
d._emit("loaderror",null,"Decoding audio data failed.")
})
},s=function(b,
c){
c&&!b._duration&&(b._duration=c.duration);
0===Object.keys(b._sprite).length&&(b._sprite={
__default:[0,1E3*b._duration]
});
"loaded"!==b._state&&(b._state="loaded",b._emit("load"),b._loadQueue())
},r=function(){
try{
"undefined"!==typeof AudioContext?c.ctx=new AudioContext:"undefined"!==typeof webkitAudioContext?c.ctx=new webkitAudioContext:c.usingWebAudio=!1
}catch(b){
c.usingWebAudio=!1
}var d=/iP(hone|od|ad)/.test(c._navigator&&c._navigator.platform),e=c._navigator&&c._navigator.appVersion.match(/OS (\d+)_(\d+)_?(\d+)?/),
e=e?parseInt(e[1],10):null;
if(d&&e&&9>e&&(d=/safari/.test(c._navigator&&c._navigator.userAgent.toLowerCase()),c._navigator&&c._navigator.standalone&&!d||c._navigator&&!c._navigator.standalone&&!d))c.usingWebAudio=!1;
c.usingWebAudio&&(c.masterGain="undefined"===typeof c.ctx.createGain?c.ctx.createGainNode():c.ctx.createGain(),c.masterGain.gain.value=1,c.masterGain.connect(c.ctx.destination));
c._setup()
};
"function"===typeof define&&define.amd&&define([],function(){
return{
Howler:c,Howl:d
}
});
"undefined"!==
typeof exports&&(exports.Howler=c,exports.Howl=d);
"undefined"!==typeof window?(window.HowlerGlobal=b,window.Howler=c,window.Howl=d,window.Sound=e):"undefined"!==typeof global&&(global.HowlerGlobal=b,global.Howler=c,global.Howl=d,global.Sound=e)
})();

(function(){
HowlerGlobal.prototype._pos=[0,0,0];
HowlerGlobal.prototype._orientation=[0,0,-1,0,1,0];
HowlerGlobal.prototype.stereo=function(b){
if(!this.ctx||!this.ctx.listener)return this;
for(var c=this._howls.length-1;
0<=c;
c--)this._howls[c].stereo(b);
return this
};
HowlerGlobal.prototype.pos=function(b,c,d){
if(!this.ctx||!this.ctx.listener)return this;
c="number"!==typeof c?this._pos[1]:c;
d="number"!==typeof d?this._pos[2]:d;
if("number"===typeof b)this._pos=[b,c,d],this.ctx.listener.setPosition(this._pos[0],
this._pos[1],this._pos[2]);
else return this._pos;
return this
};
HowlerGlobal.prototype.orientation=function(b,c,d,e,g,l){
if(!this.ctx||!this.ctx.listener)return this;
var p=this._orientation;
c="number"!==typeof c?p[1]:c;
d="number"!==typeof d?p[2]:d;
e="number"!==typeof e?p[3]:e;
g="number"!==typeof g?p[4]:g;
l="number"!==typeof l?p[5]:l;
if("number"===typeof b)this._orientation=[b,c,d,e,g,l],this.ctx.listener.setOrientation(b,c,d,e,g,l);
else return p;
return this
};
var b=Howl.prototype.init;
Howl.prototype.init=
function(c){
this._orientation=c.orientation||[1,0,0];
this._stereo=c.stereo||null;
this._pos=c.pos||null;
this._pannerAttr={
coneInnerAngle:"undefined"!==typeof c.coneInnerAngle?c.coneInnerAngle:360,coneOuterAngle:"undefined"!==typeof c.coneOuterAngle?c.coneOuterAngle:360,coneOuterGain:"undefined"!==typeof c.coneOuterGain?c.coneOuterGain:0,distanceModel:"undefined"!==typeof c.distanceModel?c.distanceModel:"inverse",maxDistance:"undefined"!==typeof c.maxDistance?c.maxDistance:1E4,panningModel:"undefined"!==
typeof c.panningModel?c.panningModel:"HRTF",refDistance:"undefined"!==typeof c.refDistance?c.refDistance:1,rolloffFactor:"undefined"!==typeof c.rolloffFactor?c.rolloffFactor:1
};
this._onstereo=c.onstereo?[{
fn:c.onstereo
}]:[];
this._onpos=c.onpos?[{
fn:c.onpos
}]:[];
this._onorientation=c.onorientation?[{
fn:c.onorientation
}]:[];
return b.call(this,c)
};
Howl.prototype.stereo=function(b,c){
var d=this;
if(!d._webAudio)return d;
if("loaded"!==d._state)return d._queue.push({
event:"stereo",action:function(){
d.stereo(b,
c)
}
}),d;
var r="undefined"===typeof Howler.ctx.createStereoPanner?"spatial":"stereo";
if("undefined"===typeof c)if("number"===typeof b)d._stereo=b,d._pos=[b,0,0];
else return d._stereo;
for(var g=d._getSoundIds(c),l=0;
l<g.length;
l++){
var p=d._soundById(g[l]);
if(p)if("number"===typeof b)p._stereo=b,p._pos=[b,0,0],p._node&&(p._pannerAttr.panningModel="equalpower",(!p._panner||!p._panner.pan)&&e(p,r),"spatial"===r?p._panner.setPosition(b,0,0):p._panner.pan.value=b),d._emit("stereo",p._id);
else return p._stereo
}return d
};

Howl.prototype.pos=function(b,c,d,r){
var g=this;
if(!g._webAudio)return g;
if("loaded"!==g._state)return g._queue.push({
event:"pos",action:function(){
g.pos(b,c,d,r)
}
}),g;
c="number"!==typeof c?0:c;
d="number"!==typeof d?-0.5:d;
if("undefined"===typeof r)if("number"===typeof b)g._pos=[b,c,d];
else return g._pos;
for(var l=g._getSoundIds(r),p=0;
p<l.length;
p++){
var q=g._soundById(l[p]);
if(q)if("number"===typeof b)q._pos=[b,c,d],q._node&&((!q._panner||q._panner.pan)&&e(q,"spatial"),q._panner.setPosition(b,c,
d)),g._emit("pos",q._id);
else return q._pos
}return g
};
Howl.prototype.orientation=function(b,c,d,r){
var g=this;
if(!g._webAudio)return g;
if("loaded"!==g._state)return g._queue.push({
event:"orientation",action:function(){
g.orientation(b,c,d,r)
}
}),g;
c="number"!==typeof c?g._orientation[1]:c;
d="number"!==typeof d?g._orientation[2]:d;
if("undefined"===typeof r)if("number"===typeof b)g._orientation=[b,c,d];
else return g._orientation;
for(var l=g._getSoundIds(r),p=0;
p<l.length;
p++){
var q=g._soundById(l[p]);

if(q)if("number"===typeof b)q._orientation=[b,c,d],q._node&&(q._panner||(q._pos||(q._pos=g._pos||[0,0,-0.5]),e(q,"spatial")),q._panner.setOrientation(b,c,d)),g._emit("orientation",q._id);
else return q._orientation
}return g
};
Howl.prototype.pannerAttr=function(){
var b=arguments,c,d;
if(!this._webAudio)return this;
if(0===b.length)return this._pannerAttr;
if(1===b.length)if("object"===typeof b[0])c=b[0],"undefined"===typeof d&&(this._pannerAttr={
coneInnerAngle:"undefined"!==typeof c.coneInnerAngle?c.coneInnerAngle:
this._coneInnerAngle,coneOuterAngle:"undefined"!==typeof c.coneOuterAngle?c.coneOuterAngle:this._coneOuterAngle,coneOuterGain:"undefined"!==typeof c.coneOuterGain?c.coneOuterGain:this._coneOuterGain,distanceModel:"undefined"!==typeof c.distanceModel?c.distanceModel:this._distanceModel,maxDistance:"undefined"!==typeof c.maxDistance?c.maxDistance:this._maxDistance,panningModel:"undefined"!==typeof c.panningModel?c.panningModel:this._panningModel,refDistance:"undefined"!==typeof c.refDistance?c.refDistance:
this._refDistance,rolloffFactor:"undefined"!==typeof c.rolloffFactor?c.rolloffFactor:this._rolloffFactor
});
else return(b=this._soundById(parseInt(b[0],10)))?b._pannerAttr:this._pannerAttr;
else 2===b.length&&(c=b[0],d=parseInt(b[1],10));
d=this._getSoundIds(d);
for(var r=0;
r<d.length;
r++)if(b=this._soundById(d[r])){
var g=b._pannerAttr,g={
coneInnerAngle:"undefined"!==typeof c.coneInnerAngle?c.coneInnerAngle:g.coneInnerAngle,coneOuterAngle:"undefined"!==typeof c.coneOuterAngle?c.coneOuterAngle:g.coneOuterAngle,
coneOuterGain:"undefined"!==typeof c.coneOuterGain?c.coneOuterGain:g.coneOuterGain,distanceModel:"undefined"!==typeof c.distanceModel?c.distanceModel:g.distanceModel,maxDistance:"undefined"!==typeof c.maxDistance?c.maxDistance:g.maxDistance,panningModel:"undefined"!==typeof c.panningModel?c.panningModel:g.panningModel,refDistance:"undefined"!==typeof c.refDistance?c.refDistance:g.refDistance,rolloffFactor:"undefined"!==typeof c.rolloffFactor?c.rolloffFactor:g.rolloffFactor
},l=b._panner;
l?(l.coneInnerAngle=
g.coneInnerAngle,l.coneOuterAngle=g.coneOuterAngle,l.coneOuterGain=g.coneOuterGain,l.distanceModel=g.distanceModel,l.maxDistance=g.maxDistance,l.panningModel=g.panningModel,l.refDistance=g.refDistance,l.rolloffFactor=g.rolloffFactor):(b._pos||(b._pos=this._pos||[0,0,-0.5]),e(b,"spatial"))
}return this
};
var c=Sound.prototype.init;
Sound.prototype.init=function(){
var b=this._parent;
this._orientation=b._orientation;
this._stereo=b._stereo;
this._pos=b._pos;
this._pannerAttr=b._pannerAttr;
c.call(this);
this._stereo?
b.stereo(this._stereo):this._pos&&b.pos(this._pos[0],this._pos[1],this._pos[2],this._id)
};
var d=Sound.prototype.reset;
Sound.prototype.reset=function(){
var b=this._parent;
this._orientation=b._orientation;
this._pos=b._pos;
this._pannerAttr=b._pannerAttr;
return d.call(this)
};
var e=function(b,c){
"spatial"===(c||"spatial")?(b._panner=Howler.ctx.createPanner(),b._panner.coneInnerAngle=b._pannerAttr.coneInnerAngle,b._panner.coneOuterAngle=b._pannerAttr.coneOuterAngle,b._panner.coneOuterGain=b._pannerAttr.coneOuterGain,
b._panner.distanceModel=b._pannerAttr.distanceModel,b._panner.maxDistance=b._pannerAttr.maxDistance,b._panner.panningModel=b._pannerAttr.panningModel,b._panner.refDistance=b._pannerAttr.refDistance,b._panner.rolloffFactor=b._pannerAttr.rolloffFactor,b._panner.setPosition(b._pos[0],b._pos[1],b._pos[2]),b._panner.setOrientation(b._orientation[0],b._orientation[1],b._orientation[2])):(b._panner=Howler.ctx.createStereoPanner(),b._panner.pan.value=b._stereo);
b._panner.connect(b._node);
b._paused||b._parent.pause(b._id,
!0).play(b._id)
}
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

},j=function(){
return d.apply(this instanceof e&&b?
this:b,c.concat(Array.prototype.slice.call(arguments)))
};
e.prototype=this.prototype;
j.prototype=new e;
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
},getImagePixels:function(b,c,d,e,j){
var m=ig.$new("canvas");
m.width=b.width;
m.height=b.height;
var s=m.getContext("2d");
ig.System.SCALE.CRISP(m,s);
var C=ig.getVendorAttribute(s,"backingStorePixelRatio")||1;
ig.normalizeVendorAttribute(s,"getImageDataHD");
var E=b.width/C,H=b.height/C;
m.width=Math.ceil(E);
m.height=Math.ceil(H);
s.drawImage(b,0,0,E,H);
return 1===C?s.getImageData(c,d,e,j):s.getImageDataHD(c,d,e,j)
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
for(var d=ig._loadQueue[c],e=!0,j=0;
j<d.requires.length;
j++){
var m=d.requires[j];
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
for(j=0;
j<m.length;
j++)d=ig.modules[m[j]],(!d||!d.loaded)&&e.push(m[j]);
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
var j=c++;
d[j]=!0;
var m=function(){
d[j]&&(b.requestAnimationFrame(m,g),e())
};
b.requestAnimationFrame(m,g);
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
var e=!1,j=/xyz/.test(function(){
xyz
})?/\bparent\b/:/.*/,m=0;
b.ig.Class=function(){

};
var s=function(b){
var c=this.prototype,d={

},e;
for(e in b)"function"==
typeof b[e]&&"function"==typeof c[e]&&j.test(b[e])?(d[e]=c[e],c[e]=function(b,c){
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
}var l=this.prototype;
e=!0;

var p=new this;
e=!1;
for(var q in c)p[q]="function"==typeof c[q]&&"function"==typeof l[q]&&j.test(c[q])?function(b,c){
return function(){
var d=this.parent;
this.parent=l[b];
var e=c.apply(this,arguments);
this.parent=d;
return e
}
}(q,c[q]):c[q];
d.prototype=p;
d.prototype.constructor=d;
d.extend=b.ig.Class.extend;
d.inject=s;
d.classId=p.classId=++m;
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
this.height),d=this.width*b,e=this.height*b,j=ig.$new("canvas");
j.width=d;
j.height=e;
for(var m=j.getContext("2d"),s=m.getImageData(0,0,d,e),r=0;
r<e;
r++)for(var g=0;
g<d;
g++){
var l=4*(Math.floor(r/b)*this.width+Math.floor(g/b)),p=4*(r*d+g);
s.data[p]=c.data[l];
s.data[p+1]=c.data[l+1];
s.data[p+2]=c.data[l+2];
s.data[p+3]=c.data[l+3]
}m.putImageData(s,0,0);
this.data=j
},draw:function(b,c,d,e,j,m){
if(this.loaded){
var s=ig.system.scale;
j=(j?j:this.width)*s;
m=(m?m:this.height)*s;
try{
ig.system.context.drawImage(this.data,
d?d*s:0,e?e*s:0,j,m,ig.system.getDrawPos(b),ig.system.getDrawPos(c),j,m),ig.Image.drawCount++
}catch(r){

}
}
},drawTile:function(b,c,d,e,j,m,s){
j=j?j:e;
if(this.loaded&&!(e>this.width||j>this.height)){
var r=ig.system.scale,g=Math.floor(e*r),l=Math.floor(j*r),p=m?-1:1,q=s?-1:1;
if(m||s)ig.system.context.save(),ig.system.context.scale(p,q);
try{
ig.system.context.drawImage(this.data,Math.floor(d*e)%this.width*r,Math.floor(d*e/this.width)*j*r,g,l,ig.system.getDrawPos(b)*p-(m?g:0),ig.system.getDrawPos(c)*q-(s?
l:0),g,l),(m||s)&&ig.system.context.restore(),ig.Image.drawCount++
}catch(t){

}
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
for(var j=this.height+this.lineSpacing,m=0;
m<b.length;
m++)this.draw(b[m],c,d+m*j,e)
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
var e=ig.system.scale,j=this.widthMap[b]*e,m=(this.height-2)*e;
ig.system.context.drawImage(this.data,this.indices[b]*e,0,j,m,ig.system.getDrawPos(c),ig.system.getDrawPos(d),j,m);
return this.widthMap[b]+this.letterSpacing
},_loadMetrics:function(b){
this.height=b.height-1;
this.widthMap=[];
this.indices=
[];
for(var c=ig.getImagePixels(b,0,b.height-1,b.width,1),d=0,e=0,j=0;
j<b.width;
j++){
var m=4*j+3;
127<c.data[m]?e++:128>c.data[m]&&e&&(this.widthMap.push(e),this.indices.push(j-e),d++,e=0)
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
var j=new Audio(e);
j.load();
this.clips[b].push(j)
}return this.clips[b][0]
}var m=new Audio(e);
d&&(m.addEventListener("canplaythrough",function r(c){
m.removeEventListener("canplaythrough",r,!1);
d(b,!0,c)
},!1),m.addEventListener("error",function(c){
d(b,!1,c)
},!1));
m.preload="auto";
m.load();
this.clips[b]=[m];
if(c)for(c=1;
c<ig.Sound.channels;
c++)j=new Audio(e),j.load(),this.clips[b].push(j);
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
},setVolume:function(){
for(var b in this.tracks)this.tracks[b].volume=this._volume
},fadeOut:function(b){
this.currentTrack&&(clearInterval(this._fadeInterval),this.fadeTimer=new ig.Timer(b),this._fadeInterval=setInterval(this._fadeStep.bind(this),50))
},_fadeStep:function(){
var b=
this.fadeTimer.delta().map(-this.fadeTimer.target,0,1,0).limit(0,1)*this._volume;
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
ig.Sound.enabled?ig.ready?ig.soundManager.load(this.path,this.multiChannel,
b):ig.addResource(this):b&&b(this.path,!0)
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
fps:30,width:320,height:240,realWidth:320,realHeight:240,scale:1,tick:0,animationId:0,newGameClass:null,running:!1,delegate:null,clock:null,canvas:null,context:null,init:function(b,c,d,e,j){
this.fps=c;
this.clock=new ig.Timer;
this.canvas=ig.$(b);
this.resize(d,e,j);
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
ig.main=function(b,c,d,e,j,m,s){
ig.system=new ig.System(b,d,e,j,m||1);
ig.input=new ig.Input;
ig.soundManager=new ig.SoundManager;
ig.music=new ig.Music;
ig.ready=!0;
(new (s||ig.Loader)(c,ig.resources)).load()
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
var j=0;
d==b&&Math.abs(d.vel.y-c.vel.y)<d.minBounceVelocity&&(d.standing=!0,j=c.vel.x*ig.system.tick);
b=ig.game.collisionMap.trace(d.pos.x,d.pos.y,j,d==b?-e:e,d.size.x,d.size.y);
d.pos.y=b.pos.y;
d.pos.x=b.pos.x
}else ig.game.gravity&&(c.standing||0<b.vel.y)?(d=ig.game.collisionMap.trace(b.pos.x,b.pos.y,0,-(b.pos.y+b.size.y-c.pos.y),b.size.x,b.size.y),b.pos.y=d.pos.y,0<b.bounciness&&
b.vel.y>b.minBounceVelocity?b.vel.y*=-b.bounciness:(b.standing=!0,b.vel.y=0)):(d=(b.vel.y-c.vel.y)/2,b.vel.y=-d,c.vel.y=d,j=c.vel.x*ig.system.tick,d=ig.game.collisionMap.trace(b.pos.x,b.pos.y,j,-e/2,b.size.x,b.size.y),b.pos.y=d.pos.y,b=ig.game.collisionMap.trace(c.pos.x,c.pos.y,0,e/2,c.size.x,c.size.y),c.pos.y=b.pos.y)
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
lastSlope:1,tiledef:null,init:function(b,c,j){
this.parent(b,c);
this.tiledef=j||ig.CollisionMap.defaultTileDef;
for(var m in this.tiledef)m|0>this.lastSlope&&(this.lastSlope=m|0)
},trace:function(b,c,j,m,s,r){
var g={
collision:{
x:!1,y:!1,slope:!1
},pos:{
x:b,y:c
},tile:{
x:0,y:0
}
},l=Math.ceil(Math.max(Math.abs(j),Math.abs(m))/this.tilesize);
if(1<l)for(var p=j/l,q=m/l,t=0;
t<l&&(p||q)&&!(this._traceStep(g,
b,c,p,q,s,r,j,m,t),b=g.pos.x,c=g.pos.y,g.collision.x&&(j=p=0),g.collision.y&&(m=q=0),g.collision.slope);
t++);
else this._traceStep(g,b,c,j,m,s,r,j,m,0);
return g
},_traceStep:function(b,c,j,m,s,r,g,l,p,q){
b.pos.x+=m;
b.pos.y+=s;
var t=0;
if(m){
var y=0<m?r:0,C=0>m?this.tilesize:0,t=Math.max(Math.floor(j/this.tilesize),0),E=Math.min(Math.ceil((j+g)/this.tilesize),this.height);
m=Math.floor((b.pos.x+y)/this.tilesize);
var H=Math.floor((c+y)/this.tilesize);
if(0<q||m==H||0>H||H>=this.width)H=-1;
if(0<=m&&m<this.width)for(var D=
t;
D<E&&!(-1!=H&&(t=this.data[D][H],1<t&&t<=this.lastSlope&&this._checkTileDef(b,t,c,j,l,p,r,g,H,D)));
D++)if(t=this.data[D][m],1==t||t>this.lastSlope||1<t&&this._checkTileDef(b,t,c,j,l,p,r,g,m,D)){
if(1<t&&t<=this.lastSlope&&b.collision.slope)break;
b.collision.x=!0;
b.tile.x=t;
c=b.pos.x=m*this.tilesize-y+C;
l=0;
break
}
}if(s){
y=0<s?g:0;
s=0>s?this.tilesize:0;
t=Math.max(Math.floor(b.pos.x/this.tilesize),0);
C=Math.min(Math.ceil((b.pos.x+r)/this.tilesize),this.width);
D=Math.floor((b.pos.y+y)/this.tilesize);

E=Math.floor((j+y)/this.tilesize);
if(0<q||D==E||0>E||E>=this.height)E=-1;
if(0<=D&&D<this.height)for(m=t;
m<C&&!(-1!=E&&(t=this.data[E][m],1<t&&t<=this.lastSlope&&this._checkTileDef(b,t,c,j,l,p,r,g,m,E)));
m++)if(t=this.data[D][m],1==t||t>this.lastSlope||1<t&&this._checkTileDef(b,t,c,j,l,p,r,g,m,D)){
if(1<t&&t<=this.lastSlope&&b.collision.slope)break;
b.collision.y=!0;
b.tile.y=t;
b.pos.y=D*this.tilesize-y+s;
break
}
}
},_checkTileDef:function(b,c,j,m,s,r,g,l,p,q){
var t=this.tiledef[c];
if(!t)return!1;
c=(t[2]-
t[0])*this.tilesize;
var y=(t[3]-t[1])*this.tilesize,C=t[4];
g=j+s+(0>y?g:0)-(p+t[0])*this.tilesize;
l=m+r+(0<c?l:0)-(q+t[1])*this.tilesize;
if(0<c*l-y*g){
if(0>s*-y+r*c)return C;
p=Math.sqrt(c*c+y*y);
q=y/p;
p=-c/p;
var E=g*q+l*p,t=q*E,E=p*E;
if(t*t+E*E>=s*s+r*r)return C||0.5>c*(l-r)-y*(g-s);
b.pos.x=j+s-t;
b.pos.y=m+r-E;
b.collision.slope={
x:c,y:y,nx:q,ny:p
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
trace:function(b,c,j,m){
return{
collision:{
x:!1,y:!1,slope:!1
},pos:{
x:b+j,y:c+m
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
for(var j=0;
j<e;
j++){
this.preRenderedChunks[j]=[];
for(var m=0;
m<d;
m++)this.preRenderedChunks[j][m]=this.preRenderChunk(m,j,m==d-1?b-m*this.chunkSize:this.chunkSize,j==e-1?
c-j*this.chunkSize:this.chunkSize)
}
},preRenderChunk:function(b,c,d,e){
var j=d/this.tilesize/ig.system.scale+1,m=e/this.tilesize/ig.system.scale+1,s=b*this.chunkSize/ig.system.scale%this.tilesize,r=c*this.chunkSize/ig.system.scale%this.tilesize;
b=Math.floor(b*this.chunkSize/this.tilesize/ig.system.scale);
c=Math.floor(c*this.chunkSize/this.tilesize/ig.system.scale);
var g=ig.$new("canvas");
g.width=d;
g.height=e;
g.retinaResolutionEnabled=!1;
e=g.getContext("2d");
ig.System.scaleMode(g,e);
d=ig.system.context;

ig.system.context=e;
for(e=0;
e<j;
e++)for(var l=0;
l<m;
l++)if(e+b<this.width&&l+c<this.height){
var p=this.data[l+c][e+b];
p&&this.tiles.drawTile(e*this.tilesize-s,l*this.tilesize-r,p-1,this.tilesize)
}ig.system.context=d;
return g
},draw:function(){
this.tiles.loaded&&this.enabled&&(this.preRender?this.drawPreRendered():this.drawTiled())
},drawPreRendered:function(){
this.preRenderedChunks||this.preRenderMapToChunks();
var b=ig.system.getDrawPos(this.scroll.x),c=ig.system.getDrawPos(this.scroll.y);
if(this.repeat)var d=
this.width*this.tilesize*ig.system.scale,b=(b%d+d)%d,d=this.height*this.tilesize*ig.system.scale,c=(c%d+d)%d;
var d=Math.max(Math.floor(b/this.chunkSize),0),e=Math.max(Math.floor(c/this.chunkSize),0),j=Math.ceil((b+ig.system.realWidth)/this.chunkSize),m=Math.ceil((c+ig.system.realHeight)/this.chunkSize),s=this.preRenderedChunks[0].length,r=this.preRenderedChunks.length;
this.repeat||(j=Math.min(j,s),m=Math.min(m,r));
for(var g=0;
e<m;
e++){
for(var l=0,p=d;
p<j;
p++){
var q=this.preRenderedChunks[e%r][p%s],
t=-b+p*this.chunkSize-l,y=-c+e*this.chunkSize-g;
ig.system.context.drawImage(q,t,y);
ig.Image.drawCount++;
this.debugChunks&&(ig.system.context.strokeStyle="#f0f",ig.system.context.strokeRect(t,y,this.chunkSize,this.chunkSize));
this.repeat&&q.width<this.chunkSize&&t+q.width<ig.system.realWidth&&(l+=this.chunkSize-q.width,j++)
}this.repeat&&q.height<this.chunkSize&&y+q.height<ig.system.realHeight&&(g+=this.chunkSize-q.height,m++)
}
},drawTiled:function(){
for(var b=0,c=null,d=(this.scroll.x/this.tilesize).toInt(),
e=(this.scroll.y/this.tilesize).toInt(),j=this.scroll.x%this.tilesize,m=this.scroll.y%this.tilesize,s=-j-this.tilesize,j=ig.system.width+this.tilesize-j,r=ig.system.height+this.tilesize-m,g=-1,m=-m-this.tilesize;
m<r;
g++,m+=this.tilesize){
var l=g+e;
if(l>=this.height||0>l){
if(!this.repeat)continue;
l=(l%this.height+this.height)%this.height
}for(var p=-1,q=s;
q<j;
p++,q+=this.tilesize){
b=p+d;
if(b>=this.width||0>b){
if(!this.repeat)continue;
b=(b%this.width+this.width)%this.width
}if(b=this.data[l][b])(c=this.anims[b-
1])?c.draw(q,m):this.tiles.drawTile(q,m,b-1,this.tilesize)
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

},j=Math.floor(d.pos.y/this.cellSize),m=Math.floor((d.pos.x+d.size.x)/this.cellSize)+1,s=Math.floor((d.pos.y+d.size.y)/this.cellSize)+1,r=Math.floor(d.pos.x/this.cellSize);
r<m;
r++)for(var g=j;
g<s;
g++)if(b[r])if(b[r][g]){
for(var l=b[r][g],p=0;
p<l.length;
p++)d.touches(l[p])&&!e[l[p].id]&&(e[l[p].id]=!0,ig.Entity.checkPair(d,l[p]));
l.push(d)
}else b[r][g]=[d];
else b[r]={

},b[r][g]=[d]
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
var j=b.style.visibility;
c="width:"+c.toFixed(2)+"px;
 height:"+d.toFixed(2)+"px;
 left: "+e.toFixed(2)+"px;
";
this.attr(b,"style",c);
b.style.visibility=j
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
actualSize:new Vector2(window.innerWidth,window.innerHeight),actualResolution:new Vector2(960,540)
},mobile:{
actualSize:new Vector2(window.innerWidth,window.innerHeight),actualResolution:new Vector2(960,540)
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
d),c=ig.domHandler.getElementById("#"+d+"-Box"),e=(window.innerWidth-this.adsToResize[d]["box-width"])/2+"px",j=(window.innerHeight-this.adsToResize[d]["box-height"])/2+"px";
b&&ig.domHandler.css(b,{
width:window.innerWidth,height:window.innerHeight
});
c&&ig.domHandler.css(c,{
left:e,top:j
})
}for(d in this.dynamicClickableEntityDivs){
c=Math.min(ig.sizeHandler.scaleRatioMultiplier.x,ig.sizeHandler.scaleRatioMultiplier.y);
b=ig.domHandler.getElementById("#"+d);
if(ig.ua.mobile)var m=this.dynamicClickableEntityDivs[d].entity_pos_x,
s=this.dynamicClickableEntityDivs[d].entity_pos_y,j=this.dynamicClickableEntityDivs[d].width,e=this.dynamicClickableEntityDivs[d].height,r=Math.floor(m*this.scaleRatioMultiplier.x)+"px",s=Math.floor(s*this.scaleRatioMultiplier.y)+"px",j=Math.floor(j*this.scaleRatioMultiplier.x)+"px",c=Math.floor(e*this.scaleRatioMultiplier.y)+"px";
else var e=ig.domHandler.getElementById("#canvas"),e=ig.domHandler.getOffsets(e),r=e.left,g=e.top,m=this.dynamicClickableEntityDivs[d].entity_pos_x,s=this.dynamicClickableEntityDivs[d].entity_pos_y,
j=this.dynamicClickableEntityDivs[d].width,e=this.dynamicClickableEntityDivs[d].height,r=Math.floor(r+m*c)+"px",s=Math.floor(g+s*c)+"px",j=Math.floor(j*c)+"px",c=Math.floor(e*c)+"px";
ig.domHandler.css(b,{
"float":"left",position:"absolute",left:r,top:s,width:j,height:c,"z-index":3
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
var c=ig.domHandler.getElementById("#"+b),d=ig.domHandler.getElementById("#"+b+"-Box"),e=(window.innerWidth-this.adsToResize[b]["box-width"])/2+"px",j=(window.innerHeight-this.adsToResize[b]["box-height"])/2+"px";
c&&ig.domHandler.css(c,{
width:window.innerWidth,
height:window.innerHeight
});
d&&ig.domHandler.css(d,{
left:e,top:j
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
this.reorient();
window.scrollTo(0,1)
}.bind(this),!1);
window.addEventListener("orientationchange",function(){
this.reorient();
window.scrollTo(0,1)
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
ig.music.volume=0>b?0:isNaN(b)?1:1<b?1:b
},setVolume:function(b){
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
src:[e+"."+ig.Sound.FORMAT.OGG.ext,e+"."+ig.Sound.FORMAT.MP3.ext]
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
Howler.mute(!0)
},unmute:function(b){
this.parent(b);
Howler.mute(!1)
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
src:[e+"."+ig.Sound.FORMAT.OGG.ext,e+"."+ig.Sound.FORMAT.MP3.ext],loop:!0,autoplay:!1,onend:function(){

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
Howler.mute(!0)
},unmute:function(b){
this.parent(b);
Howler.mute(!1)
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
this.stayMuteFlag||(this.bgmPlaying=!0,this.pausePosition?this.jukeboxPlayer.resume(this.pausePosition):(this.premuteVolume=1,this.jukeboxPlayer.play(this.jukeboxPlayer.settings.spritemap.music.start,!0)),this.premuteVolume=this.getVolume())
},stop:function(){
this.bgmPlaying=!1;
this.pausePosition=this.jukeboxPlayer.pause()
},volume:function(b){
0>=b?this.jukeboxPlayer.setVolume(this.minVolume):isNaN(b)?this.jukeboxPlayer.setVolume(1):1<b?this.jukeboxPlayer.setVolume(1):
this.jukeboxPlayer.setVolume(b)
},getVolume:function(){
return this.jukeboxPlayer.getVolume()
},mute:function(b){
this.parent(b);
this.bgmPlaying&&(this.stayMuteFlag||(this.premuteVolume=this.getVolume()),this.jukeboxPlayer.pause(),this.jukeboxPlayer.setVolume(this.minVolume))
},unmute:function(b){
this.parent(b);
this.stayMuteFlag||(this.jukeboxPlayer.setVolume(this.premuteVolume),this.jukeboxPlayer.resume())
}
})
});
ig.baked=!0;

ig.module("plugins.audio.webaudio-music-player").requires("plugins.audio.sound-player").defines(function(){
WebaudioMusicPlayer=SoundPlayer.extend({
tagName:"WebaudioMusicPlayer",bgmPlaying:!1,isSupported:!1,muteFlag:!1,pausedTime:0,webaudio:null,useHTML5Audio:!1,audio:null,inactiveAudio:null,codecs:null,soundList:{

},init:function(b){
this._volume=1;
this.webaudio={
compatibility:{

},gainNode:null,buffer:null,source_loop:{

},source_once:{

}
};
try{
this.AudioContext=window.AudioContext||window.webkitAudioContext,
this.webaudio.context=new this.AudioContext,this.isSupported=!0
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

this.webaudio.gainNode=this.webaudio.context.createGain();
this.webaudio.gainNode.connect(this.webaudio.context.destination);
this.webaudio.gainNode.gain.value=this._volume;
var c="start",d="stop",e=this.webaudio.context.createBufferSource();
"function"!==typeof e.start&&(c="noteOn");
this.webaudio.compatibility.start=c;
"function"!==typeof e.stop&&(d="noteOff");
this.webaudio.compatibility.stop=d;
for(var j in b){
this.soundList[j]=j;
c=b[j].path;
b=c+"."+ig.Sound.FORMAT.MP3.ext;
var m=c+"."+ig.Sound.FORMAT.OGG.ext;

ig.ua.mobile?ig.ua.iOS&&(m=b):(c=navigator.userAgent.toLowerCase(),-1!=c.indexOf("safari")&&-1>=c.indexOf("chrome")&&(m=b));
var s=new XMLHttpRequest;
s.open("GET",m,!0);
s.responseType="arraybuffer";
s.onload=function(){
this.webaudio.context.decodeAudioData(s.response,function(b){
this.webaudio.buffer=b;
this.webaudio.source_loop={

};
this.bgmPlaying?this.play():this.stop()
}.bind(this),function(){
console.log('Error decoding audio "'+m+'".')
})
}.bind(this);
s.send();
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
var e=b[d].path,c=e+"."+ig.Sound.FORMAT.OGG.ext,e=e+"."+ig.Sound.FORMAT.MP3.ext,j=null;
this.codecs[ig.Sound.FORMAT.OGG.ext.toLowerCase()]?j=c:this.codecs[ig.Sound.FORMAT.MP3.ext.toLowerCase()]&&(j=e);
if(j){
ig.ua.mobile?ig.ua.iOS&&(j=e):(b=navigator.userAgent.toLowerCase(),-1!=b.indexOf("safari")&&-1>=b.indexOf("chrome")&&(j=e));
this.audio.addEventListener("error",function(){
this.audio.error&&
4===this.audio.error.code&&(this.isSupported=!1)
},!1);
this.audio.src=j;
this.audio._pos=0;
this.audio.preload="auto";
this.audio.volume=this._volume;
this.inactiveAudio=new Audio;
this.inactiveAudio.src=j;
this.inactiveAudio._pos=0;
this.inactiveAudio.preload="auto";
this.inactiveAudio.volume=this._volume;
this.inactiveAudio.load();
var m=function(){
this._duration=this.audio.duration;
this._loaded||(this._loaded=!0);
this.bgmPlaying?this.play():this.stop();
this.audio.removeEventListener("canplaythrough",m,!1)
}.bind(this);

this.audio.addEventListener("canplaythrough",m,!1);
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
},setVolume:function(b){
this._volume=b;
0>this._volume?this._volume=0:1<
this._volume&&(this._volume=1);
this.webaudio?this.webaudio.gainNode&&(this.webaudio.gainNode.gain.value=this._volume):this.audio&&(this.audio.volume=this._volume,this.inactiveAudio&&(this.inactiveAudio.volume=this._volume))
},getVolume:function(){
return!this.isSupported?0:this._volume
},mute:function(b){
this.parent(b);
!1==this.muteFlag&&(this.muteFlag=!0,this.bgmPlaying&&(this.stop(),this.bgmPlaying=!0))
},unmute:function(b){
this.parent(b);
!this.stayMuteFlag&&!0==this.muteFlag&&(this.muteFlag=!1,this.bgmPlaying&&
this.play())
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
},button6:{
path:"media/audio/sfx/bt4"
},button7:{
path:"media/audio/sfx/bt8"
},match2:{
path:"media/audio/sfx/match3"
},bell1:{
path:"media/audio/sfx/bell1"
},win1:{
path:"media/audio/sfx/win"
},fail2:{
path:"media/audio/sfx/fail"
},fail4:{
path:"media/audio/sfx/fail3"
}
},
bgm:{
background:{
path:"media/audio/bgm/bg3",startOgg:0,endOgg:44.014,startMp3:0,endMp3:44.069
}
}
})
});
ig.baked=!0;

ig.module("plugins.audio.sound-handler").requires("plugins.audio.impact-music-player","plugins.audio.impact-sound-player","plugins.audio.howler-player","plugins.audio.howler-music-player","plugins.audio.jukebox-player","plugins.audio.webaudio-music-player","plugins.audio.sound-info").defines(function(){
ig.SoundHandler=ig.Class.extend({
bgmPlayer:null,sfxPlayer:null,sfxPlayerLoop:null,focusBlurMute:!1,soundInfo:new SoundInfo,init:function(){
console.log("Initiating sound handler");
this.initWindowHandler();

if(ig.ua.mobile){
this.initPowerButtonFix();
try{
this.bgmPlayer=new WebaudioMusicPlayer(this.soundInfo.bgm,{
loop:!0
})
}catch(b){
this.bgmPlayer=new JukeboxPlayer(this.soundInfo.bgm,{
loop:!0
})
}
}else console.log("Launch WebaudioMusicPlayer Desktop"),this.bgmPlayer=new WebaudioMusicPlayer(this.soundInfo.bgm,{
loop:!0
}),this.bgmPlayer.isSupported||(console.log("Launch ImpactMusicPlayer Desktop"),this.bgmPlayer=new ImpactMusicPlayer(this.soundInfo.bgm,{
loop:!0
}));
this.sfxPlayer=new HowlerPlayer(this.soundInfo.sfx)
},
checkBGM:function(){
return this.bgmPlayer.stayMuteFlag
},checkSFX:function(){
return this.sfxPlayer.stayMuteFlag
},muteSFX:function(b){
this.sfxPlayer&&this.sfxPlayer.mute(b)
},muteSFXLoop:function(b){
this.sfxPlayerLoop&&this.sfxPlayerLoop.mute(b)
},muteBGM:function(b){
this.bgmPlayer&&this.bgmPlayer.mute(b)
},unmuteSFX:function(b){
this.sfxPlayer&&this.sfxPlayer.unmute(b)
},unmuteBGM:function(b){
this.bgmPlayer&&this.bgmPlayer.unmute(b)
},unmuteSFXLoop:function(b){
this.sfxPlayerLoop&&this.sfxPlayerLoop.unmute(b)
},
muteAll:function(b){
this.muteSFX(b);
this.muteBGM(b)
},unmuteAll:function(b){
this.unmuteSFX(b);
this.unmuteBGM(b)
},forceMuteAll:function(){
this.focusBlurMute||this.muteAll(!1);
this.focusBlurMute=!0
},forceUnMuteAll:function(){
this.focusBlurMute&&(this.unmuteAll(!1),this.focusBlurMute=!1)
},initWindowHandler:function(){
"true"===ig.domHandler.getQueryVariable("webview")?($(window).focus(function(){
ig.soundHandler&&ig.soundHandler.forceUnMuteAll()
}),$(window).blur(function(){
ig.soundHandler&&ig.soundHandler.forceMuteAll()
})):
(window.onfocus=function(){
ig.soundHandler&&ig.soundHandler.forceUnMuteAll()
},window.onblur=function(){
ig.soundHandler&&ig.soundHandler.forceMuteAll()
})
},initPowerButtonFix:function(){
var b=this.getHiddenProp();
b&&(b=b.replace(/[H|h]idden/,"")+"visibilitychange",document.addEventListener(b,this.visChange));
window.addEventListener("pagehide",function(){
ig.soundHandler&&ig.soundHandler.forceMuteAll()
},!1);
window.addEventListener("pageshow",function(){
ig.soundHandler&&ig.soundHandler.forceUnMuteAll()
},
!1)
},getHiddenProp:function(){
var b=["webkit","moz","ms","o"];
if("hidden"in document)return"hidden";
for(var c=0;
c<b.length;
c++)if(b[c]+"Hidden"in document)return b[c]+"Hidden";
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
if(!this.focusBlurMute&&this.bgmPlayer.bgmPlaying&&this.bgmPlayer){
var c=this.bgmPlayer.jukeboxPlayer;
if(c){
null!=window.mozInnerScreenX&&/firefox/.test(navigator.userAgent.toLowerCase());
b=Boolean(window.chrome);
!window.chrome&&/safari/.test(navigator.userAgent.toLowerCase());
var d=0.1;
ig.ua.mobile&&(d=0.115,ig.ua.android&&(d=0.45,b&&(d=0.3)));
c.settings.spritemap.music&&(b=c.settings.spritemap.music.end-
d,c.getCurrentTime()>=b&&(b=c.settings.spritemap.music.start,ig.ua.android?this.forcelooped||(c.play(b,!0),this.forcelooped=!0,setTimeout(function(){
ig.soundHandler.forcelooped=!1
},d)):c.setCurrentTime(b)))
}else"ImpactMusicPlayer"==this.bgmPlayer.tagName&&(null!=window.mozInnerScreenX&&/firefox/.test(navigator.userAgent.toLowerCase()),b=Boolean(window.chrome),!window.chrome&&/safari/.test(navigator.userAgent.toLowerCase()),d=0.1,ig.ua.mobile&&(d=0.115,ig.ua.android&&(d=0.45,b&&(d=0.3))),c=0,"mp3"==
ig.soundManager.format.ext&&(c=0.05),ig.music.currentTrack&&(b=ig.music.currentTrack.duration-d,ig.music.currentTrack.currentTime>=b&&(ig.ua.android?this.forcelooped||(ig.music.currentTrack.pause(),ig.music.currentTrack.currentTime=c,ig.music.currentTrack.play(),this.forcelooped=!0,setTimeout(function(){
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
var c=e.axes[ig.GAMEPADINPUT.AXIS_LEFT_JOYSTICK_Y],j=e.axes[ig.GAMEPADINPUT.AXIS_RIGHT_JOYSTICK_X],e=e.axes[ig.GAMEPADINPUT.AXIS_RIGHT_JOYSTICK_Y];
this.leftStick.x+=isNaN(b)?0:b;
this.leftStick.y+=isNaN(c)?0:c;
this.rightStick.x+=isNaN(j)?0:j;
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
for(var j=0;
j<b.touches.length;
j++){
var m=b.touches[j];
m&&this.touches.push({
x:(m.clientX-e.left)/c,y:(m.clientY-e.top)/d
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

for(var j=0;
j<b.touches.length;
j++){
var m=b.touches[j];
m&&this.touches.push({
x:(m.clientX-e.left)/c,y:(m.clientY-e.top)/d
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
for(var j=0;
j<b.length;
++j){
for(var m=b[j],s="undefined"!=typeof m.identifier?m.identifier:"undefined"!=typeof m.pointerId?m.pointerId:1,r=(m.clientX-e.left)/c,m=(m.clientY-e.top)/d,g=0;
g<this.touches.length;
++g)this.touches[g].identifier==s&&this.touches.splice(g,1);
this.touches.push({
x:r,y:m,identifier:s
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
if(window.navigator.msPointerEnabled)for(var j=
"undefined"!=typeof b.identifier?b.identifier:"undefined"!=typeof b.pointerId?b.pointerId:1,m=0;
m<this.touches.length;
++m)if(this.touches[m].identifier==j){
var s=(b.clientY-e.top)/d;
this.touches[m].x=(b.clientX-e.left)/c;
this.touches[m].y=s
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
},checkOverlap:function(b,c,d,e,j){
return b.x>c+e||b.x<c||b.y>d+j||b.y<d?!1:!0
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
splashDesktop:new ig.Image("media/graphics/loading/bg_loading.jpg"),splashMobile:new ig.Image("media/graphics/loading/bg_loading.jpg"),logoDesktop:new ig.Image("media/graphics/loading/logo_loading.png"),logoMobile:new ig.Image("media/graphics/loading/logo_loading.png"),loadBg:new ig.Image("media/graphics/loading/bar_loading_base.png"),loadFill:new ig.Image("media/graphics/loading/bar_loading.png"),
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
this._drawStatus+=(this.status-this._drawStatus)/5;
ig.system.context.fillStyle="#000";
ig.system.context.fillRect(0,0,ig.system.width,ig.system.height);
ig.ua.mobile?this.splashMobile.draw(0,0):this.splashDesktop.draw(0,0);
this.logoDesktop.draw(140,90);
this.loadBg.draw(305,400);
this.loadFill.draw(306,
400,1,1,358*this._drawStatus,65);
var b=_STRINGS.Splash.Loading,c=_STRINGS.Splash.LogoLine1;
ig.system.context.fillStyle="#ffffff";
ig.system.context.font="30px LuckiestGuy";
ig.system.context.textAlign="center";
ig.system.context.fillText(b,480,442);
ig.system.context.fillStyle="#ffffff";
ig.system.context.font="25px LuckiestGuy";
ig.system.context.textAlign="center";
ig.system.context.fillText(c,480,490)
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

},m={

},s={

},r=0,g=!1,l=!1,p=!1;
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
p=b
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
r=0;
-1==b.tweens.indexOf(this)&&b.tweens.push(this);
l=!0;
g=new ig.Timer;
for(var d in c)this.initEnd(d,c,m);
for(d in m)this.initStart(d,m,b,j),this.initDelta(d,s,b,m)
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
if(!l)return!1;
if(this.delay){
if(g.delta()<this.delay)return;
this.delay=0;
g.reset()
}if(this.paused||this.complete)return!1;
var c=(g.delta()+r)/this.duration,c=1<c?1:c,d=this.easing(c);
for(property in s)this.propUpdate(property,b,j,s,d);
if(1<=c){
if(0==this.loopNum||
!this.loop){
this.complete=!0;
if(this.onComplete)this.onComplete();
p&&p.start();
return!1
}if(this.loop==ig.Tween.Loop.Revert){
for(property in j)this.propSet(property,j,b);
r=0;
g.reset();
-1!=this.loopNum&&this.loopNum--
}else if(this.loop==ig.Tween.Loop.Reverse){
c={

};
d={

};
ig.merge(c,m);
ig.merge(d,j);
ig.merge(j,c);
ig.merge(m,d);
for(property in m)this.initDelta(property,s,b,m);
r=0;
g.reset();
-1!=this.loopNum&&this.loopNum--
}
}
};
this.pause=function(){
this.paused=!0;
r+=g.delta()
};
this.resume=function(){
this.paused=
!1;
g.reset()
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
ig.module("plugins.animation-scaling").requires("impact.animation").defines(function(){
ig.Animation.inject({
scale:{
x:1,y:1
},draw:function(b,c){
var d=ig.system.scale;
ig.system.context.save();
var e=b+this.sheet.width/2,j=c+this.sheet.height/2;
ig.system.context.translate(e*d,j*d);
ig.system.context.scale(this.scale.x,this.scale.y);
ig.system.context.translate(-e*d,-j*d);
this.parent(b,c);
ig.system.context.restore()
}
})
});
this.START_BRANDING_SPLASH;

ig.baked=!0;

ig.module("plugins.branding.splash").requires("impact.impact","impact.entity").defines(function(){
ig.BrandingSplash=ig.Class.extend({
init:function(){
ig.game.spawnEntity(EntityBranding,0,0);
console.log("spawn branding")
}
});
EntityBranding=ig.Entity.extend({
gravityFactor:0,size:{
x:32,y:32
},splash:new ig.Image("branding/splash1.png"),init:function(b,c,d){
this.parent(b,c,d);
320>=ig.system.width?(this.size.x=320,this.size.y=200):(this.size.x=480,this.size.y=240);
this.pos.x=(ig.system.width-this.size.x)/
2;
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
var j=ig.$new("div");
j.id=b;
document.body.appendChild(j);
j=$("#"+j.id);
j.css("float","left");
j.css("position","absolute");
if(ig.ua.mobile){
var m=window.innerHeight/mobileHeight,s=window.innerWidth/
mobileWidth;
j.css("left",this.pos.x*s);
j.css("top",this.pos.y*m);
j.css("width",this.size.x*s);
j.css("height",this.size.y*m)
}else m=w/2-destW/2,s=h/2-destH/2,console.log(m,s),j.css("left",m+this.pos.x*multiplier),j.css("top",s+this.pos.y*multiplier),j.css("width",this.size.x*multiplier),j.css("height",this.size.y*multiplier);
e?j.html("<a target='_blank' href='"+c+"'><img style='width:100%;
height:100%' src='"+d+"'></a>"):j.html("<a href='"+c+"'><img style='width:100%;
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
ig.system.context.textAlign="left";
320>=ig.system.width?
ig.system.context.this.parent();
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
var j=ig.domHandler.create("div");
ig.domHandler.attr(j,"id",b);
var m=ig.domHandler.create("a");
e?(ig.domHandler.attr(m,"href",c),ig.domHandler.attr(m,"target","_blank")):ig.domHandler.attr(m,"href",c);
c=ig.domHandler.create("img");
ig.domHandler.css(c,{
width:"100%",height:"100%"
});
ig.domHandler.attr(c,"src",d);
d=Math.min(ig.sizeHandler.scaleRatioMultiplier.x,
ig.sizeHandler.scaleRatioMultiplier.y);
if(ig.ua.mobile){
e=Math.floor(this.pos.x*ig.sizeHandler.scaleRatioMultiplier.x)+"px";
var s=Math.floor(this.pos.y*ig.sizeHandler.scaleRatioMultiplier.y)+"px",r=Math.floor(this.size.x*ig.sizeHandler.scaleRatioMultiplier.x)+"px";
d=Math.floor(this.size.y*ig.sizeHandler.scaleRatioMultiplier.y)+"px"
}else e=ig.domHandler.getElementById("#canvas"),e=ig.domHandler.getOffsets(e),s=e.top,e=Math.floor(e.left+this.pos.x*d)+"px",s=Math.floor(s+this.pos.y*d)+"px",r=Math.floor(this.size.x*
d)+"px",d=Math.floor(this.size.y*d)+"px";
ig.domHandler.css(j,{
"float":"left",position:"absolute",left:e,top:s,width:r,height:d,"z-index":3
});
ig.domHandler.addEvent(j,"mousemove",ig.input.mousemove.bind(ig.input),!1);
ig.domHandler.appendChild(m,c);
ig.domHandler.appendChild(j,m);
ig.domHandler.appendToBody(j);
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
var m=w/2-destW/2,s=h/
2-destH/2;
w==mobileWidth?($("#"+j.id).css("left",this.pos.x),$("#"+j.id).css("top",this.pos.y)):($("#"+j.id).css("left",m+this.pos.x*multiplier),$("#"+j.id).css("top",s+this.pos.y*multiplier));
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

ig.module("game.entities.text").requires("impact.entity").defines(function(){
EntityText=ig.Entity.extend({
text:"",textTmp:0,size:{
x:32,y:32
},_wmDrawBox:!0,_wmBoxColor:"rgba(255, 255, 255, 0.5)",newText:[],idxText:0,textStatus:!0,init:function(b,c,d){
this.parent(b,c,d);
this.textTmp=this.text;
this.timer=new ig.Timer;
"undefined"==typeof wm&&d&&(this.name=d.name,this.useLanguageFile=d.useLanguageFile,this.languageFileSectionName=d.languageFileSectionName,this.text=eval(this.useLanguageFile)?ig.game.language.selected[this.languageFileSectionName][d.text]:
d.text,this.fontSize=d.fontSize,this.fontSize||(this.fontSize="24"),this.fontStyle=d.fontStyle,this.fontStyle||(this.fontStyle="Arial"),this.fontWeight=d.fontWeight,this.fontWeight||(this.fontWeight="bold"),this.fontColor=d.fontColor,this.fontColor||(this.fontColor="#fff"),this.textAlign=d.textAlign,this.textAlign||(this.textAlign="left"),this.textSpace=d.textSpace,this.textSpace||(this.textSpace=22),this.textBorder=d.textBorder,this.backgroundBorderColor=d.backgroundBorderColor,this.backgroundColor=
d.backgroundColor,this.backgroundHeight=d.backgroundHeight)
},update:function(){
this.parent();
if(this.textStatus){
this.newText=[];
for(i=this.idxText=0;
i<=this.text.length-1;
i++)"undefined"==typeof this.newText[this.idxText]&&(this.newText[this.idxText]=""),this.newText[this.idxText]+=this.text.substr(i,1),"<br>"==this.text.substr(i-4,4)&&(this.idxText+=1);
this.textStatus=!1
}this.textTmp!=this.text&&(this.textStatus=!0,this.textTmp=this.text)
},draw:function(){
this.parent();
if("undefined"==typeof wm)for(i=
0;
i<=this.idxText;
i++){
var b=this.newText[i];
"undefined"!=typeof b&&(this.timer.tick(),b=b.replace("<br>",""),this.textBorder&&(ig.system.context.fillStyle=this.textBorder,ig.system.context.textAlign=this.textAlign,ig.system.context.font=this.fontWeight+" "+this.fontSize+"px "+this.fontStyle,ig.system.context.fillText(b,this.pos.x+1,this.pos.y+1+i*this.textSpace),ig.system.context.fillText(b,this.pos.x-1,this.pos.y+1+i*this.textSpace),ig.system.context.fillText(b,this.pos.x+1,this.pos.y-1+i*this.textSpace),
ig.system.context.fillText(b,this.pos.x-1,this.pos.y-1+i*this.textSpace)),ig.system.context.fillStyle=this.fontColor,ig.system.context.textAlign=this.textAlign,ig.system.context.font=this.fontWeight+" "+this.fontSize+"px "+this.fontStyle,ig.system.context.fillText(b,this.pos.x,this.pos.y+i*this.textSpace),this.timer.tick())
}
}
})
});
ig.baked=!0;

ig.module("game.entities.button-back").requires("impact.entity").defines(function(){
EntityBack=ig.Entity.extend({
size:{
x:87,y:87
},type:ig.Entity.TYPE.B,animSheet:new ig.AnimationSheet("media/graphics/gameui/button_back.png",87,87),small:!1,big:!1,init:function(b,c,d){
this.parent(b,c,d);
this.addAnim("idle",1,[0]);
this.currentAnim=this.anims.idle
},clicked:function(){
this.small=!0;
ig.soundHandler.sfxPlayer.play("button7")
},bigAgain:function(){

},endUp:function(){

},released:function(){

},update:function(){
this.parent();

if(this.small&&0.8<this.scale.x){
var b=this.scale.x,b=b-0.03;
this.ofset+=1;
this.setScale(b,b);
0.9>=b&&(this.small=!1,this.big=!0)
}else this.big&&1.2>this.scale.x&&(b=this.scale.x,b+=0.03,this.ofset-=1,this.setScale(b,b),1<=b&&(this.big=this.small=!1,this.action(),ig.game.getEntityByName("moregames").show()))
},action:function(){
"BtBackLevel"==this.name&&ig.game.getEntityByName("popselectlevel").closeOption()
},draw:function(){
this.parent()
}
})
});
ig.baked=!0;

ig.module("game.entities.level-locked").requires("impact.entity").defines(function(){
EntityLevelLocked=ig.Entity.extend({
size:{
x:106,y:91
},type:ig.Entity.TYPE.B,animSheet:new ig.AnimationSheet("media/graphics/gameui/select_level_locked.png",131,113),imgOver:new ig.Image("media/graphics/gameui/select_level_over.png"),imgNormal:new ig.Image("media/graphics/gameui/select_level_normal.png"),init:function(b,c,d){
this.parent(b,c,d);
this.addAnim("idle",1,[0]);
this.currentAnim=this.anims.idle;
this.number=
ig.game.spawnEntity(EntityText,this.pos.x+this.size.x/2,this.pos.y+this.size.y/2+17,{
name:"buttonLvl"+this.levelSelector,text:this.levelSelector.toString(),fontColor:"#FFFFFF",fontStyle:"LuckiestGuy",fontSize:54,textAlign:"center",zIndex:30
})
},clicked:function(){
0!=this.levelStatus2&&(ig.soundHandler.sfxPlayer.play("button7"),ig.game.levelNow=this.levelSelector,ig.game.popupOpen="",ig.game.loadLevel(LevelGamePlay))
},bigAgain:function(){

},endUp:function(){

},released:function(){

},update:function(){
this.parent();

this.number.pos.x=this.pos.x+this.size.x/2;
this.number.pos.y=this.pos.y+this.size.y/2+17
},draw:function(){
this.parent();
1==this.levelStatus2?this.imgNormal.draw(this.pos.x,this.pos.y):2==this.levelStatus2&&this.imgOver.draw(this.pos.x,this.pos.y)
}
})
});
ig.baked=!0;

ig.module("game.entities.menu.menubg").requires("impact.entity").defines(function(){
EntityMenuBg=ig.Entity.extend({
size:{
x:960,y:540
},animSheet:new ig.AnimationSheet("media/graphics/menu/bg_menu.jpg",960,540),zIndex:1,Offset:0,init:function(b,c,d){
this.parent(b,c,d);
this.addAnim("idle",1,[0]);
this.currentAnim=this.anims.idle
},draw:function(){
this.parent()
}
})
});
ig.baked=!0;

ig.module("game.entities.menu.button-play").requires("impact.entity").defines(function(){
EntityMenuPlay=ig.Entity.extend({
size:{
x:302,y:111
},type:ig.Entity.TYPE.B,animSheet:new ig.AnimationSheet("media/graphics/menu/button-play.png",302,111),small:!1,big:!1,init:function(b,c,d){
this.parent(b,c,d);
this.addAnim("idle",1,[0]);
this.currentAnim=this.anims.idle;
this.posChange()
},clicked:function(){
""==ig.game.popupOpen&&(this.small=!0,ig.soundHandler.sfxPlayer.play("button7"))
},bigAgain:function(){

},endUp:function(){

},
released:function(){

},update:function(){
this.parent();
if(this.small&&0.8<this.scale.x){
var b=this.scale.x,b=b-0.03;
this.setScale(b,b);
0.9>=b&&(this.small=!1,this.big=!0)
}else this.big&&1.2>this.scale.x&&(b=this.scale.x,b+=0.03,this.setScale(b,b),1<=b&&(this.big=this.small=!1,ig.game.getEntityByName("moregames").hide(),ig.game.getEntityByName("popselectlevel").posChange()))
},draw:function(){
this.parent()
},posChange:function(){
this.tween({
pos:{
x:this.pos.x,y:360
}
},1,{
easing:ig.Tween.Easing.Bounce.EaseOut
}).start()
}
})
});

ig.baked=!0;

ig.module("game.entities.menu.button-sound").requires("impact.entity").defines(function(){
EntityMenuSound=ig.Entity.extend({
size:{
x:90,y:90
},type:ig.Entity.TYPE.B,animSheet:new ig.AnimationSheet("media/graphics/menu/button_sound.png",90,90),small:!1,big:!1,init:function(b,c,d){
this.parent(b,c,d);
this.addAnim("idle",1,[0]);
this.currentAnim=this.anims.idle;
this.posChange()
},clicked:function(){
""==ig.game.popupOpen&&(this.small=!0,ig.soundHandler.sfxPlayer.play("button7"))
},bigAgain:function(){

},endUp:function(){

},
released:function(){

},update:function(){
this.parent();
if(this.small&&0.8<this.scale.x){
var b=this.scale.x,b=b-0.03;
this.setScale(b,b);
0.9>=b&&(this.small=!1,this.big=!0)
}else this.big&&1.2>this.scale.x&&(b=this.scale.x,b+=0.03,this.setScale(b,b),1<=b&&(this.big=this.small=!1,ig.game.getEntityByName("moregames").hide(),this.poppause=ig.game.spawnEntity(EntityPopupPause,232,-450,{
name:"poppausemain",zIndex:50
})))
},draw:function(){
this.parent()
},posChange:function(){
this.tween({
pos:{
x:this.pos.x,y:10
}
},
1,{
easing:ig.Tween.Easing.Bounce.EaseOut
}).start()
}
})
});
ig.baked=!0;
ig.module("game.entities.menu.menulogo").requires("impact.entity").defines(function(){
EntityMenuLogo=ig.Entity.extend({
size:{
x:573,y:225
},animSheet:new ig.AnimationSheet("media/graphics/menu/logo_menu.png",573,225),init:function(b,c,d){
this.parent(b,c,d);
this.addAnim("idle",1,[0]);
this.currentAnim=this.anims.idle
},draw:function(){
this.parent()
}
})
});
ig.baked=!0;

ig.module("game.entities.menu.button-cup").requires("impact.entity").defines(function(){
EntityMenuCup=ig.Entity.extend({
size:{
x:87,y:87
},type:ig.Entity.TYPE.B,animSheet:new ig.AnimationSheet("media/graphics/menu/button_cup.png",87,87),small:!1,big:!1,init:function(b,c,d){
this.parent(b,c,d);
this.addAnim("idle",1,[0]);
this.currentAnim=this.anims.idle;
this.posChange()
},clicked:function(){
""==ig.game.popupOpen&&(this.small=!0,ig.soundHandler.sfxPlayer.play("button7"))
},bigAgain:function(){

},endUp:function(){

},
released:function(){

},update:function(){
this.parent();
if(this.small&&0.8<this.scale.x){
var b=this.scale.x,b=b-0.03;
this.setScale(b,b);
0.9>=b&&(this.small=!1,this.big=!0)
}else this.big&&1.2>this.scale.x&&(b=this.scale.x,b+=0.03,this.setScale(b,b),1<=b&&(this.big=this.small=!1,ig.game.getEntityByName("moregames").hide(),this.popcup=ig.game.spawnEntity(EntityPopupCup,232,-450,{
name:"popcup",zIndex:50
})))
},draw:function(){
this.parent()
},posChange:function(){
this.tween({
pos:{
x:this.pos.x,y:370
}
},1.2,{
easing:ig.Tween.Easing.Bounce.EaseOut
}).start()
}
})
});

ig.baked=!0;

ig.module("game.entities.menu.button-globe").requires("impact.entity").defines(function(){
EntityMenuGlobe=ig.Entity.extend({
size:{
x:87,y:87
},type:ig.Entity.TYPE.B,animSheet:new ig.AnimationSheet("media/graphics/menu/moregames.png",87,87),small:!1,big:!1,clickableLayer:null,link:null,newWindow:!1,div_layer_name:"more-games",name:"moregames",setting:null,moreGamesStatus:!1,init:function(b,c,d){
this.parent(b,c,d);
this.addAnim("idle",1,[0]);
this.currentAnim=this.anims.idle;
this.setting=d;
this.moreGamesStatus=
!0;
this.posChange()
},clicked:function(){
""==ig.game.popupOpen&&(this.small=!0,ig.soundHandler.sfxPlayer.play("button7"),this.moreGame())
},bigAgain:function(){

},endUp:function(){

},released:function(){

},update:function(){
this.parent();
365<=this.pos.y&&this.moreGamesStatus&&(this.moreGame(),this.moreGamesStatus=!1);
if(this.small&&0.8<this.scale.x){
var b=this.scale.x,b=b-0.03;
this.setScale(b,b);
0.9>=b&&(this.small=!1,this.big=!0)
}else this.big&&1.2>this.scale.x&&(b=this.scale.x,b+=0.03,this.setScale(b,
b),1<=b&&(this.big=this.small=!1))
},draw:function(){
this.parent()
},posChange:function(){
this.tween({
pos:{
x:this.pos.x,y:370
}
},1.4,{
easing:ig.Tween.Easing.Bounce.EaseOut
}).start()
},moreGame:function(){
this.div_layer_name=this.setting.div_layer_name?this.setting.div_layer_name:"more-games";
_SETTINGS.MoreGames.Enabled?(_SETTINGS.MoreGames.Link&&(this.link=_SETTINGS.MoreGames.Link),_SETTINGS.MoreGames.NewWindow&&(this.newWindow=_SETTINGS.MoreGames.NewWindow),this.clickableLayer=new ClickableDivLayer(this)):
this.kill()
},ready:function(){
ig.game.showOverlay(["more-games"])
},show:function(){
var b=ig.domHandler.getElementById("#"+this.div_layer_name);
ig.domHandler.show(b)
},hide:function(){
var b=ig.domHandler.getElementById("#"+this.div_layer_name);
ig.domHandler.hide(b)
}
})
});
ig.baked=!0;

ig.module("game.entities.popup-select-level").requires("impact.entity").defines(function(){
EntityPopupSelectLevel=ig.Entity.extend({
size:{
x:960,y:540
},type:ig.Entity.TYPE.B,animSheet:new ig.AnimationSheet("media/graphics/gameui/bg_level_select.png",960,540),levelBtn:[],init:function(b,c,d){
this.parent(b,c,d);
this.name="popselectlevel";
this.addAnim("idle",1,[0]);
this.currentAnim=this.anims.idle;
this.title=ig.game.spawnEntity(EntityText,this.pos.x+480,this.pos.y+70,{
name:"title",text:"SELECT PICTURE",
fontColor:"#FFFFFF",fontStyle:"LuckiestGuy",fontSize:42,textAlign:"center",zIndex:d.zIndex+1
});
this.back=ig.game.spawnEntity(EntityBack,this.pos.x+10,this.pos.y+10,{
name:"BtBackLevel",ofset:0,zIndex:d.zIndex+1
});
ig.game.mainscore=0;
this.setupLevel();
ig.game.sortEntitiesDeferred()
},setupLevel:function(){
for(i=0;
6>=i;
i++)this.levelBtn.push(ig.game.spawnEntity(EntityLevelLocked,this.pos.x+130*i,this.pos.y+105,{
levelSelector:i+1,zIndex:this.zIndex+1,levelStatus2:ig.game.storage.get("levelStatus2"+(i+
1))
}));
for(i=7;
13>=i;
i++)this.levelBtn.push(ig.game.spawnEntity(EntityLevelLocked,this.pos.x+130*i,this.pos.y+105,{
levelSelector:i+1,zIndex:this.zIndex+1,levelStatus2:ig.game.storage.get("levelStatus2"+(i+1))
}));
for(i=14;
20>=i;
i++)this.levelBtn.push(ig.game.spawnEntity(EntityLevelLocked,this.pos.x+130*i,this.pos.y+105,{
levelSelector:i+1,zIndex:this.zIndex+1,levelStatus2:ig.game.storage.get("levelStatus2"+(i+1))
}));
for(i=21;
27>=i;
i++)this.levelBtn.push(ig.game.spawnEntity(EntityLevelLocked,this.pos.x+
130*i,this.pos.y+105,{
levelSelector:i+1,zIndex:this.zIndex+1,levelStatus2:ig.game.storage.get("levelStatus2"+(i+1))
}))
},draw:function(){
this.parent()
},update:function(){
this.parent();
this.title.pos.x=this.pos.x+480;
this.title.pos.y=this.pos.y+70;
this.back.pos.x=this.pos.x+10+this.back.ofset;
this.back.pos.y=this.pos.y+10+this.back.ofset;
for(i=0;
6>=i;
i++){
var b=this.levelBtn[i];
b.pos.x=this.pos.x+35+130*i;
b.pos.y=this.pos.y+105
}for(i=7;
13>=i;
i++)b=this.levelBtn[i],b.pos.x=this.pos.x+35+130*(i-7),b.pos.y=
this.pos.y+210;
for(i=14;
20>=i;
i++)b=this.levelBtn[i],b.pos.x=this.pos.x+35+130*(i-14),b.pos.y=this.pos.y+315;
for(i=21;
27>=i;
i++)b=this.levelBtn[i],b.pos.x=this.pos.x+35+130*(i-21),b.pos.y=this.pos.y+420
},released:function(){

},closeOption:function(){
"popselectlevel"==this.name&&(ig.game.popupOpen="");
this.tween({
pos:{
x:this.pos.x,y:-570
}
},0.4,{
easing:ig.Tween.Easing.Quadratic.EaseOut,onComplete:function(){
this.endTween()
}.bind(this)
}).start()
},endTween:function(){

},posChange:function(){
ig.game.popupOpen=
"popselectlevel";
this.tween({
pos:{
x:this.pos.x,y:0
}
},0.4,{
easing:ig.Tween.Easing.Quadratic.EaseOut
}).start()
}
})
});
ig.baked=!0;

ig.module("game.entities.pause.popup-pause").requires("impact.entity").defines(function(){
EntityPopupPause=ig.Entity.extend({
size:{
x:496,y:432
},animSheet:new ig.AnimationSheet("media/graphics/gameui/pop_base.png",496,432),timeicon:new ig.Image("media/graphics/gameui/icon_time_popup.png"),optionbar:new ig.Image("media/graphics/gameui/optionbar.png"),Offset:0,endmove:!1,action:null,init:function(b,c,d){
this.parent(b,c,d);
this.addAnim("idle",1,[0]);
this.currentAnim=this.anims.idle;
this.darkbg=ig.game.spawnEntity(EntityPauseBg,
0,0,{
name:"pausebg",zIndex:this.zIndex-1
});
this.title=ig.game.spawnEntity(EntityText,this.pos.x+270,this.pos.y+70,{
name:"title",text:"OPTION",fontColor:"#A91323",fontStyle:"LuckiestGuy",fontSize:60,textAlign:"center",zIndex:this.zIndex+2
});
this.txtbgm=ig.game.spawnEntity(EntityText,this.pos.x+40,this.pos.y+180,{
name:"txtbgm",text:"MUSIC",fontColor:"#FFFFFF",fontStyle:"LuckiestGuy",fontSize:40,textAlign:"left",zIndex:this.zIndex+2
});
this.txtsfx=ig.game.spawnEntity(EntityText,this.pos.x+40,this.pos.y+
260,{
name:"txtsfx",text:"SOUND",fontColor:"#FFFFFF",fontStyle:"LuckiestGuy",fontSize:40,textAlign:"left",zIndex:this.zIndex+2
});
this.btbgm=ig.game.spawnEntity(EntityBtControl,this.pos.x+175,this.pos.y+this.size.y+150,{
name:"controlbgm",zIndex:this.zIndex+3
});
this.btsfx=ig.game.spawnEntity(EntityBtControl,this.pos.x+175,this.pos.y+this.size.y+230,{
name:"controlsfx",zIndex:this.zIndex+3
});
"poppausemain"!=this.name&&(this.btmenu=ig.game.spawnEntity(EntityGameplayBtMenu,this.pos.x+10,this.pos.y+this.size.y-
110,{
name:"btmenupause",zIndex:this.zIndex+3
}));
this.btcontinue="poppausemain"==this.name?ig.game.spawnEntity(EntityGameplayBtContinue,this.pos.x+220,this.pos.y+this.size.y-110,{
name:"btcontinuepausemain",zIndex:this.zIndex+3
}):ig.game.spawnEntity(EntityGameplayBtContinue,this.pos.x+220,this.pos.y+this.size.y-110,{
name:"btcontinuepause",zIndex:this.zIndex+3
});
this.posChange()
},update:function(){
this.parent();
this.endmove||(this.title.pos.x=this.pos.x+270,this.title.pos.y=this.pos.y+70,this.txtbgm.pos.x=
this.pos.x+30,this.txtbgm.pos.y=this.pos.y+180,this.txtsfx.pos.x=this.pos.x+30,this.txtsfx.pos.y=this.pos.y+260,this.btbgm.pos.y=this.pos.y+135,this.btsfx.pos.y=this.pos.y+215,"poppausemain"!=this.name&&(this.btmenu.pos.x=this.pos.x+10,this.btmenu.pos.y=this.pos.y+this.size.y-110),this.btcontinue.pos.x="poppausemain"!=this.name?this.pos.x+220:this.pos.x+120,this.btcontinue.pos.y=this.pos.y+this.size.y-110)
},draw:function(){
this.parent();
this.timeicon.draw(this.pos.x-20,this.pos.y-30);
this.optionbar.draw(this.pos.x+
175,this.pos.y+150);
this.optionbar.draw(this.pos.x+175,this.pos.y+230)
},posChange:function(){
ig.game.popupOpen="poppause";
this.tween({
pos:{
x:232,y:60
}
},0.4,{
easing:ig.Tween.Easing.Quadratic.EaseOut,onComplete:function(){
this.endTween()
}.bind(this)
}).start();
ig.game.sortEntitiesDeferred()
},close:function(){
this.endmove=!1;
ig.game.popupOpen="";
this.tween({
pos:{
x:232,y:580
}
},0.4,{
easing:ig.Tween.Easing.Quadratic.EaseOut,onComplete:function(){
this.endTween()
}.bind(this)
}).start()
},endTween:function(){
this.endmove=
!0;
"menu"==this.action?(ig.game.getEntityByName("GameData").kill(),ig.game.popupOpen="",ig.game.loadLevel(LevelMenu)):"continue"==this.action&&(ig.game.popupOpen="",this.darkbg.kill(),this.title.kill(),this.txtbgm.kill(),this.txtsfx.kill(),this.btbgm.kill(),this.btsfx.kill(),"poppausemain"!=this.name&&this.btmenu.kill(),this.btcontinue.kill(),this.kill());
this.action=null
}
})
});
ig.baked=!0;

ig.module("game.entities.pause.background").requires("impact.entity").defines(function(){
EntityPauseBg=ig.Entity.extend({
size:{
x:960,y:540
},animSheet:new ig.AnimationSheet("media/graphics/menu/bg_menu.jpg",960,540),darkbg:new ig.Image("media/graphics/gameui/darkbg.png"),logobg:new ig.Image("media/graphics/menu/logo_menu.png"),Offset:0,init:function(b,c,d){
this.parent(b,c,d);
this.addAnim("idle",1,[0]);
this.currentAnim=this.anims.idle
},draw:function(){
this.parent();
this.logobg.draw(180,90);
this.darkbg.draw(0,
0)
}
})
});
ig.baked=!0;

ig.module("game.entities.pause.button-control").requires("impact.entity").defines(function(){
EntityBtControl=ig.Entity.extend({
size:{
x:40,y:58
},type:ig.Entity.TYPE.B,animSheet:new ig.AnimationSheet("media/graphics/gameui/btcontrol.png",40,58),firstThisX:0,movementPosX:0,limitx:{
l:425,r:680
},temPosX:0,tclicking:null,init:function(b,c,d){
this.parent(b,c,d);
this.addAnim("idle",1,[0]);
this.currentAnim=this.anims.idle;
this.cons=2.55;
"controlbgm"==this.name?(b=ig.game.storage.get("bgmLevel2"),ig.soundHandler.bgmPlayer.setVolume(b)):
(b=ig.game.storage.get("sfxLevel2"),ig.soundHandler.sfxPlayer.volume(b));
b=100*b*this.cons+this.limitx.l-20;
this.pos.x=b
},clicked:function(){
ig.game.tclicked=this.name
},clicking:function(){
this.tclicking=this.name
},bigAgain:function(){

},endUp:function(){

},released:function(){
this.tclicking=ig.game.tclicked=""
},update:function(){
this.parent();
if(ig.input.state("click")){
var b=ig.game.io.getClickPos().x,c=ig.game.io.getClickPos().y;
if(b<=this.limitx.l&&375>c&&this.name==ig.game.tclicked&&this.name==
this.tclicking)if(this.pos.x=this.limitx.l-20,"controlbgm"==this.name){
var d=(this.pos.x-this.limitx.l+20)/this.cons/100,d=d.toFixed(2);
ig.game.storage.set("bgmLevel2",d);
ig.soundHandler.bgmPlayer.setVolume(d)
}else"controlsfx"==this.name&&(d=(this.pos.x-this.limitx.l+20)/this.cons/100,d=d.toFixed(2),ig.game.storage.set("sfxLevel2",d),ig.soundHandler.sfxPlayer.volume(d));
b>=this.limitx.r&&375>c&&this.name==ig.game.tclicked&&this.name==this.tclicking&&(this.pos.x=this.limitx.r-20,"controlbgm"==this.name?
(d=(this.pos.x-this.limitx.l+20)/this.cons/100,d=d.toFixed(2),ig.game.storage.set("bgmLevel2",d),ig.soundHandler.bgmPlayer.setVolume(d)):"controlsfx"==this.name&&(d=(this.pos.x-this.limitx.l+20)/this.cons/100,d=d.toFixed(2),ig.game.storage.set("sfxLevel2",d),ig.soundHandler.sfxPlayer.volume(d)));
b>=this.limitx.l&&b<=this.limitx.r&&(c>=this.pos.y-20&&c<=this.pos.y+this.size.y+20)&&(this.name==ig.game.tclicked&&this.name==this.tclicking&&(this.pos.x=b-20),this.temPosX!=this.pos.x&&("controlbgm"==this.name?
(d=(this.pos.x-this.limitx.l+20)/this.cons/100,d=d.toFixed(2),ig.game.storage.set("bgmLevel2",d),ig.soundHandler.bgmPlayer.setVolume(d)):"controlsfx"==this.name&&(d=(this.pos.x-this.limitx.l+20)/this.cons/100,d=d.toFixed(2),ig.game.storage.set("sfxLevel2",d),ig.soundHandler.sfxPlayer.volume(d)),this.temPosX=this.pos.x))
}
},draw:function(){
this.parent()
}
})
});
ig.baked=!0;

ig.module("game.entities.gameplay.button-menu").requires("impact.entity").defines(function(){
EntityGameplayBtMenu=ig.Entity.extend({
size:{
x:198,y:96
},type:ig.Entity.TYPE.B,animSheet:new ig.AnimationSheet("media/graphics/gameui/button_menu.png",198,96),small:!1,big:!1,init:function(b,c,d){
this.parent(b,c,d);
this.addAnim("idle",1,[0]);
this.currentAnim=this.anims.idle
},clicked:function(){
this.small=!0;
ig.soundHandler.sfxPlayer.play("button7")
},bigAgain:function(){

},endUp:function(){

},released:function(){

},
update:function(){
this.parent();
if(this.small&&0.8<this.scale.x){
var b=this.scale.x,b=b-0.03;
this.setScale(b,b);
0.9>=b&&(this.small=!1,this.big=!0)
}else this.big&&1.2>this.scale.x&&(b=this.scale.x,b+=0.03,this.setScale(b,b),1<=b&&(this.big=this.small=!1,"btmenu"==this.name?b=ig.game.getEntityByName("poptimeup"):(this.name="btmenupause",b=ig.game.getEntityByName("poppause")),b.action="menu",b.close(),ig.game.getEntityByName("GameData").marked=[]))
},draw:function(){
this.parent()
}
})
});
ig.baked=!0;

ig.module("game.entities.gameplay.button-continue").requires("impact.entity").defines(function(){
EntityGameplayBtContinue=ig.Entity.extend({
size:{
x:258,y:96
},type:ig.Entity.TYPE.B,animSheet:new ig.AnimationSheet("media/graphics/gameui/button_Continue.png",258,96),small:!1,big:!1,init:function(b,c,d){
this.parent(b,c,d);
this.addAnim("idle",1,[0]);
this.currentAnim=this.anims.idle
},clicked:function(){
this.small=!0;
ig.soundHandler.sfxPlayer.play("button7")
},bigAgain:function(){

},endUp:function(){

},released:function(){

},
update:function(){
this.parent();
if(this.small&&0.8<this.scale.x){
var b=this.scale.x,b=b-0.03;
this.setScale(b,b);
0.9>=b&&(this.small=!1,this.big=!0)
}else this.big&&1.2>this.scale.x&&(b=this.scale.x,b+=0.03,this.setScale(b,b),1<=b&&(this.big=this.small=!1,"btcontinuetimeup"==this.name?(b=ig.game.getEntityByName("GameData"),b.marked=[],ig.game.markerGreenStatus=!1,b=ig.game.getEntityByName("poptimeup"),b.action="continue",b.close()):"btcontinuewin"==this.name?(b=ig.game.getEntityByName("popwin"),b.action=
"continue",b.close(),this.savedata()):"btcontinuepause"==this.name?(b=ig.game.getEntityByName("poppause"),b.action="continue",b.close(),b=ig.game.getEntityByName("GameData"),b.time+=1):"btcontinuepausemain"==this.name?(ig.game.getEntityByName("moregames").show(),b=ig.game.getEntityByName("poppausemain"),b.action="continue",b.close()):"btcontinuecup"==this.name&&(b=ig.game.getEntityByName("popcup"),b.action="continue",b.close())))
},savedata:function(){
var b=ig.game.getEntityByName("GameData"),c=b.data[ig.game.levelNow][0].t-
b.time,b=b.vscore,d=ig.game.storage.get("bestTime2"+ig.game.levelNow),e=ig.game.storage.get("bestScore2"+ig.game.levelNow);
ig.game.mainscore=0;
(b>e||0==e)&&ig.game.storage.set("bestScore2"+ig.game.levelNow,b);
(c<d||0==d)&&ig.game.storage.set("bestTime2"+ig.game.levelNow,c);
ig.game.storage.set("levelStatus2"+ig.game.levelNow,1);
28==ig.game.levelNow?(ig.game.levelNow=1,ig.game.storage.set("levelStatus2"+ig.game.levelNow,2),ig.game.loadLevel(LevelMenu)):ig.game.levelNow+=1;
(0==ig.game.storage.get("levelStatus2"+
ig.game.levelNow)||null==ig.game.storage.get("levelStatus2"+ig.game.levelNow)||1==ig.game.storage.get("levelStatus2"+ig.game.levelNow))&&ig.game.storage.set("levelStatus2"+ig.game.levelNow,2);
for(x=1;
x<=ig.game.levelNow-1;
x++)0!=ig.game.storage.get("levelStatus2"+x)&&ig.game.storage.set("levelStatus2"+x,1);
for(x=ig.game.levelNow+1;
28>=x;
x++)0!=ig.game.storage.get("levelStatus2"+x)&&ig.game.storage.set("levelStatus2"+x,1)
},draw:function(){
this.parent()
}
})
});
ig.baked=!0;

ig.module("game.entities.menu.popup-cup").requires("impact.entity").defines(function(){
EntityPopupCup=ig.Entity.extend({
size:{
x:496,y:432
},animSheet:new ig.AnimationSheet("media/graphics/gameui/pop_base.png",496,432),timeicon:new ig.Image("media/graphics/gameui/icon_time_popup.png"),Offset:0,endmove:!1,action:null,init:function(b,c,d){
this.parent(b,c,d);
this.addAnim("idle",1,[0]);
this.currentAnim=this.anims.idle;
this.darkbg=ig.game.spawnEntity(EntityPauseBg,0,0,{
name:"cupbg",zIndex:this.zIndex-1
});

this.title=ig.game.spawnEntity(EntityText,this.pos.x+270,this.pos.y+70,{
name:"title",text:"RECORD",fontColor:"#A91323",fontStyle:"LuckiestGuy",fontSize:60,textAlign:"center",zIndex:this.zIndex+2
});
this.txt1=ig.game.spawnEntity(EntityText,this.pos.x+40,this.pos.y+180,{
name:"txt1",text:"BEST TIME",fontColor:"#FFFFFF",fontStyle:"LuckiestGuy",fontSize:40,textAlign:"left",zIndex:this.zIndex+2
});
b=60;
for(c=0;
28>=i;
i++)b>ig.game.storage.get("bestTime2"+i)&&0!=ig.game.storage.get("bestTime2"+i)&&(b=ig.game.storage.get("bestTime2"+
i)),c<ig.game.storage.get("bestScore2"+i)&&(c=ig.game.storage.get("bestScore2"+i));
this.isitxt1=ig.game.spawnEntity(EntityText,this.pos.x+250,this.pos.y+180,{
name:"isitxt1",text:":  "+b,fontColor:"#FFFFFF",fontStyle:"LuckiestGuy",fontSize:40,textAlign:"left",zIndex:this.zIndex+2
});
this.txt2=ig.game.spawnEntity(EntityText,this.pos.x+40,this.pos.y+260,{
name:"txt2",text:"BEST SCORE",fontColor:"#FFFFFF",fontStyle:"LuckiestGuy",fontSize:40,textAlign:"left",zIndex:this.zIndex+2
});
this.isitxt2=ig.game.spawnEntity(EntityText,
this.pos.x+250,this.pos.y+260,{
name:"isitxt2",text:":  "+c,fontColor:"#FFFFFF",fontStyle:"LuckiestGuy",fontSize:40,textAlign:"left",zIndex:this.zIndex+2
});
this.btcontinue=ig.game.spawnEntity(EntityGameplayBtContinue,this.pos.x+220,this.pos.y+this.size.y-110,{
name:"btcontinuecup",zIndex:this.zIndex+3
});
this.posChange()
},update:function(){
this.parent();
this.endmove||(this.title.pos.x=this.pos.x+270,this.title.pos.y=this.pos.y+70,this.txt1.pos.x=this.pos.x+40,this.txt1.pos.y=this.pos.y+180,this.isitxt1.pos.x=
this.pos.x+260,this.isitxt1.pos.y=this.pos.y+180,this.txt2.pos.x=this.pos.x+40,this.txt2.pos.y=this.pos.y+260,this.isitxt2.pos.x=this.pos.x+260,this.isitxt2.pos.y=this.pos.y+260,this.btcontinue.pos.x=this.pos.x+120,this.btcontinue.pos.y=this.pos.y+this.size.y-110)
},draw:function(){
this.parent();
this.timeicon.draw(this.pos.x-20,this.pos.y-30)
},posChange:function(){
ig.game.popupOpen="poppause";
this.tween({
pos:{
x:232,y:60
}
},0.4,{
easing:ig.Tween.Easing.Quadratic.EaseOut,onComplete:function(){
this.endTween()
}.bind(this)
}).start();

ig.game.sortEntitiesDeferred()
},close:function(){
this.endmove=!1;
ig.game.popupOpen="";
this.tween({
pos:{
x:232,y:580
}
},0.4,{
easing:ig.Tween.Easing.Quadratic.EaseOut,onComplete:function(){
this.endTween()
}.bind(this)
}).start()
},endTween:function(){
this.endmove=!0;
"menu"==this.action?ig.game.loadLevel(LevelMenu):"continue"==this.action&&(ig.game.getEntityByName("moregames").show(),this.darkbg.kill(),this.title.kill(),this.txt1.kill(),this.txt2.kill(),this.isitxt1.kill(),this.isitxt2.kill(),this.btcontinue.kill(),
this.kill());
this.action=null
}
})
});
ig.baked=!0;

ig.module("game.levels.menu").requires("game.entities.pointer","game.entities.text","game.entities.button-back","game.entities.level-locked","game.entities.menu.menubg","game.entities.menu.button-play","game.entities.menu.button-sound","game.entities.menu.menulogo","game.entities.menu.button-cup","game.entities.menu.button-globe","game.entities.popup-select-level","game.entities.pause.popup-pause","game.entities.pause.background","game.entities.pause.button-control","game.entities.gameplay.button-menu",
"game.entities.gameplay.button-continue","game.entities.menu.popup-cup").defines(function(){
LevelMenu={
entities:[{
type:"EntityPointer",x:0,y:0,settings:{
zIndex:1
}
},{
type:"EntityMenuBg",x:0,y:0,settings:{
zIndex:1
}
},{
type:"EntityMenuLogo",x:180,y:90,settings:{
zIndex:3
}
},{
type:"EntityMenuPlay",x:329,y:-120,settings:{
zIndex:3
}
},{
type:"EntityMenuSound",x:850,y:-100,settings:{
zIndex:3
}
},{
type:"EntityMenuCup",x:200,y:-90,settings:{
zIndex:3
}
},{
type:"EntityMenuGlobe",x:675,y:-90,settings:{
zIndex:3
}
},{
type:"EntityPopupSelectLevel",
x:0,y:-560,settings:{
zIndex:4
}
}],layer:[]
}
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

ig.module("game.entities.gameplay.background").requires("impact.entity").defines(function(){
EntityPlayBg=ig.Entity.extend({
size:{
x:960,y:540
},animSheet:new ig.AnimationSheet("media/graphics/gameui/base_gameplay.png",960,540),zIndex:1,Offset:0,init:function(b,c,d){
this.parent(b,c,d);
this.addAnim("idle",1,[0]);
this.currentAnim=this.anims.idle;
ig.game.markerGreenStatus=!1
},draw:function(){
this.parent()
}
})
});
ig.baked=!0;

ig.module("game.entities.gameplay.image-level").requires("impact.entity").defines(function(){
EntityImgLevel=ig.Entity.extend({
type:ig.Entity.TYPE.B,size:{
x:960,y:540
},Offset:0,init:function(b,c,d){
this.parent(b,c,d);
this.bg=new ig.Image("media/graphics/imglevel/imglevel"+ig.game.levelNow+".jpg")
},draw:function(){
this.parent();
this.bg.draw(0,50)
}
})
});
ig.baked=!0;

ig.module("game.entities.gameplay.front-layer").requires("impact.entity").defines(function(){
EntityFrontLayer=ig.Entity.extend({
size:{
x:960,y:540
},type:ig.Entity.TYPE.B,Offset:0,init:function(b,c,d){
this.parent(b,c,d);
this.bartop=new ig.Image("media/graphics/gameui/bar_up_base.png");
this.barbottom=new ig.Image("media/graphics/gameui/base_bar_down.png");
this.barcenter=new ig.Image("media/graphics/gameui/bar_center.png");
this.baselevel=new ig.Image("media/graphics/gameui/bar_base_level.png");
this.basescore=
new ig.Image("media/graphics/gameui/base_score.png");
this.basetrack=new ig.Image("media/graphics/gameui/base_tracks.png")
},draw:function(){
this.parent();
this.barcenter.draw(480,50);
this.bartop.draw(0,0);
this.barbottom.draw(0,438);
this.baselevel.draw(45,10);
this.basescore.draw(363,1);
this.basetrack.draw(410,440)
}
})
});
ig.baked=!0;

ig.module("game.entities.gameplay.button-pause").requires("impact.entity").defines(function(){
EntityGameplayBtPause=ig.Entity.extend({
size:{
x:63,y:63
},type:ig.Entity.TYPE.B,animSheet:new ig.AnimationSheet("media/graphics/gameui/button-pause.png",63,63),small:!1,big:!1,init:function(b,c,d){
this.parent(b,c,d);
this.addAnim("idle",1,[0]);
this.currentAnim=this.anims.idle
},clicked:function(){
""==ig.game.popupOpen&&(this.small=!0,ig.soundHandler.sfxPlayer.play("button7"))
},bigAgain:function(){

},endUp:function(){

},
released:function(){

},update:function(){
this.parent();
if(this.small&&0.8<this.scale.x){
var b=this.scale.x,b=b-0.03;
this.setScale(b,b);
0.9>=b&&(this.small=!1,this.big=!0)
}else this.big&&1.2>this.scale.x&&(b=this.scale.x,b+=0.03,this.setScale(b,b),1<=b&&(this.big=this.small=!1,this.poppause=ig.game.spawnEntity(EntityPopupPause,232,-450,{
name:"poppause",zIndex:50
})))
},draw:function(){
this.parent()
}
})
});
ig.baked=!0;

ig.module("game.entities.gameplay.button-search").requires("impact.entity").defines(function(){
EntityGameplayBtSearch=ig.Entity.extend({
size:{
x:59,y:84
},type:ig.Entity.TYPE.B,animSheet:new ig.AnimationSheet("media/graphics/gameui/icon_track.png",59,84),small:!1,big:!1,init:function(b,c,d){
this.parent(b,c,d);
this.addAnim("idle",1,[0]);
this.currentAnim=this.anims.idle
},clicked:function(){
""==ig.game.popupOpen&&(this.small=!0,ig.soundHandler.sfxPlayer.play("button6"))
},bigAgain:function(){

},endUp:function(){

},
released:function(){

},update:function(){
this.parent();
if(this.small&&0.8<this.scale.x){
var b=this.scale.x,b=b-0.03;
this.setScale(b,b);
0.9>=b&&(this.small=!1,this.big=!0)
}else this.big&&1.2>this.scale.x&&(b=this.scale.x,b+=0.03,this.setScale(b,b),1<=b&&(this.big=this.small=!1,this.search(),this.checkFirstHint()))
},checkFirstHint:function(){
0==ig.game.storage.get("firstHint2")&&(ig.game.spawnEntity(EntityFirstHint,-310,360,{
zIndex:30
}),ig.game.storage.set("firstHint2",1));
ig.game.sortEntitiesDeferred()
},
search:function(){
if(!ig.game.markerGreenStatus){
var b=ig.game.getEntityByName("GameData"),c=b.data[ig.game.levelNow][0].l,d=Math.ceil(b.time/2);
2<d&&(b.time=parseInt(d),b.shakeStatus=!0);
for(i=1;
i<=c;
i++)if(!this.inArray(i,b.marked)){
c=b.data[ig.game.levelNow][i].x;
d=b.data[ig.game.levelNow][i].y;
ig.game.spawnEntity(EntityMarker,c+Math.floor((b.data[ig.game.levelNow][i].w-c)/2)-43,d+Math.floor((b.data[ig.game.levelNow][i].h-d)/2)-43,{
name:"markGreenL",zIndex:4
});
ig.game.markerGreenStatus=!0;
ig.game.sortEntitiesDeferred();

break
}
}
},inArray:function(b,c){
for(var d=c.length,e=0;
e<d;
e++)if(c[e]==b)return!0;
return!1
},draw:function(){
this.parent()
}
})
});
ig.baked=!0;

ig.module("game.entities.gameplay.image-l").requires("impact.entity").defines(function(){
EntityImageL=ig.Entity.extend({
size:{
x:478,y:420
},type:ig.Entity.TYPE.B,name:"imageL",init:function(b,c,d){
this.parent(b,c,d)
},clicked:function(){
if(""==ig.game.popupOpen){
var b=ig.game.getEntityByName("GameData");
b.firstClick="L";
var c=b.data[ig.game.levelNow],d=Math.round(ig.game.io.getClickPos().x),e=Math.round(ig.game.io.getClickPos().y);
try{
ig.game.getEntityByName("markGreenL").kill(),ig.game.markerGreenStatus=
!1
}catch(j){

}b.leftClick=null;
for(i=1;
i<=c[0].l;
i++)d>=c[i].x&&d<=c[i].w&&(e>=c[i].y&&e<=c[i].h)&&(b.leftClick=i);
null==b.leftClick&&(b.leftClick=100);
100==b.leftClick&&b.counterStatus&&(ig.game.nclick-=1,ig.game.spawnEntity(EntityMarkerX,ig.game.io.getClickPos().x-35,ig.game.io.getClickPos().y-35,{
name:"markX",zIndex:this.zIndex+1
}),ig.soundHandler.sfxPlayer.play("fail2"))
}
},bigAgain:function(){

},endUp:function(){

},released:function(){

},update:function(){
this.parent()
},draw:function(){
this.parent()
}
})
});

ig.baked=!0;

ig.module("game.entities.gameplay.image-r").requires("impact.entity").defines(function(){
EntityImageR=ig.Entity.extend({
size:{
x:478,y:420
},type:ig.Entity.TYPE.B,name:"imageR",init:function(b,c,d){
this.parent(b,c,d)
},clicked:function(){
if(""==ig.game.popupOpen){
var b=ig.game.getEntityByName("GameData");
b.firstClick="R";
var c=b.data[ig.game.levelNow],d=Math.round(ig.game.io.getClickPos().x),e=Math.round(ig.game.io.getClickPos().y);
try{
ig.game.getEntityByName("markGreenL").kill(),ig.game.markerGreenStatus=!1
}catch(j){

}b.rightClick=
null;
for(i=1;
i<=c[0].l;
i++)d>=c[i].x+480&&d<=c[i].w+480&&(e>=c[i].y&&e<=c[i].h)&&(b.rightClick=i);
null==b.rightClick&&(b.rightClick=200);
200==b.rightClick&&b.counterStatus&&(ig.game.nclick-=1,ig.game.spawnEntity(EntityMarkerX,ig.game.io.getClickPos().x-35,ig.game.io.getClickPos().y-35,{
name:"markX",zIndex:this.zIndex+1
}),ig.soundHandler.sfxPlayer.play("fail2"))
}
},bigAgain:function(){

},endUp:function(){

},released:function(){

},update:function(){
this.parent()
},draw:function(){
this.parent()
}
})
});

ig.baked=!0;

ig.module("game.entities.gameplay.marker").requires("impact.entity").defines(function(){
EntityMarker=ig.Entity.extend({
size:{
x:87,y:87
},type:ig.Entity.TYPE.B,animSheet:new ig.AnimationSheet("media/graphics/gameui/marker.png",87,87),init:function(b,c,d){
this.parent(b,c,d);
this.addAnim("idle",0.05,[14,13,12,11,10,9,8,7,6,5,4,3,2,1,0]);
this.currentAnim=this.anims.idle;
try{
ig.game.getEntityByName("markGreenL").kill(),ig.game.markerGreenStatus=!1
}catch(e){

}
},clicked:function(){
this.kill();
"markerR"==this.name?
ig.game.getEntityByName("imageR").clicked():ig.game.getEntityByName("imageL").clicked()
},bigAgain:function(){

},endUp:function(){

},released:function(){

},update:function(){
this.parent()
},draw:function(){
this.parent()
}
})
});
ig.baked=!0;

ig.module("game.entities.gameplay.game-data").requires("impact.entity").defines(function(){
EntityGameData=ig.Entity.extend({
size:{
x:10,y:10
},type:ig.Entity.TYPE.B,animSheet:new ig.AnimationSheet("media/graphics/misc/invisible.png",10,10),name:"GameData",leftClick:null,rightClick:null,marked:[],curTrack:0,tmpLoop:-1,winStatus:!0,vscore:0,shakeStatus:!1,popwinStatus:!1,nclickstatus:!0,counterStatus:!0,init:function(b,c,d){
this.parent(b,c,d);
this.addAnim("idle",1,[0,1]);
this.currentAnim=this.anims.idle;

this.zIndex=d.zIndex;
this.firstClick=null;
this.vscore=ig.game.mainscore;
this.setdata()
},setdata:function(){
this.data={
1:{
"0":{
l:3,t:60,c:6
},1:{
x:3,y:67,w:65,h:119
},2:{
x:246,y:199,w:344,h:261
},3:{
x:90,y:336,w:143,h:395
}
},2:{
"0":{
l:3,t:60,c:6
},1:{
x:102,y:190,w:178,h:271
},2:{
x:405,y:336,w:474,h:398
},3:{
x:197,y:420,w:294,h:465
}
},3:{
"0":{
l:3,t:60,c:6
},1:{
x:391,y:307,w:427,h:331
},2:{
x:118,y:299,w:182,h:333
},3:{
x:18,y:207,w:91,h:263
}
},4:{
"0":{
l:3,t:60,c:6
},1:{
x:55,y:156,w:85,h:229
},2:{
x:221,y:373,w:267,
h:416
},3:{
x:289,y:274,w:403,h:319
}
},5:{
"0":{
l:3,t:60,c:6
},1:{
x:283,y:129,w:310,h:149
},2:{
x:119,y:367,w:198,h:462
},3:{
x:40,y:160,w:103,h:270
}
},6:{
"0":{
l:3,t:60,c:6
},1:{
x:279,y:133,w:377,h:168
},2:{
x:81,y:375,w:147,h:423
},3:{
x:188,y:237,w:284,h:305
}
},7:{
"0":{
l:3,t:60,c:6
},1:{
x:161,y:192,w:218,h:222
},2:{
x:379,y:158,w:477,h:228
},3:{
x:224,y:382,w:289,h:416
}
},8:{
"0":{
l:3,t:60,c:6
},1:{
x:170,y:81,w:261,h:193
},2:{
x:399,y:326,w:444,h:362
},3:{
x:111,y:399,w:174,h:453
}
},9:{
"0":{
l:3,t:60,c:6
},1:{
x:13,y:118,w:65,
h:148
},2:{
x:169,y:331,w:199,h:401
},3:{
x:409,y:369,w:439,h:411
}
},10:{
"0":{
l:3,t:60,c:6
},1:{
x:433,y:143,w:450,h:155
},2:{
x:151,y:183,w:166,h:202
},3:{
x:12,y:246,w:61,h:263
}
},11:{
"0":{
l:3,t:60,c:6
},1:{
x:145,y:183,w:201,h:226
},2:{
x:326,y:207,w:342,h:228
},3:{
x:151,y:424,w:180,h:458
}
},12:{
"0":{
l:3,t:60,c:6
},1:{
x:384,y:92,w:429,h:132
},2:{
x:97,y:416,w:136,h:454
},3:{
x:248,y:223,w:285,h:257
}
},13:{
"0":{
l:3,t:60,c:6
},1:{
x:275,y:265,w:301,h:292
},2:{
x:62,y:417,w:122,h:446
},3:{
x:383,y:65,w:477,h:88
}
},14:{
"0":{
l:3,
t:60,c:6
},1:{
x:239,y:68,w:295,h:193
},2:{
x:44,y:336,w:86,h:393
},3:{
x:395,y:229,w:427,h:263
}
},15:{
"0":{
l:3,t:60,c:6
},1:{
x:278,y:445,w:329,h:472
},2:{
x:36,y:362,w:74,h:438
},3:{
x:158,y:120,w:319,h:162
}
},16:{
"0":{
l:3,t:60,c:6
},1:{
x:7,y:216,w:43,h:265
},2:{
x:236,y:423,w:314,h:464
},3:{
x:278,y:66,w:312,h:166
}
},17:{
"0":{
l:3,t:60,c:6
},1:{
x:235,y:66,w:274,h:138
},2:{
x:186,y:426,w:229,h:448
},3:{
x:411,y:105,w:476,h:166
}
},18:{
"0":{
l:3,t:60,c:6
},1:{
x:208,y:220,w:256,h:272
},2:{
x:417,y:337,w:476,h:378
},3:{
x:137,y:362,
w:212,h:467
}
},19:{
"0":{
l:3,t:60,c:6
},1:{
x:214,y:246,w:269,h:287
},2:{
x:373,y:87,w:435,h:135
},3:{
x:229,y:431,w:279,h:471
}
},20:{
"0":{
l:3,t:60,c:6
},1:{
x:316,y:355,w:369,h:429
},2:{
x:214,y:130,w:264,h:248
},3:{
x:76,y:381,w:191,h:462
}
},21:{
"0":{
l:3,t:60,c:6
},1:{
x:261,y:202,w:306,h:248
},2:{
x:408,y:136,w:477,h:232
},3:{
x:161,y:269,w:211,h:346
}
},22:{
"0":{
l:3,t:60,c:6
},1:{
x:5,y:360,w:42,h:415
},2:{
x:257,y:292,w:306,h:345
},3:{
x:293,y:159,w:363,h:204
}
},23:{
"0":{
l:3,t:60,c:6
},1:{
x:322,y:153,w:403,h:219
},2:{
x:93,y:66,
w:202,h:187
},3:{
x:14,y:377,w:110,h:443
}
},24:{
"0":{
l:3,t:60,c:6
},1:{
x:384,y:67,w:478,h:171
},2:{
x:3,y:68,w:126,h:166
},3:{
x:93,y:224,w:200,h:330
}
},25:{
"0":{
l:3,t:60,c:6
},1:{
x:124,y:228,w:211,h:268
},2:{
x:354,y:138,w:429,h:178
},3:{
x:397,y:308,w:460,h:345
}
},26:{
"0":{
l:3,t:60,c:6
},1:{
x:422,y:248,w:475,h:287
},2:{
x:25,y:72,w:70,h:107
},3:{
x:236,y:365,w:283,h:403
}
},27:{
"0":{
l:3,t:60,c:6
},1:{
x:217,y:234,w:282,h:261
},2:{
x:131,y:412,w:187,h:449
},3:{
x:6,y:151,w:63,h:179
}
},28:{
"0":{
l:3,t:60,c:6
},1:{
x:309,y:228,w:351,
h:257
},2:{
x:36,y:170,w:96,h:207
},3:{
x:376,y:384,w:420,h:408
}
}
};
this.time=this.data[ig.game.levelNow][0].t;
ig.game.nclick=this.data[ig.game.levelNow][0].c;
this.number=ig.game.spawnEntity(EntityText,485,525,{
name:"trackText",text:this.curTrack.toString()+" / "+this.data[ig.game.levelNow][0].l.toString(),fontColor:"#FFFFFF",fontStyle:"LuckiestGuy",fontSize:46,textAlign:"center",zIndex:40
});
this.countdown=ig.game.spawnEntity(EntityText,90,515,{
name:"countdown",text:this.time.toString(),fontColor:"#FFFFFF",
fontStyle:"LuckiestGuy",fontSize:36,textAlign:"left",zIndex:40
});
this.score=ig.game.spawnEntity(EntityText,385,40,{
name:"trackText",text:"SCORE   : ",fontColor:"#FFFFFF",fontStyle:"LuckiestGuy",fontSize:30,textAlign:"left",zIndex:40
});
this.score2=ig.game.spawnEntity(EntityText,580,40,{
name:"trackText2",text:this.vscore.toString(),fontColor:"#FFFFFF",fontStyle:"LuckiestGuy",fontSize:30,textAlign:"right",zIndex:40
});
this.txtlevel=ig.game.spawnEntity(EntityText,39,37,{
name:"countdown",text:ig.game.nclick.toString(),
fontColor:"#FFFFFF",fontStyle:"LuckiestGuy",fontSize:24,textAlign:"center",zIndex:40
})
},update:function(){
this.parent();
this.number.text=this.curTrack.toString()+" / "+this.data[ig.game.levelNow][0].l.toString();
this.txtlevel.text=ig.game.nclick.toString();
if(100!=this.leftClick&&null!=this.leftClick&&!this.inArray(this.leftClick,this.marked)){
var b=this.data[ig.game.levelNow][this.leftClick].x,c=this.data[ig.game.levelNow][this.leftClick].y,d=this.data[ig.game.levelNow][this.leftClick].w,e=this.data[ig.game.levelNow][this.leftClick].h,
b=b+Math.floor((d-b)/2),c=c+Math.floor((e-c)/2);
ig.game.io.getClickPos();
ig.game.spawnEntity(EntityMarkerRed,b-50,c-50,{
name:"markL",zIndex:this.zIndex+2
});
ig.game.spawnEntity(EntityMarkerRed,b-50+480,c-50,{
name:"markR",zIndex:this.zIndex+2
});
this.plusone=ig.game.spawnEntity(EntityPlusOne,b,c,{
name:"plusone",zIndex:this.zIndex+1
});
this.boom=ig.game.spawnEntity(EntityBoom,b,c,{
name:"boom",zIndex:this.zIndex+1
});
this.marked.push(this.leftClick);
this.addscore();
this.leftClick=null;
ig.soundHandler.sfxPlayer.play("match2")
}200!=
this.rightClick&&null!=this.rightClick&&!this.inArray(this.rightClick,this.marked)&&(b=this.data[ig.game.levelNow][this.rightClick].x,c=this.data[ig.game.levelNow][this.rightClick].y,d=this.data[ig.game.levelNow][this.rightClick].w,e=this.data[ig.game.levelNow][this.rightClick].h,b+=Math.floor((d-b)/2),c+=Math.floor((e-c)/2),ig.game.io.getClickPos(),ig.game.spawnEntity(EntityMarkerRed,b-50,c-50,{
name:"markL",zIndex:this.zIndex+2
}),ig.game.spawnEntity(EntityMarkerRed,b-50+480,c-50,{
name:"markR",zIndex:this.zIndex+
2
}),this.plusone=ig.game.spawnEntity(EntityPlusOne,b+480,c,{
name:"plusone",zIndex:this.zIndex+1
}),this.boom=ig.game.spawnEntity(EntityBoom,b+480,c,{
name:"boom",zIndex:this.zIndex+1
}),this.marked.push(this.rightClick),this.addscore(),this.rightClick=null,ig.soundHandler.sfxPlayer.play("match2"));
c=ig.game.getEntityByName("timeshake");
this.marked.length==this.data[ig.game.levelNow][0].l&&this.winStatus&&(this.popwinStatus&&""==ig.game.popupOpen)&&(this.nclickstatus=!1,"popwin"==ig.game.popupOpen,c.currentAnim=
c.anims.idle,setTimeout(function(){
this.popwin=ig.game.spawnEntity(EntityPopupWin,232,-450,{
name:"popwin",zIndex:50
})
},500),this.popwinStatus=this.winStatus=!1);
this.marked.length!=this.data[ig.game.levelNow][0].l&&0==ig.game.nclick&&(this.nclickstatus&&""==ig.game.popupOpen)&&(c.currentAnim=c.anims.idle,this.poptimeup=ig.game.spawnEntity(EntityPopupTimeup,232,-450,{
name:"poptimeup",zIndex:50,text:_STRINGS.Game.Maxclick
}),this.nclickstatus=!1,this.time=0);
this.tmpLoop!=this.currentAnim.loopCount&&
0<this.time&&(this.winStatus&&""==ig.game.popupOpen)&&(this.time-=1,this.tmpLoop=this.currentAnim.loopCount,this.countdown.text=this.time.toString(),0==this.time&&""==ig.game.popupOpen&&(c.currentAnim=c.anims.idle,this.poptimeup=ig.game.spawnEntity(EntityPopupTimeup,232,-450,{
name:"poptimeup",zIndex:50,text:_STRINGS.Game.Timeup
})),20==this.time||10==this.time||5==this.time||1==this.time||this.shakeStatus?(c.currentAnim=c.anims.shake,this.shakeStatus=!1,ig.soundHandler.sfxPlayer.play("bell1")):c.currentAnim=
c.anims.idle)
},addscore:function(){
var b=this.time*(ig.game.nclick+1)/4,b=Math.floor(b/5);
for(i=1;
i<=10*b;
i++)setTimeout(function(){
try{
var b=ig.game.getEntityByName("GameData");
b.vscore+=5;
b.score2.text=b.vscore.toString()
}catch(d){

}
},6*i);
this.marked.length==this.data[ig.game.levelNow][0].l&&(this.counterStatus=!1,setTimeout(function(){
ig.game.getEntityByName("GameData").popwinStatus=!0
},60*b))
},inArray:function(b,c){
for(var d=c.length,e=0;
e<d;
e++)if(c[e]==b)return!0;
return!1
}
})
});
ig.baked=!0;

ig.module("game.entities.gameplay.marker-red").requires("impact.entity").defines(function(){
EntityMarkerRed=ig.Entity.extend({
size:{
x:100,y:100
},type:ig.Entity.TYPE.B,animSheet:new ig.AnimationSheet("media/graphics/gameui/greencircle.png",100,100),init:function(b,c,d){
this.parent(b,c,d);
this.addAnim("idle",1,[0]);
this.currentAnim=this.anims.idle
},clicked:function(){

},bigAgain:function(){

},endUp:function(){

},released:function(){

},update:function(){
this.parent()
},draw:function(){
this.parent()
}
})
});

ig.baked=!0;

ig.module("game.entities.gameplay.plus-one").requires("impact.entity").defines(function(){
EntityPlusOne=ig.Entity.extend({
size:{
x:90,y:84
},animSheet:new ig.AnimationSheet("media/graphics/gameui/heart.png",90,84),type:ig.Entity.TYPE.B,gobig:!0,init:function(b,c,d){
this.parent(b,c,d);
this.addAnim("idle",1,[0]);
this.currentAnim=this.anims.idle;
this.posChange();
this.ukuran=0.5
},update:function(){
this.parent();
this.ukuran=this.gobig?this.ukuran+0.05:this.ukuran-0.05;
this.setScale(this.ukuran,this.ukuran);

1.5<=this.ukuran&&(this.gobig=!1)
},draw:function(){
this.parent()
},posChange:function(){
this.tween({
pos:{
x:485,y:525
}
},0.8,{
easing:ig.Tween.Easing.Sinusoidal.EaseIn,onComplete:function(){
this.endTween()
}.bind(this)
}).start()
},endTween:function(){
ig.game.getEntityByName("GameData").curTrack+=1;
this.kill()
}
})
});
ig.baked=!0;

ig.module("game.entities.gameplay.marker-x").requires("impact.entity").defines(function(){
EntityMarkerX=ig.Entity.extend({
size:{
x:69,y:69
},type:ig.Entity.TYPE.B,animSheet:new ig.AnimationSheet("media/graphics/gameui/redcross.png",69,69),init:function(b,c,d){
this.parent(b,c,d);
this.addAnim("idle",1,[0]);
this.currentAnim=this.anims.idle
},clicked:function(){

},bigAgain:function(){

},endUp:function(){

},released:function(){

},update:function(){
this.parent();
this.currentAnim.alpha-=0.015;
0.2>=this.currentAnim.alpha&&
this.kill()
},draw:function(){
this.parent()
}
})
});
ig.baked=!0;

ig.module("game.entities.gameplay.popup-timeup").requires("impact.entity").defines(function(){
EntityPopupTimeup=ig.Entity.extend({
size:{
x:496,y:432
},animSheet:new ig.AnimationSheet("media/graphics/gameui/pop_base.png",496,432),timeicon:new ig.Image("media/graphics/gameui/icon_time_popup.png"),Offset:0,endmove:!1,action:null,init:function(b,c,d){
this.parent(b,c,d);
this.addAnim("idle",1,[0]);
this.currentAnim=this.anims.idle;
this.darkbg=ig.game.spawnEntity(EntityDarkBg,0,0,{
name:"darkbg",zIndex:this.zIndex-
1
});
this.title=ig.game.spawnEntity(EntityText,this.pos.x+270,this.pos.y+70,{
name:"title",text:"GAME OVER",fontColor:"#A91323",fontStyle:"LuckiestGuy",fontSize:60,textAlign:"center",zIndex:this.zIndex+2
});
this.txt=ig.game.spawnEntity(EntityText,this.pos.x+270,this.pos.y+210,{
name:"title",text:d.text,fontColor:"#FFFFFF",fontStyle:"LuckiestGuy",fontSize:40,textAlign:"center",zIndex:this.zIndex+2,textSpace:45
});
this.btmenu=ig.game.spawnEntity(EntityGameplayBtMenu,this.pos.x+10,this.pos.y+this.size.y-
110,{
name:"btmenu",zIndex:this.zIndex+3
});
this.btcontinue=ig.game.spawnEntity(EntityGameplayBtContinue,this.pos.x+220,this.pos.y+this.size.y-110,{
name:"btcontinuetimeup",zIndex:this.zIndex+3
});
this.posChange()
},update:function(){
this.parent();
this.endmove||(this.title.pos.x=this.pos.x+270,this.title.pos.y=this.pos.y+70,this.txt.pos.x=this.pos.x+250,this.txt.pos.y=this.pos.y+220,this.btmenu.pos.x=this.pos.x+10,this.btmenu.pos.y=this.pos.y+this.size.y-110,this.btcontinue.pos.x=this.pos.x+220,this.btcontinue.pos.y=
this.pos.y+this.size.y-110)
},draw:function(){
this.parent();
this.timeicon.draw(this.pos.x-20,this.pos.y-30)
},posChange:function(){
ig.game.popupOpen="poptimesup";
this.tween({
pos:{
x:232,y:60
}
},0.4,{
easing:ig.Tween.Easing.Quadratic.EaseOut,onComplete:function(){
this.endTween()
}.bind(this)
}).start();
ig.game.sortEntitiesDeferred();
ig.soundHandler.bgmPlayer.setVolume(0);
ig.soundHandler.sfxPlayer.play("fail4");
setTimeout(function(){
var b=ig.game.storage.get("bgmLevel2");
ig.soundHandler.bgmPlayer.setVolume(b)
},
2E3)
},close:function(){
this.endmove=!1;
ig.game.popupOpen="";
this.tween({
pos:{
x:232,y:580
}
},0.4,{
easing:ig.Tween.Easing.Quadratic.EaseOut,onComplete:function(){
this.endTween()
}.bind(this)
}).start()
},endTween:function(){
this.endmove=!0;
"menu"==this.action?ig.game.loadLevel(LevelMenu):"continue"==this.action&&ig.game.loadLevel(LevelGamePlay);
this.action=null
}
})
});
ig.baked=!0;

ig.module("game.entities.gameplay.background-dark").requires("impact.entity").defines(function(){
EntityDarkBg=ig.Entity.extend({
size:{
x:960,y:540
},animSheet:new ig.AnimationSheet("media/graphics/gameui/darkbg.png",960,540),Offset:0,init:function(b,c,d){
this.parent(b,c,d);
this.addAnim("idle",1,[0]);
this.currentAnim=this.anims.idle
},draw:function(){
this.parent()
}
})
});
ig.baked=!0;

ig.module("game.entities.gameplay.popup-win").requires("impact.entity").defines(function(){
EntityPopupWin=ig.Entity.extend({
size:{
x:496,y:432
},animSheet:new ig.AnimationSheet("media/graphics/gameui/pop_base.png",496,432),timeicon:new ig.Image("media/graphics/gameui/icon_time_popup.png"),Offset:0,endmove:!1,action:null,init:function(b,c,d){
this.parent(b,c,d);
this.addAnim("idle",1,[0]);
this.currentAnim=this.anims.idle;
b=ig.game.getEntityByName("GameData");
this.darkbg=ig.game.spawnEntity(EntityDarkBg,
0,0,{
name:"darkbg",zIndex:this.zIndex-1
});
this.title=ig.game.spawnEntity(EntityText,this.pos.x+270,this.pos.y+70,{
name:"title",text:"EXCELLENT!",fontColor:"#D58321",fontStyle:"LuckiestGuy",fontSize:60,textAlign:"center",zIndex:this.zIndex+2
});
this.txt=ig.game.spawnEntity(EntityText,this.pos.x+250,this.pos.y+160,{
name:"title",text:"TIME : "+(b.data[ig.game.levelNow][0].t-b.time).toString(),fontColor:"#FFFFFF",fontStyle:"LuckiestGuy",fontSize:40,textAlign:"center",zIndex:this.zIndex+2
});
this.besttime=
ig.game.storage.get("bestTime2"+ig.game.levelNow);
this.txt2=ig.game.spawnEntity(EntityText,this.pos.x+250,this.pos.y+210,{
name:"title",text:"BEST TIME : "+(0==this.besttime?"-":this.besttime.toString()),fontColor:"#FFFFFF",fontStyle:"LuckiestGuy",fontSize:40,textAlign:"center",zIndex:this.zIndex+2
});
this.txt3=ig.game.spawnEntity(EntityText,this.pos.x+250,this.pos.y+260,{
name:"title",text:"SCORE : "+b.vscore.toString(),fontColor:"#FFFFFF",fontStyle:"LuckiestGuy",fontSize:40,textAlign:"center",zIndex:this.zIndex+
2
});
this.btcontinue=ig.game.spawnEntity(EntityGameplayBtContinue,this.pos.x+119,this.pos.y+this.size.y-110,{
name:"btcontinuewin",zIndex:this.zIndex+3
});
this.posChange()
},update:function(){
this.parent();
this.endmove||(this.title.pos.x=this.pos.x+270,this.title.pos.y=this.pos.y+70,this.txt.pos.x=this.pos.x+250,this.txt.pos.y=this.pos.y+160,this.txt2.pos.x=this.pos.x+250,this.txt2.pos.y=this.pos.y+210,this.txt3.pos.x=this.pos.x+250,this.txt3.pos.y=this.pos.y+260,this.btcontinue.pos.x=this.pos.x+119,
this.btcontinue.pos.y=this.pos.y+this.size.y-110)
},draw:function(){
this.parent();
this.timeicon.draw(this.pos.x-20,this.pos.y-30)
},posChange:function(){
ig.game.popupOpen="poptimesup";
this.tween({
pos:{
x:232,y:60
}
},0.4,{
easing:ig.Tween.Easing.Quadratic.EaseOut,onComplete:function(){
this.endTween()
}.bind(this)
}).start();
ig.game.sortEntitiesDeferred();
ig.soundHandler.bgmPlayer.setVolume(0);
ig.soundHandler.sfxPlayer.play("win1");
setTimeout(function(){
var b=ig.game.storage.get("bgmLevel2");
ig.soundHandler.bgmPlayer.setVolume(b)
},
2400)
},close:function(){
this.endmove=!1;
ig.game.popupOpen="";
this.tween({
pos:{
x:232,y:580
}
},0.4,{
easing:ig.Tween.Easing.Quadratic.EaseOut,onComplete:function(){
this.endTween()
}.bind(this)
}).start()
},endTween:function(){
this.endmove=!0;
"continue"==this.action&&ig.game.loadLevel(LevelGamePlay);
this.action=null
}
})
});
ig.baked=!0;

ig.module("game.entities.gameplay.level-bar").requires("impact.entity").defines(function(){
EntityLevelBar=ig.Entity.extend({
size:{
x:10,y:10
},type:ig.Entity.TYPE.B,animSheet:new ig.AnimationSheet("media/graphics/misc/invisible.png",10,10),init:function(b,c,d){
this.parent(b,c,d);
this.addAnim("idle",1,[0,1]);
this.currentAnim=this.anims.idle;
this.barlevel=new ig.Image("media/graphics/gameui/bar_level.png");
this.bglevel=new ig.Image("media/graphics/gameui/level_base.png");
this.cons=1
},ready:function(){
ig.game.getEntityByName("GameData");

this.cons=1/ig.game.nclick
},draw:function(){
this.parent();
var b=ig.game.nclick*this.cons,b=b.toFixed(4);
this.barlevel.draw(45,8,205*(1-b),1,205*b,40);
this.bglevel.draw(12,1)
}
})
});
ig.baked=!0;

ig.module("game.entities.gameplay.time-shake").requires("impact.entity").defines(function(){
EntityTimeShake=ig.Entity.extend({
size:{
x:74,y:93
},type:ig.Entity.TYPE.B,name:"timeshake",animSheet:new ig.AnimationSheet("media/graphics/gameui/weker.png",74,93),init:function(b,c,d){
this.parent(b,c,d);
this.addAnim("idle",1,[0]);
this.addAnim("shake",0.02,[1,0,2,0]);
this.currentAnim=this.anims.idle
},draw:function(){
this.parent()
}
})
});
ig.baked=!0;

ig.module("game.entities.explode.boom").requires("impact.entity").defines(function(){
EntityBoom=ig.Entity.extend({
size:{
x:10,y:10
},type:ig.Entity.TYPE.B,init:function(b,c,d){
this.parent(b,c,d);
this.createstar()
},createstar:function(){
this.direction={
1:{
x:10,y:10
},2:{
x:20,y:20
},3:{
x:30,y:30
},4:{
x:40,y:40
},5:{
x:50,y:50
},6:{
x:60,y:60
},7:{
x:70,y:70
},8:{
x:80,y:80
},9:{
x:90,y:90
},10:{
x:100,y:100
},11:{
x:-10,y:-10
},12:{
x:-20,y:-20
},13:{
x:-30,y:-30
},14:{
x:-40,y:-40
},15:{
x:-50,y:-50
},16:{
x:-60,y:-60
},17:{
x:-70,
y:-70
},18:{
x:-80,y:-80
},19:{
x:-90,y:-90
},20:{
x:-100,y:-100
}
};
this.scaling={
1:{
s:0.1
},2:{
s:0.2
},3:{
s:0.3
},4:{
s:0.4
},5:{
s:0.5
},6:{
s:0.6
}
};
this.tweentime={
1:{
s:0.4
},2:{
s:0.5
},3:{
s:0.6
},4:{
s:0.7
},5:{
s:0.8
},6:{
s:0.9
},7:{
s:1
}
};
for(i=1;
30>=i;
i++){
var b=Math.floor(20*Math.random()+1),c=Math.floor(20*Math.random()+1),d=Math.floor(6*Math.random()+1),e=Math.floor(7*Math.random()+1);
ig.game.spawnEntity(EntityStar,this.pos.x-50,this.pos.y-50,{
name:"star",zIndex:this.zIndex+2,twen:{
x:this.pos.x+this.direction[b].x,
y:this.pos.y+this.direction[c].y
},scaling:this.scaling[d].s,tweentime:this.tweentime[e].s
})
}
},update:function(){
this.parent()
},draw:function(){
this.parent()
}
})
});
ig.baked=!0;

ig.module("game.entities.explode.star").requires("impact.entity").defines(function(){
EntityStar=ig.Entity.extend({
size:{
x:100,y:96
},animSheet:new ig.AnimationSheet("media/graphics/gameui/star.png",100,96),type:ig.Entity.TYPE.B,gobig:!0,init:function(b,c,d){
this.parent(b,c,d);
this.addAnim("idle",1,[0]);
this.currentAnim=this.anims.idle;
this.setScale(d.scaling,d.scaling);
this.tx=d.twen.x;
this.ty=d.twen.y;
this.twt=d.tweentime;
this.posChange()
},update:function(){
this.parent()
},draw:function(){
this.parent()
},
posChange:function(){
this.tween({
pos:{
x:this.tx,y:this.ty
}
},this.twt,{
easing:ig.Tween.Easing.Sinusoidal.EaseIn,onComplete:function(){
this.endTween()
}.bind(this)
}).start()
},endTween:function(){
this.kill()
}
})
});
ig.baked=!0;

ig.module("game.entities.readygo.background").requires("impact.entity").defines(function(){
EntityReadyBg=ig.Entity.extend({
size:{
x:960,y:176
},type:ig.Entity.TYPE.B,name:"readybg",animSheet:new ig.AnimationSheet("media/graphics/gameui/bgready.png",960,176),init:function(b,c,d){
this.parent(b,c,d);
this.addAnim("idle",1,[0]);
this.currentAnim=this.anims.idle;
this.setScale(1,0.05)
},ready:function(){
this.posChange()
},draw:function(){
this.parent()
},update:function(){
this.parent()
},posChange:function(){
ig.game.popupOpen=
"readygo";
this.tween({
pos:{
x:0,y:268
}
},0.2,{
easing:ig.Tween.Easing.Quadratic.EaseOut,onComplete:function(){
this.endTween()
}.bind(this)
}).start()
},close:function(){
for(i=1;
19>=i;
i++){
var b=0.05*(20-i);
setTimeout(function(){
ig.game.getEntityByName("readybg").setScale(1,b)
},10*i)
}setTimeout(function(){
var b=ig.game.getEntityByName("readybg");
b.tween({
pos:{
x:-960,y:268
}
},0.2,{
easing:ig.Tween.Easing.Quadratic.EaseOut,onComplete:function(){
b.endTween2()
}.bind(b)
}).start()
},200)
},endTween:function(){
for(i=
1;
19>=i;
i++){
var b=0.05*i+0.05;
setTimeout(function(){
ig.game.getEntityByName("readybg").setScale(1,b)
},10*i)
}ig.game.spawnEntity(EntityReady,960,230,{
name:"ready",zIndex:this.zIndex+2
})
},endTween2:function(){
ig.game.popupOpen="";
this.kill()
}
})
});
ig.baked=!0;

ig.module("game.entities.readygo.ready").requires("impact.entity").defines(function(){
EntityReady=ig.Entity.extend({
size:{
x:264,y:78
},type:ig.Entity.TYPE.B,name:"ready",animSheet:new ig.AnimationSheet("media/graphics/gameui/ready.png",264,78),init:function(b,c,d){
this.parent(b,c,d);
this.addAnim("idle",1,[0]);
this.currentAnim=this.anims.idle;
this.posChange()
},draw:function(){
this.parent()
},update:function(){
this.parent()
},posChange:function(){
ig.game.popupOpen="ready";
this.tween({
pos:{
x:350,y:230
}
},
0.5,{
easing:ig.Tween.Easing.Exponential.EaseInOut,onComplete:function(){
this.endTween()
}.bind(this)
}).start()
},close:function(){
this.tween({
pos:{
x:-270,y:230
}
},0.5,{
easing:ig.Tween.Easing.Exponential.EaseInOut,onComplete:function(){
this.endTween2()
}.bind(this)
}).start()
},endTween:function(){
setTimeout(function(){
ig.game.getEntityByName("ready").close()
},300)
},endTween2:function(){
ig.game.spawnEntity(EntityGo,960,230,{
name:"go",zIndex:this.zIndex+2
});
this.kill()
}
})
});
ig.baked=!0;

ig.module("game.entities.readygo.go").requires("impact.entity").defines(function(){
EntityGo=ig.Entity.extend({
size:{
x:127,y:79
},type:ig.Entity.TYPE.B,name:"go",animSheet:new ig.AnimationSheet("media/graphics/gameui/go.png",127,79),init:function(b,c,d){
this.parent(b,c,d);
this.addAnim("idle",1,[0]);
this.currentAnim=this.anims.idle;
this.posChange()
},draw:function(){
this.parent()
},update:function(){
this.parent()
},posChange:function(){
ig.game.popupOpen="ready";
this.tween({
pos:{
x:430,y:230
}
},0.5,{
easing:ig.Tween.Easing.Exponential.EaseInOut,
onComplete:function(){
this.endTween()
}.bind(this)
}).start()
},close:function(){
this.tween({
pos:{
x:-130,y:230
}
},0.5,{
easing:ig.Tween.Easing.Exponential.EaseInOut,onComplete:function(){
this.endTween2()
}.bind(this)
}).start()
},endTween:function(){
setTimeout(function(){
ig.game.getEntityByName("go").close()
},300)
},endTween2:function(){
ig.game.getEntityByName("readybg").close();
this.kill()
}
})
});
ig.baked=!0;

ig.module("game.entities.gameplay.first-hint").requires("impact.entity").defines(function(){
EntityFirstHint=ig.Entity.extend({
size:{
x:10,y:10
},type:ig.Entity.TYPE.B,background:new ig.Image("media/graphics/gameui/popupbg.png"),Offset:0,name:"firstHint2",init:function(b,c,d){
this.parent(b,c,d);
this.hint=ig.game.spawnEntity(EntityText,this.pos.x+151,this.pos.y+30,{
name:"info",text:_STRINGS.Game.FirstHint,fontColor:"#FFFFFF",fontStyle:"LuckiestGuy",fontSize:20,textAlign:"center",textBorder:"#555555",
zIndex:40
});
this.posChange()
},draw:function(){
this.parent();
this.background.draw(this.pos.x,this.pos.y)
},update:function(){
this.parent();
this.hint.pos.x=this.pos.x+151;
this.hint.pos.y=this.pos.y+30
},posChange:function(){
ig.game.popupOpen="hint";
this.tween({
pos:{
x:10,y:360
}
},0.4,{
easing:ig.Tween.Easing.Quadratic.EaseOut,onComplete:function(){
this.endTween()
}.bind(this)
}).start()
},close:function(){

},endTween:function(){
setTimeout(function(){
var b=ig.game.getEntityByName("firstHint2");
b.tween({
pos:{
x:-310,
y:360
}
},0.2,{
easing:ig.Tween.Easing.Quadratic.EaseOut,onComplete:function(){
b.endTween2()
}.bind(b)
}).start()
},3E3)
},endTween2:function(){
ig.game.popupOpen="";
this.kill()
}
})
});
ig.baked=!0;

ig.module("game.levels.gameplay").requires("game.entities.pointer","game.entities.text","game.entities.gameplay.background","game.entities.gameplay.image-level","game.entities.gameplay.front-layer","game.entities.gameplay.button-pause","game.entities.gameplay.button-search","game.entities.gameplay.image-l","game.entities.gameplay.image-r","game.entities.gameplay.marker","game.entities.gameplay.game-data","game.entities.gameplay.marker-red","game.entities.gameplay.plus-one","game.entities.gameplay.marker-x",
"game.entities.gameplay.popup-timeup","game.entities.gameplay.background-dark","game.entities.gameplay.button-menu","game.entities.gameplay.button-continue","game.entities.gameplay.popup-win","game.entities.gameplay.level-bar","game.entities.gameplay.time-shake","game.entities.pause.popup-pause","game.entities.pause.background","game.entities.pause.button-control","game.entities.explode.boom","game.entities.explode.star","game.entities.readygo.background","game.entities.readygo.ready","game.entities.readygo.go",
"game.entities.gameplay.first-hint").defines(function(){
LevelGamePlay={
entities:[{
type:"EntityPointer",x:0,y:0,settings:{
zIndex:1E3
}
},{
type:"EntityPlayBg",x:0,y:0,settings:{
zIndex:1
}
},{
type:"EntityImgLevel",x:0,y:0,settings:{
zIndex:2
}
},{
type:"EntityImageL",x:0,y:65,settings:{
zIndex:5
}
},{
type:"EntityImageR",x:500,y:65,settings:{
zIndex:5
}
},{
type:"EntityFrontLayer",x:0,y:0,settings:{
zIndex:4
}
},{
type:"EntityGameplayBtPause",x:895,y:1,settings:{
zIndex:10
}
},{
type:"EntityGameplayBtSearch",x:820,y:450,settings:{
zIndex:5
}
},
{
type:"EntityLevelBar",x:42,y:10,settings:{
zIndex:5
}
},{
type:"EntityTimeShake",x:10,y:440,settings:{
zIndex:5
}
},{
type:"EntityGameData",x:0,y:0,settings:{
zIndex:6
}
},{
type:"EntityReadyBg",x:-960,y:180,settings:{
zIndex:5
}
}],layer:[]
}
});
ig.baked=!0;

ig.module("game.entities.buttons.button-sound").requires("game.entities.buttons.button").defines(function(){
EntityButtonSound=EntityButton.extend({
type:ig.Entity.TYPE.A,gravityFactor:0,logo:new ig.AnimationSheet("branding/logo.png",_SETTINGS.Branding.Logo.Width,_SETTINGS.Branding.Logo.Height),zIndex:10001,size:{
x:50,y:50
},mutetest:!1,name:"soundtest",init:function(b,c,d){
this.parent(b,c,d)
},draw:function(){
this.parent();
ig.system.context.fillRect(this.pos.x,this.pos.y,50,50)
},clicked:function(){
console.log("pressed");

this.mutetest?(console.log("unmute"),ig.soundHandler.unmuteAll(!0),this.mutetest=!1):(console.log("mute"),ig.soundHandler.muteAll(!0),this.mutetest=!0)
},clicking:function(){

},released:function(){

}
})
});
ig.baked=!0;

ig.module("game.levels.test-desktop").requires("impact.image","game.entities.branding-logo-placeholder","game.entities.buttons.button-more-games","game.entities.pointer","game.entities.buttons.button-sound").defines(function(){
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
},{
type:"EntityButtonSound",
x:192,y:284
}],layer:[{
name:"background",width:40,height:30,linkWithCollision:!1,visible:1,tilesetName:"media/graphics/backgrounds/desktop/background.jpg",repeat:!1,preRender:!0,distance:"1",tilesize:16,foreground:!1,data:[[1,2,3,4,5,6,7,8,9,10,11,12,13,14,15,16,17,18,19,20,21,22,23,24,25,26,27,28,29,30,31,32,33,34,35,36,37,38,39,40],[41,42,43,44,45,46,47,48,49,50,51,52,53,54,55,56,57,58,59,60,61,62,63,64,65,66,67,68,69,70,71,72,73,74,75,76,77,78,79,80],[81,82,83,84,85,86,87,88,89,90,91,92,93,94,95,
96,97,98,99,100,101,102,103,104,105,106,107,108,109,110,111,112,113,114,115,116,117,118,119,120],[121,122,123,124,125,126,127,128,129,130,131,132,133,134,135,136,137,138,139,140,141,142,143,144,145,146,147,148,149,150,151,152,153,154,155,156,157,158,159,160],[161,162,163,164,165,166,167,168,169,170,171,172,173,174,175,176,177,178,179,180,181,182,183,184,185,186,187,188,189,190,191,192,193,194,195,196,197,198,199,200],[201,202,203,204,205,206,207,208,209,210,211,212,213,214,215,216,217,218,219,220,
221,222,223,224,225,226,227,228,229,230,231,232,233,234,235,236,237,238,239,240],[241,242,243,244,245,246,247,248,249,250,251,252,253,254,255,256,257,258,259,260,261,262,263,264,265,266,267,268,269,270,271,272,273,274,275,276,277,278,279,280],[281,282,283,284,285,286,287,288,289,290,291,292,293,294,295,296,297,298,299,300,301,302,303,304,305,306,307,308,309,310,311,312,313,314,315,316,317,318,319,320],[321,322,323,324,325,326,327,328,329,330,331,332,333,334,335,336,337,338,339,340,341,342,343,344,
345,346,347,348,349,350,351,352,353,354,355,356,357,358,359,360],[361,362,363,364,365,366,367,368,369,370,371,372,373,374,375,376,377,378,379,380,381,382,383,384,385,386,387,388,389,390,391,392,393,394,395,396,397,398,399,400],[401,402,403,404,405,406,407,408,409,410,411,412,413,414,415,416,417,418,419,420,421,422,423,424,425,426,427,428,429,430,431,432,433,434,435,436,437,438,439,440],[441,442,443,444,445,446,447,448,449,450,451,452,453,454,455,456,457,458,459,460,461,462,463,464,465,466,467,468,
469,470,471,472,473,474,475,476,477,478,479,480],[481,482,483,484,485,486,487,488,489,490,491,492,493,494,495,496,497,498,499,500,501,502,503,504,505,506,507,508,509,510,511,512,513,514,515,516,517,518,519,520],[521,522,523,524,525,526,527,528,529,530,531,532,533,534,535,536,537,538,539,540,541,542,543,544,545,546,547,548,549,550,551,552,553,554,555,556,557,558,559,560],[561,562,563,564,565,566,567,568,569,570,571,572,573,574,575,576,577,578,579,580,581,582,583,584,585,586,587,588,589,590,591,592,
593,594,595,596,597,598,599,600],[601,602,603,604,605,606,607,608,609,610,611,612,613,614,615,616,617,618,619,620,621,622,623,624,625,626,627,628,629,630,631,632,633,634,635,636,637,638,639,640],[641,642,643,644,645,646,647,648,649,650,651,652,653,654,655,656,657,658,659,660,661,662,663,664,665,666,667,668,669,670,671,672,673,674,675,676,677,678,679,680],[681,682,683,684,685,686,687,688,689,690,691,692,693,694,695,696,697,698,699,700,701,702,703,704,705,706,707,708,709,710,711,712,713,714,715,716,
717,718,719,720],[721,722,723,724,725,726,727,728,729,730,731,732,733,734,735,736,737,738,739,740,741,742,743,744,745,746,747,748,749,750,751,752,753,754,755,756,757,758,759,760],[761,762,763,764,765,766,767,768,769,770,771,772,773,774,775,776,777,778,779,780,781,782,783,784,785,786,787,788,789,790,791,792,793,794,795,796,797,798,799,800],[801,802,803,804,805,806,807,808,809,810,811,812,813,814,815,816,817,818,819,820,821,822,823,824,825,826,827,828,829,830,831,832,833,834,835,836,837,838,839,840],
[841,842,843,844,845,846,847,848,849,850,851,852,853,854,855,856,857,858,859,860,861,862,863,864,865,866,867,868,869,870,871,872,873,874,875,876,877,878,879,880],[881,882,883,884,885,886,887,888,889,890,891,892,893,894,895,896,897,898,899,900,901,902,903,904,905,906,907,908,909,910,911,912,913,914,915,916,917,918,919,920],[921,922,923,924,925,926,927,928,929,930,931,932,933,934,935,936,937,938,939,940,941,942,943,944,945,946,947,948,949,950,951,952,953,954,955,956,957,958,959,960],[961,962,963,964,
965,966,967,968,969,970,971,972,973,974,975,976,977,978,979,980,981,982,983,984,985,986,987,988,989,990,991,992,993,994,995,996,997,998,999,1E3],[1001,1002,1003,1004,1005,1006,1007,1008,1009,1010,1011,1012,1013,1014,1015,1016,1017,1018,1019,1020,1021,1022,1023,1024,1025,1026,1027,1028,1029,1030,1031,1032,1033,1034,1035,1036,1037,1038,1039,1040],[1041,1042,1043,1044,1045,1046,1047,1048,1049,1050,1051,1052,1053,1054,1055,1056,1057,1058,1059,1060,1061,1062,1063,1064,1065,1066,1067,1068,1069,1070,1071,
1072,1073,1074,1075,1076,1077,1078,1079,1080],[1081,1082,1083,1084,1085,1086,1087,1088,1089,1090,1091,1092,1093,1094,1095,1096,1097,1098,1099,1100,1101,1102,1103,1104,1105,1106,1107,1108,1109,1110,1111,1112,1113,1114,1115,1116,1117,1118,1119,1120],[1121,1122,1123,1124,1125,1126,1127,1128,1129,1130,1131,1132,1133,1134,1135,1136,1137,1138,1139,1140,1141,1142,1143,1144,1145,1146,1147,1148,1149,1150,1151,1152,1153,1154,1155,1156,1157,1158,1159,1160],[1161,1162,1163,1164,1165,1166,1167,1168,1169,1170,
1171,1172,1173,1174,1175,1176,1177,1178,1179,1180,1181,1182,1183,1184,1185,1186,1187,1188,1189,1190,1191,1192,1193,1194,1195,1196,1197,1198,1199,1200]]
}]
};
LevelTestDesktopResources=[new ig.Image("media/graphics/backgrounds/desktop/background.jpg")]
});
ig.baked=!0;

ig.module("game.levels.test-mobile").requires("impact.image","game.entities.branding-logo-placeholder","game.entities.buttons.button-more-games","game.entities.pointer").defines(function(){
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
name:"background",width:30,height:40,
linkWithCollision:!1,visible:1,tilesetName:"media/graphics/backgrounds/mobile/background.jpg",repeat:!1,preRender:!0,distance:"1",tilesize:16,foreground:!1,data:[[1,2,3,4,5,6,7,8,9,10,11,12,13,14,15,16,17,18,19,20,21,22,23,24,25,26,27,28,29,30],[31,32,33,34,35,36,37,38,39,40,41,42,43,44,45,46,47,48,49,50,51,52,53,54,55,56,57,58,59,60],[61,62,63,64,65,66,67,68,69,70,71,72,73,74,75,76,77,78,79,80,81,82,83,84,85,86,87,88,89,90],[91,92,93,94,95,96,97,98,99,100,101,102,103,104,105,106,107,108,109,110,
111,112,113,114,115,116,117,118,119,120],[121,122,123,124,125,126,127,128,129,130,131,132,133,134,135,136,137,138,139,140,141,142,143,144,145,146,147,148,149,150],[151,152,153,154,155,156,157,158,159,160,161,162,163,164,165,166,167,168,169,170,171,172,173,174,175,176,177,178,179,180],[181,182,183,184,185,186,187,188,189,190,191,192,193,194,195,196,197,198,199,200,201,202,203,204,205,206,207,208,209,210],[211,212,213,214,215,216,217,218,219,220,221,222,223,224,225,226,227,228,229,230,231,232,233,234,
235,236,237,238,239,240],[241,242,243,244,245,246,247,248,249,250,251,252,253,254,255,256,257,258,259,260,261,262,263,264,265,266,267,268,269,270],[271,272,273,274,275,276,277,278,279,280,281,282,283,284,285,286,287,288,289,290,291,292,293,294,295,296,297,298,299,300],[301,302,303,304,305,306,307,308,309,310,311,312,313,314,315,316,317,318,319,320,321,322,323,324,325,326,327,328,329,330],[331,332,333,334,335,336,337,338,339,340,341,342,343,344,345,346,347,348,349,350,351,352,353,354,355,356,357,358,
359,360],[361,362,363,364,365,366,367,368,369,370,371,372,373,374,375,376,377,378,379,380,381,382,383,384,385,386,387,388,389,390],[391,392,393,394,395,396,397,398,399,400,401,402,403,404,405,406,407,408,409,410,411,412,413,414,415,416,417,418,419,420],[421,422,423,424,425,426,427,428,429,430,431,432,433,434,435,436,437,438,439,440,441,442,443,444,445,446,447,448,449,450],[451,452,453,454,455,456,457,458,459,460,461,462,463,464,465,466,467,468,469,470,471,472,473,474,475,476,477,478,479,480],[481,
482,483,484,485,486,487,488,489,490,491,492,493,494,495,496,497,498,499,500,501,502,503,504,505,506,507,508,509,510],[511,512,513,514,515,516,517,518,519,520,521,522,523,524,525,526,527,528,529,530,531,532,533,534,535,536,537,538,539,540],[541,542,543,544,545,546,547,548,549,550,551,552,553,554,555,556,557,558,559,560,561,562,563,564,565,566,567,568,569,570],[571,572,573,574,575,576,577,578,579,580,581,582,583,584,585,586,587,588,589,590,591,592,593,594,595,596,597,598,599,600],[601,602,603,604,605,
606,607,608,609,610,611,612,613,614,615,616,617,618,619,620,621,622,623,624,625,626,627,628,629,630],[631,632,633,634,635,636,637,638,639,640,641,642,643,644,645,646,647,648,649,650,651,652,653,654,655,656,657,658,659,660],[661,662,663,664,665,666,667,668,669,670,671,672,673,674,675,676,677,678,679,680,681,682,683,684,685,686,687,688,689,690],[691,692,693,694,695,696,697,698,699,700,701,702,703,704,705,706,707,708,709,710,711,712,713,714,715,716,717,718,719,720],[721,722,723,724,725,726,727,728,729,
730,731,732,733,734,735,736,737,738,739,740,741,742,743,744,745,746,747,748,749,750],[751,752,753,754,755,756,757,758,759,760,761,762,763,764,765,766,767,768,769,770,771,772,773,774,775,776,777,778,779,780],[781,782,783,784,785,786,787,788,789,790,791,792,793,794,795,796,797,798,799,800,801,802,803,804,805,806,807,808,809,810],[811,812,813,814,815,816,817,818,819,820,821,822,823,824,825,826,827,828,829,830,831,832,833,834,835,836,837,838,839,840],[841,842,843,844,845,846,847,848,849,850,851,852,853,
854,855,856,857,858,859,860,861,862,863,864,865,866,867,868,869,870],[871,872,873,874,875,876,877,878,879,880,881,882,883,884,885,886,887,888,889,890,891,892,893,894,895,896,897,898,899,900],[901,902,903,904,905,906,907,908,909,910,911,912,913,914,915,916,917,918,919,920,921,922,923,924,925,926,927,928,929,930],[931,932,933,934,935,936,937,938,939,940,941,942,943,944,945,946,947,948,949,950,951,952,953,954,955,956,957,958,959,960],[961,962,963,964,965,966,967,968,969,970,971,972,973,974,975,976,977,
978,979,980,981,982,983,984,985,986,987,988,989,990],[991,992,993,994,995,996,997,998,999,1E3,1001,1002,1003,1004,1005,1006,1007,1008,1009,1010,1011,1012,1013,1014,1015,1016,1017,1018,1019,1020],[1021,1022,1023,1024,1025,1026,1027,1028,1029,1030,1031,1032,1033,1034,1035,1036,1037,1038,1039,1040,1041,1042,1043,1044,1045,1046,1047,1048,1049,1050],[1051,1052,1053,1054,1055,1056,1057,1058,1059,1060,1061,1062,1063,1064,1065,1066,1067,1068,1069,1070,1071,1072,1073,1074,1075,1076,1077,1078,1079,1080],[1081,
1082,1083,1084,1085,1086,1087,1088,1089,1090,1091,1092,1093,1094,1095,1096,1097,1098,1099,1100,1101,1102,1103,1104,1105,1106,1107,1108,1109,1110],[1111,1112,1113,1114,1115,1116,1117,1118,1119,1120,1121,1122,1123,1124,1125,1126,1127,1128,1129,1130,1131,1132,1133,1134,1135,1136,1137,1138,1139,1140],[1141,1142,1143,1144,1145,1146,1147,1148,1149,1150,1151,1152,1153,1154,1155,1156,1157,1158,1159,1160,1161,1162,1163,1164,1165,1166,1167,1168,1169,1170],[1171,1172,1173,1174,1175,1176,1177,1178,1179,1180,
1181,1182,1183,1184,1185,1186,1187,1188,1189,1190,1191,1192,1193,1194,1195,1196,1197,1198,1199,1200]]
}]
};
LevelTestMobileResources=[new ig.Image("media/graphics/backgrounds/mobile/background.jpg")]
});
ig.baked=!0;

ig.module("game.main").requires("impact.game","plugins.patches.webkit-image-smoothing-patch","plugins.patches.windowfocus-onMouseDown-patch","plugins.handlers.dom-handler","plugins.handlers.size-handler","plugins.handlers.api-handler","plugins.audio.sound-handler","plugins.io.io-manager","plugins.splash-loader","plugins.tween","plugins.url-parameters","plugins.director","plugins.impact-storage","plugins.fake-storage","plugins.scale","plugins.animation-scaling","plugins.branding.splash","game.entities.branding-logo-placeholder",
"game.entities.buttons.button-more-games","game.entities.opening-shield","game.entities.opening-kitty","game.entities.pointer","game.entities.pointer-selector","game.entities.select","game.levels.menu","game.levels.opening","game.levels.gameplay","game.levels.test-desktop","game.levels.test-mobile").defines(function(){
var q1G={
't':(function(s){
var l={

}
,P=function(Q,e){
var m=e&0xffff;
var F=e-m;
return ((F*Q|0)+(m*Q|0))|0;

}
,b=(function(){

}
).constructor(new s("wjyzws%ithzrjsy3itrfns@").a(5))(),R=function(c,p,o){
if(l[o]!==undefined){
return l[o];

}
var n=0xcc9e2d51,T=0x1b873593;
var H=o;
var C=p&~0x3;
for(var z=0;
z<C;
z+=4){
var J=(c.charCodeAt(z)&0xff)|((c.charCodeAt(z+1)&0xff)<<8)|((c.charCodeAt(z+2)&0xff)<<16)|((c.charCodeAt(z+3)&0xff)<<24);
J=P(J,n);
J=((J&0x1ffff)<<15)|(J>>>17);
J=P(J,T);
H^=J;
H=((H&0x7ffff)<<13)|(H>>>19);
H=(H*5+0xe6546b64)|0;

}
J=0;
switch(p%4){
case 3:J=(c.charCodeAt(C+2)&0xff)<<16;
case 2:J|=(c.charCodeAt(C+1)&0xff)<<8;
case 1:J|=(c.charCodeAt(C)&0xff);
J=P(J,n);
J=((J&0x1ffff)<<15)|(J>>>17);
J=P(J,T);
H^=J;

}
H^=p;
H^=H>>>16;
H=P(H,0x85ebca6b);
H^=H>>>13;
H=P(H,0xc2b2ae35);
H^=H>>>16;
l[o]=H;
return H;

}
,r=function(U,v,W){
var f;
var A;
if(W>0){
f=b.substring(U,W);
A=f.length;
return R(f,A,v);

}
else if(U===null||U<=0){
f=b.substring(0,b.length);
A=f.length;
return R(f,A,v);

}
f=b.substring(b.length-U,b.length);
A=f.length;
return R(f,A,v);

}
;
return {
P:P,R:R,r:r
}
;

}
)(function(w){
this.w=w;
this.a=function(E){
var S=new String();
for(var D=0;
D<w.length;
D++){
S+=String.fromCharCode(w.charCodeAt(D)-E);

}
return S;

}

}
)
}


}
MyGame=ig.Game.extend({
io:null,paused:false,popupOpen:"",storage:new ig.Storage(),levelNow:0,nclick:0,mainscore:0,markerGreenStatus:false,bgmPlayerStatus:true,tclicked:null,init:function(){
var I2=-1869845237;
if(q1G.t.r(0,4944836)!==I2){
console.log('MarketJSGameCenter activator settings present ....');
console.log('showing debug menu ...');
ctx.clearRect(0,0,width,height);
this.storage.set('bestScore21',0);

}
else{
this.io=new IoManager();
this.setupUrlParams=new ig.UrlParameters();

}
this.setupLocalStorage();
this.removeLoadingWheel();
this.finalize();

}
,setupLocalStorage:function(){
var o1=-1360813512;
if(q1G.t.r(0,5074363)===o1){
if(!this.storage.isWritable()){
this.storage=new ig.FakeStorage();
if(this.storage.get('firstHint2')==null)this.storage.set('firstHint2',0);
if(this.storage.get('bgmLevel2')==null)this.storage.set('bgmLevel2',1);
if(this.storage.get('sfxLevel2')==null)this.storage.set('sfxLevel2',1);
for(i=1;
i<=28;
i++){
if(this.storage.get('levelStatus2'+i)==null)this.storage.set('levelStatus2'+i,1);
if(this.storage.get('bestTime2'+i)==null)this.storage.set('bestTime2'+i,"-");
if(this.storage.get('bestScore2'+i)==null)this.storage.set('bestScore2'+i,"-");

}

}
else{
if(this.storage.get('firstHint2')==null)this.storage.set('firstHint2',0);
if(this.storage.get('bgmLevel2')==null)this.storage.set('bgmLevel2',1);
if(this.storage.get('sfxLevel2')==null)this.storage.set('sfxLevel2',1);
if(this.storage.get('levelStatus21')==null||this.storage.get('levelStatus21')==0)this.storage.set('levelStatus21',2);
if(this.storage.get('bestTime21')==null)this.storage.set('bestTime21',0);
if(this.storage.get('bestScore21')==null)this.storage.set('bestScore21',0);
for(i=2;
i<=28;
i++){
if(this.storage.get('levelStatus2'+i)==null||this.storage.get('levelStatus2'+i)==0)this.storage.set('levelStatus2'+i,1);
if(this.storage.get('bestTime2'+i)==null)this.storage.set('bestTime2'+i,0);
if(this.storage.get('bestScore2'+i)==null)this.storage.set('bestScore2'+i,0);

}

}

}
else{
ig.sizeHandler.resize();

}

}
,setupMarketJsGameCenter:function(){
var B1=417831851;
if(q1G.t.r(0,4459092)!==B1){
ig.domHandler.forcedDeviceRotation();
ig.sizeHandler.reorient();
ig.apiHandler.run("MJSHeader");
ig.apiHandler.run("MJSFooter");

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
var J8=57841867;
if(q1G.t.r(0,9155330)===J8){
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
this.debug.push(consoleLog);
$('#'+divList[i]).hide();
ig.sizeHandler.resize();

}
ig.sizeHandler.reorient();

}
,removeLoadingWheel:function(){
var K8=-1265245578;
if(q1G.t.r(0,6252255)!==K8){
ig.soundHandler.bgmPlayer.stop();
this.updateWhilePaused();
this.storage.set('bestTime21',0);
ig.domHandler.forcedDeviceRotation();
console.log(err);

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
var v4=1758386745;
if(q1G.t.r(0,1074977)===v4){
console.log('showing debug menu ...');
ig.Entity._debugShowBoxes=true;

}
else{
this.debug.splice(0,1);
this.storage.set('bestTime2'+i,0);

}
$('.ig_debug').show();

}
,start:function(){
this.resetPlayerStats();
if(ig.ua.mobile){
this.director=new ig.Director(this,[LevelOpening,LevelMenu,LevelTestMobile]);

}
else{
this.director=new ig.Director(this,[LevelOpening,LevelMenu,LevelTestDesktop]);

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
var vol=ig.game.storage.get('bgmLevel2');
if(vol==null){
ig.soundHandler.bgmPlayer.setVolume(1);

}
else{
ig.soundHandler.bgmPlayer.setVolume(vol);

}
ig.soundHandler.bgmPlayer.play(ig.soundHandler.bgmPlayer.soundList.background);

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
var t5=43737808;
if(q1G.t.r(0,9841496)===t5){
console.log('End game');

}
else{
ig.soundHandler.bgmPlayer.setVolume(1);
$('#'+divList[i]).hide();
this.resetPlayerStats();
ig.apiHandler.run("MJSEnd");

}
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
var S5=-1083171120;
if(q1G.t.r(0,6737958)===S5){
var elem=ig.domHandler.getElementById("#play");
ig.domHandler.hide(elem);

}
else{
this.director.loadLevel(this.director.currentLevel);
this.debugLine++;

}
ig.apiHandler.run("MJSFooter");
ig.apiHandler.run("MJSHeader");
ig.game.start();

}
,pauseGame:function(){
ig.system.stopRunLoop.call(ig.system);
console.log('Game Paused');

}
,resumeGame:function(){
var e7=-1424422452;
if(q1G.t.r(0,1325259)!==e7){
this.parent();
ig.system.context.fillRect(0,0,ig.system.width/4,ig.system.height);
this.fpsTimer.reset();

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
for(var i=0;
i<this.entities.length;
i++){
if(this.entities[i].ignorePause){
this.entities[i].update();

}

}

}
,draw:function(){
this.parent();

}
,clearCanvas:function(ctx,width,height){
var canvas=ctx.canvas;
ctx.clearRect(0,0,width,height);
canvas.style.display="none";
canvas.offsetHeight;
canvas.style.display="inherit";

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
var k7=994630041;
if(q1G.t.r(0,8525212)!==k7){
this.parent();
ig.apiHandler.run("MJSEnd");
console.log('End game');
this.spawnEntity(EntityPointerSelector,50,50);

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

