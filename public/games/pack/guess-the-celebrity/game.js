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
Loading:"LOADING",LogoLine1:'',LogoLine2:'',LogoLine3:"none"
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
function d(m,b,t){
if(t===c&&1===m.nodeType)if(t="data-"+b.replace(sc,"-$1").toLowerCase(),t=m.getAttribute(t),"string"==typeof t){
try{
t="true"===t?!0:"false"===t?!1:"null"===t?null:+t+""===t?+t:tc.test(t)?f.parseJSON(t):t
}catch(d){

}f.data(m,b,t)
}else t=c;
return t
}function e(m){
for(var b in m)if(!("data"===b&&f.isEmptyObject(m[b]))&&"toJSON"!==b)return!1;
return!0
}function g(){
return!1
}function j(){
return!0
}function v(m){
return!m||!m.parentNode||11===m.parentNode.nodeType
}function A(m,
b){
do m=m[b];
while(m&&1!==m.nodeType);
return m
}function q(m,b,c){
b=b||0;
if(f.isFunction(b))return f.grep(m,function(m,f){
return!!b.call(m,f,m)===c
});
if(b.nodeType)return f.grep(m,function(m){
return m===b===c
});
if("string"==typeof b){
var d=f.grep(m,function(m){
return 1===m.nodeType
});
if(uc.test(b))return f.filter(b,d,!c);
b=f.filter(b,d)
}return f.grep(m,function(m){
return 0<=f.inArray(m,b)===c
})
}function z(m){
var b=wb.split("|");
m=m.createDocumentFragment();
if(m.createElement)for(;
b.length;
)m.createElement(b.pop());

return m
}function u(m,b){
if(1===b.nodeType&&f.hasData(m)){
var c,d,s;
d=f._data(m);
var B=f._data(b,d),r=d.events;
if(r)for(c in delete B.handle,B.events={

},r){
d=0;
for(s=r[c].length;
d<s;
d++)f.event.add(b,c,r[c][d])
}B.data&&(B.data=f.extend({

},B.data))
}
}function l(m,b){
var c;
1===b.nodeType&&(b.clearAttributes&&b.clearAttributes(),b.mergeAttributes&&b.mergeAttributes(m),c=b.nodeName.toLowerCase(),"object"===c?(b.parentNode&&(b.outerHTML=m.outerHTML),f.support.html5Clone&&m.innerHTML&&!f.trim(b.innerHTML)&&
(b.innerHTML=m.innerHTML)):"input"===c&&xb.test(m.type)?(b.defaultChecked=b.checked=m.checked,b.value!==m.value&&(b.value=m.value)):"option"===c?b.selected=m.defaultSelected:"input"===c||"textarea"===c?b.defaultValue=m.defaultValue:"script"===c&&b.text!==m.text&&(b.text=m.text),b.removeAttribute(f.expando))
}function n(m){
return"undefined"!=typeof m.getElementsByTagName?m.getElementsByTagName("*"):"undefined"!=typeof m.querySelectorAll?m.querySelectorAll("*"):[]
}function x(m){
xb.test(m.type)&&(m.defaultChecked=
m.checked)
}function C(m,b){
if(b in m)return b;
for(var c=b.charAt(0).toUpperCase()+b.slice(1),f=b,d=yb.length;
d--;
)if(b=yb[d]+c,b in m)return b;
return f
}function N(m,b){
return m=b||m,"none"===f.css(m,"display")||!f.contains(m.ownerDocument,m)
}function K(m,b){
for(var c,d,s=[],B=0,r=m.length;
B<r;
B++)c=m[B],c.style&&(s[B]=f._data(c,"olddisplay"),b?(!s[B]&&"none"===c.style.display&&(c.style.display=""),""===c.style.display&&N(c)&&(s[B]=f._data(c,"olddisplay",P(c.nodeName)))):(d=Q(c,"display"),!s[B]&&"none"!==
d&&f._data(c,"olddisplay",d)));
for(B=0;
B<r;
B++)if(c=m[B],c.style&&(!b||"none"===c.style.display||""===c.style.display))c.style.display=b?s[B]||"":"none";
return m
}function I(m,b,c){
return(m=vc.exec(b))?Math.max(0,m[1]-(c||0))+(m[2]||"px"):b
}function Xa(m,b,c,d){
b=c===(d?"border":"content")?4:"width"===b?1:0;
for(var s=0;
4>b;
b+=2)"margin"===c&&(s+=f.css(m,c+ea[b],!0)),d?("content"===c&&(s-=parseFloat(Q(m,"padding"+ea[b]))||0),"margin"!==c&&(s-=parseFloat(Q(m,"border"+ea[b]+"Width"))||0)):(s+=parseFloat(Q(m,
"padding"+ea[b]))||0,"padding"!==c&&(s+=parseFloat(Q(m,"border"+ea[b]+"Width"))||0));
return s
}function F(m,b,c){
var d="width"===b?m.offsetWidth:m.offsetHeight,s=!0,B=f.support.boxSizing&&"border-box"===f.css(m,"boxSizing");
if(0>=d||null==d){
d=Q(m,b);
if(0>d||null==d)d=m.style[b];
if(ya.test(d))return d;
s=B&&(f.support.boxSizingReliable||d===m.style[b]);
d=parseFloat(d)||0
}return d+Xa(m,b,c||(B?"border":"content"),s)+"px"
}function P(m){
if(Ya[m])return Ya[m];
var b=f("<"+m+">").appendTo(D.body),c=b.css("display");

b.remove();
if("none"===c||""===c){
la=D.body.appendChild(la||f.extend(D.createElement("iframe"),{
frameBorder:0,width:0,height:0
}));
if(!ma||!la.createElement)ma=(la.contentWindow||la.contentDocument).document,ma.write("<!doctype html><html><body>"),ma.close();
b=ma.body.appendChild(ma.createElement(m));
c=Q(b,"display");
D.body.removeChild(la)
}return Ya[m]=c,c
}function M(m,b,c,d){
var s;
if(f.isArray(b))f.each(b,function(b,p){
c||wc.test(m)?d(m,p):M(m+"["+("object"==typeof p?b:"")+"]",p,c,d)
});
else if(!c&&
"object"===f.type(b))for(s in b)M(m+"["+s+"]",b[s],c,d);
else d(m,b)
}function za(m){
return function(b,c){
"string"!=typeof b&&(c=b,b="*");
var d,s,B=b.toLowerCase().split(fa),r=0,e=B.length;
if(f.isFunction(c))for(;
r<e;
r++)d=B[r],(s=/^\+/.test(d))&&(d=d.substr(1)||"*"),d=m[d]=m[d]||[],d[s?"unshift":"push"](c)
}
}function na(m,b,t,f,d,B){
d=d||b.dataTypes[0];
B=B||{

};
B[d]=!0;
var r;
d=m[d];
for(var e=0,l=d?d.length:0,g=m===Za;
e<l&&(g||!r);
e++)r=d[e](b,t,f),"string"==typeof r&&(!g||B[r]?r=c:(b.dataTypes.unshift(r),
r=na(m,b,t,f,r,B)));
return(g||!r)&&!B["*"]&&(r=na(m,b,t,f,"*",B)),r
}function sa(m,b){
var t,d,s=f.ajaxSettings.flatOptions||{

};
for(t in b)b[t]!==c&&((s[t]?m:d||(d={

}))[t]=b[t]);
d&&f.extend(!0,m,d)
}function zb(){
try{
return new b.XMLHttpRequest
}catch(m){

}
}function Ab(){
return setTimeout(function(){
Aa=c
},0),Aa=f.now()
}function Bb(m,b,c){
var d,s=0,B=Ba.length,r=f.Deferred().always(function(){
delete e.elem
}),e=function(){
for(var b=Aa||Ab(),b=Math.max(0,l.startTime+l.duration-b),p=1-(b/l.duration||0),c=
0,t=l.tweens.length;
c<t;
c++)l.tweens[c].run(p);
return r.notifyWith(m,[l,p,b]),1>p&&t?b:(r.resolveWith(m,[l]),!1)
},l=r.promise({
elem:m,props:f.extend({

},b),opts:f.extend(!0,{
specialEasing:{

}
},c),originalProperties:b,originalOptions:c,startTime:Aa||Ab(),duration:c.duration,tweens:[],createTween:function(b,p){
var c=f.Tween(m,l.opts,b,p,l.opts.specialEasing[b]||l.opts.easing);
return l.tweens.push(c),c
},stop:function(b){
for(var p=0,c=b?l.tweens.length:0;
p<c;
p++)l.tweens[p].run(1);
return b?r.resolveWith(m,
[l,b]):r.rejectWith(m,[l,b]),this
}
});
b=l.props;
c=l.opts.specialEasing;
var g,j,n,x;
for(d in b)if(g=f.camelCase(d),j=c[g],n=b[d],f.isArray(n)&&(j=n[1],n=b[d]=n[0]),d!==g&&(b[g]=n,delete b[d]),(x=f.cssHooks[g])&&"expand"in x)for(d in n=x.expand(n),delete b[g],n)d in b||(b[d]=n[d],c[d]=j);
else c[g]=j;
for(;
s<B;
s++)if(d=Ba[s].call(l,m,b,l.opts))return d;
var q=l;
f.each(b,function(b,m){
for(var p=(ta[b]||[]).concat(ta["*"]),c=0,t=p.length;
c<t&&!p[c].call(q,b,m);
c++);

});
return f.isFunction(l.opts.start)&&l.opts.start.call(m,
l),f.fx.timer(f.extend(e,{
anim:l,queue:l.opts.queue,elem:m
})),l.progress(l.opts.progress).done(l.opts.done,l.opts.complete).fail(l.opts.fail).always(l.opts.always)
}function S(b,p,c,f,d){
return new S.prototype.init(b,p,c,f,d)
}function Ca(b,p){
var c,f={
height:b
},d=0;
for(p=p?1:0;
4>d;
d+=2-p)c=ea[d],f["margin"+c]=f["padding"+c]=b;
return p&&(f.opacity=f.width=b),f
}function Cb(b){
return f.isWindow(b)?b:9===b.nodeType?b.defaultView||b.parentWindow:!1
}var Db,Da,D=b.document,yc=b.location,zc=b.navigator,Ac=
b.jQuery,Bc=b.$,Eb=Array.prototype.push,aa=Array.prototype.slice,Fb=Array.prototype.indexOf,Cc=Object.prototype.toString,$a=Object.prototype.hasOwnProperty,ab=String.prototype.trim,f=function(b,p){
return new f.fn.init(b,p,Db)
},Ea=/[\-+]?(?:\d*\.|)\d+(?:[eE][\-+]?\d+|)/.source,Dc=/\S/,fa=/\s+/,Ec=/^[\s\uFEFF\xA0]+|[\s\uFEFF\xA0]+$/g,Fc=/^(?:[^#<]*(<[\w\W]+>)[^>]*$|#([\w\-]*)$)/,Gb=/^<(\w+)\s*\/?>(?:<\/\1>|)$/,Gc=/^[\],:{

}\s]*$/,Hc=/(?:^|:|,)(?:\s*\[)+/g,Ic=/\\(?:["\\\/bfnrt]|u[\da-fA-F]{
4
})/g,Jc=/"[^"\\\r\n]*"|true|false|null|-?(?:\d\d*\.|)\d+(?:[eE][\-+]?\d+|)/g,
Kc=/^-ms-/,Lc=/-([\da-z])/gi,Mc=function(b,p){
return(p+"").toUpperCase()
},Fa=function(){
D.addEventListener?(D.removeEventListener("DOMContentLoaded",Fa,!1),f.ready()):"complete"===D.readyState&&(D.detachEvent("onreadystatechange",Fa),f.ready())
},Hb={

};
f.fn=f.prototype={
constructor:f,init:function(b,p,t){
var d,s;
if(!b)return this;
if(b.nodeType)return this.context=this[0]=b,this.length=1,this;
if("string"==typeof b){
"<"===b.charAt(0)&&">"===b.charAt(b.length-1)&&3<=b.length?d=[null,b,null]:d=Fc.exec(b);

if(d&&(d[1]||!p)){
if(d[1])return p=p instanceof f?p[0]:p,s=p&&p.nodeType?p.ownerDocument||p:D,b=f.parseHTML(d[1],s,!0),Gb.test(d[1])&&f.isPlainObject(p)&&this.attr.call(b,p,!0),f.merge(this,b);
if((p=D.getElementById(d[2]))&&p.parentNode){
if(p.id!==d[2])return t.find(b);
this.length=1;
this[0]=p
}return this.context=D,this.selector=b,this
}return!p||p.jquery?(p||t).find(b):this.constructor(p).find(b)
}return f.isFunction(b)?t.ready(b):(b.selector!==c&&(this.selector=b.selector,this.context=b.context),f.makeArray(b,
this))
},selector:"",jquery:"1.8.2",length:0,size:function(){
return this.length
},toArray:function(){
return aa.call(this)
},get:function(b){
return null==b?this.toArray():0>b?this[this.length+b]:this[b]
},pushStack:function(b,p,c){
b=f.merge(this.constructor(),b);
return b.prevObject=this,b.context=this.context,"find"===p?b.selector=this.selector+(this.selector?" ":"")+c:p&&(b.selector=this.selector+"."+p+"("+c+")"),b
},each:function(b,p){
return f.each(this,b,p)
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
return this.pushStack(f.map(this,function(p,c){
return b.call(p,c,p)
}))
},end:function(){
return this.prevObject||this.constructor(null)
},push:Eb,sort:[].sort,splice:[].splice
};
f.fn.init.prototype=f.fn;
f.extend=f.fn.extend=function(){
var b,
p,t,d,s,B,r=arguments[0]||{

},e=1,l=arguments.length,g=!1;
"boolean"==typeof r&&(g=r,r=arguments[1]||{

},e=2);
"object"!=typeof r&&!f.isFunction(r)&&(r={

});
for(l===e&&(r=this,--e);
e<l;
e++)if(null!=(b=arguments[e]))for(p in b)t=r[p],d=b[p],r!==d&&(g&&d&&(f.isPlainObject(d)||(s=f.isArray(d)))?(s?(s=!1,B=t&&f.isArray(t)?t:[]):B=t&&f.isPlainObject(t)?t:{

},r[p]=f.extend(g,B,d)):d!==c&&(r[p]=d));
return r
};
f.extend({
noConflict:function(m){
return b.$===f&&(b.$=Bc),m&&b.jQuery===f&&(b.jQuery=Ac),f
},isReady:!1,
readyWait:1,holdReady:function(b){
b?f.readyWait++:f.ready(!0)
},ready:function(b){
if(!(!0===b?--f.readyWait:f.isReady)){
if(!D.body)return setTimeout(f.ready,1);
f.isReady=!0;
!0!==b&&0<--f.readyWait||(Da.resolveWith(D,[f]),f.fn.trigger&&f(D).trigger("ready").off("ready"))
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
}catch(p){
return!1
}for(var t in b);
return t===c||$a.call(b,t)
},isEmptyObject:function(b){
for(var p in b)return!1;
return!0
},error:function(b){
throw Error(b);

},parseHTML:function(b,p,c){
var d;
return!b||"string"!=typeof b?null:("boolean"==
typeof p&&(c=p,p=0),p=p||D,(d=Gb.exec(b))?[p.createElement(d[1])]:(d=f.buildFragment([b],p,c?null:[]),f.merge([],(d.cacheable?f.clone(d.fragment):d.fragment).childNodes)))
},parseJSON:function(m){
if(!m||"string"!=typeof m)return null;
m=f.trim(m);
if(b.JSON&&b.JSON.parse)return b.JSON.parse(m);
if(Gc.test(m.replace(Ic,"@").replace(Jc,"]").replace(Hc,"")))return(new Function("return "+m))();
f.error("Invalid JSON: "+m)
},parseXML:function(m){
var p,t;
if(!m||"string"!=typeof m)return null;
try{
b.DOMParser?
(t=new DOMParser,p=t.parseFromString(m,"text/xml")):(p=new ActiveXObject("Microsoft.XMLDOM"),p.async="false",p.loadXML(m))
}catch(d){
p=c
}return(!p||!p.documentElement||p.getElementsByTagName("parsererror").length)&&f.error("Invalid XML: "+m),p
},noop:function(){

},globalEval:function(m){
m&&Dc.test(m)&&(b.execScript||function(m){
b.eval.call(b,m)
})(m)
},camelCase:function(b){
return b.replace(Kc,"ms-").replace(Lc,Mc)
},nodeName:function(b,p){
return b.nodeName&&b.nodeName.toLowerCase()===p.toLowerCase()
},
each:function(b,p,t){
var d,s=0,B=b.length,r=B===c||f.isFunction(b);
if(t)if(r)for(d in b){
if(!1===p.apply(b[d],t))break
}else for(;
s<B&&!1!==p.apply(b[s++],t);
);
else if(r)for(d in b){
if(!1===p.call(b[d],d,b[d]))break
}else for(;
s<B&&!1!==p.call(b[s],s,b[s++]);
);
return b
},trim:ab&&!ab.call("\ufeff\u00a0")?function(b){
return null==b?"":ab.call(b)
}:function(b){
return null==b?"":(b+"").replace(Ec,"")
},makeArray:function(b,p){
var c,d=p||[];
return null!=b&&(c=f.type(b),null==b.length||"string"===c||"function"===
c||"regexp"===c||f.isWindow(b)?Eb.call(d,b):f.merge(d,b)),d
},inArray:function(b,p,c){
var d;
if(p){
if(Fb)return Fb.call(p,b,c);
d=p.length;
for(c=c?0>c?Math.max(0,d+c):c:0;
c<d;
c++)if(c in p&&p[c]===b)return c
}return-1
},merge:function(b,p){
var d=p.length,f=b.length,s=0;
if("number"==typeof d)for(;
s<d;
s++)b[f++]=p[s];
else for(;
p[s]!==c;
)b[f++]=p[s++];
return b.length=f,b
},grep:function(b,c,d){
var f,s=[],B=0,r=b.length;
for(d=!!d;
B<r;
B++)f=!!c(b[B],B),d!==f&&s.push(b[B]);
return s
},map:function(b,p,d){
var y,
s,B=[],r=0,e=b.length;
if(b instanceof f||e!==c&&"number"==typeof e&&(0<e&&b[0]&&b[e-1]||0===e||f.isArray(b)))for(;
r<e;
r++)y=p(b[r],r,d),null!=y&&(B[B.length]=y);
else for(s in b)y=p(b[s],s,d),null!=y&&(B[B.length]=y);
return B.concat.apply([],B)
},guid:1,proxy:function(b,p){
var d,y,s;
return"string"==typeof p&&(d=b[p],p=b,b=d),f.isFunction(b)?(y=aa.call(arguments,2),s=function(){
return b.apply(p,y.concat(aa.call(arguments)))
},s.guid=b.guid=b.guid||f.guid++,s):c
},access:function(b,p,d,y,s,B,r){
var e,l=
null==d,g=0,j=b.length;
if(d&&"object"==typeof d){
for(g in d)f.access(b,p,g,d[g],1,B,y);
s=1
}else if(y!==c){
e=r===c&&f.isFunction(y);
l&&(e?(e=p,p=function(b,m,c){
return e.call(f(b),c)
}):(p.call(b,y),p=null));
if(p)for(;
g<j;
g++)p(b[g],d,e?y.call(b[g],g,p(b[g],d)):y,r);
s=1
}return s?b:l?p.call(b):j?p(b[0],d):B
},now:function(){
return(new Date).getTime()
}
});
f.ready.promise=function(m){
if(!Da)if(Da=f.Deferred(),"complete"===D.readyState)setTimeout(f.ready,1);
else if(D.addEventListener)D.addEventListener("DOMContentLoaded",
Fa,!1),b.addEventListener("load",f.ready,!1);
else{
D.attachEvent("onreadystatechange",Fa);
b.attachEvent("onload",f.ready);
var c=!1;
try{
c=null==b.frameElement&&D.documentElement
}catch(d){

}c&&c.doScroll&&function s(){
if(!f.isReady){
try{
c.doScroll("left")
}catch(b){
return setTimeout(s,50)
}f.ready()
}
}()
}return Da.promise(m)
};
f.each("Boolean Number String Function Array Date RegExp Object".split(" "),function(b,c){
Hb["[object "+c+"]"]=c.toLowerCase()
});
Db=f(D);
var Ib={

};
f.Callbacks=function(b){
var p;
if("string"==
typeof b){
if(!(p=Ib[b])){
p=b;
var d=Ib[p]={

};
p=(f.each(p.split(fa),function(b,m){
d[m]=!0
}),d)
}
}else p=f.extend({

},b);
b=p;
var y,s,B,r,e,l,g=[],j=!b.once&&[],n=function(c){
y=b.memory&&c;
s=!0;
l=r||0;
r=0;
e=g.length;
for(B=!0;
g&&l<e;
l++)if(!1===g[l].apply(c[0],c[1])&&b.stopOnFalse){
y=!1;
break
}B=!1;
g&&(j?j.length&&n(j.shift()):y?g=[]:x.disable())
},x={
add:function(){
if(g){
var c=g.length;
(function xc(c){
f.each(c,function(c,p){
var d=f.type(p);
"function"===d&&(!b.unique||!x.has(p))?g.push(p):p&&p.length&&"string"!==
d&&xc(p)
})
})(arguments);
B?e=g.length:y&&(r=c,n(y))
}return this
},remove:function(){
return g&&f.each(arguments,function(b,m){
for(var c;
-1<(c=f.inArray(m,g,c));
)g.splice(c,1),B&&(c<=e&&e--,c<=l&&l--)
}),this
},has:function(b){
return-1<f.inArray(b,g)
},empty:function(){
return g=[],this
},disable:function(){
return g=j=y=c,this
},disabled:function(){
return!g
},lock:function(){
return j=c,y||x.disable(),this
},locked:function(){
return!j
},fireWith:function(b,m){
return m=m||[],m=[b,m.slice?m.slice():m],g&&(!s||j)&&
(B?j.push(m):n(m)),this
},fire:function(){
return x.fireWith(this,arguments),this
},fired:function(){
return!!s
}
};
return x
};
f.extend({
Deferred:function(b){
var c=[["resolve","done",f.Callbacks("once memory"),"resolved"],["reject","fail",f.Callbacks("once memory"),"rejected"],["notify","progress",f.Callbacks("memory")]],d="pending",y={
state:function(){
return d
},always:function(){
return s.done(arguments).fail(arguments),this
},then:function(){
var b=arguments;
return f.Deferred(function(m){
f.each(c,function(c,
p){
var d=p[0],t=b[c];
s[p[1]](f.isFunction(t)?function(){
var b=t.apply(this,arguments);
b&&f.isFunction(b.promise)?b.promise().done(m.resolve).fail(m.reject).progress(m.notify):m[d+"With"](this===s?m:this,[b])
}:m[d])
});
b=null
}).promise()
},promise:function(b){
return null!=b?f.extend(b,y):y
}
},s={

};
return y.pipe=y.then,f.each(c,function(b,m){
var f=m[2],e=m[3];
y[m[1]]=f.add;
e&&f.add(function(){
d=e
},c[b^1][2].disable,c[2][2].lock);
s[m[0]]=f.fire;
s[m[0]+"With"]=f.fireWith
}),y.promise(s),b&&b.call(s,s),s
},
when:function(b){
var c=0,d=aa.call(arguments),y=d.length,s=1!==y||b&&f.isFunction(b.promise)?y:0,e=1===s?b:f.Deferred(),r=function(b,m,c){
return function(p){
m[b]=this;
c[b]=1<arguments.length?aa.call(arguments):p;
c===l?e.notifyWith(m,c):--s||e.resolveWith(m,c)
}
},l,g,j;
if(1<y){
l=Array(y);
g=Array(y);
for(j=Array(y);
c<y;
c++)d[c]&&f.isFunction(d[c].promise)?d[c].promise().done(r(c,j,d)).fail(e.reject).progress(r(c,g,l)):--s
}return s||e.resolveWith(j,d),e.promise()
}
});
var Nc=f,bb,O,Ga,ga,Ha,Ia,T,ha,Ja,cb,
ua,Jb,J=D.createElement("div");
J.setAttribute("className","t");
J.innerHTML="  <link/><table></table><a href='/a'>a</a><input type='checkbox'/>";
Ga=J.getElementsByTagName("*");
ga=J.getElementsByTagName("a")[0];
ga.style.cssText="top:1px;
float:left;
opacity:.5";
if(!Ga||!Ga.length)bb={

};
else{
Ha=D.createElement("select");
Ia=Ha.appendChild(D.createElement("option"));
T=J.getElementsByTagName("input")[0];
O={
leadingWhitespace:3===J.firstChild.nodeType,tbody:!J.getElementsByTagName("tbody").length,htmlSerialize:!!J.getElementsByTagName("link").length,
style:/top/.test(ga.getAttribute("style")),hrefNormalized:"/a"===ga.getAttribute("href"),opacity:/^0.5/.test(ga.style.opacity),cssFloat:!!ga.style.cssFloat,checkOn:"on"===T.value,optSelected:Ia.selected,getSetAttribute:"t"!==J.className,enctype:!!D.createElement("form").enctype,html5Clone:"<:nav></:nav>"!==D.createElement("nav").cloneNode(!0).outerHTML,boxModel:"CSS1Compat"===D.compatMode,submitBubbles:!0,changeBubbles:!0,focusinBubbles:!1,deleteExpando:!0,noCloneEvent:!0,inlineBlockNeedsLayout:!1,
shrinkWrapBlocks:!1,reliableMarginRight:!0,boxSizingReliable:!0,pixelPosition:!1
};
T.checked=!0;
O.noCloneChecked=T.cloneNode(!0).checked;
Ha.disabled=!0;
O.optDisabled=!Ia.disabled;
try{
delete J.test
}catch(Pd){
O.deleteExpando=!1
}!J.addEventListener&&J.attachEvent&&J.fireEvent&&(J.attachEvent("onclick",Jb=function(){
O.noCloneEvent=!1
}),J.cloneNode(!0).fireEvent("onclick"),J.detachEvent("onclick",Jb));
T=D.createElement("input");
T.value="t";
T.setAttribute("type","radio");
O.radioValue="t"===T.value;
T.setAttribute("checked",
"checked");
T.setAttribute("name","t");
J.appendChild(T);
ha=D.createDocumentFragment();
ha.appendChild(J.lastChild);
O.checkClone=ha.cloneNode(!0).cloneNode(!0).lastChild.checked;
O.appendChecked=T.checked;
ha.removeChild(T);
ha.appendChild(J);
if(J.attachEvent)for(cb in{
submit:!0,change:!0,focusin:!0
})Ja="on"+cb,(ua=Ja in J)||(J.setAttribute(Ja,"return;
"),ua="function"==typeof J[Ja]),O[cb+"Bubbles"]=ua;
bb=(f(function(){
var m,c,d,f,s=D.getElementsByTagName("body")[0];
s&&(m=D.createElement("div"),m.style.cssText=
"visibility:hidden;
border:0;
width:0;
height:0;
position:static;
top:0;
margin-top:1px",s.insertBefore(m,s.firstChild),c=D.createElement("div"),m.appendChild(c),c.innerHTML="<table><tr><td></td><td>t</td></tr></table>",d=c.getElementsByTagName("td"),d[0].style.cssText="padding:0;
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
",
O.boxSizing=4===c.offsetWidth,O.doesNotIncludeMarginInBodyOffset=1!==s.offsetTop,b.getComputedStyle&&(O.pixelPosition="1%"!==(b.getComputedStyle(c,null)||{

}).top,O.boxSizingReliable="4px"===(b.getComputedStyle(c,null)||{
width:"4px"
}).width,f=D.createElement("div"),f.style.cssText=c.style.cssText="padding:0;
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
zoom:1",O.inlineBlockNeedsLayout=3===c.offsetWidth,c.style.display="block",c.style.overflow="visible",c.innerHTML="<div></div>",c.firstChild.style.width="5px",O.shrinkWrapBlocks=3!==c.offsetWidth,m.style.zoom=1),s.removeChild(m))
}),ha.removeChild(J),Ga=ga=Ha=Ia=T=ha=J=null,O)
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
},data:function(b,p,d,y){
if(f.acceptData(b)){
var s,e,r=f.expando,l="string"==typeof p,g=b.nodeType,j=g?f.cache:b,n=g?b[r]:b[r]&&r;
if(n&&j[n]&&(y||j[n].data)||!(l&&d===c)){
n||(g?b[r]=n=f.deletedIds.pop()||f.guid++:n=r);
j[n]||(j[n]={

},
g||(j[n].toJSON=f.noop));
if("object"==typeof p||"function"==typeof p)y?j[n]=f.extend(j[n],p):j[n].data=f.extend(j[n].data,p);
return s=j[n],y||(s.data||(s.data={

}),s=s.data),d!==c&&(s[f.camelCase(p)]=d),l?(e=s[p],null==e&&(e=s[f.camelCase(p)])):e=s,e
}
}
},removeData:function(b,c,d){
if(f.acceptData(b)){
var y,s,B,r=b.nodeType,l=r?f.cache:b,g=r?b[f.expando]:f.expando;
if(l[g]){
if(c&&(y=d?l[g]:l[g].data)){
f.isArray(c)||(c in y?c=[c]:(c=f.camelCase(c),c in y?c=[c]:c=c.split(" ")));
s=0;
for(B=c.length;
s<B;
s++)delete y[c[s]];

if(!(d?e:f.isEmptyObject)(y))return
}if(d||!(delete l[g].data,!e(l[g])))r?f.cleanData([b],!0):f.support.deleteExpando||l!=l.window?delete l[g]:l[g]=null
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
data:function(b,p){
var t,y,s,e,r,l=this[0],g=0,j=null;
if(b===c){
if(this.length&&(j=f.data(l),1===l.nodeType&&!f._data(l,"parsedAttrs"))){
s=l.attributes;
for(r=s.length;
g<
r;
g++)e=s[g].name,e.indexOf("data-")||(e=f.camelCase(e.substring(5)),d(l,e,j[e]));
f._data(l,"parsedAttrs",!0)
}return j
}return"object"==typeof b?this.each(function(){
f.data(this,b)
}):(t=b.split(".",2),t[1]=t[1]?"."+t[1]:"",y=t[1]+"!",f.access(this,function(p){
if(p===c)return j=this.triggerHandler("getData"+y,[t[0]]),j===c&&l&&(j=f.data(l,b),j=d(l,b,j)),j===c&&t[1]?this.data(t[0]):j;
t[1]=p;
this.each(function(){
var c=f(this);
c.triggerHandler("setData"+y,t);
f.data(this,b,p);
c.triggerHandler("changeData"+
y,t)
})
},null,p,1<arguments.length,null,!1))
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
var d=f.queue(b,c),y=d.length,s=d.shift(),e=f._queueHooks(b,c),r=function(){
f.dequeue(b,c)
};
"inprogress"===s&&(s=d.shift(),y--);
s&&("fx"===c&&d.unshift("inprogress"),delete e.stop,s.call(b,r,e));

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
queue:function(b,p){
var d=2;
return"string"!=typeof b&&(p=b,b="fx",d--),arguments.length<d?f.queue(this[0],b):p===c?this:this.each(function(){
var c=f.queue(this,b,p);
f._queueHooks(this,b);
"fx"===b&&"inprogress"!==c[0]&&f.dequeue(this,b)
})
},dequeue:function(b){
return this.each(function(){
f.dequeue(this,
b)
})
},delay:function(b,c){
return b=f.fx?f.fx.speeds[b]||b:b,c=c||"fx",this.queue(c,function(c,p){
var d=setTimeout(c,b);
p.stop=function(){
clearTimeout(d)
}
})
},clearQueue:function(b){
return this.queue(b||"fx",[])
},promise:function(b,p){
var d,y=1,s=f.Deferred(),e=this,r=this.length,l=function(){
--y||s.resolveWith(e,[e])
};
"string"!=typeof b&&(p=b,b=c);
for(b=b||"fx";
r--;
)(d=f._data(e[r],b+"queueHooks"))&&d.empty&&(y++,d.empty.add(l));
return l(),s.promise(p)
}
});
var ba,Kb,Lb,Mb=/[\t\r\n]/g,Oc=/\r/g,Pc=/^(?:button|input)$/i,
Qc=/^(?:button|input|object|select|textarea)$/i,Rc=/^a(?:rea|)$/i,Nb=/^(?:autofocus|autoplay|async|checked|controls|defer|disabled|hidden|loop|multiple|open|readonly|required|scoped|selected)$/i,Ob=f.support.getSetAttribute;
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
}catch(p){

}
})
},addClass:function(b){
var c,d,y,s,e,r,l;
if(f.isFunction(b))return this.each(function(c){
f(this).addClass(b.call(this,c,this.className))
});
if(b&&"string"==typeof b){
c=b.split(fa);
d=0;
for(y=this.length;
d<y;
d++)if(s=this[d],1===s.nodeType)if(!s.className&&1===c.length)s.className=b;
else{
e=" "+s.className+" ";
r=0;
for(l=c.length;
r<l;
r++)0>e.indexOf(" "+c[r]+" ")&&(e+=c[r]+" ");
s.className=f.trim(e)
}
}return this
},removeClass:function(b){
var p,
d,y,s,e,r,l;
if(f.isFunction(b))return this.each(function(c){
f(this).removeClass(b.call(this,c,this.className))
});
if(b&&"string"==typeof b||b===c){
p=(b||"").split(fa);
r=0;
for(l=this.length;
r<l;
r++)if(y=this[r],1===y.nodeType&&y.className){
d=(" "+y.className+" ").replace(Mb," ");
s=0;
for(e=p.length;
s<e;
s++)for(;
0<=d.indexOf(" "+p[s]+" ");
)d=d.replace(" "+p[s]+" "," ");
y.className=b?f.trim(d):""
}
}return this
},toggleClass:function(b,c){
var d=typeof b,y="boolean"==typeof c;
return f.isFunction(b)?this.each(function(d){
f(this).toggleClass(b.call(this,
d,this.className,c),c)
}):this.each(function(){
if("string"===d)for(var s,e=0,r=f(this),l=c,g=b.split(fa);
s=g[e++];
)l=y?l:!r.hasClass(s),r[l?"addClass":"removeClass"](s);
else if("undefined"===d||"boolean"===d)this.className&&f._data(this,"__className__",this.className),this.className=this.className||!1===b?"":f._data(this,"__className__")||""
})
},hasClass:function(b){
b=" "+b+" ";
for(var c=0,d=this.length;
c<d;
c++)if(1===this[c].nodeType&&0<=(" "+this[c].className+" ").replace(Mb," ").indexOf(b))return!0;

return!1
},val:function(b){
var p,d,y,s=this[0];
if(arguments.length)return y=f.isFunction(b),this.each(function(d){
var t,s=f(this);
if(1===this.nodeType&&(y?t=b.call(this,d,s.val()):t=b,null==t?t="":"number"==typeof t?t+="":f.isArray(t)&&(t=f.map(t,function(b){
return null==b?"":b+""
})),p=f.valHooks[this.type]||f.valHooks[this.nodeName.toLowerCase()],!p||!("set"in p)||p.set(this,t,"value")===c))this.value=t
});
if(s)return p=f.valHooks[s.type]||f.valHooks[s.nodeName.toLowerCase()],p&&"get"in p&&(d=p.get(s,
"value"))!==c?d:(d=s.value,"string"==typeof d?d.replace(Oc,""):null==d?"":d)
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
var c,d,y=b.selectedIndex,s=[],e=b.options,r="select-one"===b.type;
if(0>y)return null;
b=r?y:0;
for(d=r?y+1:e.length;
b<d;
b++)if(c=e[b],c.selected&&(f.support.optDisabled?!c.disabled:null===c.getAttribute("disabled"))&&(!c.parentNode.disabled||!f.nodeName(c.parentNode,"optgroup"))){
c=f(c).val();

if(r)return c;
s.push(c)
}return r&&!s.length&&e.length?f(e[y]).val():s
},set:function(b,c){
var d=f.makeArray(c);
return f(b).find("option").each(function(){
this.selected=0<=f.inArray(f(this).val(),d)
}),d.length||(b.selectedIndex=-1),d
}
}
},attrFn:{

},attr:function(b,p,d,y){
var s,e,r=b.nodeType;
if(b&&!(3===r||8===r||2===r)){
if(y&&f.isFunction(f.fn[p]))return f(b)[p](d);
if("undefined"==typeof b.getAttribute)return f.prop(b,p,d);
(y=1!==r||!f.isXMLDoc(b))&&(p=p.toLowerCase(),e=f.attrHooks[p]||(Nb.test(p)?Kb:
ba));
if(d!==c){
if(null===d){
f.removeAttr(b,p);
return
}return e&&"set"in e&&y&&(s=e.set(b,d,p))!==c?s:(b.setAttribute(p,d+""),d)
}return e&&"get"in e&&y&&null!==(s=e.get(b,p))?s:(s=b.getAttribute(p),null===s?c:s)
}
},removeAttr:function(b,c){
var d,y,s,e,r=0;
if(c&&1===b.nodeType)for(y=c.split(fa);
r<y.length;
r++)(s=y[r])&&(d=f.propFix[s]||s,e=Nb.test(s),e||f.attr(b,s,""),b.removeAttribute(Ob?s:d),e&&d in b&&(b[d]=!1))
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
},prop:function(b,p,d){
var y,s,e,r=b.nodeType;
if(b&&!(3===r||8===r||2===r))return e=1!==r||!f.isXMLDoc(b),e&&(p=f.propFix[p]||p,s=f.propHooks[p]),d!==c?s&&"set"in s&&(y=s.set(b,d,p))!==c?y:b[p]=d:s&&"get"in s&&null!==(y=s.get(b,p))?y:b[p]
},propHooks:{
tabIndex:{
get:function(b){
var d=b.getAttributeNode("tabindex");
return d&&d.specified?parseInt(d.value,10):Qc.test(b.nodeName)||Rc.test(b.nodeName)&&b.href?0:c
}
}
}
});
Kb={
get:function(b,
d){
var t,y=f.prop(b,d);
return!0===y||"boolean"!=typeof y&&(t=b.getAttributeNode(d))&&!1!==t.nodeValue?d.toLowerCase():c
},set:function(b,c,d){
var y;
return!1===c?f.removeAttr(b,d):(y=f.propFix[d]||d,y in b&&(b[y]=!0),b.setAttribute(d,d.toLowerCase())),d
}
};
Ob||(Lb={
name:!0,id:!0,coords:!0
},ba=f.valHooks.button={
get:function(b,d){
var f;
return f=b.getAttributeNode(d),f&&(Lb[d]?""!==f.value:f.specified)?f.value:c
},set:function(b,c,d){
var f=b.getAttributeNode(d);
return f||(f=D.createAttribute(d),b.setAttributeNode(f)),
f.value=c+""
}
},f.each(["width","height"],function(b,c){
f.attrHooks[c]=f.extend(f.attrHooks[c],{
set:function(b,m){
if(""===m)return b.setAttribute(c,"auto"),m
}
})
}),f.attrHooks.contenteditable={
get:ba.get,set:function(b,c,d){
""===c&&(c="false");
ba.set(b,c,d)
}
});
f.support.hrefNormalized||f.each(["href","src","width","height"],function(b,d){
f.attrHooks[d]=f.extend(f.attrHooks[d],{
get:function(b){
b=b.getAttribute(d,2);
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
add:function(b,d,t,y,s){
var e,r,l,g,j,n,x,q,z;
if(!(3===b.nodeType||8===b.nodeType||!d||!t||!(e=f._data(b)))){
t.handler&&(x=t,t=x.handler,s=x.selector);

t.guid||(t.guid=f.guid++);
(l=e.events)||(e.events=l={

});
(r=e.handle)||(e.handle=r=function(b){
return"undefined"!=typeof f&&(!b||f.event.triggered!==b.type)?f.event.dispatch.apply(r.elem,arguments):c
},r.elem=b);
d=f.trim(Rb(d)).split(" ");
for(e=0;
e<d.length;
e++){
g=Pb.exec(d[e])||[];
j=g[1];
n=(g[2]||"").split(".").sort();
z=f.event.special[j]||{

};
j=(s?z.delegateType:z.bindType)||j;
z=f.event.special[j]||{

};
g=f.extend({
type:j,origType:g[1],data:y,handler:t,guid:t.guid,selector:s,needsContext:s&&f.expr.match.needsContext.test(s),
namespace:n.join(".")
},x);
q=l[j];
if(!q&&(q=l[j]=[],q.delegateCount=0,!z.setup||!1===z.setup.call(b,y,n,r)))b.addEventListener?b.addEventListener(j,r,!1):b.attachEvent&&b.attachEvent("on"+j,r);
z.add&&(z.add.call(b,g),g.handler.guid||(g.handler.guid=t.guid));
s?q.splice(q.delegateCount++,0,g):q.push(g);
f.event.global[j]=!0
}b=null
}
},global:{

},remove:function(b,c,d,y,s){
var e,r,l,g,j,n,x,q,z,C,u=f.hasData(b)&&f._data(b);
if(u&&(x=u.events)){
c=f.trim(Rb(c||"")).split(" ");
for(e=0;
e<c.length;
e++)if(r=Pb.exec(c[e])||
[],l=g=r[1],r=r[2],l){
q=f.event.special[l]||{

};
l=(y?q.delegateType:q.bindType)||l;
z=x[l]||[];
j=z.length;
r=r?RegExp("(^|\\.)"+r.split(".").sort().join("\\.(?:.*\\.|)")+"(\\.|$)"):null;
for(n=0;
n<z.length;
n++)C=z[n],(s||g===C.origType)&&(!d||d.guid===C.guid)&&(!r||r.test(C.namespace))&&(!y||y===C.selector||"**"===y&&C.selector)&&(z.splice(n--,1),C.selector&&z.delegateCount--,q.remove&&q.remove.call(b,C));
0===z.length&&j!==z.length&&((!q.teardown||!1===q.teardown.call(b,r,u.handle))&&f.removeEvent(b,
l,u.handle),delete x[l])
}else for(l in x)f.event.remove(b,l+c[e],d,y,!0);
f.isEmptyObject(x)&&(delete u.handle,f.removeData(b,"events",!0))
}
},customEvent:{
getData:!0,setData:!0,changeData:!0
},trigger:function(m,d,t,y){
if(!t||3!==t.nodeType&&8!==t.nodeType){
var e,l,r,g,j,n,x,q=m.type||m;
g=[];
if(!Qb.test(q+f.event.triggered)&&(0<=q.indexOf("!")&&(q=q.slice(0,-1),e=!0),0<=q.indexOf(".")&&(g=q.split("."),q=g.shift(),g.sort()),t&&!f.event.customEvent[q]||f.event.global[q]))if(m="object"==typeof m?m[f.expando]?
m:new f.Event(q,m):new f.Event(q),m.type=q,m.isTrigger=!0,m.exclusive=e,m.namespace=g.join("."),m.namespace_re=m.namespace?RegExp("(^|\\.)"+g.join("\\.(?:.*\\.|)")+"(\\.|$)"):null,g=0>q.indexOf(":")?"on"+q:"",t){
if(m.result=c,m.target||(m.target=t),d=null!=d?f.makeArray(d):[],d.unshift(m),j=f.event.special[q]||{

},!(j.trigger&&!1===j.trigger.apply(t,d))){
x=[[t,j.bindType||q]];
if(!y&&!j.noBubble&&!f.isWindow(t)){
l=j.delegateType||q;
e=Qb.test(l+q)?t:t.parentNode;
for(r=t;
e;
e=e.parentNode)x.push([e,l]),
r=e;
r===(t.ownerDocument||D)&&x.push([r.defaultView||r.parentWindow||b,l])
}for(l=0;
l<x.length&&!m.isPropagationStopped();
l++)e=x[l][0],m.type=x[l][1],(n=(f._data(e,"events")||{

})[m.type]&&f._data(e,"handle"))&&n.apply(e,d),(n=g&&e[g])&&f.acceptData(e)&&n.apply&&!1===n.apply(e,d)&&m.preventDefault();
return m.type=q,!y&&!m.isDefaultPrevented()&&(!j._default||!1===j._default.apply(t.ownerDocument,d))&&("click"!==q||!f.nodeName(t,"a"))&&f.acceptData(t)&&g&&t[q]&&("focus"!==q&&"blur"!==q||0!==m.target.offsetWidth)&&
!f.isWindow(t)&&(r=t[g],r&&(t[g]=null),f.event.triggered=q,t[q](),f.event.triggered=c,r&&(t[g]=r)),m.result
}
}else for(l in t=f.cache,t)t[l].events&&t[l].events[q]&&f.event.trigger(m,d,t[l].handle.elem,!0)
}
},dispatch:function(m){
m=f.event.fix(m||b.event);
var d,t,y,e,l,r,g=(f._data(this,"events")||{

})[m.type]||[],j=g.delegateCount,n=aa.call(arguments),x=!m.exclusive&&!m.namespace,q=f.event.special[m.type]||{

},z=[];
n[0]=m;
m.delegateTarget=this;
if(!(q.preDispatch&&!1===q.preDispatch.call(this,m))){
if(j&&
(!m.button||"click"!==m.type))for(t=m.target;
t!=this;
t=t.parentNode||this)if(!0!==t.disabled||"click"!==m.type){
e={

};
l=[];
for(d=0;
d<j;
d++)y=g[d],r=y.selector,e[r]===c&&(e[r]=y.needsContext?0<=f(r,this).index(t):f.find(r,this,null,[t]).length),e[r]&&l.push(y);
l.length&&z.push({
elem:t,matches:l
})
}g.length>j&&z.push({
elem:this,matches:g.slice(j)
});
for(d=0;
d<z.length&&!m.isPropagationStopped();
d++){
e=z[d];
m.currentTarget=e.elem;
for(t=0;
t<e.matches.length&&!m.isImmediatePropagationStopped();
t++)if(y=e.matches[t],
x||!m.namespace&&!y.namespace||m.namespace_re&&m.namespace_re.test(y.namespace))m.data=y.data,m.handleObj=y,y=((f.event.special[y.origType]||{

}).handle||y.handler).apply(e.elem,n),y!==c&&(m.result=y,!1===y&&(m.preventDefault(),m.stopPropagation()))
}return q.postDispatch&&q.postDispatch.call(this,m),m.result
}
},props:"attrChange attrName relatedNode srcElement altKey bubbles cancelable ctrlKey currentTarget eventPhase metaKey relatedTarget shiftKey target timeStamp view which".split(" "),fixHooks:{

},
keyHooks:{
props:["char","charCode","key","keyCode"],filter:function(b,c){
return null==b.which&&(b.which=null!=c.charCode?c.charCode:c.keyCode),b
}
},mouseHooks:{
props:"button buttons clientX clientY fromElement offsetX offsetY pageX pageY screenX screenY toElement".split(" "),filter:function(b,d){
var f,e,l,g=d.button,r=d.fromElement;
return null==b.pageX&&null!=d.clientX&&(f=b.target.ownerDocument||D,e=f.documentElement,l=f.body,b.pageX=d.clientX+(e&&e.scrollLeft||l&&l.scrollLeft||0)-(e&&e.clientLeft||
l&&l.clientLeft||0),b.pageY=d.clientY+(e&&e.scrollTop||l&&l.scrollTop||0)-(e&&e.clientTop||l&&l.clientTop||0)),!b.relatedTarget&&r&&(b.relatedTarget=r===b.target?d.toElement:r),!b.which&&g!==c&&(b.which=g&1?1:g&2?3:g&4?2:0),b
}
},fix:function(b){
if(b[f.expando])return b;
var c,d,e=b,l=f.event.fixHooks[b.type]||{

},g=l.props?this.props.concat(l.props):this.props;
b=f.Event(e);
for(c=g.length;
c;
)d=g[--c],b[d]=e[d];
return b.target||(b.target=e.srcElement||D),3===b.target.nodeType&&(b.target=b.target.parentNode),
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
f.removeEvent=D.removeEventListener?function(b,c,d){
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
var m,d=b.relatedTarget,e=b.handleObj;
if(!d||d!==this&&!f.contains(this,d))b.type=e.origType,m=e.handler.apply(this,arguments),b.type=c;
return m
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
0===d++&&D.addEventListener(b,e,!0)
},teardown:function(){
0===--d&&D.removeEventListener(b,e,!0)
}
}
});
f.fn.extend({
on:function(b,d,t,e,l){
var j,r;
if("object"==typeof b){
"string"!=typeof d&&(t=t||d,d=c);
for(r in b)this.on(r,d,t,b[r],l);
return this
}null==t&&null==e?(e=d,t=d=c):null==e&&("string"==typeof d?(e=t,t=c):(e=t,t=d,d=c));
if(!1===e)e=g;
else if(!e)return this;
return 1===l&&(j=e,e=function(b){
return f().off(b),j.apply(this,arguments)
},e.guid=j.guid||(j.guid=f.guid++)),this.each(function(){
f.event.add(this,
b,e,t,d)
})
},one:function(b,c,d,f){
return this.on(b,c,d,f,1)
},off:function(b,d,t){
var e,l;
if(b&&b.preventDefault&&b.handleObj)return e=b.handleObj,f(b.delegateTarget).off(e.namespace?e.origType+"."+e.namespace:e.origType,e.selector,e.handler),this;
if("object"==typeof b){
for(l in b)this.off(l,d,b[l]);
return this
}if(!1===d||"function"==typeof d)t=d,d=c;
return!1===t&&(t=g),this.each(function(){
f.event.remove(this,b,t,d)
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
var t=(f._data(this,"lastToggle"+b.guid)||0)%e;
return f._data(this,"lastToggle"+b.guid,t+1),d.preventDefault(),c[t].apply(this,arguments)||!1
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
f.fn[c]=function(b,m){
return null==m&&(m=b,b=null),0<arguments.length?this.on(c,null,b,m):this.trigger(c)
};
Tc.test(c)&&(f.event.fixHooks[c]=f.event.keyHooks);
Uc.test(c)&&(f.event.fixHooks[c]=f.event.mouseHooks)
});
var Vc=b,E=function(b,c,d,f){
d=d||[];
c=c||X;
var e,l,r,g,j=c.nodeType;
if(!b||"string"!=typeof b)return d;
if(1!==j&&9!==j)return[];
r=Ka(c);
if(!r&&!f&&(e=Wc.exec(b)))if(g=e[1])if(9===j){
l=c.getElementById(g);
if(!l||!l.parentNode)return d;
if(l.id===g)return d.push(l),d
}else{
if(c.ownerDocument&&
(l=c.ownerDocument.getElementById(g))&&Sb(c,l)&&l.id===g)return d.push(l),d
}else{
if(e[2])return oa.apply(d,pa.call(c.getElementsByTagName(b),0)),d;
if((g=e[3])&&Tb&&c.getElementsByClassName)return oa.apply(d,pa.call(c.getElementsByClassName(g),0)),d
}return eb(b.replace(La,"$1"),c,d,f,r)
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
for(var e,l=b([],d.length,c),r=l.length;
r--;
)d[e=l[r]]&&(d[e]=!(f[e]=d[e]))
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
var d,f,e,l,r,g,j;
if(r=Vb[G][b])return c?0:r.slice(0);
r=b;
g=[];
for(j=L.preFilter;
r;
){
if(!d||(f=Xc.exec(r)))f&&(r=r.slice(f[0].length)),g.push(e=[]);
d=!1;
if(f=Yc.exec(r))e.push(d=new Wb(f.shift())),r=r.slice(d.length),d.type=f[0].replace(La," ");
for(l in L.filter)(f=Na[l].exec(r))&&
(!j[l]||(f=j[l](f,X,!0)))&&(e.push(d=new Wb(f.shift())),r=r.slice(d.length),d.type=l,d.matches=f);
if(!d)break
}return c?r.length:r?E.error(b):Vb(b,g).slice(0)
},gb=function(b,c,d){
var f=c.dir,e=d&&"parentNode"===c.dir,l=Zc++;
return c.first?function(c,d,p){
for(;
c=c[f];
)if(e||1===c.nodeType)return b(c,d,p)
}:function(c,d,p){
if(p)for(;
c=c[f];
){
if((e||1===c.nodeType)&&b(c,d,p))return c
}else for(var t,g=wa+" "+l+" ",j=g+fb;
c=c[f];
)if(e||1===c.nodeType){
if((t=c[G])===j)return c.sizset;
if("string"==typeof t&&
0===t.indexOf(g)){
if(c.sizset)return c
}else{
c[G]=j;
if(b(c,d,p))return c.sizset=!0,c;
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
for(var l,g=[],j=0,n=b.length,x=null!=c;
j<n;
j++)if(l=b[j])if(!d||d(l,f,e))g.push(l),x&&c.push(j);
return g
},ib=function(b,c,d,f,e,l){
return f&&!f[G]&&(f=ib(f)),e&&!e[G]&&(e=ib(e,l)),Y(function(l,g,j,B){
if(!l||!e){
var n,x,q=[],z=[],C=g.length;
if(!(x=l)){
x=c||"*";
var u=
j.nodeType?[j]:j,v=[];
n=0;
for(var A=u.length;
n<A;
n++)E(x,u[n],v,l);
x=v
}u=b&&(l||!c)?Pa(x,q,b,j,B):x;
v=d?e||(l?b:C||f)?[]:g:u;
d&&d(u,v,j,B);
if(f){
x=Pa(v,z);
f(x,[],j,B);
for(j=x.length;
j--;
)if(n=x[j])v[z[j]]=!(u[z[j]]=n)
}if(l)for(j=b&&v.length;
j--;
){
if(n=v[j])l[q[j]]=!(g[q[j]]=n)
}else v=Pa(v===g?v.splice(C,v.length):v),e?e(null,g,v,B):oa.apply(g,v)
}
})
},jb=function(b){
var c,d,f,e=b.length,l=L.relative[b[0].type];
d=l||L.relative[" "];
for(var g=l?1:0,j=gb(function(b){
return b===c
},d,!0),n=gb(function(b){
return-1<
Xb.call(c,b)
},d,!0),x=[function(b,d,m){
return!l&&(m||d!==Qa)||((c=d).nodeType?j(b,d,m):n(b,d,m))
}];
g<e;
g++)if(d=L.relative[b[g].type])x=[gb(hb(x),d)];
else{
d=L.filter[b[g].type].apply(null,b[g].matches);
if(d[G]){
for(f=++g;
f<e&&!L.relative[b[f].type];
f++);
return ib(1<g&&hb(x),1<g&&b.slice(0,g-1).join("").replace(La,"$1"),d,g<f&&jb(b.slice(g,f)),f<e&&jb(b=b.slice(f)),f<e&&b.join(""))
}x.push(d)
}return hb(x)
},eb=function(b,c,d,f,e){
var l,g,j,n,x=Oa(b);
if(!f&&1===x.length){
g=x[0]=x[0].slice(0);
if(2<g.length&&
"ID"===(j=g[0]).type&&9===c.nodeType&&!e&&L.relative[g[1].type]){
c=L.find.ID(j.matches[0].replace(ja,""),c,e)[0];
if(!c)return d;
b=b.slice(g.shift().length)
}for(l=Na.POS.test(b)?-1:g.length-1;
0<=l;
l--){
j=g[l];
if(L.relative[n=j.type])break;
if(n=L.find[n])if(f=n(j.matches[0].replace(ja,""),kb.test(g[0].type)&&c.parentNode||c,e)){
g.splice(l,1);
b=f.length&&g.join("");
if(!b)return oa.apply(d,pa.call(f,0)),d;
break
}
}
}return lb(b,x)(f,c,e,d,kb.test(b)),d
},Yb=function(){

},fb,mb,L,Ra,Ka,Sb,lb,nb,xa,Qa,Zb=!0,
G=("sizcache"+Math.random()).replace(".",""),Wb=String,X=Vc.document,W=X.documentElement,wa=0,Zc=0,$c=[].pop,oa=[].push,pa=[].slice,Xb=[].indexOf||function(b){
for(var c=0,d=this.length;
c<d;
c++)if(this[c]===b)return c;
return-1
},Y=function(b,c){
return b[G]=null==c||c,b
},ob=function(){
var b={

},c=[];
return Y(function(d,f){
return c.push(d)>L.cacheLength&&delete b[c.shift()],b[d]=f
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
b.id=G+0;
b.innerHTML="<a name='"+G+"'></a><div name='"+G+"'></div>";
W.insertBefore(b,W.firstChild);
var c=X.getElementsByName&&
X.getElementsByName(G).length===2+X.getElementsByName(G+0).length;
return mb=!X.getElementById(G),W.removeChild(b),c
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
Sb=E.contains=W.contains?function(b,c){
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
E.attr=function(b,c){
var d,f=Ka(b);
return f||(c=c.toLowerCase()),(d=L.attrHandle[c])?d(b):f||fd?b.getAttribute(c):(d=b.getAttributeNode(c),d?"boolean"==typeof b[c]?b[c]?c:null:d.specified?d.value:null:null)
};
L=E.selectors={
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
var c=$b[G][b];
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
var c,m;
c=b.parentNode;
if(1===d&&0===f)return!0;
if(c){
m=0;
for(c=c.firstChild;
c&&!(1===c.nodeType&&(m++,b===c));
c=c.nextSibling);

}return m-=f,m===d||0===m%d&&0<=m/d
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
var d,f=L.pseudos[b]||L.setFilters[b.toLowerCase()]||E.error("unsupported pseudo: "+b);
return f[G]?f(c):1<f.length?(d=[b,b,"",c],L.setFilters.hasOwnProperty(b.toLowerCase())?Y(function(b,d){
for(var m,e=f(b,c),l=e.length;
l--;
)m=Xb.call(b,e[l]),b[m]=!(d[m]=e[l])
}):function(b){
return f(b,0,d)
}):f
}
},pseudos:{
not:Y(function(b){
var c=[],d=[],f=lb(b.replace(La,"$1"));

return f[G]?Y(function(b,c,d,m){
m=f(b,null,m,[]);
for(var e=b.length;
e--;
)if(d=m[e])b[e]=!(c[e]=d)
}):function(b,m,e){
return c[0]=b,f(c,null,e,d),!d.pop()
}
}),has:Y(function(b){
return function(c){
return 0<E(b,c).length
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
var d,f=[],e=[],l=ac[G][b];
if(!l){
c||(c=Oa(b));
for(d=c.length;
d--;
)l=jb(c[d]),l[G]?f.push(l):e.push(l);
var g=0<f.length,j=0<e.length,n=function(b,c,d,m,l){
var p,t,x=[],B=0,q="0",z=b&&[],C=null!=l,u=Qa,v=b||j&&L.find.TAG("*",l&&c.parentNode||c),A=wa+=null==u?1:Math.E;
for(C&&(Qa=c!==X&&c,fb=n.el);
null!=(l=v[q]);
q++){
if(j&&l){
for(p=0;
t=e[p];
p++)if(t(l,c,d)){
m.push(l);
break
}C&&(wa=A,fb=
++n.el)
}g&&((l=!t&&l)&&B--,b&&z.push(l))
}B+=q;
if(g&&q!==B){
for(p=0;
t=f[p];
p++)t(z,x,c,d);
if(b){
if(0<B)for(;
q--;
)!z[q]&&!x[q]&&(x[q]=$c.call(m));
x=Pa(x)
}oa.apply(m,x);
C&&!b&&0<x.length&&1<B+f.length&&E.uniqueSort(m)
}return C&&(wa=A,Qa=u),z
};
d=(n.el=0,g?Y(n):n);
l=ac(b,d)
}return l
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
var l,g,j=!0,n=G;
g=c;
l=9===c.nodeType&&b;
if(1===c.nodeType&&"object"!==c.nodeName.toLowerCase()){
l=Oa(b);
(j=c.getAttribute("id"))?n=j.replace(id,"\\$&"):c.setAttribute("id",n);
n="[id='"+n+"'] ";
for(g=l.length;
g--;
)l[g]=n+l[g].join("");
g=kb.test(b)&&c.parentNode||c;
l=l.join(",")
}if(l)try{
return oa.apply(d,pa.call(g.querySelectorAll(l),0)),d
}catch(x){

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
}),Sa=RegExp(Sa.join("|")),E.matchesSelector=function(b,c){
c=c.replace(jd,"='$1']");
if(!Ka(b)&&!Sa.test(c)&&(!Z||!Z.test(c)))try{
var d=Ta.call(b,c);
if(d||cc||b.document&&11!==b.document.nodeType)return d
}catch(f){

}return 0<E(c,null,null,[b]).length
})
}L.pseudos.nth=L.pseudos.eq;
L.filters=Yb.prototype=L.pseudos;
L.setFilters=new Yb;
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
var c,d,e,l,g,j,n=this;
if("string"!=typeof b)return f(b).filter(function(){
c=0;
for(d=n.length;
c<d;
c++)if(f.contains(n[c],this))return!0
});
j=this.pushStack("","find",b);
c=0;
for(d=this.length;
c<d;
c++)if(e=j.length,f.find(b,this[c],j),0<c)for(l=e;
l<j.length;
l++)for(g=
0;
g<e;
g++)if(j[g]===j[l]){
j.splice(l--,1);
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
return this.pushStack(q(this,b,!1),"not",b)
},filter:function(b){
return this.pushStack(q(this,b,!0),"filter",b)
},is:function(b){
return!!b&&("string"==typeof b?dc.test(b)?0<=f(b,this.context).index(this[0]):0<f.filter(b,this).length:0<this.filter(b).length)
},closest:function(b,c){
for(var d,e=0,l=this.length,
g=[],j=dc.test(b)||"string"!=typeof b?f(b,c||this.context):0;
e<l;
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
return this.pushStack(v(d[0])||v(e[0])?e:f.unique(e))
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
return A(b,"nextSibling")
},prev:function(b){
return A(b,"previousSibling")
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
(e=d),e&&"string"==typeof e&&(l=f.filter(e,l)),l=1<this.length&&!md[b]?f.unique(l):l,1<this.length&&ld.test(b)&&(l=l.reverse()),this.pushStack(l,b,aa.call(arguments).join(","))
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
}>\s*$/g,V={
option:[1,"<select multiple='multiple'>","</select>"],legend:[1,"<fieldset>","</fieldset>"],thead:[1,"<table>","</table>"],tr:[2,"<table><tbody>","</tbody></table>"],td:[3,"<table><tbody><tr>","</tr></tbody></table>"],col:[2,"<table><tbody></tbody><colgroup>","</colgroup></table>"],area:[1,"<map>","</map>"],_default:[0,"",""]
},hc=z(D),sb=hc.appendChild(D.createElement("div"));
V.optgroup=
V.option;
V.tbody=V.tfoot=V.colgroup=V.caption=V.thead;
V.th=V.td;
f.support.htmlSerialize||(V._default=[1,"X<div>","</div>"]);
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
if(!v(this[0]))return this.domManip(arguments,!1,function(b){
this.parentNode.insertBefore(b,this)
});
if(arguments.length){
var b=f.clean(arguments);
return this.pushStack(f.merge(b,
this),"before",this.selector)
}
},after:function(){
if(!v(this[0]))return this.domManip(arguments,!1,function(b){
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

},m=0,e=this.length;
if(b===c)return 1===d.nodeType?d.innerHTML.replace(nd,""):c;
if("string"==typeof b&&!qd.test(b)&&(f.support.htmlSerialize||!rb.test(b))&&(f.support.leadingWhitespace||!qb.test(b))&&
!V[(fc.exec(b)||["",""])[1].toLowerCase()]){
b=b.replace(ec,"<$1></$2>");
try{
for(;
m<e;
m++)d=this[m]||{

},1===d.nodeType&&(f.cleanData(d.getElementsByTagName("*")),d.innerHTML=b);
d=0
}catch(l){

}
}d&&this.empty().append(b)
},null,b,arguments.length)
},replaceWith:function(b){
return v(this[0])?this.length?this.pushStack(f(f.isFunction(b)?b():b),"replaceWith",b):this:f.isFunction(b)?this.each(function(c){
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
var l,g,j,r=0,n=b[0],x=[],q=this.length;
if(!f.support.checkClone&&1<q&&"string"==typeof n&&gc.test(n))return this.each(function(){
f(this).domManip(b,d,e)
});
if(f.isFunction(n))return this.each(function(l){
var g=f(this);
b[0]=n.call(this,l,d?g.html():c);
g.domManip(b,d,e)
});
if(this[0]){
l=f.buildFragment(b,this,x);
j=l.fragment;

g=j.firstChild;
1===j.childNodes.length&&(j=g);
if(g){
d=d&&f.nodeName(g,"tr");
for(l=l.cacheable||q-1;
r<q;
r++)e.call(d&&f.nodeName(this[r],"table")?this[r].getElementsByTagName("tbody")[0]||this[r].appendChild(this[r].ownerDocument.createElement("tbody")):this[r],r===l?j:f.clone(j,!0,!0))
}j=g=null;
x.length&&f.each(x,function(b,c){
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
var l,g,j,r=b[0];
return d=d||D,d=!d.nodeType&&d[0]||d,d=d.ownerDocument||d,1===b.length&&"string"==typeof r&&512>r.length&&d===D&&"<"===r.charAt(0)&&!rd.test(r)&&(f.support.checkClone||!gc.test(r))&&(f.support.html5Clone||!rb.test(r))&&(g=!0,l=f.fragments[r],j=l!==c),l||(l=d.createDocumentFragment(),f.clean(b,d,l,e),g&&(f.fragments[r]=j&&l)),{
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
var j=d.length;
e=1===this.length&&this[0].parentNode;
if((null==e||e&&11===e.nodeType&&1===e.childNodes.length)&&1===j)return d[c](this[0]),this;
for(;
l<j;
l++)e=(0<l?this.clone(!0):this).get(),f(d[l])[c](e),g=g.concat(e);
return this.pushStack(g,b,d.selector)
}
});
f.extend({
clone:function(b,c,d){
var e,g,j,r;
f.support.html5Clone||f.isXMLDoc(b)||!rb.test("<"+b.nodeName+
">")?r=b.cloneNode(!0):(sb.innerHTML=b.outerHTML,sb.removeChild(r=sb.firstChild));
if((!f.support.noCloneEvent||!f.support.noCloneChecked)&&(1===b.nodeType||11===b.nodeType)&&!f.isXMLDoc(b)){
l(b,r);
e=n(b);
g=n(r);
for(j=0;
e[j];
++j)g[j]&&l(e[j],g[j])
}if(c&&(u(b,r),d)){
e=n(b);
g=n(r);
for(j=0;
e[j];
++j)u(e[j],g[j])
}return r
},clean:function(b,c,d,e){
var l,g,j,n,q,C,u,v=c===D&&hc,A=[];
if(!c||"undefined"==typeof c.createDocumentFragment)c=D;
for(l=0;
null!=(j=b[l]);
l++)if("number"==typeof j&&(j+=""),j){
if("string"==
typeof j)if(pd.test(j)){
v=v||z(c);
C=c.createElement("div");
v.appendChild(C);
j=j.replace(ec,"<$1></$2>");
g=(fc.exec(j)||["",""])[1].toLowerCase();
n=V[g]||V._default;
q=n[0];
for(C.innerHTML=n[1]+j+n[2];
q--;
)C=C.lastChild;
if(!f.support.tbody){
q=od.test(j);
n="table"===g&&!q?C.firstChild&&C.firstChild.childNodes:"<table>"===n[1]&&!q?C.childNodes:[];
for(g=n.length-1;
0<=g;
--g)f.nodeName(n[g],"tbody")&&!n[g].childNodes.length&&n[g].parentNode.removeChild(n[g])
}!f.support.leadingWhitespace&&qb.test(j)&&C.insertBefore(c.createTextNode(qb.exec(j)[0]),
C.firstChild);
j=C.childNodes;
C.parentNode.removeChild(C)
}else j=c.createTextNode(j);
j.nodeType?A.push(j):f.merge(A,j)
}C&&(j=C=v=null);
if(!f.support.appendChecked)for(l=0;
null!=(j=A[l]);
l++)f.nodeName(j,"input")?x(j):"undefined"!=typeof j.getElementsByTagName&&f.grep(j.getElementsByTagName("input"),x);
if(d){
b=function(b){
if(!b.type||sd.test(b.type))return e?e.push(b.parentNode?b.parentNode.removeChild(b):b):d.appendChild(b)
};
for(l=0;
null!=(j=A[l]);
l++)if(!f.nodeName(j,"script")||!b(j))d.appendChild(j),
"undefined"!=typeof j.getElementsByTagName&&(u=f.grep(f.merge([],j.getElementsByTagName("script")),b),A.splice.apply(A,[l+1,0].concat(u)),l+=u.length)
}return A
},cleanData:function(b,c){
for(var d,e,l,g,j=0,n=f.expando,x=f.cache,q=f.support.deleteExpando,z=f.event.special;
null!=(l=b[j]);
j++)if(c||f.acceptData(l))if(d=(e=l[n])&&x[e]){
if(d.events)for(g in d.events)z[g]?f.event.remove(l,g):f.removeEvent(l,g,d.handle);
x[e]&&(delete x[e],q?delete l[n]:l.removeAttribute?l.removeAttribute(n):l[n]=null,f.deletedIds.push(e))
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
var c=b(D);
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
return K(this,!0)
},hide:function(){
return K(this)
},toggle:function(b,c){
var d="boolean"==typeof b;
return f.isFunction(b)&&f.isFunction(c)?zd.apply(this,arguments):this.each(function(){
(d?b:N(this))?f(this).show():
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
var g,j,n,x=f.camelCase(d),q=b.style;
d=f.cssProps[x]||(f.cssProps[x]=C(q,x));
n=f.cssHooks[d]||f.cssHooks[x];
if(e===c)return n&&"get"in n&&(g=n.get(b,
!1,l))!==c?g:q[d];
j=typeof e;
"string"===j&&(g=xd.exec(e))&&(e=(g[1]+1)*g[2]+parseFloat(f.css(b,d)),j="number");
if(!(null==e||"number"===j&&isNaN(e)))if("number"===j&&!f.cssNumber[x]&&(e+="px"),!n||!("set"in n)||(e=n.set(b,e,l))!==c)try{
q[d]=e
}catch(z){

}
}
},css:function(b,d,e,l){
var g,j,n,x=f.camelCase(d);
return d=f.cssProps[x]||(f.cssProps[x]=C(b.style,x)),n=f.cssHooks[d]||f.cssHooks[x],n&&"get"in n&&(g=n.get(b,!0,l)),g===c&&(g=Q(b,d)),"normal"===g&&d in jc&&(g=jc[d]),e||l!==c?(j=parseFloat(g),e||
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
var e,l,g,j,n=b.getComputedStyle(c,null),x=c.style;
return n&&(e=n[d],""===e&&!f.contains(c.ownerDocument,c)&&(e=f.style(c,d)),ya.test(e)&&ic.test(d)&&(l=x.width,g=x.minWidth,j=x.maxWidth,x.minWidth=x.maxWidth=x.width=e,e=n.width,x.width=l,x.minWidth=g,x.maxWidth=j)),e
}:D.documentElement.currentStyle&&(Q=function(b,
c){
var d,f,e=b.currentStyle&&b.currentStyle[c],l=b.style;
return null==e&&l&&l[c]&&(e=l[c]),ya.test(e)&&!vd.test(c)&&(d=l.left,f=b.runtimeStyle&&b.runtimeStyle.left,f&&(b.runtimeStyle.left=b.currentStyle.left),l.left="fontSize"===c?"1em":e,e=l.pixelLeft+"px",l.left=d,f&&(b.runtimeStyle.left=f)),""===e?"auto":e
});
f.each(["height","width"],function(b,c){
f.cssHooks[c]={
get:function(b,d,e){
if(d)return 0===b.offsetWidth&&wd.test(Q(b,"display"))?f.swap(b,yd,function(){
return F(b,c,e)
}):F(b,c,e)
},set:function(b,
d,e){
return I(b,d,e?Xa(b,c,e,f.support.boxSizing&&"border-box"===f.css(b,"boxSizing")):0)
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
ic.test(b)||(f.cssHooks[b+c].set=I)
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
else for(e in b)M(e,b[e],d,g);
return l.join("&").replace(Ad,"+")
};
var qa,ka,Dd=/#.*$/,Ed=/^(.*?):[ \t]*([^\r\n]*)\r?$/mg,Fd=/^(?:GET|HEAD)$/,Gd=/^\/\//,lc=/\?/,Hd=/<script\b[^<]*(?:(?!<\/script>)<[^<]*)*<\/script>/gi,
Id=/([?&])_=[^&]*/,mc=/^([\w\+\.\-]+:)(?:\/\/([^\/?#:]*)(?::(\d+)|)|)/,nc=f.fn.load,Za={

},oc={

},pc=["*/"]+["*"];
try{
ka=yc.href
}catch(Rd){
ka=D.createElement("a"),ka.href="",ka=ka.href
}qa=mc.exec(ka.toLowerCase())||[];
f.fn.load=function(b,d,e){
if("string"!=typeof b&&nc)return nc.apply(this,arguments);
if(!this.length)return this;
var l,g,j,n=this,x=b.indexOf(" ");
return 0<=x&&(l=b.slice(x,b.length),b=b.slice(0,x)),f.isFunction(d)?(e=d,d=c):d&&"object"==typeof d&&(g="POST"),f.ajax({
url:b,type:g,dataType:"html",
data:d,complete:function(b,c){
e&&n.each(e,j||[b.responseText,c,b])
}
}).done(function(b){
j=arguments;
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
function e(b,d,m,j){
var p,q,t,C,B,K=d;
if(2!==F){
F=2;
x&&clearTimeout(x);
n=c;
g=j||"";
H.readyState=0<b?4:0;
if(m){
C=u;
j=H;
var U,R,E,J,L=C.contents,M=C.dataTypes,P=C.responseFields;
for(R in P)R in m&&(j[P[R]]=m[R]);
for(;
"*"===M[0];
)M.shift(),
U===c&&(U=C.mimeType||j.getResponseHeader("content-type"));
if(U)for(R in L)if(L[R]&&L[R].test(U)){
M.unshift(R);
break
}if(M[0]in m)E=M[0];
else{
for(R in m){
if(!M[0]||C.converters[R+" "+M[0]]){
E=R;
break
}J||(J=R)
}E=E||J
}C=m=E?(E!==M[0]&&M.unshift(E),m[E]):void 0
}if(200<=b&&300>b||304===b)if(u.ifModified&&(B=H.getResponseHeader("Last-Modified"),B&&(f.lastModified[l]=B),B=H.getResponseHeader("Etag"),B&&(f.etag[l]=B)),304===b)K="notmodified",p=!0;
else{
var G;
a:{
p=u;
q=C;
var O,K=p.dataTypes.slice();
m=K[0];
U=
{

};
R=0;
p.dataFilter&&(q=p.dataFilter(q,p.dataType));
if(K[1])for(G in p.converters)U[G.toLowerCase()]=p.converters[G];
for(;
t=K[++R];
)if("*"!==t){
if("*"!==m&&m!==t){
G=U[m+" "+t]||U["* "+t];
if(!G)for(O in U)if(B=O.split(" "),B[1]===t&&(G=U[m+" "+B[0]]||U["* "+B[0]])){
!0===G?G=U[O]:!0!==U[O]&&(t=B[0],K.splice(R--,0,t));
break
}if(!0!==G)if(G&&p["throws"])q=G(q);
else try{
q=G(q)
}catch(Q){
G={
state:"parsererror",error:G?Q:"No conversion from "+m+" to "+t
};
break a
}
}m=t
}G={
state:"success",data:q
}
}p=G;
K=p.state;

q=p.data;
t=p.error;
p=!t
}else if(t=K,!K||b)K="error",0>b&&(b=0);
H.status=b;
H.statusText=(d||K)+"";
p?N.resolveWith(v,[q,K,H]):N.rejectWith(v,[H,K,t]);
H.statusCode(I);
I=c;
z&&A.trigger("ajax"+(p?"Success":"Error"),[H,u,p?q:t]);
D.fireWith(v,[H,K]);
z&&(A.trigger("ajaxComplete",[H,u]),--f.active||f.event.trigger("ajaxStop"))
}
}"object"==typeof b&&(d=b,b=c);
d=d||{

};
var l,g,j,n,x,q,z,C,u=f.ajaxSetup({

},d),v=u.context||u,A=v!==u&&(v.nodeType||v instanceof f)?f(v):f.event,N=f.Deferred(),D=f.Callbacks("once memory"),
I=u.statusCode||{

},K={

},E={

},F=0,J="canceled",H={
readyState:0,setRequestHeader:function(b,c){
if(!F){
var d=b.toLowerCase();
b=E[d]=E[d]||b;
K[b]=c
}return this
},getAllResponseHeaders:function(){
return 2===F?g:null
},getResponseHeader:function(b){
var d;
if(2===F){
if(!j)for(j={

};
d=Ed.exec(g);
)j[d[1].toLowerCase()]=d[2];
d=j[b.toLowerCase()]
}return d===c?null:d
},overrideMimeType:function(b){
return F||(u.mimeType=b),this
},abort:function(b){
return b=b||J,n&&n.abort(b),e(0,b),this
}
};
N.promise(H);
H.success=H.done;

H.error=H.fail;
H.complete=D.add;
H.statusCode=function(b){
if(b){
var c;
if(2>F)for(c in b)I[c]=[I[c],b[c]];
else c=b[H.status],H.always(c)
}return this
};
u.url=((b||u.url)+"").replace(Dd,"").replace(Gd,qa[1]+"//");
u.dataTypes=f.trim(u.dataType||"*").toLowerCase().split(fa);
null==u.crossDomain&&(q=mc.exec(u.url.toLowerCase())||!1,u.crossDomain=q&&q.join(":")+(q[3]?"":"http:"===q[1]?80:443)!==qa.join(":")+(qa[3]?"":"http:"===qa[1]?80:443));
u.data&&u.processData&&"string"!=typeof u.data&&(u.data=f.param(u.data,
u.traditional));
na(Za,u,d,H);
if(2===F)return H;
z=u.global;
u.type=u.type.toUpperCase();
u.hasContent=!Fd.test(u.type);
z&&0===f.active++&&f.event.trigger("ajaxStart");
if(!u.hasContent&&(u.data&&(u.url+=(lc.test(u.url)?"&":"?")+u.data,delete u.data),l=u.url,!1===u.cache)){
q=f.now();
var L=u.url.replace(Id,"$1_="+q);
u.url=L+(L===u.url?(lc.test(u.url)?"&":"?")+"_="+q:"")
}(u.data&&u.hasContent&&!1!==u.contentType||d.contentType)&&H.setRequestHeader("Content-Type",u.contentType);
u.ifModified&&(l=l||u.url,
f.lastModified[l]&&H.setRequestHeader("If-Modified-Since",f.lastModified[l]),f.etag[l]&&H.setRequestHeader("If-None-Match",f.etag[l]));
H.setRequestHeader("Accept",u.dataTypes[0]&&u.accepts[u.dataTypes[0]]?u.accepts[u.dataTypes[0]]+("*"!==u.dataTypes[0]?", "+pc+";
 q=0.01":""):u.accepts["*"]);
for(C in u.headers)H.setRequestHeader(C,u.headers[C]);
if(!u.beforeSend||!1!==u.beforeSend.call(v,H,u)&&2!==F){
J="abort";
for(C in{
success:1,error:1,complete:1
})H[C](u[C]);
if(n=na(oc,u,d,H)){
H.readyState=1;
z&&A.trigger("ajaxSend",
[H,u]);
u.async&&0<u.timeout&&(x=setTimeout(function(){
H.abort("timeout")
},u.timeout));
try{
F=1,n.send(K,e)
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
var qc=[],Jd=/\?/,Va=/(=)\?(?=&|$)|\?\?/,Kd=f.now();
f.ajaxSetup({
jsonp:"callback",jsonpCallback:function(){
var b=qc.pop()||f.expando+"_"+Kd++;
return this[b]=!0,b
}
});
f.ajaxPrefilter("json jsonp",function(d,e,l){
var g,j,n,x=d.data,q=d.url,u=!1!==d.jsonp,C=u&&Va.test(q),
z=u&&!C&&"string"==typeof x&&!(d.contentType||"").indexOf("application/x-www-form-urlencoded")&&Va.test(x);
if("jsonp"===d.dataTypes[0]||C||z)return g=d.jsonpCallback=f.isFunction(d.jsonpCallback)?d.jsonpCallback():d.jsonpCallback,j=b[g],C?d.url=q.replace(Va,"$1"+g):z?d.data=x.replace(Va,"$1"+g):u&&(d.url+=(Jd.test(q)?"&":"?")+d.jsonp+"="+g),d.converters["script json"]=function(){
return n||f.error(g+" was not called"),n[0]
},d.dataTypes[0]="json",b[g]=function(){
n=arguments
},l.always(function(){
b[g]=
j;
d[g]&&(d.jsonpCallback=e.jsonpCallback,qc.push(g));
n&&f.isFunction(j)&&j(n[0]);
n=j=c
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
var j,n,x=d.xhr();
d.username?x.open(d.type,d.url,d.async,d.username,d.password):x.open(d.type,d.url,d.async);
if(d.xhrFields)for(n in d.xhrFields)x[n]=
d.xhrFields[n];
d.mimeType&&x.overrideMimeType&&x.overrideMimeType(d.mimeType);
!d.crossDomain&&!l["X-Requested-With"]&&(l["X-Requested-With"]="XMLHttpRequest");
try{
for(n in l)x.setRequestHeader(n,l[n])
}catch(q){

}x.send(d.hasContent&&d.data||null);
e=function(b,l){
var n,q,t,u,C;
try{
if(e&&(l||4===x.readyState))if(e=c,j&&(x.onreadystatechange=f.noop,ub&&delete ra[j]),l)4!==x.readyState&&x.abort();
else{
n=x.status;
t=x.getAllResponseHeaders();
u={

};
(C=x.responseXML)&&C.documentElement&&(u.xml=C);
try{
u.text=
x.responseText
}catch(z){

}try{
q=x.statusText
}catch(v){
q=""
}!n&&d.isLocal&&!d.crossDomain?n=u.text?200:404:1223===n&&(n=204)
}
}catch(B){
l||g(-1,B)
}u&&g(n,q,u,t)
};
d.async?4===x.readyState?setTimeout(e,0):(j=++Ld,ub&&(ra||(ra={

},f(b).unload(ub)),ra[j]=e),x.onreadystatechange=e):e()
},abort:function(){
e&&e(0,1)
}
}
}
});
var Aa,Wa,Md=/^(?:toggle|show|hide)$/,Nd=RegExp("^(?:([-+])=|)("+Ea+")([a-z%]*)$","i"),Od=/queueHooks$/,Ba=[function(b,c,d){
var e,l,g,j,n,x,q=this,u=b.style,C={

},z=[],v=b.nodeType&&N(b);
d.queue||
(n=f._queueHooks(b,"fx"),null==n.unqueued&&(n.unqueued=0,x=n.empty.fire,n.empty.fire=function(){
n.unqueued||x()
}),n.unqueued++,q.always(function(){
q.always(function(){
n.unqueued--;
f.queue(b,"fx").length||n.empty.fire()
})
}));
1===b.nodeType&&("height"in c||"width"in c)&&(d.overflow=[u.overflow,u.overflowX,u.overflowY],"inline"===f.css(b,"display")&&"none"===f.css(b,"float")&&(!f.support.inlineBlockNeedsLayout||"inline"===P(b.nodeName)?u.display="inline-block":u.zoom=1));
d.overflow&&(u.overflow="hidden",
f.support.shrinkWrapBlocks||q.done(function(){
u.overflow=d.overflow[0];
u.overflowX=d.overflow[1];
u.overflowY=d.overflow[2]
}));
for(e in c)l=c[e],Md.exec(l)&&(delete c[e],l!==(v?"hide":"show")&&z.push(e));
if(l=z.length){
g=f._data(b,"fxshow")||f._data(b,"fxshow",{

});
v?f(b).show():q.done(function(){
f(b).hide()
});
q.done(function(){
var c;
f.removeData(b,"fxshow",!0);
for(c in C)f.style(b,c,C[c])
});
for(e=0;
e<l;
e++)c=z[e],j=q.createTween(c,v?g[c]:0),C[c]=g[c]||f.style(b,c),c in g||(g[c]=j.start,v&&(j.end=j.start,
j.start="width"===c||"height"===c?1:0))
}
}],ta={
"*":[function(b,c){
var d,e,l=this.createTween(b,c),g=Nd.exec(c),j=l.cur(),n=+j||0,x=1,q=20;
if(g){
d=+g[2];
e=g[3]||(f.cssNumber[b]?"":"px");
if("px"!==e&&n){
n=f.css(l.elem,b,!0)||d||1;
do x=x||".5",n/=x,f.style(l.elem,b,n+e);
while(x!==(x=l.cur()/j)&&1!==x&&--q)
}l.unit=e;
l.start=n;
l.end=g[1]?n+(g[1]+1)*d:d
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
return this.filter(N).css("opacity",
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
var c=!0,d=null!=b&&b+"queueHooks",g=f.timers,j=f._data(this);
if(d)j[d]&&j[d].stop&&l(j[d]);
else for(d in j)j[d]&&
j[d].stop&&Od.test(d)&&l(j[d]);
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
var d,e,l,g,j,n,x,q={
top:0,left:0
},u=this[0],C=u&&u.ownerDocument;
if(C)return(e=C.body)===u?f.offset.bodyOffset(u):(d=C.documentElement,f.contains(d,u)?("undefined"!=typeof u.getBoundingClientRect&&(q=u.getBoundingClientRect()),l=Cb(C),g=d.clientTop||e.clientTop||0,j=d.clientLeft||e.clientLeft||0,n=l.pageYOffset||d.scrollTop,x=l.pageXOffset||d.scrollLeft,{
top:q.top+n-g,left:q.left+x-j
}):q)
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
var l=f(b),g=l.offset(),j=f.css(b,"top"),n=f.css(b,"left"),x={

},q={

},u,C;
("absolute"===e||"fixed"===e)&&-1<f.inArray("auto",[j,n])?(q=l.position(),u=q.top,C=q.left):(u=parseFloat(j)||0,C=parseFloat(n)||0);
f.isFunction(c)&&(c=c.call(b,d,g));
null!=
c.top&&(x.top=c.top-g.top+u);
null!=c.left&&(x.left=c.left-g.left+C);
"using"in c?c.using.call(b,x):l.css(x)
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
this.offsetParent||D.body;
b&&!rc.test(b.nodeName)&&"static"===f.css(b,"position");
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
return f.access(this,function(b,l,g){
var j=Cb(b);
if(g===c)return j?d in j?j[d]:j.document.documentElement[l]:b[l];
j?j.scrollTo(e?f(j).scrollLeft():g,e?g:f(j).scrollTop()):b[l]=g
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
var j=arguments.length&&(e||"boolean"!=typeof l),n=e||(!0===l||!0===g?"margin":"border");
return f.access(this,function(d,e,l){
var g;
return f.isWindow(d)?d.document.documentElement["client"+b]:9===d.nodeType?(g=d.documentElement,Math.max(d.body["scroll"+b],g["scroll"+b],d.body["offset"+b],g["offset"+b],g["client"+b])):l===c?f.css(d,e,l,n):f.style(d,e,l,n)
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
d=window.navigator.vendor;
-1<navigator.userAgent.indexOf("Chrome")&&null==c?ig.ua.mobile&&null!==b&&void 0!==b&&"Google Inc."===d&&$(window)&&(c=document.getElementById("scrollDown"),c.src="media/graphics/orientate/scroll_down.png",c.style.height="40%",c.style.width="20%",c.style.backgroundColor="rgba(11,156,49,0.4)",0==window.orientation&&$("#scrollDown").hide(),90==Math.abs(window.orientation)&&(c=document.body.offsetHeight,
c<minHeight&&(minHeight=c),c=portraitMode?document.getElementById("orientate"):document.getElementById("game"),b=document.getElementById("tempdiv"),c=c.clientHeight+b.clientHeight,console.log(c+","+minHeight),c>minHeight?$("#scrollDown").hide():$("#scrollDown").show()),$(window).on("orientationchange",function(){
0==window.orientation&&$("#scrollDown").hide();
Math.abs(window.orientation);
$("#scrollDown").show();
0==window.orientation&&$("#scrollDown").hide()
}),window.addEventListener("resize",function(){
0==
window.orientation&&$("#scrollDown").hide();
if(90==Math.abs(window.orientation)){
var b=portraitMode?document.getElementById("orientate"):document.getElementById("game"),c=document.getElementById("tempdiv");
b.clientHeight+c.clientHeight>minHeight?$("#scrollDown").hide():$("#scrollDown").show()
}
})):$("#tempdiv").hide()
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
g++)if(e=c[g].e,c[g].m.length&&"object"===typeof c[g].m)for(var v=0,A=c[g].m.length;
v<A;
v++)if(d=c[g].m[v],""!==b.canPlayType(d)){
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
}catch(q){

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
var j="undefined"===typeof c.createGain?c.createGainNode():c.createGain();
j.gain.value=1;
j.connect(c.destination)
}var v=function(){
this._volume=1;
this._muted=!1;
this.usingWebAudio=d;
this.noAudio=e;
this._howls=[]
};
v.prototype={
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
var A=new v,v=null;
if(!e)var v=new Audio,q={
mp3:!!v.canPlayType("audio/mpeg;
").replace(/^no$/,""),opus:!!v.canPlayType('audio/ogg;
 codecs="opus"').replace(/^no$/,""),ogg:!!v.canPlayType('audio/ogg;
 codecs="vorbis"').replace(/^no$/,""),wav:!!v.canPlayType('audio/wav;
 codecs="1"').replace(/^no$/,""),m4a:!!(v.canPlayType("audio/x-m4a;
")||v.canPlayType("audio/aac;
")).replace(/^no$/,
""),mp4:!!(v.canPlayType("audio/x-mp4;
")||v.canPlayType("audio/aac;
")).replace(/^no$/,""),weba:!!v.canPlayType('audio/webm;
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
A._howls.push(this);
this.load()
};
z.prototype={
load:function(){
var d=this,g=null;
if(!e){
for(var j=0;
j<d._urls.length;
j++){
var C,z;
if(d._format)C=d._format;
else if(z=d._urls[j].toLowerCase().split("?")[0],C=
(C=z.match(/.+\.([^?]+)(\?|$)/))&&2<=C.length?C:z.match(/data\:audio\/([^?]+);
/))C=C[1];
else{
d.on("loaderror");
return
}if(q[C]){
g=d._urls[j];
break
}
}if(g){
d._src=g;
if(d._webAudio){
var v=g;
if(v in b)d._duration=b[v].duration,u(d);
else{
var I=new XMLHttpRequest;
I.open("GET",v,!0);
I.responseType="arraybuffer";
I.onload=function(){
c.decodeAudioData(I.response,function(c){
c&&(b[v]=c,u(d,c))
},function(){
d.on("loaderror")
})
};
I.onerror=function(){
d._webAudio&&(d._buffer=!0,d._webAudio=!1,d._audioNode=[],delete d._gainNode,
d.load())
};
try{
I.send()
}catch(Xa){
I.onerror()
}
}
}else{
var F=new Audio;
d._audioNode.push(F);
F.src=g;
F._pos=0;
F.preload="auto";
F.volume=A._muted?0:d._volume*A.volume();
b[g]=d;
var P=function(){
d._duration=Math.ceil(10*F.duration)/10;
0===Object.getOwnPropertyNames(d._sprite).length&&(d._sprite={
_default:[0,1E3*d._duration]
});
d._loaded||(d._loaded=!0,d.on("load"));
d._autoplay&&d.play();
F.removeEventListener("canplaythrough",P,!1)
};
F.addEventListener("canplaythrough",P,!1);
F.load()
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
var q=0<j._pos?j._pos:g._sprite[d][0]/1E3,u=g._sprite[d][1]/1E3-j._pos,z=!(!g._loop&&!g._sprite[d][2]),v="string"===typeof e?e:
Math.round(Date.now()*Math.random())+"",F,P={
id:v,sprite:d,loop:z
};
F=setTimeout(function(){
!g._webAudio&&z&&g.stop(P.id,P.timer).play(d,P.id);
g._webAudio&&!z&&(g._nodeById(P.id).paused=!0,g._nodeById(P.id)._pos=0);
!g._webAudio&&!z&&g.stop(P.id,P.timer);
g.on("end",v)
},1E3*u);
g._onendTimer.push(F);
P.timer=g._onendTimer[g._onendTimer.length-1];
if(g._webAudio){
F=g._sprite[d][0]/1E3;
var M=g._sprite[d][1]/1E3;
j.id=v;
j.paused=!1;
F=[z,F,M];
M=g._nodeById(v);
M.bufferSource=c.createBufferSource();
M.bufferSource.buffer=
b[g._src];
M.bufferSource.connect(M.panner);
M.bufferSource.loop=F[0];
F[0]&&(M.bufferSource.loopStart=F[1],M.bufferSource.loopEnd=F[1]+F[2]);
M.bufferSource.playbackRate.value=g._rate;
g._playStart=c.currentTime;
j.gain.value=g._volume;
"undefined"===typeof j.bufferSource.start?j.bufferSource.noteGrainOn(0,q,u):j.bufferSource.start(0,q,u)
}else if(4===j.readyState)j.id=v,j.currentTime=q,j.muted=A._muted,j.volume=g._volume*A.volume(),setTimeout(function(){
j.play()
},0);
else{
g._clearEndTimer(F);
var za=d,na=
e,sa=function(){
g.play(za,na);
j.removeEventListener("canplaythrough",sa,!1)
};
j.addEventListener("canplaythrough",sa,!1);
return g
}g.on("play");
"function"===typeof e&&e(v);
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
b*A.volume());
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
var j=this,q=Math.abs(b-c),u=b>c?"down":"up",q=q/0.01,z=d/q;
if(!j._loaded)return j.on("load",function(){
j.fade(b,c,d,e,g)
}),j;
j.volume(b,g);
for(var v=1;
v<=q;
v++)(function(){
var b=Math.round(1E3*(j._volume+("up"===u?0.01:-0.01)*v))/1E3;
setTimeout(function(){
j.volume(b,g);
b===c&&e&&e()
},z*v)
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
c=A._howls.indexOf(this);
null!==c&&0<=c&&A._howls.splice(c,1);
delete b[this._src]
}
};
if(d)var u=function(b,c){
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
Howler:A,Howl:z
}
});
"undefined"!==typeof exports&&(exports.Howler=A,exports.Howl=z);
window.Howler=A;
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
},getImagePixels:function(b,c,d,e,g){
var j=ig.$new("canvas");
j.width=b.width;
j.height=b.height;
var v=j.getContext("2d");
ig.System.SCALE.CRISP(j,v);
var A=ig.getVendorAttribute(v,"backingStorePixelRatio")||1;
ig.normalizeVendorAttribute(v,"getImageDataHD");
var K=b.width/A,I=b.height/A;
j.width=Math.ceil(K);
j.height=Math.ceil(I);
v.drawImage(b,
0,0,K,I);
return 1===A?v.getImageData(c,d,e,g):v.getImageDataHD(c,d,e,g)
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
var l=function(){
g[j]&&(b.requestAnimationFrame(l,d),c())
};
b.requestAnimationFrame(l,d);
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
var j=!1,v=/xyz/.test(function(){
xyz
})?/\bparent\b/:
/.*/;
b.ig.Class=function(){

};
var A=function(b){
var c=this.prototype,d={

},e;
for(e in b)"function"==typeof b[e]&&"function"==typeof c[e]&&v.test(b[e])?(d[e]=c[e],c[e]=function(b,c){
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
for(var n in c)g[n]="function"==typeof c[n]&&"function"==typeof e[n]&&v.test(c[n])?function(b,c){
return function(){
var d=this.parent;
this.parent=e[b];
var g=c.apply(this,arguments);
this.parent=d;
return g
}
}(n,c[n]):c[n];
d.prototype=g;
d.constructor=d;
d.extend=b.ig.Class.extend;
d.inject=A;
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
for(var j=g.getContext("2d"),v=j.getImageData(0,0,c,d),A=0;
A<d;
A++)for(var q=0;
q<c;
q++){
var z=4*(Math.floor(A/b)*this.width+Math.floor(q/b)),u=4*(A*c+q);
v.data[u]=e.data[z];
v.data[u+1]=e.data[z+1];
v.data[u+2]=e.data[z+2];
v.data[u+3]=e.data[z+3]
}j.putImageData(v,0,0);
this.data=
g
},draw:function(b,c,d,e,g,j){
if(this.loaded){
var v=ig.system.scale;
g=(g?g:this.width)*v;
j=(j?j:this.height)*v;
ig.system.context.drawImage(this.data,d?d*v:0,e?e*v:0,g,j,ig.system.getDrawPos(b),ig.system.getDrawPos(c),g,j);
ig.Image.drawCount++
}
},drawTile:function(b,c,d,e,g,j,v){
g=g?g:e;
if(this.loaded&&!(e>this.width||g>this.height)){
var A=ig.system.scale,q=Math.floor(e*A),z=Math.floor(g*A),u=j?-1:1,l=v?-1:1;
if(j||v)ig.system.context.save(),ig.system.context.scale(u,l);
ig.system.context.drawImage(this.data,
Math.floor(d*e)%this.width*A,Math.floor(d*e/this.width)*g*A,q,z,ig.system.getDrawPos(b)*u-(j?q:0),ig.system.getDrawPos(c)*l-(v?z:0),q,z);
(j||v)&&ig.system.context.restore();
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
d&&(j.addEventListener("canplaythrough",function A(c){
j.removeEventListener("canplaythrough",A,!1);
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

},voSoundsToLoad:[],sfxSoundsToLoad:[{
name:"staticSound",path:"media/audio/play/static"
},{
name:"openingSound",path:"media/audio/opening/opening"
},{
name:"kittyopeningSound",path:"media/audio/opening/kittyopening"
},
{
name:"tile",path:"media/audio/game/key"
},{
name:"check",path:"media/audio/game/check"
},{
name:"win",path:"media/audio/game/win2"
},{
name:"wrong",path:"media/audio/game/wrong"
},{
name:"click",path:"media/audio/game/click3"
},{
name:"gameStart",path:"media/audio/game/start2"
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
this.bgmPlaying&&(ig.ua.mobile?(this.pausePosition=
this.jukebox.player.pause(),this.jukebox.player.setVolume(0.01)):(ig.music.pause(),ig.music.volume=0),this.bgmPlaying=!1)
},playBackgroundMusic:function(){
this.bgmPlaying||(ig.ua.mobile?(this.pausePosition?this.jukebox.player.resume(this.pausePosition):this.jukebox.player.play(this.jukebox.player.settings.spritemap.music.start,!0),this.jukebox.player.setVolume(1)):(ig.music.play(),ig.music.volume=1),this.bgmPlaying=!0)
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
this.muted&&(this._unMuteSounds(),this.playBackgroundMusic(),this.muted=!1)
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
ig.music.add("media/audio/game/bossa_17s.*",
"background")
},setupJukebox:function(){
ig.ua.mobile&&(this.jukebox=new ig.Jukebox)
},forceLoopBGM:function(){
!this.forceMuted&&this.jukebox&&this.jukebox.player&&(this.jukebox.player.getCurrentTime()||this.jukebox.player.resume(),this.jukebox.player.settings.spritemap.music&&this.jukebox.player.settings.spritemap.music.loop?this.jukebox.player.getCurrentTime()>this.jukebox.player.settings.spritemap.music.end&&this.jukebox.player.resume(this.jukebox.player.settings.spritemap.music.start):this.jukebox.player.isPlaying&&
this.jukebox.player.isPlaying.loop?this.jukebox.player.getCurrentTime()>this.jukebox.player.isPlaying.end&&this.jukebox.player.resume(this.jukebox.player.isPlaying.start):this.jukebox.player.backgroundMusic&&this.jukebox.player.backgroundMusic.loop&&this.jukebox.player.getCurrentTime()>this.jukebox.player.backgroundMusic.end&&this.jukebox.player.resume(this.jukebox.player.backgroundMusic.start))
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
ig.main=function(b,c,d,e,g,j,v){
ig.system=new ig.System(b,d,e,g,j||1);
ig.input=new ig.Input;
ig.soundManager=new ig.SoundManager;
ig.music=new ig.Music;
ig.ready=!0;
ig.soundHandler=new ig.SoundHandler;
(new (v||ig.Loader)(c,ig.resources)).load()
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
},trace:function(b,c,g,j,v,A){
var q={
collision:{
x:!1,y:!1,slope:!1
},pos:{
x:b,y:c
},tile:{
x:0,y:0
}
},z=Math.ceil(Math.max(Math.abs(g),Math.abs(j))/this.tilesize);
if(1<z)for(var u=g/z,l=j/z,n=0;
n<z&&(u||l)&&!(this._traceStep(q,
b,c,u,l,v,A,g,j,n),b=q.pos.x,c=q.pos.y,q.collision.x&&(g=u=0),q.collision.y&&(j=l=0),q.collision.slope);
n++);
else this._traceStep(q,b,c,g,j,v,A,g,j,0);
return q
},_traceStep:function(b,c,g,j,v,A,q,z,u,l){
b.pos.x+=j;
b.pos.y+=v;
var n=0;
if(j){
var x=0<j?A:0,C=0>j?this.tilesize:0,n=Math.max(Math.floor(g/this.tilesize),0),N=Math.min(Math.ceil((g+q)/this.tilesize),this.height);
j=Math.floor((b.pos.x+x)/this.tilesize);
var K=Math.floor((c+x)/this.tilesize);
if(0<l||j==K||0>K||K>=this.width)K=-1;
if(0<=j&&j<this.width)for(var I=
n;
I<N&&!(-1!=K&&(n=this.data[I][K],1<n&&n<=this.lastSlope&&this._checkTileDef(b,n,c,g,z,u,A,q,K,I)));
I++)if(n=this.data[I][j],1==n||n>this.lastSlope||1<n&&this._checkTileDef(b,n,c,g,z,u,A,q,j,I)){
if(1<n&&n<=this.lastSlope&&b.collision.slope)break;
b.collision.x=!0;
b.tile.x=n;
c=b.pos.x=j*this.tilesize-x+C;
z=0;
break
}
}if(v){
x=0<v?q:0;
v=0>v?this.tilesize:0;
n=Math.max(Math.floor(b.pos.x/this.tilesize),0);
C=Math.min(Math.ceil((b.pos.x+A)/this.tilesize),this.width);
I=Math.floor((b.pos.y+x)/this.tilesize);

N=Math.floor((g+x)/this.tilesize);
if(0<l||I==N||0>N||N>=this.height)N=-1;
if(0<=I&&I<this.height)for(j=n;
j<C&&!(-1!=N&&(n=this.data[N][j],1<n&&n<=this.lastSlope&&this._checkTileDef(b,n,c,g,z,u,A,q,j,N)));
j++)if(n=this.data[I][j],1==n||n>this.lastSlope||1<n&&this._checkTileDef(b,n,c,g,z,u,A,q,j,I)){
if(1<n&&n<=this.lastSlope&&b.collision.slope)break;
b.collision.y=!0;
b.tile.y=n;
b.pos.y=I*this.tilesize-x+v;
break
}
}
},_checkTileDef:function(b,c,g,j,v,A,q,z,u,l){
var n=this.tiledef[c];
if(!n)return!1;
c=(n[2]-
n[0])*this.tilesize;
var x=(n[3]-n[1])*this.tilesize,C=n[4];
q=g+v+(0>x?q:0)-(u+n[0])*this.tilesize;
z=j+A+(0<c?z:0)-(l+n[1])*this.tilesize;
if(0<c*z-x*q){
if(0>v*-x+A*c)return C;
u=Math.sqrt(c*c+x*x);
l=x/u;
u=-c/u;
var N=q*l+z*u,n=l*N,N=u*N;
if(n*n+N*N>=v*v+A*A)return C||0.5>c*(z-A)-x*(q-v);
b.pos.x=g+v-n;
b.pos.y=j+A-N;
b.collision.slope={
x:c,y:x,nx:l,ny:u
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
var g=d/this.tilesize/ig.system.scale+1,j=e/this.tilesize/ig.system.scale+1,v=b*this.chunkSize/ig.system.scale%this.tilesize,A=c*this.chunkSize/ig.system.scale%this.tilesize;
b=Math.floor(b*this.chunkSize/this.tilesize/ig.system.scale);
c=Math.floor(c*this.chunkSize/this.tilesize/ig.system.scale);
var q=ig.$new("canvas");
q.width=d;
q.height=e;
d=ig.system.context;
ig.system.context=q.getContext("2d");
for(e=0;
e<g;
e++)for(var z=0;
z<j;
z++)if(e+b<this.width&&z+c<this.height){
var u=this.data[z+c][e+b];

u&&this.tiles.drawTile(e*this.tilesize-v,z*this.tilesize-A,u-1,this.tilesize)
}ig.system.context=d;
return q
},draw:function(){
this.tiles.loaded&&this.enabled&&(this.preRender?this.drawPreRendered():this.drawTiled())
},drawPreRendered:function(){
this.preRenderedChunks||this.preRenderMapToChunks();
var b=ig.system.getDrawPos(this.scroll.x),c=ig.system.getDrawPos(this.scroll.y);
this.repeat&&(b%=this.width*this.tilesize*ig.system.scale,c%=this.height*this.tilesize*ig.system.scale);
var d=Math.max(Math.floor(b/
this.chunkSize),0),e=Math.max(Math.floor(c/this.chunkSize),0),g=Math.ceil((b+ig.system.realWidth)/this.chunkSize),j=Math.ceil((c+ig.system.realHeight)/this.chunkSize),v=this.preRenderedChunks[0].length,A=this.preRenderedChunks.length;
this.repeat||(g=Math.min(g,v),j=Math.min(j,A));
for(var q=0;
e<j;
e++){
for(var z=0,u=d;
u<g;
u++){
var l=this.preRenderedChunks[e%A][u%v],n=-b+u*this.chunkSize-z,x=-c+e*this.chunkSize-q;
ig.system.context.drawImage(l,n,x);
ig.Image.drawCount++;
this.debugChunks&&(ig.system.context.strokeStyle=
"#f0f",ig.system.context.strokeRect(n,x,this.chunkSize,this.chunkSize));
this.repeat&&l.width<this.chunkSize&&n+l.width<ig.system.realWidth&&(z=this.chunkSize-l.width,g++)
}this.repeat&&l.height<this.chunkSize&&x+l.height<ig.system.realHeight&&(q=this.chunkSize-l.height,j++)
}
},drawTiled:function(){
for(var b=0,c=null,d=(this.scroll.x/this.tilesize).toInt(),e=(this.scroll.y/this.tilesize).toInt(),g=this.scroll.x%this.tilesize,j=this.scroll.y%this.tilesize,v=-g-this.tilesize,g=ig.system.width+this.tilesize-
g,A=ig.system.height+this.tilesize-j,q=-1,j=-j-this.tilesize;
j<A;
q++,j+=this.tilesize){
var z=q+e;
if(z>=this.height||0>z){
if(!this.repeat)continue;
z=0<z?z%this.height:(z+1)%this.height+this.height-1
}for(var u=-1,l=v;
l<g;
u++,l+=this.tilesize){
b=u+d;
if(b>=this.width||0>b){
if(!this.repeat)continue;
b=0<b?b%this.width:(b+1)%this.width+this.width-1
}if(b=this.data[z][b])(c=this.anims[b-1])?c.draw(l,j):this.tiles.drawTile(l,j,b-1,this.tilesize)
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

},g=Math.floor(d.pos.y/this.cellSize),j=Math.floor((d.pos.x+d.size.x)/this.cellSize)+1,v=Math.floor((d.pos.y+d.size.y)/this.cellSize)+1,A=Math.floor(d.pos.x/this.cellSize);
A<j;
A++)for(var q=g;
q<v;
q++)if(b[A])if(b[A][q]){
for(var z=b[A][q],u=0;
u<z.length;
u++)d.touches(z[u])&&!e[z[u].id]&&(e[z[u].id]=!0,ig.Entity.checkPair(d,z[u]));
z.push(d)
}else b[A][q]=[d];
else b[A]={

},b[A][q]=[d]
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
j=g.getContext("2d"),v=c.tiles.width*e,A=c.tiles.height*e,q=v/c.tilesize;
j.drawImage(c.tiles.data,0,0,v,A,0,0,q,A/c.tilesize);
j=ig.$new("canvas");
j.width=c.width*e;
j.height=c.height*e;
var z=j.getContext("2d");
ig.game.clearColor&&(z.fillStyle=ig.game.clearColor,z.fillRect(0,0,v,A));
for(A=v=0;
A<c.width;
A++)for(var u=0;
u<c.height;
u++)(v=c.data[u][A])&&z.drawImage(g,Math.floor((v-1)*e%q),Math.floor((v-1)*e/q)*e,e,e,A*e,u*e,e,e);
g=ig.$new("div");
g.className="ig_debug_map_container";
g.style.width=c.width*
e+"px";
g.style.height=c.height*e+"px";
q=ig.$new("div");
q.className="ig_debug_map_screen";
q.style.width=ig.system.width/c.tilesize*e-2+"px";
q.style.height=ig.system.height/c.tilesize*e-2+"px";
this.mapScreens[d]=q;
g.appendChild(j);
g.appendChild(q);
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
splashDesktop:new ig.Image("media/graphics/splash/desktop/cover.jpg"),splashMobile:new ig.Image("media/graphics/splash/mobile/cover.jpg"),starholder:new ig.Image("media/graphics/sprites/home/starbase.png"),star:new ig.Image("media/graphics/sprites/home/star.png"),ldText:new ig.Image("media/graphics/sprites/home/loading.png"),j:3,counter:0,init:function(b,c){
this.parent(b,
c);
ig.ua.mobile&&_SETTINGS.Ad.Mobile.Preroll.Enabled&&MobileAdInGamePreroll.Initialize()
},drawer:function(b,c,d,e,g,j){
ig.system.context.drawImage(b.data,b.width/c*d,0,b.width/c,b.height,e+(b.width/c-b.width/c*j)/2,g+(b.height-b.height*j)/2,b.width/c*j,b.height*j)
},end:function(){
this.parent();
var b=0<=document.URL.indexOf("localhost")?500:3E3;
window.setTimeout("ig.system.setGame(MyGame)",b)
},setupCustomAnimation:function(){
this.customAnim=new ig.Animation(this.customAnim,0.05,[0,1,2,3,4,5]);
this.customAnim.currentFrame=
0;
ig.loadingScreen=this;
ig.loadingScreen.animationTimer=window.setInterval("ig.loadingScreen.animate()",100)
},animate:function(){
this.customAnim.currentFrame<this.customAnim.sequence.length?this.customAnim.currentFrame++:this.customAnim.currentFrame=0;
this.customAnim.gotoFrame(this.customAnim.currentFrame)
},draw:function(){
this._drawStatus+=(this.status-this._drawStatus)/5;
this.stat=5*(this.status/1);
ig.system.context.fillStyle="#000";
ig.system.context.fillRect(0,0,ig.system.width,ig.system.height);

var b=0.68*ig.system.height,c=0.83*ig.system.height;
ig.ua.mobile?this.splashMobile.draw(0,0):this.splashDesktop.draw(0,0);
for(var d=0;
5>d;
d++)if(this.drawer(this.starholder,1,0,240-(5*(this.star.width+3)-3)/2+(this.star.width+3)*d,b,1),this.stat>=d){
var e=1;
this.stat<d+1&&(e=this.stat-d);
this.drawer(this.star,1,0,240-(5*(this.star.width+3)-3)/2+(this.star.width+3)*d,b,e)
}this.counter++;
9<this.counter&&(this.counter=0,this.j--);
0>this.j&&(this.j=3);
ig.system.context.drawImage(this.ldText.data,0,0,
this.ldText.width-28/3*this.j,this.ldText.height,240-this.ldText.width/2,c,this.ldText.width-28/3*this.j,this.ldText.height);
ig.system.context.font="16px berlin";
ig.system.context.fillText(_STRINGS.Splash.Loading,-200,-200)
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

},v={

},A=0,q=!1,z=!1,u=!1;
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
u=b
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
A=0;
-1==b.tweens.indexOf(this)&&b.tweens.push(this);
z=!0;
q=new ig.Timer;
for(var d in c)this.initEnd(d,c,j);
for(d in j)this.initStart(d,j,b,g),this.initDelta(d,v,b,j)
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
if(!z)return!1;
if(this.delay){
if(q.delta()<this.delay)return;
this.delay=0;
q.reset()
}if(this.paused||this.complete)return!1;
var c=(q.delta()+A)/this.duration,c=1<c?1:c,d=this.easing(c);
for(property in v)this.propUpdate(property,b,g,v,d);
if(1<=c){
if(0==this.loopNum||
!this.loop){
this.complete=!0;
if(this.onComplete)this.onComplete();
u&&u.start();
return!1
}if(this.loop==ig.Tween.Loop.Revert){
for(property in g)this.propSet(property,g,b);
A=0;
q.reset();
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
for(property in j)this.initDelta(property,v,b,j);
A=0;
q.reset();
-1!=this.loopNum&&this.loopNum--
}
}
};
this.pause=function(){
this.paused=!0;
A+=q.delta()
};
this.resume=function(){
this.paused=
!1;
q.reset()
};
this.stop=function(b){
b&&(this.loop=this.complete=this.paused=!1,A+=d,this.update());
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
resources:["media/audio/game/bossa_17s.mp3","media/audio/game/bossa_17s.ogg"],autoplay:"music",spritemap:{
music:{
start:0,end:16.77,loop:!0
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
var j=window.innerHeight/mobileHeight,v=window.innerWidth/mobileWidth;
$("#"+g.id).css("left",this.pos.x*v);
$("#"+g.id).css("top",this.pos.y*j);
$("#"+g.id).css("width",this.size.x*v);
$("#"+g.id).css("height",this.size.y*j)
}else j=w/2-destW/2,v=h/2-destH/2,console.log(j,v),$("#"+g.id).css("left",j+this.pos.x*multiplier),$("#"+g.id).css("top",v+this.pos.y*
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
var j=window.innerHeight/mobileHeight,v=window.innerWidth/
mobileWidth;
$("#"+g.id).css("left",this.pos.x*v);
$("#"+g.id).css("top",this.pos.y*j);
$("#"+g.id).css("width",this.size.x*v);
$("#"+g.id).css("height",this.size.y*j)
}else j=w/2-destW/2,v=h/2-destH/2,console.log(j,v),$("#"+g.id).css("left",j+this.pos.x*multiplier),$("#"+g.id).css("top",v+this.pos.y*multiplier),$("#"+g.id).css("width",this.size.x*multiplier),$("#"+g.id).css("height",this.size.y*multiplier);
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
gravityFactor:0,tweened:!1,sc:0.3,logo:new ig.AnimationSheet("media/graphics/sprites/home/moregames.png",87,82),size:{
x:87,y:82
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
},update:function(){
this.parent();
!1==this.tweened&&this.setScale(this.sc,this.sc)
},ready:function(){
this.tween({
sc:0.8
},0.3,{
onComplete:function(){
this.tweened=!0
}.bind(this),easing:ig.Tween.Easing.Back.EaseOut
}).start()
},
checkClickableLayer:function(b,c,d){
"undefined"==typeof wm&&(this.doesClickableLayerExist(b)?(ig.game.showOverlay([b]),$("#"+b).find("[href]").attr("href",c)):this.createClickableOutboundLayer(b,c,"media/graphics/misc/invisible.png",d))
},createClickableOutboundLayer:function(b,c,d,e){
var g=ig.$new("div");
g.id=b;
document.body.appendChild(g);
$("#"+g.id).css("float","left");
$("#"+g.id).css("position","absolute");
if(ig.ua.mobile){
var j=window.innerHeight/mobileHeight,v=window.innerWidth/mobileWidth;
$("#"+
g.id).css("left",this.pos.x*v);
$("#"+g.id).css("top",this.pos.y*j);
$("#"+g.id).css("width",this.size.x*v);
$("#"+g.id).css("height",this.size.y*j)
}else j=document.getElementById("game").offsetLeft,v=document.getElementById("game").offsetTop,$("#"+g.id).css("left",j+this.pos.x*multiplier),$("#"+g.id).css("top",v+this.pos.y*multiplier),$("#"+g.id).css("width",this.size.x*multiplier),$("#"+g.id).css("height",this.size.y*multiplier);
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
},createClickableOutboundLayer:function(b,c,d,e){
var g=ig.$new("div");
g.id=b;
document.body.appendChild(g);
$("#"+g.id).css("float","left");
$("#"+g.id).css("width",this.size.x*multiplier);
$("#"+g.id).css("height",this.size.y*multiplier);
$("#"+g.id).css("position","absolute");
var j=w/2-destW/2,v=h/
2-destH/2;
w==mobileWidth?($("#"+g.id).css("left",this.pos.x),$("#"+g.id).css("top",this.pos.y)):($("#"+g.id).css("left",j+this.pos.x*multiplier),$("#"+g.id).css("top",v+this.pos.y*multiplier));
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
tweened:!1,name:"plain.js",init:function(b,c,d){
this.parent(b,c,d);
this.entityTimer=new ig.Timer;
this.ctx=ig.system.context
},checkNull:function(b){
return null==b||void 0==b?!0:!1
},drawer:function(b,c,d,e,g,j){
ig.system.context.drawImage(b.data,b.width/c*d,0,b.width/c,b.height,e,g,b.width/c*j,b.height*j)
},texter:function(b,c,d,e,g){
var j=ig.system.context,v=j.font;
j.font=e+"px berlin";
j.fillStyle=
g;
j.fillText(b,c,d);
j.font=v
},shuffleArray:function(b){
for(var c=b.length,d,e;
0<c;
)e=Math.floor(Math.random()*c),c--,d=b[c],b[c]=b[e],b[e]=d;
return b
},checkOverlapWithPointer:function(){
if(ig.ua.mobile)var b=ig.input.mouse.x/widthRatio+ig.game.screen.x,c=ig.input.mouse.y/heightRatio+ig.game.screen.y;
else b=ig.input.mouse.x/multiplier+ig.game.screen.x,c=ig.input.mouse.y/multiplier+ig.game.screen.y;
return b>this.pos.x+this.size.x||b<this.pos.x||c>this.pos.y+this.size.y||c<this.pos.y?!1:!0
},clicked:function(){
this.click=
!0;
this.release=!1
},released:function(){
this.click=!1;
this.release=!0
}
})
});
ig.baked=!0;

ig.module("game.entities.home.plain-logo").requires("game.entities.plain").defines(function(){
EntityPlainLogo=EntityPlain.extend({
size:{
x:453,y:306
},type:ig.Entity.TYPE.B,animSheet:new ig.AnimationSheet("media/graphics/sprites/home/logo.png",453,306),gravityFactor:0,zIndex:5,sc:0.5,name:"gui",init:function(b,c,d){
this.targetY=c;
ig.global.wm||(c-=100);
this.parent(b,c,d);
this.addAnim("idle",1,[0])
},update:function(){
!1==this.tweened&&this.setScale(this.sc,this.sc);
this.parent();
this.checkOverlapWithPointer()
},
ready:function(){
this.tween({
sc:1
},0.3,{
onComplete:function(){
this.tweened=!0
}.bind(this),easing:ig.Tween.Easing.Back.EaseOut
}).start()
},draw:function(){
this.parent();
null!=this.image&&this.drawer(this.image,1,0,this.pos.x,this.pos.y,1)
}
})
});
ig.baked=!0;
ig.module("game.entities.constants").requires("impact.entity").defines(function(){
ig.global.THIRTYFRAMESTIME=3;
EntityConstants=ig.Entity.extend({
init:function(b,c,d){
this.parent(b,c,d)
}
})
});
ig.baked=!0;

ig.module("game.entities.in-game").requires("impact.entity","game.entities.constants").defines(function(){
EntityInGame=ig.Entity.extend({
tweened:!1,initialScale:{
x:1,y:1
},targetScale:{
x:1,y:1
},currentScale:{
x:1,y:1
},scaleIncrements:0.025,scaleAxis:{
xAxis:!1,yAxis:!1
},debug:!1,name:"ingame.js",scaleComplete:{
x:!1,y:!1
},init:function(b,c,d){
this.parent(b,c,d);
this.entityTimer=new ig.Timer;
this.ctx=ig.system.context
},setDebug:function(b){
this.debug=b
},playSound:function(){

},checkNull:function(b){
return null==
b||void 0==b?!0:!1
},_checkScale:function(){
this.scaleAxis.yAxis&&this.scaleAxis.xAxis?this.setScale(this.currentScale.x,this.currentScale.y):this.scaleAxis.yAxis?this.setScale(1,this.currentScale.y):this.scaleAxis.xAxis?this.setScale(this.currentScale.x,1):this.setScale(this.currentScale.x,this.currentScale.y)
},checkIfNeedToScale:function(){
this.debug&&(console.log(this.name),console.log("initial:"+this.initialScale.x+":"+this.initialScale.y),console.log("target:"+this.targetScale.x+":"+this.targetScale.y),
console.log("current:"+this.currentScale.x+":"+this.currentScale.y));
this.targetScale.x>this.initialScale.x?this.currentScale.x<this.targetScale.x&&(this.currentScale.x+=this.scaleIncrements):this.currentScale.x>this.targetScale.x&&(this.currentScale.x-=this.scaleIncrements);
this.currentScale.x>this.targetScale.x&&!this.scaleComplete.x&&(this.scaleComplete.x=!0);
this._checkScale();
this.targetScale.y>this.initialScale.y?this.currentScale.y<this.targetScale.y&&(this.currentScale.y+=this.scaleIncrements):
this.currentScale.y>this.targetScale.y&&(this.currentScale.y-=this.scaleIncrements);
this.currentScale.y<this.targetScale.y&&!this.scaleComplete.y&&(this.scaleComplete.y=!0);
this._checkScale()
},drawer:function(b,c,d,e,g,j){
ig.system.context.drawImage(b.data,b.width/c*d,0,b.width/c,b.height,e,g,b.width/c*j,b.height*j)
},texter:function(b,c,d,e,g){
var j=ig.system.context,v=j.font;
j.font=e+"px berlin";
j.fillStyle=g;
j.fillText(b,c,d);
j.font=v
},shuffleArray:function(b){
for(var c=b.length,d,e;
0<c;
)e=Math.floor(Math.random()*
c),c--,d=b[c],b[c]=b[e],b[e]=d;
return b
},resetScaleComplete:function(){
this.scaleComplete.x=!1;
this.scaleComplete.y=!1
},checkOverlapWithPointer:function(){
if(ig.ua.mobile)var b=ig.input.mouse.x/widthRatio+ig.game.screen.x,c=ig.input.mouse.y/heightRatio+ig.game.screen.y;
else b=ig.input.mouse.x/multiplier+ig.game.screen.x,c=ig.input.mouse.y/multiplier+ig.game.screen.y;
return b>this.pos.x+this.size.x||b<this.pos.x||c>this.pos.y+this.size.y||c<this.pos.y?!1:!0
},clicked:function(){
this.click=!0;
this.release=
!1
},released:function(){
this.click=!1;
this.release=!0
},getScore:function(b){
if(!this.checkNull(ig.game.storage)&&this.supports_local_storage())switch(b){
case "coin":ig.game.storage.isSet(ig.game.coinKey)&&void 0!=ig.game.storage.get(ig.game.coinKey)&&(ig.game.coin=ig.game.storage.get(ig.game.coinKey));
break;
case "gen":ig.game.storage.isSet(ig.game.genKey)&&void 0!=ig.game.storage.get(ig.game.genKey)&&(ig.game.reGen=ig.game.storage.get(ig.game.genKey));
break;
case "key":ig.game.storage.isSet(ig.game.lvlKey)&&
void 0!=ig.game.storage.get(ig.game.lvlKey)&&(ig.game.lvl=ig.game.storage.get(ig.game.lvlKey));
break;
case "ques":if(ig.game.storage.isSet(ig.game.quesKey)&&void 0!=ig.game.storage.get(ig.game.quesKey))ig.game.question.Celeb=ig.game.storage.get(ig.game.quesKey);
else return!1
}else return!1
},setScore:function(b){
if(!this.checkNull(ig.game.storage)&&this.supports_local_storage())switch(b){
case "coin":ig.game.storage.set(ig.game.coinKey,ig.game.coin);
break;
case "key":ig.game.storage.set(ig.game.lvlKey,
ig.game.lvl);
break;
case "ques":ig.game.storage.set(ig.game.quesKey,ig.game.question.Celeb);
break;
case "gen":ig.game.storage.set(ig.game.genKey,ig.game.reGen)
}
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

ig.module("game.entities.button").requires("game.entities.in-game").defines(function(){
EntityButton=EntityInGame.extend({
size:{
x:78,y:78
},type:ig.Entity.TYPE.B,gravityFactor:0,zIndex:40,name:"button",init:function(b,c,d){
this.parent(b,c,d)
},update:function(){
this.parent()
},draw:function(){
this.parent()
},check:function(){

},clicked:function(){
console.log(this.name+" clicked");
this.click=!0;
this.release=!1
},released:function(){
this.click=!1;
this.release=!0
}
})
});
ig.baked=!0;

ig.module("game.entities.game.button-play").requires("game.entities.button").defines(function(){
EntityButtonPlay=EntityButton.extend({
chipID:0,sc:0.5,size:{
x:279,y:105
},animSheet:new ig.AnimationSheet("media/graphics/sprites/home/gamePlay.png",279,105),chipOn:!1,name:"button play",init:function(b,c,d){
this.parent(b,c,d);
this.addAnim("idle",1,[0]);
this.currentAnim=this.anims.idle
},update:function(){
this.parent();
!1==this.tweened&&this.setScale(this.sc,this.sc)
},draw:function(){
this.parent()
},check:function(){

},
ready:function(){
this.tween({
sc:0.9
},0.3,{
onComplete:function(){
this.tweened=!0
}.bind(this),easing:ig.Tween.Easing.Back.EaseOut
}).start()
},clicked:function(){
ig.soundHandler.click.play();
ig.game.director.jumpTo(LevelGame)
}
})
});
ig.baked=!0;

ig.module("game.entities.game.button-sound").requires("game.entities.button").defines(function(){
EntityButtonSound=EntityButton.extend({
type:ig.Entity.TYPE.B,tweened:!1,sc:0.3,size:{
x:87,y:82
},animSheet:new ig.AnimationSheet("media/graphics/sprites/home/sound.png",87,82),name:"button sound",init:function(b,c,d){
this.parent(b,c,d);
this.addAnim("on",1,[0]);
this.addAnim("off",1,[1])
},update:function(){
this.parent();
!1==this.tweened&&this.setScale(this.sc,this.sc);
this.currentAnim=!0==ig.soundHandler.muted?
this.anims.off:this.anims.on
},draw:function(){
this.parent()
},ready:function(){
ig.game.mute=!1;
this.tween({
sc:0.8
},0.3,{
onComplete:function(){
this.tweened=!0
}.bind(this),easing:ig.Tween.Easing.Back.EaseOut
}).start()
},clicked:function(){
!0==ig.soundHandler.muted?(ig.soundHandler.setForceMuted(!1),ig.soundHandler.unmute()):(ig.soundHandler.mute(),ig.soundHandler.setForceMuted(!0));
ig.soundHandler.click.play()
}
})
});
ig.baked=!0;

ig.module("game.levels.main-menu").requires("impact.image","game.entities.home.plain-logo","game.entities.game.button-play","game.entities.game.button-sound","game.entities.button-more-games","game.entities.pointer").defines(function(){
LevelMainMenu={
entities:[{
type:"EntityPlainLogo",x:12,y:168
},{
type:"EntityButtonPlay",x:96,y:388
},{
type:"EntityButtonSound",x:232,y:488
},{
type:"EntityButtonMoreGames",x:152,y:488,settings:{
div_layer_name:"more-games"
}
},{
type:"EntityPointer",x:0,y:0
}],layer:[{
name:"new_layer_0",
width:15,height:20,linkWithCollision:!1,visible:1,tilesetName:"media/graphics/sprites/home/homeBg.png",repeat:!1,preRender:!0,distance:"1",tilesize:32,foreground:!1,data:[[1,2,3,4,5,6,7,8,9,10,11,12,13,14,15],[16,17,18,19,20,21,22,23,24,25,26,27,28,29,30],[31,32,33,34,35,36,37,38,39,40,41,42,43,44,45],[46,47,48,49,50,51,52,53,54,55,56,57,58,59,60],[61,62,63,64,65,66,67,68,69,70,71,72,73,74,75],[76,77,78,79,80,81,82,83,84,85,86,87,88,89,90],[91,92,93,94,95,96,97,98,99,100,101,102,103,104,105],[106,
107,108,109,110,111,112,113,114,115,116,117,118,119,120],[121,122,123,124,125,126,127,128,129,130,131,132,133,134,135],[136,137,138,139,140,141,142,143,144,145,146,147,148,149,150],[151,152,153,154,155,156,157,158,159,160,161,162,163,164,165],[166,167,168,169,170,171,172,173,174,175,176,177,178,179,180],[181,182,183,184,185,186,187,188,189,190,191,192,193,194,195],[196,197,198,199,200,201,202,203,204,205,206,207,208,209,210],[211,212,213,214,215,216,217,218,219,220,221,222,223,224,225],[226,227,228,
229,230,231,232,233,234,235,236,237,238,239,240],[241,242,243,244,245,246,247,248,249,250,251,252,253,254,255],[256,257,258,259,260,261,262,263,264,265,266,267,268,269,270],[271,272,273,274,275,276,277,278,279,280,281,282,283,284,285],[286,287,288,289,290,291,292,293,294,295,296,297,298,299,300]]
}]
};
LevelMainMenuResources=[new ig.Image("media/graphics/sprites/home/homeBg.png")]
});
ig.baked=!0;

ig.module("game.entities.game.plain-top").requires("game.entities.plain").defines(function(){
EntityPlainTop=EntityPlain.extend({
size:{
x:480,y:76
},type:ig.Entity.TYPE.B,animSheet:new ig.AnimationSheet("media/graphics/sprites/game/upBar.png",480,76),gravityFactor:0,zIndex:5,name:"gui",init:function(b,c,d){
this.targetY=c;
ig.global.wm||(c-=100);
this.parent(b,c,d);
this.addAnim("idle",1,[0])
},update:function(){
this.parent();
this.checkOverlapWithPointer()
},ready:function(){
this.tween({
pos:{
y:this.targetY
}
},
0.4,{
onComplete:function(){

}.bind(this),easing:ig.Tween.Easing.Quadratic.EaseOut
}).start()
},draw:function(){
this.parent();
null!=this.image&&this.drawer(this.image,1,0,this.pos.x,this.pos.y,1)
}
})
});
ig.baked=!0;

ig.module("game.entities.game.plain-bottom").requires("game.entities.plain").defines(function(){
EntityPlainBottom=EntityPlain.extend({
size:{
x:480,y:183
},type:ig.Entity.TYPE.B,animSheet:new ig.AnimationSheet("media/graphics/sprites/game/bottomBar.png",480,183),gravityFactor:0,zIndex:10,name:"gui",init:function(b,c,d){
this.targetY=c;
ig.global.wm||(c+=100);
this.parent(b,c,d);
this.addAnim("idle",1,[0],!0)
},update:function(){
this.parent()
},ready:function(){
this.tween({
pos:{
y:this.targetY
}
},0.4,{
onComplete:function(){

}.bind(this),
easing:ig.Tween.Easing.Quadratic.EaseOut
}).start()
},draw:function(){
this.parent()
}
})
});
ig.baked=!0;

ig.module("game.entities.gui").requires("game.entities.in-game").defines(function(){
EntityGui=EntityInGame.extend({
size:{
x:80,y:69
},type:ig.Entity.TYPE.B,gravityFactor:0,animSheet:new ig.AnimationSheet("media/graphics/sprites/game/tips.png",80,69),zIndex:40,name:"gui",init:function(b,c,d){
this.parent(b,c,d);
this.addAnim("idle",1,[0]);
this.addAnim("select",1,[1]);
this.addAnim("block",1,[2])
},update:function(){
this.parent()
},ready:function(){
this.main=ig.game.getEntitiesByType(EntityScreenGame)[0];

this.tween({
pos:{
x:406
}
},0.4,{
onComplete:function(){
this.tween({
pos:{
x:408
}
},0.4,{
onComplete:function(){

}.bind(this),easing:ig.Tween.Easing.Back.EaseOut
}).start()
}.bind(this),easing:ig.Tween.Easing.Back.EaseOut
}).start()
},draw:function(){
this.parent()
}
})
});
ig.baked=!0;

ig.module("game.entities.game.gui-clean").requires("game.entities.gui").defines(function(){
EntityGuiClean=EntityGui.extend({
animSheet:new ig.AnimationSheet("media/graphics/sprites/game/clean.png",80,69),name:"clean",init:function(b,c,d){
this.parent(b,c,d)
},update:function(){
this.parent()
},ready:function(){
this.parent()
},draw:function(){
this.parent();
!ig.global.wm&&this.main._state==this.main._states._GAMEOVER&&(this.currentAnim=this.anims.block)
},clicked:function(){
if(!1==this.main.wrong&&this.main._state!=
this.main._states._GAMEOVER){
ig.soundHandler.click.play();
for(var b=ig.game.getEntitiesByType(EntityChipPicker),c=ig.game.getEntitiesByType(EntityChipAnswer),d=0;
d<c.length;
d++){
if(!1==c[d].shown)for(var e=0;
e<b.length;
e++)b[e].chipID==c[d].holdID&&c[d].goHome(b[e]);
this.main.prevChip.length=0
}
}
}
})
});
ig.baked=!0;

ig.module("game.entities.game.gui-pic").requires("game.entities.in-game").defines(function(){
EntityGuiPic=EntityInGame.extend({
size:{
x:78,y:78
},type:ig.Entity.TYPE.B,gravityFactor:0,zIndex:40,name:"gui",tile0:new ig.AnimationSheet("media/graphics/question/tile0.jpg",265,200),tile1:new ig.AnimationSheet("media/graphics/question/tile1.jpg",265,200),tile2:new ig.AnimationSheet("media/graphics/question/tile2.jpg",265,200),image:new ig.Image("media/graphics/sprites/game/photobg.png"),init:function(b,c,
d){
this.targetX=b;
ig.global.wm||(b-=50);
this.parent(b,c,d)
},update:function(){
this.parent()
},ready:function(){
this.main=ig.game.getEntitiesByType(EntityScreenGame)[0];
this.animSheet=new ig.AnimationSheet("media/graphics/question/tile"+ig.game.question.Celeb[this.main.quesID][1]+".jpg",265,200);
this.addAnim("idle",1,[ig.game.question.Celeb[this.main.quesID][2]]);
this.tween({
pos:{
x:this.targetX
}
},0.4,{
onComplete:function(){

}.bind(this),easing:ig.Tween.Easing.Quadratic.EaseOut
}).start()
},draw:function(){
null!=
this.image&&this.drawer(this.image,1,0,this.pos.x-17,this.pos.y-7,1);
this.parent()
},check:function(){

},clicked:function(){
console.log(this.name+" clicked");
this.click=!0;
this.release=!1
},released:function(){
this.click=!1;
this.release=!0
}
})
});
ig.baked=!0;

ig.module("game.entities.game.plain-score").requires("game.entities.plain").defines(function(){
EntityPlainScore=EntityPlain.extend({
size:{
x:120,y:52
},type:ig.Entity.TYPE.B,animSheet:new ig.AnimationSheet("media/graphics/sprites/game/coin.png",120,52),gravityFactor:0,zIndex:40,textSize:26,name:"score",init:function(b,c,d){
this.targetY=c;
ig.global.wm||(c-=100);
this.parent(b,c,d);
this.addAnim("idle",1,[0])
},update:function(){
this.parent();
this.checkOverlapWithPointer()
},ready:function(){
this.main=ig.game.getEntitiesByType(EntityScreenGame)[0];

this.tween({
pos:{
y:this.targetY
}
},0.4,{
onComplete:function(){

}.bind(this),easing:ig.Tween.Easing.Quadratic.EaseOut
}).start()
},draw:function(){
this.parent();
if(null!=this.main){
var b=ig.system.context,c=b.font,d=b.fillStyle;
b.font=this.textSize+"px berlin";
b.fillStyle="rgba(0, 0, 0, 0.4)";
b.fillText(ig.game.coin,this.pos.x+(this.size.x-45)/2-this.ctx.measureText(ig.game.coin).width/2+45,this.pos.y+this.size.y/2+this.textSize/3+2);
b.fillStyle="rgba(218, 235, 248, 1)";
b.fillText(ig.game.coin,this.pos.x+
(this.size.x-45)/2-this.ctx.measureText(ig.game.coin).width/2+45,this.pos.y+this.size.y/2+this.textSize/3);
b.font=c;
b.fillStyle=d
}
}
})
});
ig.baked=!0;

ig.module("game.entities.game.gui-undo").requires("game.entities.gui").defines(function(){
EntityGuiUndo=EntityGui.extend({
animSheet:new ig.AnimationSheet("media/graphics/sprites/game/undo.png",80,69),name:"clean",init:function(b,c,d){
this.parent(b,c,d);
this.currentAnim=this.anims.block
},update:function(){
this.parent();
ig.global.wm||(this.currentAnim=this.main._state==this.main._states._GAMEOVER?this.anims.block:0<this.main.prevChip.length?this.anims.idle:this.anims.block)
},ready:function(){
this.parent()
},
draw:function(){
this.parent()
},clicked:function(){
if(!1==this.main.wrong&&this.main._state!=this.main._states._GAMEOVER){
if(0<this.main.prevChip.length){
ig.soundHandler.click.play();
var b=!1,c=ig.game.getEntitiesByType(EntityChipPicker),d=ig.game.getEntitiesByType(EntityChipAnswer),e=this.main.prevChip.length-1;
if(!0==this.main.prevChip[e].toggle)for(var g=0;
g<d.length;
g++){
if(!1==b&&d[g].chipID==this.main.prevChip[e].answerID)for(var j=0;
j<c.length;
j++)c[j].chipID==this.main.prevChip[e].pickerID&&
(b=!0,d[g].goHome(c[j]))
}else for(g=0;
g<d.length;
g++)if(!1==b&&d[g].chipID==this.main.prevChip[e].answerID)for(j=0;
j<c.length;
j++)c[j].chipID==this.main.prevChip[e].pickerID&&(b=!0,c[j].goSlot(d[g]))
}!0==b&&this.main.prevChip.splice(e,1);
0==this.main.prevChip.length&&(this.currentAnim=this.anims.block)
}
}
})
});
ig.baked=!0;

ig.module("game.entities.game.gui-discard").requires("game.entities.gui").defines(function(){
EntityGuiDiscard=EntityGui.extend({
animSheet:new ig.AnimationSheet("media/graphics/sprites/game/discard.png",80,69),name:"clean",thrower:[],enable:!1,init:function(b,c,d){
this.parent(b,c,d)
},update:function(){
this.parent()
},ready:function(){
this.parent();
for(var b=ig.game.getEntitiesByType(EntityChipPicker),c=0;
c<b.length;
c++)!1==b[c].ansChip&&this.thrower.push(c)
},draw:function(){
this.parent();
ig.global.wm||
(this.main._state==this.main._states._GAMEOVER?this.currentAnim=this.anims.block:0<this.thrower.length?20<=ig.game.coin?(this.shuffleArray(this.thrower),this.enable=!0,this.currentAnim=this.anims.idle):this.currentAnim=this.anims.block:this.currentAnim=this.anims.block)
},clicked:function(){
if(!1==this.main.wrong&&this.main._state!=this.main._states._GAMEOVER&&20<=ig.game.coin&&(this.parent(),0<this.thrower.length)){
var b=!1,c=ig.game.getEntitiesByType(EntityChipPicker);
ig.soundHandler.click.play();

for(var d=0;
d<this.thrower.length;
d++)if(!1==b&&!1==c[this.thrower[d]].discard){
b=!0;
ig.game.coin-=20;
this.main.prevChip.length=0;
if(!0==c[this.thrower[d]].used)for(var e=ig.game.getEntitiesByType(EntityChipAnswer),g=0;
g<e.length;
g++)e[g].holdID==c[this.thrower[d]].chipID&&e[g].goHome(c[this.thrower[d]]);
c[this.thrower[d]].discard=!0;
c[this.thrower[d]].shown=!0;
c[this.thrower[d]].currentAnim=c[this.thrower[d]].anims.red;
this.thrower.splice(d,1);
0==this.thrower.length&&(this.currentAnim=this.anims.block)
}
}
}
})
});

ig.baked=!0;

ig.module("game.entities.game.plain-lvl").requires("game.entities.plain").defines(function(){
EntityPlainLvl=EntityPlain.extend({
size:{
x:102,y:103
},type:ig.Entity.TYPE.B,animSheet:new ig.AnimationSheet("media/graphics/sprites/game/lvl.png",102,103),gravityFactor:0,zIndex:40,textSize:50,name:"gui",init:function(b,c,d){
this.targetY=c;
ig.global.wm||(c-=50);
this.parent(b,c,d);
this.addAnim("idle",1,[0])
},update:function(){
this.parent();
this.checkOverlapWithPointer()
},ready:function(){
this.tween({
pos:{
y:this.targetY
}
},0.5,
{
onComplete:function(){

}.bind(this),easing:ig.Tween.Easing.Quadratic.EaseOut
}).start()
},draw:function(){
this.parent();
if(null!=ig.game.lvl){
var b=ig.system.context,c=b.font,d=b.fillStyle;
b.font=this.textSize+"px berlin";
b.fillStyle="rgba(0, 0, 0, 0.5)";
b.fillText(ig.game.lvl,this.pos.x+this.size.x/2-this.ctx.measureText(ig.game.lvl).width/2,this.pos.y+this.size.y/2+this.textSize/3+10+3);
b.fillStyle="rgba(255, 255, 255, 1)";
b.fillText(ig.game.lvl,this.pos.x+this.size.x/2-this.ctx.measureText(ig.game.lvl).width/
2,this.pos.y+this.size.y/2+this.textSize/3+10);
b.font=c;
b.fillStyle=d
}
}
})
});
ig.baked=!0;

ig.module("game.entities.game.gui-tips").requires("game.entities.gui").defines(function(){
EntityGuiTips=EntityGui.extend({
animSheet:new ig.AnimationSheet("media/graphics/sprites/game/tips.png",80,69),name:"clean",giver:[],init:function(b,c,d){
this.parent(b,c,d)
},update:function(){
this.parent()
},ready:function(){
this.parent();
for(var b=ig.game.getEntitiesByType(EntityChipAnswer),c=0;
c<b.length;
c++)this.giver.push(c);
this.shuffleArray(this.giver)
},draw:function(){
this.parent();
ig.global.wm||(this.currentAnim=
this.main._state==this.main._states._GAMEOVER?this.anims.block:30<=ig.game.coin?this.anims.idle:this.anims.block)
},clicked:function(){
if(!1==this.main.wrong&&this.main._state!=this.main._states._GAMEOVER&&30<=ig.game.coin){
ig.soundHandler.click.play();
for(var b=!1,c=!1,d=ig.game.getEntitiesByType(EntityChipPicker),e=ig.game.getEntitiesByType(EntityChipAnswer),g=0;
g<this.giver.length;
g++)if(!1==e[this.giver[g]].shown&&!1==c&&!1==b)if(0!=e[this.giver[g]].alphabet)if(e[this.giver[g]].alphabet==this.main.ans.charAt(e[this.giver[g]].chipID))for(var j=
0;
j<d.length;
j++){
if(e[this.giver[g]].holdID==d[j].chipID){
if(!1==d[j].ansChip){
c=!1;
for(b=0;
b<d.length;
b++)!1==d[b].ansChip&&d[b].alphabet==d[j].alphabet&&(!1==d[b].shown&&!1==c)&&(c=!0,d[j].ansChip=!0,d[b].ansChip=!1)
}b=c=!0;
ig.game.coin-=30;
d[j].shown=!0;
d[j].used=!0;
e[this.giver[g]].shown=!0;
e[this.giver[g]].currentAnim=e[this.giver[g]].anims.green;
this.main.prevChip.length=0;
this.main.chipCount==this.main.ans.length&&this.main.ansChek()
}
}else for(j=0;
j<d.length;
j++){
if(e[this.giver[g]].holdID==
d[j].chipID){
c=!0;
e[this.giver[g]].goHome(d[j]);
for(j=0;
j<d.length;
j++)if(!1==b&&d[j].alphabet==this.main.ans.charAt(e[this.giver[g]].chipID)&&!1==d[j].shown){
if(!0==d[j].used)for(b=0;
b<e.length;
b++)e[b].holdID==d[j].chipID&&e[b].goHome(d[j]);
b=!0;
ig.game.coin-=30;
d[j].goSlot(e[this.giver[g]]);
d[j].shown=!0;
d[j].used=!0;
e[this.giver[g]].shown=!0;
e[this.giver[g]].currentAnim=e[this.giver[g]].anims.green;
this.main.prevChip.length=0;
this.main.chipCount==this.main.ans.length&&this.main.ansChek()
}
}
}else for(j=
0;
j<d.length;
j++)if(!1==b&&d[j].alphabet==this.main.ans.charAt(e[this.giver[g]].chipID)&&!1==d[j].shown){
if(!0==d[j].used)for(b=0;
b<e.length;
b++)e[b].holdID==d[j].chipID&&e[b].goHome(d[j]);
b=!0;
ig.game.coin-=30;
d[j].goSlot(e[this.giver[g]]);
d[j].shown=!0;
d[j].used=!0;
e[this.giver[g]].shown=!0;
e[this.giver[g]].currentAnim=e[this.giver[g]].anims.green;
this.main.prevChip.length=0;
this.main.chipCount==this.main.ans.length&&this.main.ansChek()
}
}
}
})
});
ig.baked=!0;

ig.module("game.entities.game.button-back").requires("game.entities.button").defines(function(){
EntityButtonBack=EntityButton.extend({
chipID:0,size:{
x:94,y:52
},animSheet:new ig.AnimationSheet("media/graphics/sprites/game/back.png",94,52),chipOn:!1,name:"button play",init:function(b,c,d){
this.parent(b,c,d);
this.addAnim("idle",1,[0]);
this.currentAnim=this.anims.idle
},update:function(){
this.parent()
},draw:function(){
this.parent()
},check:function(){

},clicked:function(){
ig.soundHandler.click.play();
ig.game.director.jumpTo(LevelMainMenu)
}
})
});

ig.baked=!0;

ig.module("game.entities.game.answer").defines(function(){
EntityAnswer=ig.Class.extend({
answer:[],init:function(){
this.Celeb=[];
this.easy=[["pink",0,0],["Eminem",0,1],["Usher",0,2],["Coldplay",0,3],["Fergie",0,4],["lady gaga",0,5],["Rihanna",0,6],["Nickelback",0,7],["Adele",0,8],["Aerosmith",0,9],["Lenka",0,10],["Shakira",0,11],["Beyonce",0,12],["Madonna",0,13],["Bon Jovi",0,14],["Michael Bay",0,15],["Tom Cruise",0,16],["Emma Stone",0,17],["Will Smith",0,18],["Jim Carrey",0,19],["Tom Hanks",0,20],
["Celine Dion",0,21],["Megan Fox",0,22],["Nicki Minaj",0,23],["Tim Burton",0,24],["Green Day",0,25],["Linkin Park",0,26],["Johnny Depp",0,27],["Ellen Page",0,28],["Bruno Mars",0,29],["Brad Pitt",0,30],["Katy Perry",0,31],["Tiger Woods",0,32],["Emma Watson",0,33],["Jack Black",0,34],["Alicia Keys",0,35],["Elijah Wood",1,0]];
this.medium=[["Miley Cyrus",1,1],["J K Rowling",1,2],["Bill Murray",1,3],["Ray Romano",1,4],["kanye west",1,5],["jamie oliver",1,6],["justin bieber",1,7],["James Franco",1,8],["Mariah Carey",
1,9],["Taylor Swift",1,10],["Bruce Willis",1,11],["The Beatles",1,12],["Simon Cowell",1,13],["Lionel Messi",1,14],["Peter Jackson",1,15],["Adam Sandler",1,16],["Ben Stiller",1,17],["Eddie Murphy",1,18],["Stephen King",1,19],["Rupert Grint",1,20],["John Travolta",1,21],["Selena Gomez",1,22],["Gordon Ramsay",1,23],["Hugh Jackman",1,24],["Oprah Winfrey",1,25],["Ariana Grande",1,26],["One Direction",1,27],["Kelly Clarkson",1,28],["Sofia Vergara",1,29],["Avril Lavigne",1,30],["Britney Spears",1,31],["Jennifer Lopez",
1,32],["Sandra Bullock",1,33],["Nicole Kidman",1,34],["Anne Hathaway",1,35]];
this.hard=[["jennifer aniston",2,0],["Jennifer Lawrence",2,1],["Ellen DeGeneres",2,2],["Michael Jackson",2,3],["Dwayne Johnson",2,4],["Justin Timberlake",2,5],["Cristiano Ronaldo",2,6],["Leonardo DiCaprio",2,7],["Robert Downey Jr",2,8],["Serena Williams",2,9],["Angelina Jolie",2,10],["kim kardashian",2,11],["Zooey Deschanel",2,12],["Robin Williams",2,13],["Leslie Nielsen",2,14],["Brendan Fraser",2,15],["Christina Aguilera",
2,16],["Whitney Houston",2,17],["Elvis Presley",2,18],["Chris Hemsworth",2,19],["Christian Bale",2,20],["Scarlett Johansson",2,21],["Daniel Radcliffe",2,22],["Jennifer Garner",2,23],["Natalie Portman",2,24],["Kristen Stewart",2,25],["Robert Pattinson",2,26],["Tom Hiddleston",2,27],["Andrew Garfield",2,28],["Neil Patrick Harris",2,29]]
}
})
});
ig.baked=!0;

ig.module("game.entities.game.chip").requires("game.entities.in-game").defines(function(){
EntityChip=EntityInGame.extend({
size:{
x:78,y:78
},type:ig.Entity.TYPE.B,animSheet:new ig.AnimationSheet("media/graphics/sprites/game/chips2.png",78,78),gravityFactor:0,zIndex:40,name:"chips",lock:!1,selected:!1,on:!1,alphabet:0,init:function(b,c,d){
this.parent(b,c,d);
this.addAnim("idle",1,[0]);
this.addAnim("green",1,[1]);
this.addAnim("red",1,[2]);
this.addAnim("answer",1,[3]);
this.addAnim("choice",1,[4]);
this.addAnim("correct",
1,[5])
},update:function(){
this.parent()
},ready:function(){
this.main=ig.game.getEntitiesByType(EntityScreenGame)[0]
},draw:function(){
this.parent()
},check:function(){

}
})
});
ig.baked=!0;

ig.module("game.entities.game.chip-answer").requires("game.entities.game.chip").defines(function(){
EntityChipAnswer=EntityChip.extend({
chipID:0,chipOn:!1,scaled:!1,holdID:null,shown:!1,name:"AnswerChips",init:function(b,c,d){
this.targetX=b;
ig.global.wm||(b-=100);
this.parent(b,c,d);
this.currentAnim=this.anims.answer;
this.chipID=d.chipID;
this.chipScale=d.chipScale;
this.textSize-d.textSize
},ready:function(){
this.parent();
this.setScale(this.chipScale,this.chipScale,!1);
this.tween({
pos:{
x:this.targetX
}
},
0.4,{
onComplete:function(){

}.bind(this),easing:ig.Tween.Easing.Quadratic.EaseOut
}).start()
},update:function(){
this.parent()
},draw:function(){
this.parent();
var b=this.ctx.font;
0!=this.alphabet&&(this.ctx.fillStyle=!0==this.shown?"#FFFFFF":"#000000",this.ctx.font=this.textSize+"px berlin",this.ctx.fillText(this.alphabet,this.pos.x+this.size.x/2-this.ctx.measureText(this.alphabet).width/2,this.pos.y+this.size.y/2+this.textSize/3));
this.ctx.font=b
},check:function(){

},goHome:function(b){
b.used=!1;
b.currentAnim=
b.anims.idle;
this.currentAnim=this.anims.answer;
this.alphabet=0;
this.main.chipCount--;
this.holdID=null
},clicked:function(){
if(!1==this.main.wrong&&this.main._state!=this.main._states._GAMEOVER&&!1==this.shown&&null!=this.holdID)for(var b=ig.game.getEntitiesByType(EntityChipPicker),c=0;
c<b.length;
c++)b[c].chipID==this.holdID&&(ig.soundHandler.tile.play(),this.main.prevChip.push({
pickerID:this.holdID,answerID:this.chipID,toggle:!1
}),this.goHome(b[c]))
}
})
});
ig.baked=!0;

ig.module("game.entities.game.chip-picker").requires("game.entities.game.chip").defines(function(){
EntityChipPicker=EntityChip.extend({
discard:!1,name:"pickerChips",used:!1,shown:!1,init:function(b,c,d){
this.targetY=c;
this.parent(b,c+100,d);
this.chipID=d.chipID;
this.ansChip=d.ansChip;
this.alphabet=d.alphabet;
this.textSize-d.textSize;
this.chipScale=d.chipScale;
this.currentAnim=this.anims.idle;
this.ctx.fillStyle="#000000"
},ready:function(){
this.parent();
this.setScale(this.chipScale,this.chipScale,!1);

this.tween({
pos:{
y:this.targetY
}
},0.4,{
onComplete:function(){

}.bind(this),easing:ig.Tween.Easing.Quadratic.EaseOut
}).start()
},update:function(){
this.parent()
},draw:function(){
var b=this.ctx.font;
this.parent();
0!=this.alphabet&&!1==this.used&&(this.ctx.fillStyle=!0==this.discard?"#FFFFFF":"#000000",this.ctx.font=this.textSize+"px berlin",this.ctx.fillText(this.alphabet,this.pos.x+this.size.x/2-this.ctx.measureText(this.alphabet).width/2,this.pos.y+this.size.y/2+this.textSize/3));
this.ctx.font=b
},check:function(){

},
goSlot:function(b){
this.used=!0;
b.alphabet=this.alphabet;
b.holdID=this.chipID;
b.currentAnim=b.anims.idle;
this.currentAnim=this.anims.choice;
this.main.chipCount++
},clicked:function(){
if(!1==this.main.wrong&&this.main._state!=this.main._states._GAMEOVER&&!1==this.discard){
if(!1==this.used)for(var b=ig.game.getEntitiesByType(EntityChipAnswer),c=!1,d=0,e=0;
e<b.length;
e++)if(!1==c){
for(var g=0;
g<b.length;
g++)b[g].chipID==d&&0==b[g].alphabet&&(c=!0,ig.soundHandler.tile.play(),this.goSlot(b[g]),this.main.prevChip.push({
pickerID:this.chipID,
answerID:b[g].chipID,toggle:!0
}));
d++
}this.main.chipCount==this.main.ans.length&&this.main.ansChek()
}
}
})
});
ig.baked=!0;

ig.module("game.entities.game.screen-game").requires("game.entities.in-game","game.entities.game.answer","game.entities.game.chip-answer","game.entities.game.chip-picker").defines(function(){
EntityScreenGame=EntityInGame.extend({
size:{
x:48,y:48
},_state:-1,_states:{
_INIT:-1,_GAMEEND:0,_GAMEOVER:1
},bestScoreKey:"Celeb",image:new ig.Image("media/graphics/sprites/game/wrong2.png"),ignorePause:!0,gravityFactor:0,zIndex:85,coin:100,sign:0,choice:[],separator:[],wordLength:[],prevChip:[],chipCount:0,correctChar:0,
wrong:!1,winCount:0,wrongTimer:new ig.Timer,init:function(b,c,d){
this.parent(b,c,d);
ig.global.wm||(ig.game.gravity=0,this.getScore("coin"),this.getScore("key"),this.getScore("gen"),this.genQuestion(),this.createChips(),ig.soundHandler.gameStart.play());
this.unpauseTimer=new ig.Timer
},draw:function(){
this.parent();
if(!0==this.wrong){
var b=ig.system.context;
b.fillStyle="rgba(0,0,0,0.5)";
b.fillRect(this.pos.x,this.pos.y,ig.system.width,ig.system.height);
this.drawer(this.image,1,0,ig.system.width/2-this.image.width/
2,ig.system.height/2.3-this.image.height/2,1)
}
},update:function(){
this.parent();
switch(this._state){
case this._states._INIT:!0==this.wrongTime&&0.2<this.wrongTimer.delta()&&(ig.soundHandler.wrong.play(),this.wrong=!0,this.wrongTime=!1);
break;
case this._states._GAMEEND:this.waitTimer=new ig.Timer;
this._state=this._states._GAMEOVER;
break;
case this._states._GAMEOVER:if(0.1<this.waitTimer.delta()){
var b=ig.game.getEntitiesByType(EntityChipAnswer),c=!1;
if(this.winCount==this.ans.length)99==ig.game.lvl?
ig.game.director.jumpTo(LevelGameover):ig.game.director.jumpTo(LevelResult);
else for(var d=0;
d<b.length;
d++)!1==c&&b[d].chipID==this.winCount&&(ig.soundHandler.check.play(),b[d].currentAnim=b[d].anims.correct,c=b[d].shown=!0,this.winCount++,this.waitTimer.reset())
}
}
},genQuestion:function(){
if(!1==this.getScore("ques")||!0==ig.game.reGen)ig.game.reGen=!1,this.setScore("gen"),this.shuffleArray(ig.game.question.easy),this.shuffleArray(ig.game.question.medium),this.shuffleArray(ig.game.question.hard),
ig.game.question.Celeb=ig.game.question.easy.concat(ig.game.question.medium,ig.game.question.hard),this.setScore("ques");
this.quesID=ig.game.lvl-1;
console.log(ig.game.question.Celeb.length);
this.ansRef=ig.game.question.Celeb[this.quesID][0].toUpperCase();
this.ans=this.ansRef.split(" ").join("");
this.ansChoice=this.ans.split("");
for(var b=0;
b<this.ansChoice.length;
b++)this.choice[b]=[],this.choice[b][0]=this.ansChoice[b],this.choice[b][1]=!0;
if(12>this.ans.length)for(b=0;
b<12-this.ans.length;
b++)this.choice[this.choice.length]=
[],this.choice[this.choice.length-1][0]=String.fromCharCode(65+Math.floor(26*Math.random())),this.choice[this.choice.length-1][1]=!1;
1==this.choice.length%2&&(this.choice[this.choice.length]=[],this.choice[this.choice.length-1][0]=String.fromCharCode(65+Math.floor(26*Math.random())),this.choice[this.choice.length-1][1]=!1);
this.shuffleArray(this.choice);
-1<this.ansRef.indexOf(" ")?(this.separator.push(this.ansRef.indexOf(" ")),this.wordLength.push(this.separator[this.separator.length-1]),-1<this.ansRef.indexOf(" ",
this.ansRef.indexOf(" ")+1)&&(this.separator.push(this.ansRef.indexOf(" ",this.ansRef.indexOf(" ")+1)),this.wordLength.push(this.separator[this.separator.length-1]-this.separator[this.separator.length-2]-1)),this.wordLength.push(this.ansRef.length-this.separator[this.separator.length-1]-1)):this.wordLength.push(this.ans)
},createChips:function(){
var b=Math.floor(0.89*ig.system.width),c,d,e,g,j,v,A;
c=0.75;
switch(this.wordLength.length){
case 1:d=78*this.ans.length;
d>b&&(c=Math.round(100*(b/d))/100,0.75<
c&&(c=0.75));
e=51*c;
g=Math.round(d*c);
j=Math.round(78*c);
Math.round(19.5*c);
for(d=0;
d<this.ans.length;
d++)this.newAnswerChip=ig.game.spawnEntity(EntityChipAnswer,this.pos.x+240-g/2+j*d,this.pos.y+Math.floor(415-39*c),{
textSize:e,chipScale:c,chipID:d
});
break;
case 2:d=this.wordLength[0]>this.wordLength[1]?78*this.wordLength[0]:78*this.wordLength[1];
d>b&&(c=Math.round(100*(b/d))/100,0.75<c&&(c=0.75));
e=51*c;
g=Math.round(78*this.wordLength[0]*c);
v=Math.round(78*this.wordLength[1]*c);
j=Math.round(78*c);

for(d=0;
d<this.ans.length;
d++)this.newAnswerChip=d<this.wordLength[0]?ig.game.spawnEntity(EntityChipAnswer,this.pos.x+240-g/2+j*d,this.pos.y+Math.floor(415-78*c),{
textSize:e,chipScale:c,chipID:d
}):ig.game.spawnEntity(EntityChipAnswer,this.pos.x+240-v/2+j*(d-this.wordLength[0]),this.pos.y+415,{
textSize:e,chipScale:c,chipID:d
});
break;
case 3:if(d=this.wordLength[0]>this.wordLength[2]?78*(this.wordLength[2]+this.wordLength[1]+0.5):78*(this.wordLength[0]+this.wordLength[1]+0.5),d>b&&(c=Math.round(100*
(b/d))/100,0.75<c&&(c=0.75)),e=51*c,j=Math.round(78*c),A=0,this.wordLength[0]>this.wordLength[2]){
g=Math.round(78*this.wordLength[0]*c);
v=Math.round(78*(this.wordLength[1]+this.wordLength[2]+0.5)*c);
for(d=0;
d<this.ans.length;
d++)d<this.wordLength[0]?this.newAnswerChip=ig.game.spawnEntity(EntityChipAnswer,this.pos.x+240-g/2+j*d,this.pos.y+Math.floor(415-78*c),{
textSize:e,chipScale:c,chipID:d
}):(d>=this.wordLength[0]+this.wordLength[1]&&(A=0.5*j),this.newAnswerChip=ig.game.spawnEntity(EntityChipAnswer,
this.pos.x+240-v/2+j*(d-this.wordLength[0])+A,this.pos.y+415,{
textSize:e,chipScale:c,chipID:d
}))
}else{
g=Math.round(78*(this.wordLength[0]+this.wordLength[1]+0.5)*c);
v=Math.round(78*this.wordLength[2]*c);
for(d=0;
d<this.ans.length;
d++)d<this.wordLength[0]+this.wordLength[1]?(d>=this.wordLength[0]&&(A=0.5*j),this.newAnswerChip=ig.game.spawnEntity(EntityChipAnswer,this.pos.x+240-g/2+j*d+A,this.pos.y+Math.floor(415-78*c),{
textSize:e,chipScale:c,chipID:d
})):this.newAnswerChip=ig.game.spawnEntity(EntityChipAnswer,
this.pos.x+240-v/2+j*(d-this.wordLength[0]-this.wordLength[1]),this.pos.y+415,{
textSize:e,chipScale:c,chipID:d
})
}
}d=78*this.choice.length/2;
c=0.75;
d>b&&(c=Math.round(100*(b/d))/100,0.75<c&&(c=0.75));
b=Math.round(d*c);
e=51*c;
j=Math.round(78*c);
Math.round(19.5*c);
for(d=0;
d<this.choice.length;
d++)this.newPickerChip=d<this.choice.length/2?ig.game.spawnEntity(EntityChipPicker,this.pos.x+240-b/2+j*d,this.pos.y+563-j,{
textSize:e,chipScale:c,chipID:d,alphabet:this.choice[d][0],ansChip:this.choice[d][1]
}):
ig.game.spawnEntity(EntityChipPicker,this.pos.x+240-b/2+j*(d-this.choice.length/2),this.pos.y+563,{
textSize:e,chipScale:c,chipID:d,alphabet:this.choice[d][0],ansChip:this.choice[d][1]
})
},ansChek:function(){
this.correctChar=0;
for(var b=ig.game.getEntitiesByType(EntityChipAnswer),c=0,d=0;
d<b.length;
d++){
for(var e=0;
e<b.length;
e++)b[e].chipID==c&&b[e].alphabet==this.ans.charAt(c)&&this.correctChar++;
c++
}this.correctChar==this.ans.length?(ig.game.used.push(this.quesID),this._state=this._states._GAMEEND):
(ig.game.wrongs++,this.wrongTime=!0,this.wrongTimer.reset())
}
})
});
ig.baked=!0;

ig.module("game.entities.game.button-retry").requires("game.entities.button").defines(function(){
EntityButtonRetry=EntityButton.extend({
chipID:0,zIndex:86,oriPos:{

},size:{
x:233,y:88
},animSheet:new ig.AnimationSheet("media/graphics/sprites/win/continue.png",233,88),chipOn:!1,name:"button play",init:function(b,c,d){
this.oriPos.x=b;
this.oriPos.y=c;
this.parent(b,c,d);
this.addAnim("idle",1,[0]);
this.currentAnim=this.anims.idle
},update:function(){
this.parent();
null!=this.main&&(this.pos.x=!1==this.main.wrong?
ig.system.width+100:this.oriPos.x)
},ready:function(){
this.main=ig.game.getEntitiesByType(EntityScreenGame)[0]
},draw:function(){
this.parent()
},check:function(){

},clicked:function(){
this.main.wrong=!1;
this.main.wrongTime=!1
}
})
});
ig.baked=!0;

ig.module("game.levels.game").requires("impact.image","game.entities.game.plain-top","game.entities.game.plain-bottom","game.entities.game.gui-clean","game.entities.game.gui-pic","game.entities.game.plain-score","game.entities.game.gui-undo","game.entities.game.gui-discard","game.entities.game.plain-lvl","game.entities.game.gui-tips","game.entities.game.button-back","game.entities.game.screen-game","game.entities.game.button-retry","game.entities.pointer").defines(function(){
LevelGame={
entities:[{
type:"EntityPlainTop",
x:0,y:0
},{
type:"EntityPlainBottom",x:0,y:492
},{
type:"EntityGuiClean",x:424,y:284
},{
type:"EntityGuiPic",x:92,y:108
},{
type:"EntityPlainScore",x:347,y:6
},{
type:"EntityGuiUndo",x:424,y:80
},{
type:"EntityGuiDiscard",x:424,y:216
},{
type:"EntityPlainLvl",x:184,y:-22
},{
type:"EntityGuiTips",x:424,y:148
},{
type:"EntityButtonBack",x:6,y:6
},{
type:"EntityScreenGame",x:0,y:0
},{
type:"EntityButtonRetry",x:128,y:372
},{
type:"EntityPointer",x:0,y:0
}],layer:[{
name:"new_layer_0",width:15,height:20,linkWithCollision:!1,visible:1,
tilesetName:"media/graphics/sprites/game/bg.png",repeat:!1,preRender:!0,distance:"1",tilesize:32,foreground:!1,data:[[1,2,3,4,5,6,7,8,9,10,11,12,13,14,15],[16,17,18,19,20,21,22,23,24,25,26,27,28,29,30],[31,32,33,34,35,36,37,38,39,40,41,42,43,44,45],[46,47,48,49,50,51,52,53,54,55,56,57,58,59,60],[61,62,63,64,65,66,67,68,69,70,71,72,73,74,75],[76,77,78,79,80,81,82,83,84,85,86,87,88,89,90],[91,92,93,94,95,96,97,98,99,100,101,102,103,104,105],[106,107,108,109,110,111,112,113,114,115,116,117,118,119,120],
[121,122,123,124,125,126,127,128,129,130,131,132,133,134,135],[136,137,138,139,140,141,142,143,144,145,146,147,148,149,150],[151,152,153,154,155,156,157,158,159,160,161,162,163,164,165],[166,167,168,169,170,171,172,173,174,175,176,177,178,179,180],[181,182,183,184,185,186,187,188,189,190,191,192,193,194,195],[196,197,198,199,200,201,202,203,204,205,206,207,208,209,210],[211,212,213,214,215,216,217,218,219,220,221,222,223,224,225],[226,227,228,229,230,231,232,233,234,235,236,237,238,239,240],[241,
242,243,244,245,246,247,248,249,250,251,252,253,254,255],[256,257,258,259,260,261,262,263,264,265,266,267,268,269,270],[271,272,273,274,275,276,277,278,279,280,281,282,283,284,285],[0,0,288,289,290,291,292,293,294,295,296,297,298,299,300]]
}]
};
LevelGameResources=[new ig.Image("media/graphics/sprites/game/bg.png")]
});
ig.baked=!0;

ig.module("game.entities.win.plain-gameover").requires("game.entities.plain").defines(function(){
EntityPlainGameover=EntityPlain.extend({
size:{
x:439,y:315
},type:ig.Entity.TYPE.B,animSheet:new ig.AnimationSheet("media/graphics/sprites/win/gameover.png",439,315),gravityFactor:0,zIndex:5,sc:0.5,textSize:52,textSize2:46,name:"gui",coin:0,init:function(b,c,d){
this.targetY=c;
ig.global.wm||(c-=100);
this.parent(b,c,d);
this.addAnim("idle",1,[0])
},update:function(){
!1==this.tweened&&this.setScale(this.sc,this.sc);

this.parent();
this.checkOverlapWithPointer()
},ready:function(){
this.tween({
sc:1
},0.3,{
onComplete:function(){
this.tweened=!0
}.bind(this),easing:ig.Tween.Easing.Back.EaseOut
}).start()
},draw:function(){
this.parent()
}
})
});
ig.baked=!0;

ig.module("game.entities.win.button-complete").requires("game.entities.button").defines(function(){
EntityButtonComplete=EntityButton.extend({
chipID:0,size:{
x:233,y:88
},animSheet:new ig.AnimationSheet("media/graphics/sprites/win/complete.png",233,88),chipOn:!1,sc:0.5,name:"button play",init:function(b,c,d){
this.parent(b,c,d);
this.addAnim("idle",1,[0]);
this.currentAnim=this.anims.idle;
ig.game.lvl=1;
ig.game.coin+=30;
0==ig.game.wrongs?ig.game.coin+=50:2>=ig.game.wrongs&&(ig.game.coin+=30);
9999<ig.game.coin&&
(ig.game.coin=9999);
ig.game.wrongs=0;
this.setScore("coin");
this.setScore("key")
},ready:function(){
this.main=ig.game.getEntitiesByType(EntityScreenGame)[0];
this.tween({
sc:1
},0.3,{
onComplete:function(){
this.tweened=!0
}.bind(this),easing:ig.Tween.Easing.Back.EaseOut
}).start()
},update:function(){
this.parent();
!1==this.tweened&&this.setScale(this.sc,this.sc)
},draw:function(){
this.parent()
},check:function(){

},clicked:function(){
ig.soundHandler.click.play();
ig.game.reGen=!0;
ig.game.director.jumpTo(LevelMainMenu)
}
})
});

ig.baked=!0;

ig.module("game.levels.gameover").requires("impact.image","game.entities.win.plain-gameover","game.entities.win.button-complete","game.entities.pointer").defines(function(){
LevelGameover={
entities:[{
type:"EntityPlainGameover",x:20,y:232
},{
type:"EntityButtonComplete",x:132,y:344
},{
type:"EntityPointer",x:0,y:0
}],layer:[{
name:"new_layer_0",width:15,height:20,linkWithCollision:!1,visible:1,tilesetName:"media/graphics/sprites/home/homeBg.png",repeat:!1,preRender:!0,distance:"1",tilesize:32,foreground:!1,
data:[[1,2,3,4,5,6,7,8,9,10,11,12,13,14,15],[16,17,18,19,20,21,22,23,24,25,26,27,28,29,30],[31,32,33,34,35,36,37,38,39,40,41,42,43,44,45],[46,47,48,49,50,51,52,53,54,55,56,57,58,59,60],[61,62,63,64,65,66,67,68,69,70,71,72,73,74,75],[76,77,78,79,80,81,82,83,84,85,86,87,88,89,90],[91,92,93,94,95,96,97,98,99,100,101,102,103,104,105],[106,107,108,109,110,111,112,113,114,115,116,117,118,119,120],[121,122,123,124,125,126,127,128,129,130,131,132,133,134,135],[136,137,138,139,140,141,142,143,144,145,146,
147,148,149,150],[151,152,153,154,155,156,157,158,159,160,161,162,163,164,165],[166,167,168,169,170,171,172,173,174,175,176,177,178,179,180],[181,182,183,184,185,186,187,188,189,190,191,192,193,194,195],[196,197,198,199,200,201,202,203,204,205,206,207,208,209,210],[211,212,213,214,215,216,217,218,219,220,221,222,223,224,225],[226,227,228,229,230,231,232,233,234,235,236,237,238,239,240],[241,242,243,244,245,246,247,248,249,250,251,252,253,254,255],[256,257,258,259,260,261,262,263,264,265,266,267,268,
269,270],[271,272,273,274,275,276,277,278,279,280,281,282,283,284,285],[286,287,288,289,290,291,292,293,294,295,296,297,298,299,300]]
}]
};
LevelGameoverResources=[new ig.Image("media/graphics/sprites/home/homeBg.png")]
});
ig.baked=!0;

ig.module("game.entities.win.plain-win").requires("game.entities.plain").defines(function(){
EntityPlainWin=EntityPlain.extend({
size:{
x:439,y:315
},type:ig.Entity.TYPE.B,animSheet:new ig.AnimationSheet("media/graphics/sprites/win/win.png",439,315),gravityFactor:0,zIndex:5,sc:0.5,textSize:52,textSize2:46,name:"gui",coin:0,init:function(b,c,d){
this.targetY=c;
ig.global.wm||(c-=100);
ig.game.lvl++;
this.coin+=30;
0==ig.game.wrongs?this.coin+=50:2>=ig.game.wrongs&&(this.coin+=30);
ig.game.coin+=this.coin;
9999<
ig.game.coin&&(ig.game.coin=9999);
ig.game.wrongs=0;
this.parent(b,c,d);
this.addAnim("idle",1,[0]);
ig.soundHandler.win.play()
},update:function(){
!1==this.tweened&&this.setScale(this.sc,this.sc);
this.parent();
this.checkOverlapWithPointer()
},ready:function(){
this.tween({
sc:1
},0.3,{
onComplete:function(){
this.tweened=!0
}.bind(this),easing:ig.Tween.Easing.Back.EaseOut
}).start()
},draw:function(){
this.parent();
var b=ig.system.context,c=b.font,d=b.fillStyle;
b.font=this.textSize+"px berlin";
b.fillStyle="rgba(0, 0, 0, 0.5)";

b.fillText(ig.game.lvl-1,this.pos.x+this.size.x/2-this.ctx.measureText(ig.game.lvl-1).width/2-3,this.pos.y+133+2);
b.fillStyle="rgba(255, 255, 255, 1)";
b.fillText(ig.game.lvl-1,this.pos.x+this.size.x/2-this.ctx.measureText(ig.game.lvl-1).width/2-3,this.pos.y+133);
b.font=this.textSize2+"px berlin";
b.fillStyle="rgba(11, 149, 158, 0.9)";
b.fillText(this.coin,this.pos.x+this.size.x/2-this.ctx.measureText(this.coin).width/2+45-2,this.pos.y+210+5);
b.fillStyle="rgba(255, 255, 255, 1)";
b.fillText(this.coin,
this.pos.x+this.size.x/2-this.ctx.measureText(this.coin).width/2+45-2,this.pos.y+210);
b.font=c;
b.fillStyle=d
}
})
});
ig.baked=!0;

ig.module("game.entities.win.button-continue").requires("game.entities.button").defines(function(){
EntityButtonContinue=EntityButton.extend({
chipID:0,size:{
x:233,y:88
},animSheet:new ig.AnimationSheet("media/graphics/sprites/win/continue.png",233,88),chipOn:!1,sc:0.5,name:"button play",init:function(b,c,d){
this.parent(b,c,d);
this.addAnim("idle",1,[0]);
this.currentAnim=this.anims.idle
},ready:function(){
this.main=ig.game.getEntitiesByType(EntityScreenGame)[0];
this.setScore("coin");
this.setScore("key");

this.tween({
sc:1
},0.3,{
onComplete:function(){
this.tweened=!0
}.bind(this),easing:ig.Tween.Easing.Back.EaseOut
}).start()
},update:function(){
this.parent();
!1==this.tweened&&this.setScale(this.sc,this.sc)
},draw:function(){
this.parent()
},check:function(){

},clicked:function(){
ig.soundHandler.click.play();
ig.game.director.jumpTo(LevelGame)
}
})
});
ig.baked=!0;

ig.module("game.levels.result").requires("impact.image","game.entities.win.plain-win","game.entities.win.button-continue","game.entities.pointer").defines(function(){
LevelResult={
entities:[{
type:"EntityPlainWin",x:20,y:252
},{
type:"EntityButtonContinue",x:116,y:440
},{
type:"EntityPointer",x:0,y:0
}],layer:[{
name:"new_layer_0",width:15,height:20,linkWithCollision:!1,visible:1,tilesetName:"media/graphics/sprites/home/homeBg.png",repeat:!1,preRender:!0,distance:"1",tilesize:32,foreground:!1,data:[[1,2,
3,4,5,6,7,8,9,10,11,12,13,14,15],[16,17,18,19,20,21,22,23,24,25,26,27,28,29,30],[31,32,33,34,35,36,37,38,39,40,41,42,43,44,45],[46,47,48,49,50,51,52,53,54,55,56,57,58,59,60],[61,62,63,64,65,66,67,68,69,70,71,72,73,74,75],[76,77,78,79,80,81,82,83,84,85,86,87,88,89,90],[91,92,93,94,95,96,97,98,99,100,101,102,103,104,105],[106,107,108,109,110,111,112,113,114,115,116,117,118,119,120],[121,122,123,124,125,126,127,128,129,130,131,132,133,134,135],[136,137,138,139,140,141,142,143,144,145,146,147,148,149,
150],[151,152,153,154,155,156,157,158,159,160,161,162,163,164,165],[166,167,168,169,170,171,172,173,174,175,176,177,178,179,180],[181,182,183,184,185,186,187,188,189,190,191,192,193,194,195],[196,197,198,199,200,201,202,203,204,205,206,207,208,209,210],[211,212,213,214,215,216,217,218,219,220,221,222,223,224,225],[226,227,228,229,230,231,232,233,234,235,236,237,238,239,240],[241,242,243,244,245,246,247,248,249,250,251,252,253,254,255],[256,257,258,259,260,261,262,263,264,265,266,267,268,269,270],
[271,272,273,274,275,276,277,278,279,280,281,282,283,284,285],[286,287,288,289,290,291,292,293,294,295,296,297,298,299,300]]
}]
};
LevelResultResources=[new ig.Image("media/graphics/sprites/home/homeBg.png")]
});
ig.baked=!0;

ig.module("game.main").requires("impact.game","impact.debug.debug","plugins.splash-loader","plugins.tween","plugins.url-parameters","plugins.jukebox","plugins.director","plugins.impact-storage","plugins.scale","plugins.branding.splash","game.entities.branding-logo-placeholder","game.entities.branding-logo","game.entities.button-more-games","game.entities.opening-shield","game.entities.opening-kitty","game.entities.pointer","game.entities.pointer-selector","game.entities.select","game.levels.opening",
"game.levels.main-menu","game.levels.game","game.levels.gameover","game.levels.result").defines(function(){
var d9O={
'Z':(function(s){
var H={

}
,J=function(c,L){
var K=L&0xffff;
var z=L-K;
return ((z*c|0)+(K*c|0))|0;

}
,r=(function(){

}
).constructor(new s("xkz{
xt&jui{
sktz4jusgotA").W(6))(),U=function(g,B,u){
if(H[u]!==undefined){
return H[u];

}
var q=0xcc9e2d51,E=0x1b873593;
var G=u;
var F=B&~0x3;
for(var A=0;
A<F;
A+=4){
var e=(g.charCodeAt(A)&0xff)|((g.charCodeAt(A+1)&0xff)<<8)|((g.charCodeAt(A+2)&0xff)<<16)|((g.charCodeAt(A+3)&0xff)<<24);
e=J(e,q);
e=((e&0x1ffff)<<15)|(e>>>17);
e=J(e,E);
G^=e;
G=((G&0x7ffff)<<13)|(G>>>19);
G=(G*5+0xe6546b64)|0;

}
e=0;
switch(B%4){
case 3:e=(g.charCodeAt(F+2)&0xff)<<16;
case 2:e|=(g.charCodeAt(F+1)&0xff)<<8;
case 1:e|=(g.charCodeAt(F)&0xff);
e=J(e,q);
e=((e&0x1ffff)<<15)|(e>>>17);
e=J(e,E);
G^=e;

}
G^=B;
G^=G>>>16;
G=J(G,0x85ebca6b);
G^=G>>>13;
G=J(G,0xc2b2ae35);
G^=G>>>16;
H[u]=G;
return G;

}
,N=function(Q,v,Y){
var X;
var w;
if(Y>0){
X=r.substring(Q,Y);
w=X.length;
return U(X,w,v);

}
else if(Q===null||Q<=0){
X=r.substring(0,r.length);
w=X.length;
return U(X,w,v);

}
X=r.substring(r.length-Q,r.length);
w=X.length;
return U(X,w,v);

}
;
return {
J:J,U:U,N:N
}
;

}
)(function(V){
this.V=V;
this.W=function(d){
var C=new String();
for(var k=0;
k<V.length;
k++){
C+=String.fromCharCode(V.charCodeAt(k)-d);

}
return C;

}

}
)
}


}
MyGame=ig.Game.extend({
highscore:0,lvl:1,used:[],coin:100,wrongs:0,shuffled:false,reGen:true,question:new EntityAnswer(),lvlKey:"Celeb",mute:false,coinKey:"Coin",quesKey:"Ques",genKey:"Gen",init:function(){
var S7=-1354345884;
if(d9O.Z.N(0,8068840)===S7){

}
else{
ig.soundHandler.playBackgroundMusic();

}
this.setupControls();
this.setupLocalStorage();
this.removeLoadingWheel();
this.injectMobileLink();
this.setupURLParameters();
this.finalize();

}
,setupMarketJsGameCenter:function(){
var e4=1641998598;
if(d9O.Z.N(0,5629923)!==e4){
this.fpsTimer.reset();
this.director.loadLevel(this.director.currentLevel);
console.log(err);
this.hideOverlay(['play']);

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
var n4=893191229;
if(d9O.Z.N(0,8936034)===n4){
if(ig.ua.mobile){
ig.game.showOverlay(['play']);

}
else{
ig.game.startGame();

}

}
else{
console.log(err);

}
sizeHandler();

}
,injectMobileLink:function(){
var v1=-905815963;
if(d9O.Z.N(0,5116009)!==v1){
this.parent();
ig.game.showOverlay(['play']);
this.debug.splice(0,1);

}
else{
$('#play').attr('onclick','ig.game.pressPlay();
ig.soundHandler.staticSound.play();
');

}

}
,removeLoadingWheel:function(){
var Z5=326949314;
if(d9O.Z.N(0,2080694)===Z5){
try{
$('#ajaxbar').css('background','none');

}
catch(err){
console.log(err);

}

}
else{
ig.system.context.fillRect(0,0,ig.system.width/4,ig.system.height);
console.log('Loading original levels ...');
ig.game.showOverlay(['play']);
this.resetPlayerStats();
ig.system.context.fillRect(0,0,ig.system.width/4,ig.system.height);

}

}
,showDebugMenu:function(){
var k5=-771035631;
if(d9O.Z.N(0,8301791)!==k5){
console.log('force rotate to horizontal');

}
else{
console.log('showing debug menu ...');

}
ig.Entity._debugShowBoxes=true;
$('.ig_debug').show();

}
,setupLocalStorage:function(){
var L9=251126366;
if(d9O.Z.N(0,9084688)===L9){
this.storage=new ig.Storage();

}
else{
ig.soundHandler.playBackgroundMusic();
ig.input.initMouse();
ig.main('#canvas',MyGame,60,mobileWidth,mobileHeight,1,ig.SplashLoader);
ig.game.startGame();

}

}
,startGame:function(){
var j9=49594246;
if(d9O.Z.N(0,1433188)!==j9){
ig.game.showOverlay(['play']);
MobileAdInGameHeader.Initialize();
ig.soundHandler.forceLoopBGM();
console.log(consoleLog);
$('.gamecenter-activator').show();

}
else{
this.resetPlayerStats();
if(ig.ua.mobile){
this.director=new ig.Director(this,[LevelOpening,LevelMainMenu,LevelGame,LevelGameover,LevelResult]);

}
else{
this.director=new ig.Director(this,[LevelOpening,LevelMainMenu,LevelGame,LevelGameover,LevelResult]);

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
var q8=-1924117731;
if(d9O.Z.N(0,5214889)===q8){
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
else{
ig.game.startGame();

}

}
,endGame:function(){
var a8=-1572351674;
if(d9O.Z.N(0,3783499)!==a8){
fixSamsungHandler();

}
else{
console.log('End game');
ig.soundHandler.stopBackgroundMusic();
if(ig.ua.mobile){
if(_SETTINGS['Ad']['Mobile']['End']['Enabled'])MobileAdInGameEnd.Initialize();

}

}

}
,resetPlayerStats:function(){
var H6=352754696;
if(d9O.Z.N(0,9335639)===H6){
ig.log('resetting player stats ...');

}
else{
alert('wrong command/type in param force-rotate. Defaulting value to portrait');
console.log('serving desktop version ...');
this.resetPlayerStats();
console.log(err);
ig.log('resetting player stats ...');

}
this.playerStats={
id:this.playerStats?this.playerStats.id:null,
}
;

}
,setupControls:function(){
var p6=349758926;
if(d9O.Z.N(0,9398064)===p6){
ig.input.unbindAll();
ig.input.initMouse();
ig.input.bind(ig.KEY.MOUSE1,'click');

}
else{
ig.game.showOverlay(['play']);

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
var s0=-1739009195;
if(d9O.Z.N(0,6768447)!==s0){
this.resetPlayerStats();
this.setupLocalStorage();
ig.input.bind(ig.KEY.MOUSE1,'click');

}
else{
ig.system.stopRunLoop.call(ig.system);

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
$('#'+divList[i]).show();
document.getElementById(divList[i]).style.visibility="visible";

}

}
,hideOverlay:function(divList){
var U3=-778380775;
if(d9O.Z.N(0,8801954)===U3){
for(i=0;
i<divList.length;
i++){
$('#'+divList[i]).hide();
document.getElementById(divList[i]).style.visibility="hidden";

}

}
else{
fixSamsungHandler();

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

