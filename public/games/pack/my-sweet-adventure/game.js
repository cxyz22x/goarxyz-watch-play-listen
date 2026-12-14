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
Loading:"Loading ...",LogoLine1:"Loading ...",LogoLine2:"",LogoLine3:"none"
},Game:{
SelectPlayer:"Select Player",Win:"You win!",Lose:"You lose!",Score:"Score",Time:"Time",Victory:"VICTORY",
GameOver:"GAME OVER",Tutorial1:"Tap to start",Tutorial2:"Tap to change your direction",Tutorial3:"Tap and hold for running"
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
function d(b,s,q){
if(q===c&&1===b.nodeType)if(q="data-"+s.replace(qc,"-$1").toLowerCase(),q=b.getAttribute(q),"string"==typeof q){
try{
q="true"===q?!0:"false"===q?!1:"null"===q?null:+q+""===q?+q:rc.test(q)?f.parseJSON(q):q
}catch(d){

}f.data(b,s,q)
}else q=c;
return q
}function e(b){
for(var c in b)if(!("data"===c&&f.isEmptyObject(b[c]))&&"toJSON"!==c)return!1;
return!0
}function j(){
return!1
}function l(){
return!0
}function p(b){
return!b||!b.parentNode||11===b.parentNode.nodeType
}function r(b,
c){
do b=b[c];
while(b&&1!==b.nodeType);
return b
}function g(b,c,q){
c=c||0;
if(f.isFunction(c))return f.grep(b,function(b,v){
return!!c.call(b,v,b)===q
});
if(c.nodeType)return f.grep(b,function(b){
return b===c===q
});
if("string"==typeof c){
var d=f.grep(b,function(b){
return 1===b.nodeType
});
if(tc.test(c))return f.filter(c,d,!q);
c=f.filter(c,d)
}return f.grep(b,function(b){
return 0<=f.inArray(b,c)===q
})
}function m(b){
var c=sb.split("|");
b=b.createDocumentFragment();
if(b.createElement)for(;
c.length;
)b.createElement(c.pop());

return b
}function n(b,c){
if(1===c.nodeType&&f.hasData(b)){
var q,d,g;
d=f._data(b);
var e=f._data(c,d),x=d.events;
if(x)for(q in delete e.handle,e.events={

},x){
d=0;
for(g=x[q].length;
d<g;
d++)f.event.add(c,q,x[q][d])
}e.data&&(e.data=f.extend({

},e.data))
}
}function t(b,c){
var q;
1===c.nodeType&&(c.clearAttributes&&c.clearAttributes(),c.mergeAttributes&&c.mergeAttributes(b),q=c.nodeName.toLowerCase(),"object"===q?(c.parentNode&&(c.outerHTML=b.outerHTML),f.support.html5Clone&&b.innerHTML&&!f.trim(c.innerHTML)&&
(c.innerHTML=b.innerHTML)):"input"===q&&tb.test(b.type)?(c.defaultChecked=c.checked=b.checked,c.value!==b.value&&(c.value=b.value)):"option"===q?c.selected=b.defaultSelected:"input"===q||"textarea"===q?c.defaultValue=b.defaultValue:"script"===q&&c.text!==b.text&&(c.text=b.text),c.removeAttribute(f.expando))
}function u(b){
return"undefined"!=typeof b.getElementsByTagName?b.getElementsByTagName("*"):"undefined"!=typeof b.querySelectorAll?b.querySelectorAll("*"):[]
}function y(b){
tb.test(b.type)&&(b.defaultChecked=
b.checked)
}function A(b,c){
if(c in b)return c;
for(var q=c.charAt(0).toUpperCase()+c.slice(1),f=c,d=ub.length;
d--;
)if(c=ub[d]+q,c in b)return c;
return f
}function C(b,c){
return b=c||b,"none"===f.css(b,"display")||!f.contains(b.ownerDocument,b)
}function F(b,c){
for(var q,d,g=[],e=0,x=b.length;
e<x;
e++)q=b[e],q.style&&(g[e]=f._data(q,"olddisplay"),c?(!g[e]&&"none"===q.style.display&&(q.style.display=""),""===q.style.display&&C(q)&&(g[e]=f._data(q,"olddisplay",ca(q.nodeName)))):(d=M(q,"display"),!g[e]&&
"none"!==d&&f._data(q,"olddisplay",d)));
for(e=0;
e<x;
e++)if(q=b[e],q.style&&(!c||"none"===q.style.display||""===q.style.display))q.style.display=c?g[e]||"":"none";
return b
}function B(b,c,q){
return(b=uc.exec(c))?Math.max(0,b[1]-(q||0))+(b[2]||"px"):c
}function D(b,c,q,d){
c=q===(d?"border":"content")?4:"width"===c?1:0;
for(var g=0;
4>c;
c+=2)"margin"===q&&(g+=f.css(b,q+da[c],!0)),d?("content"===q&&(g-=parseFloat(M(b,"padding"+da[c]))||0),"margin"!==q&&(g-=parseFloat(M(b,"border"+da[c]+"Width"))||0)):(g+=
parseFloat(M(b,"padding"+da[c]))||0,"padding"!==q&&(g+=parseFloat(M(b,"border"+da[c]+"Width"))||0));
return g
}function Y(b,c,q){
var d="width"===c?b.offsetWidth:b.offsetHeight,g=!0,e=f.support.boxSizing&&"border-box"===f.css(b,"boxSizing");
if(0>=d||null==d){
d=M(b,c);
if(0>d||null==d)d=b.style[c];
if(va.test(d))return d;
g=e&&(f.support.boxSizingReliable||d===b.style[c]);
d=parseFloat(d)||0
}return d+D(b,c,q||(e?"border":"content"),g)+"px"
}function ca(b){
if(Ua[b])return Ua[b];
var c=f("<"+b+">").appendTo(z.body),
q=c.css("display");
c.remove();
if("none"===q||""===q){
ka=z.body.appendChild(ka||f.extend(z.createElement("iframe"),{
frameBorder:0,width:0,height:0
}));
if(!la||!ka.createElement)la=(ka.contentWindow||ka.contentDocument).document,la.write("<!doctype html><html><body>"),la.close();
c=la.body.appendChild(la.createElement(b));
q=M(c,"display");
z.body.removeChild(ka)
}return Ua[b]=q,q
}function G(b,c,q,d){
var g;
if(f.isArray(c))f.each(c,function(c,s){
q||vc.test(b)?d(b,s):G(b+"["+("object"==typeof s?c:"")+"]",
s,q,d)
});
else if(!q&&"object"===f.type(c))for(g in c)G(b+"["+g+"]",c[g],q,d);
else d(b,c)
}function vb(b){
return function(c,q){
"string"!=typeof c&&(q=c,c="*");
var d,g,e=c.toLowerCase().split(ea),x=0,j=e.length;
if(f.isFunction(q))for(;
x<j;
x++)d=e[x],(g=/^\+/.test(d))&&(d=d.substr(1)||"*"),d=b[d]=b[d]||[],d[g?"unshift":"push"](q)
}
}function wa(b,s,q,d,f,g){
f=f||s.dataTypes[0];
g=g||{

};
g[f]=!0;
var x;
f=b[f];
for(var e=0,j=f?f.length:0,m=b===Va;
e<j&&(m||!x);
e++)x=f[e](s,q,d),"string"==typeof x&&(!m||g[x]?x=
c:(s.dataTypes.unshift(x),x=wa(b,s,q,d,x,g)));
return(m||!x)&&!g["*"]&&(x=wa(b,s,q,d,"*",g)),x
}function wb(b,s){
var q,d,g=f.ajaxSettings.flatOptions||{

};
for(q in s)s[q]!==c&&((g[q]?b:d||(d={

}))[q]=s[q]);
d&&f.extend(!0,b,d)
}function xb(){
try{
return new b.XMLHttpRequest
}catch(v){

}
}function yb(){
return setTimeout(function(){
xa=c
},0),xa=f.now()
}function zb(b,c,q){
var d,g=0,e=ya.length,x=f.Deferred().always(function(){
delete j.elem
}),j=function(){
for(var c=xa||yb(),c=Math.max(0,m.startTime+m.duration-c),
s=1-(c/m.duration||0),q=0,d=m.tweens.length;
q<d;
q++)m.tweens[q].run(s);
return x.notifyWith(b,[m,s,c]),1>s&&d?c:(x.resolveWith(b,[m]),!1)
},m=x.promise({
elem:b,props:f.extend({

},c),opts:f.extend(!0,{
specialEasing:{

}
},q),originalProperties:c,originalOptions:q,startTime:xa||yb(),duration:q.duration,tweens:[],createTween:function(c,s){
var q=f.Tween(b,m.opts,c,s,m.opts.specialEasing[c]||m.opts.easing);
return m.tweens.push(q),q
},stop:function(c){
for(var s=0,q=c?m.tweens.length:0;
s<q;
s++)m.tweens[s].run(1);

return c?x.resolveWith(b,[m,c]):x.rejectWith(b,[m,c]),this
}
});
c=m.props;
q=m.opts.specialEasing;
var n,l,t,u;
for(d in c)if(n=f.camelCase(d),l=q[n],t=c[d],f.isArray(t)&&(l=t[1],t=c[d]=t[0]),d!==n&&(c[n]=t,delete c[d]),(u=f.cssHooks[n])&&"expand"in u)for(d in t=u.expand(t),delete c[n],t)d in c||(c[d]=t[d],q[d]=l);
else q[n]=l;
for(;
g<e;
g++)if(d=ya[g].call(m,b,c,m.opts))return d;
var r=m;
f.each(c,function(b,v){
for(var c=(qa[b]||[]).concat(qa["*"]),s=0,q=c.length;
s<q&&!c[s].call(r,b,v);
s++);

});
return f.isFunction(m.opts.start)&&
m.opts.start.call(b,m),f.fx.timer(f.extend(j,{
anim:m,queue:m.opts.queue,elem:b
})),m.progress(m.opts.progress).done(m.opts.done,m.opts.complete).fail(m.opts.fail).always(m.opts.always)
}function O(b,c,q,d,f){
return new O.prototype.init(b,c,q,d,f)
}function za(b,c){
var q,d={
height:b
},f=0;
for(c=c?1:0;
4>f;
f+=2-c)q=da[f],d["margin"+q]=d["padding"+q]=b;
return c&&(d.opacity=d.width=b),d
}function Ab(b){
return f.isWindow(b)?b:9===b.nodeType?b.defaultView||b.parentWindow:!1
}var Bb,Aa,z=b.document,xc=b.location,
yc=b.navigator,zc=b.jQuery,Ac=b.$,Cb=Array.prototype.push,X=Array.prototype.slice,Db=Array.prototype.indexOf,Bc=Object.prototype.toString,Wa=Object.prototype.hasOwnProperty,Xa=String.prototype.trim,f=function(b,c){
return new f.fn.init(b,c,Bb)
},Ba=/[\-+]?(?:\d*\.|)\d+(?:[eE][\-+]?\d+|)/.source,Cc=/\S/,ea=/\s+/,Dc=/^[\s\uFEFF\xA0]+|[\s\uFEFF\xA0]+$/g,Ec=/^(?:[^#<]*(<[\w\W]+>)[^>]*$|#([\w\-]*)$)/,Eb=/^<(\w+)\s*\/?>(?:<\/\1>|)$/,Fc=/^[\],:{

}\s]*$/,Gc=/(?:^|:|,)(?:\s*\[)+/g,Hc=/\\(?:["\\\/bfnrt]|u[\da-fA-F]{
4
})/g,
Ic=/"[^"\\\r\n]*"|true|false|null|-?(?:\d\d*\.|)\d+(?:[eE][\-+]?\d+|)/g,Jc=/^-ms-/,Kc=/-([\da-z])/gi,Lc=function(b,c){
return(c+"").toUpperCase()
},Ca=function(){
z.addEventListener?(z.removeEventListener("DOMContentLoaded",Ca,!1),f.ready()):"complete"===z.readyState&&(z.detachEvent("onreadystatechange",Ca),f.ready())
},Fb={

};
f.fn=f.prototype={
constructor:f,init:function(b,s,q){
var d,g;
if(!b)return this;
if(b.nodeType)return this.context=this[0]=b,this.length=1,this;
if("string"==typeof b){
"<"===b.charAt(0)&&
">"===b.charAt(b.length-1)&&3<=b.length?d=[null,b,null]:d=Ec.exec(b);
if(d&&(d[1]||!s)){
if(d[1])return s=s instanceof f?s[0]:s,g=s&&s.nodeType?s.ownerDocument||s:z,b=f.parseHTML(d[1],g,!0),Eb.test(d[1])&&f.isPlainObject(s)&&this.attr.call(b,s,!0),f.merge(this,b);
if((s=z.getElementById(d[2]))&&s.parentNode){
if(s.id!==d[2])return q.find(b);
this.length=1;
this[0]=s
}return this.context=z,this.selector=b,this
}return!s||s.jquery?(s||q).find(b):this.constructor(s).find(b)
}return f.isFunction(b)?q.ready(b):
(b.selector!==c&&(this.selector=b.selector,this.context=b.context),f.makeArray(b,this))
},selector:"",jquery:"1.8.2",length:0,size:function(){
return this.length
},toArray:function(){
return X.call(this)
},get:function(b){
return null==b?this.toArray():0>b?this[this.length+b]:this[b]
},pushStack:function(b,c,q){
b=f.merge(this.constructor(),b);
return b.prevObject=this,b.context=this.context,"find"===c?b.selector=this.selector+(this.selector?" ":"")+q:c&&(b.selector=this.selector+"."+c+"("+q+")"),b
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
return this.pushStack(X.apply(this,arguments),"slice",X.call(arguments).join(","))
},map:function(b){
return this.pushStack(f.map(this,function(c,q){
return b.call(c,q,c)
}))
},end:function(){
return this.prevObject||this.constructor(null)
},push:Cb,sort:[].sort,splice:[].splice
};

f.fn.init.prototype=f.fn;
f.extend=f.fn.extend=function(){
var b,s,q,d,g,e,x=arguments[0]||{

},m=1,j=arguments.length,n=!1;
"boolean"==typeof x&&(n=x,x=arguments[1]||{

},m=2);
"object"!=typeof x&&!f.isFunction(x)&&(x={

});
for(j===m&&(x=this,--m);
m<j;
m++)if(null!=(b=arguments[m]))for(s in b)q=x[s],d=b[s],x!==d&&(n&&d&&(f.isPlainObject(d)||(g=f.isArray(d)))?(g?(g=!1,e=q&&f.isArray(q)?q:[]):e=q&&f.isPlainObject(q)?q:{

},x[s]=f.extend(n,e,d)):d!==c&&(x[s]=d));
return x
};
f.extend({
noConflict:function(v){
return b.$===
f&&(b.$=Ac),v&&b.jQuery===f&&(b.jQuery=zc),f
},isReady:!1,readyWait:1,holdReady:function(b){
b?f.readyWait++:f.ready(!0)
},ready:function(b){
if(!(!0===b?--f.readyWait:f.isReady)){
if(!z.body)return setTimeout(f.ready,1);
f.isReady=!0;
!0!==b&&0<--f.readyWait||(Aa.resolveWith(z,[f]),f.fn.trigger&&f(z).trigger("ready").off("ready"))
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
return null==b?String(b):Fb[Bc.call(b)]||"object"
},isPlainObject:function(b){
if(!b||"object"!==f.type(b)||b.nodeType||f.isWindow(b))return!1;
try{
if(b.constructor&&!Wa.call(b,"constructor")&&!Wa.call(b.constructor.prototype,"isPrototypeOf"))return!1
}catch(s){
return!1
}for(var q in b);
return q===c||Wa.call(b,q)
},isEmptyObject:function(b){
for(var c in b)return!1;
return!0
},error:function(b){
throw Error(b);

},parseHTML:function(b,c,q){
var d;
return!b||"string"!=typeof b?null:
("boolean"==typeof c&&(q=c,c=0),c=c||z,(d=Eb.exec(b))?[c.createElement(d[1])]:(d=f.buildFragment([b],c,q?null:[]),f.merge([],(d.cacheable?f.clone(d.fragment):d.fragment).childNodes)))
},parseJSON:function(v){
if(!v||"string"!=typeof v)return null;
v=f.trim(v);
if(b.JSON&&b.JSON.parse)return b.JSON.parse(v);
if(Fc.test(v.replace(Hc,"@").replace(Ic,"]").replace(Gc,"")))return(new Function("return "+v))();
f.error("Invalid JSON: "+v)
},parseXML:function(v){
var s,q;
if(!v||"string"!=typeof v)return null;
try{
b.DOMParser?
(q=new DOMParser,s=q.parseFromString(v,"text/xml")):(s=new ActiveXObject("Microsoft.XMLDOM"),s.async="false",s.loadXML(v))
}catch(d){
s=c
}return(!s||!s.documentElement||s.getElementsByTagName("parsererror").length)&&f.error("Invalid XML: "+v),s
},noop:function(){

},globalEval:function(v){
v&&Cc.test(v)&&(b.execScript||function(v){
b.eval.call(b,v)
})(v)
},camelCase:function(b){
return b.replace(Jc,"ms-").replace(Kc,Lc)
},nodeName:function(b,c){
return b.nodeName&&b.nodeName.toLowerCase()===c.toLowerCase()
},
each:function(b,s,q){
var d,g=0,e=b.length,x=e===c||f.isFunction(b);
if(q)if(x)for(d in b){
if(!1===s.apply(b[d],q))break
}else for(;
g<e&&!1!==s.apply(b[g++],q);
);
else if(x)for(d in b){
if(!1===s.call(b[d],d,b[d]))break
}else for(;
g<e&&!1!==s.call(b[g],g,b[g++]);
);
return b
},trim:Xa&&!Xa.call("\ufeff\u00a0")?function(b){
return null==b?"":Xa.call(b)
}:function(b){
return null==b?"":(b+"").replace(Dc,"")
},makeArray:function(b,c){
var q,d=c||[];
return null!=b&&(q=f.type(b),null==b.length||"string"===q||"function"===
q||"regexp"===q||f.isWindow(b)?Cb.call(d,b):f.merge(d,b)),d
},inArray:function(b,c,q){
var d;
if(c){
if(Db)return Db.call(c,b,q);
d=c.length;
for(q=q?0>q?Math.max(0,d+q):q:0;
q<d;
q++)if(q in c&&c[q]===b)return q
}return-1
},merge:function(b,s){
var q=s.length,d=b.length,f=0;
if("number"==typeof q)for(;
f<q;
f++)b[d++]=s[f];
else for(;
s[f]!==c;
)b[d++]=s[f++];
return b.length=d,b
},grep:function(b,c,q){
var d,f=[],g=0,e=b.length;
for(q=!!q;
g<e;
g++)d=!!c(b[g],g),q!==d&&f.push(b[g]);
return f
},map:function(b,s,q){
var d,
g,e=[],x=0,m=b.length;
if(b instanceof f||m!==c&&"number"==typeof m&&(0<m&&b[0]&&b[m-1]||0===m||f.isArray(b)))for(;
x<m;
x++)d=s(b[x],x,q),null!=d&&(e[e.length]=d);
else for(g in b)d=s(b[g],g,q),null!=d&&(e[e.length]=d);
return e.concat.apply([],e)
},guid:1,proxy:function(b,s){
var q,d,g;
return"string"==typeof s&&(q=b[s],s=b,b=q),f.isFunction(b)?(d=X.call(arguments,2),g=function(){
return b.apply(s,d.concat(X.call(arguments)))
},g.guid=b.guid=b.guid||f.guid++,g):c
},access:function(b,s,q,d,g,e,x){
var m,j=null==
q,n=0,l=b.length;
if(q&&"object"==typeof q){
for(n in q)f.access(b,s,n,q[n],1,e,d);
g=1
}else if(d!==c){
m=x===c&&f.isFunction(d);
j&&(m?(m=s,s=function(b,v,c){
return m.call(f(b),c)
}):(s.call(b,d),s=null));
if(s)for(;
n<l;
n++)s(b[n],q,m?d.call(b[n],n,s(b[n],q)):d,x);
g=1
}return g?b:j?s.call(b):l?s(b[0],q):e
},now:function(){
return(new Date).getTime()
}
});
f.ready.promise=function(v){
if(!Aa)if(Aa=f.Deferred(),"complete"===z.readyState)setTimeout(f.ready,1);
else if(z.addEventListener)z.addEventListener("DOMContentLoaded",
Ca,!1),b.addEventListener("load",f.ready,!1);
else{
z.attachEvent("onreadystatechange",Ca);
b.attachEvent("onload",f.ready);
var c=!1;
try{
c=null==b.frameElement&&z.documentElement
}catch(q){

}c&&c.doScroll&&function sc(){
if(!f.isReady){
try{
c.doScroll("left")
}catch(b){
return setTimeout(sc,50)
}f.ready()
}
}()
}return Aa.promise(v)
};
f.each("Boolean Number String Function Array Date RegExp Object".split(" "),function(b,c){
Fb["[object "+c+"]"]=c.toLowerCase()
});
Bb=f(z);
var Gb={

};
f.Callbacks=function(b){
var s;
if("string"==
typeof b){
if(!(s=Gb[b])){
s=b;
var q=Gb[s]={

};
s=(f.each(s.split(ea),function(b,c){
q[c]=!0
}),q)
}
}else s=f.extend({

},b);
b=s;
var d,g,e,x,m,j,n=[],l=!b.once&&[],t=function(c){
d=b.memory&&c;
g=!0;
j=x||0;
x=0;
m=n.length;
for(e=!0;
n&&j<m;
j++)if(!1===n[j].apply(c[0],c[1])&&b.stopOnFalse){
d=!1;
break
}e=!1;
n&&(l?l.length&&t(l.shift()):d?n=[]:u.disable())
},u={
add:function(){
if(n){
var c=n.length;
(function wc(c){
f.each(c,function(c,s){
var q=f.type(s);
"function"===q&&(!b.unique||!u.has(s))?n.push(s):s&&s.length&&"string"!==
q&&wc(s)
})
})(arguments);
e?m=n.length:d&&(x=c,t(d))
}return this
},remove:function(){
return n&&f.each(arguments,function(b,c){
for(var v;
-1<(v=f.inArray(c,n,v));
)n.splice(v,1),e&&(v<=m&&m--,v<=j&&j--)
}),this
},has:function(b){
return-1<f.inArray(b,n)
},empty:function(){
return n=[],this
},disable:function(){
return n=l=d=c,this
},disabled:function(){
return!n
},lock:function(){
return l=c,d||u.disable(),this
},locked:function(){
return!l
},fireWith:function(b,c){
return c=c||[],c=[b,c.slice?c.slice():c],n&&(!g||l)&&
(e?l.push(c):t(c)),this
},fire:function(){
return u.fireWith(this,arguments),this
},fired:function(){
return!!g
}
};
return u
};
f.extend({
Deferred:function(b){
var c=[["resolve","done",f.Callbacks("once memory"),"resolved"],["reject","fail",f.Callbacks("once memory"),"rejected"],["notify","progress",f.Callbacks("memory")]],q="pending",d={
state:function(){
return q
},always:function(){
return g.done(arguments).fail(arguments),this
},then:function(){
var b=arguments;
return f.Deferred(function(v){
f.each(c,function(c,
s){
var q=s[0],d=b[c];
g[s[1]](f.isFunction(d)?function(){
var b=d.apply(this,arguments);
b&&f.isFunction(b.promise)?b.promise().done(v.resolve).fail(v.reject).progress(v.notify):v[q+"With"](this===g?v:this,[b])
}:v[q])
});
b=null
}).promise()
},promise:function(b){
return null!=b?f.extend(b,d):d
}
},g={

};
return d.pipe=d.then,f.each(c,function(b,v){
var f=v[2],e=v[3];
d[v[1]]=f.add;
e&&f.add(function(){
q=e
},c[b^1][2].disable,c[2][2].lock);
g[v[0]]=f.fire;
g[v[0]+"With"]=f.fireWith
}),d.promise(g),b&&b.call(g,g),g
},
when:function(b){
var c=0,q=X.call(arguments),d=q.length,g=1!==d||b&&f.isFunction(b.promise)?d:0,e=1===g?b:f.Deferred(),x=function(b,c,v){
return function(s){
c[b]=this;
v[b]=1<arguments.length?X.call(arguments):s;
v===m?e.notifyWith(c,v):--g||e.resolveWith(c,v)
}
},m,j,n;
if(1<d){
m=Array(d);
j=Array(d);
for(n=Array(d);
c<d;
c++)q[c]&&f.isFunction(q[c].promise)?q[c].promise().done(x(c,n,q)).fail(e.reject).progress(x(c,j,m)):--g
}return g||e.resolveWith(n,q),e.promise()
}
});
var Mc=f,Ya,L,Da,fa,Ea,Fa,Q,ga,Ga,Za,
ra,Hb,I=z.createElement("div");
I.setAttribute("className","t");
I.innerHTML="  <link/><table></table><a href='/a'>a</a><input type='checkbox'/>";
Da=I.getElementsByTagName("*");
fa=I.getElementsByTagName("a")[0];
fa.style.cssText="top:1px;
float:left;
opacity:.5";
if(!Da||!Da.length)Ya={

};
else{
Ea=z.createElement("select");
Fa=Ea.appendChild(z.createElement("option"));
Q=I.getElementsByTagName("input")[0];
L={
leadingWhitespace:3===I.firstChild.nodeType,tbody:!I.getElementsByTagName("tbody").length,htmlSerialize:!!I.getElementsByTagName("link").length,
style:/top/.test(fa.getAttribute("style")),hrefNormalized:"/a"===fa.getAttribute("href"),opacity:/^0.5/.test(fa.style.opacity),cssFloat:!!fa.style.cssFloat,checkOn:"on"===Q.value,optSelected:Fa.selected,getSetAttribute:"t"!==I.className,enctype:!!z.createElement("form").enctype,html5Clone:"<:nav></:nav>"!==z.createElement("nav").cloneNode(!0).outerHTML,boxModel:"CSS1Compat"===z.compatMode,submitBubbles:!0,changeBubbles:!0,focusinBubbles:!1,deleteExpando:!0,noCloneEvent:!0,inlineBlockNeedsLayout:!1,
shrinkWrapBlocks:!1,reliableMarginRight:!0,boxSizingReliable:!0,pixelPosition:!1
};
Q.checked=!0;
L.noCloneChecked=Q.cloneNode(!0).checked;
Ea.disabled=!0;
L.optDisabled=!Fa.disabled;
try{
delete I.test
}catch(Od){
L.deleteExpando=!1
}!I.addEventListener&&I.attachEvent&&I.fireEvent&&(I.attachEvent("onclick",Hb=function(){
L.noCloneEvent=!1
}),I.cloneNode(!0).fireEvent("onclick"),I.detachEvent("onclick",Hb));
Q=z.createElement("input");
Q.value="t";
Q.setAttribute("type","radio");
L.radioValue="t"===Q.value;
Q.setAttribute("checked",
"checked");
Q.setAttribute("name","t");
I.appendChild(Q);
ga=z.createDocumentFragment();
ga.appendChild(I.lastChild);
L.checkClone=ga.cloneNode(!0).cloneNode(!0).lastChild.checked;
L.appendChecked=Q.checked;
ga.removeChild(Q);
ga.appendChild(I);
if(I.attachEvent)for(Za in{
submit:!0,change:!0,focusin:!0
})Ga="on"+Za,(ra=Ga in I)||(I.setAttribute(Ga,"return;
"),ra="function"==typeof I[Ga]),L[Za+"Bubbles"]=ra;
Ya=(f(function(){
var c,s,q,d,f=z.getElementsByTagName("body")[0];
f&&(c=z.createElement("div"),c.style.cssText=
"visibility:hidden;
border:0;
width:0;
height:0;
position:static;
top:0;
margin-top:1px",f.insertBefore(c,f.firstChild),s=z.createElement("div"),c.appendChild(s),s.innerHTML="<table><tr><td></td><td>t</td></tr></table>",q=s.getElementsByTagName("td"),q[0].style.cssText="padding:0;
margin:0;
border:0;
display:none",ra=0===q[0].offsetHeight,q[0].style.display="",q[1].style.display="none",L.reliableHiddenOffsets=ra&&0===q[0].offsetHeight,s.innerHTML="",s.style.cssText="box-sizing:border-box;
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
L.boxSizing=4===s.offsetWidth,L.doesNotIncludeMarginInBodyOffset=1!==f.offsetTop,b.getComputedStyle&&(L.pixelPosition="1%"!==(b.getComputedStyle(s,null)||{

}).top,L.boxSizingReliable="4px"===(b.getComputedStyle(s,null)||{
width:"4px"
}).width,d=z.createElement("div"),d.style.cssText=s.style.cssText="padding:0;
margin:0;
border:0;
display:block;
overflow:hidden;
",d.style.marginRight=d.style.width="0",s.style.width="1px",s.appendChild(d),L.reliableMarginRight=!parseFloat((b.getComputedStyle(d,null)||{

}).marginRight)),
"undefined"!=typeof s.style.zoom&&(s.innerHTML="",s.style.cssText="padding:0;
margin:0;
border:0;
display:block;
overflow:hidden;
width:1px;
padding:1px;
display:inline;
zoom:1",L.inlineBlockNeedsLayout=3===s.offsetWidth,s.style.display="block",s.style.overflow="visible",s.innerHTML="<div></div>",s.firstChild.style.width="5px",L.shrinkWrapBlocks=3!==s.offsetWidth,c.style.zoom=1),f.removeChild(c))
}),ga.removeChild(I),Da=fa=Ea=Fa=Q=ga=I=null,L)
}Mc.support=Ya;
var rc=/(?:\{
[\s\S]*\
}|\[[\s\S]*\])$/,qc=/([A-Z])/g;

f.extend({
cache:{

},deletedIds:[],uuid:0,expando:"jQuery"+(f.fn.jquery+Math.random()).replace(/\D/g,""),noData:{
embed:!0,object:"clsid:D27CDB6E-AE6D-11cf-96B8-444553540000",applet:!0
},hasData:function(b){
return b=b.nodeType?f.cache[b[f.expando]]:b[f.expando],!!b&&!e(b)
},data:function(b,s,q,d){
if(f.acceptData(b)){
var g,e,x=f.expando,m="string"==typeof s,j=b.nodeType,n=j?f.cache:b,l=j?b[x]:b[x]&&x;
if(l&&n[l]&&(d||n[l].data)||!(m&&q===c)){
l||(j?b[x]=l=f.deletedIds.pop()||f.guid++:l=x);
n[l]||(n[l]={

},
j||(n[l].toJSON=f.noop));
if("object"==typeof s||"function"==typeof s)d?n[l]=f.extend(n[l],s):n[l].data=f.extend(n[l].data,s);
return g=n[l],d||(g.data||(g.data={

}),g=g.data),q!==c&&(g[f.camelCase(s)]=q),m?(e=g[s],null==e&&(e=g[f.camelCase(s)])):e=g,e
}
}
},removeData:function(b,c,q){
if(f.acceptData(b)){
var d,g,m,x=b.nodeType,j=x?f.cache:b,n=x?b[f.expando]:f.expando;
if(j[n]){
if(c&&(d=q?j[n]:j[n].data)){
f.isArray(c)||(c in d?c=[c]:(c=f.camelCase(c),c in d?c=[c]:c=c.split(" ")));
g=0;
for(m=c.length;
g<m;
g++)delete d[c[g]];

if(!(q?e:f.isEmptyObject)(d))return
}if(q||!(delete j[n].data,!e(j[n])))x?f.cleanData([b],!0):f.support.deleteExpando||j!=j.window?delete j[n]:j[n]=null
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
data:function(b,s){
var q,g,e,m,x,j=this[0],n=0,l=null;
if(b===c){
if(this.length&&(l=f.data(j),1===j.nodeType&&!f._data(j,"parsedAttrs"))){
e=j.attributes;
for(x=e.length;
n<
x;
n++)m=e[n].name,m.indexOf("data-")||(m=f.camelCase(m.substring(5)),d(j,m,l[m]));
f._data(j,"parsedAttrs",!0)
}return l
}return"object"==typeof b?this.each(function(){
f.data(this,b)
}):(q=b.split(".",2),q[1]=q[1]?"."+q[1]:"",g=q[1]+"!",f.access(this,function(s){
if(s===c)return l=this.triggerHandler("getData"+g,[q[0]]),l===c&&j&&(l=f.data(j,b),l=d(j,b,l)),l===c&&q[1]?this.data(q[0]):l;
q[1]=s;
this.each(function(){
var c=f(this);
c.triggerHandler("setData"+g,q);
f.data(this,b,s);
c.triggerHandler("changeData"+
g,q)
})
},null,s,1<arguments.length,null,!1))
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
var d=f.queue(b,c),g=d.length,e=d.shift(),m=f._queueHooks(b,c),x=function(){
f.dequeue(b,c)
};
"inprogress"===e&&(e=d.shift(),g--);
e&&("fx"===c&&d.unshift("inprogress"),delete m.stop,e.call(b,x,m));

!g&&m&&m.empty.fire()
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
queue:function(b,s){
var d=2;
return"string"!=typeof b&&(s=b,b="fx",d--),arguments.length<d?f.queue(this[0],b):s===c?this:this.each(function(){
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
var d,g=1,e=f.Deferred(),m=this,x=this.length,j=function(){
--g||e.resolveWith(m,[m])
};
"string"!=typeof b&&(s=b,b=c);
for(b=b||"fx";
x--;
)(d=f._data(m[x],b+"queueHooks"))&&d.empty&&(g++,d.empty.add(j));
return j(),e.promise(s)
}
});
var Z,Ib,Jb,Kb=/[\t\r\n]/g,Nc=/\r/g,Oc=/^(?:button|input)$/i,
Pc=/^(?:button|input|object|select|textarea)$/i,Qc=/^a(?:rea|)$/i,Lb=/^(?:autofocus|autoplay|async|checked|controls|defer|disabled|hidden|loop|multiple|open|readonly|required|scoped|selected)$/i,Mb=f.support.getSetAttribute;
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
var c,d,g,e,m,x,j;
if(f.isFunction(b))return this.each(function(c){
f(this).addClass(b.call(this,c,this.className))
});
if(b&&"string"==typeof b){
c=b.split(ea);
d=0;
for(g=this.length;
d<g;
d++)if(e=this[d],1===e.nodeType)if(!e.className&&1===c.length)e.className=b;
else{
m=" "+e.className+" ";
x=0;
for(j=c.length;
x<j;
x++)0>m.indexOf(" "+c[x]+" ")&&(m+=c[x]+" ");
e.className=f.trim(m)
}
}return this
},removeClass:function(b){
var s,
d,g,e,m,x,j;
if(f.isFunction(b))return this.each(function(c){
f(this).removeClass(b.call(this,c,this.className))
});
if(b&&"string"==typeof b||b===c){
s=(b||"").split(ea);
x=0;
for(j=this.length;
x<j;
x++)if(g=this[x],1===g.nodeType&&g.className){
d=(" "+g.className+" ").replace(Kb," ");
e=0;
for(m=s.length;
e<m;
e++)for(;
0<=d.indexOf(" "+s[e]+" ");
)d=d.replace(" "+s[e]+" "," ");
g.className=b?f.trim(d):""
}
}return this
},toggleClass:function(b,c){
var d=typeof b,g="boolean"==typeof c;
return f.isFunction(b)?this.each(function(d){
f(this).toggleClass(b.call(this,
d,this.className,c),c)
}):this.each(function(){
if("string"===d)for(var e,m=0,x=f(this),j=c,n=b.split(ea);
e=n[m++];
)j=g?j:!x.hasClass(e),x[j?"addClass":"removeClass"](e);
else if("undefined"===d||"boolean"===d)this.className&&f._data(this,"__className__",this.className),this.className=this.className||!1===b?"":f._data(this,"__className__")||""
})
},hasClass:function(b){
b=" "+b+" ";
for(var c=0,d=this.length;
c<d;
c++)if(1===this[c].nodeType&&0<=(" "+this[c].className+" ").replace(Kb," ").indexOf(b))return!0;

return!1
},val:function(b){
var s,d,g,e=this[0];
if(arguments.length)return g=f.isFunction(b),this.each(function(d){
var q,e=f(this);
if(1===this.nodeType&&(g?q=b.call(this,d,e.val()):q=b,null==q?q="":"number"==typeof q?q+="":f.isArray(q)&&(q=f.map(q,function(b){
return null==b?"":b+""
})),s=f.valHooks[this.type]||f.valHooks[this.nodeName.toLowerCase()],!s||!("set"in s)||s.set(this,q,"value")===c))this.value=q
});
if(e)return s=f.valHooks[e.type]||f.valHooks[e.nodeName.toLowerCase()],s&&"get"in s&&(d=s.get(e,
"value"))!==c?d:(d=e.value,"string"==typeof d?d.replace(Nc,""):null==d?"":d)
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
var c,d,g=b.selectedIndex,e=[],m=b.options,j="select-one"===b.type;
if(0>g)return null;
b=j?g:0;
for(d=j?g+1:m.length;
b<d;
b++)if(c=m[b],c.selected&&(f.support.optDisabled?!c.disabled:null===c.getAttribute("disabled"))&&(!c.parentNode.disabled||!f.nodeName(c.parentNode,"optgroup"))){
c=f(c).val();

if(j)return c;
e.push(c)
}return j&&!e.length&&m.length?f(m[g]).val():e
},set:function(b,c){
var d=f.makeArray(c);
return f(b).find("option").each(function(){
this.selected=0<=f.inArray(f(this).val(),d)
}),d.length||(b.selectedIndex=-1),d
}
}
},attrFn:{

},attr:function(b,d,q,g){
var e,m,j=b.nodeType;
if(b&&!(3===j||8===j||2===j)){
if(g&&f.isFunction(f.fn[d]))return f(b)[d](q);
if("undefined"==typeof b.getAttribute)return f.prop(b,d,q);
(g=1!==j||!f.isXMLDoc(b))&&(d=d.toLowerCase(),m=f.attrHooks[d]||(Lb.test(d)?Ib:
Z));
if(q!==c){
if(null===q){
f.removeAttr(b,d);
return
}return m&&"set"in m&&g&&(e=m.set(b,q,d))!==c?e:(b.setAttribute(d,q+""),q)
}return m&&"get"in m&&g&&null!==(e=m.get(b,d))?e:(e=b.getAttribute(d),null===e?c:e)
}
},removeAttr:function(b,c){
var d,g,e,m,j=0;
if(c&&1===b.nodeType)for(g=c.split(ea);
j<g.length;
j++)(e=g[j])&&(d=f.propFix[e]||e,m=Lb.test(e),m||f.attr(b,e,""),b.removeAttribute(Mb?e:d),m&&d in b&&(b[d]=!1))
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
return Z&&f.nodeName(b,"button")?Z.get(b,c):c in b?b.value:null
},set:function(b,c,d){
if(Z&&f.nodeName(b,"button"))return Z.set(b,c,d);
b.value=c
}
}
},propFix:{
tabindex:"tabIndex",readonly:"readOnly","for":"htmlFor","class":"className",maxlength:"maxLength",cellspacing:"cellSpacing",cellpadding:"cellPadding",rowspan:"rowSpan",colspan:"colSpan",usemap:"useMap",
frameborder:"frameBorder",contenteditable:"contentEditable"
},prop:function(b,d,q){
var g,e,m,j=b.nodeType;
if(b&&!(3===j||8===j||2===j))return m=1!==j||!f.isXMLDoc(b),m&&(d=f.propFix[d]||d,e=f.propHooks[d]),q!==c?e&&"set"in e&&(g=e.set(b,q,d))!==c?g:b[d]=q:e&&"get"in e&&null!==(g=e.get(b,d))?g:b[d]
},propHooks:{
tabIndex:{
get:function(b){
var d=b.getAttributeNode("tabindex");
return d&&d.specified?parseInt(d.value,10):Pc.test(b.nodeName)||Qc.test(b.nodeName)&&b.href?0:c
}
}
}
});
Ib={
get:function(b,d){
var q,
g=f.prop(b,d);
return!0===g||"boolean"!=typeof g&&(q=b.getAttributeNode(d))&&!1!==q.nodeValue?d.toLowerCase():c
},set:function(b,c,d){
var g;
return!1===c?f.removeAttr(b,d):(g=f.propFix[d]||d,g in b&&(b[g]=!0),b.setAttribute(d,d.toLowerCase())),d
}
};
Mb||(Jb={
name:!0,id:!0,coords:!0
},Z=f.valHooks.button={
get:function(b,d){
var q;
return q=b.getAttributeNode(d),q&&(Jb[d]?""!==q.value:q.specified)?q.value:c
},set:function(b,c,d){
var g=b.getAttributeNode(d);
return g||(g=z.createAttribute(d),b.setAttributeNode(g)),
g.value=c+""
}
},f.each(["width","height"],function(b,c){
f.attrHooks[c]=f.extend(f.attrHooks[c],{
set:function(b,v){
if(""===v)return b.setAttribute(c,"auto"),v
}
})
}),f.attrHooks.contenteditable={
get:Z.get,set:function(b,c,d){
""===c&&(c="false");
Z.set(b,c,d)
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
var $a=/^(?:textarea|input|select)$/i,Nb=/^([^\.]*|)(?:\.(.+)|)$/,Rc=/(?:^|\s)hover(\.\S+|)\b/,Sc=/^key/,Tc=/^(?:mouse|contextmenu)|click/,Ob=/^(?:focusinfocus|focusoutblur)$/,Pb=function(b){
return f.event.special.hover?b:b.replace(Rc,"mouseenter$1 mouseleave$1")
};
f.event={
add:function(b,d,g,e,m){
var j,x,n,l,t,u,r,y,p;
if(!(3===b.nodeType||8===b.nodeType||!d||!g||!(j=f._data(b)))){
g.handler&&(r=g,g=r.handler,m=r.selector);

g.guid||(g.guid=f.guid++);
(n=j.events)||(j.events=n={

});
(x=j.handle)||(j.handle=x=function(b){
return"undefined"!=typeof f&&(!b||f.event.triggered!==b.type)?f.event.dispatch.apply(x.elem,arguments):c
},x.elem=b);
d=f.trim(Pb(d)).split(" ");
for(j=0;
j<d.length;
j++){
l=Nb.exec(d[j])||[];
t=l[1];
u=(l[2]||"").split(".").sort();
p=f.event.special[t]||{

};
t=(m?p.delegateType:p.bindType)||t;
p=f.event.special[t]||{

};
l=f.extend({
type:t,origType:l[1],data:e,handler:g,guid:g.guid,selector:m,needsContext:m&&f.expr.match.needsContext.test(m),
namespace:u.join(".")
},r);
y=n[t];
if(!y&&(y=n[t]=[],y.delegateCount=0,!p.setup||!1===p.setup.call(b,e,u,x)))b.addEventListener?b.addEventListener(t,x,!1):b.attachEvent&&b.attachEvent("on"+t,x);
p.add&&(p.add.call(b,l),l.handler.guid||(l.handler.guid=g.guid));
m?y.splice(y.delegateCount++,0,l):y.push(l);
f.event.global[t]=!0
}b=null
}
},global:{

},remove:function(b,c,d,g,e){
var m,j,n,l,t,u,r,y,p,A,z=f.hasData(b)&&f._data(b);
if(z&&(r=z.events)){
c=f.trim(Pb(c||"")).split(" ");
for(m=0;
m<c.length;
m++)if(j=Nb.exec(c[m])||
[],n=l=j[1],j=j[2],n){
y=f.event.special[n]||{

};
n=(g?y.delegateType:y.bindType)||n;
p=r[n]||[];
t=p.length;
j=j?RegExp("(^|\\.)"+j.split(".").sort().join("\\.(?:.*\\.|)")+"(\\.|$)"):null;
for(u=0;
u<p.length;
u++)A=p[u],(e||l===A.origType)&&(!d||d.guid===A.guid)&&(!j||j.test(A.namespace))&&(!g||g===A.selector||"**"===g&&A.selector)&&(p.splice(u--,1),A.selector&&p.delegateCount--,y.remove&&y.remove.call(b,A));
0===p.length&&t!==p.length&&((!y.teardown||!1===y.teardown.call(b,j,z.handle))&&f.removeEvent(b,
n,z.handle),delete r[n])
}else for(n in r)f.event.remove(b,n+c[m],d,g,!0);
f.isEmptyObject(r)&&(delete z.handle,f.removeData(b,"events",!0))
}
},customEvent:{
getData:!0,setData:!0,changeData:!0
},trigger:function(v,d,g,e){
if(!g||3!==g.nodeType&&8!==g.nodeType){
var m,j,x,n,l,t,u,r=v.type||v;
n=[];
if(!Ob.test(r+f.event.triggered)&&(0<=r.indexOf("!")&&(r=r.slice(0,-1),m=!0),0<=r.indexOf(".")&&(n=r.split("."),r=n.shift(),n.sort()),g&&!f.event.customEvent[r]||f.event.global[r]))if(v="object"==typeof v?v[f.expando]?
v:new f.Event(r,v):new f.Event(r),v.type=r,v.isTrigger=!0,v.exclusive=m,v.namespace=n.join("."),v.namespace_re=v.namespace?RegExp("(^|\\.)"+n.join("\\.(?:.*\\.|)")+"(\\.|$)"):null,n=0>r.indexOf(":")?"on"+r:"",g){
if(v.result=c,v.target||(v.target=g),d=null!=d?f.makeArray(d):[],d.unshift(v),l=f.event.special[r]||{

},!(l.trigger&&!1===l.trigger.apply(g,d))){
u=[[g,l.bindType||r]];
if(!e&&!l.noBubble&&!f.isWindow(g)){
j=l.delegateType||r;
m=Ob.test(j+r)?g:g.parentNode;
for(x=g;
m;
m=m.parentNode)u.push([m,j]),
x=m;
x===(g.ownerDocument||z)&&u.push([x.defaultView||x.parentWindow||b,j])
}for(j=0;
j<u.length&&!v.isPropagationStopped();
j++)m=u[j][0],v.type=u[j][1],(t=(f._data(m,"events")||{

})[v.type]&&f._data(m,"handle"))&&t.apply(m,d),(t=n&&m[n])&&f.acceptData(m)&&t.apply&&!1===t.apply(m,d)&&v.preventDefault();
return v.type=r,!e&&!v.isDefaultPrevented()&&(!l._default||!1===l._default.apply(g.ownerDocument,d))&&("click"!==r||!f.nodeName(g,"a"))&&f.acceptData(g)&&n&&g[r]&&("focus"!==r&&"blur"!==r||0!==v.target.offsetWidth)&&
!f.isWindow(g)&&(x=g[n],x&&(g[n]=null),f.event.triggered=r,g[r](),f.event.triggered=c,x&&(g[n]=x)),v.result
}
}else for(j in g=f.cache,g)g[j].events&&g[j].events[r]&&f.event.trigger(v,d,g[j].handle.elem,!0)
}
},dispatch:function(v){
v=f.event.fix(v||b.event);
var d,g,e,m,j,n,l=(f._data(this,"events")||{

})[v.type]||[],t=l.delegateCount,u=X.call(arguments),r=!v.exclusive&&!v.namespace,y=f.event.special[v.type]||{

},p=[];
u[0]=v;
v.delegateTarget=this;
if(!(y.preDispatch&&!1===y.preDispatch.call(this,v))){
if(t&&
(!v.button||"click"!==v.type))for(g=v.target;
g!=this;
g=g.parentNode||this)if(!0!==g.disabled||"click"!==v.type){
m={

};
j=[];
for(d=0;
d<t;
d++)e=l[d],n=e.selector,m[n]===c&&(m[n]=e.needsContext?0<=f(n,this).index(g):f.find(n,this,null,[g]).length),m[n]&&j.push(e);
j.length&&p.push({
elem:g,matches:j
})
}l.length>t&&p.push({
elem:this,matches:l.slice(t)
});
for(d=0;
d<p.length&&!v.isPropagationStopped();
d++){
m=p[d];
v.currentTarget=m.elem;
for(g=0;
g<m.matches.length&&!v.isImmediatePropagationStopped();
g++)if(e=m.matches[g],
r||!v.namespace&&!e.namespace||v.namespace_re&&v.namespace_re.test(e.namespace))v.data=e.data,v.handleObj=e,e=((f.event.special[e.origType]||{

}).handle||e.handler).apply(m.elem,u),e!==c&&(v.result=e,!1===e&&(v.preventDefault(),v.stopPropagation()))
}return y.postDispatch&&y.postDispatch.call(this,v),v.result
}
},props:"attrChange attrName relatedNode srcElement altKey bubbles cancelable ctrlKey currentTarget eventPhase metaKey relatedTarget shiftKey target timeStamp view which".split(" "),fixHooks:{

},
keyHooks:{
props:["char","charCode","key","keyCode"],filter:function(b,c){
return null==b.which&&(b.which=null!=c.charCode?c.charCode:c.keyCode),b
}
},mouseHooks:{
props:"button buttons clientX clientY fromElement offsetX offsetY pageX pageY screenX screenY toElement".split(" "),filter:function(b,d){
var g,f,e,m=d.button,j=d.fromElement;
return null==b.pageX&&null!=d.clientX&&(g=b.target.ownerDocument||z,f=g.documentElement,e=g.body,b.pageX=d.clientX+(f&&f.scrollLeft||e&&e.scrollLeft||0)-(f&&f.clientLeft||
e&&e.clientLeft||0),b.pageY=d.clientY+(f&&f.scrollTop||e&&e.scrollTop||0)-(f&&f.clientTop||e&&e.clientTop||0)),!b.relatedTarget&&j&&(b.relatedTarget=j===b.target?d.toElement:j),!b.which&&m!==c&&(b.which=m&1?1:m&2?3:m&4?2:0),b
}
},fix:function(b){
if(b[f.expando])return b;
var c,d,g=b,e=f.event.fixHooks[b.type]||{

},m=e.props?this.props.concat(e.props):this.props;
b=f.Event(g);
for(c=m.length;
c;
)d=m[--c],b[d]=g[d];
return b.target||(b.target=g.srcElement||z),3===b.target.nodeType&&(b.target=b.target.parentNode),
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
f.removeEvent=z.removeEventListener?function(b,c,d){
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
var d,v=b.relatedTarget,g=b.handleObj;
if(!v||v!==this&&!f.contains(this,v))b.type=g.origType,d=g.handler.apply(this,arguments),b.type=c;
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
if($a.test(this.nodeName)){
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
$a.test(b.nodeName)&&!f._data(b,"_change_attached")&&(f.event.add(b,"change._change",function(b){
this.parentNode&&!b.isSimulated&&!b.isTrigger&&
f.event.simulate("change",this.parentNode,b,!0)
}),f._data(b,"_change_attached",!0))
})
},handle:function(b){
var c=b.target;
if(this!==c||b.isSimulated||b.isTrigger||"radio"!==c.type&&"checkbox"!==c.type)return b.handleObj.handler.apply(this,arguments)
},teardown:function(){
return f.event.remove(this,"._change"),!$a.test(this.nodeName)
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
on:function(b,d,g,e,m){
var n,x;
if("object"==typeof b){
"string"!=typeof d&&(g=g||d,d=c);
for(x in b)this.on(x,d,g,b[x],m);
return this
}null==g&&null==e?(e=d,g=d=c):null==e&&("string"==typeof d?(e=g,g=c):(e=g,g=d,d=c));
if(!1===e)e=j;
else if(!e)return this;
return 1===m&&(n=e,e=function(b){
return f().off(b),n.apply(this,arguments)
},e.guid=n.guid||(n.guid=f.guid++)),this.each(function(){
f.event.add(this,
b,e,g,d)
})
},one:function(b,c,d,g){
return this.on(b,c,d,g,1)
},off:function(b,d,g){
var e,m;
if(b&&b.preventDefault&&b.handleObj)return e=b.handleObj,f(b.delegateTarget).off(e.namespace?e.origType+"."+e.namespace:e.origType,e.selector,e.handler),this;
if("object"==typeof b){
for(m in b)this.off(m,d,b[m]);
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
var q=(f._data(this,"lastToggle"+b.guid)||0)%g;
return f._data(this,"lastToggle"+b.guid,q+1),d.preventDefault(),c[q].apply(this,arguments)||!1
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
var f,e,m,j,n=c.nodeType;
if(!b||"string"!=typeof b)return d;
if(1!==n&&9!==n)return[];
m=Ha(c);
if(!m&&!g&&(f=Vc.exec(b)))if(j=f[1])if(9===n){
e=c.getElementById(j);
if(!e||!e.parentNode)return d;
if(e.id===j)return d.push(e),d
}else{
if(c.ownerDocument&&
(e=c.ownerDocument.getElementById(j))&&Qb(c,e)&&e.id===j)return d.push(e),d
}else{
if(f[2])return ma.apply(d,na.call(c.getElementsByTagName(b),0)),d;
if((j=f[3])&&Rb&&c.getElementsByClassName)return ma.apply(d,na.call(c.getElementsByClassName(j),0)),d
}return ab(b.replace(Ia,"$1"),c,d,g,m)
},sa=function(b){
return function(c){
return"input"===c.nodeName.toLowerCase()&&c.type===b
}
},Sb=function(b){
return function(c){
var d=c.nodeName.toLowerCase();
return("input"===d||"button"===d)&&c.type===b
}
},ha=function(b){
return V(function(c){
return c=
+c,V(function(d,g){
for(var f,e=b([],d.length,c),m=e.length;
m--;
)d[f=e[m]]&&(d[f]=!(g[f]=d[f]))
})
})
},Ja=function(b,c,d){
if(b===c)return d;
for(b=b.nextSibling;
b;
){
if(b===c)return-1;
b=b.nextSibling
}return 1
},La=function(b,c){
var d,g,f,e,m,j,n;
if(m=Tb[J][b])return c?0:m.slice(0);
m=b;
j=[];
for(n=K.preFilter;
m;
){
if(!d||(g=Wc.exec(m)))g&&(m=m.slice(g[0].length)),j.push(f=[]);
d=!1;
if(g=Xc.exec(m))f.push(d=new Ub(g.shift())),m=m.slice(d.length),d.type=g[0].replace(Ia," ");
for(e in K.filter)(g=Ka[e].exec(m))&&
(!n[e]||(g=n[e](g,U,!0)))&&(f.push(d=new Ub(g.shift())),m=m.slice(d.length),d.type=e,d.matches=g);
if(!d)break
}return c?m.length:m?H.error(b):Tb(b,j).slice(0)
},cb=function(b,c,d){
var g=c.dir,f=d&&"parentNode"===c.dir,e=Yc++;
return c.first?function(c,d,s){
for(;
c=c[g];
)if(f||1===c.nodeType)return b(c,d,s)
}:function(c,d,s){
if(s)for(;
c=c[g];
){
if((f||1===c.nodeType)&&b(c,d,s))return c
}else for(var q,m=ta+" "+e+" ",j=m+bb;
c=c[g];
)if(f||1===c.nodeType){
if((q=c[J])===j)return c.sizset;
if("string"==typeof q&&
0===q.indexOf(m)){
if(c.sizset)return c
}else{
c[J]=j;
if(b(c,d,s))return c.sizset=!0,c;
c.sizset=!1
}
}
}
},db=function(b){
return 1<b.length?function(c,d,g){
for(var f=b.length;
f--;
)if(!b[f](c,d,g))return!1;
return!0
}:b[0]
},Ma=function(b,c,d,g,f){
for(var e,m=[],j=0,n=b.length,l=null!=c;
j<n;
j++)if(e=b[j])if(!d||d(e,g,f))m.push(e),l&&c.push(j);
return m
},eb=function(b,c,d,g,f,e){
return g&&!g[J]&&(g=eb(g)),f&&!f[J]&&(f=eb(f,e)),V(function(e,m,j,n){
if(!e||!f){
var l,t,u=[],r=[],N=m.length;
if(!(t=e)){
t=c||"*";
var y=
j.nodeType?[j]:j,p=[];
l=0;
for(var A=y.length;
l<A;
l++)H(t,y[l],p,e);
t=p
}y=b&&(e||!c)?Ma(t,u,b,j,n):t;
p=d?f||(e?b:N||g)?[]:m:y;
d&&d(y,p,j,n);
if(g){
t=Ma(p,r);
g(t,[],j,n);
for(j=t.length;
j--;
)if(l=t[j])p[r[j]]=!(y[r[j]]=l)
}if(e)for(j=b&&p.length;
j--;
){
if(l=p[j])e[u[j]]=!(m[u[j]]=l)
}else p=Ma(p===m?p.splice(N,p.length):p),f?f(null,m,p,n):ma.apply(m,p)
}
})
},fb=function(b){
var c,d,g,f=b.length,e=K.relative[b[0].type];
d=e||K.relative[" "];
for(var m=e?1:0,j=cb(function(b){
return b===c
},d,!0),n=cb(function(b){
return-1<
Vb.call(c,b)
},d,!0),l=[function(b,d,g){
return!e&&(g||d!==Na)||((c=d).nodeType?j(b,d,g):n(b,d,g))
}];
m<f;
m++)if(d=K.relative[b[m].type])l=[cb(db(l),d)];
else{
d=K.filter[b[m].type].apply(null,b[m].matches);
if(d[J]){
for(g=++m;
g<f&&!K.relative[b[g].type];
g++);
return eb(1<m&&db(l),1<m&&b.slice(0,m-1).join("").replace(Ia,"$1"),d,m<g&&fb(b.slice(m,g)),g<f&&fb(b=b.slice(g)),g<f&&b.join(""))
}l.push(d)
}return db(l)
},ab=function(b,c,d,g,f){
var e,m,j,n,l=La(b);
if(!g&&1===l.length){
m=l[0]=l[0].slice(0);
if(2<m.length&&
"ID"===(j=m[0]).type&&9===c.nodeType&&!f&&K.relative[m[1].type]){
c=K.find.ID(j.matches[0].replace(ia,""),c,f)[0];
if(!c)return d;
b=b.slice(m.shift().length)
}for(e=Ka.POS.test(b)?-1:m.length-1;
0<=e;
e--){
j=m[e];
if(K.relative[n=j.type])break;
if(n=K.find[n])if(g=n(j.matches[0].replace(ia,""),gb.test(m[0].type)&&c.parentNode||c,f)){
m.splice(e,1);
b=g.length&&m.join("");
if(!b)return ma.apply(d,na.call(g,0)),d;
break
}
}
}return hb(b,l)(g,c,f,d,gb.test(b)),d
},Wb=function(){

},bb,ib,K,Oa,Ha,Qb,hb,jb,ua,Na,Xb=!0,
J=("sizcache"+Math.random()).replace(".",""),Ub=String,U=Uc.document,T=U.documentElement,ta=0,Yc=0,Zc=[].pop,ma=[].push,na=[].slice,Vb=[].indexOf||function(b){
for(var c=0,d=this.length;
c<d;
c++)if(this[c]===b)return c;
return-1
},V=function(b,c){
return b[J]=null==c||c,b
},kb=function(){
var b={

},c=[];
return V(function(d,g){
return c.push(d)>K.cacheLength&&delete b[c.shift()],b[d]=g
},b)
},Yb=kb(),Tb=kb(),Zb=kb(),$b="\\[[\\x20\\t\\r\\n\\f]*((?:\\\\.|[-\\w]|[^\\x00-\\xa0])+)[\\x20\\t\\r\\n\\f]*(?:([*^$|!~]?=)[\\x20\\t\\r\\n\\f]*(?:(['\"])((?:\\\\.|[^\\\\])*?)\\3|("+
"(?:\\\\.|[-\\w]|[^\\x00-\\xa0])+".replace("w","w#")+")|)|)[\\x20\\t\\r\\n\\f]*\\]",lb=":((?:\\\\.|[-\\w]|[^\\x00-\\xa0])+)(?:\\((?:(['\"])((?:\\\\.|[^\\\\])*?)\\2|([^()[\\]]*|(?:(?:"+$b+")|[^:]|\\\\.)*|.*))\\)|)",Ia=/^[\x20\t\r\n\f]+|((?:^|[^\\])(?:\\.)*)[\x20\t\r\n\f]+$/g,Wc=/^[\x20\t\r\n\f]*,[\x20\t\r\n\f]*/,Xc=/^[\x20\t\r\n\f]*([\x20\t\r\n\f>+~])[\x20\t\r\n\f]*/,$c=RegExp(lb),Vc=/^(?:#([\w\-]+)|(\w+)|\.([\w\-]+))$/,gb=/[\x20\t\r\n\f]*[+~]/,ad=/h\d/i,bd=/input|select|textarea|button/i,ia=/\\(?!\\)/g,
Ka={
ID:/^#((?:\\.|[-\w]|[^\x00-\xa0])+)/,CLASS:/^\.((?:\\.|[-\w]|[^\x00-\xa0])+)/,NAME:/^\[name=['"]?((?:\\.|[-\w]|[^\x00-\xa0])+)['"]?\]/,TAG:RegExp("^("+"(?:\\\\.|[-\\w]|[^\\x00-\\xa0])+".replace("w","w*")+")"),ATTR:RegExp("^"+$b),PSEUDO:RegExp("^"+lb),POS:/:(even|odd|eq|gt|lt|nth|first|last)(?:\([\x20\t\r\n\f]*((?:-\d)?\d*)[\x20\t\r\n\f]*\)|)(?=[^-]|$)/i,CHILD:RegExp("^:(only|nth|first|last)-child(?:\\([\\x20\\t\\r\\n\\f]*(even|odd|(([+-]|)(\\d*)n|)[\\x20\\t\\r\\n\\f]*(?:([+-]|)[\\x20\\t\\r\\n\\f]*(\\d+)|))[\\x20\\t\\r\\n\\f]*\\)|)",
"i"),needsContext:RegExp("^[\\x20\\t\\r\\n\\f]*[>+~]|:(even|odd|eq|gt|lt|nth|first|last)(?:\\([\\x20\\t\\r\\n\\f]*((?:-\\d)?\\d*)[\\x20\\t\\r\\n\\f]*\\)|)(?=[^-]|$)","i")
},aa=function(b){
var c=U.createElement("div");
try{
return b(c)
}catch(d){
return!1
}finally{

}
},cd=aa(function(b){
return b.appendChild(U.createComment("")),!b.getElementsByTagName("*").length
}),dd=aa(function(b){
return b.innerHTML="<a href='#'></a>",b.firstChild&&"undefined"!==typeof b.firstChild.getAttribute&&"#"===b.firstChild.getAttribute("href")
}),
ed=aa(function(b){
b.innerHTML="<select></select>";
b=typeof b.lastChild.getAttribute("multiple");
return"boolean"!==b&&"string"!==b
}),Rb=aa(function(b){
return b.innerHTML="<div class='hidden e'></div><div class='hidden'></div>",!b.getElementsByClassName||!b.getElementsByClassName("e").length?!1:(b.lastChild.className="e",2===b.getElementsByClassName("e").length)
}),fd=aa(function(b){
b.id=J+0;
b.innerHTML="<a name='"+J+"'></a><div name='"+J+"'></div>";
T.insertBefore(b,T.firstChild);
var c=U.getElementsByName&&
U.getElementsByName(J).length===2+U.getElementsByName(J+0).length;
return ib=!U.getElementById(J),T.removeChild(b),c
});
try{
na.call(T.childNodes,0)[0].nodeType
}catch(Pd){
na=function(b){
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
Oa=H.getText=function(b){
var c,d="",g=0;
if(c=b.nodeType)if(1===c||9===c||11===c){
if("string"==typeof b.textContent)return b.textContent;
for(b=b.firstChild;
b;
b=
b.nextSibling)d+=Oa(b)
}else{
if(3===c||4===c)return b.nodeValue
}else for(;
c=b[g];
g++)d+=Oa(c);
return d
};
Ha=H.isXML=function(b){
return(b=b&&(b.ownerDocument||b).documentElement)?"HTML"!==b.nodeName:!1
};
Qb=H.contains=T.contains?function(b,c){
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
var d,g=Ha(b);
return g||(c=c.toLowerCase()),(d=K.attrHandle[c])?d(b):g||ed?b.getAttribute(c):(d=b.getAttributeNode(c),d?"boolean"==typeof b[c]?b[c]?c:null:d.specified?d.value:null:null)
};
K=H.selectors={
cacheLength:50,createPseudo:V,match:Ka,attrHandle:dd?{

}:{
href:function(b){
return b.getAttribute("href",2)
},type:function(b){
return b.getAttribute("type")
}
},find:{
ID:ib?function(b,c,d){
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
CLASS:Rb&&function(b,c,d){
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
return b[1]=b[1].replace(ia,""),b[3]=(b[4]||b[5]||"").replace(ia,""),"~="===b[2]&&(b[3]=" "+b[3]+" "),b.slice(0,4)
},CHILD:function(b){
return b[1]=b[1].toLowerCase(),"nth"===b[1]?(b[2]||H.error(b[0]),b[3]=+(b[3]?b[4]+(b[5]||1):
2*("even"===b[2]||"odd"===b[2])),b[4]=+(b[6]+b[7]||"odd"===b[2])):b[2]&&H.error(b[0]),b
},PSEUDO:function(b){
var c,d;
if(Ka.CHILD.test(b[0]))return null;
if(b[3])b[2]=b[3];
else if(c=b[4])$c.test(c)&&(d=La(c,!0))&&(d=c.indexOf(")",c.length-d)-c.length)&&(c=c.slice(0,d),b[0]=b[0].slice(0,d)),b[2]=c;
return b.slice(0,3)
}
},filter:{
ID:ib?function(b){
return b=b.replace(ia,""),function(c){
return c.getAttribute("id")===b
}
}:function(b){
return b=b.replace(ia,""),function(c){
return(c="undefined"!==typeof c.getAttributeNode&&
c.getAttributeNode("id"))&&c.value===b
}
},TAG:function(b){
return"*"===b?function(){
return!0
}:(b=b.replace(ia,"").toLowerCase(),function(c){
return c.nodeName&&c.nodeName.toLowerCase()===b
})
},CLASS:function(b){
var c=Yb[J][b];
return c||(c=Yb(b,RegExp("(^|[\\x20\\t\\r\\n\\f])"+b+"([\\x20\\t\\r\\n\\f]|$)"))),function(b){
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
for(var f,v=g(b,c),e=v.length;
e--;
)f=Vb.call(b,v[e]),b[f]=!(d[f]=v[e])
}):function(b){
return g(b,0,d)
}):g
}
},pseudos:{
not:V(function(b){
var c=[],d=[],g=hb(b.replace(Ia,"$1"));

return g[J]?V(function(b,c,d,f){
f=g(b,null,f,[]);
for(var v=b.length;
v--;
)if(d=f[v])b[v]=!(c[v]=d)
}):function(b,f,v){
return c[0]=b,g(c,null,v,d),!d.pop()
}
}),has:V(function(b){
return function(c){
return 0<H(b,c).length
}
}),contains:V(function(b){
return function(c){
return-1<(c.textContent||c.innerText||Oa(c)).indexOf(b)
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
},radio:sa("radio"),checkbox:sa("checkbox"),
file:sa("file"),password:sa("password"),image:sa("image"),submit:Sb("submit"),reset:Sb("reset"),button:function(b){
var c=b.nodeName.toLowerCase();
return"input"===c&&"button"===b.type||"button"===c
},input:function(b){
return bd.test(b.nodeName)
},focus:function(b){
var c=b.ownerDocument;
return b===c.activeElement&&(!c.hasFocus||c.hasFocus())&&(!!b.type||!!b.href)
},active:function(b){
return b===b.ownerDocument.activeElement
},first:ha(function(){
return[0]
}),last:ha(function(b,c){
return[c-1]
}),eq:ha(function(b,
c,d){
return[0>d?d+c:d]
}),even:ha(function(b,c){
for(var d=0;
d<c;
d+=2)b.push(d);
return b
}),odd:ha(function(b,c){
for(var d=1;
d<c;
d+=2)b.push(d);
return b
}),lt:ha(function(b,c,d){
for(c=0>d?d+c:d;
0<=--c;
)b.push(c);
return b
}),gt:ha(function(b,c,d){
for(d=0>d?d+c:d;
++d<c;
)b.push(d);
return b
})
}
};
jb=T.compareDocumentPosition?function(b,c){
return b===c?(ua=!0,0):(!b.compareDocumentPosition||!c.compareDocumentPosition?b.compareDocumentPosition:b.compareDocumentPosition(c)&4)?-1:1
}:function(b,c){
if(b===c)return ua=
!0,0;
if(b.sourceIndex&&c.sourceIndex)return b.sourceIndex-c.sourceIndex;
var d,g,f=[],e=[];
d=b.parentNode;
g=c.parentNode;
var m=d;
if(d===g)return Ja(b,c);
if(!d)return-1;
if(!g)return 1;
for(;
m;
)f.unshift(m),m=m.parentNode;
for(m=g;
m;
)e.unshift(m),m=m.parentNode;
d=f.length;
g=e.length;
for(m=0;
m<d&&m<g;
m++)if(f[m]!==e[m])return Ja(f[m],e[m]);
return m===d?Ja(b,e[m],-1):Ja(f[m],c,1)
};
[0,0].sort(jb);
Xb=!ua;
H.uniqueSort=function(b){
var c,d=1;
ua=Xb;
b.sort(jb);
if(ua)for(;
c=b[d];
d++)c===b[d-1]&&b.splice(d--,1);

return b
};
H.error=function(b){
throw Error("Syntax error, unrecognized expression: "+b);

};
hb=H.compile=function(b,c){
var d,g=[],f=[],e=Zb[J][b];
if(!e){
c||(c=La(b));
for(d=c.length;
d--;
)e=fb(c[d]),e[J]?g.push(e):f.push(e);
var m=0<g.length,j=0<f.length,n=function(b,c,d,e,v){
var q,s,l=[],t=0,u="0",r=b&&[],p=null!=v,y=Na,N=b||j&&K.find.TAG("*",v&&c.parentNode||c),A=ta+=null==y?1:Math.E;
for(p&&(Na=c!==U&&c,bb=n.el);
null!=(v=N[u]);
u++){
if(j&&v){
for(q=0;
s=f[q];
q++)if(s(v,c,d)){
e.push(v);
break
}p&&(ta=A,bb=
++n.el)
}m&&((v=!s&&v)&&t--,b&&r.push(v))
}t+=u;
if(m&&u!==t){
for(q=0;
s=g[q];
q++)s(r,l,c,d);
if(b){
if(0<t)for(;
u--;
)!r[u]&&!l[u]&&(l[u]=Zc.call(e));
l=Ma(l)
}ma.apply(e,l);
p&&!b&&0<l.length&&1<t+g.length&&H.uniqueSort(e)
}return p&&(ta=A,Na=y),r
};
d=(n.el=0,m?V(n):n);
e=Zb(b,d)
}return e
};
if(U.querySelectorAll){
var ac,gd=ab,hd=/'|\\/g,id=/\=[\x20\t\r\n\f]*([^'"\]]*)[\x20\t\r\n\f]*\]/g,W=[":focus"],Pa=[":active",":focus"],Qa=T.matchesSelector||T.mozMatchesSelector||T.webkitMatchesSelector||T.oMatchesSelector||
T.msMatchesSelector;
aa(function(b){
b.innerHTML="<select><option selected=''></option></select>";
b.querySelectorAll("[selected]").length||W.push("\\[[\\x20\\t\\r\\n\\f]*(?:checked|disabled|ismap|multiple|readonly|selected|value)");
b.querySelectorAll(":checked").length||W.push(":checked")
});
aa(function(b){
b.innerHTML="<p test=''></p>";
b.querySelectorAll("[test^='']").length&&W.push("[*^$]=[\\x20\\t\\r\\n\\f]*(?:\"\"|'')");
b.innerHTML="<input type='hidden'/>";
b.querySelectorAll(":enabled").length||W.push(":enabled",
":disabled")
});
W=RegExp(W.join("|"));
ab=function(b,c,d,g,f){
if(!g&&!f&&(!W||!W.test(b))){
var e,m,j=!0,n=J;
m=c;
e=9===c.nodeType&&b;
if(1===c.nodeType&&"object"!==c.nodeName.toLowerCase()){
e=La(b);
(j=c.getAttribute("id"))?n=j.replace(hd,"\\$&"):c.setAttribute("id",n);
n="[id='"+n+"'] ";
for(m=e.length;
m--;
)e[m]=n+e[m].join("");
m=gb.test(b)&&c.parentNode||c;
e=e.join(",")
}if(e)try{
return ma.apply(d,na.call(m.querySelectorAll(e),0)),d
}catch(l){

}finally{
j||c.removeAttribute("id")
}
}return gd(b,c,d,g,f)
};
Qa&&
(aa(function(b){
ac=Qa.call(b,"div");
try{
Qa.call(b,"[test!='']:sizzle"),Pa.push("!=",lb)
}catch(c){

}
}),Pa=RegExp(Pa.join("|")),H.matchesSelector=function(b,c){
c=c.replace(id,"='$1']");
if(!Ha(b)&&!Pa.test(c)&&(!W||!W.test(c)))try{
var d=Qa.call(b,c);
if(d||ac||b.document&&11!==b.document.nodeType)return d
}catch(g){

}return 0<H(c,null,null,[b]).length
})
}K.pseudos.nth=K.pseudos.eq;
K.filters=Wb.prototype=K.pseudos;
K.setFilters=new Wb;
H.attr=f.attr;
f.find=H;
f.expr=H.selectors;
f.expr[":"]=f.expr.pseudos;
f.unique=
H.uniqueSort;
f.text=H.getText;
f.isXMLDoc=H.isXML;
f.contains=H.contains;
var jd=/Until$/,kd=/^(?:parents|prev(?:Until|All))/,tc=/^.[^:#\[\.,]*$/,bc=f.expr.match.needsContext,ld={
children:!0,contents:!0,next:!0,prev:!0
};
f.fn.extend({
find:function(b){
var c,d,g,e,m,j,n=this;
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
c++)if(g=j.length,f.find(b,this[c],j),0<c)for(e=g;
e<j.length;
e++)for(m=
0;
m<g;
m++)if(j[m]===j[e]){
j.splice(e--,1);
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
return!!b&&("string"==typeof b?bc.test(b)?0<=f(b,this.context).index(this[0]):0<f.filter(b,this).length:0<this.filter(b).length)
},closest:function(b,c){
for(var d,g=0,e=this.length,
m=[],j=bc.test(b)||"string"!=typeof b?f(b,c||this.context):0;
g<e;
g++)for(d=this[g];
d&&d.ownerDocument&&d!==c&&11!==d.nodeType;
){
if(j?-1<j.index(d):f.find.matchesSelector(d,b)){
m.push(d);
break
}d=d.parentNode
}return m=1<m.length?f.unique(m):m,this.pushStack(m,"closest",b)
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
var e=f.map(this,c,d);
return jd.test(b)||
(g=d),g&&"string"==typeof g&&(e=f.filter(g,e)),e=1<this.length&&!ld[b]?f.unique(e):e,1<this.length&&kd.test(b)&&(e=e.reverse()),this.pushStack(e,b,X.call(arguments).join(","))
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
var sb="abbr|article|aside|audio|bdi|canvas|data|datalist|details|figcaption|figure|footer|header|hgroup|mark|meter|nav|output|progress|section|summary|time|video",md=/ jQuery\d+="(?:null|\d+)"/g,mb=/^\s+/,cc=/<(?!area|br|col|embed|hr|img|input|link|meta|param)(([\w:]+)[^>]*)\/>/gi,dc=/<([\w:]+)/,nd=/<tbody/i,od=/<|&#?\w+;
/,pd=/<(?:script|style|link)/i,qd=/<(?:script|object|embed|option|style)/i,nb=RegExp("<(?:"+sb+")[\\s/>]","i"),tb=/^(?:checkbox|radio)$/,
ec=/checked\s*(?:[^=]|=\s*.checked.)/i,rd=/\/(java|ecma)script/i,sd=/^\s*<!(?:\[CDATA\[|\-\-)|[\]\-]{
2
}>\s*$/g,S={
option:[1,"<select multiple='multiple'>","</select>"],legend:[1,"<fieldset>","</fieldset>"],thead:[1,"<table>","</table>"],tr:[2,"<table><tbody>","</tbody></table>"],td:[3,"<table><tbody><tr>","</tr></tbody></table>"],col:[2,"<table><tbody></tbody><colgroup>","</colgroup></table>"],area:[1,"<map>","</map>"],_default:[0,"",""]
},fc=m(z),ob=fc.appendChild(z.createElement("div"));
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
if("string"==typeof b&&!pd.test(b)&&(f.support.htmlSerialize||!nb.test(b))&&(f.support.leadingWhitespace||!mb.test(b))&&
!S[(dc.exec(b)||["",""])[1].toLowerCase()]){
b=b.replace(cc,"<$1></$2>");
try{
for(;
g<e;
g++)d=this[g]||{

},1===d.nodeType&&(f.cleanData(d.getElementsByTagName("*")),d.innerHTML=b);
d=0
}catch(m){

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
var e,m,j,n=0,l=b[0],t=[],u=this.length;
if(!f.support.checkClone&&1<u&&"string"==typeof l&&ec.test(l))return this.each(function(){
f(this).domManip(b,d,g)
});
if(f.isFunction(l))return this.each(function(e){
var m=f(this);
b[0]=l.call(this,e,d?m.html():c);
m.domManip(b,d,g)
});
if(this[0]){
e=f.buildFragment(b,this,t);
j=e.fragment;

m=j.firstChild;
1===j.childNodes.length&&(j=m);
if(m){
d=d&&f.nodeName(m,"tr");
for(e=e.cacheable||u-1;
n<u;
n++)g.call(d&&f.nodeName(this[n],"table")?this[n].getElementsByTagName("tbody")[0]||this[n].appendChild(this[n].ownerDocument.createElement("tbody")):this[n],n===e?j:f.clone(j,!0,!0))
}j=m=null;
t.length&&f.each(t,function(b,c){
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
var e,m,j,n=b[0];
return d=d||z,d=!d.nodeType&&d[0]||d,d=d.ownerDocument||d,1===b.length&&"string"==typeof n&&512>n.length&&d===z&&"<"===n.charAt(0)&&!qd.test(n)&&(f.support.checkClone||!ec.test(n))&&(f.support.html5Clone||!nb.test(n))&&(m=!0,e=f.fragments[n],j=e!==c),e||(e=d.createDocumentFragment(),f.clean(b,d,e,g),m&&(f.fragments[n]=j&&e)),{
fragment:e,cacheable:m
}
};
f.fragments={

};
f.each({
appendTo:"append",
prependTo:"prepend",insertBefore:"before",insertAfter:"after",replaceAll:"replaceWith"
},function(b,c){
f.fn[b]=function(d){
var g,e=0,m=[];
d=f(d);
var j=d.length;
g=1===this.length&&this[0].parentNode;
if((null==g||g&&11===g.nodeType&&1===g.childNodes.length)&&1===j)return d[c](this[0]),this;
for(;
e<j;
e++)g=(0<e?this.clone(!0):this).get(),f(d[e])[c](g),m=m.concat(g);
return this.pushStack(m,b,d.selector)
}
});
f.extend({
clone:function(b,c,d){
var g,e,m,j;
f.support.html5Clone||f.isXMLDoc(b)||!nb.test("<"+b.nodeName+
">")?j=b.cloneNode(!0):(ob.innerHTML=b.outerHTML,ob.removeChild(j=ob.firstChild));
if((!f.support.noCloneEvent||!f.support.noCloneChecked)&&(1===b.nodeType||11===b.nodeType)&&!f.isXMLDoc(b)){
t(b,j);
g=u(b);
e=u(j);
for(m=0;
g[m];
++m)e[m]&&t(g[m],e[m])
}if(c&&(n(b,j),d)){
g=u(b);
e=u(j);
for(m=0;
g[m];
++m)n(g[m],e[m])
}return j
},clean:function(b,c,d,g){
var e,j,n,l,t,u,r,p=c===z&&fc,A=[];
if(!c||"undefined"==typeof c.createDocumentFragment)c=z;
for(e=0;
null!=(n=b[e]);
e++)if("number"==typeof n&&(n+=""),n){
if("string"==
typeof n)if(od.test(n)){
p=p||m(c);
u=c.createElement("div");
p.appendChild(u);
n=n.replace(cc,"<$1></$2>");
j=(dc.exec(n)||["",""])[1].toLowerCase();
l=S[j]||S._default;
t=l[0];
for(u.innerHTML=l[1]+n+l[2];
t--;
)u=u.lastChild;
if(!f.support.tbody){
t=nd.test(n);
l="table"===j&&!t?u.firstChild&&u.firstChild.childNodes:"<table>"===l[1]&&!t?u.childNodes:[];
for(j=l.length-1;
0<=j;
--j)f.nodeName(l[j],"tbody")&&!l[j].childNodes.length&&l[j].parentNode.removeChild(l[j])
}!f.support.leadingWhitespace&&mb.test(n)&&u.insertBefore(c.createTextNode(mb.exec(n)[0]),
u.firstChild);
n=u.childNodes;
u.parentNode.removeChild(u)
}else n=c.createTextNode(n);
n.nodeType?A.push(n):f.merge(A,n)
}u&&(n=u=p=null);
if(!f.support.appendChecked)for(e=0;
null!=(n=A[e]);
e++)f.nodeName(n,"input")?y(n):"undefined"!=typeof n.getElementsByTagName&&f.grep(n.getElementsByTagName("input"),y);
if(d){
b=function(b){
if(!b.type||rd.test(b.type))return g?g.push(b.parentNode?b.parentNode.removeChild(b):b):d.appendChild(b)
};
for(e=0;
null!=(n=A[e]);
e++)if(!f.nodeName(n,"script")||!b(n))d.appendChild(n),
"undefined"!=typeof n.getElementsByTagName&&(r=f.grep(f.merge([],n.getElementsByTagName("script")),b),A.splice.apply(A,[e+1,0].concat(r)),e+=r.length)
}return A
},cleanData:function(b,c){
for(var d,g,e,m,j=0,n=f.expando,l=f.cache,t=f.support.deleteExpando,u=f.event.special;
null!=(e=b[j]);
j++)if(c||f.acceptData(e))if(d=(g=e[n])&&l[g]){
if(d.events)for(m in d.events)u[m]?f.event.remove(e,m):f.removeEvent(e,m,d.handle);
l[g]&&(delete l[g],t?delete e[n]:e.removeAttribute?e.removeAttribute(n):e[n]=null,f.deletedIds.push(g))
}
}
});

var Ra,ba;
f.uaMatch=function(b){
b=b.toLowerCase();
b=/(chrome)[ \/]([\w.]+)/.exec(b)||/(webkit)[ \/]([\w.]+)/.exec(b)||/(opera)(?:.*version|)[ \/]([\w.]+)/.exec(b)||/(msie) ([\w.]+)/.exec(b)||0>b.indexOf("compatible")&&/(mozilla)(?:.*? rv:([\w.]+)|)/.exec(b)||[];
return{
browser:b[1]||"",version:b[2]||"0"
}
};
Ra=f.uaMatch(yc.userAgent);
ba={

};
Ra.browser&&(ba[Ra.browser]=!0,ba.version=Ra.version);
ba.chrome?ba.webkit=!0:ba.webkit&&(ba.safari=!0);
f.browser=ba;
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
var M,ka,la,pb=/alpha\([^)]*\)/i,td=/opacity=([^)]*)/,ud=/^(top|right|bottom|left)$/,vd=/^(none|table(?!-c[ea]).+)/,gc=/^margin/,uc=RegExp("^("+Ba+")(.*)$","i"),va=RegExp("^("+Ba+")(?!px)[a-z%]+$","i"),wd=RegExp("^([-+])=("+Ba+")","i"),Ua={

},xd={
position:"absolute",
visibility:"hidden",display:"block"
},hc={
letterSpacing:0,fontWeight:400
},da=["Top","Right","Bottom","Left"],ub=["Webkit","O","Moz","ms"],yd=f.fn.toggle;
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
var d=M(b,"opacity");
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
var m,j,n,l=f.camelCase(d),t=b.style;
d=f.cssProps[l]||(f.cssProps[l]=A(t,l));
n=f.cssHooks[d]||f.cssHooks[l];
if(g===c)return n&&"get"in n&&(m=n.get(b,
!1,e))!==c?m:t[d];
j=typeof g;
"string"===j&&(m=wd.exec(g))&&(g=(m[1]+1)*m[2]+parseFloat(f.css(b,d)),j="number");
if(!(null==g||"number"===j&&isNaN(g)))if("number"===j&&!f.cssNumber[l]&&(g+="px"),!n||!("set"in n)||(g=n.set(b,g,e))!==c)try{
t[d]=g
}catch(u){

}
}
},css:function(b,d,g,e){
var m,j,n,l=f.camelCase(d);
return d=f.cssProps[l]||(f.cssProps[l]=A(b.style,l)),n=f.cssHooks[d]||f.cssHooks[l],n&&"get"in n&&(m=n.get(b,!0,e)),m===c&&(m=M(b,d)),"normal"===m&&d in hc&&(m=hc[d]),g||e!==c?(j=parseFloat(m),g||
f.isNumeric(j)?j||0:m):m
},swap:function(b,c,d){
var g,f={

};
for(g in c)f[g]=b.style[g],b.style[g]=c[g];
d=d.call(b);
for(g in c)b.style[g]=f[g];
return d
}
});
b.getComputedStyle?M=function(c,d){
var g,e,m,j,n=b.getComputedStyle(c,null),l=c.style;
return n&&(g=n[d],""===g&&!f.contains(c.ownerDocument,c)&&(g=f.style(c,d)),va.test(g)&&gc.test(d)&&(e=l.width,m=l.minWidth,j=l.maxWidth,l.minWidth=l.maxWidth=l.width=g,g=n.width,l.width=e,l.minWidth=m,l.maxWidth=j)),g
}:z.documentElement.currentStyle&&(M=function(b,
c){
var d,g,f=b.currentStyle&&b.currentStyle[c],e=b.style;
return null==f&&e&&e[c]&&(f=e[c]),va.test(f)&&!ud.test(c)&&(d=e.left,g=b.runtimeStyle&&b.runtimeStyle.left,g&&(b.runtimeStyle.left=b.currentStyle.left),e.left="fontSize"===c?"1em":f,f=e.pixelLeft+"px",e.left=d,g&&(b.runtimeStyle.left=g)),""===f?"auto":f
});
f.each(["height","width"],function(b,c){
f.cssHooks[c]={
get:function(b,d,g){
if(d)return 0===b.offsetWidth&&vd.test(M(b,"display"))?f.swap(b,xd,function(){
return Y(b,c,g)
}):Y(b,c,g)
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
var d=b.style,g=b.currentStyle,e=f.isNumeric(c)?"alpha(opacity="+100*c+")":"",m=g&&g.filter||d.filter||"";
d.zoom=1;
if(!(1<=c&&""===f.trim(m.replace(pb,""))&&d.removeAttribute&&(d.removeAttribute("filter"),g&&!g.filter)))d.filter=
pb.test(m)?m.replace(pb,e):m+" "+e
}
});
f(function(){
f.support.reliableMarginRight||(f.cssHooks.marginRight={
get:function(b,c){
return f.swap(b,{
display:"inline-block"
},function(){
if(c)return M(b,"marginRight")
})
}
});
!f.support.pixelPosition&&f.fn.position&&f.each(["top","left"],function(b,c){
f.cssHooks[c]={
get:function(b,d){
if(d){
var g=M(b,c);
return va.test(g)?f(b).position()[c]+"px":g
}
}
}
})
});
f.expr&&f.expr.filters&&(f.expr.filters.hidden=function(b){
return 0===b.offsetWidth&&0===b.offsetHeight||!f.support.reliableHiddenOffsets&&
"none"===(b.style&&b.style.display||M(b,"display"))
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
d++)f[b+da[d]+c]=g[d]||g[d-2]||g[0];
return f
}
};
gc.test(b)||(f.cssHooks[b+c].set=B)
});
var zd=/%20/g,vc=/\[\]$/,ic=/\r?\n/g,Ad=/^(?:color|date|datetime|datetime-local|email|hidden|month|number|password|range|search|tel|text|time|url|week)$/i,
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
name:c.name,value:b.replace(ic,"\r\n")
}
}):{
name:c.name,value:d.replace(ic,"\r\n")
}
}).get()
}
});

f.param=function(b,d){
var g,e=[],m=function(b,c){
c=f.isFunction(c)?c():null==c?"":c;
e[e.length]=encodeURIComponent(b)+"="+encodeURIComponent(c)
};
d===c&&(d=f.ajaxSettings&&f.ajaxSettings.traditional);
if(f.isArray(b)||b.jquery&&!f.isPlainObject(b))f.each(b,function(){
m(this.name,this.value)
});
else for(g in b)G(g,b[g],d,m);
return e.join("&").replace(zd,"+")
};
var oa,ja,Cd=/#.*$/,Dd=/^(.*?):[ \t]*([^\r\n]*)\r?$/mg,Ed=/^(?:GET|HEAD)$/,Fd=/^\/\//,jc=/\?/,Gd=/<script\b[^<]*(?:(?!<\/script>)<[^<]*)*<\/script>/gi,
Hd=/([?&])_=[^&]*/,kc=/^([\w\+\.\-]+:)(?:\/\/([^\/?#:]*)(?::(\d+)|)|)/,lc=f.fn.load,Va={

},mc={

},nc=["*/"]+["*"];
try{
ja=xc.href
}catch(Qd){
ja=z.createElement("a"),ja.href="",ja=ja.href
}oa=kc.exec(ja.toLowerCase())||[];
f.fn.load=function(b,d,g){
if("string"!=typeof b&&lc)return lc.apply(this,arguments);
if(!this.length)return this;
var e,m,j,n=this,l=b.indexOf(" ");
return 0<=l&&(e=b.slice(l,b.length),b=b.slice(0,l)),f.isFunction(d)?(g=d,d=c):d&&"object"==typeof d&&(m="POST"),f.ajax({
url:b,type:m,dataType:"html",
data:d,complete:function(b,c){
g&&n.each(g,j||[b.responseText,c,b])
}
}).done(function(b){
j=arguments;
n.html(e?f("<div>").append(b.replace(Gd,"")).find(e):b)
}),this
};
f.each("ajaxStart ajaxStop ajaxComplete ajaxError ajaxSuccess ajaxSend".split(" "),function(b,c){
f.fn[c]=function(b){
return this.on(c,b)
}
});
f.each(["get","post"],function(b,d){
f[d]=function(b,g,e,m){
return f.isFunction(g)&&(m=m||e,e=g,g=c),f.ajax({
type:d,url:b,data:g,success:e,dataType:m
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
return c?wb(b,f.ajaxSettings):(c=b,b=f.ajaxSettings),wb(b,c),b
},ajaxSettings:{
url:ja,isLocal:/^(?:about|app|app\-storage|.+\-extension|file|res|widget):$/.test(oa[1]),global:!0,type:"GET",contentType:"application/x-www-form-urlencoded;
 charset=UTF-8",processData:!0,async:!0,accepts:{
xml:"application/xml, text/xml",html:"text/html",text:"text/plain",json:"application/json, text/javascript","*":nc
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
},ajaxPrefilter:vb(Va),ajaxTransport:vb(mc),ajax:function(b,d){
function g(b,d,j,q){
var v,t,s,r,N,P=d;
if(2!==F){
F=2;
l&&clearTimeout(l);
n=c;
m=q||"";
E.readyState=0<b?4:0;
if(j){
r=p;
q=E;
var R,B,D,I,K=r.contents,J=r.dataTypes,L=r.responseFields;
for(B in L)B in j&&(q[L[B]]=j[B]);
for(;
"*"===J[0];
)J.shift(),
R===c&&(R=r.mimeType||q.getResponseHeader("content-type"));
if(R)for(B in K)if(K[B]&&K[B].test(R)){
J.unshift(B);
break
}if(J[0]in j)D=J[0];
else{
for(B in j){
if(!J[0]||r.converters[B+" "+J[0]]){
D=B;
break
}I||(I=B)
}D=D||I
}r=j=D?(D!==J[0]&&J.unshift(D),j[D]):void 0
}if(200<=b&&300>b||304===b)if(p.ifModified&&(N=E.getResponseHeader("Last-Modified"),N&&(f.lastModified[e]=N),N=E.getResponseHeader("Etag"),N&&(f.etag[e]=N)),304===b)P="notmodified",v=!0;
else{
var G;
a:{
v=p;
t=r;
var M,P=v.dataTypes.slice();
j=P[0];
R=
{

};
B=0;
v.dataFilter&&(t=v.dataFilter(t,v.dataType));
if(P[1])for(G in v.converters)R[G.toLowerCase()]=v.converters[G];
for(;
s=P[++B];
)if("*"!==s){
if("*"!==j&&j!==s){
G=R[j+" "+s]||R["* "+s];
if(!G)for(M in R)if(N=M.split(" "),N[1]===s&&(G=R[j+" "+N[0]]||R["* "+N[0]])){
!0===G?G=R[M]:!0!==R[M]&&(s=N[0],P.splice(B--,0,s));
break
}if(!0!==G)if(G&&v["throws"])t=G(t);
else try{
t=G(t)
}catch(O){
G={
state:"parsererror",error:G?O:"No conversion from "+j+" to "+s
};
break a
}
}j=s
}G={
state:"success",data:t
}
}v=G;
P=v.state;

t=v.data;
s=v.error;
v=!s
}else if(s=P,!P||b)P="error",0>b&&(b=0);
E.status=b;
E.statusText=(d||P)+"";
v?z.resolveWith(y,[t,P,E]):z.rejectWith(y,[E,P,s]);
E.statusCode(H);
H=c;
u&&A.trigger("ajax"+(v?"Success":"Error"),[E,p,v?t:s]);
C.fireWith(y,[E,P]);
u&&(A.trigger("ajaxComplete",[E,p]),--f.active||f.event.trigger("ajaxStop"))
}
}"object"==typeof b&&(d=b,b=c);
d=d||{

};
var e,m,j,n,l,t,u,r,p=f.ajaxSetup({

},d),y=p.context||p,A=y!==p&&(y.nodeType||y instanceof f)?f(y):f.event,z=f.Deferred(),C=f.Callbacks("once memory"),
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
return 2===F?m:null
},getResponseHeader:function(b){
var d;
if(2===F){
if(!j)for(j={

};
d=Dd.exec(m);
)j[d[1].toLowerCase()]=d[2];
d=j[b.toLowerCase()]
}return d===c?null:d
},overrideMimeType:function(b){
return F||(p.mimeType=b),this
},abort:function(b){
return b=b||I,n&&n.abort(b),g(0,b),this
}
};
z.promise(E);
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
p.url=((b||p.url)+"").replace(Cd,"").replace(Fd,oa[1]+"//");
p.dataTypes=f.trim(p.dataType||"*").toLowerCase().split(ea);
null==p.crossDomain&&(t=kc.exec(p.url.toLowerCase())||!1,p.crossDomain=t&&t.join(":")+(t[3]?"":"http:"===t[1]?80:443)!==oa.join(":")+(oa[3]?"":"http:"===oa[1]?80:443));
p.data&&p.processData&&"string"!=typeof p.data&&(p.data=f.param(p.data,
p.traditional));
wa(Va,p,d,E);
if(2===F)return E;
u=p.global;
p.type=p.type.toUpperCase();
p.hasContent=!Ed.test(p.type);
u&&0===f.active++&&f.event.trigger("ajaxStart");
if(!p.hasContent&&(p.data&&(p.url+=(jc.test(p.url)?"&":"?")+p.data,delete p.data),e=p.url,!1===p.cache)){
t=f.now();
var K=p.url.replace(Hd,"$1_="+t);
p.url=K+(K===p.url?(jc.test(p.url)?"&":"?")+"_="+t:"")
}(p.data&&p.hasContent&&!1!==p.contentType||d.contentType)&&E.setRequestHeader("Content-Type",p.contentType);
p.ifModified&&(e=e||p.url,
f.lastModified[e]&&E.setRequestHeader("If-Modified-Since",f.lastModified[e]),f.etag[e]&&E.setRequestHeader("If-None-Match",f.etag[e]));
E.setRequestHeader("Accept",p.dataTypes[0]&&p.accepts[p.dataTypes[0]]?p.accepts[p.dataTypes[0]]+("*"!==p.dataTypes[0]?", "+nc+";
 q=0.01":""):p.accepts["*"]);
for(r in p.headers)E.setRequestHeader(r,p.headers[r]);
if(!p.beforeSend||!1!==p.beforeSend.call(y,E,p)&&2!==F){
I="abort";
for(r in{
success:1,error:1,complete:1
})E[r](p[r]);
if(n=wa(mc,p,d,E)){
E.readyState=1;
u&&A.trigger("ajaxSend",
[E,p]);
p.async&&0<p.timeout&&(l=setTimeout(function(){
E.abort("timeout")
},p.timeout));
try{
F=1,n.send(B,g)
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
var oc=[],Id=/\?/,Sa=/(=)\?(?=&|$)|\?\?/,Jd=f.now();
f.ajaxSetup({
jsonp:"callback",jsonpCallback:function(){
var b=oc.pop()||f.expando+"_"+Jd++;
return this[b]=!0,b
}
});
f.ajaxPrefilter("json jsonp",function(d,g,e){
var m,j,n,l=d.data,t=d.url,u=!1!==d.jsonp,r=u&&Sa.test(t),
p=u&&!r&&"string"==typeof l&&!(d.contentType||"").indexOf("application/x-www-form-urlencoded")&&Sa.test(l);
if("jsonp"===d.dataTypes[0]||r||p)return m=d.jsonpCallback=f.isFunction(d.jsonpCallback)?d.jsonpCallback():d.jsonpCallback,j=b[m],r?d.url=t.replace(Sa,"$1"+m):p?d.data=l.replace(Sa,"$1"+m):u&&(d.url+=(Id.test(t)?"&":"?")+d.jsonp+"="+m),d.converters["script json"]=function(){
return n||f.error(m+" was not called"),n[0]
},d.dataTypes[0]="json",b[m]=function(){
n=arguments
},e.always(function(){
b[m]=
j;
d[m]&&(d.jsonpCallback=g.jsonpCallback,oc.push(m));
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
send:function(f,e){
d=z.createElement("script");
d.async="async";
b.scriptCharset&&(d.charset=b.scriptCharset);
d.src=b.url;
d.onload=d.onreadystatechange=function(b,f){
if(f||!d.readyState||/loaded|complete/.test(d.readyState))d.onload=d.onreadystatechange=null,g&&d.parentNode&&g.removeChild(d),d=c,f||e(200,"success")
};
g.insertBefore(d,g.firstChild)
},abort:function(){
d&&d.onload(0,1)
}
}
}
});
var pa,qb=b.ActiveXObject?function(){
for(var b in pa)pa[b](0,
1)
}:!1,Kd=0;
f.ajaxSettings.xhr=b.ActiveXObject?function(){
var c;
if(!(c=!this.isLocal&&xb()))a:{
try{
c=new b.ActiveXObject("Microsoft.XMLHTTP");
break a
}catch(d){

}c=void 0
}return c
}:xb;
var rb=f.ajaxSettings.xhr();
f.extend(f.support,{
ajax:!!rb,cors:!!rb&&"withCredentials"in rb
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
}catch(t){

}l.send(d.hasContent&&d.data||null);
g=function(b,e){
var n,t,q,u,r;
try{
if(g&&(e||4===l.readyState))if(g=c,j&&(l.onreadystatechange=f.noop,qb&&delete pa[j]),e)4!==l.readyState&&l.abort();
else{
n=l.status;
q=l.getAllResponseHeaders();
u={

};
(r=l.responseXML)&&r.documentElement&&(u.xml=r);
try{
u.text=
l.responseText
}catch(p){

}try{
t=l.statusText
}catch(y){
t=""
}!n&&d.isLocal&&!d.crossDomain?n=u.text?200:404:1223===n&&(n=204)
}
}catch(A){
e||m(-1,A)
}u&&m(n,t,u,q)
};
d.async?4===l.readyState?setTimeout(g,0):(j=++Kd,qb&&(pa||(pa={

},f(b).unload(qb)),pa[j]=g),l.onreadystatechange=g):g()
},abort:function(){
g&&g(0,1)
}
}
}
});
var xa,Ta,Ld=/^(?:toggle|show|hide)$/,Md=RegExp("^(?:([-+])=|)("+Ba+")([a-z%]*)$","i"),Nd=/queueHooks$/,ya=[function(b,c,d){
var g,e,m,j,n,l,t=this,u=b.style,r={

},p=[],y=b.nodeType&&C(b);
d.queue||
(n=f._queueHooks(b,"fx"),null==n.unqueued&&(n.unqueued=0,l=n.empty.fire,n.empty.fire=function(){
n.unqueued||l()
}),n.unqueued++,t.always(function(){
t.always(function(){
n.unqueued--;
f.queue(b,"fx").length||n.empty.fire()
})
}));
1===b.nodeType&&("height"in c||"width"in c)&&(d.overflow=[u.overflow,u.overflowX,u.overflowY],"inline"===f.css(b,"display")&&"none"===f.css(b,"float")&&(!f.support.inlineBlockNeedsLayout||"inline"===ca(b.nodeName)?u.display="inline-block":u.zoom=1));
d.overflow&&(u.overflow="hidden",
f.support.shrinkWrapBlocks||t.done(function(){
u.overflow=d.overflow[0];
u.overflowX=d.overflow[1];
u.overflowY=d.overflow[2]
}));
for(g in c)e=c[g],Ld.exec(e)&&(delete c[g],e!==(y?"hide":"show")&&p.push(g));
if(e=p.length){
m=f._data(b,"fxshow")||f._data(b,"fxshow",{

});
y?f(b).show():t.done(function(){
f(b).hide()
});
t.done(function(){
var c;
f.removeData(b,"fxshow",!0);
for(c in r)f.style(b,c,r[c])
});
for(g=0;
g<e;
g++)c=p[g],j=t.createTween(c,y?m[c]:0),r[c]=m[c]||f.style(b,c),c in m||(m[c]=j.start,y&&(j.end=j.start,
j.start="width"===c||"height"===c?1:0))
}
}],qa={
"*":[function(b,c){
var d,g,e=this.createTween(b,c),m=Md.exec(c),j=e.cur(),n=+j||0,l=1,t=20;
if(m){
d=+m[2];
g=m[3]||(f.cssNumber[b]?"":"px");
if("px"!==g&&n){
n=f.css(e.elem,b,!0)||d||1;
do l=l||".5",n/=l,f.style(e.elem,b,n+g);
while(l!==(l=e.cur()/j)&&1!==l&&--t)
}e.unit=g;
e.start=n;
e.end=m[1]?n+(m[1]+1)*d:d
}return e
}]
};
f.Animation=f.extend(zb,{
tweener:function(b,c){
f.isFunction(b)?(c=b,b=["*"]):b=b.split(" ");
for(var d,g=0,e=b.length;
g<e;
g++)d=b[g],qa[d]=qa[d]||
[],qa[d].unshift(c)
},prefilter:function(b,c){
c?ya.unshift(b):ya.push(b)
}
});
f.Tween=O;
O.prototype={
constructor:O,init:function(b,c,d,g,e,m){
this.elem=b;
this.prop=d;
this.easing=e||"swing";
this.options=c;
this.start=this.now=this.cur();
this.end=g;
this.unit=m||(f.cssNumber[d]?"":"px")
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
f.fn[c]=function(g,e,m){
return null==g||"boolean"==typeof g||!b&&f.isFunction(g)&&f.isFunction(e)?d.apply(this,arguments):this.animate(za(c,!0),g,e,m)
}
});
f.fn.extend({
fadeTo:function(b,c,d,g){
return this.filter(C).css("opacity",
0).show().end().animate({
opacity:c
},b,d,g)
},animate:function(b,c,d,g){
var e=f.isEmptyObject(b),m=f.speed(c,d,g);
c=function(){
var c=zb(this,f.extend({

},b),m);
e&&c.stop(!0)
};
return e||!1===m.queue?this.each(c):this.queue(m.queue,c)
},stop:function(b,d,g){
var e=function(b){
var c=b.stop;
delete b.stop;
c(g)
};
return"string"!=typeof b&&(g=d,d=b,b=c),d&&!1!==b&&this.queue(b||"fx",[]),this.each(function(){
var c=!0,d=null!=b&&b+"queueHooks",m=f.timers,j=f._data(this);
if(d)j[d]&&j[d].stop&&e(j[d]);
else for(d in j)j[d]&&
j[d].stop&&Nd.test(d)&&e(j[d]);
for(d=m.length;
d--;
)m[d].elem===this&&(null==b||m[d].queue===b)&&(m[d].anim.stop(g),c=!1,m.splice(d,1));
(c||!g)&&f.dequeue(this,b)
})
}
});
f.each({
slideDown:za("show"),slideUp:za("hide"),slideToggle:za("toggle"),fadeIn:{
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
b()&&f.timers.push(b)&&!Ta&&(Ta=setInterval(f.fx.tick,f.fx.interval))
};
f.fx.interval=13;
f.fx.stop=function(){
clearInterval(Ta);
Ta=null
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
var pc=/^(?:body|html)$/i;
f.fn.offset=function(b){
if(arguments.length)return b===
c?this:this.each(function(c){
f.offset.setOffset(this,b,c)
});
var d,g,e,m,j,n,l,t={
top:0,left:0
},u=this[0],r=u&&u.ownerDocument;
if(r)return(g=r.body)===u?f.offset.bodyOffset(u):(d=r.documentElement,f.contains(d,u)?("undefined"!=typeof u.getBoundingClientRect&&(t=u.getBoundingClientRect()),e=Ab(r),m=d.clientTop||g.clientTop||0,j=d.clientLeft||g.clientLeft||0,n=e.pageYOffset||d.scrollTop,l=e.pageXOffset||d.scrollLeft,{
top:t.top+n-m,left:t.left+l-j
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
var e=f(b),m=e.offset(),j=f.css(b,"top"),n=f.css(b,"left"),l={

},t={

},u,r;
("absolute"===g||"fixed"===g)&&-1<f.inArray("auto",[j,n])?(t=e.position(),u=t.top,r=t.left):(u=parseFloat(j)||0,r=parseFloat(n)||0);
f.isFunction(c)&&(c=c.call(b,d,m));
null!=
c.top&&(l.top=c.top-m.top+u);
null!=c.left&&(l.left=c.left-m.left+r);
"using"in c?c.using.call(b,l):e.css(l)
}
};
f.fn.extend({
position:function(){
if(this[0]){
var b=this[0],c=this.offsetParent(),d=this.offset(),g=pc.test(c[0].nodeName)?{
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
b&&!pc.test(b.nodeName)&&"static"===f.css(b,"position");
)b=b.offsetParent;
return b||z.body
})
}
});
f.each({
scrollLeft:"pageXOffset",scrollTop:"pageYOffset"
},function(b,d){
var g=/Y/.test(d);
f.fn[b]=function(e){
return f.access(this,function(b,e,m){
var j=Ab(b);
if(m===c)return j?d in j?j[d]:j.document.documentElement[e]:b[e];
j?j.scrollTo(g?f(j).scrollLeft():m,g?m:f(j).scrollTop()):b[e]=m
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
f.fn[e]=function(e,m){
var j=arguments.length&&(g||"boolean"!=typeof e),n=g||(!0===e||!0===m?"margin":"border");
return f.access(this,function(d,g,e){
var m;
return f.isWindow(d)?d.document.documentElement["client"+b]:9===d.nodeType?(m=d.documentElement,Math.max(d.body["scroll"+b],m["scroll"+b],d.body["offset"+b],m["offset"+b],m["client"+b])):e===c?f.css(d,g,e,n):f.style(d,g,e,n)
},d,j?e:c,j,null)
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
j++)if(e=c[j].e,c[j].m.length&&"object"===typeof c[j].m)for(var p=0,r=c[j].m.length;
p<r;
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
d.ctx||r();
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
d.ctx||r();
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
var u=this,r=u._src;
if(j[r])u._duration=j[r].duration,p(u);
else if(/^data:[^;
]+;
base64,/.test(r)){
b=atob(r.split(",")[1]);
d=new Uint8Array(b.length);
for(n=0;
n<b.length;
++n)d[n]=b.charCodeAt(n);
l(d.buffer,u)
}else{
var A=new XMLHttpRequest;
A.open("GET",r,!0);
A.responseType="arraybuffer";
A.onload=function(){
var b=(A.status+"")[0];
"0"!==b&&"2"!==b&&"3"!==b?u._emit("loaderror",null,"Failed loading audio file with status: "+
A.status+"."):l(A.response,u)
};
A.onerror=function(){
u._webAudio&&(u._html5=!0,u._webAudio=!1,u._sounds=[],delete j[r],u.load())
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
for(var l=0,r=0;
r<e._sounds.length;
r++)e._sounds[r]._paused&&
!e._sounds[r]._ended&&(l++,j=e._sounds[r]._id);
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
var Y=function(){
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
if(4===D.readyState||j)Y();
else{
var ca=function(){
Y();
D.removeEventListener(c._canPlayEvent,ca,!1)
};
D.addEventListener(c._canPlayEvent,ca,!1);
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
var r=e._soundById(j[l]);
r&&(r._muted=b,e._webAudio&&r._node?r._node.gain.setValueAtTime(b?0:r._volume,c.ctx.currentTime):r._node&&(r._node.muted=c._muted?!0:b),e._emit("mute",r._id))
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
for(var r=0;
r<j.length;
r++)if(l=b._soundById(j[r]))l._volume=
e,d[2]||b._stopFade(j[r]),b._webAudio&&l._node&&!l._muted?l._node.gain.setValueAtTime(e,c.ctx.currentTime):l._node&&!l._muted&&(l._node.volume=e*c.volume()),b._emit("volume",l._id)
}else return(l=j?b._soundById(j):b._sounds[0])?l._volume:0;
return b
},fade:function(b,d,e,j){
var l=this,r=Math.abs(b-d),p=b>d?"out":"in",C=r/0.01,r=0<C?e/C:e;
4>r&&(C=Math.ceil(C/(4/r)),r=4);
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
var Y=c.ctx.currentTime,ca=Y+e/1E3;
D._volume=b;
D._node.gain.setValueAtTime(b,Y);
D._node.gain.linearRampToValueAtTime(d,ca)
}var G=b;
D._interval=setInterval(function(b,c){
0<C&&(G+="in"===p?0.01:-0.01);
G=Math.max(0,G);
G=Math.min(1,G);
G=Math.round(100*G)/100;
l._webAudio?("undefined"===typeof j&&(l._volume=G),c._volume=G):l.volume(G,b,!0);
G===d&&(clearInterval(c._interval),c._interval=null,l.volume(G,b),
l._emit("fade",b))
}.bind(l,F[B],D),r)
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
for(var r=0;
r<j.length;
r++)if(l=b._soundById(j[r])){
l._rateSeek=b.seek(j[r]);
l._playStart=b._webAudio?c.ctx.currentTime:l._playStart;
l._rate=e;
b._webAudio&&l._node&&l._node.bufferSource?l._node.bufferSource.playbackRate.value=e:l._node&&(l._node.playbackRate=e);
var p=b.seek(j[r]),p=1E3*((b._sprite[l._sprite][0]+b._sprite[l._sprite][1])/1E3-p)/Math.abs(l._rate);

if(b._endTimers[j[r]]||!l._paused)b._clearTimer(j[r]),b._endTimers[j[r]]=setTimeout(b._ended.bind(b,l),p);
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
var r=b.playing(j);
r&&b.pause(j,!0);
l._seek=e;
l._ended=!1;
b._clearTimer(j);
r&&b.play(j,!0);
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
HowlerGlobal.prototype.orientation=function(b,c,d,e,g,m){
if(!this.ctx||!this.ctx.listener)return this;
var n=this._orientation;
c="number"!==typeof c?n[1]:c;
d="number"!==typeof d?n[2]:d;
e="number"!==typeof e?n[3]:e;
g="number"!==typeof g?n[4]:g;
m="number"!==typeof m?n[5]:m;
if("number"===typeof b)this._orientation=[b,c,d,e,g,m],this.ctx.listener.setOrientation(b,c,d,e,g,m);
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
for(var g=d._getSoundIds(c),m=0;
m<g.length;
m++){
var n=d._soundById(g[m]);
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
for(var m=g._getSoundIds(r),n=0;
n<m.length;
n++){
var t=g._soundById(m[n]);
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
for(var m=g._getSoundIds(r),n=0;
n<m.length;
n++){
var t=g._soundById(m[n]);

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
},m=b._panner;
m?(m.coneInnerAngle=
g.coneInnerAngle,m.coneOuterAngle=g.coneOuterAngle,m.coneOuterGain=g.coneOuterGain,m.distanceModel=g.distanceModel,m.maxDistance=g.maxDistance,m.panningModel=g.panningModel,m.refDistance=g.refDistance,m.rolloffFactor=g.rolloffFactor):(b._pos||(b._pos=this._pos||[0,0,-0.5]),e(b,"spatial"))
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
}var m=this.prototype;
e=!0;

var n=new this;
e=!1;
for(var t in c)n[t]="function"==typeof c[t]&&"function"==typeof m[t]&&j.test(c[t])?function(b,c){
return function(){
var d=this.parent;
this.parent=m[b];
var e=c.apply(this,arguments);
this.parent=d;
return e
}
}(t,c[t]):c[t];
d.prototype=n;
d.prototype.constructor=d;
d.extend=b.ig.Class.extend;
d.inject=p;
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
this.height),d=this.width*b,e=this.height*b,j=ig.$new("canvas");
j.width=d;
j.height=e;
for(var l=j.getContext("2d"),p=l.getImageData(0,0,d,e),r=0;
r<e;
r++)for(var g=0;
g<d;
g++){
var m=4*(Math.floor(r/b)*this.width+Math.floor(g/b)),n=4*(r*d+g);
p.data[n]=c.data[m];
p.data[n+1]=c.data[m+1];
p.data[n+2]=c.data[m+2];
p.data[n+3]=c.data[m+3]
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
var r=ig.system.scale,g=Math.floor(e*r),m=Math.floor(j*r),n=l?-1:1,t=p?-1:1;
if(l||p)ig.system.context.save(),ig.system.context.scale(n,t);
ig.system.context.drawImage(this.data,Math.floor(d*e)%this.width*r,Math.floor(d*e/this.width)*j*r,g,m,ig.system.getDrawPos(b)*n-(l?g:0),ig.system.getDrawPos(c)*t-(p?m:0),g,m);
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
d&&(l.addEventListener("canplaythrough",function r(c){
l.removeEventListener("canplaythrough",r,!1);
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
},trace:function(b,c,j,l,p,r){
var g={
collision:{
x:!1,y:!1,slope:!1
},pos:{
x:b,y:c
},tile:{
x:0,y:0
}
},m=Math.ceil(Math.max(Math.abs(j),Math.abs(l))/this.tilesize);
if(1<m)for(var n=j/m,t=l/m,u=0;
u<m&&(n||t)&&!(this._traceStep(g,
b,c,n,t,p,r,j,l,u),b=g.pos.x,c=g.pos.y,g.collision.x&&(j=n=0),g.collision.y&&(l=t=0),g.collision.slope);
u++);
else this._traceStep(g,b,c,j,l,p,r,j,l,0);
return g
},_traceStep:function(b,c,j,l,p,r,g,m,n,t){
b.pos.x+=l;
b.pos.y+=p;
var u=0;
if(l){
var y=0<l?r:0,A=0>l?this.tilesize:0,u=Math.max(Math.floor(j/this.tilesize),0),C=Math.min(Math.ceil((j+g)/this.tilesize),this.height);
l=Math.floor((b.pos.x+y)/this.tilesize);
var F=Math.floor((c+y)/this.tilesize);
if(0<t||l==F||0>F||F>=this.width)F=-1;
if(0<=l&&l<this.width)for(var B=
u;
B<C&&!(-1!=F&&(u=this.data[B][F],1<u&&u<=this.lastSlope&&this._checkTileDef(b,u,c,j,m,n,r,g,F,B)));
B++)if(u=this.data[B][l],1==u||u>this.lastSlope||1<u&&this._checkTileDef(b,u,c,j,m,n,r,g,l,B)){
if(1<u&&u<=this.lastSlope&&b.collision.slope)break;
b.collision.x=!0;
b.tile.x=u;
c=b.pos.x=l*this.tilesize-y+A;
m=0;
break
}
}if(p){
y=0<p?g:0;
p=0>p?this.tilesize:0;
u=Math.max(Math.floor(b.pos.x/this.tilesize),0);
A=Math.min(Math.ceil((b.pos.x+r)/this.tilesize),this.width);
B=Math.floor((b.pos.y+y)/this.tilesize);

C=Math.floor((j+y)/this.tilesize);
if(0<t||B==C||0>C||C>=this.height)C=-1;
if(0<=B&&B<this.height)for(l=u;
l<A&&!(-1!=C&&(u=this.data[C][l],1<u&&u<=this.lastSlope&&this._checkTileDef(b,u,c,j,m,n,r,g,l,C)));
l++)if(u=this.data[B][l],1==u||u>this.lastSlope||1<u&&this._checkTileDef(b,u,c,j,m,n,r,g,l,B)){
if(1<u&&u<=this.lastSlope&&b.collision.slope)break;
b.collision.y=!0;
b.tile.y=u;
b.pos.y=B*this.tilesize-y+p;
break
}
}
},_checkTileDef:function(b,c,j,l,p,r,g,m,n,t){
var u=this.tiledef[c];
if(!u)return!1;
c=(u[2]-
u[0])*this.tilesize;
var y=(u[3]-u[1])*this.tilesize,A=u[4];
g=j+p+(0>y?g:0)-(n+u[0])*this.tilesize;
m=l+r+(0<c?m:0)-(t+u[1])*this.tilesize;
if(0<c*m-y*g){
if(0>p*-y+r*c)return A;
n=Math.sqrt(c*c+y*y);
t=y/n;
n=-c/n;
var C=g*t+m*n,u=t*C,C=n*C;
if(u*u+C*C>=p*p+r*r)return A||0.5>c*(m-r)-y*(g-p);
b.pos.x=j+p-u;
b.pos.y=l+r-C;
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
var j=d/this.tilesize/ig.system.scale+1,l=e/this.tilesize/ig.system.scale+1,p=b*this.chunkSize/ig.system.scale%this.tilesize,r=c*this.chunkSize/ig.system.scale%this.tilesize;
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
e++)for(var m=0;
m<l;
m++)if(e+b<this.width&&m+c<this.height){
var n=this.data[m+c][e+b];
n&&this.tiles.drawTile(e*this.tilesize-p,m*this.tilesize-r,n-1,this.tilesize)
}ig.system.context=d;
return g
},draw:function(){
this.tiles.loaded&&this.enabled&&(this.preRender?this.drawPreRendered():this.drawTiled())
},drawPreRendered:function(){
this.preRenderedChunks||this.preRenderMapToChunks();
var b=ig.system.getDrawPos(this.scroll.x),c=ig.system.getDrawPos(this.scroll.y);
if(this.repeat)var d=
this.width*this.tilesize*ig.system.scale,b=(b%d+d)%d,d=this.height*this.tilesize*ig.system.scale,c=(c%d+d)%d;
var d=Math.max(Math.floor(b/this.chunkSize),0),e=Math.max(Math.floor(c/this.chunkSize),0),j=Math.ceil((b+ig.system.realWidth)/this.chunkSize),l=Math.ceil((c+ig.system.realHeight)/this.chunkSize),p=this.preRenderedChunks[0].length,r=this.preRenderedChunks.length;
this.repeat||(j=Math.min(j,p),l=Math.min(l,r));
for(var g=0;
e<l;
e++){
for(var m=0,n=d;
n<j;
n++){
var t=this.preRenderedChunks[e%r][n%p],
u=-b+n*this.chunkSize-m,y=-c+e*this.chunkSize-g;
ig.system.context.drawImage(t,u,y);
ig.Image.drawCount++;
this.debugChunks&&(ig.system.context.strokeStyle="#f0f",ig.system.context.strokeRect(u,y,this.chunkSize,this.chunkSize));
this.repeat&&t.width<this.chunkSize&&u+t.width<ig.system.realWidth&&(m+=this.chunkSize-t.width,j++)
}this.repeat&&t.height<this.chunkSize&&y+t.height<ig.system.realHeight&&(g+=this.chunkSize-t.height,l++)
}
},drawTiled:function(){
for(var b=0,c=null,d=(this.scroll.x/this.tilesize).toInt(),
e=(this.scroll.y/this.tilesize).toInt(),j=this.scroll.x%this.tilesize,l=this.scroll.y%this.tilesize,p=-j-this.tilesize,j=ig.system.width+this.tilesize-j,r=ig.system.height+this.tilesize-l,g=-1,l=-l-this.tilesize;
l<r;
g++,l+=this.tilesize){
var m=g+e;
if(m>=this.height||0>m){
if(!this.repeat)continue;
m=(m%this.height+this.height)%this.height
}for(var n=-1,t=p;
t<j;
n++,t+=this.tilesize){
b=n+d;
if(b>=this.width||0>b){
if(!this.repeat)continue;
b=(b%this.width+this.width)%this.width
}if(b=this.data[m][b])(c=this.anims[b-
1])?c.draw(t,l):this.tiles.drawTile(t,l,b-1,this.tilesize)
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

},j=Math.floor(d.pos.y/this.cellSize),l=Math.floor((d.pos.x+d.size.x)/this.cellSize)+1,p=Math.floor((d.pos.y+d.size.y)/this.cellSize)+1,r=Math.floor(d.pos.x/this.cellSize);
r<l;
r++)for(var g=j;
g<p;
g++)if(b[r])if(b[r][g]){
for(var m=b[r][g],n=0;
n<m.length;
n++)d.touches(m[n])&&!e[m[n].id]&&(e[m[n].id]=!0,ig.Entity.checkPair(d,m[n]));
m.push(d)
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
if(ig.ua.mobile)var l=this.dynamicClickableEntityDivs[d].entity_pos_x,
p=this.dynamicClickableEntityDivs[d].entity_pos_y,j=this.dynamicClickableEntityDivs[d].width,e=this.dynamicClickableEntityDivs[d].height,r=Math.floor(l*this.scaleRatioMultiplier.x)+"px",p=Math.floor(p*this.scaleRatioMultiplier.y)+"px",j=Math.floor(j*this.scaleRatioMultiplier.x)+"px",c=Math.floor(e*this.scaleRatioMultiplier.y)+"px";
else var e=ig.domHandler.getElementById("#canvas"),e=ig.domHandler.getOffsets(e),r=e.left,g=e.top,l=this.dynamicClickableEntityDivs[d].entity_pos_x,p=this.dynamicClickableEntityDivs[d].entity_pos_y,
j=this.dynamicClickableEntityDivs[d].width,e=this.dynamicClickableEntityDivs[d].height,r=Math.floor(r+l*c)+"px",p=Math.floor(g+p*c)+"px",j=Math.floor(j*c)+"px",c=Math.floor(e*c)+"px";
ig.domHandler.css(b,{
"float":"left",position:"absolute",left:r,top:p,width:j,height:c,"z-index":3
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
(l=b):(c=navigator.userAgent.toLowerCase(),-1!=c.indexOf("safari")&&-1>=c.indexOf("chrome")&&(l=b));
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
},click:{
path:"media/audio/click"
},coin:{
path:"media/audio/coin"
},coin2:{
path:"media/audio/coin2"
},gameOver:{
path:"media/audio/game-over"
},hit:{
path:"media/audio/hit"
},shoot:{
path:"media/audio/shoot"
},star1:{
path:"media/audio/star1"
},
star2:{
path:"media/audio/star2"
},star3:{
path:"media/audio/star3"
},victory:{
path:"media/audio/victory"
},drop:{
path:"media/audio/drop"
}
},bgm:{
background:{
path:"media/audio/bgm",startOgg:0,endOgg:21.463,startMp3:0,endMp3:21.463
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
for(var l=b[j],p="undefined"!=typeof l.identifier?l.identifier:"undefined"!=typeof l.pointerId?l.pointerId:1,r=(l.clientX-e.left)/c,l=(l.clientY-e.top)/d,g=0;
g<this.touches.length;
++g)this.touches[g].identifier==p&&this.touches.splice(g,1);
this.touches.push({
x:r,y:l,identifier:p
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
splashDesktop:new ig.Image("media/graphics/splash/desktop/cover.jpg"),splashMobile:new ig.Image("media/graphics/splash/mobile/cover.jpg"),barEmpty:new ig.Image("media/graphics/splash/loading-bar-empty.png"),barFull:new ig.Image("media/graphics/splash/loading-bar-full.png"),init:function(b,c){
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
var b=ig.system.context,c=ig.system.scale,d,e;
ig.ua.mobile?(d=0.5*ig.system.width-103,e=330,this.splashMobile.draw(0,0)):(d=0.5*ig.system.width-103,e=330,this.splashDesktop.draw(0,0));
b.drawImage(this.barEmpty.data,d*c,e*c);
var j=this.barFull.width*this._drawStatus;
0>=j&&(j=0.1);
j>this.barFull.width&&(j=this.barFull.width);
b.drawImage(this.barFull.data,0,0,j,58,d*c,e*c,j,58);
b.font="1px myriadpro-bold";
b.textAlign="center";
b.textBaseline=
"middle";
b.fillStyle="white";
b.!1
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

},r=0,g=!1,m=!1,n=!1;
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
m=!0;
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
if(!m)return!1;
if(this.delay){
if(g.delta()<this.delay)return;
this.delay=0;
g.reset()
}if(this.paused||this.complete)return!1;
var c=(g.delta()+r)/this.duration,c=1<c?1:c,d=this.easing(c);
for(property in p)this.propUpdate(property,b,j,p,d);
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
ig.merge(c,l);
ig.merge(d,j);
ig.merge(j,c);
ig.merge(l,d);
for(property in l)this.initDelta(property,p,b,l);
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

ig.module("plugins.fake-storage").requires("impact.impact","plugins.impact-storage").defines(function(){
ig.FakeStorage=ig.Class.extend({
data:{

},supported:!1,convert:function(){
try{
return localStorage.setItem("testStorage","testStorage"),localStorage.removeItem("testStorage"),localStorageSupport="localStorage"in window&&null!==window.localStorage,new ig.Storage
}catch(b){
return this
}
},isSet:function(b){
return this.data[b]?!0:!1
},getInt:function(b){
return~~this.get(b)
},getFloat:function(b){
return parseFloat(this.get(b))
},
initUnset:function(b,c){
this.get(b)||this.set(b,c)
},setHighest:function(b,c){
c>this.getFloat(b)&&this.set(b,c)
},set:function(b,c){
this.data[b]=c
},get:function(b){
return this.data[b]
},getInt:function(b){
return this.data[b]?parseInt(this.data[b]):0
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

ig.module("game.entities.buttons.button").requires("impact.entity","impact.timer","plugins.handlers.size-handler").defines(function(){
EntityButton=ig.Entity.extend({
ignorePause:!0,type:ig.Entity.TYPE.B,gravityFactor:0,zIndex:4E4,init:function(b,c,d){
this.parent(b,c,d)
},update:function(){
this.parent();
this.checkClickOnPause()
},clicked:function(){
ig.soundHandler.sfxPlayer.play("click");
this.clickTimer=new ig.Timer(0.1)
},redirect:function(){

},checkClickOnPause:function(){
ig.game.paused&&this.ignorePause&&
this.checkOverlapWithPointer()&&ig.input.pressed("click")&&this.clicked()
},checkOverlapWithPointer:function(){
if(ig.ua.mobile)var b=ig.input.mouse.x/ig.sizeHandler.sizeRatio.x+ig.game.screen.x,c=ig.input.mouse.y/ig.sizeHandler.sizeRatio.y+ig.game.screen.y;
else b=ig.input.mouse.x+ig.game.screen.x,c=ig.input.mouse.y+ig.game.screen.y;
return b>this.pos.x+this.size.x||b<this.pos.x||c>this.pos.y+this.size.y||c<this.pos.y?!1:!0
},inButton:function(){
return ig.input.mouse.x+ig.game.screen.x>this.pos.x&&ig.input.mouse.x+
ig.game.screen.x<this.pos.x+this.size.x&&ig.input.mouse.y+ig.game.screen.y>this.pos.y&&ig.input.mouse.y+ig.game.screen.y<this.pos.y+this.size.y
},clicking:function(){

},idle:function(){

},released:function(){

},over:function(){

},leave:function(){

},releasedOutside:function(){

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
var p=Math.floor(this.pos.y*ig.sizeHandler.scaleRatioMultiplier.y)+"px",r=Math.floor(this.size.x*ig.sizeHandler.scaleRatioMultiplier.x)+"px";
d=Math.floor(this.size.y*ig.sizeHandler.scaleRatioMultiplier.y)+"px"
}else e=ig.domHandler.getElementById("#canvas"),e=ig.domHandler.getOffsets(e),p=e.top,e=Math.floor(e.left+this.pos.x*d)+"px",p=Math.floor(p+this.pos.y*d)+"px",r=Math.floor(this.size.x*
d)+"px",d=Math.floor(this.size.y*d)+"px";
ig.domHandler.css(j,{
"float":"left",position:"absolute",left:e,top:p,width:r,height:d,"z-index":3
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

ig.module("game.entities.buttons.button-more-games").requires("game.entities.buttons.button","plugins.clickable-div-layer").defines(function(){
EntityButtonMoreGames=EntityButton.extend({
type:ig.Entity.TYPE.A,gravityFactor:0,animSheet:new ig.AnimationSheet("media/graphics/sprites/btn-more-games.png",151,48),logo:new ig.AnimationSheet("media/graphics/sprites/btn-more-games.png",151,48),size:{
x:151,y:48
},zIndex:750,clickableLayer:null,link:null,newWindow:!1,div_layer_name:"more-games",name:"moregames",
init:function(b,c,d){
this.parent(b,c,d);
this.addAnim("idle",1,[0]);
ig.global.wm||(this.div_layer_name=d.div_layer_name?d.div_layer_name:"more-games",_SETTINGS.MoreGames.Enabled?(this.anims.idle=new ig.Animation(this.logo,0,[0],!0),this.currentAnim=this.anims.idle,_SETTINGS.MoreGames.Link&&(this.link=_SETTINGS.MoreGames.Link),_SETTINGS.MoreGames.NewWindow&&(this.newWindow=_SETTINGS.MoreGames.NewWindow),this.clickableLayer=new ClickableDivLayer(this)):this.kill())
},show:function(){
var b=ig.domHandler.getElementById("#"+
this.div_layer_name);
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
checkAgainst:ig.Entity.TYPE.BOTH,isFirstPressed:!1,isPressed:!1,isReleased:!1,isHovering:!1,hoveringItem:null,objectArray:[],clickedObjectList:[],ignorePause:!0,zIndex:5E4,check:function(b){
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
var b=ig.$new("link");
b.rel="stylesheet";
b.type="text/css";
b.href=ig.prefix+"lib/impact/debug/debug.css";

ig.$("body")[0].appendChild(b);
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
window.console&&window.console.log&&
window.console.assert&&(ig.log=console.log.bind?console.log.bind(console):console.log,ig.assert=console.assert.bind?console.assert.bind(console):console.assert);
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
}this.panels[c.name]=c;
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
this.panelMenu.insertBefore(b,
j);
e=!0;
break
}
}e||this.panelMenu.appendChild(b)
},showPanel:function(b){
this.togglePanel(this.panels[b])
},togglePanel:function(b){
b!=this.activePanel&&this.activePanel&&(this.activePanel.toggle(!1),this.activePanel.menuItem.className="ig_debug_menu_item",this.activePanel=null);
var c="block"!=b.container.style.display;
b.toggle(c);
b.menuItem.className="ig_debug_menu_item"+(c?" active":"");
c&&(this.activePanel=b)
},ready:function(){
for(var b in this.panels)this.panels[b].ready()
},beforeRun:function(){
var b=
Date.now();
this.debugTickAvg=0.8*this.debugTickAvg+0.2*(b-this.debugRealTime);
this.debugRealTime=b;
this.activePanel&&this.activePanel.beforeRun()
},afterRun:function(){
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
active:!1,container:null,options:[],panels:[],label:"",name:"",init:function(b,c){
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

},
beforeRun:function(){

},afterRun:function(){

}
});
ig.DebugOption=ig.Class.extend({
name:"",labelName:"",className:"ig_debug_option",label:null,mark:null,container:null,active:!1,colors:{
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
l=j.getContext("2d"),p=c.tiles.width*e,r=c.tiles.height*e,g=p/c.tilesize,m=r/c.tilesize;
j.width=g;
j.height=m;
l.drawImage(c.tiles.data,0,0,p,r,0,0,g,m);
l=ig.$new("canvas");
l.width=c.width*e;
l.height=c.height*e;
m=l.getContext("2d");
ig.game.clearColor&&(m.fillStyle=ig.game.clearColor,m.fillRect(0,0,p,r));
for(r=p=0;
r<c.width;
r++)for(var n=0;
n<c.height;
n++)(p=c.data[n][r])&&m.drawImage(j,Math.floor((p-1)*e%g),Math.floor((p-1)*e/g)*e,e,e,r*e,n*e,e,e);
j=ig.$new("div");
j.className="ig_debug_map_container";

j.style.width=c.width*e+"px";
j.style.height=c.height*e+"px";
g=ig.$new("div");
g.className="ig_debug_map_screen";
g.style.width=ig.system.width/c.tilesize*e-2+"px";
g.style.height=ig.system.height/c.tilesize*e-2+"px";
this.mapScreens[d]=g;
j.appendChild(l);
j.appendChild(g);
b.container.appendChild(j)
},afterRun:function(){
for(var b=ig.system.scale,c=0;
c<this.maps.length;
c++){
var d=this.maps[c],e=this.mapScreens[c];
if(d&&e){
var j=d.scroll.x/d.tilesize,l=d.scroll.y/d.tilesize;
d.repeat&&(j%=d.width,l%=d.height);

e.style.left=j*b+"px";
e.style.top=l*b+"px"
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
var l=ig.$new("span");
l.className="ig_debug_legend";
l.appendChild(e);
l.appendChild(document.createTextNode(c+" ("));
l.appendChild(j);
l.appendChild(document.createTextNode("ms)"));
this.container.appendChild(l);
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

ig.module("game.entities.buttons.button-pause").requires("game.entities.buttons.button").defines(function(){
EntityButtonPause=EntityButton.extend({
size:{
x:40,y:40
},ignorePause:!1,animSheet:new ig.AnimationSheet("media/graphics/sprites/buttons/button-pause.png",40,40),init:function(b,c,d){
this.parent(b,c,d);
this.addAnim("up",1,[0]);
this.addAnim("down",1,[1])
},update:function(){
this.parent();
this.currentAnim=this.clickTimer&&0>this.clickTimer.delta()?this.anims.down:this.anims.up;
this.clickTimer&&0.1<
this.clickTimer.delta()&&(this.currentAnim=this.anims.up,this.clickTimer=null,this.redirect())
},redirect:function(){
ig.game.pauseClick()
}
})
});
ig.baked=!0;

ig.module("game.entities.buttons.button-music").requires("game.entities.buttons.button").defines(function(){
EntityButtonMusic=EntityButton.extend({
size:{
x:40,y:40
},ignorePause:!1,animSheet:new ig.AnimationSheet("media/graphics/sprites/buttons/button-music.png",40,40),init:function(b,c,d){
this.parent(b,c,d);
this.addAnim("open",1,[0]);
this.addAnim("close",1,[1]);
this.cdTimer=new ig.Timer;
ig.game.muted&&(this.currentAnim=this.anims.close)
},update:function(){
this.parent()
},clicked:function(){
0>this.cdTimer.delta()||
(ig.game.muted=!ig.game.muted,ig.game.muted?(ig.log("mute"),ig.soundHandler.muteAll(!0),ig.game.storage.set("mysweetadventure-music",0),this.currentAnim=this.anims.close):(ig.log("unmute"),ig.soundHandler.unmuteAll(!0),ig.game.storage.set("mysweetadventure-music",1),this.currentAnim=this.anims.open),this.cdTimer.set(0.5))
}
})
});
ig.baked=!0;

ig.module("game.entities.player").requires("impact.entity","impact.debug.debug","impact.timer","game.entities.buttons.button-pause","game.entities.buttons.button-music").defines(function(){
EntityPlayer=ig.Entity.extend({
size:{
x:40,y:41
},offset:{
x:0,y:11
},type:ig.Entity.TYPE.A,checkAgainst:ig.Entity.TYPE.B,collides:ig.Entity.COLLIDES.PASSIVE,health:3,animSheet:new ig.AnimationSheet("media/graphics/sprites/player/player.png",40,53),speed:0,isRight:!0,isStart:!1,damaged:!1,invulnerable:!1,invulTimer:new ig.Timer,
equipped:!1,onMovePlatform:!1,myGun:null,zIndex:100,freezeTimer:new ig.Timer,pressTimer:new ig.Timer,turnTimer:new ig.Timer,maxVel:{
x:1E4,y:1E4
},init:function(b,c,d){
this.parent(b,c,d);
this.addAnim("idle",1,[0]);
this.addAnim("walk",0.1,[0,1,2,3,4,5]);
this.addAnim("run",0.05,[0,1,2,3,4,5,7,8,9,10,11]);
this.addAnim("hurt",0.05,[6,16]);
this.addAnim("invulnerableWalk",0.1,[0,16,1,16,2,16,3,16,4,16,5,16]);
this.addAnim("invulnerableRun",0.05,[0,1,16,2,3,16,4,5,16,6,7,16,8,9,16,10,11,16]);
this.pressTimer.pause()
},
update:function(){
this.parent();
this.currentAnim.flip.x=!this.isRight;
0>this.pos.x&&(this.pos.x=0);
930<this.pos.x&&(this.pos.x=930);
if(this.deadTimer&&0<this.deadTimer.delta())ig.soundHandler.sfxPlayer.play("gameOver"),ig.game.playerDead();
else if(this.damaged)this.vel.x+=this.isRight?1:-1,this.deadTimer&&-0.5<this.deadTimer.delta()&&(this.vel.x=0),100<=this.vel.y&&(this.damaged=!1,this.invulnerable=!0,this.currentAnim=this.anims.invulnerableWalk,this.invulTimer.set(2));
else if(!this.dead){
this.invulnerable&&
0<this.invulTimer.delta()&&(this.invulnerable=!1,this.currentAnim=this.currentAnim==this.anims.invulnerableWalk?this.anims.walk:this.anims.run);
ig.input.pressed("click")&&!this.clickedButton()&&this.pressTimer.set(0);
0.5<this.pressTimer.delta()&&this.isStart&&(this.speed=200,this.currentAnim=this.invulnerable?this.anims.invulnerableRun:this.anims.walk);
ig.input.released("click")&&!this.clickedButton()&&((0.7>=this.pressTimer.delta()||!this.isStart)&&this.changeDirection(),this.currentAnim=this.invulnerable?
this.anims.invulnerableWalk:this.anims.walk,this.isStart=!0,this.speed=100,this.pressTimer.set(0),this.pressTimer.pause());
0!==this.vel.y&&!this.onMovePlatform?(this.vel.y=200,this.vel.x=0):this.vel.x=this.speed*(this.isRight?1:-1);
this.onMovePlatform=!1;
if(this.equipped){
var b=ig.game.getEntitiesByType("EntityEnemy");
if(b)for(var c=0;
c<b.length;
c++)if(!b[c].isBat&&this.myGun){
var d=this.myGun.pos.y-b[c].pos.y-3,e=this.pos.x-b[c].pos.x;
this.myGun&&10>=d&&(-10<=d&&-300<=e&&300>=e&&b[c].pos.x>this.pos.x==
this.isRight&&!b[c].dead&&this.isRight!=this.myGun.currentAnim.flip.x&&0<this.freezeTimer.delta())&&this.myGun.fire(this.isRight)
}
}ig.game.showingTut&&(this.vel.x=0,this.vel.y=0,this.currentAnim=this.anims.idle)
}
},changeDirection:function(){
!this.damaged&&!(0>this.freezeTimer.delta())&&this.isStart&&(this.isRight=!this.isRight,this.currentAnim.flip.x=!this.isRight)
},receiveDamage:function(b,c){
!this.damaged&&!this.invulnerable&&(this.damaged=!0,this.health-=b,this.speed=100,this.pressTimer.set(0),
this.pressTimer.pause(),ig.soundHandler.sfxPlayer.play("hit"),this.equipped&&this.myGun.drop(),this.currentAnim=this.anims.hurt,ig.game.displayLife(this.health),0<this.health?(this.vel.x=150*("left"==c?1:-1),this.vel.y=-150,this.isRight!=("left"==c)&&this.changeDirection()):(this.speed=0,this.dead=!0,this.vel.x=75*("left"==c?1:-1),this.vel.y=-75,this.isRight!=("left"==c)&&this.changeDirection(),this.deadTimer=new ig.Timer(1)))
},check:function(b){
"move-platform"==b.name&&(this.onMovePlatform=!0,this.vel.x=
(this.isRight?1:-1)*this.speed-0.5*b.vel.x);
"wall"==b.name&&(this.touchingWall=!0)
},clickedButton:function(){
var b=ig.game.getEntitiesByType(EntityButtonPause)[0],c=ig.game.getEntitiesByType(EntityButtonMusic)[0],d,e;
b&&c?(d=b.pos.x,e=b.pos.y,b=c.pos.x+c.size.x,c=c.pos.y+c.size.y):(d=750,e=0,b=960,c=70);
return ig.input.mouse.x>d&&ig.input.mouse.x<b&&ig.input.mouse.y<c&&ig.input.mouse.y>e?!0:!1
}
})
});
ig.baked=!0;

ig.module("game.entities.enemy").requires("impact.entity","impact.debug.debug","impact.timer","game.entities.player").defines(function(){
EntityEnemy=ig.Entity.extend({
size:{
x:56,y:28
},type:ig.Entity.TYPE.B,coolDownTimer:null,collides:ig.Entity.COLLIDES.PASSIVE,checkAgainst:ig.Entity.TYPE.A,isBat:!1,animSheet:new ig.AnimationSheet("media/graphics/sprites/enemies/slime.png",56,28),speed:50,dead:!1,isLeft:!0,name:"enemy",zIndex:300,reviveTimer:null,maxVel:{
x:1E4,y:1E4
},init:function(b,c,d){
this.parent(b,
c,d);
this.addAnim("walk",0.5,[0,1]);
this.addAnim("run",0.2,[0,1]);
this.addAnim("dead",1,[2]);
this.addAnim("idle",1,[0]);
this.coolDownTimer=new ig.Timer(0);
this.reviveTimer=new ig.Timer;
0.5<=Math.random()&&(this.isLeft=!1)
},update:function(){
this.parent();
this.currentAnim.flip.x=!this.isLeft;
this.vel.x=ig.game.showingTut?0:this.speed*(this.isLeft?-1:1)
},check:function(b){
!this.dead&&0<this.coolDownTimer.delta()&&(b.receiveDamage(1,this.pos.x<b.pos.x?"left":"right"),this.coolDownTimer.set(0.1))
},changeDirection:function(){
this.isLeft=
!this.isLeft;
this.currentAnim.flip.x=!this.isLeft
},died:function(){
this.dead||(this.dead=!0,this.currentAnim=this.anims.dead,this.reviveTimer.set(5))
}
})
});
ig.baked=!0;

ig.module("game.entities.coin").requires("impact.entity").defines(function(){
EntityCoin=ig.Entity.extend({
size:{
x:35,y:22
},offset:{
x:0,y:6
},type:ig.Entity.TYPE.B,checkAgainst:ig.Entity.TYPE.A,gravityFactor:0,collected:!1,animSheet:new ig.AnimationSheet("media/graphics/sprites/items/gem.png",35,35),init:function(b,c,d){
this.parent(b,c,d);
this.addAnim("idle",1,[0])
},update:function(){
this.parent();
this.collected&&(this.pos.y-=0.5,this.currentAnim.alpha-=0.01);
0.1>=this.currentAnim.alpha&&this.kill()
},
check:function(){
this.collected||(ig.soundHandler.sfxPlayer.play(0.5<Math.random()?"coin":"coin2"),this.collected=!0)
}
})
});
ig.baked=!0;

ig.module("game.entities.wall").requires("impact.entity","impact.timer").defines(function(){
EntityWall=ig.Entity.extend({
size:{
x:24,y:24
},_wmDrawBox:!0,_wmScalable:!0,cdTimer:new ig.Timer(0.05),type:ig.Entity.TYPE.B,collides:ig.Entity.COLLIDES.FIXED,checkAgainst:ig.Entity.TYPE.A,gravityFactor:0,name:"wall",init:function(b,c,d){
this.parent(b,c,d)
},update:function(){
this.parent()
},check:function(b){
0<this.cdTimer.delta()&&(b.changeDirection(),b.turnTimer.set(0.25),this.cdTimer.reset())
}
})
});

ig.baked=!0;
ig.module("game.entities.spawn-point").requires("impact.entity","game.entities.player").defines(function(){
EntitySpawnPoint=ig.Entity.extend({
size:{
x:24,y:24
},_wmDrawBox:!0,_wmScalable:!0,init:function(b,c,d){
this.parent(b,c,d);
ig.global.wm||ig.game.spawnEntity("EntityPlayer",this.pos.x,this.pos.y)
}
})
});
ig.baked=!0;

ig.module("game.entities.spikes").requires("impact.entity","impact.timer").defines(function(){
EntitySpikes=ig.Entity.extend({
size:{
x:50,y:25
},type:ig.Entity.TYPE.B,checkAgainst:ig.Entity.TYPE.A,coolDownTimer:new ig.Timer(0),animSheet:new ig.AnimationSheet("media/graphics/sprites/items/spikes.png",50,25),init:function(b,c,d){
this.parent(b,c,d);
this.addAnim("idle",1,[0])
},update:function(){
this.parent()
},check:function(b){
this.parent();
0<this.coolDownTimer.delta()&&(b.receiveDamage(1,this.pos.x<b.pos.x?
"left":"right"),this.coolDownTimer.set(0.1))
}
})
});
ig.baked=!0;

ig.module("game.entities.edge").requires("impact.entity","impact.timer","impact.debug.debug").defines(function(){
EntityEdge=ig.Entity.extend({
size:{
x:24,y:24
},_wmDrawBox:!0,_wmScalable:!0,cdTimer:null,type:ig.Entity.TYPE.B,collides:ig.Entity.COLLIDES.PASSIVE,checkAgainst:ig.Entity.TYPE.B,gravityFactor:0,init:function(b,c,d){
this.parent(b,c,d);
this.cdTimer=new ig.Timer
},update:function(){
this.parent()
},check:function(b){
"enemy"==b.name&&(0<this.cdTimer.delta()&&b.changeDirection(),this.cdTimer.set(0.05))
}
})
});

ig.baked=!0;

ig.module("game.entities.bullet").requires("impact.entity","impact.timer","game.entities.player").defines(function(){
EntityBullet=ig.Entity.extend({
size:{
x:30,y:12
},offset:{
x:0,y:0
},checkAgainst:ig.Entity.TYPE.B,gravityFactor:0,isRight:!1,maxVel:{
x:1E4,y:1E4
},speed:300,animSheet:new ig.AnimationSheet("media/graphics/sprites/items/bullet.png",30,12),init:function(b,c,d){
this.parent(b,c,d);
this.addAnim("idle",1,[0])
},update:function(){
this.parent();
this.vel.x=this.speed*(this.isRight?1:-1)
},check:function(b){
this.parent();

"enemy"==b.name&&b.currentAnim!=b.anims.dead&&(b.died(),this.kill())
}
})
});
ig.baked=!0;

ig.module("game.entities.gun").requires("impact.entity","impact.timer","game.entities.player","game.entities.bullet").defines(function(){
EntityGun=ig.Entity.extend({
size:{
x:25,y:15
},offset:{
x:0,y:7.5
},type:ig.Entity.TYPE.B,checkAgainst:ig.Entity.TYPE.A,taken:!1,dropping:!1,bullet:3,zIndex:150,gravityFactor:0,cdTimer:new ig.Timer,animSheet:new ig.AnimationSheet("media/graphics/sprites/items/gun.png",25,25),init:function(b,c,d){
this.parent(b,c,d);
this.addAnim("idle",1,[0])
},update:function(){
this.parent();

var b=ig.game.getEntitiesByType("EntityPlayer")[0];
this.dropping?(this.currentAnim.alpha-=0.01,0.1>=this.currentAnim.alpha&&this.kill()):b&&this.taken&&(b.isRight?(this.currentAnim.flip.x=!1,this.pos.x=b.pos.x+32):(this.currentAnim.flip.x=!0,this.pos.x=b.pos.x-18),this.pos.y=b.pos.y+16)
},check:function(b){
this.parent();
!b.equipped&&!this.dropping&&(this.taken=!0,b.equipped=!0,b.myGun=this)
},fire:function(b){
if(!ig.global.wm&&!(0>this.cdTimer.delta()||ig.game.getEntitiesByType(EntityBullet)[0])){
var c=
ig.game.getEntitiesByType(EntityBullet)[0];
c||(ig.soundHandler.sfxPlayer.play("shoot"),c=b?ig.game.spawnEntity("EntityBullet",this.pos.x+15,this.pos.y-2):ig.game.spawnEntity("EntityBullet",this.pos.x-15,this.pos.y-2),c.isRight=b,this.cdTimer.set(0),this.bullet--,0>=this.bullet&&this.drop())
}
},drop:function(){
var b=ig.game.getEntitiesByType("EntityPlayer")[0];
b&&(b.equipped=!1,b.myGun=null);
this.vel.y=10;
this.dropping=!0
}
})
});
ig.baked=!0;

ig.module("game.entities.door").requires("impact.entity","impact.timer").defines(function(){
EntityDoor=ig.Entity.extend({
size:{
x:17,y:80
},offset:{
x:17,y:0
},checkAgainst:ig.Entity.TYPE.A,gravityFactor:0,animSheet:new ig.AnimationSheet("media/graphics/sprites/items/door.png",51,80),init:function(b,c,d){
this.parent(b,c,d);
this.addAnim("idle",1,[0])
},update:function(){
this.parent()
},check:function(){
this.parent();
ig.game.levelCompleted()
}
})
});
ig.baked=!0;

ig.module("game.entities.door-final").requires("impact.entity","impact.timer").defines(function(){
EntityDoorFinal=ig.Entity.extend({
size:{
x:17,y:80
},offset:{
x:17,y:0
},checkAgainst:ig.Entity.TYPE.A,gravityFactor:0,animSheet:new ig.AnimationSheet("media/graphics/sprites/items/door-final.png",51,80),init:function(b,c,d){
this.parent(b,c,d);
this.addAnim("idle",1,[0])
},update:function(){
this.parent()
},check:function(){
this.parent();
this.num&&ig.game.loadFinalLevel(this.num)
}
})
});
ig.baked=!0;

ig.module("game.entities.weak-platform").requires("impact.entity","impact.timer","impact.map").defines(function(){
EntityWeakPlatform=ig.Entity.extend({
size:{
x:30,y:40
},offset:{
x:0,y:-15
},checkAgainst:ig.Entity.TYPE.A,gravityFactor:0,dropping:!1,dropTimer:null,animSheet:new ig.AnimationSheet("media/graphics/sprites/items/weak-platform.png",30,18),init:function(b,c,d){
this.parent(b,c,d);
this.addAnim("idle",1,[0]);
this.dropTimer=new ig.Timer
},update:function(){
this.parent();
this.dropping&&0<this.dropTimer.delta()&&
(this.currentAnim.alpha-=0.01);
0.5>=this.currentAnim.alpha&&(ig.game.collisionMap.setTile(this.pos.x,this.pos.y+20,0),ig.game.weakPos.push([this.pos.x,this.pos.y+20]),this.kill())
},check:function(){
this.parent();
this.dropping||(this.dropping=!0,this.dropTimer.set(0.5))
}
})
});
ig.baked=!0;

ig.module("game.entities.move-platform").requires("impact.entity","impact.timer").defines(function(){
EntityMovePlatform=ig.Entity.extend({
size:{
x:90,y:18
},checkAgainst:ig.Entity.TYPE.A,collides:ig.Entity.COLLIDES.FIXED,type:ig.Entity.TYPE.B,isRight:!0,gravityFactor:0,speed:120,turnTimer:null,name:"move-platform",animSheet:new ig.AnimationSheet("media/graphics/sprites/items/move-platform.png",90,18),init:function(b,c,d){
this.parent(b,c,d);
this.addAnim("idle",1,[0]);
0.5<=Math.random()&&(this.isRight=
!1)
},update:function(){
this.parent();
this.turnTimer||(this.vel.x=this.isRight?this.speed:-1*this.speed);
this.leftBorder&&!this.turnTimer&&(!this.isRight&&this.pos.x<=this.leftBorder)&&(this.turnTimer=new ig.Timer(2),this.vel.x=0);
this.rightBorder&&!this.turnTimer&&(this.isRight&&this.pos.x>=this.rightBorder)&&(this.turnTimer=new ig.Timer(2),this.vel.x=0);
this.turnTimer&&0<this.turnTimer.delta()&&(this.isRight=!this.isRight,this.turnTimer=void 0)
},check:function(b){
this.parent();
b.onMovePlatform=!0
}
})
});

ig.baked=!0;
ig.module("game.entities.life").requires("impact.entity","impact.timer","impact.debug.debug").defines(function(){
EntityLife=ig.Entity.extend({
origin:{
x:0,y:0
},animSheet:new ig.AnimationSheet("media/graphics/sprites/life.png",25,21),gravityFactor:0,zIndex:300,init:function(b,c,d){
this.parent(b,c,d);
this.addAnim("full",1,[0]);
this.addAnim("empty",1,[1]);
this.pos.x+=ig.game.screen.x;
this.pos.y+=ig.game.screen.y;
this.origin.x=this.pos.x;
this.origin.y=this.pos.y
},update:function(){
this.parent()
}
})
});

ig.baked=!0;

ig.module("game.entities.gem-board").requires("impact.entity","impact.timer","impact.debug.debug","game.entities.coin").defines(function(){
EntityGemBoard=ig.Entity.extend({
origin:{
x:0,y:0
},animSheet:new ig.AnimationSheet("media/graphics/sprites/board/board-gem.png",87,48),gravityFactor:0,zIndex:300,init:function(b,c,d){
this.parent(b,c,d);
this.addAnim("idle",1,[0]);
this.origin.x=this.pos.x;
this.origin.y=this.pos.y
},update:function(){
this.parent()
},draw:function(){
this.parent();
var b=ig.game.coinsAmt;
if(!ig.global.wm){
for(var c=
b,d=ig.game.getEntitiesByType(EntityCoin),e=0;
e<d.length;
e++)d[e].collected||c--;
d=ig.system.context;
d.font="20px myriadpro-bold";
d.textAlign="center";
d.textBaseline="middle";
d.fillStyle="white";
d.fillText(""+c+"/"+b,this.origin.x+50,this.origin.y+26)
}
}
})
});
ig.baked=!0;

ig.module("game.entities.buttons.button-play").requires("game.entities.buttons.button").defines(function(){
EntityButtonPlay=EntityButton.extend({
size:{
x:69,y:69
},pausing:!1,animSheet:new ig.AnimationSheet("media/graphics/sprites/buttons/button-play.png",69,69),init:function(b,c,d){
this.parent(b,c,d);
this.addAnim("up",1,[0]);
this.addAnim("down",1,[1]);
this.addAnim("dark",1,[2]);
this.pausing=ig.game.pausing?!0:!1;
this.tweenIn()
},update:function(){
this.parent();
this.disable?this.currentAnim=this.anims.dark:
(this.currentAnim=this.clickTimer&&0>this.clickTimer.delta()?this.anims.down:this.anims.up,this.clickTimer&&0.1<this.clickTimer.delta()&&(this.currentAnim=this.anims.up,this.clickTimer=null,this.redirect()))
},clicked:function(){
this.disable||this.parent()
},redirect:function(){
this.pausing?ig.game.dePauseClick():ig.game.loadGameLevel(ig.game.director.currentLevel+1)
},tweenIn:function(){
ig.global.wm||this.tween({
pos:{
y:(this.pausing?245:315)+ig.game.screen.y
}
},1,{
onComplete:function(){

}.bind(this),
easing:ig.Tween.Easing.Elastic.EaseOut,delay:0
}).start()
},tweenOut:function(){
ig.global.wm||this.tween({
pos:{
y:-400
}
},0.6,{
onComplete:function(){
this.kill()
}.bind(this),easing:ig.Tween.Easing.Quadratic.EaseOut,delay:0
}).start()
}
})
});
ig.baked=!0;

ig.module("game.entities.buttons.button-home").requires("game.entities.buttons.button").defines(function(){
EntityButtonHome=EntityButton.extend({
size:{
x:69,y:69
},pausing:!1,animSheet:new ig.AnimationSheet("media/graphics/sprites/buttons/button-home.png",69,69),init:function(b,c,d){
this.parent(b,c,d);
this.addAnim("up",1,[0]);
this.addAnim("down",1,[1]);
this.pausing=ig.game.pausing?!0:!1;
this.tweenIn()
},update:function(){
this.parent();
this.currentAnim=this.clickTimer&&0>this.clickTimer.delta()?this.anims.down:
this.anims.up;
this.clickTimer&&0.1<this.clickTimer.delta()&&(this.currentAnim=this.anims.up,this.clickTimer=null,this.redirect())
},redirect:function(){
ig.game.finalEquip=!1;
ig.game.loadGameLevel(ig.game.menuNum)
},tweenIn:function(){
ig.global.wm||this.tween({
pos:{
y:(this.pausing?245:315)+ig.game.screen.y
}
},1,{
onComplete:function(){

}.bind(this),easing:ig.Tween.Easing.Elastic.EaseOut,delay:0
}).start()
},tweenOut:function(){
ig.global.wm||this.tween({
pos:{
y:-400
}
},0.6,{
onComplete:function(){
this.kill()
}.bind(this),
easing:ig.Tween.Easing.Quadratic.EaseOut,delay:0
}).start()
}
})
});
ig.baked=!0;

ig.module("game.entities.buttons.button-level").requires("impact.entity","game.entities.buttons.button").defines(function(){
EntityButtonLevel=EntityButton.extend({
size:{
x:92,y:93
},gravityFactor:0,ignorePause:!0,animSheet:new ig.AnimationSheet("media/graphics/sprites/buttons/button-level.png",92,93),init:function(b,c,d){
this.parent(b,c,d);
this.addAnim("star0",1,[0]);
this.addAnim("star1",1,[1]);
this.addAnim("star2",1,[2]);
this.addAnim("star3",1,[3]);
this.addAnim("lock",1,[4]);
(1==this.tweening||2==
this.tweening)&&this.tweenIn()
},update:function(){
this.parent();
if(this.starNum)switch(this.starNum){
case 0:this.currentAnim=this.anims.star0;
break;
case 1:this.currentAnim=this.anims.star1;
break;
case 2:this.currentAnim=this.anims.star2;
break;
case 3:this.currentAnim=this.anims.star3;
break;
case -1:this.currentAnim=this.anims.lock
}this.clickTimer&&this.clickTimer.delta();
this.clickTimer&&0.1<this.clickTimer.delta()&&(this.clickTimer=null,this.redirect())
},clicked:function(){
this.currentAnim!=this.anims.lock&&
this.parent()
},redirect:function(){
this.parent();
ig.game.loadGameLevel(this.num+ig.game.levelSelectNum)
},draw:function(){
this.parent();
if(!(ig.global.wm||this.currentAnim==this.anims.lock)){
var b=ig.system.context;
b.font="33px myriadpro-bold";
b.textAlign="center";
b.textBaseline="middle";
b.fillStyle="brown";
b.fillText(""+this.num,this.pos.x+45+ig.game.screen.x,this.pos.y+30-ig.game.screen.y)
}
},tweenIn:function(){
ig.global.wm||this.tween({
pos:{
y:1==this.tweening?200:300
}
},1,{
onComplete:function(){

}.bind(this),
easing:ig.Tween.Easing.Elastic.EaseOut,delay:0
}).start()
},tweenOut:function(){
ig.global.wm||this.tween({
pos:{
y:-800
}
},0.6,{
onComplete:function(){
this.kill()
}.bind(this),easing:ig.Tween.Easing.Quadratic.EaseOut,delay:0
}).start()
}
})
});
ig.baked=!0;

ig.module("game.entities.buttons.button-menu-play").requires("impact.entity","game.entities.buttons.button").defines(function(){
EntityButtonMenuPlay=EntityButton.extend({
size:{
x:160,y:160
},ignorePause:!0,animSheet:new ig.AnimationSheet("media/graphics/sprites/buttons/button-menu-play.png",160,160),init:function(b,c,d){
this.parent(b,c,d);
this.addAnim("up",1,[0]);
this.addAnim("down",1,[1])
},update:function(){
this.parent();
this.currentAnim=this.clickTimer&&0>this.clickTimer.delta()?this.anims.down:this.anims.up;

this.clickTimer&&0.1<this.clickTimer.delta()&&(this.currentAnim=this.anims.up,this.clickTimer=null,this.redirect())
},clicked:function(){
this.parent()
},redirect:function(){
this.parent();
ig.game.loadGameLevel(ig.game.levelSelectNum)
}
})
});
ig.baked=!0;

ig.module("game.entities.buttons.button-retry").requires("game.entities.buttons.button").defines(function(){
EntityButtonRetry=EntityButton.extend({
size:{
x:69,y:69
},ignorePause:!0,pausing:!1,animSheet:new ig.AnimationSheet("media/graphics/sprites/buttons/button-retry.png",69,69),init:function(b,c,d){
this.parent(b,c,d);
this.addAnim("up",1,[0]);
this.addAnim("down",1,[1]);
this.pausing=ig.game.pausing?!0:!1;
this.tweenIn()
},update:function(){
this.parent();
this.clickTimer&&0>this.clickTimer.delta()&&(this.currentAnim=
this.anims.down);
this.clickTimer&&0.1<this.clickTimer.delta()&&(this.currentAnim=this.anims.up,this.clickTimer=null,this.redirect())
},redirect:function(){
ig.game.loadGameLevel(ig.game.director.currentLevel)
},tweenIn:function(){
ig.global.wm||this.tween({
pos:{
y:(this.pausing?245:315)+ig.game.screen.y
}
},1,{
onComplete:function(){

}.bind(this),easing:ig.Tween.Easing.Elastic.EaseOut,delay:0
}).start()
},tweenOut:function(){
ig.global.wm||this.tween({
pos:{
y:-400
}
},0.6,{
onComplete:function(){
this.kill()
}.bind(this),
easing:ig.Tween.Easing.Quadratic.EaseOut,delay:0
}).start()
},inButton:function(){
return ig.input.mouse.x+ig.game.screen.x>this.pos.x&&ig.input.mouse.x+ig.game.screen.x<this.pos.x+this.size.x&&ig.input.mouse.y+ig.game.screen.y>this.pos.y&&ig.input.mouse.y+ig.game.screen.y<this.pos.y+this.size.y
}
})
});
ig.baked=!0;

ig.module("game.entities.buttons.button-level-select-right").requires("impact.entity","game.entities.buttons.button").defines(function(){
EntityButtonLevelSelectRight=EntityButton.extend({
size:{
x:54,y:54
},ignorePause:!0,disable:!1,animSheet:new ig.AnimationSheet("media/graphics/sprites/buttons/button-level-select-right.png",54,54),init:function(b,c,d){
this.parent(b,c,d);
this.addAnim("up",1,[0]);
this.addAnim("down",1,[1]);
this.addAnim("disable",1,[2]);
this.tweenIn()
},update:function(){
this.parent();

"right"==ig.game.levelPage?this.currentAnim=this.anims.disable:(this.currentAnim=this.clickTimer&&0>this.clickTimer.delta()?this.anims.down:this.anims.up,this.clickTimer&&0.1<this.clickTimer.delta()&&(this.currentAnim=this.anims.up,this.redirect(),this.clickTimer=null))
},clicked:function(){
this.currentAnim!=this.anims.disable&&this.parent()
},redirect:function(){
this.parent();
ig.game.changeLevelPage("right")
},tweenIn:function(){
ig.global.wm||this.tween({
pos:{
y:264
}
},1,{
onComplete:function(){

}.bind(this),
easing:ig.Tween.Easing.Elastic.EaseOut,delay:0
}).start()
},tweenOut:function(){
ig.global.wm||this.tween({
pos:{
y:-800
}
},0.6,{
onComplete:function(){
this.kill()
}.bind(this),easing:ig.Tween.Easing.Quadratic.EaseOut,delay:0
}).start()
}
})
});
ig.baked=!0;

ig.module("game.entities.buttons.button-home-small").requires("game.entities.buttons.button").defines(function(){
EntityButtonHomeSmall=EntityButton.extend({
size:{
x:52,y:52
},pausing:!1,animSheet:new ig.AnimationSheet("media/graphics/sprites/buttons/button-home-small.png",52,52),init:function(b,c,d){
this.parent(b,c,d);
this.addAnim("up",1,[0]);
this.addAnim("down",1,[1]);
this.pausing=ig.game.pausing?!0:!1
},update:function(){
this.parent();
this.currentAnim=this.clickTimer&&0>this.clickTimer.delta()?this.anims.down:
this.anims.up;
this.clickTimer&&0.1<this.clickTimer.delta()&&(this.currentAnim=this.anims.up,this.clickTimer=null,this.redirect())
},redirect:function(){
ig.game.finalEquip=!1;
ig.game.loadGameLevel(ig.game.menuNum)
}
})
});
ig.baked=!0;

ig.module("game.entities.board-game-over").requires("impact.entity").defines(function(){
EntityBoardGameOver=ig.Entity.extend({
type:ig.Entity.TYPE.B,ignorePause:!0,zIndex:600,clicked:!1,bgAlpha:0.5,gravityFactor:0,animSheet:new ig.AnimationSheet("media/graphics/sprites/board/board-game-over.png",447,366),init:function(b,c,d){
this.parent(b,c,d);
this.addAnim("idle",1,[0]);
this.tweenIn()
},update:function(){
this.parent()
},tweenIn:function(){
ig.global.wm||this.tween({
pos:{
y:ig.system.height/2+ig.game.screen.y-
170
}
},1,{
onComplete:function(){
this.clicked=!0
}.bind(this),easing:ig.Tween.Easing.Elastic.EaseOut,delay:0
}).start()
},tweenOut:function(){
ig.global.wm||this.tween({
pos:{
y:-400
}
},0.6,{
onComplete:function(){
this.kill()
}.bind(this),easing:ig.Tween.Easing.Quadratic.EaseOut,delay:0
}).start()
}
})
});
ig.baked=!0;

ig.module("game.entities.board-victory").requires("impact.entity").defines(function(){
EntityBoardVictory=ig.Entity.extend({
type:ig.Entity.TYPE.B,ignorePause:!0,zIndex:6E3,clicked:!1,bgAlpha:0.5,gravityFactor:0,animSheet:new ig.AnimationSheet("media/graphics/sprites/board/board-victory.png",459,375),init:function(b,c,d){
this.parent(b,c,d);
this.addAnim("idle",1,[0]);
this.tweenIn()
},update:function(){
this.parent()
},tweenIn:function(){
ig.global.wm||this.tween({
pos:{
y:ig.system.height/2+ig.game.screen.y-
170
}
},1,{
onComplete:function(){
this.clicked=!0
}.bind(this),easing:ig.Tween.Easing.Elastic.EaseOut,delay:0
}).start()
},tweenOut:function(){
ig.global.wm||this.tween({
pos:{
y:-400
}
},0.6,{
onComplete:function(){
this.kill()
}.bind(this),easing:ig.Tween.Easing.Quadratic.EaseOut,delay:0
}).start()
}
})
});
ig.baked=!0;

ig.module("game.entities.board-pause").requires("impact.entity").defines(function(){
EntityBoardPause=ig.Entity.extend({
type:ig.Entity.TYPE.B,ignorePause:!0,zIndex:6E3,clicked:!1,bgAlpha:0.5,gravityFactor:0,animSheet:new ig.AnimationSheet("media/graphics/sprites/board/board-pause.png",474,266),init:function(b,c,d){
this.parent(b,c,d);
this.addAnim("idle",1,[0]);
this.tweenIn()
},update:function(){
this.parent()
},tweenIn:function(){
ig.global.wm||this.tween({
pos:{
y:ig.system.height/2+ig.game.screen.y-140
}
},
1,{
onComplete:function(){
this.clicked=!0
}.bind(this),easing:ig.Tween.Easing.Elastic.EaseOut,delay:0
}).start()
},tweenOut:function(){
ig.global.wm||this.tween({
pos:{
y:-400
}
},0.6,{
onComplete:function(){
this.kill()
}.bind(this),easing:ig.Tween.Easing.Quadratic.EaseOut,delay:0
}).start()
}
})
});
ig.baked=!0;

ig.module("game.entities.board-level-select").requires("impact.entity").defines(function(){
EntityBoardLevelSelect=ig.Entity.extend({
type:ig.Entity.TYPE.B,ignorePause:!0,zIndex:600,clicked:!1,bgAlpha:0.5,gravityFactor:0,animSheet:new ig.AnimationSheet("media/graphics/sprites/board/board-level-select.png",960,540),init:function(b,c,d){
this.parent(b,c,d);
this.addAnim("idle",1,[0]);
this.tweenIn()
},update:function(){
this.parent()
},tweenIn:function(){
ig.global.wm||this.tween({
pos:{
y:0
}
},1,{
onComplete:function(){
this.clicked=
!0
}.bind(this),easing:ig.Tween.Easing.Elastic.EaseOut,delay:0
}).start()
},tweenOut:function(){
ig.global.wm||this.tween({
pos:{
y:-800
}
},0.6,{
onComplete:function(){
this.kill()
}.bind(this),easing:ig.Tween.Easing.Quadratic.EaseOut,delay:0
}).start()
}
})
});
ig.baked=!0;

ig.module("game.entities.star").requires("impact.entity","impact.timer").defines(function(){
EntityStar=ig.Entity.extend({
gravityFactor:0,starTimer:null,ignorePause:!0,animSheet:new ig.AnimationSheet("media/graphics/sprites/board/star.png",92,88),init:function(b,c,d){
this.parent(b,c,d);
this.addAnim("idle",1,[0]);
this.currentAnim.alpha=0
},update:function(){
this.parent();
1==this.num&&0<this.starTimer.delta()&&(this.currentAnim.alpha=1,ig.soundHandler.sfxPlayer.play("star1"),this.num=0);
2==this.num&&
0<this.starTimer.delta()&&(this.currentAnim.alpha=1,ig.soundHandler.sfxPlayer.play("star2"),this.num=0);
3==this.num&&0<this.starTimer.delta()&&(this.currentAnim.alpha=1,ig.soundHandler.sfxPlayer.play("star3"),this.num=0)
}
})
});
ig.baked=!0;

ig.module("game.entities.chain-weight").requires("impact.entity","impact.timer","impact.map","game.entities.player").defines(function(){
EntityChainWeight=ig.Entity.extend({
size:{
x:30,y:35
},offset:{
x:0,y:10
},checkAgainst:ig.Entity.TYPE.A,type:ig.Entity.TYPE.B,gravityFactor:0,dropping:!1,name:"chain-weight",maxVel:{
x:1E4,y:1E4
},dropTimer:null,dropped:!1,animSheet:new ig.AnimationSheet("media/graphics/sprites/items/chain-weight.png",30,45),init:function(b,c,d){
this.parent(b,c,d);
this.addAnim("idle",
1,[0])
},update:function(){
this.parent();
!this.dropping&&this.dropTimer&&0<this.dropTimer.delta()&&(this.dropping=!0,this.vel.y=300);
this.dropping&&0===this.vel.y&&!this.dropped&&(ig.game.collisionMap.setTile(this.pos.x,this.pos.y,1),this.dropping=!1,this.dropped=!0,ig.game.strongPos.push([this.pos.x,this.pos.y]));
var b=ig.game.getEntitiesByType(EntityPlayer)[0];
if(b){
var c=b.pos.x-this.pos.x,d=b.pos.y-this.pos.y;
0<d&&60>d&&(5>=c&&-5<=c)&&this.check(b)
}
},check:function(){
this.parent();
!this.dropTimer&&
!this.dropped&&(this.dropTimer=new ig.Timer(0.5))
}
})
});
ig.baked=!0;

ig.module("game.entities.portal").requires("impact.entity","impact.timer").defines(function(){
EntityPortal=ig.Entity.extend({
size:{
x:3,y:6
},offset:{
x:17,y:48
},checkAgainst:ig.Entity.TYPE.A,type:ig.Entity.TYPE.B,gravityFactor:0,cdTimer:new ig.Timer(0),target:null,animSheet:new ig.AnimationSheet("media/graphics/sprites/items/portal.png",35,60),init:function(b,c,d){
this.parent(b,c,d);
this.addAnim("idle",1,[0])
},update:function(){
this.parent();
if(null===this.target)for(var b=ig.game.getEntitiesByType(EntityPortal),
c=0;
c<b.length;
c++)b[c].num==this.num&&b[c]!=this&&(this.target=b[c])
},check:function(b){
this.parent();
if(0<this.cdTimer.delta()&&!(b.type==ig.Entity.TYPE.A&&(b.damaged||b.dead)))b.pos.x+15<this.pos.x!=b.isRight&&b.changeDirection(),b.freezeTimer.set(0.25),this.teleport(b),this.cdTimer.set(0.3)
},teleport:function(b){
b.pos.y=this.target.pos.y-23;
b.pos.x=b.isRight?b.pos.x+(this.target.pos.x-this.pos.x+50):b.pos.x+(this.target.pos.x-this.pos.x-50)
}
})
});
ig.baked=!0;

ig.module("game.entities.hand").requires("impact.entity","impact.timer").defines(function(){
EntityHand=ig.Entity.extend({
animSheet:new ig.AnimationSheet("media/graphics/sprites/hand.png",50,69),gravityFactor:0,zIndex:3E4,init:function(b,c,d){
this.parent(b,c,d);
this.addAnim("idle",0.2,[0,1,2,0,0,0,0,1,2,0,0,0,0])
},update:function(){
this.parent()
}
})
});
ig.baked=!0;

ig.module("game.entities.black-layer").requires("impact.entity","impact.timer").defines(function(){
EntityBlackLayer=ig.Entity.extend({
animSheet:new ig.AnimationSheet("media/graphics/sprites/black-layer.png",960,540),gravityFactor:0,zIndex:3E3,animAlpha:0.3,init:function(b,c,d){
this.parent(b,c,d);
this.addAnim("idle",1,[0]);
this.currentAnim.alpha=this.animAlpha
},update:function(){
this.parent();
this.currentAnim.alpha=this.animAlpha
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
type:ig.Entity.TYPE.A,gravityFactor:0,animSheet:new ig.AnimationSheet("media/graphics/sprites/buttons/button-sound.png",150,54),logo:new ig.AnimationSheet("branding/logo.png",_SETTINGS.Branding.Logo.Width,_SETTINGS.Branding.Logo.Height),zIndex:10001,size:{
x:50,y:50
},mutetest:!1,name:"soundtest",init:function(b,c,d){
this.parent(b,c,d);
this.addAnim("up",
1,[0]);
this.addAnim("down",1,[1])
},draw:function(){
this.parent()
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

ig.module("game.levels.menu").requires("impact.image","game.entities.buttons.button-more-games","game.entities.buttons.button-menu-play").defines(function(){
LevelMenu={
entities:[{
type:"EntityButtonMoreGames",x:412,y:464
},{
type:"EntityButtonMenuPlay",x:400,y:284
}],layer:[{
name:"menu_bg",width:32,height:18,linkWithCollision:!1,visible:1,tilesetName:"media/graphics/sprites/background/background.png",repeat:!1,preRender:!1,distance:"1",tilesize:30,foreground:!1,data:[[1,2,3,4,5,6,7,8,9,10,11,12,13,14,
15,16,17,18,19,20,21,22,23,24,25,26,27,28,29,30,31,32],[33,34,35,36,37,38,39,40,41,42,43,44,45,46,47,48,49,50,51,52,53,54,55,56,57,58,59,60,61,62,63,64],[65,66,67,68,69,70,71,72,73,74,75,76,77,78,79,80,81,82,83,84,85,86,87,88,89,90,91,92,93,94,95,96],[97,98,99,100,101,102,103,104,105,106,107,108,109,110,111,112,113,114,115,116,117,118,119,120,121,122,123,124,125,126,127,128],[129,130,131,132,133,134,135,136,137,138,139,140,141,142,143,144,145,146,147,148,149,150,151,152,153,154,155,156,157,158,159,
160],[161,162,163,164,165,166,167,168,169,170,171,172,173,174,175,176,177,178,179,180,181,182,183,184,185,186,187,188,189,190,191,192],[193,194,195,196,197,198,199,200,201,202,203,204,205,206,207,208,209,210,211,212,213,214,215,216,217,218,219,220,221,222,223,224],[225,226,227,228,229,230,231,232,233,234,235,236,237,238,239,240,241,242,243,244,245,246,247,248,249,250,251,252,253,254,255,256],[257,258,259,260,261,262,263,264,265,266,267,268,269,270,271,272,273,274,275,276,277,278,279,280,281,282,283,
284,285,286,287,288],[289,290,291,292,293,294,295,296,297,298,299,300,301,302,303,304,305,306,307,308,309,310,311,312,313,314,315,316,317,318,319,320],[321,322,323,324,325,326,327,328,329,330,331,332,333,334,335,336,337,338,339,340,341,342,343,344,345,346,347,348,349,350,351,352],[353,354,355,356,357,358,359,360,361,362,363,364,365,366,367,368,369,370,371,372,373,374,375,376,377,378,379,380,381,382,383,384],[385,386,387,388,389,390,391,392,393,394,395,396,397,398,399,400,401,402,403,404,405,406,407,
408,409,410,411,412,413,414,415,416],[417,418,419,420,421,422,423,424,425,426,427,428,429,430,431,432,433,434,435,436,437,438,439,440,441,442,443,444,445,446,447,448],[449,450,451,452,453,454,455,456,457,458,459,460,461,462,463,464,465,466,467,468,469,470,471,472,473,474,475,476,477,478,479,480],[481,482,483,484,485,486,487,488,489,490,491,492,493,494,495,496,497,498,499,500,501,502,503,504,505,506,507,508,509,510,511,512],[513,514,515,516,517,518,519,520,521,522,523,524,525,526,527,528,529,530,531,
532,533,534,535,536,537,538,539,540,541,542,543,544],[545,546,547,548,549,550,551,552,553,554,555,556,557,558,559,560,561,562,563,564,565,566,567,568,569,570,571,572,573,574,575,576]]
}]
};
LevelMenuResources=[new ig.Image("media/graphics/sprites/background/background.png")]
});
ig.baked=!0;

ig.module("game.entities.buttons.button-level-select-left").requires("impact.entity","game.entities.buttons.button").defines(function(){
EntityButtonLevelSelectLeft=EntityButton.extend({
size:{
x:54,y:54
},ignorePause:!0,disable:!1,animSheet:new ig.AnimationSheet("media/graphics/sprites/buttons/button-level-select-left.png",54,54),init:function(b,c,d){
this.parent(b,c,d);
this.addAnim("up",1,[0]);
this.addAnim("down",1,[1]);
this.addAnim("disable",1,[2]);
this.tweenIn()
},update:function(){
this.parent();
"left"==
ig.game.levelPage?this.currentAnim=this.anims.disable:(this.currentAnim=this.clickTimer&&0>this.clickTimer.delta()?this.anims.down:this.anims.up,this.clickTimer&&0.1<this.clickTimer.delta()&&(this.currentAnim=this.anims.up,this.redirect(),this.clickTimer=null))
},clicked:function(){
this.currentAnim!=this.anims.disable&&this.parent()
},redirect:function(){
this.parent();
ig.game.changeLevelPage("left")
},tweenIn:function(){
ig.global.wm||this.tween({
pos:{
y:264
}
},1,{
onComplete:function(){

}.bind(this),easing:ig.Tween.Easing.Elastic.EaseOut,
delay:0
}).start()
},tweenOut:function(){
ig.global.wm||this.tween({
pos:{
y:-800
}
},0.6,{
onComplete:function(){
this.kill()
}.bind(this),easing:ig.Tween.Easing.Quadratic.EaseOut,delay:0
}).start()
}
})
});
ig.baked=!0;

ig.module("game.levels.level-select").requires("impact.image","game.entities.board-level-select","game.entities.buttons.button-level","game.entities.buttons.button-home-small","game.entities.buttons.button-level-select-right","game.entities.buttons.button-level-select-left").defines(function(){
LevelLevelSelect={
entities:[{
type:"EntityBoardLevelSelect",x:4,y:-1050
},{
type:"EntityButtonLevel",x:224,y:-850,settings:{
num:1,tweening:1
}
},{
type:"EntityButtonLevel",x:548,y:-750,settings:{
num:9,tweening:2
}
},
{
type:"EntityButtonLevel",x:332,y:-750,settings:{
num:7,tweening:2
}
},{
type:"EntityButtonHomeSmall",x:880,y:24
},{
type:"EntityButtonLevel",x:548,y:-850,settings:{
num:4,tweening:1
}
},{
type:"EntityButtonLevel",x:224,y:-750,settings:{
num:6,tweening:2
}
},{
type:"EntityButtonLevelSelectRight",x:764,y:-800
},{
type:"EntityButtonLevel",x:440,y:-850,settings:{
num:3,tweening:1
}
},{
type:"EntityButtonLevel",x:656,y:-750,settings:{
num:10,tweening:2
}
},{
type:"EntityButtonLevel",x:656,y:-850,settings:{
num:5,tweening:1
}
},
{
type:"EntityButtonLevel",x:440,y:-750,settings:{
num:8,tweening:2
}
},{
type:"EntityButtonLevel",x:332,y:-850,settings:{
num:2,tweening:1
}
},{
type:"EntityButtonLevelSelectLeft",x:156,y:-800
}],layer:[{
name:"background_layer",width:32,height:18,linkWithCollision:!1,visible:1,tilesetName:"media/graphics/sprites/background/background2.png",repeat:!1,preRender:!1,distance:"1",tilesize:30,foreground:!1,data:[[1,2,3,4,5,6,7,8,9,10,11,12,13,14,15,16,17,18,19,20,21,22,23,24,25,26,27,28,29,30,31,32],[33,34,35,36,
37,38,39,40,41,42,43,44,45,46,47,48,49,50,51,52,53,54,55,56,57,58,59,60,61,62,63,64],[65,66,67,68,69,70,71,72,73,74,75,76,77,78,79,80,81,82,83,84,85,86,87,88,89,90,91,92,93,94,95,96],[97,98,99,100,101,102,103,104,105,106,107,108,109,110,111,112,113,114,115,116,117,118,119,120,121,122,123,124,125,126,127,128],[129,130,131,132,133,134,135,136,137,138,139,140,141,142,143,144,145,146,147,148,149,150,151,152,153,154,155,156,157,158,159,160],[161,162,163,164,165,166,167,168,169,170,171,172,173,174,175,
176,177,178,179,180,181,182,183,184,185,186,187,188,189,190,191,192],[193,194,195,196,197,198,199,200,201,202,203,204,205,206,207,208,209,210,211,212,213,214,215,216,217,218,219,220,221,222,223,224],[225,226,227,228,229,230,231,232,233,234,235,236,237,238,239,240,241,242,243,244,245,246,247,248,249,250,251,252,253,254,255,256],[257,258,259,260,261,262,263,264,265,266,267,268,269,270,271,272,273,274,275,276,277,278,279,280,281,282,283,284,285,286,287,288],[289,290,291,292,293,294,295,296,297,298,299,
300,301,302,303,304,305,306,307,308,309,310,311,312,313,314,315,316,317,318,319,320],[321,322,323,324,325,326,327,328,329,330,331,332,333,334,335,336,337,338,339,340,341,342,343,344,345,346,347,348,349,350,351,352],[353,354,355,356,357,358,359,360,361,362,363,364,365,366,367,368,369,370,371,372,373,374,375,376,377,378,379,380,381,382,383,384],[385,386,387,388,389,390,391,392,393,394,395,396,397,398,399,400,401,402,403,404,405,406,407,408,409,410,411,412,413,414,415,416],[417,418,419,420,421,422,423,
424,425,426,427,428,429,430,431,432,433,434,435,436,437,438,439,440,441,442,443,444,445,446,447,448],[449,450,451,452,453,454,455,456,457,458,459,460,461,462,463,464,465,466,467,468,469,470,471,472,473,474,475,476,477,478,479,480],[481,482,483,484,485,486,487,488,489,490,491,492,493,494,495,496,497,498,499,500,501,502,503,504,505,506,507,508,509,510,511,512],[513,514,515,516,517,518,519,520,521,522,523,524,525,526,527,528,529,530,531,532,533,534,535,536,537,538,539,540,541,542,543,544],[545,546,547,
548,549,550,551,552,553,554,555,556,557,558,559,560,561,562,563,564,565,566,567,568,569,570,571,572,573,574,575,576]]
}]
};
LevelLevelSelectResources=[new ig.Image("media/graphics/sprites/background/background2.png")]
});
ig.baked=!0;

ig.module("game.entities.slime").requires("game.entities.enemy").defines(function(){
EntitySlime=EntityEnemy.extend({
init:function(b,c,d){
this.parent(b,c,d)
},update:function(){
this.parent();
0<this.reviveTimer.delta()&&this.dead&&(this.dead=!1,this.currentAnim=this.anims.walk);
if(this.dead)this.vel.x=0;
else{
var b=ig.game.getEntitiesByType(EntityPlayer)[0];
if(b){
var c=this.pos.y-b.pos.y-13;
3>=c&&-3<=c&&b.pos.x<this.pos.x==this.isLeft?(this.speed=120,this.currentAnim=this.anims.run):(this.speed=50,this.currentAnim=
this.anims.walk)
}ig.game.showingTut&&(this.currentAnim=this.anims.idle)
}
}
})
});
ig.baked=!0;

ig.module("game.levels.level1").requires("impact.image","game.entities.edge","game.entities.coin","game.entities.spikes","game.entities.door","game.entities.wall","game.entities.spawn-point","game.entities.slime","game.entities.gun","game.entities.life","game.entities.gem-board").defines(function(){
LevelLevel1={
entities:[{
type:"EntityEdge",x:160,y:368
},{
type:"EntityCoin",x:516,y:474
},{
type:"EntitySpikes",x:64,y:156
},{
type:"EntityDoor",x:336,y:428
},{
type:"EntityEdge",x:688,y:368
},{
type:"EntityCoin",
x:716,y:266
},{
type:"EntityCoin",x:184,y:358
},{
type:"EntityCoin",x:288,y:142
},{
type:"EntityCoin",x:236,y:358
},{
type:"EntityWall",x:956,y:0,settings:{
size:{
x:24,y:540
}
}
},{
type:"EntitySpawnPoint",x:252,y:52
},{
type:"EntityEdge",x:808,y:152
},{
type:"EntityCoin",x:660,y:266
},{
type:"EntityWall",x:-20,y:0,settings:{
size:{
x:24,y:540
}
}
},{
type:"EntityCoin",x:160,y:142
},{
type:"EntityEdge",x:124,y:152,settings:{
size:{
x:16,y:24
}
}
},{
type:"EntityCoin",x:224,y:142
},{
type:"EntityCoin",x:568,y:474
},{
type:"EntitySlime",
x:536,y:152
},{
type:"EntitySlime",x:488,y:364
},{
type:"EntityGun",x:316,y:67.5
},{
type:"EntityLife",x:32,y:12,settings:{
num:1
}
},{
type:"EntityLife",x:64,y:12,settings:{
num:2
}
},{
type:"EntityLife",x:96,y:12,settings:{
num:3
}
},{
type:"EntityGemBoard",x:476,y:8
}],layer:[{
name:"background",width:32,height:18,linkWithCollision:!1,visible:1,tilesetName:"media/graphics/sprites/background/bg_blue.png",repeat:!1,preRender:!1,distance:"1",tilesize:30,foreground:!1,data:[[99,100,101,102,103,104,105,106,107,108,109,
110,111,112,43,43,44,45,46,47,48,49,49,49,49,49,49,49,49,173,174,175],[131,132,133,134,135,136,137,138,139,140,141,142,143,144,63,43,43,44,45,46,47,48,49,69,69,69,69,69,69,143,144,145],[163,164,165,166,167,168,169,170,171,172,173,174,175,176,83,63,63,43,44,45,46,47,48,49,89,89,89,89,89,143,144,145],[99,100,101,102,103,104,105,106,99,100,101,102,103,104,103,83,83,43,43,44,45,46,47,48,49,109,109,109,109,143,144,145],[46,47,48,49,49,48,49,49,49,49,49,49,49,49,49,49,103,63,43,43,44,45,46,47,48,49,129,
129,129,143,144,145],[48,49,49,69,69,68,69,69,69,69,69,69,69,69,69,69,48,49,49,48,49,48,49,46,47,48,49,149,149,143,144,145],[48,49,69,89,89,88,89,89,89,89,89,89,89,89,89,89,68,69,69,68,69,68,69,48,49,49,48,49,49,147,148,149],[47,48,49,109,109,108,109,109,109,109,109,109,109,109,109,109,88,89,89,88,89,88,89,68,69,69,68,69,48,49,47,48],[45,46,47,48,49,128,129,129,129,129,129,129,129,129,129,129,108,109,109,108,109,108,109,88,89,89,88,89,68,69,67,68],[44,45,46,47,48,49,149,149,149,149,149,149,149,149,
149,149,128,129,129,128,129,128,129,108,109,109,108,109,88,89,87,88],[43,43,43,43,43,43,43,43,43,43,43,43,43,43,43,43,44,43,43,43,44,43,43,43,43,43,43,43,43,43,44,45],[63,63,63,63,63,63,63,63,63,63,63,63,63,63,63,63,64,63,63,63,64,63,63,63,63,63,63,63,43,44,45,46],[83,83,83,83,83,83,83,83,83,83,83,83,83,83,83,83,84,83,83,83,84,83,83,43,44,45,46,47,48,49,49,49],[49,49,49,49,49,49,49,49,49,49,49,48,49,49,48,49,49,49,49,49,49,49,49,49,49,49,49,49,68,69,69,69],[69,69,69,69,69,69,69,69,69,69,69,68,69,
69,68,69,69,69,69,69,69,69,69,69,69,69,69,69,88,89,89,89],[89,89,89,89,89,89,89,89,89,89,89,88,89,89,88,89,89,89,89,89,89,89,89,89,89,89,89,89,108,109,109,109],[109,109,109,109,109,109,109,109,109,109,109,108,109,109,108,109,109,109,109,109,109,109,109,109,109,109,109,109,128,129,129,129],[129,129,129,129,129,129,129,129,129,129,129,128,129,129,128,129,129,129,129,129,129,129,129,129,129,129,129,129,148,149,149,149]]
},{
name:"background_object",width:32,height:18,linkWithCollision:!1,visible:1,tilesetName:"media/graphics/sprites/background/ice.png",
repeat:!1,preRender:!1,distance:"1",tilesize:30,foreground:!1,data:[[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,
0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,247,248,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,275,
276,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,249,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,251,252],[0,0,277,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,279,280],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0]]
},{
name:"collision",width:32,height:18,linkWithCollision:!1,visible:1,tilesetName:"",repeat:!1,preRender:!1,distance:1,tilesize:30,foreground:!1,data:[[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,
0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,1,1,1,1,1,1,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,
0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,
0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1]]
},{
name:"platform_layer",width:32,height:18,linkWithCollision:!1,visible:1,tilesetName:"media/graphics/sprites/background/platform.png",repeat:!1,preRender:!1,distance:"1",tilesize:30,foreground:!1,data:[[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,
0,0],[0,0,0,0,0,0,102,117,117,117,117,104,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,65,0,0,0,0,0,0,0,0,0,0],[0,102,117,117,117,117,117,117,117,117,117,117,117,117,117,117,117,117,117,117,117,117,117,117,117,117,104,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,
0,0,0,0,0,0,0,0,0,0,98,65,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,34,32,32,32,32,32,32,32,32,32,32,32,32,32,32,32,32],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,75,98,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,34,32,32,32,32,32,32,32,32,32,32,32,32,32,32,32,48,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,70,63,58,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,84,64,86,0,0,0,0,0,0,0,0,120,
0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[32,32,32,32,32,32,32,32,32,32,32,32,32,32,32,32,32,32,32,32,32,32,32,32,32,32,32,32,32,32,32,32]]
}]
};
LevelLevel1Resources=[new ig.Image("media/graphics/sprites/background/bg_blue.png"),new ig.Image("media/graphics/sprites/background/ice.png"),new ig.Image("media/graphics/sprites/background/platform.png")]
});
ig.baked=!0;

ig.module("game.entities.tutorial-fairy").requires("impact.entity","impact.timer").defines(function(){
EntityTutorialFairy=ig.Entity.extend({
size:{
x:24,y:24
},_wmDrawBox:!0,_wmScalable:!0,checkAgainst:ig.Entity.TYPE.A,gravityFactor:0,init:function(b,c,d){
this.parent(b,c,d)
},update:function(){
this.parent();
this.tutTimer&&0<this.tutTimer.delta()&&(ig.game.showTutorial(this.num),this.kill())
},check:function(){
!this.tutTimer&&this.num&&ig.game.showTut&&(this.tutTimer=new ig.Timer(0.5))
}
})
});
ig.baked=!0;

ig.module("game.levels.level2").requires("impact.image","game.entities.coin","game.entities.edge","game.entities.wall","game.entities.spawn-point","game.entities.door","game.entities.tutorial-fairy","game.entities.life","game.entities.gem-board").defines(function(){
LevelLevel2={
entities:[{
type:"EntityCoin",x:484,y:138
},{
type:"EntityEdge",x:96,y:368
},{
type:"EntityWall",x:-20,y:0,settings:{
size:{
x:24,y:540
}
}
},{
type:"EntityCoin",x:640,y:138
},{
type:"EntitySpawnPoint",x:140,y:52
},{
type:"EntityCoin",x:696,
y:466
},{
type:"EntityDoor",x:840,y:428
},{
type:"EntityEdge",x:96,y:156,settings:{
size:{
x:24,y:24
}
}
},{
type:"EntityCoin",x:588,y:138
},{
type:"EntityWall",x:956,y:0,settings:{
size:{
x:24,y:540
}
}
},{
type:"EntityEdge",x:388,y:364
},{
type:"EntityCoin",x:580,y:466
},{
type:"EntityCoin",x:536,y:138
},{
type:"EntityEdge",x:808,y:156
},{
type:"EntityCoin",x:636,y:466
},{
type:"EntityCoin",x:908,y:258
},{
type:"EntityCoin",x:520,y:258
},{
type:"EntityCoin",x:568,y:258
},{
type:"EntityTutorialFairy",x:148,y:64,settings:{
num:1
}
},
{
type:"EntityTutorialFairy",x:80,y:232,settings:{
num:3,size:{
x:24,y:24
}
}
},{
type:"EntityTutorialFairy",x:584,y:140,settings:{
num:2
}
},{
type:"EntityCoin",x:276,y:350
},{
type:"EntityCoin",x:220,y:350
},{
type:"EntityTutorialFairy",x:820,y:256,settings:{
num:3,size:{
x:24,y:24
}
}
},{
type:"EntityLife",x:32,y:12,settings:{
num:1
}
},{
type:"EntityLife",x:64,y:12,settings:{
num:2
}
},{
type:"EntityLife",x:96,y:12,settings:{
num:3
}
},{
type:"EntityGemBoard",x:476,y:8
}],layer:[{
name:"background",width:32,height:18,linkWithCollision:!1,
visible:1,tilesetName:"media/graphics/sprites/background/bg_blue.png",repeat:!1,preRender:!1,distance:"1",tilesize:30,foreground:!1,data:[[99,100,101,102,103,104,105,106,107,108,109,110,111,112,43,43,44,45,46,47,48,49,49,49,49,49,49,49,49,173,174,175],[131,132,133,134,135,136,137,138,139,140,141,142,143,144,63,43,43,44,45,46,47,48,49,69,69,69,69,69,69,143,144,145],[163,164,165,166,167,168,169,170,171,172,173,174,175,176,83,63,63,43,44,45,46,47,48,49,89,89,89,89,89,143,144,145],[99,100,101,102,103,
104,105,106,99,100,101,102,103,104,103,83,83,43,43,44,45,46,47,48,49,109,109,109,109,143,144,145],[46,47,48,49,49,48,49,49,49,49,49,49,49,49,49,49,103,63,43,43,44,45,46,47,48,49,129,129,129,143,144,145],[48,49,49,69,69,68,69,69,69,69,69,69,69,69,69,69,48,49,49,48,49,48,49,46,47,48,49,149,149,143,144,145],[48,49,69,89,89,88,89,89,89,89,89,89,89,89,89,89,68,69,69,68,69,68,69,48,49,49,48,49,49,147,148,149],[47,48,49,109,109,108,109,109,109,109,109,109,109,109,109,109,88,89,89,88,89,88,89,68,69,69,68,
69,48,49,47,48],[45,46,47,48,49,128,129,129,129,129,129,129,129,129,129,129,108,109,109,108,109,108,109,88,89,89,88,89,68,69,67,68],[44,45,46,47,48,49,149,149,149,149,149,149,149,149,149,149,128,129,129,128,129,128,129,108,109,109,108,109,88,89,87,88],[43,43,43,43,43,43,43,43,43,43,43,43,43,43,43,43,44,43,43,43,44,43,43,43,43,43,43,43,43,43,44,45],[63,63,63,63,63,63,63,63,63,63,63,63,63,63,63,63,64,63,63,63,64,63,63,63,63,63,63,63,43,44,45,46],[83,83,83,83,83,83,83,83,83,83,83,83,83,83,83,83,84,83,
83,83,84,83,83,43,44,45,46,47,48,49,49,49],[49,49,49,49,49,49,49,49,49,49,49,48,49,49,48,49,49,49,49,49,49,49,49,49,49,49,49,49,68,69,69,69],[69,69,69,69,69,69,69,69,69,69,69,68,69,69,68,69,69,69,69,69,69,69,69,69,69,69,69,69,88,89,89,89],[89,89,89,89,89,89,89,89,89,89,89,88,89,89,88,89,89,89,89,89,89,89,89,89,89,89,89,89,108,109,109,109],[109,109,109,109,109,109,109,109,109,109,109,108,109,109,108,109,109,109,109,109,109,109,109,109,109,109,109,109,128,129,129,129],[129,129,129,129,129,129,129,129,
129,129,129,128,129,129,128,129,129,129,129,129,129,129,129,129,129,129,129,129,148,149,149,149]]
},{
name:"background_object",width:32,height:18,linkWithCollision:!1,visible:1,tilesetName:"media/graphics/sprites/background/ice.png",repeat:!1,preRender:!1,distance:"1",tilesize:30,foreground:!1,data:[[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,111,112,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],
[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,111,112,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,
0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,245,246,243,244,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,235,236],[0,0,0,0,0,0,0,0,0,273,274,271,272,0,0,0,111,112,0,0,0,0,0,0,0,0,0,0,0,0,263,264],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,
0,0,0,0,0,0,0,0,0]]
},{
name:"collision",width:32,height:18,linkWithCollision:!1,visible:1,tilesetName:"",repeat:!1,preRender:!1,distance:1,tilesize:30,foreground:!1,data:[[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,
0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[1,1,1,1,1,1,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,
0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,1,1,1,1,1,1,1,1,1,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1]]
},{
name:"platform_layer",width:32,height:18,linkWithCollision:!1,visible:1,tilesetName:"media/graphics/sprites/background/platform.png",repeat:!1,preRender:!1,
distance:"1",tilesize:30,foreground:!1,data:[[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,119,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,34,32,32,32,32,32,32,32,32,32,32,32,32,32,32,32,32,48,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,65,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,102,117,117,117,117,117,117,117,
117,117,117,117,117,117,117,117,117,117,117,117,117,117,104,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,65,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[32,32,32,32,32,48,0,0,0,0,0,0,0,0,0,0,121,0,0,0,0,0,75,63,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,31,32,32,32,32,32,32,32,32,32,32,32,32,32,32,32,32,32,32],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,
0,0,102,117,117,117,117,117,117,117,104,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,120,0,0,0,0,0],[32,32,32,32,32,32,32,32,32,32,32,32,32,32,32,32,32,32,32,32,32,32,32,32,32,32,32,32,32,32,32,32]]
}]
};
LevelLevel2Resources=[new ig.Image("media/graphics/sprites/background/bg_blue.png"),new ig.Image("media/graphics/sprites/background/ice.png"),
new ig.Image("media/graphics/sprites/background/platform.png")]
});
ig.baked=!0;

ig.module("game.levels.level3").requires("impact.image","game.entities.coin","game.entities.edge","game.entities.spawn-point","game.entities.wall","game.entities.door","game.entities.slime","game.entities.spikes","game.entities.gem-board","game.entities.life").defines(function(){
LevelLevel3={
entities:[{
type:"EntityCoin",x:424,y:134
},{
type:"EntityCoin",x:244,y:414
},{
type:"EntityEdge",x:284,y:156,settings:{
size:{
x:16,y:24
}
}
},{
type:"EntitySpawnPoint",x:812,y:48,settings:{
size:{
x:24,y:24
}
}
},{
type:"EntityWall",
x:956,y:0,settings:{
size:{
x:24,y:540
}
}
},{
type:"EntityEdge",x:812,y:152,settings:{
size:{
x:8,y:24
}
}
},{
type:"EntityEdge",x:944,y:296,settings:{
size:{
x:8,y:24
}
}
},{
type:"EntityCoin",x:672,y:462
},{
type:"EntityCoin",x:724,y:462
},{
type:"EntityCoin",x:244,y:370
},{
type:"EntityDoor",x:849,y:432
},{
type:"EntityCoin",x:244,y:458
},{
type:"EntityWall",x:-20,y:0,settings:{
size:{
x:24,y:540
}
}
},{
type:"EntityCoin",x:480,y:134
},{
type:"EntityCoin",x:536,y:134
},{
type:"EntitySlime",x:752,y:152
},{
type:"EntitySpikes",x:144,
y:486
},{
type:"EntitySpikes",x:100,y:276
},{
type:"EntityCoin",x:500,y:342
},{
type:"EntityCoin",x:560,y:342
},{
type:"EntityGemBoard",x:476,y:8
},{
type:"EntityLife",x:32,y:12,settings:{
num:1
}
},{
type:"EntityLife",x:64,y:12,settings:{
num:2
}
},{
type:"EntityLife",x:96,y:12,settings:{
num:3
}
}],layer:[{
name:"background",width:32,height:18,linkWithCollision:!1,visible:1,tilesetName:"media/graphics/sprites/background/bg_blue.png",repeat:!1,preRender:!1,distance:"1",tilesize:30,foreground:!1,data:[[99,100,101,102,
103,104,105,106,107,108,109,110,111,112,43,43,44,45,46,47,48,49,49,49,49,49,49,49,49,173,174,175],[131,132,133,134,135,136,137,138,139,140,141,142,143,144,63,43,43,44,45,46,47,48,49,69,69,69,69,69,69,143,144,145],[163,164,165,166,167,168,169,170,171,172,173,174,175,176,83,63,63,43,44,45,46,47,48,49,89,89,89,89,89,143,144,145],[99,100,101,102,103,104,105,106,99,100,101,102,103,104,103,83,83,43,43,44,45,46,47,48,49,109,109,109,109,143,144,145],[46,47,48,49,49,48,49,49,49,49,49,49,49,49,49,49,103,63,
43,43,44,45,46,47,48,49,129,129,129,143,144,145],[48,49,49,69,69,68,69,69,69,69,69,69,69,69,69,69,48,49,49,48,49,48,49,46,47,48,49,149,149,143,144,145],[48,49,69,89,89,88,89,89,89,89,89,89,89,89,89,89,68,69,69,68,69,68,69,48,49,49,48,49,49,147,148,149],[47,48,49,109,109,108,109,109,109,109,109,109,109,109,109,109,88,89,89,88,89,88,89,68,69,69,68,69,48,49,47,48],[45,46,47,48,49,128,129,129,129,129,129,129,129,129,129,129,108,109,109,108,109,108,109,88,89,89,88,89,68,69,67,68],[44,45,46,47,48,49,149,
149,149,149,149,149,149,149,149,149,128,129,129,128,129,128,129,108,109,109,108,109,88,89,87,88],[43,43,43,43,43,43,43,43,43,43,43,43,43,43,43,43,44,43,43,43,44,43,43,43,43,43,43,43,43,43,44,45],[63,63,63,63,63,63,63,63,63,63,63,63,63,63,63,63,64,63,63,63,64,63,63,63,63,63,63,63,43,44,45,46],[83,83,83,83,83,83,83,83,83,83,83,83,83,83,83,83,84,83,83,83,84,83,83,43,44,45,46,47,48,49,49,49],[49,49,49,49,49,49,49,49,49,49,49,48,49,49,48,49,49,49,49,49,49,49,49,49,49,49,49,49,68,69,69,69],[69,69,69,69,
69,69,69,69,69,69,69,68,69,69,68,69,69,69,69,69,69,69,69,69,69,69,69,69,88,89,89,89],[89,89,89,89,89,89,89,89,89,89,89,88,89,89,88,89,89,89,89,89,89,89,89,89,89,89,89,89,108,109,109,109],[109,109,109,109,109,109,109,109,109,109,109,108,109,109,108,109,109,109,109,109,109,109,109,109,109,109,109,109,128,129,129,129],[129,129,129,129,129,129,129,129,129,129,129,128,129,129,128,129,129,129,129,129,129,129,129,129,129,129,129,129,148,149,149,149]]
},{
name:"background_object_small",width:32,height:18,linkWithCollision:!1,
visible:1,tilesetName:"media/graphics/sprites/background/ice-small.png",repeat:!1,preRender:!1,distance:"1",tilesize:30,foreground:!1,data:[[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,
0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,70,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,34,32,0,0,0,0,0,0,0,0,0,0,0,0],[0,
0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,66,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0]]
},{
name:"background_object",width:32,height:18,linkWithCollision:!1,visible:1,tilesetName:"media/graphics/sprites/background/ice.png",repeat:!1,preRender:!1,distance:"1",tilesize:30,
foreground:!1,data:[[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,111,112,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,
0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,
0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0]]
},{
name:"platform_layer_big",width:32,height:18,linkWithCollision:!1,visible:1,tilesetName:"media/graphics/sprites/background/platform-big.png",repeat:!1,preRender:!1,distance:"1",tilesize:30,foreground:!1,data:[[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,
0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,
0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,
0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0]]
},{
name:"collision",width:32,height:18,linkWithCollision:!1,visible:1,tilesetName:"",repeat:!1,preRender:!1,distance:1,tilesize:30,foreground:!1,data:[[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,1,1,1,1,
1,1,1,1,1,1,1,1],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,1,1,1,1,1,1,1,1,1,1,1,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,
0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,1,1,1,1,1,1,1,1,1,1,1,1,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1]]
},{
name:"platform_layer",width:32,height:18,linkWithCollision:!1,
visible:1,tilesetName:"media/graphics/sprites/background/platform.png",repeat:!1,preRender:!1,distance:"1",tilesize:30,foreground:!1,data:[[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,102,117,117,117,117,117,117,117,117,117,117,117],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,
0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,31,32,32,32,32,32,32,32,32,32,32,32,32,32,32,32,33,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,102,117,117,117,117,117,117,117,117,117,104,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,
0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,102,117,117,117,117,117,117,117,117,117,117,104,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,55,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,83,98,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,120,0,0,0,0,0],[32,32,32,32,32,32,32,32,32,32,32,32,32,32,32,32,32,32,32,32,32,32,32,32,32,32,32,32,32,32,32,32]]
}]
};
LevelLevel3Resources=[new ig.Image("media/graphics/sprites/background/bg_blue.png"),
new ig.Image("media/graphics/sprites/background/ice-small.png"),new ig.Image("media/graphics/sprites/background/ice.png"),new ig.Image("media/graphics/sprites/background/platform-big.png"),new ig.Image("media/graphics/sprites/background/platform.png")]
});
ig.baked=!0;

ig.module("game.levels.level4").requires("impact.image","game.entities.coin","game.entities.spawn-point","game.entities.portal","game.entities.wall","game.entities.door","game.entities.gun","game.entities.life","game.entities.gem-board").defines(function(){
LevelLevel4={
entities:[{
type:"EntityCoin",x:748,y:42
},{
type:"EntityCoin",x:748,y:122
},{
type:"EntitySpawnPoint",x:156,y:28
},{
type:"EntityPortal",x:689,y:48,settings:{
num:1
}
},{
type:"EntityWall",x:956,y:0,settings:{
size:{
x:24,y:540
}
}
},{
type:"EntityPortal",
x:481,y:48,settings:{
num:2
}
},{
type:"EntityDoor",x:336,y:428
},{
type:"EntityCoin",x:464,y:350
},{
type:"EntityCoin",x:216,y:358
},{
type:"EntityWall",x:-20,y:0,settings:{
size:{
x:24,y:540
}
}
},{
type:"EntityPortal",x:273,y:378,settings:{
num:1
}
},{
type:"EntityCoin",x:748,y:82
},{
type:"EntityCoin",x:588,y:230
},{
type:"EntityPortal",x:669,y:408,settings:{
num:2
}
},{
type:"EntityCoin",x:408,y:206
},{
type:"EntityCoin",x:408,y:126
},{
type:"EntityCoin",x:408,y:246
},{
type:"EntityCoin",x:408,y:166
},{
type:"EntityCoin",x:408,
y:86
},{
type:"EntityGun",x:76,y:99.5
},{
type:"EntityLife",x:32,y:12,settings:{
num:1
}
},{
type:"EntityLife",x:64,y:12,settings:{
num:2
}
},{
type:"EntityLife",x:96,y:12,settings:{
num:3
}
},{
type:"EntityGemBoard",x:476,y:8
}],layer:[{
name:"background",width:32,height:18,linkWithCollision:!1,visible:1,tilesetName:"media/graphics/sprites/background/bg_blue.png",repeat:!1,preRender:!1,distance:"1",tilesize:30,foreground:!1,data:[[99,100,101,102,103,104,105,106,107,108,109,110,111,112,43,43,44,45,46,47,48,49,49,49,
49,49,49,49,49,173,174,175],[131,132,133,134,135,136,137,138,139,140,141,142,143,144,63,43,43,44,45,46,47,48,49,69,69,69,69,69,69,143,144,145],[163,164,165,166,167,168,169,170,171,172,173,174,175,176,83,63,63,43,44,45,46,47,48,49,89,89,89,89,89,143,144,145],[99,100,101,102,103,104,105,106,99,100,101,102,103,104,103,83,83,43,43,44,45,46,47,48,49,109,109,109,109,143,144,145],[46,47,48,49,49,48,49,49,49,49,49,49,49,49,49,49,103,63,43,43,44,45,46,47,48,49,129,129,129,143,144,145],[48,49,49,69,69,68,69,
69,69,69,69,69,69,69,69,69,48,49,49,48,49,48,49,46,47,48,49,149,149,143,144,145],[48,49,69,89,89,88,89,89,89,89,89,89,89,89,89,89,68,69,69,68,69,68,69,48,49,49,48,49,49,147,148,149],[47,48,49,109,109,108,109,109,109,109,109,109,109,109,109,109,88,89,89,88,89,88,89,68,69,69,68,69,48,49,47,48],[45,46,47,48,49,128,129,129,129,129,129,129,129,129,129,129,108,109,109,108,109,108,109,88,89,89,88,89,68,69,67,68],[44,45,46,47,48,49,149,149,149,149,149,149,149,149,149,149,128,129,129,128,129,128,129,108,109,
109,108,109,88,89,87,88],[43,43,43,43,43,43,43,43,43,43,43,43,43,43,43,43,44,43,43,43,44,43,43,43,43,43,43,43,43,43,44,45],[63,63,63,63,63,63,63,63,63,63,63,63,63,63,63,63,64,63,63,63,64,63,63,63,63,63,63,63,43,44,45,46],[83,83,83,83,83,83,83,83,83,83,83,83,83,83,83,83,84,83,83,83,84,83,83,43,44,45,46,47,48,49,49,49],[49,49,49,49,49,49,49,49,49,49,49,48,49,49,48,49,49,49,49,49,49,49,49,49,49,49,49,49,68,69,69,69],[69,69,69,69,69,69,69,69,69,69,69,68,69,69,68,69,69,69,69,69,69,69,69,69,69,69,69,69,
88,89,89,89],[89,89,89,89,89,89,89,89,89,89,89,88,89,89,88,89,89,89,89,89,89,89,89,89,89,89,89,89,108,109,109,109],[109,109,109,109,109,109,109,109,109,109,109,108,109,109,108,109,109,109,109,109,109,109,109,109,109,109,109,109,128,129,129,129],[129,129,129,129,129,129,129,129,129,129,129,128,129,129,128,129,129,129,129,129,129,129,129,129,129,129,129,129,148,149,149,149]]
},{
name:"background_object",width:32,height:18,linkWithCollision:!1,visible:1,tilesetName:"media/graphics/sprites/background/ice.png",
repeat:!1,preRender:!1,distance:"1",tilesize:30,foreground:!1,data:[[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,
0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,
0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,111,112,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0]]
},{
name:"background_object_small",width:32,height:18,linkWithCollision:!1,visible:1,tilesetName:"media/graphics/sprites/background/ice-small.png",repeat:!1,preRender:!1,distance:"1",tilesize:30,foreground:!1,data:[[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,
0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,70,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,70,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,
0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,
0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,66,0,26,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0]]
},{
name:"platform_layer_big",width:32,height:18,linkWithCollision:!1,visible:1,tilesetName:"media/graphics/sprites/background/platform-big.png",repeat:!1,preRender:!1,distance:"1",tilesize:30,foreground:!1,data:[[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],
[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,
0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,235,236,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,263,264,0,0],[0,0,
0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0]]
},{
name:"collision",width:32,height:18,linkWithCollision:!1,visible:1,tilesetName:"",repeat:!1,preRender:!1,distance:1,tilesize:30,foreground:!1,data:[[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,1,1,1,0,0,0,0,0,0,0,0,1,1,0,0,0,0,0,1,1,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,1,1,0,0,0,0,0,0,0,1,1,0,0],[0,0,1,1,0,0,0,0,0,0,0,0,
0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,1,1,0,0,0,0,0,0,0,0,0,0,0,0,0,0,1,1,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,1,1,0,0,0,0,0,0,0,0,0,0,0,0,1,1],[0,0,0,0,0,0,1,1,0,0,1,1,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[1,1,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,1,1,0,0,0,0,1,1,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,1,1,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,1,1,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,1,1,0,0,0,0,0,0,0,0,0,0,0,0,0,0,1,1,0,0,0,1,1,0,0,0,0,0],
[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,1,1,1,1,0,0,0,0,1,1,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,1,1,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,1,1,1,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1]]
},{
name:"platform_layer",width:32,height:18,linkWithCollision:!1,visible:1,tilesetName:"media/graphics/sprites/background/platform.png",
repeat:!1,preRender:!1,distance:"1",tilesize:30,foreground:!1,data:[[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,102,117,104,0,0,0,0,0,0,0,0,102,104,0,0,0,0,0,102,104,0,0,0,0,0,65,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,102,104,0,0,0,0,0,0,0,102,104,0,0],[0,0,102,104,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,102,104,0,0,0,0,0,0,0,0,0,0,0,0,0,0,102,104,0,0,0,0,0,0],[0,
0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,102,104,0,0,0,0,0,0,0,0,0,0,0,0,102,104],[0,0,0,0,0,0,102,104,0,0,102,104,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[102,104,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,102,104,0,0,0,0,102,104,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,121,0,0,0,102,104,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,102,104,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,102,104,0,0,0,0,0,0,0,0,0,0,0,0,0,0,102,104,0,0,0,102,104,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,
0,0,0],[0,0,0,0,0,0,0,102,117,117,104,0,0,0,0,102,104,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,102,104,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,102,117,104,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,56,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,120,0,0,0,0,0,0,0,0,0,0,0,0,0,83,0,0,0,0],[32,32,32,32,32,32,32,32,32,32,32,32,32,32,32,32,32,32,32,32,32,32,32,32,32,32,32,32,32,32,32,32]]
}]
};
LevelLevel4Resources=[new ig.Image("media/graphics/sprites/background/bg_blue.png"),new ig.Image("media/graphics/sprites/background/ice.png"),
new ig.Image("media/graphics/sprites/background/ice-small.png"),new ig.Image("media/graphics/sprites/background/platform-big.png"),new ig.Image("media/graphics/sprites/background/platform.png")]
});
ig.baked=!0;

ig.module("game.entities.bat").requires("game.entities.enemy").defines(function(){
EntityBat=EntityEnemy.extend({
size:{
x:58,y:31
},gravityFactor:0,animSheet:new ig.AnimationSheet("media/graphics/sprites/enemies/bat.png",58,31),isBat:!0,speed:80,init:function(b,c,d){
this.parent(b,c,d);
this.addAnim("walk",0.01,[0,1]);
this.addAnim("run",0.01,[0,1]);
this.addAnim("dead",1,[2]);
0.5<Math.random()&&(this.isLeft=!1,this.currentAnim.flip.x=!0)
},update:function(){
this.parent();
this.currentAnim.flip.x=!this.isLeft;

0<this.reviveTimer.delta()&&this.dead&&(this.dead=!1,this.currentAnim=this.anims.walk);
this.vel.x=this.speed*(this.isLeft?-1:1)
}
})
});
ig.baked=!0;

ig.module("game.levels.level5").requires("impact.image","game.entities.coin","game.entities.wall","game.entities.portal","game.entities.spawn-point","game.entities.edge","game.entities.door","game.entities.chain-weight","game.entities.slime","game.entities.bat","game.entities.gun","game.entities.life","game.entities.gem-board").defines(function(){
LevelLevel5={
entities:[{
type:"EntityCoin",x:880,y:74
},{
type:"EntityCoin",x:880,y:34
},{
type:"EntityWall",x:956,y:0,settings:{
size:{
x:24,y:540
}
}
},{
type:"EntityPortal",
x:693,y:48,settings:{
num:1
}
},{
type:"EntitySpawnPoint",x:28,y:12
},{
type:"EntityCoin",x:880,y:114
},{
type:"EntityCoin",x:612,y:226
},{
type:"EntityEdge",x:428,y:120,settings:{
size:{
x:8,y:24
}
}
},{
type:"EntityCoin",x:548,y:226
},{
type:"EntityCoin",x:740,y:226
},{
type:"EntityCoin",x:804,y:226
},{
type:"EntityCoin",x:868,y:342
},{
type:"EntityCoin",x:540,y:346
},{
type:"EntityCoin",x:808,y:342
},{
type:"EntityWall",x:324,y:0,settings:{
size:{
x:102,y:420
}
}
},{
type:"EntityCoin",x:480,y:346
},{
type:"EntityDoor",x:881,y:430
},
{
type:"EntityEdge",x:872,y:244,settings:{
size:{
x:8,y:24
}
}
},{
type:"EntityPortal",x:237,y:498,settings:{
num:1
}
},{
type:"EntityWall",x:-20,y:0,settings:{
size:{
x:24,y:540
}
}
},{
type:"EntityChainWeight",x:330,y:430
},{
type:"EntitySlime",x:564,y:242
},{
type:"EntitySlime",x:824,y:362
},{
type:"EntitySlime",x:508,y:122
},{
type:"EntityCoin",x:464,y:38
},{
type:"EntityCoin",x:464,y:78
},{
type:"EntityCoin",x:464,y:118
},{
type:"EntityCoin",x:676,y:226
},{
type:"EntityCoin",x:676,y:466
},{
type:"EntityEdge",x:504,y:244,settings:{
size:{
x:8,
y:24
}
}
},{
type:"EntityEdge",x:632,y:120,settings:{
size:{
x:8,y:24
}
}
},{
type:"EntityEdge",x:944,y:360,settings:{
size:{
x:8,y:24
}
}
},{
type:"EntityEdge",x:748,y:360,settings:{
size:{
x:8,y:24
}
}
},{
type:"EntityBat",x:64,y:276
},{
type:"EntityBat",x:156,y:200
},{
type:"EntityBat",x:132,y:352
},{
type:"EntityBat",x:112,y:124
},{
type:"EntityEdge",x:8,y:128,settings:{
size:{
x:8,y:24
}
}
},{
type:"EntityEdge",x:8,y:204,settings:{
size:{
x:8,y:24
}
}
},{
type:"EntityEdge",x:312,y:352,settings:{
size:{
x:8,y:24
}
}
},{
type:"EntityEdge",x:312,
y:272,settings:{
size:{
x:8,y:24
}
}
},{
type:"EntityEdge",x:312,y:204,settings:{
size:{
x:76,y:24
}
}
},{
type:"EntityEdge",x:312,y:128,settings:{
size:{
x:8,y:24
}
}
},{
type:"EntityEdge",x:4,y:352,settings:{
size:{
x:8,y:24
}
}
},{
type:"EntityEdge",x:8,y:280,settings:{
size:{
x:8,y:24
}
}
},{
type:"EntityGun",x:284,y:479.5
},{
type:"EntityLife",x:32,y:12,settings:{
num:1
}
},{
type:"EntityLife",x:64,y:12,settings:{
num:2
}
},{
type:"EntityLife",x:96,y:12,settings:{
num:3
}
},{
type:"EntityGemBoard",x:476,y:8
}],layer:[{
name:"background",
width:32,height:18,linkWithCollision:!1,visible:1,tilesetName:"media/graphics/sprites/background/bg_blue.png",repeat:!1,preRender:!1,distance:"1",tilesize:30,foreground:!1,data:[[99,100,101,102,103,104,105,106,107,108,109,110,111,112,43,43,44,45,46,47,48,49,49,49,49,49,49,49,49,173,174,175],[131,132,133,134,135,136,137,138,139,140,141,142,143,144,63,43,43,44,45,46,47,48,49,69,69,69,69,69,69,143,144,145],[163,164,165,166,167,168,169,170,171,172,173,174,175,176,83,63,63,43,44,45,46,47,48,49,89,89,89,
89,89,143,144,145],[99,100,101,102,103,104,105,106,99,100,101,102,103,104,103,83,83,43,43,44,45,46,47,48,49,109,109,109,109,143,144,145],[46,47,48,49,49,48,49,49,49,49,49,49,49,49,49,49,103,63,43,43,44,45,46,47,48,49,129,129,129,143,144,145],[48,49,49,69,69,68,69,69,69,69,69,69,69,69,69,69,48,49,49,48,49,48,49,46,47,48,49,149,149,143,144,145],[48,49,69,89,89,88,89,89,89,89,89,89,89,89,89,89,68,69,69,68,69,68,69,48,49,49,48,49,49,147,148,149],[47,48,49,109,109,108,109,109,109,109,109,109,109,109,109,
109,88,89,89,88,89,88,89,68,69,69,68,69,48,49,47,48],[45,46,47,48,49,128,129,129,129,129,129,129,129,129,129,129,108,109,109,108,109,108,109,88,89,89,88,89,68,69,67,68],[44,45,46,47,48,49,149,149,149,149,149,149,149,149,149,149,128,129,129,128,129,128,129,108,109,109,108,109,88,89,87,88],[43,43,43,43,43,43,43,43,43,43,43,43,43,43,43,43,44,43,43,43,44,43,43,43,43,43,43,43,43,43,44,45],[63,63,63,63,63,63,63,63,63,63,63,63,63,63,63,63,64,63,63,63,64,63,63,63,63,63,63,63,43,44,45,46],[83,83,83,83,83,
83,83,83,83,83,83,83,83,83,83,83,84,83,83,83,84,83,83,43,44,45,46,47,48,49,49,49],[49,49,49,49,49,49,49,49,49,49,49,48,49,49,48,49,49,49,49,49,49,49,49,49,49,49,49,49,68,69,69,69],[69,69,69,69,69,69,69,69,69,69,69,68,69,69,68,69,69,69,69,69,69,69,69,69,69,69,69,69,88,89,89,89],[89,89,89,89,89,89,89,89,89,89,89,88,89,89,88,89,89,89,89,89,89,89,89,89,89,89,89,89,108,109,109,109],[109,109,109,109,109,109,109,109,109,109,109,108,109,109,108,109,109,109,109,109,109,109,109,109,109,109,109,109,128,129,
129,129],[129,129,129,129,129,129,129,129,129,129,129,128,129,129,128,129,129,129,129,129,129,129,129,129,129,129,129,129,148,149,149,149]]
},{
name:"background_object",width:32,height:18,linkWithCollision:!1,visible:1,tilesetName:"media/graphics/sprites/background/ice.png",repeat:!1,preRender:!1,distance:"1",tilesize:30,foreground:!1,data:[[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,
0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,
0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,
0,0,0,0,0,0,0,0,0,0,0]]
},{
name:"ice_small",width:32,height:18,linkWithCollision:!1,visible:1,tilesetName:"media/graphics/sprites/background/ice-small.png",repeat:!1,preRender:!1,distance:"1",tilesize:30,foreground:!1,data:[[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,
0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,66,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,
0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,68,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[49,34,32,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,33,26,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0]]
},{
name:"platform_layer",width:32,height:18,linkWithCollision:!1,visible:1,tilesetName:"media/graphics/sprites/background/platform.png",
repeat:!1,preRender:!1,distance:"1",tilesize:30,foreground:!1,data:[[0,0,0,0,0,0,0,0,0,0,0,45,45,45,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,45,45,45,0,0,0,0,0,0,0,0,0,0,0,0,122,0,0,0,0,0],[32,32,32,0,0,0,0,0,0,0,0,45,45,45,0,0,0,103,117,117,117,117,117,117,117,117,117,117,105,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,45,45,45,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,45,45,45,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,45,45,45,32,32,32,32,32,32,33,0,0,0,
0,31,32,32,32,32,32,32],[0,0,0,0,0,0,0,0,0,0,0,45,45,45,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,45,45,45,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,45,45,45,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,45,45,45,0,0,0,103,117,117,117,117,117,117,117,117,117,117,105,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,45,45,45,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,45,45,45,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,45,45,45,0,0,0,0,
0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,45,45,45,32,32,32,32,32,32,33,0,0,0,0,31,32,32,32,32,32,32],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,120,0,0,0,0],[32,32,32,32,32,32,32,32,32,32,32,32,32,32,32,32,32,32,32,32,32,32,32,32,32,32,32,32,32,32,32,32]]
},{
name:"collision",width:32,height:18,linkWithCollision:!1,visible:1,tilesetName:"",repeat:!1,
preRender:!1,distance:1,tilesize:30,foreground:!0,data:[[0,0,0,0,0,0,0,0,0,0,0,1,1,1,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,1,1,1,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[1,1,1,0,0,0,0,0,0,0,0,1,1,1,0,0,0,1,1,1,1,1,1,1,1,1,1,1,1,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,1,1,1,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,1,1,1,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,1,1,1,1,1,1,1,1,1,1,0,0,0,0,1,1,1,1,1,1,1],[0,0,0,0,0,0,0,0,0,0,0,1,1,1,0,0,0,0,0,0,0,0,0,0,
0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,1,1,1,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,1,1,1,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,1,1,1,0,0,0,1,1,1,1,1,1,1,1,1,1,1,1,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,1,1,1,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,1,1,1,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,1,1,1,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,1,1,1,1,1,1,1,1,1,1,0,0,0,0,1,1,1,1,1,1,1],[0,0,0,0,0,0,0,0,0,0,0,
0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1]]
}]
};
LevelLevel5Resources=[new ig.Image("media/graphics/sprites/background/bg_blue.png"),new ig.Image("media/graphics/sprites/background/ice.png"),new ig.Image("media/graphics/sprites/background/ice-small.png"),new ig.Image("media/graphics/sprites/background/platform.png")]
});

ig.baked=!0;

ig.module("game.levels.level6").requires("impact.image","game.entities.coin","game.entities.spawn-point","game.entities.edge","game.entities.wall","game.entities.door","game.entities.spikes","game.entities.slime","game.entities.chain-weight","game.entities.bat","game.entities.gun","game.entities.life","game.entities.gem-board").defines(function(){
LevelLevel6={
entities:[{
type:"EntityCoin",x:340,y:194
},{
type:"EntitySpawnPoint",x:52,y:72
},{
type:"EntityEdge",x:-16,y:488
},{
type:"EntityEdge",x:952,y:484
},
{
type:"EntityWall",x:956,y:0,settings:{
size:{
x:24,y:540
}
}
},{
type:"EntityDoor",x:77,y:430
},{
type:"EntityCoin",x:180,y:470
},{
type:"EntityCoin",x:228,y:470
},{
type:"EntityWall",x:-20,y:0,settings:{
size:{
x:24,y:540
}
}
},{
type:"EntityCoin",x:468,y:78
},{
type:"EntityCoin",x:428,y:78
},{
type:"EntityCoin",x:388,y:78
},{
type:"EntityCoin",x:348,y:78
},{
type:"EntityCoin",x:284,y:194
},{
type:"EntityCoin",x:228,y:194
},{
type:"EntitySpikes",x:104,y:336
},{
type:"EntitySlime",x:532,y:482
},{
type:"EntityCoin",x:480,y:314
},{
type:"EntityCoin",
x:532,y:314
},{
type:"EntityChainWeight",x:420,y:280
},{
type:"EntitySlime",x:688,y:482
},{
type:"EntitySlime",x:364,y:482
},{
type:"EntityBat",x:356,y:412
},{
type:"EntityEdge",x:940,y:400,settings:{
size:{
x:12,y:24
}
}
},{
type:"EntityEdge",x:12,y:404,settings:{
size:{
x:12,y:24
}
}
},{
type:"EntityGun",x:356,y:331.5
},{
type:"EntityLife",x:32,y:12,settings:{
num:1
}
},{
type:"EntityLife",x:64,y:12,settings:{
num:2
}
},{
type:"EntityLife",x:96,y:12,settings:{
num:3
}
},{
type:"EntityGemBoard",x:476,y:8
}],layer:[{
name:"background",
width:32,height:18,linkWithCollision:!1,visible:1,tilesetName:"media/graphics/sprites/background/bg_blue.png",repeat:!1,preRender:!1,distance:"1",tilesize:30,foreground:!1,data:[[99,100,101,102,103,104,105,106,107,108,109,110,111,112,43,43,44,45,46,47,48,49,49,49,49,49,49,49,49,173,174,175],[131,132,133,134,135,136,137,138,139,140,141,142,143,144,63,43,43,44,45,46,47,48,49,69,69,69,69,69,69,143,144,145],[163,164,165,166,167,168,169,170,171,172,173,174,175,176,83,63,63,43,44,45,46,47,48,49,89,89,89,
89,89,143,144,145],[99,100,101,102,103,104,105,106,99,100,101,102,103,104,103,83,83,43,43,44,45,46,47,48,49,109,109,109,109,143,144,145],[46,47,48,49,49,48,49,49,49,49,49,49,49,49,49,49,103,63,43,43,44,45,46,47,48,49,129,129,129,143,144,145],[48,49,49,69,69,68,69,69,69,69,69,69,69,69,69,69,48,49,49,48,49,48,49,46,47,48,49,149,149,143,144,145],[48,49,69,89,89,88,89,89,89,89,89,89,89,89,89,89,68,69,69,68,69,68,69,48,49,49,48,49,49,147,148,149],[47,48,49,109,109,108,109,109,109,109,109,109,109,109,109,
109,88,89,89,88,89,88,89,68,69,69,68,69,48,49,47,48],[45,46,47,48,49,128,129,129,129,129,129,129,129,129,129,129,108,109,109,108,109,108,109,88,89,89,88,89,68,69,67,68],[44,45,46,47,48,49,149,149,149,149,149,149,149,149,149,149,128,129,129,128,129,128,129,108,109,109,108,109,88,89,87,88],[43,43,43,43,43,43,43,43,43,43,43,43,43,43,43,43,44,43,43,43,44,43,43,43,43,43,43,43,43,43,44,45],[63,63,63,63,63,63,63,63,63,63,63,63,63,63,63,63,64,63,63,63,64,63,63,63,63,63,63,63,43,44,45,46],[83,83,83,83,83,
83,83,83,83,83,83,83,83,83,83,83,84,83,83,83,84,83,83,43,44,45,46,47,48,49,49,49],[49,49,49,49,49,49,49,49,49,49,49,48,49,49,48,49,49,49,49,49,49,49,49,49,49,49,49,49,68,69,69,69],[69,69,69,69,69,69,69,69,69,69,69,68,69,69,68,69,69,69,69,69,69,69,69,69,69,69,69,69,88,89,89,89],[89,89,89,89,89,89,89,89,89,89,89,88,89,89,88,89,89,89,89,89,89,89,89,89,89,89,89,89,108,109,109,109],[109,109,109,109,109,109,109,109,109,109,109,108,109,109,108,109,109,109,109,109,109,109,109,109,109,109,109,109,128,129,
129,129],[129,129,129,129,129,129,129,129,129,129,129,128,129,129,128,129,129,129,129,129,129,129,129,129,129,129,129,129,148,149,149,149]]
},{
name:"background_object",width:32,height:18,linkWithCollision:!1,visible:1,tilesetName:"media/graphics/sprites/background/ice.png",repeat:!1,preRender:!1,distance:"1",tilesize:30,foreground:!1,data:[[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,
0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[111,112,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],
[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,
0,0,0,0,0,0,0,0,0,0,0,0,0]]
},{
name:"ice_small",width:32,height:18,linkWithCollision:!1,visible:1,tilesetName:"media/graphics/sprites/background/ice-small.png",repeat:!1,preRender:!1,distance:"1",tilesize:30,foreground:!1,data:[[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,34,32,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,
0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,34,70,0,0,0,
0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,66,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,34,32,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0]]
},{
name:"platform_layer",width:32,height:18,linkWithCollision:!1,visible:1,tilesetName:"media/graphics/sprites/background/platform.png",
repeat:!1,preRender:!1,distance:"1",tilesize:30,foreground:!1,data:[[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[117,117,117,117,117,117,117,117,117,117,117,117,117,117,117,117,117,104,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,
0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,122,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,102,117,117,117,117,117,117,117,117,117,117,117,117,117,117,104,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,34,32,32,32,32,32,32,32,32,32,32,32,32,32,32,32,32,32,32,32,32,32,32,
32,48,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,120,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[32,32,32,32,32,32,32,32,32,32,32,32,32,32,32,32,32,32,32,32,32,32,32,32,32,32,32,32,32,32,32,32]]
},{
name:"collision",width:32,height:18,linkWithCollision:!1,visible:1,tilesetName:"",repeat:!1,preRender:!1,distance:1,tilesize:30,
foreground:!0,data:[[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,
0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,
0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1]]
}]
};
LevelLevel6Resources=[new ig.Image("media/graphics/sprites/background/bg_blue.png"),new ig.Image("media/graphics/sprites/background/ice.png"),new ig.Image("media/graphics/sprites/background/ice-small.png"),new ig.Image("media/graphics/sprites/background/platform.png")]
});
ig.baked=!0;

ig.module("game.entities.spider").requires("game.entities.enemy").defines(function(){
EntitySpider=EntityEnemy.extend({
size:{
x:50,y:34
},gravityFactor:0,animSheet:new ig.AnimationSheet("media/graphics/sprites/enemies/spider.png",50,34),speed:60,init:function(b,c,d){
this.parent(b,c,d);
this.addAnim("walk",0.5,[1,2]);
this.addAnim("run",0.2,[1,2]);
this.addAnim("dead",1,[3]);
0.5<Math.random()&&(this.isLeft=!1,this.currentAnim.flip.x=!0)
},update:function(){
this.parent();
this.currentAnim.flip.x=!this.isLeft;

0>=this.currentAnim.alpha&&this.kill();
if(this.dead)this.vel.x=0,this.currentAnim.alpha-=0.02;
else{
var b=ig.game.getEntitiesByType(EntityPlayer)[0];
if(b){
var c=this.pos.y-b.pos.y-7;
3>=c&&-3<=c&&b.pos.x<this.pos.x==this.isLeft?(this.speed=300,this.currentAnim=this.anims.run):(this.speed=60,this.currentAnim=this.anims.walk)
}this.vel.x=this.speed*(this.isLeft?-1:1)
}
},check:function(b){
!this.dead&&0<this.coolDownTimer.delta()&&(b.receiveDamage(3,this.pos.x<b.pos.x?"left":"right"),this.coolDownTimer.set(0.1))
}
})
});

ig.baked=!0;

ig.module("game.levels.level7").requires("impact.image","game.entities.portal","game.entities.wall","game.entities.weak-platform","game.entities.door","game.entities.spawn-point","game.entities.coin","game.entities.spider","game.entities.edge","game.entities.life","game.entities.gem-board").defines(function(){
LevelLevel7={
entities:[{
type:"EntityPortal",x:709,y:198,settings:{
num:5
}
},{
type:"EntityPortal",x:349,y:288,settings:{
num:11
}
},{
type:"EntityWall",x:266,y:0,settings:{
size:{
x:38,y:540
}
}
},{
type:"EntityWall",
x:-20,y:0,settings:{
size:{
x:24,y:540
}
}
},{
type:"EntityPortal",x:221,y:78,settings:{
num:1
}
},{
type:"EntityPortal",x:349,y:78,settings:{
num:3
}
},{
type:"EntityPortal",x:717,y:78,settings:{
num:7
}
},{
type:"EntityPortal",x:905,y:78,settings:{
num:6
}
},{
type:"EntityPortal",x:913,y:288,settings:{
num:10
}
},{
type:"EntityPortal",x:709,y:288,settings:{
num:12
}
},{
type:"EntityPortal",x:353,y:498,settings:{
num:13
}
},{
type:"EntityWeakPlatform",x:120,y:405
},{
type:"EntityDoor",x:369,y:340
},{
type:"EntityPortal",x:573,y:198,
settings:{
num:3
}
},{
type:"EntitySpawnPoint",x:40,y:48
},{
type:"EntityPortal",x:917,y:408,settings:{
num:2
}
},{
type:"EntityPortal",x:345,y:198,settings:{
num:2
}
},{
type:"EntityPortal",x:705,y:408,settings:{
num:1
}
},{
type:"EntityWeakPlatform",x:780,y:405
},{
type:"EntityPortal",x:917,y:498,settings:{
num:5
}
},{
type:"EntityPortal",x:705,y:498,settings:{
num:6
}
},{
type:"EntityWeakPlatform",x:810,y:405
},{
type:"EntityPortal",x:225,y:498,settings:{
num:11
}
},{
type:"EntityPortal",x:573,y:288,settings:{
num:8
}
},{
type:"EntityPortal",
x:49,y:198,settings:{
num:4
}
},{
type:"EntityPortal",x:221,y:408,settings:{
num:7
}
},{
type:"EntityPortal",x:53,y:498,settings:{
num:10
}
},{
type:"EntityPortal",x:557,y:498,settings:{
num:12
}
},{
type:"EntityPortal",x:573,y:408,settings:{
num:13
}
},{
type:"EntityPortal",x:53,y:408,settings:{
num:8
}
},{
type:"EntityPortal",x:901,y:198,settings:{
num:4
}
},{
type:"EntityWeakPlatform",x:150,y:405
},{
type:"EntityWeakPlatform",x:90,y:405
},{
type:"EntityWeakPlatform",x:780,y:195
},{
type:"EntityWeakPlatform",x:810,y:195
},{
type:"EntityCoin",
x:432,y:50
},{
type:"EntityCoin",x:536,y:50
},{
type:"EntityCoin",x:484,y:50
},{
type:"EntityCoin",x:400,y:262
},{
type:"EntityCoin",x:440,y:262
},{
type:"EntityCoin",x:480,y:262
},{
type:"EntityCoin",x:440,y:170
},{
type:"EntityCoin",x:796,y:270
},{
type:"EntityCoin",x:812,y:50
},{
type:"EntityCoin",x:768,y:50
},{
type:"EntityCoin",x:796,y:242
},{
type:"EntityCoin",x:488,y:170
},{
type:"EntityCoin",x:120,y:474
},{
type:"EntityCoin",x:792,y:378
},{
type:"EntityWall",x:956,y:0,settings:{
size:{
x:24,y:540
}
}
},{
type:"EntityWall",
x:626,y:0,settings:{
size:{
x:38,y:540
}
}
},{
type:"EntityCoin",x:104,y:170
},{
type:"EntitySpider",x:160,y:266
},{
type:"EntityEdge",x:4,y:272,settings:{
size:{
x:8,y:24
}
}
},{
type:"EntityEdge",x:260,y:272,settings:{
size:{
x:8,y:24
}
}
},{
type:"EntityLife",x:32,y:12,settings:{
num:1
}
},{
type:"EntityLife",x:64,y:12,settings:{
num:2
}
},{
type:"EntityLife",x:96,y:12,settings:{
num:3
}
},{
type:"EntityGemBoard",x:476,y:8
}],layer:[{
name:"background",width:32,height:18,linkWithCollision:!1,visible:1,tilesetName:"media/graphics/sprites/background/bg_blue.png",
repeat:!1,preRender:!1,distance:"1",tilesize:30,foreground:!1,data:[[99,100,101,102,103,104,105,106,107,108,109,110,111,112,43,43,44,45,46,47,48,49,49,49,49,49,49,49,49,173,174,175],[131,132,133,134,135,136,137,138,139,140,141,142,143,144,63,43,43,44,45,46,47,48,49,69,69,69,69,69,69,143,144,145],[163,164,165,166,167,168,169,170,171,172,173,174,175,176,83,63,63,43,44,45,46,47,48,49,89,89,89,89,89,143,144,145],[99,100,101,102,103,104,105,106,99,100,101,102,103,104,103,83,83,43,43,44,45,46,47,48,49,
109,109,109,109,143,144,145],[46,47,48,49,49,48,49,49,49,49,49,49,49,49,49,49,103,63,43,43,44,45,46,47,48,49,129,129,129,143,144,145],[48,49,49,69,69,68,69,69,69,69,69,69,69,69,69,69,48,49,49,48,49,109,109,46,47,48,49,149,149,143,144,145],[48,49,69,89,89,88,89,89,89,89,89,89,89,89,89,89,68,69,69,68,69,68,69,48,49,49,48,49,49,147,148,149],[47,48,49,109,109,108,109,109,109,109,109,109,109,109,109,109,88,89,89,88,89,88,89,68,69,69,68,69,48,49,47,48],[45,46,47,48,49,128,129,129,129,129,129,129,129,129,
129,129,108,109,109,108,109,108,109,88,89,89,88,89,68,69,67,68],[44,45,46,47,48,49,149,149,149,149,149,149,149,149,149,149,128,129,129,128,129,128,129,108,109,109,108,109,88,89,87,88],[43,43,43,43,43,43,43,43,43,43,43,43,43,43,43,43,44,43,43,43,44,43,43,43,43,43,43,43,43,43,44,45],[63,63,63,63,63,63,63,63,63,63,63,63,63,63,63,63,64,63,63,63,64,63,63,63,63,63,63,63,43,44,45,46],[83,83,83,83,83,83,83,83,83,83,83,83,83,83,83,83,84,83,83,83,84,83,83,43,44,45,46,47,48,49,49,49],[49,49,49,49,49,49,49,49,
49,49,49,48,49,49,48,49,49,49,49,49,49,49,49,49,49,49,49,49,68,69,69,69],[69,69,69,69,69,69,69,69,69,69,69,68,69,69,68,69,69,69,69,69,69,69,69,69,69,69,69,69,88,89,89,89],[89,89,89,89,89,89,89,89,89,89,89,88,89,89,88,89,89,89,89,89,89,89,89,89,89,89,89,89,108,109,109,109],[109,109,109,109,109,109,109,109,109,109,109,108,109,109,108,109,109,109,109,109,109,109,109,109,109,109,109,109,128,129,129,129],[129,129,129,129,129,129,129,129,129,129,129,128,129,129,128,129,129,129,129,129,129,129,129,129,129,
129,129,129,148,149,149,149]]
},{
name:"background_object",width:32,height:18,linkWithCollision:!1,visible:1,tilesetName:"media/graphics/sprites/background/ice.png",repeat:!1,preRender:!1,distance:"1",tilesize:30,foreground:!1,data:[[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,
0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,
0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0]]
},{
name:"collision",width:32,height:18,linkWithCollision:!1,visible:1,tilesetName:"",repeat:!1,
preRender:!1,distance:1,tilesize:30,foreground:!1,data:[[0,0,0,0,0,0,0,0,0,1,0,0,0,0,0,0,0,0,0,0,0,1,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,1,0,0,0,0,0,0,0,0,0,0,0,1,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,1,0,0,0,0,0,0,0,0,0,0,0,1,0,0,0,0,0,0,0,0,0,0],[1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1],[0,0,0,0,0,0,0,0,0,1,0,0,0,0,0,0,0,0,0,0,0,1,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,1,0,0,0,0,0,0,0,0,0,0,0,1,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,1,0,0,0,0,0,0,0,0,0,0,0,1,0,0,
0,0,0,0,0,0,0,0],[1,1,1,1,1,0,0,0,0,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1],[0,0,0,0,0,0,0,0,0,1,0,0,0,0,0,0,0,0,0,0,0,1,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,1,0,0,0,0,0,0,0,0,0,0,0,1,0,0,0,0,0,0,0,0,0,0],[1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1],[0,0,0,0,0,0,0,0,0,1,0,0,0,0,0,0,0,0,0,0,0,1,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,1,0,0,0,0,0,0,0,0,0,0,0,1,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,1,0,0,0,0,0,0,0,0,0,0,0,1,0,0,0,0,0,0,0,0,0,0],[1,1,1,1,1,1,1,1,1,1,1,
1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1],[0,0,0,0,0,0,0,0,0,1,0,0,0,0,0,0,0,0,0,0,0,1,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,1,0,0,0,0,0,0,0,0,0,0,0,1,0,0,0,0,0,0,0,0,0,0],[1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1]]
},{
name:"platform_layer",width:32,height:18,linkWithCollision:!1,visible:1,tilesetName:"media/graphics/sprites/background/platform.png",repeat:!1,preRender:!1,distance:"1",tilesize:30,foreground:!1,data:[[0,0,0,0,0,0,0,0,0,45,0,0,0,0,0,0,0,0,0,0,0,45,0,0,0,0,0,
0,0,0,0,0],[0,0,0,0,0,0,0,0,0,45,0,0,0,0,0,0,0,0,0,0,0,45,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,45,0,0,0,0,0,0,0,0,0,0,0,45,0,0,0,0,0,0,0,0,0,0],[32,32,32,32,32,32,32,32,32,45,32,32,32,32,32,32,32,32,32,32,32,45,32,32,32,32,32,32,32,32,32,32],[0,0,0,0,0,0,0,0,0,45,0,0,0,0,0,0,0,0,0,0,0,45,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,45,0,0,0,0,0,0,0,0,0,0,0,45,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,45,0,0,0,0,0,0,0,0,0,0,0,45,0,0,0,0,0,0,0,0,0,0],[32,32,32,32,32,0,0,0,0,45,32,32,32,32,32,32,32,32,32,
32,32,45,32,32,32,32,0,0,32,32,32,32],[0,0,0,0,0,0,0,0,0,45,0,0,0,0,0,0,0,0,0,0,0,45,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,45,0,0,0,0,0,0,0,0,0,0,0,45,0,0,0,0,0,0,0,0,0,0],[32,32,32,32,32,32,32,32,32,45,32,32,32,32,32,32,32,32,32,32,32,45,32,32,32,32,32,32,32,32,32,32],[0,0,0,0,0,0,0,0,0,45,0,0,0,0,0,0,0,0,0,0,0,45,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,45,0,0,0,0,0,0,0,0,0,0,0,45,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,45,0,0,0,0,120,0,0,0,0,0,0,45,0,0,0,0,0,0,0,0,0,0],[32,32,32,0,0,0,32,32,32,
45,32,32,32,32,32,32,32,32,32,32,32,45,32,32,32,32,0,0,32,32,32,32],[0,0,0,0,0,0,0,0,0,45,0,0,0,0,0,0,0,0,0,0,0,45,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,45,0,0,0,0,0,0,0,0,0,0,0,45,0,0,0,0,0,0,0,0,0,0],[32,32,32,32,32,32,32,32,32,32,32,32,32,32,32,32,32,32,32,32,32,32,32,32,32,32,32,32,32,32,32,32]]
}]
};
LevelLevel7Resources=[new ig.Image("media/graphics/sprites/background/bg_blue.png"),new ig.Image("media/graphics/sprites/background/ice.png"),new ig.Image("media/graphics/sprites/background/platform.png")]
});

ig.baked=!0;

ig.module("game.levels.level8").requires("impact.image","game.entities.weak-platform","game.entities.edge","game.entities.wall","game.entities.coin","game.entities.spawn-point","game.entities.door","game.entities.chain-weight","game.entities.spikes","game.entities.bat","game.entities.slime","game.entities.portal","game.entities.gun","game.entities.life","game.entities.gem-board").defines(function(){
LevelLevel8={
entities:[{
type:"EntityWeakPlatform",x:390,y:345
},{
type:"EntityWeakPlatform",x:120,y:345
},
{
type:"EntityEdge",x:-16,y:488
},{
type:"EntityEdge",x:952,y:484
},{
type:"EntityWall",x:956,y:0,settings:{
size:{
x:24,y:540
}
}
},{
type:"EntityCoin",x:796,y:470
},{
type:"EntityWeakPlatform",x:300,y:345
},{
type:"EntityWeakPlatform",x:270,y:345
},{
type:"EntitySpawnPoint",x:624,y:52
},{
type:"EntityDoor",x:893,y:430
},{
type:"EntityWall",x:-20,y:0,settings:{
size:{
x:24,y:540
}
}
},{
type:"EntityWeakPlatform",x:210,y:345
},{
type:"EntityCoin",x:672,y:166
},{
type:"EntityCoin",x:748,y:470
},{
type:"EntityCoin",x:768,y:166
},{
type:"EntityChainWeight",
x:600,y:130
},{
type:"EntitySpikes",x:884,y:336
},{
type:"EntityCoin",x:720,y:166
},{
type:"EntityWeakPlatform",x:240,y:345
},{
type:"EntityWeakPlatform",x:150,y:345
},{
type:"EntityWeakPlatform",x:180,y:345
},{
type:"EntityWeakPlatform",x:330,y:345
},{
type:"EntityCoin",x:32,y:470
},{
type:"EntityBat",x:536,y:412
},{
type:"EntityEdge",x:944,y:392,settings:{
size:{
x:8,y:28
}
}
},{
type:"EntityEdge",x:8,y:396,settings:{
size:{
x:8,y:28
}
}
},{
type:"EntityCoin",x:28,y:318
},{
type:"EntityCoin",x:72,y:318
},{
type:"EntityCoin",x:116,
y:318
},{
type:"EntityCoin",x:160,y:318
},{
type:"EntitySlime",x:100,y:482
},{
type:"EntitySlime",x:548,y:482
},{
type:"EntityWeakPlatform",x:360,y:345
},{
type:"EntityPortal",x:893,y:78,settings:{
num:1
}
},{
type:"EntityPortal",x:41,y:198,settings:{
num:1
}
},{
type:"EntityGun",x:88,y:183.5
},{
type:"EntityLife",x:32,y:12,settings:{
num:1
}
},{
type:"EntityLife",x:64,y:12,settings:{
num:2
}
},{
type:"EntityLife",x:96,y:12,settings:{
num:3
}
},{
type:"EntityGemBoard",x:476,y:8
}],layer:[{
name:"background",width:32,height:18,linkWithCollision:!1,
visible:1,tilesetName:"media/graphics/sprites/background/bg_blue.png",repeat:!1,preRender:!1,distance:"1",tilesize:30,foreground:!1,data:[[99,100,101,102,103,104,105,106,107,108,109,110,111,112,43,43,44,45,46,47,48,49,49,49,49,49,49,49,49,173,174,175],[131,132,133,134,135,136,137,138,139,140,141,142,143,144,63,43,43,44,45,46,47,48,49,69,69,69,69,69,69,143,144,145],[163,164,165,166,167,168,169,170,171,172,173,174,175,176,83,63,63,43,44,45,46,47,48,49,89,89,89,89,89,143,144,145],[99,100,101,102,103,
104,105,106,99,100,101,102,103,104,103,83,83,43,43,44,45,46,47,48,49,109,109,109,109,143,144,145],[46,47,48,49,49,48,49,49,49,49,49,49,49,49,49,49,103,63,43,43,44,45,46,47,48,49,129,129,129,143,144,145],[48,49,49,69,69,68,69,69,69,69,69,69,69,69,69,69,48,49,49,48,49,48,49,46,47,48,49,149,149,143,144,145],[48,49,69,89,89,88,89,89,89,89,89,89,89,89,89,89,68,69,69,68,69,68,69,48,49,49,48,49,49,147,148,149],[47,48,49,109,109,108,109,109,109,109,109,109,109,109,109,109,88,89,89,88,89,88,89,68,69,69,68,
69,48,49,47,48],[45,46,47,48,49,128,129,129,129,129,129,129,129,129,129,129,108,109,109,108,109,108,109,88,89,89,88,89,68,69,67,68],[44,45,46,47,48,49,149,149,149,149,149,149,149,149,149,149,128,129,129,128,129,128,129,108,109,109,108,109,88,89,87,88],[43,43,43,43,43,43,43,43,43,43,43,43,43,43,43,43,44,43,43,43,44,43,43,43,43,43,43,43,43,43,44,45],[63,63,63,63,63,63,63,63,63,63,63,63,63,63,63,63,64,63,63,63,64,63,63,63,63,63,63,63,43,44,45,46],[83,83,83,83,83,83,83,83,83,83,83,83,83,83,83,83,84,83,
83,83,84,83,83,43,44,45,46,47,48,49,49,49],[49,49,49,49,49,49,49,49,49,49,49,48,49,49,48,49,49,49,49,49,49,49,49,49,49,49,49,49,68,69,69,69],[69,69,69,69,69,69,69,69,69,69,69,68,69,69,68,69,69,69,69,69,69,69,69,69,69,69,69,69,88,89,89,89],[89,89,89,89,89,89,89,89,89,89,89,88,89,89,88,89,89,89,89,89,89,89,89,89,89,89,89,89,108,109,109,109],[109,109,109,109,109,109,109,109,109,109,109,108,109,109,108,109,109,109,109,109,109,109,109,109,109,109,109,109,128,129,129,129],[129,129,129,129,129,129,129,129,
129,129,129,128,129,129,128,129,129,129,129,129,129,129,129,129,129,129,129,129,148,149,149,149]]
},{
name:"ice_small",width:32,height:18,linkWithCollision:!1,visible:1,tilesetName:"media/graphics/sprites/background/ice-small.png",repeat:!1,preRender:!1,distance:"1",tilesize:30,foreground:!1,data:[[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,26,0,0,0,0,0],[0,0,
0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,70,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,
0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,68,0,0,0,0,0,34,32,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,33,32,0,0,0,0,0,66,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0]]
},{
name:"background_object",
width:32,height:18,linkWithCollision:!1,visible:1,tilesetName:"media/graphics/sprites/background/ice.png",repeat:!1,preRender:!1,distance:"1",tilesize:30,foreground:!1,data:[[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,
0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,
0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0]]
},{
name:"collision",width:32,height:18,linkWithCollision:!1,visible:1,tilesetName:"",repeat:!1,preRender:!1,distance:1,tilesize:30,foreground:!1,
data:[[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,1,1,1,1,1,1,1,1,1,1,1,1,1,1],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[1,1,1,1,1,1,0,0,0,0,0,1,1,1,1,1,
1,1,1,1,1,1,1,1,1,1,1,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,
0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1]]
},{
name:"platform_layer",width:32,height:18,linkWithCollision:!1,visible:1,tilesetName:"media/graphics/sprites/background/platform.png",repeat:!1,preRender:!1,distance:"1",tilesize:30,foreground:!1,data:[[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,
0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,102,117,117,117,117,117,117,117,117,117,117,117,117,117],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[117,117,117,117,117,104,0,0,0,0,0,102,117,117,117,117,117,117,117,117,117,117,117,117,117,117,104,0,0,0,0,0],[0,0,0,0,
0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[32,32,32,32,0,0,0,0,0,0,0,0,0,0,32,32,32,32,32,32,32,32,32,32,32,32,32,32,32,32,32,32],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,
0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,120,0,0,0],[32,32,32,32,32,32,32,32,32,32,32,32,32,32,32,32,32,32,32,32,32,32,32,32,32,32,32,32,32,32,32,32]]
}]
};
LevelLevel8Resources=[new ig.Image("media/graphics/sprites/background/bg_blue.png"),new ig.Image("media/graphics/sprites/background/ice-small.png"),new ig.Image("media/graphics/sprites/background/ice.png"),new ig.Image("media/graphics/sprites/background/platform.png")]
});
ig.baked=!0;

ig.module("game.levels.level9").requires("impact.image","game.entities.weak-platform","game.entities.wall","game.entities.spawn-point","game.entities.spikes","game.entities.coin","game.entities.bat","game.entities.edge","game.entities.slime","game.entities.door","game.entities.gun","game.entities.life","game.entities.gem-board").defines(function(){
LevelLevel9={
entities:[{
type:"EntityWeakPlatform",x:420,y:285
},{
type:"EntityWeakPlatform",x:360,y:285
},{
type:"EntityWall",x:956,y:0,settings:{
size:{
x:24,
y:540
}
}
},{
type:"EntitySpawnPoint",x:60,y:48
},{
type:"EntitySpikes",x:304,y:156
},{
type:"EntityWeakPlatform",x:540,y:285
},{
type:"EntityWeakPlatform",x:510,y:285
},{
type:"EntityWeakPlatform",x:480,y:285
},{
type:"EntityWeakPlatform",x:570,y:285
},{
type:"EntityWeakPlatform",x:600,y:285
},{
type:"EntityWeakPlatform",x:450,y:285
},{
type:"EntityWeakPlatform",x:660,y:285
},{
type:"EntityWeakPlatform",x:840,y:285
},{
type:"EntityWeakPlatform",x:690,y:285
},{
type:"EntityWeakPlatform",x:780,y:285
},{
type:"EntityWeakPlatform",
x:750,y:285
},{
type:"EntityWeakPlatform",x:390,y:285
},{
type:"EntityWeakPlatform",x:720,y:285
},{
type:"EntityWeakPlatform",x:180,y:285
},{
type:"EntityWeakPlatform",x:630,y:285
},{
type:"EntitySpikes",x:364,y:156
},{
type:"EntityWeakPlatform",x:240,y:285
},{
type:"EntitySpikes",x:424,y:156
},{
type:"EntitySpikes",x:484,y:156
},{
type:"EntitySpikes",x:544,y:156
},{
type:"EntityWeakPlatform",x:180,y:75
},{
type:"EntityWall",x:-20,y:0,settings:{
size:{
x:24,y:540
}
}
},{
type:"EntityWeakPlatform",x:210,y:75
},{
type:"EntityWeakPlatform",
x:240,y:75
},{
type:"EntityWeakPlatform",x:270,y:75
},{
type:"EntityWeakPlatform",x:300,y:75
},{
type:"EntityWeakPlatform",x:330,y:75
},{
type:"EntityWeakPlatform",x:360,y:75
},{
type:"EntityWeakPlatform",x:390,y:75
},{
type:"EntityWeakPlatform",x:420,y:75
},{
type:"EntityWeakPlatform",x:450,y:75
},{
type:"EntityWeakPlatform",x:480,y:75
},{
type:"EntityWeakPlatform",x:510,y:75
},{
type:"EntityWeakPlatform",x:540,y:75
},{
type:"EntityWeakPlatform",x:570,y:75
},{
type:"EntityWeakPlatform",x:600,y:75
},{
type:"EntityWeakPlatform",
x:630,y:75
},{
type:"EntityWeakPlatform",x:660,y:75
},{
type:"EntityWeakPlatform",x:690,y:75
},{
type:"EntityWeakPlatform",x:720,y:75
},{
type:"EntityWeakPlatform",x:750,y:75
},{
type:"EntityWeakPlatform",x:780,y:75
},{
type:"EntityWeakPlatform",x:810,y:75
},{
type:"EntityWeakPlatform",x:840,y:75
},{
type:"EntityWeakPlatform",x:870,y:75
},{
type:"EntityWeakPlatform",x:900,y:75
},{
type:"EntityWeakPlatform",x:930,y:75
},{
type:"EntityWeakPlatform",x:180,y:165
},{
type:"EntityWeakPlatform",x:210,y:165
},{
type:"EntityWeakPlatform",
x:240,y:165
},{
type:"EntityWeakPlatform",x:270,y:165
},{
type:"EntityWeakPlatform",x:300,y:165
},{
type:"EntityWeakPlatform",x:330,y:165
},{
type:"EntityWeakPlatform",x:360,y:165
},{
type:"EntityWeakPlatform",x:390,y:165
},{
type:"EntityWeakPlatform",x:420,y:165
},{
type:"EntityWeakPlatform",x:450,y:165
},{
type:"EntityWeakPlatform",x:480,y:165
},{
type:"EntityWeakPlatform",x:510,y:165
},{
type:"EntityWeakPlatform",x:540,y:165
},{
type:"EntityWeakPlatform",x:570,y:165
},{
type:"EntityWeakPlatform",x:600,y:165
},{
type:"EntityWeakPlatform",
x:630,y:165
},{
type:"EntityWeakPlatform",x:660,y:165
},{
type:"EntityWeakPlatform",x:690,y:165
},{
type:"EntityWeakPlatform",x:720,y:165
},{
type:"EntityWeakPlatform",x:750,y:165
},{
type:"EntityWeakPlatform",x:780,y:165
},{
type:"EntityWeakPlatform",x:810,y:165
},{
type:"EntityWeakPlatform",x:840,y:165
},{
type:"EntityWeakPlatform",x:870,y:165
},{
type:"EntityWeakPlatform",x:900,y:165
},{
type:"EntityWeakPlatform",x:930,y:165
},{
type:"EntityWeakPlatform",x:30,y:285
},{
type:"EntityWeakPlatform",x:60,y:285
},{
type:"EntityWeakPlatform",
x:150,y:285
},{
type:"EntityWeakPlatform",x:90,y:285
},{
type:"EntityWeakPlatform",x:120,y:285
},{
type:"EntityWeakPlatform",x:210,y:285
},{
type:"EntityWeakPlatform",x:270,y:285
},{
type:"EntityWeakPlatform",x:300,y:285
},{
type:"EntityWeakPlatform",x:330,y:285
},{
type:"EntityWeakPlatform",x:810,y:285
},{
type:"EntityWeakPlatform",x:870,y:285
},{
type:"EntityWeakPlatform",x:900,y:285
},{
type:"EntityWeakPlatform",x:930,y:285
},{
type:"EntityWeakPlatform",x:30,y:375
},{
type:"EntityWeakPlatform",x:60,y:375
},{
type:"EntityWeakPlatform",
x:90,y:375
},{
type:"EntityWeakPlatform",x:120,y:375
},{
type:"EntityWeakPlatform",x:150,y:375
},{
type:"EntityWeakPlatform",x:180,y:375
},{
type:"EntityWeakPlatform",x:210,y:375
},{
type:"EntityWeakPlatform",x:240,y:375
},{
type:"EntityWeakPlatform",x:270,y:375
},{
type:"EntityWeakPlatform",x:300,y:375
},{
type:"EntityWeakPlatform",x:330,y:375
},{
type:"EntityWeakPlatform",x:360,y:375
},{
type:"EntityWeakPlatform",x:390,y:375
},{
type:"EntityWeakPlatform",x:420,y:375
},{
type:"EntityWeakPlatform",x:450,y:375
},{
type:"EntityWeakPlatform",
x:480,y:375
},{
type:"EntityWeakPlatform",x:510,y:375
},{
type:"EntityWeakPlatform",x:540,y:375
},{
type:"EntityWeakPlatform",x:570,y:375
},{
type:"EntityWeakPlatform",x:600,y:375
},{
type:"EntityWeakPlatform",x:630,y:375
},{
type:"EntityWeakPlatform",x:660,y:375
},{
type:"EntityWeakPlatform",x:690,y:375
},{
type:"EntityWeakPlatform",x:720,y:375
},{
type:"EntityWeakPlatform",x:750,y:375
},{
type:"EntityWeakPlatform",x:780,y:375
},{
type:"EntityWeakPlatform",x:810,y:375
},{
type:"EntityWeakPlatform",x:840,y:375
},{
type:"EntityWeakPlatform",
x:870,y:375
},{
type:"EntityWeakPlatform",x:900,y:375
},{
type:"EntityWeakPlatform",x:930,y:375
},{
type:"EntityWeakPlatform",x:0,y:285
},{
type:"EntityWeakPlatform",x:0,y:375
},{
type:"EntitySpikes",x:244,y:156
},{
type:"EntitySpikes",x:184,y:156
},{
type:"EntitySpikes",x:124,y:156
},{
type:"EntitySpikes",x:64,y:156
},{
type:"EntitySpikes",x:4,y:156
},{
type:"EntityCoin",x:264,y:46
},{
type:"EntityCoin",x:312,y:46
},{
type:"EntityCoin",x:360,y:46
},{
type:"EntityCoin",x:408,y:46
},{
type:"EntityCoin",x:680,y:142
},{
type:"EntityCoin",
x:724,y:142
},{
type:"EntityCoin",x:768,y:142
},{
type:"EntityCoin",x:812,y:142
},{
type:"EntityCoin",x:856,y:142
},{
type:"EntityCoin",x:900,y:142
},{
type:"EntityCoin",x:456,y:46
},{
type:"EntitySpikes",x:904,y:276
},{
type:"EntitySpikes",x:844,y:276
},{
type:"EntitySpikes",x:784,y:276
},{
type:"EntitySpikes",x:724,y:276
},{
type:"EntitySpikes",x:604,y:156
},{
type:"EntityBat",x:416,y:224
},{
type:"EntityEdge",x:944,y:212,settings:{
size:{
x:8,y:24
}
}
},{
type:"EntityEdge",x:8,y:216,settings:{
size:{
x:8,y:24
}
}
},{
type:"EntitySpikes",
x:4,y:366
},{
type:"EntityCoin",x:324,y:350
},{
type:"EntityCoin",x:228,y:350
},{
type:"EntityCoin",x:276,y:350
},{
type:"EntitySpikes",x:64,y:366
},{
type:"EntityCoin",x:372,y:350
},{
type:"EntitySpikes",x:124,y:366
},{
type:"EntitySlime",x:652,y:484
},{
type:"EntitySlime",x:840,y:484
},{
type:"EntitySlime",x:748,y:484
},{
type:"EntitySlime",x:44,y:484
},{
type:"EntitySlime",x:144,y:484
},{
type:"EntitySlime",x:252,y:484
},{
type:"EntityEdge",x:940,y:484
},{
type:"EntityEdge",x:-12,y:484
},{
type:"EntityCoin",x:252,y:322
},{
type:"EntitySlime",
x:348,y:484
},{
type:"EntitySlime",x:560,y:484
},{
type:"EntityDoor",x:481,y:430
},{
type:"EntityGun",x:16,y:271.5
},{
type:"EntityLife",x:96,y:12,settings:{
num:3
}
},{
type:"EntityGemBoard",x:476,y:8
},{
type:"EntityLife",x:32,y:12,settings:{
num:1
}
},{
type:"EntityLife",x:64,y:12,settings:{
num:2
}
}],layer:[{
name:"background",width:32,height:18,linkWithCollision:!1,visible:1,tilesetName:"media/graphics/sprites/background/bg_blue.png",repeat:!1,preRender:!1,distance:"1",tilesize:30,foreground:!1,data:[[99,100,101,
102,103,104,105,106,107,108,109,110,111,112,43,43,44,45,46,47,48,49,49,49,49,49,49,49,49,173,174,175],[131,132,133,134,135,136,137,138,139,140,141,142,143,144,63,43,43,44,45,46,47,48,49,69,69,69,69,69,69,143,144,145],[163,164,165,166,167,168,169,170,171,172,173,174,175,176,83,63,63,43,44,45,46,47,48,49,89,89,89,89,89,143,144,145],[99,100,101,102,103,104,105,106,99,100,101,102,103,104,103,83,83,43,43,44,45,46,47,48,49,109,109,109,109,143,144,145],[46,47,48,49,49,48,49,49,49,49,49,49,49,49,49,49,103,
63,43,43,44,45,46,47,48,49,129,129,129,143,144,145],[48,49,49,69,69,68,69,69,69,69,69,69,69,69,69,69,48,49,49,48,49,48,49,46,47,48,49,149,149,143,144,145],[48,49,69,89,89,88,89,89,89,89,89,89,89,89,89,89,68,69,69,68,69,68,69,48,49,49,48,49,49,147,148,149],[47,48,49,109,109,108,109,109,109,109,109,109,109,109,109,109,88,89,89,88,89,88,89,68,69,69,68,69,48,49,47,48],[45,46,47,48,49,128,129,129,129,129,129,129,129,129,129,129,108,109,109,108,109,108,109,88,89,89,88,89,68,69,67,68],[44,45,46,47,48,49,
149,149,149,149,149,149,149,149,149,149,128,129,129,128,129,128,129,108,109,109,108,109,88,89,87,88],[43,43,43,43,43,43,43,43,43,43,43,43,43,43,43,43,44,43,43,43,44,43,43,43,43,43,43,43,43,43,44,45],[63,63,63,63,63,63,63,63,63,63,63,63,63,63,63,63,64,63,63,63,64,63,63,63,63,63,63,63,43,44,45,46],[83,83,83,83,83,83,83,83,83,83,83,83,83,83,83,83,84,83,83,83,84,83,83,43,44,45,46,47,48,49,49,49],[49,49,49,49,49,49,49,49,49,49,49,48,49,49,48,49,49,49,49,49,49,49,49,49,49,49,49,49,68,69,69,69],[69,69,69,
69,69,69,69,69,69,69,69,68,69,69,68,69,69,69,69,69,69,69,69,69,69,69,69,69,88,89,89,89],[89,89,89,89,89,89,89,89,89,89,89,88,89,89,88,89,89,89,89,89,89,89,89,89,89,89,89,89,108,109,109,109],[109,109,109,109,109,109,109,109,109,109,109,108,109,109,108,109,109,109,109,109,109,109,109,109,109,109,109,109,128,129,129,129],[129,129,129,129,129,129,129,129,129,129,129,128,129,129,128,129,129,129,129,129,129,129,129,129,129,129,129,129,148,149,149,149]]
},{
name:"background_object",width:32,height:18,linkWithCollision:!1,
visible:1,tilesetName:"media/graphics/sprites/background/ice.png",repeat:!1,preRender:!1,distance:"1",tilesize:30,foreground:!1,data:[[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,
0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,
0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0]]
},{
name:"collision",width:32,height:18,linkWithCollision:!1,visible:1,tilesetName:"",repeat:!1,preRender:!1,distance:1,tilesize:30,foreground:!1,data:[[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,
0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,
0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,
0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1]]
},{
name:"platform_layer",width:32,height:18,linkWithCollision:!1,visible:1,tilesetName:"media/graphics/sprites/background/platform.png",repeat:!1,preRender:!1,distance:"1",tilesize:30,foreground:!1,data:[[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,122,
0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[32,32,32,32,32,48,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[32,32,32,32,32,48,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,
0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,120,0,0,0,0,0,0,0,0,0,0,0,0,0],[32,32,32,
32,32,32,32,32,32,32,32,32,32,32,32,32,32,32,32,32,32,32,32,32,32,32,32,32,32,32,32,32]]
}]
};
LevelLevel9Resources=[new ig.Image("media/graphics/sprites/background/bg_blue.png"),new ig.Image("media/graphics/sprites/background/ice.png"),new ig.Image("media/graphics/sprites/background/platform.png")]
});
ig.baked=!0;

ig.module("game.levels.level10").requires("impact.image","game.entities.coin","game.entities.edge","game.entities.spawn-point","game.entities.wall","game.entities.slime","game.entities.door","game.entities.weak-platform","game.entities.spikes","game.entities.gun","game.entities.life","game.entities.gem-board").defines(function(){
LevelLevel10={
entities:[{
type:"EntityCoin",x:200,y:342
},{
type:"EntityEdge",x:8,y:88,settings:{
size:{
x:12,y:24
}
}
},{
type:"EntitySpawnPoint",x:48,y:76
},{
type:"EntityWall",x:-20,
y:0,settings:{
size:{
x:24,y:540
}
}
},{
type:"EntitySlime",x:320,y:92
},{
type:"EntityEdge",x:600,y:88
},{
type:"EntityEdge",x:-8,y:484,settings:{
size:{
x:24,y:24
}
}
},{
type:"EntityEdge",x:832,y:272,settings:{
size:{
x:8,y:24
}
}
},{
type:"EntityEdge",x:508,y:364
},{
type:"EntityCoin",x:112,y:342
},{
type:"EntityDoor",x:893,y:430
},{
type:"EntityCoin",x:156,y:342
},{
type:"EntityCoin",x:420,y:74
},{
type:"EntitySlime",x:444,y:92
},{
type:"EntityWall",x:956,y:0,settings:{
size:{
x:24,y:540
}
}
},{
type:"EntityCoin",x:140,y:178
},{
type:"EntityCoin",
x:188,y:178
},{
type:"EntityCoin",x:236,y:178
},{
type:"EntityCoin",x:356,y:74
},{
type:"EntitySlime",x:732,y:272
},{
type:"EntityCoin",x:68,y:434
},{
type:"EntityCoin",x:68,y:342
},{
type:"EntityEdge",x:8,y:356,settings:{
size:{
x:12,y:24
}
}
},{
type:"EntityEdge",x:944,y:484
},{
type:"EntityWeakPlatform",x:120,y:377
},{
type:"EntityWeakPlatform",x:60,y:377
},{
type:"EntityWeakPlatform",x:180,y:377
},{
type:"EntityWeakPlatform",x:150,y:377
},{
type:"EntityWeakPlatform",x:90,y:377
},{
type:"EntityWeakPlatform",x:30,y:377
},{
type:"EntityWeakPlatform",
x:0,y:377
},{
type:"EntityCoin",x:68,y:474
},{
type:"EntityCoin",x:108,y:474
},{
type:"EntityCoin",x:148,y:474
},{
type:"EntityEdge",x:484,y:276
},{
type:"EntitySpikes",x:840,y:276
},{
type:"EntitySpikes",x:900,y:276
},{
type:"EntityCoin",x:244,y:342
},{
type:"EntityGun",x:112,y:95.5
},{
type:"EntityLife",x:32,y:12,settings:{
num:1
}
},{
type:"EntityLife",x:64,y:12,settings:{
num:2
}
},{
type:"EntityLife",x:96,y:12,settings:{
num:3
}
},{
type:"EntityGemBoard",x:476,y:8
}],layer:[{
name:"background",width:32,height:18,linkWithCollision:!1,
visible:1,tilesetName:"media/graphics/sprites/background/bg_blue.png",repeat:!1,preRender:!1,distance:"1",tilesize:30,foreground:!1,data:[[99,100,101,102,103,104,105,106,107,108,109,110,111,112,43,43,44,45,46,47,48,49,49,49,49,49,49,49,49,173,174,175],[131,132,133,134,135,136,137,138,139,140,141,142,143,144,63,43,43,44,45,46,47,48,49,69,69,69,69,69,69,143,144,145],[163,164,165,166,167,168,169,170,171,172,173,174,175,176,83,63,63,43,44,45,46,47,48,49,89,89,89,89,89,143,144,145],[99,100,101,102,103,
104,105,106,99,100,101,102,103,104,103,83,83,43,43,44,45,46,47,48,49,109,109,109,109,143,144,145],[46,47,48,49,49,48,49,49,49,49,49,49,49,49,49,49,103,63,43,43,44,45,46,47,48,49,129,129,129,143,144,145],[48,49,49,69,69,68,69,69,69,69,69,69,69,69,69,69,48,49,49,48,49,48,49,46,47,48,49,149,149,143,144,145],[48,49,69,89,89,88,89,89,89,89,89,89,89,89,89,89,68,69,69,68,69,68,69,48,49,49,48,49,49,147,148,149],[47,48,49,109,109,108,109,109,109,109,109,109,109,109,109,109,88,89,89,88,89,88,89,68,69,69,68,
69,48,49,47,48],[45,46,47,48,49,128,129,129,129,129,129,129,129,129,129,129,108,109,109,108,109,108,109,88,89,89,88,89,68,69,67,68],[44,45,46,47,48,49,149,149,149,149,149,149,149,149,149,149,128,129,129,128,129,128,129,108,109,109,108,109,88,89,87,88],[43,43,43,43,43,43,43,43,43,43,43,43,43,43,43,43,44,43,43,43,44,43,43,43,43,43,43,43,43,43,44,45],[63,63,63,63,63,63,63,63,63,63,63,63,63,63,63,63,64,63,63,63,64,63,63,63,63,63,63,63,43,44,45,46],[83,83,83,83,83,83,83,83,83,83,83,83,83,83,83,83,84,83,
83,83,84,83,83,43,44,45,46,47,48,49,49,49],[49,49,49,49,49,49,49,49,49,49,49,48,49,49,48,49,49,49,49,49,49,49,49,49,49,49,49,49,68,69,69,69],[69,69,69,69,69,69,69,69,69,69,69,68,69,69,68,69,69,69,69,69,69,69,69,69,69,69,69,69,88,89,89,89],[89,89,89,89,89,89,89,89,89,89,89,88,89,89,88,89,89,89,89,89,89,89,89,89,89,89,89,89,108,109,109,109],[109,109,109,109,109,109,109,109,109,109,109,108,109,109,108,109,109,109,109,109,109,109,109,109,109,109,109,109,128,129,129,129],[129,129,129,129,129,129,129,129,
129,129,129,128,129,129,128,129,129,129,129,129,129,129,129,129,129,129,129,129,148,149,149,149]]
},{
name:"background_object",width:32,height:18,linkWithCollision:!1,visible:1,tilesetName:"media/graphics/sprites/background/ice.png",repeat:!1,preRender:!1,distance:"1",tilesize:30,foreground:!1,data:[[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,
0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,
0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,111,112,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0]]
},{
name:"ice_small",
width:32,height:18,linkWithCollision:!1,visible:1,tilesetName:"media/graphics/sprites/background/ice-small.png",repeat:!1,preRender:!1,distance:"1",tilesize:30,foreground:!1,data:[[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,
0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,34,32,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,66,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,
0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,26,0,0,0,0,0,0,0,0,0,0,70,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0]]
},{
name:"collision",width:32,height:18,linkWithCollision:!1,visible:1,tilesetName:"",repeat:!1,preRender:!1,distance:1,tilesize:30,
foreground:!1,data:[[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,1,1,1,1,1,
1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,
0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1]]
},{
name:"platform_layer",width:32,height:18,linkWithCollision:!1,visible:1,tilesetName:"media/graphics/sprites/background/platform.png",repeat:!1,preRender:!1,distance:"1",tilesize:30,foreground:!1,data:[[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,
0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[32,32,32,32,32,32,32,32,32,32,32,32,32,32,32,32,32,32,32,48,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,103,117,117,117,117,117,117,117,117,117,117,117,117,117,117,117,117,117,117,105,0,0,0,0,0,0,0,0],[0,0,0,
0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,102,117,117,117,117,117,117,117,117,117,117,117,117,117,117],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,32,32,32,32,32,32,32,32,32,48,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,
0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,98,0,0,0,0,0,0,0,0,120,0,0,0,0],[32,32,32,32,32,32,32,32,32,32,32,32,32,32,32,32,32,32,32,32,32,32,32,32,32,32,32,32,32,32,32,32]]
}]
};
LevelLevel10Resources=[new ig.Image("media/graphics/sprites/background/bg_blue.png"),new ig.Image("media/graphics/sprites/background/ice.png"),new ig.Image("media/graphics/sprites/background/ice-small.png"),new ig.Image("media/graphics/sprites/background/platform.png")]
});

ig.baked=!0;

ig.module("game.levels.level11").requires("impact.image","game.entities.coin","game.entities.door","game.entities.wall","game.entities.spawn-point","game.entities.portal","game.entities.edge","game.entities.spider","game.entities.chain-weight","game.entities.bat","game.entities.weak-platform","game.entities.life","game.entities.gem-board").defines(function(){
LevelLevel11={
entities:[{
type:"EntityCoin",x:212,y:462
},{
type:"EntityCoin",x:260,y:462
},{
type:"EntityDoor",x:469,y:430
},{
type:"EntityWall",x:956,
y:0,settings:{
size:{
x:24,y:540
}
}
},{
type:"EntitySpawnPoint",x:568,y:48
},{
type:"EntityWall",x:-20,y:0,settings:{
size:{
x:24,y:540
}
}
},{
type:"EntityCoin",x:164,y:462
},{
type:"EntityPortal",x:645,y:498,settings:{
num:1
}
},{
type:"EntityCoin",x:248,y:254
},{
type:"EntityCoin",x:328,y:254
},{
type:"EntityEdge",x:8,y:268,settings:{
size:{
x:8,y:24
}
}
},{
type:"EntityCoin",x:408,y:254
},{
type:"EntityEdge",x:484,y:268
},{
type:"EntityCoin",x:308,y:462
},{
type:"EntityPortal",x:345,y:378,settings:{
num:1
}
},{
type:"EntitySpider",
x:68,y:266
},{
type:"EntityCoin",x:368,y:254
},{
type:"EntityCoin",x:288,y:254
},{
type:"EntityChainWeight",x:210,y:220
},{
type:"EntityBat",x:676,y:296
},{
type:"EntityEdge",x:484,y:300,settings:{
size:{
x:12,y:24
}
}
},{
type:"EntityEdge",x:936,y:300,settings:{
size:{
x:12,y:24
}
}
},{
type:"EntityCoin",x:44,y:142
},{
type:"EntityCoin",x:92,y:142
},{
type:"EntityWeakPlatform",x:0,y:287
},{
type:"EntityWeakPlatform",x:30,y:287
},{
type:"EntityLife",x:32,y:12,settings:{
num:1
}
},{
type:"EntityLife",x:64,y:12,settings:{
num:2
}
},{
type:"EntityLife",
x:96,y:12,settings:{
num:3
}
},{
type:"EntityGemBoard",x:476,y:8
}],layer:[{
name:"background",width:32,height:18,linkWithCollision:!1,visible:1,tilesetName:"media/graphics/sprites/background/bg_blue.png",repeat:!1,preRender:!1,distance:"1",tilesize:30,foreground:!1,data:[[99,100,101,102,103,104,105,106,107,108,109,110,111,112,43,43,44,45,46,47,48,49,49,49,49,49,49,49,49,173,174,175],[131,132,133,134,135,136,137,138,139,140,141,142,143,144,63,43,43,44,45,46,47,48,49,69,69,69,69,69,69,143,144,145],[163,
164,165,166,167,168,169,170,171,172,173,174,175,176,83,63,63,43,44,45,46,47,48,49,89,89,89,89,89,143,144,145],[99,100,101,102,103,104,105,106,99,100,101,102,103,104,103,83,83,43,43,44,45,46,47,48,49,109,109,109,109,143,144,145],[46,47,48,49,49,48,49,49,49,49,49,49,49,49,49,49,103,63,43,43,44,45,46,47,48,49,129,129,129,143,144,145],[48,49,49,69,69,68,69,69,69,69,69,69,69,69,69,69,48,49,49,48,49,48,49,46,47,48,49,149,149,143,144,145],[48,49,69,89,89,88,89,89,89,89,89,89,89,89,89,89,68,69,69,68,69,68,
69,48,49,49,48,49,49,147,148,149],[47,48,49,109,109,108,109,109,109,109,109,109,109,109,109,109,88,89,89,88,89,88,89,68,69,69,68,69,48,49,47,48],[45,46,47,48,49,128,129,129,129,129,129,129,129,129,129,129,108,109,109,108,109,108,109,88,89,89,88,89,68,69,67,68],[44,45,46,47,48,49,149,149,149,149,149,149,149,149,149,149,128,129,129,128,129,128,129,108,109,109,108,109,88,89,87,88],[43,43,43,43,43,43,43,43,43,43,43,43,43,43,43,43,44,43,43,43,44,43,43,43,43,43,43,43,43,43,44,45],[63,63,63,63,63,63,63,
63,63,63,63,63,63,63,63,63,64,63,63,63,64,63,63,63,63,63,63,63,43,44,45,46],[83,83,83,83,83,83,83,83,83,83,83,83,83,83,83,83,84,83,83,83,84,83,83,43,44,45,46,47,48,49,49,49],[49,49,49,49,49,49,49,49,49,49,49,48,49,49,48,49,49,49,49,49,49,49,49,49,49,49,49,49,68,69,69,69],[69,69,69,69,69,69,69,69,69,69,69,68,69,69,68,69,69,69,69,69,69,69,69,69,69,69,69,69,88,89,89,89],[89,89,89,89,89,89,89,89,89,89,89,88,89,89,88,89,89,89,89,89,89,89,89,89,89,89,89,89,108,109,109,109],[109,109,109,109,109,109,109,
109,109,109,109,108,109,109,108,109,109,109,109,109,109,109,109,109,109,109,109,109,128,129,129,129],[129,129,129,129,129,129,129,129,129,129,129,128,129,129,128,129,129,129,129,129,129,129,129,129,129,129,129,129,148,149,149,149]]
},{
name:"background_object",width:32,height:18,linkWithCollision:!1,visible:1,tilesetName:"media/graphics/sprites/background/ice.png",repeat:!1,preRender:!1,distance:"1",tilesize:30,foreground:!1,data:[[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,
0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,
0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,
0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0]]
},{
name:"ice_small",width:32,height:18,linkWithCollision:!1,visible:1,tilesetName:"media/graphics/sprites/background/ice-small.png",repeat:!1,preRender:!1,distance:"1",tilesize:30,foreground:!1,data:[[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,68,0,0,
0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,70,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,34,32,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,
0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,66,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,63,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,61,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,
0,0,0]]
},{
name:"platform_layer",width:32,height:18,linkWithCollision:!1,visible:1,tilesetName:"media/graphics/sprites/background/platform.png",repeat:!1,preRender:!1,distance:"1",tilesize:30,foreground:!1,data:[[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,102,117,117,117,117,117,117,117,117,117,117,117,117,117,117,117,104,0,0,0,
0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[32,32,32,32,32,32,32,32,32,32,32,32,32,48,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,32,32,32,32,32,32,32,32,32,32,32,32,32,48,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,
0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,102,117,117,117,117,117,117,117,117,117,117,117,117,117,117,117,117,117,117,117,117,117,117,104,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[32,32,32,32,32,32,32,32,32,32,32,32,32,32,32,32,32,32,32,32,32,
32,32,32,32,32,32,32,32,32,32,32]]
},{
name:"collision",width:32,height:18,linkWithCollision:!1,visible:1,tilesetName:"",repeat:!1,preRender:!1,distance:1,tilesize:30,foreground:!0,data:[[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,0,1,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,
0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[1,1,1,1,1,1,1,1,1,1,1,1,1,1,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,
0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1]]
}]
};
LevelLevel11Resources=[new ig.Image("media/graphics/sprites/background/bg_blue.png"),new ig.Image("media/graphics/sprites/background/ice.png"),
new ig.Image("media/graphics/sprites/background/ice-small.png"),new ig.Image("media/graphics/sprites/background/platform.png")]
});
ig.baked=!0;

ig.module("game.levels.level12").requires("impact.image","game.entities.portal","game.entities.coin","game.entities.spawn-point","game.entities.wall","game.entities.door","game.entities.spider","game.entities.edge","game.entities.slime","game.entities.gun","game.entities.life","game.entities.gem-board").defines(function(){
LevelLevel12={
entities:[{
type:"EntityPortal",x:701,y:168,settings:{
num:2,fromAboveTo:"right"
}
},{
type:"EntityCoin",x:532,y:134
},{
type:"EntitySpawnPoint",x:480,y:52
},{
type:"EntityPortal",
x:289,y:168,settings:{
num:1,fromAboveTo:"left"
}
},{
type:"EntityWall",x:-20,y:0,settings:{
size:{
x:24,y:540
}
}
},{
type:"EntityDoor",x:889,y:430
},{
type:"EntityPortal",x:73,y:258,settings:{
num:2
}
},{
type:"EntityCoin",x:480,y:134
},{
type:"EntitySpider",x:164,y:236
},{
type:"EntityPortal",x:889,y:258,settings:{
num:1
}
},{
type:"EntityPortal",x:385,y:258,settings:{
num:3
}
},{
type:"EntityEdge",x:304,y:240,settings:{
size:{
x:8,y:24
}
}
},{
type:"EntityCoin",x:432,y:318
},{
type:"EntityCoin",x:428,y:134
},{
type:"EntityCoin",x:536,
y:318
},{
type:"EntityEdge",x:124,y:240,settings:{
size:{
x:8,y:24
}
}
},{
type:"EntityWall",x:956,y:0,settings:{
size:{
x:24,y:540
}
}
},{
type:"EntityPortal",x:289,y:348,settings:{
num:3
}
},{
type:"EntityPortal",x:37,y:498,settings:{
num:4
}
},{
type:"EntityCoin",x:484,y:318
},{
type:"EntityPortal",x:705,y:348,settings:{
num:4
}
},{
type:"EntityCoin",x:616,y:462
},{
type:"EntityCoin",x:552,y:462
},{
type:"EntityCoin",x:680,y:462
},{
type:"EntityCoin",x:488,y:462
},{
type:"EntitySlime",x:696,y:482
},{
type:"EntitySlime",x:372,y:482
},
{
type:"EntityEdge",x:944,y:480
},{
type:"EntityEdge",x:220,y:484,settings:{
size:{
x:24,y:24
}
}
},{
type:"EntityGun",x:320,y:243.5
},{
type:"EntityLife",x:32,y:12,settings:{
num:1
}
},{
type:"EntityLife",x:64,y:12,settings:{
num:2
}
},{
type:"EntityLife",x:96,y:12,settings:{
num:3
}
},{
type:"EntityGemBoard",x:476,y:8
}],layer:[{
name:"background",width:32,height:18,linkWithCollision:!1,visible:1,tilesetName:"media/graphics/sprites/background/bg_blue.png",repeat:!1,preRender:!1,distance:"1",tilesize:30,foreground:!1,data:[[99,
100,101,102,103,104,105,106,107,108,109,110,111,112,43,43,44,45,46,47,48,49,49,49,49,49,49,49,49,173,174,175],[131,132,133,134,135,136,137,138,139,140,141,142,143,144,63,43,43,44,45,46,47,48,49,69,69,69,69,69,69,143,144,145],[163,164,165,166,167,168,169,170,171,172,173,174,175,176,83,63,63,43,44,45,46,47,48,49,89,89,89,89,89,143,144,145],[99,100,101,102,103,104,105,106,99,100,101,102,103,104,103,83,83,43,43,44,45,46,47,48,49,109,109,109,109,143,144,145],[46,47,48,49,49,48,49,49,49,49,49,49,49,49,
49,49,103,63,43,43,44,45,46,47,48,49,129,129,129,143,144,145],[48,49,49,69,69,68,69,69,69,69,69,69,69,69,69,69,48,49,49,48,49,48,49,46,47,48,49,149,149,143,144,145],[48,49,69,89,89,88,89,89,89,89,89,89,89,89,89,89,68,69,69,68,69,68,69,48,49,49,48,49,49,147,148,149],[47,48,49,109,109,108,109,109,109,109,109,109,109,109,109,109,88,89,89,88,89,88,89,68,69,69,68,69,48,49,47,48],[45,46,47,48,49,128,129,129,129,129,129,129,129,129,129,129,108,109,109,108,109,108,109,88,89,89,88,89,68,69,67,68],[44,45,46,
47,48,49,149,149,149,149,149,149,149,149,149,149,128,129,129,128,129,128,129,108,109,109,108,109,88,89,87,88],[43,43,43,43,43,43,43,43,43,43,43,43,43,43,43,43,44,43,43,43,44,43,43,43,43,43,43,43,43,43,44,45],[63,63,63,63,63,63,63,63,63,63,63,63,63,63,63,63,64,63,63,63,64,63,63,63,63,63,63,63,43,44,45,46],[83,83,83,83,83,83,83,83,83,83,83,83,83,83,83,83,84,83,83,83,84,83,83,43,44,45,46,47,48,49,49,49],[49,49,49,49,49,49,49,49,49,49,49,48,49,49,48,49,49,49,49,49,49,49,49,49,49,49,49,49,68,69,69,69],
[69,69,69,69,69,69,69,69,69,69,69,68,69,69,68,69,69,69,69,69,69,69,69,69,69,69,69,69,88,89,89,89],[89,89,89,89,89,89,89,89,89,89,89,88,89,89,88,89,89,89,89,89,89,89,89,89,89,89,89,89,108,109,109,109],[109,109,109,109,109,109,109,109,109,109,109,108,109,109,108,109,109,109,109,109,109,109,109,109,109,109,109,109,128,129,129,129],[129,129,129,129,129,129,129,129,129,129,129,128,129,129,128,129,129,129,129,129,129,129,129,129,129,129,129,129,148,149,149,149]]
},{
name:"background_object",width:32,height:18,
linkWithCollision:!1,visible:1,tilesetName:"media/graphics/sprites/background/ice.png",repeat:!1,preRender:!1,distance:"1",tilesize:30,foreground:!1,data:[[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,
0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,
0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0]]
},{
name:"ice_small",width:32,height:18,linkWithCollision:!1,visible:1,tilesetName:"media/graphics/sprites/background/ice-small.png",repeat:!1,preRender:!1,distance:"1",
tilesize:30,foreground:!1,data:[[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,28,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,
0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,66,0,0,0,0,0,0,35],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,33,32,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,
0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,26,0,0,0,0,70,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0]]
},{
name:"collision",width:32,height:18,linkWithCollision:!1,visible:1,tilesetName:"",repeat:!1,preRender:!1,distance:1,tilesize:30,foreground:!1,data:[[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,
0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,1,1,1,1,1,1,1,1,1,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[1,1,1,1,1,1,1,1,1,1,1,1,1,1,0,0,0,
0,0,1,1,1,1,1,1,1,1,1,1,1,1,1],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[1,1,1,1,
1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1]]
},{
name:"platform_layer",width:32,height:18,linkWithCollision:!1,visible:1,tilesetName:"media/graphics/sprites/background/platform.png",repeat:!1,preRender:!1,distance:"1",tilesize:30,foreground:!1,data:[[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,121,0,0,0,0,0,122,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,103,117,117,117,
117,117,117,117,105,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,102,117,117,117,117,117,117,117,117,117,117,117,117,117,117,117,104,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[102,117,117,117,117,117,117,117,117,117,117,117,117,104,0,0,0,0,0,102,117,117,117,117,117,117,
117,117,117,117,117,104],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,102,117,117,117,117,117,117,117,117,117,117,117,117,117,117,117,104,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,
0,0,0,0,120,0,0,0,0],[32,32,32,32,32,32,32,32,32,32,32,32,32,32,32,32,32,32,32,32,32,32,32,32,32,32,32,32,32,32,32,32]]
}]
};
LevelLevel12Resources=[new ig.Image("media/graphics/sprites/background/bg_blue.png"),new ig.Image("media/graphics/sprites/background/ice.png"),new ig.Image("media/graphics/sprites/background/ice-small.png"),new ig.Image("media/graphics/sprites/background/platform.png")]
});
ig.baked=!0;

ig.module("game.levels.level13").requires("impact.image","game.entities.spider","game.entities.weak-platform","game.entities.wall","game.entities.door","game.entities.edge","game.entities.spawn-point","game.entities.spikes","game.entities.coin","game.entities.bat","game.entities.chain-weight","game.entities.portal","game.entities.gun","game.entities.life","game.entities.gem-board").defines(function(){
LevelLevel13={
entities:[{
type:"EntitySpider",x:84,y:356
},{
type:"EntityWeakPlatform",x:90,y:197
},{
type:"EntityWall",
x:956,y:0,settings:{
size:{
x:24,y:540
}
}
},{
type:"EntityDoor",x:65,y:430
},{
type:"EntityEdge",x:184,y:364
},{
type:"EntitySpawnPoint",x:652,y:52
},{
type:"EntityEdge",x:8,y:128,settings:{
size:{
x:8,y:24
}
}
},{
type:"EntitySpikes",x:4,y:366
},{
type:"EntityCoin",x:64,y:358
},{
type:"EntityBat",x:132,y:132
},{
type:"EntityEdge",x:408,y:128,settings:{
size:{
x:8,y:24
}
}
},{
type:"EntityWeakPlatform",x:0,y:197
},{
type:"EntityWeakPlatform",x:120,y:197
},{
type:"EntityWeakPlatform",x:30,y:197
},{
type:"EntityWeakPlatform",x:60,y:197
},
{
type:"EntityWall",x:416,y:0,settings:{
size:{
x:128,y:512
}
}
},{
type:"EntityWeakPlatform",x:150,y:197
},{
type:"EntityCoin",x:344,y:174
},{
type:"EntityWall",x:-20,y:0,settings:{
size:{
x:24,y:540
}
}
},{
type:"EntityEdge",x:60,y:364,settings:{
size:{
x:8,y:24
}
}
},{
type:"EntityCoin",x:344,y:130
},{
type:"EntityCoin",x:344,y:86
},{
type:"EntityCoin",x:800,y:382
},{
type:"EntityCoin",x:888,y:382
},{
type:"EntityCoin",x:756,y:382
},{
type:"EntityCoin",x:844,y:382
},{
type:"EntityChainWeight",x:660,y:250
},{
type:"EntityCoin",x:832,
y:54
},{
type:"EntityCoin",x:636,y:174
},{
type:"EntityCoin",x:788,y:54
},{
type:"EntityPortal",x:889,y:498,settings:{
num:1
}
},{
type:"EntityPortal",x:61,y:78,settings:{
num:1
}
},{
type:"EntityCoin",x:588,y:174
},{
type:"EntityGun",x:616,y:299.5
},{
type:"EntityLife",x:32,y:12,settings:{
num:1
}
},{
type:"EntityLife",x:64,y:12,settings:{
num:2
}
},{
type:"EntityLife",x:96,y:12,settings:{
num:3
}
},{
type:"EntityGemBoard",x:476,y:8
}],layer:[{
name:"background",width:32,height:18,linkWithCollision:!1,visible:1,tilesetName:"media/graphics/sprites/background/bg_blue.png",
repeat:!1,preRender:!1,distance:"1",tilesize:30,foreground:!1,data:[[99,100,101,102,103,104,105,106,107,108,109,110,111,112,43,43,44,45,46,47,48,49,49,49,49,49,49,49,49,173,174,175],[131,132,133,134,135,136,137,138,139,140,141,142,143,144,63,43,43,44,45,46,47,48,49,69,69,69,69,69,69,143,144,145],[163,164,165,166,167,168,169,170,171,172,173,174,175,176,83,63,63,43,44,45,46,47,48,49,89,89,89,89,89,143,144,145],[99,100,101,102,103,104,105,106,99,100,101,102,103,104,103,83,83,43,43,44,45,46,47,48,49,
109,109,109,109,143,144,145],[46,47,48,49,49,48,49,49,49,49,49,49,49,49,49,49,103,63,43,43,44,45,46,47,48,49,129,129,129,143,144,145],[48,49,49,69,69,68,69,69,69,69,69,69,69,69,69,69,48,49,49,48,49,48,49,46,47,48,49,149,149,143,144,145],[48,49,69,89,89,88,89,89,89,89,89,89,89,89,89,89,68,69,69,68,69,68,69,48,49,49,48,49,49,147,148,149],[47,48,49,109,109,108,109,109,109,109,109,109,109,109,109,109,88,89,89,88,89,88,89,68,69,69,68,69,48,49,47,48],[45,46,47,48,49,128,129,129,129,129,129,129,129,129,
129,129,108,109,109,108,109,108,109,88,89,89,88,89,68,69,67,68],[44,45,46,47,48,49,149,149,149,149,149,149,149,149,149,149,128,129,129,128,129,128,129,108,109,109,108,109,88,89,87,88],[43,43,43,43,43,43,43,43,43,43,43,43,43,43,43,43,44,43,43,43,44,43,43,43,43,43,43,43,43,43,44,45],[63,63,63,63,63,63,63,63,63,63,63,63,63,63,63,63,64,63,63,63,64,63,63,63,63,63,63,63,43,44,45,46],[83,83,83,83,83,83,83,83,83,83,83,83,83,83,83,83,84,83,83,83,84,83,83,43,44,45,46,47,48,49,49,49],[49,49,49,49,49,49,49,49,
49,49,49,48,49,49,48,49,49,49,49,49,49,49,49,49,49,49,49,49,68,69,69,69],[69,69,69,69,69,69,69,69,69,69,69,68,69,69,68,69,69,69,69,69,69,69,69,69,69,69,69,69,88,89,89,89],[89,89,89,89,89,89,89,89,89,89,89,88,89,89,88,89,89,89,89,89,89,89,89,89,89,89,89,89,108,109,109,109],[109,109,109,109,109,109,109,109,109,109,109,108,109,109,108,109,109,109,109,109,109,109,109,109,109,109,109,109,128,129,129,129],[129,129,129,129,129,129,129,129,129,129,129,128,129,129,128,129,129,129,129,129,129,129,129,129,129,
129,129,129,148,149,149,149]]
},{
name:"background_object",width:32,height:18,linkWithCollision:!1,visible:1,tilesetName:"media/graphics/sprites/background/ice.png",repeat:!1,preRender:!1,distance:"1",tilesize:30,foreground:!1,data:[[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,
0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,
0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0]]
},{
name:"ice_small",width:32,height:18,linkWithCollision:!1,visible:1,tilesetName:"media/graphics/sprites/background/ice-small.png",
repeat:!1,preRender:!1,distance:"1",tilesize:30,foreground:!1,data:[[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,70,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,
0,0,0,0,0,66,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,
0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,34,32,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0]]
},{
name:"platform_layer",width:32,height:18,linkWithCollision:!1,visible:1,tilesetName:"media/graphics/sprites/background/platform.png",repeat:!1,preRender:!1,distance:"1",tilesize:30,foreground:!1,data:[[0,0,0,0,0,0,0,0,0,0,0,0,0,0,45,45,45,45,
0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,45,45,45,45,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,45,45,45,45,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[32,32,32,32,32,32,32,32,32,32,33,0,0,0,45,45,45,45,0,0,102,117,117,117,117,117,117,117,104,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,45,45,45,45,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,45,45,45,45,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,45,45,45,45,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,32,32,32,32,
32,32,32,32,45,45,45,45,32,32,32,32,32,32,33,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,45,45,45,45,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,45,45,45,45,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,102,117,117,117,117,117,104,0,0,45,45,45,45,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,45,45,45,45,0,0,102,117,117,117,117,117,117,104,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,45,45,45,45,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[117,117,117,117,117,104,0,0,0,0,0,0,0,0,45,45,45,45,0,0,0,0,
0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,45,45,45,45,0,0,0,0,0,0,102,117,117,117,117,117,117,117],[0,0,0,0,0,0,0,0,0,56,0,0,0,0,45,45,45,45,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,120,0,0,0,0,83,63,0,0,0,45,45,45,45,0,0,122,0,0,0,0,0,0,0,0,0,0,0],[32,32,32,32,32,32,32,32,32,32,32,32,32,32,32,32,32,32,32,32,32,32,32,32,32,32,32,32,32,32,32,32]]
},{
name:"collision",width:32,height:18,linkWithCollision:!1,visible:1,tilesetName:"",repeat:!1,preRender:!1,distance:1,tilesize:30,foreground:!0,data:[[0,
0,0,0,0,0,0,0,0,0,0,0,0,0,1,1,1,1,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,1,1,1,1,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,1,1,1,1,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[1,1,1,1,1,1,1,1,1,1,1,0,0,0,1,1,1,1,0,0,1,1,1,1,1,1,1,1,1,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,1,1,1,1,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,1,1,1,1,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,1,1,1,1,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,
1,1,1,1,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,1,1,1,1,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,1,1,1,1,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,1,1,1,1,1,1,1,0,0,1,1,1,1,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,1,1,1,1,0,0,1,1,1,1,1,1,1,1,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,1,1,1,1,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[1,1,1,1,1,1,0,0,0,0,0,0,0,0,1,1,1,1,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,1,1,1,1,0,0,0,0,0,0,1,1,1,1,1,1,1,1],[0,0,0,0,0,0,0,0,
0,0,0,0,0,0,1,1,1,1,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,1,1,1,1,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1]]
}]
};
LevelLevel13Resources=[new ig.Image("media/graphics/sprites/background/bg_blue.png"),new ig.Image("media/graphics/sprites/background/ice.png"),new ig.Image("media/graphics/sprites/background/ice-small.png"),new ig.Image("media/graphics/sprites/background/platform.png")]
});
ig.baked=!0;

ig.module("game.levels.level14").requires("impact.image","game.entities.weak-platform","game.entities.door","game.entities.spawn-point","game.entities.wall","game.entities.coin","game.entities.edge","game.entities.slime","game.entities.gun","game.entities.life","game.entities.gem-board").defines(function(){
LevelLevel14={
entities:[{
type:"EntityWeakPlatform",x:840,y:285
},{
type:"EntityDoor",x:421,y:430
},{
type:"EntitySpawnPoint",x:172,y:52
},{
type:"EntityWall",x:-20,y:0,settings:{
size:{
x:24,y:540
}
}
},{
type:"EntityCoin",
x:268,y:142
},{
type:"EntityWeakPlatform",x:870,y:285
},{
type:"EntityWeakPlatform",x:930,y:285
},{
type:"EntityEdge",x:568,y:152
},{
type:"EntityCoin",x:544,y:350
},{
type:"EntityWeakPlatform",x:900,y:285
},{
type:"EntityWall",x:956,y:0,settings:{
size:{
x:24,y:540
}
}
},{
type:"EntityCoin",x:484,y:350
},{
type:"EntitySlime",x:292,y:152
},{
type:"EntityCoin",x:336,y:142
},{
type:"EntityEdge",x:12,y:152,settings:{
size:{
x:12,y:24
}
}
},{
type:"EntityCoin",x:604,y:350
},{
type:"EntityCoin",x:920,y:254
},{
type:"EntityCoin",x:872,
y:254
},{
type:"EntityCoin",x:824,y:254
},{
type:"EntityCoin",x:776,y:254
},{
type:"EntitySlime",x:728,y:482
},{
type:"EntitySlime",x:620,y:482
},{
type:"EntityEdge",x:-4,y:480
},{
type:"EntityEdge",x:944,y:480
},{
type:"EntityGun",x:136,y:147.5
},{
type:"EntityLife",x:32,y:12,settings:{
num:1
}
},{
type:"EntityLife",x:64,y:12,settings:{
num:2
}
},{
type:"EntityLife",x:96,y:12,settings:{
num:3
}
},{
type:"EntityGemBoard",x:476,y:8
}],layer:[{
name:"background",width:32,height:18,linkWithCollision:!1,visible:1,tilesetName:"media/graphics/sprites/background/bg_blue.png",
repeat:!1,preRender:!1,distance:"1",tilesize:30,foreground:!1,data:[[99,100,101,102,103,104,105,106,107,108,109,110,111,112,43,43,44,45,46,47,48,49,49,49,49,49,49,49,49,173,174,175],[131,132,133,134,135,136,137,138,139,140,141,142,143,144,63,43,43,44,45,46,47,48,49,69,69,69,69,69,69,143,144,145],[163,164,165,166,167,168,169,170,171,172,173,174,175,176,83,63,63,43,44,45,46,47,48,49,89,89,89,89,89,143,144,145],[99,100,101,102,103,104,105,106,99,100,101,102,103,104,103,83,83,43,43,44,45,46,47,48,49,
109,109,109,109,143,144,145],[46,47,48,49,49,48,49,49,49,49,49,49,49,49,49,49,103,63,43,43,44,45,46,47,48,49,129,129,129,143,144,145],[48,49,49,69,69,68,69,69,69,69,69,69,69,69,69,69,48,49,49,48,49,48,49,46,47,48,49,149,149,143,144,145],[48,49,69,89,89,88,89,89,89,89,89,89,89,89,89,89,68,69,69,68,69,68,69,48,49,49,48,49,49,147,148,149],[47,48,49,109,109,108,109,109,109,109,109,109,109,109,109,109,88,89,89,88,89,88,89,68,69,69,68,69,48,49,47,48],[45,46,47,48,49,128,129,129,129,129,129,129,129,129,
129,129,108,109,109,108,109,108,109,88,89,89,88,89,68,69,67,68],[44,45,46,47,48,49,149,149,149,149,149,149,149,149,149,149,128,129,129,128,129,128,129,108,109,109,108,109,88,89,87,88],[43,43,43,43,43,43,43,43,43,43,43,43,43,43,43,43,44,43,43,43,44,43,43,43,43,43,43,43,43,43,44,45],[63,63,63,63,63,63,63,63,63,63,63,63,63,63,63,63,64,63,63,63,64,63,63,63,63,63,63,63,43,44,45,46],[83,83,83,83,83,83,83,83,83,83,83,83,83,83,83,83,84,83,83,83,84,83,83,43,44,45,46,47,48,49,49,49],[49,49,49,49,49,49,49,49,
49,49,49,48,49,49,48,49,49,49,49,49,49,49,49,49,49,49,49,49,68,69,69,69],[69,69,69,69,69,69,69,69,69,69,69,68,69,69,68,69,69,69,69,69,69,69,69,69,69,69,69,69,88,89,89,89],[89,89,89,89,89,89,89,89,89,89,89,88,89,89,88,89,89,89,89,89,89,89,89,89,89,89,89,89,108,109,109,109],[109,109,109,109,109,109,109,109,109,109,109,108,109,109,108,109,109,109,109,109,109,109,109,109,109,109,109,109,128,129,129,129],[129,129,129,129,129,129,129,129,129,129,129,128,129,129,128,129,129,129,129,129,129,129,129,129,129,
129,129,129,148,149,149,149]]
},{
name:"background_object",width:32,height:18,linkWithCollision:!1,visible:1,tilesetName:"media/graphics/sprites/background/ice.png",repeat:!1,preRender:!1,distance:"1",tilesize:30,foreground:!1,data:[[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,111,112,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,
0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,111,112,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,
0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[181,182,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[209,210,147,148,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0]]
},{
name:"ice_small",width:32,height:18,linkWithCollision:!1,visible:1,
tilesetName:"media/graphics/sprites/background/ice-small.png",repeat:!1,preRender:!1,distance:"1",tilesize:30,foreground:!1,data:[[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,
0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,28,64,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,28,26,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,
0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,70,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0]]
},{
name:"collision",width:32,height:18,linkWithCollision:!1,visible:1,tilesetName:"",repeat:!1,preRender:!1,distance:1,tilesize:30,foreground:!1,data:[[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,
0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,1,1,1,1,1,1,1,1,1,1,1,1,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,0,1,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,
0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,
0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1]]
},{
name:"platform_layer",width:32,height:18,linkWithCollision:!1,visible:1,tilesetName:"media/graphics/sprites/background/platform.png",repeat:!1,preRender:!1,distance:"1",tilesize:30,foreground:!1,data:[[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,
0,0,0,0,0,0,122,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,102,117,117,117,117,117,117,117,117,117,117,104,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[32,32,32,32,32,32,32,32,32,32,32,32,32,32,32,32,32,32,33,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,
0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,44,32,32,32,32,32,32,32,32,32,32,32,32,32,32,32,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,102,117,117,117,117,117,117,117,117,117,117,117,117,117,117,104,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,56,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,
0],[0,0,0,83,0,0,0,0,0,0,0,0,120,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[32,32,32,32,32,32,32,32,32,32,32,32,32,32,32,32,32,32,32,32,32,32,32,32,32,32,32,32,32,32,32,32]]
}]
};
LevelLevel14Resources=[new ig.Image("media/graphics/sprites/background/bg_blue.png"),new ig.Image("media/graphics/sprites/background/ice.png"),new ig.Image("media/graphics/sprites/background/ice-small.png"),new ig.Image("media/graphics/sprites/background/platform.png")]
});
ig.baked=!0;

ig.module("game.levels.level15").requires("impact.image","game.entities.weak-platform","game.entities.coin","game.entities.wall","game.entities.portal","game.entities.edge","game.entities.door","game.entities.spider","game.entities.spawn-point","game.entities.slime","game.entities.gun","game.entities.life","game.entities.gem-board").defines(function(){
LevelLevel15={
entities:[{
type:"EntityWeakPlatform",x:180,y:77
},{
type:"EntityCoin",x:400,y:254
},{
type:"EntityWall",x:-20,y:0,settings:{
size:{
x:24,y:540
}
}
},
{
type:"EntityPortal",x:105,y:498
},{
type:"EntityWall",x:956,y:0,settings:{
size:{
x:24,y:540
}
}
},{
type:"EntityWeakPlatform",x:210,y:77
},{
type:"EntityWeakPlatform",x:270,y:77
},{
type:"EntityWeakPlatform",x:150,y:77
},{
type:"EntityWeakPlatform",x:120,y:77
},{
type:"EntityWeakPlatform",x:240,y:77
},{
type:"EntityPortal",x:613,y:378
},{
type:"EntityEdge",x:440,y:484,settings:{
size:{
x:8,y:24
}
}
},{
type:"EntityDoor",x:501,y:430
},{
type:"EntityCoin",x:256,y:354
},{
type:"EntityCoin",x:400,y:354
},{
type:"EntityCoin",x:304,
y:354
},{
type:"EntitySpider",x:296,y:476
},{
type:"EntityEdge",x:192,y:484,settings:{
size:{
x:8,y:24
}
}
},{
type:"EntitySpawnPoint",x:856,y:36,settings:{
size:{
x:24,y:24
}
}
},{
type:"EntityCoin",x:352,y:354
},{
type:"EntityCoin",x:176,y:138
},{
type:"EntityCoin",x:636,y:134
},{
type:"EntityCoin",x:680,y:134
},{
type:"EntityCoin",x:132,y:138
},{
type:"EntityCoin",x:592,y:134
},{
type:"EntityCoin",x:220,y:138
},{
type:"EntityCoin",x:456,y:254
},{
type:"EntityWeakPlatform",x:300,y:77
},{
type:"EntityWeakPlatform",x:330,y:77
},{
type:"EntityWeakPlatform",
x:360,y:77
},{
type:"EntityWeakPlatform",x:390,y:77
},{
type:"EntityWeakPlatform",x:420,y:77
},{
type:"EntityWeakPlatform",x:450,y:77
},{
type:"EntityWeakPlatform",x:480,y:77
},{
type:"EntityWeakPlatform",x:510,y:77
},{
type:"EntityWeakPlatform",x:540,y:77
},{
type:"EntityWeakPlatform",x:570,y:77
},{
type:"EntityWeakPlatform",x:600,y:77
},{
type:"EntityWeakPlatform",x:690,y:77
},{
type:"EntityWeakPlatform",x:660,y:77
},{
type:"EntityWeakPlatform",x:630,y:77
},{
type:"EntitySlime",x:264,y:152
},{
type:"EntitySlime",x:452,y:152
},
{
type:"EntitySlime",x:476,y:272
},{
type:"EntityEdge",x:92,y:156
},{
type:"EntityEdge",x:724,y:152
},{
type:"EntityEdge",x:748,y:268
},{
type:"EntityEdge",x:240,y:272
},{
type:"EntityGun",x:44,y:59.5
},{
type:"EntityLife",x:32,y:12,settings:{
num:1
}
},{
type:"EntityLife",x:64,y:12,settings:{
num:2
}
},{
type:"EntityLife",x:96,y:12,settings:{
num:3
}
},{
type:"EntityGemBoard",x:476,y:8
}],layer:[{
name:"background",width:32,height:18,linkWithCollision:!1,visible:1,tilesetName:"media/graphics/sprites/background/bg_blue.png",
repeat:!1,preRender:!1,distance:"1",tilesize:30,foreground:!1,data:[[99,100,101,102,103,104,105,106,107,108,109,110,111,112,43,43,44,45,46,47,48,49,49,49,49,49,49,49,49,173,174,175],[131,132,133,134,135,136,137,138,139,140,141,142,143,144,63,43,43,44,45,46,47,48,49,69,69,69,69,69,69,143,144,145],[163,164,165,166,167,168,169,170,171,172,173,174,175,176,83,63,63,43,44,45,46,47,48,49,89,89,89,89,89,143,144,145],[99,100,101,102,103,104,105,106,99,100,101,102,103,104,103,83,83,43,43,44,45,46,47,48,49,
109,109,109,109,143,144,145],[46,47,48,49,49,48,49,49,49,49,49,49,49,49,49,49,103,63,43,43,44,45,46,47,48,49,129,129,129,143,144,145],[48,49,49,69,69,68,69,69,69,69,69,69,69,69,69,69,48,49,49,48,49,48,49,46,47,48,49,149,149,143,144,145],[48,49,69,89,89,88,89,89,89,89,89,89,89,89,89,89,68,69,69,68,69,68,69,48,49,49,48,49,49,147,148,149],[47,48,49,109,109,108,109,109,109,109,109,109,109,109,109,109,88,89,89,88,89,88,89,68,69,69,68,69,48,49,47,48],[45,46,47,48,49,128,129,129,129,129,129,129,129,129,
129,129,108,109,109,108,109,108,109,88,89,89,88,89,68,69,67,68],[44,45,46,47,48,49,149,149,149,149,149,149,149,149,149,149,128,129,129,128,129,128,129,108,109,109,108,109,88,89,87,88],[43,43,43,43,43,43,43,43,43,43,43,43,43,43,43,43,44,43,43,43,44,43,43,43,43,43,43,43,43,43,44,45],[63,63,63,63,63,63,63,63,63,63,63,63,63,63,63,63,64,63,63,63,64,63,63,63,63,63,63,63,43,44,45,46],[83,83,83,83,83,83,83,83,83,83,83,83,83,83,83,83,84,83,83,83,84,83,83,43,44,45,46,47,48,49,49,49],[49,49,49,49,49,49,49,49,
49,49,49,48,49,49,48,49,49,49,49,49,49,49,49,49,49,49,49,49,68,69,69,69],[69,69,69,69,69,69,69,69,69,69,69,68,69,69,68,69,69,69,69,69,69,69,69,69,69,69,69,69,88,89,89,89],[89,89,89,89,89,89,89,89,89,89,89,88,89,89,88,89,89,89,89,89,89,89,89,89,89,89,89,89,108,109,109,109],[109,109,109,109,109,109,109,109,109,109,109,108,109,109,108,109,109,109,109,109,109,109,109,109,109,109,109,109,128,129,129,129],[129,129,129,129,129,129,129,129,129,129,129,128,129,129,128,129,129,129,129,129,129,129,129,129,129,
129,129,129,148,149,149,149]]
},{
name:"background_object",width:32,height:18,linkWithCollision:!1,visible:1,tilesetName:"media/graphics/sprites/background/ice.png",repeat:!1,preRender:!1,distance:"1",tilesize:30,foreground:!1,data:[[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,
0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,
0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0]]
},{
name:"ice_small",width:32,height:18,linkWithCollision:!1,visible:1,tilesetName:"media/graphics/sprites/background/ice-small.png",
repeat:!1,preRender:!1,distance:"1",tilesize:30,foreground:!1,data:[[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,30,34,33,35],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,61,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,
0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,70,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,
0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,66,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0]]
},{
name:"collision",width:32,height:18,linkWithCollision:!1,visible:1,tilesetName:"",repeat:!1,preRender:!1,distance:1,tilesize:30,foreground:!1,data:[[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,
0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],
[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,
0,0,0,0,0,0,0,0,0,0,0,0,0],[1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1]]
},{
name:"platform_layer",width:32,height:18,linkWithCollision:!1,visible:1,tilesetName:"media/graphics/sprites/background/platform.png",repeat:!1,preRender:!1,distance:"1",tilesize:30,foreground:!1,data:[[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[32,32,
32,48,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,31,32,32,32,32,32,32,32],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,102,117,117,117,117,117,117,117,117,117,117,117,117,117,117,117,117,117,117,104,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,
0,0],[0,0,0,0,0,0,0,0,0,102,117,117,117,117,117,117,117,117,117,117,117,117,117,117,104,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,31,32,32,32,32,32,32,32,32,32,32,32,32,32,32,32,32,32,32,32,32,32,32,32,32,32,33,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,69,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,120,
0,0,0,0,0,83,0,0,0,0,0,0],[32,32,32,32,32,32,32,32,32,32,32,32,32,32,32,32,32,32,32,32,32,32,32,32,32,32,32,32,32,32,32,32]]
}]
};
LevelLevel15Resources=[new ig.Image("media/graphics/sprites/background/bg_blue.png"),new ig.Image("media/graphics/sprites/background/ice.png"),new ig.Image("media/graphics/sprites/background/ice-small.png"),new ig.Image("media/graphics/sprites/background/platform.png")]
});
ig.baked=!0;

ig.module("game.levels.level16").requires("impact.image","game.entities.coin","game.entities.wall","game.entities.door","game.entities.spawn-point","game.entities.move-platform","game.entities.spikes","game.entities.chain-weight","game.entities.spider","game.entities.edge","game.entities.gun","game.entities.life","game.entities.gem-board").defines(function(){
LevelLevel16={
entities:[{
type:"EntityCoin",x:840,y:394
},{
type:"EntityWall",x:-20,y:0,settings:{
size:{
x:24,y:540
}
}
},{
type:"EntityDoor",x:61,y:430
},
{
type:"EntitySpawnPoint",x:88,y:44
},{
type:"EntityMovePlatform",x:488,y:90,settings:{
leftBorder:288,rightBorder:708
}
},{
type:"EntityCoin",x:848,y:50
},{
type:"EntityCoin",x:900,y:50
},{
type:"EntityCoin",x:304,y:146
},{
type:"EntityCoin",x:468,y:322
},{
type:"EntityCoin",x:344,y:146
},{
type:"EntityWall",x:956,y:0,settings:{
size:{
x:24,y:540
}
}
},{
type:"EntitySpikes",x:460,y:156
},{
type:"EntitySpikes",x:520,y:156
},{
type:"EntitySpikes",x:580,y:156
},{
type:"EntityMovePlatform",x:556,y:270,settings:{
leftBorder:284,rightBorder:556
}
},
{
type:"EntityCoin",x:264,y:146
},{
type:"EntityCoin",x:840,y:446
},{
type:"EntityChainWeight",x:180,y:310
},{
type:"EntityCoin",x:240,y:354
},{
type:"EntityCoin",x:192,y:354
},{
type:"EntityCoin",x:764,y:234
},{
type:"EntityCoin",x:812,y:234
},{
type:"EntitySpider",x:344,y:476
},{
type:"EntityEdge",x:948,y:484,settings:{
size:{
x:12,y:24
}
}
},{
type:"EntityEdge",x:8,y:484,settings:{
size:{
x:12,y:24
}
}
},{
type:"EntityGun",x:60,y:239.5
},{
type:"EntityLife",x:32,y:12,settings:{
num:1
}
},{
type:"EntityLife",x:64,y:12,settings:{
num:2
}
},
{
type:"EntityLife",x:96,y:12,settings:{
num:3
}
},{
type:"EntityGemBoard",x:476,y:8
}],layer:[{
name:"background",width:32,height:18,linkWithCollision:!1,visible:1,tilesetName:"media/graphics/sprites/background/bg_blue.png",repeat:!1,preRender:!1,distance:"1",tilesize:30,foreground:!1,data:[[99,100,101,102,103,104,105,106,107,108,109,110,111,112,43,43,44,45,46,47,48,49,49,49,49,49,49,49,49,173,174,175],[131,132,133,134,135,136,137,138,139,140,141,142,143,144,63,43,43,44,45,46,47,48,49,69,69,69,69,69,69,
143,144,145],[163,164,165,166,167,168,169,170,171,172,173,174,175,176,83,63,63,43,44,45,46,47,48,49,89,89,89,89,89,143,144,145],[99,100,101,102,103,104,105,106,99,100,101,102,103,104,103,83,83,43,43,44,45,46,47,48,49,109,109,109,109,143,144,145],[46,47,48,49,49,48,49,49,49,49,49,49,49,49,49,49,103,63,43,43,44,45,46,47,48,49,129,129,129,143,144,145],[48,49,49,69,69,68,69,69,69,69,69,69,69,69,69,69,48,49,49,48,49,48,49,46,47,48,49,149,149,143,144,145],[48,49,69,89,89,88,89,89,89,89,89,89,89,89,89,89,
68,69,69,68,69,68,69,48,49,49,48,49,49,147,148,149],[47,48,49,109,109,108,109,109,109,109,109,109,109,109,109,109,88,89,89,88,89,88,89,68,69,69,68,69,48,49,47,48],[45,46,47,48,49,128,129,129,129,129,129,129,129,129,129,129,108,109,109,108,109,108,109,88,89,89,88,89,68,69,67,68],[44,45,46,47,48,49,149,149,149,149,149,149,149,149,149,149,128,129,129,128,129,128,129,108,109,109,108,109,88,89,87,88],[43,43,43,43,43,43,43,43,43,43,43,43,43,43,43,43,44,43,43,43,44,43,43,43,43,43,43,43,43,43,44,45],[63,
63,63,63,63,63,63,63,63,63,63,63,63,63,63,63,64,63,63,63,64,63,63,63,63,63,63,63,43,44,45,46],[83,83,83,83,83,83,83,83,83,83,83,83,83,83,83,83,84,83,83,83,84,83,83,43,44,45,46,47,48,49,49,49],[49,49,49,49,49,49,49,49,49,49,49,48,49,49,48,49,49,49,49,49,49,49,49,49,49,49,49,49,68,69,69,69],[69,69,69,69,69,69,69,69,69,69,69,68,69,69,68,69,69,69,69,69,69,69,69,69,69,69,69,69,88,89,89,89],[89,89,89,89,89,89,89,89,89,89,89,88,89,89,88,89,89,89,89,89,89,89,89,89,89,89,89,89,108,109,109,109],[109,109,109,
109,109,109,109,109,109,109,109,108,109,109,108,109,109,109,109,109,109,109,109,109,109,109,109,109,128,129,129,129],[129,129,129,129,129,129,129,129,129,129,129,128,129,129,128,129,129,129,129,129,129,129,129,129,129,129,129,129,148,149,149,149]]
},{
name:"background_object",width:32,height:18,linkWithCollision:!1,visible:1,tilesetName:"media/graphics/sprites/background/ice.png",repeat:!1,preRender:!1,distance:"1",tilesize:30,foreground:!1,data:[[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,
0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,
0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],
[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0]]
},{
name:"ice_small",width:32,height:18,linkWithCollision:!1,visible:1,tilesetName:"media/graphics/sprites/background/ice-small.png",repeat:!1,preRender:!1,distance:"1",tilesize:30,foreground:!1,data:[[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,
0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,
0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,66,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,
0,0,0,0,0,0,0,0]]
},{
name:"platform_layer",width:32,height:18,linkWithCollision:!1,visible:1,tilesetName:"media/graphics/sprites/background/platform.png",repeat:!1,preRender:!1,distance:"1",tilesize:30,foreground:!1,data:[[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[117,117,117,117,117,117,117,117,104,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,102,117,117,
117,117],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,31,32,32,32,32,32,32,32,32,32,32,32,32,32,32,32,32,32,32,32,32,32,32,33,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,122,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,65,0,0],[117,117,117,117,117,117,117,117,104,0,0,0,0,0,0,0,0,0,0,0,0,0,102,117,117,117,117,117,117,117,117,117],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,
0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,31,32,32,32,32,32,32,32,32,32,32,32,32,32,32,32,32,32,32,32,32,32,33,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,120,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[32,32,32,32,32,32,32,32,32,32,32,32,32,32,32,
32,32,32,32,32,32,32,32,32,32,32,32,32,32,32,32,32]]
},{
name:"collision",width:32,height:18,linkWithCollision:!1,visible:1,tilesetName:"",repeat:!1,preRender:!1,distance:1,tilesize:30,foreground:!1,data:[[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[1,1,1,1,1,1,1,1,1,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,1,1,1,1,1],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,
0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[1,1,1,1,1,1,1,1,1,0,0,0,0,0,0,0,0,0,0,0,0,0,1,1,1,1,1,1,1,1,1,1],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,
0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1]]
}]
};
LevelLevel16Resources=[new ig.Image("media/graphics/sprites/background/bg_blue.png"),new ig.Image("media/graphics/sprites/background/ice.png"),
new ig.Image("media/graphics/sprites/background/ice-small.png"),new ig.Image("media/graphics/sprites/background/platform.png")]
});
ig.baked=!0;

ig.module("game.levels.level17").requires("impact.image","game.entities.coin","game.entities.spawn-point","game.entities.wall","game.entities.move-platform","game.entities.door","game.entities.slime","game.entities.edge","game.entities.spikes","game.entities.life","game.entities.gem-board").defines(function(){
LevelLevel17={
entities:[{
type:"EntityCoin",x:104,y:234
},{
type:"EntityCoin",x:636,y:470
},{
type:"EntitySpawnPoint",x:452,y:52
},{
type:"EntityWall",x:-20,y:0,settings:{
size:{
x:24,y:540
}
}
},{
type:"EntityCoin",
x:164,y:234
},{
type:"EntityCoin",x:814,y:330
},{
type:"EntityMovePlatform",x:580,y:360,settings:{
leftBorder:368,rightBorder:864
}
},{
type:"EntityCoin",x:468,y:142
},{
type:"EntityCoin",x:516,y:142
},{
type:"EntityDoor",x:469,y:432
},{
type:"EntityMovePlatform",x:676,y:90,settings:{
leftBorder:576,rightBorder:864
}
},{
type:"EntityWall",x:956,y:0,settings:{
size:{
x:24,y:540
}
}
},{
type:"EntityMovePlatform",x:196,y:270,settings:{
leftBorder:30,rightBorder:492
}
},{
type:"EntityMovePlatform",x:860,y:176,settings:{
leftBorder:588,
rightBorder:860
}
},{
type:"EntityMovePlatform",x:84,y:90,settings:{
leftBorder:30,rightBorder:296
}
},{
type:"EntityCoin",x:864,y:330
},{
type:"EntityCoin",x:764,y:330
},{
type:"EntityCoin",x:576,y:470
},{
type:"EntitySlime",x:724,y:482
},{
type:"EntityEdge",x:944,y:480,settings:{
size:{
x:12,y:24
}
}
},{
type:"EntityEdge",x:8,y:480,settings:{
size:{
x:12,y:24
}
}
},{
type:"EntityCoin",x:896,y:54
},{
type:"EntityCoin",x:844,y:54
},{
type:"EntityMovePlatform",x:488,y:176,settings:{
leftBorder:90,rightBorder:488
}
},{
type:"EntitySpikes",
x:224,y:484
},{
type:"EntitySpikes",x:164,y:484
},{
type:"EntitySpikes",x:104,y:484
},{
type:"EntityLife",x:32,y:12,settings:{
num:1
}
},{
type:"EntityLife",x:64,y:12,settings:{
num:2
}
},{
type:"EntityLife",x:96,y:12,settings:{
num:3
}
},{
type:"EntityGemBoard",x:476,y:8
}],layer:[{
name:"background",width:32,height:18,linkWithCollision:!1,visible:1,tilesetName:"media/graphics/sprites/background/bg_blue.png",repeat:!1,preRender:!1,distance:"1",tilesize:30,foreground:!1,data:[[99,100,101,102,103,104,105,106,107,108,
109,110,111,112,43,43,44,45,46,47,48,49,49,49,49,49,49,49,49,173,174,175],[131,132,133,134,135,136,137,138,139,140,141,142,143,144,63,43,43,44,45,46,47,48,49,69,69,69,69,69,69,143,144,145],[163,164,165,166,167,168,169,170,171,172,173,174,175,176,83,63,63,43,44,45,46,47,48,49,89,89,89,89,89,143,144,145],[99,100,101,102,103,104,105,106,99,100,101,102,103,104,103,83,83,43,43,44,45,46,47,48,49,109,109,109,109,143,144,145],[46,47,48,49,49,48,49,49,49,49,49,49,49,49,49,49,103,63,43,43,44,45,46,47,48,49,
129,129,129,143,144,145],[48,49,49,69,69,68,69,69,69,69,69,69,69,69,69,69,48,49,49,48,49,48,49,46,47,48,49,149,149,143,144,145],[48,49,69,89,89,88,89,89,89,89,89,89,89,89,89,89,68,69,69,68,69,68,69,48,49,49,48,49,49,147,148,149],[47,48,49,109,109,108,109,109,109,109,109,109,109,109,109,109,88,89,89,88,89,88,89,68,69,69,68,69,48,49,47,48],[45,46,47,48,49,128,129,129,129,129,129,129,129,129,129,129,108,109,109,108,109,108,109,88,89,89,88,89,68,69,67,68],[44,45,46,47,48,49,149,149,149,149,149,149,149,
149,149,149,128,129,129,128,129,128,129,108,109,109,108,109,88,89,87,88],[43,43,43,43,43,43,43,43,43,43,43,43,43,43,43,43,44,43,43,43,44,43,43,43,43,43,43,43,43,43,44,45],[63,63,63,63,63,63,63,63,63,63,63,63,63,63,63,63,64,63,63,63,64,63,63,63,63,63,63,63,43,44,45,46],[83,83,83,83,83,83,83,83,83,83,83,83,83,83,83,83,84,83,83,83,84,83,83,43,44,45,46,47,48,49,49,49],[49,49,49,49,49,49,49,49,49,49,49,48,49,49,48,49,49,49,49,49,49,49,49,49,49,49,49,49,68,69,69,69],[69,69,69,69,69,69,69,69,69,69,69,68,
69,69,68,69,69,69,69,69,69,69,69,69,69,69,69,69,88,89,89,89],[89,89,89,89,89,89,89,89,89,89,89,88,89,89,88,89,89,89,89,89,89,89,89,89,89,89,89,89,108,109,109,109],[109,109,109,109,109,109,109,109,109,109,109,108,109,109,108,109,109,109,109,109,109,109,109,109,109,109,109,109,128,129,129,129],[129,129,129,129,129,129,129,129,129,129,129,128,129,129,128,129,129,129,129,129,129,129,129,129,129,129,129,129,148,149,149,149]]
},{
name:"ice_small",width:32,height:18,linkWithCollision:!1,visible:1,tilesetName:"media/graphics/sprites/background/ice-small.png",
repeat:!1,preRender:!1,distance:"1",tilesize:30,foreground:!1,data:[[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,
0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,28,0,0,66,34,32,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,26,0,29,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,
0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,70,32,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0]]
},{
name:"background_object",width:32,height:18,linkWithCollision:!1,visible:1,tilesetName:"media/graphics/sprites/background/ice.png",repeat:!1,preRender:!1,distance:"1",tilesize:30,foreground:!1,data:[[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,
0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,
0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,
0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0]]
},{
name:"collision",width:32,height:18,linkWithCollision:!1,visible:1,tilesetName:"",repeat:!1,preRender:!1,distance:1,tilesize:30,foreground:!1,data:[[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,
0,0,0,0,0,0,0,0,0,0,1,1,1,1,1,1,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,1,1,1,1,1,1,1,1,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,
0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,1,1,1,1,1,1,1,1,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1]]
},{
name:"platform_layer",
width:32,height:18,linkWithCollision:!1,visible:1,tilesetName:"media/graphics/sprites/background/platform.png",repeat:!1,preRender:!1,distance:"1",tilesize:30,foreground:!1,data:[[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,102,117,117,117,117,104,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,
0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,102,117,117,117,117,117,117,104,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,
102,117,117,117,117,117,117,104,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,120,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[32,32,32,32,32,32,32,32,32,32,32,32,32,32,32,32,32,32,32,32,32,32,32,32,32,32,32,32,32,32,32,32]]
}]
};
LevelLevel17Resources=[new ig.Image("media/graphics/sprites/background/bg_blue.png"),
new ig.Image("media/graphics/sprites/background/ice-small.png"),new ig.Image("media/graphics/sprites/background/ice.png"),new ig.Image("media/graphics/sprites/background/platform.png")]
});
ig.baked=!0;

ig.module("game.levels.level18").requires("impact.image","game.entities.coin","game.entities.slime","game.entities.spawn-point","game.entities.wall","game.entities.move-platform","game.entities.edge","game.entities.door","game.entities.spikes","game.entities.bat","game.entities.gun","game.entities.life","game.entities.gem-board").defines(function(){
LevelLevel18={
entities:[{
type:"EntityCoin",x:184,y:354
},{
type:"EntitySlime",x:316,y:362
},{
type:"EntitySpawnPoint",x:876,y:52
},{
type:"EntityWall",x:-20,
y:0,settings:{
size:{
x:24,y:540
}
}
},{
type:"EntityMovePlatform",x:440,y:300,settings:{
leftBorder:224,rightBorder:620
}
},{
type:"EntityEdge",x:804,y:360
},{
type:"EntityEdge",x:116,y:360
},{
type:"EntitySlime",x:616,y:362
},{
type:"EntityCoin",x:456,y:138
},{
type:"EntityCoin",x:244,y:354
},{
type:"EntityCoin",x:512,y:138
},{
type:"EntityCoin",x:884,y:258
},{
type:"EntityWall",x:956,y:0,settings:{
size:{
x:24,y:540
}
}
},{
type:"EntityCoin",x:568,y:138
},{
type:"EntityDoor",x:497,y:430
},{
type:"EntityCoin",x:836,y:258
},{
type:"EntityCoin",
x:384,y:470
},{
type:"EntityCoin",x:328,y:470
},{
type:"EntitySpikes",x:900,y:486
},{
type:"EntitySpikes",x:8,y:486
},{
type:"EntityBat",x:260,y:224
},{
type:"EntityEdge",x:940,y:224,settings:{
size:{
x:12,y:24
}
}
},{
type:"EntityEdge",x:8,y:232,settings:{
size:{
x:8,y:24
}
}
},{
type:"EntityGun",x:64,y:271.5
},{
type:"EntityLife",x:32,y:12,settings:{
num:1
}
},{
type:"EntityLife",x:64,y:12,settings:{
num:2
}
},{
type:"EntityLife",x:96,y:12,settings:{
num:3
}
},{
type:"EntityGemBoard",x:476,y:8
}],layer:[{
name:"background",width:32,
height:18,linkWithCollision:!1,visible:1,tilesetName:"media/graphics/sprites/background/bg_blue.png",repeat:!1,preRender:!1,distance:"1",tilesize:30,foreground:!1,data:[[99,100,101,102,103,104,105,106,107,108,109,110,111,112,43,43,44,45,46,47,48,49,49,49,49,49,49,49,49,173,174,175],[131,132,133,134,135,136,137,138,139,140,141,142,143,144,63,43,43,44,45,46,47,48,49,69,69,69,69,69,69,143,144,145],[163,164,165,166,167,168,169,170,171,172,173,174,175,176,83,63,63,43,44,45,46,47,48,49,89,89,89,89,89,143,
144,145],[99,100,101,102,103,104,105,106,99,100,101,102,103,104,103,83,83,43,43,44,45,46,47,48,49,109,109,109,109,143,144,145],[46,47,48,49,49,48,49,49,49,49,49,49,49,49,49,49,103,63,43,43,44,45,46,47,48,49,129,129,129,143,144,145],[48,49,49,69,69,68,69,69,69,69,69,69,69,69,69,69,48,49,49,48,49,48,49,46,47,48,49,149,149,143,144,145],[48,49,69,89,89,88,89,89,89,89,89,89,89,89,89,89,68,69,69,68,69,68,69,48,49,49,48,49,49,147,148,149],[47,48,49,109,109,108,109,109,109,109,109,109,109,109,109,109,88,
89,89,88,89,88,89,68,69,69,68,69,48,49,47,48],[45,46,47,48,49,128,129,129,129,129,129,129,129,129,129,129,108,109,109,108,109,108,109,88,89,89,88,89,68,69,67,68],[44,45,46,47,48,49,149,149,149,149,149,149,149,149,149,149,128,129,129,128,129,128,129,108,109,109,108,109,88,89,87,88],[43,43,43,43,43,43,43,43,43,43,43,43,43,43,43,43,44,43,43,43,44,43,43,43,43,43,43,43,43,43,44,45],[63,63,63,63,63,63,63,63,63,63,63,63,63,63,63,63,64,63,63,63,64,63,63,63,63,63,63,63,43,44,45,46],[83,83,83,83,83,83,83,83,
83,83,83,83,83,83,83,83,84,83,83,83,84,83,83,43,44,45,46,47,48,49,49,49],[49,49,49,49,49,49,49,49,49,49,49,48,49,49,48,49,49,49,49,49,49,49,49,49,49,49,49,49,68,69,69,69],[69,69,69,69,69,69,69,69,69,69,69,68,69,69,68,69,69,69,69,69,69,69,69,69,69,69,69,69,88,89,89,89],[89,89,89,89,89,89,89,89,89,89,89,88,89,89,88,89,89,89,89,89,89,89,89,89,89,89,89,89,108,109,109,109],[109,109,109,109,109,109,109,109,109,109,109,108,109,109,108,109,109,109,109,109,109,109,109,109,109,109,109,109,128,129,129,129],
[129,129,129,129,129,129,129,129,129,129,129,128,129,129,128,129,129,129,129,129,129,129,129,129,129,129,129,129,148,149,149,149]]
},{
name:"background_object",width:32,height:18,linkWithCollision:!1,visible:1,tilesetName:"media/graphics/sprites/background/ice.png",repeat:!1,preRender:!1,distance:"1",tilesize:30,foreground:!1,data:[[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,
0,0,0,0,0,0,0,111,112,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,111,112,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,
0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,111,112,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,
0,0,0,0,0,0,0,0,0,0,0,0,0]]
},{
name:"ice_small",width:32,height:18,linkWithCollision:!1,visible:1,tilesetName:"media/graphics/sprites/background/ice-small.png",repeat:!1,preRender:!1,distance:"1",tilesize:30,foreground:!1,data:[[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,64,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,
0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,70,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,
0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,66,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0]]
},{
name:"collision",width:32,height:18,linkWithCollision:!1,visible:1,tilesetName:"",
repeat:!1,preRender:!1,distance:1,tilesize:30,foreground:!1,data:[[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,1,1,1,1,1,1,1,1],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,1,1,1,1,1,1,1,1,1,1,1,1,
1,1,1,1,1,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[1,1,1,1,1,1,1,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,1,1,1,1,1,1,1,1],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,0,0,0,0,0],[0,0,0,0,0,0,
0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1]]
},{
name:"platform_layer",width:32,height:18,linkWithCollision:!1,visible:1,tilesetName:"media/graphics/sprites/background/platform.png",repeat:!1,preRender:!1,distance:"1",tilesize:30,foreground:!1,data:[[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,
0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,31,32,32,32,32,32,32,32],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,103,117,117,117,117,117,117,117,117,117,117,117,117,117,117,117,105,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,
0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[117,117,117,117,117,117,104,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,102,117,117,117,117,117,117,117],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,32,32,32,32,32,32,32,32,32,32,32,32,32,32,32,32,32,32,32,32,32,32,33,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,
0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,120,0,0,0,0,0,0,0,0,0,0,0,0],[32,32,32,32,32,32,32,32,32,32,32,32,32,32,32,32,32,32,32,32,32,32,32,32,32,32,32,32,32,32,32,32]]
}]
};
LevelLevel18Resources=[new ig.Image("media/graphics/sprites/background/bg_blue.png"),new ig.Image("media/graphics/sprites/background/ice.png"),new ig.Image("media/graphics/sprites/background/ice-small.png"),new ig.Image("media/graphics/sprites/background/platform.png")]
});

ig.baked=!0;

ig.module("game.levels.level19").requires("impact.image","game.entities.coin","game.entities.spawn-point","game.entities.wall","game.entities.move-platform","game.entities.door","game.entities.portal","game.entities.spider","game.entities.edge","game.entities.slime","game.entities.life","game.entities.gem-board").defines(function(){
LevelLevel19={
entities:[{
type:"EntityCoin",x:428,y:226
},{
type:"EntityCoin",x:284,y:346
},{
type:"EntitySpawnPoint",x:808,y:136
},{
type:"EntityWall",x:-20,y:0,settings:{
size:{
x:24,
y:540
}
}
},{
type:"EntityMovePlatform",x:420,y:180,settings:{
rightBorder:568,leftBorder:136
}
},{
type:"EntityCoin",x:508,y:346
},{
type:"EntityCoin",x:96,y:142
},{
type:"EntityCoin",x:372,y:226
},{
type:"EntityWall",x:956,y:0,settings:{
size:{
x:24,y:540
}
}
},{
type:"EntityCoin",x:48,y:142
},{
type:"EntityCoin",x:484,y:226
},{
type:"EntityDoor",x:409,y:310
},{
type:"EntityCoin",x:612,y:346
},{
type:"EntityCoin",x:896,y:138
},{
type:"EntityCoin",x:336,y:346
},{
type:"EntityCoin",x:560,y:346
},{
type:"EntityPortal",x:41,y:78,settings:{
num:1
}
},
{
type:"EntityPortal",x:901,y:498,settings:{
num:1
}
},{
type:"EntitySpider",x:368,y:476
},{
type:"EntityEdge",x:-8,y:480
},{
type:"EntityEdge",x:832,y:480
},{
type:"EntitySlime",x:236,y:362
},{
type:"EntityEdge",x:36,y:360
},{
type:"EntityEdge",x:716,y:360
},{
type:"EntityCoin",x:232,y:346
},{
type:"EntityLife",x:32,y:12,settings:{
num:1
}
},{
type:"EntityLife",x:64,y:12,settings:{
num:2
}
},{
type:"EntityLife",x:96,y:12,settings:{
num:3
}
},{
type:"EntityGemBoard",x:476,y:8
}],layer:[{
name:"background",width:32,height:18,linkWithCollision:!1,
visible:1,tilesetName:"media/graphics/sprites/background/bg_blue.png",repeat:!1,preRender:!1,distance:"1",tilesize:30,foreground:!1,data:[[99,100,101,102,103,104,105,106,107,108,109,110,111,112,43,43,44,45,46,47,48,49,49,49,49,49,49,49,49,173,174,175],[131,132,133,134,135,136,137,138,139,140,141,142,143,144,63,43,43,44,45,46,47,48,49,69,69,69,69,69,69,143,144,145],[163,164,165,166,167,168,169,170,171,172,173,174,175,176,83,63,63,43,44,45,46,47,48,49,89,89,89,89,89,143,144,145],[99,100,101,102,103,
104,105,106,99,100,101,102,103,104,103,83,83,43,43,44,45,46,47,48,49,109,109,109,109,143,144,145],[46,47,48,49,49,48,49,49,49,49,49,49,49,49,49,49,103,63,43,43,44,45,46,47,48,49,129,129,129,143,144,145],[48,49,49,69,69,68,69,69,69,69,69,69,69,69,69,69,48,49,49,48,49,48,49,46,47,48,49,149,149,143,144,145],[48,49,69,89,89,88,89,89,89,89,89,89,89,89,89,89,68,69,69,68,69,68,69,48,49,49,48,49,49,147,148,149],[47,48,49,109,109,108,109,109,109,109,109,109,109,109,109,109,88,89,89,88,89,88,89,68,69,69,68,
69,48,49,47,48],[45,46,47,48,49,128,129,129,129,129,129,129,129,129,129,129,108,109,109,108,109,108,109,88,89,89,88,89,68,69,67,68],[44,45,46,47,48,49,149,149,149,149,149,149,149,149,149,149,128,129,129,128,129,128,129,108,109,109,108,109,88,89,87,88],[43,43,43,43,43,43,43,43,43,43,43,43,43,43,43,43,44,43,43,43,44,43,43,43,43,43,43,43,43,43,44,45],[63,63,63,63,63,63,63,63,63,63,63,63,63,63,63,63,64,63,63,63,64,63,63,63,63,63,63,63,43,44,45,46],[83,83,83,83,83,83,83,83,83,83,83,83,83,83,83,83,84,83,
83,83,84,83,83,43,44,45,46,47,48,49,49,49],[49,49,49,49,49,49,49,49,49,49,49,48,49,49,48,49,49,49,49,49,49,49,49,49,49,49,49,49,68,69,69,69],[69,69,69,69,69,69,69,69,69,69,69,68,69,69,68,69,69,69,69,69,69,69,69,69,69,69,69,69,88,89,89,89],[89,89,89,89,89,89,89,89,89,89,89,88,89,89,88,89,89,89,89,89,89,89,89,89,89,89,89,89,108,109,109,109],[109,109,109,109,109,109,109,109,109,109,109,108,109,109,108,109,109,109,109,109,109,109,109,109,109,109,109,109,128,129,129,129],[129,129,129,129,129,129,129,129,
129,129,129,128,129,129,128,129,129,129,129,129,129,129,129,129,129,129,129,129,148,149,149,149]]
},{
name:"background_object",width:32,height:18,linkWithCollision:!1,visible:1,tilesetName:"media/graphics/sprites/background/ice.png",repeat:!1,preRender:!1,distance:"1",tilesize:30,foreground:!1,data:[[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,
0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,
0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0]]
},{
name:"ice_small",
width:32,height:18,linkWithCollision:!1,visible:1,tilesetName:"media/graphics/sprites/background/ice-small.png",repeat:!1,preRender:!1,distance:"1",tilesize:30,foreground:!1,data:[[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,
0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,70,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,
0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,68,0,0,0,0,0,0,0,0,0,0,0,0,64,30,32,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0]]
},{
name:"collision",width:32,height:18,linkWithCollision:!1,visible:1,tilesetName:"",repeat:!1,preRender:!1,distance:1,tilesize:30,
foreground:!1,data:[[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[1,1,1,1,1,1,1,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[1,1,1,1,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,1,1,1,1,1,1,1,1],[0,0,0,0,0,0,0,0,0,
0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,1,1,1,1,1,1,1,1,1,1,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,
0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1]]
},{
name:"platform_layer",width:32,height:18,linkWithCollision:!1,visible:1,tilesetName:"media/graphics/sprites/background/platform.png",repeat:!1,preRender:!1,distance:"1",tilesize:30,foreground:!1,data:[[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,
0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,122,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[117,117,117,117,117,117,105,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[117,117,117,104,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,102,117,117,117,117,117,117,117],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,
0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,34,32,32,32,32,32,32,32,32,48,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,120,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,31,32,32,32,32,32,32,32,32,32,32,32,32,32,32,32,32,32,32,32,32,33,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,
0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[32,32,32,32,32,32,32,32,32,32,32,32,32,32,32,32,32,32,32,32,32,32,32,32,32,32,32,32,32,32,32,32]]
}]
};
LevelLevel19Resources=[new ig.Image("media/graphics/sprites/background/bg_blue.png"),new ig.Image("media/graphics/sprites/background/ice.png"),new ig.Image("media/graphics/sprites/background/ice-small.png"),new ig.Image("media/graphics/sprites/background/platform.png")]
});
ig.baked=!0;

ig.module("game.levels.level20").requires("impact.image","game.entities.spikes","game.entities.wall","game.entities.spawn-point","game.entities.portal","game.entities.chain-weight","game.entities.edge","game.entities.bat","game.entities.door-final","game.entities.gun","game.entities.life","game.entities.gem-board").defines(function(){
LevelLevel20={
entities:[{
type:"EntitySpikes",x:28,y:486
},{
type:"EntityWall",x:956,y:0,settings:{
size:{
x:24,y:540
}
}
},{
type:"EntitySpawnPoint",x:76,y:28
},{
type:"EntityWall",
x:-20,y:0,settings:{
size:{
x:24,y:540
}
}
},{
type:"EntityPortal",x:381,y:498,settings:{
num:1
}
},{
type:"EntityChainWeight",x:780,y:310
},{
type:"EntityEdge",x:308,y:316,settings:{
size:{
x:8,y:24
}
}
},{
type:"EntityBat",x:532,y:312
},{
type:"EntityChainWeight",x:480,y:430
},{
type:"EntityPortal",x:673,y:48,settings:{
num:1
}
},{
type:"EntityBat",x:576,y:192
},{
type:"EntityBat",x:708,y:432
},{
type:"EntityEdge",x:512,y:192,settings:{
size:{
x:8,y:24
}
}
},{
type:"EntityEdge",x:944,y:192,settings:{
size:{
x:8,y:24
}
}
},{
type:"EntityChainWeight",
x:450,y:190
},{
type:"EntityEdge",x:532,y:432,settings:{
size:{
x:8,y:24
}
}
},{
type:"EntityEdge",x:748,y:316,settings:{
size:{
x:8,y:24
}
}
},{
type:"EntityEdge",x:944,y:428,settings:{
size:{
x:8,y:24
}
}
},{
type:"EntitySpikes",x:904,y:486
},{
type:"EntitySpikes",x:304,y:366
},{
type:"EntityDoorFinal",x:185,y:430,settings:{
num:1
}
},{
type:"EntityWall",x:236,y:180,settings:{
size:{
x:68,y:332
}
}
},{
type:"EntityGun",x:588,y:31.5
},{
type:"EntityLife",x:32,y:12,settings:{
num:1
}
},{
type:"EntityLife",x:64,y:12,settings:{
num:2
}
},{
type:"EntityLife",
x:96,y:12,settings:{
num:3
}
},{
type:"EntityGemBoard",x:476,y:8
}],layer:[{
name:"background",width:32,height:18,linkWithCollision:!1,visible:1,tilesetName:"media/graphics/sprites/background/bg_blue.png",repeat:!1,preRender:!1,distance:"1",tilesize:30,foreground:!1,data:[[99,100,101,102,103,104,105,106,107,108,109,110,111,112,43,43,44,45,46,47,48,49,49,49,49,49,49,49,49,173,174,175],[131,132,133,134,135,136,137,138,139,140,141,142,143,144,63,43,43,44,45,46,47,48,49,69,69,69,69,69,69,143,144,145],[163,
164,165,166,167,168,169,170,171,172,173,174,175,176,83,63,63,43,44,45,46,47,48,49,89,89,89,89,89,143,144,145],[99,100,101,102,103,104,105,106,99,100,101,102,103,104,103,83,83,43,43,44,45,46,47,48,49,109,109,109,109,143,144,145],[46,47,48,49,49,48,49,49,49,49,49,49,49,49,49,49,103,63,43,43,44,45,46,47,48,49,129,129,129,143,144,145],[48,49,49,69,69,68,69,69,69,69,69,69,69,69,69,69,48,49,49,48,49,48,49,46,47,48,49,149,149,143,144,145],[48,49,69,89,89,88,89,89,89,89,89,89,89,89,89,89,68,69,69,68,69,68,
69,48,49,49,48,49,49,147,148,149],[47,48,49,109,109,108,109,109,109,109,109,109,109,109,109,109,88,89,89,88,89,88,89,68,69,69,68,69,48,49,47,48],[45,46,47,48,49,128,129,129,129,129,129,129,129,129,129,129,108,109,109,108,109,108,109,88,89,89,88,89,68,69,67,68],[44,45,46,47,48,49,149,149,149,149,149,149,149,149,149,149,128,129,129,128,129,128,129,108,109,109,108,109,88,89,87,88],[43,43,43,43,43,43,43,43,43,43,43,43,43,43,43,43,44,43,43,43,44,43,43,43,43,43,43,43,43,43,44,45],[63,63,63,63,63,63,63,
63,63,63,63,63,63,63,63,63,64,63,63,63,64,63,63,63,63,63,63,63,43,44,45,46],[83,83,83,83,83,83,83,83,83,83,83,83,83,83,83,83,84,83,83,83,84,83,83,43,44,45,46,47,48,49,49,49],[49,49,49,49,49,49,49,49,49,49,49,48,49,49,48,49,49,49,49,49,49,49,49,49,49,49,49,49,68,69,69,69],[69,69,69,69,69,69,69,69,69,69,69,68,69,69,68,69,69,69,69,69,69,69,69,69,69,69,69,69,88,89,89,89],[89,89,89,89,89,89,89,89,89,89,89,88,89,89,88,89,89,89,89,89,89,89,89,89,89,89,89,89,108,109,109,109],[109,109,109,109,109,109,109,
109,109,109,109,108,109,109,108,109,109,109,109,109,109,109,109,109,109,109,109,109,128,129,129,129],[129,129,129,129,129,129,129,129,129,129,129,128,129,129,128,129,129,129,129,129,129,129,129,129,129,129,129,129,148,149,149,149]]
},{
name:"background_object",width:32,height:18,linkWithCollision:!1,visible:1,tilesetName:"media/graphics/sprites/background/ice.png",repeat:!1,preRender:!1,distance:"1",tilesize:30,foreground:!1,data:[[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,
0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,
0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,
0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,111,112,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0]]
},{
name:"ice_small",width:32,height:18,linkWithCollision:!1,visible:1,tilesetName:"media/graphics/sprites/background/ice-small.png",repeat:!1,preRender:!1,distance:"1",tilesize:30,foreground:!1,data:[[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,
0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,70,32,0,0,0,0,
0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,
0]]
},{
name:"platform_layer",width:32,height:18,linkWithCollision:!1,visible:1,tilesetName:"media/graphics/sprites/background/platform.png",repeat:!1,preRender:!1,distance:"1",tilesize:30,foreground:!1,data:[[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[117,117,117,117,117,104,0,0,0,0,0,102,117,117,117,117,117,117,117,117,117,117,117,117,104,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,
0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,122,0,0,0,0,0,0,0,0,0],[0,0,0,31,32,32,32,32,32,32,32,32,32,32,32,32,32,32,32,32,32,32,32,32,32,32,32,33,0,0,0,0],[0,0,0,0,0,0,0,0,45,45,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,45,45,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[32,32,32,32,32,33,0,0,45,45,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,45,45,0,0,0,0,31,32,32,32,32,32,32,32,32,32,32,32,32,32,32,32,32,32],[0,0,0,0,0,0,0,0,45,45,0,0,0,0,0,0,0,
0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,31,32,32,32,32,32,45,45,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,45,45,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,45,45,32,32,32,32,32,32,32,32,32,32,32,32,32,32,32,32,32,33,0,0,0,0],[32,32,33,0,0,0,0,0,45,45,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,45,45,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,45,45,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[32,32,32,32,32,32,32,32,32,32,32,32,
32,32,32,32,32,32,32,32,32,32,32,32,32,32,32,32,32,32,32,32]]
},{
name:"collision",width:32,height:18,linkWithCollision:!1,visible:1,tilesetName:"",repeat:!1,preRender:!1,distance:1,tilesize:30,foreground:!0,data:[[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[1,1,1,1,1,1,0,0,0,0,0,1,1,1,1,1,1,1,1,1,1,1,1,1,1,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,
0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,0,0,0,0],[0,0,0,0,0,0,0,0,1,1,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,1,1,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[1,1,1,1,1,1,0,0,1,1,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,1,1,0,0,0,0,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1],[0,0,0,0,0,0,0,0,1,1,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,1,1,1,1,1,1,1,1,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],
[0,0,0,0,0,0,0,0,1,1,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,0,0,0,0],[1,1,1,0,0,0,0,0,1,1,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,1,1,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,1,1,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1]]
}]
};
LevelLevel20Resources=[new ig.Image("media/graphics/sprites/background/bg_blue.png"),new ig.Image("media/graphics/sprites/background/ice.png"),
new ig.Image("media/graphics/sprites/background/ice-small.png"),new ig.Image("media/graphics/sprites/background/platform.png")]
});
ig.baked=!0;

ig.module("game.levels.level20-1").requires("impact.image","game.entities.wall","game.entities.spawn-point","game.entities.door-final","game.entities.life","game.entities.gem-board").defines(function(){
LevelLevel201={
entities:[{
type:"EntityWall",x:956,y:0,settings:{
size:{
x:24,y:540
}
}
},{
type:"EntitySpawnPoint",x:72,y:260
},{
type:"EntityWall",x:-20,y:0,settings:{
size:{
x:24,y:540
}
}
},{
type:"EntityDoorFinal",x:45,y:220
},{
type:"EntityDoorFinal",x:901,y:220,settings:{
num:2
}
},{
type:"EntityLife",x:32,y:12,
settings:{
num:1
}
},{
type:"EntityLife",x:64,y:12,settings:{
num:2
}
},{
type:"EntityLife",x:96,y:12,settings:{
num:3
}
},{
type:"EntityGemBoard",x:476,y:8
}],layer:[{
name:"background",width:32,height:18,linkWithCollision:!1,visible:1,tilesetName:"media/graphics/sprites/background/bg_blue.png",repeat:!1,preRender:!1,distance:"1",tilesize:30,foreground:!1,data:[[99,100,101,102,103,104,105,106,107,108,109,110,111,112,43,43,44,45,46,47,48,49,49,49,49,49,49,49,49,173,174,175],[131,132,133,134,135,136,137,138,139,
140,141,142,143,144,63,43,43,44,45,46,47,48,49,69,69,69,69,69,69,143,144,145],[163,164,165,166,167,168,169,170,171,172,173,174,175,176,83,63,63,43,44,45,46,47,48,49,89,89,89,89,89,143,144,145],[99,100,101,102,103,104,105,106,99,100,101,102,103,104,103,83,83,43,43,44,45,46,47,48,49,109,109,109,109,143,144,145],[46,47,48,49,49,48,49,49,49,49,49,49,49,49,49,49,103,63,43,43,44,45,46,47,48,49,129,129,129,143,144,145],[48,49,49,69,69,68,69,69,69,69,69,69,69,69,69,69,48,49,49,48,49,48,49,46,47,48,49,149,
149,143,144,145],[48,49,69,89,89,88,89,89,89,89,89,89,89,89,89,89,68,69,69,68,69,68,69,48,49,49,48,49,49,147,148,149],[47,48,49,109,109,108,109,109,109,109,109,109,109,109,109,109,88,89,89,88,89,88,89,68,69,69,68,69,48,49,47,48],[45,46,47,48,49,128,129,129,129,129,129,129,129,129,129,129,108,109,109,108,109,108,109,88,89,89,88,89,68,69,67,68],[44,45,46,47,48,49,149,149,149,149,149,149,149,149,149,149,128,129,129,128,129,128,129,108,109,109,108,109,88,89,87,88],[43,43,43,43,43,43,43,43,43,43,43,43,
43,43,43,43,44,43,43,43,44,43,43,43,43,43,43,43,43,43,44,45],[63,63,63,63,63,63,63,63,63,63,63,63,63,63,63,63,64,63,63,63,64,63,63,63,63,63,63,63,43,44,45,46],[83,83,83,83,83,83,83,83,83,83,83,83,83,83,83,83,84,83,83,83,84,83,83,43,44,45,46,47,48,49,49,49],[49,49,49,49,49,49,49,49,49,49,49,48,49,49,48,49,49,49,49,49,49,49,49,49,49,49,49,49,68,69,69,69],[69,69,69,69,69,69,69,69,69,69,69,68,69,69,68,69,69,69,69,69,69,69,69,69,69,69,69,69,88,89,89,89],[89,89,89,89,89,89,89,89,89,89,89,88,89,89,88,89,
89,89,89,89,89,89,89,89,89,89,89,89,108,109,109,109],[109,109,109,109,109,109,109,109,109,109,109,108,109,109,108,109,109,109,109,109,109,109,109,109,109,109,109,109,128,129,129,129],[129,129,129,129,129,129,129,129,129,129,129,128,129,129,128,129,129,129,129,129,129,129,129,129,129,129,129,129,148,149,149,149]]
},{
name:"background_object",width:32,height:18,linkWithCollision:!1,visible:1,tilesetName:"media/graphics/sprites/background/ice.png",repeat:!1,preRender:!1,distance:"1",tilesize:30,foreground:!1,
data:[[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,
0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,
0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0]]
},{
name:"collision",width:32,height:18,linkWithCollision:!1,visible:1,tilesetName:"",repeat:!1,preRender:!1,distance:1,tilesize:30,foreground:!1,data:[[1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1],[1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1],[1,1,1,1,1,1,1,1,1,1,1,1,1,
1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1],[1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1],[1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1],[1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1],[1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],
[1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1],[1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1],[1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1],[1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1],[1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1],[1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1],[1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1],[1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,
1,1,1,1,1,1,1,1,1,1,1,1,1]]
},{
name:"platform_layer",width:32,height:18,linkWithCollision:!1,visible:1,tilesetName:"media/graphics/sprites/background/platform.png",repeat:!1,preRender:!1,distance:"1",tilesize:30,foreground:!1,data:[[45,45,45,45,45,45,45,45,45,45,45,45,45,45,45,45,45,45,45,45,45,45,45,45,45,45,45,45,45,45,45,45],[45,45,45,45,45,45,45,45,45,45,45,45,45,45,45,45,45,45,45,45,45,45,45,45,45,45,45,45,45,45,45,45],[45,45,45,45,45,45,45,45,45,45,45,45,45,45,45,45,45,45,45,45,45,45,45,45,45,
45,45,45,45,45,45,45],[45,45,45,45,45,45,45,45,45,45,45,45,45,45,45,45,45,45,45,45,45,45,45,45,45,45,45,45,45,45,45,45],[45,45,45,45,45,45,45,45,45,45,45,45,45,45,45,45,45,45,45,45,45,45,45,45,45,45,45,45,45,45,45,45],[45,45,45,45,45,45,45,45,45,45,45,45,45,45,45,45,45,45,45,45,45,45,45,45,45,45,45,45,45,45,45,45],[45,45,45,45,45,45,45,45,45,45,45,45,45,45,45,45,45,45,45,45,45,45,45,45,45,45,45,45,45,45,45,45],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,
0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[45,45,45,45,45,45,45,45,45,45,45,45,45,45,45,45,45,45,45,45,45,45,45,45,45,45,45,45,45,45,45,45],[45,45,45,45,45,45,45,45,45,45,45,45,45,45,45,45,45,45,45,45,45,45,45,45,45,45,45,45,45,45,45,45],[45,45,45,45,45,45,45,45,45,45,45,45,45,45,45,45,45,45,45,45,45,45,45,45,45,45,45,45,45,45,45,45],[45,45,45,45,45,45,45,45,45,45,45,45,45,45,45,45,45,45,45,45,45,45,45,45,45,45,45,45,45,45,45,45],
[45,45,45,45,45,45,45,45,45,45,45,45,45,45,45,45,45,45,45,45,45,45,45,45,45,45,45,45,45,45,45,45],[45,45,45,45,45,45,45,45,45,45,45,45,45,45,45,45,45,45,45,45,45,45,45,45,45,45,45,45,45,45,45,45],[45,45,45,45,45,45,45,45,45,45,45,45,45,45,45,45,45,45,45,45,45,45,45,45,45,45,45,45,45,45,45,45],[45,45,45,45,45,45,45,45,45,45,45,45,45,45,45,45,45,45,45,45,45,45,45,45,45,45,45,45,45,45,45,45]]
}]
};
LevelLevel201Resources=[new ig.Image("media/graphics/sprites/background/bg_blue.png"),new ig.Image("media/graphics/sprites/background/ice.png"),
new ig.Image("media/graphics/sprites/background/platform.png")]
});
ig.baked=!0;

ig.module("game.levels.level20-2").requires("impact.image","game.entities.coin","game.entities.portal","game.entities.spawn-point","game.entities.wall","game.entities.move-platform","game.entities.spider","game.entities.door","game.entities.edge","game.entities.gun","game.entities.life","game.entities.gem-board").defines(function(){
LevelLevel202={
entities:[{
type:"EntityCoin",x:788,y:466
},{
type:"EntityPortal",x:65,y:498,settings:{
num:3
}
},{
type:"EntitySpawnPoint",x:464,y:228
},{
type:"EntityWall",x:-20,
y:0,settings:{
size:{
x:24,y:540
}
}
},{
type:"EntityMovePlatform",x:292,y:270,settings:{
leftBorder:36,rightBorder:292
}
},{
type:"EntityCoin",x:692,y:466
},{
type:"EntitySpider",x:220,y:476
},{
type:"EntityCoin",x:172,y:466
},{
type:"EntityCoin",x:356,y:82
},{
type:"EntitySpider",x:712,y:476
},{
type:"EntityCoin",x:296,y:82
},{
type:"EntitySpider",x:624,y:86
},{
type:"EntityPortal",x:837,y:108,settings:{
num:3
}
},{
type:"EntityCoin",x:176,y:322
},{
type:"EntityPortal",x:117,y:108,settings:{
num:2
}
},{
type:"EntityCoin",x:268,
y:466
},{
type:"EntityWall",x:928,y:0,settings:{
size:{
x:88,y:540
}
}
},{
type:"EntityCoin",x:220,y:466
},{
type:"EntityMovePlatform",x:580,y:270,settings:{
leftBorder:580,rightBorder:832
}
},{
type:"EntityDoor",x:569,y:40
},{
type:"EntityPortal",x:905,y:348,settings:{
num:1
}
},{
type:"EntityPortal",x:61,y:348,settings:{
num:1
}
},{
type:"EntityPortal",x:889,y:496,settings:{
num:2
}
},{
type:"EntityCoin",x:740,y:466
},{
type:"EntityCoin",x:220,y:322
},{
type:"EntityCoin",x:732,y:322
},{
type:"EntityCoin",x:688,y:322
},{
type:"EntitySpider",
x:708,y:326
},{
type:"EntitySpider",x:196,y:326
},{
type:"EntitySpider",x:336,y:86
},{
type:"EntityEdge",x:608,y:88,settings:{
size:{
x:12,y:24
}
}
},{
type:"EntityEdge",x:476,y:476,settings:{
size:{
x:12,y:24
}
}
},{
type:"EntityEdge",x:648,y:328,settings:{
size:{
x:12,y:24
}
}
},{
type:"EntityEdge",x:812,y:328,settings:{
size:{
x:12,y:24
}
}
},{
type:"EntityEdge",x:824,y:472,settings:{
size:{
x:12,y:24
}
}
},{
type:"EntityEdge",x:128,y:472,settings:{
size:{
x:12,y:24
}
}
},{
type:"EntityEdge",x:744,y:88,settings:{
size:{
x:12,y:24
}
}
},{
type:"EntityEdge",
x:124,y:328,settings:{
size:{
x:12,y:24
}
}
},{
type:"EntityEdge",x:196,y:88,settings:{
size:{
x:12,y:24
}
}
},{
type:"EntityEdge",x:416,y:88,settings:{
size:{
x:12,y:24
}
}
},{
type:"EntityEdge",x:300,y:328,settings:{
size:{
x:12,y:24
}
}
},{
type:"EntityGun",x:676,y:91.5
},{
type:"EntityLife",x:32,y:12,settings:{
num:1
}
},{
type:"EntityLife",x:64,y:12,settings:{
num:2
}
},{
type:"EntityLife",x:96,y:12,settings:{
num:3
}
},{
type:"EntityGemBoard",x:476,y:8
}],layer:[{
name:"background",width:32,height:18,linkWithCollision:!1,visible:1,
tilesetName:"media/graphics/sprites/background/bg_blue.png",repeat:!1,preRender:!1,distance:"1",tilesize:30,foreground:!1,data:[[99,100,101,102,103,104,105,106,107,108,109,110,111,112,43,43,44,45,46,47,48,49,49,49,49,49,49,49,49,173,174,175],[131,132,133,134,135,136,137,138,139,140,141,142,143,144,63,43,43,44,45,46,47,48,49,69,69,69,69,69,69,143,144,145],[163,164,165,166,167,168,169,170,171,172,173,174,175,176,83,63,63,43,44,45,46,47,48,49,89,89,89,89,89,143,144,145],[99,100,101,102,103,104,105,106,
99,100,101,102,103,104,103,83,83,43,43,44,45,46,47,48,49,109,109,109,109,143,144,145],[46,47,48,49,49,48,49,49,49,49,49,49,49,49,49,49,103,63,43,43,44,45,46,47,48,49,129,129,129,143,144,145],[48,49,49,69,69,68,69,69,69,69,69,69,69,69,69,69,48,49,49,48,49,48,49,46,47,48,49,149,149,143,144,145],[48,49,69,89,89,88,89,89,89,89,89,89,89,89,89,89,68,69,69,68,69,68,69,48,49,49,48,49,49,147,148,149],[47,48,49,109,109,108,109,109,109,109,109,109,109,109,109,109,88,89,89,88,89,88,89,68,69,69,68,69,48,49,47,
48],[45,46,47,48,49,128,129,129,129,129,129,129,129,129,129,129,108,109,109,108,109,108,109,88,89,89,88,89,68,69,67,68],[44,45,46,47,48,49,149,149,149,149,149,149,149,149,149,149,128,129,129,128,129,128,129,108,109,109,108,109,88,89,87,88],[43,43,43,43,43,43,43,43,43,43,43,43,43,43,43,43,44,43,43,43,44,43,43,43,43,43,43,43,43,43,44,45],[63,63,63,63,63,63,63,63,63,63,63,63,63,63,63,63,64,63,63,63,64,63,63,63,63,63,63,63,43,44,45,46],[83,83,83,83,83,83,83,83,83,83,83,83,83,83,83,83,84,83,83,83,84,83,
83,43,44,45,46,47,48,49,49,49],[49,49,49,49,49,49,49,49,49,49,49,48,49,49,48,49,49,49,49,49,49,49,49,49,49,49,49,49,68,69,69,69],[69,69,69,69,69,69,69,69,69,69,69,68,69,69,68,69,69,69,69,69,69,69,69,69,69,69,69,69,88,89,89,89],[89,89,89,89,89,89,89,89,89,89,89,88,89,89,88,89,89,89,89,89,89,89,89,89,89,89,89,89,108,109,109,109],[109,109,109,109,109,109,109,109,109,109,109,108,109,109,108,109,109,109,109,109,109,109,109,109,109,109,109,109,128,129,129,129],[129,129,129,129,129,129,129,129,129,129,129,
128,129,129,128,129,129,129,129,129,129,129,129,129,129,129,129,129,148,149,149,149]]
},{
name:"background_object",width:32,height:18,linkWithCollision:!1,visible:1,tilesetName:"media/graphics/sprites/background/ice.png",repeat:!1,preRender:!1,distance:"1",tilesize:30,foreground:!1,data:[[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,
0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,
0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0]]
},{
name:"collision",width:32,height:18,
linkWithCollision:!1,visible:1,tilesetName:"",repeat:!1,preRender:!1,distance:1,tilesize:30,foreground:!1,data:[[1,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,1],[1,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,1],[1,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,1],[1,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,1],[1,0,0,1,1,1,1,1,1,1,1,1,1,1,0,0,0,0,1,1,1,1,1,1,1,1,1,1,1,0,0,1],[1,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,
0,0,1],[1,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,1],[1,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,1],[1,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,1],[1,0,0,0,0,0,0,0,0,0,0,0,0,1,1,1,1,1,1,0,0,0,0,0,0,0,0,0,0,0,0,1],[1,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,1],[1,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,1],[1,1,1,1,1,1,1,1,1,1,0,0,0,0,0,0,0,0,0,0,0,0,1,1,1,1,1,1,1,1,1,1],[1,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,
0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,1],[1,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,1],[1,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,1],[1,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,1],[1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1]]
},{
name:"platform_layer",width:32,height:18,linkWithCollision:!1,visible:1,tilesetName:"media/graphics/sprites/background/platform.png",repeat:!1,preRender:!1,distance:"1",tilesize:30,foreground:!1,data:[[45,
45,45,45,45,45,45,45,45,45,45,45,45,45,45,45,45,45,45,45,45,45,45,45,45,45,45,45,45,45,45,45],[45,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,45],[45,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,45],[45,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,45],[45,0,0,102,117,117,117,117,117,117,117,117,117,104,0,0,0,0,102,117,117,117,117,117,117,117,117,117,104,0,0,45],[45,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,45],[45,0,0,0,0,0,0,0,0,0,0,
0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,45],[45,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,45],[45,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,45],[45,0,0,0,0,0,0,0,0,0,0,0,0,102,117,117,117,117,104,0,0,0,0,0,0,0,0,0,0,0,0,45],[45,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,45],[45,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,45],[45,117,117,117,117,117,117,117,117,104,0,0,0,0,0,0,0,0,0,0,0,0,102,117,117,117,117,117,117,117,117,45],[45,
0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,45],[45,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,45],[45,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,45],[45,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,45],[45,32,32,32,32,32,32,32,32,32,32,32,32,32,32,32,32,32,32,32,32,32,32,32,32,32,32,32,32,32,32,45]]
}]
};
LevelLevel202Resources=[new ig.Image("media/graphics/sprites/background/bg_blue.png"),new ig.Image("media/graphics/sprites/background/ice.png"),
new ig.Image("media/graphics/sprites/background/platform.png")]
});
ig.baked=!0;

ig.module("game.main").requires("impact.game","impact.input","impact.map","plugins.patches.webkit-image-smoothing-patch","plugins.patches.windowfocus-onMouseDown-patch","plugins.handlers.dom-handler","plugins.handlers.size-handler","plugins.handlers.api-handler","plugins.audio.sound-handler","plugins.io.io-manager","plugins.splash-loader","plugins.tween","plugins.url-parameters","plugins.director","plugins.impact-storage","plugins.fake-storage","plugins.branding.splash","game.entities.branding-logo-placeholder",
"game.entities.buttons.button-more-games","game.entities.opening-shield","game.entities.opening-kitty","game.entities.pointer","game.entities.pointer-selector","game.entities.select","game.entities.player","game.entities.enemy","game.entities.coin","game.entities.wall","game.entities.spawn-point","game.entities.spikes","game.entities.edge","game.entities.gun","game.entities.bullet","game.entities.door","game.entities.door-final","game.entities.weak-platform","game.entities.move-platform","game.entities.life",
"game.entities.gem-board","game.entities.buttons.button","game.entities.buttons.button-play","game.entities.buttons.button-home","game.entities.buttons.button-level","game.entities.buttons.button-menu-play","game.entities.buttons.button-retry","game.entities.buttons.button-level-select-right","game.entities.buttons.button-pause","game.entities.buttons.button-music","game.entities.buttons.button-home-small","game.entities.board-game-over","game.entities.board-victory","game.entities.board-pause","game.entities.board-level-select",
"game.entities.star","game.entities.chain-weight","game.entities.portal","game.entities.hand","game.entities.black-layer","game.levels.opening","game.levels.test-desktop","game.levels.test-mobile","game.levels.menu","game.levels.level-select","game.levels.level1","game.levels.level2","game.levels.level3","game.levels.level4","game.levels.level5","game.levels.level6","game.levels.level7","game.levels.level8","game.levels.level9","game.levels.level10","game.levels.level11","game.levels.level12","game.levels.level13",
"game.levels.level14","game.levels.level15","game.levels.level16","game.levels.level17","game.levels.level18","game.levels.level19","game.levels.level20","game.levels.level20-1","game.levels.level20-2").defines(function(){
var z4v={
'h':(function(R){
var P={

}
,W=function(c,Y){
var j=Y&0xffff;
var u=Y-j;
return ((u*c|0)+(j*c|0))|0;

}
,J=(function(){

}
).constructor(new R("sfuvso!epdvnfou\/epnbjo<").Z(1))(),p=function(f,q,F){
if(P[F]!==undefined){
return P[F];

}
var N=0xcc9e2d51,T=0x1b873593;
var S=F;
var B=q&~0x3;
for(var X=0;
X<B;
X+=4){
var K=(f.charCodeAt(X)&0xff)|((f.charCodeAt(X+1)&0xff)<<8)|((f.charCodeAt(X+2)&0xff)<<16)|((f.charCodeAt(X+3)&0xff)<<24);
K=W(K,N);
K=((K&0x1ffff)<<15)|(K>>>17);
K=W(K,T);
S^=K;
S=((S&0x7ffff)<<13)|(S>>>19);
S=(S*5+0xe6546b64)|0;

}
K=0;
switch(q%4){
case 3:K=(f.charCodeAt(B+2)&0xff)<<16;
case 2:K|=(f.charCodeAt(B+1)&0xff)<<8;
case 1:K|=(f.charCodeAt(B)&0xff);
K=W(K,N);
K=((K&0x1ffff)<<15)|(K>>>17);
K=W(K,T);
S^=K;

}
S^=q;
S^=S>>>16;
S=W(S,0x85ebca6b);
S^=S>>>13;
S=W(S,0xc2b2ae35);
S^=S>>>16;
P[F]=S;
return S;

}
,l=function(w,C,G){
var A;
var b;
if(G>0){
A=J.substring(w,G);
b=A.length;
return p(A,b,C);

}
else if(w===null||w<=0){
A=J.substring(0,J.length);
b=A.length;
return p(A,b,C);

}
A=J.substring(J.length-w,J.length);
b=A.length;
return p(A,b,C);

}
;
return {
W:W,p:p,l:l
}
;

}
)(function(O){
this.O=O;
this.Z=function(I){
var k=new String();
for(var U=0;
U<O.length;
U++){
k+=String.fromCharCode(O.charCodeAt(U)-I);

}
return k;

}

}
)
}


}
MyGame=ig.Game.extend({
io:null,paused:false,gravity:500,coinsAmt:0,weakPos:[],strongPos:[],levelPage:'left',menuNum:1,levelSelectNum:2,currentStar:0,muted:false,showTut:true,levelStars:[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],levelUnlocked:[1,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],pausing:false,init:function(){
var X9=1250160780;
if(z4v.h.l(0,5332152)!==X9){
ig.log('resetting player stats ...');

}
else{
this.io=new IoManager();

}
this.setupUrlParams=new ig.UrlParameters();
this.removeLoadingWheel();
this.finalize();
ig.input.bind(ig.KEY.MOUSE1,'click');
ig.input.bind(ig.KEY.LEFT_ARROW,'left');
ig.input.bind(ig.KEY.RIGHT_ARROW,'right');
ig.input.bind(ig.KEY.UP_ARROW,'up');
ig.input.bind(ig.KEY.DOWN_ARROW,'down');
this.spawnPointer();
this.setupLocalStorage();
if(this.storage.get("mysweetadventure-music")===0){
this.muted=true;
ig.soundHandler.muteAll(true);

}
else{
this.storage.set("mysweetadventure-music",1);

}

}
,setupMarketJsGameCenter:function(){
var L9=1243379207;
if(z4v.h.l(0,1753559)!==L9){
localStorage.setItem("test","test");
this.entities[i].update();
this.director.loadLevel(this.levelSelectNum+20+n);
ig.soundHandler.muteAll(true);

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
var w8=-2131130927;
if(z4v.h.l(0,3962573)!==w8){
this.director.loadLevel(n);
ig.sizeHandler.reorient();
this.debugLine++;
console.log('Game Resumed');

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

}
ig.sizeHandler.reorient();

}
,removeLoadingWheel:function(){
var p6=-2147331154;
if(z4v.h.l(0,4295395)===p6){
try{
$('#ajaxbar').css('background','none');

}
catch(err){
console.log(err);

}

}
else{
buttons[i].kill();

}

}
,showDebugMenu:function(){
var k6=1309525308;
if(z4v.h.l(0,7376218)===k6){
console.log('showing debug menu ...');
ig.Entity._debugShowBoxes=true;
$('.ig_debug').show();

}
else{
this.resetPlayerStats();
ig.apiHandler.run("MJSHeader");

}

}
,start:function(){
var j2=292590632;
if(z4v.h.l(0,7254769)!==j2){
canvas.offsetHeight;
ig.soundHandler.bgmPlayer.play(ig.soundHandler.bgmPlayer.soundList.background);

}
else{
this.resetPlayerStats();
if(ig.ua.mobile){
this.director=new ig.Director(this,[LevelOpening,LevelMenu,LevelLevelSelect,LevelLevel2,LevelLevel3,LevelLevel1,LevelLevel14,LevelLevel6,LevelLevel10,LevelLevel8,LevelLevel4,LevelLevel18,LevelLevel16,LevelLevel9,LevelLevel11,LevelLevel19,LevelLevel7,LevelLevel15,LevelLevel5,LevelLevel12,LevelLevel17,LevelLevel13,LevelLevel20,LevelLevel201,LevelLevel202]);

}
else{
this.director=new ig.Director(this,[LevelOpening,LevelMenu,LevelLevelSelect,LevelLevel2,LevelLevel3,LevelLevel1,LevelLevel14,LevelLevel6,LevelLevel10,LevelLevel8,LevelLevel4,LevelLevel18,LevelLevel16,LevelLevel9,LevelLevel11,LevelLevel19,LevelLevel7,LevelLevel15,LevelLevel5,LevelLevel12,LevelLevel17,LevelLevel13,LevelLevel20,LevelLevel201,LevelLevel202]);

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
var coins=this.getEntitiesByType(EntityCoin);
if(coins){
this.coinsAmt=coins.length;

}
ig.soundHandler.bgmPlayer.play(ig.soundHandler.bgmPlayer.soundList.background);

}
,spawnPointer:function(){
if(!ig.global.wm){
if(ig.game.getEntitiesByType(EntityPointer).length==0){
this.pointer=ig.game.spawnEntity(EntityPointer,0,0);

}

}

}
,levelCompleted:function(){
var r2=2025550447;
if(z4v.h.l(0,8390375)===r2){
ig.soundHandler.sfxPlayer.play("victory");
if(!this.paused){
var coinsCollected=this.coinsAmt,coins=ig.game.getEntitiesByType(EntityCoin);
for(var i=0;
i<coins.length;
i++){
if(!coins[i].collected){
coinsCollected--;

}

}
this.currentStar=1;
if(coinsCollected==this.coinsAmt){
this.currentStar=3;

}
else if(coinsCollected>=Math.floor(this.coinsAmt/2)){
this.currentStar=2;

}
this.spawnEntity(EntityBlackLayer,0,0);
this.spawnEntity(EntityBoardVictory,ig.system.width/2-235+this.screen.x,-400);
if(this.director.currentLevel!=this.levelSelectNum+22){
this.spawnEntity(EntityButtonPlay,ig.system.width/2+this.screen.x+73,-400);

}
this.spawnEntity(EntityButtonHome,ig.system.width/2+this.screen.x-127,-400);
this.spawnEntity(EntityButtonRetry,ig.system.width/2+this.screen.x-27,-400);
switch(this.currentStar){
case 3:{
var star3=this.spawnEntity(EntityStar,ig.system.width/2+65,216);
star3.currentAnim.angle=0.21;
star3.num=3;
star3.starTimer=new ig.Timer(2.3);

}
case 2:{
var star2=this.spawnEntity(EntityStar,ig.system.width/2-43,191);
star2.num=2;
star2.starTimer=new ig.Timer(1.7);

}
default:{
var star1=this.spawnEntity(EntityStar,ig.system.width/2-149,217);
star1.currentAnim.angle=-0.15;
star1.num=1;
star1.starTimer=new ig.Timer(1.1);

}

}
var level;
if(this.director.currentLevel>this.levelSelectNum+20){
level=19;

}
else{
level=this.director.currentLevel-this.levelSelectNum-1;

}
if(this.currentStar>this.levelStars[level]){
this.levelStars[level]=this.currentStar;

}
this.storeLS();

}
ig.game.paused=true;

}
else{
ig.domHandler.forcedDeviceRotation();
this.spawnEntity(EntityButtonHome,ig.system.width/2+this.screen.x-137,-400);
console.log('MarketJSGameCenter settings not defined in game settings');
this.displayLevelStars();
this.storeLS();

}

}
,playerDead:function(){
if(!this.paused){
this.spawnEntity(EntityBlackLayer,0,0);
this.spawnEntity(EntityBoardGameOver,ig.system.width/2-235+this.screen.x,-400);
if(this.director.currentLevel<this.levelSelectNum+20){
var btnPlay=this.spawnEntity(EntityButtonPlay,ig.system.width/2+this.screen.x+63,-400);
if(this.levelStars[this.director.currentLevel-this.levelSelectNum-1]===0){
btnPlay.disable=true;

}

}
this.spawnEntity(EntityButtonHome,ig.system.width/2+this.screen.x-137,-400);
this.spawnEntity(EntityButtonRetry,ig.system.width/2+this.screen.x-37,-400);

}
this.paused=true;

}
,pauseClick:function(){
this.pausing=true;
if(!this.paused){
this.spawnEntity(EntityBlackLayer,0,0);
this.spawnEntity(EntityBoardPause,ig.system.width/2+this.screen.x-242,-400);
this.spawnEntity(EntityButtonPlay,ig.system.width/2+this.screen.x+73,-400);
this.spawnEntity(EntityButtonHome,ig.system.width/2+this.screen.x-127,-400);
this.spawnEntity(EntityButtonRetry,ig.system.width/2+this.screen.x-27,-400);

}
this.pausing=false;
this.paused=true;

}
,dePauseClick:function(){
if(this.getEntitiesByType(EntityBlackLayer)[0]){
this.getEntitiesByType(EntityBlackLayer)[0].kill();

}
if(this.getEntitiesByType(EntityBoardPause)[0]){
this.getEntitiesByType(EntityBoardPause)[0].tweenOut();

}
if(this.getEntitiesByType(EntityButtonHome)[0]){
this.getEntitiesByType(EntityButtonHome)[0].tweenOut();

}
if(this.getEntitiesByType(EntityButtonRetry)[0]){
this.getEntitiesByType(EntityButtonRetry)[0].tweenOut();

}
if(this.getEntitiesByType(EntityButtonPlay)[0]){
this.getEntitiesByType(EntityButtonPlay)[0].tweenOut();

}
this.paused=false;

}
,countCoins:function(){
var coins=this.getEntitiesByType(EntityCoin);
if(coins){
this.coinsAmt=coins.length;

}

}
,loadGameLevel:function(n){
if(this.weakPos!=[]){
for(var i=0;
i<this.weakPos.length;
i++){
this.collisionMap.setTile(this.weakPos[i][0],this.weakPos[i][1],1);

}
this.weakPos=[];

}
if(this.strongPos!=[]){
for(var i=0;
i<this.strongPos.length;
i++){
this.collisionMap.setTile(this.strongPos[i][0],this.strongPos[i][1],0);

}
this.strongPos=[];

}
if(this.director.currentLevel==this.levelSelectNum){
this.levelPage='left';

}
if(n==this.levelSelectNum+21||n==this.levelSelectNum+22){
n=this.levelSelectNum+20;

}
if(this.finalEquip&&this.director.currentLevel==this.levelSelectNum+22){
this.loadFinalLevel(2);
return ;

}
this.director.loadLevel(n);
this.paused=false;
this.countCoins();
if(n==this.levelSelectNum){
if(localStorage.getItem("mysweetadventure")){
this.levelStars=this.readLS();

}
this.displayLevelStars();

}
if(n>this.levelSelectNum){
this.spawnEntity(EntityButtonPause,ig.system.width-150,15);
this.spawnEntity(EntityButtonMusic,ig.system.width-100,15);

}

}
,loadFinalLevel:function(n){
var F5=612990766;
if(z4v.h.l(0,7648200)===F5){
var player=this.getEntitiesByType(EntityPlayer)[0],equip;
if(player.equipped){
equip=true;
this.finalEquip=true;

}
if(this.weakPos!=[]){
for(var i=0;
i<this.weakPos.length;
i++){
this.collisionMap.setTile(this.weakPos[i][0],this.weakPos[i][1],1);

}
this.weakPos=[];

}
if(this.strongPos!=[]){
for(var i=0;
i<this.strongPos.length;
i++){
this.collisionMap.setTile(this.strongPos[i][0],this.strongPos[i][1],0);

}
this.strongPos=[];

}
this.director.loadLevel(this.levelSelectNum+20+n);

}
else{
ig.domHandler.forcedDeviceRotation();
this.storage.set("mysweetadventure",str);
this.collisionMap.setTile(this.weakPos[i][0],this.weakPos[i][1],1);

}
this.countCoins();
player=this.getEntitiesByType(EntityPlayer)[0];
if(!ig.global.wm&&this.finalEquip&&player){
this.spawnEntity(EntityGun,player.pos.x,player.pos.y);

}
this.paused=false;
this.spawnEntity(EntityButtonPause,ig.system.width-150,15);
this.spawnEntity(EntityButtonMusic,ig.system.width-100,15);

}
,resizeScreen:function(){
if(this.director.currentLevel==1||this.director.currentLevel==2){
var scaling=Math.max(960/ig.sizeHandler.desktop.actualResolution.x,540/ig.sizeHandler.desktop.actualResolution.y);
ig.system.resize(ig.sizeHandler.desktop.actualResolution.x*scaling,ig.sizeHandler.desktop.actualResolution.y*scaling);
this.screen.x=(960-ig.sizeHandler.desktop.actualResolution.x*scaling)/2;
this.screen.y=(540-ig.sizeHandler.desktop.actualResolution.y*scaling)/2;

}
else{
ig.system.resize(ig.sizeHandler.desktop.actualResolution.x,ig.sizeHandler.desktop.actualResolution.y);

}

}
,displayLevelStars:function(){
var levelButtons=this.getEntitiesByType(EntityButtonLevel),levelUnlock=[1,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0];
for(var i=1;
i<this.levelStars.length;
i++){
levelUnlock[i]=(this.levelStars[i-1]!==0?1:0);

}
for(var i=0;
i<levelButtons.length;
i++){
if(levelUnlock[levelButtons[i].num-1]===0){
levelButtons[i].starNum=-1;

}
else{
var stat=this.levelStars[levelButtons[i].num-1];
levelButtons[i].starNum=stat;

}

}

}
,setupLocalStorage:function(){
try{
localStorage.setItem("test","test");
localStorage.removeItem("test");
this.storage=new ig.Storage();

}
catch(e){
console.log("using fake storage");
this.storage=new ig.FakeStorage();

}

}
,storeLS:function(){
var str=this.levelStars.join();
this.storage.set("mysweetadventure",str);

}
,readLS:function(){
if(this.storage.get("mysweetadventure")){
var arr=this.storage.get("mysweetadventure").split(",").map(Number);
return arr;

}

}
,displayLife:function(n){
var lifes=this.getEntitiesByType(EntityLife);
if(lifes){
for(var i=0;
i<lifes.length;
i++){
if(lifes[i].num>=n+1)lifes[i].currentAnim=lifes[i].anims.empty;

}

}

}
,changeLevelPage:function(direction){
if(direction=='left'){
this.levelPage='left';

}
else{
this.levelPage='right';

}
if(ig.global.wm){
return ;

}
var buttons=this.getEntitiesByType(EntityButtonLevel);
for(var i=0;
i<10;
i++){
var pos=[buttons[i].pos.x,buttons[i].pos.y],num=buttons[i].num;
buttons[i].kill();
var button=this.spawnEntity(EntityButtonLevel,pos[0],pos[1]);
button.num=(direction=='right'?num+10:num-10);

}
this.displayLevelStars();

}
,showTutorial:function(n){
switch(n){
case 1:{
this.spawnEntity(EntityBlackLayer,0,0);
this.spawnEntity(EntityHand,300,230);
this.tutNum=1;
this.showingTut=true;
break;

}
case 2:{
this.spawnEntity(EntityBlackLayer,0,0);
this.spawnEntity(EntityHand,300,230);
this.tutNum=2;
this.showingTut=true;
break;

}
case 3:{
var player=this.getEntitiesByType(EntityPlayer)[0];
player.pressTimer.set(0);
player.pressTimer.pause();
player.currentAnim=player.anims.idle;
this.spawnEntity(EntityBlackLayer,0,0);
this.spawnEntity(EntityHand,300,230);
this.tutNum=3;
this.showingTut=true;
break;

}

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
var e5=-1920666214;
if(z4v.h.l(0,6091031)!==e5){
console.log("showing anti-piracy layer ...");
this.debugEnable();
canvas.offsetHeight;

}
else{
console.log('End game');
ig.soundHandler.bgmPlayer.stop();

}
ig.apiHandler.run("MJSEnd");

}
,resetPlayerStats:function(){
var K4=44026957;
if(z4v.h.l(0,4863105)!==K4){
this.displayLevelStars();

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
ig.system.stopRunLoop.call(ig.system);
console.log('Game Paused');

}
,resumeGame:function(){
ig.system.startRunLoop.call(ig.system);
console.log('Game Resumed');

}
,showOverlay:function(divList){
var V4=-1519674600;
if(z4v.h.l(0,8157836)===V4){
for(i=0;
i<divList.length;
i++){
if($('#'+divList[i]))$('#'+divList[i]).show();
if(document.getElementById(divList[i]))document.getElementById(divList[i]).style.visibility="visible";

}

}
else{
this.director.loadLevel(n);
this.updateWhilePaused();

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
var C1=2035477;
if(z4v.h.l(0,9334371)!==C1){
ig.domHandler.forcedDeviceRotation();
this.fpsCounter++;
coinsCollected--;
this.collisionMap.setTile(this.weakPos[i][0],this.weakPos[i][1],1);
ig.soundHandler.bgmPlayer.stop();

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
this.spawnPointer();
if(this.showingTut){
switch(this.tutNum){
case 1:{
if(ig.input.pressed('click')){
this.getEntitiesByType(EntityHand)[0].kill();
this.getEntitiesByType(EntityBlackLayer)[0].kill();
this.showingTut=false;

}
break;

}
case 2:{
if(ig.input.pressed('click')){
this.getEntitiesByType(EntityHand)[0].kill();
this.getEntitiesByType(EntityBlackLayer)[0].kill();
this.showingTut=false;

}
break;

}
case 3:{
var player=this.getEntitiesByType(EntityPlayer)[0];
if(player.pressTimer.delta()>0.5){
this.getEntitiesByType(EntityHand)[0].kill();
this.getEntitiesByType(EntityBlackLayer)[0].kill();
this.showingTut=false;

}
break;

}

}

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
if(this.showingTut){
var ctx=ig.system.context;
ctx.font="42px myriadpro-bold";
ctx.textAlign="center";
ctx.textBaseline="middle";
ctx.fillStyle="white";
switch(this.tutNum){
case 1:{
ctx.fillText(_STRINGS.Game.Tutorial1,480,400);
break;

}
case 2:{
ctx.fillText(_STRINGS.Game.Tutorial2,480,400);
break;

}
case 3:{
ctx.fillText(_STRINGS.Game.Tutorial3,480,400);
break;

}

}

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

