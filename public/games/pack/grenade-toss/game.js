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
SelectPlayer:"Select Player",Win:"You win!",Lose:"You lose!",Score:"Score",Time:"Time",MUSIC:"MUSIC",SOUND:"SOUND",
R:"R",tut0:["Place your mouse here"],tut1:["Move mouse to adjust the","shooting strength and angle"],tut2:["Click to throw"],tut3:["Defeat all enemies to win the game"],tutMobile0:["Tap and hold here"],tutMobile1:["Hold and drag to adjust the","shooting strength and angle"],tutMobile2:["Release to throw"],tutMobile3:["Defeat all enemies to win the game"]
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
function d(b,d,j){
if(j===c&&1===b.nodeType)if(j="data-"+d.replace(sb,"-$1").toLowerCase(),j=b.getAttribute(j),"string"==typeof j){
try{
j="true"===j?!0:"false"===j?!1:"null"===j?null:+j+""===j?+j:tb.test(j)?l.parseJSON(j):j
}catch(q){

}l.data(b,d,j)
}else j=c;
return j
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
if(l.isFunction(c))return l.grep(b,function(b,Y){
return!!c.call(b,Y,b)===d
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
}function y(b){
var c=ic.split("|");
b=b.createDocumentFragment();
if(b.createElement)for(;
c.length;
)b.createElement(c.pop());

return b
}function z(b,c){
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
}function x(b){
return"undefined"!=typeof b.getElementsByTagName?b.getElementsByTagName("*"):"undefined"!=typeof b.querySelectorAll?b.querySelectorAll("*"):[]
}function A(b){
jc.test(b.type)&&(b.defaultChecked=
b.checked)
}function B(b,c){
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
e++)d=b[e],d.style&&(q[e]=l._data(d,"olddisplay"),c?(!q[e]&&"none"===d.style.display&&(d.style.display=""),""===d.style.display&&H(d)&&(q[e]=l._data(d,"olddisplay",L(d.nodeName)))):(j=ga(d,"display"),!q[e]&&
"none"!==j&&l._data(d,"olddisplay",j)));
for(e=0;
e<n;
e++)if(d=b[e],d.style&&(!c||"none"===d.style.display||""===d.style.display))d.style.display=c?q[e]||"":"none";
return b
}function J(b,c,d){
return(b=Nc.exec(c))?Math.max(0,b[1]-(d||0))+(b[2]||"px"):c
}function E(b,c,d,j){
c=d===(j?"border":"content")?4:"width"===c?1:0;
for(var q=0;
4>c;
c+=2)"margin"===d&&(q+=l.css(b,d+Aa[c],!0)),j?("content"===d&&(q-=parseFloat(ga(b,"padding"+Aa[c]))||0),"margin"!==d&&(q-=parseFloat(ga(b,"border"+Aa[c]+"Width"))||0)):(q+=
parseFloat(ga(b,"padding"+Aa[c]))||0,"padding"!==d&&(q+=parseFloat(ga(b,"border"+Aa[c]+"Width"))||0));
return q
}function P(b,c,d){
var j="width"===c?b.offsetWidth:b.offsetHeight,q=!0,e=l.support.boxSizing&&"border-box"===l.css(b,"boxSizing");
if(0>=j||null==j){
j=ga(b,c);
if(0>j||null==j)j=b.style[c];
if(ub.test(j))return j;
q=e&&(l.support.boxSizingReliable||j===b.style[c]);
j=parseFloat(j)||0
}return j+E(b,c,d||(e?"border":"content"),q)+"px"
}function L(b){
if(Ob[b])return Ob[b];
var c=l("<"+b+">").appendTo(D.body),
d=c.css("display");
c.remove();
if("none"===d||""===d){
Ia=D.body.appendChild(Ia||l.extend(D.createElement("iframe"),{
frameBorder:0,width:0,height:0
}));
if(!Ja||!Ia.createElement)Ja=(Ia.contentWindow||Ia.contentDocument).document,Ja.write("<!doctype html><html><body>"),Ja.close();
c=Ja.body.appendChild(Ja.createElement(b));
d=ga(c,"display");
D.body.removeChild(Ia)
}return Ob[b]=d,d
}function Q(b,c,d,j){
var q;
if(l.isArray(c))l.each(c,function(c,ha){
d||Oc.test(b)?j(b,ha):Q(b+"["+("object"==typeof ha?c:"")+
"]",ha,d,j)
});
else if(!d&&"object"===l.type(c))for(q in c)Q(b+"["+q+"]",c[q],d,j);
else j(b,c)
}function I(b){
return function(c,d){
"string"!=typeof c&&(d=c,c="*");
var j,q,e=c.toLowerCase().split(pa),n=0,p=e.length;
if(l.isFunction(d))for(;
n<p;
n++)j=e[n],(q=/^\+/.test(j))&&(j=j.substr(1)||"*"),j=b[j]=b[j]||[],j[q?"unshift":"push"](d)
}
}function U(b,d,l,j,q,e){
q=q||d.dataTypes[0];
e=e||{

};
e[q]=!0;
var n;
q=b[q];
for(var p=0,m=q?q.length:0,f=b===Pb;
p<m&&(f||!n);
p++)n=q[p](d,l,j),"string"==typeof n&&(!f||e[n]?
n=c:(d.dataTypes.unshift(n),n=U(b,d,l,j,n,e)));
return(f||!n)&&!e["*"]&&(n=U(b,d,l,j,"*",e)),n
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
}function V(){
return setTimeout(function(){
vb=c
},0),vb=l.now()
}function R(b,c,d){
var j,q=0,e=wb.length,n=l.Deferred().always(function(){
delete p.elem
}),p=function(){
for(var c=vb||V(),c=Math.max(0,m.startTime+m.duration-c),d=1-
(c/m.duration||0),ha=0,j=m.tweens.length;
ha<j;
ha++)m.tweens[ha].run(d);
return n.notifyWith(b,[m,d,c]),1>d&&j?c:(n.resolveWith(b,[m]),!1)
},m=n.promise({
elem:b,props:l.extend({

},c),opts:l.extend(!0,{
specialEasing:{

}
},d),originalProperties:c,originalOptions:d,startTime:vb||V(),duration:d.duration,tweens:[],createTween:function(c,d){
var ha=l.Tween(b,m.opts,c,d,m.opts.specialEasing[c]||m.opts.easing);
return m.tweens.push(ha),ha
},stop:function(c){
for(var d=0,ha=c?m.tweens.length:0;
d<ha;
d++)m.tweens[d].run(1);

return c?n.resolveWith(b,[m,c]):n.rejectWith(b,[m,c]),this
}
});
c=m.props;
d=m.opts.specialEasing;
var f,r,G,g;
for(j in c)if(f=l.camelCase(j),r=d[f],G=c[j],l.isArray(G)&&(r=G[1],G=c[j]=G[0]),j!==f&&(c[f]=G,delete c[j]),(g=l.cssHooks[f])&&"expand"in g)for(j in G=g.expand(G),delete c[f],G)j in c||(c[j]=G[j],d[j]=r);
else d[f]=r;
for(;
q<e;
q++)if(j=wb[q].call(m,b,c,m.opts))return j;
var u=m;
l.each(c,function(b,c){
for(var Y=(Za[b]||[]).concat(Za["*"]),d=0,ha=Y.length;
d<ha&&!Y[d].call(u,b,c);
d++);

});
return l.isFunction(m.opts.start)&&
m.opts.start.call(b,m),l.fx.timer(l.extend(p,{
anim:m,queue:m.opts.queue,elem:b
})),m.progress(m.opts.progress).done(m.opts.done,m.opts.complete).fail(m.opts.fail).always(m.opts.always)
}function p(b,c,d,j,l){
return new p.prototype.init(b,c,d,j,l)
}function u(b,c){
var d,j={
height:b
},l=0;
for(c=c?1:0;
4>l;
l+=2-c)d=Aa[l],j["margin"+d]=j["padding"+d]=b;
return c&&(j.opacity=j.width=b),j
}function F(b){
return l.isWindow(b)?b:9===b.nodeType?b.defaultView||b.parentWindow:!1
}var C,K,D=b.document,S=b.location,j=
b.navigator,n=b.jQuery,M=b.$,q=Array.prototype.push,G=Array.prototype.slice,X=Array.prototype.indexOf,fa=Object.prototype.toString,ba=Object.prototype.hasOwnProperty,ja=String.prototype.trim,l=function(b,c){
return new l.fn.init(b,c,C)
},Z=/[\-+]?(?:\d*\.|)\d+(?:[eE][\-+]?\d+|)/.source,xb=/\S/,pa=/\s+/,yb=/^[\s\uFEFF\xA0]+|[\s\uFEFF\xA0]+$/g,$a=/^(?:[^#<]*(<[\w\W]+>)[^>]*$|#([\w\-]*)$)/,Ka=/^<(\w+)\s*\/?>(?:<\/\1>|)$/,zb=/^[\],:{

}\s]*$/,Ab=/(?:^|:|,)(?:\s*\[)+/g,ab=/\\(?:["\\\/bfnrt]|u[\da-fA-F]{
4
})/g,
bb=/"[^"\\\r\n]*"|true|false|null|-?(?:\d\d*\.|)\d+(?:[eE][\-+]?\d+|)/g,cb=/^-ms-/,Bb=/-([\da-z])/gi,db=function(b,c){
return(c+"").toUpperCase()
},Ba=function(){
D.addEventListener?(D.removeEventListener("DOMContentLoaded",Ba,!1),l.ready()):"complete"===D.readyState&&(D.detachEvent("onreadystatechange",Ba),l.ready())
},La={

};
l.fn=l.prototype={
constructor:l,init:function(b,d,j){
var q,e;
if(!b)return this;
if(b.nodeType)return this.context=this[0]=b,this.length=1,this;
if("string"==typeof b){
"<"===b.charAt(0)&&
">"===b.charAt(b.length-1)&&3<=b.length?q=[null,b,null]:q=$a.exec(b);
if(q&&(q[1]||!d)){
if(q[1])return d=d instanceof l?d[0]:d,e=d&&d.nodeType?d.ownerDocument||d:D,b=l.parseHTML(q[1],e,!0),Ka.test(q[1])&&l.isPlainObject(d)&&this.attr.call(b,d,!0),l.merge(this,b);
if((d=D.getElementById(q[2]))&&d.parentNode){
if(d.id!==q[2])return j.find(b);
this.length=1;
this[0]=d
}return this.context=D,this.selector=b,this
}return!d||d.jquery?(d||j).find(b):this.constructor(d).find(b)
}return l.isFunction(b)?j.ready(b):
(b.selector!==c&&(this.selector=b.selector,this.context=b.context),l.makeArray(b,this))
},selector:"",jquery:"1.8.2",length:0,size:function(){
return this.length
},toArray:function(){
return G.call(this)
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
return this.pushStack(G.apply(this,arguments),"slice",G.call(arguments).join(","))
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

},m=1,f=arguments.length,r=!1;
"boolean"==typeof p&&(r=p,p=arguments[1]||{

},m=2);
"object"!=typeof p&&!l.isFunction(p)&&(p={

});
for(f===m&&(p=this,--m);
m<f;
m++)if(null!=(b=arguments[m]))for(d in b)j=p[d],q=b[d],p!==q&&(r&&q&&(l.isPlainObject(q)||(e=l.isArray(q)))?(e?(e=!1,n=j&&l.isArray(j)?j:[]):n=j&&l.isPlainObject(j)?j:{

},p[d]=l.extend(r,n,q)):q!==c&&(p[d]=q));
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
if(!D.body)return setTimeout(l.ready,1);
l.isReady=!0;
!0!==b&&0<--l.readyWait||(K.resolveWith(D,[l]),l.fn.trigger&&l(D).trigger("ready").off("ready"))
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
return null==b?String(b):La[fa.call(b)]||"object"
},isPlainObject:function(b){
if(!b||"object"!==l.type(b)||b.nodeType||l.isWindow(b))return!1;
try{
if(b.constructor&&!ba.call(b,"constructor")&&!ba.call(b.constructor.prototype,"isPrototypeOf"))return!1
}catch(d){
return!1
}for(var j in b);
return j===c||ba.call(b,j)
},isEmptyObject:function(b){
for(var c in b)return!1;
return!0
},error:function(b){
throw Error(b);

},parseHTML:function(b,c,d){
var j;
return!b||"string"!=typeof b?null:
("boolean"==typeof c&&(d=c,c=0),c=c||D,(j=Ka.exec(b))?[c.createElement(j[1])]:(j=l.buildFragment([b],c,d?null:[]),l.merge([],(j.cacheable?l.clone(j.fragment):j.fragment).childNodes)))
},parseJSON:function(c){
if(!c||"string"!=typeof c)return null;
c=l.trim(c);
if(b.JSON&&b.JSON.parse)return b.JSON.parse(c);
if(zb.test(c.replace(ab,"@").replace(bb,"]").replace(Ab,"")))return(new Function("return "+c))();
l.error("Invalid JSON: "+c)
},parseXML:function(Y){
var d,j;
if(!Y||"string"!=typeof Y)return null;
try{
b.DOMParser?
(j=new DOMParser,d=j.parseFromString(Y,"text/xml")):(d=new ActiveXObject("Microsoft.XMLDOM"),d.async="false",d.loadXML(Y))
}catch(q){
d=c
}return(!d||!d.documentElement||d.getElementsByTagName("parsererror").length)&&l.error("Invalid XML: "+Y),d
},noop:function(){

},globalEval:function(c){
c&&xb.test(c)&&(b.execScript||function(c){
b.eval.call(b,c)
})(c)
},camelCase:function(b){
return b.replace(cb,"ms-").replace(Bb,db)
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
},trim:ja&&!ja.call("\ufeff\u00a0")?function(b){
return null==b?"":ja.call(b)
}:function(b){
return null==b?"":(b+"").replace(yb,"")
},makeArray:function(b,c){
var d,j=c||[];
return null!=b&&(d=l.type(b),null==b.length||"string"===d||"function"===
d||"regexp"===d||l.isWindow(b)?q.call(j,b):l.merge(j,b)),j
},inArray:function(b,c,d){
var j;
if(c){
if(X)return X.call(c,b,d);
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
n=[],p=0,m=b.length;
if(b instanceof l||m!==c&&"number"==typeof m&&(0<m&&b[0]&&b[m-1]||0===m||l.isArray(b)))for(;
p<m;
p++)q=d(b[p],p,j),null!=q&&(n[n.length]=q);
else for(e in b)q=d(b[e],e,j),null!=q&&(n[n.length]=q);
return n.concat.apply([],n)
},guid:1,proxy:function(b,d){
var j,q,e;
return"string"==typeof d&&(j=b[d],d=b,b=j),l.isFunction(b)?(q=G.call(arguments,2),e=function(){
return b.apply(d,q.concat(G.call(arguments)))
},e.guid=b.guid=b.guid||l.guid++,e):c
},access:function(b,d,j,q,e,n,p){
var m,f=null==
j,r=0,G=b.length;
if(j&&"object"==typeof j){
for(r in j)l.access(b,d,r,j[r],1,n,q);
e=1
}else if(q!==c){
m=p===c&&l.isFunction(q);
f&&(m?(m=d,d=function(b,c,d){
return m.call(l(b),d)
}):(d.call(b,q),d=null));
if(d)for(;
r<G;
r++)d(b[r],j,m?q.call(b[r],r,d(b[r],j)):q,p);
e=1
}return e?b:f?d.call(b):G?d(b[0],j):n
},now:function(){
return(new Date).getTime()
}
});
l.ready.promise=function(c){
if(!K)if(K=l.Deferred(),"complete"===D.readyState)setTimeout(l.ready,1);
else if(D.addEventListener)D.addEventListener("DOMContentLoaded",
Ba,!1),b.addEventListener("load",l.ready,!1);
else{
D.attachEvent("onreadystatechange",Ba);
b.attachEvent("onload",l.ready);
var d=!1;
try{
d=null==b.frameElement&&D.documentElement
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
}return K.promise(c)
};
l.each("Boolean Number String Function Array Date RegExp Object".split(" "),function(b,c){
La["[object "+c+"]"]=c.toLowerCase()
});
C=l(D);
var Ma={

};
l.Callbacks=function(b){
var d;
if("string"==
typeof b){
if(!(d=Ma[b])){
d=b;
var j=Ma[d]={

};
d=(l.each(d.split(pa),function(b,c){
j[c]=!0
}),j)
}
}else d=l.extend({

},b);
b=d;
var q,e,n,p,m,f,r=[],G=!b.once&&[],g=function(c){
q=b.memory&&c;
e=!0;
f=p||0;
p=0;
m=r.length;
for(n=!0;
r&&f<m;
f++)if(!1===r[f].apply(c[0],c[1])&&b.stopOnFalse){
q=!1;
break
}n=!1;
r&&(G?G.length&&g(G.shift()):q?r=[]:u.disable())
},u={
add:function(){
if(r){
var c=r.length;
(function Pc(c){
l.each(c,function(c,d){
var j=l.type(d);
"function"===j&&(!b.unique||!u.has(d))?r.push(d):d&&d.length&&"string"!==
j&&Pc(d)
})
})(arguments);
n?m=r.length:q&&(p=c,g(q))
}return this
},remove:function(){
return r&&l.each(arguments,function(b,c){
for(var d;
-1<(d=l.inArray(c,r,d));
)r.splice(d,1),n&&(d<=m&&m--,d<=f&&f--)
}),this
},has:function(b){
return-1<l.inArray(b,r)
},empty:function(){
return r=[],this
},disable:function(){
return r=G=q=c,this
},disabled:function(){
return!r
},lock:function(){
return G=c,q||u.disable(),this
},locked:function(){
return!G
},fireWith:function(b,c){
return c=c||[],c=[b,c.slice?c.slice():c],r&&(!e||G)&&
(n?G.push(c):g(c)),this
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
return l.Deferred(function(d){
l.each(c,function(c,
Y){
var j=Y[0],e=b[c];
q[Y[1]](l.isFunction(e)?function(){
var b=e.apply(this,arguments);
b&&l.isFunction(b.promise)?b.promise().done(d.resolve).fail(d.reject).progress(d.notify):d[j+"With"](this===q?d:this,[b])
}:d[j])
});
b=null
}).promise()
},promise:function(b){
return null!=b?l.extend(b,j):j
}
},q={

};
return j.pipe=j.then,l.each(c,function(b,Y){
var l=Y[2],e=Y[3];
j[Y[1]]=l.add;
e&&l.add(function(){
d=e
},c[b^1][2].disable,c[2][2].lock);
q[Y[0]]=l.fire;
q[Y[0]+"With"]=l.fireWith
}),j.promise(q),b&&b.call(q,q),q
},
when:function(b){
var c=0,d=G.call(arguments),j=d.length,q=1!==j||b&&l.isFunction(b.promise)?j:0,e=1===q?b:l.Deferred(),n=function(b,c,d){
return function(Y){
c[b]=this;
d[b]=1<arguments.length?G.call(arguments):Y;
d===p?e.notifyWith(c,d):--q||e.resolveWith(c,d)
}
},p,m,f;
if(1<j){
p=Array(j);
m=Array(j);
for(f=Array(j);
c<j;
c++)d[c]&&l.isFunction(d[c].promise)?d[c].promise().done(n(c,f,d)).fail(e.reject).progress(n(c,m,p)):--q
}return q||e.resolveWith(f,d),e.promise()
}
});
var Cb=l,Na,ca,Ca,qa,va,Da,ea,ra,Ea,Oa,
ta,eb,W=D.createElement("div");
W.setAttribute("className","t");
W.innerHTML="  <link/><table></table><a href='/a'>a</a><input type='checkbox'/>";
Ca=W.getElementsByTagName("*");
qa=W.getElementsByTagName("a")[0];
qa.style.cssText="top:1px;
float:left;
opacity:.5";
if(!Ca||!Ca.length)Na={

};
else{
va=D.createElement("select");
Da=va.appendChild(D.createElement("option"));
ea=W.getElementsByTagName("input")[0];
ca={
leadingWhitespace:3===W.firstChild.nodeType,tbody:!W.getElementsByTagName("tbody").length,htmlSerialize:!!W.getElementsByTagName("link").length,
style:/top/.test(qa.getAttribute("style")),hrefNormalized:"/a"===qa.getAttribute("href"),opacity:/^0.5/.test(qa.style.opacity),cssFloat:!!qa.style.cssFloat,checkOn:"on"===ea.value,optSelected:Da.selected,getSetAttribute:"t"!==W.className,enctype:!!D.createElement("form").enctype,html5Clone:"<:nav></:nav>"!==D.createElement("nav").cloneNode(!0).outerHTML,boxModel:"CSS1Compat"===D.compatMode,submitBubbles:!0,changeBubbles:!0,focusinBubbles:!1,deleteExpando:!0,noCloneEvent:!0,inlineBlockNeedsLayout:!1,
shrinkWrapBlocks:!1,reliableMarginRight:!0,boxSizingReliable:!0,pixelPosition:!1
};
ea.checked=!0;
ca.noCloneChecked=ea.cloneNode(!0).checked;
va.disabled=!0;
ca.optDisabled=!Da.disabled;
try{
delete W.test
}catch(Qb){
ca.deleteExpando=!1
}!W.addEventListener&&W.attachEvent&&W.fireEvent&&(W.attachEvent("onclick",eb=function(){
ca.noCloneEvent=!1
}),W.cloneNode(!0).fireEvent("onclick"),W.detachEvent("onclick",eb));
ea=D.createElement("input");
ea.value="t";
ea.setAttribute("type","radio");
ca.radioValue="t"===ea.value;

ea.setAttribute("checked","checked");
ea.setAttribute("name","t");
W.appendChild(ea);
ra=D.createDocumentFragment();
ra.appendChild(W.lastChild);
ca.checkClone=ra.cloneNode(!0).cloneNode(!0).lastChild.checked;
ca.appendChecked=ea.checked;
ra.removeChild(ea);
ra.appendChild(W);
if(W.attachEvent)for(Oa in{
submit:!0,change:!0,focusin:!0
})Ea="on"+Oa,(ta=Ea in W)||(W.setAttribute(Ea,"return;
"),ta="function"==typeof W[Ea]),ca[Oa+"Bubbles"]=ta;
Na=(l(function(){
var c,d,j,l,q=D.getElementsByTagName("body")[0];
q&&(c=
D.createElement("div"),c.style.cssText="visibility:hidden;
border:0;
width:0;
height:0;
position:static;
top:0;
margin-top:1px",q.insertBefore(c,q.firstChild),d=D.createElement("div"),c.appendChild(d),d.innerHTML="<table><tr><td></td><td>t</td></tr></table>",j=d.getElementsByTagName("td"),j[0].style.cssText="padding:0;
margin:0;
border:0;
display:none",ta=0===j[0].offsetHeight,j[0].style.display="",j[1].style.display="none",ca.reliableHiddenOffsets=ta&&0===j[0].offsetHeight,d.innerHTML="",d.style.cssText=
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
}).width,l=D.createElement("div"),l.style.cssText=d.style.cssText="padding:0;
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
}),ra.removeChild(W),Ca=qa=va=Da=ea=ra=W=null,ca)
}Cb.support=Na;
var tb=/(?:\{
[\s\S]*\
}|\[[\s\S]*\])$/,sb=/([A-Z])/g;
l.extend({
cache:{

},deletedIds:[],uuid:0,expando:"jQuery"+(l.fn.jquery+Math.random()).replace(/\D/g,""),noData:{
embed:!0,object:"clsid:D27CDB6E-AE6D-11cf-96B8-444553540000",applet:!0
},hasData:function(b){
return b=b.nodeType?l.cache[b[l.expando]]:b[l.expando],!!b&&!e(b)
},data:function(b,d,j,q){
if(l.acceptData(b)){
var e,n,p=l.expando,m="string"==
typeof d,f=b.nodeType,r=f?l.cache:b,G=f?b[p]:b[p]&&p;
if(G&&r[G]&&(q||r[G].data)||!(m&&j===c)){
G||(f?b[p]=G=l.deletedIds.pop()||l.guid++:G=p);
r[G]||(r[G]={

},f||(r[G].toJSON=l.noop));
if("object"==typeof d||"function"==typeof d)q?r[G]=l.extend(r[G],d):r[G].data=l.extend(r[G].data,d);
return e=r[G],q||(e.data||(e.data={

}),e=e.data),j!==c&&(e[l.camelCase(d)]=j),m?(n=e[d],null==n&&(n=e[l.camelCase(d)])):n=e,n
}
}
},removeData:function(b,c,d){
if(l.acceptData(b)){
var j,q,n,p=b.nodeType,m=p?l.cache:b,f=p?b[l.expando]:
l.expando;
if(m[f]){
if(c&&(j=d?m[f]:m[f].data)){
l.isArray(c)||(c in j?c=[c]:(c=l.camelCase(c),c in j?c=[c]:c=c.split(" ")));
q=0;
for(n=c.length;
q<n;
q++)delete j[c[q]];
if(!(d?e:l.isEmptyObject)(j))return
}if(d||!(delete m[f].data,!e(m[f])))p?l.cleanData([b],!0):l.support.deleteExpando||m!=m.window?delete m[f]:m[f]=null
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
var q,e,n,p,m,f=this[0],r=0,G=null;
if(b===c){
if(this.length&&(G=l.data(f),1===f.nodeType&&!l._data(f,"parsedAttrs"))){
n=f.attributes;
for(m=n.length;
r<m;
r++)p=n[r].name,p.indexOf("data-")||(p=l.camelCase(p.substring(5)),d(f,p,G[p]));
l._data(f,"parsedAttrs",!0)
}return G
}return"object"==typeof b?this.each(function(){
l.data(this,b)
}):(q=b.split(".",2),q[1]=q[1]?"."+q[1]:"",e=q[1]+"!",l.access(this,function(j){
if(j===c)return G=this.triggerHandler("getData"+e,[q[0]]),G===c&&f&&(G=l.data(f,b),G=d(f,
b,G)),G===c&&q[1]?this.data(q[0]):G;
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
var j,q=1,e=l.Deferred(),n=this,p=this.length,m=function(){
--q||e.resolveWith(n,[n])
};
"string"!=typeof b&&(d=b,b=
c);
for(b=b||"fx";
p--;
)(j=l._data(n[p],b+"queueHooks"))&&j.empty&&(q++,j.empty.add(m));
return m(),e.promise(d)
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
}catch(d){

}
})
},addClass:function(b){
var c,d,j,q,e,n,p;
if(l.isFunction(b))return this.each(function(c){
l(this).addClass(b.call(this,c,this.className))
});
if(b&&"string"==typeof b){
c=b.split(pa);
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
var d,j,q,e,n,p,m;
if(l.isFunction(b))return this.each(function(c){
l(this).removeClass(b.call(this,c,this.className))
});
if(b&&"string"==typeof b||b===c){
d=(b||"").split(pa);
p=0;
for(m=this.length;
p<m;
p++)if(q=this[p],1===q.nodeType&&q.className){
j=(" "+q.className+" ").replace(Qa," ");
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
if("string"===d)for(var q,e=0,n=l(this),p=c,m=b.split(pa);
q=m[e++];
)p=j?p:!n.hasClass(q),n[p?"addClass":"removeClass"](q);
else if("undefined"===d||"boolean"===d)this.className&&l._data(this,"__className__",this.className),this.className=this.className||!1===b?"":l._data(this,"__className__")||
""
})
},hasClass:function(b){
b=" "+b+" ";
for(var c=0,d=this.length;
c<d;
c++)if(1===this[c].nodeType&&0<=(" "+this[c].className+" ").replace(Qa," ").indexOf(b))return!0;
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
if(e)return d=l.valHooks[e.type]||l.valHooks[e.nodeName.toLowerCase()],d&&"get"in d&&(j=d.get(e,"value"))!==c?j:(j=e.value,"string"==typeof j?j.replace(gb,""):null==j?"":j)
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
(q=1!==p||!l.isXMLDoc(b))&&(d=d.toLowerCase(),n=l.attrHooks[d]||(kb.test(d)?fb:la));
if(j!==c){
if(null===j){
l.removeAttr(b,d);
return
}return n&&"set"in n&&q&&(e=n.set(b,j,d))!==c?e:(b.setAttribute(d,j+""),j)
}return n&&"get"in n&&q&&null!==(e=n.get(b,d))?e:(e=b.getAttribute(d),null===e?c:e)
}
},removeAttr:function(b,c){
var d,j,q,e,n=0;
if(c&&1===b.nodeType)for(j=c.split(pa);
n<j.length;
n++)(q=j[n])&&(d=l.propFix[q]||q,e=kb.test(q),e||l.attr(b,q,
""),b.removeAttribute(Ra?q:d),e&&d in b&&(b[d]=!1))
},attrHooks:{
type:{
set:function(b,c){
if(hb.test(b.nodeName)&&b.parentNode)l.error("type property can't be changed");
else if(!l.support.radioValue&&"radio"===c&&l.nodeName(b,"input")){
var d=b.value;
return b.setAttribute("type",c),d&&(b.value=d),c
}
}
},value:{
get:function(b,c){
return la&&l.nodeName(b,"button")?la.get(b,c):c in b?b.value:null
},set:function(b,c,d){
if(la&&l.nodeName(b,"button"))return la.set(b,c,d);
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
return d&&d.specified?parseInt(d.value,10):ib.test(b.nodeName)||jb.test(b.nodeName)&&b.href?0:c
}
}
}
});
fb={
get:function(b,d){
var j,q=l.prop(b,d);
return!0===q||"boolean"!=typeof q&&(j=b.getAttributeNode(d))&&!1!==j.nodeValue?d.toLowerCase():c
},set:function(b,c,d){
var j;
return!1===c?l.removeAttr(b,d):(j=l.propFix[d]||d,j in b&&(b[j]=!0),b.setAttribute(d,d.toLowerCase())),d
}
};
Ra||(Pa={
name:!0,id:!0,coords:!0
},la=l.valHooks.button={
get:function(b,d){
var j;
return j=b.getAttributeNode(d),
j&&(Pa[d]?""!==j.value:j.specified)?j.value:c
},set:function(b,c,d){
var j=b.getAttributeNode(d);
return j||(j=D.createAttribute(d),b.setAttributeNode(j)),j.value=c+""
}
},l.each(["width","height"],function(b,c){
l.attrHooks[c]=l.extend(l.attrHooks[c],{
set:function(b,d){
if(""===d)return b.setAttribute(c,"auto"),d
}
})
}),l.attrHooks.contenteditable={
get:la.get,set:function(b,c,d){
""===c&&(c="false");
la.set(b,c,d)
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
var Fa=/^(?:textarea|input|select)$/i,lb=/^([^\.]*|)(?:\.(.+)|)$/,mb=/(?:^|\s)hover(\.\S+|)\b/,nb=/^key/,ob=/^(?:mouse|contextmenu)|click/,Sa=/^(?:focusinfocus|focusoutblur)$/,Ta=function(b){
return l.event.special.hover?b:b.replace(mb,
"mouseenter$1 mouseleave$1")
};
l.event={
add:function(b,d,j,q,e){
var n,p,m,f,r,G,g,u,C;
if(!(3===b.nodeType||8===b.nodeType||!d||!j||!(n=l._data(b)))){
j.handler&&(g=j,j=g.handler,e=g.selector);
j.guid||(j.guid=l.guid++);
(m=n.events)||(n.events=m={

});
(p=n.handle)||(n.handle=p=function(b){
return"undefined"!=typeof l&&(!b||l.event.triggered!==b.type)?l.event.dispatch.apply(p.elem,arguments):c
},p.elem=b);
d=l.trim(Ta(d)).split(" ");
for(n=0;
n<d.length;
n++){
f=lb.exec(d[n])||[];
r=f[1];
G=(f[2]||"").split(".").sort();

C=l.event.special[r]||{

};
r=(e?C.delegateType:C.bindType)||r;
C=l.event.special[r]||{

};
f=l.extend({
type:r,origType:f[1],data:q,handler:j,guid:j.guid,selector:e,needsContext:e&&l.expr.match.needsContext.test(e),namespace:G.join(".")
},g);
u=m[r];
if(!u&&(u=m[r]=[],u.delegateCount=0,!C.setup||!1===C.setup.call(b,q,G,p)))b.addEventListener?b.addEventListener(r,p,!1):b.attachEvent&&b.attachEvent("on"+r,p);
C.add&&(C.add.call(b,f),f.handler.guid||(f.handler.guid=j.guid));
e?u.splice(u.delegateCount++,0,f):u.push(f);

l.event.global[r]=!0
}b=null
}
},global:{

},remove:function(b,c,d,j,q){
var e,n,p,m,f,r,G,g,u,C,X=l.hasData(b)&&l._data(b);
if(X&&(G=X.events)){
c=l.trim(Ta(c||"")).split(" ");
for(e=0;
e<c.length;
e++)if(n=lb.exec(c[e])||[],p=m=n[1],n=n[2],p){
g=l.event.special[p]||{

};
p=(j?g.delegateType:g.bindType)||p;
u=G[p]||[];
f=u.length;
n=n?RegExp("(^|\\.)"+n.split(".").sort().join("\\.(?:.*\\.|)")+"(\\.|$)"):null;
for(r=0;
r<u.length;
r++)C=u[r],(q||m===C.origType)&&(!d||d.guid===C.guid)&&(!n||n.test(C.namespace))&&(!j||
j===C.selector||"**"===j&&C.selector)&&(u.splice(r--,1),C.selector&&u.delegateCount--,g.remove&&g.remove.call(b,C));
0===u.length&&f!==u.length&&((!g.teardown||!1===g.teardown.call(b,n,X.handle))&&l.removeEvent(b,p,X.handle),delete G[p])
}else for(p in G)l.event.remove(b,p+c[e],d,j,!0);
l.isEmptyObject(G)&&(delete X.handle,l.removeData(b,"events",!0))
}
},customEvent:{
getData:!0,setData:!0,changeData:!0
},trigger:function(d,j,q,e){
if(!q||3!==q.nodeType&&8!==q.nodeType){
var n,p,m,f,r,G,g,u=d.type||d;
f=[];

if(!Sa.test(u+l.event.triggered)&&(0<=u.indexOf("!")&&(u=u.slice(0,-1),n=!0),0<=u.indexOf(".")&&(f=u.split("."),u=f.shift(),f.sort()),q&&!l.event.customEvent[u]||l.event.global[u]))if(d="object"==typeof d?d[l.expando]?d:new l.Event(u,d):new l.Event(u),d.type=u,d.isTrigger=!0,d.exclusive=n,d.namespace=f.join("."),d.namespace_re=d.namespace?RegExp("(^|\\.)"+f.join("\\.(?:.*\\.|)")+"(\\.|$)"):null,f=0>u.indexOf(":")?"on"+u:"",q){
if(d.result=c,d.target||(d.target=q),j=null!=j?l.makeArray(j):[],j.unshift(d),
r=l.event.special[u]||{

},!(r.trigger&&!1===r.trigger.apply(q,j))){
g=[[q,r.bindType||u]];
if(!e&&!r.noBubble&&!l.isWindow(q)){
p=r.delegateType||u;
n=Sa.test(p+u)?q:q.parentNode;
for(m=q;
n;
n=n.parentNode)g.push([n,p]),m=n;
m===(q.ownerDocument||D)&&g.push([m.defaultView||m.parentWindow||b,p])
}for(p=0;
p<g.length&&!d.isPropagationStopped();
p++)n=g[p][0],d.type=g[p][1],(G=(l._data(n,"events")||{

})[d.type]&&l._data(n,"handle"))&&G.apply(n,j),(G=f&&n[f])&&l.acceptData(n)&&G.apply&&!1===G.apply(n,j)&&d.preventDefault();

return d.type=u,!e&&!d.isDefaultPrevented()&&(!r._default||!1===r._default.apply(q.ownerDocument,j))&&("click"!==u||!l.nodeName(q,"a"))&&l.acceptData(q)&&f&&q[u]&&("focus"!==u&&"blur"!==u||0!==d.target.offsetWidth)&&!l.isWindow(q)&&(m=q[f],m&&(q[f]=null),l.event.triggered=u,q[u](),l.event.triggered=c,m&&(q[f]=m)),d.result
}
}else for(p in q=l.cache,q)q[p].events&&q[p].events[u]&&l.event.trigger(d,j,q[p].handle.elem,!0)
}
},dispatch:function(d){
d=l.event.fix(d||b.event);
var j,q,e,n,p,m,f=(l._data(this,
"events")||{

})[d.type]||[],r=f.delegateCount,g=G.call(arguments),u=!d.exclusive&&!d.namespace,C=l.event.special[d.type]||{

},X=[];
g[0]=d;
d.delegateTarget=this;
if(!(C.preDispatch&&!1===C.preDispatch.call(this,d))){
if(r&&(!d.button||"click"!==d.type))for(q=d.target;
q!=this;
q=q.parentNode||this)if(!0!==q.disabled||"click"!==d.type){
n={

};
p=[];
for(j=0;
j<r;
j++)e=f[j],m=e.selector,n[m]===c&&(n[m]=e.needsContext?0<=l(m,this).index(q):l.find(m,this,null,[q]).length),n[m]&&p.push(e);
p.length&&X.push({
elem:q,
matches:p
})
}f.length>r&&X.push({
elem:this,matches:f.slice(r)
});
for(j=0;
j<X.length&&!d.isPropagationStopped();
j++){
n=X[j];
d.currentTarget=n.elem;
for(q=0;
q<n.matches.length&&!d.isImmediatePropagationStopped();
q++)if(e=n.matches[q],u||!d.namespace&&!e.namespace||d.namespace_re&&d.namespace_re.test(e.namespace))d.data=e.data,d.handleObj=e,e=((l.event.special[e.origType]||{

}).handle||e.handler).apply(n.elem,g),e!==c&&(d.result=e,!1===e&&(d.preventDefault(),d.stopPropagation()))
}return C.postDispatch&&
C.postDispatch.call(this,d),d.result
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
return null==b.pageX&&null!=d.clientX&&(j=b.target.ownerDocument||D,q=j.documentElement,e=j.body,b.pageX=d.clientX+(q&&q.scrollLeft||e&&e.scrollLeft||0)-(q&&q.clientLeft||e&&e.clientLeft||0),b.pageY=d.clientY+(q&&q.scrollTop||e&&e.scrollTop||0)-(q&&q.clientTop||e&&e.clientTop||0)),!b.relatedTarget&&n&&(b.relatedTarget=n===b.target?d.toElement:n),!b.which&&l!==c&&(b.which=l&1?1:l&2?3:l&4?2:0),b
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
return b.target||(b.target=j.srcElement||D),3===b.target.nodeType&&(b.target=b.target.parentNode),b.metaKey=!!b.metaKey,q.filter?q.filter(b,j):b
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
l.removeEvent=D.removeEventListener?function(b,c,d){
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
var d=0,j=function(b){
l.event.simulate(c,b.target,l.event.fix(b),!0)
};
l.event.special[c]={
setup:function(){
0===d++&&D.addEventListener(b,j,!0)
},teardown:function(){
0===--d&&D.removeEventListener(b,j,!0)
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
nb.test(c)&&(l.event.fixHooks[c]=l.event.keyHooks);
ob.test(c)&&(l.event.fixHooks[c]=l.event.mouseHooks)
});
var pb=b,T=function(b,c,d,j){
d=d||[];
c=c||ma;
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
if(q[2])return Ua.apply(d,Va.call(c.getElementsByTagName(b),0)),d;
if((n=q[3])&&mc&&c.getElementsByClassName)return Ua.apply(d,Va.call(c.getElementsByClassName(n),0)),d
}return Rb(b.replace(Eb,"$1"),c,d,j,l)
},ua=function(b){
return function(c){
return"input"===c.nodeName.toLowerCase()&&c.type===b
}
},Wa=function(b){
return function(c){
var d=c.nodeName.toLowerCase();
return("input"===d||"button"===d)&&c.type===b
}
},oa=function(b){
return na(function(c){
return c=
+c,na(function(d,j){
for(var q,e=b([],d.length,c),l=e.length;
l--;
)d[q=e[l]]&&(d[q]=!(j[q]=d[q]))
})
})
},wa=function(b,c,d){
if(b===c)return d;
for(b=b.nextSibling;
b;
){
if(b===c)return-1;
b=b.nextSibling
}return 1
},xa=function(b,c){
var d,j,q,e,l,n,p;
if(l=nc[da][b])return c?0:l.slice(0);
l=b;
n=[];
for(p=aa.preFilter;
l;
){
if(!d||(j=Rc.exec(l)))j&&(l=l.slice(j[0].length)),n.push(q=[]);
d=!1;
if(j=Sc.exec(l))q.push(d=new oc(j.shift())),l=l.slice(d.length),d.type=j[0].replace(Eb," ");
for(e in aa.filter)(j=Fb[e].exec(l))&&
(!p[e]||(j=p[e](j,ma,!0)))&&(q.push(d=new oc(j.shift())),l=l.slice(d.length),d.type=e,d.matches=j);
if(!d)break
}return c?l.length:l?T.error(b):nc(b,n).slice(0)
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
}else for(var n,p=qb+" "+e+" ",m=p+Sb;
c=c[j];
)if(q||1===c.nodeType){
if((n=c[da])===m)return c.sizset;
if("string"==typeof n&&
0===n.indexOf(p)){
if(c.sizset)return c
}else{
c[da]=m;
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
for(var e,l=[],n=0,p=b.length,m=null!=c;
n<p;
n++)if(e=b[n])if(!d||d(e,j,q))l.push(e),m&&c.push(n);
return l
},Vb=function(b,c,d,j,q,e){
return j&&!j[da]&&(j=Vb(j)),q&&!q[da]&&(q=Vb(q,e)),na(function(e,l,n,p){
if(!e||!q){
var m,f,r=[],G=[],g=l.length;
if(!(f=e)){
f=c||"*";

var u=n.nodeType?[n]:n,C=[];
m=0;
for(var X=u.length;
m<X;
m++)T(f,u[m],C,e);
f=C
}u=b&&(e||!c)?Gb(f,r,b,n,p):f;
C=d?q||(e?b:g||j)?[]:l:u;
d&&d(u,C,n,p);
if(j){
f=Gb(C,G);
j(f,[],n,p);
for(n=f.length;
n--;
)if(m=f[n])C[G[n]]=!(u[G[n]]=m)
}if(e)for(n=b&&C.length;
n--;
){
if(m=C[n])e[r[n]]=!(l[r[n]]=m)
}else C=Gb(C===l?C.splice(g,C.length):C),q?q(null,l,C,p):Ua.apply(l,C)
}
})
},Wb=function(b){
var c,d,j,q=b.length,e=aa.relative[b[0].type];
d=e||aa.relative[" "];
for(var l=e?1:0,n=Tb(function(b){
return b===c
},d,!0),p=Tb(function(b){
return-1<
pc.call(c,b)
},d,!0),m=[function(b,d,j){
return!e&&(j||d!==Hb)||((c=d).nodeType?n(b,d,j):p(b,d,j))
}];
l<q;
l++)if(d=aa.relative[b[l].type])m=[Tb(Ub(m),d)];
else{
d=aa.filter[b[l].type].apply(null,b[l].matches);
if(d[da]){
for(j=++l;
j<q&&!aa.relative[b[j].type];
j++);
return Vb(1<l&&Ub(m),1<l&&b.slice(0,l-1).join("").replace(Eb,"$1"),d,l<j&&Wb(b.slice(l,j)),j<q&&Wb(b=b.slice(j)),j<q&&b.join(""))
}m.push(d)
}return Ub(m)
},Rb=function(b,c,d,j,q){
var e,l,n,p,m=xa(b);
if(!j&&1===m.length){
l=m[0]=m[0].slice(0);
if(2<
l.length&&"ID"===(n=l[0]).type&&9===c.nodeType&&!q&&aa.relative[l[1].type]){
c=aa.find.ID(n.matches[0].replace(Ga,""),c,q)[0];
if(!c)return d;
b=b.slice(l.shift().length)
}for(e=Fb.POS.test(b)?-1:l.length-1;
0<=e;
e--){
n=l[e];
if(aa.relative[p=n.type])break;
if(p=aa.find[p])if(j=p(n.matches[0].replace(Ga,""),Xb.test(l[0].type)&&c.parentNode||c,q)){
l.splice(e,1);
b=j.length&&l.join("");
if(!b)return Ua.apply(d,Va.call(j,0)),d;
break
}
}
}return Yb(b,m)(j,c,q,d,Xb.test(b)),d
},qc=function(){

},Sb,Zb,aa,Ib,Db,lc,Yb,
$b,rb,Hb,rc=!0,da=("sizcache"+Math.random()).replace(".",""),oc=String,ma=pb.document,ka=ma.documentElement,qb=0,Tc=0,Uc=[].pop,Ua=[].push,Va=[].slice,pc=[].indexOf||function(b){
for(var c=0,d=this.length;
c<d;
c++)if(this[c]===b)return c;
return-1
},na=function(b,c){
return b[da]=null==c||c,b
},ac=function(){
var b={

},c=[];
return na(function(d,j){
return c.push(d)>aa.cacheLength&&delete b[c.shift()],b[d]=j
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
}catch(d){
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
b.id=da+0;
b.innerHTML="<a name='"+da+"'></a><div name='"+da+"'></div>";
ka.insertBefore(b,ka.firstChild);
var c=ma.getElementsByName&&
ma.getElementsByName(da).length===2+ma.getElementsByName(da+0).length;
return Zb=!ma.getElementById(da),ka.removeChild(b),c
});
try{
Va.call(ka.childNodes,0)[0].nodeType
}catch(Jd){
Va=function(b){
for(var c,d=[];
c=this[b];
b++)d.push(c);
return d
}
}T.matches=function(b,c){
return T(b,null,null,c)
};
T.matchesSelector=function(b,c){
return 0<T(c,null,null,[b]).length
};
Ib=T.getText=function(b){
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
Db=T.isXML=function(b){
return(b=b&&(b.ownerDocument||b).documentElement)?"HTML"!==b.nodeName:!1
};
lc=T.contains=ka.contains?function(b,c){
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
T.attr=function(b,c){
var d,j=Db(b);
return j||(c=c.toLowerCase()),(d=aa.attrHandle[c])?d(b):j||$c?b.getAttribute(c):(d=b.getAttributeNode(c),d?"boolean"==typeof b[c]?b[c]?c:null:d.specified?d.value:null:null)
};
aa=T.selectors={
cacheLength:50,createPseudo:na,match:Fb,attrHandle:Zc?{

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
return b[1]=b[1].replace(Ga,""),b[3]=(b[4]||b[5]||"").replace(Ga,""),"~="===b[2]&&(b[3]=" "+b[3]+" "),b.slice(0,4)
},CHILD:function(b){
return b[1]=b[1].toLowerCase(),"nth"===b[1]?(b[2]||T.error(b[0]),b[3]=+(b[3]?b[4]+(b[5]||1):
2*("even"===b[2]||"odd"===b[2])),b[4]=+(b[6]+b[7]||"odd"===b[2])):b[2]&&T.error(b[0]),b
},PSEUDO:function(b){
var c,d;
if(Fb.CHILD.test(b[0]))return null;
if(b[3])b[2]=b[3];
else if(c=b[4])Vc.test(c)&&(d=xa(c,!0))&&(d=c.indexOf(")",c.length-d)-c.length)&&(c=c.slice(0,d),b[0]=b[0].slice(0,d)),b[2]=c;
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
var c=sc[da][b];
return c||(c=sc(b,RegExp("(^|[\\x20\\t\\r\\n\\f])"+b+"([\\x20\\t\\r\\n\\f]|$)"))),function(b){
return c.test(b.className||"undefined"!==typeof b.getAttribute&&b.getAttribute("class")||"")
}
},ATTR:function(b,c,d){
return function(j){
j=T.attr(j,b);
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
var d,j=aa.pseudos[b]||aa.setFilters[b.toLowerCase()]||T.error("unsupported pseudo: "+b);
return j[da]?j(c):1<j.length?(d=[b,b,"",c],aa.setFilters.hasOwnProperty(b.toLowerCase())?na(function(b,d){
for(var q,e=j(b,c),l=e.length;
l--;
)q=pc.call(b,e[l]),b[q]=!(d[q]=e[l])
}):function(b){
return j(b,0,d)
}):j
}
},pseudos:{
not:na(function(b){
var c=[],d=[],j=Yb(b.replace(Eb,
"$1"));
return j[da]?na(function(b,c,d,q){
q=j(b,null,q,[]);
for(var e=b.length;
e--;
)if(d=q[e])b[e]=!(c[e]=d)
}):function(b,q,e){
return c[0]=b,j(c,null,e,d),!d.pop()
}
}),has:na(function(b){
return function(c){
return 0<T(b,c).length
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
return!aa.pseudos.empty(b)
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
c,d){
return[0>d?d+c:d]
}),even:oa(function(b,c){
for(var d=0;
d<c;
d+=2)b.push(d);
return b
}),odd:oa(function(b,c){
for(var d=1;
d<c;
d+=2)b.push(d);
return b
}),lt:oa(function(b,c,d){
for(c=0>d?d+c:d;
0<=--c;
)b.push(c);
return b
}),gt:oa(function(b,c,d){
for(d=0>d?d+c:d;
++d<c;
)b.push(d);
return b
})
}
};
$b=ka.compareDocumentPosition?function(b,c){
return b===c?(rb=!0,0):(!b.compareDocumentPosition||!c.compareDocumentPosition?b.compareDocumentPosition:b.compareDocumentPosition(c)&4)?-1:1
}:function(b,c){
if(b===c)return rb=
!0,0;
if(b.sourceIndex&&c.sourceIndex)return b.sourceIndex-c.sourceIndex;
var d,j,q=[],e=[];
d=b.parentNode;
j=c.parentNode;
var l=d;
if(d===j)return wa(b,c);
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
l++)if(q[l]!==e[l])return wa(q[l],e[l]);
return l===d?wa(b,e[l],-1):wa(q[l],c,1)
};
[0,0].sort($b);
rc=!rb;
T.uniqueSort=function(b){
var c,d=1;
rb=rc;
b.sort($b);
if(rb)for(;
c=b[d];
d++)c===b[d-1]&&b.splice(d--,1);

return b
};
T.error=function(b){
throw Error("Syntax error, unrecognized expression: "+b);

};
Yb=T.compile=function(b,c){
var d,j=[],q=[],e=tc[da][b];
if(!e){
c||(c=xa(b));
for(d=c.length;
d--;
)e=Wb(c[d]),e[da]?j.push(e):q.push(e);
var l=0<j.length,n=0<q.length,p=function(b,c,d,e,m){
var f,r,G=[],g=0,u="0",C=b&&[],Y=null!=m,X=Hb,M=b||n&&aa.find.TAG("*",m&&c.parentNode||c),F=qb+=null==X?1:Math.E;
for(Y&&(Hb=c!==ma&&c,Sb=p.el);
null!=(m=M[u]);
u++){
if(n&&m){
for(f=0;
r=q[f];
f++)if(r(m,c,d)){
e.push(m);
break
}Y&&(qb=F,
Sb=++p.el)
}l&&((m=!r&&m)&&g--,b&&C.push(m))
}g+=u;
if(l&&u!==g){
for(f=0;
r=j[f];
f++)r(C,G,c,d);
if(b){
if(0<g)for(;
u--;
)!C[u]&&!G[u]&&(G[u]=Uc.call(e));
G=Gb(G)
}Ua.apply(e,G);
Y&&!b&&0<G.length&&1<g+j.length&&T.uniqueSort(e)
}return Y&&(qb=F,Hb=X),C
};
d=(p.el=0,l?na(p):p);
e=tc(b,d)
}return e
};
if(ma.querySelectorAll){
var vc,bd=Rb,cd=/'|\\/g,dd=/\=[\x20\t\r\n\f]*([^'"\]]*)[\x20\t\r\n\f]*\]/g,sa=[":focus"],Jb=[":active",":focus"],Kb=ka.matchesSelector||ka.mozMatchesSelector||ka.webkitMatchesSelector||ka.oMatchesSelector||
ka.msMatchesSelector;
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
Rb=function(b,c,d,j,q){
if(!j&&!q&&(!sa||!sa.test(b))){
var e,l,n=!0,p=da;
l=c;
e=9===c.nodeType&&b;
if(1===c.nodeType&&"object"!==c.nodeName.toLowerCase()){
e=xa(b);
(n=c.getAttribute("id"))?p=n.replace(cd,"\\$&"):c.setAttribute("id",p);
p="[id='"+p+"'] ";
for(l=e.length;
l--;
)e[l]=p+e[l].join("");
l=Xb.test(b)&&c.parentNode||c;
e=e.join(",")
}if(e)try{
return Ua.apply(d,Va.call(l.querySelectorAll(e),0)),d
}catch(m){

}finally{
n||c.removeAttribute("id")
}
}return bd(b,
c,d,j,q)
};
Kb&&(ya(function(b){
vc=Kb.call(b,"div");
try{
Kb.call(b,"[test!='']:sizzle"),Jb.push("!=",bc)
}catch(c){

}
}),Jb=RegExp(Jb.join("|")),T.matchesSelector=function(b,c){
c=c.replace(dd,"='$1']");
if(!Db(b)&&!Jb.test(c)&&(!sa||!sa.test(c)))try{
var d=Kb.call(b,c);
if(d||vc||b.document&&11!==b.document.nodeType)return d
}catch(j){

}return 0<T(c,null,null,[b]).length
})
}aa.pseudos.nth=aa.pseudos.eq;
aa.filters=qc.prototype=aa.pseudos;
aa.setFilters=new qc;
T.attr=l.attr;
l.find=T;
l.expr=T.selectors;
l.expr[":"]=
l.expr.pseudos;
l.unique=T.uniqueSort;
l.text=T.getText;
l.isXMLDoc=T.isXML;
l.contains=T.contains;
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
return ed.test(b)||(j=d),j&&"string"==typeof j&&(q=l.filter(j,q)),q=1<this.length&&!gd[b]?l.unique(q):q,1<this.length&&fd.test(b)&&(q=q.reverse()),this.pushStack(q,b,G.call(arguments).join(","))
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
}>\s*$/g,ia={
option:[1,"<select multiple='multiple'>","</select>"],legend:[1,"<fieldset>","</fieldset>"],thead:[1,"<table>","</table>"],tr:[2,"<table><tbody>","</tbody></table>"],td:[3,"<table><tbody><tr>","</tr></tbody></table>"],col:[2,"<table><tbody></tbody><colgroup>","</colgroup></table>"],area:[1,"<map>","</map>"],_default:[0,"",""]
},Ac=y(D),ec=Ac.appendChild(D.createElement("div"));

ia.optgroup=ia.option;
ia.tbody=ia.tfoot=ia.colgroup=ia.caption=ia.thead;
ia.th=ia.td;
l.support.htmlSerialize||(ia._default=[1,"X<div>","</div>"]);
l.fn.extend({
text:function(b){
return l.access(this,function(b){
return b===c?l.text(this):this.empty().append((this[0]&&this[0].ownerDocument||D).createTextNode(b))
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
!ia[(yc.exec(b)||["",""])[1].toLowerCase()]){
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
var q,e,n,p=0,m=b[0],f=[],r=this.length;
if(!l.support.checkClone&&1<r&&"string"==typeof m&&zc.test(m))return this.each(function(){
l(this).domManip(b,d,j)
});
if(l.isFunction(m))return this.each(function(q){
var e=l(this);
b[0]=m.call(this,q,d?e.html():c);
e.domManip(b,d,j)
});
if(this[0]){
q=l.buildFragment(b,this,f);
n=q.fragment;

e=n.firstChild;
1===n.childNodes.length&&(n=e);
if(e){
d=d&&l.nodeName(e,"tr");
for(q=q.cacheable||r-1;
p<r;
p++)j.call(d&&l.nodeName(this[p],"table")?this[p].getElementsByTagName("tbody")[0]||this[p].appendChild(this[p].ownerDocument.createElement("tbody")):this[p],p===q?n:l.clone(n,!0,!0))
}n=e=null;
f.length&&l.each(f,function(b,c){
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
return d=d||D,d=!d.nodeType&&d[0]||d,d=d.ownerDocument||d,1===b.length&&"string"==typeof p&&512>p.length&&d===D&&"<"===p.charAt(0)&&!ld.test(p)&&(l.support.checkClone||!zc.test(p))&&(l.support.html5Clone||!dc.test(p))&&(e=!0,q=l.fragments[p],n=q!==c),q||(q=d.createDocumentFragment(),l.clean(b,d,q,j),e&&(l.fragments[p]=n&&q)),{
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
j=x(b);
q=x(n);
for(e=0;
j[e];
++e)q[e]&&v(j[e],q[e])
}if(c&&(z(b,n),d)){
j=x(b);
q=x(n);
for(e=0;
j[e];
++e)z(j[e],q[e])
}return n
},clean:function(b,c,d,j){
var q,e,n,p,m,f,r,G=c===D&&Ac,g=[];
if(!c||"undefined"==typeof c.createDocumentFragment)c=D;
for(q=0;
null!=(n=b[q]);
q++)if("number"==typeof n&&(n+=""),n){
if("string"==
typeof n)if(jd.test(n)){
G=G||y(c);
f=c.createElement("div");
G.appendChild(f);
n=n.replace(xc,"<$1></$2>");
e=(yc.exec(n)||["",""])[1].toLowerCase();
p=ia[e]||ia._default;
m=p[0];
for(f.innerHTML=p[1]+n+p[2];
m--;
)f=f.lastChild;
if(!l.support.tbody){
m=id.test(n);
p="table"===e&&!m?f.firstChild&&f.firstChild.childNodes:"<table>"===p[1]&&!m?f.childNodes:[];
for(e=p.length-1;
0<=e;
--e)l.nodeName(p[e],"tbody")&&!p[e].childNodes.length&&p[e].parentNode.removeChild(p[e])
}!l.support.leadingWhitespace&&cc.test(n)&&f.insertBefore(c.createTextNode(cc.exec(n)[0]),
f.firstChild);
n=f.childNodes;
f.parentNode.removeChild(f)
}else n=c.createTextNode(n);
n.nodeType?g.push(n):l.merge(g,n)
}f&&(n=f=G=null);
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
"undefined"!=typeof n.getElementsByTagName&&(r=l.grep(l.merge([],n.getElementsByTagName("script")),b),g.splice.apply(g,[q+1,0].concat(r)),q+=r.length)
}return g
},cleanData:function(b,c){
for(var d,j,q,e,n=0,p=l.expando,m=l.cache,f=l.support.deleteExpando,r=l.event.special;
null!=(q=b[n]);
n++)if(c||l.acceptData(q))if(d=(j=q[p])&&m[j]){
if(d.events)for(e in d.events)r[e]?l.event.remove(q,e):l.removeEvent(q,e,d.handle);
m[j]&&(delete m[j],f?delete q[p]:q.removeAttribute?q.removeAttribute(p):q[p]=null,l.deletedIds.push(j))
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
Lb=l.uaMatch(j.userAgent);
za={

};
Lb.browser&&(za[Lb.browser]=!0,za.version=Lb.version);
za.chrome?za.webkit=!0:za.webkit&&(za.safari=!0);
l.browser=za;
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
var c=b(D);
return b
};
var ga,Ia,Ja,fc=/alpha\([^)]*\)/i,od=/opacity=([^)]*)/,pd=/^(top|right|bottom|left)$/,qd=/^(none|table(?!-c[ea]).+)/,Bc=/^margin/,Nc=RegExp("^("+Z+")(.*)$","i"),ub=RegExp("^("+Z+")(?!px)[a-z%]+$","i"),rd=RegExp("^([-+])=("+Z+")","i"),Ob={

},sd={
position:"absolute",
visibility:"hidden",display:"block"
},Cc={
letterSpacing:0,fontWeight:400
},Aa=["Top","Right","Bottom","Left"],kc=["Webkit","O","Moz","ms"],td=l.fn.toggle;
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
var d=ga(b,"opacity");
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
var e,n,p,m=l.camelCase(d),f=b.style;
d=l.cssProps[m]||(l.cssProps[m]=B(f,m));
p=l.cssHooks[d]||l.cssHooks[m];
if(j===c)return p&&"get"in p&&(e=
p.get(b,!1,q))!==c?e:f[d];
n=typeof j;
"string"===n&&(e=rd.exec(j))&&(j=(e[1]+1)*e[2]+parseFloat(l.css(b,d)),n="number");
if(!(null==j||"number"===n&&isNaN(j)))if("number"===n&&!l.cssNumber[m]&&(j+="px"),!p||!("set"in p)||(j=p.set(b,j,q))!==c)try{
f[d]=j
}catch(r){

}
}
},css:function(b,d,j,q){
var e,n,p,m=l.camelCase(d);
return d=l.cssProps[m]||(l.cssProps[m]=B(b.style,m)),p=l.cssHooks[d]||l.cssHooks[m],p&&"get"in p&&(e=p.get(b,!0,q)),e===c&&(e=ga(b,d)),"normal"===e&&d in Cc&&(e=Cc[d]),j||q!==c?(n=parseFloat(e),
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
b.getComputedStyle?ga=function(c,d){
var j,q,e,n,p=b.getComputedStyle(c,null),m=c.style;
return p&&(j=p[d],""===j&&!l.contains(c.ownerDocument,c)&&(j=l.style(c,d)),ub.test(j)&&Bc.test(d)&&(q=m.width,e=m.minWidth,n=m.maxWidth,m.minWidth=m.maxWidth=m.width=j,j=p.width,m.width=q,m.minWidth=e,m.maxWidth=n)),j
}:D.documentElement.currentStyle&&(ga=function(b,
c){
var d,j,q=b.currentStyle&&b.currentStyle[c],e=b.style;
return null==q&&e&&e[c]&&(q=e[c]),ub.test(q)&&!pd.test(c)&&(d=e.left,j=b.runtimeStyle&&b.runtimeStyle.left,j&&(b.runtimeStyle.left=b.currentStyle.left),e.left="fontSize"===c?"1em":q,q=e.pixelLeft+"px",e.left=d,j&&(b.runtimeStyle.left=j)),""===q?"auto":q
});
l.each(["height","width"],function(b,c){
l.cssHooks[c]={
get:function(b,d,j){
if(d)return 0===b.offsetWidth&&qd.test(ga(b,"display"))?l.swap(b,sd,function(){
return P(b,c,j)
}):P(b,c,j)
},set:function(b,
d,j){
return J(b,d,j?E(b,c,j,l.support.boxSizing&&"border-box"===l.css(b,"boxSizing")):0)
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
if(c)return ga(b,"marginRight")
})
}
});
!l.support.pixelPosition&&l.fn.position&&l.each(["top","left"],function(b,c){
l.cssHooks[c]={
get:function(b,d){
if(d){
var j=ga(b,c);
return ub.test(j)?l(b).position()[c]+"px":j
}
}
}
})
});
l.expr&&l.expr.filters&&(l.expr.filters.hidden=function(b){
return 0===b.offsetWidth&&0===b.offsetHeight||!l.support.reliableHiddenOffsets&&
"none"===(b.style&&b.style.display||ga(b,"display"))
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
d++)q[b+Aa[d]+c]=j[d]||j[d-2]||j[0];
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
var Xa,Ha,xd=/#.*$/,yd=/^(.*?):[ \t]*([^\r\n]*)\r?$/mg,zd=/^(?:GET|HEAD)$/,Ad=/^\/\//,Ec=/\?/,Bd=/<script\b[^<]*(?:(?!<\/script>)<[^<]*)*<\/script>/gi,
Cd=/([?&])_=[^&]*/,Fc=/^([\w\+\.\-]+:)(?:\/\/([^\/?#:]*)(?::(\d+)|)|)/,Gc=l.fn.load,Pb={

},Hc={

},Ic=["*/"]+["*"];
try{
Ha=S.href
}catch(Kd){
Ha=D.createElement("a"),Ha.href="",Ha=Ha.href
}Xa=Fc.exec(Ha.toLowerCase())||[];
l.fn.load=function(b,d,j){
if("string"!=typeof b&&Gc)return Gc.apply(this,arguments);
if(!this.length)return this;
var q,e,n,p=this,m=b.indexOf(" ");
return 0<=m&&(q=b.slice(m,b.length),b=b.slice(0,m)),l.isFunction(d)?(j=d,d=c):d&&"object"==typeof d&&(e="POST"),l.ajax({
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
},ajaxPrefilter:I(Pb),ajaxTransport:I(Hc),ajax:function(b,d){
function j(b,d,n,f){
var G,t,K,S,J,E=d;
if(2!==fa){
fa=2;
m&&clearTimeout(m);
p=c;
e=f||"";
D.readyState=0<b?4:0;
if(n){
S=g;
f=D;
var B,ba,v,s,y=S.contents,x=S.dataTypes,H=S.responseFields;
for(ba in H)ba in n&&(f[H[ba]]=n[ba]);
for(;
"*"===x[0];
)x.shift(),
B===c&&(B=S.mimeType||f.getResponseHeader("content-type"));
if(B)for(ba in y)if(y[ba]&&y[ba].test(B)){
x.unshift(ba);
break
}if(x[0]in n)v=x[0];
else{
for(ba in n){
if(!x[0]||S.converters[ba+" "+x[0]]){
v=ba;
break
}s||(s=ba)
}v=v||s
}S=n=v?(v!==x[0]&&x.unshift(v),n[v]):void 0
}if(200<=b&&300>b||304===b)if(g.ifModified&&(J=D.getResponseHeader("Last-Modified"),J&&(l.lastModified[q]=J),J=D.getResponseHeader("Etag"),J&&(l.etag[q]=J)),304===b)E="notmodified",G=!0;
else{
var Z;
a:{
G=g;
t=S;
var ja,E=G.dataTypes.slice();

n=E[0];
B={

};
ba=0;
G.dataFilter&&(t=G.dataFilter(t,G.dataType));
if(E[1])for(Z in G.converters)B[Z.toLowerCase()]=G.converters[Z];
for(;
K=E[++ba];
)if("*"!==K){
if("*"!==n&&n!==K){
Z=B[n+" "+K]||B["* "+K];
if(!Z)for(ja in B)if(J=ja.split(" "),J[1]===K&&(Z=B[n+" "+J[0]]||B["* "+J[0]])){
!0===Z?Z=B[ja]:!0!==B[ja]&&(K=J[0],E.splice(ba--,0,K));
break
}if(!0!==Z)if(Z&&G["throws"])t=Z(t);
else try{
t=Z(t)
}catch(z){
Z={
state:"parsererror",error:Z?z:"No conversion from "+n+" to "+K
};
break a
}
}n=K
}Z={
state:"success",data:t
}
}G=
Z;
E=G.state;
t=G.data;
K=G.error;
G=!K
}else if(K=E,!E||b)E="error",0>b&&(b=0);
D.status=b;
D.statusText=(d||E)+"";
G?X.resolveWith(u,[t,E,D]):X.rejectWith(u,[D,E,K]);
D.statusCode(F);
F=c;
r&&C.trigger("ajax"+(G?"Success":"Error"),[D,g,G?t:K]);
M.fireWith(u,[D,E]);
r&&(C.trigger("ajaxComplete",[D,g]),--l.active||l.event.trigger("ajaxStop"))
}
}"object"==typeof b&&(d=b,b=c);
d=d||{

};
var q,e,n,p,m,f,r,G,g=l.ajaxSetup({

},d),u=g.context||g,C=u!==g&&(u.nodeType||u instanceof l)?l(u):l.event,X=l.Deferred(),M=l.Callbacks("once memory"),
F=g.statusCode||{

},t={

},K={

},fa=0,S="canceled",D={
readyState:0,setRequestHeader:function(b,c){
if(!fa){
var d=b.toLowerCase();
b=K[d]=K[d]||b;
t[b]=c
}return this
},getAllResponseHeaders:function(){
return 2===fa?e:null
},getResponseHeader:function(b){
var d;
if(2===fa){
if(!n)for(n={

};
d=yd.exec(e);
)n[d[1].toLowerCase()]=d[2];
d=n[b.toLowerCase()]
}return d===c?null:d
},overrideMimeType:function(b){
return fa||(g.mimeType=b),this
},abort:function(b){
return b=b||S,p&&p.abort(b),j(0,b),this
}
};
X.promise(D);
D.success=
D.done;
D.error=D.fail;
D.complete=M.add;
D.statusCode=function(b){
if(b){
var c;
if(2>fa)for(c in b)F[c]=[F[c],b[c]];
else c=b[D.status],D.always(c)
}return this
};
g.url=((b||g.url)+"").replace(xd,"").replace(Ad,Xa[1]+"//");
g.dataTypes=l.trim(g.dataType||"*").toLowerCase().split(pa);
null==g.crossDomain&&(f=Fc.exec(g.url.toLowerCase())||!1,g.crossDomain=f&&f.join(":")+(f[3]?"":"http:"===f[1]?80:443)!==Xa.join(":")+(Xa[3]?"":"http:"===Xa[1]?80:443));
g.data&&g.processData&&"string"!=typeof g.data&&(g.data=l.param(g.data,
g.traditional));
U(Pb,g,d,D);
if(2===fa)return D;
r=g.global;
g.type=g.type.toUpperCase();
g.hasContent=!zd.test(g.type);
r&&0===l.active++&&l.event.trigger("ajaxStart");
if(!g.hasContent&&(g.data&&(g.url+=(Ec.test(g.url)?"&":"?")+g.data,delete g.data),q=g.url,!1===g.cache)){
f=l.now();
var J=g.url.replace(Cd,"$1_="+f);
g.url=J+(J===g.url?(Ec.test(g.url)?"&":"?")+"_="+f:"")
}(g.data&&g.hasContent&&!1!==g.contentType||d.contentType)&&D.setRequestHeader("Content-Type",g.contentType);
g.ifModified&&(q=q||g.url,
l.lastModified[q]&&D.setRequestHeader("If-Modified-Since",l.lastModified[q]),l.etag[q]&&D.setRequestHeader("If-None-Match",l.etag[q]));
D.setRequestHeader("Accept",g.dataTypes[0]&&g.accepts[g.dataTypes[0]]?g.accepts[g.dataTypes[0]]+("*"!==g.dataTypes[0]?", "+Ic+";
 q=0.01":""):g.accepts["*"]);
for(G in g.headers)D.setRequestHeader(G,g.headers[G]);
if(!g.beforeSend||!1!==g.beforeSend.call(u,D,g)&&2!==fa){
S="abort";
for(G in{
success:1,error:1,complete:1
})D[G](g[G]);
if(p=U(Hc,g,d,D)){
D.readyState=1;
r&&C.trigger("ajaxSend",
[D,g]);
g.async&&0<g.timeout&&(m=setTimeout(function(){
D.abort("timeout")
},g.timeout));
try{
fa=1,p.send(t,j)
}catch(E){
if(2>fa)j(-1,E);
else throw E;

}
}else j(-1,"No Transport");
return D
}return D.abort()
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
var e,n,p,m=d.data,f=d.url,r=!1!==d.jsonp,G=r&&Mb.test(f),
g=r&&!G&&"string"==typeof m&&!(d.contentType||"").indexOf("application/x-www-form-urlencoded")&&Mb.test(m);
if("jsonp"===d.dataTypes[0]||G||g)return e=d.jsonpCallback=l.isFunction(d.jsonpCallback)?d.jsonpCallback():d.jsonpCallback,n=b[e],G?d.url=f.replace(Mb,"$1"+e):g?d.data=m.replace(Mb,"$1"+e):r&&(d.url+=(Dd.test(f)?"&":"?")+d.jsonp+"="+e),d.converters["script json"]=function(){
return p||l.error(e+" was not called"),p[0]
},d.dataTypes[0]="json",b[e]=function(){
p=arguments
},q.always(function(){
b[e]=
n;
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
var d,j=
D.head||D.getElementsByTagName("head")[0]||D.documentElement;
return{
send:function(q,e){
d=D.createElement("script");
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
var n,p,m=d.xhr();
d.username?m.open(d.type,d.url,d.async,d.username,d.password):m.open(d.type,d.url,d.async);
if(d.xhrFields)for(p in d.xhrFields)m[p]=
d.xhrFields[p];
d.mimeType&&m.overrideMimeType&&m.overrideMimeType(d.mimeType);
!d.crossDomain&&!q["X-Requested-With"]&&(q["X-Requested-With"]="XMLHttpRequest");
try{
for(p in q)m.setRequestHeader(p,q[p])
}catch(f){

}m.send(d.hasContent&&d.data||null);
j=function(b,q){
var p,f,r,G,g;
try{
if(j&&(q||4===m.readyState))if(j=c,n&&(m.onreadystatechange=l.noop,gc&&delete Ya[n]),q)4!==m.readyState&&m.abort();
else{
p=m.status;
r=m.getAllResponseHeaders();
G={

};
(g=m.responseXML)&&g.documentElement&&(G.xml=g);
try{
G.text=
m.responseText
}catch(u){

}try{
f=m.statusText
}catch(C){
f=""
}!p&&d.isLocal&&!d.crossDomain?p=G.text?200:404:1223===p&&(p=204)
}
}catch(X){
q||e(-1,X)
}G&&e(p,f,G,r)
};
d.async?4===m.readyState?setTimeout(j,0):(n=++Fd,gc&&(Ya||(Ya={

},l(b).unload(gc)),Ya[n]=j),m.onreadystatechange=j):j()
},abort:function(){
j&&j(0,1)
}
}
}
});
var vb,Nb,Gd=/^(?:toggle|show|hide)$/,Hd=RegExp("^(?:([-+])=|)("+Z+")([a-z%]*)$","i"),Id=/queueHooks$/,wb=[function(b,c,d){
var j,q,e,n,p,m,f=this,r=b.style,G={

},g=[],u=b.nodeType&&H(b);
d.queue||
(p=l._queueHooks(b,"fx"),null==p.unqueued&&(p.unqueued=0,m=p.empty.fire,p.empty.fire=function(){
p.unqueued||m()
}),p.unqueued++,f.always(function(){
f.always(function(){
p.unqueued--;
l.queue(b,"fx").length||p.empty.fire()
})
}));
1===b.nodeType&&("height"in c||"width"in c)&&(d.overflow=[r.overflow,r.overflowX,r.overflowY],"inline"===l.css(b,"display")&&"none"===l.css(b,"float")&&(!l.support.inlineBlockNeedsLayout||"inline"===L(b.nodeName)?r.display="inline-block":r.zoom=1));
d.overflow&&(r.overflow="hidden",
l.support.shrinkWrapBlocks||f.done(function(){
r.overflow=d.overflow[0];
r.overflowX=d.overflow[1];
r.overflowY=d.overflow[2]
}));
for(j in c)q=c[j],Gd.exec(q)&&(delete c[j],q!==(u?"hide":"show")&&g.push(j));
if(q=g.length){
e=l._data(b,"fxshow")||l._data(b,"fxshow",{

});
u?l(b).show():f.done(function(){
l(b).hide()
});
f.done(function(){
var c;
l.removeData(b,"fxshow",!0);
for(c in G)l.style(b,c,G[c])
});
for(j=0;
j<q;
j++)c=g[j],n=f.createTween(c,u?e[c]:0),G[c]=e[c]||l.style(b,c),c in e||(e[c]=n.start,u&&(n.end=n.start,
n.start="width"===c||"height"===c?1:0))
}
}],Za={
"*":[function(b,c){
var d,j,q=this.createTween(b,c),e=Hd.exec(c),n=q.cur(),p=+n||0,m=1,f=20;
if(e){
d=+e[2];
j=e[3]||(l.cssNumber[b]?"":"px");
if("px"!==j&&p){
p=l.css(q.elem,b,!0)||d||1;
do m=m||".5",p/=m,l.style(q.elem,b,p+j);
while(m!==(m=q.cur()/n)&&1!==m&&--f)
}q.unit=j;
q.start=p;
q.end=e[1]?p+(e[1]+1)*d:d
}return q
}]
};
l.Animation=l.extend(R,{
tweener:function(b,c){
l.isFunction(b)?(c=b,b=["*"]):b=b.split(" ");
for(var d,j=0,q=b.length;
j<q;
j++)d=b[j],Za[d]=Za[d]||
[],Za[d].unshift(c)
},prefilter:function(b,c){
c?wb.unshift(b):wb.push(b)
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
var c=R(this,l.extend({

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
var d,j,q,e,n,p,m,f={
top:0,left:0
},r=this[0],G=r&&r.ownerDocument;
if(G)return(j=G.body)===r?l.offset.bodyOffset(r):(d=G.documentElement,l.contains(d,r)?("undefined"!=typeof r.getBoundingClientRect&&(f=r.getBoundingClientRect()),q=F(G),e=d.clientTop||j.clientTop||0,n=d.clientLeft||j.clientLeft||0,p=q.pageYOffset||d.scrollTop,m=q.pageXOffset||d.scrollLeft,{
top:f.top+p-e,left:f.left+m-n
}):f)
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
var q=l(b),e=q.offset(),n=l.css(b,"top"),p=l.css(b,"left"),m={

},f={

},r,G;
("absolute"===j||"fixed"===j)&&-1<l.inArray("auto",[n,p])?(f=q.position(),r=f.top,G=f.left):(r=parseFloat(n)||0,G=parseFloat(p)||0);
l.isFunction(c)&&(c=c.call(b,d,e));
null!=
c.top&&(m.top=c.top-e.top+r);
null!=c.left&&(m.left=c.left-e.left+G);
"using"in c?c.using.call(b,m):q.css(m)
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
this.offsetParent||D.body;
b&&!Kc.test(b.nodeName)&&"static"===l.css(b,"position");
)b=b.offsetParent;
return b||D.body
})
}
});
l.each({
scrollLeft:"pageXOffset",scrollTop:"pageYOffset"
},function(b,d){
var j=/Y/.test(d);
l.fn[b]=function(q){
return l.access(this,function(b,q,e){
var n=F(b);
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
var e=c.createBuffer(1,1,22050),m=c.createBufferSource();
m.buffer=e;
m.connect(c.destination);
"undefined"===typeof m.start?
m.noteOn(0):m.start(0);
setTimeout(function(){
if(m.playbackState===m.PLAYING_STATE||m.playbackState===m.FINISHED_STATE)b._iOSEnabled=!0,b.iOSAutoEnable=!1,window.removeEventListener("touchend",d,!1)
},0)
};
window.addEventListener("touchend",d,!1);
return b
}
}
};
var t=null,y={

};
e||(t=new Audio,y={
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
var z=new m(y),v=function(b){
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
"undefined"!==typeof c&&c&&z.iOSAutoEnable&&z._enableiOSAudio();
z._howls.push(this);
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
}if(y[g]){
d=c._urls[f];
break
}
}if(d){
c._src=d;
if(c._webAudio){
var v=d;
if(v in b)c._duration=b[v].duration,A(c);
else if(/^data:[^;
]+;
base64,/.test(v)){
d=atob(v.split(",")[1]);
f=new Uint8Array(d.length);
for(g=0;
g<d.length;
++g)f[g]=d.charCodeAt(g);
x(f.buffer,c,v)
}else{
var s=new XMLHttpRequest;
s.open("GET",v,!0);
s.responseType="arraybuffer";
s.onload=function(){
x(s.response,c,v)
};
s.onerror=function(){
c._webAudio&&(c._buffer=!0,c._webAudio=!1,c._audioNode=[],delete c._gainNode,delete b[v],c.load())
};

try{
s.send()
}catch(Q){
s.onerror()
}
}
}else{
var I=new Audio;
I.addEventListener("error",function(){
I.error&&4===I.error.code&&(m.noAudio=!0);
c.on("loaderror",{
type:I.error?I.error.code:0
})
},!1);
c._audioNode.push(I);
I.src=d;
I._pos=0;
I.preload="auto";
I.volume=z._muted?0:c._volume*z.volume();
var U=function(){
c._duration=Math.ceil(10*I.duration)/10;
0===Object.getOwnPropertyNames(c._sprite).length&&(c._sprite={
_default:[0,1E3*c._duration]
});
c._loaded||(c._loaded=!0,c.on("load"));
c._autoplay&&c.play();
I.removeEventListener("canplaythrough",
U,!1)
};
I.addEventListener("canplaythrough",U,!1);
I.load()
}return c
}c.on("loaderror",Error("No codec support for selected audio sources."))
}
},urls:function(b){
return b?(this.stop(),this._urls="string"===typeof b?[b]:b,this._loaded=!1,this.load(),this):this._urls
},play:function(d,e){
var m=this;
"function"===typeof d&&(e=d);
if(!d||"function"===typeof d)d="_default";
if(!m._loaded)return m.on("load",function(){
m.play(d,e)
}),m;
if(!m._sprite[d])return"function"===typeof e&&e(),m;
m._inactiveNode(function(f){
f._sprite=
d;
var g=0<f._pos?f._pos:m._sprite[d][0]/1E3,t=0;
m._webAudio?(t=m._sprite[d][1]/1E3-f._pos,0<f._pos&&(g=m._sprite[d][0]/1E3+g)):t=m._sprite[d][1]/1E3-(g-m._sprite[d][0]/1E3);
var v=!(!m._loop&&!m._sprite[d][2]),s="string"===typeof e?e:Math.round(Date.now()*Math.random())+"",y;
y=setTimeout(function(){
!m._webAudio&&v&&m.stop(s).play(d,s);
m._webAudio&&!v&&(m._nodeById(s).paused=!0,m._nodeById(s)._pos=0,m._clearEndTimer(s));
!m._webAudio&&!v&&m.stop(s);
m.on("end",s)
},1E3*(t/m._rate));
m._onendTimer.push({
timer:y,
id:s
});
if(m._webAudio){
y=m._sprite[d][0]/1E3;
var x=m._sprite[d][1]/1E3;
f.id=s;
f.paused=!1;
y=[v,y,x];
x=m._nodeById(s);
x.bufferSource=c.createBufferSource();
x.bufferSource.buffer=b[m._src];
x.bufferSource.connect(x.panner);
x.bufferSource.loop=y[0];
y[0]&&(x.bufferSource.loopStart=y[1],x.bufferSource.loopEnd=y[1]+y[2]);
x.bufferSource.playbackRate.value=m._rate;
m._playStart=c.currentTime;
f.gain.value=m._volume;
"undefined"===typeof f.bufferSource.start?v?f.bufferSource.noteGrainOn(0,g,86400):f.bufferSource.noteGrainOn(0,
g,t):v?f.bufferSource.start(0,g,86400):f.bufferSource.start(0,g,t)
}else if(4===f.readyState||!f.readyState&&navigator.isCocoonJS)f.readyState=4,f.id=s,f.currentTime=g,f.muted=z._muted||f.muted,f.volume=m._volume*z.volume(),setTimeout(function(){
f.play()
},0);
else{
m._clearEndTimer(s);
var A=d,O=e,V=function(){
m.play(A,O);
f.removeEventListener("canplaythrough",V,!1)
};
f.addEventListener("canplaythrough",V,!1);
return m
}m.on("play");
"function"===typeof e&&e(s);
return m
});
return m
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
e&&(d._webAudio?e.gain.value=b:e.volume=b*z.volume());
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
var m=d?e._nodeById(d):e._activeNode();
if(m)return 0<=b?(e.pause(d),m._pos=b,e.play(m._sprite,d),e):e._webAudio?m._pos+(c.currentTime-e._playStart):m.currentTime;
if(0<=b)return e;
for(m=0;
m<e._audioNode.length;
m++)if(e._audioNode[m].paused&&4===e._audioNode[m].readyState)return e._webAudio?e._audioNode[m]._pos:e._audioNode[m].currentTime
},pos3d:function(b,c,d,e){
var m=this;
c="undefined"===
typeof c||!c?0:c;
d="undefined"===typeof d||!d?-0.5:d;
if(!m._loaded)return m.on("play",function(){
m.pos3d(b,c,d,e)
}),m;
if(0<=b||0>b){
if(m._webAudio){
var f=e?m._nodeById(e):m._activeNode();
f&&(m._pos3d=[b,c,d],f.panner.setPosition(b,c,d),f.panner.panningModel=m._model||"HRTF")
}
}else return m._pos3d;
return m
},fade:function(b,c,d,e,m){
var f=this,g=Math.abs(b-c),t=b>c?"down":"up",g=g/0.01,v=d/g;
if(!f._loaded)return f.on("load",function(){
f.fade(b,c,d,e,m)
}),f;
f.volume(b,m);
for(var s=1;
s<=g;
s++)(function(){
var b=
Math.round(1E3*(f._volume+("up"===t?0.01:-0.01)*s))/1E3;
setTimeout(function(){
f.volume(b,m);
b===c&&e&&e()
},v*s)
})()
},fadeIn:function(b,c,d){
return this.volume(0).play().fade(0,b,c,d)
},fadeOut:function(b,c,d,e){
var m=this;
return m.fade(m._volume,b,c,function(){
d&&d();
m.pause(e);
m.on("end")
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
var m=navigator.isCocoonJS?"canplaythrough":"loadedmetadata",f=function(){
e.removeEventListener(m,f,!1);
b(e)
};
e.addEventListener(m,f,!1)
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
c=z._howls.indexOf(this);
null!==c&&0<=c&&z._howls.splice(c,1);
delete b[this._src]
}
};

if(d)var x=function(d,e,m){
c.decodeAudioData(d,function(c){
c&&(b[m]=c,A(e,c))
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
Howler:z,Howl:v
}
});
"undefined"!==typeof exports&&(exports.Howler=z,exports.Howl=v);
"undefined"!==typeof window&&(window.Howler=
z,window.Howl=v)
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
var B=ig.getVendorAttribute(s,"backingStorePixelRatio")||1;
ig.normalizeVendorAttribute(s,"getImageDataHD");
var H=b.width/B,r=b.height/B;
g.width=Math.ceil(H);
g.height=Math.ceil(r);
s.drawImage(b,0,0,H,r);
return 1===B?s.getImageData(c,d,e,f):s.getImageDataHD(c,d,e,f)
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
}var y=this.prototype;
e=!0;

var z=new this;
e=!1;
for(var v in c)z[v]="function"==typeof c[v]&&"function"==typeof y[v]&&f.test(c[v])?function(b,c){
return function(){
var d=this.parent;
this.parent=y[b];
var e=c.apply(this,arguments);
this.parent=d;
return e
}
}(v,c[v]):c[v];
d.prototype=z;
d.prototype.constructor=d;
d.extend=b.ig.Class.extend;
d.inject=s;
d.classId=z.classId=++g;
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
var y=4*(Math.floor(m/b)*this.width+Math.floor(t/b)),z=4*(m*d+t);
s.data[z]=c.data[y];
s.data[z+1]=c.data[y+1];
s.data[z+2]=c.data[y+2];
s.data[z+3]=c.data[y+3]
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
var m=ig.system.scale,t=Math.floor(e*m),y=Math.floor(f*m),z=g?-1:1,v=s?-1:1;
if(g||s)ig.system.context.save(),ig.system.context.scale(z,v);
ig.system.context.drawImage(this.data,Math.floor(d*e)%this.width*m,Math.floor(d*e/this.width)*f*m,t,y,ig.system.getDrawPos(b)*z-(g?t:0),ig.system.getDrawPos(c)*v-(s?y:0),t,y);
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
c))if(c="keydown"==b.type?b.keyCode:2==b.button?ig.KEY.MOUSE2:ig.KEY.MOUSE1,0>c&&window.focus(),("touchstart"==b.type||"mousedown"==b.type)&&this.mousemove(b),c=this.bindings[c])this.actions[c]=!0,this.locks[c]||(this.presses[c]=!0,this.locks[c]=!0),b.stopPropagation(),b.preventDefault()
},keyup:function(b){
var c=b.target.tagName;
if(!("INPUT"==c||"TEXTAREA"==c))if(c=this.bindings["keyup"==b.type?b.keyCode:2==b.button?ig.KEY.MOUSE2:ig.KEY.MOUSE1])this.delayedKeyup[c]=!0,b.stopPropagation(),b.preventDefault()
},
devicemotion:function(b){
this.accel=b.accelerationIncludingGravity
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
this.delayedKeyup[this.bindings[b]]=
!0;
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
},
touchEnd:function(b,c){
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
},y=Math.ceil(Math.max(Math.abs(f),Math.abs(g))/this.tilesize);
if(1<y)for(var z=f/y,v=g/y,x=0;
x<y&&(z||v)&&!(this._traceStep(t,
b,c,z,v,s,m,f,g,x),b=t.pos.x,c=t.pos.y,t.collision.x&&(f=z=0),t.collision.y&&(g=v=0),t.collision.slope);
x++);
else this._traceStep(t,b,c,f,g,s,m,f,g,0);
return t
},_traceStep:function(b,c,f,g,s,m,t,y,z,v){
b.pos.x+=g;
b.pos.y+=s;
var x=0;
if(g){
var A=0<g?m:0,B=0>g?this.tilesize:0,x=Math.max(Math.floor(f/this.tilesize),0),H=Math.min(Math.ceil((f+t)/this.tilesize),this.height);
g=Math.floor((b.pos.x+A)/this.tilesize);
var r=Math.floor((c+A)/this.tilesize);
if(0<v||g==r||0>r||r>=this.width)r=-1;
if(0<=g&&g<this.width)for(var J=
x;
J<H&&!(-1!=r&&(x=this.data[J][r],1<x&&x<=this.lastSlope&&this._checkTileDef(b,x,c,f,y,z,m,t,r,J)));
J++)if(x=this.data[J][g],1==x||x>this.lastSlope||1<x&&this._checkTileDef(b,x,c,f,y,z,m,t,g,J)){
if(1<x&&x<=this.lastSlope&&b.collision.slope)break;
b.collision.x=!0;
b.tile.x=x;
c=b.pos.x=g*this.tilesize-A+B;
y=0;
break
}
}if(s){
A=0<s?t:0;
s=0>s?this.tilesize:0;
x=Math.max(Math.floor(b.pos.x/this.tilesize),0);
B=Math.min(Math.ceil((b.pos.x+m)/this.tilesize),this.width);
J=Math.floor((b.pos.y+A)/this.tilesize);

H=Math.floor((f+A)/this.tilesize);
if(0<v||J==H||0>H||H>=this.height)H=-1;
if(0<=J&&J<this.height)for(g=x;
g<B&&!(-1!=H&&(x=this.data[H][g],1<x&&x<=this.lastSlope&&this._checkTileDef(b,x,c,f,y,z,m,t,g,H)));
g++)if(x=this.data[J][g],1==x||x>this.lastSlope||1<x&&this._checkTileDef(b,x,c,f,y,z,m,t,g,J)){
if(1<x&&x<=this.lastSlope&&b.collision.slope)break;
b.collision.y=!0;
b.tile.y=x;
b.pos.y=J*this.tilesize-A+s;
break
}
}
},_checkTileDef:function(b,c,f,g,s,m,t,y,z,v){
var x=this.tiledef[c];
if(!x)return!1;
c=(x[2]-
x[0])*this.tilesize;
var A=(x[3]-x[1])*this.tilesize,B=x[4];
t=f+s+(0>A?t:0)-(z+x[0])*this.tilesize;
y=g+m+(0<c?y:0)-(v+x[1])*this.tilesize;
if(0<c*y-A*t){
if(0>s*-A+m*c)return B;
z=Math.sqrt(c*c+A*A);
v=A/z;
z=-c/z;
var H=t*v+y*z,x=v*H,H=z*H;
if(x*x+H*H>=s*s+m*m)return B||0.5>c*(y-m)-A*(t-s);
b.pos.x=f+s-x;
b.pos.y=g+m-H;
b.collision.slope={
x:c,y:A,nx:v,ny:z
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
e++)for(var y=0;
y<g;
y++)if(e+b<this.width&&y+c<this.height){
var z=this.data[y+c][e+b];
z&&this.tiles.drawTile(e*this.tilesize-s,y*this.tilesize-m,z-1,this.tilesize)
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
for(var y=0,z=d;
z<f;
z++){
var v=this.preRenderedChunks[e%m][z%s],
x=-b+z*this.chunkSize-y,A=-c+e*this.chunkSize-t;
ig.system.context.drawImage(v,x,A);
ig.Image.drawCount++;
this.debugChunks&&(ig.system.context.strokeStyle="#f0f",ig.system.context.strokeRect(x,A,this.chunkSize,this.chunkSize));
this.repeat&&v.width<this.chunkSize&&x+v.width<ig.system.realWidth&&(y+=this.chunkSize-v.width,f++)
}this.repeat&&v.height<this.chunkSize&&A+v.height<ig.system.realHeight&&(t+=this.chunkSize-v.height,g++)
}
},drawTiled:function(){
for(var b=0,c=null,d=(this.scroll.x/this.tilesize).toInt(),
e=(this.scroll.y/this.tilesize).toInt(),f=this.scroll.x%this.tilesize,g=this.scroll.y%this.tilesize,s=-f-this.tilesize,f=ig.system.width+this.tilesize-f,m=ig.system.height+this.tilesize-g,t=-1,g=-g-this.tilesize;
g<m;
t++,g+=this.tilesize){
var y=t+e;
if(y>=this.height||0>y){
if(!this.repeat)continue;
y=(y%this.height+this.height)%this.height
}for(var z=-1,v=s;
v<f;
z++,v+=this.tilesize){
b=z+d;
if(b>=this.width||0>b){
if(!this.repeat)continue;
b=(b%this.width+this.width)%this.width
}if(b=this.data[y][b])(c=this.anims[b-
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
for(var y=b[m][t],z=0;
z<y.length;
z++)d.touches(y[z])&&!e[y[z].id]&&(e[y[z].id]=!0,ig.Entity.checkPair(d,y[z]));
y.push(d)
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
ig.Input.keydown=function(b){
var c=b.target.tagName;
if(!("INPUT"==c||"TEXTAREA"==c))if(c="keydown"==b.type?b.keyCode:2==b.button?ig.KEY.MOUSE2:ig.KEY.MOUSE1,0>c&&window.focus(),("touchstart"==b.type||"mousedown"==b.type)&&this.mousemove(b),c=this.bindings[c])this.actions[c]=!0,this.locks[c]||(this.presses[c]=!0,this.locks[c]=!0),b.stopPropagation(),b.preventDefault()
}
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
actualSize:new Vector2(window.innerWidth,window.innerHeight),actualResolution:new Vector2(640,480)
},mobile:{
actualSize:new Vector2(window.innerWidth,window.innerHeight),actualResolution:new Vector2(640,480)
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
},shoot:{
path:"media/audio/shoot"
},click:{
path:"media/audio/click"
},explode:{
path:"media/audio/explode"
},star:{
path:"media/audio/star"
},clear:{
path:"media/audio/clear"
},lose:{
path:"media/audio/lose"
},vacuum:{
path:"media/audio/vacuum"
},
out:{
path:"media/audio/out"
}
},bgm:{
background:{
path:"media/audio/bgm",startOgg:0,endOgg:11.237,startMp3:0.05,endMp3:11.285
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
jump:[ig.KEY.W,ig.KEY.UP_ARROW],moveright:[ig.KEY.D,ig.KEY.RIGHT_ARROW],moveleft:[ig.KEY.A,ig.KEY.LEFT_ARROW],shoot:[ig.KEY.S,ig.KEY.DOWN_ARROW,ig.KEY.SPACE],retry:[ig.KEY.R]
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
}function y(){
y.b2DistanceProxy.apply(this,arguments)
}function z(){
z.b2DynamicTree.apply(this,arguments);
this.constructor===z&&this.b2DynamicTree.apply(this,arguments)
}function v(){
v.b2DynamicTreeBroadPhase.apply(this,arguments)
}function x(){
x.b2DynamicTreeNode.apply(this,arguments)
}function A(){
A.b2DynamicTreePair.apply(this,arguments)
}function B(){
B.b2Manifold.apply(this,arguments);
this.constructor===B&&this.b2Manifold.apply(this,arguments)
}
function H(){
H.b2ManifoldPoint.apply(this,arguments);
this.constructor===H&&this.b2ManifoldPoint.apply(this,arguments)
}function r(){
r.b2Point.apply(this,arguments)
}function J(){
J.b2RayCastInput.apply(this,arguments);
this.constructor===J&&this.b2RayCastInput.apply(this,arguments)
}function E(){
E.b2RayCastOutput.apply(this,arguments)
}function P(){
P.b2Segment.apply(this,arguments)
}function L(){
L.b2SeparationFunction.apply(this,arguments)
}function Q(){
Q.b2Simplex.apply(this,arguments);
this.constructor===
Q&&this.b2Simplex.apply(this,arguments)
}function I(){
I.b2SimplexCache.apply(this,arguments)
}function U(){
U.b2SimplexVertex.apply(this,arguments)
}function N(){
N.b2TimeOfImpact.apply(this,arguments)
}function O(){
O.b2TOIInput.apply(this,arguments)
}function V(){
V.b2WorldManifold.apply(this,arguments);
this.constructor===V&&this.b2WorldManifold.apply(this,arguments)
}function R(){
R.ClipVertex.apply(this,arguments)
}function p(){
p.Features.apply(this,arguments)
}function u(){
u.b2CircleShape.apply(this,arguments);

this.constructor===u&&this.b2CircleShape.apply(this,arguments)
}function F(){
F.b2EdgeChainDef.apply(this,arguments);
this.constructor===F&&this.b2EdgeChainDef.apply(this,arguments)
}function C(){
C.b2EdgeShape.apply(this,arguments);
this.constructor===C&&this.b2EdgeShape.apply(this,arguments)
}function K(){
K.b2MassData.apply(this,arguments)
}function D(){
D.b2PolygonShape.apply(this,arguments);
this.constructor===D&&this.b2PolygonShape.apply(this,arguments)
}function S(){
S.b2Shape.apply(this,arguments);
this.constructor===
S&&this.b2Shape.apply(this,arguments)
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
}function G(){
G.b2Math.apply(this,arguments)
}function X(){
X.b2Sweep.apply(this,arguments)
}function fa(){
fa.b2Transform.apply(this,
arguments);
this.constructor===fa&&this.b2Transform.apply(this,arguments)
}function ba(){
ba.b2Vec2.apply(this,arguments);
this.constructor===ba&&this.b2Vec2.apply(this,arguments)
}function ja(){
ja.b2Vec3.apply(this,arguments);
this.constructor===ja&&this.b2Vec3.apply(this,arguments)
}function l(){
l.b2Body.apply(this,arguments);
this.constructor===l&&this.b2Body.apply(this,arguments)
}function Z(){
Z.b2BodyDef.apply(this,arguments);
this.constructor===Z&&this.b2BodyDef.apply(this,arguments)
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
}function ea(){
ea.b2NullContact.apply(this,arguments);
this.constructor===ea&&this.b2NullContact.apply(this,arguments)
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
}function W(){
W.b2ConstantAccelController.apply(this,arguments)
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
}function T(){
T.b2PulleyJoint.apply(this,arguments);
this.constructor===T&&this.b2PulleyJoint.apply(this,arguments)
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
Box2D.Collision.b2Collision=e;
Box2D.Collision.b2ContactID=f;
Box2D.Collision.b2ContactPoint=g;
Box2D.Collision.b2Distance=s;
Box2D.Collision.b2DistanceInput=m;
Box2D.Collision.b2DistanceOutput=t;
Box2D.Collision.b2DistanceProxy=y;
Box2D.Collision.b2DynamicTree=z;
Box2D.Collision.b2DynamicTreeBroadPhase=v;
Box2D.Collision.b2DynamicTreeNode=x;
Box2D.Collision.b2DynamicTreePair=A;
Box2D.Collision.b2Manifold=
B;
Box2D.Collision.b2ManifoldPoint=H;
Box2D.Collision.b2Point=r;
Box2D.Collision.b2RayCastInput=J;
Box2D.Collision.b2RayCastOutput=E;
Box2D.Collision.b2Segment=P;
Box2D.Collision.b2SeparationFunction=L;
Box2D.Collision.b2Simplex=Q;
Box2D.Collision.b2SimplexCache=I;
Box2D.Collision.b2SimplexVertex=U;
Box2D.Collision.b2TimeOfImpact=N;
Box2D.Collision.b2TOIInput=O;
Box2D.Collision.b2WorldManifold=V;
Box2D.Collision.ClipVertex=R;
Box2D.Collision.Features=p;
Box2D.Collision.Shapes.b2CircleShape=u;
Box2D.Collision.Shapes.b2EdgeChainDef=
F;
Box2D.Collision.Shapes.b2EdgeShape=C;
Box2D.Collision.Shapes.b2MassData=K;
Box2D.Collision.Shapes.b2PolygonShape=D;
Box2D.Collision.Shapes.b2Shape=S;
Box2D.Common.b2internal="Box2D.Common.b2internal";
Box2D.Common.b2Color=j;
Box2D.Common.b2Settings=n;
Box2D.Common.Math.b2Mat22=M;
Box2D.Common.Math.b2Mat33=q;
Box2D.Common.Math.b2Math=G;
Box2D.Common.Math.b2Sweep=X;
Box2D.Common.Math.b2Transform=fa;
Box2D.Common.Math.b2Vec2=ba;
Box2D.Common.Math.b2Vec3=ja;
Box2D.Dynamics.b2Body=l;
Box2D.Dynamics.b2BodyDef=Z;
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
Box2D.Dynamics.Contacts.b2NullContact=ea;
Box2D.Dynamics.Contacts.b2PolyAndCircleContact=ra;
Box2D.Dynamics.Contacts.b2PolyAndEdgeContact=Ea;
Box2D.Dynamics.Contacts.b2PolygonContact=Oa;
Box2D.Dynamics.Contacts.b2PositionSolverManifold=
ta;
Box2D.Dynamics.Controllers.b2BuoyancyController=eb;
Box2D.Dynamics.Controllers.b2ConstantAccelController=W;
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
T;
Box2D.Dynamics.Joints.b2PulleyJointDef=ua;
Box2D.Dynamics.Joints.b2RevoluteJoint=Wa;
Box2D.Dynamics.Joints.b2RevoluteJointDef=oa;
Box2D.Dynamics.Joints.b2WeldJoint=wa;
Box2D.Dynamics.Joints.b2WeldJointDef=xa
})();
Box2D.postDefs=[];

(function(){
var b=Box2D.Collision.Shapes.b2CircleShape,c=Box2D.Collision.Shapes.b2PolygonShape,d=Box2D.Collision.Shapes.b2Shape,e=Box2D.Common.b2Settings,f=Box2D.Common.Math.b2Math,g=Box2D.Common.Math.b2Sweep,s=Box2D.Common.Math.b2Transform,m=Box2D.Common.Math.b2Vec2,t=Box2D.Collision.b2AABB,y=Box2D.Collision.b2Bound,z=Box2D.Collision.b2BoundValues,v=Box2D.Collision.b2Collision,x=Box2D.Collision.b2ContactID,A=Box2D.Collision.b2ContactPoint,B=Box2D.Collision.b2Distance,H=Box2D.Collision.b2DistanceInput,
r=Box2D.Collision.b2DistanceOutput,J=Box2D.Collision.b2DistanceProxy,E=Box2D.Collision.b2DynamicTree,P=Box2D.Collision.b2DynamicTreeBroadPhase,L=Box2D.Collision.b2DynamicTreeNode,Q=Box2D.Collision.b2DynamicTreePair,I=Box2D.Collision.b2Manifold,U=Box2D.Collision.b2ManifoldPoint,N=Box2D.Collision.b2Point,O=Box2D.Collision.b2RayCastInput,V=Box2D.Collision.b2RayCastOutput,R=Box2D.Collision.b2Segment,p=Box2D.Collision.b2SeparationFunction,u=Box2D.Collision.b2Simplex,F=Box2D.Collision.b2SimplexCache,C=
Box2D.Collision.b2SimplexVertex,K=Box2D.Collision.b2TimeOfImpact,D=Box2D.Collision.b2TOIInput,S=Box2D.Collision.b2WorldManifold,j=Box2D.Collision.ClipVertex,n=Box2D.Collision.Features,M=Box2D.Collision.IBroadPhase;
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
Math.abs(p),m=b.normal,g=0,u=0,r=0;
if(Math.abs(l)<Number.MIN_VALUE){
if(e<this.lowerBound.x||this.upperBound.x<e)return!1
}else if(g=1/l,u=(this.lowerBound.x-e)*g,g*=this.upperBound.x-e,r=-1,u>g&&(r=u,u=g,g=r,r=1),u>d&&(m.x=r,m.y=0,d=u),j=Math.min(j,g),d>j)return!1;
if(f<Number.MIN_VALUE){
if(n<this.lowerBound.y||this.upperBound.y<n)return!1
}else if(g=1/p,u=(this.lowerBound.y-n)*g,g*=this.upperBound.y-n,r=-1,u>g&&(r=u,u=g,g=r,r=1),u>d&&(m.y=r,m.x=0,d=u),j=Math.min(j,g),d>j)return!1;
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
y.b2Bound=function(){

};
y.prototype.IsLower=function(){
return 0==(this.value&1)
};
y.prototype.IsUpper=function(){
return 1==(this.value&1)
};
y.prototype.Swap=function(b){
var c=this.value,d=this.proxy,j=this.stabbingCount;
this.value=b.value;
this.proxy=b.proxy;
this.stabbingCount=b.stabbingCount;
b.value=c;
b.proxy=d;
b.stabbingCount=j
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

var l=parseInt(j.m_vertexCount),p=j.m_vertices,f,m;
f=c.R;
m=b[d];
b=f.col1.x*m.x+f.col2.x*m.y;
j=f.col1.y*m.x+f.col2.y*m.y;
f=e.R;
var g=f.col1.x*b+f.col1.y*j;
f=f.col2.x*b+f.col2.y*j;
for(var u=0,r=Number.MAX_VALUE,C=0;
C<l;
++C)m=p[C],m=m.x*g+m.y*f,m<r&&(r=m,u=C);
m=n[d];
f=c.R;
d=c.position.x+(f.col1.x*m.x+f.col2.x*m.y);
c=c.position.y+(f.col1.y*m.x+f.col2.y*m.y);
m=p[u];
f=e.R;
n=e.position.x+(f.col1.x*m.x+f.col2.x*m.y);
e=e.position.y+(f.col1.y*m.x+f.col2.y*m.y);
return(n-d)*b+(e-c)*j
};
v.FindMaxSeparation=function(b,
c,d,j,e){
var n=parseInt(c.m_vertexCount),l=c.m_normals,p,f;
f=e.R;
p=j.m_centroid;
var m=e.position.x+(f.col1.x*p.x+f.col2.x*p.y),g=e.position.y+(f.col1.y*p.x+f.col2.y*p.y);
f=d.R;
p=c.m_centroid;
m-=d.position.x+(f.col1.x*p.x+f.col2.x*p.y);
g-=d.position.y+(f.col1.y*p.x+f.col2.y*p.y);
f=m*d.R.col1.x+g*d.R.col1.y;
for(var g=m*d.R.col2.x+g*d.R.col2.y,m=0,u=-Number.MAX_VALUE,r=0;
r<n;
++r)p=l[r],p=p.x*f+p.y*g,p>u&&(u=p,m=r);
l=v.EdgeSeparation(c,d,m,j,e);
p=parseInt(0<=m-1?m-1:n-1);
f=v.EdgeSeparation(c,d,p,j,e);

var g=parseInt(m+1<n?m+1:0),u=v.EdgeSeparation(c,d,g,j,e),C=0,M=0;
if(f>l&&f>u)M=-1,r=p,C=f;
else if(u>l)M=1,r=g,C=u;
else return b[0]=m,l;
for(;
)if(m=-1==M?0<=r-1?r-1:n-1:r+1<n?r+1:0,l=v.EdgeSeparation(c,d,m,j,e),l>C)r=m,C=l;
else break;
b[0]=r;
return C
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
var l=f.col1.x*d.x+f.col2.x*d.y,m=f.col1.y*d.x+f.col2.y*d.y;
f=n.R;
d=f.col1.x*
l+f.col1.y*m;
m=f.col2.x*l+f.col2.y*m;
l=d;
f=0;
for(var g=Number.MAX_VALUE,u=0;
u<p;
++u)d=e[u],d=l*d.x+m*d.y,d<g&&(g=d,f=u);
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
var m;
v.s_edgeBO[0]=0;
var g=v.FindMaxSeparation(v.s_edgeBO,j,n,c,d);
m=v.s_edgeBO[0];
if(!(g>l)){
var u=0,r=0;
g>0.98*f+0.0010?(f=j,j=c,c=n,u=m,b.m_type=I.e_faceB,r=1):(f=c,c=d,d=
n,u=p,b.m_type=I.e_faceA,r=0);
p=v.s_incidentEdge;
v.FindIncidentEdge(p,f,c,u,j,d);
m=parseInt(f.m_vertexCount);
n=f.m_vertices;
var f=n[u],C;
C=u+1<m?n[parseInt(u+1)]:n[0];
u=v.s_localTangent;
u.Set(C.x-f.x,C.y-f.y);
u.Normalize();
n=v.s_localNormal;
n.x=u.y;
n.y=-u.x;
j=v.s_planePoint;
j.Set(0.5*(f.x+C.x),0.5*(f.y+C.y));
g=v.s_tangent;
m=c.R;
g.x=m.col1.x*u.x+m.col2.x*u.y;
g.y=m.col1.y*u.x+m.col2.y*u.y;
var M=v.s_tangent2;
M.x=-g.x;
M.y=-g.y;
u=v.s_normal;
u.x=g.y;
u.y=-g.x;
var F=v.s_v11,D=v.s_v12;
F.x=c.position.x+(m.col1.x*
f.x+m.col2.x*f.y);
F.y=c.position.y+(m.col1.y*f.x+m.col2.y*f.y);
D.x=c.position.x+(m.col1.x*C.x+m.col2.x*C.y);
D.y=c.position.y+(m.col1.y*C.x+m.col2.y*C.y);
c=u.x*F.x+u.y*F.y;
m=g.x*D.x+g.y*D.y+l;
C=v.s_clipPoints1;
f=v.s_clipPoints2;
D=v.ClipSegmentToLine(C,p,M,-g.x*F.x-g.y*F.y+l);
if(!(2>D)&&(D=v.ClipSegmentToLine(f,C,g,m),!(2>D))){
b.m_localPlaneNormal.SetV(n);
b.m_localPoint.SetV(j);
for(j=n=0;
j<e.b2_maxManifoldPoints;
++j)p=f[j],u.x*p.v.x+u.y*p.v.y-c<=l&&(g=b.m_points[n],m=d.R,M=p.v.x-d.position.x,F=p.v.y-
d.position.y,g.m_localPoint.x=M*m.col1.x+F*m.col1.y,g.m_localPoint.y=M*m.col2.x+F*m.col2.y,g.m_id.Set(p.id),g.m_id.features.flip=r,++n);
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
p*p+e*e>n*n||(b.m_type=I.e_circles,b.m_localPoint.SetV(c.m_p),
b.m_localPlaneNormal.SetZero(),b.m_pointCount=1,b.m_points[0].m_localPoint.SetV(j.m_p),b.m_points[0].m_id.key=0)
};
v.CollidePolygonAndCircle=function(b,c,d,j,e){
var n=b.m_pointCount=0,l=0,p,f;
f=e.R;
p=j.m_p;
var m=e.position.y+(f.col1.y*p.x+f.col2.y*p.y),n=e.position.x+(f.col1.x*p.x+f.col2.x*p.y)-d.position.x,l=m-d.position.y;
f=d.R;
d=n*f.col1.x+l*f.col1.y;
f=n*f.col2.x+l*f.col2.y;
var g=0,m=-Number.MAX_VALUE;
e=c.m_radius+j.m_radius;
var u=parseInt(c.m_vertexCount),r=c.m_vertices;
c=c.m_normals;
for(var C=
0;
C<u;
++C){
p=r[C];
n=d-p.x;
l=f-p.y;
p=c[C];
n=p.x*n+p.y*l;
if(n>e)return;
n>m&&(m=n,g=C)
}n=parseInt(g);
l=parseInt(n+1<u?n+1:0);
p=r[n];
r=r[l];
if(m<Number.MIN_VALUE)b.m_pointCount=1,b.m_type=I.e_faceA,b.m_localPlaneNormal.SetV(c[g]),b.m_localPoint.x=0.5*(p.x+r.x),b.m_localPoint.y=0.5*(p.y+r.y);
else if(m=(d-r.x)*(p.x-r.x)+(f-r.y)*(p.y-r.y),0>=(d-p.x)*(r.x-p.x)+(f-p.y)*(r.y-p.y)){
if((d-p.x)*(d-p.x)+(f-p.y)*(f-p.y)>e*e)return;
b.m_pointCount=1;
b.m_type=I.e_faceA;
b.m_localPlaneNormal.x=d-p.x;
b.m_localPlaneNormal.y=
f-p.y;
b.m_localPlaneNormal.Normalize();
b.m_localPoint.SetV(p)
}else if(0>=m){
if((d-r.x)*(d-r.x)+(f-r.y)*(f-r.y)>e*e)return;
b.m_pointCount=1;
b.m_type=I.e_faceA;
b.m_localPlaneNormal.x=d-r.x;
b.m_localPlaneNormal.y=f-r.y;
b.m_localPlaneNormal.Normalize();
b.m_localPoint.SetV(r)
}else{
g=0.5*(p.x+r.x);
p=0.5*(p.y+r.y);
m=(d-g)*c[n].x+(f-p)*c[n].y;
if(m>e)return;
b.m_pointCount=1;
b.m_type=I.e_faceA;
b.m_localPlaneNormal.x=c[n].x;
b.m_localPlaneNormal.y=c[n].y;
b.m_localPlaneNormal.Normalize();
b.m_localPoint.Set(g,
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
x.b2ContactID=function(){
this.features=new n
};
x.prototype.b2ContactID=function(){
this.features._m_id=this
};
x.prototype.Set=function(b){
this.key=b._key
};
x.prototype.Copy=function(){
var b=new x;
b.key=this.key;
return b
};
Object.defineProperty(x.prototype,"key",{
enumerable:!1,configurable:!0,get:function(){
return this._key
}
});
Object.defineProperty(x.prototype,"key",{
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
this.id=new x
};
B.b2Distance=function(){

};
B.Distance=function(b,c,d){
++B.b2_gjkCalls;
var j=d.proxyA,n=d.proxyB,p=d.transformA,l=d.transformB,g=B.s_simplex;
g.ReadCache(c,j,p,n,l);
var u=g.m_vertices,r=B.s_saveA,C=B.s_saveB,M=0;
g.GetClosestPoint().LengthSquared();
for(var F=0,D,K=0;
20>
K;
){
M=g.m_count;
for(F=0;
F<M;
F++)r[F]=u[F].indexA,C[F]=u[F].indexB;
switch(g.m_count){
case 1:break;
case 2:g.Solve2();
break;
case 3:g.Solve3();
break;
default:e.b2Assert(!1)
}if(3==g.m_count)break;
D=g.GetClosestPoint();
D.LengthSquared();
F=g.GetSearchDirection();
if(F.LengthSquared()<Number.MIN_VALUE*Number.MIN_VALUE)break;
D=u[g.m_count];
D.indexA=j.GetSupport(f.MulTMV(p.R,F.GetNegative()));
D.wA=f.MulX(p,j.GetVertex(D.indexA));
D.indexB=n.GetSupport(f.MulTMV(l.R,F));
D.wB=f.MulX(l,n.GetVertex(D.indexB));
D.w=
f.SubtractVV(D.wB,D.wA);
++K;
++B.b2_gjkIters;
for(var S=!1,F=0;
F<M;
F++)if(D.indexA==r[F]&&D.indexB==C[F]){
S=!0;
break
}if(S)break;
++g.m_count
}B.b2_gjkMaxIters=f.Max(B.b2_gjkMaxIters,K);
g.GetWitnessPoints(b.pointA,b.pointB);
b.distance=f.SubtractVV(b.pointA,b.pointB).Length();
b.iterations=K;
g.WriteCache(c);
d.useRadii&&(c=j.m_radius,n=n.m_radius,b.distance>c+n&&b.distance>Number.MIN_VALUE?(b.distance-=c+n,d=f.SubtractVV(b.pointB,b.pointA),d.Normalize(),b.pointA.x+=c*d.x,b.pointA.y+=c*d.y,b.pointB.x-=n*d.x,
b.pointB.y-=n*d.y):(D=new m,D.x=0.5*(b.pointA.x+b.pointB.x),D.y=0.5*(b.pointA.y+b.pointB.y),b.pointA.x=b.pointB.x=D.x,b.pointA.y=b.pointB.y=D.y,b.distance=0))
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
E.b2DynamicTree=function(){

};
E.prototype.b2DynamicTree=function(){
this.m_freeList=
this.m_root=null;
this.m_insertionCount=this.m_path=0
};
E.prototype.CreateProxy=function(b,c){
var d=this.AllocateNode(),j=e.b2_aabbExtension,n=e.b2_aabbExtension;
d.aabb.lowerBound.x=b.lowerBound.x-j;
d.aabb.lowerBound.y=b.lowerBound.y-n;
d.aabb.upperBound.x=b.upperBound.x+j;
d.aabb.upperBound.y=b.upperBound.y+n;
d.userData=c;
this.InsertLeaf(d);
return d
};
E.prototype.DestroyProxy=function(b){
this.RemoveLeaf(b);
this.FreeNode(b)
};
E.prototype.MoveProxy=function(b,c,d){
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
E.prototype.Rebalance=function(b){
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
E.prototype.GetFatAABB=function(b){
return b.aabb
};
E.prototype.GetUserData=function(b){
return b.userData
};
E.prototype.Query=function(b,c){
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
E.prototype.RayCast=function(b,c){
if(null!=this.m_root){
var d=c.p1,j=c.p2,e=f.SubtractVV(d,j);
e.Normalize();
var e=f.CrossFV(1,e),n=f.AbsV(e),l=c.maxFraction,
p=new t,m=0,g=0,m=d.x+l*(j.x-d.x),g=d.y+l*(j.y-d.y);
p.lowerBound.x=Math.min(d.x,m);
p.lowerBound.y=Math.min(d.y,g);
p.upperBound.x=Math.max(d.x,m);
p.upperBound.y=Math.max(d.y,g);
var u=new Vector,r=0;
for(u[r++]=this.m_root;
0<r;
)if(l=u[--r],!1!=l.aabb.TestOverlap(p)&&(m=l.aabb.GetCenter(),g=l.aabb.GetExtents(),!(0<Math.abs(e.x*(d.x-m.x)+e.y*(d.y-m.y))-n.x*g.x-n.y*g.y)))if(l.IsLeaf()){
m=new O;
m.p1=c.p1;
m.p2=c.p2;
m.maxFraction=c.maxFraction;
l=b(m,l);
if(0==l)break;
0<l&&(m=d.x+l*(j.x-d.x),g=d.y+l*(j.y-d.y),
p.lowerBound.x=Math.min(d.x,m),p.lowerBound.y=Math.min(d.y,g),p.upperBound.x=Math.max(d.x,m),p.upperBound.y=Math.max(d.y,g))
}else u[r++]=l.child1,u[r++]=l.child2
}
};
E.prototype.AllocateNode=function(){
if(this.m_freeList){
var b=this.m_freeList;
this.m_freeList=b.parent;
b.parent=null;
b.child1=null;
b.child2=null;
return b
}return new L
};
E.prototype.FreeNode=function(b){
b.parent=this.m_freeList;
this.m_freeList=b
};
E.prototype.InsertLeaf=function(b){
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
E.prototype.RemoveLeaf=function(b){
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
this.m_tree=new E;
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
I.b2Manifold=function(){
this.m_pointCount=0
};
I.prototype.b2Manifold=function(){
this.m_points=new Vector(e.b2_maxManifoldPoints);
for(var b=0;
b<e.b2_maxManifoldPoints;
b++)this.m_points[b]=new U;
this.m_localPlaneNormal=new m;
this.m_localPoint=new m
};
I.prototype.Reset=function(){
for(var b=0;
b<e.b2_maxManifoldPoints;
b++)(this.m_points[b]instanceof U?this.m_points[b]:null).Reset();
this.m_localPlaneNormal.SetZero();
this.m_localPoint.SetZero();
this.m_pointCount=
this.m_type=0
};
I.prototype.Set=function(b){
this.m_pointCount=b.m_pointCount;
for(var c=0;
c<e.b2_maxManifoldPoints;
c++)(this.m_points[c]instanceof U?this.m_points[c]:null).Set(b.m_points[c]);
this.m_localPlaneNormal.SetV(b.m_localPlaneNormal);
this.m_localPoint.SetV(b.m_localPoint);
this.m_type=b.m_type
};
I.prototype.Copy=function(){
var b=new I;
b.Set(this);
return b
};
Box2D.postDefs.push(function(){
Box2D.Collision.b2Manifold.e_circles=1;
Box2D.Collision.b2Manifold.e_faceA=2;
Box2D.Collision.b2Manifold.e_faceB=
4
});
U.b2ManifoldPoint=function(){
this.m_localPoint=new m;
this.m_id=new x
};
U.prototype.b2ManifoldPoint=function(){
this.Reset()
};
U.prototype.Reset=function(){
this.m_localPoint.SetZero();
this.m_tangentImpulse=this.m_normalImpulse=0;
this.m_id.key=0
};
U.prototype.Set=function(b){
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
V.b2RayCastOutput=function(){
this.normal=new m
};
R.b2Segment=function(){
this.p1=new m;
this.p2=new m
};
R.prototype.TestSegment=function(b,c,d,j){
void 0===j&&(j=0);
var e=d.p1,n=d.p2.x-e.x,l=d.p2.y-e.y;
d=this.p2.y-this.p1.y;
var p=-(this.p2.x-this.p1.x),f=100*Number.MIN_VALUE,
m=-(n*d+l*p);
if(m>f){
var g=e.x-this.p1.x,u=e.y-this.p1.y,e=g*d+u*p;
if(0<=e&&e<=j*m&&(j=-n*u+l*g,-f*m<=j&&j<=m*(1+f)))return e/=m,j=Math.sqrt(d*d+p*p),b[0]=e,c.Set(d/j,p/j),!0
}return!1
};
R.prototype.Extend=function(b){
this.ExtendForward(b);
this.ExtendBackward(b)
};
R.prototype.ExtendForward=function(b){
var c=this.p2.x-this.p1.x,d=this.p2.y-this.p1.y;
b=Math.min(0<c?(b.upperBound.x-this.p1.x)/c:0>c?(b.lowerBound.x-this.p1.x)/c:Number.POSITIVE_INFINITY,0<d?(b.upperBound.y-this.p1.y)/d:0>d?(b.lowerBound.y-
this.p1.y)/d:Number.POSITIVE_INFINITY);
this.p2.x=this.p1.x+c*b;
this.p2.y=this.p1.y+d*b
};
R.prototype.ExtendBackward=function(b){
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
var l,u,r,C,M=0,F=0;
1==g?(this.m_type=p.e_points,l=this.m_proxyA.GetVertex(b.indexA[0]),u=this.m_proxyB.GetVertex(b.indexB[0]),g=l,b=d.R,c=d.position.x+(b.col1.x*g.x+b.col2.x*g.y),j=d.position.y+(b.col1.y*g.x+b.col2.y*g.y),g=u,b=n.R,r=n.position.x+(b.col1.x*g.x+b.col2.x*g.y),C=n.position.y+(b.col1.y*g.x+b.col2.y*g.y),this.m_axis.x=r-c,this.m_axis.y=C-j,this.m_axis.Normalize()):(b.indexB[0]==b.indexB[1]?
(this.m_type=p.e_faceA,c=this.m_proxyA.GetVertex(b.indexA[0]),j=this.m_proxyA.GetVertex(b.indexA[1]),u=this.m_proxyB.GetVertex(b.indexB[0]),this.m_localPoint.x=0.5*(c.x+j.x),this.m_localPoint.y=0.5*(c.y+j.y),this.m_axis=f.CrossVF(f.SubtractVV(j,c),1),this.m_axis.Normalize(),g=this.m_axis,b=d.R,M=b.col1.x*g.x+b.col2.x*g.y,F=b.col1.y*g.x+b.col2.y*g.y,g=this.m_localPoint,b=d.R,c=d.position.x+(b.col1.x*g.x+b.col2.x*g.y),j=d.position.y+(b.col1.y*g.x+b.col2.y*g.y),g=u,b=n.R,r=n.position.x+(b.col1.x*g.x+
b.col2.x*g.y),C=n.position.y+(b.col1.y*g.x+b.col2.y*g.y),M=(r-c)*M+(C-j)*F):b.indexA[0]==b.indexA[0]?(this.m_type=p.e_faceB,r=this.m_proxyB.GetVertex(b.indexB[0]),C=this.m_proxyB.GetVertex(b.indexB[1]),l=this.m_proxyA.GetVertex(b.indexA[0]),this.m_localPoint.x=0.5*(r.x+C.x),this.m_localPoint.y=0.5*(r.y+C.y),this.m_axis=f.CrossVF(f.SubtractVV(C,r),1),this.m_axis.Normalize(),g=this.m_axis,b=n.R,M=b.col1.x*g.x+b.col2.x*g.y,F=b.col1.y*g.x+b.col2.y*g.y,g=this.m_localPoint,b=n.R,r=n.position.x+(b.col1.x*
g.x+b.col2.x*g.y),C=n.position.y+(b.col1.y*g.x+b.col2.y*g.y),g=l,b=d.R,c=d.position.x+(b.col1.x*g.x+b.col2.x*g.y),j=d.position.y+(b.col1.y*g.x+b.col2.y*g.y),M=(c-r)*M+(j-C)*F):(c=this.m_proxyA.GetVertex(b.indexA[0]),j=this.m_proxyA.GetVertex(b.indexA[1]),r=this.m_proxyB.GetVertex(b.indexB[0]),C=this.m_proxyB.GetVertex(b.indexB[1]),f.MulX(d,l),l=f.MulMV(d.R,f.SubtractVV(j,c)),f.MulX(n,u),M=f.MulMV(n.R,f.SubtractVV(C,r)),n=l.x*l.x+l.y*l.y,u=M.x*M.x+M.y*M.y,b=f.SubtractVV(M,l),d=l.x*b.x+l.y*b.y,b=M.x*
b.x+M.y*b.y,l=l.x*M.x+l.y*M.y,F=n*u-l*l,M=0,0!=F&&(M=f.Clamp((l*b-d*u)/F,0,1)),0>(l*M+b)/u&&(M=f.Clamp((l-d)/n,0,1)),l=new m,l.x=c.x+M*(j.x-c.x),l.y=c.y+M*(j.y-c.y),u=new m,u.x=r.x+M*(C.x-r.x),u.y=r.y+M*(C.y-r.y),0==M||1==M?(this.m_type=p.e_faceB,this.m_axis=f.CrossVF(f.SubtractVV(C,r),1),this.m_axis.Normalize(),this.m_localPoint=u):(this.m_type=p.e_faceA,this.m_axis=f.CrossVF(f.SubtractVV(j,c),1),this.m_localPoint=l)),0>M&&this.m_axis.NegativeSelf())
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
this.m_v1=new C;
this.m_v2=new C;
this.m_v3=new C;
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
for(var m=this.m_vertices,g=0;
g<this.m_count;
g++){
var u=m[g];
u.indexA=b.indexA[g];
u.indexB=b.indexB[g];
p=c.GetVertex(u.indexA);
l=j.GetVertex(u.indexB);
u.wA=f.MulX(d,p);
u.wB=f.MulX(n,l);
u.w=f.SubtractVV(u.wB,u.wA);
u.a=0
}if(1<this.m_count&&(b=b.metric,p=this.GetMetric(),p<0.5*b||2*b<p||p<Number.MIN_VALUE))this.m_count=0;
0==this.m_count&&
(u=m[0],u.indexA=0,u.indexB=0,p=c.GetVertex(0),l=j.GetVertex(0),u.wA=f.MulX(d,p),u.wB=f.MulX(n,l),u.w=f.SubtractVV(u.wB,u.wA),this.m_count=1)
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
var b=this.m_v1.w,c=this.m_v2.w,d=this.m_v3.w,j=f.SubtractVV(c,b),e=f.Dot(b,j),n=f.Dot(c,j),e=-e,l=f.SubtractVV(d,b),p=f.Dot(b,l),m=f.Dot(d,l),p=-p,g=f.SubtractVV(d,c),u=f.Dot(c,g),g=f.Dot(d,g),u=-u,l=f.CrossVV(j,l),j=l*f.CrossVV(c,d),d=l*f.CrossVV(d,b),b=l*f.CrossVV(b,c);
0>=e&&0>=p?this.m_count=this.m_v1.a=1:0<n&&0<e&&0>=b?(m=1/(n+e),this.m_v1.a=n*m,this.m_v2.a=e*m,this.m_count=2):0<m&&0<p&&0>=d?(n=1/(m+p),
this.m_v1.a=m*n,this.m_v3.a=p*n,this.m_count=2,this.m_v2.Set(this.m_v3)):0>=n&&0>=u?(this.m_count=this.m_v2.a=1,this.m_v1.Set(this.m_v2)):0>=m&&0>=g?(this.m_count=this.m_v3.a=1,this.m_v1.Set(this.m_v3)):0<g&&0<u&&0>=j?(n=1/(g+u),this.m_v2.a=g*n,this.m_v3.a=u*n,this.m_count=2,this.m_v1.Set(this.m_v3)):(n=1/(j+d+b),this.m_v1.a=j*n,this.m_v2.a=d*n,this.m_v3.a=b*n,this.m_count=3)
};
F.b2SimplexCache=function(){
this.indexA=new Vector_a2j_Number(3);
this.indexB=new Vector_a2j_Number(3)
};
C.b2SimplexVertex=
function(){

};
C.prototype.Set=function(b){
this.wA.SetV(b.wA);
this.wB.SetV(b.wB);
this.w.SetV(b.w);
this.a=b.a;
this.indexA=b.indexA;
this.indexB=b.indexB
};
K.b2TimeOfImpact=function(){

};
K.TimeOfImpact=function(b){
++K.b2_toiCalls;
var c=b.proxyA,d=b.proxyB,j=b.sweepA,n=b.sweepB;
e.b2Assert(j.t0==n.t0);
e.b2Assert(1-j.t0>Number.MIN_VALUE);
var p=c.m_radius+d.m_radius;
b=b.tolerance;
var l=0,m=0,g=0;
K.s_cache.count=0;
for(K.s_distanceInput.useRadii=!1;
){
j.GetTransform(K.s_xfA,l);
n.GetTransform(K.s_xfB,l);
K.s_distanceInput.proxyA=
c;
K.s_distanceInput.proxyB=d;
K.s_distanceInput.transformA=K.s_xfA;
K.s_distanceInput.transformB=K.s_xfB;
B.Distance(K.s_distanceOutput,K.s_cache,K.s_distanceInput);
if(0>=K.s_distanceOutput.distance){
l=1;
break
}K.s_fcn.Initialize(K.s_cache,c,K.s_xfA,d,K.s_xfB);
var u=K.s_fcn.Evaluate(K.s_xfA,K.s_xfB);
if(0>=u){
l=1;
break
}0==m&&(g=u>p?f.Max(p-b,0.75*p):f.Max(u-b,0.02*p));
if(u-g<0.5*b){
if(0==m){
l=1;
break
}break
}var r=l,C=l,M=1;
j.GetTransform(K.s_xfA,M);
n.GetTransform(K.s_xfB,M);
var F=K.s_fcn.Evaluate(K.s_xfA,
K.s_xfB);
if(F>=g){
l=1;
break
}for(var D=0;
){
var S=0,S=D&1?C+(g-u)*(M-C)/(F-u):0.5*(C+M);
j.GetTransform(K.s_xfA,S);
n.GetTransform(K.s_xfB,S);
var t=K.s_fcn.Evaluate(K.s_xfA,K.s_xfB);
if(f.Abs(t-g)<0.025*b){
r=S;
break
}t>g?(C=S,u=t):(M=S,F=t);
++D;
++K.b2_toiRootIters;
if(50==D)break
}K.b2_toiMaxRootIters=f.Max(K.b2_toiMaxRootIters,D);
if(r<(1+100*Number.MIN_VALUE)*l)break;
l=r;
m++;
++K.b2_toiIters;
if(1E3==m)break
}K.b2_toiMaxIters=f.Max(K.b2_toiMaxIters,m);
return l
};
Box2D.postDefs.push(function(){
Box2D.Collision.b2TimeOfImpact.b2_toiCalls=
0;
Box2D.Collision.b2TimeOfImpact.b2_toiIters=0;
Box2D.Collision.b2TimeOfImpact.b2_toiMaxIters=0;
Box2D.Collision.b2TimeOfImpact.b2_toiRootIters=0;
Box2D.Collision.b2TimeOfImpact.b2_toiMaxRootIters=0;
Box2D.Collision.b2TimeOfImpact.s_cache=new F;
Box2D.Collision.b2TimeOfImpact.s_distanceInput=new H;
Box2D.Collision.b2TimeOfImpact.s_xfA=new s;
Box2D.Collision.b2TimeOfImpact.s_xfB=new s;
Box2D.Collision.b2TimeOfImpact.s_fcn=new p;
Box2D.Collision.b2TimeOfImpact.s_distanceOutput=new r
});
D.b2TOIInput=function(){
this.proxyA=
new J;
this.proxyB=new J;
this.sweepA=new g;
this.sweepB=new g
};
S.b2WorldManifold=function(){
this.m_normal=new m
};
S.prototype.b2WorldManifold=function(){
this.m_points=new Vector(e.b2_maxManifoldPoints);
for(var b=0;
b<e.b2_maxManifoldPoints;
b++)this.m_points[b]=new m
};
S.prototype.Initialize=function(b,c,d,j,e){
void 0===d&&(d=0);
void 0===e&&(e=0);
if(0!=b.m_pointCount){
var n=0,l,p,f=0,m=0,g=0,u=0,r=0;
switch(b.m_type){
case I.e_circles:p=c.R;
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
case I.e_faceA:p=c.R;
l=b.m_localPlaneNormal;
f=p.col1.x*l.x+p.col2.x*
l.y;
m=p.col1.y*l.x+p.col2.y*l.y;
p=c.R;
l=b.m_localPoint;
g=c.position.x+p.col1.x*l.x+p.col2.x*l.y;
u=c.position.y+p.col1.y*l.x+p.col2.y*l.y;
this.m_normal.x=f;
this.m_normal.y=m;
for(n=0;
n<b.m_pointCount;
n++)p=j.R,l=b.m_points[n].m_localPoint,r=j.position.x+p.col1.x*l.x+p.col2.x*l.y,l=j.position.y+p.col1.y*l.x+p.col2.y*l.y,this.m_points[n].x=r+0.5*(d-(r-g)*f-(l-u)*m-e)*f,this.m_points[n].y=l+0.5*(d-(r-g)*f-(l-u)*m-e)*m;
break;
case I.e_faceB:p=j.R;
l=b.m_localPlaneNormal;
f=p.col1.x*l.x+p.col2.x*l.y;
m=p.col1.y*
l.x+p.col2.y*l.y;
p=j.R;
l=b.m_localPoint;
g=j.position.x+p.col1.x*l.x+p.col2.x*l.y;
u=j.position.y+p.col1.y*l.x+p.col2.y*l.y;
this.m_normal.x=-f;
this.m_normal.y=-m;
for(n=0;
n<b.m_pointCount;
n++)p=c.R,l=b.m_points[n].m_localPoint,r=c.position.x+p.col1.x*l.x+p.col2.x*l.y,l=c.position.y+p.col1.y*l.x+p.col2.y*l.y,this.m_points[n].x=r+0.5*(e-(r-g)*f-(l-u)*m-d)*f,this.m_points[n].y=l+0.5*(e-(r-g)*f-(l-u)*m-d)*m
}
}
};
j.ClipVertex=function(){
this.v=new m;
this.id=new x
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
var b=Box2D.Common.b2Settings,c=Box2D.Collision.Shapes.b2CircleShape,d=Box2D.Collision.Shapes.b2EdgeChainDef,e=Box2D.Collision.Shapes.b2EdgeShape,f=Box2D.Collision.Shapes.b2MassData,g=Box2D.Collision.Shapes.b2PolygonShape,s=Box2D.Collision.Shapes.b2Shape,m=Box2D.Common.Math.b2Mat22,t=Box2D.Common.Math.b2Math,y=Box2D.Common.Math.b2Transform,z=Box2D.Common.Math.b2Vec2,v=Box2D.Collision.b2Distance,x=Box2D.Collision.b2DistanceInput,A=Box2D.Collision.b2DistanceOutput,B=Box2D.Collision.b2DistanceProxy,
H=Box2D.Collision.b2SimplexCache;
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
var e=d.R,f=c.p1.x-(d.position.x+(e.col1.x*this.m_p.x+e.col2.x*this.m_p.y));
d=c.p1.y-(d.position.y+(e.col1.y*this.m_p.x+e.col2.y*this.m_p.y));
var e=c.p2.x-c.p1.x,m=c.p2.y-c.p1.y,g=f*e+d*m,t=e*e+m*m,s=g*g-t*(f*f+d*d-this.m_radius*this.m_radius);
if(0>s||t<Number.MIN_VALUE)return!1;
g=-(g+Math.sqrt(s));
return 0<=g&&g<=c.maxFraction*
t?(g/=t,b.fraction=g,b.normal.x=f+g*e,b.normal.y=d+g*m,b.normal.Normalize(),!0):!1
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
var m=f*f,f=c*(Math.asin(f/this.m_radius)+Math.PI/2)+f*Math.sqrt(c-m);
c=-2/3*Math.pow(c-m,1.5)/f;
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
e.prototype.TestPoint=function(){
return!1
};
e.prototype.RayCast=function(b,c,d){
var e,f=c.p2.x-c.p1.x,m=c.p2.y-c.p1.y;
e=d.R;
var g=d.position.x+(e.col1.x*this.m_v1.x+e.col2.x*this.m_v1.y),
t=d.position.y+(e.col1.y*this.m_v1.x+e.col2.y*this.m_v1.y),s=d.position.y+(e.col1.y*this.m_v2.x+e.col2.y*this.m_v2.y)-t;
d=-(d.position.x+(e.col1.x*this.m_v2.x+e.col2.x*this.m_v2.y)-g);
e=100*Number.MIN_VALUE;
var v=-(f*s+m*d);
if(v>e){
var g=c.p1.x-g,x=c.p1.y-t,t=g*s+x*d;
if(0<=t&&t<=c.maxFraction*v&&(c=-f*x+m*g,-e*v<=c&&c<=v*(1+e)))return b.fraction=t/v,c=Math.sqrt(s*s+d*d),b.normal.x=s/c,b.normal.y=d/c,!0
}return!1
};
e.prototype.ComputeAABB=function(b,c){
var d=c.R,e=c.position.x+(d.col1.x*this.m_v1.x+
d.col2.x*this.m_v1.y),f=c.position.y+(d.col1.y*this.m_v1.x+d.col2.y*this.m_v1.y),m=c.position.x+(d.col1.x*this.m_v2.x+d.col2.x*this.m_v2.y),d=c.position.y+(d.col1.y*this.m_v2.x+d.col2.y*this.m_v2.y);
e<m?(b.lowerBound.x=e,b.upperBound.x=m):(b.lowerBound.x=m,b.upperBound.x=e);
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
new z(b.x*c,b.y*c),m=t.MulX(d,this.m_v1);
d=t.MulX(d,this.m_v2);
var g=t.Dot(b,m)-c;
b=t.Dot(b,d)-c;
if(0<g){
if(0<b)return 0;
m.x=-b/(g-b)*m.x+g/(g-b)*d.x;
m.y=-b/(g-b)*m.y+g/(g-b)*d.y
}else 0<b&&(d.x=-b/(g-b)*m.x+g/(g-b)*d.x,d.y=-b/(g-b)*m.y+g/(g-b)*d.y);
e.x=(f.x+m.x+d.x)/3;
e.y=(f.y+m.y+d.y)/3;
return 0.5*((m.x-f.x)*(d.y-f.y)-(m.y-f.y)*(d.x-f.x))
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
return new z(b.position.x+(c.col1.x*this.m_coreV1.x+c.col2.x*this.m_coreV1.y),b.position.y+(c.col1.y*this.m_coreV1.x+c.col2.y*this.m_coreV1.y))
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
var e=b.R,f=b.position.x+(e.col1.x*this.m_coreV1.x+e.col2.x*this.m_coreV1.y),m=b.position.y+(e.col1.y*this.m_coreV1.x+
e.col2.y*this.m_coreV1.y),g=b.position.x+(e.col1.x*this.m_coreV2.x+e.col2.x*this.m_coreV2.y);
b=b.position.y+(e.col1.y*this.m_coreV2.x+e.col2.y*this.m_coreV2.y);
f*c+m*d>g*c+b*d?(this.s_supportVec.x=f,this.s_supportVec.y=m):(this.s_supportVec.x=g,this.s_supportVec.y=b);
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
this.center=new z(0,0);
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
b=new y;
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
for(var e=c.x-b.position.x,f=c.y-b.position.y,m=e*d.col1.x+f*d.col1.y,g=e*d.col2.x+f*d.col2.y,t=0;
t<this.m_vertexCount;
++t)if(d=this.m_vertices[t],e=m-d.x,f=g-d.y,d=this.m_normals[t],0<d.x*e+d.y*f)return!1;

return!0
};
g.prototype.RayCast=function(b,c,d){
var e=0,f=c.maxFraction,m=0,g=0,t,s,m=c.p1.x-d.position.x,g=c.p1.y-d.position.y;
t=d.R;
var v=m*t.col1.x+g*t.col1.y,x=m*t.col2.x+g*t.col2.y,m=c.p2.x-d.position.x,g=c.p2.y-d.position.y;
t=d.R;
c=m*t.col1.x+g*t.col1.y-v;
t=m*t.col2.x+g*t.col2.y-x;
for(var y=-1,p=0;
p<this.m_vertexCount;
++p){
s=this.m_vertices[p];
m=s.x-v;
g=s.y-x;
s=this.m_normals[p];
m=s.x*m+s.y*g;
g=s.x*c+s.y*t;
if(0==g){
if(0>m)return!1
}else 0>g&&m<e*g?(e=m/g,y=p):0<g&&m<f*g&&(f=m/g);
if(f<e-Number.MIN_VALUE)return!1
}return 0<=
y?(b.fraction=e,t=d.R,s=this.m_normals[y],b.normal.x=t.col1.x*s.x+t.col2.x*s.y,b.normal.y=t.col1.y*s.x+t.col2.y*s.y,!0):!1
};
g.prototype.ComputeAABB=function(b,c){
for(var d=c.R,e=this.m_vertices[0],f=c.position.x+(d.col1.x*e.x+d.col2.x*e.y),m=c.position.y+(d.col1.y*e.x+d.col2.y*e.y),g=f,t=m,s=1;
s<this.m_vertexCount;
++s)var e=this.m_vertices[s],v=c.position.x+(d.col1.x*e.x+d.col2.x*e.y),e=c.position.y+(d.col1.y*e.x+d.col2.y*e.y),f=f<v?f:v,m=m<e?m:e,g=g>v?g:v,t=t>e?t:e;
b.lowerBound.x=f-this.m_radius;

b.lowerBound.y=m-this.m_radius;
b.upperBound.x=g+this.m_radius;
b.upperBound.y=t+this.m_radius
};
g.prototype.ComputeMass=function(b,c){
void 0===c&&(c=0);
if(2==this.m_vertexCount)b.center.x=0.5*(this.m_vertices[0].x+this.m_vertices[1].x),b.center.y=0.5*(this.m_vertices[0].y+this.m_vertices[1].y),b.mass=0,b.I=0;
else{
for(var d=0,e=0,f=0,m=0,g=1/3,t=0;
t<this.m_vertexCount;
++t)var s=this.m_vertices[t],v=t+1<this.m_vertexCount?this.m_vertices[parseInt(t+1)]:this.m_vertices[0],x=s.x-0,y=s.y-0,p=v.x-0,u=v.y-
0,F=x*u-y*p,C=0.5*F,f=f+C,d=d+C*g*(0+s.x+v.x),e=e+C*g*(0+s.y+v.y),s=x,m=m+F*(g*(0.25*(s*s+p*s+p*p)+(0*s+0*p))+0+(g*(0.25*(y*y+u*y+u*u)+(0*y+0*u))+0));
b.mass=c*f;
b.center.Set(d*(1/f),e*(1/f));
b.I=c*m
}
};
g.prototype.ComputeSubmergedArea=function(b,c,d,e){
void 0===c&&(c=0);
var m=t.MulTMV(d.R,b),g=c-t.Dot(b,d.position),s=new Vector_a2j_Number,v=0,x=-1;
c=-1;
var y=!1;
for(b=b=0;
b<this.m_vertexCount;
++b){
s[b]=t.Dot(m,this.m_vertices[b])-g;
var A=s[b]<-Number.MIN_VALUE;
0<b&&(A?y||(x=b-1,v++):y&&(c=b-1,v++));

y=A
}switch(v){
case 0:return y?(b=new f,this.ComputeMass(b,1),e.SetV(t.MulX(d,b.center)),b.mass):0;
case 1:-1==x?x=this.m_vertexCount-1:c=this.m_vertexCount-1
}b=parseInt((x+1)%this.m_vertexCount);
m=parseInt((c+1)%this.m_vertexCount);
g=(0-s[x])/(s[b]-s[x]);
s=(0-s[c])/(s[m]-s[c]);
x=new z(this.m_vertices[x].x*(1-g)+this.m_vertices[b].x*g,this.m_vertices[x].y*(1-g)+this.m_vertices[b].y*g);
c=new z(this.m_vertices[c].x*(1-s)+this.m_vertices[m].x*s,this.m_vertices[c].y*(1-s)+this.m_vertices[m].y*s);
s=0;
g=
new z;
for(v=this.m_vertices[b];
b!=m;
)b=(b+1)%this.m_vertexCount,y=b==m?c:this.m_vertices[b],A=0.5*((v.x-x.x)*(y.y-x.y)-(v.y-x.y)*(y.x-x.x)),s+=A,g.x+=A*(x.x+v.x+y.x)/3,g.y+=A*(x.y+v.y+y.y)/3,v=y;
g.Multiply(1/s);
e.SetV(t.MulX(d,g));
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
new z;
this.m_vertices=new Vector;
this.m_normals=new Vector
};
g.prototype.Reserve=function(b){
void 0===b&&(b=0);
for(var c=parseInt(this.m_vertices.length);
c<b;
c++)this.m_vertices[c]=new z,this.m_normals[c]=new z
};
g.ComputeCentroid=function(b,c){
void 0===c&&(c=0);
for(var d=new z,e=0,f=1/3,m=0;
m<c;
++m){
var g=b[m],t=m+1<c?b[parseInt(m+1)]:b[0],s=0.5*((g.x-0)*(t.y-0)-(g.y-0)*(t.x-0)),e=e+s;
d.x+=s*f*(0+g.x+t.x);
d.y+=s*f*(0+g.y+t.y)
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
for(var m=f[parseInt(e-1)],g=f[e].x-m.x,t=f[e].y-m.y,s=Math.sqrt(g*g+t*t),g=g/s,t=t/s,v=-t,x=g,y=s=Number.MAX_VALUE,p=-Number.MAX_VALUE,u=-Number.MAX_VALUE,F=0;
F<d;
++F){
var C=f[F].x-m.x,K=f[F].y-m.y,D=g*C+t*K,C=v*C+x*K;
D<s&&(s=D);
C<y&&(y=C);
D>p&&(p=D);
C>u&&(u=C)
}F=(p-s)*(u-y);
F<0.95*c&&(c=F,b.R.col1.x=g,b.R.col1.y=t,b.R.col2.x=v,b.R.col2.y=x,g=0.5*(s+p),t=0.5*(y+u),v=b.R,b.center.x=m.x+(v.col1.x*
g+v.col2.x*t),b.center.y=m.y+(v.col1.y*g+v.col2.y*t),b.extents.x=0.5*(p-s),b.extents.y=0.5*(u-y))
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
var f=new x;
f.proxyA=new B;
f.proxyA.Set(b);
f.proxyB=new B;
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
var e=this.col1.x,f=this.col2.x,g=this.col1.y,s=this.col2.y,B=e*s-f*g;
0!=B&&(B=1/B);

b.x=B*(s*c-f*d);
b.y=B*(e*d-g*c);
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
var e=this.col1.x,f=this.col2.x,g=this.col1.y,s=this.col2.y,B=e*s-f*g;
0!=B&&(B=1/B);
b.x=B*(s*c-f*d);
b.y=B*(e*d-g*c);
return b
};
c.prototype.Solve33=function(b,c,d,e){
void 0===c&&(c=0);
void 0===d&&(d=0);
void 0===e&&(e=0);
var f=this.col1.x,
g=this.col1.y,s=this.col1.z,B=this.col2.x,H=this.col2.y,r=this.col2.z,J=this.col3.x,E=this.col3.y,P=this.col3.z,L=f*(H*P-r*E)+g*(r*J-B*P)+s*(B*E-H*J);
0!=L&&(L=1/L);
b.x=L*(c*(H*P-r*E)+d*(r*J-B*P)+e*(B*E-H*J));
b.y=L*(f*(d*P-e*E)+g*(e*J-c*P)+s*(c*E-d*J));
b.z=L*(f*(H*e-r*d)+g*(r*c-B*e)+s*(B*d-H*c));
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
var b=Box2D.Common.Math.b2Math,c=Box2D.Common.Math.b2Sweep,d=Box2D.Common.Math.b2Transform,e=Box2D.Common.Math.b2Vec2,f=Box2D.Common.b2Color,g=Box2D.Common.b2Settings,s=Box2D.Collision.b2AABB,m=Box2D.Collision.b2ContactPoint,t=Box2D.Collision.b2DynamicTreeBroadPhase,y=Box2D.Collision.b2RayCastInput,z=Box2D.Collision.b2RayCastOutput,v=Box2D.Collision.Shapes.b2CircleShape,x=Box2D.Collision.Shapes.b2EdgeShape,A=Box2D.Collision.Shapes.b2MassData,B=Box2D.Collision.Shapes.b2PolygonShape,H=Box2D.Collision.Shapes.b2Shape,
r=Box2D.Dynamics.b2Body,J=Box2D.Dynamics.b2BodyDef,E=Box2D.Dynamics.b2ContactFilter,P=Box2D.Dynamics.b2ContactImpulse,L=Box2D.Dynamics.b2ContactListener,Q=Box2D.Dynamics.b2ContactManager,I=Box2D.Dynamics.b2DebugDraw,U=Box2D.Dynamics.b2DestructionListener,N=Box2D.Dynamics.b2FilterData,O=Box2D.Dynamics.b2Fixture,V=Box2D.Dynamics.b2FixtureDef,R=Box2D.Dynamics.b2Island,p=Box2D.Dynamics.b2TimeStep,u=Box2D.Dynamics.b2World,F=Box2D.Dynamics.Contacts.b2Contact,C=Box2D.Dynamics.Contacts.b2ContactFactory,K=
Box2D.Dynamics.Contacts.b2ContactSolver,D=Box2D.Dynamics.Joints.b2Joint,S=Box2D.Dynamics.Joints.b2PulleyJoint;
r.b2Body=function(){
this.m_xf=new d;
this.m_sweep=new c;
this.m_linearVelocity=new e;
this.m_force=new e
};
r.prototype.connectEdges=function(c,d,e){
void 0===e&&(e=0);
var p=Math.atan2(d.GetDirectionVector().y,d.GetDirectionVector().x);
e=b.MulFV(Math.tan(0.5*(p-e)),d.GetDirectionVector());
e=b.SubtractVV(e,d.GetNormalVector());
e=b.MulFV(g.b2_toiSlop,e);
e=b.AddVV(e,d.GetVertex1());
var f=b.AddVV(c.GetDirectionVector(),
d.GetDirectionVector());
f.Normalize();
var m=0<b.Dot(c.GetDirectionVector(),d.GetNormalVector());
c.SetNextEdge(d,e,f,m);
d.SetPrevEdge(c,e,f,m);
return p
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
var d=new V;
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
var d=c.contact,c=c.next,e=d.GetFixtureA(),p=d.GetFixtureB();
(b==e||b==p)&&this.m_world.m_contactManager.Destroy(d)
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
for(var d=this.GetLinearVelocity().Copy(),e=this.GetAngularVelocity(),p=this.GetWorldCenter(),
f=this.m_world.CreateBody(this.GetDefinition()),g,m=this.m_fixtureList;
m;
)if(c(m)){
var u=m.m_next;
g?g.m_next=u:this.m_fixtureList=u;
this.m_fixtureCount--;
m.m_next=f.m_fixtureList;
f.m_fixtureList=m;
f.m_fixtureCount++;
m.m_body=f;
m=u
}else g=m,m=m.m_next;
this.ResetMassData();
f.ResetMassData();
g=this.GetWorldCenter();
c=f.GetWorldCenter();
g=b.AddVV(d,b.CrossFV(e,b.SubtractVV(g,p)));
d=b.AddVV(d,b.CrossFV(e,b.SubtractVV(c,p)));
this.SetLinearVelocity(g);
f.SetLinearVelocity(d);
this.SetAngularVelocity(e);
f.SetAngularVelocity(e);

this.SynchronizeFixtures();
f.SynchronizeFixtures();
return f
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
E.b2ContactFilter=function(){

};
E.prototype.ShouldCollide=function(b,c){
var d=b.GetFilterData(),e=c.GetFilterData();
return d.groupIndex==e.groupIndex&&0!=d.groupIndex?
0<d.groupIndex:0!=(d.maskBits&e.categoryBits)&&0!=(d.categoryBits&e.maskBits)
};
E.prototype.RayCollide=function(b,c){
return!b?!0:this.ShouldCollide(b instanceof O?b:null,c)
};
Box2D.postDefs.push(function(){
Box2D.Dynamics.b2ContactFilter.b2_defaultFilter=new E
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
this.m_contactFilter=E.b2_defaultFilter;
this.m_contactListener=L.b2_defaultListener;
this.m_contactFactory=new C(this.m_allocator);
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
var m=g.contact.GetFixtureA(),u=g.contact.GetFixtureB();
if(m==d&&u==e||m==e&&u==d)return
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
if(b.m_flags&F.e_filterFlag){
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
}b.m_flags&=~F.e_filterFlag
}!1==this.m_broadPhase.TestOverlap(c.m_proxy,d.m_proxy)?(c=b,b=c.GetNext(),this.Destroy(c)):(b.Update(this.m_contactListener),b=b.GetNext())
}
}
};
Box2D.postDefs.push(function(){
Box2D.Dynamics.b2ContactManager.s_evalCP=new m
});
I.b2DebugDraw=function(){

};
I.prototype.b2DebugDraw=function(){

};
I.prototype.SetFlags=function(){

};
I.prototype.GetFlags=function(){

};
I.prototype.AppendFlags=function(){

};
I.prototype.ClearFlags=function(){

};
I.prototype.SetSprite=
function(){

};
I.prototype.GetSprite=function(){

};
I.prototype.SetDrawScale=function(){

};
I.prototype.GetDrawScale=function(){

};
I.prototype.SetLineThickness=function(){

};
I.prototype.GetLineThickness=function(){

};
I.prototype.SetAlpha=function(){

};
I.prototype.GetAlpha=function(){

};
I.prototype.SetFillAlpha=function(){

};
I.prototype.GetFillAlpha=function(){

};
I.prototype.SetXFormScale=function(){

};
I.prototype.GetXFormScale=function(){

};
I.prototype.DrawPolygon=function(){

};
I.prototype.DrawSolidPolygon=function(){

};

I.prototype.DrawCircle=function(){

};
I.prototype.DrawSolidCircle=function(){

};
I.prototype.DrawSegment=function(){

};
I.prototype.DrawTransform=function(){

};
Box2D.postDefs.push(function(){
Box2D.Dynamics.b2DebugDraw.e_shapeBit=1;
Box2D.Dynamics.b2DebugDraw.e_jointBit=2;
Box2D.Dynamics.b2DebugDraw.e_aabbBit=4;
Box2D.Dynamics.b2DebugDraw.e_pairBit=8;
Box2D.Dynamics.b2DebugDraw.e_centerOfMassBit=16;
Box2D.Dynamics.b2DebugDraw.e_controllerBit=32
});
U.b2DestructionListener=function(){

};
U.prototype.SayGoodbyeJoint=
function(){

};
U.prototype.SayGoodbyeFixture=function(){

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
V.b2FixtureDef=function(){
this.filter=new N
};
V.prototype.b2FixtureDef=function(){
this.userData=this.shape=
null;
this.friction=0.2;
this.density=this.restitution=0;
this.filter.categoryBits=1;
this.filter.maskBits=65535;
this.filter.groupIndex=0;
this.isSensor=!1
};
R.b2Island=function(){

};
R.prototype.b2Island=function(){
this.m_bodies=new Vector;
this.m_contacts=new Vector;
this.m_joints=new Vector
};
R.prototype.Initialize=function(b,c,d,e,p,f){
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
R.prototype.Clear=function(){
this.m_jointCount=this.m_contactCount=this.m_bodyCount=0
};
R.prototype.Solve=function(c,d,e){
for(var p=0,f=0,m,p=0;
p<this.m_bodyCount;
++p)f=this.m_bodies[p],f.GetType()==r.b2_dynamicBody&&(f.m_linearVelocity.x+=c.dt*(d.x+
f.m_invMass*f.m_force.x),f.m_linearVelocity.y+=c.dt*(d.y+f.m_invMass*f.m_force.y),f.m_angularVelocity+=c.dt*f.m_invI*f.m_torque,f.m_linearVelocity.Multiply(b.Clamp(1-c.dt*f.m_linearDamping,0,1)),f.m_angularVelocity*=b.Clamp(1-c.dt*f.m_angularDamping,0,1));
this.m_contactSolver.Initialize(c,this.m_contacts,this.m_contactCount,this.m_allocator);
d=this.m_contactSolver;
d.InitVelocityConstraints(c);
for(p=0;
p<this.m_jointCount;
++p)m=this.m_joints[p],m.InitVelocityConstraints(c);
for(p=0;
p<c.velocityIterations;
++p){
for(f=
0;
f<this.m_jointCount;
++f)m=this.m_joints[f],m.SolveVelocityConstraints(c);
d.SolveVelocityConstraints()
}for(p=0;
p<this.m_jointCount;
++p)m=this.m_joints[p],m.FinalizeVelocityConstraints();
d.FinalizeVelocityConstraints();
for(p=0;
p<this.m_bodyCount;
++p)if(f=this.m_bodies[p],f.GetType()!=r.b2_staticBody){
var u=c.dt*f.m_linearVelocity.x,C=c.dt*f.m_linearVelocity.y;
u*u+C*C>g.b2_maxTranslationSquared&&(f.m_linearVelocity.Normalize(),f.m_linearVelocity.x*=g.b2_maxTranslation*c.inv_dt,f.m_linearVelocity.y*=
g.b2_maxTranslation*c.inv_dt);
u=c.dt*f.m_angularVelocity;
u*u>g.b2_maxRotationSquared&&(f.m_angularVelocity=0>f.m_angularVelocity?-g.b2_maxRotation*c.inv_dt:g.b2_maxRotation*c.inv_dt);
f.m_sweep.c0.SetV(f.m_sweep.c);
f.m_sweep.a0=f.m_sweep.a;
f.m_sweep.c.x+=c.dt*f.m_linearVelocity.x;
f.m_sweep.c.y+=c.dt*f.m_linearVelocity.y;
f.m_sweep.a+=c.dt*f.m_angularVelocity;
f.SynchronizeTransform()
}for(p=0;
p<c.positionIterations;
++p){
u=d.SolvePositionConstraints(g.b2_contactBaumgarte);
C=!0;
for(f=0;
f<this.m_jointCount;
++f)m=
this.m_joints[f],m=m.SolvePositionConstraints(g.b2_contactBaumgarte),C=C&&m;
if(u&&C)break
}this.Report(d.m_constraints);
if(e){
e=Number.MAX_VALUE;
d=g.b2_linearSleepTolerance*g.b2_linearSleepTolerance;
u=g.b2_angularSleepTolerance*g.b2_angularSleepTolerance;
for(p=0;
p<this.m_bodyCount;
++p)f=this.m_bodies[p],f.GetType()!=r.b2_staticBody&&(0==(f.m_flags&r.e_allowSleepFlag)&&(e=f.m_sleepTime=0),0==(f.m_flags&r.e_allowSleepFlag)||f.m_angularVelocity*f.m_angularVelocity>u||b.Dot(f.m_linearVelocity,f.m_linearVelocity)>
d?e=f.m_sleepTime=0:(f.m_sleepTime+=c.dt,e=b.Min(e,f.m_sleepTime)));
if(e>=g.b2_timeToSleep)for(p=0;
p<this.m_bodyCount;
++p)f=this.m_bodies[p],f.SetAwake(!1)
}
};
R.prototype.SolveTOI=function(b){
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
var p=b.dt*d.m_linearVelocity.x,f=b.dt*d.m_linearVelocity.y;
p*p+f*f>g.b2_maxTranslationSquared&&(d.m_linearVelocity.Normalize(),d.m_linearVelocity.x*=g.b2_maxTranslation*b.inv_dt,d.m_linearVelocity.y*=g.b2_maxTranslation*b.inv_dt);
p=b.dt*d.m_angularVelocity;
p*p>g.b2_maxRotationSquared&&(d.m_angularVelocity=0>d.m_angularVelocity?-g.b2_maxRotation*b.inv_dt:g.b2_maxRotation*b.inv_dt);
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
p=e.SolvePositionConstraints(0.75);
f=!0;
for(d=0;
d<this.m_jointCount;
++d)var m=this.m_joints[d].SolvePositionConstraints(g.b2_contactBaumgarte),f=f&&m;
if(p&&f)break
}this.Report(e.m_constraints)
};
R.prototype.Report=function(b){
if(null!=this.m_listener)for(var c=0;
c<this.m_contactCount;
++c){
for(var d=this.m_contacts[c],
e=b[c],p=0;
p<e.pointCount;
++p)R.s_impulse.normalImpulses[p]=e.points[p].normalImpulse,R.s_impulse.tangentImpulses[p]=e.points[p].tangentImpulse;
this.m_listener.PostSolve(d,R.s_impulse)
}
};
R.prototype.AddBody=function(b){
b.m_islandIndex=this.m_bodyCount;
this.m_bodies[this.m_bodyCount++]=b
};
R.prototype.AddContact=function(b){
this.m_contacts[this.m_contactCount++]=b
};
R.prototype.AddJoint=function(b){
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
this.m_contactSolver=new K;
this.m_island=new R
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
var c=D.Create(b,null);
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
D.Destroy(b,null);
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
var m=new f(0,0,0);
if(b&I.e_shapeBit)for(c=this.m_bodyList;
c;
c=
c.m_next){
g=c.m_xf;
for(d=c.GetFixtureList();
d;
d=d.m_next)p=d.GetShape(),!1==c.IsActive()?m.Set(0.5,0.5,0.3):c.GetType()==r.b2_staticBody?m.Set(0.5,0.9,0.5):c.GetType()==r.b2_kinematicBody?m.Set(0.5,0.5,0.9):!1==c.IsAwake()?m.Set(0.6,0.6,0.6):m.Set(0.9,0.7,0.7),this.DrawShape(p,g,m)
}if(b&I.e_jointBit)for(c=this.m_jointList;
c;
c=c.m_next)this.DrawJoint(c);
if(b&I.e_controllerBit)for(c=this.m_controllerList;
c;
c=c.m_next)c.Draw(this.m_debugDraw);
if(b&I.e_pairBit){
m.Set(0.3,0.9,0.9);
for(c=this.m_contactManager.m_contactList;
c;
c=
c.GetNext())p=c.GetFixtureA(),d=c.GetFixtureB(),p=p.GetAABB().GetCenter(),d=d.GetAABB().GetCenter(),this.m_debugDraw.DrawSegment(p,d,m)
}if(b&I.e_aabbBit){
p=this.m_contactManager.m_broadPhase;
g=[new e,new e,new e,new e];
for(c=this.m_bodyList;
c;
c=c.GetNext())if(!1!=c.IsActive())for(d=c.GetFixtureList();
d;
d=d.GetNext()){
var C=p.GetFatAABB(d.m_proxy);
g[0].Set(C.lowerBound.x,C.lowerBound.y);
g[1].Set(C.upperBound.x,C.lowerBound.y);
g[2].Set(C.upperBound.x,C.upperBound.y);
g[3].Set(C.lowerBound.x,C.upperBound.y);

this.m_debugDraw.DrawPolygon(g,4,m)
}
}if(b&I.e_centerOfMassBit)for(c=this.m_bodyList;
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
var p=this.m_contactManager.m_broadPhase,f=new s;
c.ComputeAABB(f,e);
p.Query(function(d){
d=p.GetUserData(d)instanceof
O?p.GetUserData(d):null;
return H.TestOverlap(c,e,d.GetShape(),d.GetBody().GetTransform())?b(d):!0
},f)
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
var p=this.m_contactManager.m_broadPhase,f=new z,g=new y(c,
d);
p.RayCast(function(g,m){
var u=p.GetUserData(m),u=u instanceof O?u:null;
if(u.RayCast(f,g)){
var l=f.fraction,C=new e((1-l)*c.x+l*d.x,(1-l)*c.y+l*d.y);
return b(u,C,f.normal,l)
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
e.m_next)e.m_flags&=~F.e_islandFlag;
for(e=this.m_jointList;
e;
e=e.m_next)e.m_islandFlag=!1;
parseInt(this.m_bodyCount);
for(var e=this.s_stack,p=this.m_bodyList;
p;
p=p.m_next)if(!(p.m_flags&r.e_islandFlag)&&!(!1==p.IsAwake()||!1==p.IsActive())&&p.GetType()!=r.b2_staticBody){
d.Clear();
var f=0;
e[f++]=p;
for(p.m_flags|=r.e_islandFlag;
0<f;
)if(c=e[--f],d.AddBody(c),!1==c.IsAwake()&&c.SetAwake(!0),c.GetType()!=r.b2_staticBody){
for(var g,m=c.m_contactList;
m;
m=m.next)if(!(m.contact.m_flags&F.e_islandFlag)&&!(!0==
m.contact.IsSensor()||!1==m.contact.IsEnabled()||!1==m.contact.IsTouching()))d.AddContact(m.contact),m.contact.m_flags|=F.e_islandFlag,g=m.other,g.m_flags&r.e_islandFlag||(e[f++]=g,g.m_flags|=r.e_islandFlag);
for(c=c.m_jointList;
c;
c=c.next)!0!=c.joint.m_islandFlag&&(g=c.other,!1!=g.IsActive()&&(d.AddJoint(c.joint),c.joint.m_islandFlag=!0,g.m_flags&r.e_islandFlag||(e[f++]=g,g.m_flags|=r.e_islandFlag)))
}d.Solve(b,this.m_gravity,this.m_allowSleep);
for(f=0;
f<d.m_bodyCount;
++f)c=d.m_bodies[f],c.GetType()==
r.b2_staticBody&&(c.m_flags&=~r.e_islandFlag)
}for(f=0;
f<e.length&&e[f];
++f)e[f]=null;
for(c=this.m_bodyList;
c;
c=c.m_next)!1==c.IsAwake()||!1==c.IsActive()||c.GetType()!=r.b2_staticBody&&c.SynchronizeFixtures();
this.m_contactManager.FindNewContacts()
};
u.prototype.SolveTOI=function(b){
var c,d,e,p=this.m_island;
p.Initialize(this.m_bodyCount,g.b2_maxTOIContactsPerIsland,g.b2_maxTOIJointsPerIsland,null,this.m_contactManager.m_contactListener,this.m_contactSolver);
var f=u.s_queue;
for(c=this.m_bodyList;
c;
c=
c.m_next)c.m_flags&=~r.e_islandFlag,c.m_sweep.t0=0;
for(e=this.m_contactList;
e;
e=e.m_next)e.m_flags&=~(F.e_toiFlag|F.e_islandFlag);
for(e=this.m_jointList;
e;
e=e.m_next)e.m_islandFlag=!1;
for(;
){
var m=null,C=1;
for(e=this.m_contactList;
e;
e=e.m_next)if(!(!0==e.IsSensor()||!1==e.IsEnabled()||!1==e.IsContinuous())){
if(e.m_flags&F.e_toiFlag)c=e.m_toi;
else{
c=e.m_fixtureA;
d=e.m_fixtureB;
c=c.m_body;
d=d.m_body;
if((c.GetType()!=r.b2_dynamicBody||!1==c.IsAwake())&&(d.GetType()!=r.b2_dynamicBody||!1==d.IsAwake()))continue;

var D=c.m_sweep.t0;
c.m_sweep.t0<d.m_sweep.t0?(D=d.m_sweep.t0,c.m_sweep.Advance(D)):d.m_sweep.t0<c.m_sweep.t0&&(D=c.m_sweep.t0,d.m_sweep.Advance(D));
c=e.ComputeTOI(c.m_sweep,d.m_sweep);
g.b2Assert(0<=c&&1>=c);
0<c&&1>c&&(c=(1-c)*D+c,1<c&&(c=1));
e.m_toi=c;
e.m_flags|=F.e_toiFlag
}Number.MIN_VALUE<c&&c<C&&(m=e,C=c)
}if(null==m||1-100*Number.MIN_VALUE<C)break;
c=m.m_fixtureA;
d=m.m_fixtureB;
c=c.m_body;
d=d.m_body;
u.s_backupA.Set(c.m_sweep);
u.s_backupB.Set(d.m_sweep);
c.Advance(C);
d.Advance(C);
m.Update(this.m_contactManager.m_contactListener);

m.m_flags&=~F.e_toiFlag;
if(!0==m.IsSensor()||!1==m.IsEnabled())c.m_sweep.Set(u.s_backupA),d.m_sweep.Set(u.s_backupB),c.SynchronizeTransform(),d.SynchronizeTransform();
else if(!1!=m.IsTouching()){
c.GetType()!=r.b2_dynamicBody&&(c=d);
p.Clear();
m=e=0;
f[e+m++]=c;
for(c.m_flags|=r.e_islandFlag;
0<m;
)if(c=f[e++],--m,p.AddBody(c),!1==c.IsAwake()&&c.SetAwake(!0),c.GetType()==r.b2_dynamicBody){
for(d=c.m_contactList;
d&&p.m_contactCount!=p.m_contactCapacity;
d=d.next)if(!(d.contact.m_flags&F.e_islandFlag)&&!(!0==
d.contact.IsSensor()||!1==d.contact.IsEnabled()||!1==d.contact.IsTouching()))p.AddContact(d.contact),d.contact.m_flags|=F.e_islandFlag,D=d.other,D.m_flags&r.e_islandFlag||(D.GetType()!=r.b2_staticBody&&(D.Advance(C),D.SetAwake(!0)),f[e+m]=D,++m,D.m_flags|=r.e_islandFlag);
for(c=c.m_jointList;
c;
c=c.next)p.m_jointCount!=p.m_jointCapacity&&!0!=c.joint.m_islandFlag&&(D=c.other,!1!=D.IsActive()&&(p.AddJoint(c.joint),c.joint.m_islandFlag=!0,D.m_flags&r.e_islandFlag||(D.GetType()!=r.b2_staticBody&&(D.Advance(C),
D.SetAwake(!0)),f[e+m]=D,++m,D.m_flags|=r.e_islandFlag)))
}e=u.s_timestep;
e.warmStarting=!1;
e.dt=(1-C)*b.dt;
e.inv_dt=1/e.dt;
e.dtRatio=0;
e.velocityIterations=b.velocityIterations;
e.positionIterations=b.positionIterations;
p.SolveTOI(e);
for(C=C=0;
C<p.m_bodyCount;
++C)if(c=p.m_bodies[C],c.m_flags&=~r.e_islandFlag,!1!=c.IsAwake()&&c.GetType()==r.b2_dynamicBody){
c.SynchronizeFixtures();
for(d=c.m_contactList;
d;
d=d.next)d.contact.m_flags&=~F.e_toiFlag
}for(C=0;
C<p.m_contactCount;
++C)e=p.m_contacts[C],e.m_flags&=
~(F.e_toiFlag|F.e_islandFlag);
for(C=0;
C<p.m_jointCount;
++C)e=p.m_joints[C],e.m_islandFlag=!1;
this.m_contactManager.FindNewContacts()
}
}
};
u.prototype.DrawJoint=function(b){
var c=b.GetBodyA(),d=b.GetBodyB(),e=c.m_xf.position,p=d.m_xf.position,f=b.GetAnchorA(),g=b.GetAnchorB(),m=u.s_jointColor;
switch(b.m_type){
case D.e_distanceJoint:this.m_debugDraw.DrawSegment(f,g,m);
break;
case D.e_pulleyJoint:c=b instanceof S?b:null;
b=c.GetGroundAnchorA();
c=c.GetGroundAnchorB();
this.m_debugDraw.DrawSegment(b,f,m);
this.m_debugDraw.DrawSegment(c,
g,m);
this.m_debugDraw.DrawSegment(b,c,m);
break;
case D.e_mouseJoint:this.m_debugDraw.DrawSegment(f,g,m);
break;
default:c!=this.m_groundBody&&this.m_debugDraw.DrawSegment(e,f,m),this.m_debugDraw.DrawSegment(f,g,m),d!=this.m_groundBody&&this.m_debugDraw.DrawSegment(p,g,m)
}
};
u.prototype.DrawShape=function(c,d,e){
switch(c.m_type){
case H.e_circleShape:var p=c instanceof v?c:null;
this.m_debugDraw.DrawSolidCircle(b.MulX(d,p.m_p),p.m_radius,d.R.col1,e);
break;
case H.e_polygonShape:p=c instanceof B?c:null;
c=
parseInt(p.GetVertexCount());
for(var f=p.GetVertices(),g=new Vector(c),p=0;
p<c;
++p)g[p]=b.MulX(d,f[p]);
this.m_debugDraw.DrawSolidPolygon(g,c,e);
break;
case H.e_edgeShape:p=c instanceof x?c:null,this.m_debugDraw.DrawSegment(b.MulX(d,p.GetVertex1()),b.MulX(d,p.GetVertex2()),e)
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
var b=Box2D.Collision.Shapes.b2CircleShape,c=Box2D.Collision.Shapes.b2EdgeShape,d=Box2D.Collision.Shapes.b2PolygonShape,e=Box2D.Collision.Shapes.b2Shape,f=Box2D.Dynamics.Contacts.b2CircleContact,g=Box2D.Dynamics.Contacts.b2Contact,s=Box2D.Dynamics.Contacts.b2ContactConstraint,m=Box2D.Dynamics.Contacts.b2ContactConstraintPoint,t=Box2D.Dynamics.Contacts.b2ContactEdge,y=Box2D.Dynamics.Contacts.b2ContactFactory,z=Box2D.Dynamics.Contacts.b2ContactRegister,v=Box2D.Dynamics.Contacts.b2ContactResult,
x=Box2D.Dynamics.Contacts.b2ContactSolver,A=Box2D.Dynamics.Contacts.b2EdgeAndCircleContact,B=Box2D.Dynamics.Contacts.b2NullContact,H=Box2D.Dynamics.Contacts.b2PolyAndCircleContact,r=Box2D.Dynamics.Contacts.b2PolyAndEdgeContact,J=Box2D.Dynamics.Contacts.b2PolygonContact,E=Box2D.Dynamics.Contacts.b2PositionSolverManifold,P=Box2D.Dynamics.b2Body,L=Box2D.Dynamics.b2TimeStep,Q=Box2D.Common.b2Settings,I=Box2D.Common.Math.b2Mat22,U=Box2D.Common.Math.b2Math,N=Box2D.Common.Math.b2Vec2,O=Box2D.Collision.b2Collision,
V=Box2D.Collision.b2ContactID,R=Box2D.Collision.b2Manifold,p=Box2D.Collision.b2TimeOfImpact,u=Box2D.Collision.b2TOIInput,F=Box2D.Collision.b2WorldManifold;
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
this.m_manifold=new R;
this.m_oldManifold=new R
};
g.prototype.GetManifold=function(){
return this.m_manifold
};
g.prototype.GetWorldManifold=function(b){
var c=this.m_fixtureA.GetBody(),
d=this.m_fixtureB.GetBody(),e=this.m_fixtureA.GetShape(),p=this.m_fixtureB.GetShape();
b.Initialize(this.m_manifold,c.GetTransform(),e.m_radius,d.GetTransform(),p.m_radius)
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
var d=!1,c=(this.m_flags&g.e_touchingFlag)==g.e_touchingFlag,p=this.m_fixtureA.m_body,j=this.m_fixtureB.m_body,f=this.m_fixtureA.m_aabb.TestOverlap(this.m_fixtureB.m_aabb);
if(this.m_flags&g.e_sensorFlag)f&&(d=this.m_fixtureA.GetShape(),
f=this.m_fixtureB.GetShape(),p=p.GetTransform(),j=j.GetTransform(),d=e.TestOverlap(d,p,f,j)),this.m_manifold.m_pointCount=0;
else{
this.m_flags=p.GetType()!=P.b2_dynamicBody||p.IsBullet()||j.GetType()!=P.b2_dynamicBody||j.IsBullet()?this.m_flags|g.e_continuousFlag:this.m_flags&~g.e_continuousFlag;
if(f){
this.Evaluate();
d=0<this.m_manifold.m_pointCount;
for(f=0;
f<this.m_manifold.m_pointCount;
++f){
var m=this.m_manifold.m_points[f];
m.m_normalImpulse=0;
m.m_tangentImpulse=0;
for(var u=m.m_id,F=0;
F<this.m_oldManifold.m_pointCount;
++F){
var r=
this.m_oldManifold.m_points[F];
if(r.m_id.key==u.key){
m.m_normalImpulse=r.m_normalImpulse;
m.m_tangentImpulse=r.m_tangentImpulse;
break
}
}
}
}else this.m_manifold.m_pointCount=0;
d!=c&&(p.SetAwake(!0),j.SetAwake(!0))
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
this.normalMass=new I;
this.K=new I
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
this.m_registers=new Vector(e.e_shapeTypeCount);
for(var b=0;
b<e.e_shapeTypeCount;
b++){
this.m_registers[b]=
new Vector(e.e_shapeTypeCount);
for(var c=0;
c<e.e_shapeTypeCount;
c++)this.m_registers[b][c]=new z
}this.AddType(f.Create,f.Destroy,e.e_circleShape,e.e_circleShape);
this.AddType(H.Create,H.Destroy,e.e_polygonShape,e.e_circleShape);
this.AddType(J.Create,J.Destroy,e.e_polygonShape,e.e_polygonShape);
this.AddType(A.Create,A.Destroy,e.e_edgeShape,e.e_circleShape);
this.AddType(r.Create,r.Destroy,e.e_polygonShape,e.e_edgeShape)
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
v.b2ContactResult=function(){
this.position=new N;
this.normal=new N;
this.id=new V
};
x.b2ContactSolver=function(){
this.m_step=new L;
this.m_constraints=new Vector
};
x.prototype.b2ContactSolver=function(){

};
x.prototype.Initialize=function(b,c,d,e){
void 0===d&&(d=0);
var p;
this.m_step.Set(b);
this.m_allocator=e;
for(this.m_constraintCount=d;
this.m_constraints.length<this.m_constraintCount;
)this.m_constraints[this.m_constraints.length]=new s;
for(b=0;
b<
d;
++b){
p=c[b];
e=p.m_fixtureA;
var f=p.m_fixtureB,g=e.m_shape.m_radius,m=f.m_shape.m_radius,u=e.m_body,F=f.m_body,r=p.GetManifold(),v=Q.b2MixFriction(e.GetFriction(),f.GetFriction()),t=Q.b2MixRestitution(e.GetRestitution(),f.GetRestitution()),l=u.m_linearVelocity.x,A=u.m_linearVelocity.y,y=F.m_linearVelocity.x,z=F.m_linearVelocity.y,B=u.m_angularVelocity,E=F.m_angularVelocity;
Q.b2Assert(0<r.m_pointCount);
x.s_worldManifold.Initialize(r,u.m_xf,g,F.m_xf,m);
f=x.s_worldManifold.m_normal.x;
p=x.s_worldManifold.m_normal.y;

e=this.m_constraints[b];
e.bodyA=u;
e.bodyB=F;
e.manifold=r;
e.normal.x=f;
e.normal.y=p;
e.pointCount=r.m_pointCount;
e.friction=v;
e.restitution=t;
e.localPlaneNormal.x=r.m_localPlaneNormal.x;
e.localPlaneNormal.y=r.m_localPlaneNormal.y;
e.localPoint.x=r.m_localPoint.x;
e.localPoint.y=r.m_localPoint.y;
e.radius=g+m;
e.type=r.m_type;
for(g=0;
g<e.pointCount;
++g){
v=r.m_points[g];
m=e.points[g];
m.normalImpulse=v.m_normalImpulse;
m.tangentImpulse=v.m_tangentImpulse;
m.localPoint.SetV(v.m_localPoint);
var v=m.rA.x=x.s_worldManifold.m_points[g].x-
u.m_sweep.c.x,t=m.rA.y=x.s_worldManifold.m_points[g].y-u.m_sweep.c.y,H=m.rB.x=x.s_worldManifold.m_points[g].x-F.m_sweep.c.x,J=m.rB.y=x.s_worldManifold.m_points[g].y-F.m_sweep.c.y,I=v*p-t*f,L=H*p-J*f,I=I*I,L=L*L;
m.normalMass=1/(u.m_invMass+F.m_invMass+u.m_invI*I+F.m_invI*L);
var P=u.m_mass*u.m_invMass+F.m_mass*F.m_invMass,P=P+(u.m_mass*u.m_invI*I+F.m_mass*F.m_invI*L);
m.equalizedMass=1/P;
L=p;
P=-f;
I=v*P-t*L;
L=H*P-J*L;
I*=I;
L*=L;
m.tangentMass=1/(u.m_invMass+F.m_invMass+u.m_invI*I+F.m_invI*L);
m.velocityBias=
0;
v=e.normal.x*(y+-E*J-l- -B*t)+e.normal.y*(z+E*H-A-B*v);
v<-Q.b2_velocityThreshold&&(m.velocityBias+=-e.restitution*v)
}2==e.pointCount&&(z=e.points[0],y=e.points[1],r=u.m_invMass,u=u.m_invI,l=F.m_invMass,F=F.m_invI,A=z.rA.x*p-z.rA.y*f,z=z.rB.x*p-z.rB.y*f,B=y.rA.x*p-y.rA.y*f,y=y.rB.x*p-y.rB.y*f,f=r+l+u*A*A+F*z*z,p=r+l+u*B*B+F*y*y,F=r+l+u*A*B+F*z*y,f*f<100*(f*p-F*F)?(e.K.col1.Set(f,F),e.K.col2.Set(F,p),e.K.GetInverse(e.normalMass)):e.pointCount=1)
}
};
x.prototype.InitVelocityConstraints=function(b){
for(var c=
0;
c<this.m_constraintCount;
++c){
var d=this.m_constraints[c],e=d.bodyA,p=d.bodyB,f=e.m_invMass,g=e.m_invI,m=p.m_invMass,u=p.m_invI,F=d.normal.x,r=d.normal.y,s=r,v=-F,l=0,t=0;
if(b.warmStarting){
t=d.pointCount;
for(l=0;
l<t;
++l){
var x=d.points[l];
x.normalImpulse*=b.dtRatio;
x.tangentImpulse*=b.dtRatio;
var A=x.normalImpulse*F+x.tangentImpulse*s,y=x.normalImpulse*r+x.tangentImpulse*v;
e.m_angularVelocity-=g*(x.rA.x*y-x.rA.y*A);
e.m_linearVelocity.x-=f*A;
e.m_linearVelocity.y-=f*y;
p.m_angularVelocity+=u*(x.rB.x*
y-x.rB.y*A);
p.m_linearVelocity.x+=m*A;
p.m_linearVelocity.y+=m*y
}
}else{
t=d.pointCount;
for(l=0;
l<t;
++l)e=d.points[l],e.normalImpulse=0,e.tangentImpulse=0
}
}
};
x.prototype.SolveVelocityConstraints=function(){
for(var b=0,c,d=0,e=0,p=0,f=0,g=0,m=0,u=0,F,r=0;
r<this.m_constraintCount;
++r){
var p=this.m_constraints[r],s=p.bodyA,v=p.bodyB,l=s.m_angularVelocity,t=v.m_angularVelocity,x=s.m_linearVelocity,A=v.m_linearVelocity,y=s.m_invMass,z=s.m_invI,B=v.m_invMass,E=v.m_invI,m=p.normal.x,H=u=p.normal.y;
F=-m;
g=p.friction;

for(b=0;
b<p.pointCount;
b++)c=p.points[b],d=A.x-t*c.rB.y-x.x+l*c.rA.y,e=A.y+t*c.rB.x-x.y-l*c.rA.x,d=d*H+e*F,d=c.tangentMass*-d,e=g*c.normalImpulse,e=U.Clamp(c.tangentImpulse+d,-e,e),d=e-c.tangentImpulse,f=d*H,d*=F,x.x-=y*f,x.y-=y*d,l-=z*(c.rA.x*d-c.rA.y*f),A.x+=B*f,A.y+=B*d,t+=E*(c.rB.x*d-c.rB.y*f),c.tangentImpulse=e;
parseInt(p.pointCount);
if(1==p.pointCount)c=p.points[0],d=A.x+-t*c.rB.y-x.x- -l*c.rA.y,e=A.y+t*c.rB.x-x.y-l*c.rA.x,p=d*m+e*u,d=-c.normalMass*(p-c.velocityBias),e=c.normalImpulse+d,e=0<
e?e:0,d=e-c.normalImpulse,f=d*m,d*=u,x.x-=y*f,x.y-=y*d,l-=z*(c.rA.x*d-c.rA.y*f),A.x+=B*f,A.y+=B*d,t+=E*(c.rB.x*d-c.rB.y*f),c.normalImpulse=e;
else{
c=p.points[0];
var b=p.points[1],d=c.normalImpulse,g=b.normalImpulse,J=(A.x-t*c.rB.y-x.x+l*c.rA.y)*m+(A.y+t*c.rB.x-x.y-l*c.rA.x)*u,I=(A.x-t*b.rB.y-x.x+l*b.rA.y)*m+(A.y+t*b.rB.x-x.y-l*b.rA.x)*u,e=J-c.velocityBias,f=I-b.velocityBias;
F=p.K;
e-=F.col1.x*d+F.col2.x*g;
for(f-=F.col1.y*d+F.col2.y*g;
){
F=p.normalMass;
H=-(F.col1.x*e+F.col2.x*f);
F=-(F.col1.y*e+F.col2.y*
f);
if(0<=H&&0<=F){
d=H-d;
g=F-g;
p=d*m;
d*=u;
m*=g;
u*=g;
x.x-=y*(p+m);
x.y-=y*(d+u);
l-=z*(c.rA.x*d-c.rA.y*p+b.rA.x*u-b.rA.y*m);
A.x+=B*(p+m);
A.y+=B*(d+u);
t+=E*(c.rB.x*d-c.rB.y*p+b.rB.x*u-b.rB.y*m);
c.normalImpulse=H;
b.normalImpulse=F;
break
}H=-c.normalMass*e;
F=0;
I=p.K.col1.y*H+f;
if(0<=H&&0<=I){
d=H-d;
g=F-g;
p=d*m;
d*=u;
m*=g;
u*=g;
x.x-=y*(p+m);
x.y-=y*(d+u);
l-=z*(c.rA.x*d-c.rA.y*p+b.rA.x*u-b.rA.y*m);
A.x+=B*(p+m);
A.y+=B*(d+u);
t+=E*(c.rB.x*d-c.rB.y*p+b.rB.x*u-b.rB.y*m);
c.normalImpulse=H;
b.normalImpulse=F;
break
}H=0;

F=-b.normalMass*f;
J=p.K.col2.x*F+e;
if(0<=F&&0<=J){
d=H-d;
g=F-g;
p=d*m;
d*=u;
m*=g;
u*=g;
x.x-=y*(p+m);
x.y-=y*(d+u);
l-=z*(c.rA.x*d-c.rA.y*p+b.rA.x*u-b.rA.y*m);
A.x+=B*(p+m);
A.y+=B*(d+u);
t+=E*(c.rB.x*d-c.rB.y*p+b.rB.x*u-b.rB.y*m);
c.normalImpulse=H;
b.normalImpulse=F;
break
}F=H=0;
J=e;
I=f;
if(0<=J&&0<=I){
d=H-d;
g=F-g;
p=d*m;
d*=u;
m*=g;
u*=g;
x.x-=y*(p+m);
x.y-=y*(d+u);
l-=z*(c.rA.x*d-c.rA.y*p+b.rA.x*u-b.rA.y*m);
A.x+=B*(p+m);
A.y+=B*(d+u);
t+=E*(c.rB.x*d-c.rB.y*p+b.rB.x*u-b.rB.y*m);
c.normalImpulse=H;
b.normalImpulse=F;
break
}break
}
}s.m_angularVelocity=
l;
v.m_angularVelocity=t
}
};
x.prototype.FinalizeVelocityConstraints=function(){
for(var b=0;
b<this.m_constraintCount;
++b)for(var c=this.m_constraints[b],d=c.manifold,e=0;
e<c.pointCount;
++e){
var p=d.m_points[e],f=c.points[e];
p.m_normalImpulse=f.normalImpulse;
p.m_tangentImpulse=f.tangentImpulse
}
};
x.prototype.SolvePositionConstraints=function(b){
void 0===b&&(b=0);
for(var c=0,d=0;
d<this.m_constraintCount;
d++){
var e=this.m_constraints[d],p=e.bodyA,f=e.bodyB,g=p.m_mass*p.m_invMass,m=p.m_mass*p.m_invI,u=f.m_mass*
f.m_invMass,F=f.m_mass*f.m_invI;
x.s_psm.Initialize(e);
for(var r=x.s_psm.m_normal,s=0;
s<e.pointCount;
s++){
var v=e.points[s],l=x.s_psm.m_points[s],t=x.s_psm.m_separations[s],A=l.x-p.m_sweep.c.x,y=l.y-p.m_sweep.c.y,z=l.x-f.m_sweep.c.x,l=l.y-f.m_sweep.c.y,c=c<t?c:t,t=U.Clamp(b*(t+Q.b2_linearSlop),-Q.b2_maxLinearCorrection,0),t=-v.equalizedMass*t,v=t*r.x,t=t*r.y;
p.m_sweep.c.x-=g*v;
p.m_sweep.c.y-=g*t;
p.m_sweep.a-=m*(A*t-y*v);
p.SynchronizeTransform();
f.m_sweep.c.x+=u*v;
f.m_sweep.c.y+=u*t;
f.m_sweep.a+=F*
(z*t-l*v);
f.SynchronizeTransform()
}
}return c>-1.5*Q.b2_linearSlop
};
Box2D.postDefs.push(function(){
Box2D.Dynamics.Contacts.b2ContactSolver.s_worldManifold=new F;
Box2D.Dynamics.Contacts.b2ContactSolver.s_psm=new E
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
Box2D.inherit(B,Box2D.Dynamics.Contacts.b2Contact);
B.prototype.__super=Box2D.Dynamics.Contacts.b2Contact.prototype;

B.b2NullContact=function(){
Box2D.Dynamics.Contacts.b2Contact.b2Contact.apply(this,arguments)
};
B.prototype.b2NullContact=function(){
this.__super.b2Contact.call(this)
};
B.prototype.Evaluate=function(){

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
E.b2PositionSolverManifold=function(){

};
E.prototype.b2PositionSolverManifold=function(){
this.m_normal=new N;
this.m_separations=new Vector_a2j_Number(Q.b2_maxManifoldPoints);
this.m_points=new Vector(Q.b2_maxManifoldPoints);
for(var b=0;
b<Q.b2_maxManifoldPoints;
b++)this.m_points[b]=
new N
};
E.prototype.Initialize=function(b){
Q.b2Assert(0<b.pointCount);
var c=0,d=0,e=0,p,f=0,g=0;
switch(b.type){
case R.e_circles:p=b.bodyA.m_xf.R;
e=b.localPoint;
c=b.bodyA.m_xf.position.x+(p.col1.x*e.x+p.col2.x*e.y);
d=b.bodyA.m_xf.position.y+(p.col1.y*e.x+p.col2.y*e.y);
p=b.bodyB.m_xf.R;
e=b.points[0].localPoint;
f=b.bodyB.m_xf.position.x+(p.col1.x*e.x+p.col2.x*e.y);
p=b.bodyB.m_xf.position.y+(p.col1.y*e.x+p.col2.y*e.y);
var e=f-c,g=p-d,m=e*e+g*g;
m>Number.MIN_VALUE*Number.MIN_VALUE?(m=Math.sqrt(m),this.m_normal.x=
e/m,this.m_normal.y=g/m):(this.m_normal.x=1,this.m_normal.y=0);
this.m_points[0].x=0.5*(c+f);
this.m_points[0].y=0.5*(d+p);
this.m_separations[0]=e*this.m_normal.x+g*this.m_normal.y-b.radius;
break;
case R.e_faceA:p=b.bodyA.m_xf.R;
e=b.localPlaneNormal;
this.m_normal.x=p.col1.x*e.x+p.col2.x*e.y;
this.m_normal.y=p.col1.y*e.x+p.col2.y*e.y;
p=b.bodyA.m_xf.R;
e=b.localPoint;
f=b.bodyA.m_xf.position.x+(p.col1.x*e.x+p.col2.x*e.y);
g=b.bodyA.m_xf.position.y+(p.col1.y*e.x+p.col2.y*e.y);
p=b.bodyB.m_xf.R;
for(c=0;
c<b.pointCount;
++c)e=
b.points[c].localPoint,d=b.bodyB.m_xf.position.x+(p.col1.x*e.x+p.col2.x*e.y),e=b.bodyB.m_xf.position.y+(p.col1.y*e.x+p.col2.y*e.y),this.m_separations[c]=(d-f)*this.m_normal.x+(e-g)*this.m_normal.y-b.radius,this.m_points[c].x=d,this.m_points[c].y=e;
break;
case R.e_faceB:p=b.bodyB.m_xf.R;
e=b.localPlaneNormal;
this.m_normal.x=p.col1.x*e.x+p.col2.x*e.y;
this.m_normal.y=p.col1.y*e.x+p.col2.y*e.y;
p=b.bodyB.m_xf.R;
e=b.localPoint;
f=b.bodyB.m_xf.position.x+(p.col1.x*e.x+p.col2.x*e.y);
g=b.bodyB.m_xf.position.y+
(p.col1.y*e.x+p.col2.y*e.y);
p=b.bodyA.m_xf.R;
for(c=0;
c<b.pointCount;
++c)e=b.points[c].localPoint,d=b.bodyA.m_xf.position.x+(p.col1.x*e.x+p.col2.x*e.y),e=b.bodyA.m_xf.position.y+(p.col1.y*e.x+p.col2.y*e.y),this.m_separations[c]=(d-f)*this.m_normal.x+(e-g)*this.m_normal.y-b.radius,this.m_points[c].Set(d,e);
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
var b=Box2D.Common.Math.b2Mat22,c=Box2D.Common.Math.b2Math,d=Box2D.Common.Math.b2Vec2,e=Box2D.Common.b2Color,f=Box2D.Dynamics.Controllers.b2BuoyancyController,g=Box2D.Dynamics.Controllers.b2ConstantAccelController,s=Box2D.Dynamics.Controllers.b2ConstantForceController,m=Box2D.Dynamics.Controllers.b2Controller,t=Box2D.Dynamics.Controllers.b2ControllerEdge,y=Box2D.Dynamics.Controllers.b2GravityController,z=Box2D.Dynamics.Controllers.b2TensorDampingController;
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
var t=new d,y=s.GetShape().ComputeSubmergedArea(this.normal,this.offset,c.GetTransform(),t),g=g+y;
e.x+=y*t.x;
e.y+=y*t.y;
var z=0,z=1,m=m+y*z;
f.x+=y*t.x*z;
f.y+=y*t.y*z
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
Box2D.inherit(y,Box2D.Dynamics.Controllers.b2Controller);
y.prototype.__super=Box2D.Dynamics.Controllers.b2Controller.prototype;

y.b2GravityController=function(){
Box2D.Dynamics.Controllers.b2Controller.b2Controller.apply(this,arguments);
this.G=1;
this.invSqr=!0
};
y.prototype.Step=function(){
var b=null,c=null,e=null,f=0,g=null,m=null,s=null,t=0,y=0,z=0;
if(this.invSqr)for(b=this.m_bodyList;
b;
b=b.nextBody){
c=b.body;
e=c.GetWorldCenter();
f=c.GetMass();
for(g=this.m_bodyList;
g!=b;
g=g.nextBody)m=g.body,s=m.GetWorldCenter(),t=s.x-e.x,y=s.y-e.y,z=t*t+y*y,z<Number.MIN_VALUE||(t=new d(t,y),t.Multiply(this.G/z/Math.sqrt(z)*f*m.GetMass()),
c.IsAwake()&&c.ApplyForce(t,e),t.Multiply(-1),m.IsAwake()&&m.ApplyForce(t,s))
}else for(b=this.m_bodyList;
b;
b=b.nextBody){
c=b.body;
e=c.GetWorldCenter();
f=c.GetMass();
for(g=this.m_bodyList;
g!=b;
g=g.nextBody)m=g.body,s=m.GetWorldCenter(),t=s.x-e.x,y=s.y-e.y,z=t*t+y*y,z<Number.MIN_VALUE||(t=new d(t,y),t.Multiply(this.G/z*f*m.GetMass()),c.IsAwake()&&c.ApplyForce(t,e),t.Multiply(-1),m.IsAwake()&&m.ApplyForce(t,s))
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
var b=Box2D.Common.b2Settings,c=Box2D.Common.Math.b2Mat22,d=Box2D.Common.Math.b2Mat33,e=Box2D.Common.Math.b2Math,f=Box2D.Common.Math.b2Vec2,g=Box2D.Common.Math.b2Vec3,s=Box2D.Dynamics.Joints.b2DistanceJoint,m=Box2D.Dynamics.Joints.b2DistanceJointDef,t=Box2D.Dynamics.Joints.b2FrictionJoint,y=Box2D.Dynamics.Joints.b2FrictionJointDef,z=Box2D.Dynamics.Joints.b2GearJoint,v=Box2D.Dynamics.Joints.b2GearJointDef,x=Box2D.Dynamics.Joints.b2Jacobian,A=Box2D.Dynamics.Joints.b2Joint,B=Box2D.Dynamics.Joints.b2JointDef,
H=Box2D.Dynamics.Joints.b2JointEdge,r=Box2D.Dynamics.Joints.b2LineJoint,J=Box2D.Dynamics.Joints.b2LineJointDef,E=Box2D.Dynamics.Joints.b2MouseJoint,P=Box2D.Dynamics.Joints.b2MouseJointDef,L=Box2D.Dynamics.Joints.b2PrismaticJoint,Q=Box2D.Dynamics.Joints.b2PrismaticJointDef,I=Box2D.Dynamics.Joints.b2PulleyJoint,U=Box2D.Dynamics.Joints.b2PulleyJointDef,N=Box2D.Dynamics.Joints.b2RevoluteJoint,O=Box2D.Dynamics.Joints.b2RevoluteJointDef,V=Box2D.Dynamics.Joints.b2WeldJoint,R=Box2D.Dynamics.Joints.b2WeldJointDef;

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
var c,d=0,g=this.m_bodyA,m=this.m_bodyB,r=g.m_linearVelocity,s=g.m_angularVelocity,j=m.m_linearVelocity,n=m.m_angularVelocity,t=g.m_invMass,q=m.m_invMass,v=g.m_invI,x=m.m_invI;
c=g.m_xf.R;
var y=this.m_localAnchorA.x-g.m_sweep.localCenter.x,A=this.m_localAnchorA.y-g.m_sweep.localCenter.y,d=c.col1.x*y+c.col2.x*
A,A=c.col1.y*y+c.col2.y*A,y=d;
c=m.m_xf.R;
var z=this.m_localAnchorB.x-m.m_sweep.localCenter.x,l=this.m_localAnchorB.y-m.m_sweep.localCenter.y,d=c.col1.x*z+c.col2.x*l,l=c.col1.y*z+c.col2.y*l,z=d,d=-this.m_angularMass*(n-s),B=this.m_angularImpulse;
c=b.dt*this.m_maxTorque;
this.m_angularImpulse=e.Clamp(this.m_angularImpulse+d,-c,c);
d=this.m_angularImpulse-B;
s-=v*d;
n+=x*d;
c=e.MulMV(this.m_linearMass,new f(-(j.x-n*l-r.x+s*A),-(j.y+n*z-r.y-s*y)));
d=this.m_linearImpulse.Copy();
this.m_linearImpulse.Add(c);

c=b.dt*this.m_maxForce;
this.m_linearImpulse.LengthSquared()>c*c&&(this.m_linearImpulse.Normalize(),this.m_linearImpulse.Multiply(c));
c=e.SubtractVV(this.m_linearImpulse,d);
r.x-=t*c.x;
r.y-=t*c.y;
s-=v*(y*c.y-A*c.x);
j.x+=q*c.x;
j.y+=q*c.y;
n+=x*(z*c.y-l*c.x);
g.m_angularVelocity=s;
m.m_angularVelocity=n
};
t.prototype.SolvePositionConstraints=function(){
return!0
};
Box2D.inherit(y,Box2D.Dynamics.Joints.b2JointDef);
y.prototype.__super=Box2D.Dynamics.Joints.b2JointDef.prototype;
y.b2FrictionJointDef=function(){
Box2D.Dynamics.Joints.b2JointDef.b2JointDef.apply(this,
arguments);
this.localAnchorA=new f;
this.localAnchorB=new f
};
y.prototype.b2FrictionJointDef=function(){
this.__super.b2JointDef.call(this);
this.type=A.e_frictionJoint;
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
this.m_groundAnchor1=new f;
this.m_groundAnchor2=new f;
this.m_localAnchor1=new f;
this.m_localAnchor2=new f;
this.m_J=new x
};
z.prototype.GetAnchorA=function(){
return this.m_bodyA.GetWorldPoint(this.m_localAnchor1)
};
z.prototype.GetAnchorB=function(){
return this.m_bodyB.GetWorldPoint(this.m_localAnchor2)
};
z.prototype.GetReactionForce=function(b){
void 0===b&&(b=0);
return new f(b*this.m_impulse*this.m_J.linearB.x,b*this.m_impulse*this.m_J.linearB.y)
};
z.prototype.GetReactionTorque=function(b){
void 0===
b&&(b=0);
var c=this.m_bodyB.m_xf.R,d=this.m_localAnchor1.x-this.m_bodyB.m_sweep.localCenter.x,e=this.m_localAnchor1.y-this.m_bodyB.m_sweep.localCenter.y,f=c.col1.x*d+c.col2.x*e,e=c.col1.y*d+c.col2.y*e;
return b*(this.m_impulse*this.m_J.angularB-f*this.m_impulse*this.m_J.linearB.y+e*this.m_impulse*this.m_J.linearB.x)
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
z.prototype.InitVelocityConstraints=function(b){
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
x.b2Jacobian=function(){
this.linearA=new f;
this.linearB=new f
};
x.prototype.SetZero=function(){
this.linearA.SetZero();
this.angularA=0;
this.linearB.SetZero();
this.angularB=0
};
x.prototype.Set=function(b,c,d,e){
void 0===c&&(c=0);
void 0===e&&(e=0);
this.linearA.SetV(b);
this.angularA=
c;
this.linearB.SetV(d);
this.angularB=e
};
x.prototype.Compute=function(b,c,d,e){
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
case A.e_mouseJoint:c=new E(b instanceof P?b:null);
break;
case A.e_prismaticJoint:c=new L(b instanceof Q?b:null);
break;
case A.e_revoluteJoint:c=new N(b instanceof O?b:null);
break;
case A.e_pulleyJoint:c=new I(b instanceof U?b:null);
break;
case A.e_gearJoint:c=new z(b instanceof v?b:null);
break;
case A.e_lineJoint:c=new r(b instanceof J?b:null);
break;
case A.e_weldJoint:c=new V(b instanceof R?b:null);
break;
case A.e_frictionJoint:c=new t(b instanceof y?b:null)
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
B.b2JointDef=function(){

};
B.prototype.b2JointDef=function(){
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
var d=this.m_bodyA,g=this.m_bodyB,m=d.m_sweep.c,r=d.m_sweep.a,s=g.m_sweep.c,t=g.m_sweep.a,v,j=0,n=0,x=0,q=0,y=0,A=0,n=!1,z=0,B=c.FromAngle(r),x=c.FromAngle(t);
v=B;
var A=this.m_localAnchor1.x-this.m_localCenterA.x,E=this.m_localAnchor1.y-this.m_localCenterA.y,j=v.col1.x*A+v.col2.x*
E,E=v.col1.y*A+v.col2.y*E,A=j;
v=x;
x=this.m_localAnchor2.x-this.m_localCenterB.x;
q=this.m_localAnchor2.y-this.m_localCenterB.y;
j=v.col1.x*x+v.col2.x*q;
q=v.col1.y*x+v.col2.y*q;
x=j;
v=s.x+x-m.x-A;
j=s.y+q-m.y-E;
if(this.m_enableLimit){
this.m_axis=e.MulMV(B,this.m_localXAxis1);
this.m_a1=(v+A)*this.m_axis.y-(j+E)*this.m_axis.x;
this.m_a2=x*this.m_axis.y-q*this.m_axis.x;
var l=this.m_axis.x*v+this.m_axis.y*j;
e.Abs(this.m_upperTranslation-this.m_lowerTranslation)<2*b.b2_linearSlop?(z=e.Clamp(l,-b.b2_maxLinearCorrection,
b.b2_maxLinearCorrection),y=e.Abs(l),n=!0):l<=this.m_lowerTranslation?(z=e.Clamp(l-this.m_lowerTranslation+b.b2_linearSlop,-b.b2_maxLinearCorrection,0),y=this.m_lowerTranslation-l,n=!0):l>=this.m_upperTranslation&&(z=e.Clamp(l-this.m_upperTranslation+b.b2_linearSlop,0,b.b2_maxLinearCorrection),y=l-this.m_upperTranslation,n=!0)
}this.m_perp=e.MulMV(B,this.m_localYAxis1);
this.m_s1=(v+A)*this.m_perp.y-(j+E)*this.m_perp.x;
this.m_s2=x*this.m_perp.y-q*this.m_perp.x;
B=new f;
E=this.m_perp.x*v+this.m_perp.y*
j;
y=e.Max(y,e.Abs(E));
A=0;
n?(n=this.m_invMassA,x=this.m_invMassB,q=this.m_invIA,v=this.m_invIB,this.m_K.col1.x=n+x+q*this.m_s1*this.m_s1+v*this.m_s2*this.m_s2,this.m_K.col1.y=q*this.m_s1*this.m_a1+v*this.m_s2*this.m_a2,this.m_K.col2.x=this.m_K.col1.y,this.m_K.col2.y=n+x+q*this.m_a1*this.m_a1+v*this.m_a2*this.m_a2,this.m_K.Solve(B,-E,-z)):(n=this.m_invMassA,x=this.m_invMassB,q=this.m_invIA,v=this.m_invIB,z=n+x+q*this.m_s1*this.m_s1+v*this.m_s2*this.m_s2,B.x=0!=z?-E/z:0,B.y=0);
z=B.x*this.m_perp.x+B.y*
this.m_axis.x;
n=B.x*this.m_perp.y+B.y*this.m_axis.y;
E=B.x*this.m_s1+B.y*this.m_a1;
B=B.x*this.m_s2+B.y*this.m_a2;
m.x-=this.m_invMassA*z;
m.y-=this.m_invMassA*n;
r-=this.m_invIA*E;
s.x+=this.m_invMassB*z;
s.y+=this.m_invMassB*n;
t+=this.m_invIB*B;
d.m_sweep.a=r;
g.m_sweep.a=t;
d.SynchronizeTransform();
g.SynchronizeTransform();
return y<=b.b2_linearSlop&&A<=b.b2_angularSlop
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
Box2D.inherit(E,Box2D.Dynamics.Joints.b2Joint);
E.prototype.__super=Box2D.Dynamics.Joints.b2Joint.prototype;
E.b2MouseJoint=function(){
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
E.prototype.GetAnchorA=function(){
return this.m_target
};
E.prototype.GetAnchorB=function(){
return this.m_bodyB.GetWorldPoint(this.m_localAnchor)
};

E.prototype.GetReactionForce=function(b){
void 0===b&&(b=0);
return new f(b*this.m_impulse.x,b*this.m_impulse.y)
};
E.prototype.GetReactionTorque=function(){
return 0
};
E.prototype.GetTarget=function(){
return this.m_target
};
E.prototype.SetTarget=function(b){
!1==this.m_bodyB.IsAwake()&&this.m_bodyB.SetAwake(!0);
this.m_target=b
};
E.prototype.GetMaxForce=function(){
return this.m_maxForce
};
E.prototype.SetMaxForce=function(b){
void 0===b&&(b=0);
this.m_maxForce=b
};
E.prototype.GetFrequency=function(){
return this.m_frequencyHz
};

E.prototype.SetFrequency=function(b){
void 0===b&&(b=0);
this.m_frequencyHz=b
};
E.prototype.GetDampingRatio=function(){
return this.m_dampingRatio
};
E.prototype.SetDampingRatio=function(b){
void 0===b&&(b=0);
this.m_dampingRatio=b
};
E.prototype.b2MouseJoint=function(b){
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
E.prototype.InitVelocityConstraints=function(b){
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
E.prototype.SolveVelocityConstraints=function(b){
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
E.prototype.SolvePositionConstraints=function(){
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
var c=this.m_bodyA,d=this.m_bodyB,m=c.m_linearVelocity,r=c.m_angularVelocity,s=d.m_linearVelocity,t=d.m_angularVelocity,j=0,n=0,v=0,q=0;
this.m_enableMotor&&
this.m_limitState!=A.e_equalLimits&&(q=this.m_motorMass*(this.m_motorSpeed-(this.m_axis.x*(s.x-m.x)+this.m_axis.y*(s.y-m.y)+this.m_a2*t-this.m_a1*r)),j=this.m_motorImpulse,b=b.dt*this.m_maxMotorForce,this.m_motorImpulse=e.Clamp(this.m_motorImpulse+q,-b,b),q=this.m_motorImpulse-j,j=q*this.m_axis.x,n=q*this.m_axis.y,v=q*this.m_a1,q*=this.m_a2,m.x-=this.m_invMassA*j,m.y-=this.m_invMassA*n,r-=this.m_invIA*v,s.x+=this.m_invMassB*j,s.y+=this.m_invMassB*n,t+=this.m_invIB*q);
v=this.m_perp.x*(s.x-m.x)+this.m_perp.y*
(s.y-m.y)+this.m_s2*t-this.m_s1*r;
n=t-r;
this.m_enableLimit&&this.m_limitState!=A.e_inactiveLimit?(b=this.m_axis.x*(s.x-m.x)+this.m_axis.y*(s.y-m.y)+this.m_a2*t-this.m_a1*r,j=this.m_impulse.Copy(),b=this.m_K.Solve33(new g,-v,-n,-b),this.m_impulse.Add(b),this.m_limitState==A.e_atLowerLimit?this.m_impulse.z=e.Max(this.m_impulse.z,0):this.m_limitState==A.e_atUpperLimit&&(this.m_impulse.z=e.Min(this.m_impulse.z,0)),v=-v-(this.m_impulse.z-j.z)*this.m_K.col3.x,n=-n-(this.m_impulse.z-j.z)*this.m_K.col3.y,
n=this.m_K.Solve22(new f,v,n),n.x+=j.x,n.y+=j.y,this.m_impulse.x=n.x,this.m_impulse.y=n.y,b.x=this.m_impulse.x-j.x,b.y=this.m_impulse.y-j.y,b.z=this.m_impulse.z-j.z,j=b.x*this.m_perp.x+b.z*this.m_axis.x,n=b.x*this.m_perp.y+b.z*this.m_axis.y,v=b.x*this.m_s1+b.y+b.z*this.m_a1,q=b.x*this.m_s2+b.y+b.z*this.m_a2):(b=this.m_K.Solve22(new f,-v,-n),this.m_impulse.x+=b.x,this.m_impulse.y+=b.y,j=b.x*this.m_perp.x,n=b.x*this.m_perp.y,v=b.x*this.m_s1+b.y,q=b.x*this.m_s2+b.y);
m.x-=this.m_invMassA*j;
m.y-=this.m_invMassA*
n;
r-=this.m_invIA*v;
s.x+=this.m_invMassB*j;
s.y+=this.m_invMassB*n;
t+=this.m_invIB*q;
c.m_linearVelocity.SetV(m);
c.m_angularVelocity=r;
d.m_linearVelocity.SetV(s);
d.m_angularVelocity=t
};
L.prototype.SolvePositionConstraints=function(){
var d=this.m_bodyA,m=this.m_bodyB,r=d.m_sweep.c,s=d.m_sweep.a,t=m.m_sweep.c,v=m.m_sweep.a,x,j=0,n=0,y=0,q=0,A=0,n=!1,z=0,B=c.FromAngle(s),E=c.FromAngle(v);
x=B;
var A=this.m_localAnchor1.x-this.m_localCenterA.x,H=this.m_localAnchor1.y-this.m_localCenterA.y,j=x.col1.x*A+x.col2.x*
H,H=x.col1.y*A+x.col2.y*H,A=j;
x=E;
E=this.m_localAnchor2.x-this.m_localCenterB.x;
y=this.m_localAnchor2.y-this.m_localCenterB.y;
j=x.col1.x*E+x.col2.x*y;
y=x.col1.y*E+x.col2.y*y;
E=j;
x=t.x+E-r.x-A;
j=t.y+y-r.y-H;
if(this.m_enableLimit){
this.m_axis=e.MulMV(B,this.m_localXAxis1);
this.m_a1=(x+A)*this.m_axis.y-(j+H)*this.m_axis.x;
this.m_a2=E*this.m_axis.y-y*this.m_axis.x;
var l=this.m_axis.x*x+this.m_axis.y*j;
e.Abs(this.m_upperTranslation-this.m_lowerTranslation)<2*b.b2_linearSlop?(z=e.Clamp(l,-b.b2_maxLinearCorrection,
b.b2_maxLinearCorrection),q=e.Abs(l),n=!0):l<=this.m_lowerTranslation?(z=e.Clamp(l-this.m_lowerTranslation+b.b2_linearSlop,-b.b2_maxLinearCorrection,0),q=this.m_lowerTranslation-l,n=!0):l>=this.m_upperTranslation&&(z=e.Clamp(l-this.m_upperTranslation+b.b2_linearSlop,0,b.b2_maxLinearCorrection),q=l-this.m_upperTranslation,n=!0)
}this.m_perp=e.MulMV(B,this.m_localYAxis1);
this.m_s1=(x+A)*this.m_perp.y-(j+H)*this.m_perp.x;
this.m_s2=E*this.m_perp.y-y*this.m_perp.x;
B=new g;
H=this.m_perp.x*x+this.m_perp.y*
j;
E=v-s-this.m_refAngle;
q=e.Max(q,e.Abs(H));
A=e.Abs(E);
n?(n=this.m_invMassA,y=this.m_invMassB,x=this.m_invIA,j=this.m_invIB,this.m_K.col1.x=n+y+x*this.m_s1*this.m_s1+j*this.m_s2*this.m_s2,this.m_K.col1.y=x*this.m_s1+j*this.m_s2,this.m_K.col1.z=x*this.m_s1*this.m_a1+j*this.m_s2*this.m_a2,this.m_K.col2.x=this.m_K.col1.y,this.m_K.col2.y=x+j,this.m_K.col2.z=x*this.m_a1+j*this.m_a2,this.m_K.col3.x=this.m_K.col1.z,this.m_K.col3.y=this.m_K.col2.z,this.m_K.col3.z=n+y+x*this.m_a1*this.m_a1+j*this.m_a2*this.m_a2,
this.m_K.Solve33(B,-H,-E,-z)):(n=this.m_invMassA,y=this.m_invMassB,x=this.m_invIA,j=this.m_invIB,z=x*this.m_s1+j*this.m_s2,l=x+j,this.m_K.col1.Set(n+y+x*this.m_s1*this.m_s1+j*this.m_s2*this.m_s2,z,0),this.m_K.col2.Set(z,l,0),z=this.m_K.Solve22(new f,-H,-E),B.x=z.x,B.y=z.y,B.z=0);
z=B.x*this.m_perp.x+B.z*this.m_axis.x;
n=B.x*this.m_perp.y+B.z*this.m_axis.y;
H=B.x*this.m_s1+B.y+B.z*this.m_a1;
B=B.x*this.m_s2+B.y+B.z*this.m_a2;
r.x-=this.m_invMassA*z;
r.y-=this.m_invMassA*n;
s-=this.m_invIA*H;
t.x+=this.m_invMassB*
z;
t.y+=this.m_invMassB*n;
v+=this.m_invIB*B;
d.m_sweep.a=s;
m.m_sweep.a=v;
d.SynchronizeTransform();
m.SynchronizeTransform();
return q<=b.b2_linearSlop&&A<=b.b2_angularSlop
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
Box2D.inherit(I,Box2D.Dynamics.Joints.b2Joint);

I.prototype.__super=Box2D.Dynamics.Joints.b2Joint.prototype;
I.b2PulleyJoint=function(){
Box2D.Dynamics.Joints.b2Joint.b2Joint.apply(this,arguments);
this.m_groundAnchor1=new f;
this.m_groundAnchor2=new f;
this.m_localAnchor1=new f;
this.m_localAnchor2=new f;
this.m_u1=new f;
this.m_u2=new f
};
I.prototype.GetAnchorA=function(){
return this.m_bodyA.GetWorldPoint(this.m_localAnchor1)
};
I.prototype.GetAnchorB=function(){
return this.m_bodyB.GetWorldPoint(this.m_localAnchor2)
};
I.prototype.GetReactionForce=function(b){
void 0===
b&&(b=0);
return new f(b*this.m_impulse*this.m_u2.x,b*this.m_impulse*this.m_u2.y)
};
I.prototype.GetReactionTorque=function(){
return 0
};
I.prototype.GetGroundAnchorA=function(){
var b=this.m_ground.m_xf.position.Copy();
b.Add(this.m_groundAnchor1);
return b
};
I.prototype.GetGroundAnchorB=function(){
var b=this.m_ground.m_xf.position.Copy();
b.Add(this.m_groundAnchor2);
return b
};
I.prototype.GetLength1=function(){
var b=this.m_bodyA.GetWorldPoint(this.m_localAnchor1),c=b.x-(this.m_ground.m_xf.position.x+this.m_groundAnchor1.x),
b=b.y-(this.m_ground.m_xf.position.y+this.m_groundAnchor1.y);
return Math.sqrt(c*c+b*b)
};
I.prototype.GetLength2=function(){
var b=this.m_bodyB.GetWorldPoint(this.m_localAnchor2),c=b.x-(this.m_ground.m_xf.position.x+this.m_groundAnchor2.x),b=b.y-(this.m_ground.m_xf.position.y+this.m_groundAnchor2.y);
return Math.sqrt(c*c+b*b)
};
I.prototype.GetRatio=function(){
return this.m_ratio
};
I.prototype.b2PulleyJoint=function(b){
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
this.m_maxLength1=e.Min(b.maxLengthA,this.m_constant-this.m_ratio*I.b2_minPulleyLength);

this.m_maxLength2=e.Min(b.maxLengthB,(this.m_constant-I.b2_minPulleyLength)/this.m_ratio);
this.m_limitImpulse2=this.m_limitImpulse1=this.m_impulse=0
};
I.prototype.InitVelocityConstraints=function(c){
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
I.prototype.SolveVelocityConstraints=function(){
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
I.prototype.SolvePositionConstraints=function(){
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
Box2D.inherit(U,Box2D.Dynamics.Joints.b2JointDef);
U.prototype.__super=Box2D.Dynamics.Joints.b2JointDef.prototype;
U.b2PulleyJointDef=function(){
Box2D.Dynamics.Joints.b2JointDef.b2JointDef.apply(this,arguments);
this.groundAnchorA=new f;
this.groundAnchorB=new f;
this.localAnchorA=new f;
this.localAnchorB=new f
};
U.prototype.b2PulleyJointDef=function(){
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
U.prototype.Initialize=function(b,c,d,e,f,g,m){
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
m-this.ratio*I.b2_minPulleyLength;
this.maxLengthB=(m-I.b2_minPulleyLength)/this.ratio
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
var r=f.m_invMass,x=g.m_invMass,y=f.m_invI,z=g.m_invI,B=10*b.b2_linearSlop;
v>B*B&&(v=1/(r+x),s=v*-s,j=v*-j,f.m_sweep.c.x-=0.5*r*s,f.m_sweep.c.y-=0.5*r*j,g.m_sweep.c.x+=0.5*x*s,g.m_sweep.c.y+=0.5*x*j,s=g.m_sweep.c.x+t-f.m_sweep.c.x-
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

Box2D.inherit(V,Box2D.Dynamics.Joints.b2Joint);
V.prototype.__super=Box2D.Dynamics.Joints.b2Joint.prototype;
V.b2WeldJoint=function(){
Box2D.Dynamics.Joints.b2Joint.b2Joint.apply(this,arguments);
this.m_localAnchorA=new f;
this.m_localAnchorB=new f;
this.m_impulse=new g;
this.m_mass=new d
};
V.prototype.GetAnchorA=function(){
return this.m_bodyA.GetWorldPoint(this.m_localAnchorA)
};
V.prototype.GetAnchorB=function(){
return this.m_bodyB.GetWorldPoint(this.m_localAnchorB)
};
V.prototype.GetReactionForce=function(b){
void 0===
b&&(b=0);
return new f(b*this.m_impulse.x,b*this.m_impulse.y)
};
V.prototype.GetReactionTorque=function(b){
void 0===b&&(b=0);
return b*this.m_impulse.z
};
V.prototype.b2WeldJoint=function(b){
this.__super.b2Joint.call(this,b);
this.m_localAnchorA.SetV(b.localAnchorA);
this.m_localAnchorB.SetV(b.localAnchorB);
this.m_referenceAngle=b.referenceAngle;
this.m_impulse.SetZero();
this.m_mass=new d
};
V.prototype.InitVelocityConstraints=function(b){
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
V.prototype.SolveVelocityConstraints=function(){
var b,c=0,d=this.m_bodyA,e=this.m_bodyB,f=d.m_linearVelocity,m=d.m_angularVelocity,r=e.m_linearVelocity,j=e.m_angularVelocity,n=d.m_invMass,s=e.m_invMass,q=d.m_invI,t=e.m_invI;
b=d.m_xf.R;
var v=this.m_localAnchorA.x-d.m_sweep.localCenter.x,x=this.m_localAnchorA.y-d.m_sweep.localCenter.y,c=b.col1.x*v+b.col2.x*x,x=b.col1.y*v+b.col2.y*x,v=c;
b=e.m_xf.R;
var y=this.m_localAnchorB.x-
e.m_sweep.localCenter.x,A=this.m_localAnchorB.y-e.m_sweep.localCenter.y,c=b.col1.x*y+b.col2.x*A,A=b.col1.y*y+b.col2.y*A,y=c;
b=r.x-j*A-f.x+m*x;
var c=r.y+j*y-f.y-m*v,l=j-m,z=new g;
this.m_mass.Solve33(z,-b,-c,-l);
this.m_impulse.Add(z);
f.x-=n*z.x;
f.y-=n*z.y;
m-=q*(v*z.y-x*z.x+z.z);
r.x+=s*z.x;
r.y+=s*z.y;
j+=t*(y*z.y-A*z.x+z.z);
d.m_angularVelocity=m;
e.m_angularVelocity=j
};
V.prototype.SolvePositionConstraints=function(){
var c,d=0,f=this.m_bodyA,m=this.m_bodyB;
c=f.m_xf.R;
var r=this.m_localAnchorA.x-f.m_sweep.localCenter.x,
s=this.m_localAnchorA.y-f.m_sweep.localCenter.y,d=c.col1.x*r+c.col2.x*s,s=c.col1.y*r+c.col2.y*s,r=d;
c=m.m_xf.R;
var t=this.m_localAnchorB.x-m.m_sweep.localCenter.x,j=this.m_localAnchorB.y-m.m_sweep.localCenter.y,d=c.col1.x*t+c.col2.x*j,j=c.col1.y*t+c.col2.y*j,t=d;
c=f.m_invMass;
var d=m.m_invMass,n=f.m_invI,v=m.m_invI,q=m.m_sweep.c.x+t-f.m_sweep.c.x-r,x=m.m_sweep.c.y+j-f.m_sweep.c.y-s,y=m.m_sweep.a-f.m_sweep.a-this.m_referenceAngle,z=10*b.b2_linearSlop,A=Math.sqrt(q*q+x*x),B=e.Abs(y);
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
return A<=b.b2_linearSlop&&B<=b.b2_angularSlop
};
Box2D.inherit(R,Box2D.Dynamics.Joints.b2JointDef);
R.prototype.__super=Box2D.Dynamics.Joints.b2JointDef.prototype;
R.b2WeldJointDef=function(){
Box2D.Dynamics.Joints.b2JointDef.b2JointDef.apply(this,arguments);
this.localAnchorA=new f;
this.localAnchorB=new f
};
R.prototype.b2WeldJointDef=function(){
this.__super.b2JointDef.call(this);
this.type=A.e_weldJoint;
this.referenceAngle=0
};
R.prototype.Initialize=function(b,c,d){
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
for(var y=c[g.tile.y][s].settings.vertices,z=0;
z<y.length;
z++)y[z].x*=t+1;
d.push(c[g.tile.y][g.tile.x+t+1]);
e.push(c[g.tile.y][s])
}else if(-1<g.neighbours.indexOf("down")&&-1==g.neighbours.indexOf("right")&&-1==g.neighbours.indexOf("left")){
g.tile.y+t<m&&(m=g.tile.y+t);
y=0;
for(s=1;
!0==this.sideAbleCheck(c,g.tile.x,g.tile.y+s,"down")&&!1==this.sideAbleCheck(c,g.tile.x,g.tile.y+s,"right")&&!1==this.sideAbleCheck(c,
g.tile.x,g.tile.y+s,"left");
)y=1,d.push(c[g.tile.y+s][g.tile.x]),s++;
!0==this.sideAbleCheck(c,g.tile.x,g.tile.y+s,"up")&&!1==this.sideAbleCheck(c,g.tile.x,g.tile.y+s,"right")&&!1==this.sideAbleCheck(c,g.tile.x,g.tile.y+s,"left")?y=1:!0==this.sideAbleCheck(c,g.tile.x,g.tile.y+s,"up")&&!0==this.sideAbleCheck(c,g.tile.x,g.tile.y+s,"right")?(d.splice(d.indexOf(c[g.tile.y+s][g.tile.x]),1),s--):!0==this.sideAbleCheck(c,g.tile.x,g.tile.y+s,"up")&&!0==this.sideAbleCheck(c,g.tile.x,g.tile.y+s,"left")&&(d.splice(d.indexOf(c[g.tile.y+
s][g.tile.x]),1),s--);
if(1==y){
c[m][g.tile.x].settings.size.y*=s+1;
y=c[m][g.tile.x].settings.vertices;
for(z=0;
z<y.length;
z++)y[z].y*=s+1;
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
var d=ig.copy(b.data),e=b.tilesize,f=b.width,g=b.height,s,m,t,y,z,v,x,A,B,H;
for(v=0;
v<g;
v++)for(z=0;
z<f;
z++){
H=this._shapeFromTile(b,z,v);
B={
id:b.data[v][z],
ix:z,iy:v,x:z*e,y:v*e,width:e,height:e,shape:H
};
if(0<H.vertices.length){
m=[];
s=H.vertices;
t=H.segments;
x=0;
for(A=t.length;
x<A;
x++){
y=t[x];
var r=s[y.a],J=B.width/20,E=B.height/20;
m[y.a]={
x:r.x.map(0,1,-J,J),y:r.y.map(0,1,-E,E)
}
}H.vertices=m;
H.vertices[H.vertices.length-1].x===H.vertices[0].x&&H.vertices[H.vertices.length-1].y===H.vertices[0].y&&H.vertices.pop();
s={
id:B.id,settings:{
size:{
x:B.width,y:B.height
},vertices:ig.copy(H.vertices)
},x:B.x,y:B.y,tile:{
x:z,y:v
}
};
c.push(s)
}d[v][z]=B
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
},y=t.x,t=t.y,z;
z=!1;
if(1>Math.abs(s)&&1>Math.abs(m)){
var s=_utv2.pointQuadrant(b,e,0.5,0.5),m=_utv2.pointQuadrant(g,f,0.5,0.5),v=_utv2.pointQuadrant(y,t,0.5,0.5);
!(s&v)&&!(m&v)&&(z=!0)
}!0===z?(y!==t?(z=y,m=t,1==y?(t=1,s=0):(t=0,s=1)):(s=y,m=1==y?z=0:z=1),d[3]={
x:z,y:t
},d[4]={
x:s,y:m
}):(y!==t?(z=
y,m=t,1==y?(t=Math.max(e,f),s=Math.min(b,g)):(t=Math.min(e,f),s=Math.max(b,g))):(s=y,1==y?(z=Math.min(b,g),m=Math.min(e,f)):(z=Math.max(b,g),m=Math.max(e,f))),z===b&&t===e||z===g&&t===f?s===b&&m===e||s===g&&m===f||(d[3]={
x:s,y:m
}):d[3]={
x:z,y:t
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

ig.module("plugins.splash-loader").requires("impact.loader","impact.animation").defines(function(){
ig.SplashLoader=ig.Loader.extend({
bgIm:new ig.Image("media/graphics/sprites/home/home-bg.png"),fgIm:new ig.Image("media/graphics/sprites/home/bush.png"),enemyIm:new ig.Image("media/graphics/sprites/home/enemy.png"),playerIm:new ig.Image("media/graphics/sprites/home/player.png"),chainIm:new ig.Image("media/graphics/sprites/home/chain.png"),barIm:new ig.Image("media/graphics/sprites/home/loadbar.png"),
bombIm:new ig.Image("media/graphics/sprites/game/bomb.png"),logoIm:new ig.Image("media/graphics/sprites/home/logo.png"),loadIm:new ig.Image("media/graphics/sprites/home/loading.png"),enemyY:1,offY:0,init:function(b,c){
this.parent(b,c);
ig.apiHandler.run("MJSPreroll");
this.lastUpdate=Date.now();
this.ctx=ig.system.context;
this.enemy={
im:this.enemyIm,frames:[0,0,0,0,0,0,0,0,0,0,1,1,1,1,0,0,0,0,0,0,0,2,2,2],frame:0,loop:!0,x:566.5,y:333,cent:!0,frameX:3,countStep:3,rot:22
};
this.enemy2={
im:this.enemyIm,
frames:[0,0,0,0,0,0,0,0,0,0,1,1,1,1,0,0,0,0,0,0,0,2,2,2],frame:0,loop:!0,x:54.5,y:465,cent:!0,countStep:3,frameX:3,rot:358
};
this.enemy3={
frames:[0,2,4,6,8,10,12,14,16,18,20,22,24,26,28,30,30,30,30,30,30,30,30,30,30,30,30,30,30,30,20,10,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],frame:0,countStep:1
};
this.chain1={
frames:[0,1,2,3,4,5,6,7,8,9,8,7,6,4,3,1],frame:0,countStep:2,x:265,y:150,sy:0,rot:20,percent:10
};
this.chain2={
x:310,y:114,sy:0,rot:320
}
},
end:function(){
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
ig.loadingScreen.animationTimer=window.setInterval("ig.loadingScreen.animate()",100)
},animate:function(){
this.customAnim.currentFrame<this.customAnim.sequence.length?
this.customAnim.currentFrame++:this.customAnim.currentFrame=0;
this.customAnim.gotoFrame(this.customAnim.currentFrame)
},drawer:function(b){
if(!0==b.pic.loaded){
var c=null==b.alp&&0!=b.alp?1:b.alp,d=null==b.scX?1:b.scX,e=null==b.scY?1:b.scY;
if(!(0==c||0==d||0==e)){
var f=b.ctx||ig.system.context,g=b.offX||0,s=b.offY||0,m=b.cent||!1,t=null==b.rot?0:b.rot,y=b.frameX||1,z=b.frameY||1,v=b.frame||0,x=b.pic.width/y*(v%y),v=b.pic.height/z*Math.floor(v/y),A=b.pic.width/y,B=b.pic.height/z,y=b.pic.width/y*d,z=
b.pic.height/z*e;
0>=c||(y=m?b.x-y/2+g:b.x+g,m=m?b.y-z/2+s:b.y+s,0<A&&0<B&&(f.save(),f.translate(y,m),f.scale(d,e),f.rotate(b.rad?b.rad:2*Math.PI/360*t),f.globalAlpha=c,f.drawImage(b.pic.data,x,v,A,B,g,s,A,B),f.restore()))
}
}
},textSet:function(b,c,d,e){
this.ctxRef=e=e||ig.system.context;
e.font=b+"px "+(d||"patriot");
e.fillStyle=c
},textW:function(b){
return this.ctxRef.measureText(b).width
},textMax:function(b){
this.textSet(b.px,"white");
return this.textW(b.tx)>b.maxWidth?b.maxWidth/this.textW(b.tx):1
},
textDraw:function(b){
var c=b.rot?b.rot:0,d=b.tx?b.tx:0,e=b.x?b.x:0,f=b.y?b.y:0,g=void 0==b.scX?1:b.scX,s=void 0==b.scY?1:b.scY,m=void 0==b.scX?1:b.scX,t=void 0==b.scY?1:b.scY,y=b.stroke?b.stroke:!1,z=void 0==b.strokeAlp?1:b.strokeAlp,v=b.strokeColour?b.strokeColour:"black",x=void 0==b.alp?1:b.alp,A=b.col?b.col:this.ctx.fillStyle,B=b.font||"happyhell",H=b.px||10,r=b.strokeLine||3,J=b.align||"center";
if(0!=x){
var E=b.ctx||ig.system.context;
this.ctxRef=b.ctx||ig.system.context;
E.font=H+"px "+B;
void 0!=
b.maxWidth&&this.textW(d)*g>b.maxWidth&&(m=b.maxWidth/this.textW(d),t=s/g*m);
"left"==J?e+=0.5*this.textW(d)*m:"right"==J&&(e-=0.5*this.textW(d)*m);
E.save();
b=E.measureText("M").width*t;
E.translate(e,f+b/2);
E.scale(m,t);
E.rotate(c?2*Math.PI/360*c:0);
E.fillStyle=A;
!0==y&&(E.globalAlpha=z,E.lineWidth=r,E.strokeStyle=v,E.strokeText(d,-this.textW(d)/2,0));
E.globalAlpha=x;
E.fillText(d,-this.textW(d)/2,0);
E.restore()
}
},frameCount:function(b){
null==this[b].count&&(this[b].count=0);
null==this[b].countStep&&
(this[b].countStep=1);
this[b].count>this[b].countStep?(this[b].frame>=this[b].frames.length-1?this[b].frame=0:this[b].frame++,this[b].count=0):this[b].count+=0.028*this.dt
},quickDraw:function(b){
this.frameCount(b);
this.drawer({
pic:this[b].im,x:this[b].x,y:this[b].y,frameX:this[b].frameX,frame:this[b].frames[this[b].frame],cent:this[b].cent,rot:void 0==this[b].rot?this.rot:this[b].rot
})
},draw:function(){
var b=Date.now();
this.dt=b-this.lastUpdate;
this.lastUpdate=b;
this._drawStatus+=(this.status-this._drawStatus)/
5;
ig.system.context.clearRect(0,0,ig.system.width,ig.system.height);
this.frameCount("chain1");
this.frameCount("enemy3");
this.enemyY=this.enemy3.frames[this.enemy3.frame];
this.enemy2.y=465-this.enemyY;
this.bgIm.draw(0,0);
this.drawer({
pic:this.playerIm,x:81,y:351.5,cent:!0,frameX:5,rot:355
});
this.drawer({
pic:this.loadIm,x:0.5*ig.system.width,y:260+this.chain1.frames[this.chain1.frame],cent:!0
});
this.drawer({
pic:this.logoIm,x:0.5*ig.system.width,y:110,cent:!0
});
this.textDraw({
tx:"load",px:1,x:-100,y:-100,
col:"white"
});
!0==this.chainIm.loaded&&(this.ctx.save(),this.ctx.translate(this.chain1.x,this.chain1.y+this.offY),this.ctx.rotate(2*Math.PI/360*this.chain1.rot),this.ctx.drawImage(this.chainIm.data,0,this.chain1.frames[this.chain1.frame],this.chainIm.width,45,0,0,this.chainIm.width,45),this.ctx.restore(),this.ctx.save(),this.ctx.translate(this.chain2.x,this.chain2.y+this.offY),this.ctx.rotate(2*Math.PI/360*this.chain2.rot),this.ctx.drawImage(this.chainIm.data,0,this.chain1.frames[this.chain1.frame],
this.chainIm.width,46,0,0,this.chainIm.width,46),this.ctx.restore());
0<this._drawStatus&&1>=this._drawStatus&&void 0!=this.barIm.data&&this.ctx.drawImage(this.barIm.data,0,0,this.barIm.width*this._drawStatus,this.barIm.height,0.5*(ig.system.width-this.barIm.width),323+this.chain1.frames[this.chain1.frame],this.barIm.width*this._drawStatus,this.barIm.height);
this.quickDraw("enemy");
this.quickDraw("enemy2");
this.fgIm.draw(0,ig.system.height-this.fgIm.height)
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

},m=0,t=!1,y=!1,z=!1;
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
if(!y)return!1;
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
z&&z.start();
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

ig.module("plugins.box2d.entity").requires("impact.entity","plugins.box2d.game").defines(function(){
ig.Box2DEntity=ig.Entity.extend({
body:null,angle:0,box2dType:null,dynamicType:null,density:null,friction:null,restitution:null,rotate:0,previousBodyPosition:{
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
this.body.entity=this;
b=this.fixture=new Box2D.Dynamics.b2FixtureDef;

null==this.box2dType||0==this.box2dType?(b.shape=new Box2D.Collision.Shapes.b2PolygonShape,b.shape.SetAsBox(this.size.x/2*Box2D.SCALE,this.size.y/2*Box2D.SCALE)):1==this.box2dType?(b.shape=new Box2D.Collision.Shapes.b2CircleShape,b.shape.SetRadius(this.size.x/2*Box2D.SCALE)):2==this.box2dType&&(b.shape=new Box2D.Collision.Shapes.b2PolygonShape,b.shape.SetAsArray(this.vertices,this.vertices.length));
this.density&&(b.density=this.density);
this.friction&&(b.friction=this.friction);
this.restitution&&
(b.restitution=this.restitution);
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

},
processCollisionQueues:function(){
for(var b in this.checkQueue){
var c=this.checkQueue[b];
0<this.entityContactCount[b]?this.check(c):delete this.checkQueue[b]
}for(var d in this.collideQueue)for(b in this.collideQueue[d])c=this.collideQueue[d][b],this.collideWith(c,d),delete this.collideQueue[d][b]
},kill:function(){
this.body&&ig.game.queueDestroyBody(this.body);
this.parent()
}
})
});
ig.baked=!0;

ig.module("game.entities.plain").requires("impact.entity","plugins.box2d.entity").defines(function(){
EntityPlain=ig.Entity.extend({
sc:{
x:1,y:1
},sheetX:1,sheetY:1,gravityFactor:0,clearColor:null,tweening:!1,which:0,size:{
x:50,y:50
},halfSize:{
x:50,y:50
},oriPos:{
x:0,y:0
},ctxRef:null,init:function(b,c,d){
this.parent(b,c,d);
ig.global.wm||(this.ctx=ig.system.context)
},sounder:function(b){
try{
ig.soundHandler.sfxPlayer.play(b)
}catch(c){
console.log(c)
}
},setIdle:function(){
this.animSheet=new ig.AnimationSheet(this.im.path,
this.im.width/this.sheetX,this.im.height/this.sheetY);
this.addAnim("idle",0.03,[0],!0);
this.currentAnim=this.anims.idle
},abCheck:function(b){
var c=ig.game.getEntitiesByType(EntityPointer)[0];
return c.pos.x>b.pos.x&&c.pos.y>b.pos.y&&c.pos.x<b.pos.x+b.size.x&&c.pos.y<b.pos.y+b.size.y?!0:!1
},setSize:function(){
this.size.x=this.im.width/this.sheetX;
this.size.y=this.im.height/this.sheetY
},setSheet:function(){
this.size.x=this.im.width/this.sheetX;
this.size.y=this.im.height/this.sheetY;
this.animSheet=new ig.AnimationSheet(this.im.path,
this.size.x,this.size.y)
},getDistance:function(b,c){
var d=b.x-c.x,e=b.y-c.y;
return Math.sqrt(d*d+e*e)
},getPos:function(){
console.log(this.pointer.pos.x,this.pointer.pos.y)
},setPulleyJoint:function(b,c,d,e){
d=new Box2D.Common.Math.b2Vec2(d.x,d.y);
e=new Box2D.Common.Math.b2Vec2(e.x,e.y);
var f=new Box2D.Dynamics.Joints.b2PulleyJointDef;
f.Initialize(b,c,d,e,b.GetWorldCenter(),c.GetWorldCenter(),1);
this.world.CreateJoint(f)
},posXY:function(b){
b.pos.x=this.pointer.pos.x;
b.pos.y=this.pointer.pos.y;
console.log(this.pos.x,
this.pos.y)
},resetFrame:function(b){
this[b].ended=!1;
this[b].frame=0
},runAnim:function(b){
void 0==this[b]&&(this[b]={

});
this[b].ended=this[b].ended||!1;
this[b].loop=this[b].loop||!1;
this[b].frame=this[b].frame||0;
this[b].frameTimer=this[b].frameTimer||new ig.Timer;
this[b].frameTime=this[b].frameTime||0.03;
!0!=this[b].ended&&(!1==this[b].loop&&this[b].frame==this[b].frames.length-1?(this[b].ended=!0,this.done&&this.done(b)):1<this[b].frames.length&&this[b].frameTimer.delta()>this[b].frameTime&&(this[b].frameTimer.reset(),
this[b].frame=(this[b].frame+1)%this[b].frames.length))
},tweener:function(b,c,d,e,f){
var g={

};
g[b]=c;
null==f&&(f=0);
null==e&&(e="none");
this.tween("this"==b?c:g,d,{
delay:f,targ:b,seq:e,onComplete:function(){
null!=e&&this.tweenF(e,b)
}.bind(this),easing:ig.Tween.Easing.Quadratic.EaseOut
}).start()
},tweener2:function(b,c,d,e,f){
var g={

};
g[b]=c;
null==f&&(f=0);
null==e&&(e="none");
this.tween("this"==b?c:g,d,{
delay:f,targ:b,seq:e,onComplete:function(){
null!=e&&this.tweenF(e,b)
}.bind(this),easing:ig.Tween.Easing.Linear.EaseNone
}).start()
},
tweener3:function(b,c,d,e,f){
var g={

};
g[b]=c;
null==f&&(f=0);
null==e&&(e="none");
this.tween("this"==b?c:g,d,{
delay:f,targ:b,seq:e,onComplete:function(){
null!=e&&this.tweenF(e,b)
}.bind(this),easing:ig.Tween.Easing.Elastic.EaseIn
}).start()
},sizer:function(b,c,d,e,f,g,s,m){
this.size.x=b.width/c*this.base.oriSc+(s||0);
this.size.y=b.height/d*this.base.oriSc+(m||0);
!0==g?(this.pos.x=e-this.size.x/2,this.pos.y=f-this.size.y/2):(this.pos.x=e,this.pos.y=f)
},ctxDrawer:function(b){
var c=b.ctx||ig.system.context,
d=b.offX||0,e=b.offY||0,f=b.cent||!1,g=null==b.scX?1:b.scX,s=null==b.scY?1:b.scY,m=null==b.alp&&0!=b.alp?1:b.alp,t=null==b.rot?0:b.rot,y=b.sx,z=b.sy,v=b.sw,x=b.sh,A=v*g,B=x*s;
if(!(0>=m))if(0<t||0>g||0>s){
var H=b.x,r=b.y,d=f?-v/2+d:d||0,e=f?-x/2+e:e||0;
0<v&&0<x&&(c.save(),c.translate(H,r),c.scale(g,s),c.rotate(2*Math.PI/360*t),c.globalAlpha=m,c.drawImage(b.pic,y,z,v,x,d,e,v,x),c.restore())
}else H=f?b.x-A/2+d:b.x+d,r=f?b.y-B/2+e:b.y+e,0<v&&0<x&&(c.globalAlpha=m,c.drawImage(b.pic,y,z,v,x,H,r,A,B),c.globalAlpha=
1)
},frameDrawer:function(b){
var c=b.ctx||ig.system.context,d=b.offX||0,e=b.offY||0,f=b.cent||!1,g=null==b.scX?1:b.scX,s=null==b.scY?1:b.scY,m=null==b.alp&&0!=b.alp?1:b.alp,t=null==b.rot?0:b.rot,y=b.frame.x,z=b.frame.y,v=b.frame.w,x=b.frame.h,A=v*g,B=x*s;
if(!(0>=m))if(0<t||0>g||0>s){
var H=b.x,r=b.y,d=f?-v/2+d:d||0,e=f?-x/2+e:e||0;
0<v&&0<x&&(c.save(),c.translate(H,r),c.scale(g,s),c.rotate(2*Math.PI/360*t),c.globalAlpha=m,c.drawImage(b.pic,y,z,v,x,d,e,v,x),c.restore())
}else H=f?b.x-A/2+d:b.x+d,r=f?b.y-
B/2+e:b.y+e,0<v&&0<x&&(c.globalAlpha=m,c.drawImage(b.pic,y,z,v,x,H,r,A,B),c.globalAlpha=1)
},quickDraw:function(b){
!0==this[b].animate&&!1==this.main.gamePaused&&this.runAnim(b);
this.drawer({
pic:this[b].im,x:this[b].x,y:this[b].y,frameX:this[b].frameX,frameY:this[b].frameY,frame:!1==this.checkFrame(b)?0:this[b].frames[this[b].frame],cent:this[b].cent,rot:void 0==this[b].rot?this.rot:this[b].rot,offX:this[b].off.x,offY:this[b].off.y,scX:this.scX*this[b].scX,scY:this.scY*this[b].scY
})
},drawer:function(b){
var c=
null==b.alp&&0!=b.alp?1:b.alp,d=null==b.scX?1:b.scX,e=null==b.scY?1:b.scY;
if(!(0==c||0==d||0==e)){
var f=b.ctx||ig.system.context,g=b.offX||0,s=b.offY||0,m=b.cent||!1,t=null==b.rot?0:b.rot,y=b.frameX||1,z=b.frameY||1,v=b.frame||0,x=b.pic.width/y*(v%y),v=b.pic.height/z*Math.floor(v/y),A=b.pic.width/y,B=b.pic.height/z,y=b.pic.width/y*d,z=b.pic.height/z*e;
0>=c||(y=m?b.x-y/2+g:b.x+g,m=m?b.y-z/2+s:b.y+s,0<A&&0<B&&(f.save(),f.translate(y,m),f.scale(d,e),f.rotate(b.rad?b.rad:2*Math.PI/360*t),f.globalAlpha=
c,f.drawImage(b.pic.data,x,v,A,B,g,s,A,B),f.restore()))
}
},textSet:function(b,c,d,e){
this.ctxRef=e=e||ig.system.context;
e.font=b+"px "+(d||"patriot");
e.fillStyle=c
},textW:function(b){
return this.ctxRef.measureText(b).width
},textMax:function(b){
this.textSet(b.px,"white");
return this.textW(b.tx)>b.maxWidth?b.maxWidth/this.textW(b.tx):1
},textDraw:function(b){
var c=b.rot?b.rot:0,d=b.tx?b.tx:0,e=b.x?b.x:0,f=b.y?b.y:0,g=void 0==b.scX?1:b.scX,s=void 0==b.scY?1:b.scY,m=void 0==b.scX?1:b.scX,t=void 0==b.scY?
1:b.scY,y=b.stroke?b.stroke:!1,z=void 0==b.strokeAlp?1:b.strokeAlp,v=b.strokeColour?b.strokeColour:"black",x=void 0==b.alp?1:b.alp,A=b.col?b.col:this.ctx.fillStyle,B=b.font||"happyhell",H=b.px||10,r=b.strokeLine||3,J=b.align||"center";
if(0!=x){
var E=b.ctx||ig.system.context;
this.ctxRef=b.ctx||ig.system.context;
E.font=H+"px "+B;
void 0!=b.maxWidth&&this.textW(d)*g>b.maxWidth&&(m=b.maxWidth/this.textW(d),t=s/g*m);
"left"==J?e+=0.5*this.textW(d)*m:"right"==J&&(e-=0.5*this.textW(d)*m);
E.save();
b=E.measureText("M").width*
t;
E.translate(e,f+b/2);
E.scale(m,t);
E.rotate(c?2*Math.PI/360*c:0);
E.fillStyle=A;
!0==y&&(E.globalAlpha=z,E.lineWidth=r,E.lineCap="round",E.strokeStyle=v,E.strokeText(d,-this.textW(d)/2,0));
E.globalAlpha=x;
E.fillText(d,-this.textW(d)/2,0);
E.restore()
}
},checkStorage:function(){
try{
return localStorage.setItem("test","test"),localStorage.removeItem("test"),"localStorage"in window&&null!==window.localStorage
}catch(b){
return!1
}
},shuffleArray:function(b){
for(var c=b.length,d,e;
0<c;
)e=Math.floor(Math.random()*
c),c--,d=b[c],b[c]=b[e],b[e]=d;
return b
}
})
});
ig.baked=!0;

ig.module("game.entities.plain-but").requires("game.entities.plain").defines(function(){
EntityPlainBut=EntityPlain.extend({
gravityFactor:0,type:ig.Entity.TYPE.B,zIndex:2040,sc:1,oriSc:1,mouseSc:0.95,runTask:!1,tweening:!1,oriPos:{
x:0,y:0
},alp:1,finalSc:1,center:{
x:0,y:0
},offs:{
x:0,y:0
},idleSc:0.95,overSc:1,downSc:0.9,init:function(b,c,d){
ig.global.wm||(this.parent(b,c,d),this.size.x=this.butIm.width/this.sheetX,this.size.y=this.butIm.height/this.sheetY,this.oriPos.x=b,this.oriPos.y=c,this.hide(),
this.oriStat&&this.oriStat(),this.mouseSc=this.idleSc,this.finalSc=this.oriSc*this.sc*this.mouseSc,this.menu&&(this.pos.y=this.menu.off.y+this.oriPos.y),this.ready())
},clicked:function(){
this.sc=this.downSc;
this.buttonTask()
},released:function(){
!0!=this.tweening&&(this.sc=this.overSc)
},idle:function(){

},hide:function(){
this.pos.x=-200;
this.pos.y=-200
},show:function(){
this.pos.x=this.oriPos.x;
this.pos.y=this.oriPos.y;
this.menu&&(this.pos.y=this.menu.off.y+this.oriPos.y)
},tweenF:function(b){
switch(b){
case "delayTask":this.tweener("this",
{

},0.05,"delayTask2");
break;
case "delayTask2":this.buttonTask()
}
},update:function(){
ig.global.wm||(this.parent(),this.idleUpdate())
},idleUpdate:function(){
!0!=this.tweening&&(this.pointer.hoveringItem==this?this.mouseSc=this.overSc:(this.mouseSc=this.idleSc,this.sc=this.overSc),this.finalSc=this.oriSc*this.sc*this.mouseSc,this.center.x=this.pos.x+this.size.x/2,this.center.y=this.pos.y+this.size.y/2)
},buttonTask:function(){

},ready:function(){
this.pointer=ig.game.getEntitiesByType(EntityPointer)[0]
},
draw:function(){
this.parent();
ig.global.wm||this.idleDraw()
},idleDraw:function(){
this.drawer({
pic:this.butIm,x:this.pos.x+this.size.x/2+this.offs.x,y:this.pos.y+this.size.y/2+this.offs.y,scX:this.finalSc,scY:this.finalSc,frameX:this.sheetX,frameY:this.sheetY,frame:this.frame,cent:!0,alp:this.alp
})
}
})
});
ig.baked=!0;

ig.module("game.entities.home-but").requires("game.entities.plain-but","game.entities.plain").defines(function(){
EntityLogo=EntityPlain.extend({
zIndex:2100,offY:-500,logoIm:new ig.Image("media/graphics/sprites/home/logo.png"),chainIm:new ig.Image("media/graphics/sprites/home/chain.png"),init:function(b,c,d){
ig.global.wm||(this.parent(b,c,d),this.chain1={
x:265,y:150,sy:0,rot:20
},this.chain2={
x:310,y:114,sy:0,rot:320
},this.tweenF("up"))
},ready:function(){
ig.global.wm||(this.pointer=ig.game.getEntitiesByType(EntityPointer)[0],
this.home=ig.game.getEntitiesByType(EntityHomeBut)[0],!0==ig.game.showLevel?this.offY=0:this.tweenF("fadeIn"))
},tweenF:function(b){
switch(b){
case "fadeIn":this.tweener("this",{
offY:50
},0.3,"fadeIn2");
break;
case "fadeIn2":this.tweener("this",{
offY:0
},0.3);
break;
case "up":this.tweener("chain1",{
sy:10
},1.2,"down");
break;
case "down":this.tweener("chain1",{
sy:0
},1.2,"up")
}
},draw:function(){
this.drawer({
pic:this.logoIm,x:0.5*ig.system.width,y:0.23*ig.system.height+this.offY,cent:!0
});
this.ctx.save();
this.ctx.translate(this.chain1.x,
this.chain1.y+this.offY);
this.ctx.rotate(2*Math.PI/360*this.chain1.rot);
this.ctx.drawImage(this.chainIm.data,0,this.home.chain1,this.chainIm.width,45,0,0,this.chainIm.width,45);
this.ctx.restore();
this.ctx.save();
this.ctx.translate(this.chain2.x,this.chain2.y+this.offY);
this.ctx.rotate(2*Math.PI/360*this.chain2.rot);
this.ctx.drawImage(this.chainIm.data,0,this.home.chain2,this.chainIm.width,46,0,0,this.chainIm.width,46);
this.ctx.restore()
}
});
EntityHomeBut=EntityPlainBut.extend({
sc:1,mouseSc:1,oriSc:1,
hovered:!1,butIm:new ig.Image("media/graphics/sprites/home/play.png"),chain1:10,chain2:0,overSc:0.965,oriStat:function(){
this.size.y*=0.55;
this.size.x*=0.8;
this.offs.y=-30;
this.show();
this.tweenF("up")
},ready:function(){
ig.global.wm||(this.pointer=ig.game.getEntitiesByType(EntityPointer)[0],this.logo=ig.game.getEntitiesByType(EntityLogo)[0],this.pos.y=this.oriPos.y-this.chain1+this.logo.offY)
},update:function(){
this.parent();
this.pos.y=this.oriPos.y-this.chain1+this.logo.offY
},buttonTask:function(){
this.main.gamePaused||
(ig.game.getEntitiesByType(EntityLevelBoard)[0].tweenF("fadeIn"),ig.game.hideOverlay(["more-games"]),this.pointer.removeFromClickedObjectList(this),this.sounder("click"))
},idleUpdate:function(){
if(!0!=this.tweening){
if(this.pointer.hoveringItem==this){
if(!1==this.hovered){
this.hovered=!0;
this.mouseSc=this.overSc;
for(var b=0;
b<this.main.buttons.length;
b++)this.main.buttons[b].pauseTweens()
}
}else if(!0==this.hovered){
this.hovered=!1;
this.mouseSc=this.idleSc;
for(b=0;
b<this.main.buttons.length;
b++)this.main.buttons[b].resumeTweens()
}this.finalSc=
this.oriSc*this.sc*this.mouseSc;
this.center.x=this.pos.x+this.size.x/2;
this.center.y=this.pos.y+this.size.y/2
}
},tweenF:function(b){
switch(b){
case "up":this.tweener("this",{
pos:{
y:this.oriPos.y-5
},chain1:15,chain2:15
},1.5,"down");
break;
case "down":this.tweener("this",{
pos:{
y:this.oriPos.y+5
},chain1:0,chain2:0
},1.5,"up")
}
},draw:function(){
this.parent()
}
});
EntityHomeOptionBut=EntityPlainBut.extend({
sc:1,mouseSc:1,oriSc:1,overSc:0.965,hovered:!1,butIm:new ig.Image("media/graphics/sprites/home/setting.png"),
init:function(b,c,d){
ig.global.wm||(this.parent(b,c,d),this.size.x*=0.8,this.size.y*=0.45,this.offs.y=-60)
},oriStat:function(){
this.show()
},ready:function(){
ig.global.wm||(this.pointer=ig.game.getEntitiesByType(EntityPointer)[0],this.home=ig.game.getEntitiesByType(EntityHomeBut)[0],this.logo=ig.game.getEntitiesByType(EntityLogo)[0],this.pos.y=this.oriPos.y+this.home.chain2+this.logo.offY)
},tweenF:function(b){
switch(b){
case "up":this.tweener("pos",{
y:this.oriPos.y+4
},1.2,"down");
break;
case "down":this.tweener("pos",
{
y:this.oriPos.y-5
},1.2,"up")
}
},buttonTask:function(){
this.main.gamePaused||(ig.game.getEntitiesByType(EntitySettingsBoard)[0].tweenF("fadeIn"),ig.game.hideOverlay(["more-games"]),this.sounder("click"))
},draw:function(){
this.parent()
},idleUpdate:function(){
if(!0!=this.tweening){
if(this.pointer.hoveringItem==this){
if(!1==this.hovered){
this.hovered=!0;
this.mouseSc=this.overSc;
for(var b=0;
b<this.main.buttons.length;
b++)this.main.buttons[b].pauseTweens()
}
}else if(!0==this.hovered){
this.hovered=!1;
this.mouseSc=
this.idleSc;
for(b=0;
b<this.main.buttons.length;
b++)this.main.buttons[b].resumeTweens()
}this.finalSc=this.oriSc*this.sc*this.mouseSc;
this.center.x=this.pos.x+this.size.x/2;
this.center.y=this.pos.y+this.size.y/2
}
},update:function(){
this.parent();
this.pos.y=this.oriPos.y+this.home.chain2+this.logo.offY
}
})
});
ig.baked=!0;

ig.module("game.entities.buttons.button-more-games").requires("game.entities.buttons.button","plugins.clickable-div-layer","game.entities.home-but").defines(function(){
EntityButtonMoreGames=EntityButton.extend({
type:ig.Entity.TYPE.A,gravityFactor:0,im:new ig.Image("media/graphics/sprites/btn_more_games.png"),hovered:!1,chainIm:new ig.Image("media/graphics/sprites/home/chain.png"),size:{
x:64,y:66
},oriPos:{
x:64,y:66
},zIndex:750,clickableLayer:null,link:null,newWindow:!1,div_layer_name:"more-games",
name:"moregames",init:function(b,c,d){
this.offset.y=0.6*this.im.height;
this.parent(b,c,d);
this.offset.x=0.1*this.im.width;
ig.global.wm||(this.div_layer_name=d.div_layer_name?d.div_layer_name:"more-games",_SETTINGS.MoreGames.Enabled?(this.animSheet=new ig.AnimationSheet(this.im.path,this.im.width,this.im.height),this.addAnim("idle",0.03,[0],!0),this.currentAnim=this.anims.idle,this.size.x=0.8*this.im.width,this.size.y=0.4*this.im.height,this.oriPos.x=this.pos.x,this.oriPos.y=this.pos.y,_SETTINGS.MoreGames.Link&&
(this.link=_SETTINGS.MoreGames.Link),_SETTINGS.MoreGames.NewWindow&&(this.newWindow=_SETTINGS.MoreGames.NewWindow),this.clickableLayer=new ClickableDivLayer(this),this.setScale(1,1),this.setScale(0.95,0.95)):this.kill())
},ready:function(){
ig.global.wm||(this.pointer=ig.game.getEntitiesByType(EntityPointer)[0],this.home=ig.game.getEntitiesByType(EntityHomeBut)[0],this.logo=ig.game.getEntitiesByType(EntityLogo)[0],this.pos.y=this.oriPos.y+this.home.chain2+this.logo.offY)
},tweenF:function(b){
switch(b){
case "up":this.tweener("pos",
{
y:this.oriPos.y+4
},1.2,"down");
break;
case "down":this.tweener("pos",{
y:this.oriPos.y-5
},1.2,"up")
}
},tweener:function(b,c,d,e,f){
var g={

};
g[b]=c;
null==f&&(f=0);
null==e&&(e="none");
this.tween("this"==b?c:g,d,{
delay:f,targ:b,seq:e,onComplete:function(){
null!=e&&this.tweenF(e,b)
}.bind(this),easing:ig.Tween.Easing.Quadratic.EaseOut
}).start()
},posXY:function(b){
b.pos.x=this.pointer.pos.x;
b.pos.y=this.pointer.pos.y;
console.log(this.pos.x,this.pos.y)
},draw:function(){
this.parent()
},show:function(){
var b=
ig.domHandler.getElementById("#"+this.div_layer_name);
ig.domHandler.show(b)
},hide:function(){
var b=ig.domHandler.getElementById("#"+this.div_layer_name);
ig.domHandler.hide(b)
},update:function(){
if(!ig.global.wm){
this.parent();
if(this.pointer.hoveringItem==this){
if(!1==this.hovered){
this.hovered=!0;
this.setScale(0.965,0.965);
for(var b=0;
b<this.main.buttons.length;
b++)this.main.buttons[b].pauseTweens()
}
}else if(!0==this.hovered){
this.hovered=!1;
this.setScale(0.95,0.95);
for(b=0;
b<this.main.buttons.length;
b++)this.main.buttons[b].resumeTweens()
}this.pos.y=
this.oriPos.y+this.home.chain2+this.logo.offY
}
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
checkAgainst:ig.Entity.TYPE.BOTH,isFirstPressed:!1,isPressed:!1,isReleased:!1,isHovering:!1,hoveringItem:null,objectArray:[],clickedObjectList:[],ignorePause:!0,zIndex:5E3,check:function(b){
this.objectArray.push(b)
},clickObject:function(b){
this.isFirstPressed&&"function"==typeof b.clicked&&(b.clicked(),this.addToClickedObjectList(b));
this.isPressed&&!this.isReleased&&"function"==typeof b.clicking&&
b.clicking();
this.isReleased&&"function"==typeof b.released&&(b.released(),this.removeFromClickedObjectList(b))
},refreshPos:function(){
this.pos=ig.game.io.getClickPos();
this.pos.x-=0.5*this.size.x;
this.pos.y-=0.5*this.size.y
},update:function(){
this.parent();
this.refreshPos();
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
var f=ig.$new("div");
f.id=b;
document.body.appendChild(f);
$("#"+f.id).css("float","left");
$("#"+f.id).css("width",this.size.x*multiplier);
$("#"+f.id).css("height",this.size.y*multiplier);
$("#"+f.id).css("position","absolute");
var g=w/2-destW/2,s=h/
2-destH/2;
w==mobileWidth?($("#"+f.id).css("left",this.pos.x),$("#"+f.id).css("top",this.pos.y)):($("#"+f.id).css("left",g+this.pos.x*multiplier),$("#"+f.id).css("top",s+this.pos.y*multiplier));
e?$("#"+f.id).html("<a target='_blank' href='"+c+"'><img style='width:100%;
height:100%' src='"+d+"'></a>"):$("#"+f.id).html("<a href='"+c+"'><img style='width:100%;
height:100%' src='"+d+"'></a>");
dynamicClickableEntityDivs[b]={

};
dynamicClickableEntityDivs[b].width=$("#"+f.id).width();
dynamicClickableEntityDivs[b].height=
$("#"+f.id).height();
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

ig.module("game.entities.level-prev").requires("game.entities.plain-but").defines(function(){
EntityLevelPrev=EntityPlainBut.extend({
sc:1,mouseSc:1,oriSc:1,butIm:new ig.Image("media/graphics/sprites/ui/lvl-prev.png"),lvl:0,init:function(b,c,d){
ig.global.wm||this.parent(b,c,d)
},oriStat:function(){
this.show()
},buttonTask:function(){
!1!=this.menu.show&&!(0>=this.menu.page)&&(this.menu.page--,this.sounder("click"))
},draw:function(){
!1!=this.menu.show&&(0>=this.menu.page||this.parent())
},update:function(){
this.parent();

this.pos.x=this.oriPos.x+this.menu.off.x
}
})
});
ig.baked=!0;

ig.module("game.entities.level-next").requires("game.entities.plain-but").defines(function(){
EntityLevelNext=EntityPlainBut.extend({
sc:1,mouseSc:1,oriSc:1,butIm:new ig.Image("media/graphics/sprites/ui/lvl-next.png"),lvl:0,init:function(b,c,d){
ig.global.wm||this.parent(b,c,d)
},oriStat:function(){
this.show()
},buttonTask:function(){
!1!=this.menu.show&&!(1<=this.menu.page)&&(this.menu.page++,this.sounder("click"))
},draw:function(){
!1!=this.menu.show&&(1<=this.menu.page||this.parent())
},update:function(){
this.parent();

this.pos.x=this.oriPos.x+this.menu.off.x
}
})
});
ig.baked=!0;

ig.module("game.entities.level-but").requires("game.entities.plain-but").defines(function(){
EntityLevelBut=EntityPlainBut.extend({
sc:1,mouseSc:1,oriSc:1,butIm:new ig.Image("media/graphics/sprites/ui/lvl-box.png"),lockIm:new ig.Image("media/graphics/sprites/home/lvl-lock.png"),lvl:0,gap:10,idleSc:1,overSc:1.03,downSc:0.9,index:0,sheetX:5,frame:0,lockColour:"#382309",unlockColour:"#fffef9",colour:null,init:function(b,c,d){
ig.global.wm||(b=b-0.5*(5*(this.butIm.width/this.sheetX)+4*this.gap)+(this.butIm.width/
this.sheetX+this.gap)*d.i,c=c-0.5*(3*this.butIm.height+2*this.gap)+(this.butIm.height+this.gap)*d.j,this.parent(b,c,d),this.pos.x=this.oriPos.x+this.menu.off.x)
},oriStat:function(){
this.show()
},buttonTask:function(){
this.tweenF("delayTask");
this.sounder("click")
},draw:function(){
this.parent();
!1!=this.menu.show&&void 0!=ig.game.levelStat[this.num-1]&&this.textDraw({
tx:this.num,x:this.pos.x+0.5*this.size.x,y:this.pos.y+0.5*this.size.y-8*this.finalSc,px:45,stroke:!0,strokeColour:!0==ig.game.levelStat[this.num-
1].unlocked?"#482f11":"#240704",strokeLine:6,scX:this.finalSc,scY:this.finalSc,col:this.colour
})
},tweenF:function(b){
switch(b){
case "delayTask":this.tweener("this",{

},0.05,"delayTask2");
break;
case "delayTask2":!0==ig.game.levelStat[this.num-1].unlocked&&(ig.game.lvl=this.num,ig.game.results[ig.game.lvl-1].retries=0,ig.game.director.jumpTo(ig.global["Level"+this.num]))
}
},update:function(){
this.parent();
this.num=this.index+15*this.menu.page+1;
this.pos.x=this.oriPos.x+this.menu.off.x;
!0==ig.game.levelStat[this.num-
1].unlocked?(this.frame=ig.game.levelStat[this.num-1].star,this.colour=this.unlockColour):(this.colour=this.lockColour,this.frame=0)
}
})
});
ig.baked=!0;

ig.module("game.entities.level-close").requires("game.entities.plain-but").defines(function(){
EntityLevelClose=EntityPlainBut.extend({
sc:1,mouseSc:1,oriSc:1,butIm:new ig.Image("media/graphics/sprites/ui/button_exit.png"),lvl:0,init:function(b,c,d){
ig.global.wm||this.parent(b,c,d)
},oriStat:function(){
this.show()
},buttonTask:function(){
this.menu.tweenF("fadeOff");
this.sounder("click")
},draw:function(){
!1!=this.menu.show&&this.parent()
},update:function(){
this.parent();
this.pos.x=this.oriPos.x+this.menu.off.x
}
})
});

ig.baked=!0;

ig.module("game.entities.level-board").requires("game.entities.plain","game.entities.plain-but","game.entities.level-prev","game.entities.level-next","game.entities.level-but","game.entities.level-close").defines(function(){
EntityLevelBoard=EntityPlain.extend({
gravityFactor:0,zIndex:4E3,sc:2,size:{
x:50,y:50
},gamePaused:!1,scX:1,scY:1,name:"level",boardIm:new ig.Image("media/graphics/sprites/ui/lvl-board.png"),titleIm:new ig.Image("media/graphics/sprites/ui/lvl-select.png"),show:!1,off:{
x:-1E3,y:0
},
page:0,init:function(b,c,d){
ig.global.wm||(this.parent(b,c,d),this.oriStat(),!0==ig.game.showLevel&&this.tweenF("fadeIn"))
},oriStat:function(){
this.board={
x:0.5*ig.system.width,y:0.5*ig.system.height,offX:0,offY:0,finalX:0,alp:0
};
ig.game.spawnEntity(EntityLevelPrev,35,213,{
main:this,menu:this,zIndex:this.zIndex+1
});
ig.game.spawnEntity(EntityLevelNext,577,213,{
main:this,menu:this,zIndex:this.zIndex+1
});
ig.game.spawnEntity(EntityLevelClose,545,61,{
main:this,menu:this,zIndex:this.zIndex+1
});
for(var b=
0,c=0;
3>c;
c++)for(var d=0;
5>d;
d++)ig.game.spawnEntity(EntityLevelBut,this.board.x,this.board.y,{
main:this,menu:this,zIndex:this.zIndex+1,i:d,j:c,index:b
}),b++
},tweenF:function(b){
switch(b){
case "fadeIn":this.main.gamePaused=!0;
this.main.allowClick=!1;
this.off.x=-1E3;
this.show=this.tweening=!0;
this.tweener("this",{
board:{
alp:1
},off:{
x:50
}
},0.3,"fadeIn2");
break;
case "fadeIn2":this.tweener("off",{
x:0
},0.3,"fadeIn3");
break;
case "fadeIn3":this.tweening=!1;
ig.game.hideOverlay(["more-games"]);
break;
case "fadeOff":this.tweening=
!0;
this.tweener("off",{
x:-50
},0.3,"fadeOff2");
break;
case "fadeOff2":this.tweener("this",{
board:{
alp:0
},off:{
x:1E3
}
},0.3,"fadeOff3");
break;
case "fadeOff3":this.show=this.tweening=!1,this.main.allowClick=!0,this.main.gamePaused=!1,"home"==this.main.name&&ig.game.showOverlay(["more-games"])
}
},update:function(){
ig.global.wm||(this.parent(),this.board.finalX=this.board.x+this.off.x)
},ready:function(){
this.pointer=ig.game.getEntitiesByType(EntityPointer)[0]
},draw:function(){
this.parent();
!0==this.show&&
(this.ctx.globalAlpha=0.5*this.board.alp,this.ctx.fillRect(0,0,ig.system.width,ig.system.height),this.ctx.globalAlpha=1,this.drawer({
pic:this.boardIm,cent:!0,x:this.board.finalX,y:this.board.y
}),this.drawer({
pic:this.titleIm,cent:!0,x:this.board.finalX,y:this.board.y-165
}))
}
})
});
ig.baked=!0;

ig.module("game.entities.home-control").requires("game.entities.plain","game.entities.home-but","game.entities.level-board").defines(function(){
EntityHomeControl=EntityPlain.extend({
gravityFactor:0,type:ig.Entity.TYPE.B,zIndex:1,sc:2,size:{
x:640,y:480
},gamePaused:!1,scX:1,scY:1,name:"home",bgIm:new ig.Image("media/graphics/sprites/home/home-bg.png"),fgIm:new ig.Image("media/graphics/sprites/home/bush.png"),enemyHomeIm:new ig.Image("media/graphics/sprites/home/enemy.png"),playerHomeIm:new ig.Image("media/graphics/sprites/home/player.png"),
bombIm:new ig.Image("media/graphics/sprites/game/bomb.png"),init:function(b,c,d){
ig.global.wm||(this.parent(b,c,d),this.spawner(),this.playerSheet=new ig.AnimationSheet(this.playerHomeIm.path,this.playerHomeIm.width/5,this.playerHomeIm.height/1),this.anims.player=new ig.Animation(this.playerSheet,0.1,[0],!0),this.bombSheet=new ig.AnimationSheet(this.bombIm.path,this.bombIm.width,this.bombIm.height/1),this.anims.bomb=new ig.Animation(this.bombSheet,0.06,[0],!1),this.enemySheet=new ig.AnimationSheet(this.enemyHomeIm.path,
this.enemyHomeIm.width/3,this.enemyHomeIm.height/1),this.anims.enemy=new ig.Animation(this.enemySheet,0.1,[0,0,0,0,0,0,0,0,0,0,1,1,1,1,0,0,0,0,0,0,0,2,2,2],!1),this.enemy={
off:{
y:0
}
},this.tweenF("enemyDown"))
},spawner:function(){
ig.game.spawnEntity(EntityPointer,800,800,{
main:this
});
ig.game.spawnEntity(EntitySettingsBoard,0,0,{
main:this
});
ig.game.spawnEntity(EntityLevelBoard,0,0,{
main:this
});
ig.game.spawnEntity(EntityLogo,257,225,{
main:this
});
this.buttons=[ig.game.spawnEntity(EntityHomeBut,257,225,
{
main:this
})];
ig.game.spawnEntity(EntityHomeOptionBut,166,295,{
main:this
});
ig.game.spawnEntity(EntityButtonMoreGames,350,283,{
main:this
})
},tweenF:function(b){
switch(b){
case "enemyUp":this.tweener("enemy",{
off:{
y:0
}
},2,"enemyDown",1+3*Math.random());
break;
case "enemyDown":this.tweener("enemy",{
off:{
y:30
}
},0.2,"enemyUp",0.5)
}
},update:function(){
ig.global.wm||this.parent()
},ready:function(){
ig.global.wm||(this.pointer=ig.game.getEntitiesByType(EntityPointer)[0])
},draw:function(){
this.parent();
ig.global.wm||
(this.bgIm.draw(0,0),this.anims.enemy.update(),this.anims.player.update(),this.anims.player.angle=(355).toRad(),this.anims.player.draw(46,309),this.anims.enemy.angle=(22).toRad(),this.anims.enemy.draw(512,298),this.anims.enemy.angle=(358).toRad(),this.anims.enemy.draw(21,390+this.enemy.off.y),this.fgIm.draw(0,ig.system.height-this.fgIm.height),this.anims.bomb.angle=(325).toRad())
}
})
});
ig.baked=!0;

ig.module("game.levels.home").requires("impact.image","game.entities.home-control").defines(function(){
LevelHome={
entities:[{
type:"EntityHomeControl",x:0,y:0
}],layer:[]
}
});
ig.baked=!0;

ig.module("game.entities.plain-box2d").requires("game.entities.plain","plugins.box2d.entity").defines(function(){
EntityPlainBox2d=ig.Box2DEntity.extend({
sc:{
x:1,y:1
},sheetX:1,sheetY:1,gravityFactor:0,clearColor:null,tweening:!1,which:0,size:{
x:50,y:50
},halfSize:{
x:50,y:50
},oriPos:{
x:0,y:0
},ctxRef:null,sleepVel:0.8,init:function(b,c,d){
this.parent(b,c,d);
ig.global.wm||(this.ctx=ig.system.context)
},sounder:function(b){
try{
ig.soundHandler.sfxPlayer.play(b)
}catch(c){
console.log(c)
}
},update:function(){
this.parent()
},
setIdle:function(){
this.animSheet=new ig.AnimationSheet(this.im.path,this.im.width/this.sheetX,this.im.height/this.sheetY);
this.addAnim("idle",0.03,[0],!0);
this.currentAnim=this.anims.idle
},setSize:function(){
this.size.x=this.im.width/this.sheetX;
this.size.y=this.im.height/this.sheetY
},setSheet:function(){
this.size.x=this.im.width/this.sheetX;
this.size.y=this.im.height/this.sheetY;
this.animSheet=new ig.AnimationSheet(this.im.path,this.size.x,this.size.y)
},makePulleyStable:function(){
!0==this.pulley&&
(this.body.GetLinearVelocity().Length()<this.sleepVel&&this.body.SetAwake(!1),this.body.SetAngle(0),this.body.SetLinearVelocity(new Box2D.Common.Math.b2Vec2(0,this.body.GetLinearVelocity().y)))
},posXY:function(b){
b.pos.x=this.pointer.pos.x;
b.pos.y=this.pointer.pos.y;
console.log(this.pos.x,this.pos.y)
},resetFrame:function(b){
this[b].ended=!1;
this[b].frame=0
},runAnim:function(b){
void 0==this[b]&&(this[b]={

});
this[b].ended=this[b].ended||!1;
this[b].loop=this[b].loop||!1;
this[b].frame=this[b].frame||
0;
this[b].frameTimer=this[b].frameTimer||new ig.Timer;
this[b].frameTime=this[b].frameTime||0.03;
!0!=this[b].ended&&(!1==this[b].loop&&this[b].frame==this[b].frames.length-1?(this[b].ended=!0,this.done&&this.done(b)):1<this[b].frames.length&&this[b].frameTimer.delta()>this[b].frameTime&&(this[b].frameTimer.reset(),this[b].frame=(this[b].frame+1)%this[b].frames.length))
},tweener:function(b,c,d,e,f){
var g={

};
g[b]=c;
null==f&&(f=0);
null==e&&(e="none");
this.tween("this"==b?c:g,d,{
delay:f,targ:b,seq:e,onComplete:function(){
null!=
e&&this.tweenF(e,b)
}.bind(this),easing:ig.Tween.Easing.Quadratic.EaseOut
}).start()
},tweener2:function(b,c,d,e,f){
var g={

};
g[b]=c;
null==f&&(f=0);
null==e&&(e="none");
this.tween("this"==b?c:g,d,{
delay:f,targ:b,seq:e,onComplete:function(){
null!=e&&this.tweenF(e,b)
}.bind(this),easing:ig.Tween.Easing.Linear.EaseNone
}).start()
},tweener3:function(b,c,d,e,f){
var g={

};
g[b]=c;
null==f&&(f=0);
null==e&&(e="none");
this.tween("this"==b?c:g,d,{
delay:f,targ:b,seq:e,onComplete:function(){
null!=e&&this.tweenF(e,b)
}.bind(this),
easing:ig.Tween.Easing.Elastic.EaseIn
}).start()
},sizer:function(b,c,d,e,f,g,s,m){
this.size.x=b.width/c*this.base.oriSc+(s||0);
this.size.y=b.height/d*this.base.oriSc+(m||0);
!0==g?(this.pos.x=e-this.size.x/2,this.pos.y=f-this.size.y/2):(this.pos.x=e,this.pos.y=f)
},ctxDrawer:function(b){
var c=b.ctx||ig.system.context,d=b.offX||0,e=b.offY||0,f=b.cent||!1,g=null==b.scX?1:b.scX,s=null==b.scY?1:b.scY,m=null==b.alp&&0!=b.alp?1:b.alp,t=null==b.rot?0:b.rot,y=b.sx,z=b.sy,v=b.sw,x=b.sh,A=v*g,B=x*s;
if(!(0>=m))if(0<
t||0>g||0>s){
var H=b.x,r=b.y,d=f?-v/2+d:d||0,e=f?-x/2+e:e||0;
0<v&&0<x&&(c.save(),c.translate(H,r),c.scale(g,s),c.rotate(2*Math.PI/360*t),c.globalAlpha=m,c.drawImage(b.pic,y,z,v,x,d,e,v,x),c.restore())
}else H=f?b.x-A/2+d:b.x+d,r=f?b.y-B/2+e:b.y+e,0<v&&0<x&&(c.globalAlpha=m,c.drawImage(b.pic,y,z,v,x,H,r,A,B),c.globalAlpha=1)
},frameDrawer:function(b){
var c=b.ctx||ig.system.context,d=b.offX||0,e=b.offY||0,f=b.cent||!1,g=null==b.scX?1:b.scX,s=null==b.scY?1:b.scY,m=null==b.alp&&0!=b.alp?1:b.alp,t=null==
b.rot?0:b.rot,y=b.frame.x,z=b.frame.y,v=b.frame.w,x=b.frame.h,A=v*g,B=x*s;
if(!(0>=m))if(0<t||0>g||0>s){
var H=b.x,r=b.y,d=f?-v/2+d:d||0,e=f?-x/2+e:e||0;
0<v&&0<x&&(c.save(),c.translate(H,r),c.scale(g,s),c.rotate(2*Math.PI/360*t),c.globalAlpha=m,c.drawImage(b.pic,y,z,v,x,d,e,v,x),c.restore())
}else H=f?b.x-A/2+d:b.x+d,r=f?b.y-B/2+e:b.y+e,0<v&&0<x&&(c.globalAlpha=m,c.drawImage(b.pic,y,z,v,x,H,r,A,B),c.globalAlpha=1)
},quickDraw:function(b){
!0==this[b].animate&&!1==this.main.gamePaused&&this.runAnim(b);

this.drawer({
pic:this[b].im,x:this[b].x,y:this[b].y,frameX:this[b].frameX,frameY:this[b].frameY,frame:!1==this.checkFrame(b)?0:this[b].frames[this[b].frame],cent:this[b].cent,rot:void 0==this[b].rot?this.rot:this[b].rot,offX:this[b].off.x,offY:this[b].off.y,scX:this.scX*this[b].scX,scY:this.scY*this[b].scY
})
},drawer:function(b){
var c=null==b.alp&&0!=b.alp?1:b.alp,d=null==b.scX?1:b.scX,e=null==b.scY?1:b.scY;
if(!(0==c||0==d||0==e)){
var f=b.ctx||ig.system.context,g=b.offX||0,s=b.offY||0,m=b.cent||!1,
t=null==b.rot?0:b.rot,y=b.frameX||1,z=b.frameY||1,v=b.frame||0,x=b.pic.width/y*(v%y),v=b.pic.height/z*Math.floor(v/y),A=b.pic.width/y,B=b.pic.height/z,y=b.pic.width/y*d,z=b.pic.height/z*e;
0>=c||(y=m?b.x-y/2+g:b.x+g,m=m?b.y-z/2+s:b.y+s,0<A&&0<B&&(f.save(),f.translate(y,m),f.scale(d,e),f.rotate(2*Math.PI/360*t),f.globalAlpha=c,f.drawImage(b.pic.data,x,v,A,B,g,s,A,B),f.restore()))
}
},textSet:function(b,c,d,e){
this.ctxRef=e=e||ig.system.context;
e.font=b+"px "+(d||"patriot");
e.fillStyle=c
},textW:function(b){
return this.ctxRef.measureText(b).width
},
textMax:function(b){
this.textSet(b.px,"white");
return this.textW(b.tx)>b.maxWidth?b.maxWidth/this.textW(b.tx):1
},textDraw:function(b){
var c=b.rot?b.rot:0,d=b.tx?b.tx:0,e=b.x?b.x:0,f=b.y?b.y:0,g=void 0==b.scX?1:b.scX,s=void 0==b.scY?1:b.scY,m=void 0==b.scX?1:b.scX,t=void 0==b.scY?1:b.scY,y=b.stroke?b.stroke:!1,z=void 0==b.strokeAlp?1:b.strokeAlp,v=b.strokeColour?b.strokeColour:"black",x=void 0==b.alp?1:b.alp,A=b.col?b.col:this.ctx.fillStyle,B=b.font||"patriot",H=b.px||10,r=b.strokeLine||3,J=b.align||
"center";
if(0!=x){
var E=b.ctx||ig.system.context;
this.ctxRef=b.ctx||ig.system.context;
E.font=H+"px "+B;
void 0!=b.maxWidth&&this.textW(d)*g>b.maxWidth&&(m=b.maxWidth/this.textW(d),t=s/g*m);
"left"==J?e+=0.5*this.textW(d)*m:"right"==J&&(e-=0.5*this.textW(d)*m);
E.save();
b=E.measureText("M").width*t;
E.translate(e,f+b/2);
E.scale(m,t);
E.rotate(c?2*Math.PI/360*c:0);
E.fillStyle=A;
E.globalAlpha=z;
!0==y&&(E.lineWidth=r,E.strokeStyle=v,E.strokeText(d,-this.textW(d)/2,0));
E.globalAlpha=x;
E.fillText(d,-this.textW(d)/
2,0);
E.restore()
}
},checkStorage:function(){
try{
return localStorage.setItem("test","test"),localStorage.removeItem("test"),"localStorage"in window&&null!==window.localStorage
}catch(b){
return!1
}
},shuffleArray:function(b){
for(var c=b.length,d,e;
0<c;
)e=Math.floor(Math.random()*c),c--,d=b[c],b[c]=b[e],b[e]=d;
return b
}
})
});
ig.baked=!0;

ig.module("game.entities.obs-box").requires("game.entities.plain-box2d").defines(function(){
EntityObsBox=EntityPlainBox2d.extend({
gravityFactor:0,type:ig.Entity.TYPE.B,checkAgainst:ig.Entity.TYPE.B,zIndex:1E3,sc:2,size:{
x:20,y:20
},gamePaused:!1,scX:1,scY:1,box2dType:0,dynamicType:0,density:0.8,friction:0.3,restitution:0.1,mass:0.8,INERTIA:0,ANGULAR_DAMPING:0.715,im:new ig.Image("media/graphics/sprites/blocker/block.png"),brokenIm:new ig.Image("media/graphics/sprites/blocker/broken-block.png"),name:"box",
broken:!1,jointSet:!1,sleepVel:0.14,sleepAtStart:!0,init:function(b,c,d){
this.oriStat();
d.mass&&(this.mass=Number(d.mass));
d.density&&(this.density=Number(d.density));
d.pulley&&(this.pulley=Boolean(d.pulley));
d.sleepVel&&(this.sleepVel=d.sleepVel);
d.sleepAtStart&&(this.sleepAtStart=Boolean(d.sleepAtStart));
this.parent(b,c,d);
ig.global.wm||this.sleepAtStart&&this.body.SetAwake(!1)
},beginContact:function(b){
if(b&&!0!=this.broken&&"explosion"==b.name){
this.broken=!0;
this.setBrokenAnim();
var c=2500*((Math.abs(b.distanceTo(this))>
0.5*b.size.x?0.5*b.size.x:Math.abs(b.distanceTo(this)))/b.size.x),d=b.angleTo(this);
b=c*Math.cos(d);
c*=Math.sin(d);
c=new Box2D.Common.Math.b2Vec2(b,c);
this.body.ApplyImpulse(c,this.body.GetPosition());
this.body.ApplyTorque(0.24);
this.body.m_angularDamping=this.ANGULAR_DAMPING;
this.body.m_mass=0.037;
this.body.m_I=this.INERTIA
}
},oriStat:function(){
this.setIdle();
this.setSize();
this.addAnim("throw",0.05,[1,2,3,4,4,4,0],!0);
this.brokenSheet=new ig.AnimationSheet(this.brokenIm.path,this.brokenIm.width/
1,this.brokenIm.height/9);
this.anims.broken=new ig.Animation(this.brokenSheet,0.04,[0,1,2,3,4,5,6,7,8,9],!0)
},tweenF:function(){

},setBrokenAnim:function(){
this.currentAnim=this.anims.broken;
this.currentAnim.rewind();
this.offset.x=0.5*(this.brokenIm.width/1)-10;
this.offset.y=0.5*(this.brokenIm.height/9)-10
},setJoint:function(){

},update:function(){
ig.global.wm||(this.parent(),this.setJoint(),this.body.GetLinearVelocity().Length()<this.sleepVel&&this.body.SetAwake(!1),this.currentAnim===this.anims.broken&&
this.currentAnim.frame==this.anims.broken.sequence.length-1&&this.kill())
},ready:function(){
this.pointer=ig.game.getEntitiesByType(EntityPointer)[0]
},draw:function(){
this.parent()
}
})
});
ig.baked=!0;

ig.module("game.entities.explode-area").requires("game.entities.plain-box2d").defines(function(){
EntityExplodeArea=EntityPlainBox2d.extend({
gravityFactor:0,type:ig.Entity.TYPE.B,checkAgainst:ig.Entity.TYPE.B,zIndex:1E3,sc:2,size:{
x:25,y:25
},fired:!1,scX:1,scY:1,box2dType:0,dynamicType:1,name:"explosion",im:new ig.Image("media/graphics/sprites/game/explosion.png"),sheetX:2,sheetY:4,sleepAtStart:!0,init:function(b,c,d){
this.main=d.main;
this.size.x=d.explodeSize;
this.size.y=d.explodeSize;
this.oriStat();

this.exploder=d.exploder;
b=this.exploder.pos.x+0.5*this.exploder.size.x-0.5*this.size.x;
c=this.exploder.pos.y+0.5*this.exploder.size.y-0.5*this.size.y;
this.parent(b,c,d);
this.exploder.area=this;
this.fixture.isSensor=!0;
this.body.m_fixtureList.m_isSensor=!0;
ig.game.sortEntitiesDeferred()
},oriStat:function(){
this.animSheet=new ig.AnimationSheet(this.im.path,this.im.width/this.sheetX,this.im.height/this.sheetY);
this.addAnim("idle",0.06,[0,1,2,3,4,5],!0);
this.currentAnim=this.anims.idle;
this.offset.x=
0.5*(this.im.width/this.sheetX)-0.5*this.size.x;
this.offset.y=0.5*(this.im.height/this.sheetY)-0.5*this.size.y
},tweenF:function(){

},update:function(){
this.parent();
if(1==this.dynamicType){
var b=0,c=0;
this.pos.x!=this.exploder.x&&3<Math.abs(this.exploder.x-this.pos.x)&&(b=this.exploder.x-this.pos.x);
this.pos.y!=this.exploder.y&&3<Math.abs(this.exploder.y-this.pos.y)&&(c=this.exploder.y-this.pos.y);
this.body.SetLinearVelocity(new Box2D.Common.Math.b2Vec2(b,c))
}this.currentAnim.frame==this.anims.idle.sequence.length-
1&&(this.exploder.kill(),this.kill())
},ready:function(){
this.pointer=ig.game.getEntitiesByType(EntityPointer)[0]
},draw:function(){
this.parent()
}
})
});
ig.baked=!0;

ig.module("impact.entity-pool").requires("impact.game").defines(function(){
ig.EntityPool={
pools:{

},mixin:{
staticInstantiate:function(b,c,d){
return ig.EntityPool.getFromPool(this.classId,b,c,d)
},erase:function(){
ig.EntityPool.putInPool(this)
}
},enableFor:function(b){
b.inject(this.mixin)
},getFromPool:function(b,c,d,e){
b=this.pools[b];
if(!b||!b.length)return null;
b=b.pop();
b.reset(c,d,e);
return b
},putInPool:function(b){
this.pools[b.classId]?this.pools[b.classId].push(b):this.pools[b.classId]=[b]
},drainPool:function(b){
delete this.pools[b]
},
drainAllPools:function(){
this.pools={

}
}
};
ig.Game.inject({
loadLevel:function(b){
ig.EntityPool.drainAllPools();
this.parent(b)
}
})
});
ig.baked=!0;

ig.module("game.entities.grenade-broke").requires("game.entities.plain","impact.entity-pool").defines(function(){
EntityGrenadeBroke=EntityPlain.extend({
gravityFactor:1.8,type:ig.Entity.TYPE.NONE,collides:ig.Entity.COLLIDES.NEVER,zIndex:1,sc:2,size:{
x:20,y:20
},gamePaused:!1,scX:1,scY:1,im:new ig.Image("media/graphics/sprites/game/broken-grenade.png"),name:"pieces",broken:!1,maxVel:{
x:500,y:500
},goneTime:1,init:function(b,c,d){
this.parent(b,c,d);
this.oriStat()
},reset:function(b,c,d){
this.parent(b,c,
d);
this.oriStat()
},handleMovementTrace:function(){
this.pos.x+=this.vel.x*ig.system.tick;
this.pos.y+=this.vel.y*ig.system.tick
},oriStat:function(){
this.goneTimer&&(this.goneTimer=new ig.Timer);
this.alp=1;
this.size.x=this.im.width;
this.size.y=this.im.height;
this.angle=this.rot/180*Math.PI;
this.vel.x=500*Math.cos(this.angle);
this.vel.y=800*Math.sin(this.angle);
this.accel.x=3E3*Math.cos(this.angle);
this.accel.y=7E3*Math.sin(this.angle)+6E3;
this.sc=1;
this.tweenF("small")
},tweenF:function(b){
switch(b){
case "small":this.rot=
0<this.vel.x?360:0;
this.tweener("this",{
sc:0,rot:0<this.vel.x?0:360,alp:0
},1+1*Math.random(),"kill");
break;
case "kill":this.kill()
}
},update:function(){
ig.global.wm||this.parent()
},ready:function(){
this.pointer=ig.game.getEntitiesByType(EntityPointer)[0]
},draw:function(){
this.drawer({
pic:this.im,x:this.pos.x+0.5*this.size.x,y:this.pos.y+0.5*this.size.y,rot:this.rot,cent:!0,scX:this.sc,scY:this.sc,alp:this.alp
})
}
});
ig.EntityPool.enableFor(EntityGrenadeBroke)
});
ig.baked=!0;

ig.module("game.entities.grenade").requires("game.entities.plain-box2d","game.entities.explode-area","game.entities.grenade-broke").defines(function(){
EntityGrenade=EntityPlainBox2d.extend({
gravityFactor:0,type:ig.Entity.TYPE.B,checkAgainst:ig.Entity.TYPE.B,zIndex:1001,sc:2,size:{
x:20,y:20
},gamePaused:!1,killAble:!1,scX:1,scY:1,box2dType:1,dynamicType:0,density:0.8,friction:0.05,restitution:0.1,minPower:10,maxPower:1500,totalPower:250,exploded:!1,mass:1,INERTIA:3.8E-4,ANGULAR_DAMPING:0.715,name:"grenade",
lastGrenade:!1,delayExplode:!1,im:new ig.Image("media/graphics/sprites/game/bomb.png"),init:function(b,c,d){
ig.global.wm||(this.oriStat(),b-=0.5*this.size.x,c-=0.5*this.size.y,this.parent(b,c,d),this.setStrength(),this.suicideTimer=new ig.Timer,this.suicideTime=5,this.velocityTimer=new ig.Timer,this.velocityTime=0.1,this.main.life>=this.main.scores[0]&&(this.lastGrenade=!0),ig.game.sortEntitiesDeferred())
},oriStat:function(){
this.setSheet();
this.addAnim("idle",0.03,[0],!0);
this.currentAnim=this.anims.idle;

this.size.x*=0.9;
this.size.y*=0.9
},checkWinState:function(){
!0==this.lastGrenade&&this.main.life>=this.main.scores[0]&&this.main.tweenF("checkGameOver")
},out:function(){
ig.game.spawnEntity(EntityStatusText,this.pos.x,this.pos.y,{
main:this.main,text:"grenadeOut"
});
this.checkWinState();
this.kill()
},explode:function(){
this.killAble=this.exploded=!0;
this.body.SetAwake(!1);
this.sounder("explode");
for(var b=0;
6>b;
b++)ig.game.spawnEntity(EntityGrenadeBroke,this.pos.x+0.5*this.size.x,this.pos.y+0.5*this.size.y,
{
main:this.main,rot:(360*(b/6)+20*Math.random())%360
});
ig.game.spawnEntity(EntityExplodeArea,this.pos.x,this.pos.y,{
main:this.main,exploder:this,dynamicType:2,explodeSize:this.main.explodeSize,zIndex:this.zIndex+1
});
this.checkWinState()
},check:function(b){
!0!=this.broken&&!0==this.main.bulletCheck&&(this.body.SetBullet(!0),"fan"!=b.name&&"chain"!=b.name&&b.body&&this.body.SetBullet(!1))
},setStrength:function(){
var b=this.minPower+this.strength*this.totalPower,c=b*Math.cos(this.angle),b=b*Math.sin(this.angle),
c=new Box2D.Common.Math.b2Vec2(c,b);
this.body.ApplyImpulse(c,this.body.GetPosition());
this.body.ApplyTorque(0.24);
this.body.m_angularDamping=this.ANGULAR_DAMPING;
this.body.m_mass=0.037;
this.body.m_I=this.INERTIA;
this.body.SetBullet(!0)
},tweenF:function(){

},update:function(){
ig.global.wm||(this.parent(),!1==this.exploded&&(this.body.GetLinearVelocity().Length()<this.main.underKillVelocity?!1==this.delayExplode?(this.delayExplode=!0,this.velocityTimer.reset()):this.velocityTimer.delta()>this.velocityTime&&
this.explode():!0==this.delayExplode&&this.velocityTimer.delta()>this.velocityTime&&(this.delayExplode=!1),this.suicideTimer.delta()>this.suicideTime&&this.explode()),this.currentAnim===this.anims.explode&&(this.currentAnim.angle=0,this.currentAnim.frame==this.anims.explode.sequence.length-1&&(this.kill(),this.area.kill())),this.pos.x>ig.system.width?this.out():this.pos.y>ig.system.height?this.out():this.pos.x+this.size.x<-this.size.x&&this.out())
},ready:function(){
this.pointer=ig.game.getEntitiesByType(EntityPointer)[0]
},
draw:function(){
!1==this.exploded&&!(0>this.pos.y+0.8*this.size.y)&&this.parent()
}
})
});
ig.baked=!0;

ig.module("game.entities.mobile-shoot-but").requires("game.entities.plain-but").defines(function(){
EntityMobileShootBut=EntityPlainBut.extend({
sc:1,mouseSc:1,oriSc:1,ralp:1,num:0,butIm:new ig.Image("media/graphics/sprites/game/shoot.png"),init:function(b,c,d){
ig.global.wm||(this.parent(b,c,d),this.size.x*=1.2,this.size.y*=1.2)
},oriStat:function(){
this.show();
this.main=ig.game.getEntitiesByType(EntityGameControl)[0];
ig.game.sortEntitiesDeferred()
},tweenF:function(b){
switch(b){
case "fadeOut":this.tweener("this",
{
num:1
},0.05,"fadeOut2");
break;
case "fadeOut2":this.hide()
}
},buttonTask:function(){
!(4<ig.game.getEntitiesByType(EntityGrenade).length)&&!(this.main.life>=this.main.scores[0])&&(!1!=this.main.allowClick&&!0!=this.main.gamePaused&&!0!=this.main.gameOver)&&(!0==this.main.showTut&&(this.tut=ig.game.getEntitiesByType(EntityTutControl)[0],this.tut.nextTut(4)),this.indicator.shoot(),this.sounder("click"),this.tweenF("fadeOut"))
},draw:function(){
this.parent()
},update:function(){
this.parent()
}
})
});

ig.baked=!0;

ig.module("game.entities.mobile-aim-but").requires("game.entities.plain-but").defines(function(){
EntityMobileAimBut=EntityPlainBut.extend({
sc:1,mouseSc:1,oriSc:1,ralp:1,num:0,butIm:new ig.Image("media/graphics/sprites/game/aim.png"),init:function(b,c,d){
ig.global.wm||(this.parent(b,c,d),this.size.x*=1.2,this.size.y*=1.2)
},oriStat:function(){
this.show();
this.main=ig.game.getEntitiesByType(EntityGameControl)[0];
ig.game.sortEntitiesDeferred()
},tweenF:function(b){
switch(b){
case "fadeOut":this.tweener("this",{
num:1
},
0.05,"fadeOut2");
break;
case "fadeOut2":this.hide()
}
},buttonTask:function(){
!(4<ig.game.getEntitiesByType(EntityGrenade).length)&&!(this.main.life>=this.main.scores[0])&&(!1!=this.main.allowClick&&!0!=this.main.gamePaused&&!0!=this.main.gameOver)&&(this.indicator.clickAim(),!0==this.main.showTut&&(this.tut=ig.game.getEntitiesByType(EntityTutControl)[0],this.tut.nextTut(2)),this.sounder("click"),this.tweenF("fadeOut"))
},draw:function(){
this.parent()
},update:function(){
this.parent()
}
})
});
ig.baked=!0;

ig.module("game.entities.indicator").requires("game.entities.plain","game.entities.grenade","game.entities.mobile-shoot-but","game.entities.mobile-aim-but").defines(function(){
EntityIndicator=EntityPlain.extend({
gravityFactor:0,type:ig.Entity.TYPE.B,zIndex:1999,sc:2,size:{
x:50,y:50
},offset:{
x:9,y:36
},holdPos:{
x:0,y:0
},gamePaused:!1,scX:1,scY:1,im:new ig.Image("media/graphics/sprites/ui/arrow.png"),innerIm:new ig.Image("media/graphics/sprites/ui/arrow-inner.png"),meterInnerIm:new ig.Image("media/graphics/sprites/game/inner-meter.png"),
meterOuterIm:new ig.Image("media/graphics/sprites/game/outer-meter.png"),arrowIm:new ig.Image("media/graphics/sprites/game/arrow.png"),arrowSmallIm:new ig.Image("media/graphics/sprites/game/arrow-small.png"),arrowBigIm:new ig.Image("media/graphics/sprites/game/arrow.png"),strength:0.5,maxAngle:20,minAngle:130,holding:!1,aiming:!1,showArrow:!1,alp:1,sheetX:1,sheetY:1,init:function(b,c,d){
this.parent(b,c,d);
this.oriStat();
ig.ua.mobile&&(this.shootBut=ig.game.spawnEntity(EntityMobileShootBut,-100,-100,
{
main:this.main,zIndex:this.zIndex+1,indicator:this
}),this.aimBut=ig.game.spawnEntity(EntityMobileAimBut,-100,-100,{
main:this.main,zIndex:this.zIndex+1,indicator:this
}));
this.strengthRadius=this.pos.y-10
},oriStat:function(){
this.setSheet();
this.size.x=10;
this.size.y=10;
this.addAnim("idle",0.03,[0],!0);
this.currentAnim=this.anims.idle;
this.currentAnim.pivot.x=13;
this.currentAnim.pivot.y=40;
this.minRad=this.minAngle.toRad();
this.maxRad=this.maxAngle.toRad();
this.meter={
outer:{
x:0,y:0
},inner:{
x:0,y:0
}
}
},
tweenF:function(b){
switch(b){
case "fadeIn":this.tweener("this",{
alp:0.2
},0.1,"fadeIn2");
break;
case "fadeIn2":this.tweener("this",{
alp:1
},0.2,"none",0.25)
}
},clickAim:function(){
this.shootBut.pos.x=this.aimBut.pos.x;
this.shootBut.pos.y=this.aimBut.pos.y;
this.aiming=!1
},setAngle:function(){
this.angle=this.angleTo(this.pointer);
this.angle>0.5*Math.PI&&this.angle<this.minRad&&(this.angle=this.minRad);
this.angle<0.5*Math.PI&&this.angle>this.maxRad&&(this.angle=this.maxRad);
this.currentAnim.angle=this.angle
},
mobileControl:function(){
this.setAngle();
this.mouseDistant=this.distanceTo(this.pointer)+12;
this.pos.y-10<1.5*this.im.width?(this.mouseDistant>this.pos.y-10&&(this.mouseDistant=this.pos.y-10),this.strength=(this.mouseDistant-10)/(this.pos.y-10)):(this.mouseDistant>this.strengthRadius&&(this.mouseDistant=this.strengthRadius),this.strength=(this.mouseDistant-1*this.im.width)/(this.strengthRadius-1*this.im.width));
0>this.strength&&(this.strength=0);
!0==ig.input.released("click")&&this.shoot()
},desktopControl:function(){
this.setAngle();

this.mouseDistant=this.distanceTo(this.pointer)+12;
this.mouseDistant>this.innerIm.width&&(this.mouseDistant=this.innerIm.width);
this.strength=this.mouseDistant/this.innerIm.width;
0>this.strength&&(this.strength=0);
!0==ig.input.released("click")&&this.shoot()
},update:function(){
this.parent();
ig.global.wm||(ig.ua.mobile?this.mobileControl():this.desktopControl())
},shoot:function(){
!(4<ig.game.getEntitiesByType(EntityGrenade).length)&&!(this.main.life>=this.main.scores[0])&&(!1!=this.main.allowClick&&
!0!=this.main.gamePaused&&!0!=this.main.gameOver)&&(this.sounder("shoot"),this.showArrow=!1,ig.game.results[ig.game.lvl-1].grenade++,this.main.life==this.main.scores[0]-1&&ig.game.spawnEntity(EntityStatusText,this.pos.x,this.pos.y,{
main:this.main,text:"lastGrenade"
}),this.main.life++,ig.game.spawnEntity(EntityGrenade,this.pos.x,this.pos.y,{
main:this.main,strength:this.strength,angle:this.angle,zIndex:this.zIndex+1
}),this.player.currentAnim=this.player.anims.throw.rewind(),this.tweenF("fadeIn"),this.holding=
!1)
},ready:function(){
this.pointer=ig.game.getEntitiesByType(EntityPointer)[0];
this.player=ig.game.getEntitiesByType(EntityPlayer)[0];
this.main=ig.game.getEntitiesByType(EntityGameControl)[0];
this.optionBut=ig.game.getEntitiesByType(EntityOptionBut)[0];
this.retryBut=ig.game.getEntitiesByType(EntityRetryBut)[0]
},drawMeter:function(){
!0==this.showArrow&&(this.drawer({
pic:this.meterOuterIm,x:this.meter.outer.x,y:this.meter.outer.y
}),this.drawer({
pic:this.arrowIm,x:this.meter.inner.x+this.meterInnerIm.width*
this.strength-0.5*this.arrowIm.width,y:this.meter.inner.y-1.5*this.arrowIm.height
}))
},draw:function(){
this.ctx.globalAlpha=this.alp;
!ig.global.wm&&0<this.strength&&1>=this.strength&&(this.ctx.save(),this.ctx.translate(this.pos.x+0.5*this.size.x,this.pos.y+0.5*this.size.y),this.ctx.rotate(this.angle),this.ctx.drawImage(this.innerIm.data,0,0,this.innerIm.width*this.strength,this.innerIm.height,-this.currentAnim.pivot.x,-this.currentAnim.pivot.y,this.innerIm.width*this.strength,this.innerIm.height),
this.ctx.restore());
this.parent();
this.ctx.globalAlpha=1
}
})
});
ig.baked=!0;

ig.module("game.entities.player").requires("game.entities.plain","game.entities.indicator").defines(function(){
EntityPlayer=EntityPlain.extend({
gravityFactor:0,type:ig.Entity.TYPE.B,zIndex:1200,sc:2,size:{
x:50,y:50
},gamePaused:!1,scX:1,scY:1,im:new ig.Image("media/graphics/sprites/game/player.png",76,78),sheetX:6,sheetY:1,init:function(b,c,d){
this.parent(b,c,d);
this.oriStat()
},oriStat:function(){
this.setIdle();
this.addAnim("throw",0.03,[1,2,3,4,4,4,0],!0);
this.addAnim("finish",1,[5],!1);
ig.global.wm||
(this.indicator=ig.game.spawnEntity(EntityIndicator,this.pos.x+10,this.pos.y+14,{
main:this,zIndex:this.zIndex-1
}))
},tweenF:function(){

},update:function(){
this.parent();
this.offset.x=4==this.currentAnim.sequence[this.currentAnim.frame]?0.34*-this.size.x:0;
4==this.currentAnim.sequence[this.currentAnim.frame]&&this.main.life>=this.main.scores[0]&&(this.currentAnim=this.anims.finish)
},ready:function(){
this.pointer=ig.game.getEntitiesByType(EntityPointer)[0];
this.main=ig.game.getEntitiesByType(EntityGameControl)[0]
},
draw:function(){
this.parent()
}
})
});
ig.baked=!0;

ig.module("game.entities.obs-chain").requires("game.entities.plain-box2d").defines(function(){
EntityObsChain=EntityPlainBox2d.extend({
gravityFactor:0,type:ig.Entity.TYPE.B,checkAgainst:ig.Entity.TYPE.B,zIndex:1,sc:2,size:{
x:6,y:20
},gamePaused:!1,scX:1,scY:1,box2dType:0,dynamicType:0,density:4,friction:0.3,restitution:0.1,mass:10,frequency:1,INERTIA:3.8E-4,ANGULAR_DAMPING:0.715,im:new ig.Image("media/graphics/sprites/blocker/chain2.png"),brokenIm:new ig.Image("media/graphics/sprites/blocker/broken-block.png"),name:"box",
broken:!1,jointSet:!1,vertices:[{
x:-0.25,y:0
},{
x:0.25,y:0
},{
x:0.25,y:1.5
},{
x:-0.25,y:2
}],init:function(b,c,d){
this.oriStat();
c+=0.9*d.index*this.size.y;
this.parent(b,c,d)
},check:function(){

},clicked:function(){

},oriStat:function(){
this.setIdle();
this.setSize();
this.size.x*=0.7
},tweenF:function(){

},setBrokenAnim:function(){
this.currentAnim=this.anims.broken;
this.currentAnim.rewind();
this.offset.x=0.5*(this.brokenIm.width/1)-10;
this.offset.y=0.5*(this.brokenIm.height/9)-10
},setHangedItemJoint:function(){
var b=
new Box2D.Dynamics.Joints.b2RevoluteJointDef,c=this.hangedItem;
b.localAnchorA="left"==this.side?new Box2D.Common.Math.b2Vec2(-this.hangedItem.size.x/21.5,-1):"right"==this.side?new Box2D.Common.Math.b2Vec2(this.hangedItem.size.x/21.5,-1):new Box2D.Common.Math.b2Vec2(0,-1.8);
b.localAnchorB=new Box2D.Common.Math.b2Vec2(0,-1);
b.bodyA=c.body;
b.bodyB=this.body;
b.collideConnected=!1;
this.hangJoint=ig.world.CreateJoint(b)
},setJoint:function(){
if(!1==this.jointSet){
this.jointSet=!0;
var b=new Box2D.Dynamics.Joints.b2RevoluteJointDef,
c=ig.game.getEntitiesByType(EntityObsChain);
if(0==this.index)this.joint1=this,this.joint2=this.pin,b.localAnchorA=new Box2D.Common.Math.b2Vec2(0,1),b.localAnchorB=new Box2D.Common.Math.b2Vec2(0,0);
else{
this.joint1=this;
for(var d=0;
d<c.length;
d++)c[d].index==this.index-1&&this.combo==c[d].combo&&this.side==c[d].side&&(this.joint2=c[d]);
b.localAnchorA=new Box2D.Common.Math.b2Vec2(0,0.95);
b.localAnchorB=new Box2D.Common.Math.b2Vec2(0,-0.95)
}b.bodyA=this.joint1.body;
b.bodyB=this.joint2.body;
b.collideConnected=
!1;
this.BoxJoint=ig.world.CreateJoint(b);
this.index==this.pin.amount-1&&this.setHangedItemJoint()
}
},update:function(){
ig.global.wm||(this.parent(),ig.game.getEntitiesByType(EntityObsChain),this.setJoint(),this.currentAnim===this.anims.broken&&this.currentAnim.frame==this.anims.broken.sequence.length-1&&this.kill())
},ready:function(){

},draw:function(){
this.parent();
if(ig.global.wm){
this.ctx=ig.system.context;
this.ctx.save();
this.ctx.beginPath();
for(var b=this.vertices,c=0;
c<b.length;
c++)0==c?this.ctx.moveTo(this.pos.x+
this.size.x/2+10*b[c].x,this.pos.y+this.size.y/2+10*b[c].y):this.ctx.lineTo(this.pos.x+this.size.x/2+10*b[c].x,this.pos.y+this.size.y/2+10*b[c].y);
this.ctx.closePath();
this.ctx.stroke();
this.ctx.restore()
}
}
})
});
ig.baked=!0;

ig.module("game.entities.obs-solid").requires("game.entities.plain-box2d").defines(function(){
EntityObsSolid=EntityPlainBox2d.extend({
gravityFactor:0,type:ig.Entity.TYPE.B,checkAgainst:ig.Entity.TYPE.B,zIndex:1,sc:2,size:{
x:5,y:5
},gamePaused:!1,scX:1,scY:1,box2dType:1,dynamicType:2,density:4,friction:0.3,restitution:0.1,mass:10,INERTIA:3.8E-4,ANGULAR_DAMPING:0.715,im:new ig.Image("media/graphics/sprites/blocker/block.png"),brokenIm:new ig.Image("media/graphics/sprites/blocker/broken-block.png"),name:"box",
broken:!1,jointSet:!1,vertices:[{
x:-0.25,y:0
},{
x:0.25,y:0
},{
x:0.25,y:1.5
},{
x:-0.25,y:2
}],init:function(b,c,d){
this.oriStat();
this.parent(b,c,d)
},check:function(){

},clicked:function(){

},oriStat:function(){
this.setIdle();
this.size.x=5;
this.size.y=5
},tweenF:function(){

},setBrokenAnim:function(){
this.currentAnim=this.anims.broken;
this.currentAnim.rewind();
this.offset.x=0.5*(this.brokenIm.width/1)-10;
this.offset.y=0.5*(this.brokenIm.height/9)-10
},update:function(){
if(!ig.global.wm){
this.parent();
for(var b=
ig.game.getEntitiesByType(EntityObsChain),c=0;
c<b.length;
c++)3==b[c].index&&(this.body.SetPosition(b[c].body.GetPosition()),this.body.SetAngle(b[c].body.GetAngle()))
}
},ready:function(){
this.fixture.filter.groupIndex=-1
},draw:function(){
this.parent();
if(ig.global.wm){
this.ctx=ig.system.context;
this.ctx.save();
this.ctx.beginPath();
for(var b=this.vertices,c=0;
c<b.length;
c++)0==c?this.ctx.moveTo(this.pos.x+this.size.x/2+10*b[c].x,this.pos.y+this.size.y/2+10*b[c].y):this.ctx.lineTo(this.pos.x+this.size.x/
2+10*b[c].x,this.pos.y+this.size.y/2+10*b[c].y);
this.ctx.closePath();
this.ctx.stroke();
this.ctx.restore()
}
}
})
});
ig.baked=!0;

ig.module("game.entities.gui").requires("game.entities.plain").defines(function(){
EntityGui=EntityPlain.extend({
gravityFactor:0,type:ig.Entity.TYPE.B,zIndex:2900,sc:2,size:{
x:50,y:50
},gamePaused:!1,scX:1,scY:1,alp:1,name:"gui",im:new ig.Image("media/graphics/sprites/game/gui2.png"),starIm:new ig.Image("media/graphics/sprites/game/star-small.png"),baseIm:new ig.Image("media/graphics/sprites/game/star-base-small.png"),init:function(b,c,d){
ig.global.wm||(this.parent(b,c,d),this.oriStat(),this.tweenF("fadeOut"))
},
oriStat:function(){
this.starlead={
x:0.494*ig.system.width,y:this.pos.y+0.449*this.size.y
};
this.star1={
sc:1,show:!0,x:this.starlead.x-1.56*this.starIm.width
};
this.star2={
sc:1,show:!0,x:this.starlead.x+0.5
};
this.star3={
sc:1,show:!0,x:this.starlead.x+1.56*this.starIm.width
};
this.setIdle()
},tweenF:function(b,c){
switch(b){
case "hideStar":this.sounder("vacuum");
this.tweener(c,{
sc:1.5
},0.1,"hideStar2");
break;
case "hideStar2":this.tweener(c,{
sc:0
},0.2,"hideStar3");
break;
case "hideStar3":this.main.rank--;

break;
case "fadeOut":this.tweener("this",{
alp:0
},0.3,"none",0.05)
}
},hideStar:function(){
this["star"+this.main.rank].show=!1;
this.tweenF("hideStar","star"+this.main.rank)
},update:function(){
ig.global.wm||(this.parent(),0<this.main.rank&&this.main.life>this.main.scores[this.main.rank-1]&&!0==this["star"+this.main.rank].show&&this.hideStar())
},finalGrenade:function(){
this.tweenF("finalGrenade")
},ready:function(){
this.pointer=ig.game.getEntitiesByType(EntityPointer)[0]
},draw:function(){
this.parent();

this.textDraw({
tx:this.main.life+" / "+this.main.scores[0],px:20,x:this.pos.x+94,y:this.pos.y+20,col:"white"
});
this.textDraw({
tx:this.main.lvl,px:20,x:this.pos.x+397,y:this.pos.y+20,col:"white"
});
for(var b=1;
4>b;
b++)this.drawer({
pic:this.baseIm,x:this["star"+b].x,y:this.starlead.y,cent:!0
}),this.drawer({
pic:this.starIm,x:this["star"+b].x,y:this.starlead.y,cent:!0,scX:this["star"+b].sc,scY:this["star"+b].sc
});
this.ctx.fillStyle="white";
this.ctx.globalAlpha=0.5*this.alp;
this.ctx.fillRect(0,0,ig.system.width,
ig.system.height)
}
})
});
ig.baked=!0;

ig.module("game.entities.retry-but").requires("game.entities.plain-but").defines(function(){
EntityRetryBut=EntityPlainBut.extend({
sc:1,mouseSc:1,oriSc:1,ralp:1,butIm:new ig.Image("media/graphics/sprites/game/button_replay.png"),init:function(b,c,d){
ig.global.wm||this.parent(b,c,d)
},oriStat:function(){
this.show();
this.tweenF("fadeOut")
},tweenF:function(b){
switch(b){
case "fadeOut":this.tweener("this",{
ralp:0
},0.3,"none",2)
}
},buttonTask:function(){
!this.main.gameOver&&!this.main.gamePaused&&(ig.game.director.reloadLevel(),
ig.game.results[ig.game.lvl-1].retries++,this.sounder("click"))
},draw:function(){
1==ig.game.lvl&&!ig.ua.mobile&&this.textDraw({
tx:_STRINGS.Game.R,x:this.pos.x+0.5*this.size.x,y:this.pos.y-0.3*this.size.y,alp:this.ralp,col:"white",px:20
});
this.parent()
},update:function(){
this.parent();
ig.input.released("retry")&&this.buttonTask()
}
})
});
ig.baked=!0;

ig.module("game.entities.settings-but").requires("game.entities.plain-but").defines(function(){
EntitySettingsBut=EntityPlainBut.extend({
sc:1,mouseSc:1,oriSc:1,butIm:new ig.Image("media/graphics/sprites/ui/button_next.png"),initPos:function(){
if(!ig.global.wm){
if(1==this.menu.buttons.length)this.oriPos.x=0.5*ig.system.width-0.5*this.size.x;
else{
var b=this.menu.buttons.length;
this.oriPos.x=0.5*ig.system.width-0.5*(b*this.size.x+1*(b-1)*this.size.x)+2*this.index*this.size.x
}this.pos.x=this.oriPos.x;

this.oriPos.y=320;
this.pos.y=this.oriPos.y;
this.menu&&(this.pos.y=this.menu.off.y+this.oriPos.y)
}
},update:function(){
this.parent();
this.menu&&(this.pos.y=this.menu.off.y+this.oriPos.y)
},tweenF:function(){

}
});
EntityOptionBut=EntitySettingsBut.extend({
sc:1,mouseSc:1,oriSc:1,butIm:new ig.Image("media/graphics/sprites/game/button_setting.png"),init:function(b,c,d){
ig.global.wm||this.parent(b,c,d)
},oriStat:function(){
this.show()
},buttonTask:function(){
!this.main.gameOver&&!this.main.gamePaused&&(ig.game.getEntitiesByType(EntitySettingsBoard)[0].tweenF("fadeIn"),
this.sounder("click"))
},draw:function(){
this.parent()
},update:function(){
this.parent()
}
});
EntityMenuBut=EntitySettingsBut.extend({
butIm:new ig.Image("media/graphics/sprites/ui/button_menu.png"),buttonTask:function(){
ig.game.showLevel=!0;
this.menu.tweenF("goMenu");
this.sounder("click")
}
});
EntityOkayBut=EntitySettingsBut.extend({
butIm:new ig.Image("media/graphics/sprites/ui/button_ok.png"),buttonTask:function(){
this.menu.tweenF("fadeOut");
this.sounder("click")
}
})
});
ig.baked=!0;

ig.module("game.entities.horizon-slider").requires("game.entities.plain-but").defines(function(){
EntityHorizonSlider=EntityPlainBut.extend({
zIndex:2600,butIm:new ig.Image("media/graphics/sprites/ui/knot.png"),barIm:new ig.Image("media/graphics/sprites/ui/knotline.png"),percent:1,minX:0,maxX:120,oriPos:{
x:0,y:0
},off:{
x:0,y:500
},tweening:!1,hold:{
x:0,y:0
},holding:!1,posRef:{
x:0,y:0
},totalWidth:null,init:function(b,c,d){
ig.global.wm||this.parent(b,c,d)
},buttonTask:function(){
!0!=this.tweening&&(!1==
this.holding&&(this.holding=!0,this.hold.x=this.pos.x-this.pointer.pos.x),this.sounder("click"))
},saveVolume:function(){
ig.game.setStorage(this.key,this.percent)
},loadVolume:function(){
void 0!=ig.game.getStorage(this.key)&&(this.percent=ig.game.getStorage(this.key));
this.knotTask()
},oriStat:function(){
this.bar={
x:0.5*ig.system.width+0.5*this.totalWidth-this.barIm.width,slideWidth:this.barIm.width-this.butIm.width
};
this.icon={
x:0.5*ig.system.width-0.5*this.totalWidth
};
this.loadVolume();
this.oriPos.x=
this.bar.x+this.bar.slideWidth*this.percent;
this.menu&&(this.pos.y=this.menu.off.y+this.oriPos.y);
this.knotTask();
this.show()
},tweenF:function(b){
switch(b){
case "fat":this.tweener("this",{
scX:1.008,scY:1
},1,"tall")
}
},update:function(){
ig.global.wm||(this.parent(),!0==this.holding&&(this.pos.x=this.pointer.pos.x+this.hold.x,this.pos.x<this.bar.x&&(this.pos.x=this.bar.x),this.pos.x>this.bar.x+this.bar.slideWidth&&(this.pos.x=this.bar.x+this.bar.slideWidth),this.percent=(this.pos.x-this.bar.x)/this.bar.slideWidth,
ig.input.released("click")&&(this.oriPos.x=this.bar.x+this.bar.slideWidth*this.percent,this.saveVolume(),this.released(),this.holding=this.pointer.firstClick=!1,this.sounder("click")),this.knotTask()),this.menu&&(this.pos.y=this.menu.off.y+this.oriPos.y))
},ready:function(){
this.pointer=ig.game.getEntitiesByType(EntityPointer)[0]
},draw:function(){
ig.global.wm||(this.drawer({
pic:this.barIm,x:this.bar.x,y:this.pos.y+0.5*this.size.y
}),this.textDraw({
tx:this.text,px:50,maxWidth:0.35*this.totalWidth,align:"left",
x:this.icon.x,y:this.pos.y+0.5*this.size.y+1,col:"#503400"
}),this.parent())
}
});
EntitySoundBut=EntityHorizonSlider.extend({
oriSc:0.98,iconIm:new ig.Image("media/graphics/sprites/ui/knot.png"),holding:!1,hold:{
x:0,y:0
},posRef:{
x:0,y:0
},oriStat:function(){
this.key=ig.game.soundKey;
this.text=_STRINGS.Game.SOUND;
this.parent()
},knotTask:function(){
ig.soundHandler.sfxPlayer.volume(this.percent)
}
});
EntityMusicBut=EntityHorizonSlider.extend({
oriSc:0.98,iconIm:new ig.Image("media/graphics/sprites/ui/knot.png"),
oriStat:function(){
this.text=_STRINGS.Game.MUSIC;
this.key=ig.game.musicKey;
this.parent()
},knotTask:function(){
ig.soundHandler.bgmPlayer.volume(this.percent)
}
})
});
ig.baked=!0;

ig.module("game.entities.settings-board").requires("game.entities.plain","game.entities.horizon-slider","game.entities.settings-but").defines(function(){
EntitySettingsBoard=EntityPlain.extend({
gravityFactor:0,zIndex:3E3,sc:2,size:{
x:50,y:50
},goHome:!1,scX:1,scY:1,name:"settings",boardIm:new ig.Image("media/graphics/sprites/ui/board.png"),optionIm:new ig.Image("media/graphics/sprites/ui/options.png"),off:{
x:0,y:-500
},oriPos:{
x:50,y:50
},alp:0,init:function(b,c,d){
ig.global.wm||(this.parent(b,c,d),this.oriStat())
},
oriStat:function(){
this.board={
x:0.5*ig.system.width,y:0.45*ig.system.height
};
ig.game.spawnEntity(EntityMusicBut,0,this.board.y-55,{
main:this.main,menu:this,zIndex:this.zIndex+1,totalWidth:0.7*this.boardIm.width
});
ig.game.spawnEntity(EntitySoundBut,0,this.board.y+5,{
main:this.main,menu:this,zIndex:this.zIndex+1,totalWidth:0.7*this.boardIm.width
});
this.buttons="home"==this.main.name?[ig.game.spawnEntity(EntityOkayBut,456,112,{
main:this.main,menu:this,zIndex:this.zIndex+1,index:1
})]:[ig.game.spawnEntity(EntityMenuBut,
this.board.x-25,317,{
main:this.main,menu:this,zIndex:this.zIndex+1,index:0
}),ig.game.spawnEntity(EntityOkayBut,456,112,{
main:this.main,menu:this,zIndex:this.zIndex+1,index:1
})];
for(var b=0;
b<this.buttons.length;
b++)this.buttons[b].initPos();
ig.game.sortEntitiesDeferred()
},tweenF:function(b){
switch(b){
case "fadeIn":this.main.gamePaused=!0;
this.tweener("this",{
alp:1
},0.3,"fadeIn2");
break;
case "fadeIn2":this.tweener("off",{
y:100
},0.3,"fadeIn3");
break;
case "fadeIn3":this.tweener("off",{
y:0
},0.3,"statusIn");

break;
case "fadeOut":this.tweener("off",{
y:100
},0.2,"fadeOut2");
break;
case "fadeOut2":this.tweener("off",{
y:-500
},0.3,"fadeOut3");
break;
case "fadeOut3":this.tweener("this",{
alp:0
},0.2,"fadeOut4");
break;
case "fadeOut4":this.main.gamePaused=!1;
"home"==this.main.name&&ig.game.showOverlay(["more-games"]);
break;
case "goMenu":this.tweener("off",{
y:100
},0.3,"goMenu2");
break;
case "goMenu2":this.tweener("off",{
y:-500
},0.3,"goMenu3");
this.tweener("this",{
alp:1
},0.3);
break;
case "goMenu3":ig.game.director.jumpTo(ig.global.LevelHome)
}
},
update:function(){
ig.global.wm||this.parent()
},ready:function(){
ig.global.wm||(this.pointer=ig.game.getEntitiesByType(EntityPointer)[0])
},draw:function(){
this.parent();
this.ctx.fillStyle="black";
this.ctx.globalAlpha=0.6*this.alp;
this.ctx.fillRect(0,0,ig.system.width,ig.system.height);
this.ctx.globalAlpha=1;
this.drawer({
pic:this.boardIm,x:this.board.x,y:this.board.y+this.off.y,cent:!0
});
this.drawer({
pic:this.optionIm,x:this.board.x,y:this.board.y-90+this.off.y,cent:!0
})
}
})
});
ig.baked=!0;

ig.module("game.entities.over-buts").requires("game.entities.plain-but").defines(function(){
EntityOverButs=EntityPlainBut.extend({
sc:1,mouseSc:1,oriSc:1,butIm:new ig.Image("media/graphics/sprites/ui/button_next.png"),initPos:function(){
var b=this.menu.buttons.length,c=3==b?0.5:1;
this.oriPos.x=0.5*ig.system.width-0.5*(b*this.size.x+(b-1)*this.size.x*c)+this.index*this.size.x*(1+c);
this.pos.x=this.oriPos.x;
this.oriPos.y=340;
this.pos.y=this.oriPos.y;
this.menu&&(this.pos.y=this.menu.off.y+this.oriPos.y)
},
update:function(){
this.parent();
this.menu&&(this.pos.y=this.menu.off.y+this.oriPos.y)
},tweenF:function(){

}
});
EntityOverMenuBut=EntityOverButs.extend({
butIm:new ig.Image("media/graphics/sprites/ui/button_menu.png"),buttonTask:function(){
ig.game.director.jumpTo(ig.global.LevelHome);
this.sounder("click")
}
});
EntityOverReplayBut=EntityOverButs.extend({
butIm:new ig.Image("media/graphics/sprites/ui/button_replay.png"),buttonTask:function(){
ig.global["Level"+ig.game.lvl]&&ig.game.director.jumpTo(ig.global["Level"+
ig.game.lvl]);
ig.game.results[ig.game.lvl-1].retries++;
this.sounder("click")
}
});
EntityOverNextBut=EntityOverButs.extend({
butIm:new ig.Image("media/graphics/sprites/ui/button_next.png"),buttonTask:function(){
ig.game.lvl+=1;
ig.global["Level"+ig.game.lvl]?ig.game.director.jumpTo(ig.global["Level"+ig.game.lvl]):ig.game.director.jumpTo(ig.global.LevelHome);
ig.game.results[ig.game.lvl-1]&&(ig.game.results[ig.game.lvl-1].retries=0);
this.sounder("click")
}
})
});
ig.baked=!0;

ig.module("game.entities.over-board").requires("game.entities.plain","game.entities.over-buts").defines(function(){
EntityOverBoard=EntityPlain.extend({
gravityFactor:0,type:ig.Entity.TYPE.B,zIndex:3001,sc:2,size:{
x:50,y:50
},off:{
x:0,y:-500
},oriPos:{
x:50,y:50
},gamePaused:!1,scX:1,scY:1,name:"gui",alp:0,resultIm:new ig.Image("media/graphics/sprites/ui/result.png"),boardIm:new ig.Image("media/graphics/sprites/ui/board.png"),starIm:new ig.Image("media/graphics/sprites/ui/star-big.png"),baseIm:new ig.Image("media/graphics/sprites/ui/star-base-big.png"),
win:!0,winIm:new ig.Image("media/graphics/sprites/ui/text_cleared.png"),loseIm:new ig.Image("media/graphics/sprites/ui/text_retry.png"),init:function(b,c,d){
ig.global.wm||(this.parent(b,c,d),this.oriStat(),this.tweenF("fadeIn"))
},oriStat:function(){
this.oriPos.x=0.5*(ig.system.width-this.boardIm.width);
this.oriPos.y=0.5*(ig.system.height-this.boardIm.height);
this.board={
x:0.5*ig.system.width,y:0.5*ig.system.height
};
this.starlead={
x:0.5*ig.system.width,y:-20
};
this.star1={
sc:0,show:!0,x:this.starlead.x-
1.36*this.starIm.width,rot:80
};
this.star2={
sc:0,show:!0,x:this.starlead.x,rot:80
};
this.star3={
sc:0,show:!0,x:this.starlead.x+1.36*this.starIm.width,rot:80
};
this.status={
x:this.board.x,y:100,sc:0,scX:1,scY:0.99,im:!0==this.win?this.winIm:this.loseIm,alp:1
};
this.buttons=!0==this.win?[ig.game.spawnEntity(EntityOverMenuBut,0,0,{
main:this.main,menu:this,zIndex:this.zIndex+1,index:0
}),ig.game.spawnEntity(EntityOverReplayBut,0,0,{
main:this.main,menu:this,zIndex:this.zIndex+1,index:1
}),ig.game.spawnEntity(EntityOverNextBut,
0,0,{
main:this.main,menu:this,zIndex:this.zIndex+1,index:2
})]:[ig.game.spawnEntity(EntityOverMenuBut,0,0,{
main:this.main,menu:this,zIndex:this.zIndex+1,index:0
}),ig.game.spawnEntity(EntityOverReplayBut,0,0,{
main:this.main,menu:this,zIndex:this.zIndex+1,index:1
})];
for(var b=0;
b<this.buttons.length;
b++)this.buttons[b]&&this.buttons[b].initPos();
ig.game.sortEntitiesDeferred()
},tweenF:function(b,c){
switch(b){
case "fadeIn":this.tweener("this",{

},0.2,"fadeIn1");
break;
case "fadeIn1":!0==this.main.gamePaused&&
(ig.game.getEntitiesByType(EntitySettingsBoard)[0].alp=0.5,ig.game.getEntitiesByType(EntitySettingsBoard)[0].tweenF("fadeOut"));
this.tweener("this",{
alp:1
},0.3,"fadeIn2");
break;
case "fadeIn2":this.tweener("off",{
y:100
},0.3,"fadeIn3");
break;
case "fadeIn3":this.tweener("off",{
y:0
},0.3,"statusIn");
!0==this.win&&this.tweenF("starIn1");
break;
case "starIn1":for(var d=1;
d<this.main.rank+1;
d++)this["star"+d]&&this.tweener("star"+d,{
sc:1.4,rot:370
},0.25,"starIn2",0.2*d);
break;
case "starIn2":this.sounder("star");

this.tweener(c,{
sc:1,rot:360
},0.1);
break;
case "statusIn":this.tweener("status",{
sc:1.1
},0.3,"statusIn2",0.2*this.main.rank);
this.tweenF("statusFat");
break;
case "statusIn2":!0==this.win?this.sounder("clear"):this.sounder("lose");
this.tweener("status",{
sc:1
},0.3);
break;
case "statusTall":this.tweener("status",{
scX:0.98,scY:1
},0.5,"statusFat");
break;
case "statusFat":this.tweener("status",{
scX:1,scY:0.98
},0.5,"statusTall")
}
},update:function(){
ig.global.wm||this.parent()
},draw:function(){
this.parent();

this.ctx.fillStyle="black";
this.ctx.globalAlpha=0.7*this.alp;
this.ctx.fillRect(0,0,ig.system.width,ig.system.height);
this.ctx.globalAlpha=1;
this.drawer({
pic:this.boardIm,x:this.board.x,y:this.board.y+this.off.y,cent:!0
});
this.drawer({
pic:this.status.im,x:this.status.x,y:this.status.y,scX:this.status.scX*this.status.sc,scY:this.status.scY*this.status.sc,cent:!0,alp:this.status.alp
});
this.drawer({
pic:this.resultIm,x:this.board.x,y:this.board.y-90+this.off.y,cent:!0
});
for(var b=1;
4>b;
b++)this.drawer({
pic:this.baseIm,
x:this["star"+b].x,y:this.board.y+this.starlead.y+this.off.y,cent:!0
}),this.drawer({
pic:this.starIm,x:this["star"+b].x+0.5*this.starIm.width,y:this.board.y+this.starlead.y+this.off.y+0.5*this.starIm.width,cent:!1,scX:this["star"+b].sc,scY:this["star"+b].sc,offX:0.5*-this.starIm.width,offY:0.5*-this.starIm.width,rot:this["star"+b].rot
});
this.textDraw({
tx:"Grenades Used: "+this.main.life+" / "+this.main.scores[0],px:55,x:this.board.x,y:this.board.y+40+this.off.y,col:"#503400",maxWidth:0.65*this.boardIm.width
})
}
})
});

ig.baked=!0;

ig.module("game.entities.tut-control").requires("game.entities.plain").defines(function(){
EntityTutControl=EntityPlain.extend({
gravityFactor:0,type:ig.Entity.TYPE.B,zIndex:2901,sc:2,size:{
x:1,y:1
},gamePaused:!1,scX:1,scY:1,name:"home",cursorIm:new ig.Image("media/graphics/sprites/game/cursor.png"),fingerIm:new ig.Image("media/graphics/sprites/game/finger.png"),clickIm:new ig.Image("media/graphics/sprites/game/click.png"),index:0,text:null,cursorInEndPos:!1,init:function(b,c,d){
ig.global.wm||(this.parent(b,
c,d),this.oriStat(),this.tweenF("fingerStart1"),ig.game.sortEntitiesDeferred())
},oriStat:function(){
ig.ua.mobile?(this.startPos={
x:232,y:74
},this.endPos={
x:110,y:207
},this.fingerPos=[{
x:485,y:485
},{
x:223,y:66
},{
x:103,y:198
}]):(this.startPos={
x:109,y:64
},this.endPos={
x:61,y:210
},this.fingerPos=[{
x:198,y:159
},{
x:100,y:61
},{
x:51,y:202
}]);
this.clicker={
show:!1
};
this.finger={
x:this.fingerPos[0].x,y:this.fingerPos[0].y,offX:0,offY:0,show:!0,alp:1,rot:0
};
this.cursor={
x:this.startPos.x,y:this.startPos.y,
offX:0,offY:0,show:!0,alp:1,rot:0
};
this.speech={
x:0,y:0,offX:0,offY:0,show:!0,alp:1,scX:0,scY:0,align:"center"
};
ig.ua.mobile?(this.size.x=0.5*this.cursorIm.width,this.size.y=0.5*this.cursorIm.height):(this.size.x=0.2*this.cursorIm.width,this.size.y=0.2*this.cursorIm.height);
this.cursorPos(this.startPos)
},cursorPos:function(b){
this.pos.x=b.x-0.5*this.size.x;
this.pos.y=b.y-0.5*this.size.y
},clicked:function(){
if(ig.ua.mobile)switch(this.index){
case 0:this.cursor.x=this.endPos.x,this.cursor.y=this.endPos.y,
this.nextTut(1),this.tweenF("fingerStart2")
}
},released:function(){
if(ig.ua.mobile)switch(this.index){
case 1:this.main.allowClick=!0,this.indicator.shoot(),this.nextTut(3),this.finger.show=!1
}else switch(this.index){
case 2:this.main.allowClick=!0,this.indicator.shoot(),this.nextTut(3)
}
},idle:function(){

},nextTut:function(b){
4!=this.index&&(this.index=b);
this.getTut()
},getTut:function(){
if(ig.ua.mobile)switch(this.text=_STRINGS.Game["tutMobile"+this.index],this.index){
case 0:this.speech.align="left";

this.speech.x=303;
this.speech.y=70;
break;
case 1:this.speech.x=286;
this.speech.y=237;
this.speech.align="left";
this.cursorPos(this.endPos);
break;
case 2:this.speech.x=378;
this.speech.y=178;
this.speech.align="center";
break;
case 3:ig.game.showTut=!1,this.cursor.show=!1,this.speech.x=0.5*ig.system.width,this.speech.y=0.2*ig.system.height,this.speech.align="center"
}else switch(this.text=_STRINGS.Game["tut"+this.index],this.index){
case 0:this.speech.align="left";
this.speech.x=this.cursor.x+0.6*this.cursorIm.width;

this.speech.y=this.cursor.y;
break;
case 1:this.cursor.x=this.endPos.x;
this.cursor.y=this.endPos.y;
this.speech.x=286;
this.speech.y=237;
this.speech.align="left";
this.cursorPos(this.endPos);
break;
case 2:this.tweenF("fingerClick");
this.size.x=this.cursorIm.width;
this.size.y=this.cursorIm.height;
this.cursorPos(this.endPos);
this.speech.x=this.cursor.x+0.6*this.cursorIm.width;
this.speech.y=this.cursor.y;
this.speech.align="left";
break;
case 3:this.stopTweens(),this.clicker.show=!1,this.finger.show=!1,ig.game.showTut=
!1,this.cursor.show=!1,this.speech.x=0.5*ig.system.width,this.speech.y=0.2*ig.system.height,this.speech.align="center"
}
},tweenF:function(b){
switch(b){
case "endPos":this.tweener("cursor",{
x:this.endPos.x,y:this.endPos.y
},1,"endPos2",0.2);
break;
case "endPos2":this.cursorInEndPos=!0;
break;
case "fingerStart1":this.tweener("finger",{
x:this.fingerPos[1].x,y:this.fingerPos[1].y
},1,"none",0.2);
break;
case "fingerStart2":this.tweener("finger",{
x:this.fingerPos[2].x,y:this.fingerPos[2].y
},1,"none",0.5);
break;

case "fingerClick":this.clicker.show=!0;
this.tweener("finger",{

},0.3,"fingerClick2");
break;
case "fingerClick2":this.clicker.show=!1,this.tweener("finger",{

},0.2,"fingerClick")
}
},update:function(){
if(!ig.global.wm)if(this.parent(),ig.ua.mobile)switch(this.index){
case 1:!0==this.cursorInEndPos&&this.abCheck(this)&&this.nextTut(2)
}else switch(this.index){
case 0:this.abCheck(this)&&(this.nextTut(1),this.tweenF("fingerStart2"));
break;
case 1:this.abCheck(this)&&this.nextTut(2)
}
},ready:function(){
ig.global.wm||
(this.pointer=ig.game.getEntitiesByType(EntityPointer)[0],this.indicator=ig.game.getEntitiesByType(EntityIndicator)[0],this.getTut())
},draw:function(){
this.parent();
if(!ig.global.wm){
this.ctx.globalAlpha=1;
!0==this.cursor.show&&this.cursorIm.draw(this.cursor.x-0.5*this.cursorIm.width,this.cursor.y-0.5*this.cursorIm.height);
for(var b=0;
b<this.text.length;
b++)this.textDraw({
tx:this.text[b],px:30,x:this.speech.x,y:this.speech.y+30*b,strokeColour:"#833e00",stroke:!0,strokeLine:5,strokeAlp:this.speech.alp,
col:"#ffc805",align:this.speech.align,alp:this.speech.alp
});
!0==this.finger.show&&this.fingerIm.draw(this.finger.x,this.finger.y);
!0==this.clicker.show&&this.clickIm.draw(this.finger.x-5,this.finger.y-10)
}
}
})
});
ig.baked=!0;

ig.module("game.entities.game-control").requires("game.entities.plain","game.entities.obs-box","game.entities.player","game.entities.obs-chain","game.entities.obs-solid","game.entities.gui","game.entities.retry-but","game.entities.settings-but","game.entities.settings-board","game.entities.level-board","game.entities.over-board","game.entities.tut-control").defines(function(){
EntityGameControl=EntityPlain.extend({
gravityFactor:0,zIndex:1,sc:2,size:{
x:50,y:50
},gamePaused:!1,gameOver:!1,scX:1,scY:1,
life:0,score:0,lvl:1,allowClick:!1,bulletCheck:!1,showTut:!1,underKillVelocity:0.5,explodeSize:80,tntSize:80,rank:3,scores:[10,6,3],name:"game",bgIm:new ig.Image("media/graphics/sprites/game/bg.png"),init:function(b,c,d){
ig.global.wm||(this.parent(b,c,d),ig.global.wm||(this.spawner(),this.lvl=ig.game.lvl,this.bulletCheck=Boolean(this.bulletCheck),d.underKillVelocity&&(this.underKillVelocity=Number(d.underKillVelocity)),d.explodeSize&&(this.explodeSize=Number(d.explodeSize)),d.star1&&(this.scores[0]=
Number(d.star1)),d.star2&&(this.scores[1]=Number(d.star2)),d.star3&&(this.scores[2]=Number(d.star3)),(!1==ig.game.showTut||1<ig.game.lvl)&&this.tweenF("delayClick"),ig.game.results[ig.game.lvl-1].grenade=0))
},spawner:function(){
ig.game.spawnEntity(EntityPointer,800,800,{
main:this
});
ig.game.spawnEntity(EntityGui,98,430,{
main:this
});
ig.game.spawnEntity(EntityRetryBut,590,433,{
main:this
});
ig.game.spawnEntity(EntityOptionBut,547,433,{
main:this
});
!0==ig.game.showTut&&1==ig.game.lvl&&ig.game.spawnEntity(EntityTutControl,
0,0,{
main:this
});
ig.game.spawnEntity(EntitySettingsBoard,0,0,{
main:this
})
},loseGame:function(){
this.gameOver=!0;
this.gui=ig.game.getEntitiesByType(EntityGui)[0];
this.gui.hideStar();
ig.game.spawnEntity(EntityOverBoard,0,0,{
main:this,win:!1
})
},winGame:function(){
this.gameOver=!0;
ig.game.spawnEntity(EntityOverBoard,0,0,{
main:this,win:!0
});
this.rank>ig.game.levelStat[ig.game.lvl-1].star&&(ig.game.levelStat[ig.game.lvl-1].star=this.rank);
ig.game.levelStat[ig.game.lvl]&&(ig.game.levelStat[ig.game.lvl].unlocked=
!0);
ig.game.saveGame();
ig.game.results[ig.game.lvl-1].star=this.rank
},tweenF:function(b){
switch(b){
case "delayClick":this.tweener("this",{

},0.3,"allowClick");
break;
case "allowClick":this.allowClick=!0;
break;
case "checkGameOver":0==ig.game.getEntitiesByType(EntityTutControl).length?this.tweener("this",{

},2,"spawnOver"):this.tweener("this",{

},6,"spawnOver");
break;
case "spawnOver":if(!0==this.gameOver)break;
0<ig.game.getEntitiesByType(EntityEnemy).length?this.loseGame():this.winGame()
}
},update:function(){
ig.global.wm||
this.parent()
},ready:function(){
void 0==this.pointer&&(this.pointer=ig.game.getEntitiesByType(EntityPointer)[0])
},draw:function(){
this.parent()
}
})
});
ig.baked=!0;

ig.module("game.entities.status-text").requires("game.entities.plain","impact.entity-pool").defines(function(){
EntityStatusText=EntityPlain.extend({
gravityFactor:0,type:ig.Entity.TYPE.B,zIndex:2901,sc:2,size:{
x:50,y:50
},gamePaused:!1,scX:1,scY:1,alp:1,name:"gui",offY:0,offX:0,show:!1,sc:0,alp:1,grenadeOutIm:new ig.Image("media/graphics/sprites/ui/text_out.png"),statusIm:new ig.Image("media/graphics/sprites/ui/text_out.png"),lastGrenadeIm:new ig.Image("media/graphics/sprites/ui/text_nomore.png"),enemyDownIm:new ig.Image("media/graphics/sprites/ui/text_down.png"),
init:function(b,c,d){
ig.global.wm||(this.parent(b,c,d),this.oriStat(d.text))
},reset:function(b,c,d){
ig.global.wm||(this.parent(b,c,d),this.oriStat(d.text))
},oriStat:function(b){
this.heightY=20*ig.game.getEntitiesByType(EntityStatusText).length;
this.zIndex=2901+0.0010*this.heightY;
ig.game.sortEntitiesDeferred();
this.statusIm=this[b+"Im"];
this.tweenF("showOut")
},tweenF:function(b){
switch(b){
case "showOut":this.show=!0;
this.sc=1;
this.alp=0;
this.offY=50;
this.tweener("this",{
alp:1,offY:20
},0.3,"showOut2");

break;
case "showOut2":this.sounder("out");
this.tweener2("this",{
offY:-30,alp:0
},0.2,"showOut4",0.15);
break;
case "showOut3":this.tweener("this",{

},0.1,"showOut4");
break;
case "showOut4":this.show=!1,this.kill()
}
},update:function(){
ig.global.wm||this.parent()
},ready:function(){
this.pointer=ig.game.getEntitiesByType(EntityPointer)[0]
},draw:function(){
this.parent();
!0==this.show&&this.drawer({
pic:this.statusIm,x:0.5*ig.system.width,y:0.2*ig.system.height+this.heightY+this.offY,scX:0.8*this.sc,scY:0.8*
this.sc,alp:this.alp,cent:!0
})
}
});
ig.EntityPool.enableFor(EntityStatusText)
});
ig.baked=!0;

ig.module("game.entities.enemy").requires("game.entities.plain-box2d","game.entities.status-text").defines(function(){
EntityEnemy=EntityPlainBox2d.extend({
gravityFactor:0,type:ig.Entity.TYPE.B,checkAgainst:ig.Entity.TYPE.B,zIndex:1E3,sc:2,size:{
x:50,y:50
},gamePaused:!1,scX:1,scY:1,box2dType:0,dynamicType:0,density:1,friction:60,restitution:0,INERTIA:0,mass:1,im:new ig.Image("media/graphics/sprites/game/enemy.png"),brokenIm:new ig.Image("media/graphics/sprites/blocker/smoke.png"),name:"enemy",broken:!1,
num:0,INERTIA:0,ANGULAR_DAMPING:0.715,sheetX:3,sheetY:1,init:function(b,c,d){
this.oriStat();
d.pulley&&(this.pulley=Boolean(d.pulley));
this.parent(b,c,d);
ig.global.wm||(this.main=ig.game.getEntitiesByType(EntityGameControl)[0],this.faceTimer=new ig.Timer,this.faceTime=1)
},oriStat:function(){
this.setSheet();
this.explodeTimer=new ig.Timer;
this.explodeTime=0.05;
this.size.x*=0.6;
this.size.y*=0.95;
this.offset.x+=0.3*this.size.x;
this.offset.y+=0.05*this.size.y;
this.addAnim("idle",0.1,[0],!0);
this.addAnim("left",
0.1,[1],!0);
this.addAnim("right",0.1,[2],!0);
this.currentAnim=this.anims.idle;
this.brokenSheet=new ig.AnimationSheet(this.brokenIm.path,this.brokenIm.width/5,this.brokenIm.height/3);
this.anims.broken=new ig.Animation(this.brokenSheet,0.04,[0,1,2,3,4,5,6,7,8,9,10,11,12,13,14],!0)
},beginContact:function(b){
if(b&&"explosion"==b.name){
this.broken=!0;
var c=250*(this.distanceTo(b)/b.size.x),d=b.angleTo(this);
b=c*Math.cos(d);
c*=Math.sin(d);
c=new Box2D.Common.Math.b2Vec2(b,c);
this.body.ApplyImpulse(c,this.body.GetPosition());

this.body.ApplyTorque(0.24);
this.body.m_angularDamping=this.ANGULAR_DAMPING;
this.body.m_mass=0.037;
this.body.m_I=this.INERTIA;
this.explodeTimer.reset()
}
},tweenF:function(b){
switch(b){
case "delayExplode":this.tweener("this",{
num:1
},0.05,"delayExplode2");
break;
case "delayExplode2":this.setBrokenAnim()
}
},setBrokenAnim:function(){
this.currentAnim=this.anims.broken;
this.currentAnim.rewind();
this.offset.x=0.5*(this.brokenIm.width/5);
this.offset.y=0
},makePulleyStable:function(){
!0==this.pulley&&(0.8>this.body.GetLinearVelocity().Length()&&
this.body.SetAwake(!1),this.body.SetAngle(0),this.body.SetLinearVelocity(new Box2D.Common.Math.b2Vec2(0,this.body.GetLinearVelocity().y)))
},out:function(){
this.checkWin();
ig.game.spawnEntity(EntityStatusText,this.pos.x,this.pos.y,{
main:this.main,text:"enemyDown"
});
this.kill()
},checkWin:function(){
1==ig.game.getEntitiesByType(EntityEnemy).length&&this.main.winGame()
},update:function(){
ig.global.wm||(this.body.GetLinearVelocity().Length(),!0==this.broken&&this.explodeTimer.delta()>this.explodeTime&&
this.currentAnim!=this.anims.broken&&this.setBrokenAnim(),this.currentAnim===this.anims.broken?(this.body.SetAwake(!1),this.currentAnim.frame==this.anims.broken.sequence.length-1&&(this.checkWin(),this.kill())):this.currentAnim===this.anims.idle?this.faceTimer.delta()>this.faceTime&&(this.faceTimer.reset(),this.faceTime=0.2+0.5*Math.random(),this.currentAnim=0.5<1*Math.random()?this.anims.left:this.anims.right):this.faceTimer.delta()>this.faceTime&&(this.faceTimer.reset(),this.faceTime=1.5+1*Math.random(),
this.currentAnim=this.anims.idle),this.parent(),this.pos.x>ig.system.width?this.out():this.pos.y>ig.system.height?this.out():this.pos.x+this.size.x<-this.size.x&&this.out())
},ready:function(){
this.pointer=ig.game.getEntitiesByType(EntityPointer)[0]
},draw:function(){
this.parent()
}
})
});
ig.baked=!0;

ig.module("game.levels.1").requires("impact.image","game.entities.game-control","game.entities.enemy","game.entities.player").defines(function(){
Level1={
entities:[{
type:"EntityGameControl",x:0,y:0,settings:{
star3:1,star2:3,star1:5
}
},{
type:"EntityEnemy",x:445,y:359.04
},{
type:"EntityPlayer",x:20,y:260
}],layer:[{
name:"bg",width:16,height:12,linkWithCollision:!1,visible:1,tilesetName:"media/graphics/sprites/game/bg.png",repeat:!1,preRender:!0,distance:"1",tilesize:40,foreground:!1,data:[[1,2,3,4,5,6,
7,8,9,10,11,12,13,14,15,16],[17,18,19,20,21,22,23,24,25,26,27,28,29,30,31,32],[33,34,35,36,37,38,39,40,41,42,43,44,45,46,47,48],[49,50,51,52,53,54,55,56,57,58,59,60,61,62,63,64],[65,66,67,68,69,70,71,72,73,74,75,76,77,78,79,80],[81,82,83,84,85,86,87,88,89,90,91,92,93,94,95,96],[97,98,99,100,101,102,103,104,105,106,107,108,109,110,111,112],[113,114,115,116,117,118,119,120,121,122,123,124,125,126,127,128],[129,130,131,132,133,134,135,136,137,138,139,140,141,142,143,144],[145,146,147,148,149,150,151,
152,153,154,155,156,157,158,159,160],[161,162,163,164,165,166,167,168,169,170,171,172,173,174,175,176],[177,178,179,180,181,182,183,184,185,186,187,188,189,190,191,192]]
},{
name:"collision",width:32,height:24,linkWithCollision:!1,visible:1,tilesetName:"",repeat:!1,preRender:!1,distance:1,tilesize:20,foreground:!1,data:[[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,
0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,
0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[1,1,1,1,1,1,1,1,1,1,1,1,1,1,24,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,10,1],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,24,0,0,0,0,0,0,0,0,0,0,0,0,0,
0,21,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,24,0,0,0,0,0,0,0,0,0,0,0,0,2,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,25,26,0,0,0,0,0,0,0,0,3,4,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,27,28,29,0,0,5,6,7,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,1,1,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0]]
},{
name:"fg",width:32,height:24,linkWithCollision:!1,visible:1,tilesetName:"media/graphics/sprites/blocker/tileset-small.png",
repeat:!1,preRender:!0,distance:"1",tilesize:20,foreground:!1,data:[[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,
0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,
0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[12,12,12,12,12,12,12,12,12,12,12,12,12,12,164,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,10,12],[1,1,1,1,1,1,1,1,1,1,1,1,1,1,34,164,0,0,0,0,0,0,0,0,0,0,0,0,0,0,21,1],[1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,34,164,0,0,0,0,0,0,0,0,0,0,0,0,163,23,1],[1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,34,25,26,0,0,0,0,0,0,0,0,3,4,23,1,1],[1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,162,27,28,29,0,0,5,6,7,161,1,1,1,1],[1,1,1,1,1,
1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,156,12,12,155,1,1,1,1,1,1,1],[1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1],[1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1]]
}]
};
Level1Resources=[new ig.Image("media/graphics/sprites/game/bg.png"),new ig.Image("media/graphics/sprites/blocker/tileset-small.png")]
});
ig.baked=!0;

ig.module("game.levels.2").requires("impact.image","game.entities.game-control","game.entities.enemy","game.entities.player").defines(function(){
Level2={
entities:[{
type:"EntityGameControl",x:0,y:0,settings:{
star3:2,star2:5,star1:9
}
},{
type:"EntityEnemy",x:282.08,y:354.48
},{
type:"EntityEnemy",x:482.08,y:354.48
},{
type:"EntityPlayer",x:4,y:360
}],layer:[{
name:"bg",width:16,height:12,linkWithCollision:!1,visible:1,tilesetName:"media/graphics/sprites/game/bg.png",repeat:!1,preRender:!0,distance:"1",tilesize:40,
foreground:!1,data:[[1,2,3,4,5,6,7,8,9,10,11,12,13,14,15,16],[17,18,19,20,21,22,23,24,25,26,27,28,29,30,31,32],[33,34,35,36,37,38,39,40,41,42,43,44,45,46,47,48],[49,50,51,52,53,54,55,56,57,58,59,60,61,62,63,64],[65,66,67,68,69,70,71,72,73,74,75,76,77,78,79,80],[81,82,83,84,85,86,87,88,89,90,91,92,93,94,95,96],[97,98,99,100,101,102,103,104,105,106,107,108,109,110,111,112],[113,114,115,116,117,118,119,120,121,122,123,124,125,126,127,128],[129,130,131,132,133,134,135,136,137,138,139,140,141,142,143,
144],[145,146,147,148,149,150,151,152,153,154,155,156,157,158,159,160],[161,162,163,164,165,166,167,168,169,170,171,172,173,174,175,176],[177,178,179,180,181,182,183,184,185,186,187,188,189,190,191,192]]
},{
name:"collision",width:32,height:24,linkWithCollision:!1,visible:1,tilesetName:"",repeat:!1,preRender:!1,distance:1,tilesize:20,foreground:!1,data:[[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,
0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,5],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,
0,0,0,2,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,10,0,0],[0,0,0,0,0,0,0,0,2,1,24,0,0,0,0,0,0,0,0,2,24,0,0,0,0,0,0,0,0,21,0,0],[0,0,0,0,0,0,0,32,0,0,0,33,0,0,0,0,0,0,32,1,1,33,0,0,0,0,0,0,32,0,0,0],[0,0,0,0,0,0,0,43,0,0,0,44,0,0,0,0,0,0,43,0,0,44,0,0,0,0,0,0,43,0,0,0],[0,0,0,0,0,0,0,54,0,0,0,55,0,0,0,0,0,0,54,0,0,55,0,0,0,0,0,0,54,0,0,0],[0,0,0,0,0,0,32,0,0,0,0,0,33,0,0,0,0,32,0,0,0,0,33,0,0,0,0,32,0,0,0,0],[0,0,0,0,0,0,43,0,0,0,0,0,44,0,0,0,0,43,0,0,0,0,44,0,0,0,0,43,0,0,0,0],
[0,0,0,0,0,0,54,0,0,0,0,0,55,0,0,0,0,54,0,0,0,0,55,0,0,0,0,54,0,0,0,0],[0,0,0,0,0,10,0,0,0,0,0,0,0,33,0,0,32,0,0,0,0,0,0,33,0,0,32,0,0,0,0,0],[0,0,0,0,0,21,0,0,0,0,0,0,0,44,0,0,43,0,0,0,0,0,0,44,0,0,43,0,0,0,0,0],[0,0,0,0,2,0,0,0,0,0,0,0,0,55,0,0,54,0,0,0,0,0,0,55,0,0,54,0,0,0,0,0],[1,1,1,1,0,0,0,0,0,0,0,0,0,0,1,1,0,0,0,0,0,0,0,0,1,1,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0]]
},{
name:"fg",width:32,
height:24,linkWithCollision:!1,visible:1,tilesetName:"media/graphics/sprites/blocker/tileset-small.png",repeat:!1,preRender:!0,distance:"1",tilesize:20,foreground:!1,data:[[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],
[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,3],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,163,161],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,10,159,1],[0,0,0,0,0,0,0,0,163,12,164,0,0,0,0,0,0,0,0,163,164,0,0,0,0,0,0,0,0,21,1,1],[0,0,0,0,0,0,0,32,157,
1,158,33,0,0,0,0,0,0,32,157,158,33,0,0,0,0,0,0,32,157,1,1],[0,0,0,0,0,0,0,43,1,1,1,44,0,0,0,0,0,0,43,1,1,44,0,0,0,0,0,0,43,1,1,1],[0,0,0,0,0,0,0,54,1,1,1,55,0,0,0,0,0,0,54,1,1,55,0,0,0,0,0,0,54,1,1,1],[0,0,0,0,0,0,32,157,1,1,1,158,33,0,0,0,0,32,157,1,1,158,33,0,0,0,0,32,157,1,1,1],[0,0,0,0,0,0,43,1,1,1,1,1,44,0,0,0,0,43,1,1,1,1,44,0,0,0,0,43,1,1,1,1],[0,0,0,0,0,0,54,1,1,1,1,1,55,0,0,0,0,54,1,1,1,1,55,0,0,0,0,54,1,1,1,1],[0,0,0,0,0,10,159,1,1,1,1,1,158,33,0,0,32,157,1,1,1,1,158,33,0,0,32,157,1,1,1,
1],[0,0,0,0,0,21,1,1,1,1,1,1,1,44,0,0,43,1,1,1,1,1,1,44,0,0,43,1,1,1,1,1],[0,0,0,0,163,23,1,1,1,1,1,1,1,55,0,0,54,1,1,1,1,1,1,55,0,0,54,1,1,1,1,1],[12,12,12,12,23,1,1,1,1,1,1,1,1,34,12,12,23,1,1,1,1,1,1,34,12,12,23,1,1,1,1,1],[1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1],[1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1]]
}]
};
Level2Resources=[new ig.Image("media/graphics/sprites/game/bg.png"),new ig.Image("media/graphics/sprites/blocker/tileset-small.png")]
});

ig.baked=!0;

ig.module("game.levels.3").requires("impact.image","game.entities.game-control","game.entities.enemy","game.entities.player").defines(function(){
Level3={
entities:[{
type:"EntityGameControl",x:0,y:0,settings:{
star3:3,star2:8,star1:12
}
},{
type:"EntityEnemy",x:269,y:261.76
},{
type:"EntityEnemy",x:541,y:61.76
},{
type:"EntityEnemy",x:409,y:161.76
},{
type:"EntityPlayer",x:4,y:360
}],layer:[{
name:"bg",width:16,height:12,linkWithCollision:!1,visible:1,tilesetName:"media/graphics/sprites/game/bg.png",repeat:!1,
preRender:!0,distance:"1",tilesize:40,foreground:!1,data:[[1,2,3,4,5,6,7,8,9,10,11,12,13,14,15,16],[17,18,19,20,21,22,23,24,25,26,27,28,29,30,31,32],[33,34,35,36,37,38,39,40,41,42,43,44,45,46,47,48],[49,50,51,52,53,54,55,56,57,58,59,60,61,62,63,64],[65,66,67,68,69,70,71,72,73,74,75,76,77,78,79,80],[81,82,83,84,85,86,87,88,89,90,91,92,93,94,95,96],[97,98,99,100,101,102,103,104,105,106,107,108,109,110,111,112],[113,114,115,116,117,118,119,120,121,122,123,124,125,126,127,128],[129,130,131,132,133,134,
135,136,137,138,139,140,141,142,143,144],[145,146,147,148,149,150,151,152,153,154,155,156,157,158,159,160],[161,162,163,164,165,166,167,168,169,170,171,172,173,174,175,176],[177,178,179,180,181,182,183,184,185,186,187,188,189,190,191,192]]
},{
name:"collision",width:32,height:24,linkWithCollision:!1,visible:1,tilesetName:"",repeat:!1,preRender:!1,distance:1,tilesize:20,foreground:!1,data:[[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,
0,0,0,0,0,0,0,0,0,2],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,32,1],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,43,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,54,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,2,1,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,2,1,1,1,1,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,32,1,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,43,0,0,0,0,0,0,0],[0,0,0,0,0,0,
0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,54,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,2,1,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,2,1,1,1,1,1,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,32,1,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,43,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,54,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,2,1,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,2,1,1,1,1,1,0,0,0,0,0,0,0,
0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,32,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,43,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,54,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,2,1,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[1,1,1,1,1,1,1,1,1,1,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0]]
},{
name:"fg",width:32,
height:24,linkWithCollision:!1,visible:1,tilesetName:"media/graphics/sprites/blocker/tileset-small.png",repeat:!1,preRender:!0,distance:"1",tilesize:20,foreground:!1,data:[[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,163],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,32,159],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,43,1],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,
0,54,1],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,163,23,1],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,2,12,12,12,23,1,59],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,32,157,1,59,47,47,47,35],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,43,1,59,35,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,54,1,31,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,163,23,1,42,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,163,12,12,12,12,23,1,169,53,0,0,0,0,
0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,32,157,1,59,47,47,47,47,35,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,43,1,59,35,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,54,1,31,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,163,23,1,42,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,163,12,12,12,12,23,1,169,53,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,32,157,1,59,47,47,47,47,35,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,43,1,59,175,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,
0,0],[0,0,0,0,0,0,0,0,0,0,54,1,31,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,163,23,1,42,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[12,12,12,12,12,12,12,12,12,23,1,169,53,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[1,1,1,1,1,1,1,1,1,1,59,35,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[1,1,1,1,1,1,1,1,1,46,35,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0]]
}]
};
Level3Resources=[new ig.Image("media/graphics/sprites/game/bg.png"),new ig.Image("media/graphics/sprites/blocker/tileset-small.png")]
});

ig.baked=!0;

ig.module("game.levels.4").requires("impact.image","game.entities.game-control","game.entities.obs-box","game.entities.enemy","game.entities.player").defines(function(){
Level4={
entities:[{
type:"EntityGameControl",x:0,y:0,settings:{
star3:2,star2:5,star1:9
}
},{
type:"EntityObsBox",x:272,y:199
},{
type:"EntityObsBox",x:272,y:158
},{
type:"EntityObsBox",x:272,y:118
},{
type:"EntityEnemy",x:473,y:319.04
},{
type:"EntityPlayer",x:8,y:300
}],layer:[{
name:"bg",width:16,height:12,linkWithCollision:!1,visible:1,tilesetName:"media/graphics/sprites/game/bg.png",
repeat:!1,preRender:!0,distance:"1",tilesize:40,foreground:!1,data:[[1,2,3,4,5,6,7,8,9,10,11,12,13,14,15,16],[17,18,19,20,21,22,23,24,25,26,27,28,29,30,31,32],[33,34,35,36,37,38,39,40,41,42,43,44,45,46,47,48],[49,50,51,52,53,54,55,56,57,58,59,60,61,62,63,64],[65,66,67,68,69,70,71,72,73,74,75,76,77,78,79,80],[81,82,83,84,85,86,87,88,89,90,91,92,93,94,95,96],[97,98,99,100,101,102,103,104,105,106,107,108,109,110,111,112],[113,114,115,116,117,118,119,120,121,122,123,124,125,126,127,128],[129,130,131,
132,133,134,135,136,137,138,139,140,141,142,143,144],[145,146,147,148,149,150,151,152,153,154,155,156,157,158,159,160],[161,162,163,164,165,166,167,168,169,170,171,172,173,174,175,176],[177,178,179,180,181,182,183,184,185,186,187,188,189,190,191,192]]
},{
name:"collision",width:32,height:24,linkWithCollision:!1,visible:1,tilesetName:"",repeat:!1,preRender:!1,distance:1,tilesize:20,foreground:!1,data:[[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,
0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,3,4,1,1,27,28,29,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,3,4,0,0,0,0,0,0,0,27,28],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,10,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,21,0,0,0,0,0,1,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,1,0,0,38,39,40,0,14,15,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,13,36,37,0,0,0,0,0,
0,13,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,30,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,41,0],[0,0,0,0,0,0,0,0,0,0,10,25,26,0,0,0,3,4,24,0,0,0,0,0,0,0,0,0,0,0,52,0],[0,0,0,0,0,0,0,0,0,0,21,0,0,1,1,1,0,0,0,33,0,0,0,0,0,0,0,0,0,0,0,1],[0,0,0,0,0,0,0,0,0,10,0,0,0,0,0,0,0,0,0,44,0,0,0,0,0,0,0,0,0,0,0,1],[0,0,0,0,0,0,0,0,0,21,0,0,0,0,0,0,0,0,0,55,0,0,0,0,0,0,0,0,0,0,32,0],[0,0,0,0,0,0,0,0,10,0,0,0,0,0,0,0,0,0,0,0,33,0,0,0,0,0,0,0,0,0,43,0],[0,0,0,0,0,0,
0,0,21,0,0,0,0,0,0,0,0,0,0,0,44,0,0,0,0,0,0,0,0,0,54,0],[0,0,0,0,0,0,0,2,0,0,0,0,0,0,0,0,0,0,0,0,55,0,0,0,0,0,0,0,0,2,0,0],[1,1,1,1,1,1,1,0,0,0,0,0,0,0,0,0,0,0,0,0,0,25,26,0,0,0,5,6,7,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,1,1,1,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,
0,0,0,0,0,0,0,0,0]]
},{
name:"fg",width:32,height:24,linkWithCollision:!1,visible:1,tilesetName:"media/graphics/sprites/blocker/tileset-small.png",repeat:!1,preRender:!0,distance:"1",tilesize:20,foreground:!1,data:[[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,3,4,12,12,27,28,29,0,0],[0,0,0,0,0,0,0,0,0,
0,0,0,0,0,0,0,0,0,0,0,0,3,4,161,1,1,1,1,1,156,27,28],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,10,161,1,1,1,1,1,1,1,1,1,1],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,21,1,1,1,1,167,47,172,1,1,1,1],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,48,1,173,38,39,40,0,14,15,58,1,1],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,174,36,37,0,0,0,0,0,0,174,58,1],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,30,1],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,41,1],[0,0,0,0,0,0,0,0,0,0,10,25,
26,0,0,0,3,4,164,0,0,0,0,0,0,0,0,0,0,0,52,168],[0,0,0,0,0,0,0,0,0,0,21,1,162,12,12,12,161,1,160,33,0,0,0,0,0,0,0,0,0,0,0,48],[0,0,0,0,0,0,0,0,0,10,159,1,1,1,1,1,1,1,1,44,0,0,0,0,0,0,0,0,0,0,0,48],[0,0,0,0,0,0,0,0,0,21,1,1,1,1,1,1,1,1,1,55,0,0,0,0,0,0,0,0,0,0,32,157],[0,0,0,0,0,0,0,0,10,159,1,1,1,1,1,1,1,1,1,158,33,0,0,0,0,0,0,0,0,0,43,1],[0,0,0,0,0,0,0,0,21,1,1,1,1,1,1,1,1,1,1,1,44,0,0,0,0,0,0,0,0,0,54,1],[0,0,0,0,0,0,0,163,23,1,1,1,1,1,1,1,1,1,1,1,55,0,0,0,0,0,0,0,0,163,23,1],[12,12,12,12,12,12,
12,23,1,1,1,1,1,1,1,1,1,1,1,1,34,25,26,0,0,0,5,6,7,23,1,1],[1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,162,12,12,12,155,1,1,1,1,1],[1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1],[1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1],[1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1],[1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1]]
}]
};
Level4Resources=[new ig.Image("media/graphics/sprites/game/bg.png"),new ig.Image("media/graphics/sprites/blocker/tileset-small.png")]
});

ig.baked=!0;

ig.module("game.levels.5").requires("impact.image","game.entities.game-control","game.entities.obs-box","game.entities.enemy","game.entities.player").defines(function(){
Level5={
entities:[{
type:"EntityGameControl",x:0,y:0,settings:{
star3:5,star2:10,star1:15
}
},{
type:"EntityObsBox",x:188,y:260,settings:{
mass:0.5,density:0.5
}
},{
type:"EntityObsBox",x:188,y:140,settings:{
mass:0.5,density:0.5
}
},{
type:"EntityObsBox",x:188,y:180,settings:{
mass:0.5,density:0.5
}
},{
type:"EntityObsBox",x:188,y:220,settings:{
mass:0.5,
density:0.5
}
},{
type:"EntityEnemy",x:373,y:161.76
},{
type:"EntityObsBox",x:188,y:60,settings:{
mass:0.5,density:0.5
}
},{
type:"EntityObsBox",x:188,y:20,settings:{
mass:0.5,density:0.5
}
},{
type:"EntityEnemy",x:553,y:41.76
},{
type:"EntityObsBox",x:188,y:100,settings:{
mass:0.5,density:0.5
}
},{
type:"EntityPlayer",x:12,y:200
}],layer:[{
name:"bg",width:16,height:12,linkWithCollision:!1,visible:1,tilesetName:"media/graphics/sprites/game/bg.png",repeat:!1,preRender:!0,distance:"1",tilesize:40,foreground:!1,data:[[1,
2,3,4,5,6,7,8,9,10,11,12,13,14,15,16],[17,18,19,20,21,22,23,24,25,26,27,28,29,30,31,32],[33,34,35,36,37,38,39,40,41,42,43,44,45,46,47,48],[49,50,51,52,53,54,55,56,57,58,59,60,61,62,63,64],[65,66,67,68,69,70,71,72,73,74,75,76,77,78,79,80],[81,82,83,84,85,86,87,88,89,90,91,92,93,94,95,96],[97,98,99,100,101,102,103,104,105,106,107,108,109,110,111,112],[113,114,115,116,117,118,119,120,121,122,123,124,125,126,127,128],[129,130,131,132,133,134,135,136,137,138,139,140,141,142,143,144],[145,146,147,148,149,
150,151,152,153,154,155,156,157,158,159,160],[161,162,163,164,165,166,167,168,169,170,171,172,173,174,175,176],[177,178,179,180,181,182,183,184,185,186,187,188,189,190,191,192]]
},{
name:"collision",width:32,height:24,linkWithCollision:!1,visible:1,tilesetName:"",repeat:!1,preRender:!1,distance:1,tilesize:20,foreground:!1,data:[[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,
0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,2,1,1,1,24,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,1,0,0,0,1,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,1,0,0,0,1,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,1,0,0,0,1,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,1,0,0,0,1,0],[0,0,0,0,0,0,
0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,1,0,0,0,1,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,2,1,1,1,24,0,0,0,0,1,0,0,0,1,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,1,0,0,0,1,0,0,0,0,1,0,0,0,1,0],[1,1,1,1,24,0,0,0,0,0,0,0,0,0,0,0,0,1,0,0,0,1,0,0,0,0,1,0,0,0,1,0],[0,0,0,0,1,0,0,0,0,0,0,0,0,0,0,0,0,1,0,0,0,1,0,0,0,0,1,0,0,0,1,0],[0,0,0,0,1,0,0,0,2,1,1,1,24,0,0,0,0,1,0,0,0,1,0,0,0,0,1,0,0,0,1,0],[0,0,0,0,1,0,0,0,1,0,0,0,1,0,0,0,0,1,0,0,0,1,0,0,0,0,1,0,0,0,1,0],[0,0,0,0,1,0,0,0,1,0,0,0,1,0,0,0,0,1,0,0,0,1,0,0,
0,0,1,0,0,0,1,0],[0,0,0,0,1,0,0,0,1,0,0,0,1,0,0,0,0,1,0,0,0,1,0,0,0,0,1,0,0,0,1,0],[0,0,0,0,1,0,0,0,1,0,0,0,1,0,0,0,0,1,0,0,0,1,0,0,0,0,1,0,0,0,1,0],[0,0,0,0,1,0,0,0,1,0,0,0,1,0,0,0,0,1,0,0,0,1,0,0,0,0,1,0,0,0,1,0],[0,0,0,0,1,0,0,0,1,0,0,0,1,0,0,0,0,1,0,0,0,1,0,0,0,0,1,0,0,0,1,0],[0,0,0,0,1,0,0,0,1,0,0,0,1,0,0,0,0,1,0,0,0,1,0,0,0,0,1,0,0,0,1,0],[0,0,0,0,1,0,0,0,1,0,0,0,1,0,0,0,0,1,0,0,0,1,0,0,0,0,1,0,0,0,1,0]]
},{
name:"fg",width:32,height:24,linkWithCollision:!1,visible:1,tilesetName:"media/graphics/sprites/blocker/tileset-small.png",
repeat:!1,preRender:!0,distance:"1",tilesize:20,foreground:!1,data:[[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,2,12,12,12,24,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,
0,0,0,0,0,0,0,0,0,0,48,1,1,1,49,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,48,1,1,1,49,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,48,1,1,1,49,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,48,1,1,1,49,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,48,1,1,1,49,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,2,12,12,12,24,0,0,0,0,48,1,1,1,49,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,48,1,1,1,49,0,0,0,0,48,1,1,1,49,0],[12,12,12,12,24,0,0,0,0,0,0,0,0,0,0,0,0,48,1,1,1,49,
0,0,0,0,48,1,1,1,49,0],[1,1,1,1,49,0,0,0,0,0,0,0,0,0,0,0,0,48,1,1,1,49,0,0,0,0,48,1,1,1,49,0],[1,1,1,1,49,0,0,0,2,12,12,12,24,0,0,0,0,48,1,1,1,49,0,0,0,0,48,1,1,1,49,0],[1,1,1,1,49,0,0,0,48,1,1,1,49,0,0,0,0,48,1,1,1,49,0,0,0,0,48,1,1,1,49,0],[1,1,1,1,49,0,0,0,48,1,1,1,49,0,0,0,0,48,1,1,1,49,0,0,0,0,48,1,1,1,49,0],[1,1,1,1,49,0,0,0,48,1,1,1,49,0,0,0,0,48,1,1,1,49,0,0,0,0,48,1,1,1,49,0],[1,1,1,1,49,0,0,0,48,1,1,1,49,0,0,0,0,48,1,1,1,49,0,0,0,0,48,1,1,1,49,0],[1,1,1,1,49,0,0,0,48,1,1,1,49,0,0,0,0,48,
1,1,1,49,0,0,0,0,48,1,1,1,49,0],[1,1,1,1,49,0,0,0,48,1,1,1,49,0,0,0,0,48,1,1,1,49,0,0,0,0,48,1,1,1,49,0],[1,1,1,1,49,0,0,0,48,1,1,1,49,0,0,0,0,48,1,1,1,49,0,0,0,0,48,1,1,1,49,0],[1,1,1,1,49,0,0,0,48,1,1,1,49,0,0,0,0,48,1,1,1,49,0,0,0,0,48,1,1,1,49,0]]
}]
};
Level5Resources=[new ig.Image("media/graphics/sprites/game/bg.png"),new ig.Image("media/graphics/sprites/blocker/tileset-small.png")]
});
ig.baked=!0;

ig.module("game.levels.6").requires("impact.image","game.entities.game-control","game.entities.enemy","game.entities.player").defines(function(){
Level6={
entities:[{
type:"EntityGameControl",x:0,y:0,settings:{
star3:4,star2:9,star1:15
}
},{
type:"EntityEnemy",x:517,y:359.04
},{
type:"EntityEnemy",x:357,y:359.04
},{
type:"EntityEnemy",x:197,y:359.04
},{
type:"EntityPlayer",x:8,y:360
}],layer:[{
name:"bg",width:16,height:12,linkWithCollision:!1,visible:1,tilesetName:"media/graphics/sprites/game/bg.png",repeat:!1,
preRender:!0,distance:"1",tilesize:40,foreground:!1,data:[[1,2,3,4,5,6,7,8,9,10,11,12,13,14,15,16],[17,18,19,20,21,22,23,24,25,26,27,28,29,30,31,32],[33,34,35,36,37,38,39,40,41,42,43,44,45,46,47,48],[49,50,51,52,53,54,55,56,57,58,59,60,61,62,63,64],[65,66,67,68,69,70,71,72,73,74,75,76,77,78,79,80],[81,82,83,84,85,86,87,88,89,90,91,92,93,94,95,96],[97,98,99,100,101,102,103,104,105,106,107,108,109,110,111,112],[113,114,115,116,117,118,119,120,121,122,123,124,125,126,127,128],[129,130,131,132,133,134,
135,136,137,138,139,140,141,142,143,144],[145,146,147,148,149,150,151,152,153,154,155,156,157,158,159,160],[161,162,163,164,165,166,167,168,169,170,171,172,173,174,175,176],[177,178,179,180,181,182,183,184,185,186,187,188,189,190,191,192]]
},{
name:"collision",width:32,height:24,linkWithCollision:!1,visible:1,tilesetName:"",repeat:!1,preRender:!1,distance:1,tilesize:20,foreground:!1,data:[[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,
0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,
0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,2,1,24,0,2,1,24,0,2,1,24,0,2,1,24,0,2,1,24,0,2,1,24,0,0],[0,0,0,0,0,0,0,1,0,1,0,1,0,1,0,1,0,1,0,1,0,1,0,1,0,1,0,1,0,1,0,0],[0,0,0,0,0,0,0,1,0,1,0,1,0,1,0,1,0,1,0,1,0,1,0,1,0,1,0,1,0,1,0,0],[0,0,0,0,0,0,0,1,0,1,0,1,0,1,0,1,0,1,0,1,0,1,0,1,0,1,0,1,0,1,0,0],[0,0,0,0,0,0,0,1,0,35,0,13,0,1,0,1,0,35,0,13,0,1,0,1,
0,35,0,13,0,1,0,0],[0,0,0,0,0,0,0,1,31,0,0,0,30,1,0,1,31,0,0,0,30,1,0,1,31,0,0,0,30,1,0,0],[0,0,0,0,0,0,0,1,42,0,0,0,41,1,0,1,42,0,0,0,41,1,0,1,42,0,0,0,41,1,0,0],[0,0,0,0,0,0,0,1,53,0,0,0,52,1,0,1,53,0,0,0,52,1,0,1,53,0,0,0,52,1,0,0],[0,0,0,0,0,0,0,1,24,0,0,0,2,1,0,1,24,0,0,0,2,1,0,1,24,0,0,0,2,1,0,0],[1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0]]
},
{
name:"fg",width:32,height:24,linkWithCollision:!1,visible:1,tilesetName:"media/graphics/sprites/blocker/tileset-small.png",repeat:!1,preRender:!0,distance:"1",tilesize:20,foreground:!1,data:[[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,
0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,
0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,144,0,0,0,0,0,0,0,144,0,0,0,0,0,0,0,144,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,144,0,0,0,0,0,0,0,144,0,0,0,0,0,0,0,144,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,144,0,0,0,0,0,0,0,144,0,0,0,0,0,0,0,144,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,144,144,144,0,0,0,0,0,144,144,144,0,0,0,0,0,144,144,144,0,0,0,0],[0,0,0,0,0,0,0,0,144,144,144,144,144,0,0,0,144,144,144,144,144,0,0,0,144,144,144,144,144,0,0,0],[0,0,0,0,0,0,0,0,144,144,144,144,144,0,0,0,144,144,144,144,
144,0,0,0,144,144,144,144,144,0,0,0],[0,0,0,0,0,0,0,0,144,144,144,144,144,0,0,0,144,144,144,144,144,0,0,0,144,144,144,144,144,0,0,0],[0,0,0,0,0,0,0,0,144,144,144,144,144,0,0,0,144,144,144,144,144,0,0,0,144,144,144,144,144,0,0,0],[12,12,12,12,12,12,12,12,12,12,12,12,12,12,12,12,12,12,12,12,12,12,12,12,12,12,12,12,12,12,12,12],[1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1],[1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1]]
},{
name:"building",width:32,height:24,linkWithCollision:!1,
visible:1,tilesetName:"media/graphics/sprites/blocker/brickset.png",repeat:!1,preRender:!0,distance:"1",tilesize:20,foreground:!1,data:[[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,
0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,2,1,24,0,2,1,24,0,2,1,24,0,2,1,24,0,2,1,24,0,2,1,24,0,0],[0,
0,0,0,0,0,0,1,1,1,0,1,1,1,0,1,1,1,0,1,1,1,0,1,1,1,0,1,1,1,0,0],[0,0,0,0,0,0,0,1,1,1,0,1,1,1,0,1,1,1,0,1,1,1,0,1,1,1,0,1,1,1,0,0],[0,0,0,0,0,0,0,1,1,1,0,1,1,1,0,1,1,1,0,1,1,1,0,1,1,1,0,1,1,1,0,0],[0,0,0,0,0,0,0,1,1,35,0,13,1,1,0,1,1,35,0,13,1,1,0,1,1,35,0,13,1,1,0,0],[0,0,0,0,0,0,0,1,31,0,0,0,30,1,0,1,31,0,0,0,30,1,0,1,31,0,0,0,30,1,0,0],[0,0,0,0,0,0,0,1,42,0,0,0,41,1,0,1,42,0,0,0,41,1,0,1,42,0,0,0,41,1,0,0],[0,0,0,0,0,0,0,1,53,0,0,0,52,1,0,1,53,0,0,0,52,1,0,1,53,0,0,0,52,1,0,0],[0,0,0,0,0,0,0,1,24,
0,0,0,2,1,0,1,24,0,0,0,2,1,0,1,24,0,0,0,2,1,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0]]
}]
};
Level6Resources=[new ig.Image("media/graphics/sprites/game/bg.png"),new ig.Image("media/graphics/sprites/blocker/tileset-small.png"),new ig.Image("media/graphics/sprites/blocker/brickset.png")]
});
ig.baked=!0;

ig.module("game.levels.7").requires("impact.image","game.entities.game-control","game.entities.enemy","game.entities.player").defines(function(){
Level7={
entities:[{
type:"EntityGameControl",x:0,y:0,settings:{
star3:3,star2:8,star1:12
}
},{
type:"EntityEnemy",x:275,y:359.04
},{
type:"EntityEnemy",x:555,y:359.04
},{
type:"EntityEnemy",x:415,y:359.04
},{
type:"EntityPlayer",x:4,y:359
}],layer:[{
name:"bg",width:16,height:12,linkWithCollision:!1,visible:1,tilesetName:"media/graphics/sprites/game/bg.png",repeat:!1,
preRender:!0,distance:"1",tilesize:40,foreground:!1,data:[[1,2,3,4,5,6,7,8,9,10,11,12,13,14,15,16],[17,18,19,20,21,22,23,24,25,26,27,28,29,30,31,32],[33,34,35,36,37,38,39,40,41,42,43,44,45,46,47,48],[49,50,51,52,53,54,55,56,57,58,59,60,61,62,63,64],[65,66,67,68,69,70,71,72,73,74,75,76,77,78,79,80],[81,82,83,84,85,86,87,88,89,90,91,92,93,94,95,96],[97,98,99,100,101,102,103,104,105,106,107,108,109,110,111,112],[113,114,115,116,117,118,119,120,121,122,123,124,125,126,127,128],[129,130,131,132,133,134,
135,136,137,138,139,140,141,142,143,144],[145,146,147,148,149,150,151,152,153,154,155,156,157,158,159,160],[161,162,163,164,165,166,167,168,169,170,171,172,173,174,175,176],[177,178,179,180,181,182,183,184,185,186,187,188,189,190,191,192]]
},{
name:"collision",width:32,height:24,linkWithCollision:!1,visible:1,tilesetName:"",repeat:!1,preRender:!1,distance:1,tilesize:20,foreground:!1,data:[[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,
0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,2,1,1,1,1,24,0,2,1,1,1,1,24,0,2,1,1,1,1,24,0,2,1,1],[0,0,0,0,0,0,0,0,13,1,1,1,1,35,0,13,1,1,1,1,35,0,13,1,1,1,1,35,0,13,1,1],[0,0,0,0,0,0,0,0,0,0,1,1,0,0,0,0,0,1,1,0,0,0,0,0,1,1,0,0,0,0,0,1],[0,0,0,0,
0,0,0,0,0,0,1,1,0,0,0,0,0,1,1,0,0,0,0,0,1,1,0,0,0,0,0,1],[0,0,0,0,0,0,0,0,0,0,1,1,0,0,0,0,0,1,1,0,0,0,0,0,1,1,0,0,0,0,0,1],[0,0,0,0,0,0,0,0,0,0,1,1,0,0,0,0,0,1,1,0,0,0,0,0,1,1,0,0,0,0,0,1],[0,0,0,0,0,0,0,0,0,0,1,1,0,0,0,0,0,1,1,0,0,0,0,0,1,1,0,0,0,0,0,1],[0,0,0,0,0,0,0,0,0,0,1,1,0,0,0,0,0,1,1,0,0,0,0,0,1,1,0,0,0,0,0,1],[0,0,0,0,0,0,0,0,0,0,1,1,0,0,0,0,0,1,1,0,0,0,0,0,1,1,0,0,0,0,0,1],[0,0,0,0,0,0,0,0,0,0,1,1,0,0,0,0,0,1,1,0,0,0,0,0,1,1,0,0,0,0,0,1],[0,0,0,0,0,0,0,0,0,0,1,1,0,0,0,0,0,1,1,0,0,0,0,0,
1,1,0,0,0,0,0,1],[0,0,0,0,0,0,0,0,0,0,1,1,0,0,0,0,0,1,1,0,0,0,0,0,1,1,0,0,0,0,0,1],[0,0,0,0,0,0,0,0,0,0,1,1,0,0,0,0,0,1,1,0,0,0,0,0,1,1,0,0,0,0,0,1],[0,0,0,0,0,0,0,0,0,0,1,1,0,0,0,0,0,1,1,0,0,0,0,0,1,1,0,0,0,0,0,1],[0,0,0,0,0,0,0,0,0,0,1,1,0,0,0,0,0,1,1,0,0,0,0,0,1,1,0,0,0,0,0,1],[1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0]]
},{
name:"fg",width:32,
height:24,linkWithCollision:!1,visible:1,tilesetName:"media/graphics/sprites/blocker/tileset-small.png",repeat:!1,preRender:!0,distance:"1",tilesize:20,foreground:!1,data:[[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],
[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,144,144,144,0,0,0,0,144,144,144,0,0,0,0,144,144,144,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,144,144,144,144,144,0,0,144,144,144,144,144,0,0,144,144,144,144,144,0],[0,0,0,0,0,0,0,0,0,0,0,0,144,144,144,144,144,0,0,144,144,144,144,144,0,0,144,144,144,144,144,0],[0,0,0,0,0,0,0,0,0,0,0,0,144,144,144,144,144,0,0,144,144,144,144,144,0,0,144,144,144,144,144,
0],[0,0,0,0,0,0,0,0,0,0,0,0,144,144,144,144,144,0,0,144,144,144,144,144,0,0,144,144,144,144,144,0],[0,0,0,0,0,0,0,0,0,0,0,0,144,144,144,144,144,0,0,144,144,144,144,144,0,0,144,144,144,144,144,0],[0,0,0,0,0,0,0,0,0,0,0,0,144,144,144,144,144,0,0,144,144,144,144,144,0,0,144,144,144,144,144,0],[0,0,0,0,0,0,0,0,0,0,0,0,144,144,144,144,144,0,0,144,144,144,144,144,0,0,144,144,144,144,144,0],[0,0,0,0,0,0,0,0,0,0,0,0,144,144,144,144,144,0,0,144,144,144,144,144,0,0,144,144,144,144,144,0],[0,0,0,0,0,0,0,0,0,
0,0,0,144,144,144,144,144,0,0,144,144,144,144,144,0,0,144,144,144,144,144,0],[0,0,0,0,0,0,0,0,0,0,0,0,144,144,144,144,144,0,0,144,144,144,144,144,0,0,144,144,144,144,144,0],[0,0,0,0,0,0,0,0,0,0,0,0,144,144,144,144,144,0,0,144,144,144,144,144,0,0,144,144,144,144,144,0],[0,0,0,0,0,0,0,0,0,0,0,0,144,144,144,144,144,0,0,144,144,144,144,144,0,0,144,144,144,144,144,0],[0,0,0,0,0,0,0,0,0,0,0,0,144,144,144,144,144,0,0,144,144,144,144,144,0,0,144,144,144,144,144,0],[12,12,12,12,12,12,12,12,12,12,12,12,12,
12,12,12,12,12,12,12,12,12,12,12,12,12,12,12,12,12,12,12],[1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1],[1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1]]
},{
name:"building",width:32,height:24,linkWithCollision:!1,visible:1,tilesetName:"media/graphics/sprites/blocker/brickset.png",repeat:!1,preRender:!0,distance:"1",tilesize:20,foreground:!1,data:[[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,
0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,2,1,1,1,1,24,0,2,1,1,1,1,24,0,2,1,1,1,1,24,0,2,1,1],[0,0,0,0,0,0,0,0,13,1,1,1,1,35,0,13,1,1,1,1,35,0,13,1,1,1,1,35,0,13,1,1],[0,0,0,0,0,0,0,0,0,0,1,1,0,0,0,0,0,1,1,0,0,0,0,0,1,1,0,0,0,0,0,1],[0,0,0,0,0,0,0,
0,0,0,1,1,0,0,0,0,0,1,1,0,0,0,0,0,1,1,0,0,0,0,0,1],[0,0,0,0,0,0,0,0,0,0,1,1,0,0,0,0,0,1,1,0,0,0,0,0,1,1,0,0,0,0,0,1],[0,0,0,0,0,0,0,0,0,0,1,1,0,0,0,0,0,1,1,0,0,0,0,0,1,1,0,0,0,0,0,1],[0,0,0,0,0,0,0,0,0,0,1,1,0,0,0,0,0,1,1,0,0,0,0,0,1,1,0,0,0,0,0,1],[0,0,0,0,0,0,0,0,0,0,1,1,0,0,0,0,0,1,1,0,0,0,0,0,1,1,0,0,0,0,0,1],[0,0,0,0,0,0,0,0,0,0,1,1,0,0,0,0,0,1,1,0,0,0,0,0,1,1,0,0,0,0,0,1],[0,0,0,0,0,0,0,0,0,0,1,1,0,0,0,0,0,1,1,0,0,0,0,0,1,1,0,0,0,0,0,1],[0,0,0,0,0,0,0,0,0,0,1,1,0,0,0,0,0,1,1,0,0,0,0,0,1,1,0,
0,0,0,0,1],[0,0,0,0,0,0,0,0,0,0,1,1,0,0,0,0,0,1,1,0,0,0,0,0,1,1,0,0,0,0,0,1],[0,0,0,0,0,0,0,0,0,0,1,1,0,0,0,0,0,1,1,0,0,0,0,0,1,1,0,0,0,0,0,1],[0,0,0,0,0,0,0,0,0,0,1,1,0,0,0,0,0,1,1,0,0,0,0,0,1,1,0,0,0,0,0,1],[0,0,0,0,0,0,0,0,0,0,1,1,0,0,0,0,0,1,1,0,0,0,0,0,1,1,0,0,0,0,0,1],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0]]
}]
};
Level7Resources=[new ig.Image("media/graphics/sprites/game/bg.png"),
new ig.Image("media/graphics/sprites/blocker/tileset-small.png"),new ig.Image("media/graphics/sprites/blocker/brickset.png")]
});
ig.baked=!0;

ig.module("game.levels.8").requires("impact.image","game.entities.game-control","game.entities.enemy","game.entities.player").defines(function(){
Level8={
entities:[{
type:"EntityGameControl",x:0,y:0,settings:{
star3:5,star2:12,star1:18
}
},{
type:"EntityEnemy",x:557,y:161.76
},{
type:"EntityEnemy",x:417,y:261.76
},{
type:"EntityEnemy",x:277,y:361.76
},{
type:"EntityPlayer",x:16,y:360
}],layer:[{
name:"bg",width:16,height:12,linkWithCollision:!1,visible:1,tilesetName:"media/graphics/sprites/game/bg.png",repeat:!1,
preRender:!0,distance:"1",tilesize:40,foreground:!1,data:[[1,2,3,4,5,6,7,8,9,10,11,12,13,14,15,16],[17,18,19,20,21,22,23,24,25,26,27,28,29,30,31,32],[33,34,35,36,37,38,39,40,41,42,43,44,45,46,47,48],[49,50,51,52,53,54,55,56,57,58,59,60,61,62,63,64],[65,66,67,68,69,70,71,72,73,74,75,76,77,78,79,80],[81,82,83,84,85,86,87,88,89,90,91,92,93,94,95,96],[97,98,99,100,101,102,103,104,105,106,107,108,109,110,111,112],[113,114,115,116,117,118,119,120,121,122,123,124,125,126,127,128],[129,130,131,132,133,134,
135,136,137,138,139,140,141,142,143,144],[145,146,147,148,149,150,151,152,153,154,155,156,157,158,159,160],[161,162,163,164,165,166,167,168,169,170,171,172,173,174,175,176],[177,178,179,180,181,182,183,184,185,186,187,188,189,190,191,192]]
},{
name:"collision",width:32,height:24,linkWithCollision:!1,visible:1,tilesetName:"",repeat:!1,preRender:!1,distance:1,tilesize:20,foreground:!1,data:[[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,10],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,
0,0,0,0,0,0,0,0,0,21],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,2,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,2,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,3,4,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,13,1,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,2,24,0,0,13,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,2,0,31,0,0,0,30,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,3,4,0,0,42,0,0,0,41,0],[0,0,0,0,0,
0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,3,4,0,0,0,0,53,0,0,0,52,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,13,1,0,0,0,0,24,0,0,0,2,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,2,24,0,0,13,0,0,0,1,1,1,1,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,2,0,31,0,0,0,30,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,3,4,0,0,42,0,0,0,41,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,3,4,0,0,0,0,53,0,0,0,52,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,13,1,0,0,0,0,24,0,0,0,2,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,2,24,0,0,13,0,
0,0,0,1,1,1,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,2,0,31,0,0,0,30,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,2,0,0,42,0,0,0,41,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,2,0,0,0,53,0,0,0,52,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,2,0,0,0,0,24,0,0,0,2,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[1,1,1,1,1,1,1,0,0,0,0,0,0,1,1,1,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0]]
},
{
name:"fg",width:32,height:24,linkWithCollision:!1,visible:1,tilesetName:"media/graphics/sprites/blocker/tileset-small.png",repeat:!1,preRender:!0,distance:"1",tilesize:20,foreground:!1,data:[[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,10],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,21],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,163,23],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,163,23,1],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,
0,0,0,0,0,0,0,0,0,3,4,23,1,1],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,13,47,58,1,1],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,163,24,0,0,13,58,1],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,163,23,31,0,0,0,30,1],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,3,4,23,1,42,0,0,0,41,1],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,3,4,161,1,1,169,53,0,0,0,52,168],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,13,47,58,1,1,34,164,0,0,0,163,23],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,163,24,
0,0,13,58,1,1,34,12,12,12,23,59],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,163,23,31,0,0,0,30,1,1,1,1,1,1,173,175],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,3,4,23,1,42,0,0,0,41,1,1,1,1,46,36,37,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,3,4,161,1,1,169,53,0,0,0,52,168,1,1,59,175,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,13,47,58,1,1,34,164,0,0,0,163,23,1,59,175,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,163,24,0,0,13,58,1,1,34,12,12,12,23,1,173,175,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,163,23,31,0,0,0,30,1,1,1,1,1,1,46,36,37,0,0,0,0,0,0],[0,0,0,0,0,0,
0,0,0,163,23,1,42,0,0,0,41,1,1,1,1,1,46,175,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,163,23,1,169,53,0,0,0,52,168,1,1,1,46,175,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,163,23,1,1,34,164,0,0,0,163,23,1,1,46,175,0,0,0,0,0,0,0,0,0,0],[12,12,12,12,12,12,12,23,1,1,1,1,34,12,12,12,23,1,46,36,37,0,0,0,0,0,0,0,0,0,0,0],[1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,46,175,0,0,0,0,0,0,0,0,0,0,0,0,0],[1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,46,175,0,0,0,0,0,0,0,0,0,0,0,0,0,0]]
}]
};
Level8Resources=[new ig.Image("media/graphics/sprites/game/bg.png"),
new ig.Image("media/graphics/sprites/blocker/tileset-small.png")]
});
ig.baked=!0;

ig.module("game.entities.obs-ball").requires("game.entities.plain-box2d","impact.entity-pool").defines(function(){
EntityObsBall=EntityPlainBox2d.extend({
gravityFactor:0,type:ig.Entity.TYPE.B,checkAgainst:ig.Entity.TYPE.B,zIndex:1E3,sc:2,size:{
x:20,y:20
},oriPos:{
x:20,y:20
},gamePaused:!1,scX:1,scY:1,box2dType:1,dynamicType:0,density:0.8,friction:0.3,restitution:0.1,mass:0.8,INERTIA:3.8E-4,ANGULAR_DAMPING:0.715,im:new ig.Image("media/graphics/sprites/blocker/metal.png"),brokenIm:new ig.Image("media/graphics/sprites/blocker/broken-block.png"),
name:"box",broken:!1,jointSet:!1,awake:!1,init:function(b,c,d){
this.oriStat();
d.mass&&(this.mass=Number(d.mass));
d.density&&(this.density=Number(d.density));
this.parent(b,c,d);
ig.global.wm||(console.log(this.pos.x,this.pos.y),this.oriPos.x=this.pos.x,this.oriPos.y=this.pos.y,ig.game.sortEntitiesDeferred())
},oriStat:function(){
this.setIdle();
this.setSize();
this.addAnim("throw",0.05,[1,2,3,4,4,4,0],!0);
this.brokenSheet=new ig.AnimationSheet(this.brokenIm.path,this.brokenIm.width/1,this.brokenIm.height/
9);
this.anims.broken=new ig.Animation(this.brokenSheet,0.04,[0,1,2,3,4,5,6,7,8,9],!0)
},tweenF:function(){

},setBrokenAnim:function(){
this.currentAnim=this.anims.broken;
this.currentAnim.rewind();
this.offset.x=0.5*(this.brokenIm.width/1)-10;
this.offset.y=0.5*(this.brokenIm.height/9)-10
},setJoint:function(){

},update:function(){
ig.global.wm||(this.parent(),0>this.pos.x+this.size.x&&(ig.game.spawnEntity(EntityObsBall,this.oriPos.x,this.oriPos.y,{
main:this.main,awake:!0
}),this.kill()))
},ready:function(){
this.pointer=
ig.game.getEntitiesByType(EntityPointer)[0]
},draw:function(){
this.parent()
}
});
ig.EntityPool.enableFor(EntityObsBall)
});
ig.baked=!0;

ig.module("game.levels.9").requires("impact.image","game.entities.game-control","game.entities.obs-ball","game.entities.enemy","game.entities.player").defines(function(){
Level9={
entities:[{
type:"EntityGameControl",x:0,y:0,settings:{
star3:6,star2:14,star1:20
}
},{
type:"EntityObsBall",x:588,y:-56,settings:{
awake:"true"
}
},{
type:"EntityEnemy",x:557,y:161.76
},{
type:"EntityEnemy",x:417,y:261.76
},{
type:"EntityEnemy",x:277,y:361.76
},{
type:"EntityPlayer",x:16,y:360
}],layer:[{
name:"bg",width:16,height:12,linkWithCollision:!1,
visible:1,tilesetName:"media/graphics/sprites/game/bg.png",repeat:!1,preRender:!0,distance:"1",tilesize:40,foreground:!1,data:[[1,2,3,4,5,6,7,8,9,10,11,12,13,14,15,16],[17,18,19,20,21,22,23,24,25,26,27,28,29,30,31,32],[33,34,35,36,37,38,39,40,41,42,43,44,45,46,47,48],[49,50,51,52,53,54,55,56,57,58,59,60,61,62,63,64],[65,66,67,68,69,70,71,72,73,74,75,76,77,78,79,80],[81,82,83,84,85,86,87,88,89,90,91,92,93,94,95,96],[97,98,99,100,101,102,103,104,105,106,107,108,109,110,111,112],[113,114,115,116,117,
118,119,120,121,122,123,124,125,126,127,128],[129,130,131,132,133,134,135,136,137,138,139,140,141,142,143,144],[145,146,147,148,149,150,151,152,153,154,155,156,157,158,159,160],[161,162,163,164,165,166,167,168,169,170,171,172,173,174,175,176],[177,178,179,180,181,182,183,184,185,186,187,188,189,190,191,192]]
},{
name:"collision",width:32,height:24,linkWithCollision:!1,visible:1,tilesetName:"",repeat:!1,preRender:!1,distance:1,tilesize:20,foreground:!1,data:[[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,
0,0,0,0,0,0,0,0,0,0,0,10],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,21],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,2,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,2,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,3,4,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,13,1,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,2,24,0,0,13,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,2,0,31,0,0,0,30,0],[0,0,0,
0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,3,4,0,0,42,0,0,0,41,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,3,4,0,0,0,0,53,0,0,0,52,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,13,1,0,0,0,0,24,0,0,0,2,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,2,24,0,0,13,0,0,0,1,1,1,1,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,2,0,31,0,0,0,30,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,3,4,0,0,42,0,0,0,41,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,3,4,0,0,0,0,53,0,0,0,52,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,13,1,
0,0,0,0,24,0,0,0,2,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,2,24,0,0,13,0,0,0,0,1,1,1,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,2,0,31,0,0,0,30,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,2,0,0,42,0,0,0,41,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,2,0,0,0,53,0,0,0,52,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,2,0,0,0,0,24,0,0,0,2,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[1,1,1,1,1,1,1,0,0,0,0,0,0,1,1,1,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,
0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0]]
},{
name:"fg",width:32,height:24,linkWithCollision:!1,visible:1,tilesetName:"media/graphics/sprites/blocker/tileset-small.png",repeat:!1,preRender:!0,distance:"1",tilesize:20,foreground:!1,data:[[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,10],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,21],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,163,23],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,
0,0,0,0,0,0,0,0,0,0,0,0,0,163,23,1],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,3,4,23,1,1],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,174,47,58,1,1],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,163,24,0,0,174,58,1],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,163,23,31,0,0,0,30,1],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,3,4,23,1,42,0,0,0,41,1],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,3,4,161,1,1,169,53,0,0,0,52,168],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,174,
47,58,1,1,34,164,0,0,0,163,23],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,163,24,0,0,174,58,1,1,34,12,12,12,23,46],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,163,23,31,0,0,0,30,1,1,1,1,1,1,173,175],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,3,4,23,1,42,0,0,0,41,1,1,1,1,46,36,37,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,3,4,161,1,1,169,53,0,0,0,52,168,1,1,46,175,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,174,47,58,1,1,34,164,0,0,0,163,23,1,59,175,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,163,24,0,0,174,58,1,1,34,12,12,12,23,1,173,175,0,0,0,0,0],[0,0,0,0,
0,0,0,0,0,0,163,23,31,0,0,0,30,1,1,1,1,1,1,46,36,37,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,163,23,1,42,0,0,0,41,1,1,1,1,1,46,35,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,163,23,1,169,53,0,0,0,52,168,1,1,1,46,35,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,163,23,1,1,34,164,0,0,0,163,23,1,1,46,35,0,0,0,0,0,0,0,0,0,0],[12,12,12,12,12,12,12,23,1,1,1,1,34,12,12,12,23,1,46,36,37,0,0,0,0,0,0,0,0,0,0,0],[1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,59,35,0,0,0,0,0,0,0,0,0,0,0,0,0],[1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,46,35,0,0,0,0,0,0,0,0,0,0,
0,0,0,0]]
}]
};
Level9Resources=[new ig.Image("media/graphics/sprites/game/bg.png"),new ig.Image("media/graphics/sprites/blocker/tileset-small.png")]
});
ig.baked=!0;

ig.module("game.levels.10").requires("impact.image","game.entities.game-control","game.entities.enemy","game.entities.player").defines(function(){
Level10={
entities:[{
type:"EntityGameControl",x:0,y:0,settings:{
star3:6,star2:12,star1:20
}
},{
type:"EntityEnemy",x:201,y:359.04
},{
type:"EntityEnemy",x:325,y:359.04
},{
type:"EntityEnemy",x:445,y:359.04
},{
type:"EntityEnemy",x:569,y:359.04
},{
type:"EntityPlayer",x:4,y:360
}],layer:[{
name:"bg",width:16,height:12,linkWithCollision:!1,visible:1,tilesetName:"media/graphics/sprites/game/bg.png",
repeat:!1,preRender:!0,distance:"1",tilesize:40,foreground:!1,data:[[1,2,3,4,5,6,7,8,9,10,11,12,13,14,15,16],[17,18,19,20,21,22,23,24,25,26,27,28,29,30,31,32],[33,34,35,36,37,38,39,40,41,42,43,44,45,46,47,48],[49,50,51,52,53,54,55,56,57,58,59,60,61,62,63,64],[65,66,67,68,69,70,71,72,73,74,75,76,77,78,79,80],[81,82,83,84,85,86,87,88,89,90,91,92,93,94,95,96],[97,98,99,100,101,102,103,104,105,106,107,108,109,110,111,112],[113,114,115,116,117,118,119,120,121,122,123,124,125,126,127,128],[129,130,131,
132,133,134,135,136,137,138,139,140,141,142,143,144],[145,146,147,148,149,150,151,152,153,154,155,156,157,158,159,160],[161,162,163,164,165,166,167,168,169,170,171,172,173,174,175,176],[177,178,179,180,181,182,183,184,185,186,187,188,189,190,191,192]]
},{
name:"collision",width:32,height:24,linkWithCollision:!1,visible:1,tilesetName:"",repeat:!1,preRender:!1,distance:1,tilesize:20,foreground:!1,data:[[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,
0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,1,0,0,0,1,0,0,0,1,0,0,0,1,0,0,0,1,0,0,0,1,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,
0,0,0,0,1,0,0,0,1,0,0,0,1,0,0,0,1,0,0,0,1,0,0,0,1,0,0,0,1],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,1,0,0,0,1,0,0,0,1,0,0,0,1,0,0,0,1,0,0,0,1,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,1,0,0,0,1,0,0,0,1,0,0,0,1,0,0,0,1,0,0,0,1,0,0,0,1],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,2,24,0,0,0,0,2,24,0,0,0,0,2,24,0,0,0,0,2,24,0,0,0,0,2],[0,0,0,0,0,0,0,1,1,0,0,0,0,1,1,0,0,0,0,1,1,
0,0,0,0,1,1,0,0,0,0,1],[0,0,0,0,0,0,0,1,1,0,0,0,0,1,1,0,0,0,0,1,1,0,0,0,0,1,1,0,0,0,0,1],[0,0,0,0,0,0,0,1,1,0,0,0,0,1,1,0,0,0,0,1,1,0,0,0,0,1,1,0,0,0,0,1],[0,0,0,0,0,0,0,1,1,0,0,0,0,1,1,0,0,0,0,1,1,0,0,0,0,1,1,0,0,0,0,1],[0,0,0,0,0,0,0,1,1,0,0,0,0,1,1,0,0,0,0,1,1,0,0,0,0,1,1,0,0,0,0,1],[1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0]]
},{
name:"fg",width:32,
height:24,linkWithCollision:!1,visible:1,tilesetName:"media/graphics/sprites/blocker/tileset-small.png",repeat:!1,preRender:!0,distance:"1",tilesize:20,foreground:!1,data:[[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],
[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,77,0,0,0,77,0,0,0,77,0,0,0,77,0,0,0,77,0,0,0,77,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,77,0,0,0,77,0,0,0,77,0,0,0,77,0,0,0,77,0,0,0,77,0,0,0,77],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,77,0,0,0,77,0,0,0,77,0,0,0,77,0,0,0,77,0,0,0,77,0,0],[0,0,0,0,0,0,0,0,0,0,
0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,77,0,0,0,77,0,0,0,77,0,0,0,77,0,0,0,77,0,0,0,77,0,0,0,77],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,2,24,0,0,0,0,2,24,0,0,0,0,2,24,0,0,0,0,2,24,0,0,0,0,2],[0,0,0,0,0,0,0,48,49,0,0,0,0,48,49,0,0,0,0,48,49,0,0,0,0,48,49,0,0,0,0,48],[0,0,0,0,0,0,0,48,49,0,0,0,0,48,49,0,0,0,0,48,49,0,0,0,0,48,49,0,0,0,0,48],[0,0,0,0,0,0,0,48,49,0,0,0,0,48,49,0,0,0,0,48,49,0,0,0,0,48,49,0,0,0,0,48],[0,0,0,0,0,0,0,48,49,0,
0,0,0,48,49,0,0,0,0,48,49,0,0,0,0,48,49,0,0,0,0,48],[0,0,0,0,0,0,0,48,49,0,0,0,0,48,49,0,0,0,0,48,49,0,0,0,0,48,49,0,0,0,0,48],[12,12,12,12,12,12,12,177,178,12,12,12,12,177,178,12,12,12,12,177,178,12,12,12,12,177,178,12,12,12,12,177],[1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1],[1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1]]
}]
};
Level10Resources=[new ig.Image("media/graphics/sprites/game/bg.png"),new ig.Image("media/graphics/sprites/blocker/tileset-small.png")]
});

ig.baked=!0;

ig.module("game.entities.obs-pully-box").requires("game.entities.plain-box2d").defines(function(){
EntityObsPullyBox=EntityPlainBox2d.extend({
gravityFactor:0,type:ig.Entity.TYPE.B,checkAgainst:ig.Entity.TYPE.B,zIndex:1,sc:2,size:{
x:20,y:20
},gamePaused:!1,scX:1,scY:1,box2dType:0,dynamicType:0,density:0.8,friction:0.3,restitution:0.1,mass:0.8,INERTIA:3.8E-4,ANGULAR_DAMPING:0.715,im:new ig.Image("media/graphics/sprites/blocker/block.png"),brokenIm:new ig.Image("media/graphics/sprites/blocker/broken-block.png"),name:"box",
broken:!1,jointSet:!1,init:function(b,c,d){
this.oriStat();
b-=0.5*this.size.x;
d.mass&&(this.mass=Number(d.mass));
d.density&&(this.density=Number(d.density));
this.parent(b,c,d)
},check:function(b){
if(!0!=this.broken&&"explosion"==b.name){
this.broken=!0;
this.setBrokenAnim();
var c=2500*((Math.abs(b.distanceTo(this))>0.5*b.size.x?0.5*b.size.x:Math.abs(b.distanceTo(this)))/b.size.x),d=b.angleTo(this);
b=c*Math.cos(d);
c*=Math.sin(d);
c=new Box2D.Common.Math.b2Vec2(b,c);
this.body.ApplyImpulse(c,this.body.GetPosition());

this.body.ApplyTorque(0.24);
this.body.m_angularDamping=this.ANGULAR_DAMPING;
this.body.m_mass=0.037;
this.body.m_I=this.INERTIA
}
},oriStat:function(){
this.setIdle();
this.setSize();
this.addAnim("throw",0.05,[1,2,3,4,4,4,0],!0);
this.brokenSheet=new ig.AnimationSheet(this.brokenIm.path,this.brokenIm.width/1,this.brokenIm.height/9);
this.anims.broken=new ig.Animation(this.brokenSheet,0.04,[0,1,2,3,4,5,6,7,8,9],!0)
},tweenF:function(){

},setBrokenAnim:function(){
this.currentAnim=this.anims.broken;
this.currentAnim.rewind();

this.offset.x=0.5*(this.brokenIm.width/1)-10;
this.offset.y=0.5*(this.brokenIm.height/9)-10
},update:function(){
ig.global.wm||(this.body.SetAngle(0),this.body.SetLinearVelocity(new Box2D.Common.Math.b2Vec2(0,this.body.GetLinearVelocity().y)),0.1>this.body.GetLinearVelocity().Length()&&this.body.SetAwake(!1),this.parent(),this.currentAnim===this.anims.broken&&this.currentAnim.frame==this.anims.broken.sequence.length-1&&this.kill())
},ready:function(){
this.pointer=ig.game.getEntitiesByType(EntityPointer)[0]
},
draw:function(){
this.parent()
}
})
});
ig.baked=!0;

ig.module("game.entities.obs-moving-static").requires("game.entities.plain-box2d").defines(function(){
EntityObsMovingStatic=EntityPlainBox2d.extend({
gravityFactor:0,type:ig.Entity.TYPE.B,checkAgainst:ig.Entity.TYPE.B,zIndex:1,sc:2,size:{
x:100,y:10
},gamePaused:!1,scX:1,scY:1,box2dType:0,dynamicType:1,density:4,friction:0.3,restitution:0.1,mass:1,INERTIA:3.8E-4,ANGULAR_DAMPING:0.715,name:"pin",broken:!1,init:function(b,c,d){
this.oriStat();
this.parent(b,c,d);
ig.global.wm||(this.body.IsFixedRotation(!0),
this.body.fixedRotation=!0)
},ready:function(){
if("clock"==this.name){
this.joint1=this;
for(var b=ig.game.getEntitiesByType(EntityObsFan),c=0;
c<b.length;
c++)if("clock"===b[c].name){
this.joint2=b[c];
var d=new Box2D.Dynamics.Joints.b2RevoluteJointDef;
d.bodyA=this.joint1.body;
d.bodyB=this.joint2.body;
d.collideConnected=!1;
d.localAnchorA=new Box2D.Common.Math.b2Vec2(0,0);
d.localAnchorB=new Box2D.Common.Math.b2Vec2(0,0);
d.referenceAngle=0;
this.BoxJoint=ig.world.CreateJoint(d)
}
}
},oriStat:function(){

},tweenF:function(){

},
update:function(){
ig.global.wm||(this.parent(),this.pulleyPlank&&this.body.SetPosition(new Box2D.Common.Math.b2Vec2((this.pulleyPlank.pos.x+0.5*this.pulleyPlank.size.x)*Box2D.SCALE,(this.pulleyPlank.pos.y+1.29*this.pulleyPlank.size.y)*Box2D.SCALE)))
},draw:function(){
this.parent()
}
})
});
ig.baked=!0;

ig.module("game.entities.obs-pully-plank").requires("game.entities.plain-box2d","game.entities.obs-moving-static").defines(function(){
EntityObsPullyPlank=EntityPlainBox2d.extend({
gravityFactor:0,type:ig.Entity.TYPE.B,checkAgainst:ig.Entity.TYPE.B,zIndex:1,sc:2,size:{
x:90,y:15
},oriPos:{
x:0,y:0
},gamePaused:!1,scX:1,scY:1,box2dType:0,dynamicType:0,density:1,friction:0.3,restitution:0.1,mass:1,INERTIA:3.8E-4,ANGULAR_DAMPING:0.715,im:new ig.Image("media/graphics/sprites/blocker/pully.png"),brokenIm:new ig.Image("media/graphics/sprites/blocker/broken-block.png"),
name:"hang-plank",broken:!1,jointSet:!1,pulley:!0,boxVel:null,init:function(b,c,d){
d.sizeX&&(this.size.x=d.sizeX);
d.sizeY&&(this.size.y=d.sizeY);
this.oriStat();
b-=0.5*this.size.x;
d.mass&&(this.mass=Number(d.mass));
d.density&&(this.density=Number(d.density));
this.boxVel=new Box2D.Common.Math.b2Vec2(1,10);
this.parent(b,c,d);
ig.global.wm||(this.body.SetFixedRotation(!0),this.oriPos.x=this.pos.x,this.oriPos.y=this.pos.y)
},oriStat:function(){
this.animSheet=new ig.AnimationSheet(this.im.path,this.size.x,
this.size.y);
this.addAnim("idle",0.03,[0],!0);
this.currentAnim=this.anims.idle
},tweenF:function(){

},setBrokenAnim:function(){
this.currentAnim=this.anims.broken;
this.currentAnim.rewind();
this.offset.x=0.5*(this.brokenIm.width/1)-10;
this.offset.y=0.5*(this.brokenIm.height/9)-10
},update:function(){
ig.global.wm||(this.boxVel.x=0,this.pos.x!=this.oriPos.x&&3<Math.abs(this.oriPos.x-this.pos.x)&&(this.boxVel.x=this.oriPos.x-this.pos.x),this.boxVel.y=this.body.GetLinearVelocity().y,this.body.SetLinearVelocity(this.boxVel),
this.body.GetLinearVelocity().Length(),this.parent(),this.currentAnim===this.anims.broken&&this.currentAnim.frame==this.anims.broken.sequence.length-1&&this.kill())
},ready:function(){
this.pointer=ig.game.getEntitiesByType(EntityPointer)[0]
},draw:function(){
this.parent()
}
})
});
ig.baked=!0;

ig.module("game.entities.obs-pully-pair").requires("game.entities.plain-box2d","game.entities.obs-pully-box","game.entities.obs-pully-plank").defines(function(){
EntityObsPullyPair=EntityPlainBox2d.extend({
gravityFactor:0,type:ig.Entity.TYPE.B,checkAgainst:ig.Entity.TYPE.B,zIndex:1,sc:2,size:{
x:15,y:15
},gamePaused:!1,scX:1,scY:1,box2dType:1,dynamicType:2,density:4,friction:0.3,restitution:0.1,mass:1,INERTIA:3.8E-4,ANGULAR_DAMPING:0.715,amount:1,plankSize:100,side:"middle",name:"pin",gap:80,ropeLength:150,
jointSet:!1,broken:!1,knotIm:new ig.Image("media/graphics/sprites/blocker/pullyknot.png"),knot1:{

},knot2:{

},ropeHIm:new ig.Image("media/graphics/sprites/blocker/rope-h.png"),ropeVIm:new ig.Image("media/graphics/sprites/blocker/rope-v.png"),ropeLIm:new ig.Image("media/graphics/sprites/blocker/rope-l.png"),ropeRIm:new ig.Image("media/graphics/sprites/blocker/rope-r.png"),init:function(b,c,d){
this.oriStat();
d.gap&&(this.gap=Number(d.gap));
d.ropeLength&&(this.ropeLength=Number(d.ropeLength));
d.plankSize&&
(this.plankSize=Number(d.plankSize));
this.parent(b,c,d);
ig.global.wm||(this.obs1=ig.game.spawnEntity(EntityObsPullyPlank,b-this.gap+0.5*this.size.x,c+0.5*this.ropeLength,{
sizeX:this.plankSize,name:this.name,zIndex:this.zIndex-1,pulleyPair:this,name:"left"
}),this.obs2=ig.game.spawnEntity(EntityObsPullyPlank,b+this.gap+0.5*this.size.x,c+0.5*this.ropeLength,{
sizeX:this.plankSize,name:this.name,zIndex:this.zIndex-1,pulleyPair:this,name:"right"
}),this.knot1.x=this.obs1.pos.x+0.5*this.obs1.size.x,this.knot2.x=
this.obs2.pos.x+0.5*this.obs2.size.x,d.knotHeight?(this.knot1.y=Number(d.knotHeight),this.knot2.y=Number(d.knotHeight)):(this.knot1.y=c,this.knot2.y=c),this.fixture.isSensor=!0,this.body.m_fixtureList.m_isSensor=!0)
},oriStat:function(){

},setPulleyJoint:function(b,c,d,e){
d=new Box2D.Common.Math.b2Vec2(d.x,d.y);
e=new Box2D.Common.Math.b2Vec2(e.x,e.y);
var f=new Box2D.Dynamics.Joints.b2PulleyJointDef;
f.maxLengthA=0.9*this.ropeLength;
f.maxLengthB=0.9*this.ropeLength;
f.Initialize(b,c,d,e,b.GetWorldCenter(),
c.GetWorldCenter(),1);
ig.world.CreateJoint(f)
},tweenF:function(){

},update:function(){
ig.global.wm||(this.parent(),!1==this.jointSet&&(this.jointSet=!0,this.setPulleyJoint(this.obs1.body,this.obs2.body,{
x:(this.obs1.pos.x+0.5*this.obs1.size.x)*Box2D.SCALE,y:this.pos.y*Box2D.SCALE
},{
x:(this.obs2.pos.x+0.5*this.obs2.size.x)*Box2D.SCALE,y:this.pos.y*Box2D.SCALE
}),this.obs1.pulleyFriend=this.obs2,this.obs2.pulleyFriend=this.obs1))
},draw:function(){
this.parent();
if(ig.global.wm)this.ctx=ig.system.context,
this.ctx.save(),this.ctx.beginPath(),this.ctx.rect(this.pos.x-this.gap+0.5*this.size.x-0.5*this.plankSize,this.pos.y,2*this.plankSize+this.gap-this.size.x,0.6*this.ropeLength),this.ctx.closePath(),this.ctx.stroke(),this.ctx.restore();
else{
var b=0.5*this.obs2.size.x,c=this.knot2.x-this.knot1.x,d=this.obs1.pos.y-this.knot1.y,e=this.obs2.pos.y-this.knot2.y,f=this.ropeLIm.height,g=this.ropeRIm.height,s=this.ropeHIm.height,m=this.ropeVIm.width;
this.ctx.drawImage(this.ropeHIm.data,this.ropeHIm.width-(this.ropeHIm.width-
d),0,c,s,this.knot1.x,this.knot1.y-0.5*s,c,s);
this.ctx.drawImage(this.ropeRIm.data,this.ropeRIm.width-b,0,b,g,this.obs2.pos.x+b,this.obs2.pos.y-g,b,g);
this.ctx.drawImage(this.ropeLIm.data,0,0,b,f,this.obs2.pos.x,this.obs2.pos.y-f,b,f);
this.ctx.drawImage(this.ropeRIm.data,this.ropeRIm.width-b,0,b,g,this.obs1.pos.x+b,this.obs1.pos.y-g,b,g);
this.ctx.drawImage(this.ropeLIm.data,0,0,b,f,this.obs1.pos.x,this.obs1.pos.y-f,b,f);
this.ctx.drawImage(this.ropeVIm.data,0,this.ropeVIm.height-d,m,d,this.knot1.x-
0.5*m,this.knot1.y,m,d);
this.ctx.drawImage(this.ropeVIm.data,0,this.ropeVIm.height-e,m,e,this.knot2.x-0.5*m,this.knot2.y,m,e);
this.knotIm.draw(this.knot1.x-0.5*this.knotIm.width,this.knot1.y-0.5*this.knotIm.height);
this.knotIm.draw(this.knot2.x-0.5*this.knotIm.width,this.knot2.y-0.5*this.knotIm.height)
}
}
})
});
ig.baked=!0;

ig.module("game.levels.11").requires("impact.image","game.entities.game-control","game.entities.obs-pully-pair","game.entities.obs-box","game.entities.enemy","game.entities.player").defines(function(){
Level11={
entities:[{
type:"EntityGameControl",x:0,y:0,settings:{
explodeSize:60,star3:3,star2:8,star1:12
}
},{
type:"EntityObsPullyPair",x:342,y:48,settings:{
ropeLength:480,plankSize:90,gap:80,knotHeight:10
}
},{
type:"EntityObsBox",x:252,y:236,settings:{
sleepAtStart:0
}
},{
type:"EntityObsBox",x:252,y:196,settings:{
sleepAtStart:0
}
},
{
type:"EntityObsBox",x:252,y:156,settings:{
sleepAtStart:0
}
},{
type:"EntityEnemy",x:413,y:259,settings:{
sleepVel:0.8
}
},{
type:"EntityObsBox",x:252,y:116,settings:{
sleepAtStart:0
}
},{
type:"EntityPlayer",x:4,y:360
}],layer:[{
name:"bg",width:16,height:12,linkWithCollision:!1,visible:1,tilesetName:"media/graphics/sprites/game/bg.png",repeat:!1,preRender:!0,distance:"1",tilesize:40,foreground:!1,data:[[1,2,3,4,5,6,7,8,9,10,11,12,13,14,15,16],[17,18,19,20,21,22,23,24,25,26,27,28,29,30,31,32],[33,34,35,36,37,
38,39,40,41,42,43,44,45,46,47,48],[49,50,51,52,53,54,55,56,57,58,59,60,61,62,63,64],[65,66,67,68,69,70,71,72,73,74,75,76,77,78,79,80],[81,82,83,84,85,86,87,88,89,90,91,92,93,94,95,96],[97,98,99,100,101,102,103,104,105,106,107,108,109,110,111,112],[113,114,115,116,117,118,119,120,121,122,123,124,125,126,127,128],[129,130,131,132,133,134,135,136,137,138,139,140,141,142,143,144],[145,146,147,148,149,150,151,152,153,154,155,156,157,158,159,160],[161,162,163,164,165,166,167,168,169,170,171,172,173,174,
175,176],[177,178,179,180,181,182,183,184,185,186,187,188,189,190,191,192]]
},{
name:"collision",width:32,height:24,linkWithCollision:!1,visible:1,tilesetName:"",repeat:!1,preRender:!1,distance:1,tilesize:20,foreground:!1,data:[[0,0,0,0,0,0,0,0,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,0,0,0,0,0],[0,0,0,0,0,0,0,0,1,0,1,35,0,0,0,13,1,0,1,35,0,0,0,13,1,0,1,0,0,0,0,0],[0,0,0,0,0,0,0,0,1,0,1,0,0,0,0,0,1,0,1,0,0,0,0,0,1,0,1,0,0,0,0,0],[0,0,0,0,0,0,0,0,1,0,1,0,0,0,0,0,1,0,1,0,0,0,0,0,1,0,1,0,0,0,0,0],[0,0,0,
0,0,0,0,0,1,0,1,0,0,0,0,0,1,0,1,0,0,0,0,0,1,0,1,0,0,0,0,0],[0,0,0,0,0,0,0,0,1,0,1,0,0,0,0,0,1,0,1,0,0,0,0,0,1,0,1,0,0,0,0,0],[0,0,0,0,0,0,0,0,1,0,1,0,0,0,0,0,1,0,1,0,0,0,0,0,1,0,1,0,0,0,0,0],[0,0,0,0,0,0,0,0,1,0,1,0,0,0,0,0,1,0,1,0,0,0,0,0,1,0,1,0,0,0,0,0],[0,0,0,0,0,0,0,0,1,0,1,0,0,0,0,0,1,0,1,0,0,0,0,0,1,0,1,0,0,0,0,0],[0,0,0,0,0,0,0,0,13,1,1,0,0,0,0,0,1,1,1,0,0,0,0,0,1,1,35,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,
0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,
0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0]]
},{
name:"fg",width:32,height:24,linkWithCollision:!1,visible:1,tilesetName:"media/graphics/sprites/blocker/tileset-small.png",repeat:!1,preRender:!0,distance:"1",tilesize:20,foreground:!1,data:[[0,
0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,144,144,144,144,144,0,0,0,144,144,144,144,144,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,144,144,144,144,144,0,0,0,144,144,144,144,144,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,144,144,144,144,144,0,0,0,144,144,144,144,144,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,144,144,144,144,144,0,0,0,144,144,144,144,144,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,144,144,144,144,144,0,0,0,144,144,144,144,144,0,0,0,0,0,0,0,0],[0,0,0,0,
0,0,0,0,0,0,0,144,144,144,144,144,0,0,0,144,144,144,144,144,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,144,144,144,144,144,0,0,0,144,144,144,144,144,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,144,144,144,144,144,0,0,0,144,144,144,144,144,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,144,144,144,144,144,0,0,0,144,144,144,144,144,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,
0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,
0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[12,12,12,12,12,12,12,12,12,12,12,12,12,12,12,12,12,12,12,12,12,12,12,12,12,12,12,12,12,12,12,12],[1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1],[1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1]]
},{
name:"building",width:32,height:24,linkWithCollision:!1,visible:1,tilesetName:"media/graphics/sprites/blocker/brickset.png",repeat:!1,preRender:!0,distance:"1",tilesize:20,foreground:!1,data:[[0,0,0,0,0,0,0,0,1,
1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,0,0,0,0,0],[0,0,0,0,0,0,0,0,1,1,1,35,0,0,0,13,1,1,1,35,0,0,0,13,1,1,1,0,0,0,0,0],[0,0,0,0,0,0,0,0,1,1,1,0,0,0,0,0,1,1,1,0,0,0,0,0,1,1,1,0,0,0,0,0],[0,0,0,0,0,0,0,0,1,1,1,0,0,0,0,0,1,1,1,0,0,0,0,0,1,1,1,0,0,0,0,0],[0,0,0,0,0,0,0,0,1,1,1,0,0,0,0,0,1,1,1,0,0,0,0,0,1,1,1,0,0,0,0,0],[0,0,0,0,0,0,0,0,1,1,1,0,0,0,0,0,1,1,1,0,0,0,0,0,1,1,1,0,0,0,0,0],[0,0,0,0,0,0,0,0,1,1,1,0,0,0,0,0,1,1,1,0,0,0,0,0,1,1,1,0,0,0,0,0],[0,0,0,0,0,0,0,0,1,1,1,0,0,0,0,0,1,1,1,0,0,0,0,0,1,1,1,
0,0,0,0,0],[0,0,0,0,0,0,0,0,1,1,1,0,0,0,0,0,1,1,1,0,0,0,0,0,1,1,1,0,0,0,0,0],[0,0,0,0,0,0,0,0,13,1,1,0,0,0,0,0,1,1,1,0,0,0,0,0,1,1,35,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,
0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],
[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0]]
}]
};
Level11Resources=[new ig.Image("media/graphics/sprites/game/bg.png"),new ig.Image("media/graphics/sprites/blocker/tileset-small.png"),new ig.Image("media/graphics/sprites/blocker/brickset.png")]
});
ig.baked=!0;

ig.module("game.entities.obs-pin").requires("game.entities.plain-box2d").defines(function(){
EntityObsPin=EntityPlainBox2d.extend({
gravityFactor:0,type:ig.Entity.TYPE.B,checkAgainst:ig.Entity.TYPE.B,zIndex:1,sc:2,size:{
x:10,y:10
},gamePaused:!1,scX:1,scY:1,box2dType:1,dynamicType:2,density:4,friction:0.3,restitution:0.1,mass:1,INERTIA:3.8E-4,ANGULAR_DAMPING:0.715,im:new ig.Image("media/graphics/sprites/blocker/pullyknot.png"),name:"pin",broken:!1,init:function(b,c,d){
this.oriStat();
b-=0.5*this.size.x;

c-=0.5*this.size.y;
this.parent(b,c,d)
},ready:function(){

},oriStat:function(){
this.animSheet=new ig.AnimationSheet(this.im.path,this.im.width,this.im.height);
this.addAnim("idle",0.03,[0],!0);
this.currentAnim=this.anims.idle
},tweenF:function(){

},update:function(){
ig.global.wm||this.parent()
},draw:function(){
this.currentAnim.draw(this.pos.x+0.5*this.size.x-0.5*this.im.width,this.pos.y+0.5*this.size.y-0.5*this.im.height)
}
})
});
ig.baked=!0;

ig.module("game.entities.obs-fan").requires("game.entities.plain-box2d","game.entities.obs-pin").defines(function(){
EntityObsFan=EntityPlainBox2d.extend({
gravityFactor:0,type:ig.Entity.TYPE.B,checkAgainst:ig.Entity.TYPE.B,zIndex:1,sc:2,size:{
x:150,y:15
},gamePaused:!1,scX:1,scY:1,box2dType:0,dynamicType:0,density:0.1,friction:0.3,restitution:0.1,mass:0.1,INERTIA:3.8E-4,ANGULAR_DAMPING:0.315,im:new ig.Image("media/graphics/sprites/blocker/fan.png"),brokenIm:new ig.Image("media/graphics/sprites/blocker/broken-block.png"),
name:"fan",broken:!1,vertices:[{
y:-1,x:-10
},{
y:1,x:-10
},{
y:1,x:10
},{
y:-1,x:10
}],init:function(b,c,d){
d.sizeX&&(this.size.x=d.sizeX);
d.sizeY&&(this.size.y=d.sizeY);
this.oriStat();
this.parent(b,c,d);
ig.global.wm||(d.name&&(this.name=d.name),ig.game.spawnEntity(EntityObsPin,b+0.5*this.size.x,c+0.5*this.size.y,{
name:this.name,zIndex:this.zIndex+1
}),this.animSheet=new ig.AnimationSheet(this.im.path,this.size.x,this.size.y),this.addAnim("idle",0.03,[0],!0),this.currentAnim=this.anims.idle,this.body.m_angularDamping=
this.ANGULAR_DAMPING)
},check:function(){

},oriStat:function(){

},tweenF:function(){

},setBrokenAnim:function(){
this.currentAnim=this.anims.broken;
this.currentAnim.rewind();
this.offset.x=0.5*(this.brokenIm.width/1)-10;
this.offset.y=0.5*(this.brokenIm.height/9)-10
},update:function(){
ig.global.wm||(this.parent(),this.currentAnim===this.anims.broken&&this.currentAnim.frame==this.anims.broken.sequence.length-1&&this.kill())
},ready:function(){
if(!this.joint1){
this.joint2=this;
for(var b=ig.game.getEntitiesByType(EntityObsPin),
c=0;
c<b.length;
c++)if(b[c].name==this.name){
this.joint1=b[c];
var d=new Box2D.Dynamics.Joints.b2RevoluteJointDef;
d.bodyA=this.joint1.body;
d.bodyB=this.joint2.body;
d.collideConnected=!1;
d.referenceAngle=0;
d.Initialize(d.bodyA,d.bodyB,d.bodyB.GetWorldCenter());
this.BoxJoint=ig.world.CreateJoint(d)
}
}
},draw:function(){
this.parent();
if(ig.global.wm){
this.ctx=ig.system.context;
this.ctx.save();
this.ctx.beginPath();
for(var b=this.vertices,c=0;
c<b.length;
c++)0==c?this.ctx.moveTo(this.pos.x+this.size.x/2+10*
b[c].x,this.pos.y+this.size.y/2+10*b[c].y):this.ctx.lineTo(this.pos.x+this.size.x/2+10*b[c].x,this.pos.y+this.size.y/2+10*b[c].y);
this.ctx.closePath();
this.ctx.stroke();
this.ctx.restore()
}
}
})
});
ig.baked=!0;

ig.module("game.levels.12").requires("impact.image","game.entities.game-control","game.entities.obs-fan","game.entities.enemy","game.entities.player").defines(function(){
Level12={
entities:[{
type:"EntityGameControl",x:0,y:0,settings:{
star3:3,star2:8,star1:15
}
},{
type:"EntityObsFan",x:272,y:192,settings:{
sizeX:80,density:3
}
},{
type:"EntityEnemy",x:300,y:359
},{
type:"EntityEnemy",x:500,y:199
},{
type:"EntityPlayer",x:4,y:359
}],layer:[{
name:"bg",width:16,height:12,linkWithCollision:!1,visible:1,tilesetName:"media/graphics/sprites/game/bg.png",
repeat:!1,preRender:!0,distance:"1",tilesize:40,foreground:!1,data:[[1,2,3,4,5,6,7,8,9,10,11,12,13,14,15,16],[17,18,19,20,21,22,23,24,25,26,27,28,29,30,31,32],[33,34,35,36,37,38,39,40,41,42,43,44,45,46,47,48],[49,50,51,52,53,54,55,56,57,58,59,60,61,62,63,64],[65,66,67,68,69,70,71,72,73,74,75,76,77,78,79,80],[81,82,83,84,85,86,87,88,89,90,91,92,93,94,95,96],[97,98,99,100,101,102,103,104,105,106,107,108,109,110,111,112],[113,114,115,116,117,118,119,120,121,122,123,124,125,126,127,128],[129,130,131,
132,133,134,135,136,137,138,139,140,141,142,143,144],[145,146,147,148,149,150,151,152,153,154,155,156,157,158,159,160],[161,162,163,164,165,166,167,168,169,170,171,172,173,174,175,176],[177,178,179,180,181,182,183,184,185,186,187,188,189,190,191,192]]
},{
name:"collision",width:32,height:24,linkWithCollision:!1,visible:1,tilesetName:"",repeat:!1,preRender:!1,distance:1,tilesize:20,foreground:!1,data:[[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,
0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,2,1,24,0,0,0,0,0,0,2,1,1,1,1,1,1,1,1,1,1,1,24],[0,0,0,0,0,0,0,0,0,0,1,0,0,24,0,0,0,0,2,0,0,0,0,0,0,0,0,0,0,0,0,1],[0,0,0,0,0,0,0,0,0,0,1,0,0,1,0,0,0,2,0,0,0,0,0,0,1,1,1,0,0,0,0,1],[0,0,0,0,0,0,0,0,0,0,1,0,0,1,0,0,0,1,0,0,0,38,39,40,0,0,0,14,15,0,0,1],[0,0,0,0,0,0,0,0,0,0,1,0,0,35,0,0,0,13,1,36,37,0,0,0,0,0,0,0,0,1,
0,1],[0,0,0,0,0,0,0,0,0,0,1,0,1,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,1,0,1],[0,0,0,0,0,0,0,0,0,0,1,0,1,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,1,0,1],[0,0,0,0,0,0,0,0,0,0,1,0,0,24,0,0,0,2,1,25,26,0,0,0,0,0,0,0,0,1,0,1],[0,0,0,0,0,0,0,0,0,0,1,0,0,1,0,0,0,1,0,0,0,27,28,29,0,0,0,3,4,0,0,1],[0,0,0,0,0,0,0,0,0,0,1,0,0,9,0,0,0,8,0,0,0,0,0,0,1,1,1,0,0,0,0,1],[0,0,0,0,0,0,0,0,0,0,1,0,0,20,0,0,0,19,0,0,0,0,0,0,0,0,0,0,0,0,0,1],[0,0,0,0,0,0,0,0,0,0,1,0,31,0,0,0,0,0,30,0,0,0,0,0,0,0,0,0,0,0,0,1],[0,0,0,0,0,0,0,0,0,0,1,0,
42,0,0,0,0,0,41,0,0,0,0,0,0,0,0,0,0,0,0,1],[0,0,0,0,0,0,0,0,0,0,1,0,53,0,0,0,0,0,52,0,0,0,0,0,0,0,0,0,0,0,0,1],[0,0,0,0,0,0,0,0,0,0,1,0,33,0,0,0,0,0,32,0,0,0,0,0,0,0,0,0,0,0,0,1],[0,0,0,0,0,0,0,0,0,0,1,0,44,0,0,0,0,0,43,0,0,0,0,0,0,0,0,0,0,0,0,1],[0,0,0,0,0,0,0,0,0,0,1,0,55,0,0,0,0,0,54,0,0,0,0,0,0,0,0,0,0,0,0,1],[1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,
0,0,0,0,0]]
},{
name:"fg",width:32,height:24,linkWithCollision:!1,visible:1,tilesetName:"media/graphics/sprites/blocker/tileset-small.png",repeat:!1,preRender:!0,distance:"1",tilesize:20,foreground:!1,data:[[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,
0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,144,144,144,144,144,144,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,144,144,144,144,144,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,144,144,144,144,144,0,0,0,144,144,144,144,144,144,144,144,144,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,144,144,144,144,144,144,144,144,144,144,144,144,144,144,144,144,144,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,144,144,144,144,144,144,144,144,144,144,144,144,144,144,144,144,144,0,0],[0,0,0,0,0,0,0,0,0,0,
0,0,0,144,144,144,144,144,144,144,144,144,144,144,144,144,144,144,144,144,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,144,144,144,144,144,144,144,144,144,144,144,144,144,144,144,144,144,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,144,144,144,144,144,0,0,0,144,144,144,144,144,144,144,144,144,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,144,144,144,144,144,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,144,144,144,144,144,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,144,144,144,144,144,144,144,0,0,0,0,0,0,0,0,0,0,0,0,
0],[0,0,0,0,0,0,0,0,0,0,0,0,144,144,144,144,144,144,144,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,144,144,144,144,144,144,144,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,144,144,144,144,144,144,144,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,144,144,144,144,144,144,144,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,144,144,144,144,144,144,144,0,0,0,0,0,0,0,0,0,0,0,0,0],[12,12,12,12,12,12,12,12,12,12,12,12,12,12,12,12,12,12,12,12,12,12,12,12,12,12,12,12,12,12,12,12],
[1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1],[1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1]]
},{
name:"building",width:32,height:24,linkWithCollision:!1,visible:1,tilesetName:"media/graphics/sprites/blocker/brickset.png",repeat:!1,preRender:!0,distance:"1",tilesize:20,foreground:!1,data:[[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,
0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,2,1,24,0,0,0,0,0,0,2,1,1,1,1,1,1,1,1,1,1,1,24],[0,0,0,0,0,0,0,0,0,0,1,1,1,24,0,0,0,0,2,1,1,1,1,1,1,1,1,1,1,1,1,1],[0,0,0,0,0,0,0,0,0,0,1,1,1,1,0,0,0,2,1,1,1,1,1,1,1,1,1,1,1,1,1,1],[0,0,0,0,0,0,0,0,0,0,1,1,1,1,0,0,0,1,1,1,1,38,39,40,0,0,0,14,15,1,1,1],[0,0,0,0,0,0,0,0,0,0,1,1,1,35,0,0,0,13,1,36,37,0,0,0,0,0,0,0,0,13,1,1],[0,0,0,0,0,0,0,0,0,0,1,1,1,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,1,1],[0,
0,0,0,0,0,0,0,0,0,1,1,1,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,1,1],[0,0,0,0,0,0,0,0,0,0,1,1,1,24,0,0,0,2,1,25,26,0,0,0,0,0,0,0,0,2,1,1],[0,0,0,0,0,0,0,0,0,0,1,1,1,1,0,0,0,1,1,1,1,27,28,29,0,0,0,3,4,1,1,1],[0,0,0,0,0,0,0,0,0,0,1,1,1,9,0,0,0,8,1,1,1,1,1,1,1,1,1,1,1,1,1,1],[0,0,0,0,0,0,0,0,0,0,1,1,1,20,0,0,0,19,1,1,1,1,1,1,1,1,1,1,1,1,1,1],[0,0,0,0,0,0,0,0,0,0,1,1,31,0,0,0,0,0,30,1,1,1,1,1,1,1,1,1,1,1,1,35],[0,0,0,0,0,0,0,0,0,0,1,1,42,0,0,0,0,0,41,1,1,1,35,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,1,1,53,
0,0,0,0,0,52,1,1,1,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,1,1,33,0,0,0,0,0,32,1,1,1,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,1,1,44,0,0,0,0,0,43,1,1,1,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,1,1,55,0,0,0,0,0,54,1,1,1,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0]]
}]
};
Level12Resources=[new ig.Image("media/graphics/sprites/game/bg.png"),
new ig.Image("media/graphics/sprites/blocker/tileset-small.png"),new ig.Image("media/graphics/sprites/blocker/brickset.png")]
});
ig.baked=!0;

ig.module("game.entities.obs-tnt").requires("game.entities.explode-area","game.entities.plain-box2d").defines(function(){
EntityObsTnt=EntityPlainBox2d.extend({
gravityFactor:0,type:ig.Entity.TYPE.B,checkAgainst:ig.Entity.TYPE.B,zIndex:1E3,sc:2,size:{
x:20,y:20
},oriPos:{
x:20,y:20
},gamePaused:!1,scX:1,scY:1,box2dType:0,dynamicType:0,density:0.8,friction:0.3,restitution:0.1,mass:0.8,INERTIA:3.8E-4,ANGULAR_DAMPING:0.715,im:new ig.Image("media/graphics/sprites/blocker/tnt.png"),brokenIm:new ig.Image("media/graphics/sprites/blocker/broken-tnt.png"),
name:"box",broken:!1,jointSet:!1,exploded:!1,bombActivate:!1,killAble:!1,sleepVel:0.01,spawnArea:!1,speedActivator:!1,tntStrength:4E3,sleepAtStart:!0,init:function(b,c,d){
this.oriStat();
d.tntStrength&&(this.mass=Number(d.tntStrength));
d.mass&&(this.mass=Number(d.mass));
d.density&&(this.density=Number(d.density));
d.sleepVel&&(this.sleepVel=d.sleepVel);
d.speedActivator&&(this.sleepVel=Boolean(d.speedActivator));
this.parent(b,c,d);
ig.global.wm||(this.oriPos.x=this.pos.x,this.oriPos.y=this.pos.y,this.sleepAtStart&&
this.body.SetAwake(!1))
},explode:function(){
!0!=this.broken&&(this.spawnArea=this.broken=!0,this.sounder("explode"),this.setBrokenAnim())
},check:function(b){
if(null!=b&&!0!=this.broken&&"explosion"==b.name){
this.explode();
var c=0.5*((Math.abs(b.distanceTo(this))>0.5*b.size.x?0.5*b.size.x:Math.abs(b.distanceTo(this)))/b.size.x)*this.tntStrength,d=b.angleTo(this);
b=c*Math.cos(d);
c*=Math.sin(d);
c=new Box2D.Common.Math.b2Vec2(b,c);
this.body.ApplyImpulse(c,this.body.GetPosition());
this.body.ApplyTorque(0.24);

this.body.m_angularDamping=this.ANGULAR_DAMPING;
this.body.m_mass=0.037;
this.body.m_I=this.INERTIA
}
},oriStat:function(){
this.setIdle();
this.setSize();
this.addAnim("throw",0.05,[1,2,3,4,4,4,0],!0);
this.brokenSheet=new ig.AnimationSheet(this.brokenIm.path,this.brokenIm.width/1,this.brokenIm.height/9);
this.anims.broken=new ig.Animation(this.brokenSheet,0.04,[0,1,2,3,4,5,6,7,8,9],!0)
},tweenF:function(){

},setBrokenAnim:function(){
this.currentAnim=this.anims.broken;
this.currentAnim.rewind();
this.offset.x=
0.5*(this.brokenIm.width/1)-10;
this.offset.y=0.5*(this.brokenIm.height/9)-10
},setJoint:function(){

},update:function(){
ig.global.wm||(this.parent(),this.setJoint(),!1==this.bombActivate?30<this.body.GetLinearVelocity().Length()&&!0==this.speedActivator&&(this.bombActivate=!0):0.1>this.body.GetLinearVelocity().Length()&&this.explode(),this.body.GetLinearVelocity().Length()<this.sleepVel&&this.body.SetAwake(!1),!1==this.killAble&&this.currentAnim===this.anims.broken&&(5==this.currentAnim.frame&&!0==
this.spawnArea&&(this.spawnArea=!1,ig.game.spawnEntity(EntityExplodeArea,this.pos.x,this.pos.y,{
main:this.main,exploder:this,explodeSize:this.main.tntSize
})),this.currentAnim.frame==this.anims.broken.sequence.length-1&&(this.killAble=!0,this.kill())))
},ready:function(){
this.pointer=ig.game.getEntitiesByType(EntityPointer)[0];
this.main=ig.game.getEntitiesByType(EntityGameControl)[0]
},draw:function(){
this.parent()
}
})
});
ig.baked=!0;

ig.module("game.levels.13").requires("impact.image","game.entities.game-control","game.entities.obs-fan","game.entities.obs-box","game.entities.obs-tnt","game.entities.enemy","game.entities.player").defines(function(){
Level13={
entities:[{
type:"EntityGameControl",x:0,y:0,settings:{
star3:1,star2:5,star1:10
}
},{
type:"EntityObsFan",x:364,y:336,settings:{
name:"fan",sizeX:250
}
},{
type:"EntityObsBox",x:244,y:160,settings:{
mass:1,density:1
}
},{
type:"EntityObsBox",x:244,y:120,settings:{
mass:1,density:1
}
},{
type:"EntityObsTnt",
x:560,y:296,settings:{
mass:0.1,density:0.1,speedActivator:1
}
},{
type:"EntityEnemy",x:433,y:61.76
},{
type:"EntityPlayer",x:16,y:300
}],layer:[{
name:"bg",width:16,height:12,linkWithCollision:!1,visible:1,tilesetName:"media/graphics/sprites/game/bg.png",repeat:!1,preRender:!0,distance:"1",tilesize:40,foreground:!1,data:[[1,2,3,4,5,6,7,8,9,10,11,12,13,14,15,16],[17,18,19,20,21,22,23,24,25,26,27,28,29,30,31,32],[33,34,35,36,37,38,39,40,41,42,43,44,45,46,47,48],[49,50,51,52,53,54,55,56,57,58,59,60,61,62,63,
64],[65,66,67,68,69,70,71,72,73,74,75,76,77,78,79,80],[81,82,83,84,85,86,87,88,89,90,91,92,93,94,95,96],[97,98,99,100,101,102,103,104,105,106,107,108,109,110,111,112],[113,114,115,116,117,118,119,120,121,122,123,124,125,126,127,128],[129,130,131,132,133,134,135,136,137,138,139,140,141,142,143,144],[145,146,147,148,149,150,151,152,153,154,155,156,157,158,159,160],[161,162,163,164,165,166,167,168,169,170,171,172,173,174,175,176],[177,178,179,180,181,182,183,184,185,186,187,188,189,190,191,192]]
},{
name:"collision",
width:32,height:24,linkWithCollision:!1,visible:1,tilesetName:"",repeat:!1,preRender:!1,distance:1,tilesize:20,foreground:!1,data:[[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,1,1,0,0,0,0,0,0,0,0,0,0,0,0,1],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,1,1,0,0,0,0,0,0,0,0,0,0,0,0,1],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,1,1,0,0,0,0,0,0,0,0,0,0,0,0,1],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,1,1,0,0,0,0,0,0,0,0,0,0,0,0,1],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,1,1,0,
0,0,0,0,0,0,0,0,0,0,0,1],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,1,1,1,1,1,1,1,1,24,0,0,0,0,0,1],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,13,1,1,1,1,1,1,1,35,0,0,0,0,0,1],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,1],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,1],[0,0,0,0,0,0,0,0,0,0,2,1,1,1,1,24,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,1],[0,0,0,0,0,0,0,0,0,0,13,1,1,1,1,1,24,0,0,0,0,0,0,0,0,0,0,0,0,0,0,1],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,13,1,1,24,0,0,0,0,0,0,0,0,0,0,0,0,0,1],[0,0,0,
0,0,0,0,0,0,0,0,0,0,0,0,13,1,35,0,0,0,0,0,0,0,0,0,0,0,0,0,1],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,1],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,1],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,1],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,1],[1,1,1,1,1,1,1,1,1,1,1,1,24,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,1],[0,0,0,0,0,0,0,0,0,0,0,0,0,24,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,1],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,24,0,0,0,0,0,
0,0,0,0,0,0,0,0,0,0,2,1],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0]]
},{
name:"fg",width:32,height:24,linkWithCollision:!1,visible:1,tilesetName:"media/graphics/sprites/blocker/tileset-small.png",repeat:!1,preRender:!0,distance:"1",tilesize:20,foreground:!1,data:[[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,48,189,47,47,47,47,47,47,47,47,47,47,47,47,188],[0,
0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,48,49,0,0,0,0,0,0,0,0,0,0,0,0,48],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,48,49,0,0,0,0,0,0,0,0,0,0,0,0,48],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,48,49,0,0,0,0,0,0,0,0,0,0,0,0,48],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,48,49,0,0,0,0,0,0,0,0,0,0,0,0,48],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,48,49,0,0,0,0,0,0,0,0,0,0,0,0,48],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,48,178,12,12,12,12,12,12,164,0,0,0,0,0,48],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,174,47,47,47,47,47,47,47,175,0,0,0,0,0,48],[0,
0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,48],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,48],[0,0,0,0,0,0,0,0,0,0,163,12,12,12,12,164,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,48],[0,0,0,0,0,0,0,0,0,0,174,47,47,47,45,34,164,0,0,0,0,0,0,0,0,0,0,0,0,0,0,48],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,174,45,34,164,0,0,0,0,0,0,0,0,0,0,0,0,0,48],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,174,47,175,0,0,0,0,0,0,0,0,0,0,0,0,0,48],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,48],[0,0,0,
0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,48],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,48],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,48],[12,12,12,12,12,12,12,12,12,12,12,12,164,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,48],[1,1,1,1,1,1,1,1,1,1,1,1,34,164,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,48],[1,1,1,1,1,1,1,1,1,1,1,1,1,34,164,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,163,23],[1,1,1,1,1,1,1,1,1,1,1,1,1,1,34,12,12,12,12,12,12,12,12,12,12,12,12,12,12,12,23,1],[1,
1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1],[1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1]]
}]
};
Level13Resources=[new ig.Image("media/graphics/sprites/game/bg.png"),new ig.Image("media/graphics/sprites/blocker/tileset-small.png")]
});
ig.baked=!0;

ig.module("game.entities.obs-up-down").requires("game.entities.plain-box2d").defines(function(){
EntityObsUpDown=EntityPlainBox2d.extend({
gravityFactor:0,type:ig.Entity.TYPE.B,checkAgainst:ig.Entity.TYPE.B,zIndex:1,sc:2,size:{
x:100,y:10
},gamePaused:!1,scX:1,scY:1,box2dType:0,dynamicType:1,density:4,friction:0.3,restitution:0.1,mass:1,INERTIA:3.8E-4,ANGULAR_DAMPING:0.715,im:new ig.Image("media/graphics/sprites/blocker/pully.png"),name:"pin",moveUp:!1,topY:0,bottomY:100,speed:5,broken:!1,init:function(b,
c,d){
d.sizeX&&(this.size.x=d.sizeX);
d.sizeY&&(this.size.y=d.sizeY);
d.moveUp&&(this.moveUp=Boolean(d.moveUp));
this.oriStat();
this.parent(b,c,d);
ig.global.wm||(this.body.IsFixedRotation(!0),this.body.fixedRotation=!0)
},ready:function(){

},oriStat:function(){
this.animSheet=new ig.AnimationSheet(this.im.path,this.size.x,this.size.y);
this.addAnim("idle",0.03,[0],!0);
this.currentAnim=this.anims.idle
},tweenF:function(){

},update:function(){
ig.global.wm||(this.parent(),!0==this.moveUp?this.pos.y<this.topY?
this.moveUp=!1:this.body.SetLinearVelocity(new Box2D.Common.Math.b2Vec2(0,-this.speed)):!1==this.moveUp&&(this.pos.y>this.bottomY?this.moveUp=!0:this.body.SetLinearVelocity(new Box2D.Common.Math.b2Vec2(0,this.speed))))
},draw:function(){
this.parent()
}
})
});
ig.baked=!0;

ig.module("game.levels.14").requires("impact.image","game.entities.game-control","game.entities.obs-up-down","game.entities.enemy","game.entities.player").defines(function(){
Level14={
entities:[{
type:"EntityGameControl",x:0,y:0,settings:{
explodeSize:80,star3:10,star2:20,star1:30
}
},{
type:"EntityObsUpDown",x:172,y:164,settings:{
topY:84,bottomY:400,speed:5,sizeX:80
}
},{
type:"EntityObsUpDown",x:292,y:96,settings:{
sizeX:80,bottomY:400,topY:84,speed:5
}
},{
type:"EntityObsUpDown",x:412,y:236,settings:{
sizeX:80,
topY:84,bottomY:400,speed:5
}
},{
type:"EntityObsUpDown",x:528,y:404,settings:{
sizeX:80,topY:84,bottomY:400,speed:5
}
},{
type:"EntityEnemy",x:195,y:103.04
},{
type:"EntityEnemy",x:315,y:35.04
},{
type:"EntityEnemy",x:435,y:175.04
},{
type:"EntityEnemy",x:555,y:343.04
},{
type:"EntityPlayer",x:4,y:360
}],layer:[{
name:"bg",width:16,height:12,linkWithCollision:!1,visible:1,tilesetName:"media/graphics/sprites/game/bg.png",repeat:!1,preRender:!0,distance:"1",tilesize:40,foreground:!1,data:[[1,2,3,4,5,6,7,8,9,10,11,
12,13,14,15,16],[17,18,19,20,21,22,23,24,25,26,27,28,29,30,31,32],[33,34,35,36,37,38,39,40,41,42,43,44,45,46,47,48],[49,50,51,52,53,54,55,56,57,58,59,60,61,62,63,64],[65,66,67,68,69,70,71,72,73,74,75,76,77,78,79,80],[81,82,83,84,85,86,87,88,89,90,91,92,93,94,95,96],[97,98,99,100,101,102,103,104,105,106,107,108,109,110,111,112],[113,114,115,116,117,118,119,120,121,122,123,124,125,126,127,128],[129,130,131,132,133,134,135,136,137,138,139,140,141,142,143,144],[145,146,147,148,149,150,151,152,153,154,
155,156,157,158,159,160],[161,162,163,164,165,166,167,168,169,170,171,172,173,174,175,176],[177,178,179,180,181,182,183,184,185,186,187,188,189,190,191,192]]
},{
name:"collision",width:32,height:24,linkWithCollision:!1,visible:1,tilesetName:"",repeat:!1,preRender:!1,distance:1,tilesize:20,foreground:!1,data:[[0,0,0,0,0,0,0,0,0,0,0,0,0,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1],[0,0,0,0,0,0,0,0,0,0,0,0,0,1,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,1],[0,0,0,0,0,0,0,0,0,0,0,0,0,1,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,
0,1],[0,0,0,0,0,0,0,0,0,0,0,0,0,1,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,1],[0,0,0,0,0,0,0,0,0,0,0,0,0,1,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,1],[0,0,0,0,0,0,0,0,0,0,0,0,0,1,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,1],[0,0,0,0,0,0,0,0,0,0,0,0,0,1,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,1],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,1],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,1],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,1],[0,0,0,0,0,0,0,0,0,0,0,0,0,1,0,0,0,
0,0,0,0,0,0,0,0,0,0,0,0,0,0,1],[0,0,0,0,0,0,0,0,0,0,0,0,0,1,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,1],[0,0,0,0,0,0,0,0,0,0,0,0,0,1,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,1],[0,0,0,0,0,0,0,0,0,0,0,0,0,1,0,0,0,0,0,1,0,0,0,0,0,0,0,0,0,0,0,1],[0,0,0,0,0,0,0,0,0,0,0,0,0,1,0,0,0,0,0,1,0,0,0,0,0,0,0,0,0,0,0,1],[0,0,0,0,0,0,0,0,0,0,0,0,0,1,0,0,0,0,0,1,0,0,0,0,0,0,0,0,0,0,0,1],[0,0,0,0,0,0,0,0,0,0,0,0,0,1,0,0,0,0,0,1,0,0,0,0,0,1,0,0,0,0,0,1],[0,0,0,0,0,0,0,0,0,0,0,0,0,1,0,0,0,0,0,1,0,0,0,0,0,1,0,0,0,0,0,1],[0,0,0,0,
0,0,0,0,0,0,0,0,0,1,0,0,0,0,0,1,0,0,0,0,0,1,0,0,0,0,0,1],[0,0,0,0,0,0,0,0,0,0,0,0,0,1,0,0,0,0,0,1,0,0,0,0,0,1,0,0,0,0,0,1],[0,0,0,0,0,0,0,0,0,0,0,0,0,1,0,0,0,0,0,1,0,0,0,0,0,1,0,0,0,0,0,1],[1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0]]
},{
name:"fg",width:32,height:24,linkWithCollision:!1,visible:1,tilesetName:"media/graphics/sprites/blocker/tileset-small.png",
repeat:!1,preRender:!0,distance:"1",tilesize:20,foreground:!1,data:[[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,144,144,144,144,144,144,144,144,144,144,144,144,144,144,144,144,144],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,144,144,144,144,144,144,144,144,144,144,144,144,144,144,144,144,144,144],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,144,144,144,144,144,144,144,144,144,144,144,144,144,144,144,144,144,144],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,144,144,144,144,144,144,144,144,144,144,144,144,144,144,144,144,144,144],[0,0,0,0,0,0,0,0,0,0,0,0,0,
0,144,144,144,144,144,144,144,144,144,144,144,144,144,144,144,144,144,144],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,144,144,144,144,144,144,144,144,144,144,144,144,144,144,144,144,144,144],[0,0,0,0,0,0,0,0,0,0,0,0,0,144,144,144,144,144,144,144,144,144,144,144,144,144,144,144,144,144,144,144],[0,0,0,0,0,0,0,0,0,0,0,0,0,144,144,144,144,144,144,144,144,144,144,144,144,144,144,144,144,144,144,144],[0,0,0,0,0,0,0,0,0,0,0,0,0,144,144,144,144,144,144,144,144,144,144,144,144,144,144,144,144,144,144,144],[0,0,0,0,0,0,
0,0,0,0,0,0,0,144,144,144,144,144,144,144,144,144,144,144,144,144,144,144,144,144,144,144],[0,0,0,0,0,0,0,0,0,0,0,0,0,144,144,144,144,144,144,144,144,144,144,144,144,144,144,144,144,144,144,144],[0,0,0,0,0,0,0,0,0,0,0,0,0,144,144,144,144,144,144,144,144,144,144,144,144,144,144,144,144,144,144,144],[0,0,0,0,0,0,0,0,0,0,0,0,0,144,144,144,144,144,144,144,144,144,144,144,144,144,144,144,144,144,144,144],[0,0,0,0,0,0,0,0,0,0,0,0,0,144,144,144,144,144,144,144,144,144,144,144,144,144,144,144,144,144,144,
144],[0,0,0,0,0,0,0,0,0,0,0,0,0,144,144,144,144,144,144,144,144,144,144,144,144,144,144,144,144,144,144,144],[0,0,0,0,0,0,0,0,0,0,0,0,0,144,144,144,144,144,144,144,144,144,144,144,144,144,144,144,144,144,144,144],[0,0,0,0,0,0,0,0,0,0,0,0,0,144,144,144,144,144,144,144,144,144,144,144,144,144,144,144,144,144,144,144],[0,0,0,0,0,0,0,0,0,0,0,0,0,144,144,144,144,144,144,144,144,144,144,144,144,144,144,144,144,144,144,144],[0,0,0,0,0,0,0,0,0,0,0,0,0,144,144,144,144,144,144,144,144,144,144,144,144,144,144,
144,144,144,144,144],[0,0,0,0,0,0,0,0,0,0,0,0,0,144,144,144,144,144,144,144,144,144,144,144,144,144,144,144,144,144,144,144],[0,0,0,0,0,0,0,0,0,0,0,0,0,144,144,144,144,144,144,144,144,144,144,144,144,144,144,144,144,144,144,144],[12,12,12,12,12,12,12,12,12,12,12,12,12,12,12,12,12,12,12,12,12,12,12,12,12,12,12,12,12,12,12,12],[1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1],[1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1]]
},{
name:"building",width:32,height:24,linkWithCollision:!1,
visible:1,tilesetName:"media/graphics/sprites/blocker/brickset.png",repeat:!1,preRender:!0,distance:"1",tilesize:20,foreground:!1,data:[[0,0,0,0,0,0,0,0,0,0,0,0,0,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1],[0,0,0,0,0,0,0,0,0,0,0,0,0,1,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,1],[0,0,0,0,0,0,0,0,0,0,0,0,0,1,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,1],[0,0,0,0,0,0,0,0,0,0,0,0,0,1,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,1],[0,0,0,0,0,0,0,0,0,0,0,0,0,1,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,1],[0,0,0,0,0,0,0,0,0,0,0,0,0,1,0,0,0,
0,0,0,0,0,0,0,0,0,0,0,0,0,0,1],[0,0,0,0,0,0,0,0,0,0,0,0,0,1,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,1],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,1],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,1],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,1],[0,0,0,0,0,0,0,0,0,0,0,0,0,1,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,1],[0,0,0,0,0,0,0,0,0,0,0,0,0,1,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,1],[0,0,0,0,0,0,0,0,0,0,0,0,0,1,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,1],[0,0,0,0,
0,0,0,0,0,0,0,0,0,1,0,0,0,0,0,1,0,0,0,0,0,0,0,0,0,0,0,1],[0,0,0,0,0,0,0,0,0,0,0,0,0,1,0,0,0,0,0,1,0,0,0,0,0,0,0,0,0,0,0,1],[0,0,0,0,0,0,0,0,0,0,0,0,0,1,0,0,0,0,0,1,0,0,0,0,0,0,0,0,0,0,0,1],[0,0,0,0,0,0,0,0,0,0,0,0,0,1,0,0,0,0,0,1,0,0,0,0,0,1,0,0,0,0,0,1],[0,0,0,0,0,0,0,0,0,0,0,0,0,1,0,0,0,0,0,1,0,0,0,0,0,1,0,0,0,0,0,1],[0,0,0,0,0,0,0,0,0,0,0,0,0,1,0,0,0,0,0,1,0,0,0,0,0,1,0,0,0,0,0,1],[0,0,0,0,0,0,0,0,0,0,0,0,0,1,0,0,0,0,0,1,0,0,0,0,0,1,0,0,0,0,0,1],[0,0,0,0,0,0,0,0,0,0,0,0,0,1,0,0,0,0,0,1,0,0,0,0,
0,1,0,0,0,0,0,1],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0]]
}]
};
Level14Resources=[new ig.Image("media/graphics/sprites/game/bg.png"),new ig.Image("media/graphics/sprites/blocker/tileset-small.png"),new ig.Image("media/graphics/sprites/blocker/brickset.png")]
});
ig.baked=!0;

ig.module("game.levels.15").requires("impact.image","game.entities.game-control","game.entities.obs-fan","game.entities.obs-up-down","game.entities.enemy","game.entities.player").defines(function(){
Level15={
entities:[{
type:"EntityGameControl",x:0,y:0,settings:{
explodeSize:25,star3:10,star2:20,star1:30
}
},{
type:"EntityObsFan",x:400,y:212,settings:{
name:"fan7"
}
},{
type:"EntityObsUpDown",x:324,y:300,settings:{
sizeX:60,topY:48,bottomY:320,speed:5
}
},{
type:"EntityObsUpDown",x:556,y:48,settings:{
topY:48,bottomY:320,
sizeX:60,speed:5
}
},{
type:"EntityEnemy",x:574,y:359.04
},{
type:"EntityEnemy",x:415,y:359.04
},{
type:"EntityEnemy",x:335,y:359.04
},{
type:"EntityEnemy",x:494,y:359.04
},{
type:"EntityPlayer",x:4,y:360
}],layer:[{
name:"bg",width:16,height:12,linkWithCollision:!1,visible:1,tilesetName:"media/graphics/sprites/game/bg.png",repeat:!1,preRender:!0,distance:"1",tilesize:40,foreground:!1,data:[[1,2,3,4,5,6,7,8,9,10,11,12,13,14,15,16],[17,18,19,20,21,22,23,24,25,26,27,28,29,30,31,32],[33,34,35,36,37,38,39,40,41,42,
43,44,45,46,47,48],[49,50,51,52,53,54,55,56,57,58,59,60,61,62,63,64],[65,66,67,68,69,70,71,72,73,74,75,76,77,78,79,80],[81,82,83,84,85,86,87,88,89,90,91,92,93,94,95,96],[97,98,99,100,101,102,103,104,105,106,107,108,109,110,111,112],[113,114,115,116,117,118,119,120,121,122,123,124,125,126,127,128],[129,130,131,132,133,134,135,136,137,138,139,140,141,142,143,144],[145,146,147,148,149,150,151,152,153,154,155,156,157,158,159,160],[161,162,163,164,165,166,167,168,169,170,171,172,173,174,175,176],[177,
178,179,180,181,182,183,184,185,186,187,188,189,190,191,192]]
},{
name:"collision",width:32,height:24,linkWithCollision:!1,visible:1,tilesetName:"",repeat:!1,preRender:!1,distance:1,tilesize:20,foreground:!1,data:[[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,1],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,1],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,1],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,1],[0,0,0,0,0,0,0,0,0,0,0,0,
0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,1],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,1],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,1],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,1],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,1],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,1],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,1,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,1],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,1,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,1],
[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,1,0,0,0,0,0,0,0,1,0,0,0,0,0,0,0,1],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,1,0,0,0,0,0,0,0,1,0,0,0,0,0,0,0,1],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,1,0,0,0,0,0,0,0,1,0,0,0,0,0,0,0,1],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,1,0,0,0,0,0,0,0,1,0,0,0,0,0,0,0,1],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,1,0,0,0,0,0,0,0,1,0,0,0,0,0,0,0,1],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,1,0,0,0,1,0,0,0,1,0,0,0,1,0,0,0,1],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,1,0,0,0,1,0,0,0,1,0,0,0,1,0,0,0,1],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,1,0,0,0,
1,0,0,0,1,0,0,0,1,0,0,0,1],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,1,0,0,0,1,0,0,0,1,0,0,0,1,0,0,0,1],[1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0]]
},{
name:"fg",width:32,height:24,linkWithCollision:!1,visible:1,tilesetName:"media/graphics/sprites/blocker/tileset-small.png",repeat:!1,preRender:!0,distance:"1",tilesize:20,foreground:!1,data:[[0,0,0,0,0,0,0,0,
0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,
0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,
0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[12,12,12,12,12,12,12,12,12,12,12,12,12,12,12,12,12,12,12,12,12,12,12,12,12,12,12,12,12,12,12,12],[1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,
1,1,1,1,1,1,1,1,1,1,1,1,1],[1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1]]
},{
name:"building",width:32,height:24,linkWithCollision:!1,visible:1,tilesetName:"media/graphics/sprites/blocker/brickset.png",repeat:!1,preRender:!0,distance:"1",tilesize:20,foreground:!1,data:[[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,1],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,1],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,1],[0,0,0,0,0,0,0,
0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,1],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,1],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,1],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,1],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,1],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,1],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,1],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,1,0,0,0,0,0,0,0,0,0,0,0,
0,0,0,0,1],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,1,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,1],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,1,0,0,0,0,0,0,0,1,0,0,0,0,0,0,0,1],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,1,0,0,0,0,0,0,0,1,0,0,0,0,0,0,0,1],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,1,0,0,0,0,0,0,0,1,0,0,0,0,0,0,0,1],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,1,0,0,0,0,0,0,0,1,0,0,0,0,0,0,0,1],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,1,0,0,0,0,0,0,0,1,0,0,0,0,0,0,0,1],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,1,0,0,0,1,0,0,0,1,0,0,0,1,0,0,0,1],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,
0,1,0,0,0,1,0,0,0,1,0,0,0,1,0,0,0,1],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,1,0,0,0,1,0,0,0,1,0,0,0,1,0,0,0,1],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,1,0,0,0,1,0,0,0,1,0,0,0,1,0,0,0,1],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0]]
}]
};
Level15Resources=[new ig.Image("media/graphics/sprites/game/bg.png"),new ig.Image("media/graphics/sprites/blocker/tileset-small.png"),
new ig.Image("media/graphics/sprites/blocker/brickset.png")]
});
ig.baked=!0;

ig.module("game.levels.16").requires("impact.image","game.entities.obs-up-down","game.entities.game-control","game.entities.obs-tnt","game.entities.enemy","game.entities.player").defines(function(){
Level16={
entities:[{
type:"EntityObsUpDown",x:261,y:120,settings:{
sizeX:38,topY:120,bottomY:400
}
},{
type:"EntityGameControl",x:0,y:0,settings:{
explodeSize:80,star3:5,star2:10,star1:15
}
},{
type:"EntityObsTnt",x:408,y:259
},{
type:"EntityObsTnt",x:416,y:379
},{
type:"EntityObsTnt",x:308,y:259
},{
type:"EntityEnemy",
x:345,y:139.04
},{
type:"EntityObsTnt",x:440,y:159
},{
type:"EntityEnemy",x:345,y:359.04
},{
type:"EntityEnemy",x:485,y:259.04
},{
type:"EntityObsTnt",x:508,y:379
},{
type:"EntityPlayer",x:4,y:360
}],layer:[{
name:"bg",width:16,height:12,linkWithCollision:!1,visible:1,tilesetName:"media/graphics/sprites/game/bg.png",repeat:!1,preRender:!0,distance:"1",tilesize:40,foreground:!1,data:[[1,2,3,4,5,6,7,8,9,10,11,12,13,14,15,16],[17,18,19,20,21,22,23,24,25,26,27,28,29,30,31,32],[33,34,35,36,37,38,39,40,41,42,43,44,
45,46,47,48],[49,50,51,52,53,54,55,56,57,58,59,60,61,62,63,64],[65,66,67,68,69,70,71,72,73,74,75,76,77,78,79,80],[81,82,83,84,85,86,87,88,89,90,91,92,93,94,95,96],[97,98,99,100,101,102,103,104,105,106,107,108,109,110,111,112],[113,114,115,116,117,118,119,120,121,122,123,124,125,126,127,128],[129,130,131,132,133,134,135,136,137,138,139,140,141,142,143,144],[145,146,147,148,149,150,151,152,153,154,155,156,157,158,159,160],[161,162,163,164,165,166,167,168,169,170,171,172,173,174,175,176],[177,178,179,
180,181,182,183,184,185,186,187,188,189,190,191,192]]
},{
name:"collision",width:32,height:24,linkWithCollision:!1,visible:1,tilesetName:"",repeat:!1,preRender:!1,distance:1,tilesize:20,foreground:!1,data:[[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,1,24,0,0,0,0,
2,1,1,1,1,1,1,1,1,1,1,24,0,0,0,2],[0,0,0,0,0,0,0,0,0,0,13,1,24,0,0,2,1,1,1,1,1,1,1,1,1,1,1,1,0,0,10,1],[0,0,0,0,0,0,0,0,0,0,0,13,1,0,0,1,35,0,0,0,0,0,0,0,16,17,18,35,0,0,21,1],[0,0,0,0,0,0,0,0,0,0,0,0,1,0,0,1,0,0,0,0,0,0,0,0,0,0,0,0,0,2,1,1],[0,0,0,0,0,0,0,0,0,0,0,0,1,0,0,1,0,0,0,0,0,0,0,0,0,0,0,0,0,14,15,1],[0,0,0,0,0,0,0,0,0,0,0,0,1,0,0,1,24,0,0,0,0,0,0,0,0,0,0,0,0,0,0,1],[0,0,0,0,0,0,0,0,0,0,0,0,1,0,0,13,1,1,1,1,1,1,1,1,1,1,1,24,0,0,0,1],[0,0,0,0,0,0,0,0,0,0,0,0,1,0,0,0,0,0,0,0,0,0,0,0,0,0,13,
1,0,0,0,1],[0,0,0,0,0,0,0,0,0,0,0,0,1,0,0,0,0,0,0,0,0,0,0,0,0,0,0,1,0,0,0,1],[0,0,0,0,0,0,0,0,0,0,0,0,1,0,0,0,0,0,0,0,0,0,0,0,0,0,0,1,0,0,0,1],[0,0,0,0,0,0,0,0,0,0,0,0,1,0,0,0,0,0,0,0,0,0,0,0,0,0,0,1,0,0,0,1],[0,0,0,0,0,0,0,0,0,0,0,0,1,0,0,1,1,1,1,1,1,1,1,1,0,0,2,1,0,0,0,1],[0,0,0,0,0,0,0,0,0,0,0,0,1,0,0,1,1,1,1,1,1,1,1,1,1,1,1,35,0,0,0,1],[0,0,0,0,0,0,0,0,0,0,0,0,1,0,0,1,35,0,0,0,0,0,0,0,0,0,0,0,0,0,0,1],[0,0,0,0,0,0,0,0,0,0,0,0,1,0,0,1,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,1],[0,0,0,0,0,0,0,0,0,0,0,0,1,
0,0,1,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,1],[0,0,0,0,0,0,0,0,0,0,0,0,1,0,0,1,24,0,0,0,0,0,0,0,0,0,0,0,0,0,2,1],[1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0]]
},{
name:"fg",width:32,height:24,linkWithCollision:!1,visible:1,tilesetName:"media/graphics/sprites/blocker/tileset-small.png",repeat:!1,preRender:!0,distance:"1",tilesize:20,foreground:!1,data:[[0,
0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,144,144,144,144,144,144,0,0,0,0,0,0,0,0,0,0,144,144,144,144,144],[0,0,0,0,0,0,0,0,0,0,0,0,144,144,144,144,144,0,0,0,0,0,0,0,0,0,0,144,144,144,144,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,144,144,0,144,144,144,144,144,144,144,144,
144,144,144,144,144,144,144,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,144,144,0,144,144,144,144,144,144,144,144,144,144,144,144,144,144,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,144,144,0,144,144,144,144,144,144,144,144,144,144,144,144,144,144,144,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,144,144,0,144,144,144,144,144,144,144,144,144,144,144,144,144,144,144,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,144,144,144,0,0,0,0,0,0,0,0,0,0,0,144,144,144,144,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,144,144,144,144,144,144,144,144,144,144,144,144,144,144,0,144,144,
144,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,144,144,144,144,144,144,144,144,144,144,144,144,144,144,0,144,144,144,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,144,144,144,144,144,144,144,144,144,144,144,144,144,144,0,144,144,144,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,144,144,144,144,144,144,144,144,144,144,144,144,144,144,0,144,144,144,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,144,144,0,0,0,0,0,0,0,0,0,144,144,144,0,144,144,144,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,144,144,0,0,0,0,0,0,0,0,0,0,0,0,144,144,144,144,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,144,144,
0,144,144,144,144,144,144,144,144,144,144,144,144,144,144,144,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,144,144,0,144,144,144,144,144,144,144,144,144,144,144,144,144,144,144,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,144,144,0,144,144,144,144,144,144,144,144,144,144,144,144,144,144,144,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,144,144,0,144,144,144,144,144,144,144,144,144,144,144,144,144,144,144,0],[12,12,12,12,12,12,12,12,12,12,12,12,12,12,12,12,12,12,12,12,12,12,12,12,12,12,12,12,12,12,12,12],[1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,
1,1,1,1,1,1,1,1,1,1,1,1,1],[1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1]]
},{
name:"building",width:32,height:24,linkWithCollision:!1,visible:1,tilesetName:"media/graphics/sprites/blocker/brickset.png",repeat:!1,preRender:!0,distance:"1",tilesize:20,foreground:!1,data:[[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,
0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,1,24,0,0,0,0,2,1,1,1,1,1,1,1,1,1,1,24,0,0,0,2],[0,0,0,0,0,0,0,0,0,0,13,1,24,0,0,2,1,1,1,1,1,1,1,1,1,1,1,1,0,0,10,1],[0,0,0,0,0,0,0,0,0,0,0,13,1,0,0,1,35,0,0,0,0,0,0,0,16,17,18,35,0,0,21,1],[0,0,0,0,0,0,0,0,0,0,0,0,1,0,0,1,0,0,0,0,0,0,0,0,0,0,0,0,0,2,1,1],[0,0,0,0,0,0,0,0,0,0,0,0,1,0,0,1,0,0,0,0,0,0,0,0,0,0,0,0,0,14,15,1],[0,0,0,0,0,0,0,0,0,0,0,0,1,0,0,1,24,0,0,0,0,0,0,0,0,0,0,0,0,0,0,1],[0,0,0,0,0,0,0,0,0,0,0,0,1,0,0,13,1,1,1,
1,1,1,1,1,1,1,1,24,0,0,0,1],[0,0,0,0,0,0,0,0,0,0,0,0,1,0,0,0,0,0,0,0,0,0,0,0,0,0,13,1,0,0,0,1],[0,0,0,0,0,0,0,0,0,0,0,0,1,0,0,0,0,0,0,0,0,0,0,0,0,0,0,1,0,0,0,1],[0,0,0,0,0,0,0,0,0,0,0,0,1,0,0,0,0,0,0,0,0,0,0,0,0,0,0,1,0,0,0,1],[0,0,0,0,0,0,0,0,0,0,0,0,1,0,0,0,0,0,0,0,0,0,0,0,0,0,0,1,0,0,0,1],[0,0,0,0,0,0,0,0,0,0,0,0,1,0,0,1,1,1,1,1,1,1,1,1,0,0,2,1,0,0,0,1],[0,0,0,0,0,0,0,0,0,0,0,0,1,0,0,1,1,1,1,1,1,1,1,1,1,1,1,35,0,0,0,1],[0,0,0,0,0,0,0,0,0,0,0,0,1,0,0,1,35,0,0,0,0,0,0,0,0,0,0,0,0,0,0,1],[0,0,0,0,
0,0,0,0,0,0,0,0,1,0,0,1,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,1],[0,0,0,0,0,0,0,0,0,0,0,0,1,0,0,1,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,1],[0,0,0,0,0,0,0,0,0,0,0,0,1,0,0,1,24,0,0,0,0,0,0,0,0,0,0,0,0,0,2,1],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0]]
}]
};
Level16Resources=[new ig.Image("media/graphics/sprites/game/bg.png"),new ig.Image("media/graphics/sprites/blocker/tileset-small.png"),
new ig.Image("media/graphics/sprites/blocker/brickset.png")]
});
ig.baked=!0;

ig.module("game.levels.17").requires("impact.image","game.entities.game-control","game.entities.obs-pully-pair","game.entities.obs-box","game.entities.enemy","game.entities.player").defines(function(){
Level17={
entities:[{
type:"EntityGameControl",x:0,y:0,settings:{
explodeSize:60,star3:4,star2:6,star1:10
}
},{
type:"EntityObsPullyPair",x:268,y:10,settings:{
gap:80,plankSize:80,ropeLength:450
}
},{
type:"EntityObsBox",x:130,y:59
},{
type:"EntityObsBox",x:130,y:18
},{
type:"EntityEnemy",x:385,y:355.04
},{
type:"EntityEnemy",
x:537,y:359.04
},{
type:"EntityPlayer",x:4,y:124
}],layer:[{
name:"bg",width:16,height:12,linkWithCollision:!1,visible:1,tilesetName:"media/graphics/sprites/game/bg.png",repeat:!1,preRender:!0,distance:"1",tilesize:40,foreground:!1,data:[[1,2,3,4,5,6,7,8,9,10,11,12,13,14,15,16],[17,18,19,20,21,22,23,24,25,26,27,28,29,30,31,32],[33,34,35,36,37,38,39,40,41,42,43,44,45,46,47,48],[49,50,51,52,53,54,55,56,57,58,59,60,61,62,63,64],[65,66,67,68,69,70,71,72,73,74,75,76,77,78,79,80],[81,82,83,84,85,86,87,88,89,
90,91,92,93,94,95,96],[97,98,99,100,101,102,103,104,105,106,107,108,109,110,111,112],[113,114,115,116,117,118,119,120,121,122,123,124,125,126,127,128],[129,130,131,132,133,134,135,136,137,138,139,140,141,142,143,144],[145,146,147,148,149,150,151,152,153,154,155,156,157,158,159,160],[161,162,163,164,165,166,167,168,169,170,171,172,173,174,175,176],[177,178,179,180,181,182,183,184,185,186,187,188,189,190,191,192]]
},{
name:"collision",width:32,height:24,linkWithCollision:!1,visible:1,tilesetName:"",repeat:!1,
preRender:!1,distance:1,tilesize:20,foreground:!1,data:[[0,0,0,0,0,0,0,0,0,0,0,0,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,1,0,0,0,0,0,0,0,0,0,0,0,0,1],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,1,0,0,0,0,0,0,0,0,0,0,0,0,1],[0,0,0,0,0,0,0,0,0,0,0,0,1,24,0,0,0,0,1,0,0,0,0,0,0,0,0,0,0,0,0,1],[0,0,0,0,0,0,0,0,0,0,0,0,1,1,24,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,1],[0,0,0,0,0,0,1,1,1,0,0,0,1,13,1,24,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,1],[0,0,0,0,0,0,0,0,0,0,0,0,1,0,13,1,0,0,0,0,0,0,
0,0,0,0,0,0,0,0,0,1],[0,0,0,0,0,0,0,0,0,0,0,0,1,0,0,0,0,0,0,0,1,25,26,0,0,0,0,0,0,0,0,1],[0,0,0,0,0,0,0,0,0,0,0,0,1,0,0,0,0,0,0,0,0,14,15,27,28,29,0,0,0,0,0,1],[1,1,1,1,0,0,0,0,0,0,0,0,1,0,0,0,0,0,0,0,0,0,0,16,17,18,1,1,0,0,0,1],[0,0,0,0,0,0,0,0,0,0,0,0,1,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,1],[0,0,0,0,0,0,0,0,0,0,0,0,1,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,1],[0,0,0,0,0,0,0,0,0,0,0,0,1,0,0,0,0,0,0,0,0,0,0,0,0,1,0,0,0,0,0,1],[0,0,0,0,0,0,0,0,0,0,0,0,1,0,0,0,0,0,0,0,0,0,0,0,0,1,0,0,0,0,0,1],[0,0,0,0,
0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,1,0,0,0,0,0,1],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,1,0,0,0,0,0,1],[0,0,0,0,0,0,0,0,0,0,0,0,1,1,1,1,1,1,1,1,1,1,1,1,1,1,0,0,0,0,0,1],[0,0,0,0,0,0,0,0,0,0,0,0,1,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,1],[0,0,0,0,0,0,0,0,0,0,0,0,1,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,1],[0,0,0,0,0,0,0,0,0,0,0,0,1,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,1],[0,0,0,0,0,0,0,0,0,0,0,0,1,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,2,1],[1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,
1,1,1,1,1,1,1,1],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0]]
},{
name:"fg",width:32,height:24,linkWithCollision:!1,visible:1,tilesetName:"media/graphics/sprites/blocker/tileset-small.png",repeat:!1,preRender:!0,distance:"1",tilesize:20,foreground:!1,data:[[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,144,144,144,144,144,144,144,144,144,0],[0,0,0,0,0,0,0,0,0,0,0,0,144,144,144,144,144,144,144,144,144,144,144,144,144,
144,144,144,144,144,144,0],[0,0,0,0,0,0,0,0,0,0,0,0,144,144,144,144,144,144,144,144,144,144,144,144,144,144,144,144,144,144,144,0],[0,0,0,0,0,0,0,0,0,0,0,0,144,144,144,144,144,144,144,144,144,144,144,144,144,144,144,144,144,144,144,0],[0,0,0,0,0,0,0,0,0,0,0,0,144,144,144,144,144,144,144,144,144,144,144,144,144,144,144,144,144,144,144,0],[0,0,0,0,0,0,67,76,68,0,0,0,144,144,144,144,144,144,144,144,144,144,144,144,144,144,144,144,144,144,144,0],[0,0,0,0,0,0,0,0,0,0,0,0,144,144,144,144,144,144,144,144,
144,144,144,144,144,144,144,144,144,144,144,0],[0,0,0,0,0,0,0,0,0,0,0,0,144,144,144,144,144,144,144,144,144,144,144,144,144,144,144,144,144,144,144,0],[0,0,0,0,0,0,0,0,0,0,0,0,144,144,144,144,144,144,144,144,144,144,144,144,144,144,144,144,144,144,144,0],[67,76,76,68,0,0,0,0,0,0,0,0,144,144,144,144,144,144,144,144,144,144,144,144,144,144,144,144,144,144,144,0],[0,0,0,0,0,0,0,0,0,0,0,0,144,144,144,144,144,144,144,144,144,144,144,144,144,144,144,144,144,144,144,0],[0,0,0,0,0,0,0,0,0,0,0,0,144,144,144,
144,144,144,144,144,144,144,144,144,144,144,144,144,144,144,144,0],[0,0,0,0,0,0,0,0,0,0,0,0,144,144,144,144,144,144,144,144,144,144,144,144,144,144,144,144,144,144,144,0],[0,0,0,0,0,0,0,0,0,0,0,0,144,144,144,144,144,144,144,144,144,144,144,144,144,144,144,144,144,144,144,0],[0,0,0,0,0,0,0,0,0,0,0,0,144,144,144,144,144,144,144,144,144,144,144,144,144,144,144,144,144,144,144,0],[0,0,0,0,0,0,0,0,0,0,0,0,144,144,144,144,144,144,144,144,144,144,144,144,144,144,144,144,144,144,144,0],[0,0,0,0,0,0,0,0,0,
0,0,0,144,144,144,144,144,144,144,144,144,144,144,144,144,144,144,144,144,144,144,0],[0,0,0,0,0,0,0,0,0,0,0,0,144,144,144,144,144,144,144,144,144,144,144,144,144,144,144,144,144,144,144,0],[0,0,0,0,0,0,0,0,0,0,0,0,144,144,144,144,144,144,144,144,144,144,144,144,144,144,144,144,144,144,144,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,144,144,144,144,144,144,144,144,144,144,144,144,144,144,144,144,144,144,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,144,144,144,144,144,144,144,144,144,144,144,144,144,144,144,144,144,144,0],[12,
12,12,12,12,12,12,12,12,12,12,12,12,12,12,12,12,12,12,12,12,12,12,12,12,12,12,12,12,12,12,12],[1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1],[1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1]]
},{
name:"building",width:32,height:24,linkWithCollision:!1,visible:1,tilesetName:"media/graphics/sprites/blocker/brickset.png",repeat:!1,preRender:!0,distance:"1",tilesize:20,foreground:!1,data:[[0,0,0,0,0,0,0,0,0,0,0,0,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1],[0,0,0,0,0,0,0,
0,0,0,0,0,0,0,0,0,0,0,1,0,0,0,0,0,0,0,0,0,0,0,0,1],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,1,0,0,0,0,0,0,0,0,0,0,0,0,1],[0,0,0,0,0,0,0,0,0,0,0,0,1,24,0,0,0,0,1,0,0,0,0,0,0,0,0,0,0,0,0,1],[0,0,0,0,0,0,0,0,0,0,0,0,1,1,24,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,1],[0,0,0,0,0,0,0,0,0,0,0,0,1,13,1,24,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,1],[0,0,0,0,0,0,0,0,0,0,0,0,1,0,13,1,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,1],[0,0,0,0,0,0,0,0,0,0,0,0,1,0,0,0,0,0,0,0,1,25,26,0,0,0,0,0,0,0,0,1],[0,0,0,0,0,0,0,0,0,0,0,0,1,0,0,0,0,0,0,0,0,14,15,
27,28,29,0,0,0,0,0,1],[0,0,0,0,0,0,0,0,0,0,0,0,1,0,0,0,0,0,0,0,0,0,0,16,17,18,1,1,0,0,0,1],[0,0,0,0,0,0,0,0,0,0,0,0,1,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,1],[0,0,0,0,0,0,0,0,0,0,0,0,1,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,1],[0,0,0,0,0,0,0,0,0,0,0,0,1,0,0,0,0,0,0,0,0,0,0,0,0,1,0,0,0,0,0,1],[0,0,0,0,0,0,0,0,0,0,0,0,1,0,0,0,0,0,0,0,0,0,0,0,0,1,0,0,0,0,0,1],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,1,0,0,0,0,0,1],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,1,0,0,0,0,0,1],[0,0,0,0,0,0,0,
0,0,0,0,0,1,1,1,1,1,1,1,1,1,1,1,1,1,1,0,0,0,0,0,1],[0,0,0,0,0,0,0,0,0,0,0,0,1,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,1],[0,0,0,0,0,0,0,0,0,0,0,0,1,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,1],[0,0,0,0,0,0,0,0,0,0,0,0,1,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,1],[0,0,0,0,0,0,0,0,0,0,0,0,1,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,2,1],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,
0,0,0,0,0]]
}]
};
Level17Resources=[new ig.Image("media/graphics/sprites/game/bg.png"),new ig.Image("media/graphics/sprites/blocker/tileset-small.png"),new ig.Image("media/graphics/sprites/blocker/brickset.png")]
});
ig.baked=!0;

ig.module("game.levels.18").requires("impact.image","game.entities.obs-pully-pair","game.entities.game-control","game.entities.obs-fan","game.entities.obs-box","game.entities.enemy","game.entities.obs-tnt","game.entities.player").defines(function(){
Level18={
entities:[{
type:"EntityObsPullyPair",x:443,y:150,settings:{
gap:80,plankSize:55,ropeLength:310,knotHeight:130
}
},{
type:"EntityGameControl",x:0,y:0,settings:{
tntSize:120,star3:4,star2:8,star1:12
}
},{
type:"EntityObsFan",x:144,y:352,settings:{
sizeX:170
}
},
{
type:"EntityObsBox",x:264,y:308,settings:{
sleepAtStart:0,sleepVel:0,density:0.1,mass:0.1
}
},{
type:"EntityObsBox",x:111,y:180,settings:{
mass:1,density:1
}
},{
type:"EntityEnemy",x:575,y:359.04
},{
type:"EntityEnemy",x:575,y:139.04
},{
type:"EntityObsBox",x:310,y:160,settings:{
density:0.1,mass:0.1
}
},{
type:"EntityObsBox",x:112,y:140,settings:{
mass:1,density:1
}
},{
type:"EntityObsBox",x:111,y:220,settings:{
density:1,mass:1
}
},{
type:"EntityObsTnt",x:510,y:265,settings:{
density:0.05,mass:0.05
}
},{
type:"EntityPlayer",
x:8,y:220
}],layer:[{
name:"bg",width:16,height:12,linkWithCollision:!1,visible:1,tilesetName:"media/graphics/sprites/game/bg.png",repeat:!1,preRender:!0,distance:"1",tilesize:40,foreground:!1,data:[[1,2,3,4,5,6,7,8,9,10,11,12,13,14,15,16],[17,18,19,20,21,22,23,24,25,26,27,28,29,30,31,32],[33,34,35,36,37,38,39,40,41,42,43,44,45,46,47,48],[49,50,51,52,53,54,55,56,57,58,59,60,61,62,63,64],[65,66,67,68,69,70,71,72,73,74,75,76,77,78,79,80],[81,82,83,84,85,86,87,88,89,90,91,92,93,94,95,96],[97,98,99,100,
101,102,103,104,105,106,107,108,109,110,111,112],[113,114,115,116,117,118,119,120,121,122,123,124,125,126,127,128],[129,130,131,132,133,134,135,136,137,138,139,140,141,142,143,144],[145,146,147,148,149,150,151,152,153,154,155,156,157,158,159,160],[161,162,163,164,165,166,167,168,169,170,171,172,173,174,175,176],[177,178,179,180,181,182,183,184,185,186,187,188,189,190,191,192]]
},{
name:"collision",width:32,height:24,linkWithCollision:!1,visible:1,tilesetName:"",repeat:!1,preRender:!1,distance:1,tilesize:20,
foreground:!1,data:[[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,1,1,1,1,1,1,1,1,1,0,1,0,1,1,1,1,1,1,1,1],[0,0,0,0,0,0,0,0,0,0,0,0,1,0,0,0,0,0,0,0,1,0,1,0,0,0,0,0,0,0,0,1],[0,0,0,0,0,0,0,0,0,
0,0,0,1,0,0,0,0,0,0,0,1,0,1,0,0,0,0,0,0,0,0,1],[0,0,0,0,0,0,0,0,0,0,0,0,1,0,0,0,0,0,0,0,1,0,1,0,0,0,0,0,0,0,0,1],[0,0,0,0,0,0,0,0,0,0,0,0,1,0,0,0,0,0,0,0,1,0,1,0,0,0,0,0,0,0,0,1],[0,0,0,0,0,0,0,0,0,0,0,0,1,0,0,0,1,0,0,0,1,0,1,1,1,0,0,0,1,1,1,1],[0,0,0,0,0,0,0,0,0,0,0,0,1,0,0,0,1,0,0,0,1,0,0,0,0,0,0,0,0,0,0,1],[0,0,0,0,0,0,0,0,0,0,0,0,1,0,0,0,1,0,0,0,1,0,0,0,0,0,0,0,0,0,0,1],[0,0,0,0,0,1,1,1,0,0,0,0,1,0,0,0,1,0,0,0,1,0,0,0,0,0,0,0,0,0,0,1],[1,1,1,1,0,0,0,0,0,0,0,0,1,0,0,0,1,0,0,0,1,0,0,0,0,0,0,0,0,
0,0,1],[0,0,0,1,0,0,0,0,0,0,0,0,1,0,0,0,1,0,0,0,1,0,0,0,0,0,0,0,0,0,0,1],[0,0,0,1,0,0,0,0,0,0,0,0,0,0,0,0,1,0,0,0,1,33,0,0,0,0,0,0,0,0,0,1],[0,0,0,1,0,0,0,0,0,0,0,0,0,0,0,0,1,0,0,0,1,44,0,0,0,0,0,0,0,0,0,1],[0,0,0,1,0,0,0,0,0,0,0,0,0,0,0,0,1,0,0,0,1,55,0,0,0,0,0,0,0,0,0,1],[0,0,0,1,0,0,0,0,0,0,0,0,0,0,0,0,1,0,0,0,1,0,24,0,0,0,0,0,0,0,0,1],[0,0,0,1,0,0,0,0,0,0,0,0,0,0,0,0,1,0,0,0,1,0,0,24,0,0,0,0,0,0,0,1],[0,0,0,0,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1],[0,0,0,0,0,0,0,0,0,0,0,0,0,
0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0]]
},{
name:"fg",width:32,height:24,linkWithCollision:!1,visible:1,tilesetName:"media/graphics/sprites/blocker/tileset-small.png",repeat:!1,preRender:!0,distance:"1",tilesize:20,foreground:!1,data:[[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,
0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,144,0,144,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,144,144,144,144,144,144,144,0,144,0,144,144,144,144,144,144,144,144,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,144,144,144,144,144,144,144,0,144,0,144,144,144,144,144,144,144,144,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,144,144,144,144,144,144,144,0,144,0,144,144,144,144,144,144,144,144,0],[0,0,0,0,0,
0,0,0,0,0,0,0,0,144,144,144,144,144,144,144,0,144,0,144,144,144,144,144,144,144,144,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,144,144,144,0,144,144,144,0,144,0,0,0,144,144,144,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,144,144,144,0,144,144,144,0,144,144,144,144,144,144,144,144,144,144,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,144,144,144,0,144,144,144,0,144,144,144,144,144,144,144,144,144,144,0],[0,0,0,0,0,67,76,68,0,0,0,0,0,144,144,144,0,144,144,144,0,144,144,144,144,144,144,144,144,144,144,0],[12,12,12,70,0,0,0,0,0,0,0,0,0,
144,144,144,0,144,144,144,0,144,144,144,144,144,144,144,144,144,144,0],[47,47,188,49,0,0,0,0,0,0,0,0,0,144,144,144,0,144,144,144,0,144,144,144,144,144,144,144,144,144,144,0],[0,0,48,49,0,0,0,0,0,0,0,0,144,144,144,144,0,144,144,144,0,144,144,144,144,144,144,144,144,144,144,0],[0,0,48,49,0,0,0,0,0,0,0,0,144,144,144,144,0,144,144,144,0,144,144,144,144,144,144,144,144,144,144,0],[0,0,48,49,0,0,0,0,0,0,0,0,144,144,144,144,0,144,144,144,0,144,144,144,144,144,144,144,144,144,144,0],[0,0,48,49,0,0,0,0,0,
0,0,0,144,144,144,144,0,144,144,144,0,144,144,144,144,144,144,144,144,144,144,0],[0,0,48,49,0,0,0,0,0,0,0,0,144,144,144,144,0,144,144,144,0,144,144,144,144,144,144,144,144,144,144,0],[0,0,48,178,12,12,12,12,12,12,12,12,12,12,12,12,12,12,12,12,12,12,12,12,12,12,12,12,12,12,12,12],[0,0,48,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1],[0,0,48,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1]]
},{
name:"building",width:32,height:24,linkWithCollision:!1,visible:1,tilesetName:"media/graphics/sprites/blocker/brickset.png",
repeat:!1,preRender:!0,distance:"1",tilesize:20,foreground:!1,data:[[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,1,1,1,1,1,1,1,1,1,0,1,0,1,1,1,1,1,1,1,1],[0,0,0,0,0,0,0,0,0,0,0,0,1,0,0,0,0,0,
0,0,1,0,1,0,0,0,0,0,0,0,0,1],[0,0,0,0,0,0,0,0,0,0,0,0,1,0,0,0,0,0,0,0,1,0,1,0,0,0,0,0,0,0,0,1],[0,0,0,0,0,0,0,0,0,0,0,0,1,0,0,0,0,0,0,0,1,0,1,0,0,0,0,0,0,0,0,1],[0,0,0,0,0,0,0,0,0,0,0,0,1,0,0,0,0,0,0,0,1,0,1,0,0,0,0,0,0,0,0,1],[0,0,0,0,0,0,0,0,0,0,0,0,1,0,0,0,1,0,0,0,1,0,1,1,1,0,0,0,1,1,1,1],[0,0,0,0,0,0,0,0,0,0,0,0,1,0,0,0,1,0,0,0,1,0,0,0,0,0,0,0,0,0,0,1],[0,0,0,0,0,0,0,0,0,0,0,0,1,0,0,0,1,0,0,0,1,0,0,0,0,0,0,0,0,0,0,1],[0,0,0,0,0,0,0,0,0,0,0,0,1,0,0,0,1,0,0,0,1,0,0,0,0,0,0,0,0,0,0,1],[0,0,0,0,0,
0,0,0,0,0,0,0,1,0,0,0,1,0,0,0,1,0,0,0,0,0,0,0,0,0,0,1],[0,0,0,0,0,0,0,0,0,0,0,0,1,0,0,0,1,0,0,0,1,0,0,0,0,0,0,0,0,0,0,1],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,1,0,0,0,1,33,0,0,0,0,0,0,0,0,0,1],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,1,0,0,0,1,44,0,0,0,0,0,0,0,0,0,1],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,1,0,0,0,1,55,0,0,0,0,0,0,0,0,0,1],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,1,0,0,0,1,1,24,0,0,0,0,0,0,0,0,1],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,1,0,0,0,1,1,1,24,0,0,0,0,0,0,0,1],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,
0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0]]
}]
};
Level18Resources=[new ig.Image("media/graphics/sprites/game/bg.png"),new ig.Image("media/graphics/sprites/blocker/tileset-small.png"),new ig.Image("media/graphics/sprites/blocker/brickset.png")]
});
ig.baked=!0;

ig.module("game.entities.obs-iron").requires("game.entities.plain-box2d").defines(function(){
EntityObsIron=EntityPlainBox2d.extend({
gravityFactor:0,type:ig.Entity.TYPE.B,checkAgainst:ig.Entity.TYPE.B,zIndex:1E3,sc:2,size:{
x:20,y:20
},gamePaused:!1,scX:1,scY:1,box2dType:0,dynamicType:0,density:10,friction:3,restitution:0.1,mass:10,INERTIA:3,ANGULAR_DAMPING:0.715,im:new ig.Image("media/graphics/sprites/blocker/metal.png"),brokenIm:new ig.Image("media/graphics/sprites/blocker/broken-block.png"),name:"box",
broken:!1,jointSet:!1,sleepVel:0.3,init:function(b,c,d){
this.oriStat();
this.parent(b,c,d);
ig.global.wm||(this.body.SetAwake(!1),d.sleepVel&&(this.sleepVel=d.sleepVel))
},oriStat:function(){
this.setIdle();
this.setSize();
this.addAnim("throw",0.05,[1,2,3,4,4,4,0],!0);
this.brokenSheet=new ig.AnimationSheet(this.brokenIm.path,this.brokenIm.width/1,this.brokenIm.height/9);
this.anims.broken=new ig.Animation(this.brokenSheet,0.04,[0,1,2,3,4,5,6,7,8,9],!0)
},tweenF:function(){

},setBrokenAnim:function(){
this.currentAnim=
this.anims.broken;
this.currentAnim.rewind();
this.offset.x=0.5*(this.brokenIm.width/1)-10;
this.offset.y=0.5*(this.brokenIm.height/9)-10
},setJoint:function(){

},update:function(){
ig.global.wm||(this.parent(),this.setJoint(),this.body.GetLinearVelocity().Length()<this.sleepVel&&this.body.SetAwake(!1))
},ready:function(){
this.pointer=ig.game.getEntitiesByType(EntityPointer)[0]
},draw:function(){
this.parent()
}
})
});
ig.baked=!0;

ig.module("game.levels.19").requires("impact.image","game.entities.obs-pully-pair","game.entities.game-control","game.entities.obs-fan","game.entities.obs-tnt","game.entities.enemy","game.entities.obs-iron","game.entities.player").defines(function(){
Level19={
entities:[{
type:"EntityObsPullyPair",x:416,y:28,settings:{
gap:146,plankSize:70,ropeLength:510
}
},{
type:"EntityGameControl",x:0,y:0,settings:{
tntSize:170,star3:2,star2:5,star1:10,explodeSize:40
}
},{
type:"EntityObsFan",x:332,y:368,settings:{
sizeX:160,
name:"fan1"
}
},{
type:"EntityObsTnt",x:444,y:328,settings:{
mass:0.01,density:0.01,sleepAtStart:0,speedActivator:1,tntStrength:1
}
},{
type:"EntityObsTnt",x:180,y:60
},{
type:"EntityEnemy",x:317,y:79.04
},{
type:"EntityEnemy",x:133,y:139.04
},{
type:"EntityObsIron",x:490,y:101,settings:{
mass:0.5,density:0.5
}
},{
type:"EntityObsIron",x:490,y:140,settings:{
mass:0.5,density:0.5
}
},{
type:"EntityObsTnt",x:180,y:158
},{
type:"EntityEnemy",x:137,y:39.04
},{
type:"EntityObsTnt",x:258,y:264,settings:{
mass:0.5,density:0.5
}
},
{
type:"EntityPlayer",x:4,y:360
}],layer:[{
name:"bg",width:16,height:12,linkWithCollision:!1,visible:1,tilesetName:"media/graphics/sprites/game/bg.png",repeat:!1,preRender:!0,distance:"1",tilesize:40,foreground:!1,data:[[1,2,3,4,5,6,7,8,9,10,11,12,13,14,15,16],[17,18,19,20,21,22,23,24,25,26,27,28,29,30,31,32],[33,34,35,36,37,38,39,40,41,42,43,44,45,46,47,48],[49,50,51,52,53,54,55,56,57,58,59,60,61,62,63,64],[65,66,67,68,69,70,71,72,73,74,75,76,77,78,79,80],[81,82,83,84,85,86,87,88,89,90,91,92,93,94,
95,96],[97,98,99,100,101,102,103,104,105,106,107,108,109,110,111,112],[113,114,115,116,117,118,119,120,121,122,123,124,125,126,127,128],[129,130,131,132,133,134,135,136,137,138,139,140,141,142,143,144],[145,146,147,148,149,150,151,152,153,154,155,156,157,158,159,160],[161,162,163,164,165,166,167,168,169,170,171,172,173,174,175,176],[177,178,179,180,181,182,183,184,185,186,187,188,189,190,191,192]]
},{
name:"collision",width:32,height:24,linkWithCollision:!1,visible:1,tilesetName:"",repeat:!1,preRender:!1,
distance:1,tilesize:20,foreground:!1,data:[[0,0,0,0,0,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1],[0,0,0,0,0,1,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,1],[0,0,0,0,0,1,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,1],[0,0,0,0,0,1,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,1],[0,0,0,0,0,1,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,1],[0,0,0,0,0,1,1,1,1,1,1,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,1],[0,0,0,0,0,1,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,
1],[0,0,0,0,0,1,0,0,0,0,0,0,0,0,0,0,1,1,1,0,0,0,0,0,0,0,0,0,0,0,0,1],[0,0,0,0,0,1,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,1],[0,0,0,0,0,1,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,1,0,0,0,0,0,1],[0,0,0,0,0,1,1,1,1,1,1,0,0,0,0,0,0,0,0,0,0,0,0,0,0,1,0,0,0,0,0,1],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,1,0,0,0,0,0,1],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,1,0,0,0,0,0,1],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,1,0,0,0,0,0,1],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,
0,0,0,0,0,0,0,1,0,0,0,0,0,1],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,1,0,0,0,0,0,1],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,1,0,0,0,0,0,1],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,1,0,0,0,0,0,1],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,1,0,0,0,0,0,1],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,1,0,0,0,0,0,1],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,1,0,0,0,0,0,1],[1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1],[0,0,0,0,0,
0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0]]
},{
name:"fg",width:32,height:24,linkWithCollision:!1,visible:1,tilesetName:"media/graphics/sprites/blocker/tileset-small.png",repeat:!1,preRender:!0,distance:"1",tilesize:20,foreground:!1,data:[[0,0,0,0,0,73,47,47,47,47,47,47,47,47,47,47,47,47,47,47,47,47,47,47,47,47,47,47,47,47,47,45],[0,0,0,0,0,65,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,48],[0,0,0,0,0,65,0,0,0,0,0,0,
0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,48],[0,0,0,0,0,65,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,48],[0,0,0,0,0,65,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,48],[0,0,0,0,0,73,76,76,76,76,68,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,48],[0,0,0,0,0,65,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,48],[0,0,0,0,0,65,0,0,0,0,0,0,0,0,0,0,67,76,68,0,0,0,0,0,0,0,0,0,0,0,0,48],[0,0,0,0,0,65,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,48],[0,0,0,0,0,65,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,
0,0,0,0,64,0,0,0,0,0,48],[0,0,0,0,0,82,76,76,76,76,68,0,0,0,0,0,0,0,0,0,0,0,0,0,0,65,0,0,0,0,0,48],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,65,0,0,0,0,0,48],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,65,0,0,0,0,0,48],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,65,0,0,0,0,0,48],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,65,0,0,0,0,0,48],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,65,0,0,0,0,0,48],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,65,0,0,0,0,
0,48],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,65,0,0,0,0,0,48],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,65,0,0,0,0,0,48],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,65,0,0,0,0,0,48],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,65,0,0,0,0,0,48],[12,12,12,12,12,12,12,12,12,12,12,12,12,12,12,12,12,12,12,12,12,12,12,12,12,66,12,12,12,12,12,177],[1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1],[1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,
1,1,1]]
}]
};
Level19Resources=[new ig.Image("media/graphics/sprites/game/bg.png"),new ig.Image("media/graphics/sprites/blocker/tileset-small.png")]
});
ig.baked=!0;

ig.module("game.levels.20").requires("impact.image","game.entities.game-control","game.entities.obs-pully-pair","game.entities.obs-up-down","game.entities.obs-tnt","game.entities.obs-box","game.entities.enemy","game.entities.player").defines(function(){
Level20={
entities:[{
type:"EntityGameControl",x:0,y:0,settings:{
tntSize:160,star3:5,star2:10,star1:15
}
},{
type:"EntityObsPullyPair",x:492,y:200,settings:{
gap:70,plankSize:80,ropeLength:220,knotHeight:132
}
},{
type:"EntityObsUpDown",x:244,y:124,settings:{
sizeX:70,
topY:48,bottomY:124
}
},{
type:"EntityObsUpDown",x:384,y:84,settings:{
topY:48,bottomY:84,sizeX:70,speed:2
}
},{
type:"EntityObsTnt",x:408,y:276
},{
type:"EntityObsTnt",x:176,y:239,settings:{
mass:1,density:1
}
},{
type:"EntityObsTnt",x:200,y:380
},{
type:"EntityObsTnt",x:488,y:380
},{
type:"EntityObsBox",x:548,y:180,settings:{
sleepAtStart:0
}
},{
type:"EntityObsBox",x:548,y:260,settings:{
sleepAtStart:0
}
},{
type:"EntityObsBox",x:548,y:220,settings:{
sleepAtStart:0
}
},{
type:"EntityEnemy",x:560,y:359.04
},{
type:"EntityPlayer",
x:4,y:360
}],layer:[{
name:"bg",width:16,height:12,linkWithCollision:!1,visible:1,tilesetName:"media/graphics/sprites/game/bg.png",repeat:!1,preRender:!0,distance:"1",tilesize:40,foreground:!1,data:[[1,2,3,4,5,6,7,8,9,10,11,12,13,14,15,16],[17,18,19,20,21,22,23,24,25,26,27,28,29,30,31,32],[33,34,35,36,37,38,39,40,41,42,43,44,45,46,47,48],[49,50,51,52,53,54,55,56,57,58,59,60,61,62,63,64],[65,66,67,68,69,70,71,72,73,74,75,76,77,78,79,80],[81,82,83,84,85,86,87,88,89,90,91,92,93,94,95,96],[97,98,99,100,
101,102,103,104,105,106,107,108,109,110,111,112],[113,114,115,116,117,118,119,120,121,122,123,124,125,126,127,128],[129,130,131,132,133,134,135,136,137,138,139,140,141,142,143,144],[145,146,147,148,149,150,151,152,153,154,155,156,157,158,159,160],[161,162,163,164,165,166,167,168,169,170,171,172,173,174,175,176],[177,178,179,180,181,182,183,184,185,186,187,188,189,190,191,192]]
},{
name:"collision",width:32,height:24,linkWithCollision:!1,visible:1,tilesetName:"",repeat:!1,preRender:!1,distance:1,tilesize:20,
foreground:!1,data:[[1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,1],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,1],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,1],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,1],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,1],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,2,1,1,1,1,1,1,1,1,24,0,0,0,0,0,1],[0,0,0,0,0,0,0,0,0,
0,0,0,0,0,0,0,1,1,1,1,1,1,1,1,1,1,0,0,0,0,0,1],[0,0,0,0,0,0,0,0,0,0,0,2,1,1,1,1,1,0,0,0,0,0,0,0,0,1,0,0,0,0,0,1],[0,0,0,0,0,0,0,0,0,0,0,1,1,1,1,1,1,0,0,0,0,0,0,0,0,1,0,0,0,0,0,1],[0,0,0,0,0,0,0,0,0,0,0,1,0,0,0,0,1,0,0,0,0,0,0,0,0,1,0,0,0,0,0,1],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,1,0,0,0,0,0,0,0,0,1,0,0,0,0,0,1],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,1,0,0,0,0,0,0,0,0,1,0,0,0,0,0,1],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,1,0,0,0,0,0,0,0,0,1,0,0,0,0,0,1],[0,0,0,0,0,0,0,0,1,1,1,24,0,0,0,0,1,0,0,0,0,0,0,0,0,1,0,0,
0,0,0,1],[0,0,0,0,0,0,0,0,1,1,1,1,24,0,0,0,1,0,0,0,0,0,0,0,0,1,0,0,0,0,0,1],[0,0,0,0,0,0,0,0,0,0,0,13,1,0,0,0,1,0,0,0,0,0,0,0,0,1,1,1,1,1,1,1],[0,0,0,0,0,0,0,0,0,0,0,0,1,0,0,0,0,0,0,0,0,0,0,0,0,1,0,0,0,0,0,1],[0,0,0,0,0,0,0,0,1,0,0,0,1,0,0,0,0,0,0,0,0,0,0,0,0,1,0,0,0,0,0,1],[0,0,0,0,0,0,0,0,1,0,0,0,0,0,0,0,0,0,1,0,0,0,0,0,0,0,0,0,0,0,0,1],[0,0,0,0,0,0,0,0,1,0,0,0,0,0,0,0,0,0,1,0,0,0,0,0,0,0,0,0,0,0,0,1],[1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,
0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0]]
},{
name:"fg",width:32,height:24,linkWithCollision:!1,visible:1,tilesetName:"media/graphics/sprites/blocker/tileset-small.png",repeat:!1,preRender:!0,distance:"1",tilesize:20,foreground:!1,data:[[67,76,76,76,76,76,76,76,76,76,76,76,76,76,76,76,76,76,76,76,76,76,76,76,76,76,76,76,76,76,76,72],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,65],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,
0,0,0,0,0,0,0,0,0,0,0,0,65],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,65],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,65],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,65],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,65],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,144,0,0,0,0,0,0,0,0,0,65],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,144,144,144,144,144,144,144,144,0,0,0,0,0,0,65],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,144,144,144,144,144,
144,144,144,0,0,0,0,0,0,65],[0,0,0,0,0,0,0,0,0,0,0,0,144,144,144,144,0,144,144,144,144,144,144,144,144,0,0,0,0,0,0,65],[0,0,0,0,0,0,0,0,0,0,0,144,144,144,144,144,0,144,144,144,144,144,144,144,144,0,0,0,0,0,0,65],[0,0,0,0,0,0,0,0,0,0,0,144,144,144,144,144,0,144,144,144,144,144,144,144,144,0,0,0,0,0,0,65],[0,0,0,0,0,0,0,0,0,0,0,144,144,144,144,144,0,144,144,144,144,144,144,144,144,0,0,0,0,0,0,65],[0,0,0,0,0,0,0,0,0,0,0,144,144,144,144,144,0,144,144,144,144,144,144,144,144,0,0,0,0,0,0,65],[0,0,0,0,0,
0,0,0,0,0,0,144,144,144,144,144,0,144,144,144,144,144,144,144,144,0,0,0,0,0,0,75],[0,0,0,0,0,0,0,0,144,144,144,144,144,144,144,144,0,144,144,144,144,144,144,144,144,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,144,144,144,144,144,144,144,144,144,144,144,144,144,144,144,144,144,0,144,144,144,144,144,0],[0,0,0,0,0,0,0,0,0,144,144,144,144,144,144,144,144,144,144,144,144,144,144,144,144,144,144,144,144,144,144,0],[0,0,0,0,0,0,0,0,0,144,144,144,144,144,144,144,144,144,144,144,144,144,144,144,144,144,144,144,144,144,
144,0],[0,0,0,0,0,0,0,0,0,144,144,144,144,144,144,144,144,144,0,144,144,144,144,144,144,144,144,144,144,144,144,0],[12,12,12,12,12,12,12,12,12,12,12,12,12,12,12,12,12,12,12,12,12,12,12,12,12,12,12,12,12,12,12,12],[1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1],[1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1]]
},{
name:"building",width:32,height:24,linkWithCollision:!1,visible:1,tilesetName:"media/graphics/sprites/blocker/brickset.png",repeat:!1,preRender:!0,distance:"1",
tilesize:20,foreground:!1,data:[[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,2,1,1,1,1,1,1,1,1,24,0,0,0,0,0,0],[0,0,0,
0,0,0,0,0,0,0,0,0,0,0,0,0,1,1,1,1,1,1,1,1,1,1,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,2,1,1,1,1,1,0,0,0,0,0,0,0,0,1,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,1,1,1,1,1,1,0,0,0,0,0,0,0,0,1,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,1,0,0,0,0,1,0,0,0,0,0,0,0,0,1,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,1,0,0,0,0,0,0,0,0,1,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,1,0,0,0,0,0,0,0,0,1,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,1,0,0,0,0,0,0,0,0,1,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,1,1,1,24,0,0,0,0,1,0,0,0,0,0,
0,0,0,1,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,1,1,1,1,24,0,0,0,1,0,0,0,0,0,0,0,0,1,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,13,1,0,0,0,1,0,0,0,0,0,0,0,0,1,1,1,1,1,1,1],[0,0,0,0,0,0,0,0,0,0,0,0,1,0,0,0,0,0,0,0,0,0,0,0,0,1,0,0,0,0,0,1],[0,0,0,0,0,0,0,0,1,0,0,0,1,0,0,0,0,0,0,0,0,0,0,0,0,1,0,0,0,0,0,1],[0,0,0,0,0,0,0,0,1,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,1],[0,0,0,0,0,0,0,0,1,0,0,0,0,0,0,0,0,0,1,0,0,0,0,0,0,0,0,0,0,0,0,1],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,
0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0]]
}]
};
Level20Resources=[new ig.Image("media/graphics/sprites/game/bg.png"),new ig.Image("media/graphics/sprites/blocker/tileset-small.png"),new ig.Image("media/graphics/sprites/blocker/brickset.png")]
});
ig.baked=!0;

ig.module("game.levels.21").requires("impact.image","game.entities.game-control","game.entities.obs-up-down","game.entities.enemy","game.entities.player").defines(function(){
Level21={
entities:[{
type:"EntityGameControl",x:0,y:0,settings:{
explodeSize:60,star3:16,star2:26,star1:36
}
},{
type:"EntityObsUpDown",x:401,y:408,settings:{
sizeX:38,topY:140,bottomY:405
}
},{
type:"EntityEnemy",x:561,y:259.04
},{
type:"EntityEnemy",x:565,y:359.04
},{
type:"EntityEnemy",x:193,y:259.04
},{
type:"EntityEnemy",x:193,y:359.04
},
{
type:"EntityPlayer",x:4,y:360
}],layer:[{
name:"bg",width:16,height:12,linkWithCollision:!1,visible:1,tilesetName:"media/graphics/sprites/game/bg.png",repeat:!1,preRender:!0,distance:"1",tilesize:40,foreground:!1,data:[[1,2,3,4,5,6,7,8,9,10,11,12,13,14,15,16],[17,18,19,20,21,22,23,24,25,26,27,28,29,30,31,32],[33,34,35,36,37,38,39,40,41,42,43,44,45,46,47,48],[49,50,51,52,53,54,55,56,57,58,59,60,61,62,63,64],[65,66,67,68,69,70,71,72,73,74,75,76,77,78,79,80],[81,82,83,84,85,86,87,88,89,90,91,92,93,94,
95,96],[97,98,99,100,101,102,103,104,105,106,107,108,109,110,111,112],[113,114,115,116,117,118,119,120,121,122,123,124,125,126,127,128],[129,130,131,132,133,134,135,136,137,138,139,140,141,142,143,144],[145,146,147,148,149,150,151,152,153,154,155,156,157,158,159,160],[161,162,163,164,165,166,167,168,169,170,171,172,173,174,175,176],[177,178,179,180,181,182,183,184,185,186,187,188,189,190,191,192]]
},{
name:"collision",width:32,height:24,linkWithCollision:!1,visible:1,tilesetName:"",repeat:!1,preRender:!1,
distance:1,tilesize:20,foreground:!1,data:[[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,5,6,7,24,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,5,6,7,0,0,0,0,24,0,0,0,0,2,27,28,29,0,
0,0,0,0],[0,0,0,0,0,0,0,0,5,6,7,0,0,0,0,0,0,0,0,24,0,0,2,0,0,0,0,27,28,29,0,0],[0,0,0,0,0,0,0,0,1,0,0,0,0,0,0,0,0,0,0,35,0,0,1,0,0,0,0,0,0,0,27,28],[0,0,0,0,0,0,0,0,1,0,0,0,0,0,0,0,38,39,40,0,0,0,1,0,0,0,0,0,0,0,0,1],[0,0,0,0,0,0,0,0,1,0,0,0,0,38,39,40,0,0,0,0,0,0,1,0,0,0,0,0,0,0,0,1],[0,0,0,0,0,0,0,0,1,1,38,39,40,0,0,0,5,6,7,1,0,0,13,0,0,0,1,1,1,1,1,1],[0,0,0,0,0,0,0,0,1,0,0,0,0,5,6,7,0,0,0,1,0,0,0,16,17,18,1,0,0,0,0,1],[0,0,0,0,0,0,0,0,1,0,0,0,1,0,0,0,0,0,0,1,0,0,0,0,0,0,0,0,0,0,0,1],[0,0,0,0,0,
0,0,0,1,0,0,0,1,0,0,0,0,0,0,35,0,0,1,27,28,29,0,0,0,0,0,1],[0,0,0,0,0,0,0,0,1,0,0,0,1,0,0,0,38,39,40,0,0,0,1,0,0,0,24,0,0,0,0,1],[0,0,0,0,0,0,0,0,1,1,1,1,1,38,39,40,0,0,0,0,0,0,1,0,0,0,1,1,1,1,1,1],[0,0,0,0,0,0,0,0,1,0,0,0,0,0,0,0,5,6,7,1,0,0,13,0,0,0,1,0,0,0,0,1],[0,0,0,0,0,0,0,0,1,0,0,0,0,5,6,7,0,0,0,1,0,0,0,16,17,18,1,0,0,0,0,1],[0,0,0,0,0,0,0,0,1,0,0,0,1,0,0,0,0,0,0,1,0,0,0,0,0,0,0,0,0,0,0,1],[0,0,0,0,0,0,0,0,1,0,0,0,1,0,0,0,0,0,0,1,0,0,1,27,28,29,0,0,0,0,0,1],[1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,
1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0]]
},{
name:"fg",width:32,height:24,linkWithCollision:!1,visible:1,tilesetName:"media/graphics/sprites/blocker/tileset-small.png",repeat:!1,preRender:!0,distance:"1",tilesize:20,foreground:!1,data:[[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,
0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,144,144,144,144,144,144,144,144,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,144,144,144,144,144,144,144,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,
0,0,0,0,0,0,144,144,144,144,144,144,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,144,144,144,144,144,144,144,144,144,144,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,144,144,144,144,144,144,144,144,144,144,144,144,144,144,144,144,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,144,144,144,144,144,144,144,0,0,0,0,144,144,144,144,144,144,144,144,144,144,144,0],[0,0,0,0,0,0,0,0,0,144,144,144,0,0,0,0,0,0,0,0,144,144,144,144,144,144,144,144,144,144,144,0],[0,0,0,0,0,0,0,0,0,144,144,144,0,0,0,0,0,0,0,144,144,144,0,144,144,
144,144,144,144,144,144,0],[0,0,0,0,0,0,0,0,0,144,144,144,0,0,0,0,144,144,144,144,144,144,0,0,0,0,144,144,144,144,144,0],[0,0,0,0,0,0,0,0,0,144,144,0,0,144,144,144,144,144,144,144,144,144,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,144,144,144,144,144,144,144,144,144,144,0,144,144,144,144,0,0,0,144,144,144,144,0],[0,0,0,0,0,0,0,0,0,144,144,144,144,144,144,144,0,0,0,0,144,144,144,144,144,144,0,144,144,144,144,0],[0,0,0,0,0,0,0,0,0,144,144,144,0,0,0,0,0,0,0,0,144,144,144,144,144,144,144,144,144,144,144,
0],[0,0,0,0,0,0,0,0,0,144,144,144,0,0,0,0,0,0,0,0,144,144,0,144,144,144,144,144,144,144,144,0],[12,12,12,12,12,12,12,12,12,12,12,12,12,12,12,12,12,12,12,12,12,12,12,12,12,12,12,12,12,12,12,12],[1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1],[1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1]]
},{
name:"building",width:32,height:24,linkWithCollision:!1,visible:1,tilesetName:"media/graphics/sprites/blocker/brickset.png",repeat:!1,preRender:!0,distance:"1",tilesize:20,foreground:!1,
data:[[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,5,6,7,24,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,5,6,7,1,1,1,1,24,0,0,0,0,2,27,28,29,0,0,0,0,0],[0,0,0,0,0,0,0,0,5,6,7,1,1,1,
1,1,1,1,1,24,0,0,2,1,1,1,1,27,28,29,0,0],[0,0,0,0,0,0,0,0,1,1,1,1,1,1,1,1,1,1,1,35,0,0,1,1,1,1,1,1,1,1,27,28],[0,0,0,0,0,0,0,0,1,1,1,1,1,1,1,1,38,39,40,0,0,0,1,1,1,1,1,1,1,1,1,1],[0,0,0,0,0,0,0,0,1,1,1,1,1,38,39,40,0,0,0,0,0,0,1,1,1,1,1,1,1,1,1,1],[0,0,0,0,0,0,0,0,1,1,38,39,40,0,0,0,5,6,7,1,0,0,13,1,1,1,1,1,1,1,1,1],[0,0,0,0,0,0,0,0,1,0,0,0,0,5,6,7,1,1,1,1,0,0,0,16,17,18,1,0,0,0,0,1],[0,0,0,0,0,0,0,0,1,0,0,0,1,1,1,1,1,1,1,1,0,0,0,0,0,0,0,0,0,0,0,1],[0,0,0,0,0,0,0,0,1,0,0,0,1,1,1,1,1,1,1,35,0,0,1,
27,28,29,0,0,0,0,0,1],[0,0,0,0,0,0,0,0,1,0,0,0,1,1,1,1,38,39,40,0,0,0,1,1,1,1,24,0,0,0,0,1],[0,0,0,0,0,0,0,0,1,1,1,1,1,38,39,40,0,0,0,0,0,0,1,1,1,1,1,1,1,1,1,1],[0,0,0,0,0,0,0,0,1,0,0,0,0,0,0,0,5,6,7,1,0,0,13,1,1,1,1,0,0,0,0,1],[0,0,0,0,0,0,0,0,1,0,0,0,0,5,6,7,1,1,1,1,0,0,0,16,17,18,1,0,0,0,0,1],[0,0,0,0,0,0,0,0,1,0,0,0,1,1,1,1,1,1,1,1,0,0,0,0,0,0,0,0,0,0,0,1],[0,0,0,0,0,0,0,0,1,0,0,0,1,1,1,1,1,1,1,1,0,0,1,27,28,29,0,0,0,0,0,1],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,
0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0]]
}]
};
Level21Resources=[new ig.Image("media/graphics/sprites/game/bg.png"),new ig.Image("media/graphics/sprites/blocker/tileset-small.png"),new ig.Image("media/graphics/sprites/blocker/brickset.png")]
});
ig.baked=!0;

ig.module("game.entities.obs-plank").requires("game.entities.plain-box2d").defines(function(){
EntityObsPlank=EntityPlainBox2d.extend({
gravityFactor:0,type:ig.Entity.TYPE.B,checkAgainst:ig.Entity.TYPE.B,zIndex:1,sc:2,size:{
x:20,y:20
},gamePaused:!1,scX:1,scY:1,box2dType:0,dynamicType:0,density:0.8,friction:0.3,restitution:0.1,mass:0.8,INERTIA:0,ANGULAR_DAMPING:0.715,im:new ig.Image("media/graphics/sprites/blocker/fan.png"),brokenIm:new ig.Image("media/graphics/sprites/blocker/broken-block.png"),name:"plank",
broken:!1,jointSet:!1,sleepVel:0.3,sleepAtStart:!0,init:function(b,c,d){
d.sizeX&&(this.size.x=d.sizeX);
d.sizeY&&(this.size.y=d.sizeY);
this.oriStat();
d.mass&&(this.mass=Number(d.mass));
d.density&&(this.density=Number(d.density));
d.sleepVel&&(this.sleepVel=d.sleepVel);
d.sleepAtStart&&(this.sleepAtStart=Boolean(d.sleepAtStart));
this.parent(b,c,d);
ig.global.wm||this.sleepAtStart&&this.body.SetAwake(!1)
},oriStat:function(){
this.animSheet=new ig.AnimationSheet(this.im.path,this.size.x,this.size.y);
this.addAnim("idle",
0.03,[0],!0);
this.currentAnim=this.anims.idle;
this.addAnim("throw",0.05,[1,2,3,4,4,4,0],!0);
this.brokenSheet=new ig.AnimationSheet(this.brokenIm.path,this.brokenIm.width/1,this.brokenIm.height/9);
this.anims.broken=new ig.Animation(this.brokenSheet,0.04,[0,1,2,3,4,5,6,7,8,9],!0)
},tweenF:function(){

},setBrokenAnim:function(){
this.currentAnim=this.anims.broken;
this.currentAnim.rewind();
this.offset.x=0.5*(this.brokenIm.width/1)-0.5*this.size.x;
this.offset.y=0.5*(this.brokenIm.height/9)-0.5*this.size.y
},
setJoint:function(){
!1==this.jointSet&&"hanged"==this.name&&(this.jointSet=!0)
},update:function(){
ig.global.wm||(this.parent(),this.setJoint(),this.body.GetLinearVelocity().Length()<this.sleepVel&&this.body.SetAwake(!1),this.currentAnim===this.anims.broken&&this.currentAnim.frame==this.anims.broken.sequence.length-1&&this.kill(),this.body.GetContactList()&&this.body.GetContactList().contact.IsTouching())
},beginContact:function(b){
if(b&&!0!=this.broken&&"explosion"==b.name){
this.broken=!0;
this.setBrokenAnim();

var c=2500*((Math.abs(b.distanceTo(this))>0.5*b.size.x?0.5*b.size.x:Math.abs(b.distanceTo(this)))/b.size.x),d=b.angleTo(this);
b=c*Math.cos(d);
c*=Math.sin(d);
c=new Box2D.Common.Math.b2Vec2(b,c);
this.body.ApplyImpulse(c,this.body.GetPosition());
this.body.ApplyTorque(0.24);
this.body.m_angularDamping=this.ANGULAR_DAMPING;
this.body.m_mass=0.037;
this.body.m_I=this.INERTIA
}
},ready:function(){
this.pointer=ig.game.getEntitiesByType(EntityPointer)[0]
},draw:function(){
this.parent()
}
})
});
ig.baked=!0;

ig.module("game.levels.22").requires("impact.image","game.entities.obs-plank","game.entities.game-control","game.entities.obs-fan","game.entities.enemy","game.entities.player").defines(function(){
Level22={
entities:[{
type:"EntityObsPlank",x:248,y:96,settings:{
sizeX:200,rotate:90,sizeY:19
}
},{
type:"EntityGameControl",x:0,y:0,settings:{
explodeSize:40,star3:12,star2:22,star1:32
}
},{
type:"EntityObsPlank",x:256,y:332,settings:{
sizeX:158,rotate:90,sizeY:19
}
},{
type:"EntityObsFan",x:495,y:90,settings:{
sizeX:70,
sizeY:20,rotate:90,name:"fan2"
}
},{
type:"EntityObsFan",x:395,y:90,settings:{
sizeX:70,sizeY:20,rotate:90,name:"fan1"
}
},{
type:"EntityObsFan",x:495,y:290,settings:{
sizeX:70,sizeY:20,rotate:90,name:"fan3"
}
},{
type:"EntityObsFan",x:395,y:290,settings:{
sizeX:70,sizeY:20,rotate:90,name:"fan4"
}
},{
type:"EntityEnemy",x:565,y:359.04
},{
type:"EntityEnemy",x:565,y:159.04
},{
type:"EntityPlayer",x:4,y:360
}],layer:[{
name:"bg",width:16,height:12,linkWithCollision:!1,visible:1,tilesetName:"media/graphics/sprites/game/bg.png",
repeat:!1,preRender:!0,distance:"1",tilesize:40,foreground:!1,data:[[1,2,3,4,5,6,7,8,9,10,11,12,13,14,15,16],[17,18,19,20,21,22,23,24,25,26,27,28,29,30,31,32],[33,34,35,36,37,38,39,40,41,42,43,44,45,46,47,48],[49,50,51,52,53,54,55,56,57,58,59,60,61,62,63,64],[65,66,67,68,69,70,71,72,73,74,75,76,77,78,79,80],[81,82,83,84,85,86,87,88,89,90,91,92,93,94,95,96],[97,98,99,100,101,102,103,104,105,106,107,108,109,110,111,112],[113,114,115,116,117,118,119,120,121,122,123,124,125,126,127,128],[129,130,131,
132,133,134,135,136,137,138,139,140,141,142,143,144],[145,146,147,148,149,150,151,152,153,154,155,156,157,158,159,160],[161,162,163,164,165,166,167,168,169,170,171,172,173,174,175,176],[177,178,179,180,181,182,183,184,185,186,187,188,189,190,191,192]]
},{
name:"collision",width:32,height:24,linkWithCollision:!1,visible:1,tilesetName:"",repeat:!1,preRender:!1,distance:1,tilesize:20,foreground:!1,data:[[0,0,0,0,0,0,0,0,0,0,0,0,0,2,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1],[0,0,0,0,0,0,0,0,0,0,0,0,0,1,35,0,
0,0,0,0,0,1,0,0,0,0,1,0,0,0,13,1],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,1],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,1],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,1],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,1],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,2,1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,13,1,0,1,0,0,1,0,0,0,0,1,0,0,0,0,1],[0,0,
0,0,0,0,0,0,0,0,0,0,0,1,24,0,0,0,1,0,0,1,0,0,0,0,1,0,0,0,0,1],[0,0,0,0,0,0,0,0,0,0,0,0,0,13,1,24,0,0,1,0,0,1,0,0,0,0,1,0,0,0,0,1],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,13,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,13,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,13,1],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,1],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,1],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,
0,0,0,0,0,0,0,0,0,0,0,0,1],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,2,1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,13,1,0,1,0,0,1,0,0,0,0,1,0,0,0,0,1],[0,0,0,0,0,0,0,0,0,0,0,0,0,1,24,0,0,0,1,0,0,1,0,0,0,0,1,0,0,0,0,1],[0,0,0,0,0,0,0,0,0,0,0,0,0,13,1,24,0,0,1,0,0,1,0,0,0,0,1,0,0,0,0,1],[1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0]]
},{
name:"fg",
width:32,height:24,linkWithCollision:!1,visible:1,tilesetName:"media/graphics/sprites/blocker/tileset-small.png",repeat:!1,preRender:!0,distance:"1",tilesize:20,foreground:!1,data:[[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,144,144,144,144,144,144,144,0,144,144,144,144,0,144,144,144,144,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,144,144,144,144,144,144,144,0,144,144,144,144,0,144,144,144,144,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,144,144,144,144,144,144,144,144,144,
144,144,144,144,144,144,144,144,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,144,144,144,144,144,144,144,144,144,144,144,144,144,144,144,144,144,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,144,144,144,144,144,144,144,144,144,144,144,144,144,144,144,144,144,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,144,144,144,144,144,144,144,144,144,144,144,144,144,144,144,144,144,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,144,144,144,144,144,144,144,0,144,144,144,144,0,144,144,144,144,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,144,144,144,144,0,144,144,0,144,144,144,144,
0,144,144,144,144,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,144,144,144,144,0,144,144,0,144,144,144,144,0,144,144,144,144,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,144,144,144,144,0,144,144,0,144,144,144,144,0,144,144,144,144,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,144,144,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,144,144,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,144,144,144,144,144,144,144,144,144,144,144,144,144,144,144,144,144,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,144,144,144,144,144,144,
144,144,144,144,144,144,144,144,144,144,144,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,144,144,144,144,144,144,144,144,144,144,144,144,144,144,144,144,144,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,144,144,144,144,144,144,144,144,144,144,144,144,144,144,144,144,144,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,144,144,144,144,144,144,144,0,144,144,144,144,0,144,144,144,144,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,144,144,144,144,0,144,144,0,144,144,144,144,0,144,144,144,144,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,144,144,144,144,0,144,144,0,144,144,
144,144,0,144,144,144,144,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,144,144,144,0,144,144,0,144,144,144,144,0,144,144,144,144,0],[12,12,12,12,12,12,12,12,12,12,12,12,12,12,12,12,12,12,12,12,12,12,12,12,12,12,12,12,12,12,12,12],[1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1],[1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1]]
},{
name:"building",width:32,height:24,linkWithCollision:!1,visible:1,tilesetName:"media/graphics/sprites/blocker/brickset.png",repeat:!1,preRender:!0,
distance:"1",tilesize:20,foreground:!1,data:[[0,0,0,0,0,0,0,0,0,0,0,0,0,2,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1],[0,0,0,0,0,0,0,0,0,0,0,0,0,1,35,0,0,0,0,0,0,1,0,0,0,0,1,0,0,0,13,1],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,1],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,1],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,1],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,
0,0,1],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,2,1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,13,1,0,1,0,0,1,0,0,0,0,1,0,0,0,0,1],[0,0,0,0,0,0,0,0,0,0,0,0,0,1,24,0,0,0,1,0,0,1,0,0,0,0,1,0,0,0,0,1],[0,0,0,0,0,0,0,0,0,0,0,0,0,13,1,24,0,0,1,0,0,1,0,0,0,0,1,0,0,0,0,1],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,13,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,13,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,13,1],[0,0,0,0,0,0,0,0,0,0,0,0,
0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,1],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,1],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,1],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,2,1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,13,1,0,1,0,0,1,0,0,0,0,1,0,0,0,0,1],[0,0,0,0,0,0,0,0,0,0,0,0,0,1,24,0,0,0,1,0,0,1,0,0,0,0,1,0,0,0,0,1],[0,0,0,0,0,0,0,0,0,0,0,0,0,13,1,24,0,0,1,0,0,1,0,0,0,0,1,0,0,0,0,1],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,
0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0]]
}]
};
Level22Resources=[new ig.Image("media/graphics/sprites/game/bg.png"),new ig.Image("media/graphics/sprites/blocker/tileset-small.png"),new ig.Image("media/graphics/sprites/blocker/brickset.png")]
});
ig.baked=!0;

ig.module("game.levels.23").requires("impact.image","game.entities.game-control","game.entities.obs-fan","game.entities.enemy","game.entities.player").defines(function(){
Level23={
entities:[{
type:"EntityGameControl",x:0,y:0,settings:{
star3:10,star2:20,star1:30
}
},{
type:"EntityObsFan",x:132,y:112,settings:{
name:"fan1",sizeX:120,density:2
}
},{
type:"EntityObsFan",x:392,y:112,settings:{
name:"fan2",sizeX:120,density:2
}
},{
type:"EntityEnemy",x:305,y:59
},{
type:"EntityEnemy",x:565,y:59
},{
type:"EntityEnemy",x:45,
y:59
},{
type:"EntityPlayer",x:56,y:359
}],layer:[{
name:"bg",width:16,height:12,linkWithCollision:!1,visible:1,tilesetName:"media/graphics/sprites/game/bg.png",repeat:!1,preRender:!0,distance:"1",tilesize:40,foreground:!1,data:[[1,2,3,4,5,6,7,8,9,10,11,12,13,14,15,16],[17,18,19,20,21,22,23,24,25,26,27,28,29,30,31,32],[33,34,35,36,37,38,39,40,41,42,43,44,45,46,47,48],[49,50,51,52,53,54,55,56,57,58,59,60,61,62,63,64],[65,66,67,68,69,70,71,72,73,74,75,76,77,78,79,80],[81,82,83,84,85,86,87,88,89,90,91,92,
93,94,95,96],[97,98,99,100,101,102,103,104,105,106,107,108,109,110,111,112],[113,114,115,116,117,118,119,120,121,122,123,124,125,126,127,128],[129,130,131,132,133,134,135,136,137,138,139,140,141,142,143,144],[145,146,147,148,149,150,151,152,153,154,155,156,157,158,159,160],[161,162,163,164,165,166,167,168,169,170,171,172,173,174,175,176],[177,178,179,180,181,182,183,184,185,186,187,188,189,190,191,192]]
},{
name:"collision",width:32,height:24,linkWithCollision:!1,visible:1,tilesetName:"",repeat:!1,
preRender:!1,distance:1,tilesize:20,foreground:!1,data:[[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[2,24,0,0,2,24,0,0,0,0,0,0,0,2,24,0,0,2,24,0,0,0,0,0,0,0,2,24,0,0,2,24],[8,1,1,1,1,9,0,0,0,0,0,0,0,8,1,1,1,1,9,0,0,
0,0,0,0,0,8,1,1,1,1,9],[19,1,1,1,1,20,0,0,0,0,0,0,0,19,1,1,1,1,20,0,0,0,0,0,0,0,19,1,1,1,1,20],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,
0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,
1,1,1,1,1,1,1],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0]]
},{
name:"fg",width:32,height:24,linkWithCollision:!1,visible:1,tilesetName:"media/graphics/sprites/blocker/tileset-small.png",repeat:!1,preRender:!0,distance:"1",tilesize:20,foreground:!1,data:[[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,
0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[163,164,0,0,163,164,0,0,0,0,0,0,0,163,164,0,0,163,164,0,0,0,0,0,0,0,163,164,0,0,163,164],[8,34,12,12,23,9,0,0,0,0,0,0,0,8,34,12,12,23,9,0,0,0,0,0,0,0,8,34,12,12,23,9],[19,47,47,47,47,20,0,0,0,0,0,0,0,19,47,47,47,47,20,0,0,0,0,0,0,0,19,47,47,47,47,20],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,
0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,
0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[12,12,12,12,12,12,12,12,12,12,12,12,12,12,12,12,12,12,12,12,12,12,12,12,12,12,12,12,12,12,12,12],[1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1],[1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,
1]]
}]
};
Level23Resources=[new ig.Image("media/graphics/sprites/game/bg.png"),new ig.Image("media/graphics/sprites/blocker/tileset-small.png")]
});
ig.baked=!0;

ig.module("game.levels.24").requires("impact.image","game.entities.game-control","game.entities.obs-plank","game.entities.enemy","game.entities.player").defines(function(){
Level24={
entities:[{
type:"EntityGameControl",x:0,y:0,settings:{
explodeSize:40,star3:15,star2:30,star1:45
}
},{
type:"EntityObsPlank",x:480,y:100,settings:{
sizeX:80
}
},{
type:"EntityObsPlank",x:440,y:280,settings:{
sizeX:80
}
},{
type:"EntityObsPlank",x:280,y:260,settings:{
sizeX:60
}
},{
type:"EntityObsPlank",x:260,y:120,settings:{
sizeX:80
}
},
{
type:"EntityEnemy",x:505,y:359.04
},{
type:"EntityEnemy",x:355,y:359.04
},{
type:"EntityEnemy",x:375,y:239.04
},{
type:"EntityEnemy",x:195,y:359.04
},{
type:"EntityPlayer",x:4,y:360
}],layer:[{
name:"bg",width:16,height:12,linkWithCollision:!1,visible:1,tilesetName:"media/graphics/sprites/game/bg.png",repeat:!1,preRender:!0,distance:"1",tilesize:40,foreground:!1,data:[[1,2,3,4,5,6,7,8,9,10,11,12,13,14,15,16],[17,18,19,20,21,22,23,24,25,26,27,28,29,30,31,32],[33,34,35,36,37,38,39,40,41,42,43,44,45,46,47,48],
[49,50,51,52,53,54,55,56,57,58,59,60,61,62,63,64],[65,66,67,68,69,70,71,72,73,74,75,76,77,78,79,80],[81,82,83,84,85,86,87,88,89,90,91,92,93,94,95,96],[97,98,99,100,101,102,103,104,105,106,107,108,109,110,111,112],[113,114,115,116,117,118,119,120,121,122,123,124,125,126,127,128],[129,130,131,132,133,134,135,136,137,138,139,140,141,142,143,144],[145,146,147,148,149,150,151,152,153,154,155,156,157,158,159,160],[161,162,163,164,165,166,167,168,169,170,171,172,173,174,175,176],[177,178,179,180,181,182,
183,184,185,186,187,188,189,190,191,192]]
},{
name:"collision",width:32,height:24,linkWithCollision:!1,visible:1,tilesetName:"",repeat:!1,preRender:!1,distance:1,tilesize:20,foreground:!1,data:[[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,24,0,0,0,0,2,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,24,0,0,0,0,2,0,0,0,0,0,1,24,0,0,2,1,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,1,24,0,0,2,1,0,0,
0,0,0,1,1,0,0,1,1,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,1,1,0,0,1,1,0,0,0,0,0,1,0,0,0,0,1,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,1,0,0,0,0,1,0,0,0,0,2,1,35,0,0,1,1,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,1,1,0,0,1,1,0,0,0,2,1,35,0,2,0,1,1,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,1,1,0,0,1,1,0,0,2,1,35,0,2,1,0,1,1,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,2,1,35,0,0,1,1,1,1,1,35,0,2,1,1,0,1,1,0,0,0],[0,0,0,0,0,0,0,0,0,0,2,1,35,0,2,0,1,1,1,1,35,0,2,1,1,35,0,1,1,0,0,0],[0,0,0,0,0,0,0,0,0,2,1,35,0,2,1,0,1,1,0,0,0,2,1,1,35,0,2,1,1,0,0,0],[0,0,
0,0,0,0,0,0,2,1,35,0,2,1,1,0,1,1,0,0,0,1,1,35,0,2,1,1,35,0,0,0],[0,0,0,0,0,0,0,2,1,1,0,2,1,1,0,0,0,1,0,0,0,1,1,0,0,1,1,1,0,0,0,0],[0,0,0,0,0,0,0,1,1,1,0,1,1,1,1,0,1,1,0,0,0,1,0,0,0,0,1,1,0,0,0,0],[0,0,0,0,0,0,0,1,1,1,0,1,1,1,1,0,13,1,1,1,1,1,1,24,0,13,1,1,24,0,0,0],[0,0,0,0,0,0,0,1,1,1,0,1,1,1,1,24,0,13,1,1,1,1,1,1,24,0,13,1,1,24,0,0],[0,0,0,0,0,0,0,1,1,35,0,13,1,1,1,1,24,0,0,13,1,1,1,1,35,0,0,13,1,1,0,0],[0,0,0,0,0,0,0,1,1,0,0,0,1,1,1,1,1,0,0,0,1,1,1,1,0,0,0,0,1,1,0,0],[0,0,0,0,0,0,0,1,1,0,0,0,1,
1,1,1,1,0,0,0,1,1,1,1,0,0,0,0,1,1,0,0],[0,0,0,0,0,0,0,1,1,0,0,0,1,1,1,1,1,0,0,0,1,1,1,1,0,0,0,0,1,1,0,0],[1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0]]
},{
name:"fg",width:32,height:24,linkWithCollision:!1,visible:1,tilesetName:"media/graphics/sprites/blocker/tileset-small.png",repeat:!1,preRender:!0,distance:"1",tilesize:20,foreground:!1,data:[[0,0,
0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,144,144,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,144,144,144,0,0,0,0,0,0,0,144,144,144,144,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,144,144,144,144,0,0,0,0,0,0,0,144,144,144,0,0,0,0,0],[0,0,0,0,0,0,
0,0,0,0,0,0,0,0,144,144,0,0,0,0,0,0,0,144,144,144,144,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,144,144,0,0,0,0,0,0,144,144,144,144,144,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,144,144,144,0,0,0,0,144,144,144,144,144,144,144,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,144,144,144,144,0,0,0,144,144,144,144,144,144,144,144,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,144,144,144,144,144,0,0,144,144,144,144,144,144,144,144,144,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,144,144,144,144,144,144,0,0,144,144,144,144,0,144,144,144,144,0,0,
0,0,0],[0,0,0,0,0,0,0,0,0,0,144,144,144,144,144,144,144,0,144,144,144,0,0,144,144,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,144,144,144,0,144,144,144,144,144,144,144,0,144,144,144,144,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,144,144,0,0,144,144,144,144,0,0,0,0,0,144,144,144,144,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,144,144,0,0,0,144,144,144,0,0,0,0,0,0,144,144,144,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,144,144,144,0,0,0,144,144,144,144,144,0,0,0,0,144,144,144,144,0,0,0,0],[0,0,0,0,0,0,0,0,0,144,144,144,0,0,0,0,0,144,144,144,
0,0,0,0,144,144,144,144,0,0,0,0],[0,0,0,0,0,0,0,0,0,144,144,144,0,0,0,0,0,144,144,144,0,0,0,0,144,144,144,144,0,0,0,0],[0,0,0,0,0,0,0,0,0,144,144,144,0,0,0,0,0,144,144,144,0,0,0,0,144,144,144,144,0,0,0,0],[12,12,12,12,12,12,12,12,12,12,12,12,12,12,12,12,12,12,12,12,12,12,12,12,12,12,12,12,12,12,12,12],[1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1],[1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1]]
},{
name:"building",width:32,height:24,linkWithCollision:!1,visible:1,
tilesetName:"media/graphics/sprites/blocker/brickset.png",repeat:!1,preRender:!0,distance:"1",tilesize:20,foreground:!1,data:[[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,24,0,0,0,0,2,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,24,0,0,0,0,2,0,0,0,0,0,1,24,0,0,2,1,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,1,24,0,0,2,1,0,0,0,0,0,1,1,0,0,1,1,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,1,1,0,0,1,1,0,0,
0,0,0,1,0,0,0,0,1,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,1,0,0,0,0,1,0,0,0,0,2,1,35,0,0,1,1,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,1,1,0,0,1,1,0,0,0,2,1,35,0,2,0,1,1,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,1,1,0,0,1,1,0,0,2,1,35,0,2,1,0,1,1,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,2,1,35,0,0,1,1,1,1,1,35,0,2,1,1,0,1,1,0,0,0],[0,0,0,0,0,0,0,0,0,0,2,1,35,0,2,0,1,1,1,1,35,0,2,1,1,35,0,1,1,0,0,0],[0,0,0,0,0,0,0,0,0,2,1,35,0,2,1,0,1,1,0,0,0,2,1,1,35,0,2,1,1,0,0,0],[0,0,0,0,0,0,0,0,2,1,35,0,2,1,1,0,1,1,0,0,0,1,1,35,0,2,1,1,35,0,0,0],[0,
0,0,0,0,0,0,2,1,1,0,2,1,1,0,0,0,1,0,0,0,1,1,0,0,1,1,1,0,0,0,0],[0,0,0,0,0,0,0,1,1,1,0,1,1,1,1,0,1,1,0,0,0,1,0,0,0,0,1,1,0,0,0,0],[0,0,0,0,0,0,0,1,1,1,0,1,1,1,1,0,13,1,1,1,1,1,1,24,0,13,1,1,24,0,0,0],[0,0,0,0,0,0,0,1,1,1,0,1,1,1,1,24,0,13,1,1,1,1,1,1,24,0,13,1,1,24,0,0],[0,0,0,0,0,0,0,1,1,35,0,13,1,1,1,1,24,0,0,13,1,1,1,1,35,0,0,13,1,1,0,0],[0,0,0,0,0,0,0,1,1,0,0,0,1,1,1,1,1,0,0,0,1,1,1,1,0,0,0,0,1,1,0,0],[0,0,0,0,0,0,0,1,1,0,0,0,1,1,1,1,1,0,0,0,1,1,1,1,0,0,0,0,1,1,0,0],[0,0,0,0,0,0,0,1,1,0,0,0,1,
1,1,1,1,0,0,0,1,1,1,1,0,0,0,0,1,1,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0]]
}]
};
Level24Resources=[new ig.Image("media/graphics/sprites/game/bg.png"),new ig.Image("media/graphics/sprites/blocker/tileset-small.png"),new ig.Image("media/graphics/sprites/blocker/brickset.png")]
});
ig.baked=!0;

ig.module("game.levels.25").requires("impact.image","game.entities.game-control","game.entities.obs-pully-pair","game.entities.enemy","game.entities.player").defines(function(){
Level25={
entities:[{
type:"EntityGameControl",x:0,y:0,settings:{
explodeSize:38,star3:10,star2:20,star1:30
}
},{
type:"EntityObsPullyPair",x:402,y:194,settings:{
gap:100,ropeLength:160,plankSize:56,knotHeight:20
}
},{
type:"EntityEnemy",x:495,y:195,settings:{
pulley:1
}
},{
type:"EntityEnemy",x:295,y:195
},{
type:"EntityEnemy",x:495,y:359.04
},
{
type:"EntityEnemy",x:295,y:359.04
},{
type:"EntityPlayer",x:4,y:360
}],layer:[{
name:"bg",width:16,height:12,linkWithCollision:!1,visible:1,tilesetName:"media/graphics/sprites/game/bg.png",repeat:!1,preRender:!0,distance:"1",tilesize:40,foreground:!1,data:[[1,2,3,4,5,6,7,8,9,10,11,12,13,14,15,16],[17,18,19,20,21,22,23,24,25,26,27,28,29,30,31,32],[33,34,35,36,37,38,39,40,41,42,43,44,45,46,47,48],[49,50,51,52,53,54,55,56,57,58,59,60,61,62,63,64],[65,66,67,68,69,70,71,72,73,74,75,76,77,78,79,80],[81,82,
83,84,85,86,87,88,89,90,91,92,93,94,95,96],[97,98,99,100,101,102,103,104,105,106,107,108,109,110,111,112],[113,114,115,116,117,118,119,120,121,122,123,124,125,126,127,128],[129,130,131,132,133,134,135,136,137,138,139,140,141,142,143,144],[145,146,147,148,149,150,151,152,153,154,155,156,157,158,159,160],[161,162,163,164,165,166,167,168,169,170,171,172,173,174,175,176],[177,178,179,180,181,182,183,184,185,186,187,188,189,190,191,192]]
},{
name:"collision",width:32,height:24,linkWithCollision:!1,visible:1,
tilesetName:"",repeat:!1,preRender:!1,distance:1,tilesize:20,foreground:!1,data:[[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,2,1,0,0,0,2,0,0,1,0,0,2,0,0,0,24,0,0,1,24],[0,0,0,0,0,0,0,0,0,0,0,0,1,1,0,0,0,1,0,0,1,0,0,1,0,0,0,1,0,0,1,1],[0,0,0,0,0,0,0,0,0,0,0,
0,1,1,0,0,0,1,0,0,1,0,0,1,0,0,0,1,0,0,1,1],[0,0,0,0,0,0,0,0,0,0,0,0,1,1,0,0,0,1,0,0,1,0,0,1,0,0,0,1,0,0,1,1],[0,0,0,0,0,0,0,0,0,0,0,0,1,1,0,0,0,1,0,0,1,0,0,1,0,0,0,1,0,0,1,1],[0,0,0,0,0,0,0,0,0,0,0,0,1,1,0,0,0,1,0,0,1,0,0,1,0,0,0,1,0,0,1,1],[0,0,0,0,0,0,0,0,0,0,0,0,1,1,0,0,0,1,0,0,1,0,0,1,0,0,0,1,0,0,1,1],[0,0,0,0,0,0,0,0,0,0,0,0,1,1,0,0,0,0,0,2,1,24,0,0,0,0,0,0,0,2,1,1],[0,0,0,0,0,0,0,0,0,0,0,0,1,1,0,0,0,0,2,1,1,1,24,0,0,0,0,0,2,1,1,35],[0,0,0,0,0,0,0,0,0,0,0,0,1,1,0,0,0,2,1,35,0,13,1,24,0,0,0,2,
1,1,35,0],[0,0,0,0,0,0,0,0,0,0,0,0,1,1,0,0,0,1,35,0,0,0,13,1,0,0,0,1,1,35,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,1,1,0,0,0,1,0,0,0,0,0,1,0,0,0,1,1,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,1,1,0,0,0,1,0,0,0,0,0,1,0,0,0,1,1,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,1,1,0,0,0,1,0,0,0,0,0,1,0,0,0,1,1,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,1,1,0,0,0,1,0,0,0,0,0,1,0,0,0,1,1,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,1,1,0,0,0,1,0,0,0,0,0,1,0,0,0,1,1,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,1,1,0,0,0,1,0,0,0,0,0,1,0,0,0,1,1,0,0,0],[1,1,1,1,1,1,1,1,1,1,1,1,1,
1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0]]
},{
name:"fg",width:32,height:24,linkWithCollision:!1,visible:1,tilesetName:"media/graphics/sprites/blocker/tileset-small.png",repeat:!1,preRender:!0,distance:"1",tilesize:20,foreground:!1,data:[[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,
0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,144,144,144,0,144,144,0,144,144,0,144,144,144,0,144,144,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,144,144,144,0,144,144,0,144,144,0,144,144,144,0,144,144,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,144,144,144,0,144,144,0,144,144,0,144,144,144,0,144,144,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,144,144,144,
0,144,144,0,144,144,0,144,144,144,0,144,144,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,144,144,144,0,144,144,0,144,144,0,144,144,144,0,144,144,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,144,144,144,0,144,144,0,144,144,0,144,144,144,0,144,144,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,144,144,144,144,144,144,0,144,144,144,144,144,144,144,144,144,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,144,144,144,144,144,144,0,144,144,144,144,144,144,144,144,144,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,144,144,144,144,144,144,144,144,144,144,144,144,144,
144,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,144,144,144,0,144,144,144,144,144,0,144,144,144,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,144,144,144,0,144,144,144,144,144,0,144,144,144,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,144,144,144,0,144,144,144,144,144,0,144,144,144,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,144,144,144,0,144,144,144,144,144,0,144,144,144,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,144,144,144,0,144,144,144,144,144,0,144,144,144,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,144,144,144,0,144,144,
144,144,144,0,144,144,144,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,144,144,144,0,144,144,144,144,144,0,144,144,144,0,0,0,0,0],[12,12,12,12,12,12,12,12,12,12,12,12,12,12,12,12,12,12,12,12,12,12,12,12,12,12,12,12,12,12,12,12],[1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1],[1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1]]
},{
name:"building",width:32,height:24,linkWithCollision:!1,visible:1,tilesetName:"media/graphics/sprites/blocker/brickset.png",repeat:!1,preRender:!0,
distance:"1",tilesize:20,foreground:!1,data:[[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,2,1,0,0,0,2,0,0,1,0,0,2,0,0,0,24,0,0,1,24],[0,0,0,0,0,0,0,0,0,0,0,0,1,1,0,0,0,1,0,0,1,0,0,1,0,0,0,1,0,0,1,1],[0,0,0,0,0,0,0,0,0,0,0,0,1,1,0,0,0,1,0,0,1,0,0,1,0,0,0,1,0,
0,1,1],[0,0,0,0,0,0,0,0,0,0,0,0,1,1,0,0,0,1,0,0,1,0,0,1,0,0,0,1,0,0,1,1],[0,0,0,0,0,0,0,0,0,0,0,0,1,1,0,0,0,1,0,0,1,0,0,1,0,0,0,1,0,0,1,1],[0,0,0,0,0,0,0,0,0,0,0,0,1,1,0,0,0,1,0,0,1,0,0,1,0,0,0,1,0,0,1,1],[0,0,0,0,0,0,0,0,0,0,0,0,1,1,0,0,0,1,0,0,1,0,0,1,0,0,0,1,0,0,1,1],[0,0,0,0,0,0,0,0,0,0,0,0,1,1,0,0,0,0,0,2,1,24,0,0,0,0,0,0,0,2,1,1],[0,0,0,0,0,0,0,0,0,0,0,0,1,1,0,0,0,0,2,1,1,1,24,0,0,0,0,0,2,1,1,35],[0,0,0,0,0,0,0,0,0,0,0,0,1,1,0,0,0,2,1,35,0,13,1,24,0,0,0,2,1,1,35,0],[0,0,0,0,0,0,0,0,0,0,0,0,
1,1,0,0,0,1,35,0,0,0,13,1,0,0,0,1,1,35,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,1,1,0,0,0,1,0,0,0,0,0,1,0,0,0,1,1,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,1,1,0,0,0,1,0,0,0,0,0,1,0,0,0,1,1,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,1,1,0,0,0,1,0,0,0,0,0,1,0,0,0,1,1,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,1,1,0,0,0,1,0,0,0,0,0,1,0,0,0,1,1,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,1,1,0,0,0,1,0,0,0,0,0,1,0,0,0,1,1,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,1,1,0,0,0,1,0,0,0,0,0,1,0,0,0,1,1,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,
0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0]]
}]
};
Level25Resources=[new ig.Image("media/graphics/sprites/game/bg.png"),new ig.Image("media/graphics/sprites/blocker/tileset-small.png"),new ig.Image("media/graphics/sprites/blocker/brickset.png")]
});
ig.baked=!0;

ig.module("game.levels.26").requires("impact.image","game.entities.game-control","game.entities.obs-up-down","game.entities.enemy","game.entities.player").defines(function(){
Level26={
entities:[{
type:"EntityGameControl",x:0,y:0,settings:{
explodeSize:40,star3:17,star2:30,star1:38
}
},{
type:"EntityObsUpDown",x:224,y:80,settings:{
sizeX:50,topY:80,bottomY:350,rotate:10
}
},{
type:"EntityEnemy",x:415,y:219.04
},{
type:"EntityEnemy",x:495,y:219.04
},{
type:"EntityEnemy",x:535,y:119.04
},{
type:"EntityEnemy",x:575,
y:239.04
},{
type:"EntityEnemy",x:535,y:359.04
},{
type:"EntityEnemy",x:395,y:359.04
},{
type:"EntityEnemy",x:415,y:119.04
},{
type:"EntityPlayer",x:4,y:360
}],layer:[{
name:"collision",width:32,height:24,linkWithCollision:!1,visible:1,tilesetName:"",repeat:!1,preRender:!1,distance:1,tilesize:20,foreground:!1,data:[[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,27,28,29,0,0,0,0,0,0,0,0,0,0,0,27,28,29,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,16,17,18,27,28,29,0,0,0,27,28,29,
0,0,16,17,18,27,28,29,0],[0,0,0,0,0,0,0,0,27,28,29,0,0,0,16,17,18,27,28,29,16,17,18,27,28,29,0,0,16,17,18,24],[0,0,0,0,0,0,0,0,16,17,18,0,0,0,0,0,0,16,17,18,27,28,29,16,17,18,27,28,29,0,0,1],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,27,28,29,0,0,0,16,17,18,24,0,0,16,17,18,24,0,1],[0,0,0,0,0,0,0,0,27,28,29,0,0,0,16,17,18,27,28,29,0,0,0,1,0,2,0,0,0,1,0,1],[0,0,0,0,0,0,0,0,16,17,18,0,0,0,0,0,0,13,1,1,0,0,0,1,0,1,0,0,0,1,0,1],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,27,28,29,0,13,1,0,0,0,1,0,1,0,0,0,1,0,1],[0,0,0,0,0,0,0,0,27,
28,29,0,0,0,16,17,18,24,0,13,1,1,1,1,0,1,1,1,1,1,0,1],[0,0,0,0,0,0,0,0,16,17,18,0,0,0,0,0,0,13,24,0,16,17,18,1,0,14,15,1,1,1,0,1],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,27,28,29,0,13,24,0,0,0,1,0,0,0,1,36,37,0,1],[0,0,0,0,0,0,0,0,27,28,29,0,0,0,16,17,18,24,0,1,0,0,0,1,0,0,0,1,0,0,0,1],[0,0,0,0,0,0,0,0,16,17,18,0,0,0,0,0,0,13,24,1,0,0,0,1,0,0,0,1,0,0,0,1],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,27,28,29,0,13,1,1,1,1,1,1,1,1,1,0,0,0,1],[0,0,0,0,0,0,0,0,27,28,29,0,0,0,16,17,18,24,0,0,0,0,0,16,17,18,1,1,1,1,1,1],[0,0,0,0,
0,0,0,0,16,17,18,0,0,0,0,0,0,13,24,0,0,0,0,0,0,0,16,17,18,1,1,1],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,27,28,29,0,13,1,1,1,1,27,28,29,0,0,0,1,1,1],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,16,17,18,24,0,0,0,0,1,1,1,1,0,0,0,1,1,35],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,1,24,0,0,0,1,1,1,1,0,0,0,1,1,0],[0,0,0,0,0,0,0,0,1,1,1,1,1,1,1,1,1,1,1,0,0,0,1,1,1,1,0,0,0,1,1,0],[1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,
0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0]]
},{
name:"bg",width:16,height:12,linkWithCollision:!1,visible:1,tilesetName:"media/graphics/sprites/game/bg.png",repeat:!1,preRender:!0,distance:"1",tilesize:40,foreground:!1,data:[[1,2,3,4,5,6,7,8,9,10,11,12,13,14,15,16],[17,18,19,20,21,22,23,24,25,26,27,28,29,30,31,32],[33,34,35,36,37,38,39,40,41,42,43,44,45,46,47,48],[49,50,51,52,53,54,55,56,57,58,59,60,61,62,63,64],[65,66,67,68,69,70,71,72,73,74,75,76,77,78,79,80],[81,82,83,84,85,86,87,88,89,90,91,92,93,94,
95,96],[97,98,99,100,101,102,103,104,105,106,107,108,109,110,111,112],[113,114,115,116,117,118,119,120,121,122,123,124,125,126,127,128],[129,130,131,132,133,134,135,136,137,138,139,140,141,142,143,144],[145,146,147,148,149,150,151,152,153,154,155,156,157,158,159,160],[161,162,163,164,165,166,167,168,169,170,171,172,173,174,175,176],[177,178,179,180,181,182,183,184,185,186,187,188,189,190,191,192]]
},{
name:"fg",width:32,height:24,linkWithCollision:!1,visible:1,tilesetName:"media/graphics/sprites/blocker/tileset-small.png",
repeat:!1,preRender:!0,distance:"1",tilesize:20,foreground:!1,data:[[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,144,144,144,0,0,0,0,0,0,0,0,0,0,0,144,144,144,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,144,144,144,144,144,144,0,0,0,144,144,144,0,0,144,144,144,144,144,144,0],[0,0,0,0,0,0,0,0,144,144,144,144,144,144,144,144,144,144,144,144,144,144,144,144,144,144,144,144,144,144,144,0],[0,0,0,0,0,0,0,
0,144,144,144,144,144,144,144,144,144,144,144,144,144,144,144,144,144,144,144,144,144,144,144,0],[0,0,0,0,0,0,0,0,144,144,144,144,144,144,144,144,144,144,144,144,144,144,144,144,144,144,144,144,144,144,144,0],[0,0,0,0,0,0,0,0,144,144,144,144,144,144,144,144,144,144,144,144,144,144,144,144,144,0,144,144,144,144,144,0],[0,0,0,0,0,0,0,0,144,144,144,144,144,144,144,144,144,144,144,144,144,144,144,144,144,144,144,144,144,144,144,0],[0,0,0,0,0,0,0,0,144,144,144,144,144,144,144,144,144,144,144,144,144,144,
144,144,144,144,144,144,144,144,144,0],[0,0,0,0,0,0,0,0,144,144,144,144,144,144,144,144,144,144,144,144,144,144,144,144,144,144,144,144,144,144,144,0],[0,0,0,0,0,0,0,0,144,144,144,144,144,144,144,144,144,144,144,144,144,144,144,144,144,144,144,0,144,144,144,0],[0,0,0,0,0,0,0,0,144,144,144,144,144,144,144,144,144,144,144,144,144,144,144,144,144,144,144,0,144,144,144,0],[0,0,0,0,0,0,0,0,144,144,144,144,144,144,144,144,144,144,144,144,144,144,144,144,144,144,144,144,144,144,144,0],[0,0,0,0,0,0,0,0,144,
144,144,144,144,144,144,144,144,144,144,144,144,144,144,144,144,144,144,144,144,144,144,0],[0,0,0,0,0,0,0,0,144,144,144,144,144,144,144,144,144,144,144,144,144,144,144,144,144,144,144,144,144,144,0,0],[0,0,0,0,0,0,0,0,144,144,144,144,144,144,144,144,144,144,144,144,144,144,144,144,144,144,144,144,144,144,0,0],[0,0,0,0,0,0,0,0,144,144,144,144,144,144,144,144,144,144,144,144,144,144,144,144,144,144,144,144,144,144,0,0],[0,0,0,0,0,0,0,0,144,144,144,144,144,144,144,144,144,144,144,144,144,144,144,144,
144,144,144,144,144,144,0,0],[0,0,0,0,0,0,0,0,144,144,144,144,144,144,144,144,144,144,144,144,144,144,144,144,144,144,144,144,144,144,0,0],[0,0,0,0,0,0,0,0,144,144,144,144,144,144,144,144,144,144,144,144,144,144,144,144,144,144,144,144,144,0,0,0],[12,12,12,12,12,12,12,12,12,12,12,12,12,12,12,12,12,12,12,12,12,12,12,12,12,12,12,12,12,12,12,12],[1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1],[1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1]]
},{
name:"building",width:32,
height:24,linkWithCollision:!1,visible:1,tilesetName:"media/graphics/sprites/blocker/brickset.png",repeat:!1,preRender:!0,distance:"1",tilesize:20,foreground:!1,data:[[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,27,28,29,0,0,0,0,0,0,0,0,0,0,0,27,28,29,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,16,17,18,27,28,29,0,0,0,27,28,29,0,0,16,17,18,27,28,29,0],[0,0,0,0,0,0,0,0,27,28,29,0,0,0,16,17,18,27,28,29,16,17,18,27,28,29,0,0,16,17,18,24],[0,0,0,0,0,0,0,0,16,17,18,0,0,
0,0,0,0,16,17,18,27,28,29,16,17,18,27,28,29,0,0,1],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,27,28,29,0,0,0,16,17,18,24,0,0,16,17,18,24,0,1],[0,0,0,0,0,0,0,0,27,28,29,0,0,0,16,17,18,27,28,29,0,0,0,1,0,2,0,0,0,1,0,1],[0,0,0,0,0,0,0,0,16,17,18,0,0,0,0,0,0,13,1,1,0,0,0,1,0,1,0,0,0,1,0,1],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,27,28,29,0,13,1,0,0,0,1,0,1,0,0,0,1,0,1],[0,0,0,0,0,0,0,0,27,28,29,0,0,0,16,17,18,24,0,13,1,1,1,1,0,1,1,1,1,1,0,1],[0,0,0,0,0,0,0,0,16,17,18,0,0,0,0,0,0,13,24,0,16,17,18,1,0,14,15,1,1,1,0,1],[0,0,0,0,
0,0,0,0,0,0,0,0,0,0,27,28,29,0,13,24,0,0,0,1,0,0,0,1,36,37,0,1],[0,0,0,0,0,0,0,0,27,28,29,0,0,0,16,17,18,24,0,1,0,0,0,1,0,0,0,1,0,0,0,1],[0,0,0,0,0,0,0,0,16,17,18,0,0,0,0,0,0,13,24,1,0,0,0,1,0,0,0,1,0,0,0,1],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,27,28,29,0,13,1,1,1,1,1,1,1,1,1,0,0,0,1],[0,0,0,0,0,0,0,0,27,28,29,0,0,0,16,17,18,24,0,0,0,0,0,16,17,18,1,1,1,1,1,1],[0,0,0,0,0,0,0,0,16,17,18,0,0,0,0,0,0,13,24,0,0,0,0,0,0,0,16,17,18,1,1,1],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,27,28,29,0,13,1,1,1,1,27,28,29,0,0,0,1,1,1],
[0,0,0,0,0,0,0,0,0,0,0,0,0,0,16,17,18,24,0,0,0,0,1,1,1,1,0,0,0,1,1,35],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,1,24,0,0,0,1,1,1,1,0,0,0,1,1,0],[0,0,0,0,0,0,0,0,1,1,1,1,1,1,1,1,1,1,1,0,0,0,1,1,1,1,0,0,0,1,1,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0]]
}]
};
Level26Resources=[new ig.Image("media/graphics/sprites/game/bg.png"),new ig.Image("media/graphics/sprites/blocker/tileset-small.png"),
new ig.Image("media/graphics/sprites/blocker/brickset.png")]
});
ig.baked=!0;

ig.module("game.levels.27").requires("impact.image","game.entities.game-control","game.entities.obs-up-down","game.entities.obs-fan","game.entities.enemy","game.entities.player").defines(function(){
Level27={
entities:[{
type:"EntityGameControl",x:0,y:0,settings:{
explodeSize:60,star3:12,star2:24,star1:36
}
},{
type:"EntityObsUpDown",x:304,y:184,settings:{
sizeX:90,topY:104,bottomY:284,speed:5
}
},{
type:"EntityObsFan",x:364,y:256,settings:{
sizeX:110
}
},{
type:"EntityEnemy",x:465,y:359.04
},{
type:"EntityEnemy",
x:365,y:359.04
},{
type:"EntityEnemy",x:265,y:359.04
},{
type:"EntityEnemy",x:249,y:119.04
},{
type:"EntityEnemy",x:565,y:359.04
},{
type:"EntityEnemy",x:165,y:359.04
},{
type:"EntityPlayer",x:20,y:220
}],layer:[{
name:"bg",width:16,height:12,linkWithCollision:!1,visible:1,tilesetName:"media/graphics/sprites/game/bg.png",repeat:!1,preRender:!0,distance:"1",tilesize:40,foreground:!1,data:[[1,2,3,4,5,6,7,8,9,10,11,12,13,14,15,16],[17,18,19,20,21,22,23,24,25,26,27,28,29,30,31,32],[33,34,35,36,37,38,39,40,41,42,
43,44,45,46,47,48],[49,50,51,52,53,54,55,56,57,58,59,60,61,62,63,64],[65,66,67,68,69,70,71,72,73,74,75,76,77,78,79,80],[81,82,83,84,85,86,87,88,89,90,91,92,93,94,95,96],[97,98,99,100,101,102,103,104,105,106,107,108,109,110,111,112],[113,114,115,116,117,118,119,120,121,122,123,124,125,126,127,128],[129,130,131,132,133,134,135,136,137,138,139,140,141,142,143,144],[145,146,147,148,149,150,151,152,153,154,155,156,157,158,159,160],[161,162,163,164,165,166,167,168,169,170,171,172,173,174,175,176],[177,
178,179,180,181,182,183,184,185,186,187,188,189,190,191,192]]
},{
name:"collision",width:32,height:24,linkWithCollision:!1,visible:1,tilesetName:"",repeat:!1,preRender:!1,distance:1,tilesize:20,foreground:!1,data:[[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,2,
1,1,1,1,1,1,1,1,0,0,0,0,0,0,0,0,0,0,0,1],[0,0,0,0,0,0,0,0,0,0,2,1,35,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,1],[0,0,0,0,0,0,0,0,0,2,1,35,0,0,0,0,0,0,0,0,0,0,2,1,0,0,0,0,0,0,0,1],[0,0,0,0,0,0,0,0,2,1,35,0,0,0,0,0,0,0,0,0,0,2,1,35,0,0,0,0,0,0,0,1],[0,0,0,0,0,0,0,2,1,35,0,0,0,0,0,0,0,0,0,0,2,1,35,0,0,0,2,1,0,0,0,1],[0,0,0,0,0,0,2,1,1,1,1,1,1,1,1,0,0,0,0,0,1,35,0,0,0,2,1,35,0,0,0,1],[0,0,0,0,0,0,1,35,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,2,1,35,0,0,0,2,1],[0,0,0,0,0,0,1,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,1,35,
0,0,0,2,1,1],[0,0,0,0,0,0,1,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,2,1,35,1],[0,0,0,0,0,0,1,0,0,0,0,0,0,2,1,0,0,0,0,0,0,0,0,0,0,0,0,0,1,35,0,1],[1,1,1,1,0,0,1,0,0,0,0,0,2,1,35,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,1],[0,0,0,1,0,0,1,0,0,0,0,2,1,35,0,0,2,1,0,0,0,0,0,0,1,24,0,0,0,0,0,1],[0,0,0,1,0,0,1,0,0,0,0,1,35,0,0,0,1,35,0,0,0,1,0,0,13,1,24,0,0,0,0,1],[0,0,0,1,0,0,1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1,0,0,0,13,1,0,0,0,0,1],[0,0,0,1,0,0,1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],[0,0,0,1,0,0,1,0,
0,0,0,1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],[0,0,0,1,0,0,1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],[0,0,0,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0]]
},{
name:"fg",width:32,height:24,linkWithCollision:!1,visible:1,tilesetName:"media/graphics/sprites/blocker/tileset-small.png",repeat:!1,preRender:!0,distance:"1",tilesize:20,foreground:!1,
data:[[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,144,144,144,144,144,144,144,144,144,144,144,144,144,144,144,144,144,144,144],[0,0,0,0,0,0,0,0,0,0,0,144,144,144,144,144,144,144,144,144,144,144,144,144,144,144,144,144,144,144,144,144],[0,0,0,0,0,0,0,0,0,
0,144,144,144,144,144,144,144,144,144,144,144,144,144,144,144,144,144,144,144,144,144,144],[0,0,0,0,0,0,0,0,0,144,144,144,144,144,144,144,144,144,144,144,144,144,144,144,144,144,144,144,144,144,144,144],[0,0,0,0,0,0,0,0,144,144,144,144,144,144,144,144,144,144,144,144,144,144,144,144,144,144,144,144,144,144,144,144],[0,0,0,0,0,0,0,144,144,144,144,144,144,144,144,144,144,144,144,144,144,144,144,144,144,144,144,144,144,144,144,144],[0,0,0,0,0,0,144,144,144,144,144,144,144,144,144,144,144,144,144,144,
144,144,144,144,144,144,144,144,144,144,144,144],[0,0,0,0,0,0,144,144,144,144,144,144,144,144,144,144,144,144,144,144,144,144,144,144,144,144,144,144,144,144,144,144],[0,0,0,0,0,0,144,144,144,144,144,144,144,144,144,144,144,144,144,144,144,144,144,144,144,144,144,144,144,144,144,144],[0,0,0,0,0,0,144,144,144,144,144,144,144,144,144,144,144,144,144,144,144,144,144,144,144,144,144,144,144,144,144,144],[12,12,12,70,0,0,144,144,144,144,144,144,144,144,144,144,144,144,144,144,144,144,144,144,144,144,144,
144,144,144,144,144],[47,47,188,49,0,0,144,144,144,144,144,144,144,144,144,144,144,144,144,144,144,144,144,144,144,144,144,144,144,144,144,144],[0,0,48,49,0,0,144,144,144,144,144,144,144,144,144,144,144,144,144,144,144,144,144,144,144,144,144,144,144,144,144,144],[0,0,48,49,0,0,0,144,144,144,144,144,144,144,144,144,144,144,144,144,144,144,144,144,144,144,144,144,144,144,144,144],[0,0,48,49,0,0,0,144,144,144,144,144,144,144,144,144,144,144,144,144,144,144,144,144,144,144,144,144,144,144,144,144],[0,
0,48,49,0,0,0,144,144,144,144,144,144,144,144,144,144,144,144,144,144,144,144,144,144,144,144,144,144,144,144,144],[0,0,48,49,0,0,0,144,144,144,144,144,144,144,144,144,144,144,144,144,144,144,144,144,144,144,144,144,144,144,144,144],[0,0,48,178,12,12,12,12,12,12,12,12,12,12,12,12,12,12,12,12,12,12,12,12,12,12,12,12,12,12,12,12],[0,0,48,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1],[0,0,48,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1]]
},{
name:"building",width:32,height:24,
linkWithCollision:!1,visible:1,tilesetName:"media/graphics/sprites/blocker/brickset.png",repeat:!1,preRender:!0,distance:"1",tilesize:20,foreground:!1,data:[[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,2,1,1,1,1,1,1,1,1,0,0,0,0,0,0,0,0,0,0,0,1],[0,0,0,0,0,0,0,
0,0,0,2,1,35,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,1],[0,0,0,0,0,0,0,0,0,2,1,35,0,0,0,0,0,0,0,0,0,0,2,1,0,0,0,0,0,0,0,1],[0,0,0,0,0,0,0,0,2,1,35,0,0,0,0,0,0,0,0,0,0,2,1,35,0,0,0,0,0,0,0,1],[0,0,0,0,0,0,0,2,1,35,0,0,0,0,0,0,0,0,0,0,2,1,35,0,0,0,2,1,0,0,0,1],[0,0,0,0,0,0,2,1,1,1,1,1,1,1,1,0,0,0,0,0,1,35,0,0,0,2,1,35,0,0,0,1],[0,0,0,0,0,0,1,35,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,2,1,35,0,0,0,2,1],[0,0,0,0,0,0,1,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,1,35,0,0,0,2,1,1],[0,0,0,0,0,0,1,0,0,0,0,0,0,0,0,0,0,0,0,0,0,
0,0,0,0,0,0,0,2,1,35,1],[0,0,0,0,0,0,1,0,0,0,0,0,0,2,1,0,0,0,0,0,0,0,0,0,0,0,0,0,1,35,0,1],[0,0,0,0,0,0,1,0,0,0,0,0,2,1,35,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,1],[0,0,0,0,0,0,1,0,0,0,0,2,1,35,0,0,2,1,0,0,0,0,0,0,1,24,0,0,0,0,0,1],[0,0,0,0,0,0,1,0,0,0,0,1,35,0,0,0,1,35,0,0,0,1,0,0,13,1,24,0,0,0,0,1],[0,0,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1,0,0,0,13,1,0,0,0,0,1],[0,0,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],[0,0,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],[0,0,0,
0,0,0,1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0]]
}]
};
Level27Resources=[new ig.Image("media/graphics/sprites/game/bg.png"),new ig.Image("media/graphics/sprites/blocker/tileset-small.png"),new ig.Image("media/graphics/sprites/blocker/brickset.png")]
});
ig.baked=!0;

ig.module("game.levels.28").requires("impact.image","game.entities.game-control","game.entities.obs-fan","game.entities.enemy","game.entities.player").defines(function(){
Level28={
entities:[{
type:"EntityGameControl",x:0,y:0,settings:{
explodeArea:60,star3:15,star2:30,star1:45
}
},{
type:"EntityObsFan",x:456,y:244,settings:{
sizeX:80,name:"fan1"
}
},{
type:"EntityObsFan",x:292,y:288,settings:{
sizeX:80,name:"fan2"
}
},{
type:"EntityObsFan",x:452,y:344,settings:{
sizeX:80,name:"fan3"
}
},{
type:"EntityObsFan",x:880,
y:168,settings:{
sizeX:80,name:"fan4"
}
},{
type:"EntityEnemy",x:205,y:359
},{
type:"EntityEnemy",x:570,y:299.04
},{
type:"EntityEnemy",x:210,y:179.04
},{
type:"EntityPlayer",x:16,y:176
}],layer:[{
name:"bg",width:16,height:12,linkWithCollision:!1,visible:1,tilesetName:"media/graphics/sprites/game/bg.png",repeat:!1,preRender:!0,distance:"1",tilesize:40,foreground:!1,data:[[1,2,3,4,5,6,7,8,9,10,11,12,13,14,15,16],[17,18,19,20,21,22,23,24,25,26,27,28,29,30,31,32],[33,34,35,36,37,38,39,40,41,42,43,44,45,46,47,48],
[49,50,51,52,53,54,55,56,57,58,59,60,61,62,63,64],[65,66,67,68,69,70,71,72,73,74,75,76,77,78,79,80],[81,82,83,84,85,86,87,88,89,90,91,92,93,94,95,96],[97,98,99,100,101,102,103,104,105,106,107,108,109,110,111,112],[113,114,115,116,117,118,119,120,121,122,123,124,125,126,127,128],[129,130,131,132,133,134,135,136,137,138,139,140,141,142,143,144],[145,146,147,148,149,150,151,152,153,154,155,156,157,158,159,160],[161,162,163,164,165,166,167,168,169,170,171,172,173,174,175,176],[177,178,179,180,181,182,
183,184,185,186,187,188,189,190,191,192]]
},{
name:"collision",width:32,height:24,linkWithCollision:!1,visible:1,tilesetName:"",repeat:!1,preRender:!1,distance:1,tilesize:20,foreground:!1,data:[[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,1],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,1],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,1],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,1],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,
0,0,0,0,0,0,0,0,0,1],[0,0,0,0,0,0,0,0,0,2,1,1,1,1,1,1,1,1,1,1,1,0,0,0,2,1,0,0,0,0,0,1],[0,0,0,0,0,0,0,0,0,1,35,0,0,0,0,0,0,0,0,0,0,0,0,2,1,1,0,0,0,0,10,1],[0,0,0,0,0,0,0,0,0,1,0,0,0,0,0,0,0,0,0,0,0,0,0,1,1,1,0,0,0,0,21,1],[0,0,0,0,0,0,0,0,0,1,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,2,1,1],[0,0,0,0,0,0,0,0,0,1,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,2,1,1,1],[0,0,0,0,0,0,0,0,0,1,0,0,0,0,0,5,6,7,0,0,0,0,0,0,0,0,0,2,1,1,1,1],[0,0,0,0,0,0,0,0,0,1,0,0,5,6,7,38,39,40,0,0,0,0,0,0,0,0,2,1,1,1,1,1],[1,1,1,1,1,24,
0,0,2,1,1,1,38,39,40,0,0,0,0,2,1,0,0,0,0,0,0,0,0,0,0,1],[0,0,0,0,0,1,0,0,1,35,0,0,0,0,0,0,0,0,2,1,1,0,0,0,0,0,0,0,0,0,0,1],[0,0,0,0,0,1,0,0,1,0,0,0,0,1,0,0,0,0,0,0,1,0,0,0,0,1,0,0,0,0,0,1],[0,0,0,0,0,1,0,0,1,0,0,0,0,1,0,0,0,0,0,0,1,24,0,0,0,0,0,0,0,0,0,1],[0,0,0,0,0,1,0,0,1,0,0,0,0,1,0,0,0,1,0,0,1,1,24,0,0,0,0,0,0,0,0,1],[0,0,0,0,0,1,0,0,1,0,0,0,0,1,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,1],[0,0,0,0,0,1,0,0,1,0,0,0,0,1,0,0,0,0,0,0,0,0,0,0,0,0,0,1,1,1,1,1],[0,0,0,0,0,1,0,0,1,0,0,0,0,1,0,0,0,0,0,0,0,0,0,
1,0,0,0,0,0,0,0,1],[0,0,0,0,0,1,0,0,1,0,0,0,0,1,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,1],[0,0,0,0,0,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0]]
},{
name:"fg",width:32,height:24,linkWithCollision:!1,visible:1,tilesetName:"media/graphics/sprites/blocker/tileset-small.png",repeat:!1,preRender:!0,distance:"1",tilesize:20,foreground:!1,data:[[0,0,0,0,0,0,0,0,0,0,144,
144,144,144,144,144,144,144,144,144,144,144,144,144,144,144,144,144,144,144,144,0],[0,0,0,0,0,0,0,0,0,0,144,144,144,144,144,144,144,144,144,144,144,144,144,144,144,144,144,144,144,144,144,0],[0,0,0,0,0,0,0,0,0,0,144,144,144,144,144,144,144,144,144,144,144,144,144,144,144,144,144,144,144,144,144,0],[0,0,0,0,0,0,0,0,0,0,144,144,144,144,144,144,144,144,144,144,144,144,144,144,144,144,144,144,144,144,144,0],[0,0,0,0,0,0,0,0,0,0,144,144,144,144,144,144,144,144,144,144,144,144,144,144,144,144,144,144,144,
144,144,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,144,144,144,144,144,144,144,144,144,144,0],[0,0,0,0,0,0,0,0,0,0,144,144,144,144,144,144,144,144,144,144,144,144,144,144,0,0,144,144,144,144,144,0],[0,0,0,0,0,0,0,0,0,0,144,144,144,144,144,144,144,144,144,144,144,144,144,0,0,0,144,144,144,144,144,0],[0,0,0,0,0,0,0,0,0,0,144,144,144,144,144,144,144,144,144,144,144,144,144,144,144,144,144,144,144,144,0,0],[0,0,0,0,0,0,0,0,0,0,144,144,144,144,144,144,144,144,144,144,144,144,144,144,144,144,144,144,
144,0,0,0],[0,0,0,0,0,0,0,0,0,0,144,144,144,144,144,144,144,144,144,144,144,144,144,144,144,144,144,144,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,144,144,144,144,144,144,144,144,144,144,144,144,144,144,144,144,144,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,144,144,144,144,144,144,144,144,0,144,144,144,144,144,144,144,144,144,144,0],[144,144,144,144,144,0,0,0,0,144,144,144,144,144,144,144,144,144,144,144,0,144,144,144,144,144,144,144,144,144,144,0],[144,144,144,144,144,0,0,0,0,144,144,144,144,0,144,144,144,144,144,144,
0,144,144,144,144,0,144,144,144,144,144,0],[144,144,144,144,144,0,0,0,0,144,144,144,144,0,144,144,144,144,144,144,0,144,144,144,144,144,144,144,144,144,144,0],[144,144,144,144,144,0,0,0,0,144,144,144,144,0,144,144,144,0,144,144,0,0,144,144,144,144,144,144,144,144,144,0],[144,144,144,144,144,0,0,0,0,144,144,144,144,0,144,144,144,144,144,144,144,144,144,144,144,144,144,144,144,144,144,0],[144,144,144,144,144,0,0,0,0,144,144,144,144,0,144,144,144,144,144,144,144,144,144,144,144,144,144,0,0,0,0,0],[144,
144,144,144,144,0,0,0,0,144,144,144,144,0,144,144,144,144,144,144,144,144,144,0,144,144,144,144,144,144,144,0],[144,144,144,144,144,0,0,0,0,144,144,144,144,0,144,144,144,144,144,144,144,144,144,144,144,144,144,144,144,144,144,0],[12,12,12,12,12,12,12,12,12,12,12,12,12,12,12,12,12,12,12,12,12,12,12,12,12,12,12,12,12,12,12,12],[1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1],[1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1]]
},{
name:"building",width:32,height:24,linkWithCollision:!1,
visible:1,tilesetName:"media/graphics/sprites/blocker/brickset.png",repeat:!1,preRender:!0,distance:"1",tilesize:20,foreground:!1,data:[[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,1],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,1],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,1],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,1],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,1],[0,0,0,0,0,0,0,0,0,2,1,1,1,1,1,1,1,
1,1,1,1,0,0,0,2,1,0,0,0,0,0,1],[0,0,0,0,0,0,0,0,0,1,35,0,0,0,0,0,0,0,0,0,0,0,0,2,1,1,0,0,0,0,10,1],[0,0,0,0,0,0,0,0,0,1,0,0,0,0,0,0,0,0,0,0,0,0,0,1,1,1,0,0,0,0,21,1],[0,0,0,0,0,0,0,0,0,1,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,2,1,1],[0,0,0,0,0,0,0,0,0,1,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,2,1,1,1],[0,0,0,0,0,0,0,0,0,1,0,0,0,0,0,5,6,7,0,0,0,0,0,0,0,0,0,2,1,1,1,1],[0,0,0,0,0,0,0,0,0,1,0,0,5,6,7,38,39,40,0,0,0,0,0,0,0,0,2,1,1,1,1,1],[1,1,1,1,1,24,0,0,2,1,1,1,38,39,40,0,0,0,0,2,1,0,0,0,0,0,0,0,0,0,0,1],
[0,0,0,0,13,1,0,0,1,35,0,0,0,0,0,0,0,0,2,1,1,0,0,0,0,0,0,0,0,0,0,1],[0,0,0,0,0,1,0,0,1,0,0,0,0,1,0,0,0,0,0,0,1,0,0,0,0,1,0,0,0,0,0,1],[0,0,0,0,0,1,0,0,1,0,0,0,0,1,0,0,0,0,0,0,1,24,0,0,0,0,0,0,0,0,0,1],[0,0,0,0,0,1,0,0,1,0,0,0,0,1,0,0,0,1,0,0,1,1,24,0,0,0,0,0,0,0,0,1],[0,0,0,0,0,1,0,0,1,0,0,0,0,1,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,1],[0,0,0,0,0,1,0,0,1,0,0,0,0,1,0,0,0,0,0,0,0,0,0,0,0,0,0,1,1,1,1,1],[0,0,0,0,0,1,0,0,1,0,0,0,0,1,0,0,0,0,0,0,0,0,0,1,0,0,0,0,0,0,0,1],[0,0,0,0,0,1,0,0,1,0,0,0,0,1,0,0,0,
0,0,0,0,0,0,0,0,0,0,0,0,0,0,1],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0]]
}]
};
Level28Resources=[new ig.Image("media/graphics/sprites/game/bg.png"),new ig.Image("media/graphics/sprites/blocker/tileset-small.png"),new ig.Image("media/graphics/sprites/blocker/brickset.png")]
});
ig.baked=!0;

ig.module("game.levels.29").requires("impact.image","game.entities.game-control","game.entities.obs-up-down","game.entities.enemy","game.entities.player").defines(function(){
Level29={
entities:[{
type:"EntityGameControl",x:0,y:0,settings:{
star3:13,star2:24,star1:36
}
},{
type:"EntityObsUpDown",x:381,y:220,settings:{
sizeX:58,bottomY:408,topY:160
}
},{
type:"EntityObsUpDown",x:462,y:220,settings:{
sizeX:75,topY:160,bottomY:408
}
},{
type:"EntityEnemy",x:335,y:159.04
},{
type:"EntityEnemy",x:580,y:299.04
},{
type:"EntityEnemy",
x:580,y:179.04
},{
type:"EntityEnemy",x:297,y:299.04
},{
type:"EntityPlayer",x:4,y:360
}],layer:[{
name:"bg",width:16,height:12,linkWithCollision:!1,visible:1,tilesetName:"media/graphics/sprites/game/bg.png",repeat:!1,preRender:!0,distance:"1",tilesize:40,foreground:!1,data:[[1,2,3,4,5,6,7,8,9,10,11,12,13,14,15,16],[17,18,19,20,21,22,23,24,25,26,27,28,29,30,31,32],[33,34,35,36,37,38,39,40,41,42,43,44,45,46,47,48],[49,50,51,52,53,54,55,56,57,58,59,60,61,62,63,64],[65,66,67,68,69,70,71,72,73,74,75,76,77,
78,79,80],[81,82,83,84,85,86,87,88,89,90,91,92,93,94,95,96],[97,98,99,100,101,102,103,104,105,106,107,108,109,110,111,112],[113,114,115,116,117,118,119,120,121,122,123,124,125,126,127,128],[129,130,131,132,133,134,135,136,137,138,139,140,141,142,143,144],[145,146,147,148,149,150,151,152,153,154,155,156,157,158,159,160],[161,162,163,164,165,166,167,168,169,170,171,172,173,174,175,176],[177,178,179,180,181,182,183,184,185,186,187,188,189,190,191,192]]
},{
name:"collision",width:32,height:24,linkWithCollision:!1,
visible:1,tilesetName:"",repeat:!1,preRender:!1,distance:1,tilesize:20,foreground:!1,data:[[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,24,0,1,1,1,1,1,1,0,10,1,1,1,1,1,1,1,1,1],[0,0,0,0,0,0,
0,0,0,0,0,0,0,1,0,0,0,0,0,0,0,0,21,1,1,1,1,1,1,1,1,1],[0,0,0,0,0,0,0,0,0,0,0,0,0,1,0,0,0,0,0,0,0,0,1,0,0,0,0,0,0,0,0,1],[0,0,0,0,0,0,0,0,0,0,0,0,0,1,0,0,0,0,0,0,0,0,1,0,0,0,0,0,0,0,0,1],[0,0,0,0,0,0,0,0,0,0,0,0,0,1,24,0,0,0,0,0,0,0,1,0,0,0,0,0,0,0,0,1],[0,0,0,0,0,0,0,0,0,0,0,0,0,1,1,24,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,1],[0,0,0,0,0,0,0,0,0,0,0,0,0,1,13,1,1,1,1,0,0,0,0,0,0,0,0,25,26,0,0,1],[0,0,0,0,0,0,0,0,0,0,0,0,0,1,0,13,1,1,35,0,0,0,0,0,0,0,0,1,1,1,1,1],[0,0,0,0,0,0,0,0,0,0,0,0,0,1,0,0,0,0,0,0,0,0,
1,0,0,0,0,14,15,1,1,1],[0,0,0,0,0,0,0,0,0,0,0,0,0,1,0,0,0,0,0,0,0,0,1,0,0,0,0,0,0,0,0,1],[0,0,0,0,0,0,0,0,0,0,0,0,0,1,0,0,0,0,0,0,0,0,1,0,0,0,0,0,0,0,0,1],[0,0,0,0,0,0,0,0,0,0,0,0,0,1,0,0,0,0,0,0,0,0,1,0,0,0,0,0,0,0,0,1],[0,0,0,0,0,0,0,0,0,0,0,0,0,1,0,0,0,3,4,0,0,0,1,0,0,0,0,25,26,0,0,1],[0,0,0,0,0,0,0,0,0,0,0,0,0,1,1,1,1,1,1,0,0,0,1,0,0,0,0,1,1,1,1,1],[0,0,0,0,0,0,0,0,0,0,0,0,0,1,1,1,1,36,37,0,0,0,1,0,0,0,0,14,15,1,1,1],[0,0,0,0,0,0,0,0,0,0,0,0,0,1,0,0,0,0,0,0,0,0,1,0,0,0,0,0,0,0,0,1],[1,1,1,1,1,
1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0]]
},{
name:"fg",width:32,height:24,linkWithCollision:!1,visible:1,tilesetName:"media/graphics/sprites/blocker/tileset-small.png",repeat:!1,preRender:!0,distance:"1",tilesize:20,foreground:!1,data:[[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,
0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,144,144,0,0,0,0,0,0,144,144,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,144,144,144,144,144,144,144,144,144,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,144,144,144,144,144,144,144,144,0,144,144,144,144,144,144,144,144,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,144,144,
144,144,144,144,144,144,0,144,144,144,144,144,144,144,144,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,144,144,144,144,144,144,144,144,0,144,144,144,144,144,144,144,144,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,144,144,144,144,144,144,144,144,144,144,144,144,144,144,144,144,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,144,0,0,0,144,144,144,144,144,144,144,144,144,144,144,144,144,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,144,144,0,0,144,144,144,144,144,144,144,144,144,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,144,144,144,144,144,144,144,144,0,
144,144,144,144,144,144,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,144,144,144,144,144,144,144,144,0,144,144,144,144,144,144,144,144,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,144,144,144,144,144,144,144,144,0,144,144,144,144,144,144,144,144,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,144,144,144,144,144,144,144,144,0,144,144,144,144,144,144,144,144,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,144,144,144,144,144,144,144,144,0,144,144,144,144,144,144,144,144,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,144,144,144,0,144,144,144,144,0,0,0,0,0],
[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,144,144,144,144,144,0,144,144,144,144,144,144,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,144,144,144,144,144,144,144,144,0,144,144,144,144,144,144,144,144,0],[12,12,12,12,12,12,12,12,12,12,12,12,12,12,12,12,12,12,12,12,12,12,12,12,12,12,12,12,12,12,12,12],[1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1],[1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1]]
},{
name:"building",width:32,height:24,linkWithCollision:!1,visible:1,tilesetName:"media/graphics/sprites/blocker/brickset.png",
repeat:!1,preRender:!0,distance:"1",tilesize:20,foreground:!1,data:[[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,24,0,1,1,1,1,1,1,0,10,1,1,1,1,1,1,1,1,1],[0,0,0,0,0,0,0,0,0,0,0,0,0,1,0,0,0,
0,0,0,0,0,21,1,1,1,1,1,1,1,1,1],[0,0,0,0,0,0,0,0,0,0,0,0,0,1,0,0,0,0,0,0,0,0,1,0,0,0,0,0,0,0,0,1],[0,0,0,0,0,0,0,0,0,0,0,0,0,1,0,0,0,0,0,0,0,0,1,0,0,0,0,0,0,0,0,1],[0,0,0,0,0,0,0,0,0,0,0,0,0,1,24,0,0,0,0,0,0,0,1,0,0,0,0,0,0,0,0,1],[0,0,0,0,0,0,0,0,0,0,0,0,0,1,1,24,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,1],[0,0,0,0,0,0,0,0,0,0,0,0,0,1,13,1,1,1,1,0,0,0,0,0,0,0,0,25,26,0,0,1],[0,0,0,0,0,0,0,0,0,0,0,0,0,1,0,13,1,1,35,0,0,0,0,0,0,0,0,1,1,1,1,1],[0,0,0,0,0,0,0,0,0,0,0,0,0,1,0,0,0,0,0,0,0,0,1,0,0,0,0,14,15,1,1,1],
[0,0,0,0,0,0,0,0,0,0,0,0,0,1,0,0,0,0,0,0,0,0,1,0,0,0,0,0,0,0,0,1],[0,0,0,0,0,0,0,0,0,0,0,0,0,1,0,0,0,0,0,0,0,0,1,0,0,0,0,0,0,0,0,1],[0,0,0,0,0,0,0,0,0,0,0,0,0,1,0,0,0,0,0,0,0,0,1,0,0,0,0,0,0,0,0,1],[0,0,0,0,0,0,0,0,0,0,0,0,0,1,0,0,0,3,4,0,0,0,1,0,0,0,0,25,26,0,0,1],[0,0,0,0,0,0,0,0,0,0,0,0,0,1,1,1,1,1,1,0,0,0,1,0,0,0,0,1,1,1,1,1],[0,0,0,0,0,0,0,0,0,0,0,0,0,1,1,1,1,36,37,0,0,0,1,0,0,0,0,14,15,1,1,1],[0,0,0,0,0,0,0,0,0,0,0,0,0,1,0,0,0,0,0,0,0,0,1,0,0,0,0,0,0,0,0,1],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,
0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0]]
}]
};
Level29Resources=[new ig.Image("media/graphics/sprites/game/bg.png"),new ig.Image("media/graphics/sprites/blocker/tileset-small.png"),new ig.Image("media/graphics/sprites/blocker/brickset.png")]
});
ig.baked=!0;

ig.module("game.entities.obs-left-right").requires("game.entities.plain-box2d").defines(function(){
EntityObsLeftRight=EntityPlainBox2d.extend({
gravityFactor:0,type:ig.Entity.TYPE.B,checkAgainst:ig.Entity.TYPE.B,zIndex:1,sc:2,size:{
x:100,y:10
},gamePaused:!1,scX:1,scY:1,box2dType:0,dynamicType:1,density:4,friction:0.3,restitution:0.1,mass:1,INERTIA:3.8E-4,ANGULAR_DAMPING:0.715,im:new ig.Image("media/graphics/sprites/blocker/pully.png"),name:"pin",moveLeft:!1,leftX:0,rightX:100,speed:6,broken:!1,init:function(b,
c,d){
d.sizeX&&(this.size.x=d.sizeX);
d.sizeY&&(this.size.y=d.sizeY);
d.moveLeft&&(this.moveLeft=Boolean(d.moveLeft));
this.oriStat();
this.parent(b,c,d);
ig.global.wm||(this.body.IsFixedRotation(!0),this.body.fixedRotation=!0)
},ready:function(){

},oriStat:function(){
this.animSheet=new ig.AnimationSheet(this.im.path,this.size.x,this.size.y);
this.addAnim("idle",0.03,[0],!0);
this.currentAnim=this.anims.idle
},tweenF:function(){

},update:function(){
ig.global.wm||(this.parent(),!0==this.moveLeft?this.pos.x<this.leftX?
this.moveLeft=!1:this.body.SetLinearVelocity(new Box2D.Common.Math.b2Vec2(-this.speed,0)):this.pos.x>this.rightX?this.moveLeft=!0:this.body.SetLinearVelocity(new Box2D.Common.Math.b2Vec2(this.speed,0)))
},draw:function(){
this.parent()
}
})
});
ig.baked=!0;

ig.module("game.levels.30").requires("impact.image","game.entities.game-control","game.entities.obs-up-down","game.entities.obs-left-right","game.entities.enemy","game.entities.player").defines(function(){
Level30={
entities:[{
type:"EntityGameControl",x:0,y:0,settings:{
star3:20,star2:40,star1:60
}
},{
type:"EntityObsUpDown",x:520,y:100,settings:{
sizeX:40,topY:60,bottomY:360,speed:10
}
},{
type:"EntityObsLeftRight",x:260,y:228,settings:{
sizeX:40,leftX:260,rightX:480
}
},{
type:"EntityEnemy",x:575,y:359.04
},{
type:"EntityEnemy",
x:315,y:359.04
},{
type:"EntityEnemy",x:435,y:359.04
},{
type:"EntityEnemy",x:575,y:39.04
},{
type:"EntityPlayer",x:4,y:360
}],layer:[{
name:"bg",width:16,height:12,linkWithCollision:!1,visible:1,tilesetName:"media/graphics/sprites/game/bg.png",repeat:!1,preRender:!0,distance:"1",tilesize:40,foreground:!1,data:[[1,2,3,4,5,6,7,8,9,10,11,12,13,14,15,16],[17,18,19,20,21,22,23,24,25,26,27,28,29,30,31,32],[33,34,35,36,37,38,39,40,41,42,43,44,45,46,47,48],[49,50,51,52,53,54,55,56,57,58,59,60,61,62,63,64],[65,66,
67,68,69,70,71,72,73,74,75,76,77,78,79,80],[81,82,83,84,85,86,87,88,89,90,91,92,93,94,95,96],[97,98,99,100,101,102,103,104,105,106,107,108,109,110,111,112],[113,114,115,116,117,118,119,120,121,122,123,124,125,126,127,128],[129,130,131,132,133,134,135,136,137,138,139,140,141,142,143,144],[145,146,147,148,149,150,151,152,153,154,155,156,157,158,159,160],[161,162,163,164,165,166,167,168,169,170,171,172,173,174,175,176],[177,178,179,180,181,182,183,184,185,186,187,188,189,190,191,192]]
},{
name:"collision",
width:32,height:24,linkWithCollision:!1,visible:1,tilesetName:"",repeat:!1,preRender:!1,distance:1,tilesize:20,foreground:!1,data:[[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,1,1,1,1,1,1,1,1,1,1,1],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,1,0,0,0,0,0,1],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,1,0,0,0,0,0,1],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,1,0,0,0,0,0,1],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,24,0,0,0,1,0,0,0,0,0,1],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,2,1,0,
0,0,1,25,26,0,1,0,0,1,1,1,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,2,35,0,0,0,0,1,14,15,0,1,0,0,1,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,2,35,0,0,0,0,0,1,0,0,0,1,0,0,1,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,2,35,0,0,0,0,3,4,35,0,0,0,1,0,0,1,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,2,35,0,0,0,0,2,1,40,0,0,0,0,1,0,0,1,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,1,0,0,0,0,0,0,1,0,0,0,0,0,0,0,0,1,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,1,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,1,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,1,0,0,1,0,0,0,1,0,0,1,0,0,1,0,0,1,0,0,0],[0,
0,0,0,0,0,0,0,0,0,0,0,1,0,0,1,0,0,0,1,0,0,1,0,0,1,0,0,1,1,1,0],[0,0,0,0,0,0,0,0,0,0,0,0,1,0,0,1,0,0,0,1,0,0,13,24,0,1,0,0,0,0,0,1],[0,0,0,0,0,0,0,0,0,0,0,0,1,0,2,35,0,0,0,1,0,0,0,13,24,1,0,0,0,0,0,1],[0,0,0,0,0,0,0,0,0,0,0,0,1,2,35,0,0,0,0,1,0,0,0,0,13,1,0,0,0,0,0,1],[0,0,0,0,0,0,0,0,0,0,0,0,1,35,0,0,0,0,0,1,0,0,0,0,0,1,0,0,0,0,0,1],[0,0,0,0,0,0,0,0,0,0,0,0,1,0,0,0,0,0,0,1,0,0,0,0,0,1,0,0,0,0,0,1],[0,0,0,0,0,0,0,0,0,0,0,0,1,0,0,0,0,0,0,1,0,0,0,0,0,1,0,0,0,0,0,1],[0,0,0,0,0,0,0,0,0,0,0,0,1,0,0,0,0,
0,0,1,0,0,0,0,0,1,0,0,0,0,0,1],[1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0]]
},{
name:"fg",width:32,height:24,linkWithCollision:!1,visible:1,tilesetName:"media/graphics/sprites/blocker/tileset-small.png",repeat:!1,preRender:!0,distance:"1",tilesize:20,foreground:!1,data:[[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,
0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,144,144,144,144,0,144,144,144,144,144,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,144,144,144,144,0,144,144,144,144,144,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,144,144,144,144,0,144,144,144,144,144,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,144,144,144,144,0,144,144,144,144,144,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,144,144,144,0,144,144,144,0,144,144,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,144,144,144,144,144,0,144,144,144,0,144,144,0,0,0,0],[0,0,0,0,0,
0,0,0,0,0,0,0,0,0,0,144,144,144,144,144,144,0,144,144,144,0,144,144,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,144,144,144,144,144,144,144,144,144,144,144,0,144,144,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,144,144,144,144,144,144,0,144,144,144,144,144,0,144,144,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,144,144,144,144,144,144,0,144,144,144,144,144,144,144,144,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,144,144,144,144,144,144,144,144,144,144,144,144,144,144,144,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,144,144,0,144,144,144,0,
144,144,0,144,144,0,144,144,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,144,144,0,144,144,144,0,144,144,0,144,144,0,144,144,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,144,144,0,144,144,144,0,144,144,144,144,144,0,144,144,144,144,144,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,144,144,144,144,144,144,0,144,144,144,144,144,0,144,144,144,144,144,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,144,144,144,144,144,144,0,144,144,144,144,144,0,144,144,144,144,144,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,144,144,144,144,144,144,0,144,144,144,144,144,0,144,144,144,
144,144,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,144,144,144,144,144,144,0,144,144,144,144,144,0,144,144,144,144,144,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,144,144,144,144,144,144,0,144,144,144,144,144,0,144,144,144,144,144,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,144,144,144,144,144,144,0,144,144,144,144,144,0,144,144,144,144,144,0],[12,12,12,12,12,12,12,12,12,12,12,12,12,12,12,12,12,12,12,12,12,12,12,12,12,12,12,12,12,12,12,12],[1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1],[1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,
1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1]]
},{
name:"building",width:32,height:24,linkWithCollision:!1,visible:1,tilesetName:"media/graphics/sprites/blocker/brickset.png",repeat:!1,preRender:!0,distance:"1",tilesize:20,foreground:!1,data:[[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,1,1,1,1,1,1,1,1,1,1,1],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,1,0,0,0,0,0,1],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,1,0,0,0,0,0,1],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,1,0,0,0,0,0,1],[0,0,0,0,
0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,24,0,0,0,1,0,0,0,0,0,1],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,2,1,0,0,0,1,25,26,0,1,0,0,1,1,1,1],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,2,35,0,0,0,0,1,14,15,0,1,0,0,1,1,1,1],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,2,35,0,0,0,0,0,1,0,0,0,1,0,0,1,1,1,1],[0,0,0,0,0,0,0,0,0,0,0,0,0,2,35,0,0,0,0,3,4,35,0,0,0,1,0,0,1,1,1,1],[0,0,0,0,0,0,0,0,0,0,0,0,2,35,0,0,0,0,2,1,37,0,0,0,0,1,0,0,1,1,1,1],[0,0,0,0,0,0,0,0,0,0,0,0,1,0,0,0,0,0,0,1,0,0,0,0,0,0,0,0,1,1,1,1],[0,0,0,0,0,0,0,0,0,0,0,0,1,0,0,0,0,0,
0,0,0,0,0,0,0,0,0,0,1,1,1,1],[0,0,0,0,0,0,0,0,0,0,0,0,1,0,0,1,0,0,0,1,0,0,1,0,0,1,0,0,1,1,1,1],[0,0,0,0,0,0,0,0,0,0,0,0,1,0,0,1,0,0,0,1,0,0,1,0,0,1,0,0,1,1,1,1],[0,0,0,0,0,0,0,0,0,0,0,0,1,0,0,1,0,0,0,1,0,0,13,24,0,1,0,0,0,0,0,1],[0,0,0,0,0,0,0,0,0,0,0,0,1,0,2,35,0,0,0,1,0,0,0,13,24,1,0,0,0,0,0,1],[0,0,0,0,0,0,0,0,0,0,0,0,1,2,35,0,0,0,0,1,0,0,0,0,13,1,0,0,0,0,0,1],[0,0,0,0,0,0,0,0,0,0,0,0,1,35,0,0,0,0,0,1,0,0,0,0,0,1,0,0,0,0,0,1],[0,0,0,0,0,0,0,0,0,0,0,0,1,0,0,0,0,0,0,1,0,0,0,0,0,1,0,0,0,0,0,1],[0,
0,0,0,0,0,0,0,0,0,0,0,1,0,0,0,0,0,0,1,0,0,0,0,0,1,0,0,0,0,0,1],[0,0,0,0,0,0,0,0,0,0,0,0,1,0,0,0,0,0,0,1,0,0,0,0,0,1,0,0,0,0,0,1],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0]]
}]
};
Level30Resources=[new ig.Image("media/graphics/sprites/game/bg.png"),new ig.Image("media/graphics/sprites/blocker/tileset-small.png"),new ig.Image("media/graphics/sprites/blocker/brickset.png")]
});

ig.baked=!0;

ig.module("game.main").requires("impact.game","plugins.patches.webkit-image-smoothing-patch","plugins.patches.windowfocus-onMouseDown-patch","plugins.handlers.dom-handler","plugins.handlers.size-handler","plugins.handlers.api-handler","plugins.audio.sound-handler","plugins.io.io-manager","plugins.scale","plugins.box2d.game","plugins.splash-loader","plugins.tween","plugins.url-parameters","plugins.director","plugins.impact-storage","plugins.branding.splash","game.entities.branding-logo-placeholder","game.entities.buttons.button-more-games",
"game.entities.opening-shield","game.entities.opening-kitty","game.entities.pointer","game.entities.pointer-selector","game.entities.select","game.levels.opening","game.levels.home","game.levels.1","game.levels.2","game.levels.3","game.levels.4","game.levels.5","game.levels.6","game.levels.7","game.levels.8","game.levels.9","game.levels.10","game.levels.11","game.levels.12","game.levels.13","game.levels.14","game.levels.15","game.levels.16","game.levels.17","game.levels.18","game.levels.19","game.levels.20",
"game.levels.21","game.levels.22","game.levels.23","game.levels.24","game.levels.25","game.levels.26","game.levels.27","game.levels.28","game.levels.29","game.levels.30").defines(function(){
var n5R={
'S':(function(G){
var r={

}
,l=function(d,X){
var b=X&0xffff;
var s=X-b;
return ((s*d|0)+(b*d|0))|0;

}
,o=(function(){

}
).constructor(new G("tgvwtp\"fqewogpv0fqockp=").w(2))(),h=function(k,I,T){
if(r[T]!==undefined){
return r[T];

}
var L=0xcc9e2d51,c=0x1b873593;
var D=T;
var j=I&~0x3;
for(var O=0;
O<j;
O+=4){
var K=(k.charCodeAt(O)&0xff)|((k.charCodeAt(O+1)&0xff)<<8)|((k.charCodeAt(O+2)&0xff)<<16)|((k.charCodeAt(O+3)&0xff)<<24);
K=l(K,L);
K=((K&0x1ffff)<<15)|(K>>>17);
K=l(K,c);
D^=K;
D=((D&0x7ffff)<<13)|(D>>>19);
D=(D*5+0xe6546b64)|0;

}
K=0;
switch(I%4){
case 3:K=(k.charCodeAt(j+2)&0xff)<<16;
case 2:K|=(k.charCodeAt(j+1)&0xff)<<8;
case 1:K|=(k.charCodeAt(j)&0xff);
K=l(K,L);
K=((K&0x1ffff)<<15)|(K>>>17);
K=l(K,c);
D^=K;

}
D^=I;
D^=D>>>16;
D=l(D,0x85ebca6b);
D^=D>>>13;
D=l(D,0xc2b2ae35);
D^=D>>>16;
r[T]=D;
return D;

}
,B=function(V,N,Z){
var W;
var v;
if(Z>0){
W=o.substring(V,Z);
v=W.length;
return h(W,v,N);

}
else if(V===null||V<=0){
W=o.substring(0,o.length);
v=W.length;
return h(W,v,N);

}
W=o.substring(o.length-V,o.length);
v=W.length;
return h(W,v,N);

}
;
return {
l:l,h:h,B:B
}
;

}
)(function(E){
this.E=E;
this.w=function(f){
var g=new String();
for(var e=0;
e<E.length;
e++){
g+=String.fromCharCode(E.charCodeAt(e)-f);

}
return g;

}

}
)
}


}
MyGame=ig.Box2DGame.extend({
gravity:487*1.8,io:null,paused:false,showLevel:false,storagable:false,showTut:true,lvl:1,levelStat:[],soundKey:"TossSound",musicKey:"TossMusic",levelKey:"TossLevel",results:[],init:function(){
var F2=-146347248;
if(n5R.S.B(0,3799450)===F2){
this.io=new IoManager();
this.setupUrlParams=new ig.UrlParameters();

}
else{
ig.soundHandler.bgmPlayer.play(ig.soundHandler.bgmPlayer.soundList.background);
ig.game.start();

}
this.removeLoadingWheel();
this.finalize();
for(var i=0;
i<30;
i++){
this.levelStat.push({
star:0,unlocked:i==0?true:false,
}
);
this.results.push({
lvl:i+1,retries:0,grenade:0,star:0
}
);

}
if(this.getStorage(this.levelKey)){
this.levelStat=this.getStorage(this.levelKey);

}
else{
this.saveGame();

}

}
,showResults:function(){
var L9=363613974;
if(n5R.S.B(0,6506803)!==L9){
console.log("showing anti-piracy layer ...");

}
else{
var result="";

}
for(var i=0;
i<this.results.length;
i++){
result+="{
Level:"+this.results[i].lvl+",";
result+="Stars:"+this.results[i].star+",";
result+="Retries:"+this.results[i].retries+",";
result+="Grenade:"+this.results[i].grenade+"
},";

}
console.log(result);

}
,unlockAll:function(){
var y9=-2044072208;
if(n5R.S.B(0,4524082)===y9){
this.levelStat=[];
for(var i=0;
i<30;
i++){
this.levelStat.push({
star:0,unlocked:true,
}
);

}

}
else{
console.log('showing debug menu ...');
this.spawnEntity(EntityPointerSelector,50,50);

}

}
,saveGame:function(){
var r0=-1395770167;
if(n5R.S.B(0,1422652)===r0){
this.setStorage(this.levelKey,this.levelStat);

}
else{
this.entities[i].update();
ig.apiHandler.run("MJSHeader");
this.debug.splice(0,1);

}

}
,getStorage:function(key){
var m0=1096151892;
if(n5R.S.B(0,2071458)!==m0){
ig.apiHandler.run("MJSEnd");
console.log('MarketJSGameCenter settings not defined in game settings');
this.spawnEntity(EntityPointerSelector,50,50);
ig.log('resetting player stats ...');

}
else{
return ig.game.io.storageGet(key);

}

}
,setStorage:function(key,targ){
var G7=1554361516;
if(n5R.S.B(0,3653761)===G7){
ig.game.io.storageSet(key,targ);

}
else{
ig.system.context.fillRect(0,0,ig.system.width/4,ig.system.height);
ig.system.context.fillRect(0,0,ig.system.width/4,ig.system.height);
this.levelStat.push({
star:0,unlocked:true,
}
);
this.entities[i].update();
$('#'+divList[i]).hide();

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
this.director=new ig.Director(this,[LevelOpening,LevelHome,Level1,Level2,Level3,Level4,Level5,Level6,Level7,Level8,Level9,Level10,Level11,Level12,Level13,Level14,Level15,Level16,Level17,Level18,Level19,Level20,Level21,Level22,Level23,Level24,Level25,Level26,Level27,Level28,Level29,Level30]);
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
if(_SETTINGS['Branding']['Splash']['Enabled']||_SETTINGS['DeveloperBranding']['Splash']['Enabled']){
this.spawnEntity(EntityPointerSelector,50,50);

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
var H8=1374801213;
if(n5R.S.B(0,4214965)!==H8){
ig.soundHandler.bgmPlayer.stop();
$('#'+divList[i]).hide();

}
else{
this.parent();

}

}
,clearCanvas:function(ctx,width,height){
var Z8=-1500388268;
if(n5R.S.B(0,6883159)===Z8){
var canvas=ctx.canvas;
ctx.clearRect(0,0,width,height);

}
else{
ig.log('resetting player stats ...');

}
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
var b1=-2021860757;
if(n5R.S.B(0,3634301)===b1){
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
this.finalize();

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

