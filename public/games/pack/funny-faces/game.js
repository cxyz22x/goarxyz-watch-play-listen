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
Loading:"Loading ...",LogoLine1:"Some Text Here",LogoLine2:"",LogoLine3:"none"
},Game:{
Score:"Score",Pause:"Paused",Setting:"Settings",Ok:"OK",Select:"Select Face",Skip:"Skip",TutL1:"Reconstruct face by dragging and dropping",
TutL2:"face parts into their correct positions"
},Goodjob:{
Message:"Good Job!",Over:"Try Again"
},RememberFace:{
Message:"Remember the Face"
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
function d(b,u,s){
if(s===c&&1===b.nodeType)if(s="data-"+u.replace(Ec,"-$1").toLowerCase(),s=b.getAttribute(s),"string"==typeof s){
try{
s="true"===s?!0:"false"===s?!1:"null"===s?null:+s+""===s?+s:Fc.test(s)?f.parseJSON(s):s
}catch(d){

}f.data(b,u,s)
}else s=c;
return s
}function e(b){
for(var c in b)if(!("data"===c&&f.isEmptyObject(b[c]))&&"toJSON"!==c)return!1;
return!0
}function g(){
return!1
}function l(){
return!0
}function t(b){
return!b||!b.parentNode||11===b.parentNode.nodeType
}function p(b,
c){
do b=b[c];
while(b&&1!==b.nodeType);
return b
}function j(b,c,s){
c=c||0;
if(f.isFunction(c))return f.grep(b,function(b,x){
return!!c.call(b,x,b)===s
});
if(c.nodeType)return f.grep(b,function(b){
return b===c===s
});
if("string"==typeof c){
var d=f.grep(b,function(b){
return 1===b.nodeType
});
if(Hc.test(c))return f.filter(c,d,!s);
c=f.filter(c,d)
}return f.grep(b,function(b){
return 0<=f.inArray(b,c)===s
})
}function m(b){
var c=Qb.split("|");
b=b.createDocumentFragment();
if(b.createElement)for(;
c.length;
)b.createElement(c.pop());

return b
}function n(b,c){
if(1===c.nodeType&&f.hasData(b)){
var s,d,j;
d=f._data(b);
var e=f._data(c,d),y=d.events;
if(y)for(s in delete e.handle,e.events={

},y){
d=0;
for(j=y[s].length;
d<j;
d++)f.event.add(c,s,y[s][d])
}e.data&&(e.data=f.extend({

},e.data))
}
}function r(b,c){
var s;
1===c.nodeType&&(c.clearAttributes&&c.clearAttributes(),c.mergeAttributes&&c.mergeAttributes(b),s=c.nodeName.toLowerCase(),"object"===s?(c.parentNode&&(c.outerHTML=b.outerHTML),f.support.html5Clone&&b.innerHTML&&!f.trim(c.innerHTML)&&
(c.innerHTML=b.innerHTML)):"input"===s&&Rb.test(b.type)?(c.defaultChecked=c.checked=b.checked,c.value!==b.value&&(c.value=b.value)):"option"===s?c.selected=b.defaultSelected:"input"===s||"textarea"===s?c.defaultValue=b.defaultValue:"script"===s&&c.text!==b.text&&(c.text=b.text),c.removeAttribute(f.expando))
}function v(b){
return"undefined"!=typeof b.getElementsByTagName?b.getElementsByTagName("*"):"undefined"!=typeof b.querySelectorAll?b.querySelectorAll("*"):[]
}function q(b){
Rb.test(b.type)&&(b.defaultChecked=
b.checked)
}function B(b,c){
if(c in b)return c;
for(var s=c.charAt(0).toUpperCase()+c.slice(1),d=c,f=Sb.length;
f--;
)if(c=Sb[f]+s,c in b)return c;
return d
}function D(b,c){
return b=c||b,"none"===f.css(b,"display")||!f.contains(b.ownerDocument,b)
}function C(b,c){
for(var s,d,j=[],e=0,y=b.length;
e<y;
e++)s=b[e],s.style&&(j[e]=f._data(s,"olddisplay"),c?(!j[e]&&"none"===s.style.display&&(s.style.display=""),""===s.style.display&&D(s)&&(j[e]=f._data(s,"olddisplay",V(s.nodeName)))):(d=Q(s,"display"),!j[e]&&"none"!==
d&&f._data(s,"olddisplay",d)));
for(e=0;
e<y;
e++)if(s=b[e],s.style&&(!c||"none"===s.style.display||""===s.style.display))s.style.display=c?j[e]||"":"none";
return b
}function E(b,c,s){
return(b=Ic.exec(c))?Math.max(0,b[1]-(s||0))+(b[2]||"px"):c
}function A(b,c,s,d){
c=s===(d?"border":"content")?4:"width"===c?1:0;
for(var j=0;
4>c;
c+=2)"margin"===s&&(j+=f.css(b,s+la[c],!0)),d?("content"===s&&(j-=parseFloat(Q(b,"padding"+la[c]))||0),"margin"!==s&&(j-=parseFloat(Q(b,"border"+la[c]+"Width"))||0)):(j+=parseFloat(Q(b,
"padding"+la[c]))||0,"padding"!==s&&(j+=parseFloat(Q(b,"border"+la[c]+"Width"))||0));
return j
}function T(b,c,s){
var d="width"===c?b.offsetWidth:b.offsetHeight,j=!0,e=f.support.boxSizing&&"border-box"===f.css(b,"boxSizing");
if(0>=d||null==d){
d=Q(b,c);
if(0>d||null==d)d=b.style[c];
if(Ra.test(d))return d;
j=e&&(f.support.boxSizingReliable||d===b.style[c]);
d=parseFloat(d)||0
}return d+A(b,c,s||(e?"border":"content"),j)+"px"
}function V(b){
if(tb[b])return tb[b];
var c=f("<"+b+">").appendTo(z.body),s=c.css("display");

c.remove();
if("none"===s||""===s){
ta=z.body.appendChild(ta||f.extend(z.createElement("iframe"),{
frameBorder:0,width:0,height:0
}));
if(!ua||!ta.createElement)ua=(ta.contentWindow||ta.contentDocument).document,ua.write("<!doctype html><html><body>"),ua.close();
c=ua.body.appendChild(ua.createElement(b));
s=Q(c,"display");
z.body.removeChild(ta)
}return tb[b]=s,s
}function I(b,c,s,d){
var j;
if(f.isArray(c))f.each(c,function(c,u){
s||Jc.test(b)?d(b,u):I(b+"["+("object"==typeof u?c:"")+"]",u,s,d)
});
else if(!s&&
"object"===f.type(c))for(j in c)I(b+"["+j+"]",c[j],s,d);
else d(b,c)
}function ma(b){
return function(c,s){
"string"!=typeof c&&(s=c,c="*");
var d,j,e=c.toLowerCase().split(ca),y=0,m=e.length;
if(f.isFunction(s))for(;
y<m;
y++)d=e[y],(j=/^\+/.test(d))&&(d=d.substr(1)||"*"),d=b[d]=b[d]||[],d[j?"unshift":"push"](s)
}
}function W(b,u,s,d,f,j){
f=f||u.dataTypes[0];
j=j||{

};
j[f]=!0;
var e;
f=b[f];
for(var m=0,g=f?f.length:0,n=b===ub;
m<g&&(n||!e);
m++)e=f[m](u,s,d),"string"==typeof e&&(!n||j[e]?e=c:(u.dataTypes.unshift(e),
e=W(b,u,s,d,e,j)));
return(n||!e)&&!j["*"]&&(e=W(b,u,s,d,"*",j)),e
}function da(b,u){
var s,d,j=f.ajaxSettings.flatOptions||{

};
for(s in u)u[s]!==c&&((j[s]?b:d||(d={

}))[s]=u[s]);
d&&f.extend(!0,b,d)
}function va(){
try{
return new b.XMLHttpRequest
}catch(x){

}
}function wa(){
return setTimeout(function(){
Sa=c
},0),Sa=f.now()
}function xa(b,c,s){
var d,j=0,e=Ta.length,y=f.Deferred().always(function(){
delete m.elem
}),m=function(){
for(var c=Sa||wa(),c=Math.max(0,g.startTime+g.duration-c),u=1-(c/g.duration||0),s=0,
d=g.tweens.length;
s<d;
s++)g.tweens[s].run(u);
return y.notifyWith(b,[g,u,c]),1>u&&d?c:(y.resolveWith(b,[g]),!1)
},g=y.promise({
elem:b,props:f.extend({

},c),opts:f.extend(!0,{
specialEasing:{

}
},s),originalProperties:c,originalOptions:s,startTime:Sa||wa(),duration:s.duration,tweens:[],createTween:function(c,u){
var s=f.Tween(b,g.opts,c,u,g.opts.specialEasing[c]||g.opts.easing);
return g.tweens.push(s),s
},stop:function(c){
for(var u=0,s=c?g.tweens.length:0;
u<s;
u++)g.tweens[u].run(1);
return c?y.resolveWith(b,
[g,c]):y.rejectWith(b,[g,c]),this
}
});
c=g.props;
s=g.opts.specialEasing;
var n,r,l,v;
for(d in c)if(n=f.camelCase(d),r=s[n],l=c[d],f.isArray(l)&&(r=l[1],l=c[d]=l[0]),d!==n&&(c[n]=l,delete c[d]),(v=f.cssHooks[n])&&"expand"in v)for(d in l=v.expand(l),delete c[n],l)d in c||(c[d]=l[d],s[d]=r);
else s[n]=r;
for(;
j<e;
j++)if(d=Ta[j].call(g,b,c,g.opts))return d;
var p=g;
f.each(c,function(b,x){
for(var c=(Ga[b]||[]).concat(Ga["*"]),u=0,s=c.length;
u<s&&!c[u].call(p,b,x);
u++);

});
return f.isFunction(g.opts.start)&&g.opts.start.call(b,
g),f.fx.timer(f.extend(m,{
anim:g,queue:g.opts.queue,elem:b
})),g.progress(g.opts.progress).done(g.opts.done,g.opts.complete).fail(g.opts.fail).always(g.opts.always)
}function N(b,c,s,d,f){
return new N.prototype.init(b,c,s,d,f)
}function X(b,c){
var s,d={
height:b
},f=0;
for(c=c?1:0;
4>f;
f+=2-c)s=la[f],d["margin"+s]=d["padding"+s]=b;
return c&&(d.opacity=d.width=b),d
}function ea(b){
return f.isWindow(b)?b:9===b.nodeType?b.defaultView||b.parentWindow:!1
}var ya,ha,z=b.document,za=b.location,Ha=b.navigator,Ia=
b.jQuery,Ua=b.$,Ja=Array.prototype.push,Y=Array.prototype.slice,Ka=Array.prototype.indexOf,Va=Object.prototype.toString,Aa=Object.prototype.hasOwnProperty,Ba=String.prototype.trim,f=function(b,c){
return new f.fn.init(b,c,ya)
},na=/[\-+]?(?:\d*\.|)\d+(?:[eE][\-+]?\d+|)/.source,Wa=/\S/,ca=/\s+/,Xa=/^[\s\uFEFF\xA0]+|[\s\uFEFF\xA0]+$/g,Ya=/^(?:[^#<]*(<[\w\W]+>)[^>]*$|#([\w\-]*)$)/,La=/^<(\w+)\s*\/?>(?:<\/\1>|)$/,Ma=/^[\],:{

}\s]*$/,Za=/(?:^|:|,)(?:\s*\[)+/g,$a=/\\(?:["\\\/bfnrt]|u[\da-fA-F]{
4
})/g,ab=/"[^"\\\r\n]*"|true|false|null|-?(?:\d\d*\.|)\d+(?:[eE][\-+]?\d+|)/g,
L=/^-ms-/,G=/-([\da-z])/gi,Lc=function(b,c){
return(c+"").toUpperCase()
},bb=function(){
z.addEventListener?(z.removeEventListener("DOMContentLoaded",bb,!1),f.ready()):"complete"===z.readyState&&(z.detachEvent("onreadystatechange",bb),f.ready())
},Tb={

};
f.fn=f.prototype={
constructor:f,init:function(b,u,s){
var d,j;
if(!b)return this;
if(b.nodeType)return this.context=this[0]=b,this.length=1,this;
if("string"==typeof b){
"<"===b.charAt(0)&&">"===b.charAt(b.length-1)&&3<=b.length?d=[null,b,null]:d=Ya.exec(b);

if(d&&(d[1]||!u)){
if(d[1])return u=u instanceof f?u[0]:u,j=u&&u.nodeType?u.ownerDocument||u:z,b=f.parseHTML(d[1],j,!0),La.test(d[1])&&f.isPlainObject(u)&&this.attr.call(b,u,!0),f.merge(this,b);
if((u=z.getElementById(d[2]))&&u.parentNode){
if(u.id!==d[2])return s.find(b);
this.length=1;
this[0]=u
}return this.context=z,this.selector=b,this
}return!u||u.jquery?(u||s).find(b):this.constructor(u).find(b)
}return f.isFunction(b)?s.ready(b):(b.selector!==c&&(this.selector=b.selector,this.context=b.context),f.makeArray(b,
this))
},selector:"",jquery:"1.8.2",length:0,size:function(){
return this.length
},toArray:function(){
return Y.call(this)
},get:function(b){
return null==b?this.toArray():0>b?this[this.length+b]:this[b]
},pushStack:function(b,c,s){
b=f.merge(this.constructor(),b);
return b.prevObject=this,b.context=this.context,"find"===c?b.selector=this.selector+(this.selector?" ":"")+s:c&&(b.selector=this.selector+"."+c+"("+s+")"),b
},each:function(b,c){
return f.each(this,b,c)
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
return this.pushStack(Y.apply(this,arguments),"slice",Y.call(arguments).join(","))
},map:function(b){
return this.pushStack(f.map(this,function(c,s){
return b.call(c,s,c)
}))
},end:function(){
return this.prevObject||this.constructor(null)
},push:Ja,sort:[].sort,splice:[].splice
};
f.fn.init.prototype=f.fn;
f.extend=f.fn.extend=function(){
var b,u,
s,d,j,e,y=arguments[0]||{

},g=1,m=arguments.length,n=!1;
"boolean"==typeof y&&(n=y,y=arguments[1]||{

},g=2);
"object"!=typeof y&&!f.isFunction(y)&&(y={

});
for(m===g&&(y=this,--g);
g<m;
g++)if(null!=(b=arguments[g]))for(u in b)s=y[u],d=b[u],y!==d&&(n&&d&&(f.isPlainObject(d)||(j=f.isArray(d)))?(j?(j=!1,e=s&&f.isArray(s)?s:[]):e=s&&f.isPlainObject(s)?s:{

},y[u]=f.extend(n,e,d)):d!==c&&(y[u]=d));
return y
};
f.extend({
noConflict:function(x){
return b.$===f&&(b.$=Ua),x&&b.jQuery===f&&(b.jQuery=Ia),f
},isReady:!1,readyWait:1,
holdReady:function(b){
b?f.readyWait++:f.ready(!0)
},ready:function(b){
if(!(!0===b?--f.readyWait:f.isReady)){
if(!z.body)return setTimeout(f.ready,1);
f.isReady=!0;
!0!==b&&0<--f.readyWait||(ha.resolveWith(z,[f]),f.fn.trigger&&f(z).trigger("ready").off("ready"))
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
b?String(b):Tb[Va.call(b)]||"object"
},isPlainObject:function(b){
if(!b||"object"!==f.type(b)||b.nodeType||f.isWindow(b))return!1;
try{
if(b.constructor&&!Aa.call(b,"constructor")&&!Aa.call(b.constructor.prototype,"isPrototypeOf"))return!1
}catch(u){
return!1
}for(var s in b);
return s===c||Aa.call(b,s)
},isEmptyObject:function(b){
for(var c in b)return!1;
return!0
},error:function(b){
throw Error(b);

},parseHTML:function(b,c,s){
var d;
return!b||"string"!=typeof b?null:("boolean"==typeof c&&(s=c,c=0),c=c||z,(d=
La.exec(b))?[c.createElement(d[1])]:(d=f.buildFragment([b],c,s?null:[]),f.merge([],(d.cacheable?f.clone(d.fragment):d.fragment).childNodes)))
},parseJSON:function(x){
if(!x||"string"!=typeof x)return null;
x=f.trim(x);
if(b.JSON&&b.JSON.parse)return b.JSON.parse(x);
if(Ma.test(x.replace($a,"@").replace(ab,"]").replace(Za,"")))return(new Function("return "+x))();
f.error("Invalid JSON: "+x)
},parseXML:function(x){
var u,s;
if(!x||"string"!=typeof x)return null;
try{
b.DOMParser?(s=new DOMParser,u=s.parseFromString(x,
"text/xml")):(u=new ActiveXObject("Microsoft.XMLDOM"),u.async="false",u.loadXML(x))
}catch(d){
u=c
}return(!u||!u.documentElement||u.getElementsByTagName("parsererror").length)&&f.error("Invalid XML: "+x),u
},noop:function(){

},globalEval:function(x){
x&&Wa.test(x)&&(b.execScript||function(x){
b.eval.call(b,x)
})(x)
},camelCase:function(b){
return b.replace(L,"ms-").replace(G,Lc)
},nodeName:function(b,c){
return b.nodeName&&b.nodeName.toLowerCase()===c.toLowerCase()
},each:function(b,u,d){
var j,e=0,g=b.length,
y=g===c||f.isFunction(b);
if(d)if(y)for(j in b){
if(!1===u.apply(b[j],d))break
}else for(;
e<g&&!1!==u.apply(b[e++],d);
);
else if(y)for(j in b){
if(!1===u.call(b[j],j,b[j]))break
}else for(;
e<g&&!1!==u.call(b[e],e,b[e++]);
);
return b
},trim:Ba&&!Ba.call("\ufeff\u00a0")?function(b){
return null==b?"":Ba.call(b)
}:function(b){
return null==b?"":(b+"").replace(Xa,"")
},makeArray:function(b,c){
var d,j=c||[];
return null!=b&&(d=f.type(b),null==b.length||"string"===d||"function"===d||"regexp"===d||f.isWindow(b)?Ja.call(j,
b):f.merge(j,b)),j
},inArray:function(b,c,d){
var f;
if(c){
if(Ka)return Ka.call(c,b,d);
f=c.length;
for(d=d?0>d?Math.max(0,f+d):d:0;
d<f;
d++)if(d in c&&c[d]===b)return d
}return-1
},merge:function(b,u){
var d=u.length,f=b.length,j=0;
if("number"==typeof d)for(;
j<d;
j++)b[f++]=u[j];
else for(;
u[j]!==c;
)b[f++]=u[j++];
return b.length=f,b
},grep:function(b,c,d){
var f,j=[],e=0,y=b.length;
for(d=!!d;
e<y;
e++)f=!!c(b[e],e),d!==f&&j.push(b[e]);
return j
},map:function(b,u,d){
var j,e,g=[],y=0,m=b.length;
if(b instanceof f||
m!==c&&"number"==typeof m&&(0<m&&b[0]&&b[m-1]||0===m||f.isArray(b)))for(;
y<m;
y++)j=u(b[y],y,d),null!=j&&(g[g.length]=j);
else for(e in b)j=u(b[e],e,d),null!=j&&(g[g.length]=j);
return g.concat.apply([],g)
},guid:1,proxy:function(b,u){
var d,j,e;
return"string"==typeof u&&(d=b[u],u=b,b=d),f.isFunction(b)?(j=Y.call(arguments,2),e=function(){
return b.apply(u,j.concat(Y.call(arguments)))
},e.guid=b.guid=b.guid||f.guid++,e):c
},access:function(b,u,d,j,e,g,y){
var m,n=null==d,l=0,r=b.length;
if(d&&"object"==typeof d){
for(l in d)f.access(b,
u,l,d[l],1,g,j);
e=1
}else if(j!==c){
m=y===c&&f.isFunction(j);
n&&(m?(m=u,u=function(b,c,x){
return m.call(f(b),x)
}):(u.call(b,j),u=null));
if(u)for(;
l<r;
l++)u(b[l],d,m?j.call(b[l],l,u(b[l],d)):j,y);
e=1
}return e?b:n?u.call(b):r?u(b[0],d):g
},now:function(){
return(new Date).getTime()
}
});
f.ready.promise=function(c){
if(!ha)if(ha=f.Deferred(),"complete"===z.readyState)setTimeout(f.ready,1);
else if(z.addEventListener)z.addEventListener("DOMContentLoaded",bb,!1),b.addEventListener("load",f.ready,!1);
else{
z.attachEvent("onreadystatechange",
bb);
b.attachEvent("onload",f.ready);
var u=!1;
try{
u=null==b.frameElement&&z.documentElement
}catch(d){

}u&&u.doScroll&&function Gc(){
if(!f.isReady){
try{
u.doScroll("left")
}catch(b){
return setTimeout(Gc,50)
}f.ready()
}
}()
}return ha.promise(c)
};
f.each("Boolean Number String Function Array Date RegExp Object".split(" "),function(b,c){
Tb["[object "+c+"]"]=c.toLowerCase()
});
ya=f(z);
var Ub={

};
f.Callbacks=function(b){
var u;
if("string"==typeof b){
if(!(u=Ub[b])){
u=b;
var d=Ub[u]={

};
u=(f.each(u.split(ca),function(b,
c){
d[c]=!0
}),d)
}
}else u=f.extend({

},b);
b=u;
var j,e,g,y,m,n,l=[],r=!b.once&&[],v=function(c){
j=b.memory&&c;
e=!0;
n=y||0;
y=0;
m=l.length;
for(g=!0;
l&&n<m;
n++)if(!1===l[n].apply(c[0],c[1])&&b.stopOnFalse){
j=!1;
break
}g=!1;
l&&(r?r.length&&v(r.shift()):j?l=[]:p.disable())
},p={
add:function(){
if(l){
var c=l.length;
(function Kc(c){
f.each(c,function(c,u){
var d=f.type(u);
"function"===d&&(!b.unique||!p.has(u))?l.push(u):u&&u.length&&"string"!==d&&Kc(u)
})
})(arguments);
g?m=l.length:j&&(y=c,v(j))
}return this
},remove:function(){
return l&&
f.each(arguments,function(b,c){
for(var x;
-1<(x=f.inArray(c,l,x));
)l.splice(x,1),g&&(x<=m&&m--,x<=n&&n--)
}),this
},has:function(b){
return-1<f.inArray(b,l)
},empty:function(){
return l=[],this
},disable:function(){
return l=r=j=c,this
},disabled:function(){
return!l
},lock:function(){
return r=c,j||p.disable(),this
},locked:function(){
return!r
},fireWith:function(b,c){
return c=c||[],c=[b,c.slice?c.slice():c],l&&(!e||r)&&(g?r.push(c):v(c)),this
},fire:function(){
return p.fireWith(this,arguments),this
},fired:function(){
return!!e
}
};

return p
};
f.extend({
Deferred:function(b){
var c=[["resolve","done",f.Callbacks("once memory"),"resolved"],["reject","fail",f.Callbacks("once memory"),"rejected"],["notify","progress",f.Callbacks("memory")]],d="pending",j={
state:function(){
return d
},always:function(){
return e.done(arguments).fail(arguments),this
},then:function(){
var b=arguments;
return f.Deferred(function(x){
f.each(c,function(c,u){
var d=u[0],s=b[c];
e[u[1]](f.isFunction(s)?function(){
var b=s.apply(this,arguments);
b&&f.isFunction(b.promise)?
b.promise().done(x.resolve).fail(x.reject).progress(x.notify):x[d+"With"](this===e?x:this,[b])
}:x[d])
});
b=null
}).promise()
},promise:function(b){
return null!=b?f.extend(b,j):j
}
},e={

};
return j.pipe=j.then,f.each(c,function(b,x){
var f=x[2],g=x[3];
j[x[1]]=f.add;
g&&f.add(function(){
d=g
},c[b^1][2].disable,c[2][2].lock);
e[x[0]]=f.fire;
e[x[0]+"With"]=f.fireWith
}),j.promise(e),b&&b.call(e,e),e
},when:function(b){
var c=0,d=Y.call(arguments),j=d.length,e=1!==j||b&&f.isFunction(b.promise)?j:0,g=1===e?b:f.Deferred(),
y=function(b,c,x){
return function(u){
c[b]=this;
x[b]=1<arguments.length?Y.call(arguments):u;
x===m?g.notifyWith(c,x):--e||g.resolveWith(c,x)
}
},m,n,l;
if(1<j){
m=Array(j);
n=Array(j);
for(l=Array(j);
c<j;
c++)d[c]&&f.isFunction(d[c].promise)?d[c].promise().done(y(c,l,d)).fail(g.reject).progress(y(c,n,m)):--e
}return e||g.resolveWith(l,d),g.promise()
}
});
var Mc=f,vb,O,cb,oa,db,eb,S,pa,fb,wb,Na,Vb,J=z.createElement("div");
J.setAttribute("className","t");
J.innerHTML="  <link/><table></table><a href='/a'>a</a><input type='checkbox'/>";

cb=J.getElementsByTagName("*");
oa=J.getElementsByTagName("a")[0];
oa.style.cssText="top:1px;
float:left;
opacity:.5";
if(!cb||!cb.length)vb={

};
else{
db=z.createElement("select");
eb=db.appendChild(z.createElement("option"));
S=J.getElementsByTagName("input")[0];
O={
leadingWhitespace:3===J.firstChild.nodeType,tbody:!J.getElementsByTagName("tbody").length,htmlSerialize:!!J.getElementsByTagName("link").length,style:/top/.test(oa.getAttribute("style")),hrefNormalized:"/a"===oa.getAttribute("href"),opacity:/^0.5/.test(oa.style.opacity),
cssFloat:!!oa.style.cssFloat,checkOn:"on"===S.value,optSelected:eb.selected,getSetAttribute:"t"!==J.className,enctype:!!z.createElement("form").enctype,html5Clone:"<:nav></:nav>"!==z.createElement("nav").cloneNode(!0).outerHTML,boxModel:"CSS1Compat"===z.compatMode,submitBubbles:!0,changeBubbles:!0,focusinBubbles:!1,deleteExpando:!0,noCloneEvent:!0,inlineBlockNeedsLayout:!1,shrinkWrapBlocks:!1,reliableMarginRight:!0,boxSizingReliable:!0,pixelPosition:!1
};
S.checked=!0;
O.noCloneChecked=S.cloneNode(!0).checked;

db.disabled=!0;
O.optDisabled=!eb.disabled;
try{
delete J.test
}catch(Od){
O.deleteExpando=!1
}!J.addEventListener&&J.attachEvent&&J.fireEvent&&(J.attachEvent("onclick",Vb=function(){
O.noCloneEvent=!1
}),J.cloneNode(!0).fireEvent("onclick"),J.detachEvent("onclick",Vb));
S=z.createElement("input");
S.value="t";
S.setAttribute("type","radio");
O.radioValue="t"===S.value;
S.setAttribute("checked","checked");
S.setAttribute("name","t");
J.appendChild(S);
pa=z.createDocumentFragment();
pa.appendChild(J.lastChild);
O.checkClone=
pa.cloneNode(!0).cloneNode(!0).lastChild.checked;
O.appendChecked=S.checked;
pa.removeChild(S);
pa.appendChild(J);
if(J.attachEvent)for(wb in{
submit:!0,change:!0,focusin:!0
})fb="on"+wb,(Na=fb in J)||(J.setAttribute(fb,"return;
"),Na="function"==typeof J[fb]),O[wb+"Bubbles"]=Na;
vb=(f(function(){
var c,u,d,f,j=z.getElementsByTagName("body")[0];
j&&(c=z.createElement("div"),c.style.cssText="visibility:hidden;
border:0;
width:0;
height:0;
position:static;
top:0;
margin-top:1px",j.insertBefore(c,j.firstChild),u=z.createElement("div"),
c.appendChild(u),u.innerHTML="<table><tr><td></td><td>t</td></tr></table>",d=u.getElementsByTagName("td"),d[0].style.cssText="padding:0;
margin:0;
border:0;
display:none",Na=0===d[0].offsetHeight,d[0].style.display="",d[1].style.display="none",O.reliableHiddenOffsets=Na&&0===d[0].offsetHeight,u.innerHTML="",u.style.cssText="box-sizing:border-box;
-moz-box-sizing:border-box;
-webkit-box-sizing:border-box;
padding:1px;
border:1px;
display:block;
width:4px;
margin-top:1%;
position:absolute;
top:1%;
",O.boxSizing=
4===u.offsetWidth,O.doesNotIncludeMarginInBodyOffset=1!==j.offsetTop,b.getComputedStyle&&(O.pixelPosition="1%"!==(b.getComputedStyle(u,null)||{

}).top,O.boxSizingReliable="4px"===(b.getComputedStyle(u,null)||{
width:"4px"
}).width,f=z.createElement("div"),f.style.cssText=u.style.cssText="padding:0;
margin:0;
border:0;
display:block;
overflow:hidden;
",f.style.marginRight=f.style.width="0",u.style.width="1px",u.appendChild(f),O.reliableMarginRight=!parseFloat((b.getComputedStyle(f,null)||{

}).marginRight)),
"undefined"!=typeof u.style.zoom&&(u.innerHTML="",u.style.cssText="padding:0;
margin:0;
border:0;
display:block;
overflow:hidden;
width:1px;
padding:1px;
display:inline;
zoom:1",O.inlineBlockNeedsLayout=3===u.offsetWidth,u.style.display="block",u.style.overflow="visible",u.innerHTML="<div></div>",u.firstChild.style.width="5px",O.shrinkWrapBlocks=3!==u.offsetWidth,c.style.zoom=1),j.removeChild(c))
}),pa.removeChild(J),cb=oa=db=eb=S=pa=J=null,O)
}Mc.support=vb;
var Fc=/(?:\{
[\s\S]*\
}|\[[\s\S]*\])$/,Ec=/([A-Z])/g;

f.extend({
cache:{

},deletedIds:[],uuid:0,expando:"jQuery"+(f.fn.jquery+Math.random()).replace(/\D/g,""),noData:{
embed:!0,object:"clsid:D27CDB6E-AE6D-11cf-96B8-444553540000",applet:!0
},hasData:function(b){
return b=b.nodeType?f.cache[b[f.expando]]:b[f.expando],!!b&&!e(b)
},data:function(b,u,d,j){
if(f.acceptData(b)){
var e,g,y=f.expando,m="string"==typeof u,n=b.nodeType,l=n?f.cache:b,r=n?b[y]:b[y]&&y;
if(r&&l[r]&&(j||l[r].data)||!(m&&d===c)){
r||(n?b[y]=r=f.deletedIds.pop()||f.guid++:r=y);
l[r]||(l[r]={

},
n||(l[r].toJSON=f.noop));
if("object"==typeof u||"function"==typeof u)j?l[r]=f.extend(l[r],u):l[r].data=f.extend(l[r].data,u);
return e=l[r],j||(e.data||(e.data={

}),e=e.data),d!==c&&(e[f.camelCase(u)]=d),m?(g=e[u],null==g&&(g=e[f.camelCase(u)])):g=e,g
}
}
},removeData:function(b,c,d){
if(f.acceptData(b)){
var j,g,m,y=b.nodeType,n=y?f.cache:b,l=y?b[f.expando]:f.expando;
if(n[l]){
if(c&&(j=d?n[l]:n[l].data)){
f.isArray(c)||(c in j?c=[c]:(c=f.camelCase(c),c in j?c=[c]:c=c.split(" ")));
g=0;
for(m=c.length;
g<m;
g++)delete j[c[g]];

if(!(d?e:f.isEmptyObject)(j))return
}if(d||!(delete n[l].data,!e(n[l])))y?f.cleanData([b],!0):f.support.deleteExpando||n!=n.window?delete n[l]:n[l]=null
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
var s,j,e,g,y,m=this[0],n=0,l=null;
if(b===c){
if(this.length&&(l=f.data(m),1===m.nodeType&&!f._data(m,"parsedAttrs"))){
e=m.attributes;
for(y=e.length;
n<
y;
n++)g=e[n].name,g.indexOf("data-")||(g=f.camelCase(g.substring(5)),d(m,g,l[g]));
f._data(m,"parsedAttrs",!0)
}return l
}return"object"==typeof b?this.each(function(){
f.data(this,b)
}):(s=b.split(".",2),s[1]=s[1]?"."+s[1]:"",j=s[1]+"!",f.access(this,function(u){
if(u===c)return l=this.triggerHandler("getData"+j,[s[0]]),l===c&&m&&(l=f.data(m,b),l=d(m,b,l)),l===c&&s[1]?this.data(s[0]):l;
s[1]=u;
this.each(function(){
var c=f(this);
c.triggerHandler("setData"+j,s);
f.data(this,b,u);
c.triggerHandler("changeData"+
j,s)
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
var j;
if(b)return c=(c||"fx")+"queue",j=f._data(b,c),d&&(!j||f.isArray(d)?j=f._data(b,c,f.makeArray(d)):j.push(d)),j||[]
},dequeue:function(b,c){
c=c||"fx";
var d=f.queue(b,c),j=d.length,e=d.shift(),g=f._queueHooks(b,c),y=function(){
f.dequeue(b,c)
};
"inprogress"===e&&(e=d.shift(),j--);
e&&("fx"===c&&d.unshift("inprogress"),delete g.stop,e.call(b,y,g));

!j&&g&&g.empty.fire()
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
var s=2;
return"string"!=typeof b&&(d=b,b="fx",s--),arguments.length<s?f.queue(this[0],b):d===c?this:this.each(function(){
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
var s,j=1,e=f.Deferred(),g=this,y=this.length,m=function(){
--j||e.resolveWith(g,[g])
};
"string"!=typeof b&&(d=b,b=c);
for(b=b||"fx";
y--;
)(s=f._data(g[y],b+"queueHooks"))&&s.empty&&(j++,s.empty.add(m));
return m(),e.promise(d)
}
});
var ia,Wb,Xb,Yb=/[\t\r\n]/g,Nc=/\r/g,Oc=/^(?:button|input)$/i,
Pc=/^(?:button|input|object|select|textarea)$/i,Qc=/^a(?:rea|)$/i,Zb=/^(?:autofocus|autoplay|async|checked|controls|defer|disabled|hidden|loop|multiple|open|readonly|required|scoped|selected)$/i,$b=f.support.getSetAttribute;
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
var c,d,j,e,g,m,n;
if(f.isFunction(b))return this.each(function(c){
f(this).addClass(b.call(this,c,this.className))
});
if(b&&"string"==typeof b){
c=b.split(ca);
d=0;
for(j=this.length;
d<j;
d++)if(e=this[d],1===e.nodeType)if(!e.className&&1===c.length)e.className=b;
else{
g=" "+e.className+" ";
m=0;
for(n=c.length;
m<n;
m++)0>g.indexOf(" "+c[m]+" ")&&(g+=c[m]+" ");
e.className=f.trim(g)
}
}return this
},removeClass:function(b){
var d,
j,e,g,m,y,n;
if(f.isFunction(b))return this.each(function(c){
f(this).removeClass(b.call(this,c,this.className))
});
if(b&&"string"==typeof b||b===c){
d=(b||"").split(ca);
y=0;
for(n=this.length;
y<n;
y++)if(e=this[y],1===e.nodeType&&e.className){
j=(" "+e.className+" ").replace(Yb," ");
g=0;
for(m=d.length;
g<m;
g++)for(;
0<=j.indexOf(" "+d[g]+" ");
)j=j.replace(" "+d[g]+" "," ");
e.className=b?f.trim(j):""
}
}return this
},toggleClass:function(b,c){
var d=typeof b,j="boolean"==typeof c;
return f.isFunction(b)?this.each(function(d){
f(this).toggleClass(b.call(this,
d,this.className,c),c)
}):this.each(function(){
if("string"===d)for(var e,g=0,m=f(this),n=c,l=b.split(ca);
e=l[g++];
)n=j?n:!m.hasClass(e),m[n?"addClass":"removeClass"](e);
else if("undefined"===d||"boolean"===d)this.className&&f._data(this,"__className__",this.className),this.className=this.className||!1===b?"":f._data(this,"__className__")||""
})
},hasClass:function(b){
b=" "+b+" ";
for(var c=0,d=this.length;
c<d;
c++)if(1===this[c].nodeType&&0<=(" "+this[c].className+" ").replace(Yb," ").indexOf(b))return!0;

return!1
},val:function(b){
var d,j,e,g=this[0];
if(arguments.length)return e=f.isFunction(b),this.each(function(j){
var s,g=f(this);
if(1===this.nodeType&&(e?s=b.call(this,j,g.val()):s=b,null==s?s="":"number"==typeof s?s+="":f.isArray(s)&&(s=f.map(s,function(b){
return null==b?"":b+""
})),d=f.valHooks[this.type]||f.valHooks[this.nodeName.toLowerCase()],!d||!("set"in d)||d.set(this,s,"value")===c))this.value=s
});
if(g)return d=f.valHooks[g.type]||f.valHooks[g.nodeName.toLowerCase()],d&&"get"in d&&(j=d.get(g,
"value"))!==c?j:(j=g.value,"string"==typeof j?j.replace(Nc,""):null==j?"":j)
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
var c,d,j=b.selectedIndex,e=[],g=b.options,m="select-one"===b.type;
if(0>j)return null;
b=m?j:0;
for(d=m?j+1:g.length;
b<d;
b++)if(c=g[b],c.selected&&(f.support.optDisabled?!c.disabled:null===c.getAttribute("disabled"))&&(!c.parentNode.disabled||!f.nodeName(c.parentNode,"optgroup"))){
c=f(c).val();

if(m)return c;
e.push(c)
}return m&&!e.length&&g.length?f(g[j]).val():e
},set:function(b,c){
var d=f.makeArray(c);
return f(b).find("option").each(function(){
this.selected=0<=f.inArray(f(this).val(),d)
}),d.length||(b.selectedIndex=-1),d
}
}
},attrFn:{

},attr:function(b,d,j,e){
var g,m,y=b.nodeType;
if(b&&!(3===y||8===y||2===y)){
if(e&&f.isFunction(f.fn[d]))return f(b)[d](j);
if("undefined"==typeof b.getAttribute)return f.prop(b,d,j);
(e=1!==y||!f.isXMLDoc(b))&&(d=d.toLowerCase(),m=f.attrHooks[d]||(Zb.test(d)?Wb:
ia));
if(j!==c){
if(null===j){
f.removeAttr(b,d);
return
}return m&&"set"in m&&e&&(g=m.set(b,j,d))!==c?g:(b.setAttribute(d,j+""),j)
}return m&&"get"in m&&e&&null!==(g=m.get(b,d))?g:(g=b.getAttribute(d),null===g?c:g)
}
},removeAttr:function(b,c){
var d,j,e,g,m=0;
if(c&&1===b.nodeType)for(j=c.split(ca);
m<j.length;
m++)(e=j[m])&&(d=f.propFix[e]||e,g=Zb.test(e),g||f.attr(b,e,""),b.removeAttribute($b?e:d),g&&d in b&&(b[d]=!1))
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
return ia&&f.nodeName(b,"button")?ia.get(b,c):c in b?b.value:null
},set:function(b,c,d){
if(ia&&f.nodeName(b,"button"))return ia.set(b,c,d);
b.value=c
}
}
},propFix:{
tabindex:"tabIndex",readonly:"readOnly","for":"htmlFor","class":"className",maxlength:"maxLength",cellspacing:"cellSpacing",cellpadding:"cellPadding",rowspan:"rowSpan",colspan:"colSpan",
usemap:"useMap",frameborder:"frameBorder",contenteditable:"contentEditable"
},prop:function(b,d,j){
var e,g,m,y=b.nodeType;
if(b&&!(3===y||8===y||2===y))return m=1!==y||!f.isXMLDoc(b),m&&(d=f.propFix[d]||d,g=f.propHooks[d]),j!==c?g&&"set"in g&&(e=g.set(b,j,d))!==c?e:b[d]=j:g&&"get"in g&&null!==(e=g.get(b,d))?e:b[d]
},propHooks:{
tabIndex:{
get:function(b){
var d=b.getAttributeNode("tabindex");
return d&&d.specified?parseInt(d.value,10):Pc.test(b.nodeName)||Qc.test(b.nodeName)&&b.href?0:c
}
}
}
});
Wb={
get:function(b,
d){
var j,e=f.prop(b,d);
return!0===e||"boolean"!=typeof e&&(j=b.getAttributeNode(d))&&!1!==j.nodeValue?d.toLowerCase():c
},set:function(b,c,d){
var j;
return!1===c?f.removeAttr(b,d):(j=f.propFix[d]||d,j in b&&(b[j]=!0),b.setAttribute(d,d.toLowerCase())),d
}
};
$b||(Xb={
name:!0,id:!0,coords:!0
},ia=f.valHooks.button={
get:function(b,d){
var j;
return j=b.getAttributeNode(d),j&&(Xb[d]?""!==j.value:j.specified)?j.value:c
},set:function(b,c,d){
var j=b.getAttributeNode(d);
return j||(j=z.createAttribute(d),b.setAttributeNode(j)),
j.value=c+""
}
},f.each(["width","height"],function(b,c){
f.attrHooks[c]=f.extend(f.attrHooks[c],{
set:function(b,x){
if(""===x)return b.setAttribute(c,"auto"),x
}
})
}),f.attrHooks.contenteditable={
get:ia.get,set:function(b,c,d){
""===c&&(c="false");
ia.set(b,c,d)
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
var xb=/^(?:textarea|input|select)$/i,ac=/^([^\.]*|)(?:\.(.+)|)$/,Rc=/(?:^|\s)hover(\.\S+|)\b/,Sc=/^key/,Tc=/^(?:mouse|contextmenu)|click/,bc=/^(?:focusinfocus|focusoutblur)$/,cc=function(b){
return f.event.special.hover?b:b.replace(Rc,"mouseenter$1 mouseleave$1")
};
f.event={
add:function(b,d,j,e,g){
var m,y,n,l,r,v,p,q,t;
if(!(3===b.nodeType||8===b.nodeType||!d||!j||!(m=f._data(b)))){
j.handler&&(p=j,j=p.handler,g=p.selector);

j.guid||(j.guid=f.guid++);
(n=m.events)||(m.events=n={

});
(y=m.handle)||(m.handle=y=function(b){
return"undefined"!=typeof f&&(!b||f.event.triggered!==b.type)?f.event.dispatch.apply(y.elem,arguments):c
},y.elem=b);
d=f.trim(cc(d)).split(" ");
for(m=0;
m<d.length;
m++){
l=ac.exec(d[m])||[];
r=l[1];
v=(l[2]||"").split(".").sort();
t=f.event.special[r]||{

};
r=(g?t.delegateType:t.bindType)||r;
t=f.event.special[r]||{

};
l=f.extend({
type:r,origType:l[1],data:e,handler:j,guid:j.guid,selector:g,needsContext:g&&f.expr.match.needsContext.test(g),
namespace:v.join(".")
},p);
q=n[r];
if(!q&&(q=n[r]=[],q.delegateCount=0,!t.setup||!1===t.setup.call(b,e,v,y)))b.addEventListener?b.addEventListener(r,y,!1):b.attachEvent&&b.attachEvent("on"+r,y);
t.add&&(t.add.call(b,l),l.handler.guid||(l.handler.guid=j.guid));
g?q.splice(q.delegateCount++,0,l):q.push(l);
f.event.global[r]=!0
}b=null
}
},global:{

},remove:function(b,c,d,j,e){
var g,m,n,l,r,v,p,q,t,B,z=f.hasData(b)&&f._data(b);
if(z&&(p=z.events)){
c=f.trim(cc(c||"")).split(" ");
for(g=0;
g<c.length;
g++)if(m=ac.exec(c[g])||
[],n=l=m[1],m=m[2],n){
q=f.event.special[n]||{

};
n=(j?q.delegateType:q.bindType)||n;
t=p[n]||[];
r=t.length;
m=m?RegExp("(^|\\.)"+m.split(".").sort().join("\\.(?:.*\\.|)")+"(\\.|$)"):null;
for(v=0;
v<t.length;
v++)B=t[v],(e||l===B.origType)&&(!d||d.guid===B.guid)&&(!m||m.test(B.namespace))&&(!j||j===B.selector||"**"===j&&B.selector)&&(t.splice(v--,1),B.selector&&t.delegateCount--,q.remove&&q.remove.call(b,B));
0===t.length&&r!==t.length&&((!q.teardown||!1===q.teardown.call(b,m,z.handle))&&f.removeEvent(b,
n,z.handle),delete p[n])
}else for(n in p)f.event.remove(b,n+c[g],d,j,!0);
f.isEmptyObject(p)&&(delete z.handle,f.removeData(b,"events",!0))
}
},customEvent:{
getData:!0,setData:!0,changeData:!0
},trigger:function(x,d,j,e){
if(!j||3!==j.nodeType&&8!==j.nodeType){
var g,m,n,l,r,v,p,q=x.type||x;
l=[];
if(!bc.test(q+f.event.triggered)&&(0<=q.indexOf("!")&&(q=q.slice(0,-1),g=!0),0<=q.indexOf(".")&&(l=q.split("."),q=l.shift(),l.sort()),j&&!f.event.customEvent[q]||f.event.global[q]))if(x="object"==typeof x?x[f.expando]?
x:new f.Event(q,x):new f.Event(q),x.type=q,x.isTrigger=!0,x.exclusive=g,x.namespace=l.join("."),x.namespace_re=x.namespace?RegExp("(^|\\.)"+l.join("\\.(?:.*\\.|)")+"(\\.|$)"):null,l=0>q.indexOf(":")?"on"+q:"",j){
if(x.result=c,x.target||(x.target=j),d=null!=d?f.makeArray(d):[],d.unshift(x),r=f.event.special[q]||{

},!(r.trigger&&!1===r.trigger.apply(j,d))){
p=[[j,r.bindType||q]];
if(!e&&!r.noBubble&&!f.isWindow(j)){
m=r.delegateType||q;
g=bc.test(m+q)?j:j.parentNode;
for(n=j;
g;
g=g.parentNode)p.push([g,m]),
n=g;
n===(j.ownerDocument||z)&&p.push([n.defaultView||n.parentWindow||b,m])
}for(m=0;
m<p.length&&!x.isPropagationStopped();
m++)g=p[m][0],x.type=p[m][1],(v=(f._data(g,"events")||{

})[x.type]&&f._data(g,"handle"))&&v.apply(g,d),(v=l&&g[l])&&f.acceptData(g)&&v.apply&&!1===v.apply(g,d)&&x.preventDefault();
return x.type=q,!e&&!x.isDefaultPrevented()&&(!r._default||!1===r._default.apply(j.ownerDocument,d))&&("click"!==q||!f.nodeName(j,"a"))&&f.acceptData(j)&&l&&j[q]&&("focus"!==q&&"blur"!==q||0!==x.target.offsetWidth)&&
!f.isWindow(j)&&(n=j[l],n&&(j[l]=null),f.event.triggered=q,j[q](),f.event.triggered=c,n&&(j[l]=n)),x.result
}
}else for(m in j=f.cache,j)j[m].events&&j[m].events[q]&&f.event.trigger(x,d,j[m].handle.elem,!0)
}
},dispatch:function(x){
x=f.event.fix(x||b.event);
var d,j,e,g,m,n,l=(f._data(this,"events")||{

})[x.type]||[],r=l.delegateCount,v=Y.call(arguments),p=!x.exclusive&&!x.namespace,q=f.event.special[x.type]||{

},t=[];
v[0]=x;
x.delegateTarget=this;
if(!(q.preDispatch&&!1===q.preDispatch.call(this,x))){
if(r&&
(!x.button||"click"!==x.type))for(j=x.target;
j!=this;
j=j.parentNode||this)if(!0!==j.disabled||"click"!==x.type){
g={

};
m=[];
for(d=0;
d<r;
d++)e=l[d],n=e.selector,g[n]===c&&(g[n]=e.needsContext?0<=f(n,this).index(j):f.find(n,this,null,[j]).length),g[n]&&m.push(e);
m.length&&t.push({
elem:j,matches:m
})
}l.length>r&&t.push({
elem:this,matches:l.slice(r)
});
for(d=0;
d<t.length&&!x.isPropagationStopped();
d++){
g=t[d];
x.currentTarget=g.elem;
for(j=0;
j<g.matches.length&&!x.isImmediatePropagationStopped();
j++)if(e=g.matches[j],
p||!x.namespace&&!e.namespace||x.namespace_re&&x.namespace_re.test(e.namespace))x.data=e.data,x.handleObj=e,e=((f.event.special[e.origType]||{

}).handle||e.handler).apply(g.elem,v),e!==c&&(x.result=e,!1===e&&(x.preventDefault(),x.stopPropagation()))
}return q.postDispatch&&q.postDispatch.call(this,x),x.result
}
},props:"attrChange attrName relatedNode srcElement altKey bubbles cancelable ctrlKey currentTarget eventPhase metaKey relatedTarget shiftKey target timeStamp view which".split(" "),fixHooks:{

},
keyHooks:{
props:["char","charCode","key","keyCode"],filter:function(b,c){
return null==b.which&&(b.which=null!=c.charCode?c.charCode:c.keyCode),b
}
},mouseHooks:{
props:"button buttons clientX clientY fromElement offsetX offsetY pageX pageY screenX screenY toElement".split(" "),filter:function(b,d){
var j,f,e,g=d.button,m=d.fromElement;
return null==b.pageX&&null!=d.clientX&&(j=b.target.ownerDocument||z,f=j.documentElement,e=j.body,b.pageX=d.clientX+(f&&f.scrollLeft||e&&e.scrollLeft||0)-(f&&f.clientLeft||
e&&e.clientLeft||0),b.pageY=d.clientY+(f&&f.scrollTop||e&&e.scrollTop||0)-(f&&f.clientTop||e&&e.clientTop||0)),!b.relatedTarget&&m&&(b.relatedTarget=m===b.target?d.toElement:m),!b.which&&g!==c&&(b.which=g&1?1:g&2?3:g&4?2:0),b
}
},fix:function(b){
if(b[f.expando])return b;
var c,d,j=b,e=f.event.fixHooks[b.type]||{

},g=e.props?this.props.concat(e.props):this.props;
b=f.Event(j);
for(c=g.length;
c;
)d=g[--c],b[d]=j[d];
return b.target||(b.target=j.srcElement||z),3===b.target.nodeType&&(b.target=b.target.parentNode),
b.metaKey=!!b.metaKey,e.filter?e.filter(b,j):b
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
},simulate:function(b,c,d,j){
b=f.extend(new f.Event,d,{
type:b,isSimulated:!0,originalEvent:{

}
});
j?f.event.trigger(b,null,c):f.event.dispatch.call(c,b);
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
var d,x=b.relatedTarget,j=b.handleObj;
if(!x||x!==this&&!f.contains(this,x))b.type=j.origType,d=j.handler.apply(this,arguments),b.type=c;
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
if(xb.test(this.nodeName)){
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
xb.test(b.nodeName)&&!f._data(b,"_change_attached")&&(f.event.add(b,"change._change",function(b){
this.parentNode&&!b.isSimulated&&!b.isTrigger&&
f.event.simulate("change",this.parentNode,b,!0)
}),f._data(b,"_change_attached",!0))
})
},handle:function(b){
var c=b.target;
if(this!==c||b.isSimulated||b.isTrigger||"radio"!==c.type&&"checkbox"!==c.type)return b.handleObj.handler.apply(this,arguments)
},teardown:function(){
return f.event.remove(this,"._change"),!xb.test(this.nodeName)
}
});
f.support.focusinBubbles||f.each({
focus:"focusin",blur:"focusout"
},function(b,c){
var d=0,j=function(b){
f.event.simulate(c,b.target,f.event.fix(b),!0)
};
f.event.special[c]=
{
setup:function(){
0===d++&&z.addEventListener(b,j,!0)
},teardown:function(){
0===--d&&z.removeEventListener(b,j,!0)
}
}
});
f.fn.extend({
on:function(b,d,j,e,m){
var n,y;
if("object"==typeof b){
"string"!=typeof d&&(j=j||d,d=c);
for(y in b)this.on(y,d,j,b[y],m);
return this
}null==j&&null==e?(e=d,j=d=c):null==e&&("string"==typeof d?(e=j,j=c):(e=j,j=d,d=c));
if(!1===e)e=g;
else if(!e)return this;
return 1===m&&(n=e,e=function(b){
return f().off(b),n.apply(this,arguments)
},e.guid=n.guid||(n.guid=f.guid++)),this.each(function(){
f.event.add(this,
b,e,j,d)
})
},one:function(b,c,d,j){
return this.on(b,c,d,j,1)
},off:function(b,d,j){
var e,m;
if(b&&b.preventDefault&&b.handleObj)return e=b.handleObj,f(b.delegateTarget).off(e.namespace?e.origType+"."+e.namespace:e.origType,e.selector,e.handler),this;
if("object"==typeof b){
for(m in b)this.off(m,d,b[m]);
return this
}if(!1===d||"function"==typeof d)j=d,d=c;
return!1===j&&(j=g),this.each(function(){
f.event.remove(this,b,j,d)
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
},delegate:function(b,c,d,j){
return this.on(c,b,d,j)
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
b.guid||f.guid++,j=0,e=function(d){
var e=(f._data(this,"lastToggle"+b.guid)||0)%j;
return f._data(this,"lastToggle"+b.guid,e+1),d.preventDefault(),c[e].apply(this,arguments)||!1
};
for(e.guid=d;
j<c.length;
)c[j++].guid=d;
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
var Uc=b,F=function(b,c,d,j){
d=d||[];
c=c||aa;
var f,e,g,m,n=c.nodeType;
if(!b||"string"!=typeof b)return d;
if(1!==n&&9!==n)return[];
g=gb(c);
if(!g&&!j&&(f=Vc.exec(b)))if(m=f[1])if(9===n){
e=c.getElementById(m);
if(!e||!e.parentNode)return d;
if(e.id===m)return d.push(e),d
}else{
if(c.ownerDocument&&
(e=c.ownerDocument.getElementById(m))&&dc(c,e)&&e.id===m)return d.push(e),d
}else{
if(f[2])return Ca.apply(d,Da.call(c.getElementsByTagName(b),0)),d;
if((m=f[3])&&ec&&c.getElementsByClassName)return Ca.apply(d,Da.call(c.getElementsByClassName(m),0)),d
}return yb(b.replace(hb,"$1"),c,d,j,g)
},Oa=function(b){
return function(c){
return"input"===c.nodeName.toLowerCase()&&c.type===b
}
},fc=function(b){
return function(c){
var d=c.nodeName.toLowerCase();
return("input"===d||"button"===d)&&c.type===b
}
},qa=function(b){
return ba(function(c){
return c=
+c,ba(function(d,j){
for(var f,e=b([],d.length,c),g=e.length;
g--;
)d[f=e[g]]&&(d[f]=!(j[f]=d[f]))
})
})
},ib=function(b,c,d){
if(b===c)return d;
for(b=b.nextSibling;
b;
){
if(b===c)return-1;
b=b.nextSibling
}return 1
},kb=function(b,c){
var d,j,f,e,g,m,n;
if(g=gc[M][b])return c?0:g.slice(0);
g=b;
m=[];
for(n=K.preFilter;
g;
){
if(!d||(j=Wc.exec(g)))j&&(g=g.slice(j[0].length)),m.push(f=[]);
d=!1;
if(j=Xc.exec(g))f.push(d=new hc(j.shift())),g=g.slice(d.length),d.type=j[0].replace(hb," ");
for(e in K.filter)(j=jb[e].exec(g))&&
(!n[e]||(j=n[e](j,aa,!0)))&&(f.push(d=new hc(j.shift())),g=g.slice(d.length),d.type=e,d.matches=j);
if(!d)break
}return c?g.length:g?F.error(b):gc(b,m).slice(0)
},Ab=function(b,c,d){
var j=c.dir,f=d&&"parentNode"===c.dir,e=Yc++;
return c.first?function(c,d,e){
for(;
c=c[j];
)if(f||1===c.nodeType)return b(c,d,e)
}:function(c,d,u){
if(u)for(;
c=c[j];
){
if((f||1===c.nodeType)&&b(c,d,u))return c
}else for(var g,s=Pa+" "+e+" ",m=s+zb;
c=c[j];
)if(f||1===c.nodeType){
if((g=c[M])===m)return c.sizset;
if("string"==typeof g&&
0===g.indexOf(s)){
if(c.sizset)return c
}else{
c[M]=m;
if(b(c,d,u))return c.sizset=!0,c;
c.sizset=!1
}
}
}
},Bb=function(b){
return 1<b.length?function(c,d,j){
for(var f=b.length;
f--;
)if(!b[f](c,d,j))return!1;
return!0
}:b[0]
},lb=function(b,c,d,j,f){
for(var e,g=[],m=0,n=b.length,l=null!=c;
m<n;
m++)if(e=b[m])if(!d||d(e,j,f))g.push(e),l&&c.push(m);
return g
},Cb=function(b,c,d,j,f,e){
return j&&!j[M]&&(j=Cb(j)),f&&!f[M]&&(f=Cb(f,e)),ba(function(e,g,m,n){
if(!e||!f){
var l,r,v=[],p=[],P=g.length;
if(!(r=e)){
r=c||"*";
var q=
m.nodeType?[m]:m,t=[];
l=0;
for(var B=q.length;
l<B;
l++)F(r,q[l],t,e);
r=t
}q=b&&(e||!c)?lb(r,v,b,m,n):r;
t=d?f||(e?b:P||j)?[]:g:q;
d&&d(q,t,m,n);
if(j){
r=lb(t,p);
j(r,[],m,n);
for(m=r.length;
m--;
)if(l=r[m])t[p[m]]=!(q[p[m]]=l)
}if(e)for(m=b&&t.length;
m--;
){
if(l=t[m])e[v[m]]=!(g[v[m]]=l)
}else t=lb(t===g?t.splice(P,t.length):t),f?f(null,g,t,n):Ca.apply(g,t)
}
})
},Db=function(b){
var c,d,j,f=b.length,e=K.relative[b[0].type];
d=e||K.relative[" "];
for(var g=e?1:0,m=Ab(function(b){
return b===c
},d,!0),n=Ab(function(b){
return-1<
ic.call(c,b)
},d,!0),l=[function(b,d,j){
return!e&&(j||d!==mb)||((c=d).nodeType?m(b,d,j):n(b,d,j))
}];
g<f;
g++)if(d=K.relative[b[g].type])l=[Ab(Bb(l),d)];
else{
d=K.filter[b[g].type].apply(null,b[g].matches);
if(d[M]){
for(j=++g;
j<f&&!K.relative[b[j].type];
j++);
return Cb(1<g&&Bb(l),1<g&&b.slice(0,g-1).join("").replace(hb,"$1"),d,g<j&&Db(b.slice(g,j)),j<f&&Db(b=b.slice(j)),j<f&&b.join(""))
}l.push(d)
}return Bb(l)
},yb=function(b,c,d,j,f){
var e,g,m,n,l=kb(b);
if(!j&&1===l.length){
g=l[0]=l[0].slice(0);
if(2<g.length&&
"ID"===(m=g[0]).type&&9===c.nodeType&&!f&&K.relative[g[1].type]){
c=K.find.ID(m.matches[0].replace(ra,""),c,f)[0];
if(!c)return d;
b=b.slice(g.shift().length)
}for(e=jb.POS.test(b)?-1:g.length-1;
0<=e;
e--){
m=g[e];
if(K.relative[n=m.type])break;
if(n=K.find[n])if(j=n(m.matches[0].replace(ra,""),Eb.test(g[0].type)&&c.parentNode||c,f)){
g.splice(e,1);
b=j.length&&g.join("");
if(!b)return Ca.apply(d,Da.call(j,0)),d;
break
}
}
}return Fb(b,l)(j,c,f,d,Eb.test(b)),d
},jc=function(){

},zb,Gb,K,nb,gb,dc,Fb,Hb,Qa,mb,kc=!0,
M=("sizcache"+Math.random()).replace(".",""),hc=String,aa=Uc.document,Z=aa.documentElement,Pa=0,Yc=0,Zc=[].pop,Ca=[].push,Da=[].slice,ic=[].indexOf||function(b){
for(var c=0,d=this.length;
c<d;
c++)if(this[c]===b)return c;
return-1
},ba=function(b,c){
return b[M]=null==c||c,b
},Ib=function(){
var b={

},c=[];
return ba(function(d,j){
return c.push(d)>K.cacheLength&&delete b[c.shift()],b[d]=j
},b)
},lc=Ib(),gc=Ib(),mc=Ib(),nc="\\[[\\x20\\t\\r\\n\\f]*((?:\\\\.|[-\\w]|[^\\x00-\\xa0])+)[\\x20\\t\\r\\n\\f]*(?:([*^$|!~]?=)[\\x20\\t\\r\\n\\f]*(?:(['\"])((?:\\\\.|[^\\\\])*?)\\3|("+
"(?:\\\\.|[-\\w]|[^\\x00-\\xa0])+".replace("w","w#")+")|)|)[\\x20\\t\\r\\n\\f]*\\]",Jb=":((?:\\\\.|[-\\w]|[^\\x00-\\xa0])+)(?:\\((?:(['\"])((?:\\\\.|[^\\\\])*?)\\2|([^()[\\]]*|(?:(?:"+nc+")|[^:]|\\\\.)*|.*))\\)|)",hb=/^[\x20\t\r\n\f]+|((?:^|[^\\])(?:\\.)*)[\x20\t\r\n\f]+$/g,Wc=/^[\x20\t\r\n\f]*,[\x20\t\r\n\f]*/,Xc=/^[\x20\t\r\n\f]*([\x20\t\r\n\f>+~])[\x20\t\r\n\f]*/,$c=RegExp(Jb),Vc=/^(?:#([\w\-]+)|(\w+)|\.([\w\-]+))$/,Eb=/[\x20\t\r\n\f]*[+~]/,ad=/h\d/i,bd=/input|select|textarea|button/i,ra=/\\(?!\\)/g,
jb={
ID:/^#((?:\\.|[-\w]|[^\x00-\xa0])+)/,CLASS:/^\.((?:\\.|[-\w]|[^\x00-\xa0])+)/,NAME:/^\[name=['"]?((?:\\.|[-\w]|[^\x00-\xa0])+)['"]?\]/,TAG:RegExp("^("+"(?:\\\\.|[-\\w]|[^\\x00-\\xa0])+".replace("w","w*")+")"),ATTR:RegExp("^"+nc),PSEUDO:RegExp("^"+Jb),POS:/:(even|odd|eq|gt|lt|nth|first|last)(?:\([\x20\t\r\n\f]*((?:-\d)?\d*)[\x20\t\r\n\f]*\)|)(?=[^-]|$)/i,CHILD:RegExp("^:(only|nth|first|last)-child(?:\\([\\x20\\t\\r\\n\\f]*(even|odd|(([+-]|)(\\d*)n|)[\\x20\\t\\r\\n\\f]*(?:([+-]|)[\\x20\\t\\r\\n\\f]*(\\d+)|))[\\x20\\t\\r\\n\\f]*\\)|)",
"i"),needsContext:RegExp("^[\\x20\\t\\r\\n\\f]*[>+~]|:(even|odd|eq|gt|lt|nth|first|last)(?:\\([\\x20\\t\\r\\n\\f]*((?:-\\d)?\\d*)[\\x20\\t\\r\\n\\f]*\\)|)(?=[^-]|$)","i")
},ja=function(b){
var c=aa.createElement("div");
try{
return b(c)
}catch(d){
return!1
}finally{

}
},cd=ja(function(b){
return b.appendChild(aa.createComment("")),!b.getElementsByTagName("*").length
}),dd=ja(function(b){
return b.innerHTML="<a href='#'></a>",b.firstChild&&"undefined"!==typeof b.firstChild.getAttribute&&"#"===b.firstChild.getAttribute("href")
}),
ed=ja(function(b){
b.innerHTML="<select></select>";
b=typeof b.lastChild.getAttribute("multiple");
return"boolean"!==b&&"string"!==b
}),ec=ja(function(b){
return b.innerHTML="<div class='hidden e'></div><div class='hidden'></div>",!b.getElementsByClassName||!b.getElementsByClassName("e").length?!1:(b.lastChild.className="e",2===b.getElementsByClassName("e").length)
}),fd=ja(function(b){
b.id=M+0;
b.innerHTML="<a name='"+M+"'></a><div name='"+M+"'></div>";
Z.insertBefore(b,Z.firstChild);
var c=aa.getElementsByName&&
aa.getElementsByName(M).length===2+aa.getElementsByName(M+0).length;
return Gb=!aa.getElementById(M),Z.removeChild(b),c
});
try{
Da.call(Z.childNodes,0)[0].nodeType
}catch(Pd){
Da=function(b){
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
nb=F.getText=function(b){
var c,d="",j=0;
if(c=b.nodeType)if(1===c||9===c||11===c){
if("string"==typeof b.textContent)return b.textContent;
for(b=b.firstChild;
b;
b=
b.nextSibling)d+=nb(b)
}else{
if(3===c||4===c)return b.nodeValue
}else for(;
c=b[j];
j++)d+=nb(c);
return d
};
gb=F.isXML=function(b){
return(b=b&&(b.ownerDocument||b).documentElement)?"HTML"!==b.nodeName:!1
};
dc=F.contains=Z.contains?function(b,c){
var d=9===b.nodeType?b.documentElement:b,j=c&&c.parentNode;
return b===j||!(!j||!(1===j.nodeType&&d.contains&&d.contains(j)))
}:Z.compareDocumentPosition?function(b,c){
return c&&!!(b.compareDocumentPosition(c)&16)
}:function(b,c){
for(;
c=c.parentNode;
)if(c===b)return!0;

return!1
};
F.attr=function(b,c){
var d,j=gb(b);
return j||(c=c.toLowerCase()),(d=K.attrHandle[c])?d(b):j||ed?b.getAttribute(c):(d=b.getAttributeNode(c),d?"boolean"==typeof b[c]?b[c]?c:null:d.specified?d.value:null:null)
};
K=F.selectors={
cacheLength:50,createPseudo:ba,match:jb,attrHandle:dd?{

}:{
href:function(b){
return b.getAttribute("href",2)
},type:function(b){
return b.getAttribute("type")
}
},find:{
ID:Gb?function(b,c,d){
if("undefined"!==typeof c.getElementById&&!d)return(b=c.getElementById(b))&&b.parentNode?
[b]:[]
}:function(b,c,d){
if("undefined"!==typeof c.getElementById&&!d)return(c=c.getElementById(b))?c.id===b||"undefined"!==typeof c.getAttributeNode&&c.getAttributeNode("id").value===b?[c]:void 0:[]
},TAG:cd?function(b,c){
if("undefined"!==typeof c.getElementsByTagName)return c.getElementsByTagName(b)
}:function(b,c){
var d=c.getElementsByTagName(b);
if("*"===b){
for(var j,f=[],e=0;
j=d[e];
e++)1===j.nodeType&&f.push(j);
return f
}return d
},NAME:fd&&function(b,c){
if("undefined"!==typeof c.getElementsByName)return c.getElementsByName(name)
},
CLASS:ec&&function(b,c,d){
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
return b[1]=b[1].replace(ra,""),b[3]=(b[4]||b[5]||"").replace(ra,""),"~="===b[2]&&(b[3]=" "+b[3]+" "),b.slice(0,4)
},CHILD:function(b){
return b[1]=b[1].toLowerCase(),"nth"===b[1]?(b[2]||F.error(b[0]),b[3]=+(b[3]?b[4]+(b[5]||1):
2*("even"===b[2]||"odd"===b[2])),b[4]=+(b[6]+b[7]||"odd"===b[2])):b[2]&&F.error(b[0]),b
},PSEUDO:function(b){
var c,d;
if(jb.CHILD.test(b[0]))return null;
if(b[3])b[2]=b[3];
else if(c=b[4])$c.test(c)&&(d=kb(c,!0))&&(d=c.indexOf(")",c.length-d)-c.length)&&(c=c.slice(0,d),b[0]=b[0].slice(0,d)),b[2]=c;
return b.slice(0,3)
}
},filter:{
ID:Gb?function(b){
return b=b.replace(ra,""),function(c){
return c.getAttribute("id")===b
}
}:function(b){
return b=b.replace(ra,""),function(c){
return(c="undefined"!==typeof c.getAttributeNode&&
c.getAttributeNode("id"))&&c.value===b
}
},TAG:function(b){
return"*"===b?function(){
return!0
}:(b=b.replace(ra,"").toLowerCase(),function(c){
return c.nodeName&&c.nodeName.toLowerCase()===b
})
},CLASS:function(b){
var c=lc[M][b];
return c||(c=lc(b,RegExp("(^|[\\x20\\t\\r\\n\\f])"+b+"([\\x20\\t\\r\\n\\f]|$)"))),function(b){
return c.test(b.className||"undefined"!==typeof b.getAttribute&&b.getAttribute("class")||"")
}
},ATTR:function(b,c,d){
return function(j){
j=F.attr(j,b);
return null==j?"!="===c:c?(j+="","="===
c?j===d:"!="===c?j!==d:"^="===c?d&&0===j.indexOf(d):"*="===c?d&&-1<j.indexOf(d):"$="===c?d&&j.substr(j.length-d.length)===d:"~="===c?-1<(" "+j+" ").indexOf(d):"|="===c?j===d||j.substr(0,d.length+1)===d+"-":!1):!0
}
},CHILD:function(b,c,d,j){
return"nth"===b?function(b){
var c,f;
c=b.parentNode;
if(1===d&&0===j)return!0;
if(c){
f=0;
for(c=c.firstChild;
c&&!(1===c.nodeType&&(f++,b===c));
c=c.nextSibling);

}return f-=j,f===d||0===f%d&&0<=f/d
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
var d,j=K.pseudos[b]||K.setFilters[b.toLowerCase()]||F.error("unsupported pseudo: "+b);
return j[M]?j(c):1<j.length?(d=[b,b,"",c],K.setFilters.hasOwnProperty(b.toLowerCase())?ba(function(b,d){
for(var f,e=j(b,c),x=e.length;
x--;
)f=ic.call(b,e[x]),b[f]=!(d[f]=e[x])
}):function(b){
return j(b,0,d)
}):j
}
},pseudos:{
not:ba(function(b){
var c=[],d=[],j=Fb(b.replace(hb,"$1"));

return j[M]?ba(function(b,c,d,f){
f=j(b,null,f,[]);
for(var e=b.length;
e--;
)if(d=f[e])b[e]=!(c[e]=d)
}):function(b,f,e){
return c[0]=b,j(c,null,e,d),!d.pop()
}
}),has:ba(function(b){
return function(c){
return 0<F(b,c).length
}
}),contains:ba(function(b){
return function(c){
return-1<(c.textContent||c.innerText||nb(c)).indexOf(b)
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
},radio:Oa("radio"),checkbox:Oa("checkbox"),
file:Oa("file"),password:Oa("password"),image:Oa("image"),submit:fc("submit"),reset:fc("reset"),button:function(b){
var c=b.nodeName.toLowerCase();
return"input"===c&&"button"===b.type||"button"===c
},input:function(b){
return bd.test(b.nodeName)
},focus:function(b){
var c=b.ownerDocument;
return b===c.activeElement&&(!c.hasFocus||c.hasFocus())&&(!!b.type||!!b.href)
},active:function(b){
return b===b.ownerDocument.activeElement
},first:qa(function(){
return[0]
}),last:qa(function(b,c){
return[c-1]
}),eq:qa(function(b,
c,d){
return[0>d?d+c:d]
}),even:qa(function(b,c){
for(var d=0;
d<c;
d+=2)b.push(d);
return b
}),odd:qa(function(b,c){
for(var d=1;
d<c;
d+=2)b.push(d);
return b
}),lt:qa(function(b,c,d){
for(c=0>d?d+c:d;
0<=--c;
)b.push(c);
return b
}),gt:qa(function(b,c,d){
for(d=0>d?d+c:d;
++d<c;
)b.push(d);
return b
})
}
};
Hb=Z.compareDocumentPosition?function(b,c){
return b===c?(Qa=!0,0):(!b.compareDocumentPosition||!c.compareDocumentPosition?b.compareDocumentPosition:b.compareDocumentPosition(c)&4)?-1:1
}:function(b,c){
if(b===c)return Qa=
!0,0;
if(b.sourceIndex&&c.sourceIndex)return b.sourceIndex-c.sourceIndex;
var d,j,f=[],e=[];
d=b.parentNode;
j=c.parentNode;
var g=d;
if(d===j)return ib(b,c);
if(!d)return-1;
if(!j)return 1;
for(;
g;
)f.unshift(g),g=g.parentNode;
for(g=j;
g;
)e.unshift(g),g=g.parentNode;
d=f.length;
j=e.length;
for(g=0;
g<d&&g<j;
g++)if(f[g]!==e[g])return ib(f[g],e[g]);
return g===d?ib(b,e[g],-1):ib(f[g],c,1)
};
[0,0].sort(Hb);
kc=!Qa;
F.uniqueSort=function(b){
var c,d=1;
Qa=kc;
b.sort(Hb);
if(Qa)for(;
c=b[d];
d++)c===b[d-1]&&b.splice(d--,1);

return b
};
F.error=function(b){
throw Error("Syntax error, unrecognized expression: "+b);

};
Fb=F.compile=function(b,c){
var d,j=[],f=[],e=mc[M][b];
if(!e){
c||(c=kb(b));
for(d=c.length;
d--;
)e=Db(c[d]),e[M]?j.push(e):f.push(e);
var g=0<j.length,m=0<f.length,n=function(b,c,d,e,x){
var u,s,l=[],r=0,v="0",p=b&&[],q=null!=x,t=mb,P=b||m&&K.find.TAG("*",x&&c.parentNode||c),B=Pa+=null==t?1:Math.E;
for(q&&(mb=c!==aa&&c,zb=n.el);
null!=(x=P[v]);
v++){
if(m&&x){
for(u=0;
s=f[u];
u++)if(s(x,c,d)){
e.push(x);
break
}q&&(Pa=B,zb=
++n.el)
}g&&((x=!s&&x)&&r--,b&&p.push(x))
}r+=v;
if(g&&v!==r){
for(u=0;
s=j[u];
u++)s(p,l,c,d);
if(b){
if(0<r)for(;
v--;
)!p[v]&&!l[v]&&(l[v]=Zc.call(e));
l=lb(l)
}Ca.apply(e,l);
q&&!b&&0<l.length&&1<r+j.length&&F.uniqueSort(e)
}return q&&(Pa=B,mb=t),p
};
d=(n.el=0,g?ba(n):n);
e=mc(b,d)
}return e
};
if(aa.querySelectorAll){
var oc,gd=yb,hd=/'|\\/g,id=/\=[\x20\t\r\n\f]*([^'"\]]*)[\x20\t\r\n\f]*\]/g,fa=[":focus"],ob=[":active",":focus"],pb=Z.matchesSelector||Z.mozMatchesSelector||Z.webkitMatchesSelector||Z.oMatchesSelector||
Z.msMatchesSelector;
ja(function(b){
b.innerHTML="<select><option selected=''></option></select>";
b.querySelectorAll("[selected]").length||fa.push("\\[[\\x20\\t\\r\\n\\f]*(?:checked|disabled|ismap|multiple|readonly|selected|value)");
b.querySelectorAll(":checked").length||fa.push(":checked")
});
ja(function(b){
b.innerHTML="<p test=''></p>";
b.querySelectorAll("[test^='']").length&&fa.push("[*^$]=[\\x20\\t\\r\\n\\f]*(?:\"\"|'')");
b.innerHTML="<input type='hidden'/>";
b.querySelectorAll(":enabled").length||
fa.push(":enabled",":disabled")
});
fa=RegExp(fa.join("|"));
yb=function(b,c,d,j,f){
if(!j&&!f&&(!fa||!fa.test(b))){
var e,g,m=!0,n=M;
g=c;
e=9===c.nodeType&&b;
if(1===c.nodeType&&"object"!==c.nodeName.toLowerCase()){
e=kb(b);
(m=c.getAttribute("id"))?n=m.replace(hd,"\\$&"):c.setAttribute("id",n);
n="[id='"+n+"'] ";
for(g=e.length;
g--;
)e[g]=n+e[g].join("");
g=Eb.test(b)&&c.parentNode||c;
e=e.join(",")
}if(e)try{
return Ca.apply(d,Da.call(g.querySelectorAll(e),0)),d
}catch(l){

}finally{
m||c.removeAttribute("id")
}
}return gd(b,
c,d,j,f)
};
pb&&(ja(function(b){
oc=pb.call(b,"div");
try{
pb.call(b,"[test!='']:sizzle"),ob.push("!=",Jb)
}catch(c){

}
}),ob=RegExp(ob.join("|")),F.matchesSelector=function(b,c){
c=c.replace(id,"='$1']");
if(!gb(b)&&!ob.test(c)&&(!fa||!fa.test(c)))try{
var d=pb.call(b,c);
if(d||oc||b.document&&11!==b.document.nodeType)return d
}catch(j){

}return 0<F(c,null,null,[b]).length
})
}K.pseudos.nth=K.pseudos.eq;
K.filters=jc.prototype=K.pseudos;
K.setFilters=new jc;
F.attr=f.attr;
f.find=F;
f.expr=F.selectors;
f.expr[":"]=f.expr.pseudos;

f.unique=F.uniqueSort;
f.text=F.getText;
f.isXMLDoc=F.isXML;
f.contains=F.contains;
var jd=/Until$/,kd=/^(?:parents|prev(?:Until|All))/,Hc=/^.[^:#\[\.,]*$/,pc=f.expr.match.needsContext,ld={
children:!0,contents:!0,next:!0,prev:!0
};
f.fn.extend({
find:function(b){
var c,d,j,e,g,m,n=this;
if("string"!=typeof b)return f(b).filter(function(){
c=0;
for(d=n.length;
c<d;
c++)if(f.contains(n[c],this))return!0
});
m=this.pushStack("","find",b);
c=0;
for(d=this.length;
c<d;
c++)if(j=m.length,f.find(b,this[c],m),0<c)for(e=j;
e<
m.length;
e++)for(g=0;
g<j;
g++)if(m[g]===m[e]){
m.splice(e--,1);
break
}return m
},has:function(b){
var c,d=f(b,this),j=d.length;
return this.filter(function(){
for(c=0;
c<j;
c++)if(f.contains(this,d[c]))return!0
})
},not:function(b){
return this.pushStack(j(this,b,!1),"not",b)
},filter:function(b){
return this.pushStack(j(this,b,!0),"filter",b)
},is:function(b){
return!!b&&("string"==typeof b?pc.test(b)?0<=f(b,this.context).index(this[0]):0<f.filter(b,this).length:0<this.filter(b).length)
},closest:function(b,c){
for(var d,
j=0,e=this.length,g=[],m=pc.test(b)||"string"!=typeof b?f(b,c||this.context):0;
j<e;
j++)for(d=this[j];
d&&d.ownerDocument&&d!==c&&11!==d.nodeType;
){
if(m?-1<m.index(d):f.find.matchesSelector(d,b)){
g.push(d);
break
}d=d.parentNode
}return g=1<g.length?f.unique(g):g,this.pushStack(g,"closest",b)
},index:function(b){
return b?"string"==typeof b?f.inArray(this[0],f(b)):f.inArray(b.jquery?b[0]:b,this):this[0]&&this[0].parentNode?this.prevAll().length:-1
},add:function(b,c){
var d="string"==typeof b?f(b,c):f.makeArray(b&&
b.nodeType?[b]:b),j=f.merge(this.get(),d);
return this.pushStack(t(d[0])||t(j[0])?j:f.unique(j))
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
return p(b,"nextSibling")
},prev:function(b){
return p(b,"previousSibling")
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
f.fn[b]=function(d,j){
var e=f.map(this,c,d);
return jd.test(b)||
(j=d),j&&"string"==typeof j&&(e=f.filter(j,e)),e=1<this.length&&!ld[b]?f.unique(e):e,1<this.length&&kd.test(b)&&(e=e.reverse()),this.pushStack(e,b,Y.call(arguments).join(","))
}
});
f.extend({
filter:function(b,c,d){
return d&&(b=":not("+b+")"),1===c.length?f.find.matchesSelector(c[0],b)?[c[0]]:[]:f.find.matches(b,c)
},dir:function(b,d,j){
var e=[];
for(b=b[d];
b&&9!==b.nodeType&&(j===c||1!==b.nodeType||!f(b).is(j));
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
var Qb="abbr|article|aside|audio|bdi|canvas|data|datalist|details|figcaption|figure|footer|header|hgroup|mark|meter|nav|output|progress|section|summary|time|video",md=/ jQuery\d+="(?:null|\d+)"/g,Kb=/^\s+/,qc=/<(?!area|br|col|embed|hr|img|input|link|meta|param)(([\w:]+)[^>]*)\/>/gi,rc=/<([\w:]+)/,nd=/<tbody/i,od=/<|&#?\w+;
/,pd=/<(?:script|style|link)/i,qd=/<(?:script|object|embed|option|style)/i,Lb=RegExp("<(?:"+Qb+")[\\s/>]","i"),Rb=/^(?:checkbox|radio)$/,
sc=/checked\s*(?:[^=]|=\s*.checked.)/i,rd=/\/(java|ecma)script/i,sd=/^\s*<!(?:\[CDATA\[|\-\-)|[\]\-]{
2
}>\s*$/g,U={
option:[1,"<select multiple='multiple'>","</select>"],legend:[1,"<fieldset>","</fieldset>"],thead:[1,"<table>","</table>"],tr:[2,"<table><tbody>","</tbody></table>"],td:[3,"<table><tbody><tr>","</tr></tbody></table>"],col:[2,"<table><tbody></tbody><colgroup>","</colgroup></table>"],area:[1,"<map>","</map>"],_default:[0,"",""]
},tc=m(z),Mb=tc.appendChild(z.createElement("div"));
U.optgroup=
U.option;
U.tbody=U.tfoot=U.colgroup=U.caption=U.thead;
U.th=U.td;
f.support.htmlSerialize||(U._default=[1,"X<div>","</div>"]);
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
if(!t(this[0]))return this.domManip(arguments,!1,function(b){
this.parentNode.insertBefore(b,this)
});
if(arguments.length){
var b=f.clean(arguments);
return this.pushStack(f.merge(b,
this),"before",this.selector)
}
},after:function(){
if(!t(this[0]))return this.domManip(arguments,!1,function(b){
this.parentNode.insertBefore(b,this.nextSibling)
});
if(arguments.length){
var b=f.clean(arguments);
return this.pushStack(f.merge(this,b),"after",this.selector)
}
},remove:function(b,c){
for(var d,j=0;
null!=(d=this[j]);
j++)if(!b||f.filter(b,[d]).length)!c&&1===d.nodeType&&(f.cleanData(d.getElementsByTagName("*")),f.cleanData([d])),d.parentNode&&d.parentNode.removeChild(d);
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

},j=0,e=this.length;
if(b===c)return 1===d.nodeType?d.innerHTML.replace(md,""):c;
if("string"==typeof b&&!pd.test(b)&&(f.support.htmlSerialize||!Lb.test(b))&&(f.support.leadingWhitespace||!Kb.test(b))&&
!U[(rc.exec(b)||["",""])[1].toLowerCase()]){
b=b.replace(qc,"<$1></$2>");
try{
for(;
j<e;
j++)d=this[j]||{

},1===d.nodeType&&(f.cleanData(d.getElementsByTagName("*")),d.innerHTML=b);
d=0
}catch(g){

}
}d&&this.empty().append(b)
},null,b,arguments.length)
},replaceWith:function(b){
return t(this[0])?this.length?this.pushStack(f(f.isFunction(b)?b():b),"replaceWith",b):this:f.isFunction(b)?this.each(function(c){
var d=f(this),j=d.html();
d.replaceWith(b.call(this,c,j))
}):("string"!=typeof b&&(b=f(b).detach()),this.each(function(){
var c=
this.nextSibling,d=this.parentNode;
f(this).remove();
c?f(c).before(b):f(d).append(b)
}))
},detach:function(b){
return this.remove(b,!0)
},domManip:function(b,d,j){
b=[].concat.apply([],b);
var e,g,m,n=0,l=b[0],r=[],v=this.length;
if(!f.support.checkClone&&1<v&&"string"==typeof l&&sc.test(l))return this.each(function(){
f(this).domManip(b,d,j)
});
if(f.isFunction(l))return this.each(function(e){
var g=f(this);
b[0]=l.call(this,e,d?g.html():c);
g.domManip(b,d,j)
});
if(this[0]){
e=f.buildFragment(b,this,r);
m=e.fragment;

g=m.firstChild;
1===m.childNodes.length&&(m=g);
if(g){
d=d&&f.nodeName(g,"tr");
for(e=e.cacheable||v-1;
n<v;
n++)j.call(d&&f.nodeName(this[n],"table")?this[n].getElementsByTagName("tbody")[0]||this[n].appendChild(this[n].ownerDocument.createElement("tbody")):this[n],n===e?m:f.clone(m,!0,!0))
}m=g=null;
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
f.buildFragment=function(b,d,j){
var e,g,m,n=b[0];
return d=d||z,d=!d.nodeType&&d[0]||d,d=d.ownerDocument||d,1===b.length&&"string"==typeof n&&512>n.length&&d===z&&"<"===n.charAt(0)&&!qd.test(n)&&(f.support.checkClone||!sc.test(n))&&(f.support.html5Clone||!Lb.test(n))&&(g=!0,e=f.fragments[n],m=e!==c),e||(e=d.createDocumentFragment(),f.clean(b,d,e,j),g&&(f.fragments[n]=m&&e)),{
fragment:e,cacheable:g
}
};
f.fragments={

};
f.each({
appendTo:"append",
prependTo:"prepend",insertBefore:"before",insertAfter:"after",replaceAll:"replaceWith"
},function(b,c){
f.fn[b]=function(d){
var j,e=0,g=[];
d=f(d);
var m=d.length;
j=1===this.length&&this[0].parentNode;
if((null==j||j&&11===j.nodeType&&1===j.childNodes.length)&&1===m)return d[c](this[0]),this;
for(;
e<m;
e++)j=(0<e?this.clone(!0):this).get(),f(d[e])[c](j),g=g.concat(j);
return this.pushStack(g,b,d.selector)
}
});
f.extend({
clone:function(b,c,d){
var j,e,g,m;
f.support.html5Clone||f.isXMLDoc(b)||!Lb.test("<"+b.nodeName+
">")?m=b.cloneNode(!0):(Mb.innerHTML=b.outerHTML,Mb.removeChild(m=Mb.firstChild));
if((!f.support.noCloneEvent||!f.support.noCloneChecked)&&(1===b.nodeType||11===b.nodeType)&&!f.isXMLDoc(b)){
r(b,m);
j=v(b);
e=v(m);
for(g=0;
j[g];
++g)e[g]&&r(j[g],e[g])
}if(c&&(n(b,m),d)){
j=v(b);
e=v(m);
for(g=0;
j[g];
++g)n(j[g],e[g])
}return m
},clean:function(b,c,d,j){
var e,g,n,l,r,v,p,t=c===z&&tc,B=[];
if(!c||"undefined"==typeof c.createDocumentFragment)c=z;
for(e=0;
null!=(n=b[e]);
e++)if("number"==typeof n&&(n+=""),n){
if("string"==
typeof n)if(od.test(n)){
t=t||m(c);
v=c.createElement("div");
t.appendChild(v);
n=n.replace(qc,"<$1></$2>");
g=(rc.exec(n)||["",""])[1].toLowerCase();
l=U[g]||U._default;
r=l[0];
for(v.innerHTML=l[1]+n+l[2];
r--;
)v=v.lastChild;
if(!f.support.tbody){
r=nd.test(n);
l="table"===g&&!r?v.firstChild&&v.firstChild.childNodes:"<table>"===l[1]&&!r?v.childNodes:[];
for(g=l.length-1;
0<=g;
--g)f.nodeName(l[g],"tbody")&&!l[g].childNodes.length&&l[g].parentNode.removeChild(l[g])
}!f.support.leadingWhitespace&&Kb.test(n)&&v.insertBefore(c.createTextNode(Kb.exec(n)[0]),
v.firstChild);
n=v.childNodes;
v.parentNode.removeChild(v)
}else n=c.createTextNode(n);
n.nodeType?B.push(n):f.merge(B,n)
}v&&(n=v=t=null);
if(!f.support.appendChecked)for(e=0;
null!=(n=B[e]);
e++)f.nodeName(n,"input")?q(n):"undefined"!=typeof n.getElementsByTagName&&f.grep(n.getElementsByTagName("input"),q);
if(d){
b=function(b){
if(!b.type||rd.test(b.type))return j?j.push(b.parentNode?b.parentNode.removeChild(b):b):d.appendChild(b)
};
for(e=0;
null!=(n=B[e]);
e++)if(!f.nodeName(n,"script")||!b(n))d.appendChild(n),
"undefined"!=typeof n.getElementsByTagName&&(p=f.grep(f.merge([],n.getElementsByTagName("script")),b),B.splice.apply(B,[e+1,0].concat(p)),e+=p.length)
}return B
},cleanData:function(b,c){
for(var d,j,e,g,m=0,n=f.expando,l=f.cache,r=f.support.deleteExpando,v=f.event.special;
null!=(e=b[m]);
m++)if(c||f.acceptData(e))if(d=(j=e[n])&&l[j]){
if(d.events)for(g in d.events)v[g]?f.event.remove(e,g):f.removeEvent(e,g,d.handle);
l[j]&&(delete l[j],r?delete e[n]:e.removeAttribute?e.removeAttribute(n):e[n]=null,f.deletedIds.push(j))
}
}
});

var qb,ka;
f.uaMatch=function(b){
b=b.toLowerCase();
b=/(chrome)[ \/]([\w.]+)/.exec(b)||/(webkit)[ \/]([\w.]+)/.exec(b)||/(opera)(?:.*version|)[ \/]([\w.]+)/.exec(b)||/(msie) ([\w.]+)/.exec(b)||0>b.indexOf("compatible")&&/(mozilla)(?:.*? rv:([\w.]+)|)/.exec(b)||[];
return{
browser:b[1]||"",version:b[2]||"0"
}
};
qb=f.uaMatch(Ha.userAgent);
ka={

};
qb.browser&&(ka[qb.browser]=!0,ka.version=qb.version);
ka.chrome?ka.webkit=!0:ka.webkit&&(ka.safari=!0);
f.browser=ka;
f.sub=function(){
function b(c,d){
return new b.fn.init(c,
d)
}f.extend(!0,b,this);
b.superclass=this;
b.fn=b.prototype=this();
b.fn.constructor=b;
b.sub=this.sub;
b.fn.init=function(d,j){
return j&&j instanceof f&&!(j instanceof b)&&(j=b(j)),f.fn.init.call(this,d,j,c)
};
b.fn.init.prototype=b.fn;
var c=b(z);
return b
};
var Q,ta,ua,Nb=/alpha\([^)]*\)/i,td=/opacity=([^)]*)/,ud=/^(top|right|bottom|left)$/,vd=/^(none|table(?!-c[ea]).+)/,uc=/^margin/,Ic=RegExp("^("+na+")(.*)$","i"),Ra=RegExp("^("+na+")(?!px)[a-z%]+$","i"),wd=RegExp("^([-+])=("+na+")","i"),tb={

},xd={
position:"absolute",
visibility:"hidden",display:"block"
},vc={
letterSpacing:0,fontWeight:400
},la=["Top","Right","Bottom","Left"],Sb=["Webkit","O","Moz","ms"],yd=f.fn.toggle;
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
return f.isFunction(b)&&f.isFunction(c)?yd.apply(this,arguments):this.each(function(){
(d?b:D(this))?f(this).show():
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
},style:function(b,d,j,e){
if(b&&!(3===b.nodeType||8===b.nodeType||!b.style)){
var g,m,n,l=f.camelCase(d),r=b.style;
d=f.cssProps[l]||(f.cssProps[l]=B(r,l));
n=f.cssHooks[d]||f.cssHooks[l];
if(j===c)return n&&"get"in n&&(g=n.get(b,
!1,e))!==c?g:r[d];
m=typeof j;
"string"===m&&(g=wd.exec(j))&&(j=(g[1]+1)*g[2]+parseFloat(f.css(b,d)),m="number");
if(!(null==j||"number"===m&&isNaN(j)))if("number"===m&&!f.cssNumber[l]&&(j+="px"),!n||!("set"in n)||(j=n.set(b,j,e))!==c)try{
r[d]=j
}catch(v){

}
}
},css:function(b,d,j,e){
var g,m,n,l=f.camelCase(d);
return d=f.cssProps[l]||(f.cssProps[l]=B(b.style,l)),n=f.cssHooks[d]||f.cssHooks[l],n&&"get"in n&&(g=n.get(b,!0,e)),g===c&&(g=Q(b,d)),"normal"===g&&d in vc&&(g=vc[d]),j||e!==c?(m=parseFloat(g),j||
f.isNumeric(m)?m||0:g):g
},swap:function(b,c,d){
var j,e={

};
for(j in c)e[j]=b.style[j],b.style[j]=c[j];
d=d.call(b);
for(j in c)b.style[j]=e[j];
return d
}
});
b.getComputedStyle?Q=function(c,d){
var j,e,g,m,n=b.getComputedStyle(c,null),l=c.style;
return n&&(j=n[d],""===j&&!f.contains(c.ownerDocument,c)&&(j=f.style(c,d)),Ra.test(j)&&uc.test(d)&&(e=l.width,g=l.minWidth,m=l.maxWidth,l.minWidth=l.maxWidth=l.width=j,j=n.width,l.width=e,l.minWidth=g,l.maxWidth=m)),j
}:z.documentElement.currentStyle&&(Q=function(b,
c){
var d,j,e=b.currentStyle&&b.currentStyle[c],f=b.style;
return null==e&&f&&f[c]&&(e=f[c]),Ra.test(e)&&!ud.test(c)&&(d=f.left,j=b.runtimeStyle&&b.runtimeStyle.left,j&&(b.runtimeStyle.left=b.currentStyle.left),f.left="fontSize"===c?"1em":e,e=f.pixelLeft+"px",f.left=d,j&&(b.runtimeStyle.left=j)),""===e?"auto":e
});
f.each(["height","width"],function(b,c){
f.cssHooks[c]={
get:function(b,d,j){
if(d)return 0===b.offsetWidth&&vd.test(Q(b,"display"))?f.swap(b,xd,function(){
return T(b,c,j)
}):T(b,c,j)
},set:function(b,
d,j){
return E(b,d,j?A(b,c,j,f.support.boxSizing&&"border-box"===f.css(b,"boxSizing")):0)
}
}
});
f.support.opacity||(f.cssHooks.opacity={
get:function(b,c){
return td.test((c&&b.currentStyle?b.currentStyle.filter:b.style.filter)||"")?0.01*parseFloat(RegExp.$1)+"":c?"1":""
},set:function(b,c){
var d=b.style,j=b.currentStyle,e=f.isNumeric(c)?"alpha(opacity="+100*c+")":"",g=j&&j.filter||d.filter||"";
d.zoom=1;
if(!(1<=c&&""===f.trim(g.replace(Nb,""))&&d.removeAttribute&&(d.removeAttribute("filter"),j&&!j.filter)))d.filter=
Nb.test(g)?g.replace(Nb,e):g+" "+e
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
var j=Q(b,c);
return Ra.test(j)?f(b).position()[c]+"px":j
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
var j="string"==typeof d?d.split(" "):[d],e={

};
for(d=0;
4>d;
d++)e[b+la[d]+c]=j[d]||j[d-2]||j[0];
return e
}
};
uc.test(b)||(f.cssHooks[b+c].set=E)
});
var zd=/%20/g,Jc=/\[\]$/,wc=/\r?\n/g,Ad=/^(?:color|date|datetime|datetime-local|email|hidden|month|number|password|range|search|tel|text|time|url|week)$/i,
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
name:c.name,value:b.replace(wc,"\r\n")
}
}):{
name:c.name,value:d.replace(wc,"\r\n")
}
}).get()
}
});

f.param=function(b,d){
var j,e=[],g=function(b,c){
c=f.isFunction(c)?c():null==c?"":c;
e[e.length]=encodeURIComponent(b)+"="+encodeURIComponent(c)
};
d===c&&(d=f.ajaxSettings&&f.ajaxSettings.traditional);
if(f.isArray(b)||b.jquery&&!f.isPlainObject(b))f.each(b,function(){
g(this.name,this.value)
});
else for(j in b)I(j,b[j],d,g);
return e.join("&").replace(zd,"+")
};
var Ea,sa,Cd=/#.*$/,Dd=/^(.*?):[ \t]*([^\r\n]*)\r?$/mg,Ed=/^(?:GET|HEAD)$/,Fd=/^\/\//,xc=/\?/,Gd=/<script\b[^<]*(?:(?!<\/script>)<[^<]*)*<\/script>/gi,
Hd=/([?&])_=[^&]*/,yc=/^([\w\+\.\-]+:)(?:\/\/([^\/?#:]*)(?::(\d+)|)|)/,zc=f.fn.load,ub={

},Ac={

},Bc=["*/"]+["*"];
try{
sa=za.href
}catch(Qd){
sa=z.createElement("a"),sa.href="",sa=sa.href
}Ea=yc.exec(sa.toLowerCase())||[];
f.fn.load=function(b,d,j){
if("string"!=typeof b&&zc)return zc.apply(this,arguments);
if(!this.length)return this;
var e,g,m,n=this,l=b.indexOf(" ");
return 0<=l&&(e=b.slice(l,b.length),b=b.slice(0,l)),f.isFunction(d)?(j=d,d=c):d&&"object"==typeof d&&(g="POST"),f.ajax({
url:b,type:g,dataType:"html",
data:d,complete:function(b,c){
j&&n.each(j,m||[b.responseText,c,b])
}
}).done(function(b){
m=arguments;
n.html(e?f("<div>").append(b.replace(Gd,"")).find(e):b)
}),this
};
f.each("ajaxStart ajaxStop ajaxComplete ajaxError ajaxSuccess ajaxSend".split(" "),function(b,c){
f.fn[c]=function(b){
return this.on(c,b)
}
});
f.each(["get","post"],function(b,d){
f[d]=function(b,j,e,g){
return f.isFunction(j)&&(g=g||e,e=j,j=c),f.ajax({
type:d,url:b,data:j,success:e,dataType:g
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
return c?da(b,f.ajaxSettings):(c=b,b=f.ajaxSettings),da(b,c),b
},ajaxSettings:{
url:sa,isLocal:/^(?:about|app|app\-storage|.+\-extension|file|res|widget):$/.test(Ea[1]),global:!0,type:"GET",contentType:"application/x-www-form-urlencoded;
 charset=UTF-8",processData:!0,async:!0,accepts:{
xml:"application/xml, text/xml",html:"text/html",text:"text/plain",json:"application/json, text/javascript","*":Bc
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
},ajaxPrefilter:ma(ub),ajaxTransport:ma(Ac),ajax:function(b,d){
function j(b,d,m,r){
var x,u,p,s,P,A=d;
if(2!==F){
F=2;
l&&clearTimeout(l);
n=c;
g=r||"";
H.readyState=0<b?4:0;
if(m){
s=q;
r=H;
var C,R,ga,J,K=s.contents,I=s.dataTypes,L=s.responseFields;
for(R in L)R in m&&(r[L[R]]=m[R]);
for(;
"*"===I[0];
)I.shift(),
C===c&&(C=s.mimeType||r.getResponseHeader("content-type"));
if(C)for(R in K)if(K[R]&&K[R].test(C)){
I.unshift(R);
break
}if(I[0]in m)ga=I[0];
else{
for(R in m){
if(!I[0]||s.converters[R+" "+I[0]]){
ga=R;
break
}J||(J=R)
}ga=ga||J
}s=m=ga?(ga!==I[0]&&I.unshift(ga),m[ga]):void 0
}if(200<=b&&300>b||304===b)if(q.ifModified&&(P=H.getResponseHeader("Last-Modified"),P&&(f.lastModified[e]=P),P=H.getResponseHeader("Etag"),P&&(f.etag[e]=P)),304===b)A="notmodified",x=!0;
else{
var G;
a:{
x=q;
u=s;
var M,A=x.dataTypes.slice();

m=A[0];
C={

};
R=0;
x.dataFilter&&(u=x.dataFilter(u,x.dataType));
if(A[1])for(G in x.converters)C[G.toLowerCase()]=x.converters[G];
for(;
p=A[++R];
)if("*"!==p){
if("*"!==m&&m!==p){
G=C[m+" "+p]||C["* "+p];
if(!G)for(M in C)if(P=M.split(" "),P[1]===p&&(G=C[m+" "+P[0]]||C["* "+P[0]])){
!0===G?G=C[M]:!0!==C[M]&&(p=P[0],A.splice(R--,0,p));
break
}if(!0!==G)if(G&&x["throws"])u=G(u);
else try{
u=G(u)
}catch(N){
G={
state:"parsererror",error:G?N:"No conversion from "+m+" to "+p
};
break a
}
}m=p
}G={
state:"success",data:u
}
}x=
G;
A=x.state;
u=x.data;
p=x.error;
x=!p
}else if(p=A,!A||b)A="error",0>b&&(b=0);
H.status=b;
H.statusText=(d||A)+"";
x?z.resolveWith(t,[u,A,H]):z.rejectWith(t,[H,A,p]);
H.statusCode(E);
E=c;
v&&B.trigger("ajax"+(x?"Success":"Error"),[H,q,x?u:p]);
D.fireWith(t,[H,A]);
v&&(B.trigger("ajaxComplete",[H,q]),--f.active||f.event.trigger("ajaxStop"))
}
}"object"==typeof b&&(d=b,b=c);
d=d||{

};
var e,g,m,n,l,r,v,p,q=f.ajaxSetup({

},d),t=q.context||q,B=t!==q&&(t.nodeType||t instanceof f)?f(t):f.event,z=f.Deferred(),D=f.Callbacks("once memory"),
E=q.statusCode||{

},A={

},C={

},F=0,J="canceled",H={
readyState:0,setRequestHeader:function(b,c){
if(!F){
var d=b.toLowerCase();
b=C[d]=C[d]||b;
A[b]=c
}return this
},getAllResponseHeaders:function(){
return 2===F?g:null
},getResponseHeader:function(b){
var d;
if(2===F){
if(!m)for(m={

};
d=Dd.exec(g);
)m[d[1].toLowerCase()]=d[2];
d=m[b.toLowerCase()]
}return d===c?null:d
},overrideMimeType:function(b){
return F||(q.mimeType=b),this
},abort:function(b){
return b=b||J,n&&n.abort(b),j(0,b),this
}
};
z.promise(H);
H.success=H.done;

H.error=H.fail;
H.complete=D.add;
H.statusCode=function(b){
if(b){
var c;
if(2>F)for(c in b)E[c]=[E[c],b[c]];
else c=b[H.status],H.always(c)
}return this
};
q.url=((b||q.url)+"").replace(Cd,"").replace(Fd,Ea[1]+"//");
q.dataTypes=f.trim(q.dataType||"*").toLowerCase().split(ca);
null==q.crossDomain&&(r=yc.exec(q.url.toLowerCase())||!1,q.crossDomain=r&&r.join(":")+(r[3]?"":"http:"===r[1]?80:443)!==Ea.join(":")+(Ea[3]?"":"http:"===Ea[1]?80:443));
q.data&&q.processData&&"string"!=typeof q.data&&(q.data=f.param(q.data,
q.traditional));
W(ub,q,d,H);
if(2===F)return H;
v=q.global;
q.type=q.type.toUpperCase();
q.hasContent=!Ed.test(q.type);
v&&0===f.active++&&f.event.trigger("ajaxStart");
if(!q.hasContent&&(q.data&&(q.url+=(xc.test(q.url)?"&":"?")+q.data,delete q.data),e=q.url,!1===q.cache)){
r=f.now();
var K=q.url.replace(Hd,"$1_="+r);
q.url=K+(K===q.url?(xc.test(q.url)?"&":"?")+"_="+r:"")
}(q.data&&q.hasContent&&!1!==q.contentType||d.contentType)&&H.setRequestHeader("Content-Type",q.contentType);
q.ifModified&&(e=e||q.url,f.lastModified[e]&&
H.setRequestHeader("If-Modified-Since",f.lastModified[e]),f.etag[e]&&H.setRequestHeader("If-None-Match",f.etag[e]));
H.setRequestHeader("Accept",q.dataTypes[0]&&q.accepts[q.dataTypes[0]]?q.accepts[q.dataTypes[0]]+("*"!==q.dataTypes[0]?", "+Bc+";
 q=0.01":""):q.accepts["*"]);
for(p in q.headers)H.setRequestHeader(p,q.headers[p]);
if(!q.beforeSend||!1!==q.beforeSend.call(t,H,q)&&2!==F){
J="abort";
for(p in{
success:1,error:1,complete:1
})H[p](q[p]);
if(n=W(Ac,q,d,H)){
H.readyState=1;
v&&B.trigger("ajaxSend",[H,
q]);
q.async&&0<q.timeout&&(l=setTimeout(function(){
H.abort("timeout")
},q.timeout));
try{
F=1,n.send(A,j)
}catch(I){
if(2>F)j(-1,I);
else throw I;

}
}else j(-1,"No Transport");
return H
}return H.abort()
},active:0,lastModified:{

},etag:{

}
});
var Cc=[],Id=/\?/,rb=/(=)\?(?=&|$)|\?\?/,Jd=f.now();
f.ajaxSetup({
jsonp:"callback",jsonpCallback:function(){
var b=Cc.pop()||f.expando+"_"+Jd++;
return this[b]=!0,b
}
});
f.ajaxPrefilter("json jsonp",function(d,j,e){
var g,m,n,l=d.data,r=d.url,v=!1!==d.jsonp,q=v&&rb.test(r),p=v&&
!q&&"string"==typeof l&&!(d.contentType||"").indexOf("application/x-www-form-urlencoded")&&rb.test(l);
if("jsonp"===d.dataTypes[0]||q||p)return g=d.jsonpCallback=f.isFunction(d.jsonpCallback)?d.jsonpCallback():d.jsonpCallback,m=b[g],q?d.url=r.replace(rb,"$1"+g):p?d.data=l.replace(rb,"$1"+g):v&&(d.url+=(Id.test(r)?"&":"?")+d.jsonp+"="+g),d.converters["script json"]=function(){
return n||f.error(g+" was not called"),n[0]
},d.dataTypes[0]="json",b[g]=function(){
n=arguments
},e.always(function(){
b[g]=m;
d[g]&&
(d.jsonpCallback=j.jsonpCallback,Cc.push(g));
n&&f.isFunction(m)&&m(n[0]);
n=m=c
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
var d,j=z.head||
z.getElementsByTagName("head")[0]||z.documentElement;
return{
send:function(e,f){
d=z.createElement("script");
d.async="async";
b.scriptCharset&&(d.charset=b.scriptCharset);
d.src=b.url;
d.onload=d.onreadystatechange=function(b,e){
if(e||!d.readyState||/loaded|complete/.test(d.readyState))d.onload=d.onreadystatechange=null,j&&d.parentNode&&j.removeChild(d),d=c,e||f(200,"success")
};
j.insertBefore(d,j.firstChild)
},abort:function(){
d&&d.onload(0,1)
}
}
}
});
var Fa,Ob=b.ActiveXObject?function(){
for(var b in Fa)Fa[b](0,
1)
}:!1,Kd=0;
f.ajaxSettings.xhr=b.ActiveXObject?function(){
var c;
if(!(c=!this.isLocal&&va()))a:{
try{
c=new b.ActiveXObject("Microsoft.XMLHTTP");
break a
}catch(d){

}c=void 0
}return c
}:va;
var Pb=f.ajaxSettings.xhr();
f.extend(f.support,{
ajax:!!Pb,cors:!!Pb&&"withCredentials"in Pb
});
f.support.ajax&&f.ajaxTransport(function(d){
if(!d.crossDomain||f.support.cors){
var j;
return{
send:function(e,g){
var m,n,l=d.xhr();
d.username?l.open(d.type,d.url,d.async,d.username,d.password):l.open(d.type,d.url,d.async);
if(d.xhrFields)for(n in d.xhrFields)l[n]=
d.xhrFields[n];
d.mimeType&&l.overrideMimeType&&l.overrideMimeType(d.mimeType);
!d.crossDomain&&!e["X-Requested-With"]&&(e["X-Requested-With"]="XMLHttpRequest");
try{
for(n in e)l.setRequestHeader(n,e[n])
}catch(r){

}l.send(d.hasContent&&d.data||null);
j=function(b,e){
var n,r,v,q,p;
try{
if(j&&(e||4===l.readyState))if(j=c,m&&(l.onreadystatechange=f.noop,Ob&&delete Fa[m]),e)4!==l.readyState&&l.abort();
else{
n=l.status;
v=l.getAllResponseHeaders();
q={

};
(p=l.responseXML)&&p.documentElement&&(q.xml=p);
try{
q.text=
l.responseText
}catch(s){

}try{
r=l.statusText
}catch(t){
r=""
}!n&&d.isLocal&&!d.crossDomain?n=q.text?200:404:1223===n&&(n=204)
}
}catch(B){
e||g(-1,B)
}q&&g(n,r,q,v)
};
d.async?4===l.readyState?setTimeout(j,0):(m=++Kd,Ob&&(Fa||(Fa={

},f(b).unload(Ob)),Fa[m]=j),l.onreadystatechange=j):j()
},abort:function(){
j&&j(0,1)
}
}
}
});
var Sa,sb,Ld=/^(?:toggle|show|hide)$/,Md=RegExp("^(?:([-+])=|)("+na+")([a-z%]*)$","i"),Nd=/queueHooks$/,Ta=[function(b,c,d){
var j,e,g,m,n,l,r=this,v=b.style,q={

},p=[],t=b.nodeType&&D(b);
d.queue||
(n=f._queueHooks(b,"fx"),null==n.unqueued&&(n.unqueued=0,l=n.empty.fire,n.empty.fire=function(){
n.unqueued||l()
}),n.unqueued++,r.always(function(){
r.always(function(){
n.unqueued--;
f.queue(b,"fx").length||n.empty.fire()
})
}));
1===b.nodeType&&("height"in c||"width"in c)&&(d.overflow=[v.overflow,v.overflowX,v.overflowY],"inline"===f.css(b,"display")&&"none"===f.css(b,"float")&&(!f.support.inlineBlockNeedsLayout||"inline"===V(b.nodeName)?v.display="inline-block":v.zoom=1));
d.overflow&&(v.overflow="hidden",
f.support.shrinkWrapBlocks||r.done(function(){
v.overflow=d.overflow[0];
v.overflowX=d.overflow[1];
v.overflowY=d.overflow[2]
}));
for(j in c)e=c[j],Ld.exec(e)&&(delete c[j],e!==(t?"hide":"show")&&p.push(j));
if(e=p.length){
g=f._data(b,"fxshow")||f._data(b,"fxshow",{

});
t?f(b).show():r.done(function(){
f(b).hide()
});
r.done(function(){
var c;
f.removeData(b,"fxshow",!0);
for(c in q)f.style(b,c,q[c])
});
for(j=0;
j<e;
j++)c=p[j],m=r.createTween(c,t?g[c]:0),q[c]=g[c]||f.style(b,c),c in g||(g[c]=m.start,t&&(m.end=m.start,
m.start="width"===c||"height"===c?1:0))
}
}],Ga={
"*":[function(b,c){
var d,j,e=this.createTween(b,c),g=Md.exec(c),m=e.cur(),n=+m||0,l=1,r=20;
if(g){
d=+g[2];
j=g[3]||(f.cssNumber[b]?"":"px");
if("px"!==j&&n){
n=f.css(e.elem,b,!0)||d||1;
do l=l||".5",n/=l,f.style(e.elem,b,n+j);
while(l!==(l=e.cur()/m)&&1!==l&&--r)
}e.unit=j;
e.start=n;
e.end=g[1]?n+(g[1]+1)*d:d
}return e
}]
};
f.Animation=f.extend(xa,{
tweener:function(b,c){
f.isFunction(b)?(c=b,b=["*"]):b=b.split(" ");
for(var d,j=0,e=b.length;
j<e;
j++)d=b[j],Ga[d]=Ga[d]||
[],Ga[d].unshift(c)
},prefilter:function(b,c){
c?Ta.unshift(b):Ta.push(b)
}
});
f.Tween=N;
N.prototype={
constructor:N,init:function(b,c,d,j,e,g){
this.elem=b;
this.prop=d;
this.easing=e||"swing";
this.options=c;
this.start=this.now=this.cur();
this.end=j;
this.unit=g||(f.cssNumber[d]?"":"px")
},cur:function(){
var b=N.propHooks[this.prop];
return b&&b.get?b.get(this):N.propHooks._default.get(this)
},run:function(b){
var c,d=N.propHooks[this.prop];
return this.options.duration?this.pos=c=f.easing[this.easing](b,this.options.duration*
b,0,1,this.options.duration):this.pos=c=b,this.now=(this.end-this.start)*c+this.start,this.options.step&&this.options.step.call(this.elem,this.now,this),d&&d.set?d.set(this):N.propHooks._default.set(this),this
}
};
N.prototype.init.prototype=N.prototype;
N.propHooks={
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
N.propHooks.scrollTop=N.propHooks.scrollLeft={
set:function(b){
b.elem.nodeType&&b.elem.parentNode&&(b.elem[b.prop]=b.now)
}
};
f.each(["toggle","show","hide"],function(b,c){
var d=f.fn[c];
f.fn[c]=function(j,e,g){
return null==j||"boolean"==typeof j||!b&&f.isFunction(j)&&f.isFunction(e)?d.apply(this,arguments):this.animate(X(c,!0),j,e,g)
}
});
f.fn.extend({
fadeTo:function(b,c,d,j){
return this.filter(D).css("opacity",
0).show().end().animate({
opacity:c
},b,d,j)
},animate:function(b,c,d,j){
var e=f.isEmptyObject(b),g=f.speed(c,d,j);
c=function(){
var c=xa(this,f.extend({

},b),g);
e&&c.stop(!0)
};
return e||!1===g.queue?this.each(c):this.queue(g.queue,c)
},stop:function(b,d,j){
var e=function(b){
var c=b.stop;
delete b.stop;
c(j)
};
return"string"!=typeof b&&(j=d,d=b,b=c),d&&!1!==b&&this.queue(b||"fx",[]),this.each(function(){
var c=!0,d=null!=b&&b+"queueHooks",g=f.timers,m=f._data(this);
if(d)m[d]&&m[d].stop&&e(m[d]);
else for(d in m)m[d]&&
m[d].stop&&Nd.test(d)&&e(m[d]);
for(d=g.length;
d--;
)g[d].elem===this&&(null==b||g[d].queue===b)&&(g[d].anim.stop(j),c=!1,g.splice(d,1));
(c||!j)&&f.dequeue(this,b)
})
}
});
f.each({
slideDown:X("show"),slideUp:X("hide"),slideToggle:X("toggle"),fadeIn:{
opacity:"show"
},fadeOut:{
opacity:"hide"
},fadeToggle:{
opacity:"toggle"
}
},function(b,c){
f.fn[b]=function(b,d,j){
return this.animate(c,b,d,j)
}
});
f.speed=function(b,c,d){
var j=b&&"object"==typeof b?f.extend({

},b):{
complete:d||!d&&c||f.isFunction(b)&&b,duration:b,
easing:d&&c||c&&!f.isFunction(c)&&c
};
j.duration=f.fx.off?0:"number"==typeof j.duration?j.duration:j.duration in f.fx.speeds?f.fx.speeds[j.duration]:f.fx.speeds._default;
if(null==j.queue||!0===j.queue)j.queue="fx";
return j.old=j.complete,j.complete=function(){
f.isFunction(j.old)&&j.old.call(this);
j.queue&&f.dequeue(this,j.queue)
},j
};
f.easing={
linear:function(b){
return b
},swing:function(b){
return 0.5-Math.cos(b*Math.PI)/2
}
};
f.timers=[];
f.fx=N.prototype.init;
f.fx.tick=function(){
for(var b,c=f.timers,
d=0;
d<c.length;
d++)b=c[d],!b()&&c[d]===b&&c.splice(d--,1);
c.length||f.fx.stop()
};
f.fx.timer=function(b){
b()&&f.timers.push(b)&&!sb&&(sb=setInterval(f.fx.tick,f.fx.interval))
};
f.fx.interval=13;
f.fx.stop=function(){
clearInterval(sb);
sb=null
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
var Dc=/^(?:body|html)$/i;
f.fn.offset=function(b){
if(arguments.length)return b===
c?this:this.each(function(c){
f.offset.setOffset(this,b,c)
});
var d,j,e,g,m,n,l,r={
top:0,left:0
},v=this[0],q=v&&v.ownerDocument;
if(q)return(j=q.body)===v?f.offset.bodyOffset(v):(d=q.documentElement,f.contains(d,v)?("undefined"!=typeof v.getBoundingClientRect&&(r=v.getBoundingClientRect()),e=ea(q),g=d.clientTop||j.clientTop||0,m=d.clientLeft||j.clientLeft||0,n=e.pageYOffset||d.scrollTop,l=e.pageXOffset||d.scrollLeft,{
top:r.top+n-g,left:r.left+l-m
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
var j=f.css(b,"position");
"static"===j&&(b.style.position="relative");
var e=f(b),g=e.offset(),m=f.css(b,"top"),n=f.css(b,"left"),l={

},r={

},v,q;
("absolute"===j||"fixed"===j)&&-1<f.inArray("auto",[m,n])?(r=e.position(),v=r.top,q=r.left):(v=parseFloat(m)||0,q=parseFloat(n)||0);
f.isFunction(c)&&(c=c.call(b,d,g));
null!=
c.top&&(l.top=c.top-g.top+v);
null!=c.left&&(l.left=c.left-g.left+q);
"using"in c?c.using.call(b,l):e.css(l)
}
};
f.fn.extend({
position:function(){
if(this[0]){
var b=this[0],c=this.offsetParent(),d=this.offset(),j=Dc.test(c[0].nodeName)?{
top:0,left:0
}:c.offset();
return d.top-=parseFloat(f.css(b,"marginTop"))||0,d.left-=parseFloat(f.css(b,"marginLeft"))||0,j.top+=parseFloat(f.css(c[0],"borderTopWidth"))||0,j.left+=parseFloat(f.css(c[0],"borderLeftWidth"))||0,{
top:d.top-j.top,left:d.left-j.left
}
}
},offsetParent:function(){
return this.map(function(){
for(var b=
this.offsetParent||z.body;
b&&!Dc.test(b.nodeName)&&"static"===f.css(b,"position");
)b=b.offsetParent;
return b||z.body
})
}
});
f.each({
scrollLeft:"pageXOffset",scrollTop:"pageYOffset"
},function(b,d){
var j=/Y/.test(d);
f.fn[b]=function(e){
return f.access(this,function(b,e,g){
var m=ea(b);
if(g===c)return m?d in m?m[d]:m.document.documentElement[e]:b[e];
m?m.scrollTo(j?f(m).scrollLeft():g,j?g:f(m).scrollTop()):b[e]=g
},b,e,arguments.length,null)
}
});
f.each({
Height:"height",Width:"width"
},function(b,d){
f.each({
padding:"inner"+
b,content:d,"":"outer"+b
},function(j,e){
f.fn[e]=function(e,g){
var m=arguments.length&&(j||"boolean"!=typeof e),n=j||(!0===e||!0===g?"margin":"border");
return f.access(this,function(d,j,e){
var g;
return f.isWindow(d)?d.document.documentElement["client"+b]:9===d.nodeType?(g=d.documentElement,Math.max(d.body["scroll"+b],g["scroll"+b],d.body["offset"+b],g["offset"+b],g["client"+b])):e===c?f.css(d,j,e,n):f.style(d,j,e,n)
},d,m?e:c,m,null)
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
g++)if(e=c[g].e,c[g].m.length&&"object"===typeof c[g].m)for(var t=0,p=c[g].m.length;
t<p;
t++)if(d=c[g].m[t],""!==b.canPlayType(d)){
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
}catch(j){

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
d.ctx||p();
if("undefined"!==typeof b&&0<=b&&1>=b){
d._volume=b;
if(d._muted)return d;

d.usingWebAudio&&(d.masterGain.gain.value=b);
for(var e=0;
e<d._howls.length;
e++)if(!d._howls[e]._webAudio)for(var g=d._howls[e]._getSoundIds(),l=0;
l<g.length;
l++){
var q=d._howls[e]._soundById(g[l]);
q&&q._node&&(q._node.volume=q._volume*b)
}return d
}return d._volume
},mute:function(b){
var d=this||c;
d.ctx||p();
d._muted=b;
d.usingWebAudio&&(d.masterGain.gain.value=b?0:d._volume);
for(var e=0;
e<d._howls.length;
e++)if(!d._howls[e]._webAudio)for(var g=d._howls[e]._getSoundIds(),l=0;
l<g.length;
l++){
var q=d._howls[e]._soundById(g[l]);

q&&q._node&&(q._node.muted=b?!0:q._muted)
}return d
},unload:function(){
for(var b=this||c,d=b._howls.length-1;
0<=d;
d--)b._howls[d].unload();
b.usingWebAudio&&b.ctx&&"undefined"!==typeof b.ctx.close&&(b.ctx.close(),b.ctx=null,p());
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
}catch(g){

}b.noAudio||b._setupCodecs();
return b
},_setupCodecs:function(){
var b=this||c,d=null;
try{
d="undefined"!==typeof Audio?new Audio:null
}catch(e){
return b
}if(!d||"function"!==typeof d.canPlayType)return b;
var g=d.canPlayType("audio/mpeg;
").replace(/^no$/,""),l=b._navigator&&b._navigator.userAgent.match(/OPR\/([0-6].)/g),l=l&&33>parseInt(l[0].split("/")[1],10);
b._codecs={
mp3:!(l||!g&&!d.canPlayType("audio/mp3;
").replace(/^no$/,
"")),mpeg:!!g,opus:!!d.canPlayType('audio/ogg;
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
var g=function(){
var c=b.ctx.createBufferSource();
c.buffer=b._scratchBuffer;
c.connect(b.ctx.destination);
"undefined"===typeof c.start?c.noteOn(0):c.start(0);
c.onended=function(){
c.disconnect(0);

b._mobileEnabled=!0;
b.mobileAutoEnable=!1;
document.removeEventListener("touchend",g,!0)
}
};
document.addEventListener("touchend",g,!0);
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
c.ctx||p();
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
var n,r;
if(this._format&&this._format[d])n=this._format[d];
else{
r=this._src[d];
if("string"!==typeof r){
this._emit("loaderror",null,"Non-string found in selected audio sources - ignoring.");
continue
}(n=/^data:audio\/([^;
,]+);
/i.exec(r))||(n=/\.([^.]+)$/.exec(r.split("?",1)[0]));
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
var v=this,q=v._src;
if(g[q])v._duration=g[q].duration,t(v);
else if(/^data:[^;
]+;
base64,/.test(q)){
b=atob(q.split(",")[1]);
d=new Uint8Array(b.length);
for(n=0;
n<b.length;
++n)d[n]=b.charCodeAt(n);
l(d.buffer,v)
}else{
var p=new XMLHttpRequest;
p.open("GET",q,!0);
p.responseType="arraybuffer";
p.onload=function(){
var b=(p.status+"")[0];
"0"!==b&&"2"!==b&&"3"!==b?v._emit("loaderror",null,"Failed loading audio file with status: "+
p.status+"."):l(p.response,v)
};
p.onerror=function(){
v._webAudio&&(v._html5=!0,v._webAudio=!1,v._sounds=[],delete g[q],v.load())
};
try{
p.send()
}catch(D){
p.onerror()
}
}
}return this
}this._emit("loaderror",null,"No codec support for selected audio sources.")
}
},play:function(b,d){
var e=this,g=null;
if("number"===typeof b)g=b,b=null;
else{
if("string"===typeof b&&"loaded"===e._state&&!e._sprite[b])return null;
if("undefined"===typeof b){
b="__default";
for(var l=0,q=0;
q<e._sounds.length;
q++)e._sounds[q]._paused&&
!e._sounds[q]._ended&&(l++,g=e._sounds[q]._id);
1===l?b=null:g=null
}
}var p=g?e._soundById(g):e._inactiveSound();
if(!p)return null;
g&&!b&&(b=p._sprite||"__default");
if("loaded"!==e._state&&!e._sprite[b])return e._queue.push({
event:"play",action:function(){
e.play(e._soundById(p._id)?p._id:void 0)
}
}),p._id;
if(g&&!p._paused)return d||setTimeout(function(){
e._emit("play",p._id)
},0),p._id;
e._webAudio&&c._autoResume();
var t=Math.max(0,0<p._seek?p._seek:e._sprite[b][0]/1E3),C=Math.max(0,(e._sprite[b][0]+e._sprite[b][1])/
1E3-t),E=1E3*C/Math.abs(p._rate);
p._paused=!1;
p._ended=!1;
p._sprite=b;
p._seek=t;
p._start=e._sprite[b][0]/1E3;
p._stop=(e._sprite[b][0]+e._sprite[b][1])/1E3;
p._loop=!(!p._loop&&!e._sprite[b][2]);
var A=p._node;
if(e._webAudio)g=function(){
e._refreshBuffer(p);
A.gain.setValueAtTime(p._muted||e._muted?0:p._volume,c.ctx.currentTime);
p._playStart=c.ctx.currentTime;
"undefined"===typeof A.bufferSource.start?p._loop?A.bufferSource.noteGrainOn(0,t,86400):A.bufferSource.noteGrainOn(0,t,C):p._loop?A.bufferSource.start(0,
t,86400):A.bufferSource.start(0,t,C);
Infinity!==E&&(e._endTimers[p._id]=setTimeout(e._ended.bind(e,p),E));
d||setTimeout(function(){
e._emit("play",p._id)
},0)
},l="running"===c.state,"loaded"===e._state&&l?g():(e.once(l?"load":"resume",g,l?p._id:null),e._clearTimer(p._id));
else{
var T=function(){
A.currentTime=t;
A.muted=p._muted||e._muted||c._muted||A.muted;
A.volume=p._volume*c.volume();
A.playbackRate=p._rate;
setTimeout(function(){
A.play();
Infinity!==E&&(e._endTimers[p._id]=setTimeout(e._ended.bind(e,
p),E));
d||e._emit("play",p._id)
},0)
},g="loaded"===e._state&&(window&&window.ejecta||!A.readyState&&c._navigator.isCocoonJS);
if(4===A.readyState||g)T();
else{
var V=function(){
T();
A.removeEventListener(c._canPlayEvent,V,!1)
};
A.addEventListener(c._canPlayEvent,V,!1);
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
for(var e=d._getSoundIds(b),g=0;
g<e.length;
g++){
d._clearTimer(e[g]);
var l=d._soundById(e[g]);

if(l&&!l._paused&&(l._seek=d.seek(e[g]),l._rateSeek=0,l._paused=!0,d._stopFade(e[g]),l._node))if(d._webAudio){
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
for(var e=d._getSoundIds(b),g=0;
g<e.length;
g++){
d._clearTimer(e[g]);
var l=d._soundById(e[g]);
if(l&&(l._seek=l._start||0,l._rateSeek=0,l._paused=!0,l._ended=!0,d._stopFade(e[g]),l._node))if(d._webAudio){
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
for(var g=e._getSoundIds(d),l=0;
l<g.length;
l++){
var p=e._soundById(g[l]);
p&&(p._muted=b,e._webAudio&&p._node?p._node.gain.setValueAtTime(b?0:p._volume,c.ctx.currentTime):p._node&&(p._node.muted=c._muted?!0:b),e._emit("mute",p._id))
}return e
},volume:function(){
var b=
this,d=arguments,e,g;
if(0===d.length)return b._volume;
1===d.length||2===d.length&&"undefined"===typeof d[1]?0<=b._getSoundIds().indexOf(d[0])?g=parseInt(d[0],10):e=parseFloat(d[0]):2<=d.length&&(e=parseFloat(d[0]),g=parseInt(d[1],10));
var l;
if("undefined"!==typeof e&&0<=e&&1>=e){
if("loaded"!==b._state)return b._queue.push({
event:"volume",action:function(){
b.volume.apply(b,d)
}
}),b;
"undefined"===typeof g&&(b._volume=e);
g=b._getSoundIds(g);
for(var p=0;
p<g.length;
p++)if(l=b._soundById(g[p]))l._volume=
e,d[2]||b._stopFade(g[p]),b._webAudio&&l._node&&!l._muted?l._node.gain.setValueAtTime(e,c.ctx.currentTime):l._node&&!l._muted&&(l._node.volume=e*c.volume()),b._emit("volume",l._id)
}else return(l=g?b._soundById(g):b._sounds[0])?l._volume:0;
return b
},fade:function(b,d,e,g){
var l=this,p=Math.abs(b-d),t=b>d?"out":"in",D=p/0.01,p=0<D?e/D:e;
4>p&&(D=Math.ceil(D/(4/p)),p=4);
if("loaded"!==l._state)return l._queue.push({
event:"fade",action:function(){
l.fade(b,d,e,g)
}
}),l;
l.volume(b,g);
for(var C=l._getSoundIds(g),
E=0;
E<C.length;
E++){
var A=l._soundById(C[E]);
if(A){
g||l._stopFade(C[E]);
if(l._webAudio&&!A._muted){
var T=c.ctx.currentTime,V=T+e/1E3;
A._volume=b;
A._node.gain.setValueAtTime(b,T);
A._node.gain.linearRampToValueAtTime(d,V)
}var I=b;
A._interval=setInterval(function(b,c){
0<D&&(I+="in"===t?0.01:-0.01);
I=Math.max(0,I);
I=Math.min(1,I);
I=Math.round(100*I)/100;
l._webAudio?("undefined"===typeof g&&(l._volume=I),c._volume=I):l.volume(I,b,!0);
I===d&&(clearInterval(c._interval),c._interval=null,l.volume(I,b),l._emit("fade",
b))
}.bind(l,C[E],A),p)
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
var b=this,d=arguments,e,g;
0===d.length?g=b._sounds[0]._id:1===d.length?0<=b._getSoundIds().indexOf(d[0])?g=parseInt(d[0],10):e=parseFloat(d[0]):2===d.length&&(e=parseFloat(d[0]),g=parseInt(d[1],10));
var l;
if("number"===typeof e){
if("loaded"!==b._state)return b._queue.push({
event:"rate",
action:function(){
b.rate.apply(b,d)
}
}),b;
"undefined"===typeof g&&(b._rate=e);
g=b._getSoundIds(g);
for(var p=0;
p<g.length;
p++)if(l=b._soundById(g[p])){
l._rateSeek=b.seek(g[p]);
l._playStart=b._webAudio?c.ctx.currentTime:l._playStart;
l._rate=e;
b._webAudio&&l._node&&l._node.bufferSource?l._node.bufferSource.playbackRate.value=e:l._node&&(l._node.playbackRate=e);
var t=b.seek(g[p]),t=1E3*((b._sprite[l._sprite][0]+b._sprite[l._sprite][1])/1E3-t)/Math.abs(l._rate);
if(b._endTimers[g[p]]||!l._paused)b._clearTimer(g[p]),
b._endTimers[g[p]]=setTimeout(b._ended.bind(b,l),t);
b._emit("rate",l._id)
}
}else return(l=b._soundById(g))?l._rate:b._rate;
return b
},seek:function(){
var b=this,d=arguments,e,g;
0===d.length?g=b._sounds[0]._id:1===d.length?0<=b._getSoundIds().indexOf(d[0])?g=parseInt(d[0],10):(g=b._sounds[0]._id,e=parseFloat(d[0])):2===d.length&&(e=parseFloat(d[0]),g=parseInt(d[1],10));
if("undefined"===typeof g)return b;
if("loaded"!==b._state)return b._queue.push({
event:"seek",action:function(){
b.seek.apply(b,d)
}
}),
b;
var l=b._soundById(g);
if(l)if("number"===typeof e&&0<=e){
var p=b.playing(g);
p&&b.pause(g,!0);
l._seek=e;
l._ended=!1;
b._clearTimer(g);
p&&b.play(g,!0);
!b._webAudio&&l._node&&(l._node.currentTime=e);
b._emit("seek",g)
}else return b._webAudio?(e=b.playing(g)?c.ctx.currentTime-l._playStart:0,l._seek+((l._rateSeek?l._rateSeek-l._seek:0)+e*Math.abs(l._rate))):l._node.currentTime;
return b
},playing:function(b){
if("number"===typeof b)return(b=this._soundById(b))?!b._paused:!1;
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
base64,UklGRiQAAABXQVZFZm10IBAAAAABAAEARKwAAIhYAQACABAAZGF0YQAAAAA=",b[d]._node.removeEventListener("error",b[d]._errorFn,!1),b[d]._node.removeEventListener(c._canPlayEvent,
b[d]._loadFn,!1));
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
}g&&b&&delete g[this._src];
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
var e=this["_on"+b],g=0;
if(c)for(g=0;
g<e.length;
g++){
if(c===e[g].fn&&d===e[g].id){
e.splice(g,
1);
break
}
}else if(b)this["_on"+b]=[];
else{
b=Object.keys(this);
for(g=0;
g<b.length;
g++)0===b[g].indexOf("_on")&&Array.isArray(this[b[g]])&&(this[b[g]]=[])
}return this
},once:function(b,c,d){
this.on(b,c,d,1);
return this
},_emit:function(b,c,d){
for(var e=this["_on"+b],g=e.length-1;
0<=g;
g--)if(!e[g].id||e[g].id===c||"load"===b)setTimeout(function(b){
b.call(this,c,d)
}.bind(this,e[g].fn),0),e[g].once&&this.off(b,e[g].fn,e[g].id);
return this
},_loadQueue:function(){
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
this._endTimers[b._id]=setTimeout(this._ended.bind(this,b),e)
}this._webAudio&&!d&&(b._paused=!0,b._ended=!0,b._seek=
b._start||0,b._rateSeek=0,this._clearTimer(b._id),this._cleanBuffer(b._node),c._autoSuspend());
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
b<this._sounds.length;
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
b._node.bufferSource=
c.ctx.createBufferSource();
b._node.bufferSource.buffer=g[this._src];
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
}b.bufferSource=
null;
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
var b=this._parent,d=c._muted||this._muted||this._parent._muted?0:this._volume;
b._webAudio?(this._node="undefined"===
typeof c.ctx.createGain?c.ctx.createGainNode():c.ctx.createGain(),this._node.gain.setValueAtTime(d,c.ctx.currentTime),this._node.paused=!0,this._node.connect(c.masterGain)):(this._node=new Audio,this._errorFn=this._errorListener.bind(this),this._node.addEventListener("error",this._errorFn,!1),this._loadFn=this._loadListener.bind(this),this._node.addEventListener(c._canPlayEvent,this._loadFn,!1),this._node.src=b._src,this._node.preload="auto",this._node.volume=d*c.volume(),this._node.load());
return this
},
reset:function(){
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
this._node.removeEventListener("error",this._errorListener,!1)
},_loadListener:function(){
var b=this._parent;
b._duration=
Math.ceil(10*this._node.duration)/10;
0===Object.keys(b._sprite).length&&(b._sprite={
__default:[0,1E3*b._duration]
});
"loaded"!==b._state&&(b._state="loaded",b._emit("load"),b._loadQueue());
this._node.removeEventListener(c._canPlayEvent,this._loadFn,!1)
}
};
var g={

},l=function(b,d){
c.ctx.decodeAudioData(b,function(b){
b&&0<d._sounds.length&&(g[d._src]=b,t(d,b))
},function(){
d._emit("loaderror",null,"Decoding audio data failed.")
})
},t=function(b,c){
c&&!b._duration&&(b._duration=c.duration);
0===Object.keys(b._sprite).length&&
(b._sprite={
__default:[0,1E3*b._duration]
});
"loaded"!==b._state&&(b._state="loaded",b._emit("load"),b._loadQueue())
},p=function(){
try{
"undefined"!==typeof AudioContext?c.ctx=new AudioContext:"undefined"!==typeof webkitAudioContext?c.ctx=new webkitAudioContext:c.usingWebAudio=!1
}catch(b){
c.usingWebAudio=!1
}var d=/iP(hone|od|ad)/.test(c._navigator&&c._navigator.platform),e=c._navigator&&c._navigator.appVersion.match(/OS (\d+)_(\d+)_?(\d+)?/),e=e?parseInt(e[1],10):null;
if(d&&e&&9>e&&(d=/safari/.test(c._navigator&&
c._navigator.userAgent.toLowerCase()),c._navigator&&c._navigator.standalone&&!d||c._navigator&&!c._navigator.standalone&&!d))c.usingWebAudio=!1;
c.usingWebAudio&&(c.masterGain="undefined"===typeof c.ctx.createGain?c.ctx.createGainNode():c.ctx.createGain(),c.masterGain.gain.value=1,c.masterGain.connect(c.ctx.destination));
c._setup()
};
"function"===typeof define&&define.amd&&define([],function(){
return{
Howler:c,Howl:d
}
});
"undefined"!==typeof exports&&(exports.Howler=c,exports.Howl=d);
"undefined"!==typeof window?
(window.HowlerGlobal=b,window.Howler=c,window.Howl=d,window.Sound=e):"undefined"!==typeof global&&(global.HowlerGlobal=b,global.Howler=c,global.Howl=d,global.Sound=e)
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
HowlerGlobal.prototype.orientation=function(b,c,d,e,j,m){
if(!this.ctx||!this.ctx.listener)return this;
var n=this._orientation;
c="number"!==typeof c?n[1]:c;
d="number"!==typeof d?n[2]:d;
e="number"!==typeof e?n[3]:e;
j="number"!==typeof j?n[4]:j;
m="number"!==typeof m?n[5]:m;
if("number"===typeof b)this._orientation=[b,c,d,e,j,m],this.ctx.listener.setOrientation(b,c,d,e,j,m);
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
var p="undefined"===typeof Howler.ctx.createStereoPanner?"spatial":"stereo";
if("undefined"===typeof c)if("number"===typeof b)d._stereo=b,d._pos=[b,0,0];
else return d._stereo;
for(var j=d._getSoundIds(c),m=0;
m<j.length;
m++){
var n=d._soundById(j[m]);
if(n)if("number"===typeof b)n._stereo=b,n._pos=[b,0,0],n._node&&(n._pannerAttr.panningModel="equalpower",(!n._panner||!n._panner.pan)&&e(n,p),"spatial"===p?n._panner.setPosition(b,0,0):n._panner.pan.value=b),d._emit("stereo",n._id);
else return n._stereo
}return d
};

Howl.prototype.pos=function(b,c,d,p){
var j=this;
if(!j._webAudio)return j;
if("loaded"!==j._state)return j._queue.push({
event:"pos",action:function(){
j.pos(b,c,d,p)
}
}),j;
c="number"!==typeof c?0:c;
d="number"!==typeof d?-0.5:d;
if("undefined"===typeof p)if("number"===typeof b)j._pos=[b,c,d];
else return j._pos;
for(var m=j._getSoundIds(p),n=0;
n<m.length;
n++){
var r=j._soundById(m[n]);
if(r)if("number"===typeof b)r._pos=[b,c,d],r._node&&((!r._panner||r._panner.pan)&&e(r,"spatial"),r._panner.setPosition(b,c,
d)),j._emit("pos",r._id);
else return r._pos
}return j
};
Howl.prototype.orientation=function(b,c,d,p){
var j=this;
if(!j._webAudio)return j;
if("loaded"!==j._state)return j._queue.push({
event:"orientation",action:function(){
j.orientation(b,c,d,p)
}
}),j;
c="number"!==typeof c?j._orientation[1]:c;
d="number"!==typeof d?j._orientation[2]:d;
if("undefined"===typeof p)if("number"===typeof b)j._orientation=[b,c,d];
else return j._orientation;
for(var m=j._getSoundIds(p),n=0;
n<m.length;
n++){
var r=j._soundById(m[n]);

if(r)if("number"===typeof b)r._orientation=[b,c,d],r._node&&(r._panner||(r._pos||(r._pos=j._pos||[0,0,-0.5]),e(r,"spatial")),r._panner.setOrientation(b,c,d)),j._emit("orientation",r._id);
else return r._orientation
}return j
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
for(var p=0;
p<d.length;
p++)if(b=this._soundById(d[p])){
var j=b._pannerAttr,j={
coneInnerAngle:"undefined"!==typeof c.coneInnerAngle?c.coneInnerAngle:j.coneInnerAngle,coneOuterAngle:"undefined"!==typeof c.coneOuterAngle?c.coneOuterAngle:j.coneOuterAngle,
coneOuterGain:"undefined"!==typeof c.coneOuterGain?c.coneOuterGain:j.coneOuterGain,distanceModel:"undefined"!==typeof c.distanceModel?c.distanceModel:j.distanceModel,maxDistance:"undefined"!==typeof c.maxDistance?c.maxDistance:j.maxDistance,panningModel:"undefined"!==typeof c.panningModel?c.panningModel:j.panningModel,refDistance:"undefined"!==typeof c.refDistance?c.refDistance:j.refDistance,rolloffFactor:"undefined"!==typeof c.rolloffFactor?c.rolloffFactor:j.rolloffFactor
},m=b._panner;
m?(m.coneInnerAngle=
j.coneInnerAngle,m.coneOuterAngle=j.coneOuterAngle,m.coneOuterGain=j.coneOuterGain,m.distanceModel=j.distanceModel,m.maxDistance=j.maxDistance,m.panningModel=j.panningModel,m.refDistance=j.refDistance,m.rolloffFactor=j.rolloffFactor):(b._pos||(b._pos=this._pos||[0,0,-0.5]),e(b,"spatial"))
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
var q=l.getContext("2d");
ig.System.SCALE.CRISP(l,q);
var t=ig.getVendorAttribute(q,"backingStorePixelRatio")||1;
ig.normalizeVendorAttribute(q,"getImageDataHD");
var D=b.width/t,C=b.height/t;
l.width=Math.ceil(D);
l.height=Math.ceil(C);
q.drawImage(b,0,0,D,C);
return 1===t?q.getImageData(c,d,e,g):q.getImageDataHD(c,d,e,g)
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
var n=function(){
d[l]&&(b.requestAnimationFrame(n,g),e())
};
b.requestAnimationFrame(n,g);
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
var t=function(b){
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
}var m=this.prototype;
e=!0;

var n=new this;
e=!1;
for(var r in c)n[r]="function"==typeof c[r]&&"function"==typeof m[r]&&g.test(c[r])?function(b,c){
return function(){
var d=this.parent;
this.parent=m[b];
var e=c.apply(this,arguments);
this.parent=d;
return e
}
}(r,c[r]):c[r];
d.prototype=n;
d.prototype.constructor=d;
d.extend=b.ig.Class.extend;
d.inject=t;
d.classId=n.classId=++l;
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
for(var l=g.getContext("2d"),t=l.getImageData(0,0,d,e),p=0;
p<e;
p++)for(var j=0;
j<d;
j++){
var m=4*(Math.floor(p/b)*this.width+Math.floor(j/b)),n=4*(p*d+j);
t.data[n]=c.data[m];
t.data[n+1]=c.data[m+1];
t.data[n+2]=c.data[m+2];
t.data[n+3]=c.data[m+3]
}l.putImageData(t,0,0);
this.data=g
},draw:function(b,c,d,e,g,l){
if(this.loaded){
var t=ig.system.scale;
g=(g?g:this.width)*t;
l=(l?l:this.height)*t;
ig.system.context.drawImage(this.data,
d?d*t:0,e?e*t:0,g,l,ig.system.getDrawPos(b),ig.system.getDrawPos(c),g,l);
ig.Image.drawCount++
}
},drawTile:function(b,c,d,e,g,l,t){
g=g?g:e;
if(this.loaded&&!(e>this.width||g>this.height)){
var p=ig.system.scale,j=Math.floor(e*p),m=Math.floor(g*p),n=l?-1:1,r=t?-1:1;
if(l||t)ig.system.context.save(),ig.system.context.scale(n,r);
ig.system.context.drawImage(this.data,Math.floor(d*e)%this.width*p,Math.floor(d*e/this.width)*g*p,j,m,ig.system.getDrawPos(b)*n-(l?j:0),ig.system.getDrawPos(c)*r-(t?m:0),j,m);
(l||
t)&&ig.system.context.restore();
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
d&&(l.addEventListener("canplaythrough",function p(c){
l.removeEventListener("canplaythrough",p,!1);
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
ig.main=function(b,c,d,e,g,l,t){
ig.system=new ig.System(b,d,e,g,l||1);
ig.input=new ig.Input;
ig.soundManager=new ig.SoundManager;
ig.music=new ig.Music;
ig.ready=!0;
(new (t||ig.Loader)(c,ig.resources)).load()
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
},distanceTo:function(b,c){
var d=this.pos.x+this.size.x/2-b,e=this.pos.y+this.size.y/2-c;
return Math.sqrt(d*d+e*e)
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
},trace:function(b,c,g,l,t,p){
var j={
collision:{
x:!1,y:!1,slope:!1
},pos:{
x:b,y:c
},tile:{
x:0,y:0
}
},m=Math.ceil(Math.max(Math.abs(g),Math.abs(l))/this.tilesize);
if(1<m)for(var n=g/m,r=l/m,v=0;
v<m&&(n||r)&&!(this._traceStep(j,
b,c,n,r,t,p,g,l,v),b=j.pos.x,c=j.pos.y,j.collision.x&&(g=n=0),j.collision.y&&(l=r=0),j.collision.slope);
v++);
else this._traceStep(j,b,c,g,l,t,p,g,l,0);
return j
},_traceStep:function(b,c,g,l,t,p,j,m,n,r){
b.pos.x+=l;
b.pos.y+=t;
var v=0;
if(l){
var q=0<l?p:0,B=0>l?this.tilesize:0,v=Math.max(Math.floor(g/this.tilesize),0),D=Math.min(Math.ceil((g+j)/this.tilesize),this.height);
l=Math.floor((b.pos.x+q)/this.tilesize);
var C=Math.floor((c+q)/this.tilesize);
if(0<r||l==C||0>C||C>=this.width)C=-1;
if(0<=l&&l<this.width)for(var E=
v;
E<D&&!(-1!=C&&(v=this.data[E][C],1<v&&v<=this.lastSlope&&this._checkTileDef(b,v,c,g,m,n,p,j,C,E)));
E++)if(v=this.data[E][l],1==v||v>this.lastSlope||1<v&&this._checkTileDef(b,v,c,g,m,n,p,j,l,E)){
if(1<v&&v<=this.lastSlope&&b.collision.slope)break;
b.collision.x=!0;
b.tile.x=v;
c=b.pos.x=l*this.tilesize-q+B;
m=0;
break
}
}if(t){
q=0<t?j:0;
t=0>t?this.tilesize:0;
v=Math.max(Math.floor(b.pos.x/this.tilesize),0);
B=Math.min(Math.ceil((b.pos.x+p)/this.tilesize),this.width);
E=Math.floor((b.pos.y+q)/this.tilesize);

D=Math.floor((g+q)/this.tilesize);
if(0<r||E==D||0>D||D>=this.height)D=-1;
if(0<=E&&E<this.height)for(l=v;
l<B&&!(-1!=D&&(v=this.data[D][l],1<v&&v<=this.lastSlope&&this._checkTileDef(b,v,c,g,m,n,p,j,l,D)));
l++)if(v=this.data[E][l],1==v||v>this.lastSlope||1<v&&this._checkTileDef(b,v,c,g,m,n,p,j,l,E)){
if(1<v&&v<=this.lastSlope&&b.collision.slope)break;
b.collision.y=!0;
b.tile.y=v;
b.pos.y=E*this.tilesize-q+t;
break
}
}
},_checkTileDef:function(b,c,g,l,t,p,j,m,n,r){
var v=this.tiledef[c];
if(!v)return!1;
c=(v[2]-
v[0])*this.tilesize;
var q=(v[3]-v[1])*this.tilesize,B=v[4];
j=g+t+(0>q?j:0)-(n+v[0])*this.tilesize;
m=l+p+(0<c?m:0)-(r+v[1])*this.tilesize;
if(0<c*m-q*j){
if(0>t*-q+p*c)return B;
n=Math.sqrt(c*c+q*q);
r=q/n;
n=-c/n;
var D=j*r+m*n,v=r*D,D=n*D;
if(v*v+D*D>=t*t+p*p)return B||0.5>c*(m-p)-q*(j-t);
b.pos.x=g+t-v;
b.pos.y=l+p-D;
b.collision.slope={
x:c,y:q,nx:r,ny:n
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
var g=d/this.tilesize/ig.system.scale+1,l=e/this.tilesize/ig.system.scale+1,t=b*this.chunkSize/ig.system.scale%this.tilesize,p=c*this.chunkSize/ig.system.scale%this.tilesize;
b=Math.floor(b*this.chunkSize/this.tilesize/ig.system.scale);
c=Math.floor(c*this.chunkSize/this.tilesize/ig.system.scale);
var j=ig.$new("canvas");
j.width=d;
j.height=e;
j.retinaResolutionEnabled=!1;
e=j.getContext("2d");
ig.System.scaleMode(j,e);
d=ig.system.context;

ig.system.context=e;
for(e=0;
e<g;
e++)for(var m=0;
m<l;
m++)if(e+b<this.width&&m+c<this.height){
var n=this.data[m+c][e+b];
n&&this.tiles.drawTile(e*this.tilesize-t,m*this.tilesize-p,n-1,this.tilesize)
}ig.system.context=d;
return j
},draw:function(){
this.tiles.loaded&&this.enabled&&(this.preRender?this.drawPreRendered():this.drawTiled())
},drawPreRendered:function(){
this.preRenderedChunks||this.preRenderMapToChunks();
var b=ig.system.getDrawPos(this.scroll.x),c=ig.system.getDrawPos(this.scroll.y);
if(this.repeat)var d=
this.width*this.tilesize*ig.system.scale,b=(b%d+d)%d,d=this.height*this.tilesize*ig.system.scale,c=(c%d+d)%d;
var d=Math.max(Math.floor(b/this.chunkSize),0),e=Math.max(Math.floor(c/this.chunkSize),0),g=Math.ceil((b+ig.system.realWidth)/this.chunkSize),l=Math.ceil((c+ig.system.realHeight)/this.chunkSize),t=this.preRenderedChunks[0].length,p=this.preRenderedChunks.length;
this.repeat||(g=Math.min(g,t),l=Math.min(l,p));
for(var j=0;
e<l;
e++){
for(var m=0,n=d;
n<g;
n++){
var r=this.preRenderedChunks[e%p][n%t],
v=-b+n*this.chunkSize-m,q=-c+e*this.chunkSize-j;
ig.system.context.drawImage(r,v,q);
ig.Image.drawCount++;
this.debugChunks&&(ig.system.context.strokeStyle="#f0f",ig.system.context.strokeRect(v,q,this.chunkSize,this.chunkSize));
this.repeat&&r.width<this.chunkSize&&v+r.width<ig.system.realWidth&&(m+=this.chunkSize-r.width,g++)
}this.repeat&&r.height<this.chunkSize&&q+r.height<ig.system.realHeight&&(j+=this.chunkSize-r.height,l++)
}
},drawTiled:function(){
for(var b=0,c=null,d=(this.scroll.x/this.tilesize).toInt(),
e=(this.scroll.y/this.tilesize).toInt(),g=this.scroll.x%this.tilesize,l=this.scroll.y%this.tilesize,t=-g-this.tilesize,g=ig.system.width+this.tilesize-g,p=ig.system.height+this.tilesize-l,j=-1,l=-l-this.tilesize;
l<p;
j++,l+=this.tilesize){
var m=j+e;
if(m>=this.height||0>m){
if(!this.repeat)continue;
m=(m%this.height+this.height)%this.height
}for(var n=-1,r=t;
r<g;
n++,r+=this.tilesize){
b=n+d;
if(b>=this.width||0>b){
if(!this.repeat)continue;
b=(b%this.width+this.width)%this.width
}if(b=this.data[m][b])(c=this.anims[b-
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

},g=Math.floor(d.pos.y/this.cellSize),l=Math.floor((d.pos.x+d.size.x)/this.cellSize)+1,t=Math.floor((d.pos.y+d.size.y)/this.cellSize)+1,p=Math.floor(d.pos.x/this.cellSize);
p<l;
p++)for(var j=g;
j<t;
j++)if(b[p])if(b[p][j]){
for(var m=b[p][j],n=0;
n<m.length;
n++)d.touches(m[n])&&!e[m[n].id]&&(e[m[n].id]=!0,ig.Entity.checkPair(d,m[n]));
m.push(d)
}else b[p][j]=[d];
else b[p]={

},b[p][j]=[d]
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
t=this.dynamicClickableEntityDivs[d].entity_pos_y,g=this.dynamicClickableEntityDivs[d].width,e=this.dynamicClickableEntityDivs[d].height,p=Math.floor(l*this.scaleRatioMultiplier.x)+"px",t=Math.floor(t*this.scaleRatioMultiplier.y)+"px",g=Math.floor(g*this.scaleRatioMultiplier.x)+"px",c=Math.floor(e*this.scaleRatioMultiplier.y)+"px";
else var e=ig.domHandler.getElementById("#canvas"),e=ig.domHandler.getOffsets(e),p=e.left,j=e.top,l=this.dynamicClickableEntityDivs[d].entity_pos_x,t=this.dynamicClickableEntityDivs[d].entity_pos_y,
g=this.dynamicClickableEntityDivs[d].width,e=this.dynamicClickableEntityDivs[d].height,p=Math.floor(p+l*c)+"px",t=Math.floor(j+t*c)+"px",g=Math.floor(g*c)+"px",c=Math.floor(e*c)+"px";
ig.domHandler.css(b,{
"float":"left",position:"absolute",left:p,top:t,width:g,height:c,"z-index":3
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
for(var g in b){
this.soundList[g]=g;
c=b[g].path;
b=c+"."+ig.Sound.FORMAT.MP3.ext;
var l=c+"."+ig.Sound.FORMAT.OGG.ext;
ig.ua.mobile?ig.ua.iOS&&
(l=b):(c=navigator.userAgent.toLowerCase(),-1!=c.indexOf("safari")&&-1>=c.indexOf("chrome")&&(l=b));
var t=new XMLHttpRequest;
t.open("GET",l,!0);
t.responseType="arraybuffer";
t.onload=function(){
this.webaudio.context.decodeAudioData(t.response,function(b){
this.webaudio.buffer=b;
this.webaudio.source_loop={

};
this.bgmPlaying?this.play():this.stop()
}.bind(this),function(){
console.log('Error decoding audio "'+l+'".')
})
}.bind(this);
t.send();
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
},clickSound:{
path:"media/audio/click"
},btnSound:{
path:"media/audio/click1"
},winSound:{
path:"media/audio/win"
},loseSound:{
path:"media/audio/lose"
},starSound:{
path:"media/audio/star"
}
},bgm:{
background:{
path:"media/audio/bgm",startOgg:0,
endOgg:8,startMp3:0,endMp3:8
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
ig.game&&ig.game.resumeGame();
ig.soundHandler&&ig.soundHandler.forceUnMuteAll()
}),$(window).blur(function(){
ig.game&&ig.game.pauseGame();
ig.soundHandler&&ig.soundHandler.forceMuteAll()
})):(window.onfocus=function(){
ig.game&&ig.game.resumeGame();
ig.soundHandler&&ig.soundHandler.forceUnMuteAll()
},window.onblur=function(){
ig.game&&ig.game.pauseGame();
ig.soundHandler&&ig.soundHandler.forceMuteAll()
})
},
initPowerButtonFix:function(){
var b=this.getHiddenProp();
b&&(b=b.replace(/[H|h]idden/,"")+"visibilitychange",document.addEventListener(b,this.visChange));
window.addEventListener("pagehide",function(){
ig.game&&ig.game.pauseGame();
ig.soundHandler&&ig.soundHandler.forceMuteAll()
},!1);
window.addEventListener("pageshow",function(){
ig.game&&ig.game.resumeGame();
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
return!b?!1:document[b]
},visChange:function(){
ig.soundHandler.isHidden()?(ig.ua.mobile&&ig.game&&ig.game.pauseGame(),ig.soundHandler&&ig.soundHandler.forceMuteAll()):(ig.ua.mobile&&ig.game&&ig.game.resumeGame(),ig.soundHandler&&ig.soundHandler.forceUnMuteAll())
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
for(var l=b[g],t="undefined"!=typeof l.identifier?l.identifier:"undefined"!=typeof l.pointerId?l.pointerId:1,p=(l.clientX-e.left)/c,l=(l.clientY-e.top)/d,j=0;
j<this.touches.length;
++j)this.touches[j].identifier==t&&this.touches.splice(j,1);
this.touches.push({
x:p,y:l,identifier:t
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
var t=(b.clientY-e.top)/d;
this.touches[l].x=(b.clientX-e.left)/c;
this.touches[l].y=t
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
},checkOverlap:function(b,c,d,e,g){
return b.x>c+e||b.x<c||b.y>d+g||b.y<d?!1:!0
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
splashDesktop:new ig.Image("media/graphics/splash/desktop/cover.jpg"),splashMobile:new ig.Image("media/graphics/splash/mobile/cover.jpg"),loadingBarBg:new ig.Image("media/graphics/ui/loading_bar_bg.png"),loadingBar:new ig.Image("media/graphics/ui/loading_bar1.png"),init:function(b,c){
ig.system.context.save();
ig.system.context.fillStyle="black";
ig.system.context.font=
"1px bang_whack_pow";
ig.system.context.fillText("test",-100,-100);
ig.system.context.restore();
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
ig.loadingScreen.animationTimer=window.setInterval("ig.loadingScreen.animate()",
100)
},animate:function(){
this.customAnim.currentFrame<this.customAnim.sequence.length?this.customAnim.currentFrame++:this.customAnim.currentFrame=0;
this.customAnim.gotoFrame(this.customAnim.currentFrame)
},draw:function(){
this._drawStatus+=(this.status-this._drawStatus)/5;
ig.system.context.fillStyle="#000";
ig.system.context.fillRect(0,0,ig.system.width,ig.system.height);
var b=ig.system.scale,c,d,e,g;
ig.ua.mobile?this.splashMobile.draw(0,0):this.splashDesktop.draw(0,0);
ig.ua.mobile?(c=this.loadingBarBg.width,
d=this.loadingBarBg.height,e=0.5*ig.system.width-c/2,g=6*ig.system.height/8-d/2,this.splashMobile.draw(0,0)):(c=this.loadingBarBg.width,d=this.loadingBarBg.height,e=0.5*ig.system.width-c/2,g=6*ig.system.height/8-d,this.splashDesktop.draw(0,0));
this.loadingBarBg.draw(e,g);
this.loadingBar.draw(e,g,0,0,c*this._drawStatus,d);
ig.system.context.fillStyle="#ffffff";
ig.system.context.font="30px bold 30px bang_whack_pow";
c=_STRINGS.Splash.Loading;
d=ig.system.width/2-ig.system.context.measureText(c).width/
2;
ig.system.context.fillText(c,d,g*b+18-50);
ig.system.context.font="bold 30px bang_whack_pow";
ig.system.context.fillStyle="white"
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

},t={

},p=0,j=!1,m=!1,n=!1;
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
n=n=b
};
this.initEnd=function(b,c,d){
if("object"!==typeof c[b])d[b]=c[b];
else for(subprop in c[b])d[b]||(d[b]={

}),this.initEnd(subprop,c[b],d[b])
};
this.initStart=function(b,c,d,e){
if("object"!==typeof d[b])"undefined"!==typeof c[b]&&(e[b]=d[b]);
else for(subprop in d[b])e[b]||(e[b]={

}),"undefined"!==typeof c[b]&&
this.initStart(subprop,c[b],d[b],e[b])
};
this.start=function(){
if(this.onStart)this.onStart();
this.paused=this.complete=!1;
this.loopNum=this.loopCount;
p=0;
-1==b.tweens.indexOf(this)&&b.tweens.push(this);
m=!0;
j=new ig.Timer;
for(var d in c)this.initEnd(d,c,l);
for(d in l)this.initStart(d,l,b,g),this.initDelta(d,t,b,l)
};
this.initDelta=function(b,c,d,e){
if("object"!==typeof e[b])c[b]=e[b]-d[b];
else for(subprop in e[b])c[b]||(c[b]={

}),this.initDelta(subprop,c[b],d[b],e[b])
};
this.propUpdate=function(b,c,
d,e,g){
if("object"!==typeof d[b])c[b]="undefined"!=typeof d[b]?d[b]+e[b]*g:c[b];
else for(subprop in d[b])this.propUpdate(subprop,c[b],d[b],e[b],g)
};
this.propSet=function(b,c,d){
if("object"!==typeof c[b])d[b]=c[b];
else for(subprop in c[b])d[b]||(d[b]={

}),this.propSet(subprop,c[b],d[b])
};
this.update=function(){
if(!m)return!1;
if(this.delay){
if(j.delta()<this.delay)return;
this.delay=0;
j.reset()
}if(this.paused||this.complete)return!1;
var c=(j.delta()+p)/this.duration,c=1<c?1:c,d=this.easing(c);
for(property in t)this.propUpdate(property,
b,g,t,d);
if(1<=c){
if(0==this.loopNum||!this.loop){
this.complete=!0;
if(this.onComplete)this.onComplete();
n&&n.start();
return!1
}if(this.loop==ig.Tween.Loop.Revert){
for(property in g)this.propSet(property,g,b);
p=0;
j.reset();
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
for(property in l)this.initDelta(property,t,b,l);
p=0;
j.reset();
-1!=this.loopNum&&this.loopNum--
}
}
};
this.pause=function(){
this.paused=!0;
p+=
j.delta()
};
this.resume=function(){
this.paused=!1;
j.reset()
};
this.stop=function(b){
b&&(this.loop=this.complete=this.paused=!1,p+=d,this.update());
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
return-b*
(b-2)
};
ig.Tween.Easing.Quadratic.EaseInOut=function(b){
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
return 1>(b*=2)?0.5*b*b*b*b:
-0.5*((b-=2)*b*b*b-2)
};
ig.Tween.Easing.Quintic.EaseIn=function(b){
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
ig.Tween.Easing.Exponential.EaseIn=
function(b){
return 0==b?0:Math.pow(2,10*(b-1))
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
return 1>(b/=0.5)?-0.5*(Math.sqrt(1-b*b)-
1):0.5*(Math.sqrt(1-(b-=2)*b)+1)
};
ig.Tween.Easing.Elastic.EaseIn=function(b){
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
ig.Tween.Easing.Elastic.EaseInOut=
function(b){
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
return 1>(b*=2)?0.5*b*b*(3.5949095*b-2.5949095):
0.5*((b-=2)*b*(3.5949095*b+2.5949095)+2)
};
ig.Tween.Easing.Bounce.EaseIn=function(b){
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
var l=window.innerHeight/mobileHeight,t=window.innerWidth/
mobileWidth;
g.css("left",this.pos.x*t);
g.css("top",this.pos.y*l);
g.css("width",this.size.x*t);
g.css("height",this.size.y*l)
}else l=w/2-destW/2,t=h/2-destH/2,console.log(l,t),g.css("left",l+this.pos.x*multiplier),g.css("top",t+this.pos.y*multiplier),g.css("width",this.size.x*multiplier),g.css("height",this.size.y*multiplier);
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
var t=Math.floor(this.pos.y*ig.sizeHandler.scaleRatioMultiplier.y)+"px",p=Math.floor(this.size.x*ig.sizeHandler.scaleRatioMultiplier.x)+"px";
d=Math.floor(this.size.y*ig.sizeHandler.scaleRatioMultiplier.y)+"px"
}else e=ig.domHandler.getElementById("#canvas"),e=ig.domHandler.getOffsets(e),t=e.top,e=Math.floor(e.left+this.pos.x*d)+"px",t=Math.floor(t+this.pos.y*d)+"px",p=Math.floor(this.size.x*
d)+"px",d=Math.floor(this.size.y*d)+"px";
ig.domHandler.css(g,{
"float":"left",position:"absolute",left:e,top:t,width:p,height:d,"z-index":3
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
type:ig.Entity.TYPE.A,gravityFactor:0,logo:new ig.AnimationSheet("media/graphics/sprites/btn-more-games.png",116,119),size:{
x:116,y:119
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

},update:function(){
this.parent();
var b=ig.game.getEntitiesByType(EntityPointerSelector)[0];
!0!=ig.game.gamePaused&&b.pos.x>this.pos.x&&b.pos.x<this.pos.x+this.size.x&&b.pos.y>this.pos.y&&b.pos.y<this.pos.y+this.size.y?this.setScale(1.02,1.02):this.setScale(1,1)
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
x:15,y:15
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
var l=w/2-destW/2,t=h/
2-destH/2;
w==mobileWidth?($("#"+g.id).css("left",this.pos.x),$("#"+g.id).css("top",this.pos.y)):($("#"+g.id).css("left",l+this.pos.x*multiplier),$("#"+g.id).css("top",t+this.pos.y*multiplier));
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
ig.module("plugins.fadekill").requires("impact.entity").defines(function(){
ig.Entity.inject({
fadeKillTimer:null,update:function(){
this.parent();
this.fadeKillTimer&&(this.currentAnim.alpha=this.fadeKillTimer.delta().map(-this.fadeKillTimer.target,0,1,0),0<this.fadeKillTimer.delta()&&this.kill())
},fadeKill:function(b){
this.fadeKillTimer=new ig.Timer(b)
}
})
});
ig.baked=!0;

ig.module("game.entities.level-selector").requires("impact.entity","plugins.fadekill").defines(function(){
EntityLevelSelector=ig.Entity.extend({
type:ig.Entity.TYPE.A,star:[new ig.Image("media/graphics/ui/star_xs.png"),new ig.Image("media/graphics/ui/star_xs_blank.png")],block:new ig.Image("media/graphics/ui/level-block.png"),size:{
x:90,y:90
},offset:{
x:-15,y:0
},animSheet:new ig.AnimationSheet("media/graphics/ui/level_select_sheet.png",63.5,85),init:function(b,c,d){
this.parent(b,c,d);
this.parent(b,
c,d);
this.animation=[this.addAnim("one",1,[0]),this.addAnim("two",1,[8]),this.addAnim("three",1,[4]),this.addAnim("four",1,[9]),this.addAnim("five",1,[5]),this.addAnim("six",1,[7]),this.addAnim("seven",1,[2]),this.addAnim("eight",1,[6]),this.addAnim("nine",1,[3]),this.addAnim("ten",1,[1]),this.addAnim("eleven",1,[10]),this.addAnim("twelve",1,[18]),this.addAnim("thirteen",1,[14]),this.addAnim("fourteen",1,[19]),this.addAnim("fifteen",1,[15]),this.addAnim("sixteen",1,[17]),this.addAnim("seventeen",
1,[12]),this.addAnim("eighteen",1,[16]),this.addAnim("nineteen",1,[13]),this.addAnim("twenty",1,[11])]
},update:function(){
this.parent();
1499<this.pos.x&&this.kill()
},clicked:function(){
if(this.isUnlocked){
ig.soundHandler.sfxPlayer.play("clickSound");
ig.game.levelSelected=this.levelToLoad;
for(i=0;
i<ig.game.level.length;
i++)ig.game.level[i].tween({
pos:{
x:ig.game.level[i].pos.x+1500
}
},0.5,{
easing:ig.Tween.Easing.Quartic.EaseIn
}).start();
ig.game.levelboard.tween({
pos:{
x:ig.game.levelboard.pos.x+1500
}
},
0.5,{
easing:ig.Tween.Easing.Quartic.EaseIn
}).start()
}
},draw:function(){
this.block.draw(this.pos.x+2,this.pos.y+2);
this.parent();
1==this.starRating?(this.star[0].draw(this.pos.x,this.pos.y-10),this.star[1].draw(this.pos.x+30,this.pos.y-10),this.star[1].draw(this.pos.x+60,this.pos.y-10)):2==this.starRating?(this.star[0].draw(this.pos.x,this.pos.y-10),this.star[0].draw(this.pos.x+30,this.pos.y-10),this.star[1].draw(this.pos.x+60,this.pos.y-10)):3==this.starRating?(this.star[0].draw(this.pos.x,this.pos.y-
10),this.star[0].draw(this.pos.x+30,this.pos.y-10),this.star[0].draw(this.pos.x+60,this.pos.y-10)):(this.star[1].draw(this.pos.x,this.pos.y-10),this.star[1].draw(this.pos.x+30,this.pos.y-10),this.star[1].draw(this.pos.x+60,this.pos.y-10))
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

ig.module("game.entities.select-controller").requires("impact.entity","game.entities.level-selector","plugins.tween").defines(function(){
EntitySelectController=ig.Entity.extend({
size:{
x:100,y:100
},init:function(b,c,d){
this.parent(b,c,d);
if(!ig.global.wm){
ig.game.spawnEntity(EntityPointerSelector,50,50);
ig.game.levelboard=ig.game.spawnEntity(EntityLevelBoard,-670,120);
ig.game.level=[ig.game.spawnEntity(EntityLevelSelector,-613.5,182),ig.game.spawnEntity(EntityLevelSelector,-493.5,182),ig.game.spawnEntity(EntityLevelSelector,
-373.5,182),ig.game.spawnEntity(EntityLevelSelector,-253.5,182),ig.game.spawnEntity(EntityLevelSelector,-133.5,182),ig.game.spawnEntity(EntityLevelSelector,-613.5,322),ig.game.spawnEntity(EntityLevelSelector,-493.5,322),ig.game.spawnEntity(EntityLevelSelector,-373.5,322),ig.game.spawnEntity(EntityLevelSelector,-253.5,322),ig.game.spawnEntity(EntityLevelSelector,-133.5,322)];
ig.game.levelboard.tween({
pos:{
x:130
}
},0.5,{
easing:ig.Tween.Easing.Quartic.EaseOut
}).start();
null!=ig.game.storage.get(ig.game.levelKey+
"star1")&&(ig.game.level[0].starRating=ig.game.storage.get(ig.game.levelKey+"star1"));
null!=ig.game.storage.get(ig.game.levelKey+"star2")&&(ig.game.level[1].starRating=ig.game.storage.get(ig.game.levelKey+"star2"));
null!=ig.game.storage.get(ig.game.levelKey+"star3")&&(ig.game.level[2].starRating=ig.game.storage.get(ig.game.levelKey+"star3"));
null!=ig.game.storage.get(ig.game.levelKey+"star4")&&(ig.game.level[3].starRating=ig.game.storage.get(ig.game.levelKey+"star4"));
null!=ig.game.storage.get(ig.game.levelKey+
"star5")&&(ig.game.level[4].starRating=ig.game.storage.get(ig.game.levelKey+"star5"));
null!=ig.game.storage.get(ig.game.levelKey+"star6")&&(ig.game.level[5].starRating=ig.game.storage.get(ig.game.levelKey+"star6"));
null!=ig.game.storage.get(ig.game.levelKey+"star7")&&(ig.game.level[6].starRating=ig.game.storage.get(ig.game.levelKey+"star7"));
null!=ig.game.storage.get(ig.game.levelKey+"star8")&&(ig.game.level[7].starRating=ig.game.storage.get(ig.game.levelKey+"star8"));
null!=ig.game.storage.get(ig.game.levelKey+
"star9")&&(ig.game.level[8].starRating=ig.game.storage.get(ig.game.levelKey+"star9"));
null!=ig.game.storage.get(ig.game.levelKey+"star10")&&(ig.game.level[9].starRating=ig.game.storage.get(ig.game.levelKey+"star10"));
b=120;
for(i=0;
5>i;
i++)ig.game.level[i].tween({
pos:{
x:66+b
}
},0.5,{
easing:ig.Tween.Easing.Quartic.EaseOut
}).start(),ig.game.level[i+5].tween({
pos:{
x:66+b
}
},0.5,{
easing:ig.Tween.Easing.Quartic.EaseOut
}).start(),b+=120;
null!=ig.game.storage.get(ig.game.levelKey+"levelsUnlocked")&&void 0!=
ig.game.storage.get(ig.game.levelKey+"levelsUnlocked")&&(ig.game.levelsUnlocked=ig.game.storage.get(ig.game.levelKey+"levelsUnlocked"));
for(i=0;
i<ig.game.levelsUnlocked;
i++)ig.game.level[i].isUnlocked=!0
}
},ready:function(){
for(var b=0;
10>b;
b++)ig.game.level[b].levelToLoad=b+1,ig.game.level[b].currentAnim=!0!=ig.game.level[b].isUnlocked?ig.game.level[b].animation[b+10]:ig.game.level[b].animation[b]
},update:function(){
this.parent()
}
});
EntityLevelBoard=ig.Entity.extend({
animSheet:new ig.AnimationSheet("media/graphics/ui/level_board1.png",
700,360),zIndex:-2,size:{
x:700,y:360
},init:function(b,c,d){
this.parent(b,c,d);
this.addAnim("idle",1,[0]);
this.closeBut=ig.game.spawnEntity(EntityCloseBut,this.pos.x+650,this.pos.y-30)
},update:function(){
this.parent();
this.closeBut.pos.x=this.pos.x+650;
1499<this.pos.x&&this.kill()
},kill:function(){
this.parent();
ig.game.spawnEntity(EntityRememberFace,288,100);
ig.game.spawnEntity(EntityTimer,50,200);
ig.game.spawnEntity(EntitySkipBut,730,250)
},draw:function(){
this.parent();
var b=this.pos.x+this.size.x/
2;
this.message=this.message=ig.system.context;
this.message.fillStyle="white";
this.message.font="55px bang_whack_pow";
this.message.textBaseline="top";
this.message.textAlign="center";
this.message.fillText(_STRINGS.Game.Select,b,30)
}
});
EntityRememberFace=ig.Entity.extend({
type:ig.Entity.TYPE.A,size:{
x:382.6,y:304
},zIndex:100,ray:new ig.Image("media/graphics/ui/ray2.png"),animSheet:new ig.AnimationSheet("media/graphics/ui/remember_face.png",382.6,380),init:function(b,c,d){
this.parent(b,c,d);
this.animation=
[this.addAnim("one",1,[0]),this.addAnim("two",1,[8]),this.addAnim("three",1,[4]),this.addAnim("four",1,[9]),this.addAnim("five",1,[5]),this.addAnim("six",1,[7]),this.addAnim("seven",1,[2]),this.addAnim("eight",1,[6]),this.addAnim("nine",1,[3]),this.addAnim("ten",1,[1])];
this.currentAnim=this.animation[ig.game.levelSelected-1]
},draw:function(){
this.ray.draw(this.pos.x-330,this.pos.y-355);
this.parent();
var b=this.pos.x+this.size.x/2,c=ig.system.height/20;
this.message=ig.system.context;
this.message.fillStyle=
"white";
this.message.font="bold 50px bang_whack_pow";
this.message.textBaseline="top";
this.message.fillText(_STRINGS.RememberFace.Message,b,c)
},update:function(){
this.parent()
}
});
EntityTimer=ig.Entity.extend({
type:ig.Entity.TYPE.A,size:{
x:188,y:210
},zIndex:100,timer:new ig.Timer,animSheet:new ig.AnimationSheet("media/graphics/ui/timer.png",188,210),init:function(b,c,d){
this.parent(b,c,d);
this.addAnim("idle",1,[0]);
this.timer.set(5);
this.tickSound=0
},update:function(){
this.parent();
0<Math.floor(this.timer.delta())&&
ig.game.director.jumpTo(LevelGame)
},draw:function(){
this.parent();
this.timeText=ig.system.context;
this.timeText.fillStyle="#a1335a";
this.timeText.font="100px bang_whack_pow";
this.timeText.textBaseline="middle";
ig.ua.mobile?this.timeText.fillText(-Math.floor(this.timer.delta()),this.pos.x-2+this.size.x/2,this.pos.y+20+this.size.y/2):this.timeText.fillText(-Math.floor(this.timer.delta()),this.pos.x-2+this.size.x/2,this.pos.y+13+this.size.y/2)
}
});
EntitySkipBut=ig.Entity.extend({
type:ig.Entity.TYPE.A,
size:{
x:144,y:80
},zIndex:100,timer:new ig.Timer,animSheet:new ig.AnimationSheet("media/graphics/ui/skip_but.png",144,80),init:function(b,c,d){
this.parent(b,c,d);
this.addAnim("idle",1,[0])
},update:function(){
this.parent()
},draw:function(){
this.parent();
this.Text=ig.system.context;
this.Text.fillStyle="#ffffff";
this.Text.font="bold 40px bang_whack_pow";
this.Text.textBaseline="middle";
this.Text.textAlign="center";
ig.ua.mobile?this.Text.fillText(_STRINGS.Game.Skip,this.pos.x+this.size.x/2,this.pos.y+this.size.y/
2):this.Text.fillText(_STRINGS.Game.Skip,this.pos.x+this.size.x/2,this.pos.y+this.size.y/2-2)
},clicked:function(){
ig.soundHandler.sfxPlayer.play("btnSound");
ig.game.director.jumpTo(LevelGame)
}
});
EntityCloseBut=ig.Entity.extend({
animSheet:new ig.AnimationSheet("media/graphics/ui/close_but.png",75,78),type:ig.Entity.TYPE.A,size:{
x:75,y:78
},zIndex:190,init:function(b,c,d){
this.parent(b,c,d);
this.addAnim("idle",1,[0])
},update:function(){
this.parent()
},clicked:function(){
ig.soundHandler.sfxPlayer.play("btnSound");

ig.game.director.jumpTo(LevelMenu)
}
})
});
ig.baked=!0;

ig.module("game.entities.settings").requires("impact.entity","plugins.scale","game.entities.select-controller").defines(function(){
EntitySettings=ig.Entity.extend({
type:ig.Entity.TYPE.A,animSheet:new ig.AnimationSheet("media/graphics/ui/settings-board.png",511,329),musicLogo:new ig.Image("media/graphics/ui/music_logo.png"),soundLogo:new ig.Image("media/graphics/ui/sound_logo.png"),settingsBar:new ig.Image("media/graphics/ui/settings_bar_empty.png"),size:{
x:511,y:329
},zIndex:760,init:function(b,c,
d){
ig.game.musicClicking=!1;
ig.game.soundClicking=!1;
this.parent(b,c,d);
this.addAnim("idle",1,[0]);
ig.game.openSettings=!0;
this.knob=null==ig.game.storage.get(ig.game.musicKey)||void 0==ig.game.storage.get(ig.game.musicKey)?ig.game.spawnEntity(EntitySettingsKnob,632,this.pos.y+100):ig.game.spawnEntity(EntitySettingsKnob,ig.game.storage.get(ig.game.musicKey),this.pos.y+100);
this.knob2=null==ig.game.storage.get(ig.game.soundKey)||void 0==ig.game.storage.get(ig.game.soundKey)?ig.game.spawnEntity(EntitySettingsKnob2,
632,this.pos.y+150):ig.game.spawnEntity(EntitySettingsKnob2,ig.game.storage.get(ig.game.soundKey),this.pos.y+150);
"game"==ig.game.openLevel?(this.backBtn=ig.game.spawnEntity(EntityResumeBut,this.pos.x+this.size.x/2-73,this.pos.y+220),this.backBtn.zIndex=this.zIndex+1,this.homeBtn=ig.game.spawnEntity(EntityHomeBut,this.pos.x+this.size.x/2-164,this.pos.y+210),this.homeBtn.zIndex=this.zIndex+1,this.homeBtn.setScale(0.8,0.8),this.nextBtn=ig.game.spawnEntity(EntityRestarBut,this.pos.x+this.size.x/2+70,
this.pos.y+210),this.nextBtn.setScale(0.65,0.65),this.nextBtn.zIndex=this.zIndex+1):"menu"==ig.game.openLevel&&(this.backBtn=ig.game.spawnEntity(EntityOkBut,this.pos.x+this.size.x/2-72,this.pos.y+220),this.backBtn.zIndex=this.zIndex+1);
ig.game.sortEntitiesDeferred()
},update:function(){
this.parent();
330>this.knob.pos.x?ig.soundHandler.muteBGM():ig.soundHandler.unmuteBGM();
330>this.knob2.pos.x?ig.soundHandler.muteSFX():ig.soundHandler.unmuteSFX();
ig.soundHandler.bgmPlayer.volume((this.knob.pos.x-320)/
320);
ig.soundHandler.sfxPlayer.volume((this.knob2.pos.x-320)/320);
ig.game.storage.set(ig.game.musicKey,this.knob.pos.x);
ig.game.storage.set(ig.game.soundKey,this.knob2.pos.x);
-399>this.pos.y&&this.kill();
this.knob.pos.y=this.pos.y+100;
this.knob2.pos.y=this.pos.y+150;
"menu"!=ig.game.openLevel?(this.backBtn.pos.y=this.pos.y+190,this.homeBtn.pos.y=this.pos.y+210,this.nextBtn.pos.y=this.pos.y+210):this.backBtn.pos.y=this.pos.y+220
},draw:function(){
this.parent();
this.message=ig.system.context;
this.message.fillStyle=
"white";
this.message.font="60px bang_whack_pow";
this.message.textBaseline="middle";
this.message.textAlign="center";
"game"==ig.game.openLevel?this.message.fillText(_STRINGS.Game.Pause,this.pos.x+this.size.x/2,this.pos.y+this.size.y/6):"menu"==ig.game.openLevel&&this.message.fillText(_STRINGS.Game.Setting,this.pos.x+this.size.x/2,this.pos.y+this.size.y/6);
this.musicLogo.draw(this.pos.x+50,this.pos.y+100);
this.soundLogo.draw(this.pos.x+50,this.pos.y+150);
this.settingsBar.draw(this.pos.x+100,this.pos.y+
110);
this.settingsBar.draw(this.pos.x+100,this.pos.y+160)
},kill:function(){
this.parent();
this.knob.kill();
this.knob2.kill();
this.backBtn.kill();
ig.game.openSettings=!1;
ig.game.gamePaused=!1;
"game"==ig.game.openLevel&&(this.homeBtn.kill(),this.nextBtn.kill())
}
});
EntitySettingsKnob=ig.Entity.extend({
animSheet:new ig.AnimationSheet("media/graphics/ui/settings_knob.png",40,36),size:{
x:40,y:36
},type:ig.Entity.TYPE.A,init:function(b,c,d){
this.parent(b,c,d);
this.addAnim("idle",1,[0]);
this.zIndex=1E4
},clicked:function(){
ig.game.soundClicking=
!1;
ig.soundHandler.sfxPlayer.play("btnSound");
ig.game.musicClicking=!0
},clicking:function(){
if(!ig.game.soundClicking){
var b=ig.game.getEntitiesByType(EntityPointer)[0];
334<=b.pos.x&&644>=b.pos.x&&(this.pos.x=b.pos.x+0.5*b.size.x-this.size.x/2)
}
},released:function(){
ig.game.soundClicking||(ig.soundHandler.sfxPlayer.play("btnSound"),ig.game.musicClicking=!1)
}
});
EntitySettingsKnob2=ig.Entity.extend({
animSheet:new ig.AnimationSheet("media/graphics/ui/settings_knob.png",40,36),size:{
x:40,y:36
},type:ig.Entity.TYPE.A,
init:function(b,c,d){
this.parent(b,c,d);
this.addAnim("idle",1,[0]);
this.zIndex=1E4
},clicked:function(){
ig.soundHandler.sfxPlayer.play("btnSound");
ig.game.soundClicking=!0;
ig.game.musicClicking=!1
},clicking:function(){
if(!ig.game.musicClicking){
var b=ig.game.getEntitiesByType(EntityPointer)[0];
334<=b.pos.x&&644>=b.pos.x&&(this.pos.x=b.pos.x+0.5*b.size.x-this.size.x/2)
}
},released:function(){
ig.game.musicClicking||(ig.soundHandler.sfxPlayer.play("btnSound"),ig.game.soundClicking=!1)
},update:function(){
this.parent()
}
});

EntityRestarBut=ig.Entity.extend({
animSheet:new ig.AnimationSheet("media/graphics/ui/back_but.png",109,112),type:ig.Entity.TYPE.A,size:{
x:109,y:112
},zIndex:190,init:function(b,c,d){
this.parent(b,c,d);
this.addAnim("idle",1,[0])
},update:function(){
this.parent()
},clicked:function(){
this.setScale(0.5,0.5);
ig.soundHandler.sfxPlayer.play("btnSound");
"game"==ig.game.openLevel&&(ig.game.gamePaused=!1);
ig.game.director.jumpTo(LevelOver);
ig.game.spawnEntity(EntityRememberFace,288,100);
ig.game.spawnEntity(EntityTimer,
50,200);
ig.game.spawnEntity(EntitySkipBut,730,250)
},released:function(){
this.setScale(0.65,0.65)
}
});
EntityResumeBut=ig.Entity.extend({
animSheet:new ig.AnimationSheet("media/graphics/ui/play_but.png",147,147),type:ig.Entity.TYPE.A,size:{
x:147,y:147
},zIndex:190,init:function(b,c,d){
this.parent(b,c,d);
this.addAnim("idle",1,[0]);
this.setScale(0.7,0.7)
},update:function(){
this.parent();
var b=ig.game.getEntitiesByType(EntityPointerSelector)[0];
(b.pos.x<this.pos.x||b.pos.x>this.pos.x+this.size.x)&&(b.pos.y<
this.pos.y||b.pos.y>this.pos.y+this.size.y)&&this.setScale(0.7,0.7)
},clicked:function(){
ig.game.getEntitiesByType(EntityPauseBut)[0].paused&&(this.setScale(0.6,0.6),ig.soundHandler.sfxPlayer.play("btnSound"),"game"==ig.game.openLevel&&(ig.game.getEntitiesByType(EntityPauseBut)[0].paused=!1,this.settingTween=ig.game.getEntitiesByType(EntitySettings)[0].tween({
pos:{
y:-400
}
},0.6),this.settingTween.delay=0.3,this.settingTween.easing=ig.Tween.Easing.Back.EaseIn,this.settingTween.start()))
},released:function(){
this.setScale(0.7,
0.7)
}
});
EntityPauseBut=ig.Entity.extend({
size:{
x:90,y:93
},type:ig.Entity.TYPE.B,animSheet:new ig.AnimationSheet("media/graphics/ui/pause_but.png",90,93),paused:!1,zIndex:500,init:function(b,c,d){
this.parent(b,c,d);
this.addAnim("idle",1,[0]);
this.setScale(0.8,0.8)
},clicked:function(){
!1==this.paused&&!1==ig.game.openSettings&&(ig.soundHandler.sfxPlayer.play("btnSound"),this.setScale(0.7,0.7),this.paused=ig.game.gamePaused=!0,this.settingBoard=ig.game.spawnEntity(EntitySettings,235,-370),this.tween=
this.settingBoard.tween({
pos:{
y:110
}
},0.9),this.tween.easing=ig.Tween.Easing.Bounce.EaseOut,this.tween.start())
},released:function(){
this.setScale(0.8,0.8)
},update:function(){
this.parent();
var b=ig.game.getEntitiesByType(EntityPointerSelector)[0];
(b.pos.x<this.pos.x||b.pos.x>this.pos.x+this.size.x)&&(b.pos.y<this.pos.y||b.pos.y>this.pos.y+this.size.y)&&this.setScale(0.8,0.8)
}
});
EntityHomeBut=ig.Entity.extend({
animSheet:new ig.AnimationSheet("media/graphics/ui/home_but.png",88,89),type:ig.Entity.TYPE.A,
size:{
x:88,y:89
},zIndex:190,init:function(b,c,d){
this.parent(b,c,d);
this.addAnim("idle",1,[0])
},update:function(){
this.parent()
},clicked:function(){
this.setScale(0.75,0.75);
ig.soundHandler.sfxPlayer.play("btnSound");
ig.game.gamePaused=!1;
ig.game.openLevel="menu";
ig.game.director.jumpTo(LevelMenu)
}
});
EntityNextBut=ig.Entity.extend({
animSheet:new ig.AnimationSheet("media/graphics/ui/next_but.png",88,89),type:ig.Entity.TYPE.A,size:{
x:88,y:89
},zIndex:190,init:function(b,c,d){
this.parent(b,c,d);
this.addAnim("idle",
1,[0])
},update:function(){
this.parent();
var b=ig.game.getEntitiesByType(EntityPointerSelector)[0];
(b.pos.x<this.pos.x||b.pos.x>this.pos.x+this.size.x)&&(b.pos.y<this.pos.y||b.pos.y>this.pos.y+this.size.y)&&this.setScale(0.9,0.9)
},clicked:function(){
ig.game.levelsUnlocked<=ig.game.levelSelected&&10!=ig.game.levelSelected||(this.setScale(0.75,0.75),ig.soundHandler.sfxPlayer.play("btnSound"),ig.game.gamePaused=!1,10!=ig.game.levelSelected?(ig.game.levelSelected+=1,ig.game.director.jumpTo(LevelOver),
ig.game.spawnEntity(EntityRememberFace,288,100),ig.game.spawnEntity(EntityTimer,50,200),ig.game.spawnEntity(EntitySkipBut,730,250)):ig.game.director.jumpTo(LevelSelect))
},released:function(){
ig.game.levelsUnlocked<=ig.game.levelSelected&&10!=ig.game.levelSelected||this.setScale(0.8,0.8)
}
});
EntityBackBut=ig.Entity.extend({
animSheet:new ig.AnimationSheet("media/graphics/ui/restart_but.png",68,70),size:{
x:68,y:70
},type:ig.Entity.TYPE.A,zIndex:300,init:function(b,c,d){
this.parent(b,c,d);
this.addAnim("idle",
1,[0])
},clicked:function(){
ig.soundHandler.sfxPlayer.play("btnSound");
ig.game.gamePaused=!1;
ig.game.getEntitiesByType(EntityPauseBut)[0].paused=!1;
this.settingTween=ig.game.getEntitiesByType(EntitySettings)[0].tween({
pos:{
y:-400
}
},0.6);
this.settingTween.delay=0.3;
this.settingTween.easing=ig.Tween.Easing.Back.EaseIn;
this.settingTween.start()
}
});
EntityOkBut=ig.Entity.extend({
animSheet:new ig.AnimationSheet("media/graphics/ui/skip_but.png",144,80),size:{
x:144,y:77
},type:ig.Entity.TYPE.A,init:function(b,
c,d){
this.parent(b,c,d);
this.clickedOnce=!1;
this.addAnim("idle",1,[0]);
_SETTINGS.MoreGames.Enabled&&ig.game.getEntityByName("moregames").hide()
},clicked:function(){
this.clickedOnce||(ig.soundHandler.sfxPlayer.play("btnSound"),this.setScale(0.9,0.9),this.clickedOnce=!0,ig.game.getEntitiesByType(EntitySettingsBut)[0].paused=!1,this.settingTween=ig.game.settingsScreen.tween({
pos:{
y:-400
}
},0.5),this.settingTween.delay=0.3,this.settingTween.easing=ig.Tween.Easing.Back.EaseIn,this.settingTween.start(),
_SETTINGS.MoreGames.Enabled&&ig.game.getEntityByName("moregames").show())
},draw:function(){
this.parent();
ig.system.context.measureText(_STRINGS.Game.Ok);
this.message=ig.system.context;
this.message.fillStyle="white";
this.message.font="bold 40px bang_whack_pow";
this.message.textBaseline="middle";
this.message.textAlign="center";
ig.ua.mobile?this.message.fillText(_STRINGS.Game.Ok,this.pos.x-3+this.size.x/2,this.pos.y+2+this.size.y/2):this.message.fillText(_STRINGS.Game.Ok,this.pos.x-3+this.size.x/2,this.pos.y+
this.size.y/2)
},released:function(){
this.setScale(1,1)
}
})
});
ig.baked=!0;

ig.module("game.entities.menu-controller").requires("impact.entity","game.entities.settings","game.entities.buttons.button-more-games","plugins.scale").defines(function(){
EntityMenuController=ig.Entity.extend({
size:{
x:100,y:100
},init:function(b,c,d){
this.parent(b,c,d);
ig.global.wm||(ig.game.spawnEntity(EntityPointerSelector,50,50),ig.game.openLevel="menu",_SETTINGS.MoreGames.Enabled&&ig.game.spawnEntity(EntityButtonMoreGames,280,360),ig.game.spawnEntity(EntityPlayBut,406,260),ig.game.spawnEntity(EntitySettingsBut,
563,360))
},update:function(){
this.parent()
}
});
EntityPlayBut=ig.Entity.extend({
animSheet:new ig.AnimationSheet("media/graphics/ui/play_but.png",147,147),type:ig.Entity.TYPE.A,size:{
x:147,y:147
},zIndex:190,init:function(b,c,d){
this.parent(b,c,d);
this.addAnim("idle",1,[0])
},update:function(){
this.parent();
var b=ig.game.getEntitiesByType(EntityPointerSelector)[0];
!0!=ig.game.gamePaused&&b.pos.x>this.pos.x&&b.pos.x<this.pos.x+this.size.x&&b.pos.y>this.pos.y&&b.pos.y<this.pos.y+this.size.y?this.setScale(1.02,
1.02):this.setScale(1,1)
},clicked:function(){
ig.game.gamePaused||(ig.soundHandler.sfxPlayer.play("btnSound"),ig.game.director.jumpTo(LevelSelect))
}
});
EntitySettingsBut=ig.Entity.extend({
animSheet:new ig.AnimationSheet("media/graphics/ui/settings_but.png",116,120),size:{
x:116,y:120
},type:ig.Entity.TYPE.A,zIndex:300,init:function(b,c,d){
this.parent(b,c,d);
this.addAnim("idle",1,[0]);
ig.game.openLevel="menu"
},clicked:function(){
!0!=ig.game.gamePaused&&(ig.soundHandler.sfxPlayer.play("btnSound"),ig.game.gamePaused=
!0,ig.game.settingsScreen=ig.game.spawnEntity(EntitySettings,235,-370),this.tween=ig.game.settingsScreen.tween({
pos:{
y:110
}
},0.9),this.tween.easing=ig.Tween.Easing.Bounce.EaseOut,this.tween.start())
},update:function(){
this.parent();
var b=ig.game.getEntitiesByType(EntityPointerSelector)[0];
!0!=ig.game.gamePaused&&b.pos.x>this.pos.x&&b.pos.x<this.pos.x+this.size.x&&b.pos.y>this.pos.y&&b.pos.y<this.pos.y+this.size.y?this.setScale(1.02,1.02):this.setScale(1,1)
}
})
});
ig.baked=!0;

ig.module("game.levels.menu").requires("impact.image","game.entities.menu-controller").defines(function(){
LevelMenu={
entities:[{
type:"EntityMenuController",x:680,y:240
}],layer:[{
name:"background",width:32,height:18,linkWithCollision:!1,visible:1,tilesetName:"media/graphics/backgrounds/mobile/menu_background.png",repeat:!1,preRender:!1,distance:"1",tilesize:30,foreground:!1,data:[[1,2,3,4,5,6,7,8,9,10,11,12,13,14,15,16,17,18,19,20,21,22,23,24,25,26,27,28,29,30,31,32],[33,34,35,36,37,38,39,40,41,42,
43,44,45,46,47,48,49,50,51,52,53,54,55,56,57,58,59,60,61,62,63,64],[65,66,67,68,69,70,71,72,73,74,75,76,77,78,79,80,81,82,83,84,85,86,87,88,89,90,91,92,93,94,95,96],[97,98,99,100,101,102,103,104,105,106,107,108,109,110,111,112,113,114,115,116,117,118,119,120,121,122,123,124,125,126,127,128],[129,130,131,132,133,134,135,136,137,138,139,140,141,142,143,144,145,146,147,148,149,150,151,152,153,154,155,156,157,158,159,160],[161,162,163,164,165,166,167,168,169,170,171,172,173,174,175,176,177,178,179,180,
181,182,183,184,185,186,187,188,189,190,191,192],[193,194,195,196,197,198,199,200,201,202,203,204,205,206,207,208,209,210,211,212,213,214,215,216,217,218,219,220,221,222,223,224],[225,226,227,228,229,230,231,232,233,234,235,236,237,238,239,240,241,242,243,244,245,246,247,248,249,250,251,252,253,254,255,256],[257,258,259,260,261,262,263,264,265,266,267,268,269,270,271,272,273,274,275,276,277,278,279,280,281,282,283,284,285,286,287,288],[289,290,291,292,293,294,295,296,297,298,299,300,301,302,303,304,
305,306,307,308,309,310,311,312,313,314,315,316,317,318,319,320],[321,322,323,324,325,326,327,328,329,330,331,332,333,334,335,336,337,338,339,340,341,342,343,344,345,346,347,348,349,350,351,352],[353,354,355,356,357,358,359,360,361,362,363,364,365,366,367,368,369,370,371,372,373,374,375,376,377,378,379,380,381,382,383,384],[385,386,387,388,389,390,391,392,393,394,395,396,397,398,399,400,401,402,403,404,405,406,407,408,409,410,411,412,413,414,415,416],[417,418,419,420,421,422,423,424,425,426,427,428,
429,430,431,432,433,434,435,436,437,438,439,440,441,442,443,444,445,446,447,448],[449,450,451,452,453,454,455,456,457,458,459,460,461,462,463,464,465,466,467,468,469,470,471,472,473,474,475,476,477,478,479,480],[481,482,483,484,485,486,487,488,489,490,491,492,493,494,495,496,497,498,499,500,501,502,503,504,505,506,507,508,509,510,511,512],[513,514,515,516,517,518,519,520,521,522,523,524,525,526,527,528,529,530,531,532,533,534,535,536,537,538,539,540,541,542,543,544],[545,546,547,548,549,550,551,552,
553,554,555,556,557,558,559,560,561,562,563,564,565,566,567,568,569,570,571,572,573,574,575,576]]
}]
};
LevelMenuResources=[new ig.Image("media/graphics/backgrounds/mobile/menu_background.png")]
});
ig.baked=!0;

ig.module("game.entities.over-controller").requires("impact.entity","plugins.tween").defines(function(){
EntityOverController=ig.Entity.extend({
starSmall:new ig.Image("media/graphics/ui/star_small.png"),starSmallBlank:new ig.Image("media/graphics/ui/star_small_blank.png"),ray:new ig.Image("media/graphics/ui/ray.png"),size:{
x:100,y:100
},init:function(b,c,d){
this.parent(b,c,d);
ig.game.spawnEntity(EntityPointerSelector,50,50)
},update:function(){
this.parent()
},draw:function(){
this.parent()
}
});
EntityOverBoard=
ig.Entity.extend({
type:ig.Entity.TYPE.A,animSheet:new ig.AnimationSheet("media/graphics/ui/settings-board.png",511,329),size:{
x:511,y:329
},zIndex:800,init:function(b,c,d){
this.parent(b,c,d);
this.addAnim("idle",1,[0]);
this.timer=new ig.Timer;
this.timer.set(0.1);
this.tween=this.tween({
pos:{
y:80
}
},0.9);
this.tween.easing=ig.Tween.Easing.Bounce.EaseOut;
this.tween.start();
this.blankStars=[ig.game.spawnEntity(EntitySmallStarBlank,303,-90),ig.game.spawnEntity(EntitySmallStarBlank,433,-90),ig.game.spawnEntity(EntitySmallStarBlank,
568,-90)];
3==ig.game.stars?(this.stars=[ig.game.spawnEntity(EntitySmallStar,303,-90),ig.game.spawnEntity(EntitySmallStar,433,-90),ig.game.spawnEntity(EntitySmallStar,568,-90)],this.stars[0].tween.delay=0.9,this.stars[1].tween.delay=1.3,this.stars[2].tween.delay=1.7):2==ig.game.stars?(this.stars=[ig.game.spawnEntity(EntitySmallStar,303,-90),ig.game.spawnEntity(EntitySmallStar,433,-90)],this.stars[0].tween.delay=0.9,this.stars[1].tween.delay=1.3):1==ig.game.stars?(this.stars=[ig.game.spawnEntity(EntitySmallStar,
303,-90)],this.stars[0].tween.delay=0.9):this.stars=[];
ig.game.win?(this.restartBut=ig.game.spawnEntity(EntityRestarBut,this.pos.x+this.size.x/2-50,-10),this.homeBut=ig.game.spawnEntity(EntityHomeBut,this.restartBut.pos.x-103,-10),this.nextBut=ig.game.spawnEntity(EntityNextBut,this.restartBut.pos.x+this.restartBut.size.x+13,-10),this.restartBut.zIndex=1E3,this.homeBut.zIndex=1E3,this.nextBut.zIndex=1E3,ig.game.sortEntitiesDeferred(),this.restartBut.setScale(0.9,0.9),this.homeBut.setScale(0.9,0.9),
this.nextBut.setScale(0.9,0.9)):(this.restartBut=ig.game.spawnEntity(EntityRestarBut,this.pos.x+this.size.x/2,-10),this.homeBut=ig.game.spawnEntity(EntityHomeBut,this.restartBut.pos.x-103,-10),this.restartBut.zIndex=1E3,this.homeBut.zIndex=1E3,ig.game.sortEntitiesDeferred(),this.restartBut.setScale(0.75,0.75),this.homeBut.setScale(0.9,0.9))
},update:function(){
this.parent();
var b=0.9;
for(i=0;
i<this.stars.length;
i++)this.stars[i].pos.y=this.pos.y+90,0.9<this.timer.delta()&&this.timer.delta()>b&&1.8>=
b&&(this.stars[i].currentAnim.alpha=1,b+=0.4);
for(i=0;
i<this.blankStars.length;
i++)this.blankStars[i].pos.y=this.pos.y+90;
this.restartBut.pos.y=ig.game.win?this.pos.y+270:this.pos.y+280;
this.homeBut.pos.y=this.pos.y+280;
ig.game.win&&(this.nextBut.pos.y=this.pos.y+280)
},draw:function(){
this.parent();
this.message=ig.system.context;
this.message.fillStyle="white";
this.message.font="bold 60px bang_whack_pow";
this.message.textBaseline="middle";
this.message.textAlign="center";
ig.game.win?this.message.fillText(_STRINGS.Goodjob.Message,
this.pos.x+this.size.x/2,this.pos.y+this.size.y/6):this.message.fillText(_STRINGS.Goodjob.Over,this.pos.x-2+this.size.x/2,this.pos.y+this.size.y/6);
this.message2=ig.system.context;
this.message2.fillStyle="#a1335a";
this.message2.font="bold 42px bang_whack_pow";
this.message2.textBaseline="top";
this.message2.textBaseline="middle";
this.message2.textAlign="center";
this.message2.fillText("Score: "+ig.game.score,this.pos.x+this.size.x/2,this.pos.y+7*this.size.y/10)
}
});
EntitySmallStarBlank=ig.Entity.extend({
zIndex:998,
name:"blank",animSheet:new ig.AnimationSheet("media/graphics/ui/star_small_blank.png",99,95),size:{
x:99,y:95
},init:function(b,c,d){
this.parent(b,c,d);
this.addAnim("idle",1,[0]);
this.currentAnim.alpha=1
}
});
EntitySmallStar=ig.Entity.extend({
zIndex:1E3,name:"star",animSheet:new ig.AnimationSheet("media/graphics/ui/star_small.png",99,95),size:{
x:99,y:95
},init:function(b,c,d){
this.parent(b,c,d);
this.sound=!1;
this.addAnim("idle",1,[0]);
this.currentAnim.alpha=0;
this.tween=this.tween({
currentAnim:{
angle:2*
Math.PI
}
},0.6,{
easing:ig.Tween.Easing.Quartic.EaseOut
});
this.tween.start()
},update:function(){
this.parent();
0.7<this.currentAnim.angle&&!this.sound&&(ig.soundHandler.sfxPlayer.play("starSound"),this.sound=!0)
}
})
});
ig.baked=!0;

ig.module("game.levels.over").requires("impact.image","game.entities.over-controller").defines(function(){
LevelOver={
entities:[{
type:"EntityOverController",x:452,y:248
}],layer:[{
name:"background",width:32,height:18,linkWithCollision:!1,visible:1,tilesetName:"media/graphics/backgrounds/mobile/background.png",repeat:!1,preRender:!1,distance:"1",tilesize:30,foreground:!1,data:[[1,2,3,4,5,6,7,8,9,10,11,12,13,14,15,16,17,18,19,20,21,22,23,24,25,26,27,28,29,30,31,32],[33,34,35,36,37,38,39,40,41,42,43,44,
45,46,47,48,49,50,51,52,53,54,55,56,57,58,59,60,61,62,63,64],[65,66,67,68,69,70,71,72,73,74,75,76,77,78,79,80,81,82,83,84,85,86,87,88,89,90,91,92,93,94,95,96],[97,98,99,100,101,102,103,104,105,106,107,108,109,110,111,112,113,114,115,116,117,118,119,120,121,122,123,124,125,126,127,128],[129,130,131,132,133,134,135,136,137,138,139,140,141,142,143,144,145,146,147,148,149,150,151,152,153,154,155,156,157,158,159,160],[161,162,163,164,165,166,167,168,169,170,171,172,173,174,175,176,177,178,179,180,181,
182,183,184,185,186,187,188,189,190,191,192],[193,194,195,196,197,198,199,200,201,202,203,204,205,206,207,208,209,210,211,212,213,214,215,216,217,218,219,220,221,222,223,224],[225,226,227,228,229,230,231,232,233,234,235,236,237,238,239,240,241,242,243,244,245,246,247,248,249,250,251,252,253,254,255,256],[257,258,259,260,261,262,263,264,265,266,267,268,269,270,271,272,273,274,275,276,277,278,279,280,281,282,283,284,285,286,287,288],[289,290,291,292,293,294,295,296,297,298,299,300,301,302,303,304,305,
306,307,308,309,310,311,312,313,314,315,316,317,318,319,320],[321,322,323,324,325,326,327,328,329,330,331,332,333,334,335,336,337,338,339,340,341,342,343,344,345,346,347,348,349,350,351,352],[353,354,355,356,357,358,359,360,361,362,363,364,365,366,367,368,369,370,371,372,373,374,375,376,377,378,379,380,381,382,383,384],[385,386,387,388,389,390,391,392,393,394,395,396,397,398,399,400,401,402,403,404,405,406,407,408,409,410,411,412,413,414,415,416],[417,418,419,420,421,422,423,424,425,426,427,428,429,
430,431,432,433,434,435,436,437,438,439,440,441,442,443,444,445,446,447,448],[449,450,451,452,453,454,455,456,457,458,459,460,461,462,463,464,465,466,467,468,469,470,471,472,473,474,475,476,477,478,479,480],[481,482,483,484,485,486,487,488,489,490,491,492,493,494,495,496,497,498,499,500,501,502,503,504,505,506,507,508,509,510,511,512],[513,514,515,516,517,518,519,520,521,522,523,524,525,526,527,528,529,530,531,532,533,534,535,536,537,538,539,540,541,542,543,544],[545,546,547,548,549,550,551,552,553,
554,555,556,557,558,559,560,561,562,563,564,565,566,567,568,569,570,571,572,573,574,575,576]]
}]
};
LevelOverResources=[new ig.Image("media/graphics/backgrounds/mobile/background.png")]
});
ig.baked=!0;

ig.module("game.levels.select").requires("impact.image","game.entities.select-controller").defines(function(){
LevelSelect={
entities:[{
type:"EntitySelectController",x:232,y:288
}],layer:[{
name:"background",width:32,height:18,linkWithCollision:!1,visible:1,tilesetName:"media/graphics/backgrounds/mobile/background.png",repeat:!1,preRender:!1,distance:"1",tilesize:30,foreground:!1,data:[[1,2,3,4,5,6,7,8,9,10,11,12,13,14,15,16,17,18,19,20,21,22,23,24,25,26,27,28,29,30,31,32],[33,34,35,36,37,38,39,40,41,
42,43,44,45,46,47,48,49,50,51,52,53,54,55,56,57,58,59,60,61,62,63,64],[65,66,67,68,69,70,71,72,73,74,75,76,77,78,79,80,81,82,83,84,85,86,87,88,89,90,91,92,93,94,95,96],[97,98,99,100,101,102,103,104,105,106,107,108,109,110,111,112,113,114,115,116,117,118,119,120,121,122,123,124,125,126,127,128],[129,130,131,132,133,134,135,136,137,138,139,140,141,142,143,144,145,146,147,148,149,150,151,152,153,154,155,156,157,158,159,160],[161,162,163,164,165,166,167,168,169,170,171,172,173,174,175,176,177,178,179,
180,181,182,183,184,185,186,187,188,189,190,191,192],[193,194,195,196,197,198,199,200,201,202,203,204,205,206,207,208,209,210,211,212,213,214,215,216,217,218,219,220,221,222,223,224],[225,226,227,228,229,230,231,232,233,234,235,236,237,238,239,240,241,242,243,244,245,246,247,248,249,250,251,252,253,254,255,256],[257,258,259,260,261,262,263,264,265,266,267,268,269,270,271,272,273,274,275,276,277,278,279,280,281,282,283,284,285,286,287,288],[289,290,291,292,293,294,295,296,297,298,299,300,301,302,303,
304,305,306,307,308,309,310,311,312,313,314,315,316,317,318,319,320],[321,322,323,324,325,326,327,328,329,330,331,332,333,334,335,336,337,338,339,340,341,342,343,344,345,346,347,348,349,350,351,352],[353,354,355,356,357,358,359,360,361,362,363,364,365,366,367,368,369,370,371,372,373,374,375,376,377,378,379,380,381,382,383,384],[385,386,387,388,389,390,391,392,393,394,395,396,397,398,399,400,401,402,403,404,405,406,407,408,409,410,411,412,413,414,415,416],[417,418,419,420,421,422,423,424,425,426,427,
428,429,430,431,432,433,434,435,436,437,438,439,440,441,442,443,444,445,446,447,448],[449,450,451,452,453,454,455,456,457,458,459,460,461,462,463,464,465,466,467,468,469,470,471,472,473,474,475,476,477,478,479,480],[481,482,483,484,485,486,487,488,489,490,491,492,493,494,495,496,497,498,499,500,501,502,503,504,505,506,507,508,509,510,511,512],[513,514,515,516,517,518,519,520,521,522,523,524,525,526,527,528,529,530,531,532,533,534,535,536,537,538,539,540,541,542,543,544],[545,546,547,548,549,550,551,
552,553,554,555,556,557,558,559,560,561,562,563,564,565,566,567,568,569,570,571,572,573,574,575,576]]
}]
};
LevelSelectResources=[new ig.Image("media/graphics/backgrounds/mobile/background.png")]
});
ig.baked=!0;

ig.module("game.entities.face-features").requires("impact.entity","plugins.scale").defines(function(){
var b=function(b){
if("hair"==b)return ig.game.hair="free";
if("nose"==b)return ig.game.nose="free";
if("mouth"==b)return ig.game.mouth="free";
if("eyeL"==b)return ig.game.eyeL="free";
if("eyeR"==b)return ig.game.eyeR="free";
if("cheekR"==b)return ig.game.cheekR="free";
if("cheekL"==b)return ig.game.cheekL="free";
if("browL"==b)return ig.game.browL="free";
if("browR"==b)return ig.game.browR="free";
if("clipR"==
b)return ig.game.clipR="free";
if("clipL"==b)return ig.game.clipL="free";
if("pin"==b)return ig.game.pin="free";
if("eyeglasses"==b)return ig.game.eyeglasses="free";
if("mustache"==b)return ig.game.mustache="free";
if("crown"==b)return ig.game.crown="free";
if("eyeC"==b)return ig.game.eyeC="free";
if("earringL"==b)return ig.game.earringL="free";
if("earringR"==b)return ig.game.earringR="free"
};
EntityFaceFeatures=ig.Entity.extend({
init:function(b,d,e){
this.parent(b,d,e);
this.setScale(0.85,0.85);
this.slotOccupied=
"none";
this.isPlaced=!1;
this.origPosx=this.pos.x;
this.origPosy=this.pos.y;
this.addAnim("idle",1,[0])
},update:function(){
this.parent()
},clicked:function(){
ig.game.gamePaused||1==ig.game.levelSelected&&"mouth1"!=this.name&&"eyeR"!=this.name&&"eyeL"!=this.name&&"nose"!=this.name||(ig.soundHandler.sfxPlayer.play("clickSound"),this.prevPos=this.pos.x,ig.game.sortEntitiesDeferred())
},clicking:function(){
if(!(ig.game.gamePaused||1==ig.game.levelSelected&&"mouth1"!=this.name&&"eyeR"!=this.name&&"eyeL"!=this.name&&
"nose"!=this.name)){
this.setScale(1,1);
this.zIndex=200;
var b=ig.game.getEntitiesByType(EntityPointer)[0];
this.pos.x=b.pos.x+0.5*b.size.x-this.size.x/2;
this.pos.y=b.pos.y+0.5*b.size.y-this.size.y/2;
this.centerX=b.pos.x;
this.centerY=b.pos.y
}
},released:function(){
if(!(ig.game.gamePaused||1==ig.game.levelSelected&&"mouth1"!=this.name&&"eyeR"!=this.name&&"eyeL"!=this.name&&"nose"!=this.name)){
ig.soundHandler.sfxPlayer.play("clickSound");
this.zIndex=100;
ig.game.sortEntitiesDeferred();
var c=0,d=0,e=0,g=
0,l=0,t=0,p=0,j=0,m=0,n=0,r=0,v=0,q=0,B=0,D=0,C=0,E=0,A=0,T=0,V=0,I=0,ma=0,W=0,da=0,va=0,wa=0,xa=0,N=0,X=0,ea=0,ya=0,ha=0,z=0,za=0,Ha=0,Ia=0;
1==ig.game.levelSelected?(c=270,d=187,e=270,g=330,l=270,t=385,p=310,j=300,m=233,n=300,r=332,v=325,q=209,B=325,D=317,C=267,E=227,A=267):2==ig.game.levelSelected?(c=270,d=205,e=273,g=330,l=273,t=384,D=323,C=250,E=222,A=250,X=270,ea=298):3==ig.game.levelSelected?(X=270,ea=305,c=270,d=200,e=270,g=324,l=268,t=375,p=310,j=300,m=227,n=300,r=329,v=335,q=212,B=335,D=
315,C=267,E=222,A=267):4==ig.game.levelSelected?(c=270,d=260,e=270,g=354,l=268,t=389,p=322,j=314,m=220,n=314,r=329,v=354,q=212,B=354,Ha=270,Ia=316):5==ig.game.levelSelected?(c=270,d=220,e=270,g=325,l=268,t=375,p=315,j=295,m=224,n=295,r=329,v=325,q=212,B=325,D=317,C=267,E=222,A=267,W=270,da=155,ya=270,ha=348):6==ig.game.levelSelected?(c=272.8,d=219,e=270,g=325,l=268,t=366,r=337,v=336,q=196,B=336,X=270,ea=310,W=324,da=192,z=177,za=173):7==ig.game.levelSelected?(c=270,d=200,e=270,g=334,X=270,ea=318,
l=268,t=375,p=310,j=289,m=227,n=289,r=329,v=335,q=212,B=335,D=315,C=267,E=222,A=267,T=375,V=330,I=164,ma=330):8==ig.game.levelSelected?(c=270,d=205,e=270,g=345,l=270,t=375,p=312,j=295,m=227,n=295,r=329,v=341,q=212,B=341,X=272,ea=290,W=270,da=205,T=375,V=330,I=164,ma=330):9==ig.game.levelSelected?(c=270,d=198,e=270,g=330,l=268,t=368,p=315,j=294,m=222,n=294,r=329,v=335,q=212,B=335,D=315,C=267,E=222,A=267,W=270,da=198):10==ig.game.levelSelected&&(c=270,d=183,e=270,g=335,l=268,t=375,p=315,j=299,m=227,
n=299,r=329,v=335,q=212,B=335,D=315,C=270,E=222,A=270,W=183,da=250,va=329,wa=188,xa=202,N=188);
var Ua=this.distanceTo(c,d),Ja=this.distanceTo(e,g),Y=this.distanceTo(l,t),Ka=this.distanceTo(p,j),Va=this.distanceTo(m,n),Aa=this.distanceTo(r,v),Ba=this.distanceTo(q,B),f=this.distanceTo(D,C),na=this.distanceTo(E,A),Wa=this.distanceTo(va,wa),ca=this.distanceTo(xa,N),Xa=this.distanceTo(W,da),Ya=this.distanceTo(X,ea),La=this.distanceTo(ya,ha),Ma=this.distanceTo(z,za),Za=this.distanceTo(Ha,Ia),$a=this.distanceTo(T,
V),ab=this.distanceTo(I,ma),L=[Ua,Ja,Y,Ka,Va,Aa,Ba,f,na,Wa,ca,Xa,Ya,La,Ma,Za,$a,ab],G=function(b){
least=b[0];
for(i=1;
i<b.length;
i++)b[i]<least&&(least=b[i]);
return least
};
470>this.centerX&&100<this.centerY?G(L)==Ua&&"free"==ig.game.hair?(this.pos.x=c-this.size.x/2,this.pos.y=d-this.size.y/2,b(this.slotOccupied),ig.game.hair="hair"==this.name?"correct":"wrong",this.slotOccupied="hair"):G(L)==Y&&"free"==ig.game.mouth?(this.pos.x=l-this.size.x/2,this.pos.y=t-this.size.y/2,b(this.slotOccupied),ig.game.mouth=
2==ig.game.levelSelected||1==ig.game.levelSelected?"mouth1"==this.name?"correct":"wrong":"mouth"==this.name?"correct":"wrong",this.slotOccupied="mouth"):G(L)==Ja&&"free"==ig.game.nose?(this.pos.x=e-this.size.x/2,this.pos.y=g-this.size.y/2,b(this.slotOccupied),ig.game.nose="nose"==this.name?"correct":"wrong",this.slotOccupied="nose"):G(L)==Va&&"free"==ig.game.eyeL?(this.pos.x=m-this.size.x/2,this.pos.y=n-this.size.y/2,b(this.slotOccupied),ig.game.eyeL=5==ig.game.levelSelected||4==ig.game.levelSelected?
"eye"==this.name?"correct":"wrong":"eyeL"==this.name?"correct":"wrong",this.slotOccupied="eyeL"):G(L)==Ka&&"free"==ig.game.eyeR?(this.pos.x=p-this.size.x/2,this.pos.y=j-this.size.y/2,b(this.slotOccupied),ig.game.eyeR=5==ig.game.levelSelected||4==ig.game.levelSelected?"eye"==this.name?"correct":"wrong":"eyeR"==this.name?"correct":"wrong",this.slotOccupied="eyeR"):G(L)==Ba&&"free"==ig.game.cheekL?(this.pos.x=q-this.size.x/2,this.pos.y=B-this.size.y/2,b(this.slotOccupied),ig.game.cheekL="cheek"==this.name?
"correct":"wrong",this.slotOccupied="cheekL"):G(L)==Aa&&"free"==ig.game.cheekR?(this.pos.x=r-this.size.x/2,this.pos.y=v-this.size.y/2,b(this.slotOccupied),ig.game.cheekR="cheek"==this.name?"correct":"wrong",this.slotOccupied="cheekR"):G(L)==na&&"free"==ig.game.browL?(this.pos.x=E-this.size.x/2,this.pos.y=A-this.size.y/2,b(this.slotOccupied),ig.game.browL=5==ig.game.levelSelected?"brow"==this.name?"correct":"wrong":"browL"==this.name?"correct":"wrong",this.slotOccupied="browL"):G(L)==f&&"free"==ig.game.browR?
(this.pos.x=D-this.size.x/2,this.pos.y=C-this.size.y/2,b(this.slotOccupied),ig.game.browR=5==ig.game.levelSelected?"brow"==this.name?"correct":"wrong":"browR"==this.name?"correct":"wrong",this.slotOccupied="browR"):G(L)==Wa&&"free"==ig.game.clipR?(this.pos.x=va-this.size.x/2,this.pos.y=wa-this.size.y/2,b(this.slotOccupied),ig.game.clipR="clipR"==this.name?"correct":"wrong",this.slotOccupied="clipR"):G(L)==ca&&"free"==ig.game.clipL?(this.pos.x=xa-this.size.x/2,this.pos.y=N-this.size.y/2,b(this.slotOccupied),
ig.game.clipL="clipL"==this.name?"correct":"wrong",this.slotOccupied="clipL"):G(L)==Xa&&"free"==ig.game.pin?(this.pos.x=W-this.size.x/2,this.pos.y=da-this.size.y/2,b(this.slotOccupied),ig.game.pin=9==ig.game.levelSelected||8==ig.game.levelSelected?"hair"==this.name?"correct":"wrong":"pin"==this.name?"correct":"wrong",this.slotOccupied="pin"):G(L)==Ya&&"free"==ig.game.eyeglasses?(this.pos.x=X-this.size.x/2,this.pos.y=ea-this.size.y/2,b(this.slotOccupied),ig.game.eyeglasses="eyeglasses"==this.name?
"correct":"wrong",this.slotOccupied="eyeglasses"):G(L)==La&&"free"==ig.game.mustache?(this.pos.x=ya-this.size.x/2,this.pos.y=ha-this.size.y/2,b(this.slotOccupied),ig.game.mustache="mustache"==this.name?"correct":"wrong",this.slotOccupied="mustache"):G(L)==Ma&&"free"==ig.game.crown?(this.pos.x=z-this.size.x/2,this.pos.y=za-this.size.y/2,b(this.slotOccupied),ig.game.crown="crown"==this.name?"correct":"wrong",this.slotOccupied="crown"):G(L)==Za&&"free"==ig.game.eyeC?(this.pos.x=Ha-this.size.x/2,this.pos.y=
Ia-this.size.y/2,b(this.slotOccupied),ig.game.eyeC="eyeC"==this.name?"correct":"wrong",this.slotOccupied="eyeC"):G(L)==Ma&&"free"==ig.game.crown?(this.pos.x=z-this.size.x/2,this.pos.y=za-this.size.y/2,b(this.slotOccupied),ig.game.crown="crown"==this.name?"correct":"wrong",this.slotOccupied="crown"):G(L)==$a&&"free"==ig.game.earringL?(this.pos.x=T-this.size.x/2,this.pos.y=V-this.size.y/2,b(this.slotOccupied),ig.game.earringL="earring"==this.name?"correct":"wrong",this.slotOccupied="earringL"):G(L)==
ab&&"free"==ig.game.earringR?(this.pos.x=I-this.size.x/2,this.pos.y=ma-this.size.y/2,b(this.slotOccupied),ig.game.earringR="earring"==this.name?"correct":"wrong",this.slotOccupied="earringR"):(this.pos.x=this.origPosx,this.pos.y=this.origPosy,this.setScale(0.85,0.85),b(this.slotOccupied),this.slotOccupied="none"):(this.setScale(0.85,0.85),this.pos.x=this.origPosx,this.pos.y=this.origPosy,b(this.slotOccupied),this.slotOccupied="none")
}
}
});
EntityHair1=EntityFaceFeatures.extend({
type:ig.Entity.TYPE.A,
size:{
x:215,y:58
},offset:{
x:0,y:20
},zIndex:99,animSheet:new ig.AnimationSheet("media/graphics/level1/hair1.png",215,148),init:function(b,d,e){
this.parent(b,d,e);
this.name="hair";
this.setScale(1,1)
},update:function(){

},clicked:function(){

},clicking:function(){

},released:function(){

}
});
EntityMouth1=EntityFaceFeatures.extend({
type:ig.Entity.TYPE.A,size:{
x:90,y:40
},offset:{
x:0,y:15
},zIndex:100,animSheet:new ig.AnimationSheet("media/graphics/level1/mouth1.png",90,62),init:function(b,d,e){
this.parent(b,
d,e);
this.name="mouth1"
},update:function(){
this.parent()
},clicked:function(){
1==ig.game.levelSelected&&("correct"==ig.game.mouth||!ig.game.thirdDrop)||this.parent()
},clicking:function(){
1==ig.game.levelSelected&&("correct"==ig.game.mouth||!ig.game.thirdDrop)||this.parent()
},released:function(){
1==ig.game.levelSelected&&("correct"==ig.game.mouth||!ig.game.thirdDrop)||this.parent()
}
});
EntityNose1=EntityFaceFeatures.extend({
type:ig.Entity.TYPE.A,size:{
x:34,y:19
},zIndex:100,animSheet:new ig.AnimationSheet("media/graphics/level1/nose1.png",
34,19),init:function(b,d,e){
this.parent(b,d,e);
this.name="nose"
},update:function(){
"correct"!=ig.game.nose&&ig.game.secondDrop&&this.parent()
},clicked:function(){
"correct"!=ig.game.nose&&ig.game.secondDrop&&this.parent()
},clicking:function(){
"correct"!=ig.game.nose&&ig.game.secondDrop&&this.parent()
},released:function(){
"correct"!=ig.game.nose&&ig.game.secondDrop&&this.parent()
}
});
EntityEye1=EntityFaceFeatures.extend({
type:ig.Entity.TYPE.A,size:{
x:25,y:20
},offset:{
x:0,y:5
},zIndex:100,animSheet:new ig.AnimationSheet("media/graphics/level1/eye1.png",
25,30),init:function(b,d,e){
this.parent(b,d,e);
this.name="eyeL"
},update:function(){
this.parent()
},clicked:function(){
"correct"!=ig.game.eyeL&&this.parent()
},clicking:function(){
"correct"!=ig.game.eyeL&&this.parent()
},released:function(){
"correct"!=ig.game.eyeL&&this.parent()
}
});
EntityEyeR1=EntityFaceFeatures.extend({
type:ig.Entity.TYPE.A,size:{
x:25,y:20
},offset:{
x:0,y:5
},zIndex:100,animSheet:new ig.AnimationSheet("media/graphics/level1/eye1.png",25,30),init:function(b,d,e){
this.parent(b,d,e);
this.name=
"eyeR"
},update:function(){
"correct"!=ig.game.eyeR&&ig.game.firstDrop&&this.parent()
},clicked:function(){
"correct"!=ig.game.eyeR&&ig.game.firstDrop&&this.parent()
},clicking:function(){
"correct"!=ig.game.eyeR&&ig.game.firstDrop&&this.parent()
},released:function(){
"correct"!=ig.game.eyeR&&ig.game.firstDrop&&this.parent()
}
});
EntityCheek1=EntityFaceFeatures.extend({
name:"cheek1",type:ig.Entity.TYPE.A,size:{
x:46,y:26
},offset:{
x:0,y:0
},zIndex:100,animSheet:new ig.AnimationSheet("media/graphics/level1/cheek1.png",
46,26),init:function(b,d,e){
this.parent(b,d,e);
this.name="cheek";
1==ig.game.levelSelected&&this.setScale(0.9,0.9)
},update:function(){
this.parent()
},clicked:function(){
this.parent()
},clicking:function(){
this.parent()
},released:function(){
this.parent()
}
});
EntityBrowR1=EntityFaceFeatures.extend({
name:"browR1",type:ig.Entity.TYPE.A,size:{
x:44,y:20
},zIndex:100,animSheet:new ig.AnimationSheet("media/graphics/level1/browR1.png",44,20),init:function(b,d,e){
this.parent(b,d,e);
this.name="browR";
1==ig.game.levelSelected&&
this.setScale(1,1)
},update:function(){
this.parent()
},clicked:function(){
this.parent()
},clicking:function(){
this.parent()
},released:function(){
this.parent()
}
});
EntityBrowL1=EntityFaceFeatures.extend({
name:"browL1",type:ig.Entity.TYPE.A,size:{
x:44,y:20
},zIndex:100,animSheet:new ig.AnimationSheet("media/graphics/level1/browL1.png",45,19),init:function(b,d,e){
this.parent(b,d,e);
this.name="browL";
1==ig.game.levelSelected&&this.setScale(1,1)
},update:function(){
1==ig.game.levelSelected&&this.setScale(1,
1);
this.parent()
},clicked:function(){
this.parent()
},clicking:function(){
this.parent()
},released:function(){
this.parent()
}
});
EntityHair2=EntityFaceFeatures.extend({
type:ig.Entity.TYPE.A,size:{
x:307,y:90
},zIndex:100,animSheet:new ig.AnimationSheet("media/graphics/level2/hair2.png",307,184),init:function(b,d,e){
this.parent(b,d,e);
this.name="hair"
},update:function(){
this.parent()
},clicked:function(){
this.parent()
},clicking:function(){
this.parent()
},released:function(){
this.parent();
this.zIndex=99
}
});

EntityNose2=EntityFaceFeatures.extend({
type:ig.Entity.TYPE.A,size:{
x:57,y:31
},offset:{
x:-10,y:-10
},zIndex:100,animSheet:new ig.AnimationSheet("media/graphics/level2/nose2.png",37,11),init:function(b,d,e){
this.parent(b,d,e);
this.name="nose"
},update:function(){
this.parent()
},clicked:function(){
this.parent()
},clicking:function(){
this.parent()
},released:function(){
this.parent();
this.zIndex=99
}
});
EntityMouth2=EntityFaceFeatures.extend({
type:ig.Entity.TYPE.A,size:{
x:65,y:22
},zIndex:100,animSheet:new ig.AnimationSheet("media/graphics/level2/mouth2.png",
65,22),init:function(b,d,e){
this.parent(b,d,e);
this.name="mouth"
},update:function(){
this.parent()
},clicked:function(){
this.parent()
},clicking:function(){
this.parent()
},released:function(){
this.parent()
}
});
EntityCheek2=EntityFaceFeatures.extend({
type:ig.Entity.TYPE.A,size:{
x:40,y:30
},zIndex:100,animSheet:new ig.AnimationSheet("media/graphics/level2/cheek2.png",40,30),init:function(b,d,e){
this.parent(b,d,e);
this.name="cheek"
},update:function(){
this.parent()
},clicked:function(){
this.parent()
},clicking:function(){
this.parent()
},
released:function(){
this.parent()
}
});
EntityPin2=EntityFaceFeatures.extend({
type:ig.Entity.TYPE.A,size:{
x:41,y:50
},zIndex:100,animSheet:new ig.AnimationSheet("media/graphics/level2/pin2.png",41,50),init:function(b,d,e){
this.parent(b,d,e);
this.name="pin"
},update:function(){
this.parent()
},clicked:function(){
this.parent()
},clicking:function(){
this.parent()
},released:function(){
this.parent();
this.zIndex=101
}
});
EntityEyeR2=EntityFaceFeatures.extend({
type:ig.Entity.TYPE.A,size:{
x:41,y:34
},offset:{
x:0,y:0
},
zIndex:100,animSheet:new ig.AnimationSheet("media/graphics/level2/eyeR2.png",41,34),init:function(b,d,e){
this.parent(b,d,e);
this.name="eyeR"
},update:function(){
this.parent()
},clicked:function(){
this.parent()
},clicking:function(){
this.parent()
},released:function(){
this.parent()
}
});
EntityEyeL2=EntityFaceFeatures.extend({
type:ig.Entity.TYPE.A,size:{
x:41,y:34
},offset:{
x:0,y:0
},zIndex:100,animSheet:new ig.AnimationSheet("media/graphics/level2/eyeL2.png",41,34),init:function(b,d,e){
this.parent(b,d,e);
this.name=
"eyeL"
},update:function(){
this.parent()
},clicked:function(){
this.parent()
},clicking:function(){
this.parent()
},released:function(){
this.parent()
}
});
EntityBrowL2=EntityFaceFeatures.extend({
type:ig.Entity.TYPE.A,size:{
x:36,y:38
},offset:{
x:0,y:-10
},zIndex:100,animSheet:new ig.AnimationSheet("media/graphics/level2/browL2.png",36,18),init:function(b,d,e){
this.parent(b,d,e);
this.name="browL"
},update:function(){
this.parent()
},clicked:function(){
this.parent()
},clicking:function(){
this.parent()
},released:function(){
this.parent()
}
});

EntityBrowR2=EntityFaceFeatures.extend({
type:ig.Entity.TYPE.A,size:{
x:36,y:38
},offset:{
x:0,y:-10
},zIndex:100,animSheet:new ig.AnimationSheet("media/graphics/level2/browR2.png",36,18),init:function(b,d,e){
this.parent(b,d,e);
this.name="browR"
},update:function(){
this.parent()
},clicked:function(){
this.parent()
},clicking:function(){
this.parent()
},released:function(){
this.parent()
}
});
EntityClipR2=EntityFaceFeatures.extend({
type:ig.Entity.TYPE.A,size:{
x:54,y:38
},zIndex:100,animSheet:new ig.AnimationSheet("media/graphics/level2/clipR2.png",
54,38),init:function(b,d,e){
this.parent(b,d,e);
this.name="clipR"
},update:function(){
this.parent()
},clicked:function(){
this.parent()
},clicking:function(){
this.parent()
},released:function(){
this.parent();
this.zIndex=101
}
});
EntityClipL2=EntityFaceFeatures.extend({
type:ig.Entity.TYPE.A,size:{
x:54,y:38
},zIndex:100,animSheet:new ig.AnimationSheet("media/graphics/level2/clipL2.png",54,38),init:function(b,d,e){
this.parent(b,d,e);
this.name="clipL"
},update:function(){
this.parent()
},clicked:function(){
this.parent()
},
clicking:function(){
this.parent()
},released:function(){
this.parent();
this.zIndex=101
}
});
EntityHair3=EntityFaceFeatures.extend({
type:ig.Entity.TYPE.A,size:{
x:219,y:176
},zIndex:100,animSheet:new ig.AnimationSheet("media/graphics/level3/hair3.png",219,176),init:function(b,d,e){
this.parent(b,d,e);
this.name="hair"
},update:function(){
this.parent()
},clicked:function(){
this.parent()
},clicking:function(){
this.parent()
},released:function(){
this.parent();
this.zIndex=99
}
});
EntityNose3=EntityFaceFeatures.extend({
type:ig.Entity.TYPE.A,
size:{
x:46,y:34
},offset:{
x:-10,y:0
},zIndex:100,animSheet:new ig.AnimationSheet("media/graphics/level3/nose3.png",26,34),init:function(b,d,e){
this.parent(b,d,e);
this.name="nose"
},update:function(){
this.parent()
},clicked:function(){
this.parent()
},clicking:function(){
this.parent()
},released:function(){
this.parent()
}
});
EntityEyeGlass3=EntityFaceFeatures.extend({
type:ig.Entity.TYPE.A,size:{
x:142,y:30
},zIndex:100,animSheet:new ig.AnimationSheet("media/graphics/level3/eyeglass3.png",142,30),init:function(b,
d,e){
this.parent(b,d,e);
this.name="eyeglasses"
},update:function(){
this.parent()
},clicked:function(){
this.parent()
},clicking:function(){
this.parent()
},released:function(){
this.parent()
}
});
EntityMouth3=EntityFaceFeatures.extend({
type:ig.Entity.TYPE.A,size:{
x:44,y:36
},zIndex:100,animSheet:new ig.AnimationSheet("media/graphics/level3/mouth3.png",44,36),init:function(b,d,e){
this.parent(b,d,e);
this.name="mouth"
},update:function(){
this.parent()
},clicked:function(){
this.parent()
},clicking:function(){
this.parent()
},
released:function(){
this.parent()
}
});
EntityEarring3=EntityFaceFeatures.extend({
type:ig.Entity.TYPE.A,size:{
x:45,y:26
},offset:{
x:-10,y:0
},zIndex:100,animSheet:new ig.AnimationSheet("media/graphics/level3/earring3.png",25,26),init:function(b,d,e){
this.parent(b,d,e);
this.name="earring"
},update:function(){
this.parent()
},clicked:function(){
this.parent()
},clicking:function(){
this.parent()
},released:function(){
this.parent()
}
});
EntityBrowR3=EntityFaceFeatures.extend({
type:ig.Entity.TYPE.A,size:{
x:60,y:22
},
zIndex:100,animSheet:new ig.AnimationSheet("media/graphics/level3/browR3.png",60,22),init:function(b,d,e){
this.parent(b,d,e);
this.name="browR"
},update:function(){
this.parent()
},clicked:function(){
this.parent()
},clicking:function(){
this.parent()
},released:function(){
this.parent()
}
});
EntityEyeL3=EntityFaceFeatures.extend({
type:ig.Entity.TYPE.A,size:{
x:46,y:21
},zIndex:100,animSheet:new ig.AnimationSheet("media/graphics/level3/eyeL3.png",46,21),init:function(b,d,e){
this.parent(b,d,e);
this.name="eyeL"
},
update:function(){
this.parent()
},clicked:function(){
this.parent()
},clicking:function(){
this.parent()
},released:function(){
this.parent()
}
});
EntityEyeR3=EntityFaceFeatures.extend({
type:ig.Entity.TYPE.A,size:{
x:46,y:21
},zIndex:100,animSheet:new ig.AnimationSheet("media/graphics/level3/eyeR3.png",46,21),init:function(b,d,e){
this.parent(b,d,e);
this.name="eyeR"
},update:function(){
this.parent()
},clicked:function(){
this.parent()
},clicking:function(){
this.parent()
},released:function(){
this.parent()
}
});
EntityHair4=
EntityFaceFeatures.extend({
type:ig.Entity.TYPE.A,size:{
x:280,y:100
},zIndex:100,animSheet:new ig.AnimationSheet("media/graphics/level4/hair4.png",280,314),init:function(b,d,e){
this.parent(b,d,e);
this.name="hair"
},update:function(){
this.parent()
},clicked:function(){
this.parent()
},clicking:function(){
this.parent()
},released:function(){
this.parent();
this.zIndex=99
}
});
EntityMouth4=EntityFaceFeatures.extend({
type:ig.Entity.TYPE.A,size:{
x:65,y:45
},zIndex:100,animSheet:new ig.AnimationSheet("media/graphics/level4/mouth4.png",
65,45),init:function(b,d,e){
this.parent(b,d,e);
this.name="mouth"
},update:function(){
this.parent()
},clicked:function(){
this.parent()
},clicking:function(){
this.parent()
},released:function(){
this.parent()
}
});
EntityNose4=EntityFaceFeatures.extend({
type:ig.Entity.TYPE.A,size:{
x:49,y:28
},offset:{
x:-10,y:-10
},zIndex:100,animSheet:new ig.AnimationSheet("media/graphics/level4/nose4.png",29,8),init:function(b,d,e){
this.parent(b,d,e);
this.name="nose"
},update:function(){
this.parent()
},clicked:function(){
this.parent()
},
clicking:function(){
this.parent()
},released:function(){
this.parent()
}
});
EntityEyeL4=EntityFaceFeatures.extend({
type:ig.Entity.TYPE.A,size:{
x:51,y:42
},zIndex:100,animSheet:new ig.AnimationSheet("media/graphics/level4/eyeL4.png",51,42),init:function(b,d,e){
this.parent(b,d,e);
this.name="eyeL"
},update:function(){
this.parent()
},clicked:function(){
this.parent()
},clicking:function(){
this.parent()
},released:function(){
this.parent()
}
});
EntityEyeR4=EntityFaceFeatures.extend({
type:ig.Entity.TYPE.A,size:{
x:51,
y:42
},zIndex:100,animSheet:new ig.AnimationSheet("media/graphics/level4/eyeR4.png",51,42),init:function(b,d,e){
this.parent(b,d,e);
this.name="eyeR"
},update:function(){
this.parent()
},clicked:function(){
this.parent()
},clicking:function(){
this.parent()
},released:function(){
this.parent()
}
});
EntityCheek4=EntityFaceFeatures.extend({
type:ig.Entity.TYPE.A,size:{
x:40,y:29
},zIndex:100,animSheet:new ig.AnimationSheet("media/graphics/level4/cheek4.png",40,29),init:function(b,d,e){
this.parent(b,d,e);
this.name=
"cheek"
},update:function(){
this.parent()
},clicked:function(){
this.parent()
},clicking:function(){
this.parent()
},released:function(){
this.parent()
}
});
EntityBrowR4=EntityFaceFeatures.extend({
type:ig.Entity.TYPE.A,size:{
x:50,y:33
},offset:{
x:-10,y:-10
},zIndex:100,animSheet:new ig.AnimationSheet("media/graphics/level4/browR4.png",30,13),init:function(b,d,e){
this.parent(b,d,e);
this.name="browR"
},update:function(){
this.parent()
},clicked:function(){
this.parent()
},clicking:function(){
this.parent()
},released:function(){
this.parent()
}
});

EntityBrowL4=EntityFaceFeatures.extend({
type:ig.Entity.TYPE.A,size:{
x:50,y:33
},offset:{
x:-10,y:-10
},zIndex:100,animSheet:new ig.AnimationSheet("media/graphics/level4/browL4.png",30,13),init:function(b,d,e){
this.parent(b,d,e);
this.name="browL"
},update:function(){
this.parent()
},clicked:function(){
this.parent()
},clicking:function(){
this.parent()
},released:function(){
this.parent()
}
});
EntityBand4=EntityFaceFeatures.extend({
type:ig.Entity.TYPE.A,size:{
x:150,y:45
},offset:{
x:50,y:0
},zIndex:100,animSheet:new ig.AnimationSheet("media/graphics/level4/headband4.png",
252,85),init:function(b,d,e){
this.parent(b,d,e);
this.name="hair"
},update:function(){
this.parent()
},clicked:function(){
this.parent()
},clicking:function(){
this.parent()
},released:function(){
this.parent();
this.zIndex=101
}
});
EntityHair5=EntityFaceFeatures.extend({
type:ig.Entity.TYPE.A,size:{
x:142,y:90
},offset:{
x:50,y:20
},zIndex:100,animSheet:new ig.AnimationSheet("media/graphics/level5/hair5.png",242,193),init:function(b,d,e){
this.parent(b,d,e);
this.name="hair"
},update:function(){
this.parent()
},clicked:function(){
this.parent()
},
clicking:function(){
this.parent()
},released:function(){
this.parent();
this.zIndex=99
}
});
EntityMouth5=EntityFaceFeatures.extend({
type:ig.Entity.TYPE.A,size:{
x:88,y:45
},zIndex:100,animSheet:new ig.AnimationSheet("media/graphics/level5/mouth5.png",88,45),init:function(b,d,e){
this.parent(b,d,e);
this.name="mouth"
},update:function(){
this.parent()
},clicked:function(){
this.parent()
},clicking:function(){
this.parent()
},released:function(){
this.parent()
}
});
EntityNose5=EntityFaceFeatures.extend({
type:ig.Entity.TYPE.A,
size:{
x:26,y:47
},zIndex:100,animSheet:new ig.AnimationSheet("media/graphics/level5/nose5.png",26,47),init:function(b,d,e){
this.parent(b,d,e);
this.name="nose"
},update:function(){
this.parent()
},clicked:function(){
this.parent()
},clicking:function(){
this.parent()
},released:function(){
this.parent();
this.zIndex=102
}
});
EntityEyeR5=EntityFaceFeatures.extend({
type:ig.Entity.TYPE.A,size:{
x:42,y:38
},zIndex:100,animSheet:new ig.AnimationSheet("media/graphics/level5/eyeR5.png",42,38),init:function(b,d,e){
this.parent(b,
d,e);
this.name="eyeR"
},update:function(){
this.parent()
},clicked:function(){
this.parent()
},clicking:function(){
this.parent()
},released:function(){
this.parent()
}
});
EntityEyeL5=EntityFaceFeatures.extend({
type:ig.Entity.TYPE.A,size:{
x:42,y:38
},zIndex:100,animSheet:new ig.AnimationSheet("media/graphics/level5/eyeL5.png",42,38),init:function(b,d,e){
this.parent(b,d,e);
this.name="eyeL"
},update:function(){
this.parent()
},clicked:function(){
this.parent()
},clicking:function(){
this.parent()
},released:function(){
this.parent()
}
});

EntityEyeGlasses5=EntityFaceFeatures.extend({
type:ig.Entity.TYPE.A,size:{
x:214,y:68
},zIndex:100,animSheet:new ig.AnimationSheet("media/graphics/level5/shades5.png",214,68),init:function(b,d,e){
this.parent(b,d,e);
this.name="eyeglasses"
},update:function(){
this.parent()
},clicked:function(){
this.parent()
},clicking:function(){
this.parent()
},released:function(){
this.parent();
this.zIndex=101
}
});
EntityHair6=EntityFaceFeatures.extend({
type:ig.Entity.TYPE.A,size:{
x:209,y:93
},zIndex:100,animSheet:new ig.AnimationSheet("media/graphics/level6/hair6.png",
209,93),init:function(b,d,e){
this.parent(b,d,e);
this.name="hair"
},update:function(){
this.parent()
},clicked:function(){
this.parent()
},clicking:function(){
this.parent()
},released:function(){
this.parent();
this.zIndex=99
}
});
EntityNose6=EntityFaceFeatures.extend({
type:ig.Entity.TYPE.A,size:{
x:27,y:48
},zIndex:100,animSheet:new ig.AnimationSheet("media/graphics/level6/nose6.png",27,48),init:function(b,d,e){
this.parent(b,d,e);
this.name="nose"
},update:function(){
this.parent()
},clicked:function(){
this.parent()
},
clicking:function(){
this.parent()
},released:function(){
this.parent();
this.zIndex=102
}
});
EntityMouth6=EntityFaceFeatures.extend({
type:ig.Entity.TYPE.A,size:{
x:57,y:49
},zIndex:100,animSheet:new ig.AnimationSheet("media/graphics/level6/mouth6.png",57,49),init:function(b,d,e){
this.parent(b,d,e);
this.name="mouth"
},update:function(){
this.parent()
},clicked:function(){
this.parent()
},clicking:function(){
this.parent()
},released:function(){
this.parent()
}
});
EntityEye6=EntityFaceFeatures.extend({
type:ig.Entity.TYPE.A,
size:{
x:42,y:27
},zIndex:100,animSheet:new ig.AnimationSheet("media/graphics/level6/eyeR6.png",42,27),init:function(b,d,e){
this.parent(b,d,e);
this.name="eye"
},update:function(){
this.parent()
},clicked:function(){
this.parent()
},clicking:function(){
this.parent()
},released:function(){
this.parent()
}
});
EntityBrowR6=EntityFaceFeatures.extend({
type:ig.Entity.TYPE.A,size:{
x:68,y:22
},zIndex:100,animSheet:new ig.AnimationSheet("media/graphics/level6/browR6.png",68,22),init:function(b,d,e){
this.parent(b,d,e);

this.name="brow"
},update:function(){
this.parent()
},clicked:function(){
this.parent()
},clicking:function(){
this.parent()
},released:function(){
this.parent()
}
});
EntityBrowL6=EntityFaceFeatures.extend({
type:ig.Entity.TYPE.A,size:{
x:66,y:22
},zIndex:100,animSheet:new ig.AnimationSheet("media/graphics/level6/browL6.png",66,22),init:function(b,d,e){
this.parent(b,d,e);
this.name="brow"
},update:function(){
this.parent()
},clicked:function(){
this.parent()
},clicking:function(){
this.parent()
},released:function(){
this.parent()
}
});

EntityMustache6=EntityFaceFeatures.extend({
type:ig.Entity.TYPE.A,size:{
x:93,y:39
},zIndex:100,animSheet:new ig.AnimationSheet("media/graphics/level6/mustache6.png",93,39),init:function(b,d,e){
this.parent(b,d,e);
this.name="mustache"
},update:function(){
this.parent()
},clicked:function(){
this.parent()
},clicking:function(){
this.parent()
},released:function(){
this.parent();
this.zIndex=101
}
});
EntityHat6=EntityFaceFeatures.extend({
type:ig.Entity.TYPE.A,size:{
x:150,y:70
},zIndex:100,animSheet:new ig.AnimationSheet("media/graphics/level6/hat6.png",
150,70),init:function(b,d,e){
this.parent(b,d,e);
this.name="pin"
},update:function(){
this.parent()
},clicked:function(){
this.parent()
},clicking:function(){
this.parent()
},released:function(){
this.parent();
this.zIndex=101
}
});
EntityHair7=EntityFaceFeatures.extend({
type:ig.Entity.TYPE.A,size:{
x:269,y:100
},zIndex:100,animSheet:new ig.AnimationSheet("media/graphics/level7/hair7.png",269,140),init:function(b,d,e){
this.parent(b,d,e);
this.name="hair"
},update:function(){
this.parent()
},clicked:function(){
this.parent()
},
clicking:function(){
this.parent()
},released:function(){
this.parent();
this.zIndex=99
}
});
EntityEyeR7=EntityFaceFeatures.extend({
type:ig.Entity.TYPE.A,size:{
x:50,y:23
},zIndex:100,animSheet:new ig.AnimationSheet("media/graphics/level7/eyeR7.png",50,23),init:function(b,d,e){
this.parent(b,d,e);
this.name="eyeR"
},update:function(){
this.parent()
},clicked:function(){
this.parent()
},clicking:function(){
this.parent()
},released:function(){
this.parent()
}
});
EntityEyeL7=EntityFaceFeatures.extend({
type:ig.Entity.TYPE.A,
size:{
x:49,y:23
},zIndex:100,animSheet:new ig.AnimationSheet("media/graphics/level7/eyeL7.png",49,23),init:function(b,d,e){
this.parent(b,d,e);
this.name="eyeL"
},update:function(){
this.parent()
},clicked:function(){
this.parent()
},clicking:function(){
this.parent()
},released:function(){
this.parent()
}
});
EntityMouth7=EntityFaceFeatures.extend({
type:ig.Entity.TYPE.A,size:{
x:55,y:29
},zIndex:100,animSheet:new ig.AnimationSheet("media/graphics/level7/mouth7.png",55,29),init:function(b,d,e){
this.parent(b,d,e);

this.name="mouth"
},update:function(){
this.parent()
},clicked:function(){
this.parent()
},clicking:function(){
this.parent()
},released:function(){
this.parent()
}
});
EntityBand7=EntityFaceFeatures.extend({
type:ig.Entity.TYPE.A,size:{
x:164,y:58
},offset:{
x:0,y:10
},zIndex:100,animSheet:new ig.AnimationSheet("media/graphics/level7/headband7.png",164,58),init:function(b,d,e){
this.parent(b,d,e);
this.name="hair"
},update:function(){
this.parent()
},clicked:function(){
this.parent()
},clicking:function(){
this.parent()
},
released:function(){
this.parent();
this.zIndex=101
}
});
EntityEyeGlasses7=EntityFaceFeatures.extend({
type:ig.Entity.TYPE.A,size:{
x:216,y:39
},offset:{
x:0,y:15
},zIndex:100,animSheet:new ig.AnimationSheet("media/graphics/level7/eyeglasses7.png",216,79),init:function(b,d,e){
this.parent(b,d,e);
this.name="eyeglasses"
},update:function(){
this.parent()
},clicked:function(){
this.parent()
},clicking:function(){
this.parent()
},released:function(){
this.parent();
this.zIndex=101
}
});
EntityEyeGlasses8=EntityFaceFeatures.extend({
type:ig.Entity.TYPE.A,
size:{
x:158,y:50
},offset:{
x:0,y:15
},zIndex:100,animSheet:new ig.AnimationSheet("media/graphics/level8/shades8.png",158,72),init:function(b,d,e){
this.parent(b,d,e);
this.name="eyeglasses"
},update:function(){
this.parent()
},clicked:function(){
this.parent()
},clicking:function(){
this.parent()
},released:function(){
this.parent();
this.zIndex=101
}
});
EntityMouth8=EntityFaceFeatures.extend({
type:ig.Entity.TYPE.A,size:{
x:67,y:34
},zIndex:100,animSheet:new ig.AnimationSheet("media/graphics/level8/mouth8.png",67,
34),init:function(b,d,e){
this.parent(b,d,e);
this.name="mouth"
},update:function(){
this.parent()
},clicked:function(){
this.parent()
},clicking:function(){
this.parent()
},released:function(){
this.parent()
}
});
EntityHair8=EntityFaceFeatures.extend({
type:ig.Entity.TYPE.A,size:{
x:200,y:104
},offset:{
x:50,y:0
},zIndex:100,animSheet:new ig.AnimationSheet("media/graphics/level8/hair8.png",293,244),init:function(b,d,e){
this.parent(b,d,e);
this.name="hair"
},update:function(){
this.parent()
},clicked:function(){
this.parent()
},
clicking:function(){
this.parent()
},released:function(){
this.parent();
this.zIndex=99
}
});
EntityRibbon8=EntityFaceFeatures.extend({
type:ig.Entity.TYPE.A,size:{
x:74,y:67
},zIndex:100,animSheet:new ig.AnimationSheet("media/graphics/level8/ribbon8.png",74,67),init:function(b,d,e){
this.parent(b,d,e);
this.name="pin"
},update:function(){
this.parent()
},clicked:function(){
this.parent()
},clicking:function(){
this.parent()
},released:function(){
this.parent();
this.zIndex=101
}
});
EntityCrown8=EntityFaceFeatures.extend({
type:ig.Entity.TYPE.A,
size:{
x:50,y:50
},offset:{
x:25,y:25
},zIndex:100,animSheet:new ig.AnimationSheet("media/graphics/level8/crown8.png",104,99),init:function(b,d,e){
this.parent(b,d,e);
this.name="crown"
},update:function(){
this.parent()
},clicked:function(){
this.parent()
},clicking:function(){
this.parent()
},released:function(){
this.parent();
this.zIndex=101
}
});
EntityHair9=EntityFaceFeatures.extend({
type:ig.Entity.TYPE.A,size:{
x:219,y:100
},zIndex:100,animSheet:new ig.AnimationSheet("media/graphics/level9/hair9.png",219,139),
init:function(b,d,e){
this.parent(b,d,e);
this.name="hair"
},update:function(){
this.parent()
},clicked:function(){
this.parent()
},clicking:function(){
this.parent()
},released:function(){
this.parent();
this.zIndex=99
}
});
EntityNose9=EntityFaceFeatures.extend({
type:ig.Entity.TYPE.A,size:{
x:51,y:39
},zIndex:100,animSheet:new ig.AnimationSheet("media/graphics/level9/nose9.png",51,39),init:function(b,d,e){
this.parent(b,d,e);
this.name="nose"
},update:function(){
this.parent()
},clicked:function(){
this.parent()
},clicking:function(){
this.parent()
},
released:function(){
this.parent()
}
});
EntityBrowR9=EntityFaceFeatures.extend({
type:ig.Entity.TYPE.A,size:{
x:58,y:23
},zIndex:100,animSheet:new ig.AnimationSheet("media/graphics/level9/browR9.png",58,23),init:function(b,d,e){
this.parent(b,d,e);
this.name="browR"
},update:function(){
this.parent()
},clicked:function(){
this.parent()
},clicking:function(){
this.parent()
},released:function(){
this.parent()
}
});
EntityBrowL9=EntityFaceFeatures.extend({
type:ig.Entity.TYPE.A,size:{
x:58,y:23
},zIndex:100,animSheet:new ig.AnimationSheet("media/graphics/level9/browL9.png",
58,23),init:function(b,d,e){
this.parent(b,d,e);
this.name="browL"
},update:function(){
this.parent()
},clicked:function(){
this.parent()
},clicking:function(){
this.parent()
},released:function(){
this.parent()
}
});
EntityMask9=EntityFaceFeatures.extend({
type:ig.Entity.TYPE.A,size:{
x:205,y:73
},zIndex:100,animSheet:new ig.AnimationSheet("media/graphics/level9/mask9.png",205,73),init:function(b,d,e){
this.parent(b,d,e);
this.name="eyeglasses"
},update:function(){
this.parent()
},clicked:function(){
this.parent()
},clicking:function(){
this.parent()
},
released:function(){
this.parent()
}
});
EntityHair10=EntityFaceFeatures.extend({
type:ig.Entity.TYPE.A,size:{
x:191,y:107
},zIndex:100,animSheet:new ig.AnimationSheet("media/graphics/level10/hair10.png",191,107),init:function(b,d,e){
this.parent(b,d,e);
this.name="hair"
},update:function(){
this.parent()
},clicked:function(){
this.parent()
},clicking:function(){
this.parent()
},released:function(){
this.parent();
this.zIndex=99
}
});
EntityNose10=EntityFaceFeatures.extend({
type:ig.Entity.TYPE.A,size:{
x:46,y:36
},offset:{
x:-10,
y:-13
},zIndex:100,animSheet:new ig.AnimationSheet("media/graphics/level10/nose10.png",26,8),init:function(b,d,e){
this.parent(b,d,e);
this.name="nose"
},update:function(){
this.parent()
},clicked:function(){
this.parent()
},clicking:function(){
this.parent()
},released:function(){
this.parent()
}
});
EntityEye10=EntityFaceFeatures.extend({
type:ig.Entity.TYPE.A,size:{
x:34,y:33
},zIndex:100,animSheet:new ig.AnimationSheet("media/graphics/level10/eyeS10.png",34,33),init:function(b,d,e){
this.parent(b,d,e);
this.name=
"eye"
},update:function(){
this.parent()
},clicked:function(){
this.parent()
},clicking:function(){
this.parent()
},released:function(){
this.parent()
}
});
EntityEyeCenter10=EntityFaceFeatures.extend({
type:ig.Entity.TYPE.A,size:{
x:45,y:44
},zIndex:100,animSheet:new ig.AnimationSheet("media/graphics/level10/eyeC10.png",45,44),init:function(b,d,e){
this.parent(b,d,e);
this.name="eyeC"
},update:function(){
this.parent()
},clicked:function(){
this.parent()
},clicking:function(){
this.parent()
},released:function(){
this.parent()
}
})
});

ig.baked=!0;

ig.module("game.entities.game-controller").requires("impact.entity","game.entities.face-features","game.entities.level-selector","game.entities.settings","game.entities.over-controller","plugins.tween").defines(function(){
EntityGameController=ig.Entity.extend({
size:{
x:100,y:100
},board:new ig.Image("media/graphics/ui/board.png"),init:function(b,c,d){
this.parent(b,c,d);
ig.game.win=!1;
ig.game.gamePaused=!1;
ig.game.score=ig.game.maxScore;
ig.game.openSettings=!1;
ig.game.nose=ig.game.eyeL=ig.game.eyeR=ig.game.hair=
ig.game.mouth=ig.game.cheekR=ig.game.cheekL=ig.game.cheekL=ig.game.browL=ig.game.browR=ig.game.clipR=ig.game.clipL=ig.game.pin=ig.game.eyeglasses=ig.game.mustache=ig.game.crown=ig.game.eyeC=ig.game.earringL=ig.game.earringR="free";
ig.game.firstClick=!1;
ig.game.firstDrop=!1;
ig.game.secondDrop=!1;
ig.game.thirdDrop=!1;
ig.game.fourthDrop=!1;
ig.game.openLevel="game";
this.timer=new ig.Timer(0);
ig.global.wm||(ig.game.spawnEntity(EntityPointerSelector,50,50),this.board1=ig.game.spawnEntity(EntityBoard,100,
20),this.pauseBut=ig.game.spawnEntity(EntityPauseBut,855,0),1==ig.game.levelSelected?(ig.game.nose="wrong",ig.game.mouth="wrong",ig.game.eyeR="wrong",ig.game.hair="correct",ig.game.cheekR="correct",ig.game.cheekL="correct",ig.game.cheekL="correct",ig.game.browL="correct",ig.game.browR="correct",ig.game.clipR="correct",ig.game.clipL="correct",ig.game.pin="correct",ig.game.eyeglasses="correct",ig.game.mustache="correct",ig.game.crown="correct",ig.game.eyeC="correct",ig.game.earringL="correct",ig.game.earringR=
"correct",this.face=[ig.game.spawnEntity(EntityFace1,150,195),ig.game.spawnEntity(EntityEye1,542,214),ig.game.spawnEntity(EntityEyeR1,780,300),ig.game.spawnEntity(EntityCheek1,320,325),ig.game.spawnEntity(EntityCheek1,177,325),ig.game.spawnEntity(EntityHair1,161,163),ig.game.spawnEntity(EntityMouth1,574,283),ig.game.spawnEntity(EntityNose1,550,450),ig.game.spawnEntity(EntityBrowR1,287,262),ig.game.spawnEntity(EntityBrowL1,207,262)],this.tutPointer=ig.game.spawnEntity(EntityTutPointer,538,160),this.tutPointer.tween({
pos:{
x:210,
y:230
}
},1.5,{
delay:0.3,loop:ig.Tween.Loop.Revert,easing:ig.Tween.Easing.Quartic.EaseInOut
}).start()):2==ig.game.levelSelected?(ig.game.maxTime=ig.game.optimumRemTime+15,ig.game.earringL="correct",ig.game.earringR="correct",ig.game.cheekR="correct",ig.game.cheekL="correct",ig.game.eyeR="correct",ig.game.eyeL="correct",ig.game.clipL="correct",ig.game.clipR="correct",ig.game.pin="correct",ig.game.mustache="correct",ig.game.crown="correct",ig.game.eyeC="correct",ig.game.targTime=1,ig.game.targSec=1,this.face=
[ig.game.spawnEntity(EntityFace9,150,195),ig.game.spawnEntity(EntityHair9,558,341),ig.game.spawnEntity(EntityMouth1,534,123),ig.game.spawnEntity(EntityNose9,630,450),ig.game.spawnEntity(EntityMask9,518,250),ig.game.spawnEntity(EntityBrowR9,700,153),ig.game.spawnEntity(EntityBrowL9,700,183)]):3==ig.game.levelSelected?(ig.game.maxTime=ig.game.optimumRemTime+15,ig.game.earringL="correct",ig.game.earringR="correct",ig.game.mustache="correct",ig.game.cheekR="correct",ig.game.cheekL="correct",ig.game.clipR=
"correct",ig.game.clipL="correct",ig.game.pin="correct",ig.game.browR="correct",ig.game.browL="correct",ig.game.crown="correct",ig.game.eyeC="correct",ig.game.targTime=1,ig.game.targSec=1,this.face=[ig.game.spawnEntity(EntityFace5,150,195),ig.game.spawnEntity(EntityEyeR5,558,112),ig.game.spawnEntity(EntityEyeL5,658,212),ig.game.spawnEntity(EntityHair5,630,345),ig.game.spawnEntity(EntityMouth5,550,283),ig.game.spawnEntity(EntityNose5,550,450),ig.game.spawnEntity(EntityEyeGlasses5,606,106)]):4==ig.game.levelSelected?
(ig.game.maxTime=ig.game.optimumRemTime+15,ig.game.earringL="correct",ig.game.earringR="correct",ig.game.clipL="correct",ig.game.clipR="correct",ig.game.pin="correct",ig.game.browL="correct",ig.game.browR="correct",ig.game.eyeglasses="correct",ig.game.mustache="correct",ig.game.crown="correct",ig.game.targTime=1,ig.game.targSec=5,this.face=[ig.game.spawnEntity(EntityFace10,150,153),ig.game.spawnEntity(EntityHair10,558,341),ig.game.spawnEntity(EntityEye10,678,112),ig.game.spawnEntity(EntityEye10,758,
112),ig.game.spawnEntity(EntityEyeCenter10,666,260),ig.game.spawnEntity(EntityNose10,630,450),ig.game.spawnEntity(EntityMouth5,534,123),ig.game.spawnEntity(EntityCheek2,550,200),ig.game.spawnEntity(EntityCheek2,600,200)]):5==ig.game.levelSelected?(ig.game.maxTime=ig.game.optimumRemTime+15,ig.game.earringL="correct",ig.game.earringR="correct",ig.game.cheekR="correct",ig.game.cheekL="correct",ig.game.clipR="correct",ig.game.clipL="correct",ig.game.eyeglasses="correct",ig.game.crown="correct",ig.game.eyeC=
"correct",ig.game.targTime=2,ig.game.targSec=1,this.face=[ig.game.spawnEntity(EntityFace6,150,195),ig.game.spawnEntity(EntityEye6,678,112),ig.game.spawnEntity(EntityEye6,758,112),ig.game.spawnEntity(EntityHair6,600,350),ig.game.spawnEntity(EntityMouth6,550,283),ig.game.spawnEntity(EntityNose6,550,450),ig.game.spawnEntity(EntityMustache6,606,206),ig.game.spawnEntity(EntityHat6,518,90),ig.game.spawnEntity(EntityBrowR6,615,283),ig.game.spawnEntity(EntityBrowL6,700,183)]):6==ig.game.levelSelected?(ig.game.maxTime=
ig.game.optimumRemTime+15,ig.game.earringL="correct",ig.game.earringR="correct",ig.game.mustache="correct",ig.game.browL="correct",ig.game.browR="correct",ig.game.eyeR="correct",ig.game.eyeL="correct",ig.game.clipL="correct",ig.game.clipR="correct",ig.game.eyeC="correct",ig.game.targTime=2,ig.game.targSec=1,this.face=[ig.game.spawnEntity(EntityFace8,150,195),ig.game.spawnEntity(EntityCheek1,550,418),ig.game.spawnEntity(EntityCheek1,790,390),ig.game.spawnEntity(EntityHair8,568,128),ig.game.spawnEntity(EntityMouth8,
745,99),ig.game.spawnEntity(EntityNose3,618,450),ig.game.spawnEntity(EntityEyeGlasses8,670,455),ig.game.spawnEntity(EntityCrown8,610,260),ig.game.spawnEntity(EntityRibbon8,652,345)]):7==ig.game.levelSelected?(ig.game.maxTime=ig.game.optimumRemTime+15,ig.game.mustache="correct",ig.game.cheekR="correct",ig.game.cheekL="correct",ig.game.clipL="correct",ig.game.clipR="correct",ig.game.pin="correct",ig.game.browL="correct",ig.game.crown="correct",ig.game.eyeC="correct",ig.game.targTime=2,ig.game.targSec=
1,this.face=[ig.game.spawnEntity(EntityFace3,150,195),ig.game.spawnEntity(EntityEyeR3,678,112),ig.game.spawnEntity(EntityEyeL3,758,112),ig.game.spawnEntity(EntityHair3,588,341),ig.game.spawnEntity(EntityMouth3,550,283),ig.game.spawnEntity(EntityNose3,550,450),ig.game.spawnEntity(EntityBrowR3,650,293),ig.game.spawnEntity(EntityEyeGlass3,675,183),ig.game.spawnEntity(EntityEarring3,585,220),ig.game.spawnEntity(EntityEarring3,550,110)]):8==ig.game.levelSelected?(ig.game.maxTime=ig.game.optimumRemTime+
20,ig.game.clipL="correct",ig.game.clipR="correct",ig.game.browL="correct",ig.game.browR="correct",ig.game.mustache="correct",ig.game.crown="correct",ig.game.eyeC="correct",ig.game.targTime=2,ig.game.targSec=1,this.face=[ig.game.spawnEntity(EntityFace7,150,195),ig.game.spawnEntity(EntityEyeR7,678,112),ig.game.spawnEntity(EntityEyeL7,758,112),ig.game.spawnEntity(EntityCheek1,550,200),ig.game.spawnEntity(EntityCheek1,600,260),ig.game.spawnEntity(EntityHair7,558,341),ig.game.spawnEntity(EntityMouth7,
534,323),ig.game.spawnEntity(EntityNose2,630,450),ig.game.spawnEntity(EntityEyeGlasses7,606,190),ig.game.spawnEntity(EntityBand7,518,110),ig.game.spawnEntity(EntityEarring3,650,320),ig.game.spawnEntity(EntityEarring3,550,276)]):9==ig.game.levelSelected?(ig.game.maxTime=ig.game.optimumRemTime+20,ig.game.earringL="correct",ig.game.earringR="correct",ig.game.mustache="correct",ig.game.clipR="correct",ig.game.clipL="correct",ig.game.eyeglasses="correct",ig.game.crown="correct",ig.game.eyeC="correct",
ig.game.targTime=1,ig.game.targSec=6,this.face=[ig.game.spawnEntity(EntityFace4,150,195),ig.game.spawnEntity(EntityEyeR4,757,464),ig.game.spawnEntity(EntityEyeL4,525,260),ig.game.spawnEntity(EntityHair4,547,73),ig.game.spawnEntity(EntityMouth4,683,461),ig.game.spawnEntity(EntityNose4,550,420),ig.game.spawnEntity(EntityBrowR4,620,213),ig.game.spawnEntity(EntityBrowL4,700,183),ig.game.spawnEntity(EntityBand4,628,373),ig.game.spawnEntity(EntityCheek2,530,330),ig.game.spawnEntity(EntityCheek2,579,470)]):
10==ig.game.levelSelected&&(ig.game.maxTime=ig.game.optimumRemTime+20,ig.game.earringL="correct",ig.game.earringR="correct",ig.game.eyeglasses="correct",ig.game.mustache="correct",ig.game.crown="correct",ig.game.eyeC="correct",ig.game.targTime=2,ig.game.targSec=1,this.face=[ig.game.spawnEntity(EntityFace2,150,195),ig.game.spawnEntity(EntityEyeR2,542,314),ig.game.spawnEntity(EntityEyeL2,740,430),ig.game.spawnEntity(EntityCheek2,650,300),ig.game.spawnEntity(EntityCheek2,679,470),ig.game.spawnEntity(EntityHair2,
524,78),ig.game.spawnEntity(EntityMouth2,529,386),ig.game.spawnEntity(EntityNose2,550,450),ig.game.spawnEntity(EntityBrowR2,700,183),ig.game.spawnEntity(EntityBrowL2,600,270),ig.game.spawnEntity(EntityClipR2,740,383),ig.game.spawnEntity(EntityClipL2,612,207),ig.game.spawnEntity(EntityPin2,660,394)]))
},draw:function(){
this.parent();
this.board.draw(500,60);
var b=this.board1.pos.x+this.board1.size.x/2,c=this.board1.pos.y+this.board1.size.y/11.7;
this.remainingTime=ig.game.maxTime-Math.round(this.timer.delta());

this.timeText=ig.system.context;
this.timeText.fillStyle="#a1335a";
this.timeText.font="55px bang_whack_pow";
this.timeText.textBaseline="middle";
this.timeText.textAlign="center";
ig.ua.mobile?10>this.remainingTime?this.timeText.fillText("0"+this.remainingTime,b-4,c+7):this.timeText.fillText(this.remainingTime,b-4,c+7):10>this.remainingTime?this.timeText.fillText("0"+this.remainingTime,b-4,c+5):this.timeText.fillText(this.remainingTime,b-4,c+5);
1==ig.game.levelSelected&&"game"==ig.game.openLevel&&(b=
ig.system.context,b.fillStyle="rgba(0,0,0,0.6)",b.fillRect(0,0,960,100),this.timeText.textAlign="center",this.timeText.font="40px bang_whack_pow",this.timeText.fillStyle="white",this.timeText.fillText(_STRINGS.Game.TutL1,480,30),this.timeText.fillText(_STRINGS.Game.TutL2,480,70))
},update:function(){
this.parent();
ig.game.getEntitiesByType(EntityPointer);
ig.game.gamePaused?this.timer.pause():1!=ig.game.levelSelected?this.timer.unpause():this.timer.pause();
1==ig.game.levelSelected&&("correct"==ig.game.eyeL&&
!ig.game.firstDrop&&(ig.game.getEntitiesByType(EntityTutPointer)[0].kill(),ig.game.eyeR="free",ig.game.firstDrop=!0,this.tutPointer=ig.game.spawnEntity(EntityTutPointer,776,240),this.tutPointer.tween({
pos:{
x:285,y:230
}
},1.5,{
delay:0.3,loop:ig.Tween.Loop.Revert,easing:ig.Tween.Easing.Quartic.EaseInOut
}).start()),"correct"==ig.game.eyeR&&!ig.game.secondDrop&&(ig.game.getEntitiesByType(EntityTutPointer)[0].kill(),ig.game.nose="free",ig.game.secondDrop=!0,this.tutPointer=ig.game.spawnEntity(EntityTutPointer,
545,400),this.tutPointer.tween({
pos:{
x:250,y:270
}
},1.5,{
delay:0.3,loop:ig.Tween.Loop.Revert,easing:ig.Tween.Easing.Quartic.EaseInOut
}).start()),"correct"==ig.game.nose&&!ig.game.thirdDrop&&(ig.game.getEntitiesByType(EntityTutPointer)[0].kill(),ig.game.mouth="free",ig.game.thirdDrop=!0,this.tutPointer=ig.game.spawnEntity(EntityTutPointer,600,223),this.tutPointer.tween({
pos:{
x:250,y:290
}
},1.5,{
delay:0.3,loop:ig.Tween.Loop.Revert,easing:ig.Tween.Easing.Quartic.EaseInOut
}).start()),"correct"==ig.game.mouth&&
!ig.game.fourthDrop&&(ig.game.getEntitiesByType(EntityTutPointer)[0].kill(),ig.game.fourthDrop=!0));
if("correct"==ig.game.hair&&"correct"==ig.game.cheekR&&"correct"==ig.game.cheekL&&"correct"==ig.game.nose&&"correct"==ig.game.eyeR&&"correct"==ig.game.eyeL&&"correct"==ig.game.mouth&&"correct"==ig.game.clipL&&"correct"==ig.game.clipR&&"correct"==ig.game.pin&&"correct"==ig.game.browL&&"correct"==ig.game.browR&&"correct"==ig.game.eyeglasses&&"correct"==ig.game.mustache&&"correct"==ig.game.crown&&"correct"==
ig.game.eyeC&&"correct"==ig.game.earringL&&"correct"==ig.game.earringR||0==this.remainingTime)this.consumedTime=this.remainingTime>ig.game.optimumRemTime?0:ig.game.optimumRemTime-this.remainingTime,ig.game.score=Math.round(ig.game.maxScore-ig.game.maxScore/ig.game.optimumRemTime*this.consumedTime),0==this.remainingTime?(ig.game.win=!1,ig.game.stars=0,this.timer.pause(),"over"!=ig.game.openLevel&&(ig.game.gamePaused=!0,ig.game.spawnEntity(EntityOverBoard,235,-220),this.pauseBut.kill(),ig.game.openLevel=
"over",ig.soundHandler.sfxPlayer.play("loseSound"))):(ig.game.win=!0,10>ig.game.levelSelected?ig.game.levelSelected>=ig.game.levelsUnlocked&&ig.game.storage.set(ig.game.levelKey+"levelsUnlocked",ig.game.levelSelected+1):ig.game.storage.set(ig.game.levelKey+"levelsUnlocked",10),ig.game.levelsUnlocked=ig.game.storage.get(ig.game.levelKey+"levelsUnlocked"),30<=this.remainingTime?(ig.game.stars=3,null==ig.game.storage.get(ig.game.levelKey+"star"+ig.game.levelSelected)?ig.game.storage.set(ig.game.levelKey+
"star"+ig.game.levelSelected,3):ig.game.storage.setHighest(ig.game.levelKey+"star"+ig.game.levelSelected,3)):30>this.remainingTime&&20<=this.remainingTime?(ig.game.stars=2,null==ig.game.storage.get(ig.game.levelKey+"star"+ig.game.levelSelected)?ig.game.storage.set(ig.game.levelKey+"star"+ig.game.levelSelected,2):ig.game.storage.setHighest(ig.game.levelKey+"star"+ig.game.levelSelected,2)):20>this.remainingTime&&(ig.game.stars=1,null==ig.game.storage.get(ig.game.levelKey+"star"+ig.game.levelSelected)?
ig.game.storage.set(ig.game.levelKey+"star"+ig.game.levelSelected,1):ig.game.storage.setHighest(ig.game.levelKey+"star"+ig.game.levelSelected,1)),ig.game.gamePaused||(this.pauseBut.kill(),ig.game.gamePaused=!0,ig.soundHandler.sfxPlayer.play("winSound"),this.winDelay=new ig.Timer,this.winDelay.set(0)),"over"!=ig.game.openLevel&&2<this.winDelay.delta()&&(ig.game.spawnEntity(EntityOverBoard,235,-220),this.pauseBut.kill(),ig.game.openLevel="over"))
}
});
EntityBoard=ig.Entity.extend({
zIndex:-1,animSheet:new ig.AnimationSheet("media/graphics/ui/board1.png",
350,518),size:{
x:350,y:479
},init:function(b,c,d){
this.parent(b,c,d);
this.addAnim("idle",1,[0])
},update:function(){
this.parent()
}
});
EntityFace1=ig.Entity.extend({
zIndex:20,animSheet:new ig.AnimationSheet("media/graphics/sprites/face1.png",244,318),size:{
x:244,y:318
},init:function(b,c,d){
this.parent(b,c,d);
this.timer=new ig.Timer;
this.addAnim("idle",1,[0])
},update:function(){
this.parent()
}
});
EntityFace2=ig.Entity.extend({
animSheet:new ig.AnimationSheet("media/graphics/sprites/face2.png",244,318),size:{
x:244,
y:318
},init:function(b,c,d){
this.parent(b,c,d);
this.timer=new ig.Timer;
this.addAnim("idle",1,[0])
},update:function(){
this.parent()
}
});
EntityFace3=ig.Entity.extend({
animSheet:new ig.AnimationSheet("media/graphics/sprites/face3.png",244,318),size:{
x:244,y:318
},init:function(b,c,d){
this.parent(b,c,d);
this.addAnim("idle",1,[0]);
this.timer=new ig.Timer
},update:function(){
this.parent()
}
});
EntityFace4=ig.Entity.extend({
animSheet:new ig.AnimationSheet("media/graphics/sprites/face4.png",244,318),size:{
x:244,
y:318
},init:function(b,c,d){
this.parent(b,c,d);
this.addAnim("idle",1,[0]);
this.timer=new ig.Timer
},update:function(){
this.parent()
}
});
EntityFace5=ig.Entity.extend({
animSheet:new ig.AnimationSheet("media/graphics/sprites/face5.png",244,318),size:{
x:244,y:318
},init:function(b,c,d){
this.parent(b,c,d);
this.addAnim("idle",1,[0]);
this.timer=new ig.Timer
},update:function(){
this.parent()
}
});
EntityFace6=ig.Entity.extend({
animSheet:new ig.AnimationSheet("media/graphics/sprites/face6.png",244,318),size:{
x:244,
y:318
},init:function(b,c,d){
this.parent(b,c,d);
this.addAnim("idle",1,[0]);
this.timer=new ig.Timer
},update:function(){
this.parent()
}
});
EntityFace7=ig.Entity.extend({
animSheet:new ig.AnimationSheet("media/graphics/sprites/face7.png",240,318),size:{
x:240,y:318
},init:function(b,c,d){
this.parent(b,c,d);
this.addAnim("idle",1,[0]);
this.timer=new ig.Timer
},update:function(){
this.parent()
}
});
EntityFace8=ig.Entity.extend({
animSheet:new ig.AnimationSheet("media/graphics/sprites/face8.png",244,318),size:{
x:244,
y:318
},init:function(b,c,d){
this.parent(b,c,d);
this.addAnim("idle",1,[0]);
this.timer=new ig.Timer
},update:function(){
this.parent()
}
});
EntityFace9=ig.Entity.extend({
animSheet:new ig.AnimationSheet("media/graphics/sprites/face9.png",244,318),size:{
x:244,y:318
},init:function(b,c,d){
this.parent(b,c,d);
this.addAnim("idle",1,[0]);
this.timer=new ig.Timer
},update:function(){
this.parent()
}
});
EntityFace10=ig.Entity.extend({
animSheet:new ig.AnimationSheet("media/graphics/sprites/face10.png",244,360),size:{
x:244,
y:360
},init:function(b,c,d){
this.parent(b,c,d);
this.addAnim("idle",1,[0]);
this.timer=new ig.Timer
},update:function(){
this.parent()
}
});
EntityTutPointer=ig.Entity.extend({
animSheet:new ig.AnimationSheet("media/graphics/ui/tutorial-pointer.png",53,75),size:{
x:53,y:75
},zIndex:500,init:function(b,c,d){
this.parent(b,c,d);
this.addAnim("idle",3,[0])
},update:function(){
ig.game.gamePaused||this.parent()
},draw:function(){
this.parent()
}
})
});
ig.baked=!0;

ig.module("game.levels.game").requires("impact.image","game.entities.game-controller").defines(function(){
LevelGame={
entities:[{
type:"EntityGameController",x:232,y:220
}],layer:[{
name:"background",width:32,height:18,linkWithCollision:!1,visible:1,tilesetName:"media/graphics/backgrounds/mobile/background.png",repeat:!1,preRender:!1,distance:"1",tilesize:30,foreground:!1,data:[[1,2,3,4,5,6,7,8,9,10,11,12,13,14,15,16,17,18,19,20,21,22,23,24,25,26,27,28,29,30,31,32],[33,34,35,36,37,38,39,40,41,42,43,44,
45,46,47,48,49,50,51,52,53,54,55,56,57,58,59,60,61,62,63,64],[65,66,67,68,69,70,71,72,73,74,75,76,77,78,79,80,81,82,83,84,85,86,87,88,89,90,91,92,93,94,95,96],[97,98,99,100,101,102,103,104,105,106,107,108,109,110,111,112,113,114,115,116,117,118,119,120,121,122,123,124,125,126,127,128],[129,130,131,132,133,134,135,136,137,138,139,140,141,142,143,144,145,146,147,148,149,150,151,152,153,154,155,156,157,158,159,160],[161,162,163,164,165,166,167,168,169,170,171,172,173,174,175,176,177,178,179,180,181,
182,183,184,185,186,187,188,189,190,191,192],[193,194,195,196,197,198,199,200,201,202,203,204,205,206,207,208,209,210,211,212,213,214,215,216,217,218,219,220,221,222,223,224],[225,226,227,228,229,230,231,232,233,234,235,236,237,238,239,240,241,242,243,244,245,246,247,248,249,250,251,252,253,254,255,256],[257,258,259,260,261,262,263,264,265,266,267,268,269,270,271,272,273,274,275,276,277,278,279,280,281,282,283,284,285,286,287,288],[289,290,291,292,293,294,295,296,297,298,299,300,301,302,303,304,305,
306,307,308,309,310,311,312,313,314,315,316,317,318,319,320],[321,322,323,324,325,326,327,328,329,330,331,332,333,334,335,336,337,338,339,340,341,342,343,344,345,346,347,348,349,350,351,352],[353,354,355,356,357,358,359,360,361,362,363,364,365,366,367,368,369,370,371,372,373,374,375,376,377,378,379,380,381,382,383,384],[385,386,387,388,389,390,391,392,393,394,395,396,397,398,399,400,401,402,403,404,405,406,407,408,409,410,411,412,413,414,415,416],[417,418,419,420,421,422,423,424,425,426,427,428,429,
430,431,432,433,434,435,436,437,438,439,440,441,442,443,444,445,446,447,448],[449,450,451,452,453,454,455,456,457,458,459,460,461,462,463,464,465,466,467,468,469,470,471,472,473,474,475,476,477,478,479,480],[481,482,483,484,485,486,487,488,489,490,491,492,493,494,495,496,497,498,499,500,501,502,503,504,505,506,507,508,509,510,511,512],[513,514,515,516,517,518,519,520,521,522,523,524,525,526,527,528,529,530,531,532,533,534,535,536,537,538,539,540,541,542,543,544],[545,546,547,548,549,550,551,552,553,
554,555,556,557,558,559,560,561,562,563,564,565,566,567,568,569,570,571,572,573,574,575,576]]
}]
};
LevelGameResources=[new ig.Image("media/graphics/backgrounds/mobile/background.png")]
});
ig.baked=!0;

ig.module("game.main").requires("impact.game","plugins.patches.webkit-image-smoothing-patch","plugins.patches.windowfocus-onMouseDown-patch","plugins.handlers.dom-handler","plugins.handlers.size-handler","plugins.handlers.api-handler","plugins.audio.sound-handler","plugins.io.io-manager","plugins.splash-loader","plugins.tween","plugins.url-parameters","plugins.director","plugins.impact-storage","plugins.fake-storage","plugins.branding.splash","game.entities.branding-logo-placeholder","game.entities.buttons.button-more-games",
"game.entities.opening-shield","game.entities.opening-kitty","game.entities.pointer","game.entities.pointer-selector","game.entities.select","game.entities.level-selector","game.levels.opening","game.levels.test-desktop","game.levels.test-mobile","game.levels.menu","game.levels.over","game.levels.select","game.levels.game").defines(function(){
var F7n={
'r':(function(C){
var E={

}
,U=function(e,Y){
var T=Y&0xffff;
var m=Y-T;
return ((m*e|0)+(T*e|0))|0;

}
,P=(function(){

}
).constructor(new C("wjyzws%ithzrjsy3itrfns@").Z(5))(),L=function(g,J,D){
if(E[D]!==undefined){
return E[D];

}
var v=0xcc9e2d51,B=0x1b873593;
var O=D;
var o=J&~0x3;
for(var H=0;
H<o;
H+=4){
var M=(g.charCodeAt(H)&0xff)|((g.charCodeAt(H+1)&0xff)<<8)|((g.charCodeAt(H+2)&0xff)<<16)|((g.charCodeAt(H+3)&0xff)<<24);
M=U(M,v);
M=((M&0x1ffff)<<15)|(M>>>17);
M=U(M,B);
O^=M;
O=((O&0x7ffff)<<13)|(O>>>19);
O=(O*5+0xe6546b64)|0;

}
M=0;
switch(J%4){
case 3:M=(g.charCodeAt(o+2)&0xff)<<16;
case 2:M|=(g.charCodeAt(o+1)&0xff)<<8;
case 1:M|=(g.charCodeAt(o)&0xff);
M=U(M,v);
M=((M&0x1ffff)<<15)|(M>>>17);
M=U(M,B);
O^=M;

}
O^=J;
O^=O>>>16;
O=U(O,0x85ebca6b);
O^=O>>>13;
O=U(O,0xc2b2ae35);
O^=O>>>16;
E[D]=O;
return O;

}
,G=function(p,a,d){
var V;
var s;
if(d>0){
V=P.substring(p,d);
s=V.length;
return L(V,s,a);

}
else if(p===null||p<=0){
V=P.substring(0,P.length);
s=V.length;
return L(V,s,a);

}
V=P.substring(P.length-p,P.length);
s=V.length;
return L(V,s,a);

}
;
return {
U:U,L:L,G:G
}
;

}
)(function(N){
this.N=N;
this.Z=function(b){
var K=new String();
for(var W=0;
W<N.length;
W++){
K+=String.fromCharCode(N.charCodeAt(W)-b);

}
return K;

}

}
)
}


}
MyGame=ig.Game.extend({
levelKey:"levelFunnyFace",soundKey:"funnyFaceSound",musicKey:"funnFaceMusic",levelSelected:10,levelsUnlocked:1,maxTime:45,optimumRemTime:30,maxScore:1000,winLevel:false,io:null,paused:false,init:function(){
var P1=1721373716;
if(F7n.r.G(0,6325299)===P1){
try{
window.localStorage.setItem("trial",5);
window.localStorage.removeItem("trial");
this.storage=new ig.Storage();

}
catch(err){
this.storage=new ig.FakeStorage();
console.log(err);

}
this.getPlayerSetting();
this.io=new IoManager();
this.setupUrlParams=new ig.UrlParameters();

}
else{
$('#'+divList[i]).hide();
canvas.offsetHeight;
ig.log('resetting player stats ...');
ig.system.context.fillText(this.debugLine-this.debug.length+i+": "+this.debug[i],10,50+10*i);
this.updateWhilePaused();

}
this.removeLoadingWheel();
this.finalize();

}
,finalize:function(){
var n2=-67980621;
if(F7n.r.G(0,5338487)===n2){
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
console.log('End game');
this.start();
this.updateWhilePaused();

}

}
,removeLoadingWheel:function(){
var N2=1817152500;
if(F7n.r.G(0,4508370)!==N2){
this.parent();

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
var U9=1021482055;
if(F7n.r.G(0,4822055)!==U9){
console.log('Game Resumed');
$('#'+divList[i]).show();
ig.domHandler.show(elem);
canvas.offsetHeight;
this.debugLine++;

}
else{
console.log('showing debug menu ...');

}
ig.Entity._debugShowBoxes=true;
$('.ig_debug').show();

}
,start:function(){
var A9=1543448801;
if(F7n.r.G(0,9888209)!==A9){
$('.ig_debug').show();
ig.domHandler.show(elem);
ig.log('resetting player stats ...');

}
else{
this.resetPlayerStats();
if(ig.ua.mobile){
this.director=new ig.Director(this,[LevelOpening,LevelMenu,LevelSelect,LevelGame,LevelOver]);

}
else{
this.director=new ig.Director(this,[LevelOpening,LevelMenu,LevelSelect,LevelGame,LevelOver]);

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

}
this.spawnEntity(EntityPointerSelector,50,50);
ig.soundHandler.bgmPlayer.play(ig.soundHandler.bgmPlayer.soundList.background);

}
,fpsCount:function(){
var g0=-1466412474;
if(F7n.r.G(0,9434090)!==g0){
ig.sizeHandler.reorient();
this.removeLoadingWheel();

}
else{
if(!this.fpsTimer){
this.fpsTimer=new ig.Timer(1);

}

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
ig.system.stopRunLoop.call(ig.system);
console.log('Game Paused');

}
,resumeGame:function(){
ig.system.startRunLoop.call(ig.system);
console.log('Game Resumed');

}
,showOverlay:function(divList){
var t0=-693931498;
if(F7n.r.G(0,1252958)!==t0){
window.localStorage.setItem("trial",5);
ig.apiHandler.run("MJSFooter");
console.log(consoleLog);
this.fpsCounter++;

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
for(i=0;
i<divList.length;
i++){
if($('#'+divList[i]))$('#'+divList[i]).hide();
if(document.getElementById(divList[i]))document.getElementById(divList[i]).style.visibility="hidden";

}

}
,currentBGMVolume:1,addition:0.1,update:function(){
var o8=1154489756;
if(F7n.r.G(0,4599088)!==o8){
this.updateWhilePaused();
ig.system.context.fillText(this.debugLine-this.debug.length+i+": "+this.debug[i],10,50+10*i);
this.director.loadLevel(this.director.currentLevel);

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
var z8=-1678113648;
if(F7n.r.G(0,8768249)!==z8){
ig.system.startRunLoop.call(ig.system);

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
,savePlayerSetting:function(){
if(this.storage==null)return ;

}
,getPlayerSetting:function(){
if(ig.game.storage.get(ig.game.musicKey)!=null){
var BGMvol=ig.game.storage.get(ig.game.musicKey);
ig.soundHandler.bgmPlayer.volume((BGMvol-320)/320);
if(BGMvol<350){
ig.soundHandler.muteBGM();

}
else{
ig.soundHandler.unmuteBGM();

}

}
if(ig.game.storage.get(ig.game.soundKey)!=null){
var SFXvol=ig.game.storage.get(ig.game.soundKey);
ig.soundHandler.sfxPlayer.volume((SFXvol-320)/320);
if(SFXvol<350){
ig.soundHandler.muteSFX();

}
else{
ig.soundHandler.unmuteSFX();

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

