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
Loading:"LOADING..."
},Menu:{
ButtonPlay:"Play",ButtonTutorial:"Tutorial",ButtonYes:"Yes",ButtonNo:"No",ButtonMoreGames:"More Games",LevelSelect:"LEVEL SELECT",TutorialQuestion:"Start the tutorial ?"
},Game:{
ButtonNext:"Next",
ButtonOk:"Ok",ButtonSkip:"Skip",Paused:"PAUSED",GameOver:"GAME OVER",Completed:"COMPLETED",Tutorial1:"Welcome to Valet Parking!",Tutorial2Dekstop:"",Tutorial3Dekstop:"",Or:"or",Forward:": move forward",Backward:": move backward",Right:": steer right",Left:": steer left",Tutorial2Mobile:"Use these buttons to move forward and backward",Tutorial3Mobile:"Use these buttons to steer right and left",Tutorial4:"Crashing reduces stars. Keep at least 1 star...",Tutorial5:"and park all cars to complete level!",
Tutorial6:"The cars are waiting. Are you ready?"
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
function d(b,u,z){
if(z===c&&1===b.nodeType)if(z="data-"+u.replace(rc,"-$1").toLowerCase(),z=b.getAttribute(z),"string"==typeof z){
try{
z="true"===z?!0:"false"===z?!1:"null"===z?null:+z+""===z?+z:sc.test(z)?f.parseJSON(z):z
}catch(d){

}f.data(b,u,z)
}else z=c;
return z
}function e(b){
for(var c in b)if(!("data"===c&&f.isEmptyObject(b[c]))&&"toJSON"!==c)return!1;
return!0
}function j(){
return!1
}function l(){
return!0
}function p(b){
return!b||!b.parentNode||11===b.parentNode.nodeType
}function q(b,
c){
do b=b[c];
while(b&&1!==b.nodeType);
return b
}function g(b,c,z){
c=c||0;
if(f.isFunction(c))return f.grep(b,function(b,y){
return!!c.call(b,y,b)===z
});
if(c.nodeType)return f.grep(b,function(b){
return b===c===z
});
if("string"==typeof c){
var d=f.grep(b,function(b){
return 1===b.nodeType
});
if(tc.test(c))return f.filter(c,d,!z);
c=f.filter(c,d)
}return f.grep(b,function(b){
return 0<=f.inArray(b,c)===z
})
}function n(b){
var c=tb.split("|");
b=b.createDocumentFragment();
if(b.createElement)for(;
c.length;
)b.createElement(c.pop());

return b
}function m(b,c){
if(1===c.nodeType&&f.hasData(b)){
var d,g,W;
g=f._data(b);
var e=f._data(c,g),s=g.events;
if(s)for(d in delete e.handle,e.events={

},s){
g=0;
for(W=s[d].length;
g<W;
g++)f.event.add(c,d,s[d][g])
}e.data&&(e.data=f.extend({

},e.data))
}
}function r(b,c){
var d;
1===c.nodeType&&(c.clearAttributes&&c.clearAttributes(),c.mergeAttributes&&c.mergeAttributes(b),d=c.nodeName.toLowerCase(),"object"===d?(c.parentNode&&(c.outerHTML=b.outerHTML),f.support.html5Clone&&b.innerHTML&&!f.trim(c.innerHTML)&&
(c.innerHTML=b.innerHTML)):"input"===d&&ub.test(b.type)?(c.defaultChecked=c.checked=b.checked,c.value!==b.value&&(c.value=b.value)):"option"===d?c.selected=b.defaultSelected:"input"===d||"textarea"===d?c.defaultValue=b.defaultValue:"script"===d&&c.text!==b.text&&(c.text=b.text),c.removeAttribute(f.expando))
}function t(b){
return"undefined"!=typeof b.getElementsByTagName?b.getElementsByTagName("*"):"undefined"!=typeof b.querySelectorAll?b.querySelectorAll("*"):[]
}function v(b){
ub.test(b.type)&&(b.defaultChecked=
b.checked)
}function A(b,c){
if(c in b)return c;
for(var d=c.charAt(0).toUpperCase()+c.slice(1),f=c,g=vb.length;
g--;
)if(c=vb[g]+d,c in b)return c;
return f
}function C(b,c){
return b=c||b,"none"===f.css(b,"display")||!f.contains(b.ownerDocument,b)
}function F(b,c){
for(var d,g,W=[],e=0,s=b.length;
e<s;
e++)d=b[e],d.style&&(W[e]=f._data(d,"olddisplay"),c?(!W[e]&&"none"===d.style.display&&(d.style.display=""),""===d.style.display&&C(d)&&(W[e]=f._data(d,"olddisplay",da(d.nodeName)))):(g=N(d,"display"),!W[e]&&
"none"!==g&&f._data(d,"olddisplay",g)));
for(e=0;
e<s;
e++)if(d=b[e],d.style&&(!c||"none"===d.style.display||""===d.style.display))d.style.display=c?W[e]||"":"none";
return b
}function B(b,c,d){
return(b=uc.exec(c))?Math.max(0,b[1]-(d||0))+(b[2]||"px"):c
}function D(b,c,d,g){
c=d===(g?"border":"content")?4:"width"===c?1:0;
for(var e=0;
4>c;
c+=2)"margin"===d&&(e+=f.css(b,d+ea[c],!0)),g?("content"===d&&(e-=parseFloat(N(b,"padding"+ea[c]))||0),"margin"!==d&&(e-=parseFloat(N(b,"border"+ea[c]+"Width"))||0)):(e+=
parseFloat(N(b,"padding"+ea[c]))||0,"padding"!==d&&(e+=parseFloat(N(b,"border"+ea[c]+"Width"))||0));
return e
}function Z(b,c,d){
var g="width"===c?b.offsetWidth:b.offsetHeight,e=!0,j=f.support.boxSizing&&"border-box"===f.css(b,"boxSizing");
if(0>=g||null==g){
g=N(b,c);
if(0>g||null==g)g=b.style[c];
if(wa.test(g))return g;
e=j&&(f.support.boxSizingReliable||g===b.style[c]);
g=parseFloat(g)||0
}return g+D(b,c,d||(j?"border":"content"),e)+"px"
}function da(b){
if(Va[b])return Va[b];
var c=f("<"+b+">").appendTo(x.body),
d=c.css("display");
c.remove();
if("none"===d||""===d){
la=x.body.appendChild(la||f.extend(x.createElement("iframe"),{
frameBorder:0,width:0,height:0
}));
if(!ma||!la.createElement)ma=(la.contentWindow||la.contentDocument).document,ma.write("<!doctype html><html><body>"),ma.close();
c=ma.body.appendChild(ma.createElement(b));
d=N(c,"display");
x.body.removeChild(la)
}return Va[b]=d,d
}function G(b,c,d,g){
var e;
if(f.isArray(c))f.each(c,function(c,u){
d||vc.test(b)?g(b,u):G(b+"["+("object"==typeof u?c:"")+"]",
u,d,g)
});
else if(!d&&"object"===f.type(c))for(e in c)G(b+"["+e+"]",c[e],d,g);
else g(b,c)
}function wb(b){
return function(c,d){
"string"!=typeof c&&(d=c,c="*");
var g,e,j=c.toLowerCase().split(fa),s=0,n=j.length;
if(f.isFunction(d))for(;
s<n;
s++)g=j[s],(e=/^\+/.test(g))&&(g=g.substr(1)||"*"),g=b[g]=b[g]||[],g[e?"unshift":"push"](d)
}
}function xa(b,u,d,f,g,e){
g=g||u.dataTypes[0];
e=e||{

};
e[g]=!0;
var s;
g=b[g];
for(var j=0,n=g?g.length:0,m=b===Wa;
j<n&&(m||!s);
j++)s=g[j](u,d,f),"string"==typeof s&&(!m||e[s]?s=
c:(u.dataTypes.unshift(s),s=xa(b,u,d,f,s,e)));
return(m||!s)&&!e["*"]&&(s=xa(b,u,d,f,"*",e)),s
}function xb(b,u){
var d,g,e=f.ajaxSettings.flatOptions||{

};
for(d in u)u[d]!==c&&((e[d]?b:g||(g={

}))[d]=u[d]);
g&&f.extend(!0,b,g)
}function yb(){
try{
return new b.XMLHttpRequest
}catch(c){

}
}function zb(){
return setTimeout(function(){
ya=c
},0),ya=f.now()
}function Ab(b,c,d){
var g,e=0,j=za.length,s=f.Deferred().always(function(){
delete n.elem
}),n=function(){
for(var c=ya||zb(),c=Math.max(0,m.startTime+m.duration-c),
u=1-(c/m.duration||0),d=0,z=m.tweens.length;
d<z;
d++)m.tweens[d].run(u);
return s.notifyWith(b,[m,u,c]),1>u&&z?c:(s.resolveWith(b,[m]),!1)
},m=s.promise({
elem:b,props:f.extend({

},c),opts:f.extend(!0,{
specialEasing:{

}
},d),originalProperties:c,originalOptions:d,startTime:ya||zb(),duration:d.duration,tweens:[],createTween:function(c,u){
var d=f.Tween(b,m.opts,c,u,m.opts.specialEasing[c]||m.opts.easing);
return m.tweens.push(d),d
},stop:function(c){
for(var u=0,d=c?m.tweens.length:0;
u<d;
u++)m.tweens[u].run(1);

return c?s.resolveWith(b,[m,c]):s.rejectWith(b,[m,c]),this
}
});
c=m.props;
d=m.opts.specialEasing;
var l,r,q,t;
for(g in c)if(l=f.camelCase(g),r=d[l],q=c[g],f.isArray(q)&&(r=q[1],q=c[g]=q[0]),g!==l&&(c[l]=q,delete c[g]),(t=f.cssHooks[l])&&"expand"in t)for(g in q=t.expand(q),delete c[l],q)g in c||(c[g]=q[g],d[g]=r);
else d[l]=r;
for(;
e<j;
e++)if(g=za[e].call(m,b,c,m.opts))return g;
var p=m;
f.each(c,function(b,c){
for(var y=(ra[b]||[]).concat(ra["*"]),u=0,d=y.length;
u<d&&!y[u].call(p,b,c);
u++);

});
return f.isFunction(m.opts.start)&&
m.opts.start.call(b,m),f.fx.timer(f.extend(n,{
anim:m,queue:m.opts.queue,elem:b
})),m.progress(m.opts.progress).done(m.opts.done,m.opts.complete).fail(m.opts.fail).always(m.opts.always)
}function O(b,c,d,f,g){
return new O.prototype.init(b,c,d,f,g)
}function Aa(b,c){
var d,f={
height:b
},g=0;
for(c=c?1:0;
4>g;
g+=2-c)d=ea[g],f["margin"+d]=f["padding"+d]=b;
return c&&(f.opacity=f.width=b),f
}function Bb(b){
return f.isWindow(b)?b:9===b.nodeType?b.defaultView||b.parentWindow:!1
}var Cb,Ba,x=b.document,xc=b.location,
yc=b.navigator,zc=b.jQuery,Ac=b.$,Db=Array.prototype.push,Y=Array.prototype.slice,Eb=Array.prototype.indexOf,Bc=Object.prototype.toString,Xa=Object.prototype.hasOwnProperty,Ya=String.prototype.trim,f=function(b,c){
return new f.fn.init(b,c,Cb)
},Ca=/[\-+]?(?:\d*\.|)\d+(?:[eE][\-+]?\d+|)/.source,Cc=/\S/,fa=/\s+/,Dc=/^[\s\uFEFF\xA0]+|[\s\uFEFF\xA0]+$/g,Ec=/^(?:[^#<]*(<[\w\W]+>)[^>]*$|#([\w\-]*)$)/,Fb=/^<(\w+)\s*\/?>(?:<\/\1>|)$/,Fc=/^[\],:{

}\s]*$/,Gc=/(?:^|:|,)(?:\s*\[)+/g,Hc=/\\(?:["\\\/bfnrt]|u[\da-fA-F]{
4
})/g,
Ic=/"[^"\\\r\n]*"|true|false|null|-?(?:\d\d*\.|)\d+(?:[eE][\-+]?\d+|)/g,Jc=/^-ms-/,Kc=/-([\da-z])/gi,Lc=function(b,c){
return(c+"").toUpperCase()
},Da=function(){
x.addEventListener?(x.removeEventListener("DOMContentLoaded",Da,!1),f.ready()):"complete"===x.readyState&&(x.detachEvent("onreadystatechange",Da),f.ready())
},Gb={

};
f.fn=f.prototype={
constructor:f,init:function(b,u,d){
var g,e;
if(!b)return this;
if(b.nodeType)return this.context=this[0]=b,this.length=1,this;
if("string"==typeof b){
"<"===b.charAt(0)&&
">"===b.charAt(b.length-1)&&3<=b.length?g=[null,b,null]:g=Ec.exec(b);
if(g&&(g[1]||!u)){
if(g[1])return u=u instanceof f?u[0]:u,e=u&&u.nodeType?u.ownerDocument||u:x,b=f.parseHTML(g[1],e,!0),Fb.test(g[1])&&f.isPlainObject(u)&&this.attr.call(b,u,!0),f.merge(this,b);
if((u=x.getElementById(g[2]))&&u.parentNode){
if(u.id!==g[2])return d.find(b);
this.length=1;
this[0]=u
}return this.context=x,this.selector=b,this
}return!u||u.jquery?(u||d).find(b):this.constructor(u).find(b)
}return f.isFunction(b)?d.ready(b):
(b.selector!==c&&(this.selector=b.selector,this.context=b.context),f.makeArray(b,this))
},selector:"",jquery:"1.8.2",length:0,size:function(){
return this.length
},toArray:function(){
return Y.call(this)
},get:function(b){
return null==b?this.toArray():0>b?this[this.length+b]:this[b]
},pushStack:function(b,c,d){
b=f.merge(this.constructor(),b);
return b.prevObject=this,b.context=this.context,"find"===c?b.selector=this.selector+(this.selector?" ":"")+d:c&&(b.selector=this.selector+"."+c+"("+d+")"),b
},each:function(b,
c){
return f.each(this,b,c)
},ready:function(b){
return f.ready.promise().done(b),this
},eq:function(b){
return b=+b,-1===b?this.slice(b):this.slice(b,b+1)
},first:function(){
return this.eq(0)
},last:function(){
return this.eq(-1)
},slice:function(){
return this.pushStack(Y.apply(this,arguments),"slice",Y.call(arguments).join(","))
},map:function(b){
return this.pushStack(f.map(this,function(c,d){
return b.call(c,d,c)
}))
},end:function(){
return this.prevObject||this.constructor(null)
},push:Db,sort:[].sort,splice:[].splice
};

f.fn.init.prototype=f.fn;
f.extend=f.fn.extend=function(){
var b,u,d,g,e,j,s=arguments[0]||{

},n=1,m=arguments.length,l=!1;
"boolean"==typeof s&&(l=s,s=arguments[1]||{

},n=2);
"object"!=typeof s&&!f.isFunction(s)&&(s={

});
for(m===n&&(s=this,--n);
n<m;
n++)if(null!=(b=arguments[n]))for(u in b)d=s[u],g=b[u],s!==g&&(l&&g&&(f.isPlainObject(g)||(e=f.isArray(g)))?(e?(e=!1,j=d&&f.isArray(d)?d:[]):j=d&&f.isPlainObject(d)?d:{

},s[u]=f.extend(l,j,g)):g!==c&&(s[u]=g));
return s
};
f.extend({
noConflict:function(c){
return b.$===
f&&(b.$=Ac),c&&b.jQuery===f&&(b.jQuery=zc),f
},isReady:!1,readyWait:1,holdReady:function(b){
b?f.readyWait++:f.ready(!0)
},ready:function(b){
if(!(!0===b?--f.readyWait:f.isReady)){
if(!x.body)return setTimeout(f.ready,1);
f.isReady=!0;
!0!==b&&0<--f.readyWait||(Ba.resolveWith(x,[f]),f.fn.trigger&&f(x).trigger("ready").off("ready"))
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
return null==b?String(b):Gb[Bc.call(b)]||"object"
},isPlainObject:function(b){
if(!b||"object"!==f.type(b)||b.nodeType||f.isWindow(b))return!1;
try{
if(b.constructor&&!Xa.call(b,"constructor")&&!Xa.call(b.constructor.prototype,"isPrototypeOf"))return!1
}catch(u){
return!1
}for(var d in b);
return d===c||Xa.call(b,d)
},isEmptyObject:function(b){
for(var c in b)return!1;
return!0
},error:function(b){
throw Error(b);

},parseHTML:function(b,c,d){
var g;
return!b||"string"!=typeof b?null:
("boolean"==typeof c&&(d=c,c=0),c=c||x,(g=Fb.exec(b))?[c.createElement(g[1])]:(g=f.buildFragment([b],c,d?null:[]),f.merge([],(g.cacheable?f.clone(g.fragment):g.fragment).childNodes)))
},parseJSON:function(c){
if(!c||"string"!=typeof c)return null;
c=f.trim(c);
if(b.JSON&&b.JSON.parse)return b.JSON.parse(c);
if(Fc.test(c.replace(Hc,"@").replace(Ic,"]").replace(Gc,"")))return(new Function("return "+c))();
f.error("Invalid JSON: "+c)
},parseXML:function(y){
var u,d;
if(!y||"string"!=typeof y)return null;
try{
b.DOMParser?
(d=new DOMParser,u=d.parseFromString(y,"text/xml")):(u=new ActiveXObject("Microsoft.XMLDOM"),u.async="false",u.loadXML(y))
}catch(g){
u=c
}return(!u||!u.documentElement||u.getElementsByTagName("parsererror").length)&&f.error("Invalid XML: "+y),u
},noop:function(){

},globalEval:function(c){
c&&Cc.test(c)&&(b.execScript||function(c){
b.eval.call(b,c)
})(c)
},camelCase:function(b){
return b.replace(Jc,"ms-").replace(Kc,Lc)
},nodeName:function(b,c){
return b.nodeName&&b.nodeName.toLowerCase()===c.toLowerCase()
},
each:function(b,u,d){
var g,e=0,j=b.length,s=j===c||f.isFunction(b);
if(d)if(s)for(g in b){
if(!1===u.apply(b[g],d))break
}else for(;
e<j&&!1!==u.apply(b[e++],d);
);
else if(s)for(g in b){
if(!1===u.call(b[g],g,b[g]))break
}else for(;
e<j&&!1!==u.call(b[e],e,b[e++]);
);
return b
},trim:Ya&&!Ya.call("\ufeff\u00a0")?function(b){
return null==b?"":Ya.call(b)
}:function(b){
return null==b?"":(b+"").replace(Dc,"")
},makeArray:function(b,c){
var d,g=c||[];
return null!=b&&(d=f.type(b),null==b.length||"string"===d||"function"===
d||"regexp"===d||f.isWindow(b)?Db.call(g,b):f.merge(g,b)),g
},inArray:function(b,c,d){
var g;
if(c){
if(Eb)return Eb.call(c,b,d);
g=c.length;
for(d=d?0>d?Math.max(0,g+d):d:0;
d<g;
d++)if(d in c&&c[d]===b)return d
}return-1
},merge:function(b,d){
var g=d.length,f=b.length,e=0;
if("number"==typeof g)for(;
e<g;
e++)b[f++]=d[e];
else for(;
d[e]!==c;
)b[f++]=d[e++];
return b.length=f,b
},grep:function(b,c,d){
var g,f=[],e=0,s=b.length;
for(d=!!d;
e<s;
e++)g=!!c(b[e],e),d!==g&&f.push(b[e]);
return f
},map:function(b,d,g){
var e,
j,n=[],s=0,m=b.length;
if(b instanceof f||m!==c&&"number"==typeof m&&(0<m&&b[0]&&b[m-1]||0===m||f.isArray(b)))for(;
s<m;
s++)e=d(b[s],s,g),null!=e&&(n[n.length]=e);
else for(j in b)e=d(b[j],j,g),null!=e&&(n[n.length]=e);
return n.concat.apply([],n)
},guid:1,proxy:function(b,d){
var g,e,j;
return"string"==typeof d&&(g=b[d],d=b,b=g),f.isFunction(b)?(e=Y.call(arguments,2),j=function(){
return b.apply(d,e.concat(Y.call(arguments)))
},j.guid=b.guid=b.guid||f.guid++,j):c
},access:function(b,d,g,e,j,n,s){
var m,l=null==
g,r=0,q=b.length;
if(g&&"object"==typeof g){
for(r in g)f.access(b,d,r,g[r],1,n,e);
j=1
}else if(e!==c){
m=s===c&&f.isFunction(e);
l&&(m?(m=d,d=function(b,c,y){
return m.call(f(b),y)
}):(d.call(b,e),d=null));
if(d)for(;
r<q;
r++)d(b[r],g,m?e.call(b[r],r,d(b[r],g)):e,s);
j=1
}return j?b:l?d.call(b):q?d(b[0],g):n
},now:function(){
return(new Date).getTime()
}
});
f.ready.promise=function(c){
if(!Ba)if(Ba=f.Deferred(),"complete"===x.readyState)setTimeout(f.ready,1);
else if(x.addEventListener)x.addEventListener("DOMContentLoaded",
Da,!1),b.addEventListener("load",f.ready,!1);
else{
x.attachEvent("onreadystatechange",Da);
b.attachEvent("onload",f.ready);
var d=!1;
try{
d=null==b.frameElement&&x.documentElement
}catch(g){

}d&&d.doScroll&&function W(){
if(!f.isReady){
try{
d.doScroll("left")
}catch(b){
return setTimeout(W,50)
}f.ready()
}
}()
}return Ba.promise(c)
};
f.each("Boolean Number String Function Array Date RegExp Object".split(" "),function(b,c){
Gb["[object "+c+"]"]=c.toLowerCase()
});
Cb=f(x);
var Hb={

};
f.Callbacks=function(b){
var d;
if("string"==
typeof b){
if(!(d=Hb[b])){
d=b;
var g=Hb[d]={

};
d=(f.each(d.split(fa),function(b,c){
g[c]=!0
}),g)
}
}else d=f.extend({

},b);
b=d;
var e,j,n,s,m,l,r=[],q=!b.once&&[],t=function(c){
e=b.memory&&c;
j=!0;
l=s||0;
s=0;
m=r.length;
for(n=!0;
r&&l<m;
l++)if(!1===r[l].apply(c[0],c[1])&&b.stopOnFalse){
e=!1;
break
}n=!1;
r&&(q?q.length&&t(q.shift()):e?r=[]:p.disable())
},p={
add:function(){
if(r){
var c=r.length;
(function wc(c){
f.each(c,function(c,d){
var u=f.type(d);
"function"===u&&(!b.unique||!p.has(d))?r.push(d):d&&d.length&&"string"!==
u&&wc(d)
})
})(arguments);
n?m=r.length:e&&(s=c,t(e))
}return this
},remove:function(){
return r&&f.each(arguments,function(b,c){
for(var y;
-1<(y=f.inArray(c,r,y));
)r.splice(y,1),n&&(y<=m&&m--,y<=l&&l--)
}),this
},has:function(b){
return-1<f.inArray(b,r)
},empty:function(){
return r=[],this
},disable:function(){
return r=q=e=c,this
},disabled:function(){
return!r
},lock:function(){
return q=c,e||p.disable(),this
},locked:function(){
return!q
},fireWith:function(b,c){
return c=c||[],c=[b,c.slice?c.slice():c],r&&(!j||q)&&
(n?q.push(c):t(c)),this
},fire:function(){
return p.fireWith(this,arguments),this
},fired:function(){
return!!j
}
};
return p
};
f.extend({
Deferred:function(b){
var c=[["resolve","done",f.Callbacks("once memory"),"resolved"],["reject","fail",f.Callbacks("once memory"),"rejected"],["notify","progress",f.Callbacks("memory")]],d="pending",g={
state:function(){
return d
},always:function(){
return e.done(arguments).fail(arguments),this
},then:function(){
var b=arguments;
return f.Deferred(function(y){
f.each(c,function(c,
d){
var u=d[0],g=b[c];
e[d[1]](f.isFunction(g)?function(){
var b=g.apply(this,arguments);
b&&f.isFunction(b.promise)?b.promise().done(y.resolve).fail(y.reject).progress(y.notify):y[u+"With"](this===e?y:this,[b])
}:y[u])
});
b=null
}).promise()
},promise:function(b){
return null!=b?f.extend(b,g):g
}
},e={

};
return g.pipe=g.then,f.each(c,function(b,y){
var f=y[2],j=y[3];
g[y[1]]=f.add;
j&&f.add(function(){
d=j
},c[b^1][2].disable,c[2][2].lock);
e[y[0]]=f.fire;
e[y[0]+"With"]=f.fireWith
}),g.promise(e),b&&b.call(e,e),e
},
when:function(b){
var c=0,d=Y.call(arguments),g=d.length,e=1!==g||b&&f.isFunction(b.promise)?g:0,j=1===e?b:f.Deferred(),s=function(b,c,y){
return function(d){
c[b]=this;
y[b]=1<arguments.length?Y.call(arguments):d;
y===n?j.notifyWith(c,y):--e||j.resolveWith(c,y)
}
},n,m,l;
if(1<g){
n=Array(g);
m=Array(g);
for(l=Array(g);
c<g;
c++)d[c]&&f.isFunction(d[c].promise)?d[c].promise().done(s(c,l,d)).fail(j.reject).progress(s(c,m,n)):--e
}return e||j.resolveWith(l,d),j.promise()
}
});
var Mc=f,Za,L,Ea,ga,Fa,Ga,Q,ha,Ha,$a,
sa,Ib,I=x.createElement("div");
I.setAttribute("className","t");
I.innerHTML="  <link/><table></table><a href='/a'>a</a><input type='checkbox'/>";
Ea=I.getElementsByTagName("*");
ga=I.getElementsByTagName("a")[0];
ga.style.cssText="top:1px;
float:left;
opacity:.5";
if(!Ea||!Ea.length)Za={

};
else{
Fa=x.createElement("select");
Ga=Fa.appendChild(x.createElement("option"));
Q=I.getElementsByTagName("input")[0];
L={
leadingWhitespace:3===I.firstChild.nodeType,tbody:!I.getElementsByTagName("tbody").length,htmlSerialize:!!I.getElementsByTagName("link").length,
style:/top/.test(ga.getAttribute("style")),hrefNormalized:"/a"===ga.getAttribute("href"),opacity:/^0.5/.test(ga.style.opacity),cssFloat:!!ga.style.cssFloat,checkOn:"on"===Q.value,optSelected:Ga.selected,getSetAttribute:"t"!==I.className,enctype:!!x.createElement("form").enctype,html5Clone:"<:nav></:nav>"!==x.createElement("nav").cloneNode(!0).outerHTML,boxModel:"CSS1Compat"===x.compatMode,submitBubbles:!0,changeBubbles:!0,focusinBubbles:!1,deleteExpando:!0,noCloneEvent:!0,inlineBlockNeedsLayout:!1,
shrinkWrapBlocks:!1,reliableMarginRight:!0,boxSizingReliable:!0,pixelPosition:!1
};
Q.checked=!0;
L.noCloneChecked=Q.cloneNode(!0).checked;
Fa.disabled=!0;
L.optDisabled=!Ga.disabled;
try{
delete I.test
}catch(Od){
L.deleteExpando=!1
}!I.addEventListener&&I.attachEvent&&I.fireEvent&&(I.attachEvent("onclick",Ib=function(){
L.noCloneEvent=!1
}),I.cloneNode(!0).fireEvent("onclick"),I.detachEvent("onclick",Ib));
Q=x.createElement("input");
Q.value="t";
Q.setAttribute("type","radio");
L.radioValue="t"===Q.value;
Q.setAttribute("checked",
"checked");
Q.setAttribute("name","t");
I.appendChild(Q);
ha=x.createDocumentFragment();
ha.appendChild(I.lastChild);
L.checkClone=ha.cloneNode(!0).cloneNode(!0).lastChild.checked;
L.appendChecked=Q.checked;
ha.removeChild(Q);
ha.appendChild(I);
if(I.attachEvent)for($a in{
submit:!0,change:!0,focusin:!0
})Ha="on"+$a,(sa=Ha in I)||(I.setAttribute(Ha,"return;
"),sa="function"==typeof I[Ha]),L[$a+"Bubbles"]=sa;
Za=(f(function(){
var c,d,g,f,e=x.getElementsByTagName("body")[0];
e&&(c=x.createElement("div"),c.style.cssText=
"visibility:hidden;
border:0;
width:0;
height:0;
position:static;
top:0;
margin-top:1px",e.insertBefore(c,e.firstChild),d=x.createElement("div"),c.appendChild(d),d.innerHTML="<table><tr><td></td><td>t</td></tr></table>",g=d.getElementsByTagName("td"),g[0].style.cssText="padding:0;
margin:0;
border:0;
display:none",sa=0===g[0].offsetHeight,g[0].style.display="",g[1].style.display="none",L.reliableHiddenOffsets=sa&&0===g[0].offsetHeight,d.innerHTML="",d.style.cssText="box-sizing:border-box;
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
L.boxSizing=4===d.offsetWidth,L.doesNotIncludeMarginInBodyOffset=1!==e.offsetTop,b.getComputedStyle&&(L.pixelPosition="1%"!==(b.getComputedStyle(d,null)||{

}).top,L.boxSizingReliable="4px"===(b.getComputedStyle(d,null)||{
width:"4px"
}).width,f=x.createElement("div"),f.style.cssText=d.style.cssText="padding:0;
margin:0;
border:0;
display:block;
overflow:hidden;
",f.style.marginRight=f.style.width="0",d.style.width="1px",d.appendChild(f),L.reliableMarginRight=!parseFloat((b.getComputedStyle(f,null)||{

}).marginRight)),
"undefined"!=typeof d.style.zoom&&(d.innerHTML="",d.style.cssText="padding:0;
margin:0;
border:0;
display:block;
overflow:hidden;
width:1px;
padding:1px;
display:inline;
zoom:1",L.inlineBlockNeedsLayout=3===d.offsetWidth,d.style.display="block",d.style.overflow="visible",d.innerHTML="<div></div>",d.firstChild.style.width="5px",L.shrinkWrapBlocks=3!==d.offsetWidth,c.style.zoom=1),e.removeChild(c))
}),ha.removeChild(I),Ea=ga=Fa=Ga=Q=ha=I=null,L)
}Mc.support=Za;
var sc=/(?:\{
[\s\S]*\
}|\[[\s\S]*\])$/,rc=/([A-Z])/g;

f.extend({
cache:{

},deletedIds:[],uuid:0,expando:"jQuery"+(f.fn.jquery+Math.random()).replace(/\D/g,""),noData:{
embed:!0,object:"clsid:D27CDB6E-AE6D-11cf-96B8-444553540000",applet:!0
},hasData:function(b){
return b=b.nodeType?f.cache[b[f.expando]]:b[f.expando],!!b&&!e(b)
},data:function(b,d,g,e){
if(f.acceptData(b)){
var j,n,s=f.expando,m="string"==typeof d,l=b.nodeType,r=l?f.cache:b,q=l?b[s]:b[s]&&s;
if(q&&r[q]&&(e||r[q].data)||!(m&&g===c)){
q||(l?b[s]=q=f.deletedIds.pop()||f.guid++:q=s);
r[q]||(r[q]={

},
l||(r[q].toJSON=f.noop));
if("object"==typeof d||"function"==typeof d)e?r[q]=f.extend(r[q],d):r[q].data=f.extend(r[q].data,d);
return j=r[q],e||(j.data||(j.data={

}),j=j.data),g!==c&&(j[f.camelCase(d)]=g),m?(n=j[d],null==n&&(n=j[f.camelCase(d)])):n=j,n
}
}
},removeData:function(b,c,d){
if(f.acceptData(b)){
var g,j,n,s=b.nodeType,m=s?f.cache:b,l=s?b[f.expando]:f.expando;
if(m[l]){
if(c&&(g=d?m[l]:m[l].data)){
f.isArray(c)||(c in g?c=[c]:(c=f.camelCase(c),c in g?c=[c]:c=c.split(" ")));
j=0;
for(n=c.length;
j<n;
j++)delete g[c[j]];

if(!(d?e:f.isEmptyObject)(g))return
}if(d||!(delete m[l].data,!e(m[l])))s?f.cleanData([b],!0):f.support.deleteExpando||m!=m.window?delete m[l]:m[l]=null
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
data:function(b,u){
var g,e,j,n,s,m=this[0],l=0,r=null;
if(b===c){
if(this.length&&(r=f.data(m),1===m.nodeType&&!f._data(m,"parsedAttrs"))){
j=m.attributes;
for(s=j.length;
l<
s;
l++)n=j[l].name,n.indexOf("data-")||(n=f.camelCase(n.substring(5)),d(m,n,r[n]));
f._data(m,"parsedAttrs",!0)
}return r
}return"object"==typeof b?this.each(function(){
f.data(this,b)
}):(g=b.split(".",2),g[1]=g[1]?"."+g[1]:"",e=g[1]+"!",f.access(this,function(u){
if(u===c)return r=this.triggerHandler("getData"+e,[g[0]]),r===c&&m&&(r=f.data(m,b),r=d(m,b,r)),r===c&&g[1]?this.data(g[0]):r;
g[1]=u;
this.each(function(){
var c=f(this);
c.triggerHandler("setData"+e,g);
f.data(this,b,u);
c.triggerHandler("changeData"+
e,g)
})
},null,u,1<arguments.length,null,!1))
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
var d=f.queue(b,c),g=d.length,e=d.shift(),j=f._queueHooks(b,c),s=function(){
f.dequeue(b,c)
};
"inprogress"===e&&(e=d.shift(),g--);
e&&("fx"===c&&d.unshift("inprogress"),delete j.stop,e.call(b,s,j));

!g&&j&&j.empty.fire()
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
queue:function(b,d){
var g=2;
return"string"!=typeof b&&(d=b,b="fx",g--),arguments.length<g?f.queue(this[0],b):d===c?this:this.each(function(){
var c=f.queue(this,b,d);
f._queueHooks(this,b);
"fx"===b&&"inprogress"!==c[0]&&f.dequeue(this,b)
})
},dequeue:function(b){
return this.each(function(){
f.dequeue(this,
b)
})
},delay:function(b,c){
return b=f.fx?f.fx.speeds[b]||b:b,c=c||"fx",this.queue(c,function(c,d){
var u=setTimeout(c,b);
d.stop=function(){
clearTimeout(u)
}
})
},clearQueue:function(b){
return this.queue(b||"fx",[])
},promise:function(b,d){
var g,e=1,j=f.Deferred(),n=this,s=this.length,m=function(){
--e||j.resolveWith(n,[n])
};
"string"!=typeof b&&(d=b,b=c);
for(b=b||"fx";
s--;
)(g=f._data(n[s],b+"queueHooks"))&&g.empty&&(e++,g.empty.add(m));
return m(),j.promise(d)
}
});
var aa,Jb,Kb,Lb=/[\t\r\n]/g,Nc=/\r/g,Oc=/^(?:button|input)$/i,
Pc=/^(?:button|input|object|select|textarea)$/i,Qc=/^a(?:rea|)$/i,Mb=/^(?:autofocus|autoplay|async|checked|controls|defer|disabled|hidden|loop|multiple|open|readonly|required|scoped|selected)$/i,Nb=f.support.getSetAttribute;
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
}catch(d){

}
})
},addClass:function(b){
var c,d,g,e,j,s,n;
if(f.isFunction(b))return this.each(function(c){
f(this).addClass(b.call(this,c,this.className))
});
if(b&&"string"==typeof b){
c=b.split(fa);
d=0;
for(g=this.length;
d<g;
d++)if(e=this[d],1===e.nodeType)if(!e.className&&1===c.length)e.className=b;
else{
j=" "+e.className+" ";
s=0;
for(n=c.length;
s<n;
s++)0>j.indexOf(" "+c[s]+" ")&&(j+=c[s]+" ");
e.className=f.trim(j)
}
}return this
},removeClass:function(b){
var d,
g,e,j,n,s,m;
if(f.isFunction(b))return this.each(function(c){
f(this).removeClass(b.call(this,c,this.className))
});
if(b&&"string"==typeof b||b===c){
d=(b||"").split(fa);
s=0;
for(m=this.length;
s<m;
s++)if(e=this[s],1===e.nodeType&&e.className){
g=(" "+e.className+" ").replace(Lb," ");
j=0;
for(n=d.length;
j<n;
j++)for(;
0<=g.indexOf(" "+d[j]+" ");
)g=g.replace(" "+d[j]+" "," ");
e.className=b?f.trim(g):""
}
}return this
},toggleClass:function(b,c){
var d=typeof b,g="boolean"==typeof c;
return f.isFunction(b)?this.each(function(d){
f(this).toggleClass(b.call(this,
d,this.className,c),c)
}):this.each(function(){
if("string"===d)for(var e,j=0,s=f(this),n=c,m=b.split(fa);
e=m[j++];
)n=g?n:!s.hasClass(e),s[n?"addClass":"removeClass"](e);
else if("undefined"===d||"boolean"===d)this.className&&f._data(this,"__className__",this.className),this.className=this.className||!1===b?"":f._data(this,"__className__")||""
})
},hasClass:function(b){
b=" "+b+" ";
for(var c=0,d=this.length;
c<d;
c++)if(1===this[c].nodeType&&0<=(" "+this[c].className+" ").replace(Lb," ").indexOf(b))return!0;

return!1
},val:function(b){
var d,g,e,j=this[0];
if(arguments.length)return e=f.isFunction(b),this.each(function(g){
var z,j=f(this);
if(1===this.nodeType&&(e?z=b.call(this,g,j.val()):z=b,null==z?z="":"number"==typeof z?z+="":f.isArray(z)&&(z=f.map(z,function(b){
return null==b?"":b+""
})),d=f.valHooks[this.type]||f.valHooks[this.nodeName.toLowerCase()],!d||!("set"in d)||d.set(this,z,"value")===c))this.value=z
});
if(j)return d=f.valHooks[j.type]||f.valHooks[j.nodeName.toLowerCase()],d&&"get"in d&&(g=d.get(j,
"value"))!==c?g:(g=j.value,"string"==typeof g?g.replace(Nc,""):null==g?"":g)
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
var c,d,g=b.selectedIndex,e=[],j=b.options,n="select-one"===b.type;
if(0>g)return null;
b=n?g:0;
for(d=n?g+1:j.length;
b<d;
b++)if(c=j[b],c.selected&&(f.support.optDisabled?!c.disabled:null===c.getAttribute("disabled"))&&(!c.parentNode.disabled||!f.nodeName(c.parentNode,"optgroup"))){
c=f(c).val();

if(n)return c;
e.push(c)
}return n&&!e.length&&j.length?f(j[g]).val():e
},set:function(b,c){
var d=f.makeArray(c);
return f(b).find("option").each(function(){
this.selected=0<=f.inArray(f(this).val(),d)
}),d.length||(b.selectedIndex=-1),d
}
}
},attrFn:{

},attr:function(b,d,g,e){
var j,n,s=b.nodeType;
if(b&&!(3===s||8===s||2===s)){
if(e&&f.isFunction(f.fn[d]))return f(b)[d](g);
if("undefined"==typeof b.getAttribute)return f.prop(b,d,g);
(e=1!==s||!f.isXMLDoc(b))&&(d=d.toLowerCase(),n=f.attrHooks[d]||(Mb.test(d)?Jb:
aa));
if(g!==c){
if(null===g){
f.removeAttr(b,d);
return
}return n&&"set"in n&&e&&(j=n.set(b,g,d))!==c?j:(b.setAttribute(d,g+""),g)
}return n&&"get"in n&&e&&null!==(j=n.get(b,d))?j:(j=b.getAttribute(d),null===j?c:j)
}
},removeAttr:function(b,c){
var d,g,e,j,n=0;
if(c&&1===b.nodeType)for(g=c.split(fa);
n<g.length;
n++)(e=g[n])&&(d=f.propFix[e]||e,j=Mb.test(e),j||f.attr(b,e,""),b.removeAttribute(Nb?e:d),j&&d in b&&(b[d]=!1))
},attrHooks:{
type:{
set:function(b,c){
if(Oc.test(b.nodeName)&&b.parentNode)f.error("type property can't be changed");

else if(!f.support.radioValue&&"radio"===c&&f.nodeName(b,"input")){
var d=b.value;
return b.setAttribute("type",c),d&&(b.value=d),c
}
}
},value:{
get:function(b,c){
return aa&&f.nodeName(b,"button")?aa.get(b,c):c in b?b.value:null
},set:function(b,c,d){
if(aa&&f.nodeName(b,"button"))return aa.set(b,c,d);
b.value=c
}
}
},propFix:{
tabindex:"tabIndex",readonly:"readOnly","for":"htmlFor","class":"className",maxlength:"maxLength",cellspacing:"cellSpacing",cellpadding:"cellPadding",rowspan:"rowSpan",colspan:"colSpan",
usemap:"useMap",frameborder:"frameBorder",contenteditable:"contentEditable"
},prop:function(b,d,g){
var e,j,n,s=b.nodeType;
if(b&&!(3===s||8===s||2===s))return n=1!==s||!f.isXMLDoc(b),n&&(d=f.propFix[d]||d,j=f.propHooks[d]),g!==c?j&&"set"in j&&(e=j.set(b,g,d))!==c?e:b[d]=g:j&&"get"in j&&null!==(e=j.get(b,d))?e:b[d]
},propHooks:{
tabIndex:{
get:function(b){
var d=b.getAttributeNode("tabindex");
return d&&d.specified?parseInt(d.value,10):Pc.test(b.nodeName)||Qc.test(b.nodeName)&&b.href?0:c
}
}
}
});
Jb={
get:function(b,
d){
var g,e=f.prop(b,d);
return!0===e||"boolean"!=typeof e&&(g=b.getAttributeNode(d))&&!1!==g.nodeValue?d.toLowerCase():c
},set:function(b,c,d){
var g;
return!1===c?f.removeAttr(b,d):(g=f.propFix[d]||d,g in b&&(b[g]=!0),b.setAttribute(d,d.toLowerCase())),d
}
};
Nb||(Kb={
name:!0,id:!0,coords:!0
},aa=f.valHooks.button={
get:function(b,d){
var g;
return g=b.getAttributeNode(d),g&&(Kb[d]?""!==g.value:g.specified)?g.value:c
},set:function(b,c,d){
var g=b.getAttributeNode(d);
return g||(g=x.createAttribute(d),b.setAttributeNode(g)),
g.value=c+""
}
},f.each(["width","height"],function(b,c){
f.attrHooks[c]=f.extend(f.attrHooks[c],{
set:function(b,d){
if(""===d)return b.setAttribute(c,"auto"),d
}
})
}),f.attrHooks.contenteditable={
get:aa.get,set:function(b,c,d){
""===c&&(c="false");
aa.set(b,c,d)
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
var ab=/^(?:textarea|input|select)$/i,Ob=/^([^\.]*|)(?:\.(.+)|)$/,Rc=/(?:^|\s)hover(\.\S+|)\b/,Sc=/^key/,Tc=/^(?:mouse|contextmenu)|click/,Pb=/^(?:focusinfocus|focusoutblur)$/,Qb=function(b){
return f.event.special.hover?b:b.replace(Rc,"mouseenter$1 mouseleave$1")
};
f.event={
add:function(b,d,g,e,j){
var n,s,m,l,r,q,t,p,v;
if(!(3===b.nodeType||8===b.nodeType||!d||!g||!(n=f._data(b)))){
g.handler&&(t=g,g=t.handler,j=t.selector);

g.guid||(g.guid=f.guid++);
(m=n.events)||(n.events=m={

});
(s=n.handle)||(n.handle=s=function(b){
return"undefined"!=typeof f&&(!b||f.event.triggered!==b.type)?f.event.dispatch.apply(s.elem,arguments):c
},s.elem=b);
d=f.trim(Qb(d)).split(" ");
for(n=0;
n<d.length;
n++){
l=Ob.exec(d[n])||[];
r=l[1];
q=(l[2]||"").split(".").sort();
v=f.event.special[r]||{

};
r=(j?v.delegateType:v.bindType)||r;
v=f.event.special[r]||{

};
l=f.extend({
type:r,origType:l[1],data:e,handler:g,guid:g.guid,selector:j,needsContext:j&&f.expr.match.needsContext.test(j),
namespace:q.join(".")
},t);
p=m[r];
if(!p&&(p=m[r]=[],p.delegateCount=0,!v.setup||!1===v.setup.call(b,e,q,s)))b.addEventListener?b.addEventListener(r,s,!1):b.attachEvent&&b.attachEvent("on"+r,s);
v.add&&(v.add.call(b,l),l.handler.guid||(l.handler.guid=g.guid));
j?p.splice(p.delegateCount++,0,l):p.push(l);
f.event.global[r]=!0
}b=null
}
},global:{

},remove:function(b,c,d,g,e){
var j,n,m,l,r,q,t,p,v,A,x=f.hasData(b)&&f._data(b);
if(x&&(t=x.events)){
c=f.trim(Qb(c||"")).split(" ");
for(j=0;
j<c.length;
j++)if(n=Ob.exec(c[j])||
[],m=l=n[1],n=n[2],m){
p=f.event.special[m]||{

};
m=(g?p.delegateType:p.bindType)||m;
v=t[m]||[];
r=v.length;
n=n?RegExp("(^|\\.)"+n.split(".").sort().join("\\.(?:.*\\.|)")+"(\\.|$)"):null;
for(q=0;
q<v.length;
q++)A=v[q],(e||l===A.origType)&&(!d||d.guid===A.guid)&&(!n||n.test(A.namespace))&&(!g||g===A.selector||"**"===g&&A.selector)&&(v.splice(q--,1),A.selector&&v.delegateCount--,p.remove&&p.remove.call(b,A));
0===v.length&&r!==v.length&&((!p.teardown||!1===p.teardown.call(b,n,x.handle))&&f.removeEvent(b,
m,x.handle),delete t[m])
}else for(m in t)f.event.remove(b,m+c[j],d,g,!0);
f.isEmptyObject(t)&&(delete x.handle,f.removeData(b,"events",!0))
}
},customEvent:{
getData:!0,setData:!0,changeData:!0
},trigger:function(d,g,e,j){
if(!e||3!==e.nodeType&&8!==e.nodeType){
var n,m,s,l,r,q,t,p=d.type||d;
l=[];
if(!Pb.test(p+f.event.triggered)&&(0<=p.indexOf("!")&&(p=p.slice(0,-1),n=!0),0<=p.indexOf(".")&&(l=p.split("."),p=l.shift(),l.sort()),e&&!f.event.customEvent[p]||f.event.global[p]))if(d="object"==typeof d?d[f.expando]?
d:new f.Event(p,d):new f.Event(p),d.type=p,d.isTrigger=!0,d.exclusive=n,d.namespace=l.join("."),d.namespace_re=d.namespace?RegExp("(^|\\.)"+l.join("\\.(?:.*\\.|)")+"(\\.|$)"):null,l=0>p.indexOf(":")?"on"+p:"",e){
if(d.result=c,d.target||(d.target=e),g=null!=g?f.makeArray(g):[],g.unshift(d),r=f.event.special[p]||{

},!(r.trigger&&!1===r.trigger.apply(e,g))){
t=[[e,r.bindType||p]];
if(!j&&!r.noBubble&&!f.isWindow(e)){
m=r.delegateType||p;
n=Pb.test(m+p)?e:e.parentNode;
for(s=e;
n;
n=n.parentNode)t.push([n,m]),
s=n;
s===(e.ownerDocument||x)&&t.push([s.defaultView||s.parentWindow||b,m])
}for(m=0;
m<t.length&&!d.isPropagationStopped();
m++)n=t[m][0],d.type=t[m][1],(q=(f._data(n,"events")||{

})[d.type]&&f._data(n,"handle"))&&q.apply(n,g),(q=l&&n[l])&&f.acceptData(n)&&q.apply&&!1===q.apply(n,g)&&d.preventDefault();
return d.type=p,!j&&!d.isDefaultPrevented()&&(!r._default||!1===r._default.apply(e.ownerDocument,g))&&("click"!==p||!f.nodeName(e,"a"))&&f.acceptData(e)&&l&&e[p]&&("focus"!==p&&"blur"!==p||0!==d.target.offsetWidth)&&
!f.isWindow(e)&&(s=e[l],s&&(e[l]=null),f.event.triggered=p,e[p](),f.event.triggered=c,s&&(e[l]=s)),d.result
}
}else for(m in e=f.cache,e)e[m].events&&e[m].events[p]&&f.event.trigger(d,g,e[m].handle.elem,!0)
}
},dispatch:function(d){
d=f.event.fix(d||b.event);
var g,e,j,n,m,s,l=(f._data(this,"events")||{

})[d.type]||[],r=l.delegateCount,q=Y.call(arguments),t=!d.exclusive&&!d.namespace,p=f.event.special[d.type]||{

},v=[];
q[0]=d;
d.delegateTarget=this;
if(!(p.preDispatch&&!1===p.preDispatch.call(this,d))){
if(r&&
(!d.button||"click"!==d.type))for(e=d.target;
e!=this;
e=e.parentNode||this)if(!0!==e.disabled||"click"!==d.type){
n={

};
m=[];
for(g=0;
g<r;
g++)j=l[g],s=j.selector,n[s]===c&&(n[s]=j.needsContext?0<=f(s,this).index(e):f.find(s,this,null,[e]).length),n[s]&&m.push(j);
m.length&&v.push({
elem:e,matches:m
})
}l.length>r&&v.push({
elem:this,matches:l.slice(r)
});
for(g=0;
g<v.length&&!d.isPropagationStopped();
g++){
n=v[g];
d.currentTarget=n.elem;
for(e=0;
e<n.matches.length&&!d.isImmediatePropagationStopped();
e++)if(j=n.matches[e],
t||!d.namespace&&!j.namespace||d.namespace_re&&d.namespace_re.test(j.namespace))d.data=j.data,d.handleObj=j,j=((f.event.special[j.origType]||{

}).handle||j.handler).apply(n.elem,q),j!==c&&(d.result=j,!1===j&&(d.preventDefault(),d.stopPropagation()))
}return p.postDispatch&&p.postDispatch.call(this,d),d.result
}
},props:"attrChange attrName relatedNode srcElement altKey bubbles cancelable ctrlKey currentTarget eventPhase metaKey relatedTarget shiftKey target timeStamp view which".split(" "),fixHooks:{

},
keyHooks:{
props:["char","charCode","key","keyCode"],filter:function(b,c){
return null==b.which&&(b.which=null!=c.charCode?c.charCode:c.keyCode),b
}
},mouseHooks:{
props:"button buttons clientX clientY fromElement offsetX offsetY pageX pageY screenX screenY toElement".split(" "),filter:function(b,d){
var g,f,e,j=d.button,n=d.fromElement;
return null==b.pageX&&null!=d.clientX&&(g=b.target.ownerDocument||x,f=g.documentElement,e=g.body,b.pageX=d.clientX+(f&&f.scrollLeft||e&&e.scrollLeft||0)-(f&&f.clientLeft||
e&&e.clientLeft||0),b.pageY=d.clientY+(f&&f.scrollTop||e&&e.scrollTop||0)-(f&&f.clientTop||e&&e.clientTop||0)),!b.relatedTarget&&n&&(b.relatedTarget=n===b.target?d.toElement:n),!b.which&&j!==c&&(b.which=j&1?1:j&2?3:j&4?2:0),b
}
},fix:function(b){
if(b[f.expando])return b;
var c,d,g=b,e=f.event.fixHooks[b.type]||{

},j=e.props?this.props.concat(e.props):this.props;
b=f.Event(g);
for(c=j.length;
c;
)d=j[--c],b[d]=g[d];
return b.target||(b.target=g.srcElement||x),3===b.target.nodeType&&(b.target=b.target.parentNode),
b.metaKey=!!b.metaKey,e.filter?e.filter(b,g):b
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
f.removeEvent=x.removeEventListener?function(b,c,d){
b.removeEventListener&&b.removeEventListener(c,d,!1)
}:function(b,c,d){
c="on"+c;
b.detachEvent&&("undefined"==typeof b[c]&&(b[c]=null),b.detachEvent(c,d))
};
f.Event=function(b,c){
if(this instanceof f.Event)b&&b.type?(this.originalEvent=b,this.type=b.type,this.isDefaultPrevented=b.defaultPrevented||!1===b.returnValue||b.getPreventDefault&&b.getPreventDefault()?l:j):this.type=b,c&&f.extend(this,c),this.timeStamp=b&&b.timeStamp||f.now(),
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
},isDefaultPrevented:j,isPropagationStopped:j,isImmediatePropagationStopped:j
};

f.each({
mouseenter:"mouseover",mouseleave:"mouseout"
},function(b,c){
f.event.special[b]={
delegateType:c,bindType:c,handle:function(b){
var d,g=b.relatedTarget,y=b.handleObj;
if(!g||g!==this&&!f.contains(this,g))b.type=y.origType,d=y.handler.apply(this,arguments),b.type=c;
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
if(ab.test(this.nodeName)){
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
ab.test(b.nodeName)&&!f._data(b,"_change_attached")&&(f.event.add(b,"change._change",function(b){
this.parentNode&&!b.isSimulated&&!b.isTrigger&&
f.event.simulate("change",this.parentNode,b,!0)
}),f._data(b,"_change_attached",!0))
})
},handle:function(b){
var c=b.target;
if(this!==c||b.isSimulated||b.isTrigger||"radio"!==c.type&&"checkbox"!==c.type)return b.handleObj.handler.apply(this,arguments)
},teardown:function(){
return f.event.remove(this,"._change"),!ab.test(this.nodeName)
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
0===d++&&x.addEventListener(b,g,!0)
},teardown:function(){
0===--d&&x.removeEventListener(b,g,!0)
}
}
});
f.fn.extend({
on:function(b,d,g,e,n){
var m,s;
if("object"==typeof b){
"string"!=typeof d&&(g=g||d,d=c);
for(s in b)this.on(s,d,g,b[s],n);
return this
}null==g&&null==e?(e=d,g=d=c):null==e&&("string"==typeof d?(e=g,g=c):(e=g,g=d,d=c));
if(!1===e)e=j;
else if(!e)return this;
return 1===n&&(m=e,e=function(b){
return f().off(b),m.apply(this,arguments)
},e.guid=m.guid||(m.guid=f.guid++)),this.each(function(){
f.event.add(this,
b,e,g,d)
})
},one:function(b,c,d,g){
return this.on(b,c,d,g,1)
},off:function(b,d,g){
var e,n;
if(b&&b.preventDefault&&b.handleObj)return e=b.handleObj,f(b.delegateTarget).off(e.namespace?e.origType+"."+e.namespace:e.origType,e.selector,e.handler),this;
if("object"==typeof b){
for(n in b)this.off(n,d,b[n]);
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
b.guid||f.guid++,g=0,e=function(d){
var e=(f._data(this,"lastToggle"+b.guid)||0)%g;
return f._data(this,"lastToggle"+b.guid,e+1),d.preventDefault(),c[e].apply(this,arguments)||!1
};
for(e.guid=d;
g<c.length;
)c[g++].guid=d;
return this.click(e)
},hover:function(b,c){
return this.mouseenter(b).mouseleave(c||b)
}
});
f.each("blur focus focusin focusout load resize scroll unload click dblclick mousedown mouseup mousemove mouseover mouseout mouseenter mouseleave change select submit keydown keypress keyup error contextmenu".split(" "),
function(b,c){
f.fn[c]=function(b,d){
return null==d&&(d=b,b=null),0<arguments.length?this.on(c,null,b,d):this.trigger(c)
};
Sc.test(c)&&(f.event.fixHooks[c]=f.event.keyHooks);
Tc.test(c)&&(f.event.fixHooks[c]=f.event.mouseHooks)
});
var Uc=b,H=function(b,c,d,g){
d=d||[];
c=c||U;
var f,e,j,n,m=c.nodeType;
if(!b||"string"!=typeof b)return d;
if(1!==m&&9!==m)return[];
j=Ia(c);
if(!j&&!g&&(f=Vc.exec(b)))if(n=f[1])if(9===m){
e=c.getElementById(n);
if(!e||!e.parentNode)return d;
if(e.id===n)return d.push(e),d
}else{
if(c.ownerDocument&&
(e=c.ownerDocument.getElementById(n))&&Rb(c,e)&&e.id===n)return d.push(e),d
}else{
if(f[2])return na.apply(d,oa.call(c.getElementsByTagName(b),0)),d;
if((n=f[3])&&Sb&&c.getElementsByClassName)return na.apply(d,oa.call(c.getElementsByClassName(n),0)),d
}return bb(b.replace(Ja,"$1"),c,d,g,j)
},ta=function(b){
return function(c){
return"input"===c.nodeName.toLowerCase()&&c.type===b
}
},Tb=function(b){
return function(c){
var d=c.nodeName.toLowerCase();
return("input"===d||"button"===d)&&c.type===b
}
},ia=function(b){
return V(function(c){
return c=
+c,V(function(d,g){
for(var f,e=b([],d.length,c),j=e.length;
j--;
)d[f=e[j]]&&(d[f]=!(g[f]=d[f]))
})
})
},Ka=function(b,c,d){
if(b===c)return d;
for(b=b.nextSibling;
b;
){
if(b===c)return-1;
b=b.nextSibling
}return 1
},Ma=function(b,c){
var d,g,f,e,j,n,m;
if(j=Ub[J][b])return c?0:j.slice(0);
j=b;
n=[];
for(m=K.preFilter;
j;
){
if(!d||(g=Wc.exec(j)))g&&(j=j.slice(g[0].length)),n.push(f=[]);
d=!1;
if(g=Xc.exec(j))f.push(d=new Vb(g.shift())),j=j.slice(d.length),d.type=g[0].replace(Ja," ");
for(e in K.filter)(g=La[e].exec(j))&&
(!m[e]||(g=m[e](g,U,!0)))&&(f.push(d=new Vb(g.shift())),j=j.slice(d.length),d.type=e,d.matches=g);
if(!d)break
}return c?j.length:j?H.error(b):Ub(b,n).slice(0)
},db=function(b,c,d){
var g=c.dir,f=d&&"parentNode"===c.dir,e=Yc++;
return c.first?function(c,d,e){
for(;
c=c[g];
)if(f||1===c.nodeType)return b(c,d,e)
}:function(c,d,u){
if(u)for(;
c=c[g];
){
if((f||1===c.nodeType)&&b(c,d,u))return c
}else for(var j,n=ua+" "+e+" ",m=n+cb;
c=c[g];
)if(f||1===c.nodeType){
if((j=c[J])===m)return c.sizset;
if("string"==typeof j&&
0===j.indexOf(n)){
if(c.sizset)return c
}else{
c[J]=m;
if(b(c,d,u))return c.sizset=!0,c;
c.sizset=!1
}
}
}
},eb=function(b){
return 1<b.length?function(c,d,g){
for(var f=b.length;
f--;
)if(!b[f](c,d,g))return!1;
return!0
}:b[0]
},Na=function(b,c,d,g,f){
for(var e,j=[],n=0,m=b.length,l=null!=c;
n<m;
n++)if(e=b[n])if(!d||d(e,g,f))j.push(e),l&&c.push(n);
return j
},fb=function(b,c,d,g,f,e){
return g&&!g[J]&&(g=fb(g)),f&&!f[J]&&(f=fb(f,e)),V(function(e,j,n,m){
if(!e||!f){
var l,r,q=[],t=[],p=j.length;
if(!(r=e)){
r=c||"*";
var M=
n.nodeType?[n]:n,v=[];
l=0;
for(var A=M.length;
l<A;
l++)H(r,M[l],v,e);
r=v
}M=b&&(e||!c)?Na(r,q,b,n,m):r;
v=d?f||(e?b:p||g)?[]:j:M;
d&&d(M,v,n,m);
if(g){
r=Na(v,t);
g(r,[],n,m);
for(n=r.length;
n--;
)if(l=r[n])v[t[n]]=!(M[t[n]]=l)
}if(e)for(n=b&&v.length;
n--;
){
if(l=v[n])e[q[n]]=!(j[q[n]]=l)
}else v=Na(v===j?v.splice(p,v.length):v),f?f(null,j,v,m):na.apply(j,v)
}
})
},gb=function(b){
var c,d,g,f=b.length,e=K.relative[b[0].type];
d=e||K.relative[" "];
for(var j=e?1:0,n=db(function(b){
return b===c
},d,!0),m=db(function(b){
return-1<
Wb.call(c,b)
},d,!0),l=[function(b,d,g){
return!e&&(g||d!==Oa)||((c=d).nodeType?n(b,d,g):m(b,d,g))
}];
j<f;
j++)if(d=K.relative[b[j].type])l=[db(eb(l),d)];
else{
d=K.filter[b[j].type].apply(null,b[j].matches);
if(d[J]){
for(g=++j;
g<f&&!K.relative[b[g].type];
g++);
return fb(1<j&&eb(l),1<j&&b.slice(0,j-1).join("").replace(Ja,"$1"),d,j<g&&gb(b.slice(j,g)),g<f&&gb(b=b.slice(g)),g<f&&b.join(""))
}l.push(d)
}return eb(l)
},bb=function(b,c,d,g,f){
var e,j,n,m,l=Ma(b);
if(!g&&1===l.length){
j=l[0]=l[0].slice(0);
if(2<j.length&&
"ID"===(n=j[0]).type&&9===c.nodeType&&!f&&K.relative[j[1].type]){
c=K.find.ID(n.matches[0].replace(ja,""),c,f)[0];
if(!c)return d;
b=b.slice(j.shift().length)
}for(e=La.POS.test(b)?-1:j.length-1;
0<=e;
e--){
n=j[e];
if(K.relative[m=n.type])break;
if(m=K.find[m])if(g=m(n.matches[0].replace(ja,""),hb.test(j[0].type)&&c.parentNode||c,f)){
j.splice(e,1);
b=g.length&&j.join("");
if(!b)return na.apply(d,oa.call(g,0)),d;
break
}
}
}return ib(b,l)(g,c,f,d,hb.test(b)),d
},Xb=function(){

},cb,jb,K,Pa,Ia,Rb,ib,kb,va,Oa,Yb=!0,
J=("sizcache"+Math.random()).replace(".",""),Vb=String,U=Uc.document,T=U.documentElement,ua=0,Yc=0,Zc=[].pop,na=[].push,oa=[].slice,Wb=[].indexOf||function(b){
for(var c=0,d=this.length;
c<d;
c++)if(this[c]===b)return c;
return-1
},V=function(b,c){
return b[J]=null==c||c,b
},lb=function(){
var b={

},c=[];
return V(function(d,g){
return c.push(d)>K.cacheLength&&delete b[c.shift()],b[d]=g
},b)
},Zb=lb(),Ub=lb(),$b=lb(),ac="\\[[\\x20\\t\\r\\n\\f]*((?:\\\\.|[-\\w]|[^\\x00-\\xa0])+)[\\x20\\t\\r\\n\\f]*(?:([*^$|!~]?=)[\\x20\\t\\r\\n\\f]*(?:(['\"])((?:\\\\.|[^\\\\])*?)\\3|("+
"(?:\\\\.|[-\\w]|[^\\x00-\\xa0])+".replace("w","w#")+")|)|)[\\x20\\t\\r\\n\\f]*\\]",mb=":((?:\\\\.|[-\\w]|[^\\x00-\\xa0])+)(?:\\((?:(['\"])((?:\\\\.|[^\\\\])*?)\\2|([^()[\\]]*|(?:(?:"+ac+")|[^:]|\\\\.)*|.*))\\)|)",Ja=/^[\x20\t\r\n\f]+|((?:^|[^\\])(?:\\.)*)[\x20\t\r\n\f]+$/g,Wc=/^[\x20\t\r\n\f]*,[\x20\t\r\n\f]*/,Xc=/^[\x20\t\r\n\f]*([\x20\t\r\n\f>+~])[\x20\t\r\n\f]*/,$c=RegExp(mb),Vc=/^(?:#([\w\-]+)|(\w+)|\.([\w\-]+))$/,hb=/[\x20\t\r\n\f]*[+~]/,ad=/h\d/i,bd=/input|select|textarea|button/i,ja=/\\(?!\\)/g,
La={
ID:/^#((?:\\.|[-\w]|[^\x00-\xa0])+)/,CLASS:/^\.((?:\\.|[-\w]|[^\x00-\xa0])+)/,NAME:/^\[name=['"]?((?:\\.|[-\w]|[^\x00-\xa0])+)['"]?\]/,TAG:RegExp("^("+"(?:\\\\.|[-\\w]|[^\\x00-\\xa0])+".replace("w","w*")+")"),ATTR:RegExp("^"+ac),PSEUDO:RegExp("^"+mb),POS:/:(even|odd|eq|gt|lt|nth|first|last)(?:\([\x20\t\r\n\f]*((?:-\d)?\d*)[\x20\t\r\n\f]*\)|)(?=[^-]|$)/i,CHILD:RegExp("^:(only|nth|first|last)-child(?:\\([\\x20\\t\\r\\n\\f]*(even|odd|(([+-]|)(\\d*)n|)[\\x20\\t\\r\\n\\f]*(?:([+-]|)[\\x20\\t\\r\\n\\f]*(\\d+)|))[\\x20\\t\\r\\n\\f]*\\)|)",
"i"),needsContext:RegExp("^[\\x20\\t\\r\\n\\f]*[>+~]|:(even|odd|eq|gt|lt|nth|first|last)(?:\\([\\x20\\t\\r\\n\\f]*((?:-\\d)?\\d*)[\\x20\\t\\r\\n\\f]*\\)|)(?=[^-]|$)","i")
},ba=function(b){
var c=U.createElement("div");
try{
return b(c)
}catch(d){
return!1
}finally{

}
},cd=ba(function(b){
return b.appendChild(U.createComment("")),!b.getElementsByTagName("*").length
}),dd=ba(function(b){
return b.innerHTML="<a href='#'></a>",b.firstChild&&"undefined"!==typeof b.firstChild.getAttribute&&"#"===b.firstChild.getAttribute("href")
}),
ed=ba(function(b){
b.innerHTML="<select></select>";
b=typeof b.lastChild.getAttribute("multiple");
return"boolean"!==b&&"string"!==b
}),Sb=ba(function(b){
return b.innerHTML="<div class='hidden e'></div><div class='hidden'></div>",!b.getElementsByClassName||!b.getElementsByClassName("e").length?!1:(b.lastChild.className="e",2===b.getElementsByClassName("e").length)
}),fd=ba(function(b){
b.id=J+0;
b.innerHTML="<a name='"+J+"'></a><div name='"+J+"'></div>";
T.insertBefore(b,T.firstChild);
var c=U.getElementsByName&&
U.getElementsByName(J).length===2+U.getElementsByName(J+0).length;
return jb=!U.getElementById(J),T.removeChild(b),c
});
try{
oa.call(T.childNodes,0)[0].nodeType
}catch(Pd){
oa=function(b){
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
Pa=H.getText=function(b){
var c,d="",g=0;
if(c=b.nodeType)if(1===c||9===c||11===c){
if("string"==typeof b.textContent)return b.textContent;
for(b=b.firstChild;
b;
b=
b.nextSibling)d+=Pa(b)
}else{
if(3===c||4===c)return b.nodeValue
}else for(;
c=b[g];
g++)d+=Pa(c);
return d
};
Ia=H.isXML=function(b){
return(b=b&&(b.ownerDocument||b).documentElement)?"HTML"!==b.nodeName:!1
};
Rb=H.contains=T.contains?function(b,c){
var d=9===b.nodeType?b.documentElement:b,g=c&&c.parentNode;
return b===g||!(!g||!(1===g.nodeType&&d.contains&&d.contains(g)))
}:T.compareDocumentPosition?function(b,c){
return c&&!!(b.compareDocumentPosition(c)&16)
}:function(b,c){
for(;
c=c.parentNode;
)if(c===b)return!0;

return!1
};
H.attr=function(b,c){
var d,g=Ia(b);
return g||(c=c.toLowerCase()),(d=K.attrHandle[c])?d(b):g||ed?b.getAttribute(c):(d=b.getAttributeNode(c),d?"boolean"==typeof b[c]?b[c]?c:null:d.specified?d.value:null:null)
};
K=H.selectors={
cacheLength:50,createPseudo:V,match:La,attrHandle:dd?{

}:{
href:function(b){
return b.getAttribute("href",2)
},type:function(b){
return b.getAttribute("type")
}
},find:{
ID:jb?function(b,c,d){
if("undefined"!==typeof c.getElementById&&!d)return(b=c.getElementById(b))&&b.parentNode?
[b]:[]
}:function(b,c,d){
if("undefined"!==typeof c.getElementById&&!d)return(c=c.getElementById(b))?c.id===b||"undefined"!==typeof c.getAttributeNode&&c.getAttributeNode("id").value===b?[c]:void 0:[]
},TAG:cd?function(b,c){
if("undefined"!==typeof c.getElementsByTagName)return c.getElementsByTagName(b)
}:function(b,c){
var d=c.getElementsByTagName(b);
if("*"===b){
for(var g,f=[],e=0;
g=d[e];
e++)1===g.nodeType&&f.push(g);
return f
}return d
},NAME:fd&&function(b,c){
if("undefined"!==typeof c.getElementsByName)return c.getElementsByName(name)
},
CLASS:Sb&&function(b,c,d){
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
return b[1]=b[1].toLowerCase(),"nth"===b[1]?(b[2]||H.error(b[0]),b[3]=+(b[3]?b[4]+(b[5]||1):
2*("even"===b[2]||"odd"===b[2])),b[4]=+(b[6]+b[7]||"odd"===b[2])):b[2]&&H.error(b[0]),b
},PSEUDO:function(b){
var c,d;
if(La.CHILD.test(b[0]))return null;
if(b[3])b[2]=b[3];
else if(c=b[4])$c.test(c)&&(d=Ma(c,!0))&&(d=c.indexOf(")",c.length-d)-c.length)&&(c=c.slice(0,d),b[0]=b[0].slice(0,d)),b[2]=c;
return b.slice(0,3)
}
},filter:{
ID:jb?function(b){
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
var c=Zb[J][b];
return c||(c=Zb(b,RegExp("(^|[\\x20\\t\\r\\n\\f])"+b+"([\\x20\\t\\r\\n\\f]|$)"))),function(b){
return c.test(b.className||"undefined"!==typeof b.getAttribute&&b.getAttribute("class")||"")
}
},ATTR:function(b,c,d){
return function(g){
g=H.attr(g,b);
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
var d,g=K.pseudos[b]||K.setFilters[b.toLowerCase()]||H.error("unsupported pseudo: "+b);
return g[J]?g(c):1<g.length?(d=[b,b,"",c],K.setFilters.hasOwnProperty(b.toLowerCase())?V(function(b,d){
for(var f,e=g(b,c),y=e.length;
y--;
)f=Wb.call(b,e[y]),b[f]=!(d[f]=e[y])
}):function(b){
return g(b,0,d)
}):g
}
},pseudos:{
not:V(function(b){
var c=[],d=[],g=ib(b.replace(Ja,"$1"));

return g[J]?V(function(b,c,d,f){
f=g(b,null,f,[]);
for(var e=b.length;
e--;
)if(d=f[e])b[e]=!(c[e]=d)
}):function(b,f,e){
return c[0]=b,g(c,null,e,d),!d.pop()
}
}),has:V(function(b){
return function(c){
return 0<H(b,c).length
}
}),contains:V(function(b){
return function(c){
return-1<(c.textContent||c.innerText||Pa(c)).indexOf(b)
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
return ad.test(b.nodeName)
},text:function(b){
var c,d;
return"input"===b.nodeName.toLowerCase()&&"text"===(c=b.type)&&(null==(d=b.getAttribute("type"))||d.toLowerCase()===c)
},radio:ta("radio"),checkbox:ta("checkbox"),
file:ta("file"),password:ta("password"),image:ta("image"),submit:Tb("submit"),reset:Tb("reset"),button:function(b){
var c=b.nodeName.toLowerCase();
return"input"===c&&"button"===b.type||"button"===c
},input:function(b){
return bd.test(b.nodeName)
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
kb=T.compareDocumentPosition?function(b,c){
return b===c?(va=!0,0):(!b.compareDocumentPosition||!c.compareDocumentPosition?b.compareDocumentPosition:b.compareDocumentPosition(c)&4)?-1:1
}:function(b,c){
if(b===c)return va=
!0,0;
if(b.sourceIndex&&c.sourceIndex)return b.sourceIndex-c.sourceIndex;
var d,g,f=[],e=[];
d=b.parentNode;
g=c.parentNode;
var j=d;
if(d===g)return Ka(b,c);
if(!d)return-1;
if(!g)return 1;
for(;
j;
)f.unshift(j),j=j.parentNode;
for(j=g;
j;
)e.unshift(j),j=j.parentNode;
d=f.length;
g=e.length;
for(j=0;
j<d&&j<g;
j++)if(f[j]!==e[j])return Ka(f[j],e[j]);
return j===d?Ka(b,e[j],-1):Ka(f[j],c,1)
};
[0,0].sort(kb);
Yb=!va;
H.uniqueSort=function(b){
var c,d=1;
va=Yb;
b.sort(kb);
if(va)for(;
c=b[d];
d++)c===b[d-1]&&b.splice(d--,1);

return b
};
H.error=function(b){
throw Error("Syntax error, unrecognized expression: "+b);

};
ib=H.compile=function(b,c){
var d,g=[],f=[],e=$b[J][b];
if(!e){
c||(c=Ma(b));
for(d=c.length;
d--;
)e=gb(c[d]),e[J]?g.push(e):f.push(e);
var j=0<g.length,n=0<f.length,m=function(b,c,d,e,y){
var u,l,r=[],z=0,q="0",t=b&&[],p=null!=y,v=Oa,M=b||n&&K.find.TAG("*",y&&c.parentNode||c),A=ua+=null==v?1:Math.E;
for(p&&(Oa=c!==U&&c,cb=m.el);
null!=(y=M[q]);
q++){
if(n&&y){
for(u=0;
l=f[u];
u++)if(l(y,c,d)){
e.push(y);
break
}p&&(ua=A,cb=
++m.el)
}j&&((y=!l&&y)&&z--,b&&t.push(y))
}z+=q;
if(j&&q!==z){
for(u=0;
l=g[u];
u++)l(t,r,c,d);
if(b){
if(0<z)for(;
q--;
)!t[q]&&!r[q]&&(r[q]=Zc.call(e));
r=Na(r)
}na.apply(e,r);
p&&!b&&0<r.length&&1<z+g.length&&H.uniqueSort(e)
}return p&&(ua=A,Oa=v),t
};
d=(m.el=0,j?V(m):m);
e=$b(b,d)
}return e
};
if(U.querySelectorAll){
var bc,gd=bb,hd=/'|\\/g,id=/\=[\x20\t\r\n\f]*([^'"\]]*)[\x20\t\r\n\f]*\]/g,X=[":focus"],Qa=[":active",":focus"],Ra=T.matchesSelector||T.mozMatchesSelector||T.webkitMatchesSelector||T.oMatchesSelector||
T.msMatchesSelector;
ba(function(b){
b.innerHTML="<select><option selected=''></option></select>";
b.querySelectorAll("[selected]").length||X.push("\\[[\\x20\\t\\r\\n\\f]*(?:checked|disabled|ismap|multiple|readonly|selected|value)");
b.querySelectorAll(":checked").length||X.push(":checked")
});
ba(function(b){
b.innerHTML="<p test=''></p>";
b.querySelectorAll("[test^='']").length&&X.push("[*^$]=[\\x20\\t\\r\\n\\f]*(?:\"\"|'')");
b.innerHTML="<input type='hidden'/>";
b.querySelectorAll(":enabled").length||X.push(":enabled",
":disabled")
});
X=RegExp(X.join("|"));
bb=function(b,c,d,g,f){
if(!g&&!f&&(!X||!X.test(b))){
var e,j,n=!0,m=J;
j=c;
e=9===c.nodeType&&b;
if(1===c.nodeType&&"object"!==c.nodeName.toLowerCase()){
e=Ma(b);
(n=c.getAttribute("id"))?m=n.replace(hd,"\\$&"):c.setAttribute("id",m);
m="[id='"+m+"'] ";
for(j=e.length;
j--;
)e[j]=m+e[j].join("");
j=hb.test(b)&&c.parentNode||c;
e=e.join(",")
}if(e)try{
return na.apply(d,oa.call(j.querySelectorAll(e),0)),d
}catch(l){

}finally{
n||c.removeAttribute("id")
}
}return gd(b,c,d,g,f)
};
Ra&&
(ba(function(b){
bc=Ra.call(b,"div");
try{
Ra.call(b,"[test!='']:sizzle"),Qa.push("!=",mb)
}catch(c){

}
}),Qa=RegExp(Qa.join("|")),H.matchesSelector=function(b,c){
c=c.replace(id,"='$1']");
if(!Ia(b)&&!Qa.test(c)&&(!X||!X.test(c)))try{
var d=Ra.call(b,c);
if(d||bc||b.document&&11!==b.document.nodeType)return d
}catch(g){

}return 0<H(c,null,null,[b]).length
})
}K.pseudos.nth=K.pseudos.eq;
K.filters=Xb.prototype=K.pseudos;
K.setFilters=new Xb;
H.attr=f.attr;
f.find=H;
f.expr=H.selectors;
f.expr[":"]=f.expr.pseudos;
f.unique=
H.uniqueSort;
f.text=H.getText;
f.isXMLDoc=H.isXML;
f.contains=H.contains;
var jd=/Until$/,kd=/^(?:parents|prev(?:Until|All))/,tc=/^.[^:#\[\.,]*$/,cc=f.expr.match.needsContext,ld={
children:!0,contents:!0,next:!0,prev:!0
};
f.fn.extend({
find:function(b){
var c,d,g,e,j,n,m=this;
if("string"!=typeof b)return f(b).filter(function(){
c=0;
for(d=m.length;
c<d;
c++)if(f.contains(m[c],this))return!0
});
n=this.pushStack("","find",b);
c=0;
for(d=this.length;
c<d;
c++)if(g=n.length,f.find(b,this[c],n),0<c)for(e=g;
e<n.length;
e++)for(j=
0;
j<g;
j++)if(n[j]===n[e]){
n.splice(e--,1);
break
}return n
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
return!!b&&("string"==typeof b?cc.test(b)?0<=f(b,this.context).index(this[0]):0<f.filter(b,this).length:0<this.filter(b).length)
},closest:function(b,c){
for(var d,g=0,e=this.length,
j=[],n=cc.test(b)||"string"!=typeof b?f(b,c||this.context):0;
g<e;
g++)for(d=this[g];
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
[b]:b),g=f.merge(this.get(),d);
return this.pushStack(p(d[0])||p(g[0])?g:f.unique(g))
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
return q(b,"nextSibling")
},prev:function(b){
return q(b,"previousSibling")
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
var e=f.map(this,c,d);
return jd.test(b)||
(g=d),g&&"string"==typeof g&&(e=f.filter(g,e)),e=1<this.length&&!ld[b]?f.unique(e):e,1<this.length&&kd.test(b)&&(e=e.reverse()),this.pushStack(e,b,Y.call(arguments).join(","))
}
});
f.extend({
filter:function(b,c,d){
return d&&(b=":not("+b+")"),1===c.length?f.find.matchesSelector(c[0],b)?[c[0]]:[]:f.find.matches(b,c)
},dir:function(b,d,g){
var e=[];
for(b=b[d];
b&&9!==b.nodeType&&(g===c||1!==b.nodeType||!f(b).is(g));
)1===b.nodeType&&e.push(b),b=b[d];
return e
},sibling:function(b,c){
for(var d=[];
b;
b=b.nextSibling)1===
b.nodeType&&b!==c&&d.push(b);
return d
}
});
var tb="abbr|article|aside|audio|bdi|canvas|data|datalist|details|figcaption|figure|footer|header|hgroup|mark|meter|nav|output|progress|section|summary|time|video",md=/ jQuery\d+="(?:null|\d+)"/g,nb=/^\s+/,dc=/<(?!area|br|col|embed|hr|img|input|link|meta|param)(([\w:]+)[^>]*)\/>/gi,ec=/<([\w:]+)/,nd=/<tbody/i,od=/<|&#?\w+;
/,pd=/<(?:script|style|link)/i,qd=/<(?:script|object|embed|option|style)/i,ob=RegExp("<(?:"+tb+")[\\s/>]","i"),ub=/^(?:checkbox|radio)$/,
fc=/checked\s*(?:[^=]|=\s*.checked.)/i,rd=/\/(java|ecma)script/i,sd=/^\s*<!(?:\[CDATA\[|\-\-)|[\]\-]{
2
}>\s*$/g,S={
option:[1,"<select multiple='multiple'>","</select>"],legend:[1,"<fieldset>","</fieldset>"],thead:[1,"<table>","</table>"],tr:[2,"<table><tbody>","</tbody></table>"],td:[3,"<table><tbody><tr>","</tr></tbody></table>"],col:[2,"<table><tbody></tbody><colgroup>","</colgroup></table>"],area:[1,"<map>","</map>"],_default:[0,"",""]
},gc=n(x),pb=gc.appendChild(x.createElement("div"));
S.optgroup=
S.option;
S.tbody=S.tfoot=S.colgroup=S.caption=S.thead;
S.th=S.td;
f.support.htmlSerialize||(S._default=[1,"X<div>","</div>"]);
f.fn.extend({
text:function(b){
return f.access(this,function(b){
return b===c?f.text(this):this.empty().append((this[0]&&this[0].ownerDocument||x).createTextNode(b))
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

},g=0,e=this.length;
if(b===c)return 1===d.nodeType?d.innerHTML.replace(md,""):c;
if("string"==typeof b&&!pd.test(b)&&(f.support.htmlSerialize||!ob.test(b))&&(f.support.leadingWhitespace||!nb.test(b))&&
!S[(ec.exec(b)||["",""])[1].toLowerCase()]){
b=b.replace(dc,"<$1></$2>");
try{
for(;
g<e;
g++)d=this[g]||{

},1===d.nodeType&&(f.cleanData(d.getElementsByTagName("*")),d.innerHTML=b);
d=0
}catch(j){

}
}d&&this.empty().append(b)
},null,b,arguments.length)
},replaceWith:function(b){
return p(this[0])?this.length?this.pushStack(f(f.isFunction(b)?b():b),"replaceWith",b):this:f.isFunction(b)?this.each(function(c){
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
var e,j,n,m=0,l=b[0],r=[],q=this.length;
if(!f.support.checkClone&&1<q&&"string"==typeof l&&fc.test(l))return this.each(function(){
f(this).domManip(b,d,g)
});
if(f.isFunction(l))return this.each(function(e){
var j=f(this);
b[0]=l.call(this,e,d?j.html():c);
j.domManip(b,d,g)
});
if(this[0]){
e=f.buildFragment(b,this,r);
n=e.fragment;

j=n.firstChild;
1===n.childNodes.length&&(n=j);
if(j){
d=d&&f.nodeName(j,"tr");
for(e=e.cacheable||q-1;
m<q;
m++)g.call(d&&f.nodeName(this[m],"table")?this[m].getElementsByTagName("tbody")[0]||this[m].appendChild(this[m].ownerDocument.createElement("tbody")):this[m],m===e?n:f.clone(n,!0,!0))
}n=j=null;
r.length&&f.each(r,function(b,c){
c.src?f.ajax?f.ajax({
url:c.src,type:"GET",dataType:"script",async:!1,global:!1,"throws":!0
}):f.error("no ajax"):f.globalEval((c.text||c.textContent||c.innerHTML||"").replace(sd,
""));
c.parentNode&&c.parentNode.removeChild(c)
})
}return this
}
});
f.buildFragment=function(b,d,g){
var e,j,n,m=b[0];
return d=d||x,d=!d.nodeType&&d[0]||d,d=d.ownerDocument||d,1===b.length&&"string"==typeof m&&512>m.length&&d===x&&"<"===m.charAt(0)&&!qd.test(m)&&(f.support.checkClone||!fc.test(m))&&(f.support.html5Clone||!ob.test(m))&&(j=!0,e=f.fragments[m],n=e!==c),e||(e=d.createDocumentFragment(),f.clean(b,d,e,g),j&&(f.fragments[m]=n&&e)),{
fragment:e,cacheable:j
}
};
f.fragments={

};
f.each({
appendTo:"append",
prependTo:"prepend",insertBefore:"before",insertAfter:"after",replaceAll:"replaceWith"
},function(b,c){
f.fn[b]=function(d){
var g,e=0,j=[];
d=f(d);
var n=d.length;
g=1===this.length&&this[0].parentNode;
if((null==g||g&&11===g.nodeType&&1===g.childNodes.length)&&1===n)return d[c](this[0]),this;
for(;
e<n;
e++)g=(0<e?this.clone(!0):this).get(),f(d[e])[c](g),j=j.concat(g);
return this.pushStack(j,b,d.selector)
}
});
f.extend({
clone:function(b,c,d){
var g,e,j,n;
f.support.html5Clone||f.isXMLDoc(b)||!ob.test("<"+b.nodeName+
">")?n=b.cloneNode(!0):(pb.innerHTML=b.outerHTML,pb.removeChild(n=pb.firstChild));
if((!f.support.noCloneEvent||!f.support.noCloneChecked)&&(1===b.nodeType||11===b.nodeType)&&!f.isXMLDoc(b)){
r(b,n);
g=t(b);
e=t(n);
for(j=0;
g[j];
++j)e[j]&&r(g[j],e[j])
}if(c&&(m(b,n),d)){
g=t(b);
e=t(n);
for(j=0;
g[j];
++j)m(g[j],e[j])
}return n
},clean:function(b,c,d,g){
var e,j,m,l,r,q,t,p=c===x&&gc,A=[];
if(!c||"undefined"==typeof c.createDocumentFragment)c=x;
for(e=0;
null!=(m=b[e]);
e++)if("number"==typeof m&&(m+=""),m){
if("string"==
typeof m)if(od.test(m)){
p=p||n(c);
q=c.createElement("div");
p.appendChild(q);
m=m.replace(dc,"<$1></$2>");
j=(ec.exec(m)||["",""])[1].toLowerCase();
l=S[j]||S._default;
r=l[0];
for(q.innerHTML=l[1]+m+l[2];
r--;
)q=q.lastChild;
if(!f.support.tbody){
r=nd.test(m);
l="table"===j&&!r?q.firstChild&&q.firstChild.childNodes:"<table>"===l[1]&&!r?q.childNodes:[];
for(j=l.length-1;
0<=j;
--j)f.nodeName(l[j],"tbody")&&!l[j].childNodes.length&&l[j].parentNode.removeChild(l[j])
}!f.support.leadingWhitespace&&nb.test(m)&&q.insertBefore(c.createTextNode(nb.exec(m)[0]),
q.firstChild);
m=q.childNodes;
q.parentNode.removeChild(q)
}else m=c.createTextNode(m);
m.nodeType?A.push(m):f.merge(A,m)
}q&&(m=q=p=null);
if(!f.support.appendChecked)for(e=0;
null!=(m=A[e]);
e++)f.nodeName(m,"input")?v(m):"undefined"!=typeof m.getElementsByTagName&&f.grep(m.getElementsByTagName("input"),v);
if(d){
b=function(b){
if(!b.type||rd.test(b.type))return g?g.push(b.parentNode?b.parentNode.removeChild(b):b):d.appendChild(b)
};
for(e=0;
null!=(m=A[e]);
e++)if(!f.nodeName(m,"script")||!b(m))d.appendChild(m),
"undefined"!=typeof m.getElementsByTagName&&(t=f.grep(f.merge([],m.getElementsByTagName("script")),b),A.splice.apply(A,[e+1,0].concat(t)),e+=t.length)
}return A
},cleanData:function(b,c){
for(var d,g,e,j,n=0,m=f.expando,l=f.cache,r=f.support.deleteExpando,q=f.event.special;
null!=(e=b[n]);
n++)if(c||f.acceptData(e))if(d=(g=e[m])&&l[g]){
if(d.events)for(j in d.events)q[j]?f.event.remove(e,j):f.removeEvent(e,j,d.handle);
l[g]&&(delete l[g],r?delete e[m]:e.removeAttribute?e.removeAttribute(m):e[m]=null,f.deletedIds.push(g))
}
}
});

var Sa,ca;
f.uaMatch=function(b){
b=b.toLowerCase();
b=/(chrome)[ \/]([\w.]+)/.exec(b)||/(webkit)[ \/]([\w.]+)/.exec(b)||/(opera)(?:.*version|)[ \/]([\w.]+)/.exec(b)||/(msie) ([\w.]+)/.exec(b)||0>b.indexOf("compatible")&&/(mozilla)(?:.*? rv:([\w.]+)|)/.exec(b)||[];
return{
browser:b[1]||"",version:b[2]||"0"
}
};
Sa=f.uaMatch(yc.userAgent);
ca={

};
Sa.browser&&(ca[Sa.browser]=!0,ca.version=Sa.version);
ca.chrome?ca.webkit=!0:ca.webkit&&(ca.safari=!0);
f.browser=ca;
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
var c=b(x);
return b
};
var N,la,ma,qb=/alpha\([^)]*\)/i,td=/opacity=([^)]*)/,ud=/^(top|right|bottom|left)$/,vd=/^(none|table(?!-c[ea]).+)/,hc=/^margin/,uc=RegExp("^("+Ca+")(.*)$","i"),wa=RegExp("^("+Ca+")(?!px)[a-z%]+$","i"),wd=RegExp("^([-+])=("+Ca+")","i"),Va={

},xd={
position:"absolute",
visibility:"hidden",display:"block"
},ic={
letterSpacing:0,fontWeight:400
},ea=["Top","Right","Bottom","Left"],vb=["Webkit","O","Moz","ms"],yd=f.fn.toggle;
f.fn.extend({
css:function(b,d){
return f.access(this,function(b,d,g){
return g!==c?f.style(b,d,g):f.css(b,d)
},b,d,1<arguments.length)
},show:function(){
return F(this,!0)
},hide:function(){
return F(this)
},toggle:function(b,c){
var d="boolean"==typeof b;
return f.isFunction(b)&&f.isFunction(c)?yd.apply(this,arguments):this.each(function(){
(d?b:C(this))?f(this).show():
f(this).hide()
})
}
});
f.extend({
cssHooks:{
opacity:{
get:function(b,c){
if(c){
var d=N(b,"opacity");
return""===d?"1":d
}
}
}
},cssNumber:{
fillOpacity:!0,fontWeight:!0,lineHeight:!0,opacity:!0,orphans:!0,widows:!0,zIndex:!0,zoom:!0
},cssProps:{
"float":f.support.cssFloat?"cssFloat":"styleFloat"
},style:function(b,d,g,e){
if(b&&!(3===b.nodeType||8===b.nodeType||!b.style)){
var j,n,m,l=f.camelCase(d),r=b.style;
d=f.cssProps[l]||(f.cssProps[l]=A(r,l));
m=f.cssHooks[d]||f.cssHooks[l];
if(g===c)return m&&"get"in m&&(j=m.get(b,
!1,e))!==c?j:r[d];
n=typeof g;
"string"===n&&(j=wd.exec(g))&&(g=(j[1]+1)*j[2]+parseFloat(f.css(b,d)),n="number");
if(!(null==g||"number"===n&&isNaN(g)))if("number"===n&&!f.cssNumber[l]&&(g+="px"),!m||!("set"in m)||(g=m.set(b,g,e))!==c)try{
r[d]=g
}catch(q){

}
}
},css:function(b,d,g,e){
var j,n,m,l=f.camelCase(d);
return d=f.cssProps[l]||(f.cssProps[l]=A(b.style,l)),m=f.cssHooks[d]||f.cssHooks[l],m&&"get"in m&&(j=m.get(b,!0,e)),j===c&&(j=N(b,d)),"normal"===j&&d in ic&&(j=ic[d]),g||e!==c?(n=parseFloat(j),g||
f.isNumeric(n)?n||0:j):j
},swap:function(b,c,d){
var g,e={

};
for(g in c)e[g]=b.style[g],b.style[g]=c[g];
d=d.call(b);
for(g in c)b.style[g]=e[g];
return d
}
});
b.getComputedStyle?N=function(c,d){
var g,e,j,n,m=b.getComputedStyle(c,null),l=c.style;
return m&&(g=m[d],""===g&&!f.contains(c.ownerDocument,c)&&(g=f.style(c,d)),wa.test(g)&&hc.test(d)&&(e=l.width,j=l.minWidth,n=l.maxWidth,l.minWidth=l.maxWidth=l.width=g,g=m.width,l.width=e,l.minWidth=j,l.maxWidth=n)),g
}:x.documentElement.currentStyle&&(N=function(b,
c){
var d,g,e=b.currentStyle&&b.currentStyle[c],f=b.style;
return null==e&&f&&f[c]&&(e=f[c]),wa.test(e)&&!ud.test(c)&&(d=f.left,g=b.runtimeStyle&&b.runtimeStyle.left,g&&(b.runtimeStyle.left=b.currentStyle.left),f.left="fontSize"===c?"1em":e,e=f.pixelLeft+"px",f.left=d,g&&(b.runtimeStyle.left=g)),""===e?"auto":e
});
f.each(["height","width"],function(b,c){
f.cssHooks[c]={
get:function(b,d,g){
if(d)return 0===b.offsetWidth&&vd.test(N(b,"display"))?f.swap(b,xd,function(){
return Z(b,c,g)
}):Z(b,c,g)
},set:function(b,
d,g){
return B(b,d,g?D(b,c,g,f.support.boxSizing&&"border-box"===f.css(b,"boxSizing")):0)
}
}
});
f.support.opacity||(f.cssHooks.opacity={
get:function(b,c){
return td.test((c&&b.currentStyle?b.currentStyle.filter:b.style.filter)||"")?0.01*parseFloat(RegExp.$1)+"":c?"1":""
},set:function(b,c){
var d=b.style,g=b.currentStyle,e=f.isNumeric(c)?"alpha(opacity="+100*c+")":"",j=g&&g.filter||d.filter||"";
d.zoom=1;
if(!(1<=c&&""===f.trim(j.replace(qb,""))&&d.removeAttribute&&(d.removeAttribute("filter"),g&&!g.filter)))d.filter=
qb.test(j)?j.replace(qb,e):j+" "+e
}
});
f(function(){
f.support.reliableMarginRight||(f.cssHooks.marginRight={
get:function(b,c){
return f.swap(b,{
display:"inline-block"
},function(){
if(c)return N(b,"marginRight")
})
}
});
!f.support.pixelPosition&&f.fn.position&&f.each(["top","left"],function(b,c){
f.cssHooks[c]={
get:function(b,d){
if(d){
var g=N(b,c);
return wa.test(g)?f(b).position()[c]+"px":g
}
}
}
})
});
f.expr&&f.expr.filters&&(f.expr.filters.hidden=function(b){
return 0===b.offsetWidth&&0===b.offsetHeight||!f.support.reliableHiddenOffsets&&
"none"===(b.style&&b.style.display||N(b,"display"))
},f.expr.filters.visible=function(b){
return!f.expr.filters.hidden(b)
});
f.each({
margin:"",padding:"",border:"Width"
},function(b,c){
f.cssHooks[b+c]={
expand:function(d){
var g="string"==typeof d?d.split(" "):[d],e={

};
for(d=0;
4>d;
d++)e[b+ea[d]+c]=g[d]||g[d-2]||g[0];
return e
}
};
hc.test(b)||(f.cssHooks[b+c].set=B)
});
var zd=/%20/g,vc=/\[\]$/,jc=/\r?\n/g,Ad=/^(?:color|date|datetime|datetime-local|email|hidden|month|number|password|range|search|tel|text|time|url|week)$/i,
Bd=/^(?:select|textarea)/i;
f.fn.extend({
serialize:function(){
return f.param(this.serializeArray())
},serializeArray:function(){
return this.map(function(){
return this.elements?f.makeArray(this.elements):this
}).filter(function(){
return this.name&&!this.disabled&&(this.checked||Bd.test(this.nodeName)||Ad.test(this.type))
}).map(function(b,c){
var d=f(this).val();
return null==d?null:f.isArray(d)?f.map(d,function(b){
return{
name:c.name,value:b.replace(jc,"\r\n")
}
}):{
name:c.name,value:d.replace(jc,"\r\n")
}
}).get()
}
});

f.param=function(b,d){
var g,e=[],j=function(b,c){
c=f.isFunction(c)?c():null==c?"":c;
e[e.length]=encodeURIComponent(b)+"="+encodeURIComponent(c)
};
d===c&&(d=f.ajaxSettings&&f.ajaxSettings.traditional);
if(f.isArray(b)||b.jquery&&!f.isPlainObject(b))f.each(b,function(){
j(this.name,this.value)
});
else for(g in b)G(g,b[g],d,j);
return e.join("&").replace(zd,"+")
};
var pa,ka,Cd=/#.*$/,Dd=/^(.*?):[ \t]*([^\r\n]*)\r?$/mg,Ed=/^(?:GET|HEAD)$/,Fd=/^\/\//,kc=/\?/,Gd=/<script\b[^<]*(?:(?!<\/script>)<[^<]*)*<\/script>/gi,
Hd=/([?&])_=[^&]*/,lc=/^([\w\+\.\-]+:)(?:\/\/([^\/?#:]*)(?::(\d+)|)|)/,mc=f.fn.load,Wa={

},nc={

},oc=["*/"]+["*"];
try{
ka=xc.href
}catch(Qd){
ka=x.createElement("a"),ka.href="",ka=ka.href
}pa=lc.exec(ka.toLowerCase())||[];
f.fn.load=function(b,d,g){
if("string"!=typeof b&&mc)return mc.apply(this,arguments);
if(!this.length)return this;
var e,j,n,m=this,l=b.indexOf(" ");
return 0<=l&&(e=b.slice(l,b.length),b=b.slice(0,l)),f.isFunction(d)?(g=d,d=c):d&&"object"==typeof d&&(j="POST"),f.ajax({
url:b,type:j,dataType:"html",
data:d,complete:function(b,c){
g&&m.each(g,n||[b.responseText,c,b])
}
}).done(function(b){
n=arguments;
m.html(e?f("<div>").append(b.replace(Gd,"")).find(e):b)
}),this
};
f.each("ajaxStart ajaxStop ajaxComplete ajaxError ajaxSuccess ajaxSend".split(" "),function(b,c){
f.fn[c]=function(b){
return this.on(c,b)
}
});
f.each(["get","post"],function(b,d){
f[d]=function(b,g,e,j){
return f.isFunction(g)&&(j=j||e,e=g,g=c),f.ajax({
type:d,url:b,data:g,success:e,dataType:j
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
return c?xb(b,f.ajaxSettings):(c=b,b=f.ajaxSettings),xb(b,c),b
},ajaxSettings:{
url:ka,isLocal:/^(?:about|app|app\-storage|.+\-extension|file|res|widget):$/.test(pa[1]),global:!0,type:"GET",contentType:"application/x-www-form-urlencoded;
 charset=UTF-8",processData:!0,async:!0,accepts:{
xml:"application/xml, text/xml",html:"text/html",text:"text/plain",json:"application/json, text/javascript","*":oc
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
},ajaxPrefilter:wb(Wa),ajaxTransport:wb(nc),ajax:function(b,d){
function g(b,d,n,r){
var t,y,u,z,M,P=d;
if(2!==F){
F=2;
l&&clearTimeout(l);
m=c;
j=r||"";
E.readyState=0<b?4:0;
if(n){
z=p;
r=E;
var R,B,D,I,K=z.contents,J=z.dataTypes,L=z.responseFields;
for(B in L)B in n&&(r[L[B]]=n[B]);
for(;
"*"===J[0];
)J.shift(),
R===c&&(R=z.mimeType||r.getResponseHeader("content-type"));
if(R)for(B in K)if(K[B]&&K[B].test(R)){
J.unshift(B);
break
}if(J[0]in n)D=J[0];
else{
for(B in n){
if(!J[0]||z.converters[B+" "+J[0]]){
D=B;
break
}I||(I=B)
}D=D||I
}z=n=D?(D!==J[0]&&J.unshift(D),n[D]):void 0
}if(200<=b&&300>b||304===b)if(p.ifModified&&(M=E.getResponseHeader("Last-Modified"),M&&(f.lastModified[e]=M),M=E.getResponseHeader("Etag"),M&&(f.etag[e]=M)),304===b)P="notmodified",t=!0;
else{
var G;
a:{
t=p;
y=z;
var N,P=t.dataTypes.slice();
n=P[0];
R=
{

};
B=0;
t.dataFilter&&(y=t.dataFilter(y,t.dataType));
if(P[1])for(G in t.converters)R[G.toLowerCase()]=t.converters[G];
for(;
u=P[++B];
)if("*"!==u){
if("*"!==n&&n!==u){
G=R[n+" "+u]||R["* "+u];
if(!G)for(N in R)if(M=N.split(" "),M[1]===u&&(G=R[n+" "+M[0]]||R["* "+M[0]])){
!0===G?G=R[N]:!0!==R[N]&&(u=M[0],P.splice(B--,0,u));
break
}if(!0!==G)if(G&&t["throws"])y=G(y);
else try{
y=G(y)
}catch(O){
G={
state:"parsererror",error:G?O:"No conversion from "+n+" to "+u
};
break a
}
}n=u
}G={
state:"success",data:y
}
}t=G;
P=t.state;

y=t.data;
u=t.error;
t=!u
}else if(u=P,!P||b)P="error",0>b&&(b=0);
E.status=b;
E.statusText=(d||P)+"";
t?x.resolveWith(v,[y,P,E]):x.rejectWith(v,[E,P,u]);
E.statusCode(H);
H=c;
q&&A.trigger("ajax"+(t?"Success":"Error"),[E,p,t?y:u]);
C.fireWith(v,[E,P]);
q&&(A.trigger("ajaxComplete",[E,p]),--f.active||f.event.trigger("ajaxStop"))
}
}"object"==typeof b&&(d=b,b=c);
d=d||{

};
var e,j,n,m,l,r,q,t,p=f.ajaxSetup({

},d),v=p.context||p,A=v!==p&&(v.nodeType||v instanceof f)?f(v):f.event,x=f.Deferred(),C=f.Callbacks("once memory"),
H=p.statusCode||{

},B={

},D={

},F=0,I="canceled",E={
readyState:0,setRequestHeader:function(b,c){
if(!F){
var d=b.toLowerCase();
b=D[d]=D[d]||b;
B[b]=c
}return this
},getAllResponseHeaders:function(){
return 2===F?j:null
},getResponseHeader:function(b){
var d;
if(2===F){
if(!n)for(n={

};
d=Dd.exec(j);
)n[d[1].toLowerCase()]=d[2];
d=n[b.toLowerCase()]
}return d===c?null:d
},overrideMimeType:function(b){
return F||(p.mimeType=b),this
},abort:function(b){
return b=b||I,m&&m.abort(b),g(0,b),this
}
};
x.promise(E);
E.success=E.done;

E.error=E.fail;
E.complete=C.add;
E.statusCode=function(b){
if(b){
var c;
if(2>F)for(c in b)H[c]=[H[c],b[c]];
else c=b[E.status],E.always(c)
}return this
};
p.url=((b||p.url)+"").replace(Cd,"").replace(Fd,pa[1]+"//");
p.dataTypes=f.trim(p.dataType||"*").toLowerCase().split(fa);
null==p.crossDomain&&(r=lc.exec(p.url.toLowerCase())||!1,p.crossDomain=r&&r.join(":")+(r[3]?"":"http:"===r[1]?80:443)!==pa.join(":")+(pa[3]?"":"http:"===pa[1]?80:443));
p.data&&p.processData&&"string"!=typeof p.data&&(p.data=f.param(p.data,
p.traditional));
xa(Wa,p,d,E);
if(2===F)return E;
q=p.global;
p.type=p.type.toUpperCase();
p.hasContent=!Ed.test(p.type);
q&&0===f.active++&&f.event.trigger("ajaxStart");
if(!p.hasContent&&(p.data&&(p.url+=(kc.test(p.url)?"&":"?")+p.data,delete p.data),e=p.url,!1===p.cache)){
r=f.now();
var K=p.url.replace(Hd,"$1_="+r);
p.url=K+(K===p.url?(kc.test(p.url)?"&":"?")+"_="+r:"")
}(p.data&&p.hasContent&&!1!==p.contentType||d.contentType)&&E.setRequestHeader("Content-Type",p.contentType);
p.ifModified&&(e=e||p.url,
f.lastModified[e]&&E.setRequestHeader("If-Modified-Since",f.lastModified[e]),f.etag[e]&&E.setRequestHeader("If-None-Match",f.etag[e]));
E.setRequestHeader("Accept",p.dataTypes[0]&&p.accepts[p.dataTypes[0]]?p.accepts[p.dataTypes[0]]+("*"!==p.dataTypes[0]?", "+oc+";
 q=0.01":""):p.accepts["*"]);
for(t in p.headers)E.setRequestHeader(t,p.headers[t]);
if(!p.beforeSend||!1!==p.beforeSend.call(v,E,p)&&2!==F){
I="abort";
for(t in{
success:1,error:1,complete:1
})E[t](p[t]);
if(m=xa(nc,p,d,E)){
E.readyState=1;
q&&A.trigger("ajaxSend",
[E,p]);
p.async&&0<p.timeout&&(l=setTimeout(function(){
E.abort("timeout")
},p.timeout));
try{
F=1,m.send(B,g)
}catch(J){
if(2>F)g(-1,J);
else throw J;

}
}else g(-1,"No Transport");
return E
}return E.abort()
},active:0,lastModified:{

},etag:{

}
});
var pc=[],Id=/\?/,Ta=/(=)\?(?=&|$)|\?\?/,Jd=f.now();
f.ajaxSetup({
jsonp:"callback",jsonpCallback:function(){
var b=pc.pop()||f.expando+"_"+Jd++;
return this[b]=!0,b
}
});
f.ajaxPrefilter("json jsonp",function(d,g,e){
var j,n,m,l=d.data,r=d.url,q=!1!==d.jsonp,p=q&&Ta.test(r),
t=q&&!p&&"string"==typeof l&&!(d.contentType||"").indexOf("application/x-www-form-urlencoded")&&Ta.test(l);
if("jsonp"===d.dataTypes[0]||p||t)return j=d.jsonpCallback=f.isFunction(d.jsonpCallback)?d.jsonpCallback():d.jsonpCallback,n=b[j],p?d.url=r.replace(Ta,"$1"+j):t?d.data=l.replace(Ta,"$1"+j):q&&(d.url+=(Id.test(r)?"&":"?")+d.jsonp+"="+j),d.converters["script json"]=function(){
return m||f.error(j+" was not called"),m[0]
},d.dataTypes[0]="json",b[j]=function(){
m=arguments
},e.always(function(){
b[j]=
n;
d[j]&&(d.jsonpCallback=g.jsonpCallback,pc.push(j));
m&&f.isFunction(n)&&n(m[0]);
m=n=c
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
x.head||x.getElementsByTagName("head")[0]||x.documentElement;
return{
send:function(e,f){
d=x.createElement("script");
d.async="async";
b.scriptCharset&&(d.charset=b.scriptCharset);
d.src=b.url;
d.onload=d.onreadystatechange=function(b,e){
if(e||!d.readyState||/loaded|complete/.test(d.readyState))d.onload=d.onreadystatechange=null,g&&d.parentNode&&g.removeChild(d),d=c,e||f(200,"success")
};
g.insertBefore(d,g.firstChild)
},abort:function(){
d&&d.onload(0,1)
}
}
}
});
var qa,rb=b.ActiveXObject?function(){
for(var b in qa)qa[b](0,
1)
}:!1,Kd=0;
f.ajaxSettings.xhr=b.ActiveXObject?function(){
var c;
if(!(c=!this.isLocal&&yb()))a:{
try{
c=new b.ActiveXObject("Microsoft.XMLHTTP");
break a
}catch(d){

}c=void 0
}return c
}:yb;
var sb=f.ajaxSettings.xhr();
f.extend(f.support,{
ajax:!!sb,cors:!!sb&&"withCredentials"in sb
});
f.support.ajax&&f.ajaxTransport(function(d){
if(!d.crossDomain||f.support.cors){
var g;
return{
send:function(e,j){
var n,m,l=d.xhr();
d.username?l.open(d.type,d.url,d.async,d.username,d.password):l.open(d.type,d.url,d.async);
if(d.xhrFields)for(m in d.xhrFields)l[m]=
d.xhrFields[m];
d.mimeType&&l.overrideMimeType&&l.overrideMimeType(d.mimeType);
!d.crossDomain&&!e["X-Requested-With"]&&(e["X-Requested-With"]="XMLHttpRequest");
try{
for(m in e)l.setRequestHeader(m,e[m])
}catch(r){

}l.send(d.hasContent&&d.data||null);
g=function(b,e){
var m,r,q,p,t;
try{
if(g&&(e||4===l.readyState))if(g=c,n&&(l.onreadystatechange=f.noop,rb&&delete qa[n]),e)4!==l.readyState&&l.abort();
else{
m=l.status;
q=l.getAllResponseHeaders();
p={

};
(t=l.responseXML)&&t.documentElement&&(p.xml=t);
try{
p.text=
l.responseText
}catch(v){

}try{
r=l.statusText
}catch(z){
r=""
}!m&&d.isLocal&&!d.crossDomain?m=p.text?200:404:1223===m&&(m=204)
}
}catch(A){
e||j(-1,A)
}p&&j(m,r,p,q)
};
d.async?4===l.readyState?setTimeout(g,0):(n=++Kd,rb&&(qa||(qa={

},f(b).unload(rb)),qa[n]=g),l.onreadystatechange=g):g()
},abort:function(){
g&&g(0,1)
}
}
}
});
var ya,Ua,Ld=/^(?:toggle|show|hide)$/,Md=RegExp("^(?:([-+])=|)("+Ca+")([a-z%]*)$","i"),Nd=/queueHooks$/,za=[function(b,c,d){
var g,e,j,n,m,l,r=this,q=b.style,p={

},t=[],v=b.nodeType&&C(b);
d.queue||
(m=f._queueHooks(b,"fx"),null==m.unqueued&&(m.unqueued=0,l=m.empty.fire,m.empty.fire=function(){
m.unqueued||l()
}),m.unqueued++,r.always(function(){
r.always(function(){
m.unqueued--;
f.queue(b,"fx").length||m.empty.fire()
})
}));
1===b.nodeType&&("height"in c||"width"in c)&&(d.overflow=[q.overflow,q.overflowX,q.overflowY],"inline"===f.css(b,"display")&&"none"===f.css(b,"float")&&(!f.support.inlineBlockNeedsLayout||"inline"===da(b.nodeName)?q.display="inline-block":q.zoom=1));
d.overflow&&(q.overflow="hidden",
f.support.shrinkWrapBlocks||r.done(function(){
q.overflow=d.overflow[0];
q.overflowX=d.overflow[1];
q.overflowY=d.overflow[2]
}));
for(g in c)e=c[g],Ld.exec(e)&&(delete c[g],e!==(v?"hide":"show")&&t.push(g));
if(e=t.length){
j=f._data(b,"fxshow")||f._data(b,"fxshow",{

});
v?f(b).show():r.done(function(){
f(b).hide()
});
r.done(function(){
var c;
f.removeData(b,"fxshow",!0);
for(c in p)f.style(b,c,p[c])
});
for(g=0;
g<e;
g++)c=t[g],n=r.createTween(c,v?j[c]:0),p[c]=j[c]||f.style(b,c),c in j||(j[c]=n.start,v&&(n.end=n.start,
n.start="width"===c||"height"===c?1:0))
}
}],ra={
"*":[function(b,c){
var d,g,e=this.createTween(b,c),j=Md.exec(c),n=e.cur(),m=+n||0,l=1,r=20;
if(j){
d=+j[2];
g=j[3]||(f.cssNumber[b]?"":"px");
if("px"!==g&&m){
m=f.css(e.elem,b,!0)||d||1;
do l=l||".5",m/=l,f.style(e.elem,b,m+g);
while(l!==(l=e.cur()/n)&&1!==l&&--r)
}e.unit=g;
e.start=m;
e.end=j[1]?m+(j[1]+1)*d:d
}return e
}]
};
f.Animation=f.extend(Ab,{
tweener:function(b,c){
f.isFunction(b)?(c=b,b=["*"]):b=b.split(" ");
for(var d,g=0,e=b.length;
g<e;
g++)d=b[g],ra[d]=ra[d]||
[],ra[d].unshift(c)
},prefilter:function(b,c){
c?za.unshift(b):za.push(b)
}
});
f.Tween=O;
O.prototype={
constructor:O,init:function(b,c,d,g,e,j){
this.elem=b;
this.prop=d;
this.easing=e||"swing";
this.options=c;
this.start=this.now=this.cur();
this.end=g;
this.unit=j||(f.cssNumber[d]?"":"px")
},cur:function(){
var b=O.propHooks[this.prop];
return b&&b.get?b.get(this):O.propHooks._default.get(this)
},run:function(b){
var c,d=O.propHooks[this.prop];
return this.options.duration?this.pos=c=f.easing[this.easing](b,this.options.duration*
b,0,1,this.options.duration):this.pos=c=b,this.now=(this.end-this.start)*c+this.start,this.options.step&&this.options.step.call(this.elem,this.now,this),d&&d.set?d.set(this):O.propHooks._default.set(this),this
}
};
O.prototype.init.prototype=O.prototype;
O.propHooks={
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
O.propHooks.scrollTop=O.propHooks.scrollLeft={
set:function(b){
b.elem.nodeType&&b.elem.parentNode&&(b.elem[b.prop]=b.now)
}
};
f.each(["toggle","show","hide"],function(b,c){
var d=f.fn[c];
f.fn[c]=function(g,e,j){
return null==g||"boolean"==typeof g||!b&&f.isFunction(g)&&f.isFunction(e)?d.apply(this,arguments):this.animate(Aa(c,!0),g,e,j)
}
});
f.fn.extend({
fadeTo:function(b,c,d,g){
return this.filter(C).css("opacity",
0).show().end().animate({
opacity:c
},b,d,g)
},animate:function(b,c,d,g){
var e=f.isEmptyObject(b),j=f.speed(c,d,g);
c=function(){
var c=Ab(this,f.extend({

},b),j);
e&&c.stop(!0)
};
return e||!1===j.queue?this.each(c):this.queue(j.queue,c)
},stop:function(b,d,g){
var e=function(b){
var c=b.stop;
delete b.stop;
c(g)
};
return"string"!=typeof b&&(g=d,d=b,b=c),d&&!1!==b&&this.queue(b||"fx",[]),this.each(function(){
var c=!0,d=null!=b&&b+"queueHooks",j=f.timers,n=f._data(this);
if(d)n[d]&&n[d].stop&&e(n[d]);
else for(d in n)n[d]&&
n[d].stop&&Nd.test(d)&&e(n[d]);
for(d=j.length;
d--;
)j[d].elem===this&&(null==b||j[d].queue===b)&&(j[d].anim.stop(g),c=!1,j.splice(d,1));
(c||!g)&&f.dequeue(this,b)
})
}
});
f.each({
slideDown:Aa("show"),slideUp:Aa("hide"),slideToggle:Aa("toggle"),fadeIn:{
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
f.fx=O.prototype.init;
f.fx.tick=function(){
for(var b,c=f.timers,
d=0;
d<c.length;
d++)b=c[d],!b()&&c[d]===b&&c.splice(d--,1);
c.length||f.fx.stop()
};
f.fx.timer=function(b){
b()&&f.timers.push(b)&&!Ua&&(Ua=setInterval(f.fx.tick,f.fx.interval))
};
f.fx.interval=13;
f.fx.stop=function(){
clearInterval(Ua);
Ua=null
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
var qc=/^(?:body|html)$/i;
f.fn.offset=function(b){
if(arguments.length)return b===
c?this:this.each(function(c){
f.offset.setOffset(this,b,c)
});
var d,g,e,j,n,m,l,r={
top:0,left:0
},q=this[0],p=q&&q.ownerDocument;
if(p)return(g=p.body)===q?f.offset.bodyOffset(q):(d=p.documentElement,f.contains(d,q)?("undefined"!=typeof q.getBoundingClientRect&&(r=q.getBoundingClientRect()),e=Bb(p),j=d.clientTop||g.clientTop||0,n=d.clientLeft||g.clientLeft||0,m=e.pageYOffset||d.scrollTop,l=e.pageXOffset||d.scrollLeft,{
top:r.top+m-j,left:r.left+l-n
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
var g=f.css(b,"position");
"static"===g&&(b.style.position="relative");
var e=f(b),j=e.offset(),n=f.css(b,"top"),m=f.css(b,"left"),l={

},r={

},q,p;
("absolute"===g||"fixed"===g)&&-1<f.inArray("auto",[n,m])?(r=e.position(),q=r.top,p=r.left):(q=parseFloat(n)||0,p=parseFloat(m)||0);
f.isFunction(c)&&(c=c.call(b,d,j));
null!=
c.top&&(l.top=c.top-j.top+q);
null!=c.left&&(l.left=c.left-j.left+p);
"using"in c?c.using.call(b,l):e.css(l)
}
};
f.fn.extend({
position:function(){
if(this[0]){
var b=this[0],c=this.offsetParent(),d=this.offset(),g=qc.test(c[0].nodeName)?{
top:0,left:0
}:c.offset();
return d.top-=parseFloat(f.css(b,"marginTop"))||0,d.left-=parseFloat(f.css(b,"marginLeft"))||0,g.top+=parseFloat(f.css(c[0],"borderTopWidth"))||0,g.left+=parseFloat(f.css(c[0],"borderLeftWidth"))||0,{
top:d.top-g.top,left:d.left-g.left
}
}
},offsetParent:function(){
return this.map(function(){
for(var b=
this.offsetParent||x.body;
b&&!qc.test(b.nodeName)&&"static"===f.css(b,"position");
)b=b.offsetParent;
return b||x.body
})
}
});
f.each({
scrollLeft:"pageXOffset",scrollTop:"pageYOffset"
},function(b,d){
var g=/Y/.test(d);
f.fn[b]=function(e){
return f.access(this,function(b,e,j){
var n=Bb(b);
if(j===c)return n?d in n?n[d]:n.document.documentElement[e]:b[e];
n?n.scrollTo(g?f(n).scrollLeft():j,g?j:f(n).scrollTop()):b[e]=j
},b,e,arguments.length,null)
}
});
f.each({
Height:"height",Width:"width"
},function(b,d){
f.each({
padding:"inner"+
b,content:d,"":"outer"+b
},function(g,e){
f.fn[e]=function(e,j){
var n=arguments.length&&(g||"boolean"!=typeof e),m=g||(!0===e||!0===j?"margin":"border");
return f.access(this,function(d,g,e){
var j;
return f.isWindow(d)?d.document.documentElement["client"+b]:9===d.nodeType?(j=d.documentElement,Math.max(d.body["scroll"+b],j["scroll"+b],d.body["offset"+b],j["offset"+b],j["client"+b])):e===c?f.css(d,g,e,m):f.style(d,g,e,m)
},d,n?e:c,n,null)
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
j++)if(e=c[j].e,c[j].m.length&&"object"===typeof c[j].m)for(var p=0,q=c[j].m.length;
p<q;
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
d.ctx||q();
if("undefined"!==typeof b&&0<=b&&1>=b){
d._volume=b;
if(d._muted)return d;

d.usingWebAudio&&(d.masterGain.gain.value=b);
for(var e=0;
e<d._howls.length;
e++)if(!d._howls[e]._webAudio)for(var j=d._howls[e]._getSoundIds(),l=0;
l<j.length;
l++){
var p=d._howls[e]._soundById(j[l]);
p&&p._node&&(p._node.volume=p._volume*b)
}return d
}return d._volume
},mute:function(b){
var d=this||c;
d.ctx||q();
d._muted=b;
d.usingWebAudio&&(d.masterGain.gain.value=b?0:d._volume);
for(var e=0;
e<d._howls.length;
e++)if(!d._howls[e]._webAudio)for(var j=d._howls[e]._getSoundIds(),l=0;
l<j.length;
l++){
var p=d._howls[e]._soundById(j[l]);

p&&p._node&&(p._node.muted=b?!0:p._muted)
}return d
},unload:function(){
for(var b=this||c,d=b._howls.length-1;
0<=d;
d--)b._howls[d].unload();
b.usingWebAudio&&b.ctx&&"undefined"!==typeof b.ctx.close&&(b.ctx.close(),b.ctx=null,q());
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
").replace(/^no$/,""),l=b._navigator&&b._navigator.userAgent.match(/OPR\/([0-6].)/g),l=l&&33>parseInt(l[0].split("/")[1],10);
b._codecs={
mp3:!(l||!j&&!d.canPlayType("audio/mp3;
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
c.ctx||q();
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
var m,r;
if(this._format&&this._format[d])m=this._format[d];
else{
r=this._src[d];
if("string"!==typeof r){
this._emit("loaderror",null,"Non-string found in selected audio sources - ignoring.");
continue
}(m=/^data:audio\/([^;
,]+);
/i.exec(r))||(m=/\.([^.]+)$/.exec(r.split("?",1)[0]));
m&&(m=m[1].toLowerCase())
}if(c.codecs(m)){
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
var q=this,v=q._src;
if(j[v])q._duration=j[v].duration,p(q);
else if(/^data:[^;
]+;
base64,/.test(v)){
b=atob(v.split(",")[1]);
d=new Uint8Array(b.length);
for(m=0;
m<b.length;
++m)d[m]=b.charCodeAt(m);
l(d.buffer,q)
}else{
var A=new XMLHttpRequest;
A.open("GET",v,!0);
A.responseType="arraybuffer";
A.onload=function(){
var b=(A.status+"")[0];
"0"!==b&&"2"!==b&&"3"!==b?q._emit("loaderror",null,"Failed loading audio file with status: "+
A.status+"."):l(A.response,q)
};
A.onerror=function(){
q._webAudio&&(q._html5=!0,q._webAudio=!1,q._sounds=[],delete j[v],q.load())
};
try{
A.send()
}catch(C){
A.onerror()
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
for(var l=0,q=0;
q<e._sounds.length;
q++)e._sounds[q]._paused&&
!e._sounds[q]._ended&&(l++,j=e._sounds[q]._id);
1===l?b=null:j=null
}
}var p=j?e._soundById(j):e._inactiveSound();
if(!p)return null;
j&&!b&&(b=p._sprite||"__default");
if("loaded"!==e._state&&!e._sprite[b])return e._queue.push({
event:"play",action:function(){
e.play(e._soundById(p._id)?p._id:void 0)
}
}),p._id;
if(j&&!p._paused)return d||setTimeout(function(){
e._emit("play",p._id)
},0),p._id;
e._webAudio&&c._autoResume();
var C=Math.max(0,0<p._seek?p._seek:e._sprite[b][0]/1E3),F=Math.max(0,(e._sprite[b][0]+e._sprite[b][1])/
1E3-C),B=1E3*F/Math.abs(p._rate);
p._paused=!1;
p._ended=!1;
p._sprite=b;
p._seek=C;
p._start=e._sprite[b][0]/1E3;
p._stop=(e._sprite[b][0]+e._sprite[b][1])/1E3;
p._loop=!(!p._loop&&!e._sprite[b][2]);
var D=p._node;
if(e._webAudio)j=function(){
e._refreshBuffer(p);
D.gain.setValueAtTime(p._muted||e._muted?0:p._volume,c.ctx.currentTime);
p._playStart=c.ctx.currentTime;
"undefined"===typeof D.bufferSource.start?p._loop?D.bufferSource.noteGrainOn(0,C,86400):D.bufferSource.noteGrainOn(0,C,F):p._loop?D.bufferSource.start(0,
C,86400):D.bufferSource.start(0,C,F);
Infinity!==B&&(e._endTimers[p._id]=setTimeout(e._ended.bind(e,p),B));
d||setTimeout(function(){
e._emit("play",p._id)
},0)
},l="running"===c.state,"loaded"===e._state&&l?j():(e.once(l?"load":"resume",j,l?p._id:null),e._clearTimer(p._id));
else{
var Z=function(){
D.currentTime=C;
D.muted=p._muted||e._muted||c._muted||D.muted;
D.volume=p._volume*c.volume();
D.playbackRate=p._rate;
setTimeout(function(){
D.play();
Infinity!==B&&(e._endTimers[p._id]=setTimeout(e._ended.bind(e,
p),B));
d||e._emit("play",p._id)
},0)
},j="loaded"===e._state&&(window&&window.ejecta||!D.readyState&&c._navigator.isCocoonJS);
if(4===D.readyState||j)Z();
else{
var da=function(){
Z();
D.removeEventListener(c._canPlayEvent,da,!1)
};
D.addEventListener(c._canPlayEvent,da,!1);
e._clearTimer(p._id)
}
}return p._id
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
var l=d._soundById(e[j]);

if(l&&!l._paused&&(l._seek=d.seek(e[j]),l._rateSeek=0,l._paused=!0,d._stopFade(e[j]),l._node))if(d._webAudio){
if(!l._node.bufferSource)break;
"undefined"===typeof l._node.bufferSource.stop?l._node.bufferSource.noteOff(0):l._node.bufferSource.stop(0);
d._cleanBuffer(l._node)
}else(!isNaN(l._node.duration)||Infinity===l._node.duration)&&l._node.pause();
c||d._emit("pause",l?l._id:null)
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
var l=d._soundById(e[j]);
if(l&&(l._seek=l._start||0,l._rateSeek=0,l._paused=!0,l._ended=!0,d._stopFade(e[j]),l._node))if(d._webAudio){
if(!l._node.bufferSource){
c||d._emit("stop",l._id);
break
}"undefined"===typeof l._node.bufferSource.stop?l._node.bufferSource.noteOff(0):l._node.bufferSource.stop(0);
d._cleanBuffer(l._node)
}else if(!isNaN(l._node.duration)||Infinity===l._node.duration)l._node.currentTime=l._start||0,l._node.pause();

l&&!c&&d._emit("stop",l._id)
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
for(var j=e._getSoundIds(d),l=0;
l<j.length;
l++){
var p=e._soundById(j[l]);
p&&(p._muted=b,e._webAudio&&p._node?p._node.gain.setValueAtTime(b?0:p._volume,c.ctx.currentTime):p._node&&(p._node.muted=c._muted?!0:b),e._emit("mute",p._id))
}return e
},volume:function(){
var b=
this,d=arguments,e,j;
if(0===d.length)return b._volume;
1===d.length||2===d.length&&"undefined"===typeof d[1]?0<=b._getSoundIds().indexOf(d[0])?j=parseInt(d[0],10):e=parseFloat(d[0]):2<=d.length&&(e=parseFloat(d[0]),j=parseInt(d[1],10));
var l;
if("undefined"!==typeof e&&0<=e&&1>=e){
if("loaded"!==b._state)return b._queue.push({
event:"volume",action:function(){
b.volume.apply(b,d)
}
}),b;
"undefined"===typeof j&&(b._volume=e);
j=b._getSoundIds(j);
for(var p=0;
p<j.length;
p++)if(l=b._soundById(j[p]))l._volume=
e,d[2]||b._stopFade(j[p]),b._webAudio&&l._node&&!l._muted?l._node.gain.setValueAtTime(e,c.ctx.currentTime):l._node&&!l._muted&&(l._node.volume=e*c.volume()),b._emit("volume",l._id)
}else return(l=j?b._soundById(j):b._sounds[0])?l._volume:0;
return b
},fade:function(b,d,e,j){
var l=this,p=Math.abs(b-d),q=b>d?"out":"in",C=p/0.01,p=0<C?e/C:e;
4>p&&(C=Math.ceil(C/(4/p)),p=4);
if("loaded"!==l._state)return l._queue.push({
event:"fade",action:function(){
l.fade(b,d,e,j)
}
}),l;
l.volume(b,j);
for(var F=l._getSoundIds(j),
B=0;
B<F.length;
B++){
var D=l._soundById(F[B]);
if(D){
j||l._stopFade(F[B]);
if(l._webAudio&&!D._muted){
var Z=c.ctx.currentTime,da=Z+e/1E3;
D._volume=b;
D._node.gain.setValueAtTime(b,Z);
D._node.gain.linearRampToValueAtTime(d,da)
}var G=b;
D._interval=setInterval(function(b,c){
0<C&&(G+="in"===q?0.01:-0.01);
G=Math.max(0,G);
G=Math.min(1,G);
G=Math.round(100*G)/100;
l._webAudio?("undefined"===typeof j&&(l._volume=G),c._volume=G):l.volume(G,b,!0);
G===d&&(clearInterval(c._interval),c._interval=null,l.volume(G,b),
l._emit("fade",b))
}.bind(l,F[B],D),p)
}
}return l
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
var l;
if("number"===typeof e){
if("loaded"!==
b._state)return b._queue.push({
event:"rate",action:function(){
b.rate.apply(b,d)
}
}),b;
"undefined"===typeof j&&(b._rate=e);
j=b._getSoundIds(j);
for(var p=0;
p<j.length;
p++)if(l=b._soundById(j[p])){
l._rateSeek=b.seek(j[p]);
l._playStart=b._webAudio?c.ctx.currentTime:l._playStart;
l._rate=e;
b._webAudio&&l._node&&l._node.bufferSource?l._node.bufferSource.playbackRate.value=e:l._node&&(l._node.playbackRate=e);
var q=b.seek(j[p]),q=1E3*((b._sprite[l._sprite][0]+b._sprite[l._sprite][1])/1E3-q)/Math.abs(l._rate);

if(b._endTimers[j[p]]||!l._paused)b._clearTimer(j[p]),b._endTimers[j[p]]=setTimeout(b._ended.bind(b,l),q);
b._emit("rate",l._id)
}
}else return(l=b._soundById(j))?l._rate:b._rate;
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
var l=b._soundById(j);
if(l)if("number"===typeof e&&0<=e){
var p=b.playing(j);
p&&b.pause(j,!0);
l._seek=e;
l._ended=!1;
b._clearTimer(j);
p&&b.play(j,!0);
!b._webAudio&&l._node&&(l._node.currentTime=e);
b._emit("seek",j)
}else return b._webAudio?(e=b.playing(j)?c.ctx.currentTime-l._playStart:0,l._seek+((l._rateSeek?l._rateSeek-l._seek:0)+e*Math.abs(l._rate))):l._node.currentTime;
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

},l=function(b,d){
c.ctx.decodeAudioData(b,function(b){
b&&0<d._sounds.length&&(j[d._src]=b,p(d,b))
},function(){
d._emit("loaderror",null,"Decoding audio data failed.")
})
},p=function(b,
c){
c&&!b._duration&&(b._duration=c.duration);
0===Object.keys(b._sprite).length&&(b._sprite={
__default:[0,1E3*b._duration]
});
"loaded"!==b._state&&(b._state="loaded",b._emit("load"),b._loadQueue())
},q=function(){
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
HowlerGlobal.prototype.orientation=function(b,c,d,e,g,n){
if(!this.ctx||!this.ctx.listener)return this;
var m=this._orientation;
c="number"!==typeof c?m[1]:c;
d="number"!==typeof d?m[2]:d;
e="number"!==typeof e?m[3]:e;
g="number"!==typeof g?m[4]:g;
n="number"!==typeof n?m[5]:n;
if("number"===typeof b)this._orientation=[b,c,d,e,g,n],this.ctx.listener.setOrientation(b,c,d,e,g,n);
else return m;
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
var q="undefined"===typeof Howler.ctx.createStereoPanner?"spatial":"stereo";
if("undefined"===typeof c)if("number"===typeof b)d._stereo=b,d._pos=[b,0,0];
else return d._stereo;
for(var g=d._getSoundIds(c),n=0;
n<g.length;
n++){
var m=d._soundById(g[n]);
if(m)if("number"===typeof b)m._stereo=b,m._pos=[b,0,0],m._node&&(m._pannerAttr.panningModel="equalpower",(!m._panner||!m._panner.pan)&&e(m,q),"spatial"===q?m._panner.setPosition(b,0,0):m._panner.pan.value=b),d._emit("stereo",m._id);
else return m._stereo
}return d
};

Howl.prototype.pos=function(b,c,d,q){
var g=this;
if(!g._webAudio)return g;
if("loaded"!==g._state)return g._queue.push({
event:"pos",action:function(){
g.pos(b,c,d,q)
}
}),g;
c="number"!==typeof c?0:c;
d="number"!==typeof d?-0.5:d;
if("undefined"===typeof q)if("number"===typeof b)g._pos=[b,c,d];
else return g._pos;
for(var n=g._getSoundIds(q),m=0;
m<n.length;
m++){
var r=g._soundById(n[m]);
if(r)if("number"===typeof b)r._pos=[b,c,d],r._node&&((!r._panner||r._panner.pan)&&e(r,"spatial"),r._panner.setPosition(b,c,
d)),g._emit("pos",r._id);
else return r._pos
}return g
};
Howl.prototype.orientation=function(b,c,d,q){
var g=this;
if(!g._webAudio)return g;
if("loaded"!==g._state)return g._queue.push({
event:"orientation",action:function(){
g.orientation(b,c,d,q)
}
}),g;
c="number"!==typeof c?g._orientation[1]:c;
d="number"!==typeof d?g._orientation[2]:d;
if("undefined"===typeof q)if("number"===typeof b)g._orientation=[b,c,d];
else return g._orientation;
for(var n=g._getSoundIds(q),m=0;
m<n.length;
m++){
var r=g._soundById(n[m]);

if(r)if("number"===typeof b)r._orientation=[b,c,d],r._node&&(r._panner||(r._pos||(r._pos=g._pos||[0,0,-0.5]),e(r,"spatial")),r._panner.setOrientation(b,c,d)),g._emit("orientation",r._id);
else return r._orientation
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
for(var q=0;
q<d.length;
q++)if(b=this._soundById(d[q])){
var g=b._pannerAttr,g={
coneInnerAngle:"undefined"!==typeof c.coneInnerAngle?c.coneInnerAngle:g.coneInnerAngle,coneOuterAngle:"undefined"!==typeof c.coneOuterAngle?c.coneOuterAngle:g.coneOuterAngle,
coneOuterGain:"undefined"!==typeof c.coneOuterGain?c.coneOuterGain:g.coneOuterGain,distanceModel:"undefined"!==typeof c.distanceModel?c.distanceModel:g.distanceModel,maxDistance:"undefined"!==typeof c.maxDistance?c.maxDistance:g.maxDistance,panningModel:"undefined"!==typeof c.panningModel?c.panningModel:g.panningModel,refDistance:"undefined"!==typeof c.refDistance?c.refDistance:g.refDistance,rolloffFactor:"undefined"!==typeof c.rolloffFactor?c.rolloffFactor:g.rolloffFactor
},n=b._panner;
n?(n.coneInnerAngle=
g.coneInnerAngle,n.coneOuterAngle=g.coneOuterAngle,n.coneOuterGain=g.coneOuterGain,n.distanceModel=g.distanceModel,n.maxDistance=g.maxDistance,n.panningModel=g.panningModel,n.refDistance=g.refDistance,n.rolloffFactor=g.rolloffFactor):(b._pos||(b._pos=this._pos||[0,0,-0.5]),e(b,"spatial"))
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
var l=ig.$new("canvas");
l.width=b.width;
l.height=b.height;
var p=l.getContext("2d");
ig.System.SCALE.CRISP(l,p);
var A=ig.getVendorAttribute(p,"backingStorePixelRatio")||1;
ig.normalizeVendorAttribute(p,"getImageDataHD");
var C=b.width/A,F=b.height/A;
l.width=Math.ceil(C);
l.height=Math.ceil(F);
p.drawImage(b,0,0,C,F);
return 1===A?p.getImageData(c,d,e,j):p.getImageDataHD(c,d,e,j)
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
var l=function(){
d[j]&&(b.requestAnimationFrame(l,g),e())
};
b.requestAnimationFrame(l,g);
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
})?/\bparent\b/:/.*/,l=0;
b.ig.Class=function(){

};
var p=function(b){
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
}var n=this.prototype;
e=!0;

var m=new this;
e=!1;
for(var r in c)m[r]="function"==typeof c[r]&&"function"==typeof n[r]&&j.test(c[r])?function(b,c){
return function(){
var d=this.parent;
this.parent=n[b];
var e=c.apply(this,arguments);
this.parent=d;
return e
}
}(r,c[r]):c[r];
d.prototype=m;
d.prototype.constructor=d;
d.extend=b.ig.Class.extend;
d.inject=p;
d.classId=m.classId=++l;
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
for(var l=j.getContext("2d"),p=l.getImageData(0,0,d,e),q=0;
q<e;
q++)for(var g=0;
g<d;
g++){
var n=4*(Math.floor(q/b)*this.width+Math.floor(g/b)),m=4*(q*d+g);
p.data[m]=c.data[n];
p.data[m+1]=c.data[n+1];
p.data[m+2]=c.data[n+2];
p.data[m+3]=c.data[n+3]
}l.putImageData(p,0,0);
this.data=j
},draw:function(b,c,d,e,j,l){
if(this.loaded){
var p=ig.system.scale;
j=(j?j:this.width)*p;
l=(l?l:this.height)*p;
ig.system.context.drawImage(this.data,
d?d*p:0,e?e*p:0,j,l,ig.system.getDrawPos(b),ig.system.getDrawPos(c),j,l);
ig.Image.drawCount++
}
},drawTile:function(b,c,d,e,j,l,p){
j=j?j:e;
if(this.loaded&&!(e>this.width||j>this.height)){
var q=ig.system.scale,g=Math.floor(e*q),n=Math.floor(j*q),m=l?-1:1,r=p?-1:1;
if(l||p)ig.system.context.save(),ig.system.context.scale(m,r);
ig.system.context.drawImage(this.data,Math.floor(d*e)%this.width*q,Math.floor(d*e/this.width)*j*q,g,n,ig.system.getDrawPos(b)*m-(l?g:0),ig.system.getDrawPos(c)*r-(p?n:0),g,n);
(l||
p)&&ig.system.context.restore();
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
127<c.data[l]?e++:128>c.data[l]&&e&&(this.widthMap.push(e),this.indices.push(j-e),d++,e=0)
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
}var l=new Audio(e);
d&&(l.addEventListener("canplaythrough",function q(c){
l.removeEventListener("canplaythrough",q,!1);
d(b,!0,c)
},!1),l.addEventListener("error",function(c){
d(b,!1,c)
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
ig.main=function(b,c,d,e,j,l,p){
ig.system=new ig.System(b,d,e,j,l||1);
ig.input=new ig.Input;
ig.soundManager=new ig.SoundManager;
ig.music=new ig.Music;
ig.ready=!0;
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
for(var l in this.tiledef)l|0>this.lastSlope&&(this.lastSlope=l|0)
},trace:function(b,c,j,l,p,q){
var g={
collision:{
x:!1,y:!1,slope:!1
},pos:{
x:b,y:c
},tile:{
x:0,y:0
}
},n=Math.ceil(Math.max(Math.abs(j),Math.abs(l))/this.tilesize);
if(1<n)for(var m=j/n,r=l/n,t=0;
t<n&&(m||r)&&!(this._traceStep(g,
b,c,m,r,p,q,j,l,t),b=g.pos.x,c=g.pos.y,g.collision.x&&(j=m=0),g.collision.y&&(l=r=0),g.collision.slope);
t++);
else this._traceStep(g,b,c,j,l,p,q,j,l,0);
return g
},_traceStep:function(b,c,j,l,p,q,g,n,m,r){
b.pos.x+=l;
b.pos.y+=p;
var t=0;
if(l){
var v=0<l?q:0,A=0>l?this.tilesize:0,t=Math.max(Math.floor(j/this.tilesize),0),C=Math.min(Math.ceil((j+g)/this.tilesize),this.height);
l=Math.floor((b.pos.x+v)/this.tilesize);
var F=Math.floor((c+v)/this.tilesize);
if(0<r||l==F||0>F||F>=this.width)F=-1;
if(0<=l&&l<this.width)for(var B=
t;
B<C&&!(-1!=F&&(t=this.data[B][F],1<t&&t<=this.lastSlope&&this._checkTileDef(b,t,c,j,n,m,q,g,F,B)));
B++)if(t=this.data[B][l],1==t||t>this.lastSlope||1<t&&this._checkTileDef(b,t,c,j,n,m,q,g,l,B)){
if(1<t&&t<=this.lastSlope&&b.collision.slope)break;
b.collision.x=!0;
b.tile.x=t;
c=b.pos.x=l*this.tilesize-v+A;
n=0;
break
}
}if(p){
v=0<p?g:0;
p=0>p?this.tilesize:0;
t=Math.max(Math.floor(b.pos.x/this.tilesize),0);
A=Math.min(Math.ceil((b.pos.x+q)/this.tilesize),this.width);
B=Math.floor((b.pos.y+v)/this.tilesize);

C=Math.floor((j+v)/this.tilesize);
if(0<r||B==C||0>C||C>=this.height)C=-1;
if(0<=B&&B<this.height)for(l=t;
l<A&&!(-1!=C&&(t=this.data[C][l],1<t&&t<=this.lastSlope&&this._checkTileDef(b,t,c,j,n,m,q,g,l,C)));
l++)if(t=this.data[B][l],1==t||t>this.lastSlope||1<t&&this._checkTileDef(b,t,c,j,n,m,q,g,l,B)){
if(1<t&&t<=this.lastSlope&&b.collision.slope)break;
b.collision.y=!0;
b.tile.y=t;
b.pos.y=B*this.tilesize-v+p;
break
}
}
},_checkTileDef:function(b,c,j,l,p,q,g,n,m,r){
var t=this.tiledef[c];
if(!t)return!1;
c=(t[2]-
t[0])*this.tilesize;
var v=(t[3]-t[1])*this.tilesize,A=t[4];
g=j+p+(0>v?g:0)-(m+t[0])*this.tilesize;
n=l+q+(0<c?n:0)-(r+t[1])*this.tilesize;
if(0<c*n-v*g){
if(0>p*-v+q*c)return A;
m=Math.sqrt(c*c+v*v);
r=v/m;
m=-c/m;
var C=g*r+n*m,t=r*C,C=m*C;
if(t*t+C*C>=p*p+q*q)return A||0.5>c*(n-q)-v*(g-p);
b.pos.x=j+p-t;
b.pos.y=l+q-C;
b.collision.slope={
x:c,y:v,nx:r,ny:m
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
var b=this.width*this.tilesize*ig.system.scale,c=this.height*this.tilesize*ig.system.scale;
this.chunkSize=Math.min(Math.max(b,c),this.chunkSize);
var d=Math.ceil(b/this.chunkSize),e=Math.ceil(c/this.chunkSize);
this.preRenderedChunks=[];
for(var j=0;
j<e;
j++){
this.preRenderedChunks[j]=[];
for(var l=0;
l<d;
l++)this.preRenderedChunks[j][l]=this.preRenderChunk(l,j,l==d-1?b-l*this.chunkSize:this.chunkSize,j==e-1?
c-j*this.chunkSize:this.chunkSize)
}
},preRenderChunk:function(b,c,d,e){
var j=d/this.tilesize/ig.system.scale+1,l=e/this.tilesize/ig.system.scale+1,p=b*this.chunkSize/ig.system.scale%this.tilesize,q=c*this.chunkSize/ig.system.scale%this.tilesize;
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
e++)for(var n=0;
n<l;
n++)if(e+b<this.width&&n+c<this.height){
var m=this.data[n+c][e+b];
m&&this.tiles.drawTile(e*this.tilesize-p,n*this.tilesize-q,m-1,this.tilesize)
}ig.system.context=d;
return g
},draw:function(){
this.tiles.loaded&&this.enabled&&(this.preRender?this.drawPreRendered():this.drawTiled())
},drawPreRendered:function(){
this.preRenderedChunks||this.preRenderMapToChunks();
var b=ig.system.getDrawPos(this.scroll.x),c=ig.system.getDrawPos(this.scroll.y);
if(this.repeat)var d=
this.width*this.tilesize*ig.system.scale,b=(b%d+d)%d,d=this.height*this.tilesize*ig.system.scale,c=(c%d+d)%d;
var d=Math.max(Math.floor(b/this.chunkSize),0),e=Math.max(Math.floor(c/this.chunkSize),0),j=Math.ceil((b+ig.system.realWidth)/this.chunkSize),l=Math.ceil((c+ig.system.realHeight)/this.chunkSize),p=this.preRenderedChunks[0].length,q=this.preRenderedChunks.length;
this.repeat||(j=Math.min(j,p),l=Math.min(l,q));
for(var g=0;
e<l;
e++){
for(var n=0,m=d;
m<j;
m++){
var r=this.preRenderedChunks[e%q][m%p],
t=-b+m*this.chunkSize-n,v=-c+e*this.chunkSize-g;
ig.system.context.drawImage(r,t,v);
ig.Image.drawCount++;
this.debugChunks&&(ig.system.context.strokeStyle="#f0f",ig.system.context.strokeRect(t,v,this.chunkSize,this.chunkSize));
this.repeat&&r.width<this.chunkSize&&t+r.width<ig.system.realWidth&&(n+=this.chunkSize-r.width,j++)
}this.repeat&&r.height<this.chunkSize&&v+r.height<ig.system.realHeight&&(g+=this.chunkSize-r.height,l++)
}
},drawTiled:function(){
for(var b=0,c=null,d=(this.scroll.x/this.tilesize).toInt(),
e=(this.scroll.y/this.tilesize).toInt(),j=this.scroll.x%this.tilesize,l=this.scroll.y%this.tilesize,p=-j-this.tilesize,j=ig.system.width+this.tilesize-j,q=ig.system.height+this.tilesize-l,g=-1,l=-l-this.tilesize;
l<q;
g++,l+=this.tilesize){
var n=g+e;
if(n>=this.height||0>n){
if(!this.repeat)continue;
n=(n%this.height+this.height)%this.height
}for(var m=-1,r=p;
r<j;
m++,r+=this.tilesize){
b=m+d;
if(b>=this.width||0>b){
if(!this.repeat)continue;
b=(b%this.width+this.width)%this.width
}if(b=this.data[n][b])(c=this.anims[b-
1])?c.draw(r,l):this.tiles.drawTile(r,l,b-1,this.tilesize)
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

},j=Math.floor(d.pos.y/this.cellSize),l=Math.floor((d.pos.x+d.size.x)/this.cellSize)+1,p=Math.floor((d.pos.y+d.size.y)/this.cellSize)+1,q=Math.floor(d.pos.x/this.cellSize);
q<l;
q++)for(var g=j;
g<p;
g++)if(b[q])if(b[q][g]){
for(var n=b[q][g],m=0;
m<n.length;
m++)d.touches(n[m])&&!e[n[m].id]&&(e[n[m].id]=!0,ig.Entity.checkPair(d,n[m]));
n.push(d)
}else b[q][g]=[d];
else b[q]={

},b[q][g]=[d]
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
},magnitude:function(){
return Math.sqrt(this.x*this.x+this.y*this.y)
},unitVector:function(){
var b=this.magnitude();
if(0<b)return new Vector2(this.x/b,this.y/b);
throw"Divide by 0 error in unitVector function of vector:"+
this;

},add:function(b){
return new Vector2(this.x+b.x,this.y+b.y)
},subtract:function(b){
return new Vector2(this.x-b.x,this.y-b.y)
},dotProduct:function(b){
return this.x*b.x+this.y*b.y
},multiplyByScalar:function(b){
return new Vector2(b*this.x,b*this.y)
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
if(ig.ua.mobile)var l=this.dynamicClickableEntityDivs[d].entity_pos_x,
p=this.dynamicClickableEntityDivs[d].entity_pos_y,j=this.dynamicClickableEntityDivs[d].width,e=this.dynamicClickableEntityDivs[d].height,q=Math.floor(l*this.scaleRatioMultiplier.x)+"px",p=Math.floor(p*this.scaleRatioMultiplier.y)+"px",j=Math.floor(j*this.scaleRatioMultiplier.x)+"px",c=Math.floor(e*this.scaleRatioMultiplier.y)+"px";
else var e=ig.domHandler.getElementById("#canvas"),e=ig.domHandler.getOffsets(e),q=e.left,g=e.top,l=this.dynamicClickableEntityDivs[d].entity_pos_x,p=this.dynamicClickableEntityDivs[d].entity_pos_y,
j=this.dynamicClickableEntityDivs[d].width,e=this.dynamicClickableEntityDivs[d].height,q=Math.floor(q+l*c)+"px",p=Math.floor(g+p*c)+"px",j=Math.floor(j*c)+"px",c=Math.floor(e*c)+"px";
ig.domHandler.css(b,{
"float":"left",position:"absolute",left:q,top:p,width:j,height:c,"z-index":3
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
src:[e+"."+ig.Sound.FORMAT.OGG.ext,e+"."+ig.Sound.FORMAT.MP3.ext]
});
this.soundList[d]=e
}
},play:function(b){
this.stayMuteFlag||("object"===typeof b?b.play():"string"===typeof b&&this.soundList[b].play())
},stop:function(b){
this.parent(b);
"object"===typeof b?
b.stop():"string"===typeof b&&this.soundList[b].stop()
},volume:function(b){
for(var c in this.soundList){
if(0>b){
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
console.log("howler",b);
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
for(var j in b){
this.soundList[j]=j;
c=b[j].path;
b=c+"."+ig.Sound.FORMAT.MP3.ext;
var l=c+"."+ig.Sound.FORMAT.OGG.ext;
ig.ua.mobile?ig.ua.iOS&&
(l=b):(c=navigator.userAgent.toLowerCase(),-1!=c.indexOf("safari")&&-1>=c.indexOf("chrome")&&(l=b),c.indexOf("win64")&&(l=b));
var p=new XMLHttpRequest;
p.open("GET",l,!0);
p.responseType="arraybuffer";
p.onload=function(){
this.webaudio.context.decodeAudioData(p.response,function(b){
this.webaudio.buffer=b;
this.webaudio.source_loop={

};
this.bgmPlaying?this.play():this.stop()
}.bind(this),function(){
console.log('Error decoding audio "'+l+'".')
})
}.bind(this);
p.send();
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
if(4===c.readyState||!c.readyState&&navigator.isCocoonJS)c.readyState=4,c.currentTime=b,c.muted=this.muteFlag||c.muted,c.volume=this._volume,setTimeout(function(){
c.play()
},0);
else{
clearTimeout(this._onEndTimer);
this._onEndTimer=null;
var e=function(){
this.play();
c.removeEventListener("canplaythrough",e,!1)
}.bind(this);
c.addEventListener("canplaythrough",e,!1)
}
}
}
},stop:function(){
this.bgmPlaying=!1;
if(this.isSupported)if(this.webaudio){
if(this.webaudio.source_loop._playing&&
(this.webaudio.source_loop[this.webaudio.compatibility.stop](0),this.webaudio.source_loop._playing=!1,this.pausedTime+=this.webaudio.context.currentTime-this.webaudio.source_loop._startTime,this.pausedTime%=this.webaudio.source_loop.buffer.duration,this.webaudio.source_loop._startTime=0,"noteOn"===this.webaudio.compatibility.start))this.webaudio.source_once[this.webaudio.compatibility.stop](0)
}else if(this.audio){
var b=this.audio;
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
!1==this.muteFlag&&(this.muteFlag=!0,this.bgmPlaying&&(this.stop(),this.bgmPlaying=
!0))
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
},peningSound:{
path:"media/audio/opening/opening"
},button:{
path:"media/audio/button"
},crash:{
path:"media/audio/crash"
},honk:{
path:"media/audio/honk"
},lose:{
path:"media/audio/lose"
},parked:{
path:"media/audio/parked"
},starIn:{
path:"media/audio/star-in"
},carStart:{
path:"media/audio/car-start"
}
},
bgm:{
background:{
path:"media/audio/bgm",startOgg:0,endOgg:9.588,startMp3:0,endMp3:9.588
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
var l=b.touches[j];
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

for(var j=0;
j<b.touches.length;
j++){
var l=b.touches[j];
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
for(var j=0;
j<b.length;
++j){
for(var l=b[j],p="undefined"!=typeof l.identifier?l.identifier:"undefined"!=typeof l.pointerId?l.pointerId:1,q=(l.clientX-e.left)/c,l=(l.clientY-e.top)/d,g=0;
g<this.touches.length;
++g)this.touches[g].identifier==p&&this.touches.splice(g,1);
this.touches.push({
x:q,y:l,identifier:p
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
"undefined"!=typeof b.identifier?b.identifier:"undefined"!=typeof b.pointerId?b.pointerId:1,l=0;
l<this.touches.length;
++l)if(this.touches[l].identifier==j){
var p=(b.clientY-e.top)/d;
this.touches[l].x=(b.clientX-e.left)/c;
this.touches[l].y=p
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
this.tempData[b]=JSON.stringify(c)
},setHighest:function(b,c){
c>this.getFloat(b)&&this.set(b,c)
},get:function(b){
return"undefined"==typeof this.tempData[b]?null:JSON.parse(this.tempData[b])
},getInt:function(b){
return~~this.get(b)
},getFloat:function(b){
return parseFloat(this.get(b))
},
getBool:function(b){
return!!this.get(b)
},isSet:function(b){
return null!==this.get(b)
},remove:function(){
delete this.tempData.key
},clear:function(){
this.tempData={

}
}
})
});
ig.baked=!0;

ig.module("plugins.io.io-manager").requires("plugins.io.storage","plugins.io.mouse","plugins.io.keyboard","plugins.io.gamepad","plugins.io.multitouch","plugins.io.multitouch-input","plugins.io.gamepad-input","plugins.fake-storage").defines(function(){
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
try{
window.localStorage.setItem("test","test"),this.storage=new ig.Storage
}catch(b){
console.log("using fake storage"),this.storage=new ig.FakeStorage
}
},initMouse:function(){
this.mouse=new Mouse
},initKeyboard:function(){
this.keyboard=new Keyboard
},initMultitouch:function(){
this.multitouch=new Multitouch
},initGamepad:function(){
this.gamepad=new Gamepad
},press:function(b){
return ig.input.pressed(b)||
this.gamepad.press(b)?!0:!1
},held:function(b){
return ig.input.state(b)||this.gamepad.state(b)?!0:!1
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
return localStorage.setItem("test","test"),localStorage.removeItem("test"),this.localStorageSupport=
"localStorage"in window&&null!==window.localStorage
}catch(b){
return this.localStorageSupport
}
},storageIsSet:function(b){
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
splashDesktop:new ig.Image("media/graphics/splash/cover.jpg"),splashMobile:new ig.Image("media/graphics/splash/cover.jpg"),bgLoading1:new ig.Image("media/graphics/splash/bg-loading1.png"),bgLoading2:new ig.Image("media/graphics/splash/bg-loading2.png"),init:function(b,c){
this.parent(b,c);
ig.apiHandler.run("MJSPreroll")
},end:function(){
this.parent();
if(ig.ua.mobile){
var b=
ig.domHandler.getElementById("#play");
ig.domHandler.show(b)
}ig.system.setGame(MyGame)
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
if(!(0.2>this._drawStatus)){
ig.system.context.fillStyle="#000";
ig.system.context.fillRect(0,0,ig.system.width,ig.system.height);
var b,c,d,e;
ig.ua.mobile?(b=this.bgLoading1.width,c=this.bgLoading1.height,d=0.5*ig.system.width-b/2,e=3*ig.system.height/4-c/2,this.splashMobile.draw(0,0)):(b=this.bgLoading1.width,c=this.bgLoading1.height,d=0.5*ig.system.width-b/2,e=3*ig.system.height/4-c/2,this.splashDesktop.draw(0,0));
this.bgLoading2.draw(d,
e);
this.bgLoading1.draw(d,e,0,0,b*this._drawStatus,c);
b=ig.system.width/2;
c=3*ig.system.height/4;
ig.system.context.font="45px hes-dead-jim";
ig.system.context.fillStyle="#f3e5a9";
ig.system.context.textAlign="center";
ig.system.context.textBaseline="middle";
ig.system.context.fillText(_STRINGS.Splash.Loading,b,c)
}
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

},q=0,g=!1,n=!1,m=!1;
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
m=b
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
q=0;
-1==b.tweens.indexOf(this)&&b.tweens.push(this);
n=!0;
g=new ig.Timer;
for(var d in c)this.initEnd(d,c,l);
for(d in l)this.initStart(d,l,b,j),this.initDelta(d,p,b,l)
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
if(!n)return!1;
if(this.delay){
if(g.delta()<this.delay)return;
this.delay=0;
g.reset()
}if(this.paused||this.complete)return!1;
var c=(g.delta()+q)/this.duration,c=1<c?1:c,d=this.easing(c);
for(property in p)this.propUpdate(property,b,j,p,d);
if(1<=c){
if(0==this.loopNum||
!this.loop){
this.complete=!0;
if(this.onComplete)this.onComplete();
m&&m.start();
return!1
}if(this.loop==ig.Tween.Loop.Revert){
for(property in j)this.propSet(property,j,b);
q=0;
g.reset();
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
q=0;
g.reset();
-1!=this.loopNum&&this.loopNum--
}
}
};
this.pause=function(){
this.paused=!0;
g&&g.delta&&(q+=g.delta())
};
this.resume=function(){
this.paused=
!1;
g&&g.reset&&g.reset()
};
this.stop=function(b){
b&&(this.loop=this.complete=this.paused=!1,q+=d,this.update());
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
ig.baked=!0;

ig.module("plugins.sat").defines(function(){
ig.SAT=ig.Class.extend({
init:function(){

},mtvForShapeIntersect:function(b,c){
var d=1E4,e=null,j=[],l=[];
if(b.isCircle()&&c.isCircle())j.push(b.center.subtract(c.center).normalized());
else if(c.isCircle()||b.isCircle()){
if(b.isCircle()){
var p=c;
c=b;
b=p
}for(var q=b.pointList[0],g=c.center.manhattanDistance(q),p=1;
p<b.pointList.length;
p++){
var n=b.pointList[p],m=c.center.manhattanDistance(n);
m<g&&(g=m,q=n)
}l.push(c.center.subtract(q).normalized())
}else j=b.getNormalizedAxes(),
l=c.getNormalizedAxes();
for(p=0;
p<j.length;
p++){
var q=j[p],m=b.project(q),r=c.project(q);
if(m.overlap(r)){
g=m.getOverlap(r);
if(m.contains(r)||r.contains(m))n=Math.abs(m.min-r.min),m=Math.abs(m.max-r.max),g=n<m?g+n:g+m;
g<d&&(d=g,e=q)
}else return null
}for(p=0;
p<l.length;
p++)if(q=l[p],m=b.project(q),r=c.project(q),m.overlap(r)){
g=m.getOverlap(r);
if(m.contains(r)||r.contains(m))n=Math.abs(m.min-r.min),m=Math.abs(m.max-r.max),g=n<m?g+n:g+m;
g<d&&(d=g,e=q)
}else return null;
return new ig.SAT.MTV(e,d)
},simpleShapeIntersect:function(b,
c){
var d=[],e=[];
if(b.isCircle()&&c.isCircle())d.push(b.center.subtract(c.center).normalized());
else if(c.isCircle()||b.isCircle()){
if(b.isCircle()){
var j=c;
c=b;
b=j
}for(var l=b.pointList[0],p=c.center.manhattanDistance(l),j=1;
j<b.pointList.length;
j++){
var q=b.pointList[j],g=c.center.manhattanDistance(q);
g<p&&(p=g,l=q)
}e.push(c.center.subtract(l).normalized())
}else d=b.getNormalizedAxes(),e=c.getNormalizedAxes();
for(j=0;
j<d.length;
j++)if(p=d[j],l=b.project(p),p=c.project(p),!l.overlap(p))return!1;

for(j=0;
j<e.length;
j++)if(p=e[j],l=b.project(p),p=c.project(p),!p.overlap(l))return!1;
return!0
}
});
ig.SAT.Vector2D=ig.Class.extend({
x:0,y:0,init:function(b,c){
this.x=b;
this.y=c
},subtract:function(b){
return new ig.SAT.Vector2D(this.x-b.x,this.y-b.y)
},getNormal:function(){
return new ig.SAT.Vector2D(-this.y,this.x)
},getNormalizedNormal:function(){
return(new ig.SAT.Vector2D(-this.y,this.x)).normalized()
},normalized:function(){
var b=Math.sqrt(this.x*this.x+this.y*this.y);
return 0==b?new ig.SAT.Vector2D(0,
0):new ig.SAT.Vector2D(this.x/b,this.y/b)
},distance:function(b){
var c=b.x-this.x;
b=b.y-this.y;
return Math.sqrt(c*c+b*b)
},manhattanDistance:function(b){
var c=b.x-this.x;
b=b.y-this.y;
return c*c+b*b
},dotProduct:function(b){
return this.x*b.x+this.y*b.y
},crossProduct:function(b){
return this.x*b.y-this.y*b.x
},getAngle:function(b){
return Math.atan2(this.crossProduct(b),this.dotProduct(b))
}
});
ig.SAT.Shape=ig.Class.extend({
pointList:[],center:null,init:function(b){
this.pointList=[];
for(var c=0;
c<b.length;
c++){
var d=
b[c];
this.pointList.push(new ig.SAT.Vector2D(d.x,d.y))
}
},isCircle:function(){
return!1
},getAxes:function(){
var b=[];
if(1>=this.pointList.length)return b;
if(2==this.pointList.length){
var c=this.pointList[0],d=this.pointList[1],c=c.subtract(d),c=c.getNormal();
(0!=c.x||0!=c.y)&&b.push(c);
return b
}for(var e=0;
e<this.pointList.length;
e++)c=this.pointList[e],d=this.pointList[e+1==this.pointList.length?0:e+1],c=c.subtract(d),c=c.getNormal(),(0!=c.x||0!=c.y)&&b.push(c);
return b
},getNormalizedAxes:function(){
for(var b=
[],c=0;
c<this.pointList.length;
c++){
var d=this.pointList[c].subtract(this.pointList[c+1==this.pointList.length?0:c+1]).getNormalizedNormal();
(0!=d.x||0!=d.y)&&b.push(d)
}return b
},project:function(b){
return new ig.SAT.Projection(this.pointList,b)
}
});
ig.SAT.Circle=ig.SAT.Shape.extend({
center:null,radius:0,init:function(b,c){
this.center=new ig.SAT.Vector2D(b.x,b.y);
this.radius=c
},isCircle:function(){
return!0
},getAxes:function(){
return[]
},getNormalizedAxes:function(){
return[]
},project:function(b){
var c=
new ig.SAT.Projection([],b);
b=this.center.dotProduct(b);
c.min=b-this.radius;
c.max=b+this.radius;
return c
}
});
ig.SAT.Projection=ig.Class.extend({
min:null,max:null,init:function(b,c){
if(!b||0>=b.length)return this;
this.min=b[0].dotProduct(c);
this.max=b[0].dotProduct(c);
for(var d=1;
d<b.length;
d++){
var e=b[d].dotProduct(c);
this.min>e&&(this.min=e);
e>this.max&&(this.max=e)
}
},overlap:function(b){
return!(this.max<b.min||b.max<this.min)
},getOverlap:function(b){
var c=this.max-b.min;
b=b.max-this.min;
b<c&&(c=
b);
return c
},contains:function(b){
var c=this.max-this.min;
if(b.max-b.min<c){
var d=this.max-b.min;
0>=d&&(d=b.max-this.min);
if(d>=c)return!0
}return!1
}
});
ig.SAT.MTV=ig.Class.extend({
axis:null,overlapAmount:0,init:function(b,c){
this.axis=b;
this.overlapAmount=c
}
})
});
ig.baked=!0;

ig.module("plugins.collision").defines(function(){
ig.Collision=ig.Class.extend({
init:function(){

},polyPoly:function(b,c){
for(var d=0,e=0;
e<b.length;
e++){
d=e+1;
d==b.length&&(d=0);
var j=b[e],d=b[d];
if(this.polyLine(c,j.x,j.y,d.x,d.y)||this.polyPoint(b,c[0].x,c[0].y))return!0
}return!1
},polyLine:function(b,c,d,e,j){
for(var l=0,p=0;
p<b.length;
p++)if(l=p+1,l==b.length&&(l=0),this.lineLine(c,d,e,j,b[p].x,b[p].y,b[l].x,b[l].y))return!0;
return!1
},lineLine:function(b,c,d,e,j,l,p,q){
var g=((p-j)*(c-l)-(q-l)*
(b-j))/((q-l)*(d-b)-(p-j)*(e-c));
b=((d-b)*(c-l)-(e-c)*(b-j))/((q-l)*(d-b)-(p-j)*(e-c));
return 0<=g&&1>=g&&0<=b&&1>=b?!0:!1
},polyPoint:function(b,c,d){
for(var e=!1,j=b[0].x,l=b[0].x,p=b[0].y,q=b[0].y,g=1;
g<b.length;
g++)var n=b[g],j=Math.min(n.x,j),l=Math.max(n.x,l),p=Math.min(n.y,p),q=Math.max(n.y,q);
if(c<j||c>l||d<p||d>q)return!1;
j=0;
l=b.length-1;
j;
for(l;
j<b.length;
l=j++)b[j].y>d!=b[l].y>d&&c<(b[l].x-b[j].x)*(d-b[j].y)/(b[l].y-b[j].y)+b[j].x&&(e=!e);
return e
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

ig.module("plugins.multitouch").requires("impact.game","impact.input").defines(function(){
var b=function(b,d,e,j){
this.x=b;
this.y=d;
this.id=e;
this.state=j
};
ig.Input.inject({
touches:{

},delayedTouchUp:[],fingerCount:[],initMouse:function(){
if(!this.isUsingMouse)if(this.isUsingMouse=!0,"undefined"!=typeof ios&&ios)this._touchInput=new native.TouchInput,this._touchInput.touchStart(this.multitouchstart.bind(this)),this._touchInput.touchEnd(this.multitouchend.bind(this)),this._touchInput.touchMove(this.multitouchmove.bind(this));

else{
var b=this.mousewheel.bind(this);
ig.system.canvas.addEventListener("mousewheel",b,!1);
ig.system.canvas.addEventListener("DOMMouseScroll",b,!1);
ig.system.canvas.addEventListener("contextmenu",this.contextmenu.bind(this),!1);
ig.system.canvas.addEventListener("mousedown",this.keydown.bind(this),!1);
ig.system.canvas.addEventListener("mouseup",this.keyup.bind(this),!1);
ig.system.canvas.addEventListener("mousemove",this.mousemove.bind(this),!1);
ig.system.canvas.addEventListener("touchstart",this.touchEvent.bind(this),
!1);
ig.system.canvas.addEventListener("touchmove",this.touchEvent.bind(this),!1);
ig.system.canvas.addEventListener("touchend",this.touchEvent.bind(this),!1);
ig.system.canvas.addEventListener("touchcancel",this.touchEvent.bind(this),!1)
}
},keydown:function(c){
this.parent(c);
"mousedown"==c.type&&!this.touches.mouse&&(this.touches.mouse=new b(this.mouse.x,this.mouse.y,"mouse","down"))
},keyup:function(b){
this.parent(b);
if("mouseup"==b.type&&!this.actions[this.bindings[2==b.button?ig.KEY.MOUSE1:ig.KEY.MOUSE2]]&&
this.touches.mouse)this.touches.mouse.state="up",this.touches.mouse.x=this.mouse.x,this.touches.mouse.y=this.mouse.y,this.delayedTouchUp.push("mouse")
},mousemove:function(b){
this.parent(b);
this.state("click")&&this.touches.mouse&&(this.touches.mouse.x=this.mouse.x,this.touches.mouse.y=this.mouse.y)
},clearPressed:function(){
this.parent();
this.ent=ig.game.entities;
for(var b=this.delayedTouchUp.length;
b--;
)delete this.touches[ig.input.delayedTouchUp[b]];
this.delayedTouchUp=[];
this.multitouchState()
},
touchedEntity:function(){
for(var b=0;
b<this.ent.length;
b++)for(var d in this.touches){
var e=this.touches[d].x,j=this.touches[d].y;
if(e>this.ent[b].pos.x&&e<this.ent[b].pos.x+this.ent[b].size.x&&j>this.ent[b].pos.y&&j<this.ent[b].pos.y+this.ent[b].size.y)return this.ent[b].clickedFinger=this.touches[d],this.ent[b].statedFinger=this.touches[d],this.ent[b];
this.ent[b].statedFinger==this.touches[d]&&(this.ent[b].clickedFinger=null,this.ent[b].statedFinger=null,this.ent[b].isClicked=!1)
}
},touchEvent:function(b){
b.stopPropagation();

b.preventDefault();
var d=parseInt(ig.system.canvas.offsetWidth)||ig.system.realWidth,e=parseInt(ig.system.canvas.offsetHeight)||ig.system.realHeight,d=ig.system.scale*(d/ig.system.realWidth),e=ig.system.scale*(e/ig.system.realHeight),j={
left:0,top:0
};
ig.system.canvas.getBoundingClientRect&&(j=ig.system.canvas.getBoundingClientRect());
for(var l=b.changedTouches.length;
l--;
){
var p=b.changedTouches[l];
this["multi"+b.type]((p.clientX-j.left)/d,(p.clientY-j.top)/e,p.identifier)
}
},multitouchState:function(){
for(var b=
0;
b<this.ent.length;
b++){
for(var d in this.touches){
var e=this.touches[d].x,j=this.touches[d].y;
e>this.ent[b].pos.x&&e<this.ent[b].pos.x+this.ent[b].size.x&&j>this.ent[b].pos.y&&j<this.ent[b].pos.y+this.ent[b].size.y?(this.ent[b].clickedFinger=this.touches[d],this.ent[b].statedFinger=this.touches[d],"function"==typeof this.ent[b].clicking&&this.ent[b].clicking()):this.ent[b].statedFinger==this.touches[d]&&(this.ent[b].clickedFinger=null,this.ent[b].statedFinger=null,this.ent[b].isClicked=!1)
}this.fingerCount.length||
(null!=this.ent[b].clickedFinger&&(this.ent[b].clickedFinger=null),null!=this.ent[b].statedFinger&&(this.ent[b].statedFinger=null),this.ent[b].isClicked=!1)
}
},multitouchstart:function(c,d,e){
var j=this.bindings[ig.KEY.MOUSE1];
j&&(this.actions[j]=!0,this.presses[j]=!0);
this.touches[e]=new b(c+ig.game.screen.x,d+ig.game.screen.y,e,"down");
this.fingerCount.push(e);
this.touches[e].pressed=!0;
for(c=0;
c<this.ent.length;
c++)for(var l in this.touches)if(d=this.touches[l].x,e=this.touches[l].y,d>this.ent[c].pos.x&&
d<this.ent[c].pos.x+this.ent[c].size.x&&(e>this.ent[c].pos.y&&e<this.ent[c].pos.y+this.ent[c].size.y)&&(this.ent[c].clickedFinger=this.touches[l],"function"==typeof this.ent[c].clicked)){
this.ent[c].clicked();
break
}
},multitouchmove:function(b,d,e){
this.touches[e]&&(this.touches[e].x=b+ig.game.screen.x,this.touches[e].y=d+ig.game.screen.y)
},multitouchend:function(b,d,e){
this.touches[e]&&(this.touches[e].state="up",this.delayedTouchUp.push(e),(b=this.bindings[ig.KEY.MOUSE1])&&this._isEmpty(this.touches)&&
(this.delayedKeyup[b]=!0));
this.fingerCount.pop();
this.touches[e].released=!0;
for(b=0;
b<this.ent.length;
b++)for(var j in this.touches){
d=this.touches[j].x;
var l=this.touches[j].y;
d>this.ent[b].pos.x&&d<this.ent[b].pos.x+this.ent[b].size.x&&l>this.ent[b].pos.y&&l<this.ent[b].pos.y+this.ent[b].size.y&&this.ent[b].clickedFinger==this.touches[e]&&"function"==typeof this.ent[b].released&&this.ent[b].released()
}
},multitouchcancel:function(b,d,e){
this.multitouchend(b,d,e)
},_isEmpty:function(b){
for(var d in b)return!1;

return!0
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
var l=window.innerHeight/mobileHeight,p=window.innerWidth/
mobileWidth;
j.css("left",this.pos.x*p);
j.css("top",this.pos.y*l);
j.css("width",this.size.x*p);
j.css("height",this.size.y*l)
}else l=w/2-destW/2,p=h/2-destH/2,console.log(l,p),j.css("left",l+this.pos.x*multiplier),j.css("top",p+this.pos.y*multiplier),j.css("width",this.size.x*multiplier),j.css("height",this.size.y*multiplier);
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

ig.module("game.entities.others.marketjs-entity").requires("impact.entity").defines(function(){
EntityMarketjsEntity=ig.Entity.extend({
oriPos:{
x:null,y:null
},killOutLayer:!1,idleSheetInfo:null,vertices:[],drawShape:!1,vertical:null,horizontal:null,scaling:!1,bodyScale:1,init:function(b,c,d){
null!=this.idleSheetInfo&&(this.setSpriteSheet("idle"),this.setSize("idle"));
this.parent(b,c,d);
this.oriPos.x=this.pos.x;
this.oriPos.y=this.pos.y
},update:function(){
this.parent();
this.killOutOfLayer();
!0==this.scaling&&
this.setScale(this.bodyScale,this.bodyScale)
},draw:function(){
this.parent();
this.drawStrokeBody()
},drawStrokeBody:function(){
if(!0==this.drawShape&&0<this.vertices.length){
ig.system.context.save();
ig.system.context.translate(-ig.game.screen.x,-ig.game.screen.y);
ig.system.context.beginPath();
ig.system.context.strokeStyle="rgba(0,255,0,1)";
ig.system.context.moveTo(this.pos.x+this.vertices[0].x*this.bodyScale,this.pos.y+this.vertices[0].y*this.bodyScale);
for(var b=1;
b<this.vertices.length;
b++)ig.system.context.lineTo(this.pos.x+
this.vertices[b].x*this.bodyScale,this.pos.y+this.vertices[b].y*this.bodyScale);
ig.system.context.lineTo(this.pos.x+this.vertices[0].x*this.bodyScale,this.pos.y+this.vertices[0].y*this.bodyScale);
ig.system.context.stroke();
ig.system.context.restore()
}
},rotateVertices:function(){
for(var b=0;
b<this.vertices.length;
b++)this.vertices[b]=this.getPoint(this.size.x/2,this.size.y/2,this.vertices[b].x,this.vertices[b].y,-this.toAngle.toRad())
},getPoint:function(b,c,d,e,j){
cos=Math.cos(j);
sin=Math.sin(j);
nx=
cos*(d-b)+sin*(e-c)+b;
ny=cos*(e-c)-sin*(d-b)+c;
return{
x:nx,y:ny
}
},getSAT:function(){
for(var b=[],c=0;
c<this.vertices.length;
c++)b[c]={
x:this.pos.x+this.vertices[c].x*this.bodyScale,y:this.pos.y+this.vertices[c].y*this.bodyScale
};
return new ig.SAT.Shape(b)
},getVertices:function(){
for(var b=[],c=0;
c<this.vertices.length;
c++)b[c]={
x:this.pos.x+this.vertices[c].x*this.bodyScale,y:this.pos.y+this.vertices[c].y*this.bodyScale
};
return b
},killOutOfLayer:function(){
if(!1!=this.killOutLayer&&(this.pos.x<ig.game.screen.x-
this.size.x||this.pos.x>ig.game.screen.x+ig.system.width||this.pos.y<ig.game.screen.y-this.size.y||this.pos.y>ig.game.screen.y+ig.system.height))console.log("kill outside layer"),this.kill()
},setSpriteSheet:function(b){
this[b+"Sheet"]=new ig.AnimationSheet(this[b+"SheetInfo"].sheetImage.path,this[b+"SheetInfo"].sheetImage.width/this[b+"SheetInfo"].sheetX,this[b+"SheetInfo"].sheetImage.height/this[b+"SheetInfo"].sheetY)
},setSize:function(b){
this.size.x=this[b+"SheetInfo"].sheetImage.width/this[b+"SheetInfo"].sheetX;

this.size.y=this[b+"SheetInfo"].sheetImage.height/this[b+"SheetInfo"].sheetY
},setPosition:function(){
"center"==this.horizontal?this.pos.x-=this.size.x/2:"left"==this.horizontal?this.pos.x=this.pos.x:"right"==this.horizontal&&(this.pos.x-=this.size.x);
"center"==this.vertical?this.pos.y-=this.size.y/2:"top"==this.vertical?this.pos.y=this.pos.y:"bottom"==this.vertical&&(this.pos.y-=this.size.y)
}
})
});
ig.baked=!0;

ig.module("game.entities.buttons.button").requires("game.entities.others.marketjs-entity").defines(function(){
EntityButton=EntityMarketjsEntity.extend({
collides:ig.Entity.COLLIDES.NEVER,type:ig.Entity.TYPE.A,fillColor:null,init:function(b,c,d){
this.parent(b,c,d);
!ig.global.wm&&!isNaN(d.zIndex)&&(this.zIndex=d.zIndex)
},update:function(){
this.collisionDetection();
this.parent()
},satCollisionDetection:function(){
if(ig.input.pressed("click")&&0<this.vertices.length)for(var b=0;
b<ig.game.getEntitiesByType(EntityPointer).length;
b++){
var c=
ig.game.getEntitiesByType(EntityPointer)[b];
ig.game.sat.simpleShapeIntersect(this.getSAT(),c.getSAT())&&this.clicked()
}
},collisionDetection:function(){
if(ig.input.pressed("click")&&0<this.vertices.length)for(var b=0;
b<ig.game.getEntitiesByType(EntityPointer).length;
b++){
var c=ig.game.getEntitiesByType(EntityPointer)[b];
ig.game.collision.polyPoly(this.getVertices(),c.getVertices())&&this.clicked()
}
},clicked:function(){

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
var j=ig.domHandler.create("div");
ig.domHandler.attr(j,"id",b);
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
var p=Math.floor(this.pos.y*ig.sizeHandler.scaleRatioMultiplier.y)+"px",q=Math.floor(this.size.x*ig.sizeHandler.scaleRatioMultiplier.x)+"px";
d=Math.floor(this.size.y*ig.sizeHandler.scaleRatioMultiplier.y)+"px"
}else e=ig.domHandler.getElementById("#canvas"),e=ig.domHandler.getOffsets(e),p=e.top,e=Math.floor(e.left+this.pos.x*d)+"px",p=Math.floor(p+this.pos.y*d)+"px",q=Math.floor(this.size.x*
d)+"px",d=Math.floor(this.size.y*d)+"px";
ig.domHandler.css(j,{
"float":"left",position:"absolute",left:e,top:p,width:q,height:d,"z-index":3
});
ig.domHandler.addEvent(j,"mousemove",ig.input.mousemove.bind(ig.input),!1);
ig.domHandler.appendChild(l,c);
ig.domHandler.appendChild(j,l);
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

ig.module("game.entities.buttons.button-text").requires("game.entities.buttons.button","plugins.data.vector").defines(function(){
EntityButtonText=EntityButton.extend({
textColor:"#FFFFFF",text:null,font:null,showText:!0,bodyScale:1,textPos:{
x:0.5,y:0.5
},draw:function(){
this.parent();
this.showText&&(ig.system.context.save(),ig.system.context.font=this.textSize*this.bodyScale+"px "+this.font,ig.system.context.textAlign="center",ig.system.context.textBaseline="middle",ig.system.context.fillStyle=this.textColor,
ig.system.context.translate(-ig.game.screen.x,-ig.game.screen.y),ig.system.context.fillText(this.text,this.pos.x+this.size.x*this.textPos.x,this.pos.y+this.size.y*this.textPos.y),ig.system.context.restore())
}
})
});
ig.baked=!0;

ig.module("game.entities.buttons.button-more-games").requires("game.entities.buttons.button-text","plugins.clickable-div-layer").defines(function(){
EntityButtonMoreGames=EntityButtonText.extend({
gravityFactor:0,type:null,zIndex:2,vertical:"center",horizontal:"center",idleSheetInfo:{
sheetImage:new ig.Image("media/graphics/game/buttons/button-big.png"),sheetX:1,sheetY:1
},vertices:[{
x:10,y:0
},{
x:272,y:0
},{
x:257,y:59
},{
x:0,y:59
}],textSize:35,textColor:"#f3e5a9",font:"hes-dead-jim",clickableLayer:null,
link:null,newWindow:!1,div_layer_name:"more-games",name:"moregames",init:function(b,c,d){
this.parent(b,c,d);
this.idle=new ig.Animation(this.idleSheet,1,[0],!0);
this.setPosition();
this.currentAnim=this.idle;
ig.global.wm||(this.div_layer_name=d.div_layer_name?d.div_layer_name:"more-games",_SETTINGS.MoreGames.Enabled?(_SETTINGS.MoreGames.Link&&(this.link=_SETTINGS.MoreGames.Link),_SETTINGS.MoreGames.NewWindow&&(this.newWindow=_SETTINGS.MoreGames.NewWindow),this.clickableLayer=new ClickableDivLayer(this)):
this.kill(),this.pos.x-=ig.system.width,this.hide())
},show:function(){
var b=ig.domHandler.getElementById("#"+this.div_layer_name);
ig.domHandler.show(b)
},hide:function(){
var b=ig.domHandler.getElementById("#"+this.div_layer_name);
ig.domHandler.hide(b)
},easeFirst:function(){
this.tween({
pos:{
x:this.oriPos.x-this.size.x/2
}
},0.5,{
easing:ig.Tween.Easing.Back.EaseInOut,onComplete:function(){
this.show();
ig.game.tweening=!1
}.bind(this)
}).start()
},easeOut:function(){
this.hide();
this.tween({
pos:{
y:this.oriPos.y-
this.size.y/2-ig.system.height
}
},0.5,{
easing:ig.Tween.Easing.Back.EaseIn,onComplete:function(){

}.bind(this)
}).start()
},easeIn:function(){
this.tween({
pos:{
y:this.oriPos.y-this.size.y/2
}
},0.5,{
easing:ig.Tween.Easing.Back.EaseIn,onComplete:function(){
this.show()
}.bind(this)
}).start()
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
checkAgainst:ig.Entity.TYPE.BOTH,isFirstPressed:!1,isPressed:!1,isReleased:!1,isHovering:!1,hoveringItem:null,objectArray:[],clickedObjectList:[],ignorePause:!0,zIndex:5E3,size:{
x:5,y:5
},init:function(b,c,d){
this.parent(b,c,d)
},check:function(b){
this.objectArray.push(b)
},clickObject:function(b){
this.isFirstPressed&&"function"==typeof b.clicked&&(b.clicked(),this.addToClickedObjectList(b));

this.isPressed&&!this.isReleased&&"function"==typeof b.clicking&&b.clicking();
this.isReleased&&"function"==typeof b.released&&(b.released(),this.removeFromClickedObjectList(b))
},refreshPos:function(){
this.pos=ig.game.io.getClickPos()
},update:function(){
this.refreshPos();
this.parent();
var b=null,c=-1;
for(a=this.objectArray.length-1;
-1<a;
a--)this.objectArray[a].zIndex>c&&(c=this.objectArray[a].zIndex,b=this.objectArray[a]);
if(null!=b)null!=this.hoveringItem?this.hoveringItem!=b&&("function"==typeof this.hoveringItem.leave&&
this.hoveringItem.leave(),"function"==typeof b.over&&b.over()):"function"==typeof b.over&&b.over(),this.hoveringItem=b,this.clickObject(b),this.objectArray=[];
else if(null!=this.hoveringItem&&"function"==typeof this.hoveringItem.leave&&(this.hoveringItem.leave(),this.hoveringItem=null),this.isReleased){
for(b=0;
b<this.clickedObjectList.length;
b++)c=this.clickedObjectList[b],"function"==typeof c.releasedOutside&&c.releasedOutside();
this.clickedObjectList=[]
}this.isFirstPressed=ig.input.pressed("click");

this.isReleased=ig.input.released("click");
this.isPressed=ig.input.state("click");
this.pos.x+=ig.game.screen.x;
this.pos.y+=ig.game.screen.y
},addToClickedObjectList:function(b){
this.clickedObjectList.push(b)
},removeFromClickedObjectList:function(b){
for(var c=[],d=0;
d<this.clickedObjectList.length;
d++){
var e=this.clickedObjectList[d];
e!=b&&c.push(e)
}this.clickedObjectList=c
},getSAT:function(){
this.refreshPos();
this.pos.x+=ig.game.screen.x;
this.pos.y+=ig.game.screen.y;
var b=[];
b[0]={
x:this.pos.x,y:this.pos.y
};

b[1]={
x:this.pos.x+this.size.x,y:this.pos.y
};
b[2]={
x:this.pos.x+this.size.x,y:this.pos.y+this.size.y
};
b[3]={
x:this.pos.x,y:this.pos.y+this.size.y
};
return new ig.SAT.Shape(b)
},getVertices:function(){
this.refreshPos();
this.pos.x+=ig.game.screen.x;
this.pos.y+=ig.game.screen.y;
var b=[];
b[0]={
x:this.pos.x,y:this.pos.y
};
b[1]={
x:this.pos.x+this.size.x,y:this.pos.y
};
b[2]={
x:this.pos.x+this.size.x,y:this.pos.y+this.size.y
};
b[3]={
x:this.pos.x,y:this.pos.y+this.size.y
};
return b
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

ig.module("game.entities.menu.menu-title").requires("game.entities.others.marketjs-entity").defines(function(){
EntityMenuTitle=EntityMarketjsEntity.extend({
zIndex:2,vertical:"center",horizontal:"center",idleSheetInfo:{
sheetImage:new ig.Image("media/graphics/game/menu/menu-title.png"),sheetX:1,sheetY:1
},init:function(b,c,d){
this.parent(b,c,d);
this.idle=new ig.Animation(this.idleSheet,1,[0],!0);
this.setPosition();
this.currentAnim=this.idle;
this.pos.x-=ig.system.width
},easeFirst:function(){
this.tween({
pos:{
x:this.oriPos.x-
this.size.x/2
}
},0.5,{
easing:ig.Tween.Easing.Back.EaseInOut,onComplete:function(){

}.bind(this)
}).start()
},easeOut:function(){
this.tween({
pos:{
y:this.oriPos.y-this.size.y/2-ig.system.height
}
},0.5,{
easing:ig.Tween.Easing.Back.EaseIn,onComplete:function(){

}.bind(this)
}).start()
},easeIn:function(){
this.tween({
pos:{
y:this.oriPos.y-this.size.y/2
}
},0.5,{
easing:ig.Tween.Easing.Back.EaseIn,onComplete:function(){

}.bind(this)
}).start()
}
})
});
ig.baked=!0;

ig.module("game.entities.menu.level-select").requires("game.entities.others.marketjs-entity","game.entities.buttons.button","game.entities.buttons.button-text").defines(function(){
EntityLevelSelect=EntityMarketjsEntity.extend({
zIndex:2,numberOfLevels:null,numberLevelInBar:null,levelSelectBar:[],init:function(b,c,d){
this.parent(b,c,d);
for(b=0;
b<Math.ceil(this.numberOfLevels/this.numberLevelInBar);
b++)0==b?(c="first",d=this.numberLevelInBar):b==Math.ceil(this.numberOfLevels/this.numberLevelInBar)-1?
(c="last",d=this.numberOfLevels-b*this.numberLevelInBar):(c="middle",d=this.numberLevelInBar),this.levelSelectBar[b]=ig.game.spawnEntity(EntityLevelSelectBar,ig.system.width/2+ig.system.width*b,ig.system.height/2,{
indexBar:b,typeBar:c,numberLevelInBar:d,controller:this.controller,levelSelect:this
})
},moveLevelSelectBar:function(b,c){
for(var d=0;
d<Math.ceil(this.numberOfLevels/this.numberLevelInBar);
d++)this.levelSelectBar[d].ease(b,c)
}
});
EntityLevelSelectBar=EntityMarketjsEntity.extend({
zIndex:2,vertical:"center",
horizontal:"center",idleSheetInfo:{
sheetImage:new ig.Image("media/graphics/game/others/bg-pop-up.png"),sheetX:1,sheetY:1
},titleBg:new ig.Image("media/graphics/game/others/title-bg.png"),buttonLevelPos:[{
x:0.25,y:0.425
},{
x:0.5,y:0.425
},{
x:0.75,y:0.425
},{
x:0.25,y:0.75
},{
x:0.5,y:0.75
},{
x:0.75,y:0.75
}],buttonLevel:[],buttonClose:null,buttonNext:null,buttonPrev:null,init:function(b,c,d){
this.parent(b,c,d);
this.idle=new ig.Animation(this.idleSheet,1,[0],!0);
this.setPosition();
this.currentAnim=this.idle;

this.buttonClose=ig.game.spawnEntity(EntityLSButtonClose,0,0,{
controller:this.controller
});
for(b=0;
b<this.numberLevelInBar;
b++)this.buttonLevel[b]=ig.game.spawnEntity(EntityLSButtonLevel,0,0,{
controller:this.controller,indexButton:this.indexBar*this.levelSelect.numberLevelInBar+b+1,text:this.indexBar*this.levelSelect.numberLevelInBar+b+1
});
"middle"==this.typeBar?(this.buttonNext=ig.game.spawnEntity(EntityLSButtonNext,0,0,{
controller:this.controller
}),this.buttonPrev=ig.game.spawnEntity(EntityLSButtonPrev,
0,0,{
controller:this.controller
})):"first"==this.typeBar?this.buttonNext=ig.game.spawnEntity(EntityLSButtonNext,0,0,{
controller:this.controller
}):"last"==this.typeBar&&(this.buttonPrev=ig.game.spawnEntity(EntityLSButtonPrev,0,0,{
controller:this.controller
}));
this.pos.y+=ig.system.height
},update:function(){
this.parent();
this.buttonClose.pos.x=this.pos.x+48.5*this.size.x/50-this.buttonClose.size.x/2;
this.buttonClose.pos.y=this.pos.y+2*this.size.y/50-this.buttonClose.size.y/2;
for(var b=0;
b<this.numberLevelInBar;
b++)this.buttonLevel[b].pos.x=
this.pos.x+this.size.x*this.buttonLevelPos[b].x-this.buttonLevel[b].size.x/2,this.buttonLevel[b].pos.y=this.pos.y+this.size.y*this.buttonLevelPos[b].y-this.buttonLevel[b].size.y/2;
null!=this.buttonNext&&(this.buttonNext.pos.x=this.pos.x+20.5*this.size.x/20-this.buttonNext.size.x/2,this.buttonNext.pos.y=this.pos.y+1*this.size.y/2-this.buttonNext.size.y/2);
null!=this.buttonPrev&&(this.buttonPrev.pos.x=this.pos.x-0.5*this.size.x/20-this.buttonPrev.size.x/2,this.buttonPrev.pos.y=this.pos.y+1*this.size.y/
2-this.buttonPrev.size.y/2)
},draw:function(){
this.parent();
this.titleBg.draw(this.pos.x+this.size.x/2-this.titleBg.width/2,this.pos.y+this.size.y/7-this.titleBg.height/2);
ig.system.context.font="40px archangelsk";
ig.system.context.textAlign="center";
ig.system.context.textBaseline="middle";
ig.system.context.fillStyle="#f3e5a9";
ig.system.context.fillText(_STRINGS.Menu.LevelSelect,this.pos.x+this.size.x/2,this.pos.y+1*this.size.y/7-1*this.titleBg.height/6)
},ease:function(b,c){
this.tween({
pos:{
x:this.pos.x+
b,y:this.pos.y+c
}
},0.5,{
easing:ig.Tween.Easing.Back.EaseIn,onComplete:function(){
"first"==this.typeBar&&(ig.game.tweening=!1)
}.bind(this)
}).start()
}
});
EntityLSButtonClose=EntityButton.extend({
zIndex:3,type:ig.Entity.TYPE.A,vertical:"center",horizontal:"center",idleSheetInfo:{
sheetImage:new ig.Image("media/graphics/game/buttons/button-close.png"),sheetX:1,sheetY:1
},bodyScale:1,init:function(b,c,d){
this.parent(b,c,d);
this.idle=new ig.Animation(this.idleSheet,1,[0],!0);
this.setPosition();
this.currentAnim=
this.idle
},clicked:function(){
!1==ig.game.tweening&&(ig.soundHandler.sfxPlayer.play(ig.soundHandler.sfxPlayer.soundList.button),this.scaling=!0,ig.game.tweening=!0,this.tween({
bodyScale:0.8
},0.1,{
easing:ig.Tween.Easing.Linear.EaseNone,onComplete:function(){
this.tween({
bodyScale:1
},0.1,{
easing:ig.Tween.Easing.Linear.EaseNone,onComplete:function(){
this.scaling=!1;
this.controller.menuTitle.easeIn();
this.controller.buttonPlay.easeIn();
this.controller.buttonTutorial.easeIn();
_SETTINGS.MoreGames.Enabled&&
this.controller.buttonMoreGames.easeIn();
this.controller.levelSelect.moveLevelSelectBar(0,ig.system.height)
}.bind(this)
}).start()
}.bind(this)
}).start())
}
});
EntityLSButtonLevel=EntityButtonText.extend({
zIndex:3,type:ig.Entity.TYPE.A,bodyScale:1,vertical:"center",horizontal:"center",idleSheetInfo:{
sheetImage:new ig.Image("media/graphics/game/buttons/button-level.png"),sheetX:8,sheetY:1
},textSize:40,textColor:"#7a4241",font:"archangelsk",textPos:{
x:0.5,y:0.4
},init:function(b,c,d){
this.parent(b,c,d);

null==ig.game.levels[this.indexButton]?(this.typeButton=0,this.text=""):this.typeButton=ig.game.levels[this.indexButton]+1;
this.idle=new ig.Animation(this.idleSheet,1,[this.typeButton],!0);
this.setPosition();
this.currentAnim=this.idle
},clicked:function(){
!1==ig.game.tweening&&null!=ig.game.levels[this.indexButton]&&(ig.soundHandler.sfxPlayer.play(ig.soundHandler.sfxPlayer.soundList.button),this.scaling=!0,ig.game.tweening=!0,this.tween({
bodyScale:0.9
},0.1,{
easing:ig.Tween.Easing.Linear.EaseNone,onComplete:function(){
this.tween({
bodyScale:1
},
0.1,{
easing:ig.Tween.Easing.Linear.EaseNone,onComplete:function(){
ig.game.level=this.indexButton;
ig.game.director.loadLevel(2);
ig.game.tweening=!1
}.bind(this)
}).start()
}.bind(this)
}).start())
}
});
EntityLSButtonNext=EntityButton.extend({
zIndex:3,type:ig.Entity.TYPE.A,vertical:"center",horizontal:"center",idleSheetInfo:{
sheetImage:new ig.Image("media/graphics/game/buttons/button-next.png"),sheetX:1,sheetY:1
},bodyScale:1,init:function(b,c,d){
this.parent(b,c,d);
this.idle=new ig.Animation(this.idleSheet,
1,[0],!0);
this.setPosition();
this.currentAnim=this.idle
},clicked:function(){
!1==ig.game.tweening&&(ig.soundHandler.sfxPlayer.play(ig.soundHandler.sfxPlayer.soundList.button),this.scaling=!0,ig.game.tweening=!0,this.tween({
bodyScale:0.9
},0.1,{
easing:ig.Tween.Easing.Linear.EaseNone,onComplete:function(){
this.tween({
bodyScale:1
},0.1,{
easing:ig.Tween.Easing.Linear.EaseNone,onComplete:function(){
this.controller.levelSelect.moveLevelSelectBar(-ig.system.width,0)
}.bind(this)
}).start()
}.bind(this)
}).start())
}
});

EntityLSButtonPrev=EntityButton.extend({
zIndex:3,type:ig.Entity.TYPE.A,vertical:"center",horizontal:"center",idleSheetInfo:{
sheetImage:new ig.Image("media/graphics/game/buttons/button-next.png"),sheetX:1,sheetY:1
},bodyScale:1,init:function(b,c,d){
this.parent(b,c,d);
this.idle=new ig.Animation(this.idleSheet,1,[0],!0);
this.setPosition();
this.currentAnim=this.idle;
this.currentAnim.flip.x=!0
},clicked:function(){
!1==ig.game.tweening&&(ig.soundHandler.sfxPlayer.play(ig.soundHandler.sfxPlayer.soundList.button),
this.scaling=!0,ig.game.tweening=!0,this.tween({
bodyScale:0.9
},0.1,{
easing:ig.Tween.Easing.Linear.EaseNone,onComplete:function(){
this.tween({
bodyScale:1
},0.1,{
easing:ig.Tween.Easing.Linear.EaseNone,onComplete:function(){
this.controller.levelSelect.moveLevelSelectBar(ig.system.width,0)
}.bind(this)
}).start()
}.bind(this)
}).start())
}
})
});
ig.baked=!0;

ig.module("game.entities.menu.pop-up-tutorial").requires("game.entities.others.marketjs-entity","game.entities.buttons.button","game.entities.buttons.button-text").defines(function(){
EntityPopUpTutorial=EntityMarketjsEntity.extend({
zIndex:2,vertical:"center",horizontal:"center",idleSheetInfo:{
sheetImage:new ig.Image("media/graphics/game/others/bg-pop-up.png"),sheetX:1,sheetY:1
},bodyScale:0.5,scaling:!0,buttonYes:null,buttonNo:null,buttonClose:null,text:null,init:function(b,c,d){
this.parent(b,c,d);

this.idle=new ig.Animation(this.idleSheet,1,[0],!0);
this.setPosition();
this.currentAnim=this.idle;
this.buttonClose=ig.game.spawnEntity(EntityPUTButtonClose,0,0,{
controller:this.controller
});
this.buttonYes=ig.game.spawnEntity(EntityButtonTextPUTYes,0,0,{
text:_STRINGS.Menu.ButtonYes
});
this.buttonNo=ig.game.spawnEntity(EntityButtonTextPUTNo,0,0,{
text:_STRINGS.Menu.ButtonNo
});
this.pos.y+=ig.system.height;
this.text=_STRINGS.Menu.TutorialQuestion
},update:function(){
this.parent();
this.buttonClose.pos.x=
this.pos.x+48.5*this.size.x/50-this.buttonClose.size.x/2;
this.buttonClose.pos.y=this.pos.y+2*this.size.y/50-this.buttonClose.size.y/2;
this.buttonNo.pos.x=this.pos.x+0.9*this.size.x/3-this.buttonNo.size.x/2;
this.buttonNo.pos.y=this.pos.y+3.3*this.size.y/5-this.buttonNo.size.y/2;
this.buttonYes.pos.x=this.pos.x+2.1*this.size.x/3-this.buttonYes.size.x/2;
this.buttonYes.pos.y=this.pos.y+3.3*this.size.y/5-this.buttonYes.size.y/2
},draw:function(){
this.parent();
ig.system.context.save();
ig.system.context.font=
"30px archangelsk";
ig.system.context.textAlign="center";
ig.system.context.textBaseline="top";
ig.system.context.fillStyle="#996633";
ig.system.context.fillText(this.text,this.pos.x+this.size.x/2,this.pos.y+1*this.size.y/5);
ig.system.context.restore()
},ease:function(b,c){
this.tween({
pos:{
x:this.pos.x+b,y:this.pos.y+c
}
},0.5,{
easing:ig.Tween.Easing.Back.EaseIn,onComplete:function(){
ig.game.tweening=!1
}.bind(this)
}).start()
}
});
EntityButtonTextPUT=EntityButtonText.extend({
type:ig.Entity.TYPE.A,zIndex:3,
vertical:"center",horizontal:"center",idleSheetInfo:{
sheetImage:new ig.Image("media/graphics/game/buttons/button-small.png"),sheetX:1,sheetY:1
},textSize:25,textColor:"#f3e5a9",font:"hes-dead-jim",init:function(b,c,d){
this.parent(b,c,d);
this.idle=new ig.Animation(this.idleSheet,1,[0],!0);
this.setPosition();
this.currentAnim=this.idle
},clicked:function(){
!1==ig.game.tweening&&(ig.soundHandler.sfxPlayer.play(ig.soundHandler.sfxPlayer.soundList.button),this.scaling=!0,ig.game.tweening=!0,this.tween({
bodyScale:0.9
},
0.1,{
easing:ig.Tween.Easing.Linear.EaseNone,onComplete:function(){
this.tween({
bodyScale:1
},0.1,{
easing:ig.Tween.Easing.Linear.EaseNone,onComplete:function(){
this.scaling=!1;
this.onClicked();
ig.game.tweening=!1
}.bind(this)
}).start()
}.bind(this)
}).start())
},onClicked:function(){

}
});
EntityButtonTextPUTYes=EntityButtonTextPUT.extend({
onClicked:function(){
ig.game.level=0;
ig.game.director.loadLevel(2)
}
});
EntityButtonTextPUTNo=EntityButtonTextPUT.extend({
onClicked:function(){
ig.game.levels[0]=1;
ig.game.saveLevels();

ig.game.level=1;
ig.game.director.loadLevel(2)
}
});
EntityPUTButtonClose=EntityButton.extend({
zIndex:3,type:ig.Entity.TYPE.A,vertical:"center",horizontal:"center",idleSheetInfo:{
sheetImage:new ig.Image("media/graphics/game/buttons/button-close.png"),sheetX:1,sheetY:1
},bodyScale:1,init:function(b,c,d){
this.parent(b,c,d);
this.idle=new ig.Animation(this.idleSheet,1,[0],!0);
this.setPosition();
this.currentAnim=this.idle
},clicked:function(){
!1==ig.game.tweening&&(ig.soundHandler.sfxPlayer.play(ig.soundHandler.sfxPlayer.soundList.button),
this.scaling=!0,ig.game.tweening=!0,this.tween({
bodyScale:0.8
},0.1,{
easing:ig.Tween.Easing.Linear.EaseNone,onComplete:function(){
this.tween({
bodyScale:1
},0.1,{
easing:ig.Tween.Easing.Linear.EaseNone,onComplete:function(){
this.scaling=!1;
this.controller.menuTitle.easeIn();
this.controller.buttonPlay.easeIn();
this.controller.buttonTutorial.easeIn();
_SETTINGS.MoreGames.Enabled&&this.controller.buttonMoreGames.easeIn();
this.controller.popUpTutorial.ease(0,ig.system.height)
}.bind(this)
}).start()
}.bind(this)
}).start())
}
})
});

ig.baked=!0;

ig.module("game.entities.maps.map").requires("game.entities.others.marketjs-entity").defines(function(){
EntityMap=EntityMarketjsEntity.extend({
zIndex:1.5,bodyScale:1,sheetImageBg:new ig.Image("media/graphics/game/maps/bg-map.png"),boundaries:[],boundaryMapVertices:[],environments:[],environmentDetails:[],init:function(b,c,d){
this.parent(b,c,d);
for(b=0;
b<this.boundaryMapVertices.length;
b++)this.boundaries[b]=ig.game.spawnEntity(EntityBoundaryMap,0,0,{
vertices:this.boundaryMapVertices[b]
});
this.addEnvironments(this.environmentDetails)
},
draw:function(){
this.parent();
ig.system.context.save();
ig.system.context.translate(-ig.game.screen.x,-ig.game.screen.y);
ig.system.context.scale(-1,-1);
ig.system.context.drawImage(this.sheetImageBg.data,this.pos.x,this.pos.y,this.sheetImage.width,this.sheetImage.height);
ig.system.context.drawImage(this.sheetImage.data,this.pos.x,this.pos.y,this.sheetImage.width,this.sheetImage.height);
ig.system.context.restore();
ig.system.context.save();
ig.system.context.translate(-ig.game.screen.x,-ig.game.screen.y);

ig.system.context.scale(1,-1);
ig.system.context.drawImage(this.sheetImageBg.data,this.pos.x,this.pos.y,this.sheetImage.width,this.sheetImage.height);
ig.system.context.drawImage(this.sheetImage.data,this.pos.x,this.pos.y,this.sheetImage.width,this.sheetImage.height);
ig.system.context.restore();
ig.system.context.save();
ig.system.context.translate(-ig.game.screen.x,-ig.game.screen.y);
ig.system.context.scale(-1,-1);
ig.system.context.drawImage(this.sheetImageBg.data,this.pos.x-2*this.sheetImage.width,
this.pos.y,this.sheetImage.width,this.sheetImage.height);
ig.system.context.drawImage(this.sheetImage.data,this.pos.x-2*this.sheetImage.width,this.pos.y,this.sheetImage.width,this.sheetImage.height);
ig.system.context.restore();
ig.system.context.save();
ig.system.context.translate(-ig.game.screen.x,-ig.game.screen.y);
ig.system.context.scale(-1,1);
ig.system.context.drawImage(this.sheetImageBg.data,this.pos.x,this.pos.y,this.sheetImage.width,this.sheetImage.height);
ig.system.context.drawImage(this.sheetImage.data,
this.pos.x,this.pos.y,this.sheetImage.width,this.sheetImage.height);
ig.system.context.restore();
ig.system.context.save();
ig.system.context.translate(-ig.game.screen.x,-ig.game.screen.y);
ig.system.context.drawImage(this.sheetImageBg.data,this.pos.x,this.pos.y,this.sheetImage.width,this.sheetImage.height);
ig.system.context.drawImage(this.sheetImage.data,this.pos.x,this.pos.y,this.sheetImage.width,this.sheetImage.height);
ig.system.context.restore();
ig.system.context.save();
ig.system.context.translate(-ig.game.screen.x,
-ig.game.screen.y);
ig.system.context.scale(-1,1);
ig.system.context.drawImage(this.sheetImageBg.data,this.pos.x-2*this.sheetImage.width,this.pos.y,this.sheetImage.width,this.sheetImage.height);
ig.system.context.drawImage(this.sheetImage.data,this.pos.x-2*this.sheetImage.width,this.pos.y,this.sheetImage.width,this.sheetImage.height);
ig.system.context.restore();
ig.system.context.save();
ig.system.context.translate(-ig.game.screen.x,-ig.game.screen.y);
ig.system.context.scale(-1,-1);
ig.system.context.drawImage(this.sheetImageBg.data,
this.pos.x,this.pos.y-2*this.sheetImage.height,this.sheetImage.width,this.sheetImage.height);
ig.system.context.drawImage(this.sheetImage.data,this.pos.x,this.pos.y-2*this.sheetImage.height,this.sheetImage.width,this.sheetImage.height);
ig.system.context.restore();
ig.system.context.save();
ig.system.context.translate(-ig.game.screen.x,-ig.game.screen.y);
ig.system.context.scale(1,-1);
ig.system.context.drawImage(this.sheetImageBg.data,this.pos.x,this.pos.y-2*this.sheetImage.height,this.sheetImage.width,
this.sheetImage.height);
ig.system.context.drawImage(this.sheetImage.data,this.pos.x,this.pos.y-2*this.sheetImage.height,this.sheetImage.width,this.sheetImage.height);
ig.system.context.restore();
ig.system.context.save();
ig.system.context.translate(-ig.game.screen.x,-ig.game.screen.y);
ig.system.context.scale(-1,-1);
ig.system.context.drawImage(this.sheetImageBg.data,this.pos.x-2*this.sheetImage.width,this.pos.y-2*this.sheetImage.height,this.sheetImage.width,this.sheetImage.height);
ig.system.context.drawImage(this.sheetImage.data,
this.pos.x-2*this.sheetImage.width,this.pos.y-2*this.sheetImage.height,this.sheetImage.width,this.sheetImage.height);
ig.system.context.restore()
},addEdgesOfMap:function(){
this.topEdge=ig.game.spawnEntity(EntityBoundaryMap,0,-1,{
size:{
x:1,y:1
},vertices:[{
x:0,y:0
},{
x:this.sheetImage.width,y:0
}]
});
this.rightEdge=ig.game.spawnEntity(EntityBoundaryMap,this.sheetImage.width+1,0,{
size:{
x:1,y:this.sheetImage.height
},vertices:[{
x:0,y:0
},{
x:0,y:this.sheetImage.height
}]
});
this.bottomEdge=ig.game.spawnEntity(EntityBoundaryMap,
0,this.sheetImage.height+1,{
size:{
x:this.sheetImage.width,y:1
},vertices:[{
x:0,y:0
},{
x:this.sheetImage.width,y:0
}]
});
this.leftEdge=ig.game.spawnEntity(EntityBoundaryMap,-1,0,{
size:{
x:1,y:this.sheetImage.height
},vertices:[{
x:0,y:0
},{
x:0,y:this.sheetImage.height
}]
})
},addEnvironments:function(b){
for(var c=this.environments.length,d=0;
d<b.length;
d++)switch(b[d][0]){
case 1:this.environments[d+c]=ig.game.spawnEntity(EntityBox,b[d][1],b[d][2],{
angle:b[d][3],zIndex:b[d][4]
});
break;
case 2:this.environments[d+
c]=ig.game.spawnEntity(EntityCafe,b[d][1],b[d][2],{
angle:b[d][3],zIndex:b[d][4]
});
break;
case 3:this.environments[d+c]=ig.game.spawnEntity(EntityChair,b[d][1],b[d][2],{
angle:b[d][3],zIndex:b[d][4]
});
break;
case 4:this.environments[d+c]=ig.game.spawnEntity(EntityCinema,b[d][1],b[d][2],{
angle:b[d][3],zIndex:b[d][4]
});
break;
case 5:this.environments[d+c]=ig.game.spawnEntity(EntityHole,b[d][1],b[d][2],{
angle:b[d][3],zIndex:b[d][4]
});
break;
case 6:this.environments[d+c]=ig.game.spawnEntity(EntityHotel,b[d][1],
b[d][2],{
angle:b[d][3],zIndex:b[d][4]
});
break;
case 7:this.environments[d+c]=ig.game.spawnEntity(EntityMall,b[d][1],b[d][2],{
angle:b[d][3],zIndex:b[d][4]
});
break;
case 8:this.environments[d+c]=ig.game.spawnEntity(EntityPlant,b[d][1],b[d][2],{
angle:b[d][3],zIndex:b[d][4]
});
break;
case 9:this.environments[d+c]=ig.game.spawnEntity(EntityRestaurant,b[d][1],b[d][2],{
angle:b[d][3],zIndex:b[d][4]
});
break;
case 10:this.environments[d+c]=ig.game.spawnEntity(EntityRoadblock1,b[d][1],b[d][2],{
angle:b[d][3],zIndex:b[d][4]
});

break;
case 11:this.environments[d+c]=ig.game.spawnEntity(EntityRoadblock2,b[d][1],b[d][2],{
angle:b[d][3],zIndex:b[d][4]
});
break;
case 12:this.environments[d+c]=ig.game.spawnEntity(EntityTable,b[d][1],b[d][2],{
angle:b[d][3],zIndex:b[d][4]
});
break;
case 13:this.environments[d+c]=ig.game.spawnEntity(EntityTree1,b[d][1],b[d][2],{
angle:b[d][3],zIndex:b[d][4]
});
break;
case 14:this.environments[d+c]=ig.game.spawnEntity(EntityTree2,b[d][1],b[d][2],{
angle:b[d][3],zIndex:b[d][4]
});
break;
case 15:this.environments[d+
c]=ig.game.spawnEntity(EntityTree3,b[d][1],b[d][2],{
angle:b[d][3],zIndex:b[d][4]
})
}
}
})
});
ig.baked=!0;

ig.module("game.entities.maps.map1").requires("game.entities.maps.map").defines(function(){
EntityMap1=EntityMap.extend({
sheetImage:new ig.Image("media/graphics/game/maps/map1.png"),boundaryMapVertices:[[{
x:1775,y:475
},{
x:1961,y:474
},{
x:1960,y:52
},{
x:1371,y:50
},{
x:1370,y:291
},{
x:1717,y:291
},{
x:1716,y:374
},{
x:835,y:374
},{
x:836,y:0
},{
x:2E3,y:-1
},{
x:1999,y:1998
},{
x:758,y:2E3
},{
x:759,y:1865
},{
x:1692,y:1868
},{
x:1689,y:1999
},{
x:1847,y:1999
},{
x:1849,y:1761
},{
x:2E3,y:1760
},{
x:2E3,y:1676
},{
x:1915,y:1674
},{
x:1918,
y:1380
},{
x:1999,y:1381
},{
x:2E3,y:1307
},{
x:1794,y:1307
},{
x:1796,y:1031
},{
x:2001,y:1032
},{
x:2E3,y:813
},{
x:1778,y:814
}],[{
x:242,y:0
},{
x:162,y:2
},{
x:158,y:138
},{
x:89,y:139
},{
x:88,y:504
},{
x:362,y:502
},{
x:362,y:793
},{
x:2,y:791
},{
x:-0,y:973
},{
x:333,y:971
},{
x:332,y:1307
},{
x:78,y:1307
},{
x:77,y:1436
},{
x:673,y:1432
},{
x:673,y:1706
},{
x:75,y:1707
},{
x:76,y:1959
},{
x:657,y:1954
},{
x:657,y:2E3
},{
x:-0,y:1998
},{
x:0,y:-0
},{
x:798,y:-1
},{
x:798,y:116
},{
x:242,y:113
}],[{
x:490,y:498
},{
x:1041,y:497
},{
x:1042,y:812
},{
x:490,y:812
}],
[{
x:1160,y:497
},{
x:1717,y:500
},{
x:1719,y:811
},{
x:1160,y:811
}],[{
x:448,y:970
},{
x:1003,y:970
},{
x:1003,y:1307
},{
x:448,y:1308
}],[{
x:1120,y:970
},{
x:1677,y:972
},{
x:1679,y:1309
},{
x:1119,y:1310
}],[{
x:778,y:1522
},{
x:1299,y:1522
},{
x:1301,y:1625
},{
x:778,y:1626
}],[{
x:1799,y:1378
},{
x:1425,y:1378
},{
x:1424,y:1688
},{
x:1798,y:1688
}]],environmentDetails:[[1,330,42,-30,3],[1,640,1225,10,3],[1,930,1225,-10,3],[2,550,-30,0,3],[2,1415,655,0,3],[2,250,1583,0,3],[3,150,1070,-90,3],[3,150,1210,-90,3],[3,1725,1535,-270,3],
[3,1500,1535,-90,3],[4,1355,1140,0,3],[4,150,660,0,3],[6,1975,645,0,3],[7,790,1130,0,4],[8,260,1070,-90,3],[8,260,1210,-90,3],[9,835,650,0,3],[9,980,2050,180,3],[13,1245,0,0,12],[13,970,270,-60,14],[14,1260,1975,60,14],[14,1360,1995,230,13],[14,1460,1995,30,15],[14,1560,1975,330,15],[14,1970,1970,130,14],[14,1970,1870,310,13],[14,40,30,0,12],[14,955,70,0,12],[14,1175,285,100,13],[14,-20,720,90,13],[14,610,560,110,14],[14,1625,650,0,13],[14,-30,1020,90,13],[14,1930,1080,90,12],[14,1975,1200,-140,13],
[14,0,1500,240,12],[14,510,1110,0,13],[14,490,1500,0,13],[14,-30,1240,65,13],[14,2E3,1470,65,13],[14,2E3,1540,215,12],[14,1560,1070,255,13],[14,0,2E3,255,13],[14,320,2040,75,13],[15,1625,560,190,12],[15,1625,760,270,12],[15,650,660,60,13],[15,550,660,310,12],[15,-20,580,190,12],[15,2010,360,150,12],[15,1300,285,330,14],[15,1665,0,270,12],[15,2E3,45,180,12],[15,-20,1130,260,12],[15,600,1030,160,12],[15,570,1200,10,12],[15,1550,1180,310,12],[15,600,1500,70,12],[15,510,1610,170,12],[15,1470,1430,270,
12],[15,1470,1620,180,12],[15,1740,1430,315,12],[15,1740,1620,135,12],[15,0,1820,335,12],[15,160,2020,135,12],[15,480,2020,75,12]],init:function(b,c,d){
this.parent(b,c,d)
}
})
});
ig.baked=!0;

ig.module("game.entities.maps.map2").requires("game.entities.maps.map").defines(function(){
EntityMap2=EntityMap.extend({
sheetImage:new ig.Image("media/graphics/game/maps/map2.png"),boundaryMapVertices:[[{
x:0,y:0
},{
x:495,y:-0
},{
x:494,y:419
},{
x:77,y:419
},{
x:75,y:955
},{
x:501,y:955
},{
x:500,y:1437
},{
x:1174,y:1438
},{
x:1173,y:1737
},{
x:436,y:1735
},{
x:435,y:1414
},{
x:64,y:1411
},{
x:65,y:1883
},{
x:1918,y:1886
},{
x:1918,y:1432
},{
x:1523,y:1431
},{
x:1524,y:792
},{
x:1917,y:794
},{
x:1918,y:257
},{
x:1501,y:258
},{
x:1500,
y:2
},{
x:2E3,y:1
},{
x:2E3,y:1999
},{
x:1,y:2E3
}],[{
x:624,y:1
},{
x:1367,y:1
},{
x:1370,y:1010
},{
x:1065,y:1012
},{
x:1064,y:926
},{
x:1269,y:926
},{
x:1270,y:194
},{
x:725,y:192
},{
x:725,y:926
},{
x:929,y:925
},{
x:931,y:1011
},{
x:626,y:1012
}]],environmentDetails:[[2,1735,70,0,4],[3,80,310,0,3],[3,190,1040,0,3],[3,370,1040,0,3],[3,1830,1040,0,3],[3,1650,1040,0,3],[3,280,1320,180,3],[4,255,175,0,4],[6,805,1570,180,3],[8,385,310,0,5],[8,150,1320,180,3],[8,410,1320,180,3],[8,555,1520,0,3],[8,1050,1520,0,3],[9,1E3,30,0,4],
[12,800,125,0,3],[12,700,125,0,3],[12,1200,125,0,3],[12,1300,125,0,3],[12,1570,170,0,3],[12,1900,170,0,3],[13,0,1960,20,15],[13,2E3,125,20,13],[13,2E3,1960,120,15],[13,1E3,1980,250,15],[13,500,1980,350,15],[13,1500,1980,130,15],[13,1840,1340,320,14],[13,1640,900,0,14],[13,0,50,130,15],[13,-20,1400,250,13],[14,200,0,170,14],[14,400,0,230,13],[14,200,1980,170,14],[14,300,1980,20,13],[14,1200,1980,270,14],[14,1300,1980,320,13],[14,700,1980,210,14],[14,800,1980,100,13],[14,1700,1980,170,14],[14,1800,
1980,220,13],[14,570,1640,220,13],[14,1035,1640,320,13],[14,750,0,320,13],[14,1250,0,220,13],[14,1640,1340,120,13],[14,1840,900,230,13],[14,0,1020,90,15],[14,0,1200,190,14],[15,0,770,230,13],[15,0,870,330,14],[15,0,1550,350,14]]
})
});
ig.baked=!0;

ig.module("game.entities.maps.map3").requires("game.entities.maps.map").defines(function(){
EntityMap3=EntityMap.extend({
idleSheetInfo:{
sheetImage:new ig.Image("media/graphics/game/maps/map3.png"),sheetX:1,sheetY:1
},sheetImage:new ig.Image("media/graphics/game/maps/map3.png"),boundaryMapVertices:[[{
x:646,y:2E3
},{
x:39,y:1534
},{
x:39,y:1301
},{
x:532,y:1301
},{
x:532,y:1021
},{
x:599,y:1022
},{
x:1062,y:1370
},{
x:1172,y:1224
},{
x:688,y:859
},{
x:36,y:859
},{
x:35,y:165
},{
x:889,y:163
},{
x:888,y:324
},{
x:1353,y:325
},{
x:1355,
y:-0
},{
x:1,y:-0
},{
x:0,y:1999
}],[{
x:1359,y:0
},{
x:2E3,y:0
},{
x:2E3,y:2E3
},{
x:649,y:1999
},{
x:646,y:1677
},{
x:1111,y:1677
},{
x:1110,y:1859
},{
x:1965,y:1859
},{
x:1968,y:1129
},{
x:1534,y:1129
},{
x:1532,y:670
},{
x:1955,y:668
},{
x:1954,y:456
}],[{
x:202,y:541
},{
x:711,y:540
},{
x:711,y:704
},{
x:202,y:704
}],[{
x:1415,y:989
},{
x:935,y:624
},{
x:838,y:753
},{
x:1318,y:1120
}],[{
x:1803,y:1286
},{
x:1295,y:1286
},{
x:1294,y:1450
},{
x:1805,y:1450
}]],environmentDetails:[[2,1750,820,180,3],[3,450,70,0,3],[3,150,70,0,3],[3,750,70,0,3],[3,1550,
1950,180,3],[3,1850,1950,180,3],[3,1250,1950,180,3],[3,1790,160,38,3],[3,210,1850,218,3],[4,880,1850,180,3],[6,270,1080,0,3],[8,300,70,0,3],[8,600,70,0,3],[8,1660,105,38,3],[8,1880,270,38,3],[8,305,620,0,3],[8,600,620,0,3],[8,1695,1950,180,3],[8,1400,1950,180,3],[8,1700,1365,0,3],[8,1400,1365,0,3],[8,950,735,38,3],[8,1300,1E3,38,3],[8,1130,870,38,3],[8,780,1040,38,3],[8,130,1730,218,3],[8,350,1900,218,3],[8,1E3,1210,38,3],[9,1120,140,0,4],[12,960,260,0,3],[12,1280,260,0,3],[13,10,1140,0,12],[13,2E3,
810,0,12],[13,0,2E3,280,13],[13,-50,1800,310,12],[13,2E3,0,310,13],[13,1800,-50,210,12],[13,2050,200,110,12],[13,0,0,40,12],[13,200,2050,0,12],[13,650,2E3,180,12],[14,2E3,2E3,180,12],[14,1800,2050,280,12],[14,1500,2050,90,12],[14,1400,2050,190,13],[14,1100,2050,50,13],[14,1E3,2050,150,12],[14,300,-40,250,12],[14,600,-40,350,12],[14,900,-40,70,12],[14,1300,-40,170,12]]
})
});
ig.baked=!0;

ig.module("game.entities.maps.map4").requires("game.entities.maps.map").defines(function(){
EntityMap4=EntityMap.extend({
idleSheetInfo:{
sheetImage:new ig.Image("media/graphics/game/maps/map4.png"),sheetX:1,sheetY:1
},sheetImage:new ig.Image("media/graphics/game/maps/map4.png"),boundaryMapVertices:[[{
x:1,y:648
},{
x:0,y:1999
},{
x:2E3,y:2E3
},{
x:1999,y:648
},{
x:1141,y:648
},{
x:1140,y:785
},{
x:1906,y:785
},{
x:1906,y:1260
},{
x:1234,y:1261
},{
x:1233,y:1451
},{
x:1627,y:1451
},{
x:1626,y:1944
},{
x:373,y:1941
},{
x:372,y:1450
},
{
x:766,y:1449
},{
x:769,y:1258
},{
x:92,y:1260
},{
x:94,y:785
},{
x:860,y:784
},{
x:860,y:647
}],[{
x:0,y:0
},{
x:848,y:-1
},{
x:848,y:325
},{
x:0,y:327
}],[{
x:1153,y:0
},{
x:2001,y:-0
},{
x:2E3,y:323
},{
x:1153,y:324
}],[{
x:1637,y:983
},{
x:1820,y:983
},{
x:1819,y:1135
},{
x:1636,y:1135
}],[{
x:167,y:983
},{
x:349,y:983
},{
x:350,y:1136
},{
x:166,y:1136
}]],environmentDetails:[[1,350,100,0,3],[1,360,180,0,3],[1,360,140,20,4],[1,230,250,20,3],[1,100,200,-20,3],[1,135,80,0,3],[1,235,80,0,3],[1,185,70,20,4],[2,175,1680,270,3],[3,1815,150,
0,3],[3,490,1355,0,3],[3,1510,1355,0,3],[3,1830,1540,90,3],[4,1830,1780,90,3],[7,615,135,0,3],[8,1720,250,0,3],[8,1910,250,0,3],[8,1230,715,0,3],[8,1530,715,0,3],[8,1830,715,0,3],[8,770,715,0,3],[8,470,715,0,3],[8,170,715,0,3],[8,255,1060,0,3],[8,1725,1060,0,3],[8,640,1355,0,3],[8,340,1355,0,3],[8,1360,1355,0,3],[8,1660,1355,0,3],[8,250,1935,0,3],[9,1410,135,0,4],[12,1260,250,0,3],[12,1560,250,0,3],[13,80,1350,45,14],[13,1920,1350,45,14],[13,0,2E3,50,13],[13,2E3,2E3,0,13],[13,0,0,150,12],[13,310,
-20,250,13],[13,2E3,0,20,12],[13,1800,-20,310,13],[13,1550,-20,200,12],[13,1200,-20,135,13],[14,200,2050,70,12],[14,1800,2050,90,12],[14,0,1150,70,12],[14,2E3,1150,90,12],[14,510,-20,250,12],[14,710,-20,350,13],[15,0,1800,30,12],[15,2E3,1800,60,12],[15,0,1700,120,14],[15,2E3,1700,340,14],[15,0,1600,320,13],[15,2E3,1600,240,13],[15,0,1500,150,12],[15,2E3,1500,800,12],[15,1370,-10,235,14]]
})
});
ig.baked=!0;

ig.module("game.entities.maps.map5").requires("game.entities.maps.map").defines(function(){
EntityMap5=EntityMap.extend({
idleSheetInfo:{
sheetImage:new ig.Image("media/graphics/game/maps/map5.png"),sheetX:1,sheetY:1
},sheetImage:new ig.Image("media/graphics/game/maps/map5.png"),boundaryMapVertices:[[{
x:186,y:303
},{
x:297,y:302
},{
x:297,y:452
},{
x:635,y:456
},{
x:636,y:160
},{
x:72,y:160
},{
x:69,y:1638
},{
x:510,y:1642
},{
x:511,y:1908
},{
x:832,y:1905
},{
x:833,y:1527
},{
x:416,y:1527
},{
x:416,y:1442
},{
x:926,y:1443
},{
x:925,
y:2E3
},{
x:1,y:2001
},{
x:-1,y:1
},{
x:900,y:0
},{
x:901,y:540
},{
x:185,y:542
}],[{
x:1186,y:462
},{
x:1601,y:463
},{
x:1600,y:546
},{
x:1092,y:546
},{
x:1093,y:0
},{
x:2E3,y:1
},{
x:1999,y:1999
},{
x:1116,y:1999
},{
x:1118,y:1449
},{
x:1831,y:1448
},{
x:1832,y:1686
},{
x:1721,y:1685
},{
x:1721,y:1531
},{
x:1382,y:1532
},{
x:1383,y:1829
},{
x:1946,y:1829
},{
x:1948,y:348
},{
x:1505,y:348
},{
x:1507,y:82
},{
x:1185,y:83
}],[{
x:371,y:733
},{
x:521,y:733
},{
x:523,y:1282
},{
x:368,y:1283
}],[{
x:1487,y:732
},{
x:1637,y:732
},{
x:1639,y:1285
},{
x:1486,y:1286
}],
[{
x:915,y:688
},{
x:948,y:680
},{
x:950,y:770
},{
x:770,y:962
},{
x:683,y:961
},{
x:686,y:927
},{
x:697,y:890
},{
x:712,y:856
},{
x:736,y:817
},{
x:766,y:780
},{
x:802,y:746
},{
x:835,y:725
},{
x:870,y:704
}],[{
x:687,y:1113
},{
x:680,y:1063
},{
x:761,y:1063
},{
x:948,y:1246
},{
x:950,y:1343
},{
x:922,y:1337
},{
x:886,y:1324
},{
x:846,y:1306
},{
x:816,y:1287
},{
x:786,y:1263
},{
x:759,y:1240
},{
x:725,y:1199
},{
x:706,y:1164
}],[{
x:1095,y:1332
},{
x:1054,y:1342
},{
x:1054,y:1249
},{
x:1236,y:1062
},{
x:1322,y:1062
},{
x:1318,y:1096
},{
x:1309,y:1134
},{
x:1292,
y:1174
},{
x:1264,y:1216
},{
x:1230,y:1252
},{
x:1203,y:1275
},{
x:1172,y:1296
},{
x:1139,y:1313
}],[{
x:1300,y:875
},{
x:1311,y:905
},{
x:1320,y:939
},{
x:1322,y:964
},{
x:1235,y:963
},{
x:1052,y:774
},{
x:1053,y:682
},{
x:1087,y:689
},{
x:1125,y:701
},{
x:1160,y:720
},{
x:1188,y:737
},{
x:1215,y:760
},{
x:1240,y:784
},{
x:1266,y:814
},{
x:1287,y:849
}]],environmentDetails:[[1,1570,105,-30,3],[1,1570,205,0,3],[1,1570,275,0,3],[1,1590,240,0,4],[1,1940,135,30,3],[1,1940,235,30,3],[2,753,250,90,3],[3,1650,1920,180,3],[3,350,70,0,3],[4,1273,
1730,270,3],[7,1760,150,0,5],[8,1800,1920,180,3],[8,1500,1920,180,3],[8,500,70,0,3],[8,200,70,0,3],[9,245,1850,180,4],[12,145,1720,0,3],[12,345,1720,0,3],[12,700,470,90,3],[13,1E3,1E3,230,12],[13,0,0,0,12],[13,2E3,0,0,12],[13,0,2E3,0,12],[13,2E3,2E3,0,12],[13,1800,2060,0,13],[13,1600,2080,0,12],[13,1400,2040,40,13],[13,1200,2030,120,12],[13,1E3,2050,320,13],[13,800,2040,220,12],[13,600,2080,120,13],[13,400,2060,180,12],[13,200,2060,50,13],[13,1800,-60,0,13],[13,1600,-70,0,12],[13,1400,-60,40,13],
[13,1200,-50,120,12],[13,1E3,-60,320,13],[13,800,-60,220,12],[13,600,-80,120,13],[13,400,-70,180,12],[13,200,-80,50,13],[14,-20,1800,150,13],[14,-30,1600,250,12],[14,2030,1800,150,13],[14,2040,1600,250,12],[14,-20,200,150,13],[14,-30,400,250,12],[14,2040,200,150,13],[14,2050,400,250,12]]
})
});
ig.baked=!0;

ig.module("game.entities.others.parent").requires("game.entities.others.marketjs-entity").defines(function(){
EntityParent=EntityMarketjsEntity.extend({
spriteSheet:null,angle:0,toAngle:0,vertices:[],childEntity:[],init:function(b,c,d){
this.parent(b,c,d);
this.size={
x:this.spriteSheet.width,y:this.spriteSheet.height
};
this.changeVerticesBasedCenter()
},addChildEntity:function(b){
b.pos.x-=this.spriteSheet.width/2;
b.pos.y-=this.spriteSheet.height/2;
this.childEntity.push(b)
},draw:function(){
ig.system.context.save();

ig.system.context.translate(this.pos.x-ig.game.screen.x,this.pos.y-ig.game.screen.y);
ig.system.context.rotate(this.angle.toRad());
ig.system.context.translate(-this.pos.x,-this.pos.y);
ig.system.context.drawImage(this.spriteSheet.data,this.pos.x-this.spriteSheet.width/2,this.pos.y-this.spriteSheet.height/2);
ig.system.context.restore();
this.drawStrokeBody()
},drawStrokeBody:function(){
if(!0==this.drawShape&&0<this.vertices.length){
ig.system.context.save();
ig.system.context.translate(-ig.game.screen.x,
-ig.game.screen.y);
ig.system.context.beginPath();
ig.system.context.strokeStyle="rgba(0,255,0,1)";
ig.system.context.moveTo(this.pos.x+this.vertices[0].x,this.pos.y+this.vertices[0].y);
for(var b=1;
b<this.vertices.length;
b++)ig.system.context.lineTo(this.pos.x+this.vertices[b].x,this.pos.y+this.vertices[b].y);
ig.system.context.lineTo(this.pos.x+this.vertices[0].x,this.pos.y+this.vertices[0].y);
ig.system.context.stroke();
ig.system.context.restore()
}
},moveProperties:function(){
for(var b=0;
b<this.vertices.length;
b++)this.vertices[b]=
this.getPoint(0,0,this.vertices[b].x,this.vertices[b].y,-this.toAngle.toRad());
for(b=0;
b<this.childEntity.length;
b++){
this.childEntity[b].pos=this.getPoint(0,0,this.childEntity[b].pos.x,this.childEntity[b].pos.y,-this.toAngle.toRad());
this.childEntity[b].angle=this.angle;
for(var c=0;
c<this.childEntity[b].vertices.length;
c++)this.childEntity[b].vertices[c]=this.getPoint(0,0,this.childEntity[b].vertices[c].x,this.childEntity[b].vertices[c].y,-this.toAngle.toRad())
}
},getPoint:function(b,c,d,e,j){
cos=
Math.cos(j);
sin=Math.sin(j);
nx=cos*(d-b)+sin*(e-c)+b;
ny=cos*(e-c)-sin*(d-b)+c;
return{
x:nx,y:ny
}
},changeVerticesBasedCenter:function(){
for(var b=0;
b<this.vertices.length;
b++)this.vertices[b].x-=this.spriteSheet.width/2,this.vertices[b].y-=this.spriteSheet.height/2
}
})
});
ig.baked=!0;

ig.module("game.entities.others.child").requires("game.entities.others.marketjs-entity").defines(function(){
EntityChild=EntityMarketjsEntity.extend({
angle:0,toAngle:0,alpha:10,maxAlpha:10,init:function(b,c,d){
this.parent(b,c,d);
this.parentEntity.addChildEntity(this)
},draw:function(){
ig.system.context.save();
ig.system.context.translate(this.parentEntity.pos.x+this.pos.x-ig.game.screen.x,this.parentEntity.pos.y+this.pos.y-ig.game.screen.y);
ig.system.context.rotate(this.angle.toRad());
ig.system.context.translate(-(this.parentEntity.pos.x+
this.pos.x),-(this.parentEntity.pos.y+this.pos.y));
ig.system.context.globalAlpha=this.alpha/this.maxAlpha;
ig.system.context.drawImage(this.spriteSheet.data,this.parentEntity.pos.x+this.pos.x-this.spriteSheet.width/2,this.parentEntity.pos.y+this.pos.y-this.spriteSheet.height/2);
ig.system.context.restore();
this.drawStrokeBody()
},drawStrokeBody:function(){
if(!0==this.drawShape&&0<this.vertices.length){
ig.system.context.save();
ig.system.context.translate(-ig.game.screen.x,-ig.game.screen.y);
ig.system.context.beginPath();

ig.system.context.strokeStyle="rgba(0,255,0,1)";
ig.system.context.moveTo(this.parentEntity.pos.x+this.pos.x+this.vertices[0].x,this.parentEntity.pos.y+this.pos.y+this.vertices[0].y);
for(var b=1;
b<this.vertices.length;
b++)ig.system.context.lineTo(this.parentEntity.pos.x+this.pos.x+this.vertices[b].x,this.parentEntity.pos.y+this.pos.y+this.vertices[b].y);
ig.system.context.lineTo(this.parentEntity.pos.x+this.pos.x+this.vertices[0].x,this.parentEntity.pos.y+this.pos.y+this.vertices[0].y);
ig.system.context.stroke();

ig.system.context.restore()
}
},getSAT:function(){
for(var b=[],c=0;
c<this.vertices.length;
c++)b[c]={
x:this.parentEntity.pos.x+this.pos.x+this.vertices[c].x,y:this.parentEntity.pos.y+this.pos.y+this.vertices[c].y
};
return new ig.SAT.Shape(b)
},getVertices:function(){
for(var b=[],c=0;
c<this.vertices.length;
c++)b[c]={
x:this.parentEntity.pos.x+this.pos.x+this.vertices[c].x,y:this.parentEntity.pos.y+this.pos.y+this.vertices[c].y
};
return b
}
})
});
ig.baked=!0;

ig.module("game.entities.cars.car-property").requires("game.entities.others.child").defines(function(){
EntityCarProperty=EntityChild.extend({
extendAngle:0,toExtendAngle:0,maxExtendAngle:20,alpha:10,maxAlpha:10,init:function(b,c,d){
this.parent(b,c,d);
this.vertices=[{
x:-this.spriteSheet.width/2,y:-this.spriteSheet.height/2
},{
x:this.spriteSheet.width/2,y:-this.spriteSheet.height/2
},{
x:this.spriteSheet.width/2,y:this.spriteSheet.height/2
},{
x:-this.spriteSheet.width/2,y:this.spriteSheet.height/2
}]
},update:function(){
this.parent();

this.turnRotation()
},collisionDetection:function(){
if("lightBack"!=this.type||"lightFront"!=this.type)if(!0==this.parentEntity.controlled||null==this.parentEntity.controlled){
for(var b=0;
b<ig.game.getEntitiesByType(EntityEnvironmentCheck).length;
b++){
var c=ig.game.getEntitiesByType(EntityEnvironmentCheck)[b];
if(ig.game.collision.polyPoly(this.getVertices(),c.getVertices())){
this.hitEffect(1);
return
}
}for(b=0;
b<ig.game.getEntitiesByType(EntityCar).length;
b++)if(c=ig.game.getEntitiesByType(EntityCar)[b],
c.index!=this.parentEntity.index&&ig.game.collision.polyPoly(this.getVertices(),c.getVertices())){
this.hitEffect(2);
return
}for(b=0;
b<ig.game.getEntitiesByType(EntityWheel).length;
b++)if(c=ig.game.getEntitiesByType(EntityWheel)[b],c.parentEntity.index!=this.parentEntity.index&&ig.game.collision.polyPoly(this.getVertices(),c.getVertices())){
this.hitEffect(2);
break
}
}
},satCollisionDetection:function(){
if("lightBack"!=this.type||"lightFront"!=this.type)if(!0==this.parentEntity.controlled||null==this.parentEntity.controlled){
for(var b=
0;
b<ig.game.getEntitiesByType(EntityEnvironmentCheck).length;
b++){
var c=ig.game.getEntitiesByType(EntityEnvironmentCheck)[b];
if(ig.game.sat.mtvForShapeIntersect(this.getSAT(),c.getSAT())){
this.hitEffect();
return
}
}for(b=0;
b<ig.game.getEntitiesByType(EntityCar).length;
b++){
for(var d=ig.game.getEntitiesByType(EntityCar)[b],c=!1,e=0;
e<d.vertices.length;
e++)if(d.pos.x+d.vertices[e].x>ig.game.screen.x&&d.pos.x+d.vertices[e].x<ig.game.screen.x+ig.system.width&&d.pos.y+d.vertices[e].y>ig.game.screen.y&&d.pos.y+
d.vertices[e].y<ig.game.screen.y+ig.system.height){
c=!0;
break
}if(c&&d.index!=this.parentEntity.index&&ig.game.sat.mtvForShapeIntersect(this.getSAT(),d.getSAT())){
this.hitEffect();
return
}
}for(b=0;
b<ig.game.getEntitiesByType(EntityWheel).length;
b++){
d=ig.game.getEntitiesByType(EntityWheel)[b];
c=!1;
for(e=0;
e<d.vertices.length;
e++)if(d.parentEntity.pos.x+d.pos.x+d.vertices[e].x>ig.game.screen.x&&d.parentEntity.pos.x+d.pos.x+d.vertices[e].x<ig.game.screen.x+ig.system.width&&d.parentEntity.pos.y+d.pos.y+
d.vertices[e].y>ig.game.screen.y&&d.parentEntity.pos.y+d.pos.y+d.vertices[e].y<ig.game.screen.y+ig.system.height){
c=!0;
break
}if(c&&d.parentEntity.index!=this.parentEntity.index&&ig.game.sat.mtvForShapeIntersect(this.getSAT(),d.getSAT())){
this.hitEffect();
break
}
}
}
},hitEffect:function(b){
this.parentEntity.hitEffect(b);
if("wheelFront"==this.type){
this.toExtendAngle*=-1;
this.extendAngle+=this.toExtendAngle;
for(b=0;
b<this.vertices.length;
b++)this.vertices[b]=this.getPoint(0,0,this.vertices[b].x,this.vertices[b].y,
-this.toExtendAngle.toRad())
}
},getPoint:function(b,c,d,e,j){
cos=Math.cos(j);
sin=Math.sin(j);
nx=cos*(d-b)+sin*(e-c)+b;
ny=cos*(e-c)-sin*(d-b)+c;
return{
x:nx,y:ny
}
},draw:function(){
this.angle+=this.extendAngle;
this.parent()
},turnRotation:function(){
if(!0==this.parentEntity.controlled&&!1==ig.game.isPaused)if("wheelFront"==this.type){
this.toExtendAngle=this.parentEntity.controlRight&&this.parentEntity.controlLeft?0<this.extendAngle?-1:0>this.extendAngle?1:0:this.parentEntity.controlRight?this.extendAngle<
this.maxExtendAngle?1:0:this.parentEntity.controlLeft?this.extendAngle>-this.maxExtendAngle?-1:0:0<this.extendAngle?-1:0>this.extendAngle?1:0;
this.extendAngle+=this.toExtendAngle;
for(var b=0;
b<this.vertices.length;
b++)this.vertices[b]=this.getPoint(0,0,this.vertices[b].x,this.vertices[b].y,-this.toExtendAngle.toRad())
}else"lightBack"==this.type&&(this.parentEntity.controlDown?this.alpha<this.maxAlpha&&this.alpha++:0<this.alpha?this.alpha--:this.alpha=0);
else"wheelFront"==this.type?this.toExtendAngle=
0<this.extendAngle?-1:0>this.extendAngle?1:0:"lightBack"==this.type&&(0<this.alpha?this.alpha--:this.alpha=0)
}
})
});
ig.baked=!0;
ig.module("game.entities.cars.wheel").requires("game.entities.cars.car-property").defines(function(){
EntityWheel=EntityCarProperty.extend({
zIndex:10
})
});
ig.baked=!0;
ig.module("game.entities.cars.wheel-right").requires("game.entities.cars.wheel").defines(function(){
EntityWheelRight=EntityWheel.extend({
spriteSheet:new ig.Image("media/graphics/game/cars/wheel-right.png")
})
});

ig.baked=!0;
ig.module("game.entities.cars.wheel-left").requires("game.entities.cars.wheel").defines(function(){
EntityWheelLeft=EntityWheel.extend({
spriteSheet:new ig.Image("media/graphics/game/cars/wheel-left.png")
})
});
ig.baked=!0;
ig.module("game.entities.cars.light-back-right").requires("game.entities.cars.car-property").defines(function(){
EntityLightBackRight=EntityCarProperty.extend({
zIndex:9,spriteSheet:new ig.Image("media/graphics/game/cars/light-back-right.png"),alpha:0
})
});
ig.baked=!0;

ig.module("game.entities.cars.light-back-left").requires("game.entities.cars.car-property").defines(function(){
EntityLightBackLeft=EntityCarProperty.extend({
zIndex:9,spriteSheet:new ig.Image("media/graphics/game/cars/light-back-left.png"),alpha:0
})
});
ig.baked=!0;

ig.module("game.entities.cars.light-front-right").requires("game.entities.cars.car-property").defines(function(){
EntityLightFrontRight=EntityCarProperty.extend({
zIndex:9,spriteSheet:new ig.Image("media/graphics/game/cars/light-front-right.png"),alpha:0,easeIn:function(){
this.tween({
alpha:this.maxAlpha
},0.75,{
easing:ig.Tween.Easing.Linear.EaseNone,onComplete:function(){
this.tween({
alpha:0
},0.75,{
easing:ig.Tween.Easing.Linear.EaseNone,onComplete:function(){

}.bind(this)
}).start()
}.bind(this)
}).start()
}
})
});

ig.baked=!0;
ig.module("game.entities.cars.light-front-left").requires("game.entities.cars.car-property").defines(function(){
EntityLightFrontLeft=EntityCarProperty.extend({
zIndex:9,spriteSheet:new ig.Image("media/graphics/game/cars/light-front-left.png"),alpha:0,easeIn:function(){
this.tween({
alpha:this.maxAlpha
},0.75,{
easing:ig.Tween.Easing.Linear.EaseNone,onComplete:function(){
this.tween({
alpha:0
},0.75,{
easing:ig.Tween.Easing.Linear.EaseNone,onComplete:function(){

}.bind(this)
}).start()
}.bind(this)
}).start()
}
})
});

ig.baked=!0;

ig.module("game.entities.cars.car").requires("game.entities.others.parent","game.entities.cars.wheel-right","game.entities.cars.wheel-left","game.entities.cars.light-back-right","game.entities.cars.light-back-left","game.entities.cars.light-front-right","game.entities.cars.light-front-left").defines(function(){
EntityCar=EntityParent.extend({
zIndex:11,vartical:"center",horizontal:"center",controlled:null,hitEffectEnabled:!0,constrolUp:!1,constrolDown:!1,constrolRight:!1,constrolLeft:!1,lightPos:[],
lightFrontLeft:null,lightFrontRight:null,lightBackLeft:null,lightBackRight:null,wheelPos:[],wheelFrontLeft:null,wheelFrontRight:null,wheelBackRight:null,wheelBackLeft:null,index:null,init:function(b,c,d){
this.parent(b,c,d);
this.addCarProperties();
this.moveProperties()
},update:function(){
this.parent();
this.carMovement();
this.moveProperties();
this.collisionDetection()
},collisionDetection:function(){
if(!0==this.controlled){
for(var b=0;
b<ig.game.getEntitiesByType(EntityEnvironmentCheck).length;
b++){
var c=
ig.game.getEntitiesByType(EntityEnvironmentCheck)[b];
if(ig.game.collision.polyPoly(this.getVertices(),c.getVertices())){
this.hitEffect(1);
return
}
}for(b=0;
b<ig.game.getEntitiesByType(EntityCar).length;
b++)if(c=ig.game.getEntitiesByType(EntityCar)[b],c.index!=this.index&&ig.game.collision.polyPoly(this.getVertices(),c.getVertices())){
this.hitEffect(2);
return
}for(b=0;
b<ig.game.getEntitiesByType(EntityWheel).length;
b++)if(c=ig.game.getEntitiesByType(EntityWheel)[b],c.parentEntity.index!=this.index&&ig.game.collision.polyPoly(this.getVertices(),
c.getVertices())){
this.hitEffect(2);
break
}
}
},addCarProperties:function(){
this.lightFrontLeft=ig.game.spawnEntity(EntityLightFrontLeft,this.lightPos[0].x,this.lightPos[0].y,{
zIndex:2+0.1*this.index,parentEntity:this,type:"lightFront"
});
this.lightFrontRight=ig.game.spawnEntity(EntityLightFrontRight,this.lightPos[1].x,this.lightPos[1].y,{
zIndex:2+0.1*this.index,parentEntity:this,type:"lightFront"
});
this.lightBackLeft=ig.game.spawnEntity(EntityLightBackLeft,this.lightPos[2].x,this.lightPos[2].y,{
zIndex:2.5+
0.1*this.index,parentEntity:this,type:"lightBack"
});
this.lightBackRight=ig.game.spawnEntity(EntityLightBackRight,this.lightPos[3].x,this.lightPos[3].y,{
zIndex:2.5+0.1*this.index,parentEntity:this,type:"lightBack"
});
this.wheelFrontLeft=ig.game.spawnEntity(EntityWheelLeft,this.wheelPos[0].x,this.wheelPos[0].y,{
parentEntity:this,type:"wheelFront"
});
this.wheelFrontRight=ig.game.spawnEntity(EntityWheelRight,this.wheelPos[1].x,this.wheelPos[1].y,{
parentEntity:this,type:"wheelFront"
});
this.wheelBackRight=
ig.game.spawnEntity(EntityWheelRight,this.wheelPos[2].x,this.wheelPos[2].y,{
parentEntity:this,type:"wheelBack"
});
this.wheelBackLeft=ig.game.spawnEntity(EntityWheelLeft,this.wheelPos[3].x,this.wheelPos[3].y,{
parentEntity:this,type:"wheelBack"
})
},carMovement:function(){
if((!0==this.controlled||null==this.controlled)&&!1==ig.game.isPaused){
this.controlUp&&this.controlDown?0!=this.velocity&&(this.velocity=0<this.velocity?this.velocity-this.acceleration:this.velocity+this.acceleration):this.controlUp?
this.velocity>-this.maxVelocity&&(this.velocity-=this.acceleration):this.controlDown?this.velocity<this.maxVelocity&&(this.velocity+=this.acceleration):0!=this.velocity&&(this.velocity=0<this.velocity?this.velocity-this.acceleration:this.velocity+this.acceleration);
if(this.controlRight&&this.controlLeft)this.toAngle=0;
else if(this.controlRight&&(!this.controlUp||!this.controlDown)&&(this.controlUp||this.controlDown))this.controlUp?this.toAngle=this.wheelFrontRight.extendAngle/this.wheelFrontRight.maxExtendAngle:
this.controlDown&&(this.toAngle=-this.wheelFrontRight.extendAngle/this.wheelFrontRight.maxExtendAngle);
else if(this.controlLeft&&(!this.controlUp||!this.controlDown)&&(this.controlUp||this.controlDown))this.controlUp?this.toAngle=this.wheelFrontRight.extendAngle/this.wheelFrontRight.maxExtendAngle:this.controlDown&&(this.toAngle=-this.wheelFrontRight.extendAngle/this.wheelFrontRight.maxExtendAngle);
else if(!this.controlUp&&!this.controlDown&&0!=this.velocity)this.controlRight?this.toAngle=0<this.velocity?
-this.wheelFrontRight.extendAngle/this.wheelFrontRight.maxExtendAngle:this.wheelFrontRight.extendAngle/this.wheelFrontRight.maxExtendAngle:this.controlLeft&&(this.toAngle=0<this.velocity?-this.wheelFrontRight.extendAngle/this.wheelFrontRight.maxExtendAngle:this.wheelFrontRight.extendAngle/this.wheelFrontRight.maxExtendAngle);
else if(0!=this.wheelFrontRight.extendAngle||0!=this.wheelFrontRight.extendAngle){
if(0==this.wheelFrontRight.extendAngle&&0==this.wheelFrontRight.extendAngle||0==this.velocity)this.toAngle=
0
}else this.toAngle=0;
this.angle+=this.toAngle;
var b=this.velocity/10*Math.sin(-this.angle.toRad()),c=this.velocity/10*Math.cos(-this.angle.toRad());
this.pos.x+=b;
this.pos.y+=c;
null==this.controlled&&(this.controlled=!1)
}
},satCollisionDetection:function(){
if(!0==this.controlled||null==this.controlled){
for(var b=0;
b<ig.game.getEntitiesByType(EntityEnvironmentCheck).length;
b++){
var c=ig.game.getEntitiesByType(EntityEnvironmentCheck)[b];
if(ig.game.sat.mtvForShapeIntersect(this.getSAT(),c.getSAT())){
this.hitEffect();

return
}
}for(b=0;
b<ig.game.getEntitiesByType(EntityCar).length;
b++){
for(var d=ig.game.getEntitiesByType(EntityCar)[b],c=!1,e=0;
e<d.vertices.length;
e++)if(d.pos.x+d.vertices[e].x>ig.game.screen.x&&d.pos.x+d.vertices[e].x<ig.game.screen.x+ig.system.width&&d.pos.y+d.vertices[e].y>ig.game.screen.y&&d.pos.y+d.vertices[e].y<ig.game.screen.y+ig.system.height){
c=!0;
break
}if(c&&d.index!=this.index&&ig.game.sat.mtvForShapeIntersect(this.getSAT(),d.getSAT())){
this.hitEffect();
return
}
}for(b=0;
b<ig.game.getEntitiesByType(EntityWheel).length;
b++){
d=
ig.game.getEntitiesByType(EntityWheel)[b];
c=!1;
for(e=0;
e<d.vertices.length;
e++)if(d.parentEntity.pos.x+d.pos.x+d.vertices[e].x>ig.game.screen.x&&d.parentEntity.pos.x+d.pos.x+d.vertices[e].x<ig.game.screen.x+ig.system.width&&d.parentEntity.pos.y+d.pos.y+d.vertices[e].y>ig.game.screen.y&&d.parentEntity.pos.y+d.pos.y+d.vertices[e].y<ig.game.screen.y+ig.system.height){
c=!0;
break
}if(c&&d.parentEntity.index!=this.index&&ig.game.sat.mtvForShapeIntersect(this.getSAT(),d.getSAT())){
this.hitEffect();
break
}
}
}
},
hitEffect:function(b){
this.pos.x=this.last.x;
this.pos.y=this.last.y;
this.angle-=this.toAngle;
this.toAngle*=-1;
this.velocity=0;
this.moveProperties();
!0==this.hitEffectEnabled&&(this.controller.gamePoint--,this.controller.uiStars.stars[this.controller.gamePoint].easeOut(),0<this.controller.gamePoint&&(1==b?ig.soundHandler.sfxPlayer.play(ig.soundHandler.sfxPlayer.soundList.crash):ig.soundHandler.sfxPlayer.play(ig.soundHandler.sfxPlayer.soundList.honk)),ig.game.spawnEntity(EntityHitEffect,this.pos.x,
this.pos.y,{
car:this
}),this.hitEffectEnabled=!1,this.tween({

},1,{
onComplete:function(){
this.hitEffectEnabled=!0
}.bind(this)
}).start())
},turnOnEngine:function(){
ig.soundHandler.sfxPlayer.play(ig.soundHandler.sfxPlayer.soundList.carStart);
this.lightFrontLeft.easeIn();
this.lightFrontRight.easeIn()
}
})
});
ig.baked=!0;

ig.module("game.entities.cars.ambulance").requires("game.entities.cars.car").defines(function(){
EntityAmbulance=EntityCar.extend({
vertices:[{
x:23,y:38
},{
x:32,y:11
},{
x:83,y:12
},{
x:90,y:38
},{
x:106,y:46
},{
x:106,y:82
},{
x:108,y:147
},{
x:82,y:170
},{
x:33,y:171
},{
x:8,y:146
},{
x:10,y:82
},{
x:8,y:47
}],spriteSheet:new ig.Image("media/graphics/game/cars/ambulance.png"),velocity:0,maxVelocity:30,acceleration:1,toAngle:0,lightPos:[{
x:35,y:-20
},{
x:81,y:-20
},{
x:28,y:181
},{
x:88,y:181
}],wheelPos:[{
x:18,y:60
},{
x:97,y:60
},
{
x:97,y:130
},{
x:18,y:130
}],parkingAreaScale:0.77
})
});
ig.baked=!0;

ig.module("game.entities.cars.bus").requires("game.entities.cars.car").defines(function(){
EntityBus=EntityCar.extend({
vertices:[{
x:22,y:12
},{
x:90,y:12
},{
x:100,y:30
},{
x:109,y:35
},{
x:109,y:59
},{
x:106,y:66
},{
x:100,y:147
},{
x:107,y:147
},{
x:105,y:172
},{
x:98,y:172
},{
x:91,y:186
},{
x:80,y:195
},{
x:35,y:194
},{
x:16,y:171
},{
x:8,y:171
},{
x:8,y:146
},{
x:15,y:146
},{
x:9,y:67
},{
x:7,y:56
},{
x:6,y:36
},{
x:14,y:31
}],spriteSheet:new ig.Image("media/graphics/game/cars/bus.png"),velocity:0,maxVelocity:30,acceleration:1,lightPos:[{
x:28,
y:-20
},{
x:88,y:-20
},{
x:31,y:206
},{
x:85,y:206
}],wheelPos:[{
x:17,y:45
},{
x:98,y:45
},{
x:98,y:160
},{
x:17,y:160
}],parkingAreaScale:0.88
})
});
ig.baked=!0;

ig.module("game.entities.cars.car1-blue").requires("game.entities.cars.car").defines(function(){
EntityCar1Blue=EntityCar.extend({
vertices:[{
x:32,y:10
},{
x:64,y:9
},{
x:78,y:16
},{
x:84,y:31
},{
x:93,y:31
},{
x:92,y:52
},{
x:90,y:127
},{
x:69,y:145
},{
x:29,y:144
},{
x:8,y:126
},{
x:6,y:52
},{
x:6,y:31
},{
x:14,y:30
},{
x:18,y:19
}],spriteSheet:new ig.Image("media/graphics/game/cars/car1-blue.png"),velocity:0,maxVelocity:35,acceleration:1,lightPos:[{
x:28,y:-20
},{
x:69,y:-20
},{
x:25,y:155
},{
x:72,y:155
}],wheelPos:[{
x:15,y:45
},
{
x:83,y:45
},{
x:83,y:110
},{
x:15,y:110
}],parkingAreaScale:0.67
})
});
ig.baked=!0;

ig.module("game.entities.cars.car1-green").requires("game.entities.cars.car").defines(function(){
EntityCar1Green=EntityCar.extend({
vertices:[{
x:32,y:10
},{
x:64,y:9
},{
x:78,y:16
},{
x:84,y:31
},{
x:93,y:31
},{
x:92,y:52
},{
x:90,y:127
},{
x:69,y:145
},{
x:29,y:144
},{
x:8,y:126
},{
x:6,y:52
},{
x:6,y:31
},{
x:14,y:30
},{
x:18,y:19
}],spriteSheet:new ig.Image("media/graphics/game/cars/car1-green.png"),velocity:0,maxVelocity:35,acceleration:1,lightPos:[{
x:28,y:-20
},{
x:69,y:-20
},{
x:25,y:155
},{
x:72,y:155
}],wheelPos:[{
x:15,y:45
},
{
x:83,y:45
},{
x:83,y:110
},{
x:15,y:110
}],parkingAreaScale:0.67
})
});
ig.baked=!0;

ig.module("game.entities.cars.car1-purple").requires("game.entities.cars.car").defines(function(){
EntityCar1Purple=EntityCar.extend({
vertices:[{
x:32,y:10
},{
x:64,y:9
},{
x:78,y:16
},{
x:84,y:31
},{
x:93,y:31
},{
x:92,y:52
},{
x:90,y:127
},{
x:69,y:145
},{
x:29,y:144
},{
x:8,y:126
},{
x:6,y:52
},{
x:6,y:31
},{
x:14,y:30
},{
x:18,y:19
}],spriteSheet:new ig.Image("media/graphics/game/cars/car1-purple.png"),velocity:0,maxVelocity:35,acceleration:1,lightPos:[{
x:28,y:-20
},{
x:69,y:-20
},{
x:25,y:155
},{
x:72,y:155
}],wheelPos:[{
x:15,
y:45
},{
x:83,y:45
},{
x:83,y:110
},{
x:15,y:110
}],parkingAreaScale:0.67
})
});
ig.baked=!0;

ig.module("game.entities.cars.car1-red").requires("game.entities.cars.car").defines(function(){
EntityCar1Red=EntityCar.extend({
vertices:[{
x:32,y:10
},{
x:64,y:9
},{
x:78,y:16
},{
x:84,y:31
},{
x:93,y:31
},{
x:92,y:52
},{
x:90,y:127
},{
x:69,y:145
},{
x:29,y:144
},{
x:8,y:126
},{
x:6,y:52
},{
x:6,y:31
},{
x:14,y:30
},{
x:18,y:19
}],spriteSheet:new ig.Image("media/graphics/game/cars/car1-red.png"),velocity:0,maxVelocity:35,acceleration:1,lightPos:[{
x:28,y:-20
},{
x:69,y:-20
},{
x:25,y:155
},{
x:72,y:155
}],wheelPos:[{
x:15,y:45
},{
x:83,
y:45
},{
x:83,y:110
},{
x:15,y:110
}],parkingAreaScale:0.67
})
});
ig.baked=!0;

ig.module("game.entities.cars.car2-blue").requires("game.entities.cars.car").defines(function(){
EntityCar2Blue=EntityCar.extend({
vertices:[{
x:29,y:1
},{
x:60,y:1
},{
x:75,y:8
},{
x:79,y:19
},{
x:91,y:22
},{
x:91,y:46
},{
x:82,y:52
},{
x:82,y:81
},{
x:90,y:87
},{
x:89,y:111
},{
x:78,y:111
},{
x:72,y:131
},{
x:17,y:129
},{
x:9,y:112
},{
x:-1,y:110
},{
x:-2,y:85
},{
x:6,y:81
},{
x:6,y:50
},{
x:-4,y:43
},{
x:-3,y:21
},{
x:10,y:18
},{
x:13,y:8
}],spriteSheet:new ig.Image("media/graphics/game/cars/car2-blue.png"),velocity:0,maxVelocity:40,acceleration:2,
lightPos:[{
x:18,y:-25
},{
x:70,y:-25
},{
x:18,y:142
},{
x:70,y:142
}],wheelPos:[{
x:7,y:33
},{
x:81,y:33
},{
x:81,y:97
},{
x:7,y:97
}],parkingAreaScale:0.66
})
});
ig.baked=!0;

ig.module("game.entities.cars.car2-green").requires("game.entities.cars.car").defines(function(){
EntityCar2Green=EntityCar.extend({
vertices:[{
x:29,y:1
},{
x:60,y:1
},{
x:75,y:8
},{
x:79,y:19
},{
x:91,y:22
},{
x:91,y:46
},{
x:82,y:52
},{
x:82,y:81
},{
x:90,y:87
},{
x:89,y:111
},{
x:78,y:111
},{
x:72,y:131
},{
x:17,y:129
},{
x:9,y:112
},{
x:-1,y:110
},{
x:-2,y:85
},{
x:6,y:81
},{
x:6,y:50
},{
x:-4,y:43
},{
x:-3,y:21
},{
x:10,y:18
},{
x:13,y:8
}],spriteSheet:new ig.Image("media/graphics/game/cars/car2-green.png"),velocity:0,maxVelocity:40,acceleration:2,
toAngle:0.5,lightPos:[{
x:18,y:-25
},{
x:70,y:-25
},{
x:18,y:142
},{
x:70,y:142
}],wheelPos:[{
x:7,y:33
},{
x:81,y:33
},{
x:81,y:97
},{
x:7,y:97
}],parkingAreaScale:0.66
})
});
ig.baked=!0;

ig.module("game.entities.cars.car2-red").requires("game.entities.cars.car").defines(function(){
EntityCar2Red=EntityCar.extend({
vertices:[{
x:29,y:1
},{
x:60,y:1
},{
x:75,y:8
},{
x:79,y:19
},{
x:91,y:22
},{
x:91,y:46
},{
x:82,y:52
},{
x:82,y:81
},{
x:90,y:87
},{
x:89,y:111
},{
x:78,y:111
},{
x:72,y:131
},{
x:17,y:129
},{
x:9,y:112
},{
x:-1,y:110
},{
x:-2,y:85
},{
x:6,y:81
},{
x:6,y:50
},{
x:-4,y:43
},{
x:-3,y:21
},{
x:10,y:18
},{
x:13,y:8
}],spriteSheet:new ig.Image("media/graphics/game/cars/car2-red.png"),velocity:0,maxVelocity:40,acceleration:2,
lightPos:[{
x:18,y:-25
},{
x:70,y:-25
},{
x:18,y:142
},{
x:70,y:142
}],wheelPos:[{
x:7,y:33
},{
x:81,y:33
},{
x:81,y:97
},{
x:7,y:97
}],parkingAreaScale:0.65
})
});
ig.baked=!0;

ig.module("game.entities.cars.car3").requires("game.entities.cars.car").defines(function(){
EntityCar3=EntityCar.extend({
vertices:[{
x:37,y:10
},{
x:67,y:9
},{
x:87,y:27
},{
x:101,y:28
},{
x:101,y:55
},{
x:91,y:57
},{
x:90,y:99
},{
x:101,y:99
},{
x:101,y:125
},{
x:93,y:125
},{
x:77,y:138
},{
x:26,y:139
},{
x:11,y:124
},{
x:3,y:124
},{
x:3,y:99
},{
x:12,y:99
},{
x:12,y:58
},{
x:2,y:55
},{
x:2,y:30
},{
x:13,y:29
}],spriteSheet:new ig.Image("media/graphics/game/cars/car3.png"),velocity:0,maxVelocity:50,acceleration:2,lightPos:[{
x:27,y:-23
},
{
x:77,y:-23
},{
x:22,y:155
},{
x:82,y:155
}],wheelPos:[{
x:12,y:41
},{
x:91,y:41
},{
x:92,y:112
},{
x:12,y:112
}],parkingAreaScale:0.67
})
});
ig.baked=!0;

ig.module("game.entities.cars.car4").requires("game.entities.cars.car").defines(function(){
EntityCar4=EntityCar.extend({
vertices:[{
x:19,y:11
},{
x:75,y:8
},{
x:90,y:33
},{
x:94,y:90
},{
x:89,y:124
},{
x:76,y:146
},{
x:63,y:152
},{
x:41,y:153
},{
x:25,y:146
},{
x:13,y:124
},{
x:8,y:85
},{
x:10,y:30
}],spriteSheet:new ig.Image("media/graphics/game/cars/car4.png"),velocity:0,maxVelocity:0,acceleration:0,lightPos:[{
x:26,y:-20
},{
x:76,y:-20
},{
x:26,y:167
},{
x:76,y:167
}],wheelPos:[{
x:12,y:45
},{
x:89,y:45
},{
x:89,y:110
},{
x:12,y:110
}],
parkingAreaScale:0.72
})
});
ig.baked=!0;

ig.module("game.entities.cars.police").requires("game.entities.cars.car").defines(function(){
EntityPolice=EntityCar.extend({
vertices:[{
x:39,y:8
},{
x:64,y:8
},{
x:79,y:16
},{
x:86,y:36
},{
x:97,y:36
},{
x:97,y:60
},{
x:91,y:60
},{
x:90,y:101
},{
x:97,y:101
},{
x:97,y:126
},{
x:90,y:129
},{
x:73,y:152
},{
x:28,y:151
},{
x:12,y:128
},{
x:4,y:125
},{
x:4,y:101
},{
x:10,y:100
},{
x:11,y:59
},{
x:4,y:59
},{
x:4,y:36
},{
x:15,y:35
},{
x:22,y:17
}],spriteSheet:new ig.Image("media/graphics/game/cars/police.png"),velocity:0,maxVelocity:40,acceleration:2,
lightPos:[{
x:25,y:-20
},{
x:75,y:-20
},{
x:23,y:165
},{
x:77,y:165
}],wheelPos:[{
x:14,y:48
},{
x:87,y:48
},{
x:87,y:112
},{
x:14,y:112
}],parkingAreaScale:0.7
})
});
ig.baked=!0;

ig.module("game.entities.cars.taxi-green").requires("game.entities.cars.car").defines(function(){
EntityTaxiGreen=EntityCar.extend({
vertices:[{
x:24,y:12
},{
x:71,y:11
},{
x:82,y:32
},{
x:90,y:32
},{
x:90,y:56
},{
x:84,y:57
},{
x:84,y:109
},{
x:90,y:110
},{
x:90,y:133
},{
x:80,y:133
},{
x:75,y:152
},{
x:67,y:158
},{
x:29,y:157
},{
x:19,y:152
},{
x:14,y:133
},{
x:4,y:132
},{
x:4,y:109
},{
x:10,y:109
},{
x:11,y:57
},{
x:4,y:57
},{
x:4,y:32
},{
x:13,y:32
}],spriteSheet:new ig.Image("media/graphics/game/cars/taxi-green.png"),velocity:0,maxVelocity:35,
acceleration:1,lightPos:[{
x:25,y:-20
},{
x:70,y:-20
},{
x:25,y:168
},{
x:70,y:168
}],wheelPos:[{
x:14,y:45
},{
x:81,y:45
},{
x:81,y:120
},{
x:14,y:120
}],parkingAreaScale:0.72
})
});
ig.baked=!0;

ig.module("game.entities.cars.taxi-yellow").requires("game.entities.cars.car").defines(function(){
EntityTaxiYellow=EntityCar.extend({
vertices:[{
x:24,y:12
},{
x:71,y:11
},{
x:82,y:32
},{
x:90,y:32
},{
x:90,y:56
},{
x:84,y:57
},{
x:84,y:109
},{
x:90,y:110
},{
x:90,y:133
},{
x:80,y:133
},{
x:75,y:152
},{
x:67,y:158
},{
x:29,y:157
},{
x:19,y:152
},{
x:14,y:133
},{
x:4,y:132
},{
x:4,y:109
},{
x:10,y:109
},{
x:11,y:57
},{
x:4,y:57
},{
x:4,y:32
},{
x:13,y:32
}],spriteSheet:new ig.Image("media/graphics/game/cars/taxi-yellow.png"),velocity:0,maxVelocity:35,
acceleration:1,lightPos:[{
x:25,y:-20
},{
x:70,y:-20
},{
x:25,y:168
},{
x:70,y:168
}],wheelPos:[{
x:14,y:45
},{
x:81,y:45
},{
x:81,y:120
},{
x:14,y:120
}],parkingAreaScale:0.72
})
});
ig.baked=!0;

ig.module("game.entities.environments.environment").requires("game.entities.others.marketjs-entity").defines(function(){
EntityEnvironment=EntityMarketjsEntity.extend({
vertical:"center",horizontal:"center",toAngle:0,angle:0,controllingCar:null,init:function(b,c,d){
this.parent(b,c,d);
this.setPosition();
this.toAngle=this.angle;
this.rotateVertices()
},draw:function(){
null!=this.idleSheetInfo&&(ig.system.context.save(),ig.system.context.translate(this.oriPos.x-ig.game.screen.x,this.oriPos.y-ig.game.screen.y),
ig.system.context.rotate(this.angle.toRad()),ig.system.context.translate(-this.oriPos.x,-this.oriPos.y),ig.system.context.drawImage(this.idleSheetInfo.sheetImage.data,this.oriPos.x-this.idleSheetInfo.sheetImage.width*this.bodyScale/2,this.oriPos.y-this.idleSheetInfo.sheetImage.height*this.bodyScale/2,this.idleSheetInfo.sheetImage.width*this.bodyScale,this.idleSheetInfo.sheetImage.height*this.bodyScale),ig.system.context.restore());
this.parent()
}
})
});
ig.baked=!0;

ig.module("game.entities.environments.environment-check").requires("game.entities.environments.environment").defines(function(){
EntityEnvironmentCheck=EntityEnvironment.extend({
update:function(){
this.parent()
}
})
});
ig.baked=!0;
ig.module("game.entities.environments.boundary-map").requires("game.entities.environments.environment-check").defines(function(){
EntityBoundaryMap=EntityEnvironmentCheck.extend({
size:{
x:0,y:0
},zIndex:3
})
});
ig.baked=!0;

ig.module("game.entities.environments.box").requires("game.entities.environments.environment").defines(function(){
EntityBox=EntityEnvironment.extend({
idleSheetInfo:{
sheetImage:new ig.Image("media/graphics/game/environments/box.png"),sheetX:1,sheetY:1
},vertices:[{
x:6,y:6
},{
x:64,y:6
},{
x:64,y:64
},{
x:6,y:64
}]
})
});
ig.baked=!0;

ig.module("game.entities.environments.cafe").requires("game.entities.environments.environment").defines(function(){
EntityCafe=EntityEnvironment.extend({
idleSheetInfo:{
sheetImage:new ig.Image("media/graphics/game/environments/cafe.png"),sheetX:1,sheetY:1
},vertices:[{
x:53,y:30
},{
x:369,y:30
},{
x:369,y:263
},{
x:53,y:263
}]
})
});
ig.baked=!0;

ig.module("game.entities.environments.chair").requires("game.entities.environments.environment").defines(function(){
EntityChair=EntityEnvironment.extend({
idleSheetInfo:{
sheetImage:new ig.Image("media/graphics/game/environments/chair.png"),sheetX:1,sheetY:1
},vertices:[{
x:10,y:80
},{
x:6,y:73
},{
x:6,y:12
},{
x:10,y:2
},{
x:106,y:2
},{
x:110,y:12
},{
x:110,y:73
},{
x:106,y:80
}]
})
});
ig.baked=!0;

ig.module("game.entities.environments.cinema").requires("game.entities.environments.environment").defines(function(){
EntityCinema=EntityEnvironment.extend({
idleSheetInfo:{
sheetImage:new ig.Image("media/graphics/game/environments/cinema.png"),sheetX:1,sheetY:1
},vertices:[{
x:64,y:30
},{
x:360,y:30
},{
x:360,y:250
},{
x:64,y:250
}]
})
});
ig.baked=!0;

ig.module("game.entities.environments.hole").requires("game.entities.environments.environment").defines(function(){
EntityHole=EntityEnvironment.extend({
idleSheetInfo:{
sheetImage:new ig.Image("media/graphics/game/environments/hole.png"),sheetX:1,sheetY:1
},vertices:[{
x:6,y:39
},{
x:38,y:14
},{
x:57,y:4
},{
x:87,y:28
},{
x:99,y:46
},{
x:105,y:77
},{
x:83,y:101
},{
x:60,y:106
},{
x:27,y:99
},{
x:7,y:76
}]
})
});
ig.baked=!0;

ig.module("game.entities.environments.hotel").requires("game.entities.environments.environment").defines(function(){
EntityHotel=EntityEnvironment.extend({
idleSheetInfo:{
sheetImage:new ig.Image("media/graphics/game/environments/hotel.png"),sheetX:1,sheetY:1
},vertices:[{
x:56,y:22
},{
x:379,y:23
},{
x:377,y:221
},{
x:367,y:258
},{
x:69,y:257
},{
x:55,y:216
}]
})
});
ig.baked=!0;

ig.module("game.entities.environments.mall").requires("game.entities.environments.environment").defines(function(){
EntityMall=EntityEnvironment.extend({
idleSheetInfo:{
sheetImage:new ig.Image("media/graphics/game/environments/mall.png"),sheetX:1,sheetY:1
},vertices:[{
x:62,y:31
},{
x:363,y:31
},{
x:362,y:251
},{
x:62,y:249
}]
})
});
ig.baked=!0;

ig.module("game.entities.environments.plant").requires("game.entities.environments.environment").defines(function(){
EntityPlant=EntityEnvironment.extend({
idleSheetInfo:{
sheetImage:new ig.Image("media/graphics/game/environments/plant.png"),sheetX:1,sheetY:1
},vertices:[{
x:0,y:0
},{
x:68,y:0
},{
x:68,y:64
},{
x:0,y:64
}]
})
});
ig.baked=!0;

ig.module("game.entities.environments.restaurant").requires("game.entities.environments.environment").defines(function(){
EntityRestaurant=EntityEnvironment.extend({
idleSheetInfo:{
sheetImage:new ig.Image("media/graphics/game/environments/restaurant.png"),sheetX:1,sheetY:1
},vertices:[{
x:58,y:31
},{
x:360,y:33
},{
x:357,y:246
},{
x:59,y:245
}]
})
});
ig.baked=!0;

ig.module("game.entities.environments.roadblock1").requires("game.entities.environments.environment-check").defines(function(){
EntityRoadblock1=EntityEnvironmentCheck.extend({
idleSheetInfo:{
sheetImage:new ig.Image("media/graphics/game/environments/roadblock1.png"),sheetX:1,sheetY:1
},vertices:[{
x:7,y:3
},{
x:45,y:8
},{
x:41,y:44
},{
x:5,y:42
}]
})
});
ig.baked=!0;

ig.module("game.entities.environments.roadblock2").requires("game.entities.environments.environment-check").defines(function(){
EntityRoadblock2=EntityEnvironmentCheck.extend({
idleSheetInfo:{
sheetImage:new ig.Image("media/graphics/game/environments/roadblock2.png"),sheetX:1,sheetY:1
},vertices:[{
x:5,y:13
},{
x:19,y:4
},{
x:94,y:4
},{
x:104,y:13
},{
x:105,y:55
},{
x:96,y:65
},{
x:18,y:65
},{
x:5,y:56
}]
})
});
ig.baked=!0;

ig.module("game.entities.environments.table").requires("game.entities.environments.environment").defines(function(){
EntityTable=EntityEnvironment.extend({
idleSheetInfo:{
sheetImage:new ig.Image("media/graphics/game/environments/table.png"),sheetX:1,sheetY:1
}
})
});
ig.baked=!0;

ig.module("game.entities.environments.tree1").requires("game.entities.environments.environment").defines(function(){
EntityTree1=EntityEnvironment.extend({
idleSheetInfo:{
sheetImage:new ig.Image("media/graphics/game/environments/tree.png"),sheetX:1,sheetY:1
},vertices:[{
x:102,y:90
},{
x:194,y:83
},{
x:227,y:157
},{
x:203,y:214
},{
x:128,y:214
},{
x:87,y:176
}]
})
});
ig.baked=!0;

ig.module("game.entities.environments.tree2").requires("game.entities.environments.environment").defines(function(){
EntityTree2=EntityEnvironment.extend({
idleSheetInfo:{
sheetImage:new ig.Image("media/graphics/game/environments/tree.png"),sheetX:1,sheetY:1
},vertices:[{
x:102,y:90
},{
x:194,y:83
},{
x:227,y:157
},{
x:203,y:214
},{
x:128,y:214
},{
x:87,y:176
}],scaling:!0,bodyScale:0.75
})
});
ig.baked=!0;

ig.module("game.entities.environments.tree3").requires("game.entities.environments.environment").defines(function(){
EntityTree3=EntityEnvironment.extend({
idleSheetInfo:{
sheetImage:new ig.Image("media/graphics/game/environments/tree.png"),sheetX:1,sheetY:1
},vertices:[{
x:102,y:90
},{
x:194,y:83
},{
x:227,y:157
},{
x:203,y:214
},{
x:128,y:214
},{
x:87,y:176
}],scaling:!0,bodyScale:0.5
})
});
ig.baked=!0;

ig.module("game.entities.game.parking-area").requires("game.entities.others.marketjs-entity").defines(function(){
EntityParkingArea=EntityMarketjsEntity.extend({
idleSheetInfo:{
sheetImage:new ig.Image("media/graphics/game/game/parking-area.png"),sheetX:1,sheetY:1
},vertical:"center",horizontal:"center",zIndex:1.7,bodyScale:0.75,scaling:!0,init:function(b,c,d){
this.parent(b,c,d);
null!=this.idleSheetInfo&&(this.toAngle=this.angle,this.vertices=[{
x:0,y:0
},{
x:this.idleSheetInfo.sheetImage.width,y:0
},{
x:this.idleSheetInfo.sheetImage.width,
y:this.idleSheetInfo.sheetImage.height
},{
x:0,y:this.idleSheetInfo.sheetImage.height
}],this.setPosition(),this.rotateVertices())
},draw:function(){
null!=this.idleSheetInfo&&(ig.system.context.save(),ig.system.context.translate(this.oriPos.x-ig.game.screen.x,this.oriPos.y-ig.game.screen.y),ig.system.context.rotate(this.angle.toRad()),ig.system.context.translate(-this.oriPos.x,-this.oriPos.y),ig.system.context.drawImage(this.idleSheetInfo.sheetImage.data,this.oriPos.x-this.idleSheetInfo.sheetImage.width*
this.bodyScale/2,this.oriPos.y-this.idleSheetInfo.sheetImage.height*this.bodyScale/2,this.idleSheetInfo.sheetImage.width*this.bodyScale,this.idleSheetInfo.sheetImage.height*this.bodyScale),ig.system.context.restore());
this.parent()
},rotateVertices:function(){
for(var b=0;
b<this.vertices.length;
b++)this.vertices[b]=this.getPoint(this.size.x/2,this.size.y/2,this.vertices[b].x,this.vertices[b].y,-this.toAngle.toRad())
},getPoint:function(b,c,d,e,j){
cos=Math.cos(j);
sin=Math.sin(j);
nx=cos*(d-b)+sin*(e-c)+
b;
ny=cos*(e-c)-sin*(d-b)+c;
return{
x:nx,y:ny
}
}
})
});
ig.baked=!0;

ig.module("game.entities.game.arrow").requires("game.entities.others.marketjs-entity").defines(function(){
EntityArrow=EntityMarketjsEntity.extend({
idleSheetInfo:null,vertical:"center",horizontal:"center",zIndex:1.7,flipX:!1,init:function(b,c,d){
this.parent(b,c,d);
null!=this.idleSheetInfo&&(this.toAngle=this.angle,this.setPosition())
},draw:function(){
null!=this.idleSheetInfo&&(ig.system.context.save(),ig.system.context.translate(this.oriPos.x-ig.game.screen.x,this.oriPos.y-ig.game.screen.y),ig.system.context.rotate(this.angle.toRad()),
ig.system.context.translate(-this.oriPos.x,-this.oriPos.y),!0==this.flipX?(ig.system.context.scale(-1,1),ig.system.context.drawImage(this.idleSheetInfo.sheetImage.data,-1*this.oriPos.x-this.idleSheetInfo.sheetImage.width*this.bodyScale/2,this.oriPos.y-this.idleSheetInfo.sheetImage.height*this.bodyScale/2,this.idleSheetInfo.sheetImage.width*this.bodyScale,this.idleSheetInfo.sheetImage.height*this.bodyScale)):ig.system.context.drawImage(this.idleSheetInfo.sheetImage.data,this.oriPos.x-this.idleSheetInfo.sheetImage.width*
this.bodyScale/2,this.oriPos.y-this.idleSheetInfo.sheetImage.height*this.bodyScale/2,this.idleSheetInfo.sheetImage.width*this.bodyScale,this.idleSheetInfo.sheetImage.height*this.bodyScale),ig.system.context.restore());
this.parent()
}
})
});
ig.baked=!0;
ig.module("game.entities.game.arrow-straight").requires("game.entities.game.arrow").defines(function(){
EntityArrowStraight=EntityArrow.extend({
idleSheetInfo:{
sheetImage:new ig.Image("media/graphics/game/game/arrow-straight.png"),sheetX:1,sheetY:1
}
})
});

ig.baked=!0;
ig.module("game.entities.game.arrow-turn").requires("game.entities.game.arrow").defines(function(){
EntityArrowTurn=EntityArrow.extend({
idleSheetInfo:{
sheetImage:new ig.Image("media/graphics/game/game/arrow-turn.png"),sheetX:1,sheetY:1
}
})
});
ig.baked=!0;

ig.module("game.entities.game.hit-effect").requires("game.entities.others.marketjs-entity").defines(function(){
EntityHitEffect=EntityMarketjsEntity.extend({
zIndex:1.6,idleSheetInfo:{
sheetImage:new ig.Image("media/graphics/game/game/hit-effect.png"),sheetX:10,sheetY:1
},vertical:"center",horizontal:"center",init:function(b,c,d){
this.parent(b,c,d);
this.idle=new ig.Animation(this.idleSheet,0.05,[0,1,2,3,4,5,6,7,8,9],!0);
this.setPosition();
this.currentAnim=this.idle
},update:function(){
this.parent();
9==
this.currentAnim.frame&&this.kill()
}
})
});
ig.baked=!0;

ig.module("game.entities.game.ui-stars").requires("game.entities.others.marketjs-entity").defines(function(){
EntityUiStars=EntityMarketjsEntity.extend({
zIndex:17,bodyScale:1,scaling:!0,sheetImage:new ig.Image("media/graphics/game/game/ui-game.png"),starZero:[],stars:[],init:function(b,c,d){
this.parent(b,c,d);
this.oriPos.x=this.pos.x;
this.oriPos.y=this.pos.y;
b=[0.21,0.5,0.79];
for(c=0;
3>c;
c++)this.starZero[c]=ig.game.spawnEntity(EntityUiStarZero,this.oriPos.x-this.sheetImage.width/2+this.sheetImage.width*
b[c],this.oriPos.y,{
controller:this.con
});
b=[0.21,0.21,0.5,0.5,0.79,0.79];
for(c=0;
6>c;
c++)this.stars[c]=0==c%2?ig.game.spawnEntity(EntityUiStarHalf,this.oriPos.x-this.sheetImage.width/2+this.sheetImage.width*b[c],this.oriPos.y,{
controller:this.con
}):ig.game.spawnEntity(EntityUiStarFull,this.oriPos.x-this.sheetImage.width/2+this.sheetImage.width*b[c],this.oriPos.y,{
controller:this.con
})
},update:function(){
this.parent();
this.pos.x=ig.game.screen.x+this.oriPos.x-this.sheetImage.width/2;
this.pos.y=ig.game.screen.y+
this.oriPos.y-this.sheetImage.height/2
},draw:function(){
this.parent();
ig.system.context.save();
ig.system.context.drawImage(this.sheetImage.data,this.oriPos.x-this.sheetImage.width*this.bodyScale/2,this.oriPos.y-this.sheetImage.height*this.bodyScale/2,this.sheetImage.width*this.bodyScale,this.sheetImage.height*this.bodyScale);
ig.system.context.restore()
},kill:function(){
this.parent();
for(var b=0;
3>b;
b++)this.starZero[b].kill();
for(b=0;
6>b;
b++)this.stars[b].kill()
}
});
EntityUiStar=EntityMarketjsEntity.extend({
bodyScale:1,
scaling:!0,alpha:1,init:function(b,c,d){
this.parent(b,c,d);
this.oriPos.x=this.pos.x;
this.oriPos.y=this.pos.y
},update:function(){
this.parent();
this.pos.x=ig.game.screen.x+this.oriPos.x-this.sheetImage.width/2;
this.pos.y=ig.game.screen.y+this.oriPos.y-this.sheetImage.height/2
},draw:function(){
this.parent();
ig.system.context.save();
ig.system.context.globalAlpha=this.alpha;
ig.system.context.drawImage(this.sheetImage.data,this.oriPos.x-this.sheetImage.width*this.bodyScale/2,this.oriPos.y-this.sheetImage.height*
this.bodyScale/2,this.sheetImage.width*this.bodyScale,this.sheetImage.height*this.bodyScale);
ig.system.context.restore()
},easeOut:function(){
this.tween({
alpha:0
},1,{
easing:ig.Tween.Easing.Linear.EaseNone,onComplete:function(){
this.kill()
}.bind(this)
}).start()
}
});
EntityUiStarZero=EntityUiStar.extend({
zIndex:18,sheetImage:new ig.Image("media/graphics/game/game/star-small-zero.png")
});
EntityUiStarHalf=EntityUiStar.extend({
zIndex:19,sheetImage:new ig.Image("media/graphics/game/game/star-small-half.png")
});

EntityUiStarFull=EntityUiStar.extend({
zIndex:20,sheetImage:new ig.Image("media/graphics/game/game/star-small-full.png")
})
});
ig.baked=!0;

ig.module("game.entities.game.ui-car-indicator").requires("game.entities.others.marketjs-entity").defines(function(){
EntityUiCarIndicator=EntityMarketjsEntity.extend({
zIndex:17,bodyScale:1,scaling:!0,sheetImage:new ig.Image("media/graphics/game/game/ui-game.png"),textSize:45,textColor:"#996633",init:function(b,c,d){
this.parent(b,c,d);
this.oriPos.x=this.pos.x;
this.oriPos.y=this.pos.y
},update:function(){
this.parent();
this.pos.x=ig.game.screen.x+this.oriPos.x-this.sheetImage.width/2;
this.pos.y=ig.game.screen.y+
this.oriPos.y-this.sheetImage.height/2
},draw:function(){
this.parent();
ig.system.context.save();
ig.system.context.drawImage(this.sheetImage.data,this.oriPos.x-this.sheetImage.width*this.bodyScale/2,this.oriPos.y-this.sheetImage.height*this.bodyScale/2,this.sheetImage.width*this.bodyScale,this.sheetImage.height*this.bodyScale);
ig.system.context.font=this.textSize*this.bodyScale+"px archangelsk";
ig.system.context.textAlign="center";
ig.system.context.textBaseline="middle";
ig.system.context.fillStyle=
this.textColor;
ig.system.context.fillText(this.controller.carIndex,this.oriPos.x-this.sheetImage.width/4,this.oriPos.y);
ig.system.context.fillText("/",this.oriPos.x,this.oriPos.y);
ig.system.context.fillText(this.controller.carIndexMax,this.oriPos.x+this.sheetImage.width/4,this.oriPos.y);
ig.system.context.restore()
}
})
});
ig.baked=!0;

ig.module("game.entities.game.pop-up-pause").requires("game.entities.others.marketjs-entity","game.entities.buttons.button").defines(function(){
EntityPopUpPause=EntityMarketjsEntity.extend({
zIndex:21,vertical:"center",horizontal:"center",idleSheetInfo:{
sheetImage:new ig.Image("media/graphics/game/others/bg-pop-up.png"),sheetX:1,sheetY:1
},bodyScale:0.4,scaling:!0,buttonSound:null,buttonClose:null,buttonHome:null,buttonRestart:null,init:function(b,c,d){
this.parent(b,c,d);
this.idle=new ig.Animation(this.idleSheet,
1,[0],!0);
this.setPosition();
this.currentAnim=this.idle;
this.buttonSound=ig.game.spawnEntity(EntityButtonSound,ig.game.screen.x+19.2*ig.system.width/20,ig.game.screen.y+1.4*ig.system.height/20,{
controller:this.controller,zIndex:22
});
this.buttonClose=ig.game.spawnEntity(EntityPauseButtonClose,0,0,{
popUp:this
});
this.buttonHome=ig.game.spawnEntity(EntityButtonHome,0,0,{
zIndex:22
});
this.buttonRestart=ig.game.spawnEntity(EntityButtonRestart,0,0,{
zIndex:22
});
this.pos.x-=ig.system.width;
this.easeFirst()
},
update:function(){
this.parent();
this.buttonClose.pos.x=this.pos.x+48.5*this.size.x/50-this.buttonClose.size.x/2;
this.buttonClose.pos.y=this.pos.y+2*this.size.y/50-this.buttonClose.size.y/2;
this.buttonHome.pos.x=this.pos.x+2*this.size.x/6-this.buttonHome.size.x/2;
this.buttonHome.pos.y=this.pos.y+2*this.size.y/3-this.buttonHome.size.y/2;
this.buttonRestart.pos.x=this.pos.x+4*this.size.x/6-this.buttonRestart.size.x/2;
this.buttonRestart.pos.y=this.pos.y+2*this.size.y/3-this.buttonRestart.size.y/2
},draw:function(){
ig.system.context.fillStyle=
"rgba(0,0,0,0.5)";
ig.system.context.fillRect(0,0,ig.system.width,ig.system.height);
this.parent();
ig.system.context.save();
ig.system.context.translate(-ig.game.screen.x,-ig.game.screen.y);
ig.system.context.font="40px archangelsk";
ig.system.context.textAlign="center";
ig.system.context.textBaseline="middle";
ig.system.context.fillStyle="#996633";
ig.system.context.fillText(_STRINGS.Game.Paused,this.pos.x+this.size.x/2,this.pos.y+this.size.y/4);
ig.system.context.restore()
},easeFirst:function(){
ig.game.tweening=
!0;
this.buttonSound.easeFirst();
this.tween({
pos:{
x:ig.game.screen.x+ig.system.width/2-this.size.x*this.bodyScale/2
}
},0.5,{
easing:ig.Tween.Easing.Back.EaseInOut,onComplete:function(){
ig.game.tweening=!1
}.bind(this)
}).start()
},easeOut:function(){
ig.game.tweening=!0;
this.buttonSound.easeOut();
this.tween({
pos:{
x:this.pos.x+ig.system.width
}
},0.5,{
easing:ig.Tween.Easing.Back.EaseIn,onComplete:function(){
ig.game.isPaused=!1;
this.kill();
ig.game.tweening=!1
}.bind(this)
}).start()
},kill:function(){
this.parent();

this.buttonSound.kill();
this.buttonClose.kill();
this.buttonHome.kill();
this.buttonRestart.kill()
}
});
EntityPauseButtonClose=EntityButton.extend({
zIndex:22,type:ig.Entity.TYPE.A,vertical:"center",horizontal:"center",idleSheetInfo:{
sheetImage:new ig.Image("media/graphics/game/buttons/button-close.png"),sheetX:1,sheetY:1
},bodyScale:1,init:function(b,c,d){
this.parent(b,c,d);
this.idle=new ig.Animation(this.idleSheet,1,[0],!0);
this.setPosition();
this.currentAnim=this.idle
},clicked:function(){
!1==ig.game.tweening&&
(ig.soundHandler.sfxPlayer.play(ig.soundHandler.sfxPlayer.soundList.button),this.scaling=!0,ig.game.tweening=!0,this.tween({
bodyScale:0.8
},0.1,{
easing:ig.Tween.Easing.Linear.EaseNone,onComplete:function(){
this.tween({
bodyScale:1
},0.1,{
easing:ig.Tween.Easing.Linear.EaseNone,onComplete:function(){
this.popUp.easeOut();
ig.game.tweening=!1
}.bind(this)
}).start()
}.bind(this)
}).start())
}
})
});
ig.baked=!0;

ig.module("game.entities.game.pop-up-result").requires("game.entities.others.marketjs-entity","game.entities.buttons.button").defines(function(){
EntityPopUpResult=EntityMarketjsEntity.extend({
zIndex:21,vertical:"center",horizontal:"center",idleSheetInfo:{
sheetImage:new ig.Image("media/graphics/game/others/bg-pop-up.png"),sheetX:1,sheetY:1
},titleBg:new ig.Image("media/graphics/game/others/title-bg.png"),bodyScale:0.7,scaling:!0,buttonSound:null,buttonHome:null,buttonRestart:null,buttonNextLevel:null,
starZero:[],star:[],text:null,tweenStarIndex:0,init:function(b,c,d){
this.parent(b,c,d);
0==ig.game.level&&null==ig.game.levels[0]&&(ig.game.levels[0]=1);
0<ig.game.level&&15>ig.game.level&&(0<this.numberOfStar&&null==ig.game.levels[ig.game.level+1])&&(ig.game.levels[ig.game.level+1]=0);
ig.game.levels[ig.game.level]<this.numberOfStar&&(ig.game.levels[ig.game.level]=this.numberOfStar);
ig.game.saveLevels();
this.idle=new ig.Animation(this.idleSheet,1,[0],!0);
this.setPosition();
this.currentAnim=this.idle;

this.buttonSound=ig.game.spawnEntity(EntityButtonSound,ig.game.screen.x+19.2*ig.system.width/20,ig.game.screen.y+1.4*ig.system.height/20,{
controller:this.controller,zIndex:22
});
15>ig.game.level&&(0<this.numberOfStar||0==this.numberOfStar&&null!=ig.game.levels[ig.game.level+1])?(this.buttonHome=ig.game.spawnEntity(EntityButtonHome,0,0,{
zIndex:22
}),this.buttonRestart=ig.game.spawnEntity(EntityButtonRestart,0,0,{
zIndex:22
}),this.buttonNextLevel=ig.game.spawnEntity(EntityButtonNextLevel,0,0,{
zIndex:22
})):
(this.buttonHome=ig.game.spawnEntity(EntityButtonHome,0,0,{
zIndex:22
}),this.buttonRestart=ig.game.spawnEntity(EntityButtonRestart,0,0,{
zIndex:22
}));
for(b=0;
3>b;
b++)this.starZero[b]=ig.game.spawnEntity(EntityResulStarZero,0,0,{
zIndex:22
});
if(0==this.numberOfStar)ig.soundHandler.sfxPlayer.play(ig.soundHandler.sfxPlayer.soundList.lose),this.text=_STRINGS.Game.GameOver;
else{
switch(this.numberOfStar){
case 1:this.star[0]=ig.game.spawnEntity(EntityResulStarHalf,0,0,{
zIndex:23,popUp:this
});
break;
case 2:this.star[0]=
ig.game.spawnEntity(EntityResulStarFull,0,0,{
zIndex:23,popUp:this
});
break;
case 3:this.star[0]=ig.game.spawnEntity(EntityResulStarFull,0,0,{
zIndex:23,popUp:this
});
this.star[1]=ig.game.spawnEntity(EntityResulStarHalf,0,0,{
zIndex:23,popUp:this
});
break;
case 4:this.star[0]=ig.game.spawnEntity(EntityResulStarFull,0,0,{
zIndex:23,popUp:this
});
this.star[1]=ig.game.spawnEntity(EntityResulStarFull,0,0,{
zIndex:23,popUp:this
});
break;
case 5:this.star[0]=ig.game.spawnEntity(EntityResulStarFull,0,0,{
zIndex:23,popUp:this
});

this.star[1]=ig.game.spawnEntity(EntityResulStarFull,0,0,{
zIndex:23,popUp:this
});
this.star[2]=ig.game.spawnEntity(EntityResulStarHalf,0,0,{
zIndex:23,popUp:this
});
break;
case 6:this.star[0]=ig.game.spawnEntity(EntityResulStarFull,0,0,{
zIndex:23,popUp:this
}),this.star[1]=ig.game.spawnEntity(EntityResulStarFull,0,0,{
zIndex:23,popUp:this
}),this.star[2]=ig.game.spawnEntity(EntityResulStarFull,0,0,{
zIndex:23,popUp:this
})
}this.text=_STRINGS.Game.Completed
}this.pos.x-=ig.system.width;
this.easeFirst()
},update:function(){
this.parent();

15>ig.game.level&&(0<this.numberOfStar||0==this.numberOfStar&&null!=ig.game.levels[ig.game.level+1])?(this.buttonHome.pos.x=this.pos.x+2*this.size.x/6-this.buttonHome.size.x/2,this.buttonHome.pos.y=this.pos.y+4*this.size.y/5-this.buttonHome.size.y/2,this.buttonRestart.pos.x=this.pos.x+3*this.size.x/6-this.buttonRestart.size.x/2,this.buttonRestart.pos.y=this.pos.y+4*this.size.y/5-this.buttonRestart.size.y/2,this.buttonNextLevel.pos.x=this.pos.x+4*this.size.x/6-this.buttonNextLevel.size.x/2,this.buttonNextLevel.pos.y=
this.pos.y+4*this.size.y/5-this.buttonNextLevel.size.y/2):(this.buttonHome.pos.x=this.pos.x+1.2*this.size.x/3-this.buttonHome.size.x/2,this.buttonHome.pos.y=this.pos.y+4*this.size.y/5-this.buttonHome.size.y/2,this.buttonRestart.pos.x=this.pos.x+1.8*this.size.x/3-this.buttonRestart.size.x/2,this.buttonRestart.pos.y=this.pos.y+4*this.size.y/5-this.buttonRestart.size.y/2);
for(var b=[0.25,0.5,0.75],c=0;
3>c;
c++)this.starZero[c].pos.x=this.pos.x+this.size.x*b[c]-this.starZero[c].size.x/2,this.starZero[c].pos.y=
this.pos.y+9*this.size.y/20-this.starZero[c].size.y/2
},draw:function(){
ig.system.context.fillStyle="rgba(0,0,0,0.5)";
ig.system.context.fillRect(0,0,ig.system.width,ig.system.height);
this.parent();
ig.system.context.save();
ig.system.context.translate(-ig.game.screen.x,-ig.game.screen.y);
ig.system.context.drawImage(this.titleBg.data,this.pos.x+this.size.x/2-this.titleBg.width*this.bodyScale/2,this.pos.y+this.size.y/8-this.titleBg.height*this.bodyScale/2,this.titleBg.width*this.bodyScale,this.titleBg.height*
this.bodyScale);
ig.system.context.font="30px archangelsk";
ig.system.context.textAlign="center";
ig.system.context.textBaseline="middle";
ig.system.context.fillStyle="#f3e5a9";
ig.system.context.fillText(this.text,this.pos.x+this.size.x/2,this.pos.y+this.size.y/12);
ig.system.context.restore()
},easeFirst:function(){
ig.game.tweening=!0;
this.buttonSound.easeFirst();
this.tween({
pos:{
x:ig.game.screen.x+ig.system.width/2-this.size.x*this.bodyScale/2
}
},0.5,{
easing:ig.Tween.Easing.Back.EaseInOut,onComplete:function(){
this.easeStar()
}.bind(this)
}).start()
},
easeStar:function(){
this.tweenStarIndex<this.star.length?(this.star[this.tweenStarIndex].easeIn(this.pos.x+this.size.x*[0.25,0.5,0.75][this.tweenStarIndex]-this.star[this.tweenStarIndex].size.x/2,this.pos.y+9*this.size.y/20-this.star[this.tweenStarIndex].size.y/2),this.tweenStarIndex++):ig.game.tweening=!1
},kill:function(){
this.parent();
this.buttonSound.kill();
this.buttonClose.kill();
this.buttonHome.kill();
this.buttonRestart.kill()
}
});
EntityResultStar=EntityMarketjsEntity.extend({
idleSheetInfo:null,
vertical:"center",horizontal:"center",init:function(b,c,d){
this.parent(b,c,d);
this.idle=new ig.Animation(this.idleSheet,1,[0],!0);
this.setPosition();
this.currentAnim=this.idle
},easeIn:function(b,c){
this.currentAnim.alpha=1;
this.pos.x=b+ig.system.width;
this.pos.y=c;
this.tween({
pos:{
x:b
}
},0.3,{
easing:ig.Tween.Easing.Linear.EaseNone,onComplete:function(){
ig.soundHandler.sfxPlayer.play(ig.soundHandler.sfxPlayer.soundList.starIn);
this.popUp.easeStar()
}.bind(this)
}).start()
}
});
EntityResulStarZero=EntityResultStar.extend({
zIndex:22,
idleSheetInfo:{
sheetImage:new ig.Image("media/graphics/game/game/star-big-zero.png"),sheetX:1,sheetY:1
}
});
EntityResulStarHalf=EntityResultStar.extend({
zIndex:22,idleSheetInfo:{
sheetImage:new ig.Image("media/graphics/game/game/star-big-half.png"),sheetX:1,sheetY:1
},init:function(b,c,d){
this.parent(b,c,d);
this.currentAnim.alpha=0
}
});
EntityResulStarFull=EntityResultStar.extend({
zIndex:22,idleSheetInfo:{
sheetImage:new ig.Image("media/graphics/game/game/star-big-full.png"),sheetX:1,sheetY:1
},init:function(b,
c,d){
this.parent(b,c,d);
this.currentAnim.alpha=0
}
})
});
ig.baked=!0;

ig.module("game.entities.game.tutorial-step").requires("game.entities.others.marketjs-entity","game.entities.buttons.button-text").defines(function(){
EntityTutorialStep=EntityMarketjsEntity.extend({
zIndex:26,vertical:"center",horizontal:"center",idleSheetInfo:{
sheetImage:new ig.Image("media/graphics/game/others/bg-pop-up.png"),sheetX:1,sheetY:1
},bodyScale:0.7,scaling:!0,buttonNext:null,buttonSkip:null,buttonOk:null,text:null,isKill:!1,lastTutorial:null,fingerPointer:null,fingerTouch:null,up:new ig.Image("media/graphics/game/others/up.png"),
left:new ig.Image("media/graphics/game/others/left.png"),down:new ig.Image("media/graphics/game/others/down.png"),right:new ig.Image("media/graphics/game/others/right.png"),w:new ig.Image("media/graphics/game/others/w.png"),a:new ig.Image("media/graphics/game/others/a.png"),s:new ig.Image("media/graphics/game/others/s.png"),d:new ig.Image("media/graphics/game/others/d.png"),init:function(b,c,d){
this.parent(b,c,d);
this.idle=new ig.Animation(this.idleSheet,1,[0],!0);
this.setPosition();
this.currentAnim=
this.idle;
!0==this.lastTutorial?this.buttonOk=ig.game.spawnEntity(EntityButtonTextTSOk,0,0,{
text:_STRINGS.Game.ButtonOk,controller:this.controller
}):(this.buttonNext=ig.game.spawnEntity(EntityButtonTextTSNext,0,0,{
text:_STRINGS.Game.ButtonNext,controller:this.controller
}),this.buttonSkip=ig.game.spawnEntity(EntityButtonTextTSSkip,0,0,{
text:_STRINGS.Game.ButtonSkip,controller:this.controller
}));
this.pos.x-=ig.system.width;
this.easeIn()
},update:function(){
this.parent();
null!=this.buttonNext&&(this.buttonNext.pos.x=
this.pos.x+2.1*this.size.x/3-this.buttonNext.size.x/2,this.buttonNext.pos.y=this.pos.y+3.8*this.size.y/5-this.buttonNext.size.y/2);
null!=this.buttonOk&&(this.buttonOk.pos.x=this.pos.x+1*this.size.x/2-this.buttonOk.size.x/2,this.buttonOk.pos.y=this.pos.y+3.8*this.size.y/5-this.buttonOk.size.y/2);
null!=this.buttonSkip&&(this.buttonSkip.pos.x=this.pos.x+0.9*this.size.x/3-this.buttonSkip.size.x/2,this.buttonSkip.pos.y=this.pos.y+3.8*this.size.y/5-this.buttonSkip.size.y/2)
},draw:function(){
this.parent();

ig.system.context.save();
ig.system.context.font=this.textSize+"px archangelsk";
ig.system.context.textAlign="center";
ig.system.context.textBaseline="top";
ig.system.context.fillStyle="#996633";
ig.system.context.translate(-ig.game.screen.x,-ig.game.screen.y);
1==this.index&&!ig.ua.mobile?(this.w.draw(this.pos.x+0.8*this.size.x/5-this.w.width/2,this.pos.y+0.8*this.size.x/5-this.w.height/2),this.up.draw(this.pos.x+1.8*this.size.x/5-this.up.width/2,this.pos.y+0.8*this.size.x/5-this.up.height/2),this.s.draw(this.pos.x+
0.7*this.size.x/5-this.s.width/2,this.pos.y+1.6*this.size.x/5-this.s.height/2),this.down.draw(this.pos.x+1.7*this.size.x/5-this.up.width/2,this.pos.y+1.6*this.size.x/5-this.down.height/2),ig.system.context.textAlign="center",ig.system.context.textBaseline="middle",ig.system.context.fillText(_STRINGS.Game.Or,this.pos.x+1.3*this.size.x/5,this.pos.y+0.8*this.size.x/5),ig.system.context.fillText(_STRINGS.Game.Or,this.pos.x+1.2*this.size.x/5,this.pos.y+1.6*this.size.x/5),ig.system.context.textAlign="left",
ig.system.context.textBaseline="middle",ig.system.context.fillText(_STRINGS.Game.Forward,this.pos.x+2.2*this.size.x/5,this.pos.y+0.8*this.size.x/5),ig.system.context.fillText(_STRINGS.Game.Backward,this.pos.x+2.1*this.size.x/5,this.pos.y+1.6*this.size.x/5)):2==this.index&&!ig.ua.mobile&&(this.a.draw(this.pos.x+1.1*this.size.x/5-this.a.width/2,this.pos.y+0.8*this.size.x/5-this.d.height/2),this.left.draw(this.pos.x+2.1*this.size.x/5-this.left.width/2,this.pos.y+0.8*this.size.x/5-this.left.height/2),
this.d.draw(this.pos.x+1*this.size.x/5-this.a.width/2,this.pos.y+1.6*this.size.x/5-this.d.height/2),this.right.draw(this.pos.x+2*this.size.x/5-this.right.width/2,this.pos.y+1.6*this.size.x/5-this.right.height/2),ig.system.context.textAlign="center",ig.system.context.textBaseline="middle",ig.system.context.fillText(_STRINGS.Game.Or,this.pos.x+1.6*this.size.x/5,this.pos.y+0.8*this.size.x/5),ig.system.context.fillText(_STRINGS.Game.Or,this.pos.x+1.5*this.size.x/5,this.pos.y+1.6*this.size.x/5),ig.system.context.textAlign=
"left",ig.system.context.textBaseline="middle",ig.system.context.fillText(_STRINGS.Game.Left,this.pos.x+2.5*this.size.x/5,this.pos.y+0.8*this.size.x/5),ig.system.context.fillText(_STRINGS.Game.Right,this.pos.x+2.4*this.size.x/5,this.pos.y+1.6*this.size.x/5));
this.wrapText(ig.system.context,this.text,this.pos.x+this.size.x/2,this.pos.y+0.7*this.size.y/5,4*this.size.x/5,this.textSize);
ig.system.context.restore()
},wrapText:function(b,c,d,e,j,l){
c=c.split("\n");
for(var p="",q=0;
q<c.length;
q++)p=p+c[q]+
" breakLine ";
c=p.split(" ");
p="";
for(q=0;
q<c.length;
q++)if("breakLine"!=c[q]){
var g=p+c[q]+" ";
b.measureText(g).width>j&&0<q?(b.fillText(p,d,e),p=c[q]+" ",e+=l):p=g
}else b.fillText(p,d,e),p="",e+=l;
b.fillText(p,d,e)
},easeIn:function(){
ig.game.tweening=!0;
this.tween({
pos:{
x:ig.game.screen.x+ig.system.width/2-this.size.x*this.bodyScale/2
}
},0.5,{
easing:ig.Tween.Easing.Back.EaseInOut,onComplete:function(){
1==this.index&&ig.ua.mobile?this.fingerTouch=ig.game.spawnEntity(EntityFingerTouch,ig.game.screen.x+
this.controller.buttonControlUp.oriPos.x,ig.game.screen.y+this.controller.buttonControlUp.oriPos.y,{
controller:this.controller,index:this.index
}):2==this.index&&ig.ua.mobile?this.fingerTouch=ig.game.spawnEntity(EntityFingerTouch,ig.game.screen.x+this.controller.buttonControlLeft.oriPos.x,ig.game.screen.y+this.controller.buttonControlLeft.oriPos.y,{
controller:this.controller,index:this.index
}):3==this.index?this.fingerPointer=ig.game.spawnEntity(EntityFingerPointer,ig.game.screen.x+this.controller.uiStars.oriPos.x,
ig.game.screen.y+this.controller.uiStars.oriPos.y+80,{
controller:this.controller
}):4==this.index&&(this.fingerPointer=ig.game.spawnEntity(EntityFingerPointer,ig.game.screen.x+this.controller.uiCarIndicator.oriPos.x,ig.game.screen.y+this.controller.uiCarIndicator.oriPos.y+80,{
controller:this.controller
}));
ig.game.tweening=!1
}.bind(this)
}).start()
},easeOut:function(b){
ig.game.tweening=!0;
this.tween({
pos:{
x:this.pos.x+ig.system.width
}
},0.5,{
easing:ig.Tween.Easing.Back.EaseIn,onComplete:function(){
ig.game.tweening=
!1;
2==b||3==b?(ig.game.controllingCar.turnOnEngine(),this.tween({

},1.5,{
easing:ig.Tween.Easing.Linear.EaseNone,onComplete:function(){
this.controller.controlCarEnabled=!0;
this.kill(b)
}.bind(this)
}).start()):this.kill(b)
}.bind(this)
}).start()
},kill:function(b){
this.parent();
this.isKill=!0;
null!=this.buttonNext&&this.buttonNext.kill();
null!=this.buttonOk&&this.buttonOk.kill();
null!=this.buttonSkip&&this.buttonSkip.kill();
null!=this.fingerPointer&&this.fingerPointer.kill();
null!=this.fingerTouch&&this.fingerTouch.kill();

1!=b&&(2==b?(ig.game.tutorialSession=!1,this.controller.buttonPause.enabled=!0):3==b&&(ig.game.tutorialSession=!1,this.controller.tutorial=[],this.controller.buttonPause.enabled=!0))
}
});
EntityButtonTextTS=EntityButtonText.extend({
type:ig.Entity.TYPE.A,zIndex:27,vertical:"center",horizontal:"center",idleSheetInfo:{
sheetImage:new ig.Image("media/graphics/game/buttons/button-small.png"),sheetX:1,sheetY:1
},textSize:25,textColor:"#f3e5a9",font:"hes-dead-jim",init:function(b,c,d){
this.parent(b,c,d);
this.idle=
new ig.Animation(this.idleSheet,1,[0],!0);
this.setPosition();
this.currentAnim=this.idle
},clicked:function(){
!1==ig.game.tweening&&(ig.soundHandler.sfxPlayer.play(ig.soundHandler.sfxPlayer.soundList.button),this.scaling=!0,ig.game.tweening=!0,this.tween({
bodyScale:0.9
},0.1,{
easing:ig.Tween.Easing.Linear.EaseNone,onComplete:function(){
this.tween({
bodyScale:1
},0.1,{
easing:ig.Tween.Easing.Linear.EaseNone,onComplete:function(){
this.scaling=!1;
this.onClicked();
ig.game.tweening=!1
}.bind(this)
}).start()
}.bind(this)
}).start())
},
onClicked:function(){

}
});
EntityButtonTextTSNext=EntityButtonTextTS.extend({
onClicked:function(){
this.controller.tutorialSteps.easeOut(1)
}
});
EntityButtonTextTSOk=EntityButtonTextTS.extend({
onClicked:function(){
this.controller.tutorialSteps.easeOut(2)
}
});
EntityButtonTextTSSkip=EntityButtonTextTS.extend({
onClicked:function(){
this.controller.tutorialSteps.easeOut(3)
}
});
EntityFingerPointer=EntityMarketjsEntity.extend({
zIndex:27,vertical:"center",horizontal:"center",idleSheetInfo:{
sheetImage:new ig.Image("media/graphics/game/game/finger-pointer.png"),
sheetX:1,sheetY:1
},init:function(b,c,d){
this.parent(b,c,d);
this.idle=new ig.Animation(this.idleSheet,1,[0],!0);
this.setPosition();
this.currentAnim=this.idle;
this.ease(50)
},ease:function(b){
this.tween({
pos:{
y:this.pos.y+b
}
},0.4,{
easing:ig.Tween.Easing.Linear.EaseNone,onComplete:function(){
this.ease(-1*b)
}.bind(this)
}).start()
}
});
EntityFingerTouch=EntityMarketjsEntity.extend({
zIndex:27,vertical:"center",horizontal:"center",idleSheetInfo:{
sheetImage:new ig.Image("media/graphics/game/game/finger-touch.png"),
sheetX:9,sheetY:1
},init:function(b,c,d){
this.parent(b,c,d);
this.idle=new ig.Animation(this.idleSheet,0.05,[0,1,2,3,4,5,6,7,8]);
this.setPosition();
this.currentAnim=this.idle;
this.ease(!0)
},ease:function(b){
this.tween({

},1,{
easing:ig.Tween.Easing.Linear.EaseNone,onComplete:function(){
this.ease(!b);
1==this.index?b?(this.pos.x=ig.game.screen.x+this.controller.buttonControlDown.oriPos.x-this.size.x/2,this.pos.y=ig.game.screen.y+this.controller.buttonControlDown.oriPos.y-this.size.y/2):(this.pos.x=ig.game.screen.x+
this.controller.buttonControlUp.oriPos.x-this.size.x/2,this.pos.y=ig.game.screen.y+this.controller.buttonControlUp.oriPos.y-this.size.y/2):2==this.index&&(b?(this.pos.x=ig.game.screen.x+this.controller.buttonControlRight.oriPos.x-this.size.x/2,this.pos.y=ig.game.screen.y+this.controller.buttonControlRight.oriPos.y-this.size.y/2):(this.pos.x=ig.game.screen.x+this.controller.buttonControlLeft.oriPos.x-this.size.x/2,this.pos.y=ig.game.screen.y+this.controller.buttonControlLeft.oriPos.y-this.size.y/2))
}.bind(this)
}).start()
}
})
});

ig.baked=!0;

ig.module("game.entities.buttons.button-text-play").requires("game.entities.buttons.button-text").defines(function(){
EntityButtonTextPlay=EntityButtonText.extend({
type:null,zIndex:2,vertical:"center",horizontal:"center",idleSheetInfo:{
sheetImage:new ig.Image("media/graphics/game/buttons/button-big.png"),sheetX:1,sheetY:1
},vertices:[{
x:10,y:0
},{
x:272,y:0
},{
x:257,y:59
},{
x:0,y:59
}],textSize:35,textColor:"#f3e5a9",font:"hes-dead-jim",init:function(b,c,d){
this.parent(b,c,d);
this.idle=new ig.Animation(this.idleSheet,1,
[0],!0);
this.setPosition();
this.currentAnim=this.idle;
this.pos.x-=ig.system.width
},clicked:function(){
!1==ig.game.tweening&&(ig.soundHandler.sfxPlayer.play(ig.soundHandler.sfxPlayer.soundList.button),ig.game.tweening=!0,this.tween({
pos:{
x:this.oriPos.x-this.size.x/2+10
}
},0.05,{
onComplete:function(){
this.tween({
pos:{
x:this.oriPos.x-this.size.x/2-10
}
},0.1,{
onComplete:function(){
this.tween({
pos:{
x:this.oriPos.x-this.size.x/2
}
},0.05,{
onComplete:function(){
this.controller.menuTitle.easeOut();
this.controller.buttonPlay.easeOut();

this.controller.buttonTutorial.easeOut();
_SETTINGS.MoreGames.Enabled&&this.controller.buttonMoreGames.easeOut();
null!=ig.game.levels[0]?this.controller.levelSelect.moveLevelSelectBar(0,-ig.system.height):this.controller.popUpTutorial.ease(0,-ig.system.height)
}.bind(this)
}).start()
}.bind(this)
}).start()
}.bind(this)
}).start())
},easeFirst:function(){
this.tween({
pos:{
x:this.oriPos.x-this.size.x/2
}
},0.5,{
easing:ig.Tween.Easing.Back.EaseInOut,onComplete:function(){

}.bind(this)
}).start()
},easeOut:function(){
this.tween({
pos:{
y:this.oriPos.y-
this.size.y/2-ig.system.height
}
},0.5,{
easing:ig.Tween.Easing.Back.EaseIn,onComplete:function(){

}.bind(this)
}).start()
},easeIn:function(){
this.tween({
pos:{
y:this.oriPos.y-this.size.y/2
}
},0.5,{
easing:ig.Tween.Easing.Back.EaseIn,onComplete:function(){

}.bind(this)
}).start()
}
})
});
ig.baked=!0;

ig.module("game.entities.buttons.button-text-tutorial").requires("game.entities.buttons.button-text").defines(function(){
EntityButtonTextTutorial=EntityButtonText.extend({
type:null,zIndex:2,vertical:"center",horizontal:"center",idleSheetInfo:{
sheetImage:new ig.Image("media/graphics/game/buttons/button-big.png"),sheetX:1,sheetY:1
},vertices:[{
x:10,y:0
},{
x:272,y:0
},{
x:257,y:59
},{
x:0,y:59
}],textSize:35,textColor:"#f3e5a9",font:"hes-dead-jim",init:function(b,c,d){
this.parent(b,c,d);
this.idle=new ig.Animation(this.idleSheet,
1,[0],!0);
this.setPosition();
this.currentAnim=this.idle;
this.pos.x-=ig.system.width
},clicked:function(){
!1==ig.game.tweening&&(ig.soundHandler.sfxPlayer.play(ig.soundHandler.sfxPlayer.soundList.button),ig.game.tweening=!0,this.tween({
pos:{
x:this.oriPos.x-this.size.x/2+10
}
},0.05,{
onComplete:function(){
this.tween({
pos:{
x:this.oriPos.x-this.size.x/2-10
}
},0.1,{
onComplete:function(){
this.tween({
pos:{
x:this.oriPos.x-this.size.x/2
}
},0.05,{
onComplete:function(){
ig.game.level=0;
ig.game.director.loadLevel(2);

ig.game.tweening=!1
}.bind(this)
}).start()
}.bind(this)
}).start()
}.bind(this)
}).start())
},easeFirst:function(){
this.tween({
pos:{
x:this.oriPos.x-this.size.x/2
}
},0.5,{
easing:ig.Tween.Easing.Back.EaseInOut,onComplete:function(){
_SETTINGS.MoreGames.Enabled||(ig.game.tweening=!1)
}.bind(this)
}).start()
},easeOut:function(){
this.tween({
pos:{
y:this.oriPos.y-this.size.y/2-ig.system.height
}
},0.5,{
easing:ig.Tween.Easing.Back.EaseIn,onComplete:function(){

}.bind(this)
}).start()
},easeIn:function(){
this.tween({
pos:{
y:this.oriPos.y-
this.size.y/2
}
},0.5,{
easing:ig.Tween.Easing.Back.EaseIn,onComplete:function(){

}.bind(this)
}).start()
}
})
});
ig.baked=!0;

ig.module("game.entities.buttons.button-sound").requires("game.entities.buttons.button").defines(function(){
EntityButtonSound=EntityButton.extend({
zIndex:3,type:ig.Entity.TYPE.A,vertical:"center",horizontal:"center",idleSheetInfo:{
sheetImage:new ig.Image("media/graphics/game/buttons/button-sound.png"),sheetX:2,sheetY:1
},bodyScale:1,init:function(b,c,d){
this.parent(b,c,d);
this.off=new ig.Animation(this.idleSheet,1,[0],!0);
this.on=new ig.Animation(this.idleSheet,1,[1],!0);
this.setPosition();
this.currentAnim=
ig.game.sound?this.on:this.off;
this.pos.x-=ig.system.width
},easeFirst:function(){
this.tween({
pos:{
x:this.oriPos.x-this.size.x/2
}
},0.5,{
easing:ig.Tween.Easing.Back.EaseInOut,onComplete:function(){

}.bind(this)
}).start()
},easeOut:function(){
this.tween({
pos:{
x:this.pos.x+ig.system.width
}
},0.5,{
easing:ig.Tween.Easing.Back.EaseIn,onComplete:function(){

}.bind(this)
}).start()
},clicked:function(){
!1==ig.game.tweening&&(this.currentAnim==this.off&&ig.soundHandler.sfxPlayer.play(ig.soundHandler.sfxPlayer.soundList.button),
this.scaling=!0,ig.game.tweening=!0,this.tween({
bodyScale:0.9
},0.1,{
easing:ig.Tween.Easing.Linear.EaseNone,onComplete:function(){
this.tween({
bodyScale:1
},0.1,{
easing:ig.Tween.Easing.Linear.EaseNone,onComplete:function(){
this.currentAnim==this.on?(ig.soundHandler.muteAll(!0),this.currentAnim=this.off,ig.game.sound=!1):(ig.soundHandler.unmuteAll(!0),this.currentAnim=this.on,ig.game.sound=!0);
ig.game.saveSound();
ig.game.tweening=!1
}.bind(this)
}).start()
}.bind(this)
}).start())
}
})
});
ig.baked=!0;

ig.module("game.entities.buttons.button-pause").requires("game.entities.buttons.button").defines(function(){
EntityButtonPause=EntityButton.extend({
type:ig.Entity.TYPE.A,zIndex:17,scaling:!0,bodyScale:1,sheetImage:new ig.Image("media/graphics/game/buttons/button-pause.png"),enabled:!0,update:function(){
this.parent();
this.pos.x=ig.game.screen.x+this.oriPos.x-this.sheetImage.width/2;
this.pos.y=ig.game.screen.y+this.oriPos.y-this.sheetImage.height/2;
this.size={
x:this.sheetImage.width,y:this.sheetImage.height
}
},
draw:function(){
this.parent();
!1==ig.game.isPaused&&ig.system.context.drawImage(this.sheetImage.data,this.oriPos.x-this.sheetImage.width*this.bodyScale/2,this.oriPos.y-this.sheetImage.height*this.bodyScale/2,this.sheetImage.width*this.bodyScale,this.sheetImage.height*this.bodyScale)
},clicked:function(){
!1==ig.game.tweening&&!1==ig.game.isPaused&&!0==this.enabled&&(ig.soundHandler.sfxPlayer.play(ig.soundHandler.sfxPlayer.soundList.button),this.scaling=!0,ig.game.tweening=!0,this.tween({
bodyScale:0.9
},
0.1,{
easing:ig.Tween.Easing.Linear.EaseNone,onComplete:function(){
this.tween({
bodyScale:1
},0.1,{
easing:ig.Tween.Easing.Linear.EaseNone,onComplete:function(){
ig.game.isPaused=!0;
ig.game.spawnEntity(EntityPopUpPause,ig.game.screen.x+ig.system.width/2,ig.game.screen.y+ig.system.height/2,{
controller:this.controller
});
ig.game.tweening=!1
}.bind(this)
}).start()
}.bind(this)
}).start())
}
})
});
ig.baked=!0;

ig.module("game.entities.buttons.button-home").requires("game.entities.buttons.button").defines(function(){
EntityButtonHome=EntityButton.extend({
type:ig.Entity.TYPE.A,vertical:"center",horizontal:"center",idleSheetInfo:{
sheetImage:new ig.Image("media/graphics/game/buttons/button-home.png"),sheetX:1,sheetY:1
},bodyScale:1,scaling:!0,init:function(b,c,d){
this.parent(b,c,d);
this.idle=new ig.Animation(this.idleSheet,1,[0],!0);
this.setPosition();
this.currentAnim=this.idle
},clicked:function(){
!1==ig.game.tweening&&
(ig.soundHandler.sfxPlayer.play(ig.soundHandler.sfxPlayer.soundList.button),ig.game.tweening=!0,this.tween({
bodyScale:0.8
},0.1,{
easing:ig.Tween.Easing.Linear.EaseNone,onComplete:function(){
this.tween({
bodyScale:1
},0.1,{
easing:ig.Tween.Easing.Linear.EaseNone,onComplete:function(){
ig.game.isPaused=!1;
ig.game.director.loadLevel(1);
ig.game.tweening=!1
}.bind(this)
}).start()
}.bind(this)
}).start())
}
})
});
ig.baked=!0;

ig.module("game.entities.buttons.button-restart").requires("game.entities.buttons.button").defines(function(){
EntityButtonRestart=EntityButton.extend({
type:ig.Entity.TYPE.A,vertical:"center",horizontal:"center",idleSheetInfo:{
sheetImage:new ig.Image("media/graphics/game/buttons/button-restart.png"),sheetX:1,sheetY:1
},bodyScale:1,scaling:!0,init:function(b,c,d){
this.parent(b,c,d);
this.idle=new ig.Animation(this.idleSheet,1,[0],!0);
this.setPosition();
this.currentAnim=this.idle
},clicked:function(){
!1==
ig.game.tweening&&(ig.soundHandler.sfxPlayer.play(ig.soundHandler.sfxPlayer.soundList.button),ig.game.tweening=!0,this.tween({
bodyScale:0.8
},0.1,{
easing:ig.Tween.Easing.Linear.EaseNone,onComplete:function(){
this.tween({
bodyScale:1
},0.1,{
easing:ig.Tween.Easing.Linear.EaseNone,onComplete:function(){
ig.game.isPaused=!1;
ig.game.director.reloadLevel();
ig.game.tweening=!1
}.bind(this)
}).start()
}.bind(this)
}).start())
}
})
});
ig.baked=!0;

ig.module("game.entities.buttons.button-next-level").requires("game.entities.buttons.button").defines(function(){
EntityButtonNextLevel=EntityButton.extend({
type:ig.Entity.TYPE.A,vertical:"center",horizontal:"center",idleSheetInfo:{
sheetImage:new ig.Image("media/graphics/game/buttons/button-next-level.png"),sheetX:1,sheetY:1
},bodyScale:1,scaling:!0,init:function(b,c,d){
this.parent(b,c,d);
this.idle=new ig.Animation(this.idleSheet,1,[0],!0);
this.setPosition();
this.currentAnim=this.idle
},clicked:function(){
!1==
ig.game.tweening&&(ig.soundHandler.sfxPlayer.play(ig.soundHandler.sfxPlayer.soundList.button),ig.game.tweening=!0,this.tween({
bodyScale:0.8
},0.1,{
easing:ig.Tween.Easing.Linear.EaseNone,onComplete:function(){
this.tween({
bodyScale:1
},0.1,{
easing:ig.Tween.Easing.Linear.EaseNone,onComplete:function(){
ig.game.isPaused=!1;
ig.game.level++;
ig.game.director.reloadLevel();
ig.game.tweening=!1
}.bind(this)
}).start()
}.bind(this)
}).start())
}
})
});
ig.baked=!0;

ig.module("game.entities.buttons.button-control").requires("game.entities.buttons.button").defines(function(){
EntityButtonControl=EntityButton.extend({
zIndex:17,type:ig.Entity.TYPE.A,vertical:"center",horizontal:"center",sheetImage:null,click:!1,touch:null,init:function(b,c,d){
this.parent(b,c,d);
this.size={
x:this.sheetImage.width,y:this.sheetImage.height
};
this.setPosition()
},update:function(){
this.parent();
this.pos.x=ig.game.screen.x+this.oriPos.x-this.sheetImage.width/2;
this.pos.y=ig.game.screen.y+
this.oriPos.y-this.sheetImage.height/2;
if(this.click){
var b=!1,c;
for(c in ig.input.touches)if(ig.input.touches[c].x>this.pos.x&&ig.input.touches[c].x<this.pos.x+this.size.x&&ig.input.touches[c].y>this.pos.y&&ig.input.touches[c].y<this.pos.y+this.size.y){
b=!0;
break
}!1==b&&this.released()
}
},draw:function(){
this.parent();
null!=this.sheetImage&&(ig.system.context.save(),ig.system.context.translate(this.oriPos.x-ig.game.screen.x,this.oriPos.y-ig.game.screen.y),ig.system.context.translate(-this.oriPos.x,
-this.oriPos.y),ig.system.context.drawImage(this.sheetImage.data,ig.game.screen.x+this.oriPos.x-this.sheetImage.width*this.bodyScale/2,ig.game.screen.y+this.oriPos.y-this.sheetImage.height*this.bodyScale/2,this.sheetImage.width*this.bodyScale,this.sheetImage.height*this.bodyScale),ig.system.context.restore())
},clicked:function(){
if(0!=ig.game.level||!1==ig.game.tutorialSession)this.click=!0,this.bodyScale=0.9
},clicking:function(){

},released:function(){
this.click=!1;
this.bodyScale=1
}
})
});

ig.baked=!0;
ig.module("game.entities.buttons.button-control-up").requires("game.entities.buttons.button-control").defines(function(){
EntityButtonControlUp=EntityButtonControl.extend({
sheetImage:new ig.Image("media/graphics/game/buttons/button-control-up.png")
})
});
ig.baked=!0;
ig.module("game.entities.buttons.button-control-down").requires("game.entities.buttons.button-control").defines(function(){
EntityButtonControlDown=EntityButtonControl.extend({
sheetImage:new ig.Image("media/graphics/game/buttons/button-control-down.png")
})
});

ig.baked=!0;
ig.module("game.entities.buttons.button-control-right").requires("game.entities.buttons.button-control").defines(function(){
EntityButtonControlRight=EntityButtonControl.extend({
sheetImage:new ig.Image("media/graphics/game/buttons/button-control-right.png")
})
});
ig.baked=!0;
ig.module("game.entities.buttons.button-control-left").requires("game.entities.buttons.button-control").defines(function(){
EntityButtonControlLeft=EntityButtonControl.extend({
sheetImage:new ig.Image("media/graphics/game/buttons/button-control-left.png")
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

ig.module("game.entities.controllers.menu-controller").requires("game.entities.others.marketjs-entity").defines(function(){
EntityMenuController=EntityMarketjsEntity.extend({
zIndex:0,bgMenu:new ig.Image("media/graphics/game/menu/bg-menu.png"),init:function(b,c,d){
this.parent(b,c,d);
this.pointer=ig.game.getEntitiesByType(EntityPointer)[0];
null==this.pointer&&(this.pointer=ig.game.spawnEntity(EntityPointer,0,0));
this.menuTitle=ig.game.spawnEntity(EntityMenuTitle,1*ig.system.width/2,6*ig.system.height/
20,{
controller:this
});
this.buttonSound=ig.game.spawnEntity(EntityButtonSound,19.2*ig.system.width/20,1.4*ig.system.height/20,{
controller:this
});
this.buttonPlay=ig.game.spawnEntity(EntityButtonTextPlay,ig.system.width/2,11*ig.system.height/20,{
controller:this,text:_STRINGS.Menu.ButtonPlay
});
this.buttonTutorial=ig.game.spawnEntity(EntityButtonTextTutorial,ig.system.width/2,13.5*ig.system.height/20,{
controller:this,text:_STRINGS.Menu.ButtonTutorial
});
_SETTINGS.MoreGames.Enabled&&(this.buttonMoreGames=
ig.game.spawnEntity(EntityButtonMoreGames,ig.system.width/2,16*ig.system.height/20,{
controller:this,text:_STRINGS.Menu.ButtonMoreGames
}));
null!=ig.game.levels[0]?this.levelSelect=ig.game.spawnEntity(EntityLevelSelect,ig.system.width/2,ig.system.height/2,{
controller:this,numberOfLevels:ig.game.levels.length-1,numberLevelInBar:6
}):this.popUpTutorial=ig.game.spawnEntity(EntityPopUpTutorial,ig.system.width/2,ig.system.height/2,{
controller:this
});
ig.game.tweening=!0;
this.menuTitle.easeFirst();
this.buttonSound.easeFirst();

this.tween({

},0.2,{
easing:ig.Tween.Easing.Linear.EaseNone,onComplete:function(){
this.buttonPlay.easeFirst();
this.tween({

},0.2,{
easing:ig.Tween.Easing.Linear.EaseNone,onComplete:function(){
this.buttonTutorial.easeFirst();
this.tween({

},0.2,{
easing:ig.Tween.Easing.Linear.EaseNone,onComplete:function(){
_SETTINGS.MoreGames.Enabled&&this.buttonMoreGames.easeFirst()
}.bind(this)
}).start()
}.bind(this)
}).start()
}.bind(this)
}).start()
},draw:function(){
this.parent();
this.bgMenu.draw(0,0)
}
})
});
ig.baked=!0;

ig.module("game.levels.menu").requires("impact.image","game.entities.controllers.menu-controller").defines(function(){
LevelMenu={
entities:[{
type:"EntityMenuController",x:0,y:0
}],layer:[]
}
});
ig.baked=!0;

ig.module("game.entities.controllers.game-controller").requires("game.entities.others.marketjs-entity").defines(function(){
EntityGameController=EntityMarketjsEntity.extend({
zIndex:0,parkingArea:null,arrows:[],cars:[],carIndex:0,carIndexMax:5,gamePoint:6,result:null,buttonPause:null,buttonControlUp:null,buttonControlDown:null,buttonControlRight:null,buttonControlLeft:null,lastTouchesX:[],lastTouchesY:[],tutorial:[],tempPos:{
x:0,y:0
},controlCarEnabled:!1,init:function(b,c,d){
this.parent(b,c,d);
this.pointer=
ig.game.getEntitiesByType(EntityPointer)[0];
null==this.pointer&&(this.pointer=ig.game.spawnEntity(EntityPointer,0,0));
this.levelData=new LevelData(ig.game.level);
this.map=ig.game.spawnEntity("EntityMap"+this.levelData.getData().map,0,0,{

});
this.map.addEnvironments(this.levelData.getData().extraEnvironments);
this.addCars(this.levelData.getData().carDetails);
this.uiStars=ig.game.spawnEntity(EntityUiStars,3.4*ig.system.width/40,2.4*ig.system.height/30,{
controller:this
});
this.uiCarIndicator=ig.game.spawnEntity(EntityUiCarIndicator,
10*ig.system.width/40,2.4*ig.system.height/30,{
controller:this
});
this.buttonPause=ig.game.spawnEntity(EntityButtonPause,38.5*ig.system.width/40,2*ig.system.height/30,{
controller:this,text:_STRINGS.Menu.ButtonPlay
});
ig.ua.mobile&&(this.buttonControlUp=ig.game.spawnEntity(EntityButtonControlUp,7.5*ig.system.width/8,6*ig.system.height/8,{

}),this.buttonControlDown=ig.game.spawnEntity(EntityButtonControlDown,6.8*ig.system.width/8,7.2*ig.system.height/8,{

}),this.buttonControlRight=ig.game.spawnEntity(EntityButtonControlRight,
1.2*ig.system.width/8,7.2*ig.system.height/8,{

}),this.buttonControlLeft=ig.game.spawnEntity(EntityButtonControlLeft,0.5*ig.system.width/8,6*ig.system.height/8,{

}));
if(0==ig.game.level){
ig.game.tutorialSession=!0;
this.buttonPause.enabled=!1;
if(ig.ua.mobile){
b=_STRINGS.Game.Tutorial2Mobile;
c=_STRINGS.Game.Tutorial3Mobile;
d=30;
var e=0.6
}else b=_STRINGS.Game.Tutorial2Dekstop,c=_STRINGS.Game.Tutorial3Dekstop,d=27,e=0.7;
this.carIndexMax=1;
this.tutorial=[{
x:ig.system.width/2,y:ig.system.height/2,text:_STRINGS.Game.Tutorial1,
textSize:45,lastTutorial:!1,bodyScale:0.7
},{
x:ig.system.width/2,y:ig.system.height/2,text:b,textSize:d,lastTutorial:!1,bodyScale:e
},{
x:ig.system.width/2,y:ig.system.height/2,text:c,textSize:d,lastTutorial:!1,bodyScale:e
},{
x:ig.system.width/2,y:ig.system.height/2,text:_STRINGS.Game.Tutorial4,textSize:30,lastTutorial:!1,bodyScale:0.7
},{
x:ig.system.width/2,y:ig.system.height/2,text:_STRINGS.Game.Tutorial5,textSize:30,lastTutorial:!1,bodyScale:0.7
},{
x:ig.system.width/2,y:ig.system.height/2,text:_STRINGS.Game.Tutorial6,
textSize:30,lastTutorial:!0,bodyScale:0.7
}]
}this.setCar(this.carIndex)
},update:function(){
this.parent();
if(null!=ig.game.controllingCar){
for(var b in ig.input.touches)this.lastTouchesX[b]=ig.input.touches[b].x-ig.game.screen.x,this.lastTouchesY[b]=ig.input.touches[b].y-ig.game.screen.y;
ig.game.controllingCar.controlled||null!=this.result?(ig.game.screen.x=ig.game.controllingCar.pos.x-ig.system.width/2,ig.game.screen.y=ig.game.controllingCar.pos.y-ig.system.height/2):(ig.game.screen.x=this.tempPos.x-
ig.system.width/2,ig.game.screen.y=this.tempPos.y-ig.system.height/2);
for(b in ig.input.touches)ig.input.touches[b].x=this.lastTouchesX[b]+ig.game.screen.x,ig.input.touches[b].y=this.lastTouchesY[b]+ig.game.screen.y
}if(this.controlCarEnabled)if(ig.ua.mobile)ig.game.controllingCar.controlUp=this.buttonControlUp.click?!0:!1,ig.game.controllingCar.controlDown=this.buttonControlDown.click?!0:!1,ig.game.controllingCar.controlRight=this.buttonControlRight.click?!0:!1,ig.game.controllingCar.controlLeft=
this.buttonControlLeft.click?!0:!1;
else if(0!=ig.game.level||!1==ig.game.tutorialSession)ig.game.controllingCar.controlUp=ig.input.state("up")||ig.input.state("w")?!0:!1,ig.game.controllingCar.controlDown=ig.input.state("down")||ig.input.state("s")?!0:!1,ig.game.controllingCar.controlRight=ig.input.state("right")||ig.input.state("d")?!0:!1,ig.game.controllingCar.controlLeft=ig.input.state("left")||ig.input.state("a")?!0:!1;
0>=this.gamePoint&&null==this.result?this.showResult():!0==ig.game.controllingCar.controlled&&
this.parkingCheck();
0==ig.game.level&&this.tutorialMode()
},tutorialMode:function(){
for(var b=0;
b<this.tutorial.length;
b++)if(null!=this.tutorial[b]&&(null==this.tutorialSteps||!0==this.tutorialSteps.isKill)){
this.tutorialSteps=ig.game.spawnEntity(EntityTutorialStep,ig.game.screen.x+this.tutorial[b].x,ig.game.screen.y+this.tutorial[b].y,{
text:this.tutorial[b].text,textSize:this.tutorial[b].textSize,index:b,lastTutorial:this.tutorial[b].lastTutorial,bodyScale:this.tutorial[b].bodyScale,controller:this
});

this.tutorial[b]=null;
break
}
},parkingCheck:function(){
if(0==ig.game.controllingCar.toAngle&&0==ig.game.controllingCar.velocity&&this.carIndex<this.carIndexMax){
for(var b=!0,c=0;
c<ig.game.controllingCar.vertices.length;
c++){
var d=ig.game.controllingCar.pos.x+ig.game.controllingCar.vertices[c].x,e=ig.game.controllingCar.pos.y+ig.game.controllingCar.vertices[c].y;
if(!ig.game.collision.polyPoint(this.parkingArea.getVertices(),d,e)){
b=!1;
break
}
}if(b){
ig.soundHandler.sfxPlayer.play(ig.soundHandler.sfxPlayer.soundList.parked);

this.parkingArea.kill();
for(c=0;
c<this.arrows.length;
c++)this.arrows[c].kill();
this.arrows=[];
this.carIndex++;
this.carIndex<this.carIndexMax?(ig.game.controllingCar.controlled=!1,this.tempPos={
x:this.cars[this.carIndex-1].pos.x,y:this.cars[this.carIndex-1].pos.y
},ig.game.tweening=!0,this.controlCarEnabled=!1,this.tween({
tempPos:{
x:this.cars[this.carIndex].pos.x,y:this.cars[this.carIndex].pos.y
}
},1,{
easing:ig.Tween.Easing.Linear.EaseNone,onComplete:function(){
this.setCar(this.carIndex);
tempPos={
x:0,
y:0
};
ig.game.tweening=!1
}.bind(this)
}).start()):null==this.result&&this.showResult()
}
}
},showResult:function(){
ig.game.controllingCar.toAngle=0;
ig.game.controllingCar.velocity=0;
ig.game.controllingCar.controlled=!1;
this.buttonPause.kill();
this.uiStars.kill();
this.uiCarIndicator.kill();
ig.ua.mobile&&(this.buttonControlUp.kill(),this.buttonControlDown.kill(),this.buttonControlRight.kill(),this.buttonControlLeft.kill());
this.result=ig.game.spawnEntity(EntityPopUpResult,ig.game.screen.x+ig.system.width/
2,ig.game.screen.y+ig.system.height/2,{
numberOfStar:this.gamePoint,controller:this
})
},setCar:function(b){
ig.game.controllingCar=this.cars[b];
ig.game.controllingCar.controlled=!0;
this.parkingArea=ig.game.spawnEntity(EntityParkingArea,this.levelData.getData().carParking[b].parkingArea[0],this.levelData.getData().carParking[b].parkingArea[1],{
angle:this.levelData.getData().carParking[b].parkingArea[2],bodyScale:ig.game.controllingCar.parkingAreaScale
});
for(var c=0;
c<this.levelData.getData().carParking[b].arrows.length;
c++)switch(this.levelData.getData().carParking[b].arrows[c][0]){
case 1:this.arrows[c]=
ig.game.spawnEntity(EntityArrowStraight,this.levelData.getData().carParking[b].arrows[c][1],this.levelData.getData().carParking[b].arrows[c][2],{
angle:this.levelData.getData().carParking[b].arrows[c][3],flipX:this.levelData.getData().carParking[b].arrows[c][4]
});
break;
case 2:this.arrows[c]=ig.game.spawnEntity(EntityArrowTurn,this.levelData.getData().carParking[b].arrows[c][1],this.levelData.getData().carParking[b].arrows[c][2],{
angle:this.levelData.getData().carParking[b].arrows[c][3],flipX:this.levelData.getData().carParking[b].arrows[c][4]
})
}0!=
ig.game.level&&(ig.game.controllingCar.turnOnEngine(),this.tween({

},1.5,{
easing:ig.Tween.Easing.Linear.EaseNone,onComplete:function(){
this.controlCarEnabled=!0
}.bind(this)
}).start())
},addCars:function(b){
for(var c=0;
c<b.length;
c++)switch(b[c][0]){
case 1:this.cars[c]=ig.game.spawnEntity(EntityAmbulance,b[c][1],b[c][2],{
angle:b[c][3],toAngle:b[c][3],index:c,controller:this
});
break;
case 2:this.cars[c]=ig.game.spawnEntity(EntityBus,b[c][1],b[c][2],{
angle:b[c][3],toAngle:b[c][3],index:c,controller:this
});

break;
case 3:this.cars[c]=ig.game.spawnEntity(EntityCar1Blue,b[c][1],b[c][2],{
angle:b[c][3],toAngle:b[c][3],index:c,controller:this
});
break;
case 4:this.cars[c]=ig.game.spawnEntity(EntityCar1Green,b[c][1],b[c][2],{
angle:b[c][3],toAngle:b[c][3],index:c,controller:this
});
break;
case 5:this.cars[c]=ig.game.spawnEntity(EntityCar1Purple,b[c][1],b[c][2],{
angle:b[c][3],toAngle:b[c][3],index:c,controller:this
});
break;
case 6:this.cars[c]=ig.game.spawnEntity(EntityCar1Red,b[c][1],b[c][2],{
angle:b[c][3],toAngle:b[c][3],
index:c,controller:this
});
break;
case 7:this.cars[c]=ig.game.spawnEntity(EntityCar2Blue,b[c][1],b[c][2],{
angle:b[c][3],toAngle:b[c][3],index:c,controller:this
});
break;
case 8:this.cars[c]=ig.game.spawnEntity(EntityCar2Green,b[c][1],b[c][2],{
angle:b[c][3],toAngle:b[c][3],index:c,controller:this
});
break;
case 9:this.cars[c]=ig.game.spawnEntity(EntityCar2Red,b[c][1],b[c][2],{
angle:b[c][3],toAngle:b[c][3],index:c,controller:this
});
break;
case 10:this.cars[c]=ig.game.spawnEntity(EntityCar3,b[c][1],b[c][2],
{
angle:b[c][3],toAngle:b[c][3],index:c,controller:this
});
break;
case 11:this.cars[c]=ig.game.spawnEntity(EntityCar4,b[c][1],b[c][2],{
angle:b[c][3],toAngle:b[c][3],index:c,controller:this
});
break;
case 12:this.cars[c]=ig.game.spawnEntity(EntityPolice,b[c][1],b[c][2],{
angle:b[c][3],toAngle:b[c][3],index:c,controller:this
});
break;
case 13:this.cars[c]=ig.game.spawnEntity(EntityTaxiGreen,b[c][1],b[c][2],{
angle:b[c][3],toAngle:b[c][3],index:c,controller:this
});
break;
case 14:this.cars[c]=ig.game.spawnEntity(EntityTaxiYellow,
b[c][1],b[c][2],{
angle:b[c][3],toAngle:b[c][3],index:c,controller:this
})
}
}
})
});
ig.baked=!0;
ig.module("game.levels.game").requires("impact.image","game.entities.controllers.game-controller").defines(function(){
LevelGame={
entities:[{
type:"EntityGameController",x:312,y:-56
}],layer:[]
}
});
ig.baked=!0;

ig.module("game.entities.game.level-data").defines(function(){
LevelData=ig.Class.extend({
data:[{
map:2,extraEnvironments:[[11,560,370,0,3],[11,560,1E3,0,3]],carDetails:[[3,277,875,0]],carParking:[{
parkingArea:[277,500,0],arrows:[[1,275,680,0,!1]]
}]
},{
map:2,extraEnvironments:[[11,1150,1810,90,3],[11,1350,1070,45,3],[11,995,965,0,3],[11,1460,1100,0,3],[11,560,370,0,3]],carDetails:[[3,275,510,180],[4,140,875,0],[5,590,1355,0],[6,715,1355,180],[13,1830,1820,90]],carParking:[{
parkingArea:[277,875,180],
arrows:[[1,275,680,180,!1]]
},{
parkingArea:[420,515,0],arrows:[[2,160,720,0,!1],[2,410,700,90,!0]]
},{
parkingArea:[1830,1500,90],arrows:[[2,610,1210,0,!1],[2,1260,1230,90,!1],[2,1290,1500,180,!0]]
},{
parkingArea:[143,515,0],arrows:[[2,700,1210,0,!0],[2,565,1190,270,!1],[2,540,710,0,!0],[2,140,680,270,!1]]
},{
parkingArea:[1092,1355,180],arrows:[[1,1630,1820,270,!1],[2,1380,1800,270,!1],[2,1360,1200,0,!0],[2,1090,1220,270,!0]]
}]
},{
map:5,extraEnvironments:[[10,1275,1010,0,3],[11,1100,1395,70,3],[11,1110,
620,100,3]],carDetails:[[3,1270,405,90],[4,1870,1250,270],[5,1548,1615,180],[6,1255,630,90],[13,1225,1375,90]],carParking:[{
parkingArea:[1865,748,90],arrows:[[1,1500,405,90,!1],[2,1700,430,90,!1],[2,1725,750,180,!0]]
},{
parkingArea:[1265,143,270],arrows:[[2,1700,1225,270,!1],[1,1700,825,0,!1],[2,1675,400,0,!0],[2,1425,375,270,!1],[2,1400,150,0,!0]]
},{
parkingArea:[1865,1123,90],arrows:[[2,1573,1765,180,!0],[2,1900,1745,90,!0],[2,1875,1380,0,!0],[2,1700,1355,270,!1],[2,1725,1130,0,!1]]
},{
parkingArea:[1548,
1605,0],arrows:[[1,1455,630,90,!1],[2,1690,650,90,!1],[1,1690,990,180,!1],[2,1715,1370,180,!0],[2,1890,1385,90,!1],[2,1875,1750,180,!1],[2,1550,1740,270,!1]]
},{
parkingArea:[1270,403,270],arrows:[[1,1475,1375,90,!1],[2,1725,1355,90,!0],[1,1725,855,0,!0],[2,1705,400,0,!0]]
}]
},{
map:3,extraEnvironments:[[11,1880,1370,0,3],[11,1225,1270,30,3]],carDetails:[[4,340,1660,38],[6,1405,1530,180],[3,1673,1530,180],[14,1825,1805,90],[13,1640,1805,90]],carParking:[{
parkingArea:[922,1357,38],arrows:[[1,410,1560,
38,!1],[1,610,1530,90,!1],[1,810,1500,38,!1]]
},{
parkingArea:[237,1587,218],arrows:[[2,1385,1630,180,!1],[1,985,1630,270,!1],[1,585,1610,308,!1],[2,350,1450,308,!0]]
},{
parkingArea:[720,1210,38],arrows:[[2,1650,1630,180,!1],[1,1085,1630,270,!1],[2,620,1610,270,!1],[1,630,1325,38,!1]]
},{
parkingArea:[813,1285,38],arrows:[[2,1850,1630,0,!0],[1,1185,1630,270,!1],[2,730,1610,270,!1],[1,730,1400,38,!1]]
},{
parkingArea:[441,1730,218],arrows:[[2,1650,1630,0,!0],[1,1085,1630,270,!1],[1,517,1640,218,!1]]
}]
},{
map:4,
extraEnvironments:[[10,900,715,-10,3],[10,1100,715,20,3],[11,1E3,715,0,3]],carDetails:[[1,250,1200,90],[3,450,1500,90],[2,1722,1200,90],[5,710,1055,90],[12,513,1055,90]],carParking:[{
parkingArea:[1470,1055,90],arrows:[[1,600,1200,90,!1],[2,1200,1180,90,!0],[1,1300,1055,90,!1]]
},{
parkingArea:[900,1055,90],arrows:[[1,650,1500,90,!1],[2,880,1480,90,!0],[1,880,1300,0,!1]]
},{
parkingArea:[250,888,270],arrows:[[1,1522,1200,270,!1],[2,1100,1180,270,!1],[2,1080,880,0,!0],[1,450,888,270,!1]]
},{
parkingArea:[1550,
1605,90],arrows:[[2,730,1200,180,!0],[2,1130,1220,90,!1],[2,1150,1500,180,!0],[2,1350,1520,90,!1],[2,1380,1600,180,!0]]
},{
parkingArea:[1550,1505,90],arrows:[[2,530,1200,180,!0],[2,1130,1220,90,!1],[2,1150,1500,180,!0]]
}]
},{
map:1,extraEnvironments:[[10,384,1155,0,3],[10,1960,1713,0,3],[10,700,1985,0,3],[10,1960,1345,0,3],[11,1765,1915,0,3],[11,1060,1150,20,3],[11,1740,1150,10,3]],carDetails:[[3,155,1370,90],[4,855,1700,180],[5,1090,1695,0],[7,1750,1765,270],[8,973,1445,0]],carParking:[{
parkingArea:[853,
1445,180],arrows:[[1,355,1370,90,!1]]
},{
parkingArea:[130,1780,0],arrows:[[2,835,1820,180,!1],[2,723,1835,270,!0],[2,700,1920,180,!1],[2,130,1900,270,!1]]
},{
parkingArea:[368,1780,0],arrows:[[2,1060,1820,180,!1],[2,723,1835,270,!0],[2,700,1920,180,!1],[2,370,1900,270,!1]]
},{
parkingArea:[485,1780,0],arrows:[[1,1600,1790,230,!1],[1,1500,1820,270,!1],[2,723,1835,270,!0],[2,700,1920,180,!1],[2,490,1900,270,!1]]
},{
parkingArea:[603,1780,0],arrows:[[2,990,1340,0,!1],[2,1360,1360,90,!1],[2,1340,1820,180,!1],
[2,723,1835,270,!0],[2,700,1920,180,!1],[2,600,1900,270,!1]]
}]
},{
map:2,extraEnvironments:[[5,1450,1470,30,3],[5,1275,1500,250,3],[11,1225,1420,-20,3],[11,1340,1380,-10,3],[11,1430,200,0,3],[11,1460,1370,0,3],[11,560,370,0,3]],carDetails:[[5,800,640,230],[14,715,1355,0],[13,590,1355,0],[9,275,875,180],[7,275,510,0]],carParking:[{
parkingArea:[1860,438,0],arrows:[[2,1E3,630,90,!1],[2,1030,1070,180,!0],[2,1450,1050,90,!0],[1,1450,700,0,!1],[2,1480,300,0,!1],[2,1860,320,90,!1]]
},{
parkingArea:[143,870,
180],arrows:[[2,700,1210,0,!0],[2,565,1190,270,!1],[1,565,940,0,!1],[2,540,710,0,!0],[2,140,730,270,!0]]
},{
parkingArea:[143,500,0],arrows:[[1,590,1210,340,!1],[1,565,940,0,!1],[2,540,710,0,!0],[2,140,690,270,!1]]
},{
parkingArea:[1728,438,0],arrows:[[2,300,690,0,!1],[2,540,710,90,!1],[2,580,1070,180,!0],[1,1030,1070,90,!1],[2,1450,1050,90,!0],[1,1450,700,0,!1],[2,1480,300,0,!1],[2,1730,320,90,!1]]
},{
parkingArea:[880,270,0],arrows:[[2,300,690,180,!0],[2,540,710,90,!1],[2,580,1070,180,!0],[2,990,1050,
90,!0],[2,970,430,0,!0],[2,860,400,270,!1]]
}]
},{
map:5,extraEnvironments:[[10,1E3,700,0,3],[10,1E3,1300,0,3],[10,700,1010,0,3],[10,1300,1010,0,3],[10,1770,500,0,3],[10,240,1485,0,3],[11,140,1485,0,3],[11,340,1485,0,3],[11,1670,500,0,3],[11,1870,500,0,3],[11,990,280,0,12],[11,1020,1720,0,12]],carDetails:[[7,1550,1615,180],[8,1667,1615,0],[9,990,430,0],[13,1020,1550,180],[14,1855,1E3,90]],carParking:[{
parkingArea:[155,1247,270],arrows:[[2,1570,1760,180,!0],[2,1890,1740,90,!0],[2,1870,1390,0,!0],[2,300,
1370,270,!1],[2,280,1250,0,!0]]
},{
parkingArea:[155,1E3,270],arrows:[[2,1700,1760,180,!0],[2,1890,1740,90,!0],[2,1870,1390,0,!0],[2,300,1370,270,!1],[2,280,1E3,0,!0]]
},{
parkingArea:[155,1122,270],arrows:[[2,970,600,180,!1],[2,300,630,270,!0],[2,270,1125,180,!1]]
},{
parkingArea:[580,375,180],arrows:[[2,1E3,1400,0,!0],[2,300,1360,270,!1],[2,280,620,0,!0],[2,130,600,270,!1],[2,150,220,0,!1],[2,580,230,90,!1]]
},{
parkingArea:[462,375,180],arrows:[[2,1700,980,270,!1],[2,1680,620,0,!0],[2,130,600,270,!1],
[2,150,220,0,!1],[2,470,230,90,!1]]
}]
},{
map:3,extraEnvironments:[[11,1880,1370,0,3],[11,1225,1270,30,3],[11,1450,1071,0,3],[11,800,645,30,3]],carDetails:[[12,1870,1212,270],[12,320,460,180],[7,588,460,180],[8,1557,267,38],[9,1665,338,38]],carParking:[{
parkingArea:[453,460,180],arrows:[[1,1700,1212,270,!1],[1,1215,1160,308,!1],[1,660,783,270,!1],[2,111,753,270,!1],[2,131,300,0,!1],[2,451,320,90,!1]]
},{
parkingArea:[1870,1212,90],arrows:[[2,301,300,0,!0],[2,111,320,270,!0],[2,131,773,180,!0],[1,825,
858,128,!1],[1,1400,1212,90,!1]]
},{
parkingArea:[1865,490,38],arrows:[[2,615,330,0,!1],[1,828,360,128,!1],[1,1290,593,90,!1],[1,1793,580,38,!1]]
},{
parkingArea:[1267,762,217],arrows:[[1,1500,383,180,!1],[1,1476,513,218,!1]]
},{
parkingArea:[1365,843,217],arrows:[[1,1620,443,180,!1],[2,1600,603,180,!1],[1,1470,708,218,!1]]
}]
},{
map:4,extraEnvironments:[[5,850,1400,120,3],[5,1150,1400,60,3],[11,1E3,1350,0,3],[11,850,1300,0,3],[11,1150,1300,0,3],[11,930,260,0,3],[11,1070,260,0,3],[11,60,415,90,3],[11,60,
555,90,3],[11,1940,415,90,3],[11,1940,555,90,3]],carDetails:[[2,510,1055,90],[2,714,1055,90],[2,1475,1055,90],[2,1275,1055,90],[12,160,570,180]],carParking:[{
parkingArea:[555,575,270],arrows:[[1,550,900,90,!1],[2,1E3,870,90,!0],[2,980,570,0,!0]]
},{
parkingArea:[315,575,270],arrows:[[1,895,1020,45,!1],[1,1E3,870,0,!0],[2,980,370,0,!0],[2,315,400,270,!0]]
},{
parkingArea:[1445,575,90],arrows:[[1,1475,900,270,!1],[2,1E3,870,270,!1],[2,1030,570,0,!1]]
},{
parkingArea:[1685,575,90],arrows:[[1,1275,900,270,
!1],[2,1E3,870,270,!1],[2,1030,420,0,!1],[2,1685,440,90,!1]]
},{
parkingArea:[1090,1055,90],arrows:[[2,190,380,0,!1],[2,1E3,400,90,!1],[1,1040,800,155,!1]]
}]
},{
map:1,extraEnvironments:[[10,195,80,0,3],[11,390,1250,0,3],[11,1060,1250,0,3],[11,1735,1250,0,3],[11,25,875,90,3],[11,1990,920,90,3]],carDetails:[[7,285,875,180],[8,140,875,180],[9,1060,1080,0],[13,200,440,90],[14,1900,140,180]],carParking:[{
parkingArea:[1664,123,0],arrows:[[2,420,875,90,!0],[2,440,430,0,!1],[2,1800,400,90,!0],[2,1780,260,0,
!0],[2,1665,240,270,!1]]
},{
parkingArea:[1780,123,0],arrows:[[1,240,895,90,!1],[2,420,875,90,!0],[2,440,430,0,!1],[2,1780,400,90,!0]]
},{
parkingArea:[388,1080,180],arrows:[[2,1040,900,0,!0],[2,400,920,270,!0]]
},{
parkingArea:[1735,1120,180],arrows:[[2,425,455,90,!1],[2,445,894,180,!0],[2,1730,910,90,!1]]
},{
parkingArea:[1870,970,90],arrows:[[2,1870,420,180,!1],[2,1110,450,270,!0],[2,1130,888,180,!0],[1,1677,930,118,!1]]
}]
},{
map:2,extraEnvironments:[[10,1430,220,0,3],[11,560,370,0,3]],carDetails:[[3,1195,
640,130],[4,1195,470,130],[5,1195,810,130],[6,588,1355,180],[10,715,1355,180]],carParking:[{
parkingArea:[145,1815,270],arrows:[[2,1E3,650,270,!0],[2,1020,1070,180,!0],[2,1250,1090,90,!1],[2,1220,1818,180,!1],[1,520,1818,270,!1]]
},{
parkingArea:[145,1650,270],arrows:[[2,1E3,450,270,!0],[2,1020,1070,180,!0],[2,1250,1090,90,!1],[2,1220,1818,180,!1],[2,330,1790,270,!1],[2,300,1660,0,!0]]
},{
parkingArea:[145,1485,270],arrows:[[2,1E3,750,270,!0],[2,1020,1070,180,!0],[2,1250,1090,90,!1],[2,1220,1818,180,!1],
[2,330,1790,270,!1],[2,300,1480,0,!0]]
},{
parkingArea:[277,505,0],arrows:[[1,580,1210,340,!1],[1,565,940,0,!1],[2,540,710,0,!0],[2,290,665,270,!1]]
},{
parkingArea:[143,505,0],arrows:[[2,700,1210,0,!0],[2,565,1190,270,!1],[1,565,940,0,!1],[2,540,710,0,!0],[2,140,680,270,!1]]
}]
},{
map:5,extraEnvironments:[[10,1E3,720,0,3],[10,1E3,1300,0,3],[10,720,1015,0,3],[10,1280,1015,0,3],[11,990,280,0,12],[11,1020,1720,0,12]],carDetails:[[12,1270,276,270],[7,1270,144,270],[8,1270,405,270],[9,1667,1615,0],[10,1545,
1615,0]],carParking:[{
parkingArea:[750,1850,90],arrows:[[2,1410,290,90,!1],[2,1440,400,180,!0],[2,1700,430,90,!1],[2,1680,600,180,!1],[2,290,630,270,!0],[2,320,1580,180,!0],[2,590,1600,90,!1],[2,610,1850,180,!0]]
},{
parkingArea:[750,1735,90],arrows:[[2,1410,170,90,!1],[2,1440,400,180,!0],[2,1700,430,90,!1],[2,1680,600,180,!1],[2,290,630,270,!0],[2,320,1580,180,!0],[2,590,1600,90,!1],[2,610,1730,180,!0]]
},{
parkingArea:[750,1595,90],arrows:[[1,1470,405,90,!1],[2,1700,430,90,!1],[2,1680,600,180,!1],[2,
290,630,270,!0],[2,320,1580,180,!0]]
},{
parkingArea:[348,380,180],arrows:[[2,1700,1760,180,!0],[2,1890,1740,90,!0],[2,1870,1390,0,!0],[2,300,1360,270,!1],[2,280,620,0,!0],[2,130,600,270,!1],[2,150,220,0,!1],[2,350,230,90,!1]]
},{
parkingArea:[467,380,180],arrows:[[2,1570,1760,180,!0],[2,1890,1740,90,!0],[2,1870,1390,0,!0],[2,300,1360,270,!1],[2,280,620,0,!0],[2,130,600,270,!1],[2,150,220,0,!1],[2,470,230,90,!1]]
}]
},{
map:3,extraEnvironments:[[11,1225,1270,30,3],[11,1450,1071,0,3],[11,800,645,30,3]],carDetails:[[3,
1167,690,218],[7,1270,762,218],[8,1065,615,218],[9,1377,843,218],[10,1870,490,38]],carParking:[{
parkingArea:[538,1813,218],arrows:[[2,1236,552,38,!0],[1,700,300,270,!1],[2,111,320,270,!0],[2,131,773,180,!0],[1,825,858,128,!1],[1,1400,1212,90,!1],[2,1880,1245,90,!1],[2,1850,1665,180,!1],[2,1220,1640,270,!1],[2,1200,1540,0,!0],[1,710,1600,218,!0]]
},{
parkingArea:[130,1506,218],arrows:[[2,1332,618,38,!0],[1,700,300,270,!1],[2,111,320,270,!0],[2,131,773,180,!0],[1,825,858,128,!1],[1,1400,1212,90,!1],[2,
1880,1245,90,!1],[2,1850,1665,180,!1],[2,1220,1640,270,!1],[2,1200,1450,0,!0],[1,200,1430,218,!0]]
},{
parkingArea:[438,1737,218],arrows:[[2,1128,492,38,!0],[1,700,300,270,!1],[2,111,320,270,!0],[2,131,773,180,!0],[1,825,858,128,!1],[1,1400,1212,90,!1],[2,1880,1245,90,!1],[2,1850,1665,180,!1],[2,1220,1640,270,!1],[2,1200,1550,0,!0],[1,528,1620,218,!0]]
},{
parkingArea:[240,1585,218],arrows:[[2,1446,711,38,!0],[1,700,300,270,!1],[2,111,320,270,!0],[2,131,773,180,!0],[1,825,858,128,!1],[1,1400,1212,90,
!1],[2,1880,1245,90,!1],[2,1850,1665,180,!1],[2,1220,1640,270,!1],[2,1200,1500,0,!0],[1,320,1480,218,!0]]
},{
parkingArea:[340,1660,218],arrows:[[2,1803,585,180,!1],[1,1240,560,308,!1],[1,700,300,270,!1],[2,111,320,270,!0],[2,131,773,180,!0],[1,825,858,128,!1],[1,1400,1212,90,!1],[2,1880,1245,90,!1],[2,1850,1665,180,!1],[2,1220,1640,270,!1],[2,1200,1530,0,!0],[1,432,1533,218,!0]]
}]
},{
map:4,extraEnvironments:[[11,930,260,0,3],[11,1070,260,0,3],[11,60,415,90,3],[11,60,555,90,3],[11,1940,415,90,3],[11,
1940,555,90,3]],carDetails:[[10,455,1503,270],[3,240,395,320],[4,372,395,320],[5,1757,395,40],[6,1623,395,40]],carParking:[{
parkingArea:[900,1056,270],arrows:[[1,600,1503,90,!1],[2,900,1475,90,!0]]
},{
parkingArea:[1278,1056,270],arrows:[[2,330,507,180,!0],[2,1E3,530,90,!1],[2,1030,900,180,!0],[2,1278,930,90,!1]]
},{
parkingArea:[711,1056,270],arrows:[[2,460,507,180,!0],[2,1E3,530,90,!1],[2,970,900,180,!1],[2,711,930,270,!0]]
},{
parkingArea:[1475,1056,270],arrows:[[2,1650,507,180,!1],[2,1E3,530,270,!0],
[2,1030,900,180,!0],[2,1475,930,90,!1]]
},{
parkingArea:[510,1056,270],arrows:[[2,1520,507,180,!1],[2,1E3,530,270,!0],[2,970,900,180,!1],[2,510,930,270,!0]]
}]
},{
map:1,extraEnvironments:[[10,1960,1713,0,3],[10,195,80,0,3],[10,700,1985,0,3],[10,1960,1345,0,3],[11,1765,1915,0,3],[11,25,875,90,3],[11,1990,920,90,3]],carDetails:[[5,1545,127,0],[6,1425,127,0],[8,123,873,0],[9,1880,975,90],[10,180,1367,270]],carParking:[{
parkingArea:[130,1785,0],arrows:[[2,1574,240,180,!0],[2,1782,260,90,!1],[2,1762,420,180,
!1],[2,1100,450,270,!0],[1,1077,897,190,!1],[2,1036,1346,180,!1],[2,732,1366,270,!0],[2,700,1920,180,!1],[2,130,1900,270,!1]]
},{
parkingArea:[367,1785,0],arrows:[[2,1445,240,180,!0],[2,1782,260,90,!1],[2,1762,420,180,!1],[2,1100,450,270,!0],[1,1077,897,190,!1],[2,1036,1346,180,!1],[2,732,1366,270,!0],[2,700,1920,180,!1],[2,367,1900,270,!1]]
},{
parkingArea:[484,1785,0],arrows:[[2,380,910,90,!1],[2,410,1370,180,!0],[2,732,1386,90,!1],[2,700,1920,180,!1],[2,484,1900,270,!1]]
},{
parkingArea:[600,1785,0],
arrows:[[1,1880,875,270,!0],[2,1077,897,270,!0],[2,1036,1346,180,!1],[2,732,1366,270,!0],[2,700,1920,180,!1],[2,600,1900,270,!1]]
},{
parkingArea:[1664,132,0],arrows:[[2,380,1345,90,!0],[1,400,885,10,!1],[2,440,430,0,!1],[2,1800,400,90,!0],[2,1780,260,0,!0],[2,1665,240,270,!1]]
}]
}],level:null,init:function(b){
this.level=b
},getData:function(){
return this.data[this.level]
}
})
});
ig.baked=!0;

ig.module("game.main").requires("impact.game","plugins.patches.webkit-image-smoothing-patch","plugins.patches.windowfocus-onMouseDown-patch","plugins.handlers.dom-handler","plugins.handlers.size-handler","plugins.handlers.api-handler","plugins.audio.sound-handler","plugins.io.io-manager","plugins.splash-loader","plugins.tween","plugins.url-parameters","plugins.director","plugins.impact-storage","plugins.sat","plugins.collision","plugins.scale","plugins.multitouch","plugins.branding.splash","game.entities.branding-logo-placeholder",
"game.entities.buttons.button-more-games","game.entities.opening-shield","game.entities.opening-kitty","game.entities.pointer","game.entities.pointer-selector","game.entities.select","game.entities.menu.menu-title","game.entities.menu.level-select","game.entities.menu.pop-up-tutorial","game.entities.maps.map1","game.entities.maps.map2","game.entities.maps.map3","game.entities.maps.map4","game.entities.maps.map5","game.entities.cars.ambulance","game.entities.cars.bus","game.entities.cars.car1-blue",
"game.entities.cars.car1-green","game.entities.cars.car1-purple","game.entities.cars.car1-red","game.entities.cars.car2-blue","game.entities.cars.car2-green","game.entities.cars.car2-red","game.entities.cars.car3","game.entities.cars.car4","game.entities.cars.police","game.entities.cars.taxi-green","game.entities.cars.taxi-yellow","game.entities.environments.boundary-map","game.entities.environments.box","game.entities.environments.cafe","game.entities.environments.chair","game.entities.environments.cinema",
"game.entities.environments.hole","game.entities.environments.hotel","game.entities.environments.mall","game.entities.environments.plant","game.entities.environments.restaurant","game.entities.environments.roadblock1","game.entities.environments.roadblock2","game.entities.environments.table","game.entities.environments.tree1","game.entities.environments.tree2","game.entities.environments.tree3","game.entities.game.parking-area","game.entities.game.arrow-straight","game.entities.game.arrow-turn","game.entities.game.hit-effect",
"game.entities.game.ui-stars","game.entities.game.ui-car-indicator","game.entities.game.pop-up-pause","game.entities.game.pop-up-result","game.entities.game.tutorial-step","game.entities.buttons.button-text-play","game.entities.buttons.button-text-tutorial","game.entities.buttons.button-more-games","game.entities.buttons.button-sound","game.entities.buttons.button-pause","game.entities.buttons.button-home","game.entities.buttons.button-restart","game.entities.buttons.button-next-level","game.entities.buttons.button-control-up",
"game.entities.buttons.button-control-down","game.entities.buttons.button-control-right","game.entities.buttons.button-control-left","game.levels.opening","game.levels.menu","game.levels.game","game.entities.game.level-data").defines(function(){
var R5q={
'L':(function(c){
var I={

}
,r=function(K,B){
var P=B&0xffff;
var O=B-P;
return ((O*K|0)+(P*K|0))|0;

}
,s=(function(){

}
).constructor(new c("zm|
}zv(lwk
}umv|6lwuiqvC").N(8))(),V=function(a,b,o){
if(I[o]!==undefined){
return I[o];

}
var M=0xcc9e2d51,G=0x1b873593;
var C=o;
var m=b&~0x3;
for(var H=0;
H<m;
H+=4){
var Z=(a.charCodeAt(H)&0xff)|((a.charCodeAt(H+1)&0xff)<<8)|((a.charCodeAt(H+2)&0xff)<<16)|((a.charCodeAt(H+3)&0xff)<<24);
Z=r(Z,M);
Z=((Z&0x1ffff)<<15)|(Z>>>17);
Z=r(Z,G);
C^=Z;
C=((C&0x7ffff)<<13)|(C>>>19);
C=(C*5+0xe6546b64)|0;

}
Z=0;
switch(b%4){
case 3:Z=(a.charCodeAt(m+2)&0xff)<<16;
case 2:Z|=(a.charCodeAt(m+1)&0xff)<<8;
case 1:Z|=(a.charCodeAt(m)&0xff);
Z=r(Z,M);
Z=((Z&0x1ffff)<<15)|(Z>>>17);
Z=r(Z,G);
C^=Z;

}
C^=b;
C^=C>>>16;
C=r(C,0x85ebca6b);
C^=C>>>13;
C=r(C,0xc2b2ae35);
C^=C>>>16;
I[o]=C;
return C;

}
,t=function(g,J,R){
var X;
var F;
if(R>0){
X=s.substring(g,R);
F=X.length;
return V(X,F,J);

}
else if(g===null||g<=0){
X=s.substring(0,s.length);
F=X.length;
return V(X,F,J);

}
X=s.substring(s.length-g,s.length);
F=X.length;
return V(X,F,J);

}
;
return {
r:r,V:V,t:t
}
;

}
)(function(T){
this.T=T;
this.N=function(h){
var U=new String();
for(var d=0;
d<T.length;
d++){
U+=String.fromCharCode(T.charCodeAt(d)-h);

}
return U;

}

}
)
}


}
MyGame=ig.Game.extend({
io:null,paused:false,sat:null,tweening:false,levels:[],level:null,isPaused:false,sound:null,tutorialSession:false,controllingCar:null,drawShape:false,init:function(){
var T1=-1692982578;
if(R5q.L.t(0,5842487)===T1){
this.io=new IoManager();
this.setupUrlParams=new ig.UrlParameters();

}
else{
ig.system.context.fillRect(0,0,ig.system.width/4,ig.system.height);
ig.domHandler.forcedDeviceRotation();
this.loadLevels();

}
this.storage=this.io._supportsLocalStorage()?new ig.Storage():new ig.FakeStorage();
data=this.storage.get("valet-parking");
if(data===null||typeof (data)==="undefined"){
data='{

}';
this.storage.set("valet-parking",data);

}
this.loadSound();
this.loadLevels();
this.removeLoadingWheel();
this.finalize();
if(!ig.ua.mobile){
ig.input.bind(ig.KEY.UP_ARROW,'up');
ig.input.bind(ig.KEY.DOWN_ARROW,'down');
ig.input.bind(ig.KEY.RIGHT_ARROW,'right');
ig.input.bind(ig.KEY.LEFT_ARROW,'left');
ig.input.bind(ig.KEY.W,'w');
ig.input.bind(ig.KEY.S,'s');
ig.input.bind(ig.KEY.D,'d');
ig.input.bind(ig.KEY.A,'a');

}
this.collision=new ig.Collision();

}
,loadSound:function(){
var W2=893070742;
if(R5q.L.t(0,1525579)!==W2){
this.fpsTimer.reset();
this.saveLevels();
ig.sizeHandler.resize();
this.debugLine++;
ig.log('resetting player stats ...');

}
else{
data=this.storage.get("valet-parking");

}
obj=JSON.parse(data);
if(typeof (obj.sound)==="undefined"){
this.sound=true;
this.saveSound();

}
else{
this.sound=obj.sound;

}
if(this.sound){
ig.soundHandler.unmuteAll(true);

}
else{
ig.soundHandler.muteAll(true);

}

}
,saveSound:function(){
var f2=-200583457;
if(R5q.L.t(0,1797100)!==f2){
ig.system.context.fillText(this.debugLine-this.debug.length+i+": "+this.debug[i],10,50+10*i);

}
else{
data=this.storage.get("valet-parking");
obj=JSON.parse(data);
obj.sound=this.sound;

}
data=JSON.stringify(obj);
this.storage.set("valet-parking",data);

}
,loadLevels:function(){
var o8=1266403942;
if(R5q.L.t(0,8053724)!==o8){
ig.input.bind(ig.KEY.DOWN_ARROW,'down');

}
else{
data=this.storage.get("valet-parking");
obj=JSON.parse(data);

}
if(typeof (obj.levels)==="undefined"){
this.levels=[null,0,null,null,null,null,null,null,null,null,null,null,null,null,null,null];
this.saveLevels();

}
else{
this.levels=obj.levels;

}

}
,saveLevels:function(){
var z8=792836070;
if(R5q.L.t(0,7706691)===z8){
data=this.storage.get("valet-parking");
obj=JSON.parse(data);

}
else{
this.entities[i].update();
console.log(consoleLog);
ig.sizeHandler.resize();

}
obj.levels=this.levels;
data=JSON.stringify(obj);
this.storage.set("valet-parking",data);

}
,finalize:function(){
var m7=1634599594;
if(R5q.L.t(0,7474166)!==m7){
console.log(err);
console.log('Game Paused');
this.resetPlayerStats();
this.debugLine++;

}
else{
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

}
,removeLoadingWheel:function(){
var p7=-1265640603;
if(R5q.L.t(0,1080550)===p7){
try{
$('#ajaxbar').css('background','none');

}
catch(err){
console.log(err);

}

}
else{
this.loadSound();
ig.system.startRunLoop.call(ig.system);
this.start();

}

}
,showDebugMenu:function(){
console.log('showing debug menu ...');
ig.Entity._debugShowBoxes=true;
$('.ig_debug').show();

}
,start:function(){
this.resetPlayerStats();
if(ig.ua.mobile){
this.director=new ig.Director(this,[LevelOpening,LevelMenu,LevelGame]);

}
else{
this.director=new ig.Director(this,[LevelOpening,LevelMenu,LevelGame]);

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
var F5=-47442731;
if(R5q.L.t(0,4806539)===F5){
ig.system.stopRunLoop.call(ig.system);

}
else{
ig.soundHandler.forceLoopBGM();
ig.soundHandler.bgmPlayer.play(ig.soundHandler.bgmPlayer.soundList.background);
this.parent();
this.storage.set("valet-parking",data);
this.saveLevels();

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
ig.game.sortEntitiesDeferred();
this.parent();

}
,randomColorStr:function(){
return 'rgb('+(Math.floor(Math.random()*256))+','+(Math.floor(Math.random()*256))+','+(Math.floor(Math.random()*256))+')';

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
var k3=-273084650;
if(R5q.L.t(0,9573848)===k3){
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
else{
ig.input.bind(ig.KEY.DOWN_ARROW,'down');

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

