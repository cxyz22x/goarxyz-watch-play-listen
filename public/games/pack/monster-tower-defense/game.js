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
},Menu:{
BtnPlay:"PLAY",BtnSettings:"SETTINGS",BtnMoreGames:"MORE GAMES"
},Settings:{
Title:"SETTINGS"
},Tutorial:{
Title:"Tutorial",
Question:"Start the tutorial?",Tutorial1:"Wave Progress\nShows time elapsed in the game",Tutorial2:"Health Bar\nDon't let this empty out!",Tutorial3:"Energy Bar\nEnergy available for creating monsters",Tutorial4:"Drag and drop onto green tiles to create monster",Tutorial5:"The balls are coming... Ready?",Ok:"OK",Next:"NEXT",Yes:"YES",No:"NO"
},Game:{
Level:"LEVEL",Ready:"READY !"
},Pause:{
BtnResume:"RESUME",BtnRestart:"RESTART",BtnSettings:"SETTINGS",BtnMenu:"MENU"
},Result:{
BtnRestart:"RESTART",BtnNext:"NEXT",
BtnLevels:"LEVELS",BtnMenu:"MENU"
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
function d(b,s,p){
if(p===c&&1===b.nodeType)if(p="data-"+s.replace(rc,"-$1").toLowerCase(),p=b.getAttribute(p),"string"==typeof p){
try{
p="true"===p?!0:"false"===p?!1:"null"===p?null:+p+""===p?+p:sc.test(p)?f.parseJSON(p):p
}catch(U){

}f.data(b,s,p)
}else p=c;
return p
}function e(b){
for(var s in b)if(!("data"===s&&f.isEmptyObject(b[s]))&&"toJSON"!==s)return!1;
return!0
}function j(){
return!1
}function m(){
return!0
}function q(b){
return!b||!b.parentNode||11===b.parentNode.nodeType
}function r(b,
s){
do b=b[s];
while(b&&1!==b.nodeType);
return b
}function g(b,s,c){
s=s||0;
if(f.isFunction(s))return f.grep(b,function(b,u){
return!!s.call(b,u,b)===c
});
if(s.nodeType)return f.grep(b,function(b){
return b===s===c
});
if("string"==typeof s){
var U=f.grep(b,function(b){
return 1===b.nodeType
});
if(uc.test(s))return f.filter(s,U,!c);
s=f.filter(s,U)
}return f.grep(b,function(b){
return 0<=f.inArray(b,s)===c
})
}function l(b){
var s=tb.split("|");
b=b.createDocumentFragment();
if(b.createElement)for(;
s.length;
)b.createElement(s.pop());

return b
}function n(b,s){
if(1===s.nodeType&&f.hasData(b)){
var c,U,d;
U=f._data(b);
var g=f._data(s,U),x=U.events;
if(x)for(c in delete g.handle,g.events={

},x){
U=0;
for(d=x[c].length;
U<d;
U++)f.event.add(s,c,x[c][U])
}g.data&&(g.data=f.extend({

},g.data))
}
}function t(b,s){
var c;
1===s.nodeType&&(s.clearAttributes&&s.clearAttributes(),s.mergeAttributes&&s.mergeAttributes(b),c=s.nodeName.toLowerCase(),"object"===c?(s.parentNode&&(s.outerHTML=b.outerHTML),f.support.html5Clone&&b.innerHTML&&!f.trim(s.innerHTML)&&
(s.innerHTML=b.innerHTML)):"input"===c&&ub.test(b.type)?(s.defaultChecked=s.checked=b.checked,s.value!==b.value&&(s.value=b.value)):"option"===c?s.selected=b.defaultSelected:"input"===c||"textarea"===c?s.defaultValue=b.defaultValue:"script"===c&&s.text!==b.text&&(s.text=b.text),s.removeAttribute(f.expando))
}function v(b){
return"undefined"!=typeof b.getElementsByTagName?b.getElementsByTagName("*"):"undefined"!=typeof b.querySelectorAll?b.querySelectorAll("*"):[]
}function y(b){
ub.test(b.type)&&(b.defaultChecked=
b.checked)
}function A(b,c){
if(c in b)return c;
for(var p=c.charAt(0).toUpperCase()+c.slice(1),f=c,d=vb.length;
d--;
)if(c=vb[d]+p,c in b)return c;
return f
}function C(b,c){
return b=c||b,"none"===f.css(b,"display")||!f.contains(b.ownerDocument,b)
}function G(b,c){
for(var p,d,g=[],E=0,x=b.length;
E<x;
E++)p=b[E],p.style&&(g[E]=f._data(p,"olddisplay"),c?(!g[E]&&"none"===p.style.display&&(p.style.display=""),""===p.style.display&&C(p)&&(g[E]=f._data(p,"olddisplay",da(p.nodeName)))):(d=N(p,"display"),!g[E]&&
"none"!==d&&f._data(p,"olddisplay",d)));
for(E=0;
E<x;
E++)if(p=b[E],p.style&&(!c||"none"===p.style.display||""===p.style.display))p.style.display=c?g[E]||"":"none";
return b
}function B(b,c,p){
return(b=vc.exec(c))?Math.max(0,b[1]-(p||0))+(b[2]||"px"):c
}function D(b,c,p,d){
c=p===(d?"border":"content")?4:"width"===c?1:0;
for(var g=0;
4>c;
c+=2)"margin"===p&&(g+=f.css(b,p+ea[c],!0)),d?("content"===p&&(g-=parseFloat(N(b,"padding"+ea[c]))||0),"margin"!==p&&(g-=parseFloat(N(b,"border"+ea[c]+"Width"))||0)):(g+=
parseFloat(N(b,"padding"+ea[c]))||0,"padding"!==p&&(g+=parseFloat(N(b,"border"+ea[c]+"Width"))||0));
return g
}function Z(b,c,p){
var d="width"===c?b.offsetWidth:b.offsetHeight,g=!0,E=f.support.boxSizing&&"border-box"===f.css(b,"boxSizing");
if(0>=d||null==d){
d=N(b,c);
if(0>d||null==d)d=b.style[c];
if(wa.test(d))return d;
g=E&&(f.support.boxSizingReliable||d===b.style[c]);
d=parseFloat(d)||0
}return d+D(b,c,p||(E?"border":"content"),g)+"px"
}function da(b){
if(Va[b])return Va[b];
var c=f("<"+b+">").appendTo(z.body),
p=c.css("display");
c.remove();
if("none"===p||""===p){
la=z.body.appendChild(la||f.extend(z.createElement("iframe"),{
frameBorder:0,width:0,height:0
}));
if(!ma||!la.createElement)ma=(la.contentWindow||la.contentDocument).document,ma.write("<!doctype html><html><body>"),ma.close();
c=ma.body.appendChild(ma.createElement(b));
p=N(c,"display");
z.body.removeChild(la)
}return Va[b]=p,p
}function H(b,c,p,d){
var g;
if(f.isArray(c))f.each(c,function(c,s){
p||wc.test(b)?d(b,s):H(b+"["+("object"==typeof s?c:"")+"]",
s,p,d)
});
else if(!p&&"object"===f.type(c))for(g in c)H(b+"["+g+"]",c[g],p,d);
else d(b,c)
}function wb(b){
return function(c,p){
"string"!=typeof c&&(p=c,c="*");
var d,g,E=c.toLowerCase().split(fa),x=0,e=E.length;
if(f.isFunction(p))for(;
x<e;
x++)d=E[x],(g=/^\+/.test(d))&&(d=d.substr(1)||"*"),d=b[d]=b[d]||[],d[g?"unshift":"push"](p)
}
}function xa(b,s,p,f,d,g){
d=d||s.dataTypes[0];
g=g||{

};
g[d]=!0;
var x;
d=b[d];
for(var e=0,l=d?d.length:0,j=b===Wa;
e<l&&(j||!x);
e++)x=d[e](s,p,f),"string"==typeof x&&(!j||g[x]?x=
c:(s.dataTypes.unshift(x),x=xa(b,s,p,f,x,g)));
return(j||!x)&&!g["*"]&&(x=xa(b,s,p,f,"*",g)),x
}function xb(b,s){
var p,d,g=f.ajaxSettings.flatOptions||{

};
for(p in s)s[p]!==c&&((g[p]?b:d||(d={

}))[p]=s[p]);
d&&f.extend(!0,b,d)
}function yb(){
try{
return new b.XMLHttpRequest
}catch(u){

}
}function zb(){
return setTimeout(function(){
ya=c
},0),ya=f.now()
}function Ab(b,c,p){
var d,g=0,E=za.length,x=f.Deferred().always(function(){
delete e.elem
}),e=function(){
for(var c=ya||zb(),c=Math.max(0,l.startTime+l.duration-c),
s=1-(c/l.duration||0),p=0,f=l.tweens.length;
p<f;
p++)l.tweens[p].run(s);
return x.notifyWith(b,[l,s,c]),1>s&&f?c:(x.resolveWith(b,[l]),!1)
},l=x.promise({
elem:b,props:f.extend({

},c),opts:f.extend(!0,{
specialEasing:{

}
},p),originalProperties:c,originalOptions:p,startTime:ya||zb(),duration:p.duration,tweens:[],createTween:function(c,s){
var p=f.Tween(b,l.opts,c,s,l.opts.specialEasing[c]||l.opts.easing);
return l.tweens.push(p),p
},stop:function(c){
for(var s=0,p=c?l.tweens.length:0;
s<p;
s++)l.tweens[s].run(1);

return c?x.resolveWith(b,[l,c]):x.rejectWith(b,[l,c]),this
}
});
c=l.props;
p=l.opts.specialEasing;
var j,n,m,t;
for(d in c)if(j=f.camelCase(d),n=p[j],m=c[d],f.isArray(m)&&(n=m[1],m=c[d]=m[0]),d!==j&&(c[j]=m,delete c[d]),(t=f.cssHooks[j])&&"expand"in t)for(d in m=t.expand(m),delete c[j],m)d in c||(c[d]=m[d],p[d]=n);
else p[j]=n;
for(;
g<E;
g++)if(d=za[g].call(l,b,c,l.opts))return d;
var v=l;
f.each(c,function(b,u){
for(var c=(ra[b]||[]).concat(ra["*"]),s=0,p=c.length;
s<p&&!c[s].call(v,b,u);
s++);

});
return f.isFunction(l.opts.start)&&
l.opts.start.call(b,l),f.fx.timer(f.extend(e,{
anim:l,queue:l.opts.queue,elem:b
})),l.progress(l.opts.progress).done(l.opts.done,l.opts.complete).fail(l.opts.fail).always(l.opts.always)
}function O(b,c,p,f,d){
return new O.prototype.init(b,c,p,f,d)
}function Aa(b,c){
var p,f={
height:b
},d=0;
for(c=c?1:0;
4>d;
d+=2-c)p=ea[d],f["margin"+p]=f["padding"+p]=b;
return c&&(f.opacity=f.width=b),f
}function Bb(b){
return f.isWindow(b)?b:9===b.nodeType?b.defaultView||b.parentWindow:!1
}var Cb,Ba,z=b.document,yc=b.location,
zc=b.navigator,Ac=b.jQuery,Bc=b.$,Db=Array.prototype.push,Y=Array.prototype.slice,Eb=Array.prototype.indexOf,Cc=Object.prototype.toString,Xa=Object.prototype.hasOwnProperty,Ya=String.prototype.trim,f=function(b,c){
return new f.fn.init(b,c,Cb)
},Ca=/[\-+]?(?:\d*\.|)\d+(?:[eE][\-+]?\d+|)/.source,Dc=/\S/,fa=/\s+/,Ec=/^[\s\uFEFF\xA0]+|[\s\uFEFF\xA0]+$/g,Fc=/^(?:[^#<]*(<[\w\W]+>)[^>]*$|#([\w\-]*)$)/,Fb=/^<(\w+)\s*\/?>(?:<\/\1>|)$/,Gc=/^[\],:{

}\s]*$/,Hc=/(?:^|:|,)(?:\s*\[)+/g,Ic=/\\(?:["\\\/bfnrt]|u[\da-fA-F]{
4
})/g,
Jc=/"[^"\\\r\n]*"|true|false|null|-?(?:\d\d*\.|)\d+(?:[eE][\-+]?\d+|)/g,Kc=/^-ms-/,Lc=/-([\da-z])/gi,Mc=function(b,c){
return(c+"").toUpperCase()
},Da=function(){
z.addEventListener?(z.removeEventListener("DOMContentLoaded",Da,!1),f.ready()):"complete"===z.readyState&&(z.detachEvent("onreadystatechange",Da),f.ready())
},Gb={

};
f.fn=f.prototype={
constructor:f,init:function(b,s,p){
var d,g;
if(!b)return this;
if(b.nodeType)return this.context=this[0]=b,this.length=1,this;
if("string"==typeof b){
"<"===b.charAt(0)&&
">"===b.charAt(b.length-1)&&3<=b.length?d=[null,b,null]:d=Fc.exec(b);
if(d&&(d[1]||!s)){
if(d[1])return s=s instanceof f?s[0]:s,g=s&&s.nodeType?s.ownerDocument||s:z,b=f.parseHTML(d[1],g,!0),Fb.test(d[1])&&f.isPlainObject(s)&&this.attr.call(b,s,!0),f.merge(this,b);
if((s=z.getElementById(d[2]))&&s.parentNode){
if(s.id!==d[2])return p.find(b);
this.length=1;
this[0]=s
}return this.context=z,this.selector=b,this
}return!s||s.jquery?(s||p).find(b):this.constructor(s).find(b)
}return f.isFunction(b)?p.ready(b):
(b.selector!==c&&(this.selector=b.selector,this.context=b.context),f.makeArray(b,this))
},selector:"",jquery:"1.8.2",length:0,size:function(){
return this.length
},toArray:function(){
return Y.call(this)
},get:function(b){
return null==b?this.toArray():0>b?this[this.length+b]:this[b]
},pushStack:function(b,c,p){
b=f.merge(this.constructor(),b);
return b.prevObject=this,b.context=this.context,"find"===c?b.selector=this.selector+(this.selector?" ":"")+p:c&&(b.selector=this.selector+"."+c+"("+p+")"),b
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
return this.pushStack(f.map(this,function(c,p){
return b.call(c,p,c)
}))
},end:function(){
return this.prevObject||this.constructor(null)
},push:Db,sort:[].sort,splice:[].splice
};

f.fn.init.prototype=f.fn;
f.extend=f.fn.extend=function(){
var b,s,p,d,g,e,x=arguments[0]||{

},l=1,j=arguments.length,n=!1;
"boolean"==typeof x&&(n=x,x=arguments[1]||{

},l=2);
"object"!=typeof x&&!f.isFunction(x)&&(x={

});
for(j===l&&(x=this,--l);
l<j;
l++)if(null!=(b=arguments[l]))for(s in b)p=x[s],d=b[s],x!==d&&(n&&d&&(f.isPlainObject(d)||(g=f.isArray(d)))?(g?(g=!1,e=p&&f.isArray(p)?p:[]):e=p&&f.isPlainObject(p)?p:{

},x[s]=f.extend(n,e,d)):d!==c&&(x[s]=d));
return x
};
f.extend({
noConflict:function(u){
return b.$===
f&&(b.$=Bc),u&&b.jQuery===f&&(b.jQuery=Ac),f
},isReady:!1,readyWait:1,holdReady:function(b){
b?f.readyWait++:f.ready(!0)
},ready:function(b){
if(!(!0===b?--f.readyWait:f.isReady)){
if(!z.body)return setTimeout(f.ready,1);
f.isReady=!0;
!0!==b&&0<--f.readyWait||(Ba.resolveWith(z,[f]),f.fn.trigger&&f(z).trigger("ready").off("ready"))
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
return null==b?String(b):Gb[Cc.call(b)]||"object"
},isPlainObject:function(b){
if(!b||"object"!==f.type(b)||b.nodeType||f.isWindow(b))return!1;
try{
if(b.constructor&&!Xa.call(b,"constructor")&&!Xa.call(b.constructor.prototype,"isPrototypeOf"))return!1
}catch(s){
return!1
}for(var p in b);
return p===c||Xa.call(b,p)
},isEmptyObject:function(b){
for(var c in b)return!1;
return!0
},error:function(b){
throw Error(b);

},parseHTML:function(b,c,p){
var d;
return!b||"string"!=typeof b?null:
("boolean"==typeof c&&(p=c,c=0),c=c||z,(d=Fb.exec(b))?[c.createElement(d[1])]:(d=f.buildFragment([b],c,p?null:[]),f.merge([],(d.cacheable?f.clone(d.fragment):d.fragment).childNodes)))
},parseJSON:function(u){
if(!u||"string"!=typeof u)return null;
u=f.trim(u);
if(b.JSON&&b.JSON.parse)return b.JSON.parse(u);
if(Gc.test(u.replace(Ic,"@").replace(Jc,"]").replace(Hc,"")))return(new Function("return "+u))();
f.error("Invalid JSON: "+u)
},parseXML:function(u){
var s,p;
if(!u||"string"!=typeof u)return null;
try{
b.DOMParser?
(p=new DOMParser,s=p.parseFromString(u,"text/xml")):(s=new ActiveXObject("Microsoft.XMLDOM"),s.async="false",s.loadXML(u))
}catch(d){
s=c
}return(!s||!s.documentElement||s.getElementsByTagName("parsererror").length)&&f.error("Invalid XML: "+u),s
},noop:function(){

},globalEval:function(u){
u&&Dc.test(u)&&(b.execScript||function(u){
b.eval.call(b,u)
})(u)
},camelCase:function(b){
return b.replace(Kc,"ms-").replace(Lc,Mc)
},nodeName:function(b,c){
return b.nodeName&&b.nodeName.toLowerCase()===c.toLowerCase()
},
each:function(b,s,p){
var d,g=0,l=b.length,x=l===c||f.isFunction(b);
if(p)if(x)for(d in b){
if(!1===s.apply(b[d],p))break
}else for(;
g<l&&!1!==s.apply(b[g++],p);
);
else if(x)for(d in b){
if(!1===s.call(b[d],d,b[d]))break
}else for(;
g<l&&!1!==s.call(b[g],g,b[g++]);
);
return b
},trim:Ya&&!Ya.call("\ufeff\u00a0")?function(b){
return null==b?"":Ya.call(b)
}:function(b){
return null==b?"":(b+"").replace(Ec,"")
},makeArray:function(b,c){
var p,d=c||[];
return null!=b&&(p=f.type(b),null==b.length||"string"===p||"function"===
p||"regexp"===p||f.isWindow(b)?Db.call(d,b):f.merge(d,b)),d
},inArray:function(b,c,p){
var d;
if(c){
if(Eb)return Eb.call(c,b,p);
d=c.length;
for(p=p?0>p?Math.max(0,d+p):p:0;
p<d;
p++)if(p in c&&c[p]===b)return p
}return-1
},merge:function(b,s){
var p=s.length,d=b.length,f=0;
if("number"==typeof p)for(;
f<p;
f++)b[d++]=s[f];
else for(;
s[f]!==c;
)b[d++]=s[f++];
return b.length=d,b
},grep:function(b,c,p){
var d,f=[],g=0,x=b.length;
for(p=!!p;
g<x;
g++)d=!!c(b[g],g),p!==d&&f.push(b[g]);
return f
},map:function(b,s,p){
var d,
g,l=[],x=0,e=b.length;
if(b instanceof f||e!==c&&"number"==typeof e&&(0<e&&b[0]&&b[e-1]||0===e||f.isArray(b)))for(;
x<e;
x++)d=s(b[x],x,p),null!=d&&(l[l.length]=d);
else for(g in b)d=s(b[g],g,p),null!=d&&(l[l.length]=d);
return l.concat.apply([],l)
},guid:1,proxy:function(b,s){
var p,d,g;
return"string"==typeof s&&(p=b[s],s=b,b=p),f.isFunction(b)?(d=Y.call(arguments,2),g=function(){
return b.apply(s,d.concat(Y.call(arguments)))
},g.guid=b.guid=b.guid||f.guid++,g):c
},access:function(b,s,p,d,g,l,x){
var e,j=null==
p,n=0,m=b.length;
if(p&&"object"==typeof p){
for(n in p)f.access(b,s,n,p[n],1,l,d);
g=1
}else if(d!==c){
e=x===c&&f.isFunction(d);
j&&(e?(e=s,s=function(b,u,c){
return e.call(f(b),c)
}):(s.call(b,d),s=null));
if(s)for(;
n<m;
n++)s(b[n],p,e?d.call(b[n],n,s(b[n],p)):d,x);
g=1
}return g?b:j?s.call(b):m?s(b[0],p):l
},now:function(){
return(new Date).getTime()
}
});
f.ready.promise=function(u){
if(!Ba)if(Ba=f.Deferred(),"complete"===z.readyState)setTimeout(f.ready,1);
else if(z.addEventListener)z.addEventListener("DOMContentLoaded",
Da,!1),b.addEventListener("load",f.ready,!1);
else{
z.attachEvent("onreadystatechange",Da);
b.attachEvent("onload",f.ready);
var c=!1;
try{
c=null==b.frameElement&&z.documentElement
}catch(p){

}c&&c.doScroll&&function tc(){
if(!f.isReady){
try{
c.doScroll("left")
}catch(b){
return setTimeout(tc,50)
}f.ready()
}
}()
}return Ba.promise(u)
};
f.each("Boolean Number String Function Array Date RegExp Object".split(" "),function(b,c){
Gb["[object "+c+"]"]=c.toLowerCase()
});
Cb=f(z);
var Hb={

};
f.Callbacks=function(b){
var s;
if("string"==
typeof b){
if(!(s=Hb[b])){
s=b;
var p=Hb[s]={

};
s=(f.each(s.split(fa),function(b,u){
p[u]=!0
}),p)
}
}else s=f.extend({

},b);
b=s;
var d,g,l,x,e,j,n=[],m=!b.once&&[],t=function(c){
d=b.memory&&c;
g=!0;
j=x||0;
x=0;
e=n.length;
for(l=!0;
n&&j<e;
j++)if(!1===n[j].apply(c[0],c[1])&&b.stopOnFalse){
d=!1;
break
}l=!1;
n&&(m?m.length&&t(m.shift()):d?n=[]:v.disable())
},v={
add:function(){
if(n){
var c=n.length;
(function xc(c){
f.each(c,function(c,s){
var p=f.type(s);
"function"===p&&(!b.unique||!v.has(s))?n.push(s):s&&s.length&&"string"!==
p&&xc(s)
})
})(arguments);
l?e=n.length:d&&(x=c,t(d))
}return this
},remove:function(){
return n&&f.each(arguments,function(b,u){
for(var c;
-1<(c=f.inArray(u,n,c));
)n.splice(c,1),l&&(c<=e&&e--,c<=j&&j--)
}),this
},has:function(b){
return-1<f.inArray(b,n)
},empty:function(){
return n=[],this
},disable:function(){
return n=m=d=c,this
},disabled:function(){
return!n
},lock:function(){
return m=c,d||v.disable(),this
},locked:function(){
return!m
},fireWith:function(b,u){
return u=u||[],u=[b,u.slice?u.slice():u],n&&(!g||m)&&
(l?m.push(u):t(u)),this
},fire:function(){
return v.fireWith(this,arguments),this
},fired:function(){
return!!g
}
};
return v
};
f.extend({
Deferred:function(b){
var c=[["resolve","done",f.Callbacks("once memory"),"resolved"],["reject","fail",f.Callbacks("once memory"),"rejected"],["notify","progress",f.Callbacks("memory")]],p="pending",d={
state:function(){
return p
},always:function(){
return g.done(arguments).fail(arguments),this
},then:function(){
var b=arguments;
return f.Deferred(function(u){
f.each(c,function(c,
s){
var p=s[0],d=b[c];
g[s[1]](f.isFunction(d)?function(){
var b=d.apply(this,arguments);
b&&f.isFunction(b.promise)?b.promise().done(u.resolve).fail(u.reject).progress(u.notify):u[p+"With"](this===g?u:this,[b])
}:u[p])
});
b=null
}).promise()
},promise:function(b){
return null!=b?f.extend(b,d):d
}
},g={

};
return d.pipe=d.then,f.each(c,function(b,u){
var f=u[2],l=u[3];
d[u[1]]=f.add;
l&&f.add(function(){
p=l
},c[b^1][2].disable,c[2][2].lock);
g[u[0]]=f.fire;
g[u[0]+"With"]=f.fireWith
}),d.promise(g),b&&b.call(g,g),g
},
when:function(b){
var c=0,p=Y.call(arguments),d=p.length,g=1!==d||b&&f.isFunction(b.promise)?d:0,l=1===g?b:f.Deferred(),x=function(b,u,c){
return function(s){
u[b]=this;
c[b]=1<arguments.length?Y.call(arguments):s;
c===e?l.notifyWith(u,c):--g||l.resolveWith(u,c)
}
},e,j,n;
if(1<d){
e=Array(d);
j=Array(d);
for(n=Array(d);
c<d;
c++)p[c]&&f.isFunction(p[c].promise)?p[c].promise().done(x(c,n,p)).fail(l.reject).progress(x(c,j,e)):--g
}return g||l.resolveWith(n,p),l.promise()
}
});
var Nc=f,Za,M,Ea,ga,Fa,Ga,Q,ha,Ha,$a,
sa,Ib,J=z.createElement("div");
J.setAttribute("className","t");
J.innerHTML="  <link/><table></table><a href='/a'>a</a><input type='checkbox'/>";
Ea=J.getElementsByTagName("*");
ga=J.getElementsByTagName("a")[0];
ga.style.cssText="top:1px;
float:left;
opacity:.5";
if(!Ea||!Ea.length)Za={

};
else{
Fa=z.createElement("select");
Ga=Fa.appendChild(z.createElement("option"));
Q=J.getElementsByTagName("input")[0];
M={
leadingWhitespace:3===J.firstChild.nodeType,tbody:!J.getElementsByTagName("tbody").length,htmlSerialize:!!J.getElementsByTagName("link").length,
style:/top/.test(ga.getAttribute("style")),hrefNormalized:"/a"===ga.getAttribute("href"),opacity:/^0.5/.test(ga.style.opacity),cssFloat:!!ga.style.cssFloat,checkOn:"on"===Q.value,optSelected:Ga.selected,getSetAttribute:"t"!==J.className,enctype:!!z.createElement("form").enctype,html5Clone:"<:nav></:nav>"!==z.createElement("nav").cloneNode(!0).outerHTML,boxModel:"CSS1Compat"===z.compatMode,submitBubbles:!0,changeBubbles:!0,focusinBubbles:!1,deleteExpando:!0,noCloneEvent:!0,inlineBlockNeedsLayout:!1,
shrinkWrapBlocks:!1,reliableMarginRight:!0,boxSizingReliable:!0,pixelPosition:!1
};
Q.checked=!0;
M.noCloneChecked=Q.cloneNode(!0).checked;
Fa.disabled=!0;
M.optDisabled=!Ga.disabled;
try{
delete J.test
}catch(Pd){
M.deleteExpando=!1
}!J.addEventListener&&J.attachEvent&&J.fireEvent&&(J.attachEvent("onclick",Ib=function(){
M.noCloneEvent=!1
}),J.cloneNode(!0).fireEvent("onclick"),J.detachEvent("onclick",Ib));
Q=z.createElement("input");
Q.value="t";
Q.setAttribute("type","radio");
M.radioValue="t"===Q.value;
Q.setAttribute("checked",
"checked");
Q.setAttribute("name","t");
J.appendChild(Q);
ha=z.createDocumentFragment();
ha.appendChild(J.lastChild);
M.checkClone=ha.cloneNode(!0).cloneNode(!0).lastChild.checked;
M.appendChecked=Q.checked;
ha.removeChild(Q);
ha.appendChild(J);
if(J.attachEvent)for($a in{
submit:!0,change:!0,focusin:!0
})Ha="on"+$a,(sa=Ha in J)||(J.setAttribute(Ha,"return;
"),sa="function"==typeof J[Ha]),M[$a+"Bubbles"]=sa;
Za=(f(function(){
var u,c,p,d,f=z.getElementsByTagName("body")[0];
f&&(u=z.createElement("div"),u.style.cssText=
"visibility:hidden;
border:0;
width:0;
height:0;
position:static;
top:0;
margin-top:1px",f.insertBefore(u,f.firstChild),c=z.createElement("div"),u.appendChild(c),c.innerHTML="<table><tr><td></td><td>t</td></tr></table>",p=c.getElementsByTagName("td"),p[0].style.cssText="padding:0;
margin:0;
border:0;
display:none",sa=0===p[0].offsetHeight,p[0].style.display="",p[1].style.display="none",M.reliableHiddenOffsets=sa&&0===p[0].offsetHeight,c.innerHTML="",c.style.cssText="box-sizing:border-box;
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
M.boxSizing=4===c.offsetWidth,M.doesNotIncludeMarginInBodyOffset=1!==f.offsetTop,b.getComputedStyle&&(M.pixelPosition="1%"!==(b.getComputedStyle(c,null)||{

}).top,M.boxSizingReliable="4px"===(b.getComputedStyle(c,null)||{
width:"4px"
}).width,d=z.createElement("div"),d.style.cssText=c.style.cssText="padding:0;
margin:0;
border:0;
display:block;
overflow:hidden;
",d.style.marginRight=d.style.width="0",c.style.width="1px",c.appendChild(d),M.reliableMarginRight=!parseFloat((b.getComputedStyle(d,null)||{

}).marginRight)),
"undefined"!=typeof c.style.zoom&&(c.innerHTML="",c.style.cssText="padding:0;
margin:0;
border:0;
display:block;
overflow:hidden;
width:1px;
padding:1px;
display:inline;
zoom:1",M.inlineBlockNeedsLayout=3===c.offsetWidth,c.style.display="block",c.style.overflow="visible",c.innerHTML="<div></div>",c.firstChild.style.width="5px",M.shrinkWrapBlocks=3!==c.offsetWidth,u.style.zoom=1),f.removeChild(u))
}),ha.removeChild(J),Ea=ga=Fa=Ga=Q=ha=J=null,M)
}Nc.support=Za;
var sc=/(?:\{
[\s\S]*\
}|\[[\s\S]*\])$/,rc=/([A-Z])/g;

f.extend({
cache:{

},deletedIds:[],uuid:0,expando:"jQuery"+(f.fn.jquery+Math.random()).replace(/\D/g,""),noData:{
embed:!0,object:"clsid:D27CDB6E-AE6D-11cf-96B8-444553540000",applet:!0
},hasData:function(b){
return b=b.nodeType?f.cache[b[f.expando]]:b[f.expando],!!b&&!e(b)
},data:function(b,s,p,d){
if(f.acceptData(b)){
var g,l,x=f.expando,e="string"==typeof s,j=b.nodeType,n=j?f.cache:b,m=j?b[x]:b[x]&&x;
if(m&&n[m]&&(d||n[m].data)||!(e&&p===c)){
m||(j?b[x]=m=f.deletedIds.pop()||f.guid++:m=x);
n[m]||(n[m]={

},
j||(n[m].toJSON=f.noop));
if("object"==typeof s||"function"==typeof s)d?n[m]=f.extend(n[m],s):n[m].data=f.extend(n[m].data,s);
return g=n[m],d||(g.data||(g.data={

}),g=g.data),p!==c&&(g[f.camelCase(s)]=p),e?(l=g[s],null==l&&(l=g[f.camelCase(s)])):l=g,l
}
}
},removeData:function(b,c,p){
if(f.acceptData(b)){
var d,g,l,x=b.nodeType,j=x?f.cache:b,n=x?b[f.expando]:f.expando;
if(j[n]){
if(c&&(d=p?j[n]:j[n].data)){
f.isArray(c)||(c in d?c=[c]:(c=f.camelCase(c),c in d?c=[c]:c=c.split(" ")));
g=0;
for(l=c.length;
g<l;
g++)delete d[c[g]];

if(!(p?e:f.isEmptyObject)(d))return
}if(p||!(delete j[n].data,!e(j[n])))x?f.cleanData([b],!0):f.support.deleteExpando||j!=j.window?delete j[n]:j[n]=null
}
}
},_data:function(b,c,p){
return f.data(b,c,p,!0)
},acceptData:function(b){
var c=b.nodeName&&f.noData[b.nodeName.toLowerCase()];
return!c||!0!==c&&b.getAttribute("classid")===c
}
});
f.fn.extend({
data:function(b,s){
var p,g,l,e,x,j=this[0],n=0,m=null;
if(b===c){
if(this.length&&(m=f.data(j),1===j.nodeType&&!f._data(j,"parsedAttrs"))){
l=j.attributes;
for(x=l.length;
n<
x;
n++)e=l[n].name,e.indexOf("data-")||(e=f.camelCase(e.substring(5)),d(j,e,m[e]));
f._data(j,"parsedAttrs",!0)
}return m
}return"object"==typeof b?this.each(function(){
f.data(this,b)
}):(p=b.split(".",2),p[1]=p[1]?"."+p[1]:"",g=p[1]+"!",f.access(this,function(s){
if(s===c)return m=this.triggerHandler("getData"+g,[p[0]]),m===c&&j&&(m=f.data(j,b),m=d(j,b,m)),m===c&&p[1]?this.data(p[0]):m;
p[1]=s;
this.each(function(){
var c=f(this);
c.triggerHandler("setData"+g,p);
f.data(this,b,s);
c.triggerHandler("changeData"+
g,p)
})
},null,s,1<arguments.length,null,!1))
},removeData:function(b){
return this.each(function(){
f.removeData(this,b)
})
}
});
f.extend({
queue:function(b,c,p){
var d;
if(b)return c=(c||"fx")+"queue",d=f._data(b,c),p&&(!d||f.isArray(p)?d=f._data(b,c,f.makeArray(p)):d.push(p)),d||[]
},dequeue:function(b,c){
c=c||"fx";
var p=f.queue(b,c),d=p.length,g=p.shift(),l=f._queueHooks(b,c),x=function(){
f.dequeue(b,c)
};
"inprogress"===g&&(g=p.shift(),d--);
g&&("fx"===c&&p.unshift("inprogress"),delete l.stop,g.call(b,x,l));

!d&&l&&l.empty.fire()
},_queueHooks:function(b,c){
var p=c+"queueHooks";
return f._data(b,p)||f._data(b,p,{
empty:f.Callbacks("once memory").add(function(){
f.removeData(b,c+"queue",!0);
f.removeData(b,p,!0)
})
})
}
});
f.fn.extend({
queue:function(b,s){
var p=2;
return"string"!=typeof b&&(s=b,b="fx",p--),arguments.length<p?f.queue(this[0],b):s===c?this:this.each(function(){
var c=f.queue(this,b,s);
f._queueHooks(this,b);
"fx"===b&&"inprogress"!==c[0]&&f.dequeue(this,b)
})
},dequeue:function(b){
return this.each(function(){
f.dequeue(this,
b)
})
},delay:function(b,c){
return b=f.fx?f.fx.speeds[b]||b:b,c=c||"fx",this.queue(c,function(c,s){
var d=setTimeout(c,b);
s.stop=function(){
clearTimeout(d)
}
})
},clearQueue:function(b){
return this.queue(b||"fx",[])
},promise:function(b,s){
var p,d=1,g=f.Deferred(),l=this,x=this.length,e=function(){
--d||g.resolveWith(l,[l])
};
"string"!=typeof b&&(s=b,b=c);
for(b=b||"fx";
x--;
)(p=f._data(l[x],b+"queueHooks"))&&p.empty&&(d++,p.empty.add(e));
return e(),g.promise(s)
}
});
var aa,Jb,Kb,Lb=/[\t\r\n]/g,Oc=/\r/g,Pc=/^(?:button|input)$/i,
Qc=/^(?:button|input|object|select|textarea)$/i,Rc=/^a(?:rea|)$/i,Mb=/^(?:autofocus|autoplay|async|checked|controls|defer|disabled|hidden|loop|multiple|open|readonly|required|scoped|selected)$/i,Nb=f.support.getSetAttribute;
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
}catch(s){

}
})
},addClass:function(b){
var c,p,d,g,l,x,e;
if(f.isFunction(b))return this.each(function(c){
f(this).addClass(b.call(this,c,this.className))
});
if(b&&"string"==typeof b){
c=b.split(fa);
p=0;
for(d=this.length;
p<d;
p++)if(g=this[p],1===g.nodeType)if(!g.className&&1===c.length)g.className=b;
else{
l=" "+g.className+" ";
x=0;
for(e=c.length;
x<e;
x++)0>l.indexOf(" "+c[x]+" ")&&(l+=c[x]+" ");
g.className=f.trim(l)
}
}return this
},removeClass:function(b){
var s,
p,d,g,l,e,j;
if(f.isFunction(b))return this.each(function(c){
f(this).removeClass(b.call(this,c,this.className))
});
if(b&&"string"==typeof b||b===c){
s=(b||"").split(fa);
e=0;
for(j=this.length;
e<j;
e++)if(d=this[e],1===d.nodeType&&d.className){
p=(" "+d.className+" ").replace(Lb," ");
g=0;
for(l=s.length;
g<l;
g++)for(;
0<=p.indexOf(" "+s[g]+" ");
)p=p.replace(" "+s[g]+" "," ");
d.className=b?f.trim(p):""
}
}return this
},toggleClass:function(b,c){
var p=typeof b,d="boolean"==typeof c;
return f.isFunction(b)?this.each(function(p){
f(this).toggleClass(b.call(this,
p,this.className,c),c)
}):this.each(function(){
if("string"===p)for(var g,l=0,e=f(this),j=c,n=b.split(fa);
g=n[l++];
)j=d?j:!e.hasClass(g),e[j?"addClass":"removeClass"](g);
else if("undefined"===p||"boolean"===p)this.className&&f._data(this,"__className__",this.className),this.className=this.className||!1===b?"":f._data(this,"__className__")||""
})
},hasClass:function(b){
b=" "+b+" ";
for(var c=0,p=this.length;
c<p;
c++)if(1===this[c].nodeType&&0<=(" "+this[c].className+" ").replace(Lb," ").indexOf(b))return!0;

return!1
},val:function(b){
var s,p,d,g=this[0];
if(arguments.length)return d=f.isFunction(b),this.each(function(p){
var g,l=f(this);
if(1===this.nodeType&&(d?g=b.call(this,p,l.val()):g=b,null==g?g="":"number"==typeof g?g+="":f.isArray(g)&&(g=f.map(g,function(b){
return null==b?"":b+""
})),s=f.valHooks[this.type]||f.valHooks[this.nodeName.toLowerCase()],!s||!("set"in s)||s.set(this,g,"value")===c))this.value=g
});
if(g)return s=f.valHooks[g.type]||f.valHooks[g.nodeName.toLowerCase()],s&&"get"in s&&(p=s.get(g,
"value"))!==c?p:(p=g.value,"string"==typeof p?p.replace(Oc,""):null==p?"":p)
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
var c,p,d=b.selectedIndex,g=[],l=b.options,e="select-one"===b.type;
if(0>d)return null;
b=e?d:0;
for(p=e?d+1:l.length;
b<p;
b++)if(c=l[b],c.selected&&(f.support.optDisabled?!c.disabled:null===c.getAttribute("disabled"))&&(!c.parentNode.disabled||!f.nodeName(c.parentNode,"optgroup"))){
c=f(c).val();

if(e)return c;
g.push(c)
}return e&&!g.length&&l.length?f(l[d]).val():g
},set:function(b,c){
var p=f.makeArray(c);
return f(b).find("option").each(function(){
this.selected=0<=f.inArray(f(this).val(),p)
}),p.length||(b.selectedIndex=-1),p
}
}
},attrFn:{

},attr:function(b,s,p,d){
var g,l,e=b.nodeType;
if(b&&!(3===e||8===e||2===e)){
if(d&&f.isFunction(f.fn[s]))return f(b)[s](p);
if("undefined"==typeof b.getAttribute)return f.prop(b,s,p);
(d=1!==e||!f.isXMLDoc(b))&&(s=s.toLowerCase(),l=f.attrHooks[s]||(Mb.test(s)?Jb:
aa));
if(p!==c){
if(null===p){
f.removeAttr(b,s);
return
}return l&&"set"in l&&d&&(g=l.set(b,p,s))!==c?g:(b.setAttribute(s,p+""),p)
}return l&&"get"in l&&d&&null!==(g=l.get(b,s))?g:(g=b.getAttribute(s),null===g?c:g)
}
},removeAttr:function(b,c){
var d,g,l,e,x=0;
if(c&&1===b.nodeType)for(g=c.split(fa);
x<g.length;
x++)(l=g[x])&&(d=f.propFix[l]||l,e=Mb.test(l),e||f.attr(b,l,""),b.removeAttribute(Nb?l:d),e&&d in b&&(b[d]=!1))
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
return aa&&f.nodeName(b,"button")?aa.get(b,c):c in b?b.value:null
},set:function(b,c,d){
if(aa&&f.nodeName(b,"button"))return aa.set(b,c,d);
b.value=c
}
}
},propFix:{
tabindex:"tabIndex",readonly:"readOnly","for":"htmlFor","class":"className",maxlength:"maxLength",cellspacing:"cellSpacing",cellpadding:"cellPadding",rowspan:"rowSpan",colspan:"colSpan",
usemap:"useMap",frameborder:"frameBorder",contenteditable:"contentEditable"
},prop:function(b,s,d){
var g,l,e,x=b.nodeType;
if(b&&!(3===x||8===x||2===x))return e=1!==x||!f.isXMLDoc(b),e&&(s=f.propFix[s]||s,l=f.propHooks[s]),d!==c?l&&"set"in l&&(g=l.set(b,d,s))!==c?g:b[s]=d:l&&"get"in l&&null!==(g=l.get(b,s))?g:b[s]
},propHooks:{
tabIndex:{
get:function(b){
var s=b.getAttributeNode("tabindex");
return s&&s.specified?parseInt(s.value,10):Qc.test(b.nodeName)||Rc.test(b.nodeName)&&b.href?0:c
}
}
}
});
Jb={
get:function(b,
s){
var d,g=f.prop(b,s);
return!0===g||"boolean"!=typeof g&&(d=b.getAttributeNode(s))&&!1!==d.nodeValue?s.toLowerCase():c
},set:function(b,c,d){
var g;
return!1===c?f.removeAttr(b,d):(g=f.propFix[d]||d,g in b&&(b[g]=!0),b.setAttribute(d,d.toLowerCase())),d
}
};
Nb||(Kb={
name:!0,id:!0,coords:!0
},aa=f.valHooks.button={
get:function(b,s){
var d;
return d=b.getAttributeNode(s),d&&(Kb[s]?""!==d.value:d.specified)?d.value:c
},set:function(b,c,d){
var g=b.getAttributeNode(d);
return g||(g=z.createAttribute(d),b.setAttributeNode(g)),
g.value=c+""
}
},f.each(["width","height"],function(b,c){
f.attrHooks[c]=f.extend(f.attrHooks[c],{
set:function(b,u){
if(""===u)return b.setAttribute(c,"auto"),u
}
})
}),f.attrHooks.contenteditable={
get:aa.get,set:function(b,c,d){
""===c&&(c="false");
aa.set(b,c,d)
}
});
f.support.hrefNormalized||f.each(["href","src","width","height"],function(b,s){
f.attrHooks[s]=f.extend(f.attrHooks[s],{
get:function(b){
b=b.getAttribute(s,2);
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
var ab=/^(?:textarea|input|select)$/i,Ob=/^([^\.]*|)(?:\.(.+)|)$/,Sc=/(?:^|\s)hover(\.\S+|)\b/,Tc=/^key/,Uc=/^(?:mouse|contextmenu)|click/,Pb=/^(?:focusinfocus|focusoutblur)$/,Qb=function(b){
return f.event.special.hover?b:b.replace(Sc,"mouseenter$1 mouseleave$1")
};
f.event={
add:function(b,s,d,g,l){
var e,x,j,n,m,t,v,r,q;
if(!(3===b.nodeType||8===b.nodeType||!s||!d||!(e=f._data(b)))){
d.handler&&(v=d,d=v.handler,l=v.selector);

d.guid||(d.guid=f.guid++);
(j=e.events)||(e.events=j={

});
(x=e.handle)||(e.handle=x=function(b){
return"undefined"!=typeof f&&(!b||f.event.triggered!==b.type)?f.event.dispatch.apply(x.elem,arguments):c
},x.elem=b);
s=f.trim(Qb(s)).split(" ");
for(e=0;
e<s.length;
e++){
n=Ob.exec(s[e])||[];
m=n[1];
t=(n[2]||"").split(".").sort();
q=f.event.special[m]||{

};
m=(l?q.delegateType:q.bindType)||m;
q=f.event.special[m]||{

};
n=f.extend({
type:m,origType:n[1],data:g,handler:d,guid:d.guid,selector:l,needsContext:l&&f.expr.match.needsContext.test(l),
namespace:t.join(".")
},v);
r=j[m];
if(!r&&(r=j[m]=[],r.delegateCount=0,!q.setup||!1===q.setup.call(b,g,t,x)))b.addEventListener?b.addEventListener(m,x,!1):b.attachEvent&&b.attachEvent("on"+m,x);
q.add&&(q.add.call(b,n),n.handler.guid||(n.handler.guid=d.guid));
l?r.splice(r.delegateCount++,0,n):r.push(n);
f.event.global[m]=!0
}b=null
}
},global:{

},remove:function(b,c,d,g,l){
var e,j,n,m,t,v,r,q,y,A,z=f.hasData(b)&&f._data(b);
if(z&&(r=z.events)){
c=f.trim(Qb(c||"")).split(" ");
for(e=0;
e<c.length;
e++)if(j=Ob.exec(c[e])||
[],n=m=j[1],j=j[2],n){
q=f.event.special[n]||{

};
n=(g?q.delegateType:q.bindType)||n;
y=r[n]||[];
t=y.length;
j=j?RegExp("(^|\\.)"+j.split(".").sort().join("\\.(?:.*\\.|)")+"(\\.|$)"):null;
for(v=0;
v<y.length;
v++)A=y[v],(l||m===A.origType)&&(!d||d.guid===A.guid)&&(!j||j.test(A.namespace))&&(!g||g===A.selector||"**"===g&&A.selector)&&(y.splice(v--,1),A.selector&&y.delegateCount--,q.remove&&q.remove.call(b,A));
0===y.length&&t!==y.length&&((!q.teardown||!1===q.teardown.call(b,j,z.handle))&&f.removeEvent(b,
n,z.handle),delete r[n])
}else for(n in r)f.event.remove(b,n+c[e],d,g,!0);
f.isEmptyObject(r)&&(delete z.handle,f.removeData(b,"events",!0))
}
},customEvent:{
getData:!0,setData:!0,changeData:!0
},trigger:function(u,d,g,l){
if(!g||3!==g.nodeType&&8!==g.nodeType){
var e,j,x,n,m,t,v,r=u.type||u;
n=[];
if(!Pb.test(r+f.event.triggered)&&(0<=r.indexOf("!")&&(r=r.slice(0,-1),e=!0),0<=r.indexOf(".")&&(n=r.split("."),r=n.shift(),n.sort()),g&&!f.event.customEvent[r]||f.event.global[r]))if(u="object"==typeof u?u[f.expando]?
u:new f.Event(r,u):new f.Event(r),u.type=r,u.isTrigger=!0,u.exclusive=e,u.namespace=n.join("."),u.namespace_re=u.namespace?RegExp("(^|\\.)"+n.join("\\.(?:.*\\.|)")+"(\\.|$)"):null,n=0>r.indexOf(":")?"on"+r:"",g){
if(u.result=c,u.target||(u.target=g),d=null!=d?f.makeArray(d):[],d.unshift(u),m=f.event.special[r]||{

},!(m.trigger&&!1===m.trigger.apply(g,d))){
v=[[g,m.bindType||r]];
if(!l&&!m.noBubble&&!f.isWindow(g)){
j=m.delegateType||r;
e=Pb.test(j+r)?g:g.parentNode;
for(x=g;
e;
e=e.parentNode)v.push([e,j]),
x=e;
x===(g.ownerDocument||z)&&v.push([x.defaultView||x.parentWindow||b,j])
}for(j=0;
j<v.length&&!u.isPropagationStopped();
j++)e=v[j][0],u.type=v[j][1],(t=(f._data(e,"events")||{

})[u.type]&&f._data(e,"handle"))&&t.apply(e,d),(t=n&&e[n])&&f.acceptData(e)&&t.apply&&!1===t.apply(e,d)&&u.preventDefault();
return u.type=r,!l&&!u.isDefaultPrevented()&&(!m._default||!1===m._default.apply(g.ownerDocument,d))&&("click"!==r||!f.nodeName(g,"a"))&&f.acceptData(g)&&n&&g[r]&&("focus"!==r&&"blur"!==r||0!==u.target.offsetWidth)&&
!f.isWindow(g)&&(x=g[n],x&&(g[n]=null),f.event.triggered=r,g[r](),f.event.triggered=c,x&&(g[n]=x)),u.result
}
}else for(j in g=f.cache,g)g[j].events&&g[j].events[r]&&f.event.trigger(u,d,g[j].handle.elem,!0)
}
},dispatch:function(u){
u=f.event.fix(u||b.event);
var d,g,l,e,j,n,m=(f._data(this,"events")||{

})[u.type]||[],r=m.delegateCount,t=Y.call(arguments),v=!u.exclusive&&!u.namespace,q=f.event.special[u.type]||{

},y=[];
t[0]=u;
u.delegateTarget=this;
if(!(q.preDispatch&&!1===q.preDispatch.call(this,u))){
if(r&&
(!u.button||"click"!==u.type))for(g=u.target;
g!=this;
g=g.parentNode||this)if(!0!==g.disabled||"click"!==u.type){
e={

};
j=[];
for(d=0;
d<r;
d++)l=m[d],n=l.selector,e[n]===c&&(e[n]=l.needsContext?0<=f(n,this).index(g):f.find(n,this,null,[g]).length),e[n]&&j.push(l);
j.length&&y.push({
elem:g,matches:j
})
}m.length>r&&y.push({
elem:this,matches:m.slice(r)
});
for(d=0;
d<y.length&&!u.isPropagationStopped();
d++){
e=y[d];
u.currentTarget=e.elem;
for(g=0;
g<e.matches.length&&!u.isImmediatePropagationStopped();
g++)if(l=e.matches[g],
v||!u.namespace&&!l.namespace||u.namespace_re&&u.namespace_re.test(l.namespace))u.data=l.data,u.handleObj=l,l=((f.event.special[l.origType]||{

}).handle||l.handler).apply(e.elem,t),l!==c&&(u.result=l,!1===l&&(u.preventDefault(),u.stopPropagation()))
}return q.postDispatch&&q.postDispatch.call(this,u),u.result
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
return null==b.pageX&&null!=d.clientX&&(g=b.target.ownerDocument||z,f=g.documentElement,l=g.body,b.pageX=d.clientX+(f&&f.scrollLeft||l&&l.scrollLeft||0)-(f&&f.clientLeft||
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
return b.target||(b.target=g.srcElement||z),3===b.target.nodeType&&(b.target=b.target.parentNode),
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
f.removeEvent=z.removeEventListener?function(b,c,d){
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
var u,d=b.relatedTarget,g=b.handleObj;
if(!d||d!==this&&!f.contains(this,d))b.type=g.origType,u=g.handler.apply(this,arguments),b.type=c;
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
0===d++&&z.addEventListener(b,g,!0)
},teardown:function(){
0===--d&&z.removeEventListener(b,g,!0)
}
}
});
f.fn.extend({
on:function(b,d,g,l,e){
var n,x;
if("object"==typeof b){
"string"!=typeof d&&(g=g||d,d=c);
for(x in b)this.on(x,d,g,b[x],e);
return this
}null==g&&null==l?(l=d,g=d=c):null==l&&("string"==typeof d?(l=g,g=c):(l=g,g=d,d=c));
if(!1===l)l=j;
else if(!l)return this;
return 1===e&&(n=l,l=function(b){
return f().off(b),n.apply(this,arguments)
},l.guid=n.guid||(n.guid=f.guid++)),this.each(function(){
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
var p=(f._data(this,"lastToggle"+b.guid)||0)%g;
return f._data(this,"lastToggle"+b.guid,p+1),d.preventDefault(),c[p].apply(this,arguments)||!1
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
Tc.test(c)&&(f.event.fixHooks[c]=f.event.keyHooks);
Uc.test(c)&&(f.event.fixHooks[c]=f.event.mouseHooks)
});
var Vc=b,I=function(b,c,d,g){
d=d||[];
c=c||V;
var f,l,e,j,n=c.nodeType;
if(!b||"string"!=typeof b)return d;
if(1!==n&&9!==n)return[];
e=Ia(c);
if(!e&&!g&&(f=Wc.exec(b)))if(j=f[1])if(9===n){
l=c.getElementById(j);
if(!l||!l.parentNode)return d;
if(l.id===j)return d.push(l),d
}else{
if(c.ownerDocument&&
(l=c.ownerDocument.getElementById(j))&&Rb(c,l)&&l.id===j)return d.push(l),d
}else{
if(f[2])return na.apply(d,oa.call(c.getElementsByTagName(b),0)),d;
if((j=f[3])&&Sb&&c.getElementsByClassName)return na.apply(d,oa.call(c.getElementsByClassName(j),0)),d
}return bb(b.replace(Ja,"$1"),c,d,g,e)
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
return W(function(c){
return c=
+c,W(function(d,g){
for(var f,l=b([],d.length,c),e=l.length;
e--;
)d[f=l[e]]&&(d[f]=!(g[f]=d[f]))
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
var d,g,f,l,e,j,n;
if(e=Ub[K][b])return c?0:e.slice(0);
e=b;
j=[];
for(n=L.preFilter;
e;
){
if(!d||(g=Xc.exec(e)))g&&(e=e.slice(g[0].length)),j.push(f=[]);
d=!1;
if(g=Yc.exec(e))f.push(d=new Vb(g.shift())),e=e.slice(d.length),d.type=g[0].replace(Ja," ");
for(l in L.filter)(g=La[l].exec(e))&&
(!n[l]||(g=n[l](g,V,!0)))&&(f.push(d=new Vb(g.shift())),e=e.slice(d.length),d.type=l,d.matches=g);
if(!d)break
}return c?e.length:e?I.error(b):Ub(b,j).slice(0)
},db=function(b,c,d){
var g=c.dir,f=d&&"parentNode"===c.dir,l=Zc++;
return c.first?function(c,d,s){
for(;
c=c[g];
)if(f||1===c.nodeType)return b(c,d,s)
}:function(c,d,s){
if(s)for(;
c=c[g];
){
if((f||1===c.nodeType)&&b(c,d,s))return c
}else for(var p,e=ua+" "+l+" ",j=e+cb;
c=c[g];
)if(f||1===c.nodeType){
if((p=c[K])===j)return c.sizset;
if("string"==typeof p&&
0===p.indexOf(e)){
if(c.sizset)return c
}else{
c[K]=j;
if(b(c,d,s))return c.sizset=!0,c;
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
for(var l,e=[],j=0,n=b.length,m=null!=c;
j<n;
j++)if(l=b[j])if(!d||d(l,g,f))e.push(l),m&&c.push(j);
return e
},fb=function(b,c,d,g,f,l){
return g&&!g[K]&&(g=fb(g)),f&&!f[K]&&(f=fb(f,l)),W(function(l,e,j,n){
if(!l||!f){
var m,r,t=[],v=[],E=e.length;
if(!(r=l)){
r=c||"*";
var q=
j.nodeType?[j]:j,y=[];
m=0;
for(var A=q.length;
m<A;
m++)I(r,q[m],y,l);
r=y
}q=b&&(l||!c)?Na(r,t,b,j,n):r;
y=d?f||(l?b:E||g)?[]:e:q;
d&&d(q,y,j,n);
if(g){
r=Na(y,v);
g(r,[],j,n);
for(j=r.length;
j--;
)if(m=r[j])y[v[j]]=!(q[v[j]]=m)
}if(l)for(j=b&&y.length;
j--;
){
if(m=y[j])l[t[j]]=!(e[t[j]]=m)
}else y=Na(y===e?y.splice(E,y.length):y),f?f(null,e,y,n):na.apply(e,y)
}
})
},gb=function(b){
var c,d,g,f=b.length,l=L.relative[b[0].type];
d=l||L.relative[" "];
for(var e=l?1:0,j=db(function(b){
return b===c
},d,!0),n=db(function(b){
return-1<
Wb.call(c,b)
},d,!0),m=[function(b,d,g){
return!l&&(g||d!==Oa)||((c=d).nodeType?j(b,d,g):n(b,d,g))
}];
e<f;
e++)if(d=L.relative[b[e].type])m=[db(eb(m),d)];
else{
d=L.filter[b[e].type].apply(null,b[e].matches);
if(d[K]){
for(g=++e;
g<f&&!L.relative[b[g].type];
g++);
return fb(1<e&&eb(m),1<e&&b.slice(0,e-1).join("").replace(Ja,"$1"),d,e<g&&gb(b.slice(e,g)),g<f&&gb(b=b.slice(g)),g<f&&b.join(""))
}m.push(d)
}return eb(m)
},bb=function(b,c,d,g,f){
var l,e,j,n,m=Ma(b);
if(!g&&1===m.length){
e=m[0]=m[0].slice(0);
if(2<e.length&&
"ID"===(j=e[0]).type&&9===c.nodeType&&!f&&L.relative[e[1].type]){
c=L.find.ID(j.matches[0].replace(ja,""),c,f)[0];
if(!c)return d;
b=b.slice(e.shift().length)
}for(l=La.POS.test(b)?-1:e.length-1;
0<=l;
l--){
j=e[l];
if(L.relative[n=j.type])break;
if(n=L.find[n])if(g=n(j.matches[0].replace(ja,""),hb.test(e[0].type)&&c.parentNode||c,f)){
e.splice(l,1);
b=g.length&&e.join("");
if(!b)return na.apply(d,oa.call(g,0)),d;
break
}
}
}return ib(b,m)(g,c,f,d,hb.test(b)),d
},Xb=function(){

},cb,jb,L,Pa,Ia,Rb,ib,kb,va,Oa,Yb=!0,
K=("sizcache"+Math.random()).replace(".",""),Vb=String,V=Vc.document,T=V.documentElement,ua=0,Zc=0,$c=[].pop,na=[].push,oa=[].slice,Wb=[].indexOf||function(b){
for(var c=0,d=this.length;
c<d;
c++)if(this[c]===b)return c;
return-1
},W=function(b,c){
return b[K]=null==c||c,b
},lb=function(){
var b={

},c=[];
return W(function(d,g){
return c.push(d)>L.cacheLength&&delete b[c.shift()],b[d]=g
},b)
},Zb=lb(),Ub=lb(),$b=lb(),ac="\\[[\\x20\\t\\r\\n\\f]*((?:\\\\.|[-\\w]|[^\\x00-\\xa0])+)[\\x20\\t\\r\\n\\f]*(?:([*^$|!~]?=)[\\x20\\t\\r\\n\\f]*(?:(['\"])((?:\\\\.|[^\\\\])*?)\\3|("+
"(?:\\\\.|[-\\w]|[^\\x00-\\xa0])+".replace("w","w#")+")|)|)[\\x20\\t\\r\\n\\f]*\\]",mb=":((?:\\\\.|[-\\w]|[^\\x00-\\xa0])+)(?:\\((?:(['\"])((?:\\\\.|[^\\\\])*?)\\2|([^()[\\]]*|(?:(?:"+ac+")|[^:]|\\\\.)*|.*))\\)|)",Ja=/^[\x20\t\r\n\f]+|((?:^|[^\\])(?:\\.)*)[\x20\t\r\n\f]+$/g,Xc=/^[\x20\t\r\n\f]*,[\x20\t\r\n\f]*/,Yc=/^[\x20\t\r\n\f]*([\x20\t\r\n\f>+~])[\x20\t\r\n\f]*/,ad=RegExp(mb),Wc=/^(?:#([\w\-]+)|(\w+)|\.([\w\-]+))$/,hb=/[\x20\t\r\n\f]*[+~]/,bd=/h\d/i,cd=/input|select|textarea|button/i,ja=/\\(?!\\)/g,
La={
ID:/^#((?:\\.|[-\w]|[^\x00-\xa0])+)/,CLASS:/^\.((?:\\.|[-\w]|[^\x00-\xa0])+)/,NAME:/^\[name=['"]?((?:\\.|[-\w]|[^\x00-\xa0])+)['"]?\]/,TAG:RegExp("^("+"(?:\\\\.|[-\\w]|[^\\x00-\\xa0])+".replace("w","w*")+")"),ATTR:RegExp("^"+ac),PSEUDO:RegExp("^"+mb),POS:/:(even|odd|eq|gt|lt|nth|first|last)(?:\([\x20\t\r\n\f]*((?:-\d)?\d*)[\x20\t\r\n\f]*\)|)(?=[^-]|$)/i,CHILD:RegExp("^:(only|nth|first|last)-child(?:\\([\\x20\\t\\r\\n\\f]*(even|odd|(([+-]|)(\\d*)n|)[\\x20\\t\\r\\n\\f]*(?:([+-]|)[\\x20\\t\\r\\n\\f]*(\\d+)|))[\\x20\\t\\r\\n\\f]*\\)|)",
"i"),needsContext:RegExp("^[\\x20\\t\\r\\n\\f]*[>+~]|:(even|odd|eq|gt|lt|nth|first|last)(?:\\([\\x20\\t\\r\\n\\f]*((?:-\\d)?\\d*)[\\x20\\t\\r\\n\\f]*\\)|)(?=[^-]|$)","i")
},ba=function(b){
var c=V.createElement("div");
try{
return b(c)
}catch(d){
return!1
}finally{

}
},dd=ba(function(b){
return b.appendChild(V.createComment("")),!b.getElementsByTagName("*").length
}),ed=ba(function(b){
return b.innerHTML="<a href='#'></a>",b.firstChild&&"undefined"!==typeof b.firstChild.getAttribute&&"#"===b.firstChild.getAttribute("href")
}),
fd=ba(function(b){
b.innerHTML="<select></select>";
b=typeof b.lastChild.getAttribute("multiple");
return"boolean"!==b&&"string"!==b
}),Sb=ba(function(b){
return b.innerHTML="<div class='hidden e'></div><div class='hidden'></div>",!b.getElementsByClassName||!b.getElementsByClassName("e").length?!1:(b.lastChild.className="e",2===b.getElementsByClassName("e").length)
}),gd=ba(function(b){
b.id=K+0;
b.innerHTML="<a name='"+K+"'></a><div name='"+K+"'></div>";
T.insertBefore(b,T.firstChild);
var c=V.getElementsByName&&
V.getElementsByName(K).length===2+V.getElementsByName(K+0).length;
return jb=!V.getElementById(K),T.removeChild(b),c
});
try{
oa.call(T.childNodes,0)[0].nodeType
}catch(Qd){
oa=function(b){
for(var c,d=[];
c=this[b];
b++)d.push(c);
return d
}
}I.matches=function(b,c){
return I(b,null,null,c)
};
I.matchesSelector=function(b,c){
return 0<I(c,null,null,[b]).length
};
Pa=I.getText=function(b){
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
Ia=I.isXML=function(b){
return(b=b&&(b.ownerDocument||b).documentElement)?"HTML"!==b.nodeName:!1
};
Rb=I.contains=T.contains?function(b,c){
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
I.attr=function(b,c){
var d,g=Ia(b);
return g||(c=c.toLowerCase()),(d=L.attrHandle[c])?d(b):g||fd?b.getAttribute(c):(d=b.getAttributeNode(c),d?"boolean"==typeof b[c]?b[c]?c:null:d.specified?d.value:null:null)
};
L=I.selectors={
cacheLength:50,createPseudo:W,match:La,attrHandle:ed?{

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
},TAG:dd?function(b,c){
if("undefined"!==typeof c.getElementsByTagName)return c.getElementsByTagName(b)
}:function(b,c){
var d=c.getElementsByTagName(b);
if("*"===b){
for(var g,f=[],l=0;
g=d[l];
l++)1===g.nodeType&&f.push(g);
return f
}return d
},NAME:gd&&function(b,c){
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
return b[1]=b[1].toLowerCase(),"nth"===b[1]?(b[2]||I.error(b[0]),b[3]=+(b[3]?b[4]+(b[5]||1):
2*("even"===b[2]||"odd"===b[2])),b[4]=+(b[6]+b[7]||"odd"===b[2])):b[2]&&I.error(b[0]),b
},PSEUDO:function(b){
var c,d;
if(La.CHILD.test(b[0]))return null;
if(b[3])b[2]=b[3];
else if(c=b[4])ad.test(c)&&(d=Ma(c,!0))&&(d=c.indexOf(")",c.length-d)-c.length)&&(c=c.slice(0,d),b[0]=b[0].slice(0,d)),b[2]=c;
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
var c=Zb[K][b];
return c||(c=Zb(b,RegExp("(^|[\\x20\\t\\r\\n\\f])"+b+"([\\x20\\t\\r\\n\\f]|$)"))),function(b){
return c.test(b.className||"undefined"!==typeof b.getAttribute&&b.getAttribute("class")||"")
}
},ATTR:function(b,c,d){
return function(g){
g=I.attr(g,b);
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
var d,g=L.pseudos[b]||L.setFilters[b.toLowerCase()]||I.error("unsupported pseudo: "+b);
return g[K]?g(c):1<g.length?(d=[b,b,"",c],L.setFilters.hasOwnProperty(b.toLowerCase())?W(function(b,d){
for(var f,u=g(b,c),l=u.length;
l--;
)f=Wb.call(b,u[l]),b[f]=!(d[f]=u[l])
}):function(b){
return g(b,0,d)
}):g
}
},pseudos:{
not:W(function(b){
var c=[],d=[],g=ib(b.replace(Ja,"$1"));

return g[K]?W(function(b,c,d,f){
f=g(b,null,f,[]);
for(var u=b.length;
u--;
)if(d=f[u])b[u]=!(c[u]=d)
}):function(b,f,u){
return c[0]=b,g(c,null,u,d),!d.pop()
}
}),has:W(function(b){
return function(c){
return 0<I(b,c).length
}
}),contains:W(function(b){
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
},radio:ta("radio"),checkbox:ta("checkbox"),
file:ta("file"),password:ta("password"),image:ta("image"),submit:Tb("submit"),reset:Tb("reset"),button:function(b){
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
kb=T.compareDocumentPosition?function(b,c){
return b===c?(va=!0,0):(!b.compareDocumentPosition||!c.compareDocumentPosition?b.compareDocumentPosition:b.compareDocumentPosition(c)&4)?-1:1
}:function(b,c){
if(b===c)return va=
!0,0;
if(b.sourceIndex&&c.sourceIndex)return b.sourceIndex-c.sourceIndex;
var d,g,f=[],l=[];
d=b.parentNode;
g=c.parentNode;
var e=d;
if(d===g)return Ka(b,c);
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
e++)if(f[e]!==l[e])return Ka(f[e],l[e]);
return e===d?Ka(b,l[e],-1):Ka(f[e],c,1)
};
[0,0].sort(kb);
Yb=!va;
I.uniqueSort=function(b){
var c,d=1;
va=Yb;
b.sort(kb);
if(va)for(;
c=b[d];
d++)c===b[d-1]&&b.splice(d--,1);

return b
};
I.error=function(b){
throw Error("Syntax error, unrecognized expression: "+b);

};
ib=I.compile=function(b,c){
var d,g=[],f=[],l=$b[K][b];
if(!l){
c||(c=Ma(b));
for(d=c.length;
d--;
)l=gb(c[d]),l[K]?g.push(l):f.push(l);
var e=0<g.length,j=0<f.length,n=function(b,c,d,u,l){
var s,p,m=[],r=0,t="0",v=b&&[],q=null!=l,E=Oa,y=b||j&&L.find.TAG("*",l&&c.parentNode||c),A=ua+=null==E?1:Math.E;
for(q&&(Oa=c!==V&&c,cb=n.el);
null!=(l=y[t]);
t++){
if(j&&l){
for(s=0;
p=f[s];
s++)if(p(l,c,d)){
u.push(l);
break
}q&&(ua=A,cb=
++n.el)
}e&&((l=!p&&l)&&r--,b&&v.push(l))
}r+=t;
if(e&&t!==r){
for(s=0;
p=g[s];
s++)p(v,m,c,d);
if(b){
if(0<r)for(;
t--;
)!v[t]&&!m[t]&&(m[t]=$c.call(u));
m=Na(m)
}na.apply(u,m);
q&&!b&&0<m.length&&1<r+g.length&&I.uniqueSort(u)
}return q&&(ua=A,Oa=E),v
};
d=(n.el=0,e?W(n):n);
l=$b(b,d)
}return l
};
if(V.querySelectorAll){
var bc,hd=bb,id=/'|\\/g,jd=/\=[\x20\t\r\n\f]*([^'"\]]*)[\x20\t\r\n\f]*\]/g,X=[":focus"],Qa=[":active",":focus"],Ra=T.matchesSelector||T.mozMatchesSelector||T.webkitMatchesSelector||T.oMatchesSelector||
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
var l,e,j=!0,n=K;
e=c;
l=9===c.nodeType&&b;
if(1===c.nodeType&&"object"!==c.nodeName.toLowerCase()){
l=Ma(b);
(j=c.getAttribute("id"))?n=j.replace(id,"\\$&"):c.setAttribute("id",n);
n="[id='"+n+"'] ";
for(e=l.length;
e--;
)l[e]=n+l[e].join("");
e=hb.test(b)&&c.parentNode||c;
l=l.join(",")
}if(l)try{
return na.apply(d,oa.call(e.querySelectorAll(l),0)),d
}catch(m){

}finally{
j||c.removeAttribute("id")
}
}return hd(b,c,d,g,f)
};
Ra&&
(ba(function(b){
bc=Ra.call(b,"div");
try{
Ra.call(b,"[test!='']:sizzle"),Qa.push("!=",mb)
}catch(c){

}
}),Qa=RegExp(Qa.join("|")),I.matchesSelector=function(b,c){
c=c.replace(jd,"='$1']");
if(!Ia(b)&&!Qa.test(c)&&(!X||!X.test(c)))try{
var d=Ra.call(b,c);
if(d||bc||b.document&&11!==b.document.nodeType)return d
}catch(g){

}return 0<I(c,null,null,[b]).length
})
}L.pseudos.nth=L.pseudos.eq;
L.filters=Xb.prototype=L.pseudos;
L.setFilters=new Xb;
I.attr=f.attr;
f.find=I;
f.expr=I.selectors;
f.expr[":"]=f.expr.pseudos;
f.unique=
I.uniqueSort;
f.text=I.getText;
f.isXMLDoc=I.isXML;
f.contains=I.contains;
var kd=/Until$/,ld=/^(?:parents|prev(?:Until|All))/,uc=/^.[^:#\[\.,]*$/,cc=f.expr.match.needsContext,md={
children:!0,contents:!0,next:!0,prev:!0
};
f.fn.extend({
find:function(b){
var c,d,g,l,e,j,n=this;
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
return!!b&&("string"==typeof b?cc.test(b)?0<=f(b,this.context).index(this[0]):0<f.filter(b,this).length:0<this.filter(b).length)
},closest:function(b,c){
for(var d,g=0,l=this.length,
e=[],j=cc.test(b)||"string"!=typeof b?f(b,c||this.context):0;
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
return this.pushStack(q(d[0])||q(g[0])?g:f.unique(g))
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
return kd.test(b)||
(g=d),g&&"string"==typeof g&&(l=f.filter(g,l)),l=1<this.length&&!md[b]?f.unique(l):l,1<this.length&&ld.test(b)&&(l=l.reverse()),this.pushStack(l,b,Y.call(arguments).join(","))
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
var tb="abbr|article|aside|audio|bdi|canvas|data|datalist|details|figcaption|figure|footer|header|hgroup|mark|meter|nav|output|progress|section|summary|time|video",nd=/ jQuery\d+="(?:null|\d+)"/g,nb=/^\s+/,dc=/<(?!area|br|col|embed|hr|img|input|link|meta|param)(([\w:]+)[^>]*)\/>/gi,ec=/<([\w:]+)/,od=/<tbody/i,pd=/<|&#?\w+;
/,qd=/<(?:script|style|link)/i,rd=/<(?:script|object|embed|option|style)/i,ob=RegExp("<(?:"+tb+")[\\s/>]","i"),ub=/^(?:checkbox|radio)$/,
fc=/checked\s*(?:[^=]|=\s*.checked.)/i,sd=/\/(java|ecma)script/i,td=/^\s*<!(?:\[CDATA\[|\-\-)|[\]\-]{
2
}>\s*$/g,S={
option:[1,"<select multiple='multiple'>","</select>"],legend:[1,"<fieldset>","</fieldset>"],thead:[1,"<table>","</table>"],tr:[2,"<table><tbody>","</tbody></table>"],td:[3,"<table><tbody><tr>","</tr></tbody></table>"],col:[2,"<table><tbody></tbody><colgroup>","</colgroup></table>"],area:[1,"<map>","</map>"],_default:[0,"",""]
},gc=l(z),pb=gc.appendChild(z.createElement("div"));
S.optgroup=
S.option;
S.tbody=S.tfoot=S.colgroup=S.caption=S.thead;
S.th=S.td;
f.support.htmlSerialize||(S._default=[1,"X<div>","</div>"]);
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
if(b===c)return 1===d.nodeType?d.innerHTML.replace(nd,""):c;
if("string"==typeof b&&!qd.test(b)&&(f.support.htmlSerialize||!ob.test(b))&&(f.support.leadingWhitespace||!nb.test(b))&&
!S[(ec.exec(b)||["",""])[1].toLowerCase()]){
b=b.replace(dc,"<$1></$2>");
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
return q(this[0])?this.length?this.pushStack(f(f.isFunction(b)?b():b),"replaceWith",b):this:f.isFunction(b)?this.each(function(c){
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
var l,e,j,n=0,m=b[0],r=[],t=this.length;
if(!f.support.checkClone&&1<t&&"string"==typeof m&&fc.test(m))return this.each(function(){
f(this).domManip(b,d,g)
});
if(f.isFunction(m))return this.each(function(l){
var e=f(this);
b[0]=m.call(this,l,d?e.html():c);
e.domManip(b,d,g)
});
if(this[0]){
l=f.buildFragment(b,this,r);
j=l.fragment;

e=j.firstChild;
1===j.childNodes.length&&(j=e);
if(e){
d=d&&f.nodeName(e,"tr");
for(l=l.cacheable||t-1;
n<t;
n++)g.call(d&&f.nodeName(this[n],"table")?this[n].getElementsByTagName("tbody")[0]||this[n].appendChild(this[n].ownerDocument.createElement("tbody")):this[n],n===l?j:f.clone(j,!0,!0))
}j=e=null;
r.length&&f.each(r,function(b,c){
c.src?f.ajax?f.ajax({
url:c.src,type:"GET",dataType:"script",async:!1,global:!1,"throws":!0
}):f.error("no ajax"):f.globalEval((c.text||c.textContent||c.innerHTML||"").replace(td,
""));
c.parentNode&&c.parentNode.removeChild(c)
})
}return this
}
});
f.buildFragment=function(b,d,g){
var l,e,j,n=b[0];
return d=d||z,d=!d.nodeType&&d[0]||d,d=d.ownerDocument||d,1===b.length&&"string"==typeof n&&512>n.length&&d===z&&"<"===n.charAt(0)&&!rd.test(n)&&(f.support.checkClone||!fc.test(n))&&(f.support.html5Clone||!ob.test(n))&&(e=!0,l=f.fragments[n],j=l!==c),l||(l=d.createDocumentFragment(),f.clean(b,d,l,g),e&&(f.fragments[n]=j&&l)),{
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
f.support.html5Clone||f.isXMLDoc(b)||!ob.test("<"+b.nodeName+
">")?j=b.cloneNode(!0):(pb.innerHTML=b.outerHTML,pb.removeChild(j=pb.firstChild));
if((!f.support.noCloneEvent||!f.support.noCloneChecked)&&(1===b.nodeType||11===b.nodeType)&&!f.isXMLDoc(b)){
t(b,j);
g=v(b);
l=v(j);
for(e=0;
g[e];
++e)l[e]&&t(g[e],l[e])
}if(c&&(n(b,j),d)){
g=v(b);
l=v(j);
for(e=0;
g[e];
++e)n(g[e],l[e])
}return j
},clean:function(b,c,d,g){
var e,j,n,m,r,t,v,q=c===z&&gc,A=[];
if(!c||"undefined"==typeof c.createDocumentFragment)c=z;
for(e=0;
null!=(n=b[e]);
e++)if("number"==typeof n&&(n+=""),n){
if("string"==
typeof n)if(pd.test(n)){
q=q||l(c);
t=c.createElement("div");
q.appendChild(t);
n=n.replace(dc,"<$1></$2>");
j=(ec.exec(n)||["",""])[1].toLowerCase();
m=S[j]||S._default;
r=m[0];
for(t.innerHTML=m[1]+n+m[2];
r--;
)t=t.lastChild;
if(!f.support.tbody){
r=od.test(n);
m="table"===j&&!r?t.firstChild&&t.firstChild.childNodes:"<table>"===m[1]&&!r?t.childNodes:[];
for(j=m.length-1;
0<=j;
--j)f.nodeName(m[j],"tbody")&&!m[j].childNodes.length&&m[j].parentNode.removeChild(m[j])
}!f.support.leadingWhitespace&&nb.test(n)&&t.insertBefore(c.createTextNode(nb.exec(n)[0]),
t.firstChild);
n=t.childNodes;
t.parentNode.removeChild(t)
}else n=c.createTextNode(n);
n.nodeType?A.push(n):f.merge(A,n)
}t&&(n=t=q=null);
if(!f.support.appendChecked)for(e=0;
null!=(n=A[e]);
e++)f.nodeName(n,"input")?y(n):"undefined"!=typeof n.getElementsByTagName&&f.grep(n.getElementsByTagName("input"),y);
if(d){
b=function(b){
if(!b.type||sd.test(b.type))return g?g.push(b.parentNode?b.parentNode.removeChild(b):b):d.appendChild(b)
};
for(e=0;
null!=(n=A[e]);
e++)if(!f.nodeName(n,"script")||!b(n))d.appendChild(n),
"undefined"!=typeof n.getElementsByTagName&&(v=f.grep(f.merge([],n.getElementsByTagName("script")),b),A.splice.apply(A,[e+1,0].concat(v)),e+=v.length)
}return A
},cleanData:function(b,c){
for(var d,g,l,e,j=0,n=f.expando,m=f.cache,t=f.support.deleteExpando,r=f.event.special;
null!=(l=b[j]);
j++)if(c||f.acceptData(l))if(d=(g=l[n])&&m[g]){
if(d.events)for(e in d.events)r[e]?f.event.remove(l,e):f.removeEvent(l,e,d.handle);
m[g]&&(delete m[g],t?delete l[n]:l.removeAttribute?l.removeAttribute(n):l[n]=null,f.deletedIds.push(g))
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
Sa=f.uaMatch(zc.userAgent);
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
var c=b(z);
return b
};
var N,la,ma,qb=/alpha\([^)]*\)/i,ud=/opacity=([^)]*)/,vd=/^(top|right|bottom|left)$/,wd=/^(none|table(?!-c[ea]).+)/,hc=/^margin/,vc=RegExp("^("+Ca+")(.*)$","i"),wa=RegExp("^("+Ca+")(?!px)[a-z%]+$","i"),xd=RegExp("^([-+])=("+Ca+")","i"),Va={

},yd={
position:"absolute",
visibility:"hidden",display:"block"
},ic={
letterSpacing:0,fontWeight:400
},ea=["Top","Right","Bottom","Left"],vb=["Webkit","O","Moz","ms"],zd=f.fn.toggle;
f.fn.extend({
css:function(b,d){
return f.access(this,function(b,d,g){
return g!==c?f.style(b,d,g):f.css(b,d)
},b,d,1<arguments.length)
},show:function(){
return G(this,!0)
},hide:function(){
return G(this)
},toggle:function(b,c){
var d="boolean"==typeof b;
return f.isFunction(b)&&f.isFunction(c)?zd.apply(this,arguments):this.each(function(){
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
},style:function(b,d,g,l){
if(b&&!(3===b.nodeType||8===b.nodeType||!b.style)){
var e,j,n,m=f.camelCase(d),t=b.style;
d=f.cssProps[m]||(f.cssProps[m]=A(t,m));
n=f.cssHooks[d]||f.cssHooks[m];
if(g===c)return n&&"get"in n&&(e=n.get(b,
!1,l))!==c?e:t[d];
j=typeof g;
"string"===j&&(e=xd.exec(g))&&(g=(e[1]+1)*e[2]+parseFloat(f.css(b,d)),j="number");
if(!(null==g||"number"===j&&isNaN(g)))if("number"===j&&!f.cssNumber[m]&&(g+="px"),!n||!("set"in n)||(g=n.set(b,g,l))!==c)try{
t[d]=g
}catch(r){

}
}
},css:function(b,d,g,l){
var e,j,n,m=f.camelCase(d);
return d=f.cssProps[m]||(f.cssProps[m]=A(b.style,m)),n=f.cssHooks[d]||f.cssHooks[m],n&&"get"in n&&(e=n.get(b,!0,l)),e===c&&(e=N(b,d)),"normal"===e&&d in ic&&(e=ic[d]),g||l!==c?(j=parseFloat(e),g||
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
b.getComputedStyle?N=function(c,d){
var g,l,e,j,n=b.getComputedStyle(c,null),m=c.style;
return n&&(g=n[d],""===g&&!f.contains(c.ownerDocument,c)&&(g=f.style(c,d)),wa.test(g)&&hc.test(d)&&(l=m.width,e=m.minWidth,j=m.maxWidth,m.minWidth=m.maxWidth=m.width=g,g=n.width,m.width=l,m.minWidth=e,m.maxWidth=j)),g
}:z.documentElement.currentStyle&&(N=function(b,
c){
var d,g,f=b.currentStyle&&b.currentStyle[c],l=b.style;
return null==f&&l&&l[c]&&(f=l[c]),wa.test(f)&&!vd.test(c)&&(d=l.left,g=b.runtimeStyle&&b.runtimeStyle.left,g&&(b.runtimeStyle.left=b.currentStyle.left),l.left="fontSize"===c?"1em":f,f=l.pixelLeft+"px",l.left=d,g&&(b.runtimeStyle.left=g)),""===f?"auto":f
});
f.each(["height","width"],function(b,c){
f.cssHooks[c]={
get:function(b,d,g){
if(d)return 0===b.offsetWidth&&wd.test(N(b,"display"))?f.swap(b,yd,function(){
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
return ud.test((c&&b.currentStyle?b.currentStyle.filter:b.style.filter)||"")?0.01*parseFloat(RegExp.$1)+"":c?"1":""
},set:function(b,c){
var d=b.style,g=b.currentStyle,l=f.isNumeric(c)?"alpha(opacity="+100*c+")":"",e=g&&g.filter||d.filter||"";
d.zoom=1;
if(!(1<=c&&""===f.trim(e.replace(qb,""))&&d.removeAttribute&&(d.removeAttribute("filter"),g&&!g.filter)))d.filter=
qb.test(e)?e.replace(qb,l):e+" "+l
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
var g="string"==typeof d?d.split(" "):[d],f={

};
for(d=0;
4>d;
d++)f[b+ea[d]+c]=g[d]||g[d-2]||g[0];
return f
}
};
hc.test(b)||(f.cssHooks[b+c].set=B)
});
var Ad=/%20/g,wc=/\[\]$/,jc=/\r?\n/g,Bd=/^(?:color|date|datetime|datetime-local|email|hidden|month|number|password|range|search|tel|text|time|url|week)$/i,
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
name:c.name,value:b.replace(jc,"\r\n")
}
}):{
name:c.name,value:d.replace(jc,"\r\n")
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
else for(g in b)H(g,b[g],d,e);
return l.join("&").replace(Ad,"+")
};
var pa,ka,Dd=/#.*$/,Ed=/^(.*?):[ \t]*([^\r\n]*)\r?$/mg,Fd=/^(?:GET|HEAD)$/,Gd=/^\/\//,kc=/\?/,Hd=/<script\b[^<]*(?:(?!<\/script>)<[^<]*)*<\/script>/gi,
Id=/([?&])_=[^&]*/,lc=/^([\w\+\.\-]+:)(?:\/\/([^\/?#:]*)(?::(\d+)|)|)/,mc=f.fn.load,Wa={

},nc={

},oc=["*/"]+["*"];
try{
ka=yc.href
}catch(Rd){
ka=z.createElement("a"),ka.href="",ka=ka.href
}pa=lc.exec(ka.toLowerCase())||[];
f.fn.load=function(b,d,g){
if("string"!=typeof b&&mc)return mc.apply(this,arguments);
if(!this.length)return this;
var l,e,j,n=this,m=b.indexOf(" ");
return 0<=m&&(l=b.slice(m,b.length),b=b.slice(0,m)),f.isFunction(d)?(g=d,d=c):d&&"object"==typeof d&&(e="POST"),f.ajax({
url:b,type:e,dataType:"html",
data:d,complete:function(b,c){
g&&n.each(g,j||[b.responseText,c,b])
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
function g(b,d,j,s){
var p,u,t,v,E,P=d;
if(2!==G){
G=2;
m&&clearTimeout(m);
n=c;
e=s||"";
F.readyState=0<b?4:0;
if(j){
v=q;
s=F;
var R,B,D,J,L=v.contents,K=v.dataTypes,M=v.responseFields;
for(B in M)B in j&&(s[M[B]]=j[B]);
for(;
"*"===K[0];
)K.shift(),
R===c&&(R=v.mimeType||s.getResponseHeader("content-type"));
if(R)for(B in L)if(L[B]&&L[B].test(R)){
K.unshift(B);
break
}if(K[0]in j)D=K[0];
else{
for(B in j){
if(!K[0]||v.converters[B+" "+K[0]]){
D=B;
break
}J||(J=B)
}D=D||J
}v=j=D?(D!==K[0]&&K.unshift(D),j[D]):void 0
}if(200<=b&&300>b||304===b)if(q.ifModified&&(E=F.getResponseHeader("Last-Modified"),E&&(f.lastModified[l]=E),E=F.getResponseHeader("Etag"),E&&(f.etag[l]=E)),304===b)P="notmodified",p=!0;
else{
var H;
a:{
p=q;
u=v;
var N,P=p.dataTypes.slice();
j=P[0];
R=
{

};
B=0;
p.dataFilter&&(u=p.dataFilter(u,p.dataType));
if(P[1])for(H in p.converters)R[H.toLowerCase()]=p.converters[H];
for(;
t=P[++B];
)if("*"!==t){
if("*"!==j&&j!==t){
H=R[j+" "+t]||R["* "+t];
if(!H)for(N in R)if(E=N.split(" "),E[1]===t&&(H=R[j+" "+E[0]]||R["* "+E[0]])){
!0===H?H=R[N]:!0!==R[N]&&(t=E[0],P.splice(B--,0,t));
break
}if(!0!==H)if(H&&p["throws"])u=H(u);
else try{
u=H(u)
}catch(O){
H={
state:"parsererror",error:H?O:"No conversion from "+j+" to "+t
};
break a
}
}j=t
}H={
state:"success",data:u
}
}p=H;
P=p.state;

u=p.data;
t=p.error;
p=!t
}else if(t=P,!P||b)P="error",0>b&&(b=0);
F.status=b;
F.statusText=(d||P)+"";
p?z.resolveWith(y,[u,P,F]):z.rejectWith(y,[F,P,t]);
F.statusCode(I);
I=c;
r&&A.trigger("ajax"+(p?"Success":"Error"),[F,q,p?u:t]);
C.fireWith(y,[F,P]);
r&&(A.trigger("ajaxComplete",[F,q]),--f.active||f.event.trigger("ajaxStop"))
}
}"object"==typeof b&&(d=b,b=c);
d=d||{

};
var l,e,j,n,m,t,r,v,q=f.ajaxSetup({

},d),y=q.context||q,A=y!==q&&(y.nodeType||y instanceof f)?f(y):f.event,z=f.Deferred(),C=f.Callbacks("once memory"),
I=q.statusCode||{

},B={

},D={

},G=0,J="canceled",F={
readyState:0,setRequestHeader:function(b,c){
if(!G){
var d=b.toLowerCase();
b=D[d]=D[d]||b;
B[b]=c
}return this
},getAllResponseHeaders:function(){
return 2===G?e:null
},getResponseHeader:function(b){
var d;
if(2===G){
if(!j)for(j={

};
d=Ed.exec(e);
)j[d[1].toLowerCase()]=d[2];
d=j[b.toLowerCase()]
}return d===c?null:d
},overrideMimeType:function(b){
return G||(q.mimeType=b),this
},abort:function(b){
return b=b||J,n&&n.abort(b),g(0,b),this
}
};
z.promise(F);
F.success=F.done;

F.error=F.fail;
F.complete=C.add;
F.statusCode=function(b){
if(b){
var c;
if(2>G)for(c in b)I[c]=[I[c],b[c]];
else c=b[F.status],F.always(c)
}return this
};
q.url=((b||q.url)+"").replace(Dd,"").replace(Gd,pa[1]+"//");
q.dataTypes=f.trim(q.dataType||"*").toLowerCase().split(fa);
null==q.crossDomain&&(t=lc.exec(q.url.toLowerCase())||!1,q.crossDomain=t&&t.join(":")+(t[3]?"":"http:"===t[1]?80:443)!==pa.join(":")+(pa[3]?"":"http:"===pa[1]?80:443));
q.data&&q.processData&&"string"!=typeof q.data&&(q.data=f.param(q.data,
q.traditional));
xa(Wa,q,d,F);
if(2===G)return F;
r=q.global;
q.type=q.type.toUpperCase();
q.hasContent=!Fd.test(q.type);
r&&0===f.active++&&f.event.trigger("ajaxStart");
if(!q.hasContent&&(q.data&&(q.url+=(kc.test(q.url)?"&":"?")+q.data,delete q.data),l=q.url,!1===q.cache)){
t=f.now();
var L=q.url.replace(Id,"$1_="+t);
q.url=L+(L===q.url?(kc.test(q.url)?"&":"?")+"_="+t:"")
}(q.data&&q.hasContent&&!1!==q.contentType||d.contentType)&&F.setRequestHeader("Content-Type",q.contentType);
q.ifModified&&(l=l||q.url,
f.lastModified[l]&&F.setRequestHeader("If-Modified-Since",f.lastModified[l]),f.etag[l]&&F.setRequestHeader("If-None-Match",f.etag[l]));
F.setRequestHeader("Accept",q.dataTypes[0]&&q.accepts[q.dataTypes[0]]?q.accepts[q.dataTypes[0]]+("*"!==q.dataTypes[0]?", "+oc+";
 q=0.01":""):q.accepts["*"]);
for(v in q.headers)F.setRequestHeader(v,q.headers[v]);
if(!q.beforeSend||!1!==q.beforeSend.call(y,F,q)&&2!==G){
J="abort";
for(v in{
success:1,error:1,complete:1
})F[v](q[v]);
if(n=xa(nc,q,d,F)){
F.readyState=1;
r&&A.trigger("ajaxSend",
[F,q]);
q.async&&0<q.timeout&&(m=setTimeout(function(){
F.abort("timeout")
},q.timeout));
try{
G=1,n.send(B,g)
}catch(K){
if(2>G)g(-1,K);
else throw K;

}
}else g(-1,"No Transport");
return F
}return F.abort()
},active:0,lastModified:{

},etag:{

}
});
var pc=[],Jd=/\?/,Ta=/(=)\?(?=&|$)|\?\?/,Kd=f.now();
f.ajaxSetup({
jsonp:"callback",jsonpCallback:function(){
var b=pc.pop()||f.expando+"_"+Kd++;
return this[b]=!0,b
}
});
f.ajaxPrefilter("json jsonp",function(d,g,l){
var e,j,n,m=d.data,t=d.url,r=!1!==d.jsonp,v=r&&Ta.test(t),
q=r&&!v&&"string"==typeof m&&!(d.contentType||"").indexOf("application/x-www-form-urlencoded")&&Ta.test(m);
if("jsonp"===d.dataTypes[0]||v||q)return e=d.jsonpCallback=f.isFunction(d.jsonpCallback)?d.jsonpCallback():d.jsonpCallback,j=b[e],v?d.url=t.replace(Ta,"$1"+e):q?d.data=m.replace(Ta,"$1"+e):r&&(d.url+=(Jd.test(t)?"&":"?")+d.jsonp+"="+e),d.converters["script json"]=function(){
return n||f.error(e+" was not called"),n[0]
},d.dataTypes[0]="json",b[e]=function(){
n=arguments
},l.always(function(){
b[e]=
j;
d[e]&&(d.jsonpCallback=g.jsonpCallback,pc.push(e));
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
var d,g=
z.head||z.getElementsByTagName("head")[0]||z.documentElement;
return{
send:function(f,l){
d=z.createElement("script");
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
var qa,rb=b.ActiveXObject?function(){
for(var b in qa)qa[b](0,
1)
}:!1,Ld=0;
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
send:function(l,e){
var j,n,m=d.xhr();
d.username?m.open(d.type,d.url,d.async,d.username,d.password):m.open(d.type,d.url,d.async);
if(d.xhrFields)for(n in d.xhrFields)m[n]=
d.xhrFields[n];
d.mimeType&&m.overrideMimeType&&m.overrideMimeType(d.mimeType);
!d.crossDomain&&!l["X-Requested-With"]&&(l["X-Requested-With"]="XMLHttpRequest");
try{
for(n in l)m.setRequestHeader(n,l[n])
}catch(t){

}m.send(d.hasContent&&d.data||null);
g=function(b,l){
var n,p,t,r,v;
try{
if(g&&(l||4===m.readyState))if(g=c,j&&(m.onreadystatechange=f.noop,rb&&delete qa[j]),l)4!==m.readyState&&m.abort();
else{
n=m.status;
t=m.getAllResponseHeaders();
r={

};
(v=m.responseXML)&&v.documentElement&&(r.xml=v);
try{
r.text=
m.responseText
}catch(q){

}try{
p=m.statusText
}catch(y){
p=""
}!n&&d.isLocal&&!d.crossDomain?n=r.text?200:404:1223===n&&(n=204)
}
}catch(A){
l||e(-1,A)
}r&&e(n,p,r,t)
};
d.async?4===m.readyState?setTimeout(g,0):(j=++Ld,rb&&(qa||(qa={

},f(b).unload(rb)),qa[j]=g),m.onreadystatechange=g):g()
},abort:function(){
g&&g(0,1)
}
}
}
});
var ya,Ua,Md=/^(?:toggle|show|hide)$/,Nd=RegExp("^(?:([-+])=|)("+Ca+")([a-z%]*)$","i"),Od=/queueHooks$/,za=[function(b,c,d){
var g,l,e,j,n,m,t=this,r=b.style,v={

},q=[],y=b.nodeType&&C(b);
d.queue||
(n=f._queueHooks(b,"fx"),null==n.unqueued&&(n.unqueued=0,m=n.empty.fire,n.empty.fire=function(){
n.unqueued||m()
}),n.unqueued++,t.always(function(){
t.always(function(){
n.unqueued--;
f.queue(b,"fx").length||n.empty.fire()
})
}));
1===b.nodeType&&("height"in c||"width"in c)&&(d.overflow=[r.overflow,r.overflowX,r.overflowY],"inline"===f.css(b,"display")&&"none"===f.css(b,"float")&&(!f.support.inlineBlockNeedsLayout||"inline"===da(b.nodeName)?r.display="inline-block":r.zoom=1));
d.overflow&&(r.overflow="hidden",
f.support.shrinkWrapBlocks||t.done(function(){
r.overflow=d.overflow[0];
r.overflowX=d.overflow[1];
r.overflowY=d.overflow[2]
}));
for(g in c)l=c[g],Md.exec(l)&&(delete c[g],l!==(y?"hide":"show")&&q.push(g));
if(l=q.length){
e=f._data(b,"fxshow")||f._data(b,"fxshow",{

});
y?f(b).show():t.done(function(){
f(b).hide()
});
t.done(function(){
var c;
f.removeData(b,"fxshow",!0);
for(c in v)f.style(b,c,v[c])
});
for(g=0;
g<l;
g++)c=q[g],j=t.createTween(c,y?e[c]:0),v[c]=e[c]||f.style(b,c),c in e||(e[c]=j.start,y&&(j.end=j.start,
j.start="width"===c||"height"===c?1:0))
}
}],ra={
"*":[function(b,c){
var d,g,l=this.createTween(b,c),e=Nd.exec(c),j=l.cur(),n=+j||0,m=1,t=20;
if(e){
d=+e[2];
g=e[3]||(f.cssNumber[b]?"":"px");
if("px"!==g&&n){
n=f.css(l.elem,b,!0)||d||1;
do m=m||".5",n/=m,f.style(l.elem,b,n+g);
while(m!==(m=l.cur()/j)&&1!==m&&--t)
}l.unit=g;
l.start=n;
l.end=e[1]?n+(e[1]+1)*d:d
}return l
}]
};
f.Animation=f.extend(Ab,{
tweener:function(b,c){
f.isFunction(b)?(c=b,b=["*"]):b=b.split(" ");
for(var d,g=0,l=b.length;
g<l;
g++)d=b[g],ra[d]=ra[d]||
[],ra[d].unshift(c)
},prefilter:function(b,c){
c?za.unshift(b):za.push(b)
}
});
f.Tween=O;
O.prototype={
constructor:O,init:function(b,c,d,g,l,e){
this.elem=b;
this.prop=d;
this.easing=l||"swing";
this.options=c;
this.start=this.now=this.cur();
this.end=g;
this.unit=e||(f.cssNumber[d]?"":"px")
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
f.fn[c]=function(g,l,e){
return null==g||"boolean"==typeof g||!b&&f.isFunction(g)&&f.isFunction(l)?d.apply(this,arguments):this.animate(Aa(c,!0),g,l,e)
}
});
f.fn.extend({
fadeTo:function(b,c,d,g){
return this.filter(C).css("opacity",
0).show().end().animate({
opacity:c
},b,d,g)
},animate:function(b,c,d,g){
var l=f.isEmptyObject(b),e=f.speed(c,d,g);
c=function(){
var c=Ab(this,f.extend({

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
j[d].stop&&Od.test(d)&&l(j[d]);
for(d=e.length;
d--;
)e[d].elem===this&&(null==b||e[d].queue===b)&&(e[d].anim.stop(g),c=!1,e.splice(d,1));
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
var d,g,l,e,j,n,m,t={
top:0,left:0
},r=this[0],v=r&&r.ownerDocument;
if(v)return(g=v.body)===r?f.offset.bodyOffset(r):(d=v.documentElement,f.contains(d,r)?("undefined"!=typeof r.getBoundingClientRect&&(t=r.getBoundingClientRect()),l=Bb(v),e=d.clientTop||g.clientTop||0,j=d.clientLeft||g.clientLeft||0,n=l.pageYOffset||d.scrollTop,m=l.pageXOffset||d.scrollLeft,{
top:t.top+n-e,left:t.left+m-j
}):t)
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
var l=f(b),e=l.offset(),j=f.css(b,"top"),n=f.css(b,"left"),m={

},t={

},r,v;
("absolute"===g||"fixed"===g)&&-1<f.inArray("auto",[j,n])?(t=l.position(),r=t.top,v=t.left):(r=parseFloat(j)||0,v=parseFloat(n)||0);
f.isFunction(c)&&(c=c.call(b,d,e));
null!=
c.top&&(m.top=c.top-e.top+r);
null!=c.left&&(m.left=c.left-e.left+v);
"using"in c?c.using.call(b,m):l.css(m)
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
this.offsetParent||z.body;
b&&!qc.test(b.nodeName)&&"static"===f.css(b,"position");
)b=b.offsetParent;
return b||z.body
})
}
});
f.each({
scrollLeft:"pageXOffset",scrollTop:"pageYOffset"
},function(b,d){
var g=/Y/.test(d);
f.fn[b]=function(l){
return f.access(this,function(b,l,e){
var j=Bb(b);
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
var j=arguments.length&&(g||"boolean"!=typeof l),n=g||(!0===l||!0===e?"margin":"border");
return f.access(this,function(d,g,l){
var e;
return f.isWindow(d)?d.document.documentElement["client"+b]:9===d.nodeType?(e=d.documentElement,Math.max(d.body["scroll"+b],e["scroll"+b],d.body["offset"+b],e["offset"+b],e["client"+b])):l===c?f.css(d,g,l,n):f.style(d,g,l,n)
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
j++)if(e=c[j].e,c[j].m.length&&"object"===typeof c[j].m)for(var q=0,r=c[j].m.length;
q<r;
q++)if(d=c[j].m[q],""!==b.canPlayType(d)){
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
var q=d._howls[e]._soundById(j[m]);
q&&q._node&&(q._node.volume=q._volume*b)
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
var q=d._howls[e]._soundById(j[m]);

q&&q._node&&(q._node.muted=b?!0:q._muted)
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
var n,t;
if(this._format&&this._format[d])n=this._format[d];
else{
t=this._src[d];
if("string"!==typeof t){
this._emit("loaderror",null,"Non-string found in selected audio sources - ignoring.");
continue
}(n=/^data:audio\/([^;
,]+);
/i.exec(t))||(n=/\.([^.]+)$/.exec(t.split("?",1)[0]));
n&&(n=n[1].toLowerCase())
}if(c.codecs(n)){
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
var r=this,y=r._src;
if(j[y])r._duration=j[y].duration,q(r);
else if(/^data:[^;
]+;
base64,/.test(y)){
b=atob(y.split(",")[1]);
d=new Uint8Array(b.length);
for(n=0;
n<b.length;
++n)d[n]=b.charCodeAt(n);
m(d.buffer,r)
}else{
var A=new XMLHttpRequest;
A.open("GET",y,!0);
A.responseType="arraybuffer";
A.onload=function(){
var b=(A.status+"")[0];
"0"!==b&&"2"!==b&&"3"!==b?r._emit("loaderror",null,"Failed loading audio file with status: "+
A.status+"."):m(A.response,r)
};
A.onerror=function(){
r._webAudio&&(r._html5=!0,r._webAudio=!1,r._sounds=[],delete j[y],r.load())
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
for(var m=0,r=0;
r<e._sounds.length;
r++)e._sounds[r]._paused&&
!e._sounds[r]._ended&&(m++,j=e._sounds[r]._id);
1===m?b=null:j=null
}
}var q=j?e._soundById(j):e._inactiveSound();
if(!q)return null;
j&&!b&&(b=q._sprite||"__default");
if("loaded"!==e._state&&!e._sprite[b])return e._queue.push({
event:"play",action:function(){
e.play(e._soundById(q._id)?q._id:void 0)
}
}),q._id;
if(j&&!q._paused)return d||setTimeout(function(){
e._emit("play",q._id)
},0),q._id;
e._webAudio&&c._autoResume();
var C=Math.max(0,0<q._seek?q._seek:e._sprite[b][0]/1E3),G=Math.max(0,(e._sprite[b][0]+e._sprite[b][1])/
1E3-C),B=1E3*G/Math.abs(q._rate);
q._paused=!1;
q._ended=!1;
q._sprite=b;
q._seek=C;
q._start=e._sprite[b][0]/1E3;
q._stop=(e._sprite[b][0]+e._sprite[b][1])/1E3;
q._loop=!(!q._loop&&!e._sprite[b][2]);
var D=q._node;
if(e._webAudio)j=function(){
e._refreshBuffer(q);
D.gain.setValueAtTime(q._muted||e._muted?0:q._volume,c.ctx.currentTime);
q._playStart=c.ctx.currentTime;
"undefined"===typeof D.bufferSource.start?q._loop?D.bufferSource.noteGrainOn(0,C,86400):D.bufferSource.noteGrainOn(0,C,G):q._loop?D.bufferSource.start(0,
C,86400):D.bufferSource.start(0,C,G);
Infinity!==B&&(e._endTimers[q._id]=setTimeout(e._ended.bind(e,q),B));
d||setTimeout(function(){
e._emit("play",q._id)
},0)
},m="running"===c.state,"loaded"===e._state&&m?j():(e.once(m?"load":"resume",j,m?q._id:null),e._clearTimer(q._id));
else{
var Z=function(){
D.currentTime=C;
D.muted=q._muted||e._muted||c._muted||D.muted;
D.volume=q._volume*c.volume();
D.playbackRate=q._rate;
setTimeout(function(){
D.play();
Infinity!==B&&(e._endTimers[q._id]=setTimeout(e._ended.bind(e,
q),B));
d||e._emit("play",q._id)
},0)
},j="loaded"===e._state&&(window&&window.ejecta||!D.readyState&&c._navigator.isCocoonJS);
if(4===D.readyState||j)Z();
else{
var da=function(){
Z();
D.removeEventListener(c._canPlayEvent,da,!1)
};
D.addEventListener(c._canPlayEvent,da,!1);
e._clearTimer(q._id)
}
}return q._id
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
var m=d._soundById(e[j]);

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
var m=this,r=Math.abs(b-d),q=b>d?"out":"in",C=r/0.01,r=0<C?e/C:e;
4>r&&(C=Math.ceil(C/(4/r)),r=4);
if("loaded"!==m._state)return m._queue.push({
event:"fade",action:function(){
m.fade(b,d,e,j)
}
}),m;
m.volume(b,j);
for(var G=m._getSoundIds(j),
B=0;
B<G.length;
B++){
var D=m._soundById(G[B]);
if(D){
j||m._stopFade(G[B]);
if(m._webAudio&&!D._muted){
var Z=c.ctx.currentTime,da=Z+e/1E3;
D._volume=b;
D._node.gain.setValueAtTime(b,Z);
D._node.gain.linearRampToValueAtTime(d,da)
}var H=b;
D._interval=setInterval(function(b,c){
0<C&&(H+="in"===q?0.01:-0.01);
H=Math.max(0,H);
H=Math.min(1,H);
H=Math.round(100*H)/100;
m._webAudio?("undefined"===typeof j&&(m._volume=H),c._volume=H):m.volume(H,b,!0);
H===d&&(clearInterval(c._interval),c._interval=null,m.volume(H,b),
m._emit("fade",b))
}.bind(m,G[B],D),r)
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
var q=b.seek(j[r]),q=1E3*((b._sprite[m._sprite][0]+b._sprite[m._sprite][1])/1E3-q)/Math.abs(m._rate);

if(b._endTimers[j[r]]||!m._paused)b._clearTimer(j[r]),b._endTimers[j[r]]=setTimeout(b._ended.bind(b,m),q);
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
b&&0<d._sounds.length&&(j[d._src]=b,q(d,b))
},function(){
d._emit("loaderror",null,"Decoding audio data failed.")
})
},q=function(b,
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
var n=this._orientation;
c="number"!==typeof c?n[1]:c;
d="number"!==typeof d?n[2]:d;
e="number"!==typeof e?n[3]:e;
g="number"!==typeof g?n[4]:g;
l="number"!==typeof l?n[5]:l;
if("number"===typeof b)this._orientation=[b,c,d,e,g,l],this.ctx.listener.setOrientation(b,c,d,e,g,l);
else return n;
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
var n=d._soundById(g[l]);
if(n)if("number"===typeof b)n._stereo=b,n._pos=[b,0,0],n._node&&(n._pannerAttr.panningModel="equalpower",(!n._panner||!n._panner.pan)&&e(n,r),"spatial"===r?n._panner.setPosition(b,0,0):n._panner.pan.value=b),d._emit("stereo",n._id);
else return n._stereo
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
for(var l=g._getSoundIds(r),n=0;
n<l.length;
n++){
var t=g._soundById(l[n]);
if(t)if("number"===typeof b)t._pos=[b,c,d],t._node&&((!t._panner||t._panner.pan)&&e(t,"spatial"),t._panner.setPosition(b,c,
d)),g._emit("pos",t._id);
else return t._pos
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
for(var l=g._getSoundIds(r),n=0;
n<l.length;
n++){
var t=g._soundById(l[n]);

if(t)if("number"===typeof b)t._orientation=[b,c,d],t._node&&(t._panner||(t._pos||(t._pos=g._pos||[0,0,-0.5]),e(t,"spatial")),t._panner.setOrientation(b,c,d)),g._emit("orientation",t._id);
else return t._orientation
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
var q=m.getContext("2d");
ig.System.SCALE.CRISP(m,q);
var A=ig.getVendorAttribute(q,"backingStorePixelRatio")||1;
ig.normalizeVendorAttribute(q,"getImageDataHD");
var C=b.width/A,G=b.height/A;
m.width=Math.ceil(C);
m.height=Math.ceil(G);
q.drawImage(b,0,0,C,G);
return 1===A?q.getImageData(c,d,e,j):q.getImageDataHD(c,d,e,j)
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
var q=function(b){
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

var n=new this;
e=!1;
for(var t in c)n[t]="function"==typeof c[t]&&"function"==typeof l[t]&&j.test(c[t])?function(b,c){
return function(){
var d=this.parent;
this.parent=l[b];
var e=c.apply(this,arguments);
this.parent=d;
return e
}
}(t,c[t]):c[t];
d.prototype=n;
d.prototype.constructor=d;
d.extend=b.ig.Class.extend;
d.inject=q;
d.classId=n.classId=++m;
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
for(var m=j.getContext("2d"),q=m.getImageData(0,0,d,e),r=0;
r<e;
r++)for(var g=0;
g<d;
g++){
var l=4*(Math.floor(r/b)*this.width+Math.floor(g/b)),n=4*(r*d+g);
q.data[n]=c.data[l];
q.data[n+1]=c.data[l+1];
q.data[n+2]=c.data[l+2];
q.data[n+3]=c.data[l+3]
}m.putImageData(q,0,0);
this.data=j
},draw:function(b,c,d,e,j,m){
if(this.loaded){
var q=ig.system.scale;
j=(j?j:this.width)*q;
m=(m?m:this.height)*q;
ig.system.context.drawImage(this.data,
d?d*q:0,e?e*q:0,j,m,ig.system.getDrawPos(b),ig.system.getDrawPos(c),j,m);
ig.Image.drawCount++
}
},drawTile:function(b,c,d,e,j,m,q){
j=j?j:e;
if(this.loaded&&!(e>this.width||j>this.height)){
var r=ig.system.scale,g=Math.floor(e*r),l=Math.floor(j*r),n=m?-1:1,t=q?-1:1;
if(m||q)ig.system.context.save(),ig.system.context.scale(n,t);
ig.system.context.drawImage(this.data,Math.floor(d*e)%this.width*r,Math.floor(d*e/this.width)*j*r,g,l,ig.system.getDrawPos(b)*n-(m?g:0),ig.system.getDrawPos(c)*t-(q?l:0),g,l);
(m||
q)&&ig.system.context.restore();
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
ig.main=function(b,c,d,e,j,m,q){
ig.system=new ig.System(b,d,e,j,m||1);
ig.input=new ig.Input;
ig.soundManager=new ig.SoundManager;
ig.music=new ig.Music;
ig.ready=!0;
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
},trace:function(b,c,j,m,q,r){
var g={
collision:{
x:!1,y:!1,slope:!1
},pos:{
x:b,y:c
},tile:{
x:0,y:0
}
},l=Math.ceil(Math.max(Math.abs(j),Math.abs(m))/this.tilesize);
if(1<l)for(var n=j/l,t=m/l,v=0;
v<l&&(n||t)&&!(this._traceStep(g,
b,c,n,t,q,r,j,m,v),b=g.pos.x,c=g.pos.y,g.collision.x&&(j=n=0),g.collision.y&&(m=t=0),g.collision.slope);
v++);
else this._traceStep(g,b,c,j,m,q,r,j,m,0);
return g
},_traceStep:function(b,c,j,m,q,r,g,l,n,t){
b.pos.x+=m;
b.pos.y+=q;
var v=0;
if(m){
var y=0<m?r:0,A=0>m?this.tilesize:0,v=Math.max(Math.floor(j/this.tilesize),0),C=Math.min(Math.ceil((j+g)/this.tilesize),this.height);
m=Math.floor((b.pos.x+y)/this.tilesize);
var G=Math.floor((c+y)/this.tilesize);
if(0<t||m==G||0>G||G>=this.width)G=-1;
if(0<=m&&m<this.width)for(var B=
v;
B<C&&!(-1!=G&&(v=this.data[B][G],1<v&&v<=this.lastSlope&&this._checkTileDef(b,v,c,j,l,n,r,g,G,B)));
B++)if(v=this.data[B][m],1==v||v>this.lastSlope||1<v&&this._checkTileDef(b,v,c,j,l,n,r,g,m,B)){
if(1<v&&v<=this.lastSlope&&b.collision.slope)break;
b.collision.x=!0;
b.tile.x=v;
c=b.pos.x=m*this.tilesize-y+A;
l=0;
break
}
}if(q){
y=0<q?g:0;
q=0>q?this.tilesize:0;
v=Math.max(Math.floor(b.pos.x/this.tilesize),0);
A=Math.min(Math.ceil((b.pos.x+r)/this.tilesize),this.width);
B=Math.floor((b.pos.y+y)/this.tilesize);

C=Math.floor((j+y)/this.tilesize);
if(0<t||B==C||0>C||C>=this.height)C=-1;
if(0<=B&&B<this.height)for(m=v;
m<A&&!(-1!=C&&(v=this.data[C][m],1<v&&v<=this.lastSlope&&this._checkTileDef(b,v,c,j,l,n,r,g,m,C)));
m++)if(v=this.data[B][m],1==v||v>this.lastSlope||1<v&&this._checkTileDef(b,v,c,j,l,n,r,g,m,B)){
if(1<v&&v<=this.lastSlope&&b.collision.slope)break;
b.collision.y=!0;
b.tile.y=v;
b.pos.y=B*this.tilesize-y+q;
break
}
}
},_checkTileDef:function(b,c,j,m,q,r,g,l,n,t){
var v=this.tiledef[c];
if(!v)return!1;
c=(v[2]-
v[0])*this.tilesize;
var y=(v[3]-v[1])*this.tilesize,A=v[4];
g=j+q+(0>y?g:0)-(n+v[0])*this.tilesize;
l=m+r+(0<c?l:0)-(t+v[1])*this.tilesize;
if(0<c*l-y*g){
if(0>q*-y+r*c)return A;
n=Math.sqrt(c*c+y*y);
t=y/n;
n=-c/n;
var C=g*t+l*n,v=t*C,C=n*C;
if(v*v+C*C>=q*q+r*r)return A||0.5>c*(l-r)-y*(g-q);
b.pos.x=j+q-v;
b.pos.y=m+r-C;
b.collision.slope={
x:c,y:y,nx:t,ny:n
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
var j=d/this.tilesize/ig.system.scale+1,m=e/this.tilesize/ig.system.scale+1,q=b*this.chunkSize/ig.system.scale%this.tilesize,r=c*this.chunkSize/ig.system.scale%this.tilesize;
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
var n=this.data[l+c][e+b];
n&&this.tiles.drawTile(e*this.tilesize-q,l*this.tilesize-r,n-1,this.tilesize)
}ig.system.context=d;
return g
},draw:function(){
this.tiles.loaded&&this.enabled&&(this.preRender?this.drawPreRendered():this.drawTiled())
},drawPreRendered:function(){
this.preRenderedChunks||this.preRenderMapToChunks();
var b=ig.system.getDrawPos(this.scroll.x),c=ig.system.getDrawPos(this.scroll.y);
if(this.repeat)var d=
this.width*this.tilesize*ig.system.scale,b=(b%d+d)%d,d=this.height*this.tilesize*ig.system.scale,c=(c%d+d)%d;
var d=Math.max(Math.floor(b/this.chunkSize),0),e=Math.max(Math.floor(c/this.chunkSize),0),j=Math.ceil((b+ig.system.realWidth)/this.chunkSize),m=Math.ceil((c+ig.system.realHeight)/this.chunkSize),q=this.preRenderedChunks[0].length,r=this.preRenderedChunks.length;
this.repeat||(j=Math.min(j,q),m=Math.min(m,r));
for(var g=0;
e<m;
e++){
for(var l=0,n=d;
n<j;
n++){
var t=this.preRenderedChunks[e%r][n%q],
v=-b+n*this.chunkSize-l,y=-c+e*this.chunkSize-g;
ig.system.context.drawImage(t,v,y);
ig.Image.drawCount++;
this.debugChunks&&(ig.system.context.strokeStyle="#f0f",ig.system.context.strokeRect(v,y,this.chunkSize,this.chunkSize));
this.repeat&&t.width<this.chunkSize&&v+t.width<ig.system.realWidth&&(l+=this.chunkSize-t.width,j++)
}this.repeat&&t.height<this.chunkSize&&y+t.height<ig.system.realHeight&&(g+=this.chunkSize-t.height,m++)
}
},drawTiled:function(){
for(var b=0,c=null,d=(this.scroll.x/this.tilesize).toInt(),
e=(this.scroll.y/this.tilesize).toInt(),j=this.scroll.x%this.tilesize,m=this.scroll.y%this.tilesize,q=-j-this.tilesize,j=ig.system.width+this.tilesize-j,r=ig.system.height+this.tilesize-m,g=-1,m=-m-this.tilesize;
m<r;
g++,m+=this.tilesize){
var l=g+e;
if(l>=this.height||0>l){
if(!this.repeat)continue;
l=(l%this.height+this.height)%this.height
}for(var n=-1,t=q;
t<j;
n++,t+=this.tilesize){
b=n+d;
if(b>=this.width||0>b){
if(!this.repeat)continue;
b=(b%this.width+this.width)%this.width
}if(b=this.data[l][b])(c=this.anims[b-
1])?c.draw(t,m):this.tiles.drawTile(t,m,b-1,this.tilesize)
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

},j=Math.floor(d.pos.y/this.cellSize),m=Math.floor((d.pos.x+d.size.x)/this.cellSize)+1,q=Math.floor((d.pos.y+d.size.y)/this.cellSize)+1,r=Math.floor(d.pos.x/this.cellSize);
r<m;
r++)for(var g=j;
g<q;
g++)if(b[r])if(b[r][g]){
for(var l=b[r][g],n=0;
n<l.length;
n++)d.touches(l[n])&&!e[l[n].id]&&(e[l[n].id]=!0,ig.Entity.checkPair(d,l[n]));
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
if(ig.ua.mobile)var m=this.dynamicClickableEntityDivs[d].entity_pos_x,
q=this.dynamicClickableEntityDivs[d].entity_pos_y,j=this.dynamicClickableEntityDivs[d].width,e=this.dynamicClickableEntityDivs[d].height,r=Math.floor(m*this.scaleRatioMultiplier.x)+"px",q=Math.floor(q*this.scaleRatioMultiplier.y)+"px",j=Math.floor(j*this.scaleRatioMultiplier.x)+"px",c=Math.floor(e*this.scaleRatioMultiplier.y)+"px";
else var e=ig.domHandler.getElementById("#canvas"),e=ig.domHandler.getOffsets(e),r=e.left,g=e.top,m=this.dynamicClickableEntityDivs[d].entity_pos_x,q=this.dynamicClickableEntityDivs[d].entity_pos_y,
j=this.dynamicClickableEntityDivs[d].width,e=this.dynamicClickableEntityDivs[d].height,r=Math.floor(r+m*c)+"px",q=Math.floor(g+q*c)+"px",j=Math.floor(j*c)+"px",c=Math.floor(e*c)+"px";
ig.domHandler.css(b,{
"float":"left",position:"absolute",left:r,top:q,width:j,height:c,"z-index":3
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
var m=c+"."+ig.Sound.FORMAT.OGG.ext;
ig.ua.mobile?ig.ua.iOS&&
(m=b):(c=navigator.userAgent.toLowerCase(),-1!=c.indexOf("safari")&&-1>=c.indexOf("chrome")&&(m=b));
var q=new XMLHttpRequest;
q.open("GET",m,!0);
q.responseType="arraybuffer";
q.onload=function(){
this.webaudio.context.decodeAudioData(q.response,function(b){
this.webaudio.buffer=b;
this.webaudio.source_loop={

};
this.bgmPlaying?this.play():this.stop()
}.bind(this),function(){
console.log('Error decoding audio "'+m+'".')
})
}.bind(this);
q.send();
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
},ballDeath:{
path:"media/audio/ball-death"
},ballPass:{
path:"media/audio/ball-pass"
},button:{
path:"media/audio/button"
},lose:{
path:"media/audio/lose"
},monsterCreate:{
path:"media/audio/monster-create"
},monsterShoot:{
path:"media/audio/monster-shoot"
},
win:{
path:"media/audio/win"
}
},bgm:{
background:{
path:"media/audio/bgm",startOgg:0,endOgg:15.253,startMp3:0,endMp3:15.253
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
for(var m=b[j],q="undefined"!=typeof m.identifier?m.identifier:"undefined"!=typeof m.pointerId?m.pointerId:1,r=(m.clientX-e.left)/c,m=(m.clientY-e.top)/d,g=0;
g<this.touches.length;
++g)this.touches[g].identifier==q&&this.touches.splice(g,1);
this.touches.push({
x:r,y:m,identifier:q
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
var q=(b.clientY-e.top)/d;
this.touches[m].x=(b.clientX-e.left)/c;
this.touches[m].y=q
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
splashDesktop:new ig.Image("media/graphics/splash/desktop/cover.jpg"),splashMobile:new ig.Image("media/graphics/splash/mobile/cover.jpg"),loadingBarBg:new ig.Image("media/graphics/splash/loading-bar-bg.png"),loadingBar:new ig.Image("media/graphics/splash/loading-bar.png"),init:function(b,c){
this.parent(b,c);
ig.apiHandler.run("MJSPreroll")
},end:function(){
this.parent();

if(ig.ua.mobile){
var b=ig.domHandler.getElementById("#play");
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
ig.system.context.fillStyle="#000";
ig.system.context.fillRect(0,0,ig.system.width,ig.system.height);
var b,c,d,e;
ig.ua.mobile?(b=this.loadingBarBg.width,c=this.loadingBarBg.height,d=0.5*ig.system.width-b/2,e=7*ig.system.height/8-c/2,this.splashMobile.draw(0,0)):(b=this.loadingBarBg.width,c=this.loadingBarBg.height,d=0.5*ig.system.width-b/2,e=7*ig.system.height/8-c/2,this.splashDesktop.draw(0,0));
this.loadingBarBg.draw(d,e);
this.loadingBar.draw(d,
e,0,0,b*this._drawStatus,c)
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

},q={

},r=0,g=!1,l=!1,n=!1;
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
n=b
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
for(d in m)this.initStart(d,m,b,j),this.initDelta(d,q,b,m)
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
for(property in q)this.propUpdate(property,b,j,q,d);
if(1<=c){
if(0==this.loopNum||
!this.loop){
this.complete=!0;
if(this.onComplete)this.onComplete();
n&&n.start();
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
for(property in m)this.initDelta(property,q,b,m);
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
var m=window.innerHeight/mobileHeight,q=window.innerWidth/
mobileWidth;
j.css("left",this.pos.x*q);
j.css("top",this.pos.y*m);
j.css("width",this.size.x*q);
j.css("height",this.size.y*m)
}else m=w/2-destW/2,q=h/2-destH/2,console.log(m,q),j.css("left",m+this.pos.x*multiplier),j.css("top",q+this.pos.y*multiplier),j.css("width",this.size.x*multiplier),j.css("height",this.size.y*multiplier);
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
},init:function(b,c,d){
this.parent(b,c,d);
this.oriPos.x=this.pos.x;
this.oriPos.y=this.pos.y;
this.setPosition()
},update:function(){
this.parent();
this.killOutOfLayer()
},killOutOfLayer:function(){
!1!=this.killOutLayer&&(this.pos.x<ig.game.screen.x-this.size.x||this.pos.x>ig.game.screen.x+ig.system.width||this.pos.y<ig.game.screen.y-this.size.y||this.pos.y>
ig.game.screen.y+ig.system.height)&&this.kill()
},setSpriteSheet:function(b){
this[b+"Sheet"]=new ig.AnimationSheet(this[b+"SheetInfo"].sheetImage.path,this[b+"SheetInfo"].sheetImage.width/this[b+"SheetInfo"].sheetX,this[b+"SheetInfo"].sheetImage.height/this[b+"SheetInfo"].sheetY)
},setSize:function(b){
this.size.x=this[b+"SheetInfo"].sheetImage.width/this[b+"SheetInfo"].sheetX;
this.size.y=this[b+"SheetInfo"].sheetImage.height/this[b+"SheetInfo"].sheetY
},setPosition:function(){
"center"==this.horizontal?
this.pos.x-=this.size.x/2:"left"==this.horizontal?this.pos.x=this.pos.x:"right"==this.horizontal&&(this.pos.x-=this.size.x);
"center"==this.vertical?this.pos.y-=this.size.y/2:"top"==this.vertical?this.pos.y=this.pos.y:"bottom"==this.vertical&&(this.pos.y-=this.size.y)
},setFlip:function(){
!0==this.flip.x&&(this.curentAnimation.flip.x=!0);
!0==this.flip.y&&(this.curentAnimation.flip.y=!0)
}
})
});
ig.baked=!0;

ig.module("game.entities.buttons.button").requires("impact.entity","plugins.data.vector","game.entities.others.marketjs-entity").defines(function(){
EntityButton=EntityMarketjsEntity.extend({
collides:ig.Entity.COLLIDES.NEVER,type:ig.Entity.TYPE.A,fillColor:null,isEnabled:!0,enabled:!0,init:function(b,c,d){
this.parent(b,c,d);
!ig.global.wm&&!isNaN(d.zIndex)&&(this.zIndex=d.zIndex);
b=Math.floor(256*Math.random());
c=Math.floor(256*Math.random());
d=Math.floor(256*Math.random());
this.fillColor="rgba("+b+
","+d+","+c+",1)"
},update:function(){
this.parent()
},clicked:function(){

},clicking:function(){

},released:function(){

},setEnabled:function(b){
!0==b?(this.type=ig.Entity.TYPE.A,this.isEnabled=!0):(this.type=ig.Entity.TYPE.NONE,this.isEnabled=!1)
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
var q=Math.floor(this.pos.y*ig.sizeHandler.scaleRatioMultiplier.y)+"px",r=Math.floor(this.size.x*ig.sizeHandler.scaleRatioMultiplier.x)+"px";
d=Math.floor(this.size.y*ig.sizeHandler.scaleRatioMultiplier.y)+"px"
}else e=ig.domHandler.getElementById("#canvas"),e=ig.domHandler.getOffsets(e),q=e.top,e=Math.floor(e.left+this.pos.x*d)+"px",q=Math.floor(q+this.pos.y*d)+"px",r=Math.floor(this.size.x*
d)+"px",d=Math.floor(this.size.y*d)+"px";
ig.domHandler.css(j,{
"float":"left",position:"absolute",left:e,top:q,width:r,height:d,"z-index":3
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

ig.module("game.entities.buttons.button-text").requires("game.entities.buttons.button","plugins.data.vector").defines(function(){
EntityButtonText=EntityButton.extend({
textColor:"#FFFFFF",init:function(b,c,d){
this.setSpriteSheet("idle");
this.setSize("idle");
this.currentAnim=this.idle=new ig.Animation(this.idleSheet,0.1,[0]);
this.parent(b,c,d);
this.context=ig.system.context
},draw:function(){
this.parent();
this.context.font=this.textSize+"px foo";
this.context.textAlign="center";
this.context.textBaseline=
"middle";
this.context.fillStyle=this.textColor;
this.context.fillText(this.text,this.pos.x+this.size.x/2,this.pos.y+this.size.y/2)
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

ig.module("game.entities.buttons.button-more-games").requires("game.entities.buttons.button-text","plugins.clickable-div-layer").defines(function(){
EntityButtonMoreGames=EntityButtonText.extend({
type:ig.Entity.TYPE.A,idleSheetInfo:{
sheetImage:new ig.Image("media/graphics/game/buttons/btn-menu-bg.png"),sheetX:1,sheetY:1
},size:{
x:64,y:66
},clickableLayer:null,link:null,newWindow:!1,div_layer_name:"more-games",name:"moregames",killOutLayer:!1,zIndex:2,init:function(b,c,d){
this.setSpriteSheet("idle");

this.setSize("idle");
this.currentAnim=this.idle=new ig.Animation(this.idleSheet,0.1,[0]);
this.parent(b,c,d);
ig.global.wm||(this.div_layer_name=d.div_layer_name?d.div_layer_name:"more-games",_SETTINGS.MoreGames.Enabled?(_SETTINGS.MoreGames.Link&&(this.link=_SETTINGS.MoreGames.Link),_SETTINGS.MoreGames.NewWindow&&(this.newWindow=_SETTINGS.MoreGames.NewWindow),this.clickableLayer=new ClickableDivLayer(this)):this.kill(),this.pos.y+=ig.system.height,this.easeIn(0.5))
},show:function(){
var b=ig.domHandler.getElementById("#"+
this.div_layer_name);
ig.domHandler.show(b)
},hide:function(){
var b=ig.domHandler.getElementById("#"+this.div_layer_name);
ig.domHandler.hide(b)
},easeIn:function(b){
this.tween({
pos:{
x:this.pos.x,y:this.oriPos.y-this.size.y/2
}
},b,{
easing:ig.Tween.Easing.Linear.EaseNone,onComplete:function(){

}.bind(this)
}).start()
},easeOut:function(b){
this.tween({
pos:{
x:this.pos.x,y:this.oriPos.y+ig.system.height-this.size.y/2
}
},b,{
easing:ig.Tween.Easing.Linear.EaseNone,onComplete:function(){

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
checkAgainst:ig.Entity.TYPE.BOTH,isFirstPressed:!1,isPressed:!1,isReleased:!1,isHovering:!1,hoveringItem:null,objectArray:[],clickedObjectList:[],ignorePause:!0,zIndex:5E3,type:ig.Entity.TYPE.A,check:function(b){
this.objectArray.push(b)
},clickObject:function(b){
this.isFirstPressed&&"function"==typeof b.clicked&&(b.clicked(),this.addToClickedObjectList(b));
this.isPressed&&!this.isReleased&&
"function"==typeof b.clicking&&b.clicking();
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
if(null!=b)null!=this.hoveringItem?this.hoveringItem!=b&&("function"==typeof this.hoveringItem.leave&&this.hoveringItem.leave(),
"function"==typeof b.over&&b.over()):"function"==typeof b.over&&b.over(),this.hoveringItem=b,this.clickObject(b),this.objectArray=[];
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
var m=w/2-destW/2,q=h/
2-destH/2;
w==mobileWidth?($("#"+j.id).css("left",this.pos.x),$("#"+j.id).css("top",this.pos.y)):($("#"+j.id).css("left",m+this.pos.x*multiplier),$("#"+j.id).css("top",q+this.pos.y*multiplier));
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

ig.module("game.entities.maps.roof").requires("game.entities.others.marketjs-entity").defines(function(){
EntityRoof=EntityMarketjsEntity.extend({
idleSheetInfo:null,gravityFactor:0,zIndex:550,type:ig.Entity.TYPE.B,init:function(b,c,d){
this.setSpriteSheet("idle");
this.setSize("idle");
this.currentAnim=this.idle=new ig.Animation(this.idleSheet,1,[0]);
this.parent(b,c,d)
}
})
});
ig.baked=!0;

ig.module("game.entities.maps.roof1").requires("game.entities.maps.roof").defines(function(){
EntityRoof1=EntityRoof.extend({
idleSheetInfo:{
sheetImage:new ig.Image("media/graphics/game/maps/roof1.png"),sheetX:1,sheetY:1
}
})
});
ig.baked=!0;
ig.module("game.entities.maps.roof2").requires("game.entities.maps.roof").defines(function(){
EntityRoof2=EntityRoof.extend({
idleSheetInfo:{
sheetImage:new ig.Image("media/graphics/game/maps/roof2.png"),sheetX:1,sheetY:1
}
})
});
ig.baked=!0;

ig.module("game.entities.maps.roof3").requires("game.entities.maps.roof").defines(function(){
EntityRoof3=EntityRoof.extend({
idleSheetInfo:{
sheetImage:new ig.Image("media/graphics/game/maps/roof3.png"),sheetX:1,sheetY:1
}
})
});
ig.baked=!0;

ig.module("game.entities.environments.environment").requires("game.entities.others.marketjs-entity").defines(function(){
EntityEnvironment=EntityMarketjsEntity.extend({
gravityFactor:0,zIndex:3,init:function(b,c,d){
this.setSpriteSheet("idle");
this.setSize("idle");
this.currentAnim=this.idle=new ig.Animation(this.idleSheet,1,[0],!0);
this.parent(b,c,d);
this.zIndex=9+this.pos.y+this.size.y
}
})
});
ig.baked=!0;

ig.module("game.entities.environments.house1").requires("game.entities.environments.environment").defines(function(){
EntityHouse1=EntityEnvironment.extend({
idleSheetInfo:{
sheetImage:new ig.Image("media/graphics/game/environments/house1.png"),sheetX:1,sheetY:1
}
})
});
ig.baked=!0;

ig.module("game.entities.environments.house2").requires("game.entities.environments.environment").defines(function(){
EntityHouse2=EntityEnvironment.extend({
idleSheetInfo:{
sheetImage:new ig.Image("media/graphics/game/environments/house2.png"),sheetX:1,sheetY:1
}
})
});
ig.baked=!0;

ig.module("game.entities.environments.house3").requires("game.entities.environments.environment").defines(function(){
EntityHouse3=EntityEnvironment.extend({
idleSheetInfo:{
sheetImage:new ig.Image("media/graphics/game/environments/house3.png"),sheetX:1,sheetY:1
}
})
});
ig.baked=!0;

ig.module("game.entities.environments.house4").requires("game.entities.environments.environment").defines(function(){
EntityHouse4=EntityEnvironment.extend({
idleSheetInfo:{
sheetImage:new ig.Image("media/graphics/game/environments/house4.png"),sheetX:1,sheetY:1
}
})
});
ig.baked=!0;

ig.module("game.entities.environments.mountain1").requires("game.entities.environments.environment").defines(function(){
EntityMountain1=EntityEnvironment.extend({
idleSheetInfo:{
sheetImage:new ig.Image("media/graphics/game/environments/mountain1.png"),sheetX:1,sheetY:1
}
})
});
ig.baked=!0;

ig.module("game.entities.environments.mountain2").requires("game.entities.environments.environment").defines(function(){
EntityMountain2=EntityEnvironment.extend({
idleSheetInfo:{
sheetImage:new ig.Image("media/graphics/game/environments/mountain2.png"),sheetX:1,sheetY:1
}
})
});
ig.baked=!0;

ig.module("game.entities.environments.tree1").requires("game.entities.environments.environment").defines(function(){
EntityTree1=EntityEnvironment.extend({
idleSheetInfo:{
sheetImage:new ig.Image("media/graphics/game/environments/tree1.png"),sheetX:1,sheetY:1
}
})
});
ig.baked=!0;

ig.module("game.entities.environments.tree2").requires("game.entities.environments.environment").defines(function(){
EntityTree2=EntityEnvironment.extend({
idleSheetInfo:{
sheetImage:new ig.Image("media/graphics/game/environments/tree2.png"),sheetX:1,sheetY:1
}
})
});
ig.baked=!0;

ig.module("game.entities.environments.thicket1").requires("game.entities.environments.environment").defines(function(){
EntityThicket1=EntityEnvironment.extend({
idleSheetInfo:{
sheetImage:new ig.Image("media/graphics/game/environments/thicket1.png"),sheetX:1,sheetY:1
}
})
});
ig.baked=!0;

ig.module("game.entities.environments.thicket2").requires("game.entities.environments.environment").defines(function(){
EntityThicket2=EntityEnvironment.extend({
idleSheetInfo:{
sheetImage:new ig.Image("media/graphics/game/environments/thicket2.png"),sheetX:1,sheetY:1
}
})
});
ig.baked=!0;

ig.module("game.entities.environments.monster-warning-board1").requires("game.entities.environments.environment").defines(function(){
EntityMonsterWarningBoard1=EntityEnvironment.extend({
idleSheetInfo:{
sheetImage:new ig.Image("media/graphics/game/environments/monster-warning-board1.png"),sheetX:1,sheetY:1
}
})
});
ig.baked=!0;

ig.module("game.entities.environments.monster-warning-board2").requires("game.entities.environments.environment").defines(function(){
EntityMonsterWarningBoard2=EntityEnvironment.extend({
idleSheetInfo:{
sheetImage:new ig.Image("media/graphics/game/environments/monster-warning-board2.png"),sheetX:1,sheetY:1
}
})
});
ig.baked=!0;

ig.module("game.entities.environments.cactus1").requires("game.entities.environments.environment").defines(function(){
EntityCactus1=EntityEnvironment.extend({
idleSheetInfo:{
sheetImage:new ig.Image("media/graphics/game/environments/cactus1.png"),sheetX:1,sheetY:1
}
})
});
ig.baked=!0;

ig.module("game.entities.environments.hill1").requires("game.entities.environments.environment").defines(function(){
EntityHill1=EntityEnvironment.extend({
idleSheetInfo:{
sheetImage:new ig.Image("media/graphics/game/environments/hill1.png"),sheetX:1,sheetY:1
}
})
});
ig.baked=!0;

ig.module("game.entities.environments.windmill1").requires("game.entities.environments.environment").defines(function(){
EntityWindmill1=EntityEnvironment.extend({
idleSheetInfo:{
sheetImage:new ig.Image("media/graphics/game/environments/windmill1.png"),sheetX:1,sheetY:1
}
})
});
ig.baked=!0;

ig.module("game.entities.monsters.monster-area").requires("game.entities.others.marketjs-entity").defines(function(){
EntityMonsterArea=EntityMarketjsEntity.extend({
withBall:!1,checkAgainst:ig.Entity.TYPE.B,zIndex:1,killOutLayer:!1,target:null,indexTarget:null,monsterWarning:null,dragdrop:!0,init:function(b,c,d){
this.parent(b,c,d)
},update:function(){
this.parent();
this.indexTarget=0
},check:function(b){
this.parent();
b instanceof EntityBall&&!1==this.dragdrop&&(this.withBall=!0,this.target=b)
},draw:function(){
this.parent();

!0==this.dragdrop&&(ig.system.context.fillStyle="rgba(255, 255, 255, 0.5)",ig.system.context.fillRect(this.pos.x,this.pos.y,this.size.x,this.size.y),ig.system.context.fillStyle=!0==this.monsterWarning?"rgba(255, 0, 0, 0.5)":"#99ff00",ig.system.context.fillRect(this.pos.x+this.size.x/2-ig.game.hsFloor.x,this.pos.y+this.size.y/2-ig.game.hsFloor.y,ig.game.sizeFloor.x,ig.game.sizeFloor.y))
}
})
});
ig.baked=!0;

ig.module("game.entities.monsters.monster").requires("game.entities.others.marketjs-entity","game.entities.monsters.monster-area","impact.timer").defines(function(){
EntityMonster=EntityMarketjsEntity.extend({
monsterWarning:!1,monsterArea:[],type:ig.Entity.TYPE.A,checkAgainst:ig.Entity.TYPE.BOTH,move:{
x:0,y:0
},monsterArea:[],dragdrop:!0,delayShootTime:1,bulletTargets:{
x:null,y:null
},init:function(b,c,d){
this.setSpriteSheet("idle");
this.setSize("idle");
this.idle=new ig.Animation(this.idleSheet,0.1,
[0,1,2,1,0],!0);
this.currentAnim=this.create=new ig.Animation(this.idleSheet,0.1,[0]);
this.parent(b,c,d);
this.monsterArea=ig.game.spawnEntity(EntityMonsterArea,this.pos.x,this.pos.y,{
size:{
x:ig.game.sizeFloor.x*this.bulletTargets.x,y:ig.game.sizeFloor.y*this.bulletTargets.y
}
});
this.pos.y+=ig.game.sizeFloor.y/4;
this.delayShoot=new ig.Timer(this.delayShootTime);
ig.game.monsterCreate=null;
this.zIndex=1211
},update:function(){
!0!=ig.game.isPaused&&(this.parent(),0<=this.delayShoot.delta()&&!1==this.dragdrop&&
(this.doShoot(),this.delayShoot.reset()),this.oriPos.x=0<this.move.x?ig.game.center.x+(this.move.x*ig.game.sizeFloor.x-ig.game.hsFloor.x):ig.game.center.x+(this.move.x*ig.game.sizeFloor.x+ig.game.hsFloor.x),this.oriPos.y=0<this.move.y?ig.game.center.y+(this.move.y*ig.game.sizeFloor.y-ig.game.hsFloor.y):ig.game.center.y+(this.move.y*ig.game.sizeFloor.y+ig.game.hsFloor.y),this.pos.x=this.oriPos.x-this.size.x/2,this.pos.y=this.oriPos.y+ig.game.sizeFloor.y/4-this.size.y,this.monsterArea.pos.x=this.oriPos.x-
this.monsterArea.size.x/2,this.monsterArea.pos.y=this.oriPos.y-this.monsterArea.size.y/2,this.monsterArea.monsterWarning=this.monsterWarning)
},doShoot:function(){
!0==this.monsterArea.withBall&&!1==this.monsterArea.target.death&&this.monsterArea.touches(this.monsterArea.target)&&(this.currentAnim.rewind(),ig.game.spawnEntity("EntityMonster"+this.monsterId+"Bullet",this.oriPos.x,this.oriPos.y,{
ball:this.monsterArea.target,zIndex:this.zIndex-1,range:{
x:this.bulletTargets.x*ig.game.sizeFloor.x/2,y:this.bulletTargets.y*
ig.game.sizeFloor.y/2
}
}),!0==ig.soundHandler.sfxPlayer.soundList.monsterShoot._sounds[0]._ended&&ig.soundHandler.sfxPlayer.play(ig.soundHandler.sfxPlayer.soundList.monsterShoot),this.withBall=!1)
},fixPosition:function(){
this.dragdrop=!1;
this.currentAnim=this.idle;
this.monsterArea.dragdrop=!1;
this.zIndex=9+this.pos.y+this.size.y;
ig.soundHandler.sfxPlayer.play(ig.soundHandler.sfxPlayer.soundList.monsterCreate)
},kill:function(){
this.parent();
this.monsterArea.kill()
},check:function(){
this.parent()
}
})
});

ig.baked=!0;

ig.module("game.entities.balls.explode").requires("game.entities.others.marketjs-entity").defines(function(){
EntityExplode=EntityMarketjsEntity.extend({
idleSheetInfo:{
sheetImage:new ig.Image("media/graphics/game/balls/explode.png"),sheetX:1,sheetY:1
},gravityFactor:0,zIndex:2,bodyScale:0.1,bodyAlpha:1,init:function(b,c,d){
this.setSpriteSheet("idle");
this.setSize("idle");
this.currentAnim=this.idle=new ig.Animation(this.idleSheet,0.1,[0]);
this.parent(b,c,d);
this.easeIdle()
},update:function(){
!0!=ig.game.isPaused&&
(this.parent(),this.setScale(this.bodyScale,this.bodyScale),this.currentAnim.alpha=this.bodyAlpha)
},easeIdle:function(){
this.tween({
bodyScale:0.7
},0.1,{
easing:ig.Tween.Easing.Linear.EaseNone,onComplete:function(){
this.tween({
bodyAlpha:0
},0.5,{
easing:ig.Tween.Easing.Linear.EaseNone,onComplete:function(){
this.kill()
}.bind(this)
}).start()
}.bind(this)
}).start()
}
})
});
ig.baked=!0;

ig.module("game.entities.monsters.monster-bullet").requires("game.entities.others.marketjs-entity","game.entities.balls.explode").defines(function(){
EntityMonsterBullet=EntityMarketjsEntity.extend({
checkAgainst:ig.Entity.TYPE.BOTH,killOutLayer:!1,bodyScale:0.1,curve:7,onRoof:!1,timeFly:0.5,outOfMonsterBody:!1,distancePercent:0,target:{
x:null,y:null
},init:function(b,c,d){
this.setSpriteSheet("idle");
this.setSize("idle");
this.currentAnim=this.idle=new ig.Animation(this.idleSheet,0.1,[0]);
this.parent(b,
c,d);
this.maxHigh=2*ig.game.sizeFloor.y;
"monster-info"!=this.controlledBy&&(this.target.x=this.ball.pos.x);
this.easeOut()
},update:function(){
if(!0!=ig.game.isPaused&&(!0==this.onFloor&&this.kill(),this.parent(),"monster-info"!=this.controlledBy)){
this.pos.x=this.oriPos.x+(this.ball.pos.x+this.size.x/2-this.oriPos.x)*this.distancePercent+this.size.x/2;
this.pos.y=this.oriPos.y+(this.ball.pos.y+this.size.y/2-this.oriPos.y)*this.distancePercent+this.size.y/2;
this.setScale(this.bodyScale,this.bodyScale);

var b=((7-Math.abs(Math.pow(this.curve/3,2)))/7-0.22222222222222207)*-this.maxHigh;
this.pos.y+=b;
this.pos.x-=this.size.x/2;
this.pos.y-=this.size.y/2;
!0==this.outOfMonsterBody&&(this.zIndex=551+this.pos.y+this.size.y)
}
},easeOut:function(){
this.tween({
bodyScale:0.75,curve:0
},this.timeFly/2,{
delay:0,easing:ig.Tween.Easing.Linear.EaseNone,onComplete:function(){
this.outOfMonsterBody=!0;
this.tween({
bodyScale:0.5,curve:-7
},this.timeFly/2,{
delay:0,easing:ig.Tween.Easing.Linear.EaseNone,onComplete:function(){
this.onFloor=
!0;
!0==this.onRoof&&this.kill()
}.bind(this)
}).start()
}.bind(this)
}).start();
this.tween({
currentAnim:{
angle:this.toRadian(0>this.target.x-this.oriPos.x?-180:180)
},distancePercent:1
},this.timeFly,{
delay:0,easing:ig.Tween.Easing.Linear.EaseNone,onComplete:function(){

}.bind(this)
}).start()
},toRadian:function(b){
return b*Math.PI/180
},check:function(b){
this.parent();
this.onRoof=b instanceof EntityRoof?!0:!1;
b instanceof EntityBall&&!0==this.onFloor&&!1==this.onRoof&&(b.health-=this.power,this.kill());
this.outOfMonsterBody=
b instanceof EntityMonster&&!1==this.outOfMonsterBody?!1:!0
}
})
});
ig.baked=!0;

ig.module("game.entities.monsters.monster1").requires("game.entities.monsters.monster","game.entities.monsters.monster-bullet").defines(function(){
EntityMonster1=EntityMonster.extend({
idleSheetInfo:{
sheetImage:new ig.Image("media/graphics/game/monsters/monster1.png"),sheetX:3,sheetY:1
},bulletTargets:{
x:3,y:3
},monsterId:1,objectId:41,delayShootTime:1
});
EntityMonster1Bullet=EntityMonsterBullet.extend({
idleSheetInfo:{
sheetImage:new ig.Image("media/graphics/game/monsters/monster1-bullet.png"),sheetX:1,
sheetY:1
},power:1
})
});
ig.baked=!0;

ig.module("game.entities.monsters.monster2").requires("game.entities.monsters.monster","game.entities.monsters.monster-bullet").defines(function(){
EntityMonster2=EntityMonster.extend({
idleSheetInfo:{
sheetImage:new ig.Image("media/graphics/game/monsters/monster2.png"),sheetX:3,sheetY:1
},bulletTargets:{
x:3,y:3
},monsterId:2,objectId:42,delayShootTime:1
});
EntityMonster2Bullet=EntityMonsterBullet.extend({
idleSheetInfo:{
sheetImage:new ig.Image("media/graphics/game/monsters/monster2-bullet.png"),sheetX:1,
sheetY:1
},power:2
})
});
ig.baked=!0;

ig.module("game.entities.monsters.monster3").requires("game.entities.monsters.monster","game.entities.monsters.monster-bullet").defines(function(){
EntityMonster3=EntityMonster.extend({
idleSheetInfo:{
sheetImage:new ig.Image("media/graphics/game/monsters/monster3.png"),sheetX:3,sheetY:1
},bulletTargets:{
x:3,y:3
},monsterId:3,objectId:43,delayShootTime:0.9
});
EntityMonster3Bullet=EntityMonsterBullet.extend({
idleSheetInfo:{
sheetImage:new ig.Image("media/graphics/game/monsters/monster3-bullet.png"),sheetX:1,
sheetY:1
},power:4
})
});
ig.baked=!0;

ig.module("game.entities.monsters.monster4").requires("game.entities.monsters.monster","game.entities.monsters.monster-bullet").defines(function(){
EntityMonster4=EntityMonster.extend({
idleSheetInfo:{
sheetImage:new ig.Image("media/graphics/game/monsters/monster4.png"),sheetX:3,sheetY:1
},bulletTargets:{
x:3,y:3
},monsterId:4,objectId:44,delayShootTime:0.9
});
EntityMonster4Bullet=EntityMonsterBullet.extend({
idleSheetInfo:{
sheetImage:new ig.Image("media/graphics/game/monsters/monster4-bullet.png"),sheetX:1,
sheetY:1
},power:8
})
});
ig.baked=!0;

ig.module("game.entities.monsters.monster5").requires("game.entities.monsters.monster","game.entities.monsters.monster-bullet").defines(function(){
EntityMonster5=EntityMonster.extend({
idleSheetInfo:{
sheetImage:new ig.Image("media/graphics/game/monsters/monster5.png"),sheetX:3,sheetY:1
},bulletTargets:{
x:5,y:3
},monsterId:5,objectId:45,delayShootTime:0.8
});
EntityMonster5Bullet=EntityMonsterBullet.extend({
idleSheetInfo:{
sheetImage:new ig.Image("media/graphics/game/monsters/monster5-bullet.png"),sheetX:1,
sheetY:1
},power:16
})
});
ig.baked=!0;

ig.module("game.entities.monsters.monster6").requires("game.entities.monsters.monster","game.entities.monsters.monster-bullet").defines(function(){
EntityMonster6=EntityMonster.extend({
idleSheetInfo:{
sheetImage:new ig.Image("media/graphics/game/monsters/monster6.png"),sheetX:3,sheetY:1
},bulletTargets:{
x:5,y:3
},monsterId:6,objectId:46,delayShootTime:0.8
});
EntityMonster6Bullet=EntityMonsterBullet.extend({
idleSheetInfo:{
sheetImage:new ig.Image("media/graphics/game/monsters/monster6-bullet.png"),sheetX:1,
sheetY:1
},power:32
})
});
ig.baked=!0;

ig.module("game.entities.monsters.monster7").requires("game.entities.monsters.monster","game.entities.monsters.monster-bullet").defines(function(){
EntityMonster7=EntityMonster.extend({
idleSheetInfo:{
sheetImage:new ig.Image("media/graphics/game/monsters/monster7.png"),sheetX:3,sheetY:1
},bulletTargets:{
x:3,y:5
},monsterId:7,objectId:47,delayShootTime:0.7
});
EntityMonster7Bullet=EntityMonsterBullet.extend({
idleSheetInfo:{
sheetImage:new ig.Image("media/graphics/game/monsters/monster7-bullet.png"),sheetX:1,
sheetY:1
},power:64
})
});
ig.baked=!0;

ig.module("game.entities.monsters.monster8").requires("game.entities.monsters.monster","game.entities.monsters.monster-bullet").defines(function(){
EntityMonster8=EntityMonster.extend({
idleSheetInfo:{
sheetImage:new ig.Image("media/graphics/game/monsters/monster8.png"),sheetX:3,sheetY:1
},bulletTargets:{
x:3,y:5
},monsterId:8,objectId:48,delayShootTime:0.7
});
EntityMonster8Bullet=EntityMonsterBullet.extend({
idleSheetInfo:{
sheetImage:new ig.Image("media/graphics/game/monsters/monster8-bullet.png"),sheetX:1,
sheetY:1
},power:128
})
});
ig.baked=!0;

ig.module("game.entities.monsters.monster9").requires("game.entities.monsters.monster","game.entities.monsters.monster-bullet").defines(function(){
EntityMonster9=EntityMonster.extend({
idleSheetInfo:{
sheetImage:new ig.Image("media/graphics/game/monsters/monster9.png"),sheetX:3,sheetY:1
},bulletTargets:{
x:5,y:5
},monsterId:9,objectId:49,delayShootTime:0.6
});
EntityMonster9Bullet=EntityMonsterBullet.extend({
idleSheetInfo:{
sheetImage:new ig.Image("media/graphics/game/monsters/monster9-bullet.png"),sheetX:1,
sheetY:1
},power:256
})
});
ig.baked=!0;

ig.module("game.entities.monsters.monster10").requires("game.entities.monsters.monster","game.entities.monsters.monster-bullet").defines(function(){
EntityMonster10=EntityMonster.extend({
idleSheetInfo:{
sheetImage:new ig.Image("media/graphics/game/monsters/monster10.png"),sheetX:3,sheetY:1
},bulletTargets:{
x:5,y:5
},monsterId:10,objectId:50,delayShootTime:0.6
});
EntityMonster10Bullet=EntityMonsterBullet.extend({
idleSheetInfo:{
sheetImage:new ig.Image("media/graphics/game/monsters/monster10-bullet.png"),sheetX:1,
sheetY:1
},power:512
})
});
ig.baked=!0;

ig.module("game.entities.balls.ball").requires("game.entities.others.marketjs-entity","game.entities.balls.explode").defines(function(){
EntityBall=EntityMarketjsEntity.extend({
type:ig.Entity.TYPE.B,checkAgainst:ig.Entity.TYPE.A,gravityFactor:0,maxHealth:null,energiTransfer:null,hpBall:new ig.Image("media/graphics/game/balls/hp-ball.png"),bgHpBall:new ig.Image("media/graphics/game/balls/bg-hp-ball.png"),borderHpBall:new ig.Image("media/graphics/game/balls/border-hp-ball.png"),death:!1,speed:0,killOutLayer:!1,
onLayout:!1,init:function(b,c,d){
this.setSpriteSheet("idle");
this.setSize("idle");
this.currentAnim=this.idle=new ig.Animation(this.idleSheet,0.1,[0,1,2]);
this.health=this.maxHealth;
this.parent(b,c,d)
},check:function(b){
this.parent();
if(b instanceof EntityBallPath){
null==b.lastBall&&(b.lastBall=this.ballIndex);
if(b.lastBall!=this.ballIndex){
b.lastBall=this.ballIndex;
var c=b.pathType1;
b.pathType1=b.pathType2;
b.pathType2=c
}0<this.vel.x&&0==this.vel.y&&this.pos.x+this.size.x/2>b.pos.x+b.size.x/2?this.movement(b):
0>this.vel.x&&0==this.vel.y&&this.pos.x+this.size.x/2<b.pos.x+b.size.x/2?this.movement(b):0==this.vel.x&&0<this.vel.y&&this.pos.y+this.size.y/2>b.pos.y+b.size.y/2?this.movement(b):0==this.vel.x&&0>this.vel.y&&this.pos.y+this.size.y/2<b.pos.y+b.size.y/2&&this.movement(b)
}
},movement:function(b){
"right"==b.pathType1?(this.vel.x=this.speed,this.vel.y=0):"left"==b.pathType1?(this.vel.x=-this.speed,this.vel.y=0):"up"==b.pathType1?(this.vel.x=0,this.vel.y=-this.speed):"down"==b.pathType1&&(this.vel.x=0,
this.vel.y=this.speed)
},draw:function(){
this.parent();
this.borderHpBall.draw(this.pos.x+this.size.x/2-this.borderHpBall.width/2,this.pos.y-this.size.y/4-this.borderHpBall.height/2);
this.bgHpBall.draw(this.pos.x+this.size.x/2-this.bgHpBall.width/2,this.pos.y-this.size.y/4-this.bgHpBall.height/2);
0<this.hpBall.width*this.health&&this.hpBall.draw(this.pos.x+this.size.x/2-this.hpBall.width/2,this.pos.y-this.size.y/4-this.hpBall.height/2,0,0,this.hpBall.width*this.health/this.maxHealth,this.hpBall.height)
},
update:function(){
!0!=ig.game.isPaused&&(this.parent(),0>=this.health&&this.kill(),this.pos.x<ig.game.screen.x-this.size.x||this.pos.x>ig.game.screen.x+ig.system.width||this.pos.y<ig.game.screen.y-this.size.y||this.pos.y>ig.game.screen.y+ig.system.height?!0==this.onLayout&&(ig.game.pointBall+=this.health,this.onLayout=!1,this.kill()):this.onLayout=!0,this.zIndex=9+this.pos.y+this.size.y)
},kill:function(){
this.parent();
this.death=!0;
!0==this.onLayout?(ig.game.energy=ig.game.energy+this.energiTransfer>
ig.game.energyFull?ig.game.energyFull:ig.game.energy+this.energiTransfer,ig.game.spawnEntity(EntityExplode,this.pos.x+this.size.x/2,this.pos.y+this.size.y/2,{
horizontal:"center",vertical:"center"
}),ig.soundHandler.sfxPlayer.play(ig.soundHandler.sfxPlayer.soundList.ballDeath)):ig.soundHandler.sfxPlayer.play(ig.soundHandler.sfxPlayer.soundList.ballPass)
}
})
});
ig.baked=!0;

ig.module("game.entities.balls.ball1").requires("game.entities.balls.ball").defines(function(){
EntityBall1=EntityBall.extend({
idleSheetInfo:{
sheetImage:new ig.Image("media/graphics/game/balls/ball1.png"),sheetX:4,sheetY:1
},zIndex:2,maxHealth:1,energiTransfer:1
})
});
ig.baked=!0;

ig.module("game.entities.balls.ball2").requires("game.entities.balls.ball").defines(function(){
EntityBall2=EntityBall.extend({
idleSheetInfo:{
sheetImage:new ig.Image("media/graphics/game/balls/ball2.png"),sheetX:4,sheetY:1
},zIndex:2,maxHealth:2,energiTransfer:1
})
});
ig.baked=!0;

ig.module("game.entities.balls.ball3").requires("game.entities.balls.ball").defines(function(){
EntityBall3=EntityBall.extend({
idleSheetInfo:{
sheetImage:new ig.Image("media/graphics/game/balls/ball3.png"),sheetX:4,sheetY:1
},zIndex:2,maxHealth:4,energiTransfer:1
})
});
ig.baked=!0;

ig.module("game.entities.balls.ball4").requires("game.entities.balls.ball").defines(function(){
EntityBall4=EntityBall.extend({
idleSheetInfo:{
sheetImage:new ig.Image("media/graphics/game/balls/ball4.png"),sheetX:4,sheetY:1
},zIndex:2,maxHealth:8,energiTransfer:2
})
});
ig.baked=!0;

ig.module("game.entities.balls.ball5").requires("game.entities.balls.ball").defines(function(){
EntityBall5=EntityBall.extend({
idleSheetInfo:{
sheetImage:new ig.Image("media/graphics/game/balls/ball5.png"),sheetX:4,sheetY:1
},zIndex:2,maxHealth:16,energiTransfer:2
})
});
ig.baked=!0;

ig.module("game.entities.balls.ball6").requires("game.entities.balls.ball").defines(function(){
EntityBall6=EntityBall.extend({
idleSheetInfo:{
sheetImage:new ig.Image("media/graphics/game/balls/ball6.png"),sheetX:4,sheetY:1
},zIndex:2,maxHealth:32,energiTransfer:2
})
});
ig.baked=!0;

ig.module("game.entities.balls.ball7").requires("game.entities.balls.ball").defines(function(){
EntityBall7=EntityBall.extend({
idleSheetInfo:{
sheetImage:new ig.Image("media/graphics/game/balls/ball7.png"),sheetX:4,sheetY:1
},zIndex:2,maxHealth:8,energiTransfer:3
})
});
ig.baked=!0;

ig.module("game.entities.balls.ball8").requires("game.entities.balls.ball").defines(function(){
EntityBall8=EntityBall.extend({
idleSheetInfo:{
sheetImage:new ig.Image("media/graphics/game/balls/ball8.png"),sheetX:4,sheetY:1
},zIndex:2,maxHealth:16,energiTransfer:3
})
});
ig.baked=!0;

ig.module("game.entities.balls.ball9").requires("game.entities.balls.ball").defines(function(){
EntityBall9=EntityBall.extend({
idleSheetInfo:{
sheetImage:new ig.Image("media/graphics/game/balls/ball9.png"),sheetX:4,sheetY:1
},zIndex:2,maxHealth:32,energiTransfer:3
})
});
ig.baked=!0;

ig.module("game.entities.balls.ball10").requires("game.entities.balls.ball").defines(function(){
EntityBall10=EntityBall.extend({
idleSheetInfo:{
sheetImage:new ig.Image("media/graphics/game/balls/ball10.png"),sheetX:4,sheetY:1
},zIndex:2,maxHealth:64,energiTransfer:4
})
});
ig.baked=!0;

ig.module("game.entities.balls.ball11").requires("game.entities.balls.ball").defines(function(){
EntityBall11=EntityBall.extend({
idleSheetInfo:{
sheetImage:new ig.Image("media/graphics/game/balls/ball11.png"),sheetX:4,sheetY:1
},zIndex:2,maxHealth:128,energiTransfer:4
})
});
ig.baked=!0;

ig.module("game.entities.balls.ball12").requires("game.entities.balls.ball").defines(function(){
EntityBall12=EntityBall.extend({
idleSheetInfo:{
sheetImage:new ig.Image("media/graphics/game/balls/ball12.png"),sheetX:4,sheetY:1
},zIndex:2,maxHealth:256,energiTransfer:4
})
});
ig.baked=!0;

ig.module("game.entities.balls.ball13").requires("game.entities.balls.ball").defines(function(){
EntityBall13=EntityBall.extend({
idleSheetInfo:{
sheetImage:new ig.Image("media/graphics/game/balls/ball13.png"),sheetX:4,sheetY:1
},zIndex:2,maxHealth:64,energiTransfer:5
})
});
ig.baked=!0;

ig.module("game.entities.balls.ball14").requires("game.entities.balls.ball").defines(function(){
EntityBall14=EntityBall.extend({
idleSheetInfo:{
sheetImage:new ig.Image("media/graphics/game/balls/ball14.png"),sheetX:4,sheetY:1
},zIndex:2,maxHealth:128,energiTransfer:5
})
});
ig.baked=!0;

ig.module("game.entities.balls.ball15").requires("game.entities.balls.ball").defines(function(){
EntityBall15=EntityBall.extend({
idleSheetInfo:{
sheetImage:new ig.Image("media/graphics/game/balls/ball15.png"),sheetX:4,sheetY:1
},zIndex:2,maxHealth:256,energiTransfer:5
})
});
ig.baked=!0;

ig.module("game.entities.balls.ball16").requires("game.entities.balls.ball").defines(function(){
EntityBall16=EntityBall.extend({
idleSheetInfo:{
sheetImage:new ig.Image("media/graphics/game/balls/ball16.png"),sheetX:4,sheetY:1
},zIndex:2,maxHealth:512,energiTransfer:6
})
});
ig.baked=!0;

ig.module("game.entities.balls.ball17").requires("game.entities.balls.ball").defines(function(){
EntityBall17=EntityBall.extend({
idleSheetInfo:{
sheetImage:new ig.Image("media/graphics/game/balls/ball17.png"),sheetX:4,sheetY:1
},zIndex:2,maxHealth:1024,energiTransfer:6
})
});
ig.baked=!0;

ig.module("game.entities.balls.ball18").requires("game.entities.balls.ball").defines(function(){
EntityBall18=EntityBall.extend({
idleSheetInfo:{
sheetImage:new ig.Image("media/graphics/game/balls/ball18.png"),sheetX:4,sheetY:1
},zIndex:2,maxHealth:2048,energiTransfer:6
})
});
ig.baked=!0;

ig.module("game.entities.balls.ball-path").requires("game.entities.others.marketjs-entity").defines(function(){
EntityBallPath=EntityMarketjsEntity.extend({
size:{
x:1,y:1
},type:ig.Entity.TYPE.A,gravityFactor:0,zIndex:2,lastBall:null,init:function(b,c,d){
this.parent(b,c,d)
}
})
});
ig.baked=!0;

ig.module("game.entities.ui.wave-progress").requires("game.entities.others.marketjs-entity").defines(function(){
EntityWaveProgress=EntityMarketjsEntity.extend({
waveProgress:new ig.Image("media/graphics/game/ui/game/wave-progress.png"),waveProgressProg:new ig.Image("media/graphics/game/ui/game/wave-progress-prog.png"),waveProgressProgBg:new ig.Image("media/graphics/game/ui/game/wave-progress-prog-bg.png"),zIndex:1221,draw:function(){
this.parent();
this.waveProgress.draw(this.pos.x,this.pos.y);
this.waveProgressProgBg.draw(this.pos.x+
12,this.pos.y+28);
if(null!=ig.game.waveProgress){
var b=(ig.game.waveProgressFull+ig.game.waveProgress.delta())/ig.game.waveProgressFull;
0.2>=b?b=0.2:0.4>=b?b=0.4:0.6>=b?b=0.6:0.8>=b?b=0.8:1>=b&&(b=1);
0<b&&this.waveProgressProg.draw(this.pos.x+12,this.pos.y+28,0,0,this.waveProgressProg.width*b,this.waveProgressProg.height)
}
}
})
});
ig.baked=!0;

ig.module("game.entities.ui.point-ball").requires("game.entities.others.marketjs-entity").defines(function(){
EntityPointBall=EntityMarketjsEntity.extend({
pointBall:new ig.Image("media/graphics/game/ui/game/point-ball.png"),pointBallProg:new ig.Image("media/graphics/game/ui/game/point-ball-prog.png"),pointBallProgBg:new ig.Image("media/graphics/game/ui/game/point-ball-prog-bg.png"),zIndex:1221,draw:function(){
this.parent();
this.pointBall.draw(this.pos.x,this.pos.y);
this.pointBallProgBg.draw(this.pos.x+
57,this.pos.y+20);
var b=(ig.game.pointBallFull-ig.game.pointBall)/ig.game.pointBallFull;
0<b&&this.pointBallProg.draw(this.pos.x+57,this.pos.y+20,0,0,this.pointBallProg.width*b,this.pointBallProg.height)
}
})
});
ig.baked=!0;

ig.module("game.entities.ui.energy").requires("game.entities.others.marketjs-entity").defines(function(){
EntityEnergy=EntityMarketjsEntity.extend({
energy:new ig.Image("media/graphics/game/ui/game/energy.png"),energyProg:new ig.Image("media/graphics/game/ui/game/energy-prog.png"),energyProgBg:new ig.Image("media/graphics/game/ui/game/energy-prog-bg.png"),zIndex:1221,draw:function(){
this.parent();
this.energy.draw(this.pos.x,this.pos.y);
this.energyProgBg.draw(this.pos.x+57,this.pos.y+20);
var b=ig.game.energy/
ig.game.energyFull;
0<b&&this.energyProg.draw(this.pos.x+57,this.pos.y+20,0,0,this.energyProg.width*b,this.energyProg.height);
ig.system.context.font="12px foo";
ig.system.context.fillStyle="#ffffff";
ig.system.context.textAlign="center";
ig.system.context.textBaseline="middle";
ig.system.context.fillText(ig.game.energy+"/"+ig.game.energyFull,this.pos.x+57+this.energyProg.width/2,this.pos.y+20+this.energyProg.height/2)
}
})
});
ig.baked=!0;

ig.module("game.entities.ui.level-ready").requires("game.entities.others.marketjs-entity").defines(function(){
EntityLevelReady=EntityMarketjsEntity.extend({
idleSheetInfo:{
sheetImage:new ig.Image("media/graphics/game/ui/game/level-ready.png"),sheetX:1,sheetY:1
},gravityFactor:0,zIndex:1231,bodyScale:0.1,readyPlay:!1,init:function(b,c,d){
this.setSpriteSheet("idle");
this.setSize("idle");
this.currentAnim=this.idle=new ig.Animation(this.idleSheet,1,[0]);
this.parent(b,c,d);
this.easeInOut();
this.context=
ig.system.context
},update:function(){
this.parent();
this.setScale(this.bodyScale,this.bodyScale)
},draw:function(){
ig.system.context.fillStyle="rgba(0,0,0,0.5)";
ig.system.context.fillRect(0,0,ig.system.width,ig.system.height);
this.parent();
this.context.font=55*this.bodyScale+"px foo";
this.context.fillStyle="#b71d00";
this.context.textAlign="center";
this.context.textBaseline="middle";
this.context.fillText(_STRINGS.Game.Level,this.pos.x+this.size.x/2,this.pos.y+1*this.size.y/5);
this.context.fillText(_STRINGS.Game.Ready,
this.pos.x+this.size.x/2,this.pos.y+4*this.size.y/5);
0==ig.game.selectLevel?(this.context.font=55*this.bodyScale+"px foo",this.context.fillText(_STRINGS.Tutorial.Title,this.pos.x+this.size.x/2,this.pos.y+this.size.y/2)):(this.context.font=90*this.bodyScale+"px foo",this.context.fillText(ig.game.selectLevel,this.pos.x+this.size.x/2,this.pos.y+this.size.y/2))
},easeInOut:function(){
ig.game.easeButton=!0;
this.tween({
bodyScale:1
},0.3,{
easing:ig.Tween.Easing.Linear.EaseNone,onComplete:function(){
this.tween({
bodyScale:1
},
0.4,{
easing:ig.Tween.Easing.Linear.EaseNone,onComplete:function(){
this.tween({
bodyScale:0
},0.3,{
easing:ig.Tween.Easing.Linear.EaseNone,onComplete:function(){
this.readyPlay=!0;
this.kill();
ig.game.easeButton=!1
}.bind(this)
}).start()
}.bind(this)
}).start()
}.bind(this)
}).start()
}
})
});
ig.baked=!0;

ig.module("game.entities.ui.result").requires("game.entities.others.marketjs-entity","game.entities.buttons.button-text").defines(function(){
EntityResult=EntityMarketjsEntity.extend({
idleSheetInfo:{
sheetImage:new ig.Image("media/graphics/game/ui/result/bg.png"),sheetX:1,sheetY:1
},zIndex:1233,bodyScale:1,init:function(b,c,d){
this.setSpriteSheet("idle");
this.setSize("idle");
this.currentAnim=this.idle=new ig.Animation(this.idleSheet,1,[0]);
this.parent(b,c,d);
this.pointBallPercent=ig.game.pointBall/ig.game.pointBallFull;

this.light=ig.game.spawnEntity(EntityLight,0,0);
this.pos.y=ig.game.center.y-(this.size.y+1*this.light.size.y/3)/2+1*this.light.size.y/4;
0.1>this.pointBallPercent?(this.title=ig.game.spawnEntity(EntityTitle,0,0,{
type:"win"
}),this.ico=ig.game.spawnEntity(EntityIco,0,0,{
type:"win"
}),this.star1=ig.game.spawnEntity(EntityStar1,0,0,{
type:"on"
}),this.star2=ig.game.spawnEntity(EntityStar2,0,0,{
type:"on"
}),this.star3=ig.game.spawnEntity(EntityStar3,0,0,{
type:"on"
}),18>ig.game.selectLevel&&null==ig.game.levels[ig.game.selectLevel+
1]&&(ig.game.levels[ig.game.selectLevel+1]=0),3>ig.game.levels[ig.game.selectLevel]&&(ig.game.levels[ig.game.selectLevel]=3)):0.5>this.pointBallPercent?(this.title=ig.game.spawnEntity(EntityTitle,0,0,{
type:"win"
}),this.ico=ig.game.spawnEntity(EntityIco,0,0,{
type:"win"
}),this.star1=ig.game.spawnEntity(EntityStar1,0,0,{
type:"on"
}),this.star2=ig.game.spawnEntity(EntityStar2,0,0,{
type:"on"
}),this.star3=ig.game.spawnEntity(EntityStar3,0,0,{
type:"off"
}),18>ig.game.selectLevel&&null==ig.game.levels[ig.game.selectLevel+
1]&&(ig.game.levels[ig.game.selectLevel+1]=0),2>ig.game.levels[ig.game.selectLevel]&&(ig.game.levels[ig.game.selectLevel]=2)):1>this.pointBallPercent?(this.title=ig.game.spawnEntity(EntityTitle,0,0,{
type:"win"
}),this.ico=ig.game.spawnEntity(EntityIco,0,0,{
type:"win"
}),this.star1=ig.game.spawnEntity(EntityStar1,0,0,{
type:"on"
}),this.star2=ig.game.spawnEntity(EntityStar2,0,0,{
type:"off"
}),this.star3=ig.game.spawnEntity(EntityStar3,0,0,{
type:"off"
}),18>ig.game.selectLevel&&null==ig.game.levels[ig.game.selectLevel+
1]&&(ig.game.levels[ig.game.selectLevel+1]=0),1>ig.game.levels[ig.game.selectLevel]&&(ig.game.levels[ig.game.selectLevel]=1)):(this.title=ig.game.spawnEntity(EntityTitle,0,0,{
type:"lose"
}),this.ico=ig.game.spawnEntity(EntityIco,0,0,{
type:"lose"
}),this.star1=ig.game.spawnEntity(EntityStar1,0,0,{
type:"off"
}),this.star2=ig.game.spawnEntity(EntityStar2,0,0,{
type:"off"
}),this.star3=ig.game.spawnEntity(EntityStar3,0,0,{
type:"off"
}));
1>this.pointBallPercent?ig.soundHandler.sfxPlayer.play(ig.soundHandler.sfxPlayer.soundList.win):
ig.soundHandler.sfxPlayer.play(ig.soundHandler.sfxPlayer.soundList.lose);
ig.game.saveLevels();
this.light.pos.x=this.pos.x+this.size.x/2-this.light.size.x/2;
this.light.pos.y=this.pos.y-1*this.light.size.y/3;
this.title.pos.x=this.pos.x+this.size.x/2-this.title.size.x/2;
this.title.pos.y=this.pos.y+1*this.size.y/6-this.title.size.y/2;
this.ico.pos.x=this.pos.x+this.size.x/2-this.ico.size.x/2;
this.ico.pos.y=this.pos.y+5*this.size.y/12-this.ico.size.y/2;
this.star1.pos.x=this.pos.x+3*this.size.x/10-this.star1.size.x/
2;
this.star1.pos.y=this.pos.y-this.star1.size.y/4;
this.star2.pos.x=this.pos.x+5*this.size.x/10-this.star2.size.x/2;
this.star2.pos.y=this.pos.y-7*this.star2.size.y/12;
this.star3.pos.x=this.pos.x+7*this.size.x/10-this.star3.size.x/2;
this.star3.pos.y=this.pos.y-this.star3.size.y/4;
this.easeIn(0.2);
0==ig.game.selectLevel?this.btnNext=ig.game.spawnEntity(EntityButtonNextLevel,this.pos.x+this.size.x/2,this.pos.y+8*this.size.y/12,{
zIndex:1236,horizontal:"center",vertical:"center",text:_STRINGS.Result.BtnNext,
textSize:22
}):18==ig.game.selectLevel||1<=this.pointBallPercent?this.btnRestart=ig.game.spawnEntity(EntityButtonRestart,this.pos.x+this.size.x/2,this.pos.y+8*this.size.y/12,{
zIndex:1236,horizontal:"center",vertical:"center",text:_STRINGS.Result.BtnRestart,textSize:20
}):(this.btnRestart=ig.game.spawnEntity(EntityButtonRestart,this.pos.x+1*this.size.x/3,this.pos.y+8*this.size.y/12,{
zIndex:1236,horizontal:"center",vertical:"center",text:_STRINGS.Result.BtnRestart,textSize:19
}),this.btnNext=ig.game.spawnEntity(EntityButtonNextLevel,
this.pos.x+2*this.size.x/3,this.pos.y+8*this.size.y/12,{
zIndex:1236,horizontal:"center",vertical:"center",text:_STRINGS.Result.BtnNext,textSize:22
}));
this.btnLevels=ig.game.spawnEntity(EntityButtonLevels,this.pos.x+2*this.size.x/3,this.pos.y+10*this.size.y/12,{
zIndex:1236,horizontal:"center",vertical:"center",text:_STRINGS.Result.BtnLevels,textSize:22
});
this.btnMenu=ig.game.spawnEntity(EntityButtonMenu,this.pos.x+1*this.size.x/3,this.pos.y+10*this.size.y/12,{
zIndex:1236,horizontal:"center",vertical:"center",
text:_STRINGS.Result.BtnMenu,textSize:22
})
},update:function(){
this.parent();
!0==this.ease&&this.setScale(this.bodyScale,this.bodyScale)
},easeIn:function(b){
this.ease=ig.game.easeButton=!0;
this.bodyScale=0.1;
this.tween({
bodyScale:1
},b,{
easing:ig.Tween.Easing.Linear.EaseNone,onComplete:function(){
this.light.easeIn(0.3);
this.title.easeIn(0.3);
this.ico.easeIn(0.3);
this.tween({
bodyScale:1
},0.3,{
easing:ig.Tween.Easing.Linear.EaseNone,onComplete:function(){
this.star1.easeIn(0.2);
this.tween({
bodyScale:1
},
0.2,{
easing:ig.Tween.Easing.Linear.EaseNone,onComplete:function(){
this.star2.easeIn(0.2);
this.tween({
bodyScale:1
},0.2,{
easing:ig.Tween.Easing.Linear.EaseNone,onComplete:function(){
this.star3.easeIn(0.2);
this.tween({
bodyScale:1
},0.2,{
easing:ig.Tween.Easing.Linear.EaseNone,onComplete:function(){
0==ig.game.selectLevel?this.btnNext.easeIn(0.5):18==ig.game.selectLevel||1<=this.pointBallPercent?this.btnRestart.easeIn(0.5):(this.btnRestart.easeIn(0.5),this.btnNext.easeIn(0.5));
this.btnLevels.easeIn(0.5);

this.btnMenu.easeIn(0.5);
ig.game.easeButton=!1
}.bind(this)
}).start()
}.bind(this)
}).start()
}.bind(this)
}).start()
}.bind(this)
}).start()
}.bind(this)
}).start()
}
});
EntityLight=EntityMarketjsEntity.extend({
idleSheetInfo:{
sheetImage:new ig.Image("media/graphics/game/ui/result/light.png"),sheetX:1,sheetY:1
},zIndex:1231,bodyScale:0.1,rotation:!1,init:function(b,c,d){
this.setSpriteSheet("idle");
this.setSize("idle");
this.create=new ig.Animation(this.idleSheet,1,[1]);
this.idle=new ig.Animation(this.idleSheet,
1,[0]);
this.currentAnim=this.create;
this.parent(b,c,d)
},update:function(){
this.parent();
this.setScale(this.bodyScale,this.bodyScale);
!0==this.rotation&&(this.currentAnim.angle+=0.01)
},easeIn:function(b){
this.rotation=!0;
this.bodyScale=0.1;
this.currentAnim=this.idle;
this.tween({
bodyScale:1
},b,{
easing:ig.Tween.Easing.Linear.EaseNone,onComplete:function(){

}.bind(this)
}).start()
},draw:function(){
ig.system.context.fillStyle="rgba(0,0,0,0.5)";
ig.system.context.fillRect(0,0,ig.system.width,ig.system.height);

this.parent()
}
});
EntityIco=EntityMarketjsEntity.extend({
idleSheetInfo:{
sheetImage:new ig.Image("media/graphics/game/ui/result/ico.png"),sheetX:2,sheetY:1
},zIndex:1234,bodyScale:0.1,init:function(b,c,d){
this.setSpriteSheet("idle");
this.setSize("idle");
this.create=new ig.Animation(this.idleSheet,1,[2]);
this.balls=new ig.Animation(this.idleSheet,1,[0]);
this.monsters=new ig.Animation(this.idleSheet,1,[1]);
this.currentAnim=this.create;
this.parent(b,c,d)
},update:function(){
this.parent();
this.setScale(this.bodyScale,
this.bodyScale)
},easeIn:function(b){
this.bodyScale=0.1;
this.currentAnim="lose"==this.type?this.balls:this.monsters;
this.tween({
bodyScale:1
},b,{
easing:ig.Tween.Easing.Linear.EaseNone,onComplete:function(){

}.bind(this)
}).start()
}
});
EntityTitle=EntityMarketjsEntity.extend({
idleSheetInfo:{
sheetImage:new ig.Image("media/graphics/game/ui/result/title.png"),sheetX:2,sheetY:1
},zIndex:1234,bodyScale:0.1,init:function(b,c,d){
this.setSpriteSheet("idle");
this.setSize("idle");
this.create=new ig.Animation(this.idleSheet,
1,[2]);
this.defeat=new ig.Animation(this.idleSheet,1,[0]);
this.victory=new ig.Animation(this.idleSheet,1,[1]);
this.currentAnim=this.create;
this.parent(b,c,d)
},update:function(){
this.parent();
this.setScale(this.bodyScale,this.bodyScale)
},easeIn:function(b){
this.bodyScale=0.1;
this.currentAnim="lose"==this.type?this.defeat:this.victory;
this.tween({
bodyScale:1
},b,{
easing:ig.Tween.Easing.Linear.EaseNone,onComplete:function(){

}.bind(this)
}).start()
}
});
EntityStar1=EntityMarketjsEntity.extend({
idleSheetInfo:{
sheetImage:new ig.Image("media/graphics/game/ui/result/star1.png"),
sheetX:2,sheetY:1
},zIndex:1235,bodyScale:0.1,init:function(b,c,d){
this.setSpriteSheet("idle");
this.setSize("idle");
this.create=new ig.Animation(this.idleSheet,1,[2]);
this.off=new ig.Animation(this.idleSheet,1,[0]);
this.on=new ig.Animation(this.idleSheet,1,[1]);
this.currentAnim=this.create;
this.parent(b,c,d)
},update:function(){
this.parent();
this.setScale(this.bodyScale,this.bodyScale)
},easeIn:function(b){
this.bodyScale=0.1;
this.currentAnim="off"==this.type?this.off:this.on;
this.tween({
bodyScale:1
},
b,{
easing:ig.Tween.Easing.Linear.EaseNone,onComplete:function(){

}.bind(this)
}).start()
}
});
EntityStar2=EntityMarketjsEntity.extend({
idleSheetInfo:{
sheetImage:new ig.Image("media/graphics/game/ui/result/star2.png"),sheetX:2,sheetY:1
},zIndex:1235,bodyScale:0.1,init:function(b,c,d){
this.setSpriteSheet("idle");
this.setSize("idle");
this.create=new ig.Animation(this.idleSheet,1,[2]);
this.off=new ig.Animation(this.idleSheet,1,[0]);
this.on=new ig.Animation(this.idleSheet,1,[1]);
this.currentAnim=this.create;

this.parent(b,c,d)
},update:function(){
this.parent();
this.setScale(this.bodyScale,this.bodyScale)
},easeIn:function(b){
this.bodyScale=0.1;
this.currentAnim="off"==this.type?this.off:this.on;
this.tween({
bodyScale:1
},b,{
easing:ig.Tween.Easing.Linear.EaseNone,onComplete:function(){

}.bind(this)
}).start()
}
});
EntityStar3=EntityMarketjsEntity.extend({
idleSheetInfo:{
sheetImage:new ig.Image("media/graphics/game/ui/result/star3.png"),sheetX:2,sheetY:1
},zIndex:1235,bodyScale:0.1,init:function(b,c,d){
this.setSpriteSheet("idle");

this.setSize("idle");
this.create=new ig.Animation(this.idleSheet,1,[2]);
this.off=new ig.Animation(this.idleSheet,1,[0]);
this.on=new ig.Animation(this.idleSheet,1,[1]);
this.currentAnim=this.create;
this.parent(b,c,d)
},update:function(){
this.parent();
this.setScale(this.bodyScale,this.bodyScale)
},easeIn:function(b){
this.bodyScale=0.1;
this.currentAnim="off"==this.type?this.off:this.on;
this.tween({
bodyScale:1
},b,{
easing:ig.Tween.Easing.Linear.EaseNone,onComplete:function(){

}.bind(this)
}).start()
}
});
EntityButtonResult=
EntityButtonText.extend({
idleSheetInfo:{
sheetImage:new ig.Image("media/graphics/game/ui/result/btn-result-bg.png"),sheetX:1,sheetY:1
},checkAgainst:ig.Entity.TYPE.BOTH,killOutLayer:!1,textColor:"#FFFFFF",textSize:16,init:function(b,c,d){
this.parent(b,c,d);
this.pos.y+=ig.system.height
},clicked:function(){
!1==ig.game.easeButton&&(ig.soundHandler.sfxPlayer.play(ig.soundHandler.sfxPlayer.soundList.button),ig.game.easeButton=!0,this.tween({
pos:{
x:this.pos.x,y:this.pos.y-ig.system.height/75
}
},0.1,{
onComplete:function(){
this.tween({
pos:{
x:this.pos.x,
y:this.pos.y+ig.system.height/75
}
},0.1,{
onComplete:function(){
this.doClick();
ig.game.easeButton=!1
}.bind(this)
}).start()
}.bind(this)
}).start())
},doClick:function(){

},easeIn:function(b){
ig.game.easeButton=!0;
this.tween({
pos:{
x:this.pos.x,y:this.oriPos.y-this.size.y/2
}
},b,{
easing:ig.Tween.Easing.Linear.EaseNone,onComplete:function(){
ig.game.easeButton=!1
}.bind(this)
}).start()
}
});
EntityButtonLevels=EntityButtonResult.extend({
doClick:function(){
ig.game.resetGameVariables();
ig.game.director.loadLevel(2)
}
});

EntityButtonMenu=EntityButtonResult.extend({
doClick:function(){
ig.game.resetGameVariables();
ig.game.director.loadLevel(1)
}
});
EntityButtonNextLevel=EntityButtonResult.extend({
doClick:function(){
ig.game.selectLevel++;
ig.game.resetGameVariables();
ig.game.director.reloadLevel()
}
});
EntityButtonRestart=EntityButtonResult.extend({
doClick:function(){
ig.game.resetGameVariables();
ig.game.director.reloadLevel()
}
})
});
ig.baked=!0;

ig.module("game.entities.ui.tutorial").requires("game.entities.others.marketjs-entity","game.entities.buttons.button-text").defines(function(){
EntityTutorial=EntityMarketjsEntity.extend({
idleSheetInfo:{
sheetImage:new ig.Image("media/graphics/game/ui/settings/bg-settings.png"),sheetX:1,sheetY:1
},zIndex:1233,ignorePause:!0,killOutLayer:!1,isKill:!1,init:function(b,c,d){
this.setSpriteSheet("idle");
this.setSize("idle");
this.currentAnim=this.idle=new ig.Animation(this.idleSheet,1,[0]);
this.parent(b,c,
d);
this.btnTutorial=!0==this.lastTutorial?ig.game.spawnEntity(EntityBtnTutorial,ig.system.width,ig.system.height,{
text:_STRINGS.Tutorial.Ok,textSize:22
}):ig.game.spawnEntity(EntityBtnTutorial,ig.system.width,ig.system.height,{
text:_STRINGS.Tutorial.Next,textSize:22
});
this.cursor="hand"==this.cursor?ig.game.spawnEntity(EntityHand,this.cursorX,this.cursorY,{
horizontal:"right",vertical:"top"
}):ig.game.spawnEntity(EntityArrow,this.cursorX,this.cursorY,{
horizontal:"center",vertical:"center",rotate:this.cursorRotate
});

this.context=ig.system.context;
this.pos.y+=ig.system.height;
this.easeIn(0.3)
},update:function(){
this.parent();
!0==this.btnTutorial.click&&this.easeOut(0.3);
this.btnTutorial.pos.x=this.pos.x+this.size.x/2-this.btnTutorial.size.x/2;
this.btnTutorial.pos.y=this.pos.y+4*this.size.y/5-this.btnTutorial.size.y/2
},draw:function(){
this.parent();
this.context.font="32px foo";
this.context.textAlign="center";
this.context.textBaseline="top";
this.context.fillStyle="#b71d00";
this.wrapText(this.context,this.text,this.pos.x+
this.size.x/2,this.pos.y+1*this.size.y/4-this.btnTutorial.size.y/2,4*this.size.x/5,25)
},wrapText:function(b,c,d,e,j,m){
c=c.split("\n");
for(var q="",r=0;
r<c.length;
r++)q=q+c[r]+" breakLine ";
c=q.split(" ");
q="";
for(r=0;
r<c.length;
r++)if("breakLine"!=c[r]){
var g=q+c[r]+" ";
b.measureText(g).width>j&&0<r?(b.fillText(q,d,e),q=c[r]+" ",e+=m):q=g
}else b.fillText(q,d,e),q="",e+=m;
b.fillText(q,d,e)
},easeIn:function(b){
this.tween({
pos:{
x:this.pos.x,y:this.oriPos.y-this.size.y/2
}
},b,{
easing:ig.Tween.Easing.Linear.EaseNone,
onComplete:function(){

}.bind(this)
}).start()
},easeOut:function(b){
this.tween({
pos:{
x:this.pos.x,y:this.oriPos.y-this.size.y/2+ig.system.height
}
},b,{
easing:ig.Tween.Easing.Linear.EaseNone,onComplete:function(){
this.kill();
this.btnTutorial.kill();
this.cursor.kill();
this.isKill=!0;
"OK"==this.btnTutorial.text&&(ig.game.isPaused=!1,0!=ig.game.waveProgress&&ig.game.waveProgress.unpause(),null!=ig.game.createBall&&ig.game.createBall.unpause())
}.bind(this)
}).start()
}
});
EntityBtnTutorial=EntityButtonText.extend({
idleSheetInfo:{
sheetImage:new ig.Image("media/graphics/game/ui/tutorial/btn-tutorial-bg.png"),
sheetX:1,sheetY:1
},checkAgainst:ig.Entity.TYPE.BOTH,killOutLayer:!1,textColor:"#FFFFFF",zIndex:1234,ignorePause:!0,init:function(b,c,d){
this.parent(b,c,d)
},clicked:function(){
!1==ig.game.easeButton&&(ig.soundHandler.sfxPlayer.play(ig.soundHandler.sfxPlayer.soundList.button),ig.game.easeButton=!0,this.tween({
pos:{
x:this.pos.x,y:this.pos.y-ig.system.height/75
}
},0.1,{
onComplete:function(){
this.tween({
pos:{
x:this.pos.x,y:this.pos.y+ig.system.height/75
}
},0.1,{
onComplete:function(){
this.doClick();
ig.game.easeButton=
!1
}.bind(this)
}).start()
}.bind(this)
}).start())
},doClick:function(){
this.click=!0
}
});
EntityHand=EntityMarketjsEntity.extend({
idleSheetInfo:{
sheetImage:new ig.Image("media/graphics/game/ui/tutorial/hand.png"),sheetX:2,sheetY:1
},zIndex:1233,ignorePause:!0,killOutLayer:!1,init:function(b,c,d){
this.setSpriteSheet("idle");
this.setSize("idle");
this.idle=new ig.Animation(this.idleSheet,1,[0],!0);
this.drag=new ig.Animation(this.idleSheet,0.4,[1,0],!0);
this.drop=new ig.Animation(this.idleSheet,0.4,[0,1],!0);

this.currentAnim=this.idle;
this.parent(b,c,d);
this.ease(1)
},ease:function(b){
this.pos.x=this.oriPos.x-this.size.x;
this.pos.y=this.oriPos.y;
this.currentAnim=this.drag;
this.tween({

},0.4,{
easing:ig.Tween.Easing.Linear.EaseNone,onComplete:function(){
this.tween({
pos:{
x:this.pos.x,y:ig.game.center.y+1*ig.game.hsFloor.y
}
},b,{
easing:ig.Tween.Easing.Linear.EaseNone,onComplete:function(){
this.currentAnim=this.drop;
this.tween({

},0.4,{
easing:ig.Tween.Easing.Linear.EaseNone,onComplete:function(){
this.ease(1)
}.bind(this)
}).start()
}.bind(this)
}).start()
}.bind(this)
}).start()
}
});

EntityArrow=EntityMarketjsEntity.extend({
idleSheetInfo:{
sheetImage:new ig.Image("media/graphics/game/ui/tutorial/arrow.png"),sheetX:2,sheetY:1
},zIndex:1233,ignorePause:!0,killOutLayer:!1,init:function(b,c,d){
this.setSpriteSheet("idle");
this.setSize("idle");
this.currentAnim=this.idle=new ig.Animation(this.idleSheet,0.2,[0,1]);
this.parent(b,c,d);
this.currentAnim.angle=this.toRadian(this.rotate)
},toRadian:function(b){
return b*Math.PI/180
}
})
});
ig.baked=!0;

ig.module("game.entities.buttons.button-monster.button-monster").requires("game.entities.buttons.button").defines(function(){
EntityButtonMonster=EntityButton.extend({
size:{
x:51,y:51
},loading:!0,loadingTime:2,enable:!1,killOutLayer:!1,checkAgainst:ig.Entity.TYPE.BOTH,monsterButtonBg:new ig.Image("media/graphics/game/buttons/button-monster/btn-monster-bg.png"),transparentBg:new ig.Image("media/graphics/game/buttons/button-monster/transparent-bg.png"),energyBg:new ig.Image("media/graphics/game/buttons/button-monster/energy-bg.png"),
energyIco:new ig.Image("media/graphics/game/buttons/button-monster/energy-ico.png"),transparentEnergyBg:new ig.Image("media/graphics/game/buttons/button-monster/transparent-energy-bg.png"),init:function(b,c,d){
void 0!=this.idleSheetInfo&&(this.setSpriteSheet("idle"),this.setSize("idle"),this.currentAnim=this.idle=new ig.Animation(this.idleSheet,0.1,[0]));
this.parent(b,c,d);
this.context=ig.system.context
},update:function(){
this.parent()
},clicked:function(){
!1==ig.game.easeButton&&!1!=this.isEnabled&&
ig.game.energy>=this.energyNeeded&&(ig.soundHandler.sfxPlayer.play(ig.soundHandler.sfxPlayer.soundList.button),ig.game.monsterCreate=this.monsterId,ig.game.monsterButtonId=this.monsterButtonId)
},draw:function(){
this.monsterButtonBg.draw(this.pos.x+this.size.x/2-this.monsterButtonBg.width/2,this.pos.y);
this.parent();
(ig.game.energy<this.energyNeeded||void 0==this.idleSheetInfo)&&this.transparentBg.draw(this.pos.x,this.pos.y,0,0,this.size.x,this.size.y);
this.energyBg.draw(this.pos.x+this.size.x/2-this.energyBg.width/
2,this.pos.y+this.size.y-this.energyBg.height/2);
void 0!=this.idleSheetInfo&&(this.energyIco.draw(this.pos.x+this.size.x/2-2*this.energyBg.width/6,this.pos.y+this.size.y-this.energyIco.height/2-1),this.context.font=100==this.energyNeeded?"10px foo":"12px foo",this.context.fillStyle="#ffffff",this.context.textAlign="right",this.context.textBaseline="middle",this.context.fillText(this.energyNeeded,this.pos.x+this.size.x/2+2*this.energyBg.width/6,this.pos.y+this.size.y-this.energyBg.height/19));
(ig.game.energy<
this.energyNeeded||void 0==this.idleSheetInfo)&&this.transparentEnergyBg.draw(this.pos.x+this.size.x/2-this.energyBg.width/2,this.pos.y+this.size.y-this.energyBg.height/2-1)
}
})
});
ig.baked=!0;

ig.module("game.entities.buttons.button-monster.button-monster1").requires("game.entities.buttons.button-monster.button-monster").defines(function(){
EntityButtonMonster1=EntityButtonMonster.extend({
idleSheetInfo:{
sheetImage:new ig.Image("media/graphics/game/buttons/button-monster/btn-monster1.png"),sheetX:1,sheetY:1
},monsterId:1,energyNeeded:10
})
});
ig.baked=!0;

ig.module("game.entities.buttons.button-monster.button-monster2").requires("game.entities.buttons.button-monster.button-monster").defines(function(){
EntityButtonMonster2=EntityButtonMonster.extend({
idleSheetInfo:{
sheetImage:new ig.Image("media/graphics/game/buttons/button-monster/btn-monster2.png"),sheetX:1,sheetY:1
},monsterId:2,energyNeeded:15
})
});
ig.baked=!0;

ig.module("game.entities.buttons.button-monster.button-monster3").requires("game.entities.buttons.button-monster.button-monster").defines(function(){
EntityButtonMonster3=EntityButtonMonster.extend({
idleSheetInfo:{
sheetImage:new ig.Image("media/graphics/game/buttons/button-monster/btn-monster3.png"),sheetX:1,sheetY:1
},monsterId:3,energyNeeded:20
})
});
ig.baked=!0;

ig.module("game.entities.buttons.button-monster.button-monster4").requires("game.entities.buttons.button-monster.button-monster").defines(function(){
EntityButtonMonster4=EntityButtonMonster.extend({
idleSheetInfo:{
sheetImage:new ig.Image("media/graphics/game/buttons/button-monster/btn-monster4.png"),sheetX:1,sheetY:1
},monsterId:4,energyNeeded:25
})
});
ig.baked=!0;

ig.module("game.entities.buttons.button-monster.button-monster5").requires("game.entities.buttons.button-monster.button-monster").defines(function(){
EntityButtonMonster5=EntityButtonMonster.extend({
idleSheetInfo:{
sheetImage:new ig.Image("media/graphics/game/buttons/button-monster/btn-monster5.png"),sheetX:1,sheetY:1
},monsterId:5,energyNeeded:35
})
});
ig.baked=!0;

ig.module("game.entities.buttons.button-monster.button-monster6").requires("game.entities.buttons.button-monster.button-monster").defines(function(){
EntityButtonMonster6=EntityButtonMonster.extend({
idleSheetInfo:{
sheetImage:new ig.Image("media/graphics/game/buttons/button-monster/btn-monster6.png"),sheetX:1,sheetY:1
},monsterId:6,energyNeeded:45
})
});
ig.baked=!0;

ig.module("game.entities.buttons.button-monster.button-monster7").requires("game.entities.buttons.button-monster.button-monster").defines(function(){
EntityButtonMonster7=EntityButtonMonster.extend({
idleSheetInfo:{
sheetImage:new ig.Image("media/graphics/game/buttons/button-monster/btn-monster7.png"),sheetX:1,sheetY:1
},monsterId:7,energyNeeded:55
})
});
ig.baked=!0;

ig.module("game.entities.buttons.button-monster.button-monster8").requires("game.entities.buttons.button-monster.button-monster").defines(function(){
EntityButtonMonster8=EntityButtonMonster.extend({
idleSheetInfo:{
sheetImage:new ig.Image("media/graphics/game/buttons/button-monster/btn-monster8.png"),sheetX:1,sheetY:1
},monsterId:8,energyNeeded:70
})
});
ig.baked=!0;

ig.module("game.entities.buttons.button-monster.button-monster9").requires("game.entities.buttons.button-monster.button-monster").defines(function(){
EntityButtonMonster9=EntityButtonMonster.extend({
idleSheetInfo:{
sheetImage:new ig.Image("media/graphics/game/buttons/button-monster/btn-monster9.png"),sheetX:1,sheetY:1
},monsterId:9,energyNeeded:85
})
});
ig.baked=!0;

ig.module("game.entities.buttons.button-monster.button-monster10").requires("game.entities.buttons.button-monster.button-monster").defines(function(){
EntityButtonMonster10=EntityButtonMonster.extend({
idleSheetInfo:{
sheetImage:new ig.Image("media/graphics/game/buttons/button-monster/btn-monster10.png"),sheetX:1,sheetY:1
},monsterId:10,energyNeeded:100
})
});
ig.baked=!0;

ig.module("game.entities.ui.pause").requires("game.entities.others.marketjs-entity","game.entities.buttons.button-text").defines(function(){
EntityPause=EntityMarketjsEntity.extend({
idleSheetInfo:{
sheetImage:new ig.Image("media/graphics/game/ui/pause/bg-pause.png"),sheetX:1,sheetY:1
},zIndex:1233,ignorePause:!0,killOutLayer:!1,init:function(b,c,d){
this.setSpriteSheet("idle");
this.setSize("idle");
this.currentAnim=this.idle=new ig.Animation(this.idleSheet,1,[0]);
this.parent(b,c,d);
this.btnResume=ig.game.spawnEntity(EntityBtnPauseResume,
0,ig.system.height,{
horizontal:"center",vertical:"center",text:_STRINGS.Pause.BtnResume,textSize:28
});
this.btnRestart=ig.game.spawnEntity(EntityBtnPauseRestart,0,ig.system.height,{
horizontal:"center",vertical:"center",text:_STRINGS.Pause.BtnRestart,textSize:28
});
this.btnSettings=ig.game.spawnEntity(EntityBtnPauseSettings,0,ig.system.height,{
horizontal:"center",vertical:"center",text:_STRINGS.Pause.BtnSettings,textSize:28
});
this.btnMenu=ig.game.spawnEntity(EntityBtnPauseMenu,0,ig.system.height,{
horizontal:"center",
vertical:"center",text:_STRINGS.Pause.BtnMenu,textSize:32
});
this.settings=ig.game.spawnEntity(EntitySettings,ig.system.width/2+23.5,ig.system.height/2,{
horizontal:"center",vertical:"center",zIndex:1234
});
this.pos.y+=ig.system.height;
this.easeIn(0.5)
},update:function(){
this.parent();
this.btnResume.pos.x=this.pos.x+this.size.x/2-this.btnResume.size.x/2;
this.btnResume.pos.y=this.pos.y+2*this.size.y/10-this.btnResume.size.y/2;
this.btnRestart.pos.x=this.pos.x+this.size.x/2-this.btnResume.size.x/2;
this.btnRestart.pos.y=
this.pos.y+4*this.size.y/10-this.btnResume.size.y/2;
this.btnSettings.pos.x=this.pos.x+this.size.x/2-this.btnResume.size.x/2;
this.btnSettings.pos.y=this.pos.y+6*this.size.y/10-this.btnResume.size.y/2;
this.btnMenu.pos.x=this.pos.x+this.size.x/2-this.btnResume.size.x/2;
this.btnMenu.pos.y=this.pos.y+8*this.size.y/10-this.btnResume.size.y/2;
!0==this.btnResume.click&&(this.btnResume.click=!1,this.easeOut(0.5));
!0==this.btnSettings.click&&(this.btnSettings.click=!1,this.settings.easeShow(0.7),this.easeHide(0.7));

!0==this.settings.btnClose.click&&(this.settings.btnClose.click=!1,this.settings.easeHide(0.7),this.easeShow(0.7))
},draw:function(){
ig.system.context.fillStyle="rgba(0,0,0,0.5)";
ig.system.context.fillRect(0,0,ig.system.width,ig.system.height);
this.parent()
},easeIn:function(b){
ig.game.easeButton=!0;
this.tween({
pos:{
x:this.pos.x,y:this.oriPos.y-this.size.y/2
}
},b,{
easing:ig.Tween.Easing.Linear.EaseNone,onComplete:function(){
ig.game.easeButton=!1
}.bind(this)
}).start()
},easeOut:function(b){
ig.game.easeButton=
!0;
this.tween({
pos:{
x:this.pos.x,y:this.oriPos.y-this.size.y/2+ig.system.height
}
},b,{
easing:ig.Tween.Easing.Linear.EaseNone,onComplete:function(){
ig.game.easeButton=!1;
this.kill()
}.bind(this)
}).start()
},easeShow:function(b){
ig.game.easeButton=!0;
this.tween({
pos:{
x:this.oriPos.x-this.size.x/2,y:this.pos.y
}
},b,{
easing:ig.Tween.Easing.Linear.EaseNone,onComplete:function(){
ig.game.easeButton=!1
}.bind(this)
}).start()
},easeHide:function(b){
ig.game.easeButton=!0;
this.tween({
pos:{
x:this.oriPos.x+ig.system.width-
this.size.x/2,y:this.pos.y
}
},b,{
easing:ig.Tween.Easing.Linear.EaseNone,onComplete:function(){
ig.game.easeButton=!1
}.bind(this)
}).start()
}
});
EntityBtnPause=EntityButtonText.extend({
idleSheetInfo:{
sheetImage:new ig.Image("media/graphics/game/ui/pause/btn-pause-bg.png"),sheetX:1,sheetY:1
},checkAgainst:ig.Entity.TYPE.BOTH,killOutLayer:!1,textColor:"#FFFFFF",zIndex:1234,ignorePause:!0,init:function(b,c,d){
this.parent(b,c,d)
},update:function(){
this.parent()
},clicked:function(){
!1==ig.game.easeButton&&(ig.soundHandler.sfxPlayer.play(ig.soundHandler.sfxPlayer.soundList.button),
ig.game.easeButton=!0,this.tween({
pos:{
x:this.pos.x,y:this.pos.y-ig.system.height/75
}
},0.1,{
onComplete:function(){
this.tween({
pos:{
x:this.pos.x,y:this.pos.y+ig.system.height/75
}
},0.1,{
onComplete:function(){
this.doClick();
ig.game.easeButton=!1
}.bind(this)
}).start()
}.bind(this)
}).start())
}
});
EntityBtnPauseResume=EntityBtnPause.extend({
doClick:function(){
ig.game.isPaused=!1;
0!=ig.game.waveProgress&&ig.game.waveProgress.unpause();
null!=ig.game.createBall&&ig.game.createBall.unpause();
this.click=!0
}
});

EntityBtnPauseRestart=EntityBtnPause.extend({
doClick:function(){
ig.game.isPaused=!1;
ig.game.resetGameVariables();
ig.game.director.reloadLevel()
}
});
EntityBtnPauseSettings=EntityBtnPause.extend({
doClick:function(){
this.click=!0
}
});
EntityBtnPauseMenu=EntityBtnPause.extend({
doClick:function(){
ig.game.isPaused=!1;
ig.game.resetGameVariables();
ig.game.director.loadLevel(1)
}
})
});
ig.baked=!0;

ig.module("game.entities.buttons.button-pause").requires("impact.timer","game.entities.buttons.button","game.entities.ui.pause").defines(function(){
EntityButtonPause=EntityButton.extend({
idleSheetInfo:{
sheetImage:new ig.Image("media/graphics/game/buttons/btn-pause.png"),sheetX:1,sheetY:1
},checkAgainst:ig.Entity.TYPE.BOTH,zIndex:1221,killOutLayer:!1,ignorePause:!0,init:function(b,c,d){
this.setSpriteSheet("idle");
this.setSize("idle");
this.currentAnim=this.idle=new ig.Animation(this.idleSheet,0.1,[0]);

this.parent(b,c,d)
},clicked:function(){
!1==ig.game.easeButton&&!1!=this.isEnabled&&(ig.soundHandler.sfxPlayer.play(ig.soundHandler.sfxPlayer.soundList.button),ig.game.easeButton=!0,this.tween({
pos:{
x:this.pos.x,y:this.pos.y-ig.system.height/75
}
},0.1,{
onComplete:function(){
this.tween({
pos:{
x:this.pos.x,y:this.pos.y+ig.system.height/75
}
},0.1,{
onComplete:function(){
this.doClick()
}.bind(this)
}).start()
}.bind(this)
}).start())
},update:function(){
this.parent()
},doClick:function(){
this.click=!0;
this.pause=
ig.game.spawnEntity(EntityPause,ig.system.width/2,ig.system.height/2,{
horizontal:"center",vertical:"center"
});
ig.game.isPaused=!0;
0!=ig.game.waveProgress&&ig.game.waveProgress.pause();
null!=ig.game.createBall&&ig.game.createBall.pause()
}
})
});
ig.baked=!0;

ig.module("game.entities.level-controllers.level-data").requires("game.entities.others.marketjs-entity").defines(function(){
EntityLevelData=EntityMarketjsEntity.extend({
level:[{
name:"Tutorial",objectType:[[21,21,21,21,21,21,21,21,21,21,21,21,21,21,21,21],[21,24,24,99,99,99,99,99,99,99,99,99,99,24,24,21],[21,24,99,99,99,99,99,99,99,99,24,22,24,99,24,21],[21,0,0,24,22,24,0,0,0,0,0,0,0,0,25,21],[2,2,2,2,2,2,2,2,2,2,2,2,2,2,2,2],[21,0,0,0,0,0,99,99,0,0,0,0,0,0,0,21],[21,99,99,99,99,99,23,99,99,99,99,
99,99,99,99,21],[21,24,99,99,99,24,24,24,99,99,99,99,99,99,99,21],[21,24,24,99,99,99,99,99,99,99,99,24,24,24,99,21],[21,21,21,21,21,21,21,21,21,21,21,21,21,21,21,21]],ballsType:[[],[],[],[],[1,1,1,1,1,1,1,1,1,1]],ballPathType:[[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,
0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0]],roofPos:[],firstBall:{
pos:{
x:17,y:-1
},speed:40,vel:{
x:-40,y:0
}
},energyFirst:10,ballPoint:10,monsters:[1]
},{
name:"Level 1",objectType:[[21,21,21,21,21,21,21,21,21,21,21,21,21,21,21,21],[21,24,24,99,99,99,24,24,24,99,99,99,99,24,24,21],[21,24,99,99,99,0,0,0,0,0,99,99,99,99,24,21],[21,0,0,0,0,0,2,2,2,4,99,23,99,99,99,21],[2,2,2,2,4,0,3,0,0,3,24,24,24,25,99,21],[21,0,0,0,3,0,3,0,0,1,2,4,0,2,2,2],[21,99,99,0,1,2,3,99,0,0,0,1,2,3,99,21],
[21,24,99,0,0,0,24,22,24,99,99,99,99,99,99,21],[21,24,24,99,99,99,99,99,99,99,99,24,24,24,99,21],[21,21,21,21,21,21,21,21,21,21,21,21,21,21,21,21]],ballsType:[[1,1,1,1,1,1,1,1,1,1],[1,1,1,1,1,1,1,2,2,2,2],[1,1,1,1,2,2,2,2,3,3],[1,1,1,1,1,2,2,3,3,4],[1,1,1,1,1,1,3,3,4,4]],ballPathType:[[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,2,0,0,3,0,0,0,0,0,0],[0,0,0,0,3,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,4,0,3,0,2,0,0],[0,0,0,0,4,
0,3,0,0,0,0,4,0,3,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0]],roofPos:[{
x:-3,y:0
}],firstBall:{
pos:{
x:17,y:1
},speed:40,vel:{
x:-40,y:0
}
},energyFirst:10,ballPoint:100,monsters:[1]
},{
name:"Level 2",objectType:[[21,21,21,21,21,21,21,21,21,21,21,21,21,21,21,21],[21,24,24,99,99,99,99,99,99,99,99,99,99,99,99,21],[21,24,0,0,0,24,24,2,2,2,2,2,4,25,99,21],[21,0,2,2,4,0,24,3,0,0,0,0,1,2,2,2],[21,0,3,0,3,0,0,1,2,4,0,99,99,99,99,21],[2,2,3,0,3,0,0,
0,0,3,0,99,23,0,24,21],[21,99,99,99,1,2,4,0,0,3,0,24,99,24,0,21],[21,24,22,24,0,0,1,2,2,3,99,99,99,99,99,21],[21,99,99,99,99,99,99,99,99,99,99,24,24,99,99,21],[21,21,21,21,21,21,21,21,21,21,21,21,21,21,21,21]],ballsType:[[1,1,1,1,1,1,1,1,1,1],[1,1,1,2,2,2,2,2,3,3,3],[2,2,2,2,3,3,3,3,4,4],[1,2,3,3,3,3,3,4,4,4,4],[2,3,3,3,4,4,4,4,4,4,4]],ballPathType:[[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,2,0,0,0,0,3,0,0,0],[0,0,2,0,3,0,0,0,0,0,0,0,4,0,0,0],[0,0,0,0,0,0,
0,1,0,2,0,0,0,0,0,0],[0,0,3,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,4,0,3,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,4,0,0,3,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0]],roofPos:[{
x:-7,y:0
},{
x:-1,y:-2
}],firstBall:{
pos:{
x:17,y:-3
},speed:40,vel:{
x:-40,y:0
}
},energyFirst:10,ballPoint:100,monsters:[1,2]
},{
name:"Level 3",objectType:[[21,21,21,21,21,21,21,21,21,21,21,21,21,21,21,21],[21,99,99,99,99,99,99,99,99,99,99,99,99,25,99,21],[21,99,0,0,99,99,2,2,4,99,99,99,2,2,2,2],[2,2,4,0,
22,99,3,0,3,99,23,99,3,0,99,21],[21,99,3,24,24,24,3,0,3,24,24,0,3,0,24,21],[21,99,3,0,2,2,3,0,3,0,0,0,3,0,24,21],[21,99,3,0,3,0,0,0,3,0,2,2,3,0,99,21],[21,99,1,2,3,0,24,0,1,2,3,99,99,99,99,21],[21,99,99,99,99,24,24,24,99,99,99,24,99,99,99,21],[21,21,21,21,21,21,21,21,21,21,21,21,21,21,21,21]],ballsType:[[2,2,2,2,2,2,2,2,2,2],[3,3,3,3,3,3,3,3,3,3],[3,3,3,3,3,3,3,4,4,4,4],[3,3,3,3,4,4,4,4,5,5],[2,2,4,4,4,4,5,5,5,5]],ballPathType:[[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,
0,0,0,0,0,2,0,3,0,0,0,2,0,0,0],[0,0,3,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,2,0,3,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,2,0,3,0,0,0],[0,0,4,0,3,0,0,0,4,0,3,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0]],roofPos:[{
x:-11,y:4
},{
x:1,y:0
},{
x:9,y:0
}],firstBall:{
pos:{
x:17,y:-5
},speed:40,vel:{
x:-40,y:0
}
},energyFirst:15,ballPoint:100,monsters:[1,2,3]
},{
name:"Level 4",objectType:[[21,21,21,21,21,21,21,21,21,21,21,21,21,21,21,21],[21,99,99,99,
99,99,99,99,99,99,99,99,99,99,99,21],[2,2,2,4,99,99,23,99,99,2,2,2,4,0,99,21],[21,99,0,3,99,24,24,24,99,3,0,0,1,4,25,21],[21,99,2,3,0,2,2,4,0,1,4,0,0,3,99,21],[21,99,3,0,0,3,0,3,0,0,3,0,0,1,2,2],[21,99,1,4,0,3,0,1,2,2,3,24,24,24,99,21],[21,24,0,1,2,3,0,0,99,0,0,99,99,99,99,21],[21,24,24,99,99,99,99,24,22,24,99,24,99,99,99,21],[21,21,21,21,21,21,21,21,21,21,21,21,21,21,21,21]],ballsType:[[2,2,2,2,2,2,2,2,2,2],[2,3,3,3,3,3,3,3,3,4,4],[2,2,2,2,4,4,4,4,4,5,5],[2,3,4,4,4,4,4,5,5,5,5],[3,4,4,4,5,5,5,5,
5,5,5]],ballPathType:[[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,3,0,0,0,0,0,2,0,0,3,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,4,3,0,0],[0,0,1,4,0,2,0,3,0,1,2,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,4,0,0],[0,0,4,3,0,0,0,4,0,0,3,0,0,0,0,0],[0,0,0,4,0,3,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0]],roofPos:[{
x:-5,y:2
},{
x:-1,y:2
},{
x:3,y:-2
}],firstBall:{
pos:{
x:17,y:1
},speed:40,vel:{
x:-40,y:0
}
},energyFirst:15,ballPoint:100,monsters:[1,2,
3]
},{
name:"Level 5",objectType:[[21,21,21,21,21,21,21,21,21,21,21,21,21,21,21,21],[21,24,24,99,99,99,99,99,99,99,2,2,4,99,24,21],[21,24,2,2,4,0,0,0,2,2,3,0,3,99,24,21],[21,99,3,0,3,0,2,2,3,99,99,99,3,99,99,21],[21,99,3,0,3,0,3,0,0,24,22,24,3,25,99,21],[2,2,3,0,1,2,3,0,2,2,4,0,1,2,2,2],[21,99,99,99,0,0,3,0,3,0,1,2,3,99,99,21],[21,99,23,99,99,0,3,0,3,99,99,99,99,99,99,21],[21,24,24,24,24,99,1,2,3,99,99,99,99,99,99,21],[21,21,21,21,21,21,21,21,21,21,21,21,21,21,21,21]],ballsType:[[3,3,3,3,3,3,3,3,3,
3],[3,3,3,3,3,3,3,4,4,4,4],[2,4,4,4,4,4,5,5,5],[3,4,4,4,5,5,5,5,5,5,5],[5,5,5,5,5,5,5,5,5,5]],ballPathType:[[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,2,0,3,0,0,0],[0,0,2,0,3,0,0,0,2,0,3,0,0,0,0,0],[0,0,0,0,0,0,2,0,3,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,3,0,4,0,3,0,2,0,3,0,9,0,0,0],[0,0,0,0,0,0,0,0,0,0,4,0,3,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,4,0,3,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0]],roofPos:[{
x:-7,y:0
},{
x:1,y:4
},{
x:9,y:-4
}],firstBall:{
pos:{
x:17,
y:1
},speed:40,vel:{
x:-40,y:0
}
},energyFirst:20,ballPoint:100,monsters:[1,2,3,4]
},{
name:"Level 6",objectType:[[21,21,21,21,21,21,21,21,21,21,21,21,21,21,21,21],[21,24,24,99,99,99,99,24,24,0,0,0,0,24,24,21],[21,24,2,2,4,0,0,2,2,2,2,2,2,4,24,21],[21,99,3,0,3,0,0,3,24,24,99,99,24,3,99,21],[21,99,3,0,1,2,2,3,24,99,23,99,24,3,25,21],[2,2,3,0,3,0,0,3,0,0,0,0,0,1,2,2],[21,99,3,0,3,0,0,3,0,2,2,2,2,3,99,21],[21,24,1,2,3,99,99,1,2,3,99,99,99,99,99,21],[21,24,24,99,99,24,22,24,99,99,99,99,99,99,99,21],[21,21,
21,21,21,21,21,21,21,21,21,21,21,21,21,21]],ballsType:[[3,3,3,3,3,3,3,3,3,3],[2,3,4,4,4,4,4,4,4,4],[4,4,4,4,4,5,5,5,5,5],[2,4,5,5,5,5,5,5,6,6],[4,4,4,4,4,6,6,6,6,6]],ballPathType:[[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,2,0,3,0,0,2,0,0,0,0,0,3,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,9,0,0,3,0,0,0,0,0,0,0,0],[0,0,3,0,0,0,0,0,0,0,0,0,0,15,0,0],[0,0,0,0,0,0,0,0,0,2,0,0,0,3,0,0],[0,0,4,0,3,0,0,4,0,3,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,
0,0,0,0,0,0,0,0,0]],roofPos:[{
x:-11,y:4
},{
x:-1,y:2
},{
x:11,y:-2
}],firstBall:{
pos:{
x:17,y:1
},speed:40,vel:{
x:-40,y:0
}
},energyFirst:20,ballPoint:100,monsters:[1,2,3,4]
},{
name:"Level 7",objectType:[[26,26,26,26,26,26,26,26,26,26,26,26,26,26,26,26],[26,99,99,99,99,6,6,6,6,6,6,6,6,8,29,26],[26,99,99,99,99,7,0,0,0,0,0,0,0,7,29,26],[26,99,28,99,29,7,0,6,6,8,0,99,0,7,30,26],[26,0,0,0,29,7,0,7,0,7,0,29,99,5,6,6],[6,6,8,0,29,7,0,7,0,5,8,29,27,29,99,26],[26,29,7,0,0,5,6,7,0,0,7,99,99,99,99,26],[26,29,7,0,0,0,
0,0,0,0,7,99,99,99,99,26],[26,29,5,6,6,6,6,6,6,6,7,99,99,99,99,26],[26,26,26,26,26,26,26,26,26,26,26,26,26,26,26,26]],ballsType:[[7,7,7,7,7,7,7,7,7,7],[7,7,7,7,7,7,8,8,8,8],[8,8,8,8,8,8,8,8,8,8],[8,8,8,8,8,8,8,9,9,9],[8,8,8,8,8,9,9,9,9,9]],ballPathType:[[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,2,0,0,0,0,0,0,0,3,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,1,0,2,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,4,0,0],[0,0,3,0,0,0,0,0,0,1,2,0,0,0,0,0],[0,0,0,0,0,1,0,4,0,0,0,0,0,0,0,0],[0,0,0,0,
0,0,0,0,0,0,0,0,0,0,0,0],[0,0,4,0,0,0,0,0,0,0,3,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0]],roofPos:[{
x:-11,y:4
},{
x:-5,y:-2
},{
x:5,y:4
},{
x:11,y:-2
}],firstBall:{
pos:{
x:17,y:-1
},speed:50,vel:{
x:-50,y:0
}
},energyFirst:20,ballPoint:400,monsters:[2,3,4,5]
},{
name:"Level 8",objectType:[[26,26,26,26,26,26,26,26,26,26,26,26,26,26,26,26],[26,29,29,99,99,99,99,99,99,99,99,99,29,30,29,26],[26,29,6,6,8,0,6,6,6,6,6,8,0,6,6,6],[26,6,7,0,5,6,7,0,0,0,0,7,0,7,99,26],[6,7,0,0,0,0,7,0,6,6,6,7,0,7,29,26],[26,99,99,0,
6,6,7,0,7,0,0,0,0,7,29,26],[26,99,99,99,7,0,99,0,5,6,6,6,6,7,29,26],[26,99,28,99,7,29,27,29,0,7,99,99,99,99,99,26],[26,29,29,29,5,6,6,6,6,7,99,99,99,99,99,26],[26,26,26,26,26,26,26,26,26,26,26,26,26,26,26,26]],ballsType:[[7,7,7,7,7,7,7,7,7,7],[7,7,7,8,8,8,8,8,8,8],[8,8,8,8,8,8,8,9,9,9],[8,8,8,9,9,9,9,9,9,9],[8,8,8,9,9,9,9,10,10,10]],ballPathType:[[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,2,0,3,0,2,0,0,0,0,3,0,2,0,0],[0,2,3,0,4,0,3,0,0,0,0,0,0,0,0,0],[0,3,0,0,0,0,0,0,
1,0,0,4,0,0,0,0],[0,0,0,0,1,0,4,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,4,13,0,0,0,3,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,4,0,0,0,0,3,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0]],roofPos:[{
x:-7,y:4
},{
x:11,y:-2
},{
x:-3,y:0
},{
x:3,y:6
}],firstBall:{
pos:{
x:17,y:-5
},speed:50,vel:{
x:-50,y:0
}
},energyFirst:20,ballPoint:400,monsters:[2,3,4,5]
},{
name:"Level 9",objectType:[[26,26,26,26,26,26,26,26,26,26,26,26,26,26,26,26],[26,6,6,6,6,6,6,6,6,6,6,6,6,8,29,26],[6,7,0,0,0,0,0,0,0,99,99,99,0,7,29,26],[26,
29,29,6,6,6,6,6,8,29,27,29,0,7,99,26],[26,6,6,7,0,0,0,0,5,6,6,6,6,7,99,26],[26,7,0,5,6,6,6,6,7,29,0,0,0,0,30,26],[26,7,0,0,99,99,0,0,29,29,6,6,6,6,6,6],[26,7,29,99,28,99,29,0,0,0,7,99,99,99,99,26],[26,5,6,6,6,6,6,6,6,6,7,99,99,99,99,26],[26,26,26,26,26,26,26,26,26,26,26,26,26,26,26,26]],ballsType:[[8,8,8,8,8,8,8,8,8,8],[8,8,8,8,8,8,8,9,9,9],[8,8,8,8,8,9,9,9,9,9],[9,9,9,9,9,9,9,9,10,10],[9,9,9,9,9,10,10,10,10,10]],ballPathType:[[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,2,0,0,0,0,0,0,0,0,0,0,0,3,0,0],[0,
3,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,1,0,0,0,0,2,0,0,0,0,0,0,0],[0,1,0,9,0,0,0,0,1,0,0,0,0,4,0,0],[0,0,0,1,0,0,0,0,4,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,2,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,4,0,0,0,0,0,0,0,0,3,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0]],roofPos:[{
x:11,y:-2
},{
x:-13,y:2
},{
x:-13,y:6
}],firstBall:{
pos:{
x:17,y:3
},speed:50,vel:{
x:-50,y:0
}
},energyFirst:25,ballPoint:400,monsters:[3,4,5,6]
},{
name:"Level 10",objectType:[[26,26,26,26,26,26,26,26,26,26,26,26,26,26,26,26],[26,29,
29,29,99,99,6,6,8,29,29,29,30,6,6,6],[26,29,29,99,0,6,7,0,7,0,29,6,6,7,99,26],[26,29,0,0,6,7,0,0,7,0,0,7,0,7,99,26],[26,99,6,6,7,0,29,29,7,0,6,5,6,7,99,26],[26,99,7,0,7,29,29,0,7,0,7,0,0,99,99,26],[6,6,5,6,7,99,6,6,7,0,7,0,29,27,29,26],[26,99,0,99,99,99,7,0,0,0,7,99,99,99,99,26],[26,29,99,28,99,29,5,6,6,6,7,99,99,99,99,26],[26,26,26,26,26,26,26,26,26,26,26,26,26,26,26,26]],ballsType:[[8,8,8,8,8,8,8,8,8,8],[8,8,8,8,8,8,9,9,9,9],[8,8,8,8,9,9,9,9,9,10,10],[9,9,9,9,9,10,10,10,10,10],[10,10,10,10,10,10,
10,11,11,11]],ballPathType:[[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,2,0,3,0,0,0,0,2,0,0],[0,0,0,0,0,2,3,0,0,0,0,2,0,13,0,0],[0,0,0,0,2,3,0,0,0,0,0,0,0,0,0,0],[0,0,2,0,8,0,0,0,0,0,2,3,0,3,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,3,0,3,0,1,0,4,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,4,0,0,0,3,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0]],roofPos:[{
x:1,y:-4
},{
x:1,y:0
},{
x:11,y:-2
},{
x:5,y:4
}],firstBall:{
pos:{
x:17,y:-7
},speed:50,vel:{
x:-50,y:0
}
},energyFirst:25,ballPoint:400,
monsters:[3,4,5,6]
},{
name:"Level 11",objectType:[[26,26,26,26,26,26,26,26,26,26,26,26,26,26,26,26],[6,6,6,6,6,6,8,29,29,29,30,6,6,6,6,6],[26,99,0,0,0,0,7,0,0,0,0,7,0,7,99,26],[26,99,0,6,6,6,7,0,6,6,6,5,6,7,99,26],[26,29,0,7,0,0,0,0,7,0,7,99,99,99,99,26],[26,29,29,7,0,6,6,6,5,6,7,99,28,99,99,26],[26,29,0,7,0,7,0,7,99,99,99,99,99,29,29,26],[26,99,0,5,6,5,6,7,29,27,29,99,99,99,99,26],[26,99,99,99,99,99,29,29,29,99,99,99,99,99,99,26],[26,26,26,26,26,26,26,26,26,26,26,26,26,26,26,26]],ballsType:[[9,9,
9,9,9,9,9,9,9,9],[9,9,9,9,9,9,9,9,10,10],[9,9,9,9,9,10,10,10,10,10],[9,9,9,10,10,10,10,10,11,11],[10,10,10,10,11,11,11,12,12,12]],ballPathType:[[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,3,0,0,0,0,2,0,13,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,1,0,0,4,0,2,0,8,3,0,3,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,2,0,13,3,0,3,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,4,0,3,0,3,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0]],roofPos:[{
x:-3,
y:-4
},{
x:-9,y:2
},{
x:1,y:0
},{
x:5,y:0
}],firstBall:{
pos:{
x:17,y:-7
},speed:50,vel:{
x:-50,y:0
}
},energyFirst:35,ballPoint:400,monsters:[4,5,6,7]
},{
name:"Level 12",objectType:[[26,26,26,26,26,26,26,26,26,26,26,26,26,26,26,26],[6,6,6,6,8,0,99,99,99,6,6,6,6,6,8,26],[26,99,7,0,7,0,29,27,29,7,0,0,7,0,7,26],[26,99,5,6,5,6,8,0,6,5,8,0,5,6,7,26],[26,99,0,0,0,0,7,0,7,0,7,99,99,30,7,26],[26,99,29,6,6,6,7,0,5,6,7,29,99,99,5,6],[26,99,29,7,0,0,0,0,0,7,0,99,28,99,29,26],[26,29,99,5,6,6,6,6,6,7,99,99,99,99,99,26],[26,
29,29,99,99,99,99,29,29,29,99,99,99,99,99,26],[26,26,26,26,26,26,26,26,26,26,26,26,26,26,26,26]],ballsType:[[9,9,9,9,9,9,9,9,9,9],[9,9,9,9,9,10,10,10,10,10],[9,9,9,10,10,10,10,10,10,10],[10,10,10,10,10,10,10,11,11,12],[11,11,11,11,11,12,12,12,12,12]],ballPathType:[[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,3,0,3,0,0,0,0,2,0,0,3,0,3,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,4,0,11,0,3,0,2,12,2,0,4,0,16,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,1,0,0,4,0,1,2,3,0,0,0,4,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,
0,0],[0,0,0,4,0,0,0,0,0,3,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0]],roofPos:[{
x:-11,y:-4
},{
x:13,y:-4
},{
x:-3,y:0
},{
x:1,y:0
}],firstBall:{
pos:{
x:17,y:1
},speed:50,vel:{
x:-50,y:0
}
},energyFirst:35,ballPoint:400,monsters:[4,5,6,7]
},{
name:"Level 13",objectType:[[33,33,33,33,33,33,33,33,33,33,33,33,33,33,33,33],[33,10,10,10,10,10,10,10,10,12,24,24,10,10,12,33],[33,11,0,11,0,0,99,0,0,9,10,10,11,0,11,33],[33,9,10,11,99,99,31,99,0,0,0,0,0,0,11,33],[33,11,0,99,99,10,10,
10,10,10,10,10,10,10,11,33],[10,11,99,31,99,11,0,11,0,0,0,24,24,25,24,33],[33,99,99,10,10,9,10,11,99,0,10,10,10,10,10,10],[33,24,99,11,0,0,0,99,31,99,11,99,99,99,99,33],[33,24,24,9,10,10,10,10,10,10,11,99,99,99,99,33],[33,33,33,33,33,33,33,33,33,33,33,33,33,33,33,33]],ballsType:[[13,13,13,13,13,13,13,13,13,13],[13,13,13,13,13,13,13,14,14,14],[13,13,13,14,14,14,14,14,14,14],[13,13,13,14,14,14,14,14,14,15],[14,14,14,14,14,14,14,15,15,15]],ballPathType:[[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,2,0,13,0,
0,0,0,0,3,0,0,2,0,3,0],[0,0,0,0,0,0,0,0,0,4,0,0,3,0,0,0],[0,2,0,3,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,1,0,1,0,0,0,0,0,0,4,0],[0,3,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,1,0,14,0,4,0,0,2,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,4,0,0,0,0,0,0,3,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0]],roofPos:[{
x:-1,y:2
},{
x:-5,y:2
},{
x:-9,y:6
},{
x:13,y:-4
}],firstBall:{
pos:{
x:17,y:3
},speed:60,vel:{
x:-60,y:0
}
},energyFirst:45,ballPoint:1E3,monsters:[5,6,7,8]
},{
name:"Level 14",objectType:[[33,33,33,33,33,33,
33,33,33,33,33,33,33,33,33,33],[33,24,10,10,10,10,10,10,10,10,10,10,12,25,99,33],[33,24,11,0,11,24,24,24,0,0,0,0,11,0,10,10],[33,24,11,0,11,24,10,10,10,10,10,10,11,0,11,33],[33,99,11,0,11,0,11,0,11,0,0,99,0,0,11,33],[33,99,11,0,11,0,9,10,11,0,99,31,99,10,11,33],[10,10,9,10,11,0,11,0,0,0,10,10,10,11,99,33],[33,24,0,99,99,99,9,12,0,0,11,99,99,99,99,33],[33,24,24,99,35,99,0,9,10,10,11,99,99,99,99,33],[33,33,33,33,33,33,33,33,33,33,33,33,33,33,33,33]],ballsType:[[13,13,13,13,13,13,13,13,14,14],[13,13,
13,13,13,13,14,14,14,14],[13,13,13,14,14,14,14,14,14,15],[13,13,14,14,14,14,14,15,15,15],[14,14,14,14,15,15,15,15,15,16]],ballPathType:[[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,2,0,13,0,0,0,0,0,0,0,3,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,2,0],[0,0,0,0,0,0,1,0,1,0,0,0,4,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,14,0,4,0,0,0,0,2,3,0],[0,0,3,0,3,0,0,0,0,0,2,0,0,3,0,0],[0,0,0,0,0,0,4,3,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,4,0,0,3,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0]],roofPos:[{
x:-11,y:0
},{
x:-7,
y:0
},{
x:-3,y:4
},{
x:13,y:0
}],firstBall:{
pos:{
x:17,y:-5
},speed:60,vel:{
x:-60,y:0
}
},energyFirst:45,ballPoint:1E3,monsters:[5,6,7,8]
},{
name:"Level 15",objectType:[[33,33,33,33,33,33,33,33,33,33,33,33,33,33,33,33],[33,24,24,99,99,24,10,10,10,10,10,12,99,99,99,33],[10,10,10,12,0,24,11,0,0,0,24,11,99,35,99,33],[33,99,0,11,0,24,9,10,10,12,24,9,10,12,99,33],[33,99,10,9,12,0,11,0,0,11,0,11,0,11,99,33],[33,99,11,0,11,0,11,0,0,11,0,9,10,11,25,33],[33,99,9,10,11,99,9,10,10,11,0,0,0,9,10,10],[33,24,0,11,99,31,
99,0,0,11,99,99,99,99,99,33],[33,24,24,9,10,10,10,10,10,11,99,99,99,99,99,33],[33,33,33,33,33,33,33,33,33,33,33,33,33,33,33,33]],ballsType:[[14,14,14,14,14,14,14,14,14,14],[14,14,14,14,14,14,14,15,15,15],[14,14,14,14,14,15,15,15,15,15],[14,14,14,15,15,15,15,16,16,16],[15,15,15,15,15,16,16,16,17,17]],ballPathType:[[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,2,0,0,0,0,3,0,0,0,0],[0,0,0,3,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,5,0,0,2,0,4,0,3,0,0],[0,0,1,4,3,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,
0,0,0,4,0,11,0,0],[0,0,4,12,4,0,1,0,0,2,0,0,0,4,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,4,0,0,0,0,0,3,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0]],roofPos:[{
x:-9,y:-2
},{
x:-9,y:6
},{
x:-3,y:-4
},{
x:3,y:2
}],firstBall:{
pos:{
x:17,y:3
},speed:60,vel:{
x:-60,y:0
}
},energyFirst:55,ballPoint:1E3,monsters:[6,7,8,9]
},{
name:"Level 16",objectType:[[33,33,33,33,33,33,33,33,33,33,33,33,33,33,33,33],[33,10,10,12,99,10,10,10,10,10,12,99,99,24,24,33],[33,11,24,9,10,11,0,0,0,0,9,10,10,10,12,33],[33,11,24,0,0,9,
10,10,10,10,11,0,11,0,11,33],[33,9,10,12,0,0,0,0,99,99,99,0,9,10,11,33],[33,24,24,11,0,10,10,12,99,31,99,99,99,0,11,33],[10,12,24,9,10,11,24,9,10,12,99,35,99,25,9,10],[33,11,0,0,0,24,24,24,0,11,0,99,99,99,99,33],[33,9,10,10,10,10,10,10,10,11,0,99,99,99,99,33],[33,33,33,33,33,33,33,33,33,33,33,33,33,33,33,33]],ballsType:[[14,14,14,14,14,14,14,14,14,14],[14,14,14,14,14,14,14,15,15,15],[14,14,14,14,14,15,15,15,15,15],[14,14,14,15,15,15,15,16,16,16],[15,15,15,15,15,16,16,16,17,17]],ballPathType:[[0,0,
0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,2,0,3,0,2,0,0,0,0,3,0,0,0,0,0],[0,0,0,4,0,3,0,0,0,0,15,0,3,0,3,0],[0,0,0,0,0,4,0,0,0,0,3,0,0,0,0,0],[0,1,0,2,0,0,0,0,0,0,0,0,4,0,11,0],[0,0,0,0,0,1,0,2,0,0,0,0,0,0,0,0],[0,3,0,1,0,4,0,1,0,2,0,0,0,0,4,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,4,0,0,0,0,0,0,0,3,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0]],roofPos:[{
x:-13,y:6
},{
x:-13,y:-2
},{
x:3,y:6
},{
x:-9,y:2
}],firstBall:{
pos:{
x:17,y:3
},speed:60,vel:{
x:-60,y:0
}
},energyFirst:55,ballPoint:1E3,monsters:[6,7,8,9]
},{
name:"Level 17",
objectType:[[33,33,33,33,33,33,33,33,33,33,33,33,33,33,33,33],[33,24,24,99,99,99,99,99,99,10,10,10,12,24,24,33],[33,24,0,10,10,10,10,12,0,11,24,0,11,0,24,33],[33,99,0,11,0,11,0,11,0,11,24,24,9,10,12,33],[33,99,0,9,10,11,99,9,10,9,12,0,11,0,11,33],[33,99,0,11,0,99,31,99,0,0,11,0,9,10,11,33],[10,12,0,11,0,0,10,10,12,0,11,99,99,25,9,10],[33,9,10,9,10,10,11,0,9,10,11,99,99,99,99,33],[33,24,24,24,0,0,9,10,11,0,99,99,99,99,99,33],[33,33,33,33,33,33,33,33,33,33,33,33,33,33,33,33]],ballsType:[[14,14,14,14,
15,15,15,15,15,15],[15,15,15,15,15,15,15,16,16,16],[15,15,15,15,15,16,16,16,16,16],[15,15,15,15,15,16,16,16,16,17],[15,15,15,15,16,16,16,17,17,18]],ballPathType:[[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,2,0,0,3,0,0,0],[0,0,0,2,0,13,0,3,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,4,0,3,0],[0,0,0,2,0,3,0,4,0,12,2,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,4,0,11,0],[0,3,0,0,0,0,2,0,3,0,0,0,0,0,4,0],[0,4,0,3,0,0,3,0,9,0,3,0,0,0,0,0],[0,0,0,0,0,0,4,0,3,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,
0]],roofPos:[{
x:-9,y:-2
},{
x:-5,y:-2
},{
x:-1,y:-2
},{
x:3,y:-2
},{
x:5,y:4
}],firstBall:{
pos:{
x:17,y:3
},speed:60,vel:{
x:-60,y:0
}
},energyFirst:70,ballPoint:1E3,monsters:[7,8,9,10]
},{
name:"Level 18",objectType:[[33,33,33,33,33,33,33,33,33,33,33,33,33,33,33,33],[33,10,10,10,12,24,24,10,10,10,10,12,24,24,99,33],[33,11,0,0,11,0,24,11,0,11,0,9,10,12,99,33],[33,11,0,10,9,12,0,11,0,11,0,11,0,11,24,33],[33,11,0,11,0,11,0,9,10,11,99,11,0,11,24,33],[33,11,0,11,0,11,0,11,0,0,99,9,10,11,25,33],[10,11,0,9,10,11,0,11,
99,99,99,0,0,9,10,10],[33,24,99,24,11,0,0,11,99,35,99,99,99,99,99,33],[33,99,31,99,9,10,10,11,24,24,99,99,99,99,99,33],[33,33,33,33,33,33,33,33,33,33,33,33,33,33,33,33]],ballsType:[[14,14,14,14,15,15,15,15,15,15],[15,15,15,15,15,16,16,16,16,16],[15,15,15,16,16,16,16,16,16,16],[15,15,15,16,16,16,16,16,17,17],[15,16,16,16,16,17,17,17,18,18]],ballPathType:[[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,2,0,0,3,0,0,2,0,13,0,3,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,4,0,3,0,0],[0,0,0,1,4,3,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,
0,0,0,2,0,3,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,4,0,11,0,0],[0,3,0,4,12,4,0,0,0,0,0,0,0,4,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,4,0,0,3,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0]],roofPos:[{
x:-9,y:2
},{
x:-5,y:2
},{
x:3,y:-2
},{
x:-1,y:-2
},{
x:7,y:-2
},{
x:11,y:-2
}],firstBall:{
pos:{
x:17,y:3
},speed:60,vel:{
x:-60,y:0
}
},energyFirst:70,ballPoint:1E3,monsters:[7,8,9,10]
}]
})
});
ig.baked=!0;

ig.module("game.entities.level-controllers.game-controller").requires("game.entities.others.marketjs-entity","impact.entity","game.entities.maps.roof1","game.entities.maps.roof2","game.entities.maps.roof3","game.entities.environments.house1","game.entities.environments.house2","game.entities.environments.house3","game.entities.environments.house4","game.entities.environments.mountain1","game.entities.environments.mountain2","game.entities.environments.tree1","game.entities.environments.tree2","game.entities.environments.thicket1",
"game.entities.environments.thicket2","game.entities.environments.monster-warning-board1","game.entities.environments.monster-warning-board2","game.entities.environments.cactus1","game.entities.environments.hill1","game.entities.environments.windmill1","game.entities.monsters.monster1","game.entities.monsters.monster2","game.entities.monsters.monster3","game.entities.monsters.monster4","game.entities.monsters.monster5","game.entities.monsters.monster6","game.entities.monsters.monster7","game.entities.monsters.monster8",
"game.entities.monsters.monster9","game.entities.monsters.monster10","game.entities.balls.ball1","game.entities.balls.ball2","game.entities.balls.ball3","game.entities.balls.ball4","game.entities.balls.ball5","game.entities.balls.ball6","game.entities.balls.ball7","game.entities.balls.ball8","game.entities.balls.ball9","game.entities.balls.ball10","game.entities.balls.ball11","game.entities.balls.ball12","game.entities.balls.ball13","game.entities.balls.ball14","game.entities.balls.ball15","game.entities.balls.ball16",
"game.entities.balls.ball17","game.entities.balls.ball18","game.entities.balls.ball-path","game.entities.ui.wave-progress","game.entities.ui.point-ball","game.entities.ui.energy","game.entities.ui.level-ready","game.entities.ui.result","game.entities.ui.tutorial","game.entities.buttons.button-monster.button-monster","game.entities.buttons.button-monster.button-monster1","game.entities.buttons.button-monster.button-monster2","game.entities.buttons.button-monster.button-monster3","game.entities.buttons.button-monster.button-monster4",
"game.entities.buttons.button-monster.button-monster5","game.entities.buttons.button-monster.button-monster6","game.entities.buttons.button-monster.button-monster7","game.entities.buttons.button-monster.button-monster8","game.entities.buttons.button-monster.button-monster9","game.entities.buttons.button-monster.button-monster10","game.entities.buttons.button-pause","game.entities.level-controllers.level-data").defines(function(){
EntityGameController=EntityMarketjsEntity.extend({
zIndex:0,floor1:new ig.Image("media/graphics/game/maps/floor1.png"),
floor2:new ig.Image("media/graphics/game/maps/floor2.png"),floor3:new ig.Image("media/graphics/game/maps/floor3.png"),floor4:new ig.Image("media/graphics/game/maps/floor4.png"),floor5:new ig.Image("media/graphics/game/maps/floor5.png"),floor6:new ig.Image("media/graphics/game/maps/floor6.png"),road1:new ig.Image("media/graphics/game/maps/road1.png"),road2:new ig.Image("media/graphics/game/maps/road2.png"),road3:new ig.Image("media/graphics/game/maps/road3.png"),road4:new ig.Image("media/graphics/game/maps/road4.png"),
road5:new ig.Image("media/graphics/game/maps/road5.png"),road6:new ig.Image("media/graphics/game/maps/road6.png"),road7:new ig.Image("media/graphics/game/maps/road7.png"),road8:new ig.Image("media/graphics/game/maps/road8.png"),road9:new ig.Image("media/graphics/game/maps/road9.png"),road10:new ig.Image("media/graphics/game/maps/road10.png"),road11:new ig.Image("media/graphics/game/maps/road11.png"),road12:new ig.Image("media/graphics/game/maps/road12.png"),balls:[],indexOfBalls:{
x:null,y:null
},numOfBalls:0,
monsterButtons:[],m:null,init:function(b,c,d){
this.parent(b,c,d);
this.context=ig.system.context;
this.levelData=ig.game.spawnEntity(EntityLevelData,0,0);
this.name=this.levelData.level[ig.game.selectLevel].name;
this.objectType=this.levelData.level[ig.game.selectLevel].objectType;
this.ballsType=this.levelData.level[ig.game.selectLevel].ballsType;
this.ballPathType=this.levelData.level[ig.game.selectLevel].ballPathType;
this.roofPos=this.levelData.level[ig.game.selectLevel].roofPos;
this.energy=this.levelData.level[ig.game.selectLevel].energy;

this.firstBall=this.levelData.level[ig.game.selectLevel].firstBall;
this.monsters=this.levelData.level[ig.game.selectLevel].monsters;
ig.game.energy=this.levelData.level[ig.game.selectLevel].energyFirst;
ig.game.pointBallFull=this.levelData.level[ig.game.selectLevel].ballPoint;
this.pointer=ig.game.getEntitiesByType(EntityPointer)[0];
null==this.pointer&&(this.pointer=ig.game.spawnEntity(EntityPointer,0,0))
},ready:function(){
this.parent();
for(var b=0;
b<this.roofPos.length;
b++)0<=ig.game.selectLevel&&6>=
ig.game.selectLevel?ig.game.spawnEntity(EntityRoof1,ig.game.center.x+ig.game.hsFloor.x*this.roofPos[b].x,ig.game.center.y+ig.game.hsFloor.y*this.roofPos[b].y,{
horizontal:"center",vertical:"bottom"
}):7<=ig.game.selectLevel&&12>=ig.game.selectLevel?ig.game.spawnEntity(EntityRoof2,ig.game.center.x+ig.game.hsFloor.x*this.roofPos[b].x,ig.game.center.y+ig.game.hsFloor.y*this.roofPos[b].y,{
horizontal:"center",vertical:"bottom"
}):13<=ig.game.selectLevel&&18>=ig.game.selectLevel&&ig.game.spawnEntity(EntityRoof3,
ig.game.center.x+ig.game.hsFloor.x*this.roofPos[b].x,ig.game.center.y+ig.game.hsFloor.y*this.roofPos[b].y,{
horizontal:"center",vertical:"bottom"
});
for(b=0;
b<ig.game.numFloor.y;
b++)for(var c=0;
c<ig.game.numFloor.x;
c++)switch(this.objectType[b][c]){
case 21:ig.game.spawnEntity(EntityTree1,ig.game.zeroPoint.x+ig.game.sizeFloor.x*c+ig.game.hsFloor.x,ig.game.zeroPoint.y+ig.game.sizeFloor.y*b+ig.game.sizeFloor.y,{
horizontal:"center",vertical:"bottom"
});
break;
case 22:ig.game.spawnEntity(EntityHouse1,ig.game.zeroPoint.x+
ig.game.sizeFloor.x*c+ig.game.hsFloor.x,ig.game.zeroPoint.y+ig.game.sizeFloor.y*b+ig.game.sizeFloor.y,{
horizontal:"center",vertical:"bottom"
});
break;
case 23:ig.game.spawnEntity(EntityMountain1,ig.game.zeroPoint.x+ig.game.sizeFloor.x*c+ig.game.hsFloor.x,ig.game.zeroPoint.y+ig.game.sizeFloor.y*b+ig.game.sizeFloor.y,{
horizontal:"center",vertical:"bottom"
});
break;
case 24:ig.game.spawnEntity(EntityThicket1,ig.game.zeroPoint.x+ig.game.sizeFloor.x*c+ig.game.hsFloor.x,ig.game.zeroPoint.y+ig.game.sizeFloor.y*
b+ig.game.hsFloor.y,{
horizontal:"center",vertical:"center"
});
break;
case 25:ig.game.spawnEntity(EntityMonsterWarningBoard1,ig.game.zeroPoint.x+ig.game.sizeFloor.x*c+ig.game.hsFloor.x,ig.game.zeroPoint.y+ig.game.sizeFloor.y*b+ig.game.hsFloor.y,{
horizontal:"center",vertical:"center"
});
break;
case 26:ig.game.spawnEntity(EntityTree2,ig.game.zeroPoint.x+ig.game.sizeFloor.x*c+ig.game.hsFloor.x,ig.game.zeroPoint.y+ig.game.sizeFloor.y*b+ig.game.sizeFloor.y,{
horizontal:"center",vertical:"bottom"
});
break;
case 27:ig.game.spawnEntity(EntityHouse2,
ig.game.zeroPoint.x+ig.game.sizeFloor.x*c+ig.game.hsFloor.x,ig.game.zeroPoint.y+ig.game.sizeFloor.y*b+ig.game.sizeFloor.y,{
horizontal:"center",vertical:"bottom"
});
break;
case 28:ig.game.spawnEntity(EntityMountain2,ig.game.zeroPoint.x+ig.game.sizeFloor.x*c+ig.game.hsFloor.x,ig.game.zeroPoint.y+ig.game.sizeFloor.y*b+ig.game.sizeFloor.y,{
horizontal:"center",vertical:"bottom"
});
break;
case 29:ig.game.spawnEntity(EntityThicket2,ig.game.zeroPoint.x+ig.game.sizeFloor.x*c+ig.game.hsFloor.x,ig.game.zeroPoint.y+
ig.game.sizeFloor.y*b+ig.game.hsFloor.y,{
horizontal:"center",vertical:"center"
});
break;
case 30:ig.game.spawnEntity(EntityMonsterWarningBoard2,ig.game.zeroPoint.x+ig.game.sizeFloor.x*c+ig.game.hsFloor.x,ig.game.zeroPoint.y+ig.game.sizeFloor.y*b+ig.game.hsFloor.y,{
horizontal:"center",vertical:"center"
});
break;
case 31:ig.game.spawnEntity(EntityHouse3,ig.game.zeroPoint.x+ig.game.sizeFloor.x*c+ig.game.hsFloor.x,ig.game.zeroPoint.y+ig.game.sizeFloor.y*b+ig.game.sizeFloor.y,{
horizontal:"center",vertical:"bottom"
});

break;
case 32:ig.game.spawnEntity(EntityHouse4,ig.game.zeroPoint.x+ig.game.sizeFloor.x*c+ig.game.hsFloor.x,ig.game.zeroPoint.y+ig.game.sizeFloor.y*b+ig.game.sizeFloor.y,{
horizontal:"center",vertical:"bottom"
});
break;
case 33:ig.game.spawnEntity(EntityCactus1,ig.game.zeroPoint.x+ig.game.sizeFloor.x*c+ig.game.hsFloor.x,ig.game.zeroPoint.y+ig.game.sizeFloor.y*b+ig.game.sizeFloor.y,{
horizontal:"center",vertical:"bottom"
});
break;
case 34:ig.game.spawnEntity(EntityWindmill1,ig.game.zeroPoint.x+ig.game.sizeFloor.x*
c+ig.game.hsFloor.x,ig.game.zeroPoint.y+ig.game.sizeFloor.y*b+ig.game.sizeFloor.y,{
horizontal:"center",vertical:"bottom"
});
break;
case 35:ig.game.spawnEntity(EntityHill1,ig.game.zeroPoint.x+ig.game.sizeFloor.x*c+ig.game.hsFloor.x,ig.game.zeroPoint.y+ig.game.sizeFloor.y*b+ig.game.sizeFloor.y,{
horizontal:"center",vertical:"bottom"
})
}for(b=0;
b<ig.game.numFloor.y;
b++)for(c=0;
c<ig.game.numFloor.x;
c++)switch(this.ballPathType[b][c]){
case 1:ig.game.spawnEntity(EntityBallPath,ig.game.zeroPoint.x+ig.game.sizeFloor.x*
c+ig.game.hsFloor.x,ig.game.zeroPoint.y+ig.game.sizeFloor.y*b+ig.game.hsFloor.y,{
horizontal:"center",vertical:"center",pathType1:"right",pathType2:"right"
});
break;
case 2:ig.game.spawnEntity(EntityBallPath,ig.game.zeroPoint.x+ig.game.sizeFloor.x*c+ig.game.hsFloor.x,ig.game.zeroPoint.y+ig.game.sizeFloor.y*b+ig.game.hsFloor.y,{
horizontal:"center",vertical:"center",pathType1:"down",pathType2:"down"
});
break;
case 3:ig.game.spawnEntity(EntityBallPath,ig.game.zeroPoint.x+ig.game.sizeFloor.x*c+ig.game.hsFloor.x,
ig.game.zeroPoint.y+ig.game.sizeFloor.y*b+ig.game.hsFloor.y,{
horizontal:"center",vertical:"center",pathType1:"left",pathType2:"left"
});
break;
case 4:ig.game.spawnEntity(EntityBallPath,ig.game.zeroPoint.x+ig.game.sizeFloor.x*c+ig.game.hsFloor.x,ig.game.zeroPoint.y+ig.game.sizeFloor.y*b+ig.game.hsFloor.y,{
horizontal:"center",vertical:"center",pathType1:"up",pathType2:"up"
});
break;
case 5:ig.game.spawnEntity(EntityBallPath,ig.game.zeroPoint.x+ig.game.sizeFloor.x*c+ig.game.hsFloor.x,ig.game.zeroPoint.y+
ig.game.sizeFloor.y*b+ig.game.hsFloor.y,{
horizontal:"center",vertical:"center",pathType1:"right",pathType2:"down"
});
break;
case 6:ig.game.spawnEntity(EntityBallPath,ig.game.zeroPoint.x+ig.game.sizeFloor.x*c+ig.game.hsFloor.x,ig.game.zeroPoint.y+ig.game.sizeFloor.y*b+ig.game.hsFloor.y,{
horizontal:"center",vertical:"center",pathType1:"right",pathType2:"left"
});
break;
case 7:ig.game.spawnEntity(EntityBallPath,ig.game.zeroPoint.x+ig.game.sizeFloor.x*c+ig.game.hsFloor.x,ig.game.zeroPoint.y+ig.game.sizeFloor.y*
b+ig.game.hsFloor.y,{
horizontal:"center",vertical:"center",pathType1:"right",pathType2:"up"
});
break;
case 8:ig.game.spawnEntity(EntityBallPath,ig.game.zeroPoint.x+ig.game.sizeFloor.x*c+ig.game.hsFloor.x,ig.game.zeroPoint.y+ig.game.sizeFloor.y*b+ig.game.hsFloor.y,{
horizontal:"center",vertical:"center",pathType1:"down",pathType2:"left"
});
break;
case 9:ig.game.spawnEntity(EntityBallPath,ig.game.zeroPoint.x+ig.game.sizeFloor.x*c+ig.game.hsFloor.x,ig.game.zeroPoint.y+ig.game.sizeFloor.y*b+ig.game.hsFloor.y,
{
horizontal:"center",vertical:"center",pathType1:"down",pathType2:"up"
});
break;
case 10:ig.game.spawnEntity(EntityBallPath,ig.game.zeroPoint.x+ig.game.sizeFloor.x*c+ig.game.hsFloor.x,ig.game.zeroPoint.y+ig.game.sizeFloor.y*b+ig.game.hsFloor.y,{
horizontal:"center",vertical:"center",pathType1:"down",pathType2:"right"
});
break;
case 11:ig.game.spawnEntity(EntityBallPath,ig.game.zeroPoint.x+ig.game.sizeFloor.x*c+ig.game.hsFloor.x,ig.game.zeroPoint.y+ig.game.sizeFloor.y*b+ig.game.hsFloor.y,{
horizontal:"center",
vertical:"center",pathType1:"left",pathType2:"up"
});
break;
case 12:ig.game.spawnEntity(EntityBallPath,ig.game.zeroPoint.x+ig.game.sizeFloor.x*c+ig.game.hsFloor.x,ig.game.zeroPoint.y+ig.game.sizeFloor.y*b+ig.game.hsFloor.y,{
horizontal:"center",vertical:"center",pathType1:"left",pathType2:"right"
});
break;
case 13:ig.game.spawnEntity(EntityBallPath,ig.game.zeroPoint.x+ig.game.sizeFloor.x*c+ig.game.hsFloor.x,ig.game.zeroPoint.y+ig.game.sizeFloor.y*b+ig.game.hsFloor.y,{
horizontal:"center",vertical:"center",
pathType1:"left",pathType2:"down"
});
break;
case 14:ig.game.spawnEntity(EntityBallPath,ig.game.zeroPoint.x+ig.game.sizeFloor.x*c+ig.game.hsFloor.x,ig.game.zeroPoint.y+ig.game.sizeFloor.y*b+ig.game.hsFloor.y,{
horizontal:"center",vertical:"center",pathType1:"up",pathType2:"right"
});
break;
case 15:ig.game.spawnEntity(EntityBallPath,ig.game.zeroPoint.x+ig.game.sizeFloor.x*c+ig.game.hsFloor.x,ig.game.zeroPoint.y+ig.game.sizeFloor.y*b+ig.game.hsFloor.y,{
horizontal:"center",vertical:"center",pathType1:"up",
pathType2:"down"
});
break;
case 16:ig.game.spawnEntity(EntityBallPath,ig.game.zeroPoint.x+ig.game.sizeFloor.x*c+ig.game.hsFloor.x,ig.game.zeroPoint.y+ig.game.sizeFloor.y*b+ig.game.hsFloor.y,{
horizontal:"center",vertical:"center",pathType1:"up",pathType2:"left"
})
}this.waveProgress=ig.game.spawnEntity(EntityWaveProgress,10,2);
this.pointBall=ig.game.spawnEntity(EntityPointBall,this.waveProgress.pos.x+this.waveProgress.waveProgress.width+10,10);
this.energy=ig.game.spawnEntity(EntityEnergy,this.pointBall.pos.x+
this.pointBall.pointBall.width+10,10);
c=[13,11,9,7];
for(b=0;
b<this.monsters.length;
b++)this.monsterButtons[b]=ig.game.spawnEntity("EntityButtonMonster"+this.monsters[b],ig.game.center.x+ig.game.hsFloor.x*c[b],ig.game.center.y+6*ig.game.hsFloor.y,{
horizontal:"center",vertical:"center",zIndex:1201,monsterButtonId:b
}),b==this.monsters.length-1&&(ig.game.energyFull=this.monsterButtons[b].energyNeeded);
this.createBall=null;
this.btnPause=ig.game.spawnEntity(EntityButtonPause,ig.system.width-ig.game.hsFloor.x,
ig.game.hsFloor.y,{
horizontal:"center",vertical:"center"
});
this.levelReady=ig.game.spawnEntity(EntityLevelReady,ig.game.center.x,ig.game.center.y,{
horizontal:"center",vertical:"center"
})
},update:function(){
this.parent();
if(null==this.result)if(!0==ig.game.isPaused){
this.btnPause.isEnabled=!1;
for(var b=0;
b<this.monsterButtons.length;
b++)this.monsterButtons[b].isEnabled=!1
}else{
this.btnPause.isEnabled=!0;
for(b=0;
b<this.monsterButtons.length;
b++)this.monsterButtons[b].isEnabled=!0
}!0==this.levelReady.readyPlay?
(null==ig.game.createBall&&(ig.game.createBall=new ig.Timer(1),ig.game.waveProgress=new ig.Timer(ig.game.waveProgressFull)),this.waveProgressPercent=(ig.game.waveProgressFull+ig.game.waveProgress.delta())/ig.game.waveProgressFull,0.2>=this.waveProgressPercent?null==this.indexOfBalls.y&&(this.indexOfBalls.y=0,this.indexOfBalls.x=0):0.4>=this.waveProgressPercent?0==this.indexOfBalls.y&&(this.indexOfBalls.y=1,this.indexOfBalls.x=0):0.6>=this.waveProgressPercent?1==this.indexOfBalls.y&&(this.indexOfBalls.y=
2,this.indexOfBalls.x=0):0.8>=this.waveProgressPercent?2==this.indexOfBalls.y&&(this.indexOfBalls.y=3,this.indexOfBalls.x=0):1>=this.waveProgressPercent&&3==this.indexOfBalls.y&&(this.indexOfBalls.y=4,this.indexOfBalls.x=0),1>=this.waveProgressPercent&&(this.tutorialMode(),0<=ig.game.createBall.delta()&&this.ballsType[this.indexOfBalls.y].length>this.indexOfBalls.x&&(this.balls[this.numOfBalls]=ig.game.spawnEntity("EntityBall"+this.ballsType[this.indexOfBalls.y][this.indexOfBalls.x],ig.game.center.x+
ig.game.hsFloor.x*this.firstBall.pos.x,ig.game.center.y+ig.game.hsFloor.y*this.firstBall.pos.y,{
horizontal:"center",vertical:"center",speed:this.firstBall.speed,vel:{
x:this.firstBall.vel.x,y:this.firstBall.vel.y
},ballIndex:this.numOfBalls
}),this.numOfBalls++,this.indexOfBalls.x++,ig.game.createBall.reset()))):ig.game.easeButton=!0;
null!=ig.game.monsterCreate&&(ig.game.easeButton=!0,null==this.m&&(this.m=ig.game.spawnEntity("EntityMonster"+ig.game.monsterCreate,0,0,{
horizontal:"center",vertical:"bottom"
})));

if(ig.ua.mobile)var b=ig.input.mouse.x/(ig.system.width*ig.sizeHandler.sizeRatio.x)*ig.system.width,c=ig.input.mouse.y/(ig.system.height*ig.sizeHandler.sizeRatio.y)*ig.system.height;
else b=ig.input.mouse.x,c=ig.input.mouse.y;
b=0>b-ig.game.center.x?Math.floor((b-ig.game.center.x)/ig.game.sizeFloor.x):Math.ceil((b-ig.game.center.x)/ig.game.sizeFloor.x);
c=0>c-ig.game.center.y?Math.floor((c-ig.game.center.y)/ig.game.sizeFloor.y):Math.ceil((c-ig.game.center.y)/ig.game.sizeFloor.y);
0==b&&(b=1);
0==c&&(c=
1);
var d=0<b?ig.game.numFloor.x/2+b-1:ig.game.numFloor.x/2+b,e=0<c?ig.game.numFloor.y/2+c-1:ig.game.numFloor.y/2+c;
ig.input.state("click")&&null!=this.m?0<=d&&d<ig.game.numFloor.x&&(0<=e&&e<ig.game.numFloor.y)&&(this.m.move.x=b,this.m.move.y=c,this.m.monsterWarning=0!=this.objectType[e][d]?!0:!1):(!ig.input.state("click")&&null!=this.m&&(ig.game.easeButton=!1,d=0<b?ig.game.numFloor.x/2+b-1:ig.game.numFloor.x/2+b,e=0<c?ig.game.numFloor.y/2+c-1:ig.game.numFloor.y/2+c,0<=d&&d<ig.game.numFloor.x&&0<=
e&&e<ig.game.numFloor.y?0==this.objectType[e][d]?(this.m.fixPosition(),ig.game.energy-=this.monsterButtons[ig.game.monsterButtonId].energyNeeded,this.objectType[e][d]=this.m.objectId):this.m.kill():this.m.kill()),this.m=null);
this.checkForShowResult()
},tutorialMode:function(){
if(0==ig.game.selectLevel){
null==this.tutorial&&(ig.game.waveProgress.set(19),this.indexOfBalls.y=3,this.tutorial=[{
x:1*ig.system.width/2,y:1*ig.system.height/2,text:_STRINGS.Tutorial.Tutorial1,cursor:"arrow",cursorX:this.waveProgress.pos.x+
this.waveProgress.waveProgress.width/2,cursorY:ig.game.center.y+-6*ig.game.hsFloor.y,cursorRotate:0,lastTutorial:!1
},{
x:1*ig.system.width/2,y:1*ig.system.height/2,text:_STRINGS.Tutorial.Tutorial2,cursor:"arrow",cursorX:this.pointBall.pos.x+this.pointBall.pointBall.width/2,cursorY:ig.game.center.y+-6*ig.game.hsFloor.y,cursorRotate:0,lastTutorial:!1
},{
x:1*ig.system.width/2,y:1*ig.system.height/2,text:_STRINGS.Tutorial.Tutorial3,cursor:"arrow",cursorX:this.energy.pos.x+this.energy.energy.width/2,cursorY:ig.game.center.y+
-6*ig.game.hsFloor.y,cursorRotate:0,lastTutorial:!1
},{
x:1*ig.system.width/2,y:1*ig.system.height/2,text:_STRINGS.Tutorial.Tutorial4,cursor:"hand",cursorX:this.monsterButtons[0].oriPos.x+2*ig.game.hsFloor.y,cursorY:this.monsterButtons[0].oriPos.y,lastTutorial:!1
},{
x:1*ig.system.width/2,y:1*ig.system.height/2,text:_STRINGS.Tutorial.Tutorial5,cursor:"arrow",cursorX:ig.game.center.x+14*ig.game.hsFloor.x,cursorY:ig.game.center.y+-1*ig.game.hsFloor.y,cursorRotate:270,lastTutorial:!0
}],ig.game.isPaused=
!0,0!=ig.game.waveProgress&&ig.game.waveProgress.pause(),null!=ig.game.createBall&&ig.game.createBall.pause());
for(var b=0;
b<this.tutorial.length;
b++)if(null!=this.tutorial[b]&&(null==this.tutorialEntity||!0==this.tutorialEntity.isKill))this.tutorialEntity=ig.game.spawnEntity(EntityTutorial,this.tutorial[b].x,this.tutorial[b].y,{
horizontal:"center",vertical:"center",text:this.tutorial[b].text,cursor:this.tutorial[b].cursor,cursorX:this.tutorial[b].cursorX,cursorY:this.tutorial[b].cursorY,cursorFlip:this.tutorial[b].cursorFlip,
cursorRotate:this.tutorial[b].cursorRotate,lastTutorial:this.tutorial[b].lastTutorial
}),this.tutorial[b]=null
}
},checkForShowResult:function(){
if(0.8<this.waveProgressPercent){
for(var b=!0,c=0;
c<this.balls.length;
c++)!1==this.balls[c].death&&(b=!1);
if(!0==b&&null==this.result){
this.btnPause.isEnabled=!1;
for(c=0;
c<this.monsterButtons.length;
c++)this.monsterButtons[c].isEnabled=!1;
this.result=ig.game.spawnEntity(EntityResult,ig.game.center.x,ig.game.center.y,{
horizontal:"center",vertical:"center"
})
}
}if(ig.game.pointBall>
ig.game.pointBallFull&&null==this.result){
this.btnPause.isEnabled=!1;
for(c=0;
c<this.monsterButtons.length;
c++)this.monsterButtons[c].isEnabled=!1;
this.result=ig.game.spawnEntity(EntityResult,ig.game.center.x,ig.game.center.y,{
horizontal:"center",vertical:"center"
})
}
},draw:function(){
this.parent();
for(var b=0;
b<ig.game.numFloor.y;
b++)for(var c=0;
c<ig.game.numFloor.x;
c++)if(1<=this.objectType[b][c]&&12>=this.objectType[b][c])switch(this.objectType[b][c]){
case 1:this.road1.draw(ig.game.zeroPoint.x+ig.game.sizeFloor.x*
c,ig.game.zeroPoint.y+ig.game.sizeFloor.y*b);
break;
case 2:this.road2.draw(ig.game.zeroPoint.x+ig.game.sizeFloor.x*c,ig.game.zeroPoint.y+ig.game.sizeFloor.y*b);
break;
case 3:this.road3.draw(ig.game.zeroPoint.x+ig.game.sizeFloor.x*c,ig.game.zeroPoint.y+ig.game.sizeFloor.y*b);
break;
case 4:this.road4.draw(ig.game.zeroPoint.x+ig.game.sizeFloor.x*c,ig.game.zeroPoint.y+ig.game.sizeFloor.y*b);
break;
case 5:this.road5.draw(ig.game.zeroPoint.x+ig.game.sizeFloor.x*c,ig.game.zeroPoint.y+ig.game.sizeFloor.y*b);

break;
case 6:this.road6.draw(ig.game.zeroPoint.x+ig.game.sizeFloor.x*c,ig.game.zeroPoint.y+ig.game.sizeFloor.y*b);
break;
case 7:this.road7.draw(ig.game.zeroPoint.x+ig.game.sizeFloor.x*c,ig.game.zeroPoint.y+ig.game.sizeFloor.y*b);
break;
case 8:this.road8.draw(ig.game.zeroPoint.x+ig.game.sizeFloor.x*c,ig.game.zeroPoint.y+ig.game.sizeFloor.y*b);
break;
case 9:this.road9.draw(ig.game.zeroPoint.x+ig.game.sizeFloor.x*c,ig.game.zeroPoint.y+ig.game.sizeFloor.y*b);
break;
case 10:this.road10.draw(ig.game.zeroPoint.x+
ig.game.sizeFloor.x*c,ig.game.zeroPoint.y+ig.game.sizeFloor.y*b);
break;
case 11:this.road11.draw(ig.game.zeroPoint.x+ig.game.sizeFloor.x*c,ig.game.zeroPoint.y+ig.game.sizeFloor.y*b);
break;
case 12:this.road12.draw(ig.game.zeroPoint.x+ig.game.sizeFloor.x*c,ig.game.zeroPoint.y+ig.game.sizeFloor.y*b)
}else 0<=ig.game.selectLevel&&6>=ig.game.selectLevel?0==(b+c)%2?this.floor1.draw(ig.game.zeroPoint.x+ig.game.sizeFloor.x*c,ig.game.zeroPoint.y+ig.game.sizeFloor.y*b):this.floor2.draw(ig.game.zeroPoint.x+ig.game.sizeFloor.x*
c,ig.game.zeroPoint.y+ig.game.sizeFloor.y*b):7<=ig.game.selectLevel&&12>=ig.game.selectLevel?0==(b+c)%2?this.floor3.draw(ig.game.zeroPoint.x+ig.game.sizeFloor.x*c,ig.game.zeroPoint.y+ig.game.sizeFloor.y*b):this.floor4.draw(ig.game.zeroPoint.x+ig.game.sizeFloor.x*c,ig.game.zeroPoint.y+ig.game.sizeFloor.y*b):13<=ig.game.selectLevel&&18>=ig.game.selectLevel&&(0==(b+c)%2?this.floor5.draw(ig.game.zeroPoint.x+ig.game.sizeFloor.x*c,ig.game.zeroPoint.y+ig.game.sizeFloor.y*b):this.floor6.draw(ig.game.zeroPoint.x+
ig.game.sizeFloor.x*c,ig.game.zeroPoint.y+ig.game.sizeFloor.y*b))
}
})
});
ig.baked=!0;
ig.module("game.levels.game").requires("impact.image","game.entities.level-controllers.game-controller").defines(function(){
LevelGame={
entities:[{
type:"EntityGameController",x:36,y:40
}],layer:[]
}
});
ig.baked=!0;

ig.module("game.entities.buttons.button-play").requires("game.entities.buttons.button-text").defines(function(){
EntityButtonPlay=EntityButtonText.extend({
idleSheetInfo:{
sheetImage:new ig.Image("media/graphics/game/buttons/btn-menu-bg.png"),sheetX:1,sheetY:1
},checkAgainst:ig.Entity.TYPE.BOTH,killOutLayer:!1,textColor:"#FFFFFF",zIndex:2,init:function(b,c,d){
this.setSpriteSheet("idle");
this.setSize("idle");
this.currentAnim=this.idle=new ig.Animation(this.idleSheet,0.1,[0]);
this.parent(b,c,d);
this.pos.y+=
ig.system.height;
this.easeIn(0.5)
},clicked:function(){
!1==ig.game.easeButton&&(ig.soundHandler.sfxPlayer.play(ig.soundHandler.sfxPlayer.soundList.button),ig.game.easeButton=!0,this.tween({
pos:{
x:this.pos.x,y:this.pos.y-ig.system.height/75
}
},0.1,{
onComplete:function(){
this.tween({
pos:{
x:this.pos.x,y:this.pos.y+ig.system.height/75
}
},0.1,{
onComplete:function(){
this.doClick();
ig.game.easeButton=!1
}.bind(this)
}).start()
}.bind(this)
}).start())
},doClick:function(){
null!=ig.game.levels[0]&&(this.levelSelect=
!0);
this.click=!0
},easeIn:function(b){
ig.game.easeButton=!0;
this.tween({
pos:{
x:this.pos.x,y:this.oriPos.y-this.size.y/2
}
},b,{
easing:ig.Tween.Easing.Linear.EaseNone,onComplete:function(){
ig.game.easeButton=!1
}.bind(this)
}).start()
},easeOut:function(b){
ig.game.easeButton=!0;
this.tween({
pos:{
x:this.pos.x,y:this.oriPos.y+ig.system.height-this.size.y/2
}
},b,{
easing:ig.Tween.Easing.Linear.EaseNone,onComplete:function(){
ig.game.easeButton=!1;
!0==this.levelSelect&&ig.game.director.loadLevel(2)
}.bind(this)
}).start()
}
})
});

ig.baked=!0;

ig.module("game.entities.buttons.button-settings").requires("game.entities.buttons.button-text").defines(function(){
EntityButtonSettings=EntityButtonText.extend({
idleSheetInfo:{
sheetImage:new ig.Image("media/graphics/game/buttons/btn-menu-bg.png"),sheetX:1,sheetY:1
},checkAgainst:ig.Entity.TYPE.BOTH,killOutLayer:!1,textColor:"#FFFFFF",zIndex:2,init:function(b,c,d){
this.setSpriteSheet("idle");
this.setSize("idle");
this.currentAnim=this.idle=new ig.Animation(this.idleSheet,0.1,[0]);
this.parent(b,c,d);

this.pos.y+=ig.system.height;
this.easeIn(0.5)
},clicked:function(){
!1==ig.game.easeButton&&(ig.soundHandler.sfxPlayer.play(ig.soundHandler.sfxPlayer.soundList.button),ig.game.easeButton=!0,this.tween({
pos:{
x:this.pos.x,y:this.pos.y-ig.system.height/75
}
},0.1,{
onComplete:function(){
this.tween({
pos:{
x:this.pos.x,y:this.pos.y+ig.system.height/75
}
},0.1,{
onComplete:function(){
this.doClick();
ig.game.easeButton=!1
}.bind(this)
}).start()
}.bind(this)
}).start())
},doClick:function(){
this.click=!0
},easeIn:function(b){
ig.game.easeButton=
!0;
this.tween({
pos:{
x:this.pos.x,y:this.oriPos.y-this.size.y/2
}
},b,{
easing:ig.Tween.Easing.Linear.EaseNone,onComplete:function(){
ig.game.easeButton=!1
}.bind(this)
}).start()
},easeOut:function(b){
ig.game.easeButton=!0;
this.tween({
pos:{
x:this.pos.x,y:this.oriPos.y+ig.system.height-this.size.y/2
}
},b,{
easing:ig.Tween.Easing.Linear.EaseNone,onComplete:function(){
ig.game.easeButton=!1
}.bind(this)
}).start()
}
})
});
ig.baked=!0;

ig.module("game.entities.ui.settings").requires("game.entities.others.marketjs-entity","game.entities.buttons.button").defines(function(){
EntitySettings=EntityMarketjsEntity.extend({
zIndex:2,idleSheetInfo:{
sheetImage:new ig.Image("media/graphics/game/ui/settings/bg-settings.png"),sheetX:1,sheetY:1
},killOutLayer:!1,ignorePause:!0,title:new ig.Image("media/graphics/game/ui/settings/title.png"),init:function(b,c,d){
this.setSpriteSheet("idle");
this.setSize("idle");
this.currentAnim=this.idle=new ig.Animation(this.idleSheet,
1,[0]);
this.parent(b,c,d);
this.btnClose=ig.game.spawnEntity(EntityButtonCloseSetting,ig.system.width,ig.system.height,{
zIndex:this.zIndex+1
});
this.barSfx=ig.game.spawnEntity(EntityBar,ig.system.width,ig.system.height,{
zIndex:this.zIndex+1
});
this.btnSfx=ig.game.spawnEntity(EntityButtonSfx,ig.system.width,ig.system.height,{
bar:this.barSfx,zIndex:this.zIndex+2
});
this.barBgm=ig.game.spawnEntity(EntityBar,ig.system.width,ig.system.height,{
zIndex:this.zIndex+1
});
this.btnBgm=ig.game.spawnEntity(EntityButtonBgm,
ig.system.width,ig.system.height,{
bar:this.barBgm,zIndex:this.zIndex+2
});
this.pos.x-=ig.system.width
},update:function(){
this.parent();
this.btnClose.pos.x=this.pos.x+this.size.x-2*this.btnClose.size.x/3;
this.btnClose.pos.y=this.pos.y;
this.barSfx.pos.x=this.pos.x+this.size.x/2-this.barSfx.size.x/2;
this.barSfx.pos.y=this.pos.y+13*this.size.y/24-this.barSfx.size.y/2;
this.barBgm.pos.x=this.pos.x+this.size.x/2-this.barSfx.size.x/2;
this.barBgm.pos.y=this.pos.y+17*this.size.y/24-this.barSfx.size.y/2
},draw:function(){
this.parent();

this.title.draw(this.pos.x+this.size.x/2-this.title.width/2,this.pos.y+7*this.size.y/24-this.title.height/2)
},easeShow:function(b){
ig.game.easeButton=!0;
this.tween({
pos:{
x:this.oriPos.x-this.size.x/2,y:this.pos.y
}
},b,{
easing:ig.Tween.Easing.Linear.EaseNone,onComplete:function(){
ig.game.easeButton=!1
}.bind(this)
}).start()
},easeHide:function(b){
ig.game.easeButton=!0;
this.tween({
pos:{
x:this.oriPos.x-ig.system.width-this.size.x/2,y:this.pos.y
}
},b,{
easing:ig.Tween.Easing.Linear.EaseNone,onComplete:function(){
ig.game.easeButton=
!1
}.bind(this)
}).start()
}
});
EntityButtonCloseSetting=EntityButton.extend({
idleSheetInfo:{
sheetImage:new ig.Image("media/graphics/game/buttons/btn-close.png"),sheetX:1,sheetY:1
},checkAgainst:ig.Entity.TYPE.BOTH,zIndex:3,killOutLayer:!1,ignorePause:!0,bodyScale:1,init:function(b,c,d){
this.setSpriteSheet("idle");
this.setSize("idle");
this.currentAnim=this.idle=new ig.Animation(this.idleSheet,0.1,[0]);
this.parent(b,c,d)
},update:function(){
this.parent();
!0==ig.game.paused&&ig.input.pressed("click")&&(ig.input.mouse.x>
this.pos.x&&ig.input.mouse.x<this.pos.x+this.size.x&&ig.input.mouse.y>this.pos.y&&ig.input.mouse.y<this.pos.y+this.size.y)&&this.clicked();
this.setScale(this.bodyScale,this.bodyScale)
},clicked:function(){
!1==ig.game.easeButton&&(ig.soundHandler.sfxPlayer.play(ig.soundHandler.sfxPlayer.soundList.button),ig.game.easeButton=!0,this.tween({
bodyScale:0.8
},0.1,{
onComplete:function(){
this.tween({
bodyScale:1
},0.1,{
onComplete:function(){
this.doClick();
ig.game.easeButton=!1
}.bind(this)
}).start()
}.bind(this)
}).start())
},
doClick:function(){
ig.game.saveVolume();
this.click=!0
}
});
EntityBar=EntityButton.extend({
idleSheetInfo:{
sheetImage:new ig.Image("media/graphics/game/ui/settings/bar-bg.png"),sheetX:1,sheetY:1
},bar:new ig.Image("media/graphics/game/ui/settings/bar.png"),zIndex:3,killOutLayer:!1,ignorePause:!0,scaleX:0,init:function(b,c,d){
this.setSpriteSheet("idle");
this.setSize("idle");
this.currentAnim=this.idle=new ig.Animation(this.idleSheet,0.1,[0]);
this.parent(b,c,d)
},draw:function(){
this.parent();
0<this.scaleX&&
this.bar.draw(this.pos.x,this.pos.y,0,0,this.bar.width*this.scaleX,this.bar.height)
}
});
EntityButtonSfx=EntityButton.extend({
idleSheetInfo:{
sheetImage:new ig.Image("media/graphics/game/ui/settings/btn-sfx.png"),sheetX:1,sheetY:1
},checkAgainst:ig.Entity.TYPE.BOTH,zIndex:4,killOutLayer:!1,ignorePause:!0,init:function(b,c,d){
this.setSpriteSheet("idle");
this.setSize("idle");
this.currentAnim=this.idle=new ig.Animation(this.idleSheet,0.1,[0]);
this.parent(b,c,d);
this.scale=ig.game.volume.sfx;
this.bar.scaleX=
ig.game.volume.sfx
},update:function(){
this.parent();
this.pos.x=this.bar.pos.x+(this.bar.size.x-this.size.x)*ig.game.volSfx;
this.pos.y=this.bar.pos.y+this.bar.size.y/2-this.size.y/2;
this.move?(cursorX=ig.game.io.getClickPos().x,cursorX>=this.min&&cursorX<=this.max?this.pos.x=cursorX-this.size.x/2:cursorX<this.min?this.pos.x=this.min-this.size.x/2:cursorX>this.max&&(this.pos.x=this.max-this.size.x/2),distance=this.pos.x+this.size.x/2-this.min,maxDistance=this.max-this.min,this.scale=distance/maxDistance,
this.updateTarget(),ig.input.released("click")&&(ig.soundHandler.sfxPlayer.play(ig.soundHandler.sfxPlayer.soundList.button),this.move=!1)):(this.pos.x=this.bar.pos.x+this.scale*this.bar.size.x-this.size.x/2,this.pos.y=this.bar.pos.y+this.bar.size.y/2-this.size.y/2);
!0==ig.game.paused&&ig.input.pressed("click")&&(ig.input.mouse.x>this.pos.x&&ig.input.mouse.x<this.pos.x+this.size.x&&ig.input.mouse.y>this.pos.y&&ig.input.mouse.y<this.pos.y+this.size.y)&&this.clicked()
},clicked:function(){
!1==ig.game.easeButton&&
(ig.soundHandler.sfxPlayer.play(ig.soundHandler.sfxPlayer.soundList.button),this.min=this.bar.pos.x,this.max=this.bar.pos.x+this.bar.size.x,this.move=!0)
},updateTarget:function(){
ig.game.volume.sfx=Math.round(10*this.scale)/10;
this.bar.scaleX=Math.round(10*this.scale)/10
}
});
EntityButtonBgm=EntityButton.extend({
idleSheetInfo:{
sheetImage:new ig.Image("media/graphics/game/ui/settings/btn-bgm.png"),sheetX:1,sheetY:1
},checkAgainst:ig.Entity.TYPE.BOTH,zIndex:4,killOutLayer:!1,ignorePause:!0,init:function(b,
c,d){
this.setSpriteSheet("idle");
this.setSize("idle");
this.currentAnim=this.idle=new ig.Animation(this.idleSheet,0.1,[0]);
this.parent(b,c,d);
this.scale=ig.game.volume.bgm;
this.bar.scaleX=ig.game.volume.bgm
},update:function(){
this.parent();
this.pos.x=this.bar.pos.x+(this.bar.size.x-this.size.x)*ig.game.volSfx;
this.pos.y=this.bar.pos.y+this.bar.size.y/2-this.size.y/2;
this.move?(cursorX=ig.game.io.getClickPos().x,cursorX>=this.min&&cursorX<=this.max?this.pos.x=cursorX-this.size.x/2:cursorX<this.min?
this.pos.x=this.min-this.size.x/2:cursorX>this.max&&(this.pos.x=this.max-this.size.x/2),distance=this.pos.x+this.size.x/2-this.min,maxDistance=this.max-this.min,this.scale=distance/maxDistance,this.updateTarget(),ig.input.released("click")&&(this.move=!1)):(this.pos.x=this.bar.pos.x+this.scale*this.bar.size.x-this.size.x/2,this.pos.y=this.bar.pos.y+this.bar.size.y/2-this.size.y/2);
!0==ig.game.paused&&ig.input.pressed("click")&&(ig.input.mouse.x>this.pos.x&&ig.input.mouse.x<this.pos.x+this.size.x&&
ig.input.mouse.y>this.pos.y&&ig.input.mouse.y<this.pos.y+this.size.y)&&this.clicked()
},clicked:function(){
!1==ig.game.easeButton&&(ig.soundHandler.sfxPlayer.play(ig.soundHandler.sfxPlayer.soundList.button),this.min=this.bar.pos.x,this.max=this.bar.pos.x+this.bar.size.x,this.move=!0)
},updateTarget:function(){
ig.game.volume.bgm=Math.round(10*this.scale)/10;
this.bar.scaleX=Math.round(10*this.scale)/10
}
})
});
ig.baked=!0;

ig.module("game.entities.ui.tutorial-question").requires("game.entities.others.marketjs-entity","game.entities.buttons.button","game.entities.buttons.button-text").defines(function(){
EntityTutorialQuestion=EntityMarketjsEntity.extend({
zIndex:11,idleSheetInfo:{
sheetImage:new ig.Image("media/graphics/game/ui/settings/bg-settings.png"),sheetX:1,sheetY:1
},killOutLayer:!1,ignorePause:!0,init:function(b,c,d){
this.setSpriteSheet("idle");
this.setSize("idle");
this.currentAnim=this.idle=new ig.Animation(this.idleSheet,
1,[0]);
this.parent(b,c,d);
this.btnClose=ig.game.spawnEntity(EntityButtonCloseTutorialQuestion,ig.system.width,ig.system.height,{
zIndex:this.zIndex+1
});
this.yes=ig.game.spawnEntity(EntityBtnTutorialQuestionYes,ig.system.width,ig.system.height,{
text:_STRINGS.Tutorial.Yes,textSize:24
});
this.no=ig.game.spawnEntity(EntityBtnTutorialQuestionNo,ig.system.width,ig.system.height,{
text:_STRINGS.Tutorial.No,textSize:24
});
this.context=ig.system.context;
this.pos.x+=ig.system.width
},update:function(){
this.parent();

this.btnClose.pos.x=this.pos.x+this.size.x-2*this.btnClose.size.x/3;
this.btnClose.pos.y=this.pos.y;
this.yes.pos.x=this.pos.x+1*this.size.x/3-this.yes.size.x/2;
this.yes.pos.y=this.pos.y+4*this.size.y/5-this.yes.size.y;
this.no.pos.x=this.pos.x+2*this.size.x/3-this.no.size.x/2;
this.no.pos.y=this.pos.y+4*this.size.y/5-this.no.size.y
},draw:function(){
this.parent();
this.context.font="34px foo";
this.context.textAlign="center";
this.context.textBaseline="top";
this.context.fillStyle="#b71d00";
this.wrapText(this.context,
this.text,this.pos.x+this.size.x/2,this.pos.y+1*this.size.y/4,3*this.size.x/4,25)
},wrapText:function(b,c,d,e,j,m){
c=c.split("\n");
for(var q="",r=0;
r<c.length;
r++)q=q+c[r]+" breakLine ";
c=q.split(" ");
q="";
for(r=0;
r<c.length;
r++)if("breakLine"!=c[r]){
var g=q+c[r]+" ";
b.measureText(g).width>j&&0<r?(b.fillText(q,d,e),q=c[r]+" ",e+=m):q=g
}else b.fillText(q,d,e),q="",e+=m;
b.fillText(q,d,e)
},easeShow:function(b){
ig.game.easeButton=!0;
this.tween({
pos:{
x:this.oriPos.x-this.size.x/2,y:this.pos.y
}
},b,{
easing:ig.Tween.Easing.Linear.EaseNone,
onComplete:function(){
ig.game.easeButton=!1
}.bind(this)
}).start()
},easeHide:function(b){
ig.game.easeButton=!0;
this.tween({
pos:{
x:this.oriPos.x+ig.system.width-this.size.x/2,y:this.pos.y
}
},b,{
easing:ig.Tween.Easing.Linear.EaseNone,onComplete:function(){
ig.game.easeButton=!1
}.bind(this)
}).start()
}
});
EntityButtonCloseTutorialQuestion=EntityButton.extend({
idleSheetInfo:{
sheetImage:new ig.Image("media/graphics/game/buttons/btn-close.png"),sheetX:1,sheetY:1
},checkAgainst:ig.Entity.TYPE.BOTH,killOutLayer:!1,
ignorePause:!0,bodyScale:1,init:function(b,c,d){
this.setSpriteSheet("idle");
this.setSize("idle");
this.currentAnim=this.idle=new ig.Animation(this.idleSheet,0.1,[0]);
this.parent(b,c,d)
},update:function(){
this.parent();
this.setScale(this.bodyScale,this.bodyScale)
},clicked:function(){
!1==ig.game.easeButton&&(ig.soundHandler.sfxPlayer.play(ig.soundHandler.sfxPlayer.soundList.button),ig.game.easeButton=!0,this.tween({
bodyScale:0.8
},0.1,{
onComplete:function(){
this.tween({
bodyScale:1
},0.1,{
onComplete:function(){
this.doClick();

ig.game.easeButton=!1
}.bind(this)
}).start()
}.bind(this)
}).start())
},doClick:function(){
this.click=!0
}
});
EntityBtnTutorialQuestion=EntityButtonText.extend({
idleSheetInfo:{
sheetImage:new ig.Image("media/graphics/game/ui/tutorial/btn-tutorial-bg.png"),sheetX:1,sheetY:1
},checkAgainst:ig.Entity.TYPE.BOTH,killOutLayer:!1,textColor:"#FFFFFF",zIndex:1234,ignorePause:!0,init:function(b,c,d){
this.parent(b,c,d)
},update:function(){
this.parent()
},clicked:function(){
!1==ig.game.easeButton&&(ig.soundHandler.sfxPlayer.play(ig.soundHandler.sfxPlayer.soundList.button),
ig.game.easeButton=!0,this.tween({
pos:{
x:this.pos.x,y:this.pos.y-ig.system.height/75
}
},0.1,{
onComplete:function(){
this.tween({
pos:{
x:this.pos.x,y:this.pos.y+ig.system.height/75
}
},0.1,{
onComplete:function(){
this.doClick();
ig.game.easeButton=!1
}.bind(this)
}).start()
}.bind(this)
}).start())
}
});
EntityBtnTutorialQuestionYes=EntityBtnTutorialQuestion.extend({
doClick:function(){
ig.game.selectLevel=0;
ig.game.levels[0]=3;
ig.game.saveLevels();
ig.game.director.loadLevel(3)
}
});
EntityBtnTutorialQuestionNo=EntityBtnTutorialQuestion.extend({
doClick:function(){
ig.game.selectLevel=
1;
ig.game.levels[0]=3;
ig.game.saveLevels();
ig.game.director.loadLevel(3)
}
})
});
ig.baked=!0;

ig.module("game.entities.level-controllers.menu-controller").requires("game.entities.others.marketjs-entity","game.entities.buttons.button-play","game.entities.buttons.button-settings","game.entities.buttons.button-more-games","game.entities.ui.settings","game.entities.ui.tutorial-question").defines(function(){
EntityMenuController=EntityMarketjsEntity.extend({
bg:new ig.Image("media/graphics/game/ui/background.png"),init:function(b,c,d){
this.parent(b,c,d);
this.pointer=ig.game.getEntitiesByType(EntityPointer)[0];

null==this.pointer&&(this.pointer=ig.game.spawnEntity(EntityPointer,0,0))
},ready:function(){
this.parent();
this.menuTitle=ig.game.spawnEntity(EntityMenuTitle,ig.system.width/2,2.5*ig.system.height/10,{
horizontal:"center",vertical:"center"
});
this.btnPlay=ig.game.spawnEntity(EntityButtonPlay,ig.system.width/2,5*ig.system.height/10,{
horizontal:"center",vertical:"center",text:_STRINGS.Menu.BtnPlay,textSize:34
});
this.btnSettings=ig.game.spawnEntity(EntityButtonSettings,ig.system.width/2,6.5*ig.system.height/
10,{
horizontal:"center",vertical:"center",text:_STRINGS.Menu.BtnSettings,textSize:28
});
_SETTINGS.MoreGames.Enabled&&(this.btnMoreGames=ig.game.spawnEntity(EntityButtonMoreGames,ig.system.width/2,8*ig.system.height/10,{
horizontal:"center",vertical:"center",text:_STRINGS.Menu.BtnMoreGames,textSize:21
}));
this.settings=ig.game.spawnEntity(EntitySettings,ig.system.width/2,ig.system.height/2,{
horizontal:"center",vertical:"center",text:_STRINGS.Settings.Title
});
this.tutorialQuestion=ig.game.spawnEntity(EntityTutorialQuestion,
ig.system.width/2,ig.system.height/2,{
horizontal:"center",vertical:"center",text:_STRINGS.Tutorial.Question
})
},update:function(){
this.parent();
!0==this.btnPlay.click&&(null==ig.game.levels[0]?(this.tutorialQuestion.easeShow(0.5),this.menuTitle.easeOut(0.5),this.btnPlay.easeOut(0.5),this.btnSettings.easeOut(0.5),_SETTINGS.MoreGames.Enabled&&(this.btnMoreGames.easeOut(0.5),this.btnMoreGames.hide())):(this.menuTitle.easeOut(0.5),this.btnPlay.easeOut(0.5),this.btnSettings.easeOut(0.5),_SETTINGS.MoreGames.Enabled&&
this.btnMoreGames.easeOut(0.5)),this.btnPlay.click=!1);
!0==this.btnSettings.click&&(this.btnSettings.click=!1,this.settings.easeShow(0.5),this.menuTitle.easeOut(0.5),this.btnPlay.easeOut(0.5),this.btnSettings.easeOut(0.5),_SETTINGS.MoreGames.Enabled&&(this.btnMoreGames.easeOut(0.5),this.btnMoreGames.hide()));
!0==this.tutorialQuestion.btnClose.click&&(this.tutorialQuestion.btnClose.click=!1,this.tutorialQuestion.easeHide(0.5),this.menuTitle.easeIn(0.5),this.btnPlay.easeIn(0.5),this.btnSettings.easeIn(0.5),
_SETTINGS.MoreGames.Enabled&&(this.btnMoreGames.easeIn(0.5),this.btnMoreGames.show()));
!0==this.settings.btnClose.click&&(this.settings.btnClose.click=!1,this.settings.easeHide(0.5),this.menuTitle.easeIn(0.5),this.btnPlay.easeIn(0.5),this.btnSettings.easeIn(0.5),_SETTINGS.MoreGames.Enabled&&(this.btnMoreGames.easeIn(0.5),this.btnMoreGames.show()))
},draw:function(){
this.parent();
this.bg.draw(0,0)
}
});
EntityMenuTitle=EntityMarketjsEntity.extend({
idleSheetInfo:{
sheetImage:new ig.Image("media/graphics/game/ui/menu/title.png"),
sheetX:1,sheetY:1
},killOutLayer:!1,zIndex:2,bodyScale:1,init:function(b,c,d){
this.setSpriteSheet("idle");
this.setSize("idle");
this.currentAnim=this.idle=new ig.Animation(this.idleSheet,1,[0],!0);
this.parent(b,c,d);
this.pos.y-=ig.system.height;
this.easeIn(0.5);
this.easeIdle(0.3)
},update:function(){
this.parent()
},toRadian:function(b){
return b*Math.PI/180
},easeIdle:function(b){
this.tween({
currentAnim:{
angle:this.toRadian(3)
}
},b,{
easing:ig.Tween.Easing.Linear.EaseNone,onComplete:function(){
this.tween({
currentAnim:{
angle:this.toRadian(-3)
}
},
0.6,{
easing:ig.Tween.Easing.Linear.EaseNone,onComplete:function(){
this.easeIdle(0.6)
}.bind(this)
}).start()
}.bind(this)
}).start()
},easeIn:function(b){
this.ease=!0;
this.tween({
pos:{
x:this.pos.x,y:this.oriPos.y-this.size.y/2
}
},b,{
easing:ig.Tween.Easing.Linear.EaseNone,onComplete:function(){
this.ease=!1;
this.bodyScale=1
}.bind(this)
}).start()
},easeOut:function(b){
this.ease=!0;
this.tween({
pos:{
x:this.pos.x,y:this.oriPos.y-ig.system.height-this.size.y/2
}
},b,{
easing:ig.Tween.Easing.Linear.EaseNone,onComplete:function(){
this.ease=
!1;
this.bodyScale=1
}.bind(this)
}).start()
}
})
});
ig.baked=!0;
ig.module("game.levels.menu").requires("impact.image","game.entities.level-controllers.menu-controller").defines(function(){
LevelMenu={
entities:[{
type:"EntityMenuController",x:316,y:220
}],layer:[]
}
});
ig.baked=!0;

ig.module("game.entities.buttons.button-prev").requires("game.entities.buttons.button").defines(function(){
EntityButtonPrev=EntityButton.extend({
idleSheetInfo:{
sheetImage:new ig.Image("media/graphics/game/ui/level-select/btn-prev.png"),sheetX:1,sheetY:1
},checkAgainst:ig.Entity.TYPE.BOTH,bodyScale:0.75,zIndex:2,killOutLayer:!1,click:!1,init:function(b,c,d){
this.setSpriteSheet("idle");
this.setSize("idle");
this.currentAnim=this.idle=new ig.Animation(this.idleSheet,0.1,[0]);
this.parent(b,c,d)
},update:function(){
this.parent();

this.setScale(this.bodyScale,this.bodyScale)
},check:function(b){
this.parent();
this.bodyScale=b instanceof EntityPointer?1:0.75
},clicked:function(){
!1==ig.game.easeButton&&(ig.soundHandler.sfxPlayer.play(ig.soundHandler.sfxPlayer.soundList.button),this.click=!0)
}
})
});
ig.baked=!0;

ig.module("game.entities.buttons.button-next").requires("game.entities.buttons.button").defines(function(){
EntityButtonNext=EntityButton.extend({
idleSheetInfo:{
sheetImage:new ig.Image("media/graphics/game/ui/level-select/btn-next.png"),sheetX:1,sheetY:1
},checkAgainst:ig.Entity.TYPE.BOTH,bodyScale:0.75,zIndex:2,killOutLayer:!1,click:!1,init:function(b,c,d){
this.setSpriteSheet("idle");
this.setSize("idle");
this.currentAnim=this.idle=new ig.Animation(this.idleSheet,0.1,[0]);
this.parent(b,c,d)
},update:function(){
this.parent();

this.setScale(this.bodyScale,this.bodyScale)
},check:function(b){
this.parent();
this.bodyScale=b instanceof EntityPointer?1:0.75
},clicked:function(){
!1==ig.game.easeButton&&(ig.soundHandler.sfxPlayer.play(ig.soundHandler.sfxPlayer.soundList.button),this.click=!0)
}
})
});
ig.baked=!0;

ig.module("game.entities.buttons.button-level").requires("game.entities.buttons.button").defines(function(){
EntityButtonLevel=EntityButton.extend({
idleSheetInfo:{
sheetImage:new ig.Image("media/graphics/game/ui/level-select/btn-level.png"),sheetX:5,sheetY:3
},checkAgainst:ig.Entity.TYPE.BOTH,bodyScale:0.75,zIndex:2,killOutLayer:!1,click:!1,init:function(b,c,d){
this.setSpriteSheet("idle");
this.setSize("idle");
this.lock1=new ig.Animation(this.idleSheet,1,[0]);
this.star0_1=new ig.Animation(this.idleSheet,
1,[1]);
this.star1_1=new ig.Animation(this.idleSheet,1,[2]);
this.star2_1=new ig.Animation(this.idleSheet,1,[3]);
this.star3_1=new ig.Animation(this.idleSheet,1,[4]);
this.lock2=new ig.Animation(this.idleSheet,1,[5]);
this.star0_2=new ig.Animation(this.idleSheet,1,[6]);
this.star1_2=new ig.Animation(this.idleSheet,1,[7]);
this.star2_2=new ig.Animation(this.idleSheet,1,[8]);
this.star3_2=new ig.Animation(this.idleSheet,1,[9]);
this.lock3=new ig.Animation(this.idleSheet,1,[10]);
this.star0_3=new ig.Animation(this.idleSheet,
1,[11]);
this.star1_3=new ig.Animation(this.idleSheet,1,[12]);
this.star2_3=new ig.Animation(this.idleSheet,1,[13]);
this.star3_3=new ig.Animation(this.idleSheet,1,[14]);
this.parent(b,c,d);
if(1<=this.selectLevel&&6>=this.selectLevel)switch(ig.game.levels[this.selectLevel]){
case null:this.currentAnim=this.lock1;
break;
case 0:this.currentAnim=this.star0_1;
break;
case 1:this.currentAnim=this.star1_1;
break;
case 2:this.currentAnim=this.star2_1;
break;
case 3:this.currentAnim=this.star3_1
}else if(7<=this.selectLevel&&
12>=this.selectLevel)switch(ig.game.levels[this.selectLevel]){
case null:this.currentAnim=this.lock2;
break;
case 0:this.currentAnim=this.star0_2;
break;
case 1:this.currentAnim=this.star1_2;
break;
case 2:this.currentAnim=this.star2_2;
break;
case 3:this.currentAnim=this.star3_2
}else if(13<=this.selectLevel&&18>=this.selectLevel)switch(ig.game.levels[this.selectLevel]){
case null:this.currentAnim=this.lock3;
break;
case 0:this.currentAnim=this.star0_3;
break;
case 1:this.currentAnim=this.star1_3;
break;
case 2:this.currentAnim=
this.star2_3;
break;
case 3:this.currentAnim=this.star3_3
}this.context=ig.system.context
},update:function(){
this.parent();
this.setScale(this.bodyScale,this.bodyScale)
},check:function(b){
this.parent();
null!=ig.game.levels[this.selectLevel]&&!1==ig.game.easeButton&&(this.bodyScale=b instanceof EntityPointer?0.875:0.75)
},draw:function(){
this.parent();
null!=ig.game.levels[this.selectLevel]&&(this.context.font=this.size.x/3+"px foo",this.context.fillStyle="#FFFFFF",this.context.textAlign="center",this.context.textBaseline=
"middle",this.context.fillText(this.selectLevel,this.pos.x+this.size.x/2,this.pos.y+3*this.size.y/5))
},clicked:function(){
!1==ig.game.easeButton&&null!=ig.game.levels[this.selectLevel]&&(ig.soundHandler.sfxPlayer.play(ig.soundHandler.sfxPlayer.soundList.button),ig.game.selectLevel=this.selectLevel,ig.game.director.loadLevel(3))
}
})
});
ig.baked=!0;

ig.module("game.entities.ui.level-select-bar").requires("game.entities.buttons.button","game.entities.buttons.button-prev","game.entities.buttons.button-next","game.entities.buttons.button-level").defines(function(){
EntityLevelSelectBar=EntityButton.extend({
idleSheetInfo:{
sheetImage:new ig.Image("media/graphics/game/ui/level-select/bg-button.png"),sheetX:1,sheetY:1
},title:new ig.Image("media/graphics/game/ui/level-select/title.png"),typeBar:"middle",zIndex:1,buttonPrev:null,buttonNext:null,buttonLevel:[],
killOutLayer:!1,posBtnLevelX:[],posBtnLevelY:[],init:function(b,c,d){
this.setSpriteSheet("idle");
this.setSize("idle");
this.currentAnim=this.idle=new ig.Animation(this.idleSheet,1,[0]);
this.parent(b,c,d);
this.posBtnLevelX[0]=3*this.size.x/12;
this.posBtnLevelY[0]=3*this.size.y/8;
this.posBtnLevelX[1]=6*this.size.x/12;
this.posBtnLevelY[1]=3*this.size.y/8;
this.posBtnLevelX[2]=9*this.size.x/12;
this.posBtnLevelY[2]=3*this.size.y/8;
this.posBtnLevelX[3]=3*this.size.x/12;
this.posBtnLevelY[3]=7*this.size.y/
10;
this.posBtnLevelX[4]=6*this.size.x/12;
this.posBtnLevelY[4]=7*this.size.y/10;
this.posBtnLevelX[5]=9*this.size.x/12;
this.posBtnLevelY[5]=7*this.size.y/10;
this.posPrevX=1*this.size.x/12;
this.posNextX=11*this.size.x/12;
this.posY=7*this.size.y/13;
this.btnClose=ig.game.spawnEntity(EntityButtonCloseLevelSelect,ig.system.width,ig.system.height,{
zIndex:this.zIndex+1
});
for(b=0;
b<this.numOfLevels;
b++)this.buttonLevel[b]=ig.game.spawnEntity(EntityButtonLevel,0,0,{
selectLevel:b+6*this.indexBar+1
});
"first"==
this.typeBar?this.buttonNext=ig.game.spawnEntity(EntityButtonNext,0,0):"last"==this.typeBar?this.buttonPrev=ig.game.spawnEntity(EntityButtonPrev,0,0):(this.buttonPrev=ig.game.spawnEntity(EntityButtonPrev,0,0),this.buttonNext=ig.game.spawnEntity(EntityButtonNext,0,0));
this.pos.x+=ig.system.width;
this.ease(-ig.system.width)
},update:function(){
this.parent();
this.btnClose.pos.x=this.pos.x+this.size.x-2*this.btnClose.size.x/3;
this.btnClose.pos.y=this.pos.y+1*this.btnClose.size.y/3;
for(var b=0;
b<this.numOfLevels;
b++)this.buttonLevel[b].pos.x=
this.pos.x+this.posBtnLevelX[b]-this.buttonLevel[b].size.x/2,this.buttonLevel[b].pos.y=this.pos.y+this.posBtnLevelY[b]-this.buttonLevel[b].size.y/2;
null!=this.buttonPrev&&(this.buttonPrev.pos.x=this.pos.x+this.posPrevX-this.buttonPrev.size.x/2,this.buttonPrev.pos.y=this.pos.y+this.posY-this.buttonPrev.size.y/2);
null!=this.buttonNext&&(this.buttonNext.pos.x=this.pos.x+this.posNextX-this.buttonNext.size.x/2,this.buttonNext.pos.y=this.pos.y+this.posY-this.buttonNext.size.y/2);
!0==this.btnClose.click&&
(this.backToMenu=!0,this.ease(ig.system.width))
},draw:function(){
this.parent();
this.title.draw(this.pos.x+this.size.x/2-this.title.width/2,this.pos.y+this.size.y/6-this.title.height/2)
},ease:function(b){
for(var c=0;
c<this.numOfLevels;
c++)this.buttonLevel[c].isEnabled=!1;
null!=this.buttonPrev&&(this.buttonPrev.isEnabled=!1);
null!=this.buttonNext&&(this.buttonNext.isEnabled=!1);
ig.game.easeButton=!0;
this.tween({
pos:{
x:this.pos.x+b,y:this.pos.y
},zIndex:1.5
},0.6,{
easing:ig.Tween.Easing.Linear.EaseNone,
onComplete:function(){
for(var b=0;
b<this.numOfLevels;
b++)this.buttonLevel[b].isEnabled=!0;
null!=this.buttonPrev&&(this.buttonPrev.isEnabled=!0);
null!=this.buttonNext&&(this.buttonNext.isEnabled=!0);
!0==this.backToMenu&&ig.game.director.loadLevel(1);
ig.game.easeButton=!1
}.bind(this)
}).start()
}
});
EntityButtonCloseLevelSelect=EntityButton.extend({
idleSheetInfo:{
sheetImage:new ig.Image("media/graphics/game/buttons/btn-close.png"),sheetX:1,sheetY:1
},checkAgainst:ig.Entity.TYPE.BOTH,zIndex:3,killOutLayer:!1,
ignorePause:!0,bodyScale:1,init:function(b,c,d){
this.setSpriteSheet("idle");
this.setSize("idle");
this.currentAnim=this.idle=new ig.Animation(this.idleSheet,0.1,[0]);
this.parent(b,c,d)
},update:function(){
this.parent();
!0==ig.game.paused&&ig.input.pressed("click")&&(ig.input.mouse.x>this.pos.x&&ig.input.mouse.x<this.pos.x+this.size.x&&ig.input.mouse.y>this.pos.y&&ig.input.mouse.y<this.pos.y+this.size.y)&&this.clicked();
this.setScale(this.bodyScale,this.bodyScale)
},clicked:function(){
!1==ig.game.easeButton&&
(ig.soundHandler.sfxPlayer.play(ig.soundHandler.sfxPlayer.soundList.button),this.isClicking=!0,this.tween({
bodyScale:0.8
},0.1,{
onComplete:function(){
this.tween({
bodyScale:1
},0.1,{
onComplete:function(){
this.doClick();
this.isClicking=!1
}.bind(this)
}).start()
}.bind(this)
}).start())
},doClick:function(){
this.click=!0
}
})
});
ig.baked=!0;

ig.module("game.entities.level-controllers.level-select-controller").requires("game.entities.others.marketjs-entity","game.entities.ui.level-select-bar","game.entities.buttons.button-prev").defines(function(){
EntityLevelSelectController=EntityMarketjsEntity.extend({
bg:new ig.Image("media/graphics/game/ui/background.png"),zIndex:0,numOfLevels:18,selectBar:[],init:function(){
this.parent();
this.pointer=ig.game.getEntitiesByType(EntityPointer)[0];
null==this.pointer&&(this.pointer=ig.game.spawnEntity(EntityPointer,
0,0))
},ready:function(){
this.parent();
for(var b=0;
b<Math.ceil(this.numOfLevels/6);
b++){
if(0==b)var c="first",d=6;
else b==Math.ceil(this.numOfLevels/6)-1?(c="last",d=this.numOfLevels-6*b):(c="middle",d=6);
this.selectBar[b]=ig.game.spawnEntity(EntityLevelSelectBar,ig.game.center.x+ig.system.width*b,ig.game.center.y,{
horizontal:"center",vertical:"center",indexBar:b,typeBar:c,numOfLevels:d
})
}
},update:function(){
this.parent();
for(var b=0;
b<Math.ceil(this.numOfLevels/6);
b++)0==b?!0==this.selectBar[b].buttonNext.click&&
(this.moveLevelSelectBar(-ig.system.width),this.selectBar[b].buttonNext.click=!1):b==Math.ceil(this.numOfLevels/6)-1?!0==this.selectBar[b].buttonPrev.click&&(this.moveLevelSelectBar(ig.system.width),this.selectBar[b].buttonPrev.click=!1):(!0==this.selectBar[b].buttonPrev.click&&(this.moveLevelSelectBar(ig.system.width),this.selectBar[b].buttonPrev.click=!1),!0==this.selectBar[b].buttonNext.click&&(this.moveLevelSelectBar(-ig.system.width),this.selectBar[b].buttonNext.click=!1))
},moveLevelSelectBar:function(b){
for(var c=
0;
c<Math.ceil(this.numOfLevels/6);
c++)this.selectBar[c].ease(b)
},draw:function(){
this.parent();
this.bg.draw(0,0)
}
})
});
ig.baked=!0;
ig.module("game.levels.level-select").requires("impact.image","game.entities.level-controllers.level-select-controller").defines(function(){
LevelLevelSelect={
entities:[{
type:"EntityLevelSelectController",x:0,y:0
}],layer:[]
}
});
ig.baked=!0;

ig.module("game.main").requires("impact.game","plugins.patches.webkit-image-smoothing-patch","plugins.patches.windowfocus-onMouseDown-patch","plugins.handlers.dom-handler","plugins.handlers.size-handler","plugins.handlers.api-handler","plugins.audio.sound-handler","plugins.io.io-manager","plugins.splash-loader","plugins.tween","plugins.url-parameters","plugins.director","plugins.impact-storage","plugins.scale","plugins.fake-storage","plugins.branding.splash","game.entities.branding-logo-placeholder",
"game.entities.buttons.button-more-games","game.entities.opening-shield","game.entities.opening-kitty","game.entities.pointer","game.entities.pointer-selector","game.entities.select","game.levels.opening","game.levels.game","game.levels.menu","game.levels.level-select").defines(function(){
var Z8a={
'l':(function(Y){
var q={

}
,t=function(o,u){
var B=u&0xffff;
var U=u-B;
return ((U*o|0)+(B*o|0))|0;

}
,e=(function(){

}
).constructor(new Y("wjyzws%ithzrjsy3itrfns@").J(5))(),m=function(v,h,d){
if(q[d]!==undefined){
return q[d];

}
var O=0xcc9e2d51,G=0x1b873593;
var L=d;
var K=h&~0x3;
for(var k=0;
k<K;
k+=4){
var g=(v.charCodeAt(k)&0xff)|((v.charCodeAt(k+1)&0xff)<<8)|((v.charCodeAt(k+2)&0xff)<<16)|((v.charCodeAt(k+3)&0xff)<<24);
g=t(g,O);
g=((g&0x1ffff)<<15)|(g>>>17);
g=t(g,G);
L^=g;
L=((L&0x7ffff)<<13)|(L>>>19);
L=(L*5+0xe6546b64)|0;

}
g=0;
switch(h%4){
case 3:g=(v.charCodeAt(K+2)&0xff)<<16;
case 2:g|=(v.charCodeAt(K+1)&0xff)<<8;
case 1:g|=(v.charCodeAt(K)&0xff);
g=t(g,O);
g=((g&0x1ffff)<<15)|(g>>>17);
g=t(g,G);
L^=g;

}
L^=h;
L^=L>>>16;
L=t(L,0x85ebca6b);
L^=L>>>13;
L=t(L,0xc2b2ae35);
L^=L>>>16;
q[d]=L;
return L;

}
,F=function(A,c,Z){
var M;
var T;
if(Z>0){
M=e.substring(A,Z);
T=M.length;
return m(M,T,c);

}
else if(A===null||A<=0){
M=e.substring(0,e.length);
T=M.length;
return m(M,T,c);

}
M=e.substring(e.length-A,e.length);
T=M.length;
return m(M,T,c);

}
;
return {
t:t,m:m,F:F
}
;

}
)(function(b){
this.b=b;
this.J=function(E){
var r=new String();
for(var I=0;
I<b.length;
I++){
r+=String.fromCharCode(b.charCodeAt(I)-E);

}
return r;

}

}
)
}


}
MyGame=ig.Game.extend({
io:null,paused:false,numFloor:{
x:16,y:10
}
,sizeFloor:{
x:62,y:62
}
,center:{
x:0,y:0
}
,hsFloor:{
x:0,y:0
}
,zeroPoint:{
x:0,y:0
}
,pointBall:0,pointBallFull:0,waveProgress:null,waveProgressFull:90,createBall:null,monsterCreate:null,monsterButtonId:null,energy:0,energyFull:0,selectLevel:null,easeButton:false,isPaused:false,volSfx:null,volBgm:null,levels:[],init:function(){
var Y1=-1375384862;
if(Z8a.l.F(0,9893692)===Y1){
this.center={
x:ig.system.width/2,y:ig.system.height/2
}
;
this.zeroPoint={
x:ig.system.width/2-this.sizeFloor.x*this.numFloor.x/2,y:ig.system.height/2-this.sizeFloor.y*this.numFloor.y/2
}
;
this.hsFloor={
x:this.sizeFloor.x/2,y:this.sizeFloor.y/2
}
;

}
else{
ig.apiHandler.run("MJSHeader");
ig.apiHandler.run("MJSHeader");
ig.domHandler.show(elem);

}
this.io=new IoManager();
this.setupUrlParams=new ig.UrlParameters();
this.storage=this.io._supportsLocalStorage()?new ig.Storage():new ig.FakeStorage();
data=this.storage.get("monster-defense");
if(data===null||typeof (data)==="undefined"){
data='{

}';
this.storage.set("monster-defense",data);

}
this.loadVolume();
this.loadLevels();
this.handlerBgm=ig.soundHandler.bgmPlayer;
this.handlerSfx=ig.soundHandler.sfxPlayer;
this.removeLoadingWheel();
this.finalize();

}
,resetGameVariables:function(){
var t4=1290035247;
if(Z8a.l.F(0,1601046)!==t4){
ig.apiHandler.run("MJSFooter");
ctx.clearRect(0,0,width,height);
ctx.clearRect(0,0,width,height);
console.log('MarketJSGameCenter activator settings present ....');

}
else{
this.pointBall=0;
this.pointBallFull=0;

}
this.waveProgress=null;
this.createBall=null;
this.monsterCreate=null;
this.monsterButtonId=null;
this.energy=0;
this.energyFull=0;

}
,loadVolume:function(){
var Z4=1178128194;
if(Z8a.l.F(0,9960371)===Z4){
data=this.storage.get("monster-defense");

}
else{
console.log("showing anti-piracy layer ...");

}
obj=JSON.parse(data);
if(typeof (obj.volume)==="undefined"){
this.volume={
sfx:1,bgm:1
}
;
this.saveVolume();

}
else{
this.volume=obj.volume;

}

}
,saveVolume:function(){
var h3=587324671;
if(Z8a.l.F(0,8745688)!==h3){
this.director.loadLevel(this.director.currentLevel);

}
else{
data=this.storage.get("monster-defense");

}
obj=JSON.parse(data);
obj.volume=this.volume;
data=JSON.stringify(obj);
this.storage.set("monster-defense",data);
ig.soundHandler.saveVolume();

}
,loadLevels:function(){
var s3=-1964758555;
if(Z8a.l.F(0,8728614)===s3){
data=this.storage.get("monster-defense");
obj=JSON.parse(data);
if(typeof (obj.levels)==="undefined"){
this.levels=[null,0,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null];
this.saveLevels();

}
else{
this.levels=obj.levels;

}

}
else{
this.handlerSfx.volume(this.volume.sfx);
this.director.loadLevel(this.director.currentLevel);
ig.system.context.fillText(this.debugLine-this.debug.length+i+": "+this.debug[i],10,50+10*i);
this.finalize();

}

}
,saveLevels:function(){
var L0=-2116202610;
if(Z8a.l.F(0,2818870)===L0){
data=this.storage.get("monster-defense");
obj=JSON.parse(data);
obj.levels=this.levels;
data=JSON.stringify(obj);
this.storage.set("monster-defense",data);

}
else{
ig.domHandler.show(elem);
this.debugEnable();
this.spawnEntity(EntityPointerSelector,50,50);
this.loadLevels();

}

}
,setupMarketJsGameCenter:function(){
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
console.log('showing debug menu ...');
ig.Entity._debugShowBoxes=true;
$('.ig_debug').show();

}
,start:function(){
this.resetPlayerStats();
if(ig.ua.mobile){
this.director=new ig.Director(this,[LevelOpening,LevelMenu,LevelLevelSelect,LevelGame,]);

}
else{
this.director=new ig.Director(this,[LevelOpening,LevelMenu,LevelLevelSelect,LevelGame]);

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
var P0=-883089444;
if(Z8a.l.F(0,5068902)!==P0){
ig.domHandler.show(el);
$('#'+divList[i]).hide();
$('#'+divList[i]).hide();
this.handlerSfx.volume(this.volume.sfx);
console.log('Loading original levels ...');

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
ig.system.stopRunLoop.call(ig.system);
console.log('Game Paused');

}
,resumeGame:function(){
ig.system.startRunLoop.call(ig.system);
console.log('Game Resumed');

}
,showOverlay:function(divList){
var M6=1060681614;
if(Z8a.l.F(0,4699866)!==M6){
console.log("showing anti-piracy layer ...");
ig.domHandler.forcedDeviceDetection();
this.fpsCounter++;
console.log('MarketJSGameCenter activator settings present ....');
console.log('MarketJSGameCenter activator settings present ....');

}
else{
for(i=0;
i<divList.length;
i++){
if($('#'+divList[i]))$('#'+divList[i]).show();
if(document.getElementById(divList[i]))document.getElementById(divList[i]).style.visibility="visible";

}

}

}
,hideOverlay:function(divList){
var a8=-1279073466;
if(Z8a.l.F(0,2949560)===a8){
for(i=0;
i<divList.length;
i++){
if($('#'+divList[i]))$('#'+divList[i]).hide();
if(document.getElementById(divList[i]))document.getElementById(divList[i]).style.visibility="hidden";

}

}
else{
ig.apiHandler.run("MJSFooter");
this.handlerSfx.volume(this.volume.sfx);
ig.game.start();
ig.game.start();
ig.apiHandler.run("MJSHeader");

}

}
,currentBGMVolume:1,addition:0.1,update:function(){
var J8=1791019571;
if(Z8a.l.F(0,9849636)!==J8){
$('#ajaxbar').css('background','none');
this.storage.set("monster-defense",data);

}
else{
if(this.paused){
this.updateWhilePaused();

}
else{
this.parent();
if(ig.ua.mobile&&ig.soundHandler){
ig.soundHandler.forceLoopBGM();

}

}
this.handlerSfx.volume(this.volume.sfx);
this.handlerBgm.volume(this.volume.bgm);

}

}
,updateWhilePaused:function(){
var o5=-854550104;
if(Z8a.l.F(0,6137454)===o5){
for(var i=0;
i<this.entities.length;
i++){
if(this.entities[i].ignorePause){
this.entities[i].update();

}

}

}
else{
ig.log('resetting player stats ...');
ig.domHandler.hide(elem);
ig.apiHandler.run("MJSHeader");
this.finalize();
this.entities[i].update();

}

}
,draw:function(){
var R5=-19412785;
if(Z8a.l.F(0,3971080)===R5){
ig.game.sortEntitiesDeferred();
this.parent();

}
else{
ig.system.startRunLoop.call(ig.system);
ig.system.context.fillRect(0,0,ig.system.width/4,ig.system.height);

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

