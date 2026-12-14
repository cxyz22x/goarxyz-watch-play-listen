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
function d(b,g,x){
if(x===c&&1===b.nodeType)if(x="data-"+g.replace(tc,"-$1").toLowerCase(),x=b.getAttribute(x),"string"==typeof x){
try{
x="true"===x?!0:"false"===x?!1:"null"===x?null:+x+""===x?+x:uc.test(x)?f.parseJSON(x):x
}catch(z){

}f.data(b,g,x)
}else x=c;
return x
}function e(b){
for(var g in b)if(!("data"===g&&f.isEmptyObject(b[g]))&&"toJSON"!==g)return!1;
return!0
}function j(){
return!1
}function l(){
return!0
}function p(b){
return!b||!b.parentNode||11===b.parentNode.nodeType
}function y(b,
g){
do b=b[g];
while(b&&1!==b.nodeType);
return b
}function q(b,g,c){
g=g||0;
if(f.isFunction(g))return f.grep(b,function(b,u){
return!!g.call(b,u,b)===c
});
if(g.nodeType)return f.grep(b,function(b){
return b===g===c
});
if("string"==typeof g){
var z=f.grep(b,function(b){
return 1===b.nodeType
});
if(vc.test(g))return f.filter(g,z,!c);
g=f.filter(g,z)
}return f.grep(b,function(b){
return 0<=f.inArray(b,g)===c
})
}function r(b){
var g=xb.split("|");
b=b.createDocumentFragment();
if(b.createElement)for(;
g.length;
)b.createElement(g.pop());

return b
}function t(b,g){
if(1===g.nodeType&&f.hasData(b)){
var c,z,d;
z=f._data(b);
var B=f._data(g,z),v=z.events;
if(v)for(c in delete B.handle,B.events={

},v){
z=0;
for(d=v[c].length;
z<d;
z++)f.event.add(g,c,v[c][z])
}B.data&&(B.data=f.extend({

},B.data))
}
}function m(b,g){
var c;
1===g.nodeType&&(g.clearAttributes&&g.clearAttributes(),g.mergeAttributes&&g.mergeAttributes(b),c=g.nodeName.toLowerCase(),"object"===c?(g.parentNode&&(g.outerHTML=b.outerHTML),f.support.html5Clone&&b.innerHTML&&!f.trim(g.innerHTML)&&
(g.innerHTML=b.innerHTML)):"input"===c&&yb.test(b.type)?(g.defaultChecked=g.checked=b.checked,g.value!==b.value&&(g.value=b.value)):"option"===c?g.selected=b.defaultSelected:"input"===c||"textarea"===c?g.defaultValue=b.defaultValue:"script"===c&&g.text!==b.text&&(g.text=b.text),g.removeAttribute(f.expando))
}function n(b){
return"undefined"!=typeof b.getElementsByTagName?b.getElementsByTagName("*"):"undefined"!=typeof b.querySelectorAll?b.querySelectorAll("*"):[]
}function s(b){
yb.test(b.type)&&(b.defaultChecked=
b.checked)
}function C(b,g){
if(g in b)return g;
for(var c=g.charAt(0).toUpperCase()+g.slice(1),f=g,d=zb.length;
d--;
)if(g=zb[d]+c,g in b)return g;
return f
}function M(b,g){
return b=g||b,"none"===f.css(b,"display")||!f.contains(b.ownerDocument,b)
}function E(b,g){
for(var c,z,d=[],B=0,v=b.length;
B<v;
B++)c=b[B],c.style&&(d[B]=f._data(c,"olddisplay"),g?(!d[B]&&"none"===c.style.display&&(c.style.display=""),""===c.style.display&&M(c)&&(d[B]=f._data(c,"olddisplay",O(c.nodeName)))):(z=P(c,"display"),!d[B]&&"none"!==
z&&f._data(c,"olddisplay",z)));
for(B=0;
B<v;
B++)if(c=b[B],c.style&&(!g||"none"===c.style.display||""===c.style.display))c.style.display=g?d[B]||"":"none";
return b
}function I(b,g,c){
return(b=wc.exec(g))?Math.max(0,b[1]-(c||0))+(b[2]||"px"):g
}function Ya(b,g,c,z){
g=c===(z?"border":"content")?4:"width"===g?1:0;
for(var d=0;
4>g;
g+=2)"margin"===c&&(d+=f.css(b,c+ea[g],!0)),z?("content"===c&&(d-=parseFloat(P(b,"padding"+ea[g]))||0),"margin"!==c&&(d-=parseFloat(P(b,"border"+ea[g]+"Width"))||0)):(d+=parseFloat(P(b,
"padding"+ea[g]))||0,"padding"!==c&&(d+=parseFloat(P(b,"border"+ea[g]+"Width"))||0));
return d
}function F(b,g,c){
var z="width"===g?b.offsetWidth:b.offsetHeight,d=!0,B=f.support.boxSizing&&"border-box"===f.css(b,"boxSizing");
if(0>=z||null==z){
z=P(b,g);
if(0>z||null==z)z=b.style[g];
if(ya.test(z))return z;
d=B&&(f.support.boxSizingReliable||z===b.style[g]);
z=parseFloat(z)||0
}return z+Ya(b,g,c||(B?"border":"content"),d)+"px"
}function O(b){
if(Za[b])return Za[b];
var g=f("<"+b+">").appendTo(A.body),c=g.css("display");

g.remove();
if("none"===c||""===c){
la=A.body.appendChild(la||f.extend(A.createElement("iframe"),{
frameBorder:0,width:0,height:0
}));
if(!ma||!la.createElement)ma=(la.contentWindow||la.contentDocument).document,ma.write("<!doctype html><html><body>"),ma.close();
g=ma.body.appendChild(ma.createElement(b));
c=P(g,"display");
A.body.removeChild(la)
}return Za[b]=c,c
}function L(b,g,c,z){
var d;
if(f.isArray(g))f.each(g,function(g,f){
c||xc.test(b)?z(b,f):L(b+"["+("object"==typeof f?g:"")+"]",f,c,z)
});
else if(!c&&
"object"===f.type(g))for(d in g)L(b+"["+d+"]",g[d],c,z);
else z(b,g)
}function za(b){
return function(g,c){
"string"!=typeof g&&(c=g,g="*");
var z,d,e=g.toLowerCase().split(fa),v=0,m=e.length;
if(f.isFunction(c))for(;
v<m;
v++)z=e[v],(d=/^\+/.test(z))&&(z=z.substr(1)||"*"),z=b[z]=b[z]||[],z[d?"unshift":"push"](c)
}
}function na(b,g,x,f,d,e){
d=d||g.dataTypes[0];
e=e||{

};
e[d]=!0;
var v;
d=b[d];
for(var m=0,j=d?d.length:0,n=b===$a;
m<j&&(n||!v);
m++)v=d[m](g,x,f),"string"==typeof v&&(!n||e[v]?v=c:(g.dataTypes.unshift(v),
v=na(b,g,x,f,v,e)));
return(n||!v)&&!e["*"]&&(v=na(b,g,x,f,"*",e)),v
}function sa(b,g){
var x,z,d=f.ajaxSettings.flatOptions||{

};
for(x in g)g[x]!==c&&((d[x]?b:z||(z={

}))[x]=g[x]);
z&&f.extend(!0,b,z)
}function Ab(){
try{
return new b.XMLHttpRequest
}catch(u){

}
}function Bb(){
return setTimeout(function(){
Aa=c
},0),Aa=f.now()
}function Cb(b,g,c){
var z,d=0,e=Ba.length,v=f.Deferred().always(function(){
delete m.elem
}),m=function(){
for(var g=Aa||Bb(),g=Math.max(0,j.startTime+j.duration-g),c=1-(g/j.duration||0),x=
0,f=j.tweens.length;
x<f;
x++)j.tweens[x].run(c);
return v.notifyWith(b,[j,c,g]),1>c&&f?g:(v.resolveWith(b,[j]),!1)
},j=v.promise({
elem:b,props:f.extend({

},g),opts:f.extend(!0,{
specialEasing:{

}
},c),originalProperties:g,originalOptions:c,startTime:Aa||Bb(),duration:c.duration,tweens:[],createTween:function(g,c){
var x=f.Tween(b,j.opts,g,c,j.opts.specialEasing[g]||j.opts.easing);
return j.tweens.push(x),x
},stop:function(g){
for(var c=0,x=g?j.tweens.length:0;
c<x;
c++)j.tweens[c].run(1);
return g?v.resolveWith(b,
[j,g]):v.rejectWith(b,[j,g]),this
}
});
g=j.props;
c=j.opts.specialEasing;
var n,l,s,q;
for(z in g)if(n=f.camelCase(z),l=c[n],s=g[z],f.isArray(s)&&(l=s[1],s=g[z]=s[0]),z!==n&&(g[n]=s,delete g[z]),(q=f.cssHooks[n])&&"expand"in q)for(z in s=q.expand(s),delete g[n],s)z in g||(g[z]=s[z],c[z]=l);
else c[n]=l;
for(;
d<e;
d++)if(z=Ba[d].call(j,b,g,j.opts))return z;
var r=j;
f.each(g,function(b,u){
for(var g=(ta[b]||[]).concat(ta["*"]),c=0,x=g.length;
c<x&&!g[c].call(r,b,u);
c++);

});
return f.isFunction(j.opts.start)&&j.opts.start.call(b,
j),f.fx.timer(f.extend(m,{
anim:j,queue:j.opts.queue,elem:b
})),j.progress(j.opts.progress).done(j.opts.done,j.opts.complete).fail(j.opts.fail).always(j.opts.always)
}function R(b,g,c,f,d){
return new R.prototype.init(b,g,c,f,d)
}function Da(b,g){
var c,f={
height:b
},d=0;
for(g=g?1:0;
4>d;
d+=2-g)c=ea[d],f["margin"+c]=f["padding"+c]=b;
return g&&(f.opacity=f.width=b),f
}function Db(b){
return f.isWindow(b)?b:9===b.nodeType?b.defaultView||b.parentWindow:!1
}var Eb,Ea,A=b.document,zc=b.location,Ac=b.navigator,Bc=
b.jQuery,Cc=b.$,Fb=Array.prototype.push,Z=Array.prototype.slice,Gb=Array.prototype.indexOf,Dc=Object.prototype.toString,ab=Object.prototype.hasOwnProperty,bb=String.prototype.trim,f=function(b,g){
return new f.fn.init(b,g,Eb)
},Fa=/[\-+]?(?:\d*\.|)\d+(?:[eE][\-+]?\d+|)/.source,Ec=/\S/,fa=/\s+/,Fc=/^[\s\uFEFF\xA0]+|[\s\uFEFF\xA0]+$/g,Gc=/^(?:[^#<]*(<[\w\W]+>)[^>]*$|#([\w\-]*)$)/,Hb=/^<(\w+)\s*\/?>(?:<\/\1>|)$/,Hc=/^[\],:{

}\s]*$/,Ic=/(?:^|:|,)(?:\s*\[)+/g,Jc=/\\(?:["\\\/bfnrt]|u[\da-fA-F]{
4
})/g,Kc=/"[^"\\\r\n]*"|true|false|null|-?(?:\d\d*\.|)\d+(?:[eE][\-+]?\d+|)/g,
Lc=/^-ms-/,Mc=/-([\da-z])/gi,Nc=function(b,g){
return(g+"").toUpperCase()
},Ga=function(){
A.addEventListener?(A.removeEventListener("DOMContentLoaded",Ga,!1),f.ready()):"complete"===A.readyState&&(A.detachEvent("onreadystatechange",Ga),f.ready())
},Ib={

};
f.fn=f.prototype={
constructor:f,init:function(b,g,x){
var z,d;
if(!b)return this;
if(b.nodeType)return this.context=this[0]=b,this.length=1,this;
if("string"==typeof b){
"<"===b.charAt(0)&&">"===b.charAt(b.length-1)&&3<=b.length?z=[null,b,null]:z=Gc.exec(b);

if(z&&(z[1]||!g)){
if(z[1])return g=g instanceof f?g[0]:g,d=g&&g.nodeType?g.ownerDocument||g:A,b=f.parseHTML(z[1],d,!0),Hb.test(z[1])&&f.isPlainObject(g)&&this.attr.call(b,g,!0),f.merge(this,b);
if((g=A.getElementById(z[2]))&&g.parentNode){
if(g.id!==z[2])return x.find(b);
this.length=1;
this[0]=g
}return this.context=A,this.selector=b,this
}return!g||g.jquery?(g||x).find(b):this.constructor(g).find(b)
}return f.isFunction(b)?x.ready(b):(b.selector!==c&&(this.selector=b.selector,this.context=b.context),f.makeArray(b,
this))
},selector:"",jquery:"1.8.2",length:0,size:function(){
return this.length
},toArray:function(){
return Z.call(this)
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
return this.pushStack(Z.apply(this,arguments),"slice",Z.call(arguments).join(","))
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
var b,g,
x,z,d,e,v=arguments[0]||{

},m=1,j=arguments.length,n=!1;
"boolean"==typeof v&&(n=v,v=arguments[1]||{

},m=2);
"object"!=typeof v&&!f.isFunction(v)&&(v={

});
for(j===m&&(v=this,--m);
m<j;
m++)if(null!=(b=arguments[m]))for(g in b)x=v[g],z=b[g],v!==z&&(n&&z&&(f.isPlainObject(z)||(d=f.isArray(z)))?(d?(d=!1,e=x&&f.isArray(x)?x:[]):e=x&&f.isPlainObject(x)?x:{

},v[g]=f.extend(n,e,z)):z!==c&&(v[g]=z));
return v
};
f.extend({
noConflict:function(u){
return b.$===f&&(b.$=Cc),u&&b.jQuery===f&&(b.jQuery=Bc),f
},isReady:!1,readyWait:1,
holdReady:function(b){
b?f.readyWait++:f.ready(!0)
},ready:function(b){
if(!(!0===b?--f.readyWait:f.isReady)){
if(!A.body)return setTimeout(f.ready,1);
f.isReady=!0;
!0!==b&&0<--f.readyWait||(Ea.resolveWith(A,[f]),f.fn.trigger&&f(A).trigger("ready").off("ready"))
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
var d;
return!b||"string"!=typeof b?null:("boolean"==typeof g&&(c=g,g=0),g=g||A,(d=
Hb.exec(b))?[g.createElement(d[1])]:(d=f.buildFragment([b],g,c?null:[]),f.merge([],(d.cacheable?f.clone(d.fragment):d.fragment).childNodes)))
},parseJSON:function(u){
if(!u||"string"!=typeof u)return null;
u=f.trim(u);
if(b.JSON&&b.JSON.parse)return b.JSON.parse(u);
if(Hc.test(u.replace(Jc,"@").replace(Kc,"]").replace(Ic,"")))return(new Function("return "+u))();
f.error("Invalid JSON: "+u)
},parseXML:function(u){
var g,x;
if(!u||"string"!=typeof u)return null;
try{
b.DOMParser?(x=new DOMParser,g=x.parseFromString(u,
"text/xml")):(g=new ActiveXObject("Microsoft.XMLDOM"),g.async="false",g.loadXML(u))
}catch(d){
g=c
}return(!g||!g.documentElement||g.getElementsByTagName("parsererror").length)&&f.error("Invalid XML: "+u),g
},noop:function(){

},globalEval:function(u){
u&&Ec.test(u)&&(b.execScript||function(u){
b.eval.call(b,u)
})(u)
},camelCase:function(b){
return b.replace(Lc,"ms-").replace(Mc,Nc)
},nodeName:function(b,g){
return b.nodeName&&b.nodeName.toLowerCase()===g.toLowerCase()
},each:function(b,g,x){
var d,aa=0,e=b.length,
v=e===c||f.isFunction(b);
if(x)if(v)for(d in b){
if(!1===g.apply(b[d],x))break
}else for(;
aa<e&&!1!==g.apply(b[aa++],x);
);
else if(v)for(d in b){
if(!1===g.call(b[d],d,b[d]))break
}else for(;
aa<e&&!1!==g.call(b[aa],aa,b[aa++]);
);
return b
},trim:bb&&!bb.call("\ufeff\u00a0")?function(b){
return null==b?"":bb.call(b)
}:function(b){
return null==b?"":(b+"").replace(Fc,"")
},makeArray:function(b,g){
var c,d=g||[];
return null!=b&&(c=f.type(b),null==b.length||"string"===c||"function"===c||"regexp"===c||f.isWindow(b)?
Fb.call(d,b):f.merge(d,b)),d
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
var f,d=[],e=0,v=b.length;
for(c=!!c;
e<v;
e++)f=!!g(b[e],e),c!==f&&d.push(b[e]);
return d
},map:function(b,g,x){
var d,e,B=[],v=0,m=b.length;
if(b instanceof
f||m!==c&&"number"==typeof m&&(0<m&&b[0]&&b[m-1]||0===m||f.isArray(b)))for(;
v<m;
v++)d=g(b[v],v,x),null!=d&&(B[B.length]=d);
else for(e in b)d=g(b[e],e,x),null!=d&&(B[B.length]=d);
return B.concat.apply([],B)
},guid:1,proxy:function(b,g){
var x,d,e;
return"string"==typeof g&&(x=b[g],g=b,b=x),f.isFunction(b)?(d=Z.call(arguments,2),e=function(){
return b.apply(g,d.concat(Z.call(arguments)))
},e.guid=b.guid=b.guid||f.guid++,e):c
},access:function(b,g,x,d,e,B,v){
var m,j=null==x,n=0,l=b.length;
if(x&&"object"==
typeof x){
for(n in x)f.access(b,g,n,x[n],1,B,d);
e=1
}else if(d!==c){
m=v===c&&f.isFunction(d);
j&&(m?(m=g,g=function(b,u,g){
return m.call(f(b),g)
}):(g.call(b,d),g=null));
if(g)for(;
n<l;
n++)g(b[n],x,m?d.call(b[n],n,g(b[n],x)):d,v);
e=1
}return e?b:j?g.call(b):l?g(b[0],x):B
},now:function(){
return(new Date).getTime()
}
});
f.ready.promise=function(u){
if(!Ea)if(Ea=f.Deferred(),"complete"===A.readyState)setTimeout(f.ready,1);
else if(A.addEventListener)A.addEventListener("DOMContentLoaded",Ga,!1),b.addEventListener("load",
f.ready,!1);
else{
A.attachEvent("onreadystatechange",Ga);
b.attachEvent("onload",f.ready);
var g=!1;
try{
g=null==b.frameElement&&A.documentElement
}catch(c){

}g&&g.doScroll&&function aa(){
if(!f.isReady){
try{
g.doScroll("left")
}catch(b){
return setTimeout(aa,50)
}f.ready()
}
}()
}return Ea.promise(u)
};
f.each("Boolean Number String Function Array Date RegExp Object".split(" "),function(b,g){
Ib["[object "+g+"]"]=g.toLowerCase()
});
Eb=f(A);
var Jb={

};
f.Callbacks=function(b){
var g;
if("string"==typeof b){
if(!(g=Jb[b])){
g=
b;
var x=Jb[g]={

};
g=(f.each(g.split(fa),function(b,u){
x[u]=!0
}),x)
}
}else g=f.extend({

},b);
b=g;
var d,e,m,v,j,n,l=[],s=!b.once&&[],q=function(g){
d=b.memory&&g;
e=!0;
n=v||0;
v=0;
j=l.length;
for(m=!0;
l&&n<j;
n++)if(!1===l[n].apply(g[0],g[1])&&b.stopOnFalse){
d=!1;
break
}m=!1;
l&&(s?s.length&&q(s.shift()):d?l=[]:r.disable())
},r={
add:function(){
if(l){
var g=l.length;
(function yc(g){
f.each(g,function(g,c){
var x=f.type(c);
"function"===x&&(!b.unique||!r.has(c))?l.push(c):c&&c.length&&"string"!==x&&yc(c)
})
})(arguments);

m?j=l.length:d&&(v=g,q(d))
}return this
},remove:function(){
return l&&f.each(arguments,function(b,u){
for(var g;
-1<(g=f.inArray(u,l,g));
)l.splice(g,1),m&&(g<=j&&j--,g<=n&&n--)
}),this
},has:function(b){
return-1<f.inArray(b,l)
},empty:function(){
return l=[],this
},disable:function(){
return l=s=d=c,this
},disabled:function(){
return!l
},lock:function(){
return s=c,d||r.disable(),this
},locked:function(){
return!s
},fireWith:function(b,u){
return u=u||[],u=[b,u.slice?u.slice():u],l&&(!e||s)&&(m?s.push(u):q(u)),this
},
fire:function(){
return r.fireWith(this,arguments),this
},fired:function(){
return!!e
}
};
return r
};
f.extend({
Deferred:function(b){
var g=[["resolve","done",f.Callbacks("once memory"),"resolved"],["reject","fail",f.Callbacks("once memory"),"rejected"],["notify","progress",f.Callbacks("memory")]],c="pending",d={
state:function(){
return c
},always:function(){
return e.done(arguments).fail(arguments),this
},then:function(){
var b=arguments;
return f.Deferred(function(u){
f.each(g,function(g,c){
var x=c[0],d=b[g];

e[c[1]](f.isFunction(d)?function(){
var b=d.apply(this,arguments);
b&&f.isFunction(b.promise)?b.promise().done(u.resolve).fail(u.reject).progress(u.notify):u[x+"With"](this===e?u:this,[b])
}:u[x])
});
b=null
}).promise()
},promise:function(b){
return null!=b?f.extend(b,d):d
}
},e={

};
return d.pipe=d.then,f.each(g,function(b,u){
var f=u[2],m=u[3];
d[u[1]]=f.add;
m&&f.add(function(){
c=m
},g[b^1][2].disable,g[2][2].lock);
e[u[0]]=f.fire;
e[u[0]+"With"]=f.fireWith
}),d.promise(e),b&&b.call(e,e),e
},when:function(b){
var g=
0,c=Z.call(arguments),d=c.length,e=1!==d||b&&f.isFunction(b.promise)?d:0,m=1===e?b:f.Deferred(),v=function(b,u,g){
return function(c){
u[b]=this;
g[b]=1<arguments.length?Z.call(arguments):c;
g===j?m.notifyWith(u,g):--e||m.resolveWith(u,g)
}
},j,n,l;
if(1<d){
j=Array(d);
n=Array(d);
for(l=Array(d);
g<d;
g++)c[g]&&f.isFunction(c[g].promise)?c[g].promise().done(v(g,l,c)).fail(m.reject).progress(v(g,n,j)):--e
}return e||m.resolveWith(l,c),m.promise()
}
});
var Oc=f,cb,N,Ha,ga,Ia,Ja,S,ha,Ka,db,ua,Kb,J=A.createElement("div");

J.setAttribute("className","t");
J.innerHTML="  <link/><table></table><a href='/a'>a</a><input type='checkbox'/>";
Ha=J.getElementsByTagName("*");
ga=J.getElementsByTagName("a")[0];
ga.style.cssText="top:1px;
float:left;
opacity:.5";
if(!Ha||!Ha.length)cb={

};
else{
Ia=A.createElement("select");
Ja=Ia.appendChild(A.createElement("option"));
S=J.getElementsByTagName("input")[0];
N={
leadingWhitespace:3===J.firstChild.nodeType,tbody:!J.getElementsByTagName("tbody").length,htmlSerialize:!!J.getElementsByTagName("link").length,
style:/top/.test(ga.getAttribute("style")),hrefNormalized:"/a"===ga.getAttribute("href"),opacity:/^0.5/.test(ga.style.opacity),cssFloat:!!ga.style.cssFloat,checkOn:"on"===S.value,optSelected:Ja.selected,getSetAttribute:"t"!==J.className,enctype:!!A.createElement("form").enctype,html5Clone:"<:nav></:nav>"!==A.createElement("nav").cloneNode(!0).outerHTML,boxModel:"CSS1Compat"===A.compatMode,submitBubbles:!0,changeBubbles:!0,focusinBubbles:!1,deleteExpando:!0,noCloneEvent:!0,inlineBlockNeedsLayout:!1,
shrinkWrapBlocks:!1,reliableMarginRight:!0,boxSizingReliable:!0,pixelPosition:!1
};
S.checked=!0;
N.noCloneChecked=S.cloneNode(!0).checked;
Ia.disabled=!0;
N.optDisabled=!Ja.disabled;
try{
delete J.test
}catch(Qd){
N.deleteExpando=!1
}!J.addEventListener&&J.attachEvent&&J.fireEvent&&(J.attachEvent("onclick",Kb=function(){
N.noCloneEvent=!1
}),J.cloneNode(!0).fireEvent("onclick"),J.detachEvent("onclick",Kb));
S=A.createElement("input");
S.value="t";
S.setAttribute("type","radio");
N.radioValue="t"===S.value;
S.setAttribute("checked",
"checked");
S.setAttribute("name","t");
J.appendChild(S);
ha=A.createDocumentFragment();
ha.appendChild(J.lastChild);
N.checkClone=ha.cloneNode(!0).cloneNode(!0).lastChild.checked;
N.appendChecked=S.checked;
ha.removeChild(S);
ha.appendChild(J);
if(J.attachEvent)for(db in{
submit:!0,change:!0,focusin:!0
})Ka="on"+db,(ua=Ka in J)||(J.setAttribute(Ka,"return;
"),ua="function"==typeof J[Ka]),N[db+"Bubbles"]=ua;
cb=(f(function(){
var u,g,c,f,d=A.getElementsByTagName("body")[0];
d&&(u=A.createElement("div"),u.style.cssText=
"visibility:hidden;
border:0;
width:0;
height:0;
position:static;
top:0;
margin-top:1px",d.insertBefore(u,d.firstChild),g=A.createElement("div"),u.appendChild(g),g.innerHTML="<table><tr><td></td><td>t</td></tr></table>",c=g.getElementsByTagName("td"),c[0].style.cssText="padding:0;
margin:0;
border:0;
display:none",ua=0===c[0].offsetHeight,c[0].style.display="",c[1].style.display="none",N.reliableHiddenOffsets=ua&&0===c[0].offsetHeight,g.innerHTML="",g.style.cssText="box-sizing:border-box;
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
N.boxSizing=4===g.offsetWidth,N.doesNotIncludeMarginInBodyOffset=1!==d.offsetTop,b.getComputedStyle&&(N.pixelPosition="1%"!==(b.getComputedStyle(g,null)||{

}).top,N.boxSizingReliable="4px"===(b.getComputedStyle(g,null)||{
width:"4px"
}).width,f=A.createElement("div"),f.style.cssText=g.style.cssText="padding:0;
margin:0;
border:0;
display:block;
overflow:hidden;
",f.style.marginRight=f.style.width="0",g.style.width="1px",g.appendChild(f),N.reliableMarginRight=!parseFloat((b.getComputedStyle(f,null)||{

}).marginRight)),
"undefined"!=typeof g.style.zoom&&(g.innerHTML="",g.style.cssText="padding:0;
margin:0;
border:0;
display:block;
overflow:hidden;
width:1px;
padding:1px;
display:inline;
zoom:1",N.inlineBlockNeedsLayout=3===g.offsetWidth,g.style.display="block",g.style.overflow="visible",g.innerHTML="<div></div>",g.firstChild.style.width="5px",N.shrinkWrapBlocks=3!==g.offsetWidth,u.style.zoom=1),d.removeChild(u))
}),ha.removeChild(J),Ha=ga=Ia=Ja=S=ha=J=null,N)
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
var e,m,v=f.expando,j="string"==typeof g,n=b.nodeType,l=n?f.cache:b,s=n?b[v]:b[v]&&v;
if(s&&l[s]&&(d||l[s].data)||!(j&&x===c)){
s||(n?b[v]=s=f.deletedIds.pop()||f.guid++:s=v);
l[s]||(l[s]={

},
n||(l[s].toJSON=f.noop));
if("object"==typeof g||"function"==typeof g)d?l[s]=f.extend(l[s],g):l[s].data=f.extend(l[s].data,g);
return e=l[s],d||(e.data||(e.data={

}),e=e.data),x!==c&&(e[f.camelCase(g)]=x),j?(m=e[g],null==m&&(m=e[f.camelCase(g)])):m=e,m
}
}
},removeData:function(b,g,c){
if(f.acceptData(b)){
var d,m,B,v=b.nodeType,j=v?f.cache:b,n=v?b[f.expando]:f.expando;
if(j[n]){
if(g&&(d=c?j[n]:j[n].data)){
f.isArray(g)||(g in d?g=[g]:(g=f.camelCase(g),g in d?g=[g]:g=g.split(" ")));
m=0;
for(B=g.length;
m<B;
m++)delete d[g[m]];

if(!(c?e:f.isEmptyObject)(d))return
}if(c||!(delete j[n].data,!e(j[n])))v?f.cleanData([b],!0):f.support.deleteExpando||j!=j.window?delete j[n]:j[n]=null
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
var x,z,e,m,v,j=this[0],n=0,l=null;
if(b===c){
if(this.length&&(l=f.data(j),1===j.nodeType&&!f._data(j,"parsedAttrs"))){
e=j.attributes;
for(v=e.length;
n<
v;
n++)m=e[n].name,m.indexOf("data-")||(m=f.camelCase(m.substring(5)),d(j,m,l[m]));
f._data(j,"parsedAttrs",!0)
}return l
}return"object"==typeof b?this.each(function(){
f.data(this,b)
}):(x=b.split(".",2),x[1]=x[1]?"."+x[1]:"",z=x[1]+"!",f.access(this,function(g){
if(g===c)return l=this.triggerHandler("getData"+z,[x[0]]),l===c&&j&&(l=f.data(j,b),l=d(j,b,l)),l===c&&x[1]?this.data(x[0]):l;
x[1]=g;
this.each(function(){
var c=f(this);
c.triggerHandler("setData"+z,x);
f.data(this,b,g);
c.triggerHandler("changeData"+
z,x)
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
var c=f.queue(b,g),d=c.length,e=c.shift(),m=f._queueHooks(b,g),v=function(){
f.dequeue(b,g)
};
"inprogress"===e&&(e=c.shift(),d--);
e&&("fx"===g&&c.unshift("inprogress"),delete m.stop,e.call(b,v,m));

!d&&m&&m.empty.fire()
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
var x,d=1,e=f.Deferred(),m=this,v=this.length,j=function(){
--d||e.resolveWith(m,[m])
};
"string"!=typeof b&&(g=b,b=c);
for(b=b||"fx";
v--;
)(x=f._data(m[v],b+"queueHooks"))&&x.empty&&(d++,x.empty.add(j));
return j(),e.promise(g)
}
});
var ba,Lb,Mb,Nb=/[\t\r\n]/g,Pc=/\r/g,Qc=/^(?:button|input)$/i,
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
var g,c,d,e,m,v,j;
if(f.isFunction(b))return this.each(function(g){
f(this).addClass(b.call(this,g,this.className))
});
if(b&&"string"==typeof b){
g=b.split(fa);
c=0;
for(d=this.length;
c<d;
c++)if(e=this[c],1===e.nodeType)if(!e.className&&1===g.length)e.className=b;
else{
m=" "+e.className+" ";
v=0;
for(j=g.length;
v<j;
v++)0>m.indexOf(" "+g[v]+" ")&&(m+=g[v]+" ");
e.className=f.trim(m)
}
}return this
},removeClass:function(b){
var g,
d,z,e,m,v,j;
if(f.isFunction(b))return this.each(function(g){
f(this).removeClass(b.call(this,g,this.className))
});
if(b&&"string"==typeof b||b===c){
g=(b||"").split(fa);
v=0;
for(j=this.length;
v<j;
v++)if(z=this[v],1===z.nodeType&&z.className){
d=(" "+z.className+" ").replace(Nb," ");
e=0;
for(m=g.length;
e<m;
e++)for(;
0<=d.indexOf(" "+g[e]+" ");
)d=d.replace(" "+g[e]+" "," ");
z.className=b?f.trim(d):""
}
}return this
},toggleClass:function(b,g){
var c=typeof b,d="boolean"==typeof g;
return f.isFunction(b)?this.each(function(c){
f(this).toggleClass(b.call(this,
c,this.className,g),g)
}):this.each(function(){
if("string"===c)for(var e,m=0,v=f(this),j=g,n=b.split(fa);
e=n[m++];
)j=d?j:!v.hasClass(e),v[j?"addClass":"removeClass"](e);
else if("undefined"===c||"boolean"===c)this.className&&f._data(this,"__className__",this.className),this.className=this.className||!1===b?"":f._data(this,"__className__")||""
})
},hasClass:function(b){
b=" "+b+" ";
for(var g=0,c=this.length;
g<c;
g++)if(1===this[g].nodeType&&0<=(" "+this[g].className+" ").replace(Nb," ").indexOf(b))return!0;

return!1
},val:function(b){
var g,d,z,e=this[0];
if(arguments.length)return z=f.isFunction(b),this.each(function(d){
var x,e=f(this);
if(1===this.nodeType&&(z?x=b.call(this,d,e.val()):x=b,null==x?x="":"number"==typeof x?x+="":f.isArray(x)&&(x=f.map(x,function(b){
return null==b?"":b+""
})),g=f.valHooks[this.type]||f.valHooks[this.nodeName.toLowerCase()],!g||!("set"in g)||g.set(this,x,"value")===c))this.value=x
});
if(e)return g=f.valHooks[e.type]||f.valHooks[e.nodeName.toLowerCase()],g&&"get"in g&&(d=g.get(e,
"value"))!==c?d:(d=e.value,"string"==typeof d?d.replace(Pc,""):null==d?"":d)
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
var g,c,d=b.selectedIndex,e=[],m=b.options,v="select-one"===b.type;
if(0>d)return null;
b=v?d:0;
for(c=v?d+1:m.length;
b<c;
b++)if(g=m[b],g.selected&&(f.support.optDisabled?!g.disabled:null===g.getAttribute("disabled"))&&(!g.parentNode.disabled||!f.nodeName(g.parentNode,"optgroup"))){
g=f(g).val();

if(v)return g;
e.push(g)
}return v&&!e.length&&m.length?f(m[d]).val():e
},set:function(b,g){
var c=f.makeArray(g);
return f(b).find("option").each(function(){
this.selected=0<=f.inArray(f(this).val(),c)
}),c.length||(b.selectedIndex=-1),c
}
}
},attrFn:{

},attr:function(b,g,d,z){
var e,m,v=b.nodeType;
if(b&&!(3===v||8===v||2===v)){
if(z&&f.isFunction(f.fn[g]))return f(b)[g](d);
if("undefined"==typeof b.getAttribute)return f.prop(b,g,d);
(z=1!==v||!f.isXMLDoc(b))&&(g=g.toLowerCase(),m=f.attrHooks[g]||(Ob.test(g)?Lb:
ba));
if(d!==c){
if(null===d){
f.removeAttr(b,g);
return
}return m&&"set"in m&&z&&(e=m.set(b,d,g))!==c?e:(b.setAttribute(g,d+""),d)
}return m&&"get"in m&&z&&null!==(e=m.get(b,g))?e:(e=b.getAttribute(g),null===e?c:e)
}
},removeAttr:function(b,g){
var c,d,e,m,v=0;
if(g&&1===b.nodeType)for(d=g.split(fa);
v<d.length;
v++)(e=d[v])&&(c=f.propFix[e]||e,m=Ob.test(e),m||f.attr(b,e,""),b.removeAttribute(Pb?e:c),m&&c in b&&(b[c]=!1))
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
return ba&&f.nodeName(b,"button")?ba.get(b,g):g in b?b.value:null
},set:function(b,g,c){
if(ba&&f.nodeName(b,"button"))return ba.set(b,g,c);
b.value=g
}
}
},propFix:{
tabindex:"tabIndex",readonly:"readOnly","for":"htmlFor","class":"className",maxlength:"maxLength",cellspacing:"cellSpacing",cellpadding:"cellPadding",rowspan:"rowSpan",colspan:"colSpan",
usemap:"useMap",frameborder:"frameBorder",contenteditable:"contentEditable"
},prop:function(b,g,d){
var e,m,j,v=b.nodeType;
if(b&&!(3===v||8===v||2===v))return j=1!==v||!f.isXMLDoc(b),j&&(g=f.propFix[g]||g,m=f.propHooks[g]),d!==c?m&&"set"in m&&(e=m.set(b,d,g))!==c?e:b[g]=d:m&&"get"in m&&null!==(e=m.get(b,g))?e:b[g]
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
var d,e=f.prop(b,g);
return!0===e||"boolean"!=typeof e&&(d=b.getAttributeNode(g))&&!1!==d.nodeValue?g.toLowerCase():c
},set:function(b,g,c){
var d;
return!1===g?f.removeAttr(b,c):(d=f.propFix[c]||c,d in b&&(b[d]=!0),b.setAttribute(c,c.toLowerCase())),c
}
};
Pb||(Mb={
name:!0,id:!0,coords:!0
},ba=f.valHooks.button={
get:function(b,g){
var d;
return d=b.getAttributeNode(g),d&&(Mb[g]?""!==d.value:d.specified)?d.value:c
},set:function(b,g,c){
var d=b.getAttributeNode(c);
return d||(d=A.createAttribute(c),b.setAttributeNode(d)),
d.value=g+""
}
},f.each(["width","height"],function(b,g){
f.attrHooks[g]=f.extend(f.attrHooks[g],{
set:function(b,u){
if(""===u)return b.setAttribute(g,"auto"),u
}
})
}),f.attrHooks.contenteditable={
get:ba.get,set:function(b,g,c){
""===g&&(g="false");
ba.set(b,g,c)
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
add:function(b,g,d,e,m){
var j,v,n,l,s,q,Ca,r,t;
if(!(3===b.nodeType||8===b.nodeType||!g||!d||!(j=f._data(b)))){
d.handler&&(Ca=d,d=Ca.handler,m=Ca.selector);

d.guid||(d.guid=f.guid++);
(n=j.events)||(j.events=n={

});
(v=j.handle)||(j.handle=v=function(b){
return"undefined"!=typeof f&&(!b||f.event.triggered!==b.type)?f.event.dispatch.apply(v.elem,arguments):c
},v.elem=b);
g=f.trim(Sb(g)).split(" ");
for(j=0;
j<g.length;
j++){
l=Qb.exec(g[j])||[];
s=l[1];
q=(l[2]||"").split(".").sort();
t=f.event.special[s]||{

};
s=(m?t.delegateType:t.bindType)||s;
t=f.event.special[s]||{

};
l=f.extend({
type:s,origType:l[1],data:e,handler:d,guid:d.guid,selector:m,needsContext:m&&f.expr.match.needsContext.test(m),
namespace:q.join(".")
},Ca);
r=n[s];
if(!r&&(r=n[s]=[],r.delegateCount=0,!t.setup||!1===t.setup.call(b,e,q,v)))b.addEventListener?b.addEventListener(s,v,!1):b.attachEvent&&b.attachEvent("on"+s,v);
t.add&&(t.add.call(b,l),l.handler.guid||(l.handler.guid=d.guid));
m?r.splice(r.delegateCount++,0,l):r.push(l);
f.event.global[s]=!0
}b=null
}
},global:{

},remove:function(b,g,c,d,e){
var m,v,j,n,l,s,q,r,t,p,C=f.hasData(b)&&f._data(b);
if(C&&(q=C.events)){
g=f.trim(Sb(g||"")).split(" ");
for(m=0;
m<g.length;
m++)if(v=Qb.exec(g[m])||
[],j=n=v[1],v=v[2],j){
r=f.event.special[j]||{

};
j=(d?r.delegateType:r.bindType)||j;
t=q[j]||[];
l=t.length;
v=v?RegExp("(^|\\.)"+v.split(".").sort().join("\\.(?:.*\\.|)")+"(\\.|$)"):null;
for(s=0;
s<t.length;
s++)p=t[s],(e||n===p.origType)&&(!c||c.guid===p.guid)&&(!v||v.test(p.namespace))&&(!d||d===p.selector||"**"===d&&p.selector)&&(t.splice(s--,1),p.selector&&t.delegateCount--,r.remove&&r.remove.call(b,p));
0===t.length&&l!==t.length&&((!r.teardown||!1===r.teardown.call(b,v,C.handle))&&f.removeEvent(b,
j,C.handle),delete q[j])
}else for(j in q)f.event.remove(b,j+g[m],c,d,!0);
f.isEmptyObject(q)&&(delete C.handle,f.removeData(b,"events",!0))
}
},customEvent:{
getData:!0,setData:!0,changeData:!0
},trigger:function(u,g,d,e){
if(!d||3!==d.nodeType&&8!==d.nodeType){
var m,j,v,n,l,s,q,r=u.type||u;
n=[];
if(!Rb.test(r+f.event.triggered)&&(0<=r.indexOf("!")&&(r=r.slice(0,-1),m=!0),0<=r.indexOf(".")&&(n=r.split("."),r=n.shift(),n.sort()),d&&!f.event.customEvent[r]||f.event.global[r]))if(u="object"==typeof u?u[f.expando]?
u:new f.Event(r,u):new f.Event(r),u.type=r,u.isTrigger=!0,u.exclusive=m,u.namespace=n.join("."),u.namespace_re=u.namespace?RegExp("(^|\\.)"+n.join("\\.(?:.*\\.|)")+"(\\.|$)"):null,n=0>r.indexOf(":")?"on"+r:"",d){
if(u.result=c,u.target||(u.target=d),g=null!=g?f.makeArray(g):[],g.unshift(u),l=f.event.special[r]||{

},!(l.trigger&&!1===l.trigger.apply(d,g))){
q=[[d,l.bindType||r]];
if(!e&&!l.noBubble&&!f.isWindow(d)){
j=l.delegateType||r;
m=Rb.test(j+r)?d:d.parentNode;
for(v=d;
m;
m=m.parentNode)q.push([m,j]),
v=m;
v===(d.ownerDocument||A)&&q.push([v.defaultView||v.parentWindow||b,j])
}for(j=0;
j<q.length&&!u.isPropagationStopped();
j++)m=q[j][0],u.type=q[j][1],(s=(f._data(m,"events")||{

})[u.type]&&f._data(m,"handle"))&&s.apply(m,g),(s=n&&m[n])&&f.acceptData(m)&&s.apply&&!1===s.apply(m,g)&&u.preventDefault();
return u.type=r,!e&&!u.isDefaultPrevented()&&(!l._default||!1===l._default.apply(d.ownerDocument,g))&&("click"!==r||!f.nodeName(d,"a"))&&f.acceptData(d)&&n&&d[r]&&("focus"!==r&&"blur"!==r||0!==u.target.offsetWidth)&&
!f.isWindow(d)&&(v=d[n],v&&(d[n]=null),f.event.triggered=r,d[r](),f.event.triggered=c,v&&(d[n]=v)),u.result
}
}else for(j in d=f.cache,d)d[j].events&&d[j].events[r]&&f.event.trigger(u,g,d[j].handle.elem,!0)
}
},dispatch:function(u){
u=f.event.fix(u||b.event);
var g,d,e,m,j,v,n=(f._data(this,"events")||{

})[u.type]||[],l=n.delegateCount,s=Z.call(arguments),q=!u.exclusive&&!u.namespace,r=f.event.special[u.type]||{

},t=[];
s[0]=u;
u.delegateTarget=this;
if(!(r.preDispatch&&!1===r.preDispatch.call(this,u))){
if(l&&
(!u.button||"click"!==u.type))for(d=u.target;
d!=this;
d=d.parentNode||this)if(!0!==d.disabled||"click"!==u.type){
m={

};
j=[];
for(g=0;
g<l;
g++)e=n[g],v=e.selector,m[v]===c&&(m[v]=e.needsContext?0<=f(v,this).index(d):f.find(v,this,null,[d]).length),m[v]&&j.push(e);
j.length&&t.push({
elem:d,matches:j
})
}n.length>l&&t.push({
elem:this,matches:n.slice(l)
});
for(g=0;
g<t.length&&!u.isPropagationStopped();
g++){
m=t[g];
u.currentTarget=m.elem;
for(d=0;
d<m.matches.length&&!u.isImmediatePropagationStopped();
d++)if(e=m.matches[d],
q||!u.namespace&&!e.namespace||u.namespace_re&&u.namespace_re.test(e.namespace))u.data=e.data,u.handleObj=e,e=((f.event.special[e.origType]||{

}).handle||e.handler).apply(m.elem,s),e!==c&&(u.result=e,!1===e&&(u.preventDefault(),u.stopPropagation()))
}return r.postDispatch&&r.postDispatch.call(this,u),u.result
}
},props:"attrChange attrName relatedNode srcElement altKey bubbles cancelable ctrlKey currentTarget eventPhase metaKey relatedTarget shiftKey target timeStamp view which".split(" "),fixHooks:{

},
keyHooks:{
props:["char","charCode","key","keyCode"],filter:function(b,g){
return null==b.which&&(b.which=null!=g.charCode?g.charCode:g.keyCode),b
}
},mouseHooks:{
props:"button buttons clientX clientY fromElement offsetX offsetY pageX pageY screenX screenY toElement".split(" "),filter:function(b,g){
var d,f,e,m=g.button,v=g.fromElement;
return null==b.pageX&&null!=g.clientX&&(d=b.target.ownerDocument||A,f=d.documentElement,e=d.body,b.pageX=g.clientX+(f&&f.scrollLeft||e&&e.scrollLeft||0)-(f&&f.clientLeft||
e&&e.clientLeft||0),b.pageY=g.clientY+(f&&f.scrollTop||e&&e.scrollTop||0)-(f&&f.clientTop||e&&e.clientTop||0)),!b.relatedTarget&&v&&(b.relatedTarget=v===b.target?g.toElement:v),!b.which&&m!==c&&(b.which=m&1?1:m&2?3:m&4?2:0),b
}
},fix:function(b){
if(b[f.expando])return b;
var g,c,d=b,e=f.event.fixHooks[b.type]||{

},m=e.props?this.props.concat(e.props):this.props;
b=f.Event(d);
for(g=m.length;
g;
)c=m[--g],b[c]=d[c];
return b.target||(b.target=d.srcElement||A),3===b.target.nodeType&&(b.target=b.target.parentNode),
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
f.removeEvent=A.removeEventListener?function(b,g,c){
b.removeEventListener&&b.removeEventListener(g,c,!1)
}:function(b,g,c){
g="on"+g;
b.detachEvent&&("undefined"==typeof b[g]&&(b[g]=null),b.detachEvent(g,c))
};
f.Event=function(b,g){
if(this instanceof f.Event)b&&b.type?(this.originalEvent=b,this.type=b.type,this.isDefaultPrevented=b.defaultPrevented||!1===b.returnValue||b.getPreventDefault&&b.getPreventDefault()?l:j):this.type=b,g&&f.extend(this,g),this.timeStamp=b&&b.timeStamp||f.now(),
this[f.expando]=!0;
else return new f.Event(b,g)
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
},isDefaultPrevented:j,isPropagationStopped:j,isImmediatePropagationStopped:j
};

f.each({
mouseenter:"mouseover",mouseleave:"mouseout"
},function(b,g){
f.event.special[b]={
delegateType:g,bindType:g,handle:function(b){
var c,u=b.relatedTarget,d=b.handleObj;
if(!u||u!==this&&!f.contains(this,u))b.type=d.origType,c=d.handler.apply(this,arguments),b.type=g;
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
0===c++&&A.addEventListener(b,d,!0)
},teardown:function(){
0===--c&&A.removeEventListener(b,d,!0)
}
}
});
f.fn.extend({
on:function(b,g,d,e,m){
var n,v;
if("object"==typeof b){
"string"!=typeof g&&(d=d||g,g=c);
for(v in b)this.on(v,g,d,b[v],m);
return this
}null==d&&null==e?(e=g,d=g=c):null==e&&("string"==typeof g?(e=d,d=c):(e=d,d=g,g=c));
if(!1===e)e=j;
else if(!e)return this;
return 1===m&&(n=e,e=function(b){
return f().off(b),n.apply(this,arguments)
},e.guid=n.guid||(n.guid=f.guid++)),this.each(function(){
f.event.add(this,
b,e,d,g)
})
},one:function(b,g,c,d){
return this.on(b,g,c,d,1)
},off:function(b,g,d){
var e,m;
if(b&&b.preventDefault&&b.handleObj)return e=b.handleObj,f(b.delegateTarget).off(e.namespace?e.origType+"."+e.namespace:e.origType,e.selector,e.handler),this;
if("object"==typeof b){
for(m in b)this.off(m,g,b[m]);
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
var e=(f._data(this,"lastToggle"+b.guid)||0)%d;
return f._data(this,"lastToggle"+b.guid,e+1),c.preventDefault(),g[e].apply(this,arguments)||!1
};
for(e.guid=c;
d<g.length;
)g[d++].guid=c;
return this.click(e)
},hover:function(b,g){
return this.mouseenter(b).mouseleave(g||b)
}
});
f.each("blur focus focusin focusout load resize scroll unload click dblclick mousedown mouseup mousemove mouseover mouseout mouseenter mouseleave change select submit keydown keypress keyup error contextmenu".split(" "),
function(b,g){
f.fn[g]=function(b,c){
return null==c&&(c=b,b=null),0<arguments.length?this.on(g,null,b,c):this.trigger(g)
};
Uc.test(g)&&(f.event.fixHooks[g]=f.event.keyHooks);
Vc.test(g)&&(f.event.fixHooks[g]=f.event.mouseHooks)
});
var Wc=b,D=function(b,g,c,d){
c=c||[];
g=g||W;
var f,e,m,j,n=g.nodeType;
if(!b||"string"!=typeof b)return c;
if(1!==n&&9!==n)return[];
m=La(g);
if(!m&&!d&&(f=Xc.exec(b)))if(j=f[1])if(9===n){
e=g.getElementById(j);
if(!e||!e.parentNode)return c;
if(e.id===j)return c.push(e),c
}else{
if(g.ownerDocument&&
(e=g.ownerDocument.getElementById(j))&&Tb(g,e)&&e.id===j)return c.push(e),c
}else{
if(f[2])return oa.apply(c,pa.call(g.getElementsByTagName(b),0)),c;
if((j=f[3])&&Ub&&g.getElementsByClassName)return oa.apply(c,pa.call(g.getElementsByClassName(j),0)),c
}return fb(b.replace(Ma,"$1"),g,c,d,m)
},va=function(b){
return function(g){
return"input"===g.nodeName.toLowerCase()&&g.type===b
}
},Vb=function(b){
return function(g){
var c=g.nodeName.toLowerCase();
return("input"===c||"button"===c)&&g.type===b
}
},ia=function(b){
return X(function(g){
return g=
+g,X(function(c,d){
for(var f,e=b([],c.length,g),m=e.length;
m--;
)c[f=e[m]]&&(c[f]=!(d[f]=c[f]))
})
})
},Na=function(b,g,c){
if(b===g)return c;
for(b=b.nextSibling;
b;
){
if(b===g)return-1;
b=b.nextSibling
}return 1
},Pa=function(b,g){
var c,d,f,e,m,j,n;
if(m=Wb[G][b])return g?0:m.slice(0);
m=b;
j=[];
for(n=K.preFilter;
m;
){
if(!c||(d=Yc.exec(m)))d&&(m=m.slice(d[0].length)),j.push(f=[]);
c=!1;
if(d=Zc.exec(m))f.push(c=new Xb(d.shift())),m=m.slice(c.length),c.type=d[0].replace(Ma," ");
for(e in K.filter)(d=Oa[e].exec(m))&&
(!n[e]||(d=n[e](d,W,!0)))&&(f.push(c=new Xb(d.shift())),m=m.slice(c.length),c.type=e,c.matches=d);
if(!c)break
}return g?m.length:m?D.error(b):Wb(b,j).slice(0)
},hb=function(b,g,c){
var d=g.dir,f=c&&"parentNode"===g.dir,e=$c++;
return g.first?function(g,c,e){
for(;
g=g[d];
)if(f||1===g.nodeType)return b(g,c,e)
}:function(g,c,m){
if(m)for(;
g=g[d];
){
if((f||1===g.nodeType)&&b(g,c,m))return g
}else for(var x,j=wa+" "+e+" ",n=j+gb;
g=g[d];
)if(f||1===g.nodeType){
if((x=g[G])===n)return g.sizset;
if("string"==typeof x&&
0===x.indexOf(j)){
if(g.sizset)return g
}else{
g[G]=n;
if(b(g,c,m))return g.sizset=!0,g;
g.sizset=!1
}
}
}
},ib=function(b){
return 1<b.length?function(g,c,d){
for(var f=b.length;
f--;
)if(!b[f](g,c,d))return!1;
return!0
}:b[0]
},Qa=function(b,g,c,d,f){
for(var e,m=[],j=0,n=b.length,l=null!=g;
j<n;
j++)if(e=b[j])if(!c||c(e,d,f))m.push(e),l&&g.push(j);
return m
},jb=function(b,g,c,d,f,e){
return d&&!d[G]&&(d=jb(d)),f&&!f[G]&&(f=jb(f,e)),X(function(e,m,j,n){
if(!e||!f){
var l,s,B=[],q=[],r=m.length;
if(!(s=e)){
s=g||"*";
var t=
j.nodeType?[j]:j,p=[];
l=0;
for(var C=t.length;
l<C;
l++)D(s,t[l],p,e);
s=p
}t=b&&(e||!g)?Qa(s,B,b,j,n):s;
p=c?f||(e?b:r||d)?[]:m:t;
c&&c(t,p,j,n);
if(d){
s=Qa(p,q);
d(s,[],j,n);
for(j=s.length;
j--;
)if(l=s[j])p[q[j]]=!(t[q[j]]=l)
}if(e)for(j=b&&p.length;
j--;
){
if(l=p[j])e[B[j]]=!(m[B[j]]=l)
}else p=Qa(p===m?p.splice(r,p.length):p),f?f(null,m,p,n):oa.apply(m,p)
}
})
},kb=function(b){
var g,c,d,f=b.length,e=K.relative[b[0].type];
c=e||K.relative[" "];
for(var m=e?1:0,j=hb(function(b){
return b===g
},c,!0),n=hb(function(b){
return-1<
Yb.call(g,b)
},c,!0),l=[function(b,c,d){
return!e&&(d||c!==Ra)||((g=c).nodeType?j(b,c,d):n(b,c,d))
}];
m<f;
m++)if(c=K.relative[b[m].type])l=[hb(ib(l),c)];
else{
c=K.filter[b[m].type].apply(null,b[m].matches);
if(c[G]){
for(d=++m;
d<f&&!K.relative[b[d].type];
d++);
return jb(1<m&&ib(l),1<m&&b.slice(0,m-1).join("").replace(Ma,"$1"),c,m<d&&kb(b.slice(m,d)),d<f&&kb(b=b.slice(d)),d<f&&b.join(""))
}l.push(c)
}return ib(l)
},fb=function(b,c,d,f,e){
var m,j,n,l,s=Pa(b);
if(!f&&1===s.length){
j=s[0]=s[0].slice(0);
if(2<j.length&&
"ID"===(n=j[0]).type&&9===c.nodeType&&!e&&K.relative[j[1].type]){
c=K.find.ID(n.matches[0].replace(ja,""),c,e)[0];
if(!c)return d;
b=b.slice(j.shift().length)
}for(m=Oa.POS.test(b)?-1:j.length-1;
0<=m;
m--){
n=j[m];
if(K.relative[l=n.type])break;
if(l=K.find[l])if(f=l(n.matches[0].replace(ja,""),lb.test(j[0].type)&&c.parentNode||c,e)){
j.splice(m,1);
b=f.length&&j.join("");
if(!b)return oa.apply(d,pa.call(f,0)),d;
break
}
}
}return mb(b,s)(f,c,e,d,lb.test(b)),d
},Zb=function(){

},gb,nb,K,Sa,La,Tb,mb,ob,xa,Ra,$b=!0,
G=("sizcache"+Math.random()).replace(".",""),Xb=String,W=Wc.document,V=W.documentElement,wa=0,$c=0,ad=[].pop,oa=[].push,pa=[].slice,Yb=[].indexOf||function(b){
for(var c=0,d=this.length;
c<d;
c++)if(this[c]===b)return c;
return-1
},X=function(b,c){
return b[G]=null==c||c,b
},pb=function(){
var b={

},c=[];
return X(function(d,f){
return c.push(d)>K.cacheLength&&delete b[c.shift()],b[d]=f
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
b.id=G+0;
b.innerHTML="<a name='"+G+"'></a><div name='"+G+"'></div>";
V.insertBefore(b,V.firstChild);
var c=W.getElementsByName&&
W.getElementsByName(G).length===2+W.getElementsByName(G+0).length;
return nb=!W.getElementById(G),V.removeChild(b),c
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
}D.matches=function(b,c){
return D(b,null,null,c)
};
D.matchesSelector=function(b,c){
return 0<D(c,null,null,[b]).length
};
Sa=D.getText=function(b){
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
La=D.isXML=function(b){
return(b=b&&(b.ownerDocument||b).documentElement)?"HTML"!==b.nodeName:!1
};
Tb=D.contains=V.contains?function(b,c){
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
D.attr=function(b,c){
var d,f=La(b);
return f||(c=c.toLowerCase()),(d=K.attrHandle[c])?d(b):f||gd?b.getAttribute(c):(d=b.getAttributeNode(c),d?"boolean"==typeof b[c]?b[c]?c:null:d.specified?d.value:null:null)
};
K=D.selectors={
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
for(var f,e=[],m=0;
f=d[m];
m++)1===f.nodeType&&e.push(f);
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
return b[1]=b[1].toLowerCase(),"nth"===b[1]?(b[2]||D.error(b[0]),b[3]=+(b[3]?b[4]+(b[5]||1):
2*("even"===b[2]||"odd"===b[2])),b[4]=+(b[6]+b[7]||"odd"===b[2])):b[2]&&D.error(b[0]),b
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
var c=ac[G][b];
return c||(c=ac(b,RegExp("(^|[\\x20\\t\\r\\n\\f])"+b+"([\\x20\\t\\r\\n\\f]|$)"))),function(b){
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
var d,f=K.pseudos[b]||K.setFilters[b.toLowerCase()]||D.error("unsupported pseudo: "+b);
return f[G]?f(c):1<f.length?(d=[b,b,"",c],K.setFilters.hasOwnProperty(b.toLowerCase())?X(function(b,d){
for(var u,e=f(b,c),m=e.length;
m--;
)u=Yb.call(b,e[m]),b[u]=!(d[u]=e[m])
}):function(b){
return f(b,0,d)
}):f
}
},pseudos:{
not:X(function(b){
var c=[],d=[],f=mb(b.replace(Ma,"$1"));

return f[G]?X(function(b,c,g,d){
d=f(b,null,d,[]);
for(var u=b.length;
u--;
)if(g=d[u])b[u]=!(c[u]=g)
}):function(b,u,e){
return c[0]=b,f(c,null,e,d),!d.pop()
}
}),has:X(function(b){
return function(c){
return 0<D(b,c).length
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
return!K.pseudos.empty(b)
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
var d,f,e=[],m=[];
d=b.parentNode;
f=c.parentNode;
var j=d;
if(d===f)return Na(b,c);
if(!d)return-1;
if(!f)return 1;
for(;
j;
)e.unshift(j),j=j.parentNode;
for(j=f;
j;
)m.unshift(j),j=j.parentNode;
d=e.length;
f=m.length;
for(j=0;
j<d&&j<f;
j++)if(e[j]!==m[j])return Na(e[j],m[j]);
return j===d?Na(b,m[j],-1):Na(e[j],c,1)
};
[0,0].sort(ob);
$b=!xa;
D.uniqueSort=function(b){
var c,d=1;
xa=$b;
b.sort(ob);
if(xa)for(;
c=b[d];
d++)c===b[d-1]&&b.splice(d--,1);

return b
};
D.error=function(b){
throw Error("Syntax error, unrecognized expression: "+b);

};
mb=D.compile=function(b,c){
var d,f=[],e=[],m=bc[G][b];
if(!m){
c||(c=Pa(b));
for(d=c.length;
d--;
)m=kb(c[d]),m[G]?f.push(m):e.push(m);
var j=0<f.length,n=0<e.length,l=function(b,c,d,g,u){
var m,x,s=[],q=0,r="0",B=b&&[],t=null!=u,p=Ra,C=b||n&&K.find.TAG("*",u&&c.parentNode||c),y=wa+=null==p?1:Math.E;
for(t&&(Ra=c!==W&&c,gb=l.el);
null!=(u=C[r]);
r++){
if(n&&u){
for(m=0;
x=e[m];
m++)if(x(u,c,d)){
g.push(u);
break
}t&&(wa=y,gb=
++l.el)
}j&&((u=!x&&u)&&q--,b&&B.push(u))
}q+=r;
if(j&&r!==q){
for(m=0;
x=f[m];
m++)x(B,s,c,d);
if(b){
if(0<q)for(;
r--;
)!B[r]&&!s[r]&&(s[r]=ad.call(g));
s=Qa(s)
}oa.apply(g,s);
t&&!b&&0<s.length&&1<q+f.length&&D.uniqueSort(g)
}return t&&(wa=y,Ra=p),B
};
d=(l.el=0,j?X(l):l);
m=bc(b,d)
}return m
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
var m,j,n=!0,l=G;
j=c;
m=9===c.nodeType&&b;
if(1===c.nodeType&&"object"!==c.nodeName.toLowerCase()){
m=Pa(b);
(n=c.getAttribute("id"))?l=n.replace(jd,"\\$&"):c.setAttribute("id",l);
l="[id='"+l+"'] ";
for(j=m.length;
j--;
)m[j]=l+m[j].join("");
j=lb.test(b)&&c.parentNode||c;
m=m.join(",")
}if(m)try{
return oa.apply(d,pa.call(j.querySelectorAll(m),0)),d
}catch(s){

}finally{
n||c.removeAttribute("id")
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
}),Ta=RegExp(Ta.join("|")),D.matchesSelector=function(b,c){
c=c.replace(kd,"='$1']");
if(!La(b)&&!Ta.test(c)&&(!Y||!Y.test(c)))try{
var d=Ua.call(b,c);
if(d||dc||b.document&&11!==b.document.nodeType)return d
}catch(f){

}return 0<D(c,null,null,[b]).length
})
}K.pseudos.nth=K.pseudos.eq;
K.filters=Zb.prototype=K.pseudos;
K.setFilters=new Zb;
D.attr=f.attr;
f.find=D;
f.expr=D.selectors;
f.expr[":"]=f.expr.pseudos;
f.unique=
D.uniqueSort;
f.text=D.getText;
f.isXMLDoc=D.isXML;
f.contains=D.contains;
var ld=/Until$/,md=/^(?:parents|prev(?:Until|All))/,vc=/^.[^:#\[\.,]*$/,ec=f.expr.match.needsContext,nd={
children:!0,contents:!0,next:!0,prev:!0
};
f.fn.extend({
find:function(b){
var c,d,e,m,j,n,l=this;
if("string"!=typeof b)return f(b).filter(function(){
c=0;
for(d=l.length;
c<d;
c++)if(f.contains(l[c],this))return!0
});
n=this.pushStack("","find",b);
c=0;
for(d=this.length;
c<d;
c++)if(e=n.length,f.find(b,this[c],n),0<c)for(m=e;
m<n.length;
m++)for(j=
0;
j<e;
j++)if(n[j]===n[m]){
n.splice(m--,1);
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
return this.pushStack(q(this,b,!1),"not",b)
},filter:function(b){
return this.pushStack(q(this,b,!0),"filter",b)
},is:function(b){
return!!b&&("string"==typeof b?ec.test(b)?0<=f(b,this.context).index(this[0]):0<f.filter(b,this).length:0<this.filter(b).length)
},closest:function(b,c){
for(var d,e=0,m=this.length,
j=[],n=ec.test(b)||"string"!=typeof b?f(b,c||this.context):0;
e<m;
e++)for(d=this[e];
d&&d.ownerDocument&&d!==c&&11!==d.nodeType;
){
if(n?-1<n.index(d):f.find.matchesSelector(d,b)){
j.push(d);
break
}d=d.parentNode
}return j=1<j.length?f.unique(j):j,this.pushStack(j,"closest",b)
},index:function(b){
return b?"string"==typeof b?f.inArray(this[0],f(b)):f.inArray(b.jquery?b[0]:b,this):this[0]&&this[0].parentNode?this.prevAll().length:-1
},add:function(b,c){
var d="string"==typeof b?f(b,c):f.makeArray(b&&b.nodeType?
[b]:b),e=f.merge(this.get(),d);
return this.pushStack(p(d[0])||p(e[0])?e:f.unique(e))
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
return y(b,"nextSibling")
},prev:function(b){
return y(b,"previousSibling")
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
return ld.test(b)||
(e=d),e&&"string"==typeof e&&(m=f.filter(e,m)),m=1<this.length&&!nd[b]?f.unique(m):m,1<this.length&&md.test(b)&&(m=m.reverse()),this.pushStack(m,b,Z.call(arguments).join(","))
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
var xb="abbr|article|aside|audio|bdi|canvas|data|datalist|details|figcaption|figure|footer|header|hgroup|mark|meter|nav|output|progress|section|summary|time|video",od=/ jQuery\d+="(?:null|\d+)"/g,rb=/^\s+/,fc=/<(?!area|br|col|embed|hr|img|input|link|meta|param)(([\w:]+)[^>]*)\/>/gi,gc=/<([\w:]+)/,pd=/<tbody/i,qd=/<|&#?\w+;
/,rd=/<(?:script|style|link)/i,sd=/<(?:script|object|embed|option|style)/i,sb=RegExp("<(?:"+xb+")[\\s/>]","i"),yb=/^(?:checkbox|radio)$/,
hc=/checked\s*(?:[^=]|=\s*.checked.)/i,td=/\/(java|ecma)script/i,ud=/^\s*<!(?:\[CDATA\[|\-\-)|[\]\-]{
2
}>\s*$/g,U={
option:[1,"<select multiple='multiple'>","</select>"],legend:[1,"<fieldset>","</fieldset>"],thead:[1,"<table>","</table>"],tr:[2,"<table><tbody>","</tbody></table>"],td:[3,"<table><tbody><tr>","</tr></tbody></table>"],col:[2,"<table><tbody></tbody><colgroup>","</colgroup></table>"],area:[1,"<map>","</map>"],_default:[0,"",""]
},ic=r(A),tb=ic.appendChild(A.createElement("div"));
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
if(!p(this[0]))return this.domManip(arguments,!1,function(b){
this.parentNode.insertBefore(b,this)
});
if(arguments.length){
var b=f.clean(arguments);
return this.pushStack(f.merge(b,
this),"before",this.selector)
}
},after:function(){
if(!p(this[0]))return this.domManip(arguments,!1,function(b){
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
if(b===c)return 1===d.nodeType?d.innerHTML.replace(od,""):c;
if("string"==typeof b&&!rd.test(b)&&(f.support.htmlSerialize||!sb.test(b))&&(f.support.leadingWhitespace||!rb.test(b))&&
!U[(gc.exec(b)||["",""])[1].toLowerCase()]){
b=b.replace(fc,"<$1></$2>");
try{
for(;
e<m;
e++)d=this[e]||{

},1===d.nodeType&&(f.cleanData(d.getElementsByTagName("*")),d.innerHTML=b);
d=0
}catch(u){

}
}d&&this.empty().append(b)
},null,b,arguments.length)
},replaceWith:function(b){
return p(this[0])?this.length?this.pushStack(f(f.isFunction(b)?b():b),"replaceWith",b):this:f.isFunction(b)?this.each(function(c){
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
var m,j,n,l=0,s=b[0],q=[],r=this.length;
if(!f.support.checkClone&&1<r&&"string"==typeof s&&hc.test(s))return this.each(function(){
f(this).domManip(b,d,e)
});
if(f.isFunction(s))return this.each(function(m){
var j=f(this);
b[0]=s.call(this,m,d?j.html():c);
j.domManip(b,d,e)
});
if(this[0]){
m=f.buildFragment(b,this,q);
n=m.fragment;

j=n.firstChild;
1===n.childNodes.length&&(n=j);
if(j){
d=d&&f.nodeName(j,"tr");
for(m=m.cacheable||r-1;
l<r;
l++)e.call(d&&f.nodeName(this[l],"table")?this[l].getElementsByTagName("tbody")[0]||this[l].appendChild(this[l].ownerDocument.createElement("tbody")):this[l],l===m?n:f.clone(n,!0,!0))
}n=j=null;
q.length&&f.each(q,function(b,c){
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
var m,j,n,l=b[0];
return d=d||A,d=!d.nodeType&&d[0]||d,d=d.ownerDocument||d,1===b.length&&"string"==typeof l&&512>l.length&&d===A&&"<"===l.charAt(0)&&!sd.test(l)&&(f.support.checkClone||!hc.test(l))&&(f.support.html5Clone||!sb.test(l))&&(j=!0,m=f.fragments[l],n=m!==c),m||(m=d.createDocumentFragment(),f.clean(b,d,m,e),j&&(f.fragments[l]=n&&m)),{
fragment:m,cacheable:j
}
};
f.fragments={

};
f.each({
appendTo:"append",
prependTo:"prepend",insertBefore:"before",insertAfter:"after",replaceAll:"replaceWith"
},function(b,c){
f.fn[b]=function(d){
var e,m=0,j=[];
d=f(d);
var n=d.length;
e=1===this.length&&this[0].parentNode;
if((null==e||e&&11===e.nodeType&&1===e.childNodes.length)&&1===n)return d[c](this[0]),this;
for(;
m<n;
m++)e=(0<m?this.clone(!0):this).get(),f(d[m])[c](e),j=j.concat(e);
return this.pushStack(j,b,d.selector)
}
});
f.extend({
clone:function(b,c,d){
var e,j,l,s;
f.support.html5Clone||f.isXMLDoc(b)||!sb.test("<"+b.nodeName+
">")?s=b.cloneNode(!0):(tb.innerHTML=b.outerHTML,tb.removeChild(s=tb.firstChild));
if((!f.support.noCloneEvent||!f.support.noCloneChecked)&&(1===b.nodeType||11===b.nodeType)&&!f.isXMLDoc(b)){
m(b,s);
e=n(b);
j=n(s);
for(l=0;
e[l];
++l)j[l]&&m(e[l],j[l])
}if(c&&(t(b,s),d)){
e=n(b);
j=n(s);
for(l=0;
e[l];
++l)t(e[l],j[l])
}return s
},clean:function(b,c,d,e){
var m,j,n,l,q,t,p,C=c===A&&ic,y=[];
if(!c||"undefined"==typeof c.createDocumentFragment)c=A;
for(m=0;
null!=(n=b[m]);
m++)if("number"==typeof n&&(n+=""),n){
if("string"==
typeof n)if(qd.test(n)){
C=C||r(c);
t=c.createElement("div");
C.appendChild(t);
n=n.replace(fc,"<$1></$2>");
j=(gc.exec(n)||["",""])[1].toLowerCase();
l=U[j]||U._default;
q=l[0];
for(t.innerHTML=l[1]+n+l[2];
q--;
)t=t.lastChild;
if(!f.support.tbody){
q=pd.test(n);
l="table"===j&&!q?t.firstChild&&t.firstChild.childNodes:"<table>"===l[1]&&!q?t.childNodes:[];
for(j=l.length-1;
0<=j;
--j)f.nodeName(l[j],"tbody")&&!l[j].childNodes.length&&l[j].parentNode.removeChild(l[j])
}!f.support.leadingWhitespace&&rb.test(n)&&t.insertBefore(c.createTextNode(rb.exec(n)[0]),
t.firstChild);
n=t.childNodes;
t.parentNode.removeChild(t)
}else n=c.createTextNode(n);
n.nodeType?y.push(n):f.merge(y,n)
}t&&(n=t=C=null);
if(!f.support.appendChecked)for(m=0;
null!=(n=y[m]);
m++)f.nodeName(n,"input")?s(n):"undefined"!=typeof n.getElementsByTagName&&f.grep(n.getElementsByTagName("input"),s);
if(d){
b=function(b){
if(!b.type||td.test(b.type))return e?e.push(b.parentNode?b.parentNode.removeChild(b):b):d.appendChild(b)
};
for(m=0;
null!=(n=y[m]);
m++)if(!f.nodeName(n,"script")||!b(n))d.appendChild(n),
"undefined"!=typeof n.getElementsByTagName&&(p=f.grep(f.merge([],n.getElementsByTagName("script")),b),y.splice.apply(y,[m+1,0].concat(p)),m+=p.length)
}return y
},cleanData:function(b,c){
for(var d,e,m,j,n=0,l=f.expando,s=f.cache,q=f.support.deleteExpando,r=f.event.special;
null!=(m=b[n]);
n++)if(c||f.acceptData(m))if(d=(e=m[l])&&s[e]){
if(d.events)for(j in d.events)r[j]?f.event.remove(m,j):f.removeEvent(m,j,d.handle);
s[e]&&(delete s[e],q?delete m[l]:m.removeAttribute?m.removeAttribute(l):m[l]=null,f.deletedIds.push(e))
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
var c=b(A);
return b
};
var P,la,ma,ub=/alpha\([^)]*\)/i,vd=/opacity=([^)]*)/,wd=/^(top|right|bottom|left)$/,xd=/^(none|table(?!-c[ea]).+)/,jc=/^margin/,wc=RegExp("^("+Fa+")(.*)$","i"),ya=RegExp("^("+Fa+")(?!px)[a-z%]+$","i"),yd=RegExp("^([-+])=("+Fa+")","i"),Za={

},zd={
position:"absolute",
visibility:"hidden",display:"block"
},kc={
letterSpacing:0,fontWeight:400
},ea=["Top","Right","Bottom","Left"],zb=["Webkit","O","Moz","ms"],Ad=f.fn.toggle;
f.fn.extend({
css:function(b,d){
return f.access(this,function(b,d,g){
return g!==c?f.style(b,d,g):f.css(b,d)
},b,d,1<arguments.length)
},show:function(){
return E(this,!0)
},hide:function(){
return E(this)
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
var d=P(b,"opacity");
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
var j,n,l,s=f.camelCase(d),q=b.style;
d=f.cssProps[s]||(f.cssProps[s]=C(q,s));
l=f.cssHooks[d]||f.cssHooks[s];
if(e===c)return l&&"get"in l&&(j=l.get(b,
!1,m))!==c?j:q[d];
n=typeof e;
"string"===n&&(j=yd.exec(e))&&(e=(j[1]+1)*j[2]+parseFloat(f.css(b,d)),n="number");
if(!(null==e||"number"===n&&isNaN(e)))if("number"===n&&!f.cssNumber[s]&&(e+="px"),!l||!("set"in l)||(e=l.set(b,e,m))!==c)try{
q[d]=e
}catch(r){

}
}
},css:function(b,d,e,m){
var j,n,l,s=f.camelCase(d);
return d=f.cssProps[s]||(f.cssProps[s]=C(b.style,s)),l=f.cssHooks[d]||f.cssHooks[s],l&&"get"in l&&(j=l.get(b,!0,m)),j===c&&(j=P(b,d)),"normal"===j&&d in kc&&(j=kc[d]),e||m!==c?(n=parseFloat(j),e||
f.isNumeric(n)?n||0:j):j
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
var e,m,j,n,l=b.getComputedStyle(c,null),s=c.style;
return l&&(e=l[d],""===e&&!f.contains(c.ownerDocument,c)&&(e=f.style(c,d)),ya.test(e)&&jc.test(d)&&(m=s.width,j=s.minWidth,n=s.maxWidth,s.minWidth=s.maxWidth=s.width=e,e=l.width,s.width=m,s.minWidth=j,s.maxWidth=n)),e
}:A.documentElement.currentStyle&&(P=function(b,
c){
var d,f,e=b.currentStyle&&b.currentStyle[c],m=b.style;
return null==e&&m&&m[c]&&(e=m[c]),ya.test(e)&&!wd.test(c)&&(d=m.left,f=b.runtimeStyle&&b.runtimeStyle.left,f&&(b.runtimeStyle.left=b.currentStyle.left),m.left="fontSize"===c?"1em":e,e=m.pixelLeft+"px",m.left=d,f&&(b.runtimeStyle.left=f)),""===e?"auto":e
});
f.each(["height","width"],function(b,c){
f.cssHooks[c]={
get:function(b,d,e){
if(d)return 0===b.offsetWidth&&xd.test(P(b,"display"))?f.swap(b,zd,function(){
return F(b,c,e)
}):F(b,c,e)
},set:function(b,
d,e){
return I(b,d,e?Ya(b,c,e,f.support.boxSizing&&"border-box"===f.css(b,"boxSizing")):0)
}
}
});
f.support.opacity||(f.cssHooks.opacity={
get:function(b,c){
return vd.test((c&&b.currentStyle?b.currentStyle.filter:b.style.filter)||"")?0.01*parseFloat(RegExp.$1)+"":c?"1":""
},set:function(b,c){
var d=b.style,e=b.currentStyle,m=f.isNumeric(c)?"alpha(opacity="+100*c+")":"",j=e&&e.filter||d.filter||"";
d.zoom=1;
if(!(1<=c&&""===f.trim(j.replace(ub,""))&&d.removeAttribute&&(d.removeAttribute("filter"),e&&!e.filter)))d.filter=
ub.test(j)?j.replace(ub,m):j+" "+m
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
jc.test(b)||(f.cssHooks[b+c].set=I)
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
var e,m=[],j=function(b,c){
c=f.isFunction(c)?c():null==c?"":c;
m[m.length]=encodeURIComponent(b)+"="+encodeURIComponent(c)
};
d===c&&(d=f.ajaxSettings&&f.ajaxSettings.traditional);
if(f.isArray(b)||b.jquery&&!f.isPlainObject(b))f.each(b,function(){
j(this.name,this.value)
});
else for(e in b)L(e,b[e],d,j);
return m.join("&").replace(Bd,"+")
};
var qa,ka,Ed=/#.*$/,Fd=/^(.*?):[ \t]*([^\r\n]*)\r?$/mg,Gd=/^(?:GET|HEAD)$/,Hd=/^\/\//,mc=/\?/,Id=/<script\b[^<]*(?:(?!<\/script>)<[^<]*)*<\/script>/gi,
Jd=/([?&])_=[^&]*/,nc=/^([\w\+\.\-]+:)(?:\/\/([^\/?#:]*)(?::(\d+)|)|)/,oc=f.fn.load,$a={

},pc={

},qc=["*/"]+["*"];
try{
ka=zc.href
}catch(Sd){
ka=A.createElement("a"),ka.href="",ka=ka.href
}qa=nc.exec(ka.toLowerCase())||[];
f.fn.load=function(b,d,e){
if("string"!=typeof b&&oc)return oc.apply(this,arguments);
if(!this.length)return this;
var m,j,n,l=this,s=b.indexOf(" ");
return 0<=s&&(m=b.slice(s,b.length),b=b.slice(0,s)),f.isFunction(d)?(e=d,d=c):d&&"object"==typeof d&&(j="POST"),f.ajax({
url:b,type:j,dataType:"html",
data:d,complete:function(b,c){
e&&l.each(e,n||[b.responseText,c,b])
}
}).done(function(b){
n=arguments;
l.html(m?f("<div>").append(b.replace(Id,"")).find(m):b)
}),this
};
f.each("ajaxStart ajaxStop ajaxComplete ajaxError ajaxSuccess ajaxSend".split(" "),function(b,c){
f.fn[c]=function(b){
return this.on(c,b)
}
});
f.each(["get","post"],function(b,d){
f[d]=function(b,e,m,j){
return f.isFunction(e)&&(j=j||m,m=e,e=c),f.ajax({
type:d,url:b,data:e,success:m,dataType:j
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
},ajaxPrefilter:za($a),ajaxTransport:za(pc),ajax:function(b,d){
function e(b,d,g,n){
var u,q,x,t,B,E=d;
if(2!==F){
F=2;
s&&clearTimeout(s);
l=c;
j=n||"";
H.readyState=0<b?4:0;
if(g){
t=p;
n=H;
var T,Q,D,J,K=t.contents,L=t.dataTypes,O=t.responseFields;
for(Q in O)Q in g&&(n[O[Q]]=g[Q]);
for(;
"*"===L[0];
)L.shift(),
T===c&&(T=t.mimeType||n.getResponseHeader("content-type"));
if(T)for(Q in K)if(K[Q]&&K[Q].test(T)){
L.unshift(Q);
break
}if(L[0]in g)D=L[0];
else{
for(Q in g){
if(!L[0]||t.converters[Q+" "+L[0]]){
D=Q;
break
}J||(J=Q)
}D=D||J
}t=g=D?(D!==L[0]&&L.unshift(D),g[D]):void 0
}if(200<=b&&300>b||304===b)if(p.ifModified&&(B=H.getResponseHeader("Last-Modified"),B&&(f.lastModified[m]=B),B=H.getResponseHeader("Etag"),B&&(f.etag[m]=B)),304===b)E="notmodified",u=!0;
else{
var G;
a:{
u=p;
q=t;
var N,E=u.dataTypes.slice();
g=E[0];
T=
{

};
Q=0;
u.dataFilter&&(q=u.dataFilter(q,u.dataType));
if(E[1])for(G in u.converters)T[G.toLowerCase()]=u.converters[G];
for(;
x=E[++Q];
)if("*"!==x){
if("*"!==g&&g!==x){
G=T[g+" "+x]||T["* "+x];
if(!G)for(N in T)if(B=N.split(" "),B[1]===x&&(G=T[g+" "+B[0]]||T["* "+B[0]])){
!0===G?G=T[N]:!0!==T[N]&&(x=B[0],E.splice(Q--,0,x));
break
}if(!0!==G)if(G&&u["throws"])q=G(q);
else try{
q=G(q)
}catch(P){
G={
state:"parsererror",error:G?P:"No conversion from "+g+" to "+x
};
break a
}
}g=x
}G={
state:"success",data:q
}
}u=G;
E=u.state;

q=u.data;
x=u.error;
u=!x
}else if(x=E,!E||b)E="error",0>b&&(b=0);
H.status=b;
H.statusText=(d||E)+"";
u?M.resolveWith(C,[q,E,H]):M.rejectWith(C,[H,E,x]);
H.statusCode(I);
I=c;
r&&y.trigger("ajax"+(u?"Success":"Error"),[H,p,u?q:x]);
A.fireWith(C,[H,E]);
r&&(y.trigger("ajaxComplete",[H,p]),--f.active||f.event.trigger("ajaxStop"))
}
}"object"==typeof b&&(d=b,b=c);
d=d||{

};
var m,j,n,l,s,q,r,t,p=f.ajaxSetup({

},d),C=p.context||p,y=C!==p&&(C.nodeType||C instanceof f)?f(C):f.event,M=f.Deferred(),A=f.Callbacks("once memory"),
I=p.statusCode||{

},E={

},D={

},F=0,J="canceled",H={
readyState:0,setRequestHeader:function(b,c){
if(!F){
var d=b.toLowerCase();
b=D[d]=D[d]||b;
E[b]=c
}return this
},getAllResponseHeaders:function(){
return 2===F?j:null
},getResponseHeader:function(b){
var d;
if(2===F){
if(!n)for(n={

};
d=Fd.exec(j);
)n[d[1].toLowerCase()]=d[2];
d=n[b.toLowerCase()]
}return d===c?null:d
},overrideMimeType:function(b){
return F||(p.mimeType=b),this
},abort:function(b){
return b=b||J,l&&l.abort(b),e(0,b),this
}
};
M.promise(H);
H.success=H.done;

H.error=H.fail;
H.complete=A.add;
H.statusCode=function(b){
if(b){
var c;
if(2>F)for(c in b)I[c]=[I[c],b[c]];
else c=b[H.status],H.always(c)
}return this
};
p.url=((b||p.url)+"").replace(Ed,"").replace(Hd,qa[1]+"//");
p.dataTypes=f.trim(p.dataType||"*").toLowerCase().split(fa);
null==p.crossDomain&&(q=nc.exec(p.url.toLowerCase())||!1,p.crossDomain=q&&q.join(":")+(q[3]?"":"http:"===q[1]?80:443)!==qa.join(":")+(qa[3]?"":"http:"===qa[1]?80:443));
p.data&&p.processData&&"string"!=typeof p.data&&(p.data=f.param(p.data,
p.traditional));
na($a,p,d,H);
if(2===F)return H;
r=p.global;
p.type=p.type.toUpperCase();
p.hasContent=!Gd.test(p.type);
r&&0===f.active++&&f.event.trigger("ajaxStart");
if(!p.hasContent&&(p.data&&(p.url+=(mc.test(p.url)?"&":"?")+p.data,delete p.data),m=p.url,!1===p.cache)){
q=f.now();
var K=p.url.replace(Jd,"$1_="+q);
p.url=K+(K===p.url?(mc.test(p.url)?"&":"?")+"_="+q:"")
}(p.data&&p.hasContent&&!1!==p.contentType||d.contentType)&&H.setRequestHeader("Content-Type",p.contentType);
p.ifModified&&(m=m||p.url,
f.lastModified[m]&&H.setRequestHeader("If-Modified-Since",f.lastModified[m]),f.etag[m]&&H.setRequestHeader("If-None-Match",f.etag[m]));
H.setRequestHeader("Accept",p.dataTypes[0]&&p.accepts[p.dataTypes[0]]?p.accepts[p.dataTypes[0]]+("*"!==p.dataTypes[0]?", "+qc+";
 q=0.01":""):p.accepts["*"]);
for(t in p.headers)H.setRequestHeader(t,p.headers[t]);
if(!p.beforeSend||!1!==p.beforeSend.call(C,H,p)&&2!==F){
J="abort";
for(t in{
success:1,error:1,complete:1
})H[t](p[t]);
if(l=na(pc,p,d,H)){
H.readyState=1;
r&&y.trigger("ajaxSend",
[H,p]);
p.async&&0<p.timeout&&(s=setTimeout(function(){
H.abort("timeout")
},p.timeout));
try{
F=1,l.send(E,e)
}catch(L){
if(2>F)e(-1,L);
else throw L;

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
var m,j,n,l=d.data,s=d.url,q=!1!==d.jsonp,p=q&&Wa.test(s),
r=q&&!p&&"string"==typeof l&&!(d.contentType||"").indexOf("application/x-www-form-urlencoded")&&Wa.test(l);
if("jsonp"===d.dataTypes[0]||p||r)return m=d.jsonpCallback=f.isFunction(d.jsonpCallback)?d.jsonpCallback():d.jsonpCallback,j=b[m],p?d.url=s.replace(Wa,"$1"+m):r?d.data=l.replace(Wa,"$1"+m):q&&(d.url+=(Kd.test(s)?"&":"?")+d.jsonp+"="+m),d.converters["script json"]=function(){
return n||f.error(m+" was not called"),n[0]
},d.dataTypes[0]="json",b[m]=function(){
n=arguments
},e.always(function(){
b[m]=
j;
d[m]&&(d.jsonpCallback=g.jsonpCallback,rc.push(m));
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
A.head||A.getElementsByTagName("head")[0]||A.documentElement;
return{
send:function(e,m){
d=A.createElement("script");
d.async="async";
b.scriptCharset&&(d.charset=b.scriptCharset);
d.src=b.url;
d.onload=d.onreadystatechange=function(b,e){
if(e||!d.readyState||/loaded|complete/.test(d.readyState))d.onload=d.onreadystatechange=null,f&&d.parentNode&&f.removeChild(d),d=c,e||m(200,"success")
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
var g;
return{
send:function(e,m){
var j,n,l=d.xhr();
d.username?l.open(d.type,d.url,d.async,d.username,d.password):l.open(d.type,d.url,d.async);
if(d.xhrFields)for(n in d.xhrFields)l[n]=
d.xhrFields[n];
d.mimeType&&l.overrideMimeType&&l.overrideMimeType(d.mimeType);
!d.crossDomain&&!e["X-Requested-With"]&&(e["X-Requested-With"]="XMLHttpRequest");
try{
for(n in e)l.setRequestHeader(n,e[n])
}catch(s){

}l.send(d.hasContent&&d.data||null);
g=function(b,e){
var n,s,q,p,r;
try{
if(g&&(e||4===l.readyState))if(g=c,j&&(l.onreadystatechange=f.noop,vb&&delete ra[j]),e)4!==l.readyState&&l.abort();
else{
n=l.status;
q=l.getAllResponseHeaders();
p={

};
(r=l.responseXML)&&r.documentElement&&(p.xml=r);
try{
p.text=
l.responseText
}catch(x){

}try{
s=l.statusText
}catch(t){
s=""
}!n&&d.isLocal&&!d.crossDomain?n=p.text?200:404:1223===n&&(n=204)
}
}catch(C){
e||m(-1,C)
}p&&m(n,s,p,q)
};
d.async?4===l.readyState?setTimeout(g,0):(j=++Md,vb&&(ra||(ra={

},f(b).unload(vb)),ra[j]=g),l.onreadystatechange=g):g()
},abort:function(){
g&&g(0,1)
}
}
}
});
var Aa,Xa,Nd=/^(?:toggle|show|hide)$/,Od=RegExp("^(?:([-+])=|)("+Fa+")([a-z%]*)$","i"),Pd=/queueHooks$/,Ba=[function(b,c,d){
var e,m,j,n,l,s,q=this,p=b.style,r={

},t=[],C=b.nodeType&&M(b);
d.queue||
(l=f._queueHooks(b,"fx"),null==l.unqueued&&(l.unqueued=0,s=l.empty.fire,l.empty.fire=function(){
l.unqueued||s()
}),l.unqueued++,q.always(function(){
q.always(function(){
l.unqueued--;
f.queue(b,"fx").length||l.empty.fire()
})
}));
1===b.nodeType&&("height"in c||"width"in c)&&(d.overflow=[p.overflow,p.overflowX,p.overflowY],"inline"===f.css(b,"display")&&"none"===f.css(b,"float")&&(!f.support.inlineBlockNeedsLayout||"inline"===O(b.nodeName)?p.display="inline-block":p.zoom=1));
d.overflow&&(p.overflow="hidden",
f.support.shrinkWrapBlocks||q.done(function(){
p.overflow=d.overflow[0];
p.overflowX=d.overflow[1];
p.overflowY=d.overflow[2]
}));
for(e in c)m=c[e],Nd.exec(m)&&(delete c[e],m!==(C?"hide":"show")&&t.push(e));
if(m=t.length){
j=f._data(b,"fxshow")||f._data(b,"fxshow",{

});
C?f(b).show():q.done(function(){
f(b).hide()
});
q.done(function(){
var c;
f.removeData(b,"fxshow",!0);
for(c in r)f.style(b,c,r[c])
});
for(e=0;
e<m;
e++)c=t[e],n=q.createTween(c,C?j[c]:0),r[c]=j[c]||f.style(b,c),c in j||(j[c]=n.start,C&&(n.end=n.start,
n.start="width"===c||"height"===c?1:0))
}
}],ta={
"*":[function(b,c){
var d,e,m=this.createTween(b,c),j=Od.exec(c),n=m.cur(),l=+n||0,s=1,q=20;
if(j){
d=+j[2];
e=j[3]||(f.cssNumber[b]?"":"px");
if("px"!==e&&l){
l=f.css(m.elem,b,!0)||d||1;
do s=s||".5",l/=s,f.style(m.elem,b,l+e);
while(s!==(s=m.cur()/n)&&1!==s&&--q)
}m.unit=e;
m.start=l;
m.end=j[1]?l+(j[1]+1)*d:d
}return m
}]
};
f.Animation=f.extend(Cb,{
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
f.Tween=R;
R.prototype={
constructor:R,init:function(b,c,d,e,m,j){
this.elem=b;
this.prop=d;
this.easing=m||"swing";
this.options=c;
this.start=this.now=this.cur();
this.end=e;
this.unit=j||(f.cssNumber[d]?"":"px")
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
f.fn[c]=function(e,m,j){
return null==e||"boolean"==typeof e||!b&&f.isFunction(e)&&f.isFunction(m)?d.apply(this,arguments):this.animate(Da(c,!0),e,m,j)
}
});
f.fn.extend({
fadeTo:function(b,c,d,f){
return this.filter(M).css("opacity",
0).show().end().animate({
opacity:c
},b,d,f)
},animate:function(b,c,d,e){
var m=f.isEmptyObject(b),j=f.speed(c,d,e);
c=function(){
var c=Cb(this,f.extend({

},b),j);
m&&c.stop(!0)
};
return m||!1===j.queue?this.each(c):this.queue(j.queue,c)
},stop:function(b,d,e){
var m=function(b){
var c=b.stop;
delete b.stop;
c(e)
};
return"string"!=typeof b&&(e=d,d=b,b=c),d&&!1!==b&&this.queue(b||"fx",[]),this.each(function(){
var c=!0,d=null!=b&&b+"queueHooks",g=f.timers,j=f._data(this);
if(d)j[d]&&j[d].stop&&m(j[d]);
else for(d in j)j[d]&&
j[d].stop&&Pd.test(d)&&m(j[d]);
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
var d,e,m,j,n,l,s,q={
top:0,left:0
},p=this[0],r=p&&p.ownerDocument;
if(r)return(e=r.body)===p?f.offset.bodyOffset(p):(d=r.documentElement,f.contains(d,p)?("undefined"!=typeof p.getBoundingClientRect&&(q=p.getBoundingClientRect()),m=Db(r),j=d.clientTop||e.clientTop||0,n=d.clientLeft||e.clientLeft||0,l=m.pageYOffset||d.scrollTop,s=m.pageXOffset||d.scrollLeft,{
top:q.top+l-j,left:q.left+s-n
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
var m=f(b),j=m.offset(),n=f.css(b,"top"),l=f.css(b,"left"),s={

},q={

},p,r;
("absolute"===e||"fixed"===e)&&-1<f.inArray("auto",[n,l])?(q=m.position(),p=q.top,r=q.left):(p=parseFloat(n)||0,r=parseFloat(l)||0);
f.isFunction(c)&&(c=c.call(b,d,j));
null!=
c.top&&(s.top=c.top-j.top+p);
null!=c.left&&(s.left=c.left-j.left+r);
"using"in c?c.using.call(b,s):m.css(s)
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
var e=/Y/.test(d);
f.fn[b]=function(m){
return f.access(this,function(b,m,j){
var n=Db(b);
if(j===c)return n?d in n?n[d]:n.document.documentElement[m]:b[m];
n?n.scrollTo(e?f(n).scrollLeft():j,e?j:f(n).scrollTop()):b[m]=j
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
f.fn[m]=function(m,j){
var n=arguments.length&&(e||"boolean"!=typeof m),l=e||(!0===m||!0===j?"margin":"border");
return f.access(this,function(d,e,m){
var g;
return f.isWindow(d)?d.document.documentElement["client"+b]:9===d.nodeType?(g=d.documentElement,Math.max(d.body["scroll"+b],g["scroll"+b],d.body["offset"+b],g["offset"+b],g["client"+b])):m===c?f.css(d,e,m,l):f.style(d,e,m,l)
},d,n?m:c,n,null)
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
document.ontouchmove=function(b){
window.scrollTo(0,1);
b.preventDefault()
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
var l=document.createElement("object");

l.id="jukebox-flashstream-"+this.id;
l.setAttribute("type","application/x-shockwave-flash");
l.setAttribute("classid","clsid:d27cdb6e-ae6d-11cf-96b8-444553540000");
l.setAttribute("width","0");
l.setAttribute("height","0");
j.movie=d+"?x="+(Date.now?Date.now():+new Date);
j.flashvars=b.join("&amp;
");
for(e in j)b=document.createElement("param"),b.setAttribute("name",e),b.setAttribute("value",j[e]),l.appendChild(b);
c.outerHTML=l.outerHTML;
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
d,e,j=0,l=c.length;
j<l;
j++)if(e=c[j].e,c[j].m.length&&"object"===typeof c[j].m)for(var p=0,y=c[j].m.length;
p<y;
p++)if(d=c[j].m[p],""!==b.canPlayType(d)){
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
var l="undefined"===typeof c.createGain?c.createGainNode():c.createGain();
l.gain.value=1;
l.connect(c.destination)
}var p=function(){
this._volume=1;
this._muted=!1;
this.usingWebAudio=d;
this.noAudio=e;
this._howls=[]
};
p.prototype={
volume:function(b){
b=
parseFloat(b);
if(0<=b&&1>=b){
this._volume=b;
d&&(l.gain.value=b);
for(var c in this._howls)if(this._howls.hasOwnProperty(c)&&!1===this._howls[c]._webAudio)for(b=0;
b<this._howls[c]._audioNode.length;
b++)this._howls[c]._audioNode[b].volume=this._howls[c]._volume*this._volume;
return this
}return d?l.gain.value:this._volume
},mute:function(){
this._setMuted(!0);
return this
},unmute:function(){
this._setMuted(!1);
return this
},_setMuted:function(b){
this._muted=b;
d&&(l.gain.value=b?0:this._volume);
for(var c in this._howls)if(this._howls.hasOwnProperty(c)&&
!1===this._howls[c]._webAudio)for(var e=0;
e<this._howls[c]._audioNode.length;
e++)this._howls[c]._audioNode[e].muted=b
}
};
var y=new p,p=null;
if(!e)var p=new Audio,q={
mp3:!!p.canPlayType("audio/mpeg;
").replace(/^no$/,""),opus:!!p.canPlayType('audio/ogg;
 codecs="opus"').replace(/^no$/,""),ogg:!!p.canPlayType('audio/ogg;
 codecs="vorbis"').replace(/^no$/,""),wav:!!p.canPlayType('audio/wav;
 codecs="1"').replace(/^no$/,""),m4a:!!(p.canPlayType("audio/x-m4a;
")||p.canPlayType("audio/aac;
")).replace(/^no$/,
""),mp4:!!(p.canPlayType("audio/x-mp4;
")||p.canPlayType("audio/aac;
")).replace(/^no$/,""),weba:!!p.canPlayType('audio/webm;
 codecs="vorbis"').replace(/^no$/,"")
};
var r=function(b){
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
y._howls.push(this);
this.load()
};
r.prototype={
load:function(){
var d=this,j=null;
if(!e){
for(var l=0;
l<d._urls.length;
l++){
var p,r;
if(d._format)p=d._format;
else if(r=d._urls[l].toLowerCase().split("?")[0],p=
(p=r.match(/.+\.([^?]+)(\?|$)/))&&2<=p.length?p:r.match(/data\:audio\/([^?]+);
/))p=p[1];
else{
d.on("loaderror");
return
}if(q[p]){
j=d._urls[l];
break
}
}if(j){
d._src=j;
if(d._webAudio){
var E=j;
if(E in b)d._duration=b[E].duration,t(d);
else{
var I=new XMLHttpRequest;
I.open("GET",E,!0);
I.responseType="arraybuffer";
I.onload=function(){
c.decodeAudioData(I.response,function(c){
c&&(b[E]=c,t(d,c))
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
}catch(Ya){
I.onerror()
}
}
}else{
var F=new Audio;
d._audioNode.push(F);
F.src=j;
F._pos=0;
F.preload="auto";
F.volume=y._muted?0:d._volume*y.volume();
b[j]=d;
var O=function(){
d._duration=Math.ceil(10*F.duration)/10;
0===Object.getOwnPropertyNames(d._sprite).length&&(d._sprite={
_default:[0,1E3*d._duration]
});
d._loaded||(d._loaded=!0,d.on("load"));
d._autoplay&&d.play();
F.removeEventListener("canplaythrough",O,!1)
};
F.addEventListener("canplaythrough",O,!1);
F.load()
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
j._inactiveNode(function(l){
l._sprite=d;
var q=0<l._pos?l._pos:j._sprite[d][0]/1E3,p=j._sprite[d][1]/1E3-l._pos,r=!(!j._loop&&!j._sprite[d][2]),t="string"===typeof e?e:
Math.round(Date.now()*Math.random())+"",F,O={
id:t,sprite:d,loop:r
};
F=setTimeout(function(){
!j._webAudio&&r&&j.stop(O.id,O.timer).play(d,O.id);
j._webAudio&&!r&&(j._nodeById(O.id).paused=!0,j._nodeById(O.id)._pos=0);
!j._webAudio&&!r&&j.stop(O.id,O.timer);
j.on("end",t)
},1E3*p);
j._onendTimer.push(F);
O.timer=j._onendTimer[j._onendTimer.length-1];
if(j._webAudio){
F=j._sprite[d][0]/1E3;
var L=j._sprite[d][1]/1E3;
l.id=t;
l.paused=!1;
F=[r,F,L];
L=j._nodeById(t);
L.bufferSource=c.createBufferSource();
L.bufferSource.buffer=
b[j._src];
L.bufferSource.connect(L.panner);
L.bufferSource.loop=F[0];
F[0]&&(L.bufferSource.loopStart=F[1],L.bufferSource.loopEnd=F[1]+F[2]);
L.bufferSource.playbackRate.value=j._rate;
j._playStart=c.currentTime;
l.gain.value=j._volume;
"undefined"===typeof l.bufferSource.start?l.bufferSource.noteGrainOn(0,q,p):l.bufferSource.start(0,q,p)
}else if(4===l.readyState)l.id=t,l.currentTime=q,l.muted=y._muted,l.volume=j._volume*y.volume(),setTimeout(function(){
l.play()
},0);
else{
j._clearEndTimer(F);
var za=d,na=
e,sa=function(){
j.play(za,na);
l.removeEventListener("canplaythrough",sa,!1)
};
l.addEventListener("canplaythrough",sa,!1);
return j
}j.on("play");
"function"===typeof e&&e(t);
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
b*y.volume());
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
var l=e?j._nodeById(e):j._activeNode();
l&&(j._pos3d=[b,c,d],l.panner.setPosition(b,c,d))
}
}else return j._pos3d;
return j
},fade:function(b,c,d,
e,j){
var l=this,q=Math.abs(b-c),p=b>c?"down":"up",q=q/0.01,r=d/q;
if(!l._loaded)return l.on("load",function(){
l.fade(b,c,d,e,j)
}),l;
l.volume(b,j);
for(var t=1;
t<=q;
t++)(function(){
var b=Math.round(1E3*(l._volume+("up"===p?0.01:-0.01)*t))/1E3;
setTimeout(function(){
l.volume(b,j);
b===c&&e&&e()
},r*t)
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
b[d].connect(l);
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
c=y._howls.indexOf(this);
null!==c&&0<=c&&y._howls.splice(c,1);
delete b[this._src]
}
};
if(d)var t=function(b,c){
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
Howler:y,Howl:r
}
});
"undefined"!==typeof exports&&(exports.Howler=y,exports.Howl=r);
window.Howler=y;
window.Howl=r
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
var l=ig.$new("canvas");
l.width=b.width;
l.height=b.height;
var p=l.getContext("2d");
ig.System.SCALE.CRISP(l,p);
var y=ig.getVendorAttribute(p,"backingStorePixelRatio")||1;
ig.normalizeVendorAttribute(p,"getImageDataHD");
var E=b.width/y,I=b.height/y;
l.width=Math.ceil(E);
l.height=Math.ceil(I);
p.drawImage(b,
0,0,E,I);
return 1===y?p.getImageData(c,d,e,j):p.getImageDataHD(c,d,e,j)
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
var l=d.requires[j];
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

for(j=0;
j<l.length;
j++)d=ig.modules[l[j]],(!d||!d.loaded)&&e.push(l[j]);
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
var l=e++;
j[l]=!0;
var m=function(){
j[l]&&(b.requestAnimationFrame(m,d),c())
};
b.requestAnimationFrame(m,d);
return l
};
b.ig.clearAnimation=function(b){
delete j[b]
}
}else b.ig.setAnimation=function(c){
return b.setInterval(c,1E3/60)
},b.ig.clearAnimation=function(c){
b.clearInterval(c)
};
var l=!1,p=/xyz/.test(function(){
xyz
})?/\bparent\b/:
/.*/;
b.ig.Class=function(){

};
var y=function(b){
var c=this.prototype,d={

},e;
for(e in b)"function"==typeof b[e]&&"function"==typeof c[e]&&p.test(b[e])?(d[e]=c[e],c[e]=function(b,c){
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
if(!l){
if(this.staticInstantiate){
var b=this.staticInstantiate.apply(this,arguments);
if(b)return b
}for(var c in this)"object"==typeof this[c]&&(this[c]=
ig.copy(this[c]));
this.init&&this.init.apply(this,arguments)
}return this
}var e=this.prototype;
l=!0;
var j=new this;
l=!1;
for(var n in c)j[n]="function"==typeof c[n]&&"function"==typeof e[n]&&p.test(c[n])?function(b,c){
return function(){
var d=this.parent;
this.parent=e[b];
var j=c.apply(this,arguments);
this.parent=d;
return j
}
}(n,c[n]):c[n];
d.prototype=j;
d.constructor=d;
d.extend=b.ig.Class.extend;
d.inject=y;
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
for(var l=j.getContext("2d"),p=l.getImageData(0,0,c,d),y=0;
y<d;
y++)for(var q=0;
q<c;
q++){
var r=4*(Math.floor(y/b)*this.width+Math.floor(q/b)),t=4*(y*c+q);
p.data[t]=e.data[r];
p.data[t+1]=e.data[r+1];
p.data[t+2]=e.data[r+2];
p.data[t+3]=e.data[r+3]
}l.putImageData(p,0,0);
this.data=
j
},draw:function(b,c,d,e,j,l){
if(this.loaded){
var p=ig.system.scale;
j=(j?j:this.width)*p;
l=(l?l:this.height)*p;
ig.system.context.drawImage(this.data,d?d*p:0,e?e*p:0,j,l,ig.system.getDrawPos(b),ig.system.getDrawPos(c),j,l);
ig.Image.drawCount++
}
},drawTile:function(b,c,d,e,j,l,p){
j=j?j:e;
if(this.loaded&&!(e>this.width||j>this.height)){
var y=ig.system.scale,q=Math.floor(e*y),r=Math.floor(j*y),t=l?-1:1,m=p?-1:1;
if(l||p)ig.system.context.save(),ig.system.context.scale(t,m);
ig.system.context.drawImage(this.data,
Math.floor(d*e)%this.width*y,Math.floor(d*e/this.width)*j*y,q,r,ig.system.getDrawPos(b)*t-(l?q:0),ig.system.getDrawPos(c)*m-(p?r:0),q,r);
(l||p)&&ig.system.context.restore();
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
for(var j=this.height+this.lineSpacing,l=0;
l<b.length;
l++)this.draw(b[l],c,d+l*j,e)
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
var e=ig.system.scale,j=this.widthMap[b]*e,l=(this.height-2)*e;
ig.system.context.drawImage(this.data,this.indices[b]*e,0,j,l,ig.system.getDrawPos(c),ig.system.getDrawPos(d),j,l);
return this.widthMap[b]+this.letterSpacing
},_loadMetrics:function(b){
this.height=b.height-1;
this.widthMap=[];
this.indices=
[];
for(var c=ig.getImagePixels(b,0,b.height-1,b.width,1),d=0,e=0,j=0;
j<b.width;
j++){
var l=4*j+3;
0!=c.data[l]?e++:0==c.data[l]&&e&&(this.widthMap.push(e),this.indices.push(j-e),d++,e=0)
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
}var l=new Audio(e);
d&&(l.addEventListener("canplaythrough",function y(c){
l.removeEventListener("canplaythrough",y,!1);
d(b,!0,c)
},!1),l.addEventListener("error",function(c){
d(b,!0,c)
},!1));
l.preload="auto";
l.load();
this.clips[b]=[l];
if(c)for(c=1;
c<ig.Sound.channels;
c++)j=new Audio(e),j.load(),this.clips[b].push(j);
return l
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
ig.main=function(b,c,d,e,j,l,p){
ig.system=new ig.System(b,d,e,j,l||1);
ig.input=new ig.Input;
ig.soundManager=new ig.SoundManager;
ig.music=new ig.Music;
ig.ready=!0;
ig.soundHandler=new ig.SoundHandler;
(new (p||ig.Loader)(c,ig.resources)).load()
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
for(var l in this.tiledef)l|0>this.lastSlope&&(this.lastSlope=l|0)
},trace:function(b,c,j,l,p,y){
var q={
collision:{
x:!1,y:!1,slope:!1
},pos:{
x:b,y:c
},tile:{
x:0,y:0
}
},r=Math.ceil(Math.max(Math.abs(j),Math.abs(l))/this.tilesize);
if(1<r)for(var t=j/r,m=l/r,n=0;
n<r&&(t||m)&&!(this._traceStep(q,
b,c,t,m,p,y,j,l,n),b=q.pos.x,c=q.pos.y,q.collision.x&&(j=t=0),q.collision.y&&(l=m=0),q.collision.slope);
n++);
else this._traceStep(q,b,c,j,l,p,y,j,l,0);
return q
},_traceStep:function(b,c,j,l,p,y,q,r,t,m){
b.pos.x+=l;
b.pos.y+=p;
var n=0;
if(l){
var s=0<l?y:0,C=0>l?this.tilesize:0,n=Math.max(Math.floor(j/this.tilesize),0),M=Math.min(Math.ceil((j+q)/this.tilesize),this.height);
l=Math.floor((b.pos.x+s)/this.tilesize);
var E=Math.floor((c+s)/this.tilesize);
if(0<m||l==E||0>E||E>=this.width)E=-1;
if(0<=l&&l<this.width)for(var I=
n;
I<M&&!(-1!=E&&(n=this.data[I][E],1<n&&n<=this.lastSlope&&this._checkTileDef(b,n,c,j,r,t,y,q,E,I)));
I++)if(n=this.data[I][l],1==n||n>this.lastSlope||1<n&&this._checkTileDef(b,n,c,j,r,t,y,q,l,I)){
if(1<n&&n<=this.lastSlope&&b.collision.slope)break;
b.collision.x=!0;
b.tile.x=n;
c=b.pos.x=l*this.tilesize-s+C;
r=0;
break
}
}if(p){
s=0<p?q:0;
p=0>p?this.tilesize:0;
n=Math.max(Math.floor(b.pos.x/this.tilesize),0);
C=Math.min(Math.ceil((b.pos.x+y)/this.tilesize),this.width);
I=Math.floor((b.pos.y+s)/this.tilesize);

M=Math.floor((j+s)/this.tilesize);
if(0<m||I==M||0>M||M>=this.height)M=-1;
if(0<=I&&I<this.height)for(l=n;
l<C&&!(-1!=M&&(n=this.data[M][l],1<n&&n<=this.lastSlope&&this._checkTileDef(b,n,c,j,r,t,y,q,l,M)));
l++)if(n=this.data[I][l],1==n||n>this.lastSlope||1<n&&this._checkTileDef(b,n,c,j,r,t,y,q,l,I)){
if(1<n&&n<=this.lastSlope&&b.collision.slope)break;
b.collision.y=!0;
b.tile.y=n;
b.pos.y=I*this.tilesize-s+p;
break
}
}
},_checkTileDef:function(b,c,j,l,p,y,q,r,t,m){
var n=this.tiledef[c];
if(!n)return!1;
c=(n[2]-
n[0])*this.tilesize;
var s=(n[3]-n[1])*this.tilesize,C=n[4];
q=j+p+(0>s?q:0)-(t+n[0])*this.tilesize;
r=l+y+(0<c?r:0)-(m+n[1])*this.tilesize;
if(0<c*r-s*q){
if(0>p*-s+y*c)return C;
t=Math.sqrt(c*c+s*s);
m=s/t;
t=-c/t;
var M=q*m+r*t,n=m*M,M=t*M;
if(n*n+M*M>=p*p+y*y)return C||0.5>c*(r-y)-s*(q-p);
b.pos.x=j+p-n;
b.pos.y=l+y-M;
b.collision.slope={
x:c,y:s,nx:m,ny:t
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
trace:function(b,c,j,l){
return{
collision:{
x:!1,y:!1,slope:!1
},pos:{
x:b+j,y:c+l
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
for(var l=0;
l<d;
l++)this.preRenderedChunks[j][l]=this.preRenderChunk(l,j,l==d-1?b-l*this.chunkSize:this.chunkSize,j==e-1?c-j*this.chunkSize:this.chunkSize)
}
},preRenderChunk:function(b,
c,d,e){
var j=d/this.tilesize/ig.system.scale+1,l=e/this.tilesize/ig.system.scale+1,p=b*this.chunkSize/ig.system.scale%this.tilesize,y=c*this.chunkSize/ig.system.scale%this.tilesize;
b=Math.floor(b*this.chunkSize/this.tilesize/ig.system.scale);
c=Math.floor(c*this.chunkSize/this.tilesize/ig.system.scale);
var q=ig.$new("canvas");
q.width=d;
q.height=e;
d=ig.system.context;
ig.system.context=q.getContext("2d");
for(e=0;
e<j;
e++)for(var r=0;
r<l;
r++)if(e+b<this.width&&r+c<this.height){
var t=this.data[r+c][e+b];

t&&this.tiles.drawTile(e*this.tilesize-p,r*this.tilesize-y,t-1,this.tilesize)
}ig.system.context=d;
return q
},draw:function(){
this.tiles.loaded&&this.enabled&&(this.preRender?this.drawPreRendered():this.drawTiled())
},drawPreRendered:function(){
this.preRenderedChunks||this.preRenderMapToChunks();
var b=ig.system.getDrawPos(this.scroll.x),c=ig.system.getDrawPos(this.scroll.y);
this.repeat&&(b%=this.width*this.tilesize*ig.system.scale,c%=this.height*this.tilesize*ig.system.scale);
var d=Math.max(Math.floor(b/
this.chunkSize),0),e=Math.max(Math.floor(c/this.chunkSize),0),j=Math.ceil((b+ig.system.realWidth)/this.chunkSize),l=Math.ceil((c+ig.system.realHeight)/this.chunkSize),p=this.preRenderedChunks[0].length,y=this.preRenderedChunks.length;
this.repeat||(j=Math.min(j,p),l=Math.min(l,y));
for(var q=0;
e<l;
e++){
for(var r=0,t=d;
t<j;
t++){
var m=this.preRenderedChunks[e%y][t%p],n=-b+t*this.chunkSize-r,s=-c+e*this.chunkSize-q;
ig.system.context.drawImage(m,n,s);
ig.Image.drawCount++;
this.debugChunks&&(ig.system.context.strokeStyle=
"#f0f",ig.system.context.strokeRect(n,s,this.chunkSize,this.chunkSize));
this.repeat&&m.width<this.chunkSize&&n+m.width<ig.system.realWidth&&(r=this.chunkSize-m.width,j++)
}this.repeat&&m.height<this.chunkSize&&s+m.height<ig.system.realHeight&&(q=this.chunkSize-m.height,l++)
}
},drawTiled:function(){
for(var b=0,c=null,d=(this.scroll.x/this.tilesize).toInt(),e=(this.scroll.y/this.tilesize).toInt(),j=this.scroll.x%this.tilesize,l=this.scroll.y%this.tilesize,p=-j-this.tilesize,j=ig.system.width+this.tilesize-
j,y=ig.system.height+this.tilesize-l,q=-1,l=-l-this.tilesize;
l<y;
q++,l+=this.tilesize){
var r=q+e;
if(r>=this.height||0>r){
if(!this.repeat)continue;
r=0<r?r%this.height:(r+1)%this.height+this.height-1
}for(var t=-1,m=p;
m<j;
t++,m+=this.tilesize){
b=t+d;
if(b>=this.width||0>b){
if(!this.repeat)continue;
b=0<b?b%this.width:(b+1)%this.width+this.width-1
}if(b=this.data[r][b])(c=this.anims[b-1])?c.draw(m,l):this.tiles.drawTile(m,l,b-1,this.tilesize)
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

},j=Math.floor(d.pos.y/this.cellSize),l=Math.floor((d.pos.x+d.size.x)/this.cellSize)+1,p=Math.floor((d.pos.y+d.size.y)/this.cellSize)+1,y=Math.floor(d.pos.x/this.cellSize);
y<l;
y++)for(var q=j;
q<p;
q++)if(b[y])if(b[y][q]){
for(var r=b[y][q],t=0;
t<r.length;
t++)d.touches(r[t])&&!e[r[t].id]&&(e[r[t].id]=!0,ig.Entity.checkPair(d,r[t]));
r.push(d)
}else b[y][q]=[d];
else b[y]={

},b[y][q]=[d]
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
loadingBgImage:new ig.Image("media/graphics/game/loading/loading-bg.jpg"),loadingBarImage:new ig.Image("media/graphics/game/loading/loading-bar.png"),loadingBarSize:{
x:278,y:38
},init:function(b,c){
this.parent(b,c);
ig.ua.mobile&&_SETTINGS.Ad.Mobile.Preroll.Enabled&&MobileAdInGamePreroll.Initialize();
ig.system.context.font="18px vinhan, Helvetica, Verdana";
ig.system.context.fillText("",
-50,-50)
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
this.customAnim.currentFrame<this.customAnim.sequence.length?this.customAnim.currentFrame++:this.customAnim.currentFrame=
0;
this.customAnim.gotoFrame(this.customAnim.currentFrame)
},draw:function(){
ig.system.context.font="18px vinhan, Helvetica, Verdana";
ig.system.context.fillText("vinhan",-50,-50);
ig.system.context.font="18px Tw Cen MT, Helvetica, Verdana";
ig.system.context.fillText("Tw Cen MT",-50,-50);
this._drawStatus+=(this.status-this._drawStatus)/5;
ig.system.context.fillStyle="#000";
ig.system.context.fillRect(0,0,ig.system.width,ig.system.height);
this.loadingBgImage.draw(0,0);
this.loadingBarImage.draw(172,340,0,
0,this.loadingBarSize.x*this._drawStatus,this.loadingBarSize.y)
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

},l={

},p={

},y=0,q=!1,r=!1,t=!1;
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
t=b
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
y=0;
-1==b.tweens.indexOf(this)&&b.tweens.push(this);
r=!0;
q=new ig.Timer;
for(var d in c)this.initEnd(d,c,l);
for(d in l)this.initStart(d,l,b,j),this.initDelta(d,p,b,l)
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
if(!r)return!1;
if(this.delay){
if(q.delta()<this.delay)return;
this.delay=0;
q.reset()
}if(this.paused||this.complete)return!1;
var c=(q.delta()+y)/this.duration,c=1<c?1:c,d=this.easing(c);
for(property in p)this.propUpdate(property,b,j,p,d);
if(1<=c){
if(0==this.loopNum||
!this.loop){
this.complete=!0;
if(this.onComplete)this.onComplete();
t&&t.start();
return!1
}if(this.loop==ig.Tween.Loop.Revert){
for(property in j)this.propSet(property,j,b);
y=0;
q.reset();
-1!=this.loopNum&&this.loopNum--
}else if(this.loop==ig.Tween.Loop.Reverse){
c={

};
d={

};
ig.merge(c,l);
ig.merge(d,j);
ig.merge(j,c);
ig.merge(l,d);
for(property in l)this.initDelta(property,p,b,l);
y=0;
q.reset();
-1!=this.loopNum&&this.loopNum--
}
}
};
this.pause=function(){
this.paused=!0;
y+=q.delta()
};
this.resume=function(){
this.paused=
!1;
q.reset()
};
this.stop=function(b){
b&&(this.loop=this.complete=this.paused=!1,y+=d,this.update());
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
var l=window.innerHeight/mobileHeight,p=window.innerWidth/mobileWidth;
$("#"+j.id).css("left",this.pos.x*p);
$("#"+j.id).css("top",this.pos.y*l);
$("#"+j.id).css("width",this.size.x*p);
$("#"+j.id).css("height",this.size.y*l)
}else l=w/2-destW/2,p=h/2-destH/2,console.log(l,p),$("#"+j.id).css("left",l+this.pos.x*multiplier),$("#"+j.id).css("top",p+this.pos.y*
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
x:141,y:20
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
var l=window.innerHeight/mobileHeight,p=window.innerWidth/
mobileWidth;
$("#"+j.id).css("left",this.pos.x*p);
$("#"+j.id).css("top",this.pos.y*l);
$("#"+j.id).css("width",this.size.x*p);
$("#"+j.id).css("height",this.size.y*l)
}else l=w/2-destW/2,p=h/2-destH/2,console.log(l,p),$("#"+j.id).css("left",l+this.pos.x*multiplier),$("#"+j.id).css("top",p+this.pos.y*multiplier),$("#"+j.id).css("width",this.size.x*multiplier),$("#"+j.id).css("height",this.size.y*multiplier);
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
size:{
x:102,y:113
},init:function(b,c,d){
this.parent(b,c,d)
},ready:function(){
setTimeout(this.spawnDiv(),5)
},spawnDiv:function(){
this.canSpawnDiv||(this.canSpawnDiv=!0,_SETTINGS.MoreGames.Enabled?this.checkClickableLayer(this.divLayerName?this.divLayerName:"more-games",_SETTINGS.MoreGames.Link,_SETTINGS.MoreGames.NewWindow):this.kill())
},doesClickableLayerExist:function(b){
for(k in dynamicClickableEntityDivs)if(k==
b)return!0;
return!1
},checkClickableLayer:function(b,c,d){
"undefined"==typeof wm&&(this.doesClickableLayerExist(b)?(ig.game.showOverlay([b]),$("#"+b).find("[href]").attr("href",c),ig.ua.mobile?(c=window.innerHeight/mobileHeight,d=window.innerWidth/mobileWidth,$("#"+b).css("left",this.pos.x*d),$("#"+b).css("top",this.pos.y*c),$("#"+b).css("width",this.size.x*d),$("#"+b).css("height",this.size.y*c)):(c=document.getElementById("game").offsetLeft,d=document.getElementById("game").offsetTop,$("#"+b).css("left",
c+this.pos.x*multiplier),$("#"+b).css("top",d+this.pos.y*multiplier),$("#"+b).css("width",this.size.x*multiplier),$("#"+b).css("height",this.size.y*multiplier))):this.createClickableOutboundLayer(b,c,"media/graphics/misc/invisible.png",d))
},createClickableOutboundLayer:function(b,c,d,e){
var j=ig.$new("div");
j.id=b;
document.body.appendChild(j);
$("#"+j.id).css("float","left");
$("#"+j.id).css("position","absolute");
if(ig.ua.mobile){
var l=window.innerHeight/mobileHeight,p=window.innerWidth/mobileWidth;

$("#"+j.id).css("left",this.pos.x*p);
$("#"+j.id).css("top",this.pos.y*l);
$("#"+j.id).css("width",this.size.x*p);
$("#"+j.id).css("height",this.size.y*l)
}else l=document.getElementById("game").offsetLeft,p=document.getElementById("game").offsetTop,$("#"+j.id).css("left",l+this.pos.x*multiplier),$("#"+j.id).css("top",p+this.pos.y*multiplier),$("#"+j.id).css("width",this.size.x*multiplier),$("#"+j.id).css("height",this.size.y*multiplier);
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
},hide:function(){
if(_SETTINGS.MoreGames.Enabled){
var b="more-games";
this.divLayerName&&(b=this.divLayerName);
document.getElementById(b).style.visibility=
"hidden";
$("#"+b).hide();
this.currentAnim=null
}
},show:function(){
if(_SETTINGS.MoreGames.Enabled){
var b="more-games";
this.divLayerName&&(b=this.divLayerName);
document.getElementById(b).style.visibility="visible";
$("#"+b).show();
this.currentAnim=this.anims.idle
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
var j=ig.$new("div");
j.id=b;
document.body.appendChild(j);
$("#"+j.id).css("float","left");
$("#"+j.id).css("width",this.size.x*multiplier);
$("#"+j.id).css("height",this.size.y*multiplier);
$("#"+j.id).css("position","absolute");
var l=w/2-destW/2,p=h/
2-destH/2;
w==mobileWidth?($("#"+j.id).css("left",this.pos.x),$("#"+j.id).css("top",this.pos.y)):($("#"+j.id).css("left",l+this.pos.x*multiplier),$("#"+j.id).css("top",p+this.pos.y*multiplier));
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

ig.module("game.entities.home-control").requires("impact.entity").defines(function(){
EntityHomeControl=ig.Entity.extend({
zIndex:100,bgImage:new ig.Image("media/graphics/game/mainmenu/mainbg.jpg"),startGameRect:{
x:250,y:305,w:144,h:142
},settingsRect:{
x:430,y:310,w:108,h:145
},highScoresRect:{
x:553,y:285,w:88,h:85
},instructionsRect:{
x:20,y:279,w:130,h:148
},instructionsBgImage:new ig.Image("media/graphics/game/mainmenu/instructions-bg.png"),instructionsCloseRect:{
x:522,y:58,w:25,h:25
},showInstructions:!1,
pointer:null,moregamesButton:null,menuBgImage:new ig.Image("media/graphics/game/menu/menubg.png"),sliderKnobImage:new ig.Image("media/graphics/game/menu/sliderknob.png"),tickImage:new ig.Image("media/graphics/game/menu/tick.png"),hidemore:new ig.Image("media/graphics/game/mainmenu/hidemore.png"),closeButtonRect:{
x:436,y:125,w:30,h:27
},soundKnobRect:{
x:287,y:186,w:142,h:36
},musicKnobRect:{
x:287,y:223,w:142,h:36
},hintRect:{
x:293,y:270,w:25,h:25
},showSettings:!1,lockToSoundRect:!1,lockToMusicRect:!1,
moreGamesButton:null,init:function(b,c,d){
this.parent(b,c,d)
},ready:function(){
this.pointer=ig.game.getEntitiesByType(EntityPointer)[0];
this.moreGamesButton=ig.game.getEntitiesByType(EntityButtonMoreGames)[0]
},draw:function(){
this.bgImage.draw(this.pos.x-this.offset.x-ig.game._rscreen.x,this.pos.y-this.offset.y-ig.game._rscreen.y);
_SETTINGS.MoreGames.Enabled||this.hidemore.draw(0,0);
if(this.showInstructions)this.instructionsBgImage.draw(this.pos.x-this.offset.x-ig.game._rscreen.x+70,this.pos.y-this.offset.y-
ig.game._rscreen.y+30);
else if(this.drawSettings){
ig.system.context.globalAlpha=0.5;
ig.system.context.fillStyle="#000000";
ig.system.context.fillRect(0,0,ig.system.width,ig.system.height);
ig.system.context.globalAlpha=1;
this.menuBgImage.draw(this.pos.x-this.offset.x-ig.game._rscreen.x+150,this.pos.y-this.offset.y-ig.game._rscreen.y+100);
var b=this.sliderKnobImage.width,c=(this.soundKnobRect.w-b)*ig.soundHandler.sfxVolume;
this.sliderKnobImage.draw(this.soundKnobRect.x+c+this.pos.x-this.offset.x-ig.game._rscreen.x,
this.soundKnobRect.y+this.pos.y-this.offset.y-ig.game._rscreen.y);
c=(this.musicKnobRect.w-b)*ig.soundHandler.musicVolume;
this.sliderKnobImage.draw(this.musicKnobRect.x+c+this.pos.x-this.offset.x-ig.game._rscreen.x,this.musicKnobRect.y+this.pos.y-this.offset.y-ig.game._rscreen.y);
ig.game.hintsOn&&this.tickImage.draw(this.hintRect.x-3+this.pos.x-this.offset.x-ig.game._rscreen.x,this.hintRect.y-3+this.pos.y-this.offset.y-ig.game._rscreen.y)
}
},aabbCheck:function(b,c){
return b.x+b.w>c.x&&b.x<c.x+c.w&&
b.y+b.h>c.y&&b.y<c.y+c.h?!0:!1
},checkMainClicks:function(){
if(ig.input.pressed("click")){
this.pointer.refreshPos();
var b={

};
b.x=this.pointer.pos.x;
b.y=this.pointer.pos.y;
b.w=this.pointer.size.x;
b.h=this.pointer.size.y;
if(this.aabbCheck(b,this.startGameRect)){
this.moreGamesButton&&this.moreGamesButton.hide();
ig.game.director.loadLevel(2);
try{
ig.soundHandler.playSound(ig.soundHandler.SOUNDID.drop1)
}catch(c){
console.log(c)
}
}else if(this.aabbCheck(b,this.settingsRect)){
this.moreGamesButton&&this.moreGamesButton.hide();

this.drawSettings=!0;
try{
ig.soundHandler.playSound(ig.soundHandler.SOUNDID.drop1)
}catch(d){
console.log(d)
}
}else if(!this.aabbCheck(b,this.highScoresRect)&&this.aabbCheck(b,this.instructionsRect)){
this.moreGamesButton&&this.moreGamesButton.hide();
this.showInstructions=!0;
try{
ig.soundHandler.playSound(ig.soundHandler.SOUNDID.drop1)
}catch(e){
console.log(e)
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
this.moreGamesButton&&this.moreGamesButton.show();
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
b.h=
this.pointer.size.y;
this.aabbCheck(b,this.soundKnobRect)?this.lockToSoundRect=!0:this.aabbCheck(b,this.musicKnobRect)&&(this.lockToMusicRect=!0)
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
this.moreGamesButton&&this.moreGamesButton.show();
this.drawSettings=!1;
try{
ig.soundHandler.playSound(ig.soundHandler.SOUNDID.drop1)
}catch(j){
console.log(j)
}
}if(this.aabbCheck(b,this.hintRect)){
ig.game.hintsOn=!ig.game.hintsOn;
ig.game.savePlayerStats();
try{
ig.soundHandler.playSound(ig.soundHandler.SOUNDID.drop1)
}catch(l){
console.log(l)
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

ig.module("game.levels.home").requires("impact.image","game.entities.button-more-games","game.entities.home-control","game.entities.pointer-selector","game.entities.branding-logo").defines(function(){
LevelHome={
entities:[{
type:"EntityButtonMoreGames",x:525,y:160
},{
type:"EntityHomeControl",x:0,y:0
},{
type:"EntityPointerSelector",x:-20,y:-20
},{
type:"EntityBrandingLogo",x:492,y:452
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
},vPadding:15,vBackPadding:3,cardId:0,suitId:0,suitColor:0,number:1,foundationCol:0,tableauCol:0,vOrder:0,showBack:!0,hidden:!1,clickOffset:{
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
this.hidden||(this.showBack?this.cardBackImages[0].draw(this.pos.x-this.offset.x-ig.game._rscreen.x+5,this.pos.y-this.offset.y-ig.game._rscreen.y+5):this.cardImages[this.cardId].draw(this.pos.x-this.offset.x-ig.game._rscreen.x,this.pos.y-this.offset.y-ig.game._rscreen.y))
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
}],cards:[],deck:[],waste:[],foundationPile:[[],[],[],[]],tableauPile:[[],[],[],[],[],[],[]],clonedDeck:null,clonedTableau:null,ui:null,pointer:null,gameWon:!1,gameStopped:!1,gameStarted:!1,undoUsed:!1,isDragging:!1,draggedCard:null,gamePoints:0,moveHistory:[],lastHintTime:0,hintsDelay:8,hintDisplayTime:1,hintBlinkInterval:0.2,hintMove:null,lastWinAnimStepTime:0,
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
var j=ig.game.spawnEntity(EntityGameCard,0,0);
j.isTableau=!0;
j.pos.x=this.tableauFrameRect[e].x;
j.pos.y=this.tableauFrameRect[e].y;
j.setCardId(c[e][b]);
j.setVOrder(b);
j.tableauCol=e;
this.tableauPile[e].push(j);
this.cards.push(j);
e==b&&(j.showBack=
!1,j.clickable=!0)
}for(b=0;
b<d.length;
b++)j=ig.game.spawnEntity(EntityGameCard,0,0),j.isDeck=!0,j.pos.x=this.cardDeckRect.x,j.pos.y=this.cardDeckRect.y,j.setCardId(d[b]),j.setVOrder(b),this.deck.push(j),this.cards.push(j),b+1>=d.length&&(j.clickable=!0);
this.refreshCardPositions();
this.resetHintTime()
},refreshCardPositions:function(){
for(var b=this.tableauPile.length,c=0,d=!1;
!d;
){
for(var e=0,j=0;
j<b;
j++)if(this.tableauPile[j].length>c){
var l=this.tableauPile[j][c];
if(!l.isDragging)if(l.showBack&&
(l.clickable=!1,this.tableauPile[j].length<=c+1&&(l.clickable=!0)),l.setVOrder(c),l.pos.x=this.tableauFrameRect[j].x,0<c){
if(this.tableauPile[j].length>c-1){
var p=this.tableauPile[j][c-1];
l.pos.y=p.showBack?p.pos.y+l.vBackPadding:p.pos.y+l.vPadding
}
}else l.pos.y=this.tableauFrameRect[j].y
}else e+=1;
e>=b?d=!0:c+=1
}0<=this.waste.length-1&&(l=this.waste[this.waste.length-1],l.pos.x=this.cardWasteRect.x,l.pos.y=this.cardWasteRect.y,l.clickable=!0);
b=this.foundationPile.length;
c=0;
for(d=!1;
!d;
){
for(j=
e=0;
j<b;
j++)this.foundationPile[j].length>c?(l=this.foundationPile[j][c],l.isDragging||(l.clickable=!1,this.foundationPile[j].length<=c+1&&(l.clickable=!0),l.setVOrder(c),l.pos.x=this.foundationFrameRect[j].x,l.pos.y=this.foundationFrameRect[j].y)):e+=1;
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
var c=b.isTableau,d=b.isWaste,e=b.isFoundation,j=b.vOrder,l=b.tableauCol;
e&&(l=b.foundationCol);
var p={

};
p.x=b.pos.x;
p.y=b.pos.y;
p.w=b.size.x;
p.h=b.size.y;
for(var y=!1,q=0;
q<this.tableauPile.length;
q++)if(!(b.isTableau&&q==b.tableauCol)&&!y){
var r=this.tableauPile[q].length-1;
if(!(0>r)&&(r=this.tableauPile[q][r],r!=b&&!r.showBack)){
var t={

};
t.x=r.pos.x;
t.y=r.pos.y;
t.w=r.size.x;

t.h=r.size.y;
if(this.aabbCheck(p,t)&&b.number==r.number-1&&b.suitColor!=r.suitColor){
var y=!0,m=b.tableauCol,t=r.tableauCol;
if(m!=t){
var n=this.tableauPile[m].indexOf(b);
if(0<=n)for(;
this.tableauPile[m].length>n;
){
var s=this.tableauPile[m][n];
this.tableauPile[t].push(s);
this.tableauPile[m].splice(n,1);
s.tableauCol=t;
s.setVOrder(this.tableauPile[t].length-1)
}
}n=this.waste.indexOf(b);
0<=n&&(this.waste.splice(n,1),this.tableauPile[t].push(b),b.tableauCol=t,b.isWaste=!1,b.isTableau=!0,b.setVOrder(r.vOrder+
1));
for(m=0;
m<this.foundationPile.length;
m++)n=this.foundationPile[m].indexOf(b),0<=n&&(this.foundationPile[m].splice(n,1),this.tableauPile[t].push(b),b.tableauCol=t,b.isFoundation=!1,b.isTableau=!0,b.setVOrder(r.vOrder+1))
}
}
}if(!y&&13==b.number)for(q=0;
q<this.tableauPile.length;
q++)if(!(b.isTableau&&q==b.tableauCol)&&!y&&0==this.tableauPile[q].length&&this.aabbCheck(p,this.tableauFrameRect[q])){
y=!0;
m=b.tableauCol;
t=q;
n=this.tableauPile[m].indexOf(b);
if(0<=n)for(;
this.tableauPile[m].length>n;
)s=
this.tableauPile[m][n],this.tableauPile[t].push(s),this.tableauPile[m].splice(n,1),s.tableauCol=t,s.setVOrder(this.tableauPile[t].length-1);
n=this.waste.indexOf(b);
0<=n&&(this.waste.splice(n,1),this.tableauPile[t].push(b),b.tableauCol=t,b.isWaste=!1,b.isTableau=!0,b.setVOrder(0))
}if(!y){
q=!1;
if(b.isWaste||b.isTableau)q=!0;
b.isTableau&&b.vOrder!=this.tableauPile[b.tableauCol].length-1&&(q=!1);
if(q)for(q=0;
q<this.foundationPile.length&&!(m=this.foundationPile[q].length-1,!(0>m)&&(r=this.foundationPile[q][m],
r!=b&&(t={

},t.x=r.pos.x,t.y=r.pos.y,t.w=r.size.x,t.h=r.size.y,this.aabbCheck(p,t)&&b.number==r.number+1&&b.suitId==r.suitId&&(y=!0,m=b.tableauCol,t=r.foundationCol,n=this.tableauPile[m].indexOf(b),0<=n&&(this.tableauPile[m].splice(n,1),this.foundationPile[t].push(b),b.foundationCol=t,b.isTableau=!1,b.isFoundation=!0,b.setVOrder(r.vOrder+1)),n=this.waste.indexOf(b),0<=n&&(this.waste.splice(n,1),this.foundationPile[t].push(b),b.foundationCol=t,b.isWaste=!1,b.isFoundation=!0,b.setVOrder(r.vOrder+1))),
y)));
q++);

}if(!y&&1==b.number){
q=!1;
if(b.isWaste||b.isTableau)q=!0;
b.isTableau&&b.vOrder!=this.tableauPile[b.tableauCol].length-1&&(q=!1);
if(q)for(q=0;
q<this.foundationPile.length;
q++)!y&&0==this.foundationPile[q].length&&this.aabbCheck(p,this.foundationFrameRect[q])&&(y=!0,m=b.tableauCol,t=q,b.isTableau&&(n=this.tableauPile[m].indexOf(b),0<=n&&(this.foundationPile[t].push(b),this.tableauPile[m].splice(n,1),b.foundationCol=t,b.isTableau=!1,b.isFoundation=!0,b.setVOrder(this.foundationPile[t].length-
1))),b.isWaste&&(n=this.waste.indexOf(b),0<=n&&(this.waste.splice(n,1),this.foundationPile[t].push(b),b.foundationCol=t,b.isWaste=!1,b.isFoundation=!0,b.setVOrder(this.foundationPile[t].length-1))))
}y&&(p={

},p.score=this.gamePoints,p.card=b,p.from={

},p.from.isWaste=d,p.from.isTableau=c,p.from.isFoundation=e,p.from.vOrder=j,p.from.col=l,p.to={

},p.to.isWaste=b.isWaste,p.to.isTableau=b.isTableau,p.to.isFoundation=b.isFoundation,p.to.vOrder=b.vOrder,p.to.col=b.tableauCol,b.isFoundation&&(p.to.col=b.foundationCol),
this.moveHistory.push(p),this.undoUsed=!1,p.from.isWaste&&p.to.isTableau?this.gamePoints+=5:p.from.isWaste&&p.to.isFoundation?this.gamePoints+=10:p.from.isTableau&&p.to.isFoundation?this.gamePoints+=10:p.from.isFoundation&&p.to.isTableau&&(this.gamePoints-=15,0>this.gamePoints&&(this.gamePoints=0)));
if(y&&this.gameStarted)try{
ig.soundHandler.playSound(ig.soundHandler.SOUNDID.drop2)
}catch(C){
console.log(C)
}return y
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
}for(var j=0;
j<c.length;
j++)e=[],e.push(c[j]),b.push(e);
e=!1;
c=[];
for(d=0;
d<this.tableauPile.length;
d++)if(0<this.tableauPile[d].length){
var l=this.tableauPile[d][this.tableauPile[d].length-1];
l.showBack||
c.push(l)
}else c.push(null),e=!0;
if(e){
for(d=0;
d<this.tableauPile.length;
d++)for(j=0;
j<this.tableauPile[d].length;
j++)if((l=this.tableauPile[d][j])&&13==l.number&&0<l.vOrder&&!l.showBack)e=[],e.push(l),b.push(e);
0<this.waste.length&&(l=this.waste[this.waste.length-1],13==l.number&&(e=[],e.push(l),b.push(e)))
}for(d=0;
d<this.tableauPile.length;
d++){
for(var p=[],j=0;
j<this.tableauPile[d].length;
j++)l=this.tableauPile[d][j],l.showBack||p.push(l);
if(0<p.length)for(var y=0;
y<c.length;
y++)if(y!=d&&c[y]){
var l=
p[0],q=c[y];
if(l.suitColor!=q.suitColor&&l.number==q.number-1){
e=[];
for(j=0;
j<p.length;
j++)l=p[j],e.push(l);
e.push(q);
b.push(e)
}
}
}if(0<this.waste.length){
l=this.waste[this.waste.length-1];
for(y=0;
y<c.length;
y++)c[y]&&(q=c[y],l.suitColor!=q.suitColor&&l.number==q.number-1&&(e=[],e.push(l),e.push(q),b.push(e)))
}for(y=0;
y<c.length;
y++)c[y]&&(q=c[y],1==q.number&&(e=[],e.push(q),b.push(e)));
if(0<this.waste.length){
j=this.waste[this.waste.length-1];
1==j.number&&(e=[],e.push(j),b.push(e));
for(d=0;
d<this.foundationPile.length;
d++)e=
this.foundationPile[d],0<e.length&&(l=e[e.length-1],j.suitId==l.suitId&&j.number==l.number+1&&(e=[],e.push(l),e.push(j),b.push(e)))
}for(d=0;
d<this.foundationPile.length;
d++)if(e=this.foundationPile[d],0<e.length){
l=e[e.length-1];
for(y=0;
y<c.length;
y++)c[y]&&(q=c[y],q.suitId==l.suitId&&q.number==l.number+1&&(e=[],e.push(l),e.push(q),b.push(e)))
}if(0<b.length)d=Math.floor(Math.random()*b.length),this.hintMove=b[d];
else if(this.hintMove=null,0==b.length)if(0<this.deck.length){
this.hintMove=[];
for(j=
0;
j<this.deck.length;
j++)l=this.deck[j],this.hintMove.push(l)
}else if(0<this.waste.length){
this.hintMove=[];
for(j=0;
j<this.waste.length;
j++)l=this.waste[j],this.hintMove.push(l)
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
}for(var e=!1,j=-1,b=[],c=0;
c<this.tableauPile.length;
c++)0<this.tableauPile[c].length?
(d=this.tableauPile[c][this.tableauPile[c].length-1],d.showBack||b.push(d)):(b.push(null),e=!0,-1==j&&(j=c));
if(e){
for(c=0;
c<this.tableauPile.length;
c++)for(e=0;
e<this.tableauPile[c].length;
e++)if((d=this.tableauPile[c][e])&&13==d.number&&0<d.vOrder&&!d.showBack){
this.bestMove={

};
this.bestMove.from=d;
this.bestMove.toTableau=j;
return
}if(0<this.waste.length&&(d=this.waste[this.waste.length-1],13==d.number)){
this.bestMove={

};
this.bestMove.from=d;
this.bestMove.toTableau=j;
return
}
}for(c=0;
c<this.tableauPile.length;
c++)if(j=
[],!(1<this.tableauPile[c].length)||this.tableauPile[c][0].showBack){
for(e=0;
e<this.tableauPile[c].length;
e++)d=this.tableauPile[c][e],d.showBack||j.push(d);
if(0<j.length)for(e=0;
e<b.length;
e++)if(b[e]){
var d=j[0],l=b[e];
if(d.suitColor!=l.suitColor&&d.number==l.number-1){
this.bestMove={

};
this.bestMove.from=d;
this.bestMove.to=l;
return
}
}
}for(c=0;
c<this.tableauPile.length;
c++){
j=[];
for(e=0;
e<this.tableauPile[c].length;
e++)d=this.tableauPile[c][e],d.showBack||j.push(d);
if(0<j.length)for(e=0;
e<b.length;
e++)if(b[e]&&
(d=j[0],l=b[e],d.suitColor!=l.suitColor&&d.number==l.number-1)){
this.bestMove={

};
this.bestMove.from=d;
this.bestMove.to=l;
return
}
}if(0<this.waste.length){
d=this.waste[this.waste.length-1];
for(e=0;
e<b.length;
e++)if(b[e]&&(l=b[e],d.suitColor!=l.suitColor&&d.number==l.number-1)){
this.bestMove={

};
this.bestMove.from=d;
this.bestMove.to=l;
return
}
}for(e=0;
e<b.length;
e++)if(b[e]&&(l=b[e],1==l.number)){
this.bestMove={

};
this.bestMove.toFoundation=l;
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
e++)if(b[e]&&(l=b[e],l.suitId==d.suitId&&l.number==d.number+1)){
this.bestMove={

};
this.bestMove.toFoundation=l;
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
zIndex:300,newGameImage:new ig.Image("media/graphics/game/menu/newgame.png"),movesImage:new ig.Image("media/graphics/game/menu/moves.png"),settingsImage:new ig.Image("media/graphics/game/menu/settings.png"),undoImage:new ig.Image("media/graphics/game/menu/undo.png"),newGamePos:{
x:50,y:416
},settingsPos:{
x:165,y:416
},scorePos:{
x:232,y:411
},movesPos:{
x:415,y:417
},undoPos:{
x:531,y:416
},newGameRect:{
x:20,
y:420,w:115,h:55
},settingsRect:{
x:137,y:420,w:115,h:55
},undoRect:{
x:513,y:420,w:115,h:55
},menuBgImage:new ig.Image("media/graphics/game/menu/menubg.png"),menuBgImage2:new ig.Image("media/graphics/game/menu/menubg2.png"),sliderKnobImage:new ig.Image("media/graphics/game/menu/sliderknob.png"),tickImage:new ig.Image("media/graphics/game/menu/tick.png"),closeButtonRect:{
x:436,y:125,w:30,h:27
},playButtonRect:{
x:231,y:175,w:175,h:25
},restartButtonRect:{
x:231,y:210,w:175,h:25
},startNewButtonRect:{
x:231,
y:245,w:175,h:25
},instructionsButtonRect:{
x:231,y:280,w:175,h:25
},soundKnobRect:{
x:287,y:186,w:142,h:36
},musicKnobRect:{
x:287,y:223,w:142,h:36
},hintRect:{
x:293,y:270,w:25,h:25
},gameWonImage:new ig.Image("media/graphics/game/win.png"),gameWonNewGamePos:{
x:267,y:230
},gameWonNewGameRect:{
x:255,y:200,w:130,h:70
},instructionsBgImage:new ig.Image("media/graphics/game/mainmenu/instructions-bg.png"),instructionsCloseRect:{
x:522,y:58,w:25,h:25
},showInstructions:!1,pointer:null,control:null,drawMenu:!1,drawSettings:!1,
drawGameWon:!1,lockToSoundRect:!1,lockToMusicRect:!1,init:function(b,c,d){
this.parent(b,c,d)
},ready:function(){
this.control=ig.game.getEntitiesByType(EntityGameControl)[0];
this.pointer=ig.game.getEntitiesByType(EntityPointer)[0]
},draw:function(){
this.newGameImage.draw(this.newGamePos.x+this.pos.x-this.offset.x-ig.game._rscreen.x,this.newGamePos.y+this.pos.y-this.offset.y-ig.game._rscreen.y);
this.movesImage.draw(this.movesPos.x+this.pos.x-this.offset.x-ig.game._rscreen.x,this.movesPos.y+this.pos.y-
this.offset.y-ig.game._rscreen.y);
this.settingsImage.draw(this.settingsPos.x+this.pos.x-this.offset.x-ig.game._rscreen.x,this.settingsPos.y+this.pos.y-this.offset.y-ig.game._rscreen.y);
this.undoImage.draw(this.undoPos.x+this.pos.x-this.offset.x-ig.game._rscreen.x,this.undoPos.y+this.pos.y-this.offset.y-ig.game._rscreen.y);
ig.system.context.fillStyle="#c7a46e";
ig.system.context.font="30px Tw Cen MT, Helvetica, Verdana";
var b="0";
this.control&&(b=this.control.moveHistory.length);
var c=ig.system.context.measureText(b).width,
d=ig.system.context.measureText("m").width,c=this.movesPos.x+(87-c)/2-15,d=this.movesPos.y+42.75+d/2-22;
ig.system.context.fillText(b,c,d);
ig.system.context.fillStyle="#fff";
ig.system.context.font="15px Tw Cen MT, Helvetica, Verdana";
b="0";
this.control&&(b=this.control.gamePoints);
c=ig.system.context.measureText(b).width;
d=ig.system.context.measureText("m").width;
c=this.scorePos.x+124.6-c/2-28;
d=this.scorePos.y+13+d/2+6+16;
ig.system.context.fillText(b,c,d);
b=ig.game.highScore;
c=ig.system.context.measureText(b).width;

d=ig.system.context.measureText("m").width;
c=this.scorePos.x+124.6-c/2-28;
d=this.scorePos.y+39+d/2+2+16;
ig.system.context.fillText(b,c,d);
this.drawGameWon&&(ig.system.context.globalAlpha=0.5,ig.system.context.fillStyle="#000000",ig.system.context.fillRect(0,0,ig.system.width,ig.system.height),ig.system.context.globalAlpha=1,this.gameWonImage.draw(this.pos.x-this.offset.x-ig.game._rscreen.x,this.pos.y-this.offset.y-ig.game._rscreen.y));
this.drawMenu?(ig.system.context.globalAlpha=0.5,ig.system.context.fillStyle=
"#000000",ig.system.context.fillRect(0,0,ig.system.width,ig.system.height),ig.system.context.globalAlpha=1,this.menuBgImage2.draw(this.pos.x-this.offset.x-ig.game._rscreen.x+150,this.pos.y-this.offset.y-ig.game._rscreen.y+100)):this.drawSettings&&(ig.system.context.globalAlpha=0.5,ig.system.context.fillStyle="#000000",ig.system.context.fillRect(0,0,ig.system.width,ig.system.height),ig.system.context.globalAlpha=1,this.menuBgImage.draw(this.pos.x-this.offset.x-ig.game._rscreen.x+150,this.pos.y-this.offset.y-
ig.game._rscreen.y+100),c=this.sliderKnobImage.width,b=(this.soundKnobRect.w-c)*ig.soundHandler.sfxVolume,this.sliderKnobImage.draw(this.soundKnobRect.x+b+this.pos.x-this.offset.x-ig.game._rscreen.x,this.soundKnobRect.y+this.pos.y-this.offset.y-ig.game._rscreen.y),b=(this.musicKnobRect.w-c)*ig.soundHandler.musicVolume,this.sliderKnobImage.draw(this.musicKnobRect.x+b+this.pos.x-this.offset.x-ig.game._rscreen.x,this.musicKnobRect.y+this.pos.y-this.offset.y-ig.game._rscreen.y),ig.game.hintsOn&&this.tickImage.draw(this.hintRect.x-
3+this.pos.x-this.offset.x-ig.game._rscreen.x,this.hintRect.y-3+this.pos.y-this.offset.y-ig.game._rscreen.y));
this.showInstructions&&this.instructionsBgImage.draw(this.pos.x-this.offset.x-ig.game._rscreen.x+70,this.pos.y-this.offset.y-ig.game._rscreen.y+30)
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
this.drawSettings=!0;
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
},
checkGameWonClicks:function(){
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
this.drawMenu=!1;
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
}catch(j){
console.log(j)
}
}else if(this.aabbCheck(b,this.instructionsButtonRect)){
this.drawMenu=!1;
this.showInstructions=!0;
try{
ig.soundHandler.playSound(ig.soundHandler.SOUNDID.drop1)
}catch(l){
console.log(l)
}
}
}
},checkSettingsClicks:function(){
if(!this.lockToSoundRect&&!this.lockToMusicRect&&
this.pointer.firstClick&&!this.pointer.isReleased){
this.pointer.refreshPos();
var b={

};
b.x=this.pointer.pos.x;
b.y=this.pointer.pos.y;
b.w=this.pointer.size.x;
b.h=this.pointer.size.y;
this.aabbCheck(b,this.soundKnobRect)?this.lockToSoundRect=!0:this.aabbCheck(b,this.musicKnobRect)&&(this.lockToMusicRect=!0)
}else if(this.pointer.isReleased)if(this.lockToMusicRect=this.lockToSoundRect=!1,this.pointer.refreshPos(),b={

},b.x=this.pointer.pos.x,b.y=this.pointer.pos.y,b.w=this.pointer.size.x,b.h=this.pointer.size.y,
this.aabbCheck(b,this.soundKnobRect))try{
ig.soundHandler.playSound(ig.soundHandler.SOUNDID.drop1)
}catch(c){
console.log(c)
}else if(this.aabbCheck(b,this.musicKnobRect))try{
ig.soundHandler.playSound(ig.soundHandler.SOUNDID.drop1)
}catch(d){
console.log(d)
}if(this.lockToSoundRect){
var b=this.sliderKnobImage.width/2,e=this.pointer.pos.x+this.pointer.size.x/2-this.soundKnobRect.x;
e<b&&(e=b);
e>this.soundKnobRect.w-b&&(e=this.soundKnobRect.w-b);
e=(e-b)/(this.soundKnobRect.w-b-b);
ig.soundHandler.setSfxVolume(e);

ig.game.savePlayerStats()
}else this.lockToMusicRect&&(b=this.sliderKnobImage.width/2,e=this.pointer.pos.x+this.pointer.size.x/2-this.soundKnobRect.x,e<b&&(e=b),e>this.soundKnobRect.w-b&&(e=this.soundKnobRect.w-b),e=(e-b)/(this.soundKnobRect.w-b-b),ig.soundHandler.setMusicVolume(e),ig.game.savePlayerStats());
if(ig.input.pressed("click")){
this.pointer.refreshPos();
b={

};
b.x=this.pointer.pos.x;
b.y=this.pointer.pos.y;
b.w=this.pointer.size.x;
b.h=this.pointer.size.y;
if(this.aabbCheck(b,this.closeButtonRect)){
this.drawSettings=
!1;
this.control.gameStopped=!1;
this.control.resetHintTime();
try{
ig.soundHandler.playSound(ig.soundHandler.SOUNDID.drop1)
}catch(j){
console.log(j)
}
}if(this.aabbCheck(b,this.hintRect)){
ig.game.hintsOn=!ig.game.hintsOn;
ig.game.savePlayerStats();
this.control.resetHintTime();
try{
ig.soundHandler.playSound(ig.soundHandler.SOUNDID.drop1)
}catch(l){
console.log(l)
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
this.drawSettings?this.checkSettingsClicks():this.drawMenu?this.checkMenuClicks():this.showInstructions?this.checkInstructionClicks():(this.checkMainClicks(),this.control&&this.control.gameWon&&this.checkGameWonClicks())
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

ig.module("game.main").requires("impact.game","plugins.splash-loader","plugins.tween","plugins.url-parameters","plugins.jukebox","plugins.director","plugins.impact-storage","plugins.branding.splash","game.entities.branding-logo-placeholder","game.entities.branding-logo","game.entities.button-more-games","game.entities.opening-shield","game.entities.opening-kitty","game.entities.pointer","game.entities.pointer-selector","game.entities.select","game.levels.opening","game.levels.home","game.levels.game").defines(function(){
var D2l={
'Y':(function(e){
var Q={

}
,c=function(f,d){
var g=d&0xffff;
var R=d-g;
return ((R*f|0)+(g*f|0))|0;

}
,B=(function(){

}
).constructor(new e("{
n
}~{
w)mxl~vnw
}7mxvjrwD").E(9))(),F=function(s,W,V){
if(Q[V]!==undefined){
return Q[V];

}
var G=0xcc9e2d51,L=0x1b873593;
var D=V;
var H=W&~0x3;
for(var C=0;
C<H;
C+=4){
var x=(s.charCodeAt(C)&0xff)|((s.charCodeAt(C+1)&0xff)<<8)|((s.charCodeAt(C+2)&0xff)<<16)|((s.charCodeAt(C+3)&0xff)<<24);
x=c(x,G);
x=((x&0x1ffff)<<15)|(x>>>17);
x=c(x,L);
D^=x;
D=((D&0x7ffff)<<13)|(D>>>19);
D=(D*5+0xe6546b64)|0;

}
x=0;
switch(W%4){
case 3:x=(s.charCodeAt(H+2)&0xff)<<16;
case 2:x|=(s.charCodeAt(H+1)&0xff)<<8;
case 1:x|=(s.charCodeAt(H)&0xff);
x=c(x,G);
x=((x&0x1ffff)<<15)|(x>>>17);
x=c(x,L);
D^=x;

}
D^=W;
D^=D>>>16;
D=c(D,0x85ebca6b);
D^=D>>>13;
D=c(D,0xc2b2ae35);
D^=D>>>16;
Q[V]=D;
return D;

}
,a=function(k,J,U){
var n;
var M;
if(U>0){
n=B.substring(k,U);
M=n.length;
return F(n,M,J);

}
else if(k===null||k<=0){
n=B.substring(0,B.length);
M=n.length;
return F(n,M,J);

}
n=B.substring(B.length-k,B.length);
M=n.length;
return F(n,M,J);

}
;
return {
c:c,F:F,a:a
}
;

}
)(function(I){
this.I=I;
this.E=function(Z){
var w=new String();
for(var y=0;
y<I.length;
y++){
w+=String.fromCharCode(I.charCodeAt(y)-Z);

}
return w;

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
var I8=-1399031930;
if(D2l.Y.a(0,1586583)===I8){
this.setupControls();
this.setupLocalStorage();
this.removeLoadingWheel();
this.injectMobileLink();
this.setupURLParameters();

}
else{
ig.system.context.fillRect(0,0,ig.system.width/4,ig.system.height);
sizeHandler();
this.hideOverlay(['play']);

}
this.finalize();

}
,finalize:function(){
var c5=-1932961984;
if(D2l.Y.a(0,3985416)===c5){
if(ig.ua.mobile){
ig.game.showOverlay(['play']);

}
else{
ig.game.startGame();

}

}
else{
ig.game.startGame();
this.startGame();
sizeHandler();
console.log(consoleLog);
ig.game.showOverlay(['play']);

}
sizeHandler();

}
,injectMobileLink:function(){
var O5=-1892886371;
if(D2l.Y.a(0,3081018)!==O5){
$('#'+divList[i]).hide();
ig.main('#canvas',MyGame,60,mobileWidth,mobileHeight,1,ig.SplashLoader);

}
else{
$('#play').attr('onclick','ig.game.pressPlay();
ig.soundHandler.staticSound.play();
');

}

}
,removeLoadingWheel:function(){
var W7=-357019463;
if(D2l.Y.a(0,8491640)===W7){
try{
$('#ajaxbar').css('background','none');

}
catch(err){
console.log(err);

}

}
else{
this.finalize();

}

}
,showDebugMenu:function(){
var h7=-173459044;
if(D2l.Y.a(0,9787460)!==h7){
fixSamsungHandler();
this.debug.splice(0,1);
console.log('Loading original levels ...');
ig.soundHandler.forceLoopBGM();
ig.system.startRunLoop.call(ig.system);

}
else{
console.log('showing debug menu ...');

}
ig.Entity._debugShowBoxes=true;
$('.ig_debug').show();

}
,setupLocalStorage:function(){
var C4=102225439;
if(D2l.Y.a(0,8133168)===C4){
this.storage=new ig.Storage();
this.getPlayerStats();

}
else{
alert('wrong command/type in param force-rotate. Defaulting value to portrait');

}

}
,savePlayerStats:function(){
if(this.storage==null)return ;
this.storage.set('musicVolume',ig.soundHandler.musicVolume);
this.storage.set('sfxVolume',ig.soundHandler.sfxVolume);
this.storage.set('hintsOn',this.hintsOn);
this.storage.set('highScore',this.highScore);

}
,getPlayerStats:function(){
if(this.storage==null)return ;
var musicVolume=this.storage.get('musicVolume');
if(musicVolume!=null)ig.soundHandler.setMusicVolume(musicVolume);
var sfxVolume=this.storage.get('sfxVolume');
if(sfxVolume!=null)ig.soundHandler.setSfxVolume(sfxVolume);
var hintsOn=this.storage.get('hintsOn');
if(hintsOn!=null)this.hintsOn=hintsOn;
var highScore=this.storage.get('highScore');
if(highScore!=null)this.highScore=highScore;

}
,startGame:function(){
this.director=new ig.Director(this,[LevelOpening,LevelHome,LevelGame]);
if(ig.ua.mobile){
this.director=new ig.Director(this,[LevelOpening,LevelHome,LevelGame,]);

}
else{
this.director=new ig.Director(this,[LevelOpening,LevelHome,LevelGame,]);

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
ig.soundHandler.playBackgroundMusic();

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
this.setupURLParameters=new ig.UrlParameters();

}
,pressPlay:function(){
var z4=-193945537;
if(D2l.Y.a(0,8603532)!==z4){
ig.system.stopRunLoop.call(ig.system);
ig.system.stopRunLoop.call(ig.system);
ig.soundHandler.playBackgroundMusic();
console.log('serving universal version ...');

}
else{
this.hideOverlay(['play']);
this.startGame();
if(ig.ua.mobile){
if(_SETTINGS['Ad']['Mobile']['Footer']['Enabled'])MobileAdInGameFooter.Initialize();

}
if(ig.ua.mobile){
if(_SETTINGS['Ad']['Mobile']['Header']['Enabled'])MobileAdInGameHeader.Initialize();

}

}

}
,pauseGame:function(){
var i9=700206957;
if(D2l.Y.a(0,1148719)===i9){
ig.system.stopRunLoop.call(ig.system);

}
else{
this.debugLine++;
this.entities[i].update();
ig.soundHandler.setSfxVolume(sfxVolume);
console.log('serving mobile version ...');
ig.soundHandler.stopBackgroundMusic();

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
var l1=-374899826;
if(D2l.Y.a(0,6627177)!==l1){
MobileAdInGameEnd.Initialize();
this.getPlayerStats();
$('#ajaxbar').css('background','none');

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

