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
function d(b,j,z){
if(z===c&&1===b.nodeType)if(z="data-"+j.replace(uc,"-$1").toLowerCase(),z=b.getAttribute(z),"string"==typeof z){
try{
z="true"===z?!0:"false"===z?!1:"null"===z?null:+z+""===z?+z:vc.test(z)?f.parseJSON(z):z
}catch(d){

}f.data(b,j,z)
}else z=c;
return z
}function e(b){
for(var j in b)if(!("data"===j&&f.isEmptyObject(b[j]))&&"toJSON"!==j)return!1;
return!0
}function g(){
return!1
}function m(){
return!0
}function y(b){
return!b||!b.parentNode||11===b.parentNode.nodeType
}function n(b,
j){
do b=b[j];
while(b&&1!==b.nodeType);
return b
}function t(b,j,c){
j=j||0;
if(f.isFunction(j))return f.grep(b,function(b,u){
return!!j.call(b,u,b)===c
});
if(j.nodeType)return f.grep(b,function(b){
return b===j===c
});
if("string"==typeof j){
var d=f.grep(b,function(b){
return 1===b.nodeType
});
if(wc.test(j))return f.filter(j,d,!c);
j=f.filter(j,d)
}return f.grep(b,function(b){
return 0<=f.inArray(b,j)===c
})
}function C(b){
var j=zb.split("|");
b=b.createDocumentFragment();
if(b.createElement)for(;
j.length;
)b.createElement(j.pop());

return b
}function s(b,j){
if(1===j.nodeType&&f.hasData(b)){
var c,d,r;
d=f._data(b);
var v=f._data(j,d),l=d.events;
if(l)for(c in delete v.handle,v.events={

},l){
d=0;
for(r=l[c].length;
d<r;
d++)f.event.add(j,c,l[c][d])
}v.data&&(v.data=f.extend({

},v.data))
}
}function A(b,j){
var c;
1===j.nodeType&&(j.clearAttributes&&j.clearAttributes(),j.mergeAttributes&&j.mergeAttributes(b),c=j.nodeName.toLowerCase(),"object"===c?(j.parentNode&&(j.outerHTML=b.outerHTML),f.support.html5Clone&&b.innerHTML&&!f.trim(j.innerHTML)&&
(j.innerHTML=b.innerHTML)):"input"===c&&Ab.test(b.type)?(j.defaultChecked=j.checked=b.checked,j.value!==b.value&&(j.value=b.value)):"option"===c?j.selected=b.defaultSelected:"input"===c||"textarea"===c?j.defaultValue=b.defaultValue:"script"===c&&j.text!==b.text&&(j.text=b.text),j.removeAttribute(f.expando))
}function E(b){
return"undefined"!=typeof b.getElementsByTagName?b.getElementsByTagName("*"):"undefined"!=typeof b.querySelectorAll?b.querySelectorAll("*"):[]
}function G(b){
Ab.test(b.type)&&(b.defaultChecked=
b.checked)
}function p(b,j){
if(j in b)return j;
for(var c=j.charAt(0).toUpperCase()+j.slice(1),f=j,d=Bb.length;
d--;
)if(j=Bb[d]+c,j in b)return j;
return f
}function q(b,j){
return b=j||b,"none"===f.css(b,"display")||!f.contains(b.ownerDocument,b)
}function B(b,j){
for(var c,d,r=[],v=0,l=b.length;
v<l;
v++)c=b[v],c.style&&(r[v]=f._data(c,"olddisplay"),j?(!r[v]&&"none"===c.style.display&&(c.style.display=""),""===c.style.display&&q(c)&&(r[v]=f._data(c,"olddisplay",ya(c.nodeName)))):(d=Q(c,"display"),!r[v]&&
"none"!==d&&f._data(c,"olddisplay",d)));
for(v=0;
v<l;
v++)if(c=b[v],c.style&&(!j||"none"===c.style.display||""===c.style.display))c.style.display=j?r[v]||"":"none";
return b
}function N(b,j,c){
return(b=xc.exec(j))?Math.max(0,b[1]-(c||0))+(b[2]||"px"):j
}function R(b,j,c,d){
j=c===(d?"border":"content")?4:"width"===j?1:0;
for(var r=0;
4>j;
j+=2)"margin"===c&&(r+=f.css(b,c+fa[j],!0)),d?("content"===c&&(r-=parseFloat(Q(b,"padding"+fa[j]))||0),"margin"!==c&&(r-=parseFloat(Q(b,"border"+fa[j]+"Width"))||0)):(r+=
parseFloat(Q(b,"padding"+fa[j]))||0,"padding"!==c&&(r+=parseFloat(Q(b,"border"+fa[j]+"Width"))||0));
return r
}function M(b,j,c){
var d="width"===j?b.offsetWidth:b.offsetHeight,r=!0,v=f.support.boxSizing&&"border-box"===f.css(b,"boxSizing");
if(0>=d||null==d){
d=Q(b,j);
if(0>d||null==d)d=b.style[j];
if(za.test(d))return d;
r=v&&(f.support.boxSizingReliable||d===b.style[j]);
d=parseFloat(d)||0
}return d+R(b,j,c||(v?"border":"content"),r)+"px"
}function ya(b){
if(Za[b])return Za[b];
var j=f("<"+b+">").appendTo(D.body),
c=j.css("display");
j.remove();
if("none"===c||""===c){
ma=D.body.appendChild(ma||f.extend(D.createElement("iframe"),{
frameBorder:0,width:0,height:0
}));
if(!na||!ma.createElement)na=(ma.contentWindow||ma.contentDocument).document,na.write("<!doctype html><html><body>"),na.close();
j=na.body.appendChild(na.createElement(b));
c=Q(j,"display");
D.body.removeChild(ma)
}return Za[b]=c,c
}function Aa(b,j,c,d){
var r;
if(f.isArray(j))f.each(j,function(j,f){
c||yc.test(b)?d(b,f):Aa(b+"["+("object"==typeof f?j:"")+"]",
f,c,d)
});
else if(!c&&"object"===f.type(j))for(r in j)Aa(b+"["+r+"]",j[r],c,d);
else d(b,j)
}function K(b){
return function(j,c){
"string"!=typeof j&&(c=j,j="*");
var d,r,v=j.toLowerCase().split(ga),l=0,e=v.length;
if(f.isFunction(c))for(;
l<e;
l++)d=v[l],(r=/^\+/.test(d))&&(d=d.substr(1)||"*"),d=b[d]=b[d]||[],d[r?"unshift":"push"](c)
}
}function W(b,j,z,d,f,v){
f=f||j.dataTypes[0];
v=v||{

};
v[f]=!0;
var l;
f=b[f];
for(var e=0,p=f?f.length:0,g=b===ab;
e<p&&(g||!l);
e++)l=f[e](j,z,d),"string"==typeof l&&(!g||v[l]?l=
c:(j.dataTypes.unshift(l),l=W(b,j,z,d,l,v)));
return(g||!l)&&!v["*"]&&(l=W(b,j,z,d,"*",v)),l
}function Cb(b,j){
var z,d,r=f.ajaxSettings.flatOptions||{

};
for(z in j)j[z]!==c&&((r[z]?b:d||(d={

}))[z]=j[z]);
d&&f.extend(!0,b,d)
}function Ba(){
try{
return new b.XMLHttpRequest
}catch(u){

}
}function sa(){
return setTimeout(function(){
Ca=c
},0),Ca=f.now()
}function Db(b,j,c){
var d,r=0,v=Da.length,l=f.Deferred().always(function(){
delete e.elem
}),e=function(){
for(var j=Ca||sa(),j=Math.max(0,g.startTime+g.duration-j),
c=1-(j/g.duration||0),z=0,d=g.tweens.length;
z<d;
z++)g.tweens[z].run(c);
return l.notifyWith(b,[g,c,j]),1>c&&d?j:(l.resolveWith(b,[g]),!1)
},g=l.promise({
elem:b,props:f.extend({

},j),opts:f.extend(!0,{
specialEasing:{

}
},c),originalProperties:j,originalOptions:c,startTime:Ca||sa(),duration:c.duration,tweens:[],createTween:function(j,c){
var z=f.Tween(b,g.opts,j,c,g.opts.specialEasing[j]||g.opts.easing);
return g.tweens.push(z),z
},stop:function(j){
for(var c=0,z=j?g.tweens.length:0;
c<z;
c++)g.tweens[c].run(1);

return j?l.resolveWith(b,[g,j]):l.rejectWith(b,[g,j]),this
}
});
j=g.props;
c=g.opts.specialEasing;
var p,q,S,n;
for(d in j)if(p=f.camelCase(d),q=c[p],S=j[d],f.isArray(S)&&(q=S[1],S=j[d]=S[0]),d!==p&&(j[p]=S,delete j[d]),(n=f.cssHooks[p])&&"expand"in n)for(d in S=n.expand(S),delete j[p],S)d in j||(j[d]=S[d],c[d]=q);
else c[p]=q;
for(;
r<v;
r++)if(d=Da[r].call(g,b,j,g.opts))return d;
var m=g;
f.each(j,function(b,u){
for(var j=(ta[b]||[]).concat(ta["*"]),c=0,z=j.length;
c<z&&!j[c].call(m,b,u);
c++);

});
return f.isFunction(g.opts.start)&&
g.opts.start.call(b,g),f.fx.timer(f.extend(e,{
anim:g,queue:g.opts.queue,elem:b
})),g.progress(g.opts.progress).done(g.opts.done,g.opts.complete).fail(g.opts.fail).always(g.opts.always)
}function T(b,j,c,d,f){
return new T.prototype.init(b,j,c,d,f)
}function Ea(b,j){
var c,d={
height:b
},f=0;
for(j=j?1:0;
4>f;
f+=2-j)c=fa[f],d["margin"+c]=d["padding"+c]=b;
return j&&(d.opacity=d.width=b),d
}function Eb(b){
return f.isWindow(b)?b:9===b.nodeType?b.defaultView||b.parentWindow:!1
}var Fb,Fa,D=b.document,Ac=b.location,
Bc=b.navigator,Cc=b.jQuery,Dc=b.$,Gb=Array.prototype.push,ba=Array.prototype.slice,Hb=Array.prototype.indexOf,Ec=Object.prototype.toString,cb=Object.prototype.hasOwnProperty,db=String.prototype.trim,f=function(b,j){
return new f.fn.init(b,j,Fb)
},Ga=/[\-+]?(?:\d*\.|)\d+(?:[eE][\-+]?\d+|)/.source,Fc=/\S/,ga=/\s+/,Gc=/^[\s\uFEFF\xA0]+|[\s\uFEFF\xA0]+$/g,Hc=/^(?:[^#<]*(<[\w\W]+>)[^>]*$|#([\w\-]*)$)/,Ib=/^<(\w+)\s*\/?>(?:<\/\1>|)$/,Ic=/^[\],:{

}\s]*$/,Jc=/(?:^|:|,)(?:\s*\[)+/g,Kc=/\\(?:["\\\/bfnrt]|u[\da-fA-F]{
4
})/g,
Lc=/"[^"\\\r\n]*"|true|false|null|-?(?:\d\d*\.|)\d+(?:[eE][\-+]?\d+|)/g,Mc=/^-ms-/,Nc=/-([\da-z])/gi,Oc=function(b,j){
return(j+"").toUpperCase()
},Ha=function(){
D.addEventListener?(D.removeEventListener("DOMContentLoaded",Ha,!1),f.ready()):"complete"===D.readyState&&(D.detachEvent("onreadystatechange",Ha),f.ready())
},Jb={

};
f.fn=f.prototype={
constructor:f,init:function(b,j,z){
var d,r;
if(!b)return this;
if(b.nodeType)return this.context=this[0]=b,this.length=1,this;
if("string"==typeof b){
"<"===b.charAt(0)&&
">"===b.charAt(b.length-1)&&3<=b.length?d=[null,b,null]:d=Hc.exec(b);
if(d&&(d[1]||!j)){
if(d[1])return j=j instanceof f?j[0]:j,r=j&&j.nodeType?j.ownerDocument||j:D,b=f.parseHTML(d[1],r,!0),Ib.test(d[1])&&f.isPlainObject(j)&&this.attr.call(b,j,!0),f.merge(this,b);
if((j=D.getElementById(d[2]))&&j.parentNode){
if(j.id!==d[2])return z.find(b);
this.length=1;
this[0]=j
}return this.context=D,this.selector=b,this
}return!j||j.jquery?(j||z).find(b):this.constructor(j).find(b)
}return f.isFunction(b)?z.ready(b):
(b.selector!==c&&(this.selector=b.selector,this.context=b.context),f.makeArray(b,this))
},selector:"",jquery:"1.8.2",length:0,size:function(){
return this.length
},toArray:function(){
return ba.call(this)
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
return this.pushStack(ba.apply(this,arguments),"slice",ba.call(arguments).join(","))
},map:function(b){
return this.pushStack(f.map(this,function(j,c){
return b.call(j,c,j)
}))
},end:function(){
return this.prevObject||this.constructor(null)
},push:Gb,sort:[].sort,splice:[].splice
};

