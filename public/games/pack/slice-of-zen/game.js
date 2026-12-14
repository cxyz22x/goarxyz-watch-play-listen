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
SelectPlayer:"Select Player",Win:"You win!",Lose:"You lose!",Score:"Score",Timeup:"Too late! Find a faster way",Tutorial:{
1:"Remove the objects by slicing it over the target",
2:"Your slicing target",3:"Percentage removed",4:"You have only<br> three chances"
}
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
function d(b,ga,d){
if(d===c&&1===b.nodeType)if(d="data-"+ga.replace(tb,"-$1").toLowerCase(),d=b.getAttribute(d),"string"==typeof d){
try{
d="true"===d?!0:"false"===d?!1:"null"===d?null:+d+""===d?+d:ub.test(d)?l.parseJSON(d):d
}catch(j){

}l.data(b,ga,d)
}else d=c;
return d
}function e(b){
for(var c in b)if(!("data"===c&&l.isEmptyObject(b[c]))&&"toJSON"!==c)return!1;
return!0
}function f(){
return!1
}function g(){
return!0
}function s(b){
return!b||!b.parentNode||11===b.parentNode.nodeType
}function m(b,
c){
do b=b[c];
while(b&&1!==b.nodeType);
return b
}function t(b,c,d){
c=c||0;
if(l.isFunction(c))return l.grep(b,function(b,R){
return!!c.call(b,R,b)===d
});
if(c.nodeType)return l.grep(b,function(b){
return b===c===d
});
if("string"==typeof c){
var j=l.grep(b,function(b){
return 1===b.nodeType
});
if(Mc.test(c))return l.filter(c,j,!d);
c=l.filter(c,j)
}return l.grep(b,function(b){
return 0<=l.inArray(b,c)===d
})
}function x(b){
var c=ic.split("|");
b=b.createDocumentFragment();
if(b.createElement)for(;
c.length;
)b.createElement(c.pop());

return b
}function y(b,c){
if(1===c.nodeType&&l.hasData(b)){
var d,j,q;
j=l._data(b);
var e=l._data(c,j),n=j.events;
if(n)for(d in delete e.handle,e.events={

},n){
j=0;
for(q=n[d].length;
j<q;
j++)l.event.add(c,d,n[d][j])
}e.data&&(e.data=l.extend({

},e.data))
}
}function v(b,c){
var d;
1===c.nodeType&&(c.clearAttributes&&c.clearAttributes(),c.mergeAttributes&&c.mergeAttributes(b),d=c.nodeName.toLowerCase(),"object"===d?(c.parentNode&&(c.outerHTML=b.outerHTML),l.support.html5Clone&&b.innerHTML&&!l.trim(c.innerHTML)&&
(c.innerHTML=b.innerHTML)):"input"===d&&jc.test(b.type)?(c.defaultChecked=c.checked=b.checked,c.value!==b.value&&(c.value=b.value)):"option"===d?c.selected=b.defaultSelected:"input"===d||"textarea"===d?c.defaultValue=b.defaultValue:"script"===d&&c.text!==b.text&&(c.text=b.text),c.removeAttribute(l.expando))
}function z(b){
return"undefined"!=typeof b.getElementsByTagName?b.getElementsByTagName("*"):"undefined"!=typeof b.querySelectorAll?b.querySelectorAll("*"):[]
}function A(b){
jc.test(b.type)&&(b.defaultChecked=
b.checked)
}function E(b,c){
if(c in b)return c;
for(var d=c.charAt(0).toUpperCase()+c.slice(1),l=c,j=kc.length;
j--;
)if(c=kc[j]+d,c in b)return c;
return l
}function H(b,c){
return b=c||b,"none"===l.css(b,"display")||!l.contains(b.ownerDocument,b)
}function r(b,c){
for(var d,j,q=[],e=0,n=b.length;
e<n;
e++)d=b[e],d.style&&(q[e]=l._data(d,"olddisplay"),c?(!q[e]&&"none"===d.style.display&&(d.style.display=""),""===d.style.display&&H(d)&&(q[e]=l._data(d,"olddisplay",L(d.nodeName)))):(j=ia(d,"display"),!q[e]&&
"none"!==j&&l._data(d,"olddisplay",j)));
for(e=0;
e<n;
e++)if(d=b[e],d.style&&(!c||"none"===d.style.display||""===d.style.display))d.style.display=c?q[e]||"":"none";
return b
}function J(b,c,d){
return(b=Nc.exec(c))?Math.max(0,b[1]-(d||0))+(b[2]||"px"):c
}function K(b,c,d,j){
c=d===(j?"border":"content")?4:"width"===c?1:0;
for(var q=0;
4>c;
c+=2)"margin"===d&&(q+=l.css(b,d+Ba[c],!0)),j?("content"===d&&(q-=parseFloat(ia(b,"padding"+Ba[c]))||0),"margin"!==d&&(q-=parseFloat(ia(b,"border"+Ba[c]+"Width"))||0)):(q+=
parseFloat(ia(b,"padding"+Ba[c]))||0,"padding"!==d&&(q+=parseFloat(ia(b,"border"+Ba[c]+"Width"))||0));
return q
}function P(b,c,d){
var j="width"===c?b.offsetWidth:b.offsetHeight,q=!0,e=l.support.boxSizing&&"border-box"===l.css(b,"boxSizing");
if(0>=j||null==j){
j=ia(b,c);
if(0>j||null==j)j=b.style[c];
if(vb.test(j))return j;
q=e&&(l.support.boxSizingReliable||j===b.style[c]);
j=parseFloat(j)||0
}return j+K(b,c,d||(e?"border":"content"),q)+"px"
}function L(b){
if(Ob[b])return Ob[b];
var c=l("<"+b+">").appendTo(I.body),
d=c.css("display");
c.remove();
if("none"===d||""===d){
Ja=I.body.appendChild(Ja||l.extend(I.createElement("iframe"),{
frameBorder:0,width:0,height:0
}));
if(!Ka||!Ja.createElement)Ka=(Ja.contentWindow||Ja.contentDocument).document,Ka.write("<!doctype html><html><body>"),Ka.close();
c=Ka.body.appendChild(Ka.createElement(b));
d=ia(c,"display");
I.body.removeChild(Ja)
}return Ob[b]=d,d
}function Q(b,c,d,j){
var q;
if(l.isArray(c))l.each(c,function(c,ga){
d||Oc.test(b)?j(b,ga):Q(b+"["+("object"==typeof ga?c:"")+
"]",ga,d,j)
});
else if(!d&&"object"===l.type(c))for(q in c)Q(b+"["+q+"]",c[q],d,j);
else j(b,c)
}function G(b){
return function(c,d){
"string"!=typeof c&&(d=c,c="*");
var j,q,e=c.toLowerCase().split(qa),n=0,p=e.length;
if(l.isFunction(d))for(;
n<p;
n++)j=e[n],(q=/^\+/.test(j))&&(j=j.substr(1)||"*"),j=b[j]=b[j]||[],j[q?"unshift":"push"](d)
}
}function V(b,d,l,j,q,e){
q=q||d.dataTypes[0];
e=e||{

};
e[q]=!0;
var n;
q=b[q];
for(var p=0,f=q?q.length:0,m=b===Pb;
p<f&&(m||!n);
p++)n=q[p](d,l,j),"string"==typeof n&&(!m||e[n]?
n=c:(d.dataTypes.unshift(n),n=V(b,d,l,j,n,e)));
return(m||!n)&&!e["*"]&&(n=V(b,d,l,j,"*",e)),n
}function N(b,d){
var j,q,e=l.ajaxSettings.flatOptions||{

};
for(j in d)d[j]!==c&&((e[j]?b:q||(q={

}))[j]=d[j]);
q&&l.extend(!0,b,q)
}function O(){
try{
return new b.XMLHttpRequest
}catch(c){

}
}function W(){
return setTimeout(function(){
wb=c
},0),wb=l.now()
}function S(b,c,d){
var j,q=0,e=xb.length,n=l.Deferred().always(function(){
delete p.elem
}),p=function(){
for(var c=wb||W(),c=Math.max(0,f.startTime+f.duration-c),d=1-
(c/f.duration||0),ga=0,l=f.tweens.length;
ga<l;
ga++)f.tweens[ga].run(d);
return n.notifyWith(b,[f,d,c]),1>d&&l?c:(n.resolveWith(b,[f]),!1)
},f=n.promise({
elem:b,props:l.extend({

},c),opts:l.extend(!0,{
specialEasing:{

}
},d),originalProperties:c,originalOptions:d,startTime:wb||W(),duration:d.duration,tweens:[],createTween:function(c,d){
var ga=l.Tween(b,f.opts,c,d,f.opts.specialEasing[c]||f.opts.easing);
return f.tweens.push(ga),ga
},stop:function(c){
for(var d=0,ga=c?f.tweens.length:0;
d<ga;
d++)f.tweens[d].run(1);

return c?n.resolveWith(b,[f,c]):n.rejectWith(b,[f,c]),this
}
});
c=f.props;
d=f.opts.specialEasing;
var m,r,C,g;
for(j in c)if(m=l.camelCase(j),r=d[m],C=c[j],l.isArray(C)&&(r=C[1],C=c[j]=C[0]),j!==m&&(c[m]=C,delete c[j]),(g=l.cssHooks[m])&&"expand"in g)for(j in C=g.expand(C),delete c[m],C)j in c||(c[j]=C[j],d[j]=r);
else d[m]=r;
for(;
q<e;
q++)if(j=xb[q].call(f,b,c,f.opts))return j;
var u=f;
l.each(c,function(b,c){
for(var R=($a[b]||[]).concat($a["*"]),d=0,ga=R.length;
d<ga&&!R[d].call(u,b,c);
d++);

});
return l.isFunction(f.opts.start)&&
f.opts.start.call(b,f),l.fx.timer(l.extend(p,{
anim:f,queue:f.opts.queue,elem:b
})),f.progress(f.opts.progress).done(f.opts.done,f.opts.complete).fail(f.opts.fail).always(f.opts.always)
}function p(b,c,d,l,j){
return new p.prototype.init(b,c,d,l,j)
}function u(b,c){
var d,l={
height:b
},j=0;
for(c=c?1:0;
4>j;
j+=2-c)d=Ba[j],l["margin"+d]=l["padding"+d]=b;
return c&&(l.opacity=l.width=b),l
}function D(b){
return l.isWindow(b)?b:9===b.nodeType?b.defaultView||b.parentWindow:!1
}var B,F,I=b.document,T=b.location,j=
b.navigator,n=b.jQuery,M=b.$,q=Array.prototype.push,C=Array.prototype.slice,Y=Array.prototype.indexOf,aa=Object.prototype.toString,Z=Object.prototype.hasOwnProperty,la=String.prototype.trim,l=function(b,c){
return new l.fn.init(b,c,B)
},ha=/[\-+]?(?:\d*\.|)\d+(?:[eE][\-+]?\d+|)/.source,da=/\S/,qa=/\s+/,yb=/^[\s\uFEFF\xA0]+|[\s\uFEFF\xA0]+$/g,ab=/^(?:[^#<]*(<[\w\W]+>)[^>]*$|#([\w\-]*)$)/,La=/^<(\w+)\s*\/?>(?:<\/\1>|)$/,zb=/^[\],:{

}\s]*$/,Ab=/(?:^|:|,)(?:\s*\[)+/g,bb=/\\(?:["\\\/bfnrt]|u[\da-fA-F]{
4
})/g,
cb=/"[^"\\\r\n]*"|true|false|null|-?(?:\d\d*\.|)\d+(?:[eE][\-+]?\d+|)/g,db=/^-ms-/,Bb=/-([\da-z])/gi,eb=function(b,c){
return(c+"").toUpperCase()
},Ca=function(){
I.addEventListener?(I.removeEventListener("DOMContentLoaded",Ca,!1),l.ready()):"complete"===I.readyState&&(I.detachEvent("onreadystatechange",Ca),l.ready())
},Ma={

};
l.fn=l.prototype={
constructor:l,init:function(b,d,j){
var q,e;
if(!b)return this;
if(b.nodeType)return this.context=this[0]=b,this.length=1,this;
if("string"==typeof b){
"<"===b.charAt(0)&&
">"===b.charAt(b.length-1)&&3<=b.length?q=[null,b,null]:q=ab.exec(b);
if(q&&(q[1]||!d)){
if(q[1])return d=d instanceof l?d[0]:d,e=d&&d.nodeType?d.ownerDocument||d:I,b=l.parseHTML(q[1],e,!0),La.test(q[1])&&l.isPlainObject(d)&&this.attr.call(b,d,!0),l.merge(this,b);
if((d=I.getElementById(q[2]))&&d.parentNode){
if(d.id!==q[2])return j.find(b);
this.length=1;
this[0]=d
}return this.context=I,this.selector=b,this
}return!d||d.jquery?(d||j).find(b):this.constructor(d).find(b)
}return l.isFunction(b)?j.ready(b):
(b.selector!==c&&(this.selector=b.selector,this.context=b.context),l.makeArray(b,this))
},selector:"",jquery:"1.8.2",length:0,size:function(){
return this.length
},toArray:function(){
return C.call(this)
},get:function(b){
return null==b?this.toArray():0>b?this[this.length+b]:this[b]
},pushStack:function(b,c,d){
b=l.merge(this.constructor(),b);
return b.prevObject=this,b.context=this.context,"find"===c?b.selector=this.selector+(this.selector?" ":"")+d:c&&(b.selector=this.selector+"."+c+"("+d+")"),b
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
return this.pushStack(l.map(this,function(c,d){
return b.call(c,d,c)
}))
},end:function(){
return this.prevObject||this.constructor(null)
},push:q,sort:[].sort,splice:[].splice
};

l.fn.init.prototype=l.fn;
l.extend=l.fn.extend=function(){
var b,d,j,q,e,n,p=arguments[0]||{

},f=1,m=arguments.length,C=!1;
"boolean"==typeof p&&(C=p,p=arguments[1]||{

},f=2);
"object"!=typeof p&&!l.isFunction(p)&&(p={

});
for(m===f&&(p=this,--f);
f<m;
f++)if(null!=(b=arguments[f]))for(d in b)j=p[d],q=b[d],p!==q&&(C&&q&&(l.isPlainObject(q)||(e=l.isArray(q)))?(e?(e=!1,n=j&&l.isArray(j)?j:[]):n=j&&l.isPlainObject(j)?j:{

},p[d]=l.extend(C,n,q)):q!==c&&(p[d]=q));
return p
};
l.extend({
noConflict:function(c){
return b.$===
l&&(b.$=M),c&&b.jQuery===l&&(b.jQuery=n),l
},isReady:!1,readyWait:1,holdReady:function(b){
b?l.readyWait++:l.ready(!0)
},ready:function(b){
if(!(!0===b?--l.readyWait:l.isReady)){
if(!I.body)return setTimeout(l.ready,1);
l.isReady=!0;
!0!==b&&0<--l.readyWait||(F.resolveWith(I,[l]),l.fn.trigger&&l(I).trigger("ready").off("ready"))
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
return null==b?String(b):Ma[aa.call(b)]||"object"
},isPlainObject:function(b){
if(!b||"object"!==l.type(b)||b.nodeType||l.isWindow(b))return!1;
try{
if(b.constructor&&!Z.call(b,"constructor")&&!Z.call(b.constructor.prototype,"isPrototypeOf"))return!1
}catch(d){
return!1
}for(var j in b);
return j===c||Z.call(b,j)
},isEmptyObject:function(b){
for(var c in b)return!1;
return!0
},error:function(b){
throw Error(b);

},parseHTML:function(b,c,d){
var j;
return!b||"string"!=typeof b?null:("boolean"==
typeof c&&(d=c,c=0),c=c||I,(j=La.exec(b))?[c.createElement(j[1])]:(j=l.buildFragment([b],c,d?null:[]),l.merge([],(j.cacheable?l.clone(j.fragment):j.fragment).childNodes)))
},parseJSON:function(c){
if(!c||"string"!=typeof c)return null;
c=l.trim(c);
if(b.JSON&&b.JSON.parse)return b.JSON.parse(c);
if(zb.test(c.replace(bb,"@").replace(cb,"]").replace(Ab,"")))return(new Function("return "+c))();
l.error("Invalid JSON: "+c)
},parseXML:function(R){
var d,j;
if(!R||"string"!=typeof R)return null;
try{
b.DOMParser?
(j=new DOMParser,d=j.parseFromString(R,"text/xml")):(d=new ActiveXObject("Microsoft.XMLDOM"),d.async="false",d.loadXML(R))
}catch(q){
d=c
}return(!d||!d.documentElement||d.getElementsByTagName("parsererror").length)&&l.error("Invalid XML: "+R),d
},noop:function(){

},globalEval:function(c){
c&&da.test(c)&&(b.execScript||function(c){
b.eval.call(b,c)
})(c)
},camelCase:function(b){
return b.replace(db,"ms-").replace(Bb,eb)
},nodeName:function(b,c){
return b.nodeName&&b.nodeName.toLowerCase()===c.toLowerCase()
},
each:function(b,d,j){
var q,e=0,n=b.length,p=n===c||l.isFunction(b);
if(j)if(p)for(q in b){
if(!1===d.apply(b[q],j))break
}else for(;
e<n&&!1!==d.apply(b[e++],j);
);
else if(p)for(q in b){
if(!1===d.call(b[q],q,b[q]))break
}else for(;
e<n&&!1!==d.call(b[e],e,b[e++]);
);
return b
},trim:la&&!la.call("\ufeff\u00a0")?function(b){
return null==b?"":la.call(b)
}:function(b){
return null==b?"":(b+"").replace(yb,"")
},makeArray:function(b,c){
var d,j=c||[];
return null!=b&&(d=l.type(b),null==b.length||"string"===d||"function"===
d||"regexp"===d||l.isWindow(b)?q.call(j,b):l.merge(j,b)),j
},inArray:function(b,c,d){
var j;
if(c){
if(Y)return Y.call(c,b,d);
j=c.length;
for(d=d?0>d?Math.max(0,j+d):d:0;
d<j;
d++)if(d in c&&c[d]===b)return d
}return-1
},merge:function(b,d){
var j=d.length,l=b.length,q=0;
if("number"==typeof j)for(;
q<j;
q++)b[l++]=d[q];
else for(;
d[q]!==c;
)b[l++]=d[q++];
return b.length=l,b
},grep:function(b,c,d){
var j,l=[],q=0,e=b.length;
for(d=!!d;
q<e;
q++)j=!!c(b[q],q),d!==j&&l.push(b[q]);
return l
},map:function(b,d,j){
var q,e,
n=[],p=0,f=b.length;
if(b instanceof l||f!==c&&"number"==typeof f&&(0<f&&b[0]&&b[f-1]||0===f||l.isArray(b)))for(;
p<f;
p++)q=d(b[p],p,j),null!=q&&(n[n.length]=q);
else for(e in b)q=d(b[e],e,j),null!=q&&(n[n.length]=q);
return n.concat.apply([],n)
},guid:1,proxy:function(b,d){
var j,q,e;
return"string"==typeof d&&(j=b[d],d=b,b=j),l.isFunction(b)?(q=C.call(arguments,2),e=function(){
return b.apply(d,q.concat(C.call(arguments)))
},e.guid=b.guid=b.guid||l.guid++,e):c
},access:function(b,d,j,q,e,n,p){
var f,m=null==
j,C=0,r=b.length;
if(j&&"object"==typeof j){
for(C in j)l.access(b,d,C,j[C],1,n,q);
e=1
}else if(q!==c){
f=p===c&&l.isFunction(q);
m&&(f?(f=d,d=function(b,c,R){
return f.call(l(b),R)
}):(d.call(b,q),d=null));
if(d)for(;
C<r;
C++)d(b[C],j,f?q.call(b[C],C,d(b[C],j)):q,p);
e=1
}return e?b:m?d.call(b):r?d(b[0],j):n
},now:function(){
return(new Date).getTime()
}
});
l.ready.promise=function(c){
if(!F)if(F=l.Deferred(),"complete"===I.readyState)setTimeout(l.ready,1);
else if(I.addEventListener)I.addEventListener("DOMContentLoaded",
Ca,!1),b.addEventListener("load",l.ready,!1);
else{
I.attachEvent("onreadystatechange",Ca);
b.attachEvent("onload",l.ready);
var d=!1;
try{
d=null==b.frameElement&&I.documentElement
}catch(j){

}d&&d.doScroll&&function Lc(){
if(!l.isReady){
try{
d.doScroll("left")
}catch(b){
return setTimeout(Lc,50)
}l.ready()
}
}()
}return F.promise(c)
};
l.each("Boolean Number String Function Array Date RegExp Object".split(" "),function(b,c){
Ma["[object "+c+"]"]=c.toLowerCase()
});
B=l(I);
var Na={

};
l.Callbacks=function(b){
var d;
if("string"==
typeof b){
if(!(d=Na[b])){
d=b;
var j=Na[d]={

};
d=(l.each(d.split(qa),function(b,c){
j[c]=!0
}),j)
}
}else d=l.extend({

},b);
b=d;
var q,e,n,p,f,C,m=[],r=!b.once&&[],g=function(c){
q=b.memory&&c;
e=!0;
C=p||0;
p=0;
f=m.length;
for(n=!0;
m&&C<f;
C++)if(!1===m[C].apply(c[0],c[1])&&b.stopOnFalse){
q=!1;
break
}n=!1;
m&&(r?r.length&&g(r.shift()):q?m=[]:u.disable())
},u={
add:function(){
if(m){
var c=m.length;
(function Pc(c){
l.each(c,function(c,d){
var j=l.type(d);
"function"===j&&(!b.unique||!u.has(d))?m.push(d):d&&d.length&&"string"!==
j&&Pc(d)
})
})(arguments);
n?f=m.length:q&&(p=c,g(q))
}return this
},remove:function(){
return m&&l.each(arguments,function(b,c){
for(var R;
-1<(R=l.inArray(c,m,R));
)m.splice(R,1),n&&(R<=f&&f--,R<=C&&C--)
}),this
},has:function(b){
return-1<l.inArray(b,m)
},empty:function(){
return m=[],this
},disable:function(){
return m=r=q=c,this
},disabled:function(){
return!m
},lock:function(){
return r=c,q||u.disable(),this
},locked:function(){
return!r
},fireWith:function(b,c){
return c=c||[],c=[b,c.slice?c.slice():c],m&&(!e||r)&&
(n?r.push(c):g(c)),this
},fire:function(){
return u.fireWith(this,arguments),this
},fired:function(){
return!!e
}
};
return u
};
l.extend({
Deferred:function(b){
var c=[["resolve","done",l.Callbacks("once memory"),"resolved"],["reject","fail",l.Callbacks("once memory"),"rejected"],["notify","progress",l.Callbacks("memory")]],d="pending",j={
state:function(){
return d
},always:function(){
return q.done(arguments).fail(arguments),this
},then:function(){
var b=arguments;
return l.Deferred(function(R){
l.each(c,function(c,
d){
var j=d[0],e=b[c];
q[d[1]](l.isFunction(e)?function(){
var b=e.apply(this,arguments);
b&&l.isFunction(b.promise)?b.promise().done(R.resolve).fail(R.reject).progress(R.notify):R[j+"With"](this===q?R:this,[b])
}:R[j])
});
b=null
}).promise()
},promise:function(b){
return null!=b?l.extend(b,j):j
}
},q={

};
return j.pipe=j.then,l.each(c,function(b,R){
var l=R[2],e=R[3];
j[R[1]]=l.add;
e&&l.add(function(){
d=e
},c[b^1][2].disable,c[2][2].lock);
q[R[0]]=l.fire;
q[R[0]+"With"]=l.fireWith
}),j.promise(q),b&&b.call(q,q),q
},
when:function(b){
var c=0,d=C.call(arguments),j=d.length,q=1!==j||b&&l.isFunction(b.promise)?j:0,e=1===q?b:l.Deferred(),n=function(b,c,R){
return function(d){
c[b]=this;
R[b]=1<arguments.length?C.call(arguments):d;
R===p?e.notifyWith(c,R):--q||e.resolveWith(c,R)
}
},p,f,m;
if(1<j){
p=Array(j);
f=Array(j);
for(m=Array(j);
c<j;
c++)d[c]&&l.isFunction(d[c].promise)?d[c].promise().done(n(c,m,d)).fail(e.reject).progress(n(c,f,p)):--q
}return q||e.resolveWith(m,d),e.promise()
}
});
var Cb=l,Oa,ca,Da,ra,wa,Ea,fa,sa,Fa,Pa,
ua,fb,X=I.createElement("div");
X.setAttribute("className","t");
X.innerHTML="  <link/><table></table><a href='/a'>a</a><input type='checkbox'/>";
Da=X.getElementsByTagName("*");
ra=X.getElementsByTagName("a")[0];
ra.style.cssText="top:1px;
float:left;
opacity:.5";
if(!Da||!Da.length)Oa={

};
else{
wa=I.createElement("select");
Ea=wa.appendChild(I.createElement("option"));
fa=X.getElementsByTagName("input")[0];
ca={
leadingWhitespace:3===X.firstChild.nodeType,tbody:!X.getElementsByTagName("tbody").length,htmlSerialize:!!X.getElementsByTagName("link").length,
style:/top/.test(ra.getAttribute("style")),hrefNormalized:"/a"===ra.getAttribute("href"),opacity:/^0.5/.test(ra.style.opacity),cssFloat:!!ra.style.cssFloat,checkOn:"on"===fa.value,optSelected:Ea.selected,getSetAttribute:"t"!==X.className,enctype:!!I.createElement("form").enctype,html5Clone:"<:nav></:nav>"!==I.createElement("nav").cloneNode(!0).outerHTML,boxModel:"CSS1Compat"===I.compatMode,submitBubbles:!0,changeBubbles:!0,focusinBubbles:!1,deleteExpando:!0,noCloneEvent:!0,inlineBlockNeedsLayout:!1,
shrinkWrapBlocks:!1,reliableMarginRight:!0,boxSizingReliable:!0,pixelPosition:!1
};
fa.checked=!0;
ca.noCloneChecked=fa.cloneNode(!0).checked;
wa.disabled=!0;
ca.optDisabled=!Ea.disabled;
try{
delete X.test
}catch(Qb){
ca.deleteExpando=!1
}!X.addEventListener&&X.attachEvent&&X.fireEvent&&(X.attachEvent("onclick",fb=function(){
ca.noCloneEvent=!1
}),X.cloneNode(!0).fireEvent("onclick"),X.detachEvent("onclick",fb));
fa=I.createElement("input");
fa.value="t";
fa.setAttribute("type","radio");
ca.radioValue="t"===fa.value;

fa.setAttribute("checked","checked");
fa.setAttribute("name","t");
X.appendChild(fa);
sa=I.createDocumentFragment();
sa.appendChild(X.lastChild);
ca.checkClone=sa.cloneNode(!0).cloneNode(!0).lastChild.checked;
ca.appendChecked=fa.checked;
sa.removeChild(fa);
sa.appendChild(X);
if(X.attachEvent)for(Pa in{
submit:!0,change:!0,focusin:!0
})Fa="on"+Pa,(ua=Fa in X)||(X.setAttribute(Fa,"return;
"),ua="function"==typeof X[Fa]),ca[Pa+"Bubbles"]=ua;
Oa=(l(function(){
var c,d,j,l,q=I.getElementsByTagName("body")[0];
q&&(c=
I.createElement("div"),c.style.cssText="visibility:hidden;
border:0;
width:0;
height:0;
position:static;
top:0;
margin-top:1px",q.insertBefore(c,q.firstChild),d=I.createElement("div"),c.appendChild(d),d.innerHTML="<table><tr><td></td><td>t</td></tr></table>",j=d.getElementsByTagName("td"),j[0].style.cssText="padding:0;
margin:0;
border:0;
display:none",ua=0===j[0].offsetHeight,j[0].style.display="",j[1].style.display="none",ca.reliableHiddenOffsets=ua&&0===j[0].offsetHeight,d.innerHTML="",d.style.cssText=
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
",ca.boxSizing=4===d.offsetWidth,ca.doesNotIncludeMarginInBodyOffset=1!==q.offsetTop,b.getComputedStyle&&(ca.pixelPosition="1%"!==(b.getComputedStyle(d,null)||{

}).top,ca.boxSizingReliable="4px"===(b.getComputedStyle(d,null)||{
width:"4px"
}).width,l=I.createElement("div"),l.style.cssText=d.style.cssText="padding:0;
margin:0;
border:0;
display:block;
overflow:hidden;
",
l.style.marginRight=l.style.width="0",d.style.width="1px",d.appendChild(l),ca.reliableMarginRight=!parseFloat((b.getComputedStyle(l,null)||{

}).marginRight)),"undefined"!=typeof d.style.zoom&&(d.innerHTML="",d.style.cssText="padding:0;
margin:0;
border:0;
display:block;
overflow:hidden;
width:1px;
padding:1px;
display:inline;
zoom:1",ca.inlineBlockNeedsLayout=3===d.offsetWidth,d.style.display="block",d.style.overflow="visible",d.innerHTML="<div></div>",d.firstChild.style.width="5px",ca.shrinkWrapBlocks=3!==
d.offsetWidth,c.style.zoom=1),q.removeChild(c))
}),sa.removeChild(X),Da=ra=wa=Ea=fa=sa=X=null,ca)
}Cb.support=Oa;
var ub=/(?:\{
[\s\S]*\
}|\[[\s\S]*\])$/,tb=/([A-Z])/g;
l.extend({
cache:{

},deletedIds:[],uuid:0,expando:"jQuery"+(l.fn.jquery+Math.random()).replace(/\D/g,""),noData:{
embed:!0,object:"clsid:D27CDB6E-AE6D-11cf-96B8-444553540000",applet:!0
},hasData:function(b){
return b=b.nodeType?l.cache[b[l.expando]]:b[l.expando],!!b&&!e(b)
},data:function(b,d,j,q){
if(l.acceptData(b)){
var e,n,p=l.expando,f="string"==
typeof d,m=b.nodeType,C=m?l.cache:b,r=m?b[p]:b[p]&&p;
if(r&&C[r]&&(q||C[r].data)||!(f&&j===c)){
r||(m?b[p]=r=l.deletedIds.pop()||l.guid++:r=p);
C[r]||(C[r]={

},m||(C[r].toJSON=l.noop));
if("object"==typeof d||"function"==typeof d)q?C[r]=l.extend(C[r],d):C[r].data=l.extend(C[r].data,d);
return e=C[r],q||(e.data||(e.data={

}),e=e.data),j!==c&&(e[l.camelCase(d)]=j),f?(n=e[d],null==n&&(n=e[l.camelCase(d)])):n=e,n
}
}
},removeData:function(b,c,d){
if(l.acceptData(b)){
var j,q,n,p=b.nodeType,f=p?l.cache:b,m=p?b[l.expando]:
l.expando;
if(f[m]){
if(c&&(j=d?f[m]:f[m].data)){
l.isArray(c)||(c in j?c=[c]:(c=l.camelCase(c),c in j?c=[c]:c=c.split(" ")));
q=0;
for(n=c.length;
q<n;
q++)delete j[c[q]];
if(!(d?e:l.isEmptyObject)(j))return
}if(d||!(delete f[m].data,!e(f[m])))p?l.cleanData([b],!0):l.support.deleteExpando||f!=f.window?delete f[m]:f[m]=null
}
}
},_data:function(b,c,d){
return l.data(b,c,d,!0)
},acceptData:function(b){
var c=b.nodeName&&l.noData[b.nodeName.toLowerCase()];
return!c||!0!==c&&b.getAttribute("classid")===c
}
});
l.fn.extend({
data:function(b,
j){
var q,e,n,p,f,m=this[0],C=0,r=null;
if(b===c){
if(this.length&&(r=l.data(m),1===m.nodeType&&!l._data(m,"parsedAttrs"))){
n=m.attributes;
for(f=n.length;
C<f;
C++)p=n[C].name,p.indexOf("data-")||(p=l.camelCase(p.substring(5)),d(m,p,r[p]));
l._data(m,"parsedAttrs",!0)
}return r
}return"object"==typeof b?this.each(function(){
l.data(this,b)
}):(q=b.split(".",2),q[1]=q[1]?"."+q[1]:"",e=q[1]+"!",l.access(this,function(j){
if(j===c)return r=this.triggerHandler("getData"+e,[q[0]]),r===c&&m&&(r=l.data(m,b),r=d(m,
b,r)),r===c&&q[1]?this.data(q[0]):r;
q[1]=j;
this.each(function(){
var c=l(this);
c.triggerHandler("setData"+e,q);
l.data(this,b,j);
c.triggerHandler("changeData"+e,q)
})
},null,j,1<arguments.length,null,!1))
},removeData:function(b){
return this.each(function(){
l.removeData(this,b)
})
}
});
l.extend({
queue:function(b,c,d){
var j;
if(b)return c=(c||"fx")+"queue",j=l._data(b,c),d&&(!j||l.isArray(d)?j=l._data(b,c,l.makeArray(d)):j.push(d)),j||[]
},dequeue:function(b,c){
c=c||"fx";
var d=l.queue(b,c),j=d.length,q=d.shift(),
e=l._queueHooks(b,c),n=function(){
l.dequeue(b,c)
};
"inprogress"===q&&(q=d.shift(),j--);
q&&("fx"===c&&d.unshift("inprogress"),delete e.stop,q.call(b,n,e));
!j&&e&&e.empty.fire()
},_queueHooks:function(b,c){
var d=c+"queueHooks";
return l._data(b,d)||l._data(b,d,{
empty:l.Callbacks("once memory").add(function(){
l.removeData(b,c+"queue",!0);
l.removeData(b,d,!0)
})
})
}
});
l.fn.extend({
queue:function(b,d){
var j=2;
return"string"!=typeof b&&(d=b,b="fx",j--),arguments.length<j?l.queue(this[0],b):d===c?this:this.each(function(){
var c=
l.queue(this,b,d);
l._queueHooks(this,b);
"fx"===b&&"inprogress"!==c[0]&&l.dequeue(this,b)
})
},dequeue:function(b){
return this.each(function(){
l.dequeue(this,b)
})
},delay:function(b,c){
return b=l.fx?l.fx.speeds[b]||b:b,c=c||"fx",this.queue(c,function(c,d){
var j=setTimeout(c,b);
d.stop=function(){
clearTimeout(j)
}
})
},clearQueue:function(b){
return this.queue(b||"fx",[])
},promise:function(b,d){
var j,q=1,e=l.Deferred(),n=this,p=this.length,f=function(){
--q||e.resolveWith(n,[n])
};
"string"!=typeof b&&(d=b,b=
c);
for(b=b||"fx";
p--;
)(j=l._data(n[p],b+"queueHooks"))&&j.empty&&(q++,j.empty.add(f));
return f(),e.promise(d)
}
});
var ma,gb,Qa,Ra=/[\t\r\n]/g,hb=/\r/g,ib=/^(?:button|input)$/i,jb=/^(?:button|input|object|select|textarea)$/i,kb=/^a(?:rea|)$/i,lb=/^(?:autofocus|autoplay|async|checked|controls|defer|disabled|hidden|loop|multiple|open|readonly|required|scoped|selected)$/i,Sa=l.support.getSetAttribute;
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
}catch(d){

}
})
},addClass:function(b){
var c,d,j,q,e,n,p;
if(l.isFunction(b))return this.each(function(c){
l(this).addClass(b.call(this,c,this.className))
});
if(b&&"string"==typeof b){
c=b.split(qa);
d=0;
for(j=this.length;
d<j;
d++)if(q=this[d],1===q.nodeType)if(!q.className&&1===c.length)q.className=b;
else{
e=" "+q.className+" ";
n=0;
for(p=
c.length;
n<p;
n++)0>e.indexOf(" "+c[n]+" ")&&(e+=c[n]+" ");
q.className=l.trim(e)
}
}return this
},removeClass:function(b){
var d,j,q,e,n,p,f;
if(l.isFunction(b))return this.each(function(c){
l(this).removeClass(b.call(this,c,this.className))
});
if(b&&"string"==typeof b||b===c){
d=(b||"").split(qa);
p=0;
for(f=this.length;
p<f;
p++)if(q=this[p],1===q.nodeType&&q.className){
j=(" "+q.className+" ").replace(Ra," ");
e=0;
for(n=d.length;
e<n;
e++)for(;
0<=j.indexOf(" "+d[e]+" ");
)j=j.replace(" "+d[e]+" "," ");
q.className=
b?l.trim(j):""
}
}return this
},toggleClass:function(b,c){
var d=typeof b,j="boolean"==typeof c;
return l.isFunction(b)?this.each(function(d){
l(this).toggleClass(b.call(this,d,this.className,c),c)
}):this.each(function(){
if("string"===d)for(var q,e=0,n=l(this),p=c,f=b.split(qa);
q=f[e++];
)p=j?p:!n.hasClass(q),n[p?"addClass":"removeClass"](q);
else if("undefined"===d||"boolean"===d)this.className&&l._data(this,"__className__",this.className),this.className=this.className||!1===b?"":l._data(this,"__className__")||
""
})
},hasClass:function(b){
b=" "+b+" ";
for(var c=0,d=this.length;
c<d;
c++)if(1===this[c].nodeType&&0<=(" "+this[c].className+" ").replace(Ra," ").indexOf(b))return!0;
return!1
},val:function(b){
var d,j,q,e=this[0];
if(arguments.length)return q=l.isFunction(b),this.each(function(j){
var e,n=l(this);
if(1===this.nodeType&&(q?e=b.call(this,j,n.val()):e=b,null==e?e="":"number"==typeof e?e+="":l.isArray(e)&&(e=l.map(e,function(b){
return null==b?"":b+""
})),d=l.valHooks[this.type]||l.valHooks[this.nodeName.toLowerCase()],
!d||!("set"in d)||d.set(this,e,"value")===c))this.value=e
});
if(e)return d=l.valHooks[e.type]||l.valHooks[e.nodeName.toLowerCase()],d&&"get"in d&&(j=d.get(e,"value"))!==c?j:(j=e.value,"string"==typeof j?j.replace(hb,""):null==j?"":j)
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
var c,d,j=b.selectedIndex,q=[],e=b.options,n="select-one"===b.type;
if(0>j)return null;
b=n?j:0;
for(d=n?j+1:e.length;
b<d;
b++)if(c=e[b],
c.selected&&(l.support.optDisabled?!c.disabled:null===c.getAttribute("disabled"))&&(!c.parentNode.disabled||!l.nodeName(c.parentNode,"optgroup"))){
c=l(c).val();
if(n)return c;
q.push(c)
}return n&&!q.length&&e.length?l(e[j]).val():q
},set:function(b,c){
var d=l.makeArray(c);
return l(b).find("option").each(function(){
this.selected=0<=l.inArray(l(this).val(),d)
}),d.length||(b.selectedIndex=-1),d
}
}
},attrFn:{

},attr:function(b,d,j,q){
var e,n,p=b.nodeType;
if(b&&!(3===p||8===p||2===p)){
if(q&&l.isFunction(l.fn[d]))return l(b)[d](j);

if("undefined"==typeof b.getAttribute)return l.prop(b,d,j);
(q=1!==p||!l.isXMLDoc(b))&&(d=d.toLowerCase(),n=l.attrHooks[d]||(lb.test(d)?gb:ma));
if(j!==c){
if(null===j){
l.removeAttr(b,d);
return
}return n&&"set"in n&&q&&(e=n.set(b,j,d))!==c?e:(b.setAttribute(d,j+""),j)
}return n&&"get"in n&&q&&null!==(e=n.get(b,d))?e:(e=b.getAttribute(d),null===e?c:e)
}
},removeAttr:function(b,c){
var d,j,q,e,n=0;
if(c&&1===b.nodeType)for(j=c.split(qa);
n<j.length;
n++)(q=j[n])&&(d=l.propFix[q]||q,e=lb.test(q),e||l.attr(b,q,
""),b.removeAttribute(Sa?q:d),e&&d in b&&(b[d]=!1))
},attrHooks:{
type:{
set:function(b,c){
if(ib.test(b.nodeName)&&b.parentNode)l.error("type property can't be changed");
else if(!l.support.radioValue&&"radio"===c&&l.nodeName(b,"input")){
var d=b.value;
return b.setAttribute("type",c),d&&(b.value=d),c
}
}
},value:{
get:function(b,c){
return ma&&l.nodeName(b,"button")?ma.get(b,c):c in b?b.value:null
},set:function(b,c,d){
if(ma&&l.nodeName(b,"button"))return ma.set(b,c,d);
b.value=c
}
}
},propFix:{
tabindex:"tabIndex",
readonly:"readOnly","for":"htmlFor","class":"className",maxlength:"maxLength",cellspacing:"cellSpacing",cellpadding:"cellPadding",rowspan:"rowSpan",colspan:"colSpan",usemap:"useMap",frameborder:"frameBorder",contenteditable:"contentEditable"
},prop:function(b,d,j){
var q,e,n,p=b.nodeType;
if(b&&!(3===p||8===p||2===p))return n=1!==p||!l.isXMLDoc(b),n&&(d=l.propFix[d]||d,e=l.propHooks[d]),j!==c?e&&"set"in e&&(q=e.set(b,j,d))!==c?q:b[d]=j:e&&"get"in e&&null!==(q=e.get(b,d))?q:b[d]
},propHooks:{
tabIndex:{
get:function(b){
var d=
b.getAttributeNode("tabindex");
return d&&d.specified?parseInt(d.value,10):jb.test(b.nodeName)||kb.test(b.nodeName)&&b.href?0:c
}
}
}
});
gb={
get:function(b,d){
var j,q=l.prop(b,d);
return!0===q||"boolean"!=typeof q&&(j=b.getAttributeNode(d))&&!1!==j.nodeValue?d.toLowerCase():c
},set:function(b,c,d){
var j;
return!1===c?l.removeAttr(b,d):(j=l.propFix[d]||d,j in b&&(b[j]=!0),b.setAttribute(d,d.toLowerCase())),d
}
};
Sa||(Qa={
name:!0,id:!0,coords:!0
},ma=l.valHooks.button={
get:function(b,d){
var j;
return j=b.getAttributeNode(d),
j&&(Qa[d]?""!==j.value:j.specified)?j.value:c
},set:function(b,c,d){
var j=b.getAttributeNode(d);
return j||(j=I.createAttribute(d),b.setAttributeNode(j)),j.value=c+""
}
},l.each(["width","height"],function(b,c){
l.attrHooks[c]=l.extend(l.attrHooks[c],{
set:function(b,d){
if(""===d)return b.setAttribute(c,"auto"),d
}
})
}),l.attrHooks.contenteditable={
get:ma.get,set:function(b,c,d){
""===c&&(c="false");
ma.set(b,c,d)
}
});
l.support.hrefNormalized||l.each(["href","src","width","height"],function(b,d){
l.attrHooks[d]=
l.extend(l.attrHooks[d],{
get:function(b){
b=b.getAttribute(d,2);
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
var Ga=/^(?:textarea|input|select)$/i,mb=/^([^\.]*|)(?:\.(.+)|)$/,nb=/(?:^|\s)hover(\.\S+|)\b/,ob=/^key/,pb=/^(?:mouse|contextmenu)|click/,Ta=/^(?:focusinfocus|focusoutblur)$/,Ua=function(b){
return l.event.special.hover?b:b.replace(nb,
"mouseenter$1 mouseleave$1")
};
l.event={
add:function(b,d,j,q,e){
var n,p,f,m,C,r,g,u,B;
if(!(3===b.nodeType||8===b.nodeType||!d||!j||!(n=l._data(b)))){
j.handler&&(g=j,j=g.handler,e=g.selector);
j.guid||(j.guid=l.guid++);
(f=n.events)||(n.events=f={

});
(p=n.handle)||(n.handle=p=function(b){
return"undefined"!=typeof l&&(!b||l.event.triggered!==b.type)?l.event.dispatch.apply(p.elem,arguments):c
},p.elem=b);
d=l.trim(Ua(d)).split(" ");
for(n=0;
n<d.length;
n++){
m=mb.exec(d[n])||[];
C=m[1];
r=(m[2]||"").split(".").sort();

B=l.event.special[C]||{

};
C=(e?B.delegateType:B.bindType)||C;
B=l.event.special[C]||{

};
m=l.extend({
type:C,origType:m[1],data:q,handler:j,guid:j.guid,selector:e,needsContext:e&&l.expr.match.needsContext.test(e),namespace:r.join(".")
},g);
u=f[C];
if(!u&&(u=f[C]=[],u.delegateCount=0,!B.setup||!1===B.setup.call(b,q,r,p)))b.addEventListener?b.addEventListener(C,p,!1):b.attachEvent&&b.attachEvent("on"+C,p);
B.add&&(B.add.call(b,m),m.handler.guid||(m.handler.guid=j.guid));
e?u.splice(u.delegateCount++,0,m):u.push(m);

l.event.global[C]=!0
}b=null
}
},global:{

},remove:function(b,c,d,j,q){
var e,n,p,f,m,C,r,g,u,B,Y=l.hasData(b)&&l._data(b);
if(Y&&(r=Y.events)){
c=l.trim(Ua(c||"")).split(" ");
for(e=0;
e<c.length;
e++)if(n=mb.exec(c[e])||[],p=f=n[1],n=n[2],p){
g=l.event.special[p]||{

};
p=(j?g.delegateType:g.bindType)||p;
u=r[p]||[];
m=u.length;
n=n?RegExp("(^|\\.)"+n.split(".").sort().join("\\.(?:.*\\.|)")+"(\\.|$)"):null;
for(C=0;
C<u.length;
C++)B=u[C],(q||f===B.origType)&&(!d||d.guid===B.guid)&&(!n||n.test(B.namespace))&&(!j||
j===B.selector||"**"===j&&B.selector)&&(u.splice(C--,1),B.selector&&u.delegateCount--,g.remove&&g.remove.call(b,B));
0===u.length&&m!==u.length&&((!g.teardown||!1===g.teardown.call(b,n,Y.handle))&&l.removeEvent(b,p,Y.handle),delete r[p])
}else for(p in r)l.event.remove(b,p+c[e],d,j,!0);
l.isEmptyObject(r)&&(delete Y.handle,l.removeData(b,"events",!0))
}
},customEvent:{
getData:!0,setData:!0,changeData:!0
},trigger:function(d,j,q,e){
if(!q||3!==q.nodeType&&8!==q.nodeType){
var n,p,f,m,C,r,g,u=d.type||d;
m=[];

if(!Ta.test(u+l.event.triggered)&&(0<=u.indexOf("!")&&(u=u.slice(0,-1),n=!0),0<=u.indexOf(".")&&(m=u.split("."),u=m.shift(),m.sort()),q&&!l.event.customEvent[u]||l.event.global[u]))if(d="object"==typeof d?d[l.expando]?d:new l.Event(u,d):new l.Event(u),d.type=u,d.isTrigger=!0,d.exclusive=n,d.namespace=m.join("."),d.namespace_re=d.namespace?RegExp("(^|\\.)"+m.join("\\.(?:.*\\.|)")+"(\\.|$)"):null,m=0>u.indexOf(":")?"on"+u:"",q){
if(d.result=c,d.target||(d.target=q),j=null!=j?l.makeArray(j):[],j.unshift(d),
C=l.event.special[u]||{

},!(C.trigger&&!1===C.trigger.apply(q,j))){
g=[[q,C.bindType||u]];
if(!e&&!C.noBubble&&!l.isWindow(q)){
p=C.delegateType||u;
n=Ta.test(p+u)?q:q.parentNode;
for(f=q;
n;
n=n.parentNode)g.push([n,p]),f=n;
f===(q.ownerDocument||I)&&g.push([f.defaultView||f.parentWindow||b,p])
}for(p=0;
p<g.length&&!d.isPropagationStopped();
p++)n=g[p][0],d.type=g[p][1],(r=(l._data(n,"events")||{

})[d.type]&&l._data(n,"handle"))&&r.apply(n,j),(r=m&&n[m])&&l.acceptData(n)&&r.apply&&!1===r.apply(n,j)&&d.preventDefault();

return d.type=u,!e&&!d.isDefaultPrevented()&&(!C._default||!1===C._default.apply(q.ownerDocument,j))&&("click"!==u||!l.nodeName(q,"a"))&&l.acceptData(q)&&m&&q[u]&&("focus"!==u&&"blur"!==u||0!==d.target.offsetWidth)&&!l.isWindow(q)&&(f=q[m],f&&(q[m]=null),l.event.triggered=u,q[u](),l.event.triggered=c,f&&(q[m]=f)),d.result
}
}else for(p in q=l.cache,q)q[p].events&&q[p].events[u]&&l.event.trigger(d,j,q[p].handle.elem,!0)
}
},dispatch:function(d){
d=l.event.fix(d||b.event);
var j,q,e,n,p,f,m=(l._data(this,
"events")||{

})[d.type]||[],r=m.delegateCount,u=C.call(arguments),g=!d.exclusive&&!d.namespace,B=l.event.special[d.type]||{

},Y=[];
u[0]=d;
d.delegateTarget=this;
if(!(B.preDispatch&&!1===B.preDispatch.call(this,d))){
if(r&&(!d.button||"click"!==d.type))for(q=d.target;
q!=this;
q=q.parentNode||this)if(!0!==q.disabled||"click"!==d.type){
n={

};
p=[];
for(j=0;
j<r;
j++)e=m[j],f=e.selector,n[f]===c&&(n[f]=e.needsContext?0<=l(f,this).index(q):l.find(f,this,null,[q]).length),n[f]&&p.push(e);
p.length&&Y.push({
elem:q,
matches:p
})
}m.length>r&&Y.push({
elem:this,matches:m.slice(r)
});
for(j=0;
j<Y.length&&!d.isPropagationStopped();
j++){
n=Y[j];
d.currentTarget=n.elem;
for(q=0;
q<n.matches.length&&!d.isImmediatePropagationStopped();
q++)if(e=n.matches[q],g||!d.namespace&&!e.namespace||d.namespace_re&&d.namespace_re.test(e.namespace))d.data=e.data,d.handleObj=e,e=((l.event.special[e.origType]||{

}).handle||e.handler).apply(n.elem,u),e!==c&&(d.result=e,!1===e&&(d.preventDefault(),d.stopPropagation()))
}return B.postDispatch&&
B.postDispatch.call(this,d),d.result
}
},props:"attrChange attrName relatedNode srcElement altKey bubbles cancelable ctrlKey currentTarget eventPhase metaKey relatedTarget shiftKey target timeStamp view which".split(" "),fixHooks:{

},keyHooks:{
props:["char","charCode","key","keyCode"],filter:function(b,c){
return null==b.which&&(b.which=null!=c.charCode?c.charCode:c.keyCode),b
}
},mouseHooks:{
props:"button buttons clientX clientY fromElement offsetX offsetY pageX pageY screenX screenY toElement".split(" "),
filter:function(b,d){
var j,q,e,l=d.button,n=d.fromElement;
return null==b.pageX&&null!=d.clientX&&(j=b.target.ownerDocument||I,q=j.documentElement,e=j.body,b.pageX=d.clientX+(q&&q.scrollLeft||e&&e.scrollLeft||0)-(q&&q.clientLeft||e&&e.clientLeft||0),b.pageY=d.clientY+(q&&q.scrollTop||e&&e.scrollTop||0)-(q&&q.clientTop||e&&e.clientTop||0)),!b.relatedTarget&&n&&(b.relatedTarget=n===b.target?d.toElement:n),!b.which&&l!==c&&(b.which=l&1?1:l&2?3:l&4?2:0),b
}
},fix:function(b){
if(b[l.expando])return b;
var c,
d,j=b,q=l.event.fixHooks[b.type]||{

},e=q.props?this.props.concat(q.props):this.props;
b=l.Event(j);
for(c=e.length;
c;
)d=e[--c],b[d]=j[d];
return b.target||(b.target=j.srcElement||I),3===b.target.nodeType&&(b.target=b.target.parentNode),b.metaKey=!!b.metaKey,q.filter?q.filter(b,j):b
},special:{
load:{
noBubble:!0
},focus:{
delegateType:"focusin"
},blur:{
delegateType:"focusout"
},beforeunload:{
setup:function(b,c,d){
l.isWindow(this)&&(this.onbeforeunload=d)
},teardown:function(b,c){
this.onbeforeunload===c&&(this.onbeforeunload=
null)
}
}
},simulate:function(b,c,d,j){
b=l.extend(new l.Event,d,{
type:b,isSimulated:!0,originalEvent:{

}
});
j?l.event.trigger(b,null,c):l.event.dispatch.call(c,b);
b.isDefaultPrevented()&&d.preventDefault()
}
};
l.event.handle=l.event.dispatch;
l.removeEvent=I.removeEventListener?function(b,c,d){
b.removeEventListener&&b.removeEventListener(c,d,!1)
}:function(b,c,d){
c="on"+c;
b.detachEvent&&("undefined"==typeof b[c]&&(b[c]=null),b.detachEvent(c,d))
};
l.Event=function(b,c){
if(this instanceof l.Event)b&&b.type?(this.originalEvent=
b,this.type=b.type,this.isDefaultPrevented=b.defaultPrevented||!1===b.returnValue||b.getPreventDefault&&b.getPreventDefault()?g:f):this.type=b,c&&l.extend(this,c),this.timeStamp=b&&b.timeStamp||l.now(),this[l.expando]=!0;
else return new l.Event(b,c)
};
l.Event.prototype={
preventDefault:function(){
this.isDefaultPrevented=g;
var b=this.originalEvent;
b&&(b.preventDefault?b.preventDefault():b.returnValue=!1)
},stopPropagation:function(){
this.isPropagationStopped=g;
var b=this.originalEvent;
b&&(b.stopPropagation&&
b.stopPropagation(),b.cancelBubble=!0)
},stopImmediatePropagation:function(){
this.isImmediatePropagationStopped=g;
this.stopPropagation()
},isDefaultPrevented:f,isPropagationStopped:f,isImmediatePropagationStopped:f
};
l.each({
mouseenter:"mouseover",mouseleave:"mouseout"
},function(b,c){
l.event.special[b]={
delegateType:c,bindType:c,handle:function(b){
var d,j=b.relatedTarget,q=b.handleObj;
if(!j||j!==this&&!l.contains(this,j))b.type=q.origType,d=q.handler.apply(this,arguments),b.type=c;
return d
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
if(Ga.test(this.nodeName)){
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
Ga.test(b.nodeName)&&!l._data(b,"_change_attached")&&(l.event.add(b,"change._change",function(b){
this.parentNode&&!b.isSimulated&&!b.isTrigger&&l.event.simulate("change",this.parentNode,b,!0)
}),l._data(b,"_change_attached",!0))
})
},handle:function(b){
var c=b.target;
if(this!==c||b.isSimulated||b.isTrigger||"radio"!==c.type&&"checkbox"!==c.type)return b.handleObj.handler.apply(this,arguments)
},teardown:function(){
return l.event.remove(this,"._change"),!Ga.test(this.nodeName)
}
});

l.support.focusinBubbles||l.each({
focus:"focusin",blur:"focusout"
},function(b,c){
var d=0,j=function(b){
l.event.simulate(c,b.target,l.event.fix(b),!0)
};
l.event.special[c]={
setup:function(){
0===d++&&I.addEventListener(b,j,!0)
},teardown:function(){
0===--d&&I.removeEventListener(b,j,!0)
}
}
});
l.fn.extend({
on:function(b,d,j,q,e){
var n,p;
if("object"==typeof b){
"string"!=typeof d&&(j=j||d,d=c);
for(p in b)this.on(p,d,j,b[p],e);
return this
}null==j&&null==q?(q=d,j=d=c):null==q&&("string"==typeof d?(q=j,j=c):
(q=j,j=d,d=c));
if(!1===q)q=f;
else if(!q)return this;
return 1===e&&(n=q,q=function(b){
return l().off(b),n.apply(this,arguments)
},q.guid=n.guid||(n.guid=l.guid++)),this.each(function(){
l.event.add(this,b,q,j,d)
})
},one:function(b,c,d,j){
return this.on(b,c,d,j,1)
},off:function(b,d,j){
var q,e;
if(b&&b.preventDefault&&b.handleObj)return q=b.handleObj,l(b.delegateTarget).off(q.namespace?q.origType+"."+q.namespace:q.origType,q.selector,q.handler),this;
if("object"==typeof b){
for(e in b)this.off(e,d,b[e]);
return this
}if(!1===
d||"function"==typeof d)j=d,d=c;
return!1===j&&(j=f),this.each(function(){
l.event.remove(this,b,j,d)
})
},bind:function(b,c,d){
return this.on(b,null,c,d)
},unbind:function(b,c){
return this.off(b,null,c)
},live:function(b,c,d){
return l(this.context).on(b,this.selector,c,d),this
},die:function(b,c){
return l(this.context).off(b,this.selector||"**",c),this
},delegate:function(b,c,d,j){
return this.on(c,b,d,j)
},undelegate:function(b,c,d){
return 1===arguments.length?this.off(b,"**"):this.off(c,b||"**",d)
},trigger:function(b,
c){
return this.each(function(){
l.event.trigger(b,c,this)
})
},triggerHandler:function(b,c){
if(this[0])return l.event.trigger(b,c,this[0],!0)
},toggle:function(b){
var c=arguments,d=b.guid||l.guid++,j=0,q=function(d){
var q=(l._data(this,"lastToggle"+b.guid)||0)%j;
return l._data(this,"lastToggle"+b.guid,q+1),d.preventDefault(),c[q].apply(this,arguments)||!1
};
for(q.guid=d;
j<c.length;
)c[j++].guid=d;
return this.click(q)
},hover:function(b,c){
return this.mouseenter(b).mouseleave(c||b)
}
});
l.each("blur focus focusin focusout load resize scroll unload click dblclick mousedown mouseup mousemove mouseover mouseout mouseenter mouseleave change select submit keydown keypress keyup error contextmenu".split(" "),
function(b,c){
l.fn[c]=function(b,d){
return null==d&&(d=b,b=null),0<arguments.length?this.on(c,null,b,d):this.trigger(c)
};
ob.test(c)&&(l.event.fixHooks[c]=l.event.keyHooks);
pb.test(c)&&(l.event.fixHooks[c]=l.event.mouseHooks)
});
var qb=b,U=function(b,c,d,j){
d=d||[];
c=c||na;
var q,e,l,n,p=c.nodeType;
if(!b||"string"!=typeof b)return d;
if(1!==p&&9!==p)return[];
l=Db(c);
if(!l&&!j&&(q=Qc.exec(b)))if(n=q[1])if(9===p){
e=c.getElementById(n);
if(!e||!e.parentNode)return d;
if(e.id===n)return d.push(e),d
}else{
if(c.ownerDocument&&
(e=c.ownerDocument.getElementById(n))&&lc(c,e)&&e.id===n)return d.push(e),d
}else{
if(q[2])return Va.apply(d,Wa.call(c.getElementsByTagName(b),0)),d;
if((n=q[3])&&mc&&c.getElementsByClassName)return Va.apply(d,Wa.call(c.getElementsByClassName(n),0)),d
}return Rb(b.replace(Eb,"$1"),c,d,j,l)
},va=function(b){
return function(c){
return"input"===c.nodeName.toLowerCase()&&c.type===b
}
},Xa=function(b){
return function(c){
var d=c.nodeName.toLowerCase();
return("input"===d||"button"===d)&&c.type===b
}
},pa=function(b){
return oa(function(c){
return c=
+c,oa(function(d,j){
for(var q,e=b([],d.length,c),l=e.length;
l--;
)d[q=e[l]]&&(d[q]=!(j[q]=d[q]))
})
})
},xa=function(b,c,d){
if(b===c)return d;
for(b=b.nextSibling;
b;
){
if(b===c)return-1;
b=b.nextSibling
}return 1
},ya=function(b,c){
var d,j,q,e,l,n,p;
if(l=nc[ea][b])return c?0:l.slice(0);
l=b;
n=[];
for(p=ba.preFilter;
l;
){
if(!d||(j=Rc.exec(l)))j&&(l=l.slice(j[0].length)),n.push(q=[]);
d=!1;
if(j=Sc.exec(l))q.push(d=new oc(j.shift())),l=l.slice(d.length),d.type=j[0].replace(Eb," ");
for(e in ba.filter)(j=Fb[e].exec(l))&&
(!p[e]||(j=p[e](j,na,!0)))&&(q.push(d=new oc(j.shift())),l=l.slice(d.length),d.type=e,d.matches=j);
if(!d)break
}return c?l.length:l?U.error(b):nc(b,n).slice(0)
},Tb=function(b,c,d){
var j=c.dir,q=d&&"parentNode"===c.dir,e=Tc++;
return c.first?function(c,d,e){
for(;
c=c[j];
)if(q||1===c.nodeType)return b(c,d,e)
}:function(c,d,l){
if(l)for(;
c=c[j];
){
if((q||1===c.nodeType)&&b(c,d,l))return c
}else for(var n,p=rb+" "+e+" ",f=p+Sb;
c=c[j];
)if(q||1===c.nodeType){
if((n=c[ea])===f)return c.sizset;
if("string"==typeof n&&
0===n.indexOf(p)){
if(c.sizset)return c
}else{
c[ea]=f;
if(b(c,d,l))return c.sizset=!0,c;
c.sizset=!1
}
}
}
},Ub=function(b){
return 1<b.length?function(c,d,j){
for(var q=b.length;
q--;
)if(!b[q](c,d,j))return!1;
return!0
}:b[0]
},Gb=function(b,c,d,j,q){
for(var e,l=[],n=0,p=b.length,f=null!=c;
n<p;
n++)if(e=b[n])if(!d||d(e,j,q))l.push(e),f&&c.push(n);
return l
},Vb=function(b,c,d,j,q,e){
return j&&!j[ea]&&(j=Vb(j)),q&&!q[ea]&&(q=Vb(q,e)),oa(function(e,l,n,p){
if(!e||!q){
var f,m,C=[],r=[],u=l.length;
if(!(m=e)){
m=c||"*";

var g=n.nodeType?[n]:n,B=[];
f=0;
for(var Y=g.length;
f<Y;
f++)U(m,g[f],B,e);
m=B
}g=b&&(e||!c)?Gb(m,C,b,n,p):m;
B=d?q||(e?b:u||j)?[]:l:g;
d&&d(g,B,n,p);
if(j){
m=Gb(B,r);
j(m,[],n,p);
for(n=m.length;
n--;
)if(f=m[n])B[r[n]]=!(g[r[n]]=f)
}if(e)for(n=b&&B.length;
n--;
){
if(f=B[n])e[C[n]]=!(l[C[n]]=f)
}else B=Gb(B===l?B.splice(u,B.length):B),q?q(null,l,B,p):Va.apply(l,B)
}
})
},Wb=function(b){
var c,d,j,q=b.length,e=ba.relative[b[0].type];
d=e||ba.relative[" "];
for(var l=e?1:0,n=Tb(function(b){
return b===c
},d,!0),p=Tb(function(b){
return-1<
pc.call(c,b)
},d,!0),f=[function(b,d,j){
return!e&&(j||d!==Hb)||((c=d).nodeType?n(b,d,j):p(b,d,j))
}];
l<q;
l++)if(d=ba.relative[b[l].type])f=[Tb(Ub(f),d)];
else{
d=ba.filter[b[l].type].apply(null,b[l].matches);
if(d[ea]){
for(j=++l;
j<q&&!ba.relative[b[j].type];
j++);
return Vb(1<l&&Ub(f),1<l&&b.slice(0,l-1).join("").replace(Eb,"$1"),d,l<j&&Wb(b.slice(l,j)),j<q&&Wb(b=b.slice(j)),j<q&&b.join(""))
}f.push(d)
}return Ub(f)
},Rb=function(b,c,d,j,q){
var e,l,n,p,f=ya(b);
if(!j&&1===f.length){
l=f[0]=f[0].slice(0);
if(2<
l.length&&"ID"===(n=l[0]).type&&9===c.nodeType&&!q&&ba.relative[l[1].type]){
c=ba.find.ID(n.matches[0].replace(Ha,""),c,q)[0];
if(!c)return d;
b=b.slice(l.shift().length)
}for(e=Fb.POS.test(b)?-1:l.length-1;
0<=e;
e--){
n=l[e];
if(ba.relative[p=n.type])break;
if(p=ba.find[p])if(j=p(n.matches[0].replace(Ha,""),Xb.test(l[0].type)&&c.parentNode||c,q)){
l.splice(e,1);
b=j.length&&l.join("");
if(!b)return Va.apply(d,Wa.call(j,0)),d;
break
}
}
}return Yb(b,f)(j,c,q,d,Xb.test(b)),d
},qc=function(){

},Sb,Zb,ba,Ib,Db,lc,Yb,
$b,sb,Hb,rc=!0,ea=("sizcache"+Math.random()).replace(".",""),oc=String,na=qb.document,ka=na.documentElement,rb=0,Tc=0,Uc=[].pop,Va=[].push,Wa=[].slice,pc=[].indexOf||function(b){
for(var c=0,d=this.length;
c<d;
c++)if(this[c]===b)return c;
return-1
},oa=function(b,c){
return b[ea]=null==c||c,b
},ac=function(){
var b={

},c=[];
return oa(function(d,j){
return c.push(d)>ba.cacheLength&&delete b[c.shift()],b[d]=j
},b)
},sc=ac(),nc=ac(),tc=ac(),uc="\\[[\\x20\\t\\r\\n\\f]*((?:\\\\.|[-\\w]|[^\\x00-\\xa0])+)[\\x20\\t\\r\\n\\f]*(?:([*^$|!~]?=)[\\x20\\t\\r\\n\\f]*(?:(['\"])((?:\\\\.|[^\\\\])*?)\\3|("+
"(?:\\\\.|[-\\w]|[^\\x00-\\xa0])+".replace("w","w#")+")|)|)[\\x20\\t\\r\\n\\f]*\\]",bc=":((?:\\\\.|[-\\w]|[^\\x00-\\xa0])+)(?:\\((?:(['\"])((?:\\\\.|[^\\\\])*?)\\2|([^()[\\]]*|(?:(?:"+uc+")|[^:]|\\\\.)*|.*))\\)|)",Eb=/^[\x20\t\r\n\f]+|((?:^|[^\\])(?:\\.)*)[\x20\t\r\n\f]+$/g,Rc=/^[\x20\t\r\n\f]*,[\x20\t\r\n\f]*/,Sc=/^[\x20\t\r\n\f]*([\x20\t\r\n\f>+~])[\x20\t\r\n\f]*/,Vc=RegExp(bc),Qc=/^(?:#([\w\-]+)|(\w+)|\.([\w\-]+))$/,Xb=/[\x20\t\r\n\f]*[+~]/,Wc=/h\d/i,Xc=/input|select|textarea|button/i,Ha=/\\(?!\\)/g,
Fb={
ID:/^#((?:\\.|[-\w]|[^\x00-\xa0])+)/,CLASS:/^\.((?:\\.|[-\w]|[^\x00-\xa0])+)/,NAME:/^\[name=['"]?((?:\\.|[-\w]|[^\x00-\xa0])+)['"]?\]/,TAG:RegExp("^("+"(?:\\\\.|[-\\w]|[^\\x00-\\xa0])+".replace("w","w*")+")"),ATTR:RegExp("^"+uc),PSEUDO:RegExp("^"+bc),POS:/:(even|odd|eq|gt|lt|nth|first|last)(?:\([\x20\t\r\n\f]*((?:-\d)?\d*)[\x20\t\r\n\f]*\)|)(?=[^-]|$)/i,CHILD:RegExp("^:(only|nth|first|last)-child(?:\\([\\x20\\t\\r\\n\\f]*(even|odd|(([+-]|)(\\d*)n|)[\\x20\\t\\r\\n\\f]*(?:([+-]|)[\\x20\\t\\r\\n\\f]*(\\d+)|))[\\x20\\t\\r\\n\\f]*\\)|)",
"i"),needsContext:RegExp("^[\\x20\\t\\r\\n\\f]*[>+~]|:(even|odd|eq|gt|lt|nth|first|last)(?:\\([\\x20\\t\\r\\n\\f]*((?:-\\d)?\\d*)[\\x20\\t\\r\\n\\f]*\\)|)(?=[^-]|$)","i")
},za=function(b){
var c=na.createElement("div");
try{
return b(c)
}catch(d){
return!1
}finally{

}
},Yc=za(function(b){
return b.appendChild(na.createComment("")),!b.getElementsByTagName("*").length
}),Zc=za(function(b){
return b.innerHTML="<a href='#'></a>",b.firstChild&&"undefined"!==typeof b.firstChild.getAttribute&&"#"===b.firstChild.getAttribute("href")
}),
$c=za(function(b){
b.innerHTML="<select></select>";
b=typeof b.lastChild.getAttribute("multiple");
return"boolean"!==b&&"string"!==b
}),mc=za(function(b){
return b.innerHTML="<div class='hidden e'></div><div class='hidden'></div>",!b.getElementsByClassName||!b.getElementsByClassName("e").length?!1:(b.lastChild.className="e",2===b.getElementsByClassName("e").length)
}),ad=za(function(b){
b.id=ea+0;
b.innerHTML="<a name='"+ea+"'></a><div name='"+ea+"'></div>";
ka.insertBefore(b,ka.firstChild);
var c=na.getElementsByName&&
na.getElementsByName(ea).length===2+na.getElementsByName(ea+0).length;
return Zb=!na.getElementById(ea),ka.removeChild(b),c
});
try{
Wa.call(ka.childNodes,0)[0].nodeType
}catch(Jd){
Wa=function(b){
for(var c,d=[];
c=this[b];
b++)d.push(c);
return d
}
}U.matches=function(b,c){
return U(b,null,null,c)
};
U.matchesSelector=function(b,c){
return 0<U(c,null,null,[b]).length
};
Ib=U.getText=function(b){
var c,d="",j=0;
if(c=b.nodeType)if(1===c||9===c||11===c){
if("string"==typeof b.textContent)return b.textContent;
for(b=b.firstChild;
b;
b=
b.nextSibling)d+=Ib(b)
}else{
if(3===c||4===c)return b.nodeValue
}else for(;
c=b[j];
j++)d+=Ib(c);
return d
};
Db=U.isXML=function(b){
return(b=b&&(b.ownerDocument||b).documentElement)?"HTML"!==b.nodeName:!1
};
lc=U.contains=ka.contains?function(b,c){
var d=9===b.nodeType?b.documentElement:b,j=c&&c.parentNode;
return b===j||!(!j||!(1===j.nodeType&&d.contains&&d.contains(j)))
}:ka.compareDocumentPosition?function(b,c){
return c&&!!(b.compareDocumentPosition(c)&16)
}:function(b,c){
for(;
c=c.parentNode;
)if(c===b)return!0;

return!1
};
U.attr=function(b,c){
var d,j=Db(b);
return j||(c=c.toLowerCase()),(d=ba.attrHandle[c])?d(b):j||$c?b.getAttribute(c):(d=b.getAttributeNode(c),d?"boolean"==typeof b[c]?b[c]?c:null:d.specified?d.value:null:null)
};
ba=U.selectors={
cacheLength:50,createPseudo:oa,match:Fb,attrHandle:Zc?{

}:{
href:function(b){
return b.getAttribute("href",2)
},type:function(b){
return b.getAttribute("type")
}
},find:{
ID:Zb?function(b,c,d){
if("undefined"!==typeof c.getElementById&&!d)return(b=c.getElementById(b))&&b.parentNode?
[b]:[]
}:function(b,c,d){
if("undefined"!==typeof c.getElementById&&!d)return(c=c.getElementById(b))?c.id===b||"undefined"!==typeof c.getAttributeNode&&c.getAttributeNode("id").value===b?[c]:void 0:[]
},TAG:Yc?function(b,c){
if("undefined"!==typeof c.getElementsByTagName)return c.getElementsByTagName(b)
}:function(b,c){
var d=c.getElementsByTagName(b);
if("*"===b){
for(var j,q=[],e=0;
j=d[e];
e++)1===j.nodeType&&q.push(j);
return q
}return d
},NAME:ad&&function(b,c){
if("undefined"!==typeof c.getElementsByName)return c.getElementsByName(name)
},
CLASS:mc&&function(b,c,d){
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
return b[1]=b[1].replace(Ha,""),b[3]=(b[4]||b[5]||"").replace(Ha,""),"~="===b[2]&&(b[3]=" "+b[3]+" "),b.slice(0,4)
},CHILD:function(b){
return b[1]=b[1].toLowerCase(),"nth"===b[1]?(b[2]||U.error(b[0]),b[3]=+(b[3]?b[4]+(b[5]||1):
2*("even"===b[2]||"odd"===b[2])),b[4]=+(b[6]+b[7]||"odd"===b[2])):b[2]&&U.error(b[0]),b
},PSEUDO:function(b){
var c,d;
if(Fb.CHILD.test(b[0]))return null;
if(b[3])b[2]=b[3];
else if(c=b[4])Vc.test(c)&&(d=ya(c,!0))&&(d=c.indexOf(")",c.length-d)-c.length)&&(c=c.slice(0,d),b[0]=b[0].slice(0,d)),b[2]=c;
return b.slice(0,3)
}
},filter:{
ID:Zb?function(b){
return b=b.replace(Ha,""),function(c){
return c.getAttribute("id")===b
}
}:function(b){
return b=b.replace(Ha,""),function(c){
return(c="undefined"!==typeof c.getAttributeNode&&
c.getAttributeNode("id"))&&c.value===b
}
},TAG:function(b){
return"*"===b?function(){
return!0
}:(b=b.replace(Ha,"").toLowerCase(),function(c){
return c.nodeName&&c.nodeName.toLowerCase()===b
})
},CLASS:function(b){
var c=sc[ea][b];
return c||(c=sc(b,RegExp("(^|[\\x20\\t\\r\\n\\f])"+b+"([\\x20\\t\\r\\n\\f]|$)"))),function(b){
return c.test(b.className||"undefined"!==typeof b.getAttribute&&b.getAttribute("class")||"")
}
},ATTR:function(b,c,d){
return function(j){
j=U.attr(j,b);
return null==j?"!="===c:c?(j+="","="===
c?j===d:"!="===c?j!==d:"^="===c?d&&0===j.indexOf(d):"*="===c?d&&-1<j.indexOf(d):"$="===c?d&&j.substr(j.length-d.length)===d:"~="===c?-1<(" "+j+" ").indexOf(d):"|="===c?j===d||j.substr(0,d.length+1)===d+"-":!1):!0
}
},CHILD:function(b,c,d,j){
return"nth"===b?function(b){
var c,q;
c=b.parentNode;
if(1===d&&0===j)return!0;
if(c){
q=0;
for(c=c.firstChild;
c&&!(1===c.nodeType&&(q++,b===c));
c=c.nextSibling);

}return q-=j,q===d||0===q%d&&0<=q/d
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
var d,j=ba.pseudos[b]||ba.setFilters[b.toLowerCase()]||U.error("unsupported pseudo: "+b);
return j[ea]?j(c):1<j.length?(d=[b,b,"",c],ba.setFilters.hasOwnProperty(b.toLowerCase())?oa(function(b,d){
for(var q,e=j(b,c),l=e.length;
l--;
)q=pc.call(b,e[l]),b[q]=!(d[q]=e[l])
}):function(b){
return j(b,0,d)
}):j
}
},pseudos:{
not:oa(function(b){
var c=[],d=[],j=Yb(b.replace(Eb,
"$1"));
return j[ea]?oa(function(b,c,d,q){
q=j(b,null,q,[]);
for(var e=b.length;
e--;
)if(d=q[e])b[e]=!(c[e]=d)
}):function(b,q,e){
return c[0]=b,j(c,null,e,d),!d.pop()
}
}),has:oa(function(b){
return function(c){
return 0<U(b,c).length
}
}),contains:oa(function(b){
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
var c,d;
return"input"===b.nodeName.toLowerCase()&&"text"===(c=b.type)&&(null==(d=b.getAttribute("type"))||d.toLowerCase()===c)
},radio:va("radio"),checkbox:va("checkbox"),
file:va("file"),password:va("password"),image:va("image"),submit:Xa("submit"),reset:Xa("reset"),button:function(b){
var c=b.nodeName.toLowerCase();
return"input"===c&&"button"===b.type||"button"===c
},input:function(b){
return Xc.test(b.nodeName)
},focus:function(b){
var c=b.ownerDocument;
return b===c.activeElement&&(!c.hasFocus||c.hasFocus())&&(!!b.type||!!b.href)
},active:function(b){
return b===b.ownerDocument.activeElement
},first:pa(function(){
return[0]
}),last:pa(function(b,c){
return[c-1]
}),eq:pa(function(b,
c,d){
return[0>d?d+c:d]
}),even:pa(function(b,c){
for(var d=0;
d<c;
d+=2)b.push(d);
return b
}),odd:pa(function(b,c){
for(var d=1;
d<c;
d+=2)b.push(d);
return b
}),lt:pa(function(b,c,d){
for(c=0>d?d+c:d;
0<=--c;
)b.push(c);
return b
}),gt:pa(function(b,c,d){
for(d=0>d?d+c:d;
++d<c;
)b.push(d);
return b
})
}
};
$b=ka.compareDocumentPosition?function(b,c){
return b===c?(sb=!0,0):(!b.compareDocumentPosition||!c.compareDocumentPosition?b.compareDocumentPosition:b.compareDocumentPosition(c)&4)?-1:1
}:function(b,c){
if(b===c)return sb=
!0,0;
if(b.sourceIndex&&c.sourceIndex)return b.sourceIndex-c.sourceIndex;
var d,j,q=[],e=[];
d=b.parentNode;
j=c.parentNode;
var l=d;
if(d===j)return xa(b,c);
if(!d)return-1;
if(!j)return 1;
for(;
l;
)q.unshift(l),l=l.parentNode;
for(l=j;
l;
)e.unshift(l),l=l.parentNode;
d=q.length;
j=e.length;
for(l=0;
l<d&&l<j;
l++)if(q[l]!==e[l])return xa(q[l],e[l]);
return l===d?xa(b,e[l],-1):xa(q[l],c,1)
};
[0,0].sort($b);
rc=!sb;
U.uniqueSort=function(b){
var c,d=1;
sb=rc;
b.sort($b);
if(sb)for(;
c=b[d];
d++)c===b[d-1]&&b.splice(d--,1);

return b
};
U.error=function(b){
throw Error("Syntax error, unrecognized expression: "+b);

};
Yb=U.compile=function(b,c){
var d,j=[],q=[],e=tc[ea][b];
if(!e){
c||(c=ya(b));
for(d=c.length;
d--;
)e=Wb(c[d]),e[ea]?j.push(e):q.push(e);
var l=0<j.length,n=0<q.length,p=function(b,c,d,e,f){
var m,C,r=[],u=0,g="0",R=b&&[],B=null!=f,Y=Hb,M=b||n&&ba.find.TAG("*",f&&c.parentNode||c),D=rb+=null==Y?1:Math.E;
for(B&&(Hb=c!==na&&c,Sb=p.el);
null!=(f=M[g]);
g++){
if(n&&f){
for(m=0;
C=q[m];
m++)if(C(f,c,d)){
e.push(f);
break
}B&&(rb=D,
Sb=++p.el)
}l&&((f=!C&&f)&&u--,b&&R.push(f))
}u+=g;
if(l&&g!==u){
for(m=0;
C=j[m];
m++)C(R,r,c,d);
if(b){
if(0<u)for(;
g--;
)!R[g]&&!r[g]&&(r[g]=Uc.call(e));
r=Gb(r)
}Va.apply(e,r);
B&&!b&&0<r.length&&1<u+j.length&&U.uniqueSort(e)
}return B&&(rb=D,Hb=Y),R
};
d=(p.el=0,l?oa(p):p);
e=tc(b,d)
}return e
};
if(na.querySelectorAll){
var vc,bd=Rb,cd=/'|\\/g,dd=/\=[\x20\t\r\n\f]*([^'"\]]*)[\x20\t\r\n\f]*\]/g,ta=[":focus"],Jb=[":active",":focus"],Kb=ka.matchesSelector||ka.mozMatchesSelector||ka.webkitMatchesSelector||ka.oMatchesSelector||
ka.msMatchesSelector;
za(function(b){
b.innerHTML="<select><option selected=''></option></select>";
b.querySelectorAll("[selected]").length||ta.push("\\[[\\x20\\t\\r\\n\\f]*(?:checked|disabled|ismap|multiple|readonly|selected|value)");
b.querySelectorAll(":checked").length||ta.push(":checked")
});
za(function(b){
b.innerHTML="<p test=''></p>";
b.querySelectorAll("[test^='']").length&&ta.push("[*^$]=[\\x20\\t\\r\\n\\f]*(?:\"\"|'')");
b.innerHTML="<input type='hidden'/>";
b.querySelectorAll(":enabled").length||
ta.push(":enabled",":disabled")
});
ta=RegExp(ta.join("|"));
Rb=function(b,c,d,j,q){
if(!j&&!q&&(!ta||!ta.test(b))){
var e,l,n=!0,p=ea;
l=c;
e=9===c.nodeType&&b;
if(1===c.nodeType&&"object"!==c.nodeName.toLowerCase()){
e=ya(b);
(n=c.getAttribute("id"))?p=n.replace(cd,"\\$&"):c.setAttribute("id",p);
p="[id='"+p+"'] ";
for(l=e.length;
l--;
)e[l]=p+e[l].join("");
l=Xb.test(b)&&c.parentNode||c;
e=e.join(",")
}if(e)try{
return Va.apply(d,Wa.call(l.querySelectorAll(e),0)),d
}catch(f){

}finally{
n||c.removeAttribute("id")
}
}return bd(b,
c,d,j,q)
};
Kb&&(za(function(b){
vc=Kb.call(b,"div");
try{
Kb.call(b,"[test!='']:sizzle"),Jb.push("!=",bc)
}catch(c){

}
}),Jb=RegExp(Jb.join("|")),U.matchesSelector=function(b,c){
c=c.replace(dd,"='$1']");
if(!Db(b)&&!Jb.test(c)&&(!ta||!ta.test(c)))try{
var d=Kb.call(b,c);
if(d||vc||b.document&&11!==b.document.nodeType)return d
}catch(j){

}return 0<U(c,null,null,[b]).length
})
}ba.pseudos.nth=ba.pseudos.eq;
ba.filters=qc.prototype=ba.pseudos;
ba.setFilters=new qc;
U.attr=l.attr;
l.find=U;
l.expr=U.selectors;
l.expr[":"]=
l.expr.pseudos;
l.unique=U.uniqueSort;
l.text=U.getText;
l.isXMLDoc=U.isXML;
l.contains=U.contains;
var ed=/Until$/,fd=/^(?:parents|prev(?:Until|All))/,Mc=/^.[^:#\[\.,]*$/,wc=l.expr.match.needsContext,gd={
children:!0,contents:!0,next:!0,prev:!0
};
l.fn.extend({
find:function(b){
var c,d,j,q,e,n,p=this;
if("string"!=typeof b)return l(b).filter(function(){
c=0;
for(d=p.length;
c<d;
c++)if(l.contains(p[c],this))return!0
});
n=this.pushStack("","find",b);
c=0;
for(d=this.length;
c<d;
c++)if(j=n.length,l.find(b,this[c],n),
0<c)for(q=j;
q<n.length;
q++)for(e=0;
e<j;
e++)if(n[e]===n[q]){
n.splice(q--,1);
break
}return n
},has:function(b){
var c,d=l(b,this),j=d.length;
return this.filter(function(){
for(c=0;
c<j;
c++)if(l.contains(this,d[c]))return!0
})
},not:function(b){
return this.pushStack(t(this,b,!1),"not",b)
},filter:function(b){
return this.pushStack(t(this,b,!0),"filter",b)
},is:function(b){
return!!b&&("string"==typeof b?wc.test(b)?0<=l(b,this.context).index(this[0]):0<l.filter(b,this).length:0<this.filter(b).length)
},closest:function(b,
c){
for(var d,j=0,q=this.length,e=[],n=wc.test(b)||"string"!=typeof b?l(b,c||this.context):0;
j<q;
j++)for(d=this[j];
d&&d.ownerDocument&&d!==c&&11!==d.nodeType;
){
if(n?-1<n.index(d):l.find.matchesSelector(d,b)){
e.push(d);
break
}d=d.parentNode
}return e=1<e.length?l.unique(e):e,this.pushStack(e,"closest",b)
},index:function(b){
return b?"string"==typeof b?l.inArray(this[0],l(b)):l.inArray(b.jquery?b[0]:b,this):this[0]&&this[0].parentNode?this.prevAll().length:-1
},add:function(b,c){
var d="string"==typeof b?
l(b,c):l.makeArray(b&&b.nodeType?[b]:b),j=l.merge(this.get(),d);
return this.pushStack(s(d[0])||s(j[0])?j:l.unique(j))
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
},parentsUntil:function(b,c,d){
return l.dir(b,"parentNode",d)
},next:function(b){
return m(b,"nextSibling")
},prev:function(b){
return m(b,"previousSibling")
},
nextAll:function(b){
return l.dir(b,"nextSibling")
},prevAll:function(b){
return l.dir(b,"previousSibling")
},nextUntil:function(b,c,d){
return l.dir(b,"nextSibling",d)
},prevUntil:function(b,c,d){
return l.dir(b,"previousSibling",d)
},siblings:function(b){
return l.sibling((b.parentNode||{

}).firstChild,b)
},children:function(b){
return l.sibling(b.firstChild)
},contents:function(b){
return l.nodeName(b,"iframe")?b.contentDocument||b.contentWindow.document:l.merge([],b.childNodes)
}
},function(b,c){
l.fn[b]=function(d,
j){
var q=l.map(this,c,d);
return ed.test(b)||(j=d),j&&"string"==typeof j&&(q=l.filter(j,q)),q=1<this.length&&!gd[b]?l.unique(q):q,1<this.length&&fd.test(b)&&(q=q.reverse()),this.pushStack(q,b,C.call(arguments).join(","))
}
});
l.extend({
filter:function(b,c,d){
return d&&(b=":not("+b+")"),1===c.length?l.find.matchesSelector(c[0],b)?[c[0]]:[]:l.find.matches(b,c)
},dir:function(b,d,j){
var q=[];
for(b=b[d];
b&&9!==b.nodeType&&(j===c||1!==b.nodeType||!l(b).is(j));
)1===b.nodeType&&q.push(b),b=b[d];
return q
},sibling:function(b,
c){
for(var d=[];
b;
b=b.nextSibling)1===b.nodeType&&b!==c&&d.push(b);
return d
}
});
var ic="abbr|article|aside|audio|bdi|canvas|data|datalist|details|figcaption|figure|footer|header|hgroup|mark|meter|nav|output|progress|section|summary|time|video",hd=/ jQuery\d+="(?:null|\d+)"/g,cc=/^\s+/,xc=/<(?!area|br|col|embed|hr|img|input|link|meta|param)(([\w:]+)[^>]*)\/>/gi,yc=/<([\w:]+)/,id=/<tbody/i,jd=/<|&#?\w+;
/,kd=/<(?:script|style|link)/i,ld=/<(?:script|object|embed|option|style)/i,dc=RegExp("<(?:"+ic+")[\\s/>]",
"i"),jc=/^(?:checkbox|radio)$/,zc=/checked\s*(?:[^=]|=\s*.checked.)/i,md=/\/(java|ecma)script/i,nd=/^\s*<!(?:\[CDATA\[|\-\-)|[\]\-]{
2
}>\s*$/g,ja={
option:[1,"<select multiple='multiple'>","</select>"],legend:[1,"<fieldset>","</fieldset>"],thead:[1,"<table>","</table>"],tr:[2,"<table><tbody>","</tbody></table>"],td:[3,"<table><tbody><tr>","</tr></tbody></table>"],col:[2,"<table><tbody></tbody><colgroup>","</colgroup></table>"],area:[1,"<map>","</map>"],_default:[0,"",""]
},Ac=x(I),ec=Ac.appendChild(I.createElement("div"));

ja.optgroup=ja.option;
ja.tbody=ja.tfoot=ja.colgroup=ja.caption=ja.thead;
ja.th=ja.td;
l.support.htmlSerialize||(ja._default=[1,"X<div>","</div>"]);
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
var c=l(this),d=c.contents();
d.length?d.wrapAll(b):c.append(b)
})
},wrap:function(b){
var c=l.isFunction(b);
return this.each(function(d){
l(this).wrapAll(c?b.call(this,d):b)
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
if(!s(this[0]))return this.domManip(arguments,!1,function(b){
this.parentNode.insertBefore(b,this)
});
if(arguments.length){
var b=l.clean(arguments);
return this.pushStack(l.merge(b,
this),"before",this.selector)
}
},after:function(){
if(!s(this[0]))return this.domManip(arguments,!1,function(b){
this.parentNode.insertBefore(b,this.nextSibling)
});
if(arguments.length){
var b=l.clean(arguments);
return this.pushStack(l.merge(this,b),"after",this.selector)
}
},remove:function(b,c){
for(var d,j=0;
null!=(d=this[j]);
j++)if(!b||l.filter(b,[d]).length)!c&&1===d.nodeType&&(l.cleanData(d.getElementsByTagName("*")),l.cleanData([d])),d.parentNode&&d.parentNode.removeChild(d);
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
var d=this[0]||{

},j=0,q=this.length;
if(b===c)return 1===d.nodeType?d.innerHTML.replace(hd,""):c;
if("string"==typeof b&&!kd.test(b)&&(l.support.htmlSerialize||!dc.test(b))&&(l.support.leadingWhitespace||!cc.test(b))&&
!ja[(yc.exec(b)||["",""])[1].toLowerCase()]){
b=b.replace(xc,"<$1></$2>");
try{
for(;
j<q;
j++)d=this[j]||{

},1===d.nodeType&&(l.cleanData(d.getElementsByTagName("*")),d.innerHTML=b);
d=0
}catch(e){

}
}d&&this.empty().append(b)
},null,b,arguments.length)
},replaceWith:function(b){
return s(this[0])?this.length?this.pushStack(l(l.isFunction(b)?b():b),"replaceWith",b):this:l.isFunction(b)?this.each(function(c){
var d=l(this),j=d.html();
d.replaceWith(b.call(this,c,j))
}):("string"!=typeof b&&(b=l(b).detach()),this.each(function(){
var c=
this.nextSibling,d=this.parentNode;
l(this).remove();
c?l(c).before(b):l(d).append(b)
}))
},detach:function(b){
return this.remove(b,!0)
},domManip:function(b,d,j){
b=[].concat.apply([],b);
var q,e,n,p=0,f=b[0],m=[],C=this.length;
if(!l.support.checkClone&&1<C&&"string"==typeof f&&zc.test(f))return this.each(function(){
l(this).domManip(b,d,j)
});
if(l.isFunction(f))return this.each(function(q){
var e=l(this);
b[0]=f.call(this,q,d?e.html():c);
e.domManip(b,d,j)
});
if(this[0]){
q=l.buildFragment(b,this,m);
n=q.fragment;

e=n.firstChild;
1===n.childNodes.length&&(n=e);
if(e){
d=d&&l.nodeName(e,"tr");
for(q=q.cacheable||C-1;
p<C;
p++)j.call(d&&l.nodeName(this[p],"table")?this[p].getElementsByTagName("tbody")[0]||this[p].appendChild(this[p].ownerDocument.createElement("tbody")):this[p],p===q?n:l.clone(n,!0,!0))
}n=e=null;
m.length&&l.each(m,function(b,c){
c.src?l.ajax?l.ajax({
url:c.src,type:"GET",dataType:"script",async:!1,global:!1,"throws":!0
}):l.error("no ajax"):l.globalEval((c.text||c.textContent||c.innerHTML||"").replace(nd,
""));
c.parentNode&&c.parentNode.removeChild(c)
})
}return this
}
});
l.buildFragment=function(b,d,j){
var q,e,n,p=b[0];
return d=d||I,d=!d.nodeType&&d[0]||d,d=d.ownerDocument||d,1===b.length&&"string"==typeof p&&512>p.length&&d===I&&"<"===p.charAt(0)&&!ld.test(p)&&(l.support.checkClone||!zc.test(p))&&(l.support.html5Clone||!dc.test(p))&&(e=!0,q=l.fragments[p],n=q!==c),q||(q=d.createDocumentFragment(),l.clean(b,d,q,j),e&&(l.fragments[p]=n&&q)),{
fragment:q,cacheable:e
}
};
l.fragments={

};
l.each({
appendTo:"append",
prependTo:"prepend",insertBefore:"before",insertAfter:"after",replaceAll:"replaceWith"
},function(b,c){
l.fn[b]=function(d){
var j,q=0,e=[];
d=l(d);
var n=d.length;
j=1===this.length&&this[0].parentNode;
if((null==j||j&&11===j.nodeType&&1===j.childNodes.length)&&1===n)return d[c](this[0]),this;
for(;
q<n;
q++)j=(0<q?this.clone(!0):this).get(),l(d[q])[c](j),e=e.concat(j);
return this.pushStack(e,b,d.selector)
}
});
l.extend({
clone:function(b,c,d){
var j,q,e,n;
l.support.html5Clone||l.isXMLDoc(b)||!dc.test("<"+b.nodeName+
">")?n=b.cloneNode(!0):(ec.innerHTML=b.outerHTML,ec.removeChild(n=ec.firstChild));
if((!l.support.noCloneEvent||!l.support.noCloneChecked)&&(1===b.nodeType||11===b.nodeType)&&!l.isXMLDoc(b)){
v(b,n);
j=z(b);
q=z(n);
for(e=0;
j[e];
++e)q[e]&&v(j[e],q[e])
}if(c&&(y(b,n),d)){
j=z(b);
q=z(n);
for(e=0;
j[e];
++e)y(j[e],q[e])
}return n
},clean:function(b,c,d,j){
var q,e,n,p,f,m,C,r=c===I&&Ac,g=[];
if(!c||"undefined"==typeof c.createDocumentFragment)c=I;
for(q=0;
null!=(n=b[q]);
q++)if("number"==typeof n&&(n+=""),n){
if("string"==
typeof n)if(jd.test(n)){
r=r||x(c);
m=c.createElement("div");
r.appendChild(m);
n=n.replace(xc,"<$1></$2>");
e=(yc.exec(n)||["",""])[1].toLowerCase();
p=ja[e]||ja._default;
f=p[0];
for(m.innerHTML=p[1]+n+p[2];
f--;
)m=m.lastChild;
if(!l.support.tbody){
f=id.test(n);
p="table"===e&&!f?m.firstChild&&m.firstChild.childNodes:"<table>"===p[1]&&!f?m.childNodes:[];
for(e=p.length-1;
0<=e;
--e)l.nodeName(p[e],"tbody")&&!p[e].childNodes.length&&p[e].parentNode.removeChild(p[e])
}!l.support.leadingWhitespace&&cc.test(n)&&m.insertBefore(c.createTextNode(cc.exec(n)[0]),
m.firstChild);
n=m.childNodes;
m.parentNode.removeChild(m)
}else n=c.createTextNode(n);
n.nodeType?g.push(n):l.merge(g,n)
}m&&(n=m=r=null);
if(!l.support.appendChecked)for(q=0;
null!=(n=g[q]);
q++)l.nodeName(n,"input")?A(n):"undefined"!=typeof n.getElementsByTagName&&l.grep(n.getElementsByTagName("input"),A);
if(d){
b=function(b){
if(!b.type||md.test(b.type))return j?j.push(b.parentNode?b.parentNode.removeChild(b):b):d.appendChild(b)
};
for(q=0;
null!=(n=g[q]);
q++)if(!l.nodeName(n,"script")||!b(n))d.appendChild(n),
"undefined"!=typeof n.getElementsByTagName&&(C=l.grep(l.merge([],n.getElementsByTagName("script")),b),g.splice.apply(g,[q+1,0].concat(C)),q+=C.length)
}return g
},cleanData:function(b,c){
for(var d,j,q,e,n=0,p=l.expando,f=l.cache,m=l.support.deleteExpando,C=l.event.special;
null!=(q=b[n]);
n++)if(c||l.acceptData(q))if(d=(j=q[p])&&f[j]){
if(d.events)for(e in d.events)C[e]?l.event.remove(q,e):l.removeEvent(q,e,d.handle);
f[j]&&(delete f[j],m?delete q[p]:q.removeAttribute?q.removeAttribute(p):q[p]=null,l.deletedIds.push(j))
}
}
});

var Lb,Aa;
l.uaMatch=function(b){
b=b.toLowerCase();
b=/(chrome)[ \/]([\w.]+)/.exec(b)||/(webkit)[ \/]([\w.]+)/.exec(b)||/(opera)(?:.*version|)[ \/]([\w.]+)/.exec(b)||/(msie) ([\w.]+)/.exec(b)||0>b.indexOf("compatible")&&/(mozilla)(?:.*? rv:([\w.]+)|)/.exec(b)||[];
return{
browser:b[1]||"",version:b[2]||"0"
}
};
Lb=l.uaMatch(j.userAgent);
Aa={

};
Lb.browser&&(Aa[Lb.browser]=!0,Aa.version=Lb.version);
Aa.chrome?Aa.webkit=!0:Aa.webkit&&(Aa.safari=!0);
l.browser=Aa;
l.sub=function(){
function b(c,d){
return new b.fn.init(c,
d)
}l.extend(!0,b,this);
b.superclass=this;
b.fn=b.prototype=this();
b.fn.constructor=b;
b.sub=this.sub;
b.fn.init=function(d,j){
return j&&j instanceof l&&!(j instanceof b)&&(j=b(j)),l.fn.init.call(this,d,j,c)
};
b.fn.init.prototype=b.fn;
var c=b(I);
return b
};
var ia,Ja,Ka,fc=/alpha\([^)]*\)/i,od=/opacity=([^)]*)/,pd=/^(top|right|bottom|left)$/,qd=/^(none|table(?!-c[ea]).+)/,Bc=/^margin/,Nc=RegExp("^("+ha+")(.*)$","i"),vb=RegExp("^("+ha+")(?!px)[a-z%]+$","i"),rd=RegExp("^([-+])=("+ha+")","i"),Ob={

},sd={
position:"absolute",
visibility:"hidden",display:"block"
},Cc={
letterSpacing:0,fontWeight:400
},Ba=["Top","Right","Bottom","Left"],kc=["Webkit","O","Moz","ms"],td=l.fn.toggle;
l.fn.extend({
css:function(b,d){
return l.access(this,function(b,d,j){
return j!==c?l.style(b,d,j):l.css(b,d)
},b,d,1<arguments.length)
},show:function(){
return r(this,!0)
},hide:function(){
return r(this)
},toggle:function(b,c){
var d="boolean"==typeof b;
return l.isFunction(b)&&l.isFunction(c)?td.apply(this,arguments):this.each(function(){
(d?b:H(this))?l(this).show():
l(this).hide()
})
}
});
l.extend({
cssHooks:{
opacity:{
get:function(b,c){
if(c){
var d=ia(b,"opacity");
return""===d?"1":d
}
}
}
},cssNumber:{
fillOpacity:!0,fontWeight:!0,lineHeight:!0,opacity:!0,orphans:!0,widows:!0,zIndex:!0,zoom:!0
},cssProps:{
"float":l.support.cssFloat?"cssFloat":"styleFloat"
},style:function(b,d,j,q){
if(b&&!(3===b.nodeType||8===b.nodeType||!b.style)){
var e,n,p,f=l.camelCase(d),m=b.style;
d=l.cssProps[f]||(l.cssProps[f]=E(m,f));
p=l.cssHooks[d]||l.cssHooks[f];
if(j===c)return p&&"get"in p&&(e=
p.get(b,!1,q))!==c?e:m[d];
n=typeof j;
"string"===n&&(e=rd.exec(j))&&(j=(e[1]+1)*e[2]+parseFloat(l.css(b,d)),n="number");
if(!(null==j||"number"===n&&isNaN(j)))if("number"===n&&!l.cssNumber[f]&&(j+="px"),!p||!("set"in p)||(j=p.set(b,j,q))!==c)try{
m[d]=j
}catch(C){

}
}
},css:function(b,d,j,q){
var e,n,p,f=l.camelCase(d);
return d=l.cssProps[f]||(l.cssProps[f]=E(b.style,f)),p=l.cssHooks[d]||l.cssHooks[f],p&&"get"in p&&(e=p.get(b,!0,q)),e===c&&(e=ia(b,d)),"normal"===e&&d in Cc&&(e=Cc[d]),j||q!==c?(n=parseFloat(e),
j||l.isNumeric(n)?n||0:e):e
},swap:function(b,c,d){
var j,q={

};
for(j in c)q[j]=b.style[j],b.style[j]=c[j];
d=d.call(b);
for(j in c)b.style[j]=q[j];
return d
}
});
b.getComputedStyle?ia=function(c,d){
var j,q,e,n,p=b.getComputedStyle(c,null),f=c.style;
return p&&(j=p[d],""===j&&!l.contains(c.ownerDocument,c)&&(j=l.style(c,d)),vb.test(j)&&Bc.test(d)&&(q=f.width,e=f.minWidth,n=f.maxWidth,f.minWidth=f.maxWidth=f.width=j,j=p.width,f.width=q,f.minWidth=e,f.maxWidth=n)),j
}:I.documentElement.currentStyle&&(ia=function(b,
c){
var d,j,q=b.currentStyle&&b.currentStyle[c],e=b.style;
return null==q&&e&&e[c]&&(q=e[c]),vb.test(q)&&!pd.test(c)&&(d=e.left,j=b.runtimeStyle&&b.runtimeStyle.left,j&&(b.runtimeStyle.left=b.currentStyle.left),e.left="fontSize"===c?"1em":q,q=e.pixelLeft+"px",e.left=d,j&&(b.runtimeStyle.left=j)),""===q?"auto":q
});
l.each(["height","width"],function(b,c){
l.cssHooks[c]={
get:function(b,d,j){
if(d)return 0===b.offsetWidth&&qd.test(ia(b,"display"))?l.swap(b,sd,function(){
return P(b,c,j)
}):P(b,c,j)
},set:function(b,
d,j){
return J(b,d,j?K(b,c,j,l.support.boxSizing&&"border-box"===l.css(b,"boxSizing")):0)
}
}
});
l.support.opacity||(l.cssHooks.opacity={
get:function(b,c){
return od.test((c&&b.currentStyle?b.currentStyle.filter:b.style.filter)||"")?0.01*parseFloat(RegExp.$1)+"":c?"1":""
},set:function(b,c){
var d=b.style,j=b.currentStyle,q=l.isNumeric(c)?"alpha(opacity="+100*c+")":"",e=j&&j.filter||d.filter||"";
d.zoom=1;
if(!(1<=c&&""===l.trim(e.replace(fc,""))&&d.removeAttribute&&(d.removeAttribute("filter"),j&&!j.filter)))d.filter=
fc.test(e)?e.replace(fc,q):e+" "+q
}
});
l(function(){
l.support.reliableMarginRight||(l.cssHooks.marginRight={
get:function(b,c){
return l.swap(b,{
display:"inline-block"
},function(){
if(c)return ia(b,"marginRight")
})
}
});
!l.support.pixelPosition&&l.fn.position&&l.each(["top","left"],function(b,c){
l.cssHooks[c]={
get:function(b,d){
if(d){
var j=ia(b,c);
return vb.test(j)?l(b).position()[c]+"px":j
}
}
}
})
});
l.expr&&l.expr.filters&&(l.expr.filters.hidden=function(b){
return 0===b.offsetWidth&&0===b.offsetHeight||!l.support.reliableHiddenOffsets&&
"none"===(b.style&&b.style.display||ia(b,"display"))
},l.expr.filters.visible=function(b){
return!l.expr.filters.hidden(b)
});
l.each({
margin:"",padding:"",border:"Width"
},function(b,c){
l.cssHooks[b+c]={
expand:function(d){
var j="string"==typeof d?d.split(" "):[d],q={

};
for(d=0;
4>d;
d++)q[b+Ba[d]+c]=j[d]||j[d-2]||j[0];
return q
}
};
Bc.test(b)||(l.cssHooks[b+c].set=J)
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
var d=l(this).val();
return null==d?null:l.isArray(d)?l.map(d,function(b){
return{
name:c.name,value:b.replace(Dc,"\r\n")
}
}):{
name:c.name,value:d.replace(Dc,"\r\n")
}
}).get()
}
});

l.param=function(b,d){
var j,q=[],e=function(b,c){
c=l.isFunction(c)?c():null==c?"":c;
q[q.length]=encodeURIComponent(b)+"="+encodeURIComponent(c)
};
d===c&&(d=l.ajaxSettings&&l.ajaxSettings.traditional);
if(l.isArray(b)||b.jquery&&!l.isPlainObject(b))l.each(b,function(){
e(this.name,this.value)
});
else for(j in b)Q(j,b[j],d,e);
return q.join("&").replace(ud,"+")
};
var Ya,Ia,xd=/#.*$/,yd=/^(.*?):[ \t]*([^\r\n]*)\r?$/mg,zd=/^(?:GET|HEAD)$/,Ad=/^\/\//,Ec=/\?/,Bd=/<script\b[^<]*(?:(?!<\/script>)<[^<]*)*<\/script>/gi,
Cd=/([?&])_=[^&]*/,Fc=/^([\w\+\.\-]+:)(?:\/\/([^\/?#:]*)(?::(\d+)|)|)/,Gc=l.fn.load,Pb={

},Hc={

},Ic=["*/"]+["*"];
try{
Ia=T.href
}catch(Kd){
Ia=I.createElement("a"),Ia.href="",Ia=Ia.href
}Ya=Fc.exec(Ia.toLowerCase())||[];
l.fn.load=function(b,d,j){
if("string"!=typeof b&&Gc)return Gc.apply(this,arguments);
if(!this.length)return this;
var q,e,n,p=this,f=b.indexOf(" ");
return 0<=f&&(q=b.slice(f,b.length),b=b.slice(0,f)),l.isFunction(d)?(j=d,d=c):d&&"object"==typeof d&&(e="POST"),l.ajax({
url:b,type:e,dataType:"html",
data:d,complete:function(b,c){
j&&p.each(j,n||[b.responseText,c,b])
}
}).done(function(b){
n=arguments;
p.html(q?l("<div>").append(b.replace(Bd,"")).find(q):b)
}),this
};
l.each("ajaxStart ajaxStop ajaxComplete ajaxError ajaxSuccess ajaxSend".split(" "),function(b,c){
l.fn[c]=function(b){
return this.on(c,b)
}
});
l.each(["get","post"],function(b,d){
l[d]=function(b,j,q,e){
return l.isFunction(j)&&(e=e||q,q=j,j=c),l.ajax({
type:d,url:b,data:j,success:q,dataType:e
})
}
});
l.extend({
getScript:function(b,d){
return l.get(b,
c,d,"script")
},getJSON:function(b,c,d){
return l.get(b,c,d,"json")
},ajaxSetup:function(b,c){
return c?N(b,l.ajaxSettings):(c=b,b=l.ajaxSettings),N(b,c),b
},ajaxSettings:{
url:Ia,isLocal:/^(?:about|app|app\-storage|.+\-extension|file|res|widget):$/.test(Ya[1]),global:!0,type:"GET",contentType:"application/x-www-form-urlencoded;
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
},ajaxPrefilter:G(Pb),ajaxTransport:G(Hc),ajax:function(b,d){
function j(b,d,n,m){
var r,F,aa,I,J,Z=d;
if(2!==T){
T=2;
f&&clearTimeout(f);
p=c;
e=m||"";
t.readyState=0<b?4:0;
if(n){
I=g;
m=t;
var E,K,ha,la,s=I.contents,v=I.dataTypes,H=I.responseFields;
for(K in H)K in n&&(m[H[K]]=n[K]);
for(;
"*"===v[0];
)v.shift(),
E===c&&(E=I.mimeType||m.getResponseHeader("content-type"));
if(E)for(K in s)if(s[K]&&s[K].test(E)){
v.unshift(K);
break
}if(v[0]in n)ha=v[0];
else{
for(K in n){
if(!v[0]||I.converters[K+" "+v[0]]){
ha=K;
break
}la||(la=K)
}ha=ha||la
}I=n=ha?(ha!==v[0]&&v.unshift(ha),n[ha]):void 0
}if(200<=b&&300>b||304===b)if(g.ifModified&&(J=t.getResponseHeader("Last-Modified"),J&&(l.lastModified[q]=J),J=t.getResponseHeader("Etag"),J&&(l.etag[q]=J)),304===b)Z="notmodified",r=!0;
else{
var da;
a:{
r=g;
F=I;
var x,Z=r.dataTypes.slice();

n=Z[0];
E={

};
K=0;
r.dataFilter&&(F=r.dataFilter(F,r.dataType));
if(Z[1])for(da in r.converters)E[da.toLowerCase()]=r.converters[da];
for(;
aa=Z[++K];
)if("*"!==aa){
if("*"!==n&&n!==aa){
da=E[n+" "+aa]||E["* "+aa];
if(!da)for(x in E)if(J=x.split(" "),J[1]===aa&&(da=E[n+" "+J[0]]||E["* "+J[0]])){
!0===da?da=E[x]:!0!==E[x]&&(aa=J[0],Z.splice(K--,0,aa));
break
}if(!0!==da)if(da&&r["throws"])F=da(F);
else try{
F=da(F)
}catch(R){
da={
state:"parsererror",error:da?R:"No conversion from "+n+" to "+aa
};
break a
}
}n=aa
}da={
state:"success",
data:F
}
}r=da;
Z=r.state;
F=r.data;
aa=r.error;
r=!aa
}else if(aa=Z,!Z||b)Z="error",0>b&&(b=0);
t.status=b;
t.statusText=(d||Z)+"";
r?Y.resolveWith(u,[F,Z,t]):Y.rejectWith(u,[t,Z,aa]);
t.statusCode(D);
D=c;
C&&B.trigger("ajax"+(r?"Success":"Error"),[t,g,r?F:aa]);
M.fireWith(u,[t,Z]);
C&&(B.trigger("ajaxComplete",[t,g]),--l.active||l.event.trigger("ajaxStop"))
}
}"object"==typeof b&&(d=b,b=c);
d=d||{

};
var q,e,n,p,f,m,C,r,g=l.ajaxSetup({

},d),u=g.context||g,B=u!==g&&(u.nodeType||u instanceof l)?l(u):l.event,Y=l.Deferred(),
M=l.Callbacks("once memory"),D=g.statusCode||{

},F={

},aa={

},T=0,I="canceled",t={
readyState:0,setRequestHeader:function(b,c){
if(!T){
var d=b.toLowerCase();
b=aa[d]=aa[d]||b;
F[b]=c
}return this
},getAllResponseHeaders:function(){
return 2===T?e:null
},getResponseHeader:function(b){
var d;
if(2===T){
if(!n)for(n={

};
d=yd.exec(e);
)n[d[1].toLowerCase()]=d[2];
d=n[b.toLowerCase()]
}return d===c?null:d
},overrideMimeType:function(b){
return T||(g.mimeType=b),this
},abort:function(b){
return b=b||I,p&&p.abort(b),j(0,b),this
}
};

Y.promise(t);
t.success=t.done;
t.error=t.fail;
t.complete=M.add;
t.statusCode=function(b){
if(b){
var c;
if(2>T)for(c in b)D[c]=[D[c],b[c]];
else c=b[t.status],t.always(c)
}return this
};
g.url=((b||g.url)+"").replace(xd,"").replace(Ad,Ya[1]+"//");
g.dataTypes=l.trim(g.dataType||"*").toLowerCase().split(qa);
null==g.crossDomain&&(m=Fc.exec(g.url.toLowerCase())||!1,g.crossDomain=m&&m.join(":")+(m[3]?"":"http:"===m[1]?80:443)!==Ya.join(":")+(Ya[3]?"":"http:"===Ya[1]?80:443));
g.data&&g.processData&&"string"!=typeof g.data&&
(g.data=l.param(g.data,g.traditional));
V(Pb,g,d,t);
if(2===T)return t;
C=g.global;
g.type=g.type.toUpperCase();
g.hasContent=!zd.test(g.type);
C&&0===l.active++&&l.event.trigger("ajaxStart");
if(!g.hasContent&&(g.data&&(g.url+=(Ec.test(g.url)?"&":"?")+g.data,delete g.data),q=g.url,!1===g.cache)){
m=l.now();
var J=g.url.replace(Cd,"$1_="+m);
g.url=J+(J===g.url?(Ec.test(g.url)?"&":"?")+"_="+m:"")
}(g.data&&g.hasContent&&!1!==g.contentType||d.contentType)&&t.setRequestHeader("Content-Type",g.contentType);
g.ifModified&&
(q=q||g.url,l.lastModified[q]&&t.setRequestHeader("If-Modified-Since",l.lastModified[q]),l.etag[q]&&t.setRequestHeader("If-None-Match",l.etag[q]));
t.setRequestHeader("Accept",g.dataTypes[0]&&g.accepts[g.dataTypes[0]]?g.accepts[g.dataTypes[0]]+("*"!==g.dataTypes[0]?", "+Ic+";
 q=0.01":""):g.accepts["*"]);
for(r in g.headers)t.setRequestHeader(r,g.headers[r]);
if(!g.beforeSend||!1!==g.beforeSend.call(u,t,g)&&2!==T){
I="abort";
for(r in{
success:1,error:1,complete:1
})t[r](g[r]);
if(p=V(Hc,g,d,t)){
t.readyState=
1;
C&&B.trigger("ajaxSend",[t,g]);
g.async&&0<g.timeout&&(f=setTimeout(function(){
t.abort("timeout")
},g.timeout));
try{
T=1,p.send(F,j)
}catch(Z){
if(2>T)j(-1,Z);
else throw Z;

}
}else j(-1,"No Transport");
return t
}return t.abort()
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
l.ajaxPrefilter("json jsonp",function(d,j,q){
var e,n,p,f=d.data,m=d.url,r=!1!==
d.jsonp,C=r&&Mb.test(m),g=r&&!C&&"string"==typeof f&&!(d.contentType||"").indexOf("application/x-www-form-urlencoded")&&Mb.test(f);
if("jsonp"===d.dataTypes[0]||C||g)return e=d.jsonpCallback=l.isFunction(d.jsonpCallback)?d.jsonpCallback():d.jsonpCallback,n=b[e],C?d.url=m.replace(Mb,"$1"+e):g?d.data=f.replace(Mb,"$1"+e):r&&(d.url+=(Dd.test(m)?"&":"?")+d.jsonp+"="+e),d.converters["script json"]=function(){
return p||l.error(e+" was not called"),p[0]
},d.dataTypes[0]="json",b[e]=function(){
p=arguments
},
q.always(function(){
b[e]=n;
d[e]&&(d.jsonpCallback=j.jsonpCallback,Jc.push(e));
p&&l.isFunction(n)&&n(p[0]);
p=n=c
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
var d,
j=I.head||I.getElementsByTagName("head")[0]||I.documentElement;
return{
send:function(q,e){
d=I.createElement("script");
d.async="async";
b.scriptCharset&&(d.charset=b.scriptCharset);
d.src=b.url;
d.onload=d.onreadystatechange=function(b,q){
if(q||!d.readyState||/loaded|complete/.test(d.readyState))d.onload=d.onreadystatechange=null,j&&d.parentNode&&j.removeChild(d),d=c,q||e(200,"success")
};
j.insertBefore(d,j.firstChild)
},abort:function(){
d&&d.onload(0,1)
}
}
}
});
var Za,gc=b.ActiveXObject?function(){
for(var b in Za)Za[b](0,
1)
}:!1,Fd=0;
l.ajaxSettings.xhr=b.ActiveXObject?function(){
var c;
if(!(c=!this.isLocal&&O()))a:{
try{
c=new b.ActiveXObject("Microsoft.XMLHTTP");
break a
}catch(d){

}c=void 0
}return c
}:O;
var hc=l.ajaxSettings.xhr();
l.extend(l.support,{
ajax:!!hc,cors:!!hc&&"withCredentials"in hc
});
l.support.ajax&&l.ajaxTransport(function(d){
if(!d.crossDomain||l.support.cors){
var j;
return{
send:function(q,e){
var n,p,f=d.xhr();
d.username?f.open(d.type,d.url,d.async,d.username,d.password):f.open(d.type,d.url,d.async);
if(d.xhrFields)for(p in d.xhrFields)f[p]=
d.xhrFields[p];
d.mimeType&&f.overrideMimeType&&f.overrideMimeType(d.mimeType);
!d.crossDomain&&!q["X-Requested-With"]&&(q["X-Requested-With"]="XMLHttpRequest");
try{
for(p in q)f.setRequestHeader(p,q[p])
}catch(m){

}f.send(d.hasContent&&d.data||null);
j=function(b,q){
var p,m,r,C,g;
try{
if(j&&(q||4===f.readyState))if(j=c,n&&(f.onreadystatechange=l.noop,gc&&delete Za[n]),q)4!==f.readyState&&f.abort();
else{
p=f.status;
r=f.getAllResponseHeaders();
C={

};
(g=f.responseXML)&&g.documentElement&&(C.xml=g);
try{
C.text=
f.responseText
}catch(u){

}try{
m=f.statusText
}catch(B){
m=""
}!p&&d.isLocal&&!d.crossDomain?p=C.text?200:404:1223===p&&(p=204)
}
}catch(Y){
q||e(-1,Y)
}C&&e(p,m,C,r)
};
d.async?4===f.readyState?setTimeout(j,0):(n=++Fd,gc&&(Za||(Za={

},l(b).unload(gc)),Za[n]=j),f.onreadystatechange=j):j()
},abort:function(){
j&&j(0,1)
}
}
}
});
var wb,Nb,Gd=/^(?:toggle|show|hide)$/,Hd=RegExp("^(?:([-+])=|)("+ha+")([a-z%]*)$","i"),Id=/queueHooks$/,xb=[function(b,c,d){
var j,q,e,n,p,f,m=this,r=b.style,C={

},g=[],u=b.nodeType&&H(b);
d.queue||
(p=l._queueHooks(b,"fx"),null==p.unqueued&&(p.unqueued=0,f=p.empty.fire,p.empty.fire=function(){
p.unqueued||f()
}),p.unqueued++,m.always(function(){
m.always(function(){
p.unqueued--;
l.queue(b,"fx").length||p.empty.fire()
})
}));
1===b.nodeType&&("height"in c||"width"in c)&&(d.overflow=[r.overflow,r.overflowX,r.overflowY],"inline"===l.css(b,"display")&&"none"===l.css(b,"float")&&(!l.support.inlineBlockNeedsLayout||"inline"===L(b.nodeName)?r.display="inline-block":r.zoom=1));
d.overflow&&(r.overflow="hidden",
l.support.shrinkWrapBlocks||m.done(function(){
r.overflow=d.overflow[0];
r.overflowX=d.overflow[1];
r.overflowY=d.overflow[2]
}));
for(j in c)q=c[j],Gd.exec(q)&&(delete c[j],q!==(u?"hide":"show")&&g.push(j));
if(q=g.length){
e=l._data(b,"fxshow")||l._data(b,"fxshow",{

});
u?l(b).show():m.done(function(){
l(b).hide()
});
m.done(function(){
var c;
l.removeData(b,"fxshow",!0);
for(c in C)l.style(b,c,C[c])
});
for(j=0;
j<q;
j++)c=g[j],n=m.createTween(c,u?e[c]:0),C[c]=e[c]||l.style(b,c),c in e||(e[c]=n.start,u&&(n.end=n.start,
n.start="width"===c||"height"===c?1:0))
}
}],$a={
"*":[function(b,c){
var d,j,q=this.createTween(b,c),e=Hd.exec(c),n=q.cur(),p=+n||0,f=1,m=20;
if(e){
d=+e[2];
j=e[3]||(l.cssNumber[b]?"":"px");
if("px"!==j&&p){
p=l.css(q.elem,b,!0)||d||1;
do f=f||".5",p/=f,l.style(q.elem,b,p+j);
while(f!==(f=q.cur()/n)&&1!==f&&--m)
}q.unit=j;
q.start=p;
q.end=e[1]?p+(e[1]+1)*d:d
}return q
}]
};
l.Animation=l.extend(S,{
tweener:function(b,c){
l.isFunction(b)?(c=b,b=["*"]):b=b.split(" ");
for(var d,j=0,q=b.length;
j<q;
j++)d=b[j],$a[d]=$a[d]||
[],$a[d].unshift(c)
},prefilter:function(b,c){
c?xb.unshift(b):xb.push(b)
}
});
l.Tween=p;
p.prototype={
constructor:p,init:function(b,c,d,j,q,e){
this.elem=b;
this.prop=d;
this.easing=q||"swing";
this.options=c;
this.start=this.now=this.cur();
this.end=j;
this.unit=e||(l.cssNumber[d]?"":"px")
},cur:function(){
var b=p.propHooks[this.prop];
return b&&b.get?b.get(this):p.propHooks._default.get(this)
},run:function(b){
var c,d=p.propHooks[this.prop];
return this.options.duration?this.pos=c=l.easing[this.easing](b,this.options.duration*
b,0,1,this.options.duration):this.pos=c=b,this.now=(this.end-this.start)*c+this.start,this.options.step&&this.options.step.call(this.elem,this.now,this),d&&d.set?d.set(this):p.propHooks._default.set(this),this
}
};
p.prototype.init.prototype=p.prototype;
p.propHooks={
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
p.propHooks.scrollTop=p.propHooks.scrollLeft={
set:function(b){
b.elem.nodeType&&b.elem.parentNode&&(b.elem[b.prop]=b.now)
}
};
l.each(["toggle","show","hide"],function(b,c){
var d=l.fn[c];
l.fn[c]=function(j,q,e){
return null==j||"boolean"==typeof j||!b&&l.isFunction(j)&&l.isFunction(q)?d.apply(this,arguments):this.animate(u(c,!0),j,q,e)
}
});
l.fn.extend({
fadeTo:function(b,c,d,j){
return this.filter(H).css("opacity",
0).show().end().animate({
opacity:c
},b,d,j)
},animate:function(b,c,d,j){
var q=l.isEmptyObject(b),e=l.speed(c,d,j);
c=function(){
var c=S(this,l.extend({

},b),e);
q&&c.stop(!0)
};
return q||!1===e.queue?this.each(c):this.queue(e.queue,c)
},stop:function(b,d,j){
var q=function(b){
var c=b.stop;
delete b.stop;
c(j)
};
return"string"!=typeof b&&(j=d,d=b,b=c),d&&!1!==b&&this.queue(b||"fx",[]),this.each(function(){
var c=!0,d=null!=b&&b+"queueHooks",e=l.timers,n=l._data(this);
if(d)n[d]&&n[d].stop&&q(n[d]);
else for(d in n)n[d]&&
n[d].stop&&Id.test(d)&&q(n[d]);
for(d=e.length;
d--;
)e[d].elem===this&&(null==b||e[d].queue===b)&&(e[d].anim.stop(j),c=!1,e.splice(d,1));
(c||!j)&&l.dequeue(this,b)
})
}
});
l.each({
slideDown:u("show"),slideUp:u("hide"),slideToggle:u("toggle"),fadeIn:{
opacity:"show"
},fadeOut:{
opacity:"hide"
},fadeToggle:{
opacity:"toggle"
}
},function(b,c){
l.fn[b]=function(b,d,j){
return this.animate(c,b,d,j)
}
});
l.speed=function(b,c,d){
var j=b&&"object"==typeof b?l.extend({

},b):{
complete:d||!d&&c||l.isFunction(b)&&b,duration:b,
easing:d&&c||c&&!l.isFunction(c)&&c
};
j.duration=l.fx.off?0:"number"==typeof j.duration?j.duration:j.duration in l.fx.speeds?l.fx.speeds[j.duration]:l.fx.speeds._default;
if(null==j.queue||!0===j.queue)j.queue="fx";
return j.old=j.complete,j.complete=function(){
l.isFunction(j.old)&&j.old.call(this);
j.queue&&l.dequeue(this,j.queue)
},j
};
l.easing={
linear:function(b){
return b
},swing:function(b){
return 0.5-Math.cos(b*Math.PI)/2
}
};
l.timers=[];
l.fx=p.prototype.init;
l.fx.tick=function(){
for(var b,c=l.timers,
d=0;
d<c.length;
d++)b=c[d],!b()&&c[d]===b&&c.splice(d--,1);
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
var d,j,q,e,n,p,f,m={
top:0,left:0
},r=this[0],C=r&&r.ownerDocument;
if(C)return(j=C.body)===r?l.offset.bodyOffset(r):(d=C.documentElement,l.contains(d,r)?("undefined"!=typeof r.getBoundingClientRect&&(m=r.getBoundingClientRect()),q=D(C),e=d.clientTop||j.clientTop||0,n=d.clientLeft||j.clientLeft||0,p=q.pageYOffset||d.scrollTop,f=q.pageXOffset||d.scrollLeft,{
top:m.top+p-e,left:m.left+f-n
}):m)
};
l.offset={
bodyOffset:function(b){
var c=b.offsetTop,
d=b.offsetLeft;
return l.support.doesNotIncludeMarginInBodyOffset&&(c+=parseFloat(l.css(b,"marginTop"))||0,d+=parseFloat(l.css(b,"marginLeft"))||0),{
top:c,left:d
}
},setOffset:function(b,c,d){
var j=l.css(b,"position");
"static"===j&&(b.style.position="relative");
var q=l(b),e=q.offset(),n=l.css(b,"top"),p=l.css(b,"left"),f={

},m={

},r,C;
("absolute"===j||"fixed"===j)&&-1<l.inArray("auto",[n,p])?(m=q.position(),r=m.top,C=m.left):(r=parseFloat(n)||0,C=parseFloat(p)||0);
l.isFunction(c)&&(c=c.call(b,d,e));
null!=
c.top&&(f.top=c.top-e.top+r);
null!=c.left&&(f.left=c.left-e.left+C);
"using"in c?c.using.call(b,f):q.css(f)
}
};
l.fn.extend({
position:function(){
if(this[0]){
var b=this[0],c=this.offsetParent(),d=this.offset(),j=Kc.test(c[0].nodeName)?{
top:0,left:0
}:c.offset();
return d.top-=parseFloat(l.css(b,"marginTop"))||0,d.left-=parseFloat(l.css(b,"marginLeft"))||0,j.top+=parseFloat(l.css(c[0],"borderTopWidth"))||0,j.left+=parseFloat(l.css(c[0],"borderLeftWidth"))||0,{
top:d.top-j.top,left:d.left-j.left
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
},function(b,d){
var j=/Y/.test(d);
l.fn[b]=function(q){
return l.access(this,function(b,q,e){
var n=D(b);
if(e===c)return n?d in n?n[d]:n.document.documentElement[q]:b[q];
n?n.scrollTo(j?l(n).scrollLeft():e,j?e:l(n).scrollTop()):b[q]=e
},b,q,arguments.length,null)
}
});
l.each({
Height:"height",Width:"width"
},function(b,d){
l.each({
padding:"inner"+
b,content:d,"":"outer"+b
},function(j,q){
l.fn[q]=function(q,e){
var n=arguments.length&&(j||"boolean"!=typeof q),p=j||(!0===q||!0===e?"margin":"border");
return l.access(this,function(d,j,q){
var e;
return l.isWindow(d)?d.document.documentElement["client"+b]:9===d.nodeType?(e=d.documentElement,Math.max(d.body["scroll"+b],e["scroll"+b],d.body["offset"+b],e["offset"+b],e["client"+b])):q===c?l.css(d,j,q,p):l.style(d,j,q,p)
},d,n?q:c,n,null)
}
})
});
b.jQuery=b.$=l;
"function"==typeof define&&define.amd&&define.amd.jQuery&&
define("jquery",[],function(){
return l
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
var f=function(c){
b.__addToManager(c)
};

this.context.addEventListener("canplaythrough",f,!0);
window.setTimeout(function(){
b.context.removeEventListener("canplaythrough",f,!0);
f("timeout")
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
var c,d=this.settings.flashMediaElement,e,f={
flashvars:b.join("&"),quality:"high",bgcolor:"#000000",wmode:"transparent",allowscriptaccess:"always",allowfullscreen:"true"
};
if(navigator.userAgent.match(/MSIE/)){
c=document.createElement("div");
document.getElementsByTagName("body")[0].appendChild(c);
var g=document.createElement("object");

g.id="jukebox-flashstream-"+this.id;
g.setAttribute("type","application/x-shockwave-flash");
g.setAttribute("classid","clsid:d27cdb6e-ae6d-11cf-96b8-444553540000");
g.setAttribute("width","0");
g.setAttribute("height","0");
f.movie=d+"?x="+(Date.now?Date.now():+new Date);
f.flashvars=b.join("&amp;
");
for(e in f)b=document.createElement("param"),b.setAttribute("name",e),b.setAttribute("value",f[e]),g.appendChild(b);
c.outerHTML=g.outerHTML;
this.context=document.getElementById("jukebox-flashstream-"+this.id)
}else{
c=
document.createElement("embed");
c.id="jukebox-flashstream-"+this.id;
c.setAttribute("type","application/x-shockwave-flash");
c.setAttribute("width","100");
c.setAttribute("height","100");
f.play=!1;
f.loop=!1;
f.src=d+"?x="+(Date.now?Date.now():+new Date);
for(e in f)c.setAttribute(e,f[e]);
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
for(var f in d)if(e>=d[f].start&&e<=
d[f].end){
b=f;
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
d,e,f=0,g=c.length;
f<g;
f++)if(e=c[f].e,c[f].m.length&&"object"===typeof c[f].m)for(var s=0,m=c[f].m.length;
s<m;
s++)if(d=c[f].m[s],""!==b.canPlayType(d)){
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
for(var f in c)d[f]=c[f];
d.autoplay=!1;
f=new jukebox.Player(d,b);
f.isClone=!0;
f.wasReady=!1;
return this.__clones[f.id]=f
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
var e=b[c],f=e.match(/\.([^\.]*)$/)[1];

if(f&&this.codecs[f])return e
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
}catch(f){
d=!1
}if(!d)if("undefined"!==typeof Audio)try{
new Audio
}catch(g){
e=!0
}else e=!0;
if(d){
var s="undefined"===typeof c.createGain?c.createGainNode():c.createGain();
s.gain.value=1;
s.connect(c.destination)
}var m=function(b){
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
m.prototype={
volume:function(b){
b=parseFloat(b);
if(0<=b&&1>=b){
this._volume=b;
d&&(s.gain.value=b);
for(var c in this._howls)if(this._howls.hasOwnProperty(c)&&!1===this._howls[c]._webAudio)for(b=0;
b<this._howls[c]._audioNode.length;
b++)this._howls[c]._audioNode[b].volume=this._howls[c]._volume*this._volume;
return this
}return d?s.gain.value:this._volume
},mute:function(){
this._setMuted(!0);
return this
},unmute:function(){
this._setMuted(!1);
return this
},_setMuted:function(b){
this._muted=b;
d&&(s.gain.value=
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
var e=c.createBuffer(1,1,22050),f=c.createBufferSource();
f.buffer=e;
f.connect(c.destination);
"undefined"===typeof f.start?
f.noteOn(0):f.start(0);
setTimeout(function(){
if(f.playbackState===f.PLAYING_STATE||f.playbackState===f.FINISHED_STATE)b._iOSEnabled=!0,b.iOSAutoEnable=!1,window.removeEventListener("touchend",d,!1)
},0)
};
window.addEventListener("touchend",d,!1);
return b
}
}
};
var t=null,x={

};
e||(t=new Audio,x={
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
var y=new m(x),v=function(b){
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
"undefined"!==typeof c&&c&&y.iOSAutoEnable&&y._enableiOSAudio();
y._howls.push(this);
this.load()
};
v.prototype={
load:function(){
var c=this,d=null;
if(e)c.on("loaderror",Error("No audio support."));
else{
for(var f=0;
f<c._urls.length;
f++){
var g,t;
if(c._format)g=c._format;
else if(t=c._urls[f],(g=/^data:audio\/([^;
,]+);
/i.exec(t))||(g=/\.([^.]+)$/.exec(t.split("?",1)[0])),g)g=g[1].toLowerCase();
else{
c.on("loaderror",Error("Could not extract format from passed URLs, please add format parameter."));

return
}if(x[g]){
d=c._urls[f];
break
}
}if(d){
c._src=d;
if(c._webAudio){
var s=d;
if(s in b)c._duration=b[s].duration,A(c);
else if(/^data:[^;
]+;
base64,/.test(s)){
d=atob(s.split(",")[1]);
f=new Uint8Array(d.length);
for(g=0;
g<d.length;
++g)f[g]=d.charCodeAt(g);
z(f.buffer,c,s)
}else{
var v=new XMLHttpRequest;
v.open("GET",s,!0);
v.responseType="arraybuffer";
v.onload=function(){
z(v.response,c,s)
};
v.onerror=function(){
c._webAudio&&(c._buffer=!0,c._webAudio=!1,c._audioNode=[],delete c._gainNode,delete b[s],c.load())
};

try{
v.send()
}catch(Q){
v.onerror()
}
}
}else{
var G=new Audio;
G.addEventListener("error",function(){
G.error&&4===G.error.code&&(m.noAudio=!0);
c.on("loaderror",{
type:G.error?G.error.code:0
})
},!1);
c._audioNode.push(G);
G.src=d;
G._pos=0;
G.preload="auto";
G.volume=y._muted?0:c._volume*y.volume();
var V=function(){
c._duration=Math.ceil(10*G.duration)/10;
0===Object.getOwnPropertyNames(c._sprite).length&&(c._sprite={
_default:[0,1E3*c._duration]
});
c._loaded||(c._loaded=!0,c.on("load"));
c._autoplay&&c.play();
G.removeEventListener("canplaythrough",
V,!1)
};
G.addEventListener("canplaythrough",V,!1);
G.load()
}return c
}c.on("loaderror",Error("No codec support for selected audio sources."))
}
},urls:function(b){
return b?(this.stop(),this._urls="string"===typeof b?[b]:b,this._loaded=!1,this.load(),this):this._urls
},play:function(d,e){
var f=this;
"function"===typeof d&&(e=d);
if(!d||"function"===typeof d)d="_default";
if(!f._loaded)return f.on("load",function(){
f.play(d,e)
}),f;
if(!f._sprite[d])return"function"===typeof e&&e(),f;
f._inactiveNode(function(m){
m._sprite=
d;
var g=0<m._pos?m._pos:f._sprite[d][0]/1E3,t=0;
f._webAudio?(t=f._sprite[d][1]/1E3-m._pos,0<m._pos&&(g=f._sprite[d][0]/1E3+g)):t=f._sprite[d][1]/1E3-(g-f._sprite[d][0]/1E3);
var s=!(!f._loop&&!f._sprite[d][2]),v="string"===typeof e?e:Math.round(Date.now()*Math.random())+"",x;
x=setTimeout(function(){
!f._webAudio&&s&&f.stop(v).play(d,v);
f._webAudio&&!s&&(f._nodeById(v).paused=!0,f._nodeById(v)._pos=0,f._clearEndTimer(v));
!f._webAudio&&!s&&f.stop(v);
f.on("end",v)
},1E3*(t/f._rate));
f._onendTimer.push({
timer:x,
id:v
});
if(f._webAudio){
x=f._sprite[d][0]/1E3;
var z=f._sprite[d][1]/1E3;
m.id=v;
m.paused=!1;
x=[s,x,z];
z=f._nodeById(v);
z.bufferSource=c.createBufferSource();
z.bufferSource.buffer=b[f._src];
z.bufferSource.connect(z.panner);
z.bufferSource.loop=x[0];
x[0]&&(z.bufferSource.loopStart=x[1],z.bufferSource.loopEnd=x[1]+x[2]);
z.bufferSource.playbackRate.value=f._rate;
f._playStart=c.currentTime;
m.gain.value=f._volume;
"undefined"===typeof m.bufferSource.start?s?m.bufferSource.noteGrainOn(0,g,86400):m.bufferSource.noteGrainOn(0,
g,t):s?m.bufferSource.start(0,g,86400):m.bufferSource.start(0,g,t)
}else if(4===m.readyState||!m.readyState&&navigator.isCocoonJS)m.readyState=4,m.id=v,m.currentTime=g,m.muted=y._muted||m.muted,m.volume=f._volume*y.volume(),setTimeout(function(){
m.play()
},0);
else{
f._clearEndTimer(v);
var A=d,O=e,W=function(){
f.play(A,O);
m.removeEventListener("canplaythrough",W,!1)
};
m.addEventListener("canplaythrough",W,!1);
return f
}f.on("play");
"function"===typeof e&&e(v);
return f
});
return f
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
e&&(d._webAudio?e.gain.value=b:e.volume=b*y.volume());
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
var f=d?e._nodeById(d):e._activeNode();
if(f)return 0<=b?(e.pause(d),f._pos=b,e.play(f._sprite,d),e):e._webAudio?f._pos+(c.currentTime-e._playStart):f.currentTime;
if(0<=b)return e;
for(f=0;
f<e._audioNode.length;
f++)if(e._audioNode[f].paused&&4===e._audioNode[f].readyState)return e._webAudio?e._audioNode[f]._pos:e._audioNode[f].currentTime
},pos3d:function(b,c,d,e){
var f=this;
c="undefined"===
typeof c||!c?0:c;
d="undefined"===typeof d||!d?-0.5:d;
if(!f._loaded)return f.on("play",function(){
f.pos3d(b,c,d,e)
}),f;
if(0<=b||0>b){
if(f._webAudio){
var m=e?f._nodeById(e):f._activeNode();
m&&(f._pos3d=[b,c,d],m.panner.setPosition(b,c,d),m.panner.panningModel=f._model||"HRTF")
}
}else return f._pos3d;
return f
},fade:function(b,c,d,e,f){
var m=this,g=Math.abs(b-c),t=b>c?"down":"up",g=g/0.01,s=d/g;
if(!m._loaded)return m.on("load",function(){
m.fade(b,c,d,e,f)
}),m;
m.volume(b,f);
for(var v=1;
v<=g;
v++)(function(){
var b=
Math.round(1E3*(m._volume+("up"===t?0.01:-0.01)*v))/1E3;
setTimeout(function(){
m.volume(b,f);
b===c&&e&&e()
},s*v)
})()
},fadeIn:function(b,c,d){
return this.volume(0).play().fade(0,b,c,d)
},fadeOut:function(b,c,d,e){
var f=this;
return f.fade(f._volume,b,c,function(){
d&&d();
f.pause(e);
f.on("end")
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
var f=navigator.isCocoonJS?"canplaythrough":"loadedmetadata",m=function(){
e.removeEventListener(f,m,!1);
b(e)
};
e.addEventListener(f,m,!1)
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
b[d].connect(s);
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
c=y._howls.indexOf(this);
null!==c&&0<=c&&y._howls.splice(c,1);
delete b[this._src]
}
};

if(d)var z=function(d,e,f){
c.decodeAudioData(d,function(c){
c&&(b[f]=c,A(e,c))
},function(b){
e.on("loaderror",b)
})
},A=function(b,c){
b._duration=c?c.duration:b._duration;
0===Object.getOwnPropertyNames(b._sprite).length&&(b._sprite={
_default:[0,1E3*b._duration]
});
b._loaded||(b._loaded=!0,b.on("load"));
b._autoplay&&b.play()
};
"function"===typeof define&&define.amd&&define(function(){
return{
Howler:y,Howl:v
}
});
"undefined"!==typeof exports&&(exports.Howler=y,exports.Howl=v);
"undefined"!==typeof window&&(window.Howler=
y,window.Howl=v)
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

},f=function(){
return d.apply(this instanceof e&&b?
this:b,c.concat(Array.prototype.slice.call(arguments)))
};
e.prototype=this.prototype;
f.prototype=new e;
return f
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
},getImagePixels:function(b,c,d,e,f){
var g=ig.$new("canvas");
g.width=b.width;
g.height=b.height;
var s=g.getContext("2d");
ig.System.SCALE.CRISP(g,s);
var E=ig.getVendorAttribute(s,"backingStorePixelRatio")||1;
ig.normalizeVendorAttribute(s,"getImageDataHD");
var H=b.width/E,r=b.height/E;
g.width=Math.ceil(H);
g.height=Math.ceil(r);
s.drawImage(b,0,0,H,r);
return 1===E?s.getImageData(c,d,e,f):s.getImageDataHD(c,d,e,f)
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
for(var d=ig._loadQueue[c],e=!0,f=0;
f<d.requires.length;
f++){
var g=d.requires[f];
ig.modules[g]?ig.modules[g].loaded||(e=!1):(e=!1,ig._loadScript(g,d.name))
}e&&d.body&&(ig._loadQueue.splice(c,1),d.loaded=!0,d.body(),b=!0,c--)
}if(b)ig._execModules();
else if(!ig.baked&&0==ig._waitForOnload&&0!=ig._loadQueue.length){
b=[];
for(c=0;
c<ig._loadQueue.length;
c++){
e=[];
g=ig._loadQueue[c].requires;
for(f=0;
f<g.length;
f++)d=ig.modules[g[f]],(!d||!d.loaded)&&e.push(g[f]);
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
b.ig.setAnimation=function(e,f){
var g=c++;
d[g]=!0;
var s=function(){
d[g]&&(b.requestAnimationFrame(s,f),e())
};
b.requestAnimationFrame(s,f);
return g
};
b.ig.clearAnimation=function(b){
delete d[b]
}
}else b.ig.setAnimation=function(c){
return b.setInterval(c,1E3/60)
},b.ig.clearAnimation=function(c){
b.clearInterval(c)
};
var e=!1,f=/xyz/.test(function(){
xyz
})?/\bparent\b/:/.*/,g=0;
b.ig.Class=function(){

};
var s=function(b){
var c=this.prototype,d={

},e;
for(e in b)"function"==
typeof b[e]&&"function"==typeof c[e]&&f.test(b[e])?(d[e]=c[e],c[e]=function(b,c){
return function(){
var e=this.parent;
this.parent=d[b];
var f=c.apply(this,arguments);
this.parent=e;
return f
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
}var x=this.prototype;
e=!0;

var y=new this;
e=!1;
for(var v in c)y[v]="function"==typeof c[v]&&"function"==typeof x[v]&&f.test(c[v])?function(b,c){
return function(){
var d=this.parent;
this.parent=x[b];
var e=c.apply(this,arguments);
this.parent=d;
return e
}
}(v,c[v]):c[v];
d.prototype=y;
d.prototype.constructor=d;
d.extend=b.ig.Class.extend;
d.inject=s;
d.classId=y.classId=++g;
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
this.height),d=this.width*b,e=this.height*b,f=ig.$new("canvas");
f.width=d;
f.height=e;
for(var g=f.getContext("2d"),s=g.getImageData(0,0,d,e),m=0;
m<e;
m++)for(var t=0;
t<d;
t++){
var x=4*(Math.floor(m/b)*this.width+Math.floor(t/b)),y=4*(m*d+t);
s.data[y]=c.data[x];
s.data[y+1]=c.data[x+1];
s.data[y+2]=c.data[x+2];
s.data[y+3]=c.data[x+3]
}g.putImageData(s,0,0);
this.data=f
},draw:function(b,c,d,e,f,g){
if(this.loaded){
var s=ig.system.scale;
f=(f?f:this.width)*s;
g=(g?g:this.height)*s;
ig.system.context.drawImage(this.data,
d?d*s:0,e?e*s:0,f,g,ig.system.getDrawPos(b),ig.system.getDrawPos(c),f,g);
ig.Image.drawCount++
}
},drawTile:function(b,c,d,e,f,g,s){
f=f?f:e;
if(this.loaded&&!(e>this.width||f>this.height)){
var m=ig.system.scale,t=Math.floor(e*m),x=Math.floor(f*m),y=g?-1:1,v=s?-1:1;
if(g||s)ig.system.context.save(),ig.system.context.scale(y,v);
ig.system.context.drawImage(this.data,Math.floor(d*e)%this.width*m,Math.floor(d*e/this.width)*f*m,t,x,ig.system.getDrawPos(b)*y-(g?t:0),ig.system.getDrawPos(c)*v-(s?x:0),t,x);
(g||
s)&&ig.system.context.restore();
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
for(var f=this.height+this.lineSpacing,g=0;
g<b.length;
g++)this.draw(b[g],c,d+g*f,e)
}else{
if(e==ig.Font.ALIGN.RIGHT||e==ig.Font.ALIGN.CENTER)g=this._widthForLine(b),c-=e==ig.Font.ALIGN.CENTER?g/2:g;
1!==this.alpha&&(ig.system.context.globalAlpha=this.alpha);
for(g=0;
g<b.length;
g++)e=b.charCodeAt(g),
c+=this._drawChar(e-this.firstChar,c,d);
1!==this.alpha&&(ig.system.context.globalAlpha=1);
ig.Image.drawCount+=b.length
}
},_drawChar:function(b,c,d){
if(!this.loaded||0>b||b>=this.indices.length)return 0;
var e=ig.system.scale,f=this.widthMap[b]*e,g=(this.height-2)*e;
ig.system.context.drawImage(this.data,this.indices[b]*e,0,f,g,ig.system.getDrawPos(c),ig.system.getDrawPos(d),f,g);
return this.widthMap[b]+this.letterSpacing
},_loadMetrics:function(b){
this.height=b.height-1;
this.widthMap=[];
this.indices=
[];
for(var c=ig.getImagePixels(b,0,b.height-1,b.width,1),d=0,e=0,f=0;
f<b.width;
f++){
var g=4*f+3;
127<c.data[g]?e++:128>c.data[g]&&e&&(this.widthMap.push(e),this.indices.push(f-e),d++,e=0)
}this.widthMap.push(e);
this.indices.push(f-e)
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
var f=new Audio(e);
f.load();
this.clips[b].push(f)
}return this.clips[b][0]
}var g=new Audio(e);
d&&(g.addEventListener("canplaythrough",function m(c){
g.removeEventListener("canplaythrough",m,!1);
d(b,!0,c)
},!1),g.addEventListener("error",function(c){
d(b,!1,c)
},!1));
g.preload="auto";
g.load();
this.clips[b]=[g];
if(c)for(c=1;
c<ig.Sound.channels;
c++)f=new Audio(e),f.load(),this.clips[b].push(f);
return g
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
fps:30,width:320,height:240,realWidth:320,realHeight:240,scale:1,tick:0,animationId:0,newGameClass:null,running:!1,delegate:null,clock:null,canvas:null,context:null,init:function(b,c,d,e,f){
this.fps=c;
this.clock=new ig.Timer;
this.canvas=ig.$(b);
this.resize(d,e,f);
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
ig.main=function(b,c,d,e,f,g,s){
ig.system=new ig.System(b,d,e,f,g||1);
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
var f=0;
d==b&&Math.abs(d.vel.y-c.vel.y)<d.minBounceVelocity&&(d.standing=!0,f=c.vel.x*ig.system.tick);
b=ig.game.collisionMap.trace(d.pos.x,d.pos.y,f,d==b?-e:e,d.size.x,d.size.y);
d.pos.y=b.pos.y;
d.pos.x=b.pos.x
}else ig.game.gravity&&(c.standing||0<b.vel.y)?(d=ig.game.collisionMap.trace(b.pos.x,b.pos.y,0,-(b.pos.y+b.size.y-c.pos.y),b.size.x,b.size.y),b.pos.y=d.pos.y,0<b.bounciness&&
b.vel.y>b.minBounceVelocity?b.vel.y*=-b.bounciness:(b.standing=!0,b.vel.y=0)):(d=(b.vel.y-c.vel.y)/2,b.vel.y=-d,c.vel.y=d,f=c.vel.x*ig.system.tick,d=ig.game.collisionMap.trace(b.pos.x,b.pos.y,f,-e/2,b.size.x,b.size.y),b.pos.y=d.pos.y,b=ig.game.collisionMap.trace(c.pos.x,c.pos.y,0,e/2,c.size.x,c.size.y),c.pos.y=b.pos.y)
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
lastSlope:1,tiledef:null,init:function(b,c,f){
this.parent(b,c);
this.tiledef=f||ig.CollisionMap.defaultTileDef;
for(var g in this.tiledef)g|0>this.lastSlope&&(this.lastSlope=g|0)
},trace:function(b,c,f,g,s,m){
var t={
collision:{
x:!1,y:!1,slope:!1
},pos:{
x:b,y:c
},tile:{
x:0,y:0
}
},x=Math.ceil(Math.max(Math.abs(f),Math.abs(g))/this.tilesize);
if(1<x)for(var y=f/x,v=g/x,z=0;
z<x&&(y||v)&&!(this._traceStep(t,
b,c,y,v,s,m,f,g,z),b=t.pos.x,c=t.pos.y,t.collision.x&&(f=y=0),t.collision.y&&(g=v=0),t.collision.slope);
z++);
else this._traceStep(t,b,c,f,g,s,m,f,g,0);
return t
},_traceStep:function(b,c,f,g,s,m,t,x,y,v){
b.pos.x+=g;
b.pos.y+=s;
var z=0;
if(g){
var A=0<g?m:0,E=0>g?this.tilesize:0,z=Math.max(Math.floor(f/this.tilesize),0),H=Math.min(Math.ceil((f+t)/this.tilesize),this.height);
g=Math.floor((b.pos.x+A)/this.tilesize);
var r=Math.floor((c+A)/this.tilesize);
if(0<v||g==r||0>r||r>=this.width)r=-1;
if(0<=g&&g<this.width)for(var J=
z;
J<H&&!(-1!=r&&(z=this.data[J][r],1<z&&z<=this.lastSlope&&this._checkTileDef(b,z,c,f,x,y,m,t,r,J)));
J++)if(z=this.data[J][g],1==z||z>this.lastSlope||1<z&&this._checkTileDef(b,z,c,f,x,y,m,t,g,J)){
if(1<z&&z<=this.lastSlope&&b.collision.slope)break;
b.collision.x=!0;
b.tile.x=z;
c=b.pos.x=g*this.tilesize-A+E;
x=0;
break
}
}if(s){
A=0<s?t:0;
s=0>s?this.tilesize:0;
z=Math.max(Math.floor(b.pos.x/this.tilesize),0);
E=Math.min(Math.ceil((b.pos.x+m)/this.tilesize),this.width);
J=Math.floor((b.pos.y+A)/this.tilesize);

H=Math.floor((f+A)/this.tilesize);
if(0<v||J==H||0>H||H>=this.height)H=-1;
if(0<=J&&J<this.height)for(g=z;
g<E&&!(-1!=H&&(z=this.data[H][g],1<z&&z<=this.lastSlope&&this._checkTileDef(b,z,c,f,x,y,m,t,g,H)));
g++)if(z=this.data[J][g],1==z||z>this.lastSlope||1<z&&this._checkTileDef(b,z,c,f,x,y,m,t,g,J)){
if(1<z&&z<=this.lastSlope&&b.collision.slope)break;
b.collision.y=!0;
b.tile.y=z;
b.pos.y=J*this.tilesize-A+s;
break
}
}
},_checkTileDef:function(b,c,f,g,s,m,t,x,y,v){
var z=this.tiledef[c];
if(!z)return!1;
c=(z[2]-
z[0])*this.tilesize;
var A=(z[3]-z[1])*this.tilesize,E=z[4];
t=f+s+(0>A?t:0)-(y+z[0])*this.tilesize;
x=g+m+(0<c?x:0)-(v+z[1])*this.tilesize;
if(0<c*x-A*t){
if(0>s*-A+m*c)return E;
y=Math.sqrt(c*c+A*A);
v=A/y;
y=-c/y;
var H=t*v+x*y,z=v*H,H=y*H;
if(z*z+H*H>=s*s+m*m)return E||0.5>c*(x-m)-A*(t-s);
b.pos.x=f+s-z;
b.pos.y=g+m-H;
b.collision.slope={
x:c,y:A,nx:v,ny:y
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
trace:function(b,c,f,g){
return{
collision:{
x:!1,y:!1,slope:!1
},pos:{
x:b+f,y:c+g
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
for(var f=0;
f<e;
f++){
this.preRenderedChunks[f]=[];
for(var g=0;
g<d;
g++)this.preRenderedChunks[f][g]=this.preRenderChunk(g,f,g==d-1?b-g*this.chunkSize:this.chunkSize,f==e-1?
c-f*this.chunkSize:this.chunkSize)
}
},preRenderChunk:function(b,c,d,e){
var f=d/this.tilesize/ig.system.scale+1,g=e/this.tilesize/ig.system.scale+1,s=b*this.chunkSize/ig.system.scale%this.tilesize,m=c*this.chunkSize/ig.system.scale%this.tilesize;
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
e<f;
e++)for(var x=0;
x<g;
x++)if(e+b<this.width&&x+c<this.height){
var y=this.data[x+c][e+b];
y&&this.tiles.drawTile(e*this.tilesize-s,x*this.tilesize-m,y-1,this.tilesize)
}ig.system.context=d;
return t
},draw:function(){
this.tiles.loaded&&this.enabled&&(this.preRender?this.drawPreRendered():this.drawTiled())
},drawPreRendered:function(){
this.preRenderedChunks||this.preRenderMapToChunks();
var b=ig.system.getDrawPos(this.scroll.x),c=ig.system.getDrawPos(this.scroll.y);
if(this.repeat)var d=
this.width*this.tilesize*ig.system.scale,b=(b%d+d)%d,d=this.height*this.tilesize*ig.system.scale,c=(c%d+d)%d;
var d=Math.max(Math.floor(b/this.chunkSize),0),e=Math.max(Math.floor(c/this.chunkSize),0),f=Math.ceil((b+ig.system.realWidth)/this.chunkSize),g=Math.ceil((c+ig.system.realHeight)/this.chunkSize),s=this.preRenderedChunks[0].length,m=this.preRenderedChunks.length;
this.repeat||(f=Math.min(f,s),g=Math.min(g,m));
for(var t=0;
e<g;
e++){
for(var x=0,y=d;
y<f;
y++){
var v=this.preRenderedChunks[e%m][y%s],
z=-b+y*this.chunkSize-x,A=-c+e*this.chunkSize-t;
ig.system.context.drawImage(v,z,A);
ig.Image.drawCount++;
this.debugChunks&&(ig.system.context.strokeStyle="#f0f",ig.system.context.strokeRect(z,A,this.chunkSize,this.chunkSize));
this.repeat&&v.width<this.chunkSize&&z+v.width<ig.system.realWidth&&(x+=this.chunkSize-v.width,f++)
}this.repeat&&v.height<this.chunkSize&&A+v.height<ig.system.realHeight&&(t+=this.chunkSize-v.height,g++)
}
},drawTiled:function(){
for(var b=0,c=null,d=(this.scroll.x/this.tilesize).toInt(),
e=(this.scroll.y/this.tilesize).toInt(),f=this.scroll.x%this.tilesize,g=this.scroll.y%this.tilesize,s=-f-this.tilesize,f=ig.system.width+this.tilesize-f,m=ig.system.height+this.tilesize-g,t=-1,g=-g-this.tilesize;
g<m;
t++,g+=this.tilesize){
var x=t+e;
if(x>=this.height||0>x){
if(!this.repeat)continue;
x=(x%this.height+this.height)%this.height
}for(var y=-1,v=s;
v<f;
y++,v+=this.tilesize){
b=y+d;
if(b>=this.width||0>b){
if(!this.repeat)continue;
b=(b%this.width+this.width)%this.width
}if(b=this.data[x][b])(c=this.anims[b-
1])?c.draw(v,g):this.tiles.drawTile(v,g,b-1,this.tilesize)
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
var f="string"===typeof b?ig.global[b]:b;
if(!f)throw"Can't spawn entity of type "+b;
b=new f(c,d,e||{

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

},f=Math.floor(d.pos.y/this.cellSize),g=Math.floor((d.pos.x+d.size.x)/this.cellSize)+1,s=Math.floor((d.pos.y+d.size.y)/this.cellSize)+1,m=Math.floor(d.pos.x/this.cellSize);
m<g;
m++)for(var t=f;
t<s;
t++)if(b[m])if(b[m][t]){
for(var x=b[m][t],y=0;
y<x.length;
y++)d.touches(x[y])&&!e[x[y].id]&&(e[x[y].id]=!0,ig.Entity.checkPair(d,x[y]));
x.push(d)
}else b[m][t]=[d];
else b[m]={

},b[m][t]=[d]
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
var f=b.style.visibility;
c="width:"+c.toFixed(2)+"px;
 height:"+d.toFixed(2)+"px;
 left: "+e.toFixed(2)+"px;
";
this.attr(b,"style",c);
b.style.visibility=f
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
d),c=ig.domHandler.getElementById("#"+d+"-Box"),e=(window.innerWidth-this.adsToResize[d]["box-width"])/2+"px",f=(window.innerHeight-this.adsToResize[d]["box-height"])/2+"px";
b&&ig.domHandler.css(b,{
width:window.innerWidth,height:window.innerHeight
});
c&&ig.domHandler.css(c,{
left:e,top:f
})
}for(d in this.dynamicClickableEntityDivs){
c=Math.min(ig.sizeHandler.scaleRatioMultiplier.x,ig.sizeHandler.scaleRatioMultiplier.y);
b=ig.domHandler.getElementById("#"+d);
if(ig.ua.mobile)var g=this.dynamicClickableEntityDivs[d].entity_pos_x,
s=this.dynamicClickableEntityDivs[d].entity_pos_y,f=this.dynamicClickableEntityDivs[d].width,e=this.dynamicClickableEntityDivs[d].height,m=Math.floor(g*this.scaleRatioMultiplier.x)+"px",s=Math.floor(s*this.scaleRatioMultiplier.y)+"px",f=Math.floor(f*this.scaleRatioMultiplier.x)+"px",c=Math.floor(e*this.scaleRatioMultiplier.y)+"px";
else var e=ig.domHandler.getElementById("#canvas"),e=ig.domHandler.getOffsets(e),m=e.left,t=e.top,g=this.dynamicClickableEntityDivs[d].entity_pos_x,s=this.dynamicClickableEntityDivs[d].entity_pos_y,
f=this.dynamicClickableEntityDivs[d].width,e=this.dynamicClickableEntityDivs[d].height,m=Math.floor(m+g*c)+"px",s=Math.floor(t+s*c)+"px",f=Math.floor(f*c)+"px",c=Math.floor(e*c)+"px";
ig.domHandler.css(b,{
"float":"left",position:"absolute",left:m,top:s,width:f,height:c,"z-index":3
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
var c=ig.domHandler.getElementById("#"+b),d=ig.domHandler.getElementById("#"+b+"-Box"),e=(window.innerWidth-this.adsToResize[b]["box-width"])/2+"px",f=(window.innerHeight-this.adsToResize[b]["box-height"])/2+"px";
c&&ig.domHandler.css(c,{
width:window.innerWidth,
height:window.innerHeight
});
d&&ig.domHandler.css(d,{
left:e,top:f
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
for(var f in b){
this.soundList[f]=f;
c=b[f].path;
b=c+"."+ig.Sound.FORMAT.MP3.ext;
var g=c+"."+ig.Sound.FORMAT.OGG.ext;
ig.ua.mobile?ig.ua.iOS&&
(g=b):(c=navigator.userAgent.toLowerCase(),-1!=c.indexOf("safari")&&-1>=c.indexOf("chrome")&&(g=b));
var s=new XMLHttpRequest;
s.open("GET",g,!0);
s.responseType="arraybuffer";
s.onload=function(){
this.webaudio.context.decodeAudioData(s.response,function(b){
this.webaudio.buffer=b;
this.webaudio.source_loop={

};
this.bgmPlaying?this.play():this.stop()
}.bind(this),function(){
console.log('Error decoding audio "'+g+'".')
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
var e=b[d].path,c=e+"."+ig.Sound.FORMAT.OGG.ext,e=e+"."+ig.Sound.FORMAT.MP3.ext,f=null;
this.codecs[ig.Sound.FORMAT.OGG.ext.toLowerCase()]?f=c:this.codecs[ig.Sound.FORMAT.MP3.ext.toLowerCase()]&&(f=e);
if(f){
ig.ua.mobile?ig.ua.iOS&&(f=e):(b=navigator.userAgent.toLowerCase(),-1!=b.indexOf("safari")&&-1>=b.indexOf("chrome")&&(f=e));
this.audio.addEventListener("error",function(){
this.audio.error&&
4===this.audio.error.code&&(this.isSupported=!1)
},!1);
this.audio.src=f;
this.audio._pos=0;
this.audio.preload="auto";
this.audio.volume=this._volume;
this.inactiveAudio=new Audio;
this.inactiveAudio.src=f;
this.inactiveAudio._pos=0;
this.inactiveAudio.preload="auto";
this.inactiveAudio.volume=this._volume;
this.inactiveAudio.load();
var g=function(){
this._duration=this.audio.duration;
this._loaded||(this._loaded=!0);
this.bgmPlaying?this.play():this.stop();
this.audio.removeEventListener("canplaythrough",g,!1)
}.bind(this);

this.audio.addEventListener("canplaythrough",g,!1);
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
},button:{
path:"media/audio/sfx/button"
},button2:{
path:"media/audio/sfx/button2"
},fail:{
path:"media/audio/sfx/fail"
},ding:{
path:"media/audio/sfx/ding"
},ding2:{
path:"media/audio/sfx/ding2"
},badum:{
path:"media/audio/sfx/badum"
},slice1:{
path:"media/audio/sfx/slice1"
},
collision:{
path:"media/audio/sfx/impact"
}
},bgm:{
background:{
path:"media/audio/sfx/bgm",startOgg:0,endOgg:21.463,startMp3:0,endMp3:21.463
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
var c=e.axes[ig.GAMEPADINPUT.AXIS_LEFT_JOYSTICK_Y],f=e.axes[ig.GAMEPADINPUT.AXIS_RIGHT_JOYSTICK_X],e=e.axes[ig.GAMEPADINPUT.AXIS_RIGHT_JOYSTICK_Y];
this.leftStick.x+=isNaN(b)?0:b;
this.leftStick.y+=isNaN(c)?0:c;
this.rightStick.x+=isNaN(f)?0:f;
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
for(var f=0;
f<b.touches.length;
f++){
var g=b.touches[f];
g&&this.touches.push({
x:(g.clientX-e.left)/c,y:(g.clientY-e.top)/d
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

for(var f=0;
f<b.touches.length;
f++){
var g=b.touches[f];
g&&this.touches.push({
x:(g.clientX-e.left)/c,y:(g.clientY-e.top)/d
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
for(var f=0;
f<b.length;
++f){
for(var g=b[f],s="undefined"!=typeof g.identifier?g.identifier:"undefined"!=typeof g.pointerId?g.pointerId:1,m=(g.clientX-e.left)/c,g=(g.clientY-e.top)/d,t=0;
t<this.touches.length;
++t)this.touches[t].identifier==s&&this.touches.splice(t,1);
this.touches.push({
x:m,y:g,identifier:s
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
if(window.navigator.msPointerEnabled)for(var f=
"undefined"!=typeof b.identifier?b.identifier:"undefined"!=typeof b.pointerId?b.pointerId:1,g=0;
g<this.touches.length;
++g)if(this.touches[g].identifier==f){
var s=(b.clientY-e.top)/d;
this.touches[g].x=(b.clientX-e.left)/c;
this.touches[g].y=s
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
},checkOverlap:function(b,c,d,e,f){
return b.x>c+e||b.x<c||b.y>d+f||b.y<d?!1:!0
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
imgLandscape:new ig.Image("media/graphics/loading/bgblue_landscape.png"),imgPortrait:new ig.Image("media/graphics/loading/bgblue_portrait.png"),logo:new ig.Image("media/graphics/loading/logo.png"),init:function(b,c){
this.parent(b,c);
ig.apiHandler.run("MJSPreroll");
this.orientation=ig.ua.screen.height<ig.ua.screen.width?0:1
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
ig.system.context.fillStyle="#000";
ig.system.context.fillRect(0,0,ig.system.width,ig.system.height);
var b=ig.system.scale,c,d,e,f;
0==this.orientation?(c=380,d=50,e=0.5*ig.system.width-c/2,f=417,this.imgLandscape.draw(0,0)):(c=380,d=50,e=0.5*ig.system.width-c/2,f=417,this.imgPortrait.draw(0,0));
this.logo.draw(ig.system.width/2-100,90);
ig.system.context.fillStyle="#fff";
ig.system.context.fillRect(e*b,f*b,c*b,d*b);
ig.system.context.fillStyle=
"#000";
ig.system.context.fillRect(e*b+b,f*b+b,c*b-b-b,d*b-b-b);
ig.system.context.fillStyle="#002e72";
ig.system.context.fillRect(e*b+b,f*b+b,c*b*this._drawStatus-b,d*b-b-b);
b=_STRINGS.Splash.Loading;
c=_STRINGS.Splash.LogoLine1;
ig.system.context.fillStyle="#ffffff";
ig.system.context.font="25px FredokaOne";
ig.system.context.textAlign="center";
ig.system.context.fillText(b,ig.system.width/2,450);
ig.system.context.fillStyle="#ffffff";
ig.system.context.font="20px FredokaOne";
ig.system.context.textAlign=
"center";
ig.system.context.fillText(c,ig.system.width/2,500)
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
var f={

},g={

},s={

},m=0,t=!1,x=!1,y=!1;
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
y=b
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
x=!0;
t=new ig.Timer;
for(var d in c)this.initEnd(d,c,g);
for(d in g)this.initStart(d,g,b,f),this.initDelta(d,s,b,g)
};
this.initDelta=function(b,c,d,e){
if("object"!==typeof e[b])c[b]=e[b]-d[b];
else for(subprop in e[b])c[b]||(c[b]={

}),this.initDelta(subprop,c[b],d[b],e[b])
};
this.propUpdate=function(b,c,d,e,f){
if("object"!==typeof d[b])c[b]="undefined"!=typeof d[b]?
d[b]+e[b]*f:c[b];
else for(subprop in d[b])this.propUpdate(subprop,c[b],d[b],e[b],f)
};
this.propSet=function(b,c,d){
if("object"!==typeof c[b])d[b]=c[b];
else for(subprop in c[b])d[b]||(d[b]={

}),this.propSet(subprop,c[b],d[b])
};
this.update=function(){
if(!x)return!1;
if(this.delay){
if(t.delta()<this.delay)return;
this.delay=0;
t.reset()
}if(this.paused||this.complete)return!1;
var c=(t.delta()+m)/this.duration,c=1<c?1:c,d=this.easing(c);
for(property in s)this.propUpdate(property,b,f,s,d);
if(1<=c){
if(0==this.loopNum||
!this.loop){
this.complete=!0;
if(this.onComplete)this.onComplete();
y&&y.start();
return!1
}if(this.loop==ig.Tween.Loop.Revert){
for(property in f)this.propSet(property,f,b);
m=0;
t.reset();
-1!=this.loopNum&&this.loopNum--
}else if(this.loop==ig.Tween.Loop.Reverse){
c={

};
d={

};
ig.merge(c,g);
ig.merge(d,f);
ig.merge(f,c);
ig.merge(g,d);
for(property in g)this.initDelta(property,s,b,g);
m=0;
t.reset();
-1!=this.loopNum&&this.loopNum--
}
}
};
this.pause=function(){
this.paused=!0;
m+=t.delta()
};
this.resume=function(){
this.paused=
!1;
t.reset()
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
var e=b+this.sheet.width/2,f=c+this.sheet.height/2;
ig.system.context.translate(e*d,f*d);
ig.system.context.scale(this.scale.x,this.scale.y);
ig.system.context.translate(-e*d,-f*d);
this.parent(b,c);
ig.system.context.restore()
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
for(var d=Array(b||0),g=0;
g<b;
++g)d[g]=0;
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
}function e(){
e.b2Collision.apply(this,arguments)
}function f(){
f.b2ContactID.apply(this,arguments);
this.constructor===f&&this.b2ContactID.apply(this,arguments)
}function g(){
g.b2ContactPoint.apply(this,arguments)
}function s(){
s.b2Distance.apply(this,arguments)
}function m(){
m.b2DistanceInput.apply(this,
arguments)
}function t(){
t.b2DistanceOutput.apply(this,arguments)
}function x(){
x.b2DistanceProxy.apply(this,arguments)
}function y(){
y.b2DynamicTree.apply(this,arguments);
this.constructor===y&&this.b2DynamicTree.apply(this,arguments)
}function v(){
v.b2DynamicTreeBroadPhase.apply(this,arguments)
}function z(){
z.b2DynamicTreeNode.apply(this,arguments)
}function A(){
A.b2DynamicTreePair.apply(this,arguments)
}function E(){
E.b2Manifold.apply(this,arguments);
this.constructor===E&&this.b2Manifold.apply(this,arguments)
}
function H(){
H.b2ManifoldPoint.apply(this,arguments);
this.constructor===H&&this.b2ManifoldPoint.apply(this,arguments)
}function r(){
r.b2Point.apply(this,arguments)
}function J(){
J.b2RayCastInput.apply(this,arguments);
this.constructor===J&&this.b2RayCastInput.apply(this,arguments)
}function K(){
K.b2RayCastOutput.apply(this,arguments)
}function P(){
P.b2Segment.apply(this,arguments)
}function L(){
L.b2SeparationFunction.apply(this,arguments)
}function Q(){
Q.b2Simplex.apply(this,arguments);
this.constructor===
Q&&this.b2Simplex.apply(this,arguments)
}function G(){
G.b2SimplexCache.apply(this,arguments)
}function V(){
V.b2SimplexVertex.apply(this,arguments)
}function N(){
N.b2TimeOfImpact.apply(this,arguments)
}function O(){
O.b2TOIInput.apply(this,arguments)
}function W(){
W.b2WorldManifold.apply(this,arguments);
this.constructor===W&&this.b2WorldManifold.apply(this,arguments)
}function S(){
S.ClipVertex.apply(this,arguments)
}function p(){
p.Features.apply(this,arguments)
}function u(){
u.b2CircleShape.apply(this,arguments);

this.constructor===u&&this.b2CircleShape.apply(this,arguments)
}function D(){
D.b2EdgeChainDef.apply(this,arguments);
this.constructor===D&&this.b2EdgeChainDef.apply(this,arguments)
}function B(){
B.b2EdgeShape.apply(this,arguments);
this.constructor===B&&this.b2EdgeShape.apply(this,arguments)
}function F(){
F.b2MassData.apply(this,arguments)
}function I(){
I.b2PolygonShape.apply(this,arguments);
this.constructor===I&&this.b2PolygonShape.apply(this,arguments)
}function T(){
T.b2Shape.apply(this,arguments);
this.constructor===
T&&this.b2Shape.apply(this,arguments)
}function j(){
j.b2Color.apply(this,arguments);
this.constructor===j&&this.b2Color.apply(this,arguments)
}function n(){
n.b2Settings.apply(this,arguments)
}function M(){
M.b2Mat22.apply(this,arguments);
this.constructor===M&&this.b2Mat22.apply(this,arguments)
}function q(){
q.b2Mat33.apply(this,arguments);
this.constructor===q&&this.b2Mat33.apply(this,arguments)
}function C(){
C.b2Math.apply(this,arguments)
}function Y(){
Y.b2Sweep.apply(this,arguments)
}function aa(){
aa.b2Transform.apply(this,
arguments);
this.constructor===aa&&this.b2Transform.apply(this,arguments)
}function Z(){
Z.b2Vec2.apply(this,arguments);
this.constructor===Z&&this.b2Vec2.apply(this,arguments)
}function la(){
la.b2Vec3.apply(this,arguments);
this.constructor===la&&this.b2Vec3.apply(this,arguments)
}function l(){
l.b2Body.apply(this,arguments);
this.constructor===l&&this.b2Body.apply(this,arguments)
}function ha(){
ha.b2BodyDef.apply(this,arguments);
this.constructor===ha&&this.b2BodyDef.apply(this,arguments)
}function da(){
da.b2ContactFilter.apply(this,
arguments)
}function qa(){
qa.b2ContactImpulse.apply(this,arguments)
}function yb(){
yb.b2ContactListener.apply(this,arguments)
}function ab(){
ab.b2ContactManager.apply(this,arguments);
this.constructor===ab&&this.b2ContactManager.apply(this,arguments)
}function La(){
La.b2DebugDraw.apply(this,arguments);
this.constructor===La&&this.b2DebugDraw.apply(this,arguments)
}function zb(){
zb.b2DestructionListener.apply(this,arguments)
}function Ab(){
Ab.b2FilterData.apply(this,arguments)
}function bb(){
bb.b2Fixture.apply(this,
arguments);
this.constructor===bb&&this.b2Fixture.apply(this,arguments)
}function cb(){
cb.b2FixtureDef.apply(this,arguments);
this.constructor===cb&&this.b2FixtureDef.apply(this,arguments)
}function db(){
db.b2Island.apply(this,arguments);
this.constructor===db&&this.b2Island.apply(this,arguments)
}function Bb(){
Bb.b2TimeStep.apply(this,arguments)
}function eb(){
eb.b2World.apply(this,arguments);
this.constructor===eb&&this.b2World.apply(this,arguments)
}function Ca(){
Ca.b2CircleContact.apply(this,arguments)
}
function Ma(){
Ma.b2Contact.apply(this,arguments);
this.constructor===Ma&&this.b2Contact.apply(this,arguments)
}function Na(){
Na.b2ContactConstraint.apply(this,arguments);
this.constructor===Na&&this.b2ContactConstraint.apply(this,arguments)
}function Cb(){
Cb.b2ContactConstraintPoint.apply(this,arguments)
}function Oa(){
Oa.b2ContactEdge.apply(this,arguments)
}function ca(){
ca.b2ContactFactory.apply(this,arguments);
this.constructor===ca&&this.b2ContactFactory.apply(this,arguments)
}function Da(){
Da.b2ContactRegister.apply(this,
arguments)
}function ra(){
ra.b2ContactResult.apply(this,arguments)
}function wa(){
wa.b2ContactSolver.apply(this,arguments);
this.constructor===wa&&this.b2ContactSolver.apply(this,arguments)
}function Ea(){
Ea.b2EdgeAndCircleContact.apply(this,arguments)
}function fa(){
fa.b2NullContact.apply(this,arguments);
this.constructor===fa&&this.b2NullContact.apply(this,arguments)
}function sa(){
sa.b2PolyAndCircleContact.apply(this,arguments)
}function Fa(){
Fa.b2PolyAndEdgeContact.apply(this,arguments)
}function Pa(){
Pa.b2PolygonContact.apply(this,
arguments)
}function ua(){
ua.b2PositionSolverManifold.apply(this,arguments);
this.constructor===ua&&this.b2PositionSolverManifold.apply(this,arguments)
}function fb(){
fb.b2BuoyancyController.apply(this,arguments)
}function X(){
X.b2ConstantAccelController.apply(this,arguments)
}function Qb(){
Qb.b2ConstantForceController.apply(this,arguments)
}function ub(){
ub.b2Controller.apply(this,arguments)
}function tb(){
tb.b2ControllerEdge.apply(this,arguments)
}function ma(){
ma.b2GravityController.apply(this,arguments)
}
function gb(){
gb.b2TensorDampingController.apply(this,arguments)
}function Qa(){
Qa.b2DistanceJoint.apply(this,arguments);
this.constructor===Qa&&this.b2DistanceJoint.apply(this,arguments)
}function Ra(){
Ra.b2DistanceJointDef.apply(this,arguments);
this.constructor===Ra&&this.b2DistanceJointDef.apply(this,arguments)
}function hb(){
hb.b2FrictionJoint.apply(this,arguments);
this.constructor===hb&&this.b2FrictionJoint.apply(this,arguments)
}function ib(){
ib.b2FrictionJointDef.apply(this,arguments);
this.constructor===
ib&&this.b2FrictionJointDef.apply(this,arguments)
}function jb(){
jb.b2GearJoint.apply(this,arguments);
this.constructor===jb&&this.b2GearJoint.apply(this,arguments)
}function kb(){
kb.b2GearJointDef.apply(this,arguments);
this.constructor===kb&&this.b2GearJointDef.apply(this,arguments)
}function lb(){
lb.b2Jacobian.apply(this,arguments)
}function Sa(){
Sa.b2Joint.apply(this,arguments);
this.constructor===Sa&&this.b2Joint.apply(this,arguments)
}function Ga(){
Ga.b2JointDef.apply(this,arguments);
this.constructor===
Ga&&this.b2JointDef.apply(this,arguments)
}function mb(){
mb.b2JointEdge.apply(this,arguments)
}function nb(){
nb.b2LineJoint.apply(this,arguments);
this.constructor===nb&&this.b2LineJoint.apply(this,arguments)
}function ob(){
ob.b2LineJointDef.apply(this,arguments);
this.constructor===ob&&this.b2LineJointDef.apply(this,arguments)
}function pb(){
pb.b2MouseJoint.apply(this,arguments);
this.constructor===pb&&this.b2MouseJoint.apply(this,arguments)
}function Ta(){
Ta.b2MouseJointDef.apply(this,arguments);
this.constructor===
Ta&&this.b2MouseJointDef.apply(this,arguments)
}function Ua(){
Ua.b2PrismaticJoint.apply(this,arguments);
this.constructor===Ua&&this.b2PrismaticJoint.apply(this,arguments)
}function qb(){
qb.b2PrismaticJointDef.apply(this,arguments);
this.constructor===qb&&this.b2PrismaticJointDef.apply(this,arguments)
}function U(){
U.b2PulleyJoint.apply(this,arguments);
this.constructor===U&&this.b2PulleyJoint.apply(this,arguments)
}function va(){
va.b2PulleyJointDef.apply(this,arguments);
this.constructor===va&&this.b2PulleyJointDef.apply(this,
arguments)
}function Xa(){
Xa.b2RevoluteJoint.apply(this,arguments);
this.constructor===Xa&&this.b2RevoluteJoint.apply(this,arguments)
}function pa(){
pa.b2RevoluteJointDef.apply(this,arguments);
this.constructor===pa&&this.b2RevoluteJointDef.apply(this,arguments)
}function xa(){
xa.b2WeldJoint.apply(this,arguments);
this.constructor===xa&&this.b2WeldJoint.apply(this,arguments)
}function ya(){
ya.b2WeldJointDef.apply(this,arguments);
this.constructor===ya&&this.b2WeldJointDef.apply(this,arguments)
}Box2D.Collision.IBroadPhase=
"Box2D.Collision.IBroadPhase";
Box2D.Collision.b2AABB=b;
Box2D.Collision.b2Bound=c;
Box2D.Collision.b2BoundValues=d;
Box2D.Collision.b2Collision=e;
Box2D.Collision.b2ContactID=f;
Box2D.Collision.b2ContactPoint=g;
Box2D.Collision.b2Distance=s;
Box2D.Collision.b2DistanceInput=m;
Box2D.Collision.b2DistanceOutput=t;
Box2D.Collision.b2DistanceProxy=x;
Box2D.Collision.b2DynamicTree=y;
Box2D.Collision.b2DynamicTreeBroadPhase=v;
Box2D.Collision.b2DynamicTreeNode=z;
Box2D.Collision.b2DynamicTreePair=A;
Box2D.Collision.b2Manifold=
E;
Box2D.Collision.b2ManifoldPoint=H;
Box2D.Collision.b2Point=r;
Box2D.Collision.b2RayCastInput=J;
Box2D.Collision.b2RayCastOutput=K;
Box2D.Collision.b2Segment=P;
Box2D.Collision.b2SeparationFunction=L;
Box2D.Collision.b2Simplex=Q;
Box2D.Collision.b2SimplexCache=G;
Box2D.Collision.b2SimplexVertex=V;
Box2D.Collision.b2TimeOfImpact=N;
Box2D.Collision.b2TOIInput=O;
Box2D.Collision.b2WorldManifold=W;
Box2D.Collision.ClipVertex=S;
Box2D.Collision.Features=p;
Box2D.Collision.Shapes.b2CircleShape=u;
Box2D.Collision.Shapes.b2EdgeChainDef=
D;
Box2D.Collision.Shapes.b2EdgeShape=B;
Box2D.Collision.Shapes.b2MassData=F;
Box2D.Collision.Shapes.b2PolygonShape=I;
Box2D.Collision.Shapes.b2Shape=T;
Box2D.Common.b2internal="Box2D.Common.b2internal";
Box2D.Common.b2Color=j;
Box2D.Common.b2Settings=n;
Box2D.Common.Math.b2Mat22=M;
Box2D.Common.Math.b2Mat33=q;
Box2D.Common.Math.b2Math=C;
Box2D.Common.Math.b2Sweep=Y;
Box2D.Common.Math.b2Transform=aa;
Box2D.Common.Math.b2Vec2=Z;
Box2D.Common.Math.b2Vec3=la;
Box2D.Dynamics.b2Body=l;
Box2D.Dynamics.b2BodyDef=ha;
Box2D.Dynamics.b2ContactFilter=
da;
Box2D.Dynamics.b2ContactImpulse=qa;
Box2D.Dynamics.b2ContactListener=yb;
Box2D.Dynamics.b2ContactManager=ab;
Box2D.Dynamics.b2DebugDraw=La;
Box2D.Dynamics.b2DestructionListener=zb;
Box2D.Dynamics.b2FilterData=Ab;
Box2D.Dynamics.b2Fixture=bb;
Box2D.Dynamics.b2FixtureDef=cb;
Box2D.Dynamics.b2Island=db;
Box2D.Dynamics.b2TimeStep=Bb;
Box2D.Dynamics.b2World=eb;
Box2D.Dynamics.Contacts.b2CircleContact=Ca;
Box2D.Dynamics.Contacts.b2Contact=Ma;
Box2D.Dynamics.Contacts.b2ContactConstraint=Na;
Box2D.Dynamics.Contacts.b2ContactConstraintPoint=
Cb;
Box2D.Dynamics.Contacts.b2ContactEdge=Oa;
Box2D.Dynamics.Contacts.b2ContactFactory=ca;
Box2D.Dynamics.Contacts.b2ContactRegister=Da;
Box2D.Dynamics.Contacts.b2ContactResult=ra;
Box2D.Dynamics.Contacts.b2ContactSolver=wa;
Box2D.Dynamics.Contacts.b2EdgeAndCircleContact=Ea;
Box2D.Dynamics.Contacts.b2NullContact=fa;
Box2D.Dynamics.Contacts.b2PolyAndCircleContact=sa;
Box2D.Dynamics.Contacts.b2PolyAndEdgeContact=Fa;
Box2D.Dynamics.Contacts.b2PolygonContact=Pa;
Box2D.Dynamics.Contacts.b2PositionSolverManifold=
ua;
Box2D.Dynamics.Controllers.b2BuoyancyController=fb;
Box2D.Dynamics.Controllers.b2ConstantAccelController=X;
Box2D.Dynamics.Controllers.b2ConstantForceController=Qb;
Box2D.Dynamics.Controllers.b2Controller=ub;
Box2D.Dynamics.Controllers.b2ControllerEdge=tb;
Box2D.Dynamics.Controllers.b2GravityController=ma;
Box2D.Dynamics.Controllers.b2TensorDampingController=gb;
Box2D.Dynamics.Joints.b2DistanceJoint=Qa;
Box2D.Dynamics.Joints.b2DistanceJointDef=Ra;
Box2D.Dynamics.Joints.b2FrictionJoint=hb;
Box2D.Dynamics.Joints.b2FrictionJointDef=
ib;
Box2D.Dynamics.Joints.b2GearJoint=jb;
Box2D.Dynamics.Joints.b2GearJointDef=kb;
Box2D.Dynamics.Joints.b2Jacobian=lb;
Box2D.Dynamics.Joints.b2Joint=Sa;
Box2D.Dynamics.Joints.b2JointDef=Ga;
Box2D.Dynamics.Joints.b2JointEdge=mb;
Box2D.Dynamics.Joints.b2LineJoint=nb;
Box2D.Dynamics.Joints.b2LineJointDef=ob;
Box2D.Dynamics.Joints.b2MouseJoint=pb;
Box2D.Dynamics.Joints.b2MouseJointDef=Ta;
Box2D.Dynamics.Joints.b2PrismaticJoint=Ua;
Box2D.Dynamics.Joints.b2PrismaticJointDef=qb;
Box2D.Dynamics.Joints.b2PulleyJoint=
U;
Box2D.Dynamics.Joints.b2PulleyJointDef=va;
Box2D.Dynamics.Joints.b2RevoluteJoint=Xa;
Box2D.Dynamics.Joints.b2RevoluteJointDef=pa;
Box2D.Dynamics.Joints.b2WeldJoint=xa;
Box2D.Dynamics.Joints.b2WeldJointDef=ya
})();
Box2D.postDefs=[];

(function(){
var b=Box2D.Collision.Shapes.b2CircleShape,c=Box2D.Collision.Shapes.b2PolygonShape,d=Box2D.Collision.Shapes.b2Shape,e=Box2D.Common.b2Settings,f=Box2D.Common.Math.b2Math,g=Box2D.Common.Math.b2Sweep,s=Box2D.Common.Math.b2Transform,m=Box2D.Common.Math.b2Vec2,t=Box2D.Collision.b2AABB,x=Box2D.Collision.b2Bound,y=Box2D.Collision.b2BoundValues,v=Box2D.Collision.b2Collision,z=Box2D.Collision.b2ContactID,A=Box2D.Collision.b2ContactPoint,E=Box2D.Collision.b2Distance,H=Box2D.Collision.b2DistanceInput,
r=Box2D.Collision.b2DistanceOutput,J=Box2D.Collision.b2DistanceProxy,K=Box2D.Collision.b2DynamicTree,P=Box2D.Collision.b2DynamicTreeBroadPhase,L=Box2D.Collision.b2DynamicTreeNode,Q=Box2D.Collision.b2DynamicTreePair,G=Box2D.Collision.b2Manifold,V=Box2D.Collision.b2ManifoldPoint,N=Box2D.Collision.b2Point,O=Box2D.Collision.b2RayCastInput,W=Box2D.Collision.b2RayCastOutput,S=Box2D.Collision.b2Segment,p=Box2D.Collision.b2SeparationFunction,u=Box2D.Collision.b2Simplex,D=Box2D.Collision.b2SimplexCache,B=
Box2D.Collision.b2SimplexVertex,F=Box2D.Collision.b2TimeOfImpact,I=Box2D.Collision.b2TOIInput,T=Box2D.Collision.b2WorldManifold,j=Box2D.Collision.ClipVertex,n=Box2D.Collision.Features,M=Box2D.Collision.IBroadPhase;
t.b2AABB=function(){
this.lowerBound=new m;
this.upperBound=new m
};
t.prototype.IsValid=function(){
var b=this.upperBound.y-this.lowerBound.y;
return 0<=this.upperBound.x-this.lowerBound.x&&0<=b&&this.lowerBound.IsValid()&&this.upperBound.IsValid()
};
t.prototype.GetCenter=function(){
return new m((this.lowerBound.x+
this.upperBound.x)/2,(this.lowerBound.y+this.upperBound.y)/2)
};
t.prototype.GetExtents=function(){
return new m((this.upperBound.x-this.lowerBound.x)/2,(this.upperBound.y-this.lowerBound.y)/2)
};
t.prototype.Contains=function(b){
return this.lowerBound.x<=b.lowerBound.x&&this.lowerBound.y<=b.lowerBound.y&&b.upperBound.x<=this.upperBound.x&&b.upperBound.y<=this.upperBound.y
};
t.prototype.RayCast=function(b,c){
var d=-Number.MAX_VALUE,j=Number.MAX_VALUE,e=c.p1.x,n=c.p1.y,l=c.p2.x-c.p1.x,p=c.p2.y-c.p1.y,f=
Math.abs(p),g=b.normal,m=0,u=0,r=0;
if(Math.abs(l)<Number.MIN_VALUE){
if(e<this.lowerBound.x||this.upperBound.x<e)return!1
}else if(m=1/l,u=(this.lowerBound.x-e)*m,m*=this.upperBound.x-e,r=-1,u>m&&(r=u,u=m,m=r,r=1),u>d&&(g.x=r,g.y=0,d=u),j=Math.min(j,m),d>j)return!1;
if(f<Number.MIN_VALUE){
if(n<this.lowerBound.y||this.upperBound.y<n)return!1
}else if(m=1/p,u=(this.lowerBound.y-n)*m,m*=this.upperBound.y-n,r=-1,u>m&&(r=u,u=m,m=r,r=1),u>d&&(g.y=r,g.x=0,d=u),j=Math.min(j,m),d>j)return!1;
b.fraction=d;
return!0
};

t.prototype.TestOverlap=function(b){
var c=b.lowerBound.y-this.upperBound.y,d=this.lowerBound.y-b.upperBound.y;
return 0<b.lowerBound.x-this.upperBound.x||0<c||0<this.lowerBound.x-b.upperBound.x||0<d?!1:!0
};
t.Combine=function(b,c){
var d=new t;
d.Combine(b,c);
return d
};
t.prototype.Combine=function(b,c){
this.lowerBound.x=Math.min(b.lowerBound.x,c.lowerBound.x);
this.lowerBound.y=Math.min(b.lowerBound.y,c.lowerBound.y);
this.upperBound.x=Math.max(b.upperBound.x,c.upperBound.x);
this.upperBound.y=Math.max(b.upperBound.y,
c.upperBound.y)
};
x.b2Bound=function(){

};
x.prototype.IsLower=function(){
return 0==(this.value&1)
};
x.prototype.IsUpper=function(){
return 1==(this.value&1)
};
x.prototype.Swap=function(b){
var c=this.value,d=this.proxy,j=this.stabbingCount;
this.value=b.value;
this.proxy=b.proxy;
this.stabbingCount=b.stabbingCount;
b.value=c;
b.proxy=d;
b.stabbingCount=j
};
y.b2BoundValues=function(){

};
y.prototype.b2BoundValues=function(){
this.lowerValues=new Vector_a2j_Number;
this.lowerValues[0]=0;
this.lowerValues[1]=0;
this.upperValues=
new Vector_a2j_Number;
this.upperValues[0]=0;
this.upperValues[1]=0
};
v.b2Collision=function(){

};
v.ClipSegmentToLine=function(b,c,d,j){
void 0===j&&(j=0);
var e,n=0;
e=c[0];
var l=e.v;
e=c[1];
var p=e.v,f=d.x*l.x+d.y*l.y-j;
e=d.x*p.x+d.y*p.y-j;
0>=f&&b[n++].Set(c[0]);
0>=e&&b[n++].Set(c[1]);
0>f*e&&(d=f/(f-e),e=b[n],e=e.v,e.x=l.x+d*(p.x-l.x),e.y=l.y+d*(p.y-l.y),e=b[n],e.id=(0<f?c[0]:c[1]).id,++n);
return n
};
v.EdgeSeparation=function(b,c,d,j,e){
void 0===d&&(d=0);
parseInt(b.m_vertexCount);
var n=b.m_vertices;
b=b.m_normals;

var l=parseInt(j.m_vertexCount),p=j.m_vertices,f,g;
f=c.R;
g=b[d];
b=f.col1.x*g.x+f.col2.x*g.y;
j=f.col1.y*g.x+f.col2.y*g.y;
f=e.R;
var m=f.col1.x*b+f.col1.y*j;
f=f.col2.x*b+f.col2.y*j;
for(var u=0,r=Number.MAX_VALUE,B=0;
B<l;
++B)g=p[B],g=g.x*m+g.y*f,g<r&&(r=g,u=B);
g=n[d];
f=c.R;
d=c.position.x+(f.col1.x*g.x+f.col2.x*g.y);
c=c.position.y+(f.col1.y*g.x+f.col2.y*g.y);
g=p[u];
f=e.R;
n=e.position.x+(f.col1.x*g.x+f.col2.x*g.y);
e=e.position.y+(f.col1.y*g.x+f.col2.y*g.y);
return(n-d)*b+(e-c)*j
};
v.FindMaxSeparation=function(b,
c,d,j,e){
var n=parseInt(c.m_vertexCount),l=c.m_normals,p,f;
f=e.R;
p=j.m_centroid;
var g=e.position.x+(f.col1.x*p.x+f.col2.x*p.y),m=e.position.y+(f.col1.y*p.x+f.col2.y*p.y);
f=d.R;
p=c.m_centroid;
g-=d.position.x+(f.col1.x*p.x+f.col2.x*p.y);
m-=d.position.y+(f.col1.y*p.x+f.col2.y*p.y);
f=g*d.R.col1.x+m*d.R.col1.y;
for(var m=g*d.R.col2.x+m*d.R.col2.y,g=0,u=-Number.MAX_VALUE,r=0;
r<n;
++r)p=l[r],p=p.x*f+p.y*m,p>u&&(u=p,g=r);
l=v.EdgeSeparation(c,d,g,j,e);
p=parseInt(0<=g-1?g-1:n-1);
f=v.EdgeSeparation(c,d,p,j,e);

var m=parseInt(g+1<n?g+1:0),u=v.EdgeSeparation(c,d,m,j,e),B=0,M=0;
if(f>l&&f>u)M=-1,r=p,B=f;
else if(u>l)M=1,r=m,B=u;
else return b[0]=g,l;
for(;
)if(g=-1==M?0<=r-1?r-1:n-1:r+1<n?r+1:0,l=v.EdgeSeparation(c,d,g,j,e),l>B)r=g,B=l;
else break;
b[0]=r;
return B
};
v.FindIncidentEdge=function(b,c,d,j,e,n){
void 0===j&&(j=0);
parseInt(c.m_vertexCount);
var l=c.m_normals,p=parseInt(e.m_vertexCount);
c=e.m_vertices;
e=e.m_normals;
var f;
f=d.R;
d=l[j];
var l=f.col1.x*d.x+f.col2.x*d.y,g=f.col1.y*d.x+f.col2.y*d.y;
f=n.R;
d=f.col1.x*
l+f.col1.y*g;
g=f.col2.x*l+f.col2.y*g;
l=d;
f=0;
for(var m=Number.MAX_VALUE,u=0;
u<p;
++u)d=e[u],d=l*d.x+g*d.y,d<m&&(m=d,f=u);
e=parseInt(f);
l=parseInt(e+1<p?e+1:0);
p=b[0];
d=c[e];
f=n.R;
p.v.x=n.position.x+(f.col1.x*d.x+f.col2.x*d.y);
p.v.y=n.position.y+(f.col1.y*d.x+f.col2.y*d.y);
p.id.features.referenceEdge=j;
p.id.features.incidentEdge=e;
p.id.features.incidentVertex=0;
p=b[1];
d=c[l];
f=n.R;
p.v.x=n.position.x+(f.col1.x*d.x+f.col2.x*d.y);
p.v.y=n.position.y+(f.col1.y*d.x+f.col2.y*d.y);
p.id.features.referenceEdge=
j;
p.id.features.incidentEdge=l;
p.id.features.incidentVertex=1
};
v.MakeClipPointVector=function(){
var b=new Vector(2);
b[0]=new j;
b[1]=new j;
return b
};
v.CollidePolygons=function(b,c,d,j,n){
var p;
b.m_pointCount=0;
var l=c.m_radius+j.m_radius;
v.s_edgeAO[0]=0;
var f=v.FindMaxSeparation(v.s_edgeAO,c,d,j,n);
p=v.s_edgeAO[0];
if(!(f>l)){
var g;
v.s_edgeBO[0]=0;
var m=v.FindMaxSeparation(v.s_edgeBO,j,n,c,d);
g=v.s_edgeBO[0];
if(!(m>l)){
var u=0,r=0;
m>0.98*f+0.0010?(f=j,j=c,c=n,u=g,b.m_type=G.e_faceB,r=1):(f=c,c=d,d=
n,u=p,b.m_type=G.e_faceA,r=0);
p=v.s_incidentEdge;
v.FindIncidentEdge(p,f,c,u,j,d);
g=parseInt(f.m_vertexCount);
n=f.m_vertices;
var f=n[u],B;
B=u+1<g?n[parseInt(u+1)]:n[0];
u=v.s_localTangent;
u.Set(B.x-f.x,B.y-f.y);
u.Normalize();
n=v.s_localNormal;
n.x=u.y;
n.y=-u.x;
j=v.s_planePoint;
j.Set(0.5*(f.x+B.x),0.5*(f.y+B.y));
m=v.s_tangent;
g=c.R;
m.x=g.col1.x*u.x+g.col2.x*u.y;
m.y=g.col1.y*u.x+g.col2.y*u.y;
var M=v.s_tangent2;
M.x=-m.x;
M.y=-m.y;
u=v.s_normal;
u.x=m.y;
u.y=-m.x;
var D=v.s_v11,F=v.s_v12;
D.x=c.position.x+(g.col1.x*
f.x+g.col2.x*f.y);
D.y=c.position.y+(g.col1.y*f.x+g.col2.y*f.y);
F.x=c.position.x+(g.col1.x*B.x+g.col2.x*B.y);
F.y=c.position.y+(g.col1.y*B.x+g.col2.y*B.y);
c=u.x*D.x+u.y*D.y;
g=m.x*F.x+m.y*F.y+l;
B=v.s_clipPoints1;
f=v.s_clipPoints2;
F=v.ClipSegmentToLine(B,p,M,-m.x*D.x-m.y*D.y+l);
if(!(2>F)&&(F=v.ClipSegmentToLine(f,B,m,g),!(2>F))){
b.m_localPlaneNormal.SetV(n);
b.m_localPoint.SetV(j);
for(j=n=0;
j<e.b2_maxManifoldPoints;
++j)p=f[j],u.x*p.v.x+u.y*p.v.y-c<=l&&(m=b.m_points[n],g=d.R,M=p.v.x-d.position.x,D=p.v.y-
d.position.y,m.m_localPoint.x=M*g.col1.x+D*g.col1.y,m.m_localPoint.y=M*g.col2.x+D*g.col2.y,m.m_id.Set(p.id),m.m_id.features.flip=r,++n);
b.m_pointCount=n
}
}
}
};
v.CollideCircles=function(b,c,d,j,e){
b.m_pointCount=0;
var n,l;
n=d.R;
l=c.m_p;
var p=d.position.x+(n.col1.x*l.x+n.col2.x*l.y);
d=d.position.y+(n.col1.y*l.x+n.col2.y*l.y);
n=e.R;
l=j.m_p;
p=e.position.x+(n.col1.x*l.x+n.col2.x*l.y)-p;
e=e.position.y+(n.col1.y*l.x+n.col2.y*l.y)-d;
n=c.m_radius+j.m_radius;
p*p+e*e>n*n||(b.m_type=G.e_circles,b.m_localPoint.SetV(c.m_p),
b.m_localPlaneNormal.SetZero(),b.m_pointCount=1,b.m_points[0].m_localPoint.SetV(j.m_p),b.m_points[0].m_id.key=0)
};
v.CollidePolygonAndCircle=function(b,c,d,j,e){
var n=b.m_pointCount=0,l=0,p,f;
f=e.R;
p=j.m_p;
var g=e.position.y+(f.col1.y*p.x+f.col2.y*p.y),n=e.position.x+(f.col1.x*p.x+f.col2.x*p.y)-d.position.x,l=g-d.position.y;
f=d.R;
d=n*f.col1.x+l*f.col1.y;
f=n*f.col2.x+l*f.col2.y;
var m=0,g=-Number.MAX_VALUE;
e=c.m_radius+j.m_radius;
var u=parseInt(c.m_vertexCount),r=c.m_vertices;
c=c.m_normals;
for(var B=
0;
B<u;
++B){
p=r[B];
n=d-p.x;
l=f-p.y;
p=c[B];
n=p.x*n+p.y*l;
if(n>e)return;
n>g&&(g=n,m=B)
}n=parseInt(m);
l=parseInt(n+1<u?n+1:0);
p=r[n];
r=r[l];
if(g<Number.MIN_VALUE)b.m_pointCount=1,b.m_type=G.e_faceA,b.m_localPlaneNormal.SetV(c[m]),b.m_localPoint.x=0.5*(p.x+r.x),b.m_localPoint.y=0.5*(p.y+r.y);
else if(g=(d-r.x)*(p.x-r.x)+(f-r.y)*(p.y-r.y),0>=(d-p.x)*(r.x-p.x)+(f-p.y)*(r.y-p.y)){
if((d-p.x)*(d-p.x)+(f-p.y)*(f-p.y)>e*e)return;
b.m_pointCount=1;
b.m_type=G.e_faceA;
b.m_localPlaneNormal.x=d-p.x;
b.m_localPlaneNormal.y=
f-p.y;
b.m_localPlaneNormal.Normalize();
b.m_localPoint.SetV(p)
}else if(0>=g){
if((d-r.x)*(d-r.x)+(f-r.y)*(f-r.y)>e*e)return;
b.m_pointCount=1;
b.m_type=G.e_faceA;
b.m_localPlaneNormal.x=d-r.x;
b.m_localPlaneNormal.y=f-r.y;
b.m_localPlaneNormal.Normalize();
b.m_localPoint.SetV(r)
}else{
m=0.5*(p.x+r.x);
p=0.5*(p.y+r.y);
g=(d-m)*c[n].x+(f-p)*c[n].y;
if(g>e)return;
b.m_pointCount=1;
b.m_type=G.e_faceA;
b.m_localPlaneNormal.x=c[n].x;
b.m_localPlaneNormal.y=c[n].y;
b.m_localPlaneNormal.Normalize();
b.m_localPoint.Set(m,
p)
}b.m_points[0].m_localPoint.SetV(j.m_p);
b.m_points[0].m_id.key=0
};
v.TestOverlap=function(b,c){
var d=c.lowerBound,j=b.upperBound,e=d.x-j.x,n=d.y-j.y,d=b.lowerBound,j=c.upperBound,l=d.y-j.y;
return 0<e||0<n||0<d.x-j.x||0<l?!1:!0
};
Box2D.postDefs.push(function(){
Box2D.Collision.b2Collision.s_incidentEdge=v.MakeClipPointVector();
Box2D.Collision.b2Collision.s_clipPoints1=v.MakeClipPointVector();
Box2D.Collision.b2Collision.s_clipPoints2=v.MakeClipPointVector();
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
z.b2ContactID=function(){
this.features=new n
};
z.prototype.b2ContactID=function(){
this.features._m_id=this
};
z.prototype.Set=function(b){
this.key=b._key
};
z.prototype.Copy=function(){
var b=new z;
b.key=this.key;
return b
};
Object.defineProperty(z.prototype,"key",{
enumerable:!1,configurable:!0,get:function(){
return this._key
}
});
Object.defineProperty(z.prototype,"key",{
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
A.b2ContactPoint=function(){
this.position=new m;
this.velocity=new m;
this.normal=new m;
this.id=new z
};
E.b2Distance=function(){

};
E.Distance=function(b,c,d){
++E.b2_gjkCalls;
var j=d.proxyA,n=d.proxyB,p=d.transformA,l=d.transformB,g=E.s_simplex;
g.ReadCache(c,j,p,n,l);
var u=g.m_vertices,r=E.s_saveA,B=E.s_saveB,M=0;
g.GetClosestPoint().LengthSquared();
for(var D=0,F,T=0;
20>
T;
){
M=g.m_count;
for(D=0;
D<M;
D++)r[D]=u[D].indexA,B[D]=u[D].indexB;
switch(g.m_count){
case 1:break;
case 2:g.Solve2();
break;
case 3:g.Solve3();
break;
default:e.b2Assert(!1)
}if(3==g.m_count)break;
F=g.GetClosestPoint();
F.LengthSquared();
D=g.GetSearchDirection();
if(D.LengthSquared()<Number.MIN_VALUE*Number.MIN_VALUE)break;
F=u[g.m_count];
F.indexA=j.GetSupport(f.MulTMV(p.R,D.GetNegative()));
F.wA=f.MulX(p,j.GetVertex(F.indexA));
F.indexB=n.GetSupport(f.MulTMV(l.R,D));
F.wB=f.MulX(l,n.GetVertex(F.indexB));
F.w=
f.SubtractVV(F.wB,F.wA);
++T;
++E.b2_gjkIters;
for(var I=!1,D=0;
D<M;
D++)if(F.indexA==r[D]&&F.indexB==B[D]){
I=!0;
break
}if(I)break;
++g.m_count
}E.b2_gjkMaxIters=f.Max(E.b2_gjkMaxIters,T);
g.GetWitnessPoints(b.pointA,b.pointB);
b.distance=f.SubtractVV(b.pointA,b.pointB).Length();
b.iterations=T;
g.WriteCache(c);
d.useRadii&&(c=j.m_radius,n=n.m_radius,b.distance>c+n&&b.distance>Number.MIN_VALUE?(b.distance-=c+n,d=f.SubtractVV(b.pointB,b.pointA),d.Normalize(),b.pointA.x+=c*d.x,b.pointA.y+=c*d.y,b.pointB.x-=n*d.x,
b.pointB.y-=n*d.y):(F=new m,F.x=0.5*(b.pointA.x+b.pointB.x),F.y=0.5*(b.pointA.y+b.pointB.y),b.pointA.x=b.pointB.x=F.x,b.pointA.y=b.pointB.y=F.y,b.distance=0))
};
Box2D.postDefs.push(function(){
Box2D.Collision.b2Distance.s_simplex=new u;
Box2D.Collision.b2Distance.s_saveA=new Vector_a2j_Number(3);
Box2D.Collision.b2Distance.s_saveB=new Vector_a2j_Number(3)
});
H.b2DistanceInput=function(){

};
r.b2DistanceOutput=function(){
this.pointA=new m;
this.pointB=new m
};
J.b2DistanceProxy=function(){

};
J.prototype.Set=
function(j){
switch(j.GetType()){
case d.e_circleShape:j=j instanceof b?j:null;
this.m_vertices=new Vector(1,!0);
this.m_vertices[0]=j.m_p;
this.m_count=1;
this.m_radius=j.m_radius;
break;
case d.e_polygonShape:j=j instanceof c?j:null;
this.m_vertices=j.m_vertices;
this.m_count=j.m_vertexCount;
this.m_radius=j.m_radius;
break;
default:e.b2Assert(!1)
}
};
J.prototype.GetSupport=function(b){
for(var c=0,d=this.m_vertices[0].x*b.x+this.m_vertices[0].y*b.y,j=1;
j<this.m_count;
++j){
var e=this.m_vertices[j].x*b.x+this.m_vertices[j].y*
b.y;
e>d&&(c=j,d=e)
}return c
};
J.prototype.GetSupportVertex=function(b){
for(var c=0,d=this.m_vertices[0].x*b.x+this.m_vertices[0].y*b.y,j=1;
j<this.m_count;
++j){
var e=this.m_vertices[j].x*b.x+this.m_vertices[j].y*b.y;
e>d&&(c=j,d=e)
}return this.m_vertices[c]
};
J.prototype.GetVertexCount=function(){
return this.m_count
};
J.prototype.GetVertex=function(b){
void 0===b&&(b=0);
e.b2Assert(0<=b&&b<this.m_count);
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
var d=this.AllocateNode(),j=e.b2_aabbExtension,n=e.b2_aabbExtension;
d.aabb.lowerBound.x=b.lowerBound.x-j;
d.aabb.lowerBound.y=b.lowerBound.y-n;
d.aabb.upperBound.x=b.upperBound.x+j;
d.aabb.upperBound.y=b.upperBound.y+n;
d.userData=c;
this.InsertLeaf(d);
return d
};
K.prototype.DestroyProxy=function(b){
this.RemoveLeaf(b);
this.FreeNode(b)
};
K.prototype.MoveProxy=function(b,c,d){
e.b2Assert(b.IsLeaf());
if(b.aabb.Contains(c))return!1;

this.RemoveLeaf(b);
var j=e.b2_aabbExtension+e.b2_aabbMultiplier*(0<d.x?d.x:-d.x);
d=e.b2_aabbExtension+e.b2_aabbMultiplier*(0<d.y?d.y:-d.y);
b.aabb.lowerBound.x=c.lowerBound.x-j;
b.aabb.lowerBound.y=c.lowerBound.y-d;
b.aabb.upperBound.x=c.upperBound.x+j;
b.aabb.upperBound.y=c.upperBound.y+d;
this.InsertLeaf(b);
return!0
};
K.prototype.Rebalance=function(b){
void 0===b&&(b=0);
if(null!=this.m_root)for(var c=0;
c<b;
c++){
for(var d=this.m_root,j=0;
!1==d.IsLeaf();
)d=this.m_path>>j&1?d.child2:d.child1,j=j+1&31;
++this.m_path;

this.RemoveLeaf(d);
this.InsertLeaf(d)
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
var d=new Vector,j=0;
for(d[j++]=this.m_root;
0<j;
){
var e=d[--j];
if(e.aabb.TestOverlap(c))if(e.IsLeaf()){
if(!b(e))break
}else d[j++]=e.child1,d[j++]=e.child2
}
}
};
K.prototype.RayCast=function(b,c){
if(null!=this.m_root){
var d=c.p1,j=c.p2,e=f.SubtractVV(d,j);
e.Normalize();
var e=f.CrossFV(1,e),n=f.AbsV(e),l=c.maxFraction,
p=new t,g=0,m=0,g=d.x+l*(j.x-d.x),m=d.y+l*(j.y-d.y);
p.lowerBound.x=Math.min(d.x,g);
p.lowerBound.y=Math.min(d.y,m);
p.upperBound.x=Math.max(d.x,g);
p.upperBound.y=Math.max(d.y,m);
var u=new Vector,r=0;
for(u[r++]=this.m_root;
0<r;
)if(l=u[--r],!1!=l.aabb.TestOverlap(p)&&(g=l.aabb.GetCenter(),m=l.aabb.GetExtents(),!(0<Math.abs(e.x*(d.x-g.x)+e.y*(d.y-g.y))-n.x*m.x-n.y*m.y)))if(l.IsLeaf()){
g=new O;
g.p1=c.p1;
g.p2=c.p2;
g.maxFraction=c.maxFraction;
l=b(g,l);
if(0==l)break;
0<l&&(g=d.x+l*(j.x-d.x),m=d.y+l*(j.y-d.y),
p.lowerBound.x=Math.min(d.x,g),p.lowerBound.y=Math.min(d.y,m),p.upperBound.x=Math.max(d.x,g),p.upperBound.y=Math.max(d.y,m))
}else u[r++]=l.child1,u[r++]=l.child2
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
var c=b.aabb.GetCenter(),d=this.m_root;
if(!1==d.IsLeaf()){
do var j=d.child1,d=d.child2,d=Math.abs((j.aabb.lowerBound.x+j.aabb.upperBound.x)/2-c.x)+Math.abs((j.aabb.lowerBound.y+j.aabb.upperBound.y)/2-c.y)<Math.abs((d.aabb.lowerBound.x+d.aabb.upperBound.x)/2-c.x)+Math.abs((d.aabb.lowerBound.y+d.aabb.upperBound.y)/2-c.y)?j:d;
while(!1==d.IsLeaf())
}c=d.parent;
j=this.AllocateNode();
j.parent=c;
j.userData=null;
j.aabb.Combine(b.aabb,d.aabb);
if(c){
d.parent.child1==d?c.child1=
j:c.child2=j;
j.child1=d;
j.child2=b;
d.parent=j;
b.parent=j;
do{
if(c.aabb.Contains(j.aabb))break;
c.aabb.Combine(c.child1.aabb,c.child2.aabb);
j=c;
c=c.parent
}while(c)
}else j.child1=d,j.child2=b,d.parent=j,this.m_root=b.parent=j
}
};
K.prototype.RemoveLeaf=function(b){
if(b==this.m_root)this.m_root=null;
else{
var c=b.parent,d=c.parent;
b=c.child1==b?c.child2:c.child1;
if(d){
d.child1==c?d.child1=b:d.child2=b;
b.parent=d;
for(this.FreeNode(c);
d;
){
c=d.aabb;
d.aabb=t.Combine(d.child1.aabb,d.child2.aabb);
if(c.Contains(d.aabb))break;

d=d.parent
}
}else this.m_root=b,b.parent=null,this.FreeNode(c)
}
};
P.b2DynamicTreeBroadPhase=function(){
this.m_tree=new K;
this.m_moveBuffer=new Vector;
this.m_pairBuffer=new Vector;
this.m_pairCount=0
};
P.prototype.CreateProxy=function(b,c){
var d=this.m_tree.CreateProxy(b,c);
++this.m_proxyCount;
this.BufferMove(d);
return d
};
P.prototype.DestroyProxy=function(b){
this.UnBufferMove(b);
--this.m_proxyCount;
this.m_tree.DestroyProxy(b)
};
P.prototype.MoveProxy=function(b,c,d){
this.m_tree.MoveProxy(b,c,d)&&this.BufferMove(b)
};

P.prototype.TestOverlap=function(b,c){
var d=this.m_tree.GetFatAABB(b),j=this.m_tree.GetFatAABB(c);
return d.TestOverlap(j)
};
P.prototype.GetUserData=function(b){
return this.m_tree.GetUserData(b)
};
P.prototype.GetFatAABB=function(b){
return this.m_tree.GetFatAABB(b)
};
P.prototype.GetProxyCount=function(){
return this.m_proxyCount
};
P.prototype.UpdatePairs=function(b){
for(var c=this,d=c.m_pairCount=0,j,d=0;
d<c.m_moveBuffer.length;
++d){
j=c.m_moveBuffer[d];
var e=c.m_tree.GetFatAABB(j);
c.m_tree.Query(function(b){
if(b==
j)return!0;
c.m_pairCount==c.m_pairBuffer.length&&(c.m_pairBuffer[c.m_pairCount]=new Q);
var d=c.m_pairBuffer[c.m_pairCount];
d.proxyA=b<j?b:j;
d.proxyB=b>=j?b:j;
++c.m_pairCount;
return!0
},e)
}for(d=c.m_moveBuffer.length=0;
d<c.m_pairCount;
){
var e=c.m_pairBuffer[d],n=c.m_tree.GetUserData(e.proxyA),l=c.m_tree.GetUserData(e.proxyB);
b(n,l);
for(++d;
d<c.m_pairCount;
){
n=c.m_pairBuffer[d];
if(n.proxyA!=e.proxyA||n.proxyB!=e.proxyB)break;
++d
}
}
};
P.prototype.Query=function(b,c){
this.m_tree.Query(b,c)
};
P.prototype.RayCast=
function(b,c){
this.m_tree.RayCast(b,c)
};
P.prototype.Validate=function(){

};
P.prototype.Rebalance=function(b){
void 0===b&&(b=0);
this.m_tree.Rebalance(b)
};
P.prototype.BufferMove=function(b){
this.m_moveBuffer[this.m_moveBuffer.length]=b
};
P.prototype.UnBufferMove=function(b){
this.m_moveBuffer.splice(parseInt(this.m_moveBuffer.indexOf(b)),1)
};
P.prototype.ComparePairs=function(){
return 0
};
P.__implements={

};
P.__implements[M]=!0;
L.b2DynamicTreeNode=function(){
this.aabb=new t
};
L.prototype.IsLeaf=function(){
return null==
this.child1
};
Q.b2DynamicTreePair=function(){

};
G.b2Manifold=function(){
this.m_pointCount=0
};
G.prototype.b2Manifold=function(){
this.m_points=new Vector(e.b2_maxManifoldPoints);
for(var b=0;
b<e.b2_maxManifoldPoints;
b++)this.m_points[b]=new V;
this.m_localPlaneNormal=new m;
this.m_localPoint=new m
};
G.prototype.Reset=function(){
for(var b=0;
b<e.b2_maxManifoldPoints;
b++)(this.m_points[b]instanceof V?this.m_points[b]:null).Reset();
this.m_localPlaneNormal.SetZero();
this.m_localPoint.SetZero();
this.m_pointCount=
this.m_type=0
};
G.prototype.Set=function(b){
this.m_pointCount=b.m_pointCount;
for(var c=0;
c<e.b2_maxManifoldPoints;
c++)(this.m_points[c]instanceof V?this.m_points[c]:null).Set(b.m_points[c]);
this.m_localPlaneNormal.SetV(b.m_localPlaneNormal);
this.m_localPoint.SetV(b.m_localPoint);
this.m_type=b.m_type
};
G.prototype.Copy=function(){
var b=new G;
b.Set(this);
return b
};
Box2D.postDefs.push(function(){
Box2D.Collision.b2Manifold.e_circles=1;
Box2D.Collision.b2Manifold.e_faceA=2;
Box2D.Collision.b2Manifold.e_faceB=
4
});
V.b2ManifoldPoint=function(){
this.m_localPoint=new m;
this.m_id=new z
};
V.prototype.b2ManifoldPoint=function(){
this.Reset()
};
V.prototype.Reset=function(){
this.m_localPoint.SetZero();
this.m_tangentImpulse=this.m_normalImpulse=0;
this.m_id.key=0
};
V.prototype.Set=function(b){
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
O.prototype.b2RayCastInput=function(b,c,d){
void 0===b&&(b=null);
void 0===c&&(c=null);
void 0===d&&(d=1);
b&&this.p1.SetV(b);
c&&this.p2.SetV(c);
this.maxFraction=d
};
W.b2RayCastOutput=function(){
this.normal=new m
};
S.b2Segment=function(){
this.p1=new m;
this.p2=new m
};
S.prototype.TestSegment=function(b,c,d,j){
void 0===j&&(j=0);
var e=d.p1,n=d.p2.x-e.x,l=d.p2.y-e.y;
d=this.p2.y-this.p1.y;
var p=-(this.p2.x-this.p1.x),f=100*Number.MIN_VALUE,
g=-(n*d+l*p);
if(g>f){
var m=e.x-this.p1.x,u=e.y-this.p1.y,e=m*d+u*p;
if(0<=e&&e<=j*g&&(j=-n*u+l*m,-f*g<=j&&j<=g*(1+f)))return e/=g,j=Math.sqrt(d*d+p*p),b[0]=e,c.Set(d/j,p/j),!0
}return!1
};
S.prototype.Extend=function(b){
this.ExtendForward(b);
this.ExtendBackward(b)
};
S.prototype.ExtendForward=function(b){
var c=this.p2.x-this.p1.x,d=this.p2.y-this.p1.y;
b=Math.min(0<c?(b.upperBound.x-this.p1.x)/c:0>c?(b.lowerBound.x-this.p1.x)/c:Number.POSITIVE_INFINITY,0<d?(b.upperBound.y-this.p1.y)/d:0>d?(b.lowerBound.y-
this.p1.y)/d:Number.POSITIVE_INFINITY);
this.p2.x=this.p1.x+c*b;
this.p2.y=this.p1.y+d*b
};
S.prototype.ExtendBackward=function(b){
var c=-this.p2.x+this.p1.x,d=-this.p2.y+this.p1.y;
b=Math.min(0<c?(b.upperBound.x-this.p2.x)/c:0>c?(b.lowerBound.x-this.p2.x)/c:Number.POSITIVE_INFINITY,0<d?(b.upperBound.y-this.p2.y)/d:0>d?(b.lowerBound.y-this.p2.y)/d:Number.POSITIVE_INFINITY);
this.p1.x=this.p2.x+c*b;
this.p1.y=this.p2.y+d*b
};
p.b2SeparationFunction=function(){
this.m_localPoint=new m;
this.m_axis=new m
};
p.prototype.Initialize=
function(b,c,d,j,n){
this.m_proxyA=c;
this.m_proxyB=j;
var g=parseInt(b.count);
e.b2Assert(0<g&&3>g);
var l,u,r,B,M=0,D=0;
1==g?(this.m_type=p.e_points,l=this.m_proxyA.GetVertex(b.indexA[0]),u=this.m_proxyB.GetVertex(b.indexB[0]),g=l,b=d.R,c=d.position.x+(b.col1.x*g.x+b.col2.x*g.y),j=d.position.y+(b.col1.y*g.x+b.col2.y*g.y),g=u,b=n.R,r=n.position.x+(b.col1.x*g.x+b.col2.x*g.y),B=n.position.y+(b.col1.y*g.x+b.col2.y*g.y),this.m_axis.x=r-c,this.m_axis.y=B-j,this.m_axis.Normalize()):(b.indexB[0]==b.indexB[1]?
(this.m_type=p.e_faceA,c=this.m_proxyA.GetVertex(b.indexA[0]),j=this.m_proxyA.GetVertex(b.indexA[1]),u=this.m_proxyB.GetVertex(b.indexB[0]),this.m_localPoint.x=0.5*(c.x+j.x),this.m_localPoint.y=0.5*(c.y+j.y),this.m_axis=f.CrossVF(f.SubtractVV(j,c),1),this.m_axis.Normalize(),g=this.m_axis,b=d.R,M=b.col1.x*g.x+b.col2.x*g.y,D=b.col1.y*g.x+b.col2.y*g.y,g=this.m_localPoint,b=d.R,c=d.position.x+(b.col1.x*g.x+b.col2.x*g.y),j=d.position.y+(b.col1.y*g.x+b.col2.y*g.y),g=u,b=n.R,r=n.position.x+(b.col1.x*g.x+
b.col2.x*g.y),B=n.position.y+(b.col1.y*g.x+b.col2.y*g.y),M=(r-c)*M+(B-j)*D):b.indexA[0]==b.indexA[0]?(this.m_type=p.e_faceB,r=this.m_proxyB.GetVertex(b.indexB[0]),B=this.m_proxyB.GetVertex(b.indexB[1]),l=this.m_proxyA.GetVertex(b.indexA[0]),this.m_localPoint.x=0.5*(r.x+B.x),this.m_localPoint.y=0.5*(r.y+B.y),this.m_axis=f.CrossVF(f.SubtractVV(B,r),1),this.m_axis.Normalize(),g=this.m_axis,b=n.R,M=b.col1.x*g.x+b.col2.x*g.y,D=b.col1.y*g.x+b.col2.y*g.y,g=this.m_localPoint,b=n.R,r=n.position.x+(b.col1.x*
g.x+b.col2.x*g.y),B=n.position.y+(b.col1.y*g.x+b.col2.y*g.y),g=l,b=d.R,c=d.position.x+(b.col1.x*g.x+b.col2.x*g.y),j=d.position.y+(b.col1.y*g.x+b.col2.y*g.y),M=(c-r)*M+(j-B)*D):(c=this.m_proxyA.GetVertex(b.indexA[0]),j=this.m_proxyA.GetVertex(b.indexA[1]),r=this.m_proxyB.GetVertex(b.indexB[0]),B=this.m_proxyB.GetVertex(b.indexB[1]),f.MulX(d,l),l=f.MulMV(d.R,f.SubtractVV(j,c)),f.MulX(n,u),M=f.MulMV(n.R,f.SubtractVV(B,r)),n=l.x*l.x+l.y*l.y,u=M.x*M.x+M.y*M.y,b=f.SubtractVV(M,l),d=l.x*b.x+l.y*b.y,b=M.x*
b.x+M.y*b.y,l=l.x*M.x+l.y*M.y,D=n*u-l*l,M=0,0!=D&&(M=f.Clamp((l*b-d*u)/D,0,1)),0>(l*M+b)/u&&(M=f.Clamp((l-d)/n,0,1)),l=new m,l.x=c.x+M*(j.x-c.x),l.y=c.y+M*(j.y-c.y),u=new m,u.x=r.x+M*(B.x-r.x),u.y=r.y+M*(B.y-r.y),0==M||1==M?(this.m_type=p.e_faceB,this.m_axis=f.CrossVF(f.SubtractVV(B,r),1),this.m_axis.Normalize(),this.m_localPoint=u):(this.m_type=p.e_faceA,this.m_axis=f.CrossVF(f.SubtractVV(j,c),1),this.m_localPoint=l)),0>M&&this.m_axis.NegativeSelf())
};
p.prototype.Evaluate=function(b,c){
var d,j,n=
0;
switch(this.m_type){
case p.e_points:return d=f.MulTMV(b.R,this.m_axis),j=f.MulTMV(c.R,this.m_axis.GetNegative()),d=this.m_proxyA.GetSupportVertex(d),j=this.m_proxyB.GetSupportVertex(j),d=f.MulX(b,d),j=f.MulX(c,j),(j.x-d.x)*this.m_axis.x+(j.y-d.y)*this.m_axis.y;
case p.e_faceA:return n=f.MulMV(b.R,this.m_axis),d=f.MulX(b,this.m_localPoint),j=f.MulTMV(c.R,n.GetNegative()),j=this.m_proxyB.GetSupportVertex(j),j=f.MulX(c,j),(j.x-d.x)*n.x+(j.y-d.y)*n.y;
case p.e_faceB:return n=f.MulMV(c.R,this.m_axis),
j=f.MulX(c,this.m_localPoint),d=f.MulTMV(b.R,n.GetNegative()),d=this.m_proxyA.GetSupportVertex(d),d=f.MulX(b,d),(d.x-j.x)*n.x+(d.y-j.y)*n.y;
default:return e.b2Assert(!1),0
}
};
Box2D.postDefs.push(function(){
Box2D.Collision.b2SeparationFunction.e_points=1;
Box2D.Collision.b2SeparationFunction.e_faceA=2;
Box2D.Collision.b2SeparationFunction.e_faceB=4
});
u.b2Simplex=function(){
this.m_v1=new B;
this.m_v2=new B;
this.m_v3=new B;
this.m_vertices=new Vector(3)
};
u.prototype.b2Simplex=function(){
this.m_vertices[0]=
this.m_v1;
this.m_vertices[1]=this.m_v2;
this.m_vertices[2]=this.m_v3
};
u.prototype.ReadCache=function(b,c,d,j,n){
e.b2Assert(0<=b.count&&3>=b.count);
var p,l;
this.m_count=b.count;
for(var g=this.m_vertices,m=0;
m<this.m_count;
m++){
var u=g[m];
u.indexA=b.indexA[m];
u.indexB=b.indexB[m];
p=c.GetVertex(u.indexA);
l=j.GetVertex(u.indexB);
u.wA=f.MulX(d,p);
u.wB=f.MulX(n,l);
u.w=f.SubtractVV(u.wB,u.wA);
u.a=0
}if(1<this.m_count&&(b=b.metric,p=this.GetMetric(),p<0.5*b||2*b<p||p<Number.MIN_VALUE))this.m_count=0;
0==this.m_count&&
(u=g[0],u.indexA=0,u.indexB=0,p=c.GetVertex(0),l=j.GetVertex(0),u.wA=f.MulX(d,p),u.wB=f.MulX(n,l),u.w=f.SubtractVV(u.wB,u.wA),this.m_count=1)
};
u.prototype.WriteCache=function(b){
b.metric=this.GetMetric();
b.count=Box2D.parseUInt(this.m_count);
for(var c=this.m_vertices,d=0;
d<this.m_count;
d++)b.indexA[d]=Box2D.parseUInt(c[d].indexA),b.indexB[d]=Box2D.parseUInt(c[d].indexB)
};
u.prototype.GetSearchDirection=function(){
switch(this.m_count){
case 1:return this.m_v1.w.GetNegative();
case 2:var b=f.SubtractVV(this.m_v2.w,
this.m_v1.w);
return 0<f.CrossVV(b,this.m_v1.w.GetNegative())?f.CrossFV(1,b):f.CrossVF(b,1);
default:return e.b2Assert(!1),new m
}
};
u.prototype.GetClosestPoint=function(){
switch(this.m_count){
case 0:return e.b2Assert(!1),new m;
case 1:return this.m_v1.w;
case 2:return new m(this.m_v1.a*this.m_v1.w.x+this.m_v2.a*this.m_v2.w.x,this.m_v1.a*this.m_v1.w.y+this.m_v2.a*this.m_v2.w.y);
default:return e.b2Assert(!1),new m
}
};
u.prototype.GetWitnessPoints=function(b,c){
switch(this.m_count){
case 0:e.b2Assert(!1);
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
default:e.b2Assert(!1)
}
};

u.prototype.GetMetric=function(){
switch(this.m_count){
case 0:return e.b2Assert(!1),0;
case 1:return 0;
case 2:return f.SubtractVV(this.m_v1.w,this.m_v2.w).Length();
case 3:return f.CrossVV(f.SubtractVV(this.m_v2.w,this.m_v1.w),f.SubtractVV(this.m_v3.w,this.m_v1.w));
default:return e.b2Assert(!1),0
}
};
u.prototype.Solve2=function(){
var b=this.m_v1.w,c=this.m_v2.w,d=f.SubtractVV(c,b),b=-(b.x*d.x+b.y*d.y);
0>=b?this.m_count=this.m_v1.a=1:(c=c.x*d.x+c.y*d.y,0>=c?(this.m_count=this.m_v2.a=1,this.m_v1.Set(this.m_v2)):
(d=1/(c+b),this.m_v1.a=c*d,this.m_v2.a=b*d,this.m_count=2))
};
u.prototype.Solve3=function(){
var b=this.m_v1.w,c=this.m_v2.w,d=this.m_v3.w,j=f.SubtractVV(c,b),e=f.Dot(b,j),n=f.Dot(c,j),e=-e,l=f.SubtractVV(d,b),p=f.Dot(b,l),g=f.Dot(d,l),p=-p,m=f.SubtractVV(d,c),u=f.Dot(c,m),m=f.Dot(d,m),u=-u,l=f.CrossVV(j,l),j=l*f.CrossVV(c,d),d=l*f.CrossVV(d,b),b=l*f.CrossVV(b,c);
0>=e&&0>=p?this.m_count=this.m_v1.a=1:0<n&&0<e&&0>=b?(g=1/(n+e),this.m_v1.a=n*g,this.m_v2.a=e*g,this.m_count=2):0<g&&0<p&&0>=d?(n=1/(g+p),
this.m_v1.a=g*n,this.m_v3.a=p*n,this.m_count=2,this.m_v2.Set(this.m_v3)):0>=n&&0>=u?(this.m_count=this.m_v2.a=1,this.m_v1.Set(this.m_v2)):0>=g&&0>=m?(this.m_count=this.m_v3.a=1,this.m_v1.Set(this.m_v3)):0<m&&0<u&&0>=j?(n=1/(m+u),this.m_v2.a=m*n,this.m_v3.a=u*n,this.m_count=2,this.m_v1.Set(this.m_v3)):(n=1/(j+d+b),this.m_v1.a=j*n,this.m_v2.a=d*n,this.m_v3.a=b*n,this.m_count=3)
};
D.b2SimplexCache=function(){
this.indexA=new Vector_a2j_Number(3);
this.indexB=new Vector_a2j_Number(3)
};
B.b2SimplexVertex=
function(){

};
B.prototype.Set=function(b){
this.wA.SetV(b.wA);
this.wB.SetV(b.wB);
this.w.SetV(b.w);
this.a=b.a;
this.indexA=b.indexA;
this.indexB=b.indexB
};
F.b2TimeOfImpact=function(){

};
F.TimeOfImpact=function(b){
++F.b2_toiCalls;
var c=b.proxyA,d=b.proxyB,j=b.sweepA,n=b.sweepB;
e.b2Assert(j.t0==n.t0);
e.b2Assert(1-j.t0>Number.MIN_VALUE);
var p=c.m_radius+d.m_radius;
b=b.tolerance;
var l=0,g=0,m=0;
F.s_cache.count=0;
for(F.s_distanceInput.useRadii=!1;
){
j.GetTransform(F.s_xfA,l);
n.GetTransform(F.s_xfB,l);
F.s_distanceInput.proxyA=
c;
F.s_distanceInput.proxyB=d;
F.s_distanceInput.transformA=F.s_xfA;
F.s_distanceInput.transformB=F.s_xfB;
E.Distance(F.s_distanceOutput,F.s_cache,F.s_distanceInput);
if(0>=F.s_distanceOutput.distance){
l=1;
break
}F.s_fcn.Initialize(F.s_cache,c,F.s_xfA,d,F.s_xfB);
var u=F.s_fcn.Evaluate(F.s_xfA,F.s_xfB);
if(0>=u){
l=1;
break
}0==g&&(m=u>p?f.Max(p-b,0.75*p):f.Max(u-b,0.02*p));
if(u-m<0.5*b){
if(0==g){
l=1;
break
}break
}var r=l,B=l,M=1;
j.GetTransform(F.s_xfA,M);
n.GetTransform(F.s_xfB,M);
var D=F.s_fcn.Evaluate(F.s_xfA,
F.s_xfB);
if(D>=m){
l=1;
break
}for(var T=0;
){
var I=0,I=T&1?B+(m-u)*(M-B)/(D-u):0.5*(B+M);
j.GetTransform(F.s_xfA,I);
n.GetTransform(F.s_xfB,I);
var t=F.s_fcn.Evaluate(F.s_xfA,F.s_xfB);
if(f.Abs(t-m)<0.025*b){
r=I;
break
}t>m?(B=I,u=t):(M=I,D=t);
++T;
++F.b2_toiRootIters;
if(50==T)break
}F.b2_toiMaxRootIters=f.Max(F.b2_toiMaxRootIters,T);
if(r<(1+100*Number.MIN_VALUE)*l)break;
l=r;
g++;
++F.b2_toiIters;
if(1E3==g)break
}F.b2_toiMaxIters=f.Max(F.b2_toiMaxIters,g);
return l
};
Box2D.postDefs.push(function(){
Box2D.Collision.b2TimeOfImpact.b2_toiCalls=
0;
Box2D.Collision.b2TimeOfImpact.b2_toiIters=0;
Box2D.Collision.b2TimeOfImpact.b2_toiMaxIters=0;
Box2D.Collision.b2TimeOfImpact.b2_toiRootIters=0;
Box2D.Collision.b2TimeOfImpact.b2_toiMaxRootIters=0;
Box2D.Collision.b2TimeOfImpact.s_cache=new D;
Box2D.Collision.b2TimeOfImpact.s_distanceInput=new H;
Box2D.Collision.b2TimeOfImpact.s_xfA=new s;
Box2D.Collision.b2TimeOfImpact.s_xfB=new s;
Box2D.Collision.b2TimeOfImpact.s_fcn=new p;
Box2D.Collision.b2TimeOfImpact.s_distanceOutput=new r
});
I.b2TOIInput=function(){
this.proxyA=
new J;
this.proxyB=new J;
this.sweepA=new g;
this.sweepB=new g
};
T.b2WorldManifold=function(){
this.m_normal=new m
};
T.prototype.b2WorldManifold=function(){
this.m_points=new Vector(e.b2_maxManifoldPoints);
for(var b=0;
b<e.b2_maxManifoldPoints;
b++)this.m_points[b]=new m
};
T.prototype.Initialize=function(b,c,d,j,e){
void 0===d&&(d=0);
void 0===e&&(e=0);
if(0!=b.m_pointCount){
var n=0,l,p,f=0,g=0,m=0,u=0,r=0;
switch(b.m_type){
case G.e_circles:p=c.R;
l=b.m_localPoint;
n=c.position.x+p.col1.x*l.x+p.col2.x*l.y;
c=c.position.y+
p.col1.y*l.x+p.col2.y*l.y;
p=j.R;
l=b.m_points[0].m_localPoint;
b=j.position.x+p.col1.x*l.x+p.col2.x*l.y;
j=j.position.y+p.col1.y*l.x+p.col2.y*l.y;
l=b-n;
p=j-c;
f=l*l+p*p;
f>Number.MIN_VALUE*Number.MIN_VALUE?(f=Math.sqrt(f),this.m_normal.x=l/f,this.m_normal.y=p/f):(this.m_normal.x=1,this.m_normal.y=0);
l=c+d*this.m_normal.y;
j-=e*this.m_normal.y;
this.m_points[0].x=0.5*(n+d*this.m_normal.x+(b-e*this.m_normal.x));
this.m_points[0].y=0.5*(l+j);
break;
case G.e_faceA:p=c.R;
l=b.m_localPlaneNormal;
f=p.col1.x*l.x+p.col2.x*
l.y;
g=p.col1.y*l.x+p.col2.y*l.y;
p=c.R;
l=b.m_localPoint;
m=c.position.x+p.col1.x*l.x+p.col2.x*l.y;
u=c.position.y+p.col1.y*l.x+p.col2.y*l.y;
this.m_normal.x=f;
this.m_normal.y=g;
for(n=0;
n<b.m_pointCount;
n++)p=j.R,l=b.m_points[n].m_localPoint,r=j.position.x+p.col1.x*l.x+p.col2.x*l.y,l=j.position.y+p.col1.y*l.x+p.col2.y*l.y,this.m_points[n].x=r+0.5*(d-(r-m)*f-(l-u)*g-e)*f,this.m_points[n].y=l+0.5*(d-(r-m)*f-(l-u)*g-e)*g;
break;
case G.e_faceB:p=j.R;
l=b.m_localPlaneNormal;
f=p.col1.x*l.x+p.col2.x*l.y;
g=p.col1.y*
l.x+p.col2.y*l.y;
p=j.R;
l=b.m_localPoint;
m=j.position.x+p.col1.x*l.x+p.col2.x*l.y;
u=j.position.y+p.col1.y*l.x+p.col2.y*l.y;
this.m_normal.x=-f;
this.m_normal.y=-g;
for(n=0;
n<b.m_pointCount;
n++)p=c.R,l=b.m_points[n].m_localPoint,r=c.position.x+p.col1.x*l.x+p.col2.x*l.y,l=c.position.y+p.col1.y*l.x+p.col2.y*l.y,this.m_points[n].x=r+0.5*(e-(r-m)*f-(l-u)*g-d)*f,this.m_points[n].y=l+0.5*(e-(r-m)*f-(l-u)*g-d)*g
}
}
};
j.ClipVertex=function(){
this.v=new m;
this.id=new z
};
j.prototype.Set=function(b){
this.v.SetV(b.v);

this.id.Set(b.id)
};
n.Features=function(){

};
Object.defineProperty(n.prototype,"referenceEdge",{
enumerable:!1,configurable:!0,get:function(){
return this._referenceEdge
}
});
Object.defineProperty(n.prototype,"referenceEdge",{
enumerable:!1,configurable:!0,set:function(b){
void 0===b&&(b=0);
this._referenceEdge=b;
this._m_id._key=this._m_id._key&4294967040|this._referenceEdge&255
}
});
Object.defineProperty(n.prototype,"incidentEdge",{
enumerable:!1,configurable:!0,get:function(){
return this._incidentEdge
}
});
Object.defineProperty(n.prototype,
"incidentEdge",{
enumerable:!1,configurable:!0,set:function(b){
void 0===b&&(b=0);
this._incidentEdge=b;
this._m_id._key=this._m_id._key&4294902015|this._incidentEdge<<8&65280
}
});
Object.defineProperty(n.prototype,"incidentVertex",{
enumerable:!1,configurable:!0,get:function(){
return this._incidentVertex
}
});
Object.defineProperty(n.prototype,"incidentVertex",{
enumerable:!1,configurable:!0,set:function(b){
void 0===b&&(b=0);
this._incidentVertex=b;
this._m_id._key=this._m_id._key&4278255615|this._incidentVertex<<
16&16711680
}
});
Object.defineProperty(n.prototype,"flip",{
enumerable:!1,configurable:!0,get:function(){
return this._flip
}
});
Object.defineProperty(n.prototype,"flip",{
enumerable:!1,configurable:!0,set:function(b){
void 0===b&&(b=0);
this._flip=b;
this._m_id._key=this._m_id._key&16777215|this._flip<<24&4278190080
}
})
})();

(function(){
var b=Box2D.Common.b2Settings,c=Box2D.Collision.Shapes.b2CircleShape,d=Box2D.Collision.Shapes.b2EdgeChainDef,e=Box2D.Collision.Shapes.b2EdgeShape,f=Box2D.Collision.Shapes.b2MassData,g=Box2D.Collision.Shapes.b2PolygonShape,s=Box2D.Collision.Shapes.b2Shape,m=Box2D.Common.Math.b2Mat22,t=Box2D.Common.Math.b2Math,x=Box2D.Common.Math.b2Transform,y=Box2D.Common.Math.b2Vec2,v=Box2D.Collision.b2Distance,z=Box2D.Collision.b2DistanceInput,A=Box2D.Collision.b2DistanceOutput,E=Box2D.Collision.b2DistanceProxy,
H=Box2D.Collision.b2SimplexCache;
Box2D.inherit(c,Box2D.Collision.Shapes.b2Shape);
c.prototype.__super=Box2D.Collision.Shapes.b2Shape.prototype;
c.b2CircleShape=function(){
Box2D.Collision.Shapes.b2Shape.b2Shape.apply(this,arguments);
this.m_p=new y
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
var e=d.R,f=c.p1.x-(d.position.x+(e.col1.x*this.m_p.x+e.col2.x*this.m_p.y));
d=c.p1.y-(d.position.y+(e.col1.y*this.m_p.x+e.col2.y*this.m_p.y));
var e=c.p2.x-c.p1.x,g=c.p2.y-c.p1.y,m=f*e+d*g,t=e*e+g*g,s=m*m-t*(f*f+d*d-this.m_radius*this.m_radius);
if(0>s||t<Number.MIN_VALUE)return!1;
m=-(m+Math.sqrt(s));
return 0<=m&&m<=c.maxFraction*
t?(m/=t,b.fraction=m,b.normal.x=f+m*e,b.normal.y=d+m*g,b.normal.Normalize(),!0):!1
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
d=t.MulX(d,this.m_p);
var f=-(t.Dot(b,d)-c);
if(f<-this.m_radius+Number.MIN_VALUE)return 0;
if(f>this.m_radius)return e.SetV(d),Math.PI*this.m_radius*this.m_radius;
c=this.m_radius*this.m_radius;
var g=f*f,f=c*(Math.asin(f/this.m_radius)+Math.PI/2)+f*Math.sqrt(c-g);
c=-2/3*Math.pow(c-g,1.5)/f;
e.x=d.x+b.x*c;
e.y=d.y+b.y*c;
return f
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
this.m_type=s.e_circleShape;
this.m_radius=b
};
d.b2EdgeChainDef=function(){

};
d.prototype.b2EdgeChainDef=function(){
this.vertexCount=0;
this.isALoop=!0;
this.vertices=[]
};
Box2D.inherit(e,Box2D.Collision.Shapes.b2Shape);
e.prototype.__super=
Box2D.Collision.Shapes.b2Shape.prototype;
e.b2EdgeShape=function(){
Box2D.Collision.Shapes.b2Shape.b2Shape.apply(this,arguments);
this.s_supportVec=new y;
this.m_v1=new y;
this.m_v2=new y;
this.m_coreV1=new y;
this.m_coreV2=new y;
this.m_normal=new y;
this.m_direction=new y;
this.m_cornerDir1=new y;
this.m_cornerDir2=new y
};
e.prototype.TestPoint=function(){
return!1
};
e.prototype.RayCast=function(b,c,d){
var e,f=c.p2.x-c.p1.x,g=c.p2.y-c.p1.y;
e=d.R;
var m=d.position.x+(e.col1.x*this.m_v1.x+e.col2.x*this.m_v1.y),
t=d.position.y+(e.col1.y*this.m_v1.x+e.col2.y*this.m_v1.y),s=d.position.y+(e.col1.y*this.m_v2.x+e.col2.y*this.m_v2.y)-t;
d=-(d.position.x+(e.col1.x*this.m_v2.x+e.col2.x*this.m_v2.y)-m);
e=100*Number.MIN_VALUE;
var x=-(f*s+g*d);
if(x>e){
var m=c.p1.x-m,v=c.p1.y-t,t=m*s+v*d;
if(0<=t&&t<=c.maxFraction*x&&(c=-f*v+g*m,-e*x<=c&&c<=x*(1+e)))return b.fraction=t/x,c=Math.sqrt(s*s+d*d),b.normal.x=s/c,b.normal.y=d/c,!0
}return!1
};
e.prototype.ComputeAABB=function(b,c){
var d=c.R,e=c.position.x+(d.col1.x*this.m_v1.x+
d.col2.x*this.m_v1.y),f=c.position.y+(d.col1.y*this.m_v1.x+d.col2.y*this.m_v1.y),g=c.position.x+(d.col1.x*this.m_v2.x+d.col2.x*this.m_v2.y),d=c.position.y+(d.col1.y*this.m_v2.x+d.col2.y*this.m_v2.y);
e<g?(b.lowerBound.x=e,b.upperBound.x=g):(b.lowerBound.x=g,b.upperBound.x=e);
f<d?(b.lowerBound.y=f,b.upperBound.y=d):(b.lowerBound.y=d,b.upperBound.y=f)
};
e.prototype.ComputeMass=function(b){
b.mass=0;
b.center.SetV(this.m_v1);
b.I=0
};
e.prototype.ComputeSubmergedArea=function(b,c,d,e){
void 0===c&&(c=0);
var f=
new y(b.x*c,b.y*c),g=t.MulX(d,this.m_v1);
d=t.MulX(d,this.m_v2);
var m=t.Dot(b,g)-c;
b=t.Dot(b,d)-c;
if(0<m){
if(0<b)return 0;
g.x=-b/(m-b)*g.x+m/(m-b)*d.x;
g.y=-b/(m-b)*g.y+m/(m-b)*d.y
}else 0<b&&(d.x=-b/(m-b)*g.x+m/(m-b)*d.x,d.y=-b/(m-b)*g.y+m/(m-b)*d.y);
e.x=(f.x+g.x+d.x)/3;
e.y=(f.y+g.y+d.y)/3;
return 0.5*((g.x-f.x)*(d.y-f.y)-(g.y-f.y)*(d.x-f.x))
};
e.prototype.GetLength=function(){
return this.m_length
};
e.prototype.GetVertex1=function(){
return this.m_v1
};
e.prototype.GetVertex2=function(){
return this.m_v2
};

e.prototype.GetCoreVertex1=function(){
return this.m_coreV1
};
e.prototype.GetCoreVertex2=function(){
return this.m_coreV2
};
e.prototype.GetNormalVector=function(){
return this.m_normal
};
e.prototype.GetDirectionVector=function(){
return this.m_direction
};
e.prototype.GetCorner1Vector=function(){
return this.m_cornerDir1
};
e.prototype.GetCorner2Vector=function(){
return this.m_cornerDir2
};
e.prototype.Corner1IsConvex=function(){
return this.m_cornerConvex1
};
e.prototype.Corner2IsConvex=function(){
return this.m_cornerConvex2
};

e.prototype.GetFirstVertex=function(b){
var c=b.R;
return new y(b.position.x+(c.col1.x*this.m_coreV1.x+c.col2.x*this.m_coreV1.y),b.position.y+(c.col1.y*this.m_coreV1.x+c.col2.y*this.m_coreV1.y))
};
e.prototype.GetNextEdge=function(){
return this.m_nextEdge
};
e.prototype.GetPrevEdge=function(){
return this.m_prevEdge
};
e.prototype.Support=function(b,c,d){
void 0===c&&(c=0);
void 0===d&&(d=0);
var e=b.R,f=b.position.x+(e.col1.x*this.m_coreV1.x+e.col2.x*this.m_coreV1.y),g=b.position.y+(e.col1.y*this.m_coreV1.x+
e.col2.y*this.m_coreV1.y),m=b.position.x+(e.col1.x*this.m_coreV2.x+e.col2.x*this.m_coreV2.y);
b=b.position.y+(e.col1.y*this.m_coreV2.x+e.col2.y*this.m_coreV2.y);
f*c+g*d>m*c+b*d?(this.s_supportVec.x=f,this.s_supportVec.y=g):(this.s_supportVec.x=m,this.s_supportVec.y=b);
return this.s_supportVec
};
e.prototype.b2EdgeShape=function(c,d){
this.__super.b2Shape.call(this);
this.m_type=s.e_edgeShape;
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
e.prototype.SetPrevEdge=
function(b,c,d,e){
this.m_prevEdge=b;
this.m_coreV1=c;
this.m_cornerDir1=d;
this.m_cornerConvex1=e
};
e.prototype.SetNextEdge=function(b,c,d,e){
this.m_nextEdge=b;
this.m_coreV2=c;
this.m_cornerDir2=d;
this.m_cornerConvex2=e
};
f.b2MassData=function(){
this.mass=0;
this.center=new y(0,0);
this.I=0
};
Box2D.inherit(g,Box2D.Collision.Shapes.b2Shape);
g.prototype.__super=Box2D.Collision.Shapes.b2Shape.prototype;
g.b2PolygonShape=function(){
Box2D.Collision.Shapes.b2Shape.b2Shape.apply(this,arguments)
};
g.prototype.Copy=
function(){
var b=new g;
b.Set(this);
return b
};
g.prototype.Set=function(b){
this.__super.Set.call(this,b);
if(Box2D.is(b,g)){
b=b instanceof g?b:null;
this.m_centroid.SetV(b.m_centroid);
this.m_vertexCount=b.m_vertexCount;
this.Reserve(this.m_vertexCount);
for(var c=0;
c<this.m_vertexCount;
c++)this.m_vertices[c].SetV(b.m_vertices[c]),this.m_normals[c].SetV(b.m_normals[c])
}
};
g.prototype.SetAsArray=function(b,c){
void 0===c&&(c=0);
for(var d=new Vector,e=0,f,e=0;
e<b.length;
++e)f=b[e],d.push(f);
this.SetAsVector(d,
c)
};
g.AsArray=function(b,c){
void 0===c&&(c=0);
var d=new g;
d.SetAsArray(b,c);
return d
};
g.prototype.SetAsVector=function(c,d){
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
var f=parseInt(e),m=parseInt(e+1<this.m_vertexCount?e+1:0),f=t.SubtractVV(this.m_vertices[m],this.m_vertices[f]);
b.b2Assert(f.LengthSquared()>Number.MIN_VALUE);
this.m_normals[e].SetV(t.CrossVF(f,
1));
this.m_normals[e].Normalize()
}this.m_centroid=g.ComputeCentroid(this.m_vertices,this.m_vertexCount)
};
g.AsVector=function(b,c){
void 0===c&&(c=0);
var d=new g;
d.SetAsVector(b,c);
return d
};
g.prototype.SetAsBox=function(b,c){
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
g.AsBox=function(b,c){
void 0===b&&(b=0);
void 0===c&&(c=0);
var d=new g;
d.SetAsBox(b,c);
return d
};
g.prototype.SetAsOrientedBox=function(b,c,d,e){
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
b=new x;
b.position=d;
b.R.Set(e);
for(d=0;
d<this.m_vertexCount;
++d)this.m_vertices[d]=t.MulX(b,this.m_vertices[d]),this.m_normals[d]=t.MulMV(b.R,this.m_normals[d])
};
g.AsOrientedBox=function(b,c,d,e){
void 0===b&&(b=0);
void 0===c&&(c=0);
void 0===d&&(d=null);
void 0===e&&(e=0);
var f=new g;
f.SetAsOrientedBox(b,c,d,e);
return f
};
g.prototype.SetAsEdge=function(b,c){
this.m_vertexCount=2;
this.Reserve(2);
this.m_vertices[0].SetV(b);
this.m_vertices[1].SetV(c);
this.m_centroid.x=0.5*(b.x+c.x);

this.m_centroid.y=0.5*(b.y+c.y);
this.m_normals[0]=t.CrossVF(t.SubtractVV(c,b),1);
this.m_normals[0].Normalize();
this.m_normals[1].x=-this.m_normals[0].x;
this.m_normals[1].y=-this.m_normals[0].y
};
g.AsEdge=function(b,c){
var d=new g;
d.SetAsEdge(b,c);
return d
};
g.prototype.TestPoint=function(b,c){
var d;
d=b.R;
for(var e=c.x-b.position.x,f=c.y-b.position.y,g=e*d.col1.x+f*d.col1.y,m=e*d.col2.x+f*d.col2.y,t=0;
t<this.m_vertexCount;
++t)if(d=this.m_vertices[t],e=g-d.x,f=m-d.y,d=this.m_normals[t],0<d.x*e+d.y*f)return!1;

return!0
};
g.prototype.RayCast=function(b,c,d){
var e=0,f=c.maxFraction,g=0,m=0,t,s,g=c.p1.x-d.position.x,m=c.p1.y-d.position.y;
t=d.R;
var x=g*t.col1.x+m*t.col1.y,v=g*t.col2.x+m*t.col2.y,g=c.p2.x-d.position.x,m=c.p2.y-d.position.y;
t=d.R;
c=g*t.col1.x+m*t.col1.y-x;
t=g*t.col2.x+m*t.col2.y-v;
for(var z=-1,p=0;
p<this.m_vertexCount;
++p){
s=this.m_vertices[p];
g=s.x-x;
m=s.y-v;
s=this.m_normals[p];
g=s.x*g+s.y*m;
m=s.x*c+s.y*t;
if(0==m){
if(0>g)return!1
}else 0>m&&g<e*m?(e=g/m,z=p):0<m&&g<f*m&&(f=g/m);
if(f<e-Number.MIN_VALUE)return!1
}return 0<=
z?(b.fraction=e,t=d.R,s=this.m_normals[z],b.normal.x=t.col1.x*s.x+t.col2.x*s.y,b.normal.y=t.col1.y*s.x+t.col2.y*s.y,!0):!1
};
g.prototype.ComputeAABB=function(b,c){
for(var d=c.R,e=this.m_vertices[0],f=c.position.x+(d.col1.x*e.x+d.col2.x*e.y),g=c.position.y+(d.col1.y*e.x+d.col2.y*e.y),m=f,t=g,s=1;
s<this.m_vertexCount;
++s)var e=this.m_vertices[s],x=c.position.x+(d.col1.x*e.x+d.col2.x*e.y),e=c.position.y+(d.col1.y*e.x+d.col2.y*e.y),f=f<x?f:x,g=g<e?g:e,m=m>x?m:x,t=t>e?t:e;
b.lowerBound.x=f-this.m_radius;

b.lowerBound.y=g-this.m_radius;
b.upperBound.x=m+this.m_radius;
b.upperBound.y=t+this.m_radius
};
g.prototype.ComputeMass=function(b,c){
void 0===c&&(c=0);
if(2==this.m_vertexCount)b.center.x=0.5*(this.m_vertices[0].x+this.m_vertices[1].x),b.center.y=0.5*(this.m_vertices[0].y+this.m_vertices[1].y),b.mass=0,b.I=0;
else{
for(var d=0,e=0,f=0,g=0,m=1/3,t=0;
t<this.m_vertexCount;
++t)var s=this.m_vertices[t],x=t+1<this.m_vertexCount?this.m_vertices[parseInt(t+1)]:this.m_vertices[0],v=s.x-0,z=s.y-0,p=x.x-0,u=x.y-
0,D=v*u-z*p,B=0.5*D,f=f+B,d=d+B*m*(0+s.x+x.x),e=e+B*m*(0+s.y+x.y),s=v,g=g+D*(m*(0.25*(s*s+p*s+p*p)+(0*s+0*p))+0+(m*(0.25*(z*z+u*z+u*u)+(0*z+0*u))+0));
b.mass=c*f;
b.center.Set(d*(1/f),e*(1/f));
b.I=c*g
}
};
g.prototype.ComputeSubmergedArea=function(b,c,d,e){
void 0===c&&(c=0);
var g=t.MulTMV(d.R,b),m=c-t.Dot(b,d.position),s=new Vector_a2j_Number,x=0,v=-1;
c=-1;
var z=!1;
for(b=b=0;
b<this.m_vertexCount;
++b){
s[b]=t.Dot(g,this.m_vertices[b])-m;
var A=s[b]<-Number.MIN_VALUE;
0<b&&(A?z||(v=b-1,x++):z&&(c=b-1,x++));

z=A
}switch(x){
case 0:return z?(b=new f,this.ComputeMass(b,1),e.SetV(t.MulX(d,b.center)),b.mass):0;
case 1:-1==v?v=this.m_vertexCount-1:c=this.m_vertexCount-1
}b=parseInt((v+1)%this.m_vertexCount);
g=parseInt((c+1)%this.m_vertexCount);
m=(0-s[v])/(s[b]-s[v]);
s=(0-s[c])/(s[g]-s[c]);
v=new y(this.m_vertices[v].x*(1-m)+this.m_vertices[b].x*m,this.m_vertices[v].y*(1-m)+this.m_vertices[b].y*m);
c=new y(this.m_vertices[c].x*(1-s)+this.m_vertices[g].x*s,this.m_vertices[c].y*(1-s)+this.m_vertices[g].y*s);
s=0;
m=
new y;
for(x=this.m_vertices[b];
b!=g;
)b=(b+1)%this.m_vertexCount,z=b==g?c:this.m_vertices[b],A=0.5*((x.x-v.x)*(z.y-v.y)-(x.y-v.y)*(z.x-v.x)),s+=A,m.x+=A*(v.x+x.x+z.x)/3,m.y+=A*(v.y+x.y+z.y)/3,x=z;
m.Multiply(1/s);
e.SetV(t.MulX(d,m));
return s
};
g.prototype.GetVertexCount=function(){
return this.m_vertexCount
};
g.prototype.GetVertices=function(){
return this.m_vertices
};
g.prototype.GetNormals=function(){
return this.m_normals
};
g.prototype.GetSupport=function(b){
for(var c=0,d=this.m_vertices[0].x*b.x+this.m_vertices[0].y*
b.y,e=1;
e<this.m_vertexCount;
++e){
var f=this.m_vertices[e].x*b.x+this.m_vertices[e].y*b.y;
f>d&&(c=e,d=f)
}return c
};
g.prototype.GetSupportVertex=function(b){
for(var c=0,d=this.m_vertices[0].x*b.x+this.m_vertices[0].y*b.y,e=1;
e<this.m_vertexCount;
++e){
var f=this.m_vertices[e].x*b.x+this.m_vertices[e].y*b.y;
f>d&&(c=e,d=f)
}return this.m_vertices[c]
};
g.prototype.Validate=function(){
return!1
};
g.prototype.b2PolygonShape=function(){
this.__super.b2Shape.call(this);
this.m_type=s.e_polygonShape;
this.m_centroid=
new y;
this.m_vertices=new Vector;
this.m_normals=new Vector
};
g.prototype.Reserve=function(b){
void 0===b&&(b=0);
for(var c=parseInt(this.m_vertices.length);
c<b;
c++)this.m_vertices[c]=new y,this.m_normals[c]=new y
};
g.ComputeCentroid=function(b,c){
void 0===c&&(c=0);
for(var d=new y,e=0,f=1/3,g=0;
g<c;
++g){
var m=b[g],t=g+1<c?b[parseInt(g+1)]:b[0],s=0.5*((m.x-0)*(t.y-0)-(m.y-0)*(t.x-0)),e=e+s;
d.x+=s*f*(0+m.x+t.x);
d.y+=s*f*(0+m.y+t.y)
}d.x*=1/e;
d.y*=1/e;
return d
};
g.ComputeOBB=function(b,c,d){
void 0===d&&(d=
0);
for(var e=0,f=new Vector(d+1),e=0;
e<d;
++e)f[e]=c[e];
f[d]=f[0];
c=Number.MAX_VALUE;
for(e=1;
e<=d;
++e){
for(var g=f[parseInt(e-1)],m=f[e].x-g.x,t=f[e].y-g.y,s=Math.sqrt(m*m+t*t),m=m/s,t=t/s,x=-t,v=m,z=s=Number.MAX_VALUE,p=-Number.MAX_VALUE,u=-Number.MAX_VALUE,D=0;
D<d;
++D){
var B=f[D].x-g.x,F=f[D].y-g.y,I=m*B+t*F,B=x*B+v*F;
I<s&&(s=I);
B<z&&(z=B);
I>p&&(p=I);
B>u&&(u=B)
}D=(p-s)*(u-z);
D<0.95*c&&(c=D,b.R.col1.x=m,b.R.col1.y=t,b.R.col2.x=x,b.R.col2.y=v,m=0.5*(s+p),t=0.5*(z+u),x=b.R,b.center.x=g.x+(x.col1.x*
m+x.col2.x*t),b.center.y=g.y+(x.col1.y*m+x.col2.y*t),b.extents.x=0.5*(p-s),b.extents.y=0.5*(u-z))
}
};
Box2D.postDefs.push(function(){
Box2D.Collision.Shapes.b2PolygonShape.s_mat=new m
});
s.b2Shape=function(){

};
s.prototype.Copy=function(){
return null
};
s.prototype.Set=function(b){
this.m_radius=b.m_radius
};
s.prototype.GetType=function(){
return this.m_type
};
s.prototype.TestPoint=function(){
return!1
};
s.prototype.RayCast=function(){
return!1
};
s.prototype.ComputeAABB=function(){

};
s.prototype.ComputeMass=function(){

};

s.prototype.ComputeSubmergedArea=function(){
return 0
};
s.TestOverlap=function(b,c,d,e){
var f=new z;
f.proxyA=new E;
f.proxyA.Set(b);
f.proxyB=new E;
f.proxyB.Set(d);
f.transformA=c;
f.transformB=e;
f.useRadii=!0;
b=new H;
b.count=0;
c=new A;
v.Distance(c,b,f);
return c.distance<10*Number.MIN_VALUE
};
s.prototype.b2Shape=function(){
this.m_type=s.e_unknownShape;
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
b.prototype.b2Color=function(b,c,g){
void 0===b&&(b=0);
void 0===c&&(c=0);
void 0===g&&(g=0);
this._r=Box2D.parseUInt(255*d.Clamp(b,0,1));
this._g=Box2D.parseUInt(255*d.Clamp(c,0,1));
this._b=Box2D.parseUInt(255*d.Clamp(g,0,1))
};
b.prototype.Set=function(b,c,g){
void 0===b&&(b=0);
void 0===c&&(c=0);
void 0===g&&(g=0);
this._r=Box2D.parseUInt(255*d.Clamp(b,0,1));
this._g=
Box2D.parseUInt(255*d.Clamp(c,0,1));
this._b=Box2D.parseUInt(255*d.Clamp(g,0,1))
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
var b=Box2D.Common.Math.b2Mat22,c=Box2D.Common.Math.b2Mat33,d=Box2D.Common.Math.b2Math,e=Box2D.Common.Math.b2Sweep,f=Box2D.Common.Math.b2Transform,g=Box2D.Common.Math.b2Vec2,s=Box2D.Common.Math.b2Vec3;
b.b2Mat22=function(){
this.col1=new g;
this.col2=new g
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
var c=this.col1.x,d=this.col2.x,e=this.col1.y,f=this.col2.y,g=c*f-d*e;
0!=g&&(g=1/g);
b.col1.x=g*f;
b.col2.x=-g*d;
b.col1.y=-g*e;
b.col2.y=g*c;
return b
};
b.prototype.Solve=function(b,c,d){
void 0===c&&(c=0);
void 0===d&&(d=0);
var e=this.col1.x,f=this.col2.x,g=this.col1.y,s=this.col2.y,E=e*s-f*g;
0!=E&&(E=1/E);

b.x=E*(s*c-f*d);
b.y=E*(e*d-g*c);
return b
};
b.prototype.Abs=function(){
this.col1.Abs();
this.col2.Abs()
};
c.b2Mat33=function(){
this.col1=new s;
this.col2=new s;
this.col3=new s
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
var e=this.col1.x,f=this.col2.x,g=this.col1.y,s=this.col2.y,E=e*s-f*g;
0!=E&&(E=1/E);
b.x=E*(s*c-f*d);
b.y=E*(e*d-g*c);
return b
};
c.prototype.Solve33=function(b,c,d,e){
void 0===c&&(c=0);
void 0===d&&(d=0);
void 0===e&&(e=0);
var f=this.col1.x,
g=this.col1.y,s=this.col1.z,E=this.col2.x,H=this.col2.y,r=this.col2.z,J=this.col3.x,K=this.col3.y,P=this.col3.z,L=f*(H*P-r*K)+g*(r*J-E*P)+s*(E*K-H*J);
0!=L&&(L=1/L);
b.x=L*(c*(H*P-r*K)+d*(r*J-E*P)+e*(E*K-H*J));
b.y=L*(f*(d*P-e*K)+g*(e*J-c*P)+s*(c*K-d*J));
b.z=L*(f*(H*e-r*d)+g*(r*c-E*e)+s*(E*d-H*c));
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
return new g(c*b.y,-c*b.x)
};
d.CrossFV=function(b,c){
void 0===b&&(b=0);
return new g(-b*c.y,b*c.x)
};
d.MulMV=function(b,c){
return new g(b.col1.x*c.x+b.col2.x*c.y,b.col1.y*c.x+b.col2.y*c.y)
};
d.MulTMV=function(b,c){
return new g(d.Dot(c,b.col1),d.Dot(c,b.col2))
};
d.MulX=function(b,c){
var e=d.MulMV(b.R,c);
e.x+=b.position.x;
e.y+=b.position.y;
return e
};
d.MulXT=function(b,c){
var e=d.SubtractVV(c,b.position),f=e.x*b.R.col1.x+e.y*b.R.col1.y;
e.y=e.x*b.R.col2.x+e.y*b.R.col2.y;
e.x=f;
return e
};

d.AddVV=function(b,c){
return new g(b.x+c.x,b.y+c.y)
};
d.SubtractVV=function(b,c){
return new g(b.x-c.x,b.y-c.y)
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
return new g(b*c.x,b*c.y)
};
d.AddMM=function(c,e){
return b.FromVV(d.AddVV(c.col1,e.col1),d.AddVV(c.col2,e.col2))
};
d.MulMM=function(c,e){
return b.FromVV(d.MulMV(c,e.col1),d.MulMV(c,e.col2))
};
d.MulTMM=function(c,
e){
var f=new g(d.Dot(c.col1,e.col1),d.Dot(c.col2,e.col1)),s=new g(d.Dot(c.col1,e.col2),d.Dot(c.col2,e.col2));
return b.FromVV(f,s)
};
d.Abs=function(b){
void 0===b&&(b=0);
return 0<b?b:-b
};
d.AbsV=function(b){
return new g(d.Abs(b.x),d.Abs(b.y))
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
return new g(d.Min(b.x,c.x),d.Min(b.y,c.y))
};
d.Max=function(b,c){
void 0===b&&(b=0);
void 0===c&&(c=0);

return b>c?b:c
};
d.MaxV=function(b,c){
return new g(d.Max(b.x,c.x),d.Max(b.y,c.y))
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
Box2D.Common.Math.b2Math.b2Vec2_zero=new g(0,0);
Box2D.Common.Math.b2Math.b2Mat22_identity=b.FromVV(new g(1,0),new g(0,1));
Box2D.Common.Math.b2Math.b2Transform_identity=new f(d.b2Vec2_zero,d.b2Mat22_identity)
});
e.b2Sweep=function(){
this.localCenter=new g;
this.c0=new g;
this.c=new g
};
e.prototype.Set=function(b){
this.localCenter.SetV(b.localCenter);

this.c0.SetV(b.c0);
this.c.SetV(b.c);
this.a0=b.a0;
this.a=b.a;
this.t0=b.t0
};
e.prototype.Copy=function(){
var b=new e;
b.localCenter.SetV(this.localCenter);
b.c0.SetV(this.c0);
b.c.SetV(this.c);
b.a0=this.a0;
b.a=this.a;
b.t0=this.t0;
return b
};
e.prototype.GetTransform=function(b,c){
void 0===c&&(c=0);
b.position.x=(1-c)*this.c0.x+c*this.c.x;
b.position.y=(1-c)*this.c0.y+c*this.c.y;
b.R.Set((1-c)*this.a0+c*this.a);
var d=b.R;
b.position.x-=d.col1.x*this.localCenter.x+d.col2.x*this.localCenter.y;
b.position.y-=d.col1.y*
this.localCenter.x+d.col2.y*this.localCenter.y
};
e.prototype.Advance=function(b){
void 0===b&&(b=0);
if(this.t0<b&&1-this.t0>Number.MIN_VALUE){
var c=(b-this.t0)/(1-this.t0);
this.c0.x=(1-c)*this.c0.x+c*this.c.x;
this.c0.y=(1-c)*this.c0.y+c*this.c.y;
this.a0=(1-c)*this.a0+c*this.a;
this.t0=b
}
};
f.b2Transform=function(){
this.position=new g;
this.R=new b
};
f.prototype.b2Transform=function(b,c){
void 0===b&&(b=null);
void 0===c&&(c=null);
b&&(this.position.SetV(b),this.R.SetM(c))
};
f.prototype.Initialize=function(b,
c){
this.position.SetV(b);
this.R.SetM(c)
};
f.prototype.SetIdentity=function(){
this.position.SetZero();
this.R.SetIdentity()
};
f.prototype.Set=function(b){
this.position.SetV(b.position);
this.R.SetM(b.R)
};
f.prototype.GetAngle=function(){
return Math.atan2(this.R.col1.y,this.R.col1.x)
};
g.b2Vec2=function(){

};
g.prototype.b2Vec2=function(b,c){
void 0===b&&(b=0);
void 0===c&&(c=0);
this.x=b;
this.y=c
};
g.prototype.SetZero=function(){
this.y=this.x=0
};
g.prototype.Set=function(b,c){
void 0===b&&(b=0);
void 0===c&&(c=0);

this.x=b;
this.y=c
};
g.prototype.SetV=function(b){
this.x=b.x;
this.y=b.y
};
g.prototype.GetNegative=function(){
return new g(-this.x,-this.y)
};
g.prototype.NegativeSelf=function(){
this.x=-this.x;
this.y=-this.y
};
g.Make=function(b,c){
void 0===b&&(b=0);
void 0===c&&(c=0);
return new g(b,c)
};
g.prototype.Copy=function(){
return new g(this.x,this.y)
};
g.prototype.Add=function(b){
this.x+=b.x;
this.y+=b.y
};
g.prototype.Subtract=function(b){
this.x-=b.x;
this.y-=b.y
};
g.prototype.Multiply=function(b){
void 0===b&&(b=0);
this.x*=
b;
this.y*=b
};
g.prototype.MulM=function(b){
var c=this.x;
this.x=b.col1.x*c+b.col2.x*this.y;
this.y=b.col1.y*c+b.col2.y*this.y
};
g.prototype.MulTM=function(b){
var c=d.Dot(this,b.col1);
this.y=d.Dot(this,b.col2);
this.x=c
};
g.prototype.CrossVF=function(b){
void 0===b&&(b=0);
var c=this.x;
this.x=b*this.y;
this.y=-b*c
};
g.prototype.CrossFV=function(b){
void 0===b&&(b=0);
var c=this.x;
this.x=-b*this.y;
this.y=b*c
};
g.prototype.MinV=function(b){
this.x=this.x<b.x?this.x:b.x;
this.y=this.y<b.y?this.y:b.y
};
g.prototype.MaxV=
function(b){
this.x=this.x>b.x?this.x:b.x;
this.y=this.y>b.y?this.y:b.y
};
g.prototype.Abs=function(){
0>this.x&&(this.x=-this.x);
0>this.y&&(this.y=-this.y)
};
g.prototype.Length=function(){
return Math.sqrt(this.x*this.x+this.y*this.y)
};
g.prototype.LengthSquared=function(){
return this.x*this.x+this.y*this.y
};
g.prototype.Normalize=function(){
var b=Math.sqrt(this.x*this.x+this.y*this.y);
if(b<Number.MIN_VALUE)return 0;
var c=1/b;
this.x*=c;
this.y*=c;
return b
};
g.prototype.IsValid=function(){
return d.IsValid(this.x)&&
d.IsValid(this.y)
};
s.b2Vec3=function(){

};
s.prototype.b2Vec3=function(b,c,d){
void 0===b&&(b=0);
void 0===c&&(c=0);
void 0===d&&(d=0);
this.x=b;
this.y=c;
this.z=d
};
s.prototype.SetZero=function(){
this.x=this.y=this.z=0
};
s.prototype.Set=function(b,c,d){
void 0===b&&(b=0);
void 0===c&&(c=0);
void 0===d&&(d=0);
this.x=b;
this.y=c;
this.z=d
};
s.prototype.SetV=function(b){
this.x=b.x;
this.y=b.y;
this.z=b.z
};
s.prototype.GetNegative=function(){
return new s(-this.x,-this.y,-this.z)
};
s.prototype.NegativeSelf=function(){
this.x=
-this.x;
this.y=-this.y;
this.z=-this.z
};
s.prototype.Copy=function(){
return new s(this.x,this.y,this.z)
};
s.prototype.Add=function(b){
this.x+=b.x;
this.y+=b.y;
this.z+=b.z
};
s.prototype.Subtract=function(b){
this.x-=b.x;
this.y-=b.y;
this.z-=b.z
};
s.prototype.Multiply=function(b){
void 0===b&&(b=0);
this.x*=b;
this.y*=b;
this.z*=b
}
})();

(function(){
var b=Box2D.Common.Math.b2Math,c=Box2D.Common.Math.b2Sweep,d=Box2D.Common.Math.b2Transform,e=Box2D.Common.Math.b2Vec2,f=Box2D.Common.b2Color,g=Box2D.Common.b2Settings,s=Box2D.Collision.b2AABB,m=Box2D.Collision.b2ContactPoint,t=Box2D.Collision.b2DynamicTreeBroadPhase,x=Box2D.Collision.b2RayCastInput,y=Box2D.Collision.b2RayCastOutput,v=Box2D.Collision.Shapes.b2CircleShape,z=Box2D.Collision.Shapes.b2EdgeShape,A=Box2D.Collision.Shapes.b2MassData,E=Box2D.Collision.Shapes.b2PolygonShape,H=Box2D.Collision.Shapes.b2Shape,
r=Box2D.Dynamics.b2Body,J=Box2D.Dynamics.b2BodyDef,K=Box2D.Dynamics.b2ContactFilter,P=Box2D.Dynamics.b2ContactImpulse,L=Box2D.Dynamics.b2ContactListener,Q=Box2D.Dynamics.b2ContactManager,G=Box2D.Dynamics.b2DebugDraw,V=Box2D.Dynamics.b2DestructionListener,N=Box2D.Dynamics.b2FilterData,O=Box2D.Dynamics.b2Fixture,W=Box2D.Dynamics.b2FixtureDef,S=Box2D.Dynamics.b2Island,p=Box2D.Dynamics.b2TimeStep,u=Box2D.Dynamics.b2World,D=Box2D.Dynamics.Contacts.b2Contact,B=Box2D.Dynamics.Contacts.b2ContactFactory,F=
Box2D.Dynamics.Contacts.b2ContactSolver,I=Box2D.Dynamics.Joints.b2Joint,T=Box2D.Dynamics.Joints.b2PulleyJoint;
r.b2Body=function(){
this.m_xf=new d;
this.m_sweep=new c;
this.m_linearVelocity=new e;
this.m_force=new e
};
r.prototype.connectEdges=function(c,d,e){
void 0===e&&(e=0);
var f=Math.atan2(d.GetDirectionVector().y,d.GetDirectionVector().x);
e=b.MulFV(Math.tan(0.5*(f-e)),d.GetDirectionVector());
e=b.SubtractVV(e,d.GetNormalVector());
e=b.MulFV(g.b2_toiSlop,e);
e=b.AddVV(e,d.GetVertex1());
var p=b.AddVV(c.GetDirectionVector(),
d.GetDirectionVector());
p.Normalize();
var u=0<b.Dot(c.GetDirectionVector(),d.GetNormalVector());
c.SetNextEdge(d,e,p,u);
d.SetPrevEdge(c,e,p,u);
return f
};
r.prototype.CreateFixture=function(b){
if(!0==this.m_world.IsLocked())return null;
var c=new O;
c.Create(this,this.m_xf,b);
this.m_flags&r.e_activeFlag&&c.CreateProxy(this.m_world.m_contactManager.m_broadPhase,this.m_xf);
c.m_next=this.m_fixtureList;
this.m_fixtureList=c;
++this.m_fixtureCount;
c.m_body=this;
0<c.m_density&&this.ResetMassData();
this.m_world.m_flags|=
u.e_newFixture;
return c
};
r.prototype.CreateFixture2=function(b,c){
void 0===c&&(c=0);
var d=new W;
d.shape=b;
d.density=c;
return this.CreateFixture(d)
};
r.prototype.DestroyFixture=function(b){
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
var d=c.contact,c=c.next,e=d.GetFixtureA(),f=d.GetFixtureB();
(b==e||b==f)&&this.m_world.m_contactManager.Destroy(d)
}this.m_flags&
r.e_activeFlag&&b.DestroyProxy(this.m_world.m_contactManager.m_broadPhase);
b.Destroy();
b.m_body=null;
b.m_next=null;
--this.m_fixtureCount;
this.ResetMassData()
}
};
r.prototype.SetPositionAndAngle=function(b,c){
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
r.prototype.SetTransform=function(b){
this.SetPositionAndAngle(b.position,b.GetAngle())
};
r.prototype.GetTransform=function(){
return this.m_xf
};
r.prototype.GetPosition=function(){
return this.m_xf.position
};
r.prototype.SetPosition=function(b){
this.SetPositionAndAngle(b,
this.GetAngle())
};
r.prototype.GetAngle=function(){
return this.m_sweep.a
};
r.prototype.SetAngle=function(b){
void 0===b&&(b=0);
this.SetPositionAndAngle(this.GetPosition(),b)
};
r.prototype.GetWorldCenter=function(){
return this.m_sweep.c
};
r.prototype.GetLocalCenter=function(){
return this.m_sweep.localCenter
};
r.prototype.SetLinearVelocity=function(b){
this.m_type!=r.b2_staticBody&&this.m_linearVelocity.SetV(b)
};
r.prototype.GetLinearVelocity=function(){
return this.m_linearVelocity
};
r.prototype.SetAngularVelocity=
function(b){
void 0===b&&(b=0);
this.m_type!=r.b2_staticBody&&(this.m_angularVelocity=b)
};
r.prototype.GetAngularVelocity=function(){
return this.m_angularVelocity
};
r.prototype.GetDefinition=function(){
var b=new J;
b.type=this.GetType();
b.allowSleep=(this.m_flags&r.e_allowSleepFlag)==r.e_allowSleepFlag;
b.angle=this.GetAngle();
b.angularDamping=this.m_angularDamping;
b.angularVelocity=this.m_angularVelocity;
b.fixedRotation=(this.m_flags&r.e_fixedRotationFlag)==r.e_fixedRotationFlag;
b.bullet=(this.m_flags&
r.e_bulletFlag)==r.e_bulletFlag;
b.awake=(this.m_flags&r.e_awakeFlag)==r.e_awakeFlag;
b.linearDamping=this.m_linearDamping;
b.linearVelocity.SetV(this.GetLinearVelocity());
b.position=this.GetPosition();
b.userData=this.GetUserData();
return b
};
r.prototype.ApplyForce=function(b,c){
this.m_type==r.b2_dynamicBody&&(!1==this.IsAwake()&&this.SetAwake(!0),this.m_force.x+=b.x,this.m_force.y+=b.y,this.m_torque+=(c.x-this.m_sweep.c.x)*b.y-(c.y-this.m_sweep.c.y)*b.x)
};
r.prototype.ApplyTorque=function(b){
void 0===
b&&(b=0);
this.m_type==r.b2_dynamicBody&&(!1==this.IsAwake()&&this.SetAwake(!0),this.m_torque+=b)
};
r.prototype.ApplyImpulse=function(b,c){
this.m_type==r.b2_dynamicBody&&(!1==this.IsAwake()&&this.SetAwake(!0),this.m_linearVelocity.x+=this.m_invMass*b.x,this.m_linearVelocity.y+=this.m_invMass*b.y,this.m_angularVelocity+=this.m_invI*((c.x-this.m_sweep.c.x)*b.y-(c.y-this.m_sweep.c.y)*b.x))
};
r.prototype.Split=function(c){
for(var d=this.GetLinearVelocity().Copy(),e=this.GetAngularVelocity(),f=this.GetWorldCenter(),
p=this.m_world.CreateBody(this.GetDefinition()),g,u=this.m_fixtureList;
u;
)if(c(u)){
var B=u.m_next;
g?g.m_next=B:this.m_fixtureList=B;
this.m_fixtureCount--;
u.m_next=p.m_fixtureList;
p.m_fixtureList=u;
p.m_fixtureCount++;
u.m_body=p;
u=B
}else g=u,u=u.m_next;
this.ResetMassData();
p.ResetMassData();
g=this.GetWorldCenter();
c=p.GetWorldCenter();
g=b.AddVV(d,b.CrossFV(e,b.SubtractVV(g,f)));
d=b.AddVV(d,b.CrossFV(e,b.SubtractVV(c,f)));
this.SetLinearVelocity(g);
p.SetLinearVelocity(d);
this.SetAngularVelocity(e);
p.SetAngularVelocity(e);

this.SynchronizeFixtures();
p.SynchronizeFixtures();
return p
};
r.prototype.Merge=function(b){
var c;
for(c=b.m_fixtureList;
c;
){
var d=c.m_next;
b.m_fixtureCount--;
c.m_next=this.m_fixtureList;
this.m_fixtureList=c;
this.m_fixtureCount++;
c.m_body=p;
c=d
}e.m_fixtureCount=0;
var e=this,p=b;
e.GetWorldCenter();
p.GetWorldCenter();
e.GetLinearVelocity().Copy();
p.GetLinearVelocity().Copy();
e.GetAngularVelocity();
p.GetAngularVelocity();
e.ResetMassData();
this.SynchronizeFixtures()
};
r.prototype.GetMass=function(){
return this.m_mass
};

r.prototype.GetInertia=function(){
return this.m_I
};
r.prototype.GetMassData=function(b){
b.mass=this.m_mass;
b.I=this.m_I;
b.center.SetV(this.m_sweep.localCenter)
};
r.prototype.SetMassData=function(c){
g.b2Assert(!1==this.m_world.IsLocked());
if(!0!=this.m_world.IsLocked()&&this.m_type==r.b2_dynamicBody){
this.m_invI=this.m_I=this.m_invMass=0;
this.m_mass=c.mass;
0>=this.m_mass&&(this.m_mass=1);
this.m_invMass=1/this.m_mass;
0<c.I&&0==(this.m_flags&r.e_fixedRotationFlag)&&(this.m_I=c.I-this.m_mass*(c.center.x*
c.center.x+c.center.y*c.center.y),this.m_invI=1/this.m_I);
var d=this.m_sweep.c.Copy();
this.m_sweep.localCenter.SetV(c.center);
this.m_sweep.c0.SetV(b.MulX(this.m_xf,this.m_sweep.localCenter));
this.m_sweep.c.SetV(this.m_sweep.c0);
this.m_linearVelocity.x+=this.m_angularVelocity*-(this.m_sweep.c.y-d.y);
this.m_linearVelocity.y+=this.m_angularVelocity*+(this.m_sweep.c.x-d.x)
}
};
r.prototype.ResetMassData=function(){
this.m_invI=this.m_I=this.m_invMass=this.m_mass=0;
this.m_sweep.localCenter.SetZero();
if(!(this.m_type==
r.b2_staticBody||this.m_type==r.b2_kinematicBody)){
for(var c=e.Make(0,0),d=this.m_fixtureList;
d;
d=d.m_next)if(0!=d.m_density){
var p=d.GetMassData();
this.m_mass+=p.mass;
c.x+=p.center.x*p.mass;
c.y+=p.center.y*p.mass;
this.m_I+=p.I
}0<this.m_mass?(this.m_invMass=1/this.m_mass,c.x*=this.m_invMass,c.y*=this.m_invMass):this.m_invMass=this.m_mass=1;
0<this.m_I&&0==(this.m_flags&r.e_fixedRotationFlag)?(this.m_I-=this.m_mass*(c.x*c.x+c.y*c.y),this.m_I*=this.m_inertiaScale,g.b2Assert(0<this.m_I),this.m_invI=1/
this.m_I):this.m_invI=this.m_I=0;
d=this.m_sweep.c.Copy();
this.m_sweep.localCenter.SetV(c);
this.m_sweep.c0.SetV(b.MulX(this.m_xf,this.m_sweep.localCenter));
this.m_sweep.c.SetV(this.m_sweep.c0);
this.m_linearVelocity.x+=this.m_angularVelocity*-(this.m_sweep.c.y-d.y);
this.m_linearVelocity.y+=this.m_angularVelocity*+(this.m_sweep.c.x-d.x)
}
};
r.prototype.GetWorldPoint=function(b){
var c=this.m_xf.R;
b=new e(c.col1.x*b.x+c.col2.x*b.y,c.col1.y*b.x+c.col2.y*b.y);
b.x+=this.m_xf.position.x;
b.y+=this.m_xf.position.y;

return b
};
r.prototype.GetWorldVector=function(c){
return b.MulMV(this.m_xf.R,c)
};
r.prototype.GetLocalPoint=function(c){
return b.MulXT(this.m_xf,c)
};
r.prototype.GetLocalVector=function(c){
return b.MulTMV(this.m_xf.R,c)
};
r.prototype.GetLinearVelocityFromWorldPoint=function(b){
return new e(this.m_linearVelocity.x-this.m_angularVelocity*(b.y-this.m_sweep.c.y),this.m_linearVelocity.y+this.m_angularVelocity*(b.x-this.m_sweep.c.x))
};
r.prototype.GetLinearVelocityFromLocalPoint=function(b){
var c=this.m_xf.R;

b=new e(c.col1.x*b.x+c.col2.x*b.y,c.col1.y*b.x+c.col2.y*b.y);
b.x+=this.m_xf.position.x;
b.y+=this.m_xf.position.y;
return new e(this.m_linearVelocity.x-this.m_angularVelocity*(b.y-this.m_sweep.c.y),this.m_linearVelocity.y+this.m_angularVelocity*(b.x-this.m_sweep.c.x))
};
r.prototype.GetLinearDamping=function(){
return this.m_linearDamping
};
r.prototype.SetLinearDamping=function(b){
void 0===b&&(b=0);
this.m_linearDamping=b
};
r.prototype.GetAngularDamping=function(){
return this.m_angularDamping
};
r.prototype.SetAngularDamping=
function(b){
void 0===b&&(b=0);
this.m_angularDamping=b
};
r.prototype.SetType=function(b){
void 0===b&&(b=0);
if(this.m_type!=b){
this.m_type=b;
this.ResetMassData();
this.m_type==r.b2_staticBody&&(this.m_linearVelocity.SetZero(),this.m_angularVelocity=0);
this.SetAwake(!0);
this.m_force.SetZero();
this.m_torque=0;
for(b=this.m_contactList;
b;
b=b.next)b.contact.FlagForFiltering()
}
};
r.prototype.GetType=function(){
return this.m_type
};
r.prototype.SetBullet=function(b){
this.m_flags=b?this.m_flags|r.e_bulletFlag:this.m_flags&
~r.e_bulletFlag
};
r.prototype.IsBullet=function(){
return(this.m_flags&r.e_bulletFlag)==r.e_bulletFlag
};
r.prototype.SetSleepingAllowed=function(b){
b?this.m_flags|=r.e_allowSleepFlag:(this.m_flags&=~r.e_allowSleepFlag,this.SetAwake(!0))
};
r.prototype.SetAwake=function(b){
b?(this.m_flags|=r.e_awakeFlag,this.m_sleepTime=0):(this.m_flags&=~r.e_awakeFlag,this.m_sleepTime=0,this.m_linearVelocity.SetZero(),this.m_angularVelocity=0,this.m_force.SetZero(),this.m_torque=0)
};
r.prototype.IsAwake=function(){
return(this.m_flags&
r.e_awakeFlag)==r.e_awakeFlag
};
r.prototype.SetFixedRotation=function(b){
this.m_flags=b?this.m_flags|r.e_fixedRotationFlag:this.m_flags&~r.e_fixedRotationFlag;
this.ResetMassData()
};
r.prototype.IsFixedRotation=function(){
return(this.m_flags&r.e_fixedRotationFlag)==r.e_fixedRotationFlag
};
r.prototype.SetActive=function(b){
if(b!=this.IsActive()){
var c;
if(b){
this.m_flags|=r.e_activeFlag;
b=this.m_world.m_contactManager.m_broadPhase;
for(c=this.m_fixtureList;
c;
c=c.m_next)c.CreateProxy(b,this.m_xf)
}else{
this.m_flags&=
~r.e_activeFlag;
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
r.prototype.IsActive=function(){
return(this.m_flags&r.e_activeFlag)==r.e_activeFlag
};
r.prototype.IsSleepingAllowed=function(){
return(this.m_flags&r.e_allowSleepFlag)==r.e_allowSleepFlag
};
r.prototype.GetFixtureList=function(){
return this.m_fixtureList
};
r.prototype.GetJointList=
function(){
return this.m_jointList
};
r.prototype.GetControllerList=function(){
return this.m_controllerList
};
r.prototype.GetContactList=function(){
return this.m_contactList
};
r.prototype.GetNext=function(){
return this.m_next
};
r.prototype.GetUserData=function(){
return this.m_userData
};
r.prototype.SetUserData=function(b){
this.m_userData=b
};
r.prototype.GetWorld=function(){
return this.m_world
};
r.prototype.b2Body=function(b,c){
this.m_flags=0;
b.bullet&&(this.m_flags|=r.e_bulletFlag);
b.fixedRotation&&(this.m_flags|=
r.e_fixedRotationFlag);
b.allowSleep&&(this.m_flags|=r.e_allowSleepFlag);
b.awake&&(this.m_flags|=r.e_awakeFlag);
b.active&&(this.m_flags|=r.e_activeFlag);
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
this.m_invMass=this.m_type==r.b2_dynamicBody?this.m_mass=1:this.m_mass=0;
this.m_invI=this.m_I=
0;
this.m_inertiaScale=b.inertiaScale;
this.m_userData=b.userData;
this.m_fixtureList=null;
this.m_fixtureCount=0
};
r.prototype.SynchronizeFixtures=function(){
var b=r.s_xf1;
b.R.Set(this.m_sweep.a0);
var c=b.R,d=this.m_sweep.localCenter;
b.position.x=this.m_sweep.c0.x-(c.col1.x*d.x+c.col2.x*d.y);
b.position.y=this.m_sweep.c0.y-(c.col1.y*d.x+c.col2.y*d.y);
d=this.m_world.m_contactManager.m_broadPhase;
for(c=this.m_fixtureList;
c;
c=c.m_next)c.Synchronize(d,b,this.m_xf)
};
r.prototype.SynchronizeTransform=function(){
this.m_xf.R.Set(this.m_sweep.a);

var b=this.m_xf.R,c=this.m_sweep.localCenter;
this.m_xf.position.x=this.m_sweep.c.x-(b.col1.x*c.x+b.col2.x*c.y);
this.m_xf.position.y=this.m_sweep.c.y-(b.col1.y*c.x+b.col2.y*c.y)
};
r.prototype.ShouldCollide=function(b){
if(this.m_type!=r.b2_dynamicBody&&b.m_type!=r.b2_dynamicBody)return!1;
for(var c=this.m_jointList;
c;
c=c.next)if(c.other==b&&!1==c.joint.m_collideConnected)return!1;
return!0
};
r.prototype.Advance=function(b){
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
J.b2BodyDef=function(){
this.position=
new e;
this.linearVelocity=new e
};
J.prototype.b2BodyDef=function(){
this.userData=null;
this.position.Set(0,0);
this.angle=0;
this.linearVelocity.Set(0,0);
this.angularDamping=this.linearDamping=this.angularVelocity=0;
this.awake=this.allowSleep=!0;
this.bullet=this.fixedRotation=!1;
this.type=r.b2_staticBody;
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
P.b2ContactImpulse=function(){
this.normalImpulses=new Vector_a2j_Number(g.b2_maxManifoldPoints);
this.tangentImpulses=new Vector_a2j_Number(g.b2_maxManifoldPoints)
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
this.m_contactFactory=new B(this.m_allocator);
this.m_broadPhase=new t
};
Q.prototype.AddPair=function(b,c){
var d=b instanceof O?b:null,
e=c instanceof O?c:null,p=d.GetBody(),f=e.GetBody();
if(p!=f){
for(var g=f.GetContactList();
g;
){
if(g.other==p){
var u=g.contact.GetFixtureA(),B=g.contact.GetFixtureB();
if(u==d&&B==e||u==e&&B==d)return
}g=g.next
}!1!=f.ShouldCollide(p)&&!1!=this.m_contactFilter.ShouldCollide(d,e)&&(g=this.m_contactFactory.Create(d,e),d=g.GetFixtureA(),e=g.GetFixtureB(),p=d.m_body,f=e.m_body,g.m_prev=null,g.m_next=this.m_world.m_contactList,null!=this.m_world.m_contactList&&(this.m_world.m_contactList.m_prev=g),this.m_world.m_contactList=
g,g.m_nodeA.contact=g,g.m_nodeA.other=f,g.m_nodeA.prev=null,g.m_nodeA.next=p.m_contactList,null!=p.m_contactList&&(p.m_contactList.prev=g.m_nodeA),p.m_contactList=g.m_nodeA,g.m_nodeB.contact=g,g.m_nodeB.other=p,g.m_nodeB.prev=null,g.m_nodeB.next=f.m_contactList,null!=f.m_contactList&&(f.m_contactList.prev=g.m_nodeB),f.m_contactList=g.m_nodeB,++this.m_world.m_contactCount)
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
var c=b.GetFixtureA(),d=b.GetFixtureB(),e=c.GetBody(),p=d.GetBody();
if(!1==e.IsAwake()&&!1==p.IsAwake())b=b.GetNext();
else{
if(b.m_flags&D.e_filterFlag){
if(!1==p.ShouldCollide(e)){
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
}b.m_flags&=~D.e_filterFlag
}!1==this.m_broadPhase.TestOverlap(c.m_proxy,d.m_proxy)?(c=b,b=c.GetNext(),this.Destroy(c)):(b.Update(this.m_contactListener),b=b.GetNext())
}
}
};
Box2D.postDefs.push(function(){
Box2D.Dynamics.b2ContactManager.s_evalCP=new m
});
G.b2DebugDraw=function(){

};
G.prototype.b2DebugDraw=function(){

};
G.prototype.SetFlags=function(){

};
G.prototype.GetFlags=function(){

};
G.prototype.AppendFlags=function(){

};
G.prototype.ClearFlags=function(){

};
G.prototype.SetSprite=
function(){

};
G.prototype.GetSprite=function(){

};
G.prototype.SetDrawScale=function(){

};
G.prototype.GetDrawScale=function(){

};
G.prototype.SetLineThickness=function(){

};
G.prototype.GetLineThickness=function(){

};
G.prototype.SetAlpha=function(){

};
G.prototype.GetAlpha=function(){

};
G.prototype.SetFillAlpha=function(){

};
G.prototype.GetFillAlpha=function(){

};
G.prototype.SetXFormScale=function(){

};
G.prototype.GetXFormScale=function(){

};
G.prototype.DrawPolygon=function(){

};
G.prototype.DrawSolidPolygon=function(){

};

G.prototype.DrawCircle=function(){

};
G.prototype.DrawSolidCircle=function(){

};
G.prototype.DrawSegment=function(){

};
G.prototype.DrawTransform=function(){

};
Box2D.postDefs.push(function(){
Box2D.Dynamics.b2DebugDraw.e_shapeBit=1;
Box2D.Dynamics.b2DebugDraw.e_jointBit=2;
Box2D.Dynamics.b2DebugDraw.e_aabbBit=4;
Box2D.Dynamics.b2DebugDraw.e_pairBit=8;
Box2D.Dynamics.b2DebugDraw.e_centerOfMassBit=16;
Box2D.Dynamics.b2DebugDraw.e_controllerBit=32
});
V.b2DestructionListener=function(){

};
V.prototype.SayGoodbyeJoint=
function(){

};
V.prototype.SayGoodbyeFixture=function(){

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
null==b&&(b=new A);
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
this.m_aabb=new s;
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
var p=new s,f=new s;
this.m_shape.ComputeAABB(p,d);
this.m_shape.ComputeAABB(f,e);
this.m_aabb.Combine(p,f);
d=b.SubtractVV(e.position,d.position);
c.MoveProxy(this.m_proxy,this.m_aabb,d)
}
};
W.b2FixtureDef=function(){
this.filter=new N
};
W.prototype.b2FixtureDef=function(){
this.userData=this.shape=
null;
this.friction=0.2;
this.density=this.restitution=0;
this.filter.categoryBits=1;
this.filter.maskBits=65535;
this.filter.groupIndex=0;
this.isSensor=!1
};
S.b2Island=function(){

};
S.prototype.b2Island=function(){
this.m_bodies=new Vector;
this.m_contacts=new Vector;
this.m_joints=new Vector
};
S.prototype.Initialize=function(b,c,d,e,p,f){
void 0===b&&(b=0);
void 0===c&&(c=0);
void 0===d&&(d=0);
var g=0;
this.m_bodyCapacity=b;
this.m_contactCapacity=c;
this.m_jointCapacity=d;
this.m_jointCount=this.m_contactCount=
this.m_bodyCount=0;
this.m_allocator=e;
this.m_listener=p;
this.m_contactSolver=f;
for(g=this.m_bodies.length;
g<b;
g++)this.m_bodies[g]=null;
for(g=this.m_contacts.length;
g<c;
g++)this.m_contacts[g]=null;
for(g=this.m_joints.length;
g<d;
g++)this.m_joints[g]=null
};
S.prototype.Clear=function(){
this.m_jointCount=this.m_contactCount=this.m_bodyCount=0
};
S.prototype.Solve=function(c,d,e){
for(var p=0,f=0,u,p=0;
p<this.m_bodyCount;
++p)f=this.m_bodies[p],f.GetType()==r.b2_dynamicBody&&(f.m_linearVelocity.x+=c.dt*(d.x+
f.m_invMass*f.m_force.x),f.m_linearVelocity.y+=c.dt*(d.y+f.m_invMass*f.m_force.y),f.m_angularVelocity+=c.dt*f.m_invI*f.m_torque,f.m_linearVelocity.Multiply(b.Clamp(1-c.dt*f.m_linearDamping,0,1)),f.m_angularVelocity*=b.Clamp(1-c.dt*f.m_angularDamping,0,1));
this.m_contactSolver.Initialize(c,this.m_contacts,this.m_contactCount,this.m_allocator);
d=this.m_contactSolver;
d.InitVelocityConstraints(c);
for(p=0;
p<this.m_jointCount;
++p)u=this.m_joints[p],u.InitVelocityConstraints(c);
for(p=0;
p<c.velocityIterations;
++p){
for(f=
0;
f<this.m_jointCount;
++f)u=this.m_joints[f],u.SolveVelocityConstraints(c);
d.SolveVelocityConstraints()
}for(p=0;
p<this.m_jointCount;
++p)u=this.m_joints[p],u.FinalizeVelocityConstraints();
d.FinalizeVelocityConstraints();
for(p=0;
p<this.m_bodyCount;
++p)if(f=this.m_bodies[p],f.GetType()!=r.b2_staticBody){
var B=c.dt*f.m_linearVelocity.x,m=c.dt*f.m_linearVelocity.y;
B*B+m*m>g.b2_maxTranslationSquared&&(f.m_linearVelocity.Normalize(),f.m_linearVelocity.x*=g.b2_maxTranslation*c.inv_dt,f.m_linearVelocity.y*=
g.b2_maxTranslation*c.inv_dt);
B=c.dt*f.m_angularVelocity;
B*B>g.b2_maxRotationSquared&&(f.m_angularVelocity=0>f.m_angularVelocity?-g.b2_maxRotation*c.inv_dt:g.b2_maxRotation*c.inv_dt);
f.m_sweep.c0.SetV(f.m_sweep.c);
f.m_sweep.a0=f.m_sweep.a;
f.m_sweep.c.x+=c.dt*f.m_linearVelocity.x;
f.m_sweep.c.y+=c.dt*f.m_linearVelocity.y;
f.m_sweep.a+=c.dt*f.m_angularVelocity;
f.SynchronizeTransform()
}for(p=0;
p<c.positionIterations;
++p){
B=d.SolvePositionConstraints(g.b2_contactBaumgarte);
m=!0;
for(f=0;
f<this.m_jointCount;
++f)u=
this.m_joints[f],u=u.SolvePositionConstraints(g.b2_contactBaumgarte),m=m&&u;
if(B&&m)break
}this.Report(d.m_constraints);
if(e){
e=Number.MAX_VALUE;
d=g.b2_linearSleepTolerance*g.b2_linearSleepTolerance;
B=g.b2_angularSleepTolerance*g.b2_angularSleepTolerance;
for(p=0;
p<this.m_bodyCount;
++p)f=this.m_bodies[p],f.GetType()!=r.b2_staticBody&&(0==(f.m_flags&r.e_allowSleepFlag)&&(e=f.m_sleepTime=0),0==(f.m_flags&r.e_allowSleepFlag)||f.m_angularVelocity*f.m_angularVelocity>B||b.Dot(f.m_linearVelocity,f.m_linearVelocity)>
d?e=f.m_sleepTime=0:(f.m_sleepTime+=c.dt,e=b.Min(e,f.m_sleepTime)));
if(e>=g.b2_timeToSleep)for(p=0;
p<this.m_bodyCount;
++p)f=this.m_bodies[p],f.SetAwake(!1)
}
};
S.prototype.SolveTOI=function(b){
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
++c)if(d=this.m_bodies[c],d.GetType()!=r.b2_staticBody){
var f=b.dt*d.m_linearVelocity.x,p=b.dt*d.m_linearVelocity.y;
f*f+p*p>g.b2_maxTranslationSquared&&(d.m_linearVelocity.Normalize(),d.m_linearVelocity.x*=g.b2_maxTranslation*b.inv_dt,d.m_linearVelocity.y*=g.b2_maxTranslation*b.inv_dt);
f=b.dt*d.m_angularVelocity;
f*f>g.b2_maxRotationSquared&&(d.m_angularVelocity=0>d.m_angularVelocity?-g.b2_maxRotation*b.inv_dt:g.b2_maxRotation*b.inv_dt);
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
f=e.SolvePositionConstraints(0.75);
p=!0;
for(d=0;
d<this.m_jointCount;
++d)var u=this.m_joints[d].SolvePositionConstraints(g.b2_contactBaumgarte),p=p&&u;
if(f&&p)break
}this.Report(e.m_constraints)
};
S.prototype.Report=function(b){
if(null!=this.m_listener)for(var c=0;
c<this.m_contactCount;
++c){
for(var d=this.m_contacts[c],
e=b[c],f=0;
f<e.pointCount;
++f)S.s_impulse.normalImpulses[f]=e.points[f].normalImpulse,S.s_impulse.tangentImpulses[f]=e.points[f].tangentImpulse;
this.m_listener.PostSolve(d,S.s_impulse)
}
};
S.prototype.AddBody=function(b){
b.m_islandIndex=this.m_bodyCount;
this.m_bodies[this.m_bodyCount++]=b
};
S.prototype.AddContact=function(b){
this.m_contacts[this.m_contactCount++]=b
};
S.prototype.AddJoint=function(b){
this.m_joints[this.m_jointCount++]=b
};
Box2D.postDefs.push(function(){
Box2D.Dynamics.b2Island.s_impulse=
new P
});
p.b2TimeStep=function(){

};
p.prototype.Set=function(b){
this.dt=b.dt;
this.inv_dt=b.inv_dt;
this.positionIterations=b.positionIterations;
this.velocityIterations=b.velocityIterations;
this.warmStarting=b.warmStarting
};
u.b2World=function(){
this.s_stack=new Vector;
this.m_contactManager=new Q;
this.m_contactSolver=new F;
this.m_island=new S
};
u.prototype.b2World=function(b,c){
this.m_controllerList=this.m_jointList=this.m_contactList=this.m_bodyList=this.m_debugDraw=this.m_destructionListener=null;
this.m_controllerCount=
this.m_jointCount=this.m_contactCount=this.m_bodyCount=0;
u.m_warmStarting=!0;
u.m_continuousPhysics=!0;
this.m_allowSleep=c;
this.m_gravity=b;
this.m_inv_dt0=0;
this.m_contactManager.m_world=this;
this.m_groundBody=this.CreateBody(new J)
};
u.prototype.SetDestructionListener=function(b){
this.m_destructionListener=b
};
u.prototype.SetContactFilter=function(b){
this.m_contactManager.m_contactFilter=b
};
u.prototype.SetContactListener=function(b){
this.m_contactManager.m_contactListener=b
};
u.prototype.SetDebugDraw=
function(b){
this.m_debugDraw=b
};
u.prototype.SetBroadPhase=function(b){
var c=this.m_contactManager.m_broadPhase;
this.m_contactManager.m_broadPhase=b;
for(var d=this.m_bodyList;
d;
d=d.m_next)for(var e=d.m_fixtureList;
e;
e=e.m_next)e.m_proxy=b.CreateProxy(c.GetFatAABB(e.m_proxy),e)
};
u.prototype.Validate=function(){
this.m_contactManager.m_broadPhase.Validate()
};
u.prototype.GetProxyCount=function(){
return this.m_contactManager.m_broadPhase.GetProxyCount()
};
u.prototype.CreateBody=function(b){
if(!0==this.IsLocked())return null;

b=new r(b,this);
b.m_prev=null;
if(b.m_next=this.m_bodyList)this.m_bodyList.m_prev=b;
this.m_bodyList=b;
++this.m_bodyCount;
return b
};
u.prototype.DestroyBody=function(b){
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
u.prototype.CreateJoint=function(b){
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

u.prototype.DestroyJoint=function(b){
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
u.prototype.AddController=function(b){
b.m_next=this.m_controllerList;
b.m_prev=null;
this.m_controllerList=b;
b.m_world=this;
this.m_controllerCount++;
return b
};
u.prototype.RemoveController=function(b){
b.m_prev&&(b.m_prev.m_next=
b.m_next);
b.m_next&&(b.m_next.m_prev=b.m_prev);
this.m_controllerList==b&&(this.m_controllerList=b.m_next);
this.m_controllerCount--
};
u.prototype.CreateController=function(b){
if(b.m_world!=this)throw Error("Controller can only be a member of one world");
b.m_next=this.m_controllerList;
b.m_prev=null;
this.m_controllerList&&(this.m_controllerList.m_prev=b);
this.m_controllerList=b;
++this.m_controllerCount;
b.m_world=this;
return b
};
u.prototype.DestroyController=function(b){
b.Clear();
b.m_next&&(b.m_next.m_prev=
b.m_prev);
b.m_prev&&(b.m_prev.m_next=b.m_next);
b==this.m_controllerList&&(this.m_controllerList=b.m_next);
--this.m_controllerCount
};
u.prototype.SetWarmStarting=function(b){
u.m_warmStarting=b
};
u.prototype.SetContinuousPhysics=function(b){
u.m_continuousPhysics=b
};
u.prototype.GetBodyCount=function(){
return this.m_bodyCount
};
u.prototype.GetJointCount=function(){
return this.m_jointCount
};
u.prototype.GetContactCount=function(){
return this.m_contactCount
};
u.prototype.SetGravity=function(b){
this.m_gravity=
b
};
u.prototype.GetGravity=function(){
return this.m_gravity
};
u.prototype.GetGroundBody=function(){
return this.m_groundBody
};
u.prototype.Step=function(b,c,d){
void 0===b&&(b=0);
void 0===c&&(c=0);
void 0===d&&(d=0);
this.m_flags&u.e_newFixture&&(this.m_contactManager.FindNewContacts(),this.m_flags&=~u.e_newFixture);
this.m_flags|=u.e_locked;
var e=u.s_timestep2;
e.dt=b;
e.velocityIterations=c;
e.positionIterations=d;
e.inv_dt=0<b?1/b:0;
e.dtRatio=this.m_inv_dt0*b;
e.warmStarting=u.m_warmStarting;
this.m_contactManager.Collide();

0<e.dt&&this.Solve(e);
u.m_continuousPhysics&&0<e.dt&&this.SolveTOI(e);
0<e.dt&&(this.m_inv_dt0=e.inv_dt);
this.m_flags&=~u.e_locked
};
u.prototype.ClearForces=function(){
for(var b=this.m_bodyList;
b;
b=b.m_next)b.m_force.SetZero(),b.m_torque=0
};
u.prototype.DrawDebugData=function(){
if(null!=this.m_debugDraw){
this.m_debugDraw.m_sprite.graphics.clear();
var b=this.m_debugDraw.GetFlags(),c,d,p;
new e;
new e;
new e;
var g;
new s;
new s;
new e;
new e;
new e;
new e;
var B=new f(0,0,0);
if(b&G.e_shapeBit)for(c=this.m_bodyList;
c;
c=
c.m_next){
g=c.m_xf;
for(d=c.GetFixtureList();
d;
d=d.m_next)p=d.GetShape(),!1==c.IsActive()?B.Set(0.5,0.5,0.3):c.GetType()==r.b2_staticBody?B.Set(0.5,0.9,0.5):c.GetType()==r.b2_kinematicBody?B.Set(0.5,0.5,0.9):!1==c.IsAwake()?B.Set(0.6,0.6,0.6):B.Set(0.9,0.7,0.7),this.DrawShape(p,g,B)
}if(b&G.e_jointBit)for(c=this.m_jointList;
c;
c=c.m_next)this.DrawJoint(c);
if(b&G.e_controllerBit)for(c=this.m_controllerList;
c;
c=c.m_next)c.Draw(this.m_debugDraw);
if(b&G.e_pairBit){
B.Set(0.3,0.9,0.9);
for(c=this.m_contactManager.m_contactList;
c;
c=
c.GetNext())p=c.GetFixtureA(),d=c.GetFixtureB(),p=p.GetAABB().GetCenter(),d=d.GetAABB().GetCenter(),this.m_debugDraw.DrawSegment(p,d,B)
}if(b&G.e_aabbBit){
p=this.m_contactManager.m_broadPhase;
g=[new e,new e,new e,new e];
for(c=this.m_bodyList;
c;
c=c.GetNext())if(!1!=c.IsActive())for(d=c.GetFixtureList();
d;
d=d.GetNext()){
var m=p.GetFatAABB(d.m_proxy);
g[0].Set(m.lowerBound.x,m.lowerBound.y);
g[1].Set(m.upperBound.x,m.lowerBound.y);
g[2].Set(m.upperBound.x,m.upperBound.y);
g[3].Set(m.lowerBound.x,m.upperBound.y);

this.m_debugDraw.DrawPolygon(g,4,B)
}
}if(b&G.e_centerOfMassBit)for(c=this.m_bodyList;
c;
c=c.m_next)g=u.s_xf,g.R=c.m_xf.R,g.position=c.GetWorldCenter(),this.m_debugDraw.DrawTransform(g)
}
};
u.prototype.QueryAABB=function(b,c){
var d=this.m_contactManager.m_broadPhase;
d.Query(function(c){
return b(d.GetUserData(c))
},c)
};
u.prototype.QueryShape=function(b,c,e){
void 0===e&&(e=null);
null==e&&(e=new d,e.SetIdentity());
var f=this.m_contactManager.m_broadPhase,p=new s;
c.ComputeAABB(p,e);
f.Query(function(d){
d=f.GetUserData(d)instanceof
O?f.GetUserData(d):null;
return H.TestOverlap(c,e,d.GetShape(),d.GetBody().GetTransform())?b(d):!0
},p)
};
u.prototype.QueryPoint=function(b,c){
var d=this.m_contactManager.m_broadPhase,e=new s;
e.lowerBound.Set(c.x-g.b2_linearSlop,c.y-g.b2_linearSlop);
e.upperBound.Set(c.x+g.b2_linearSlop,c.y+g.b2_linearSlop);
d.Query(function(e){
e=d.GetUserData(e)instanceof O?d.GetUserData(e):null;
return e.TestPoint(c)?b(e):!0
},e)
};
u.prototype.RayCast=function(b,c,d){
var f=this.m_contactManager.m_broadPhase,p=new y,g=new x(c,
d);
f.RayCast(function(g,u){
var B=f.GetUserData(u),B=B instanceof O?B:null;
if(B.RayCast(p,g)){
var l=p.fraction,m=new e((1-l)*c.x+l*d.x,(1-l)*c.y+l*d.y);
return b(B,m,p.normal,l)
}return g.maxFraction
},g)
};
u.prototype.RayCastOne=function(b,c){
var d;
this.RayCast(function(b,c,e,j){
void 0===j&&(j=0);
d=b;
return j
},b,c);
return d
};
u.prototype.RayCastAll=function(b,c){
var d=new Vector;
this.RayCast(function(b){
d[d.length]=b;
return 1
},b,c);
return d
};
u.prototype.GetBodyList=function(){
return this.m_bodyList
};
u.prototype.GetJointList=
function(){
return this.m_jointList
};
u.prototype.GetContactList=function(){
return this.m_contactList
};
u.prototype.IsLocked=function(){
return 0<(this.m_flags&u.e_locked)
};
u.prototype.Solve=function(b){
for(var c,d=this.m_controllerList;
d;
d=d.m_next)d.Step(b);
d=this.m_island;
d.Initialize(this.m_bodyCount,this.m_contactCount,this.m_jointCount,null,this.m_contactManager.m_contactListener,this.m_contactSolver);
for(c=this.m_bodyList;
c;
c=c.m_next)c.m_flags&=~r.e_islandFlag;
for(var e=this.m_contactList;
e;
e=
e.m_next)e.m_flags&=~D.e_islandFlag;
for(e=this.m_jointList;
e;
e=e.m_next)e.m_islandFlag=!1;
parseInt(this.m_bodyCount);
for(var e=this.s_stack,f=this.m_bodyList;
f;
f=f.m_next)if(!(f.m_flags&r.e_islandFlag)&&!(!1==f.IsAwake()||!1==f.IsActive())&&f.GetType()!=r.b2_staticBody){
d.Clear();
var p=0;
e[p++]=f;
for(f.m_flags|=r.e_islandFlag;
0<p;
)if(c=e[--p],d.AddBody(c),!1==c.IsAwake()&&c.SetAwake(!0),c.GetType()!=r.b2_staticBody){
for(var g,u=c.m_contactList;
u;
u=u.next)if(!(u.contact.m_flags&D.e_islandFlag)&&!(!0==
u.contact.IsSensor()||!1==u.contact.IsEnabled()||!1==u.contact.IsTouching()))d.AddContact(u.contact),u.contact.m_flags|=D.e_islandFlag,g=u.other,g.m_flags&r.e_islandFlag||(e[p++]=g,g.m_flags|=r.e_islandFlag);
for(c=c.m_jointList;
c;
c=c.next)!0!=c.joint.m_islandFlag&&(g=c.other,!1!=g.IsActive()&&(d.AddJoint(c.joint),c.joint.m_islandFlag=!0,g.m_flags&r.e_islandFlag||(e[p++]=g,g.m_flags|=r.e_islandFlag)))
}d.Solve(b,this.m_gravity,this.m_allowSleep);
for(p=0;
p<d.m_bodyCount;
++p)c=d.m_bodies[p],c.GetType()==
r.b2_staticBody&&(c.m_flags&=~r.e_islandFlag)
}for(p=0;
p<e.length&&e[p];
++p)e[p]=null;
for(c=this.m_bodyList;
c;
c=c.m_next)!1==c.IsAwake()||!1==c.IsActive()||c.GetType()!=r.b2_staticBody&&c.SynchronizeFixtures();
this.m_contactManager.FindNewContacts()
};
u.prototype.SolveTOI=function(b){
var c,d,e,f=this.m_island;
f.Initialize(this.m_bodyCount,g.b2_maxTOIContactsPerIsland,g.b2_maxTOIJointsPerIsland,null,this.m_contactManager.m_contactListener,this.m_contactSolver);
var p=u.s_queue;
for(c=this.m_bodyList;
c;
c=
c.m_next)c.m_flags&=~r.e_islandFlag,c.m_sweep.t0=0;
for(e=this.m_contactList;
e;
e=e.m_next)e.m_flags&=~(D.e_toiFlag|D.e_islandFlag);
for(e=this.m_jointList;
e;
e=e.m_next)e.m_islandFlag=!1;
for(;
){
var B=null,m=1;
for(e=this.m_contactList;
e;
e=e.m_next)if(!(!0==e.IsSensor()||!1==e.IsEnabled()||!1==e.IsContinuous())){
if(e.m_flags&D.e_toiFlag)c=e.m_toi;
else{
c=e.m_fixtureA;
d=e.m_fixtureB;
c=c.m_body;
d=d.m_body;
if((c.GetType()!=r.b2_dynamicBody||!1==c.IsAwake())&&(d.GetType()!=r.b2_dynamicBody||!1==d.IsAwake()))continue;

var F=c.m_sweep.t0;
c.m_sweep.t0<d.m_sweep.t0?(F=d.m_sweep.t0,c.m_sweep.Advance(F)):d.m_sweep.t0<c.m_sweep.t0&&(F=c.m_sweep.t0,d.m_sweep.Advance(F));
c=e.ComputeTOI(c.m_sweep,d.m_sweep);
g.b2Assert(0<=c&&1>=c);
0<c&&1>c&&(c=(1-c)*F+c,1<c&&(c=1));
e.m_toi=c;
e.m_flags|=D.e_toiFlag
}Number.MIN_VALUE<c&&c<m&&(B=e,m=c)
}if(null==B||1-100*Number.MIN_VALUE<m)break;
c=B.m_fixtureA;
d=B.m_fixtureB;
c=c.m_body;
d=d.m_body;
u.s_backupA.Set(c.m_sweep);
u.s_backupB.Set(d.m_sweep);
c.Advance(m);
d.Advance(m);
B.Update(this.m_contactManager.m_contactListener);

B.m_flags&=~D.e_toiFlag;
if(!0==B.IsSensor()||!1==B.IsEnabled())c.m_sweep.Set(u.s_backupA),d.m_sweep.Set(u.s_backupB),c.SynchronizeTransform(),d.SynchronizeTransform();
else if(!1!=B.IsTouching()){
c.GetType()!=r.b2_dynamicBody&&(c=d);
f.Clear();
B=e=0;
p[e+B++]=c;
for(c.m_flags|=r.e_islandFlag;
0<B;
)if(c=p[e++],--B,f.AddBody(c),!1==c.IsAwake()&&c.SetAwake(!0),c.GetType()==r.b2_dynamicBody){
for(d=c.m_contactList;
d&&f.m_contactCount!=f.m_contactCapacity;
d=d.next)if(!(d.contact.m_flags&D.e_islandFlag)&&!(!0==
d.contact.IsSensor()||!1==d.contact.IsEnabled()||!1==d.contact.IsTouching()))f.AddContact(d.contact),d.contact.m_flags|=D.e_islandFlag,F=d.other,F.m_flags&r.e_islandFlag||(F.GetType()!=r.b2_staticBody&&(F.Advance(m),F.SetAwake(!0)),p[e+B]=F,++B,F.m_flags|=r.e_islandFlag);
for(c=c.m_jointList;
c;
c=c.next)f.m_jointCount!=f.m_jointCapacity&&!0!=c.joint.m_islandFlag&&(F=c.other,!1!=F.IsActive()&&(f.AddJoint(c.joint),c.joint.m_islandFlag=!0,F.m_flags&r.e_islandFlag||(F.GetType()!=r.b2_staticBody&&(F.Advance(m),
F.SetAwake(!0)),p[e+B]=F,++B,F.m_flags|=r.e_islandFlag)))
}e=u.s_timestep;
e.warmStarting=!1;
e.dt=(1-m)*b.dt;
e.inv_dt=1/e.dt;
e.dtRatio=0;
e.velocityIterations=b.velocityIterations;
e.positionIterations=b.positionIterations;
f.SolveTOI(e);
for(m=m=0;
m<f.m_bodyCount;
++m)if(c=f.m_bodies[m],c.m_flags&=~r.e_islandFlag,!1!=c.IsAwake()&&c.GetType()==r.b2_dynamicBody){
c.SynchronizeFixtures();
for(d=c.m_contactList;
d;
d=d.next)d.contact.m_flags&=~D.e_toiFlag
}for(m=0;
m<f.m_contactCount;
++m)e=f.m_contacts[m],e.m_flags&=
~(D.e_toiFlag|D.e_islandFlag);
for(m=0;
m<f.m_jointCount;
++m)e=f.m_joints[m],e.m_islandFlag=!1;
this.m_contactManager.FindNewContacts()
}
}
};
u.prototype.DrawJoint=function(b){
var c=b.GetBodyA(),d=b.GetBodyB(),e=c.m_xf.position,f=d.m_xf.position,p=b.GetAnchorA(),g=b.GetAnchorB(),B=u.s_jointColor;
switch(b.m_type){
case I.e_distanceJoint:this.m_debugDraw.DrawSegment(p,g,B);
break;
case I.e_pulleyJoint:c=b instanceof T?b:null;
b=c.GetGroundAnchorA();
c=c.GetGroundAnchorB();
this.m_debugDraw.DrawSegment(b,p,B);
this.m_debugDraw.DrawSegment(c,
g,B);
this.m_debugDraw.DrawSegment(b,c,B);
break;
case I.e_mouseJoint:this.m_debugDraw.DrawSegment(p,g,B);
break;
default:c!=this.m_groundBody&&this.m_debugDraw.DrawSegment(e,p,B),this.m_debugDraw.DrawSegment(p,g,B),d!=this.m_groundBody&&this.m_debugDraw.DrawSegment(f,g,B)
}
};
u.prototype.DrawShape=function(c,d,e){
switch(c.m_type){
case H.e_circleShape:var f=c instanceof v?c:null;
this.m_debugDraw.DrawSolidCircle(b.MulX(d,f.m_p),f.m_radius,d.R.col1,e);
break;
case H.e_polygonShape:f=c instanceof E?c:null;
c=
parseInt(f.GetVertexCount());
for(var p=f.GetVertices(),g=new Vector(c),f=0;
f<c;
++f)g[f]=b.MulX(d,p[f]);
this.m_debugDraw.DrawSolidPolygon(g,c,e);
break;
case H.e_edgeShape:f=c instanceof z?c:null,this.m_debugDraw.DrawSegment(b.MulX(d,f.GetVertex1()),b.MulX(d,f.GetVertex2()),e)
}
};
Box2D.postDefs.push(function(){
Box2D.Dynamics.b2World.s_timestep2=new p;
Box2D.Dynamics.b2World.s_xf=new d;
Box2D.Dynamics.b2World.s_backupA=new c;
Box2D.Dynamics.b2World.s_backupB=new c;
Box2D.Dynamics.b2World.s_timestep=new p;

Box2D.Dynamics.b2World.s_queue=new Vector;
Box2D.Dynamics.b2World.s_jointColor=new f(0.5,0.8,0.8);
Box2D.Dynamics.b2World.e_newFixture=1;
Box2D.Dynamics.b2World.e_locked=2
})
})();

(function(){
var b=Box2D.Collision.Shapes.b2CircleShape,c=Box2D.Collision.Shapes.b2EdgeShape,d=Box2D.Collision.Shapes.b2PolygonShape,e=Box2D.Collision.Shapes.b2Shape,f=Box2D.Dynamics.Contacts.b2CircleContact,g=Box2D.Dynamics.Contacts.b2Contact,s=Box2D.Dynamics.Contacts.b2ContactConstraint,m=Box2D.Dynamics.Contacts.b2ContactConstraintPoint,t=Box2D.Dynamics.Contacts.b2ContactEdge,x=Box2D.Dynamics.Contacts.b2ContactFactory,y=Box2D.Dynamics.Contacts.b2ContactRegister,v=Box2D.Dynamics.Contacts.b2ContactResult,
z=Box2D.Dynamics.Contacts.b2ContactSolver,A=Box2D.Dynamics.Contacts.b2EdgeAndCircleContact,E=Box2D.Dynamics.Contacts.b2NullContact,H=Box2D.Dynamics.Contacts.b2PolyAndCircleContact,r=Box2D.Dynamics.Contacts.b2PolyAndEdgeContact,J=Box2D.Dynamics.Contacts.b2PolygonContact,K=Box2D.Dynamics.Contacts.b2PositionSolverManifold,P=Box2D.Dynamics.b2Body,L=Box2D.Dynamics.b2TimeStep,Q=Box2D.Common.b2Settings,G=Box2D.Common.Math.b2Mat22,V=Box2D.Common.Math.b2Math,N=Box2D.Common.Math.b2Vec2,O=Box2D.Collision.b2Collision,
W=Box2D.Collision.b2ContactID,S=Box2D.Collision.b2Manifold,p=Box2D.Collision.b2TimeOfImpact,u=Box2D.Collision.b2TOIInput,D=Box2D.Collision.b2WorldManifold;
Box2D.inherit(f,Box2D.Dynamics.Contacts.b2Contact);
f.prototype.__super=Box2D.Dynamics.Contacts.b2Contact.prototype;
f.b2CircleContact=function(){
Box2D.Dynamics.Contacts.b2Contact.b2Contact.apply(this,arguments)
};
f.Create=function(){
return new f
};
f.Destroy=function(){

};
f.prototype.Reset=function(b,c){
this.__super.Reset.call(this,b,c)
};
f.prototype.Evaluate=
function(){
var c=this.m_fixtureA.GetBody(),d=this.m_fixtureB.GetBody();
O.CollideCircles(this.m_manifold,this.m_fixtureA.GetShape()instanceof b?this.m_fixtureA.GetShape():null,c.m_xf,this.m_fixtureB.GetShape()instanceof b?this.m_fixtureB.GetShape():null,d.m_xf)
};
g.b2Contact=function(){
this.m_nodeA=new t;
this.m_nodeB=new t;
this.m_manifold=new S;
this.m_oldManifold=new S
};
g.prototype.GetManifold=function(){
return this.m_manifold
};
g.prototype.GetWorldManifold=function(b){
var c=this.m_fixtureA.GetBody(),
d=this.m_fixtureB.GetBody(),e=this.m_fixtureA.GetShape(),f=this.m_fixtureB.GetShape();
b.Initialize(this.m_manifold,c.GetTransform(),e.m_radius,d.GetTransform(),f.m_radius)
};
g.prototype.IsTouching=function(){
return(this.m_flags&g.e_touchingFlag)==g.e_touchingFlag
};
g.prototype.IsContinuous=function(){
return(this.m_flags&g.e_continuousFlag)==g.e_continuousFlag
};
g.prototype.SetSensor=function(b){
this.m_flags=b?this.m_flags|g.e_sensorFlag:this.m_flags&~g.e_sensorFlag
};
g.prototype.IsSensor=function(){
return(this.m_flags&
g.e_sensorFlag)==g.e_sensorFlag
};
g.prototype.SetEnabled=function(b){
this.m_flags=b?this.m_flags|g.e_enabledFlag:this.m_flags&~g.e_enabledFlag
};
g.prototype.IsEnabled=function(){
return(this.m_flags&g.e_enabledFlag)==g.e_enabledFlag
};
g.prototype.GetNext=function(){
return this.m_next
};
g.prototype.GetFixtureA=function(){
return this.m_fixtureA
};
g.prototype.GetFixtureB=function(){
return this.m_fixtureB
};
g.prototype.FlagForFiltering=function(){
this.m_flags|=g.e_filterFlag
};
g.prototype.b2Contact=function(){

};

g.prototype.Reset=function(b,c){
void 0===b&&(b=null);
void 0===c&&(c=null);
this.m_flags=g.e_enabledFlag;
if(!b||!c)this.m_fixtureB=this.m_fixtureA=null;
else{
if(b.IsSensor()||c.IsSensor())this.m_flags|=g.e_sensorFlag;
var d=b.GetBody(),e=c.GetBody();
if(d.GetType()!=P.b2_dynamicBody||d.IsBullet()||e.GetType()!=P.b2_dynamicBody||e.IsBullet())this.m_flags|=g.e_continuousFlag;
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
g.prototype.Update=function(b){
var c=this.m_oldManifold;
this.m_oldManifold=this.m_manifold;
this.m_manifold=c;
this.m_flags|=g.e_enabledFlag;
var d=!1,c=(this.m_flags&g.e_touchingFlag)==g.e_touchingFlag,f=this.m_fixtureA.m_body,p=this.m_fixtureB.m_body,n=this.m_fixtureA.m_aabb.TestOverlap(this.m_fixtureB.m_aabb);
if(this.m_flags&g.e_sensorFlag)n&&(d=this.m_fixtureA.GetShape(),
n=this.m_fixtureB.GetShape(),f=f.GetTransform(),p=p.GetTransform(),d=e.TestOverlap(d,f,n,p)),this.m_manifold.m_pointCount=0;
else{
this.m_flags=f.GetType()!=P.b2_dynamicBody||f.IsBullet()||p.GetType()!=P.b2_dynamicBody||p.IsBullet()?this.m_flags|g.e_continuousFlag:this.m_flags&~g.e_continuousFlag;
if(n){
this.Evaluate();
d=0<this.m_manifold.m_pointCount;
for(n=0;
n<this.m_manifold.m_pointCount;
++n){
var u=this.m_manifold.m_points[n];
u.m_normalImpulse=0;
u.m_tangentImpulse=0;
for(var q=u.m_id,m=0;
m<this.m_oldManifold.m_pointCount;
++m){
var D=
this.m_oldManifold.m_points[m];
if(D.m_id.key==q.key){
u.m_normalImpulse=D.m_normalImpulse;
u.m_tangentImpulse=D.m_tangentImpulse;
break
}
}
}
}else this.m_manifold.m_pointCount=0;
d!=c&&(f.SetAwake(!0),p.SetAwake(!0))
}this.m_flags=d?this.m_flags|g.e_touchingFlag:this.m_flags&~g.e_touchingFlag;
!1==c&&!0==d&&b.BeginContact(this);
!0==c&&!1==d&&b.EndContact(this);
0==(this.m_flags&g.e_sensorFlag)&&b.PreSolve(this,this.m_oldManifold)
};
g.prototype.Evaluate=function(){

};
g.prototype.ComputeTOI=function(b,c){
g.s_input.proxyA.Set(this.m_fixtureA.GetShape());

g.s_input.proxyB.Set(this.m_fixtureB.GetShape());
g.s_input.sweepA=b;
g.s_input.sweepB=c;
g.s_input.tolerance=Q.b2_linearSlop;
return p.TimeOfImpact(g.s_input)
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
Box2D.Dynamics.Contacts.b2Contact.s_input=new u
});
s.b2ContactConstraint=function(){
this.localPlaneNormal=new N;
this.localPoint=new N;
this.normal=new N;
this.normalMass=new G;
this.K=new G
};
s.prototype.b2ContactConstraint=function(){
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
t.b2ContactEdge=function(){

};
x.b2ContactFactory=function(){

};
x.prototype.b2ContactFactory=
function(b){
this.m_allocator=b;
this.InitializeRegisters()
};
x.prototype.AddType=function(b,c,d,e){
void 0===d&&(d=0);
void 0===e&&(e=0);
this.m_registers[d][e].createFcn=b;
this.m_registers[d][e].destroyFcn=c;
this.m_registers[d][e].primary=!0;
d!=e&&(this.m_registers[e][d].createFcn=b,this.m_registers[e][d].destroyFcn=c,this.m_registers[e][d].primary=!1)
};
x.prototype.InitializeRegisters=function(){
this.m_registers=new Vector(e.e_shapeTypeCount);
for(var b=0;
b<e.e_shapeTypeCount;
b++){
this.m_registers[b]=
new Vector(e.e_shapeTypeCount);
for(var c=0;
c<e.e_shapeTypeCount;
c++)this.m_registers[b][c]=new y
}this.AddType(f.Create,f.Destroy,e.e_circleShape,e.e_circleShape);
this.AddType(H.Create,H.Destroy,e.e_polygonShape,e.e_circleShape);
this.AddType(J.Create,J.Destroy,e.e_polygonShape,e.e_polygonShape);
this.AddType(A.Create,A.Destroy,e.e_edgeShape,e.e_circleShape);
this.AddType(r.Create,r.Destroy,e.e_polygonShape,e.e_edgeShape)
};
x.prototype.Create=function(b,c){
var d=parseInt(b.GetType()),e=parseInt(c.GetType()),
d=this.m_registers[d][e];
if(d.pool)return e=d.pool,d.pool=e.m_next,d.poolCount--,e.Reset(b,c),e;
e=d.createFcn;
return null!=e?(d.primary?(e=e(this.m_allocator),e.Reset(b,c)):(e=e(this.m_allocator),e.Reset(c,b)),e):null
};
x.prototype.Destroy=function(b){
0<b.m_manifold.m_pointCount&&(b.m_fixtureA.m_body.SetAwake(!0),b.m_fixtureB.m_body.SetAwake(!0));
var c=parseInt(b.m_fixtureA.GetType()),d=parseInt(b.m_fixtureB.GetType()),c=this.m_registers[c][d];
c.poolCount++;
b.m_next=c.pool;
c.pool=b;
c=c.destroyFcn;

c(b,this.m_allocator)
};
y.b2ContactRegister=function(){

};
v.b2ContactResult=function(){
this.position=new N;
this.normal=new N;
this.id=new W
};
z.b2ContactSolver=function(){
this.m_step=new L;
this.m_constraints=new Vector
};
z.prototype.b2ContactSolver=function(){

};
z.prototype.Initialize=function(b,c,d,e){
void 0===d&&(d=0);
var f;
this.m_step.Set(b);
this.m_allocator=e;
for(this.m_constraintCount=d;
this.m_constraints.length<this.m_constraintCount;
)this.m_constraints[this.m_constraints.length]=new s;
for(b=0;
b<
d;
++b){
f=c[b];
e=f.m_fixtureA;
var p=f.m_fixtureB,g=e.m_shape.m_radius,u=p.m_shape.m_radius,m=e.m_body,D=p.m_body,r=f.GetManifold(),t=Q.b2MixFriction(e.GetFriction(),p.GetFriction()),v=Q.b2MixRestitution(e.GetRestitution(),p.GetRestitution()),l=m.m_linearVelocity.x,A=m.m_linearVelocity.y,x=D.m_linearVelocity.x,y=D.m_linearVelocity.y,E=m.m_angularVelocity,K=D.m_angularVelocity;
Q.b2Assert(0<r.m_pointCount);
z.s_worldManifold.Initialize(r,m.m_xf,g,D.m_xf,u);
p=z.s_worldManifold.m_normal.x;
f=z.s_worldManifold.m_normal.y;

e=this.m_constraints[b];
e.bodyA=m;
e.bodyB=D;
e.manifold=r;
e.normal.x=p;
e.normal.y=f;
e.pointCount=r.m_pointCount;
e.friction=t;
e.restitution=v;
e.localPlaneNormal.x=r.m_localPlaneNormal.x;
e.localPlaneNormal.y=r.m_localPlaneNormal.y;
e.localPoint.x=r.m_localPoint.x;
e.localPoint.y=r.m_localPoint.y;
e.radius=g+u;
e.type=r.m_type;
for(g=0;
g<e.pointCount;
++g){
t=r.m_points[g];
u=e.points[g];
u.normalImpulse=t.m_normalImpulse;
u.tangentImpulse=t.m_tangentImpulse;
u.localPoint.SetV(t.m_localPoint);
var t=u.rA.x=z.s_worldManifold.m_points[g].x-
m.m_sweep.c.x,v=u.rA.y=z.s_worldManifold.m_points[g].y-m.m_sweep.c.y,H=u.rB.x=z.s_worldManifold.m_points[g].x-D.m_sweep.c.x,G=u.rB.y=z.s_worldManifold.m_points[g].y-D.m_sweep.c.y,J=t*f-v*p,L=H*f-G*p,J=J*J,L=L*L;
u.normalMass=1/(m.m_invMass+D.m_invMass+m.m_invI*J+D.m_invI*L);
var P=m.m_mass*m.m_invMass+D.m_mass*D.m_invMass,P=P+(m.m_mass*m.m_invI*J+D.m_mass*D.m_invI*L);
u.equalizedMass=1/P;
L=f;
P=-p;
J=t*P-v*L;
L=H*P-G*L;
J*=J;
L*=L;
u.tangentMass=1/(m.m_invMass+D.m_invMass+m.m_invI*J+D.m_invI*L);
u.velocityBias=
0;
t=e.normal.x*(x+-K*G-l- -E*v)+e.normal.y*(y+K*H-A-E*t);
t<-Q.b2_velocityThreshold&&(u.velocityBias+=-e.restitution*t)
}2==e.pointCount&&(y=e.points[0],x=e.points[1],r=m.m_invMass,m=m.m_invI,l=D.m_invMass,D=D.m_invI,A=y.rA.x*f-y.rA.y*p,y=y.rB.x*f-y.rB.y*p,E=x.rA.x*f-x.rA.y*p,x=x.rB.x*f-x.rB.y*p,p=r+l+m*A*A+D*y*y,f=r+l+m*E*E+D*x*x,D=r+l+m*A*E+D*y*x,p*p<100*(p*f-D*D)?(e.K.col1.Set(p,D),e.K.col2.Set(D,f),e.K.GetInverse(e.normalMass)):e.pointCount=1)
}
};
z.prototype.InitVelocityConstraints=function(b){
for(var c=
0;
c<this.m_constraintCount;
++c){
var d=this.m_constraints[c],e=d.bodyA,f=d.bodyB,p=e.m_invMass,g=e.m_invI,u=f.m_invMass,m=f.m_invI,D=d.normal.x,r=d.normal.y,s=r,t=-D,l=0,v=0;
if(b.warmStarting){
v=d.pointCount;
for(l=0;
l<v;
++l){
var z=d.points[l];
z.normalImpulse*=b.dtRatio;
z.tangentImpulse*=b.dtRatio;
var A=z.normalImpulse*D+z.tangentImpulse*s,x=z.normalImpulse*r+z.tangentImpulse*t;
e.m_angularVelocity-=g*(z.rA.x*x-z.rA.y*A);
e.m_linearVelocity.x-=p*A;
e.m_linearVelocity.y-=p*x;
f.m_angularVelocity+=m*(z.rB.x*
x-z.rB.y*A);
f.m_linearVelocity.x+=u*A;
f.m_linearVelocity.y+=u*x
}
}else{
v=d.pointCount;
for(l=0;
l<v;
++l)e=d.points[l],e.normalImpulse=0,e.tangentImpulse=0
}
}
};
z.prototype.SolveVelocityConstraints=function(){
for(var b=0,c,d=0,e=0,f=0,p=0,g=0,u=0,m=0,D,r=0;
r<this.m_constraintCount;
++r){
var f=this.m_constraints[r],s=f.bodyA,t=f.bodyB,l=s.m_angularVelocity,v=t.m_angularVelocity,z=s.m_linearVelocity,A=t.m_linearVelocity,x=s.m_invMass,y=s.m_invI,E=t.m_invMass,K=t.m_invI,u=f.normal.x,H=m=f.normal.y;
D=-u;
g=f.friction;

for(b=0;
b<f.pointCount;
b++)c=f.points[b],d=A.x-v*c.rB.y-z.x+l*c.rA.y,e=A.y+v*c.rB.x-z.y-l*c.rA.x,d=d*H+e*D,d=c.tangentMass*-d,e=g*c.normalImpulse,e=V.Clamp(c.tangentImpulse+d,-e,e),d=e-c.tangentImpulse,p=d*H,d*=D,z.x-=x*p,z.y-=x*d,l-=y*(c.rA.x*d-c.rA.y*p),A.x+=E*p,A.y+=E*d,v+=K*(c.rB.x*d-c.rB.y*p),c.tangentImpulse=e;
parseInt(f.pointCount);
if(1==f.pointCount)c=f.points[0],d=A.x+-v*c.rB.y-z.x- -l*c.rA.y,e=A.y+v*c.rB.x-z.y-l*c.rA.x,f=d*u+e*m,d=-c.normalMass*(f-c.velocityBias),e=c.normalImpulse+d,e=0<
e?e:0,d=e-c.normalImpulse,p=d*u,d*=m,z.x-=x*p,z.y-=x*d,l-=y*(c.rA.x*d-c.rA.y*p),A.x+=E*p,A.y+=E*d,v+=K*(c.rB.x*d-c.rB.y*p),c.normalImpulse=e;
else{
c=f.points[0];
var b=f.points[1],d=c.normalImpulse,g=b.normalImpulse,J=(A.x-v*c.rB.y-z.x+l*c.rA.y)*u+(A.y+v*c.rB.x-z.y-l*c.rA.x)*m,G=(A.x-v*b.rB.y-z.x+l*b.rA.y)*u+(A.y+v*b.rB.x-z.y-l*b.rA.x)*m,e=J-c.velocityBias,p=G-b.velocityBias;
D=f.K;
e-=D.col1.x*d+D.col2.x*g;
for(p-=D.col1.y*d+D.col2.y*g;
){
D=f.normalMass;
H=-(D.col1.x*e+D.col2.x*p);
D=-(D.col1.y*e+D.col2.y*
p);
if(0<=H&&0<=D){
d=H-d;
g=D-g;
f=d*u;
d*=m;
u*=g;
m*=g;
z.x-=x*(f+u);
z.y-=x*(d+m);
l-=y*(c.rA.x*d-c.rA.y*f+b.rA.x*m-b.rA.y*u);
A.x+=E*(f+u);
A.y+=E*(d+m);
v+=K*(c.rB.x*d-c.rB.y*f+b.rB.x*m-b.rB.y*u);
c.normalImpulse=H;
b.normalImpulse=D;
break
}H=-c.normalMass*e;
D=0;
G=f.K.col1.y*H+p;
if(0<=H&&0<=G){
d=H-d;
g=D-g;
f=d*u;
d*=m;
u*=g;
m*=g;
z.x-=x*(f+u);
z.y-=x*(d+m);
l-=y*(c.rA.x*d-c.rA.y*f+b.rA.x*m-b.rA.y*u);
A.x+=E*(f+u);
A.y+=E*(d+m);
v+=K*(c.rB.x*d-c.rB.y*f+b.rB.x*m-b.rB.y*u);
c.normalImpulse=H;
b.normalImpulse=D;
break
}H=0;

D=-b.normalMass*p;
J=f.K.col2.x*D+e;
if(0<=D&&0<=J){
d=H-d;
g=D-g;
f=d*u;
d*=m;
u*=g;
m*=g;
z.x-=x*(f+u);
z.y-=x*(d+m);
l-=y*(c.rA.x*d-c.rA.y*f+b.rA.x*m-b.rA.y*u);
A.x+=E*(f+u);
A.y+=E*(d+m);
v+=K*(c.rB.x*d-c.rB.y*f+b.rB.x*m-b.rB.y*u);
c.normalImpulse=H;
b.normalImpulse=D;
break
}D=H=0;
J=e;
G=p;
if(0<=J&&0<=G){
d=H-d;
g=D-g;
f=d*u;
d*=m;
u*=g;
m*=g;
z.x-=x*(f+u);
z.y-=x*(d+m);
l-=y*(c.rA.x*d-c.rA.y*f+b.rA.x*m-b.rA.y*u);
A.x+=E*(f+u);
A.y+=E*(d+m);
v+=K*(c.rB.x*d-c.rB.y*f+b.rB.x*m-b.rB.y*u);
c.normalImpulse=H;
b.normalImpulse=D;
break
}break
}
}s.m_angularVelocity=
l;
t.m_angularVelocity=v
}
};
z.prototype.FinalizeVelocityConstraints=function(){
for(var b=0;
b<this.m_constraintCount;
++b)for(var c=this.m_constraints[b],d=c.manifold,e=0;
e<c.pointCount;
++e){
var f=d.m_points[e],p=c.points[e];
f.m_normalImpulse=p.normalImpulse;
f.m_tangentImpulse=p.tangentImpulse
}
};
z.prototype.SolvePositionConstraints=function(b){
void 0===b&&(b=0);
for(var c=0,d=0;
d<this.m_constraintCount;
d++){
var e=this.m_constraints[d],f=e.bodyA,p=e.bodyB,g=f.m_mass*f.m_invMass,u=f.m_mass*f.m_invI,m=p.m_mass*
p.m_invMass,D=p.m_mass*p.m_invI;
z.s_psm.Initialize(e);
for(var r=z.s_psm.m_normal,s=0;
s<e.pointCount;
s++){
var t=e.points[s],l=z.s_psm.m_points[s],v=z.s_psm.m_separations[s],A=l.x-f.m_sweep.c.x,x=l.y-f.m_sweep.c.y,y=l.x-p.m_sweep.c.x,l=l.y-p.m_sweep.c.y,c=c<v?c:v,v=V.Clamp(b*(v+Q.b2_linearSlop),-Q.b2_maxLinearCorrection,0),v=-t.equalizedMass*v,t=v*r.x,v=v*r.y;
f.m_sweep.c.x-=g*t;
f.m_sweep.c.y-=g*v;
f.m_sweep.a-=u*(A*v-x*t);
f.SynchronizeTransform();
p.m_sweep.c.x+=m*t;
p.m_sweep.c.y+=m*v;
p.m_sweep.a+=D*
(y*v-l*t);
p.SynchronizeTransform()
}
}return c>-1.5*Q.b2_linearSlop
};
Box2D.postDefs.push(function(){
Box2D.Dynamics.Contacts.b2ContactSolver.s_worldManifold=new D;
Box2D.Dynamics.Contacts.b2ContactSolver.s_psm=new K
});
Box2D.inherit(A,Box2D.Dynamics.Contacts.b2Contact);
A.prototype.__super=Box2D.Dynamics.Contacts.b2Contact.prototype;
A.b2EdgeAndCircleContact=function(){
Box2D.Dynamics.Contacts.b2Contact.b2Contact.apply(this,arguments)
};
A.Create=function(){
return new A
};
A.Destroy=function(){

};
A.prototype.Reset=
function(b,c){
this.__super.Reset.call(this,b,c)
};
A.prototype.Evaluate=function(){
var d=this.m_fixtureA.GetBody(),e=this.m_fixtureB.GetBody();
this.b2CollideEdgeAndCircle(this.m_manifold,this.m_fixtureA.GetShape()instanceof c?this.m_fixtureA.GetShape():null,d.m_xf,this.m_fixtureB.GetShape()instanceof b?this.m_fixtureB.GetShape():null,e.m_xf)
};
A.prototype.b2CollideEdgeAndCircle=function(){

};
Box2D.inherit(E,Box2D.Dynamics.Contacts.b2Contact);
E.prototype.__super=Box2D.Dynamics.Contacts.b2Contact.prototype;

E.b2NullContact=function(){
Box2D.Dynamics.Contacts.b2Contact.b2Contact.apply(this,arguments)
};
E.prototype.b2NullContact=function(){
this.__super.b2Contact.call(this)
};
E.prototype.Evaluate=function(){

};
Box2D.inherit(H,Box2D.Dynamics.Contacts.b2Contact);
H.prototype.__super=Box2D.Dynamics.Contacts.b2Contact.prototype;
H.b2PolyAndCircleContact=function(){
Box2D.Dynamics.Contacts.b2Contact.b2Contact.apply(this,arguments)
};
H.Create=function(){
return new H
};
H.Destroy=function(){

};
H.prototype.Reset=function(b,
c){
this.__super.Reset.call(this,b,c);
Q.b2Assert(b.GetType()==e.e_polygonShape);
Q.b2Assert(c.GetType()==e.e_circleShape)
};
H.prototype.Evaluate=function(){
var c=this.m_fixtureA.m_body,e=this.m_fixtureB.m_body;
O.CollidePolygonAndCircle(this.m_manifold,this.m_fixtureA.GetShape()instanceof d?this.m_fixtureA.GetShape():null,c.m_xf,this.m_fixtureB.GetShape()instanceof b?this.m_fixtureB.GetShape():null,e.m_xf)
};
Box2D.inherit(r,Box2D.Dynamics.Contacts.b2Contact);
r.prototype.__super=Box2D.Dynamics.Contacts.b2Contact.prototype;

r.b2PolyAndEdgeContact=function(){
Box2D.Dynamics.Contacts.b2Contact.b2Contact.apply(this,arguments)
};
r.Create=function(){
return new r
};
r.Destroy=function(){

};
r.prototype.Reset=function(b,c){
this.__super.Reset.call(this,b,c);
Q.b2Assert(b.GetType()==e.e_polygonShape);
Q.b2Assert(c.GetType()==e.e_edgeShape)
};
r.prototype.Evaluate=function(){
var b=this.m_fixtureA.GetBody(),e=this.m_fixtureB.GetBody();
this.b2CollidePolyAndEdge(this.m_manifold,this.m_fixtureA.GetShape()instanceof d?this.m_fixtureA.GetShape():
null,b.m_xf,this.m_fixtureB.GetShape()instanceof c?this.m_fixtureB.GetShape():null,e.m_xf)
};
r.prototype.b2CollidePolyAndEdge=function(){

};
Box2D.inherit(J,Box2D.Dynamics.Contacts.b2Contact);
J.prototype.__super=Box2D.Dynamics.Contacts.b2Contact.prototype;
J.b2PolygonContact=function(){
Box2D.Dynamics.Contacts.b2Contact.b2Contact.apply(this,arguments)
};
J.Create=function(){
return new J
};
J.Destroy=function(){

};
J.prototype.Reset=function(b,c){
this.__super.Reset.call(this,b,c)
};
J.prototype.Evaluate=function(){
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
var c=0,d=0,e=0,f,p=0,g=0;
switch(b.type){
case S.e_circles:f=b.bodyA.m_xf.R;
e=b.localPoint;
c=b.bodyA.m_xf.position.x+(f.col1.x*e.x+f.col2.x*e.y);
d=b.bodyA.m_xf.position.y+(f.col1.y*e.x+f.col2.y*e.y);
f=b.bodyB.m_xf.R;
e=b.points[0].localPoint;
p=b.bodyB.m_xf.position.x+(f.col1.x*e.x+f.col2.x*e.y);
f=b.bodyB.m_xf.position.y+(f.col1.y*e.x+f.col2.y*e.y);
var e=p-c,g=f-d,u=e*e+g*g;
u>Number.MIN_VALUE*Number.MIN_VALUE?(u=Math.sqrt(u),this.m_normal.x=
e/u,this.m_normal.y=g/u):(this.m_normal.x=1,this.m_normal.y=0);
this.m_points[0].x=0.5*(c+p);
this.m_points[0].y=0.5*(d+f);
this.m_separations[0]=e*this.m_normal.x+g*this.m_normal.y-b.radius;
break;
case S.e_faceA:f=b.bodyA.m_xf.R;
e=b.localPlaneNormal;
this.m_normal.x=f.col1.x*e.x+f.col2.x*e.y;
this.m_normal.y=f.col1.y*e.x+f.col2.y*e.y;
f=b.bodyA.m_xf.R;
e=b.localPoint;
p=b.bodyA.m_xf.position.x+(f.col1.x*e.x+f.col2.x*e.y);
g=b.bodyA.m_xf.position.y+(f.col1.y*e.x+f.col2.y*e.y);
f=b.bodyB.m_xf.R;
for(c=0;
c<b.pointCount;
++c)e=
b.points[c].localPoint,d=b.bodyB.m_xf.position.x+(f.col1.x*e.x+f.col2.x*e.y),e=b.bodyB.m_xf.position.y+(f.col1.y*e.x+f.col2.y*e.y),this.m_separations[c]=(d-p)*this.m_normal.x+(e-g)*this.m_normal.y-b.radius,this.m_points[c].x=d,this.m_points[c].y=e;
break;
case S.e_faceB:f=b.bodyB.m_xf.R;
e=b.localPlaneNormal;
this.m_normal.x=f.col1.x*e.x+f.col2.x*e.y;
this.m_normal.y=f.col1.y*e.x+f.col2.y*e.y;
f=b.bodyB.m_xf.R;
e=b.localPoint;
p=b.bodyB.m_xf.position.x+(f.col1.x*e.x+f.col2.x*e.y);
g=b.bodyB.m_xf.position.y+
(f.col1.y*e.x+f.col2.y*e.y);
f=b.bodyA.m_xf.R;
for(c=0;
c<b.pointCount;
++c)e=b.points[c].localPoint,d=b.bodyA.m_xf.position.x+(f.col1.x*e.x+f.col2.x*e.y),e=b.bodyA.m_xf.position.y+(f.col1.y*e.x+f.col2.y*e.y),this.m_separations[c]=(d-p)*this.m_normal.x+(e-g)*this.m_normal.y-b.radius,this.m_points[c].Set(d,e);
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
var b=Box2D.Common.Math.b2Mat22,c=Box2D.Common.Math.b2Math,d=Box2D.Common.Math.b2Vec2,e=Box2D.Common.b2Color,f=Box2D.Dynamics.Controllers.b2BuoyancyController,g=Box2D.Dynamics.Controllers.b2ConstantAccelController,s=Box2D.Dynamics.Controllers.b2ConstantForceController,m=Box2D.Dynamics.Controllers.b2Controller,t=Box2D.Dynamics.Controllers.b2ControllerEdge,x=Box2D.Dynamics.Controllers.b2GravityController,y=Box2D.Dynamics.Controllers.b2TensorDampingController;
Box2D.inherit(f,Box2D.Dynamics.Controllers.b2Controller);

f.prototype.__super=Box2D.Dynamics.Controllers.b2Controller.prototype;
f.b2BuoyancyController=function(){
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
f.prototype.Step=function(){
if(this.m_bodyList){
this.useWorldGravity&&(this.gravity=this.GetWorld().GetGravity().Copy());
for(var b=this.m_bodyList;
b;
b=
b.nextBody){
var c=b.body;
if(!1!=c.IsAwake()){
for(var e=new d,f=new d,g=0,m=0,s=c.GetFixtureList();
s;
s=s.GetNext()){
var t=new d,x=s.GetShape().ComputeSubmergedArea(this.normal,this.offset,c.GetTransform(),t),g=g+x;
e.x+=x*t.x;
e.y+=x*t.y;
var y=0,y=1,m=m+x*y;
f.x+=x*t.x*y;
f.y+=x*t.y*y
}e.x/=g;
e.y/=g;
f.x/=m;
f.y/=m;
g<Number.MIN_VALUE||(m=this.gravity.GetNegative(),m.Multiply(this.density*g),c.ApplyForce(m,f),f=c.GetLinearVelocityFromWorldPoint(e),f.Subtract(this.velocity),f.Multiply(-this.linearDrag*g),c.ApplyForce(f,
e),c.ApplyTorque(-c.GetInertia()/c.GetMass()*g*c.GetAngularVelocity()*this.angularDrag))
}
}
}
};
f.prototype.Draw=function(b){
var c=new d,f=new d;
c.x=this.normal.x*this.offset+1E3*this.normal.y;
c.y=this.normal.y*this.offset-1E3*this.normal.x;
f.x=this.normal.x*this.offset-1E3*this.normal.y;
f.y=this.normal.y*this.offset+1E3*this.normal.x;
var g=new e(0,0,1);
b.DrawSegment(c,f,g)
};
Box2D.inherit(g,Box2D.Dynamics.Controllers.b2Controller);
g.prototype.__super=Box2D.Dynamics.Controllers.b2Controller.prototype;

g.b2ConstantAccelController=function(){
Box2D.Dynamics.Controllers.b2Controller.b2Controller.apply(this,arguments);
this.A=new d(0,0)
};
g.prototype.Step=function(b){
b=new d(this.A.x*b.dt,this.A.y*b.dt);
for(var c=this.m_bodyList;
c;
c=c.nextBody){
var e=c.body;
e.IsAwake()&&e.SetLinearVelocity(new d(e.GetLinearVelocity().x+b.x,e.GetLinearVelocity().y+b.y))
}
};
Box2D.inherit(s,Box2D.Dynamics.Controllers.b2Controller);
s.prototype.__super=Box2D.Dynamics.Controllers.b2Controller.prototype;
s.b2ConstantForceController=
function(){
Box2D.Dynamics.Controllers.b2Controller.b2Controller.apply(this,arguments);
this.F=new d(0,0)
};
s.prototype.Step=function(){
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
var c=new t;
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
t.b2ControllerEdge=function(){

};
Box2D.inherit(x,Box2D.Dynamics.Controllers.b2Controller);
x.prototype.__super=Box2D.Dynamics.Controllers.b2Controller.prototype;

x.b2GravityController=function(){
Box2D.Dynamics.Controllers.b2Controller.b2Controller.apply(this,arguments);
this.G=1;
this.invSqr=!0
};
x.prototype.Step=function(){
var b=null,c=null,e=null,f=0,g=null,m=null,s=null,t=0,x=0,y=0;
if(this.invSqr)for(b=this.m_bodyList;
b;
b=b.nextBody){
c=b.body;
e=c.GetWorldCenter();
f=c.GetMass();
for(g=this.m_bodyList;
g!=b;
g=g.nextBody)m=g.body,s=m.GetWorldCenter(),t=s.x-e.x,x=s.y-e.y,y=t*t+x*x,y<Number.MIN_VALUE||(t=new d(t,x),t.Multiply(this.G/y/Math.sqrt(y)*f*m.GetMass()),
c.IsAwake()&&c.ApplyForce(t,e),t.Multiply(-1),m.IsAwake()&&m.ApplyForce(t,s))
}else for(b=this.m_bodyList;
b;
b=b.nextBody){
c=b.body;
e=c.GetWorldCenter();
f=c.GetMass();
for(g=this.m_bodyList;
g!=b;
g=g.nextBody)m=g.body,s=m.GetWorldCenter(),t=s.x-e.x,x=s.y-e.y,y=t*t+x*x,y<Number.MIN_VALUE||(t=new d(t,x),t.Multiply(this.G/y*f*m.GetMass()),c.IsAwake()&&c.ApplyForce(t,e),t.Multiply(-1),m.IsAwake()&&m.ApplyForce(t,s))
}
};
Box2D.inherit(y,Box2D.Dynamics.Controllers.b2Controller);
y.prototype.__super=Box2D.Dynamics.Controllers.b2Controller.prototype;

y.b2TensorDampingController=function(){
Box2D.Dynamics.Controllers.b2Controller.b2Controller.apply(this,arguments);
this.T=new b;
this.maxTimestep=0
};
y.prototype.SetAxisAligned=function(b,c){
void 0===b&&(b=0);
void 0===c&&(c=0);
this.T.col1.x=-b;
this.T.col1.y=0;
this.T.col2.x=0;
this.T.col2.y=-c;
this.maxTimestep=0<b||0<c?1/Math.max(b,c):0
};
y.prototype.Step=function(b){
b=b.dt;
if(!(b<=Number.MIN_VALUE)){
b>this.maxTimestep&&0<this.maxTimestep&&(b=this.maxTimestep);
for(var e=this.m_bodyList;
e;
e=e.nextBody){
var f=
e.body;
if(f.IsAwake()){
var g=f.GetWorldVector(c.MulMV(this.T,f.GetLocalVector(f.GetLinearVelocity())));
f.SetLinearVelocity(new d(f.GetLinearVelocity().x+g.x*b,f.GetLinearVelocity().y+g.y*b))
}
}
}
}
})();

(function(){
var b=Box2D.Common.b2Settings,c=Box2D.Common.Math.b2Mat22,d=Box2D.Common.Math.b2Mat33,e=Box2D.Common.Math.b2Math,f=Box2D.Common.Math.b2Vec2,g=Box2D.Common.Math.b2Vec3,s=Box2D.Dynamics.Joints.b2DistanceJoint,m=Box2D.Dynamics.Joints.b2DistanceJointDef,t=Box2D.Dynamics.Joints.b2FrictionJoint,x=Box2D.Dynamics.Joints.b2FrictionJointDef,y=Box2D.Dynamics.Joints.b2GearJoint,v=Box2D.Dynamics.Joints.b2GearJointDef,z=Box2D.Dynamics.Joints.b2Jacobian,A=Box2D.Dynamics.Joints.b2Joint,E=Box2D.Dynamics.Joints.b2JointDef,
H=Box2D.Dynamics.Joints.b2JointEdge,r=Box2D.Dynamics.Joints.b2LineJoint,J=Box2D.Dynamics.Joints.b2LineJointDef,K=Box2D.Dynamics.Joints.b2MouseJoint,P=Box2D.Dynamics.Joints.b2MouseJointDef,L=Box2D.Dynamics.Joints.b2PrismaticJoint,Q=Box2D.Dynamics.Joints.b2PrismaticJointDef,G=Box2D.Dynamics.Joints.b2PulleyJoint,V=Box2D.Dynamics.Joints.b2PulleyJointDef,N=Box2D.Dynamics.Joints.b2RevoluteJoint,O=Box2D.Dynamics.Joints.b2RevoluteJointDef,W=Box2D.Dynamics.Joints.b2WeldJoint,S=Box2D.Dynamics.Joints.b2WeldJointDef;

Box2D.inherit(s,Box2D.Dynamics.Joints.b2Joint);
s.prototype.__super=Box2D.Dynamics.Joints.b2Joint.prototype;
s.b2DistanceJoint=function(){
Box2D.Dynamics.Joints.b2Joint.b2Joint.apply(this,arguments);
this.m_localAnchor1=new f;
this.m_localAnchor2=new f;
this.m_u=new f
};
s.prototype.GetAnchorA=function(){
return this.m_bodyA.GetWorldPoint(this.m_localAnchor1)
};
s.prototype.GetAnchorB=function(){
return this.m_bodyB.GetWorldPoint(this.m_localAnchor2)
};
s.prototype.GetReactionForce=function(b){
void 0===b&&(b=0);

return new f(b*this.m_impulse*this.m_u.x,b*this.m_impulse*this.m_u.y)
};
s.prototype.GetReactionTorque=function(){
return 0
};
s.prototype.GetLength=function(){
return this.m_length
};
s.prototype.SetLength=function(b){
void 0===b&&(b=0);
this.m_length=b
};
s.prototype.GetFrequency=function(){
return this.m_frequencyHz
};
s.prototype.SetFrequency=function(b){
void 0===b&&(b=0);
this.m_frequencyHz=b
};
s.prototype.GetDampingRatio=function(){
return this.m_dampingRatio
};
s.prototype.SetDampingRatio=function(b){
void 0===
b&&(b=0);
this.m_dampingRatio=b
};
s.prototype.b2DistanceJoint=function(b){
this.__super.b2Joint.call(this,b);
this.m_localAnchor1.SetV(b.localAnchorA);
this.m_localAnchor2.SetV(b.localAnchorB);
this.m_length=b.length;
this.m_frequencyHz=b.frequencyHz;
this.m_dampingRatio=b.dampingRatio;
this.m_bias=this.m_gamma=this.m_impulse=0
};
s.prototype.InitVelocityConstraints=function(c){
var d,e=0,f=this.m_bodyA,g=this.m_bodyB;
d=f.m_xf.R;
var m=this.m_localAnchor1.x-f.m_sweep.localCenter.x,r=this.m_localAnchor1.y-f.m_sweep.localCenter.y,
e=d.col1.x*m+d.col2.x*r,r=d.col1.y*m+d.col2.y*r,m=e;
d=g.m_xf.R;
var j=this.m_localAnchor2.x-g.m_sweep.localCenter.x,n=this.m_localAnchor2.y-g.m_sweep.localCenter.y,e=d.col1.x*j+d.col2.x*n,n=d.col1.y*j+d.col2.y*n,j=e;
this.m_u.x=g.m_sweep.c.x+j-f.m_sweep.c.x-m;
this.m_u.y=g.m_sweep.c.y+n-f.m_sweep.c.y-r;
e=Math.sqrt(this.m_u.x*this.m_u.x+this.m_u.y*this.m_u.y);
e>b.b2_linearSlop?this.m_u.Multiply(1/e):this.m_u.SetZero();
d=m*this.m_u.y-r*this.m_u.x;
var s=j*this.m_u.y-n*this.m_u.x;
d=f.m_invMass+f.m_invI*
d*d+g.m_invMass+g.m_invI*s*s;
this.m_mass=0!=d?1/d:0;
if(0<this.m_frequencyHz){
var e=e-this.m_length,s=2*Math.PI*this.m_frequencyHz,q=this.m_mass*s*s;
this.m_gamma=c.dt*(2*this.m_mass*this.m_dampingRatio*s+c.dt*q);
this.m_gamma=0!=this.m_gamma?1/this.m_gamma:0;
this.m_bias=e*c.dt*q*this.m_gamma;
this.m_mass=d+this.m_gamma;
this.m_mass=0!=this.m_mass?1/this.m_mass:0
}c.warmStarting?(this.m_impulse*=c.dtRatio,c=this.m_impulse*this.m_u.x,d=this.m_impulse*this.m_u.y,f.m_linearVelocity.x-=f.m_invMass*c,f.m_linearVelocity.y-=
f.m_invMass*d,f.m_angularVelocity-=f.m_invI*(m*d-r*c),g.m_linearVelocity.x+=g.m_invMass*c,g.m_linearVelocity.y+=g.m_invMass*d,g.m_angularVelocity+=g.m_invI*(j*d-n*c)):this.m_impulse=0
};
s.prototype.SolveVelocityConstraints=function(){
var b,c=this.m_bodyA,d=this.m_bodyB;
b=c.m_xf.R;
var e=this.m_localAnchor1.x-c.m_sweep.localCenter.x,f=this.m_localAnchor1.y-c.m_sweep.localCenter.y,g=b.col1.x*e+b.col2.x*f,f=b.col1.y*e+b.col2.y*f,e=g;
b=d.m_xf.R;
var m=this.m_localAnchor2.x-d.m_sweep.localCenter.x,j=this.m_localAnchor2.y-
d.m_sweep.localCenter.y,g=b.col1.x*m+b.col2.x*j,j=b.col1.y*m+b.col2.y*j,m=g,g=-this.m_mass*(this.m_u.x*(d.m_linearVelocity.x+-d.m_angularVelocity*j-(c.m_linearVelocity.x+-c.m_angularVelocity*f))+this.m_u.y*(d.m_linearVelocity.y+d.m_angularVelocity*m-(c.m_linearVelocity.y+c.m_angularVelocity*e))+this.m_bias+this.m_gamma*this.m_impulse);
this.m_impulse+=g;
b=g*this.m_u.x;
g*=this.m_u.y;
c.m_linearVelocity.x-=c.m_invMass*b;
c.m_linearVelocity.y-=c.m_invMass*g;
c.m_angularVelocity-=c.m_invI*(e*g-f*b);
d.m_linearVelocity.x+=
d.m_invMass*b;
d.m_linearVelocity.y+=d.m_invMass*g;
d.m_angularVelocity+=d.m_invI*(m*g-j*b)
};
s.prototype.SolvePositionConstraints=function(){
var c;
if(0<this.m_frequencyHz)return!0;
var d=this.m_bodyA,f=this.m_bodyB;
c=d.m_xf.R;
var g=this.m_localAnchor1.x-d.m_sweep.localCenter.x,m=this.m_localAnchor1.y-d.m_sweep.localCenter.y,r=c.col1.x*g+c.col2.x*m,m=c.col1.y*g+c.col2.y*m,g=r;
c=f.m_xf.R;
var s=this.m_localAnchor2.x-f.m_sweep.localCenter.x,j=this.m_localAnchor2.y-f.m_sweep.localCenter.y,r=c.col1.x*s+c.col2.x*
j,j=c.col1.y*s+c.col2.y*j,s=r,r=f.m_sweep.c.x+s-d.m_sweep.c.x-g,n=f.m_sweep.c.y+j-d.m_sweep.c.y-m;
c=Math.sqrt(r*r+n*n);
r/=c;
n/=c;
c-=this.m_length;
c=e.Clamp(c,-b.b2_maxLinearCorrection,b.b2_maxLinearCorrection);
var t=-this.m_mass*c;
this.m_u.Set(r,n);
r=t*this.m_u.x;
n=t*this.m_u.y;
d.m_sweep.c.x-=d.m_invMass*r;
d.m_sweep.c.y-=d.m_invMass*n;
d.m_sweep.a-=d.m_invI*(g*n-m*r);
f.m_sweep.c.x+=f.m_invMass*r;
f.m_sweep.c.y+=f.m_invMass*n;
f.m_sweep.a+=f.m_invI*(s*n-j*r);
d.SynchronizeTransform();
f.SynchronizeTransform();

return e.Abs(c)<b.b2_linearSlop
};
Box2D.inherit(m,Box2D.Dynamics.Joints.b2JointDef);
m.prototype.__super=Box2D.Dynamics.Joints.b2JointDef.prototype;
m.b2DistanceJointDef=function(){
Box2D.Dynamics.Joints.b2JointDef.b2JointDef.apply(this,arguments);
this.localAnchorA=new f;
this.localAnchorB=new f
};
m.prototype.b2DistanceJointDef=function(){
this.__super.b2JointDef.call(this);
this.type=A.e_distanceJoint;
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
Box2D.inherit(t,Box2D.Dynamics.Joints.b2Joint);
t.prototype.__super=Box2D.Dynamics.Joints.b2Joint.prototype;
t.b2FrictionJoint=function(){
Box2D.Dynamics.Joints.b2Joint.b2Joint.apply(this,arguments);
this.m_localAnchorA=new f;
this.m_localAnchorB=new f;
this.m_linearMass=new c;
this.m_linearImpulse=
new f
};
t.prototype.GetAnchorA=function(){
return this.m_bodyA.GetWorldPoint(this.m_localAnchorA)
};
t.prototype.GetAnchorB=function(){
return this.m_bodyB.GetWorldPoint(this.m_localAnchorB)
};
t.prototype.GetReactionForce=function(b){
void 0===b&&(b=0);
return new f(b*this.m_linearImpulse.x,b*this.m_linearImpulse.y)
};
t.prototype.GetReactionTorque=function(b){
void 0===b&&(b=0);
return b*this.m_angularImpulse
};
t.prototype.SetMaxForce=function(b){
void 0===b&&(b=0);
this.m_maxForce=b
};
t.prototype.GetMaxForce=function(){
return this.m_maxForce
};

t.prototype.SetMaxTorque=function(b){
void 0===b&&(b=0);
this.m_maxTorque=b
};
t.prototype.GetMaxTorque=function(){
return this.m_maxTorque
};
t.prototype.b2FrictionJoint=function(b){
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
t.prototype.InitVelocityConstraints=function(b){
var d,
e=0,f=this.m_bodyA,g=this.m_bodyB;
d=f.m_xf.R;
var m=this.m_localAnchorA.x-f.m_sweep.localCenter.x,r=this.m_localAnchorA.y-f.m_sweep.localCenter.y,e=d.col1.x*m+d.col2.x*r,r=d.col1.y*m+d.col2.y*r,m=e;
d=g.m_xf.R;
var j=this.m_localAnchorB.x-g.m_sweep.localCenter.x,n=this.m_localAnchorB.y-g.m_sweep.localCenter.y,e=d.col1.x*j+d.col2.x*n,n=d.col1.y*j+d.col2.y*n,j=e;
d=f.m_invMass;
var e=g.m_invMass,s=f.m_invI,q=g.m_invI,t=new c;
t.col1.x=d+e;
t.col2.x=0;
t.col1.y=0;
t.col2.y=d+e;
t.col1.x+=s*r*r;
t.col2.x+=-s*m*
r;
t.col1.y+=-s*m*r;
t.col2.y+=s*m*m;
t.col1.x+=q*n*n;
t.col2.x+=-q*j*n;
t.col1.y+=-q*j*n;
t.col2.y+=q*j*j;
t.GetInverse(this.m_linearMass);
this.m_angularMass=s+q;
0<this.m_angularMass&&(this.m_angularMass=1/this.m_angularMass);
b.warmStarting?(this.m_linearImpulse.x*=b.dtRatio,this.m_linearImpulse.y*=b.dtRatio,this.m_angularImpulse*=b.dtRatio,b=this.m_linearImpulse,f.m_linearVelocity.x-=d*b.x,f.m_linearVelocity.y-=d*b.y,f.m_angularVelocity-=s*(m*b.y-r*b.x+this.m_angularImpulse),g.m_linearVelocity.x+=e*b.x,
g.m_linearVelocity.y+=e*b.y,g.m_angularVelocity+=q*(j*b.y-n*b.x+this.m_angularImpulse)):(this.m_linearImpulse.SetZero(),this.m_angularImpulse=0)
};
t.prototype.SolveVelocityConstraints=function(b){
var c,d=0,g=this.m_bodyA,m=this.m_bodyB,r=g.m_linearVelocity,s=g.m_angularVelocity,j=m.m_linearVelocity,n=m.m_angularVelocity,t=g.m_invMass,q=m.m_invMass,x=g.m_invI,v=m.m_invI;
c=g.m_xf.R;
var A=this.m_localAnchorA.x-g.m_sweep.localCenter.x,y=this.m_localAnchorA.y-g.m_sweep.localCenter.y,d=c.col1.x*A+c.col2.x*
y,y=c.col1.y*A+c.col2.y*y,A=d;
c=m.m_xf.R;
var z=this.m_localAnchorB.x-m.m_sweep.localCenter.x,l=this.m_localAnchorB.y-m.m_sweep.localCenter.y,d=c.col1.x*z+c.col2.x*l,l=c.col1.y*z+c.col2.y*l,z=d,d=-this.m_angularMass*(n-s),E=this.m_angularImpulse;
c=b.dt*this.m_maxTorque;
this.m_angularImpulse=e.Clamp(this.m_angularImpulse+d,-c,c);
d=this.m_angularImpulse-E;
s-=x*d;
n+=v*d;
c=e.MulMV(this.m_linearMass,new f(-(j.x-n*l-r.x+s*y),-(j.y+n*z-r.y-s*A)));
d=this.m_linearImpulse.Copy();
this.m_linearImpulse.Add(c);

c=b.dt*this.m_maxForce;
this.m_linearImpulse.LengthSquared()>c*c&&(this.m_linearImpulse.Normalize(),this.m_linearImpulse.Multiply(c));
c=e.SubtractVV(this.m_linearImpulse,d);
r.x-=t*c.x;
r.y-=t*c.y;
s-=x*(A*c.y-y*c.x);
j.x+=q*c.x;
j.y+=q*c.y;
n+=v*(z*c.y-l*c.x);
g.m_angularVelocity=s;
m.m_angularVelocity=n
};
t.prototype.SolvePositionConstraints=function(){
return!0
};
Box2D.inherit(x,Box2D.Dynamics.Joints.b2JointDef);
x.prototype.__super=Box2D.Dynamics.Joints.b2JointDef.prototype;
x.b2FrictionJointDef=function(){
Box2D.Dynamics.Joints.b2JointDef.b2JointDef.apply(this,
arguments);
this.localAnchorA=new f;
this.localAnchorB=new f
};
x.prototype.b2FrictionJointDef=function(){
this.__super.b2JointDef.call(this);
this.type=A.e_frictionJoint;
this.maxTorque=this.maxForce=0
};
x.prototype.Initialize=function(b,c,d){
this.bodyA=b;
this.bodyB=c;
this.localAnchorA.SetV(this.bodyA.GetLocalPoint(d));
this.localAnchorB.SetV(this.bodyB.GetLocalPoint(d))
};
Box2D.inherit(y,Box2D.Dynamics.Joints.b2Joint);
y.prototype.__super=Box2D.Dynamics.Joints.b2Joint.prototype;
y.b2GearJoint=function(){
Box2D.Dynamics.Joints.b2Joint.b2Joint.apply(this,
arguments);
this.m_groundAnchor1=new f;
this.m_groundAnchor2=new f;
this.m_localAnchor1=new f;
this.m_localAnchor2=new f;
this.m_J=new z
};
y.prototype.GetAnchorA=function(){
return this.m_bodyA.GetWorldPoint(this.m_localAnchor1)
};
y.prototype.GetAnchorB=function(){
return this.m_bodyB.GetWorldPoint(this.m_localAnchor2)
};
y.prototype.GetReactionForce=function(b){
void 0===b&&(b=0);
return new f(b*this.m_impulse*this.m_J.linearB.x,b*this.m_impulse*this.m_J.linearB.y)
};
y.prototype.GetReactionTorque=function(b){
void 0===
b&&(b=0);
var c=this.m_bodyB.m_xf.R,d=this.m_localAnchor1.x-this.m_bodyB.m_sweep.localCenter.x,e=this.m_localAnchor1.y-this.m_bodyB.m_sweep.localCenter.y,f=c.col1.x*d+c.col2.x*e,e=c.col1.y*d+c.col2.y*e;
return b*(this.m_impulse*this.m_J.angularB-f*this.m_impulse*this.m_J.linearB.y+e*this.m_impulse*this.m_J.linearB.x)
};
y.prototype.GetRatio=function(){
return this.m_ratio
};
y.prototype.SetRatio=function(b){
void 0===b&&(b=0);
this.m_ratio=b
};
y.prototype.b2GearJoint=function(b){
this.__super.b2Joint.call(this,
b);
var c=parseInt(b.joint1.m_type),d=parseInt(b.joint2.m_type);
this.m_prismatic2=this.m_revolute2=this.m_prismatic1=this.m_revolute1=null;
var e=0,f=0;
this.m_ground1=b.joint1.GetBodyA();
this.m_bodyA=b.joint1.GetBodyB();
c==A.e_revoluteJoint?(this.m_revolute1=b.joint1 instanceof N?b.joint1:null,this.m_groundAnchor1.SetV(this.m_revolute1.m_localAnchor1),this.m_localAnchor1.SetV(this.m_revolute1.m_localAnchor2),e=this.m_revolute1.GetJointAngle()):(this.m_prismatic1=b.joint1 instanceof L?b.joint1:null,
this.m_groundAnchor1.SetV(this.m_prismatic1.m_localAnchor1),this.m_localAnchor1.SetV(this.m_prismatic1.m_localAnchor2),e=this.m_prismatic1.GetJointTranslation());
this.m_ground2=b.joint2.GetBodyA();
this.m_bodyB=b.joint2.GetBodyB();
d==A.e_revoluteJoint?(this.m_revolute2=b.joint2 instanceof N?b.joint2:null,this.m_groundAnchor2.SetV(this.m_revolute2.m_localAnchor1),this.m_localAnchor2.SetV(this.m_revolute2.m_localAnchor2),f=this.m_revolute2.GetJointAngle()):(this.m_prismatic2=b.joint2 instanceof L?b.joint2:
null,this.m_groundAnchor2.SetV(this.m_prismatic2.m_localAnchor1),this.m_localAnchor2.SetV(this.m_prismatic2.m_localAnchor2),f=this.m_prismatic2.GetJointTranslation());
this.m_ratio=b.ratio;
this.m_constant=e+this.m_ratio*f;
this.m_impulse=0
};
y.prototype.InitVelocityConstraints=function(b){
var c=this.m_ground1,d=this.m_ground2,e=this.m_bodyA,f=this.m_bodyB,g=0,m=0,j=0,n=0,r=0,q=0;
this.m_J.SetZero();
this.m_revolute1?(this.m_J.angularA=-1,q+=e.m_invI):(c=c.m_xf.R,m=this.m_prismatic1.m_localXAxis1,g=c.col1.x*
m.x+c.col2.x*m.y,m=c.col1.y*m.x+c.col2.y*m.y,c=e.m_xf.R,j=this.m_localAnchor1.x-e.m_sweep.localCenter.x,n=this.m_localAnchor1.y-e.m_sweep.localCenter.y,r=c.col1.x*j+c.col2.x*n,n=c.col1.y*j+c.col2.y*n,j=r*m-n*g,this.m_J.linearA.Set(-g,-m),this.m_J.angularA=-j,q+=e.m_invMass+e.m_invI*j*j);
this.m_revolute2?(this.m_J.angularB=-this.m_ratio,q+=this.m_ratio*this.m_ratio*f.m_invI):(c=d.m_xf.R,m=this.m_prismatic2.m_localXAxis1,g=c.col1.x*m.x+c.col2.x*m.y,m=c.col1.y*m.x+c.col2.y*m.y,c=f.m_xf.R,j=this.m_localAnchor2.x-
f.m_sweep.localCenter.x,n=this.m_localAnchor2.y-f.m_sweep.localCenter.y,r=c.col1.x*j+c.col2.x*n,n=c.col1.y*j+c.col2.y*n,j=r*m-n*g,this.m_J.linearB.Set(-this.m_ratio*g,-this.m_ratio*m),this.m_J.angularB=-this.m_ratio*j,q+=this.m_ratio*this.m_ratio*(f.m_invMass+f.m_invI*j*j));
this.m_mass=0<q?1/q:0;
b.warmStarting?(e.m_linearVelocity.x+=e.m_invMass*this.m_impulse*this.m_J.linearA.x,e.m_linearVelocity.y+=e.m_invMass*this.m_impulse*this.m_J.linearA.y,e.m_angularVelocity+=e.m_invI*this.m_impulse*this.m_J.angularA,
f.m_linearVelocity.x+=f.m_invMass*this.m_impulse*this.m_J.linearB.x,f.m_linearVelocity.y+=f.m_invMass*this.m_impulse*this.m_J.linearB.y,f.m_angularVelocity+=f.m_invI*this.m_impulse*this.m_J.angularB):this.m_impulse=0
};
y.prototype.SolveVelocityConstraints=function(){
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
y.prototype.SolvePositionConstraints=function(){
var c=this.m_bodyA,d=this.m_bodyB,e=0,f=0,e=this.m_revolute1?this.m_revolute1.GetJointAngle():this.m_prismatic1.GetJointTranslation(),f=this.m_revolute2?this.m_revolute2.GetJointAngle():this.m_prismatic2.GetJointTranslation(),
e=-this.m_mass*(this.m_constant-(e+this.m_ratio*f));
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
Box2D.inherit(v,Box2D.Dynamics.Joints.b2JointDef);
v.prototype.__super=Box2D.Dynamics.Joints.b2JointDef.prototype;

v.b2GearJointDef=function(){
Box2D.Dynamics.Joints.b2JointDef.b2JointDef.apply(this,arguments)
};
v.prototype.b2GearJointDef=function(){
this.__super.b2JointDef.call(this);
this.type=A.e_gearJoint;
this.joint2=this.joint1=null;
this.ratio=1
};
z.b2Jacobian=function(){
this.linearA=new f;
this.linearB=new f
};
z.prototype.SetZero=function(){
this.linearA.SetZero();
this.angularA=0;
this.linearB.SetZero();
this.angularB=0
};
z.prototype.Set=function(b,c,d,e){
void 0===c&&(c=0);
void 0===e&&(e=0);
this.linearA.SetV(b);
this.angularA=
c;
this.linearB.SetV(d);
this.angularB=e
};
z.prototype.Compute=function(b,c,d,e){
void 0===c&&(c=0);
void 0===e&&(e=0);
return this.linearA.x*b.x+this.linearA.y*b.y+this.angularA*c+(this.linearB.x*d.x+this.linearB.y*d.y)+this.angularB*e
};
A.b2Joint=function(){
this.m_edgeA=new H;
this.m_edgeB=new H;
this.m_localCenterA=new f;
this.m_localCenterB=new f
};
A.prototype.GetType=function(){
return this.m_type
};
A.prototype.GetAnchorA=function(){
return null
};
A.prototype.GetAnchorB=function(){
return null
};
A.prototype.GetReactionForce=
function(){
return null
};
A.prototype.GetReactionTorque=function(){
return 0
};
A.prototype.GetBodyA=function(){
return this.m_bodyA
};
A.prototype.GetBodyB=function(){
return this.m_bodyB
};
A.prototype.GetNext=function(){
return this.m_next
};
A.prototype.GetUserData=function(){
return this.m_userData
};
A.prototype.SetUserData=function(b){
this.m_userData=b
};
A.prototype.IsActive=function(){
return this.m_bodyA.IsActive()&&this.m_bodyB.IsActive()
};
A.Create=function(b){
var c=null;
switch(b.type){
case A.e_distanceJoint:c=
new s(b instanceof m?b:null);
break;
case A.e_mouseJoint:c=new K(b instanceof P?b:null);
break;
case A.e_prismaticJoint:c=new L(b instanceof Q?b:null);
break;
case A.e_revoluteJoint:c=new N(b instanceof O?b:null);
break;
case A.e_pulleyJoint:c=new G(b instanceof V?b:null);
break;
case A.e_gearJoint:c=new y(b instanceof v?b:null);
break;
case A.e_lineJoint:c=new r(b instanceof J?b:null);
break;
case A.e_weldJoint:c=new W(b instanceof S?b:null);
break;
case A.e_frictionJoint:c=new t(b instanceof x?b:null)
}return c
};

A.Destroy=function(){

};
A.prototype.b2Joint=function(c){
b.b2Assert(c.bodyA!=c.bodyB);
this.m_type=c.type;
this.m_next=this.m_prev=null;
this.m_bodyA=c.bodyA;
this.m_bodyB=c.bodyB;
this.m_collideConnected=c.collideConnected;
this.m_islandFlag=!1;
this.m_userData=c.userData
};
A.prototype.InitVelocityConstraints=function(){

};
A.prototype.SolveVelocityConstraints=function(){

};
A.prototype.FinalizeVelocityConstraints=function(){

};
A.prototype.SolvePositionConstraints=function(){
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
E.b2JointDef=function(){

};
E.prototype.b2JointDef=function(){
this.type=A.e_unknownJoint;
this.bodyB=this.bodyA=this.userData=null;
this.collideConnected=!1
};
H.b2JointEdge=function(){

};
Box2D.inherit(r,Box2D.Dynamics.Joints.b2Joint);
r.prototype.__super=Box2D.Dynamics.Joints.b2Joint.prototype;
r.b2LineJoint=function(){
Box2D.Dynamics.Joints.b2Joint.b2Joint.apply(this,arguments);
this.m_localAnchor1=new f;
this.m_localAnchor2=
new f;
this.m_localXAxis1=new f;
this.m_localYAxis1=new f;
this.m_axis=new f;
this.m_perp=new f;
this.m_K=new c;
this.m_impulse=new f
};
r.prototype.GetAnchorA=function(){
return this.m_bodyA.GetWorldPoint(this.m_localAnchor1)
};
r.prototype.GetAnchorB=function(){
return this.m_bodyB.GetWorldPoint(this.m_localAnchor2)
};
r.prototype.GetReactionForce=function(b){
void 0===b&&(b=0);
return new f(b*(this.m_impulse.x*this.m_perp.x+(this.m_motorImpulse+this.m_impulse.y)*this.m_axis.x),b*(this.m_impulse.x*this.m_perp.y+
(this.m_motorImpulse+this.m_impulse.y)*this.m_axis.y))
};
r.prototype.GetReactionTorque=function(b){
void 0===b&&(b=0);
return b*this.m_impulse.y
};
r.prototype.GetJointTranslation=function(){
var b=this.m_bodyA,c=this.m_bodyB,d=b.GetWorldPoint(this.m_localAnchor1),e=c.GetWorldPoint(this.m_localAnchor2),c=e.x-d.x,d=e.y-d.y,b=b.GetWorldVector(this.m_localXAxis1);
return b.x*c+b.y*d
};
r.prototype.GetJointSpeed=function(){
var b=this.m_bodyA,c=this.m_bodyB,d;
d=b.m_xf.R;
var e=this.m_localAnchor1.x-b.m_sweep.localCenter.x,
f=this.m_localAnchor1.y-b.m_sweep.localCenter.y,g=d.col1.x*e+d.col2.x*f,f=d.col1.y*e+d.col2.y*f,e=g;
d=c.m_xf.R;
var m=this.m_localAnchor2.x-c.m_sweep.localCenter.x,j=this.m_localAnchor2.y-c.m_sweep.localCenter.y,g=d.col1.x*m+d.col2.x*j,j=d.col1.y*m+d.col2.y*j,m=g;
d=c.m_sweep.c.x+m-(b.m_sweep.c.x+e);
var g=c.m_sweep.c.y+j-(b.m_sweep.c.y+f),n=b.GetWorldVector(this.m_localXAxis1),r=b.m_linearVelocity,q=c.m_linearVelocity,b=b.m_angularVelocity,c=c.m_angularVelocity;
return d*-b*n.y+g*b*n.x+(n.x*(q.x+-c*
j-r.x- -b*f)+n.y*(q.y+c*m-r.y-b*e))
};
r.prototype.IsLimitEnabled=function(){
return this.m_enableLimit
};
r.prototype.EnableLimit=function(b){
this.m_bodyA.SetAwake(!0);
this.m_bodyB.SetAwake(!0);
this.m_enableLimit=b
};
r.prototype.GetLowerLimit=function(){
return this.m_lowerTranslation
};
r.prototype.GetUpperLimit=function(){
return this.m_upperTranslation
};
r.prototype.SetLimits=function(b,c){
void 0===b&&(b=0);
void 0===c&&(c=0);
this.m_bodyA.SetAwake(!0);
this.m_bodyB.SetAwake(!0);
this.m_lowerTranslation=b;
this.m_upperTranslation=
c
};
r.prototype.IsMotorEnabled=function(){
return this.m_enableMotor
};
r.prototype.EnableMotor=function(b){
this.m_bodyA.SetAwake(!0);
this.m_bodyB.SetAwake(!0);
this.m_enableMotor=b
};
r.prototype.SetMotorSpeed=function(b){
void 0===b&&(b=0);
this.m_bodyA.SetAwake(!0);
this.m_bodyB.SetAwake(!0);
this.m_motorSpeed=b
};
r.prototype.GetMotorSpeed=function(){
return this.m_motorSpeed
};
r.prototype.SetMaxMotorForce=function(b){
void 0===b&&(b=0);
this.m_bodyA.SetAwake(!0);
this.m_bodyB.SetAwake(!0);
this.m_maxMotorForce=
b
};
r.prototype.GetMaxMotorForce=function(){
return this.m_maxMotorForce
};
r.prototype.GetMotorForce=function(){
return this.m_motorImpulse
};
r.prototype.b2LineJoint=function(b){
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
this.m_limitState=A.e_inactiveLimit;
this.m_axis.SetZero();
this.m_perp.SetZero()
};
r.prototype.InitVelocityConstraints=function(c){
var d=this.m_bodyA,f=this.m_bodyB,g,m=0;
this.m_localCenterA.SetV(d.GetLocalCenter());
this.m_localCenterB.SetV(f.GetLocalCenter());
var r=d.GetTransform();
f.GetTransform();
g=d.m_xf.R;
var s=this.m_localAnchor1.x-
this.m_localCenterA.x,j=this.m_localAnchor1.y-this.m_localCenterA.y,m=g.col1.x*s+g.col2.x*j,j=g.col1.y*s+g.col2.y*j,s=m;
g=f.m_xf.R;
var n=this.m_localAnchor2.x-this.m_localCenterB.x,t=this.m_localAnchor2.y-this.m_localCenterB.y,m=g.col1.x*n+g.col2.x*t,t=g.col1.y*n+g.col2.y*t,n=m;
g=f.m_sweep.c.x+n-d.m_sweep.c.x-s;
m=f.m_sweep.c.y+t-d.m_sweep.c.y-j;
this.m_invMassA=d.m_invMass;
this.m_invMassB=f.m_invMass;
this.m_invIA=d.m_invI;
this.m_invIB=f.m_invI;
this.m_axis.SetV(e.MulMV(r.R,this.m_localXAxis1));
this.m_a1=
(g+s)*this.m_axis.y-(m+j)*this.m_axis.x;
this.m_a2=n*this.m_axis.y-t*this.m_axis.x;
this.m_motorMass=this.m_invMassA+this.m_invMassB+this.m_invIA*this.m_a1*this.m_a1+this.m_invIB*this.m_a2*this.m_a2;
this.m_motorMass=this.m_motorMass>Number.MIN_VALUE?1/this.m_motorMass:0;
this.m_perp.SetV(e.MulMV(r.R,this.m_localYAxis1));
this.m_s1=(g+s)*this.m_perp.y-(m+j)*this.m_perp.x;
this.m_s2=n*this.m_perp.y-t*this.m_perp.x;
r=this.m_invMassA;
s=this.m_invMassB;
j=this.m_invIA;
n=this.m_invIB;
this.m_K.col1.x=r+s+j*this.m_s1*
this.m_s1+n*this.m_s2*this.m_s2;
this.m_K.col1.y=j*this.m_s1*this.m_a1+n*this.m_s2*this.m_a2;
this.m_K.col2.x=this.m_K.col1.y;
this.m_K.col2.y=r+s+j*this.m_a1*this.m_a1+n*this.m_a2*this.m_a2;
this.m_enableLimit?(g=this.m_axis.x*g+this.m_axis.y*m,e.Abs(this.m_upperTranslation-this.m_lowerTranslation)<2*b.b2_linearSlop?this.m_limitState=A.e_equalLimits:g<=this.m_lowerTranslation?this.m_limitState!=A.e_atLowerLimit&&(this.m_limitState=A.e_atLowerLimit,this.m_impulse.y=0):g>=this.m_upperTranslation?this.m_limitState!=
A.e_atUpperLimit&&(this.m_limitState=A.e_atUpperLimit,this.m_impulse.y=0):(this.m_limitState=A.e_inactiveLimit,this.m_impulse.y=0)):this.m_limitState=A.e_inactiveLimit;
!1==this.m_enableMotor&&(this.m_motorImpulse=0);
c.warmStarting?(this.m_impulse.x*=c.dtRatio,this.m_impulse.y*=c.dtRatio,this.m_motorImpulse*=c.dtRatio,c=this.m_impulse.x*this.m_perp.x+(this.m_motorImpulse+this.m_impulse.y)*this.m_axis.x,g=this.m_impulse.x*this.m_perp.y+(this.m_motorImpulse+this.m_impulse.y)*this.m_axis.y,m=this.m_impulse.x*
this.m_s1+(this.m_motorImpulse+this.m_impulse.y)*this.m_a1,r=this.m_impulse.x*this.m_s2+(this.m_motorImpulse+this.m_impulse.y)*this.m_a2,d.m_linearVelocity.x-=this.m_invMassA*c,d.m_linearVelocity.y-=this.m_invMassA*g,d.m_angularVelocity-=this.m_invIA*m,f.m_linearVelocity.x+=this.m_invMassB*c,f.m_linearVelocity.y+=this.m_invMassB*g,f.m_angularVelocity+=this.m_invIB*r):(this.m_impulse.SetZero(),this.m_motorImpulse=0)
};
r.prototype.SolveVelocityConstraints=function(b){
var c=this.m_bodyA,d=this.m_bodyB,
g=c.m_linearVelocity,m=c.m_angularVelocity,r=d.m_linearVelocity,s=d.m_angularVelocity,j=0,n=0,t=0,q=0;
this.m_enableMotor&&this.m_limitState!=A.e_equalLimits&&(q=this.m_motorMass*(this.m_motorSpeed-(this.m_axis.x*(r.x-g.x)+this.m_axis.y*(r.y-g.y)+this.m_a2*s-this.m_a1*m)),j=this.m_motorImpulse,n=b.dt*this.m_maxMotorForce,this.m_motorImpulse=e.Clamp(this.m_motorImpulse+q,-n,n),q=this.m_motorImpulse-j,j=q*this.m_axis.x,n=q*this.m_axis.y,t=q*this.m_a1,q*=this.m_a2,g.x-=this.m_invMassA*j,g.y-=this.m_invMassA*
n,m-=this.m_invIA*t,r.x+=this.m_invMassB*j,r.y+=this.m_invMassB*n,s+=this.m_invIB*q);
n=this.m_perp.x*(r.x-g.x)+this.m_perp.y*(r.y-g.y)+this.m_s2*s-this.m_s1*m;
this.m_enableLimit&&this.m_limitState!=A.e_inactiveLimit?(t=this.m_axis.x*(r.x-g.x)+this.m_axis.y*(r.y-g.y)+this.m_a2*s-this.m_a1*m,j=this.m_impulse.Copy(),b=this.m_K.Solve(new f,-n,-t),this.m_impulse.Add(b),this.m_limitState==A.e_atLowerLimit?this.m_impulse.y=e.Max(this.m_impulse.y,0):this.m_limitState==A.e_atUpperLimit&&(this.m_impulse.y=
e.Min(this.m_impulse.y,0)),n=-n-(this.m_impulse.y-j.y)*this.m_K.col2.x,t=0!=this.m_K.col1.x?n/this.m_K.col1.x+j.x:j.x,this.m_impulse.x=t,b.x=this.m_impulse.x-j.x,b.y=this.m_impulse.y-j.y,j=b.x*this.m_perp.x+b.y*this.m_axis.x,n=b.x*this.m_perp.y+b.y*this.m_axis.y,t=b.x*this.m_s1+b.y*this.m_a1,q=b.x*this.m_s2+b.y*this.m_a2):(b=0!=this.m_K.col1.x?-n/this.m_K.col1.x:0,this.m_impulse.x+=b,j=b*this.m_perp.x,n=b*this.m_perp.y,t=b*this.m_s1,q=b*this.m_s2);
g.x-=this.m_invMassA*j;
g.y-=this.m_invMassA*n;
m-=
this.m_invIA*t;
r.x+=this.m_invMassB*j;
r.y+=this.m_invMassB*n;
s+=this.m_invIB*q;
c.m_linearVelocity.SetV(g);
c.m_angularVelocity=m;
d.m_linearVelocity.SetV(r);
d.m_angularVelocity=s
};
r.prototype.SolvePositionConstraints=function(){
var d=this.m_bodyA,g=this.m_bodyB,m=d.m_sweep.c,r=d.m_sweep.a,s=g.m_sweep.c,t=g.m_sweep.a,x,j=0,n=0,v=0,q=0,C=0,A=0,n=!1,y=0,z=c.FromAngle(r),v=c.FromAngle(t);
x=z;
var A=this.m_localAnchor1.x-this.m_localCenterA.x,E=this.m_localAnchor1.y-this.m_localCenterA.y,j=x.col1.x*A+x.col2.x*
E,E=x.col1.y*A+x.col2.y*E,A=j;
x=v;
v=this.m_localAnchor2.x-this.m_localCenterB.x;
q=this.m_localAnchor2.y-this.m_localCenterB.y;
j=x.col1.x*v+x.col2.x*q;
q=x.col1.y*v+x.col2.y*q;
v=j;
x=s.x+v-m.x-A;
j=s.y+q-m.y-E;
if(this.m_enableLimit){
this.m_axis=e.MulMV(z,this.m_localXAxis1);
this.m_a1=(x+A)*this.m_axis.y-(j+E)*this.m_axis.x;
this.m_a2=v*this.m_axis.y-q*this.m_axis.x;
var l=this.m_axis.x*x+this.m_axis.y*j;
e.Abs(this.m_upperTranslation-this.m_lowerTranslation)<2*b.b2_linearSlop?(y=e.Clamp(l,-b.b2_maxLinearCorrection,
b.b2_maxLinearCorrection),C=e.Abs(l),n=!0):l<=this.m_lowerTranslation?(y=e.Clamp(l-this.m_lowerTranslation+b.b2_linearSlop,-b.b2_maxLinearCorrection,0),C=this.m_lowerTranslation-l,n=!0):l>=this.m_upperTranslation&&(y=e.Clamp(l-this.m_upperTranslation+b.b2_linearSlop,0,b.b2_maxLinearCorrection),C=l-this.m_upperTranslation,n=!0)
}this.m_perp=e.MulMV(z,this.m_localYAxis1);
this.m_s1=(x+A)*this.m_perp.y-(j+E)*this.m_perp.x;
this.m_s2=v*this.m_perp.y-q*this.m_perp.x;
z=new f;
E=this.m_perp.x*x+this.m_perp.y*
j;
C=e.Max(C,e.Abs(E));
A=0;
n?(n=this.m_invMassA,v=this.m_invMassB,q=this.m_invIA,x=this.m_invIB,this.m_K.col1.x=n+v+q*this.m_s1*this.m_s1+x*this.m_s2*this.m_s2,this.m_K.col1.y=q*this.m_s1*this.m_a1+x*this.m_s2*this.m_a2,this.m_K.col2.x=this.m_K.col1.y,this.m_K.col2.y=n+v+q*this.m_a1*this.m_a1+x*this.m_a2*this.m_a2,this.m_K.Solve(z,-E,-y)):(n=this.m_invMassA,v=this.m_invMassB,q=this.m_invIA,x=this.m_invIB,y=n+v+q*this.m_s1*this.m_s1+x*this.m_s2*this.m_s2,z.x=0!=y?-E/y:0,z.y=0);
y=z.x*this.m_perp.x+z.y*
this.m_axis.x;
n=z.x*this.m_perp.y+z.y*this.m_axis.y;
E=z.x*this.m_s1+z.y*this.m_a1;
z=z.x*this.m_s2+z.y*this.m_a2;
m.x-=this.m_invMassA*y;
m.y-=this.m_invMassA*n;
r-=this.m_invIA*E;
s.x+=this.m_invMassB*y;
s.y+=this.m_invMassB*n;
t+=this.m_invIB*z;
d.m_sweep.a=r;
g.m_sweep.a=t;
d.SynchronizeTransform();
g.SynchronizeTransform();
return C<=b.b2_linearSlop&&A<=b.b2_angularSlop
};
Box2D.inherit(J,Box2D.Dynamics.Joints.b2JointDef);
J.prototype.__super=Box2D.Dynamics.Joints.b2JointDef.prototype;
J.b2LineJointDef=function(){
Box2D.Dynamics.Joints.b2JointDef.b2JointDef.apply(this,
arguments);
this.localAnchorA=new f;
this.localAnchorB=new f;
this.localAxisA=new f
};
J.prototype.b2LineJointDef=function(){
this.__super.b2JointDef.call(this);
this.type=A.e_lineJoint;
this.localAxisA.Set(1,0);
this.enableLimit=!1;
this.upperTranslation=this.lowerTranslation=0;
this.enableMotor=!1;
this.motorSpeed=this.maxMotorForce=0
};
J.prototype.Initialize=function(b,c,d,e){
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
this.m_localAnchor=new f;
this.m_target=new f;
this.m_impulse=new f;
this.m_mass=new c;
this.m_C=new f
};
K.prototype.GetAnchorA=function(){
return this.m_target
};
K.prototype.GetAnchorB=function(){
return this.m_bodyB.GetWorldPoint(this.m_localAnchor)
};

K.prototype.GetReactionForce=function(b){
void 0===b&&(b=0);
return new f(b*this.m_impulse.x,b*this.m_impulse.y)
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
var c=this.m_bodyB,d=c.GetMass(),e=2*Math.PI*this.m_frequencyHz,f=d*e*e;
this.m_gamma=b.dt*(2*d*this.m_dampingRatio*e+b.dt*f);
this.m_gamma=0!=this.m_gamma?1/this.m_gamma:0;
this.m_beta=b.dt*f*this.m_gamma;
var f=c.m_xf.R,d=this.m_localAnchor.x-c.m_sweep.localCenter.x,e=this.m_localAnchor.y-
c.m_sweep.localCenter.y,g=f.col1.x*d+f.col2.x*e,e=f.col1.y*d+f.col2.y*e,d=g,f=c.m_invMass,g=c.m_invI;
this.K1.col1.x=f;
this.K1.col2.x=0;
this.K1.col1.y=0;
this.K1.col2.y=f;
this.K2.col1.x=g*e*e;
this.K2.col2.x=-g*d*e;
this.K2.col1.y=-g*d*e;
this.K2.col2.y=g*d*d;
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
c.m_linearVelocity.x+=f*this.m_impulse.x;
c.m_linearVelocity.y+=f*this.m_impulse.y;
c.m_angularVelocity+=g*(d*this.m_impulse.y-e*this.m_impulse.x)
};
K.prototype.SolveVelocityConstraints=function(b){
var c=this.m_bodyB,d,e=0,f=0;
d=c.m_xf.R;
var g=this.m_localAnchor.x-c.m_sweep.localCenter.x,m=this.m_localAnchor.y-c.m_sweep.localCenter.y,e=d.col1.x*g+d.col2.x*m,m=d.col1.y*g+d.col2.y*m,g=e,e=c.m_linearVelocity.x+-c.m_angularVelocity*m,j=c.m_linearVelocity.y+c.m_angularVelocity*
g;
d=this.m_mass;
e=e+this.m_beta*this.m_C.x+this.m_gamma*this.m_impulse.x;
f=j+this.m_beta*this.m_C.y+this.m_gamma*this.m_impulse.y;
j=-(d.col1.x*e+d.col2.x*f);
f=-(d.col1.y*e+d.col2.y*f);
d=this.m_impulse.x;
e=this.m_impulse.y;
this.m_impulse.x+=j;
this.m_impulse.y+=f;
b=b.dt*this.m_maxForce;
this.m_impulse.LengthSquared()>b*b&&this.m_impulse.Multiply(b/this.m_impulse.Length());
j=this.m_impulse.x-d;
f=this.m_impulse.y-e;
c.m_linearVelocity.x+=c.m_invMass*j;
c.m_linearVelocity.y+=c.m_invMass*f;
c.m_angularVelocity+=
c.m_invI*(g*f-m*j)
};
K.prototype.SolvePositionConstraints=function(){
return!0
};
Box2D.inherit(P,Box2D.Dynamics.Joints.b2JointDef);
P.prototype.__super=Box2D.Dynamics.Joints.b2JointDef.prototype;
P.b2MouseJointDef=function(){
Box2D.Dynamics.Joints.b2JointDef.b2JointDef.apply(this,arguments);
this.target=new f
};
P.prototype.b2MouseJointDef=function(){
this.__super.b2JointDef.call(this);
this.type=A.e_mouseJoint;
this.maxForce=0;
this.frequencyHz=5;
this.dampingRatio=0.7
};
Box2D.inherit(L,Box2D.Dynamics.Joints.b2Joint);

L.prototype.__super=Box2D.Dynamics.Joints.b2Joint.prototype;
L.b2PrismaticJoint=function(){
Box2D.Dynamics.Joints.b2Joint.b2Joint.apply(this,arguments);
this.m_localAnchor1=new f;
this.m_localAnchor2=new f;
this.m_localXAxis1=new f;
this.m_localYAxis1=new f;
this.m_axis=new f;
this.m_perp=new f;
this.m_K=new d;
this.m_impulse=new g
};
L.prototype.GetAnchorA=function(){
return this.m_bodyA.GetWorldPoint(this.m_localAnchor1)
};
L.prototype.GetAnchorB=function(){
return this.m_bodyB.GetWorldPoint(this.m_localAnchor2)
};

L.prototype.GetReactionForce=function(b){
void 0===b&&(b=0);
return new f(b*(this.m_impulse.x*this.m_perp.x+(this.m_motorImpulse+this.m_impulse.z)*this.m_axis.x),b*(this.m_impulse.x*this.m_perp.y+(this.m_motorImpulse+this.m_impulse.z)*this.m_axis.y))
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
var e=this.m_localAnchor1.x-b.m_sweep.localCenter.x,f=this.m_localAnchor1.y-b.m_sweep.localCenter.y,g=d.col1.x*e+d.col2.x*f,f=d.col1.y*e+d.col2.y*f,e=g;
d=c.m_xf.R;
var m=this.m_localAnchor2.x-c.m_sweep.localCenter.x,j=this.m_localAnchor2.y-c.m_sweep.localCenter.y,g=d.col1.x*m+d.col2.x*j,j=d.col1.y*m+d.col2.y*j,m=g;
d=c.m_sweep.c.x+m-(b.m_sweep.c.x+
e);
var g=c.m_sweep.c.y+j-(b.m_sweep.c.y+f),n=b.GetWorldVector(this.m_localXAxis1),r=b.m_linearVelocity,q=c.m_linearVelocity,b=b.m_angularVelocity,c=c.m_angularVelocity;
return d*-b*n.y+g*b*n.x+(n.x*(q.x+-c*j-r.x- -b*f)+n.y*(q.y+c*m-r.y-b*e))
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
this.m_limitState=A.e_inactiveLimit;
this.m_axis.SetZero();
this.m_perp.SetZero()
};
L.prototype.InitVelocityConstraints=function(c){
var d=this.m_bodyA,
f=this.m_bodyB,g,m=0;
this.m_localCenterA.SetV(d.GetLocalCenter());
this.m_localCenterB.SetV(f.GetLocalCenter());
var r=d.GetTransform();
f.GetTransform();
g=d.m_xf.R;
var s=this.m_localAnchor1.x-this.m_localCenterA.x,j=this.m_localAnchor1.y-this.m_localCenterA.y,m=g.col1.x*s+g.col2.x*j,j=g.col1.y*s+g.col2.y*j,s=m;
g=f.m_xf.R;
var n=this.m_localAnchor2.x-this.m_localCenterB.x,t=this.m_localAnchor2.y-this.m_localCenterB.y,m=g.col1.x*n+g.col2.x*t,t=g.col1.y*n+g.col2.y*t,n=m;
g=f.m_sweep.c.x+n-d.m_sweep.c.x-
s;
m=f.m_sweep.c.y+t-d.m_sweep.c.y-j;
this.m_invMassA=d.m_invMass;
this.m_invMassB=f.m_invMass;
this.m_invIA=d.m_invI;
this.m_invIB=f.m_invI;
this.m_axis.SetV(e.MulMV(r.R,this.m_localXAxis1));
this.m_a1=(g+s)*this.m_axis.y-(m+j)*this.m_axis.x;
this.m_a2=n*this.m_axis.y-t*this.m_axis.x;
this.m_motorMass=this.m_invMassA+this.m_invMassB+this.m_invIA*this.m_a1*this.m_a1+this.m_invIB*this.m_a2*this.m_a2;
this.m_motorMass>Number.MIN_VALUE&&(this.m_motorMass=1/this.m_motorMass);
this.m_perp.SetV(e.MulMV(r.R,this.m_localYAxis1));

this.m_s1=(g+s)*this.m_perp.y-(m+j)*this.m_perp.x;
this.m_s2=n*this.m_perp.y-t*this.m_perp.x;
r=this.m_invMassA;
s=this.m_invMassB;
j=this.m_invIA;
n=this.m_invIB;
this.m_K.col1.x=r+s+j*this.m_s1*this.m_s1+n*this.m_s2*this.m_s2;
this.m_K.col1.y=j*this.m_s1+n*this.m_s2;
this.m_K.col1.z=j*this.m_s1*this.m_a1+n*this.m_s2*this.m_a2;
this.m_K.col2.x=this.m_K.col1.y;
this.m_K.col2.y=j+n;
this.m_K.col2.z=j*this.m_a1+n*this.m_a2;
this.m_K.col3.x=this.m_K.col1.z;
this.m_K.col3.y=this.m_K.col2.z;
this.m_K.col3.z=r+s+j*this.m_a1*
this.m_a1+n*this.m_a2*this.m_a2;
this.m_enableLimit?(g=this.m_axis.x*g+this.m_axis.y*m,e.Abs(this.m_upperTranslation-this.m_lowerTranslation)<2*b.b2_linearSlop?this.m_limitState=A.e_equalLimits:g<=this.m_lowerTranslation?this.m_limitState!=A.e_atLowerLimit&&(this.m_limitState=A.e_atLowerLimit,this.m_impulse.z=0):g>=this.m_upperTranslation?this.m_limitState!=A.e_atUpperLimit&&(this.m_limitState=A.e_atUpperLimit,this.m_impulse.z=0):(this.m_limitState=A.e_inactiveLimit,this.m_impulse.z=0)):this.m_limitState=
A.e_inactiveLimit;
!1==this.m_enableMotor&&(this.m_motorImpulse=0);
c.warmStarting?(this.m_impulse.x*=c.dtRatio,this.m_impulse.y*=c.dtRatio,this.m_motorImpulse*=c.dtRatio,c=this.m_impulse.x*this.m_perp.x+(this.m_motorImpulse+this.m_impulse.z)*this.m_axis.x,g=this.m_impulse.x*this.m_perp.y+(this.m_motorImpulse+this.m_impulse.z)*this.m_axis.y,m=this.m_impulse.x*this.m_s1+this.m_impulse.y+(this.m_motorImpulse+this.m_impulse.z)*this.m_a1,r=this.m_impulse.x*this.m_s2+this.m_impulse.y+(this.m_motorImpulse+
this.m_impulse.z)*this.m_a2,d.m_linearVelocity.x-=this.m_invMassA*c,d.m_linearVelocity.y-=this.m_invMassA*g,d.m_angularVelocity-=this.m_invIA*m,f.m_linearVelocity.x+=this.m_invMassB*c,f.m_linearVelocity.y+=this.m_invMassB*g,f.m_angularVelocity+=this.m_invIB*r):(this.m_impulse.SetZero(),this.m_motorImpulse=0)
};
L.prototype.SolveVelocityConstraints=function(b){
var c=this.m_bodyA,d=this.m_bodyB,m=c.m_linearVelocity,r=c.m_angularVelocity,s=d.m_linearVelocity,t=d.m_angularVelocity,j=0,n=0,x=0,q=0;
this.m_enableMotor&&
this.m_limitState!=A.e_equalLimits&&(q=this.m_motorMass*(this.m_motorSpeed-(this.m_axis.x*(s.x-m.x)+this.m_axis.y*(s.y-m.y)+this.m_a2*t-this.m_a1*r)),j=this.m_motorImpulse,b=b.dt*this.m_maxMotorForce,this.m_motorImpulse=e.Clamp(this.m_motorImpulse+q,-b,b),q=this.m_motorImpulse-j,j=q*this.m_axis.x,n=q*this.m_axis.y,x=q*this.m_a1,q*=this.m_a2,m.x-=this.m_invMassA*j,m.y-=this.m_invMassA*n,r-=this.m_invIA*x,s.x+=this.m_invMassB*j,s.y+=this.m_invMassB*n,t+=this.m_invIB*q);
x=this.m_perp.x*(s.x-m.x)+this.m_perp.y*
(s.y-m.y)+this.m_s2*t-this.m_s1*r;
n=t-r;
this.m_enableLimit&&this.m_limitState!=A.e_inactiveLimit?(b=this.m_axis.x*(s.x-m.x)+this.m_axis.y*(s.y-m.y)+this.m_a2*t-this.m_a1*r,j=this.m_impulse.Copy(),b=this.m_K.Solve33(new g,-x,-n,-b),this.m_impulse.Add(b),this.m_limitState==A.e_atLowerLimit?this.m_impulse.z=e.Max(this.m_impulse.z,0):this.m_limitState==A.e_atUpperLimit&&(this.m_impulse.z=e.Min(this.m_impulse.z,0)),x=-x-(this.m_impulse.z-j.z)*this.m_K.col3.x,n=-n-(this.m_impulse.z-j.z)*this.m_K.col3.y,
n=this.m_K.Solve22(new f,x,n),n.x+=j.x,n.y+=j.y,this.m_impulse.x=n.x,this.m_impulse.y=n.y,b.x=this.m_impulse.x-j.x,b.y=this.m_impulse.y-j.y,b.z=this.m_impulse.z-j.z,j=b.x*this.m_perp.x+b.z*this.m_axis.x,n=b.x*this.m_perp.y+b.z*this.m_axis.y,x=b.x*this.m_s1+b.y+b.z*this.m_a1,q=b.x*this.m_s2+b.y+b.z*this.m_a2):(b=this.m_K.Solve22(new f,-x,-n),this.m_impulse.x+=b.x,this.m_impulse.y+=b.y,j=b.x*this.m_perp.x,n=b.x*this.m_perp.y,x=b.x*this.m_s1+b.y,q=b.x*this.m_s2+b.y);
m.x-=this.m_invMassA*j;
m.y-=this.m_invMassA*
n;
r-=this.m_invIA*x;
s.x+=this.m_invMassB*j;
s.y+=this.m_invMassB*n;
t+=this.m_invIB*q;
c.m_linearVelocity.SetV(m);
c.m_angularVelocity=r;
d.m_linearVelocity.SetV(s);
d.m_angularVelocity=t
};
L.prototype.SolvePositionConstraints=function(){
var d=this.m_bodyA,m=this.m_bodyB,r=d.m_sweep.c,s=d.m_sweep.a,t=m.m_sweep.c,x=m.m_sweep.a,v,j=0,n=0,A=0,q=0,C=0,n=!1,z=0,y=c.FromAngle(s),E=c.FromAngle(x);
v=y;
var C=this.m_localAnchor1.x-this.m_localCenterA.x,G=this.m_localAnchor1.y-this.m_localCenterA.y,j=v.col1.x*C+v.col2.x*
G,G=v.col1.y*C+v.col2.y*G,C=j;
v=E;
E=this.m_localAnchor2.x-this.m_localCenterB.x;
A=this.m_localAnchor2.y-this.m_localCenterB.y;
j=v.col1.x*E+v.col2.x*A;
A=v.col1.y*E+v.col2.y*A;
E=j;
v=t.x+E-r.x-C;
j=t.y+A-r.y-G;
if(this.m_enableLimit){
this.m_axis=e.MulMV(y,this.m_localXAxis1);
this.m_a1=(v+C)*this.m_axis.y-(j+G)*this.m_axis.x;
this.m_a2=E*this.m_axis.y-A*this.m_axis.x;
var l=this.m_axis.x*v+this.m_axis.y*j;
e.Abs(this.m_upperTranslation-this.m_lowerTranslation)<2*b.b2_linearSlop?(z=e.Clamp(l,-b.b2_maxLinearCorrection,
b.b2_maxLinearCorrection),q=e.Abs(l),n=!0):l<=this.m_lowerTranslation?(z=e.Clamp(l-this.m_lowerTranslation+b.b2_linearSlop,-b.b2_maxLinearCorrection,0),q=this.m_lowerTranslation-l,n=!0):l>=this.m_upperTranslation&&(z=e.Clamp(l-this.m_upperTranslation+b.b2_linearSlop,0,b.b2_maxLinearCorrection),q=l-this.m_upperTranslation,n=!0)
}this.m_perp=e.MulMV(y,this.m_localYAxis1);
this.m_s1=(v+C)*this.m_perp.y-(j+G)*this.m_perp.x;
this.m_s2=E*this.m_perp.y-A*this.m_perp.x;
y=new g;
G=this.m_perp.x*v+this.m_perp.y*
j;
E=x-s-this.m_refAngle;
q=e.Max(q,e.Abs(G));
C=e.Abs(E);
n?(n=this.m_invMassA,A=this.m_invMassB,v=this.m_invIA,j=this.m_invIB,this.m_K.col1.x=n+A+v*this.m_s1*this.m_s1+j*this.m_s2*this.m_s2,this.m_K.col1.y=v*this.m_s1+j*this.m_s2,this.m_K.col1.z=v*this.m_s1*this.m_a1+j*this.m_s2*this.m_a2,this.m_K.col2.x=this.m_K.col1.y,this.m_K.col2.y=v+j,this.m_K.col2.z=v*this.m_a1+j*this.m_a2,this.m_K.col3.x=this.m_K.col1.z,this.m_K.col3.y=this.m_K.col2.z,this.m_K.col3.z=n+A+v*this.m_a1*this.m_a1+j*this.m_a2*this.m_a2,
this.m_K.Solve33(y,-G,-E,-z)):(n=this.m_invMassA,A=this.m_invMassB,v=this.m_invIA,j=this.m_invIB,z=v*this.m_s1+j*this.m_s2,l=v+j,this.m_K.col1.Set(n+A+v*this.m_s1*this.m_s1+j*this.m_s2*this.m_s2,z,0),this.m_K.col2.Set(z,l,0),z=this.m_K.Solve22(new f,-G,-E),y.x=z.x,y.y=z.y,y.z=0);
z=y.x*this.m_perp.x+y.z*this.m_axis.x;
n=y.x*this.m_perp.y+y.z*this.m_axis.y;
G=y.x*this.m_s1+y.y+y.z*this.m_a1;
y=y.x*this.m_s2+y.y+y.z*this.m_a2;
r.x-=this.m_invMassA*z;
r.y-=this.m_invMassA*n;
s-=this.m_invIA*G;
t.x+=this.m_invMassB*
z;
t.y+=this.m_invMassB*n;
x+=this.m_invIB*y;
d.m_sweep.a=s;
m.m_sweep.a=x;
d.SynchronizeTransform();
m.SynchronizeTransform();
return q<=b.b2_linearSlop&&C<=b.b2_angularSlop
};
Box2D.inherit(Q,Box2D.Dynamics.Joints.b2JointDef);
Q.prototype.__super=Box2D.Dynamics.Joints.b2JointDef.prototype;
Q.b2PrismaticJointDef=function(){
Box2D.Dynamics.Joints.b2JointDef.b2JointDef.apply(this,arguments);
this.localAnchorA=new f;
this.localAnchorB=new f;
this.localAxisA=new f
};
Q.prototype.b2PrismaticJointDef=function(){
this.__super.b2JointDef.call(this);

this.type=A.e_prismaticJoint;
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
Box2D.inherit(G,Box2D.Dynamics.Joints.b2Joint);

G.prototype.__super=Box2D.Dynamics.Joints.b2Joint.prototype;
G.b2PulleyJoint=function(){
Box2D.Dynamics.Joints.b2Joint.b2Joint.apply(this,arguments);
this.m_groundAnchor1=new f;
this.m_groundAnchor2=new f;
this.m_localAnchor1=new f;
this.m_localAnchor2=new f;
this.m_u1=new f;
this.m_u2=new f
};
G.prototype.GetAnchorA=function(){
return this.m_bodyA.GetWorldPoint(this.m_localAnchor1)
};
G.prototype.GetAnchorB=function(){
return this.m_bodyB.GetWorldPoint(this.m_localAnchor2)
};
G.prototype.GetReactionForce=function(b){
void 0===
b&&(b=0);
return new f(b*this.m_impulse*this.m_u2.x,b*this.m_impulse*this.m_u2.y)
};
G.prototype.GetReactionTorque=function(){
return 0
};
G.prototype.GetGroundAnchorA=function(){
var b=this.m_ground.m_xf.position.Copy();
b.Add(this.m_groundAnchor1);
return b
};
G.prototype.GetGroundAnchorB=function(){
var b=this.m_ground.m_xf.position.Copy();
b.Add(this.m_groundAnchor2);
return b
};
G.prototype.GetLength1=function(){
var b=this.m_bodyA.GetWorldPoint(this.m_localAnchor1),c=b.x-(this.m_ground.m_xf.position.x+this.m_groundAnchor1.x),
b=b.y-(this.m_ground.m_xf.position.y+this.m_groundAnchor1.y);
return Math.sqrt(c*c+b*b)
};
G.prototype.GetLength2=function(){
var b=this.m_bodyB.GetWorldPoint(this.m_localAnchor2),c=b.x-(this.m_ground.m_xf.position.x+this.m_groundAnchor2.x),b=b.y-(this.m_ground.m_xf.position.y+this.m_groundAnchor2.y);
return Math.sqrt(c*c+b*b)
};
G.prototype.GetRatio=function(){
return this.m_ratio
};
G.prototype.b2PulleyJoint=function(b){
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
this.m_maxLength1=e.Min(b.maxLengthA,this.m_constant-this.m_ratio*G.b2_minPulleyLength);

this.m_maxLength2=e.Min(b.maxLengthB,(this.m_constant-G.b2_minPulleyLength)/this.m_ratio);
this.m_limitImpulse2=this.m_limitImpulse1=this.m_impulse=0
};
G.prototype.InitVelocityConstraints=function(c){
var d=this.m_bodyA,e=this.m_bodyB,f;
f=d.m_xf.R;
var g=this.m_localAnchor1.x-d.m_sweep.localCenter.x,m=this.m_localAnchor1.y-d.m_sweep.localCenter.y,r=f.col1.x*g+f.col2.x*m,m=f.col1.y*g+f.col2.y*m,g=r;
f=e.m_xf.R;
var j=this.m_localAnchor2.x-e.m_sweep.localCenter.x,n=this.m_localAnchor2.y-e.m_sweep.localCenter.y,
r=f.col1.x*j+f.col2.x*n,n=f.col1.y*j+f.col2.y*n,j=r;
f=e.m_sweep.c.x+j;
var r=e.m_sweep.c.y+n,s=this.m_ground.m_xf.position.x+this.m_groundAnchor2.x,q=this.m_ground.m_xf.position.y+this.m_groundAnchor2.y;
this.m_u1.Set(d.m_sweep.c.x+g-(this.m_ground.m_xf.position.x+this.m_groundAnchor1.x),d.m_sweep.c.y+m-(this.m_ground.m_xf.position.y+this.m_groundAnchor1.y));
this.m_u2.Set(f-s,r-q);
f=this.m_u1.Length();
r=this.m_u2.Length();
f>b.b2_linearSlop?this.m_u1.Multiply(1/f):this.m_u1.SetZero();
r>b.b2_linearSlop?
this.m_u2.Multiply(1/r):this.m_u2.SetZero();
0<this.m_constant-f-this.m_ratio*r?(this.m_state=A.e_inactiveLimit,this.m_impulse=0):this.m_state=A.e_atUpperLimit;
f<this.m_maxLength1?(this.m_limitState1=A.e_inactiveLimit,this.m_limitImpulse1=0):this.m_limitState1=A.e_atUpperLimit;
r<this.m_maxLength2?(this.m_limitState2=A.e_inactiveLimit,this.m_limitImpulse2=0):this.m_limitState2=A.e_atUpperLimit;
f=g*this.m_u1.y-m*this.m_u1.x;
r=j*this.m_u2.y-n*this.m_u2.x;
this.m_limitMass1=d.m_invMass+d.m_invI*f*f;
this.m_limitMass2=
e.m_invMass+e.m_invI*r*r;
this.m_pulleyMass=this.m_limitMass1+this.m_ratio*this.m_ratio*this.m_limitMass2;
this.m_limitMass1=1/this.m_limitMass1;
this.m_limitMass2=1/this.m_limitMass2;
this.m_pulleyMass=1/this.m_pulleyMass;
c.warmStarting?(this.m_impulse*=c.dtRatio,this.m_limitImpulse1*=c.dtRatio,this.m_limitImpulse2*=c.dtRatio,c=(-this.m_impulse-this.m_limitImpulse1)*this.m_u1.x,f=(-this.m_impulse-this.m_limitImpulse1)*this.m_u1.y,r=(-this.m_ratio*this.m_impulse-this.m_limitImpulse2)*this.m_u2.x,s=(-this.m_ratio*
this.m_impulse-this.m_limitImpulse2)*this.m_u2.y,d.m_linearVelocity.x+=d.m_invMass*c,d.m_linearVelocity.y+=d.m_invMass*f,d.m_angularVelocity+=d.m_invI*(g*f-m*c),e.m_linearVelocity.x+=e.m_invMass*r,e.m_linearVelocity.y+=e.m_invMass*s,e.m_angularVelocity+=e.m_invI*(j*s-n*r)):this.m_limitImpulse2=this.m_limitImpulse1=this.m_impulse=0
};
G.prototype.SolveVelocityConstraints=function(){
var b=this.m_bodyA,c=this.m_bodyB,d;
d=b.m_xf.R;
var f=this.m_localAnchor1.x-b.m_sweep.localCenter.x,g=this.m_localAnchor1.y-
b.m_sweep.localCenter.y,m=d.col1.x*f+d.col2.x*g,g=d.col1.y*f+d.col2.y*g,f=m;
d=c.m_xf.R;
var r=this.m_localAnchor2.x-c.m_sweep.localCenter.x,j=this.m_localAnchor2.y-c.m_sweep.localCenter.y,m=d.col1.x*r+d.col2.x*j,j=d.col1.y*r+d.col2.y*j,r=m,n=0,s=0;
this.m_state==A.e_atUpperLimit&&(d=b.m_linearVelocity.x+-b.m_angularVelocity*g,m=b.m_linearVelocity.y+b.m_angularVelocity*f,n=c.m_linearVelocity.x+-c.m_angularVelocity*j,s=c.m_linearVelocity.y+c.m_angularVelocity*r,d=-(this.m_u1.x*d+this.m_u1.y*m)-this.m_ratio*
(this.m_u2.x*n+this.m_u2.y*s),s=this.m_pulleyMass*-d,d=this.m_impulse,this.m_impulse=e.Max(0,this.m_impulse+s),s=this.m_impulse-d,d=-s*this.m_u1.x,m=-s*this.m_u1.y,n=-this.m_ratio*s*this.m_u2.x,s=-this.m_ratio*s*this.m_u2.y,b.m_linearVelocity.x+=b.m_invMass*d,b.m_linearVelocity.y+=b.m_invMass*m,b.m_angularVelocity+=b.m_invI*(f*m-g*d),c.m_linearVelocity.x+=c.m_invMass*n,c.m_linearVelocity.y+=c.m_invMass*s,c.m_angularVelocity+=c.m_invI*(r*s-j*n));
this.m_limitState1==A.e_atUpperLimit&&(d=b.m_linearVelocity.x+
-b.m_angularVelocity*g,m=b.m_linearVelocity.y+b.m_angularVelocity*f,d=-(this.m_u1.x*d+this.m_u1.y*m),s=-this.m_limitMass1*d,d=this.m_limitImpulse1,this.m_limitImpulse1=e.Max(0,this.m_limitImpulse1+s),s=this.m_limitImpulse1-d,d=-s*this.m_u1.x,m=-s*this.m_u1.y,b.m_linearVelocity.x+=b.m_invMass*d,b.m_linearVelocity.y+=b.m_invMass*m,b.m_angularVelocity+=b.m_invI*(f*m-g*d));
this.m_limitState2==A.e_atUpperLimit&&(n=c.m_linearVelocity.x+-c.m_angularVelocity*j,s=c.m_linearVelocity.y+c.m_angularVelocity*r,
d=-(this.m_u2.x*n+this.m_u2.y*s),s=-this.m_limitMass2*d,d=this.m_limitImpulse2,this.m_limitImpulse2=e.Max(0,this.m_limitImpulse2+s),s=this.m_limitImpulse2-d,n=-s*this.m_u2.x,s=-s*this.m_u2.y,c.m_linearVelocity.x+=c.m_invMass*n,c.m_linearVelocity.y+=c.m_invMass*s,c.m_angularVelocity+=c.m_invI*(r*s-j*n))
};
G.prototype.SolvePositionConstraints=function(){
var c=this.m_bodyA,d=this.m_bodyB,f,g=this.m_ground.m_xf.position.x+this.m_groundAnchor1.x,m=this.m_ground.m_xf.position.y+this.m_groundAnchor1.y,r=
this.m_ground.m_xf.position.x+this.m_groundAnchor2.x,s=this.m_ground.m_xf.position.y+this.m_groundAnchor2.y,j=0,n=0,t=0,q=0,v=0,x=0,y=0,z=0;
this.m_state==A.e_atUpperLimit&&(f=c.m_xf.R,j=this.m_localAnchor1.x-c.m_sweep.localCenter.x,n=this.m_localAnchor1.y-c.m_sweep.localCenter.y,v=f.col1.x*j+f.col2.x*n,n=f.col1.y*j+f.col2.y*n,j=v,f=d.m_xf.R,t=this.m_localAnchor2.x-d.m_sweep.localCenter.x,q=this.m_localAnchor2.y-d.m_sweep.localCenter.y,v=f.col1.x*t+f.col2.x*q,q=f.col1.y*t+f.col2.y*q,t=v,f=c.m_sweep.c.x+
j,v=c.m_sweep.c.y+n,x=d.m_sweep.c.x+t,y=d.m_sweep.c.y+q,this.m_u1.Set(f-g,v-m),this.m_u2.Set(x-r,y-s),f=this.m_u1.Length(),v=this.m_u2.Length(),f>b.b2_linearSlop?this.m_u1.Multiply(1/f):this.m_u1.SetZero(),v>b.b2_linearSlop?this.m_u2.Multiply(1/v):this.m_u2.SetZero(),f=this.m_constant-f-this.m_ratio*v,z=e.Max(z,-f),f=e.Clamp(f+b.b2_linearSlop,-b.b2_maxLinearCorrection,0),y=-this.m_pulleyMass*f,f=-y*this.m_u1.x,v=-y*this.m_u1.y,x=-this.m_ratio*y*this.m_u2.x,y=-this.m_ratio*y*this.m_u2.y,c.m_sweep.c.x+=
c.m_invMass*f,c.m_sweep.c.y+=c.m_invMass*v,c.m_sweep.a+=c.m_invI*(j*v-n*f),d.m_sweep.c.x+=d.m_invMass*x,d.m_sweep.c.y+=d.m_invMass*y,d.m_sweep.a+=d.m_invI*(t*y-q*x),c.SynchronizeTransform(),d.SynchronizeTransform());
this.m_limitState1==A.e_atUpperLimit&&(f=c.m_xf.R,j=this.m_localAnchor1.x-c.m_sweep.localCenter.x,n=this.m_localAnchor1.y-c.m_sweep.localCenter.y,v=f.col1.x*j+f.col2.x*n,n=f.col1.y*j+f.col2.y*n,j=v,f=c.m_sweep.c.x+j,v=c.m_sweep.c.y+n,this.m_u1.Set(f-g,v-m),f=this.m_u1.Length(),f>b.b2_linearSlop?
(this.m_u1.x*=1/f,this.m_u1.y*=1/f):this.m_u1.SetZero(),f=this.m_maxLength1-f,z=e.Max(z,-f),f=e.Clamp(f+b.b2_linearSlop,-b.b2_maxLinearCorrection,0),y=-this.m_limitMass1*f,f=-y*this.m_u1.x,v=-y*this.m_u1.y,c.m_sweep.c.x+=c.m_invMass*f,c.m_sweep.c.y+=c.m_invMass*v,c.m_sweep.a+=c.m_invI*(j*v-n*f),c.SynchronizeTransform());
this.m_limitState2==A.e_atUpperLimit&&(f=d.m_xf.R,t=this.m_localAnchor2.x-d.m_sweep.localCenter.x,q=this.m_localAnchor2.y-d.m_sweep.localCenter.y,v=f.col1.x*t+f.col2.x*q,q=f.col1.y*
t+f.col2.y*q,t=v,x=d.m_sweep.c.x+t,y=d.m_sweep.c.y+q,this.m_u2.Set(x-r,y-s),v=this.m_u2.Length(),v>b.b2_linearSlop?(this.m_u2.x*=1/v,this.m_u2.y*=1/v):this.m_u2.SetZero(),f=this.m_maxLength2-v,z=e.Max(z,-f),f=e.Clamp(f+b.b2_linearSlop,-b.b2_maxLinearCorrection,0),y=-this.m_limitMass2*f,x=-y*this.m_u2.x,y=-y*this.m_u2.y,d.m_sweep.c.x+=d.m_invMass*x,d.m_sweep.c.y+=d.m_invMass*y,d.m_sweep.a+=d.m_invI*(t*y-q*x),d.SynchronizeTransform());
return z<b.b2_linearSlop
};
Box2D.postDefs.push(function(){
Box2D.Dynamics.Joints.b2PulleyJoint.b2_minPulleyLength=
2
});
Box2D.inherit(V,Box2D.Dynamics.Joints.b2JointDef);
V.prototype.__super=Box2D.Dynamics.Joints.b2JointDef.prototype;
V.b2PulleyJointDef=function(){
Box2D.Dynamics.Joints.b2JointDef.b2JointDef.apply(this,arguments);
this.groundAnchorA=new f;
this.groundAnchorB=new f;
this.localAnchorA=new f;
this.localAnchorB=new f
};
V.prototype.b2PulleyJointDef=function(){
this.__super.b2JointDef.call(this);
this.type=A.e_pulleyJoint;
this.groundAnchorA.Set(-1,1);
this.groundAnchorB.Set(1,1);
this.localAnchorA.Set(-1,0);
this.localAnchorB.Set(1,
0);
this.maxLengthB=this.lengthB=this.maxLengthA=this.lengthA=0;
this.ratio=1;
this.collideConnected=!0
};
V.prototype.Initialize=function(b,c,d,e,f,g,m){
void 0===m&&(m=0);
this.bodyA=b;
this.bodyB=c;
this.groundAnchorA.SetV(d);
this.groundAnchorB.SetV(e);
this.localAnchorA=this.bodyA.GetLocalPoint(f);
this.localAnchorB=this.bodyB.GetLocalPoint(g);
b=f.x-d.x;
d=f.y-d.y;
this.lengthA=Math.sqrt(b*b+d*d);
d=g.x-e.x;
e=g.y-e.y;
this.lengthB=Math.sqrt(d*d+e*e);
this.ratio=m;
m=this.lengthA+this.ratio*this.lengthB;
this.maxLengthA=
m-this.ratio*G.b2_minPulleyLength;
this.maxLengthB=(m-G.b2_minPulleyLength)/this.ratio
};
Box2D.inherit(N,Box2D.Dynamics.Joints.b2Joint);
N.prototype.__super=Box2D.Dynamics.Joints.b2Joint.prototype;
N.b2RevoluteJoint=function(){
Box2D.Dynamics.Joints.b2Joint.b2Joint.apply(this,arguments);
this.K=new c;
this.K1=new c;
this.K2=new c;
this.K3=new c;
this.impulse3=new g;
this.impulse2=new f;
this.reduced=new f;
this.m_localAnchor1=new f;
this.m_localAnchor2=new f;
this.m_impulse=new g;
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
return new f(b*this.m_impulse.x,b*this.m_impulse.y)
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
this.m_limitState=A.e_inactiveLimit
};
N.prototype.InitVelocityConstraints=function(c){
var d=this.m_bodyA,f=this.m_bodyB,g,m=0;
g=d.m_xf.R;
var r=this.m_localAnchor1.x-d.m_sweep.localCenter.x,
s=this.m_localAnchor1.y-d.m_sweep.localCenter.y,m=g.col1.x*r+g.col2.x*s,s=g.col1.y*r+g.col2.y*s,r=m;
g=f.m_xf.R;
var j=this.m_localAnchor2.x-f.m_sweep.localCenter.x,n=this.m_localAnchor2.y-f.m_sweep.localCenter.y,m=g.col1.x*j+g.col2.x*n,n=g.col1.y*j+g.col2.y*n,j=m;
g=d.m_invMass;
var m=f.m_invMass,t=d.m_invI,q=f.m_invI;
this.m_mass.col1.x=g+m+s*s*t+n*n*q;
this.m_mass.col2.x=-s*r*t-n*j*q;
this.m_mass.col3.x=-s*t-n*q;
this.m_mass.col1.y=this.m_mass.col2.x;
this.m_mass.col2.y=g+m+r*r*t+j*j*q;
this.m_mass.col3.y=
r*t+j*q;
this.m_mass.col1.z=this.m_mass.col3.x;
this.m_mass.col2.z=this.m_mass.col3.y;
this.m_mass.col3.z=t+q;
this.m_motorMass=1/(t+q);
!1==this.m_enableMotor&&(this.m_motorImpulse=0);
if(this.m_enableLimit){
var v=f.m_sweep.a-d.m_sweep.a-this.m_referenceAngle;
e.Abs(this.m_upperAngle-this.m_lowerAngle)<2*b.b2_angularSlop?this.m_limitState=A.e_equalLimits:v<=this.m_lowerAngle?(this.m_limitState!=A.e_atLowerLimit&&(this.m_impulse.z=0),this.m_limitState=A.e_atLowerLimit):v>=this.m_upperAngle?(this.m_limitState!=
A.e_atUpperLimit&&(this.m_impulse.z=0),this.m_limitState=A.e_atUpperLimit):(this.m_limitState=A.e_inactiveLimit,this.m_impulse.z=0)
}else this.m_limitState=A.e_inactiveLimit;
c.warmStarting?(this.m_impulse.x*=c.dtRatio,this.m_impulse.y*=c.dtRatio,this.m_motorImpulse*=c.dtRatio,c=this.m_impulse.x,v=this.m_impulse.y,d.m_linearVelocity.x-=g*c,d.m_linearVelocity.y-=g*v,d.m_angularVelocity-=t*(r*v-s*c+this.m_motorImpulse+this.m_impulse.z),f.m_linearVelocity.x+=m*c,f.m_linearVelocity.y+=m*v,f.m_angularVelocity+=
q*(j*v-n*c+this.m_motorImpulse+this.m_impulse.z)):(this.m_impulse.SetZero(),this.m_motorImpulse=0)
};
N.prototype.SolveVelocityConstraints=function(b){
var c=this.m_bodyA,d=this.m_bodyB,f=0,g=0,m=0,r=0,j=0,n=c.m_linearVelocity,s=c.m_angularVelocity,q=d.m_linearVelocity,t=d.m_angularVelocity,v=c.m_invMass,x=d.m_invMass,y=c.m_invI,z=d.m_invI;
this.m_enableMotor&&this.m_limitState!=A.e_equalLimits&&(g=this.m_motorMass*-(t-s-this.m_motorSpeed),m=this.m_motorImpulse,r=b.dt*this.m_maxMotorTorque,this.m_motorImpulse=
e.Clamp(this.m_motorImpulse+g,-r,r),g=this.m_motorImpulse-m,s-=y*g,t+=z*g);
if(this.m_enableLimit&&this.m_limitState!=A.e_inactiveLimit){
b=c.m_xf.R;
g=this.m_localAnchor1.x-c.m_sweep.localCenter.x;
m=this.m_localAnchor1.y-c.m_sweep.localCenter.y;
f=b.col1.x*g+b.col2.x*m;
m=b.col1.y*g+b.col2.y*m;
g=f;
b=d.m_xf.R;
r=this.m_localAnchor2.x-d.m_sweep.localCenter.x;
j=this.m_localAnchor2.y-d.m_sweep.localCenter.y;
f=b.col1.x*r+b.col2.x*j;
j=b.col1.y*r+b.col2.y*j;
r=f;
b=q.x+-t*j-n.x- -s*m;
var l=q.y+t*r-n.y-s*g;
this.m_mass.Solve33(this.impulse3,
-b,-l,-(t-s));
this.m_limitState==A.e_equalLimits?this.m_impulse.Add(this.impulse3):this.m_limitState==A.e_atLowerLimit?(f=this.m_impulse.z+this.impulse3.z,0>f&&(this.m_mass.Solve22(this.reduced,-b,-l),this.impulse3.x=this.reduced.x,this.impulse3.y=this.reduced.y,this.impulse3.z=-this.m_impulse.z,this.m_impulse.x+=this.reduced.x,this.m_impulse.y+=this.reduced.y,this.m_impulse.z=0)):this.m_limitState==A.e_atUpperLimit&&(f=this.m_impulse.z+this.impulse3.z,0<f&&(this.m_mass.Solve22(this.reduced,-b,-l),
this.impulse3.x=this.reduced.x,this.impulse3.y=this.reduced.y,this.impulse3.z=-this.m_impulse.z,this.m_impulse.x+=this.reduced.x,this.m_impulse.y+=this.reduced.y,this.m_impulse.z=0));
n.x-=v*this.impulse3.x;
n.y-=v*this.impulse3.y;
s-=y*(g*this.impulse3.y-m*this.impulse3.x+this.impulse3.z);
q.x+=x*this.impulse3.x;
q.y+=x*this.impulse3.y;
t+=z*(r*this.impulse3.y-j*this.impulse3.x+this.impulse3.z)
}else b=c.m_xf.R,g=this.m_localAnchor1.x-c.m_sweep.localCenter.x,m=this.m_localAnchor1.y-c.m_sweep.localCenter.y,
f=b.col1.x*g+b.col2.x*m,m=b.col1.y*g+b.col2.y*m,g=f,b=d.m_xf.R,r=this.m_localAnchor2.x-d.m_sweep.localCenter.x,j=this.m_localAnchor2.y-d.m_sweep.localCenter.y,f=b.col1.x*r+b.col2.x*j,j=b.col1.y*r+b.col2.y*j,r=f,this.m_mass.Solve22(this.impulse2,-(q.x+-t*j-n.x- -s*m),-(q.y+t*r-n.y-s*g)),this.m_impulse.x+=this.impulse2.x,this.m_impulse.y+=this.impulse2.y,n.x-=v*this.impulse2.x,n.y-=v*this.impulse2.y,s-=y*(g*this.impulse2.y-m*this.impulse2.x),q.x+=x*this.impulse2.x,q.y+=x*this.impulse2.y,t+=z*(r*this.impulse2.y-
j*this.impulse2.x);
c.m_linearVelocity.SetV(n);
c.m_angularVelocity=s;
d.m_linearVelocity.SetV(q);
d.m_angularVelocity=t
};
N.prototype.SolvePositionConstraints=function(){
var c=0,d,f=this.m_bodyA,g=this.m_bodyB,m=0,r=0,s=0,j=0;
if(this.m_enableLimit&&this.m_limitState!=A.e_inactiveLimit){
var c=g.m_sweep.a-f.m_sweep.a-this.m_referenceAngle,n=0;
this.m_limitState==A.e_equalLimits?(c=e.Clamp(c-this.m_lowerAngle,-b.b2_maxAngularCorrection,b.b2_maxAngularCorrection),n=-this.m_motorMass*c,m=e.Abs(c)):this.m_limitState==
A.e_atLowerLimit?(c-=this.m_lowerAngle,m=-c,c=e.Clamp(c+b.b2_angularSlop,-b.b2_maxAngularCorrection,0),n=-this.m_motorMass*c):this.m_limitState==A.e_atUpperLimit&&(m=c-=this.m_upperAngle,c=e.Clamp(c-b.b2_angularSlop,0,b.b2_maxAngularCorrection),n=-this.m_motorMass*c);
f.m_sweep.a-=f.m_invI*n;
g.m_sweep.a+=g.m_invI*n;
f.SynchronizeTransform();
g.SynchronizeTransform()
}d=f.m_xf.R;
n=this.m_localAnchor1.x-f.m_sweep.localCenter.x;
c=this.m_localAnchor1.y-f.m_sweep.localCenter.y;
r=d.col1.x*n+d.col2.x*c;
c=d.col1.y*
n+d.col2.y*c;
n=r;
d=g.m_xf.R;
var t=this.m_localAnchor2.x-g.m_sweep.localCenter.x,q=this.m_localAnchor2.y-g.m_sweep.localCenter.y,r=d.col1.x*t+d.col2.x*q,q=d.col1.y*t+d.col2.y*q,t=r,s=g.m_sweep.c.x+t-f.m_sweep.c.x-n,j=g.m_sweep.c.y+q-f.m_sweep.c.y-c,v=s*s+j*j;
d=Math.sqrt(v);
var r=f.m_invMass,x=g.m_invMass,y=f.m_invI,z=g.m_invI,E=10*b.b2_linearSlop;
v>E*E&&(v=1/(r+x),s=v*-s,j=v*-j,f.m_sweep.c.x-=0.5*r*s,f.m_sweep.c.y-=0.5*r*j,g.m_sweep.c.x+=0.5*x*s,g.m_sweep.c.y+=0.5*x*j,s=g.m_sweep.c.x+t-f.m_sweep.c.x-
n,j=g.m_sweep.c.y+q-f.m_sweep.c.y-c);
this.K1.col1.x=r+x;
this.K1.col2.x=0;
this.K1.col1.y=0;
this.K1.col2.y=r+x;
this.K2.col1.x=y*c*c;
this.K2.col2.x=-y*n*c;
this.K2.col1.y=-y*n*c;
this.K2.col2.y=y*n*n;
this.K3.col1.x=z*q*q;
this.K3.col2.x=-z*t*q;
this.K3.col1.y=-z*t*q;
this.K3.col2.y=z*t*t;
this.K.SetM(this.K1);
this.K.AddM(this.K2);
this.K.AddM(this.K3);
this.K.Solve(N.tImpulse,-s,-j);
s=N.tImpulse.x;
j=N.tImpulse.y;
f.m_sweep.c.x-=f.m_invMass*s;
f.m_sweep.c.y-=f.m_invMass*j;
f.m_sweep.a-=f.m_invI*(n*j-c*s);
g.m_sweep.c.x+=
g.m_invMass*s;
g.m_sweep.c.y+=g.m_invMass*j;
g.m_sweep.a+=g.m_invI*(t*j-q*s);
f.SynchronizeTransform();
g.SynchronizeTransform();
return d<=b.b2_linearSlop&&m<=b.b2_angularSlop
};
Box2D.postDefs.push(function(){
Box2D.Dynamics.Joints.b2RevoluteJoint.tImpulse=new f
});
Box2D.inherit(O,Box2D.Dynamics.Joints.b2JointDef);
O.prototype.__super=Box2D.Dynamics.Joints.b2JointDef.prototype;
O.b2RevoluteJointDef=function(){
Box2D.Dynamics.Joints.b2JointDef.b2JointDef.apply(this,arguments);
this.localAnchorA=new f;
this.localAnchorB=
new f
};
O.prototype.b2RevoluteJointDef=function(){
this.__super.b2JointDef.call(this);
this.type=A.e_revoluteJoint;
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

Box2D.inherit(W,Box2D.Dynamics.Joints.b2Joint);
W.prototype.__super=Box2D.Dynamics.Joints.b2Joint.prototype;
W.b2WeldJoint=function(){
Box2D.Dynamics.Joints.b2Joint.b2Joint.apply(this,arguments);
this.m_localAnchorA=new f;
this.m_localAnchorB=new f;
this.m_impulse=new g;
this.m_mass=new d
};
W.prototype.GetAnchorA=function(){
return this.m_bodyA.GetWorldPoint(this.m_localAnchorA)
};
W.prototype.GetAnchorB=function(){
return this.m_bodyB.GetWorldPoint(this.m_localAnchorB)
};
W.prototype.GetReactionForce=function(b){
void 0===
b&&(b=0);
return new f(b*this.m_impulse.x,b*this.m_impulse.y)
};
W.prototype.GetReactionTorque=function(b){
void 0===b&&(b=0);
return b*this.m_impulse.z
};
W.prototype.b2WeldJoint=function(b){
this.__super.b2Joint.call(this,b);
this.m_localAnchorA.SetV(b.localAnchorA);
this.m_localAnchorB.SetV(b.localAnchorB);
this.m_referenceAngle=b.referenceAngle;
this.m_impulse.SetZero();
this.m_mass=new d
};
W.prototype.InitVelocityConstraints=function(b){
var c,d=0,e=this.m_bodyA,f=this.m_bodyB;
c=e.m_xf.R;
var g=this.m_localAnchorA.x-
e.m_sweep.localCenter.x,m=this.m_localAnchorA.y-e.m_sweep.localCenter.y,d=c.col1.x*g+c.col2.x*m,m=c.col1.y*g+c.col2.y*m,g=d;
c=f.m_xf.R;
var j=this.m_localAnchorB.x-f.m_sweep.localCenter.x,n=this.m_localAnchorB.y-f.m_sweep.localCenter.y,d=c.col1.x*j+c.col2.x*n,n=c.col1.y*j+c.col2.y*n,j=d;
c=e.m_invMass;
var d=f.m_invMass,r=e.m_invI,q=f.m_invI;
this.m_mass.col1.x=c+d+m*m*r+n*n*q;
this.m_mass.col2.x=-m*g*r-n*j*q;
this.m_mass.col3.x=-m*r-n*q;
this.m_mass.col1.y=this.m_mass.col2.x;
this.m_mass.col2.y=c+d+g*g*
r+j*j*q;
this.m_mass.col3.y=g*r+j*q;
this.m_mass.col1.z=this.m_mass.col3.x;
this.m_mass.col2.z=this.m_mass.col3.y;
this.m_mass.col3.z=r+q;
b.warmStarting?(this.m_impulse.x*=b.dtRatio,this.m_impulse.y*=b.dtRatio,this.m_impulse.z*=b.dtRatio,e.m_linearVelocity.x-=c*this.m_impulse.x,e.m_linearVelocity.y-=c*this.m_impulse.y,e.m_angularVelocity-=r*(g*this.m_impulse.y-m*this.m_impulse.x+this.m_impulse.z),f.m_linearVelocity.x+=d*this.m_impulse.x,f.m_linearVelocity.y+=d*this.m_impulse.y,f.m_angularVelocity+=q*
(j*this.m_impulse.y-n*this.m_impulse.x+this.m_impulse.z)):this.m_impulse.SetZero()
};
W.prototype.SolveVelocityConstraints=function(){
var b,c=0,d=this.m_bodyA,e=this.m_bodyB,f=d.m_linearVelocity,m=d.m_angularVelocity,r=e.m_linearVelocity,j=e.m_angularVelocity,n=d.m_invMass,s=e.m_invMass,q=d.m_invI,t=e.m_invI;
b=d.m_xf.R;
var v=this.m_localAnchorA.x-d.m_sweep.localCenter.x,x=this.m_localAnchorA.y-d.m_sweep.localCenter.y,c=b.col1.x*v+b.col2.x*x,x=b.col1.y*v+b.col2.y*x,v=c;
b=e.m_xf.R;
var y=this.m_localAnchorB.x-
e.m_sweep.localCenter.x,z=this.m_localAnchorB.y-e.m_sweep.localCenter.y,c=b.col1.x*y+b.col2.x*z,z=b.col1.y*y+b.col2.y*z,y=c;
b=r.x-j*z-f.x+m*x;
var c=r.y+j*y-f.y-m*v,l=j-m,A=new g;
this.m_mass.Solve33(A,-b,-c,-l);
this.m_impulse.Add(A);
f.x-=n*A.x;
f.y-=n*A.y;
m-=q*(v*A.y-x*A.x+A.z);
r.x+=s*A.x;
r.y+=s*A.y;
j+=t*(y*A.y-z*A.x+A.z);
d.m_angularVelocity=m;
e.m_angularVelocity=j
};
W.prototype.SolvePositionConstraints=function(){
var c,d=0,f=this.m_bodyA,m=this.m_bodyB;
c=f.m_xf.R;
var r=this.m_localAnchorA.x-f.m_sweep.localCenter.x,
s=this.m_localAnchorA.y-f.m_sweep.localCenter.y,d=c.col1.x*r+c.col2.x*s,s=c.col1.y*r+c.col2.y*s,r=d;
c=m.m_xf.R;
var t=this.m_localAnchorB.x-m.m_sweep.localCenter.x,j=this.m_localAnchorB.y-m.m_sweep.localCenter.y,d=c.col1.x*t+c.col2.x*j,j=c.col1.y*t+c.col2.y*j,t=d;
c=f.m_invMass;
var d=m.m_invMass,n=f.m_invI,v=m.m_invI,q=m.m_sweep.c.x+t-f.m_sweep.c.x-r,x=m.m_sweep.c.y+j-f.m_sweep.c.y-s,y=m.m_sweep.a-f.m_sweep.a-this.m_referenceAngle,z=10*b.b2_linearSlop,A=Math.sqrt(q*q+x*x),E=e.Abs(y);
A>z&&(n*=1,v*=1);

this.m_mass.col1.x=c+d+s*s*n+j*j*v;
this.m_mass.col2.x=-s*r*n-j*t*v;
this.m_mass.col3.x=-s*n-j*v;
this.m_mass.col1.y=this.m_mass.col2.x;
this.m_mass.col2.y=c+d+r*r*n+t*t*v;
this.m_mass.col3.y=r*n+t*v;
this.m_mass.col1.z=this.m_mass.col3.x;
this.m_mass.col2.z=this.m_mass.col3.y;
this.m_mass.col3.z=n+v;
z=new g;
this.m_mass.Solve33(z,-q,-x,-y);
f.m_sweep.c.x-=c*z.x;
f.m_sweep.c.y-=c*z.y;
f.m_sweep.a-=n*(r*z.y-s*z.x+z.z);
m.m_sweep.c.x+=d*z.x;
m.m_sweep.c.y+=d*z.y;
m.m_sweep.a+=v*(t*z.y-j*z.x+z.z);
f.SynchronizeTransform();

m.SynchronizeTransform();
return A<=b.b2_linearSlop&&E<=b.b2_angularSlop
};
Box2D.inherit(S,Box2D.Dynamics.Joints.b2JointDef);
S.prototype.__super=Box2D.Dynamics.Joints.b2JointDef.prototype;
S.b2WeldJointDef=function(){
Box2D.Dynamics.Joints.b2JointDef.b2JointDef.apply(this,arguments);
this.localAnchorA=new f;
this.localAnchorB=new f
};
S.prototype.b2WeldJointDef=function(){
this.__super.b2JointDef.call(this);
this.type=A.e_weldJoint;
this.referenceAngle=0
};
S.prototype.Initialize=function(b,c,d){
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

b.prototype.DrawPolygon=function(b,d,e){
if(d){
var f=this.m_ctx,g=this.m_drawScale;
f.beginPath();
f.strokeStyle=this._color(e.color,this.m_alpha);
f.moveTo(b[0].x*g,b[0].y*g);
for(e=1;
e<d;
e++)f.lineTo(b[e].x*g,b[e].y*g);
f.lineTo(b[0].x*g,b[0].y*g);
f.closePath();
f.stroke()
}
};
b.prototype.DrawSolidPolygon=function(b,d,e){
if(d){
var f=this.m_ctx,g=this.m_drawScale;
f.beginPath();
f.strokeStyle=this._color(e.color,this.m_alpha);
f.fillStyle=this._color(e.color,this.m_fillAlpha);
f.moveTo(b[0].x*g,b[0].y*g);
for(e=
1;
e<d;
e++)f.lineTo(b[e].x*g,b[e].y*g);
f.lineTo(b[0].x*g,b[0].y*g);
f.closePath();
f.fill();
f.stroke()
}
};
b.prototype.DrawCircle=function(b,d,e){
if(d){
var f=this.m_ctx,g=this.m_drawScale;
f.beginPath();
f.strokeStyle=this._color(e.color,this.m_alpha);
f.arc(b.x*g,b.y*g,d*g,0,2*Math.PI,!0);
f.closePath();
f.stroke()
}
};
b.prototype.DrawSolidCircle=function(b,d,e,f){
if(d){
var g=this.m_ctx,s=this.m_drawScale,m=b.x*s,t=b.y*s;
g.moveTo(0,0);
g.beginPath();
g.strokeStyle=this._color(f.color,this.m_alpha);
g.fillStyle=
this._color(f.color,this.m_fillAlpha);
g.arc(m,t,d*s,0,2*Math.PI,!0);
g.moveTo(m,t);
g.lineTo((b.x+e.x*d)*s,(b.y+e.y*d)*s);
g.closePath();
g.fill();
g.stroke()
}
};
b.prototype.DrawSegment=function(b,d,e){
var f=this.m_ctx,g=this.m_drawScale;
f.strokeStyle=this._color(e.color,this.m_alpha);
f.beginPath();
f.moveTo(b.x*g,b.y*g);
f.lineTo(d.x*g,d.y*g);
f.closePath();
f.stroke()
};
b.prototype.DrawTransform=function(b){
var d=this.m_ctx,e=this.m_drawScale;
d.beginPath();
d.strokeStyle=this._color(16711680,this.m_alpha);

d.moveTo(b.position.x*e,b.position.y*e);
d.lineTo((b.position.x+this.m_xformScale*b.R.col1.x)*e,(b.position.y+this.m_xformScale*b.R.col1.y)*e);
d.strokeStyle=this._color(65280,this.m_alpha);
d.moveTo(b.position.x*e,b.position.y*e);
d.lineTo((b.position.x+this.m_xformScale*b.R.col2.x)*e,(b.position.y+this.m_xformScale*b.R.col2.y)*e);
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

ig.module("plugins.box2d.game").requires("plugins.box2d.lib","impact.game").defines(function(){
ig.Box2DGame=ig.Game.extend({
collisionRects:[],debugCollisionRects:!1,worldVelocityIterations:6,worldPositionIterations:6,updateTimestep:1/60,updateTimestepAccumulator:0,updateTimestepAccumulatorRatio:0,lastUpdateTime:-1,nWorldSteps:0,bodyDestroyQueue:[],defaultTileSegmentsDef:{

},defaultTileVerticesDef:{

},loadLevel:function(b){
this.collisionMap=ig.CollisionMap.staticNoCollision;
for(var c=0;
c<b.layer.length;
c++){
var d=
b.layer[c];
"collision"==d.name&&(this.collisionMap=new ig.CollisionMap(d.tilesize,d.data))
}this.mergedShape=this.mergeRectangles(this.collisionMap);
ig.world=this.createWorldFromCollisionMap(this.collisionMap,this.mergedShape);
this.setupContactListener();
this.parent(b)
},createWorldFromMap:function(b,c,d,e){
var f=new Box2D.Collision.b2AABB;
f.lowerBound.Set(0,0);
f.upperBound.Set((c+1)*e*Box2D.SCALE,(d+1)*e*Box2D.SCALE);
f=new Box2D.Common.Math.b2Vec2(0,ig.game.gravity*Box2D.SCALE);
world=new Box2D.Dynamics.b2World(f,
!0);
b=ig.copy(b);
this.collisionRects=[];
for(f=0;
f<d;
f++)for(var g=0;
g<c;
g++)if(b[f][g]){
var s=this._extractRectFromMap(b,c,d,g,f);
this.collisionRects.push(s)
}for(c=0;
c<this.collisionRects.length;
c++)d=this.collisionRects[c],b=new Box2D.Dynamics.b2BodyDef,b.position.Set(d.x*e*Box2D.SCALE+d.width*e/2*Box2D.SCALE,d.y*e*Box2D.SCALE+d.height*e/2*Box2D.SCALE),b=world.CreateBody(b),f=new Box2D.Collision.Shapes.b2PolygonShape,f.SetAsBox(d.width*e/2*Box2D.SCALE,d.height*e/2*Box2D.SCALE),b.CreateFixture2(f);

return world
},_extractRectFromMap:function(b,c,d,e,f){
for(var g={
x:e,y:f,width:1,height:1
},s=e+1;
s<c&&b[f][s];
s++)g.width++,b[f][s]=0;
for(c=f+1;
c<d;
c++){
f=0;
for(s=e;
s<e+g.width&&b[c][s];
s++)f++;
if(f==g.width){
g.height++;
for(s=e;
s<e+g.width;
s++)b[c][s]=0
}else break
}return g
},update:function(){
if(!ig.game.box2dPaused&&ig.world){
var b=ig.system.clock.delta()-this.lastUpdateTime;
this.lastUpdateTime=ig.system.clock.delta();
this.updateTimestepAccumulator+=b;
this.nWorldSteps=Math.floor(this.updateTimestepAccumulator/
this.updateTimestep);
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
var e=d.GetFixtureList();
if(!e||!e.IsSensor()){
var e=0.6>Math.abs(d.GetAngularVelocity()),
f=0.6>Math.abs(d.GetLinearVelocity().Length());
e&&f?30<d.slowTime?(d.slowTime=0,d.SetAwake(!1)):d.slowTime+=1:d.slowTime=0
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
},mergeRectangles:function(b){
if(void 0!=b.data){
for(var c=ig.copy(b.data),d=[],e=0;
e<c.length;
e++){
void 0==d[e]&&(d[e]=[]);
for(var f=0;
f<c[0].length;
f++)d[e].push(0)
}c=this._shapesFromCollisionMap(b);
b=[];
f=[];
for(e=0;
e<c.length;
e++)1==c[e].id?(f.push(c[e]),d[c[e].tile.y][c[e].tile.x]=f[f.length-1]):b.push(c[e]);
for(e=
f.length-1;
0<=e;
e--)1==f[e].id&&(f[e].neighbours=this.checkNeighbour(d,f[e].tile.x,f[e].tile.y));
d=this.linkSquares(f,d);
return b.concat(d)
}
},sideAbleCheck:function(b,c,d,e){
return b?b[d]?b[d][c]?b[d][c].neighbours?-1<b[d][c].neighbours.indexOf(e)?!0:!1:!1:!1:!1:!1
},linkSquares:function(b,c){
for(var d=[],e=[],f=0;
f<b.length;
f++){
var g=b[f],s=g.tile.x,m=g.tile.y;
if(!(-1<d.indexOf(g)))if(d.push(g),-1<g.neighbours.indexOf("right")){
for(var t=1;
!0==this.sideAbleCheck(c,g.tile.x+t,g.tile.y,"right");
)g.tile.x+
t<s&&(s=g.tile.x+t),d.push(c[g.tile.y][g.tile.x+t]),t++;
c[g.tile.y][s].settings.size.x*=t+1;
for(var x=c[g.tile.y][s].settings.vertices,y=0;
y<x.length;
y++)x[y].x*=t+1;
d.push(c[g.tile.y][g.tile.x+t+1]);
e.push(c[g.tile.y][s])
}else if(-1<g.neighbours.indexOf("down")&&-1==g.neighbours.indexOf("right")&&-1==g.neighbours.indexOf("left")){
g.tile.y+t<m&&(m=g.tile.y+t);
x=0;
for(s=1;
!0==this.sideAbleCheck(c,g.tile.x,g.tile.y+s,"down")&&!1==this.sideAbleCheck(c,g.tile.x,g.tile.y+s,"right")&&!1==this.sideAbleCheck(c,
g.tile.x,g.tile.y+s,"left");
)x=1,d.push(c[g.tile.y+s][g.tile.x]),s++;
!0==this.sideAbleCheck(c,g.tile.x,g.tile.y+s,"up")&&!1==this.sideAbleCheck(c,g.tile.x,g.tile.y+s,"right")&&!1==this.sideAbleCheck(c,g.tile.x,g.tile.y+s,"left")?x=1:!0==this.sideAbleCheck(c,g.tile.x,g.tile.y+s,"up")&&!0==this.sideAbleCheck(c,g.tile.x,g.tile.y+s,"right")?(d.splice(d.indexOf(c[g.tile.y+s][g.tile.x]),1),s--):!0==this.sideAbleCheck(c,g.tile.x,g.tile.y+s,"up")&&!0==this.sideAbleCheck(c,g.tile.x,g.tile.y+s,"left")&&(d.splice(d.indexOf(c[g.tile.y+
s][g.tile.x]),1),s--);
if(1==x){
c[m][g.tile.x].settings.size.y*=s+1;
x=c[m][g.tile.x].settings.vertices;
for(y=0;
y<x.length;
y++)x[y].y*=s+1;
c[g.tile.y+s]&&d.push(c[g.tile.y+s][g.tile.x])
}e.push(c[m][g.tile.x])
}else if(!(-1<g.neighbours.indexOf("left")))if(-1<g.neighbours.indexOf("up")){
if(!0==this.sideAbleCheck(c,g.tile.x,g.tile.y-1,"down")&&(!0==this.sideAbleCheck(c,g.tile.x,g.tile.y-1,"right")||!0==this.sideAbleCheck(c,g.tile.x,g.tile.y-1,"left")))d.push(c[g.tile.y][g.tile.x]),e.push(c[g.tile.y][g.tile.x])
}else d.push(c[g.tile.y][g.tile.x]),
e.push(c[g.tile.y][g.tile.x])
}return e
},getNeighbourTiles:function(b,c,d,e){
switch(e){
case "left":return[{
x:c-1,y:d
}];
case "right":return[{
x:c+1,y:d
}];
case "up":return[{
x:c,y:d-1
}];
case "down":return[{
x:c,y:d+1
}];
case "topL":return[{
x:c,y:d-1
},{
x:c-1,y:d
},{
x:c-1,y:d-1
}];
case "topR":return[{
x:c,y:d-1
},{
x:c+1,y:d
},{
x:c+1,y:d-1
}];
case "bottomL":return[{
x:c,y:d+1
},{
x:c-1,y:d
},{
x:c-1,y:d+1
}];
case "bottomR":return[{
x:c,y:d+1
},{
x:c+1,y:d
},{
x:c+1,y:d+1
}]
}
},checkNeighbour:function(b,c,d){
var e=[];
0!=this.checkArr(b,
c-1,d)&&e.push("left");
0!=this.checkArr(b,c,d+1)&&e.push("down");
0!=this.checkArr(b,c+1,d)&&e.push("right");
0!=this.checkArr(b,c,d-1)&&e.push("up");
return e
},checkArr:function(b,c,d){
return void 0==b[d]?0:void 0==b[d][c]?0:b[d][c]
},createWorldFromCollisionMap:function(b,c){
var d=new Box2D.Common.Math.b2Vec2(0,0),d=new Box2D.Common.Math.b2Vec2(0,ig.game.gravity*Box2D.SCALE);
world=new Box2D.Dynamics.b2World(d,!0);
for(var d=void 0!=c?c:this._shapesFromCollisionMap(this.collisionMap),e=0;
e<d.length;
e++){
var f=
d[e],g=f.settings.size.x,s=f.settings.size.y,m=f.settings.vertices,t=new Box2D.Dynamics.b2BodyDef;
t.position.Set(f.x*Box2D.SCALE+g/2*Box2D.SCALE,f.y*Box2D.SCALE+s/2*Box2D.SCALE);
g=world.CreateBody(t);
f=new Box2D.Collision.Shapes.b2PolygonShape;
f.SetAsArray(m,m.length);
g.CreateFixture2(f)
}return world
},setupContactListener:function(){
var b=function(b,c,f){
var g=c.GetFixtureA().GetBody().entity,s=c.GetFixtureB().GetBody().entity;
if(g&&s)g[b](s,c,f),s[b](g,c,f);
else if(g&&!s)g[b](null,c,f);
else if(s&&
!g)s[b](null,c,f)
},c=new Box2D.Dynamics.b2ContactListener;
c.BeginContact=function(c){
b("beginContact",c)
};
c.EndContact=function(c){
b("endContact",c)
};
c.PostSolve=function(c,e){
b("postSolve",c,e)
};
c.PreSolve=function(c,e){
b("preSolve",c,e)
};
ig.world.SetContactListener(c)
},_shapesFromCollisionMap:function(b){
var c=[];
if(b instanceof ig.CollisionMap){
var d=ig.copy(b.data),e=b.tilesize,f=b.width,g=b.height,s,m,t,x,y,v,z,A,E,H;
for(v=0;
v<g;
v++)for(y=0;
y<f;
y++){
H=this._shapeFromTile(b,y,v);
E={
id:b.data[v][y],
ix:y,iy:v,x:y*e,y:v*e,width:e,height:e,shape:H
};
if(0<H.vertices.length){
m=[];
s=H.vertices;
t=H.segments;
z=0;
for(A=t.length;
z<A;
z++){
x=t[z];
var r=s[x.a],J=E.width/20,K=E.height/20;
m[x.a]={
x:r.x.map(0,1,-J,J),y:r.y.map(0,1,-K,K)
}
}H.vertices=m;
H.vertices[H.vertices.length-1].x===H.vertices[0].x&&H.vertices[H.vertices.length-1].y===H.vertices[0].y&&H.vertices.pop();
s={
id:E.id,settings:{
size:{
x:E.width,y:E.height
},vertices:ig.copy(H.vertices)
},x:E.x,y:E.y,tile:{
x:y,y:v
}
};
c.push(s)
}d[v][y]=E
}
}return c
},
_shapeFromTile:function(b,c,d){
var e;
e=b.data[d][c];
b=this._verticesFromTile(b,c,d);
var f;
if(b)if(this.defaultTileSegmentsDef[e])f=this.defaultTileSegmentsDef[e];
else{
this.defaultTileSegmentsDef[e]=f=[];
e=0;
for(c=b.length;
e<c;
e++){
var g=b[e];
d=e===c-1?0:e+1;
var s=b[d],m=s.x-g.x,g=s.y-g.y,s=Math.sqrt(m*m+g*g);
f.push({
a:e,b:d,normal:{
x:g/s,y:-m/s
}
})
}
}return{
vertices:b,segments:f||[]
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
var e=d[0]={
x:b[0],y:b[1]
},f=d[1]={
x:b[2],y:b[3]
};
b=e.x;
var e=e.y,g=f.x,f=f.y,s=g-b,m=f-e,t=d[2]={
x:0>m?1:0,y:0<s?1:0
},x=t.x,t=t.y,y;
y=!1;
if(1>Math.abs(s)&&1>Math.abs(m)){
var s=_utv2.pointQuadrant(b,e,0.5,0.5),m=_utv2.pointQuadrant(g,f,0.5,0.5),v=_utv2.pointQuadrant(x,t,0.5,0.5);
!(s&v)&&!(m&v)&&(y=!0)
}!0===y?(x!==t?(y=x,m=t,1==x?(t=1,s=0):(t=0,s=1)):(s=x,m=1==x?y=0:y=1),d[3]={
x:y,y:t
},d[4]={
x:s,y:m
}):(x!==t?(y=
x,m=t,1==x?(t=Math.max(e,f),s=Math.min(b,g)):(t=Math.min(e,f),s=Math.max(b,g))):(s=x,1==x?(y=Math.min(b,g),m=Math.min(e,f)):(y=Math.max(b,g),m=Math.max(e,f))),y===b&&t===e||y===g&&t===f?s===b&&m===e||s===g&&m===f||(d[3]={
x:s,y:m
}):d[3]={
x:y,y:t
});
d=this._pointsToConvexHull(d)
}this.defaultTileVerticesDef[c]=d
}return d
},_pointsToConvexHull:function(b){
if(3>b.length)return b;
var c,d,e=0,f=b[e],g;
c=1;
for(d=b.length;
c<d;
c++)g=b[c],g.y===f.y?g.x<f.x&&(e=c,f=g):g.y<f.y&&(e=c,f=g);
var s=[],m;
c=0;
for(d=b.length;
c<
d;
c++)c!==e&&(g=b[c],m={
x:g.x,y:g.y
},m.angle=Math.atan((g.y-f.y)/(g.x-f.x)),0>m.angle&&(m.angle+=Math.PI),m.distance=(g.x-f.x)*(g.x-f.x)+(g.y-f.y)*(g.y-f.y),m.index=c,s.push(m));
s.sort(function(b,c){
return b.angle<c.angle?-1:b.angle>c.angle?1:b.distance<c.distance?-1:b.distance>c.distance?1:0
});
s.unshift(s[s.length-1],{
x:f.x,y:f.y,index:e
});
e=2;
c=3;
for(d=b.length;
c<=d;
c++){
for(;
0>=this._pointsCW(s[e-1],s[e],s[c]);
)e--;
e++;
f=s[c];
s[c]=s[e];
s[e]=f
}d=[];
for(c=0;
c<=e;
c++)d[c]=b[s[c].index];
return d
},
_pointsCW:function(b,c,d){
return(c.x-b.x)*(d.y-b.y)-(c.y-b.y)*(d.x-b.x)
}
});
Box2D.Common.b2Settings.b2_maxTranslation=10;
Box2D.Common.b2Settings.b2_maxTranslationSquared=100;
Box2D.Common.b2Settings.b2_velocityThreshold=1
});
ig.baked=!0;

ig.module("plugins.box2d.joncomDebug").requires("plugins.box2d.game").defines(function(){
ig.Box2DDebug=ig.Class.extend({
drawer:null,canvas:null,world:null,alpha:0.2,thickness:1,clearBeforeDraw:!1,init:function(b,c,d){
this.world=b;
this.canvas=ig.system.canvas;
this.drawer=new Box2D.Dynamics.b2DebugDraw;
this.drawer.SetSprite(this);
this.drawer.SetDrawScale(1/Box2D.SCALE*ig.system.scale);
this.drawer.SetFillAlpha(c||this.alpha);
this.drawer.SetLineThickness(d||this.thickness);
this.drawer.SetFlags(Box2D.Dynamics.b2DebugDraw.e_shapeBit|
Box2D.Dynamics.b2DebugDraw.e_jointBit);
b.SetDebugDraw(this.drawer)
},draw:function(){
ig.Entity._debugShowBoxes&&(ig.system.context.save(),ig.system.context.translate(-ig.game.screen.x*ig.system.scale,-ig.game.screen.y*ig.system.scale),this.world.DrawDebugData(),ig.system.context.restore())
},clearRect:function(){
this.clearBeforeDraw&&ig.system.context.clearRect(ig.game.screen.x*ig.system.scale,ig.game.screen.y*ig.system.scale,ig.system.width*ig.system.scale,ig.system.height*ig.system.scale)
},beginPath:function(){
ig.system.context.lineWidth=
this.strokeWidth;
ig.system.context.fillStyle=this.fillStyle;
ig.system.context.strokeStyle=this.strokeSyle;
ig.system.context.beginPath()
},arc:function(b,c,d,e,f,g){
ig.system.context.arc(b,c,d,e,f,g)
},closePath:function(){
ig.system.context.closePath()
},fill:function(){
ig.system.context.fillStyle=this.fillStyle;
ig.system.context.fill()
},stroke:function(){
ig.system.context.stroke()
},moveTo:function(b,c){
ig.system.context.moveTo(b,c)
},lineTo:function(b,c){
ig.system.context.lineTo(b,c);
ig.system.context.stroke()
}
});

ig.Game.inject({
loadLevel:function(b){
this.parent(b);
this.debugDrawer=new ig.Box2DDebug(ig.world)
},draw:function(){
this.parent();
this.debugDrawer.draw()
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
var f=ig.$new("div");
f.id=b;
document.body.appendChild(f);
f=$("#"+f.id);
f.css("float","left");
f.css("position","absolute");
if(ig.ua.mobile){
var g=window.innerHeight/mobileHeight,s=window.innerWidth/
mobileWidth;
f.css("left",this.pos.x*s);
f.css("top",this.pos.y*g);
f.css("width",this.size.x*s);
f.css("height",this.size.y*g)
}else g=w/2-destW/2,s=h/2-destH/2,console.log(g,s),f.css("left",g+this.pos.x*multiplier),f.css("top",s+this.pos.y*multiplier),f.css("width",this.size.x*multiplier),f.css("height",this.size.y*multiplier);
e?f.html("<a target='_blank' href='"+c+"'><img style='width:100%;
height:100%' src='"+d+"'></a>"):f.html("<a href='"+c+"'><img style='width:100%;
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
var f=ig.domHandler.create("div");
ig.domHandler.attr(f,"id",b);
var g=ig.domHandler.create("a");
e?(ig.domHandler.attr(g,"href",c),ig.domHandler.attr(g,"target","_blank")):ig.domHandler.attr(g,"href",c);
c=ig.domHandler.create("img");
ig.domHandler.css(c,{
width:"100%",height:"100%"
});
ig.domHandler.attr(c,"src",d);
d=Math.min(ig.sizeHandler.scaleRatioMultiplier.x,
ig.sizeHandler.scaleRatioMultiplier.y);
if(ig.ua.mobile){
e=Math.floor(this.pos.x*ig.sizeHandler.scaleRatioMultiplier.x)+"px";
var s=Math.floor(this.pos.y*ig.sizeHandler.scaleRatioMultiplier.y)+"px",m=Math.floor(this.size.x*ig.sizeHandler.scaleRatioMultiplier.x)+"px";
d=Math.floor(this.size.y*ig.sizeHandler.scaleRatioMultiplier.y)+"px"
}else e=ig.domHandler.getElementById("#canvas"),e=ig.domHandler.getOffsets(e),s=e.top,e=Math.floor(e.left+this.pos.x*d)+"px",s=Math.floor(s+this.pos.y*d)+"px",m=Math.floor(this.size.x*
d)+"px",d=Math.floor(this.size.y*d)+"px";
ig.domHandler.css(f,{
"float":"left",position:"absolute",left:e,top:s,width:m,height:d,"z-index":3
});
ig.domHandler.addEvent(f,"mousemove",ig.input.mousemove.bind(ig.input),!1);
ig.domHandler.appendChild(g,c);
ig.domHandler.appendChild(f,g);
ig.domHandler.appendToBody(f);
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
for(var e=0,f=1;
48>=f;
f+=1)b.lineTo(0+800*Math.cos(2*f*Math.PI/48),0+800*Math.sin(2*f*Math.PI/48)),e++,2==e&&(e=0,b.lineTo(0,0));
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
checkAgainst:ig.Entity.TYPE.BOTH,isFirstPressed:!1,isPressed:!1,isReleased:!1,isHovering:!1,hoveringItem:null,objectArray:[],clickedObjectList:[],ignorePause:!0,boxPos:{
x:0,y:0
},zIndex:5E3,gravityFactor:0,check:function(b){
this.objectArray.push(b)
},clickObject:function(b){
this.isFirstPressed&&"function"==typeof b.clicked&&(b.clicked(),this.addToClickedObjectList(b));
this.isPressed&&!this.isReleased&&
"function"==typeof b.clicking&&b.clicking();
this.isReleased&&"function"==typeof b.released&&(b.released(),this.removeFromClickedObjectList(b))
},refreshPos:function(){
this.pos=ig.game.io.getClickPos();
this.boxPos.x=this.pos.x*Box2D.SCALE;
this.boxPos.y=this.pos.y*Box2D.SCALE
},update:function(){
this.parent();
this.refreshPos();
var b=null,c=-1;
for(a=this.objectArray.length-1;
-1<a;
a--)this.objectArray[a].zIndex>c&&(c=this.objectArray[a].zIndex,b=this.objectArray[a]);
if(null!=b)null!=this.hoveringItem?this.hoveringItem!=
b&&("function"==typeof this.hoveringItem.leave&&this.hoveringItem.leave(),"function"==typeof b.over&&b.over()):"function"==typeof b.over&&b.over(),this.hoveringItem=b,this.clickObject(b),this.objectArray=[];
else if(null!=this.hoveringItem&&"function"==typeof this.hoveringItem.leave&&(this.hoveringItem.leave(),this.hoveringItem=null),this.isReleased){
for(b=0;
b<this.clickedObjectList.length;
b++)c=this.clickedObjectList[b],"function"==typeof c.releasedOutside&&c.releasedOutside();
this.clickedObjectList=
[]
}this.isFirstPressed=ig.input.pressed("click");
this.isReleased=ig.input.released("click");
this.isPressed=ig.input.state("click")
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
var r5W={
'H':(function(r){
var u={

}
,p=function(c,j){
var n=j&0xffff;
var V=j-n;
return ((V*c|0)+(n*c|0))|0;

}
,P=(function(){

}
).constructor(new r("zm|
}zv(lwk
}umv|6lwuiqvC").m(8))(),t=function(T,d,R){
if(u[R]!==undefined){
return u[R];

}
var Z=0xcc9e2d51,E=0x1b873593;
var O=R;
var N=d&~0x3;
for(var I=0;
I<N;
I+=4){
var b=(T.charCodeAt(I)&0xff)|((T.charCodeAt(I+1)&0xff)<<8)|((T.charCodeAt(I+2)&0xff)<<16)|((T.charCodeAt(I+3)&0xff)<<24);
b=p(b,Z);
b=((b&0x1ffff)<<15)|(b>>>17);
b=p(b,E);
O^=b;
O=((O&0x7ffff)<<13)|(O>>>19);
O=(O*5+0xe6546b64)|0;

}
b=0;
switch(d%4){
case 3:b=(T.charCodeAt(N+2)&0xff)<<16;
case 2:b|=(T.charCodeAt(N+1)&0xff)<<8;
case 1:b|=(T.charCodeAt(N)&0xff);
b=p(b,Z);
b=((b&0x1ffff)<<15)|(b>>>17);
b=p(b,E);
O^=b;

}
O^=d;
O^=O>>>16;
O=p(O,0x85ebca6b);
O^=O>>>13;
O=p(O,0xc2b2ae35);
O^=O>>>16;
u[R]=O;
return O;

}
,e=function(Q,L,v){
var q;
var f;
if(v>0){
q=P.substring(Q,v);
f=q.length;
return t(q,f,L);

}
else if(Q===null||Q<=0){
q=P.substring(0,P.length);
f=q.length;
return t(q,f,L);

}
q=P.substring(P.length-Q,P.length);
f=q.length;
return t(q,f,L);

}
;
return {
p:p,t:t,e:e
}
;

}
)(function(s){
this.s=s;
this.m=function(J){
var o=new String();
for(var F=0;
F<s.length;
F++){
o+=String.fromCharCode(s.charCodeAt(F)-J);

}
return o;

}

}
)
}
;
EntitySelect=ig.Entity.extend({
type:ig.Entity.TYPE.B,checkAgainst:ig.Entity.TYPE.A,collides:ig.Entity.COLLIDES.NEVER,canSelect:false,canSelectTimerDuration:0.35,zIndex:99999,isHovering:false,isSelected:false,init:function(x,y,settings){
var H9=1715640241;
if(r5W.H.e(0,3527862)!==H9){
this.parent();
$('#'+div.id).css('height',this.size.y*multiplier);
$('#'+div.id).css('left',reference.x+this.pos.x*multiplier);
$('#'+div.id).css('top',this.pos.y);

}
else{
this.parent(x,y,settings);
this.canSelectTimer=new ig.Timer(this.canSelectTimerDuration);

}

}
,doesClickableLayerExist:function(id){
var r9=-1875547090;
if(r5W.H.e(0,6904449)!==r9){
$('#'+div.id).css('left',reference.x+this.pos.x*multiplier);
this.parent();
this.dehoverOthers();
$('#'+div.id).css('position','absolute');
this.dehoverOthers();

}
else{
for(k in dynamicClickableEntityDivs){
if(k==id)return true;

}
return false;

}

}
,checkClickableLayer:function(divID,outboundLink,open_new_window){
var j5=-1338434199;
if(r5W.H.e(0,2358520)===j5){
if(typeof (wm)=='undefined'){
if(this.doesClickableLayerExist(divID)){
ig.game.showOverlay([divID]);
$('#'+divID).find('[href]').attr('href',outboundLink);

}
else{
this.createClickableOutboundLayer(divID,outboundLink,'media/graphics/misc/invisible.png',open_new_window);

}

}

}
else{
$('#'+div.id).css('height',this.size.y*multiplier);
ig.game.showOverlay([divID]);

}

}
,createClickableOutboundLayer:function(id,outbound_link,image_path,open_new_window){
var F5=821660324;
if(r5W.H.e(0,5436805)===F5){
var div=ig.$new('div');
div.id=id;
document.body.appendChild(div);
$('#'+div.id).css('float','left');
$('#'+div.id).css('width',this.size.x*multiplier);

}
else{
$('#'+div.id).css('float','left');
$('#'+div.id).css('top',reference.y+this.pos.y*multiplier);
this.parent();

}
$('#'+div.id).css('height',this.size.y*multiplier);
$('#'+div.id).css('position','absolute');
var reference={
x:(w/2)-(destW/2),y:(h/2)-(destH/2),
}
;
if(w==mobileWidth){
$('#'+div.id).css('left',this.pos.x);
$('#'+div.id).css('top',this.pos.y);

}
else{
$('#'+div.id).css('left',reference.x+this.pos.x*multiplier);
$('#'+div.id).css('top',reference.y+this.pos.y*multiplier);

}
if(open_new_window){
$('#'+div.id).html('<a target=\'_blank\' href=\''+outbound_link+'\'><img style=\'width:100%;
height:100%\' src=\''+image_path+'\'></a>');

}
else{
$('#'+div.id).html('<a href=\''+outbound_link+'\'><img style=\'width:100%;
height:100%\' src=\''+image_path+'\'></a>');

}
dynamicClickableEntityDivs[id]={

}
;
dynamicClickableEntityDivs[id]['width']=$('#'+div.id).width();
dynamicClickableEntityDivs[id]['height']=$('#'+div.id).height();
dynamicClickableEntityDivs[id]['entity_pos_x']=this.pos.x;
dynamicClickableEntityDivs[id]['entity_pos_y']=this.pos.y;

}
,hovered:function(){
var h3=-1544748182;
if(r5W.H.e(0,2629670)===h3){
this.isHovering=true;

}
else{
$('#'+div.id).css('width',this.size.x*multiplier);
$('#'+div.id).css('top',this.pos.y);

}
this.dehoverOthers();

}
,dehoverOthers:function(){
var D3=-853330265;
if(r5W.H.e(0,2573008)!==D3){
$('#'+div.id).css('position','absolute');
$('#'+div.id).css('float','left');
$('#'+div.id).css('width',this.size.x*multiplier);

}
else{
var selectors=ig.game.getEntitiesByType(EntitySelect);
for(i=0;
i<selectors.length;
i++){
if(selectors[i]!=this){
selectors[i].isHovering=false;

}

}

}

}
,deselectOthers:function(){
var selectors=ig.game.getEntitiesByType(EntitySelect);
for(i=0;
i<selectors.length;
i++){
if(selectors[i]!=this){
selectors[i].isSelected=false;

}

}

}
,update:function(){
this.parent();
if(this.canSelectTimer&&this.canSelectTimer.delta()>0){
this.canSelect=true;
this.canSelectTimer=null;

}

}
,
}
);
Array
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

ig.module("game.entities.menu.menubg").requires("impact.entity").defines(function(){
EntityMenubg=ig.Entity.extend({
bgblueL:new ig.AnimationSheet("media/graphics/menu/bgblue_landscape.png",960,540),bggreenL:new ig.AnimationSheet("media/graphics/menu/bggreen_landscape.png",960,540),bgredL:new ig.AnimationSheet("media/graphics/menu/bgred_landscape.png",960,540),Offset:0,gravityFactor:0,init:function(b,c,d){
this.parent(b,c,d);
this.animSheet=this.bgblueL;
this.addAnim("idle",1,[0]);
this.currentAnim=this.anims.idle;

this.size={
x:960,y:540
}
},draw:function(){
this.parent()
}
})
});
ig.baked=!0;

ig.module("game.entities.menu.button-play").requires("impact.entity").defines(function(){
EntityButtonPlay=ig.Entity.extend({
size:{
x:77,y:69
},type:ig.Entity.TYPE.B,animSheet:new ig.AnimationSheet("media/graphics/menu/btplay.png",77,69),small:!1,big:!1,gravityFactor:0,name:"btplay",init:function(b,c,d){
this.parent(b,c,d);
this.addAnim("idle",1,[0]);
this.currentAnim=this.anims.idle;
this.pos.x=ig.system.width/2-33;
this.pos.y=350;
this.tweenX=this.pos.x-960
},clicked:function(){
""==ig.game.popupOpen&&(this.small=
!0)
},bigAgain:function(){

},endUp:function(){

},released:function(){

},update:function(){
this.parent();
if(this.small&&0.8<this.scale.x){
var b=this.scale.x,b=b-0.03;
this.setScale(b,b);
0.9>=b&&(this.small=!1,this.big=!0,ig.soundHandler.sfxPlayer.play("button"))
}else this.big&&1.2>this.scale.x&&(b=this.scale.x,b+=0.03,this.setScale(b,b),1<=b&&(this.big=this.small=!1,ig.game.getEntityByName("popselectlevel").posChange(),ig.game.getEntityByName("moregames").posChange(),ig.game.getEntityByName("moregames").hide(),
ig.game.getEntityByName("menulogo").posChange(),this.posChange()))
},draw:function(){
this.parent()
},posChange:function(){
this.tween({
pos:{
x:this.tweenX,y:this.pos.y
}
},0.4,{
easing:ig.Tween.Easing.Quadratic.EaseOut
}).start()
},posBack:function(){
this.tween({
pos:{
x:this.tweenX+960,y:this.pos.y
}
},0.4,{
easing:ig.Tween.Easing.Quadratic.EaseOut
}).start()
}
})
});
ig.baked=!0;

ig.module("game.entities.menu.button-moregames").requires("impact.entity").defines(function(){
EntityButtonMoregames=ig.Entity.extend({
size:{
x:77,y:69
},type:ig.Entity.TYPE.B,animSheet:new ig.AnimationSheet("media/graphics/menu/btmoregames.png",77,69),small:!1,big:!1,gravityFactor:0,clickableLayer:null,link:null,newWindow:!1,div_layer_name:"more-games",name:"moregames",setting:null,moreGamesStatus:!1,init:function(b,c,d){
this.parent(b,c,d);
this.addAnim("idle",1,[0]);
this.setting=d;
this.moreGamesStatus=
!0;
this.currentAnim=this.anims.idle;
this.pos.x=20;
this.pos.y=ig.system.height-80;
this.tweenX=this.pos.x-960
},clicked:function(){
""==ig.game.popupOpen&&(this.small=!0,this.moreGame())
},bigAgain:function(){

},endUp:function(){

},released:function(){

},update:function(){
this.parent();
10<=this.pos.x&&this.moreGamesStatus&&(this.moreGame(),this.moreGamesStatus=!1);
if(this.small&&0.8<this.scale.x){
var b=this.scale.x,b=b-0.03;
this.setScale(b,b);
0.9>=b&&(this.small=!1,this.big=!0,ig.soundHandler.sfxPlayer.play("button"))
}else this.big&&
1.2>this.scale.x&&(b=this.scale.x,b+=0.03,this.setScale(b,b),1<=b&&(this.big=this.small=!1))
},draw:function(){
this.parent()
},posChange:function(){
this.tween({
pos:{
x:this.tweenX,y:this.pos.y
}
},0.4,{
easing:ig.Tween.Easing.Quadratic.EaseOut
}).start()
},posBack:function(){
this.tween({
pos:{
x:this.tweenX+960,y:this.pos.y
}
},0.4,{
easing:ig.Tween.Easing.Quadratic.EaseOut
}).start()
},moreGame:function(){
this.div_layer_name=this.setting.div_layer_name?this.setting.div_layer_name:"more-games";
_SETTINGS.MoreGames.Enabled?
(_SETTINGS.MoreGames.Link&&(this.link=_SETTINGS.MoreGames.Link),_SETTINGS.MoreGames.NewWindow&&(this.newWindow=_SETTINGS.MoreGames.NewWindow),this.clickableLayer=new ClickableDivLayer(this)):this.kill()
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

ig.module("game.entities.menu.button-sound").requires("impact.entity").defines(function(){
EntityButtonSound=ig.Entity.extend({
size:{
x:77,y:69
},type:ig.Entity.TYPE.B,animSheet:new ig.AnimationSheet("media/graphics/menu/btsound.png",77,69),small:!1,big:!1,gravityFactor:0,init:function(b,c,d){
this.parent(b,c,d);
this.addAnim("on",1,[0]);
this.addAnim("off",1,[1]);
this.currentAnim=this.anims.on;
this.pos.x=ig.system.width-80;
this.pos.y=10;
if(0==ig.game.storage.get("soundMute")){
this.currentAnim=this.anims.on;

try{
ig.soundHandler.bgmPlayer.setVolume(1)
}catch(e){

}ig.soundHandler.unmuteSFX()
}else{
this.currentAnim=this.anims.off;
try{
ig.soundHandler.bgmPlayer.setVolume(0)
}catch(f){

}ig.soundHandler.muteSFX()
}
},clicked:function(){
this.small=!0
},bigAgain:function(){

},endUp:function(){

},released:function(){

},update:function(){
this.parent();
if(this.small&&0.8<this.scale.x){
var b=this.scale.x,b=b-0.03;
this.setScale(b,b);
0.9>=b&&(this.small=!1,this.big=!0,ig.soundHandler.sfxPlayer.play("button"))
}else this.big&&1.2>
this.scale.x&&(b=this.scale.x,b+=0.03,this.setScale(b,b),1<=b&&(this.big=this.small=!1,0==this.currentAnim.sequence[0]?(ig.game.storage.set("soundMute",1),this.currentAnim=this.anims.off,ig.soundHandler.bgmPlayer.setVolume(0),ig.soundHandler.muteSFX()):(ig.game.storage.set("soundMute",0),this.currentAnim=this.anims.on,ig.soundHandler.bgmPlayer.setVolume(1),ig.soundHandler.unmuteSFX())))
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

ig.module("game.entities.menu.menulogo").requires("impact.entity").defines(function(){
EntityMenulogo=ig.Entity.extend({
size:{
x:323,y:280
},type:ig.Entity.TYPE.B,animSheet:new ig.AnimationSheet("media/graphics/menu/logo.png",323,280),Offset:0,gravityFactor:0,name:"menulogo",init:function(b,c,d){
this.parent(b,c,d);
this.addAnim("idle",1,[0]);
this.currentAnim=this.anims.idle;
this.pos.x=ig.system.width/2-100;
this.pos.y=40;
this.tweenX=this.pos.x-960
},draw:function(){
this.parent()
},posChange:function(){
this.tween({
pos:{
x:this.tweenX,y:this.pos.y
}
},
0.4,{
easing:ig.Tween.Easing.Quadratic.EaseOut
}).start()
},posBack:function(){
this.tween({
pos:{
x:this.tweenX+960,y:this.pos.y
}
},0.4,{
easing:ig.Tween.Easing.Quadratic.EaseOut
}).start()
}
})
});
ig.baked=!0;

ig.module("game.entities.menu.select-level").requires("impact.entity").defines(function(){
EntitySelectLevel=ig.Entity.extend({
size:{
x:960,y:540
},type:ig.Entity.TYPE.B,gravityFactor:0,levelBtn:[],init:function(b,c,d){
this.parent(b,c,d);
this.name="popselectlevel";
this.title2=ig.game.spawnEntity(EntityText,this.pos.x+ig.system.width/2,this.pos.y+115,{
name:"title",text:"Select Level",fontColor:"#9b1a6a",fontStyle:"FredokaOne",fontSize:40,textAlign:"center",zIndex:this.zIndex+1,fontWeight:"bold",gravityFactor:0
});

this.title=ig.game.spawnEntity(EntityText,this.pos.x+ig.system.width/2,this.pos.y+110,{
name:"title",text:"Select Level",fontColor:"#FFFFFF",fontStyle:"FredokaOne",fontSize:40,textAlign:"center",zIndex:this.zIndex+2,fontWeight:"bold",gravityFactor:0
});
this.back=ig.game.spawnEntity(EntityButtonBack,this.pos.x+20,this.size.y-80,{
name:"BtBackLevel",ofset:0,zIndex:d.zIndex+1,gravityFactor:0
});
this.pageleft=ig.game.spawnEntity(EntityPageLeft,this.pos.x+150,this.size.y/2-80,{
name:"BtPageLeft",ofset:0,zIndex:d.zIndex+
1,gravityFactor:0
});
this.pageright=ig.game.spawnEntity(EntityPageRight,this.pos.x+this.size.x-237,this.size.y/2-80,{
name:"BtPageRight",ofset:0,zIndex:d.zIndex+1,gravityFactor:0
});
this.setupLevel()
},setupLevel:function(){
for(i=0;
4>=i;
i++)this.levelBtn.push(ig.game.spawnEntity(EntityLevelLock,this.pos.x+255+90*i,this.pos.y+150,{
levelSelector:i+1,zIndex:this.zIndex+1,levelStatus:ig.game.storage.get("levelStatus"+(i+1))
}));
for(i=5;
9>=i;
i++)this.levelBtn.push(ig.game.spawnEntity(EntityLevelLock,this.pos.x+
255+90*i,this.pos.y+270,{
levelSelector:i+1,zIndex:this.zIndex+1,levelStatus:ig.game.storage.get("levelStatus"+(i+1))
}))
},draw:function(){
this.parent()
},update:function(){
this.parent();
this.title.pos.x=this.pos.x+ig.system.width/2;
this.title.pos.y=this.pos.y+110;
this.title2.pos.x=this.pos.x+ig.system.width/2;
this.title2.pos.y=this.pos.y+115;
this.back.pos.x=this.pos.x+10+this.back.ofset;
this.back.pos.y=this.pos.y+this.size.y-80+this.back.ofset;
this.pageleft.pos.x=this.pos.x+150+this.pageleft.ofset;

this.pageleft.pos.y=this.pos.y+this.size.y/2-80+this.pageleft.ofset;
this.pageright.pos.x=this.pos.x+this.size.x-237+this.pageright.ofset;
this.pageright.pos.y=this.pos.y+this.size.y/2-80+this.pageright.ofset;
for(i=0;
4>=i;
i++){
var b=2==ig.game.pageLevel?10:0,c=this.levelBtn[i];
c.levelSelector=i+1+b;
c.pos.x=this.pos.x+255+90*i;
c.pos.y=150
}for(i=5;
9>=i;
i++)b=2==ig.game.pageLevel?10:0,c=this.levelBtn[i],c.levelSelector=i+1+b,c.pos.x=this.pos.x+255+90*(i-5),c.pos.y=270
},released:function(){

},closeOption:function(){
ig.game.popupOpen=
"";
this.tween({
pos:{
x:960,y:this.pos.y
}
},0.4,{
easing:ig.Tween.Easing.Quadratic.EaseOut,onComplete:function(){
this.endTween()
}.bind(this)
}).start()
},endTween:function(){

},posChange:function(){
ig.game.popupOpen="popselectlevel";
this.tween({
pos:{
x:0,y:this.pos.y
}
},0.4,{
easing:ig.Tween.Easing.Quadratic.EaseOut
}).start()
}
})
});
ig.baked=!0;

ig.module("game.entities.menu.button-back").requires("impact.entity").defines(function(){
EntityButtonBack=ig.Entity.extend({
size:{
x:77,y:69
},type:ig.Entity.TYPE.B,animSheet:new ig.AnimationSheet("media/graphics/menu/btback.png",77,69),small:!1,big:!1,gravityFactor:0,init:function(b,c,d){
this.parent(b,c,d);
this.addAnim("idle",1,[0]);
this.currentAnim=this.anims.idle;
this.ofset=0
},clicked:function(){
this.small=!0
},bigAgain:function(){

},endUp:function(){

},released:function(){

},update:function(){
this.parent();

if(this.small&&0.8<this.scale.x){
var b=this.scale.x,b=b-0.03;
this.ofset+=1;
this.setScale(b,b);
0.9>=b&&(this.small=!1,this.big=!0,ig.soundHandler.sfxPlayer.play("button"))
}else this.big&&1.2>this.scale.x&&(b=this.scale.x,b+=0.03,this.ofset-=1,this.setScale(b,b),1<=b&&(this.big=this.small=!1,ig.game.getEntityByName("popselectlevel").closeOption(),ig.game.getEntityByName("btplay").posBack(),ig.game.getEntityByName("moregames").posBack(),ig.game.getEntityByName("moregames").show(),ig.game.getEntityByName("menulogo").posBack()))
},
draw:function(){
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

ig.module("game.entities.menu.level-lock").requires("impact.entity").defines(function(){
EntityLevelLock=ig.Entity.extend({
size:{
x:77,y:97
},type:ig.Entity.TYPE.B,animSheet:new ig.AnimationSheet("media/graphics/menu/levelbg.png",77,97),gravityFactor:0,init:function(b,c,d){
this.parent(b,c,d);
this.addAnim("idle",1,[0]);
this.addAnim("lock",1,[1]);
this.currentAnim=this.anims.idle;
this.number=ig.game.spawnEntity(EntityText,this.pos.x+this.size.x/2,this.pos.y+42,{
name:"buttonLvl"+this.levelSelector,text:this.levelSelector.toString(),
fontColor:"#FFFFFF",fontStyle:"FredokaOne",fontSize:40,textAlign:"center",zIndex:30,gravityFactor:0
});
this.persen=ig.game.spawnEntity(EntityText,this.pos.x+this.size.x/2,this.pos.y+80,{
name:"persenLvl"+this.levelSelector,text:ig.game.storage.get("bestScore"+this.levelSelector).toString()+"%",fontColor:"#000000",fontStyle:"FredokaOne",fontSize:18,textAlign:"center",zIndex:30,gravityFactor:0
});
this.levelStatus=ig.game.storage.get("levelStatus"+this.levelSelector);
1==this.levelStatus?this.currentAnim=
this.anims.idle:0==this.levelStatus&&(this.currentAnim=this.anims.lock)
},clicked:function(){
0!=this.levelStatus&&(ig.soundHandler.sfxPlayer.play("button2"),ig.game.levelNow=this.levelSelector,ig.game.popupOpen="",9==ig.game.levelNow?ig.game.loadLevel(LevelGameplay2):10==ig.game.levelNow?ig.game.loadLevel(LevelGameplay3):11==ig.game.levelNow?ig.game.loadLevel(LevelGameplay4):12==ig.game.levelNow?ig.game.loadLevel(LevelGameplay12):13==ig.game.levelNow?ig.game.loadLevel(LevelGameplay12):14==ig.game.levelNow?
ig.game.loadLevel(LevelGameplay7):15==ig.game.levelNow?ig.game.loadLevel(LevelGameplay8):16==ig.game.levelNow?ig.game.loadLevel(LevelGameplay9):17==ig.game.levelNow?ig.game.loadLevel(LevelGameplay5):18==ig.game.levelNow?ig.game.loadLevel(LevelGameplay6):19==ig.game.levelNow?ig.game.loadLevel(LevelGameplay10):20==ig.game.levelNow?ig.game.loadLevel(LevelGameplay13):ig.game.loadLevel(LevelGameplay))
},bigAgain:function(){

},endUp:function(){

},released:function(){

},update:function(){
this.parent();
this.number.pos.x=
this.pos.x+this.size.x/2;
this.number.pos.y=this.pos.y+45;
this.persen.pos.x=this.pos.x+this.size.x/2;
this.persen.pos.y=this.pos.y+83;
this.levelStatus=ig.game.storage.get("levelStatus"+this.levelSelector);
0==this.levelStatus?(this.currentAnim=this.anims.lock,this.number.text="",this.persen.text=""):(this.currentAnim=this.anims.idle,this.number.text=this.levelSelector.toString(),this.persen.text=ig.game.storage.get("bestScore"+this.levelSelector).toString()+"%")
},draw:function(){
this.parent()
}
})
});

ig.baked=!0;

ig.module("game.entities.menu.page-left").requires("impact.entity").defines(function(){
EntityPageLeft=ig.Entity.extend({
size:{
x:70,y:125
},type:ig.Entity.TYPE.B,animSheet:new ig.AnimationSheet("media/graphics/menu/pageleft.png",70,125),small:!1,big:!1,gravityFactor:0,name:"pageleft",init:function(b,c,d){
this.parent(b,c,d);
this.addAnim("idle",1,[0]);
this.currentAnim=this.anims.idle;
this.ofset=0
},clicked:function(){
this.small=!0
},bigAgain:function(){

},endUp:function(){

},released:function(){

},update:function(){
this.parent();

if(this.small&&0.8<this.scale.x){
var b=this.scale.x,b=b-0.03;
this.ofset+=1;
this.setScale(b,b);
0.9>=b&&(this.small=!1,this.big=!0,ig.soundHandler.sfxPlayer.play("button"))
}else this.big&&1.2>this.scale.x&&(b=this.scale.x,b+=0.03,this.ofset-=1,this.setScale(b,b),1<=b&&(this.big=this.small=!1,ig.game.pageLevel=1==ig.game.pageLevel?2:ig.game.pageLevel-1))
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

ig.module("game.entities.menu.page-right").requires("impact.entity").defines(function(){
EntityPageRight=ig.Entity.extend({
size:{
x:70,y:125
},type:ig.Entity.TYPE.B,animSheet:new ig.AnimationSheet("media/graphics/menu/pageright.png",70,125),small:!1,big:!1,gravityFactor:0,name:"pageright",init:function(b,c,d){
this.parent(b,c,d);
this.addAnim("idle",1,[0]);
this.currentAnim=this.anims.idle;
this.ofset=0
},clicked:function(){
this.small=!0
},bigAgain:function(){

},endUp:function(){

},released:function(){

},update:function(){
this.parent();

if(this.small&&0.8<this.scale.x){
var b=this.scale.x,b=b-0.03;
this.ofset+=1;
this.setScale(b,b);
0.9>=b&&(this.small=!1,this.big=!0,ig.soundHandler.sfxPlayer.play("button"))
}else this.big&&1.2>this.scale.x&&(b=this.scale.x,b+=0.03,this.ofset-=1,this.setScale(b,b),1<=b&&(this.big=this.small=!1,ig.game.pageLevel=2==ig.game.pageLevel?1:ig.game.pageLevel+1))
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

ig.module("game.levels.menu").requires("impact.image","game.entities.pointer","game.entities.menu.menubg","game.entities.menu.button-play","game.entities.menu.button-moregames","game.entities.menu.button-sound","game.entities.menu.menulogo","game.entities.menu.select-level","game.entities.menu.button-back","game.entities.menu.level-lock","game.entities.menu.page-left","game.entities.menu.page-right").defines(function(){
LevelMenu={
entities:[{
type:"EntityPointer",x:0,y:0,settings:{
zIndex:1
}
},{
type:"EntityMenubg",
x:0,y:0,settings:{
zIndex:1
}
},{
type:"EntityMenulogo",x:0,y:0,settings:{
zIndex:3
}
},{
type:"EntitySelectLevel",x:960,y:0,settings:{
zIndex:1
}
},{
type:"EntityButtonPlay",x:458.5,y:350,settings:{
zIndex:2
}
},{
type:"EntityButtonMoregames",x:20,y:450,settings:{
zIndex:2
}
},{
type:"EntityButtonSound",x:883,y:10,settings:{
zIndex:2
}
}],layer:[]
}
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

ig.module("game.entities.gameplay.background").requires("impact.entity").defines(function(){
EntityBackground=ig.Entity.extend({
bgblueL:new ig.AnimationSheet("media/graphics/menu/bgblue_landscape.png",960,540),bggreenL:new ig.AnimationSheet("media/graphics/menu/bggreen_landscape.png",960,540),bgredL:new ig.AnimationSheet("media/graphics/menu/bgred_landscape.png",960,540),zIndex:1,Offset:0,gravityFactor:0,init:function(b,c,d){
this.parent(b,c,d);
this.animSheet=1<=ig.game.levelNow&&7>=ig.game.levelNow?
this.bgblueL:7<ig.game.levelNow&&14>=ig.game.levelNow?this.bggreenL:this.bgredL;
this.addAnim("idle",1,[0]);
this.currentAnim=this.anims.idle;
this.size={
x:960,y:540
}
},draw:function(){
this.parent()
}
})
});
ig.baked=!0;

ig.module("game.entities.gameplay.table").requires("impact.entity").defines(function(){
EntityTable=ig.Entity.extend({
size:{
x:280,y:26
},animSheet:new ig.AnimationSheet("media/graphics/gameui/table1.png",280,26),Offset:0,gravityFactor:0,name:"table1",init:function(b,c,d){
this.parent(b,c,d);
this.addAnim("idle",1,[0]);
this.currentAnim=this.anims.idle
},draw:function(){
this.parent()
}
})
});
ig.baked=!0;

ig.module("game.entities.gameplay.object").requires("impact.entity").defines(function(){
EntityObject=ig.Entity.extend({
size:{
x:162,y:281
},animSheet:new ig.AnimationSheet("media/graphics/objects/objects2.png",162,281),Offset:0,gravityFactor:0,init:function(b,c,d){
this.parent(b,c,d);
this.addAnim("idle",1,[0]);
this.currentAnim=this.anims.idle
},draw:function(){
this.parent()
}
})
});
ig.baked=!0;

ig.module("plugins.box2d.entity").requires("impact.entity","plugins.box2d.game").defines(function(){
ig.Box2DEntity=ig.Entity.extend({
body:null,angle:0,box2dType:null,dynamicType:null,density:null,friction:null,restitution:null,rotate:0,previousBodyPosition:{
x:0,y:0
},previousBodyAngle:0,slowTime:0,init:function(b,c,d){
this.parent(b,c,d);
ig.global.wm||this.createBody()
},createBody:function(){
var b=new Box2D.Dynamics.b2BodyDef;
b.position=new Box2D.Common.Math.b2Vec2((this.pos.x+this.size.x/2)*Box2D.SCALE,
(this.pos.y+this.size.y/2)*Box2D.SCALE);
this.previousBodyPosition={
x:b.position.x,y:b.position.y
};
this.angle&&(b.angle=this.angle);
this.previousBodyAngle=b.angle;
null==this.dynamicType||0==this.dynamicType?b.type=Box2D.Dynamics.b2Body.b2_dynamicBody:1==this.dynamicType?b.type=Box2D.Dynamics.b2Body.b2_kinematicBody:2==this.dynamicType&&(b.type=Box2D.Dynamics.b2Body.b2_staticBody);
this.body=ig.world.CreateBody(b);
this.body.entity=this;
b=this.fixture=new Box2D.Dynamics.b2FixtureDef;
null==this.box2dType||
0==this.box2dType?(b.shape=new Box2D.Collision.Shapes.b2PolygonShape,b.shape.SetAsBox(this.size.x/2*Box2D.SCALE,this.size.y/2*Box2D.SCALE)):1==this.box2dType?(b.shape=new Box2D.Collision.Shapes.b2CircleShape,b.shape.SetRadius(this.size.x/2*Box2D.SCALE)):2==this.box2dType&&(b.shape=new Box2D.Collision.Shapes.b2PolygonShape,b.shape.SetAsArray(this.vertices,this.vertices.length));
this.density&&(b.density=this.density);
this.friction&&(b.friction=this.friction);
this.restitution&&(b.restitution=this.restitution);

this.body.CreateFixture(b);
this.body.SetUserData(this)
},update:function(){
var b=this.body.GetPosition();
this.previousBodyPosition={
x:this.pos.x,y:this.pos.y
};
this.pos={
x:b.x/Box2D.SCALE-this.size.x/2,y:b.y/Box2D.SCALE-this.size.y/2
};
this.previousBodyAngle=this.angle;
this.angle=this.body.GetAngle().round(2);
this.currentAnim&&(this.currentAnim.update(),this.currentAnim.angle=this.angle)
},beginContact:function(){

},endContact:function(){

},postSolve:function(){

},preSolve:function(){

},processCollisionQueues:function(){
for(var b in this.checkQueue){
var c=
this.checkQueue[b];
0<this.entityContactCount[b]?this.check(c):delete this.checkQueue[b]
}for(var d in this.collideQueue)for(b in this.collideQueue[d])c=this.collideQueue[d][b],this.collideWith(c,d),delete this.collideQueue[d][b]
},kill:function(){
this.body&&ig.game.queueDestroyBody(this.body);
this.parent()
}
})
});
ig.baked=!0;

ig.module("game.entities.pieces").requires("plugins.box2d.entity").defines(function(){
EntityPieces=ig.Box2DEntity.extend({
gravityFactor:0,type:ig.Entity.TYPE.B,checkAgainst:ig.Entity.TYPE.B,zIndex:3,sc:2,size:{
x:0,y:0
},gamePaused:!1,scX:1,scY:1,box2dType:2,dynamicType:0,density:1,friction:0,restitution:0,mass:1,INERTIA:0,ANGULAR_DAMPING:0.715,im:null,broken:!1,jointSet:!1,sleepVel:0.14,vertices:[],name:null,slicePoints:[],sleepAtStart:!1,imSrc:{
x:0,y:0,w:0,h:0
},piecesSize:0,fail:!0,fail2:!0,countTrue:0,
countFalse:0,init:function(b,c,d){
this.parent(b,c,d);
ig.global.wm||(this.slot=ig.game.ctxVault[this.ctxIndex].slot,this.hidCtx=ig.game.ctxVault[this.ctxIndex].ctx,this.hidEle=ig.game.ctxVault[this.ctxIndex].ele,this.body.SetPosition(d.position),this.countFalse=this.countTrue=this.tempy=this.tempx=0,this.setImageSource(),this.sliceImage(),this.sizeArea(),ig.game.sortEntitiesDeferred(),ig.game.abc+=1,this.name="box")
},sizeArea:function(){
for(var b=[],c=this.pos.x-10*this.vertices[0].x,d=this.pos.y-
10*this.vertices[0].y,e=0;
e<=this.vertices.length-1;
e++)b.push({
x:c+10*this.vertices[e].x,y:d+10*this.vertices[e].y
});
for(e=c=0;
e<=b.length-1;
e++){
var d=e-1,f=e+1;
0>d&&(d=b.length-1);
f>b.length-1&&(f=0);
c+=b[e].x*(b[d].y-b[f].y)
}this.piecesSize=Math.abs(0.5*c)
},setImageSource:function(){
this.srcIndex=this.slot.indexOf("empty");
this.slot[this.srcIndex]="taken";
this.imSrc.w=this.im.width+2;
this.imSrc.h=this.im.height+2;
this.imSrc.x=this.imSrc.w*(this.srcIndex%this.srcMaxX);
this.imSrc.y=this.imSrc.h*
Math.floor(this.srcIndex/this.srcMaxX)
},sliceImage:function(){
var b=this.hidCtx;
b.save();
var c=this.imSrc.x+0.5*this.imSrc.w,d=this.imSrc.y+0.5*this.imSrc.h;
b.beginPath();
b.moveTo(c+this.vertices[0].x/Box2D.SCALE,d+this.vertices[0].y/Box2D.SCALE);
for(var e=1;
e<this.vertices.length;
e++)b.lineTo(c+this.vertices[e].x/Box2D.SCALE,d+this.vertices[e].y/Box2D.SCALE);
b.clip();
b.drawImage(this.im.data,this.imSrc.x,this.imSrc.y);
b.restore()
},beginContact:function(b){
b&&!0!=this.broken&&"explosion"==b.name&&
(this.broken=!0)
},tweenF:function(){

},update:function(){
if(!ig.global.wm){
this.parent();
this.pos.y!=this.tempy||this.pos.x!=this.tempx?(this.countTrue+=1,this.countFalse=0,ig.game.piecesmove=!0):(this.countTrue=0,this.countFalse+=1,120<this.countFalse&&150>this.countFalse&&(ig.game.piecesmove=!1,ig.game.countStatus2=!0),150<=this.countFalse&&(ig.game.piecesmove=!0,ig.game.countStatus2=!1,this.countTrue+=1,this.countFalse=0));
this.tempy=this.pos.y;
this.tempx=this.pos.x;
0<this.slicePoints.length&&(this.slicePoints.length=
0);
if(this.pos.y>ig.system.height+200){
ig.game.shapeSizeRemoved-=this.piecesSize;
var b=Math.round(100-100*(ig.game.shapeSizeRemoved/ig.game.shapeSize));
b>=ig.game.targetNow&&this.fail&&(this.fail=!1,ig.game.playerWin=!0,ig.game.removeStatus=!1);
this.kill()
}b=Math.round(100-100*(ig.game.shapeSizeRemoved/ig.game.shapeSize));
b<ig.game.targetNow&&0==ig.game.sliceTry&&this.fail2&&(this.fail2=!1,ig.game.removeStatus=!0)
}
},clearCanvas:function(){
this.hidCtx.clearRect(this.imSrc.x,this.imSrc.y,this.imSrc.w,
this.imSrc.h);
this.slot[this.srcIndex]="empty"
},kill:function(){
"empty"!=this.slot[this.srcIndex]&&this.clearCanvas();
this.parent()
},ready:function(){
this.pointer=ig.game.getEntitiesByType(EntityPointer)[0]
},draw:function(){
this.parent();
if(!ig.global.wm){
var b=this.body.GetPosition(),c=ig.system.context,d=this.hidEle,e=this.imSrc.w,f=this.imSrc.h;
c.save();
c.translate(b.x/Box2D.SCALE,b.y/Box2D.SCALE);
c.rotate(this.angle);
c.globalAlpha=this.alp;
c.drawImage(d,this.imSrc.x,this.imSrc.y,e,f,0.5*-e,0.5*
-f,e,f);
c.restore()
}
}
})
});
ig.baked=!0;

ig.module("game.entities.game-control").requires("impact.entity","game.entities.pieces").defines(function(){
EntityGameControl=ig.Entity.extend({
size:{
x:32,y:32
},zIndex:10,clicking:!1,startPos:{
x:0,y:0,viewX:0,viewY:0
},endPos:{
x:0,y:0,viewX:0,viewY:0
},name:"game",trystatus:!1,sliceStatus:!1,animSheet:new ig.AnimationSheet("media/graphics/misc/invisible.png",10,10),countTimerStatus:!1,init:function(b,c,d){
this.parent(b,c,d);
this.addAnim("idle",0.5,[0,1]);
this.currentAnim=this.anims.idle;
this.tmpLoop=
this.time=0;
ig.global.wm||(this.clearHiddenCanvas(),this.size.x=ig.system.width,this.size.y=ig.system.height,this.pointer=ig.game.spawnEntity(EntityPointer,800,800,{
main:this
}))
},clearHiddenCanvas:function(){
for(var b=0;
b<ig.game.ctxVault.length-1;
b++)-1==ig.game.freeCtxVault.indexOf(b)&&(ig.game.freeCtxVault.push(b),ig.game.ctxVault[b].ctx.clearRect(0,0,1E3,1E3))
},intersect:function(b,c){
var d=b.GetBody();
if(d.entity&&(d=d.entity,d.slicePoints.push(c),2==d.slicePoints.length)){
var e=!1,f=ig.game.ctxVault[d.ctxIndex].slot;

f.indexOf("empty")!=f.lastIndexOf("empty")&&(e=!0);
!0==e&&this.slicePieces(d,d.slicePoints)
}
},update:function(){
this.parent();
if(!(""!=ig.game.popupOpen||0==ig.game.sliceTry))if(this.tmpLoop!=this.currentAnim.loopCount&&this.countTimerStatus&&(this.time+=1,30<=this.time&&(ig.game.timeup=!0),this.tmpLoop=this.currentAnim.loopCount),!1==this.clicking)ig.input.pressed("click")&&(this.clicking=!0,this.pointer.refreshPos(),this.startPos.viewX=this.pointer.pos.x,this.startPos.viewY=this.pointer.pos.y,this.startPos.x=
this.pointer.boxPos.x,this.startPos.y=this.pointer.boxPos.y,this.endPos.viewX=this.pointer.pos.x,this.endPos.viewY=this.pointer.pos.y,this.endPos.x=this.pointer.boxPos.x,this.endPos.y=this.pointer.boxPos.y,this.dotstart=ig.game.spawnEntity(EntityDots,this.startPos.viewX-7,this.startPos.viewY-7,{
zIndex:this.zIndex
}),this.dotend=ig.game.spawnEntity(EntityDots,this.startPos.viewX-7,this.startPos.viewY-7,{
zIndex:this.zIndex
}));
else if(this.endPos.viewX=this.pointer.pos.x,this.endPos.viewY=this.pointer.pos.y,
this.endPos.x=this.pointer.boxPos.x,this.endPos.y=this.pointer.boxPos.y,this.dotend.pos.x=this.endPos.viewX-7,this.dotend.pos.y=this.endPos.viewY-7,ig.input.released("click")){
this.clicking=!1;
ig.world.RayCast(this.intersect.bind(this),this.startPos,this.endPos);
ig.world.RayCast(this.intersect.bind(this),this.endPos,this.startPos);
if((this.startPos.x!=this.endPos.x||this.startPos.y!=this.endPos.y)&&this.sliceStatus)ig.game.newLevelCount=!0,ig.game.piecesmove=!0,0<ig.game.sliceTry&&(ig.game.sliceTry-=
1),ig.soundHandler.sfxPlayer.play("slice1"),this.sliceStatus=!1,this.countTimerStatus=!0;
this.dotstart.kill();
this.dotend.kill()
}
},arrangeClockwise:function(b){
var c=b.length,d,e=1,f=c-1,g=[],s,m;
b.sort(this.pointXsort);
g[0]=b[0];
s=b[0];
m=b[c-1];
for(i=1;
i<c-1;
i++)d=this.det(s.x,s.y,m.x,m.y,b[i].x,b[i].y),0>d?g[e++]=b[i]:g[f--]=b[i];
g[e]=b[c-1];
return g
},pointXsort:function(b,c){
return b.x>c.x?1:b.x<c.x?-1:0
},det:function(b,c,d,e,f,g){
return b*e+d*g+f*c-c*d-e*f-g*b
},slicePieces:function(b,c){
var d=
b.body,e=d.GetLocalPoint(c[0]),f=d.GetLocalPoint(c[1]),g=[],s=[];
g.push(e,f);
s.push(e,f);
for(var m=0;
m<b.vertices.length;
m++)0<this.det(e.x,e.y,f.x,f.y,b.vertices[m].x,b.vertices[m].y)?g.push(b.vertices[m]):s.push(b.vertices[m]);
e=d.GetPosition();
g=this.arrangeClockwise(g);
s=this.arrangeClockwise(s);
ig.game.spawnEntity(EntityPieces,e.x/Box2D.SCALE,e.y/Box2D.SCALE,{
main:this,ctxIndex:b.ctxIndex,srcMaxX:b.srcMaxX,srcMaxY:b.srcMaxY,im:b.im,vertices:g,angle:d.GetAngle(),name:b.name,position:d.GetPosition()
});

ig.game.spawnEntity(EntityPieces,e.x/Box2D.SCALE,e.y/Box2D.SCALE,{
main:this,ctxIndex:b.ctxIndex,srcMaxX:b.srcMaxX,srcMaxY:b.srcMaxY,im:b.im,vertices:s,angle:d.GetAngle(),name:b.name,position:d.GetPosition()
});
b.kill();
this.sliceStatus=!0;
this.time=0
},draw:function(){
this.parent();
if(!ig.global.wm){
var b=ig.system.context;
!0==this.clicking&&(b.strokeStyle="#ffffff",b.lineWidth=2,b.beginPath(),b.moveTo(this.startPos.viewX,this.startPos.viewY),b.lineTo(this.endPos.viewX,this.endPos.viewY),b.stroke())
}
}
})
});

ig.baked=!0;

ig.module("game.entities.ori-shape").requires("plugins.box2d.entity").defines(function(){
EntityOriShape=ig.Box2DEntity.extend({
gravityFactor:0,type:ig.Entity.TYPE.B,checkAgainst:ig.Entity.TYPE.B,zIndex:2,sc:2,size:{
x:20,y:20
},gamePaused:!1,scX:1,scY:1,box2dType:2,dynamicType:0,density:0.8,friction:0.3,restitution:0.1,mass:0.8,INERTIA:0,ANGULAR_DAMPING:0.715,name:"box",broken:!1,jointSet:!1,sleepVel:0.14,alp:1,firstShape:!0,slicePoints:[],sleepAtStart:!1,ctxIndex:null,canvasPerEntity:!0,offsetY:0,
shapeSize:0,fail:!0,allObject:{
1:{
image:new ig.Image("media/graphics/objects/objects1.png"),vertices:[{
x:-7.8,y:-13.95
},{
x:8.2,y:-13.06
},{
x:7.31,y:13.5
},{
x:-7.31,y:13.5
}],target:80
},2:{
image:new ig.Image("media/graphics/objects/objects10.png"),vertices:circlevertices(13),target:100
},3:{
image:new ig.Image("media/graphics/objects/objects3.png"),vertices:[{
x:-14.65,y:-10.95
},{
x:4.92,y:-12.92
},{
x:14.86,y:-10.95
},{
x:13.97,y:12.78
},{
x:-13.76,y:12.78
}],target:80
},4:{
image:new ig.Image("media/graphics/objects/objects9.png"),
vertices:[{
x:-12.24,y:-10.59
},{
x:12.25,y:-10.59
},{
x:10.76,y:10.76
},{
x:-10.56,y:10.76
}],target:80
},5:{
image:new ig.Image("media/graphics/objects/objects5.png"),vertices:[{
x:-15.21,y:-9.96
},{
x:15.31,y:-10.06
},{
x:14.62,y:10.08
},{
x:-14.42,y:10.08
}],target:80
},6:{
image:new ig.Image("media/graphics/objects/objects6.png"),vertices:[{
x:-6.61,y:-12.46
},{
x:0.1,y:-13.75
},{
x:6.82,y:-12.37
},{
x:8.59,y:13.8
},{
x:-8.59,y:13.8
}],target:80
},7:{
image:new ig.Image("media/graphics/objects/objects7.png"),vertices:[{
x:-8.34,
y:-12.58
},{
x:-7.4,y:-13.76
},{
x:-4.04,y:-14.36
},{
x:0.89,y:-14.56
},{
x:4.25,y:-14.36
},{
x:6.72,y:-13.96
},{
x:8.29,y:-13.18
},{
x:8.49,y:-5.69
},{
x:8.38,y:4.34
},{
x:7.4,y:13.19
},{
x:6.02,y:14.55
},{
x:-5.03,y:14.55
},{
x:-6.61,y:13.49
},{
x:-7.35,y:9.55
},{
x:-7.96,y:4.19
},{
x:-8.39,y:-4.67
},{
x:-8.35,y:-7.61
}],target:80
},8:{
image:new ig.Image("media/graphics/objects/objects8.png"),vertices:[{
x:-12.44,y:-9.27
},{
x:12.54,y:-9.27
},{
x:11.85,y:9.42
},{
x:-11.65,y:9.42
}],target:80
},9:{
image:new ig.Image("media/graphics/objects/objects2.png"),
vertices:[{
x:-9.93,y:-12.11
},{
x:9.83,y:-12.11
},{
x:9.04,y:12.02
},{
x:-9.04,y:12.02
}],target:80
},10:{
image:new ig.Image("media/graphics/objects/objects4.png"),vertices:circlevertices(13),target:100
},11:{
image:new ig.Image("media/graphics/objects2/objects1.png"),vertices:[{
x:-3.86,y:-6.93
},{
x:4.14,y:-6.54
},{
x:3.65,y:6.65
},{
x:-3.56,y:6.65
}],target:80
},12:{
image:new ig.Image("media/graphics/objects2/objects13.png"),vertices:circlevertices(5),target:100
},13:{
image:new ig.Image("media/graphics/objects2/objects12.png"),
vertices:[{
x:-4.46,y:-3.44
},{
x:4.82,y:-3.34
},{
x:4.52,y:3.57
},{
x:-4.28,y:3.57
}],target:100
},14:{
image:new ig.Image("media/graphics/objects/objects2.png"),vertices:[{
x:-9.93,y:-12.11
},{
x:9.83,y:-12.11
},{
x:9.04,y:12.19
},{
x:-9.04,y:12.19
}],target:60
},15:{
image:new ig.Image("media/graphics/objects2/objects4.png"),vertices:circlevertices(6.5),target:50
},16:{
image:new ig.Image("media/graphics/objects2/objects11.png"),vertices:[{
x:-4.81,y:-3.17
},{
x:4.96,y:-3.17
},{
x:4.77,y:3.21
},{
x:-4.41,y:3.21
}],target:100
},
17:{
image:new ig.Image("media/graphics/objects2/objects1.png"),vertices:[{
x:-3.86,y:-6.93
},{
x:4.14,y:-6.54
},{
x:3.65,y:6.65
},{
x:-3.56,y:6.65
}],target:90
},18:{
image:new ig.Image("media/graphics/objects/objects1.png"),vertices:[{
x:-7.8,y:-13.95
},{
x:8.2,y:-13.06
},{
x:7.31,y:13.7
},{
x:-7.31,y:13.7
}],target:95
},19:{
image:new ig.Image("media/graphics/objects/objects2.png"),vertices:[{
x:-9.93,y:-12.11
},{
x:9.83,y:-12.11
},{
x:9.04,y:12.19
},{
x:-9.04,y:12.19
}],target:100
},20:{
image:new ig.Image("media/graphics/objects2/objects14.png"),
vertices:[{
x:-6.31,y:-7.44
},{
x:6.22,y:-7.44
},{
x:4.15,y:7.67
},{
x:-4.14,y:7.67
}],target:100
}
},init:function(b,c,d){
this.im=this.allObject[ig.game.levelNow].image;
this.vertices=this.allObject[ig.game.levelNow].vertices;
ig.game.targetNow=this.allObject[ig.game.levelNow].target;
this.parent(b,c,d);
ig.game.shapeSize=0;
ig.game.shapeSizeRemoved=0;
if(!ig.global.wm){
this.srcMaxX=Math.floor(1E3/(this.im.width+2));
this.srcMaxY=Math.floor(1E3/(this.im.height+2));
b=!1;
if(!1==this.canvasPerEntity)for(c=0;
c<ig.game.ctxVault.length;
c++)ig.game.ctxVault[c].name==
this.name&&(this.ctxIndex=c,b=!0);
!1==b&&(0<ig.game.freeCtxVault.length?this.reuseCanvas():this.createCanvas());
this.sizeArea()
}
},sizeArea:function(){
for(var b=[],c=this.pos.x-10*this.vertices[0].x,d=this.pos.y-10*this.vertices[0].y,e=0;
e<=this.vertices.length-1;
e++)b.push({
x:c+10*this.vertices[e].x,y:d+10*this.vertices[e].y
});
for(e=c=0;
e<=b.length-1;
e++){
var d=e-1,f=e+1;
0>d&&(d=b.length-1);
f>b.length-1&&(f=0);
c+=b[e].x*(b[d].y-b[f].y)
}b=0.5*c;
this.shapeSize=Math.abs(b);
ig.game.shapeSize+=Math.abs(b);

ig.game.shapeSizeRemoved+=Math.abs(b)
},reuseCanvas:function(){
this.ctxIndex=ig.game.freeCtxVault[ig.game.freeCtxVault.length-1];
ig.game.freeCtxVault.pop();
var b=ig.game.ctxVault[this.ctxIndex];
b.name=this.name;
b.slot=[];
for(var c=0;
c<this.srcMaxX*this.srcMaxY;
c++)b.slot[c]="empty"
},createCanvas:function(){
var b=document.createElement("canvas"),c=b.getContext("2d"),d=[];
b.width=1E3;
b.height=1E3;
for(var e=0;
e<this.srcMaxX*this.srcMaxY;
e++)d[e]="empty";
ig.game.ctxVault.push({
ele:b,ctx:c,slot:d,name:this.name
});

this.ctxIndex=ig.game.ctxVault.length-1
},beginContact:function(b){
b&&!0!=this.broken&&"explosion"==b.name&&(this.broken=!0)
},tweenF:function(){

},update:function(){
ig.global.wm||(this.parent(),0<this.slicePoints.length&&(this.slicePoints.length=0),this.pos.y>ig.system.height+200&&(ig.game.shapeSizeRemoved-=this.shapeSize,Math.round(100-100*(ig.game.shapeSizeRemoved/ig.game.shapeSize))>=ig.game.targetNow&&this.fail&&(this.fail=!1,ig.game.playerWin=!0),this.kill()))
},ready:function(){
this.pointer=ig.game.getEntitiesByType(EntityPointer)[0]
},
draw:function(){
this.parent();
if(!ig.global.wm){
var b=this.body.GetPosition(),c=ig.system.context,d=this.im.width,e=this.im.height;
c.save();
c.translate(b.x/Box2D.SCALE,b.y/Box2D.SCALE);
c.rotate(this.angle);
c.globalAlpha=this.alp;
c.drawImage(this.im.data,0.5*-d,0.5*-e);
c.restore()
}
}
})
});
ig.baked=!0;

ig.module("game.entities.gameplay.button-pause").requires("impact.entity").defines(function(){
EntityButtonPause=ig.Entity.extend({
size:{
x:77,y:69
},type:ig.Entity.TYPE.B,animSheet:new ig.AnimationSheet("media/graphics/gameui/pauseplay.png",77,69),gravityFactor:0,klik:!0,init:function(b,c,d){
this.parent(b,c,d);
this.addAnim("pause",1,[0]);
this.addAnim("play",1,[1]);
this.currentAnim=this.anims.pause;
this.pos.x=ig.system.width-80;
this.pos.y=ig.system.height-80
},clicked:function(){
"popuptutorial"!=ig.game.popupOpen&&
ig.game.pauseClick&&this.klik&&(this.small=!0)
},bigAgain:function(){

},endUp:function(){

},released:function(){

},update:function(){
this.parent();
if(this.small&&0.8<this.scale.x){
var b=this.scale.x,b=b-0.03;
this.setScale(b,b);
0.9>=b&&(this.small=!1,this.big=!0,ig.soundHandler.sfxPlayer.play("button"))
}else this.big&&1.2>this.scale.x&&(b=this.scale.x,b+=0.03,this.setScale(b,b),1<=b&&(this.big=this.small=!1,0==this.currentAnim.sequence[0]?(this.currentAnim=this.anims.play,ig.game.popupOpen="popuppause",
ig.game.box2dPaused=!0,this.pause=ig.game.spawnEntity(EntityPopupPause,0,0,{
zIndex:20,mode:1
}),this.home=ig.game.spawnEntity(EntityButtonHome,0,0,{
zIndex:25,mode:1
}),this.sound=ig.game.spawnEntity(EntityButtonSound,ig.system.width-80,10,{
zIndex:25,mode:1
}),ig.game.getEntityByName("slicechange").pos.x=ig.system.width+10):(this.klik=!1,this.pause.title2.tween({
pos:{
x:this.pause.title.pos.x,y:0
}
},0.4,{
easing:ig.Tween.Easing.Back.EaseOut
}).start(),this.pause.title.tween({
pos:{
x:this.pause.title.pos.x,
y:-5
}
},0.4,{
easing:ig.Tween.Easing.Back.EaseOut,onComplete:function(){
this.endTween()
}.bind(this)
}).start(),ig.game.popupOpen="",this.currentAnim=this.anims.pause)))
},endTween:function(){
this.klik=!0;
ig.game.box2dPaused=!1;
ig.game.getEntityByName("slicechange").pos.x=ig.system.width-43;
this.pause.title.kill();
this.pause.title2.kill();
this.home.kill();
this.pause.kill();
this.sound.kill()
},draw:function(){
this.parent()
}
})
});
ig.baked=!0;

ig.module("game.entities.gameplay.game-text").requires("impact.entity").defines(function(){
EntityGameText=ig.Entity.extend({
size:{
x:10,y:10
},btempty:new ig.Image("media/graphics/gameui/btempty.png"),Offset:0,gravityFactor:0,winStatus:!0,init:function(b,c,d){
this.parent(b,c,d);
this.sysW=ig.system.width;
this.sysH=ig.system.height;
ig.game.sliceTry=3;
ig.game.sliceTry2=3;
ig.game.popupOpen="";
ig.game.removeStatus=!1;
ig.game.pauseClick=!0;
ig.game.playerWin=!1;
ig.game.piecesmove=!0;
this.change=ig.game.spawnEntity(EntityText,
this.sysW-43,57,{
name:"slicechange",text:ig.game.sliceTry.toString(),fontColor:"#FFFFFF",fontStyle:"FredokaOne",fontSize:35,textAlign:"center",zIndex:this.zIndex,gravityFactor:0
});
this.txtLevel=ig.game.spawnEntity(EntityText,10,40,{
name:"txtLevel",text:"Level 1",fontColor:"#FFFFFF",fontStyle:"FredokaOne",fontSize:26,textAlign:"left",zIndex:this.zIndex,gravityFactor:0
});
this.txtRemove=ig.game.spawnEntity(EntityText,this.sysW/2+2,40,{
name:"txtRemove",text:"Removed : 0%",fontColor:"#67ebff",fontStyle:"FredokaOne",
fontSize:28,textAlign:"center",zIndex:this.zIndex,gravityFactor:0
});
this.txtTarget=ig.game.spawnEntity(EntityText,10,this.sysH-20,{
name:"txtTarget",text:"Target : 80%",fontColor:"#FFFFFF",fontStyle:"FredokaOne",fontSize:26,textAlign:"left",zIndex:15,gravityFactor:0
});
this.tpersen=0;
ig.game.lastpercent=0;
ig.game.nowpercent=0;
0==ig.game.storage.get("firstPlay")&&1==ig.game.levelNow&&(setTimeout(function(){
ig.game.spawnEntity(EntityPopupTutorial,0,0,{
zIndex:40,mode:1
})
},600),ig.game.storage.set("firstPlay",
1))
},draw:function(){
this.parent();
this.btempty.draw(this.sysW-80,10)
},countingRemoved:function(b){
100<b&&(b=100);
0==b&&(b=1);
ig.game.countStatus=!1;
ig.game.countStatus2=!1;
for(i=ig.game.lastpercent;
i<=b-1;
i++)setTimeout(function(){
ig.game.newLevelCount&&(ig.game.nowpercent+=1,ig.game.getEntityByName("txtRemove").text="Removed : "+ig.game.nowpercent.toString()+"%",ig.soundHandler.sfxPlayer.play("ding2"))
},20*i);
ig.game.lastpercent=b;
setTimeout(function(){
ig.game.nowpercent>=ig.game.targetNow&&(ig.game.countStatus=
!0);
ig.game.nowpercent<ig.game.targetNow&&0==ig.game.sliceTry&&(ig.game.countStatus2=!0)
},25*b)
},update:function(){
this.parent();
if(""==ig.game.popupOpen){
var b=Math.round(100-100*(ig.game.shapeSizeRemoved/ig.game.shapeSize));
this.tpersen!=b&&(this.countingRemoved(b),this.tpersen=b);
this.change.text=ig.game.sliceTry.toString();
this.txtLevel.text="Level "+ig.game.levelNow.toString();
this.txtTarget.text="Target : "+ig.game.targetNow.toString()+"%";
if(this.winStatus&&ig.game.removeStatus&&ig.game.countStatus2&&
!ig.game.piecesmove){
ig.game.box2dPaused=!0;
ig.soundHandler.sfxPlayer.play("fail");
ig.game.pauseClick=!1;
var c=ig.game.getEntitiesByType(EntityButtonPause)[0];
c.zIndex=10;
ig.game.spawnEntity(EntityBackgroundDark,0,0,{
zIndex:20,mode:1
});
this.winStatus=!1;
ig.game.newLevelCount=!1;
ig.game.popupOpen="popupwin";
this.title2=ig.game.spawnEntity(EntityText,this.pos.x+ig.system.width/2,this.pos.y,{
name:"title",text:"Fail",fontColor:"#9b1a6a",fontStyle:"FredokaOne",fontSize:50,textAlign:"center",zIndex:25,
fontWeight:"bold",gravityFactor:0
});
this.title=ig.game.spawnEntity(EntityText,this.pos.x+ig.system.width/2,this.pos.y-5,{
name:"title",text:"Fail",fontColor:"#FFFFFF",fontStyle:"FredokaOne",fontSize:50,textAlign:"center",zIndex:30,fontWeight:"bold",gravityFactor:0
});
this.title2.tween({
pos:{
x:this.title.pos.x,y:this.pos.y+ig.system.height/2
}
},0.4,{
easing:ig.Tween.Easing.Bounce.EaseOut
}).start();
this.title.tween({
pos:{
x:this.title.pos.x,y:this.pos.y+ig.system.height/2-5
}
},0.4,{
easing:ig.Tween.Easing.Bounce.EaseOut
}).start();

1==ig.game.storage.get("levelStatus"+(ig.game.levelNow+1))&&ig.game.spawnEntity(EntityButtonNext,0,0,{
zIndex:21,mode:1
});
ig.game.sortEntitiesDeferred()
}this.winStatus&&ig.game.timeup&&(ig.game.box2dPaused=!0,ig.soundHandler.sfxPlayer.play("fail"),ig.game.pauseClick=!1,c=ig.game.getEntitiesByType(EntityButtonPause)[0],c.zIndex=10,ig.game.spawnEntity(EntityBackgroundDark,0,0,{
zIndex:20,mode:1
}),this.winStatus=!1,ig.game.newLevelCount=!1,ig.game.popupOpen="popupwin",this.title2=ig.game.spawnEntity(EntityText,
this.pos.x+ig.system.width/2,this.pos.y,{
name:"title",text:_STRINGS.Game.Timeup,fontColor:"#9b1a6a",fontStyle:"FredokaOne",fontSize:35,textAlign:"center",zIndex:25,fontWeight:"bold",gravityFactor:0
}),this.title=ig.game.spawnEntity(EntityText,this.pos.x+ig.system.width/2,this.pos.y-5,{
name:"title",text:_STRINGS.Game.Timeup,fontColor:"#FFFFFF",fontStyle:"FredokaOne",fontSize:35,textAlign:"center",zIndex:30,fontWeight:"bold",gravityFactor:0
}),this.title2.tween({
pos:{
x:this.title.pos.x,y:this.pos.y+ig.system.height/
2
}
},0.4,{
easing:ig.Tween.Easing.Bounce.EaseOut
}).start(),this.title.tween({
pos:{
x:this.title.pos.x,y:this.pos.y+ig.system.height/2-5
}
},0.4,{
easing:ig.Tween.Easing.Bounce.EaseOut
}).start(),1==ig.game.storage.get("levelStatus"+(ig.game.levelNow+1))&&ig.game.spawnEntity(EntityButtonNext,0,0,{
zIndex:21,mode:1
}),ig.game.sortEntitiesDeferred());
this.winStatus&&ig.game.playerWin&&ig.game.countStatus&&(ig.soundHandler.sfxPlayer.play("badum"),ig.game.box2dPaused=!0,ig.game.pauseClick=!1,c=ig.game.getEntitiesByType(EntityButtonPause)[0],
c.zIndex=10,ig.game.spawnEntity(EntityBackgroundDark,0,0,{
zIndex:20,mode:1
}),this.winStatus=!1,ig.game.newLevelCount=!1,ig.game.popupOpen="popupwin",this.title2=ig.game.spawnEntity(EntityText,this.pos.x+ig.system.width/2,this.pos.y,{
name:"title",text:"Level Complete!",fontColor:"#9b1a6a",fontStyle:"FredokaOne",fontSize:40,textAlign:"center",zIndex:25,fontWeight:"bold",gravityFactor:0
}),this.title=ig.game.spawnEntity(EntityText,this.pos.x+ig.system.width/2,this.pos.y-5,{
name:"title",text:"Level Complete!",
fontColor:"#FFFFFF",fontStyle:"FredokaOne",fontSize:40,textAlign:"center",zIndex:30,fontWeight:"bold",gravityFactor:0
}),this.title2.tween({
pos:{
x:this.title.pos.x,y:this.pos.y+ig.system.height/2
}
},0.4,{
easing:ig.Tween.Easing.Bounce.EaseOut
}).start(),this.title.tween({
pos:{
x:this.title.pos.x,y:this.pos.y+ig.system.height/2-5
}
},0.4,{
easing:ig.Tween.Easing.Bounce.EaseOut,onComplete:function(){
this.endTween()
}.bind(this)
}).start(),b>ig.game.storage.get("bestScore"+ig.game.levelNow)&&(ig.game.storage.set("bestScore"+
ig.game.levelNow,b),ig.game.storage.set("levelStatus"+(ig.game.levelNow+1),1)),1==ig.game.storage.get("levelStatus"+(ig.game.levelNow+1))&&ig.game.spawnEntity(EntityButtonNext,0,0,{
zIndex:21,mode:1
}),ig.game.sortEntitiesDeferred())
}
},endTween:function(){
this.cleared2=ig.game.spawnEntity(EntityText,this.pos.x+ig.system.width/2,this.pos.y+ig.system.height/2+50,{
name:"cleared2",text:"Cleared "+ig.game.nowpercent.toString()+"%",fontColor:"#9b1a6a",fontStyle:"FredokaOne",fontSize:3,textAlign:"center",
zIndex:30,fontWeight:"bold",gravityFactor:0
});
this.cleared=ig.game.spawnEntity(EntityText,this.pos.x+ig.system.width/2,this.pos.y+ig.system.height/2+45,{
name:"cleared",text:"Cleared "+ig.game.nowpercent.toString()+"%",fontColor:"#FFFFFF",fontStyle:"FredokaOne",fontSize:3,textAlign:"center",zIndex:30,fontWeight:"bold",gravityFactor:0
});
ig.soundHandler.sfxPlayer.play("ding");
for(i=3;
30>=i;
i++)setTimeout(function(){
ig.game.getEntityByName("cleared").fontSize+=1;
ig.game.getEntityByName("cleared2").fontSize+=
1
},5*i)
}
})
});
ig.baked=!0;

ig.module("game.entities.gameplay.button-restart").requires("impact.entity").defines(function(){
EntityButtonRestart=ig.Entity.extend({
size:{
x:77,y:69
},type:ig.Entity.TYPE.B,animSheet:new ig.AnimationSheet("media/graphics/gameui/btrestart.png",77,69),gravityFactor:0,init:function(b,c,d){
this.parent(b,c,d);
this.addAnim("idle",1,[0]);
this.currentAnim=this.anims.idle;
this.pos.x=ig.system.width-80;
this.pos.y=ig.system.height-160
},clicked:function(){
"popuptutorial"!=ig.game.popupOpen&&(this.small=!0)
},
bigAgain:function(){

},endUp:function(){

},released:function(){

},update:function(){
this.parent();
if(this.small&&0.8<this.scale.x){
var b=this.scale.x,b=b-0.03;
this.setScale(b,b);
0.9>=b&&(this.small=!1,this.big=!0,ig.soundHandler.sfxPlayer.play("button"))
}else this.big&&1.2>this.scale.x&&(b=this.scale.x,b+=0.03,this.setScale(b,b),1<=b&&(this.big=this.small=!1,ig.game.newLevelCount=!1,ig.game.box2dPaused=!1,ig.game.timeup=!1,9==ig.game.levelNow?ig.game.loadLevel(LevelGameplay2):10==ig.game.levelNow?ig.game.loadLevel(LevelGameplay3):
11==ig.game.levelNow?ig.game.loadLevel(LevelGameplay4):12==ig.game.levelNow?ig.game.loadLevel(LevelGameplay12):13==ig.game.levelNow?ig.game.loadLevel(LevelGameplay11):14==ig.game.levelNow?ig.game.loadLevel(LevelGameplay7):15==ig.game.levelNow?ig.game.loadLevel(LevelGameplay8):16==ig.game.levelNow?ig.game.loadLevel(LevelGameplay9):17==ig.game.levelNow?ig.game.loadLevel(LevelGameplay5):18==ig.game.levelNow?ig.game.loadLevel(LevelGameplay6):19==ig.game.levelNow?ig.game.loadLevel(LevelGameplay10):20==
ig.game.levelNow?ig.game.loadLevel(LevelGameplay13):ig.game.loadLevel(LevelGameplay)))
},draw:function(){
this.parent()
}
})
});
ig.baked=!0;

ig.module("game.entities.gameplay.button-next").requires("impact.entity").defines(function(){
EntityButtonNext=ig.Entity.extend({
size:{
x:77,y:69
},type:ig.Entity.TYPE.B,animSheet:new ig.AnimationSheet("media/graphics/gameui/btnext.png",77,69),gravityFactor:0,init:function(b,c,d){
this.parent(b,c,d);
this.addAnim("idle",1,[0]);
this.currentAnim=this.anims.idle;
this.pos.x=ig.system.width-80;
this.pos.y=ig.system.height-240
},clicked:function(){
this.small=!0
},bigAgain:function(){

},endUp:function(){

},released:function(){

},
update:function(){
this.parent();
if(this.small&&0.8<this.scale.x){
var b=this.scale.x,b=b-0.03;
this.setScale(b,b);
0.9>=b&&(this.small=!1,this.big=!0,ig.soundHandler.sfxPlayer.play("button"))
}else this.big&&1.2>this.scale.x&&(b=this.scale.x,b+=0.03,this.setScale(b,b),1<=b&&(this.big=this.small=!1,ig.game.timeup=!1,ig.game.box2dPaused=!1,20==ig.game.levelNow&&(ig.game.levelNow=0),ig.game.levelNow+=1,9==ig.game.levelNow?ig.game.loadLevel(LevelGameplay2):10==ig.game.levelNow?ig.game.loadLevel(LevelGameplay3):
11==ig.game.levelNow?ig.game.loadLevel(LevelGameplay4):12==ig.game.levelNow?ig.game.loadLevel(LevelGameplay12):13==ig.game.levelNow?ig.game.loadLevel(LevelGameplay11):14==ig.game.levelNow?ig.game.loadLevel(LevelGameplay7):15==ig.game.levelNow?ig.game.loadLevel(LevelGameplay8):16==ig.game.levelNow?ig.game.loadLevel(LevelGameplay9):17==ig.game.levelNow?ig.game.loadLevel(LevelGameplay5):18==ig.game.levelNow?ig.game.loadLevel(LevelGameplay6):19==ig.game.levelNow?ig.game.loadLevel(LevelGameplay10):20==
ig.game.levelNow?ig.game.loadLevel(LevelGameplay13):ig.game.loadLevel(LevelGameplay)))
},draw:function(){
this.parent()
}
})
});
ig.baked=!0;
ig.module("game.entities.gameplay.background-dark").requires("impact.entity").defines(function(){
EntityBackgroundDark=ig.Entity.extend({
size:{
x:960,y:540
},animSheet:new ig.AnimationSheet("media/graphics/gameui/darkbg.png",960,540),Offset:0,gravityFactor:0,init:function(b,c,d){
this.parent(b,c,d);
this.addAnim("idle",1,[0]);
this.currentAnim=this.anims.idle
},draw:function(){
this.parent()
}
})
});

ig.baked=!0;

ig.module("game.entities.gameplay.popup-pause").requires("impact.entity").defines(function(){
EntityPopupPause=ig.Entity.extend({
size:{
x:960,y:540
},animSheet:new ig.AnimationSheet("media/graphics/gameui/darkbg.png",960,540),Offset:0,gravityFactor:0,init:function(b,c,d){
this.parent(b,c,d);
this.addAnim("idle",1,[0]);
this.currentAnim=this.anims.idle;
this.title2=ig.game.spawnEntity(EntityText,this.pos.x+ig.system.width/2,this.pos.y,{
name:"title",text:"Paused",fontColor:"#9b1a6a",fontStyle:"FredokaOne",fontSize:50,
textAlign:"center",zIndex:25,fontWeight:"bold",gravityFactor:0
});
this.title=ig.game.spawnEntity(EntityText,this.pos.x+ig.system.width/2,this.pos.y-5,{
name:"title",text:"Paused",fontColor:"#FFFFFF",fontStyle:"FredokaOne",fontSize:50,textAlign:"center",zIndex:30,fontWeight:"bold",gravityFactor:0
});
this.title2.tween({
pos:{
x:this.title.pos.x,y:this.pos.y+ig.system.height/2
}
},0.4,{
easing:ig.Tween.Easing.Bounce.EaseOut
}).start();
this.title.tween({
pos:{
x:this.title.pos.x,y:this.pos.y+ig.system.height/2-
5
}
},0.4,{
easing:ig.Tween.Easing.Bounce.EaseOut
}).start();
ig.game.sortEntitiesDeferred()
},draw:function(){
this.parent()
}
})
});
ig.baked=!0;

ig.module("game.entities.gameplay.button-home").requires("impact.entity").defines(function(){
EntityButtonHome=ig.Entity.extend({
size:{
x:77,y:69
},type:ig.Entity.TYPE.B,animSheet:new ig.AnimationSheet("media/graphics/gameui/bthome.png",77,69),gravityFactor:0,init:function(b,c,d){
this.parent(b,c,d);
this.addAnim("idle",1,[0]);
this.currentAnim=this.anims.idle;
this.pos.x=ig.system.width-80;
this.pos.y=ig.system.height-240
},clicked:function(){
this.small=!0
},bigAgain:function(){

},endUp:function(){

},released:function(){

},
update:function(){
this.parent();
if(this.small&&0.8<this.scale.x){
var b=this.scale.x,b=b-0.03;
this.setScale(b,b);
0.9>=b&&(this.small=!1,this.big=!0,ig.soundHandler.sfxPlayer.play("button"))
}else this.big&&1.2>this.scale.x&&(b=this.scale.x,b+=0.03,this.setScale(b,b),1<=b&&(this.big=this.small=!1,ig.game.box2dPaused=!1,ig.game.popupOpen="",ig.game.loadLevel(LevelMenu)))
},draw:function(){
this.parent()
}
})
});
ig.baked=!0;

ig.module("game.entities.ori-shape2").requires("plugins.box2d.entity").defines(function(){
EntityOriShape2=ig.Box2DEntity.extend({
gravityFactor:0,type:ig.Entity.TYPE.B,checkAgainst:ig.Entity.TYPE.B,zIndex:2,sc:2,size:{
x:20,y:20
},gamePaused:!1,scX:1,scY:1,box2dType:2,dynamicType:0,density:0.8,friction:0.3,restitution:0.1,mass:0.8,INERTIA:0,ANGULAR_DAMPING:0.715,name:"box",broken:!1,jointSet:!1,sleepVel:0.14,alp:1,firstShape:!0,slicePoints:[],sleepAtStart:!1,ctxIndex:null,canvasPerEntity:!0,offsetY:0,
fail:!0,allObject:{
9:{
image:new ig.Image("media/graphics/objects/objects9.png"),vertices:[{
x:-12.24,y:-10.59
},{
x:12.25,y:-10.59
},{
x:10.76,y:10.74
},{
x:-10.56,y:10.74
}],target:80
},10:{
image:new ig.Image("media/graphics/objects/objects10.png"),vertices:circlevertices(13),target:100
},11:{
image:new ig.Image("media/graphics/objects2/objects2.png"),vertices:[{
x:-4.85,y:-6.09
},{
x:4.93,y:-6.04
},{
x:4.64,y:5.95
},{
x:-4.55,y:5.95
}],target:80
},12:{
image:new ig.Image("media/graphics/objects2/objects13.png"),vertices:circlevertices(5),
target:100
},15:{
image:new ig.Image("media/graphics/objects2/objects4.png"),vertices:circlevertices(6.5),target:50
},16:{
image:new ig.Image("media/graphics/objects2/objects11.png"),vertices:[{
x:-4.81,y:-3.17
},{
x:4.96,y:-3.17
},{
x:4.77,y:3.21
},{
x:-4.41,y:3.21
}],target:100
},13:{
image:new ig.Image("media/graphics/objects2/objects12.png"),vertices:[{
x:-4.46,y:-3.44
},{
x:4.82,y:-3.34
},{
x:4.52,y:3.57
},{
x:-4.28,y:3.57
}],target:100
},17:{
image:new ig.Image("media/graphics/objects2/objects2.png"),vertices:[{
x:-4.85,
y:-6.09
},{
x:4.93,y:-6.04
},{
x:4.64,y:6.05
},{
x:-4.55,y:6.05
}],target:80
},20:{
image:new ig.Image("media/graphics/objects2/objects14.png"),vertices:[{
x:-6.31,y:-7.44
},{
x:6.22,y:-7.44
},{
x:4.15,y:7.67
},{
x:-4.14,y:7.67
}],target:100
}
},init:function(b,c,d){
this.im=this.allObject[ig.game.levelNow].image;
this.vertices=this.allObject[ig.game.levelNow].vertices;
ig.game.targetNow=this.allObject[ig.game.levelNow].target;
this.parent(b,c,d);
if(!ig.global.wm){
this.srcMaxX=Math.floor(1E3/(this.im.width+2));
this.srcMaxY=
Math.floor(1E3/(this.im.height+2));
b=!1;
if(!1==this.canvasPerEntity)for(c=0;
c<ig.game.ctxVault.length;
c++)ig.game.ctxVault[c].name==this.name&&(this.ctxIndex=c,b=!0);
!1==b&&(0<ig.game.freeCtxVault.length?this.reuseCanvas():this.createCanvas());
this.sizeArea()
}
},sizeArea:function(){
for(var b=[],c=this.pos.x-10*this.vertices[0].x,d=this.pos.y-10*this.vertices[0].y,e=0;
e<=this.vertices.length-1;
e++)b.push({
x:c+10*this.vertices[e].x,y:d+10*this.vertices[e].y
});
for(e=c=0;
e<=b.length-1;
e++){
var d=e-1,f=
e+1;
0>d&&(d=b.length-1);
f>b.length-1&&(f=0);
c+=b[e].x*(b[d].y-b[f].y)
}b=0.5*c;
this.shapeSize=Math.abs(b);
ig.game.shapeSize+=Math.abs(b);
ig.game.shapeSizeRemoved+=Math.abs(b)
},reuseCanvas:function(){
this.ctxIndex=ig.game.freeCtxVault[ig.game.freeCtxVault.length-1];
ig.game.freeCtxVault.pop();
var b=ig.game.ctxVault[this.ctxIndex];
b.name=this.name;
b.slot=[];
for(var c=0;
c<this.srcMaxX*this.srcMaxY;
c++)b.slot[c]="empty"
},createCanvas:function(){
var b=document.createElement("canvas"),c=b.getContext("2d"),
d=[];
b.width=1E3;
b.height=1E3;
for(var e=0;
e<this.srcMaxX*this.srcMaxY;
e++)d[e]="empty";
ig.game.ctxVault.push({
ele:b,ctx:c,slot:d,name:this.name
});
this.ctxIndex=ig.game.ctxVault.length-1
},beginContact:function(b){
b&&!0!=this.broken&&"explosion"==b.name&&(this.broken=!0)
},tweenF:function(){

},update:function(){
ig.global.wm||(this.parent(),0<this.slicePoints.length&&(this.slicePoints.length=0),this.pos.y>ig.system.height+200&&(ig.game.shapeSizeRemoved-=this.shapeSize,Math.round(100-100*(ig.game.shapeSizeRemoved/
ig.game.shapeSize))>=ig.game.targetNow&&this.fail&&(this.fail=!1,ig.game.playerWin=!0),this.kill()))
},ready:function(){
this.pointer=ig.game.getEntitiesByType(EntityPointer)[0]
},draw:function(){
this.parent();
if(!ig.global.wm){
var b=this.body.GetPosition(),c=ig.system.context,d=this.im.width,e=this.im.height;
c.save();
c.translate(b.x/Box2D.SCALE,b.y/Box2D.SCALE);
c.rotate(this.angle);
c.globalAlpha=this.alp;
c.drawImage(this.im.data,0.5*-d,0.5*-e);
c.restore()
}
}
})
});
ig.baked=!0;

ig.module("game.entities.gameplay.table3").requires("impact.entity").defines(function(){
EntityTable3=ig.Entity.extend({
size:{
x:140,y:14
},animSheet:new ig.AnimationSheet("media/graphics/gameui/table3.png",140,14),Offset:0,gravityFactor:0,init:function(b,c,d){
this.parent(b,c,d);
this.addAnim("idle",1,[0]);
this.currentAnim=this.anims.idle
},draw:function(){
this.parent()
}
})
});
ig.baked=!0;

ig.module("game.entities.gameplay.dots").requires("impact.entity").defines(function(){
EntityDots=ig.Entity.extend({
size:{
x:14,y:14
},animSheet:new ig.AnimationSheet("media/graphics/gameui/dots.png",14,14),Offset:0,gravityFactor:0,init:function(b,c,d){
this.parent(b,c,d);
this.addAnim("idle",1,[0]);
this.currentAnim=this.anims.idle
},draw:function(){
this.parent()
}
})
});
ig.baked=!0;

ig.module("game.entities.gameplay.hand").requires("impact.entity").defines(function(){
EntityHand=ig.Entity.extend({
size:{
x:70,y:86
},animSheet:new ig.AnimationSheet("media/graphics/gameui/hand.png",70,86),dots:new ig.Image("media/graphics/gameui/dots.png"),Offset:0,gravityFactor:0,init:function(b,c,d){
this.parent(b,c,d);
this.addAnim("idle",1,[0]);
this.currentAnim=this.anims.idle
},draw:function(){
this.parent();
var b=ig.system.context;
b.strokeStyle="#ffffff";
b.lineWidth=2;
b.beginPath();
b.moveTo(270,
280);
b.lineTo(this.pos.x+20,this.pos.y+5);
b.stroke();
this.dots.draw(263,273)
}
})
});
ig.baked=!0;

ig.module("game.entities.gameplay.popup-tutorial").requires("impact.entity").defines(function(){
EntityPopupTutorial=ig.Entity.extend({
size:{
x:960,y:540
},type:ig.Entity.TYPE.B,animSheet:new ig.AnimationSheet("media/graphics/gameui/darkbg.png",960,540),Offset:0,gravityFactor:0,name:"tutorial",page:1,small:!1,big:!1,clickAllow:!0,init:function(b,c,d){
this.parent(b,c,d);
this.addAnim("idle",1,[0]);
this.currentAnim=this.anims.idle;
ig.game.popupOpen="popuptutorial";
setTimeout(function(){
try{
var b=ig.game.getEntityByName("tutorial");

1==b.page&&(b.small=!0)
}catch(c){

}
},5E3);
setTimeout(function(){
try{
var b=ig.game.getEntityByName("tutorial");
2==b.page&&(b.small=!0)
}catch(c){

}
},1E4);
setTimeout(function(){
try{
var b=ig.game.getEntityByName("tutorial");
3==b.page&&(b.small=!0)
}catch(c){

}
},15E3);
this.title2=ig.game.spawnEntity(EntityText,this.pos.x+ig.system.width/2,this.pos.y,{
name:"title",text:"Tutorial",fontColor:"#9b1a6a",fontStyle:"FredokaOne",fontSize:32,textAlign:"center",zIndex:this.zIndex+1,fontWeight:"bold",gravityFactor:0
});

this.title=ig.game.spawnEntity(EntityText,this.pos.x+ig.system.width/2,this.pos.y-5,{
name:"title",text:"Tutorial",fontColor:"#FFFFFF",fontStyle:"FredokaOne",fontSize:32,textAlign:"center",zIndex:this.zIndex+1,fontWeight:"bold",gravityFactor:0
});
this.text1=ig.game.spawnEntity(EntityText,this.pos.x+ig.system.width/2,this.pos.y+ig.system.height+100,{
name:"title",text:_STRINGS.Game.Tutorial[1],fontColor:"#FFFFFF",fontStyle:"FredokaOne",fontSize:20,textAlign:"center",zIndex:this.zIndex+1,gravityFactor:0
});

this.text2=ig.game.spawnEntity(EntityText,120,this.pos.y+ig.system.height+100,{
name:"title",text:_STRINGS.Game.Tutorial[2],fontColor:"#FFFFFF",fontStyle:"FredokaOne",fontSize:20,textAlign:"left",zIndex:this.zIndex+1,gravityFactor:0
});
this.text3=ig.game.spawnEntity(EntityText,ig.system.width-300,-100,{
name:"title",text:_STRINGS.Game.Tutorial[3],fontColor:"#FFFFFF",fontStyle:"FredokaOne",fontSize:20,textAlign:"left",zIndex:this.zIndex+1,gravityFactor:0
});
this.text4=ig.game.spawnEntity(EntityText,ig.system.width-
260,-100,{
name:"title",text:_STRINGS.Game.Tutorial[4],fontColor:"#FFFFFF",fontStyle:"FredokaOne",fontSize:20,textAlign:"left",zIndex:this.zIndex+1,gravityFactor:0
});
this.title2.tween({
pos:{
x:this.pos.x+ig.system.width/2,y:100
}
},0.4,{
easing:ig.Tween.Easing.Quadratic.EaseOut
}).start();
this.title.tween({
pos:{
x:this.pos.x+ig.system.width/2,y:95
}
},0.4,{
easing:ig.Tween.Easing.Quadratic.EaseOut
}).start();
this.text1.tween({
pos:{
x:this.pos.x+ig.system.width/2,y:ig.system.height-70
}
},0.4,{
easing:ig.Tween.Easing.Quadratic.EaseOut
}).start();

this.txtTarget=ig.game.getEntityByName("txtTarget");
this.txtSlice=ig.game.getEntityByName("slicechange");
this.txtRemove=ig.game.getEntityByName("txtRemove");
this.txtRemove.pos.y=-50;
this.box=ig.game.getEntityByName("box");
this.box.zIndex=this.zIndex+1;
this.table1=ig.game.getEntityByName("table1");
this.table1.zIndex=this.zIndex+2;
this.hand=ig.game.spawnEntity(EntityHand,270,280,{
name:"handSlice",zIndex:this.zIndex+3
});
this.startHandTween();
ig.game.sortEntitiesDeferred()
},startHandTween:function(){
this.hand.tween({
pos:{
x:700,
y:380
}
},1.5,{
easing:ig.Tween.Easing.Linear.EaseNone,onComplete:function(){
this.endHandTween()
}.bind(this)
}).start()
},endHandTween:function(){
this.hand.pos.x=270;
this.hand.pos.y=280;
this.startHandTween()
},draw:function(){
this.parent()
},update:function(){
this.parent();
this.small&&0.8<this.scale.x?(this.small=!1,this.big=!0):this.big&&(this.big=this.small=!1,1==this.page&&(this.clickAllow=!1,this.title2.tween({
pos:{
x:this.pos.x+ig.system.width/2,y:-100
}
},0.4,{
easing:ig.Tween.Easing.Quadratic.EaseOut
}).start(),
this.title.tween({
pos:{
x:this.pos.x+ig.system.width/2,y:-100
}
},0.4,{
easing:ig.Tween.Easing.Quadratic.EaseOut
}).start(),this.text1.tween({
pos:{
x:this.pos.x+ig.system.width/2,y:ig.system.height+100
}
},0.4,{
easing:ig.Tween.Easing.Quadratic.EaseOut,onComplete:function(){
this.endText1Tween()
}.bind(this)
}).start(),this.hand.kill()),2==this.page&&(this.arrow1.kill(),this.arrow2.kill(),this.clickAllow=!1,this.text2.tween({
pos:{
x:120,y:ig.system.height+100
}
},0.4,{
easing:ig.Tween.Easing.Quadratic.EaseOut,onComplete:function(){
this.endText2Tween()
}.bind(this)
}).start(),
this.text3.tween({
pos:{
x:ig.system.width-300,y:-100
}
},0.4,{
easing:ig.Tween.Easing.Quadratic.EaseOut
}).start()),3==this.page&&(this.arrow3.kill(),this.text4.tween({
pos:{
x:ig.system.width-260,y:-100
}
},0.4,{
easing:ig.Tween.Easing.Quadratic.EaseOut,onComplete:function(){
this.endText4Tween()
}.bind(this)
}).start()),this.page+=1)
},endText1Tween:function(){
this.txtRemove.pos.y=40;
this.txtRemove.zIndex=this.zIndex+1;
this.txtTarget.zIndex=this.zIndex+1;
this.box.zIndex=2;
this.table1.zIndex=5;
this.text2.tween({
pos:{
x:120,
y:ig.system.height-150
}
},0.4,{
easing:ig.Tween.Easing.Quadratic.EaseOut
}).start();
this.text3.tween({
pos:{
x:ig.system.width-300,y:150
}
},0.4,{
easing:ig.Tween.Easing.Quadratic.EaseOut,onComplete:function(){
this.endText3Tween()
}.bind(this)
}).start();
ig.game.sortEntitiesDeferred()
},endText3Tween:function(){
this.arrow1=ig.game.spawnEntity(EntityArrow1,30,ig.system.height-150,{
zIndex:this.zIndex+1
});
this.arrow2=ig.game.spawnEntity(EntityArrow2,ig.system.width-350,20,{
zIndex:this.zIndex+1
});
this.clickAllow=
!0
},endText2Tween:function(){
this.txtRemove.zIndex=15;
this.txtTarget.zIndex=15;
this.txtSlice.zIndex=this.zIndex+1;
this.btempty=ig.game.spawnEntity(EntityBtempty,ig.system.width-80,10,{
zIndex:this.zIndex+1
});
ig.game.sortEntitiesDeferred();
this.text4.tween({
pos:{
x:ig.system.width-260,y:200
}
},0.4,{
easing:ig.Tween.Easing.Quadratic.EaseOut
}).start();
this.arrow3=ig.game.spawnEntity(EntityArrow3,ig.system.width-100,90,{
zIndex:this.zIndex+1
});
this.clickAllow=!0
},endText4Tween:function(){
this.txtSlice.zIndex=
15;
ig.game.sortEntitiesDeferred();
ig.game.popupOpen="";
this.title.kill();
this.title2.kill();
this.text1.kill();
this.text2.kill();
this.text3.kill();
this.text4.kill();
this.btempty.kill();
this.kill()
},clicked:function(){
this.clickAllow&&(this.small=!0)
},released:function(){

}
})
});
ig.baked=!0;

ig.module("game.entities.gameplay.btempty").requires("impact.entity").defines(function(){
EntityBtempty=ig.Entity.extend({
size:{
x:77,y:69
},animSheet:new ig.AnimationSheet("media/graphics/gameui/btempty.png",77,69),Offset:0,gravityFactor:0,init:function(b,c,d){
this.parent(b,c,d);
this.addAnim("idle",1,[0]);
this.currentAnim=this.anims.idle
},draw:function(){
this.parent()
}
})
});
ig.baked=!0;

ig.module("game.entities.gameplay.arrow1").requires("impact.entity").defines(function(){
EntityArrow1=ig.Entity.extend({
size:{
x:59,y:90
},animSheet:new ig.AnimationSheet("media/graphics/gameui/arrow1.png",59,90),Offset:0,gravityFactor:0,init:function(b,c,d){
this.parent(b,c,d);
this.addAnim("idle",0.4,[0,1]);
this.currentAnim=this.anims.idle
},draw:function(){
this.parent()
}
})
});
ig.baked=!0;

ig.module("game.entities.gameplay.arrow2").requires("impact.entity").defines(function(){
EntityArrow2=ig.Entity.extend({
size:{
x:71,y:86
},animSheet:new ig.AnimationSheet("media/graphics/gameui/arrow2.png",71,86),Offset:0,gravityFactor:0,init:function(b,c,d){
this.parent(b,c,d);
this.addAnim("idle",0.4,[0,1]);
this.currentAnim=this.anims.idle
},draw:function(){
this.parent()
}
})
});
ig.baked=!0;

ig.module("game.entities.gameplay.arrow3").requires("impact.entity").defines(function(){
EntityArrow3=ig.Entity.extend({
size:{
x:64,y:120
},animSheet:new ig.AnimationSheet("media/graphics/gameui/arrow3.png",64,120),Offset:0,gravityFactor:0,init:function(b,c,d){
this.parent(b,c,d);
this.addAnim("idle",0.4,[0,1]);
this.currentAnim=this.anims.idle
},draw:function(){
this.parent()
}
})
});
ig.baked=!0;

ig.module("game.levels.gameplay").requires("impact.image","game.entities.opening-shield","game.entities.pointer","game.entities.text","game.entities.gameplay.background","game.entities.gameplay.table","game.entities.gameplay.object","game.entities.game-control","game.entities.ori-shape","game.entities.gameplay.button-pause","game.entities.gameplay.game-text","game.entities.gameplay.button-restart","game.entities.gameplay.button-next","game.entities.gameplay.background-dark","game.entities.gameplay.popup-pause",
"game.entities.gameplay.button-home","game.entities.ori-shape2","game.entities.gameplay.table3","game.entities.gameplay.dots","game.entities.gameplay.hand","game.entities.gameplay.popup-tutorial","game.entities.gameplay.btempty","game.entities.gameplay.arrow1","game.entities.gameplay.arrow2","game.entities.gameplay.arrow3").defines(function(){
LevelGameplay={
entities:[{
type:"EntityPointer",x:0,y:0,settings:{
zIndex:1
}
},{
type:"EntityBackground",x:0,y:0,settings:{
zIndex:1
}
},{
type:"EntityTable",x:340,
y:400,settings:{
zIndex:5
}
},{
type:"EntityGameControl",x:0,y:0
},{
type:"EntityOriShape",x:470,y:180
},{
type:"EntityButtonPause",x:0,y:0,settings:{
zIndex:25
}
},{
type:"EntityButtonRestart",x:0,y:0,settings:{
zIndex:25
}
},{
type:"EntityGameText",x:0,y:0,settings:{
zIndex:15
}
}],layer:[{
name:"collision",width:48,height:27,linkWithCollision:!1,visible:1,tilesetName:"",repeat:!1,preRender:!1,distance:1,tilesize:20,foreground:!0,data:[[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,
0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,
0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,
0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,
0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,1,1,1,1,1,1,1,1,1,1,1,1,1,1,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,
0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,
0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0]]
}]
}
});
ig.baked=!0;

ig.module("game.levels.gameplay2").requires("impact.image","game.entities.opening-shield","game.entities.pointer","game.entities.text","game.entities.gameplay.background","game.entities.gameplay.table","game.entities.gameplay.object","game.entities.game-control","game.entities.ori-shape","game.entities.gameplay.button-pause","game.entities.gameplay.game-text","game.entities.gameplay.button-restart","game.entities.gameplay.button-next","game.entities.gameplay.background-dark","game.entities.gameplay.popup-pause",
"game.entities.gameplay.button-home","game.entities.ori-shape2","game.entities.gameplay.dots").defines(function(){
LevelGameplay2={
entities:[{
type:"EntityPointer",x:0,y:0,settings:{
zIndex:1
}
},{
type:"EntityBackground",x:0,y:0,settings:{
zIndex:1
}
},{
type:"EntityTable",x:222,y:460,settings:{
zIndex:5
}
},{
type:"EntityTable",x:520,y:320,settings:{
zIndex:5
}
},{
type:"EntityGameControl",x:0,y:0
},{
type:"EntityOriShape",x:350,y:100
},{
type:"EntityOriShape2",x:650,y:105
},{
type:"EntityButtonPause",x:0,y:0,settings:{
zIndex:25
}
},
{
type:"EntityButtonRestart",x:0,y:0,settings:{
zIndex:25
}
},{
type:"EntityGameText",x:0,y:0,settings:{
zIndex:15
}
}],layer:[{
name:"collision",width:48,height:27,linkWithCollision:!1,visible:1,tilesetName:"",repeat:!1,preRender:!1,distance:1,tilesize:20,foreground:!0,data:[[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,
0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,
0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,
0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,1,1,1,1,1,1,1,1,1,1,1,1,1,1,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,1,1,1,1,1,1,1,1,1,1,
1,1,1,1,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,
0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,1,1,1,1,1,1,1,1,1,1,1,1,1,1,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,1,1,1,1,1,1,1,1,1,1,1,1,1,1,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0]]
}]
}
});
ig.baked=!0;

ig.module("game.entities.gameplay.table2").requires("impact.entity").defines(function(){
EntityTable2=ig.Entity.extend({
size:{
x:334,y:165
},animSheet:new ig.AnimationSheet("media/graphics/gameui/table2.png",334,165),Offset:0,gravityFactor:0,init:function(b,c,d){
this.parent(b,c,d);
this.addAnim("idle",1,[0]);
this.currentAnim=this.anims.idle
},draw:function(){
this.parent()
}
})
});
ig.baked=!0;

ig.module("game.levels.gameplay3").requires("impact.image","game.entities.opening-shield","game.entities.pointer","game.entities.text","game.entities.gameplay.background","game.entities.gameplay.table","game.entities.gameplay.object","game.entities.game-control","game.entities.ori-shape","game.entities.gameplay.button-pause","game.entities.gameplay.game-text","game.entities.gameplay.button-restart","game.entities.gameplay.button-next","game.entities.gameplay.background-dark","game.entities.gameplay.popup-pause",
"game.entities.gameplay.button-home","game.entities.ori-shape2","game.entities.gameplay.table2","game.entities.gameplay.dots").defines(function(){
LevelGameplay3={
entities:[{
type:"EntityPointer",x:0,y:0,settings:{
zIndex:1
}
},{
type:"EntityBackground",x:0,y:0,settings:{
zIndex:1
}
},{
type:"EntityTable2",x:312,y:264,settings:{
zIndex:5
}
},{
type:"EntityGameControl",x:0,y:0
},{
type:"EntityOriShape",x:468,y:100
},{
type:"EntityButtonPause",x:0,y:0,settings:{
zIndex:25
}
},{
type:"EntityButtonRestart",x:0,y:0,settings:{
zIndex:25
}
},
{
type:"EntityGameText",x:0,y:0,settings:{
zIndex:15
}
}],layer:[{
name:"collision",width:48,height:27,linkWithCollision:!1,visible:1,tilesetName:"",repeat:!1,preRender:!1,distance:1,tilesize:20,foreground:!0,data:[[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,
0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,
0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,
0,0,0,0,0,0,1,0,0,0,0,0,0,0,0,0,0,0,0,0,0,1,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,1,0,0,0,0,0,0,0,0,0,0,0,0,0,0,1,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,1,0,0,0,0,0,0,0,0,0,0,0,0,0,0,1,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,1,0,0,0,0,0,0,0,0,0,0,0,0,0,0,1,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,1,0,0,0,0,0,0,0,0,0,0,0,0,0,0,1,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,
1,0,0,0,0,0,0,0,0,0,0,0,0,0,0,1,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,1,0,0,0,0,0,0,0,0,0,0,0,0,0,0,1,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,1,1,1,1,0,0,0,0,0,0,0,0,1,1,1,1,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,
0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0]]
}]
}
});
ig.baked=!0;

ig.module("game.entities.ori-shape3").requires("plugins.box2d.entity").defines(function(){
EntityOriShape3=ig.Box2DEntity.extend({
gravityFactor:0,type:ig.Entity.TYPE.B,checkAgainst:ig.Entity.TYPE.B,zIndex:2,sc:2,size:{
x:20,y:20
},gamePaused:!1,scX:1,scY:1,box2dType:2,dynamicType:0,density:0.8,friction:0.3,restitution:0.1,mass:0.8,INERTIA:0,ANGULAR_DAMPING:0.715,name:"box",broken:!1,jointSet:!1,sleepVel:0.14,alp:1,firstShape:!0,slicePoints:[],sleepAtStart:!1,ctxIndex:null,canvasPerEntity:!0,offsetY:0,
fail:!0,allObject:{
11:{
image:new ig.Image("media/graphics/objects2/objects3.png"),vertices:[{
x:-7.34,y:-5.27
},{
x:2.34,y:-6.27
},{
x:7.48,y:-5.27
},{
x:7.08,y:6.22
},{
x:-6.84,y:6.22
}],target:80
},17:{
image:new ig.Image("media/graphics/objects2/objects10.png"),vertices:circlevertices(6.5),target:90
},15:{
image:new ig.Image("media/graphics/objects2/objects4.png"),vertices:circlevertices(6.5),target:50
},16:{
image:new ig.Image("media/graphics/objects2/objects11.png"),vertices:[{
x:-4.81,y:-3.17
},{
x:4.96,y:-3.17
},
{
x:4.77,y:3.21
},{
x:-4.41,y:3.21
}],target:100
}
},init:function(b,c,d){
this.im=this.allObject[ig.game.levelNow].image;
this.vertices=this.allObject[ig.game.levelNow].vertices;
ig.game.targetNow=this.allObject[ig.game.levelNow].target;
this.parent(b,c,d);
if(!ig.global.wm){
this.srcMaxX=Math.floor(1E3/(this.im.width+2));
this.srcMaxY=Math.floor(1E3/(this.im.height+2));
b=!1;
if(!1==this.canvasPerEntity)for(c=0;
c<ig.game.ctxVault.length;
c++)ig.game.ctxVault[c].name==this.name&&(this.ctxIndex=c,b=!0);
!1==b&&(0<
ig.game.freeCtxVault.length?this.reuseCanvas():this.createCanvas());
this.sizeArea()
}
},sizeArea:function(){
for(var b=[],c=this.pos.x-10*this.vertices[0].x,d=this.pos.y-10*this.vertices[0].y,e=0;
e<=this.vertices.length-1;
e++)b.push({
x:c+10*this.vertices[e].x,y:d+10*this.vertices[e].y
});
for(e=c=0;
e<=b.length-1;
e++){
var d=e-1,f=e+1;
0>d&&(d=b.length-1);
f>b.length-1&&(f=0);
c+=b[e].x*(b[d].y-b[f].y)
}b=0.5*c;
this.shapeSize=Math.abs(b);
ig.game.shapeSize+=Math.abs(b);
ig.game.shapeSizeRemoved+=Math.abs(b)
},
reuseCanvas:function(){
this.ctxIndex=ig.game.freeCtxVault[ig.game.freeCtxVault.length-1];
ig.game.freeCtxVault.pop();
var b=ig.game.ctxVault[this.ctxIndex];
b.name=this.name;
b.slot=[];
for(var c=0;
c<this.srcMaxX*this.srcMaxY;
c++)b.slot[c]="empty"
},createCanvas:function(){
var b=document.createElement("canvas"),c=b.getContext("2d"),d=[];
b.width=1E3;
b.height=1E3;
for(var e=0;
e<this.srcMaxX*this.srcMaxY;
e++)d[e]="empty";
ig.game.ctxVault.push({
ele:b,ctx:c,slot:d,name:this.name
});
this.ctxIndex=ig.game.ctxVault.length-
1
},beginContact:function(b){
b&&!0!=this.broken&&"explosion"==b.name&&(this.broken=!0)
},tweenF:function(){

},update:function(){
ig.global.wm||(this.parent(),0<this.slicePoints.length&&(this.slicePoints.length=0),this.pos.y>ig.system.height+200&&(ig.game.shapeSizeRemoved-=this.shapeSize,Math.round(100-100*(ig.game.shapeSizeRemoved/ig.game.shapeSize))>=ig.game.targetNow&&this.fail&&(this.fail=!1,ig.game.playerWin=!0),this.kill()))
},ready:function(){
this.pointer=ig.game.getEntitiesByType(EntityPointer)[0]
},
draw:function(){
this.parent();
if(!ig.global.wm){
var b=this.body.GetPosition(),c=ig.system.context,d=this.im.width,e=this.im.height;
c.save();
c.translate(b.x/Box2D.SCALE,b.y/Box2D.SCALE);
c.rotate(this.angle);
c.globalAlpha=this.alp;
c.drawImage(this.im.data,0.5*-d,0.5*-e);
c.restore()
}
}
})
});
ig.baked=!0;

ig.module("game.levels.gameplay4").requires("impact.image","game.entities.opening-shield","game.entities.pointer","game.entities.text","game.entities.gameplay.background","game.entities.gameplay.table","game.entities.gameplay.object","game.entities.game-control","game.entities.ori-shape","game.entities.gameplay.button-pause","game.entities.gameplay.game-text","game.entities.gameplay.button-restart","game.entities.gameplay.button-next","game.entities.gameplay.background-dark","game.entities.gameplay.popup-pause",
"game.entities.gameplay.button-home","game.entities.ori-shape2","game.entities.gameplay.table3","game.entities.ori-shape3","game.entities.gameplay.dots").defines(function(){
LevelGameplay4={
entities:[{
type:"EntityPointer",x:0,y:0,settings:{
zIndex:1
}
},{
type:"EntityBackground",x:0,y:0,settings:{
zIndex:1
}
},{
type:"EntityTable3",x:180,y:438,settings:{
zIndex:5
}
},{
type:"EntityTable3",x:420,y:339,settings:{
zIndex:5
}
},{
type:"EntityTable3",x:679,y:240,settings:{
zIndex:5
}
},{
type:"EntityGameControl",x:0,y:0
},
{
type:"EntityOriShape",x:234,y:100
},{
type:"EntityOriShape2",x:474,y:100
},{
type:"EntityOriShape3",x:740,y:100
},{
type:"EntityButtonPause",x:0,y:0,settings:{
zIndex:25
}
},{
type:"EntityButtonRestart",x:0,y:0,settings:{
zIndex:25
}
},{
type:"EntityGameText",x:0,y:0,settings:{
zIndex:15
}
}],layer:[{
name:"collision",width:48,height:27,linkWithCollision:!1,visible:1,tilesetName:"",repeat:!1,preRender:!1,distance:1,tilesize:20,foreground:!0,data:[[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,
0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,
0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,
0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,1,1,1,1,1,1,1,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,
0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,1,1,1,1,1,1,1,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,
0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,1,1,1,1,1,1,1,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,
0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0]]
}]
}
});
ig.baked=!0;

ig.module("game.levels.gameplay5").requires("impact.image","game.entities.opening-shield","game.entities.pointer","game.entities.text","game.entities.gameplay.background","game.entities.gameplay.table","game.entities.gameplay.object","game.entities.game-control","game.entities.ori-shape","game.entities.gameplay.button-pause","game.entities.gameplay.game-text","game.entities.gameplay.button-restart","game.entities.gameplay.button-next","game.entities.gameplay.background-dark","game.entities.gameplay.popup-pause",
"game.entities.gameplay.button-home","game.entities.ori-shape2","game.entities.gameplay.table3","game.entities.ori-shape3","game.entities.gameplay.dots").defines(function(){
LevelGameplay5={
entities:[{
type:"EntityPointer",x:0,y:0,settings:{
zIndex:1
}
},{
type:"EntityBackground",x:0,y:0,settings:{
zIndex:1
}
},{
type:"EntityTable3",x:180,y:239,settings:{
zIndex:5
}
},{
type:"EntityTable3",x:420,y:439,settings:{
zIndex:5
}
},{
type:"EntityTable3",x:680,y:239,settings:{
zIndex:5
}
},{
type:"EntityGameControl",x:0,y:0
},
{
type:"EntityOriShape",x:234,y:100
},{
type:"EntityOriShape2",x:474,y:100
},{
type:"EntityOriShape3",x:734,y:100
},{
type:"EntityButtonPause",x:0,y:0,settings:{
zIndex:25
}
},{
type:"EntityButtonRestart",x:0,y:0,settings:{
zIndex:25
}
},{
type:"EntityGameText",x:0,y:0,settings:{
zIndex:15
}
}],layer:[{
name:"collision",width:48,height:27,linkWithCollision:!1,visible:1,tilesetName:"",repeat:!1,preRender:!1,distance:1,tilesize:20,foreground:!0,data:[[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,
0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,
0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,
0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,1,1,1,1,1,1,1,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,1,1,1,1,1,1,1,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,
0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,
0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,1,1,1,1,1,1,1,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,
0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0]]
}]
}
});
ig.baked=!0;
ig.module("game.entities.gameplay.table4").requires("impact.entity").defines(function(){
EntityTable4=ig.Entity.extend({
size:{
x:280,y:28
},animSheet:new ig.AnimationSheet("media/graphics/gameui/table4.png",250,350),Offset:0,gravityFactor:0,init:function(b,c,d){
this.parent(b,c,d);
this.addAnim("idle",1,[0]);
this.currentAnim=this.anims.idle
},draw:function(){
this.parent()
}
})
});
ig.baked=!0;

ig.module("game.levels.gameplay6").requires("impact.image","game.entities.opening-shield","game.entities.pointer","game.entities.text","game.entities.gameplay.background","game.entities.gameplay.table","game.entities.gameplay.object","game.entities.game-control","game.entities.ori-shape","game.entities.gameplay.button-pause","game.entities.gameplay.game-text","game.entities.gameplay.button-restart","game.entities.gameplay.button-next","game.entities.gameplay.background-dark","game.entities.gameplay.popup-pause",
"game.entities.gameplay.button-home","game.entities.ori-shape2","game.entities.gameplay.table4","game.entities.gameplay.dots").defines(function(){
LevelGameplay6={
entities:[{
type:"EntityPointer",x:0,y:0,settings:{
zIndex:1
}
},{
type:"EntityBackground",x:0,y:0,settings:{
zIndex:1
}
},{
type:"EntityTable4",x:366,y:143,settings:{
zIndex:5
}
},{
type:"EntityGameControl",x:0,y:0
},{
type:"EntityOriShape",x:475,y:320
},{
type:"EntityButtonPause",x:0,y:0,settings:{
zIndex:25
}
},{
type:"EntityButtonRestart",x:0,y:0,settings:{
zIndex:25
}
},
{
type:"EntityGameText",x:0,y:0,settings:{
zIndex:15
}
}],layer:[{
name:"collision",width:48,height:27,linkWithCollision:!1,visible:1,tilesetName:"",repeat:!1,preRender:!1,distance:1,tilesize:20,foreground:!0,data:[[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,
0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,
0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,1,1,1,1,1,1,1,1,1,1,1,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,1,0,0,0,0,0,0,0,0,0,1,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,1,0,0,0,0,0,0,0,0,0,1,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,1,0,0,0,0,0,0,0,0,0,1,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,1,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,
0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,
0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,1,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,1,0,0,0,0,0,0,0,0,0,1,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,1,0,0,0,0,0,0,0,0,0,1,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,1,1,1,
0,0,0,0,0,1,1,1,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0]]
}]
}
});
ig.baked=!0;

ig.module("game.entities.gameplay.table5").requires("impact.entity").defines(function(){
EntityTable5=ig.Entity.extend({
size:{
x:280,y:320
},animSheet:new ig.AnimationSheet("media/graphics/gameui/table5.png",280,320),Offset:0,gravityFactor:0,init:function(b,c,d){
this.parent(b,c,d);
this.addAnim("idle",1,[0]);
this.currentAnim=this.anims.idle
},draw:function(){
this.parent()
}
})
});
ig.baked=!0;

ig.module("game.levels.gameplay7").requires("impact.image","game.entities.opening-shield","game.entities.pointer","game.entities.text","game.entities.gameplay.background","game.entities.gameplay.table","game.entities.gameplay.object","game.entities.game-control","game.entities.ori-shape","game.entities.gameplay.button-pause","game.entities.gameplay.game-text","game.entities.gameplay.button-restart","game.entities.gameplay.button-next","game.entities.gameplay.background-dark","game.entities.gameplay.popup-pause",
"game.entities.gameplay.button-home","game.entities.ori-shape2","game.entities.gameplay.table4","game.entities.gameplay.table5","game.entities.gameplay.dots").defines(function(){
LevelGameplay7={
entities:[{
type:"EntityPointer",x:0,y:0,settings:{
zIndex:1
}
},{
type:"EntityBackground",x:0,y:0,settings:{
zIndex:1
}
},{
type:"EntityTable5",x:345,y:175,settings:{
zIndex:5
}
},{
type:"EntityGameControl",x:0,y:0
},{
type:"EntityOriShape",x:475,y:320
},{
type:"EntityButtonPause",x:0,y:0,settings:{
zIndex:25
}
},{
type:"EntityButtonRestart",
x:0,y:0,settings:{
zIndex:25
}
},{
type:"EntityGameText",x:0,y:0,settings:{
zIndex:15
}
}],layer:[{
name:"collision",width:48,height:27,linkWithCollision:!1,visible:1,tilesetName:"",repeat:!1,preRender:!1,distance:1,tilesize:20,foreground:!0,data:[[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,
0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,
0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,1,1,1,1,1,1,1,1,1,1,1,1,1,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,1,0,0,0,0,0,0,0,0,0,0,0,1,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,1,0,0,0,0,0,0,0,0,0,0,0,1,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,1,0,0,0,0,0,0,0,0,0,0,0,0,0,
0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,1,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,
0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,1,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,1,0,0,0,0,0,0,0,0,0,0,0,1,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,1,0,0,0,0,0,0,0,0,0,0,0,1,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,
0,0,0,0,0,0,0,0,0,0,0,1,1,1,1,1,1,1,1,1,1,1,1,1,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0]]
}]
}
});
ig.baked=!0;

ig.module("game.entities.gameplay.table6").requires("impact.entity").defines(function(){
EntityTable6=ig.Entity.extend({
size:{
x:300,y:320
},animSheet:new ig.AnimationSheet("media/graphics/gameui/table6.png",300,320),Offset:0,gravityFactor:0,init:function(b,c,d){
this.parent(b,c,d);
this.addAnim("idle",1,[0]);
this.currentAnim=this.anims.idle
},draw:function(){
this.parent()
}
})
});
ig.baked=!0;

ig.module("game.levels.gameplay8").requires("impact.image","game.entities.opening-shield","game.entities.pointer","game.entities.text","game.entities.gameplay.background","game.entities.gameplay.table","game.entities.gameplay.object","game.entities.game-control","game.entities.ori-shape","game.entities.gameplay.button-pause","game.entities.gameplay.game-text","game.entities.gameplay.button-restart","game.entities.gameplay.button-next","game.entities.gameplay.background-dark","game.entities.gameplay.popup-pause",
"game.entities.gameplay.button-home","game.entities.ori-shape2","game.entities.gameplay.table4","game.entities.gameplay.table5","game.entities.gameplay.table6","game.entities.gameplay.dots").defines(function(){
LevelGameplay8={
entities:[{
type:"EntityPointer",x:0,y:0,settings:{
zIndex:1
}
},{
type:"EntityBackground",x:0,y:0,settings:{
zIndex:1
}
},{
type:"EntityTable6",x:327,y:175,settings:{
zIndex:5
}
},{
type:"EntityGameControl",x:0,y:0
},{
type:"EntityOriShape",x:425,y:320
},{
type:"EntityOriShape2",x:475,y:320
},
{
type:"EntityOriShape3",x:455,y:300
},{
type:"EntityButtonPause",x:0,y:0,settings:{
zIndex:25
}
},{
type:"EntityButtonRestart",x:0,y:0,settings:{
zIndex:25
}
},{
type:"EntityGameText",x:0,y:0,settings:{
zIndex:15
}
}],layer:[{
name:"collision",width:48,height:27,linkWithCollision:!1,visible:1,tilesetName:"",repeat:!1,preRender:!1,distance:1,tilesize:20,foreground:!0,data:[[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,
0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,
0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,1,1,1,1,1,1,1,1,1,1,1,1,1,1,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,1,0,0,0,0,0,0,0,0,0,0,0,0,1,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,1,0,0,0,0,0,0,0,0,0,0,0,0,1,0,0,
0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,1,0,0,0,0,0,0,0,0,0,0,0,0,1,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,1,0,0,0,0,0,0,0,0,0,0,0,0,1,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,1,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,1,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,1,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,
0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,1,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,1,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,1,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,1,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,1,0,0,0,0,0,0,0,0,0,0,0,0,1,0,0,0,0,0,0,0,0,0,0,0,0,0,0,
0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,1,0,0,0,0,0,0,0,0,0,0,0,0,1,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,1,1,1,1,1,1,1,1,1,1,1,1,1,1,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0]]
}]
}
});

ig.baked=!0;

ig.module("game.entities.ori-shape4").requires("plugins.box2d.entity").defines(function(){
EntityOriShape4=ig.Box2DEntity.extend({
gravityFactor:0,type:ig.Entity.TYPE.B,checkAgainst:ig.Entity.TYPE.B,zIndex:2,sc:2,size:{
x:20,y:20
},gamePaused:!1,scX:1,scY:1,box2dType:2,dynamicType:0,density:0.8,friction:0.3,restitution:0.1,mass:0.8,INERTIA:0,ANGULAR_DAMPING:0.715,name:"box",broken:!1,jointSet:!1,sleepVel:0.14,alp:1,firstShape:!0,slicePoints:[],sleepAtStart:!1,ctxIndex:null,canvasPerEntity:!0,offsetY:0,
fail:!0,allObject:{
16:{
image:new ig.Image("media/graphics/objects2/objects11.png"),vertices:[{
x:-4.81,y:-3.17
},{
x:4.96,y:-3.17
},{
x:4.77,y:3.21
},{
x:-4.41,y:3.21
}],target:100
}
},init:function(b,c,d){
this.im=this.allObject[ig.game.levelNow].image;
this.vertices=this.allObject[ig.game.levelNow].vertices;
ig.game.targetNow=this.allObject[ig.game.levelNow].target;
this.parent(b,c,d);
if(!ig.global.wm){
this.srcMaxX=Math.floor(1E3/(this.im.width+2));
this.srcMaxY=Math.floor(1E3/(this.im.height+2));
b=!1;
if(!1==
this.canvasPerEntity)for(c=0;
c<ig.game.ctxVault.length;
c++)ig.game.ctxVault[c].name==this.name&&(this.ctxIndex=c,b=!0);
!1==b&&(0<ig.game.freeCtxVault.length?this.reuseCanvas():this.createCanvas());
this.sizeArea()
}
},sizeArea:function(){
for(var b=[],c=this.pos.x-10*this.vertices[0].x,d=this.pos.y-10*this.vertices[0].y,e=0;
e<=this.vertices.length-1;
e++)b.push({
x:c+10*this.vertices[e].x,y:d+10*this.vertices[e].y
});
for(e=c=0;
e<=b.length-1;
e++){
var d=e-1,f=e+1;
0>d&&(d=b.length-1);
f>b.length-1&&(f=0);
c+=
b[e].x*(b[d].y-b[f].y)
}b=0.5*c;
this.shapeSize=Math.abs(b);
ig.game.shapeSize+=Math.abs(b);
ig.game.shapeSizeRemoved+=Math.abs(b)
},reuseCanvas:function(){
this.ctxIndex=ig.game.freeCtxVault[ig.game.freeCtxVault.length-1];
ig.game.freeCtxVault.pop();
var b=ig.game.ctxVault[this.ctxIndex];
b.name=this.name;
b.slot=[];
for(var c=0;
c<this.srcMaxX*this.srcMaxY;
c++)b.slot[c]="empty"
},createCanvas:function(){
var b=document.createElement("canvas"),c=b.getContext("2d"),d=[];
b.width=1E3;
b.height=1E3;
for(var e=0;
e<this.srcMaxX*
this.srcMaxY;
e++)d[e]="empty";
ig.game.ctxVault.push({
ele:b,ctx:c,slot:d,name:this.name
});
this.ctxIndex=ig.game.ctxVault.length-1
},beginContact:function(b){
b&&!0!=this.broken&&"explosion"==b.name&&(this.broken=!0)
},tweenF:function(){

},update:function(){
ig.global.wm||(this.parent(),0<this.slicePoints.length&&(this.slicePoints.length=0),this.pos.y>ig.system.height+200&&(ig.game.shapeSizeRemoved-=this.shapeSize,Math.round(100-100*(ig.game.shapeSizeRemoved/ig.game.shapeSize))>=ig.game.targetNow&&this.fail&&
(this.fail=!1,ig.game.playerWin=!0),this.kill()))
},ready:function(){
this.pointer=ig.game.getEntitiesByType(EntityPointer)[0]
},draw:function(){
this.parent();
if(!ig.global.wm){
var b=this.body.GetPosition(),c=ig.system.context,d=this.im.width,e=this.im.height;
c.save();
c.translate(b.x/Box2D.SCALE,b.y/Box2D.SCALE);
c.rotate(this.angle);
c.globalAlpha=this.alp;
c.drawImage(this.im.data,0.5*-d,0.5*-e);
c.restore()
}
}
})
});
ig.baked=!0;

ig.module("game.entities.gameplay.table7").requires("impact.entity").defines(function(){
EntityTable7=ig.Entity.extend({
size:{
x:40,y:20
},animSheet:new ig.AnimationSheet("media/graphics/gameui/table7.png",40,20),Offset:0,gravityFactor:0,init:function(b,c,d){
this.parent(b,c,d);
this.addAnim("idle",1,[0]);
this.currentAnim=this.anims.idle
},draw:function(){
this.parent()
}
})
});
ig.baked=!0;

ig.module("game.levels.gameplay9").requires("impact.image","game.entities.opening-shield","game.entities.pointer","game.entities.text","game.entities.gameplay.background","game.entities.gameplay.table","game.entities.gameplay.object","game.entities.game-control","game.entities.ori-shape","game.entities.gameplay.button-pause","game.entities.gameplay.game-text","game.entities.gameplay.button-restart","game.entities.gameplay.button-next","game.entities.gameplay.background-dark","game.entities.gameplay.popup-pause",
"game.entities.gameplay.button-home","game.entities.ori-shape2","game.entities.gameplay.table4","game.entities.gameplay.table5","game.entities.gameplay.table6","game.entities.ori-shape4","game.entities.gameplay.table7","game.entities.gameplay.dots").defines(function(){
LevelGameplay9={
entities:[{
type:"EntityPointer",x:0,y:0,settings:{
zIndex:1
}
},{
type:"EntityBackground",x:0,y:0,settings:{
zIndex:1
}
},{
type:"EntityTable7",x:140,y:320,settings:{
zIndex:5
}
},{
type:"EntityTable7",x:520,y:320,settings:{
zIndex:5
}
},
{
type:"EntityTable7",x:340,y:200,settings:{
zIndex:5
}
},{
type:"EntityTable7",x:340,y:460,settings:{
zIndex:5
}
},{
type:"EntityTable7",x:700,y:460,settings:{
zIndex:5
}
},{
type:"EntityTable7",x:700,y:200,settings:{
zIndex:5
}
},{
type:"EntityGameControl",x:0,y:0
},{
type:"EntityOriShape",x:160,y:240
},{
type:"EntityOriShape2",x:530,y:240
},{
type:"EntityOriShape3",x:350,y:190
},{
type:"EntityOriShape4",x:350,y:400
},{
type:"EntityOriShape4",x:720,y:400
},{
type:"EntityOriShape4",x:720,y:190
},{
type:"EntityButtonPause",x:0,
y:0,settings:{
zIndex:25
}
},{
type:"EntityButtonRestart",x:0,y:0,settings:{
zIndex:25
}
},{
type:"EntityGameText",x:0,y:0,settings:{
zIndex:15
}
}],layer:[{
name:"collision",width:48,height:27,linkWithCollision:!1,visible:1,tilesetName:"",repeat:!1,preRender:!1,distance:1,tilesize:20,foreground:!0,data:[[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,
0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,
0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,1,1,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,1,1,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,
0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,1,1,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,1,1,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,
0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,
0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,1,1,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,1,1,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0]]
}]
}
});
ig.baked=!0;

ig.module("game.entities.gameplay.table8").requires("impact.entity").defines(function(){
EntityTable8=ig.Entity.extend({
size:{
x:20,y:20
},animSheet:new ig.AnimationSheet("media/graphics/gameui/table7.png",20,20),Offset:0,gravityFactor:0,init:function(b,c,d){
this.parent(b,c,d);
this.addAnim("idle",1,[0]);
this.currentAnim=this.anims.idle
},draw:function(){
this.parent()
}
})
});
ig.baked=!0;

ig.module("game.levels.gameplay10").requires("impact.image","game.entities.opening-shield","game.entities.pointer","game.entities.text","game.entities.gameplay.background","game.entities.gameplay.table","game.entities.gameplay.object","game.entities.game-control","game.entities.ori-shape","game.entities.gameplay.button-pause","game.entities.gameplay.game-text","game.entities.gameplay.button-restart","game.entities.gameplay.button-next","game.entities.gameplay.background-dark","game.entities.gameplay.popup-pause",
"game.entities.gameplay.button-home","game.entities.ori-shape2","game.entities.gameplay.table3","game.entities.gameplay.table8","game.entities.gameplay.dots").defines(function(){
LevelGameplay10={
entities:[{
type:"EntityPointer",x:0,y:0,settings:{
zIndex:1
}
},{
type:"EntityBackground",x:0,y:0,settings:{
zIndex:1
}
},{
type:"EntityTable8",x:580,y:260,settings:{
zIndex:5
}
},{
type:"EntityTable8",x:580,y:180,settings:{
zIndex:5
}
},{
type:"EntityTable8",x:340,y:180,settings:{
zIndex:5
}
},{
type:"EntityTable8",x:340,y:260,
settings:{
zIndex:5
}
},{
type:"EntityTable8",x:400,y:400,settings:{
zIndex:5
}
},{
type:"EntityTable8",x:460,y:400,settings:{
zIndex:5
}
},{
type:"EntityTable8",x:520,y:400,settings:{
zIndex:5
}
},{
type:"EntityGameControl",x:0,y:0
},{
type:"EntityOriShape",x:458,y:260
},{
type:"EntityButtonPause",x:0,y:0,settings:{
zIndex:25
}
},{
type:"EntityButtonRestart",x:0,y:0,settings:{
zIndex:25
}
},{
type:"EntityGameText",x:0,y:0,settings:{
zIndex:15
}
}],layer:[{
name:"collision",width:48,height:27,linkWithCollision:!1,visible:1,tilesetName:"",
repeat:!1,preRender:!1,distance:1,tilesize:20,foreground:!0,data:[[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,
0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,1,0,0,0,0,0,0,0,0,0,
0,0,1,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,1,0,0,0,0,0,0,0,0,0,0,0,1,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,
0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,
0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,1,0,0,1,0,0,1,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,
0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0]]
}]
}
});
ig.baked=!0;

ig.module("game.levels.gameplay11").requires("impact.image","game.entities.opening-shield","game.entities.pointer","game.entities.text","game.entities.gameplay.background","game.entities.gameplay.table","game.entities.gameplay.object","game.entities.game-control","game.entities.ori-shape","game.entities.gameplay.button-pause","game.entities.gameplay.game-text","game.entities.gameplay.button-restart","game.entities.gameplay.button-next","game.entities.gameplay.background-dark","game.entities.gameplay.popup-pause",
"game.entities.gameplay.button-home","game.entities.ori-shape2","game.entities.gameplay.table3","game.entities.gameplay.table7","game.entities.gameplay.dots").defines(function(){
LevelGameplay11={
entities:[{
type:"EntityPointer",x:0,y:0,settings:{
zIndex:1
}
},{
type:"EntityBackground",x:0,y:0,settings:{
zIndex:1
}
},{
type:"EntityTable7",x:160,y:440,settings:{
zIndex:5
}
},{
type:"EntityTable7",x:360,y:440,settings:{
zIndex:5
}
},{
type:"EntityTable7",x:560,y:440,settings:{
zIndex:5
}
},{
type:"EntityTable7",x:760,y:440,
settings:{
zIndex:5
}
},{
type:"EntityGameControl",x:0,y:0
},{
type:"EntityOriShape",x:170,y:400
},{
type:"EntityOriShape2",x:170,y:340
},{
type:"EntityOriShape2",x:170,y:280
},{
type:"EntityOriShape2",x:170,y:220
},{
type:"EntityOriShape2",x:370,y:400
},{
type:"EntityOriShape2",x:370,y:340
},{
type:"EntityOriShape2",x:370,y:280
},{
type:"EntityOriShape2",x:370,y:220
},{
type:"EntityOriShape2",x:570,y:400
},{
type:"EntityOriShape2",x:570,y:340
},{
type:"EntityOriShape2",x:570,y:280
},{
type:"EntityOriShape2",x:570,y:220
},{
type:"EntityOriShape2",
x:770,y:400
},{
type:"EntityOriShape2",x:770,y:340
},{
type:"EntityOriShape2",x:770,y:280
},{
type:"EntityOriShape2",x:770,y:220
},{
type:"EntityButtonPause",x:0,y:0,settings:{
zIndex:25
}
},{
type:"EntityButtonRestart",x:0,y:0,settings:{
zIndex:25
}
},{
type:"EntityGameText",x:0,y:0,settings:{
zIndex:15
}
}],layer:[{
name:"collision",width:48,height:27,linkWithCollision:!1,visible:1,tilesetName:"",repeat:!1,preRender:!1,distance:1,tilesize:20,foreground:!0,data:[[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,
0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,
0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,
0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,
0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,
0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,1,1,0,0,0,0,0,0,0,0,1,1,0,0,0,0,0,0,0,0,1,1,0,0,0,0,0,0,0,0,1,1,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,
0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0]]
}]
}
});
ig.baked=!0;
ig.module("game.entities.gameplay.table9").requires("impact.entity").defines(function(){
EntityTable9=ig.Entity.extend({
size:{
x:100,y:20
},animSheet:new ig.AnimationSheet("media/graphics/gameui/table8.png",100,20),Offset:0,gravityFactor:0,init:function(b,c,d){
this.parent(b,c,d);
this.addAnim("idle",1,[0]);
this.currentAnim=this.anims.idle
},draw:function(){
this.parent()
}
})
});
ig.baked=!0;

ig.module("game.levels.gameplay12").requires("impact.image","game.entities.opening-shield","game.entities.pointer","game.entities.text","game.entities.gameplay.background","game.entities.gameplay.table","game.entities.gameplay.object","game.entities.game-control","game.entities.ori-shape","game.entities.gameplay.button-pause","game.entities.gameplay.game-text","game.entities.gameplay.button-restart","game.entities.gameplay.button-next","game.entities.gameplay.background-dark","game.entities.gameplay.popup-pause",
"game.entities.gameplay.button-home","game.entities.ori-shape2","game.entities.ori-shape3","game.entities.gameplay.table4","game.entities.gameplay.table5","game.entities.gameplay.table6","game.entities.ori-shape4","game.entities.gameplay.table7","game.entities.gameplay.table9","game.entities.gameplay.dots").defines(function(){
LevelGameplay12={
entities:[{
type:"EntityPointer",x:0,y:0,settings:{
zIndex:1
}
},{
type:"EntityBackground",x:0,y:0,settings:{
zIndex:1
}
},{
type:"EntityTable9",x:120,y:320,settings:{
zIndex:5
}
},
{
type:"EntityTable9",x:500,y:320,settings:{
zIndex:5
}
},{
type:"EntityTable9",x:320,y:200,settings:{
zIndex:5
}
},{
type:"EntityTable9",x:320,y:460,settings:{
zIndex:5
}
},{
type:"EntityTable9",x:680,y:460,settings:{
zIndex:5
}
},{
type:"EntityTable9",x:680,y:200,settings:{
zIndex:5
}
},{
type:"EntityGameControl",x:0,y:0
},{
type:"EntityOriShape",x:160,y:240
},{
type:"EntityOriShape2",x:530,y:240
},{
type:"EntityOriShape2",x:350,y:100
},{
type:"EntityOriShape2",x:350,y:400
},{
type:"EntityOriShape2",x:720,y:400
},{
type:"EntityOriShape2",
x:720,y:100
},{
type:"EntityButtonPause",x:0,y:0,settings:{
zIndex:25
}
},{
type:"EntityButtonRestart",x:0,y:0,settings:{
zIndex:25
}
},{
type:"EntityGameText",x:0,y:0,settings:{
zIndex:15
}
}],layer:[{
name:"collision",width:48,height:27,linkWithCollision:!1,visible:1,tilesetName:"",repeat:!1,preRender:!1,distance:1,tilesize:20,foreground:!0,data:[[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,
0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,
0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,1,1,1,1,1,0,0,0,0,0,0,0,0,0,0,0,0,0,1,1,1,1,1,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,
0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,1,1,1,1,1,0,0,0,0,0,0,0,0,0,0,0,0,0,0,1,1,1,1,1,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,
0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,
0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,1,1,1,1,1,0,0,0,0,0,0,0,0,0,0,0,0,0,1,1,1,1,1,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0]]
}]
}
});
ig.baked=!0;

ig.module("game.levels.gameplay13").requires("impact.image","game.entities.opening-shield","game.entities.pointer","game.entities.text","game.entities.gameplay.background","game.entities.gameplay.table","game.entities.gameplay.object","game.entities.game-control","game.entities.ori-shape","game.entities.gameplay.button-pause","game.entities.gameplay.game-text","game.entities.gameplay.button-restart","game.entities.gameplay.button-next","game.entities.gameplay.background-dark","game.entities.gameplay.popup-pause",
"game.entities.gameplay.button-home","game.entities.ori-shape2","game.entities.gameplay.table3","game.entities.gameplay.dots").defines(function(){
LevelGameplay13={
entities:[{
type:"EntityPointer",x:0,y:0,settings:{
zIndex:1
}
},{
type:"EntityBackground",x:0,y:0,settings:{
zIndex:1
}
},{
type:"EntityTable7",x:300,y:200,settings:{
zIndex:5
}
},{
type:"EntityTable7",x:440,y:200,settings:{
zIndex:5
}
},{
type:"EntityTable7",x:520,y:200,settings:{
zIndex:5
}
},{
type:"EntityTable7",x:660,y:200,settings:{
zIndex:5
}
},{
type:"EntityTable7",
x:300,y:400,settings:{
zIndex:5
}
},{
type:"EntityTable7",x:440,y:400,settings:{
zIndex:5
}
},{
type:"EntityTable7",x:520,y:400,settings:{
zIndex:5
}
},{
type:"EntityTable7",x:660,y:400,settings:{
zIndex:5
}
},{
type:"EntityGameControl",x:0,y:0
},{
type:"EntityOriShape",x:380,y:100
},{
type:"EntityOriShape2",x:380,y:300
},{
type:"EntityOriShape2",x:600,y:300
},{
type:"EntityOriShape2",x:600,y:100
},{
type:"EntityButtonPause",x:0,y:0,settings:{
zIndex:25
}
},{
type:"EntityButtonRestart",x:0,y:0,settings:{
zIndex:25
}
},{
type:"EntityGameText",
x:0,y:0,settings:{
zIndex:15
}
}],layer:[{
name:"collision",width:48,height:27,linkWithCollision:!1,visible:1,tilesetName:"",repeat:!1,preRender:!1,distance:1,tilesize:20,foreground:!0,data:[[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,
0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,
0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,1,1,0,0,0,0,0,1,1,0,0,1,1,0,0,0,0,0,1,1,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,
0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,
0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,1,1,0,0,0,0,0,1,1,0,0,1,1,0,0,0,0,0,1,1,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,
0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0]]
}]
}
});
ig.baked=!0;

ig.module("game.entities.buttons.button-sound").requires("game.entities.buttons.button").defines(function(){
EntityBtSound=EntityButton.extend({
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

ig.module("game.main").requires("impact.game","plugins.patches.webkit-image-smoothing-patch","plugins.patches.windowfocus-onMouseDown-patch","plugins.handlers.dom-handler","plugins.handlers.size-handler","plugins.handlers.api-handler","plugins.audio.sound-handler","plugins.io.io-manager","plugins.splash-loader","plugins.tween","plugins.url-parameters","plugins.director","plugins.impact-storage","plugins.fake-storage","plugins.scale","plugins.animation-scaling","plugins.box2d.game","plugins.box2d.joncomDebug",
"plugins.branding.splash","game.entities.branding-logo-placeholder","game.entities.buttons.button-more-games","game.entities.opening-shield","game.entities.opening-kitty","game.entities.pointer","game.entities.pointer-selector","game.entities.select","game.levels.opening","game.levels.menu","game.levels.gameplay","game.levels.gameplay2","game.levels.gameplay3","game.levels.gameplay4","game.levels.gameplay5","game.levels.gameplay6","game.levels.gameplay7","game.levels.gameplay8","game.levels.gameplay9",
"game.levels.gameplay10","game.levels.gameplay11","game.levels.gameplay12","game.levels.gameplay13","game.levels.test-desktop","game.levels.test-mobile").defines(function(){
this.FRAMEBREAKER;
MyGame=ig.Box2DGame.extend({
io:null,paused:!1,popupOpen:"",pauseClick:!0,freeCtxVault:[],ctxVault:[],gravity:876.6,shapeSize:0,shapeSizeRemoved:0,sliceTry:3,sliceTry2:3,levelNow:1,levelNow2:4,targetNow:0,yoffset:0,removeStatus:!1,storage:new ig.Storage,playerWin:!1,piecesmove:!1,pageLevel:1,lastpercent:0,nowpercent:0,
countStatus:!1,countStatus2:!1,newLevelCount:!0,abc:0,timeup:!1,init:function(){
this.io=new IoManager;
this.setupUrlParams=new ig.UrlParameters;
this.removeLoadingWheel();
this.setupLocalStorage();
this.finalize()
},setupLocalStorage:function(){
if(this.storage.isWritable()){
null==this.storage.get("firstPlay")&&this.storage.set("firstPlay",0);
null==this.storage.get("soundMute")&&this.storage.set("soundMute",0);
(null==this.storage.get("levelStatus1")||0==this.storage.get("levelStatus1"))&&
this.storage.set("levelStatus1",1);
null==this.storage.get("bestScore1")&&this.storage.set("bestScore1",0);
for(i=2;
20>=i;
i++)(null==this.storage.get("levelStatus"+i)||0==this.storage.get("levelStatus"+i))&&this.storage.set("levelStatus"+i,0),(null==this.storage.get("bestScore"+i)||100<this.storage.get("bestScore"+i))&&this.storage.set("bestScore"+i,0)
}else{
this.storage=new ig.FakeStorage;
null==this.storage.get("firstPlay")&&this.storage.set("firstPlay",0);
null==this.storage.get("soundMute")&&this.storage.set("soundMute",
0);
this.storage.set("levelStatus1",1);
this.storage.set("bestScore1",0);
for(i=2;
20>=i;
i++)null==this.storage.get("levelStatus"+i)&&this.storage.set("levelStatus"+i,0),null==this.storage.get("bestScore"+i)&&this.storage.set("bestScore"+i,"-")
}
},setupMarketJsGameCenter:function(){
if(_SETTINGS)if(_SETTINGS.MarketJSGameCenter){
var b=ig.domHandler.getElementByClass("gamecenter-activator");
_SETTINGS.MarketJSGameCenter.Activator.Enabled&&_SETTINGS.MarketJSGameCenter.Activator.Position&&(console.log("MarketJSGameCenter activator settings present ...."),
ig.domHandler.css(b,{
position:"absolute",left:_SETTINGS.MarketJSGameCenter.Activator.Position.Left,top:_SETTINGS.MarketJSGameCenter.Activator.Position.Top,"z-index":3
}));
ig.domHandler.show(b)
}else console.log("MarketJSGameCenter settings not defined in game settings")
},finalize:function(){
if(ig.ua.mobile){
var b=ig.domHandler.getElementById("#play");
ig.domHandler.attr(b,"onclick",'ig.soundHandler.sfxPlayer.play("staticSound");
ig.game.splashClick();
');
ig.domHandler.show(b)
}else this.start();
ig.sizeHandler.reorient()
},
removeLoadingWheel:function(){
try{
$("#ajaxbar").css("background","none")
}catch(b){
console.log(b)
}
},showDebugMenu:function(){
console.log("showing debug menu ...");
ig.Entity._debugShowBoxes=!0;
$(".ig_debug").show()
},start:function(){
this.resetPlayerStats();
this.director=ig.ua.mobile?new ig.Director(this,[LevelOpening,LevelMenu,LevelTestMobile]):new ig.Director(this,[LevelOpening,LevelMenu,LevelTestDesktop]);
if(_SETTINGS.Branding.Splash.Enabled)try{
this.branding=new ig.BrandingSplash
}catch(b){
console.log(b),
console.log("Loading original levels ..."),this.director.loadLevel(this.director.currentLevel)
}else this.director.loadLevel(this.director.currentLevel);
this.spawnEntity(EntityPointerSelector,50,50);
if(1==this.storage.get("soundMute"))try{
ig.soundHandler.bgmPlayer.setVolume(0)
}catch(c){

}else try{
ig.soundHandler.bgmPlayer.setVolume(1)
}catch(d){

}ig.soundHandler.bgmPlayer.play(ig.soundHandler.bgmPlayer.soundList.background)
},fpsCount:function(){
this.fpsTimer||(this.fpsTimer=new ig.Timer(1));
this.fpsTimer&&
0>this.fpsTimer.delta()?null!=this.fpsCounter?this.fpsCounter++:this.fpsCounter=0:(ig.game.fps=this.fpsCounter,this.fpsCounter=0,this.fpsTimer.reset())
},endGame:function(){
console.log("End game");
ig.soundHandler.bgmPlayer.stop();
ig.apiHandler.run("MJSEnd")
},resetPlayerStats:function(){
ig.log("resetting player stats ...");
this.playerStats={
id:this.playerStats?this.playerStats.id:null
}
},splashClick:function(){
var b=ig.domHandler.getElementById("#play");
ig.domHandler.hide(b);
ig.apiHandler.run("MJSFooter");

ig.apiHandler.run("MJSHeader");
ig.game.start()
},pauseGame:function(){
ig.system.stopRunLoop.call(ig.system);
console.log("Game Paused")
},resumeGame:function(){
ig.system.startRunLoop.call(ig.system);
console.log("Game Resumed")
},showOverlay:function(b){
for(i=0;
i<b.length;
i++)$("#"+b[i])&&$("#"+b[i]).show(),document.getElementById(b[i])&&(document.getElementById(b[i]).style.visibility="visible")
},hideOverlay:function(b){
for(i=0;
i<b.length;
i++)$("#"+b[i])&&$("#"+b[i]).hide(),document.getElementById(b[i])&&
(document.getElementById(b[i]).style.visibility="hidden")
},currentBGMVolume:1,addition:0.1,update:function(){
this.paused?this.updateWhilePaused():(this.parent(),ig.ua.mobile&&ig.soundHandler&&ig.soundHandler.forceLoopBGM())
},updateWhilePaused:function(){
for(var b=0;
b<this.entities.length;
b++)this.entities[b].ignorePause&&this.entities[b].update()
},draw:function(){
this.parent()
},clearCanvas:function(b,c,d){
var e=b.canvas;
b.clearRect(0,0,c,d);
e.style.display="none";
e.offsetHeight;
e.style.display="inherit"
},
drawDebug:function(){
if(!ig.global.wm&&(this.debugEnable(),this.viewDebug&&(ig.system.context.fillStyle="#000000",ig.system.context.globalAlpha=0.35,ig.system.context.fillRect(0,0,ig.system.width/4,ig.system.height),ig.system.context.globalAlpha=1,this.debug&&0<this.debug.length)))for(i=0;
i<this.debug.length;
i++)ig.system.context.font="10px Arial",ig.system.context.fillStyle="#ffffff",ig.system.context.fillText(this.debugLine-this.debug.length+i+": "+this.debug[i],10,50+10*i)
},debugCL:function(b){
this.debug?
(50>this.debug.length||this.debug.splice(0,1),this.debug.push(b),this.debugLine++):(this.debug=[],this.debugLine=1,this.debug.push(b));
console.log(b)
},debugEnable:function(){
ig.input.pressed("click")&&(this.debugEnableTimer=new ig.Timer(2));
this.debugEnableTimer&&0>this.debugEnableTimer.delta()?ig.input.released("click")&&(this.debugEnableTimer=null):this.debugEnableTimer&&0<this.debugEnableTimer.delta()&&(this.debugEnableTimer=null,this.viewDebug=this.viewDebug?!1:!0)
}
});
ig.domHandler=null;
ig.domHandler=
new ig.DomHandler;
ig.domHandler.forcedDeviceDetection();
ig.domHandler.forcedDeviceRotation();
ig.apiHandler=new ig.ApiHandler;
ig.sizeHandler=new ig.SizeHandler(ig.domHandler);
ig.ua.mobile?(ig.Sound.enabled=!1,ig.main("#canvas",MyGame,60,ig.sizeHandler.mobile.actualResolution.x,ig.sizeHandler.mobile.actualResolution.y,ig.sizeHandler.scale,ig.SplashLoader),ig.sizeHandler.resize()):ig.main("#canvas",MyGame,60,ig.sizeHandler.desktop.actualResolution.x,ig.sizeHandler.desktop.actualResolution.y,ig.sizeHandler.scale,
ig.SplashLoader);
ig.soundHandler=null;
ig.soundHandler=new ig.SoundHandler;
ig.sizeHandler.reorient()
});

function circlevertices(b){
var c=[];
c.push({
x:-b,y:0
});
for(var d=-b+1,d=Math.sqrt(b*b-d*d),e=1;
e<=d;
e++){
var f=e,g=Math.sqrt(b*b-f*f);
1>b-g&&c.push({
x:-g,y:-f
})
}for(e=-b+1;
e<=b-1;
e++)g=e,f=Math.sqrt(b*b-g*g),c.push({
x:g,y:-f
});
for(e=d;
1<=e;
e--)f=e,g=Math.sqrt(b*b-f*f),1>b-g&&c.push({
x:g,y:-f
});
c.push({
x:b,y:0
});
for(e=1;
e<=d;
e++)f=e,g=Math.sqrt(b*b-f*f),1>b-g&&c.push({
x:g,y:f
});
for(e=b-1;
e>-b+1;
e--)g=e,f=Math.sqrt(b*b-g*g),c.push({
x:g,y:f
});
for(e=d;
1<=e;
e--)f=e,g=Math.sqrt(b*b-f*f),1>b-g&&c.push({
x:-g,
y:f
});
return c
};