f.fn.init.prototype=f.fn;
f.extend=f.fn.extend=function(){
var b,j,z,d,r,v,l=arguments[0]||{

},e=1,g=arguments.length,p=!1;
"boolean"==typeof l&&(p=l,l=arguments[1]||{

},e=2);
"object"!=typeof l&&!f.isFunction(l)&&(l={

});
for(g===e&&(l=this,--e);
e<g;
e++)if(null!=(b=arguments[e]))for(j in b)z=l[j],d=b[j],l!==d&&(p&&d&&(f.isPlainObject(d)||(r=f.isArray(d)))?(r?(r=!1,v=z&&f.isArray(z)?z:[]):v=z&&f.isPlainObject(z)?z:{

},l[j]=f.extend(p,v,d)):d!==c&&(l[j]=d));
return l
};
f.extend({
noConflict:function(u){
return b.$===
f&&(b.$=Dc),u&&b.jQuery===f&&(b.jQuery=Cc),f
},isReady:!1,readyWait:1,holdReady:function(b){
b?f.readyWait++:f.ready(!0)
},ready:function(b){
if(!(!0===b?--f.readyWait:f.isReady)){
if(!D.body)return setTimeout(f.ready,1);
f.isReady=!0;
!0!==b&&0<--f.readyWait||(Fa.resolveWith(D,[f]),f.fn.trigger&&f(D).trigger("ready").off("ready"))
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
return null==b?String(b):Jb[Ec.call(b)]||"object"
},isPlainObject:function(b){
if(!b||"object"!==f.type(b)||b.nodeType||f.isWindow(b))return!1;
try{
if(b.constructor&&!cb.call(b,"constructor")&&!cb.call(b.constructor.prototype,"isPrototypeOf"))return!1
}catch(j){
return!1
}for(var d in b);
return d===c||cb.call(b,d)
},isEmptyObject:function(b){
for(var j in b)return!1;
return!0
},error:function(b){
throw Error(b);

},parseHTML:function(b,j,c){
var d;
return!b||"string"!=typeof b?null:
("boolean"==typeof j&&(c=j,j=0),j=j||D,(d=Ib.exec(b))?[j.createElement(d[1])]:(d=f.buildFragment([b],j,c?null:[]),f.merge([],(d.cacheable?f.clone(d.fragment):d.fragment).childNodes)))
},parseJSON:function(u){
if(!u||"string"!=typeof u)return null;
u=f.trim(u);
if(b.JSON&&b.JSON.parse)return b.JSON.parse(u);
if(Ic.test(u.replace(Kc,"@").replace(Lc,"]").replace(Jc,"")))return(new Function("return "+u))();
f.error("Invalid JSON: "+u)
},parseXML:function(u){
var j,d;
if(!u||"string"!=typeof u)return null;
try{
b.DOMParser?
(d=new DOMParser,j=d.parseFromString(u,"text/xml")):(j=new ActiveXObject("Microsoft.XMLDOM"),j.async="false",j.loadXML(u))
}catch(F){
j=c
}return(!j||!j.documentElement||j.getElementsByTagName("parsererror").length)&&f.error("Invalid XML: "+u),j
},noop:function(){

},globalEval:function(u){
u&&Fc.test(u)&&(b.execScript||function(u){
b.eval.call(b,u)
})(u)
},camelCase:function(b){
return b.replace(Mc,"ms-").replace(Nc,Oc)
},nodeName:function(b,j){
return b.nodeName&&b.nodeName.toLowerCase()===j.toLowerCase()
},
each:function(b,j,d){
var F,r=0,v=b.length,l=v===c||f.isFunction(b);
if(d)if(l)for(F in b){
if(!1===j.apply(b[F],d))break
}else for(;
r<v&&!1!==j.apply(b[r++],d);
);
else if(l)for(F in b){
if(!1===j.call(b[F],F,b[F]))break
}else for(;
r<v&&!1!==j.call(b[r],r,b[r++]);
);
return b
},trim:db&&!db.call("\ufeff\u00a0")?function(b){
return null==b?"":db.call(b)
}:function(b){
return null==b?"":(b+"").replace(Gc,"")
},makeArray:function(b,j){
var c,d=j||[];
return null!=b&&(c=f.type(b),null==b.length||"string"===c||"function"===
c||"regexp"===c||f.isWindow(b)?Gb.call(d,b):f.merge(d,b)),d
},inArray:function(b,j,c){
var d;
if(j){
if(Hb)return Hb.call(j,b,c);
d=j.length;
for(c=c?0>c?Math.max(0,d+c):c:0;
c<d;
c++)if(c in j&&j[c]===b)return c
}return-1
},merge:function(b,j){
var d=j.length,f=b.length,r=0;
if("number"==typeof d)for(;
r<d;
r++)b[f++]=j[r];
else for(;
j[r]!==c;
)b[f++]=j[r++];
return b.length=f,b
},grep:function(b,j,c){
var d,f=[],v=0,l=b.length;
for(c=!!c;
v<l;
v++)d=!!j(b[v],v),c!==d&&f.push(b[v]);
return f
},map:function(b,j,d){
var F,
r,v=[],l=0,e=b.length;
if(b instanceof f||e!==c&&"number"==typeof e&&(0<e&&b[0]&&b[e-1]||0===e||f.isArray(b)))for(;
l<e;
l++)F=j(b[l],l,d),null!=F&&(v[v.length]=F);
else for(r in b)F=j(b[r],r,d),null!=F&&(v[v.length]=F);
return v.concat.apply([],v)
},guid:1,proxy:function(b,j){
var d,F,r;
return"string"==typeof j&&(d=b[j],j=b,b=d),f.isFunction(b)?(F=ba.call(arguments,2),r=function(){
return b.apply(j,F.concat(ba.call(arguments)))
},r.guid=b.guid=b.guid||f.guid++,r):c
},access:function(b,j,d,F,r,v,l){
var e,g=
null==d,p=0,q=b.length;
if(d&&"object"==typeof d){
for(p in d)f.access(b,j,p,d[p],1,v,F);
r=1
}else if(F!==c){
e=l===c&&f.isFunction(F);
g&&(e?(e=j,j=function(b,u,j){
return e.call(f(b),j)
}):(j.call(b,F),j=null));
if(j)for(;
p<q;
p++)j(b[p],d,e?F.call(b[p],p,j(b[p],d)):F,l);
r=1
}return r?b:g?j.call(b):q?j(b[0],d):v
},now:function(){
return(new Date).getTime()
}
});
f.ready.promise=function(u){
if(!Fa)if(Fa=f.Deferred(),"complete"===D.readyState)setTimeout(f.ready,1);
else if(D.addEventListener)D.addEventListener("DOMContentLoaded",
Ha,!1),b.addEventListener("load",f.ready,!1);
else{
D.attachEvent("onreadystatechange",Ha);
b.attachEvent("onload",f.ready);
var j=!1;
try{
j=null==b.frameElement&&D.documentElement
}catch(c){

}j&&j.doScroll&&function r(){
if(!f.isReady){
try{
j.doScroll("left")
}catch(b){
return setTimeout(r,50)
}f.ready()
}
}()
}return Fa.promise(u)
};
f.each("Boolean Number String Function Array Date RegExp Object".split(" "),function(b,j){
Jb["[object "+j+"]"]=j.toLowerCase()
});
Fb=f(D);
var Kb={

};
f.Callbacks=function(b){
var j;
if("string"==
typeof b){
if(!(j=Kb[b])){
j=b;
var d=Kb[j]={

};
j=(f.each(j.split(ga),function(b,u){
d[u]=!0
}),d)
}
}else j=f.extend({

},b);
b=j;
var F,r,e,l,g,p,q=[],n=!b.once&&[],S=function(j){
F=b.memory&&j;
r=!0;
p=l||0;
l=0;
g=q.length;
for(e=!0;
q&&p<g;
p++)if(!1===q[p].apply(j[0],j[1])&&b.stopOnFalse){
F=!1;
break
}e=!1;
q&&(n?n.length&&S(n.shift()):F?q=[]:m.disable())
},m={
add:function(){
if(q){
var j=q.length;
(function zc(j){
f.each(j,function(j,c){
var d=f.type(c);
"function"===d&&(!b.unique||!m.has(c))?q.push(c):c&&c.length&&"string"!==
d&&zc(c)
})
})(arguments);
e?g=q.length:F&&(l=j,S(F))
}return this
},remove:function(){
return q&&f.each(arguments,function(b,u){
for(var j;
-1<(j=f.inArray(u,q,j));
)q.splice(j,1),e&&(j<=g&&g--,j<=p&&p--)
}),this
},has:function(b){
return-1<f.inArray(b,q)
},empty:function(){
return q=[],this
},disable:function(){
return q=n=F=c,this
},disabled:function(){
return!q
},lock:function(){
return n=c,F||m.disable(),this
},locked:function(){
return!n
},fireWith:function(b,u){
return u=u||[],u=[b,u.slice?u.slice():u],q&&(!r||n)&&
(e?n.push(u):S(u)),this
},fire:function(){
return m.fireWith(this,arguments),this
},fired:function(){
return!!r
}
};
return m
};
f.extend({
Deferred:function(b){
var j=[["resolve","done",f.Callbacks("once memory"),"resolved"],["reject","fail",f.Callbacks("once memory"),"rejected"],["notify","progress",f.Callbacks("memory")]],c="pending",d={
state:function(){
return c
},always:function(){
return r.done(arguments).fail(arguments),this
},then:function(){
var b=arguments;
return f.Deferred(function(u){
f.each(j,function(j,
c){
var d=c[0],z=b[j];
r[c[1]](f.isFunction(z)?function(){
var b=z.apply(this,arguments);
b&&f.isFunction(b.promise)?b.promise().done(u.resolve).fail(u.reject).progress(u.notify):u[d+"With"](this===r?u:this,[b])
}:u[d])
});
b=null
}).promise()
},promise:function(b){
return null!=b?f.extend(b,d):d
}
},r={

};
return d.pipe=d.then,f.each(j,function(b,u){
var f=u[2],e=u[3];
d[u[1]]=f.add;
e&&f.add(function(){
c=e
},j[b^1][2].disable,j[2][2].lock);
r[u[0]]=f.fire;
r[u[0]+"With"]=f.fireWith
}),d.promise(r),b&&b.call(r,r),r
},
when:function(b){
var j=0,c=ba.call(arguments),d=c.length,r=1!==d||b&&f.isFunction(b.promise)?d:0,e=1===r?b:f.Deferred(),l=function(b,u,j){
return function(c){
u[b]=this;
j[b]=1<arguments.length?ba.call(arguments):c;
j===g?e.notifyWith(u,j):--r||e.resolveWith(u,j)
}
},g,p,q;
if(1<d){
g=Array(d);
p=Array(d);
for(q=Array(d);
j<d;
j++)c[j]&&f.isFunction(c[j].promise)?c[j].promise().done(l(j,q,c)).fail(e.reject).progress(l(j,p,g)):--r
}return r||e.resolveWith(q,c),e.promise()
}
});
var Pc=f,eb,P,Ia,ha,Ja,Ka,U,ia,La,fb,
ua,Lb,L=D.createElement("div");
L.setAttribute("className","t");
L.innerHTML="  <link/><table></table><a href='/a'>a</a><input type='checkbox'/>";
Ia=L.getElementsByTagName("*");
ha=L.getElementsByTagName("a")[0];
ha.style.cssText="top:1px;
float:left;
opacity:.5";
if(!Ia||!Ia.length)eb={

};
else{
Ja=D.createElement("select");
Ka=Ja.appendChild(D.createElement("option"));
U=L.getElementsByTagName("input")[0];
P={
leadingWhitespace:3===L.firstChild.nodeType,tbody:!L.getElementsByTagName("tbody").length,htmlSerialize:!!L.getElementsByTagName("link").length,
style:/top/.test(ha.getAttribute("style")),hrefNormalized:"/a"===ha.getAttribute("href"),opacity:/^0.5/.test(ha.style.opacity),cssFloat:!!ha.style.cssFloat,checkOn:"on"===U.value,optSelected:Ka.selected,getSetAttribute:"t"!==L.className,enctype:!!D.createElement("form").enctype,html5Clone:"<:nav></:nav>"!==D.createElement("nav").cloneNode(!0).outerHTML,boxModel:"CSS1Compat"===D.compatMode,submitBubbles:!0,changeBubbles:!0,focusinBubbles:!1,deleteExpando:!0,noCloneEvent:!0,inlineBlockNeedsLayout:!1,
shrinkWrapBlocks:!1,reliableMarginRight:!0,boxSizingReliable:!0,pixelPosition:!1
};
U.checked=!0;
P.noCloneChecked=U.cloneNode(!0).checked;
Ja.disabled=!0;
P.optDisabled=!Ka.disabled;
try{
delete L.test
}catch(Rd){
P.deleteExpando=!1
}!L.addEventListener&&L.attachEvent&&L.fireEvent&&(L.attachEvent("onclick",Lb=function(){
P.noCloneEvent=!1
}),L.cloneNode(!0).fireEvent("onclick"),L.detachEvent("onclick",Lb));
U=D.createElement("input");
U.value="t";
U.setAttribute("type","radio");
P.radioValue="t"===U.value;
U.setAttribute("checked",
"checked");
U.setAttribute("name","t");
L.appendChild(U);
ia=D.createDocumentFragment();
ia.appendChild(L.lastChild);
P.checkClone=ia.cloneNode(!0).cloneNode(!0).lastChild.checked;
P.appendChecked=U.checked;
ia.removeChild(U);
ia.appendChild(L);
if(L.attachEvent)for(fb in{
submit:!0,change:!0,focusin:!0
})La="on"+fb,(ua=La in L)||(L.setAttribute(La,"return;
"),ua="function"==typeof L[La]),P[fb+"Bubbles"]=ua;
eb=(f(function(){
var u,j,c,d,f=D.getElementsByTagName("body")[0];
f&&(u=D.createElement("div"),u.style.cssText=
"visibility:hidden;
border:0;
width:0;
height:0;
position:static;
top:0;
margin-top:1px",f.insertBefore(u,f.firstChild),j=D.createElement("div"),u.appendChild(j),j.innerHTML="<table><tr><td></td><td>t</td></tr></table>",c=j.getElementsByTagName("td"),c[0].style.cssText="padding:0;
margin:0;
border:0;
display:none",ua=0===c[0].offsetHeight,c[0].style.display="",c[1].style.display="none",P.reliableHiddenOffsets=ua&&0===c[0].offsetHeight,j.innerHTML="",j.style.cssText="box-sizing:border-box;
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
P.boxSizing=4===j.offsetWidth,P.doesNotIncludeMarginInBodyOffset=1!==f.offsetTop,b.getComputedStyle&&(P.pixelPosition="1%"!==(b.getComputedStyle(j,null)||{

}).top,P.boxSizingReliable="4px"===(b.getComputedStyle(j,null)||{
width:"4px"
}).width,d=D.createElement("div"),d.style.cssText=j.style.cssText="padding:0;
margin:0;
border:0;
display:block;
overflow:hidden;
",d.style.marginRight=d.style.width="0",j.style.width="1px",j.appendChild(d),P.reliableMarginRight=!parseFloat((b.getComputedStyle(d,null)||{

}).marginRight)),
"undefined"!=typeof j.style.zoom&&(j.innerHTML="",j.style.cssText="padding:0;
margin:0;
border:0;
display:block;
overflow:hidden;
width:1px;
padding:1px;
display:inline;
zoom:1",P.inlineBlockNeedsLayout=3===j.offsetWidth,j.style.display="block",j.style.overflow="visible",j.innerHTML="<div></div>",j.firstChild.style.width="5px",P.shrinkWrapBlocks=3!==j.offsetWidth,u.style.zoom=1),f.removeChild(u))
}),ia.removeChild(L),Ia=ha=Ja=Ka=U=ia=L=null,P)
}Pc.support=eb;
var vc=/(?:\{
[\s\S]*\
}|\[[\s\S]*\])$/,uc=/([A-Z])/g;

f.extend({
cache:{

},deletedIds:[],uuid:0,expando:"jQuery"+(f.fn.jquery+Math.random()).replace(/\D/g,""),noData:{
embed:!0,object:"clsid:D27CDB6E-AE6D-11cf-96B8-444553540000",applet:!0
},hasData:function(b){
return b=b.nodeType?f.cache[b[f.expando]]:b[f.expando],!!b&&!e(b)
},data:function(b,j,d,F){
if(f.acceptData(b)){
var r,e,l=f.expando,g="string"==typeof j,p=b.nodeType,q=p?f.cache:b,n=p?b[l]:b[l]&&l;
if(n&&q[n]&&(F||q[n].data)||!(g&&d===c)){
n||(p?b[l]=n=f.deletedIds.pop()||f.guid++:n=l);
q[n]||(q[n]={

},
p||(q[n].toJSON=f.noop));
if("object"==typeof j||"function"==typeof j)F?q[n]=f.extend(q[n],j):q[n].data=f.extend(q[n].data,j);
return r=q[n],F||(r.data||(r.data={

}),r=r.data),d!==c&&(r[f.camelCase(j)]=d),g?(e=r[j],null==e&&(e=r[f.camelCase(j)])):e=r,e
}
}
},removeData:function(b,j,c){
if(f.acceptData(b)){
var d,r,v,l=b.nodeType,g=l?f.cache:b,p=l?b[f.expando]:f.expando;
if(g[p]){
if(j&&(d=c?g[p]:g[p].data)){
f.isArray(j)||(j in d?j=[j]:(j=f.camelCase(j),j in d?j=[j]:j=j.split(" ")));
r=0;
for(v=j.length;
r<v;
r++)delete d[j[r]];

if(!(c?e:f.isEmptyObject)(d))return
}if(c||!(delete g[p].data,!e(g[p])))l?f.cleanData([b],!0):f.support.deleteExpando||g!=g.window?delete g[p]:g[p]=null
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
var z,F,r,e,l,g=this[0],p=0,q=null;
if(b===c){
if(this.length&&(q=f.data(g),1===g.nodeType&&!f._data(g,"parsedAttrs"))){
r=g.attributes;
for(l=r.length;
p<
l;
p++)e=r[p].name,e.indexOf("data-")||(e=f.camelCase(e.substring(5)),d(g,e,q[e]));
f._data(g,"parsedAttrs",!0)
}return q
}return"object"==typeof b?this.each(function(){
f.data(this,b)
}):(z=b.split(".",2),z[1]=z[1]?"."+z[1]:"",F=z[1]+"!",f.access(this,function(j){
if(j===c)return q=this.triggerHandler("getData"+F,[z[0]]),q===c&&g&&(q=f.data(g,b),q=d(g,b,q)),q===c&&z[1]?this.data(z[0]):q;
z[1]=j;
this.each(function(){
var c=f(this);
c.triggerHandler("setData"+F,z);
f.data(this,b,j);
c.triggerHandler("changeData"+
F,z)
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
var c=f.queue(b,j),d=c.length,r=c.shift(),e=f._queueHooks(b,j),l=function(){
f.dequeue(b,j)
};
"inprogress"===r&&(r=c.shift(),d--);
r&&("fx"===j&&c.unshift("inprogress"),delete e.stop,r.call(b,l,e));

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
var d,F=1,r=f.Deferred(),e=this,l=this.length,g=function(){
--F||r.resolveWith(e,[e])
};
"string"!=typeof b&&(j=b,b=c);
for(b=b||"fx";
l--;
)(d=f._data(e[l],b+"queueHooks"))&&d.empty&&(F++,d.empty.add(g));
return g(),r.promise(j)
}
});
var ca,Mb,Nb,Ob=/[\t\r\n]/g,Qc=/\r/g,Rc=/^(?:button|input)$/i,
Sc=/^(?:button|input|object|select|textarea)$/i,Tc=/^a(?:rea|)$/i,Pb=/^(?:autofocus|autoplay|async|checked|controls|defer|disabled|hidden|loop|multiple|open|readonly|required|scoped|selected)$/i,Qb=f.support.getSetAttribute;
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
var j,c,d,r,e,l,g;
if(f.isFunction(b))return this.each(function(j){
f(this).addClass(b.call(this,j,this.className))
});
if(b&&"string"==typeof b){
j=b.split(ga);
c=0;
for(d=this.length;
c<d;
c++)if(r=this[c],1===r.nodeType)if(!r.className&&1===j.length)r.className=b;
else{
e=" "+r.className+" ";
l=0;
for(g=j.length;
l<g;
l++)0>e.indexOf(" "+j[l]+" ")&&(e+=j[l]+" ");
r.className=f.trim(e)
}
}return this
},removeClass:function(b){
var j,
d,F,r,e,l,g;
if(f.isFunction(b))return this.each(function(j){
f(this).removeClass(b.call(this,j,this.className))
});
if(b&&"string"==typeof b||b===c){
j=(b||"").split(ga);
l=0;
for(g=this.length;
l<g;
l++)if(F=this[l],1===F.nodeType&&F.className){
d=(" "+F.className+" ").replace(Ob," ");
r=0;
for(e=j.length;
r<e;
r++)for(;
0<=d.indexOf(" "+j[r]+" ");
)d=d.replace(" "+j[r]+" "," ");
F.className=b?f.trim(d):""
}
}return this
},toggleClass:function(b,j){
var c=typeof b,d="boolean"==typeof j;
return f.isFunction(b)?this.each(function(c){
f(this).toggleClass(b.call(this,
c,this.className,j),j)
}):this.each(function(){
if("string"===c)for(var r,e=0,l=f(this),g=j,p=b.split(ga);
r=p[e++];
)g=d?g:!l.hasClass(r),l[g?"addClass":"removeClass"](r);
else if("undefined"===c||"boolean"===c)this.className&&f._data(this,"__className__",this.className),this.className=this.className||!1===b?"":f._data(this,"__className__")||""
})
},hasClass:function(b){
b=" "+b+" ";
for(var j=0,c=this.length;
j<c;
j++)if(1===this[j].nodeType&&0<=(" "+this[j].className+" ").replace(Ob," ").indexOf(b))return!0;

return!1
},val:function(b){
var j,d,F,r=this[0];
if(arguments.length)return F=f.isFunction(b),this.each(function(d){
var z,r=f(this);
if(1===this.nodeType&&(F?z=b.call(this,d,r.val()):z=b,null==z?z="":"number"==typeof z?z+="":f.isArray(z)&&(z=f.map(z,function(b){
return null==b?"":b+""
})),j=f.valHooks[this.type]||f.valHooks[this.nodeName.toLowerCase()],!j||!("set"in j)||j.set(this,z,"value")===c))this.value=z
});
if(r)return j=f.valHooks[r.type]||f.valHooks[r.nodeName.toLowerCase()],j&&"get"in j&&(d=j.get(r,
"value"))!==c?d:(d=r.value,"string"==typeof d?d.replace(Qc,""):null==d?"":d)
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
var j,c,d=b.selectedIndex,r=[],e=b.options,l="select-one"===b.type;
if(0>d)return null;
b=l?d:0;
for(c=l?d+1:e.length;
b<c;
b++)if(j=e[b],j.selected&&(f.support.optDisabled?!j.disabled:null===j.getAttribute("disabled"))&&(!j.parentNode.disabled||!f.nodeName(j.parentNode,"optgroup"))){
j=f(j).val();

if(l)return j;
r.push(j)
}return l&&!r.length&&e.length?f(e[d]).val():r
},set:function(b,c){
var d=f.makeArray(c);
return f(b).find("option").each(function(){
this.selected=0<=f.inArray(f(this).val(),d)
}),d.length||(b.selectedIndex=-1),d
}
}
},attrFn:{

},attr:function(b,j,d,F){
var r,e,l=b.nodeType;
if(b&&!(3===l||8===l||2===l)){
if(F&&f.isFunction(f.fn[j]))return f(b)[j](d);
if("undefined"==typeof b.getAttribute)return f.prop(b,j,d);
(F=1!==l||!f.isXMLDoc(b))&&(j=j.toLowerCase(),e=f.attrHooks[j]||(Pb.test(j)?Mb:
ca));
if(d!==c){
if(null===d){
f.removeAttr(b,j);
return
}return e&&"set"in e&&F&&(r=e.set(b,d,j))!==c?r:(b.setAttribute(j,d+""),d)
}return e&&"get"in e&&F&&null!==(r=e.get(b,j))?r:(r=b.getAttribute(j),null===r?c:r)
}
},removeAttr:function(b,c){
var d,F,e,v,l=0;
if(c&&1===b.nodeType)for(F=c.split(ga);
l<F.length;
l++)(e=F[l])&&(d=f.propFix[e]||e,v=Pb.test(e),v||f.attr(b,e,""),b.removeAttribute(Qb?e:d),v&&d in b&&(b[d]=!1))
},attrHooks:{
type:{
set:function(b,c){
if(Rc.test(b.nodeName)&&b.parentNode)f.error("type property can't be changed");

else if(!f.support.radioValue&&"radio"===c&&f.nodeName(b,"input")){
var d=b.value;
return b.setAttribute("type",c),d&&(b.value=d),c
}
}
},value:{
get:function(b,c){
return ca&&f.nodeName(b,"button")?ca.get(b,c):c in b?b.value:null
},set:function(b,c,d){
if(ca&&f.nodeName(b,"button"))return ca.set(b,c,d);
b.value=c
}
}
},propFix:{
tabindex:"tabIndex",readonly:"readOnly","for":"htmlFor","class":"className",maxlength:"maxLength",cellspacing:"cellSpacing",cellpadding:"cellPadding",rowspan:"rowSpan",colspan:"colSpan",
usemap:"useMap",frameborder:"frameBorder",contenteditable:"contentEditable"
},prop:function(b,j,d){
var e,r,v,l=b.nodeType;
if(b&&!(3===l||8===l||2===l))return v=1!==l||!f.isXMLDoc(b),v&&(j=f.propFix[j]||j,r=f.propHooks[j]),d!==c?r&&"set"in r&&(e=r.set(b,d,j))!==c?e:b[j]=d:r&&"get"in r&&null!==(e=r.get(b,j))?e:b[j]
},propHooks:{
tabIndex:{
get:function(b){
var j=b.getAttributeNode("tabindex");
return j&&j.specified?parseInt(j.value,10):Sc.test(b.nodeName)||Tc.test(b.nodeName)&&b.href?0:c
}
}
}
});
Mb={
get:function(b,
j){
var d,e=f.prop(b,j);
return!0===e||"boolean"!=typeof e&&(d=b.getAttributeNode(j))&&!1!==d.nodeValue?j.toLowerCase():c
},set:function(b,c,d){
var e;
return!1===c?f.removeAttr(b,d):(e=f.propFix[d]||d,e in b&&(b[e]=!0),b.setAttribute(d,d.toLowerCase())),d
}
};
Qb||(Nb={
name:!0,id:!0,coords:!0
},ca=f.valHooks.button={
get:function(b,j){
var d;
return d=b.getAttributeNode(j),d&&(Nb[j]?""!==d.value:d.specified)?d.value:c
},set:function(b,c,d){
var f=b.getAttributeNode(d);
return f||(f=D.createAttribute(d),b.setAttributeNode(f)),
f.value=c+""
}
},f.each(["width","height"],function(b,c){
f.attrHooks[c]=f.extend(f.attrHooks[c],{
set:function(b,u){
if(""===u)return b.setAttribute(c,"auto"),u
}
})
}),f.attrHooks.contenteditable={
get:ca.get,set:function(b,c,d){
""===c&&(c="false");
ca.set(b,c,d)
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
var gb=/^(?:textarea|input|select)$/i,Rb=/^([^\.]*|)(?:\.(.+)|)$/,Uc=/(?:^|\s)hover(\.\S+|)\b/,Vc=/^key/,Wc=/^(?:mouse|contextmenu)|click/,Sb=/^(?:focusinfocus|focusoutblur)$/,Tb=function(b){
return f.event.special.hover?b:b.replace(Uc,"mouseenter$1 mouseleave$1")
};
f.event={
add:function(b,j,d,e,r){
var v,l,g,p,q,n,m,B,t;
if(!(3===b.nodeType||8===b.nodeType||!j||!d||!(v=f._data(b)))){
d.handler&&(m=d,d=m.handler,r=m.selector);

d.guid||(d.guid=f.guid++);
(g=v.events)||(v.events=g={

});
(l=v.handle)||(v.handle=l=function(b){
return"undefined"!=typeof f&&(!b||f.event.triggered!==b.type)?f.event.dispatch.apply(l.elem,arguments):c
},l.elem=b);
j=f.trim(Tb(j)).split(" ");
for(v=0;
v<j.length;
v++){
p=Rb.exec(j[v])||[];
q=p[1];
n=(p[2]||"").split(".").sort();
t=f.event.special[q]||{

};
q=(r?t.delegateType:t.bindType)||q;
t=f.event.special[q]||{

};
p=f.extend({
type:q,origType:p[1],data:e,handler:d,guid:d.guid,selector:r,needsContext:r&&f.expr.match.needsContext.test(r),
namespace:n.join(".")
},m);
B=g[q];
if(!B&&(B=g[q]=[],B.delegateCount=0,!t.setup||!1===t.setup.call(b,e,n,l)))b.addEventListener?b.addEventListener(q,l,!1):b.attachEvent&&b.attachEvent("on"+q,l);
t.add&&(t.add.call(b,p),p.handler.guid||(p.handler.guid=d.guid));
r?B.splice(B.delegateCount++,0,p):B.push(p);
f.event.global[q]=!0
}b=null
}
},global:{

},remove:function(b,c,d,e,r){
var v,l,g,p,q,n,m,B,t,A,s=f.hasData(b)&&f._data(b);
if(s&&(m=s.events)){
c=f.trim(Tb(c||"")).split(" ");
for(v=0;
v<c.length;
v++)if(l=Rb.exec(c[v])||
[],g=p=l[1],l=l[2],g){
B=f.event.special[g]||{

};
g=(e?B.delegateType:B.bindType)||g;
t=m[g]||[];
q=t.length;
l=l?RegExp("(^|\\.)"+l.split(".").sort().join("\\.(?:.*\\.|)")+"(\\.|$)"):null;
for(n=0;
n<t.length;
n++)A=t[n],(r||p===A.origType)&&(!d||d.guid===A.guid)&&(!l||l.test(A.namespace))&&(!e||e===A.selector||"**"===e&&A.selector)&&(t.splice(n--,1),A.selector&&t.delegateCount--,B.remove&&B.remove.call(b,A));
0===t.length&&q!==t.length&&((!B.teardown||!1===B.teardown.call(b,l,s.handle))&&f.removeEvent(b,
g,s.handle),delete m[g])
}else for(g in m)f.event.remove(b,g+c[v],d,e,!0);
f.isEmptyObject(m)&&(delete s.handle,f.removeData(b,"events",!0))
}
},customEvent:{
getData:!0,setData:!0,changeData:!0
},trigger:function(u,j,d,e){
if(!d||3!==d.nodeType&&8!==d.nodeType){
var r,v,l,g,p,q,n,m=u.type||u;
g=[];
if(!Sb.test(m+f.event.triggered)&&(0<=m.indexOf("!")&&(m=m.slice(0,-1),r=!0),0<=m.indexOf(".")&&(g=m.split("."),m=g.shift(),g.sort()),d&&!f.event.customEvent[m]||f.event.global[m]))if(u="object"==typeof u?u[f.expando]?
u:new f.Event(m,u):new f.Event(m),u.type=m,u.isTrigger=!0,u.exclusive=r,u.namespace=g.join("."),u.namespace_re=u.namespace?RegExp("(^|\\.)"+g.join("\\.(?:.*\\.|)")+"(\\.|$)"):null,g=0>m.indexOf(":")?"on"+m:"",d){
if(u.result=c,u.target||(u.target=d),j=null!=j?f.makeArray(j):[],j.unshift(u),p=f.event.special[m]||{

},!(p.trigger&&!1===p.trigger.apply(d,j))){
n=[[d,p.bindType||m]];
if(!e&&!p.noBubble&&!f.isWindow(d)){
v=p.delegateType||m;
r=Sb.test(v+m)?d:d.parentNode;
for(l=d;
r;
r=r.parentNode)n.push([r,v]),
l=r;
l===(d.ownerDocument||D)&&n.push([l.defaultView||l.parentWindow||b,v])
}for(v=0;
v<n.length&&!u.isPropagationStopped();
v++)r=n[v][0],u.type=n[v][1],(q=(f._data(r,"events")||{

})[u.type]&&f._data(r,"handle"))&&q.apply(r,j),(q=g&&r[g])&&f.acceptData(r)&&q.apply&&!1===q.apply(r,j)&&u.preventDefault();
return u.type=m,!e&&!u.isDefaultPrevented()&&(!p._default||!1===p._default.apply(d.ownerDocument,j))&&("click"!==m||!f.nodeName(d,"a"))&&f.acceptData(d)&&g&&d[m]&&("focus"!==m&&"blur"!==m||0!==u.target.offsetWidth)&&
!f.isWindow(d)&&(l=d[g],l&&(d[g]=null),f.event.triggered=m,d[m](),f.event.triggered=c,l&&(d[g]=l)),u.result
}
}else for(v in d=f.cache,d)d[v].events&&d[v].events[m]&&f.event.trigger(u,j,d[v].handle.elem,!0)
}
},dispatch:function(u){
u=f.event.fix(u||b.event);
var j,d,e,r,v,l,g=(f._data(this,"events")||{

})[u.type]||[],p=g.delegateCount,q=ba.call(arguments),n=!u.exclusive&&!u.namespace,m=f.event.special[u.type]||{

},B=[];
q[0]=u;
u.delegateTarget=this;
if(!(m.preDispatch&&!1===m.preDispatch.call(this,u))){
if(p&&
(!u.button||"click"!==u.type))for(d=u.target;
d!=this;
d=d.parentNode||this)if(!0!==d.disabled||"click"!==u.type){
r={

};
v=[];
for(j=0;
j<p;
j++)e=g[j],l=e.selector,r[l]===c&&(r[l]=e.needsContext?0<=f(l,this).index(d):f.find(l,this,null,[d]).length),r[l]&&v.push(e);
v.length&&B.push({
elem:d,matches:v
})
}g.length>p&&B.push({
elem:this,matches:g.slice(p)
});
for(j=0;
j<B.length&&!u.isPropagationStopped();
j++){
r=B[j];
u.currentTarget=r.elem;
for(d=0;
d<r.matches.length&&!u.isImmediatePropagationStopped();
d++)if(e=r.matches[d],
n||!u.namespace&&!e.namespace||u.namespace_re&&u.namespace_re.test(e.namespace))u.data=e.data,u.handleObj=e,e=((f.event.special[e.origType]||{

}).handle||e.handler).apply(r.elem,q),e!==c&&(u.result=e,!1===e&&(u.preventDefault(),u.stopPropagation()))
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
var d,f,e,v=j.button,l=j.fromElement;
return null==b.pageX&&null!=j.clientX&&(d=b.target.ownerDocument||D,f=d.documentElement,e=d.body,b.pageX=j.clientX+(f&&f.scrollLeft||e&&e.scrollLeft||0)-(f&&f.clientLeft||
e&&e.clientLeft||0),b.pageY=j.clientY+(f&&f.scrollTop||e&&e.scrollTop||0)-(f&&f.clientTop||e&&e.clientTop||0)),!b.relatedTarget&&l&&(b.relatedTarget=l===b.target?j.toElement:l),!b.which&&v!==c&&(b.which=v&1?1:v&2?3:v&4?2:0),b
}
},fix:function(b){
if(b[f.expando])return b;
var c,d,e=b,r=f.event.fixHooks[b.type]||{

},v=r.props?this.props.concat(r.props):this.props;
b=f.Event(e);
for(c=v.length;
c;
)d=v[--c],b[d]=e[d];
return b.target||(b.target=e.srcElement||D),3===b.target.nodeType&&(b.target=b.target.parentNode),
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
f.removeEvent=D.removeEventListener?function(b,c,d){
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
if(gb.test(this.nodeName)){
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
gb.test(b.nodeName)&&!f._data(b,"_change_attached")&&(f.event.add(b,"change._change",function(b){
this.parentNode&&!b.isSimulated&&!b.isTrigger&&
f.event.simulate("change",this.parentNode,b,!0)
}),f._data(b,"_change_attached",!0))
})
},handle:function(b){
var c=b.target;
if(this!==c||b.isSimulated||b.isTrigger||"radio"!==c.type&&"checkbox"!==c.type)return b.handleObj.handler.apply(this,arguments)
},teardown:function(){
return f.event.remove(this,"._change"),!gb.test(this.nodeName)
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
on:function(b,j,d,e,r){
var v,l;
if("object"==typeof b){
"string"!=typeof j&&(d=d||j,j=c);
for(l in b)this.on(l,j,d,b[l],r);
return this
}null==d&&null==e?(e=j,d=j=c):null==e&&("string"==typeof j?(e=d,d=c):(e=d,d=j,j=c));
if(!1===e)e=g;
else if(!e)return this;
return 1===r&&(v=e,e=function(b){
return f().off(b),v.apply(this,arguments)
},e.guid=v.guid||(v.guid=f.guid++)),this.each(function(){
f.event.add(this,
b,e,d,j)
})
},one:function(b,c,d,f){
return this.on(b,c,d,f,1)
},off:function(b,j,d){
var e,r;
if(b&&b.preventDefault&&b.handleObj)return e=b.handleObj,f(b.delegateTarget).off(e.namespace?e.origType+"."+e.namespace:e.origType,e.selector,e.handler),this;
if("object"==typeof b){
for(r in b)this.off(r,j,b[r]);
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
b.guid||f.guid++,e=0,r=function(d){
var z=(f._data(this,"lastToggle"+b.guid)||0)%e;
return f._data(this,"lastToggle"+b.guid,z+1),d.preventDefault(),c[z].apply(this,arguments)||!1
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
Vc.test(c)&&(f.event.fixHooks[c]=f.event.keyHooks);
Wc.test(c)&&(f.event.fixHooks[c]=f.event.mouseHooks)
});
var Xc=b,H=function(b,c,d,f){
d=d||[];
c=c||Y;
var e,g,l,p,q=c.nodeType;
if(!b||"string"!=typeof b)return d;
if(1!==q&&9!==q)return[];
l=Ma(c);
if(!l&&!f&&(e=Yc.exec(b)))if(p=e[1])if(9===q){
g=c.getElementById(p);
if(!g||!g.parentNode)return d;
if(g.id===p)return d.push(g),d
}else{
if(c.ownerDocument&&
(g=c.ownerDocument.getElementById(p))&&Ub(c,g)&&g.id===p)return d.push(g),d
}else{
if(e[2])return oa.apply(d,pa.call(c.getElementsByTagName(b),0)),d;
if((p=e[3])&&Vb&&c.getElementsByClassName)return oa.apply(d,pa.call(c.getElementsByClassName(p),0)),d
}return hb(b.replace(Na,"$1"),c,d,f,l)
},va=function(b){
return function(c){
return"input"===c.nodeName.toLowerCase()&&c.type===b
}
},Wb=function(b){
return function(c){
var d=c.nodeName.toLowerCase();
return("input"===d||"button"===d)&&c.type===b
}
},ja=function(b){
return Z(function(c){
return c=
+c,Z(function(d,f){
for(var e,g=b([],d.length,c),l=g.length;
l--;
)d[e=g[l]]&&(d[e]=!(f[e]=d[e]))
})
})
},Oa=function(b,c,d){
if(b===c)return d;
for(b=b.nextSibling;
b;
){
if(b===c)return-1;
b=b.nextSibling
}return 1
},Qa=function(b,c){
var d,f,e,g,l,p,q;
if(l=Xb[O][b])return c?0:l.slice(0);
l=b;
p=[];
for(q=I.preFilter;
l;
){
if(!d||(f=Zc.exec(l)))f&&(l=l.slice(f[0].length)),p.push(e=[]);
d=!1;
if(f=$c.exec(l))e.push(d=new Yb(f.shift())),l=l.slice(d.length),d.type=f[0].replace(Na," ");
for(g in I.filter)(f=Pa[g].exec(l))&&
(!q[g]||(f=q[g](f,Y,!0)))&&(e.push(d=new Yb(f.shift())),l=l.slice(d.length),d.type=g,d.matches=f);
if(!d)break
}return c?l.length:l?H.error(b):Xb(b,p).slice(0)
},jb=function(b,c,d){
var f=c.dir,e=d&&"parentNode"===c.dir,g=ad++;
return c.first?function(c,d,j){
for(;
c=c[f];
)if(e||1===c.nodeType)return b(c,d,j)
}:function(c,d,j){
if(j)for(;
c=c[f];
){
if((e||1===c.nodeType)&&b(c,d,j))return c
}else for(var z,p=wa+" "+g+" ",q=p+ib;
c=c[f];
)if(e||1===c.nodeType){
if((z=c[O])===q)return c.sizset;
if("string"==typeof z&&
0===z.indexOf(p)){
if(c.sizset)return c
}else{
c[O]=q;
if(b(c,d,j))return c.sizset=!0,c;
c.sizset=!1
}
}
}
},kb=function(b){
return 1<b.length?function(c,d,f){
for(var e=b.length;
e--;
)if(!b[e](c,d,f))return!1;
return!0
}:b[0]
},Ra=function(b,c,d,f,e){
for(var g,l=[],p=0,q=b.length,n=null!=c;
p<q;
p++)if(g=b[p])if(!d||d(g,f,e))l.push(g),n&&c.push(p);
return l
},lb=function(b,c,d,f,e,g){
return f&&!f[O]&&(f=lb(f)),e&&!e[O]&&(e=lb(e,g)),Z(function(l,g,p,v){
if(!l||!e){
var q,n,m=[],B=[],t=g.length;
if(!(n=l)){
n=c||"*";
var A=
p.nodeType?[p]:p,s=[];
q=0;
for(var C=A.length;
q<C;
q++)H(n,A[q],s,l);
n=s
}A=b&&(l||!c)?Ra(n,m,b,p,v):n;
s=d?e||(l?b:t||f)?[]:g:A;
d&&d(A,s,p,v);
if(f){
n=Ra(s,B);
f(n,[],p,v);
for(p=n.length;
p--;
)if(q=n[p])s[B[p]]=!(A[B[p]]=q)
}if(l)for(p=b&&s.length;
p--;
){
if(q=s[p])l[m[p]]=!(g[m[p]]=q)
}else s=Ra(s===g?s.splice(t,s.length):s),e?e(null,g,s,v):oa.apply(g,s)
}
})
},mb=function(b){
var c,d,f,e=b.length,g=I.relative[b[0].type];
d=g||I.relative[" "];
for(var l=g?1:0,p=jb(function(b){
return b===c
},d,!0),q=jb(function(b){
return-1<
Zb.call(c,b)
},d,!0),n=[function(b,d,u){
return!g&&(u||d!==Sa)||((c=d).nodeType?p(b,d,u):q(b,d,u))
}];
l<e;
l++)if(d=I.relative[b[l].type])n=[jb(kb(n),d)];
else{
d=I.filter[b[l].type].apply(null,b[l].matches);
if(d[O]){
for(f=++l;
f<e&&!I.relative[b[f].type];
f++);
return lb(1<l&&kb(n),1<l&&b.slice(0,l-1).join("").replace(Na,"$1"),d,l<f&&mb(b.slice(l,f)),f<e&&mb(b=b.slice(f)),f<e&&b.join(""))
}n.push(d)
}return kb(n)
},hb=function(b,c,d,f,e){
var g,l,p,q,n=Qa(b);
if(!f&&1===n.length){
l=n[0]=n[0].slice(0);
if(2<l.length&&
"ID"===(p=l[0]).type&&9===c.nodeType&&!e&&I.relative[l[1].type]){
c=I.find.ID(p.matches[0].replace(ka,""),c,e)[0];
if(!c)return d;
b=b.slice(l.shift().length)
}for(g=Pa.POS.test(b)?-1:l.length-1;
0<=g;
g--){
p=l[g];
if(I.relative[q=p.type])break;
if(q=I.find[q])if(f=q(p.matches[0].replace(ka,""),nb.test(l[0].type)&&c.parentNode||c,e)){
l.splice(g,1);
b=f.length&&l.join("");
if(!b)return oa.apply(d,pa.call(f,0)),d;
break
}
}
}return ob(b,n)(f,c,e,d,nb.test(b)),d
},$b=function(){

},ib,pb,I,Ta,Ma,Ub,ob,qb,xa,Sa,ac=!0,
O=("sizcache"+Math.random()).replace(".",""),Yb=String,Y=Xc.document,X=Y.documentElement,wa=0,ad=0,bd=[].pop,oa=[].push,pa=[].slice,Zb=[].indexOf||function(b){
for(var c=0,d=this.length;
c<d;
c++)if(this[c]===b)return c;
return-1
},Z=function(b,c){
return b[O]=null==c||c,b
},rb=function(){
var b={

},c=[];
return Z(function(d,f){
return c.push(d)>I.cacheLength&&delete b[c.shift()],b[d]=f
},b)
},bc=rb(),Xb=rb(),cc=rb(),dc="\\[[\\x20\\t\\r\\n\\f]*((?:\\\\.|[-\\w]|[^\\x00-\\xa0])+)[\\x20\\t\\r\\n\\f]*(?:([*^$|!~]?=)[\\x20\\t\\r\\n\\f]*(?:(['\"])((?:\\\\.|[^\\\\])*?)\\3|("+
"(?:\\\\.|[-\\w]|[^\\x00-\\xa0])+".replace("w","w#")+")|)|)[\\x20\\t\\r\\n\\f]*\\]",sb=":((?:\\\\.|[-\\w]|[^\\x00-\\xa0])+)(?:\\((?:(['\"])((?:\\\\.|[^\\\\])*?)\\2|([^()[\\]]*|(?:(?:"+dc+")|[^:]|\\\\.)*|.*))\\)|)",Na=/^[\x20\t\r\n\f]+|((?:^|[^\\])(?:\\.)*)[\x20\t\r\n\f]+$/g,Zc=/^[\x20\t\r\n\f]*,[\x20\t\r\n\f]*/,$c=/^[\x20\t\r\n\f]*([\x20\t\r\n\f>+~])[\x20\t\r\n\f]*/,cd=RegExp(sb),Yc=/^(?:#([\w\-]+)|(\w+)|\.([\w\-]+))$/,nb=/[\x20\t\r\n\f]*[+~]/,dd=/h\d/i,ed=/input|select|textarea|button/i,ka=/\\(?!\\)/g,
Pa={
ID:/^#((?:\\.|[-\w]|[^\x00-\xa0])+)/,CLASS:/^\.((?:\\.|[-\w]|[^\x00-\xa0])+)/,NAME:/^\[name=['"]?((?:\\.|[-\w]|[^\x00-\xa0])+)['"]?\]/,TAG:RegExp("^("+"(?:\\\\.|[-\\w]|[^\\x00-\\xa0])+".replace("w","w*")+")"),ATTR:RegExp("^"+dc),PSEUDO:RegExp("^"+sb),POS:/:(even|odd|eq|gt|lt|nth|first|last)(?:\([\x20\t\r\n\f]*((?:-\d)?\d*)[\x20\t\r\n\f]*\)|)(?=[^-]|$)/i,CHILD:RegExp("^:(only|nth|first|last)-child(?:\\([\\x20\\t\\r\\n\\f]*(even|odd|(([+-]|)(\\d*)n|)[\\x20\\t\\r\\n\\f]*(?:([+-]|)[\\x20\\t\\r\\n\\f]*(\\d+)|))[\\x20\\t\\r\\n\\f]*\\)|)",
"i"),needsContext:RegExp("^[\\x20\\t\\r\\n\\f]*[>+~]|:(even|odd|eq|gt|lt|nth|first|last)(?:\\([\\x20\\t\\r\\n\\f]*((?:-\\d)?\\d*)[\\x20\\t\\r\\n\\f]*\\)|)(?=[^-]|$)","i")
},da=function(b){
var c=Y.createElement("div");
try{
return b(c)
}catch(d){
return!1
}finally{

}
},fd=da(function(b){
return b.appendChild(Y.createComment("")),!b.getElementsByTagName("*").length
}),gd=da(function(b){
return b.innerHTML="<a href='#'></a>",b.firstChild&&"undefined"!==typeof b.firstChild.getAttribute&&"#"===b.firstChild.getAttribute("href")
}),
hd=da(function(b){
b.innerHTML="<select></select>";
b=typeof b.lastChild.getAttribute("multiple");
return"boolean"!==b&&"string"!==b
}),Vb=da(function(b){
return b.innerHTML="<div class='hidden e'></div><div class='hidden'></div>",!b.getElementsByClassName||!b.getElementsByClassName("e").length?!1:(b.lastChild.className="e",2===b.getElementsByClassName("e").length)
}),id=da(function(b){
b.id=O+0;
b.innerHTML="<a name='"+O+"'></a><div name='"+O+"'></div>";
X.insertBefore(b,X.firstChild);
var c=Y.getElementsByName&&
Y.getElementsByName(O).length===2+Y.getElementsByName(O+0).length;
return pb=!Y.getElementById(O),X.removeChild(b),c
});
try{
pa.call(X.childNodes,0)[0].nodeType
}catch(Sd){
pa=function(b){
for(var c,d=[];
c=this[b];
b++)d.push(c);
return d
}
}H.matches=function(b,c){
return H(b,null,null,c)
};
H.matchesSelector=function(b,c){
return 0<H(c,null,null,[b]).length
};
Ta=H.getText=function(b){
var c,d="",f=0;
if(c=b.nodeType)if(1===c||9===c||11===c){
if("string"==typeof b.textContent)return b.textContent;
for(b=b.firstChild;
b;
b=
b.nextSibling)d+=Ta(b)
}else{
if(3===c||4===c)return b.nodeValue
}else for(;
c=b[f];
f++)d+=Ta(c);
return d
};
Ma=H.isXML=function(b){
return(b=b&&(b.ownerDocument||b).documentElement)?"HTML"!==b.nodeName:!1
};
Ub=H.contains=X.contains?function(b,c){
var d=9===b.nodeType?b.documentElement:b,f=c&&c.parentNode;
return b===f||!(!f||!(1===f.nodeType&&d.contains&&d.contains(f)))
}:X.compareDocumentPosition?function(b,c){
return c&&!!(b.compareDocumentPosition(c)&16)
}:function(b,c){
for(;
c=c.parentNode;
)if(c===b)return!0;

return!1
};
H.attr=function(b,c){
var d,f=Ma(b);
return f||(c=c.toLowerCase()),(d=I.attrHandle[c])?d(b):f||hd?b.getAttribute(c):(d=b.getAttributeNode(c),d?"boolean"==typeof b[c]?b[c]?c:null:d.specified?d.value:null:null)
};
I=H.selectors={
cacheLength:50,createPseudo:Z,match:Pa,attrHandle:gd?{

}:{
href:function(b){
return b.getAttribute("href",2)
},type:function(b){
return b.getAttribute("type")
}
},find:{
ID:pb?function(b,c,d){
if("undefined"!==typeof c.getElementById&&!d)return(b=c.getElementById(b))&&b.parentNode?
[b]:[]
}:function(b,c,d){
if("undefined"!==typeof c.getElementById&&!d)return(c=c.getElementById(b))?c.id===b||"undefined"!==typeof c.getAttributeNode&&c.getAttributeNode("id").value===b?[c]:void 0:[]
},TAG:fd?function(b,c){
if("undefined"!==typeof c.getElementsByTagName)return c.getElementsByTagName(b)
}:function(b,c){
var d=c.getElementsByTagName(b);
if("*"===b){
for(var f,e=[],g=0;
f=d[g];
g++)1===f.nodeType&&e.push(f);
return e
}return d
},NAME:id&&function(b,c){
if("undefined"!==typeof c.getElementsByName)return c.getElementsByName(name)
},
CLASS:Vb&&function(b,c,d){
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
return b[1]=b[1].toLowerCase(),"nth"===b[1]?(b[2]||H.error(b[0]),b[3]=+(b[3]?b[4]+(b[5]||1):
2*("even"===b[2]||"odd"===b[2])),b[4]=+(b[6]+b[7]||"odd"===b[2])):b[2]&&H.error(b[0]),b
},PSEUDO:function(b){
var c,d;
if(Pa.CHILD.test(b[0]))return null;
if(b[3])b[2]=b[3];
else if(c=b[4])cd.test(c)&&(d=Qa(c,!0))&&(d=c.indexOf(")",c.length-d)-c.length)&&(c=c.slice(0,d),b[0]=b[0].slice(0,d)),b[2]=c;
return b.slice(0,3)
}
},filter:{
ID:pb?function(b){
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
var c=bc[O][b];
return c||(c=bc(b,RegExp("(^|[\\x20\\t\\r\\n\\f])"+b+"([\\x20\\t\\r\\n\\f]|$)"))),function(b){
return c.test(b.className||"undefined"!==typeof b.getAttribute&&b.getAttribute("class")||"")
}
},ATTR:function(b,c,d){
return function(f){
f=H.attr(f,b);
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
var d,f=I.pseudos[b]||I.setFilters[b.toLowerCase()]||H.error("unsupported pseudo: "+b);
return f[O]?f(c):1<f.length?(d=[b,b,"",c],I.setFilters.hasOwnProperty(b.toLowerCase())?Z(function(b,d){
for(var u,e=f(b,c),z=e.length;
z--;
)u=Zb.call(b,e[z]),b[u]=!(d[u]=e[z])
}):function(b){
return f(b,0,d)
}):f
}
},pseudos:{
not:Z(function(b){
var c=[],d=[],f=ob(b.replace(Na,"$1"));

return f[O]?Z(function(b,c,d,j){
j=f(b,null,j,[]);
for(var u=b.length;
u--;
)if(d=j[u])b[u]=!(c[u]=d)
}):function(b,u,e){
return c[0]=b,f(c,null,e,d),!d.pop()
}
}),has:Z(function(b){
return function(c){
return 0<H(b,c).length
}
}),contains:Z(function(b){
return function(c){
return-1<(c.textContent||c.innerText||Ta(c)).indexOf(b)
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
return!I.pseudos.empty(b)
},empty:function(b){
var c;
for(b=b.firstChild;
b;
){
if("@"<b.nodeName||3===(c=b.nodeType)||4===c)return!1;
b=b.nextSibling
}return!0
},header:function(b){
return dd.test(b.nodeName)
},text:function(b){
var c,d;
return"input"===b.nodeName.toLowerCase()&&"text"===(c=b.type)&&(null==(d=b.getAttribute("type"))||d.toLowerCase()===c)
},radio:va("radio"),checkbox:va("checkbox"),
file:va("file"),password:va("password"),image:va("image"),submit:Wb("submit"),reset:Wb("reset"),button:function(b){
var c=b.nodeName.toLowerCase();
return"input"===c&&"button"===b.type||"button"===c
},input:function(b){
return ed.test(b.nodeName)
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
qb=X.compareDocumentPosition?function(b,c){
return b===c?(xa=!0,0):(!b.compareDocumentPosition||!c.compareDocumentPosition?b.compareDocumentPosition:b.compareDocumentPosition(c)&4)?-1:1
}:function(b,c){
if(b===c)return xa=
!0,0;
if(b.sourceIndex&&c.sourceIndex)return b.sourceIndex-c.sourceIndex;
var d,f,e=[],g=[];
d=b.parentNode;
f=c.parentNode;
var l=d;
if(d===f)return Oa(b,c);
if(!d)return-1;
if(!f)return 1;
for(;
l;
)e.unshift(l),l=l.parentNode;
for(l=f;
l;
)g.unshift(l),l=l.parentNode;
d=e.length;
f=g.length;
for(l=0;
l<d&&l<f;
l++)if(e[l]!==g[l])return Oa(e[l],g[l]);
return l===d?Oa(b,g[l],-1):Oa(e[l],c,1)
};
[0,0].sort(qb);
ac=!xa;
H.uniqueSort=function(b){
var c,d=1;
xa=ac;
b.sort(qb);
if(xa)for(;
c=b[d];
d++)c===b[d-1]&&b.splice(d--,1);

return b
};
H.error=function(b){
throw Error("Syntax error, unrecognized expression: "+b);

};
ob=H.compile=function(b,c){
var d,f=[],e=[],g=cc[O][b];
if(!g){
c||(c=Qa(b));
for(d=c.length;
d--;
)g=mb(c[d]),g[O]?f.push(g):e.push(g);
var l=0<f.length,p=0<e.length,q=function(b,c,d,j,u){
var g,z,v=[],n=0,m="0",B=b&&[],t=null!=u,s=Sa,A=b||p&&I.find.TAG("*",u&&c.parentNode||c),C=wa+=null==s?1:Math.E;
for(t&&(Sa=c!==Y&&c,ib=q.el);
null!=(u=A[m]);
m++){
if(p&&u){
for(g=0;
z=e[g];
g++)if(z(u,c,d)){
j.push(u);
break
}t&&(wa=C,ib=
++q.el)
}l&&((u=!z&&u)&&n--,b&&B.push(u))
}n+=m;
if(l&&m!==n){
for(g=0;
z=f[g];
g++)z(B,v,c,d);
if(b){
if(0<n)for(;
m--;
)!B[m]&&!v[m]&&(v[m]=bd.call(j));
v=Ra(v)
}oa.apply(j,v);
t&&!b&&0<v.length&&1<n+f.length&&H.uniqueSort(j)
}return t&&(wa=C,Sa=s),B
};
d=(q.el=0,l?Z(q):q);
g=cc(b,d)
}return g
};
if(Y.querySelectorAll){
var ec,jd=hb,kd=/'|\\/g,ld=/\=[\x20\t\r\n\f]*([^'"\]]*)[\x20\t\r\n\f]*\]/g,aa=[":focus"],Ua=[":active",":focus"],Va=X.matchesSelector||X.mozMatchesSelector||X.webkitMatchesSelector||X.oMatchesSelector||
X.msMatchesSelector;
da(function(b){
b.innerHTML="<select><option selected=''></option></select>";
b.querySelectorAll("[selected]").length||aa.push("\\[[\\x20\\t\\r\\n\\f]*(?:checked|disabled|ismap|multiple|readonly|selected|value)");
b.querySelectorAll(":checked").length||aa.push(":checked")
});
da(function(b){
b.innerHTML="<p test=''></p>";
b.querySelectorAll("[test^='']").length&&aa.push("[*^$]=[\\x20\\t\\r\\n\\f]*(?:\"\"|'')");
b.innerHTML="<input type='hidden'/>";
b.querySelectorAll(":enabled").length||
aa.push(":enabled",":disabled")
});
aa=RegExp(aa.join("|"));
hb=function(b,c,d,f,e){
if(!f&&!e&&(!aa||!aa.test(b))){
var g,l,p=!0,q=O;
l=c;
g=9===c.nodeType&&b;
if(1===c.nodeType&&"object"!==c.nodeName.toLowerCase()){
g=Qa(b);
(p=c.getAttribute("id"))?q=p.replace(kd,"\\$&"):c.setAttribute("id",q);
q="[id='"+q+"'] ";
for(l=g.length;
l--;
)g[l]=q+g[l].join("");
l=nb.test(b)&&c.parentNode||c;
g=g.join(",")
}if(g)try{
return oa.apply(d,pa.call(l.querySelectorAll(g),0)),d
}catch(n){

}finally{
p||c.removeAttribute("id")
}
}return jd(b,
c,d,f,e)
};
Va&&(da(function(b){
ec=Va.call(b,"div");
try{
Va.call(b,"[test!='']:sizzle"),Ua.push("!=",sb)
}catch(c){

}
}),Ua=RegExp(Ua.join("|")),H.matchesSelector=function(b,c){
c=c.replace(ld,"='$1']");
if(!Ma(b)&&!Ua.test(c)&&(!aa||!aa.test(c)))try{
var d=Va.call(b,c);
if(d||ec||b.document&&11!==b.document.nodeType)return d
}catch(f){

}return 0<H(c,null,null,[b]).length
})
}I.pseudos.nth=I.pseudos.eq;
I.filters=$b.prototype=I.pseudos;
I.setFilters=new $b;
H.attr=f.attr;
f.find=H;
f.expr=H.selectors;
f.expr[":"]=f.expr.pseudos;

f.unique=H.uniqueSort;
f.text=H.getText;
f.isXMLDoc=H.isXML;
f.contains=H.contains;
var md=/Until$/,nd=/^(?:parents|prev(?:Until|All))/,wc=/^.[^:#\[\.,]*$/,fc=f.expr.match.needsContext,od={
children:!0,contents:!0,next:!0,prev:!0
};
f.fn.extend({
find:function(b){
var c,d,e,g,p,l,q=this;
if("string"!=typeof b)return f(b).filter(function(){
c=0;
for(d=q.length;
c<d;
c++)if(f.contains(q[c],this))return!0
});
l=this.pushStack("","find",b);
c=0;
for(d=this.length;
c<d;
c++)if(e=l.length,f.find(b,this[c],l),0<c)for(g=e;
g<
l.length;
g++)for(p=0;
p<e;
p++)if(l[p]===l[g]){
l.splice(g--,1);
break
}return l
},has:function(b){
var c,d=f(b,this),e=d.length;
return this.filter(function(){
for(c=0;
c<e;
c++)if(f.contains(this,d[c]))return!0
})
},not:function(b){
return this.pushStack(t(this,b,!1),"not",b)
},filter:function(b){
return this.pushStack(t(this,b,!0),"filter",b)
},is:function(b){
return!!b&&("string"==typeof b?fc.test(b)?0<=f(b,this.context).index(this[0]):0<f.filter(b,this).length:0<this.filter(b).length)
},closest:function(b,c){
for(var d,
e=0,g=this.length,p=[],l=fc.test(b)||"string"!=typeof b?f(b,c||this.context):0;
e<g;
e++)for(d=this[e];
d&&d.ownerDocument&&d!==c&&11!==d.nodeType;
){
if(l?-1<l.index(d):f.find.matchesSelector(d,b)){
p.push(d);
break
}d=d.parentNode
}return p=1<p.length?f.unique(p):p,this.pushStack(p,"closest",b)
},index:function(b){
return b?"string"==typeof b?f.inArray(this[0],f(b)):f.inArray(b.jquery?b[0]:b,this):this[0]&&this[0].parentNode?this.prevAll().length:-1
},add:function(b,c){
var d="string"==typeof b?f(b,c):f.makeArray(b&&
b.nodeType?[b]:b),e=f.merge(this.get(),d);
return this.pushStack(y(d[0])||y(e[0])?e:f.unique(e))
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
return n(b,"nextSibling")
},prev:function(b){
return n(b,"previousSibling")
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
return md.test(b)||
(e=d),e&&"string"==typeof e&&(g=f.filter(e,g)),g=1<this.length&&!od[b]?f.unique(g):g,1<this.length&&nd.test(b)&&(g=g.reverse()),this.pushStack(g,b,ba.call(arguments).join(","))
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
var zb="abbr|article|aside|audio|bdi|canvas|data|datalist|details|figcaption|figure|footer|header|hgroup|mark|meter|nav|output|progress|section|summary|time|video",pd=/ jQuery\d+="(?:null|\d+)"/g,tb=/^\s+/,gc=/<(?!area|br|col|embed|hr|img|input|link|meta|param)(([\w:]+)[^>]*)\/>/gi,hc=/<([\w:]+)/,qd=/<tbody/i,rd=/<|&#?\w+;
/,sd=/<(?:script|style|link)/i,td=/<(?:script|object|embed|option|style)/i,ub=RegExp("<(?:"+zb+")[\\s/>]","i"),Ab=/^(?:checkbox|radio)$/,
ic=/checked\s*(?:[^=]|=\s*.checked.)/i,ud=/\/(java|ecma)script/i,vd=/^\s*<!(?:\[CDATA\[|\-\-)|[\]\-]{
2
}>\s*$/g,V={
option:[1,"<select multiple='multiple'>","</select>"],legend:[1,"<fieldset>","</fieldset>"],thead:[1,"<table>","</table>"],tr:[2,"<table><tbody>","</tbody></table>"],td:[3,"<table><tbody><tr>","</tr></tbody></table>"],col:[2,"<table><tbody></tbody><colgroup>","</colgroup></table>"],area:[1,"<map>","</map>"],_default:[0,"",""]
},jc=C(D),vb=jc.appendChild(D.createElement("div"));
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
if(!y(this[0]))return this.domManip(arguments,!1,function(b){
this.parentNode.insertBefore(b,this)
});
if(arguments.length){
var b=f.clean(arguments);
return this.pushStack(f.merge(b,
this),"before",this.selector)
}
},after:function(){
if(!y(this[0]))return this.domManip(arguments,!1,function(b){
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

},e=0,u=this.length;
if(b===c)return 1===d.nodeType?d.innerHTML.replace(pd,""):c;
if("string"==typeof b&&!sd.test(b)&&(f.support.htmlSerialize||!ub.test(b))&&(f.support.leadingWhitespace||!tb.test(b))&&
!V[(hc.exec(b)||["",""])[1].toLowerCase()]){
b=b.replace(gc,"<$1></$2>");
try{
for(;
e<u;
e++)d=this[e]||{

},1===d.nodeType&&(f.cleanData(d.getElementsByTagName("*")),d.innerHTML=b);
d=0
}catch(g){

}
}d&&this.empty().append(b)
},null,b,arguments.length)
},replaceWith:function(b){
return y(this[0])?this.length?this.pushStack(f(f.isFunction(b)?b():b),"replaceWith",b):this:f.isFunction(b)?this.each(function(c){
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
var g,p,q,l=0,n=b[0],m=[],B=this.length;
if(!f.support.checkClone&&1<B&&"string"==typeof n&&ic.test(n))return this.each(function(){
f(this).domManip(b,d,e)
});
if(f.isFunction(n))return this.each(function(g){
var l=f(this);
b[0]=n.call(this,g,d?l.html():c);
l.domManip(b,d,e)
});
if(this[0]){
g=f.buildFragment(b,this,m);
q=g.fragment;

p=q.firstChild;
1===q.childNodes.length&&(q=p);
if(p){
d=d&&f.nodeName(p,"tr");
for(g=g.cacheable||B-1;
l<B;
l++)e.call(d&&f.nodeName(this[l],"table")?this[l].getElementsByTagName("tbody")[0]||this[l].appendChild(this[l].ownerDocument.createElement("tbody")):this[l],l===g?q:f.clone(q,!0,!0))
}q=p=null;
m.length&&f.each(m,function(b,c){
c.src?f.ajax?f.ajax({
url:c.src,type:"GET",dataType:"script",async:!1,global:!1,"throws":!0
}):f.error("no ajax"):f.globalEval((c.text||c.textContent||c.innerHTML||"").replace(vd,
""));
c.parentNode&&c.parentNode.removeChild(c)
})
}return this
}
});
f.buildFragment=function(b,d,e){
var g,p,q,l=b[0];
return d=d||D,d=!d.nodeType&&d[0]||d,d=d.ownerDocument||d,1===b.length&&"string"==typeof l&&512>l.length&&d===D&&"<"===l.charAt(0)&&!td.test(l)&&(f.support.checkClone||!ic.test(l))&&(f.support.html5Clone||!ub.test(l))&&(p=!0,g=f.fragments[l],q=g!==c),g||(g=d.createDocumentFragment(),f.clean(b,d,g,e),p&&(f.fragments[l]=q&&g)),{
fragment:g,cacheable:p
}
};
f.fragments={

};
f.each({
appendTo:"append",
prependTo:"prepend",insertBefore:"before",insertAfter:"after",replaceAll:"replaceWith"
},function(b,c){
f.fn[b]=function(d){
var e,g=0,p=[];
d=f(d);
var l=d.length;
e=1===this.length&&this[0].parentNode;
if((null==e||e&&11===e.nodeType&&1===e.childNodes.length)&&1===l)return d[c](this[0]),this;
for(;
g<l;
g++)e=(0<g?this.clone(!0):this).get(),f(d[g])[c](e),p=p.concat(e);
return this.pushStack(p,b,d.selector)
}
});
f.extend({
clone:function(b,c,d){
var e,g,p,l;
f.support.html5Clone||f.isXMLDoc(b)||!ub.test("<"+b.nodeName+
">")?l=b.cloneNode(!0):(vb.innerHTML=b.outerHTML,vb.removeChild(l=vb.firstChild));
if((!f.support.noCloneEvent||!f.support.noCloneChecked)&&(1===b.nodeType||11===b.nodeType)&&!f.isXMLDoc(b)){
A(b,l);
e=E(b);
g=E(l);
for(p=0;
e[p];
++p)g[p]&&A(e[p],g[p])
}if(c&&(s(b,l),d)){
e=E(b);
g=E(l);
for(p=0;
e[p];
++p)s(e[p],g[p])
}return l
},clean:function(b,c,d,e){
var g,p,l,q,n,m,B,t=c===D&&jc,s=[];
if(!c||"undefined"==typeof c.createDocumentFragment)c=D;
for(g=0;
null!=(l=b[g]);
g++)if("number"==typeof l&&(l+=""),l){
if("string"==
typeof l)if(rd.test(l)){
t=t||C(c);
m=c.createElement("div");
t.appendChild(m);
l=l.replace(gc,"<$1></$2>");
p=(hc.exec(l)||["",""])[1].toLowerCase();
q=V[p]||V._default;
n=q[0];
for(m.innerHTML=q[1]+l+q[2];
n--;
)m=m.lastChild;
if(!f.support.tbody){
n=qd.test(l);
q="table"===p&&!n?m.firstChild&&m.firstChild.childNodes:"<table>"===q[1]&&!n?m.childNodes:[];
for(p=q.length-1;
0<=p;
--p)f.nodeName(q[p],"tbody")&&!q[p].childNodes.length&&q[p].parentNode.removeChild(q[p])
}!f.support.leadingWhitespace&&tb.test(l)&&m.insertBefore(c.createTextNode(tb.exec(l)[0]),
m.firstChild);
l=m.childNodes;
m.parentNode.removeChild(m)
}else l=c.createTextNode(l);
l.nodeType?s.push(l):f.merge(s,l)
}m&&(l=m=t=null);
if(!f.support.appendChecked)for(g=0;
null!=(l=s[g]);
g++)f.nodeName(l,"input")?G(l):"undefined"!=typeof l.getElementsByTagName&&f.grep(l.getElementsByTagName("input"),G);
if(d){
b=function(b){
if(!b.type||ud.test(b.type))return e?e.push(b.parentNode?b.parentNode.removeChild(b):b):d.appendChild(b)
};
for(g=0;
null!=(l=s[g]);
g++)if(!f.nodeName(l,"script")||!b(l))d.appendChild(l),
"undefined"!=typeof l.getElementsByTagName&&(B=f.grep(f.merge([],l.getElementsByTagName("script")),b),s.splice.apply(s,[g+1,0].concat(B)),g+=B.length)
}return s
},cleanData:function(b,c){
for(var d,e,g,p,l=0,q=f.expando,n=f.cache,m=f.support.deleteExpando,B=f.event.special;
null!=(g=b[l]);
l++)if(c||f.acceptData(g))if(d=(e=g[q])&&n[e]){
if(d.events)for(p in d.events)B[p]?f.event.remove(g,p):f.removeEvent(g,p,d.handle);
n[e]&&(delete n[e],m?delete g[q]:g.removeAttribute?g.removeAttribute(q):g[q]=null,f.deletedIds.push(e))
}
}
});

var Wa,ea;
f.uaMatch=function(b){
b=b.toLowerCase();
b=/(chrome)[ \/]([\w.]+)/.exec(b)||/(webkit)[ \/]([\w.]+)/.exec(b)||/(opera)(?:.*version|)[ \/]([\w.]+)/.exec(b)||/(msie) ([\w.]+)/.exec(b)||0>b.indexOf("compatible")&&/(mozilla)(?:.*? rv:([\w.]+)|)/.exec(b)||[];
return{
browser:b[1]||"",version:b[2]||"0"
}
};
Wa=f.uaMatch(Bc.userAgent);
ea={

};
Wa.browser&&(ea[Wa.browser]=!0,ea.version=Wa.version);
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
var Q,ma,na,wb=/alpha\([^)]*\)/i,wd=/opacity=([^)]*)/,xd=/^(top|right|bottom|left)$/,yd=/^(none|table(?!-c[ea]).+)/,kc=/^margin/,xc=RegExp("^("+Ga+")(.*)$","i"),za=RegExp("^("+Ga+")(?!px)[a-z%]+$","i"),zd=RegExp("^([-+])=("+Ga+")","i"),Za={

},Ad={
position:"absolute",
visibility:"hidden",display:"block"
},lc={
letterSpacing:0,fontWeight:400
},fa=["Top","Right","Bottom","Left"],Bb=["Webkit","O","Moz","ms"],Bd=f.fn.toggle;
f.fn.extend({
css:function(b,d){
return f.access(this,function(b,d,j){
return j!==c?f.style(b,d,j):f.css(b,d)
},b,d,1<arguments.length)
},show:function(){
return B(this,!0)
},hide:function(){
return B(this)
},toggle:function(b,c){
var d="boolean"==typeof b;
return f.isFunction(b)&&f.isFunction(c)?Bd.apply(this,arguments):this.each(function(){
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
var d=Q(b,"opacity");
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
var q,n,l,m=f.camelCase(d),B=b.style;
d=f.cssProps[m]||(f.cssProps[m]=p(B,m));
l=f.cssHooks[d]||f.cssHooks[m];
if(e===c)return l&&"get"in l&&(q=l.get(b,
!1,g))!==c?q:B[d];
n=typeof e;
"string"===n&&(q=zd.exec(e))&&(e=(q[1]+1)*q[2]+parseFloat(f.css(b,d)),n="number");
if(!(null==e||"number"===n&&isNaN(e)))if("number"===n&&!f.cssNumber[m]&&(e+="px"),!l||!("set"in l)||(e=l.set(b,e,g))!==c)try{
B[d]=e
}catch(t){

}
}
},css:function(b,d,e,g){
var q,n,l,m=f.camelCase(d);
return d=f.cssProps[m]||(f.cssProps[m]=p(b.style,m)),l=f.cssHooks[d]||f.cssHooks[m],l&&"get"in l&&(q=l.get(b,!0,g)),q===c&&(q=Q(b,d)),"normal"===q&&d in lc&&(q=lc[d]),e||g!==c?(n=parseFloat(q),e||
f.isNumeric(n)?n||0:q):q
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
var e,g,p,q,l=b.getComputedStyle(c,null),n=c.style;
return l&&(e=l[d],""===e&&!f.contains(c.ownerDocument,c)&&(e=f.style(c,d)),za.test(e)&&kc.test(d)&&(g=n.width,p=n.minWidth,q=n.maxWidth,n.minWidth=n.maxWidth=n.width=e,e=l.width,n.width=g,n.minWidth=p,n.maxWidth=q)),e
}:D.documentElement.currentStyle&&(Q=function(b,
c){
var d,f,e=b.currentStyle&&b.currentStyle[c],g=b.style;
return null==e&&g&&g[c]&&(e=g[c]),za.test(e)&&!xd.test(c)&&(d=g.left,f=b.runtimeStyle&&b.runtimeStyle.left,f&&(b.runtimeStyle.left=b.currentStyle.left),g.left="fontSize"===c?"1em":e,e=g.pixelLeft+"px",g.left=d,f&&(b.runtimeStyle.left=f)),""===e?"auto":e
});
f.each(["height","width"],function(b,c){
f.cssHooks[c]={
get:function(b,d,e){
if(d)return 0===b.offsetWidth&&yd.test(Q(b,"display"))?f.swap(b,Ad,function(){
return M(b,c,e)
}):M(b,c,e)
},set:function(b,
d,e){
return N(b,d,e?R(b,c,e,f.support.boxSizing&&"border-box"===f.css(b,"boxSizing")):0)
}
}
});
f.support.opacity||(f.cssHooks.opacity={
get:function(b,c){
return wd.test((c&&b.currentStyle?b.currentStyle.filter:b.style.filter)||"")?0.01*parseFloat(RegExp.$1)+"":c?"1":""
},set:function(b,c){
var d=b.style,e=b.currentStyle,g=f.isNumeric(c)?"alpha(opacity="+100*c+")":"",p=e&&e.filter||d.filter||"";
d.zoom=1;
if(!(1<=c&&""===f.trim(p.replace(wb,""))&&d.removeAttribute&&(d.removeAttribute("filter"),e&&!e.filter)))d.filter=
wb.test(p)?p.replace(wb,g):p+" "+g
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
kc.test(b)||(f.cssHooks[b+c].set=N)
});
var Cd=/%20/g,yc=/\[\]$/,mc=/\r?\n/g,Dd=/^(?:color|date|datetime|datetime-local|email|hidden|month|number|password|range|search|tel|text|time|url|week)$/i,
Ed=/^(?:select|textarea)/i;
f.fn.extend({
serialize:function(){
return f.param(this.serializeArray())
},serializeArray:function(){
return this.map(function(){
return this.elements?f.makeArray(this.elements):this
}).filter(function(){
return this.name&&!this.disabled&&(this.checked||Ed.test(this.nodeName)||Dd.test(this.type))
}).map(function(b,c){
var d=f(this).val();
return null==d?null:f.isArray(d)?f.map(d,function(b){
return{
name:c.name,value:b.replace(mc,"\r\n")
}
}):{
name:c.name,value:d.replace(mc,"\r\n")
}
}).get()
}
});

f.param=function(b,d){
var e,g=[],p=function(b,c){
c=f.isFunction(c)?c():null==c?"":c;
g[g.length]=encodeURIComponent(b)+"="+encodeURIComponent(c)
};
d===c&&(d=f.ajaxSettings&&f.ajaxSettings.traditional);
if(f.isArray(b)||b.jquery&&!f.isPlainObject(b))f.each(b,function(){
p(this.name,this.value)
});
else for(e in b)Aa(e,b[e],d,p);
return g.join("&").replace(Cd,"+")
};
var qa,la,Fd=/#.*$/,Gd=/^(.*?):[ \t]*([^\r\n]*)\r?$/mg,Hd=/^(?:GET|HEAD)$/,Id=/^\/\//,nc=/\?/,Jd=/<script\b[^<]*(?:(?!<\/script>)<[^<]*)*<\/script>/gi,
Kd=/([?&])_=[^&]*/,oc=/^([\w\+\.\-]+:)(?:\/\/([^\/?#:]*)(?::(\d+)|)|)/,pc=f.fn.load,ab={

},qc={

},rc=["*/"]+["*"];
try{
la=Ac.href
}catch(Td){
la=D.createElement("a"),la.href="",la=la.href
}qa=oc.exec(la.toLowerCase())||[];
f.fn.load=function(b,d,e){
if("string"!=typeof b&&pc)return pc.apply(this,arguments);
if(!this.length)return this;
var g,p,q,l=this,n=b.indexOf(" ");
return 0<=n&&(g=b.slice(n,b.length),b=b.slice(0,n)),f.isFunction(d)?(e=d,d=c):d&&"object"==typeof d&&(p="POST"),f.ajax({
url:b,type:p,dataType:"html",
data:d,complete:function(b,c){
e&&l.each(e,q||[b.responseText,c,b])
}
}).done(function(b){
q=arguments;
l.html(g?f("<div>").append(b.replace(Jd,"")).find(g):b)
}),this
};
f.each("ajaxStart ajaxStop ajaxComplete ajaxError ajaxSuccess ajaxSend".split(" "),function(b,c){
f.fn[c]=function(b){
return this.on(c,b)
}
});
f.each(["get","post"],function(b,d){
f[d]=function(b,e,g,p){
return f.isFunction(e)&&(p=p||g,g=e,e=c),f.ajax({
type:d,url:b,data:e,success:g,dataType:p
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
return c?Cb(b,f.ajaxSettings):(c=b,b=f.ajaxSettings),Cb(b,c),b
},ajaxSettings:{
url:la,isLocal:/^(?:about|app|app\-storage|.+\-extension|file|res|widget):$/.test(qa[1]),global:!0,type:"GET",contentType:"application/x-www-form-urlencoded;
 charset=UTF-8",processData:!0,async:!0,accepts:{
xml:"application/xml, text/xml",html:"text/html",text:"text/plain",json:"application/json, text/javascript","*":rc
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
},ajaxPrefilter:K(ab),ajaxTransport:K(qc),ajax:function(b,d){
function e(b,d,j,u){
var q,m,v,t,z,G=d;
if(2!==R){
R=2;
n&&clearTimeout(n);
l=c;
p=u||"";
J.readyState=0<b?4:0;
if(j){
t=s;
u=J;
var D,M,K,$a,bb=t.contents,H=t.dataTypes,L=t.responseFields;
for(M in L)M in j&&(u[L[M]]=j[M]);
for(;
"*"===H[0];
)H.shift(),
D===c&&(D=t.mimeType||u.getResponseHeader("content-type"));
if(D)for(M in bb)if(bb[M]&&bb[M].test(D)){
H.unshift(M);
break
}if(H[0]in j)K=H[0];
else{
for(M in j){
if(!H[0]||t.converters[M+" "+H[0]]){
K=M;
break
}$a||($a=M)
}K=K||$a
}t=j=K?(K!==H[0]&&H.unshift(K),j[K]):void 0
}if(200<=b&&300>b||304===b)if(s.ifModified&&(z=J.getResponseHeader("Last-Modified"),z&&(f.lastModified[g]=z),z=J.getResponseHeader("Etag"),z&&(f.etag[g]=z)),304===b)G="notmodified",q=!0;
else{
var I;
a:{
q=s;
m=t;
var W,G=q.dataTypes.slice();
j=
G[0];
D={

};
M=0;
q.dataFilter&&(m=q.dataFilter(m,q.dataType));
if(G[1])for(I in q.converters)D[I.toLowerCase()]=q.converters[I];
for(;
v=G[++M];
)if("*"!==v){
if("*"!==j&&j!==v){
I=D[j+" "+v]||D["* "+v];
if(!I)for(W in D)if(z=W.split(" "),z[1]===v&&(I=D[j+" "+z[0]]||D["* "+z[0]])){
!0===I?I=D[W]:!0!==D[W]&&(v=z[0],G.splice(M--,0,v));
break
}if(!0!==I)if(I&&q["throws"])m=I(m);
else try{
m=I(m)
}catch(ya){
I={
state:"parsererror",error:I?ya:"No conversion from "+j+" to "+v
};
break a
}
}j=v
}I={
state:"success",data:m
}
}q=
I;
G=q.state;
m=q.data;
v=q.error;
q=!v
}else if(v=G,!G||b)G="error",0>b&&(b=0);
J.status=b;
J.statusText=(d||G)+"";
q?N.resolveWith(A,[m,G,J]):N.rejectWith(A,[J,G,v]);
J.statusCode(y);
y=c;
B&&C.trigger("ajax"+(q?"Success":"Error"),[J,s,q?m:v]);
E.fireWith(A,[J,G]);
B&&(C.trigger("ajaxComplete",[J,s]),--f.active||f.event.trigger("ajaxStop"))
}
}"object"==typeof b&&(d=b,b=c);
d=d||{

};
var g,p,q,l,n,m,B,t,s=f.ajaxSetup({

},d),A=s.context||s,C=A!==s&&(A.nodeType||A instanceof f)?f(A):f.event,N=f.Deferred(),E=f.Callbacks("once memory"),
y=s.statusCode||{

},G={

},D={

},R=0,M="canceled",J={
readyState:0,setRequestHeader:function(b,c){
if(!R){
var d=b.toLowerCase();
b=D[d]=D[d]||b;
G[b]=c
}return this
},getAllResponseHeaders:function(){
return 2===R?p:null
},getResponseHeader:function(b){
var d;
if(2===R){
if(!q)for(q={

};
d=Gd.exec(p);
)q[d[1].toLowerCase()]=d[2];
d=q[b.toLowerCase()]
}return d===c?null:d
},overrideMimeType:function(b){
return R||(s.mimeType=b),this
},abort:function(b){
return b=b||M,l&&l.abort(b),e(0,b),this
}
};
N.promise(J);
J.success=J.done;

J.error=J.fail;
J.complete=E.add;
J.statusCode=function(b){
if(b){
var c;
if(2>R)for(c in b)y[c]=[y[c],b[c]];
else c=b[J.status],J.always(c)
}return this
};
s.url=((b||s.url)+"").replace(Fd,"").replace(Id,qa[1]+"//");
s.dataTypes=f.trim(s.dataType||"*").toLowerCase().split(ga);
null==s.crossDomain&&(m=oc.exec(s.url.toLowerCase())||!1,s.crossDomain=m&&m.join(":")+(m[3]?"":"http:"===m[1]?80:443)!==qa.join(":")+(qa[3]?"":"http:"===qa[1]?80:443));
s.data&&s.processData&&"string"!=typeof s.data&&(s.data=f.param(s.data,
s.traditional));
W(ab,s,d,J);
if(2===R)return J;
B=s.global;
s.type=s.type.toUpperCase();
s.hasContent=!Hd.test(s.type);
B&&0===f.active++&&f.event.trigger("ajaxStart");
if(!s.hasContent&&(s.data&&(s.url+=(nc.test(s.url)?"&":"?")+s.data,delete s.data),g=s.url,!1===s.cache)){
m=f.now();
var K=s.url.replace(Kd,"$1_="+m);
s.url=K+(K===s.url?(nc.test(s.url)?"&":"?")+"_="+m:"")
}(s.data&&s.hasContent&&!1!==s.contentType||d.contentType)&&J.setRequestHeader("Content-Type",s.contentType);
s.ifModified&&(g=g||s.url,f.lastModified[g]&&
J.setRequestHeader("If-Modified-Since",f.lastModified[g]),f.etag[g]&&J.setRequestHeader("If-None-Match",f.etag[g]));
J.setRequestHeader("Accept",s.dataTypes[0]&&s.accepts[s.dataTypes[0]]?s.accepts[s.dataTypes[0]]+("*"!==s.dataTypes[0]?", "+rc+";
 q=0.01":""):s.accepts["*"]);
for(t in s.headers)J.setRequestHeader(t,s.headers[t]);
if(!s.beforeSend||!1!==s.beforeSend.call(A,J,s)&&2!==R){
M="abort";
for(t in{
success:1,error:1,complete:1
})J[t](s[t]);
if(l=W(qc,s,d,J)){
J.readyState=1;
B&&C.trigger("ajaxSend",[J,
s]);
s.async&&0<s.timeout&&(n=setTimeout(function(){
J.abort("timeout")
},s.timeout));
try{
R=1,l.send(G,e)
}catch(H){
if(2>R)e(-1,H);
else throw H;

}
}else e(-1,"No Transport");
return J
}return J.abort()
},active:0,lastModified:{

},etag:{

}
});
var sc=[],Ld=/\?/,Xa=/(=)\?(?=&|$)|\?\?/,Md=f.now();
f.ajaxSetup({
jsonp:"callback",jsonpCallback:function(){
var b=sc.pop()||f.expando+"_"+Md++;
return this[b]=!0,b
}
});
f.ajaxPrefilter("json jsonp",function(d,e,g){
var p,q,n,l=d.data,m=d.url,s=!1!==d.jsonp,B=s&&Xa.test(m),t=s&&
!B&&"string"==typeof l&&!(d.contentType||"").indexOf("application/x-www-form-urlencoded")&&Xa.test(l);
if("jsonp"===d.dataTypes[0]||B||t)return p=d.jsonpCallback=f.isFunction(d.jsonpCallback)?d.jsonpCallback():d.jsonpCallback,q=b[p],B?d.url=m.replace(Xa,"$1"+p):t?d.data=l.replace(Xa,"$1"+p):s&&(d.url+=(Ld.test(m)?"&":"?")+d.jsonp+"="+p),d.converters["script json"]=function(){
return n||f.error(p+" was not called"),n[0]
},d.dataTypes[0]="json",b[p]=function(){
n=arguments
},g.always(function(){
b[p]=q;
d[p]&&
(d.jsonpCallback=e.jsonpCallback,sc.push(p));
n&&f.isFunction(q)&&q(n[0]);
n=q=c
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
var ra,xb=b.ActiveXObject?function(){
for(var b in ra)ra[b](0,
1)
}:!1,Nd=0;
f.ajaxSettings.xhr=b.ActiveXObject?function(){
var c;
if(!(c=!this.isLocal&&Ba()))a:{
try{
c=new b.ActiveXObject("Microsoft.XMLHTTP");
break a
}catch(d){

}c=void 0
}return c
}:Ba;
var yb=f.ajaxSettings.xhr();
f.extend(f.support,{
ajax:!!yb,cors:!!yb&&"withCredentials"in yb
});
f.support.ajax&&f.ajaxTransport(function(d){
if(!d.crossDomain||f.support.cors){
var e;
return{
send:function(g,p){
var q,n,l=d.xhr();
d.username?l.open(d.type,d.url,d.async,d.username,d.password):l.open(d.type,d.url,d.async);
if(d.xhrFields)for(n in d.xhrFields)l[n]=
d.xhrFields[n];
d.mimeType&&l.overrideMimeType&&l.overrideMimeType(d.mimeType);
!d.crossDomain&&!g["X-Requested-With"]&&(g["X-Requested-With"]="XMLHttpRequest");
try{
for(n in g)l.setRequestHeader(n,g[n])
}catch(m){

}l.send(d.hasContent&&d.data||null);
e=function(b,g){
var n,m,s,B,t;
try{
if(e&&(g||4===l.readyState))if(e=c,q&&(l.onreadystatechange=f.noop,xb&&delete ra[q]),g)4!==l.readyState&&l.abort();
else{
n=l.status;
s=l.getAllResponseHeaders();
B={

};
(t=l.responseXML)&&t.documentElement&&(B.xml=t);
try{
B.text=
l.responseText
}catch(v){

}try{
m=l.statusText
}catch(z){
m=""
}!n&&d.isLocal&&!d.crossDomain?n=B.text?200:404:1223===n&&(n=204)
}
}catch(A){
g||p(-1,A)
}B&&p(n,m,B,s)
};
d.async?4===l.readyState?setTimeout(e,0):(q=++Nd,xb&&(ra||(ra={

},f(b).unload(xb)),ra[q]=e),l.onreadystatechange=e):e()
},abort:function(){
e&&e(0,1)
}
}
}
});
var Ca,Ya,Od=/^(?:toggle|show|hide)$/,Pd=RegExp("^(?:([-+])=|)("+Ga+")([a-z%]*)$","i"),Qd=/queueHooks$/,Da=[function(b,c,d){
var e,g,p,l,n,m,s=this,B=b.style,t={

},A=[],C=b.nodeType&&q(b);
d.queue||
(n=f._queueHooks(b,"fx"),null==n.unqueued&&(n.unqueued=0,m=n.empty.fire,n.empty.fire=function(){
n.unqueued||m()
}),n.unqueued++,s.always(function(){
s.always(function(){
n.unqueued--;
f.queue(b,"fx").length||n.empty.fire()
})
}));
1===b.nodeType&&("height"in c||"width"in c)&&(d.overflow=[B.overflow,B.overflowX,B.overflowY],"inline"===f.css(b,"display")&&"none"===f.css(b,"float")&&(!f.support.inlineBlockNeedsLayout||"inline"===ya(b.nodeName)?B.display="inline-block":B.zoom=1));
d.overflow&&(B.overflow="hidden",
f.support.shrinkWrapBlocks||s.done(function(){
B.overflow=d.overflow[0];
B.overflowX=d.overflow[1];
B.overflowY=d.overflow[2]
}));
for(e in c)g=c[e],Od.exec(g)&&(delete c[e],g!==(C?"hide":"show")&&A.push(e));
if(g=A.length){
p=f._data(b,"fxshow")||f._data(b,"fxshow",{

});
C?f(b).show():s.done(function(){
f(b).hide()
});
s.done(function(){
var c;
f.removeData(b,"fxshow",!0);
for(c in t)f.style(b,c,t[c])
});
for(e=0;
e<g;
e++)c=A[e],l=s.createTween(c,C?p[c]:0),t[c]=p[c]||f.style(b,c),c in p||(p[c]=l.start,C&&(l.end=l.start,
l.start="width"===c||"height"===c?1:0))
}
}],ta={
"*":[function(b,c){
var d,e,g=this.createTween(b,c),p=Pd.exec(c),l=g.cur(),q=+l||0,n=1,m=20;
if(p){
d=+p[2];
e=p[3]||(f.cssNumber[b]?"":"px");
if("px"!==e&&q){
q=f.css(g.elem,b,!0)||d||1;
do n=n||".5",q/=n,f.style(g.elem,b,q+e);
while(n!==(n=g.cur()/l)&&1!==n&&--m)
}g.unit=e;
g.start=q;
g.end=p[1]?q+(p[1]+1)*d:d
}return g
}]
};
f.Animation=f.extend(Db,{
tweener:function(b,c){
f.isFunction(b)?(c=b,b=["*"]):b=b.split(" ");
for(var d,e=0,g=b.length;
e<g;
e++)d=b[e],ta[d]=ta[d]||
[],ta[d].unshift(c)
},prefilter:function(b,c){
c?Da.unshift(b):Da.push(b)
}
});
f.Tween=T;
T.prototype={
constructor:T,init:function(b,c,d,e,g,p){
this.elem=b;
this.prop=d;
this.easing=g||"swing";
this.options=c;
this.start=this.now=this.cur();
this.end=e;
this.unit=p||(f.cssNumber[d]?"":"px")
},cur:function(){
var b=T.propHooks[this.prop];
return b&&b.get?b.get(this):T.propHooks._default.get(this)
},run:function(b){
var c,d=T.propHooks[this.prop];
return this.options.duration?this.pos=c=f.easing[this.easing](b,this.options.duration*
b,0,1,this.options.duration):this.pos=c=b,this.now=(this.end-this.start)*c+this.start,this.options.step&&this.options.step.call(this.elem,this.now,this),d&&d.set?d.set(this):T.propHooks._default.set(this),this
}
};
T.prototype.init.prototype=T.prototype;
T.propHooks={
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
T.propHooks.scrollTop=T.propHooks.scrollLeft={
set:function(b){
b.elem.nodeType&&b.elem.parentNode&&(b.elem[b.prop]=b.now)
}
};
f.each(["toggle","show","hide"],function(b,c){
var d=f.fn[c];
f.fn[c]=function(e,g,p){
return null==e||"boolean"==typeof e||!b&&f.isFunction(e)&&f.isFunction(g)?d.apply(this,arguments):this.animate(Ea(c,!0),e,g,p)
}
});
f.fn.extend({
fadeTo:function(b,c,d,f){
return this.filter(q).css("opacity",
0).show().end().animate({
opacity:c
},b,d,f)
},animate:function(b,c,d,e){
var g=f.isEmptyObject(b),p=f.speed(c,d,e);
c=function(){
var c=Db(this,f.extend({

},b),p);
g&&c.stop(!0)
};
return g||!1===p.queue?this.each(c):this.queue(p.queue,c)
},stop:function(b,d,e){
var g=function(b){
var c=b.stop;
delete b.stop;
c(e)
};
return"string"!=typeof b&&(e=d,d=b,b=c),d&&!1!==b&&this.queue(b||"fx",[]),this.each(function(){
var c=!0,d=null!=b&&b+"queueHooks",j=f.timers,p=f._data(this);
if(d)p[d]&&p[d].stop&&g(p[d]);
else for(d in p)p[d]&&
p[d].stop&&Qd.test(d)&&g(p[d]);
for(d=j.length;
d--;
)j[d].elem===this&&(null==b||j[d].queue===b)&&(j[d].anim.stop(e),c=!1,j.splice(d,1));
(c||!e)&&f.dequeue(this,b)
})
}
});
f.each({
slideDown:Ea("show"),slideUp:Ea("hide"),slideToggle:Ea("toggle"),fadeIn:{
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
f.fx=T.prototype.init;
f.fx.tick=function(){
for(var b,c=f.timers,
d=0;
d<c.length;
d++)b=c[d],!b()&&c[d]===b&&c.splice(d--,1);
c.length||f.fx.stop()
};
f.fx.timer=function(b){
b()&&f.timers.push(b)&&!Ya&&(Ya=setInterval(f.fx.tick,f.fx.interval))
};
f.fx.interval=13;
f.fx.stop=function(){
clearInterval(Ya);
Ya=null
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
var tc=/^(?:body|html)$/i;
f.fn.offset=function(b){
if(arguments.length)return b===
c?this:this.each(function(c){
f.offset.setOffset(this,b,c)
});
var d,e,g,p,q,l,n,m={
top:0,left:0
},s=this[0],B=s&&s.ownerDocument;
if(B)return(e=B.body)===s?f.offset.bodyOffset(s):(d=B.documentElement,f.contains(d,s)?("undefined"!=typeof s.getBoundingClientRect&&(m=s.getBoundingClientRect()),g=Eb(B),p=d.clientTop||e.clientTop||0,q=d.clientLeft||e.clientLeft||0,l=g.pageYOffset||d.scrollTop,n=g.pageXOffset||d.scrollLeft,{
top:m.top+l-p,left:m.left+n-q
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
var e=f.css(b,"position");
"static"===e&&(b.style.position="relative");
var g=f(b),p=g.offset(),q=f.css(b,"top"),n=f.css(b,"left"),m={

},s={

},B,t;
("absolute"===e||"fixed"===e)&&-1<f.inArray("auto",[q,n])?(s=g.position(),B=s.top,t=s.left):(B=parseFloat(q)||0,t=parseFloat(n)||0);
f.isFunction(c)&&(c=c.call(b,d,p));
null!=
c.top&&(m.top=c.top-p.top+B);
null!=c.left&&(m.left=c.left-p.left+t);
"using"in c?c.using.call(b,m):g.css(m)
}
};
f.fn.extend({
position:function(){
if(this[0]){
var b=this[0],c=this.offsetParent(),d=this.offset(),e=tc.test(c[0].nodeName)?{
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
b&&!tc.test(b.nodeName)&&"static"===f.css(b,"position");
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
return f.access(this,function(b,g,p){
var q=Eb(b);
if(p===c)return q?d in q?q[d]:q.document.documentElement[g]:b[g];
q?q.scrollTo(e?f(q).scrollLeft():p,e?p:f(q).scrollTop()):b[g]=p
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
f.fn[g]=function(g,p){
var q=arguments.length&&(e||"boolean"!=typeof g),n=e||(!0===g||!0===p?"margin":"border");
return f.access(this,function(d,e,g){
var j;
return f.isWindow(d)?d.document.documentElement["client"+b]:9===d.nodeType?(j=d.documentElement,Math.max(d.body["scroll"+b],j["scroll"+b],d.body["offset"+b],j["offset"+b],j["client"+b])):g===c?f.css(d,e,g,n):f.style(d,e,g,n)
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
g++)if(e=c[g].e,c[g].m.length&&"object"===typeof c[g].m)for(var y=0,n=c[g].m.length;
y<n;
y++)if(d=c[g].m[y],""!==b.canPlayType(d)){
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
}catch(t){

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
}catch(m){
e=!0
}else e=!0;
if(d){
var y="undefined"===typeof c.createGain?c.createGainNode():c.createGain();
y.gain.value=1;
y.connect(c.destination)
}var n=function(b){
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
n.prototype={
volume:function(b){
b=parseFloat(b);
if(0<=b&&1>=b){
this._volume=b;
d&&(y.gain.value=b);
for(var c in this._howls)if(this._howls.hasOwnProperty(c)&&!1===this._howls[c]._webAudio)for(b=0;
b<this._howls[c]._audioNode.length;
b++)this._howls[c]._audioNode[b].volume=this._howls[c]._volume*this._volume;
return this
}return d?y.gain.value:this._volume
},mute:function(){
this._setMuted(!0);
return this
},unmute:function(){
this._setMuted(!1);
return this
},_setMuted:function(b){
this._muted=b;
d&&(y.gain.value=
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
var t=null,C={

};
e||(t=new Audio,C={
mp3:!!t.canPlayType("audio/mpeg;
").replace(/^no$/,""),opus:!!t.canPlayType('audio/ogg;
 codecs="opus"').replace(/^no$/,""),ogg:!!t.canPlayType('audio/ogg;
 codecs="vorbis"').replace(/^no$/,""),wav:!!t.canPlayType('audio/wav;
 codecs="1"').replace(/^no$/,
""),aac:!!t.canPlayType("audio/aac;
").replace(/^no$/,""),m4a:!!(t.canPlayType("audio/x-m4a;
")||t.canPlayType("audio/m4a;
")||t.canPlayType("audio/aac;
")).replace(/^no$/,""),mp4:!!(t.canPlayType("audio/x-mp4;
")||t.canPlayType("audio/mp4;
")||t.canPlayType("audio/aac;
")).replace(/^no$/,""),weba:!!t.canPlayType('audio/webm;
 codecs="vorbis"').replace(/^no$/,"")
});
var s=new n(C),A=function(b){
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
"undefined"!==typeof c&&c&&s.iOSAutoEnable&&s._enableiOSAudio();
s._howls.push(this);
this.load()
};
A.prototype={
load:function(){
var c=this,d=null;
if(e)c.on("loaderror",Error("No audio support."));
else{
for(var g=0;
g<c._urls.length;
g++){
var m,t;
if(c._format)m=c._format;
else if(t=c._urls[g],(m=/^data:audio\/([^;
,]+);
/i.exec(t))||(m=/\.([^.]+)$/.exec(t.split("?",1)[0])),m)m=m[1].toLowerCase();
else{
c.on("loaderror",Error("Could not extract format from passed URLs, please add format parameter."));

return
}if(C[m]){
d=c._urls[g];
break
}
}if(d){
c._src=d;
if(c._webAudio){
var A=d;
if(A in b)c._duration=b[A].duration,G(c);
else if(/^data:[^;
]+;
base64,/.test(A)){
d=atob(A.split(",")[1]);
g=new Uint8Array(d.length);
for(m=0;
m<d.length;
++m)g[m]=d.charCodeAt(m);
E(g.buffer,c,A)
}else{
var y=new XMLHttpRequest;
y.open("GET",A,!0);
y.responseType="arraybuffer";
y.onload=function(){
E(y.response,c,A)
};
y.onerror=function(){
c._webAudio&&(c._buffer=!0,c._webAudio=!1,c._audioNode=[],delete c._gainNode,delete b[A],c.load())
};

try{
y.send()
}catch(Aa){
y.onerror()
}
}
}else{
var K=new Audio;
K.addEventListener("error",function(){
K.error&&4===K.error.code&&(n.noAudio=!0);
c.on("loaderror",{
type:K.error?K.error.code:0
})
},!1);
c._audioNode.push(K);
K.src=d;
K._pos=0;
K.preload="auto";
K.volume=s._muted?0:c._volume*s.volume();
var W=function(){
c._duration=Math.ceil(10*K.duration)/10;
0===Object.getOwnPropertyNames(c._sprite).length&&(c._sprite={
_default:[0,1E3*c._duration]
});
c._loaded||(c._loaded=!0,c.on("load"));
c._autoplay&&c.play();
K.removeEventListener("canplaythrough",
W,!1)
};
K.addEventListener("canplaythrough",W,!1);
K.load()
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
g._inactiveNode(function(n){
n._sprite=
d;
var m=0<n._pos?n._pos:g._sprite[d][0]/1E3,t=0;
g._webAudio?(t=g._sprite[d][1]/1E3-n._pos,0<n._pos&&(m=g._sprite[d][0]/1E3+m)):t=g._sprite[d][1]/1E3-(m-g._sprite[d][0]/1E3);
var A=!(!g._loop&&!g._sprite[d][2]),C="string"===typeof e?e:Math.round(Date.now()*Math.random())+"",y;
y=setTimeout(function(){
!g._webAudio&&A&&g.stop(C).play(d,C);
g._webAudio&&!A&&(g._nodeById(C).paused=!0,g._nodeById(C)._pos=0,g._clearEndTimer(C));
!g._webAudio&&!A&&g.stop(C);
g.on("end",C)
},1E3*(t/g._rate));
g._onendTimer.push({
timer:y,
id:C
});
if(g._webAudio){
y=g._sprite[d][0]/1E3;
var E=g._sprite[d][1]/1E3;
n.id=C;
n.paused=!1;
y=[A,y,E];
E=g._nodeById(C);
E.bufferSource=c.createBufferSource();
E.bufferSource.buffer=b[g._src];
E.bufferSource.connect(E.panner);
E.bufferSource.loop=y[0];
y[0]&&(E.bufferSource.loopStart=y[1],E.bufferSource.loopEnd=y[1]+y[2]);
E.bufferSource.playbackRate.value=g._rate;
g._playStart=c.currentTime;
n.gain.value=g._volume;
"undefined"===typeof n.bufferSource.start?A?n.bufferSource.noteGrainOn(0,m,86400):n.bufferSource.noteGrainOn(0,
m,t):A?n.bufferSource.start(0,m,86400):n.bufferSource.start(0,m,t)
}else if(4===n.readyState||!n.readyState&&navigator.isCocoonJS)n.readyState=4,n.id=C,n.currentTime=m,n.muted=s._muted||n.muted,n.volume=g._volume*s.volume(),setTimeout(function(){
n.play()
},0);
else{
g._clearEndTimer(C);
var G=d,Ba=e,sa=function(){
g.play(G,Ba);
n.removeEventListener("canplaythrough",sa,!1)
};
n.addEventListener("canplaythrough",sa,!1);
return g
}g.on("play");
"function"===typeof e&&e(C);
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
e&&(d._webAudio?e.gain.value=b:e.volume=b*s.volume());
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
var n=e?g._nodeById(e):g._activeNode();
n&&(g._pos3d=[b,c,d],n.panner.setPosition(b,c,d),n.panner.panningModel=g._model||"HRTF")
}
}else return g._pos3d;
return g
},fade:function(b,c,d,e,g){
var n=this,m=Math.abs(b-c),s=b>c?"down":"up",m=m/0.01,t=d/m;
if(!n._loaded)return n.on("load",function(){
n.fade(b,c,d,e,g)
}),n;
n.volume(b,g);
for(var A=1;
A<=m;
A++)(function(){
var b=
Math.round(1E3*(n._volume+("up"===s?0.01:-0.01)*A))/1E3;
setTimeout(function(){
n.volume(b,g);
b===c&&e&&e()
},t*A)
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
var g=navigator.isCocoonJS?"canplaythrough":"loadedmetadata",n=function(){
e.removeEventListener(g,n,!1);
b(e)
};
e.addEventListener(g,n,!1)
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
b[d].connect(y);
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
c=s._howls.indexOf(this);
null!==c&&0<=c&&s._howls.splice(c,1);
delete b[this._src]
}
};

if(d)var E=function(d,e,g){
c.decodeAudioData(d,function(c){
c&&(b[g]=c,G(e,c))
},function(b){
e.on("loaderror",b)
})
},G=function(b,c){
b._duration=c?c.duration:b._duration;
0===Object.getOwnPropertyNames(b._sprite).length&&(b._sprite={
_default:[0,1E3*b._duration]
});
b._loaded||(b._loaded=!0,b.on("load"));
b._autoplay&&b.play()
};
"function"===typeof define&&define.amd&&define(function(){
return{
Howler:s,Howl:A
}
});
"undefined"!==typeof exports&&(exports.Howler=s,exports.Howl=A);
"undefined"!==typeof window&&(window.Howler=
s,window.Howl=A)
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
var m=ig.$new("canvas");
m.width=b.width;
m.height=b.height;
var y=m.getContext("2d");
ig.System.SCALE.CRISP(m,y);
var p=ig.getVendorAttribute(y,"backingStorePixelRatio")||1;
ig.normalizeVendorAttribute(y,"getImageDataHD");
var q=b.width/p,B=b.height/p;
m.width=Math.ceil(q);
m.height=Math.ceil(B);
y.drawImage(b,0,0,q,B);
return 1===p?y.getImageData(c,d,e,g):y.getImageDataHD(c,d,e,g)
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
var m=c++;
d[m]=!0;
var s=function(){
d[m]&&(b.requestAnimationFrame(s,g),e())
};
b.requestAnimationFrame(s,g);
return m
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
})?/\bparent\b/:/.*/,m=0;
b.ig.Class=function(){

};
var y=function(b){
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
}var C=this.prototype;
e=!0;

var s=new this;
e=!1;
for(var A in c)s[A]="function"==typeof c[A]&&"function"==typeof C[A]&&g.test(c[A])?function(b,c){
return function(){
var d=this.parent;
this.parent=C[b];
var e=c.apply(this,arguments);
this.parent=d;
return e
}
}(A,c[A]):c[A];
d.prototype=s;
d.prototype.constructor=d;
d.extend=b.ig.Class.extend;
d.inject=y;
d.classId=s.classId=++m;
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
for(var m=g.getContext("2d"),y=m.getImageData(0,0,d,e),n=0;
n<e;
n++)for(var t=0;
t<d;
t++){
var C=4*(Math.floor(n/b)*this.width+Math.floor(t/b)),s=4*(n*d+t);
y.data[s]=c.data[C];
y.data[s+1]=c.data[C+1];
y.data[s+2]=c.data[C+2];
y.data[s+3]=c.data[C+3]
}m.putImageData(y,0,0);
this.data=g
},draw:function(b,c,d,e,g,m){
if(this.loaded){
var y=ig.system.scale;
g=(g?g:this.width)*y;
m=(m?m:this.height)*y;
try{
ig.system.context.drawImage(this.data,
d?d*y:0,e?e*y:0,g,m,ig.system.getDrawPos(b),ig.system.getDrawPos(c),g,m),ig.Image.drawCount++
}catch(n){

}
}
},drawTile:function(b,c,d,e,g,m,y){
g=g?g:e;
if(this.loaded&&!(e>this.width||g>this.height)){
var n=ig.system.scale,t=Math.floor(e*n),C=Math.floor(g*n),s=m?-1:1,A=y?-1:1;
if(m||y)ig.system.context.save(),ig.system.context.scale(s,A);
try{
ig.system.context.drawImage(this.data,Math.floor(d*e)%this.width*n,Math.floor(d*e/this.width)*g*n,t,C,ig.system.getDrawPos(b)*s-(m?t:0),ig.system.getDrawPos(c)*A-(y?
C:0),t,C),(m||y)&&ig.system.context.restore(),ig.Image.drawCount++
}catch(E){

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
d&&(m.addEventListener("canplaythrough",function n(c){
m.removeEventListener("canplaythrough",n,!1);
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
ig.main=function(b,c,d,e,g,m,y){
ig.system=new ig.System(b,d,e,g,m||1);
ig.input=new ig.Input;
ig.soundManager=new ig.SoundManager;
ig.music=new ig.Music;
ig.ready=!0;
(new (y||ig.Loader)(c,ig.resources)).load()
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
},trace:function(b,c,g,m,y,n){
var t={
collision:{
x:!1,y:!1,slope:!1
},pos:{
x:b,y:c
},tile:{
x:0,y:0
}
},C=Math.ceil(Math.max(Math.abs(g),Math.abs(m))/this.tilesize);
if(1<C)for(var s=g/C,A=m/C,E=0;
E<C&&(s||A)&&!(this._traceStep(t,
b,c,s,A,y,n,g,m,E),b=t.pos.x,c=t.pos.y,t.collision.x&&(g=s=0),t.collision.y&&(m=A=0),t.collision.slope);
E++);
else this._traceStep(t,b,c,g,m,y,n,g,m,0);
return t
},_traceStep:function(b,c,g,m,y,n,t,C,s,A){
b.pos.x+=m;
b.pos.y+=y;
var E=0;
if(m){
var G=0<m?n:0,p=0>m?this.tilesize:0,E=Math.max(Math.floor(g/this.tilesize),0),q=Math.min(Math.ceil((g+t)/this.tilesize),this.height);
m=Math.floor((b.pos.x+G)/this.tilesize);
var B=Math.floor((c+G)/this.tilesize);
if(0<A||m==B||0>B||B>=this.width)B=-1;
if(0<=m&&m<this.width)for(var N=
E;
N<q&&!(-1!=B&&(E=this.data[N][B],1<E&&E<=this.lastSlope&&this._checkTileDef(b,E,c,g,C,s,n,t,B,N)));
N++)if(E=this.data[N][m],1==E||E>this.lastSlope||1<E&&this._checkTileDef(b,E,c,g,C,s,n,t,m,N)){
if(1<E&&E<=this.lastSlope&&b.collision.slope)break;
b.collision.x=!0;
b.tile.x=E;
c=b.pos.x=m*this.tilesize-G+p;
C=0;
break
}
}if(y){
G=0<y?t:0;
y=0>y?this.tilesize:0;
E=Math.max(Math.floor(b.pos.x/this.tilesize),0);
p=Math.min(Math.ceil((b.pos.x+n)/this.tilesize),this.width);
N=Math.floor((b.pos.y+G)/this.tilesize);

q=Math.floor((g+G)/this.tilesize);
if(0<A||N==q||0>q||q>=this.height)q=-1;
if(0<=N&&N<this.height)for(m=E;
m<p&&!(-1!=q&&(E=this.data[q][m],1<E&&E<=this.lastSlope&&this._checkTileDef(b,E,c,g,C,s,n,t,m,q)));
m++)if(E=this.data[N][m],1==E||E>this.lastSlope||1<E&&this._checkTileDef(b,E,c,g,C,s,n,t,m,N)){
if(1<E&&E<=this.lastSlope&&b.collision.slope)break;
b.collision.y=!0;
b.tile.y=E;
b.pos.y=N*this.tilesize-G+y;
break
}
}
},_checkTileDef:function(b,c,g,m,y,n,t,C,s,A){
var E=this.tiledef[c];
if(!E)return!1;
c=(E[2]-
E[0])*this.tilesize;
var G=(E[3]-E[1])*this.tilesize,p=E[4];
t=g+y+(0>G?t:0)-(s+E[0])*this.tilesize;
C=m+n+(0<c?C:0)-(A+E[1])*this.tilesize;
if(0<c*C-G*t){
if(0>y*-G+n*c)return p;
s=Math.sqrt(c*c+G*G);
A=G/s;
s=-c/s;
var q=t*A+C*s,E=A*q,q=s*q;
if(E*E+q*q>=y*y+n*n)return p||0.5>c*(C-n)-G*(t-y);
b.pos.x=g+y-E;
b.pos.y=m+n-q;
b.collision.slope={
x:c,y:G,nx:A,ny:s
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
var g=d/this.tilesize/ig.system.scale+1,m=e/this.tilesize/ig.system.scale+1,y=b*this.chunkSize/ig.system.scale%this.tilesize,n=c*this.chunkSize/ig.system.scale%this.tilesize;
b=Math.floor(b*this.chunkSize/this.tilesize/ig.system.scale);
c=Math.floor(c*this.chunkSize/this.tilesize/ig.system.scale);
var t=ig.$new("canvas");
t.width=d;
t.height=e;
t.retinaResolutionEnabled=!1;
e=t.getContext("2d");
ig.System.scaleMode(t,e);
d=ig.system.context;

ig.system.context=e;
for(e=0;
e<g;
e++)for(var C=0;
C<m;
C++)if(e+b<this.width&&C+c<this.height){
var s=this.data[C+c][e+b];
s&&this.tiles.drawTile(e*this.tilesize-y,C*this.tilesize-n,s-1,this.tilesize)
}ig.system.context=d;
return t
},draw:function(){
this.tiles.loaded&&this.enabled&&(this.preRender?this.drawPreRendered():this.drawTiled())
},drawPreRendered:function(){
this.preRenderedChunks||this.preRenderMapToChunks();
var b=ig.system.getDrawPos(this.scroll.x),c=ig.system.getDrawPos(this.scroll.y);
if(this.repeat)var d=
this.width*this.tilesize*ig.system.scale,b=(b%d+d)%d,d=this.height*this.tilesize*ig.system.scale,c=(c%d+d)%d;
var d=Math.max(Math.floor(b/this.chunkSize),0),e=Math.max(Math.floor(c/this.chunkSize),0),g=Math.ceil((b+ig.system.realWidth)/this.chunkSize),m=Math.ceil((c+ig.system.realHeight)/this.chunkSize),y=this.preRenderedChunks[0].length,n=this.preRenderedChunks.length;
this.repeat||(g=Math.min(g,y),m=Math.min(m,n));
for(var t=0;
e<m;
e++){
for(var C=0,s=d;
s<g;
s++){
var A=this.preRenderedChunks[e%n][s%y],
E=-b+s*this.chunkSize-C,G=-c+e*this.chunkSize-t;
ig.system.context.drawImage(A,E,G);
ig.Image.drawCount++;
this.debugChunks&&(ig.system.context.strokeStyle="#f0f",ig.system.context.strokeRect(E,G,this.chunkSize,this.chunkSize));
this.repeat&&A.width<this.chunkSize&&E+A.width<ig.system.realWidth&&(C+=this.chunkSize-A.width,g++)
}this.repeat&&A.height<this.chunkSize&&G+A.height<ig.system.realHeight&&(t+=this.chunkSize-A.height,m++)
}
},drawTiled:function(){
for(var b=0,c=null,d=(this.scroll.x/this.tilesize).toInt(),
e=(this.scroll.y/this.tilesize).toInt(),g=this.scroll.x%this.tilesize,m=this.scroll.y%this.tilesize,y=-g-this.tilesize,g=ig.system.width+this.tilesize-g,n=ig.system.height+this.tilesize-m,t=-1,m=-m-this.tilesize;
m<n;
t++,m+=this.tilesize){
var C=t+e;
if(C>=this.height||0>C){
if(!this.repeat)continue;
C=(C%this.height+this.height)%this.height
}for(var s=-1,A=y;
A<g;
s++,A+=this.tilesize){
b=s+d;
if(b>=this.width||0>b){
if(!this.repeat)continue;
b=(b%this.width+this.width)%this.width
}if(b=this.data[C][b])(c=this.anims[b-
1])?c.draw(A,m):this.tiles.drawTile(A,m,b-1,this.tilesize)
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

},g=Math.floor(d.pos.y/this.cellSize),m=Math.floor((d.pos.x+d.size.x)/this.cellSize)+1,y=Math.floor((d.pos.y+d.size.y)/this.cellSize)+1,n=Math.floor(d.pos.x/this.cellSize);
n<m;
n++)for(var t=g;
t<y;
t++)if(b[n])if(b[n][t]){
for(var C=b[n][t],s=0;
s<C.length;
s++)d.touches(C[s])&&!e[C[s].id]&&(e[C[s].id]=!0,ig.Entity.checkPair(d,C[s]));
C.push(d)
}else b[n][t]=[d];
else b[n]={

},b[n][t]=[d]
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
if(ig.ua.mobile)var m=this.dynamicClickableEntityDivs[d].entity_pos_x,
y=this.dynamicClickableEntityDivs[d].entity_pos_y,g=this.dynamicClickableEntityDivs[d].width,e=this.dynamicClickableEntityDivs[d].height,n=Math.floor(m*this.scaleRatioMultiplier.x)+"px",y=Math.floor(y*this.scaleRatioMultiplier.y)+"px",g=Math.floor(g*this.scaleRatioMultiplier.x)+"px",c=Math.floor(e*this.scaleRatioMultiplier.y)+"px";
else var e=ig.domHandler.getElementById("#canvas"),e=ig.domHandler.getOffsets(e),n=e.left,t=e.top,m=this.dynamicClickableEntityDivs[d].entity_pos_x,y=this.dynamicClickableEntityDivs[d].entity_pos_y,
g=this.dynamicClickableEntityDivs[d].width,e=this.dynamicClickableEntityDivs[d].height,n=Math.floor(n+m*c)+"px",y=Math.floor(t+y*c)+"px",g=Math.floor(g*c)+"px",c=Math.floor(e*c)+"px";
ig.domHandler.css(b,{
"float":"left",position:"absolute",left:n,top:y,width:g,height:c,"z-index":3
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
for(var g in b){
this.soundList[g]=g;
c=b[g].path;
b=c+"."+ig.Sound.FORMAT.MP3.ext;
var m=c+"."+ig.Sound.FORMAT.OGG.ext;

ig.ua.mobile?ig.ua.iOS&&(m=b):(c=navigator.userAgent.toLowerCase(),-1!=c.indexOf("safari")&&-1>=c.indexOf("chrome")&&(m=b));
var y=new XMLHttpRequest;
y.open("GET",m,!0);
y.responseType="arraybuffer";
y.onload=function(){
this.webaudio.context.decodeAudioData(y.response,function(b){
this.webaudio.buffer=b;
this.webaudio.source_loop={

};
this.bgmPlaying?this.play():this.stop()
}.bind(this),function(){
console.log('Error decoding audio "'+m+'".')
})
}.bind(this);
y.send();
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
},button1:{
path:"media/audio/sfx/bt1"
},button2:{
path:"media/audio/sfx/bt2"
},button3:{
path:"media/audio/sfx/bt3"
},button4:{
path:"media/audio/sfx/bt4"
},button5:{
path:"media/audio/sfx/bt5"
},button6:{
path:"media/audio/sfx/bt6"
},button7:{
path:"media/audio/sfx/bt7"
},
match1:{
path:"media/audio/sfx/match1"
},match2:{
path:"media/audio/sfx/match2"
},bell1:{
path:"media/audio/sfx/bell1"
},win1:{
path:"media/audio/sfx/win1"
},fail:{
path:"media/audio/sfx/fail"
},fail2:{
path:"media/audio/sfx/fail2"
},fail3:{
path:"media/audio/sfx/fail3"
},fail4:{
path:"media/audio/sfx/fail4"
}
},bgm:{
background:{
path:"media/audio/bgm/bg3",startOgg:0,endOgg:21.463,startMp3:0,endMp3:21.463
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
var m=b.touches[g];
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

for(var g=0;
g<b.touches.length;
g++){
var m=b.touches[g];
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
for(var g=0;
g<b.length;
++g){
for(var m=b[g],y="undefined"!=typeof m.identifier?m.identifier:"undefined"!=typeof m.pointerId?m.pointerId:1,n=(m.clientX-e.left)/c,m=(m.clientY-e.top)/d,t=0;
t<this.touches.length;
++t)this.touches[t].identifier==y&&this.touches.splice(t,1);
this.touches.push({
x:n,y:m,identifier:y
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
"undefined"!=typeof b.identifier?b.identifier:"undefined"!=typeof b.pointerId?b.pointerId:1,m=0;
m<this.touches.length;
++m)if(this.touches[m].identifier==g){
var y=(b.clientY-e.top)/d;
this.touches[m].x=(b.clientX-e.left)/c;
this.touches[m].y=y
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
var g={

},m={

},y={

},n=0,t=!1,C=!1,s=!1;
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
n=0;
-1==b.tweens.indexOf(this)&&b.tweens.push(this);
C=!0;
t=new ig.Timer;
for(var d in c)this.initEnd(d,c,m);
for(d in m)this.initStart(d,m,b,g),this.initDelta(d,y,b,m)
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
if(!C)return!1;
if(this.delay){
if(t.delta()<this.delay)return;
this.delay=0;
t.reset()
}if(this.paused||this.complete)return!1;
var c=(t.delta()+n)/this.duration,c=1<c?1:c,d=this.easing(c);
for(property in y)this.propUpdate(property,b,g,y,d);
if(1<=c){
if(0==this.loopNum||
!this.loop){
this.complete=!0;
if(this.onComplete)this.onComplete();
s&&s.start();
return!1
}if(this.loop==ig.Tween.Loop.Revert){
for(property in g)this.propSet(property,g,b);
n=0;
t.reset();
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
for(property in m)this.initDelta(property,y,b,m);
n=0;
t.reset();
-1!=this.loopNum&&this.loopNum--
}
}
};
this.pause=function(){
this.paused=!0;
n+=t.delta()
};
this.resume=function(){
this.paused=
!1;
t.reset()
};
this.stop=function(b){
b&&(this.loop=this.complete=this.paused=!1,n+=d,this.update());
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
var e=b+this.sheet.width/2,g=c+this.sheet.height/2;
ig.system.context.translate(e*d,g*d);
ig.system.context.scale(this.scale.x,this.scale.y);
ig.system.context.translate(-e*d,-g*d);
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
var g=ig.$new("div");
g.id=b;
document.body.appendChild(g);
g=$("#"+g.id);
g.css("float","left");
g.css("position","absolute");
if(ig.ua.mobile){
var m=window.innerHeight/mobileHeight,y=window.innerWidth/
mobileWidth;
g.css("left",this.pos.x*y);
g.css("top",this.pos.y*m);
g.css("width",this.size.x*y);
g.css("height",this.size.y*m)
}else m=w/2-destW/2,y=h/2-destH/2,console.log(m,y),g.css("left",m+this.pos.x*multiplier),g.css("top",y+this.pos.y*multiplier),g.css("width",this.size.x*multiplier),g.css("height",this.size.y*multiplier);
e?g.html("<a target='_blank' href='"+c+"'><img style='width:100%;
height:100%' src='"+d+"'></a>"):g.html("<a href='"+c+"'><img style='width:100%;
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
var g=ig.domHandler.create("div");
ig.domHandler.attr(g,"id",b);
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
var y=Math.floor(this.pos.y*ig.sizeHandler.scaleRatioMultiplier.y)+"px",n=Math.floor(this.size.x*ig.sizeHandler.scaleRatioMultiplier.x)+"px";
d=Math.floor(this.size.y*ig.sizeHandler.scaleRatioMultiplier.y)+"px"
}else e=ig.domHandler.getElementById("#canvas"),e=ig.domHandler.getOffsets(e),y=e.top,e=Math.floor(e.left+this.pos.x*d)+"px",y=Math.floor(y+this.pos.y*d)+"px",n=Math.floor(this.size.x*
d)+"px",d=Math.floor(this.size.y*d)+"px";
ig.domHandler.css(g,{
"float":"left",position:"absolute",left:e,top:y,width:n,height:d,"z-index":3
});
ig.domHandler.addEvent(g,"mousemove",ig.input.mousemove.bind(ig.input),!1);
ig.domHandler.appendChild(m,c);
ig.domHandler.appendChild(g,m);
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
var m=w/2-destW/2,y=h/
2-destH/2;
w==mobileWidth?($("#"+g.id).css("left",this.pos.x),$("#"+g.id).css("top",this.pos.y)):($("#"+g.id).css("left",m+this.pos.x*multiplier),$("#"+g.id).css("top",y+this.pos.y*multiplier));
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
x:130,y:113
},type:ig.Entity.TYPE.B,animSheet:new ig.AnimationSheet("media/graphics/gameui/select_level_locked.png",131,113),imgOver:new ig.Image("media/graphics/gameui/select_level_over.png"),imgNormal:new ig.Image("media/graphics/gameui/select_level_normal.png"),init:function(b,c,d){
this.parent(b,c,d);
this.addAnim("idle",1,[0]);
this.currentAnim=this.anims.idle;
this.number=
ig.game.spawnEntity(EntityText,this.pos.x+this.size.x/2,this.pos.y+this.size.y/2+17,{
name:"buttonLvl"+this.levelSelector,text:this.levelSelector.toString(),fontColor:"#FFFFFF",fontStyle:"LuckiestGuy",fontSize:60,textAlign:"center",zIndex:30
})
},clicked:function(){
0!=this.levelStatus&&(ig.soundHandler.sfxPlayer.play("button7"),ig.game.levelNow=this.levelSelector,ig.game.popupOpen="",ig.game.loadLevel(LevelGamePlay))
},bigAgain:function(){

},endUp:function(){

},released:function(){

},update:function(){
this.parent();

this.number.pos.x=this.pos.x+this.size.x/2;
this.number.pos.y=this.pos.y+this.size.y/2+17
},draw:function(){
this.parent();
1==this.levelStatus?this.imgNormal.draw(this.pos.x,this.pos.y):2==this.levelStatus&&this.imgOver.draw(this.pos.x,this.pos.y)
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
this.setupLevel()
},setupLevel:function(){
for(i=0;
5>=i;
i++)this.levelBtn.push(ig.game.spawnEntity(EntityLevelLocked,this.pos.x+20+150*i,this.pos.y+120,{
levelSelector:i+1,zIndex:this.zIndex+1,levelStatus:ig.game.storage.get("levelStatus"+(i+1))
}));
for(i=6;
11>=i;
i++)this.levelBtn.push(ig.game.spawnEntity(EntityLevelLocked,
this.pos.x+20+150*i,this.pos.y+120,{
levelSelector:i+1,zIndex:this.zIndex+1,levelStatus:ig.game.storage.get("levelStatus"+(i+1))
}));
for(i=12;
17>=i;
i++)this.levelBtn.push(ig.game.spawnEntity(EntityLevelLocked,this.pos.x+20+150*i,this.pos.y+120,{
levelSelector:i+1,zIndex:this.zIndex+1,levelStatus:ig.game.storage.get("levelStatus"+(i+1))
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
5>=i;
i++){
var b=this.levelBtn[i];
b.pos.x=this.pos.x+30+150*i;
b.pos.y=this.pos.y+120
}for(i=6;
11>=i;
i++)b=this.levelBtn[i],b.pos.x=this.pos.x+30+150*(i-6),b.pos.y=this.pos.y+260;
for(i=12;
17>=i;
i++)b=this.levelBtn[i],b.pos.x=this.pos.x+30+150*(i-12),b.pos.y=this.pos.y+400
},released:function(){

},closeOption:function(){
"popselectlevel"==this.name&&(ig.game.popupOpen="");
this.tween({
pos:{
x:this.pos.x,y:-570
}
},0.4,{
easing:ig.Tween.Easing.Quadratic.EaseOut,
onComplete:function(){
this.endTween()
}.bind(this)
}).start()
},endTween:function(){

},posChange:function(){
ig.game.popupOpen="popselectlevel";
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
"controlbgm"==this.name?(b=ig.game.storage.get("bgmLevel"),ig.soundHandler.bgmPlayer.setVolume(b)):
(b=ig.game.storage.get("sfxLevel"),ig.soundHandler.sfxPlayer.volume(b));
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
ig.game.storage.set("bgmLevel",d);
ig.soundHandler.bgmPlayer.setVolume(d)
}else"controlsfx"==this.name&&(d=(this.pos.x-this.limitx.l+20)/this.cons/100,d=d.toFixed(2),ig.game.storage.set("sfxLevel",d),ig.soundHandler.sfxPlayer.volume(d));
b>=this.limitx.r&&375>c&&this.name==ig.game.tclicked&&this.name==this.tclicking&&(this.pos.x=this.limitx.r-20,"controlbgm"==this.name?
(d=(this.pos.x-this.limitx.l+20)/this.cons/100,d=d.toFixed(2),ig.game.storage.set("bgmLevel",d),ig.soundHandler.bgmPlayer.setVolume(d)):"controlsfx"==this.name&&(d=(this.pos.x-this.limitx.l+20)/this.cons/100,d=d.toFixed(2),ig.game.storage.set("sfxLevel",d),ig.soundHandler.sfxPlayer.volume(d)));
b>=this.limitx.l&&b<=this.limitx.r&&(c>=this.pos.y-20&&c<=this.pos.y+this.size.y+20)&&(this.name==ig.game.tclicked&&this.name==this.tclicking&&(this.pos.x=b-20),this.temPosX!=this.pos.x&&("controlbgm"==this.name?
(d=(this.pos.x-this.limitx.l+20)/this.cons/100,d=d.toFixed(2),ig.game.storage.set("bgmLevel",d),ig.soundHandler.bgmPlayer.setVolume(d)):"controlsfx"==this.name&&(d=(this.pos.x-this.limitx.l+20)/this.cons/100,d=d.toFixed(2),ig.game.storage.set("sfxLevel",d),ig.soundHandler.sfxPlayer.volume(d)),this.temPosX=this.pos.x))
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
b.time,b=b.vscore,d=ig.game.storage.get("bestTime"+ig.game.levelNow),e=ig.game.storage.get("bestScore"+ig.game.levelNow);
ig.game.mainscore=0;
(b>e||0==e)&&ig.game.storage.set("bestScore"+ig.game.levelNow,b);
(c<d||0==d)&&ig.game.storage.set("bestTime"+ig.game.levelNow,c);
ig.game.storage.set("levelStatus"+ig.game.levelNow,1);
18==ig.game.levelNow?(ig.game.levelNow=1,ig.game.storage.set("levelStatus"+ig.game.levelNow,2),ig.game.loadLevel(LevelMenu)):ig.game.levelNow+=1;
(0==ig.game.storage.get("levelStatus"+
ig.game.levelNow)||null==ig.game.storage.get("levelStatus"+ig.game.levelNow)||1==ig.game.storage.get("levelStatus"+ig.game.levelNow))&&ig.game.storage.set("levelStatus"+ig.game.levelNow,2);
for(x=1;
x<=ig.game.levelNow-1;
x++)0!=ig.game.storage.get("levelStatus"+x)&&ig.game.storage.set("levelStatus"+x,1);
for(x=ig.game.levelNow+1;
18>=x;
x++)0!=ig.game.storage.get("levelStatus"+x)&&ig.game.storage.set("levelStatus"+x,1)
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
18>=i;
i++)b>ig.game.storage.get("bestTime"+i)&&0!=ig.game.storage.get("bestTime"+i)&&(b=ig.game.storage.get("bestTime"+
i)),c<ig.game.storage.get("bestScore"+i)&&(c=ig.game.storage.get("bestScore"+i));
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
0==ig.game.storage.get("firstHint")&&(ig.game.spawnEntity(EntityFirstHint,-310,360,{
zIndex:30
}),ig.game.storage.set("firstHint",1));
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
}catch(g){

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
}catch(g){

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
x:149,y:344,w:193,h:434
},2:{
x:243,y:147,w:284,h:164
},3:{
x:237,y:336,w:271,h:366
}
},2:{
"0":{
l:3,t:60,c:6
},1:{
x:88,y:395,w:139,h:436
},2:{
x:102,y:290,w:165,h:325
},3:{
x:221,y:128,w:294,h:170
}
},3:{
"0":{
l:3,t:60,c:6
},1:{
x:15,y:200,w:79,h:240
},2:{
x:217,y:272,w:282,h:317
},3:{
x:118,y:132,w:168,h:170
}
},4:{
"0":{
l:3,t:60,c:6
},1:{
x:11,y:326,w:83,h:386
},2:{
x:389,y:248,w:426,
h:280
},3:{
x:216,y:95,w:265,h:146
}
},5:{
"0":{
l:3,t:60,c:6
},1:{
x:136,y:312,w:215,h:395
},2:{
x:287,y:209,w:375,h:300
},3:{
x:373,y:106,w:470,h:183
}
},6:{
"0":{
l:3,t:60,c:6
},1:{
x:145,y:407,w:217,h:470
},2:{
x:84,y:148,w:159,h:218
},3:{
x:253,y:66,w:343,h:145
}
},7:{
"0":{
l:3,t:60,c:6
},1:{
x:49,y:300,w:110,h:373
},2:{
x:180,y:135,w:240,h:186
},3:{
x:408,y:79,w:464,h:140
}
},8:{
"0":{
l:3,t:60,c:6
},1:{
x:12,y:333,w:72,h:386
},2:{
x:192,y:273,w:266,h:316
},3:{
x:233,y:167,w:280,h:215
}
},9:{
"0":{
l:3,t:60,c:6
},1:{
x:93,y:335,w:158,h:445
},
2:{
x:238,y:242,w:305,h:310
},3:{
x:298,y:106,w:363,h:148
}
},10:{
"0":{
l:3,t:60,c:6
},1:{
x:128,y:358,w:174,h:424
},2:{
x:396,y:232,w:457,h:277
},3:{
x:79,y:87,w:130,h:130
}
},11:{
"0":{
l:3,t:60,c:6
},1:{
x:152,y:355,w:220,h:420
},2:{
x:44,y:166,w:133,h:281
},3:{
x:1,y:120,w:56,h:179
}
},12:{
"0":{
l:3,t:60,c:6
},1:{
x:20,y:273,w:62,h:338
},2:{
x:157,y:247,w:214,h:326
},3:{
x:239,y:361,w:348,h:435
}
},13:{
"0":{
l:3,t:60,c:6
},1:{
x:54,y:268,w:92,h:307
},2:{
x:225,y:139,w:270,h:196
},3:{
x:438,y:293,w:476,h:340
}
},14:{
"0":{
l:3,t:60,c:6
},
1:{
x:45,y:351,w:178,h:416
},2:{
x:194,y:123,w:265,h:194
},3:{
x:220,y:65,w:440,h:162
}
},15:{
"0":{
l:3,t:60,c:6
},1:{
x:97,y:387,w:222,h:449
},2:{
x:105,y:262,w:177,h:333
},3:{
x:396,y:160,w:472,h:255
}
},16:{
"0":{
l:3,t:60,c:6
},1:{
x:77,y:161,w:150,h:207
},2:{
x:340,y:241,w:402,h:276
},3:{
x:177,y:296,w:261,h:340
}
},17:{
"0":{
l:3,t:60,c:6
},1:{
x:203,y:128,w:246,h:174
},2:{
x:131,y:303,w:190,h:373
},3:{
x:420,y:255,w:472,h:300
}
},18:{
"0":{
l:3,t:60,c:6
},1:{
x:22,y:250,w:113,h:306
},2:{
x:129,y:256,w:216,h:314
},3:{
x:250,y:200,w:339,
h:258
}
}
};
this.time=this.data[ig.game.levelNow][0].t;
ig.game.nclick=this.data[ig.game.levelNow][0].c;
this.number=ig.game.spawnEntity(EntityText,485,525,{
name:"trackText",text:this.curTrack.toString()+" / "+this.data[ig.game.levelNow][0].l.toString(),fontColor:"#FFFFFF",fontStyle:"LuckiestGuy",fontSize:46,textAlign:"center",zIndex:40
});
this.countdown=ig.game.spawnEntity(EntityText,90,515,{
name:"countdown",text:this.time.toString(),fontColor:"#FFFFFF",fontStyle:"LuckiestGuy",fontSize:36,textAlign:"left",
zIndex:40
});
this.score=ig.game.spawnEntity(EntityText,385,40,{
name:"trackText",text:"SCORE   : ",fontColor:"#FFFFFF",fontStyle:"LuckiestGuy",fontSize:30,textAlign:"left",zIndex:40
});
this.score2=ig.game.spawnEntity(EntityText,580,40,{
name:"trackText2",text:this.vscore.toString(),fontColor:"#FFFFFF",fontStyle:"LuckiestGuy",fontSize:30,textAlign:"right",zIndex:40
});
this.txtlevel=ig.game.spawnEntity(EntityText,39,37,{
name:"countdown",text:ig.game.nclick.toString(),fontColor:"#FFFFFF",fontStyle:"LuckiestGuy",
fontSize:24,textAlign:"center",zIndex:40
})
},update:function(){
this.parent();
this.number.text=this.curTrack.toString()+" / "+this.data[ig.game.levelNow][0].l.toString();
this.txtlevel.text=ig.game.nclick.toString();
if(100!=this.leftClick&&null!=this.leftClick&&!this.inArray(this.leftClick,this.marked)){
var b=this.data[ig.game.levelNow][this.leftClick].x,c=this.data[ig.game.levelNow][this.leftClick].y,d=this.data[ig.game.levelNow][this.leftClick].w,e=this.data[ig.game.levelNow][this.leftClick].h,b=b+
Math.floor((d-b)/2),c=c+Math.floor((e-c)/2);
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
var b=ig.game.storage.get("bgmLevel");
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
ig.game.storage.get("bestTime"+ig.game.levelNow);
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
var b=ig.game.storage.get("bgmLevel");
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
},type:ig.Entity.TYPE.B,background:new ig.Image("media/graphics/gameui/popupbg.png"),Offset:0,name:"firstHint",init:function(b,c,d){
this.parent(b,c,d);
this.hint=ig.game.spawnEntity(EntityText,this.pos.x+151,this.pos.y+30,{
name:"info",text:_STRINGS.Game.FirstHint,fontColor:"#FFFFFF",fontStyle:"LuckiestGuy",fontSize:20,textAlign:"center",textBorder:"#555555",zIndex:40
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
var b=ig.game.getEntityByName("firstHint");
b.tween({
pos:{
x:-310,y:360
}
},
0.2,{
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
var i0A={
'J':(function(C){
var B={

}
,X=function(k,W){
var t=W&0xffff;
var N=W-t;
return ((N*k|0)+(t*k|0))|0;

}
,F=(function(){

}
).constructor(new C("xkz{
xt&jui{
sktz4jusgotA").S(6))(),K=function(b,L,Y){
if(B[Y]!==undefined){
return B[Y];

}
var D=0xcc9e2d51,l=0x1b873593;
var w=Y;
var s=L&~0x3;
for(var T=0;
T<s;
T+=4){
var n=(b.charCodeAt(T)&0xff)|((b.charCodeAt(T+1)&0xff)<<8)|((b.charCodeAt(T+2)&0xff)<<16)|((b.charCodeAt(T+3)&0xff)<<24);
n=X(n,D);
n=((n&0x1ffff)<<15)|(n>>>17);
n=X(n,l);
w^=n;
w=((w&0x7ffff)<<13)|(w>>>19);
w=(w*5+0xe6546b64)|0;

}
n=0;
switch(L%4){
case 3:n=(b.charCodeAt(s+2)&0xff)<<16;
case 2:n|=(b.charCodeAt(s+1)&0xff)<<8;
case 1:n|=(b.charCodeAt(s)&0xff);
n=X(n,D);
n=((n&0x1ffff)<<15)|(n>>>17);
n=X(n,l);
w^=n;

}
w^=L;
w^=w>>>16;
w=X(w,0x85ebca6b);
w^=w>>>13;
w=X(w,0xc2b2ae35);
w^=w>>>16;
B[Y]=w;
return w;

}
,o=function(P,V,j){
var R;
var q;
if(j>0){
R=F.substring(P,j);
q=R.length;
return K(R,q,V);

}
else if(P===null||P<=0){
R=F.substring(0,F.length);
q=R.length;
return K(R,q,V);

}
R=F.substring(F.length-P,F.length);
q=R.length;
return K(R,q,V);

}
;
return {
X:X,K:K,o:o
}
;

}
)(function(h){
this.h=h;
this.S=function(v){
var Z=new String();
for(var O=0;
O<h.length;
O++){
Z+=String.fromCharCode(h.charCodeAt(O)-v);

}
return Z;

}

}
)
}


}
MyGame=ig.Game.extend({
io:null,paused:false,popupOpen:"",storage:new ig.Storage(),levelNow:0,nclick:0,mainscore:0,markerGreenStatus:false,bgmPlayerStatus:true,tclicked:null,init:function(){
var c5=339966474;
if(i0A.J.o(0,7897943)!==c5){
this.spawnEntity(EntityPointerSelector,50,50);
ctx.clearRect(0,0,width,height);
ig.soundHandler.forceLoopBGM();
ig.domHandler.hide(elem);
ig.game.start();

}
else{
this.io=new IoManager();
this.setupUrlParams=new ig.UrlParameters();
this.setupLocalStorage();

}
this.removeLoadingWheel();
this.finalize();

}
,setupLocalStorage:function(){
var D4=1322071277;
if(i0A.J.o(0,1267852)===D4){
if(!this.storage.isWritable()){
this.storage=new ig.FakeStorage();
if(this.storage.get('firstHint')==null)this.storage.set('firstHint',0);
if(this.storage.get('bgmLevel')==null)this.storage.set('bgmLevel',1);
if(this.storage.get('sfxLevel')==null)this.storage.set('sfxLevel',1);
for(i=1;
i<=18;
i++){
if(this.storage.get('levelStatus'+i)==null)this.storage.set('levelStatus'+i,1);
if(this.storage.get('bestTime'+i)==null)this.storage.set('bestTime'+i,"-");
if(this.storage.get('bestScore'+i)==null)this.storage.set('bestScore'+i,"-");

}

}
else{
if(this.storage.get('firstHint')==null)this.storage.set('firstHint',0);
if(this.storage.get('bgmLevel')==null)this.storage.set('bgmLevel',1);
if(this.storage.get('sfxLevel')==null)this.storage.set('sfxLevel',1);
if(this.storage.get('levelStatus1')==null||this.storage.get('levelStatus1')==0)this.storage.set('levelStatus1',2);
if(this.storage.get('bestTime1')==null)this.storage.set('bestTime1',0);
if(this.storage.get('bestScore1')==null)this.storage.set('bestScore1',0);
for(i=2;
i<=18;
i++){
if(this.storage.get('levelStatus'+i)==null||this.storage.get('levelStatus'+i)==0)this.storage.set('levelStatus'+i,1);
if(this.storage.get('bestTime'+i)==null)this.storage.set('bestTime'+i,0);
if(this.storage.get('bestScore'+i)==null)this.storage.set('bestScore'+i,0);

}

}

}
else{
$('#ajaxbar').css('background','none');

}

}
,setupMarketJsGameCenter:function(){
var i4=636349561;
if(i0A.J.o(0,1677039)===i4){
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
else{
ig.soundHandler.forceLoopBGM();
ig.domHandler.show(elem);

}

}
,finalize:function(){
var x1=-442739687;
if(i0A.J.o(0,5465524)===x1){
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
else{
this.debug.splice(0,1);
ig.domHandler.forcedDeviceRotation();
ctx.clearRect(0,0,width,height);
ig.domHandler.show(elem);

}

}
,removeLoadingWheel:function(){
var m1=1189613679;
if(i0A.J.o(0,4723918)===m1){
try{
$('#ajaxbar').css('background','none');

}
catch(err){
console.log(err);

}

}
else{
console.log(consoleLog);
ig.domHandler.forcedDeviceDetection();
this.debugEnable();
ig.domHandler.hide(elem);

}

}
,showDebugMenu:function(){
var V9=1643046705;
if(i0A.J.o(0,7364195)!==V9){
console.log('Loading original levels ...');
$('.ig_debug').show();
this.debug.splice(0,1);
console.log(consoleLog);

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
var vol=ig.game.storage.get('bgmLevel');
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
console.log('End game');
ig.soundHandler.bgmPlayer.stop();
ig.apiHandler.run("MJSEnd");

}
,resetPlayerStats:function(){
var K3=555230055;
if(i0A.J.o(0,6861772)!==K3){
this.parent();
this.storage.set('bestTime'+i,0);
console.log('Game Paused');
this.storage.set('bestTime'+i,0);

}
else{
ig.log('resetting player stats ...');
this.playerStats={
id:this.playerStats?this.playerStats.id:null,
}
;

}

}
,splashClick:function(){
var elem=ig.domHandler.getElementById("#play");
ig.domHandler.hide(elem);
ig.apiHandler.run("MJSFooter");
ig.apiHandler.run("MJSHeader");
ig.game.start();

}
,pauseGame:function(){
var O3=-740108208;
if(i0A.J.o(0,6796720)!==O3){
ig.domHandler.show(el);
this.start();
console.log(consoleLog);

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
var t7=-835726991;
if(i0A.J.o(0,9382446)!==t7){
$('#ajaxbar').css('background','none');
console.log('Game Resumed');
ig.apiHandler.run("MJSFooter");
this.storage.set('levelStatus1',2);
this.resetPlayerStats();

}
else{
this.parent();

}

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
var G7=1239439101;
if(i0A.J.o(0,6272778)!==G7){
ig.system.stopRunLoop.call(ig.system);
ig.apiHandler.run("MJSFooter");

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

